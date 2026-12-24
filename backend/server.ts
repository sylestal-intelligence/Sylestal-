// Node 18+ adapter — run the agent API on Render / Railway / any VPS, or locally:
//   npm i && npx tsx backend/server.ts        (reads .env if present)
// Also serves ../frontend/index.html at "/" so you can test the full page end-to-end.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { handle } from "./agent";
import type { Env } from "./providers";

const here = dirname(fileURLToPath(import.meta.url));
const envFile = join(here, "..", ".env");
if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
}
const env = process.env as unknown as Env;
if (!env.ANTHROPIC_API_KEY) console.warn("⚠  ANTHROPIC_API_KEY is not set — /api/agent will fail. The page still runs in preview mode.");
process.on("unhandledRejection", (e) => console.error("unhandledRejection", e));
process.on("uncaughtException", (e) => console.error("uncaughtException", e));
const port = Number(process.env.PORT || 8787);
const page = join(here, "..", "frontend", "index.html");

createServer(async (req, res) => {
  try {
    if (req.method === "GET" && (req.url === "/" || req.url?.startsWith("/?"))) {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      return res.end(readFileSync(page, "utf8").replace("__API_BASE__", ""));
    }
    const chunks: Buffer[] = []; for await (const c of req) chunks.push(c as Buffer);
    const request = new Request(`http://${req.headers.host}${req.url}`, {
      method: req.method, headers: req.headers as Record<string, string>,
      body: ["GET", "HEAD"].includes(req.method || "") ? undefined : Buffer.concat(chunks),
    });
    const pending: Promise<unknown>[] = [];
    const response = await handle(request, env, { waitUntil: (p) => pending.push(p) });
    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) { const reader = response.body.getReader(); for (;;) { const { done, value } = await reader.read(); if (done) break; res.write(value); } }
    res.end();
  } catch (e) { console.error(e); if (!res.headersSent) res.writeHead(500); res.end(); }
}).listen(port, () => console.log(`Sylestal Intelligence API on http://localhost:${port}`));
