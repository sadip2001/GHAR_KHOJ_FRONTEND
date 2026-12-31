import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-2xl py-12">
      <Image src="/image.jpeg" alt="" width={960} height={320} preload className="mb-8 w-full rounded-md" />
      <h1 className="text-5xl font-bold leading-tight">Namaste. Your account starts here.</h1>
      <p className="mt-4 text-lg text-slate-600">
        Create an account, log in, or recover your password.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/register" className="rounded-md bg-rose-700 px-5 py-3 font-medium text-white">
          Create account
        </Link>
        <Link href="/login" className="rounded-md border border-slate-400 px-5 py-3 font-medium">
          Log in
        </Link>
      </div>
    </section>
  );
}
