
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "School Management",
  description: "School directory, profiles, and courses",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <header className="border-b border-slate-200 bg-white">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-lg font-semibold text-slate-900">
              School Management
            </Link>

            <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
              <Link href="/" className="hover:text-slate-900">
                Overview
              </Link>
              <Link href="/people" className="hover:text-slate-900">
                People
              </Link>
              <Link href="/people/new" className="hover:text-slate-900">
                Add Person
              </Link>
              <Link href="/courses" className="hover:text-slate-900">
                Courses
              </Link>
            </div>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-slate-500">
            School Management Frontend · Built with Next.js, TypeScript &amp; Tailwind CSS
          </div>
        </footer>
      </body>
    </html>
  );
}