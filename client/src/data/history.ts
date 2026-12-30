import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  AboutCard,
} from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "bel",
    role: "Internship Trainee",
    org: "Bharat Electronics Limited (BEL)",
    location: "Ghaziabad",
    period: "May '26 - Jun '26",
    points: [
      "Decoded ASTERIX CAT048 radar surveillance packets using Wireshark and ASTERIX Inspector, cross-referencing internal protocol documentation and a C-based bitstream parser.",
      "Studied real-time data flow and structured packet formats used in aviation surveillance systems.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    id: "btech",
    degree: "B.Tech, Electronics & Communication Engineering",
    institute: "The LNM Institute of Information Technology, Jaipur",
    score: "7.82 CGPA",
    period: "Aug 2023 – May 2027 (expected)",
  },
  {
    id: "xii",
    degree: "Senior Secondary (XII)",
    institute: "NKBR Academy, Meerut",
    score: "92.80%",
    period: "2023",
  },
  {
    id: "x",
    degree: "Secondary (X)",
    institute: "K. L. International School, Meerut",
    score: "95.80%",
    period: "2021",
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "full-stack",
    title: "Full stack Generative & Agentic AI",
    issuer: "Udemy",
    date: "Dec '26",
    href: "https://drive.google.com/file/d/1BB2mX9qVjWf1L_sW1-XrMwnpeRre3BlD/view?usp=drive_link",
  },
  {
    id: "ai-fluency-4d",
    title: "AI Fluency",
    issuer: "Claude Academy",
    date: "Dec '26",
    href: "https://drive.google.com/file/d/1qX2AyTTxK1_lFaSkdwnVZrRxjwBE1_U5/view?usp=drive_link",
  },
  {
    id: "ai-fluency-4d",
    title: "Understanding Incubation And Entrepreneurship",
    issuer: "IIT Bombay (NPTEL Online Certification)",
    date: "Oct '26",
    href: "https://drive.google.com/file/d/1otatfyZSDyHQS9nv_bMovxAPyAkd2byC/view?usp=drive_link",
  },
  {
    id: "tcs-ion",
    title: "Career Edge - Young Professional, Certificate of Achievement",
    issuer: "TCS iON",
    date: "Jul '25",
    href: "https://drive.google.com/file/d/1y1HxZtihtyvOZ3gge3eCva5aFOetqpt7/view?usp=drive_link",
  },
  {
    id: "c-programming",
    title: "Certification in C Programming Language",
    issuer: "Nav Bharat Institute of Technology",
    date: "Jul '23",
    href: "https://drive.google.com/file/d/1L1Lop-4Pglo68z2REYDvjc2S43Ar656B/view?usp=drive_link",
  },
];

export const achievements: AchievementItem[] = [
  {
    id: "senator",
    title: "Elected Student Senator, 2026–27",
    detail: "Student leadership at LNMIIT",
  },
  {
    id: "gate",
    title: "AIR 2217 in GATE 2026, Electronics & Communication",
  },
  {
    id: "odoo-hackathon",
    title: "Finalist, Odoo Hackathon '26",
  },
  {
    id: "lnmiit-rank",
    title: "Top 15% of the ECE department at LNMIIT",
    detail: "By cumulative academic performance",
  },
  {
    id: "elitmus",
    title: "Top 70 of 400 participants",
    detail: "eLitmus assessment at LNMIIT",
  },
  {
    id: "chipin",
    title: "Top 12 finalist, ChipIN Design Hackathon 2025 (MeitY)",
    detail: "Sponsored by Synopsys & AMD",
  },
  {
    id: "jee",
    title: "96.20 percentile, JEE Main 2023",
    detail: "99.21 percentile in Physics",
  },
];

export const aboutCards: AboutCard[] = [
  {
    id: "orchestration",
    title: "Orchestration",
    description:
      "Routing each request to the right specialist agent with LangGraph, using simple rules where they are enough and a model where they are not.",
    icon: "Workflow",
  },
  {
    id: "tools",
    title: "Tools & Context",
    description:
      "Giving agents typed tools, web search and document retrieval, and choosing what goes into each prompt so long conversations stay on track.",
    icon: "Wrench",
  },
  {
    id: "reliability",
    title: "Guardrails & Reliability",
    description:
      "Planning for failure with step limits, backup model providers, rate limits, prompt-injection checks and credits that cannot be overspent.",
    icon: "ShieldCheck",
  },
];
