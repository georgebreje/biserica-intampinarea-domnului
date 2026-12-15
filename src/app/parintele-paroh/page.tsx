import Link from "next/link";
import { domain, parish } from "../../config/parish";
import { DonationButton } from "../../components/Interaction";
import PhotoCarousel from "../../components/PhotoCarousel";
const p = parish.priest;
export const metadata = {
  title: {
    absolute:
      "Preot Sergiu Vasile Maxim | Parohia Întâmpinarea Domnului Oradea",
  },
  description:
    "Descoperă parcursul academic și pastoral al părintelui Sergiu Vasile Maxim, preot paroh al Bisericii Ortodoxe Întâmpinarea Domnului din Oradea.",
  ...(domain
    ? {
        alternates: { canonical: "/parintele-paroh" },
        openGraph: { url: "/parintele-paroh" },
      }
    : {}),
};
export default function Profile() {
  return (
    <>
      <section className="profile-hero">
        <div className="reading">
          <Link className="textlink" href="/">
            ← Acasă
          </Link>
          <small className="eyebrow">Părintele paroh</small>
          <h1>{p.name}</h1>
          <h2>Parcurs academic și pastoral</h2>
          <p>
            O slujire întemeiată pe credință, responsabilitate și apropiere de
            oameni.
          </p>
          {p.photos.length > 0 && (
            <PhotoCarousel photos={p.photos} label="Fotografii cu părintele" />
          )}
        </div>
      </section>
      <article className="reading profile">
        <h2>Chemarea spre slujire</h2>
        {p.introduction.map((s) => (
          <p key={s}>{s}</p>
        ))}
        <ol className="years">
          {p.timeline.map(([year, title, desc]) => (
            <li key={year}>
              <span>{year}</span>
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <blockquote>
          „O lucrare de dăruire, responsabilitate și apropiere de oameni.”
        </blockquote>
        <h2>Mai mult decât o îndatorire, o chemare.</h2>
        {p.statement.map((s) => (
          <p key={s}>{s}</p>
        ))}
        <p className="signature">{p.name}</p>
      </article>
      <section id="donatii">
        <div className="reading">
          <h2>Împreună zidim pentru veșnicie.</h2>
          <p>
            Vă invităm să fiți alături de noi în lucrarea de ridicare a
            Bisericii Ortodoxe „Întâmpinarea Domnului” din Oradea.
          </p>
          <DonationButton location="parintele-paroh">
            Susține construcția
          </DonationButton>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                name: p.displayName.replace("Pr. ", ""),
                jobTitle: "Preot paroh",
                worksFor: { "@type": "Organization", name: parish.displayName },
              },
              ...(domain
                ? [
                    {
                      "@type": "BreadcrumbList",
                      itemListElement: [
                        {
                          "@type": "ListItem",
                          position: 1,
                          name: "Acasă",
                          item: domain,
                        },
                        {
                          "@type": "ListItem",
                          position: 2,
                          name: p.name,
                          item: new URL("/parintele-paroh", domain).href,
                        },
                      ],
                    },
                  ]
                : []),
            ],
          }),
        }}
      />
    </>
  );
}
