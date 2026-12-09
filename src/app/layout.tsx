import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ResumeForge — ATS-Friendly Resume Builder",
  description: "Build professional, ATS-optimized resumes. Free templates + premium designs. Download locked behind subscription.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50" suppressHydrationWarning>
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t bg-white py-8 text-center text-sm text-gray-500">
          © 2026 ResumeForge. ATS-friendly resume builder with freemium model.
        </footer>
      </body>
    </html>
  );
}
