import "server-only";
import { Pool, type QueryResultRow } from "pg";

const schema = `
begin;
select pg_advisory_xact_lock(230230);
create table if not exists declaratii_230 (
  id uuid primary key default gen_random_uuid(),
  an integer not null,
  nume text not null,
  initiala_tata text not null default '',
  prenume text not null,
  cnp text not null,
  judet text not null,
  localitate text not null,
  strada text not null,
  numar text not null,
  bloc text not null default '',
  scara text not null default '',
  etaj text not null default '',
  apartament text not null default '',
  telefon text not null default '',
  email text not null default '',
  doi_ani boolean not null,
  semnatura text,
  status text not null default 'nou' check (status in ('nou', 'procesat', 'arhivat')),
  pdf_descarcat_la timestamptz,
  acord_la timestamptz not null default now(),
  creat_la timestamptz not null default now()
);
create index if not exists declaratii_230_creat on declaratii_230 (creat_la desc);
create table if not exists pomelnice (
  id uuid primary key default gen_random_uuid(),
  cod text not null unique,
  suma numeric(8, 2) not null check (suma > 0),
  vii text not null default '',
  adormiti text not null default '',
  status text not null default 'nou' check (status in ('nou', 'pomenit', 'arhivat')),
  acord_la timestamptz not null default now(),
  creat_la timestamptz not null default now()
);
create index if not exists pomelnice_creat on pomelnice (creat_la desc);
create table if not exists limite_cereri (
  cheie text primary key,
  numar integer not null,
  expira_la timestamptz not null
);
commit;
`;

const store = globalThis as unknown as {
  parishPool?: Pool;
  parishSchema?: Promise<unknown>;
};

/** Rulează o interogare; tabelele sunt create automat la prima folosire. */
export async function query<T extends QueryResultRow>(
  text: string,
  values: unknown[] = [],
) {
  if (!store.parishPool) {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL lipsește");
    store.parishPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 3,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
    });
    // O conexiune inactivă închisă de Neon nu trebuie să oprească procesul.
    store.parishPool.on("error", (e) => console.error("[db]", e.message));
  }
  const pool = store.parishPool;
  store.parishSchema ??= pool.connect().then(async (client) => {
    try {
      await client.query(schema);
      client.release();
    } catch (e) {
      client.release(true);
      throw e;
    }
  });
  try {
    await store.parishSchema;
  } catch (e) {
    store.parishSchema = undefined;
    throw e;
  }
  return (await pool.query<T>(text, values)).rows;
}
