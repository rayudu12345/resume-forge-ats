"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg text-slate-900">
          <span className="text-blue-600 text-xl">✨</span>
          ResumeForge
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/templates" className={pathname === "/templates" ? "text-blue-600" : "hover:text-slate-900"}>Templates</Link>
          <Link href="/upload" className={pathname === "/upload" ? "text-blue-600" : "hover:text-slate-900"}>Upload</Link>
          <Link href="/jd-match" className={pathname === "/jd-match" ? "text-blue-600" : "hover:text-slate-900"}>JD Match</Link>
          <Link href="/cover-letter" className={pathname === "/cover-letter" ? "text-blue-600" : "hover:text-slate-900"}>Cover Letter</Link>
          <Link href="/dashboard" className={pathname === "/dashboard" ? "text-blue-600" : "hover:text-slate-900"}>Dashboard</Link>
        </nav>

        <Link href="/editor" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm">
          Build Resume
        </Link>
      </div>
    </header>
  );
}
