"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [resumes, setResumes] = useState<any[]>([]);

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem("resumes") || "[]");
    setResumes(list);
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Your Resumes</h1>
          <Link href="/editor" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">New Resume</Link>
        </div>

        {resumes.length === 0 ? (
          <div className="bg-white border rounded-2xl p-10 text-center text-slate-600">
            No resumes yet. <Link href="/editor" className="text-blue-600 underline">Create one</Link> or upload an existing resume.
          </div>
        ) : (
          <div className="space-y-3">
            {resumes.map((r) => (
              <div key={r.id} className="bg-white border rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">{r.name}</p>
                  <p className="text-xs text-slate-500">{new Date(r.updatedAt).toLocaleString()}</p>
                </div>
                <Link href="/editor" className="text-sm text-blue-600 hover:underline">Edit</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
