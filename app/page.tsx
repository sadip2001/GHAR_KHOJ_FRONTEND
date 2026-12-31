import Link from "next/link";

export default function LandingPage() {
  return (
    <section className="mx-auto max-w-4xl rounded-3xl bg-primary px-8 py-16 text-white sm:px-14">
      <h1 className="max-w-lg text-4xl font-bold sm:text-5xl">Find your next home with GharKhoj</h1>
      <p className="mt-4 max-w-md text-lg text-white/85">Create an account or log in to get started.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/register" className="rounded-xl bg-white px-6 py-3 font-semibold text-primary">
          Create account
        </Link>
        <Link href="/login" className="rounded-xl border border-white px-6 py-3 font-semibold">
          Log in
        </Link>
      </div>
    </section>
  );
}