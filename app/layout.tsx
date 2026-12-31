import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "Ghar Khoj", description: "Sprint 2 frontend" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-100 text-slate-900">
        <nav className="flex items-center justify-between bg-slate-900 px-6 py-4 text-white">
          <Link href="/" className="text-lg font-bold">Ghar Khoj</Link>
          <div className="flex gap-5 text-sm">
            <Link href="/login">Log in</Link>
            <Link href="/register">Register</Link>
          </div>
        </nav>
        <main className="px-4 py-12">{children}</main>
      </body>
    </html>
  );
}
