import { priest } from "../content/priest";
const unknown = (): string | null => null;
export const parish = {
  displayName: "Biserica Ortodoxă „Întâmpinarea Domnului”",
  city: "Oradea",
  county: "Bihor",
  country: "România",
  // Datele juridice sunt cele din contractul de sponsorizare al parohiei.
  legalName: "Parohia Ortodoxă Română Oradea Nord" as string | null,
  fiscalCode: "CIF 55866676" as string | null,
  legalAddress: "Str. Valea Frumoasă nr. 96, Oradea, jud. Bihor" as
    string | null,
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
  // Beneficiarul înscris în formularul ANAF 230.
  redirect230: {
    // Anul veniturilor, nu anul depunerii. De actualizat la fiecare campanie.
    year: 2026,
    name: "PAROHIA ORTODOXĂ ROMÂNĂ ORADEA NORD",
    fiscalCode: "55866676",
    iban: "RO37BTRLRONCRT0DI8589001",
    percent: 3.5,
  },
};
export const domain = process.env.SITE_URL;
export const released = Boolean(domain && process.env.SITE_RELEASED === "true");
export const routes = [
  "",
  "/parintele-paroh",
  "/formular-230",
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
