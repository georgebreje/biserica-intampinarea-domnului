import { priest } from "../content/priest";
const unknown = (): string | null => null;
export const parish = {
  displayName: "Biserica Ortodoxă „Întâmpinarea Domnului”",
  city: "Oradea",
  county: "Bihor",
  country: "România",
  legalName: unknown(),
  fiscalCode: unknown(),
  legalAddress: unknown(),
  constructionAddress: unknown(),
  diocese: unknown(),
  phone: unknown(),
  email: unknown(),
  priest,
  whatsapp: "+40 740 215 774" as string | null,
  donation: {
    enabled: true,
    beneficiary: "PAROHIA ORTODOXA ORADEA NORD" as string | null,
    iban: "RO37BTRLRONCRT0DI8589001" as string | null,
    ibanEur: "RO81BTRLEURCRT0DI8589001" as string | null,
    revolutIban: "RO61REVO0000105927792325" as string | null,
    revolutBeneficiary: "MAXIM SERGIU" as string | null,
    // BT Pay și Revolut, pe telefonul preotului paroh
    mobile: "+40 740 215 774" as string | null,
    mobileHolder: "Preot paroh Sergiu Maxim" as string | null,
    reference: "Donație construcție biserică",
  },
};
export const domain = process.env.SITE_URL;
export const released = Boolean(domain && process.env.SITE_RELEASED === "true");
export const routes = [
  "",
  "/parintele-paroh",
  "/informatii-donatii",
  "/politica-cookies",
  "/politica-de-confidentialitate",
];
// Google Tag Manager → GA4 (G-GLKS2N1692). Se încarcă doar pe domeniile de mai jos
// și doar după acordul vizitatorului.
export const analytics = {
  gtmId: "GTM-5MKVZJFR" as string | null,
  measurementId: "G-GLKS2N1692",
  hosts: ["bisericaortodoxaoradeanord.ro"],
};
