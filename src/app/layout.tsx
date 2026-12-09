"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { usePathname } from "next/navigation";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/";

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50" suppressHydrationWarning>
        <Providers>
          {!isLogin && <Header />}
          <main className="flex-1">{children}</main>
          {!isLogin && (
            <footer className="border-t bg-white py-8 text-center text-sm text-gray-500">
              © 2026 ResumeForge. ATS-friendly resume builder with freemium model.
            </footer>
          )}
        </Providers>
      </body>
    </html>
  );
}
