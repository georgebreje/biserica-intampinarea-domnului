import Link from "next/link";

import { notFound } from "next/navigation";
import { domain, parish, routes } from "../../config/parish";
import { legal, pending } from "../../content/site";
import { DonationButton } from "../../components/Interaction";
const pages: Record<string, [string, string]> = {
  "politica-de-confidentialitate": [
    legal[0][1],
    "Site-ul nu conține formulare și nu solicită date personale vizitatorilor. Informațiile despre operator, găzduire, eventualele jurnale tehnice și exercitarea drepturilor vor fi completate după confirmarea datelor oficiale.",
  ],
  "politica-cookies": [
    legal[1][1],
    "Site-ul nu folosește module de analiză, publicitate sau urmărire. Fonturile și imaginile sunt servite local. Meniul și fereastra pentru donații își păstrează starea temporar, fără cookie-uri sau stocare locală.",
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
            <DonationButton>Susține construcția</DonationButton>
          </>
        )}
      </article>
    </section>
  );
}
