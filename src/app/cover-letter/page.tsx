"use client";

import { useState } from "react";
import { DEFAULT_RESUME, ResumeData } from "@/lib/data";

export default function CoverLetterPage() {
  const [jd, setJd] = useState("");
  const [letter, setLetter] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const saved = localStorage.getItem("resume-draft") || localStorage.getItem("imported-resume");
      const resume: ResumeData = saved ? JSON.parse(saved) : DEFAULT_RESUME;

      const res = await fetch("/api/ai-improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: resume,
          mode: "suggestion",
          suggestion: `Write a professional cover letter for this job description. Return only the cover letter text, not JSON.\n\nJob Description:\n${jd}`,
        }),
      });

      const json = await res.json();
      if (json.improved?.summary) {
        setLetter(json.improved.summary);
      } else {
        // Fallback simple letter
        setLetter(
          `Dear Hiring Manager,\n\nI am writing to express my interest in the role. With experience in ${resume.skills.slice(0, 4).join(", ")} and a track record of delivering results, I am confident I can contribute effectively.\n\n${resume.summary || "I look forward to discussing how my background aligns with your needs."}\n\nBest regards,\n${resume.personal.name || "Your Name"}`
        );
      }
    } catch {
      setLetter("Could not generate. Please try again or check your AI key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Cover Letter Generator</h1>
        <p className="text-slate-600 mb-6">Paste a job description. We’ll draft a cover letter based on your current resume.</p>

        <textarea
          className="w-full border rounded-xl p-4 h-40 text-sm"
          placeholder="Paste the job description…"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
        />

        <button
          onClick={generate}
          disabled={loading || !jd.trim()}
          className="mt-4 bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium disabled:opacity-50"
        >
          {loading ? "Generating…" : "Generate Cover Letter"}
        </button>

        {letter && (
          <div className="mt-8 bg-white border rounded-2xl p-6">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold">Your Cover Letter</h2>
              <button
                onClick={() => navigator.clipboard.writeText(letter)}
                className="text-sm text-blue-600 hover:underline"
              >
                Copy
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-sm text-slate-700 font-sans">{letter}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
