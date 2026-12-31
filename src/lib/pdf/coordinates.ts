/**
 * Coordinate mapping for all fields in the ANAF 230 PDF form.
 * Copied from anaf-230-auto-app/src/coordinates.ts
 *
 * PDF page: A4 (595.28 × 841.89 pts), origin at bottom-left.
 * Coordinates derived from PDF content stream rectangle analysis
 * (see output/pdf_analysis_v3.txt) with 0.1 scale factor applied.
 *
 * Three field types:
 *   - TextFields: free text with (x, y, fontSize, maxWidth)
 *   - BoxFields: per-character boxes (CNP, anul, cod poștal)
 *   - CheckboxFields: boolean squares drawn with "X"
 *   - SignatureFields: image placement rectangles
 */

import type {
  FieldCoordinate,
  BoxFieldCoordinate,
  CheckboxCoordinate,
  SignatureCoordinate,
} from "./types";

// ═══════════════════════════════════════════════════════════════
// TEXT FIELDS — free text drawn at (x, y)
// ═══════════════════════════════════════════════════════════════
export const TEXT_FIELDS: Record<string, FieldCoordinate> = {
  // ── Section I: Taxpayer identification ─────────────────────

  // Row 1: Nume + Inițiala tatălui
  nume: { x: 63, y: 682, fontSize: 9, maxWidth: 190 },
  initiala_tatalui: { x: 299, y: 682, fontSize: 9, maxWidth: 20 },

  // Row 2: Prenume
  prenume: { x: 63, y: 660, fontSize: 9, maxWidth: 252 },

  // E-mail (right side of row 2)
  email: { x: 363, y: 649, fontSize: 8, maxWidth: 204 },

  // Row 3: Stradă + Număr
  strada: { x: 63, y: 638, fontSize: 9, maxWidth: 185 },
  numar: { x: 288, y: 638, fontSize: 9, maxWidth: 29 },

  // Row 4: Bloc, Scară, Etaj, Ap, Județ/Sector
  bloc: { x: 47, y: 615, fontSize: 8, maxWidth: 28 },
  scara: { x: 107, y: 615, fontSize: 8, maxWidth: 15 },
  etaj: { x: 147, y: 615, fontSize: 8, maxWidth: 17 },
  apartament: { x: 185, y: 615, fontSize: 8, maxWidth: 15 },
  judet_sector: { x: 255, y: 615, fontSize: 8, maxWidth: 62 },

  // Telefon (right side, row 4)
  telefon: { x: 364, y: 622, fontSize: 8, maxWidth: 180 },

  // Row 5: Localitate + Cod poștal
  localitate: { x: 67, y: 593, fontSize: 8, maxWidth: 144 },

  // Fax (right side, row 5)
  fax: { x: 363, y: 594, fontSize: 8, maxWidth: 182 },

  // ── Section II.1: Private scholarship ──────────────────────

  contract_nr_data: { x: 90, y: 498, fontSize: 8, maxWidth: 135 },
  documente_plata_nr_data: { x: 336, y: 478, fontSize: 8, maxWidth: 230 },
  suma_platita: { x: 90, y: 475, fontSize: 8, maxWidth: 135 },

  // ── Section II.2: Nonprofit / religious entity support ─────

  cod_fiscal_entitate: { x: 241, y: 407, fontSize: 8, maxWidth: 110 },
  denumire_entitate: { x: 179, y: 384, fontSize: 8, maxWidth: 387 },
  iban: { x: 102, y: 362, fontSize: 8, maxWidth: 293 },
  procent_impozit: { x: 121, y: 339, fontSize: 8, maxWidth: 75 },
  suma_lei: { x: 247, y: 339, fontSize: 8, maxWidth: 148 },

  // ── Section III: Representative identification ─────────────

  imputernicit_cod_fiscal: { x: 440, y: 290, fontSize: 8, maxWidth: 120 },
  imputernicit_nume: { x: 132, y: 261, fontSize: 8, maxWidth: 253 },
  imputernicit_strada: { x: 72, y: 286, fontSize: 8, maxWidth: 195 },
  imputernicit_numar: { x: 330, y: 261, fontSize: 8, maxWidth: 30 },
  imputernicit_bloc: { x: 406, y: 261, fontSize: 8, maxWidth: 28 },
  imputernicit_scara: { x: 467, y: 261, fontSize: 8, maxWidth: 19 },
  imputernicit_etaj: { x: 512, y: 261, fontSize: 8, maxWidth: 17 },
  imputernicit_ap: { x: 551, y: 261, fontSize: 8, maxWidth: 19 },
  imputernicit_judet: { x: 74, y: 237, fontSize: 8, maxWidth: 110 },
  imputernicit_localitate: { x: 235, y: 237, fontSize: 8, maxWidth: 150 },
  imputernicit_cod_postal: { x: 441, y: 237, fontSize: 8, maxWidth: 128 },
  imputernicit_telefon: { x: 57, y: 214, fontSize: 8, maxWidth: 125 },
  imputernicit_fax: { x: 214, y: 214, fontSize: 8, maxWidth: 136 },
  imputernicit_email: { x: 390, y: 214, fontSize: 8, maxWidth: 178 },
};

// ═══════════════════════════════════════════════════════════════
// BOX FIELDS — one character per box (CNP, anul, cod poștal)
// ═══════════════════════════════════════════════════════════════
export const BOX_FIELDS: Record<string, BoxFieldCoordinate> = {
  // Anul — 4 digit boxes centered at top of form
  anul: {
    xStart: 302,
    y: 733,
    charWidth: 17.9,
    fontSize: 10,
    count: 4,
  },

  // CNP — 13 digit boxes in upper-right of Section I
  cnp: {
    xStart: 331,
    y: 673,
    charWidth: 18.4,
    fontSize: 9,
    count: 13,
  },

  // Cod poștal — 6 digit boxes, Section I row 5
  cod_postal: {
    xStart: 263,
    y: 593,
    charWidth: 9.5,
    fontSize: 8,
    count: 6,
  },
};

// ═══════════════════════════════════════════════════════════════
// CHECKBOX FIELDS — draw "X" when true
// ═══════════════════════════════════════════════════════════════
export const CHECKBOX_FIELDS: Record<string, CheckboxCoordinate> = {
  // "1. Bursă privată" checkbox
  bursa_privata: { x: 100, y: 518, size: 10 },

  // "2. Susținerea unei entități nonprofit"
  sustinere_nonprofit: { x: 219, y: 447, size: 10 },

  // "Opțiune 2 ani" checkbox
  optiune_2_ani: { x: 325, y: 427, size: 10 },
};

// ═══════════════════════════════════════════════════════════════
// SIGNATURE FIELDS — image placement areas
// ═══════════════════════════════════════════════════════════════
export const SIGNATURE_FIELDS: Record<string, SignatureCoordinate> = {
  // Semnătura contribuabil — bottom left of form
  semnatura_contribuabil: {
    x: 140,
    y: 137,
    width: 130,
    height: 18,
  },

  // Semnătura împuternicit — bottom right of form
  semnatura_imputernicit: {
    x: 392,
    y: 132,
    width: 134,
    height: 22,
  },
};

// ═══════════════════════════════════════════════════════════════
// ANNEXES (text fields for annex range)
// ═══════════════════════════════════════════════════════════════
export const ANNEX_FIELDS: Record<string, FieldCoordinate> = {
  // "Anexele nr." — de la
  anexe_nr_de_la: { x: 73, y: 82, fontSize: 8, maxWidth: 20 },
  // "până la"
  anexe_nr_pana_la: { x: 107, y: 82, fontSize: 8, maxWidth: 20 },
};
