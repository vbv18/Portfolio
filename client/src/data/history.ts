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
    period: "Aug 2023 – Present",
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
    title: "Leadership: Elected Student Senator for the academic year 2026–27.",
  },
  {
    id: "gate",
    title: "AIR 2217 in GATE 2026, Electronics & Communication",
  },
  {
    id: "odoo-hackathon",
    title: "Odoo Hackathon '26 Finalists",
  },
  {
    id: "lnmiit-rank",
    title: "Top 15% of students at LNMIIT",
    detail: "By academic performance",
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
    id: "education",
    title: "Education",
    description:
      "B.Tech in Electronics & Communication Engineering from LNMIIT Jaipur, with a 7.82 CGPA and strong foundations in engineering and computing.",
    icon: "GraduationCap",
  },
  {
    id: "focus",
    title: "AI Engineering",
    description:
      "Building intelligent AI-powered applications by combining LLMs, backend engineering, and modern full-stack technologies.",
    icon: "Target",
  },
  {
    id: "backend",
    title: "Backend & Systems",
    description:
      "Developing scalable backend systems with type-safe APIs, authentication, session management, and relational and NoSQL databases.",
    icon: "Server",
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    description:
      "Strong CS fundamentals in DSA, OOP, DBMS, OS, and Computer Networks, with an engineering mindset for solving complex problems.",
    icon: "Puzzle",
  },
];
