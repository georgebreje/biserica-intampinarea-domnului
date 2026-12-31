"use server";
import { randomInt } from "node:crypto";
import { parish } from "../config/parish";
import { query } from "../lib/db";
import { formsReady } from "../lib/env";
import { allowed } from "../lib/rate-limit";
import {
  declarationFields,
  maxNames,
  parseAmount,
  validSignature,
  validateDeclaration,
  type DeclarationData,
  type FieldErrors,
} from "../lib/validation";

const unavailable = "Trimiterea online nu este disponibilă momentan.";
const failed = "Datele nu au putut fi salvate. Vă rugăm să încercați din nou.";
const tooMany = "Ați trimis prea multe cereri. Încercați din nou peste o oră.";
const text = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

export async function submitDeclaration(input: {
  data: DeclarationData;
  twoYears: boolean;
  signature: string;
  consent: boolean;
}): Promise<{ ok: boolean; error?: string; fields?: FieldErrors }> {
  if (!formsReady()) return { ok: false, error: unavailable };
  if (input?.consent !== true)
    return { ok: false, error: "Este nevoie de acordul dumneavoastră." };
  const data = Object.fromEntries(
    declarationFields.map((f) => [f, text(input.data?.[f])]),
  ) as DeclarationData;
  const fields = validateDeclaration(data);
  if (Object.keys(fields).length)
    return { ok: false, error: "Verificați câmpurile marcate.", fields };
  const signature = text(input.signature);
  if (signature && !validSignature(signature))
    return {
      ok: false,
      error: "Semnătura nu este validă. Desenați-o din nou.",
    };
  try {
    if (!(await allowed("230", 60))) return { ok: false, error: tooMany };
    await query(
      `insert into declaratii_230 (an, doi_ani, semnatura, ${declarationFields.join(", ")})
       values ($1, $2, $3, ${declarationFields.map((_, i) => "$" + (i + 4)).join(", ")})`,
      [
        parish.redirect230.year,
        input.twoYears === true,
        signature || null,
        ...declarationFields.map((f) => data[f]),
      ],
    );
    return { ok: true };
  } catch (e) {
    console.error("[230]", e instanceof Error ? e.message : "eroare");
    return { ok: false, error: failed };
  }
}

// Fără caractere ușor de confundat (0/O, 1/I/L).
const alphabet = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const newCode = () =>
  "P-" +
  Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]).join(
    "",
  );

export async function submitPomelnic(input: {
  amount: string;
  living: string;
  departed: string;
  consent: boolean;
}): Promise<{ ok: boolean; error?: string; code?: string }> {
  if (!formsReady()) return { ok: false, error: unavailable };
  if (input?.consent !== true)
    return { ok: false, error: "Este nevoie de acordul dumneavoastră." };
  const amount = parseAmount(text(input.amount));
  if (amount === null)
    return { ok: false, error: "Introduceți o sumă între 1 și 99.999 RON." };
  const living = text(input.living);
  const departed = text(input.departed);
  if (!living && !departed)
    return {
      ok: false,
      error: "Scrieți cel puțin un nume, la vii sau la adormiți.",
    };
  if (living.length > maxNames || departed.length > maxNames)
    return { ok: false, error: "Lista de nume este prea lungă." };
  try {
    if (!(await allowed("pomelnic", 60))) return { ok: false, error: tooMany };
    for (let attempt = 0; attempt < 3; attempt++) {
      const [row] = await query<{ cod: string }>(
        `insert into pomelnice (cod, suma, vii, adormiti) values ($1, $2, $3, $4)
         on conflict (cod) do nothing returning cod`,
        [newCode(), amount, living, departed],
      );
      if (row) return { ok: true, code: row.cod };
    }
    return { ok: false, error: failed };
  } catch (e) {
    console.error("[pomelnic]", e instanceof Error ? e.message : "eroare");
    return { ok: false, error: failed };
  }
}
