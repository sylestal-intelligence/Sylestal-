---
id: leigosapien
title: LeigoSapien Discovery+ — DPDP compliance platform (Sylestal Digital as Value-Added Distributor & Partner)
solutions: [dpdp, it_security]
sources: LeigoSapien VAD executive briefing (Sylestal Digital); LeigoSapien Discovery+ BFSI presentation (NeuralWaves Systems); Sylestal DPDP consent-management strategy brief; sylestaldigital.com/leigosapien
note: Product capabilities, comparisons and timelines are as described by NeuralWaves Systems and are indicative until confirmed in a scoped proposal.
---

# LeigoSapien Discovery+

## Who does what
- **NeuralWaves Systems Private Limited** builds and owns LeigoSapien Discovery+ (product owner, platform engineering, installation, product support and upgrades). Website: www.leigosapien.com.
- **Sylestal Digital** is the **exclusive India partner, Value-Added Distributor (VAD) and partner**: the customer deals with one accountable partner for:
  - **Advisory & solution fit**: maps DPDP obligations to the customer's priority journeys and scopes only the modules needed.
  - **Commercials & procurement**: one contracting point, transparent pricing, support through vendor onboarding and approvals.
  - **Deployment & integration**: coordinates on-premise rollout and core banking / CRM / messaging integration with NeuralWaves.
  - **One accountable partner**: from discovery workshop to steady-state support (single contract, project management, L1 support).
- NeuralWaves describes itself as an ISO 27001 and SOC 2 Type 2 certified, GDPR-compliant company, part of Microsoft and NVIDIA start-up programmes, founded by leaders with BFSI, stock-exchange regulatory and compliance backgrounds.

## What it is
An **on-premise DPDP compliance and privacy-operations platform built for Indian BFSI** (also applicable to other regulated sectors), covering the DPDP Act, 2023 and DPDP Rules, 2025. It connects consent, customer rights, grievances, data discovery and audit evidence into one lifecycle running on the customer's own infrastructure.

## The four-step lifecycle
1. **Inform**: purpose-linked, version-controlled notices on web, SMS/WhatsApp and branch paper forms, in **22+ Indian languages**, OTP-verified.
2. **Record**: **central, tamper-proof consent ledger** (purpose, notice version, channel, timestamp), matched to the core-banking customer ID; **selective purpose-level withdrawal** (e.g. opt out of promotions without ending the banking relationship).
3. **Respond**: rights and grievance engine; every request becomes a tracked case with unique ID, SLA timers, DPO alerts and a multi-tier escalation matrix. No dependence on individual inboxes.
4. **Prove**: **data discovery that acts**: Windows/Linux agents find PII (Aadhaar, PAN, account numbers, KYC documents, ITRs, custom patterns), classify it, attach retention policies, move sensitive data to controlled locations under approval gates, and log every action as audit evidence.

Consent lifecycle: Capture (web/SMS/branch) → Verify (client OTP / customer ID) → Record (central ledger) → Acknowledge (SMS/e-mail proof) → Selective withdrawal → Act & audit (propagate to systems, evidence locked).

## Architecture layers
Customer layer (web, SMS, 22 languages, OTP, branch forms) · Consent layer (purpose-linked consent, tamper-proof logs, selective withdrawal) · Operations layer (rights, grievances, DPO alerts, SLA, escalation) · Data layer (discovery agents, classification, retention, controlled movement) · Assurance layer (audit trail, regulatory dashboards, breach readiness).

## Key characteristics
- **100% on-premise**: deployed inside the customer's data centre; no customer personal data leaves the perimeter; air-gap ready; aligned with RBI data-localisation expectations.
- **India-native**: 22+ languages, SMS/WhatsApp links, branch paper-form photo capture with OCR and automatic consent matching; cookie consent and preference management for websites/portals.
- **API-first, modular**: REST APIs and widgets; positioned for Finacle, BaNCS, Flexcube, CRMnext and Active Directory, with custom APIs for others; start with priority journeys and add modules later; no rip-and-replace.
- **Security**: RBAC, AES-256 encryption, immutable audit trails.
- **Human in the loop**: DPO/compliance lead defines policy, approves high-impact actions and monitors from one workspace.
- **Evidence by default**: one-click regulatory evidence reports for RBI and the Data Protection Board.
- Website also states: scoring against **86+ DPDP obligations** with remediation workflows, **pre-built packs for 12 sectors** (banking, hospitality, healthcare, pharma, etc.), processor/sub-processor register, breach monitoring and notification support, board dashboard.
- **Consent Manager-ready by design**: an API-first consent ledger positions organisations to accept consents from Consent Managers registered with the Data Protection Board (integration approach confirmed during discovery).

## DPDP mandate → platform support
| DPDP area | What DPDP requires | LeigoSapien support |
|---|---|---|
| Notice & consent (Sec 5, 6) | Free, specific, informed, unconditional, unambiguous consent after an itemised notice | Purpose-linked consent, 22 languages, web + SMS capture, tamper-proof logs |
| Withdrawal & rights (Sec 6, 11) | Withdraw as easily as consent was given; access, correction, erasure | Secure withdrawal links, selective purpose withdrawal, access/erasure workflows |
| Grievance redressal (Sec 13) | Accessible complaint mechanism, accountable response | Intake → case ID → DPO notification → SLA escalation → closure proof |
| Security safeguards (Sec 8(5)) | Prevent breaches: access control, encryption, logging, backup | On-premise, RBAC, AES-256, immutable audit trails, discovery agent |
| Retention & erasure (Sec 8(7)) | Don't retain beyond purpose/period; erase when required | Purpose-retention mapping, purge workflow with approvals, exception logs, legal holds |
| SDF governance (Sec 10) | RoPA, DPO, independent audit, DPIA, vendor oversight | Data inventory and maps, RoPA automation, DPO workspace, vendor risk |

## Phased implementation (indicative)
1. **Foundation & quick wins**: central consent register; web and SMS consent in 22+ languages; client OTP verification; grievance intake and DPO workspace; baseline audit logging. **Phase 1 can go live in about 4–8 weeks** (indicative, NeuralWaves; SMS/OTP/core-banking integrations depend on API access and approvals).
2. **Banking integration**: core-banking customer-ID sync; branch paper-form OCR; automated grievance routing; withdrawal propagation; CRM and SMS gateway integration.
3. **Data governance**: Windows/Linux discovery agents; PII classification; retention engine; RoPA automation; purge approval gates.
4. **Advanced assurance**: breach-readiness workflows; third-party vendor risk; board privacy dashboards; ongoing assurance audits.

## Positioning versus global suites (as positioned by NeuralWaves Systems — present as vendor positioning, not independent fact)
| What matters | Typical global privacy suites (e.g. OneTrust, Securiti.ai, BigID) | LeigoSapien Discovery+ |
|---|---|---|
| Where data lives | Cloud SaaS / hybrid; data leaves perimeter | 100% on-premise |
| Indian consent journeys | Web templates; limited Indian languages | 22+ languages, SMS links, branch forms with OCR |
| Data discovery | Find and classify | Find, classify, apply retention, move under approval |
| Time to value | Long, consulting-heavy rollouts | Phased, modular; first module in ~4–8 weeks (indicative) |
When comparing, the agent must also research the competitors live and present their current strengths fairly.

## Value by role
- **CEO / Board / Country Head**: defensible DPDP posture; lower exposure to penalties of up to ₹250 crore per instance.
- **CRO / CCO / DPO**: audit evidence by default, regulator-ready reports, live visibility of consents, notices, withdrawals and grievances; one workspace instead of inboxes/spreadsheets.
- **CIO / CISO**: on-premise, localisation-aligned, RBAC, AES-256, immutable audit trails; integrates with existing systems.
- **CFO**: modular, phased investment, no rip-and-replace, spend aligned to the regulatory timeline.
- **Relationship managers**: cleaner, faster consent journeys for clients.

## Next steps Sylestal offers
1. **Executive discovery session** (about 2 hours) with DPO, CISO, compliance, risk and IT: map consent journeys, agree priority purposes, confirm legal-basis approach.
2. **Platform demonstration** (about 90 minutes) on the customer's priority journeys, with the NeuralWaves team.
3. **Phase 1 proposal**: scoped, phased, with commercials from Sylestal as single partner (within about 10 working days of discovery).
Free self-assessment: https://dpdpguide.onrender.com/#home (not legal advice). CXO guide: https://www.sylestaldigital.com/leigosapien/cxo-guide · BFSI use cases: https://www.sylestaldigital.com/leigosapien/bfsi
