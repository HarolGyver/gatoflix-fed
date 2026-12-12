"use client";

import Link from "next/link";
import React, { useState } from "react";
import { InputField } from "../InputField";

// TODO(security): Frontend-only password reset preview. Connect to backend
// reset endpoint with rate limiting, CSRF protection, and generic non-enumerating responses.
/** Tela de recuperação de senha (`/auth/forgot-password`) com resposta genérica anti-enumeração. */
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) {
      setIsError(true);
      setStatusMessage("Informe seu e-mail cadastrado.");
      return;
    }

    setIsError(false);
    setStatusMessage(
      "Se o e-mail estiver cadastrado, enviaremos as instruções de recuperação."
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
          Recuperar senha
        </h1>
        <p className="text-sm text-zinc-400">
          Informe seu e-mail para receber o link de redefinição.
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

      <button
        type="submit"
        className="w-full cursor-pointer rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/30 transition hover:bg-red-500 active:scale-[0.99]"
      >
        Enviar instruções
      </button>

      <div className="text-center text-sm text-zinc-400">
        Lembrou a senha?{" "}
        <Link
          href="/auth/login"
          className="font-semibold text-red-400 transition hover:text-red-300 hover:underline"
        >
          Voltar para login
        </Link>
      </div>
    </form>
  );
}
