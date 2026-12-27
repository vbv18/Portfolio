import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "choreograph-ai",
    kind: "agentic",
    title: "Choreograph AI",
    tagline: "Multi-agent assistant: one chat box, eight specialists",
    duration: "Oct '26",
    tech: [
      "LangGraph",
      "LangChain",
      "Node.js",
      "Express",
      "React",
      "Redux Toolkit",
      "Qdrant",
      "MongoDB",
      "Upstash Redis",
      "Cloudflare R2",
      "Firebase Auth",
      "Razorpay",
      "GitHub Actions",
      "Vercel",
    ],
    overview:
      "A chatbot answers with text, but people often need a finished file. Choreograph AI reads a plain-English request and hands it to the right agent: chat, coding, web search, PDF, slides, image, PDF Q&A or vision.",
    flow: ["Request", "LangGraph router", "Specialist agent", "Answer or file"],
    facts: [
      { value: "8", label: "specialist agents" },
      { value: "4", label: "services behind a gateway" },
      { value: "3", label: "AI model providers" },
    ],
    highlights: [
      "Designed the LangGraph router and all eight agents. File uploads are routed by simple rules, so only plain-text requests need a model call to choose an agent.",
      "Kept agents useful when a provider fails: chat and coding switch to a second AI provider, and users are not charged for failed replies.",
      "Generated real PDF and PowerPoint files by having models return structured JSON that code turns into the document, stored privately with temporary download links.",
      "Built PDF Q&A (RAG) on Qdrant vector search, with a separate collection for each conversation.",
      "Protected credits and payments with single-operation balance checks in MongoDB, one-time payment confirmation, and HMAC-signed service calls that expire after 10 seconds.",
    ],
    impact:
      "One message becomes the right output, whether that is an answer, a code file, a PDF or a slide deck.",
    githubUrl: "https://github.com/vbv18/choreograph-ai",
    liveUrl: "https://choreograph-ai.vercel.app",
  },
  {
    id: "forge-ai",
    kind: "agentic",
    title: "Forge AI",
    tagline: "Prompt-to-app builder with a code-editing agent",
    duration: "Jun '26 – Jul '26",
    tech: [
      "Vercel AI SDK",
      "Gemini API",
      "Next.js",
      "React",
      "TypeScript",
      "Sandpack",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Clerk",
      "Arcjet",
    ],
    overview:
      "Describe an app and Forge AI writes a multi-file React project that runs in the browser. Ask for a change and an agent edits the project file by file while you watch.",
    flow: ["Prompt", "Agent plans edits", "update_file tool", "Live preview"],
    facts: [
      { value: "8", label: "steps max per agent run" },
      { value: "2", label: "tools the agent can call" },
      { value: "5/min", label: "generation limit per user" },
    ],
    highlights: [
      "Built a tool-calling agent with the Vercel AI SDK that rewrites project files through typed tools, explains each change, and stops after at most eight steps.",
      "Streamed the agent's progress and file changes to the browser, with the result running in a live Sandpack preview.",
      "Managed context by trimming long chats to the first message plus the most recent ones, and adding the current project files to the latest request.",
      "Guarded generation with Clerk sign-in, per-user rate limits, prompt-injection detection and credit checks before any model call.",
      "Saved projects, chat history and credits in PostgreSQL with Prisma, so work can be resumed later.",
    ],
    impact:
      "A plain-English prompt becomes a running, multi-file React app that can be refined in conversation.",
    githubUrl: "https://github.com/vbv18/Forge",
    liveUrl: "https://forge-vbv18.vercel.app/",
  },
  {
    id: "banking-ledger",
    kind: "foundation",
    title: "Core Banking Ledger Service",
    tagline: "Double-entry ledger and transaction processing API",
    duration: "Sep '26",
    tech: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Nodemailer"],
    overview:
      "A money-transfer API where every transfer is a matched pair of debit and credit entries, and balances are calculated from the ledger instead of stored as editable numbers.",
    highlights: [
      "Wrote each transfer in a MongoDB multi-document transaction, so its record, debit and credit are saved together.",
      "Added idempotency keys so a retried request does not create a duplicate payment.",
      "Made the ledger append-only with Mongoose hooks that block updates and deletes.",
      "Built JWT authentication with server-side logout and role-based access for system funding.",
    ],
    impact:
      "Every balance can be rebuilt and checked from the full history of transfers.",
    githubUrl: "https://github.com/vbv18/Banking-System",
  },
];
