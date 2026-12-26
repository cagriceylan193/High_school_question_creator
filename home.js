// Ana sayfa: örnek sorular (her kart başka bir konudan; matematik ve fizik sırayla) ve ders ders konu kartları
(function () {
  "use strict";
  const { t, el } = UI;
  const $ = (id) => document.getElementById(id);

  // Örnekte gösterilecek konular sırayla döner ("Başka örnek" butonu). Soru dosyaları sayfayı
  // bekletmeden yüklenir (index.html: data-sonra); liste dosyalar gelince dolar (qbHazir).
  let groups = []; // her öğe: bir konunun şekilsiz kalıpları; dersler sırayla (matematik, fizik, …)
  let turn = 0;
  const CARDS = 3;

  function buildPool() {
    const cand = QB.active().filter((x) => !x.figure && ["mc", "open"].includes(QB.kindOf(x)));
    const byTopic = {};
    cand.forEach((x) => { const k = QB.topicOf(x); (byTopic[k] = byTopic[k] || []).push(x); });
    const lists = {};
    UI.topicKeys(cand).forEach((k) => { const s = UI.subjectOfTopic(k); (lists[s] = lists[s] || []).push(byTopic[k]); });
    const order = QB.SUBJECTS.slice().reverse().filter((s) => lists[s]);
    groups = [];
    const n = Math.max(0, ...order.map((s) => lists[s].length));
    for (let i = 0; i < n; i++) order.forEach((s) => { if (lists[s][i]) groups.push(lists[s][i]); });
  }

  function renderDemo() {
    const box = $("demoCards");
    box.innerHTML = "";
    if (!groups.length) return;
    const lang = UI.lang;
    for (let k = 0; k < Math.min(CARDS, groups.length); k++) {
      const i = turn * CARDS + k;
      const g = groups[i % groups.length];
      const tpl = g[Math.floor(i / groups.length) % g.length];
      const key = QB.topicOf(tpl);
      let inst;
      try { inst = QB.generate(tpl, `ornek-${turn}-${k}`); } catch { continue; }
      box.append(el("article", { class: "demo-card" },
        el("p", { class: "demo-student" }, UI.subjectName(UI.subjectOfTopic(key)) + " · " + UI.topicName(key)),
        el("div", { class: "demo-text", html: QB.render(inst, lang, true) }),
        el("p", { class: "demo-answer" }, "→ " + QB.valueString(inst, inst.answer, lang))));
    }
  }

  // Her ders kendi bölümünde (index.html: data-ders); açık olmayan dersin bölümü gizlenir.
  function renderTopics() {
    document.querySelectorAll(".topic-grid[data-ders]").forEach((box) => {
      const ders = box.dataset.ders;
      const section = box.closest("section");
      box.innerHTML = "";
      const keys = UI.topicKeys().filter((k) => UI.subjectOfTopic(k) === ders);
      if (section) section.hidden = !QB.SUBJECTS.includes(ders) || !keys.length;
      for (const key of keys) box.append(topicCard(key, ders));
    });
  }

  function topicCard(key, ders) {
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
    const href = "sorular.html?ders=" + ders + "&konu=" + encodeURIComponent(key) + "&sinif=" + group;
    // Kartta yalnız konu adı görünür (kullanıcı isteği); kalıp/sınıf bilgisi gösterilmez.
    return el("a", { class: "topic-card", href },
      el("span", { class: "topic-name" }, UI.topicName(key)),
      el("span", { class: "topic-arrow", "aria-hidden": "true" }, "→"));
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

  $("demoReroll").addEventListener("click", () => { turn++; renderDemo(); });
  UI.onLang(() => { accentTitle(); if (QB_HAZIR) { renderDemo(); renderTopics(); } });
  accentTitle();
  qbHazir(() => {
    buildPool();
    renderDemo();
    renderTopics();
  });
})();
