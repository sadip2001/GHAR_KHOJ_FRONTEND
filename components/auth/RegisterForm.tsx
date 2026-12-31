"use client";

import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import PasswordStrength from "./PasswordStrength";
import FormField from "./FormField";
import { RegisterDto } from "@/lib/dto/register.dto";

const resolver = classValidatorResolver(RegisterDto);

export default function RegisterForm() {
  const { register, handleSubmit, reset, control, formState: { errors, isSubmitting } } =
    useForm<RegisterDto>({
      resolver,
      defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
    });

  const password = useWatch({ control, name: "password" });

  const onSubmit = ({ name, email }: RegisterDto) => {
  console.log("Register:", { name, email });
  alert("Ready to send to backend");
  reset();
};

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FormField label="Full name" type="text" autoComplete="name"
          registration={register("name")} error={errors.name?.message} />
        <FormField label="Email" type="email" autoComplete="email"
          registration={register("email")} error={errors.email?.message} />
        <FormField label="Password" type="password" autoComplete="new-password"
          registration={register("password")} error={errors.password?.message} />
        <PasswordStrength password={password} />
        <p className="text-sm text-slate-500">At least 8 characters, with a capital letter and a number.</p>
        <FormField label="Confirm password" type="password" autoComplete="new-password"
          registration={register("confirmPassword")} error={errors.confirmPassword?.message} />
        <button type="submit" disabled={isSubmitting}
          className="w-full rounded-md bg-rose-700 py-2 font-medium text-white disabled:opacity-50">
          Create account
        </button>
      </form>
      <p className="mt-4 text-sm"><Link href="/login" className="underline">Already have an account? Log in</Link></p>
    </>
  );
}
