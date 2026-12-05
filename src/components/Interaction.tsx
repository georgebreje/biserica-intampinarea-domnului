"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { createContext, useContext, useRef, useState } from "react";
import { Heart, Menu, X, Copy } from "lucide-react";
import Link from "next/link";
import { parish } from "../config/parish";
import { nav, pending } from "../content/site";
const Open = createContext<() => void>(() => {});
export function DonationButton({ children }: { children: React.ReactNode }) {
  const open = useContext(Open);
  return (
    <button className="button" onClick={open}>
      <Heart size={17} />
      {children}
    </button>
  );
}
export function Provider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false),
    [message, feedback] = useState("");
  const trigger = useRef<HTMLElement | null>(null);
  const d = parish.donation,
    ready =
      d.enabled &&
      [d.beneficiary, d.iban, d.bank, d.currency, d.reference].every((v) =>
        v?.trim(),
      );
  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      feedback(label);
    } catch {
      feedback("Selectați și copiați manual textul afișat.");
    }
  }
  return (
    <Open.Provider
      value={() => {
        trigger.current = document.activeElement as HTMLElement;
        feedback("");
        setOpen(true);
      }}
    >
      {children}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="overlay" />
          <Dialog.Content
            className="dialog"
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              trigger.current?.focus();
            }}
          >
            <Dialog.Close className="close" aria-label="Închide">
              <X />
            </Dialog.Close>
            <small>DONAȚII PRIN TRANSFER BANCAR</small>
            <Dialog.Title>Susține ridicarea bisericii</Dialog.Title>
            <Dialog.Description>
              {ready
                ? "Puteți contribui prin transfer bancar, folosind datele oficiale ale parohiei."
                : pending}
            </Dialog.Description>
            {ready && (
              <>
                <dl>
                  {Object.entries({
                    Beneficiar: d.beneficiary,
                    "Cont IBAN": d.iban,
                    Banca: d.bank,
                    Moneda: d.currency,
                    "Detalii transfer": d.reference,
                  }).map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <p>
                  Transferul se efectuează direct din aplicația dumneavoastră
                  bancară.
                </p>
              </>
            )}
            <button
              disabled={!ready}
              className="button"
              onClick={() => copy(d.iban!, "IBAN copiat")}
            >
              <Copy size={16} />
              Copiază IBAN-ul
            </button>
            {ready && (
              <button
                className="secondary"
                onClick={() =>
                  copy(d.reference!, "Detaliile transferului au fost copiate.")
                }
              >
                Copiază detaliile transferului
              </button>
            )}
            {ready && (
              <button
                className="secondary"
                onClick={() => copy(d.beneficiary!, "Beneficiar copiat")}
              >
                Copiază beneficiarul
              </button>
            )}
            <div role="status">{message}</div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </Open.Provider>
  );
}
export function Navigation() {
  const [open, set] = useState(false);
  return (
    <>
      <button
        className="toggle"
        aria-expanded={open}
        aria-controls="navigation"
        aria-label="Meniu"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        id="navigation"
        className={open ? "opened" : ""}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            set(false);
            document.querySelector<HTMLButtonElement>(".toggle")?.focus();
          }
        }}
      >
        {nav.map(([url, label]) => (
          <Link key={url} href={url} onClick={() => set(false)}>
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
