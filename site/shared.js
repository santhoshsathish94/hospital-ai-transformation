(function () {
  "use strict";

  const NAV_ITEMS = [
    { id: "index", href: "index.html", label: "Overview" },
    { id: "uc01", href: "uc01-mrd.html", label: "01 MRD" },
    { id: "uc02", href: "uc02-discharge-summary.html", label: "02 Discharge" },
    { id: "uc03", href: "uc03-opd-leads.html", label: "03 OPD Leads" },
    { id: "uc04", href: "uc04-ipd-to-op.html", label: "04 IPD→OP" },
    { id: "uc05", href: "uc05-patient-360.html", label: "05 Patient 360" },
    { id: "uc06", href: "uc06-ops-intelligence.html", label: "06 Ops AI" },
    { id: "uc07", href: "uc07-discharge-billing.html", label: "07 Billing" },
    { id: "brief", href: "executive-brief.html", label: "Cost & Plan" }
  ];

  // Single-source-of-truth synthetic demo fixtures (100% fictional, zero real PHI)
  const SYNTHETIC_PATIENTS = [
    {
      uhid: "UHID-DEMO-1001",
      name: "Meenakshi R.",
      ageSex: "31F",
      phone: "+91-90000-00101",
      familyNote: "Shared family phone with Arun R. (UHID-DEMO-1002)",
      dept: "OBG",
      status: "DISCHARGED_HOME",
      sensitiveDx: false,
      dnd: false,
      summaryId: "DS-DEMO-2026-101"
    },
    {
      uhid: "UHID-DEMO-1002",
      name: "Arun R.",
      ageSex: "34M",
      phone: "+91-90000-00101",
      familyNote: "Shared family phone with Meenakshi R. (Orthopaedics inquiry)",
      dept: "Orthopaedics",
      status: "OPD_ACTIVE",
      sensitiveDx: false,
      dnd: false,
      summaryId: null
    },
    {
      uhid: "UHID-DEMO-1003",
      name: "Baby of Meenakshi R.",
      ageSex: "0D/M",
      phone: "+91-90000-00101",
      familyNote: "Mother-newborn linked (MUST remain distinct UHID)",
      dept: "NICU / Paediatrics",
      status: "IPD_ACTIVE",
      sensitiveDx: false,
      dnd: false,
      summaryId: null
    },
    {
      uhid: "UHID-DEMO-1004",
      name: "Suresh K.",
      ageSex: "58M",
      phone: "+91-90000-00204",
      familyNote: "Primary contact",
      dept: "General Surgery",
      status: "DISCHARGED_HOME",
      sensitiveDx: true,
      dnd: false,
      summaryId: "DS-DEMO-2026-104"
    },
    {
      uhid: "UHID-DEMO-1005",
      name: "Lakshmi V.",
      ageSex: "67F",
      phone: "+91-90000-00305",
      familyNote: "Primary contact",
      dept: "Cardiology",
      status: "DECEASED",
      sensitiveDx: false,
      dnd: true,
      summaryId: "DS-DEMO-2026-105"
    }
  ];

  // Canonical 12-month INR cost summary matching docs/REQUIREMENTS_TIMELINE_COST.md (excl. dev fee)
  const COST_TIERS = [
    {
      id: "A",
      name: "Tier A · Lean Pilot",
      scope: "UC07 + UC03 on existing PC/server",
      capex: "₹0 – ₹25k",
      opex: "₹82.5k – ₹1.89L",
      total: "₹0.83L – ₹2.14L"
    },
    {
      id: "B",
      name: "Tier B · Recommended Sovereign",
      scope: "UC01–UC07, 100% PHI in hospital LAN",
      capex: "₹2.18L – ₹3.85L",
      opex: "₹2.28L – ₹4.60L",
      total: "₹4.46L – ₹8.45L",
      recommended: true
    },
    {
      id: "C",
      name: "Tier C · Multi-Dept Scale",
      scope: "2× scanners, 2× 24 GB GPU, 2× MRD ops",
      capex: "₹4.20L – ₹6.85L",
      opex: "₹6.40L – ₹9.88L",
      total: "₹10.60L – ₹16.73L"
    }
  ];

  const CLOVER_SVG =
    '<svg width="24" height="24" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
    '<g transform="translate(32,32)">' +
    '<ellipse cx="0" cy="-14" rx="9" ry="13" fill="#c9972e" transform="rotate(0)"/>' +
    '<ellipse cx="0" cy="-14" rx="9" ry="13" fill="#d9aa43" transform="rotate(72)"/>' +
    '<ellipse cx="0" cy="-14" rx="9" ry="13" fill="#c9972e" transform="rotate(144)"/>' +
    '<ellipse cx="0" cy="-14" rx="9" ry="13" fill="#d9aa43" transform="rotate(216)"/>' +
    '<ellipse cx="0" cy="-14" rx="9" ry="13" fill="#c9972e" transform="rotate(288)"/>' +
    '<circle cx="0" cy="0" r="6" fill="#1b5e46"/>' +
    '</g></svg>';

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Exact integer-paise INR formatter (avoids floating-point drift)
  function fmtINRFromPaise(paise) {
    const p = Math.round(Number(paise) || 0);
    const sign = p < 0 ? "-" : "";
    const abs = Math.abs(p);
    const rupees = Math.floor(abs / 100);
    const rem = abs % 100;
    const formatted = rupees.toLocaleString("en-IN");
    return sign + "₹" + formatted + (rem > 0 ? "." + String(rem).padStart(2, "0") : "");
  }

  // Exact basis-point integer math helper (100 bps = 1%, 10000 bps = 100%)
  function pctBps(paise, bps) {
    return Math.round((Math.round(paise) * Math.round(bps)) / 10000);
  }

  // Offline-safe storage wrapper with in-memory fallback
  const memStore = {};
  function safeGet(key, fallback) {
    try {
      const v = window.localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch (_) {
      return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : fallback;
    }
  }
  function safeSet(key, val) {
    memStore[key] = val;
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      /* ignore under restricted file:// contexts */
    }
  }

  function nowTime() {
    const d = new Date();
    return d.toTimeString().slice(0, 8);
  }

  function appendAudit(boxId, message) {
    const el = document.getElementById(boxId);
    if (!el) return;
    const row = document.createElement("div");
    row.textContent = "[" + nowTime() + "] " + message;
    el.prepend(row);
  }

  function mountShell() {
    const active = document.body.getAttribute("data-page") || "index";
    const headerHost = document.getElementById("clover-header");
    if (headerHost) {
      const pills = NAV_ITEMS.map(function (item) {
        const cls = item.id === active ? "nav-pill active" : "nav-pill";
        return '<a class="' + cls + '" href="' + item.href + '">' + escHtml(item.label) + "</a>";
      }).join("");

      headerHost.innerHTML =
        '<div class="demo-strip">SYNTHETIC DEMO MODE &mdash; 100% fictional placeholder records (no real PHI). Illustrative scenarios, not measured hospital data. Offline LAN-ready.</div>' +
        '<header class="topbar"><div class="topbar-inner">' +
        '<a class="brand-link" href="index.html">' + CLOVER_SVG + '<span>Hospital AI Transformation</span></a>' +
        '<nav class="nav-pills" aria-label="Use Case Pages">' + pills + "</nav>" +
        '<div class="top-actions no-print"><button class="btn secondary sm" type="button" onclick="window.print()">Print / PDF</button></div>' +
        "</div></header>";
    }

    const pagerHost = document.getElementById("clover-pager");
    if (pagerHost) {
      const idx = NAV_ITEMS.findIndex(function (n) { return n.id === active; });
      const prev = idx > 0 ? NAV_ITEMS[idx - 1] : null;
      const next = idx >= 0 && idx < NAV_ITEMS.length - 1 ? NAV_ITEMS[idx + 1] : null;
      pagerHost.innerHTML =
        '<div class="pager">' +
        (prev ? '<a href="' + prev.href + '">&larr; ' + escHtml(prev.label) + "</a>" : '<span></span>') +
        (next ? '<a href="' + next.href + '">' + escHtml(next.label) + " &rarr;</a>" : '<span></span>') +
        "</div>";
    }

    const footerHost = document.getElementById("clover-footer");
    if (footerHost) {
      footerHost.innerHTML =
        "<footer>Hospital AI &amp; Digital Transformation &middot; Deterministic 0B rules first, AI only where needed, N=1 verified before scale &middot; Synthetic Demo Data</footer>";
    }
  }

  // Reusable "Apple-Simple" 3-step visual story + 10-second auto-walkthrough
  function mountStory(containerId, cfg) {
    var host = document.getElementById(containerId);
    if (!host || !cfg || !cfg.steps || cfg.steps.length !== 3) return;
    var active = 0;
    var timer = null;

    var cardsHtml = cfg.steps.map(function (st, i) {
      var cls = "story-step s" + (i + 1) + (i === 0 ? " active" : "");
      return '<div class="' + cls + '" data-sidx="' + i + '" role="button" tabindex="0">' +
        '<span class="step-num">' + escHtml(st.tag) + '</span>' +
        st.svg +
        '<strong>' + escHtml(st.title) + '</strong>' +
        '<p>' + escHtml(st.text) + '</p></div>';
    }).join("");

    host.innerHTML =
      '<section class="story-card" aria-label="Simple Everyday Explanation">' +
      '<div class="story-head">' +
      '<span class="apple-pill">&#127822; Explained Simply (No Jargon)</span>' +
      '<div class="btn-group no-print">' +
      '<button class="btn sm" type="button" data-play="1">&#9654; Watch 10-Second Walkthrough</button>' +
      '<a class="btn secondary sm" href="#hands-on-demo">Jump to Interactive Demo &darr;</a>' +
      '</div></div>' +
      '<h2 class="story-analogy">' + escHtml(cfg.analogy) + '</h2>' +
      '<p class="story-sub">' + escHtml(cfg.oneLiner) + '</p>' +
      '<div class="story-steps">' + cardsHtml + '</div>' +
      '<div class="story-caption" id="' + escHtml(containerId) + '-cap">' + escHtml(cfg.steps[0].caption) + '</div>' +
      '</section>';

    var cap = document.getElementById(containerId + "-cap");
    var stepEls = host.querySelectorAll(".story-step");
    var playBtn = host.querySelector("button[data-play]");

    function setStep(idx) {
      active = idx;
      for (var i = 0; i < stepEls.length; i++) {
        stepEls[i].classList.toggle("active", i === idx);
      }
      if (cap) cap.textContent = cfg.steps[idx].caption;
    }

    function stopPlay() {
      if (timer) { clearInterval(timer); timer = null; }
      if (playBtn) playBtn.innerHTML = "&#9654; Watch 10-Second Walkthrough";
    }

    for (var i = 0; i < stepEls.length; i++) {
      (function (idx) {
        stepEls[idx].addEventListener("click", function () { stopPlay(); setStep(idx); });
        stepEls[idx].addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); stopPlay(); setStep(idx); }
        });
      })(i);
    }

    if (playBtn) {
      playBtn.addEventListener("click", function () {
        if (timer) { stopPlay(); return; }
        setStep(0);
        playBtn.innerHTML = "&#9208; Playing Step 1 of 3...";
        var n = 1;
        timer = setInterval(function () {
          if (n >= 3) {
            stopPlay();
            setStep(2);
            playBtn.innerHTML = "&#8635; Replay Walkthrough";
            return;
          }
          setStep(n);
          playBtn.innerHTML = "&#9208; Playing Step " + (n + 1) + " of 3...";
          n++;
        }, 3200);
      });
    }
  }

  window.CloverSite = {
    NAV_ITEMS: NAV_ITEMS,
    SYNTHETIC_PATIENTS: SYNTHETIC_PATIENTS,
    COST_TIERS: COST_TIERS,
    escHtml: escHtml,
    fmtINRFromPaise: fmtINRFromPaise,
    pctBps: pctBps,
    safeGet: safeGet,
    safeSet: safeSet,
    appendAudit: appendAudit,
    mountStory: mountStory,
    nowTime: nowTime,
    CLOVER_SVG: CLOVER_SVG
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountShell);
  } else {
    mountShell();
  }
})();
