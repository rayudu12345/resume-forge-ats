import { NextRequest, NextResponse } from "next/server";
import type { ResumeData } from "@/lib/data";

export async function POST(req: NextRequest) {
  const { resume, jobDescription } = (await req.json()) as { resume: ResumeData; jobDescription: string };

  const resumeText = [
    resume.summary,
    resume.skills.join(" "),
    resume.experience.flatMap(e => [e.title, e.company, ...e.bullets]).join(" "),
  ].join(" ").toLowerCase();

  const words = jobDescription
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(w => w.length > 3);

  const unique = [...new Set(words)];
  const matched = unique.filter(w => resumeText.includes(w));
  const missing = unique.filter(w => !resumeText.includes(w)).slice(0, 15);

  const score = unique.length ? Math.round((matched.length / unique.length) * 100) : 0;

  return NextResponse.json({
    score,
    matched: matched.slice(0, 20),
    missing,
    tip: score >= 70 ? "Strong match. Minor keyword tweaks can push it higher." : "Add missing keywords naturally into summary and bullets.",
  });
}
