"use client";

import { useState, type InputHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
};

export default function FormField({ label, registration, error, type, ...input }: Props) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const id = registration.name;

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <div className={`flex rounded-xl border bg-field focus-within:border-primary ${error ? "border-danger" : "border-line"}`}>
        <input
          id={id}
          type={isPassword && visible ? "text" : type}
          {...input}
          {...registration}
          aria-invalid={!!error}
          className="min-w-0 flex-1 rounded-xl px-4 py-3"
        />
        {isPassword && (
          <button type="button" onClick={() => setVisible(!visible)} className="px-4 text-sm font-semibold text-primary">
            {visible ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {error && <p role="alert" className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
}