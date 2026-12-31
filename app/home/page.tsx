import Link from "next/link";

export default function HomeDashboard() {
  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">Welcome to GharKhoj</h1>
      <div className="mt-6 rounded-2xl bg-field p-8">
        <p className="text-muted">This is a placeholder home page. Listings will appear here later.</p>
      </div>
      <Link href="/login" className="mt-6 inline-block font-medium text-primary underline">Log out</Link>
    </section>
  );
}