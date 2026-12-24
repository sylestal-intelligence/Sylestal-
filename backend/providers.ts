// ─────────────────────────────────────────────────────────────────────────────
// Sylestal Intelligence — integration layer
// Every external API the platform uses lives here. Each connector is OPTIONAL
// except ANTHROPIC_API_KEY: missing keys simply switch that connector off.
// Runtime-agnostic: uses only fetch / AbortController / crypto (works on
// Airo AI Builder server functions, Node 18+, Cloudflare Workers, Vercel, Deno).
// ─────────────────────────────────────────────────────────────────────────────

export interface Env {
  // ── LLMs ───────────────────────────────────────────────────────────────────
  ANTHROPIC_API_KEY: string;               // required — Claude (router, research, analyst)
  ANTHROPIC_MODEL_MAIN?: string;           // default claude-opus-5-5   (analysis & synthesis)
  ANTHROPIC_MODEL_FAST?: string;           // default claude-haiku-5-5  (routing, profiling, scoring)
  ANTHROPIC_MODEL_RESEARCH?: string;       // default claude-sonnet-5-5 (web research)
  ANTHROPIC_WEB_SEARCH_TOOL?: string;      // default web_search_20260318 (dynamic filtering)
  OPENAI_API_KEY?: string;                 // ChatGPT models — second researcher + critic
  OPENAI_MODEL?: string;                   // set to your current flagship, e.g. gpt-6.3-astra
  EXTRA_LLMS?: string;                     // JSON: [{"label","baseUrl","model","key"}] any OpenAI-compatible API (Gemini, xAI, Mistral, Sarvam…)
  // ── Search ─────────────────────────────────────────────────────────────────
  SERPER_API_KEY?: string;                 // Google results via serper.dev
  GOOGLE_CSE_KEY?: string; GOOGLE_CSE_CX?: string; // Google Programmable Search (if you have access)
  TAVILY_API_KEY?: string;                 // agent-oriented search with page content
  PERPLEXITY_API_KEY?: string;             // Perplexity Search API (raw ranked results)
  // ── News ───────────────────────────────────────────────────────────────────
  GNEWS_API_KEY?: string; NEWSAPI_KEY?: string; // optional; Google News RSS + publisher RSS work without keys
  // ── Enrichment / CRM / alerts ──────────────────────────────────────────────
  APOLLO_API_KEY?: string; LUSHA_API_KEY?: string;
  HUBSPOT_TOKEN?: string;                  // HubSpot private-app token → contact + note
  LEAD_WEBHOOK_URL?: string;               // Zapier / Make / n8n / Airo DB function
  SLACK_WEBHOOK_URL?: string;              // hot-lead alert
  // ── E-mail ─────────────────────────────────────────────────────────────────
  RESEND_API_KEY?: string; SENDGRID_API_KEY?: string; BREVO_API_KEY?: string;
  LEAD_TO?: string;                        // default sylestaldigital@sylestaldigital.com
  LEAD_FROM?: string;                      // default "Sylestal Intelligence <agent@sylestaldigital.com>"
  // ── Behaviour ──────────────────────────────────────────────────────────────
  BOOKING_URL?: string;                    // Google Calendar appointment page / Calendly
  ALLOWED_ORIGINS?: string;                // comma list, e.g. https://www.sylestaldigital.com
  DEPTH?: "standard" | "deep";             // deep = always run the cross-model critic
  MAX_TURNS_PER_SESSION?: string;          // default 15
  MAX_QUESTIONS_PER_IP_HOUR?: string;      // default 10 (spend guard)
  MAX_QUESTIONS_PER_IP_DAY?: string;       // default 25
  MAX_QUESTIONS_PER_DAY?: string;          // default 300, whole site
  ENRICH_WITH_AI?: string;                 // "true" = Claude researches each new lead's company (costs credit)
  ADMIN_TOKEN?: string;                    // protects GET /api/admin/* (document downloads, lead list)
  PUBLIC_API_URL?: string;                 // e.g. https://api.sylestaldigital.com — used for download links in e-mails
}

export type Source = { title: string; url: string; snippet?: string; date?: string; provider: string };
export type ProviderResult = { provider: string; ok: boolean; text: string; sources: Source[]; ms: number; error?: string };

// ── utilities ────────────────────────────────────────────────────────────────
export async function timedFetch(url: string, init: RequestInit = {}, timeoutMs = 45000): Promise<Response> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeoutMs);
  try { return await fetch(url, { ...init, signal: ctl.signal }); }
  finally { clearTimeout(t); }
}

async function json<T = any>(url: string, init: RequestInit, timeoutMs?: number): Promise<T> {
  const r = await timedFetch(url, init, timeoutMs);
  const body = await r.text();
  if (!r.ok) throw new Error(`${new URL(url).host} ${r.status}: ${body.slice(0, 300)}`);
  return body ? JSON.parse(body) : ({} as T);
}

async function run(provider: string, fn: () => Promise<{ text: string; sources: Source[] }>): Promise<ProviderResult> {
  const t0 = Date.now();
  try { const r = await fn(); return { provider, ok: true, ...r, ms: Date.now() - t0 }; }
  catch (e: any) { return { provider, ok: false, text: "", sources: [], ms: Date.now() - t0, error: String(e?.message || e) }; }
}

const cache = new Map<string, { exp: number; v: any }>();
export async function cached<T>(key: string, ttlMs: number, fn: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && hit.exp > Date.now()) return hit.v as T;
  const v = await fn();
  cache.set(key, { exp: Date.now() + ttlMs, v });
  if (cache.size > 500) for (const [k, e] of cache) if (e.exp < Date.now()) cache.delete(k);
  return v;
}

export function dedupeSources(list: Source[], max = 40): Source[] {
  const seen = new Set<string>(); const out: Source[] = [];
  for (const s of list) {
    if (!s?.url || !/^https?:\/\//.test(s.url)) continue;
    const k = s.url.replace(/[#?].*$/, "").replace(/\/$/, "").toLowerCase();
    if (seen.has(k)) continue; seen.add(k); out.push(s);
    if (out.length >= max) break;
  }
  return out;
}

export function extractJSON<T = any>(text: string): T | null {
  if (!text) return null;
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const candidates = [fenced?.[1], text];
  for (const c of candidates) {
    if (!c) continue;
    const s = c.indexOf("{"), e = c.lastIndexOf("}");
    if (s < 0 || e <= s) continue;
    try { return JSON.parse(c.slice(s, e + 1)); } catch { /* try next */ }
  }
  return null;
}

const INDIA_LOC = { type: "approximate", city: "Mumbai", region: "Maharashtra", country: "IN", timezone: "Asia/Kolkata" };

// ═════════════════════════════════════════════════════════════════════════════
// 1. LLM CONNECTORS
// ═════════════════════════════════════════════════════════════════════════════

// Approximate $ per million tokens (input, output) — for the usage log only.
const PRICE: Record<string, [number, number]> = { opus: [4, 20], sonnet: [2, 10], haiku: [0.1, 0.5], fable: [8, 40] };
export function logUsage(label: string, model: string, u: any, searches = 0) {
  if (!u) return;
  const k = Object.keys(PRICE).find((x) => model.includes(x)) || "opus"; const [pi, po] = PRICE[k];
  const inTok = (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) * 1.25 + (u.cache_read_input_tokens || 0) * 0.1;
  const usd = (inTok * pi + (u.output_tokens || 0) * po) / 1e6 + searches * 0.01;
  console.log(`[usage] ${label} ${model} in=${u.input_tokens || 0} out=${u.output_tokens || 0} searches=${searches} ≈ $${usd.toFixed(3)}`);
}

/** Claude (Anthropic Messages API) with optional server-side web search. */
export function claude(env: Env, o: {
  system: string; user: string | any[]; model?: string; maxTokens?: number;   // user may be Claude content blocks (text, image, document)
  webSearch?: { maxUses?: number; blockedDomains?: string[] }; label?: string; timeoutMs?: number;
  effort?: "low" | "medium" | "high"; onText?: (soFar: string) => void;     // onText → stream the reply (no web search)
}): Promise<ProviderResult> {
  if (o.onText && !o.webSearch) return claudeStream(env, o as any);
  return run(o.label || "Claude", async () => {
    const tools = o.webSearch ? [{
      type: env.ANTHROPIC_WEB_SEARCH_TOOL || "web_search_20260318", name: "web_search",
      max_uses: o.webSearch.maxUses ?? 5, user_location: INDIA_LOC,
      ...(o.webSearch.blockedDomains?.length ? { blocked_domains: o.webSearch.blockedDomains } : {}),
    }] : undefined;
    const messages: any[] = [{ role: "user", content: o.user }];
    let text = ""; const sources: Source[] = [];
    for (let hop = 0; hop < 4; hop++) {           // handles stop_reason "pause_turn" on long searches
      const r = await json<any>("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
        body: JSON.stringify({ model: o.model || env.ANTHROPIC_MODEL_MAIN || "claude-opus-5-5", max_tokens: o.maxTokens ?? 4000, system: o.system, messages, tools,
          ...(o.effort ? { output_config: { effort: o.effort } } : {}) }),
      }, o.timeoutMs ?? 120000);
      for (const b of r.content || []) {
        if (b.type === "text") {
          text += b.text;
          for (const c of b.citations || []) if (c.url) sources.push({ title: c.title || c.url, url: c.url, snippet: c.cited_text, provider: "Claude web search" });
        } else if (b.type === "web_search_tool_result" && Array.isArray(b.content)) {
          for (const w of b.content) if (w.url) sources.push({ title: w.title || w.url, url: w.url, date: w.page_age, provider: "Claude web search" });
        }
      }
      logUsage(o.label || "Claude", o.model || env.ANTHROPIC_MODEL_MAIN || "claude-opus-5-5", r.usage, r.usage?.server_tool_use?.web_search_requests || 0);
      if (r.stop_reason !== "pause_turn") break;
      messages.push({ role: "assistant", content: r.content });
    }
    return { text: text.trim(), sources: dedupeSources(sources) };
  });
}

/** Streaming Claude call: reports the text so far as it is written, returns the full text at the end. */
function claudeStream(env: Env, o: { system: string; user: string | any[]; model?: string; maxTokens?: number; label?: string; timeoutMs?: number;
  effort?: string; onText: (soFar: string) => void }): Promise<ProviderResult> {
  return run(o.label || "Claude", async () => {
    const r = await timedFetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": env.ANTHROPIC_API_KEY || "", "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: o.model || env.ANTHROPIC_MODEL_MAIN || "claude-opus-5-5", max_tokens: o.maxTokens ?? 4000, system: o.system,
        messages: [{ role: "user", content: o.user }], stream: true, ...(o.effort ? { output_config: { effort: o.effort } } : {}) }),
    }, o.timeoutMs ?? 180000);
    if (!r.ok || !r.body) throw new Error(`api.anthropic.com ${r.status}: ${(await r.text()).slice(0, 300)}`);
    const reader = r.body.getReader(), dec = new TextDecoder();
    let buf = "", text = "", last = 0; const usage: any = {};
    for (;;) {
      const { done, value } = await reader.read(); if (done) break;
      buf += dec.decode(value, { stream: true }); let i;
      while ((i = buf.indexOf("\n\n")) >= 0) {
        const chunk = buf.slice(0, i); buf = buf.slice(i + 2);
        const data = chunk.split("\n").find((l) => l.startsWith("data: "))?.slice(6);
        if (!data) continue;
        let ev: any; try { ev = JSON.parse(data); } catch { continue; }
        if (ev.type === "message_start") Object.assign(usage, ev.message?.usage || {});
        if (ev.type === "message_delta" && ev.usage) Object.assign(usage, ev.usage);
        if (ev.type === "content_block_delta" && ev.delta?.type === "text_delta") {
          text += ev.delta.text;
          if (Date.now() - last > 250) { last = Date.now(); try { o.onText(text); } catch { /* ignore */ } }
        } else if (ev.type === "error") throw new Error(`api.anthropic.com stream: ${JSON.stringify(ev.error).slice(0, 300)}`);
      }
    }
    logUsage(o.label || "Claude", o.model || env.ANTHROPIC_MODEL_MAIN || "claude-opus-5-5", usage);
    return { text: text.trim(), sources: [] };
  });
}

/** ChatGPT models (OpenAI Responses API) with optional built-in web search. */
export function openai(env: Env, o: { instructions: string; input: string; webSearch?: boolean; label?: string; timeoutMs?: number }): Promise<ProviderResult> {
  return run(o.label || "ChatGPT", async () => {
    if (!env.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY not set");
    const r = await json<any>("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        model: env.OPENAI_MODEL || "gpt-6.3-astra", instructions: o.instructions, input: o.input,
        ...(o.webSearch ? { tools: [{ type: "web_search", user_location: { type: "approximate", country: "IN", city: "Mumbai" } }] } : {}),
      }),
    }, o.timeoutMs ?? 120000);
    let text = typeof r.output_text === "string" ? r.output_text : "";
    const sources: Source[] = [];
    for (const item of r.output || []) {
      if (item.type !== "message") continue;
      for (const c of item.content || []) {
        if (c.type === "output_text") {
          if (!r.output_text) text += c.text;
          for (const a of c.annotations || []) if (a.type === "url_citation" && a.url) sources.push({ title: a.title || a.url, url: a.url, provider: "ChatGPT web search" });
        }
      }
    }
    return { text: text.trim(), sources: dedupeSources(sources) };
  });
}

/** Any OpenAI-compatible chat API: Google Gemini, xAI Grok, Mistral, DeepSeek, Sarvam, Perplexity Agent API, Azure OpenAI… */
export function extraLLMs(env: Env, system: string, user: string): Promise<ProviderResult>[] {
  let list: { label: string; baseUrl: string; model: string; key: string }[] = [];
  try { list = env.EXTRA_LLMS ? JSON.parse(env.EXTRA_LLMS) : []; } catch { list = []; }
  return list.map((p) => run(p.label, async () => {
    const r = await json<any>(`${p.baseUrl.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${p.key}`, "content-type": "application/json" },
      body: JSON.stringify({ model: p.model, messages: [{ role: "system", content: system }, { role: "user", content: user }] }),
    }, 90000);
    const text = r.choices?.[0]?.message?.content || "";
    const sources: Source[] = [];
    for (const u of r.citations || []) if (typeof u === "string") sources.push({ title: u, url: u, provider: p.label });
    for (const s of r.search_results || []) if (s.url) sources.push({ title: s.title || s.url, url: s.url, date: s.date, provider: p.label });
    return { text, sources: dedupeSources(sources) };
  }));
}

// ═════════════════════════════════════════════════════════════════════════════
// 2. SEARCH CONNECTORS (Google, Tavily, Perplexity)
// ═════════════════════════════════════════════════════════════════════════════

function asText(srcs: Source[]) { return srcs.map((s, i) => `[${i + 1}] ${s.title}${s.date ? ` (${s.date})` : ""}\n${s.url}\n${s.snippet || ""}`).join("\n\n"); }

export function serper(env: Env, q: string) {
  return run("Google (Serper)", async () => {
    const r = await cached(`serper:${q}`, 30 * 60e3, () => json<any>("https://google.serper.dev/search", {
      method: "POST", headers: { "X-API-KEY": env.SERPER_API_KEY!, "content-type": "application/json" },
      body: JSON.stringify({ q, gl: "in", hl: "en", num: 8 }),
    }, 20000));
    const sources: Source[] = (r.organic || []).map((o: any) => ({ title: o.title, url: o.link, snippet: o.snippet, date: o.date, provider: "Google" }));
    return { text: asText(sources), sources };
  });
}

/** Full Google result page via Serper (answer box, knowledge graph, "People also ask", organic) — cached 6 h. */
export function serperFull(env: Env, q: string): Promise<any> {
  if (!env.SERPER_API_KEY) return Promise.resolve(null);
  return cached(`serperfull:${q.toLowerCase()}`, 6 * 3600e3, () => json<any>("https://google.serper.dev/search", {
    method: "POST", headers: { "X-API-KEY": env.SERPER_API_KEY!, "content-type": "application/json" },
    body: JSON.stringify({ q, gl: "in", hl: "en", num: 8 }),
  }, 8000)).catch(() => null);
}

export function googleCSE(env: Env, q: string) {
  return run("Google Programmable Search", async () => {
    const u = `https://www.googleapis.com/customsearch/v1?key=${env.GOOGLE_CSE_KEY}&cx=${env.GOOGLE_CSE_CX}&gl=in&num=8&q=${encodeURIComponent(q)}`;
    const r = await cached(`cse:${q}`, 30 * 60e3, () => json<any>(u, {}, 20000));
    const sources: Source[] = (r.items || []).map((o: any) => ({ title: o.title, url: o.link, snippet: o.snippet, provider: "Google" }));
    return { text: asText(sources), sources };
  });
}

export function tavily(env: Env, q: string) {
  return run("Tavily", async () => {
    const r = await cached(`tavily:${q}`, 30 * 60e3, () => json<any>("https://api.tavily.com/search", {
      method: "POST", headers: { Authorization: `Bearer ${env.TAVILY_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ query: q, search_depth: "advanced", max_results: 6, country: "india" }),
    }, 30000));
    const sources: Source[] = (r.results || []).map((o: any) => ({ title: o.title, url: o.url, snippet: String(o.content || "").slice(0, 700), date: o.published_date, provider: "Tavily" }));
    return { text: asText(sources), sources };
  });
}

export function perplexitySearch(env: Env, q: string) {
  return run("Perplexity Search", async () => {
    const r = await cached(`pplx:${q}`, 30 * 60e3, () => json<any>("https://api.perplexity.ai/search", {
      method: "POST", headers: { Authorization: `Bearer ${env.PERPLEXITY_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ query: q, max_results: 8, country: "IN" }),
    }, 30000));
    const sources: Source[] = (r.results || []).map((o: any) => ({ title: o.title, url: o.url, snippet: o.snippet, date: o.date, provider: "Perplexity" }));
    return { text: asText(sources), sources };
  });
}

/** Runs every configured search connector for each query. */
export function webSearchAll(env: Env, queries: string[]): Promise<ProviderResult>[] {
  const out: Promise<ProviderResult>[] = [];
  for (const q of queries.slice(0, 4)) {
    if (env.SERPER_API_KEY) out.push(serper(env, q));
    else if (env.GOOGLE_CSE_KEY && env.GOOGLE_CSE_CX) out.push(googleCSE(env, q));
    if (env.TAVILY_API_KEY) out.push(tavily(env, q));
    if (env.PERPLEXITY_API_KEY) out.push(perplexitySearch(env, q));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════════════
// 3. NEWS CONNECTORS (no key needed for RSS; GNews/NewsAPI optional)
// ═════════════════════════════════════════════════════════════════════════════

export type NewsItem = { title: string; url: string; source: string; date?: string; summary?: string; cat?: string };

function decode(s: string) {
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).trim();
}
export function parseRSS(xml: string, fallbackSource: string): NewsItem[] {
  const items: NewsItem[] = [];
  for (const m of xml.matchAll(/<(item|entry)[\s>][\s\S]*?<\/\1>/g)) {
    const b = m[0];
    const tag = (t: string) => { const x = b.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)<\\/${t}>`)); return x ? decode(x[1]) : ""; };
    let link = tag("link"); if (!link) { const h = b.match(/<link[^>]*href="([^"]+)"/); link = h?.[1] || ""; }
    const src = tag("source") || fallbackSource;
    let title = tag("title"); if (src && title.endsWith(` - ${src}`)) title = title.slice(0, -(src.length + 3));
    if (title && link) items.push({ title, url: link, source: src, date: tag("pubDate") || tag("updated") || tag("published"), summary: tag("description").slice(0, 280) });
  }
  return items;
}

export async function rss(url: string, name: string): Promise<NewsItem[]> {
  return cached(`rss:${url}`, 10 * 60e3, async () => {
    const r = await timedFetch(url, { headers: { "user-agent": "SylestalIntelligence/1.0 (+https://www.sylestaldigital.com)" } }, 15000);
    if (!r.ok) throw new Error(`${name} ${r.status}`);
    return parseRSS(await r.text(), name);
  });
}

export const googleNews = (q: string, region: "india" | "global" = "india") =>
  rss(region === "india"
    ? `https://news.google.com/rss/search?q=${encodeURIComponent(q + " when:30d")}&hl=en-IN&gl=IN&ceid=IN:en`
    : `https://news.google.com/rss/search?q=${encodeURIComponent(q + " when:30d")}&hl=en-US&gl=US&ceid=US:en`, "Google News");

/** Sylestal's own curated news feed (www.sylestaldigital.com/news), matched to the query words. */
export async function sylestalNews(queries: string[]): Promise<NewsItem[]> {
  const all = await cached("sylestal-news", 30 * 60e3, async () => {
    const r = await json<any>("https://www.sylestaldigital.com/api/news", { headers: { "user-agent": "SylestalIntelligence/1.0" } }, 12000);
    return (r.items || []).map((a: any) => ({ title: a.title, url: a.sourceUrl || "https://www.sylestaldigital.com/news",
      source: `Sylestal News · ${a.source || a.category || ""}`.trim(), date: a.publishedAt,
      summary: a.summary, _k: `${a.title} ${a.summary} ${a.category} ${(a.tags || []).join(" ")}`.toLowerCase() }));
  });
  const words = queries.join(" ").toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3);
  return all.map((n: any) => ({ n, hits: words.filter((w) => n._k.includes(w)).length }))
    .filter((x: any) => x.hits > 0).sort((a: any, b: any) => b.hits - a.hits).slice(0, 5)
    .map(({ n }: any) => { const { _k, ...rest } = n; return rest; });
}

export function newsSearch(env: Env, queries: string[]): Promise<ProviderResult> {
  return run("Live news", async () => {
    const jobs: Promise<NewsItem[]>[] = queries.slice(0, 3).map((q) => googleNews(q).catch(() => []));
    jobs.unshift(sylestalNews(queries).catch(() => []));
    if (env.GNEWS_API_KEY) for (const q of queries.slice(0, 2)) jobs.push(
      json<any>(`https://gnews.io/api/v4/search?q=${encodeURIComponent(q)}&lang=en&country=in&max=8&apikey=${env.GNEWS_API_KEY}`, {}, 15000)
        .then((r) => (r.articles || []).map((a: any) => ({ title: a.title, url: a.url, source: a.source?.name || "GNews", date: a.publishedAt, summary: a.description })))
        .catch(() => []));
    if (env.NEWSAPI_KEY) for (const q of queries.slice(0, 1)) jobs.push(
      json<any>(`https://newsapi.org/v2/everything?q=${encodeURIComponent(q)}&sortBy=publishedAt&pageSize=8&language=en`, { headers: { "X-Api-Key": env.NEWSAPI_KEY } }, 15000)
        .then((r) => (r.articles || []).map((a: any) => ({ title: a.title, url: a.url, source: a.source?.name || "NewsAPI", date: a.publishedAt, summary: a.description })))
        .catch(() => []));
    const items = (await Promise.all(jobs)).flat();
    const sources = dedupeSources(items.map((n) => ({ title: `${n.title} — ${n.source}`, url: n.url, date: n.date, snippet: n.summary, provider: "News" })), 15);
    return { text: asText(sources), sources };
  });
}

// ═════════════════════════════════════════════════════════════════════════════
// 4. SITE KNOWLEDGE — reads sylestaldigital.com pages live (cached 6 h)
// ═════════════════════════════════════════════════════════════════════════════
export async function sitePageText(url: string): Promise<string> {
  return cached(`site:${url}`, 6 * 3600e3, async () => {
    try {
      const r = await timedFetch(url, { headers: { "user-agent": "SylestalIntelligence/1.0" } }, 12000);
      const html = await r.text();
      return html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim().slice(0, 6000);
    } catch { return ""; }
  });
}

// ═════════════════════════════════════════════════════════════════════════════
// 5. COMPANY ENRICHMENT (Apollo / Lusha) — firmographics for the lead e-mail
// ═════════════════════════════════════════════════════════════════════════════
export async function enrichOrg(env: Env, domain: string): Promise<Record<string, any> | null> {
  if (!domain) return null;
  try {
    if (env.APOLLO_API_KEY) {
      const r = await json<any>(`https://api.apollo.io/api/v1/organizations/enrich?domain=${encodeURIComponent(domain)}`,
        { headers: { "x-api-key": env.APOLLO_API_KEY, "cache-control": "no-cache" } }, 15000);
      const o = r.organization; if (o) return {
        provider: "Apollo", name: o.name, website: o.website_url, industry: o.industry, employees: o.estimated_num_employees,
        revenue: o.annual_revenue_printed, hq: [o.city, o.state, o.country].filter(Boolean).join(", "), linkedin: o.linkedin_url,
        technologies: (o.technology_names || []).slice(0, 25), description: o.short_description,
      };
    }
    if (env.LUSHA_API_KEY) {
      const r = await json<any>(`https://api.lusha.com/v2/company?domain=${encodeURIComponent(domain)}`, { headers: { api_key: env.LUSHA_API_KEY } }, 15000);
      const o = r.data || r; if (o?.name) return {
        provider: "Lusha", name: o.name, website: o.website || o.domain, industry: o.mainIndustry || o.industry,
        employees: o.employees || o.companySize, revenue: o.revenueRange, hq: o.location?.rawLocation || o.location?.country, description: o.description,
      };
    }
  } catch { /* fall through to LLM web research */ }
  return null;
}

// ═════════════════════════════════════════════════════════════════════════════
// 6. DELIVERY — e-mail, CRM, webhook, Slack
// ═════════════════════════════════════════════════════════════════════════════
export async function sendEmail(env: Env, m: { to: string[]; subject: string; html: string; replyTo?: string }): Promise<string> {
  const from = env.LEAD_FROM || "Sylestal Intelligence <agent@sylestaldigital.com>";
  if (env.RESEND_API_KEY) {
    await json("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to: m.to, subject: m.subject, html: m.html, ...(m.replyTo ? { reply_to: m.replyTo } : {}) }) });
    return "resend";
  }
  const [, fromName = "Sylestal Intelligence", fromEmail = "agent@sylestaldigital.com"] = from.match(/^(.*?)\s*<(.+)>$/) || [];
  if (env.SENDGRID_API_KEY) {
    await json("https://api.sendgrid.com/v3/mail/send", { method: "POST", headers: { Authorization: `Bearer ${env.SENDGRID_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ personalizations: [{ to: m.to.map((email) => ({ email })) }], from: { email: fromEmail, name: fromName },
        ...(m.replyTo ? { reply_to: { email: m.replyTo } } : {}), subject: m.subject, content: [{ type: "text/html", value: m.html }] }) });
    return "sendgrid";
  }
  if (env.BREVO_API_KEY) {
    await json("https://api.brevo.com/v3/smtp/email", { method: "POST", headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({ sender: { email: fromEmail, name: fromName }, to: m.to.map((email) => ({ email })), subject: m.subject, htmlContent: m.html,
        ...(m.replyTo ? { replyTo: { email: m.replyTo } } : {}) }) });
    return "brevo";
  }
  throw new Error("No e-mail provider configured (RESEND_API_KEY / SENDGRID_API_KEY / BREVO_API_KEY)");
}

export async function pushToHubSpot(env: Env, lead: { email: string; name: string; phone: string; org: string }, note: string) {
  if (!env.HUBSPOT_TOKEN) return;
  const h = { Authorization: `Bearer ${env.HUBSPOT_TOKEN}`, "content-type": "application/json" };
  const [firstname, ...rest] = lead.name.split(" ");
  let id: string | undefined;
  try {
    const c = await json<any>("https://api.hubapi.com/crm/v3/objects/contacts", { method: "POST", headers: h,
      body: JSON.stringify({ properties: { email: lead.email, firstname, lastname: rest.join(" "), phone: lead.phone, company: lead.org, hs_lead_status: "NEW" } }) });
    id = c.id;
  } catch (e: any) { const m = String(e.message).match(/Existing ID: (\d+)/); id = m?.[1]; }
  if (!id) return;
  await json("https://api.hubapi.com/crm/v3/objects/notes", { method: "POST", headers: h, body: JSON.stringify({
    properties: { hs_timestamp: new Date().toISOString(), hs_note_body: note.slice(0, 60000) },
    associations: [{ to: { id }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 202 }] }] }) }).catch(() => {});
}

export async function postWebhook(url: string | undefined, body: unknown) {
  if (!url) return;
  await timedFetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }, 10000).catch(() => {});
}
