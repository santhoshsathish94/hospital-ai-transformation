# TODO — Hospital AI & Digital Transformation

Current phase: **`Context` complete (initial) → Awaiting Human `Direction`**.

## P0 — Human Direction & Context Gaps (`STOP_AND_ASK`)
- [ ] Confirm which **1 use case** is our first `N = 1` pilot — ranked recommendation:
  1. **UC07 (Discharge Billing)** — only deck-quantified ROI (`6h`/`1.5h` → `10m`), largely deterministic, zero clinical hallucination risk *(conditional on internal prep being a major slice of the `6h`)*.
  2. **UC03 (OPD Leads — Shivam + ProDoc)** — lowest-risk integration wedge if sample exports arrive quickly.
  3. **UC02 (Discharge Summary)** — highest downstream multiplier (`→ UC04`), highest clinical/OCR/medico-legal gating cost.
- [ ] **UC07 `6h` breakdown & payer mix:** How much of `6h` is internal prep/indent lag/med-non-med split vs. external TPA query/approval, and what share is cash vs. private TPA vs. govt schemes (e.g., PM-JAY/CGHS/ECHS)?
- [ ] Confirm exact **HIMS** vendor/name and available read access (DB view, REST API, HL7/FHIR, CSV export).
- [ ] Confirm exact **CRM** platform(s) and access for **Shivam** and **ProDoc** (are Shivam and ProDoc both lead sources, or is one the HIMS/CRM?).
- [ ] **Write-back / system-of-record boundary:** Are UC07 (statutory GST invoice numbering), UC02 (signed discharge summary), and UC03/UC04 (CRM owner/attribution) strictly **read-only + draft/queue alongside HIMS**, or writing back?
- [ ] **Hosting, DPDP & consent boundary:** Explicitly confirm **on-prem LAN only** vs. **India-region ZDR/cloud bridge** (note: prior HTML draft floated zero-training cloud "Organization AI" as a temporary bridge), who signs off outreach/research consent, and **who performs PHI redaction on `N = 1` samples** (including handwritten stickers/names/stamps in image pixels).
- [ ] Confirm whether the prior local 5-use-case HTML draft (`hospital-workflows-demo`) is for the **same hospital** and which numbers from it still hold.
- [ ] Obtain **de-identified/synthetic `N = 1` sample** for the chosen pilot use case (e.g., 1 insurance + 1 cash bill with HIMS/OT/pharmacy indents & timestamped step log for UC07; 1 HIMS record + redacted Rx/notes + final signed summary for UC02; 1 week's export from Shivam & ProDoc + +14-day HIMS visit outcomes for UC03).
- [ ] Confirm target **role owners / approvers** (Billing head, Medical Superintendent / DMO / Consultant, Front Office / Care Coordinator lead, MRD lead, IT owner, Compliance/Legal).

## P1 — `N = 1` Pilot Design (Once P0 Is Answered)
- [ ] Lock measurable baseline metrics for the selected pilot (do not assume targets from old drafts without measuring).
- [ ] Define `0B` deterministic verifier/gate rules, a **pre-commit `0B` PHI/secret regex gate** (Aadhaar, mobile, email, UHID patterns), and write-locked synthetic test fixtures (`tests/fixtures/`).
- [ ] Create per-role `git worktree`s (`engineer`, `reviewer`) off `master` before multi-file implementation.
- [ ] Run `clover-reviewer` review on the `N = 1` pilot plan before writing feature code.

## P2 — Future `N = 10` & Wave Scale (Blocked on `N = 1` Sign-Off)
- [ ] `N = 10` diverse cases pilot to forge `0B` validation gates and measure real error modes.
- [ ] Decide on on-prem `HG` GPU / CPU sizing only *after* `N = 10` proves real throughput and accuracy needs.
