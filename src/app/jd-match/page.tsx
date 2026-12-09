"use client";

import { useState } from "react";
import { DEFAULT_RESUME, ResumeData } from "@/lib/data";

export default function JDMatchPage() {
  const [jd, setJd] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const runMatch = async () => {
    setLoading(true);
    try {
      const saved = localStorage.getItem("resume-draft") || localStorage.getItem("imported-resume");
      const resume: ResumeData = saved ? JSON.parse(saved) : DEFAULT_RESUME;
      const res = await fetch("/api/jd-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, jobDescription: jd }),
      });
      const json = await res.json();
      setResult(json);
    } catch {
      alert("Match failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Job Description Match</h1>
        <p className="text-slate-600 mb-6">Paste a job description. We’ll score how well your current resume matches and show missing keywords.</p>

        <textarea
          className="w-full border rounded-xl p-4 h-48 text-sm"
          placeholder="Paste the full job description here…"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
        />

        <button
          onClick={runMatch}
          disabled={loading || !jd.trim()}
          className="mt-4 bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium disabled:opacity-50"
        >
          {loading ? "Analyzing…" : "Check ATS Match"}
        </button>

        {result && (
          <div className="mt-8 bg-white border rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">{result.score}</div>
              <div>
                <p className="font-semibold">Match Score</p>
                <p className="text-sm text-slate-600">{result.tip}</p>
              </div>
            </div>
            {result.missing?.length > 0 && (
              <div>
                <p className="font-medium text-sm mb-2">Missing keywords to add:</p>
                <div className="flex flex-wrap gap-2">
                  {result.missing.map((w: string) => (
                    <span key={w} className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded">{w}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
