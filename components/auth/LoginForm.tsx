"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import FormField from "./FormField";
import { LoginDto } from "@/lib/dto/login.dto";
import { useRouter } from "next/navigation";

const resolver = classValidatorResolver(LoginDto);

export default function LoginForm() {
  const router = useRouter();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<LoginDto>({
      resolver,
      defaultValues: { email: "", password: "" },
    });

  // Runs only when every validation rule passes
  const onSubmit = () => {
    alert("Ready to send to backend");
    router.push("/home");
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FormField label="Email" type="email" autoComplete="email"
          registration={register("email")} error={errors.email?.message} />
        <FormField label="Password" type="password" autoComplete="current-password"
          registration={register("password")} error={errors.password?.message} />
        <button type="submit" disabled={isSubmitting}
          className="w-full rounded-md bg-rose-700 py-2 font-medium text-white disabled:opacity-50">
          Log in
        </button>
      </form>
      <p className="mt-4 text-sm"><Link href="/forget-password" className="underline">Forgot your password?</Link></p>
      <p className="mt-4 text-sm"><Link href="/register" className="underline">Create an account</Link></p>
    </>
  );
}
