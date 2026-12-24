# TODO — Hospital AI & Digital Transformation

Current phase: **`Context` complete (initial) → Awaiting Human `Direction`**.

## P0 — Human Direction & Context Gaps (`STOP_AND_ASK`)
- [ ] Confirm which **1 use case** is our first `N = 1` pilot (candidates: **UC07** Billing, **UC02** Discharge Summary, or **UC03** OPD Leads).
- [ ] Confirm exact **HIMS** vendor/name and available read access (DB view, REST API, HL7/FHIR, CSV export).
- [ ] Confirm exact **CRM** platform(s) and access for **Shivam** and **ProDoc** (are Shivam and ProDoc both lead sources, or is one the HIMS/CRM?).
- [ ] Confirm **deployment boundary & DPDP constraints**: on-prem LAN only, Indian cloud ZDR/VPC, or hybrid?
- [ ] Confirm whether **`c:\personal\hospital-workflows-demo`** (earlier 5-use-case draft) is for the **same hospital** and which numbers from it still hold.
- [ ] Obtain **anonymised/synthetic `N = 1` sample** for the chosen pilot use case (e.g., 1 billing sheet + tariff master for UC07, or 1 HIMS record + handwritten/typed summary for UC02, or 1 sample export each from Shivam & ProDoc for UC03).
- [ ] Confirm target **role owners / approvers** (Billing head, Medical Superintendent / DMO / Consultant, Front Office / Care Coordinator lead, MRD lead, IT owner).

## P1 — `N = 1` Pilot Design (Once P0 Is Answered)
- [ ] Lock measurable baseline metrics for the selected pilot (do not assume targets from old drafts without measuring).
- [ ] Define `0B` deterministic verifier/gate rules and write-locked test fixtures (`tests/fixtures/` — synthetic only).
- [ ] Create per-role `git worktree`s (`engineer`, `reviewer`) off `master` before multi-file implementation.
- [ ] Run `clover-reviewer` review on the `N = 1` pilot plan before writing feature code.

## P2 — Future `N = 10` & Wave Scale (Blocked on `N = 1` Sign-Off)
- [ ] `N = 10` diverse cases pilot to forge `0B` validation gates and measure real error modes.
- [ ] Decide on on-prem `HG` GPU / CPU sizing only *after* `N = 10` proves real throughput and accuracy needs.
