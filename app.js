// Soru sayfası (öğrenci)
(function () {
  "use strict";
  const { t, el } = UI;
  const CONFIG = QB_CONFIG;
  const $ = (id) => document.getElementById(id);

  // { student, code, count, topics, levels, items, responses, checked, savedId }
  let exam = null;

  // --- Başlangıç formu --------------------------------------------------------
  const p = UI.params;
  // Ders (Fizik / Matematik): bağlantıdaki ?ders=…, konudan, ya da bu tarayıcıda son seçilen.
  // Öğretmen bağlantısında ders yazılı değilse fizik: eski bağlantılar birebir aynı sınavı kurar.
  QB.setSubject(UI.initialSubject("qb-ders"));
  const wantedTopics = p.get("konu") ? p.get("konu").split(",") : null;
  const wantedLevels = p.get("zorluk") ? p.get("zorluk").split(",").map(Number) : null;
  const wantedFormats = p.get("bicim") ? p.get("bicim").split(",") : null;
  // Sınıf / sınav (9, 10, 11, TYT, AYT): sınav oluşturmadan önce seçilmesi zorunlu.
  // Bağlantıdaki ?sinif=… ya da bu tarayıcıda son seçilen değer hazır gelir.
  const urlGrade = QB.GROUPS.includes(p.get("sinif")) ? p.get("sinif") : "";
  // İçerik sürümü (engine.js): öğretmen bağlantısındaki ?surum=2; sürümsüz eski bağlantı = v1 (eski
  // sorular, eski anahtarla aynı). Bağlantısız açılan yeni sınav en yeni sürümle kurulur.
  const urlCode = (p.get("kod") || "").trim();
  const urlVer = QB.verOf(p.get("surum"));
  let savedGrade = QB.GROUPS.includes(UI.storageGet("qb-grade")) ? UI.storageGet("qb-grade") : "";
  // ?konu=… sınıfsız geldiyse (Hesabım → "Bu konuyu çalış") ve kayıtlı sınıfta o konu yoksa,
  // konu sessizce yok sayılıp tüm konular gelmesin: konunun en çok kalıbı olan sınıfı seç.
  if (wantedTopics && !urlGrade) {
    const has = (g) => QB.poolFor(g).filter((x) => wantedTopics.includes(QB.topicOf(x))).length;
    if (!savedGrade || !has(savedGrade)) {
      const most = QB.GROUPS.reduce((a, g) => (has(g) > has(a) ? g : a), QB.GROUPS[0]);
      if (has(most)) savedGrade = most;
    }
  }
  function renderTopics() {
    UI.renderSubjectChips($("subjects"), (s) => {
      UI.storageSet("qb-ders", s);
      $("gradeErr").hidden = true;
      renderTopics();
    });
    UI.renderGradeChips($("grades"), urlGrade || savedGrade, (g) => {
      UI.storageSet("qb-grade", g);
      $("gradeErr").hidden = true;
      renderFilters();
    });
    renderFilters();
  }
  function renderFilters() {
    const g = UI.pickedGrade($("grades"));
    $("filters").hidden = !g;
    if (!g) return;
    // Sınıfın soruları henüz inmediyse (sınıfa göre yükleme) önce onları getir, sonra süzgeçleri çiz
    if (!qbSinifHazir(g)) {
      $("filters").hidden = true;
      qbSinifYukle([g], () => { if (UI.pickedGrade($("grades")) === g) renderFilters(); });
      return;
    }
    const pool = QB.poolFor(g);
    UI.renderTopicChips($("topics"), wantedTopics, pool);
    $("topicsWrap").hidden = UI.topicKeys(pool).length < 2;
    UI.renderLevelChips($("levels"), wantedLevels, pool);
    UI.renderFormatChips($("formats"), wantedFormats, pool);
  }

  const me = QBA.current();
  $("student").value = p.get("ad") || (me && me.name) || UI.storageGet("qb-student") || "";
  $("code").value = p.get("kod") || CONFIG.defaultExamCode;
  // Bağlantıdaki n geçersizse (0, 150, "abc", 7.5) form sessizce gönderilemiyordu: 1–100 arasına getir
  const urlN = Math.round(Number(p.get("n")));
  $("count").value = urlN >= 1 ? Math.min(100, urlN) : Math.min(CONFIG.defaultCount, Math.max(1, QB.active().length || (qbKalipVar() ? CONFIG.defaultCount : 1)));
  // Süre (Ö4): isteğe bağlı, varsayılan kapalı; öğretmen bağlantısı ?sure=40 ile hazır verebilir
  const urlTime = Math.round(Number(p.get("sure")));
  if (urlTime >= 1) $("timeLimit").value = Math.min(300, urlTime);
  renderTopics();
  if (!qbKalipVar()) {
    $("startForm").hidden = true;
    $("emptyNote").hidden = false;
  }

  // Hesap bilgisi: giriş yapılmışsa sonuçların kaydedileceğini söyle
  function renderAccountNote() {
    const box = $("accountNote");
    box.innerHTML = "";
    const u = QBA.current();
    if (u) {
      box.append(el("span", { class: "avatar", "aria-hidden": "true" }, u.name.charAt(0).toLocaleUpperCase("tr-TR")),
        el("span", {}, t(u.cloud ? "accSignedInCloud" : "accSignedInAs", { name: u.name, email: u.email || "" }) + " "),
        el("a", { href: "hesap.html" }, t("navAccount")));
    } else {
      box.append(el("span", {}, t("accSaveHint") + " "), el("a", { href: "hesap.html" }, t("accSignInLink")));
    }
  }
  renderAccountNote();

  // Hesabım → "Yanlışlarımı yeni sayılarla çöz": ?tekrar=1[&konu=…]
  if (p.get("tekrar")) {
    const u = QBA.current();
    const ids = u ? QB.mistakeIds(u.history, wantedTopics) : [];
    if (ids.length) {
      // n verilmişse o kadar soru (yanlış sayısı azsa aynı kalıplar yeni sayılarla), yoksa en çok 10
      const n = urlN >= 1 ? Math.min(100, urlN) : Math.min(ids.length, CONFIG.defaultCount);
      setTimeout(() => start((u && u.name) || $("student").value || "?", "TEKRAR", n, null, null, null, { ids: ids.slice(0, n) }), 0);
    } else {
      $("accountNote").append(el("p", { class: "notice" }, t("retryNone")));
    }
  }

  $("startForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const group = UI.pickedGrade($("grades"));
    if (!group) {
      $("gradeErr").hidden = false;
      $("grades").scrollIntoView({ block: "center", behavior: UI.scrollBehavior() });
      const first = $("grades").querySelector("input");
      if (first) first.focus({ preventScroll: true });
      return;
    }
    const args = [$("student").value, $("code").value, Number($("count").value), UI.pickedTopics($("topics")), UI.pickedLevels($("levels")), UI.pickedFormats($("formats")), { fresh: $("fresh").checked, group, limit: Number($("timeLimit").value) }];
    qbSinifYukle([group], () => start(...args));
  });

  // --- Kalıp çeşitliliği ------------------------------------------------------
  // Bu tarayıcıda görülen kalıplar (hesapsız kullanımda da çeşitlilik için)
  function localSeen() {
    try { return JSON.parse(UI.storageGet("qb-seen") || "{}") || {}; } catch { return {}; }
  }
  function markSeen(items) {
    const m = localSeen();
    items.forEach((i) => { if (!i.error) m[i.tpl.id] = (m[i.tpl.id] || 0) + 1; });
    UI.storageSet("qb-seen", JSON.stringify(m));
  }
  function seenMap() {
    const m = localSeen();
    const u = QBA.current();
    if (u) {
      const st = QB.practiceStats(u.history);
      for (const [id, s] of Object.entries(st)) m[id] = Math.max(m[id] || 0, s.seen);
    }
    return m;
  }
  const freshBox = $("fresh");
  freshBox.checked = UI.storageGet("qb-fresh") !== "0";
  // Öğretmenin verdiği bağlantıyla (?kod=…) gelindiyse sorular öğretmenin cevap anahtarı ve
  // kâğıtlarıyla aynı olmalı: kalıp çeşitliliği bu açılışta kapalı başlar (tercih kaydedilmez).
  if (p.get("kod")) freshBox.checked = false;
  freshBox.addEventListener("change", () => UI.storageSet("qb-fresh", freshBox.checked ? "1" : "0"));

  function start(student, code, count, topics, levels, formats, opt = {}) {
    student = student.trim();
    code = code.trim();
    if (!student || !code) return;
    UI.storageSet("qb-student", student);
    // Çeşitlilik açıkken: en az görülen kalıplar önce gelir ve aynı kod tekrar
    // kullanılsa bile hem kalıplar hem sayılar yenilenir.
    let seedCode = code, seen = null;
    if (opt.ids) seedCode = code + "#" + Date.now().toString(36);
    else if (opt.fresh) {
      seen = seenMap();
      const n = Object.values(seen).reduce((a, b) => a + b, 0);
      if (n) seedCode = code + "#" + n;
    }
    // Bağlantıdaki kodla (çeşitlilik kapalı) kurulan sınav bağlantının sürümünü alır; diğerleri en yeni sürümü
    const ver = urlCode && !opt.ids && seedCode === code && code === urlCode ? urlVer : QB.CONTENT_VERSION;
    const subject = opt.ids ? "" : QB.subject();
    const items = QB.buildExam({ student, code: seedCode, count, topics, levels, formats, seen, ids: opt.ids, group: opt.group, ver, subjects: subject ? [subject] : null });
    // Seçime uyan hiç soru yoksa boş sınav açma; formda açıkça söyle.
    noMatchNote().hidden = items.length > 0;
    if (!items.length) { noMatchNote().scrollIntoView({ block: "nearest" }); return; }
    markSeen(items);
    exam = { student, code, seedCode, ver, count, topics, levels, formats, group: opt.group || "", subject, items, info: items.info, responses: items.map(() => null), checked: false, savedId: null, retry: !!opt.ids, flags: [] };
    setLimit(opt.ids ? 0 : opt.limit);
    showExam();
    saveExam();
  }

  function showExam() {
    $("start").hidden = true;
    $("resumeBox").hidden = true;
    $("exam").hidden = false;
    renderExam();
    window.scrollTo(0, 0);
  }

  // --- Otomatik kayıt ---------------------------------------------------------
  // Açık sınav (kalıp kimlikleri + tohum kodu + cevaplar) her değişiklikte bu tarayıcıya yazılır;
  // sayfa yenilenince ya da kapanıp açılınca kaldığı yerden sürer. Sorular kayıttan
  // QB.rebuildExam ile aynı tohumla yeniden üretilir (examSeed değişmez). Tek kayıt tutulur.
  const SAVE_KEY = "qb-exam";
  function snapshot() {
    const info = exam.info || {};
    return {
      v: 1, sv: exam.ver, student: exam.student, code: exam.code, seedCode: exam.seedCode, count: exam.count,
      topics: exam.topics, levels: exam.levels, formats: exam.formats, group: exam.group, subject: exam.subject || "", retry: exam.retry,
      ids: exam.items.map((i) => i.tpl.id),
      info: { requested: info.requested, distinct: info.distinct, repeated: !!info.repeated, widened: info.widened || 0 },
      responses: exam.responses, checked: exam.checked, savedId: exam.savedId, limit: exam.limit || 0, deadline: exam.deadline || 0, flags: exam.flags || [], cur: exam.cur || 0, at: Date.now(),
    };
  }
  let autoTimer = null;
  function saveExam() {
    clearTimeout(autoTimer);
    autoTimer = null;
    if (exam) UI.storageSet(SAVE_KEY, JSON.stringify(snapshot()));
  }
  // Yazarken her tuşta değil, kısa bir aradan sonra yaz
  function saveSoon() {
    clearTimeout(autoTimer);
    autoTimer = setTimeout(saveExam, 300);
  }
  const flushSave = () => { if (autoTimer) saveExam(); };
  window.addEventListener("pagehide", flushSave);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushSave(); });

  function loadSaved() {
    let d = null;
    try { d = JSON.parse(UI.storageGet(SAVE_KEY) || "null"); } catch { d = null; }
    if (!d || d.v !== 1 || !Array.isArray(d.ids) || !d.ids.length || !d.student || !d.code) return null;
    return d;
  }
  function answered(inst, r) {
    if (inst.error) return true;
    if (r === null || r === undefined) return false;
    if (inst.type === "yazili") return !!(r.p && r.p.some((v) => v !== null && v !== undefined && String(v).trim() !== ""));
    if (inst.choices) return true;
    return String(r).trim() !== "";
  }
  function answeredCount() {
    return exam ? exam.items.filter((inst, qi) => !inst.error && answered(inst, exam.responses[qi])).length : 0;
  }
  // Kayıttan sınavı kur; kalıplardan biri artık yoksa (silinmiş) devam edilemez
  function restore(d) {
    // Kayıttaki 'sv' içerik sürümüdür; olmayan (eski) kayıt v1
    const ver = QB.verOf(d.sv);
    const items = QB.rebuildExam(d.ids, QB.examSeed(d.student, d.seedCode || d.code), (id) => QB.active().find((x) => x.id === id), ver);
    if (items.some((i) => i.missing)) return false;
    const info = d.info || {};
    items.info = { requested: info.requested || items.length, distinct: info.distinct || items.length, repeated: !!info.repeated, widened: info.widened || 0 };
    const resp = Array.isArray(d.responses) && d.responses.length === items.length ? d.responses : items.map(() => null);
    exam = {
      student: d.student, code: d.code, seedCode: d.seedCode || d.code, ver, count: d.count, topics: d.topics, levels: d.levels,
      formats: d.formats, group: d.group || "", subject: d.subject || "", items, info: items.info, responses: resp, checked: !!d.checked,
      savedId: d.savedId || null, retry: !!d.retry,
      limit: d.limit > 0 ? d.limit : 0, deadline: d.limit > 0 ? d.deadline : 0,
      flags: Array.isArray(d.flags) ? d.flags.map(Boolean) : [],
      cur: Number.isInteger(d.cur) ? d.cur : 0,
    };
    showExam();
    return true;
  }
  function renderResume() {
    const d = loadSaved();
    const box = $("resumeBox");
    box.hidden = !(d && !d.checked && !exam);
    if (box.hidden) return;
    const n = d.ids.length;
    const k = (d.responses || []).filter((r) => r !== null && r !== undefined && r !== "" && !(typeof r === "object" && !(r.p || []).some((v) => v !== null && v !== undefined && String(v).trim() !== ""))).length;
    $("resumeText").textContent = t("resumeText", { name: d.student, code: d.code, k, n });
  }
  $("resumeBtn").addEventListener("click", () => {
    const d0 = loadSaved();
    qbSinifYukle(d0 && QB.GROUPS.includes(d0.group) ? [d0.group] : "hepsi", resume, (d0 && d0.subject) || "*");
  });
  function resume() {
    const d = loadSaved();
    if (!d || !restore(d)) {
      UI.storageRemove(SAVE_KEY); renderResume();
      const note = $("resumeGone"); if (note) { note.textContent = t("resumeGone"); note.hidden = false; }
    }
  }
  $("resumeDrop").addEventListener("click", async () => {
    if (!(await UI.confirm({ text: t("resumeDropConfirm"), ok: t("resumeDropOk"), cancel: t("cancel") }))) return;
    UI.storageRemove(SAVE_KEY);
    renderResume();
    $("student").focus();
  });

  function noMatchNote() {
    let n = $("noMatchNote");
    if (!n) {
      n = el("p", { class: "notice", id: "noMatchNote", role: "alert" });
      n.hidden = true;
      $("startForm").after(n);
    }
    n.textContent = t("noMatch");
    return n;
  }
  // İstenen sayıda farklı kalıp yoksa: kaç kalıp olduğunu ve ne yapıldığını söyle (sessizce eksik verme)
  function renderCountNote() {
    let box = $("countNote");
    if (!box) {
      box = el("p", { class: "notice small", id: "countNote", role: "status" });
      $("questions").before(box);
    }
    const info = exam && exam.info;
    const k = exam ? exam.items.length : 0;
    box.hidden = !(info && (info.repeated || info.widened || k < info.requested));
    if (box.hidden) return;
    const parts = [];
    if (info.widened) parts.push(t("widenedTemplates", { w: info.widened }));
    if (k < info.requested) parts.push(t("fewTemplates", { d: info.distinct, k, n: info.requested }));
    else if (info.repeated) parts.push(t("repeatTemplates", { d: info.distinct, n: info.requested }));
    box.textContent = parts.join(" ");
  }

  // "Başka sınav": cevaplanmış ve kontrol edilmemiş soru varsa önce sor; onaylanınca kayıt da silinir
  $("newExam").addEventListener("click", async () => {
    const k = answeredCount();
    if (exam && !exam.checked && k > 0) {
      const ok = await UI.confirm({ text: t("newExamConfirm", { k, n: exam.items.length }), ok: t("newExamOk"), cancel: t("cancel") });
      if (!ok) return;
    }
    exam = null;
    runTimer();
    UI.storageRemove(SAVE_KEY);
    $("exam").hidden = true;
    $("start").hidden = false;
    renderResume();
    window.scrollTo(0, 0);
  });

  // --- Sınav ------------------------------------------------------------------
  function renderExam() {
    if (!exam) return;
    // Başlık "Ad · Sınav kodu: X · 10. sınıf": dar ekranda yalnız " · " ayraçlarında satır kırılsın
    // (parçaların içindeki boşluklar bölünmez; çok uzun parça yine de sığmazsa CSS harften böler)
    const parts = (t("examFor", { name: exam.student, code: exam.code }) + (exam.group ? " · " + UI.gradeName(exam.group) : "")).split(" · ");
    $("examTitle").textContent = parts.map((s, i) => (i ? s.replace(/ /g, "\u00a0") : s)).join(" · ");
    // İpucu: yanlışları tekrar · yazılacak cevap varsa ondalık/kesir · yalnız şıklıysa işaretle
    const typed = exam.items.some((i) => !i.error && !i.choices);
    $("examHint").textContent = exam.retry ? t(QBA.current() ? "retryHint" : "retryHintLocal") : t(typed ? "answerHint" : "answerHintMc");
    renderCountNote();
    const list = $("questions");
    list.innerHTML = "";
    // Yalnız açık uçlu sorulardan oluşan sınav: MEB yazılısı gibi toplam 100 puan
    const scaled = allOpen() ? QB.scale100(exam.items) : null;
    exam.items.forEach((_, qi) => list.append(card(qi, scaled)));
    renderScore();
    renderProgress();
    applyFocus();
    runTimer();
    $("checkBtn").hidden = exam.checked;
    $("clearBtn").hidden = !exam.checked;
    $("retryWrong").hidden = !(exam.checked && wrongIds().length);
    $("pdfKeyWrap").hidden = exam.checked;

    const saved = $("savedNote");
    saved.innerHTML = "";
    saved.hidden = !exam.checked;
    if (exam.checked) {
      if (exam.savedId) saved.append(el("span", {}, t("accSaved") + " "), el("a", { href: "hesap.html" }, t("navAccount")));
      else saved.append(el("span", {}, t("accSaveHint") + " "), el("a", { href: "hesap.html" }, t("accSignInLink")));
    }
  }

  // Tek soru kartı (renderExam ve rubrik güncellemesi ortak kullanır)
  function card(qi, scaled) {
    const inst = exam.items[qi];
    const li = UI.questionCard(inst, qi, UI.lang, {
      scaled: scaled ? scaled[qi] : null,
      resp: exam.responses[qi],
      checked: exam.checked,
      selfEdit: exam.checked,
      assist: true,
      pad: globalThis.QBPAD ? padKey(qi) : null,
      getResp: () => exam.responses[qi],
      onPick: (ci) => { exam.responses[qi] = ci; saveExam(); updateProgress(); },
      onInput: (v) => { exam.responses[qi] = v; saveSoon(); updateProgress(); },
      // Açık uçlu sorular: bölüm cevapları ve rubrikte işaretlenen ölçütler
      onPart: (i, v) => { const r = yresp(qi); r.p[i] = v; saveSoon(); updateProgress(); },
      onRubric: (i, j, on) => {
        const r = yresp(qi);
        const arr = r.s[String(i)] || [];
        arr[j] = on;
        r.s[String(i)] = Array.from(arr, (x) => !!x);
        rubricChanged(qi);
      },
    });
    if (!exam.checked && !inst.error) addFlag(li, qi);
    return li;
  }

  // --- İlerleme şeridi: "7/10 cevaplandı" + numaralı kutucuklar (basınca o soruya gider) -------
  // Şerit yapışkandır; dar ekranda kutucuklar varsayılan olarak kapalı (tercih "qb-progress-open").
  const EP_KEY = "qb-progress-open";
  function epOpen() {
    const v = UI.storageGet(EP_KEY);
    return v ? v === "1" : !window.matchMedia("(max-width: 640px)").matches;
  }
  function renderProgress() {
    if (!exam) return;
    const list = $("epList");
    list.innerHTML = "";
    exam.items.forEach((inst, qi) => {
      list.append(el("li", {}, el("button", { type: "button", class: "ep-q", "data-q": qi, onclick: () => goTo(qi) }, String(qi + 1))));
    });
    const open = epOpen();
    list.hidden = !open;
    $("epToggle").setAttribute("aria-expanded", String(open));
    $("epToggle").textContent = t(open ? "progressHide" : "progressShow");
    updateProgress();
  }
  function updateProgress() {
    if (!exam) return;
    const n = exam.items.filter((i) => !i.error).length;
    const r = exam.checked ? results() : null;
    const f = exam.checked ? 0 : (exam.flags || []).filter(Boolean).length;
    $("epCount").textContent = t("progressCount", { k: answeredCount(), n }) + (f ? " · " + t("progressFlags", { f }) : "");
    $("epList").querySelectorAll(".ep-q").forEach((b) => {
      const qi = Number(b.dataset.q), inst = exam.items[qi];
      const done = !inst.error && answered(inst, exam.responses[qi]);
      let state = done ? "progressDone" : "progressBlank";
      b.className = "ep-q" + (done ? " is-done" : "");
      if (r && !inst.error) {
        b.classList.add(r.ok[qi] ? "is-ok" : "is-bad");
        state = r.ok[qi] ? "correct" : done ? "wrong" : "blank";
      }
      const flagged = !exam.checked && !!(exam.flags && exam.flags[qi]);
      b.classList.toggle("is-flagged", flagged);
      b.setAttribute("aria-label", t("progressQ", { n: qi + 1, s: t(state) }) + (flagged ? ", " + t("flagOn") : ""));
    });
    if (focusOn && exam.items.length > 1) markCurrent(curQ());
    else if (lastQ) markCurrent(lastQ - 1);
  }
  $("epToggle").addEventListener("click", () => {
    UI.storageSet(EP_KEY, $("epList").hidden ? "1" : "0");
    renderProgress();
  });
  // Soruya git: kartı göster, ilk cevap alanına odaklan
  function goTo(qi) {
    const li = $("questions").children[qi];
    if (!li) return;
    if (focusOn) { exam.cur = qi; applyFocus(); saveSoon(); }
    li.scrollIntoView({ block: "start", behavior: UI.scrollBehavior() });
    const f = li.querySelector("input:not([disabled]), select:not([disabled]), textarea:not([disabled])");
    if (f) f.focus({ preventScroll: true });
    else { li.tabIndex = -1; li.focus({ preventScroll: true }); }
  }
  // Yapışkan şeridin yüksekliği: sorular şeridin altında kalmasın (scroll-margin-top)
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(() => document.documentElement.style.setProperty("--ep-h", $("progress").offsetHeight + "px")).observe($("progress"));
  }

  // --- Tek soru (odak) modu (Ö6) ------------------------------------------------------------------
  // Ekranda yalnız bir soru ve geniş çalışma kutusu; "Önceki/Sonraki", şerit kutucukları ve dokunmatikte
  // soru metninde yatay kaydırma ile geçilir. Tercih bu tarayıcıda, açık soru sınav kaydında saklanır.
  const FOCUS_KEY = "qb-focus";
  let focusOn = UI.storageGet(FOCUS_KEY) === "1";
  function curQ() {
    return Math.min(Math.max(0, exam.cur | 0), exam.items.length - 1);
  }
  function applyFocus() {
    if (!exam) return;
    const list = $("questions"), n = exam.items.length, on = focusOn && n > 1, c = curQ();
    list.classList.toggle("is-focus", on);
    $("focusBtn").hidden = n < 2;
    $("focusBtn").setAttribute("aria-pressed", String(on));
    $("focusNav").hidden = !on;
    // Gizli kartlar CSS sayacını artırmaz: görünen kartın numarası --qn ile verilir
    [...list.children].forEach((li, i) => { li.classList.toggle("is-current", on && i === c); li.style.setProperty("--qn", i + 1); });
    if (!on) return;
    $("focusPos").textContent = t("focusPos", { i: c + 1, n });
    $("focusPrev").disabled = c === 0;
    $("focusNext").disabled = c === n - 1;
    markCurrent(c);
  }
  function stepQ(d) {
    const n = exam.items.length, c = curQ(), to = Math.min(Math.max(0, c + d), n - 1);
    if (to === c) return;
    exam.cur = to;
    applyFocus();
    saveSoon();
    const li = $("questions").children[to];
    li.scrollIntoView({ block: "start", behavior: UI.scrollBehavior() });
    // Uçta düğme pasifleşince odak kaybolmasın
    const a = document.activeElement;
    if (a && a.disabled) (a === $("focusPrev") ? $("focusNext") : $("focusPrev")).focus();
  }
  $("focusPrev").addEventListener("click", () => stepQ(-1));
  $("focusNext").addEventListener("click", () => stepQ(1));
  $("focusBtn").addEventListener("click", () => {
    focusOn = !focusOn;
    UI.storageSet(FOCUS_KEY, focusOn ? "1" : "0");
    if (focusOn && lastQ) exam.cur = lastQ - 1;
    applyFocus();
    updateProgress();
    saveSoon();
    if (focusOn) $("questions").children[curQ()].scrollIntoView({ block: "start", behavior: UI.scrollBehavior() });
  });
  // Dokunmatik kaydırma: soru metni üzerinde yatay hareket (çalışma kutusu ve cevap alanları hariç)
  let swipe = null;
  $("questions").addEventListener("pointerdown", (e) => {
    swipe = null;
    if (!focusOn || e.pointerType !== "touch" || !e.isPrimary || !e.target.closest(".q-top")) return;
    swipe = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  $("questions").addEventListener("pointerup", (e) => {
    if (!swipe || e.pointerId !== swipe.id) return;
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) >= 60 && Math.abs(dx) > 2 * Math.abs(dy)) stepQ(dx < 0 ? 1 : -1);
  });
  $("questions").addEventListener("pointercancel", () => { swipe = null; });

  // --- Süre tutucu (Ö4) -----------------------------------------------------------------------
  // İsteğe bağlı (varsayılan kapalı). Bitiş anı kayıtta saklanır: yenileme ya da sayfayı kapatıp açma
  // süreyi durdurmaz. Ekran okuyucu her saniye konuşmaz (role="timer" canlı bölge değildir);
  // yalnız son 5 dk, son 1 dk ve bitişte #examLive ile duyurulur. Süre bitince kontrol önerilir.
  let timerId = null, timerFor = null, timeWarned = {}, timeUpAsked = false;
  const WARN_AT = [5, 1];
  function setLimit(min) {
    min = Math.round(Number(min));
    exam.limit = min >= 1 ? Math.min(300, min) : 0;
    exam.deadline = exam.limit ? Date.now() + exam.limit * 60000 : 0;
    timerFor = null;
  }
  function fmtTime(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    const ss = String(s % 60).padStart(2, "0");
    return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
  }
  function announce(msg) {
    const live = $("examLive");
    live.textContent = "";
    setTimeout(() => { live.textContent = msg; }, 60);
  }
  function runTimer() {
    clearInterval(timerId);
    timerId = null;
    const box = $("epTimer");
    const on = !!(exam && exam.limit && exam.deadline && !exam.checked);
    box.hidden = !on;
    if (!on) return;
    if (timerFor !== exam) {
      // Bu sınav için ilk çalıştırma (yeni ya da kayıttan): geçmiş eşikler yeniden duyurulmaz
      timerFor = exam;
      timeUpAsked = false;
      const left = exam.deadline - Date.now();
      timeWarned = {};
      WARN_AT.forEach((m) => { if (left <= m * 60000) timeWarned[m] = true; });
    }
    tick();
    if (exam.deadline > Date.now()) timerId = setInterval(tick, 1000);
  }
  function tick() {
    if (!exam || exam.checked || !exam.deadline) { clearInterval(timerId); timerId = null; return; }
    const box = $("epTimer"), left = exam.deadline - Date.now();
    box.textContent = left > 0 ? t("timeLeft", { t: fmtTime(left) }) : t("timeUp");
    box.setAttribute("aria-label", left > 0 ? `${t("timeLeftLabel")}: ${fmtTime(left)}` : t("timeUp"));
    box.classList.toggle("is-low", left <= 5 * 60000);
    box.classList.toggle("is-up", left <= 0);
    WARN_AT.forEach((m) => {
      if (left > 0 && left <= m * 60000 && exam.limit > m && !timeWarned[m]) { timeWarned[m] = true; announce(t("timeWarn", { m })); }
    });
    if (left <= 0) {
      clearInterval(timerId);
      timerId = null;
      if (!timeUpAsked) { timeUpAsked = true; timeUp(); }
    }
  }
  async function timeUp() {
    announce(t("timeUp"));
    const e = exam;
    const go = await UI.confirm({ text: t("timeUpConfirm"), ok: t("timeUpCheck"), cancel: t("timeUpContinue"), focus: "ok" });
    if (go && exam === e) checkExam();
  }

  // --- Cevap tuş şeridi (Ö3) ----------------------------------------------------------------
  // Sayısal cevap kutusu odaktayken altında: ×10^ √ π / − ve ondalık ayırıcı. Telefon klavyesinde
  // (inputmode="decimal") bu işaretler yok ya da zor bulunuyor; puanlama (QB.parseAnswer) hepsini okur.
  // Tek bir şerit vardır, odaktaki kutunun altına taşınır. Araç çubuğu deseni: tek sekme durağı, oklarla gezilir.
  const KS_KEYS = [["×10^", "kbPow10", "×10^"], ["√", "kbSqrt", "√"], ["π", "kbPi", "π"], ["/", "kbFrac", "/"], ["−", "kbMinus", "-"], ["dec", "kbDec", null]];
  let ksInput = null;
  const keystrip = el("div", { class: "keystrip no-print", role: "toolbar", id: "keystrip" });
  keystrip.hidden = true;
  function paintKeystrip() {
    const dec = UI.lang === "en" ? "." : ",";
    keystrip.setAttribute("aria-label", t("kbLabel"));
    keystrip.innerHTML = "";
    KS_KEYS.forEach(([label, key, ins], i) => {
      keystrip.append(el("button", { type: "button", class: "ks-key", tabindex: i ? "-1" : "0", "data-ins": ins || dec, "aria-label": t(key), title: t(key) }, label === "dec" ? dec : label));
    });
  }
  paintKeystrip();
  // Fare ile basınca odak kutuda kalsın (dokunmatikte de ekran klavyesi kapanmasın)
  keystrip.addEventListener("mousedown", (e) => e.preventDefault());
  keystrip.addEventListener("click", (e) => {
    const b = e.target.closest(".ks-key");
    if (!b || !ksInput || ksInput.disabled) return;
    const inp = ksInput, txt = b.dataset.ins;
    const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a;
    inp.setRangeText(txt, a, z, "end");
    inp.dispatchEvent(new Event("input", { bubbles: true }));
    // Klavyeyle (Enter/boşluk) basıldıysa odak düğmede kalır; fare/dokunmada kutudadır
    if (document.activeElement !== b) inp.focus({ preventScroll: true });
  });
  keystrip.addEventListener("keydown", (e) => {
    const keys = [...keystrip.querySelectorAll(".ks-key")];
    let i = keys.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === "ArrowRight") i = (i + 1) % keys.length;
    else if (e.key === "ArrowLeft") i = (i - 1 + keys.length) % keys.length;
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = keys.length - 1;
    else if (e.key === "Escape" && ksInput) { ksInput.focus(); return; }
    else return;
    e.preventDefault();
    keys.forEach((k, j) => (k.tabIndex = j === i ? 0 : -1));
    keys[i].focus();
  });
  $("questions").addEventListener("focusin", (e) => {
    const inp = e.target;
    if (!(inp instanceof HTMLInputElement) || inp.inputMode !== "decimal" || inp.disabled) return;
    ksInput = inp;
    const box = inp.closest(".open") || inp.parentElement;
    if (keystrip.parentElement !== box) box.append(keystrip);
    keystrip.hidden = false;
  });
  $("questions").addEventListener("focusout", (e) => {
    const to = e.relatedTarget;
    if (to && (to === ksInput || keystrip.contains(to))) return;
    // Odak sayfa dışına çıktıysa (sekme değişti) şerit kalsın; geri gelince aynı yerde
    if (!to && !document.hasFocus()) return;
    keystrip.hidden = true;
  });

  // Çalışma kutusu anahtarı: özet(öğrenci + sınav tohum kodu) + soru sırası + kalıp
  function padKey(qi) {
    const inst = exam.items[qi];
    return QBPAD.key(exam.student, (exam.seedCode || exam.code) + (exam.ver > 1 ? "@v" + exam.ver : ""), qi + 1, inst && inst.tpl && inst.tpl.id);
  }
  function padImages() {
    if (!globalThis.QBPAD) return null;
    return exam.items.map((inst, qi) => {
      if (inst.error) return null;
      try { return QBPAD.image(padKey(qi)); } catch (e) { console.warn(e); return null; }
    });
  }

  // --- "Sonra dön" işareti ve sonuçtan doğrudan tekrar (Ö5) ------------------------------------
  const FLAG_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/></svg>';
  function addFlag(li, qi) {
    if (!li) return;
    const on = !!(exam.flags && exam.flags[qi]);
    const b = el("button", { type: "button", class: "q-flag no-print", "aria-pressed": String(on), title: t("flagBtn") });
    b.innerHTML = FLAG_SVG;
    b.append(el("span", { class: "q-flag-label" }, t("flagBtn")));
    li.classList.toggle("is-flagged", on);
    b.addEventListener("click", () => {
      exam.flags = exam.flags || [];
      exam.flags[qi] = !exam.flags[qi];
      b.setAttribute("aria-pressed", String(exam.flags[qi]));
      li.classList.toggle("is-flagged", exam.flags[qi]);
      saveExam();
      updateProgress();
    });
    li.append(b);
  }
  // Kontrolden sonra yanlış/boş kalan kalıplar (tekrarsız); hesap gerekmez
  function wrongIds() {
    if (!exam || !exam.checked) return [];
    const r = results();
    return [...new Set(exam.items.filter((inst, qi) => !inst.error && !r.ok[qi]).map((i) => i.tpl.id))];
  }
  // Tekrar sınavı ayrı tohumla kurulur (start → "TEKRAR#zaman"); öğretmen anahtarını etkilemez
  $("retryWrong").addEventListener("click", () => {
    const ids = wrongIds();
    if (!ids.length) return;
    start(exam.student, "TEKRAR", ids.length, null, null, null, { ids, group: exam.group });
  });

  // Açık uçlu sorunun cevap nesnesi
  function yresp(qi) {
    let r = exam.responses[qi];
    if (!r || typeof r !== "object") r = exam.responses[qi] = { p: [], s: {} };
    r.p = r.p || [];
    r.s = r.s || {};
    return r;
  }

  function results() {
    const ok = exam.items.map((inst, qi) => !inst.error && QB.isCorrect(inst, exam.responses[qi]));
    const valid = exam.items.filter((i) => !i.error);
    let pts = 0, max = 0;
    exam.items.forEach((inst, qi) => { if (!inst.error) { pts += QB.pointsOf(inst, exam.responses[qi]); max += QB.maxPoints(inst); } });
    return { ok, n: valid.length, c: ok.filter(Boolean).length, pts, max, open: valid.some((i) => i.type === "yazili") };
  }

  function allOpen() {
    const valid = exam.items.filter((i) => !i.error);
    return valid.length > 0 && valid.every((i) => i.type === "yazili");
  }
  // 100 üzerinden puan (yalnız açık uçlu sınavda)
  function score100() {
    return QB.score100(exam.items, exam.responses).total;
  }
  // Kontrolden sonra: yanlış/eksik yapılan konular (en çok yanlış önce)
  function renderWeak() {
    const box = $("weakTopics");
    box.hidden = !exam.checked;
    renderFinderCta();
    if (!exam.checked) return;
    const r = results();
    const miss = {};
    exam.items.forEach((inst, qi) => { if (!inst.error && !r.ok[qi]) { const k = QB.topicOf(inst.tpl); miss[k] = (miss[k] || 0) + 1; } });
    const list = Object.keys(miss).sort((a, b) => miss[b] - miss[a]).map((k) => `${UI.topicName(k)} (${miss[k]})`);
    box.textContent = list.length ? t("weakTopics", { list: list.join(", ") }) : t("allCorrect");
  }

  // Yanlış ya da boş soru varsa "Öğretmen bul" formuna bağlantı (form açıksa). Bağlantıya yalnız
  // ders ve sınıf eklenir; kişisel bilgi eklenmez.
  function renderFinderCta() {
    const box = $("finderCta");
    const r = exam.checked && UI.finderOpen() ? results() : null;
    const missed = r ? exam.items.find((inst, qi) => !inst.error && !r.ok[qi]) : null;
    box.hidden = !missed;
    box.textContent = "";
    if (!missed) return;
    const q = new URLSearchParams({ ders: exam.subject || UI.subjectOfTopic(QB.topicOf(missed.tpl)) });
    if (["9", "10", "11", "12"].includes(exam.group)) q.set("sinif", exam.group);
    box.append(t("finderCta") + " ", UI.el("a", { href: "ogretmen-bul.html?" + q, target: "_blank", rel: "noopener" }, t("finderCtaLink")));
  }

  // Beta geri bildirimi (feedback.js): kontrolden sonra "Bu sınav nasıldı?" bağlantısı ve sınav bağlamı.
  // Öğrenci adı bağlama EKLENMEZ; yalnız sınıf, konular, sınav kodu ve son ilgilenilen soru numarası.
  let lastQ = 0;
  $("questions").addEventListener("focusin", noteQ);
  $("questions").addEventListener("click", noteQ);
  function noteQ(ev) {
    const li = ev.target.closest && ev.target.closest("#questions > li.q");
    if (li) { lastQ = [...$("questions").children].indexOf(li) + 1; if (!focusOn) markCurrent(lastQ - 1); }
  }
  // İlerleme şeridinde üzerinde çalışılan soru (aria-current)
  function markCurrent(qi) {
    $("epList").querySelectorAll(".ep-q").forEach((b) => {
      if (Number(b.dataset.q) === qi) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
  }
  if (globalThis.QBF) {
    QBF.addContext(() => {
      if (!exam || $("exam").hidden) return {};
      const c = { kod: exam.code };
      if (exam.group) c.sinif = exam.group;
      if (exam.subject && exam.subject !== QB.SUBJECTS[0]) c.ders = exam.subject;
      if (exam.topics && exam.topics.length) c.konu = exam.topics.join(",");
      if (lastQ) c.soru = lastQ;
      return c;
    });
    $("fbExamBtn").addEventListener("click", () => QBF.open({ soru: "genel" }));
  }
  function renderFeedbackLine() {
    $("fbExamLine").hidden = !(exam && exam.checked && globalThis.QBF && QBF.enabled());
  }

  function renderScore() {
    renderWeak();
    renderFeedbackLine();
    if (!exam.checked) { $("score").textContent = ""; return; }
    const r = results();
    if (allOpen()) { $("score").textContent = t("mebScore100", { p: score100() }); return; }
    $("score").textContent = t("score", { c: r.c, n: r.n }) + (r.open ? " · " + t("pointsTotal", { p: r.pts, m: r.max }) : "");
  }

  // Rubrik işaretlendikçe puanı güncelle ve kayıtlı sınavı da güncelle
  let saveTimer = null;
  // Yalnız o kart ve puan yeniden çizilir (tüm sınav değil): klavye odağı aynı kutuda kalır
  function rubricChanged(qi) {
    const list = $("questions"), old = list.children[qi];
    if (old) {
      const fid = document.activeElement && old.contains(document.activeElement) ? document.activeElement.id : "";
      const li = card(qi, allOpen() ? QB.scale100(exam.items) : null);
      old.replaceWith(li);
      applyFocus();
      if (fid && $(fid)) $(fid).focus({ preventScroll: true });
    }
    renderScore();
    updateProgress();
    $("retryWrong").hidden = !wrongIds().length;
    saveExam();
    if (!exam.savedId) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      const r = results();
      QBA.updateAttempt(exam.savedId, { resp: JSON.parse(JSON.stringify(exam.responses)), ok: r.ok, score: r.c });
    }, 800);
  }

  // Boş soru varsa önce sor: "Geri dön" ilk boş soruya götürür
  $("checkBtn").addEventListener("click", async () => {
    const blanks = exam.items.map((inst, qi) => (answered(inst, exam.responses[qi]) ? -1 : qi)).filter((x) => x >= 0);
    if (blanks.length) {
      const go = await UI.confirm({ text: t("blankConfirm", { k: blanks.length, n: exam.items.length }), ok: t("blankCheck"), cancel: t("blankBack") });
      if (!go) { goTo(blanks[0]); return; }
    }
    checkExam();
  });
  function checkExam() {
    if (!exam || exam.checked) return;
    exam.checked = true;
    // Giriş yapılmışsa sonucu geçmişe kaydet
    if (QBA.current()) {
      const ok = exam.items.map((inst, qi) => !inst.error && QB.isCorrect(inst, exam.responses[qi]));
      const rec = QBA.addAttempt({
        code: exam.code, student: exam.student, lang: UI.lang, count: exam.count,
        // Tohum içerik sürümüyle etiketlenir ("V2:…"; v1 etiketsiz) — bulut kaydının alanları değişmez
        topics: exam.topics, levels: exam.levels, seed: QB.tagSeed(QB.examSeed(exam.student, exam.seedCode || exam.code), exam.ver),
        ids: exam.items.map((i) => i.tpl.id), resp: JSON.parse(JSON.stringify(exam.responses)), ok,
        score: ok.filter(Boolean).length, total: exam.items.filter((i) => !i.error).length,
      });
      exam.savedId = rec ? rec.id : null;
    }
    saveExam();
    renderExam();
    $("score").scrollIntoView({ block: "nearest" });
  }

  $("clearBtn").addEventListener("click", () => {
    exam.checked = false;
    exam.savedId = null;
    exam.responses = exam.items.map(() => null);
    exam.flags = [];
    exam.cur = 0;
    setLimit(exam.limit);
    saveExam();
    renderExam();
    window.scrollTo(0, 0);
  });

  // PDF: kontrol edilmişse cevaplarla birlikte, değilse boş kâğıt (+ istenirse cevap anahtarı)
  QBPDF.bindButton($("pdfBtn"), () => ({
    sheets: [{ student: exam.student, code: QB.codeLabel(exam.code, exam.ver), items: exam.items, responses: exam.responses, checked: exam.checked, pads: padImages() }],
    includeKey: !exam.checked && $("pdfKey").checked,
    filename: `${QBPDF.slug(exam.student)}_${QBPDF.slug(exam.code)}.pdf`,
  }), $("pdfStatus"));

  UI.onLang(() => { paintKeystrip(); renderTopics(); renderAccountNote(); renderExam(); renderResume(); if ($("noMatchNote")) noMatchNote(); });

  // Bulut hesabıyla giriş yapılmışsa oturumu doğrula ve bekleyen sınavları gönder
  if (QBA.isCloud() && QBC.state.available) {
    QBC.onChange(() => { renderAccountNote(); if (exam && exam.checked) renderExam(); });
    QBC.init().catch((e) => console.warn(e));
  }

  // Bağlantıda ad ve kod varsa sınavı doğrudan aç. Bu tarayıcıda aynı öğrenci + kodla (çeşitlilik
  // kapalı, yani öğretmen anahtarıyla aynı) kayıtlı bir sınav varsa cevaplarıyla birlikte geri gelir.
  // Bağlantısız açılışta yarım kalan sınav için "Devam et" kutusu çıkar.
  {
    const d = loadSaved();
    const urlStart = p.get("ad") && p.get("kod") && qbKalipVar();
    const same = d && urlStart && !d.retry && (d.seedCode || d.code) === d.code && QB.verOf(d.sv) === urlVer &&
      QB.examSeed(d.student, d.code) === QB.examSeed(p.get("ad"), p.get("kod")) && (!urlGrade || !d.group || d.group === urlGrade) && (!d.subject || d.subject === QB.subject());
    // Kontrol edilmiş kayıt ya da bağlantıdaki sayı/konu/süre kayıttan farklıysa eski sınav açılmaz: temiz sınav kurulur
    const sameSet = !!d && !d.checked &&
      (!p.get("n") || (urlN >= 1 && Math.min(100, urlN) === d.count)) &&
      (!wantedTopics || [...wantedTopics].sort().join() === [...(d.topics || [])].sort().join()) &&
      (!p.get("sure") || (urlTime >= 1 ? Math.min(300, urlTime) : 0) === (d.limit || 0));
    if (same && sameSet && restore(d)) { /* kaldığı yerden */ }
    else if (urlStart) $("startForm").requestSubmit();
    else if (!p.get("tekrar")) renderResume();
  }
})();
