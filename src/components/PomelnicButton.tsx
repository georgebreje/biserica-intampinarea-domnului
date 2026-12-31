"use client";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { BookHeart, X } from "lucide-react";
import { submitPomelnic } from "../actions/public";
import { amounts, maxNames, parseAmount } from "../lib/validation";
import PaymentDetails, { paymentReady } from "./PaymentDetails";

export default function PomelnicButton({ ready }: { ready: boolean }) {
  const [amount, setAmount] = useState("");
  const [other, setOther] = useState(false);
  const [living, setLiving] = useState("");
  const [departed, setDeparted] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<{ code: string; amount: string } | null>(
    null,
  );
  const field = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  function changed(open: boolean) {
    // După o trimitere reușită, următoarea deschidere pornește de la zero.
    if (open && sent) {
      setSent(null);
      setAmount("");
      setOther(false);
      setLiving("");
      setDeparted("");
      setConsent(false);
    }
    if (open) setError("");
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    const value = parseAmount(amount);
    if (value === null) {
      setError("Alegeți sau introduceți o sumă de minimum 1 RON.");
      field.current?.focus();
      return;
    }
    if (!living.trim() && !departed.trim())
      return setError("Scrieți cel puțin un nume, la vii sau la adormiți.");
    if (!consent)
      return setError("Bifați acordul pentru a trimite pomelnicul.");
    setError("");
    setSending(true);
    try {
      const result = await submitPomelnic({
        amount,
        living,
        departed,
        consent,
      });
      if (result.ok && result.code) {
        setSent({ code: result.code, amount: value.toLocaleString("ro-RO") });
        title.current?.focus();
      } else setError(result.error ?? "Pomelnicul nu a putut fi trimis.");
    } catch {
      setError("Conexiunea a eșuat. Vă rugăm să încercați din nou.");
    } finally {
      setSending(false);
    }
  }
  return (
    <Dialog.Root onOpenChange={changed}>
      <Dialog.Trigger className="button">
        <BookHeart size={17} />
        Pomelnic
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content className="dialog pomelnic">
          <Dialog.Close className="close" aria-label="Închide">
            <X />
          </Dialog.Close>
          <small>Rugăciune și pomenire</small>
          <Dialog.Title ref={title} tabIndex={-1}>
            {sent ? "Pomelnicul a fost trimis" : "Pomelnic"}
          </Dialog.Title>
          {sent ? (
            <>
              <Dialog.Description>
                Codul pomelnicului este <strong>{sent.code}</strong>.
                {paymentReady &&
                  ` Pentru darul de ${sent.amount} RON, folosiți unul dintre conturile de mai jos și scrieți codul la detaliile transferului.`}
              </Dialog.Description>
              {paymentReady && (
                <PaymentDetails
                  reference={`Pomelnic ${sent.code}`}
                  tracked={false}
                />
              )}
            </>
          ) : !ready ? (
            <Dialog.Description>
              Trimiterea online a pomelnicelor nu este disponibilă momentan. Vă
              rugăm să reveniți în curând.
            </Dialog.Description>
          ) : (
            <form onSubmit={submit} onChange={() => setError("")} noValidate>
              <Dialog.Description>
                Alegeți suma și scrieți numele de botez ale celor pentru care
                doriți rugăciune.
              </Dialog.Description>
              <div className="field">
                <label htmlFor="pomelnic-suma">Suma (RON)</label>
                <input
                  id="pomelnic-suma"
                  ref={field}
                  inputMode="decimal"
                  autoComplete="off"
                  value={amount}
                  maxLength={8}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    setOther(true);
                  }}
                />
                <div
                  className="amounts"
                  role="group"
                  aria-label="Sume sugerate"
                >
                  {amounts.map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={!other && amount === String(value)}
                      onClick={() => {
                        setError("");
                        setAmount(String(value));
                        setOther(false);
                      }}
                    >
                      {value} RON
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-pressed={other}
                    onClick={() => {
                      setAmount("");
                      setOther(true);
                      field.current?.focus();
                    }}
                  >
                    Altă sumă
                  </button>
                </div>
              </div>
              <div className="field">
                <label htmlFor="pomelnic-vii">Vii</label>
                <textarea
                  id="pomelnic-vii"
                  rows={3}
                  maxLength={maxNames}
                  value={living}
                  onChange={(e) => setLiving(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="pomelnic-adormiti">Adormiți</label>
                <textarea
                  id="pomelnic-adormiti"
                  rows={3}
                  maxLength={maxNames}
                  value={departed}
                  onChange={(e) => setDeparted(e.target.value)}
                />
              </div>
              <label className="check">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  Sunt de acord ca parohia să folosească numele scrise mai sus
                  pentru pomenire, conform{" "}
                  <Link href="/politica-de-confidentialitate" target="_blank">
                    politicii de confidențialitate
                  </Link>
                  .
                </span>
              </label>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <button className="button wide" disabled={sending}>
                {sending ? "Se trimite…" : "Trimite pomelnicul"}
              </button>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
