# Building Sylestal Intelligence in GoDaddy Airo AI Builder

sylestaldigital.com is built with **Airo AI Builder**, which gives each app a chat agent, a **Code** editor, a **Database** and a **Secrets** store. That is everything this platform needs. Two ways to ship it:

| | Option A — all inside Airo (recommended) | Option B — Airo front-end + API on Render |
|---|---|---|
| Front-end | Airo homepage | Airo homepage |
| Agent API | Airo server routes (ported from `backend/`) | `backend/server.ts` on Render (you already use Render for the DPDP self-check) |
| Keys | Airo → Settings → Secrets | Render → Environment |
| Data | Airo → Database | Render Postgres or Airo DB via webhook |
| Effort | More Airo credits; one place to manage | Fastest and most predictable; Airo only hosts the page |

**If Airo's server runtime can't stream (SSE) or call external APIs reliably, use Option B.** Paste the prompts below in order, and check the preview after each phase. Upload the files from this package to Airo with **Menu → upload** so its agent can read them.

---

## Phase 0 — Secrets (do this first, by hand)
Airo → Settings → **Secrets**. Add at minimum:
```
ANTHROPIC_API_KEY, OPENAI_API_KEY, SERPER_API_KEY, RESEND_API_KEY,
LEAD_TO=sylestaldigital@sylestaldigital.com, LEAD_FROM=Sylestal Intelligence <agent@sylestaldigital.com>,
BOOKING_URL=<your Google Calendar appointment link>, ALLOWED_ORIGINS=https://www.sylestaldigital.com
```
Also: ADMIN_TOKEN (long random string), PUBLIC_API_URL (your API address, for file download links).
Optional: APOLLO_API_KEY, LUSHA_API_KEY, HUBSPOT_TOKEN, SLACK_WEBHOOK_URL, LEAD_WEBHOOK_URL, TAVILY_API_KEY, PERPLEXITY_API_KEY, GNEWS_API_KEY, EXTRA_LLMS, DEPTH. Never paste keys into the chat or the page code.

---

## Phase 1 — Homepage UI (paste into Airo chat)

> Replace the current Home page with a new agentic homepage. I've uploaded `frontend/index.html`: reproduce its design and behaviour exactly as a page in this app (convert to the app's framework if needed, but keep the same layout, colours, fonts, copy and interactions).
>
> Keep the existing header navigation and all links to /ai-infrastructure, /leigosapien, /rebel, /it-security, /e-waste, /services, /news, /blog, /inquiry and /privacy-policy unchanged.
>
> Use this site's existing theme exactly: white background, primary crimson #DB143C, navy #1A1A2E for feature bands, footer #111827, Cormorant Garamond headings, DM Sans body (light 300 for lead paragraphs), pill-shaped buttons, the crimson uppercase eyebrow badge, and the existing header and footer with the company logo (uploaded as `frontend/assets/logo.png`; also embedded in the page). Header tabs: Home, AI Infrastructure, LeigoSapien, OverDrive, IT Security, E-Waste, Services, News, Blog, Arcade, plus the "Discuss your project" button.
>
> Sections, top to bottom: (1) hero: eyebrow "Sylestal Intelligence", headline "Clarity for the technology decision *in front of you.*", the lead paragraph from the file, a large question box with an "Attach files" button (no topic chips under it); (2) "Your research" area that appears after the first question, with a breadcrumb (Home / Your research) and "Back to home", "New conversation" and "Explore services" buttons; conversation on the left; right side panel with only "Tailored for you" (detected role + override), "Your context" and "Talk to a specialist" (Book, WhatsApp, Call). Do NOT show agent activity, AI model names or research steps to visitors; (3) "Everything under one roof." solution cards; (4) navy "How it works" band (4 steps); (5) latest news with category tabs; (6) privacy section; (7) navy "Ready to get started?" band; (8) the site footer.
>
> The conversation must survive visiting another page from the top tabs and coming back (it is saved in sessionStorage). The logo and the Home tab scroll back to the top on the homepage instead of reloading.
>
> The first time a visitor asks anything, open the lead modal: full name, organisation, work e-mail, phone (all required), optional role, the DPDP consent checkbox with the exact notice text, and a hidden honeypot field named "website". After submit, send their queued question automatically.
>
> Include the file attachments exactly as in the uploaded page: an "Attach files" button in the hero question box and a paperclip in the follow-up composer, drag-and-drop, paste-from-clipboard, file chips with thumbnails and remove buttons, up to 5 files. Keep the in-browser extraction functions (`unzip`, `docxText`, `xlsxText`, `pptxText`, image resizing) unchanged; they send `attachments` with each question.
>
> For now keep the preview simulator so the page works without a backend.

---

## Phase 2 — Agent API (Option A only)

> I've uploaded `backend/knowledge.ts`, `backend/kb.ts`, `backend/kb.generated.ts`, `backend/providers.ts` and `backend/agent.ts`. Create server-side API routes in this app that run this code unchanged where possible:
> POST /api/lead, POST /api/agent (Server-Sent Events stream), POST /api/feedback (SSE when rating is "down"), POST /api/persona, POST /api/report, POST /api/session/end, GET /api/news, GET /api/config, GET /api/health.
> `agent.ts` exports `handle(request, env, ctx)` using the standard Fetch API Request/Response — wire every route to it, passing the Secrets as `env`.
> API keys must only be read on the server from Secrets, never sent to the browser.
> Streaming responses must not be buffered: set `content-type: text/event-stream` and `cache-control: no-cache, no-transform`.

Then:
> On the homepage, set `window.SYLESTAL_API_BASE = ""` (same origin) before the page script so it stops using the preview simulator.

**Option B instead:** deploy this package on Render (see README), then:
> On the homepage, add `<script>window.SYLESTAL_API_BASE = "https://<your-render-service>.onrender.com";</script>` before the page script.

---

## Phase 3 — Database

> Create these tables in the app Database exactly as in the uploaded `docs/schema.sql`: sessions, turns, feedback, documents. Then implement a `Store` (interface in `agent.ts`: `get(id)`, `put(session)`, `saveDocument(doc)`, `getDocument(id)`, `list(limit)`; documents go in the `documents` table with the original file in `content` (bytea), extracted text and digest) that saves the session row, upserts its turns and feedback, and call `setStore(thatStore)` once at server start-up. Add an admin-only page `/admin/leads` (protected by a password stored in Secrets as ADMIN_PASSWORD) listing sessions newest first with name, organisation, role, solution areas, lead score, the questions asked, and the files each visitor attached with a download button (served by GET /api/admin/document/:id with the ADMIN_TOKEN secret).
>
> Make sure the server accepts request bodies of at least 40 MB on /api/agent (attachments are sent as base64).

---

## Phase 4 — Verification checklist (ask Airo to run these, then check yourself)

1. `GET /api/health` shows `claude: true` and `email: true`.
2. Ask "Which data centre in Mumbai should a 15-rack NBFC choose, with DR in Chennai?" → lead modal → smart questions with clickable options appear, the side panel fills with role and agent steps.
3. Answer the questions → full analysis with citation numbers and a Sources list.
4. 👎 → choose "Need cost / budget view" → a new answer marked **Re-analysed** appears.
5. Ask "What does Sylestal offer for DPDP?" → offering card and an auto-redirect countdown to /leigosapien that can be cancelled.
6. Ask "Is software wiping enough for SSDs?" and "How is LeigoSapien different from OneTrust?" → the answers use Sylestal's own material (listed as "Sylestal knowledge" in Sources) alongside live research.
6b. Attach a PDF quote, an Excel asset list and a photo, and ask "Is this quote fair?" → the answer opens with "What we found in your files"; the files appear in the `documents` table and in the lead e-mail with download links that work.
7. Within a minute, sylestaldigital@sylestaldigital.com receives "New website lead…" with contact, detected role, company profile, questions, **What Sylestal does, Next step, Whom to connect**.
8. Close the tab after two questions → "Session summary…" e-mail arrives.
9. Run Airo → Settings → **Security** analysis and fix anything it flags.
10. Check mobile layout, and that the Privacy Policy lists the AI and e-mail providers as processors.
