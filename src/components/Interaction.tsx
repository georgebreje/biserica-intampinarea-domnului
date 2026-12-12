"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { createContext, useContext, useRef, useState } from "react";
import { Heart, Menu, X, Copy } from "lucide-react";
import Link from "next/link";
import { parish } from "../config/parish";
import { nav, pending } from "../content/site";
import { track } from "./Analytics";
const Open = createContext<() => void>(() => {});
export function DonationButton({
  children,
  location,
}: {
  children: React.ReactNode;
  location: string;
}) {
  const open = useContext(Open);
  return (
    <button
      className="button"
      onClick={() => {
        track("click_doneaza", { locatie_buton: location });
        open();
      }}
    >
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
    bankReady =
      d.enabled && [d.beneficiary, d.iban, d.reference].every((v) => v?.trim()),
    revolutIban = d.enabled ? d.revolutIban?.trim() : undefined,
    mobile = d.enabled ? d.mobile?.trim() : undefined,
    ready = Boolean(bankReady || revolutIban || mobile);
  const account = (
    title: string,
    holder: string | null,
    value: string,
    clipboard: string,
    action: string,
    done: string,
    cont: string,
  ) => (
    <div className="account">
      <strong>{title}</strong>
      {holder && (
        <button
          className="holder"
          aria-label={`Copiază beneficiarul: ${holder}`}
          onClick={() => copy(holder, "Beneficiar copiat")}
        >
          Beneficiar: {holder}
        </button>
      )}
      <button
        className="number"
        aria-label={`${action}: ${value}`}
        onClick={() => copy(clipboard, done, cont)}
      >
        {value}
      </button>
      <button
        className="button compact"
        onClick={() => copy(clipboard, done, cont)}
      >
        <Copy size={14} />
        {action}
      </button>
    </div>
  );
  async function copy(value: string, label: string, cont?: string) {
    try {
      await navigator.clipboard.writeText(value);
      feedback(label);
      if (cont) track("copiaza_iban", { cont });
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
                ? "Puteți contribui folosind datele de mai jos. Apăsați pe număr sau pe beneficiar pentru a-l copia."
                : pending}
            </Dialog.Description>
            {bankReady &&
              account(
                "Cont IBAN în lei (RON)",
                d.beneficiary,
                d.iban!,
                d.iban!,
                "Copiază IBAN-ul",
                "IBAN copiat",
                "iban-ron",
              )}
            {bankReady &&
              d.ibanEur &&
              account(
                "Cont IBAN în euro (EUR)",
                d.beneficiary,
                d.ibanEur,
                d.ibanEur,
                "Copiază IBAN-ul",
                "IBAN EUR copiat",
                "iban-eur",
              )}
            {revolutIban &&
              account(
                "IBAN Revolut",
                d.revolutBeneficiary,
                revolutIban,
                revolutIban,
                "Copiază IBAN-ul",
                "IBAN Revolut copiat",
                "iban-revolut",
              )}
            {mobile &&
              account(
                "BT Pay sau Revolut, pe numărul de telefon",
                d.mobileHolder,
                mobile,
                mobile.replace(/\s/g, ""),
                "Copiază numărul",
                "Număr de telefon copiat",
                "telefon",
              )}
            {ready ? (
              <>
                <p>
                  Detalii transfer: <strong>{d.reference}</strong>
                </p>
                <button
                  className="secondary compact"
                  onClick={() =>
                    copy(
                      d.reference!,
                      "Detaliile transferului au fost copiate.",
                    )
                  }
                >
                  Copiază detaliile transferului
                </button>
                <p>
                  Transferul se efectuează direct din aplicația dumneavoastră
                  bancară.
                </p>
              </>
            ) : (
              <button disabled className="button compact">
                <Copy size={14} />
                Copiază IBAN-ul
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
