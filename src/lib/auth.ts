import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { adminReady } from "./env";

const name = "sesiune-admin";
const hours = 12;

function sign(value: string) {
  // Parola intră în cheie, astfel încât schimbarea ei închide sesiunile vechi.
  return createHmac(
    "sha256",
    process.env.SESSION_SECRET! + "\0" + process.env.ADMIN_PASSWORD!,
  )
    .update(value)
    .digest("hex");
}
function same(a: string, b: string) {
  return timingSafeEqual(Buffer.from(sign(a)), Buffer.from(sign(b)));
}
export function validCredentials(email: string, password: string) {
  if (!adminReady()) return false;
  const okEmail = same(
    email.trim().toLowerCase(),
    process.env.ADMIN_EMAIL!.trim().toLowerCase(),
  );
  const okPassword = same(password, process.env.ADMIN_PASSWORD!);
  return okEmail && okPassword;
}
export async function startSession() {
  const expires = String(Date.now() + hours * 3_600_000);
  (await cookies()).set(name, expires + "." + sign("sesiune:" + expires), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: hours * 3600,
  });
}
export async function endSession() {
  (await cookies()).delete(name);
}
export async function isAdmin() {
  const value = (await cookies()).get(name)?.value;
  if (!value || !adminReady()) return false;
  const [expires, signature = ""] = value.split(".");
  return (
    same(signature, sign("sesiune:" + expires)) && Number(expires) > Date.now()
  );
}
