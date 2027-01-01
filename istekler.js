// Öğretmen istekleri (yalnız yönetici). Yetkiyi sunucu belirler (firebase/firestore.rules); bu sayfa
// yalnız sonucu gösterir. İstek bilgileri sadece bellekte durur, ekrana metin olarak basılır.
(function () {
  "use strict";
  const t = UI.t, el = UI.el;
  const $ = (id) => document.getElementById(id);
  const PAGE = 300; // "Daha fazla göster" bu kadar artırır
  const TIMEOUT = 15000;
  const STATUS = [["yeni", "rqNew"], ["arandi", "rqCalled"], ["eslesti", "rqMatched"], ["kapandi", "rqClosed"]];
  const MODES = { online: "tfOnline", yuzyuze: "tfInPerson", farketmez: "tfEither" };
  const keep = ((QB_CONFIG.teacherFinder || {}).keepMonths) || 6;
  // Silme uyarısı süre dolmadan bir ay önce çıkar (gizlilik metni: en geç keep ay içinde silinir)
  const warn = Math.max(1, keep - 1);

  let uid = null, email = "";
  let phase = "loading"; // loading | signedOut | denied | error | list
  let items = [], old = [], filter = "all", gen = 0, limit = PAGE, loginErr = null, listErr = "";

  const db = () => firebase.firestore();
  const col = () => db().collection("teacherRequests");
  const now = () => firebase.firestore.FieldValue.serverTimestamp();

  // Çevrim dışıyken Firestore yazmayı sıraya alıp bekletir: kullanıcıya hata gösterilir
  function write(run) {
    if (navigator.onLine === false) return Promise.reject(new Error("offline"));
    let timer;
    return Promise.race([
      run(),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("timeout")), TIMEOUT); }),
    ]).finally(() => clearTimeout(timer));
  }

  function cutoff() {
    const d = new Date();
    d.setMonth(d.getMonth() - warn);
    return d;
  }

  function wipe() {
    gen++;
    items = []; old = []; filter = "all"; limit = PAGE; listErr = "";
    $("reqView").textContent = "";
    document.querySelectorAll("dialog.qb-dialog").forEach((d) => d.remove());
  }

  async function load() {
    const mine = ++gen;
    phase = "loading";
    render();
    try {
      const [snap, oldSnap] = await Promise.all([
        col().orderBy("created", "desc").limit(limit).get({ source: "server" }),
        // Gösterilenlerin dışında kalan eski kayıtlar da bulunsun diye ayrı sorgu
        col().where("created", "<", cutoff()).orderBy("created", "asc").limit(PAGE).get({ source: "server" }),
      ]);
      if (mine !== gen) return; // eski hesaptan ya da eski yenilemeden gelen cevap
      const drafts = new Map(items.filter((x) => x.draft !== undefined).map((x) => [x.id, x.draft]));
      items = snap.docs.map((d) => {
        const data = d.data();
        return { id: d.id, data, status: data.status, draft: drafts.get(d.id), msg: "", seq: 0 };
      });
      old = oldSnap.docs.map((d) => d.id);
      phase = "list";
    } catch (e) {
      if (mine !== gen) return;
      // Geçici hatada kaydedilmemiş notlar bellekte kalsın (tekrar denemede geri gelir)
      if (e && e.code === "permission-denied") { items = []; old = []; }
      phase = e && e.code === "permission-denied" ? "denied" : "error";
    }
    render();
  }

  function onAuth(u) {
    const next = u ? u.uid : null;
    if (next === uid && phase !== "loading") return;
    uid = next;
    email = (u && u.email) || "";
    wipe();
    if (!u) { phase = "signedOut"; render(); return; }
    loginErr = null;
    $("loginForm").reset();
    load();
  }

  async function start() {
    phase = "loading";
    render();
    try {
      await QBC.init();
      firebase.auth().onAuthStateChanged(onAuth);
    } catch {
      phase = "error";
      render();
    }
  }

  // --- İşlemler -------------------------------------------------------------------
  async function setStatus(item, status) {
    const seq = ++item.seq;
    item.status = status;
    item.msg = "";
    render();
    try {
      await write(() => col().doc(item.id).update({ status, updated: now() }));
      item.data.status = status;
    } catch {
      if (seq !== item.seq) return;
      item.status = item.data.status;
      item.msg = "rqSaveFail";
    }
    if (items.includes(item)) render();
  }

  async function saveNote(item) {
    const note = (item.draft !== undefined ? item.draft : item.data.adminNote || "").slice(0, 1000);
    item.msg = "";
    render();
    try {
      await write(() => col().doc(item.id).update({ adminNote: note, updated: now() }));
      item.data.adminNote = note;
      if (item.draft === note) item.draft = undefined;
      item.msg = "rqSaved";
    } catch {
      item.msg = "rqSaveFail";
    }
    if (items.includes(item)) render();
  }

  async function remove(item) {
    const mine = gen;
    const ok = await UI.confirm({ text: t("rqDeleteAsk", { name: String(item.data.name || "") }), ok: t("rqDelete"), cancel: t("rqCancel") });
    if (!ok || mine !== gen) return;
    try {
      await write(() => col().doc(item.id).delete());
      if (mine !== gen) return;
      items = items.filter((x) => x !== item);
      old = old.filter((id) => id !== item.id);
      render();
      focus("f-" + filter);
    } catch {
      item.msg = "rqDeleteFail";
      if (mine === gen) render();
    }
  }

  async function removeOld() {
    const mine = gen, ids = old.slice();
    const ok = await UI.confirm({ text: t("rqOldAsk", { n: ids.length, m: warn }), ok: t("rqOldDelete"), cancel: t("rqCancel") });
    if (!ok || mine !== gen) return;
    try {
      const batch = db().batch();
      ids.forEach((id) => batch.delete(col().doc(id)));
      await write(() => batch.commit());
      if (mine === gen) load();
    } catch {
      if (mine !== gen) return;
      listErr = "rqDeleteFail";
      render();
    }
  }

  // --- Çizim ------------------------------------------------------------------------
  function focus(id) {
    const e = $(id);
    if (e) e.focus({ preventScroll: true });
    return !!e;
  }
  const button = (id, text, onclick, cls) => el("button", { type: "button", id, class: cls, onclick }, text);

  function card(item) {
    const d = item.data;
    const dl = el("dl", {});
    const row = (label, val) => { if (val) dl.append(el("dt", {}, label), el("dd", {}, val)); };
    row(t("subjectsLabel"), (Array.isArray(d.subjects) ? d.subjects : []).map((s) => UI.subjectName(String(s))).join(", "));
    row(t("tfGrade"), d.grade === "mezun" ? t("tfGraduate") : UI.gradeName(String(d.grade || "")));
    row(t("tfMode"), MODES[d.mode] ? t(MODES[d.mode]) : String(d.mode || ""));
    row(t("tfCity"), String(d.city || ""));
    row(t("rqBudget"), d.budget > 0 ? d.budget + " TL" : "");
    row(t("rqNote"), String(d.note || ""));
    row(t("rqName"), String(d.name || ""));
    const phone = String(d.phone || "");
    row(t("tfPhone"), /^\+[0-9]{8,15}$/.test(phone) ? el("a", { href: "tel:" + phone }, phone) : phone);

    const when = d.created && d.created.toDate ? UI.formatDate(d.created.toDate().toISOString(), true) : "—";
    const select = el("select", { id: "st-" + item.id, onchange: (e) => setStatus(item, e.target.value) });
    STATUS.forEach(([v, k]) => select.append(el("option", { value: v }, t(k))));
    select.value = item.status;
    const note = el("textarea", { id: "note-" + item.id, maxlength: 1000, rows: 2, oninput: (e) => { item.draft = e.target.value; } });
    note.value = item.draft !== undefined ? item.draft : String(d.adminNote || "");
    const status = el("p", { class: "small " + (item.msg === "rqSaved" ? "muted" : "error"), role: "status" }, item.msg ? t(item.msg) : "");

    return el("li", { class: "panel" },
      el("h2", {}, when),
      dl,
      el("label", { class: "field" }, el("span", {}, t("rqStatus")), select),
      el("label", { class: "field" }, el("span", {}, t("rqAdminNote")), note),
      el("div", { class: "actions" },
        button("save-" + item.id, t("rqSave"), () => saveNote(item)),
        button("del-" + item.id, t("rqDelete"), () => remove(item), "danger")),
      status);
  }

  function render() {
    const view = $("reqView");
    const active = document.activeElement && view.contains(document.activeElement) ? document.activeElement.id : "";
    const y = window.scrollY;
    const sel = active && /^note-/.test(active) ? [document.activeElement.selectionStart, document.activeElement.selectionEnd] : null;
    document.title = t("rqTitle") + " · " + t("appName");
    $("loginBox").hidden = phase !== "signedOut";
    const err = $("loginErr");
    err.hidden = !loginErr;
    err.textContent = loginErr ? t(loginErr.key, { code: loginErr.code }) : "";
    view.textContent = "";
    if (phase === "signedOut") return;

    if (phase === "loading") { view.append(el("p", { class: "muted", role: "status" }, t("rqLoading"))); return; }

    const out = uid ? button("rqOut", t("rqSignOut"), () => { QBC.signOut().catch(() => {}); }) : null;
    const who = email ? el("p", { class: "small muted" }, email) : null;

    if (phase === "denied") {
      const copy = button("rqCopy", t("rqCopy"), async () => {
        try { await navigator.clipboard.writeText(uid); copy.textContent = t("copied"); } catch { /* kod seçilip elle kopyalanabilir */ }
      });
      view.append(el("section", { class: "panel" },
        el("p", { class: "error", role: "alert" }, t("rqDenied")), who,
        el("p", {}, t("rqUid") + ": ", el("code", { class: "req-uid" }, uid)),
        el("p", { class: "small" }, t("rqDeniedHelp")),
        el("div", { class: "actions" }, copy, button("rqRetry", t("rqRetry"), load, "primary"), out)));
      return;
    }
    if (phase === "error") {
      view.append(el("section", { class: "panel" },
        el("p", { class: "error", role: "alert" }, t("rqError")),
        el("div", { class: "actions" }, button("rqRetry", t("rqRetry"), () => (uid ? load() : start()), "primary"), out)));
      return;
    }

    view.append(el("div", { class: "actions" }, button("rqRefresh", t("rqRefresh"), load), out), who);
    if (listErr) view.append(el("p", { class: "error", role: "alert" }, t(listErr)));
    if (old.length) {
      view.append(el("div", { class: "notice" },
        el("p", {}, t("rqOld", { n: old.length, m: warn, k: keep })),
        el("div", { class: "actions" }, button("rqOldBtn", t("rqOldDelete"), removeOld, "danger"))));
    }
    const bar = el("div", { class: "actions req-filters", role: "group", "aria-label": t("rqFilter") });
    for (const [v, k] of [["all", "rqAll"], ...STATUS]) {
      const n = v === "all" ? items.length : items.filter((x) => x.status === v).length;
      const b = button("f-" + v, `${t(k)} (${n})`, () => { filter = v; render(); });
      b.setAttribute("aria-pressed", String(filter === v));
      bar.append(b);
    }
    view.append(bar);
    const shown = items.filter((x) => filter === "all" || x.status === filter);
    if (!shown.length) view.append(el("p", { class: "muted" }, t("rqEmpty")));
    else view.append(el("ul", { class: "req-list" }, ...shown.map(card)));
    if (items.length >= limit) {
      view.append(el("p", { class: "small muted" }, t("rqCapped", { n: limit })),
        el("div", { class: "actions" }, button("rqMore", t("rqMore"), () => { limit += PAGE; load(); })));
    }
    // Yeniden çizimden sonra odak ve kaydırma yerinde kalsın
    if (active && !focus(active)) focus("f-" + filter);
    else if (sel) $(active).setSelectionRange(sel[0], sel[1]);
    window.scrollTo(0, y);
  }

  $("loginForm").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const btn = $("loginBtn");
    if (btn.disabled) return;
    btn.disabled = true;
    loginErr = null;
    render();
    try {
      await QBC.signIn({ email: $("loginEmail").value, password: $("loginPassword").value, remember: $("loginRemember").checked });
      $("loginPassword").value = "";
    } catch (e) {
      loginErr = { key: QBC.errorKey(e), code: (e && e.code) || "?" };
      render();
    }
    btn.disabled = false;
  });

  UI.onLang(render);
  start();
})();
