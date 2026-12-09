"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { DEFAULT_RESUME, TEMPLATES, ResumeData } from "@/lib/data";
import { scoreResume, improveResume, applySuggestion, isPremiumUser, type ResumeScore } from "@/lib/resumeParser";
import Link from "next/link";

export default function EditorClient() {
  const searchParams = useSearchParams();
  const templateId = searchParams.get("template") || "classic-ats";
  const imported = searchParams.get("imported");
  const template = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];

  const [data, setData] = useState<ResumeData>(DEFAULT_RESUME);
  const [isPremium, setIsPremium] = useState(false);
  const [scoreData, setScoreData] = useState<ResumeScore | null>(null);
  const [improving, setImproving] = useState(false);
  const [downloading, setDownloading] = useState("");
  const [aiStatus, setAiStatus] = useState("");

  useEffect(() => {
    let loaded = DEFAULT_RESUME;
    if (imported === "1") {
      const importedData = localStorage.getItem("imported-resume");
      if (importedData) {
        try { loaded = JSON.parse(importedData); } catch {}
      }
    } else {
      const saved = localStorage.getItem("resume-draft");
      if (saved) {
        try { loaded = JSON.parse(saved); } catch {}
      }
    }
    setData(loaded);
    setScoreData(scoreResume(loaded));
    setIsPremium(isPremiumUser(loaded.personal.email));
  }, [imported]);

  useEffect(() => {
    setScoreData(scoreResume(data));
    setIsPremium(isPremiumUser(data.personal.email));
  }, [data]);

  const callAI = async (mode: "full" | "suggestion", suggestion?: string) => {
    setImproving(true);
    setAiStatus("Calling free AI…");
    try {
      const res = await fetch("/api/ai-improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data, mode, suggestion }),
      });
      const json = await res.json();
      if (json.improved) {
        setData(json.improved);
        setAiStatus("AI improved successfully");
        setTimeout(() => setAiStatus(""), 2000);
        return true;
      }
      throw new Error(json.error || "AI failed");
    } catch {
      if (mode === "full") setData(improveResume(data));
      else if (suggestion) setData(applySuggestion(data, suggestion));
      setAiStatus("Used offline improvements (add GEMINI_API_KEY for real AI)");
      setTimeout(() => setAiStatus(""), 3000);
      return false;
    } finally {
      setImproving(false);
    }
  };

  const saveDraft = () => {
    const list = JSON.parse(localStorage.getItem("resumes") || "[]");
    const entry = { id: Date.now().toString(), name: data.personal.name || "Untitled", updatedAt: new Date().toISOString(), data };
    const idx = list.findIndex((r: any) => r.data?.personal?.email === data.personal.email && r.data?.personal?.name === data.personal.name);
    if (idx >= 0) list[idx] = entry; else list.unshift(entry);
    localStorage.setItem("resumes", JSON.stringify(list.slice(0, 20)));
    localStorage.setItem("resume-draft", JSON.stringify(data));
    alert("Saved to your resumes!");
  };

  const downloadFile = async (type: "pdf" | "docx") => {
    if (!isPremium) {
      alert("Download is locked behind an active subscription.");
      window.location.href = "/pricing";
      return;
    }
    setDownloading(type);
    try {
      const res = await fetch(`/api/download/${type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Download failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `resume.${type}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert("Download failed. Try again.");
    } finally {
      setDownloading("");
    }
  };

  const handleImprove = () => callAI("full");
  const handleSuggestionClick = (suggestion: string) => callAI("suggestion", suggestion);

  const updatePersonal = (field: string, value: string) => {
    setData((prev) => ({ ...prev, personal: { ...prev.personal, [field]: value } }));
  };

  const scoreColor =
    !scoreData ? "bg-slate-200" :
    scoreData.score >= 85 ? "bg-emerald-500" :
    scoreData.score >= 70 ? "bg-blue-500" :
    scoreData.score >= 50 ? "bg-amber-500" : "bg-rose-500";

  const contactParts = [data.personal.email, data.personal.phone, data.personal.location, data.personal.linkedin].filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Resume Editor</h1>
          <p className="text-sm text-gray-500">
            Template: <span className="font-medium">{template.name}</span>
            {isPremium && <span className="ml-2 text-emerald-600 font-medium">Premium</span>}
            {imported === "1" && <span className="ml-2 text-emerald-600">(Imported)</span>}
          </p>
          {aiStatus && <p className="text-xs text-blue-600 mt-1">{aiStatus}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/upload" className="px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm">Upload Resume</Link>
          <Link href="/jd-match" className="px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm">JD Match</Link>
          <button onClick={handleImprove} disabled={improving} className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-sm disabled:opacity-60">
            {improving ? "Improving…" : "Improve with AI"}
          </button>
          <button onClick={saveDraft} className="px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm">Save</button>
          <button onClick={() => downloadFile("pdf")} disabled={!!downloading} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm disabled:opacity-60">
            {downloading === "pdf" ? "PDF…" : isPremium ? "PDF" : "PDF (Locked)"}
          </button>
          <button onClick={() => downloadFile("docx")} disabled={!!downloading} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm disabled:opacity-60">
            {downloading === "docx" ? "DOCX…" : isPremium ? "DOCX" : "DOCX (Locked)"}
          </button>
        </div>
      </div>

      {scoreData && (
        <div className="mb-6 grid md:grid-cols-3 gap-4">
          <div className="bg-white border rounded-2xl p-5 flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full ${scoreColor} text-white flex items-center justify-center text-xl font-bold`}>{scoreData.score}</div>
            <div>
              <p className="text-sm text-slate-500">Resume Score</p>
              <p className="font-semibold text-lg">{scoreData.grade}</p>
            </div>
          </div>
          <div className="md:col-span-2 bg-white border rounded-2xl p-5">
            <p className="font-semibold text-slate-900 mb-2">Suggestions <span className="text-xs font-normal text-slate-500">(click to AI-improve)</span></p>
            {scoreData.suggestions.length === 0 ? (
              <p className="text-sm text-emerald-700">Looks strong.</p>
            ) : (
              <ul className="text-sm text-slate-700 space-y-1.5">
                {scoreData.suggestions.map((s, i) => (
                  <li key={i}>
                    <button type="button" onClick={() => handleSuggestionClick(s)} disabled={improving} className="text-left w-full hover:bg-slate-50 hover:text-blue-700 px-2 py-1 rounded transition disabled:opacity-50">
                      • {s}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border p-6 space-y-6">
          <h2 className="font-semibold text-lg">Personal Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <input className="border rounded-lg px-3 py-2" placeholder="Full Name" value={data.personal.name} onChange={(e) => updatePersonal("name", e.target.value)} />
            <input className="border rounded-lg px-3 py-2" placeholder="Email" value={data.personal.email} onChange={(e) => updatePersonal("email", e.target.value)} />
            <input className="border rounded-lg px-3 py-2" placeholder="Phone" value={data.personal.phone} onChange={(e) => updatePersonal("phone", e.target.value)} />
            <input className="border rounded-lg px-3 py-2" placeholder="Location" value={data.personal.location} onChange={(e) => updatePersonal("location", e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Summary</label>
            <textarea className="w-full border rounded-lg px-3 py-2 h-24" value={data.summary} onChange={(e) => setData({ ...data, summary: e.target.value })} />
          </div>
          <div>
            <h3 className="font-medium mb-2">Skills (comma separated)</h3>
            <input className="w-full border rounded-lg px-3 py-2" value={data.skills.join(", ")} onChange={(e) => setData({ ...data, skills: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <div className="bg-slate-900 text-white px-8 py-6">
            <h2 className="text-2xl font-semibold tracking-tight">{data.personal.name || "Your Name"}</h2>
            {contactParts.length > 0 && <p className="text-slate-300 text-sm mt-1.5">{contactParts.join("  ·  ")}</p>}
          </div>
          <div className="p-8 font-serif text-[13.5px] leading-relaxed text-slate-800">
            {data.summary && (
              <section className="mb-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-3">Summary</h3>
                <p className="text-slate-700">{data.summary}</p>
              </section>
            )}
            {data.experience.some(j => j.title || j.company || j.bullets.length) && (
              <section className="mb-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-3">Experience</h3>
                {data.experience.map((job, i) => (
                  <div key={i} className="mb-4 last:mb-0">
                    <div className="flex justify-between items-baseline">
                      <p className="font-semibold text-slate-900">{job.title}{job.company ? ` — ${job.company}` : ""}</p>
                      {(job.startDate || job.endDate) && <p className="text-xs text-slate-500 whitespace-nowrap">{job.startDate} – {job.endDate || "Present"}</p>}
                    </div>
                    {job.bullets.length > 0 && (
                      <ul className="mt-1.5 space-y-0.5 text-slate-700">
                        {job.bullets.map((b, j) => (
                          <li key={j} className="flex gap-2"><span className="text-slate-400">•</span><span>{b}</span></li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </section>
            )}
            {data.education.some(e => e.degree) && (
              <section className="mb-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-3">Education</h3>
                {data.education.map((edu, i) => (
                  <p key={i} className="text-slate-700 mb-1"><span className="font-medium">{edu.degree}</span>{edu.institution && ` — ${edu.institution}`}{edu.year && ` (${edu.year})`}</p>
                ))}
              </section>
            )}
            {data.skills.length > 0 && (
              <section>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-3">Skills</h3>
                <p className="text-slate-700">{data.skills.join(" · ")}</p>
              </section>
            )}
          </div>
        </div>
      </div>

      {!isPremium && (
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
          <p className="text-amber-800">Free plan. <Link href="/pricing" className="font-semibold underline">Upgrade</Link> to unlock downloads and all templates.</p>
        </div>
      )}
    </div>
  );
}
