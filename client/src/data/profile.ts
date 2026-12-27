import type { Profile } from "@/types";

export const profile = {
  name: "Vaibhav Garg",
  role: "Builds agentic AI systems",
  location: "Jaipur, India",
  phone: "+91-7060684146",
  email: "vaibhavgarg1804@gmail.com",
  linkedin: "https://linkedin.com/in/vbvgarg",
  linkedinLabel: "linkedin.com/in/vbvgarg",
  github: "https://github.com/vbv18",
  githubLabel: "github.com/vbv18",
  x: "https://x.com/vbv1804",
  xLabel: "x.com/vbv1804",
  institute: "The LNM Institute of Information Technology, Jaipur",
  degree: "B.Tech, Electronics & Communication Engineering",
  graduation: "May 2027",
  tagline: "I build AI agents that plan, use tools and finish the job.",
  about:
    "I came to agents from full-stack development, so I build the whole system around the model: the graph that routes work, the tools it can call, the data it reads, and the login, credits and limits that make it safe to put in front of users.",
  shortBio:
    "I design multi-agent systems with LangGraph and tool-calling workflows with the Vercel AI SDK, then ship them as complete products with Node.js, React and TypeScript.",
  status: "Open to opportunities",
} as const satisfies Profile;
