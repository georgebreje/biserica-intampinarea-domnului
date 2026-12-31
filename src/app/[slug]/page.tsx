import Link from "next/link";

import { notFound } from "next/navigation";
import { domain, parish, routes } from "../../config/parish";
import { legal, pending } from "../../content/site";
import { DonationButton } from "../../components/Interaction";
const pages: Record<string, [string, string]> = {
  "politica-de-confidentialitate": [
    legal[0][1],
    "Datele personale sunt cerute doar în formularul 230 și în pomelnic, descrise mai jos. Separat, doar dacă vă exprimați acordul în bannerul de cookie-uri, folosim Google Analytics 4, prin Google Tag Manager, pentru statistici de vizitare: paginile vizitate, apăsările pe butoanele „Donează”, copierea IBAN-ului sau a numărului de telefon pentru donații și descărcările contractului de sponsorizare, împreună cu date tehnice precum tipul dispozitivului, browserul și o localizare aproximativă. Furnizorul este Google Ireland Limited, iar datele pot fi transferate în afara UE în baza garanțiilor oferite de Google. Temeiul este consimțământul dumneavoastră, pe care îl puteți retrage oricând din „Setări cookie-uri”, în subsolul paginii.",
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
    .filter((path) => pages[path.slice(1)])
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
function PrivacyDetails() {
  return (
    <>
      <h2>Operatorul datelor</h2>
      <p>
        {parish.legalName}, {parish.fiscalCode}, {parish.legalAddress}. Pentru
        orice solicitare privind datele dumneavoastră ne puteți contacta la
        telefon sau pe WhatsApp: {parish.whatsapp}.
      </p>
      <h2>Formularul 230</h2>
      <p>
        Prelucrăm numele, prenumele, inițiala tatălui, CNP-ul, adresa,
        semnătura, opțiunea privind perioada și, dacă le completați, telefonul
        și adresa de email. Le folosim numai pentru a întocmi cererea de
        redirecționare a 3,5% din impozit și pentru depunerea ei la ANAF.
        Temeiul este consimțământul dumneavoastră, exprimat la trimitere.
      </p>
      <h2>Pomelnice</h2>
      <p>
        Prelucrăm numele scrise în pomelnic și suma indicată, numai pentru
        pomenirea în rugăciune și pentru identificarea darului. Un pomelnic
        poate dezvălui convingeri religioase, de aceea îl prelucrăm doar în baza
        acordului explicit dat la trimitere. Vă rugăm să scrieți doar numele de
        botez, fără alte detalii.
      </p>
      <h2>Unde ajung datele și cât timp le păstrăm</h2>
      <p>
        Datele sunt văzute doar de persoanele autorizate de parohie. Site-ul
        este găzduit de Vercel, iar baza de date de Neon, care prelucrează
        datele în numele parohiei și le pot transfera în afara UE cu garanțiile
        prevăzute de RGPD. Formularele 230 sunt păstrate cât este necesar pentru
        depunere și pentru obligațiile legale ale parohiei, iar pomelnicele până
        la pomenire și confirmarea darului. Pentru prevenirea abuzurilor păstrăm
        temporar un cod derivat din adresa IP, care expiră după o oră.
      </p>
      <h2>Drepturile dumneavoastră</h2>
      <p>
        Puteți cere accesul la date, rectificarea, ștergerea, restricționarea
        sau portabilitatea lor și vă puteți retrage oricând acordul, fără a
        afecta prelucrarea de până atunci. Puteți depune plângere la Autoritatea
        Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal
        (dataprotection.ro).
      </p>
    </>
  );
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
        {slug === "politica-de-confidentialitate" && <PrivacyDetails />}
      </article>
    </section>
  );
}
