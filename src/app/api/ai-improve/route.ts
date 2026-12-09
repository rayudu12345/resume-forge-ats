import { NextRequest, NextResponse } from "next/server";
import type { ResumeData } from "@/lib/data";

const STRONG_PROMPT = `You are a senior resume strategist who writes ATS-optimized resumes that get interviews.

Rules you must follow:
- Use strong action verbs (Led, Architected, Delivered, Optimized, Scaled, Drove, Reduced, Increased, Implemented, Mentored).
- Quantify results wherever possible (%, numbers, time saved, users, revenue).
- Keep language concise, professional, and impact-focused.
- Optimize for ATS: standard section names, no tables, no graphics, clear keywords.
- Aim for a resume that scores near 100 on ATS checks and gets recruiter calls.
- Return ONLY valid JSON matching the exact same structure as the input. No extra text.
`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { data, mode, suggestion } = body as {
      data: ResumeData;
      mode: "full" | "suggestion";
      suggestion?: string;
    };

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "No GEMINI_API_KEY set" }, { status: 400 });
    }

    const prompt =
      mode === "suggestion" && suggestion
        ? `${STRONG_PROMPT}\n\nImprove only the part related to this suggestion: "${suggestion}".\nMake it stronger, more quantified, and ATS-friendly.\n\nCurrent resume JSON:\n${JSON.stringify(data, null, 2)}`
        : `${STRONG_PROMPT}\n\nRewrite the entire resume for maximum ATS score and interview callbacks.\nStrengthen the summary, rewrite every bullet with strong verbs + metrics, and polish skills.\n\nCurrent resume JSON:\n${JSON.stringify(data, null, 2)}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.35 },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.text();
      return NextResponse.json({ error: err }, { status: 500 });
    }

    const result = await response.json();
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text || "";

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "AI did not return valid JSON" }, { status: 500 });
    }

    const improved = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ improved });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "AI request failed" }, { status: 500 });
  }
}
