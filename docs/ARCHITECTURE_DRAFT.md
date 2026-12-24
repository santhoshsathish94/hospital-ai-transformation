# Architecture Draft (Hypothesis — Pending Context Verification)

> **Status:** Draft only. Do **not** commit to cloud/on-prem hardware, vendor connectors, or frameworks until `docs/CONTEXT.md` §4 unknowns are answered by the Human Architect.

## Guiding Principles (Clover Alignment)
1. **Zero disruption to live HMS:** Start read-only alongside HIMS, Shivam, ProDoc, and Billing — no big-bang replacement.
2. **Deterministic `0B` core first ("walk with legs"):** Billing arithmetic, package rules, med/non-med segregation, UHID matching, SLA timers, exact-number verification, access control, and KPI formulas run deterministically in code with unit tests — **never** inside free-form LLM prompts.
3. **Narrow, human-in-the-loop AI where it actually helps:** Handwriting OCR/indexing (UC01), clinical draft synthesis with mandatory doctor sign-off (UC02), free-text follow-up extraction (UC04), master-data cleansing suggestions (UC07), and grounded ops anomaly narratives (UC06).
4. **Own Your Boundary (DPDP-first):** Patient PHI/PII stays inside the hospital's approved boundary (on-prem LAN or explicitly approved Indian VPC/ZDR boundary) with strict RBAC, secret/PHI redaction in logs, immutable audit trails, and least-privilege views per role.
5. **Turtle Cycle (`N = 1 → N = 10 → Scale`):** Prove **1** real/anonymised end-to-end case before running a `10`-case pilot to harden `0B` validation gates, and size servers only from measured throughput.
6. **UI Default (when UI is built):** Light Clover botanical theme (`#faf8f2`, `#132018`, `#1b5e46`, golden 5-petal clover SVG), clean desktop + tablet/mobile usability for hospital staff.

---

## Logical Layers

```mermaid
flowchart TB
    UI["Role-Scoped Web UI (Light Clover Theme)<br/>Billing · Doctors/DMO · Care Coordinators · MRD · Ops Leadership"]

    subgraph Edge["Edge / Deterministic 0B Layer"]
        GATE0["Client-Side 0B Edge Gate<br/>(e.g., clover-gates.wasm / schema + PHI check)"]
        RULES["Rules & Engines<br/>Package Billing · Med/Non-Med · Leakage<br/>Follow-up Schema · Dedup · RBAC · Audit"]
        GATES["0B Verification Gates<br/>Exact-Number Check · Non-Digit Clinical Flags<br/>Live Send-Time Outreach Safety Guard"]
    end

    subgraph AI["Optional / Scoped AI Layer (Only Where Needed)"]
        OCR["Document OCR & Classification (UC01, UC02)"]
        DRAFT["Structured Clinical Drafting & Extraction (UC02, UC04)"]
        FORECAST["Statistical/Conformal Forecasting & Q&A (UC06)"]
    end

    subgraph Data["Persistent Integration & Data Layer (Candidate: SQLite FTS5 N=1 → PostgreSQL MVCC Scale)"]
        BRIDGE["Read-Only Connectors<br/>HIMS · Billing · Shivam · ProDoc · Scanned MRD"]
        SPINE["Canonical UHID Graph, Audit Logs & Ops Data Mart"]
        CORRECTS["Append-Only Human Corrections Loop<br/>(corrects-graph → rules & regression tests)"]
        OBS["Live Observability<br/>Connector Staleness · SLA Breach · Queue Depth · Audit Parity"]
    end

    UI --> GATE0
    GATE0 --> RULES
    RULES --> AI
    RULES --> BRIDGE
    AI --> GATES
    GATES --> CORRECTS
    BRIDGE --> SPINE
    SPINE --> OBS
```

---

## Suggested Non-Disruptive Phasing (Subject to Human Direction)

| Phase | Focus | Why This Order | Exit Gate |
| :--- | :--- | :--- | :--- |
| **Phase 0** *(Now)* | Context closure + pick **1** `N = 1` pilot | Avoids building against guessed HIMS/vendor interfaces or unmeasured baselines | Human Architect answers `TODO.md` P0 items & supplies anonymised `N = 1` sample |
| **Phase 1** | **UC07** (Billing rules/master) and/or **UC03** (Shivam + ProDoc OPD leads; clarify export-only vs. HIMS `UHID` reconciliation) | Highest quantified ROI (**UC07**: `6h`/`1.5h` → `10m`) and cleanest low-risk integration wedge (**UC03**); mostly `0B` deterministic | `N = 1` & `N = 10` exact parity verified by Billing / Front Office heads |
| **Phase 2** | **UC02** (Discharge Summary) → **UC04** (IPD-to-OP Auto-Leads) | UC02 structured output unlocks UC04 directly and removes the clinical bottleneck of discharge | Doctor sign-off accuracy + zero hallucinated values + outreach safety gate |
| **Phase 3** | **UC05** (Patient 360) + **UC01** (MRD Digitalisation stream) | Unifies live records + historical archives under `UHID` with RBAC & DPDP controls | Zero accidental family-phone merges + MRD/compliance sign-off |
| **Phase 4** | **UC06** (Ops Intelligence & Predictive Analytics) | Depends on clean, reconciled data from Phases 1–3 | Automated daily report matches manual ops report 100% before adding forecasts |

*Note: UC01 (physical scanning SOP & pilot batch) can start independently in parallel as soon as MRD/DPDP retention rules are signed off.*
