import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "GharKhoj", description: "GharKhoj web app" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-ink">
        <nav className="flex items-center justify-between border-b border-line px-6 py-4">
          <Link href="/" className="text-xl font-bold text-primary">GharKhoj</Link>
          <div className="flex items-center gap-5 text-sm font-medium">
            <Link href="/login">Log in</Link>
            <Link href="/register" className="rounded-xl bg-primary px-4 py-2 text-white">Register</Link>
          </div>
        </nav>
        <main className="px-4 py-10">{children}</main>
      </body>
    </html>
  );
}