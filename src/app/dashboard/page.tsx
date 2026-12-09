"use client";

import Link from "next/link";

export default function DashboardPage() {
  const resumes = [
    { id: "1", title: "Software Engineer Resume", template: "Classic ATS", updated: "2 hours ago", status: "Draft" },
    { id: "2", title: "Product Manager Resume", template: "Modern ATS", updated: "1 day ago", status: "Draft" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-600">Your resumes and subscription</p>
        </div>
        <Link
          href="/editor"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + New Resume
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl border">
          <p className="text-sm text-gray-500">Plan</p>
          <p className="text-2xl font-bold">Free</p>
          <Link href="/pricing" className="text-sm text-blue-600 hover:underline">Upgrade</Link>
        </div>
        <div className="bg-white p-6 rounded-2xl border">
          <p className="text-sm text-gray-500">Resumes</p>
          <p className="text-2xl font-bold">{resumes.length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border">
          <p className="text-sm text-gray-500">Downloads</p>
          <p className="text-2xl font-bold text-gray-400">Locked</p>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-4">Recent Resumes</h2>
      <div className="bg-white rounded-2xl border divide-y">
        {resumes.map((resume) => (
          <div key={resume.id} className="p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-2xl">📄</span>
              <div>
                <p className="font-medium">{resume.title}</p>
                <p className="text-sm text-gray-500">{resume.template} · {resume.status}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>🕒 {resume.updated}</span>
              <Link href="/editor" className="text-blue-600 hover:underline">Edit</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
