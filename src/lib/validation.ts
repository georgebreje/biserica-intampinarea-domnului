export const declarationFields = [
  "nume",
  "initiala_tata",
  "prenume",
  "cnp",
  "judet",
  "localitate",
  "strada",
  "numar",
  "bloc",
  "scara",
  "etaj",
  "apartament",
  "telefon",
  "email",
] as const;
export type DeclarationField = (typeof declarationFields)[number];
export type DeclarationData = Record<DeclarationField, string>;
export type FieldErrors = Partial<Record<DeclarationField, string>>;

export const emptyDeclaration = Object.fromEntries(
  declarationFields.map((f) => [f, ""]),
) as DeclarationData;
export const maxLength: Record<DeclarationField, number> = {
  nume: 60,
  initiala_tata: 3,
  prenume: 60,
  cnp: 13,
  judet: 40,
  localitate: 80,
  strada: 80,
  numar: 10,
  bloc: 10,
  scara: 6,
  etaj: 6,
  apartament: 6,
  telefon: 20,
  email: 120,
};

export function validCnp(cnp: string) {
  if (!/^[1-9]\d{12}$/.test(cnp)) return false;
  const month = Number(cnp.slice(3, 5));
  const day = Number(cnp.slice(5, 7));
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const sum = [...cnp.slice(0, 12)].reduce(
    (total, digit, i) => total + Number(digit) * Number("279146358279"[i]),
    0,
  );
  return (sum % 11 === 10 ? 1 : sum % 11) === Number(cnp[12]);
}

export function validateField(field: DeclarationField, raw: string): string {
  const value = raw.trim();
  if (value.length > maxLength[field]) return "Textul este prea lung.";
  // Litere cu diacritice, dar fără caractere pe care fontul formularului nu le are.
  if (
    /[^\p{Script=Latin}\p{M}\d\s.,'’\-/()@+_&"]/u.test(value) &&
    field !== "email"
  )
    return "Conține caractere nepermise.";
  switch (field) {
    case "nume":
    case "prenume":
      return /^\p{L}[\p{L}\p{M}\s.'’-]+$/u.test(value)
        ? ""
        : "Introduceți minimum 2 litere, fără cifre.";
    case "initiala_tata":
      return !value || /^[\p{L}.\s-]+$/u.test(value)
        ? ""
        : "Introduceți doar inițiala.";
    case "cnp":
      return validCnp(value)
        ? ""
        : "CNP-ul nu este valid. Verificați cele 13 cifre.";
    case "judet":
      return value ? "" : "Alegeți județul.";
    case "localitate":
      return value ? "" : "Alegeți localitatea.";
    case "strada":
      return value ? "" : "Introduceți strada.";
    case "numar":
      return value ? "" : "Introduceți numărul.";
    case "telefon":
      return !value || /^(\+40|0)\d{9}$/.test(value.replace(/[\s.-]/g, ""))
        ? ""
        : "Folosiți formatul 07xxxxxxxx.";
    case "email":
      return !value || /^[\x21-\x7e]+@[\x21-\x7e]+\.[a-z]{2,}$/i.test(value)
        ? ""
        : "Adresa de email nu este validă.";
    default:
      return "";
  }
}

export function validateDeclaration(data: DeclarationData): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of declarationFields) {
    const error = validateField(field, data[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

export const maxSignature = 300_000;
export function validSignature(value: string) {
  return (
    value.length <= maxSignature &&
    /^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]+=*$/.test(value)
  );
}

export const amounts = [10, 15, 25, 50, 100];
export const maxNames = 3000;
export function parseAmount(raw: string): number | null {
  const value = raw.trim().replace(",", ".");
  if (!/^\d{1,5}(\.\d{1,2})?$/.test(value)) return null;
  return Number(value) >= 1 ? Number(value) : null;
}
