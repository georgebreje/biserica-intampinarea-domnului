import "server-only";
import { parish } from "../../config/parish";
import type { Declaration } from "../records";
import { generatePdf } from "./pdf-generator";

type Row = Declaration & { semnatura: string | null };

/** Completează formularul ANAF 230 cu datele contribuabilului și ale parohiei. */
export async function declarationPdf(row: Row) {
  const optional = (value: string) => value || null;
  return generatePdf({
    id: row.id,
    anul: row.an,
    nume: row.nume,
    initiala_tatalui: optional(row.initiala_tata),
    prenume: row.prenume,
    cnp: row.cnp,
    email: optional(row.email),
    strada: row.strada,
    numar: row.numar,
    bloc: optional(row.bloc),
    scara: optional(row.scara),
    etaj: optional(row.etaj),
    apartament: optional(row.apartament),
    judet_sector: row.judet,
    localitate: row.localitate,
    cod_postal: null,
    telefon: optional(row.telefon),
    fax: null,
    bursa_privata: false,
    contract_nr_data: null,
    documente_plata_nr_data: null,
    suma_platita: null,
    sustinere_nonprofit: true,
    optiune_2_ani: row.doi_ani,
    cod_fiscal_entitate: parish.redirect230.fiscalCode,
    denumire_entitate: parish.redirect230.name,
    iban: parish.redirect230.iban,
    procent_impozit: parish.redirect230.percent,
    suma_lei: null,
    imputernicit_cod_fiscal: null,
    imputernicit_nume: null,
    imputernicit_strada: null,
    imputernicit_numar: null,
    imputernicit_bloc: null,
    imputernicit_scara: null,
    imputernicit_etaj: null,
    imputernicit_ap: null,
    imputernicit_judet: null,
    imputernicit_localitate: null,
    imputernicit_cod_postal: null,
    imputernicit_telefon: null,
    imputernicit_fax: null,
    imputernicit_email: null,
    semnatura_contribuabil: row.semnatura,
    semnatura_imputernicit: null,
    anexe_nr_de_la: null,
    anexe_nr_pana_la: null,
    generated_pdf_path: null,
    created_at: row.creat_la,
    updated_at: row.creat_la,
  });
}

/** Nume de fișier fără CNP, ca acesta să nu ajungă în istoricul descărcărilor. */
export function pdfName(row: Declaration) {
  const plain = `${row.nume}-${row.prenume}`
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^A-Za-z0-9]+/g, "-");
  return `230-${row.an}-${plain}-${row.id.slice(0, 8)}.pdf`;
}
