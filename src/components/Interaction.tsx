"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { createContext, useContext, useRef, useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import Link from "next/link";
import { nav, pending } from "../content/site";
import { track } from "./Analytics";
import PaymentDetails, { paymentReady } from "./PaymentDetails";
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
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);
  return (
    <Open.Provider
      value={() => {
        trigger.current = document.activeElement as HTMLElement;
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
              {paymentReady
                ? "Puteți contribui folosind datele de mai jos. Apăsați pe număr sau pe beneficiar pentru a-l copia."
                : pending}
            </Dialog.Description>
            <PaymentDetails />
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
