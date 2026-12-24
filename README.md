# Hospital AI & Digital Transformation

Initial analysis and architecture repository for the **7 consolidated Hospital AI & Digital Transformation use cases**, managed under **Clover** (`Context → Direction → Execution → Outcome → Growth`, `N = 1` verified before scaling, deterministic `0B` rules before neural inference).

> **Data Safety Rule:** Never commit real patient data (PHI/PII), real billing exports, credentials, internal hostnames, or private IPs. See `.gitignore`.

## Consolidated Use Cases (Source: 5-Slide Deck)

| ID | Use Case | Primary Role | Deck Baseline → Target |
| :--- | :--- | :--- | :--- |
| **UC01** | MRD – Medical Records Digitalisation | Physical archival → searchable digital records + DPDP retention | Not specified in deck |
| **UC02** | Discharge Summary Automation | HIMS consolidation + AI-assisted drafting + doctor approval | Not specified in deck |
| **UC03** | Centralised OPD Leads & OP Conversion Dashboard | Integrate Shivam + ProDoc leads, assignment, reminders, escalations | Not specified in deck |
| **UC04** | IPD-to-OP Conversion (Post-Discharge Leads) | Extract OPD/radiology/pharmacy follow-ups from discharge → CRM | Not specified in deck |
| **UC05** | Patient 360 – Unified Patient Journey Dashboard | UHID-keyed single view across HIMS, CRM, diagnostics, pharmacy, billing | Not specified in deck |
| **UC06** | AI Hospital Operational Intelligence & Predictive Analytics | Cross-system dashboards, trends, forecasts, automated target alerts | Not specified in deck |
| **UC07** | Discharge Billing Automation | Cleansed master, package billing, med/non-med split, leakage prevention | Insurance `6h` → `10m`; Cash `1.5h` → `10m` |

## Documentation

- [`docs/CONTEXT.md`](docs/CONTEXT.md) — Verified facts, dependency map, cross-walk vs. prior draft, gaps, and open questions requiring human direction.
- [`docs/USE_CASES.md`](docs/USE_CASES.md) — Faithful per-use-case breakdown from the 5-slide deck plus `0B` vs. AI split, risks, and proposed `N = 1` probes.
- [`docs/ARCHITECTURE_DRAFT.md`](docs/ARCHITECTURE_DRAFT.md) — Initial Clover-aligned layered architecture draft (unvalidated hypothesis until Context gaps are closed).
- [`docs/REQUIREMENTS_TIMELINE_COST.md`](docs/REQUIREMENTS_TIMELINE_COST.md) — System/AI plan requirements, build vs. hospital workflow timeline per UC, Context Lock checklist, and 12-month INR cost scenarios.
- [`docs/hospital-requirements-timeline-cost.html`](docs/hospital-requirements-timeline-cost.html) — Print-ready light-Clover executive brief (PDF-friendly) for hospital leadership.
- [`site/index.html`](site/index.html) — Complete offline-ready, light-Clover interactive demo site with **one dedicated explainer + working synthetic demo page per use case** (`uc01-mrd.html` … `uc07-discharge-billing.html` + `executive-brief.html`). Zero external CDNs; works via `file://` or hospital LAN.
- [`TODO.md`](TODO.md) — Ordered next steps gated by Human Direction.
- [`GROWTH.md`](GROWTH.md) — Growth Triad log (`Attempted / Worked / Did Not Work`).

## Status

**Stage: `Context` (awaiting Human `Direction` & `STOP_AND_ASK` answers).**
No application code or integrations have been built yet. Next step after Direction sign-off is picking **one `N = 1` pilot use case** (recommended candidate: **UC07** or **UC02** / **UC03** depending on data access) and validating end-to-end on real/anonymised samples.
