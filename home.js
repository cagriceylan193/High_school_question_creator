// Ana sayfa: tahtaya bantlanmış örnek soru (gerçek kalıp, şekli motor çizer) ve ders ders konu kartları
(function () {
  "use strict";
  const { t, el } = UI;
  const $ = (id) => document.getElementById(id);

  // Örnek kâğıdı: kısa metinli, şekilli, çoktan seçmeli kalıplar; ders başına sırayla ("Başka örnek").
  // Soru dosyaları sayfayı bekletmeden iner (index.html: data-sonra); sıradaki kalıbın dosyası gelir
  // gelmez çizilir, hepsinin inmesi beklenmez. Listede olmayan kalıp atlanır.
  const ORNEK = {
    fizik: ["fiz-hareket-vt-alan", "fiz-elektrik-paralel", "fiz-kuvvet-iki-blok", "fiz12-momentum-pt-grafik-net-kuvvet", "fiz-optik-golge", "fiz-dalga-yay", "fiz-elektrostatik-dokunma"],
    matematik: ["mat-tyt-cember-daire", "mat-12-integral-ortalama", "mat-10-carkifelek", "mat-11-dogru-eksen-ucgen", "mat-9-venn-uc", "mat-9-ucgen-dis-aci"],
  };
  const turn = { fizik: 0, matematik: 0 };
  let ders = "fizik";
  let shown = null; // { inst, picked }

  function nextDemo() {
    const list = ORNEK[ders];
    for (let i = 0; i < list.length; i++) {
      const n = turn[ders] + i;
      const tpl = QB.templates.find((x) => x.id === list[n % list.length]);
      if (!tpl && !QB_HAZIR) return null; // dosyası henüz inmedi
      if (!tpl) continue;
      try {
        const inst = QB.generate(tpl, "ornek-" + Math.floor(n / list.length));
        if (inst.choices) { turn[ders] = n; return { inst, picked: -1 }; }
      } catch { /* sıradaki kalıba geç */ }
    }
    return null;
  }

  function renderTabs() {
    const subjects = QB.SUBJECTS.filter((s) => ORNEK[s]);
    if (!subjects.includes(ders) && subjects.length) ders = subjects[0];
    $("demoTabs").replaceChildren(...subjects.map((s) => {
      const b = el("button", { type: "button", class: s, "aria-pressed": String(s === ders) }, UI.subjectName(s));
      b.addEventListener("click", () => {
        ders = s;
        shown = null;
        [...$("demoTabs").children].forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        renderDemo();
      });
      return b;
    }));
  }

  function renderDemo() {
    $("demoPaper").parentNode.className = "demo " + ders;
    if (!shown) shown = nextDemo();
    const inst = shown && shown.inst;
    const lang = UI.lang;
    $("demoTopic").className = "demo-topic " + ders;
    $("demoTopic").textContent = inst ? UI.topicName(QB.topicOf(inst.tpl)) : "";
    $("demoText").innerHTML = inst ? QB.render(inst, lang, true) : "";
    // Birimli ya da uzun şıklar iki sütunda, kısa sayılar yan yana: değer ile birimi ayrı satıra düşmesin
    const long = inst && inst.choices.some((c, i) => QB.choiceText(inst, i, lang).length > 5);
    $("demoChoices").classList.toggle("is-long", !!long);
    $("demoChoices").replaceChildren(...(inst ? inst.choices : []).map((c, i) => {
      const b = el("button", { type: "button" },
        el("span", { class: "letter" }, QB.LETTERS[i] + ")"), el("span", { html: QB.choiceHtml(inst, i, lang) }));
      b.addEventListener("click", () => { shown.picked = i; markDemo(); });
      return b;
    }));
    markDemo();
  }

  function markDemo() {
    const res = $("demoResult");
    const inst = shown && shown.inst;
    const picked = shown ? shown.picked : -1;
    if (!inst || picked < 0) {
      res.className = "demo-result";
      res.textContent = inst ? t("demoNote") : "";
      return;
    }
    const right = inst.choices.findIndex((c) => c.correct);
    [...$("demoChoices").children].forEach((b, i) => {
      b.classList.toggle("is-right", i === right);
      b.classList.toggle("is-wrong", i === picked && i !== right);
    });
    res.className = "demo-result " + (picked === right ? "is-ok" : "is-bad");
    res.textContent = picked === right ? t("correct") : t("wrong") + ". " + t("correctIs", { a: QB.LETTERS[right] });
  }

  // Konu simgeleri (32×32): tahtaya çizilmiş gibi tek çizgi. İlk yol tebeşir, ikincisi dersin renginde.
  const yuv = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const SIMGE = {
    bilim: ["M3 20L20 3l9 9L12 29z", "M8 15l3 3M12 11l5 5M16 7l3 3"],
    madde: ["M10 4h12M12 4v9L5 27h22l-7-14V4", "M9 20h14" + yuv(13, 24, 0.8) + yuv(18, 23, 0.8)],
    basinc: ["M2 28h28M8 28V16h16v12", "M16 2v10M12 8.5l4 4 4-4"],
    kaldirma: ["M10 13h12v11H10zM2 19c3-3 5-3 8 0M22 19c3-3 5-3 8 0M4 27c3-3 5-3 8 0s5 3 8 0 5-3 8 0", "M16 10V2M12.5 5.5L16 2l3.5 3.5"],
    isi: ["M13 19V6a3 3 0 0 1 6 0v13a6 6 0 1 1-6 0zM23 6h4M23 11h3M23 16h4", "M16 12v10" + yuv(16, 24, 2)],
    hareket: ["M6 22H3v-6l5-1 4-6h9l4 6 4 1v6h-3M12 22h8M10 15h13", yuv(9, 23, 3) + yuv(23, 23, 3)],
    kuvvet: ["M2 26h28M4 26V12h13v14", "M17 19h12M25 15l4 4-4 4"],
    enerji: ["M2 9c7 0 7 19 14 19S23 18 30 18", yuv(5, 5, 3) + "M11 7c3 2 4 5 5 9M13 14l3 3 2-4"],
    elektrostatik: [yuv(8, 16, 6) + yuv(24, 16, 6), "M5 16h6M21 16h6M24 13v6"],
    elektrik: ["M13 7H4v18h4M24 25h4V7h-9M13 2v10M19 4.5v5", "M8 25l2-4 3 7 3-7 3 7 3-6 2 3"],
    optik: ["M16 3c5 8 5 18 0 26c-5-8-5-18 0-26z", "M2 9h14l14 12M2 23h14L30 11"],
    dalga: ["M2 16h28", "M2 16c3-14 6-14 9 0s6 14 9 0 6-14 9 0"],
    vektor: ["M5 27L10 8M6.5 11L10 7l2.5 4.5M5 27l20-4M21.5 20l4 3-3 3.5", "M5 27L28 6M22 7l6-1-1 6"],
    atis: ["M2 28h28M4 28v-4", "M4 23C10 1 22 1 26 23M22 20l4 4 3-5"],
    momentum: ["M2 26h28" + yuv(10, 19, 7) + yuv(24, 21, 5), "M4 6h14M14 2l4 4-4 4"],
    tork: ["M3 17h26M16 17l-6 11h12z" + yuv(7, 12, 4.5), "M26 3v10M22.5 9.5L26 13l3.5-3.5"],
    elektrikalan: ["M16 8V2M16 24v6M8 16H2M24 16h6M10 10L6 6M22 10l4-4M10 22l-4 4M22 22l4 4", yuv(16, 16, 5) + "M14 16h4M16 14v4"],
    manyetizma: ["M5 28V14a11 11 0 0 1 22 0v14h-7V14a4 4 0 0 0-8 0v14z", "M5 22h7M20 22h7"],
    cembersel: [yuv(16, 16, 12), yuv(24.5, 7.5, 3) + "M16 16l6-6"],
    bhh: ["M5 3h22M16 3v3l-6 2 12 3-12 3 12 3-6 2v2", "M10 21h12v8H10z"],
    modern: ["M3 23h26v6H3zM18 20l4-6" + yuv(24, 10, 3), "M3 3c4 0 1 4 4 4s0 4 4 4 1 4 4 4 1 3 2 5"],
    kutlecekim: [yuv(16, 16, 6), "M10 19C-2 27 4 28 15 21S33 4 22 12" + yuv(27, 24, 2)],
    atom: ["M3 16a13 5 0 1 0 26 0a13 5 0 1 0-26 0M9.5 4.7a13 5 60 1 0 13 22.6a13 5 60 1 0-13-22.6M22.5 4.7a13 5 120 1 0-13 22.6a13 5 120 1 0 13-22.6", yuv(16, 16, 2)],
    "mat-sayilar": ["M3 11l4-3v16M12 12c1-6 8-4 7 1-1 4-7 7-7 11h8", "M23 8h6l-4 6c7 0 6 10-2 10"],
    "mat-rasyonel": ["M13 6l4-3v9M12 23c1-5 8-4 7 0-1 3-6 4-7 7h8", "M6 16.5h20"],
    "mat-problemler": ["M6 3h20v26H6z", "M12 12c0-6 8-5 8 0 0 3-4 3-4 7M16 24v.5"],
    "mat-mutlak": ["M6 4v24M26 4v24", "M11 10l10 12M21 10L11 22"],
    "mat-kumeler": [yuv(12, 16, 9), yuv(20, 16, 9)],
    "mat-fonksiyon": ["M5 3v25h25", "M7 25c9 0 9-18 20-19"],
    "mat-olasilik": ["M5 5h22v22H5z", yuv(11, 11, 1.2) + yuv(21, 21, 1.2) + yuv(16, 16, 1.2) + yuv(21, 11, 1.2) + yuv(11, 21, 1.2)],
    "mat-cebir": ["M4 12l11 15M15 12L4 27", "M19 7c1-5 8-4 7 0-1 3-6 4-7 7h8"],
    "mat-polinom": ["M2 18h28M9 3v26", "M3 28C9-8 14 12 18 20s6 4 10-16"],
    "mat-veri": ["M4 3v25h26", "M9 28v-9h4v9M16 28V8h4v20M23 28V14h4v14"],
    "mat-geometri": ["M3 27h26L11 5z", "M11 5v22M11 23h4v4"],
    "mat-mantik": ["M16 3l9 8-9 8-9-8z", "M16 19v10M12.5 25.5L16 29l3.5-3.5M25 11h5v8"],
    "mat-analitik": ["M2 24h28M8 3v26", "M4 29L28 6" + yuv(18, 15.5, 2)],
    "mat-trigonometri": [yuv(16, 16, 12) + "M2 16h28", "M16 16l8.5-8.5V16"],
    "mat-logaritma": ["M6 3v26M2 24h28", "M9 29C9 13 14 8 29 6"],
    "mat-diziler": ["M3 28h6v-6h7v-7h7V8h6", yuv(6, 21, 1.4) + yuv(12.5, 15, 1.4) + yuv(19.5, 8, 1.4) + yuv(26, 2.5, 1.4)],
    "mat-kati": ["M16 3l11 6v13l-11 7-11-7V9z", "M5 9l11 6 11-6M16 15v14"],
    "mat-analiz": ["M2 28h28M3 24C9 24 9 7 17 7s7 8 12 11", "M11 28V14M15 28V8M19 28V8M23 28V13"],
  };
  function simge(key) {
    const [a, b] = SIMGE[key] || ["M6 6h20v20H6z", "M11 16h10"];
    const box = el("span", { html: `<svg class="topic-icon" aria-hidden="true" viewBox="0 0 32 32" focusable="false"><path d="${a}"/><path class="vurgu" d="${b}"/></svg>` });
    return box.firstChild;
  }

  // Kartlar soru dosyaları inmeden, konu adlarından çizilir (sayfa sonradan kaymaz); dosyalar gelince
  // bağlantıya sınıf eklenir ve sorusu olmayan konu düşer.
  // Her ders kendi bölümünde (index.html: data-ders); açık olmayan dersin bölümü gizlenir.
  function renderTopics() {
    document.querySelectorAll(".topic-grid[data-ders]").forEach((box) => {
      const ders = box.dataset.ders;
      const section = box.closest("section");
      const old = {};
      [...box.children].forEach((a) => { old[a.dataset.konu] = a; });
      const keys = (QB_HAZIR ? UI.topicKeys() : Object.keys(QB_I18N.tr.topics)).filter((k) => UI.subjectOfTopic(k) === ders);
      if (section) section.hidden = !QB.SUBJECTS.includes(ders) || !keys.length;
      Object.keys(old).forEach((k) => { if (!keys.includes(k)) old[k].remove(); });
      for (const key of keys) {
        const a = old[key] || box.appendChild(topicCard(key));
        a.href = topicHref(key, ders);
        a.lastChild.textContent = UI.topicName(key);
      }
    });
  }

  // Kartta yalnız konu adı görünür (kullanıcı isteği); kalıp/sınıf bilgisi gösterilmez.
  function topicCard(key) {
    return el("a", { class: "topic-card", "data-konu": key }, simge(key), el("span", { class: "topic-name" }));
  }

  function topicHref(key, ders) {
    const base = "sorular.html?ders=" + ders + "&konu=" + encodeURIComponent(key);
    if (!QB_HAZIR) return base;
    const tpls = QB.active().filter((x) => QB.topicOf(x) === key);
    // Maarif (2026) programındaki sınıflar; bağlantı konunun en çok sorusu olan sınıfı seçili açar
    const counts = {};
    tpls.forEach((x) => { const g = QB.maarifGrade(x); if (g) counts[g] = (counts[g] || 0) + 1; });
    const grades = Object.keys(counts).map(Number).sort((a, b) => a - b);
    const best = grades.slice().sort((a, b) => counts[b] - counts[a] || a - b)[0];
    let group = best ? String(best) : tpls.some((x) => Number(x.grade) >= 11) ? "ayt" : "tyt";
    // O sınıfta konunun kalıbı çok azsa (ör. Elektrostatik: 11. sınıfta 1, TYT'de 6) en çok kalıbı olanı aç
    const inG = (g) => QB.poolFor(g, "*").filter((x) => QB.topicOf(x) === key).length;
    const most = QB.GROUPS.reduce((a, g) => (inG(g) > inG(a) ? g : a), QB.GROUPS[0]);
    if (inG(group) * 2 < inG(most)) group = most;
    return base + "&sinif=" + group;
  }

  // Başlığın ikinci yarısı (virgülden sonrası) tahtada vurgu rengiyle ve altı çizili yazılır.
  function accentTitle() {
    const h = document.querySelector(".hero .display");
    if (!h) return;
    const txt = h.textContent;
    const i = txt.indexOf(",");
    if (i < 0 || i === txt.length - 1) return;
    h.textContent = txt.slice(0, i + 1) + " ";
    h.append(el("em", {}, txt.slice(i + 1).trim()));
  }

  $("demoReroll").addEventListener("click", () => { turn[ders]++; shown = null; renderDemo(); });
  UI.onLang(() => { accentTitle(); renderTabs(); renderDemo(); renderTopics(); });
  accentTitle();
  renderTabs();
  renderDemo();
  renderTopics();
  // Soru dosyası indikçe: örnek hâlâ boşsa yeniden dene (load olayı kabarcıklanmaz, yakalama aşamasında duyulur)
  const dene = (e) => { if (!shown && e.target.tagName === "SCRIPT") { shown = nextDemo(); if (shown) renderDemo(); } };
  document.addEventListener("load", dene, true);
  qbHazir(() => {
    document.removeEventListener("load", dene, true);
    if (!shown) renderDemo();
    renderTopics();
  });
})();
