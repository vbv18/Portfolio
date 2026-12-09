import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./lib/env.js";
import { contactRouter } from "./routes/contact.js";
import { terminalRouter } from "./routes/terminal.js";

const app = express();

// Deployed behind Vercel's proxy: trust exactly one hop so the rate limiters
// key on the real visitor IP instead of the proxy's IP (shared by everyone).
app.set("trust proxy", 1);

app.use(helmet());
app.use(
  cors({
    origin: env.CLIENT_ORIGIN.split(",").map((o) =>
      o.trim().replace(/\/+$/, ""),
    ),
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    credentials: true,
  }),
);
app.use(express.json({ limit: "64kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/contact", contactRouter);
app.use("/api/terminal", terminalRouter);

app.use((_req, res) => {
  res.status(404).json({ message: "Not found" });
});

// JSON error handler: without it Express replies with an HTML page that
// includes a stack trace and local file paths for malformed/oversized bodies.
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status =
    typeof err === "object" && err !== null && "status" in err
      ? Number((err as { status: unknown }).status)
      : 500;
  if (status === 400 || status === 413) {
    return res.status(status).json({
      message:
        status === 413 ? "Request body is too large." : "Malformed request.",
    });
  }
  console.error("Unhandled server error:", err);
  return res.status(500).json({ message: "Internal server error." });
});

const port = Number(env.PORT);
// Express 5 hands listen errors (e.g. EADDRINUSE) to this callback. Ignoring
// the argument made a failed start print "listening" and then exit silently.
app.listen(port, (error?: Error) => {
  if (error) {
    const code = (error as NodeJS.ErrnoException).code;
    console.error(
      code === "EADDRINUSE"
        ? `Port ${port} is already in use. Stop the other server (or change PORT in server/.env) and try again.`
        : `Failed to start server: ${error.message}`,
    );
    process.exit(1);
  }
  console.log(`Portfolio Server is listening on http://localhost:${port}`);
});
