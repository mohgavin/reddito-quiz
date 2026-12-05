/**
 * reddito-quiz — tiny static file server.
 *
 * Runs on Node.js (>=18). Package manager: Bun.
 *   Install: bun install
 *   Run:     bun start   (or: node server.js)
 */
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";

// Serve everything inside /public as static assets.
app.use(
  express.static(path.join(__dirname, "public"), {
    extensions: ["html"],
    maxAge: "1h",
  })
);

// Friendly root route (the static middleware already handles index.html).
app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Health check — handy for verifying the deploy.
app.get("/healthz", (_req, res) => {
  res.json({ ok: true, service: "reddito-quiz", time: new Date().toISOString() });
});

app.listen(PORT, HOST, () => {
  console.log(`reddito-quiz running at http://${HOST}:${PORT}`);
});
