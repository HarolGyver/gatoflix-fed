import React from "react";

export type InputFieldProps = {
  id: string;
  type: string;
  label: string;
  placeholder: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  autoComplete?: string;
};

/** Campo de formulário reutilizável das telas de autenticação com foco acessível (`htmlFor={id}`). */
export function InputField({
  id,
  type,
  label,
  placeholder,
  value,
  onChange,
  required = false,
  autoComplete,
}: InputFieldProps) {
  return (
    <div className="flex flex-col space-y-1.5">
      <label htmlFor={id} className="text-xs font-semibold text-zinc-300">
        {label}
      </label>
      <input
        id={id}
        type={type}
        name={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete={autoComplete}
        className="rounded-lg border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white placeholder-zinc-500 transition outline-none focus:border-red-500/80 focus:bg-white/[0.1] focus:ring-2 focus:ring-red-500/40"
      />
    </div>
  );
}
