"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { extractFromText } from "@/lib/resumeParser";

export default function UploadPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const processFile = async (file: File) => {
    if (!file) return;

    setLoading(true);
    setError("");

    try {
      let text = "";

      if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
        const pdfjsLib = await import("pdfjs-dist");
        // Reliable worker URL (unpkg serves the correct .mjs build)
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

        const arrayBuffer = await file.arrayBuffer();
        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
        const pdf = await loadingTask.promise;

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          text += content.items.map((item: any) => ("str" in item ? item.str : "")).join(" ") + "\n";
        }
      } else if (file.name.toLowerCase().endsWith(".docx") || file.type.includes("wordprocessingml")) {
        const mammoth = await import("mammoth");
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        text = result.value;
      } else if (file.type === "text/plain" || file.name.toLowerCase().endsWith(".txt")) {
        text = await file.text();
      } else {
        throw new Error("Please upload a PDF, DOCX, or TXT file.");
      }

      if (!text || text.trim().length < 20) {
        throw new Error("Could not extract enough text from the file. Try a text-based PDF or DOCX.");
      }

      const extracted = extractFromText(text);
      localStorage.setItem("imported-resume", JSON.stringify(extracted));
      router.push("/editor?imported=1");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to parse resume");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Upload Existing Resume</h1>
        <p className="text-slate-600 mb-8">
          Upload a PDF or DOCX. We’ll extract your skills, experience, education, and contact info, then open the editor pre-filled.
        </p>

        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-10 text-center bg-white transition ${
            dragActive ? "border-blue-500 bg-blue-50" : "border-slate-300 hover:border-blue-400"
          }`}
        >
          <input
            type="file"
            accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={handleFileChange}
            disabled={loading}
          />
          <div className="text-4xl mb-3">📄</div>
          <p className="font-medium text-slate-800">
            {loading ? "Extracting…" : "Drag & drop or click to upload"}
          </p>
          <p className="text-sm text-slate-500 mt-1">PDF, DOCX, or TXT • Skills & sections extracted automatically</p>
        </div>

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
