import "server-only";
/** Formularele sunt active doar când baza de date și contul de admin sunt configurate. */
export function formsReady() {
  return Boolean(process.env.DATABASE_URL && adminReady());
}
export function adminReady() {
  return Boolean(
    process.env.ADMIN_EMAIL &&
    (process.env.ADMIN_PASSWORD?.length ?? 0) >= 12 &&
    (process.env.SESSION_SECRET?.length ?? 0) >= 32,
  );
}
