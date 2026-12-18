/* ==========================================================================
   NOTEBOOK STYLE COMPILER (bevelez.ai)
   Swiss 10-Family Horizontal Accordion Folio + Interactive Proof Engine
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.SECRET_MENU_DATA || { styles: [] };

  const CONFIG = {
    PUBLIC_ARTIFACT_LINKS: false,
    COMPILER_NOTEBOOK_PUBLIC_URL: "https://notebook.google.com/notebook/74eec442-ec94-4b84-b2cd-2f6b2eeaa720",
    VAULT_V5_PUBLIC_URL: "https://docs.google.com/presentation/d/1zuvK2WSzAooGIJHNz5UbjtlYbkDZQ0n5NABk7BPwYAY/edit",
    GITHUB_REPO: "bevelez/gemini-notebook-secret-menu",
  };

  /* Canonical 10 Swiss Visual Families — 1-to-1 match with X Teaser Strip & Vault Slides */
  const FAMILIES = [
    {
      id: "01", pill: "PRINT", title: "Print & Woodblock",
      subtitle: "Hand-carved ink, relief grain, and tactile paper.",
      bg: "#F2F0EB", fg: "#141416", muted: "rgba(20,20,22,0.62)", border: "rgba(20,20,22,0.16)",
      pillBg: "rgba(20,20,22,0.06)", hlBg: "#141416", hlFg: "#F2F0EB", glow: "rgba(242,240,235,0.16)",
      styles: [1, 11, 18, 19], defaultFmt: "infographic",
      footerLabel: "THE PROMISE", footerHeadline: "Understand anything.\nIn any style.",
      bestFor: "History, deep science, and tactile explainers people actually save.",
    },
    {
      id: "02", pill: "EDITORIAL", title: "Paper & Grid",
      subtitle: "Swiss typography, hand-cut craft paper, and stone print.",
      bg: "#DDD7CE", fg: "#161513", muted: "rgba(22,21,19,0.62)", border: "rgba(22,21,19,0.16)",
      pillBg: "rgba(22,21,19,0.06)", hlBg: "#161513", hlFg: "#DDD7CE", glow: "rgba(221,215,206,0.16)",
      styles: [3, 13, 16, 22], defaultFmt: "detailed_deck",
      footerLabel: "HOW IT WORKS", footerHeadline: "One markdown file.\nSix native outputs.",
      bestFor: "Strategy decks, editorial essays, and crisp visual summaries.",
    },
    {
      id: "03", pill: "BLUEPRINT", title: "Technical & Cutaway",
      subtitle: "Exploded kits, iron-salt cyanotypes, and cross-sections.",
      bg: "#6B7078", fg: "#F8F9FA", muted: "rgba(248,249,250,0.74)", border: "rgba(248,249,250,0.22)",
      pillBg: "rgba(248,249,250,0.10)", hlBg: "#F8F9FA", hlFg: "#24272B", glow: "rgba(107,112,120,0.22)",
      styles: [2, 6, 25, 31], defaultFmt: "detailed_infographic",
      footerLabel: "ZERO SETUP", footerHeadline: "Attach as a source.\nWatch Studio transform.",
      bestFor: "Systems architecture, engineering docs, and step-by-step blueprints.",
    },
    {
      id: "04", pill: "NOIR", title: "Obsidian & Gold",
      subtitle: "Gilded lacquer, stained glass, and razor-sharp ink noir.",
      bg: "#18181B", fg: "#F5F4F0", muted: "rgba(245,244,240,0.66)", border: "rgba(245,244,240,0.18)",
      pillBg: "rgba(245,244,240,0.08)", hlBg: "#F5F4F0", hlFg: "#18181B", glow: "rgba(230,184,76,0.16)",
      styles: [7, 8, 12, 14], defaultFmt: "cinematic",
      footerLabel: "NO PROMPT WRANGLING", footerHeadline: "Same research notes.\nMuseum-grade visuals.",
      bestFor: "High-stakes keynotes, dramatic storytelling, and luxury dark mode.",
    },
    {
      id: "05", pill: "ELECTRIC", title: "Neon & Vector",
      subtitle: "Phosphor wireframes, halftone nights, and cosmic print.",
      bg: "#2B4CE0", fg: "#FFFFFF", muted: "rgba(255,255,255,0.78)", border: "rgba(255,255,255,0.24)",
      pillBg: "rgba(255,255,255,0.12)", hlBg: "#FFFFFF", hlFg: "#1E37B0", glow: "rgba(43,76,224,0.34)",
      styles: [5, 9, 20, 36], defaultFmt: "detailed_deck",
      footerLabel: "EVERY SUBJECT", footerHeadline: "Science, history, code.\nRendered your way.",
      bestFor: "Physics, space, software teardowns, and punchy short-form videos.",
    },
    {
      id: "06", pill: "STORYBOOK", title: "Painted Worlds",
      subtitle: "Celluloid animation, matte gouache, and sunlit stories.",
      bg: "#4D8EC8", fg: "#FFFFFF", muted: "rgba(255,255,255,0.78)", border: "rgba(255,255,255,0.24)",
      pillBg: "rgba(255,255,255,0.12)", hlBg: "#FFFFFF", hlFg: "#1F5586", glow: "rgba(77,142,200,0.28)",
      styles: [10, 15, 21, 38], defaultFmt: "cinematic",
      footerLabel: "VISUAL LEARNING", footerHeadline: "Complex topics feel\neffortless to study.",
      bestFor: "Teaching, biology, books, and warm visual narratives.",
    },
    {
      id: "07", pill: "TACTILE", title: "Miniature & Craft",
      subtitle: "Backlit shadowboxes, polymer clay, and optical macro sets.",
      bg: "#DC6043", fg: "#FFF9F6", muted: "rgba(255,249,246,0.78)", border: "rgba(255,249,246,0.24)",
      pillBg: "rgba(255,249,246,0.12)", hlBg: "#FFF9F6", hlFg: "#9A341C", glow: "rgba(220,96,67,0.30)",
      styles: [4, 17, 27, 29], defaultFmt: "detailed_deck",
      footerLabel: "HAND-TUNED", footerHeadline: "39 distinct worlds.\nLocked to their craft.",
      bestFor: "Product showcases, physical analogies, and tactile worldbuilding.",
    },
    {
      id: "08", pill: "ARCADE", title: "Retro & Arcade",
      subtitle: "1930s cartoons, atomic credits, and 16-bit consoles.",
      bg: "#D99622", fg: "#1A1408", muted: "rgba(26,20,8,0.72)", border: "rgba(26,20,8,0.20)",
      pillBg: "rgba(26,20,8,0.08)", hlBg: "#1A1408", hlFg: "#F5C663", glow: "rgba(217,150,34,0.26)",
      styles: [23, 24, 26, 28], defaultFmt: "cinematic",
      footerLabel: "FULL RANGE", footerHeadline: "From Edo woodblock\nto 16-bit pixel art.",
      bestFor: "Game design, playful hooks, and scroll-stopping explainers.",
    },
    {
      id: "09", pill: "DIMENSION", title: "3D & Futurism",
      subtitle: "32-bit consoles, sunlit cel-shaders, and retro architecture.",
      bg: "#C42A33", fg: "#FFF8F8", muted: "rgba(255,248,248,0.78)", border: "rgba(255,248,248,0.24)",
      pillBg: "rgba(255,248,248,0.12)", hlBg: "#FFF8F8", hlFg: "#8E161E", glow: "rgba(196,42,51,0.30)",
      styles: [30, 32, 33, 34], defaultFmt: "detailed_deck",
      footerLabel: "BATTLE-TESTED", footerHeadline: "Stress-tested across\n1,800+ live renders.",
      bestFor: "Spatial systems, futuristic concepts, and kinetic 3D worlds.",
    },
    {
      id: "10", pill: "OPEN SYSTEM", title: "Ink, Wash & Your Own",
      subtitle: "Sumi-e ink, blue-hour wash, plus a custom style compiler.",
      bg: "#4F7B63", fg: "#F6FAF7", muted: "rgba(246,250,247,0.78)", border: "rgba(246,250,247,0.24)",
      pillBg: "rgba(246,250,247,0.12)", hlBg: "#F6FAF7", hlFg: "#244232", glow: "rgba(79,123,99,0.30)",
      styles: [35, 37, 39], defaultFmt: "detailed_deck",
      footerLabel: "OPEN SYSTEM", footerHeadline: "39 ready to drop in.\nOr compile any style.",
      bestFor: "Turn any reference artwork into your own reusable style pack.",
    },
  ];

  const FOLIO_MODES = [
    ["01", "cinematic",            "Cinematic (16:9)"],
    ["02", "short",                "Video Short (9:16)"],
    ["03", "infographic",          "Infographic"],
    ["04", "detailed_infographic", "Detailed Info"],
    ["05", "deck",                 "Presenter Slides"],
    ["06", "detailed_deck",        "Detailed Slides"],
  ];

  const FORMAT_ORDER = ["infographic", "detailed_infographic", "deck", "detailed_deck", "short", "cinematic"];

  const FORMAT_META = {
    infographic:          { label: "Standard Infographic",  short: "16:9 Std Info",      clickPath: "Studio -> Infographic -> Standard -> Landscape" },
    detailed_infographic: { label: "Detailed Infographic",  short: "16:9 Detailed Info", clickPath: "Studio -> Infographic -> Detailed (BETA) -> Landscape" },
    deck:                 { label: "Presenter Slides",      short: "16:9 Presenter",     clickPath: "Studio -> Slide Deck -> Presenter Slides" },
    detailed_deck:        { label: "Detailed Slides",       short: "16:9 Detailed Deck", clickPath: "Studio -> Slide Deck -> Detailed Deck" },
    short:                { label: "Video Short (9:16)",    short: "9:16 Video Short",   clickPath: "Studio -> Video Overview -> Short (9:16) -> Review notes ON" },
    cinematic:            { label: "Cinematic Video (16:9)",short: "16:9 Cinematic",     clickPath: "Studio -> Video Overview -> Cinematic -> Review notes ON" },
  };

  const state = {
    folioIdx: 0,
    folioModes: {},
    autoTour: true,
    familyFilter: "all",
    query: "",
    proofTab: "domains",
    exhibitTopic: "01",
    abStyleId: 1,
    abDomain: "base",
    matrixMode: "base",
    qsStyleId: 1,
    qsFmt: "detailed_deck",
    booth: { open: false, styleId: 1, format: "detailed_deck", domain: "base", step1Done: false, step2Done: false },
  };

  FAMILIES.forEach((f) => { state.folioModes[f.id] = f.defaultFmt; });

  /* Optional URL query override ?fam=05 for clean deep-linking & showcase capture */
  try {
    const qp = new URLSearchParams(window.location.search);
    const qFam = qp.get("fam");
    if (qFam) {
      const idx = FAMILIES.findIndex((f) => f.id === qFam.padStart(2, "0"));
      if (idx >= 0) { state.folioIdx = idx; state.autoTour = false; }
    }
  } catch (_) {}

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const stylesById = {};
  const famByStyleId = {};
  (DATA.styles || []).forEach((s) => { stylesById[s.id] = s; });
  FAMILIES.forEach((f) => f.styles.forEach((sid) => { famByStyleId[sid] = f; }));

  function getStyle(id) {
    return stylesById[Number(id)] || (DATA.styles && DATA.styles[0]);
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeImg(rec, fallback) {
    if (rec && rec.img) return rec.img;
    if (fallback && fallback.img) return fallback.img;
    return "./assets/hero_banner.jpg";
  }

  function getMdContent(styleObj, fmtObj) {
    return (fmtObj && fmtObj.md_content) || (styleObj && styleObj.unified_md) || "";
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2300);
  }

  async function copyText(text, label) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      ta.remove();
    }
    showToast(label || "Copied to clipboard");
  }

  function triggerDownload(filename, content) {
    const blob = new Blob([content || ""], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename || "style.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Downloaded " + filename);
  }

  function formatCompactStars(n) {
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
    return String(n);
  }

  /* ========================================================================
     HEADER, THEME TOGGLE, MOBILE DRAWER & LIVE GITHUB WIDGET
     ======================================================================== */
  function initHeader() {
    const root = document.documentElement;
    let savedTheme = "dark";
    try { savedTheme = localStorage.getItem("sc_theme") || "dark"; } catch (_) {}
    root.setAttribute("data-theme", savedTheme);

    $("#themeToggle").addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("sc_theme", next); } catch (_) {}
    });

    const menuBtn = $("#mobileMenuBtn");
    const drawer = $("#mobileDrawer");
    menuBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
    });
    $$(".drawer-link").forEach((a) => {
      a.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        drawer.setAttribute("aria-hidden", "true");
      });
    });

    fetch("https://api.github.com/repos/" + CONFIG.GITHUB_REPO, { headers: { Accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json && typeof json.stargazers_count === "number" && json.stargazers_count >= 10) {
          const metric = $("#githubStarCount");
          const pill = $("#githubHeaderPill");
          if (metric) metric.textContent = formatCompactStars(json.stargazers_count);
          if (pill) pill.setAttribute("aria-label", "GitHub, " + json.stargazers_count.toLocaleString() + " stars");
        }
      })
      .catch(() => {});

    const st = DATA.stats || {};
    const verified = st.verified_renders !== undefined ? st.verified_renders : 1645;
    const target = st.target_renders || 1872;
    if ($("#heroStyleFilesTotal")) {
      $("#heroStyleFilesTotal").textContent = String((DATA.styles || []).length || 39);
      $("#heroStyleFilesTotal").dataset.countTarget = String((DATA.styles || []).length || 39);
    }
    if ($("#heroRenderTotal")) {
      $("#heroRenderTotal").textContent = verified.toLocaleString();
      $("#heroRenderTotal").dataset.countTarget = String(verified);
    }
    if ($("#proofCountBadge")) $("#proofCountBadge").textContent = verified.toLocaleString();
    if ($("#footerStatusText")) $("#footerStatusText").textContent = "39 Worlds · " + verified.toLocaleString() + " / " + target.toLocaleString() + " Verified";

    if (CONFIG.COMPILER_NOTEBOOK_PUBLIC_URL && $("#forgePrimaryCta")) {
      $("#forgePrimaryCta").href = CONFIG.COMPILER_NOTEBOOK_PUBLIC_URL;
      $("#forgePrimaryCta").textContent = "Open Public Style Builder ↗";
    }
  }

  /* ========================================================================
     ACT 1: SWISS 10-FAMILY HORIZONTAL ACCORDION FOLIO (WITH CHOREOGRAPHY!)
     ======================================================================== */
  function buildFolioCardInner(f, idx) {
    const activeFmt = state.folioModes[f.id] || f.defaultFmt;
    const heroStyle = getStyle(f.styles[0]);
    const peekRec = heroStyle && heroStyle.formats[activeFmt] && heroStyle.formats[activeFmt].base;

    const tilesHtml = f.styles.map((sid, tIdx) => {
      const s = stylesById[sid];
      if (!s) return "";
      const fObj = s.formats[activeFmt] || s.formats.detailed_deck || s.formats.deck;
      const rec = fObj && (fObj.base || fObj.adv);
      const dots = (s.palette || []).slice(0, 4).map((hex) =>
        `<span style="background:${esc(hex)}"></span>`
      ).join("");
      return `
        <div class="fe-art-tile" style="--t-idx:${tIdx}" data-open-style="${s.id}" data-open-fmt="${activeFmt}">
          <div class="fe-tile-img-wrap ${activeFmt === "short" ? "is-short" : ""}">
            <img src="${esc(safeImg(rec))}" alt="${esc(s.name)}" loading="eager" />
            <button class="fe-tile-quick-copy" data-folio-copy-md="${s.id}" type="button">Copy .md</button>
          </div>
          <div class="fe-tile-meta">
            <div class="fe-tile-left">
              <span class="fe-tile-num">${esc(s.num)}</span>
              <span class="fe-tile-name">${esc(s.name)}</span>
            </div>
            <div class="fe-tile-dots">${dots}</div>
          </div>
        </div>`;
    }).join("");

    const compilerTile = f.id === "10" ? `
      <a class="fe-art-tile fe-compiler-tile" style="--t-idx:3" href="#compiler">
        <div class="fe-comp-kicker mono">ANY IMAGE, FILM, OR ERA</div>
        <div class="fe-comp-box mono">STYLE COMPILER</div>
        <div class="fe-comp-sub mono">1 .MD FILE &rarr; ALL 6 MODES</div>
        <div class="fe-tile-meta" style="width:100%;margin-top:auto;border-radius:6px;background:rgba(255,255,255,0.08);color:#F6FAF7;">
          <div class="fe-tile-left">
            <span class="fe-tile-num" style="background:#F6FAF7;color:#182b20;">40</span>
            <span class="fe-tile-name">Custom Style Compiler</span>
          </div>
        </div>
      </a>` : "";

    const modesHtml = FOLIO_MODES.map(([mNum, mKey, mLbl]) => `
      <button
        class="fe-mode-btn ${mKey === activeFmt ? "active" : ""}"
        data-folio-mode="${mKey}"
        data-folio-fam="${f.id}"
        type="button"
      >
        <span class="fe-mode-idx">${mNum}</span>
        <span>${mLbl}</span>
      </button>
    `).join("");

    return `
      <article
        class="folio-card dealing ${idx === state.folioIdx ? "active" : ""}"
        data-folio-idx="${idx}"
        data-folio-id="${f.id}"
        style="
          --card-idx:${idx};
          --fam-bg:${f.bg};
          --fam-fg:${f.fg};
          --fam-muted:${f.muted};
          --fam-border:${f.border};
          --fam-pill-bg:${f.pillBg};
          --fam-hl-bg:${f.hlBg};
          --fam-hl-fg:${f.hlFg};
        "
        tabindex="0"
        aria-expanded="${idx === state.folioIdx}"
      >
        <!-- Collapsed Vertical Spine -->
        <div class="folio-spine">
          <span class="spine-num">${f.id}</span>
          <div class="spine-mid">
            <span class="spine-title">${esc(f.title)}</span>
            <span class="spine-pill">${f.pill}</span>
          </div>
          <div class="spine-peek">
            <img src="${esc(safeImg(peekRec))}" alt="" loading="eager" />
          </div>
        </div>

        <!-- Expanded Live X-Post Folio Card -->
        <div class="folio-expanded">
          <div class="fe-top">
            <span class="fe-idx">${f.id} / 10</span>
            <span class="fe-pill">${f.pill}</span>
          </div>
          <div class="fe-head">
            <h2 class="fe-title">${esc(f.title)}</h2>
            <p class="fe-sub">${esc(f.subtitle)}</p>
          </div>
          <div class="fe-art-grid">${tilesHtml}${compilerTile}</div>
          <div class="fe-bottom">
            <div class="fe-modes">
              <div class="fe-modes-lbl">WORKS ACROSS ALL 6 MODES</div>
              <div class="fe-modes-grid">${modesHtml}</div>
            </div>
            <div class="fe-promise">
              <span class="fe-promise-kicker">${esc(f.footerLabel)}</span>
              <p class="fe-promise-headline">${esc(f.footerHeadline)}</p>
              <p class="fe-promise-best">${esc(f.bestFor)}</p>
            </div>
          </div>
        </div>
        <div class="folio-progress-track" aria-hidden="true"><div class="folio-progress-fill"></div></div>
      </article>`;
  }

  let autoTourTimer = null;

  function updateFolioAmbient() {
    const f = FAMILIES[state.folioIdx] || FAMILIES[0];
    const glow = $("#folioAmbientGlow");
    if (glow) {
      glow.style.background = `radial-gradient(circle, ${f.glow} 0%, rgba(0,0,0,0) 70%)`;
    }
    const counter = $("#folioCounter");
    if (counter) counter.textContent = `${f.id} / 10 · ${f.pill}`;
    $$("#folioDots .folio-dot-btn").forEach((b, i) => b.classList.toggle("active", i === state.folioIdx));
    $$("#mobileColorRail .mcr-pill").forEach((b, i) => {
      const act = i === state.folioIdx;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", String(act));
      if (act && window.innerWidth <= 1060) {
        const rail = $("#mobileColorRail");
        if (rail) {
          const targetLeft = b.offsetLeft - (rail.clientWidth - b.clientWidth) / 2;
          rail.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
        }
      }
    });
  }

  function setActiveFolio(idx, pauseAuto, scrollMobile) {
    const nextIdx = (idx + FAMILIES.length) % FAMILIES.length;
    state.folioIdx = nextIdx;
    let activeCard = null;
    $$("#folioAccordion .folio-card").forEach((card, i) => {
      const isAct = i === nextIdx;
      card.classList.toggle("active", isAct);
      card.setAttribute("aria-expanded", String(isAct));
      if (isAct) activeCard = card;
    });
    updateFolioAmbient();
    if (pauseAuto) setAutoTour(false);
    if (scrollMobile && activeCard && window.innerWidth <= 1060) {
      const acc = $("#folioAccordion");
      if (acc) {
        const targetLeft = activeCard.offsetLeft - (acc.clientWidth - activeCard.clientWidth) / 2;
        acc.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
      }
    }
  }

  function updateCardModeImages(famId, newFmt) {
    state.folioModes[famId] = newFmt;
    const f = FAMILIES.find((x) => x.id === famId);
    const card = document.querySelector(`.folio-card[data-folio-id="${famId}"]`);
    if (!f || !card) return;

    card.querySelectorAll(".fe-mode-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.folioMode === newFmt);
    });

    f.styles.forEach((sid) => {
      const s = stylesById[sid];
      if (!s) return;
      const tile = card.querySelector(`.fe-art-tile[data-open-style="${sid}"]`);
      if (!tile) return;
      const fObj = s.formats[newFmt] || s.formats.detailed_deck || s.formats.deck;
      const rec = fObj && (fObj.base || fObj.adv);
      tile.dataset.openFmt = newFmt;
      const wrap = tile.querySelector(".fe-tile-img-wrap");
      const img = tile.querySelector("img");
      if (wrap) wrap.classList.toggle("is-short", newFmt === "short");
      if (img) {
        img.style.opacity = "0.35";
        img.src = safeImg(rec);
        setTimeout(() => { img.style.opacity = "1"; }, 90);
      }
    });
  }

  function setAutoTour(on) {
    state.autoTour = Boolean(on);
    const btn = $("#folioAutoBtn");
    const lbl = $("#folioAutoLbl");
    const acc = $("#folioAccordion");
    if (btn) btn.setAttribute("aria-pressed", String(state.autoTour));
    if (lbl) lbl.textContent = state.autoTour ? "Auto-tour" : "Paused";
    if (acc) acc.classList.toggle("auto-playing", state.autoTour);
    clearInterval(autoTourTimer);
    if (state.autoTour) {
      autoTourTimer = setInterval(() => {
        if (!state.booth.open) setActiveFolio(state.folioIdx + 1, false);
      }, 4600);
    }
  }

  function initFolio() {
    const acc = $("#folioAccordion");
    acc.innerHTML = FAMILIES.map((f, idx) => buildFolioCardInner(f, idx)).join("");

    /* Remove initial dealing class after entrance settles so hover stays crisp */
    setTimeout(() => {
      $$("#folioAccordion .folio-card").forEach((c) => c.classList.remove("dealing"));
    }, 1200);

    const dots = $("#folioDots");
    dots.innerHTML = FAMILIES.map((f, idx) => `
      <button
        class="folio-dot-btn ${idx === state.folioIdx ? "active" : ""}"
        data-dot-idx="${idx}"
        style="background:${f.bg};"
        type="button"
        title="${f.id} ${esc(f.title)}"
        aria-label="Open family ${f.id} ${esc(f.title)}"
      ></button>
    `).join("");

    /* Mobile 10-Color Matte Spectrum Scrubber Pills */
    const rail = $("#mobileColorRail");
    if (rail) {
      rail.innerHTML = FAMILIES.map((f, idx) => `
        <button
          class="mcr-pill ${idx === state.folioIdx ? "active" : ""}"
          data-mcr-idx="${idx}"
          style="background:${f.bg};color:${f.fg};"
          type="button"
          aria-selected="${idx === state.folioIdx}"
        >${f.id} ${f.pill}</button>
      `).join("");
      rail.addEventListener("click", (e) => {
        const b = e.target.closest("[data-mcr-idx]");
        if (b) setActiveFolio(Number(b.dataset.mcrIdx), true, true);
      });
    }

    updateFolioAmbient();

    /* On mobile: sync active card, scale, color pill rail & ambient glow smoothly as user flicks carousel */
    let scrollSyncRaf = 0;
    acc.addEventListener("scroll", () => {
      if (window.innerWidth > 1060) return;
      if (scrollSyncRaf) return;
      scrollSyncRaf = requestAnimationFrame(() => {
        scrollSyncRaf = 0;
        const center = acc.scrollLeft + acc.clientWidth / 2;
        let bestIdx = state.folioIdx;
        let bestDist = Infinity;
        $$("#folioAccordion .folio-card").forEach((c, i) => {
          const cCenter = c.offsetLeft + c.clientWidth / 2;
          const d = Math.abs(cCenter - center);
          if (d < bestDist) { bestDist = d; bestIdx = i; }
        });
        if (bestIdx !== state.folioIdx) {
          state.folioIdx = bestIdx;
          $$("#folioAccordion .folio-card").forEach((c, i) => {
            c.classList.toggle("active", i === bestIdx);
            c.setAttribute("aria-expanded", String(i === bestIdx));
          });
          updateFolioAmbient();
        }
      });
    }, { passive: true });

    /* If deep-linked via ?fam= on mobile, scroll that card centered cleanly on boot; otherwise subtle nudge hint */
    if (window.innerWidth <= 1060) {
      if (state.folioIdx > 0) {
        const targetCard = acc.querySelector(`.folio-card[data-folio-idx="${state.folioIdx}"]`);
        if (targetCard) {
          acc.scrollLeft = Math.max(0, targetCard.offsetLeft - (acc.clientWidth - targetCard.clientWidth) / 2);
        }
        updateFolioAmbient();
      } else {
        acc.classList.add("nudge-hint");
        setTimeout(() => acc.classList.remove("nudge-hint"), 1800);
      }
    }

    /* Hover-expand on desktop pointer devices (with tiny 90ms intent debounce!) */
    let hoverTimer = null;
    acc.addEventListener("pointerenter", (e) => {
      if (window.innerWidth <= 1060 || e.pointerType !== "mouse") return;
      const card = e.target.closest(".folio-card");
      if (!card || card.classList.contains("active")) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => {
        setActiveFolio(Number(card.dataset.folioIdx), true);
      }, 95);
    }, true);

    acc.addEventListener("pointerleave", () => clearTimeout(hoverTimer), true);

    /* Click interactions inside Folio */
    acc.addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-folio-copy-md]");
      if (copyBtn) {
        e.stopPropagation();
        const s = getStyle(copyBtn.dataset.folioCopyMd);
        const f = s.formats.deck;
        copyText(getMdContent(s, f), "Copied " + f.filename + " (1 file powers all 6 modes!)");
        return;
      }

      const modeBtn = e.target.closest("[data-folio-mode]");
      if (modeBtn) {
        e.stopPropagation();
        setAutoTour(false);
        updateCardModeImages(modeBtn.dataset.folioFam, modeBtn.dataset.folioMode);
        return;
      }

      const artTile = e.target.closest(".fe-art-tile[data-open-style]");
      if (artTile) {
        e.stopPropagation();
        setAutoTour(false);
        openBooth(Number(artTile.dataset.openStyle), artTile.dataset.openFmt || "detailed_deck", "base");
        return;
      }

      const card = e.target.closest(".folio-card");
      if (card) {
        setActiveFolio(Number(card.dataset.folioIdx), true, true);
      }
    });

    acc.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); setActiveFolio(state.folioIdx + 1, true); }
      if (e.key === "ArrowLeft")  { e.preventDefault(); setActiveFolio(state.folioIdx - 1, true); }
    });

    $("#folioPrevBtn").addEventListener("click", () => setActiveFolio(state.folioIdx - 1, true, true));
    $("#folioNextBtn").addEventListener("click", () => setActiveFolio(state.folioIdx + 1, true, true));
    $("#folioAutoBtn").addEventListener("click", () => setAutoTour(!state.autoTour));
    dots.addEventListener("click", (e) => {
      const b = e.target.closest("[data-dot-idx]");
      if (b) setActiveFolio(Number(b.dataset.dotIdx), true, true);
    });

    /* Start subtle auto-tour on desktop unless reduced-motion or deep-linked */
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced && state.autoTour && window.innerWidth > 1060) {
      setAutoTour(true);
    } else {
      setAutoTour(false);
    }

    /* Footer family quick-jump links */
    const footFam = $("#footerFamilyLinks");
    if (footFam) {
      footFam.innerHTML = FAMILIES.map((f, i) =>
        `<a href="#folio" data-footer-fam-idx="${i}">${f.id} ${esc(f.pill)}</a>`
      ).join("");
      footFam.addEventListener("click", (e) => {
        const a = e.target.closest("[data-footer-fam-idx]");
        if (a) setActiveFolio(Number(a.dataset.footerFamIdx), true);
      });
    }
  }

  /* ========================================================================
     SCROLL REVEAL CHOREOGRAPHY + ANIMATED FIGURE COUNTERS
     ======================================================================== */
  function initScrollChoreography() {
    if (!("IntersectionObserver" in window)) return;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    document.documentElement.classList.add("js-anim");

    function animateCounter(el) {
      const target = Number(el.dataset.countTarget);
      if (!target || el.dataset.counted) return;
      el.dataset.counted = "1";
      const start = Math.max(0, Math.floor(target * 0.72));
      const dur = 680;
      const t0 = performance.now();
      function step(now) {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(start + (target - start) * eased);
        el.textContent = val.toLocaleString();
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    const revealEl = (el) => {
      if (!el) return;
      el.classList.add("in-view");
      el.querySelectorAll("[data-count-target]").forEach(animateCounter);
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealEl(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "80px 0px 80px 0px" });

    $$(".reveal-section").forEach((sec) => {
      const r = sec.getBoundingClientRect();
      if (r.top < window.innerHeight + 80) {
        revealEl(sec);
      } else {
        io.observe(sec);
      }
    });

    window.addEventListener("hashchange", () => {
      const target = location.hash ? $(location.hash) : null;
      if (target) revealEl(target.closest(".reveal-section") || target);
    });
  }

  /* ========================================================================
     ACT 4: FULL 39 WORLDS CATALOG
     ======================================================================== */
  function renderFilterPills() {
    const bar = $("#familyFilters");
    const allPill = `<button class="fam-filter-pill ${state.familyFilter === "all" ? "active" : ""}" data-fam-filter="all" type="button">All 39</button>`;
    const famPills = FAMILIES.map((f) => `
      <button class="fam-filter-pill ${state.familyFilter === f.id ? "active" : ""}" data-fam-filter="${f.id}" type="button">
        <span class="pill-swatch" style="background:${f.bg};"></span>
        <span>${f.id} ${f.pill}</span>
      </button>
    `).join("");
    bar.innerHTML = allPill + famPills;
  }

  function renderWorldCard(s, fam) {
    const imgDet = safeImg(s.formats.detailed_deck && s.formats.detailed_deck.base, s.formats.deck && s.formats.deck.base);
    const imgInf = safeImg(s.formats.infographic && s.formats.infographic.base, imgDet);
    const imgCin = safeImg(s.formats.cinematic && s.formats.cinematic.base, imgInf);

    const vCnt = s.verified_count || 0;
    const tCnt = s.target_count || 48;
    const isLocked = vCnt >= tCnt;
    const statusText = isLocked ? `${tCnt}/${tCnt} LOCKED` : `${vCnt}/${tCnt} Verified`;

    const swatches = (s.palette || []).slice(0, 5).map((hex) =>
      `<span class="dot-swatch" data-hex="${esc(hex)}" style="background:${esc(hex)}" title="Copy ${esc(hex)}"></span>`
    ).join("");

    return `
      <article class="world-card" data-style-id="${s.id}">
        <div class="wc-media">
          <div class="wc-main-shot" data-open-style="${s.id}" data-open-fmt="detailed_deck">
            <img loading="lazy" src="${esc(imgDet)}" alt="${esc(s.name)} Detailed Slides" />
            <span class="wc-shot-tag">DETAILED SLIDES</span>
          </div>
          <div class="wc-side-stack">
            <div class="wc-mini-shot" data-open-style="${s.id}" data-open-fmt="infographic">
              <img loading="lazy" src="${esc(imgInf)}" alt="${esc(s.name)} Infographic" />
              <span class="wc-shot-tag">INFOGRAPHIC</span>
            </div>
            <div class="wc-mini-shot" data-open-style="${s.id}" data-open-fmt="cinematic">
              <img loading="lazy" src="${esc(imgCin)}" alt="${esc(s.name)} Cinematic Video" />
              <span class="wc-shot-tag">CINEMATIC</span>
            </div>
          </div>
        </div>

        <div class="wc-body">
          <div class="wc-top">
            <div>
              <div class="wc-kicker">WORLD #${esc(s.num)} · ${esc(fam.pill)}</div>
              <h3 class="wc-title">${esc(s.name)}</h3>
              <div class="wc-medium">${esc(s.medium)}</div>
            </div>
            <span class="wc-status ${isLocked ? "locked" : ""}">${statusText}</span>
          </div>

          <p class="wc-desc">${esc(s.tagline)}</p>

          <div class="wc-palette-row">
            <div class="wc-swatches">${swatches}</div>
            <div class="wc-mode-dots">
              <button class="wc-fmt-chip" data-open-style="${s.id}" data-open-fmt="infographic" type="button" title="Standard Infographic">I</button>
              <button class="wc-fmt-chip" data-open-style="${s.id}" data-open-fmt="detailed_infographic" type="button" title="Detailed Infographic">DI</button>
              <button class="wc-fmt-chip" data-open-style="${s.id}" data-open-fmt="deck" type="button" title="Presenter Slides">P</button>
              <button class="wc-fmt-chip" data-open-style="${s.id}" data-open-fmt="detailed_deck" type="button" title="Detailed Slides">D</button>
              <button class="wc-fmt-chip" data-open-style="${s.id}" data-open-fmt="short" type="button" title="9:16 Video Short">S</button>
              <button class="wc-fmt-chip" data-open-style="${s.id}" data-open-fmt="cinematic" type="button" title="16:9 Cinematic Video">C</button>
            </div>
          </div>

          <div class="wc-actions">
            <div class="wc-quick-btns">
              <button class="wc-btn" data-quick-copy-md="${s.id}" type="button">Copy .md</button>
              <button class="wc-btn" data-quick-copy-prompt="${s.id}" type="button">Copy Prompt</button>
              <button class="wc-btn" data-quick-dl-md="${s.id}" type="button">DL Unified .md</button>
            </div>
            <button class="wc-btn-inspect" data-open-style="${s.id}" data-open-fmt="detailed_deck" type="button">All 6 Modes &rarr;</button>
          </div>
        </div>
      </article>`;
  }

  function renderWorldsCatalog() {
    const container = $("#worldsCatalog");
    const q = state.query.trim().toLowerCase();
    const activeFams = state.familyFilter === "all"
      ? FAMILIES
      : FAMILIES.filter((f) => f.id === state.familyFilter);

    const blocks = [];
    let count = 0;

    activeFams.forEach((fam) => {
      const famStyles = fam.styles
        .map((sid) => stylesById[sid])
        .filter((s) => {
          if (!s) return false;
          if (!q) return true;
          const hay = ["#" + s.num, s.name, s.medium, s.tagline, fam.id, fam.pill, fam.title, ...(s.palette || [])].join(" ").toLowerCase();
          return hay.includes(q);
        });

      const showCompiler = fam.id === "10" && (!q || "custom style compiler 40 open system".includes(q));
      if (!famStyles.length && !showCompiler) return;

      const cardsHtml = famStyles.map((s) => {
        count += 1;
        return renderWorldCard(s, fam);
      }).join("");

      const compilerCardHtml = showCompiler ? `
        <article class="compiler-world-card">
          <div>
            <div class="mono" style="font-size:11px;letter-spacing:0.12em;opacity:0.8;">SLOT #40 · OPEN SYSTEM</div>
            <h3>Custom Style Compiler</h3>
            <p>Turn any screenshot, film frame, or historical era into a reusable 1-file .md spec powering all 6 native Studio modes.</p>
          </div>
          <div class="cwc-schematic mono">
            <div>ANY IMAGE, FILM, OR ERA</div>
            <div>&darr;</div>
            <div class="cwc-core">STYLE COMPILER</div>
            <div>&darr;</div>
            <div>1 .MD FILE &rarr; ALL 6 STUDIO MODES</div>
          </div>
          <a class="cwc-btn" href="#compiler">Open Style Compiler &rarr;</a>
        </article>` : "";

      blocks.push(`
        <div class="family-group-block" id="family-${fam.id}">
          <div class="family-group-bar" style="background:${fam.bg};color:${fam.fg};">
            <div class="fgb-left">
              <span class="fgb-pill">${fam.id} / 10 · ${fam.pill}</span>
              <h3 class="fgb-title">${esc(fam.title)}</h3>
            </div>
            <p class="fgb-sub">${esc(fam.subtitle)}</p>
          </div>
          <div class="family-cards-grid">${cardsHtml}${compilerCardHtml}</div>
        </div>
      `);
    });

    if ($("#catalogMatchCount")) {
      $("#catalogMatchCount").textContent = count + " world" + (count === 1 ? "" : "s") + (state.familyFilter === "all" && !q ? " + #40" : "");
    }

    if (!blocks.length) {
      container.innerHTML = `<div style="text-align:center;padding:48px 20px;color:var(--ink-muted);border:1px dashed var(--border);border-radius:14px;">No visual worlds match "${esc(state.query)}". Try clearing your search.</div>`;
      return;
    }

    container.innerHTML = blocks.join("");
  }

  function initWorlds() {
    renderFilterPills();
    renderWorldsCatalog();

    $("#familyFilters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-fam-filter]");
      if (!btn) return;
      state.familyFilter = btn.dataset.famFilter;
      renderFilterPills();
      renderWorldsCatalog();
    });

    $("#searchInput").addEventListener("input", (e) => {
      state.query = e.target.value;
      renderWorldsCatalog();
    });

    $("#worldsCatalog").addEventListener("click", (e) => {
      const sw = e.target.closest("[data-hex]");
      if (sw) { e.stopPropagation(); copyText(sw.dataset.hex, "Copied " + sw.dataset.hex); return; }
      const qmd = e.target.closest("[data-quick-copy-md]");
      if (qmd) {
        e.stopPropagation();
        const s = getStyle(qmd.dataset.quickCopyMd);
        const f = s.formats.deck;
        copyText(getMdContent(s, f), "Copied " + f.filename + " (1 unified file powers all 6 Studio modes!)");
        return;
      }
      const qpr = e.target.closest("[data-quick-copy-prompt]");
      if (qpr) {
        e.stopPropagation();
        const s = getStyle(qpr.dataset.quickCopyPrompt);
        const f = s.formats.detailed_deck || s.formats.deck;
        copyText(f.focus_prompt, "Copied Detailed Slides trigger prompt for #" + s.num);
        return;
      }
      const qdl = e.target.closest("[data-quick-dl-md]");
      if (qdl) {
        e.stopPropagation();
        const s = getStyle(qdl.dataset.quickDlMd);
        const f = s.formats.deck;
        triggerDownload(f.filename, getMdContent(s, f));
        return;
      }
      const opener = e.target.closest("[data-open-style]");
      if (opener) openBooth(Number(opener.dataset.openStyle), opener.dataset.openFmt || "detailed_deck", "base");
    });
  }

  /* ========================================================================
     ACT 5: PROOF ROOM
     ======================================================================== */
  function renderExhibitSwitcher() {
    const list = DATA.nasa_stress || [];
    const tabs = $("#exhibitTopicTabs");
    const grid = $("#exhibitStageGrid");
    if (!tabs || !grid || !list.length) return;

    tabs.innerHTML = list.map((d) =>
      `<button class="domain-pill ${d.id === state.exhibitTopic ? "active" : ""}" data-exhibit-id="${esc(d.id)}" type="button">${esc(d.id)} · ${esc(d.label)}</button>`
    ).join("");

    const cur = list.find((d) => d.id === state.exhibitTopic) || list[0];
    grid.innerHTML = FORMAT_ORDER.map((fk) => {
      const rec = cur[fk] || cur.deck;
      const meta = FORMAT_META[fk];
      return `
        <div class="proof-tile ${fk === "short" ? "is-vert" : ""}" data-open-style="9" data-open-fmt="${fk}" data-open-dom="base">
          <div class="proof-tile-media"><img loading="lazy" src="${esc(safeImg(rec))}" alt="${esc(cur.label)} ${esc(meta.short)}" /></div>
          <div class="proof-tile-meta">
            <div class="proof-tile-fmt">${esc(meta.short)}</div>
            <div class="proof-tile-title">${esc((rec && rec.title) || cur.label)}</div>
          </div>
        </div>`;
    }).join("");
  }

  function renderAbSwitcher() {
    const sel = $("#abStyleSelect");
    if (sel && !sel.options.length) {
      sel.innerHTML = (DATA.styles || []).map((s) =>
        `<option value="${s.id}">#${esc(s.num)} ${esc(s.name)} (${s.verified_count || 0}/${s.target_count || 48})</option>`
      ).join("");
      sel.value = String(state.abStyleId);
    }

    const s = getStyle(state.abStyleId);
    if (!s) return;
    $("#abDomainBtns").innerHTML = [
      { key: "base", label: "Domain A: " + s.base_topic_label },
      { key: "adv",  label: "Opposite Domain B: " + s.adv_topic_label },
    ].map((o) =>
      `<button class="domain-pill ${o.key === state.abDomain ? "active" : ""}" data-ab-dom="${o.key}" type="button">${esc(o.label)}</button>`
    ).join("");

    $("#abStageGrid").innerHTML = FORMAT_ORDER.map((fk) => {
      const fObj = s.formats[fk] || s.formats.deck;
      const rec = state.abDomain === "adv" ? (fObj.adv || fObj.base) : fObj.base;
      const meta = FORMAT_META[fk];
      return `
        <div class="proof-tile ${fk === "short" ? "is-vert" : ""}" data-open-style="${s.id}" data-open-fmt="${fk}" data-open-dom="${state.abDomain}">
          <div class="proof-tile-media"><img loading="lazy" src="${esc(safeImg(rec))}" alt="${esc(s.name)} ${esc(meta.short)}" /></div>
          <div class="proof-tile-meta">
            <div class="proof-tile-fmt">${esc(meta.short)}</div>
            <div class="proof-tile-title">${esc((rec && rec.title) || s.name)}</div>
          </div>
        </div>`;
    }).join("");
  }

  function renderMatrixTable() {
    const tbody = $("#matrixBody");
    const isAdv = state.matrixMode === "adv";
    tbody.innerHTML = (DATA.styles || []).map((s) => {
      const topicLbl = isAdv ? s.adv_topic_label : s.base_topic_label;
      const cells = FORMAT_ORDER.map((fk) => {
        const fObj = s.formats[fk] || s.formats.deck;
        const rec = isAdv && fObj.adv ? fObj.adv : fObj.base;
        const domKey = isAdv && fObj.adv ? "adv" : "base";
        return `
          <td>
            <button class="matrix-thumb-btn ${fk === "short" ? "is-short" : ""}" data-open-style="${s.id}" data-open-fmt="${fk}" data-open-dom="${domKey}" type="button" title="${esc(s.name)} ${esc(FORMAT_META[fk].short)}">
              <img loading="lazy" src="${esc(safeImg(rec))}" alt="${esc(s.name)} ${fk}" />
            </button>
          </td>`;
      }).join("");
      return `
        <tr>
          <td class="matrix-world-cell">
            <div class="mw-num">#${esc(s.num)} · ${s.verified_count || 0}/${s.target_count || 48}</div>
            <div class="mw-name">${esc(s.name)}</div>
            <div class="mw-topic">${esc(topicLbl)}</div>
          </td>
          ${cells}
        </tr>`;
    }).join("");
  }

  function renderSafeguards() {
    $("#rulesGrid").innerHTML = (DATA.empirical_rules || []).map((r) => `
      <article class="safeguard-card">
        <div class="sg-num">SAFEGUARD ${String(r.num).padStart(2, "0")}</div>
        <h4>${esc(r.title)}</h4>
        <p>${esc(r.detail)}</p>
      </article>
    `).join("");

    $("#baGrid").innerHTML = (DATA.before_after || []).map((b) => `
      <article class="ba-card">
        <div class="ba-head">
          <span class="ba-title">${esc(b.title)}</span>
          <span class="ba-badge">${esc(b.rule)}</span>
        </div>
        <img loading="lazy" src="${esc(b.strip_img)}" alt="${esc(b.title)}" />
        <div class="ba-foot"><strong>Diagnosis &amp; Fix:</strong> ${esc(b.summary)}</div>
      </article>
    `).join("");
  }

  function initProofRoom() {
    renderExhibitSwitcher();
    renderAbSwitcher();
    renderMatrixTable();
    renderSafeguards();

    $("#proofTabsBar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-proof-tab]");
      if (!btn) return;
      state.proofTab = btn.dataset.proofTab;
      $$("#proofTabsBar .proof-tab").forEach((b) => b.classList.toggle("active", b === btn));
      $$(".proof-panel").forEach((p) => p.classList.toggle("active", p.id === "proofPanel-" + state.proofTab));
    });

    $("#exhibitTopicTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-exhibit-id]");
      if (btn) { state.exhibitTopic = btn.dataset.exhibitId; renderExhibitSwitcher(); }
    });

    $("#abStyleSelect").addEventListener("change", (e) => {
      state.abStyleId = Number(e.target.value);
      state.abDomain = "base";
      renderAbSwitcher();
    });

    $("#abDomainBtns").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ab-dom]");
      if (btn) { state.abDomain = btn.dataset.abDom; renderAbSwitcher(); }
    });

    $("#matrixModeBase").addEventListener("click", () => {
      state.matrixMode = "base";
      $("#matrixModeBase").classList.add("active");
      $("#matrixModeAdv").classList.remove("active");
      renderMatrixTable();
    });
    $("#matrixModeAdv").addEventListener("click", () => {
      state.matrixMode = "adv";
      $("#matrixModeAdv").classList.add("active");
      $("#matrixModeBase").classList.remove("active");
      renderMatrixTable();
    });

    $("#proof").addEventListener("click", (e) => {
      const target = e.target.closest("[data-open-style]");
      if (target) openBooth(Number(target.dataset.openStyle), target.dataset.openFmt || "detailed_deck", target.dataset.openDom || "base");
    });
  }

  /* ========================================================================
     ACT 3: 30-SECOND QUICKSTART
     ======================================================================== */
  function renderQuickstart() {
    const sel = $("#qsStyleSelect");
    if (sel && !sel.options.length) {
      sel.innerHTML = (DATA.styles || []).map((s) =>
        `<option value="${s.id}">#${esc(s.num)} ${esc(s.name)}</option>`
      ).join("");
      sel.value = String(state.qsStyleId);
    }

    const s = getStyle(state.qsStyleId);
    if (!s) return;
    const fObj = s.formats[state.qsFmt] || s.formats.detailed_deck || s.formats.deck;
    const meta = FORMAT_META[state.qsFmt] || FORMAT_META.detailed_deck;

    $("#qsFileRef").textContent = fObj.filename;
    $("#qsClickPath").textContent = meta.clickPath;
    $("#qsPromptPre").textContent = fObj.focus_prompt || "";
    $("#qsMdFilename").textContent = "styles/" + fObj.filename;
    $("#qsMdPreview").textContent = getMdContent(s, fObj);

    const vBox = $("#qsVideoNoteBox");
    if (vBox) {
      if (fObj.producer_notes_override && (state.qsFmt === "short" || state.qsFmt === "cinematic")) {
        vBox.style.display = "";
        if ($("#qsNotesPre")) $("#qsNotesPre").textContent = fObj.producer_notes_override;
      } else {
        vBox.style.display = "none";
      }
    }

    $$("#qsModeTabs .code-tab").forEach((b) => b.classList.toggle("active", b.dataset.qsFmt === state.qsFmt));
  }

  function initQuickstart() {
    renderQuickstart();
    $("#qsModeTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qs-fmt]");
      if (btn) { state.qsFmt = btn.dataset.qsFmt; renderQuickstart(); }
    });
    $("#qsStyleSelect").addEventListener("change", (e) => { state.qsStyleId = Number(e.target.value); renderQuickstart(); });
    $("#qsCopyPromptBtn").addEventListener("click", () => {
      const s = getStyle(state.qsStyleId);
      const fObj = s.formats[state.qsFmt] || s.formats.deck;
      copyText(fObj.focus_prompt, "Copied " + FORMAT_META[state.qsFmt].short + " prompt!");
    });
    if ($("#qsCopyNotesBtn")) {
      $("#qsCopyNotesBtn").addEventListener("click", () => {
        const s = getStyle(state.qsStyleId);
        const fObj = s.formats[state.qsFmt] || s.formats.short;
        if (fObj && fObj.producer_notes_override) {
          copyText(fObj.producer_notes_override, "Copied Review Producer Notes follow-up!");
        }
      });
    }
    $("#qsCopyMdBtn").addEventListener("click", () => {
      const s = getStyle(state.qsStyleId);
      const fObj = s.formats.deck;
      copyText(getMdContent(s, fObj), "Copied " + fObj.filename);
    });
    $("#qsDownloadMdBtn").addEventListener("click", () => {
      const s = getStyle(state.qsStyleId);
      const fObj = s.formats.deck;
      triggerDownload(fObj.filename, getMdContent(s, fObj));
    });
  }

  /* ========================================================================
     ACT 6: SLOT #40 STYLE COMPILER
     ======================================================================== */
  function initCompiler() {
    const prompts = DATA.forge_prompts || [];
    const activePrompts = prompts.length ? prompts : [
      { title: "Aesthetic Description", prompt: "Compile ONE unified v2 .md Style File (powering all 6 Studio modes) for a 1970s sunlit opaque architectural gouache aesthetic." },
    ];

    $("#forgePromptsList").innerHTML = activePrompts.map((p, idx) => `
      <div class="starter-card">
        <div class="starter-head">
          <span class="starter-title">${esc(p.title)}</span>
          <button class="code-copy-icon" data-copy-starter="${idx}" type="button">Copy</button>
        </div>
        <p class="starter-text">${esc(p.prompt)}</p>
      </div>
    `).join("");

    $("#forgeFilesGrid").innerHTML = (DATA.forge_files || []).map((f, idx) => `
      <div class="cfile-card">
        <div class="cfile-head">
          <span class="cfile-name">${esc(f.filename)}</span>
          <div class="cfile-actions">
            <button class="code-copy-icon" data-copy-cfile="${idx}" type="button">Copy</button>
            <button class="code-copy-icon" data-dl-cfile="${idx}" type="button">DL</button>
          </div>
        </div>
        <p class="cfile-summary">${esc(f.summary || f.title)}</p>
      </div>
    `).join("");

    $("#copyCustomInstrBtn").addEventListener("click", () => {
      if (DATA.compiler_custom_instructions) {
        copyText(DATA.compiler_custom_instructions, "Copied Style Compiler Custom Chat Instructions!");
      }
    });

    $("#compiler").addEventListener("click", (e) => {
      const cp = e.target.closest("[data-copy-starter]");
      if (cp) { const item = activePrompts[Number(cp.dataset.copyStarter)]; if (item) copyText(item.prompt, "Copied starter: " + item.title); return; }
      const cf = e.target.closest("[data-copy-cfile]");
      if (cf) { const f = (DATA.forge_files || [])[Number(cf.dataset.copyCfile)]; if (f) copyText(f.content, "Copied " + f.filename); return; }
      const df = e.target.closest("[data-dl-cfile]");
      if (df) { const f = (DATA.forge_files || [])[Number(df.dataset.dlCfile)]; if (f) triggerDownload(f.filename, f.content); }
    });
  }

  /* ========================================================================
     WORLD INSPECTION MODAL
     ======================================================================== */
  function openBooth(styleId, format, domain) {
    state.booth.open = true;
    state.booth.styleId = styleId;
    state.booth.format = format || "detailed_deck";
    state.booth.domain = domain || "base";
    state.booth.step1Done = false;
    state.booth.step2Done = false;
    renderBooth();
    $("#boothModal").classList.add("open");
    document.body.classList.add("modal-open");
  }

  function closeBooth() {
    state.booth.open = false;
    $("#boothModal").classList.remove("open");
    document.body.classList.remove("modal-open");
  }

  function renderBooth() {
    const s = getStyle(state.booth.styleId);
    if (!s) return;
    const fam = famByStyleId[s.id] || FAMILIES[0];
    const fmt = state.booth.format;
    const fObj = s.formats[fmt] || s.formats.deck;
    const meta = FORMAT_META[fmt] || FORMAT_META.deck;
    const hasAdv = Boolean(fObj.adv && fObj.adv !== fObj.base);
    if (state.booth.domain === "adv" && !hasAdv) state.booth.domain = "base";

    const rec = state.booth.domain === "adv" ? fObj.adv : fObj.base;

    $("#boothAccentBar").style.background = fam.bg;
    $("#boothKicker").textContent = "WORLD #" + s.num + " · " + fam.id + " / 10 " + fam.pill + " · " + s.medium.toUpperCase();
    $("#boothTitle").textContent = s.name;

    $$("#boothFormatTabs .modal-fmt-tab").forEach((b) => b.classList.toggle("active", b.dataset.fmt === fmt));

    $("#boothDomA").textContent = "Domain A: " + ((fObj.base && fObj.base.topic_label) || s.base_topic_label);
    $("#boothDomB").textContent = "Domain B: " + ((fObj.adv && fObj.adv.topic_label) || s.adv_topic_label);
    $("#boothDomB").style.display = hasAdv ? "" : "none";
    $("#boothDomA").classList.toggle("active", state.booth.domain === "base");
    $("#boothDomB").classList.toggle("active", state.booth.domain === "adv");

    const frame = $("#boothImgFrame");
    frame.classList.toggle("is-short", fmt === "short");
    $("#boothImg").src = safeImg(rec);
    $("#boothImg").alt = s.name + " " + meta.label;
    $("#boothArtifactTitle").textContent = (rec && rec.title) || s.name;
    $("#boothAuditNote").textContent = (rec && rec.status_label) || "Verified Live Studio Capture";

    const linkSlot = $("#boothLiveLinkSlot");
    if (CONFIG.PUBLIC_ARTIFACT_LINKS && rec && rec.public_url) {
      linkSlot.innerHTML = `<a class="btn-ghost sm" href="${esc(rec.public_url)}" target="_blank" rel="noopener noreferrer">Open Live Artifact &nearr;</a>`;
    } else {
      linkSlot.innerHTML = `<span class="mono" style="font-size:11px;color:var(--status-green);">Unedited Studio Capture</span>`;
    }

    $("#boothSwatches").innerHTML = (s.palette || []).slice(0, 5).map((hex) =>
      `<span class="hex-chip" data-hex="${esc(hex)}"><span class="hex-chip-dot" style="background:${esc(hex)}"></span>${esc(hex)}</span>`
    ).join("");

    $("#ticketFilename").textContent = fObj.filename;
    $("#ticketStudioPath").textContent = meta.clickPath;
    $("#ticketFocusPrompt").textContent = fObj.focus_prompt || "";
    $("#ticketFmtBadge").textContent = meta.short;
    $("#ticketRawMd").textContent = getMdContent(s, fObj);

    const notesBox = $("#ticketNotesBox");
    if (fObj.producer_notes_override) {
      notesBox.style.display = "";
      $("#ticketNotesPre").textContent = fObj.producer_notes_override;
    } else {
      notesBox.style.display = "none";
    }

    $("#ticketStep1").classList.toggle("done", state.booth.step1Done);
    $("#step1Check").textContent = state.booth.step1Done ? "Copied" : "1 file -> 6 modes";
    $("#ticketStep2").classList.toggle("done", state.booth.step2Done);
    $("#step2Check").textContent = state.booth.step2Done ? "Copied" : "Studio";
  }

  function initBooth() {
    $("#boothClose").addEventListener("click", closeBooth);
    $("#boothModal").addEventListener("click", (e) => { if (e.target === $("#boothModal")) closeBooth(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && state.booth.open) closeBooth(); });

    /* Native iOS-style Swipe-Down-to-Dismiss on Mobile Bottom Sheet */
    const sheet = $("#boothSheet");
    if (sheet) {
      let sy = 0;
      let dragging = false;
      let curDy = 0;
      sheet.addEventListener("touchstart", (e) => {
        if (window.innerWidth > 540 || e.touches.length !== 1) return;
        const onHandle = Boolean(e.target.closest("#sheetHandleRow, .modal-head"));
        if (onHandle || sheet.scrollTop <= 2) {
          sy = e.touches[0].clientY;
          curDy = 0;
          dragging = true;
          sheet.style.transition = "none";
        }
      }, { passive: true });

      sheet.addEventListener("touchmove", (e) => {
        if (!dragging || !e.touches.length) return;
        const dy = e.touches[0].clientY - sy;
        if (dy > 0) {
          curDy = dy;
          sheet.style.transform = `translateY(${Math.min(dy, 360)}px)`;
        }
      }, { passive: true });

      sheet.addEventListener("touchend", () => {
        if (!dragging) return;
        dragging = false;
        sheet.style.transition = "";
        sheet.style.transform = "";
        if (curDy > 82) closeBooth();
      }, { passive: true });
    }

    /* Optional ?open=<styleId> deep-link hook for direct world inspection */
    try {
      const qp = new URLSearchParams(window.location.search);
      const qOpen = qp.get("open");
      if (qOpen) openBooth(Number(qOpen), qp.get("fmt") || "detailed_deck", "base");
    } catch (_) {}

    $("#boothFormatTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-fmt]");
      if (btn) { state.booth.format = btn.dataset.fmt; state.booth.step2Done = false; renderBooth(); }
    });
    $("#boothDomA").addEventListener("click", () => { state.booth.domain = "base"; renderBooth(); });
    $("#boothDomB").addEventListener("click", () => { state.booth.domain = "adv"; renderBooth(); });
    $("#boothSwatches").addEventListener("click", (e) => {
      const sw = e.target.closest("[data-hex]");
      if (sw) copyText(sw.dataset.hex, "Copied " + sw.dataset.hex);
    });
    $("#copyMdBtn").addEventListener("click", () => {
      const s = getStyle(state.booth.styleId);
      const fObj = s.formats[state.booth.format] || s.formats.deck;
      copyText(getMdContent(s, fObj), "Copied " + fObj.filename);
      state.booth.step1Done = true;
      renderBooth();
    });
    $("#downloadMdBtn").addEventListener("click", () => {
      const s = getStyle(state.booth.styleId);
      const fObj = s.formats[state.booth.format] || s.formats.deck;
      triggerDownload(fObj.filename, getMdContent(s, fObj));
      state.booth.step1Done = true;
      renderBooth();
    });
    $("#copyPromptBtn").addEventListener("click", () => {
      const s = getStyle(state.booth.styleId);
      const fObj = s.formats[state.booth.format] || s.formats.deck;
      copyText(fObj.focus_prompt, "Copied trigger prompt for " + FORMAT_META[state.booth.format].short);
      state.booth.step2Done = true;
      renderBooth();
    });
    $("#copyNotesBtn").addEventListener("click", () => {
      const s = getStyle(state.booth.styleId);
      const fObj = s.formats[state.booth.format] || s.formats.deck;
      if (fObj.producer_notes_override) copyText(fObj.producer_notes_override, "Copied Review Producer Notes lock");
    });
  }

  /* Tactile 3D perspective tilt + specular glass sheen on desktop hover (respects reduced motion) */
  function init3DCardTilt() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia && !window.matchMedia("(hover: hover)").matches) return;
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".fe-art-tile, .world-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const maxTilt = card.classList.contains("fe-art-tile") ? 6.5 : 4.0;
      const rx = (0.5 - py) * maxTilt;
      const ry = (px - 0.5) * maxTilt;
      card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
    }, { passive: true });
    document.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".fe-art-tile, .world-card");
      if (!card || card.contains(e.relatedTarget)) return;
      card.style.transform = "";
    }, { passive: true });
  }

  /* ========================================================================
     ACT 1.5: NANO BANANA 3 BLIND SxS SPOTLIGHT (WIPE COMPARE + BANANA BURST)
     ======================================================================== */
  function initNb3Spotlight() {
    const stage = $("#nb3WipeStage");
    const range = $("#nb3WipeRange");
    const tabsBar = $("#nb3PairTabs");
    const imgBefore = $("#nb3ImgBefore");
    const imgAfter = $("#nb3ImgAfter");
    const lblLeft = $("#nb3LabelLeft");
    const lblRight = $("#nb3LabelRight");
    const verdictMeta = $("#nb3VerdictMeta");
    const verdictText = $("#nb3VerdictText");
    const inspectBtn = $("#nb3InspectStyleBtn");
    const editToggleBtn = $("#nb3EditToggleBtn");
    const bananaBtn = $("#nb3BananaBtn");
    if (!stage || !range || !tabsBar) return;

    const NB3_PAIRS = {
      p18: {
        before: "./assets/nb3_sxs/slider_p18_before.jpg",
        after: "./assets/nb3_sxs/slider_p18_after.jpg",
        altBefore: "Pre-NB3 Dec 13 Detailed Infographic in Scale-Model Assembly Manual style",
        altAfter: "Nano Banana 3 1-shot Detailed Infographic in Scale-Model Assembly Manual style",
        leftLbl: "BEFORE · PRE-NB3 · 5.5/10",
        rightLbl: "AFTER · NANO BANANA 3 · 8.5/10",
        meta: "P18 · #02 SCALE-MODEL ASSEMBLY MANUAL · DETAILED INFOGRAPHIC · DECISIVE (+3.0) · GARBLED 9 \u2192 1",
        verdict: "Crisp exploded sprue kit with six clean numbered callouts vs. dense Pre-NB3 tables with 9 garbled terms. Generated 1-shot natively in Gemini Notebook.",
        styleId: 2,
        fmt: "detailed_infographic",
        btnLabel: "Get #02 .md Style File",
        defaultWipe: 52,
      },
      p10: {
        before: "./assets/nb3_sxs/slider_p10_before.jpg",
        after: "./assets/nb3_sxs/slider_p10_after.jpg",
        altBefore: "Pre-NB3 Dec 13 Detailed Infographic in Cathedral Stained Glass style",
        altAfter: "Nano Banana 3 1-shot Detailed Infographic in Cathedral Stained Glass style",
        leftLbl: "BEFORE · PRE-NB3 · 5.6/10",
        rightLbl: "AFTER · NANO BANANA 3 · 8.5/10",
        meta: "P10 · #07 CATHEDRAL STAINED GLASS · DETAILED INFOGRAPHIC · DECISIVE (+2.9) · GARBLED 6 \u2192 0",
        verdict: "Authentic five-lancet Gothic cathedral window with flawless captions vs. crowded Pre-NB3 panels with 6 garbles. Zero retries inside Gemini Notebook.",
        styleId: 7,
        fmt: "detailed_infographic",
        btnLabel: "Get #07 .md Style File",
        defaultWipe: 50,
      },
      p28: {
        before: "./assets/nb3_sxs/slider_p28_before.jpg",
        after: "./assets/nb3_sxs/slider_p28_after.jpg",
        altBefore: "Pre-NB3 Dec 13 Detailed Deck cover in 1958 Swiss Brutalist Poster style",
        altAfter: "Nano Banana 3 1-shot Detailed Deck cover in 1958 Swiss Brutalist Poster style",
        leftLbl: "BEFORE · PRE-NB3 · 5.8/10",
        rightLbl: "AFTER · NANO BANANA 3 · 8.8/10",
        meta: "P28 · #22 1958 SWISS BRUTALIST POSTER · DETAILED DECK · DECISIVE (+3.0) · GARBLED 1 \u2192 0",
        verdict: "Clean architectural Swiss grid cover and exact molecular stoichiometry vs. struck-through Pre-NB3 headline and empty header cell.",
        styleId: 22,
        fmt: "detailed_deck",
        btnLabel: "Get #22 .md Style File",
        defaultWipe: 50,
      },
      edit1: {
        before: "./assets/nb3_sxs/slider_edit1_before.jpg",
        after: "./assets/nb3_sxs/slider_edit1_after.jpg",
        altBefore: "Original 3D Isometric Cutaway slide before Nano Banana 3 headline edit",
        altAfter: "Nano Banana 3 edited 3D Isometric Cutaway slide reading Inside the Solar Engine with artwork intact",
        leftLbl: "BEFORE EDIT · ORIGINAL SLIDE",
        rightLbl: "AFTER NB3 EDIT · \"INSIDE THE SOLAR ENGINE\" · 25.4s",
        meta: "SLIDE EDITING · #30 3D ISOMETRIC CUTAWAY · EDIT ONE LINE, KEEP THE WHOLE SLIDE · 99.6% INTACT",
        verdict: "Edit one line. Keep the whole slide. Asked Gemini Notebook to swap only the bottom caption to \"Inside the Solar Engine\" and the entire 3D isometric artwork stayed 99.6% identical with 0 accidental redraws.",
        styleId: 30,
        fmt: "deck",
        btnLabel: "Get #30 .md Style File",
        defaultWipe: 32,
        isEdit: true,
      },
    };

    let activeKey = "p18";

    function setWipe(pct) {
      const clamped = Math.max(4, Math.min(96, Number(pct) || 50));
      stage.style.setProperty("--wipe", clamped + "%");
      range.value = String(clamped);
    }

    function setLegendText(el, text) {
      if (!el) return;
      const spans = el.querySelectorAll("span");
      if (spans.length >= 2) {
        spans[1].textContent = text;
      } else {
        el.textContent = text;
      }
    }

    function renderNb3Pair(key) {
      const item = NB3_PAIRS[key] || NB3_PAIRS.p18;
      activeKey = key;

      imgBefore.src = item.before;
      imgBefore.alt = item.altBefore;
      imgAfter.src = item.after;
      imgAfter.alt = item.altAfter;
      stage.classList.toggle("is-edit-mode", Boolean(item.isEdit));
      setLegendText(lblLeft, item.leftLbl);
      setLegendText(lblRight, item.rightLbl);
      verdictMeta.textContent = item.meta;
      verdictText.textContent = item.verdict;

      if (inspectBtn) {
        inspectBtn.textContent = item.btnLabel;
        inspectBtn.dataset.nb3StyleId = String(item.styleId);
        inspectBtn.dataset.nb3Fmt = item.fmt;
      }

      if (editToggleBtn) {
        editToggleBtn.style.display = "none";
      }

      $$("#nb3PairTabs .nb3-pair-tab").forEach((b) => {
        const isOn = b.dataset.nb3Pair === key;
        b.classList.toggle("active", isOn);
        b.setAttribute("aria-selected", String(isOn));
      });

      setWipe(item.defaultWipe);
    }

    range.addEventListener("input", () => setWipe(range.value));
    tabsBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-nb3-pair]");
      if (btn) renderNb3Pair(btn.dataset.nb3Pair);
    });

    if (inspectBtn) {
      inspectBtn.addEventListener("click", () => {
        const sid = Number(inspectBtn.dataset.nb3StyleId || 2);
        const fmt = inspectBtn.dataset.nb3Fmt || "detailed_infographic";
        openBooth(sid, fmt, "base");
      });
    }

    /* Clickable 3D Nano Banana Badge with Festive Particle Burst */
    if (bananaBtn) {
      let taps = 0;
      const statusEl = $("#nb3BananaStatus");
      const counterEl = $("#nb3BananaCounter");
      const milestones = [
        "35 / 48 independent blind wins (72.9%)!",
        "12 / 12 Standard Infographics swept!",
        "-97.9% garbled text on Infographics (96 \u2192 2)!",
        "6-0 decisive blind wins for Nano Banana 3!",
        "99.6% Slide Editing pixel stability!",
        "All 39 .md styles run natively in Gemini Notebook!",
      ];
      const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      bananaBtn.addEventListener("click", () => {
        taps += 1;
        bananaBtn.classList.add("is-popping");
        setTimeout(() => bananaBtn.classList.remove("is-popping"), 150);

        if (statusEl) statusEl.textContent = "Receipt " + (((taps - 1) % milestones.length) + 1) + " of " + milestones.length;
        if (counterEl) counterEl.textContent = "72.9% BLIND WIN RATE · 1-SHOT";
        showToast(milestones[(taps - 1) % milestones.length]);

        if (prefersReduced) return;
        const rect = bananaBtn.getBoundingClientRect();
        const originX = rect.left + Math.min(48, rect.width * 0.22);
        const originY = rect.top + rect.height * 0.5;
        const count = 8;
        const luminousSvg = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="4.2" stroke="currentColor" stroke-width="1.75"/><path d="M3.2 12.5C6.1 11.1 9.0 11.1 11.9 11.9" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><path d="M17.3 13.7H20.8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><path d="M13.5 6.8H15.5V8.6C16.8 10.1 17.5 12.1 17.1 14.1C16.5 16.7 13.9 18.0 10.9 17.7C8.9 17.5 7.4 16.3 6.9 15.1C6.7 14.6 7.0 14.1 7.6 14.1C10.5 14.1 12.8 12.4 13.3 9.5C13.4 8.7 13.5 7.7 13.5 6.8Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

        for (let i = 0; i < count; i += 1) {
          const p = document.createElement("span");
          p.className = "nb3-burst-particle";
          p.innerHTML = luminousSvg;
          p.style.color = i % 3 === 0 ? "#76bbff" : "#ecdf77";
          p.style.left = originX + "px";
          p.style.top = originY + "px";
          p.style.opacity = "1";
          p.style.transform = "translate(-50%, -50%) scale(0.45) rotate(0deg)";
          document.body.appendChild(p);

          const angle = (-Math.PI * 0.92) + (Math.random() * Math.PI * 1.35);
          const dist = 60 + Math.random() * 105;
          const dx = Math.cos(angle) * dist;
          const dy = Math.sin(angle) * dist - 22;
          const rot = (Math.random() - 0.5) * 90;
          const sc = 0.72 + Math.random() * 0.45;

          requestAnimationFrame(() => {
            p.style.transform = `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px)) scale(${sc.toFixed(2)}) rotate(${rot.toFixed(0)}deg)`;
            p.style.opacity = "0";
          });
          setTimeout(() => p.remove(), 900);
        }
      });
    }
  }

  /* Boot */
  initHeader();
  initFolio();
  initNb3Spotlight();
  initScrollChoreography();
  initWorlds();
  initProofRoom();
  initQuickstart();
  initCompiler();
  initBooth();
  init3DCardTilt();
})();
