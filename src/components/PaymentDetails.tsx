"use client";
import { useState } from "react";
import { Copy } from "lucide-react";
import { parish } from "../config/parish";
import { track } from "./Analytics";

const d = parish.donation,
  bankReady =
    d.enabled && [d.beneficiary, d.iban, d.reference].every((v) => v?.trim()),
  revolutIban = d.enabled ? d.revolutIban?.trim() : undefined,
  mobile = d.enabled ? d.mobile?.trim() : undefined,
  ready = Boolean(bankReady || revolutIban || mobile);
export const paymentReady = ready;

/** Conturile parohiei, cu butoane de copiere. Folosit la donații și la pomelnice. */
export default function PaymentDetails({
  reference = d.reference,
  tracked = true,
}: {
  reference?: string;
  tracked?: boolean;
}) {
  const [message, feedback] = useState("");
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
      if (cont && tracked) track("copiaza_iban", { cont });
    } catch {
      feedback("Selectați și copiați manual textul afișat.");
    }
  }
  return (
    <>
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
            Detalii transfer: <strong>{reference}</strong>
          </p>
          <button
            className="secondary compact"
            onClick={() =>
              copy(reference, "Detaliile transferului au fost copiate.")
            }
          >
            Copiază detaliile transferului
          </button>
          <p>
            Transferul se efectuează direct din aplicația dumneavoastră bancară.
          </p>
        </>
      ) : (
        <button disabled className="button compact">
          <Copy size={14} />
          Copiază IBAN-ul
        </button>
      )}
      <div role="status">{message}</div>
    </>
  );
}
