import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jira Full-Stack Workspace",
  description: "Next.js App Router, API Routes, Zustand & Tailwind",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-100 text-slate-800">
        <nav className="bg-white border-b border-slate-200 px-6 py-3.5">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-6">
              <span className="font-bold text-blue-600 tracking-tight">JiraWorkspace</span>
              <div className="flex gap-4 text-sm font-medium">
                <Link href="/" className="text-slate-600 hover:text-blue-600 transition">
                  Sprint Board
                </Link>
                <Link href="/backlog" className="text-slate-600 hover:text-blue-600 transition">
                  Backlog Table
                </Link>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
