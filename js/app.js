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
    overviewSubView: "main",
    calcMembers: 50,
    calcTier: 500,
    principleCat: "twentyFour",
    khidmatSubTab: "all",
    khidmatNarrator: "all",
    allArticlesOpen: true,
    remoteCeoGallery: [],
    isAdminAuthenticated: false,
    adminUser: null
  };

  // Inline SVG Icons Library (crisp, zero external dependency)
  const ICONS = {
    home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    history: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    activity: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    image: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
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

  function applyTextDir(node, lang = state.lang) {
    if (!node) return node;
    if (lang === "ur") {
      node.setAttribute("dir", "rtl");
      node.setAttribute("lang", "ur");
    } else {
      node.setAttribute("dir", "ltr");
      node.setAttribute("lang", "en");
    }
    return node;
  }

  function resolveBilingual(record, key, lang = state.lang) {
    if (!record || !key) return "";
    const otherLang = lang === "ur" ? "en" : "ur";

    const tryLang = (targetLang) => {
      if (record.translations && record.translations[targetLang] && record.translations[targetLang][key]) {
        return String(record.translations[targetLang][key]).trim();
      }
      if (record[targetLang] && typeof record[targetLang] === "object" && record[targetLang][key]) {
        return String(record[targetLang][key]).trim();
      }
      const cap = key.charAt(0).toUpperCase() + key.slice(1);
      const prefixed = `${targetLang}${cap}`; // e.g. enTitle, urTitle, enDesc, urDesc
      if (record[prefixed]) return String(record[prefixed]).trim();
      const suffixed = `${key}${targetLang.charAt(0).toUpperCase()}${targetLang.slice(1)}`; // e.g. tagEn, tagUr, badgeEn, badgeUr
      if (record[suffixed]) return String(record[suffixed]).trim();
      return "";
    };

    return tryLang(lang) || tryLang(otherLang) || String(record[key] || "").trim();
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
    refreshOpenModalsLanguage();
  }

  /* ============================================================
     Tab Routing & Browser History Management (pushState / popstate)
     ============================================================ */
  const VALID_PRINCIPLE_CATS = ["twentyFour", "usulEDin", "furuEDin", "majorSins", "khidmatEKhalq"];
  const VALID_KHIDMAT_SUBTABS = ["all", "quran", "ahadees"];

  function normalizeRoute(raw) {
    const input = raw || {};
    const validTab = DATA.ui.en.tabs.some((t) => t.id === input.tab);
    const tab = validTab ? input.tab : "overview";

    let overviewSubView = "main";
    if (tab === "overview" && input.overviewSubView === "administration") {
      overviewSubView = "administration";
    }

    let principleCat = "twentyFour";
    let khidmatSubTab = "all";
    let khidmatNarrator = "all";

    if (tab === "principles") {
      principleCat = VALID_PRINCIPLE_CATS.includes(input.principleCat) ? input.principleCat : "twentyFour";
      if (principleCat === "khidmatEKhalq") {
        khidmatSubTab = VALID_KHIDMAT_SUBTABS.includes(input.khidmatSubTab) ? input.khidmatSubTab : "all";
        const narrators = DATA.principles.khidmatEKhalq.ahadeesSection.narrators;
        const validNarrator = narrators.some((n) => n.key === input.khidmatNarrator);
        khidmatNarrator = validNarrator ? input.khidmatNarrator : "all";
      }
    }

    return {
      jwoRoute: true,
      tab,
      overviewSubView,
      principleCat,
      khidmatSubTab,
      khidmatNarrator,
      modal: input.modal || null
    };
  }

  function getCurrentRoute() {
    return normalizeRoute({
      tab: state.activeTab,
      overviewSubView: state.overviewSubView,
      principleCat: state.principleCat,
      khidmatSubTab: state.khidmatSubTab,
      khidmatNarrator: state.khidmatNarrator
    });
  }

  function routeKey(r) {
    return `${r.tab}|${r.overviewSubView}|${r.principleCat}|${r.khidmatSubTab}|${r.khidmatNarrator}`;
  }

  function buildHash(route) {
    const r = normalizeRoute(route);
    if (r.tab === "overview") {
      return r.overviewSubView === "administration" ? "#overview/administration" : "#overview";
    }
    if (r.tab !== "principles") return `#${r.tab}`;
    if (r.principleCat === "twentyFour") return "#principles";
    if (r.principleCat !== "khidmatEKhalq") return `#principles/${r.principleCat}`;
    if (r.khidmatNarrator !== "all") return `#principles/khidmatEKhalq/${r.khidmatSubTab}/${r.khidmatNarrator}`;
    if (r.khidmatSubTab !== "all") return `#principles/khidmatEKhalq/${r.khidmatSubTab}`;
    return "#principles/khidmatEKhalq";
  }

  function parseHash(hashStr) {
    const cleaned = String(hashStr || "").replace(/^#/, "").trim();
    if (!cleaned) return normalizeRoute({ tab: "overview" });
    const parts = cleaned.split("/").filter(Boolean);
    return normalizeRoute({
      tab: parts[0],
      overviewSubView: parts[0] === "overview" && parts[1] === "administration" ? "administration" : "main",
      principleCat: parts[1],
      khidmatSubTab: parts[2],
      khidmatNarrator: parts[3]
    });
  }

  function applyRouteToUI(route, options = {}) {
    const r = normalizeRoute(route);
    state.activeTab = r.tab;
    state.overviewSubView = r.overviewSubView;
    state.principleCat = r.principleCat;
    state.khidmatSubTab = r.khidmatSubTab;
    state.khidmatNarrator = r.khidmatNarrator;

    const isAdminRoute = r.tab === "overview" && r.overviewSubView === "administration";
    const activePanelId = isAdminRoute ? "panel-administration" : `panel-${r.tab}`;

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const isActive = btn.dataset.tabId === r.tab && !isAdminRoute;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === activePanelId);
    });

    if (isAdminRoute) {
      renderAdministration();
    } else if (r.tab === "principles") {
      renderPrinciples();
    }

    // Close mobile drawer after selection
    const nav = document.getElementById("tabNav");
    const menuBtn = document.getElementById("mobileMenuBtn");
    nav.classList.remove("mobile-open");
    menuBtn.setAttribute("aria-expanded", "false");

    if (options.scroll !== false) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function navigateTo(partial, options = {}) {
    const current = getCurrentRoute();
    const next = normalizeRoute({ ...current, ...partial, modal: null });
    const targetHash = buildHash(next);

    closeAllModalsDOM();

    if (routeKey(next) === routeKey(current)) {
      applyRouteToUI(next, options);
      if (window.location.hash !== targetHash) {
        history.replaceState(next, "", targetHash);
      }
      return;
    }

    applyRouteToUI(next, options);
    history.pushState(next, "", targetHash);
  }

  function switchTab(tabId) {
    navigateTo({ tab: tabId, overviewSubView: "main" }, { scroll: true });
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

  function renderMediaGrid(gridId, items, badgeFieldPrefix, allowDelete = false) {
    const lang = state.lang;
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = "";

    items.forEach((p) => {
      const card = el("article", "poster-card");
      card.tabIndex = 0;
      const itemTitle = resolveBilingual(p, "title", lang);
      const itemDesc = resolveBilingual(p, "desc", lang);

      const img = el("img", "poster-thumb");
      img.src = p.src;
      img.alt = itemTitle;
      img.loading = "lazy";

      const body = el("div", "poster-body");
      if (badgeFieldPrefix) {
        const badgeText = resolveBilingual(p, badgeFieldPrefix, lang);
        if (badgeText) {
          body.appendChild(applyTextDir(el("span", "card-badge", badgeText), lang));
        }
      }
      body.appendChild(applyTextDir(el("h3", "", itemTitle), lang));
      body.appendChild(applyTextDir(el("p", "", itemDesc), lang));

      if (allowDelete) {
        const actions = el("div", "poster-actions-row");

        const editBtn = el("button", "btn btn-secondary btn-sm", lang === "ur" ? "ترمیم" : "Edit");
        editBtn.type = "button";
        editBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openCeoEditModal(p);
        });

        const delBtn = el("button", "btn btn-danger btn-sm", lang === "ur" ? "حذف کریں" : "Delete");
        delBtn.type = "button";
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openDeleteConfirmModal(p);
        });

        actions.appendChild(editBtn);
        actions.appendChild(delBtn);
        body.appendChild(actions);
      }

      card.appendChild(img);
      card.appendChild(body);
      const open = () => openLightbox(p.src, itemTitle, itemDesc);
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
    renderMediaGrid("eventsPostersGrid", DATA.eventsPosters, null, false);

    // 2. Announcements Grid
    document.getElementById("announcementsTitle").textContent = t.sections.announcementsTitle;
    document.getElementById("announcementsSubtitle").textContent = t.sections.announcementsSubtitle;
    renderMediaGrid("announcementsGrid", DATA.announcements, "badge", false);

    if (document.getElementById("donateModal").classList.contains("open")) {
      renderDonateModal();
    }
  }

  function formatEventDate(dateStr, lang = state.lang) {
    if (!dateStr) return "";
    const d = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString(lang === "ur" ? "ur-PK" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }

  function stripTrailingPhotoNum(title) {
    return String(title || "").replace(/\s*\(\d+\)\s*$/, "").trim();
  }

  function groupGalleryEvents(items) {
    const map = new Map();
    (items || []).forEach((item) => {
      const baseEnTitle = stripTrailingPhotoNum(item.eventEnTitle || item.enTitle);
      const baseUrTitle = stripTrailingPhotoNum(item.eventUrTitle || item.urTitle);
      const fallbackKey = `${baseEnTitle.toLowerCase()}::${String(item.enDesc || "").trim().slice(0, 60)}`;
      const eventId = String(item.eventId || fallbackKey || item.id || "").trim() || `evt-${Math.random().toString(36).slice(2, 7)}`;
      if (!map.has(eventId)) {
        map.set(eventId, {
          eventId,
          eventDate: item.eventDate || (item.publishedAt ? item.publishedAt.slice(0, 10) : ""),
          tagEn: item.tagEn || "Admin Update",
          tagUr: item.tagUr || "ایڈمن اپڈیٹ",
          enTitle: baseEnTitle || "Activity",
          urTitle: baseUrTitle || "سرگرمی",
          enDesc: item.eventEnDesc || item.enDesc || "",
          urDesc: item.eventUrDesc || item.urDesc || "",
          coverSrc: item.src,
          photos: []
        });
      }
      map.get(eventId).photos.push(item);
    });
    return Array.from(map.values());
  }

  function renderAlbumGrid(gridId, events, allowAdminActions = false) {
    const lang = state.lang;
    const isUr = lang === "ur";
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = "";

    events.forEach((evt) => {
      const card = el("article", "album-card");
      card.tabIndex = 0;

      const titleText = resolveBilingual(evt, "title", lang);
      const descText = resolveBilingual(evt, "desc", lang);
      const tagText = resolveBilingual(evt, "tag", lang);
      const countLabel = isUr ? `${evt.photos.length} تصاویر` : `${evt.photos.length} ${evt.photos.length === 1 ? "Photo" : "Photos"}`;

      const thumbWrap = el("div", "album-thumb-wrap");
      const img = el("img", "album-thumb");
      img.src = evt.coverSrc;
      img.alt = titleText;
      img.loading = "lazy";
      thumbWrap.appendChild(img);
      thumbWrap.appendChild(el("span", "album-count-badge", countLabel));

      const body = el("div", "album-body");
      const metaTop = el("div", "album-meta-top");
      if (tagText) {
        metaTop.appendChild(applyTextDir(el("span", "card-badge", tagText), lang));
      }
      if (evt.eventDate) {
        metaTop.appendChild(el("span", "album-date", formatEventDate(evt.eventDate, lang)));
      }
      body.appendChild(metaTop);

      const h3 = applyTextDir(el("h3", "album-title", titleText), lang);
      const p = applyTextDir(el("p", "album-desc", descText), lang);
      body.appendChild(h3);
      body.appendChild(p);

      const footerRow = el("div", "album-footer-row");
      footerRow.appendChild(
        el("span", "album-view-link", isUr ? "البم دیکھیں ←" : "View Album →")
      );
      body.appendChild(footerRow);

      if (allowAdminActions) {
        const actions = el("div", "album-admin-actions");
        const addBtn = el("button", "btn btn-primary btn-sm", isUr ? "+ تصویر" : "+ Photos");
        addBtn.type = "button";
        addBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openCeoUploadModal(evt.eventId);
        });

        const editBtn = el("button", "btn btn-secondary btn-sm", isUr ? "ترمیم" : "Edit");
        editBtn.type = "button";
        editBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openEventEditModal(evt);
        });

        const delBtn = el("button", "btn btn-danger btn-sm", isUr ? "حذف" : "Delete");
        delBtn.type = "button";
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openEventDeleteConfirmModal(evt);
        });

        actions.appendChild(addBtn);
        actions.appendChild(editBtn);
        actions.appendChild(delBtn);
        body.appendChild(actions);
      }

      card.appendChild(thumbWrap);
      card.appendChild(body);

      const openAlbum = () => openAlbumModal(evt.eventId);
      card.addEventListener("click", openAlbum);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openAlbum();
        }
      });

      grid.appendChild(card);
    });
  }

  function renderGallery() {
    const t = DATA.ui[state.lang];
    document.getElementById("ceoGalleryTitle").textContent = t.sections.ceoGalleryTitle;
    document.getElementById("ceoGallerySubtitle").textContent = t.sections.ceoGallerySubtitle;
    const ceoAddBtn = document.getElementById("ceoAddPhotoBtn");
    if (ceoAddBtn) {
      ceoAddBtn.textContent = t.sections.ceoAddPhotoBtn;
      ceoAddBtn.hidden = !state.isAdminAuthenticated;
    }
    const combinedCeo = [...state.remoteCeoGallery, ...DATA.ceoGallery];
    const events = groupGalleryEvents(combinedCeo);
    if (events.length === 0) {
      const ceoGrid = document.getElementById("ceoGalleryGrid");
      ceoGrid.innerHTML = "";
      ceoGrid.appendChild(el("div", "gallery-empty-state", t.sections.ceoGalleryEmpty));
    } else {
      renderAlbumGrid("ceoGalleryGrid", events, state.isAdminAuthenticated);
    }
  }

  function renderAdministration() {
    const t = DATA.ui[state.lang];
    const isUr = state.lang === "ur";
    const loginView = document.getElementById("adminLoginView");
    const dashboardView = document.getElementById("adminDashboardView");
    if (!loginView || !dashboardView) return;

    const isAuthed = Boolean(state.isAdminAuthenticated);
    loginView.hidden = isAuthed;
    dashboardView.hidden = !isAuthed;

    if (!isAuthed) {
      document.getElementById("adminRestrictedBadge").textContent = isUr ? "محدود رسائی" : "Restricted Access";
      document.getElementById("adminPageTitle").textContent = isUr ? "ایڈمنسٹریشن لاگ ان" : "Administration Login";
      document.getElementById("adminPageSubtitle").textContent = isUr
        ? "صرف مجاز جعفریہ ویلفیئر آرگنائزیشن منتظمین کے لیے۔ فوٹو گیلری منظم کرنے کے لیے اپنا گٹ ہب پرسنل ایکسس ٹوکن (PAT) درج کریں۔"
        : "Authorized Jaffria Welfare Organization administrators only. Sign in with your GitHub Personal Access Token (PAT) to manage gallery photos.";
      document.getElementById("adminTokenLabel").textContent = isUr
        ? "گٹ ہب پرسنل ایکسس ٹوکن (PAT)"
        : "GitHub Personal Access Token (PAT)";
      document.getElementById("adminTokenInput").placeholder = isUr
        ? "اپنا گٹ ہب پرسنل ایکسس ٹوکن درج کریں"
        : "Enter your GitHub Personal Access Token";
      document.getElementById("adminLoginBtn").textContent = isUr ? "تصدیق کریں اور لاگ ان ہوں" : "Verify & Sign In";
      document.getElementById("adminBackHomeBtn").textContent = isUr ? "عوامی ویب سائٹ پر واپس جائیں" : "Back to Public Website";
      return;
    }

    const adminLoginName = (state.adminUser && state.adminUser.login) || "admin";
    document.getElementById("adminSessionBadge").textContent = isUr
      ? `تصدیق شدہ سیشن (@${adminLoginName})`
      : `Authenticated Session (@${adminLoginName})`;
    document.getElementById("adminDashboardTitle").textContent = isUr
      ? "ایڈمنسٹریشن — فوٹو گیلری مینجمنٹ"
      : "Administration — Photo Gallery Management";
    document.getElementById("adminDashboardSubtitle").textContent = isUr
      ? "تمام دو لسانی تصاویر اپلوڈ، ترمیم یا حذف کریں۔ تمام تبدیلیاں سرور پر محفوظ طریقے سے تصدیق کی جاتی ہیں۔"
      : "Upload new photos, edit bilingual titles/descriptions, or delete existing photos. All actions are server-verified.";
    document.getElementById("adminUploadPhotoBtn").textContent = isUr ? "نئی تصاویر اپلوڈ کریں" : "Upload New Photo(s)";
    document.getElementById("adminViewSiteBtn").textContent = isUr ? "عوامی ویب سائٹ دیکھیں" : "View Public Website";
    document.getElementById("adminLogoutBtn").textContent = isUr ? "لاگ آؤٹ" : "Logout";

    const combinedCeo = [...state.remoteCeoGallery, ...DATA.ceoGallery];
    const events = groupGalleryEvents(combinedCeo);
    const adminGrid = document.getElementById("adminGalleryGrid");
    if (events.length === 0) {
      adminGrid.innerHTML = "";
      adminGrid.appendChild(el("div", "gallery-empty-state", t.sections.ceoGalleryEmpty));
    } else {
      renderAlbumGrid("adminGalleryGrid", events, true);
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

    // Supervisory Members (17) & Core Committee Members (10)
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

  function createRtlNode(tag, className, text) {
    const node = el(tag, className, text);
    node.setAttribute("dir", "rtl");
    node.setAttribute("lang", "ur");
    return node;
  }

  function createLocalizedNode(tag, className, lang, urText, enText) {
    if (lang === "ur") {
      return createRtlNode(tag, className, urText);
    }
    return el(tag, className, enText || urText);
  }

  function renderKhidmatQuranSection(quranSection, lang) {
    const wrapper = el("section", "khidmat-block");
    const headingRow = el("div", "khidmat-block-head");
    const titleText = lang === "ur"
      ? `حصہ اول: ${quranSection.titleUr}`
      : `Section A: ${quranSection.titleEn}`;
    headingRow.appendChild(el("h3", "khidmat-block-title", titleText));
    headingRow.appendChild(
      el("p", "khidmat-block-note", lang === "ur" ? quranSection.noteUr : quranSection.noteEn)
    );
    wrapper.appendChild(headingRow);

    const grid = el("div", "cards-grid two-col khidmat-quran-grid");
    quranSection.topics.forEach((topic) => {
      const card = el("article", "card islamic-card khidmat-principle-card");
      const topRow = el("div", "khidmat-card-top");
      topRow.appendChild(el("span", "principle-num", `#${topic.n}`));
      topRow.appendChild(
        el("span", "card-badge", lang === "ur" ? topic.urTitle : topic.enTitle)
      );
      card.appendChild(topRow);

      card.appendChild(
        createLocalizedNode("h4", "khidmat-topic-title", lang, topic.urTitle, topic.enTitle)
      );
      card.appendChild(
        createLocalizedNode("p", "khidmat-urdu-body", lang, topic.urText, topic.enText)
      );

      // Render verified Quranic verses if added later (Arabic text, Urdu/English translation, Surah/Ayat ref)
      if (Array.isArray(topic.verses) && topic.verses.length > 0) {
        const versesWrap = el("div", "khidmat-verses-wrap");
        topic.verses.forEach((v) => {
          const vBox = el("div", "khidmat-verse-box");
          if (v.arabic) {
            const arEl = el("p", "khidmat-arabic-ayat", v.arabic);
            arEl.setAttribute("dir", "rtl");
            arEl.setAttribute("lang", "ar");
            vBox.appendChild(arEl);
          }
          if (lang === "ur" && v.urdu) {
            vBox.appendChild(createRtlNode("p", "khidmat-verse-urdu", v.urdu));
          } else if (lang === "en" && (v.english || v.urdu)) {
            vBox.appendChild(
              createLocalizedNode("p", "khidmat-verse-urdu", lang, v.urdu, v.english)
            );
          }
          if (v.reference) {
            vBox.appendChild(el("span", "khidmat-verse-ref", v.reference));
          }
          versesWrap.appendChild(vBox);
        });
        card.appendChild(versesWrap);
      }

      grid.appendChild(card);
    });

    wrapper.appendChild(grid);
    return wrapper;
  }

  function renderKhidmatAhadeesSection(ahadeesSection, lang) {
    const wrapper = el("section", "khidmat-block");
    const headingRow = el("div", "khidmat-block-head");
    const titleText = lang === "ur"
      ? `حصہ دوم: ${ahadeesSection.titleUr}`
      : `Section B: ${ahadeesSection.titleEn}`;
    headingRow.appendChild(el("h3", "khidmat-block-title", titleText));
    wrapper.appendChild(headingRow);

    // Narrator Filter Bar
    const filterBar = el("div", "khidmat-narrator-bar");
    ahadeesSection.narrators.forEach((n) => {
      const label = lang === "en" ? n.en : n.ur;
      const btn = el("button", "khidmat-filter-pill", label);
      btn.type = "button";
      btn.classList.toggle("active", state.khidmatNarrator === n.key);
      if (lang === "ur" && n.key !== "all") {
        btn.setAttribute("dir", "rtl");
        btn.setAttribute("lang", "ur");
      }
      btn.addEventListener("click", () => {
        navigateTo(
          {
            tab: "principles",
            principleCat: "khidmatEKhalq",
            khidmatSubTab: state.khidmatSubTab,
            khidmatNarrator: n.key
          },
          { scroll: false }
        );
      });
      filterBar.appendChild(btn);
    });
    wrapper.appendChild(filterBar);

    const filtered = ahadeesSection.items.filter((item) => {
      if (state.khidmatNarrator === "all") return true;
      if (item.narratorKey === state.khidmatNarrator) return true;
      return Array.isArray(item.extraTags) && item.extraTags.includes(state.khidmatNarrator);
    });

    const grid = el("div", "khidmat-ahadees-grid");
    filtered.forEach((item) => {
      const cardClass = item.isIncident
        ? "card islamic-card khidmat-hadith-card khidmat-incident-card"
        : "card islamic-card khidmat-hadith-card";
      const card = el("article", cardClass);

      if (item.leadInUr || item.leadInEn) {
        card.appendChild(
          createLocalizedNode("p", "khidmat-lead-in", lang, item.leadInUr, item.leadInEn)
        );
      }

      const header = el("div", "khidmat-hadith-header");
      const narratorWrap = el("div", "khidmat-narrator-wrap");
      narratorWrap.appendChild(
        createLocalizedNode("span", "khidmat-narrator-badge", lang, item.narratorUr, item.narratorEn)
      );
      header.appendChild(narratorWrap);
      header.appendChild(el("span", "principle-num", `#${item.n}`));
      card.appendChild(header);

      if (item.isIncident) {
        const incidentLabel = lang === "ur" ? item.incidentLabelUr : item.incidentLabelEn;
        card.appendChild(el("div", "khidmat-incident-tag", incidentLabel));
      }

      if (item.attributionUr || item.attributionEn) {
        card.appendChild(
          createLocalizedNode("p", "khidmat-attribution", lang, item.attributionUr, item.attributionEn)
        );
      }

      const quoteBox = createLocalizedNode(
        "blockquote",
        "khidmat-quote-box",
        lang,
        item.urText,
        item.enText
      );
      card.appendChild(quoteBox);

      grid.appendChild(card);
    });
    wrapper.appendChild(grid);

    // Concluding summary paragraph when viewing all narrations
    if (state.khidmatNarrator === "all" && ahadeesSection.conclusion) {
      const concCard = el("article", "callout-card accent-gold khidmat-conclusion-card");
      const concTitle = lang === "ur"
        ? ahadeesSection.conclusion.urTitle
        : ahadeesSection.conclusion.enTitle;
      concCard.appendChild(el("h4", "khidmat-conclusion-title", concTitle));
      concCard.appendChild(
        createLocalizedNode(
          "p",
          "khidmat-urdu-body",
          lang,
          ahadeesSection.conclusion.urText,
          ahadeesSection.conclusion.enText
        )
      );
      wrapper.appendChild(concCard);
    }

    return wrapper;
  }

  function renderKhidmatSection() {
    const container = document.getElementById("khidmatSection");
    const data = DATA.principles.khidmatEKhalq;
    const lang = state.lang;
    if (!container || !data) return;

    container.innerHTML = "";

    // Islamic Article Header Banner
    const banner = el("div", "nizarat-card khidmat-banner");
    const badgeText = lang === "ur" ? data.header.articleTitleUr : data.header.articleTitleEn;
    banner.appendChild(el("span", "card-badge", badgeText));
    banner.appendChild(
      createLocalizedNode("h3", "khidmat-urdu-title", lang, data.header.urTitle, data.header.enTitle)
    );
    banner.appendChild(
      el(
        "p",
        "khidmat-en-subtitle",
        lang === "ur" ? data.header.enSubtitle : data.header.enSubtitle
      )
    );
    container.appendChild(banner);

    // Section A / Section B Navigation Sub-tabs
    const navBar = el("div", "subtab-bar khidmat-section-nav");
    const subTabs = [
      { key: "all", en: "All Sections", ur: "مکمل مضمون" },
      { key: "quran", en: `Section A: ${data.quranSection.titleEn}`, ur: `حصہ اول: ${data.quranSection.titleUr}` },
      { key: "ahadees", en: `Section B: ${data.ahadeesSection.titleEn}`, ur: `حصہ دوم: ${data.ahadeesSection.titleUr}` }
    ];
    subTabs.forEach((st) => {
      const btn = el("button", "subtab-btn", lang === "ur" ? st.ur : st.en);
      btn.type = "button";
      btn.classList.toggle("active", state.khidmatSubTab === st.key);
      btn.addEventListener("click", () => {
        navigateTo(
          {
            tab: "principles",
            principleCat: "khidmatEKhalq",
            khidmatSubTab: st.key,
            khidmatNarrator: "all"
          },
          { scroll: false }
        );
      });
      navBar.appendChild(btn);
    });
    container.appendChild(navBar);

    if (state.khidmatSubTab === "all" || state.khidmatSubTab === "quran") {
      container.appendChild(renderKhidmatQuranSection(data.quranSection, lang));
    }
    if (state.khidmatSubTab === "all" || state.khidmatSubTab === "ahadees") {
      container.appendChild(renderKhidmatAhadeesSection(data.ahadeesSection, lang));
    }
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
    document.getElementById("catKhidmatBtn").textContent = lang === "ur" ? "خدمتِ خلق" : "Khidmat-e-Khalq";

    document.querySelectorAll("[data-principle-cat]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.principleCat === state.principleCat);
    });

    const grid = document.getElementById("principlesGrid");
    const khidmatEl = document.getElementById("khidmatSection");
    const isKhidmat = state.principleCat === "khidmatEKhalq";

    grid.hidden = isKhidmat;
    if (khidmatEl) khidmatEl.hidden = !isKhidmat;

    if (isKhidmat) {
      grid.innerHTML = "";
      renderKhidmatSection();
      return;
    }

    if (khidmatEl) khidmatEl.innerHTML = "";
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
    renderGallery();
    renderAdministration();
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
     Lightbox, Donate & Modals (with Back-Button Integration)
     ============================================================ */
  let activeAlbumEventId = null;
  let lightboxState = { items: [], index: 0 };

  function isModalOpen(modalName) {
    const map = {
      lightbox: "lightbox",
      album: "albumModal",
      donate: "donateModal",
      ceoUpload: "ceoUploadModal",
      ceoEdit: "ceoEditModal",
      deleteConfirm: "deleteConfirmModal"
    };
    const elNode = document.getElementById(map[modalName]);
    return Boolean(elNode && elNode.classList.contains("open"));
  }

  function closeAllModalsDOM() {
    ["lightbox", "albumModal", "donateModal", "ceoUploadModal", "ceoEditModal", "deleteConfirmModal"].forEach((id) => {
      const node = document.getElementById(id);
      if (node) {
        node.classList.remove("open");
        node.setAttribute("aria-hidden", "true");
      }
    });
    activeAlbumEventId = null;
    pendingDeleteItem = null;
    pendingDeleteEvent = null;
    pendingEditItem = null;
    pendingEditEvent = null;
  }

  function pushModalHistory(modalName) {
    if (history.state && history.state.modal === modalName) return;
    const modalRoute = { ...getCurrentRoute(), modal: modalName };
    history.pushState(modalRoute, "", buildHash(modalRoute));
  }

  function closeModalWithHistory(modalName) {
    if (history.state && history.state.modal === modalName) {
      history.back();
      return;
    }
    if (modalName === "lightbox") {
      const lb = document.getElementById("lightbox");
      if (lb) {
        lb.classList.remove("open");
        lb.setAttribute("aria-hidden", "true");
      }
      return;
    }
    closeAllModalsDOM();
  }

  function closeActiveModal() {
    if (isModalOpen("deleteConfirm")) return closeDeleteConfirmModal();
    if (isModalOpen("ceoEdit")) return closeCeoEditModal();
    if (isModalOpen("ceoUpload")) return closeCeoUploadModal();
    if (isModalOpen("lightbox")) return closeLightbox();
    if (isModalOpen("album")) return closeAlbumModal();
    if (isModalOpen("donate")) return closeDonateModal();
  }

  function renderLightboxItem() {
    const lang = state.lang;
    const items = lightboxState.items;
    const idx = lightboxState.index;
    const current = items[idx];
    if (!current) return;

    document.getElementById("lightboxImg").src = current.src;
    document.getElementById("lightboxImg").alt = current.title || "";
    const titleEl = document.getElementById("lightboxTitle");
    const descEl = document.getElementById("lightboxDesc");
    titleEl.textContent = current.title || "";
    descEl.textContent = current.desc || "";
    applyTextDir(titleEl, lang);
    applyTextDir(descEl, lang);

    const hasMultiple = items.length > 1;
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");
    const counterEl = document.getElementById("lightboxCounter");
    if (prevBtn) prevBtn.hidden = !hasMultiple;
    if (nextBtn) nextBtn.hidden = !hasMultiple;
    if (counterEl) {
      counterEl.hidden = !hasMultiple;
      counterEl.textContent = hasMultiple ? `${idx + 1} / ${items.length}` : "";
    }
  }

  function stepLightbox(delta) {
    if (!lightboxState.items || lightboxState.items.length <= 1) return;
    const len = lightboxState.items.length;
    lightboxState.index = (lightboxState.index + delta + len) % len;
    renderLightboxItem();
  }

  function openLightbox(src, title, desc, albumItems = null, startIndex = 0) {
    const lb = document.getElementById("lightbox");
    const lang = state.lang;
    if (Array.isArray(albumItems) && albumItems.length > 0) {
      lightboxState.items = albumItems.map((p) => ({
        src: p.src,
        title: resolveBilingual(p, "caption", lang) || resolveBilingual(p, "title", lang),
        desc: resolveBilingual(p, "eventDesc", lang) || resolveBilingual(p, "desc", lang)
      }));
      lightboxState.index = Math.max(0, Math.min(startIndex, lightboxState.items.length - 1));
    } else {
      lightboxState.items = [{ src, title, desc }];
      lightboxState.index = 0;
    }
    renderLightboxItem();
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    pushModalHistory("lightbox");
  }

  function closeLightbox() {
    closeModalWithHistory("lightbox");
  }

  function renderAlbumModal() {
    if (!activeAlbumEventId) return;
    const lang = state.lang;
    const isUr = lang === "ur";
    const events = groupGalleryEvents([...state.remoteCeoGallery, ...DATA.ceoGallery]);
    const evt = events.find((e) => e.eventId === activeAlbumEventId);
    if (!evt) {
      closeAlbumModal();
      return;
    }

    document.getElementById("albumModalTag").textContent = resolveBilingual(evt, "tag", lang);
    document.getElementById("albumModalDate").textContent = formatEventDate(evt.eventDate, lang) || (isUr ? "تازہ ترین" : "Recent");
    document.getElementById("albumModalCount").textContent = isUr
      ? `${evt.photos.length} تصاویر`
      : `${evt.photos.length} ${evt.photos.length === 1 ? "Photo" : "Photos"}`;

    const titleEl = document.getElementById("albumModalTitle");
    const descEl = document.getElementById("albumModalDesc");
    titleEl.textContent = resolveBilingual(evt, "title", lang);
    descEl.textContent = resolveBilingual(evt, "desc", lang);
    applyTextDir(titleEl, lang);
    applyTextDir(descEl, lang);

    const adminBar = document.getElementById("albumAdminBar");
    if (adminBar) {
      adminBar.hidden = !state.isAdminAuthenticated;
      document.getElementById("albumAddPhotosBtn").textContent = isUr ? "مزید تصاویر شامل کریں" : "Add More Photos";
      document.getElementById("albumEditEventBtn").textContent = isUr ? "ایونٹ میں ترمیم کریں" : "Edit Event";
      document.getElementById("albumDeleteEventBtn").textContent = isUr ? "مکمل البم حذف کریں" : "Delete Event";
    }

    const grid = document.getElementById("albumPhotosGrid");
    grid.innerHTML = "";
    evt.photos.forEach((photo, idx) => {
      const card = el("div", "album-photo-item");
      card.tabIndex = 0;
      const cap = resolveBilingual(photo, "caption", lang) || resolveBilingual(photo, "title", lang);

      const img = el("img", "album-photo-thumb");
      img.src = photo.src;
      img.alt = cap;
      img.loading = "lazy";
      card.appendChild(img);

      const capBox = el("div", "album-photo-caption");
      capBox.appendChild(applyTextDir(el("span", "", cap), lang));

      if (state.isAdminAuthenticated) {
        const actions = el("div", "album-photo-actions");
        const editBtn = el("button", "btn btn-secondary btn-sm", isUr ? "ترمیم" : "Edit");
        editBtn.type = "button";
        editBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openCeoEditModal(photo);
        });

        const delBtn = el("button", "btn btn-danger btn-sm", isUr ? "حذف" : "Delete");
        delBtn.type = "button";
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openDeleteConfirmModal(photo);
        });

        actions.appendChild(editBtn);
        actions.appendChild(delBtn);
        capBox.appendChild(actions);
      }

      card.appendChild(capBox);
      const openPhoto = () => openLightbox(photo.src, cap, resolveBilingual(evt, "desc", lang), evt.photos, idx);
      card.addEventListener("click", openPhoto);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPhoto();
        }
      });
      grid.appendChild(card);
    });
  }

  function openAlbumModal(eventId) {
    activeAlbumEventId = eventId;
    renderAlbumModal();
    const modal = document.getElementById("albumModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    pushModalHistory("album");
  }

  function closeAlbumModal() {
    closeModalWithHistory("album");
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
    pushModalHistory("donate");
  }

  function closeDonateModal() {
    closeModalWithHistory("donate");
  }

  /* ============================================================
     CEO Activities Gallery: Secure Server-Side Session Auth
     ============================================================ */
  let pendingDeleteItem = null;
  let pendingDeleteEvent = null;
  let pendingEditItem = null;
  let pendingEditEvent = null;

  async function checkAdminSession() {
    if (window.location.protocol === "file:") {
      state.isAdminAuthenticated = false;
      state.adminUser = null;
      return false;
    }
    try {
      const res = await fetch(`/api/auth?t=${Date.now()}`, {
        cache: "no-store",
        credentials: "same-origin"
      });
      if (!res.ok) {
        state.isAdminAuthenticated = false;
        state.adminUser = null;
        return false;
      }
      const data = await res.json();
      state.isAdminAuthenticated = Boolean(data.authenticated);
      state.adminUser = data.authenticated ? data.user || { login: "admin" } : null;
      renderOverview();
      renderGallery();
      renderAdministration();
      return state.isAdminAuthenticated;
    } catch {
      state.isAdminAuthenticated = false;
      state.adminUser = null;
      return false;
    }
  }

  async function adminLoginWithToken(token) {
    const isUr = state.lang === "ur";
    if (window.location.protocol === "file:") {
      return {
        ok: false,
        error: isUr
          ? "لاگ ان کے لیے محفوظ بیک اینڈ سرور (/api/auth) درکار ہے۔"
          : "Secure backend server (/api/auth) is required for authentication."
      };
    }

    const res = await fetch("/api/auth", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: String(token || "").trim() })
    });
    const contentType = res.headers.get("content-type") || "";
    const data = contentType.includes("application/json") ? await res.json() : {};
    if (!res.ok || !data.authenticated) {
      state.isAdminAuthenticated = false;
      state.adminUser = null;
      return {
        ok: false,
        error: data.error || (isUr ? "گٹ ہب ٹوکن غلط یا غیر مجاز ہے۔" : "Invalid or unauthorized GitHub token.")
      };
    }

    state.isAdminAuthenticated = true;
    state.adminUser = data.user || { login: "admin" };
    renderOverview();
    renderGallery();
    renderAdministration();
    return { ok: true, user: state.adminUser };
  }

  async function adminLogout() {
    try {
      await fetch("/api/auth", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "logout" })
      });
    } catch {
      // Clear local state regardless
    }
    state.isAdminAuthenticated = false;
    state.adminUser = null;
    closeAllModalsDOM();
    renderOverview();
    renderGallery();
    renderAdministration();
    showToast(state.lang === "ur" ? "کامیابی سے لاگ آؤٹ ہو گیا۔" : "Logged out securely.");
  }

  function handleUnauthorizedResponse(resStatus) {
    if (resStatus === 401 || resStatus === 403) {
      state.isAdminAuthenticated = false;
      state.adminUser = null;
      closeAllModalsDOM();
      renderOverview();
      renderGallery();
      renderAdministration();
    }
  }

  async function loadSharedCeoGallery() {
    if (window.location.protocol !== "file:") {
      try {
        const apiRes = await fetch(`/api/gallery?t=${Date.now()}`, { cache: "no-store" });
        if (apiRes.ok) {
          const data = await apiRes.json();
          if (Array.isArray(data.items)) {
            state.remoteCeoGallery = data.items;
            renderGallery();
            renderAdministration();
            return;
          }
        }
      } catch {
        // Fall back to static manifest for read-only viewing
      }
    }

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
          renderGallery();
          renderAdministration();
          return;
        }
      } catch {
        // Try next candidate
      }
    }
  }

  async function validateBackendToken(bannerEl, actionBtn) {
    const isUr = state.lang === "ur";
    bannerEl.className = "auth-status-banner";
    bannerEl.textContent = isUr ? "ایڈمن سیشن کی تصدیق ہو رہی ہے..." : "Verifying admin session...";
    actionBtn.disabled = true;

    if (window.location.protocol === "file:") {
      bannerEl.classList.add("is-error");
      bannerEl.textContent = isUr
        ? "تصویر اپلوڈ یا حذف کرنے کے لیے محفوظ بیک اینڈ سرور (/api/gallery) درکار ہے۔"
        : "Backend server (/api/gallery) is required for uploads and deletions.";
      return { valid: false, error: bannerEl.textContent };
    }

    try {
      const res = await fetch(`/api/gallery?action=validate&t=${Date.now()}`, {
        cache: "no-store",
        credentials: "same-origin"
      });
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error(
          isUr
            ? "محفوظ بیک اینڈ اینڈپوائنٹ (/api/gallery) دستیاب نہیں ہے۔"
            : "Secure backend endpoint (/api/gallery) is not active."
        );
      }

      const data = await res.json();
      if (!res.ok || !data.valid) {
        handleUnauthorizedResponse(res.status);
        throw new Error(
          data.error ||
            (isUr
              ? "ایڈمن سیشن کی میعاد ختم ہو گئی ہے۔ براہِ کرم دوبارہ لاگ ان کریں۔"
              : "Admin session expired. Please sign in again.")
        );
      }

      const loginName = (data.user && data.user.login) || (state.adminUser && state.adminUser.login) || "admin";
      bannerEl.classList.add("is-valid");
      bannerEl.textContent = isUr
        ? `ایڈمن تصدیق شدہ (@${loginName}) — آپ تصاویر شائع، ترمیم یا حذف کر سکتے ہیں۔`
        : `Admin verified (@${loginName}) — authorized to upload, edit, or delete images.`;
      actionBtn.disabled = false;
      return { valid: true };
    } catch (err) {
      bannerEl.classList.add("is-error");
      bannerEl.textContent = err.message || "Session validation failed.";
      actionBtn.disabled = true;
      return { valid: false, error: bannerEl.textContent };
    }
  }

  function syncBilingualPanelLabels(prefix) {
    const isUr = state.lang === "ur";
    document.getElementById(`${prefix}EnSectionBadge`).textContent = isUr
      ? "انگریزی متن (لازمی)"
      : "English Content (Required)";
    document.getElementById(`${prefix}EnTitleLabel`).textContent = isUr
      ? "انگریزی عنوان *"
      : "English Title *";
    document.getElementById(`${prefix}EnTagLabel`).textContent = isUr
      ? "انگریزی کیٹیگری ٹیگ"
      : "English Category Tag";
    document.getElementById(`${prefix}EnDescLabel`).textContent = isUr
      ? "انگریزی تفصیل *"
      : "English Description *";

    document.getElementById(`${prefix}UrSectionBadge`).textContent = isUr
      ? "اردو متن (لازمی)"
      : "Urdu Content (Required)";
    document.getElementById(`${prefix}UrTitleLabel`).textContent = isUr
      ? "اردو عنوان *"
      : "Urdu Title *";
    document.getElementById(`${prefix}UrTagLabel`).textContent = isUr
      ? "اردو کیٹیگری ٹیگ"
      : "Urdu Category Tag";
    document.getElementById(`${prefix}UrDescLabel`).textContent = isUr
      ? "اردو تفصیل *"
      : "Urdu Description *";
  }

  function syncCeoUploadModalLabels() {
    const isUr = state.lang === "ur";
    document.getElementById("ceoModalTitle").textContent = isUr
      ? "سرگرمی کی تصاویر شائع کریں (ایڈمن)"
      : "Publish Activity Pictures (Admin)";
    document.getElementById("ceoModalSubtitle").textContent = isUr
      ? "نیا ایونٹ البم بنائیں یا موجودہ ایونٹ میں مزید تصاویر شامل کریں۔"
      : "Create a new event album or add more pictures to an existing event.";
    document.getElementById("ceoEventModeLabel").textContent = isUr ? "البم منتخب کریں" : "Album Destination";
    document.getElementById("ceoEventModeNewOpt").textContent = isUr ? "نیا ایونٹ / البم بنائیں" : "Create New Event / Album";
    document.getElementById("ceoEventModeExistingOpt").textContent = isUr ? "موجودہ ایونٹ میں شامل کریں" : "Add to Existing Event / Album";
    document.getElementById("ceoEventDateLabel").textContent = isUr ? "ایونٹ کی تاریخ *" : "Event Date *";
    document.getElementById("ceoEventSelectLabel").textContent = isUr ? "موجودہ ایونٹ منتخب کریں" : "Select Existing Event";
    document.getElementById("ceoFileLabel").textContent = isUr
      ? "تصاویر منتخب کریں (ایک سے زیادہ ممکن ہیں)"
      : "Select Pictures (Multiple Allowed)";
    syncBilingualPanelLabels("ceo");
    document.getElementById("ceoPublishBtn").textContent = isUr
      ? "تمام زائرین کے لیے شائع کریں"
      : "Publish for All Visitors";
    document.getElementById("ceoCancelUploadBtn").textContent = isUr ? "منسوخ کریں" : "Cancel";
  }

  function syncUploadEventModeUI() {
    const modeEl = document.getElementById("ceoEventModeSelect");
    const isExisting = modeEl && modeEl.value === "existing";
    const dateGroup = document.getElementById("ceoEventDateGroup");
    const existingGroup = document.getElementById("ceoExistingEventGroup");
    const bilingualWrap = document.getElementById("ceoBilingualFieldsWrap");
    if (dateGroup) dateGroup.hidden = isExisting;
    if (existingGroup) existingGroup.hidden = !isExisting;
    if (bilingualWrap) bilingualWrap.hidden = isExisting;
  }

  function populateExistingEventsDropdown(preselectedEventId = null) {
    const selectEl = document.getElementById("ceoEventSelect");
    const existingOpt = document.getElementById("ceoEventModeExistingOpt");
    if (!selectEl) return;
    const events = groupGalleryEvents([...state.remoteCeoGallery, ...DATA.ceoGallery]);
    selectEl.innerHTML = "";
    events.forEach((evt) => {
      const opt = document.createElement("option");
      opt.value = evt.eventId;
      const title = resolveBilingual(evt, "title", state.lang);
      const dateTxt = evt.eventDate ? ` (${evt.eventDate})` : "";
      opt.textContent = `${title}${dateTxt} — ${evt.photos.length}`;
      selectEl.appendChild(opt);
    });
    if (existingOpt) existingOpt.disabled = events.length === 0;
    if (preselectedEventId && events.some((e) => e.eventId === preselectedEventId)) {
      selectEl.value = preselectedEventId;
    }
  }

  function syncCeoEditModalLabels() {
    const isUr = state.lang === "ur";
    const isEventMode = Boolean(pendingEditEvent);
    document.getElementById("editModalTitle").textContent = isEventMode
      ? (isUr ? "ایونٹ البم کی تفصیلات میں ترمیم کریں" : "Edit Event Album Details")
      : (isUr ? "تصویر کی دو لسانی تفصیل میں ترمیم کریں" : "Edit Photo Details (English & Urdu)");
    document.getElementById("editModalSubtitle").textContent = isEventMode
      ? (isUr ? "اس ایونٹ کا عنوان، تاریخ اور تفصیل اپڈیٹ کریں۔" : "Update event title, date, category tag, and description across all photos in this album.")
      : (isUr ? "اس تصویر کے انگریزی اور اردو دونوں عنوانات و تفصیلات اپڈیٹ کریں۔" : "Update both English and Urdu details for this photo.");
    document.getElementById("editEventDateLabel").textContent = isUr ? "ایونٹ کی تاریخ" : "Event Date";
    syncBilingualPanelLabels("edit");
    document.getElementById("editSaveBtn").textContent = isUr
      ? "دو لسانی تبدیلیاں محفوظ کریں"
      : "Save Bilingual Changes";
    document.getElementById("editCancelBtn").textContent = isUr ? "منسوخ کریں" : "Cancel";
    if (pendingEditEvent) {
      document.getElementById("editItemPreviewTitle").textContent = resolveBilingual(pendingEditEvent, "title", state.lang);
    } else if (pendingEditItem) {
      document.getElementById("editItemPreviewTitle").textContent = resolveBilingual(pendingEditItem, "title", state.lang);
    }
  }

  function syncDeleteConfirmModalLabels() {
    if (!pendingDeleteItem && !pendingDeleteEvent) return;
    const isUr = state.lang === "ur";
    if (pendingDeleteEvent) {
      const evtTitle = resolveBilingual(pendingDeleteEvent, "title", state.lang);
      document.getElementById("deleteModalTitle").textContent = isUr ? "مکمل ایونٹ البم حذف کریں" : "Delete Entire Event Album";
      document.getElementById("deleteModalSubtitle").textContent = isUr
        ? `کیا آپ واقعی "${evtTitle}" اور اس کی تمام ${pendingDeleteEvent.photos.length} تصاویر مستقل طور پر حذف کرنا چاہتے ہیں؟`
        : `Are you sure you want to permanently delete "${evtTitle}" and all ${pendingDeleteEvent.photos.length} photo(s) in this album?`;
    } else {
      const itemTitle = resolveBilingual(pendingDeleteItem, "title", state.lang);
      document.getElementById("deleteModalTitle").textContent = isUr ? "گیلری تصویر حذف کریں" : "Delete Gallery Picture";
      document.getElementById("deleteModalSubtitle").textContent = isUr
        ? `کیا آپ واقعی "${itemTitle}" کو مستقل طور پر حذف کرنا چاہتے ہیں؟`
        : `Are you sure you want to permanently delete "${itemTitle}"?`;
    }
    document.getElementById("confirmDeleteBtn").textContent = isUr ? "مستقل حذف کریں" : "Delete Permanently";
    document.getElementById("cancelDeleteBtn").textContent = isUr ? "منسوخ کریں" : "Cancel";
  }

  function refreshOpenModalsLanguage() {
    if (isModalOpen("album")) renderAlbumModal();
    if (isModalOpen("lightbox")) renderLightboxItem();
    if (isModalOpen("ceoUpload")) syncCeoUploadModalLabels();
    if (isModalOpen("ceoEdit")) syncCeoEditModalLabels();
    if (isModalOpen("deleteConfirm")) syncDeleteConfirmModalLabels();
  }

  function clearFormError(errorEl) {
    if (!errorEl) return;
    errorEl.hidden = true;
    errorEl.textContent = "";
  }

  function showFormError(errorEl, message, focusEl) {
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    }
    if (focusEl && typeof focusEl.focus === "function") {
      focusEl.focus();
    }
    showToast(message);
  }

  function validateAndReadBilingualForm(prefix, errorEl) {
    clearFormError(errorEl);
    const isUr = state.lang === "ur";

    const enTitleEl = document.getElementById(`${prefix}EnTitleInput`);
    const urTitleEl = document.getElementById(`${prefix}UrTitleInput`);
    const enTagEl = document.getElementById(`${prefix}EnTagInput`);
    const urTagEl = document.getElementById(`${prefix}UrTagInput`);
    const enDescEl = document.getElementById(`${prefix}EnDescInput`);
    const urDescEl = document.getElementById(`${prefix}UrDescInput`);

    const enTitle = enTitleEl.value.trim();
    const urTitle = urTitleEl.value.trim();
    const tagEn = enTagEl.value.trim();
    const tagUr = urTagEl.value.trim();
    const enDesc = enDescEl.value.trim();
    const urDesc = urDescEl.value.trim();

    if (!enTitle) {
      showFormError(
        errorEl,
        isUr ? "براہِ کرم سرگرمی کا انگریزی عنوان درج کریں۔" : "Please enter the English Title.",
        enTitleEl
      );
      return null;
    }
    if (!urTitle) {
      showFormError(
        errorEl,
        isUr ? "براہِ کرم سرگرمی کا اردو عنوان درج کریں۔" : "Please enter the Urdu Title (اردو عنوان).",
        urTitleEl
      );
      return null;
    }
    if (!enDesc) {
      showFormError(
        errorEl,
        isUr ? "براہِ کرم سرگرمی کی انگریزی تفصیل درج کریں۔" : "Please enter the English Description.",
        enDescEl
      );
      return null;
    }
    if (!urDesc) {
      showFormError(
        errorEl,
        isUr ? "براہِ کرم سرگرمی کی اردو تفصیل درج کریں۔" : "Please enter the Urdu Description (اردو تفصیل).",
        urDescEl
      );
      return null;
    }
    if ((tagEn && !tagUr) || (!tagEn && tagUr)) {
      showFormError(
        errorEl,
        isUr
          ? "براہِ کرم انگریزی اور اردو دونوں کیٹیگری ٹیگ درج کریں (یا دونوں خالی چھوڑ دیں)۔"
          : "Please enter both English and Urdu Category Tags (or leave both blank for default).",
        tagEn ? urTagEl : enTagEl
      );
      return null;
    }

    return {
      enTitle,
      urTitle,
      tagEn: tagEn || "Admin Update",
      tagUr: tagUr || "ایڈمن اپڈیٹ",
      enDesc,
      urDesc
    };
  }

  function openCeoUploadModal(preselectedEventId = null) {
    if (!state.isAdminAuthenticated) return;
    const modal = document.getElementById("ceoUploadModal");
    const modeSelect = document.getElementById("ceoEventModeSelect");
    const dateInput = document.getElementById("ceoEventDateInput");
    populateExistingEventsDropdown(preselectedEventId);
    if (modeSelect) {
      modeSelect.value = preselectedEventId ? "existing" : "new";
    }
    if (dateInput && !dateInput.value) {
      dateInput.value = new Date().toISOString().slice(0, 10);
    }
    syncUploadEventModeUI();
    syncCeoUploadModalLabels();
    clearFormError(document.getElementById("ceoFormError"));

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    pushModalHistory("ceoUpload");
    validateBackendToken(
      document.getElementById("ceoAuthStatus"),
      document.getElementById("ceoPublishBtn")
    );
  }

  function closeCeoUploadModal() {
    closeModalWithHistory("ceoUpload");
  }

  function openCeoEditModal(item) {
    if (!state.isAdminAuthenticated) return;
    pendingEditEvent = null;
    pendingEditItem = item;
    const modal = document.getElementById("ceoEditModal");
    document.getElementById("editEventDateGroup").hidden = true;
    syncCeoEditModalLabels();
    clearFormError(document.getElementById("editFormError"));

    const previewImg = document.getElementById("editItemPreviewImg");
    previewImg.src = item.src || "";
    previewImg.alt = resolveBilingual(item, "title", state.lang);
    document.getElementById("editItemPreviewTitle").textContent = resolveBilingual(item, "title", state.lang);
    document.getElementById("editItemPreviewPath").textContent = item.path || item.src || "";

    document.getElementById("editEnTitleInput").value = item.captionEn || item.enTitle || "";
    document.getElementById("editUrTitleInput").value = item.captionUr || item.urTitle || "";
    document.getElementById("editEnTagInput").value = item.tagEn || "";
    document.getElementById("editUrTagInput").value = item.tagUr || "";
    document.getElementById("editEnDescInput").value = item.enDesc || "";
    document.getElementById("editUrDescInput").value = item.urDesc || "";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    pushModalHistory("ceoEdit");
    validateBackendToken(
      document.getElementById("editAuthStatus"),
      document.getElementById("editSaveBtn")
    );
  }

  function openEventEditModal(evt) {
    if (!state.isAdminAuthenticated) return;
    pendingEditItem = null;
    pendingEditEvent = evt;
    const modal = document.getElementById("ceoEditModal");
    document.getElementById("editEventDateGroup").hidden = false;
    document.getElementById("editEventDateInput").value = evt.eventDate || "";
    syncCeoEditModalLabels();
    clearFormError(document.getElementById("editFormError"));

    const previewImg = document.getElementById("editItemPreviewImg");
    previewImg.src = evt.coverSrc || "";
    previewImg.alt = resolveBilingual(evt, "title", state.lang);
    document.getElementById("editItemPreviewTitle").textContent = resolveBilingual(evt, "title", state.lang);
    document.getElementById("editItemPreviewPath").textContent = `${evt.photos.length} photo(s) • ${evt.eventId}`;

    document.getElementById("editEnTitleInput").value = evt.enTitle || "";
    document.getElementById("editUrTitleInput").value = evt.urTitle || "";
    document.getElementById("editEnTagInput").value = evt.tagEn || "";
    document.getElementById("editUrTagInput").value = evt.tagUr || "";
    document.getElementById("editEnDescInput").value = evt.enDesc || "";
    document.getElementById("editUrDescInput").value = evt.urDesc || "";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    pushModalHistory("ceoEdit");
    validateBackendToken(
      document.getElementById("editAuthStatus"),
      document.getElementById("editSaveBtn")
    );
  }

  function closeCeoEditModal() {
    closeModalWithHistory("ceoEdit");
  }

  function openDeleteConfirmModal(item) {
    if (!state.isAdminAuthenticated) return;
    pendingDeleteEvent = null;
    pendingDeleteItem = item;
    const modal = document.getElementById("deleteConfirmModal");
    syncDeleteConfirmModalLabels();

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    pushModalHistory("deleteConfirm");
    validateBackendToken(
      document.getElementById("deleteAuthStatus"),
      document.getElementById("confirmDeleteBtn")
    );
  }

  function openEventDeleteConfirmModal(evt) {
    if (!state.isAdminAuthenticated) return;
    pendingDeleteItem = null;
    pendingDeleteEvent = evt;
    const modal = document.getElementById("deleteConfirmModal");
    syncDeleteConfirmModalLabels();

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    pushModalHistory("deleteConfirm");
    validateBackendToken(
      document.getElementById("deleteAuthStatus"),
      document.getElementById("confirmDeleteBtn")
    );
  }

  function closeDeleteConfirmModal() {
    closeModalWithHistory("deleteConfirm");
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error(`Could not read ${file.name}`));
      reader.onload = () => resolve(String(reader.result || ""));
      reader.readAsDataURL(file);
    });
  }

  async function prepareImagePayload(file, maxWidth = 1280, quality = 0.82) {
    const rawDataUrl = await readFileAsDataUrl(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error("Canvas decode skipped"));
        image.src = rawDataUrl;
      });

      const scale = Math.min(1, maxWidth / (img.width || maxWidth));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const compressed = canvas.toDataURL("image/jpeg", quality);
      return {
        name: file.name,
        contentType: "image/jpeg",
        base64: compressed.split(",")[1]
      };
    } catch {
      // Cross-platform fallback (e.g. HEIC on iOS Safari) if browser cannot canvas-decode
      return {
        name: file.name,
        contentType: file.type || "image/jpeg",
        base64: rawDataUrl.split(",")[1] || ""
      };
    }
  }

  async function uploadBatchToBackend(batch, payloadMeta) {
    const payload = {
      files: batch
    };
    if (payloadMeta.eventId) {
      payload.eventId = payloadMeta.eventId;
    } else {
      payload.eventDate = payloadMeta.eventDate || "";
      payload.enTitle = payloadMeta.enTitle;
      payload.urTitle = payloadMeta.urTitle;
      payload.tagEn = payloadMeta.tagEn;
      payload.tagUr = payloadMeta.tagUr;
      payload.enDesc = payloadMeta.enDesc;
      payload.urDesc = payloadMeta.urDesc;
    }
    const res = await fetch("/api/gallery", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const contentType = res.headers.get("content-type") || "";
    const data = contentType.includes("application/json") ? await res.json() : {};
    if (!res.ok) {
      handleUnauthorizedResponse(res.status);
      throw new Error(data.error || `Upload failed (${res.status}).`);
    }
    return data;
  }

  async function updateRecordOnBackend(target, bilingualMeta, isEventMode = false, eventDate = "") {
    const payload = isEventMode
      ? {
          mode: "event",
          eventId: target.eventId,
          eventDate,
          enTitle: bilingualMeta.enTitle,
          urTitle: bilingualMeta.urTitle,
          tagEn: bilingualMeta.tagEn,
          tagUr: bilingualMeta.tagUr,
          enDesc: bilingualMeta.enDesc,
          urDesc: bilingualMeta.urDesc
        }
      : {
          id: target.id || "",
          path: target.path || "",
          src: target.src || "",
          enTitle: bilingualMeta.enTitle,
          urTitle: bilingualMeta.urTitle,
          captionEn: bilingualMeta.enTitle,
          captionUr: bilingualMeta.urTitle,
          tagEn: bilingualMeta.tagEn,
          tagUr: bilingualMeta.tagUr,
          enDesc: bilingualMeta.enDesc,
          urDesc: bilingualMeta.urDesc
        };
    const res = await fetch("/api/gallery", {
      method: "PUT",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const contentType = res.headers.get("content-type") || "";
    const data = contentType.includes("application/json") ? await res.json() : {};
    if (!res.ok) {
      handleUnauthorizedResponse(res.status);
      throw new Error(data.error || `Update failed (${res.status}).`);
    }
    return data;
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

    // CEO Activities Gallery Modal (Multi-Image Bilingual Upload + Event Albums)
    document.getElementById("ceoAddPhotoBtn").addEventListener("click", () => openCeoUploadModal(null));
    document.getElementById("ceoEventModeSelect").addEventListener("change", syncUploadEventModeUI);
    document.getElementById("ceoModalClose").addEventListener("click", closeCeoUploadModal);
    document.getElementById("ceoCancelUploadBtn").addEventListener("click", closeCeoUploadModal);
    document.getElementById("ceoUploadModal").addEventListener("click", (e) => {
      if (e.target.id === "ceoUploadModal") closeCeoUploadModal();
    });

    // Event Album Viewer Modal
    document.getElementById("albumModalClose").addEventListener("click", closeAlbumModal);
    document.getElementById("albumModal").addEventListener("click", (e) => {
      if (e.target.id === "albumModal") closeAlbumModal();
    });
    document.getElementById("albumAddPhotosBtn").addEventListener("click", () => {
      if (activeAlbumEventId) openCeoUploadModal(activeAlbumEventId);
    });
    document.getElementById("albumEditEventBtn").addEventListener("click", () => {
      const events = groupGalleryEvents([...state.remoteCeoGallery, ...DATA.ceoGallery]);
      const evt = events.find((item) => item.eventId === activeAlbumEventId);
      if (evt) openEventEditModal(evt);
    });
    document.getElementById("albumDeleteEventBtn").addEventListener("click", () => {
      const events = groupGalleryEvents([...state.remoteCeoGallery, ...DATA.ceoGallery]);
      const evt = events.find((item) => item.eventId === activeAlbumEventId);
      if (evt) openEventDeleteConfirmModal(evt);
    });

    // CEO Bilingual Edit Modal
    document.getElementById("editModalClose").addEventListener("click", closeCeoEditModal);
    document.getElementById("editCancelBtn").addEventListener("click", closeCeoEditModal);
    document.getElementById("ceoEditModal").addEventListener("click", (e) => {
      if (e.target.id === "ceoEditModal") closeCeoEditModal();
    });

    document.getElementById("ceoUploadForm").addEventListener("input", () => {
      clearFormError(document.getElementById("ceoFormError"));
    });
    document.getElementById("ceoEditForm").addEventListener("input", () => {
      clearFormError(document.getElementById("editFormError"));
    });

    // Administration Page (#overview/administration)
    document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const tokenInput = document.getElementById("adminTokenInput");
      const errorEl = document.getElementById("adminLoginError");
      const loginBtn = document.getElementById("adminLoginBtn");
      clearFormError(errorEl);

      const entered = tokenInput.value.trim();
      if (!entered) {
        showFormError(
          errorEl,
          state.lang === "ur"
            ? "براہِ کرم اپنا گٹ ہب پرسنل ایکسس ٹوکن درج کریں۔"
            : "Please enter your GitHub Personal Access Token.",
          tokenInput
        );
        return;
      }

      loginBtn.disabled = true;
      loginBtn.textContent = state.lang === "ur" ? "تصدیق ہو رہی ہے..." : "Verifying...";
      try {
        const result = await adminLoginWithToken(entered);
        if (!result.ok) {
          showFormError(errorEl, result.error, tokenInput);
          return;
        }
        tokenInput.value = "";
        clearFormError(errorEl);
        showToast(
          state.lang === "ur"
            ? "ایڈمنسٹریشن لاگ ان کامیاب!"
            : "Administration login successful!"
        );
      } finally {
        loginBtn.disabled = false;
        loginBtn.textContent = state.lang === "ur" ? "تصدیق کریں اور لاگ ان ہوں" : "Verify & Sign In";
      }
    });

    document.getElementById("adminBackHomeBtn").addEventListener("click", () => {
      navigateTo({ tab: "overview", overviewSubView: "main" });
    });
    document.getElementById("adminViewSiteBtn").addEventListener("click", () => {
      navigateTo({ tab: "overview", overviewSubView: "main" });
    });
    document.getElementById("adminUploadPhotoBtn").addEventListener("click", () => openCeoUploadModal(null));
    document.getElementById("adminLogoutBtn").addEventListener("click", adminLogout);

    const ceoFileInput = document.getElementById("ceoFileInput");
    ceoFileInput.addEventListener("change", async () => {
      const files = Array.from(ceoFileInput.files || []);
      const wrap = document.getElementById("ceoPreviewWrap");
      const grid = document.getElementById("ceoPreviewGrid");
      const countEl = document.getElementById("ceoPreviewCount");
      grid.innerHTML = "";

      if (files.length === 0) {
        wrap.hidden = true;
        return;
      }

      countEl.textContent =
        state.lang === "ur"
          ? `${files.length} تصویر/تصاویر منتخب کی گئیں`
          : `${files.length} picture(s) selected`;
      wrap.hidden = false;

      for (let idx = 0; idx < files.length; idx += 1) {
        const file = files[idx];
        try {
          const url = await readFileAsDataUrl(file);
          const itemWrap = el("div", "ceo-preview-item");
          const thumb = el("img", "ceo-preview-thumb");
          thumb.src = url;
          thumb.alt = file.name;

          const capEnInput = document.createElement("input");
          capEnInput.type = "text";
          capEnInput.className = "ceo-caption-en-input";
          capEnInput.dataset.fileIndex = String(idx);
          capEnInput.dir = "ltr";
          capEnInput.placeholder = state.lang === "ur" ? "کیپشن (انگریزی، اختیاری)" : "Caption (EN, optional)";

          const capUrInput = document.createElement("input");
          capUrInput.type = "text";
          capUrInput.className = "ceo-caption-ur-input";
          capUrInput.dataset.fileIndex = String(idx);
          capUrInput.dir = "rtl";
          capUrInput.lang = "ur";
          capUrInput.placeholder = state.lang === "ur" ? "کیپشن (اردو، اختیاری)" : "کیپشن (UR، اختیاری)";

          itemWrap.appendChild(thumb);
          itemWrap.appendChild(capEnInput);
          itemWrap.appendChild(capUrInput);
          grid.appendChild(itemWrap);
        } catch {
          // Skip unreadable preview thumbnail safely
        }
      }
    });

    document.getElementById("ceoUploadForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const files = Array.from(ceoFileInput.files || []);
      const formErrorEl = document.getElementById("ceoFormError");
      const publishBtn = document.getElementById("ceoPublishBtn");
      const statusBanner = document.getElementById("ceoAuthStatus");
      const modeSelect = document.getElementById("ceoEventModeSelect");
      const isExistingMode = modeSelect && modeSelect.value === "existing";

      if (files.length === 0) {
        showFormError(
          formErrorEl,
          state.lang === "ur" ? "براہِ کرم کم از کم ایک تصویر منتخب کریں۔" : "Please select at least one picture.",
          ceoFileInput
        );
        return;
      }

      let payloadMeta = null;
      if (isExistingMode) {
        const selectedEventId = document.getElementById("ceoEventSelect").value;
        if (!selectedEventId) {
          showFormError(
            formErrorEl,
            state.lang === "ur" ? "براہِ کرم ایک موجودہ ایونٹ منتخب کریں۔" : "Please select an existing event album."
          );
          return;
        }
        payloadMeta = { eventId: selectedEventId };
      } else {
        const bilingualMeta = validateAndReadBilingualForm("ceo", formErrorEl);
        if (!bilingualMeta) return;
        const eventDate = document.getElementById("ceoEventDateInput").value.trim() || new Date().toISOString().slice(0, 10);
        payloadMeta = { ...bilingualMeta, eventDate };
      }

      const authCheck = await validateBackendToken(statusBanner, publishBtn);
      if (!authCheck.valid) {
        showToast(authCheck.error);
        return;
      }

      publishBtn.disabled = true;
      try {
        const capEnInputs = document.querySelectorAll("#ceoPreviewGrid .ceo-caption-en-input");
        const capUrInputs = document.querySelectorAll("#ceoPreviewGrid .ceo-caption-ur-input");
        const prepared = [];
        for (let i = 0; i < files.length; i += 1) {
          publishBtn.textContent =
            state.lang === "ur"
              ? `تیاری (${i + 1}/${files.length})...`
              : `Preparing (${i + 1}/${files.length})...`;
          const payload = await prepareImagePayload(files[i]);
          payload.captionEn = capEnInputs[i] ? capEnInputs[i].value.trim() : "";
          payload.captionUr = capUrInputs[i] ? capUrInputs[i].value.trim() : "";
          prepared.push(payload);
        }

        // Send in size-safe batches (~2.2 MB max base64 per POST)
        const MAX_BATCH_CHARS = 2_200_000;
        let currentBatch = [];
        let currentSize = 0;
        let latestItems = null;
        let uploadedTotal = 0;
        let createdEventId = payloadMeta.eventId || "";

        for (let i = 0; i < prepared.length; i += 1) {
          const item = prepared[i];
          if (currentBatch.length > 0 && currentSize + item.base64.length > MAX_BATCH_CHARS) {
            publishBtn.textContent =
              state.lang === "ur"
                ? `اپلوڈ ہو رہا ہے (${uploadedTotal}/${prepared.length})...`
                : `Uploading (${uploadedTotal}/${prepared.length})...`;
            const batchMeta = createdEventId ? { eventId: createdEventId } : payloadMeta;
            const resData = await uploadBatchToBackend(currentBatch, batchMeta);
            latestItems = resData.items;
            if (resData.eventId) createdEventId = resData.eventId;
            uploadedTotal += currentBatch.length;
            currentBatch = [];
            currentSize = 0;
          }
          currentBatch.push(item);
          currentSize += item.base64.length;
        }

        if (currentBatch.length > 0) {
          publishBtn.textContent =
            state.lang === "ur"
              ? `اپلوڈ ہو رہا ہے (${uploadedTotal + currentBatch.length}/${prepared.length})...`
              : `Uploading (${uploadedTotal + currentBatch.length}/${prepared.length})...`;
          const batchMeta = createdEventId ? { eventId: createdEventId } : payloadMeta;
          const resData = await uploadBatchToBackend(currentBatch, batchMeta);
          latestItems = resData.items;
          uploadedTotal += currentBatch.length;
        }

        if (Array.isArray(latestItems)) {
          state.remoteCeoGallery = latestItems;
        } else {
          await loadSharedCeoGallery();
        }
        renderGallery();
        renderAdministration();
        if (activeAlbumEventId) renderAlbumModal();
        closeCeoUploadModal();
        document.getElementById("ceoUploadForm").reset();
        document.getElementById("ceoPreviewGrid").innerHTML = "";
        document.getElementById("ceoPreviewWrap").hidden = true;
        clearFormError(formErrorEl);
        showToast(
          state.lang === "ur"
            ? `${uploadedTotal} تصویر/تصاویر کامیابی سے البم میں شائع ہو گئیں!`
            : `Published ${uploadedTotal} picture(s) to the event album!`
        );
      } catch (err) {
        showFormError(formErrorEl, err.message || "Upload failed");
      } finally {
        publishBtn.disabled = false;
        publishBtn.textContent = state.lang === "ur" ? "تمام زائرین کے لیے شائع کریں" : "Publish for All Visitors";
      }
    });

    document.getElementById("ceoEditForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!pendingEditItem && !pendingEditEvent) return;
      const formErrorEl = document.getElementById("editFormError");
      const saveBtn = document.getElementById("editSaveBtn");
      const statusBanner = document.getElementById("editAuthStatus");

      const bilingualMeta = validateAndReadBilingualForm("edit", formErrorEl);
      if (!bilingualMeta) return;

      const authCheck = await validateBackendToken(statusBanner, saveBtn);
      if (!authCheck.valid) {
        showToast(authCheck.error);
        return;
      }

      saveBtn.disabled = true;
      saveBtn.textContent = state.lang === "ur" ? "محفوظ ہو رہا ہے..." : "Saving...";
      try {
        const isEventMode = Boolean(pendingEditEvent);
        const eventDate = isEventMode ? document.getElementById("editEventDateInput").value.trim() : "";
        const resData = await updateRecordOnBackend(
          isEventMode ? pendingEditEvent : pendingEditItem,
          bilingualMeta,
          isEventMode,
          eventDate
        );
        if (Array.isArray(resData.items)) {
          state.remoteCeoGallery = resData.items;
        } else {
          await loadSharedCeoGallery();
        }
        renderGallery();
        renderAdministration();
        if (activeAlbumEventId) renderAlbumModal();
        closeCeoEditModal();
        showToast(
          state.lang === "ur"
            ? "انگریزی اور اردو تفصیلات کامیابی سے اپڈیٹ ہو گئیں!"
            : "Bilingual details updated successfully!"
        );
      } catch (err) {
        showFormError(formErrorEl, err.message || "Update failed");
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = state.lang === "ur" ? "دو لسانی تبدیلیاں محفوظ کریں" : "Save Bilingual Changes";
      }
    });

    // Delete Confirmation Modal
    document.getElementById("deleteModalClose").addEventListener("click", closeDeleteConfirmModal);
    document.getElementById("cancelDeleteBtn").addEventListener("click", closeDeleteConfirmModal);
    document.getElementById("deleteConfirmModal").addEventListener("click", (e) => {
      if (e.target.id === "deleteConfirmModal") closeDeleteConfirmModal();
    });

    document.getElementById("confirmDeleteBtn").addEventListener("click", async () => {
      if (!pendingDeleteItem && !pendingDeleteEvent) return;
      const confirmBtn = document.getElementById("confirmDeleteBtn");
      const statusBanner = document.getElementById("deleteAuthStatus");

      const authCheck = await validateBackendToken(statusBanner, confirmBtn);
      if (!authCheck.valid) {
        showToast(authCheck.error);
        return;
      }

      confirmBtn.disabled = true;
      confirmBtn.textContent = state.lang === "ur" ? "حذف ہو رہا ہے..." : "Deleting...";
      try {
        const deletePayload = pendingDeleteEvent
          ? { mode: "event", eventId: pendingDeleteEvent.eventId }
          : {
              id: pendingDeleteItem.id || "",
              path: pendingDeleteItem.path || "",
              src: pendingDeleteItem.src || ""
            };
        const deletedWholeEvent = Boolean(pendingDeleteEvent);
        const res = await fetch("/api/gallery", {
          method: "DELETE",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(deletePayload)
        });
        const contentType = res.headers.get("content-type") || "";
        const data = contentType.includes("application/json") ? await res.json() : {};
        if (!res.ok) {
          handleUnauthorizedResponse(res.status);
          throw new Error(data.error || `Delete failed (${res.status}).`);
        }
        if (Array.isArray(data.items)) {
          state.remoteCeoGallery = data.items;
        }
        renderGallery();
        renderAdministration();
        if (deletedWholeEvent) {
          activeAlbumEventId = null;
          closeAllModalsDOM();
        } else {
          if (activeAlbumEventId) renderAlbumModal();
          closeDeleteConfirmModal();
        }
        showToast(
          deletedWholeEvent
            ? (state.lang === "ur" ? "مکمل ایونٹ البم حذف کر دیا گیا!" : "Event album deleted successfully!")
            : (state.lang === "ur" ? "تصویر کامیابی سے حذف کر دی گئی!" : "Image deleted successfully!")
        );
      } catch (err) {
        showToast(err.message || "Delete failed");
      } finally {
        confirmBtn.disabled = false;
        confirmBtn.textContent = state.lang === "ur" ? "مستقل حذف کریں" : "Delete Permanently";
      }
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
      navigateTo(
        {
          tab: "principles",
          principleCat: btn.dataset.principleCat,
          khidmatSubTab: "all",
          khidmatNarrator: "all"
        },
        { scroll: false }
      );
    });

    // Lightbox close & prev/next navigation
    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightboxPrev").addEventListener("click", (e) => {
      e.stopPropagation();
      stepLightbox(-1);
    });
    document.getElementById("lightboxNext").addEventListener("click", (e) => {
      e.stopPropagation();
      stepLightbox(1);
    });
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeActiveModal();
      } else if (isModalOpen("lightbox")) {
        if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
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

    // Browser Back/Forward navigation via History API (popstate + hashchange + bfcache pageshow)
    window.addEventListener("popstate", (e) => {
      const incoming = e.state && e.state.jwoRoute ? normalizeRoute(e.state) : parseHash(window.location.hash);

      // Modals are transient: if navigating Forward into a stale modal entry, clear it cleanly
      if (incoming.modal && !isModalOpen(incoming.modal)) {
        const clean = { ...incoming, modal: null };
        closeAllModalsDOM();
        applyRouteToUI(clean, { scroll: true });
        history.replaceState(clean, "", buildHash(clean));
        return;
      }

      if (!incoming.modal) {
        closeAllModalsDOM();
      } else if (incoming.modal === "album" && isModalOpen("lightbox")) {
        const lb = document.getElementById("lightbox");
        if (lb) {
          lb.classList.remove("open");
          lb.setAttribute("aria-hidden", "true");
        }
      }
      const prevTab = state.activeTab;
      applyRouteToUI(incoming, { scroll: !incoming.modal && incoming.tab !== prevTab });
    });

    window.addEventListener("hashchange", () => {
      const parsed = parseHash(window.location.hash);
      if (routeKey(parsed) === routeKey(getCurrentRoute())) return;
      closeAllModalsDOM();
      applyRouteToUI(parsed, { scroll: true });
      history.replaceState(parsed, "", buildHash(parsed));
    });

    window.addEventListener("pageshow", (e) => {
      if (!e.persisted) return;
      const route =
        history.state && history.state.jwoRoute
          ? normalizeRoute({ ...history.state, modal: null })
          : parseHash(window.location.hash);
      closeAllModalsDOM();
      applyRouteToUI(route, { scroll: false });
    });
  }

  function init() {
    const initialRoute = parseHash(window.location.hash);
    state.activeTab = initialRoute.tab;
    state.overviewSubView = initialRoute.overviewSubView;
    state.principleCat = initialRoute.principleCat;
    state.khidmatSubTab = initialRoute.khidmatSubTab;
    state.khidmatNarrator = initialRoute.khidmatNarrator;

    bindEvents();
    applyLanguage(state.lang);
    applyRouteToUI(initialRoute, { scroll: false });

    // Seed Home (#overview) underneath direct deep-links so Back navigates to Home instead of exiting
    const isInternalDeepLink =
      initialRoute.tab !== "overview" ||
      initialRoute.overviewSubView === "administration" ||
      initialRoute.principleCat !== "twentyFour";
    const alreadySeeded = Boolean(history.state && history.state.jwoRoute);

    if (isInternalDeepLink && !alreadySeeded) {
      const homeRoute = normalizeRoute({ tab: "overview" });
      history.replaceState(homeRoute, "", buildHash(homeRoute));
      history.pushState(initialRoute, "", buildHash(initialRoute));
    } else {
      const targetHash = window.location.hash ? buildHash(initialRoute) : "#overview";
      history.replaceState(initialRoute, "", targetHash);
    }

    loadSharedCeoGallery();
    checkAdminSession();
  }

  document.addEventListener("DOMContentLoaded", init);
})();


