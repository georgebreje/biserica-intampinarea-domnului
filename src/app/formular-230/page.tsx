import Link from "next/link";
import DeclarationForm from "../../components/DeclarationForm";
import { domain, parish } from "../../config/parish";
import { formsReady } from "../../lib/env";
export const metadata = {
  title: "Redirecționează 3,5% — Formularul 230",
  description:
    "Completează și semnează online formularul 230 pentru a redirecționa 3,5% din impozitul pe venit către Parohia Ortodoxă Română Oradea Nord.",
  ...(domain
    ? {
        alternates: { canonical: "/formular-230" },
        openGraph: { url: "/formular-230" },
      }
    : {}),
};
export default function Page() {
  const { redirect230 } = parish;
  return (
    <section className="detail">
      <article className="reading">
        <Link href="/">← Acasă</Link>
        <h1>Redirecționează 3,5%</h1>
        <p>
          Prin formularul 230 direcționați către parohie 3,5% din impozitul pe
          veniturile din {redirect230.year}, din salarii sau pensii. Suma se
          reține din impozitul datorat deja, fără niciun cost pentru
          dumneavoastră.
        </p>
        <p>
          Beneficiar: <strong>{parish.legalName}</strong>, CIF{" "}
          {redirect230.fiscalCode}.
        </p>
        {formsReady() ? (
          <DeclarationForm />
        ) : (
          <p className="notice">
            Completarea online nu este disponibilă momentan. Vă rugăm să
            reveniți în curând.
          </p>
        )}
      </article>
    </section>
  );
}
