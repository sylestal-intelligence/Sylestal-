// ─────────────────────────────────────────────────────────────────────────────
// Sylestal knowledge library — retrieval
// Approved Sylestal material (LeigoSapien, DPDP/RBI playbook, OverDrive, E-waste/ITAD)
// is split into sections and the most relevant ones are handed to the agents for
// each question. They appear in the answer's Sources list as "Sylestal knowledge".
// Edit backend/kb/*.md, then run `npm run kb`.
// ─────────────────────────────────────────────────────────────────────────────
import { KB_DOCS } from "./kb.generated";
import { SOLUTIONS, SolutionKey } from "./knowledge";
import type { Source } from "./providers";

export interface KbChunk { id: string; docId: string; docTitle: string; heading: string; text: string; solutions: string[]; note: string; url: string }

const STOP = new Set(("a an and are as at be by can do does for from has have how i in is it its me my of on or our should so that the their them this to us we what when where which who why will with you your " +
  // domain-wide words that appear everywhere and carry no topic signal
  "india indian mumbai data bfsi bank banks banking company companies enterprise enterprises organisation organization sylestal digital solution solutions option options need needs evaluate best 2025 2026 2027 based support services service platform").split(" "));
const tokens = (s: string) => (s.toLowerCase().match(/[a-z0-9₹]+/g) || []).filter((w) => w.length > 2 && !STOP.has(w));

const CHUNKS: KbChunk[] = KB_DOCS.flatMap((d) => {
  const url = SOLUTIONS[(d.solutions[0] || "general") as SolutionKey]?.page || SOLUTIONS.general.page;
  const parts = d.body.split(/\n(?=## )/);
  return parts.map((p, i) => {
    const heading = (p.match(/^##\s+(.*)$/m) || p.match(/^#\s+(.*)$/m) || [, d.title])[1]!.trim();
    return { id: `${d.id}#${i}`, docId: d.id, docTitle: d.title, heading, text: p.trim(), solutions: d.solutions, note: d.note, url };
  });
});
const DF = new Map<string, number>();
for (const c of CHUNKS) for (const t of new Set(tokens(c.text + " " + c.heading))) DF.set(t, (DF.get(t) || 0) + 1);

function score(c: KbChunk, q: string[]): number {
  if (!q.length) return 0;
  const body = tokens(c.text), head = new Set(tokens(c.heading)), tf = new Map<string, number>();
  for (const t of body) tf.set(t, (tf.get(t) || 0) + 1);
  let s = 0;
  for (const t of new Set(q)) {
    const f = tf.get(t) || 0; if (!f && !head.has(t)) continue;
    const idf = Math.log(1 + CHUNKS.length / (DF.get(t) || 1));
    s += idf * ((f * 2.2) / (f + 1.2 * (0.25 + 0.75 * body.length / 180)) + (head.has(t) ? 1.5 : 0));
  }
  return s;
}

/** Most relevant library sections for this question (BM25-style), favouring the solution areas in play. */
export function retrieveKb(query: string, intents: string[], maxChars = 12000): KbChunk[] {
  const q = tokens(query);
  const inPlay = new Set(intents.filter((i) => i && i !== "general"));
  const ranked = CHUNKS.map((c) => {
    const area = c.solutions.some((s) => inPlay.has(s));
    return { c, s: score(c, q) + (area ? 2.5 : 0) + (area && /^#\s/.test(c.text) ? 3 : 0)   // doc intro always useful when its area is in play
    , area };
  }).sort((a, b) => b.s - a.s);
  const top = ranked[0]?.s || 0;
  // keep strong matches only: in-area sections within 30% of the best; out-of-area sections need a clearly strong lexical match
  const kept = ranked.filter((x) => x.s >= Math.max(2, top * 0.3) && (x.area || x.s >= 9));
  const out: KbChunk[] = []; let used = 0;
  for (const { c } of kept) {
    if (used + c.text.length > maxChars) continue;
    out.push(c); used += c.text.length;
    if (out.length >= 8) break;
  }
  return out;
}

export const kbAsSources = (chunks: KbChunk[]): Source[] =>
  chunks.map((c) => ({ title: `${c.docTitle.split(" — ")[0]}: ${c.heading}`, url: c.url, provider: "Sylestal knowledge", snippet: c.text.slice(0, 280) }));

export function kbBlock(chunks: KbChunk[], firstIndex: number): string {
  if (!chunks.length) return "";
  return chunks.map((c, i) => `[${firstIndex + i}] SYLESTAL KNOWLEDGE — ${c.docTitle} › ${c.heading}${c.note ? `\n(Usage note: ${c.note})` : ""}\n${c.text}`).join("\n\n");
}

export const KB_STATS = { documents: KB_DOCS.length, sections: CHUNKS.length, titles: KB_DOCS.map((d) => d.title) };
