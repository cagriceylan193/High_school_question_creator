// Ana sayfa: canlı örnek (aynı şablon, üç öğrenci) ve konu kartları
(function () {
  "use strict";
  const { t, el } = UI;
  const $ = (id) => document.getElementById(id);

  // Örnekte gösterilecek şablonlar sırayla döner ("Başka örnek" butonu). Ana sayfa soru bankasını indirmez:
  // konu kartları ve örnek kalıpların dosyaları konular.js'te (node tools/siniflar.js --yaz üretir); yalnız o
  // birkaç dosya arka planda iner. konular.js yoksa eskisi gibi bütün dosyalar beklenir.
  let pool = [];
  let turn = 0;
  const STUDENTS = [0, 3, 6]; // QB.NAMES listesindeki sıra numaraları

  function renderDemo() {
    const box = $("demoCards");
    box.innerHTML = "";
    if (!pool.length) return;
    const lang = UI.lang;
    const tpl = pool[turn % pool.length];
    STUDENTS.forEach((n, k) => {
      const name = (QB.NAMES[lang] || QB.NAMES.tr)[n];
      let inst;
      try { inst = QB.generate(tpl, `ornek-${turn}-${k}`); } catch { return; }
      box.append(el("article", { class: "demo-card" },
        el("p", { class: "demo-student" }, t("demoStudent", { name })),
        el("div", { class: "demo-text", html: QB.render(inst, lang, true) }),
        el("p", { class: "demo-answer" }, "→ " + QB.valueString(inst, inst.answer, lang))));
    });
  }

  const ANA = globalThis.QB_ANA;
  function topicCard(key, group) {
    const href = "sorular.html?konu=" + encodeURIComponent(key) + "&sinif=" + group;
    // Kartta yalnız konu adı görünür (kullanıcı isteği); kalıp/sınıf bilgisi gösterilmez.
    return el("a", { class: "topic-card", href },
      el("span", { class: "topic-name" }, UI.topicName(key)),
      el("span", { class: "topic-arrow", "aria-hidden": "true" }, "→"));
  }
  function renderTopics() {
    const box = $("topicCards");
    box.innerHTML = "";
    if (ANA) { for (const [key, group] of ANA.konular) box.append(topicCard(key, group)); return; }
    for (const key of UI.topicKeys()) {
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
      box.append(topicCard(key, group));
    }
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
  let ready = false;
  UI.onLang(() => { accentTitle(); if (ANA) renderTopics(); if (ready) { renderDemo(); if (!ANA) renderTopics(); } });
  accentTitle();
  const fill = () => {
    ready = true;
    pool = QB.active().filter((x) => !x.figure && ["mc", "open"].includes(QB.kindOf(x)));
    renderDemo();
    if (!ANA) renderTopics();
  };
  if (ANA) { renderTopics(); qbDosyaYukle(ANA.ornek, fill); } else qbSinifYukle("hepsi", fill);
})();
