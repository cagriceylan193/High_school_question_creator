// Tüm sayfaların ortak arayüz yardımcıları: dil, üst menü, alt bilgi.
(function () {
  "use strict";
  const CONFIG = globalThis.QB_CONFIG;
  const I18N = globalThis.QB_I18N;

  function storageGet(k) {
    try { return localStorage.getItem(k); } catch { return null; }
  }
  function storageSet(k, v) {
    try { localStorage.setItem(k, v); } catch { /* yok say */ }
  }
  function storageRemove(k) {
    try { localStorage.removeItem(k); } catch { /* yok say */ }
  }

  const params = new URLSearchParams(location.search);
  let lang = params.get("dil") || storageGet("qb-lang") || CONFIG.defaultLanguage;
  if (!QB.LANGS.includes(lang)) lang = QB.LANGS[0];

  const listeners = [];

  function t(key, vars) {
    let s = (I18N[lang] && I18N[lang][key]) ?? I18N.tr[key] ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }

  function subjectName(key) {
    return (I18N[lang].subjects && I18N[lang].subjects[key]) || key;
  }
  function topicName(key) {
    return (I18N[lang].topics && I18N[lang].topics[key]) || subjectName(key);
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
    // Tema değişikliğini dinleyen tuval çizimleri renkleri yeniden okusun ("qb-theme" olayı)
    try { window.dispatchEvent(new CustomEvent("qb-theme", { detail: mode })); } catch { /* eski tarayıcı */ }
  }
  function setTheme(mode) {
    storageSet("qb-theme", mode);
    applyTheme(mode);
  }
  applyTheme(getTheme());

  // --- Okunabilirlik (G2): yazı tipi (el yazısı / düz) ve boyut (normal / büyük) ---------------------
  // Tema gibi <html data-font="plain" data-size="lg"> ile; sayfa başındaki satır içi betik de uygular.
  // Varsayılan düz yazı tipi (sistem yazısı); "hand" isteğe bağlı el yazısı; normal boy. Şekiller (SVG) ve PDF etkilenmez.
  const TEXT_OPTS = { font: ["plain", "hand"], size: ["md", "lg"] };
  function getTextOpt(k) {
    const v = storageGet("qb-" + k);
    return TEXT_OPTS[k].includes(v) ? v : TEXT_OPTS[k][0];
  }
  function applyTextOpts() {
    const root = document.documentElement;
    // Seçilmişse <html data-font="plain|hand">; seçilmemişse öznitelik yok (düz)
    const f = storageGet("qb-font");
    if (TEXT_OPTS.font.includes(f)) root.dataset.font = f; else delete root.dataset.font;
    if (getTextOpt("size") === "lg") root.dataset.size = "lg"; else delete root.dataset.size;
  }
  applyTextOpts();
  // --- Görünüm düğmesi: tema + yazı tipi + boyut + dil tek açılır kutuda ----------------------------
  let viewWrap = null, menuWrap = null; // açık başlıktaki kutular (dışarı tıklayınca / Esc ile kapanır)
  let reopenView = false;                // dil değişince başlık yeniden çizilir; kutu açık kalsın
  const VIEW_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>';
  const MENU_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  // Açılır kutu kurar: düğme (aria-expanded/aria-controls), Esc, odak dışarı çıkınca kapanma
  function popover(btn, panel, onOpen, byClass) {
    const wrap = el("div", { class: "pop-wrap" });
    const isOpen = () => (byClass ? panel.classList.contains("is-open") : !panel.hidden);
    if (!byClass) panel.hidden = true;
    const setOpen = (open, refocus) => {
      if (open) for (const o of [viewWrap, menuWrap]) if (o && o !== wrap) o.close();
      if (byClass) panel.classList.toggle("is-open", open); else panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      if (open) onOpen && onOpen(); else if (refocus) btn.focus();
    };
    btn.addEventListener("click", () => setOpen(!isOpen()));
    wrap.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) { e.preventDefault(); e.stopPropagation(); setOpen(false, true); } });
    wrap.addEventListener("focusout", (e) => { if (isOpen() && e.relatedTarget && !wrap.contains(e.relatedTarget)) setOpen(false); });
    wrap.close = () => { if (isOpen()) setOpen(false); };
    wrap.open = () => setOpen(true);
    wrap.append(btn, panel);
    return wrap;
  }
  function viewButton() {
    const label = t("viewLabel");
    const btn = el("button", { type: "button", class: "theme-toggle view-toggle", id: "viewToggle", "aria-expanded": "false", "aria-controls": "viewPanel", "aria-label": label, title: label });
    btn.innerHTML = VIEW_ICON;
    btn.append(el("span", { class: "view-label" }, label));
    const panel = el("div", { class: "view-panel", id: "viewPanel", role: "group", "aria-label": label });
    const group = (name, legend, opts, current, apply, langAttr) => {
      const fs = el("fieldset", { class: "view-set" }, el("legend", {}, t(legend)));
      for (const [v, text, extra] of opts) {
        const id = `view-${name}-${v}`;
        const r = el("input", { type: "radio", name: "view-" + name, id, value: v });
        r.checked = current === v;
        r.addEventListener("change", () => apply(v));
        // Zaten seçili (varsayılan) seçeneğe basmak da seçimi kaydeder; change o zaman gelmez
        r.addEventListener("click", () => { if (r.checked) apply(v); });
        const lab = el("label", { class: `chip view-${name}-${v}`, for: id }, r, text);
        if (langAttr) lab.lang = v;
        fs.append(lab);
      }
      return fs;
    };
    panel.append(
      group("theme", "themeLabel", THEMES.map((m) => [m, t(THEME_KEY[m])]), getTheme(), setTheme),
      group("font", "textFont", [["plain", t("textPlain")], ["hand", t("textHand")]], getTextOpt("font"), (v) => { storageSet("qb-font", v); applyTextOpts(); }),
      group("size", "textSize", [["md", t("textNormal")], ["lg", t("textLarge")]], getTextOpt("size"), (v) => { storageSet("qb-size", v); applyTextOpts(); }),
      group("lang", "langLabel", QB.LANGS.map((l) => [l, I18N[l] ? I18N[l].langName : l]), lang, (v) => { reopenView = true; setLang(v); }, true));
    const wrap = popover(btn, panel, () => { const c = panel.querySelector("input:checked"); if (c) c.focus(); });
    wrap.classList.add("view-opt");
    viewWrap = wrap;
    return wrap;
  }
  function menuButton(nav) {
    const label = t("menu");
    const btn = el("button", { type: "button", class: "theme-toggle menu-toggle", id: "menuToggle", "aria-expanded": "false", "aria-controls": "siteNav", "aria-label": label, title: label });
    btn.innerHTML = MENU_ICON;
    const wrap = popover(btn, nav, null, true);
    // Geniş ekranda menü hep açıktır (CSS); dar ekranda düğmeyle açılır
    wrap.classList.add("menu-opt");
    menuWrap = wrap;
    return wrap;
  }
  if (typeof document !== "undefined") document.addEventListener("pointerdown", (e) => { for (const w of [viewWrap, menuWrap]) if (w && !w.contains(e.target)) w.close(); });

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
  const NAV = [
    ["home", "index.html", "navHome"],
    ["questions", "sorular.html", "navQuestions"],
    ["finder", "ogretmen-bul.html", "navFinder"],
    ["tutor", "ders.html", "navTutor"],
    ["faq", "sss.html", "navFaq"],
    ["teacher", "ogretmen.html", "navTeacher"],
    ["account", "hesap.html", "navAccount"],
  ];

  // Birden çok ders açıksa (config.js → activeSubjects) "Sorular" yerine her ders için ayrı sekme
  // (Fizik, Matematik): soru sayfası o dersle açılır (?ders=…).
  const SUBJECT_TABS = { fizik: "navPhysics", matematik: "navMath" };
  let navSubject = "";
  // "Öğretmen bul" yalnız açıkça açılmış VE veri sorumlusu bilgileri yazılmışsa görünür
  function finderOpen() {
    const C = globalThis.QB_CONFIG || {};
    return !!(C.teacherFinder && C.teacherFinder.live && String(C.privacyOwner || "").trim()
      && (finderForm() ? String(C.privacyContact || "").trim() : finderPhone()));
  }
  // Veli formu (veri toplar) yalnız mode: "form" iken; aksi hâlde sayfada yalnız WhatsApp düğmesi vardır
  const finderForm = () => ((globalThis.QB_CONFIG || {}).teacherFinder || {}).mode === "form";
  // WhatsApp numarası: ülke koduyla, yalnız rakam ("905xxxxxxxxx"); boş, geçersiz ya da örnek numaraysa ""
  const SAMPLE_PHONE = "905000000000";
  function finderPhone() {
    const d = String(((globalThis.QB_CONFIG || {}).teacherFinder || {}).whatsapp || "").replace(/[^0-9]/g, "");
    return d !== SAMPLE_PHONE && /^[1-9][0-9]{9,14}$/.test(d) && !/^90(?![0-9]{10}$)/.test(d) ? d : "";
  }
  // Henüz açılmamış bölümler menüde gösterilmez (config.js → teacherFinder, tutoring).
  function menuItems() {
    const tut = (globalThis.QB_CONFIG && QB_CONFIG.tutoring) || {};
    const subs = ((globalThis.QB_CONFIG && QB_CONFIG.activeSubjects) || []).filter((s) => SUBJECT_TABS[s]);
    const out = [];
    for (const item of NAV) {
      if (item[0] === "finder" && !finderOpen()) continue;
      if (item[0] === "tutor" && !(tut.live || tut.showInMenu)) continue;
      if (item[0] === "questions" && subs.length > 1) {
        subs.forEach((s) => out.push(["questions:" + s, "sorular.html?ders=" + s, SUBJECT_TABS[s]]));
        continue;
      }
      out.push(item);
    }
    return out;
  }

  function renderHeader() {
    const host = document.getElementById("siteHeader");
    if (!host) return;
    const page = host.dataset.page;
    host.className = "site-header";
    host.innerHTML = "";

    const brand = el("a", { class: "brand", href: "index.html" },
      logo(32, "brand-logo"),
      el("span", { class: "brand-name" }, t("appName")),
      el("span", { class: "beta-tag", title: t("betaTitle") }, t("beta")));

    const nav = el("nav", { class: "nav", "aria-label": t("menu") });
    const me = globalThis.QBA && globalThis.QBA.current();
    // Soru sayfasında seçili dersin sekmesi işaretli (sayfadaki ders seçimi değişince güncellenir)
    const sub = page === "questions" && globalThis.QB && QB.SUBJECTS ? navSubject || initialSubject("qb-ders") : "";
    for (const [key, href, label] of menuItems()) {
      const current = key === page || (sub && key === "questions:" + sub);
      const a = el("a", { href, "aria-current": current ? "page" : false, "aria-label": t(label) }, el("span", { class: "nav-label" }, t(label)));
      if (key === "account") {
        a.classList.add("nav-account");
        if (me) a.prepend(el("span", { class: "avatar", "aria-hidden": "true" }, me.name.trim().charAt(0).toLocaleUpperCase("tr-TR")));
      }
      nav.append(a);
    }

    nav.id = "siteNav";
    const menu = menuButton(nav);
    const view = viewButton();
    host.append(el("div", { class: "site-header-inner" }, brand, menu, view));
    if (reopenView) { reopenView = false; view.open(); const c = view.querySelector(".view-set:last-child input:checked"); if (c) c.focus(); }
    // Yapışkan başlığın yüksekliği (--hdr-h): altında yapışan şeritler ve kaydırma payı için
    const setH = () => document.documentElement.style.setProperty("--hdr-h", host.offsetHeight + "px");
    setH();
    if (!host.dataset.ro && typeof ResizeObserver === "function") { host.dataset.ro = "1"; new ResizeObserver(setH).observe(host); }
  }

  function renderFooter() {
    const host = document.getElementById("siteFooter");
    if (!host) return;
    host.className = "site-footer";
    host.innerHTML = "";
    const links = el("nav", { class: "footer-links", "aria-label": t("menu") });
    for (const [, href, label] of menuItems()) links.append(el("a", { href }, t(label)));
    links.append(el("a", { href: "gizlilik.html" }, t("privacyLink")));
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

  // Konu seçim kutuları (öğrenci ve öğretmen sayfası)
  function topicKeys(pool) {
    const order = Object.keys(I18N.tr.topics || {});
    const keys = [...new Set((pool || QB.active()).map(QB.topicOf).filter(Boolean))];
    return keys.sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99));
  }

  // pool: seçilen sınıfın şablonları (yoksa hepsi). Daha önce kaldırılmış işaretler korunur,
  // yeni çıkan seçenekler işaretli gelir.
  const offSet = (box) => new Set([...box.querySelectorAll("input:not(:checked)")].map((i) => i.value));
  function renderTopicChips(box, wanted, pool) {
    const off = offSet(box);
    const first = !box.children.length;
    box.innerHTML = "";
    for (const k of topicKeys(pool)) {
      const id = "konu-" + k;
      const input = el("input", { type: "checkbox", id, value: k });
      input.checked = first ? (!wanted || wanted.includes(k)) : !off.has(k);
      box.append(el("label", { class: "chip", for: id }, input, topicName(k)));
    }
    // Bağlantıdaki konu bu sınıfta yoksa hiçbir konu işaretsiz kalmasın (hepsi seçili gelsin)
    if (!box.querySelector("input:checked")) box.querySelectorAll("input").forEach((i) => { i.checked = true; });
  }

  function renderLevelChips(box, wanted, pool) {
    const off = offSet(box);
    const first = !box.children.length;
    const have = new Set((pool || QB.active()).map(QB.levelOf));
    box.innerHTML = "";
    for (const lv of [1, 2, 3]) {
      if (!have.has(lv)) continue;
      const id = "zorluk-" + lv;
      const input = el("input", { type: "checkbox", id, value: lv });
      input.checked = first ? (!wanted || wanted.includes(lv)) : !off.has(String(lv));
      box.append(el("label", { class: "chip", for: id }, input, levelName(lv)));
    }
  }

  function pickedLevels(box) {
    const all = box.querySelectorAll("input");
    const picked = [...box.querySelectorAll("input:checked")].map((i) => Number(i.value));
    return picked.length === all.length ? [] : picked;
  }

  function levelName(lv) {
    return (I18N[lang].levels && I18N[lang].levels[lv]) || String(lv);
  }

  // Soru başlığındaki etiket: "Hareket · Zor"
  function questionTag(tpl) {
    const lv = QB.levelOf(tpl);
    const tag = el("span", { class: "q-subject" }, topicName(QB.topicOf(tpl)),
      el("span", { class: "lvl lvl-" + lv }, levelName(lv)));
    if (tpl.parts) tag.append(el("span", { class: "lvl open-tag" }, t("openTag")));
    return tag;
  }

  function skillLine(tpl) {
    if (!tpl.skills || !tpl.skills.length) return null;
    const names = tpl.skills.map((k) => (I18N[lang].skills && I18N[lang].skills[k]) || k);
    return el("p", { class: "skills small muted" }, t("skillsLabel") + ": " + names.join(" · "));
  }

  // Açık uçlu (bölümlü) soru: a), b), c) bölümleri, cevap alanları ve rubrik
  // st = { resp: { p: [...], s: { "2": [true, false] } }, checked, locked, selfEdit, name, onPart, onRubric }
  // Açık uçlu soru: MEB "Yazılıya Hazırlanıyorum" biçimi (1.1., 1.2. … maddeler, cevap kutuları,
  // kontrolden sonra çözüm ve TAM / KISMİ / SIFIR PUAN ölçütleri)
  function yaziliParts(inst, qi, lang, st) {
    const resp = st.resp && typeof st.resp === "object" ? st.resp : { p: [], s: {} };
    const given = resp.p || [];
    const scores = st.checked ? QB.partScores(inst, resp) : null;
    const qNo = st.qNo || qi + 1;
    const scale = st.scaled && st.scaled.length === inst.tpl.parts.length ? st.scaled : null;
    const fmt = (v) => QB.formatNum(Math.round(v * 10) / 10, 1, lang);
    const list = el("ol", { class: "parts meb" });
    inst.tpl.parts.forEach((pt, i) => {
      const name = `${st.name || "q" + qi}p${i}`;
      const max = QB.partPoints(inst.tpl, i);
      const shown = scale ? scale[i] : max;
      const k = shown / max; // ham puan → gösterilen puan
      const locked = !!(st.locked || st.checked);
      const li = el("li", { class: "part" });
      li.append(el("div", { class: "part-head" },
        el("span", { class: "part-letter" }, QB.partLabel(qNo, i)),
        el("label", { class: "part-text", for: name, html: QB.partText(inst, i, lang) }),
        el("span", { class: "part-pts" }, t("pts", { n: shown }))));
      const val = given[i];
      if (pt.kind === "number") {
        const input = el("input", { type: "text", id: name, inputmode: "decimal", autocomplete: "off" });
        input.value = val ?? "";
        input.disabled = locked;
        input.addEventListener("input", () => st.onPart && st.onPart(i, input.value));
        const unit = QB.partUnit(inst, i, lang);
        li.append(el("div", { class: "open part-answer answer-box" }, input, unit ? el("span", { class: "unit" }, unit) : null));
      } else if (pt.kind === "select") {
        const sel = el("select", { id: name });
        sel.append(el("option", { value: "" }, t("selectPick")));
        QB.partOptions(inst, i, lang).forEach((o, k2) => sel.append(el("option", { value: k2 }, o.replace(/<[^>]+>/g, ""))));
        sel.value = val === null || val === undefined ? "" : String(val);
        sel.disabled = locked;
        sel.addEventListener("change", () => st.onPart && st.onPart(i, sel.value === "" ? null : Number(sel.value)));
        li.append(el("div", { class: "open part-answer answer-box" }, sel));
      } else {
        const ta = el("textarea", { id: name, rows: 4, maxlength: 1500, placeholder: t("writeHere") });
        ta.value = val ?? "";
        ta.disabled = locked;
        ta.addEventListener("input", () => st.onPart && st.onPart(i, ta.value));
        li.append(el("div", { class: "part-answer answer-box" }, ta));
      }

      if (st.checked) {
        const got = scores[i];
        const cls = got >= max ? "ok" : got > 0 ? "mid" : "bad";
        const box = el("div", { class: "rubric meb-key" });
        if (pt.kind !== "text" && got < max) box.append(el("p", { class: "meb-wrong" }, t("correctIs", { a: QB.partAnswer(inst, i, lang) })));
        const why = pt.kind === "number" && got < max ? QB.partWhy(inst, i, resp) : "";
        if (why) box.append(el("p", { class: "meb-why small" }, t(why)));
        const sol = QB.partSolution(inst, i, lang);
        if (sol) box.append(el("div", { class: "model" }, el("b", {}, (pt.kind === "text" ? t("modelAnswer") : t("mebSolution")) + ": "), el("span", { html: sol })));
        // TAM PUAN
        const fullTxt = pt.kind === "number" ? t("mebFullNum") : pt.kind === "select" ? t("mebFullSel") : t("mebFullText");
        box.append(el("p", { class: "meb-crit" }, el("b", {}, t("mebFull", { n: shown })), " ", fullTxt));
        // KISMİ PUAN (açıklamada her zaman, sayısalda sonuç yanlışsa işaretlenebilir)
        const crit = QB.partRubric(inst, i, lang);
        const ticks = (resp.s && resp.s[String(i)]) || [];
        box.append(el("p", { class: "meb-crit" }, el("b", {}, t("mebPartial")), crit.length ? "" : " " + t("mebNoPartial")));
        if (crit.length) {
          const canTick = st.selfEdit && (pt.kind === "text" || got < max);
          if (pt.kind === "number" && got < max && st.selfEdit) box.append(el("p", { class: "small muted" }, t("mebPartialSelf")));
          else if (pt.kind === "text") box.append(el("p", { class: "small muted" }, st.selfEdit ? t("rubricSelf") : t("rubricTitle")));
          const ul = el("ul", { class: "rubric-list" });
          crit.forEach((r, j) => {
            const cid = `${name}r${j}`;
            const cb = el("input", { type: "checkbox", id: cid });
            cb.checked = pt.kind === "number" && got >= max ? true : !!ticks[j];
            cb.disabled = !canTick;
            cb.addEventListener("change", () => st.onRubric && st.onRubric(i, j, cb.checked));
            ul.append(el("li", {},
              el("label", { for: cid, class: "check-inline" }, cb, el("span", { html: r.text })),
              el("span", { class: "part-pts" }, t("pts", { n: scale ? fmt(r.points * k) : r.points }))));
          });
          box.append(ul);
        }
        // SIFIR PUAN
        box.append(el("p", { class: "meb-crit" }, el("b", {}, t("mebZero")), " ", t("mebZeroText")));
        box.append(el("div", { class: "feedback" }, el("span", { class: "pill " + cls }, `${scale ? fmt(got * k) : got} / ${shown}`)));
        li.append(box);
      }
      list.append(li);
    });
    return list;
  }

  // Öğrenme çıktısı ve beceriler satırı (MEB tablosu için)
  function outcomeLine(tpl, lang) {
    const o = QB.outcomeOf(tpl, lang);
    if (!o) return null;
    return el("p", { class: "outcome-line small muted" }, el("b", {}, t("mebOutcome") + ": "), o.text, " · ", el("b", {}, t("mebSkills") + ": "), o.skills.join(", "));
  }

  function renderFormatChips(box, wanted, pool) {
    const off = offSet(box);
    const first = !box.children.length;
    const have = new Set((pool || QB.active()).map(QB.formatOf));
    box.innerHTML = "";
    for (const f of ["test", "acik"]) {
      if (!have.has(f)) continue;
      const id = "bicim-" + f;
      const input = el("input", { type: "checkbox", id, value: f });
      input.checked = first ? (!wanted || wanted.includes(f)) : !off.has(f);
      box.append(el("label", { class: "chip", for: id }, input, (I18N[lang].formats || {})[f] || f));
    }
    if (box.parentElement) box.parentElement.hidden = have.size < 2;
  }
  function pickedFormats(box) {
    const all = box.querySelectorAll("input");
    const picked = [...box.querySelectorAll("input:checked")].map((i) => i.value);
    return picked.length === all.length ? [] : picked;
  }

  // Sınıf / sınav seçimi (tek seçim): 9, 10, 11, TYT, AYT — yalnız sorusu olanlar gösterilir
  function renderGradeChips(box, wanted, onChange) {
    const cur = (box.querySelector("input:checked") || {}).value || wanted || "";
    box.innerHTML = "";
    for (const g of QB.GROUPS) {
      if (!qbGrupVar(g)) continue;
      const id = "sinif-" + g;
      const input = el("input", { type: "radio", name: box.id + "-g", id, value: g });
      input.checked = cur === g;
      input.addEventListener("change", () => onChange && onChange(g));
      box.append(el("label", { class: "chip grade-chip", for: id }, input, gradeName(g)));
    }
  }
  // Ders seçimi (Fizik / Matematik; tek seçim). Yalnız birden çok ders açıksa görünür.
  // Matematik konu anahtarları "mat-" ile başlar: konudan ders bulunur (sınıfı inmemiş kalıplar için de).
  function subjectOfTopic(k) {
    return /^mat-/.test(String(k || "")) ? "matematik" : "fizik";
  }
  // Sayfa açılışında ders: bağlantıdaki ?ders=…; öğretmen bağlantısında (?kod=…) ders yoksa fizik
  // (eski bağlantılar ve anahtarlar birebir aynı kalır); yoksa konudan, yoksa bu tarayıcıda son seçilen.
  function initialSubject(storeKey) {
    const S = QB.SUBJECTS;
    const u = params.get("ders");
    if (S.includes(u)) return u;
    const konu = params.get("konu");
    if (konu) return subjectOfTopic(konu.split(",")[0]);
    if (params.get("kod")) return S[0];
    const sv = storageGet(storeKey || "qb-ders");
    return S.includes(sv) ? sv : S[0];
  }
  function renderSubjectChips(box, onChange) {
    const wrap = box.closest(".subject-field") || box;
    box.innerHTML = "";
    wrap.hidden = QB.SUBJECTS.length < 2;
    for (const s of QB.SUBJECTS) {
      const id = box.id + "-" + s;
      const input = el("input", { type: "radio", name: box.id + "-s", id, value: s });
      input.checked = QB.subject() === s;
      input.addEventListener("change", () => {
        QB.setSubject(s);
        // Üst menüdeki ders sekmesi ve bağlantıdaki ?ders=… seçimle birlikte değişir (yenileyince aynı ders)
        navSubject = s;
        if (params.has("ders") && typeof history !== "undefined" && history.replaceState) {
          params.set("ders", s);
          try { history.replaceState(history.state, "", location.pathname + "?" + params.toString() + location.hash); } catch { /* yok say */ }
        }
        renderHeader();
        if (onChange) onChange(s);
      });
      box.append(el("label", { class: "chip grade-chip", for: id }, input, subjectName(s)));
    }
  }
  function pickedGrade(box) {
    const i = box.querySelector("input:checked");
    return i ? i.value : "";
  }
  function gradeName(g) {
    return ((I18N[lang].grades || {})[g]) || g;
  }

  function pickedTopics(box) {
    const all = box.querySelectorAll("input");
    const picked = [...box.querySelectorAll("input:checked")].map((i) => i.value);
    return picked.length === all.length ? [] : picked;
  }

  // Şıkları çizer. opts: { name, picked, locked, checked, onPick, showRight }
  function choiceList(inst, lang, opts = {}) {
    const box = el("div", { class: "choices", role: opts.name ? "radiogroup" : null, "aria-label": opts.name && opts.label ? opts.label : null });
    const head = QB.choiceHeader(inst, lang);
    if (head) box.append(el("div", { class: "choice-head", "aria-hidden": "true" }, el("span", { class: "letter" }, ""), el("span", { html: head })));
    inst.choices.forEach((c, ci) => {
      const content = [el("span", { class: "letter" }, QB.LETTERS[ci] + ")"), el("span", { class: "choice-body", html: QB.choiceHtml(inst, ci, lang) })];
      if (!opts.name) { box.append(el("div", { class: "choice" }, ...content)); return; }
      const id = `${opts.name}c${ci}`;
      const input = el("input", { type: "radio", name: opts.name, id, value: ci });
      input.checked = opts.picked === ci;
      input.disabled = !!opts.locked;
      input.addEventListener("change", () => opts.onPick && opts.onPick(ci));
      let cls = "choice";
      if (opts.checked && c.correct && opts.showRight) cls += " is-right";
      if (opts.checked && opts.picked === ci && !c.correct) cls += " is-picked-wrong";
      box.append(el("label", { class: cls, for: id }, input, ...content));
    });
    return box;
  }

  // Tek bir soru kartı (soru sayfası ve hesap geçmişi ortak kullanır)
  // st = { resp, checked, locked, name, onPick, onInput, pad }
  function questionCard(inst, qi, lang, st = {}) {
    const li = el("li", { class: "q" });
    const body = el("div", { class: "q-body" });
    body.append(questionTag(inst.tpl));
    li.append(el("div", { class: "q-top" }, el("span", { class: "q-num", "aria-hidden": "true" }), body));
    if (inst.error) {
      body.append(el("p", { class: "error" }, t("questionError", { e: inst.error })));
      return li;
    }
    try { body.append(el("div", { class: "q-text", html: QB.render(inst, lang) })); }
    catch (err) { body.append(el("p", { class: "error" }, t("questionError", { e: err.message }))); }

    const CONFIG = globalThis.QB_CONFIG;
    const resp = st.resp;
    // Çalışma kutusu (pad.js; yalnız soru sayfasında st.pad anahtarı verilir): cevap alanının yanında,
    // dar ekranda altında
    const pad = st.pad && globalThis.QBPAD ? QBPAD.create(st.pad) : null;
    // (açık uçlu yazılıda bölümler uzun: kutu her ekranda bölümlerin altında)
    const withPad = (node) => (pad ? el("div", { class: inst.type === "yazili" ? "q-work q-work-stack" : "q-work" }, node, pad) : node);
    if (inst.type === "yazili") {
      const sk = outcomeLine(inst.tpl, lang) || skillLine(inst.tpl);
      if (sk) body.append(sk);
      li.append(withPad(yaziliParts(inst, qi, lang, st)));
      const ai = assistantPanel(inst, lang, st);
      if (st.checked) {
        const got = QB.pointsOf(inst, resp), max = QB.maxPoints(inst);
        li.classList.add(got >= max ? "is-ok" : got > 0 ? "is-mid" : "is-bad");
        let p = got, m = max;
        if (st.scaled) {
          const sc = QB.partScores(inst, resp);
          p = Math.round(sc.reduce((a, v, i) => a + (v / QB.partPoints(inst.tpl, i)) * st.scaled[i], 0) * 10) / 10;
          m = st.scaled.reduce((a, v) => a + v, 0);
        }
        li.append(el("div", { class: "feedback total" },
          el("span", { class: "pill " + (got >= max ? "ok" : got > 0 ? "mid" : "bad") }, t("qPoints", { p: QB.formatNum(p, 1, lang), m }))));
      }
      if (ai) li.append(ai);
      return li;
    }
    const ok = st.checked && QB.isCorrect(inst, resp);
    const blank = resp === null || resp === undefined || resp === "";
    if (inst.choices) {
      li.append(withPad(choiceList(inst, lang, {
        name: st.name || "q" + qi, label: t("choicesLabel", { n: st.qNo || qi + 1 }), picked: resp, locked: st.locked || st.checked, checked: st.checked,
        showRight: ok || CONFIG.showCorrectAfterCheck, onPick: st.onPick,
      })));
    } else {
      const id = (st.name || "q" + qi) + "in";
      const input = el("input", { type: "text", id, inputmode: "decimal", autocomplete: "off", "aria-label": t("answerLabel") });
      input.value = resp ?? "";
      input.disabled = !!(st.locked || st.checked);
      if (st.onInput) input.addEventListener("input", () => st.onInput(input.value));
      const unit = QB.unitFor(inst, lang);
      li.append(withPad(el("div", { class: "open" }, el("label", { for: id, class: "small muted" }, t("answerLabel") + ":"), input, unit ? el("span", { class: "unit" }, unit) : null)));
    }
    if (st.checked) {
      li.classList.add(ok ? "is-ok" : "is-bad");
      const fb = el("div", { class: "feedback" },
        el("span", { class: "pill " + (ok ? "ok" : blank ? "blank" : "bad") }, t(ok ? "correct" : blank ? "blank" : "wrong")));
      if (!ok && CONFIG.showCorrectAfterCheck && !inst.choices) fb.append(el("span", {}, t("correctIs", { a: QB.answerString(inst, lang) })));
      li.append(fb);
      if (CONFIG.showCorrectAfterCheck !== false) {
        const sol = solutionBox(inst, lang, !ok);
        if (sol) li.append(sol);
      }
    }
    const ai = assistantPanel(inst, lang, st);
    if (ai) li.append(ai);
    return li;
  }

  // Doğru cevap (HTML): şıklı sorularda "C) …" biçiminde, alt simgeler korunur
  function answerHtml(inst, lang) {
    if (!inst.choices) return QB.esc(QB.answerString(inst, lang));
    const i = inst.choices.findIndex((c) => c.correct);
    const body = inst.type === "changes" ? QB.esc(QB.choiceText(inst, i, lang)) : QB.choiceHtml(inst, i, lang);
    return `${QB.LETTERS[i]}) ${body}`;
  }

  // Adım adım çözüm (açılır kutu). open = true → açık gelir (yanlış/boş cevaplarda)
  function solutionBox(inst, lang, open) {
    if (!inst || inst.error || inst.type === "yazili") return null;
    let steps;
    try { steps = QB.solutionSteps(inst, lang); } catch { return null; }
    if (!steps.length) return null;
    const box = el("details", { class: "solution" });
    box.open = !!open;
    const ol = el("ol", { class: "sol-steps" });
    steps.forEach((s) => ol.append(el("li", { html: s })));
    box.append(
      el("summary", {}, t("solTitle")),
      ol,
      el("p", { class: "sol-answer" }, el("b", {}, t("solAnswer") + ": "), el("span", { html: answerHtml(inst, lang) })),
    );
    return box;
  }

  // Yapay zekâ asistanı paneli (yalnızca soru sayfasında ve sunucu ayarlıysa)
  function assistantPanel(inst, lang, st) {
    if (!st.assist || inst.error || !globalThis.QBAI || !QBAI.enabled()) return null;
    return QBAI.panel(inst, lang, { resp: st.resp, getResp: st.getResp, checked: st.checked });
  }

  // Hareket azaltma tercihi açıksa yumuşak kaydırma yok
  function scrollBehavior() {
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"; } catch { return "auto"; }
  }

  // Onay penceresi (<dialog>): Promise<boolean>. Esc ve "Vazgeç" = false. Klavye odağı pencerede
  // kalır (showModal); kapanınca odak önceki öğeye döner. focus: "ok" | "cancel" (varsayılan: cancel)
  function confirmDialog({ text, ok, cancel, focus }) {
    return new Promise((resolve) => {
      const prev = document.activeElement;
      const id = "qbDlg" + Date.now().toString(36);
      const okB = el("button", { type: "button", class: "primary", "data-act": "ok" }, ok);
      const noB = el("button", { type: "button", "data-act": "cancel" }, cancel);
      const d = el("dialog", { class: "qb-dialog", "aria-labelledby": id },
        el("div", { class: "qb-dialog-body" }, el("p", { id }, text), el("div", { class: "actions" }, okB, noB)));
      if (typeof d.showModal !== "function") { resolve(window.confirm(text)); return; }
      let done = false;
      const finish = (v) => {
        if (done) return;
        done = true;
        if (d.open) d.close();
        d.remove();
        if (prev && prev.isConnected && typeof prev.focus === "function") prev.focus({ preventScroll: true });
        resolve(v);
      };
      okB.addEventListener("click", () => finish(true));
      noB.addEventListener("click", () => finish(false));
      d.addEventListener("cancel", (e) => { e.preventDefault(); finish(false); });
      document.body.append(d);
      d.showModal();
      (focus === "ok" ? okB : noB).focus();
    });
  }

  function formatDate(iso, withTime) {
    const loc = { tr: "tr-TR", en: "en-GB", de: "de-DE" }[lang] || lang;
    try {
      return new Intl.DateTimeFormat(loc, withTime ? { dateStyle: "medium", timeStyle: "short" } : { dateStyle: "long" }).format(new Date(iso));
    } catch { return String(iso).slice(0, 10); }
  }

  globalThis.UI = {
    choiceList,
    questionCard,
    solutionBox,
    answerHtml,
    formatDate,
    get lang() { return lang; },
    t,
    subjectName,
    topicName,
    topicKeys,
    renderTopicChips,
    pickedTopics,
    renderGradeChips,
    renderSubjectChips,
    subjectOfTopic,
    initialSubject,
    pickedGrade,
    gradeName,
    renderLevelChips,
    pickedLevels,
    renderFormatChips,
    pickedFormats,
    yaziliParts,
    outcomeLine,
    levelName,
    questionTag,
    applyStatic,
    setLang,
    onLang: (fn) => listeners.push(fn),
    getTheme,
    setTheme,
    el,
    params,
    storageGet,
    storageSet,
    storageRemove,
    confirm: confirmDialog,
    scrollBehavior,
    finderOpen,
    finderForm,
    finderPhone,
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

  // Sekme listeleri (role="tablist"): yalnız seçili sekme sekme sırasında; ←/→, Home/End ile geçiş ve
  // otomatik etkinleştirme (WAI-ARIA sekme deseni). Sayfa kodu sekmeyi click ile değiştirir; tabindex
  // aria-selected'a göre eşitlenir.
  function initTabs(list) {
    const tabs = () => [...list.querySelectorAll('[role="tab"]')];
    const sync = () => tabs().forEach((b) => (b.tabIndex = b.getAttribute("aria-selected") === "true" ? 0 : -1));
    // Seçim sayfa kodunca (click ya da programla) değişir; aria-selected izlenir
    if (typeof MutationObserver === "function") new MutationObserver(sync).observe(list, { subtree: true, attributes: true, attributeFilter: ["aria-selected"] });
    list.addEventListener("click", sync);
    list.addEventListener("keydown", (e) => {
      const all = tabs(), i = all.indexOf(document.activeElement);
      if (i < 0) return;
      const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: all.length - 1 }[e.key];
      if (j === undefined) return;
      e.preventDefault();
      const to = all[(j + all.length) % all.length];
      to.focus();
      to.click();
    });
    sync();
  }
  if (typeof document !== "undefined") document.querySelectorAll('[role="tablist"]').forEach(initTabs);
})();
