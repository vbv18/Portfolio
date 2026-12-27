export interface Profile {
  name: string;
  role: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  linkedinLabel: string;
  github: string;
  githubLabel: string;
  x: string;
  xLabel: string;
  institute: string;
  degree: string;
  graduation: string;
  tagline: string;
  about: string;
  shortBio: string;
  status: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  eyebrow: string;
  items: string[];
}

export interface Project {
  id: string;
  /** Agentic projects get the full card; foundation work a compact one. */
  kind: "agentic" | "foundation";
  title: string;
  tagline: string;
  duration: string;
  tech: string[];
  overview: string;
  /** Main path through the system, shown as a small diagram. */
  flow?: string[];
  facts?: { value: string; label: string }[];
  highlights: string[];
  impact: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  location: string;
  period: string;
  points: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institute: string;
  score: string;
  period: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  href?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  detail?: string;
  href?: string;
}

export interface AboutCard {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
};
