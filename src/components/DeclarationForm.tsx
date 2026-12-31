"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { submitDeclaration } from "../actions/public";
import {
  emptyDeclaration,
  maxLength,
  validateDeclaration,
  validateField,
  type DeclarationField,
  type FieldErrors,
} from "../lib/validation";
import SignaturePad from "./SignaturePad";

export default function DeclarationForm() {
  const [data, setData] = useState(emptyDeclaration);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [places, setPlaces] = useState<Record<string, string[]> | null>(null);
  const [placesFailed, setPlacesFailed] = useState(false);
  const [twoYears, setTwoYears] = useState(true);
  const [signature, setSignature] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    fetch("/date/localitati.json")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setPlaces)
      .catch(() => setPlacesFailed(true));
  }, []);
  useEffect(() => {
    if (sent) done.current?.focus();
  }, [sent]);

  function change(name: DeclarationField, value: string) {
    setData((d) => ({
      ...d,
      [name]: value,
      ...(name === "judet" ? { localitate: "" } : {}),
    }));
    // O eroare afișată dispare imediat ce câmpul devine corect.
    if (errors[name])
      setErrors((e) => ({ ...e, [name]: validateField(name, value) }));
  }
  function showErrors(found: FieldErrors) {
    setErrors(found);
    const first = Object.keys(data).find((k) => found[k as DeclarationField]);
    if (first)
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    const found = validateDeclaration(data);
    if (Object.keys(found).length) {
      setError("Verificați câmpurile marcate.");
      return showErrors(found);
    }
    if (!consent)
      return setError("Bifați acordul pentru a trimite formularul.");
    setError("");
    setSending(true);
    try {
      const result = await submitDeclaration({
        data,
        twoYears,
        signature,
        consent,
      });
      if (result.ok) {
        setSent(true);
        setData(emptyDeclaration);
        setSignature("");
      } else {
        setError(result.error ?? "Formularul nu a putut fi trimis.");
        if (result.fields) showErrors(result.fields);
      }
    } catch {
      setError(
        "Conexiunea a eșuat. Datele nu au fost trimise, încercați din nou.",
      );
    } finally {
      setSending(false);
    }
  }

  function describe(name: DeclarationField, hint?: string) {
    return {
      id: name,
      name,
      value: data[name],
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby":
        [errors[name] && name + "-eroare", hint && name + "-ajutor"]
          .filter(Boolean)
          .join(" ") || undefined,
      onBlur: () => {
        if (data[name])
          setErrors((e) => ({ ...e, [name]: validateField(name, data[name]) }));
      },
    };
  }
  const wrap = (
    name: DeclarationField,
    label: string,
    control: React.ReactNode,
    hint?: string,
  ) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {control}
      {hint && <small id={name + "-ajutor"}>{hint}</small>}
      {errors[name] && (
        <p className="field-error" id={name + "-eroare"}>
          {errors[name]}
        </p>
      )}
    </div>
  );
  const input = (
    name: DeclarationField,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
    hint?: string,
  ) =>
    wrap(
      name,
      label,
      <input
        maxLength={maxLength[name]}
        {...props}
        {...describe(name, hint)}
        onChange={(e) => change(name, e.target.value)}
      />,
      hint,
    );

  if (sent)
    return (
      <div className="form-done">
        <h2 ref={done} tabIndex={-1}>
          Vă mulțumim!
        </h2>
        <p>
          Formularul 230 a ajuns la parohie. Dumnezeu să vă răsplătească
          sprijinul pentru ridicarea bisericii.
        </p>
        <button
          className="secondary"
          onClick={() => {
            setSent(false);
            setConsent(false);
            setTwoYears(true);
          }}
        >
          Completează pentru altă persoană
        </button>
      </div>
    );
  return (
    <form
      ref={form}
      className="form"
      onSubmit={submit}
      onChange={() => setError("")}
      noValidate
    >
      <p>Câmpurile marcate cu * sunt obligatorii.</p>
      <fieldset>
        <legend>Date personale</legend>
        <div className="row">
          {input("nume", "Nume *", {
            autoComplete: "family-name",
            required: true,
          })}
          {input("prenume", "Prenume *", {
            autoComplete: "given-name",
            required: true,
          })}
        </div>
        <div className="row">
          {input("cnp", "CNP *", {
            inputMode: "numeric",
            autoComplete: "off",
            required: true,
          })}
          {input("initiala_tata", "Inițiala tatălui", { autoComplete: "off" })}
        </div>
      </fieldset>
      <fieldset>
        <legend>Adresa din buletin</legend>
        <div className="row">
          {wrap(
            "judet",
            "Județ *",
            placesFailed ? (
              <input
                {...describe("judet")}
                maxLength={maxLength.judet}
                onChange={(e) => change("judet", e.target.value)}
              />
            ) : (
              <select
                {...describe("judet")}
                required
                disabled={!places}
                onChange={(e) => change("judet", e.target.value)}
              >
                <option value="">
                  {places ? "Alegeți județul" : "Se încarcă…"}
                </option>
                {Object.keys(places ?? {}).map((j) => (
                  <option key={j}>{j}</option>
                ))}
              </select>
            ),
          )}
          {wrap(
            "localitate",
            "Localitate *",
            placesFailed ? (
              <input
                {...describe("localitate")}
                maxLength={maxLength.localitate}
                onChange={(e) => change("localitate", e.target.value)}
              />
            ) : (
              <select
                {...describe("localitate")}
                required
                disabled={!data.judet}
                onChange={(e) => change("localitate", e.target.value)}
              >
                <option value="">
                  {data.judet ? "Alegeți localitatea" : "Alegeți întâi județul"}
                </option>
                {(places?.[data.judet] ?? []).map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            ),
          )}
        </div>
        <div className="row street">
          {input("strada", "Stradă *", { required: true })}
          {input("numar", "Număr *", { required: true })}
        </div>
        <div className="row four">
          {input("bloc", "Bloc")}
          {input("scara", "Scară")}
          {input("etaj", "Etaj")}
          {input("apartament", "Apartament")}
        </div>
      </fieldset>
      <fieldset>
        <legend>Contact (opțional)</legend>
        <div className="row">
          {input("telefon", "Telefon", { type: "tel", autoComplete: "tel" })}
          {input("email", "Email", { type: "email", autoComplete: "email" })}
        </div>
      </fieldset>
      <fieldset>
        <legend>Redirecționez pe o perioadă de 2 ani</legend>
        <div className="choices">
          {[true, false].map((value) => (
            <label key={String(value)} className="check">
              <input
                type="radio"
                name="doi-ani"
                checked={twoYears === value}
                onChange={() => setTwoYears(value)}
              />
              <span>{value ? "Da, 2 ani" : "Nu, doar un an"}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Semnătura</legend>
        <p>
          Semnați în casetă cu degetul sau cu mouse-ul. Dacă nu puteți semna
          aici, trimiteți formularul fără semnătură și îl veți semna la parohie.
        </p>
        <SignaturePad onChange={setSignature} />
      </fieldset>
      <label className="check">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <span>
          Sunt de acord ca parohia să folosească aceste date pentru întocmirea
          și depunerea formularului 230, conform{" "}
          <Link href="/politica-de-confidentialitate" target="_blank">
            politicii de confidențialitate
          </Link>
          . *
        </span>
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="button wide" disabled={sending}>
        {sending ? "Se trimite…" : "Trimite formularul 230"}
      </button>
    </form>
  );
}
