import { NextRequest, NextResponse } from "next/server";
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import type { ResumeData } from "@/lib/data";

export async function POST(req: NextRequest) {
  try {
    const data = (await req.json()) as ResumeData;

    const children: Paragraph[] = [
      new Paragraph({
        text: data.personal.name || "Your Name",
        heading: HeadingLevel.HEADING_1,
      }),
      new Paragraph({
        children: [
          new TextRun([data.personal.email, data.personal.phone, data.personal.location].filter(Boolean).join(" | ")),
        ],
      }),
    ];

    if (data.summary) {
      children.push(new Paragraph({ text: "SUMMARY", heading: HeadingLevel.HEADING_2 }));
      children.push(new Paragraph({ text: data.summary }));
    }

    if (data.experience?.length) {
      children.push(new Paragraph({ text: "EXPERIENCE", heading: HeadingLevel.HEADING_2 }));
      data.experience.forEach(job => {
        children.push(new Paragraph({ text: `${job.title || ""} — ${job.company || ""}`, heading: HeadingLevel.HEADING_3 }));
        if (job.startDate || job.endDate) {
          children.push(new Paragraph({ text: `${job.startDate || ""} – ${job.endDate || "Present"}` }));
        }
        job.bullets?.forEach(b => {
          children.push(new Paragraph({ text: `• ${b}` }));
        });
      });
    }

    if (data.education?.length) {
      children.push(new Paragraph({ text: "EDUCATION", heading: HeadingLevel.HEADING_2 }));
      data.education.forEach(edu => {
        children.push(new Paragraph({ text: `${edu.degree || ""} — ${edu.institution || ""} (${edu.year || ""})` }));
      });
    }

    if (data.skills?.length) {
      children.push(new Paragraph({ text: "SKILLS", heading: HeadingLevel.HEADING_2 }));
      children.push(new Paragraph({ text: data.skills.join(" · ") }));
    }

    const doc = new Document({ sections: [{ children }] });
    const buffer = await Packer.toBuffer(doc);

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": 'attachment; filename="resume.docx"',
      },
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
