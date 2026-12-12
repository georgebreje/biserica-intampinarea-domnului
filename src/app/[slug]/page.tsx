import Link from "next/link";

import { notFound } from "next/navigation";
import { domain, parish, routes } from "../../config/parish";
import { legal, pending } from "../../content/site";
import { DonationButton } from "../../components/Interaction";
const pages: Record<string, [string, string]> = {
  "politica-de-confidentialitate": [
    legal[0][1],
    "Site-ul nu conține formulare și nu solicită date personale vizitatorilor. Doar dacă vă exprimați acordul în bannerul de cookie-uri, folosim Google Analytics 4, prin Google Tag Manager, pentru statistici de vizitare: paginile vizitate, apăsările pe butoanele „Donează”, copierea IBAN-ului sau a numărului de telefon pentru donații și descărcările contractului de sponsorizare, împreună cu date tehnice precum tipul dispozitivului, browserul și o localizare aproximativă. Furnizorul este Google Ireland Limited, iar datele pot fi transferate în afara UE în baza garanțiilor oferite de Google. Temeiul este consimțământul dumneavoastră, pe care îl puteți retrage oricând din „Setări cookie-uri”, în subsolul paginii. Informațiile despre operator, găzduire, eventualele jurnale tehnice și exercitarea drepturilor vor fi completate după confirmarea datelor oficiale.",
  ],
  "politica-cookies": [
    legal[1][1],
    "Site-ul nu folosește cookie-uri de publicitate. Doar cu acordul dumneavoastră, încărcăm Google Tag Manager și Google Analytics 4, care setează cookie-urile _ga și _ga_* (păstrate până la 2 ani) pentru a număra vizitele, apăsările pe butoanele de donație, copierea IBAN-ului și descărcările contractului. Alegerea dumneavoastră (acord sau refuz) se păstrează în stocarea locală a browserului. O puteți schimba oricând din „Setări cookie-uri”, în subsolul paginii; la retragerea acordului, cookie-urile _ga sunt șterse. Fonturile și imaginile sunt servite local.",
  ],
  "informatii-donatii": [
    legal[2][1],
    "Sprijinul pentru construirea viitorului lăcaș de cult se poate oferi prin transfer bancar, BT Pay sau Revolut. Site-ul nu procesează plăți.",
  ],
};
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return routes
    .filter((path) => path && path !== "/parintele-paroh")
    .map((path) => ({ slug: path.slice(1) }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return {
    title: pages[slug]?.[0],
    ...(domain
      ? {
          alternates: { canonical: "/" + slug },
          openGraph: { url: "/" + slug },
        }
      : {}),
    ...(slug.startsWith("politica") ? { robots: { index: false } } : {}),
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const info = pages[slug];
  if (!info) notFound();

  return (
    <section className="detail">
      <article className="reading">
        <Link href="/">← Acasă</Link>
        <h1>{info[0]}</h1>
        <p>{info[1]}</p>
        {slug === "informatii-donatii" && (
          <>
            {!parish.donation.enabled && <p>{pending}</p>}
            <DonationButton location="informatii-donatii">
              Susține construcția
            </DonationButton>
          </>
        )}
      </article>
    </section>
  );
}
