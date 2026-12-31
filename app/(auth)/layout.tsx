// Shared card for login, register and forgot password.
// "(auth)" is a route group, so it does not appear in the URL.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-sm border-t-4 border-rose-700 bg-white p-6 shadow-sm">
      {children}
    </section>
  );
}
