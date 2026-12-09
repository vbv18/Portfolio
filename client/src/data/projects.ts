import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "choreograph-ai",
    title: "Choreograph AI",
    tagline: "Multi-agent AI assistant: one chat box, eight specialists",
    duration: "Oct '26",
    tech: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "LangGraph",
      "MongoDB",
      "Redis",
      "Qdrant",
      "Firebase Auth",
      "Razorpay",
      "Docker",
      "AWS ECS Fargate",
      "S3",
      "CloudFront",
      "GitHub Actions",
    ],
    overview:
      "A full-stack AI assistant where a LangGraph router sends each plain-English request to one of eight specialist agents (chat, coding, web search, PDF, PPT, image, PDF Q&A, vision). Built as an API gateway plus four backend services, with Google sign-in, saved conversations, a credit system and Razorpay payments.",
    highlights: [
      "Designed a LangGraph router and eight agents; uploads are routed by simple rules and only plain-text requests call a model to choose the agent, and chat, coding and document agents fall back to a second AI provider on failure.",
      "Generates real PDF and PowerPoint files by having models return structured JSON that code turns into the document, stored in private S3 with temporary download links; PDF Q&A uses Qdrant vector search with one collection per conversation.",
      "Built credit and payment safety into the data layer: balance check and deduction in a single MongoDB operation, payments that can only move from unpaid to paid once, and HMAC-SHA256 signed service-to-service calls that expire after 10 seconds.",
      "Deployed five Docker services to AWS ECS Fargate (ECR, ALB, ElastiCache Redis) with the React app on S3 + CloudFront, released by a GitHub Actions pipeline on every push to main.",
    ],
    impact:
      "Turns one chat message into the right output, whether an answer, a code file, a PDF or a slide deck, with per-agent credit billing and Redis-backed sessions that end on sign-out.",
    githubUrl: "https://github.com/vbv18/choreograph-ai",
  },
  {
    id: "forge-ai",
    title: "Forge AI",
    tagline: "AI-powered React application builder",
    duration: "Jun '26 – Jul '26",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Supabase",
      "Clerk",
      "Prisma",
      "Gemini API",
      "Vercel AI SDK",
      "Sandpack",
      "Arcjet",
    ],
    overview:
      "A full-stack AI application builder that turns natural language prompts into production-ready, multi-file React projects, with live sandboxed previews, streaming AI responses, and persistent workspaces.",
    highlights: [
      "Architected a real-time code generation pipeline with the Gemini API and Vercel AI SDK, supporting image-assisted prompting, structured multi-file project generation, and conversational AI-driven code refinement.",
      "Built a scalable backend with Prisma, PostgreSQL, and Supabase for project persistence and credit-based subscription management.",
      "Secured APIs with Clerk authentication, role-based authorization, and Arcjet rate limiting to prevent abuse.",
    ],
    impact:
      "Turns a natural-language prompt into a runnable, multi-file React app with a live in-browser preview.",
    githubUrl: "https://github.com/vbv18/Forge",
    liveUrl: "https://forge-vbv18.vercel.app/",
  },
  {
    id: "banking-ledger",
    title: "Core Banking Ledger Service",
    tagline: "Double-entry ledger and transaction processing API",
    duration: "Sep '26",
    tech: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
      "Nodemailer",
    ],
    overview:
      "A REST API for money transfers built on double-entry bookkeeping: every transfer is a matched pair of immutable debit and credit ledger entries, and account balances are derived from the ledger rather than stored as editable counters.",
    highlights: [
      "Executed transfers inside MongoDB multi-document transactions so the transaction record, debit entry and credit entry commit together or roll back together.",
      "Added client-supplied idempotency keys so retried requests do not create duplicate payments, and made the ledger append-only with Mongoose hooks that block update and delete operations.",
      "Built JWT authentication with a MongoDB TTL token blacklist for logout, role-based access for system-level funding, and Nodemailer OAuth2 transaction emails.",
      "Documented a self-audit of the codebase, including ownership checks, concurrency locking and input validation as planned hardening.",
    ],
    impact:
      "Keeps an auditable, append-only record of every transfer, with balances that can always be reconstructed from the ledger.",
    githubUrl: "https://github.com/vbv18/Banking-System",
  },
];
