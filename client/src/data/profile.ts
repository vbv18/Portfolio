import type { Profile } from "@/types";

export const profile = {
  name: "Vaibhav Garg",
  role: "AI Engineer",
  location: "Jaipur, India",
  phone: "+91-7060684146",
  email: "23uec638@lnmiit.ac.in",
  linkedin: "https://linkedin.com/in/vbvgarg",
  linkedinLabel: "linkedin.com/in/vbvgarg",
  github: "https://github.com/vbv18",
  githubLabel: "github.com/vbv18",
  institute: "The LNM Institute of Information Technology, Jaipur",
  degree: "B.Tech, Electronics & Communication Engineering",
  tagline: "AI Engineer building agentic systems, from interface to inference.",
  about:
    "I'm Vaibhav Garg, an AI engineer who builds intelligent products end to end. I started in full-stack development with Next.js, React, TypeScript and Node.js, and now I design agentic AI systems: LLMs that plan, call tools and complete multi-step tasks. Next I'm moving deeper into LLM inference, learning how models are served, optimized and scaled in production.",
  shortBio:
    "AI engineer with a full-stack background, building agentic systems where LLMs plan, use tools and get work done. Now going deeper into LLM inference and serving models at scale.",
  status: "Open to Software Engineering & AI Engineering roles",
} as const satisfies Profile;
