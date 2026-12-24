# Context — Initial Analysis (Hospital AI & Digital Transformation)

> **Source of Truth (This Cycle):** 5-slide deck *"Hospital AI & Digital Transformation — Consolidated use cases: problem, proposed solution and expected outcomes"* provided on `2026-12-24`.
> **Operating State:** `Context` gathered from slides + local prior draft; **`Direction` required (`STOP_AND_ASK`)** before designing production integrations or writing feature code.

---

## 1. What We Know (Confirmed From the 5-Slide Deck)

### Scope
Seven consolidated hospital transformation use cases spanning **medical records, clinical documentation, lead conversion, patient unification, operational analytics, and discharge billing**:
1. **UC01:** MRD – Medical Records Digitalisation
2. **UC02:** Discharge Summary Automation
3. **UC03:** Centralised OPD Leads Management & OP Conversion Dashboard
4. **UC04:** IPD-to-OP Conversion – Automated Post-Discharge Lead Generation
5. **UC05:** Patient 360 – Unified Patient Journey Dashboard
6. **UC06:** AI-Based Hospital Operational Intelligence & Predictive Analytics
7. **UC07:** Discharge Billing Automation

### Systems & Identifiers Explicitly Named
- **HIMS** — Hospital Information Management System (clinical/operational core referenced in UC01, UC02, UC05, UC06)
- **CRM** — Customer Relationship / Lead Management system (referenced in UC04, UC05, UC06)
- **Shivam** & **ProDoc** — platforms where OPD leads are currently scattered (referenced in UC03)
- **UHID** — Unique Health Identification key used to unify patient records (referenced in UC05)
- **DPDP** — applicable Digital Personal Data Protection & record-retention compliance requirement (referenced in UC01)

### Quantified Metrics Present in the Deck
Only **UC07 (Discharge Billing Automation)** contains concrete baseline and target numbers:
- **Insurance billing TAT:** `6 hours` → **`10 minutes`** (`36×` reduction target)
- **Cash billing TAT:** `1.5 hours` → **`10 minutes`** (`9×` reduction target)
- **Billing accuracy target:** `"near 100%"`

**UC01–UC06** carry **qualitative** outcomes only in this deck (no baseline volumes, TATs, backlog counts, conversion rates, or bed counts are given).

---

## 2. Dependency Map (Why These Are One Connected System, Not 7 Silos)

```mermaid
flowchart LR
    subgraph Sources["Existing Hospital Systems"]
        HIMS["HIMS (OPD/IPD/Labs/Rx)"]
        SHIVAM["Shivam (OPD Leads)"]
        PRODOC["ProDoc (OPD Leads)"]
        BILL["Billing / Tariff Master"]
        PAPER["Physical MRD Case Sheets"]
    end

    subgraph Spine["Shared Foundation (UHID + Read-Only Bridge)"]
        ID["UHID Identity & Matching"]
        CRM["Centralised CRM / Lead Queue"]
    end

    PAPER --> UC01["UC01: MRD Digitalisation"]
    HIMS --> ID
    HIMS -->|"OT/pharmacy/nursing indents & payer meta"| UC07["UC07: Discharge Billing Automation"]
    BILL --> UC07
    SHIVAM --> UC03["UC03: OPD Leads & Conversion"]
    PRODOC --> UC03
    ID -.->|"Reconcile booked/visited"| UC03
    UC03 --> CRM

    HIMS --> UC02["UC02: Discharge Summary Automation"]
    UC02 -->|"Structured follow-up advice"| UC04["UC04: IPD-to-OP Lead Gen"]
    HIMS -->|"Live status check at send time"| UC04
    ID -.-> UC04
    UC04 --> CRM

    ID --> UC05["UC05: Patient 360 (UHID)"]
    UC01 -->|"Historical archives"| UC05
    UC02 --> UC05
    CRM --> UC05
    UC07 --> UC05

    UC05 --> UC06["UC06: Ops Intelligence & Predictive AI"]
    UC07 --> UC06
    CRM --> UC06
```

### Key Architectural Takeaways
1. **`UHID` + Read-Only Data Spine is prerequisite #1** for UC03, UC04, UC05, and UC06.
2. **UC02 → UC04 is a direct multiplier:** once UC02 outputs structured, doctor-approved discharge summaries (with explicit OPD review, radiology, and pharmacy follow-up dates), **UC04** becomes mostly deterministic structured extraction into the CRM queue rather than scraping messy free-text PDFs.
3. **Discharge Speed depends on *both* UC02 and UC07:** speeding up the clinical summary (UC02) without fixing `6h` insurance billing (UC07) still leaves patients waiting in beds — and vice versa.
4. **UC07 is largely deterministic `0B` engineering first, AI second:** master data cleansing, package expansion, medical/non-medical item classification rules (with auditability for insurance submissions), and leakage checks should not rely on free-form LLM guessing.
5. **UC06 comes last chronologically (not first):** predictive analytics and automated alerts only work reliably *after* HIMS, CRM (UC03/UC04), Billing (UC07), and Patient 360 (UC05) supply clean, reconciled data.

---

## 3. Cross-Walk vs. Prior Local Draft (`hospital-workflows-demo`)

An earlier, non-git HTML draft exists in the workspace (`hospital-workflows-demo/hospital-5-usecases-proposal.html`, 5 use cases). It has **not** been modified. Note: that draft also floated a temporary zero-training cloud *"Organization AI"* bridge before on-prem GPU — treat that as an open DPDP decision, not an approved default. Here is how the two compare:

| New 5-Slide Deck (7 UCs) | Prior 5-UC HTML Draft | Relationship & Status |
| :--- | :--- | :--- |
| **UC01** MRD Digitalisation | *(Not present)* | **New** in 7-slide deck |
| **UC02** Discharge Summary Automation | Old UC02 (*3-role Typist → DMO → Consultant + Vision AI from handwritten Rx*) | **Same core problem.** Note: old draft claims (`~20% HMS / ~80% handwritten`, `~30 min typing`, `4-hr paper chase → 5-min sign-off`) are **NOT** in the new deck — treat as *unconfirmed prior assumptions* until verified. |
| **UC03** Centralised OPD Leads (Shivam + ProDoc) | Old UC04 (*HMS + Lead Management Bridge*) | **Refined & named** — new deck explicitly names **Shivam** and **ProDoc**. |
| **UC04** IPD-to-OP Post-Discharge Lead Gen | *(Not present)* | **New** in 7-slide deck (natural downstream of UC02 + UC03). |
| **UC05** Patient 360 (UHID) | Old UC05 (*Phased Unified Hospital UI*) | **Aligned** — unified single-screen view keyed on **UHID**. |
| **UC06** AI Ops Intelligence & Predictive Analytics | *(Not present)* | **New** in 7-slide deck. |
| **UC07** Discharge Billing Automation | Old UC01 (*Package-Driven Smart Billing, Excel-first*) | **Significantly expanded** — new deck adds Insurance `6h` & Cash `1.5h` → `10m`, manual med/non-med segregation, and revenue leakage. Old draft (`~20 min → <3 min`) may reflect a narrower sub-step (clerk entry time) — must confirm. |
| *(Cross-cutting infra)* | Old UC03 (*In-House Sovereign Physical AI / on-prem hardware*) | **Dropped as a standalone use case** in the 7-slide deck, but still relevant as a **cross-cutting DPDP/hosting architecture choice** across UC01, UC02, UC04, and UC06. |

---

## 4. What Is Unknown (Do Not Guess)

1. **System ownership & integration mode:** Which HIMS vendor is used? Do we have read-only SQL views, REST/FHIR APIs, or only scheduled CSV/Excel exports? What are the exact roles/APIs of **Shivam** and **ProDoc** (both lead sources, or is one a booking/EMR portal)?
2. **Real baselines for UC01–UC06:** Monthly discharge count, physical MRD backlog volume, current discharge summary TAT, current OPD lead volume & enquiry-to-appointment rate, bed count & departments, number of care coordinators.
3. **UC07 insurance vs. cash scope:** Does the `6h` insurance TAT include **TPA / insurer pre-auth & approval waiting time** (external latency we can't shrink to `10m` with software alone), or strictly **internal hospital bill preparation time**?
4. **Data sensitivity & hosting boundary:** Must all patient data stay strictly **on-premises** (LAN), or is an India-region VPC / Zero-Data-Retention API approved under the hospital's DPDP posture?
5. **Handwritten vs. digital inputs (UC02 & UC01):** What share of discharge data is already structured inside HIMS vs. scanned/handwritten case sheets? Are multiple languages or doctor shorthand involved?
6. **Regulatory / retention specifics (assumed India context pending confirmation):** Exact payer/compliance regime (e.g., private TPA/IRDAI vs. PM-JAY/CGHS/ECHS, NABH/Clinical Establishments Act/DPDP) and retention periods per record type (medico-legal, maternity, pediatric, adult IPD) — must be signed off by the hospital's compliance/MRD head.
7. **Is the hospital the same site as `hospital-workflows-demo`?** Must confirm before reusing any workflow assumptions or visual assets.
