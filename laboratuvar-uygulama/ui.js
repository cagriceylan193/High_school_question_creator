// Laboratuvarın arayüz yardımcıları: dil, tema, üst menü, alt bilgi.
// Sitenin ui.js dosyasından alındı; soru kartı, konu seçimi ve hesap parçaları çıkarıldı.
(function () {
  "use strict";
  const CONFIG = globalThis.QB_CONFIG;
  const I18N = globalThis.QB_I18N;
  const REPO_URL = "https://github.com/cagriceylan193/High_school_question_creator";

  function storageGet(k) {
    try { return localStorage.getItem(k); } catch { return null; }
  }
  function storageSet(k, v) {
    try { localStorage.setItem(k, v); } catch { /* yok say */ }
  }

  const LANGS = CONFIG.languages || ["tr", "en", "de"];
  const params = new URLSearchParams(location.search);
  let lang = params.get("dil") || storageGet("qb-lang") || CONFIG.defaultLanguage;
  if (!LANGS.includes(lang)) lang = LANGS[0];

  const listeners = [];

  function t(key, vars) {
    let s = (I18N[lang] && I18N[lang][key]) ?? I18N.tr[key] ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }

  function el(tag, attrs, ...children) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) e.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children) if (c != null) e.append(c);
    return e;
  }

  // --- Tema (Sistem / Açık / Koyu) ------------------------------------------------
  // Seçim localStorage'da "qb-theme" anahtarında durur. Sayfa açılırken titreme olmasın diye
  // her HTML dosyasının <head> kısmındaki küçük satır içi betik data-theme'i önceden ayarlar.
  const THEMES = ["system", "light", "dark"];
  const THEME_KEY = { system: "themeSystem", light: "themeLight", dark: "themeDark" };
  const THEME_ICON = {
    system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  };
  function getTheme() {
    const v = storageGet("qb-theme");
    return v === "light" || v === "dark" ? v : "system";
  }
  function applyTheme(mode) {
    const root = document.documentElement;
    if (mode === "light" || mode === "dark") root.dataset.theme = mode;
    else delete root.dataset.theme;
    // Tuval çizimleri renkleri yeniden okusun (lab/core.js "qb-theme" olayını dinler)
    try { window.dispatchEvent(new CustomEvent("qb-theme", { detail: mode })); } catch { /* eski tarayıcı */ }
  }
  function setTheme(mode) {
    storageSet("qb-theme", mode);
    applyTheme(mode);
  }
  function themeButton() {
    const btn = el("button", { type: "button", class: "theme-toggle", id: "themeToggle" });
    const paint = () => {
      const cur = getTheme();
      const next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
      btn.innerHTML = THEME_ICON[cur];
      btn.append(el("span", { class: "theme-label" }, t(THEME_KEY[cur])));
      btn.dataset.mode = cur;
      btn.setAttribute("aria-label", `${t("themeLabel")}: ${t(THEME_KEY[cur])}`);
      btn.title = `${t("themeLabel")}: ${t(THEME_KEY[cur])} → ${t(THEME_KEY[next])}`;
    };
    btn.addEventListener("click", () => {
      setTheme(THEMES[(THEMES.indexOf(getTheme()) + 1) % THEMES.length]);
      paint();
    });
    paint();
    return btn;
  }
  applyTheme(getTheme());

  // --- Logo -------------------------------------------------------------------
  // assets/logo.svg ile aynı çizim; satır içi olduğu için öndeki kartın rengi CSS'teki
  // --logo-front / --logo-edge değişkenlerinden gelir ve menüdeki tema düğmesine uyar.
  function logo(size, cls) {
    const span = el("span", { class: cls, "aria-hidden": "true" });
    span.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" focusable="false">`
      + '<rect x="18" y="4" width="40" height="46" rx="7" fill="#ffb4a2"/>'
      + '<rect x="12" y="10" width="40" height="46" rx="7" fill="#ff7a59"/>'
      + '<rect class="logo-front" x="6" y="16" width="40" height="44" rx="7"/>'
      + '<text x="26" y="46" font-family="Georgia,\'Times New Roman\',serif" font-size="26" font-weight="700" fill="#fff" text-anchor="middle">?</text>'
      + '<circle cx="37" cy="25" r="3" fill="#ffd166"/></svg>';
    return span;
  }

  // --- Üst menü ---------------------------------------------------------------
  // Uygulama tek sayfadır; menüde yalnız laboratuvar bulunur (site sayfalarına bağlantı yok).
  const NAV = [
    ["lab", "laboratuvar.html", "navLab"],
  ];
  const menuItems = () => NAV;

  function renderHeader() {
    const host = document.getElementById("siteHeader");
    if (!host) return;
    const page = host.dataset.page;
    host.className = "site-header";
    host.innerHTML = "";

    const brand = el("a", { class: "brand", href: "laboratuvar.html" },
      logo(32, "brand-logo"),
      el("span", { class: "brand-name" }, t("appName")),
      el("span", { class: "beta-tag", title: t("betaTitle") }, t("beta")));

    const nav = el("nav", { class: "nav", "aria-label": t("menu") });
    for (const [key, href, label] of menuItems()) {
      nav.append(el("a", { href, "aria-current": key === page ? "page" : false, "aria-label": t(label) }, el("span", { class: "nav-label" }, t(label))));
    }

    const sel = el("select", { id: "lang", class: "lang", "aria-label": "Dil / Language / Sprache" });
    for (const l of LANGS) sel.append(el("option", { value: l }, I18N[l] ? I18N[l].langName : l));
    sel.value = lang;
    sel.addEventListener("change", () => setLang(sel.value));

    host.append(el("div", { class: "site-header-inner" }, brand, nav, el("div", { class: "header-tools" }, themeButton(), sel)));
    // Dar ekranda menü yatay kayar: açık sayfa görünür olsun, sağda devamı varsa hafif solma ipucu
    const cur = nav.querySelector('[aria-current="page"]');
    const more = () => nav.classList.toggle("has-more", nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 2);
    requestAnimationFrame(() => {
      if (cur && cur.offsetLeft + cur.offsetWidth > nav.clientWidth) nav.scrollLeft = cur.offsetLeft - 8;
      more();
    });
    nav.addEventListener("scroll", more, { passive: true });
  }

  function renderFooter() {
    const host = document.getElementById("siteFooter");
    if (!host) return;
    host.className = "site-footer";
    host.innerHTML = "";
    const links = el("nav", { class: "footer-links", "aria-label": t("menu") });
    for (const [, href, label] of menuItems()) links.append(el("a", { href }, t(label)));
    links.append(el("a", { href: REPO_URL, target: "_blank", rel: "noopener" }, t("footerSource")));
    host.append(el("div", { class: "site-footer-inner" },
      el("span", { class: "footer-brand" }, logo(22, "footer-logo"), t("appName")),
      links));
  }

  function applyStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((e) => { e.textContent = t(e.dataset.i18n); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((e) => { e.placeholder = t(e.dataset.i18nPlaceholder); });
    document.querySelectorAll("[data-i18n-html]").forEach((e) => { e.innerHTML = t(e.dataset.i18nHtml); });
    renderHeader();
    renderFooter();
  }

  function setLang(l) {
    lang = l;
    storageSet("qb-lang", l);
    applyStatic();
    listeners.forEach((fn) => fn(l));
  }

  globalThis.UI = {
    get lang() { return lang; },
    t,
    applyStatic,
    setLang,
    onLang: (fn) => listeners.push(fn),
    getTheme,
    setTheme,
    el,
    params,
    storageGet,
    storageSet,
    REPO_URL,
  };
  // Tebeşir pürüzü: başlıklar koyu modda (kara tahta) bu SVG süzgeciyle hafifçe "tozlu" çizilir.
  // CSS: filter: var(--chalkf) → koyu modda url(#chalk), açık modda ve yazdırmada none.
  if (typeof document !== "undefined" && document.body && !document.getElementById("chalk")) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("width", "0"); svg.setAttribute("height", "0"); svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    svg.innerHTML = '<filter id="chalk" x="-2%" y="-10%" width="104%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" result="t"/>'
      + '<feDisplacementMap in="SourceGraphic" in2="t" scale="2.2"/></filter>';
    document.body.prepend(svg);
  }
  applyStatic();
})();
