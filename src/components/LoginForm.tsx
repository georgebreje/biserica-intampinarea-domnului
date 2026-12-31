"use client";
import { useActionState } from "react";
import { login } from "../actions/admin";
export default function LoginForm() {
  const [error, action, pending] = useActionState(login, "");
  return (
    <form className="form" action={action}>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="password">Parolă</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="button wide" disabled={pending}>
        {pending ? "Se verifică…" : "Intră în panou"}
      </button>
    </form>
  );
}
