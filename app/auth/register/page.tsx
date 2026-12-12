"use client";

import Link from "next/link";
import React, { useState } from "react";
import { InputField } from "../InputField";

// TODO(security): Frontend-only registration preview. Connect to backend signup
// endpoint with Argon2/scrypt password hashing, CSRF token, and strong password checks.
/** Tela de cadastro (`/auth/register`) com validação mínima de 12 caracteres para senha. */
export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password) {
      setIsError(true);
      setStatusMessage("Preencha todos os campos para criar sua conta.");
      return;
    }

    if (password.length < 12) {
      setIsError(true);
      setStatusMessage("Use uma senha forte com pelo menos 12 caracteres.");
      return;
    }

    setIsError(false);
    setStatusMessage(
      "Modo demonstração: cadastro pronto para integração com o back-end."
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
          Criar conta
        </h1>
        <p className="text-sm text-zinc-400">
          Já tem uma conta?{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-red-400 transition hover:text-red-300 hover:underline"
          >
            Entrar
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
          id="name"
          type="text"
          label="Nome completo"
          placeholder="Seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          autoComplete="name"
        />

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
          placeholder="Mínimo de 12 caracteres"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
        />
      </div>

      <button
        type="submit"
        className="w-full cursor-pointer rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/30 transition hover:bg-red-500 active:scale-[0.99]"
      >
        Criar conta
      </button>
    </form>
  );
}
