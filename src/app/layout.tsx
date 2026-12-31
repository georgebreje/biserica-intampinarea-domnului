import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import {
  Provider,
  Navigation,
  DonationButton,
} from "../components/Interaction";
import WhatsAppButton from "../components/WhatsAppButton";
import Analytics, { CookieSettingsLink } from "../components/Analytics";
import { description, legal, nav } from "../content/site";
import { domain, parish, released } from "../config/parish";
import "./globals.css";
import "./story.css";
import "./forms.css";
const display = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2",
      style: "italic",
      weight: "300 700",
    },
    {
      path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-ext-wght-italic.woff2",
      style: "italic",
      weight: "300 700",
    },
    {
      path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2",
      weight: "300 700",
    },
    {
      path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-ext-wght-normal.woff2",
      weight: "300 700",
    },
  ],
  variable: "--display",
  fallback: ["Georgia"],
});
const body = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
      weight: "200 800",
    },
    {
      path: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-ext-wght-normal.woff2",
      weight: "200 800",
    },
  ],
  variable: "--body",
  fallback: ["Arial"],
});
export const metadata: Metadata = {
  title: {
    default: "Biserica Ortodoxă Întâmpinarea Domnului | Oradea",
    template: "%s | Întâmpinarea Domnului, Oradea",
  },
  description,
  robots: { index: released, follow: released },
  metadataBase: domain ? new URL(domain) : null,
};
function Identity() {
  return (
    <Link className="identity" href="/">
      <svg aria-hidden="true" viewBox="0 0 42 56">
        <path
          d="M21 3v46m-6-38h12M9 21h24m-20 9 16 8M3 52h36"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
      <span>
        Întâmpinarea Domnului<small>PAROHIE ORTODOXĂ · ORADEA</small>
      </span>
    </Link>
  );
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={display.variable + " " + body.variable}>
      <body>
        <a className="skip" href="#continut">
          Mergi la conținut
        </a>
        <Provider>
          <header>
            <div className="wrap bar">
              <Identity />
              <Navigation />
              <DonationButton location="antet">Donează</DonationButton>
            </div>
          </header>
          <main id="continut">{children}</main>
          <footer>
            <div className="wrap foot">
              <div>
                <Identity />
                <p>Oradea, Bihor, România</p>
                {[
                  parish.legalName,
                  parish.fiscalCode,
                  parish.legalAddress,
                  parish.constructionAddress,
                  parish.diocese,
                  parish.phone,
                  parish.email,
                ]
                  .filter(Boolean)
                  .map((v) => (
                    <p key={v}>{v}</p>
                  ))}
              </div>
              <div>
                {nav.map(([url, label]) => (
                  <Link key={url} href={url}>
                    {label}
                  </Link>
                ))}
              </div>
              <div>
                {legal.map(([url, label]) => (
                  <Link key={url} href={url}>
                    {label}
                  </Link>
                ))}
                <CookieSettingsLink />
              </div>
            </div>
          </footer>
          <WhatsAppButton />
          <Analytics />
        </Provider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                { "@type": "Organization", name: parish.displayName },
                ...(domain
                  ? [
                      {
                        "@type": "WebSite",
                        url: domain,
                        name: parish.displayName,
                        inLanguage: "ro",
                      },
                    ]
                  : []),
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
