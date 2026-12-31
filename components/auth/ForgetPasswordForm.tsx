"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import FormField from "./FormField";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";

const resolver = classValidatorResolver(ForgetPasswordDto);

export default function ForgetPasswordForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<ForgetPasswordDto>({
      resolver,
      defaultValues: { email: "" },
    });

  // Runs only when every validation rule passes
  const onSubmit = () => {
    alert("Ready to send to backend");
    reset();
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FormField label="Email" type="email" autoComplete="email"
          registration={register("email")} error={errors.email?.message} />
        <button type="submit" disabled={isSubmitting}
          className="w-full rounded-md bg-rose-700 py-2 font-medium text-white disabled:opacity-50">
          Send reset link
        </button>
      </form>
      <p className="mt-4 text-sm"><Link href="/login" className="underline">Back to log in</Link></p>
    </>
  );
}
