// ─────────────────────────────────────────────────────────────────────────────
// Sylestal Intelligence — approved knowledge base
// Source: www.sylestaldigital.com (Dec 2026). Edit this file when the site changes.
// Everything here is "approved content": the agent may state it without a web citation.
// Anything about third parties (DC providers, OEMs, prices, laws) must be verified live.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = "https://www.sylestaldigital.com";

export const COMPANY = {
  name: "Sylestal Digital",
  tagline: "Secure today. Safer tomorrow.",
  promise: "Modernise your technology. Secure your data. Retire IT assets responsibly.",
  base: "Mumbai, India",
  email: "sylestaldigital@sylestaldigital.com",
  phone: "+91 99673 03104",
  whatsapp: "https://wa.me/919967303104",
  linkedin: "https://www.linkedin.com/company/sylestaldigital/",
  inquiry: `${SITE}/inquiry`,
  responseTime: "within one business day",
};

/** Internal owners — used ONLY in the lead e-mail (never shown to visitors). */
export const OWNERS = {
  default: { name: "Vinit Deolekar", title: "Director", email: "vinitdeolekar@sylestaldigital.com" },
  db_migration: { name: "Vishal Upasham", title: "CTO", email: "vishalupasham@sylestaldigital.com" },
  ewaste: { name: "Rutvick Pedamkar", title: "Vertical Head – E-waste", email: "rutvickpedamkar@sylestaldigital.com" },
} as const;

export type SolutionKey =
  | "data_centre" | "iaas_cloud" | "gpu" | "it_security" | "dpdp" | "db_migration" | "ewaste" | "general";

export interface Solution {
  key: SolutionKey;
  label: string;
  page: string;          // where to divert the visitor for "your offering" questions
  inquiry: string;       // pre-filled inquiry form
  approved: string[];    // approved facts the agent can state
  ownerKey: keyof typeof OWNERS;
  discovery: string[];   // seed discovery question bank — the agent adapts/extends these
  evaluationCriteria: string[]; // how the agent should compare options
}

export const SOLUTIONS: Record<SolutionKey, Solution> = {
  data_centre: {
    key: "data_centre",
    label: "Data Centre & Colocation (India)",
    page: `${SITE}/ai-infrastructure`,
    inquiry: `${SITE}/inquiry?service=ai`,
    ownerKey: "default",
    approved: [
      "Sylestal Digital advises on and resells data centre, colocation, cloud and GPU capacity across Indian providers, and stays vendor-neutral in the evaluation.",
      "India data residency for data, backups and logs is a design principle in Sylestal's infrastructure engagements.",
    ],
    discovery: [
      "Which city or region must the primary site be in, and do you need a DR site in a different seismic zone (e.g. Mumbai primary, Chennai/Hyderabad DR)?",
      "What do you run today — own server room, an existing colo, a hyperscaler, or hybrid? What is driving the change?",
      "How many racks and what power density per rack (kW) today, and in 3 years? Any GPU/AI racks needing 30 kW+ or liquid cooling?",
      "Which certifications or regulators apply — RBI, SEBI, IRDAI, CERT-In, PCI-DSS, ISO 27001, Uptime Tier III/IV, MeitY empanelment?",
      "Connectivity needs: carrier-neutral, number of ISPs, cross-connects to banks/exchanges/clouds, latency targets?",
      "Do you need managed services (remote hands, managed network, backup, DR orchestration) or pure space-and-power?",
      "Buying timeline, contract term (3/5/10 yrs) and who signs off — CIO, CFO, board, procurement committee/tender?",
      "Budget model: capex vs opex, indicative monthly budget per rack, and is this a tender/GeM process?",
    ],
    evaluationCriteria: [
      "Location & seismic/flood risk", "Tier/uptime design & SLA", "Power density & cooling (incl. liquid)", "Carrier neutrality & ecosystem",
      "Compliance & certifications", "Managed services depth", "Scalability/expansion headroom", "Commercials (per-rack/kW, escalation, lock-in)",
      "Customer reviews & incident history", "Financial strength of provider",
    ],
  },
  iaas_cloud: {
    key: "iaas_cloud",
    label: "IaaS & Enterprise Cloud",
    page: `${SITE}/ai-infrastructure`,
    inquiry: `${SITE}/inquiry?service=ai`,
    ownerKey: "default",
    approved: [
      "Enterprise cloud: multi-cloud and hybrid architecture, sovereign and compliant deployments in India (BFSI, healthcare, government), MLOps and AI platform engineering, FinOps and cost governance.",
      "No lock-in by design; portability is planned up front.",
    ],
    discovery: [
      "Which workloads are moving (ERP, core banking, web apps, analytics, DR)? Any already on AWS/Azure/GCP?",
      "Is Indian data residency or a sovereign/MeitY-empanelled cloud mandatory for you?",
      "Current monthly cloud/infra spend and the target saving?",
      "Do you need DR-as-a-service, backup, or managed operations with the IaaS?",
      "Timeline, decision makers and procurement route?",
    ],
    evaluationCriteria: [
      "Data residency & compliance", "Price/performance & egress", "Managed services", "Hybrid/DR fit", "SLA & support in India", "Lock-in/portability",
    ],
  },
  gpu: {
    key: "gpu",
    label: "GPU-as-a-Service & AI Infrastructure",
    page: `${SITE}/ai-infrastructure`,
    inquiry: `${SITE}/inquiry?service=ai`,
    ownerKey: "default",
    approved: [
      "GPU-as-a-Service: hourly-billed GPU clusters for LLM training and fine-tuning, low-latency inference endpoints, HPC, rendering and generative AI.",
      "Indicatively 60–80% lower upfront spend than buying an equivalent GPU cluster (depends on GPU, term and utilisation).",
      "Under 24 hours to first workload for standard configurations, after onboarding. Zero hardware refresh cycles to manage.",
      "India data residency for data, backups and logs. No lock-in, with portability subject to GPU and CUDA dependencies.",
    ],
    discovery: [
      "Training, fine-tuning or inference? Which models (size in parameters) and frameworks?",
      "How many GPUs and which class (e.g. H100/H200/B200/L40S), for how long — burst hours, months, or reserved?",
      "Must data stay in India? Is the data regulated (BFSI, health, PII under DPDP)?",
      "Latency target and expected concurrent users/tokens per second for inference?",
      "Do you need MLOps, managed Kubernetes, storage and a private network to your DC?",
      "Budget range and when do you need the first workload running?",
    ],
    evaluationCriteria: [
      "GPU availability & generation", "Interconnect (InfiniBand/NVLink) & storage throughput", "India residency & compliance",
      "Price per GPU-hour & commitment terms", "Time-to-first-workload", "MLOps/support", "Portability",
    ],
  },
  it_security: {
    key: "it_security",
    label: "IT Security & Cybersecurity",
    page: `${SITE}/it-security`,
    inquiry: `${SITE}/inquiry?service=security`,
    ownerKey: "default",
    approved: [
      "VAPT (OWASP/PTES-based, risk-rated report, remediation guidance, one retest).",
      "Endpoint security (detection, response and management for laptops, desktops, mobiles, servers; monthly health report).",
      "Network security (firewalls, IDS, VPN, monitoring, architecture review).",
      "Security awareness training with phishing simulations.",
      "Compliance & risk: ISO/IEC 27001, DPDP Act readiness, CERT-In directions, RBI and SEBI frameworks, IT Act 2000, GDPR.",
      "Incident response & recovery: playbook, escalation matrix, post-incident report.",
    ],
    discovery: [
      "What triggered this — audit finding, incident, regulator (RBI/SEBI/CERT-In), customer questionnaire, or board ask?",
      "Size of estate: users, endpoints, servers, sites, cloud accounts, internet-facing apps?",
      "What tools do you already run (EDR, SIEM/SOC, firewall, PAM, DLP) and what is not working?",
      "Do you have an in-house SOC or need managed detection & response?",
      "Last VAPT / audit date and open critical findings?",
      "Timeline, budget and who owns the decision (CISO, CIO, CRO)?",
    ],
    evaluationCriteria: [
      "Coverage of the risk/finding", "Regulatory alignment", "Detection efficacy (independent tests)", "Operational load on your team",
      "India support & SOC presence", "TCO over 3 years", "Integration with existing stack",
    ],
  },
  dpdp: {
    key: "dpdp",
    label: "DPDP Act Compliance (LeigoSapien Discovery+)",
    page: `${SITE}/leigosapien`,
    inquiry: `${SITE}/inquiry`,
    ownerKey: "default",
    approved: [
      "LeigoSapien Discovery+ (by NeuralWaves Systems) is a 100% on-premise DPDP compliance and privacy-operations platform built for Indian BFSI; Sylestal Digital is its exclusive India partner and Value-Added Distributor — one accountable partner for advisory, commercials, deployment/integration and support.",
      "Lifecycle: Inform (purpose-linked notices in 22+ Indian languages on web, SMS/WhatsApp and branch paper forms with OCR) → Record (tamper-proof central consent ledger, OTP-verified, selective purpose withdrawal) → Respond (rights & grievance cases with SLA timers, DPO alerts, escalation) → Prove (Windows/Linux discovery that classifies PII, applies retention and moves data under approval, with audit evidence). API-first for Finacle, BaNCS, Flexcube, CRMnext; RBAC, AES-256, immutable audit trails. Phase 1 indicatively live in 4–8 weeks (integrations depend on API access).",
      "Features: automated personal-data discovery and classification across databases, file shares, cloud and SaaS; consent mapping and inventory; access/correction/erasure request workflows; data-element-level retention enforcement; processor/sub-processor register; breach monitoring and notification support; scoring against 86+ DPDP obligations with remediation workflows; board dashboard and audit-ready reports; pre-built packs for 12 sectors incl. banking, hospitality, healthcare and pharma.",
      `Free self-assessment: https://dpdpguide.onrender.com/#home (a self-assessment, not legal advice). CXO guide: ${SITE}/leigosapien/cxo-guide. BFSI use cases: ${SITE}/leigosapien/bfsi.`,
    ],
    discovery: [
      "Are you a Data Fiduciary, a Data Processor for others, or both? Could you be notified as a Significant Data Fiduciary? (Foreign bank branch? Group/head-office data sharing?)",
      "Which consent journeys matter most — website, SMS/WhatsApp, branch paper forms, RM-led corporate onboarding — and in which languages?",
      "Which core banking / CRM / SMS gateway do you run (e.g. Finacle, BaNCS, Flexcube, CRMnext)? Must the solution be fully on-premise?",
      "Roughly how many data principals (customers, employees, patients) and how many systems hold personal data?",
      "Do you already have a data inventory / RoPA, consent management and a DPO appointed?",
      "Is any processing of children's data, or cross-border transfer involved?",
      "Which other frameworks apply (RBI, SEBI, IRDAI, HIPAA-like, GDPR) that the programme should map to?",
      "Target readiness date, budget, and who sponsors it — board, CEO, CISO, DPO, legal?",
    ],
    evaluationCriteria: [
      "Discovery coverage (structured + unstructured + SaaS)", "On-prem vs SaaS (data never leaves)", "Consent & rights workflows",
      "Evidence/audit readiness", "Sector packs", "Deployment effort", "Cost over 3 years",
    ],
  },
  db_migration: {
    key: "db_migration",
    label: "Database Migration (OverDrive by Rebelincorp)",
    page: `${SITE}/rebel`,
    inquiry: `${SITE}/inquiry`,
    ownerKey: "db_migration",
    approved: [
      "OverDrive™ by Rebelin Corp automates cross-database migration and modernisation (Discover → Analyze → Convert → Replicate → Validate → Migrate → Cutover); Sylestal Digital is the authorised value-add partner delivering it in India, from Mumbai.",
      "Typical paths: Oracle → PostgreSQL/MySQL/SQL Server, IBM Db2 → SQL Server/PostgreSQL/MySQL, SQL Server → MySQL/PostgreSQL, MySQL → Oracle. Dependency analysis, validation & reconciliation before cutover, AES-256 encrypted replication and Co-Worker™ parallel replication to shrink the migration window.",
      "Sources: Oracle, IBM DB2, Microsoft SQL Server and other legacy databases. Targets: PostgreSQL, MySQL/MariaDB, cloud-native and open-source databases.",
      "Converts schemas, stored procedures, triggers and application SQL.",
      "Five-step approach: discovery & assessment (plan + effort estimate) → AI-driven conversion with flagged manual-review items → testing against existing suites and business logic → cutover with rollback at each stage → post-migration tuning and hypercare.",
    ],
    discovery: [
      "Which source databases and versions, how many instances, total size (TB) and number of stored procedures/packages/triggers?",
      "What's driving it — licence cost, end of support, cloud adoption, data centre exit, or platform standardisation?",
      "Target platform preference (PostgreSQL, MySQL, cloud-managed) and why — licence cost, support end, cloud move?",
      "Applications on top: in-house or packaged (e.g. core banking, ERP)? Is the vendor certified on the target DB?",
      "Allowed downtime window and rollback expectations?",
      "Licence renewal date driving the timeline? Budget and decision makers?",
    ],
    evaluationCriteria: [
      "Conversion automation %", "PL/SQL/T-SQL coverage", "Testing & data validation", "Downtime/cutover approach",
      "Licence savings vs migration cost", "Post-migration performance", "Local delivery capability",
    ],
  },
  ewaste: {
    key: "ewaste",
    label: "E-Waste & Secure Data Destruction (ITAD)",
    page: `${SITE}/e-waste`,
    inquiry: `${SITE}/inquiry?service=ewaste`,
    ownerKey: "ewaste",
    approved: [
      "Secure destruction of data-bearing devices (HDDs, SSDs, servers, USB, tapes, phones/tablets, other IT equipment). Sylestal does not refurbish or resell devices.",
      "Each destruction is covered by a Certificate of Destruction with a unique ID; chain of custody from collection; intake inventory with serial numbers and photos.",
      "Aligned with ISO/IEC 21964, ISO/IEC 27001 and NIST SP 800-88 Rev. 2 (2025); follows E-Waste (Management) Rules, 2022 and MeitY, MoEF&CC, CPCB and State PCB guidelines.",
      "Chain of custody: sealed-container pickup → barcode/QR tracking → intake verification (photo + serial) → destruction under CCTV → reconciliation and CoD. Process: engagement & NDA → secure collection → intake & inventory → destruction → certification & reporting. On-site or at our facility. SSDs are physically shredded (software erasure alone is not sufficient).",
      "HDDs: degauss + shred; SSD/flash: physical shredding by default, validated cryptographic erase on request where supported.",
    ],
    discovery: [
      "What assets and roughly how many units (laptops, desktops, servers, drives, tapes, phones)? Which cities/sites?",
      "Do you need on-site destruction (witnessed) or secure pickup with chain of custody?",
      "Which audit or regulator will review the evidence (RBI, SEBI, ISO 27001 auditor, DPDP)?",
      "Is this a one-time refresh/DC exit, or a recurring annual programme?",
      "Timeline and who approves — IT, admin, CISO, procurement?",
    ],
    evaluationCriteria: [
      "Sanitisation standard & evidence (CoD per serial)", "Chain of custody", "CPCB authorisation of downstream recycler",
      "On-site option", "Turnaround", "Audit acceptance", "Cost per asset",
    ],
  },
  general: {
    key: "general",
    label: "Sylestal Digital — all services",
    page: `${SITE}/services`,
    inquiry: `${SITE}/inquiry`,
    ownerKey: "default",
    approved: [
      "Sylestal Digital (Mumbai) helps organisations modernise technology, secure data and retire IT assets responsibly: AI infrastructure & cloud, IT security, DPDP compliance, database migration and e-waste/ITAD.",
    ],
    discovery: [
      "What business outcome are you working towards this year?",
      "What is your role in the decision, and who else is involved?",
      "What is your timeline and is there a budget allocated?",
    ],
    evaluationCriteria: ["Fit to need", "Risk", "Cost", "Time to value", "Support"],
  },
};

/**
 * Seed list of India DC operators for the "evaluate data centres" journey.
 * NOT a source of truth: the research agent must verify locations, capacity, tiers,
 * certifications and reviews live, and add/remove operators based on current news.
 */
export const DC_SEED = [
  "Yotta Data Services", "CtrlS Datacenters", "Nxtra by Airtel", "STT GDC India", "NTT Global Data Centers India",
  "Sify Technologies", "Web Werks – Iron Mountain Data Centers", "Equinix India", "AdaniConneX", "Princeton Digital Group India",
  "CapitaLand / Ascendas India DCs", "Reliance Jio data centres", "Colt DCS India", "Digital Connexion (Brookfield/Reliance/Digital Realty)",
];
export const INDIA_DC_HUBS = ["Mumbai / Navi Mumbai", "Chennai", "Hyderabad", "Delhi NCR (Noida/Greater Noida)", "Pune", "Bengaluru", "Kolkata"];

export const PERSONAS = [
  { key: "student", label: "Student / Researcher", tone: "Educational and clear. Explain concepts, frameworks and trade-offs. No sales push; offer learning resources. Do not score as a sales lead." },
  { key: "ceo", label: "CEO / MD / Founder", tone: "Board-level: business risk, cost, reputation, regulatory exposure, time-to-value. Short, decisive, 1-page style." },
  { key: "cfo", label: "CFO / Finance", tone: "TCO, capex vs opex, cash flow, ROI/payback, contract terms, penalties. Use tables and ranges, state assumptions." },
  { key: "cio", label: "CIO / IT Head", tone: "Strategy + execution: architecture options, vendor landscape, risks, roadmap, governance." },
  { key: "cto", label: "CTO / Architect", tone: "Deep technical detail: specs, performance, architecture patterns, integration, migration mechanics." },
  { key: "ciso", label: "CISO / Security Head", tone: "Threats, controls, frameworks (ISO 27001, NIST, CERT-In, RBI), evidence, residual risk." },
  { key: "dpo", label: "DPO / Privacy / Legal", tone: "DPDP obligations, data mapping, consent, rights, breach notification, evidence. Not legal advice." },
  { key: "it_manager", label: "IT Manager / Admin", tone: "Practical: steps, effort, tools, day-2 operations, what to ask vendors." },
  { key: "procurement", label: "Procurement / Purchase Head", tone: "Evaluation criteria, scoring matrix, commercials, eligibility, RFP/GeM/tender clauses, L1 vs QCBS, SLAs and penalties." },
  { key: "other", label: "Business professional", tone: "Balanced, plain-language, practical." },
] as const;

export type PersonaKey = typeof PERSONAS[number]["key"];

export const NEWS_SOURCES = {
  // Direct RSS feeds (no key). Google News RSS is used for site-filtered and topic queries.
  rss: [
    { name: "The Hacker News", url: "https://feeds.feedburner.com/TheHackersNews", cats: ["security"] },
    { name: "BleepingComputer", url: "https://www.bleepingcomputer.com/feed/", cats: ["security"] },
    { name: "Dark Reading", url: "https://www.darkreading.com/rss.xml", cats: ["security"] },
    { name: "MediaNama", url: "https://www.medianama.com/feed/", cats: ["dpdp", "itlaw", "tech"] },
    { name: "Inc42", url: "https://inc42.com/feed/", cats: ["tech", "ai"] },
    { name: "TechCrunch", url: "https://techcrunch.com/feed/", cats: ["tech", "ai"] },
  ],
  googleNewsQueries: {
    ai: ["GPU cloud India", "AI infrastructure India data centre", "site:cio.economictimes.indiatimes.com AI"],
    security: ["cyber attack India bank", "CERT-In advisory", "site:ciso.economictimes.indiatimes.com"],
    database: ["Oracle to PostgreSQL migration", "database modernisation India"],
    dpdp: ["DPDP Act rules", "Data Protection Board of India", "DPDP compliance"],
    itlaw: ["MeitY notification IT rules", "RBI IT framework", "SEBI cybersecurity framework"],
    tech: ["data centre India capacity", "colocation India", "e-waste rules India"],
  } as Record<string, string[]>,
};

export function solutionByKey(k: string | undefined): Solution {
  return (SOLUTIONS as Record<string, Solution>)[k || "general"] || SOLUTIONS.general;
}

/** Compact KB text for prompts. */
export function kbForPrompt(focus?: SolutionKey): string {
  const lines: string[] = [
    `COMPANY: ${COMPANY.name}, ${COMPANY.base}. Tagline "${COMPANY.tagline}". ${COMPANY.promise}`,
    `CONTACT: ${COMPANY.email} | ${COMPANY.phone} | inquiry ${COMPANY.inquiry} | replies ${COMPANY.responseTime}.`,
  ];
  for (const s of Object.values(SOLUTIONS)) {
    if (s.key === "general") continue;
    const detail = !focus || focus === s.key || focus === "general";
    lines.push(`\n## ${s.label} [key=${s.key}] page=${s.page}`);
    lines.push(...(detail ? s.approved : s.approved.slice(0, 1)).map((a) => `- ${a}`));
  }
  return lines.join("\n");
}
