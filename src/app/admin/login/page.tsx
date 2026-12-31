import { redirect } from "next/navigation";
import LoginForm from "../../../components/LoginForm";
import { isAdmin } from "../../../lib/auth";
import { formsReady } from "../../../lib/env";
export const metadata = {
  title: "Autentificare",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";
export default async function Page() {
  if (await isAdmin()) redirect("/admin");
  return (
    <section className="detail admin">
      <div className="reading narrow">
        <h1>Administrare</h1>
        {formsReady() ? (
          <LoginForm />
        ) : (
          <p className="notice">
            Panoul nu este configurat. Adăugați DATABASE_URL, ADMIN_EMAIL,
            ADMIN_PASSWORD (minimum 12 caractere) și SESSION_SECRET (minimum 32
            de caractere), apoi republicați site-ul.
          </p>
        )}
      </div>
    </section>
  );
}
