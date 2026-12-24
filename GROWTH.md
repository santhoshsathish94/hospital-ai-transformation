# GROWTH.md — Growth Triad Log

Track every cycle honestly using **Attempted / Worked / Did Not Work** — never hide unknowns or unverified assumptions.

---

## Entry 001 — Initial Repository & Context Analysis (`2026-12-24`)

- **Attempted:**
  - Read Clover chain (`AGENTS.md`, `Clover-Framework.md`, `Clover-Engine.md`, `Clover-System.md`, `Clover-Team.md`).
  - Checked workspace for existing hospital assets and `GEMINI.md`.
  - Created standalone git repo `hospital-ai-transformation` with hygiene files and initial analysis docs from the 5-slide *Hospital AI & Digital Transformation* deck.
  - Scheduled independent `clover-reviewer` check on the initial analysis context.
- **Worked:**
  - Captured all 7 use cases verbatim from the 5 slides without inventing missing baselines.
  - Discovered prior related draft (`hospital-workflows-demo/hospital-5-usecases-proposal.html`) and mapped exact overlap vs. differences (separating confirmed deck facts from unconfirmed prior-draft numbers).
  - Identified the shared dependency spine (`UHID` + read-only integration + `UC02 → UC04` pipeline) and separated `0B` deterministic work from genuine AI work.
- **Did Not Work / Not Verified:**
  - No standalone `GEMINI.md` file was found in the workspace (depth 2) or `%USERPROFILE%\.gemini\GEMINI.md`; relied on global rules injected into session context plus `AGENTS.md` and the four Clover chain files.
  - No actual HIMS, Shivam, ProDoc, billing master, or MRD sample data exists yet in this repo — all architectural choices remain unvalidated drafts until real Context arrives (`N = 0`).
  - Only **UC07** carries quantified baseline & target TAT figures in the 5-slide deck (`6h` insurance / `1.5h` cash → `10m`); baselines for UC01–UC06 are unknown.

---

## Entry 002 — Independent `clover-reviewer` Audit & Hygiene Fixes (`2026-12-24`)

- **Attempted:**
  - Ran read-only `clover-reviewer` audit on commit `1250e71` covering all 7 tracked files and cross-checking against the prior 5-use-case HTML draft.
- **Worked:**
  - Verdict: **`APPROVE_WITH_NOTES`**. Confirmed Clover order, honest unknowns, `Growth` triad, and accurate HTML cross-walk.
  - Caught and fixed: local username path in `GROWTH.md`; missing image/audio/doc/archive/WAL-sidecar patterns & nested glob in `.gitignore`; missing `HIMS --> UC07`, `HIMS --> UC04`, and `UHID` edges in the dependency diagram; hard-coded `PostgreSQL MVCC` label; unmeasured `< 50 ms` / `90%+` claims; `New 7-Slide Deck` typo; missing clinical/DPDP/outreach safety gates (UC01 legal-hold, UC02 non-digit hazards & pixel de-ID, UC03 +14-day window, UC04 live send-time re-check & sensitive-dx suppression, UC05 mother-newborn/MLC/break-glass, UC06 freshness banner & allowlisted views, UC07 step-log timestamps & payer-keyed rules); and missing Clover stack hooks (edge gate, human-correction `corrects`-graph loop, live observability).
- **Did Not Work / Not Verified:**
  - Reviewer session had no shell/git access, so commit metadata/history was verified locally rather than by the reviewer.
  - Real hospital Context (P0 answers + de-identified `N = 1` sample) is still pending from the Human Architect.

---

## Entry 003 — Requirements, Timeline & Total Cost Plan (`2026-12-24`)

- **Attempted:**
  - Verified current India pricing for Google AI Ultra (~₹19,500/mo 20× tier; ₹6,500/mo base), Google business/team tiers, Ricoh/Fujitsu fi-8170 MRD scanner, and refurbished/used RTX 3090 24 GB GPUs.
  - Authored `docs/REQUIREMENTS_TIMELINE_COST.md` and printable light-Clover brief `docs/hospital-requirements-timeline-cost.html` separating `N = 1` build time, `N = 10` hardening time, hospital workflow/approval time, rework penalty without Context, and 3 exact-summed 12-month INR cost scenarios.
- **Worked:**
  - Caught and fixed an arithmetic mismatch in draft Tier B/C totals before saving HTML (`Tier A: ₹0.83L–₹2.14L`, `Tier B: ₹4.46L–₹8.45L`, `Tier C: ₹10.60L–₹16.73L`), removed an unverified competitor anchor (`₹25L–₹50L+`), and verified build-day sums (`5–7` `N = 1` days, `12–18` `N = 10` hardening days).
  - Clearly separated **build-phase personal AI subscription** (Google AI Ultra — non-PHI/synthetic building only) from **live runtime PHI compliance** (on-prem `0B` + local 24 GB GPU or enterprise DPA cloud).
- **Did Not Work / Not Verified:**
  - Vendor-specific HIMS/Shivam/ProDoc export/API charges, MRD physical page volume, electricity rates, and the builder's own consulting/implementation fee remain `TBD` until real hospital quotes/data arrive.

---

## Entry 004 — Reviewer Pass on Timeline & Cost Plan (`2026-12-24`)

- **Attempted:**
  - Ran `clover-reviewer` check on `REQUIREMENTS_TIMELINE_COST.md` and `hospital-requirements-timeline-cost.html`.
- **Worked:**
  - Verdict: **`APPROVE_WITH_NOTES`**. Confirmed **all** day sums and INR Tier A/B/C CapEx/OpEx/Total arithmetic passed cleanly, with zero leaks or fabricated claims.
  - Applied all notes: added plain-English glossary (`0B`, `HG`, `N=1`, `N=10`); aligned `8–16 wks`, `0.5–1.5 days`, `+ PSU/cooling`, `₹1.28L–₹2.35L` bundle, HTML badges & Tier A cloud backup line; relabeled Hero KPI as `N=1 Demo Prototype`; added **18% GST non-ITC cash impact**, **`0B` degraded-mode guarantee** (discharges never freeze if GPU fails), used `RTX 3090` 30–90d warranty/AC/cage notes, **Year-2 steady-state OpEx**, personal Google One billing/IP nuance, DLT/Meta lead time, RAID-1/RPO/RTO, scanner consumables, and VAPT/AMC reminders.
- **Did Not Work / Not Verified:**
  - External vendor list prices (`Google AI Ultra`, `Gemini Business`, `RTX 3090`, `fi-8170`) were checked once via web search and should be locked with formal hospital vendor quotes before PO.

---

## Entry 005 — Offline Light-Clover Interactive Site (`UC01–UC07`) via Local `HG4` GPU (`2026-12-24`)

- **Attempted:**
  - Built standalone, zero-CDN, light-Clover interactive site under `site/` (`shared.css`, `shared.js`, `index.html`, `uc01`–`uc07`, copied `executive-brief.html`).
  - Used live local `3090` `HG4` server (32 concurrent KV slots) for `N = 1` (`uc07`) and an 11-slice parallel fan-out across `uc01`–`uc07` domain copy, discharge cases, OPD leads, follow-ups, and the `6h` waterfall — then stepped off the shared GPU immediately once notified another user also queues agents on it.
  - Verified with deterministic `0B` static gate (`8/8 PASS`), `clover-reviewer` (`APPROVE_WITH_NOTES` → all fixes applied), and live browser visual/interactive QA.
- **Worked:**
  - Live parallel wave completed **11 slots in 29 s** (`10/11` HTTP 200, **`2,594` generated tokens**, **6 valid JSONs** including exact `360 min` `uc07_waterfall` = `45+60+30+185+25+15`).
  - Deterministic `0B` verifier caught/prevented markdown fences, external CDNs, `fetch()`, float money math, internal leaks, and unbalanced JS/HTML (`8/8 PASS`).
  - Live browser QA confirmed **0 JS console errors, 0 broken links, 0 clipped SVG labels**, and verified interactive flows across `index`, `uc02`, `uc04`, `uc05`, `uc06`, and `uc07`.
  - `clover-reviewer` caught and we fixed: `uc01` MLC statutory hold release contradiction, `uc03` empty-digit false duplicate & stale badge, `uc07` deluxe room upgrade TPA routing + internal wording removed, `uc02` literal backticks, and `uc06` escalated lead count (`1` → `2`).
- **Did Not Work / Measured Limits:**
  - Initial `N = 1` full-page HTML prompt returned HTTP 500 because the shared server's per-slot context limit (`slot_stride = 1024` tokens) plus auto-recalled memory-db context overflowed `1024` tokens; passing `memory: false` dropped prompt size down to ~90–447 tokens for compact JSON slices.
  - `4` of `11` wave slices truncated at `1024` tokens and `1` returned HTTP 500; also noticed raw model outputs occasionally misclassified implants as `NONMED`, misused `0B` as "zero-budget", or inserted unverified ratios (`2–3 revisions per 100`) — all corrected deterministically before inclusion.
  - Node.js is not in local Windows PATH, so JS/DOM verification ran via PowerShell static checks + live browser QA instead of `node --check`.

---

## Entry 006 — Apple-Simple Visual Stories & GitHub Pages Hosting (`2026-12-24`)

- **Attempted:**
  - Based on Human Architect feedback (*"explain each use case simply like gravity using an apple"* + host on GitHub Pages), added a shared `mountStory()` 3-panel inline SVG story + 10-second animated walkthrough (`Today → How It Works → Result`) to every page (`uc01`–`uc07`), simplified `index.html` cards with those everyday analogies, added a `Cost & Plan` nav pill and back-link on `executive-brief.html`.
  - Added `.github/workflows/pages.yml` and `site/.nojekyll` to publish `site/` cleanly via GitHub Pages (leaving internal notes/docs out of the hosted site root).
- **Worked:**
  - `0B` static verifier passed `8/8` pages, `shared.js` braces balanced (`55/55`), and leak scan returned `0` hits across the entire repository.
- **Did Not Work / Not Verified:**
  - Note: GitHub Pages URL will serve only the `site/` folder publicly — verify live deployment & interactive story walkthrough visually after GitHub Actions finishes.
