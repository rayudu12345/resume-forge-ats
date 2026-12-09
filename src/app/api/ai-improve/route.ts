import { NextRequest, NextResponse } from "next/server";
import type { ResumeData } from "@/lib/data";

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
        ? `You are an expert resume writer. Improve only the part of this resume related to the suggestion below. Return ONLY valid JSON matching the original structure. Do not add extra fields.\n\nSuggestion: ${suggestion}\n\nCurrent resume JSON:\n${JSON.stringify(data, null, 2)}`
        : `You are an expert resume writer. Improve this entire resume for ATS and impact. Strengthen the summary, make bullets action-oriented and quantified where possible, and keep the same JSON structure. Return ONLY valid JSON.\n\nCurrent resume JSON:\n${JSON.stringify(data, null, 2)}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4 },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.text();
      return NextResponse.json({ error: err }, { status: 500 });
    }

    const result = await response.json();
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text || "";

    // Extract JSON from the response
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
