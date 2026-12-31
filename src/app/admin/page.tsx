import { redirect } from "next/navigation";
import { logout } from "../../actions/admin";
import AdminPanel from "../../components/AdminPanel";
import { isAdmin } from "../../lib/auth";
import { query } from "../../lib/db";
import type { Declaration, Pomelnic } from "../../lib/records";
export const metadata = {
  title: "Administrare",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";
export default async function Page() {
  if (!(await isAdmin())) redirect("/admin/login");
  const [declarations, pomelnice] = await Promise.all([
    query<Declaration>(
      `select id, an, nume, initiala_tata, prenume, cnp, judet, localitate, strada,
        numar, bloc, scara, etaj, apartament, telefon, email, doi_ani, status,
        semnatura is not null as semnat, pdf_descarcat_la, creat_la
       from declaratii_230 order by creat_la desc`,
    ),
    query<Pomelnic>(
      `select id, cod, suma::float8 as suma, vii, adormiti, status, creat_la
       from pomelnice order by creat_la desc`,
    ),
  ]);
  return (
    <section className="detail admin">
      <div className="wrap">
        <div className="admin-head">
          <h1>Administrare</h1>
          <form action={logout}>
            <button className="secondary">Ieșire</button>
          </form>
        </div>
        <AdminPanel
          declarations={JSON.parse(JSON.stringify(declarations))}
          pomelnice={JSON.parse(JSON.stringify(pomelnice))}
        />
      </div>
    </section>
  );
}
