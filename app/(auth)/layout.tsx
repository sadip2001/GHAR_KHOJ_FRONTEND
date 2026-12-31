export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-md rounded-2xl border border-line p-8">
      {children}
    </section>
  );
}