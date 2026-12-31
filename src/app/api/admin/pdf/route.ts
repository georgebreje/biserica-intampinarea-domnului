import JSZip from "jszip";
import { isAdmin } from "../../../../lib/auth";
import { query } from "../../../../lib/db";
import { declarationPdf, pdfName } from "../../../../lib/pdf/declaration";
import { zipLimit, type Declaration } from "../../../../lib/records";

export const maxDuration = 60;

/** Un singur id → PDF; mai multe → arhivă ZIP. PDF-urile nu sunt păstrate pe server. */
export async function GET(request: Request) {
  if (!(await isAdmin()))
    return Response.json({ error: "Neautorizat" }, { status: 401 });
  const ids = new URL(request.url).searchParams.getAll("id");
  if (
    !ids.length ||
    ids.length > zipLimit ||
    !ids.every((id) => /^[0-9a-f-]{36}$/.test(id))
  )
    return Response.json({ error: "Selecție nevalidă" }, { status: 400 });
  try {
    const rows = await query<Declaration & { semnatura: string | null }>(
      "select * from declaratii_230 where id = any($1::uuid[])",
      [ids],
    );
    if (!rows.length)
      return Response.json({ error: "Formularul nu există" }, { status: 404 });
    let body: Uint8Array;
    let name: string;
    if (ids.length === 1) {
      body = await declarationPdf(rows[0]);
      name = pdfName(rows[0]);
    } else {
      const zip = new JSZip();
      for (const row of rows) zip.file(pdfName(row), await declarationPdf(row));
      body = await zip.generateAsync({ type: "uint8array" });
      name = "formulare-230.zip";
    }
    await query(
      "update declaratii_230 set pdf_descarcat_la = now() where id = any($1::uuid[])",
      [rows.map((r) => r.id)],
    );
    return new Response(body as Uint8Array<ArrayBuffer>, {
      headers: {
        "Content-Type":
          ids.length === 1 ? "application/pdf" : "application/zip",
        "Content-Disposition": `attachment; filename="${name}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (e) {
    console.error("[pdf]", e instanceof Error ? e.message : "eroare");
    return Response.json(
      { error: "PDF-ul nu a putut fi generat" },
      { status: 500 },
    );
  }
}
