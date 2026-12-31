import Link from "next/link";

export default function HomeDashboard() {
  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">Welcome to GharKhoj</h1>
      <p className="mt-2 text-slate-600">This is a placeholder home page.</p>
      <Link href="/login" className="mt-6 inline-block underline">Log out</Link>
    </section>
  );
}