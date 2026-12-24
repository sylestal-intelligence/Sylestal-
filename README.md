# Sylestal Intelligence — agentic homepage for www.sylestaldigital.com

An AI research advisor that replaces the static homepage. Visitors ask about data centres in India, IaaS/cloud, GPU-as-a-Service, IT security, DPDP, database migration or e-waste, and can attach RFPs, quotes, audit reports, spreadsheets, decks, diagrams or photos. Agents research live across Claude, ChatGPT, Google, news and vendor sites; ask consultative questions; give a reasoned, cited analysis tailored to the visitor's role; improve the answer on 👎; and e-mail every lead (with company profile, questions, files and next step) to sylestaldigital@sylestaldigital.com.

## What's in the package

| Path | What it is |
|---|---|
| `frontend/index.html` | The complete homepage. Runs in **preview mode** with sample answers until connected to the API. No script dependencies |
| `backend/agent.ts` | Multi-agent orchestrator + HTTP API (lead, agent SSE stream, feedback, persona, report, session end, news, admin) |
| `backend/providers.ts` | Every integration: Claude, ChatGPT, other LLMs, Google/Tavily/Perplexity search, news, Apollo/Lusha, HubSpot, e-mail, webhooks |
| `backend/kb/*.md` | **Knowledge library**: LeigoSapien Discovery+, DPDP/RBI playbook for banks, OverDrive datasheet, secure data destruction. Agents retrieve and cite the relevant sections. Edit the Markdown, then `npm run kb` |
| `backend/kb.ts` | Library retrieval (relevance-ranked sections per question) |
| `backend/knowledge.ts` | Approved Sylestal content, solution pages, discovery question banks, evaluation criteria, roles, internal owners. **Edit this when the site changes** |
| `backend/server.ts` | Node adapter for Render / Railway / VPS / local testing |
| `docs/INTEGRATIONS.md` | Which APIs to sign up for, what each does, required vs optional |
| `docs/schema.sql` | Database tables: sessions, turns, feedback, documents, plus a `lead_board` view |
| `airo/AIRO_BUILD_PROMPT.md` | Step-by-step prompts to build it in GoDaddy Airo AI Builder |
| `.env.example` | Every secret/setting |

## Try it now
Open `frontend/index.html` in a browser → click **Data Centre India** → fill the form → answer the questions → 👎 → re-analysis. Attach any PDF/Word/Excel/PowerPoint/image to see the file flow. All sample content is labelled as preview.

## Run it live locally
```bash
npm install
cp .env.example .env        # add at least ANTHROPIC_API_KEY and RESEND_API_KEY
npm run dev                 # http://localhost:8787 serves the page + API together
curl localhost:8787/api/health
```

## Deploy
**Option A — inside Airo AI Builder:** follow `airo/AIRO_BUILD_PROMPT.md`.
**Option B — API on Render, page on Airo:** create a Render *Web Service* from this folder; build `npm install`, start `npm start`; add the `.env` values in Render → Environment; set a custom domain such as `api.sylestaldigital.com` (CNAME in GoDaddy DNS). On the Airo homepage add `<script>window.SYLESTAL_API_BASE="https://api.sylestaldigital.com";</script>` before the page script.
Cloudflare Workers / Deno / Bun can also run `backend/agent.ts` directly (default export `fetch`).

**Production storage:** the built-in store is in-memory (lost on restart). Implement `Store` against `docs/schema.sql` and call `setStore()` at start-up.

## Updating the knowledge library
Add or edit a Markdown file in `backend/kb/` (front matter: `id`, `title`, `solutions`, `note`), then run `npm run kb` (it also runs automatically on `npm run dev` / `npm start`). Keep internal material out: contracts, partner commercial terms, internal pricing, roadmaps and other customers' names.

## Before go-live checklist
- [ ] Web search switched on in the Anthropic Console; spend limits set in every AI console
- [ ] `sylestaldigital.com` verified with the e-mail provider (SPF/DKIM records in GoDaddy DNS)
- [ ] Persistent `Store` connected (sessions, turns, feedback, documents)
- [ ] `ADMIN_TOKEN` and `PUBLIC_API_URL` set; test a download link from a lead e-mail
- [ ] Cloudflare Turnstile on the lead form
- [ ] Privacy Policy updated: AI/e-mail/search/enrichment providers as processors, uploaded-file storage, retention period
- [ ] `BOOKING_URL` set
- [ ] Review `backend/knowledge.ts` (approved claims, owners, contact numbers)

## Tested
Headless browser: full preview journey, file uploads in all formats (payload inspected), mobile layout. Backend with every external API stubbed: validation, lead capture, parallel research incl. Claude `pause_turn`, discovery → analysis, 👎 → critic → revised answer, lead/hot/transcript e-mails with company enrichment and "whom to connect", document analysis → storage → signed download (tampered/unsigned rejected), admin leads list, follow-ups that reuse file context, live news parsing. Not yet tested against the real provider APIs: add keys and run `/api/health` plus the Airo checklist.
