---
id: dpdp-bfsi-playbook
title: DPDP for banks, NBFCs and foreign bank branches — Sylestal advisory playbook
solutions: [dpdp, it_security]
sources: Sylestal Digital CXO strategy brief "Consent You Can Prove" (Nov 2026); LeigoSapien BFSI presentation
note: Business perspective, not legal advice. Regulatory dates and RBI items are "as publicly reported" in Nov 2026; the agent must verify current status with live research before stating them as fact.
---

# DPDP for BFSI — advisory playbook

## Timeline (verify live)
- **Nov 2025**: DPDP Rules, 2025 notified with a phased start; Data Protection Board constituted.
- **Nov 2026**: registered **Consent Manager** framework comes into force.
- **Around 13 May 2027**: core obligations on notice, consent, rights, breach reporting and retention apply.

## Penalties (maximum per instance, Schedule to the DPDP Act, 2023)
- ₹250 crore: failure to take reasonable security safeguards to prevent a personal data breach (Sec 8(5)).
- ₹200 crore: failure to notify the Data Protection Board and affected individuals of a breach; breach of children's-data obligations.
- ₹150 crore: default on Significant Data Fiduciary (SDF) obligations (DPO, independent audit, DPIA), if notified as an SDF.
- ₹50 crore: breach of any other provision, including notice, consent, withdrawal, rights and grievance duties.

## What a board / country head should be able to answer
1. Where does our customers' personal data actually sit?
2. Who consented — to what purpose, which notice version, which channel, when?
3. When consent is withdrawn, does every system act on it within a defined, evidenced time?
4. Can we prove all of this on demand? (Under the Act the burden of proving notice and consent sits with the organisation.)
A consent banner answers none of these; answering them needs a consent system that runs every day and keeps its own evidence.

## The five tests of valid consent
Free (not a condition for an unrelated service) · Specific (tied to one stated purpose) · Informed (preceded by an itemised notice) · Unconditional (no bundling of non-essential uses) · Unambiguous (clear affirmative action, no pre-ticked boxes). Withdrawal must be as easy as giving consent. Notices must be itemised, in plain language, and accessible in English or any Eighth Schedule language.

## Consent or legitimate use — decide the basis first
Processing required by law (KYC, AML/PMLA, regulatory reporting) and certain employment uses are **legitimate uses**; marketing, cross-sell, optional services, non-mandatory sharing and non-essential cookies need **consent**. Asking for consent where it isn't needed creates a withdrawable consent; failing to ask where it is needed creates penalty exposure.

| Data principals | Typical data | Likely basis (indicative) | Where consent is captured |
|---|---|---|---|
| Client signatories, directors, beneficial owners | KYC, contact, specimen signatures | Legitimate use for KYC/AML; consent for marketing/cross-sell/non-mandatory sharing | Account-opening and mandate forms, RM e-mail, portal |
| Individual customers / remitters | KYC, account, transaction, contact | Legitimate use for regulatory processing; consent for optional services and promotions | Branch forms, SMS/WhatsApp link with OTP, web |
| Website/portal visitors | Cookies, device data, enquiries | Consent for non-essential cookies and follow-up | Cookie banner and preference centre |
| Prospects / event attendees | Name, designation, business contact | Consent | Web and event forms |
| Employees / contractors | HR, payroll, access logs | Largely legitimate use; notice required | HR notice; consent for optional uses |
| Vendor / counterparty staff | Business contact | Contract-linked; notice | Vendor onboarding |

## Foreign bank branches in India
A foreign bank branch is a Data Fiduciary in its own right; the Act applies to personal data processed in India with no exemption for foreign-headquartered or branch-mode operations. It answers to three rulebooks: group/home-country privacy standards, RBI directions, and the DPDP Act and Rules. Guiding principle: **global standard, Indian proof** — keep the group framework as the baseline, add India-specific obligations, and hold evidence in India.

Six alignment moves: (1) gap-assess group policy against DPDP (itemised notices, Indian-language access, easy withdrawal, rights/grievance resolution, Board breach reporting); (2) decide the legal basis for every purpose; (3) treat head-office/group sharing as a named purpose with a transfer register; (4) keep the system of record in India; (5) fix accountability locally (named India privacy lead/DPO reporting to the Country Head); (6) build one incident, retention and vendor-oversight process for the DPB, RBI and head office together.

Common concerns and answers:
- *Can we keep sharing data with head office?* Transfers outside India are permitted except to countries the Government restricts; stricter sectoral rules still apply (Sec 16(2)). Name group sharing as a purpose, keep a transfer register, prepare a standby plan.
- *Doesn't our group programme cover this?* India adds itemised notices, Indian-language access, easy withdrawal, resolution timelines, Board reporting and the burden of proof.
- *Will DPDP force us to delete records RBI requires?* No: erasure yields where retention is required by law; KYC/AML is a legitimate use. Use retention rules with legal holds.
- *Three reporting clocks for one incident?* DPB intimation without delay and a detailed report within 72 hours plus notice to individuals; RBI cyber-incident reporting within hours (2–6 h under RBI's framework); CERT-In within 6 hours. Use one breach workflow that triggers all three.
- *We're a small team.* Obligations don't scale with size, but most effort is in design; start with a consent-first Phase 1.
- *What if we're notified as an SDF?* India-based DPO, annual DPIA and audit, possible localisation of specified data.

## RBI instruments that run alongside DPDP (as reported Nov 2026 — verify)
| RBI instrument | In brief | Where it meets DPDP |
|---|---|---|
| Storage of Payment System Data (Apr 2018) | Payment data stored only in India | Cross-border transfer; Sec 16(2) keeps stricter sectoral rules |
| RBI "Managing Risks in Outsourcing" Directions, 2025 (28 Nov 2025, issued per entity type: commercial banks, NBFCs, UCBs, payments banks, AIFIs…; replaced the 2023 IT-outsourcing Master Direction) | Board-approved policy, service-provider due diligence, agreements with RBI inspection rights, monitoring, BCP/DR plan, exit strategy; covers data-centre operations, cloud, managed security and SOC outsourcing | Fiduciary liable for its processors; DR and exit clauses for any colocation/cloud contract |
| Master Direction on IT Governance, Risk, Controls & Assurance (Nov 2023) | Board-approved IT governance, data security, access control, audit trails | Sec 8(5) security safeguards |
| Master Direction on KYC read with PMLA | KYC and transaction records retained for the statutory period | KYC is a legitimate use; Sec 8(7) erasure yields to legal retention |
| Cyber Security Framework & incident reporting | Report incidents to RBI within hours; CERT-In within 6 hours | DPB breach notice and 72-hour report |
| Draft Data Governance Framework (Jul 2026, draft) | Board-level data governance, purpose-limited sharing | Purpose limitation, accountability |
| Supervisory advisory on customer consent (reported Apr 2026) | Centralised mechanisms to capture, track and update consent | Sec 5 and 6 notice and consent |
Digital Lending Directions also require explicit consent for data sharing where an entity lends digitally.

## Four decisions leadership should own
1. The **purpose catalogue** (every purpose, with a business owner) — the backbone of every notice.
2. **Legal basis per purpose** — ask only where needed; never bundle.
3. **Group and cross-border sharing** stated as distinct purposes.
4. **Withdrawal service level** — how fast a withdrawal reaches every system, who signs off, how exceptions escalate.

## Right-sized approach for smaller entities
Start narrow (consent and notices first, grievance intake optional) · small on-premise footprint sized to volumes · integrate with existing core banking/CRM/SMS via APIs · one partner (Sylestal) for contract, delivery and escalation · documentation of architecture, data flows and controls for group IT/security approval.
