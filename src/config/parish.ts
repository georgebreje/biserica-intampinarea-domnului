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
  donation: {
    enabled: false,
    beneficiary: unknown(),
    iban: unknown(),
    bank: unknown(),
    currency: unknown(),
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
