import { NextRequest, NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import type { ResumeData } from "@/lib/data";

export async function POST(req: NextRequest) {
  try {
    const data = (await req.json()) as ResumeData;
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595, 842]); // A4
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    let y = 800;
    const margin = 50;
    const lineHeight = 14;

    const draw = (text: string, size = 11, isBold = false, color = rgb(0.1, 0.1, 0.1)) => {
      if (y < 50) return;
      page.drawText(text.slice(0, 90), { x: margin, y, size, font: isBold ? bold : font, color });
      y -= lineHeight;
    };

    draw(data.personal.name || "Your Name", 20, true);
    const contact = [data.personal.email, data.personal.phone, data.personal.location].filter(Boolean).join(" | ");
    if (contact) draw(contact, 10);
    y -= 8;

    if (data.summary) {
      draw("SUMMARY", 12, true, rgb(0.2, 0.3, 0.5));
      data.summary.split(/\n|\. /).filter(Boolean).forEach(line => draw(line.trim(), 10));
      y -= 6;
    }

    if (data.experience?.length) {
      draw("EXPERIENCE", 12, true, rgb(0.2, 0.3, 0.5));
      data.experience.forEach(job => {
        draw(`${job.title || ""} — ${job.company || ""}`, 11, true);
        if (job.startDate || job.endDate) draw(`${job.startDate || ""} – ${job.endDate || "Present"}`, 9);
        job.bullets?.forEach(b => draw(`• ${b}`, 10));
        y -= 4;
      });
    }

    if (data.education?.length) {
      draw("EDUCATION", 12, true, rgb(0.2, 0.3, 0.5));
      data.education.forEach(edu => draw(`${edu.degree || ""} — ${edu.institution || ""} (${edu.year || ""})`, 10));
      y -= 6;
    }

    if (data.skills?.length) {
      draw("SKILLS", 12, true, rgb(0.2, 0.3, 0.5));
      draw(data.skills.join(" · "), 10);
    }

    const bytes = await pdfDoc.save();
    return new NextResponse(bytes, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="resume.pdf"',
      },
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
