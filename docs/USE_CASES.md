# Use Cases 01–07 — Detailed Breakdown & `0B` vs. AI Split

Each entry quotes the **exact intent** of the 5-slide source deck, then maps Clover's **`0B` deterministic layer first → AI layer only where needed**, key risks, and a proposed **`N = 1` real test** before scaling.

---

## UC01 — MRD – Medical Records Digitalisation
- **Problem (Deck):** Physical case sheets occupy significant storage space. Manual retrieval is time-consuming, with backlogs in record maintenance and limited accessibility of historical patient data.
- **Proposed Solution (Deck):** Digitise physical medical records through scanning, indexing and patient-wise tagging. Integrate with HIMS and enable searchable digital archival with appropriate retention and access controls.
- **Expected Outcomes (Deck):**
  - Reduce physical storage requirements.
  - Faster retrieval of medical records.
  - Clear existing backlogs.
  - Improve data accessibility for audits and analysis for research and trend analysis.
  - Support applicable DPDP and record-retention requirements.
- **`0B` Deterministic Layer:** File naming, original-scan SHA-256 checksums (original scan stays authoritative over OCR text), barcode/UHID folder binding, RBAC access logs, immutable audit trails, retention-schedule tagging + **legal-hold freeze** (blocks DPDP erasure/destruction), separation of **day-forward intake** vs. legacy backlog, PDF/A archival storage, and **de-identification + ethics approval gate** before any research/trend reuse.
- **AI / Vision Layer (Only Where Needed):** OCR / handwriting layout indexing for legacy unindexed sheets, document-type classification (lab vs. discharge vs. consent vs. Rx), confidence scoring that flags low-legibility pages for human QA.
- **Key Risks:** Mis-indexing under the wrong UHID (clinical/legal error), illegible handwriting, medico-legal retention rules (cannot destroy originals before statutory approval), DPDP access-control gaps.
- **Proposed `N = 1` Probe:** Scan **1 complete physical IPD case sheet** → tag by UHID + doc types → verify legibility, searchability, access log, and retention metadata with MRD staff.

---

## UC02 — Discharge Summary Automation
- **Problem (Deck):** Manual typing and preparation of discharge summaries result in prolonged TAT, increased administrative workload and delays in patient discharge.
- **Proposed Solution (Deck):** Introduce AI-assisted discharge summary generation by consolidating relevant clinical information from HIMS. Implement standardised templates with doctor review and approval.
- **Expected Outcomes (Deck):**
  - Reduce discharge summary TAT.
  - Minimise manual typing.
  - Improve documentation accuracy and standardisation.
  - Enable quicker delivery of summaries.
  - Facilitate faster patient discharge.
- **`0B` Deterministic Layer:** Pulling structured demographics, admission/discharge dates, vitals, lab tables, and procedures from HIMS; department-specific template slots; versioned approval state machine (`Draft → Review → Approved → Locked`) with **edit-lock** (AI re-runs never overwrite doctor edits) & **source-line provenance**; mandatory-field validation; exact-number & drug-dose cross-check against source values; plus explicit **`0B` / doctor checklist flags** for **negation flips, allergies, laterality, look-alike/sound-alike (LASA) handwritten drug names, route/frequency (`IV`/`PO`, `OD`/`BD`), and home-vs-discharge med reconciliation**.
- **AI / Vision Layer (Only Where Needed):** Narrative synthesis from scattered progress notes / optional handwritten Rx OCR; drafting structured **follow-up advice** (directly feeding **UC04**); flagging missing/conflicting entries for doctor review.
- **Key Risks:** Clinical hallucination (wrong dose, allergy, negation, or laterality) — **mandatory human doctor sign-off is non-negotiable**; medico-legal traceability; HIMS write-back friction.
- **Proposed `N = 1` Probe:** Confirm **who de-identifies** the sample first (explicitly redacting handwritten sticker/name/phone/stamp **pixels**, not just text). Pick **1 de-identified completed IPD case** → generate structured draft from its HIMS data (+ redacted bedside notes if paper) → diff every clinical fact/dose/date/negation/route against the signed real summary with a doctor.

---

## UC03 — Centralised OPD Leads Management & OP Conversion Dashboard
- **Problem (Deck):** OPD leads are scattered across multiple platforms, including **Shivam** and **ProDoc**, resulting in fragmented information, inconsistent follow-ups and missed conversion opportunities.
- **Proposed Solution (Deck):** Develop a centralised dashboard integrating leads from Shivam and ProDoc. Assign leads to care coordinators and introduce automated follow-up reminders, escalation alerts and conversion tracking.
- **Expected Outcomes (Deck):**
  - Single platform for all OPD leads.
  - Improve lead tracking and accountability.
  - Reduce missed enquiries.
  - Improve enquiry-to-appointment conversion.
  - Enable real-time conversion monitoring.
- **`0B` Deterministic Layer:** Ingestion adapters (Shivam, ProDoc), phone/UHID normalisation & **human-reversible deduplication** (a shared family phone calling for two specialties must not collapse into 1 lead), round-robin/specialty assignment rules, SLA timers, automated reminders/escalation triggers, funnel metrics (enquiry → contacted → booked → visited).
- **AI Layer (Optional / Later):** Call/message note summarisation or intent classification once basic tracking works cleanly.
- **Key Risks:** Duplicate leads across Shivam/ProDoc causing double-calling patients; ambiguous consent for outreach (DPDP); vendor API/export limits; stale status sync (lead books offline but still gets chased).
- **Proposed `N = 1` Probe:** Ingest **1 day's (or 1 week's) de-identified export** from Shivam + ProDoc → normalize/dedup → reconcile against a **`+14-day` HIMS OPD visit window** (same-day matching undercounts conversion) → inspect match rate and edge cases.

---

## UC04 — IPD-to-OP Conversion – Automated Post-Discharge Lead Generation
- **Problem (Deck):** Follow-up recommendations generated during inpatient discharge, including **OPD reviews, radiology investigations and pharmacy requirements**, are not systematically captured and tracked as actionable leads.
- **Proposed Solution (Deck):** Automatically identify follow-up recommendations from discharge advice and summaries. Generate leads in CRM, assign them to respective care coordinators and trigger reminders based on recommended follow-up dates.
- **Expected Outcomes (Deck):**
  - Improve IPD-to-OP conversion.
  - Ensure adherence to recommended follow-ups.
  - Reduce missed appointments and investigations.
  - Improve continuity of patient care.
  - Increase utilisation of hospital services.
- **`0B` Deterministic Layer:** Structured follow-up schema (`type ∈ {OPD_REVIEW, RADIOLOGY, PHARMACY, LAB}`, `specialty/test`, `due_date`, `source_summary_id`, `priority`), CRM lead creation with idempotency key (no duplicate reminders), date-based reminder scheduling, cancellation check if patient already booked/completed visit in HIMS.
- **AI Layer (Only Where Needed):** Extraction of follow-up items **from legacy free-text discharge summaries** (once **UC02** enforces structured templates, this drops close to zero ambiguity).
- **Key Risks:** Wrong follow-up date parsing (e.g., `"review in 5 days"` vs `"SOS"`); harassing patients who were readmitted, deceased, or left DAMA/LAMA/transferred out; missing coordinator capacity causing unworked lead backlog; sensitive-diagnosis disclosure in automated messages.
- **Mandatory `0B` Send-Time Safety Gate:** Re-check **live HIMS status *at send time*** (not just approval time) for deceased / readmitted / DAMA / LAMA / transfer-out / already-booked; enforce **consent/opt-out/DND**, **quiet-hours throttling**, and **sensitive-diagnosis suppression** (never name oncology/psych/HIV/STD tests in automated SMS/WhatsApp).
- **Proposed `N = 1` Probe:** Run **1 de-identified discharge summary** through extraction → verify OPD/radiology/pharmacy items & dates → confirm idempotent CRM lead creation and every send-time safety gate condition.

---

## UC05 — Patient 360 – Unified Patient Journey Dashboard
- **Problem (Deck):** Patient information is distributed across multiple systems and departments, making it difficult to obtain a consolidated view of the patient's complete journey and interaction history.
- **Proposed Solution (Deck):** Integrate relevant information from HIMS, CRM and other operational systems using **UHID**. Provide a single view of OPD, IPD, diagnostics, pharmacy, billing, feedback and follow-up history.
- **Expected Outcomes (Deck):**
  - Unified view of the patient journey.
  - Improve interdepartmental coordination.
  - Enable personalised patient engagement.
  - Identify pending follow-ups.
  - Improve patient experience and retention.
- **`0B` Deterministic Layer:** Read-only federation keyed on `UHID` (with deterministic fallback linkage rules + confidence flag for pre-UHID CRM phone matches), chronological timeline assembly, role-based field visibility (front desk must NOT see restricted clinical notes; billing does not need full psychiatric/sensitive history).
- **AI Layer (Optional / Later):** Brief read-only visit timeline summary for doctors/coordinators strictly grounded with citations to source records.
- **Key Risks:** Wrong patient merge (**shared family phone**, **mother–newborn records**, **unidentified/emergency MLC → permanent UHID merge** — require append-only merge/unmerge audit logs); privacy leakage across staff roles (DPDP least-privilege violation + **break-glass clinician access audit**); slow fan-out queries across legacy DBs.
- **Proposed `N = 1` Probe:** Render **1 synthetic/de-identified patient's complete journey** across HIMS + CRM + Billing + Diagnostics using `UHID` — specifically test a **shared-family-phone** case and a **mother–newborn / MLC merge** edge case.

---

## UC06 — AI-Based Hospital Operational Intelligence & Predictive Analytics
- **Problem (Deck):** Operational data is scattered across departmental systems, with significant dependency on manual reporting and limited predictive insights into resource utilisation and operational bottlenecks.
- **Proposed Solution (Deck):** Integrate data from HIMS, CRM, billing and other systems. Develop AI-powered dashboards for trend analysis, predictive reporting and automated alerts against operational targets.
- **Expected Outcomes (Deck):**
  - Real-time operational visibility.
  - Identify bottlenecks proactively.
  - Improve resource and bed utilisation.
  - Reduce manual reporting.
  - Enable data-driven operational planning.
- **`0B` Deterministic Layer:** Clean star-schema/data mart fed by HIMS + CRM + Billing, exact KPI formulas (ALOS, bed occupancy, OPD→IPD/IPD→OP conversion, discharge/billing TAT, AR/leakage), **visible data-freshness banner** (never label stale exports "Real-time"), threshold alerting, and lightweight CPU statistical/conformal time-series forecasting (latency measured during pilot).
- **AI Layer (Only Where Needed):** Natural-language Q&A strictly locked to **allowlisted semantic KPI views + read-only DB role + timeout/row limit** (never arbitrary LLM SQL over base PHI tables or free-form number invention), plus anomaly narratives linked to exact underlying records.
- **Key Risks:** Building dashboards on dirty/unreconciled source data produces confident-looking wrong decisions; alert fatigue if thresholds aren't calibrated to real ops capacity; premature scope before UC03/UC05/UC07 data pipelines stabilise.
- **Proposed `N = 1` Probe:** After data feeds exist, automate **1 single recurring manual daily ops report** (e.g., bed occupancy + pending discharges + discharge billing TAT) and verify exact parity against the hospital's manual sheet before adding predictions.

---

## UC07 — Discharge Billing Automation *(Strongest Quantified ROI in Deck)*
- **Problem (Deck):** High manual intervention in discharge billing leads to prolonged TAT, billing inaccuracies, and potential revenue leakage.
- **Current Process (Deck):**
  - Insurance billing TAT: **`6 hours`**
  - Cash billing TAT: **`1.5 hours`**
  - Manual entry of individual line items.
  - Manual segregation of medical and non-medical items for insurance submissions.
  - Limited visibility into revenue leakage.
- **Process Improvement (Deck):**
  - Cleanse and standardise billing master data.
  - Introduce predefined package-based billing.
  - Automate medical and non-medical item segregation.
  - Reduce manual data entry and streamline bill generation.
- **Expected Outcomes (Deck):**
  - Reduce billing TAT to **`10 minutes`** for both insurance and cash patients.
  - Achieve near `100%` billing accuracy.
  - Prevent and identify revenue leakage.
  - Reduce manual workload and improve operational efficiency.
  - Enable faster and more accurate insurance claim processing.
- **`0B` Deterministic Layer (Core Value — Rules & Arithmetic First):**
  - Cleansed canonical item/service/consumable master with stable codes + tariff/room-category multipliers.
  - Package definition engine handling inclusions, exclusions, quantity caps, upgrade/add-on rules, and **edge cases** (ICU/complication conversion, bilateral/multi-procedure rules, room-rent proportionate deduction, co-pay, GST, credit notes, and deposits).
  - Deterministic payer-rule medical vs. non-medical classification table (assumed Indian payer/IRDAI-style context pending confirmation), keyed by **`(payer_id, effective_date, tariff_version)`**, versioned and auditable.
  - **Revenue leakage rules** (unbilled OT/consumables/implants/ward days cross-checked against HIMS/nursing/pharmacy indents).
  - Exact decimal/integer-paise arithmetic (zero floating-point rounding drift!) + audit diff output + clear boundary between **draft bill generation** vs. **statutory GST invoice numbering/write-back**.
- **AI Layer (Narrow & Assisted Only):** One-time mapping/fuzzy-dedup suggestions during **initial master data cleansing** (reviewed and locked by Billing head — never unreviewed live pricing) + anomaly hints for unmapped new consumables.
- **Key Risks:** **External insurer/TPA approval wait time** is outside internal billing prep — verify whether `6h` measures internal prep only or includes TPA turnaround! Also wrong tariff/package rules or unmapped consumables can cause claim rejections or revenue loss.
- **Proposed `N = 1` Probe:** Take **1 de-identified completed insurance bill + 1 cash bill** (with raw line items, **HIMS/OT/pharmacy indents**, package tariff, and **timestamped step log**: *clinical clearance → indent freeze → bill draft → med/non-med split → TPA submit → query/approval → gate pass*) → run through deterministic package + med/non-med rule engine → diff every line item and total rupee against the final approved bill.
