export type Template = {
  id: string;
  name: string;
  isFree: boolean;
  category: string;
  description: string;
  color: string;
};

export const TEMPLATES: Template[] = [
  {
    id: "classic-ats",
    name: "Classic ATS",
    isFree: true,
    category: "ATS",
    description: "Clean single-column layout optimized for all ATS systems.",
    color: "bg-blue-500",
  },
  {
    id: "modern-ats",
    name: "Modern ATS",
    isFree: true,
    category: "ATS",
    description: "Contemporary ATS-friendly design with strong hierarchy.",
    color: "bg-emerald-500",
  },
  {
    id: "executive-pro",
    name: "Executive Pro",
    isFree: false,
    category: "Professional",
    description: "Polished layout for senior and executive roles.",
    color: "bg-slate-700",
  },
  {
    id: "creative-designer",
    name: "Creative Designer",
    isFree: false,
    category: "Creative",
    description: "Bold visual design for creative professionals.",
    color: "bg-purple-600",
  },
  {
    id: "tech-minimal",
    name: "Tech Minimal",
    isFree: false,
    category: "Technology",
    description: "Minimalist tech-focused template.",
    color: "bg-cyan-600",
  },
  {
    id: "academic-scholar",
    name: "Academic Scholar",
    isFree: false,
    category: "Academic",
    description: "Structured layout ideal for academia and research.",
    color: "bg-indigo-600",
  },
  {
    id: "sales-impact",
    name: "Sales Impact",
    isFree: false,
    category: "Business",
    description: "Results-driven design for sales and business roles.",
    color: "bg-orange-500",
  },
  {
    id: "startup-founder",
    name: "Startup Founder",
    isFree: false,
    category: "Entrepreneur",
    description: "Dynamic template for founders and startup talent.",
    color: "bg-pink-600",
  },
  {
    id: "healthcare-pro",
    name: "Healthcare Pro",
    isFree: false,
    category: "Healthcare",
    description: "Professional healthcare and clinical resume template.",
    color: "bg-teal-600",
  },
  {
    id: "finance-analyst",
    name: "Finance Analyst",
    isFree: false,
    category: "Finance",
    description: "Precise, data-oriented layout for finance roles.",
    color: "bg-green-700",
  },
  {
    id: "marketing-lead",
    name: "Marketing Lead",
    isFree: false,
    category: "Marketing",
    description: "Engaging template for marketing and growth roles.",
    color: "bg-rose-500",
  },
  {
    id: "two-column-elegant",
    name: "Two-Column Elegant",
    isFree: false,
    category: "Premium",
    description: "Sophisticated two-column premium design.",
    color: "bg-amber-600",
  },
];

export type ResumeData = {
  personal: {
    name: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
  };
  summary: string;
  experience: Array<{
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    bullets: string[];
  }>;
  education: Array<{
    degree: string;
    institution: string;
    year: string;
  }>;
  skills: string[];
};

export const DEFAULT_RESUME: ResumeData = {
  personal: {
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexjohnson",
  },
  summary:
    "Results-driven software engineer with 6+ years of experience building scalable web applications. Strong focus on clean code, ATS-optimized resumes, and modern React/Next.js ecosystems.",
  experience: [
    {
      title: "Senior Software Engineer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      startDate: "Mar 2021",
      endDate: "Present",
      bullets: [
        "Led development of a customer-facing SaaS platform serving 50k+ users",
        "Improved application performance by 40% through optimized React rendering",
        "Mentored junior engineers and established code review best practices",
      ],
    },
    {
      title: "Software Engineer",
      company: "StartupXYZ",
      location: "Remote",
      startDate: "Jun 2018",
      endDate: "Feb 2021",
      bullets: [
        "Built and maintained core product features using TypeScript and Node.js",
        "Implemented CI/CD pipelines reducing deployment time by 60%",
      ],
    },
  ],
  education: [
    {
      degree: "B.S. Computer Science",
      institution: "University of California",
      year: "2018",
    },
  ],
  skills: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "AWS", "Tailwind CSS"],
};
