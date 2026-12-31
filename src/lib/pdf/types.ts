/**
 * Type definitions for the ANAF 230 declarations table.
 * Copied from anaf-230-auto-app/src/types.ts
 */

export interface Declaration230 {
  id: string;

  // Year
  anul: number;

  // Section I: Taxpayer identification
  nume: string;
  initiala_tatalui: string | null;
  prenume: string;
  cnp: string; // 13 digits
  email: string | null;
  strada: string | null;
  numar: string | null;
  bloc: string | null;
  scara: string | null;
  etaj: string | null;
  apartament: string | null;
  judet_sector: string | null;
  localitate: string | null;
  cod_postal: string | null; // 6 digits
  telefon: string | null;
  fax: string | null;

  // Section II.1: Private scholarship
  bursa_privata: boolean;
  contract_nr_data: string | null;
  documente_plata_nr_data: string | null;
  suma_platita: number | null;

  // Section II.2: Nonprofit / religious entity support
  sustinere_nonprofit: boolean;
  optiune_2_ani: boolean;
  cod_fiscal_entitate: string | null;
  denumire_entitate: string | null;
  iban: string | null;
  procent_impozit: number | null;
  suma_lei: number | null;

  // Section III: Representative identification
  imputernicit_cod_fiscal: string | null;
  imputernicit_nume: string | null;
  imputernicit_strada: string | null;
  imputernicit_numar: string | null;
  imputernicit_bloc: string | null;
  imputernicit_scara: string | null;
  imputernicit_etaj: string | null;
  imputernicit_ap: string | null;
  imputernicit_judet: string | null;
  imputernicit_localitate: string | null;
  imputernicit_cod_postal: string | null;
  imputernicit_telefon: string | null;
  imputernicit_fax: string | null;
  imputernicit_email: string | null;

  // Signatures (base64 PNG)
  semnatura_contribuabil: string | null;
  semnatura_imputernicit: string | null;

  // Annexes
  anexe_nr_de_la: number | null;
  anexe_nr_pana_la: number | null;

  // Output tracking
  generated_pdf_path: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * PDF coordinate definition for a text field
 */
export interface FieldCoordinate {
  x: number;
  y: number;
  fontSize: number;
  maxWidth?: number;
}

/**
 * Coordinate definition for box-per-character fields (CNP, cod postal, anul)
 */
export interface BoxFieldCoordinate {
  xStart: number;
  y: number;
  charWidth: number; // spacing between character centers
  fontSize: number;
  count: number; // number of boxes
}

/**
 * Coordinate definition for checkboxes
 */
export interface CheckboxCoordinate {
  x: number;
  y: number;
  size: number;
}

/**
 * Coordinate definition for signature image areas
 */
export interface SignatureCoordinate {
  x: number;
  y: number;
  width: number;
  height: number;
}

