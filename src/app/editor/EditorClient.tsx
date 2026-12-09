"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { DEFAULT_RESUME, TEMPLATES, ResumeData } from "@/lib/data";
import Link from "next/link";

export default function EditorClient() {
  const searchParams = useSearchParams();
  const templateId = searchParams.get("template") || "classic-ats";
  const imported = searchParams.get("imported");
  const template = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];

  const [data, setData] = useState<ResumeData>(DEFAULT_RESUME);
  const [isPremium] = useState(false);

  useEffect(() => {
    // Prefer imported resume if coming from upload
    if (imported === "1") {
      const importedData = localStorage.getItem("imported-resume");
      if (importedData) {
        try {
          setData(JSON.parse(importedData));
          return;
        } catch {}
      }
    }

    const saved = localStorage.getItem("resume-draft");
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch {}
    }
  }, [imported]);

  const saveDraft = () => {
    localStorage.setItem("resume-draft", JSON.stringify(data));
    alert("Draft saved locally!");
  };

  const handleDownload = () => {
    if (!isPremium) {
      alert("Download is locked behind an active subscription.\n\nUpgrade to Premium to export ATS-friendly PDF/DOCX.");
      window.location.href = "/pricing";
      return;
    }
    alert("Generating ATS-friendly PDF... (Premium feature)");
  };

  const updatePersonal = (field: string, value: string) => {
    setData((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Resume Editor</h1>
          <p className="text-sm text-gray-500">
            Template: <span className="font-medium">{template.name}</span>
            {!template.isFree && <span className="ml-2 text-amber-600">(Premium)</span>}
            {imported === "1" && <span className="ml-2 text-emerald-600">(Imported)</span>}
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/upload" className="px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm">
            Upload Resume
          </Link>
          <button
            onClick={saveDraft}
            className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50"
          >
            💾 Save Draft
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            {isPremium ? "⬇️" : "🔒"} Download PDF
          </button>
        </div>
      </div>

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
            <input
              className="w-full border rounded-lg px-3 py-2"
              value={data.skills.join(", ")}
              onChange={(e) =>
                setData({
                  ...data,
                  skills: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                })
              }
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-8 shadow-sm">
          <div className="max-w-md mx-auto font-sans text-sm leading-relaxed">
            <h2 className="text-2xl font-bold">{data.personal.name}</h2>
            <p className="text-gray-600 mb-4">
              {data.personal.email} | {data.personal.phone} | {data.personal.location}
            </p>

            {data.summary && (
              <>
                <h3 className="font-bold uppercase text-xs tracking-wider border-b pb-1 mb-2">Summary</h3>
                <p className="mb-4">{data.summary}</p>
              </>
            )}

            <h3 className="font-bold uppercase text-xs tracking-wider border-b pb-1 mb-2">Experience</h3>
            {data.experience.map((job, i) => (
              <div key={i} className="mb-3">
                <div className="flex justify-between font-medium">
                  <span>{job.title} | {job.company}</span>
                  <span className="text-gray-500 text-xs">{job.startDate} – {job.endDate}</span>
                </div>
                <ul className="list-disc list-inside text-gray-700 mt-1">
                  {job.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}

            <h3 className="font-bold uppercase text-xs tracking-wider border-b pb-1 mb-2 mt-4">Education</h3>
            {data.education.map((edu, i) => (
              <p key={i}>{edu.degree} — {edu.institution} ({edu.year})</p>
            ))}

            <h3 className="font-bold uppercase text-xs tracking-wider border-b pb-1 mb-2 mt-4">Skills</h3>
            <p>{data.skills.join(", ")}</p>
          </div>
        </div>
      </div>

      {!isPremium && (
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
          <p className="text-amber-800">
            You are on the Free plan.{" "}
            <Link href="/pricing" className="font-semibold underline">
              Upgrade to Premium
            </Link>{" "}
            to unlock downloads and all templates.
          </p>
        </div>
      )}
    </div>
  );
}
