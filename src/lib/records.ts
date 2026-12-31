export type Declaration = {
  id: string;
  an: number;
  nume: string;
  initiala_tata: string;
  prenume: string;
  cnp: string;
  judet: string;
  localitate: string;
  strada: string;
  numar: string;
  bloc: string;
  scara: string;
  etaj: string;
  apartament: string;
  telefon: string;
  email: string;
  doi_ani: boolean;
  semnat: boolean;
  status: string;
  pdf_descarcat_la: string | null;
  creat_la: string;
};
export type Pomelnic = {
  id: string;
  cod: string;
  suma: number;
  vii: string;
  adormiti: string;
  status: string;
  creat_la: string;
};
export const declarationStatuses: Record<string, string> = {
  nou: "Nou",
  procesat: "Procesat",
  arhivat: "Arhivat",
};
export const pomelnicStatuses: Record<string, string> = {
  nou: "Nou",
  pomenit: "Pomenit",
  arhivat: "Arhivat",
};
export const zipLimit = 40;
