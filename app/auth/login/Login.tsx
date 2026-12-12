"use client";

import Link from "next/link";
import React, { useState } from "react";
import { InputField } from "../InputField";

// TODO(security): Frontend-only demo authentication form. Replace with a BFF
// Server Action / Route Handler issuing HttpOnly, Secure, SameSite=Lax session
// cookies, CSRF protection, and server-side rate limiting before production auth.
/** Formulário de login com validação client-side e feedback inline (sem `alert()`). */
export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      setIsError(true);
      setStatusMessage("Preencha seu e-mail e sua senha para continuar.");
      return;
    }

    if (password.length < 8) {
      setIsError(true);
      setStatusMessage("A senha deve ter pelo menos 8 caracteres.");
      return;
    }

    setIsError(false);
    setStatusMessage(
      "Modo demonstração: autenticação de API será conectada em breve."
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex w-full flex-col space-y-5 rounded-2xl border border-white/15 bg-[#121216]/85 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
    >
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Entrar na GatoFlix
        </h1>
        <p className="text-sm text-zinc-400">
          Novo por aqui?{" "}
          <Link
            href="/auth/register"
            className="font-semibold text-red-400 transition hover:text-red-300 hover:underline"
          >
            Criar conta
          </Link>
        </p>
      </div>

      {statusMessage && (
        <div
          role="status"
          className={`rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
            isError
              ? "border-red-500/40 bg-red-500/15 text-red-200"
              : "border-emerald-500/40 bg-emerald-500/15 text-emerald-200"
          }`}
        >
          {statusMessage}
        </div>
      )}

      <div className="space-y-4">
        <InputField
          id="email"
          type="email"
          label="E-mail"
          placeholder="voce@exemplo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />

        <InputField
          id="password"
          type="password"
          label="Senha"
          placeholder="Mínimo de 8 caracteres"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
      </div>

      <div className="flex items-center justify-end">
        <Link
          href="/auth/forgot-password"
          className="text-xs font-medium text-zinc-400 transition hover:text-white hover:underline"
        >
          Esqueceu sua senha?
        </Link>
      </div>

      <button
        type="submit"
        className="w-full cursor-pointer rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/30 transition hover:bg-red-500 active:scale-[0.99]"
      >
        Entrar
      </button>
    </form>
  );
}
