import { Router, type Request, type Response } from "express";
import Groq from "groq-sdk";
import { env } from "../lib/env.js";
import { terminalMessageSchema } from "../lib/validation.js";
import { terminalRateLimiter } from "../middleware/rate-limiter.js";
import { getDynamicSystemPrompt } from "../lib/portfolio-context-adapter.js";

export const terminalRouter = Router();

// Lazy-initialized Groq client
let groqClient: Groq | null = null;

function getGroqClient(): Groq | null {
  if (!env.GROQ_API_KEY) return null;
  groqClient ??= new Groq({
    apiKey: env.GROQ_API_KEY,
    // Answer before the browser gives up at 20s, so visitors see a real error.
    // Retries are off because they could wait past that limit.
    timeout: 15_000,
    maxRetries: 0,
  });
  return groqClient;
}

// POST /api/terminal - Grounded Q&A via the Groq chat completions API
terminalRouter.post(
  "/",
  terminalRateLimiter,
  async (req: Request, res: Response) => {
    const parsed = terminalMessageSchema.safeParse(req.body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ??
        "Invalid query format. Please enter a valid message.";
      return res.status(400).json({ message: firstError });
    }

    const { message, history = [] } = parsed.data;

    const groq = getGroqClient();
    if (!groq) {
      return res.status(503).json({
        message:
          "The AI Terminal service is in demo mode. GROQ_API_KEY is not configured in the server environment.",
      });
    }

    try {
      const model = env.GROQ_MODEL || "openai/gpt-oss-120b";

      const completion = await groq.chat.completions.create({
        model,
        messages: [
          { role: "system", content: getDynamicSystemPrompt() },
          ...history.slice(-6).map((item) => ({
            role:
              item.role === "user" ? ("user" as const) : ("assistant" as const),
            content: item.content,
          })),
          { role: "user", content: message },
        ],
        // Leaves room for reasoning, while keeping prompt + history + reply
        // under the free plan's 8K tokens-per-minute limit.
        max_completion_tokens: 1500,
        reasoning_effort: "low",
        include_reasoning: false,
      });

      const replyText =
        completion.choices[0]?.message.content?.trim() ||
        "I was unable to generate a response. Please try rephrasing your question.";

      return res.status(200).json({
        reply: replyText,
        model,
      });
    } catch (error: unknown) {
      // Safe error logging without exposing secrets
      const errorMessage =
        error instanceof Error ? error.message : "Unknown Groq API error";
      console.error("❌ Groq API terminal error:", errorMessage);

      const status = error instanceof Groq.APIError ? error.status : undefined;

      if (status === 401) {
        return res.status(502).json({
          message: "AI service configuration error: Invalid GROQ_API_KEY.",
        });
      }

      // Groq uses 413 when a single request exceeds the per-minute token limit.
      if (status === 429 || status === 413) {
        return res.status(429).json({
          message:
            "The AI assistant is busy right now. Please wait a minute before trying again.",
        });
      }

      return res.status(502).json({
        message:
          "Could not reach the AI assistant right now. Please try again in a few moments.",
      });
    }
  },
);
