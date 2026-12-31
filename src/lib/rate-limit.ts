import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { query } from "./db";

/** Permite cel mult `max` cereri pe oră de la aceeași adresă; IP-ul este păstrat doar ca hash. */
export async function allowed(action: string, max: number) {
  const h = await headers();
  const ip =
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",")[0].trim() ??
    "necunoscut";
  const key =
    action +
    ":" +
    createHmac("sha256", process.env.SESSION_SECRET!).update(ip).digest("hex");
  await query("delete from limite_cereri where expira_la < now()");
  const [row] = await query<{ numar: number }>(
    `insert into limite_cereri values ($1, 1, now() + interval '1 hour')
     on conflict (cheie) do update set numar = limite_cereri.numar + 1
     returning numar`,
    [key],
  );
  return row.numar <= max;
}
