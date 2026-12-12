"use client";
import { track } from "./Analytics";
export default function ContractLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      className="textlink"
      href={href}
      download
      onClick={() =>
        track("descarca_contract", { locatie_buton: "sponsorizari" })
      }
    >
      {children}
    </a>
  );
}
