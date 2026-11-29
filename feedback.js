// Beta geri bildirimi: köşedeki "Geri bildirim" düğmesi ve kısa panel (1–5 puan, yorum, takma ad).
// Gönderim Google Formlar'a yapılır (config.js → feedback.formAction ve entry.NNN alan adları).
// formAction boşsa düğme ve "Bu sınav nasıldı?" bağlantısı hiç görünmez.
// Gizlilik: gerçek ad, e-posta veya IP toplanmaz. Bağlam yalnız sayfa, sınıf, konu, dil, tema
// ve sınav sayfasında sınav kodu ile soru numarasıdır (öğrenci adı EKLENMEZ).
(function () {
  "use strict";
  const { t, el } = UI;
  const CFG = (globalThis.QB_CONFIG && QB_CONFIG.feedback) || {};
  const FIELDS = CFG.fields || {};
  const MAX = 500;
  const WAIT_MS = 20000;           // aynı tarayıcıdan arka arkaya gönderim sınırı
  const LAST_KEY = "qb-fb-last";

  function enabled() {
    return typeof CFG.formAction === "string" && /^https:\/\//.test(CFG.formAction.trim())
      && ["puan", "yorum", "baglam"].every((k) => typeof FIELDS[k] === "string" && /^entry\.\d+$/.test(FIELDS[k]));
  }

  // Sayfalar ek bağlam verebilir (sorular sayfası: sınav kodu, soru numarası, sınıf, konular).
  const providers = [];
  function addContext(fn) { if (typeof fn === "function") providers.push(fn); }

  function context(extra) {
    const host = document.getElementById("siteHeader");
    const q = new URLSearchParams(location.search);
    const mode = UI.getTheme ? UI.getTheme() : "system";
    const dark = mode === "dark" || (mode !== "light" && typeof matchMedia === "function" && matchMedia("(prefers-color-scheme: dark)").matches);
    const c = {
      sayfa: (host && host.dataset.page) || location.pathname.split("/").pop() || "index",
      sinif: q.get("sinif") || UI.storageGet("qb-grade") || "",
      konu: q.get("konu") || "",
      dil: UI.lang,
      tema: (dark ? "koyu" : "açık") + (mode === "system" ? " (sistem)" : ""),
    };
    if (c.sayfa === "lab" && location.hash.length > 1) c.deney = decodeURIComponent(location.hash.slice(1));
    for (const fn of providers) { try { Object.assign(c, fn() || {}); } catch { /* yok say */ } }
    Object.assign(c, extra || {});
    return c;
  }
  // "anahtar=değer; …" — boş alanlar atlanır, her değer kısaltılır.
  function contextText(c) {
    return Object.entries(c)
      .filter(([, v]) => v !== "" && v != null)
      .map(([k, v]) => `${k}=${String(Array.isArray(v) ? v.join(",") : v).slice(0, 120)}`)
      .join("; ");
  }

  function buildBody(rating, text, nick, ctxText) {
    const body = new URLSearchParams();
    body.append(FIELDS.puan, String(rating));
    body.append(FIELDS.yorum, text.slice(0, MAX));
    if (FIELDS.ad && /^entry\.\d+$/.test(FIELDS.ad)) body.append(FIELDS.ad, nick.slice(0, 40));
    body.append(FIELDS.baglam, ctxText);
    return body;
  }

  const lastSent = () => Number(UI.storageGet(LAST_KEY)) || 0;

  // --- Panel -----------------------------------------------------------------
  let dlg = null;
  let extraCtx = null;
  function panel() {
    if (dlg) return dlg;
    dlg = el("dialog", { class: "fb-dialog", id: "fbDialog", "aria-labelledby": "fbTitle" });
    const form = el("form", { class: "fb-form", method: "dialog", novalidate: true });
    const stars = el("div", { class: "fb-stars", role: "radiogroup", "aria-labelledby": "fbRateLabel" });
    for (let i = 1; i <= 5; i++) {
      const id = "fbR" + i;
      const inp = el("input", { type: "radio", name: "fbRate", id, value: String(i), class: "sr-only" });
      stars.append(inp, el("label", { for: id, title: t("fbRateN", { n: i }) },
        el("span", { "aria-hidden": "true" }, "★"), el("span", { class: "sr-only" }, t("fbRateN", { n: i }))));
    }
    const ta = el("textarea", { id: "fbText", maxlength: String(MAX), rows: "4" });
    const count = el("span", { class: "fb-count small muted", "aria-live": "polite" }, t("fbChars", { n: 0, m: MAX }));
    ta.addEventListener("input", () => { count.textContent = t("fbChars", { n: ta.value.length, m: MAX }); });
    const nick = el("input", { type: "text", id: "fbNick", maxlength: "40", autocomplete: "off" });
    const ctxLine = el("p", { class: "fb-ctx small muted", id: "fbCtx" });
    const status = el("p", { class: "fb-status small", id: "fbStatus", "aria-live": "polite" });
    const send = el("button", { type: "submit", class: "primary", id: "fbSend" }, t("fbSend"));
    const close = el("button", { type: "button", id: "fbClose" }, t("fbCancel"));
    close.addEventListener("click", () => dlg.close());
    form.append(
      el("h2", { id: "fbTitle" }, t("fbTitle")),
      el("p", { class: "small muted" }, t("fbIntro")),
      el("p", { class: "fb-label", id: "fbRateLabel" }, t("fbRate")), stars,
      el("label", { class: "field" }, el("span", {}, t("fbText")), ta, count),
      el("label", { class: "field" }, el("span", {}, t("fbNick")), nick, el("span", { class: "small muted" }, t("fbNickHint"))),
      ctxLine, status,
      el("div", { class: "actions" }, send, close));
    stars.addEventListener("change", () => { if (status.classList.contains("error")) { status.textContent = ""; status.className = "fb-status small"; } });
    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const r = form.querySelector('input[name="fbRate"]:checked');
      status.className = "fb-status small";
      if (!r) { status.textContent = t("fbNeedRate"); status.classList.add("error"); return; }
      if (Date.now() - lastSent() < WAIT_MS) { status.textContent = t("fbWait"); status.classList.add("warn"); return; }
      const body = buildBody(Number(r.value), ta.value.trim(), nick.value.trim(), contextText(context(extraCtx)));
      send.disabled = true;
      try {
        // no-cors: Google Formlar yanıtı okunamaz (opak); ağ hatası yoksa gönderildi sayılır.
        await fetch(CFG.formAction.trim(), { method: "POST", mode: "no-cors", body });
        UI.storageSet(LAST_KEY, String(Date.now()));
        status.textContent = t("fbThanks");
        status.classList.add("ok");
        form.reset();
        count.textContent = t("fbChars", { n: 0, m: MAX });
        setTimeout(() => { if (dlg.open) dlg.close(); }, 1800);
      } catch {
        status.textContent = t("fbError");
        status.classList.add("error");
      } finally {
        send.disabled = false;
      }
    });
    dlg.addEventListener("click", (ev) => { if (ev.target === dlg) dlg.close(); });   // dışına tıklayınca kapanır
    dlg.append(form);
    document.body.append(dlg);
    return dlg;
  }

  function open(extra) {
    if (!enabled()) return;
    extraCtx = extra || null;
    const d = panel();
    d.querySelector("#fbCtx").textContent = t("fbContext") + " " + contextText(context(extraCtx));
    d.querySelector("#fbStatus").textContent = "";
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
    const first = d.querySelector('input[name="fbRate"]');
    if (first) first.focus();
  }

  function renderButton() {
    let b = document.getElementById("fbOpen");
    if (!enabled()) { if (b) b.remove(); return; }
    if (!b) {
      b = el("button", { type: "button", id: "fbOpen", class: "fb-open no-print" });
      b.addEventListener("click", () => open());
      const footer = document.getElementById("siteFooter");
      if (footer) footer.before(b); else document.body.append(b);
    }
    b.textContent = t("fbButton");
  }

  // Dil değişince panel metinleri yeniden kurulsun
  UI.onLang(() => { if (dlg) { dlg.remove(); dlg = null; } renderButton(); });
  renderButton();

  globalThis.QBF = { enabled, open, addContext, context, contextText, buildBody };
})();
