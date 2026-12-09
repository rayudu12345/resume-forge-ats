"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { extractFromText } from "@/lib/resumeParser";

export default function UploadPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError("");

    try {
      let text = "";

      if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
        // Dynamic import of pdfjs for client-side PDF text extraction
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          text += content.items.map((item: any) => item.str).join(" ") + "\n";
        }
      } else if (file.name.endsWith(".docx") || file.type.includes("word")) {
        const mammoth = await import("mammoth");
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        text = result.value;
      } else if (file.type === "text/plain" || file.name.endsWith(".txt")) {
        text = await file.text();
      } else {
        throw new Error("Please upload a PDF, DOCX, or TXT file.");
      }

      if (!text || text.trim().length < 20) {
        throw new Error("Could not extract enough text from the file.");
      }

      const extracted = extractFromText(text);
      localStorage.setItem("imported-resume", JSON.stringify(extracted));
      router.push("/editor?imported=1");
    } catch (err: any) {
      setError(err.message || "Failed to parse resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Upload Existing Resume</h1>
        <p className="text-slate-600 mb-8">
          Upload a PDF or DOCX. We’ll extract your skills, experience, education, and contact info, then open the editor pre-filled.
        </p>

        <label className="block border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center bg-white hover:border-blue-400 cursor-pointer transition">
          <input type="file" accept=".pdf,.docx,.txt" className="hidden" onChange={handleFile} disabled={loading} />
          <div className="text-4xl mb-3">📄</div>
          <p className="font-medium text-slate-800">{loading ? "Extracting…" : "Click to upload PDF, DOCX, or TXT"}</p>
          <p className="text-sm text-slate-500 mt-1">Skills, experience, and contact details will be extracted automatically</p>
        </label>

        {error && <p className="mt-4 text-red-600 text-sm">{error}</p>}

        <div className="mt-8 text-sm text-slate-500">
          <p className="font-medium text-slate-700 mb-2">What we extract:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Name, email, phone</li>
            <li>Skills (keyword + section based)</li>
            <li>Summary / objective</li>
            <li>Experience entries</li>
            <li>Education</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
