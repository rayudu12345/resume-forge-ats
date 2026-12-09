"use client";

import { TEMPLATES } from "@/lib/data";
import { isPremiumUser } from "@/lib/resumeParser";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function TemplatesPage() {
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    // Demo: check if imported resume or draft has premium email
    try {
      const imported = localStorage.getItem("imported-resume");
      const draft = localStorage.getItem("resume-draft");
      const data = imported ? JSON.parse(imported) : draft ? JSON.parse(draft) : null;
      if (data?.personal?.email && isPremiumUser(data.personal.email)) {
        setIsPremium(true);
      }
    } catch {}
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">Choose a Template</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            {isPremium
              ? "You have Premium access. All templates are unlocked."
              : "2 free ATS templates. Premium templates unlock with subscription."}
          </p>
          {isPremium && (
            <div className="mt-3 inline-block bg-emerald-100 text-emerald-800 text-sm font-medium px-3 py-1 rounded-full">
              Premium Active
            </div>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES.map((template) => {
            const locked = !template.isFree && !isPremium;
            return (
              <div
                key={template.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-lg transition group"
              >
                <div className={`h-40 ${template.color} relative flex items-center justify-center`}>
                  <span className="text-white font-semibold text-lg text-center px-4">{template.name}</span>
                  {!template.isFree && (
                    <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2.5 py-1 rounded-full">
                      Premium
                    </div>
                  )}
                  {template.isFree && (
                    <div className="absolute top-3 right-3 bg-emerald-500 text-white text-xs px-2.5 py-1 rounded-full">
                      Free
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-slate-900">{template.name}</h3>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">{template.category}</span>
                  </div>
                  <p className="text-sm text-slate-600 mb-4 leading-relaxed">{template.description}</p>
                  <Link
                    href={`/editor?template=${template.id}`}
                    className={`block text-center py-2.5 rounded-lg text-sm font-medium transition ${
                      locked
                        ? "bg-slate-100 text-slate-500"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                    onClick={(e) => {
                      if (locked) {
                        e.preventDefault();
                        alert("This template requires Premium. Upload a resume with a premium email or upgrade.");
                      }
                    }}
                  >
                    {locked ? "Unlock with Premium" : "Use Template"}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
