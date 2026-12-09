"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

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

    setTimeout(() => {
      localStorage.setItem("user-email", email.toLowerCase().trim());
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

  const handleGoogle = () => {
    signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-3xl mb-2">✨</div>
          <h1 className="text-2xl font-bold text-slate-900">ResumeForge</h1>
          <p className="text-slate-600 text-sm mt-1">Sign in to continue</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-5">
          <button
            type="button"
            onClick={handleGoogle}
            className="w-full border border-slate-300 hover:bg-slate-50 py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2"
          >
            <span className="text-lg">G</span> Continue with Google
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-2 text-slate-500">or</span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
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
          </form>

          <p className="text-center text-xs text-slate-500">
            Google login requires GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env.local
          </p>
        </div>
      </div>
    </div>
  );
}
