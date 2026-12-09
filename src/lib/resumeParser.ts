import type { ResumeData } from "./data";

// Common skills to detect (extend as needed)
const SKILL_KEYWORDS = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python", "Java", "C++", "C#",
  "SQL", "PostgreSQL", "MySQL", "MongoDB", "AWS", "Azure", "GCP", "Docker", "Kubernetes",
  "Git", "HTML", "CSS", "Tailwind", "GraphQL", "REST", "API", "Agile", "Scrum",
  "Machine Learning", "Data Analysis", "Excel", "Tableau", "Power BI", "Figma", "Adobe",
  "Project Management", "Leadership", "Communication", "Problem Solving"
];

export function extractFromText(text: string): ResumeData {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const fullText = text.toLowerCase();

  // Email
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const email = emailMatch ? emailMatch[0] : "";

  // Phone
  const phoneMatch = text.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  const phone = phoneMatch ? phoneMatch[0] : "";

  // Name (first non-empty line that looks like a name)
  let name = "";
  for (const line of lines.slice(0, 8)) {
    if (line.length > 3 && line.length < 40 && !line.includes("@") && !/\d{4}/.test(line) && !line.toLowerCase().includes("resume")) {
      name = line;
      break;
    }
  }

  // Skills
  const foundSkills = new Set<string>();
  for (const skill of SKILL_KEYWORDS) {
    if (fullText.includes(skill.toLowerCase())) {
      foundSkills.add(skill);
    }
  }

  // Also extract comma/bullet separated items near "skills" heading
  const skillsSection = extractSection(text, ["skills", "technical skills", "core competencies"]);
  if (skillsSection) {
    const extra = skillsSection
      .split(/[,\u2022\n\-]/)
      .map(s => s.trim())
      .filter(s => s.length > 1 && s.length < 30);
    extra.forEach(s => foundSkills.add(s));
  }

  // Summary
  const summary = extractSection(text, ["summary", "professional summary", "objective", "profile"]) || "";

  // Experience (simple)
  const experienceText = extractSection(text, ["experience", "work experience", "professional experience", "employment"]);
  const experience = parseExperience(experienceText || "");

  // Education
  const educationText = extractSection(text, ["education", "academic"]);
  const education = parseEducation(educationText || "");

  return {
    personal: {
      name: name || "Your Name",
      email,
      phone,
      location: "",
      linkedin: "",
    },
    summary: summary.slice(0, 500),
    experience: experience.length ? experience : [{ title: "", company: "", location: "", startDate: "", endDate: "", bullets: [] }],
    education: education.length ? education : [{ degree: "", institution: "", year: "" }],
    skills: Array.from(foundSkills).slice(0, 20),
  };
}

function extractSection(text: string, headings: string[]): string {
  const lower = text.toLowerCase();
  for (const heading of headings) {
    const idx = lower.indexOf(heading);
    if (idx !== -1) {
      const after = text.slice(idx + heading.length);
      const nextHeading = after.search(/\n[A-Z][A-Za-z ]{2,20}\n/);
      return (nextHeading > 0 ? after.slice(0, nextHeading) : after).trim();
    }
  }
  return "";
}

function parseExperience(section: string) {
  if (!section) return [];
  const blocks = section.split(/\n\s*\n/).filter(b => b.trim().length > 10);
  return blocks.slice(0, 4).map(block => {
    const lines = block.split("\n").map(l => l.trim()).filter(Boolean);
    const first = lines[0] || "";
    const parts = first.split(/[|–—\-]/).map(p => p.trim());
    return {
      title: parts[0] || "",
      company: parts[1] || "",
      location: "",
      startDate: "",
      endDate: "",
      bullets: lines.slice(1).filter(l => l.startsWith("•") || l.startsWith("-") || l.length > 20).map(l => l.replace(/^[\u2022\-\s]+/, "")),
    };
  });
}

function parseEducation(section: string) {
  if (!section) return [];
  const lines = section.split("\n").map(l => l.trim()).filter(Boolean);
  return lines.slice(0, 3).map(line => ({
    degree: line,
    institution: "",
    year: "",
  }));
}
