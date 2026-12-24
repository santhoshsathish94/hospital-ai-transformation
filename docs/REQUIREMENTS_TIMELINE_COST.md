# Requirements, Timeline & Total Cost Estimate — Hospital AI & Digital Transformation

> **Purpose:** Give hospital leadership a **realistic, transparent view** of (1) what system & AI subscription are required, (2) **software build time** vs. **hospital data/testing/approval workflow time** per use case, (3) why complete **Context** upfront prevents weeks of back-and-forth, and (4) **total expected cost (INR)** across lean pilot, on-prem sovereign, and scaled rollout options.
>
> **Honesty Key Used Throughout:**
> - **Verified** — sourced from current public pricing/product listings (`Dec 2026`).
> - **Estimate** — indicative Indian market range; **must be confirmed via actual vendor quotes** before procurement.
> - **TBD** — depends on hospital-specific data not yet received (HIMS vendor fees, page backlog, staff counts, consulting fee).

> **Plain-English Glossary (For Non-Technical Leadership):**
> - **`0B` deterministic rules** — exact software rules/math (zero AI guessing, zero token cost).
> - **`HG` local AI** — compressed open-weight AI models sized to run on a single `24 GB` hospital GPU.
> - **`N = 1` demo prototype** — 1 real/de-identified case working end-to-end to prove the concept.
> - **`N = 10` hardening** — 10 diverse real cases validated with error guards, access control, audit logs & shadow runs.

---

## 1. The Core Reality: Build Time ≠ Go-Live Time

With clear sample data, rules, and system access already in hand, an AI-assisted engineering team can build a **working `N = 1` demo prototype of most individual use cases in ~0.5 to 1.5 days** *(note: this is 1 clean case to prove feasibility — not hospital-grade production go-live)*.

**What actually takes weeks is not coding — it is:**
1. Obtaining real sample data & read-only access from **HIMS / Shivam / ProDoc / Billing**.
2. Cleansing messy master data (e.g., duplicate billing items, package exclusions, tariff versions).
3. Clinical, billing, MRD, and legal/DPDP **testing & sign-offs** (`N = 1` → `N = 10` → go-live).
4. **Human workflow adoption** (training clerks, DMOs, consultants, care coordinators, MRD staff) and **physical operations** (scanning legacy paper case sheets in UC01).

**Without complete Context upfront:** every missing rule, undocumented tariff exception, or inaccessible vendor export forces a **stop → clarify → rework → re-test** loop (typically **2×–4× longer** calendar time than a clean Context-first build).

---

## 2. System & AI Subscription Requirements (Two Separate Phases!)

It is critical **not to confuse the AI plan used to *build* the software with the runtime system that processes live patient data.**

### A. What Was Requested — Builder Workstation & AI Subscription
| Item | Specification / Plan | Price (India, INR) | Source Tag & Compliance Note |
| :--- | :--- | :--- | :--- |
| **Dedicated Build / Host System** | Hospital LAN desktop/server (`16–32 GB` RAM, `512 GB–1 TB` SSD, Linux/Windows, SSH/VPN access for authorized builder) — *or start with an existing spare server for Phase 1* | **₹0** *(if spare server exists)* or **₹55k–₹1.1L** *(new CPU server/mini-tower)* | **Estimate** — host DB, rules engine, web UI, audit logs on-prem |
| **Google AI Ultra (Builder Subscription)** | **20× Pro tier** (~₹19,500/mo — the ~₹20k plan requested) *(base Ultra starts ₹6,500/mo; older launch bundles cited ₹24,500/mo)* | **₹19,500 / mo** *(₹6,500/mo base option)* | **Verified** *(Dec 2026)*. **DPDP & Corporate Ownership Note:** Google AI Ultra is a **personal Google One account plan** — great for **building code, rules & synthetic-data UI**, **NOT** an enterprise DPA/ZDR runtime endpoint for live patient PHI, and normally billed to an individual account rather than corporate GST invoicing. Confirm coding-agent/IDE quota inclusions separately. |
| **Alternative Business / Org Plan (If Hospital Wants Corporate Billing & DPA)** | **Gemini Team Standard** (~₹21,600/user/yr) / **Enterprise Standard** (~₹31,200/user/yr) / **Enterprise Plus** (~₹52,800/user/yr) — *excl. 18% GST* — or **Google Cloud Vertex AI PAYG** | **₹1,800–₹4,400 / user / mo** *(annual, +18% GST)* or **pay-per-token** | **Verified** *(partner/cloud list rates; excl. 18% GST)*. Confirm **India data-residency region (`asia-south1`)** before sending any live PHI to cloud APIs. |

### B. Runtime AI System (For Live Patient Data Inside Hospital)
Because most of UC01–UC07 relies on **deterministic `0B` rules first** (billing math, package rules, med/non-med mapping, UHID matching, send-time safety gates, KPIs), **live runtime AI spend can be kept near zero**:
- **Phase 1 (UC07 + UC03):** Runs **100% on CPU** with deterministic rules (**₹0/month** AI token spend).
- **Phase 2+ (UC02 Handwriting OCR/Drafting, UC01 OCR/Indexing, UC04 Legacy Free-Text, UC06 Q&A):**
  - **Recommended (DPDP-Sovereign On-Prem):** Add **`1×` 24 GB GPU (`RTX 3090`)** inside the hospital server to run compact open-weight `HG` models locally (**100% of patient data stays physically on hospital LAN; ₹0 marginal token cost**).
    - Used/refurb `RTX 3090 24 GB` (India market): **₹42,000–₹66,000** (**Verified** market range; refurbished retail w/ short warranty at ₹60k–₹66k).
    - Complete `1× RTX 3090` server/workstation (CPU + 64 GB RAM + mirrored NVMe + PSU/cooling + UPS + refurbished GPU): **₹1.28L–₹2.35L** (**Estimate**, aligned with §5A line items).
    - **Resilience & `0B` Degraded Mode:** Used/refurb `RTX 3090` cards typically carry only **30–90 day warranties** and draw **~350W** (requiring AC, dust control & lockable DPDP server-room cage). **Guarantee:** if the GPU fails at 2 AM, deterministic `0B` workflows (billing math, OPD leads, Patient 360, discharge templates) keep running on CPU or fall back to HIMS — patient discharges never freeze.
  - **Alternative (Managed Cloud API with DPA):** Pay-per-token Enterprise API only if hospital Legal/Compliance explicitly signs off cloud processing & data residency.

---

## 3. Per-Use-Case Requirements, Build Time vs. Hospital Workflow Time

> **Time Assumptions:** *"Build Time"* assumes **complete Context, read-only sample data, and rule owners are already available** (1 focused builder + AI). **"`N = 1`"** = working end-to-end prototype on 1 real/de-identified case; **"`N = 10` Hardening"** = handling real edge cases, `0B` gates, RBAC, audit logs, and UI polish. *"Hospital Workflow Time"* assumes **timely responses** from hospital stakeholders — multiply by **2×–4×** if data/approvals stall.

| UC | Required Hospital Inputs (Context Needed Before Day 1) | Build Time: `N = 1` Prototype *(You + AI)* | Build Time: `N = 10` Hardening *(You + AI)* | Hospital Workflow Time *(Data → Testing → Approval → Training)* | Main Back-and-Forth Risk If Context Is Missing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UC01** MRD Digitalisation | Sample physical case sheet (de-ID), retention policy per record type (MLC, maternity, pediatric, adult), legal-hold rules, RBAC matrix, scanner spec, HIMS UHID link spec, backlog page count | **0.5–1 day** *(software pipeline: upload, hash, index, RBAC, search)* | **1.5–2 days** *(OCR QA queue, retention/legal-hold tags, audit log)* | **2–3 weeks** *(SOP + legal/DPDP sign-off + pilot batch)* **+ 2–6 months ops** *(physical backlog scanning depends on page count & staff!)* | Destroying originals before statutory hold; scanning wrong resolution; mis-tagging UHIDs; confusing backlog ops with software build |
| **UC02** Discharge Summary Automation | 10 de-ID completed cases (raw HIMS + redacted Rx/notes + final signed summaries), dept templates, sign-off chain (Typist→DMO→Consultant), HIMS write-back rule | **1–1.5 days** *(HIMS pull + template + AI draft + edit-lock)* | **2–3 days** *(OCR/Rx flags, negation/allergy/LASA checks, provenance, mobile UI)* | **3–5 weeks** *(clinical validation on 10–30 real cases, Consultant/DMO review, SOP & adoption)* | Undocumented dept templates; handwritten Rx illegibility; doctors rejecting edits or requiring voice/mobile sign-off late |
| **UC03** Centralised OPD Leads (Shivam + ProDoc) | Sample exports/API docs (1 week) from **Shivam** & **ProDoc**, +14-day HIMS visit outcomes, coordinator list, SLA/escalation rules, outreach consent/DND policy | **0.5–1 day** *(ingest, normalize, reversible dedup, dashboard)* | **1.5–2 days** *(auto-sync, assignment, reminders, escalation alerts, funnel)* | **2–4 weeks** *(vendor export access, dedup check, front-office training & adoption)* | Vendor refusing/delaying export API; family shared phone collapsing distinct patients; offline bookings causing double-calling |
| **UC04** IPD-to-OP Post-Discharge Leads | Structured follow-up schema (or 10 legacy discharge summaries), CRM target API, coordinator routing, live HIMS status check (death/readmit/DAMA/LAMA), WhatsApp/SMS template & consent rules | **0.5 day** *(structured extractor + CRM lead push)* | **1–1.5 days** *(legacy free-text parsing, live send-time safety gate, quiet hours, sensitive-dx suppression)* | **2–3 weeks** *(depends on **UC02** or legacy summaries + DND/WhatsApp template approval + coordinator pilot)* | Messaging deceased/readmitted patients (**severe harm**); unapproved WhatsApp/SMS templates; wrong relative-date parsing (`"SOS"` vs `"+5 days"`) |
| **UC05** Patient 360 (UHID) | Read-only schema access across HIMS, CRM, diagnostics, pharmacy, billing; role-based field visibility matrix; merge/unmerge rules (family phone, mother–newborn, MLC) | **1 day** *(UHID timeline view over read-only bridge)* | **2–3 days** *(RBAC masking, break-glass audit, merge/unmerge log, query caching)* | **3–5 weeks** *(multi-dept data verification, IT security & role-permission sign-off)* | Cross-department privacy leaks (front desk seeing sensitive notes); accidental family-phone merges; slow legacy DB queries |
| **UC06** AI Ops Intelligence & Predictive Analytics | Reconciled data feeds from HIMS/CRM/Billing, 1–2 existing manual daily Excel ops reports, exact KPI definitions (ALOS, occupancy, TAT, leakage), alert thresholds | **1 day** *(KPI mart + replicate 1 manual daily report)* | **2–3 days** *(forecasting, threshold alerts, freshness banner, allowlisted NL Q&A)* | **3–6 weeks** *(runs **last**; KPI parity audit against leadership reports + threshold tuning)* | Leadership disagreeing on KPI formulas (e.g., census midnight vs. discharge time); building charts on dirty data |
| **UC07** Discharge Billing Automation | 2–5 de-ID insurance + cash bills with **HIMS/OT/pharmacy indents**, raw tariff/package master, payer med/non-med rules, **timestamped `6h` step log**, GST/credit-note/deposit rules | **0.5–1 day** *(package expansion + med/non-med split + exact-paise diff)* | **2–3 days** *(leakage checks, payer/date-versioned rules, ICU/multi-proc/co-pay edge cases, master cleanse UI)* | **3–6 weeks** *(master data cleansing with Billing head, parallel shadow billing, TPA validation)* | Discovering late that 4h of the `6h` is **external TPA query lag** (not internal prep); uncleaned duplicate item codes; missed GST/room-rent deduction rules |

### Build Time Summary vs. Calendar Timeline (All 7 Use Cases)
| Metric | Clean Context First *(Target)* | Missing / Slow Context *(Typical Reality)* |
| :--- | :--- | :--- |
| **Active Software Build (`N = 1` prototypes, UC01–UC07)** | **~5–7 working days** *(~1 day/UC)* | **~15–25 working days** *(constant rework)* |
| **Production Hardening (`N = 10` + Gates + RBAC + UI)** | **~12–18 working days** *(~2–3 wks focused)* | **~30–50 working days** |
| **Hospital Data, Vendor Access, Approvals & Training** | **~8–16 weeks** *(parallelised in 4 phases; up to 17–19 wks if UC06 starts after Wk 13)* | **~5–9+ months** |
| **UC01 Legacy Physical Backlog Scanning** | **2–6 months ops** *(depends on box/page count)* | **6–12+ months** |

---

## 4. Recommended Phased Calendar (Parallelising Approvals With Build)

```mermaid
flowchart LR
    P0["Weeks 1–2<br/>Phase 0: Context Lock<br/>System + AI plan + Samples<br/>HIMS/Shivam/ProDoc access"]
    P1["Weeks 3–6<br/>Phase 1: UC07 + UC03<br/>Billing rules & OPD Leads<br/>(N=1 → N=10 shadow run)"]
    P2["Weeks 6–10<br/>Phase 2: UC02 → UC04<br/>Discharge Summary + Auto-Leads<br/>(Doctor sign-off + Safety gates)"]
    P3["Weeks 9–13<br/>Phase 3: UC05 + UC01 Pilot<br/>Patient 360 + MRD day-forward<br/>(Backlog scanning continues)"]
    P4["Weeks 12–16<br/>Phase 4: UC06<br/>Ops Intelligence & Forecasts<br/>(KPI parity + Alerts)"]

    P0 --> P1 --> P2 --> P3 --> P4
```

*Note: Physical MRD scanning (`UC01` backlog) runs as a separate staffed operations stream starting once Phase 3 SOPs & legal-hold policies are signed off.*

---

## 5. Total Whole-Program Cost Estimate for the Hospital (INR)

### A. One-Time Capital Expenditure (CapEx)
| Item | Qty / Scope | Cost Range (INR) | Status |
| :--- | :--- | :--- | :--- |
| **Dedicated Server / Build Node (CPU baseline)** | 1× 32–64 GB RAM, 2 TB NVMe, RAID/backup drive | **₹55,000 – ₹1,10,000** *(₹0 if existing)* | Estimate |
| **On-Prem AI GPU Upgrade (Recommended for UC01/UC02/UC04/UC06)** | 1× refurbished/used `RTX 3090 24 GB` + PSU/cooling upgrade *(main UPS budgeted separately below)* | **₹55,000 – ₹90,000** *(GPU itself ₹42k–₹66k)* | Verified GPU range / Estimate PSU+cooling |
| **High-Speed Duplex MRD Scanner (UC01)** | 1× **Ricoh/Fujitsu fi-8170** (70 ppm / 140 ipm, 10k sheets/day) | **₹55,000 – ₹75,000** *(retail MRP up to ₹1.06L)* | Verified India B2B/retail range |
| **Backup NAS / Encrypted External Storage (MRD + DB backups)** | 8–16 TB mirrored NAS + offline backup | **₹35,000 – ₹75,000** | Estimate |
| **UPS / Surge Protection (Server + Scanner)** | 2–3 kVA online UPS | **₹18,000 – ₹35,000** | Estimate |
| **HIMS / Shivam / ProDoc Vendor Export / API Setup** | One-time vendor fee *(if vendors charge for DB views/API)* | **₹0 – ₹1,50,000+** | **TBD** *(vendor quote)* |
| **Software Build / Implementation / Consulting Fee** | Your engineering & delivery engagement | **TBD** *(quoted separately)* | **TBD** *(user decision)* |

### B. Recurring Operating Expenditure (OpEx — Monthly)
| Item | Notes | Monthly Cost (INR) | Status |
| :--- | :--- | :--- | :--- |
| **Builder AI Subscription (Build Phase Only — e.g. 3–4 months)** | Google AI Ultra 20× (~₹19,500/mo) *(or ₹6,500/mo base)* — **cancel or downgrade after build finishes!** | **₹19,500 / mo** *(during build)*; **₹0–₹6,500/mo** *(maintenance)* | Verified India pricing |
| **Optional Business AI Seats (Staff Productivity)** | Only if hospital buys Gemini Team seats (e.g., 2–5 users × ~₹1,800–₹2,600/mo equiv., annual, +18% GST) | **₹0 – ₹13,000 / mo** | Verified list tiers |
| **Runtime AI Tokens (If On-Prem GPU)** | Local open-weight `HG` inference on hospital LAN | **₹0 / mo** *(electricity ~₹1,500–₹3,500/mo est.)* | Estimate |
| **WhatsApp Business / SMS Outreach (UC03/UC04)** | Dependent on lead volume & BSP template rates | **₹2,000 – ₹10,000 / mo** | Estimate *(TBD volume)* |
| **MRD Scanning Manpower (UC01 Backlog Ops Only)** | 1–2 temp scanning operators while clearing backlog *(stop once cleared)* | **₹15,000 – ₹35,000 / mo** *(per operator)* | Estimate *(duration = backlog size)* |
| **Backup Cloud Vault / Offsite Encrypted Backup (Optional)** | Encrypted DB + metadata backup (non-raw PHI or India-region) | **₹1,500 – ₹5,000 / mo** | Estimate |
| **Support / AMC (Post-Launch Maintenance)** | Optional monthly SLA & rule updates | **TBD** *(quoted separately)* | **TBD** |

### C. Three Whole-Program Budget Scenarios (12-Month Hardware + Software/AI Cost, *Excl. Implementation Fee & GST Where Noted*)

| Scenario | Exact Line-Item Basis | One-Time CapEx | 12-Month Recurring OpEx | **12-Month Total (Excl. Dev Fee)** |
| :--- | :--- | :--- | :--- | :--- |
| **Tier A — Lean Pilot** *(UC07 + UC03 on existing PC/server)* | Existing server (`₹0`) + optional backup disk (`₹0–₹25k`); build AI `3 mo × ₹19.5k` (`₹58.5k`) + optional maint. `0–9 mo × ₹6.5k` (`₹0–₹58.5k`) + light WA/SMS (`₹24k–₹48k`) + optional backup (`₹0–₹24k`) | **₹0 – ₹25,000** | **₹82,500 – ₹1,89,000** | **₹0.83L – ₹2.14L** |
| **Tier B — Recommended Full On-Prem Sovereign** *(UC01–UC07, 100% PHI in LAN)* | Server (`₹55k–₹1.10L`) + `RTX 3090`/PSU/cooling (`₹55k–₹90k`) + `1× fi-8170` (`₹55k–₹75k`) + NAS (`₹35k–₹75k`) + UPS (`₹18k–₹35k`); build AI `4 mo` (`₹78k`) + maint. `8 mo` (`₹0–₹52k`) + power (`₹18k–₹42k`) + WA/SMS (`₹24k–₹96k`) + 1 MRD op `6 mo` (`₹90k–₹1.50L`) + backup (`₹18k–₹42k`) | **₹2.18L – ₹3.85L** | **₹2.28L – ₹4.60L** | **₹4.46L – ₹8.45L** *(+ vendor API fee if any)* |
| **Tier C — Multi-Dept / Heavy MRD Scale** *(2× scanners, 2× MRD ops, higher redundancy)* | High-spec server (`₹1.10L–₹1.90L`) + `2× 24 GB GPU` (`₹1.10L–₹1.80L`) + `2× fi-8170` (`₹1.10L–₹1.50L`) + NAS (`₹60k–₹1.10L`) + online UPS (`₹30k–₹55k`); build AI `4 mo` (`₹78k`) + maint. `8 mo` (`₹52k`) + 5 org seats (`₹1.08L–₹1.56L`) + power (`₹36k–₹72k`) + WA/SMS (`₹60k–₹1.20L`) + 2 MRD ops `9 mo` (`₹2.70L–₹4.50L`) + backup (`₹36k–₹60k`) | **₹4.20L – ₹6.85L** | **₹6.40L – ₹9.88L** | **₹10.60L – ₹16.73L** *(+ vendor API fee if any)* |

> **Sub-Range & Year-2 Steady-State Note:**
> - Tiers A/B/C intentionally use mid-market sub-ranges of §5B (e.g., MRD operator `₹15k–₹25k/mo` vs. `₹35k` metro ceiling; WA/SMS `₹2k–₹8k` vs. `₹10k`; backup `₹1.5k–₹3.5k` vs. `₹5k`; `5` org seats at Team Std `₹1.8k`–Enterprise Std `₹2.6k/mo`, excl. Plus `₹4.4k`).
> - **Year-2 Steady-State OpEx (Tier B estimate, post-build & post-backlog):** **`~₹0.60L – ₹2.58L / yr`** (`electricity + WA/SMS + encrypted backup + optional ₹0–₹6.5k/mo maintenance AI` — excl. AMC/dev fee).
>
> **Important Note on GST, Ops & Exclusions:**
> - **18% GST is a real cash cost for most Indian hospitals:** Because core healthcare services are generally GST-exempt, hospitals often **cannot recover full Input Tax Credit (ITC)** on IT hardware, scanners, and corporate SaaS *(e.g., +₹39k–₹69k cash impact on Tier B CapEx alone — confirm with the hospital's CA)*.
> - **Additional real-world items to budget / confirm:** **Linux LTS (`₹0`) vs. Windows Server CALs**; **RAID-1 mirrored NVMe / ECC RAM & defined RPO/RTO backups**; **Tier C power/cooling** (`1200W–1600W` PSU, spaced PCIe slots, `≥3 kVA` online UPS); **MRD scanner consumables** (`fi-8170` roller kits, de-stapling/fragile-slip prep & ~5–10% re-scan QA); **India TRAI DLT / SMS & Meta WhatsApp template approval lead time (`1–2 wks`)**; **annual HIMS API AMC** (if charged); and **VAPT/SSL/VPN security audit + post-launch patch/support ownership**.
> - **Not included above:** Your **consulting/implementation fee**, **unquoted HIMS/Shivam/ProDoc vendor charges**, **physical shelving/shredding for MRD**, and **clinical/billing staff internal time** during testing & training.
> - **Cost Discipline:** Using **deterministic `0B` rules first** + a **compact right-sized `24 GB` on-prem `HG` server** avoids paying for oversized enterprise GPU clusters and ongoing per-token SaaS bills. *(Actual savings vs. vendor alternatives should be compared only after obtaining competing hospital quotes.)*

---

## 6. One-Page "Context Lock" Checklist (Sign Off Before Day 1)

Completing these **7 items before starting** prevents most back-and-forth rework:
1. **Named Owners** for each active UC (Billing Head, Medical Superintendent/DMO, Front Office/CRM Head, MRD Head, IT Owner, Compliance/Legal).
2. **Pilot Order** confirmed (`UC07` → `UC03` → `UC02` → `UC04` → `UC05`/`UC01` → `UC06`, or hospital's preferred #1).
3. **System Access & Vendor Letter:** Read-only DB view / API / scheduled export access to **HIMS**, **Shivam**, **ProDoc**, and **Billing** (with clear yes/no on vendor fees).
4. **Hosting & DPDP Decision:** On-prem LAN only vs. approved India-region cloud DPA/ZDR for runtime; confirmation that **Google AI Ultra is strictly for building on non-PHI/de-ID inputs**.
5. **De-Identification Responsibility:** Named hospital person who redacts `N = 1` sample data (including handwritten image stickers/stamps/phones) before builder testing.
6. **UC07 `6h` Decomposition:** Timestamped breakdown of `clinical clearance → indent freeze → bill draft → med/non-med split → TPA submit → query/approval → gate pass` + payer mix (cash / private TPA / govt schemes).
7. **Server & AI Provisioned:** Ready LAN build node + active builder AI subscription + agreed acceptance criteria (`N = 1` parity → `N = 10` pilot → go-live).
