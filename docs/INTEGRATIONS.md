# Sylestal Intelligence — LLM & API Integration Guide

What has to be connected to run the agentic homepage on www.sylestaldigital.com, what each integration does, and which keys to put in Airo's **Secrets** (or your `.env`).

---

## 1. Architecture at a glance

```
                         www.sylestaldigital.com  (Airo AI Builder front-end)
                                         │  HTTPS (SSE stream)
                                         ▼
┌──────────────────────────── Sylestal Intelligence API (backend/) ─────────────────────────────┐
│                                                                                               │
│  ⓪ DOCUMENT & IMAGE ANALYST ── Claude Opus (vision + PDF) ─► facts · tables · requirements ·   │
│     risks per file ─► saved to `documents` table (original + extracted text + digest)          │
│                                                                                               │
│  ① PROFILER AGENT ── Claude Haiku ─► intent · persona (CIO/CFO/CISO/DPO/student…) · stage    │
│                                       missing context · research plan                          │
│                                                                                               │
│  ② RESEARCH SWARM (all in parallel)                                                           │
│     ├─ Claude Sonnet + Anthropic web search ──────────┐                                       │
│     ├─ ChatGPT (OpenAI Responses API) + web_search ───┤                                       │
│     ├─ Extra models (Gemini / xAI / Mistral / Sarvam…)┤──► numbered, de-duplicated sources    │
│     ├─ Google (Serper or Programmable Search) ────────┤                                       │
│     ├─ Tavily · Perplexity Search API ────────────────┤                                       │
│     ├─ Live news: Google News RSS, ETCIO/ETCISO,      │                                       │
│     │  MediaNama, Hacker News, BleepingComputer… ─────┤                                       │
│     ├─ Sylestal knowledge library (LeigoSapien, DPDP   │
│     │  playbook, OverDrive, data destruction) ─────────┤
│     └─ sylestaldigital.com pages + approved KB ───────┘                                       │
│                                                                                               │
│  ③ ANALYST AGENT ── Claude Opus ─► smart discovery questions  OR  full cited analysis          │
│  ④ CRITIC AGENT  ── ChatGPT ─────► fact / gap / bias review ─► Analyst revises (deep, or 👎)  │
│  ⑤ LEAD AGENT ─► Apollo/Lusha + web research on the company ─► BANT score ─► owner routing   │
│                  ─► e-mail to sylestaldigital@sylestaldigital.com · HubSpot · Slack · webhook │
└───────────────────────────────────────────────────────────────────────────────────────────────┘
```

Why multi-model: two independent researchers (Claude + ChatGPT) find more sources and disagree in useful ways; a *different* model critiquing the draft catches errors the author model misses. This is what makes answers "researched", not just "generated".

---

## 2. Integrations — what's required

| # | Integration | What it does in the platform | Status | Secret / env var | Get it from |
|---|---|---|---|---|---|
| 1 | **Anthropic Claude API** | Profiler (Haiku), web research (Sonnet + web search tool), Analyst (Opus), company research | **Required** | `ANTHROPIC_API_KEY` · optional `ANTHROPIC_MODEL_MAIN/FAST/RESEARCH`, `ANTHROPIC_WEB_SEARCH_TOOL` | console.anthropic.com → API keys. **An admin must switch on web search in the Console.** |
| 2 | **OpenAI API (ChatGPT models)** | Second independent web researcher + the Critic agent | Strongly recommended | `OPENAI_API_KEY`, `OPENAI_MODEL` | platform.openai.com → API keys. Uses the Responses API with `{ "type": "web_search" }` |
| 3 | **Other LLMs / agents** (any OpenAI-compatible API) | Extra "expert opinion" in the research swarm | Optional | `EXTRA_LLMS` (JSON list) | Google Gemini (OpenAI-compatible endpoint), xAI Grok, Mistral, DeepSeek, Sarvam AI (Indian), Azure OpenAI, Perplexity Agent API |
| 4 | **Google search results** | Fresh Google rankings for vendor sites, reviews, specs | Recommended | `SERPER_API_KEY` *or* `GOOGLE_CSE_KEY` + `GOOGLE_CSE_CX` | serper.dev, or Google Programmable Search Engine (if your project has access) |
| 5 | **Tavily** | Agent-oriented search that returns page content, not just links | Optional | `TAVILY_API_KEY` | tavily.com |
| 6 | **Perplexity Search API** | Ranked web results with dates; priced per request | Optional | `PERPLEXITY_API_KEY` | perplexity.ai → API. Use the **Search API**; the old Sonar chat models are being retired in favour of the Agent API |
| 7 | **News** | Homepage news strip + "last 30 days" context in every answer | Works with no key | `GNEWS_API_KEY`, `NEWSAPI_KEY` (optional) | Google News RSS + publisher RSS are built in; GNews/NewsAPI add volume |
| 8 | **Company enrichment** | Industry, size, HQ, revenue, tech stack for the lead e-mail | Recommended | `APOLLO_API_KEY` or `LUSHA_API_KEY` | Apollo → Settings → API; Lusha → API. (Your Claude connectors to these don't give the website a key. The website needs its own.) |
| 9 | **E-mail delivery** | Lead e-mails, hot-lead alerts, session transcripts, "e-mail me this" to visitors | **Required** for leads | `RESEND_API_KEY` *or* `SENDGRID_API_KEY` *or* `BREVO_API_KEY`; `LEAD_TO`, `LEAD_FROM` | Verify `sylestaldigital.com` with the provider, then add its SPF/DKIM DNS records in **GoDaddy DNS** |
| 10 | **CRM** | Creates the contact + a note with the questions asked | Optional | `HUBSPOT_TOKEN` | HubSpot → Settings → Integrations → Private apps (scopes: contacts write, notes write) |
| 11 | **Automation webhook** | Send every lead/feedback event anywhere (Google Sheets, Zoho, Salesforce, WhatsApp, Airo DB) | Optional | `LEAD_WEBHOOK_URL` | Zapier / Make / n8n "catch hook" URL |
| 12 | **Slack** | 🔥 hot-lead alert (score ≥ 70) | Optional | `SLACK_WEBHOOK_URL` | Slack → Incoming Webhooks |
| 13 | **Meeting booking** | "Book a 30-min consultation" in the side panel and answers | Recommended | `BOOKING_URL` | Google Calendar appointment schedule, or Calendly |
| 14 | **WhatsApp** | Click-to-chat handoff to a human | Built in | — | Uses wa.me/919967303104. Upgrade later to WhatsApp Business API for automated follow-ups |
| 15 | **Bot protection** | Stops scripted abuse of the lead form and your API budget | Recommended before launch | (add Turnstile site/secret) | Cloudflare Turnstile (free). Rate limits and a honeypot are already built in |
| 16 | **Storage** | Sessions, turns, feedback, leads **and uploaded files** | **Required** in production | `setStore()` adapter | Airo **Database** (tables in `docs/schema.sql`, incl. `documents`), or any Postgres. In-memory store is for testing only |
| 17 | **Object storage** (optional) | Keeps large uploaded files out of the database | Optional, at scale | (your bucket keys) | Cloudflare R2, AWS S3 or Google Cloud Storage; store the key in `documents.storage_url` |
| 18 | **Admin access** | Signed download links in lead e-mails; `/api/admin/leads` list | Recommended | `ADMIN_TOKEN`, `PUBLIC_API_URL` | Generate a long random string; set the public URL of your API |

**Minimum to go live:** #1 Claude, #9 e-mail, #16 storage. **Recommended launch set:** add #2 OpenAI, #4 Google search, #8 enrichment, #13 booking, #15 Turnstile.

### About "Muse" and other models
Any model that exposes an OpenAI-compatible `/chat/completions` endpoint plugs in through `EXTRA_LLMS` with no code change:

```json
[
  {"label":"Gemini","baseUrl":"https://generativelanguage.googleapis.com/v1beta/openai","model":"<current Gemini model>","key":"<GEMINI_KEY>"},
  {"label":"Sarvam","baseUrl":"https://api.sarvam.ai/v1","model":"<model>","key":"<KEY>"}
]
```
I couldn't confirm a public developer API for Meta's Muse models. If one becomes available with an OpenAI-compatible endpoint, add it the same way.

---

## 3. The agents

| Agent | Default model | Job | When it runs |
|---|---|---|---|
| Profiler | `claude-haiku-5-5` | Classifies solution area and request type, infers the visitor's role from vocabulary + org + e-mail domain, tracks buying stage, lists missing context, writes 3–4 search queries | Every message |
| Research swarm | `claude-sonnet-5-5` + ChatGPT + extras + search/news APIs | Gathers facts, figures, locations, certifications, news and **sourced** reviews, in parallel | Every message |
| Analyst | `claude-opus-5-5` | Decides: ask smart questions (discovery), full analysis, Sylestal offering, or explainer. Writes the cited answer, follow-up question chips, lead score | Every message |
| Critic | ChatGPT (falls back to Claude) | Independent review for factual errors, missing providers, outdated info, bias toward Sylestal | `DEPTH=deep`, and always after 👎 |
| Document & image analyst | `claude-opus-5-5` (vision + native PDF) | Reads every attached file: text, tables, figures, photos, diagrams, screenshots; extracts facts, requirements, risks; result is stored and reused in every later answer | When files are attached |
| Lead agent | Claude Sonnet + Apollo/Lusha | Company research, BANT scoring, owner routing, e-mails, CRM, alerts | After first answer, on score ≥ 70, on page exit |

Roles detected: Student/Researcher, CEO/Founder, CFO, CIO, CTO/Architect, CISO, DPO/Legal, IT Manager, Procurement, Other. Each changes depth and tone (CFO gets TCO tables; procurement gets evaluation matrices and tender clauses; students get explainers and are kept out of the sales pipeline). Visitors can correct the detected role from the side panel.

### Document & image analysis

| Visitors can attach | How it's read |
|---|---|
| PDF (≤ 20 MB) | Sent natively to Claude, which reads text, tables and page images |
| Images: PNG, JPG, WEBP, GIF (≤ 5 MB, auto-resized) | Claude vision: rack photos, network diagrams, screenshots, labels, handwritten notes |
| Word .docx, Excel .xlsx (every sheet), PowerPoint .pptx (slides + speaker notes) | Text extracted **in the visitor's browser** (no extra service needed); original file kept for storage |
| CSV, TXT, MD, JSON, XML, logs | Read as text |
| Old .doc/.xls/.ppt | Visitor is asked to save as the newer format or PDF |

Up to 5 files per question, 30 MB in total; drag-and-drop, paste-from-clipboard and an Attach button are all supported. Each file is stored in `documents` with its SHA-256, the extracted text and the AI digest; the lead e-mail lists every file with a 30-day signed download link.

---

## 4. Patterns adopted from leading agentic website platforms

Benchmarked against AI-SDR / agentic-website products such as Qualified Piper, Salesforce Agentforce on salesforce.com, Landbot and Docket:

| Pattern | How Sylestal Intelligence does it |
|---|---|
| Profile every visitor and their buying stage | Profiler agent: role, stage, context captured live in the side panel |
| Intent → qualification → routing as separate agents | Profiler → Analyst → Lead agent with owner routing per solution |
| Qualification framework built into the conversation | BANT signals extracted from answers; score drives hot-lead alerts |
| Don't push low-intent visitors for contact | Students capped at score 15, tagged `[Student]` in the e-mail |
| Answers grounded in approved company content | `backend/knowledge.ts` is the approved knowledge base; site pages re-read every 6 h |
| Book meetings inside the conversation | Booking, WhatsApp and call buttons beside every answer |
| Continuity beyond the website | "E-mail me this" sends the analysis to the visitor; transcript goes to sales |
| **Beyond them:** multi-model research + cross-model critique, cited sources, consultative discovery questions, 👎 → full re-analysis | Built in |

---

## 5. Cost control

Each visitor question triggers roughly: 1 fast-model call, 1–2 research calls with web search, 1 large-model analysis, plus search/news API calls. Deep mode and 👎 add a critic call and a revision.

- Prices change often. Check the current pricing pages for Anthropic, OpenAI and your search providers before launch, and set **monthly spend limits** in each console.
- Built-in guards: 25 questions per session, 40 per IP per hour, 6 re-analyses per hour, 30-minute search cache, 10-minute news cache.
- Cheapest good set-up: `DEPTH=standard`, Haiku for profiling, Sonnet for analysis (`ANTHROPIC_MODEL_MAIN=claude-sonnet-5-5`), ChatGPT only as critic after 👎.

---

## 6. DPDP Act hygiene (you sell DPDP compliance, so the page must model it)

- Notice + explicit consent checkbox on the lead form, with withdrawal route (built in).
- Uploaded files: the notice tells visitors files are analysed by AI providers and stored with their enquiry; files are deleted with the session (`on delete cascade`). Download links are signed and expire in 30 days.
- Purpose limitation: contact details are used for follow-up only. **Names, e-mails and phone numbers are never sent to LLM providers**; only organisation name and e-mail domain are.
- List Anthropic, OpenAI, your e-mail provider, search APIs, Apollo/Lusha and HubSpot as processors in your Privacy Policy, and note cross-border processing.
- Set a retention period (e.g. delete sessions after 12 months) with a scheduled job on the `sessions` table.
- Honour access/correction/erasure requests sent to sylestaldigital@sylestaldigital.com.

This is a checklist, not legal advice.
