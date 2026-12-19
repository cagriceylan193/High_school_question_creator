// Öğretmen sayfası: cevap anahtarı, yazdırılabilir kâğıtlar ve şablon önizleme
(function () {
  "use strict";
  const { t, el } = UI;
  const CONFIG = QB_CONFIG;
  const $ = (id) => document.getElementById(id);

  // --- Sekmeler ---------------------------------------------------------------
  function showTab(name) {
    $("tab-key").setAttribute("aria-selected", name === "key");
    $("tab-preview").setAttribute("aria-selected", name === "preview");
    $("panel-key").hidden = name !== "key";
    $("panel-preview").hidden = name !== "preview";
    if (name === "preview") withPreviewBank(() => renderPreview(true));
  }
  $("tab-key").addEventListener("click", () => showTab("key"));
  $("tab-preview").addEventListener("click", () => showTab("preview"));

  // --- Cevap anahtarı ---------------------------------------------------------
  // Ders (Fizik / Matematik): bu tarayıcıda öğretmenin son seçtiği ders
  QB.setSubject(UI.initialSubject("qb-t-ders"));
  function renderTopics() {
    UI.renderSubjectChips($("subjects"), (s) => {
      UI.storageSet("qb-t-ders", s);
      $("gradeErr").hidden = true;
      pvFilled = false;
      renderTopics();
    });
    const saved = QB.GROUPS.includes(UI.storageGet("qb-t-grade")) ? UI.storageGet("qb-t-grade") : "";
    UI.renderGradeChips($("grades"), saved, (g) => {
      UI.storageSet("qb-t-grade", g);
      $("gradeErr").hidden = true;
      renderFilters();
    });
    renderFilters();
  }
  function renderFilters() {
    const g = UI.pickedGrade($("grades"));
    $("filters").hidden = !g;
    if (!g) return;
    // Sınıfın soruları henüz inmediyse (sınıfa göre yükleme) önce onları getir
    if (!qbSinifHazir(g)) {
      $("filters").hidden = true;
      qbSinifYukle([g], () => { if (UI.pickedGrade($("grades")) === g) renderFilters(); });
      return;
    }
    const pool = QB.poolFor(g);
    UI.renderTopicChips($("topics"), null, pool);
    $("topicsWrap").hidden = UI.topicKeys(pool).length < 2;
    UI.renderLevelChips($("levels"), null, pool);
    UI.renderFormatChips($("formats"), null, pool);
  }
  renderTopics();

  $("code").value = UI.storageGet("qb-t-code") || CONFIG.defaultExamCode;
  $("count").value = UI.storageGet("qb-t-count") || Math.min(CONFIG.defaultCount, Math.max(1, QB.active().length || (qbKalipVar() ? CONFIG.defaultCount : 1)));
  $("students").value = UI.storageGet("qb-t-students") || "";

  let current = null; // { code, count, topics, rows: [{ student, items }] }

  function readForm() {
    const students = $("students").value.split("\n").map((s) => s.trim()).filter(Boolean);
    // İçerik sürümü: yeni sınavlar en yeni sürümle; v1 yalnız eski (sürümsüz) bağlantı/anahtarı yeniden üretmek için
    const ver = $("ver") ? QB.verOf($("ver").value) : QB.CONTENT_VERSION;
    return { subject: QB.subject(), group: UI.pickedGrade($("grades")), code: $("code").value.trim(), count: Number($("count").value), topics: UI.pickedTopics($("topics")), levels: UI.pickedLevels($("levels")), formats: UI.pickedFormats($("formats")), students, ver };
  }

  $("keyForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = readForm();
    if (!f.group) { $("gradeErr").hidden = false; $("grades").scrollIntoView({ block: "center", behavior: UI.scrollBehavior() }); return; }
    if (!f.code || !f.students.length) return;
    UI.storageSet("qb-t-code", f.code);
    UI.storageSet("qb-t-count", String(f.count));
    UI.storageSet("qb-t-students", f.students.join("\n"));
    qbSinifYukle([f.group], () => {
      current = {
        ...f,
        rows: f.students.map((student) => ({ student, items: QB.buildExam({ student, code: f.code, count: f.count, topics: f.topics, levels: f.levels, formats: f.formats, group: f.group, ver: f.ver, subjects: [f.subject] }) })),
      };
      renderKey();
    });
  });

  function shareLink() {
    const u = new URL("sorular.html", location.href);
    u.searchParams.set("kod", current.code);
    u.searchParams.set("n", current.count);
    // Fizik dışındaki ders bağlantıya yazılır; dersiz bağlantı fizik sayılır (eski bağlantılar aynı kalır)
    if (current.subject && current.subject !== QB.SUBJECTS[0]) u.searchParams.set("ders", current.subject);
    if (current.group) u.searchParams.set("sinif", current.group);
    if (current.topics.length) u.searchParams.set("konu", current.topics.join(","));
    if (current.levels.length) u.searchParams.set("zorluk", current.levels.join(","));
    if (current.formats.length) u.searchParams.set("bicim", current.formats.join(","));
    u.searchParams.set("dil", UI.lang);
    // v1 bağlantısı eskisi gibi sürümsüz kalır (öğrenci tarafında sürümsüz = v1)
    if (current.ver > 1) u.searchParams.set("surum", current.ver);
    return u.toString();
  }

  function renderKey() {
    const out = $("keyOut");
    out.innerHTML = "";
    if (!current) return;
    const lang = UI.lang;
    const n = Math.max(...current.rows.map((r) => r.items.length));
    // Seçime uyan soru yoksa ya da farklı kalıp sayısı istenenden azsa açıkça söyle
    const info = current.rows[0].items.info;
    if (!n) {
      out.append(el("p", { class: "notice", role: "alert" }, t("noMatch")));
      ["shareBox", "printKey", "printSheets", "pdfSheets", "pdfKeyWrap"].forEach((id) => { $(id).hidden = true; });
      return;
    }
    if (info && (info.repeated || n < info.requested)) {
      out.append(el("p", { class: "notice small", role: "status" }, n < info.requested
        ? t("fewTemplates", { d: info.distinct, k: n, n: info.requested })
        : t("repeatTemplates", { d: info.distinct, n: info.requested })));
    }

    const head = el("tr", {}, el("th", {}, t("studentCol")));
    for (let i = 0; i < n; i++) head.append(el("th", {}, String(i + 1)));
    const tbody = el("tbody");
    for (const row of current.rows) {
      const tr = el("tr", {}, el("td", { class: "student" }, row.student));
      row.items.forEach((inst) => {
        if (inst.error) { tr.append(el("td", { class: "error" }, "!")); return; }
        const full = QB.answerString(inst, lang);
        const short = inst.type === "yazili" ? t("rubricCell") : inst.choices ? full.slice(0, 1) : full;
        tr.append(el("td", { title: full }, short));
      });
      tbody.append(tr);
    }
    // Başlık: yazdırılan anahtarda hangi sınava ait olduğu görünsün
    const cap = [t("tabKey"), `${t("codeLabel")}: ${QB.codeLabel(current.code, current.ver)}`, QB.SUBJECTS.length > 1 ? UI.subjectName(current.subject) : "", current.group ? UI.gradeName(current.group) : "", new Date().toLocaleDateString(lang)].filter(Boolean).join(" · ");
    out.append(el("p", { class: "key-caption" }, cap));
    out.append(el("div", { class: "table-scroll" }, el("table", {}, el("thead", {}, head), tbody)));

    $("shareLink").value = shareLink();
    $("shareBox").hidden = false;
    $("printKey").hidden = false;
    $("printSheets").hidden = false;
    $("pdfSheets").hidden = false;
    $("pdfKeyWrap").hidden = false;
  }

  $("shareLink").addEventListener("focus", (e) => e.target.select());
  $("copyLink").addEventListener("click", async () => {
    const btn = $("copyLink"), input = $("shareLink");
    try { await navigator.clipboard.writeText(input.value); }
    catch { input.focus(); input.select(); try { document.execCommand("copy"); } catch { /* elle kopyalanır */ } }
    btn.textContent = t("copied");
    setTimeout(() => { btn.textContent = t("copyLink"); }, 1500);
  });
  $("printKey").addEventListener("click", () => window.print());

  QBPDF.bindButton($("pdfSheets"), () => ({
    sheets: current.rows.map((row) => ({ student: row.student, code: QB.codeLabel(current.code, current.ver), items: row.items })),
    includeKey: $("pdfKey").checked,
    filename: `${QBPDF.slug(current.code)}_${current.rows.length}.pdf`,
  }), $("pdfStatus"));

  // --- Yazdırılabilir sınav kâğıtları -----------------------------------------
  $("printSheets").addEventListener("click", () => {
    if (!current) return;
    const lang = UI.lang;
    const area = $("printArea");
    area.innerHTML = "";
    for (const row of current.rows) {
      const ol = el("ol", { class: "questions" });
      for (const inst of row.items) {
        const li = el("li", { class: "q" });
        const body = el("div", { class: "q-body" });
        li.append(el("div", { class: "q-top" }, el("span", { class: "q-num" }), body));
        if (inst.error) { body.append(el("p", { class: "error" }, inst.error)); ol.append(li); continue; }
        body.append(el("div", { class: "q-text", html: QB.render(inst, lang) }));
        if (inst.type === "yazili") {
          li.append(UI.yaziliParts(inst, 0, lang, { locked: true, name: "pr" + Math.random().toString(36).slice(2, 7) }));
        } else if (inst.choices) {
          li.append(UI.choiceList(inst, lang));
        } else {
          const unit = QB.unitFor(inst, lang);
          li.append(el("div", { class: "open" }, el("span", {}, t("answerLabel") + ": ______________ " + (unit || ""))));
        }
        ol.append(li);
      }
      area.append(el("section", { class: "sheet" },
        el("div", { class: "sheet-head" },
          el("span", {}, `${t("sheetName")}: ${row.student}`),
          el("span", {}, `${t("sheetCode")}: ${QB.codeLabel(current.code, current.ver)}`)),
        ol));
    }
    document.body.classList.add("printing-sheets");
    window.print();
  });
  window.addEventListener("afterprint", () => document.body.classList.remove("printing-sheets"));

  // Açık uçlu soru için öğretmen anahtarı: bölüm cevapları, örnek cevap ve rubrik
  function yaziliKey(inst, lang) {
    const ol = el("ol", { class: "key-parts" });
    inst.tpl.parts.forEach((pt, i) => {
      const li = el("li", {}, el("b", {}, QB.PART_LETTERS[i] + ") "), el("span", { class: "muted small" }, `(${t("pts", { n: QB.partPoints(inst.tpl, i) })}) `));
      if (pt.kind !== "text") {
        li.append(el("span", { class: "ans" }, QB.partAnswer(inst, i, lang)));
        const sol = QB.partSolution(inst, i, lang);
        if (sol) li.append(el("div", { class: "model small" }, el("b", {}, t("mebSolution") + ": "), el("span", { html: sol })));
      }
      else {
        li.append(el("div", { class: "model small" }, el("b", {}, t("modelAnswer") + ": "), el("span", { html: QB.partModel(inst, i, lang) })));
        const ul = el("ul", { class: "rubric-list small" });
        QB.partRubric(inst, i, lang).forEach((r) => ul.append(el("li", {}, el("span", { html: r.text }), el("span", { class: "part-pts" }, t("pts", { n: r.points })))));
        li.append(el("div", { class: "small muted" }, t("rubricTitle")), ul);
      }
      ol.append(li);
    });
    return ol;
  }

  // --- Şablon önizleme --------------------------------------------------------
  // Yüzlerce şablonun hepsini birden çizmek telefonda sayfayı kilitliyordu (#9):
  // sınıf/konu/zorluk/arama süzgeci ve sayfa sayfa (PAGE kadar) tembel çizim.
  const PAGE = 10;
  let roll = 0;
  let matches = []; // süzgece uyan şablonlar
  let shown = 0;    // çizilen kart sayısı
  $("reroll").addEventListener("click", () => { roll++; renderPreview(true); });

  function fillSelect(sel, opts) {
    const keep = sel.value;
    sel.innerHTML = "";
    sel.append(el("option", { value: "" }, t("allSubjects")));
    for (const [v, label] of opts) sel.append(el("option", { value: v }, label));
    sel.value = opts.some(([v]) => v === keep) ? keep : "";
  }
  // Önizleme seçilen sınıfın (ya da "tüm sınıflar"da hepsinin) sorularına bakar: önce onları indir
  function withPreviewBank(fn) {
    if (!$("pvGrade").options.length) fillSelect($("pvGrade"), QB.GROUPS.map((g) => [g, UI.gradeName(g)]));
    const g = $("pvGrade").value;
    qbSinifYukle(g ? [g] : "hepsi", fn);
  }
  let pvFilled = false;
  function renderPreviewFilters() {
    pvFilled = true;
    fillSelect($("pvGrade"), QB.GROUPS.map((g) => [g, UI.gradeName(g)]));
    const pool = $("pvGrade").value ? QB.poolFor($("pvGrade").value) : QB.active().filter((x) => x.subject === QB.subject());
    fillSelect($("pvTopic"), UI.topicKeys(pool).map((k) => [k, UI.topicName(k)]));
    const have = new Set(pool.map(QB.levelOf));
    fillSelect($("pvLevel"), [1, 2, 3].filter((lv) => have.has(lv)).map((lv) => [String(lv), UI.levelName(lv)]));
  }
  function metaOf(tpl) {
    const mg = QB.maarifGrade(tpl);
    return [UI.topicName(QB.topicOf(tpl)), mg ? t("grade", { g: mg }) : t("notInMaarif"), UI.levelName(QB.levelOf(tpl)), QB.kindOf(tpl)].filter(Boolean).join(" · ");
  }
  const fold = (s) => String(s).toLocaleLowerCase(UI.lang === "tr" ? "tr" : "en");

  function renderPreview(keep) {
    if (!pvFilled) renderPreviewFilters();
    const g = $("pvGrade").value, tp = $("pvTopic").value, lv = Number($("pvLevel").value);
    const q = fold($("pvSearch").value.trim());
    matches = (g ? QB.poolFor(g) : QB.active().filter((x) => x.subject === QB.subject())).filter((tpl) =>
      (!tp || QB.topicOf(tpl) === tp) &&
      (!lv || QB.levelOf(tpl) === lv) &&
      (!q || fold(tpl.id + " " + metaOf(tpl)).includes(q)));

    const pb = $("problems");
    pb.innerHTML = "";
    if (QB.problems.length) {
      const ul = el("ul", {});
      for (const pr of QB.problems) ul.append(el("li", {}, el("code", {}, pr.id), " — " + pr.message));
      pb.append(el("div", { class: "panel tpl broken" }, el("h3", { class: "error" }, t("problemsTitle")), ul));
    }

    const target = keep ? Math.max(shown, PAGE) : PAGE;
    $("tplList").innerHTML = "";
    shown = 0;
    $("pvNone").hidden = matches.length > 0;
    appendCards(target);
  }

  function appendCards(n) {
    const lang = UI.lang;
    const list = $("tplList");
    const end = Math.min(matches.length, shown + n);
    let first = null;
    for (; shown < end; shown++) {
      const tpl = matches[shown];
      const card = el("div", { class: "panel tpl" });
      const id = el("span", { class: "tpl-id", tabindex: "-1" }, tpl.id);
      card.append(el("div", { class: "tpl-head" }, id, el("span", { class: "muted small" }, metaOf(tpl))));
      const ol = el("ol", { class: "samples" });
      for (let k = 1; k <= 2; k++) {
        try {
          const inst = QB.generate(tpl, `önizleme-${roll}-${k}`);
          const li = el("li", { class: "sample" }, el("div", { class: "q-text", html: QB.render(inst, lang) }));
          if (inst.choices) li.append(UI.choiceList(inst, lang));
          if (inst.type === "yazili") li.append(yaziliKey(inst, lang));
          else {
            li.append(el("div", { class: "ans" }, "→ " + QB.answerString(inst, lang)));
            const sol = UI.solutionBox(inst, lang, false);
            if (sol) li.append(sol);
          }
          ol.append(li);
        } catch (e) {
          card.classList.add("broken");
          ol.append(el("li", { class: "error" }, e.message));
        }
      }
      card.append(ol);
      list.append(card);
      if (!first) first = id;
    }
    $("tplCount").textContent = t("pvShown", { shown, n: matches.length });
    const left = matches.length - shown;
    const more = $("pvMore");
    more.hidden = left <= 0;
    more.textContent = t("pvMore", { k: Math.min(PAGE, left) });
    return first;
  }

  $("pvMore").addEventListener("click", () => {
    const first = appendCards(PAGE);
    // Son sayfada düğme kaybolur; odak boşa düşmesin, yeni ilk karta geçsin
    if (first && $("pvMore").hidden) first.focus();
  });
  // Masaüstünde eski davranış korunur: liste kaydırdıkça kendiliğinden uzar (düğme klavye/yedek yol)
  if ("IntersectionObserver" in window) {
    const near = () => { const b = $("pvMore"); return !b.hidden && !$("panel-preview").hidden && b.getBoundingClientRect().top < innerHeight + 800; };
    const grow = () => { if (!near()) return; appendCards(PAGE); setTimeout(grow, 50); };
    new IntersectionObserver((ents) => { if (ents.some((e) => e.isIntersecting)) grow(); }, { rootMargin: "800px 0px" }).observe($("pvMore"));
  }
  for (const id of ["pvGrade", "pvTopic", "pvLevel"]) $(id).addEventListener("change", () => {
    if (id === "pvGrade") withPreviewBank(() => { renderPreviewFilters(); renderPreview(false); });
    else renderPreview(false);
  });
  let searchTimer = 0;
  $("pvSearch").addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => renderPreview(false), 250);
  });

  UI.onLang(() => {
    renderTopics();
    renderKey();
    if (pvFilled) withPreviewBank(renderPreviewFilters);
    if (!$("panel-preview").hidden) withPreviewBank(() => renderPreview(true));
  });
})();
