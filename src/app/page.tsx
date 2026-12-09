"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    setLoading(true);

    // Demo login — stores email and continues
    setTimeout(() => {
      localStorage.setItem("user-email", email.toLowerCase().trim());
      // Also pre-fill imported resume email if none exists so premium check works
      const existing = localStorage.getItem("imported-resume") || localStorage.getItem("resume-draft");
      if (!existing) {
        localStorage.setItem(
          "resume-draft",
          JSON.stringify({
            personal: { name: "", email: email.toLowerCase().trim(), phone: "", location: "", linkedin: "" },
            summary: "",
            experience: [],
            education: [],
            skills: [],
          })
        );
      }
      setLoading(false);
      router.push("/dashboard");
    }, 400);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-3xl mb-2">✨</div>
          <h1 className="text-2xl font-bold text-slate-900">ResumeForge</h1>
          <p className="text-slate-600 text-sm mt-1">Sign in to continue</p>
        </div>

        <form onSubmit={handleLogin} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              required
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input
              type="password"
              required
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign In"}
          </button>

          <p className="text-center text-xs text-slate-500">
            Demo login — any password works. Premium unlocks for changalrayudu.d@gmail.com
          </p>
        </form>
      </div>
    </div>
  );
}
