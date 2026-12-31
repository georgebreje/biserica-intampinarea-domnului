"use server";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  endSession,
  isAdmin,
  startSession,
  validCredentials,
} from "../lib/auth";
import { query } from "../lib/db";
import { formsReady } from "../lib/env";
import { allowed } from "../lib/rate-limit";
import { declarationStatuses, pomelnicStatuses } from "../lib/records";

export async function login(_: string, form: FormData): Promise<string> {
  if (!formsReady()) return "Panoul nu este configurat încă.";
  try {
    if (!(await allowed("login", 10)))
      return "Prea multe încercări. Reveniți peste o oră.";
  } catch (e) {
    console.error("[login]", e instanceof Error ? e.message : "eroare");
    return "Baza de date nu răspunde. Încercați din nou.";
  }
  if (
    !validCredentials(String(form.get("email")), String(form.get("password")))
  )
    return "Email sau parolă incorectă.";
  await startSession();
  redirect("/admin");
}
export async function logout() {
  await endSession();
  redirect("/admin/login");
}

type Kind = "230" | "pomelnic";
const table = (kind: Kind) => (kind === "230" ? "declaratii_230" : "pomelnice");

async function guard(id: unknown) {
  if (!(await isAdmin())) redirect("/admin/login");
  return typeof id === "string" && /^[0-9a-f-]{36}$/.test(id);
}
export async function setStatus(kind: Kind, id: string, status: string) {
  const valid = await guard(id);
  const options = kind === "230" ? declarationStatuses : pomelnicStatuses;
  if (!valid || !Object.hasOwn(options, status)) return;
  await query(`update ${table(kind)} set status = $2 where id = $1`, [
    id,
    status,
  ]);
  refresh();
}
export async function remove(kind: Kind, id: string) {
  if (!(await guard(id))) return;
  await query(`delete from ${table(kind)} where id = $1`, [id]);
  refresh();
}
