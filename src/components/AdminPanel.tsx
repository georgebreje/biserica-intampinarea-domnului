"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Download, RefreshCw, Trash2, X } from "lucide-react";
import { remove, setStatus } from "../actions/admin";
import {
  declarationStatuses,
  pomelnicStatuses,
  zipLimit,
  type Declaration,
  type Pomelnic,
} from "../lib/records";

type Kind = "230" | "pomelnic";
const plain = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const date = (s: string) =>
  new Date(s).toLocaleString("ro-RO", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Europe/Bucharest",
  });
const pdfUrl = (ids: string[]) =>
  "/api/admin/pdf?" + ids.map((id) => "id=" + id).join("&");

export default function AdminPanel({
  declarations,
  pomelnice,
}: {
  declarations: Declaration[];
  pomelnice: Pomelnic[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Kind>("230");
  const [search, setSearch] = useState("");
  const [status, filterStatus] = useState("");
  const [pdf, filterPdf] = useState("");
  const [selected, select] = useState<string[]>([]);
  const [viewed, view] = useState<Declaration | null>(null);
  const [deleting, askDelete] = useState<{
    kind: Kind;
    id: string;
    label: string;
  } | null>(null);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  function run(action: () => Promise<void>) {
    setError("");
    start(async () => {
      try {
        await action();
      } catch {
        setError(
          "Modificarea nu a fost salvată. Reîncărcați pagina și reîncercați.",
        );
      }
    });
  }
  function open(kind: Kind) {
    setTab(kind);
    setSearch("");
    filterStatus("");
  }
  const statuses = tab === "230" ? declarationStatuses : pomelnicStatuses;
  const matches = (row: { status: string }, ...texts: string[]) =>
    (!status || row.status === status) &&
    plain(texts.join(" ")).includes(plain(search.trim()));
  const seen = new Map<string, number>();
  for (const d of declarations) {
    const key = d.an + d.cnp;
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  const shownDeclarations = declarations.filter(
    (d) =>
      matches(
        d,
        `${d.nume} ${d.prenume} ${d.nume}`,
        d.cnp,
        d.email,
        d.telefon,
        d.judet,
        d.localitate,
      ) &&
      (!pdf || (pdf === "da") === Boolean(d.pdf_descarcat_la)),
  );
  const shownPomelnice = pomelnice.filter((p) =>
    matches(p, p.cod, p.vii, p.adormiti, String(p.suma)),
  );
  const shownIds = shownDeclarations.map((d) => d.id);
  // Doar rândurile vizibile pot fi descărcate împreună.
  const chosen = selected.filter((id) => shownIds.includes(id));
  const refreshAfterDownload = () => setTimeout(() => router.refresh(), 2500);

  const statusSelect = (kind: Kind, id: string, value: string, who: string) => (
    <select
      aria-label={"Status pentru " + who}
      value={value}
      disabled={pending}
      onChange={(e) => {
        const next = e.target.value;
        run(() => setStatus(kind, id, next));
      }}
    >
      {Object.entries(
        kind === "230" ? declarationStatuses : pomelnicStatuses,
      ).map(([key, label]) => (
        <option key={key} value={key}>
          {label}
        </option>
      ))}
    </select>
  );
  const deleteButton = (kind: Kind, id: string, label: string) => (
    <button
      className="icon"
      aria-label={"Șterge " + label}
      onClick={() => askDelete({ kind, id, label })}
    >
      <Trash2 size={17} />
    </button>
  );
  const stats =
    tab === "230"
      ? [
          ["Total", declarations.length],
          ["Noi", declarations.filter((d) => d.status === "nou").length],
          ["Fără semnătură", declarations.filter((d) => !d.semnat).length],
          [
            "PDF descărcat",
            declarations.filter((d) => d.pdf_descarcat_la).length,
          ],
        ]
      : [
          ["Total", pomelnice.length],
          ["Noi", pomelnice.filter((p) => p.status === "nou").length],
          [
            "Sumă indicată",
            pomelnice.reduce((t, p) => t + p.suma, 0).toLocaleString("ro-RO") +
              " RON",
          ],
        ];

  return (
    <>
      <div className="tabs" role="group" aria-label="Secțiuni">
        <button aria-pressed={tab === "230"} onClick={() => open("230")}>
          Formulare 230
        </button>
        <button
          aria-pressed={tab === "pomelnic"}
          onClick={() => open("pomelnic")}
        >
          Pomelnice
        </button>
      </div>
      <dl className="stats">
        {stats.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {tab === "pomelnic" && (
        <p className="hint">
          Suma este cea indicată de credincios. Verificați în extrasul de cont
          transferul cu codul pomelnicului.
        </p>
      )}
      <div className="filters">
        <div className="field">
          <label htmlFor="cauta">Caută</label>
          <input
            id="cauta"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="filtru-status">Status</label>
          <select
            id="filtru-status"
            value={status}
            onChange={(e) => filterStatus(e.target.value)}
          >
            <option value="">Toate</option>
            {Object.entries(statuses).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
        {tab === "230" && (
          <div className="field">
            <label htmlFor="filtru-pdf">PDF</label>
            <select
              id="filtru-pdf"
              value={pdf}
              onChange={(e) => filterPdf(e.target.value)}
            >
              <option value="">Toate</option>
              <option value="nu">Nedescărcat</option>
              <option value="da">Descărcat</option>
            </select>
          </div>
        )}
        <button className="secondary" onClick={() => router.refresh()}>
          <RefreshCw size={16} />
          Reîncarcă
        </button>
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {tab === "230" && chosen.length > 0 && (
        <div className="bulk">
          <span>
            {chosen.length === 1
              ? "1 formular selectat"
              : chosen.length + " formulare selectate"}
          </span>
          {chosen.length <= zipLimit ? (
            <a
              className="button"
              href={pdfUrl(chosen)}
              onClick={refreshAfterDownload}
            >
              <Download size={16} />
              {chosen.length === 1 ? "Descarcă PDF" : "Descarcă ZIP"}
            </a>
          ) : (
            <span>Se pot descărca cel mult {zipLimit} odată.</span>
          )}
          <button className="secondary" onClick={() => select([])}>
            Deselectează
          </button>
        </div>
      )}
      {(tab === "230" ? shownDeclarations : shownPomelnice).length === 0 ? (
        <p className="notice">
          {(tab === "230" ? declarations : pomelnice).length
            ? "Niciun rezultat pentru filtrele alese."
            : tab === "230"
              ? "Nu a fost trimis încă niciun formular."
              : "Nu a fost trimis încă niciun pomelnic."}
        </p>
      ) : (
        <div
          className="records"
          tabIndex={0}
          role="region"
          aria-label="Rezultate"
        >
          {tab === "230" ? (
            <table>
              <thead>
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      aria-label="Selectează toate"
                      checked={chosen.length === shownIds.length}
                      onChange={(e) => select(e.target.checked ? shownIds : [])}
                    />
                  </th>
                  <th>Nume</th>
                  <th>CNP</th>
                  <th>Localitate</th>
                  <th>Trimis</th>
                  <th>Status</th>
                  <th>PDF</th>
                  <th>
                    <span className="sr">Acțiuni</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {shownDeclarations.map((d) => {
                  const who = `${d.nume} ${d.prenume}`;
                  return (
                    <tr key={d.id}>
                      <td>
                        <input
                          type="checkbox"
                          aria-label={"Selectează " + who}
                          checked={selected.includes(d.id)}
                          onChange={(e) =>
                            select(
                              e.target.checked
                                ? [...selected, d.id]
                                : selected.filter((id) => id !== d.id),
                            )
                          }
                        />
                      </td>
                      <td>
                        <button
                          className="linkbutton name"
                          onClick={() => view(d)}
                        >
                          {who}
                        </button>
                        {!d.semnat && (
                          <span className="tag">Fără semnătură</span>
                        )}
                        {seen.get(d.an + d.cnp)! > 1 && (
                          <span className="tag">CNP repetat</span>
                        )}
                      </td>
                      <td>{d.cnp}</td>
                      <td>{d.localitate}</td>
                      <td>{date(d.creat_la)}</td>
                      <td>{statusSelect("230", d.id, d.status, who)}</td>
                      <td>
                        <a
                          className="secondary compact"
                          href={pdfUrl([d.id])}
                          onClick={refreshAfterDownload}
                          aria-label={"Descarcă PDF pentru " + who}
                          title={
                            d.pdf_descarcat_la
                              ? "Ultima descărcare: " + date(d.pdf_descarcat_la)
                              : "Nedescărcat"
                          }
                        >
                          <Download size={15} />
                          {d.pdf_descarcat_la ? "Din nou" : "PDF"}
                        </a>
                      </td>
                      <td>
                        {deleteButton("230", d.id, "formularul lui " + who)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Cod</th>
                  <th>Suma</th>
                  <th>Vii</th>
                  <th>Adormiți</th>
                  <th>Trimis</th>
                  <th>Status</th>
                  <th>
                    <span className="sr">Acțiuni</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {shownPomelnice.map((p) => (
                  <tr key={p.id}>
                    <td>{p.cod}</td>
                    <td>{p.suma.toLocaleString("ro-RO")} RON</td>
                    <td className="names">{p.vii || "—"}</td>
                    <td className="names">{p.adormiti || "—"}</td>
                    <td>{date(p.creat_la)}</td>
                    <td>{statusSelect("pomelnic", p.id, p.status, p.cod)}</td>
                    <td>
                      {deleteButton("pomelnic", p.id, "pomelnicul " + p.cod)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
      <Dialog.Root open={!!viewed} onOpenChange={() => view(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="overlay" />
          <Dialog.Content className="dialog" aria-describedby={undefined}>
            <Dialog.Close className="close" aria-label="Închide">
              <X />
            </Dialog.Close>
            {viewed && (
              <>
                <Dialog.Title>
                  {viewed.nume} {viewed.prenume}
                </Dialog.Title>
                <dl className="details">
                  {[
                    ["Inițiala tatălui", viewed.initiala_tata],
                    ["CNP", viewed.cnp],
                    [
                      "Adresa",
                      [
                        `Str. ${viewed.strada} nr. ${viewed.numar}`,
                        viewed.bloc && "bl. " + viewed.bloc,
                        viewed.scara && "sc. " + viewed.scara,
                        viewed.etaj && "et. " + viewed.etaj,
                        viewed.apartament && "ap. " + viewed.apartament,
                        viewed.localitate,
                        viewed.judet,
                      ]
                        .filter(Boolean)
                        .join(", "),
                    ],
                    ["Telefon", viewed.telefon],
                    ["Email", viewed.email],
                    ["Venituri din anul", String(viewed.an)],
                    ["Perioada", viewed.doi_ani ? "2 ani" : "1 an"],
                    ["Semnătură", viewed.semnat ? "Da" : "Nu"],
                    ["Trimis", date(viewed.creat_la)],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value || "—"}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <Dialog.Root open={!!deleting} onOpenChange={() => askDelete(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="overlay" />
          <Dialog.Content className="dialog" role="alertdialog">
            <Dialog.Title>Confirmați ștergerea</Dialog.Title>
            <Dialog.Description>
              Ștergeți definitiv {deleting?.label}? Datele nu mai pot fi
              recuperate.
            </Dialog.Description>
            <div className="actions">
              <Dialog.Close className="secondary">Renunță</Dialog.Close>
              <button
                className="button"
                onClick={() => {
                  if (!deleting) return;
                  const { kind, id } = deleting;
                  askDelete(null);
                  run(() => remove(kind, id));
                }}
              >
                Șterge definitiv
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
