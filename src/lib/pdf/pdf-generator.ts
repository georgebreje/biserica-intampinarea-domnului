/**
 * PDF Generator — fills the ANAF 230 template with data from a Declaration230 row.
 * Copied from anaf-230-auto-app/src/pdf-generator.ts
 *
 * Loads the flat PDF template, draws text/images at mapped coordinates,
 * and returns the filled PDF as a Uint8Array.
 */

import { PDFDocument, PDFFont, PDFPage, rgb } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import * as fs from "node:fs";
import * as path from "node:path";
import type { Declaration230 } from "./types";
import {
  TEXT_FIELDS,
  BOX_FIELDS,
  CHECKBOX_FIELDS,
  SIGNATURE_FIELDS,
  ANNEX_FIELDS,
} from "./coordinates";

// Blue ink color used for all form text
const FORM_TEXT_COLOR = rgb(0, 0, 0.75);

// ── Paths (use process.cwd() for Next.js compatibility) ──────
const TEMPLATE_PATH = path.join(
  process.cwd(),
  "assets",
  "230_OPANAF_15_2021.pdf"
);
const FONT_PATH = path.join(
  process.cwd(),
  "assets",
  "fonts",
  "Roboto-Variable.ttf"
);

// Cache template and font bytes so we don't re-read from disk for every row
let cachedTemplateBytes: Buffer | null = null;
let cachedFontBytes: Buffer | null = null;

function getTemplateBytes(): Buffer {
  if (!cachedTemplateBytes) {
    cachedTemplateBytes = fs.readFileSync(TEMPLATE_PATH);
  }
  return cachedTemplateBytes;
}

function getFontBytes(): Buffer {
  if (!cachedFontBytes) {
    cachedFontBytes = fs.readFileSync(FONT_PATH);
  }
  return cachedFontBytes;
}

// ── Field value mapping ──────────────────────────────────────

/**
 * Maps a Declaration230 row to the text field keys used in coordinates.ts
 */
function getTextFieldValues(
  row: Declaration230
): Record<string, string | null | undefined> {
  return {
    // Section I
    nume: row.nume,
    initiala_tatalui: row.initiala_tatalui,
    prenume: row.prenume,
    email: row.email,
    strada: row.strada,
    numar: row.numar,
    bloc: row.bloc,
    scara: row.scara,
    etaj: row.etaj,
    apartament: row.apartament,
    judet_sector: row.judet_sector,
    localitate: row.localitate,
    telefon: row.telefon,
    fax: row.fax,

    // Section II.1
    contract_nr_data: row.contract_nr_data,
    documente_plata_nr_data: row.documente_plata_nr_data,
    suma_platita: row.suma_platita != null ? String(row.suma_platita) : null,

    // Section II.2
    cod_fiscal_entitate: row.cod_fiscal_entitate,
    denumire_entitate: row.denumire_entitate,
    iban: row.iban,
    procent_impozit:
      row.procent_impozit != null ? String(row.procent_impozit) : null,
    suma_lei: row.suma_lei != null ? String(row.suma_lei) : null,

    // Section III
    imputernicit_cod_fiscal: row.imputernicit_cod_fiscal,
    imputernicit_nume: row.imputernicit_nume,
    imputernicit_strada: row.imputernicit_strada,
    imputernicit_numar: row.imputernicit_numar,
    imputernicit_bloc: row.imputernicit_bloc,
    imputernicit_scara: row.imputernicit_scara,
    imputernicit_etaj: row.imputernicit_etaj,
    imputernicit_ap: row.imputernicit_ap,
    imputernicit_judet: row.imputernicit_judet,
    imputernicit_localitate: row.imputernicit_localitate,
    imputernicit_cod_postal: row.imputernicit_cod_postal,
    imputernicit_telefon: row.imputernicit_telefon,
    imputernicit_fax: row.imputernicit_fax,
    imputernicit_email: row.imputernicit_email,
  };
}

/**
 * Maps a Declaration230 row to box field values (character arrays)
 */
function getBoxFieldValues(
  row: Declaration230
): Record<string, string | null> {
  return {
    anul: String(row.anul),
    cnp: row.cnp,
    cod_postal: row.cod_postal,
  };
}

/**
 * Maps a Declaration230 row to checkbox booleans
 */
function getCheckboxValues(
  row: Declaration230
): Record<string, boolean> {
  return {
    bursa_privata: row.bursa_privata,
    sustinere_nonprofit: row.sustinere_nonprofit,
    optiune_2_ani: row.optiune_2_ani,
  };
}

// ── Main generator ───────────────────────────────────────────

/**
 * Generate a filled PDF for a single declaration row.
 * Returns the PDF bytes as Uint8Array.
 */
export async function generatePdf(
  row: Declaration230
): Promise<Uint8Array> {
  // Load template
  const pdfDoc = await PDFDocument.load(getTemplateBytes());
  pdfDoc.registerFontkit(fontkit);

  // Embed custom font (supports Romanian diacritics)
  const font = await pdfDoc.embedFont(getFontBytes(), { subset: true });

  const page = pdfDoc.getPages()[0];

  // 1. Draw text fields
  const textValues = getTextFieldValues(row);
  for (const [key, value] of Object.entries(textValues)) {
    if (!value) continue;
    const coords = TEXT_FIELDS[key];
    if (!coords) {
      console.warn(`No coordinates defined for text field: ${key}`);
      continue;
    }
    drawTextField(page, font, value, coords);
  }

  // 2. Draw box fields (per-character)
  const boxValues = getBoxFieldValues(row);
  for (const [key, value] of Object.entries(boxValues)) {
    if (!value) continue;
    const coords = BOX_FIELDS[key];
    if (!coords) {
      console.warn(`No coordinates defined for box field: ${key}`);
      continue;
    }
    drawBoxField(page, font, value, coords);
  }

  // 3. Draw checkboxes
  const checkboxValues = getCheckboxValues(row);
  for (const [key, checked] of Object.entries(checkboxValues)) {
    if (!checked) continue;
    const coords = CHECKBOX_FIELDS[key];
    if (!coords) {
      console.warn(`No coordinates defined for checkbox: ${key}`);
      continue;
    }
    drawCheckbox(page, font, coords);
  }

  // 4. Draw annex fields
  if (row.anexe_nr_de_la != null) {
    const coords = ANNEX_FIELDS.anexe_nr_de_la;
    if (coords) {
      drawTextField(page, font, String(row.anexe_nr_de_la), coords);
    }
  }
  if (row.anexe_nr_pana_la != null) {
    const coords = ANNEX_FIELDS.anexe_nr_pana_la;
    if (coords) {
      drawTextField(page, font, String(row.anexe_nr_pana_la), coords);
    }
  }

  // 5. Draw signatures
  if (row.semnatura_contribuabil) {
    await drawSignature(
      pdfDoc,
      page,
      row.semnatura_contribuabil,
      SIGNATURE_FIELDS.semnatura_contribuabil
    );
  }
  if (row.semnatura_imputernicit) {
    await drawSignature(
      pdfDoc,
      page,
      row.semnatura_imputernicit,
      SIGNATURE_FIELDS.semnatura_imputernicit
    );
  }

  return pdfDoc.save();
}

// ── Drawing helpers ──────────────────────────────────────────

/**
 * Draw a text string inside a field box, truncating if needed.
 */
function drawTextField(
  page: PDFPage,
  font: PDFFont,
  text: string,
  coords: { x: number; y: number; fontSize: number; maxWidth?: number }
): void {
  let displayText = text;

  // Truncate text to fit maxWidth if specified
  if (coords.maxWidth) {
    displayText = truncateToFit(font, text, coords.fontSize, coords.maxWidth);
  }

  page.drawText(displayText, {
    x: coords.x,
    y: coords.y,
    size: coords.fontSize,
    font,
    color: FORM_TEXT_COLOR,
  });
}

/**
 * Draw individual characters in per-character boxes (CNP, anul, etc.)
 */
function drawBoxField(
  page: PDFPage,
  font: PDFFont,
  value: string,
  coords: {
    xStart: number;
    y: number;
    charWidth: number;
    fontSize: number;
    count: number;
  }
): void {
  const chars = value.split("").slice(0, coords.count);

  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    const charActualWidth = font.widthOfTextAtSize(char, coords.fontSize);

    // Center the character within its box
    const boxCenterX = coords.xStart + i * coords.charWidth;
    const charX = boxCenterX + (coords.charWidth - charActualWidth) / 2;

    page.drawText(char, {
      x: charX,
      y: coords.y,
      size: coords.fontSize,
      font,
      color: FORM_TEXT_COLOR,
    });
  }
}

/**
 * Draw an "X" in a checkbox position.
 */
function drawCheckbox(
  page: PDFPage,
  font: PDFFont,
  coords: { x: number; y: number; size: number }
): void {
  page.drawText("X", {
    x: coords.x,
    y: coords.y,
    size: coords.size,
    font,
    color: FORM_TEXT_COLOR,
  });
}

/**
 * Draw a signature image from base64 data.
 * Supports PNG and JPEG formats.
 */
async function drawSignature(
  pdfDoc: PDFDocument,
  page: PDFPage,
  base64Data: string,
  coords: { x: number; y: number; width: number; height: number }
): Promise<void> {
  try {
    // Strip data URI prefix if present
    let rawBase64 = base64Data;
    if (rawBase64.startsWith("data:")) {
      rawBase64 = rawBase64.split(",")[1] || rawBase64;
    }

    const imageBytes = Buffer.from(rawBase64, "base64");

    // Detect image format from first bytes
    let image;
    if (isPng(imageBytes)) {
      image = await pdfDoc.embedPng(imageBytes);
    } else {
      image = await pdfDoc.embedJpg(imageBytes);
    }

    // Scale to fit within the signature box while maintaining aspect ratio
    const imgAspect = image.width / image.height;
    const boxAspect = coords.width / coords.height;

    let drawWidth = coords.width;
    let drawHeight = coords.height;

    if (imgAspect > boxAspect) {
      // Image is wider than box — fit by width
      drawHeight = coords.width / imgAspect;
    } else {
      // Image is taller than box — fit by height
      drawWidth = coords.height * imgAspect;
    }

    // Center within the box
    const xOffset = coords.x + (coords.width - drawWidth) / 2;
    const yOffset = coords.y + (coords.height - drawHeight) / 2;

    page.drawImage(image, {
      x: xOffset,
      y: yOffset,
      width: drawWidth,
      height: drawHeight,
    });
  } catch (error) {
    console.warn(
      `Failed to embed signature image: ${error instanceof Error ? error.message : error}`
    );
  }
}

// ── Utilities ────────────────────────────────────────────────

/**
 * Truncate text to fit within maxWidth, adding "..." if truncated.
 */
function truncateToFit(
  font: PDFFont,
  text: string,
  fontSize: number,
  maxWidth: number
): string {
  const fullWidth = font.widthOfTextAtSize(text, fontSize);
  if (fullWidth <= maxWidth) return text;

  const ellipsis = "...";
  const ellipsisWidth = font.widthOfTextAtSize(ellipsis, fontSize);

  let truncated = text;
  while (
    truncated.length > 0 &&
    font.widthOfTextAtSize(truncated, fontSize) + ellipsisWidth > maxWidth
  ) {
    truncated = truncated.slice(0, -1);
  }

  return truncated + ellipsis;
}

/**
 * Check if bytes represent a PNG file (magic bytes: 137 80 78 71)
 */
function isPng(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 4 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  );
}
