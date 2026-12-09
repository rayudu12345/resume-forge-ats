import type { ResumeData } from "./data";

const SKILL_KEYWORDS = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python", "Java", "C++", "C#",
  "SQL", "PostgreSQL", "MySQL", "MongoDB", "AWS", "Azure", "GCP", "Docker", "Kubernetes",
  "Git", "HTML", "CSS", "Tailwind", "GraphQL", "REST", "API", "Agile", "Scrum",
  "Machine Learning", "Data Analysis", "Excel", "Tableau", "Power BI", "Figma", "Adobe",
  "Project Management", "Leadership", "Communication", "Problem Solving", "React Native",
  "Redux", "Ant Design", "Material UI", "Jest", "Firebase", "Axios"
];

export function extractFromText(text: string): ResumeData {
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
    skillsSection.split(/[,\u2022\n\-|]/).map(s => s.trim()).filter(s => s.length > 1 && s.length < 35).forEach(s => foundSkills.add(s));
  }

  const summary = extractSection(text, ["summary", "professional summary", "objective", "profile", "about me"]) || "";
  const experienceText = extractSection(text, ["experience", "work experience", "professional experience", "employment", "work history"]);
  const experience = parseExperience(experienceText || text);
  const educationText = extractSection(text, ["education", "academic", "qualifications"]);
  const education = parseEducation(educationText || "");

  return {
    personal: { name: name || "Your Name", email: email || "", phone: phone || "", location: "", linkedin },
    summary: summary.slice(0, 700),
    experience: experience.length ? experience : [{ title: "", company: "", location: "", startDate: "", endDate: "", bullets: [] }],
    education: education.length ? education : [{ degree: "", institution: "", year: "" }],
    skills: Array.from(foundSkills).slice(0, 25),
  };
}

function extractEmail(text: string): string {
  const m = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return m ? m[0] : "";
}

function extractPhone(text: string): string {
  const patterns = [/\+91[\s-]?[6-9]\d{9}/, /[6-9]\d{9}/, /\+\d{1,3}[\s-]?\d{6,12}/, /\d{3}[\s.-]\d{3}[\s.-]\d{4}/];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) return m[0].trim();
  }
  return "";
}

function extractName(lines: string[], fullText: string, email: string, phone: string): string {
  const bad = /email|phone|mobile|address|resume|curriculum|cv|objective|summary|profile|linkedin|github|skills|experience|education/i;
  const label = fullText.match(/(?:name|full name)[:\s]+([A-Z][a-zA-Z.'\- ]{2,40})/i);
  if (label) return label[1].trim();

  for (const line of lines.slice(0, 15)) {
    if (line.length < 3 || line.length > 45 || bad.test(line) || line.includes("@") || /\d{4,}/.test(line)) continue;
    const words = line.split(/\s+/).filter(Boolean);
    if (words.length >= 2 && words.length <= 4 && words.every(w => /^[A-Z][a-zA-Z.'-]{1,}$/.test(w) || /^[A-Z]{2,}$/.test(w))) {
      return line;
    }
  }
  for (const line of lines.slice(0, 8)) {
    if (line.length >= 4 && line.length <= 35 && !bad.test(line) && !line.includes("@")) return line;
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
  const lines = section.split("\n").map(l => l.trim()).filter(Boolean);
  const jobs: any[] = [];
  let current: any = null;

  for (const line of lines) {
    const isBullet = /^[\u2022\-\*\u25cf]/.test(line) || line.startsWith("•") || line.startsWith("-");
    const looksLikeTitle = !isBullet && line.length < 80 && /[A-Z]/.test(line) && !line.toLowerCase().includes("technologies") && !line.toLowerCase().includes("duration") && !line.toLowerCase().includes("role:");

    if (looksLikeTitle && (!current || current.bullets.length > 0)) {
      if (current) jobs.push(current);
      const parts = line.split(/[|\u2013\u2014\-]/).map(p => p.trim());
      current = { title: parts[0] || "", company: parts[1] || "", location: "", startDate: "", endDate: "", bullets: [] as string[] };
    } else if (isBullet && current) {
      const clean = line.replace(/^[\u2022\-\*\u25cf\s]+/, "").trim();
      if (clean.length > 10) current.bullets.push(clean);
    } else if (current && line.length > 30 && !line.toLowerCase().includes("technologies:") && !line.toLowerCase().includes("duration:")) {
      current.bullets.push(line.replace(/^[\u2022\-\s]+/, ""));
    }
  }
  if (current) jobs.push(current);
  return jobs.filter(j => j.title || j.bullets.length).slice(0, 6);
}

function parseEducation(section: string) {
  if (!section) return [];
  return section.split("\n").map(l => l.trim()).filter(Boolean).slice(0, 4).map(line => ({
    degree: line, institution: "", year: "",
  }));
}

export type ResumeScore = { score: number; grade: string; suggestions: string[] };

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

  const hasExp = data.experience.some(e => e.title || e.company || e.bullets.length);
  if (hasExp) {
    score += 18;
    if (data.experience.some(e => e.bullets.length >= 2)) score += 8;
    else suggestions.push("Add clean achievement bullets under each role.");
  } else suggestions.push("Add your work experience.");

  if (data.education.some(e => e.degree)) score += 6;
  else suggestions.push("Include education.");

  score = Math.min(100, score);
  const grade = score >= 85 ? "Excellent" : score >= 70 ? "Good" : score >= 50 ? "Average" : "Needs Work";

  if (score < 85) suggestions.push("Keep bullets short, action-oriented, and quantified.");

  return { score, grade, suggestions: suggestions.slice(0, 6) };
}

export function improveResume(data: ResumeData): ResumeData {
  const improved = JSON.parse(JSON.stringify(data)) as ResumeData;
  if (improved.summary && improved.summary.length > 40 && !improved.summary.endsWith(".")) {
    improved.summary = improved.summary.trim() + ".";
  }
  improved.experience = improved.experience.map(job => ({
    ...job,
    bullets: job.bullets.map(b => {
      let bullet = b.trim().replace(/^delivered\s+/i, "");
      if (!bullet) return b;
      if (!bullet.endsWith(".")) bullet += ".";
      return bullet.charAt(0).toUpperCase() + bullet.slice(1);
    }).filter(b => b.length > 5),
  }));
  improved.skills = [...new Set(improved.skills.map(s => s.trim()).filter(Boolean))];
  return improved;
}

// Apply a specific suggestion with one click
export function applySuggestion(data: ResumeData, suggestion: string): ResumeData {
  const updated = JSON.parse(JSON.stringify(data)) as ResumeData;
  const lower = suggestion.toLowerCase();

  if (lower.includes("full name")) {
    if (!updated.personal.name || updated.personal.name === "Your Name") {
      updated.personal.name = "Your Full Name";
    }
  }

  if (lower.includes("email")) {
    if (!updated.personal.email) updated.personal.email = "you@email.com";
  }

  if (lower.includes("phone")) {
    if (!updated.personal.phone) updated.personal.phone = "+91 00000 00000";
  }

  if (lower.includes("linkedin")) {
    if (!updated.personal.linkedin) updated.personal.linkedin = "linkedin.com/in/yourprofile";
  }

  if (lower.includes("summary")) {
    if (!updated.summary || updated.summary.length < 80) {
      updated.summary = "Results-driven professional with strong experience delivering scalable solutions. Skilled in modern technologies and focused on measurable impact, code quality, and cross-functional collaboration.";
    }
  }

  if (lower.includes("skills")) {
    const defaults = ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "SQL", "Git", "Problem Solving"];
    defaults.forEach(s => {
      if (!updated.skills.includes(s)) updated.skills.push(s);
    });
  }

  if (lower.includes("experience") || lower.includes("bullets")) {
    if (!updated.experience.length || !updated.experience.some(e => e.title || e.bullets.length)) {
      updated.experience = [{
        title: "Software Engineer",
        company: "Company Name",
        location: "",
        startDate: "Jan 2022",
        endDate: "Present",
        bullets: [
          "Led development of key product features used by thousands of users.",
          "Improved application performance by 30% through optimization and refactoring.",
          "Collaborated with cross-functional teams to deliver projects on schedule.",
        ],
      }];
    } else {
      updated.experience = updated.experience.map(job => ({
        ...job,
        bullets: job.bullets.length
          ? job.bullets.map(b => {
              let t = b.trim();
              if (!t.endsWith(".")) t += ".";
              return t.charAt(0).toUpperCase() + t.slice(1);
            })
          : ["Delivered impactful results in this role."],
      }));
    }
  }

  if (lower.includes("education")) {
    if (!updated.education.some(e => e.degree)) {
      updated.education = [{ degree: "Bachelor's Degree", institution: "University Name", year: "2020" }];
    }
  }

  return updated;
}

export function isPremiumUser(email?: string): boolean {
  if (!email) return false;
  const premiumEmails = ["changalrayudu.d@gmail.com"];
  return premiumEmails.includes(email.toLowerCase().trim());
}
