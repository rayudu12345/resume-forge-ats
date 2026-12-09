"use client";

import { TEMPLATES } from "@/lib/data";
import Link from "next/link";

export default function TemplatesPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Resume Templates</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            2 free ATS-friendly templates. All premium templates require an active subscription.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES.map((template) => (
            <div
              key={template.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition"
            >
              <div className={`h-36 ${template.color} relative flex items-center justify-center`}>
                <span className="text-white font-semibold text-lg">{template.name}</span>
                {!template.isFree && (
                  <div className="absolute top-3 right-3 bg-black/60 text-white text-xs px-2.5 py-1 rounded-full">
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
                  className={`block text-center py-2.5 rounded-lg text-sm font-medium ${
                    template.isFree
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-slate-100 text-slate-500"
                  }`}
                  onClick={(e) => {
                    if (!template.isFree) {
                      e.preventDefault();
                      alert("This template requires a Premium subscription. Visit /pricing to upgrade.");
                    }
                  }}
                >
                  {template.isFree ? "Use Template" : "Unlock with Premium"}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
