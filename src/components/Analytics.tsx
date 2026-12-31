"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";
import { analytics } from "../config/parish";

type Choice = "granted" | "denied";
const key = "consimtamant-statistici";
const reopen = "deschide-setari-cookie";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function enabledHost() {
  const host = window.location.hostname;
  return (
    Boolean(analytics.gtmId) &&
    analytics.hosts.some((h) => host === h || host.endsWith("." + h))
  );
}

/** Trimite un eveniment către Tag Manager, doar după acordul vizitatorului. */
export function track(event: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined" || !window.dataLayer) return;
  window.dataLayer.push({ event, ...params });
}

function stored(): Choice | null {
  try {
    const v = localStorage.getItem(key);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function removeGoogleCookies() {
  const domains = [
    "",
    window.location.hostname,
    "." + window.location.hostname.replace(/^www\./, ""),
  ];
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (!/^_ga/.test(name)) continue;
    for (const d of domains)
      document.cookie = `${name}=; Max-Age=0; path=/${d ? "; domain=" + d : ""}`;
  }
}

export function CookieSettingsLink() {
  return (
    <button
      type="button"
      className="linkbutton"
      onClick={() => window.dispatchEvent(new Event(reopen))}
    >
      Setări cookie-uri
    </button>
  );
}

export default function Analytics() {
  const admin = usePathname().startsWith("/admin");
  const [active, setActive] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!enabledHost()) return;
    const saved = stored();
    // Curăță cookie-urile _ga rămase după retragerea acordului.
    if (saved !== "granted") removeGoogleCookies();
    // Starea vine din localStorage, care există doar în browser.
    /* eslint-disable react-hooks/set-state-in-effect */
    setActive(true);
    setChoice(saved);
    setOpen(saved === null);
    /* eslint-enable react-hooks/set-state-in-effect */
    const show = () => setOpen(true);
    window.addEventListener(reopen, show);
    return () => window.removeEventListener(reopen, show);
  }, []);

  function decide(value: Choice) {
    try {
      localStorage.setItem(key, value);
    } catch {}
    setOpen(false);
    if (value === "denied" && choice === "granted") {
      // Oprește GA înainte de reîncărcare, ca să nu rescrie cookie-urile.
      (window as unknown as Record<string, boolean>)[
        "ga-disable-" + analytics.measurementId
      ] = true;
      removeGoogleCookies();
      window.location.reload();
      return;
    }
    setChoice(value);
  }

  if (!active) return null;
  // Panoul de administrare conține date personale: fără statistici.
  if (admin) return null;
  return (
    <>
      {choice === "granted" && (
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${analytics.gtmId}';document.head.appendChild(s);`}
        </Script>
      )}
      {open && (
        <section
          className="consent"
          role="region"
          aria-label="Preferințe cookie-uri"
        >
          <p>
            Dorim să folosim Google Analytics pentru a număra vizitele,
            apăsările pe butoanele de donație, copierea IBAN-ului și
            descărcările contractului. Folosim aceste cookie-uri doar dacă
            sunteți de acord. <Link href="/politica-cookies">Detalii</Link>
          </p>
          <div>
            <button className="secondary" onClick={() => decide("denied")}>
              Refuz
            </button>
            <button className="button" onClick={() => decide("granted")}>
              Accept
            </button>
          </div>
        </section>
      )}
    </>
  );
}
