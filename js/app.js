/**
 * Interactive Application Controller for
 * Jaffria Welfare Organization Jamke Chattha
 */

(function () {
  "use strict";

  const DATA = window.JWO_DATA;
  if (!DATA) return;

  const state = {
    lang: localStorage.getItem("jwo_lang") || "en",
    theme: localStorage.getItem("jwo_theme") || "light",
    activeTab: "overview",
    calcMembers: 50,
    calcTier: 500,
    principleCat: "twentyFour",
    allArticlesOpen: true,
    remoteCeoGallery: []
  };

  // Inline SVG Icons Library (crisp, zero external dependency)
  const ICONS = {
    home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    history: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    activity: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    "check-circle": '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    compass: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    "book-open": '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    sparkles: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>',
    phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    book: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    briefcase: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    graduation: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    medical: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M2 12h20"/></svg>',
    heart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    landmark: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>',
    droplet: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    mosque: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3c-2.5 2-4 4.5-4 7h8c0-2.5-1.5-5-4-7z"/><path d="M4 21v-8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8"/><line x1="2" y1="21" x2="22" y2="21"/></svg>',
    chevron: '<svg class="article-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>'
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  /* ============================================================
     Theme & Language Synchronization
     ============================================================ */
  function applyTheme(theme) {
    state.theme = theme;
    localStorage.setItem("jwo_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);

    const t = DATA.ui[state.lang];
    const icon = document.getElementById("themeIcon");
    const label = document.getElementById("themeLabel");
    if (theme === "dark") {
      icon.innerHTML = ICONS.sparkles;
      label.textContent = t.themeLightLabel;
    } else {
      icon.innerHTML = ICONS.droplet;
      label.textContent = t.themeDarkLabel;
    }
  }

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem("jwo_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";

    document.querySelectorAll("[data-lang-select]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.langSelect === lang);
    });

    renderAll();
    applyTheme(state.theme);
  }

  /* ============================================================
     Tab Routing
     ============================================================ */
  function switchTab(tabId, pushHash = true) {
    const valid = DATA.ui.en.tabs.some((t) => t.id === tabId);
    const target = valid ? tabId : "overview";
    state.activeTab = target;

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const isActive = btn.dataset.tabId === target;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `panel-${target}`);
    });

    // Close mobile drawer after selection
    const nav = document.getElementById("tabNav");
    const menuBtn = document.getElementById("mobileMenuBtn");
    nav.classList.remove("mobile-open");
    menuBtn.setAttribute("aria-expanded", "false");

    if (pushHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ============================================================
     Render Functions
     ============================================================ */
  function renderHeaderAndTabs() {
    const t = DATA.ui[state.lang];
    document.getElementById("headerOrgName").textContent = t.orgName;
    document.getElementById("headerTagline").textContent = `${t.tagline} • ${t.sacredMotto}`;

    const tabList = document.getElementById("tabList");
    tabList.innerHTML = "";
    t.tabs.forEach((tab) => {
      const li = el("li");
      const btn = el("button", "tab-btn");
      btn.type = "button";
      btn.id = `tab-${tab.id}`;
      btn.dataset.tabId = tab.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.activeTab === tab.id));
      if (state.activeTab === tab.id) btn.classList.add("active");
      btn.innerHTML = `${ICONS[tab.icon] || ""}<span></span>`;
      btn.querySelector("span").textContent = tab.label;
      btn.addEventListener("click", () => switchTab(tab.id));
      li.appendChild(btn);
      tabList.appendChild(li);
    });
  }

  function renderMediaGrid(gridId, items, badgeFieldPrefix) {
    const lang = state.lang;
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = "";

    items.forEach((p) => {
      const card = el("article", "poster-card");
      card.tabIndex = 0;
      const img = el("img", "poster-thumb");
      img.src = p.src;
      img.alt = lang === "ur" ? p.urTitle : p.enTitle;
      img.loading = "lazy";

      const body = el("div", "poster-body");
      if (badgeFieldPrefix) {
        const badgeText = lang === "ur" ? p[`${badgeFieldPrefix}Ur`] : p[`${badgeFieldPrefix}En`];
        if (badgeText) body.appendChild(el("span", "card-badge", badgeText));
      }
      body.appendChild(el("h3", "", lang === "ur" ? p.urTitle : p.enTitle));
      body.appendChild(el("p", "", lang === "ur" ? p.urDesc : p.enDesc));

      card.appendChild(img);
      card.appendChild(body);
      const open = () => openLightbox(p.src, lang === "ur" ? p.urTitle : p.enTitle, lang === "ur" ? p.urDesc : p.enDesc);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
      grid.appendChild(card);
    });
  }

  function renderOverview() {
    const t = DATA.ui[state.lang];
    const lang = state.lang;

    document.getElementById("heroBadge").textContent = t.nonPoliticalBadge;
    document.getElementById("heroTitle").textContent = t.orgName;
    document.getElementById("heroMotto").textContent = `${t.sacredMotto} — ${t.tagline}`;
    document.querySelector("#heroLocation span").textContent = t.location;
    document.getElementById("ctaDonate").textContent = t.hero.ctaDonate;
    document.getElementById("ctaJoin").textContent = t.hero.ctaJoin;
    document.getElementById("ctaConstitution").textContent = t.hero.ctaConstitution;
    document.getElementById("ctaCurrent").textContent = t.hero.ctaCurrent;

    // Stats (5 boxes including 70 Members & 100% Transparency)
    const statsGrid = document.getElementById("statsGrid");
    statsGrid.innerHTML = "";
    t.hero.stats.forEach((s) => {
      const card = el("div", "stat-card");
      card.appendChild(el("span", "stat-value", s.value));
      card.appendChild(el("span", "stat-label", s.label));
      statsGrid.appendChild(card);
    });

    // 9 Aims
    document.getElementById("aimsTitle").textContent = t.sections.aimsTitle;
    document.getElementById("aimsSubtitle").textContent = t.sections.aimsSubtitle;
    const aimsGrid = document.getElementById("aimsGrid");
    aimsGrid.innerHTML = "";
    DATA.aims.forEach((aim) => {
      const item = aim[lang];
      const card = el("article", "card");
      const iconBox = el("div", "card-icon");
      iconBox.innerHTML = ICONS[aim.icon] || ICONS.heart;
      card.appendChild(iconBox);
      card.appendChild(el("h3", "", `${aim.id}. ${item.title}`));
      card.appendChild(el("p", "", item.desc));
      aimsGrid.appendChild(card);
    });

    // Calculator
    document.getElementById("calcTitle").textContent = t.calculator.title;
    document.getElementById("calcSubtitle").textContent = t.calculator.subtitle;
    document.getElementById("calcMembersLabel").textContent = t.calculator.membersLabel;
    document.getElementById("calcTierLabel").textContent = t.calculator.tierLabel;
    document.getElementById("calcMonthlyLabel").textContent = t.calculator.monthlyTotalLabel;
    document.getElementById("calcYearlyLabel").textContent = t.calculator.yearlyTotalLabel;
    document.getElementById("calcRuleNote").textContent = t.calculator.ruleNote;
    updateCalculatorDisplay();

    // 1. Events Posters Grid
    document.getElementById("eventsPostersTitle").textContent = t.sections.eventsPostersTitle;
    document.getElementById("eventsPostersSubtitle").textContent = t.sections.eventsPostersSubtitle;
    renderMediaGrid("eventsPostersGrid", DATA.eventsPosters, null);

    // 2. Announcements Grid
    document.getElementById("announcementsTitle").textContent = t.sections.announcementsTitle;
    document.getElementById("announcementsSubtitle").textContent = t.sections.announcementsSubtitle;
    renderMediaGrid("announcementsGrid", DATA.announcements, "badge");

    // 3. CEO Activities Gallery Grid (Shared across all visitors + optional local preview)
    document.getElementById("ceoGalleryTitle").textContent = t.sections.ceoGalleryTitle;
    document.getElementById("ceoGallerySubtitle").textContent = t.sections.ceoGallerySubtitle;
    document.getElementById("ceoAddPhotoBtn").textContent = t.sections.ceoAddPhotoBtn;
    const storedCeo = getStoredCeoPhotos();
    const clearBtn = document.getElementById("ceoClearPhotosBtn");
    clearBtn.textContent = t.sections.ceoClearPhotosBtn;
    clearBtn.hidden = storedCeo.length === 0;
    const combinedCeo = [...storedCeo, ...state.remoteCeoGallery, ...DATA.ceoGallery];
    if (combinedCeo.length === 0) {
      const ceoGrid = document.getElementById("ceoGalleryGrid");
      ceoGrid.innerHTML = "";
      ceoGrid.appendChild(el("div", "gallery-empty-state", t.sections.ceoGalleryEmpty));
    } else {
      renderMediaGrid("ceoGalleryGrid", combinedCeo, "tag");
    }

    if (document.getElementById("donateModal").classList.contains("open")) {
      renderDonateModal();
    }
  }

  function updateCalculatorDisplay() {
    const monthly = state.calcMembers * state.calcTier;
    const yearly = monthly * 12;
    const prefix = state.lang === "ur" ? "روپے " : "Rs. ";
    document.getElementById("memberCountDisplay").textContent = state.calcMembers;
    document.getElementById("calcMonthlyValue").textContent = `${prefix}${monthly.toLocaleString("en-PK")}`;
    document.getElementById("calcYearlyValue").textContent = `${prefix}${yearly.toLocaleString("en-PK")}`;

    document.querySelectorAll(".tier-btn").forEach((btn) => {
      const tier = Number(btn.dataset.tier);
      btn.classList.toggle("active", tier === state.calcTier);
      btn.textContent = state.lang === "ur" ? `${tier} روپے` : `Rs. ${tier}`;
    });
  }

  function renderHistory() {
    const t = DATA.ui[state.lang];
    const lang = state.lang;
    document.getElementById("historyTitle").textContent = t.sections.historyTitle;
    document.getElementById("historySubtitle").textContent = t.sections.historySubtitle;
    document.getElementById("historyIntro").textContent = DATA.history.intro[lang];

    const timeline = document.getElementById("historyTimeline");
    timeline.innerHTML = "";
    DATA.history.highlights.forEach((h) => {
      const item = h[lang];
      const box = el("article", "timeline-item");
      box.appendChild(el("span", "timeline-dot"));
      box.appendChild(el("span", "card-badge", item.badge));
      box.appendChild(el("h3", "", item.title));
      box.appendChild(el("p", "", item.text));
      timeline.appendChild(box);
    });
  }

  function renderRoster(gridId, members) {
    const lang = state.lang;
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = "";
    members.forEach((m) => {
      const row = el("div", "roster-item");
      row.appendChild(el("span", "roster-num", String(m.n)));
      row.appendChild(el("span", "", lang === "ur" ? m.ur : m.en));
      grid.appendChild(row);
    });
  }

  function renderTeam() {
    const t = DATA.ui[state.lang];
    const lang = state.lang;
    document.getElementById("teamTitle").textContent = t.sections.teamTitle;
    document.getElementById("teamSubtitle").textContent = t.sections.teamSubtitle;
    document.getElementById("teamGovernanceNote").textContent = DATA.team.governanceNote[lang];

    const nizarat = DATA.team.supervisoryBoard[lang];
    const nCard = document.getElementById("nizaratCard");
    nCard.innerHTML = "";
    nCard.appendChild(el("span", "card-badge", nizarat.badge));
    nCard.appendChild(el("h3", "", nizarat.title));
    nCard.appendChild(el("p", "", nizarat.desc));

    document.getElementById("coreCommitteeIntro").textContent = DATA.team.coreCommitteeIntro[lang];

    const grid = document.getElementById("teamGrid");
    grid.innerHTML = "";
    DATA.team.roles.forEach((r) => {
      const item = r[lang];
      const card = el("article", "card");
      card.appendChild(el("span", "role-num", String(r.num)));
      card.appendChild(el("h3", "", item.title));
      card.appendChild(el("span", "role-subtitle", item.role));
      card.appendChild(el("p", "", item.desc));
      grid.appendChild(card);
    });

    // Supervisory Members (14) & Core Committee Members (10)
    document.getElementById("supervisoryMembersTitle").textContent = DATA.team.supervisoryMembersTitle[lang];
    document.getElementById("supervisoryMembersCount").textContent = DATA.team.supervisoryMembersCount[lang];
    renderRoster("supervisoryMembersGrid", DATA.team.supervisoryMembers);

    document.getElementById("coreCommitteeMembersTitle").textContent = DATA.team.coreCommitteeMembersTitle[lang];
    document.getElementById("coreCommitteeMembersCount").textContent = DATA.team.coreCommitteeMembersCount[lang];
    renderRoster("coreCommitteeMembersGrid", DATA.team.coreCommitteeMembers);
  }

  function renderCurrent() {
    const t = DATA.ui[state.lang];
    const lang = state.lang;
    document.getElementById("currentTitle").textContent = t.sections.currentTitle;
    document.getElementById("currentSubtitle").textContent = t.sections.currentSubtitle;

    const grid = document.getElementById("currentGrid");
    grid.innerHTML = "";
    DATA.currentWorkings.forEach((w) => {
      const item = w[lang];
      const card = el("article", "card");
      card.appendChild(el("span", "card-badge", lang === "ur" ? w.statusUr : w.statusEn));
      card.appendChild(el("h3", "", item.title));
      card.appendChild(el("p", "", item.desc));

      const progWrap = el("div", "progress-wrap");
      const track = el("div", "progress-track");
      const fill = el("div", "progress-fill");
      fill.style.width = `${w.progress}%`;
      track.appendChild(fill);
      progWrap.appendChild(track);
      card.appendChild(progWrap);

      grid.appendChild(card);
    });
  }

  function renderPrevious() {
    const t = DATA.ui[state.lang];
    const lang = state.lang;
    document.getElementById("previousTitle").textContent = t.sections.previousTitle;
    document.getElementById("previousSubtitle").textContent = t.sections.previousSubtitle;

    const grid = document.getElementById("previousGrid");
    grid.innerHTML = "";
    DATA.previousActivities.forEach((act) => {
      const item = act[lang];
      const card = el("article", "card");
      card.appendChild(el("span", "card-badge", lang === "ur" ? act.dateUr : act.dateEn));
      card.appendChild(el("h3", "", item.title));
      card.appendChild(el("p", "", item.desc));
      grid.appendChild(card);
    });
  }

  function renderFuture() {
    const t = DATA.ui[state.lang];
    const lang = state.lang;
    document.getElementById("futureTitle").textContent = t.sections.futureTitle;
    document.getElementById("futureSubtitle").textContent = t.sections.futureSubtitle;

    const grid = document.getElementById("futureGrid");
    grid.innerHTML = "";
    DATA.futureMissions.forEach((m) => {
      const item = m[lang];
      const card = el("article", "card");
      card.appendChild(el("span", "card-badge", lang === "ur" ? m.priorityUr : m.priorityEn));
      card.appendChild(el("h3", "", item.title));
      card.appendChild(el("p", "", item.desc));
      grid.appendChild(card);
    });
  }

  function renderConstitution() {
    const t = DATA.ui[state.lang];
    const lang = state.lang;
    document.getElementById("constitutionTitle").textContent = t.sections.constitutionTitle;
    document.getElementById("constitutionSubtitle").textContent = t.sections.constitutionSubtitle;

    const searchInput = document.getElementById("constitutionSearch");
    searchInput.placeholder = t.sections.constitutionSearchPlaceholder;
    const query = searchInput.value.trim().toLowerCase();

    const toggleBtn = document.getElementById("toggleAllArticlesBtn");
    toggleBtn.textContent = state.allArticlesOpen
      ? (lang === "ur" ? "سب بند کریں" : "Collapse All")
      : (lang === "ur" ? "سب کھولیں" : "Expand All");

    const list = document.getElementById("constitutionList");
    list.innerHTML = "";

    const filtered = DATA.constitution.filter((art) => {
      if (!query) return true;
      const item = art[lang];
      const haystack = `${item.title} ${item.points.join(" ")}`.toLowerCase();
      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      const empty = el("div", "callout-card", lang === "ur" ? "کوئی متعلقہ دفعہ نہیں ملی۔" : "No matching constitution articles found.");
      list.appendChild(empty);
      return;
    }

    filtered.forEach((art) => {
      const item = art[lang];
      const card = el("article", "article-card");
      if (state.allArticlesOpen) card.classList.add("open");

      const header = el("button", "article-header");
      header.type = "button";
      const titleText = lang === "ur" ? item.title : `${art.num}. ${item.title}`;
      header.appendChild(el("span", "", titleText));
      header.insertAdjacentHTML("beforeend", ICONS.chevron);

      header.addEventListener("click", () => {
        card.classList.toggle("open");
      });

      const body = el("div", "article-body");
      const ul = el("ul");
      item.points.forEach((pt) => {
        ul.appendChild(el("li", "", pt));
      });
      body.appendChild(ul);

      card.appendChild(header);
      card.appendChild(body);
      list.appendChild(card);
    });
  }

  function renderPrinciples() {
    const t = DATA.ui[state.lang];
    const lang = state.lang;
    document.getElementById("principlesTitle").textContent = t.sections.principlesTitle;
    document.getElementById("principlesSubtitle").textContent = t.sections.principlesSubtitle;

    document.getElementById("cat24Btn").textContent = lang === "ur" ? "24 رہنما اصول" : "24 Guiding Principles";
    document.getElementById("catUsulBtn").textContent = lang === "ur" ? "اصولِ دین (5)" : "Usul-e-Din (5)";
    document.getElementById("catFuruBtn").textContent = lang === "ur" ? "فروعِ دین (10)" : "Furu-e-Din (10)";
    document.getElementById("catSinsBtn").textContent = lang === "ur" ? "گناہِ کبیرہ سے آگاہی (15)" : "Major Sins Awareness (15)";

    document.querySelectorAll("[data-principle-cat]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.principleCat === state.principleCat);
    });

    const grid = document.getElementById("principlesGrid");
    grid.innerHTML = "";
    const items = DATA.principles[state.principleCat] || [];
    items.forEach((p) => {
      const card = el("article", "card");
      card.appendChild(el("span", "principle-num", `#${p.n}`));
      card.appendChild(el("h3", "", lang === "ur" ? p.ur : p.en));
      // Show secondary translation subtly so bilingual visitors appreciate the authentic Urdu & English pairing
      card.appendChild(el("p", "", lang === "ur" ? p.en : p.ur));
      grid.appendChild(card);
    });
  }

  function renderContact() {
    const t = DATA.ui[state.lang];
    const lang = state.lang;
    document.getElementById("contactTitle").textContent = t.sections.contactTitle;
    document.getElementById("contactSubtitle").textContent = t.sections.contactSubtitle;

    // Numbers card
    const numCard = document.getElementById("contactNumbersCard");
    numCard.innerHTML = "";
    numCard.appendChild(el("h3", "", lang === "ur" ? "تنظیمی رابطہ نمبرز" : "Official Helpline & Contact Numbers"));
    numCard.appendChild(
      el(
        "p",
        "form-subtitle",
        lang === "ur"
          ? "گروپ میں شامل ہونے یا فلاحی تعاون کے لیے درج ذیل نمبرز پر کال یا واٹس ایپ کریں:"
          : "Call or WhatsApp any of our community representatives to join or coordinate welfare support:"
      )
    );

    const list = el("div", "phone-list");
    DATA.meta.phoneNumbers.forEach((ph) => {
      const row = el("div", "phone-row");
      row.appendChild(el("span", "phone-number", ph.display));

      const actions = el("div", "phone-actions");
      const callLink = el("a", "mini-link", lang === "ur" ? "کال" : "Call");
      callLink.href = `tel:${ph.tel}`;

      const waLink = el("a", "mini-link wa", "WhatsApp");
      waLink.href = `https://wa.me/${ph.raw}`;
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";

      actions.appendChild(callLink);
      actions.appendChild(waLink);
      row.appendChild(actions);
      list.appendChild(row);
    });
    numCard.appendChild(list);

    // Location card
    const locCard = document.getElementById("contactLocationCard");
    locCard.innerHTML = "";
    locCard.appendChild(el("h3", "", lang === "ur" ? "مرکزی پتہ" : "Organization Location"));
    locCard.appendChild(el("p", "", t.location));
    locCard.appendChild(
      el(
        "p",
        "footer-meta",
        lang === "ur"
          ? "نوٹ: ہر ماہ کم از کم ایک لازمی میٹنگ اور ماہانہ فنڈ کی شفاف رپورٹ گروپ میں شیئر کی جاتی ہے۔"
          : "Note: Mandatory monthly meetings are held and transparent monthly fund reports are shared with all members."
      )
    );
    const donateBtn = el("button", "btn btn-primary", t.hero.ctaDonate);
    donateBtn.type = "button";
    donateBtn.style.marginTop = "0.9rem";
    donateBtn.setAttribute("data-open-donate", "");
    locCard.appendChild(donateBtn);

    // Form Labels
    const f = t.form;
    document.getElementById("formTitle").textContent = f.title;
    document.getElementById("formSubtitle").textContent = f.subtitle;
    document.getElementById("labelName").textContent = f.nameLabel;
    document.getElementById("inputName").placeholder = f.namePlaceholder;
    document.getElementById("labelPhone").textContent = f.phoneLabel;
    document.getElementById("inputPhone").placeholder = f.phonePlaceholder;
    document.getElementById("labelMohalla").textContent = f.mohallaLabel;
    document.getElementById("inputMohalla").placeholder = f.mohallaPlaceholder;
    document.getElementById("labelPlan").textContent = f.planLabel;
    document.getElementById("labelRef1").textContent = f.ref1Label;
    document.getElementById("inputRef1").placeholder = f.ref1Placeholder;
    document.getElementById("labelRef2").textContent = f.ref2Label;
    document.getElementById("inputRef2").placeholder = f.ref2Placeholder;
    document.getElementById("labelMessage").textContent = f.messageLabel;
    document.getElementById("inputMessage").placeholder = f.messagePlaceholder;
    document.getElementById("labelRecipient").textContent = f.recipientLabel;
    document.getElementById("btnSubmitWhatsApp").textContent = f.submitWhatsApp;
    document.getElementById("btnCopySummary").textContent = f.copySummary;

    const planSelect = document.getElementById("inputPlan");
    planSelect.innerHTML = "";
    f.planOptions.forEach((opt) => {
      const option = el("option", "", opt);
      option.value = opt;
      planSelect.appendChild(option);
    });

    const recSelect = document.getElementById("inputRecipient");
    recSelect.innerHTML = "";
    DATA.meta.phoneNumbers.forEach((ph) => {
      const option = el("option", "", ph.display);
      option.value = ph.raw;
      recSelect.appendChild(option);
    });
  }

  function renderFooter() {
    const t = DATA.ui[state.lang];
    document.getElementById("footerOrgName").textContent = t.orgName;
    document.getElementById("footerPrayer").textContent = t.footer.prayer;
    document.getElementById("footerRights").textContent = t.footer.rights;
    document.getElementById("footerQuickLinksTitle").textContent = t.footer.quickLinks;
    document.getElementById("footerContactHeading").textContent = t.footer.contactHeading;

    const quick = document.getElementById("footerQuickLinks");
    quick.innerHTML = "";
    t.tabs.forEach((tab) => {
      const li = el("li");
      const btn = el("button", "", tab.label);
      btn.type = "button";
      btn.addEventListener("click", () => switchTab(tab.id));
      li.appendChild(btn);
      quick.appendChild(li);
    });

    const contacts = document.getElementById("footerContacts");
    contacts.innerHTML = "";
    DATA.meta.phoneNumbers.forEach((ph) => {
      const li = el("li");
      const a = el("a", "", ph.display);
      a.href = `tel:${ph.tel}`;
      li.appendChild(a);
      contacts.appendChild(li);
    });
  }

  function renderAll() {
    renderHeaderAndTabs();
    renderOverview();
    renderHistory();
    renderTeam();
    renderCurrent();
    renderPrevious();
    renderFuture();
    renderConstitution();
    renderPrinciples();
    renderContact();
    renderFooter();
  }

  /* ============================================================
     Lightbox & Donate Now Modal
     ============================================================ */
  function openLightbox(src, title, desc) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxImg").alt = title;
    document.getElementById("lightboxTitle").textContent = title;
    document.getElementById("lightboxDesc").textContent = desc;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  }

  function renderDonateModal() {
    const t = DATA.ui[state.lang].donateModal;
    document.getElementById("donateModalTitle").textContent = t.title;
    document.getElementById("donateModalSubtitle").textContent = t.subtitle;
    document.getElementById("donateModalNote").textContent = t.whatsappNote;

    const list = document.getElementById("bankCardsList");
    list.innerHTML = "";
    DATA.meta.bankAccounts.forEach((acc) => {
      const card = el("div", "bank-card");

      const top = el("div", "bank-card-top");
      top.appendChild(el("span", "bank-holder", acc.holder));
      top.appendChild(el("span", "bank-name-badge", acc.bank));

      const accRow = el("div", "bank-account-row");
      accRow.appendChild(el("span", "bank-account-num", acc.account));

      const copyBtn = el("button", "btn btn-secondary btn-sm", t.copyBtn);
      copyBtn.type = "button";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(acc.account);
        } catch {
          // Fallback ignored; toast still confirms action
        }
        showToast(`${t.copiedMsg} (${acc.account})`);
      });
      accRow.appendChild(copyBtn);

      card.appendChild(top);
      card.appendChild(accRow);
      list.appendChild(card);
    });
  }

  function openDonateModal() {
    renderDonateModal();
    const modal = document.getElementById("donateModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeDonateModal() {
    const modal = document.getElementById("donateModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  /* ============================================================
     CEO Activities Gallery: Shared Repo Sync + Local Preview
     ============================================================ */
  function getStoredCeoPhotos() {
    try {
      const raw = localStorage.getItem("jwo_ceo_gallery");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveStoredCeoPhotos(items) {
    try {
      localStorage.setItem("jwo_ceo_gallery", JSON.stringify(items));
    } catch {
      // Ignore quota exceeded gracefully
    }
  }

  async function loadSharedCeoGallery() {
    const repo = DATA.meta.githubRepo;
    const rawUrl = `https://raw.githubusercontent.com/${repo.owner}/${repo.repo}/${repo.branch}/${repo.galleryJsonPath}?t=${Date.now()}`;
    const localUrl = `${repo.galleryJsonPath}?t=${Date.now()}`;
    const candidates = window.location.protocol === "file:" ? [rawUrl] : [localUrl, rawUrl];

    for (const url of candidates) {
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) continue;
        const list = await res.json();
        if (Array.isArray(list)) {
          state.remoteCeoGallery = list;
          renderOverview();
          return;
        }
      } catch {
        // Try next candidate silently
      }
    }
  }

  function openCeoUploadModal() {
    const modal = document.getElementById("ceoUploadModal");
    const savedToken = localStorage.getItem("jwo_ceo_gh_token") || "";
    if (savedToken) {
      document.getElementById("ceoTokenInput").value = savedToken;
    }
    const isUr = state.lang === "ur";
    document.getElementById("ceoModalTitle").textContent = isUr ? "سرگرمی کی تصویر شائع کریں (CEO)" : "Publish Activity Picture (CEO)";
    document.getElementById("ceoModalSubtitle").textContent = isUr
      ? "شائع کی گئی تصاویر براہِ راست ویب سائٹ میں شامل ہو جاتی ہیں تاکہ ہر زائر دیکھ سکے۔"
      : "Upload welfare activity pictures directly to the website repository so every visitor sees them.";
    document.getElementById("ceoFileLabel").textContent = isUr ? "تصویر منتخب کریں" : "Select Picture";
    document.getElementById("ceoTitleLabel").textContent = isUr ? "سرگرمی کا عنوان" : "Activity Title";
    document.getElementById("ceoTagLabel").textContent = isUr ? "کیٹیگری ٹیگ" : "Category Tag";
    document.getElementById("ceoDescLabel").textContent = isUr ? "تفصیل (اختیاری)" : "Description (Optional)";
    document.getElementById("ceoTokenLabel").textContent = isUr
      ? "گٹ ہب ایکسس ٹوکن (صرف سی ای او کے لیے — تمام زائرین تک اشاعت کے لیے)"
      : "GitHub Access Token (CEO Only — required to publish for all visitors)";
    document.getElementById("ceoRememberLabel").textContent = isUr ? "اس براؤزر میں ٹوکن محفوظ رکھیں" : "Remember token on this browser";
    document.getElementById("ceoPublishBtn").textContent = isUr ? "تمام زائرین کے لیے شائع کریں" : "Publish for All Visitors";
    document.getElementById("ceoLocalPreviewBtn").textContent = isUr ? "صرف لوکل پریویو" : "Preview Locally Only";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeCeoUploadModal() {
    const modal = document.getElementById("ceoUploadModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  function compressImageToJpegDataUrl(file, maxWidth = 1280, quality = 0.84) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read file"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image"));
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    return btoa(bin);
  }

  function base64ToUtf8(b64) {
    const bin = atob(b64.replace(/\s/g, ""));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  async function publishCeoPhotoToGitHub({ file, title, tag, desc, token }) {
    const repo = DATA.meta.githubRepo;
    const apiBase = `https://api.github.com/repos/${repo.owner}/${repo.repo}/contents`;
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    };

    const dataUrl = await compressImageToJpegDataUrl(file);
    const imgBase64 = dataUrl.split(",")[1];
    const safeSlug = (title || "activity")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 32) || "activity";
    const fileName = `${Date.now()}-${safeSlug}.jpg`;
    const imgPath = `${repo.imagesDir}/${fileName}`;

    // 1. Commit the image file into assets/images/activities/
    const imgPutRes = await fetch(`${apiBase}/${imgPath}`, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message: `CEO gallery upload: ${fileName}`,
        content: imgBase64,
        branch: repo.branch
      })
    });
    if (!imgPutRes.ok) {
      const err = await imgPutRes.json().catch(() => ({}));
      throw new Error(err.message || `GitHub image upload failed (${imgPutRes.status})`);
    }

    // 2. Fetch existing data/ceo-gallery.json SHA & content
    let currentList = [];
    let currentSha = undefined;
    const jsonGetRes = await fetch(`${apiBase}/${repo.galleryJsonPath}?ref=${repo.branch}`, { headers });
    if (jsonGetRes.ok) {
      const jsonMeta = await jsonGetRes.json();
      currentSha = jsonMeta.sha;
      try {
        const parsed = JSON.parse(base64ToUtf8(jsonMeta.content));
        if (Array.isArray(parsed)) currentList = parsed;
      } catch {
        currentList = [];
      }
    }

    const newItem = {
      src: `https://raw.githubusercontent.com/${repo.owner}/${repo.repo}/${repo.branch}/${imgPath}`,
      tagEn: tag || "CEO Update",
      tagUr: tag || "سی ای او اپڈیٹ",
      enTitle: title,
      urTitle: title,
      enDesc: desc || "Welfare activity picture published by the CEO of Jaffria Welfare Organization.",
      urDesc: desc || "جعفریہ ویلفیئر آرگنائزیشن کے سی ای او کی جانب سے شائع کردہ فلاحی سرگرمی کی تصویر۔",
      publishedAt: new Date().toISOString()
    };

    const updatedList = [newItem, ...currentList];
    const jsonPutRes = await fetch(`${apiBase}/${repo.galleryJsonPath}`, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message: `Publish CEO activity photo: ${title}`,
        content: utf8ToBase64(JSON.stringify(updatedList, null, 2)),
        sha: currentSha,
        branch: repo.branch
      })
    });

    if (!jsonPutRes.ok) {
      const err = await jsonPutRes.json().catch(() => ({}));
      throw new Error(err.message || `Gallery JSON update failed (${jsonPutRes.status})`);
    }

    state.remoteCeoGallery = updatedList;
  }

  /* ============================================================
     Membership Form Builder
     ============================================================ */
  function buildApplicationText() {
    const name = document.getElementById("inputName").value.trim();
    const phone = document.getElementById("inputPhone").value.trim();
    const mohalla = document.getElementById("inputMohalla").value.trim();
    const plan = document.getElementById("inputPlan").value;
    const ref1 = document.getElementById("inputRef1").value.trim();
    const ref2 = document.getElementById("inputRef2").value.trim();
    const msg = document.getElementById("inputMessage").value.trim();

    if (!name || !phone) {
      showToast(DATA.ui[state.lang].form.validationError);
      return null;
    }

    return [
      `*${DATA.ui[state.lang].orgName}*`,
      `Name / نام: ${name}`,
      `Phone / فون: ${phone}`,
      mohalla ? `Area / محلہ: ${mohalla}` : null,
      `Contribution / فنڈ: ${plan}`,
      ref1 || ref2 ? `Recommended by / سفارش: ${[ref1, ref2].filter(Boolean).join(", ")}` : null,
      msg ? `Message / پیغام: ${msg}` : null
    ]
      .filter(Boolean)
      .join("\n");
  }

  /* ============================================================
     Event Bindings & Initialization
     ============================================================ */
  function bindEvents() {
    // Language buttons
    document.querySelectorAll("[data-lang-select]").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.langSelect));
    });

    // Theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      applyTheme(state.theme === "light" ? "dark" : "light");
    });

    // Mobile drawer
    const mobileBtn = document.getElementById("mobileMenuBtn");
    mobileBtn.addEventListener("click", () => {
      const nav = document.getElementById("tabNav");
      const open = nav.classList.toggle("mobile-open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });

    // Quick tab jump links (brand, hero CTAs)
    document.querySelectorAll("[data-tab-link]").forEach((node) => {
      node.addEventListener("click", (e) => {
        e.preventDefault();
        switchTab(node.dataset.tabLink);
      });
    });

    // Donate Now triggers
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-donate]")) {
        openDonateModal();
      }
    });
    document.getElementById("donateModalClose").addEventListener("click", closeDonateModal);
    document.getElementById("donateModal").addEventListener("click", (e) => {
      if (e.target.id === "donateModal") closeDonateModal();
    });

    // CEO Activities Gallery Modal & Publish
    document.getElementById("ceoAddPhotoBtn").addEventListener("click", openCeoUploadModal);
    document.getElementById("ceoModalClose").addEventListener("click", closeCeoUploadModal);
    document.getElementById("ceoUploadModal").addEventListener("click", (e) => {
      if (e.target.id === "ceoUploadModal") closeCeoUploadModal();
    });

    const ceoFileInput = document.getElementById("ceoFileInput");
    ceoFileInput.addEventListener("change", () => {
      const file = ceoFileInput.files && ceoFileInput.files[0];
      const wrap = document.getElementById("ceoPreviewWrap");
      if (!file) {
        wrap.hidden = true;
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById("ceoPreviewImg").src = reader.result;
        wrap.hidden = false;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("ceoUploadForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const file = ceoFileInput.files && ceoFileInput.files[0];
      const title = document.getElementById("ceoTitleInput").value.trim();
      const tag = document.getElementById("ceoTagInput").value.trim();
      const desc = document.getElementById("ceoDescInput").value.trim();
      const token = document.getElementById("ceoTokenInput").value.trim();
      const remember = document.getElementById("ceoRememberToken").checked;

      if (!file || !title) {
        showToast(state.lang === "ur" ? "براہِ کرم تصویر اور عنوان منتخب کریں۔" : "Please select a picture and enter a title.");
        return;
      }
      if (!token) {
        showToast(state.lang === "ur" ? "تمام زائرین کے لیے شائع کرنے کے لیے گٹ ہب ٹوکن درج کریں۔" : "Please enter the CEO GitHub token to publish for all visitors.");
        return;
      }

      if (remember) {
        localStorage.setItem("jwo_ceo_gh_token", token);
      } else {
        localStorage.removeItem("jwo_ceo_gh_token");
      }

      const publishBtn = document.getElementById("ceoPublishBtn");
      publishBtn.disabled = true;
      publishBtn.textContent = state.lang === "ur" ? "شائع ہو رہا ہے..." : "Publishing...";
      try {
        await publishCeoPhotoToGitHub({ file, title, tag, desc, token });
        renderOverview();
        closeCeoUploadModal();
        document.getElementById("ceoUploadForm").reset();
        document.getElementById("ceoPreviewWrap").hidden = true;
        showToast(state.lang === "ur" ? "تصویر تمام زائرین کے لیے کامیابی سے شائع ہو گئی!" : "Published! All website visitors can now see this picture.");
      } catch (err) {
        showToast(err.message || "Publish failed");
      } finally {
        publishBtn.disabled = false;
        publishBtn.textContent = state.lang === "ur" ? "تمام زائرین کے لیے شائع کریں" : "Publish for All Visitors";
      }
    });

    document.getElementById("ceoLocalPreviewBtn").addEventListener("click", async () => {
      const file = ceoFileInput.files && ceoFileInput.files[0];
      const title = document.getElementById("ceoTitleInput").value.trim() || "Welfare Activity";
      const tag = document.getElementById("ceoTagInput").value.trim();
      const desc = document.getElementById("ceoDescInput").value.trim();
      if (!file) {
        showToast(state.lang === "ur" ? "پہلے کوئی تصویر منتخب کریں۔" : "Please select a picture first.");
        return;
      }
      const dataUrl = await compressImageToJpegDataUrl(file);
      const existing = getStoredCeoPhotos();
      existing.unshift({
        src: dataUrl,
        tagEn: tag || "Local Preview",
        tagUr: tag || "لوکل پریویو",
        enTitle: title,
        urTitle: title,
        enDesc: desc || "Local preview added on this device.",
        urDesc: desc || "اس ڈیوائس پر شامل کردہ لوکل پریویو۔"
      });
      saveStoredCeoPhotos(existing.slice(0, 12));
      renderOverview();
      closeCeoUploadModal();
      document.getElementById("ceoUploadForm").reset();
      document.getElementById("ceoPreviewWrap").hidden = true;
      showToast(state.lang === "ur" ? "لوکل پریویو شامل ہو گیا!" : "Local preview added on this browser.");
    });

    document.getElementById("ceoClearPhotosBtn").addEventListener("click", () => {
      localStorage.removeItem("jwo_ceo_gallery");
      renderOverview();
      showToast(state.lang === "ur" ? "لوکل پریویو تصاویر ہٹا دی گئیں۔" : "Local preview pictures cleared.");
    });

    // Calculator controls
    document.getElementById("memberRange").addEventListener("input", (e) => {
      state.calcMembers = Number(e.target.value);
      updateCalculatorDisplay();
    });

    document.getElementById("tierButtons").addEventListener("click", (e) => {
      const btn = e.target.closest(".tier-btn");
      if (!btn) return;
      state.calcTier = Number(btn.dataset.tier);
      updateCalculatorDisplay();
    });

    // Constitution search & expand/collapse
    document.getElementById("constitutionSearch").addEventListener("input", () => {
      renderConstitution();
    });

    document.getElementById("toggleAllArticlesBtn").addEventListener("click", () => {
      state.allArticlesOpen = !state.allArticlesOpen;
      renderConstitution();
    });

    // Guiding principles filter
    document.getElementById("principlesFilterBar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-principle-cat]");
      if (!btn) return;
      state.principleCat = btn.dataset.principleCat;
      renderPrinciples();
    });

    // Lightbox close
    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLightbox();
        closeDonateModal();
        closeCeoUploadModal();
      }
    });

    // Form submit (WhatsApp) & copy
    document.getElementById("membershipForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const text = buildApplicationText();
      if (!text) return;
      const recipient = document.getElementById("inputRecipient").value;
      const url = `https://wa.me/${recipient}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    document.getElementById("btnCopySummary").addEventListener("click", async () => {
      const text = buildApplicationText();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(DATA.ui[state.lang].form.copiedSuccess);
      } catch {
        showToast(DATA.ui[state.lang].form.copiedSuccess);
      }
    });

    // Hash navigation support
    window.addEventListener("hashchange", () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) switchTab(hash, false);
    });
  }

  function init() {
    const initialHash = window.location.hash.replace("#", "");
    if (initialHash && DATA.ui.en.tabs.some((t) => t.id === initialHash)) {
      state.activeTab = initialHash;
    }
    bindEvents();
    applyLanguage(state.lang);
    switchTab(state.activeTab, false);
    loadSharedCeoGallery();
  }

  document.addEventListener("DOMContentLoaded", init);
})();


