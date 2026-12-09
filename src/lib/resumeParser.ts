import type { ResumeData } from "./data";

const SKILL_KEYWORDS = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python", "Java", "C++", "C#",
  "SQL", "PostgreSQL", "MySQL", "MongoDB", "AWS", "Azure", "GCP", "Docker", "Kubernetes",
  "Git", "HTML", "CSS", "Tailwind", "GraphQL", "REST", "API", "Agile", "Scrum",
  "Machine Learning", "Data Analysis", "Excel", "Tableau", "Power BI", "Figma", "Adobe",
  "Project Management", "Leadership", "Communication", "Problem Solving", "React Native"
];

export function extractFromText(text: string): ResumeData {
  // Normalize whitespace so PDF extraction is more reliable
  const cleanText = text.replace(/\s+/g, " ").trim();
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

  const email = extractEmail(cleanText);
  const phone = extractPhone(cleanText);
  const name = extractName(lines, cleanText, email, phone);
  const linkedin = extractLinkedIn(cleanText);

  const fullLower = cleanText.toLowerCase();

  const foundSkills = new Set<string>();
  for (const skill of SKILL_KEYWORDS) {
    if (fullLower.includes(skill.toLowerCase())) foundSkills.add(skill);
  }

  const skillsSection = extractSection(text, ["skills", "technical skills", "core competencies", "technologies"]);
  if (skillsSection) {
    skillsSection
      .split(/[,\u2022\n\-|]/)
      .map(s => s.trim())
      .filter(s => s.length > 1 && s.length < 35)
      .forEach(s => foundSkills.add(s));
  }

  const summary = extractSection(text, ["summary", "professional summary", "objective", "profile", "about me"]) || "";
  const experienceText = extractSection(text, ["experience", "work experience", "professional experience", "employment", "work history"]);
  const experience = parseExperience(experienceText || "");
  const educationText = extractSection(text, ["education", "academic", "qualifications"]);
  const education = parseEducation(educationText || "");

  return {
    personal: {
      name: name || "Your Name",
      email: email || "",
      phone: phone || "",
      location: "",
      linkedin,
    },
    summary: summary.slice(0, 700),
    experience: experience.length ? experience : [{ title: "", company: "", location: "", startDate: "", endDate: "", bullets: [] }],
    education: education.length ? education : [{ degree: "", institution: "", year: "" }],
    skills: Array.from(foundSkills).slice(0, 25),
  };
}

function extractEmail(text: string): string {
  const match = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return match ? match[0] : "";
}

function extractPhone(text: string): string {
  // Indian mobile, international, and general patterns
  const patterns = [
    /\+91[\s-]?[6-9]\d{9}/,
    /[6-9]\d{9}/,
    /\+\d{1,3}[\s-]?\(?\d{2,4}\)?[\s-]?\d{3,4}[\s-]?\d{3,4}/,
    /\(\d{3}\)[\s-]?\d{3}[\s-]?\d{4}/,
    /\d{3}[\s.-]\d{3}[\s.-]\d{4}/,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) return m[0].replace(/\s+/g, " ").trim();
  }
  return "";
}

function extractName(lines: string[], fullText: string, email: string, phone: string): string {
  const bad = /email|phone|mobile|tel|address|resume|curriculum|vitae|cv|objective|summary|profile|linkedin|github|portfolio|www\.|http|skills|experience|education/i;

  // 1. Explicit "Name:" patterns
  const nameLabel = fullText.match(/(?:name|full name)[:\s]+([A-Z][a-zA-Z.'\- ]{2,40})/i);
  if (nameLabel) return nameLabel[1].trim();

  // 2. First few lines that look like a person’s name
  for (const line of lines.slice(0, 15)) {
    if (line.length < 3 || line.length > 45) continue;
    if (bad.test(line)) continue;
    if (email && line.includes(email.split("@")[0])) continue;
    if (phone && line.replace(/\s/g, "").includes(phone.replace(/\s/g, "").slice(-8))) continue;
    if (/\d{4,}/.test(line)) continue;

    const words = line.split(/\s+/).filter(Boolean);
    if (words.length >= 2 && words.length <= 4) {
      const looksLikeName = words.every(w => /^[A-Z][a-zA-Z.'-]{1,}$/.test(w) || /^[A-Z]{2,}$/.test(w));
      if (looksLikeName) return line;
    }
  }

  // 3. Fallback: first short capitalized line
  for (const line of lines.slice(0, 8)) {
    if (line.length >= 4 && line.length <= 35 && !bad.test(line) && !line.includes("@") && !/\d{5}/.test(line)) {
      return line;
    }
  }

  return "";
}

function extractLinkedIn(text: string): string {
  const m = text.match(/linkedin\.com\/in\/[a-zA-Z0-9_-]+/i);
  return m ? m[0] : "";
}

function extractSection(text: string, headings: string[]): string {
  const lower = text.toLowerCase();
  for (const heading of headings) {
    const idx = lower.indexOf(heading);
    if (idx !== -1) {
      const after = text.slice(idx + heading.length);
      const next = after.search(/\n[A-Z][A-Za-z ]{2,25}\n/);
      return (next > 0 ? after.slice(0, next) : after).trim();
    }
  }
  return "";
}

function parseExperience(section: string) {
  if (!section) return [];
  const blocks = section.split(/\n\s*\n/).filter(b => b.trim().length > 12);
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
      bullets: lines.slice(1).filter(l => l.length > 12).map(l => l.replace(/^[\u2022\-\s\d.]+/, "")),
    };
  });
}

function parseEducation(section: string) {
  if (!section) return [];
  return section.split("\n").map(l => l.trim()).filter(Boolean).slice(0, 4).map(line => ({
    degree: line,
    institution: "",
    year: "",
  }));
}

export type ResumeScore = {
  score: number;
  grade: string;
  suggestions: string[];
};

export function scoreResume(data: ResumeData): ResumeScore {
  let score = 0;
  const suggestions: string[] = [];

  if (data.personal.name && data.personal.name !== "Your Name" && data.personal.name.length > 2) score += 12;
  else suggestions.push("Add your full name.");

  if (data.personal.email) score += 12; else suggestions.push("Add a professional email.");
  if (data.personal.phone) score += 10; else suggestions.push("Add a phone number.");
  if (data.personal.linkedin) score += 6; else suggestions.push("Add your LinkedIn URL.");

  if (data.summary && data.summary.length > 100) score += 15;
  else suggestions.push("Write a stronger 3–5 sentence summary.");

  if (data.skills.length >= 8) score += 15;
  else suggestions.push("Add more relevant skills (aim for 8+).");

  const hasExp = data.experience.some(e => e.title || e.company);
  if (hasExp) {
    score += 18;
    if (data.experience.some(e => e.bullets.length >= 2)) score += 8;
    else suggestions.push("Add achievement bullets with numbers under each job.");
  } else {
    suggestions.push("Add your work experience.");
  }

  if (data.education.some(e => e.degree)) score += 6;
  else suggestions.push("Include education.");

  score = Math.min(100, score);
  const grade = score >= 85 ? "Excellent" : score >= 70 ? "Good" : score >= 50 ? "Average" : "Needs Work";

  if (score < 85) {
    suggestions.push("Use strong action verbs (Led, Built, Optimized, Delivered).");
    suggestions.push("Quantify results wherever possible (%, numbers, time saved).");
  }

  return { score, grade, suggestions: suggestions.slice(0, 7) };
}

// One-click free AI-style improvements (rule-based)
export function improveResume(data: ResumeData): ResumeData {
  const improved = { ...data, personal: { ...data.personal }, experience: data.experience.map(e => ({ ...e, bullets: [...e.bullets] })) };

  // Improve summary
  if (improved.summary && improved.summary.length > 40) {
    let s = improved.summary.trim();
    if (!/^(Results|Experienced|Senior|Passionate|Skilled)/i.test(s)) {
      s = "Results-driven professional with " + s.charAt(0).toLowerCase() + s.slice(1);
    }
    if (!s.endsWith(".")) s += ".";
    improved.summary = s;
  } else if (!improved.summary) {
    improved.summary = "Results-driven professional seeking to leverage skills and experience to deliver impact in a new role.";
  }

  // Strengthen bullets
  improved.experience = improved.experience.map(job => ({
    ...job,
    bullets: job.bullets.map(b => {
      let bullet = b.trim();
      if (!bullet) return bullet;
      if (!/^(Led|Built|Developed|Improved|Optimized|Delivered|Managed|Designed|Implemented|Created|Increased|Reduced)/i.test(bullet)) {
        bullet = "Delivered " + bullet.charAt(0).toLowerCase() + bullet.slice(1);
      }
      if (!bullet.endsWith(".")) bullet += ".";
      return bullet;
    }),
  }));

  // Clean skills
  improved.skills = improved.skills.map(s => s.trim()).filter(Boolean);

  return improved;
}
