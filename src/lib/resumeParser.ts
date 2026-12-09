import type { ResumeData } from "./data";

const SKILL_KEYWORDS = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python", "Java", "C++", "C#",
  "SQL", "PostgreSQL", "MySQL", "MongoDB", "AWS", "Azure", "GCP", "Docker", "Kubernetes",
  "Git", "HTML", "CSS", "Tailwind", "GraphQL", "REST", "API", "Agile", "Scrum",
  "Machine Learning", "Data Analysis", "Excel", "Tableau", "Power BI", "Figma", "Adobe",
  "Project Management", "Leadership", "Communication", "Problem Solving", "React Native"
];

export function extractFromText(text: string): ResumeData {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const fullText = text.toLowerCase();

  // Email
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const email = emailMatch ? emailMatch[0] : "";

  // Phone (supports Indian +91 and US formats)
  const phoneMatch = text.match(/(\+91[-\s]?)?[6-9]\d{9}|(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  const phone = phoneMatch ? phoneMatch[0] : "";

  // Improved Name extraction
  let name = extractName(lines, email, phone);

  // Skills
  const foundSkills = new Set<string>();
  for (const skill of SKILL_KEYWORDS) {
    if (fullText.includes(skill.toLowerCase())) {
      foundSkills.add(skill);
    }
  }

  const skillsSection = extractSection(text, ["skills", "technical skills", "core competencies", "technologies"]);
  if (skillsSection) {
    const extra = skillsSection
      .split(/[,\u2022\n\-\|]/)
      .map(s => s.trim())
      .filter(s => s.length > 1 && s.length < 35 && !s.toLowerCase().includes("skill"));
    extra.forEach(s => foundSkills.add(s));
  }

  // Summary
  const summary = extractSection(text, ["summary", "professional summary", "objective", "profile", "about"]) || "";

  // Experience
  const experienceText = extractSection(text, ["experience", "work experience", "professional experience", "employment", "work history"]);
  const experience = parseExperience(experienceText || "");

  // Education
  const educationText = extractSection(text, ["education", "academic", "qualifications"]);
  const education = parseEducation(educationText || "");

  return {
    personal: {
      name: name || "Your Name",
      email,
      phone,
      location: "",
      linkedin: extractLinkedIn(text),
    },
    summary: summary.slice(0, 600),
    experience: experience.length ? experience : [{ title: "", company: "", location: "", startDate: "", endDate: "", bullets: [] }],
    education: education.length ? education : [{ degree: "", institution: "", year: "" }],
    skills: Array.from(foundSkills).slice(0, 25),
  };
}

function extractName(lines: string[], email: string, phone: string): string {
  const skipPatterns = /email|phone|mobile|address|resume|curriculum|cv|objective|summary|profile|linkedin|github|www\.|http/i;

  for (const line of lines.slice(0, 12)) {
    if (line.length < 4 || line.length > 50) continue;
    if (line.includes("@") || line.includes(email)) continue;
    if (phone && line.includes(phone.replace(/\s/g, ""))) continue;
    if (/\d{5,}/.test(line)) continue; // long numbers
    if (skipPatterns.test(line)) continue;
    // Prefer lines that look like names (2-4 words, mostly letters)
    const words = line.split(/\s+/);
    if (words.length >= 2 && words.length <= 5 && words.every(w => /^[A-Za-z.'-]+$/.test(w))) {
      return line;
    }
  }

  // Fallback: first non-skipped line
  for (const line of lines.slice(0, 6)) {
    if (line.length > 3 && line.length < 40 && !line.includes("@") && !skipPatterns.test(line)) {
      return line;
    }
  }
  return "";
}

function extractLinkedIn(text: string): string {
  const match = text.match(/linkedin\.com\/in\/[a-zA-Z0-9-]+/i);
  return match ? match[0] : "";
}

function extractSection(text: string, headings: string[]): string {
  const lower = text.toLowerCase();
  for (const heading of headings) {
    const idx = lower.indexOf(heading);
    if (idx !== -1) {
      const after = text.slice(idx + heading.length);
      const nextHeading = after.search(/\n[A-Z][A-Za-z ]{2,25}\n/);
      return (nextHeading > 0 ? after.slice(0, nextHeading) : after).trim();
    }
  }
  return "";
}

function parseExperience(section: string) {
  if (!section) return [];
  const blocks = section.split(/\n\s*\n/).filter(b => b.trim().length > 15);
  return blocks.slice(0, 5).map(block => {
    const lines = block.split("\n").map(l => l.trim()).filter(Boolean);
    const first = lines[0] || "";
    const parts = first.split(/[|–—\-]/).map(p => p.trim());
    return {
      title: parts[0] || "",
      company: parts[1] || "",
      location: "",
      startDate: "",
      endDate: "",
      bullets: lines.slice(1).filter(l => l.length > 15).map(l => l.replace(/^[\u2022\-\s\d.]+/, "")),
    };
  });
}

function parseEducation(section: string) {
  if (!section) return [];
  const lines = section.split("\n").map(l => l.trim()).filter(Boolean);
  return lines.slice(0, 4).map(line => ({
    degree: line,
    institution: "",
    year: "",
  }));
}

// --- Scoring & AI Suggestions ---

export type ResumeScore = {
  score: number;
  grade: string;
  suggestions: string[];
};

export function scoreResume(data: ResumeData): ResumeScore {
  let score = 0;
  const suggestions: string[] = [];

  // Name
  if (data.personal.name && data.personal.name !== "Your Name" && data.personal.name.length > 2) {
    score += 10;
  } else {
    suggestions.push("Add your full name at the top of the resume.");
  }

  // Contact
  if (data.personal.email) score += 10; else suggestions.push("Include a professional email address.");
  if (data.personal.phone) score += 8; else suggestions.push("Add a phone number.");
  if (data.personal.linkedin) score += 5; else suggestions.push("Add your LinkedIn profile URL.");

  // Summary
  if (data.summary && data.summary.length > 80) {
    score += 15;
  } else {
    suggestions.push("Write a stronger professional summary (3–5 sentences highlighting your value).");
  }

  // Skills
  if (data.skills.length >= 8) score += 15;
  else if (data.skills.length >= 4) score += 8;
  else suggestions.push("List more relevant technical and soft skills (aim for 8+)." );

  // Experience
  const hasRealExp = data.experience.some(e => e.title || e.company);
  if (hasRealExp) {
    score += 20;
    const hasBullets = data.experience.some(e => e.bullets.length >= 2);
    if (hasBullets) score += 10;
    else suggestions.push("Add quantified achievement bullets under each role (e.g. ‘Improved performance by 40%’).");
  } else {
    suggestions.push("Add your work experience with company names and achievements.");
  }

  // Education
  if (data.education.some(e => e.degree)) score += 7;
  else suggestions.push("Include your education details.");

  score = Math.min(100, score);

  let grade = "Needs Work";
  if (score >= 85) grade = "Excellent";
  else if (score >= 70) grade = "Good";
  else if (score >= 50) grade = "Average";

  // AI-style improvement tips
  if (score < 80) {
    suggestions.push("Use strong action verbs (Led, Built, Optimized, Delivered) in your bullets.");
    suggestions.push("Tailor the summary and skills to the job description for better ATS matching.");
  }

  return { score, grade, suggestions: suggestions.slice(0, 6) };
}
