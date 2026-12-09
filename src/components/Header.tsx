"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="text-blue-600">📄</span>
          ResumeForge
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/templates" className={pathname === "/templates" ? "text-blue-600" : "text-gray-600 hover:text-gray-900"}>
            Templates
          </Link>
          <Link href="/pricing" className={pathname === "/pricing" ? "text-blue-600" : "text-gray-600 hover:text-gray-900"}>
            Pricing
          </Link>
          <Link href="/dashboard" className={pathname === "/dashboard" ? "text-blue-600" : "text-gray-600 hover:text-gray-900"}>
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/editor"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            Build Resume
          </Link>
        </div>
      </div>
    </header>
  );
}
