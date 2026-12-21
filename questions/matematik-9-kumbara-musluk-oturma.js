// MATEMATİK · 9. ve 10. sınıf (Maarif MAT.9 Denklemler ve Problemler, MAT.10 Sayma): haftalık kumbara birikiminde
// doğrusal artış; musluk ve havuz (birlikte iş) problemleri; sandalye sırasında ve yuvarlak masada oturma planları
// (şekilli) (#282). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu,
// her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-kumbara-musluk-oturma.js kumbarayı hafta hafta sayarak, havuzu dakika dakika doldurarak,
// oturma düzenlerini tek tek listeleyerek bağımsız olarak hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  // haftalık sütunlar: seriler [[değerler], sınıf]; son sütun "?"
  const sutun = (f, seri, o = {}) => {
    const s = f.svg(320, 214), n = seri[0][0].length, m = Math.max(...seri.flatMap((r) => r[0])), gw = 250 / (n + 1), bw = (gw - 10) / seri.length, y0 = 180, sc = 130 / m;
    s.add(f.line(30, y0, 306, y0, "ln"));
    for (let i = 0; i < n; i++) {
      seri.forEach(([d, cls], k) => {
        const x = 40 + i * gw + k * bw, h = d[i] * sc;
        s.add(f.rect(x, y0 - h, bw - 2, h, cls), f.rect(x, y0 - h, bw - 2, h, "ln"), f.text(x + bw / 2 - 1, y0 - h - 8, String(d[i]), { size: 10, cls: "b" }));
      });
      s.add(f.text(40 + i * gw + (gw - 10) / 2, y0 + 13, String(i), { size: 10, cls: "mut" }));
    }
    const xq = 40 + n * gw;
    s.add(f.text(xq - 4, y0 - 20, "…", { size: 14 }), f.text(xq + (gw - 10) / 2 + 4, y0 + 13, o.son || "?", { size: 10, cls: "b" }), f.text(306, y0 + 28, L(f, "hafta", "week", "Woche"), { size: 10, cls: "mut", a: "end" }));
    if (o.alt) s.add(f.text(306, 18, o.alt, { size: 11, cls: "b", a: "end" }));
    return s;
  };
  // doğru grafiği: iki nokta etiketli
  const cizgi = (f, s0, w, h1, h2) => {
    const s = f.svg(320, 214), y0 = 186, x0 = 46, mx = h2 + 1, my = s0 + w * mx, X = (h) => x0 + (h / mx) * 250, Y = (v) => y0 - (v / my) * 160;
    s.add(f.arrow(x0, y0, 312, y0, "thin"), f.arrow(x0, y0, x0, 10, "thin"), f.text(312, y0 + 14, L(f, "hafta", "week", "Woche"), { size: 10, a: "end", cls: "mut" }), f.text(x0 - 6, 14, "TL", { size: 10, a: "end", cls: "mut" }));
    s.add(f.line(X(0), Y(s0), X(mx), Y(s0 + w * mx), "plot"));
    [[h1, s0 + w * h1], [h2, s0 + w * h2]].forEach(([h, v]) => s.add(f.line(X(h), y0, X(h), Y(v), "dash"), f.line(x0, Y(v), X(h), Y(v), "dash"), f.dot(X(h), Y(v)), f.text(X(h), y0 + 13, String(h), { size: 10 }), f.text(x0 - 6, Y(v), String(v), { size: 10, a: "end" })));
    s.add(f.dot(X(0), Y(s0)), f.text(X(0) + 8, Y(s0) - 10, "?", { size: 12, cls: "b", a: "start", halo: true }));
    return s;
  };
  // havuz: musluklar [etiket], gider etiketi
  const havuz = (f, mus, o = {}) => {
    const s = f.svg(320, 214), x = 50, y = 70, w = 220, h = 100, dol = o.dolu || 0.25;
    s.add(f.rect(x, y + h * (1 - dol), w, h * dol, "liq"), f.polyline([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], "ln thick"));
    mus.forEach((et, i) => {
      const mx = x + 40 + i * 120;
      s.add(f.rect(mx - 6, 24, 34, 12, "obj", 3), f.rect(mx - 6, 24, 34, 12, "ln", 3), f.rect(mx - 6, 36, 10, 12, "obj"), f.rect(mx - 6, 36, 10, 12, "ln"), f.line(mx - 1, 50, mx - 1, y + h * (1 - dol) - 2, "dash"));
      s.add(f.text(mx + 34, 30, et, { size: 11, cls: "b", a: "start" }));
    });
    if (o.gider) s.add(f.rect(x + w - 40, y + h, 12, 14, "obj"), f.rect(x + w - 40, y + h, 12, 14, "ln"), f.text(x + w - 22, y + h + 12, o.gider, { size: 11, cls: "b", a: "start" }));
    if (o.oran) s.add(f.text(x + 10, y + h - 10, o.oran, { size: 11, cls: "b", a: "start", halo: true }));
    if (o.alt) s.add(f.text(160, 206, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // sandalye sırası: etiketler dizisi (null boş), vurgu indisleri
  const sira = (f, n, o = {}) => {
    const s = f.svg(320, 130), w = Math.min(40, 280 / n), x0 = 160 - (n * w) / 2;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * w + 4, et = o.et ? o.et[i] : null, vr = o.vurgu && o.vurgu.includes(i);
      s.add(f.rect(x, 50, w - 8, w - 8, vr ? "liq2" : "liq3", 5), f.rect(x, 50, w - 8, w - 8, "ln", 5), f.rect(x, 42, w - 8, 6, "obj", 2));
      if (et) s.add(f.text(x + (w - 8) / 2, 50 + (w - 8) / 2, et, { size: 12, cls: "b" }));
    }
    if (o.kume) s.add(f.rect(o.kume[0], 38, o.kume[1], w + 2, "dash", 6));
    if (o.alt) s.add(f.text(160, 118, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  const masa = (f, n, alt) => {
    const s = f.svg(320, 200), cx = 160, cy = 96, R = 46;
    s.add(f.circle(cx, cy, R, "obj"), f.circle(cx, cy, R, "ln"));
    for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n - Math.PI / 2, x = cx + (R + 22) * Math.cos(a), y = cy + (R + 22) * Math.sin(a); s.add(f.circle(x, y, 11, "liq3"), f.circle(x, y, 11, "ln")); }
    s.add(f.text(160, 192, alt, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-kumbara": [
      (v, f) => sutun(f, [[[0, 1, 2, 3].map((i) => v.s0 + v.w * i), "liq"]], { son: String(v.n), alt: v.n + L(f, ". hafta: ?", " weeks: ?", ". Woche: ?") }),
      (v, f) => sutun(f, [[[0, 1, 2, 3].map((i) => v.s0 + v.w * i), "liq"]], { alt: L(f, "hedef " + v.G + " TL", "goal " + v.G + " TL", "Ziel " + v.G + " TL") }),
      (v, f) => sutun(f, [[[0, 1, 2].map((i) => v.sA + v.wA * i), "liq"], [[0, 1, 2].map((i) => v.sB + v.wB * i), "liq2"]], { alt: L(f, "ne zaman eşit?", "when equal?", "wann gleich?") }),
      (v, f) => sutun(f, [[[0, 1, 2, 3].map((i) => v.s0 - v.w * i), "liq3"]], { alt: L(f, "kalan " + v.r + " TL", "left " + v.r + " TL", "Rest " + v.r + " TL") }),
      (v, f) => cizgi(f, v.s0, v.w, v.h1, v.h2),
    ],
    "mat-9-musluk-havuz": [
      (v, f) => havuz(f, ["A: " + v.a + L(f, " sa", " h", " h"), "B: " + v.b + L(f, " sa", " h", " h")], { alt: L(f, "ikisi birlikte: ?", "both together: ?", "beide zusammen: ?") }),
      (v, f) => havuz(f, ["A: " + v.a + L(f, " sa", " h", " h")], { gider: v.b + L(f, " sa", " h", " h"), alt: L(f, "musluk + gider: ?", "tap + drain: ?", "Hahn + Abfluss: ?") }),
      (v, f) => havuz(f, ["A: " + v.a + L(f, " sa", " h", " h"), "B: ?"], { alt: L(f, "ikisi birlikte " + v.t + " sa", "both together " + v.t + " h", "beide zusammen " + v.t + " h") }),
      (v, f) => havuz(f, ["A: " + v.a + L(f, " sa", " h", " h"), "B: " + v.b + L(f, " sa", " h", " h")], { dolu: 0.45, alt: L(f, "A " + v.h + " sa açık, sonra B", "A open " + v.h + " h, then B", "A " + v.h + " h offen, dann B") }),
      (v, f) => havuz(f, ["A: " + v.a + L(f, " sa", " h", " h"), "B: " + v.b + L(f, " sa", " h", " h")], { dolu: 1 / v.qv, oran: "1/" + v.qv }),
    ],
    "mat-10-oturma-plani": [
      (v, f) => sira(f, v.n, { alt: v.n + L(f, " kişi, " + v.n + " sandalye", " people, " + v.n + " chairs", " Personen, " + v.n + " Stühle") }),
      (v, f) => sira(f, v.n, { et: ["A", "B"], vurgu: [0, 1], alt: L(f, "A ile B yan yana", "A and B side by side", "A und B nebeneinander") }),
      (v, f) => sira(f, v.n, { et: ["A", null, "B"], vurgu: [0, 2], alt: L(f, "A ile B yan yana değil", "A and B not side by side", "A und B nicht nebeneinander") }),
      (v, f) => sira(f, 2 * v.g, { et: Array.from({ length: 2 * v.g }, (_, i) => (i % 2 ? L(f, "E", "B", "J") : L(f, "K", "G", "M"))), vurgu: Array.from({ length: v.g }, (_, i) => 2 * i), alt: L(f, "kız–erkek sırayla", "girls and boys alternate", "Mädchen und Jungen abwechselnd") }),
      (v, f) => masa(f, v.n, L(f, "yuvarlak masa, " + v.n + " kişi", "round table, " + v.n + " people", "runder Tisch, " + v.n + " Personen")),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const HAFTA = { tr: "hafta", en: "weeks", de: "Wochen" };
  const SA = { tr: "saat", en: "h", de: "h" };

  // ---------- 1) Kumbara ----------
  const KB = { s0: { min: 10, max: 80 }, w: { min: 5, max: 30 }, n: { min: 6, max: 20 } };
  add({
    id: "mat-9-kumbara", topic: "mat-problemler", level: 1,
    ...K({ ...KB, x: "s0 + w * n", d1: "w * n", d2: "s0 + w * (n - 1)", d3: "(s0 + w) * n", d4: "s0 + w * (n + 1)" }, [],
      T("Bir öğrencinin kumbarasında başlangıçta {s0} TL vardır ve her hafta kumbaraya {w} TL ekliyor (şekil). {n}. haftanın sonunda kumbarada kaç TL olur?",
        "A student's money box starts with {s0} TL, and {w} TL is added every week (figure). How much is in the box at the end of week {n}, in TL?",
        "In einer Spardose sind anfangs {s0} TL, jede Woche kommen {w} TL dazu (Abbildung). Wie viel ist am Ende von Woche {n} darin, in TL?"),
      S(["Her hafta {w} TL eklenir: {n} haftada {w} · {n} = {=w*n} TL.", "Başlangıçtaki {s0} TL de eklenir.", "Toplam = {s0} + {=w*n} = {x} TL."],
        ["{w} TL is added each week: in {n} weeks {w} · {n} = {=w*n} TL.", "Add the {s0} TL at the start.", "Total = {s0} + {=w*n} = {x} TL."],
        ["Jede Woche kommen {w} TL dazu: in {n} Wochen {w} · {n} = {=w*n} TL.", "Dazu die {s0} TL vom Anfang.", "Gesamt = {s0} + {=w*n} = {x} TL."]), { unit: "TL" }),
    // Kurgular: n hafta sonra, hedefe kaç hafta, iki kumbara eşitlenir, harcayarak azalan, grafikten başlangıç
    scenarios: [
      {},
      K({ ...KB, G: "s0 + w * n", x: "n", d1: "n + 1", d2: "n - 1", d3: "n + 2", d4: "2 * n" }, [],
        T("Kumbarasında {s0} TL bulunan bir öğrenci her hafta {w} TL biriktiriyor (şekil). Kumbaradaki para kaç hafta sonra {G} TL olur?",
          "A student with {s0} TL in a money box saves {w} TL every week (figure). After how many weeks are there {G} TL in the box?",
          "Eine Schülerin mit {s0} TL in der Spardose spart jede Woche {w} TL (Abbildung). Nach wie vielen Wochen sind {G} TL darin?"),
        S(["Biriktirilmesi gereken: {G} − {s0} = {=G-s0} TL.", "Her hafta {w} TL: {=G-s0} ÷ {w}.", "{x} hafta sonra."],
          ["Still to save: {G} − {s0} = {=G-s0} TL.", "{w} TL a week: {=G-s0} ÷ {w}.", "After {x} weeks."],
          ["Noch zu sparen: {G} − {s0} = {=G-s0} TL.", "{w} TL pro Woche: {=G-s0} ÷ {w}.", "Nach {x} Wochen."]), { unit: HAFTA }),
      K({ sB: { min: 5, max: 40 }, fark: { min: 2, max: 8 }, wA: { min: 5, max: 20 }, ek: { min: 2, max: 10 }, wB: "wA + ek", n: { min: 3, max: 10 }, sA: "sB + ek * n", x: "n", d1: "n + 1", d2: "sA - sB", d3: "n + 2", d4: "2 * n" }, [],
        T("İki kardeşten birinin kumbarasında {sA} TL, diğerininkinde {sB} TL vardır. Birincisi her hafta {wA} TL, ikincisi {wB} TL biriktiriyor (şekil). Kaç hafta sonra iki kumbaradaki para eşit olur?",
          "One sibling's money box holds {sA} TL, the other's {sB} TL. The first saves {wA} TL a week, the second {wB} TL (figure). After how many weeks do the boxes hold the same amount?",
          "In einer Spardose sind {sA} TL, in der des Geschwisterkinds {sB} TL. Das erste spart {wA} TL pro Woche, das zweite {wB} TL (Abbildung). Nach wie vielen Wochen ist in beiden gleich viel?"),
        S(["Aradaki fark başta {sA} − {sB} = {=sA-sB} TL.", "Fark her hafta {wB} − {wA} = {=wB-wA} TL kapanır.", "{=sA-sB} ÷ {=wB-wA} = {x} hafta."],
          ["The gap starts at {sA} − {sB} = {=sA-sB} TL.", "It closes by {wB} − {wA} = {=wB-wA} TL every week.", "{=sA-sB} ÷ {=wB-wA} = {x} weeks."],
          ["Der Unterschied ist anfangs {sA} − {sB} = {=sA-sB} TL.", "Er schrumpft jede Woche um {wB} − {wA} = {=wB-wA} TL.", "{=sA-sB} ÷ {=wB-wA} = {x} Wochen."]), { unit: HAFTA, level: 2 }),
      K({ w: { min: 5, max: 25 }, n: { min: 4, max: 15 }, r: { min: 5, max: 40 }, s0: "r + w * n", x: "n", d1: "n + 1", d2: "n - 1", d3: "r", d4: "2 * n" }, ["s0 <= 400"],
        T("Bir öğrencinin kumbarasında {s0} TL vardır. Her hafta kumbaradan {w} TL harcarsa kaç hafta sonra kumbarada {r} TL kalır?",
          "A student's money box holds {s0} TL. Spending {w} TL from it every week, after how many weeks are {r} TL left?",
          "In einer Spardose sind {s0} TL. Wenn jede Woche {w} TL ausgegeben werden, nach wie vielen Wochen sind noch {r} TL übrig?"),
        S(["Harcanacak toplam: {s0} − {r} = {=s0-r} TL.", "Her hafta {w} TL: {=s0-r} ÷ {w}.", "{x} hafta sonra."],
          ["Total to spend: {s0} − {r} = {=s0-r} TL.", "{w} TL a week: {=s0-r} ÷ {w}.", "After {x} weeks."],
          ["Insgesamt auszugeben: {s0} − {r} = {=s0-r} TL.", "{w} TL pro Woche: {=s0-r} ÷ {w}.", "Nach {x} Wochen."]), { unit: HAFTA }),
      K({ s0: { min: 10, max: 80 }, w: { min: 5, max: 25 }, h1: { min: 2, max: 3 }, h2: { min: 5, max: 7 }, y1: "s0 + w * h1", y2: "s0 + w * h2", x: "s0", d1: "w", d2: "y1", d3: "s0 + w", d4: "y2 - y1" }, [],
        T("Bir kumbaradaki paranın haftalara göre değişimi şekildeki doğru ile gösterilmiştir: {h1}. haftada {y1} TL, {h2}. haftada {y2} TL. Başlangıçta kumbarada kaç TL vardı?",
          "The line shows the money in a box week by week: {y1} TL in week {h1} and {y2} TL in week {h2}. How much was in the box at the start, in TL?",
          "Die Gerade zeigt das Geld in einer Spardose Woche für Woche: {y1} TL in Woche {h1} und {y2} TL in Woche {h2}. Wie viel war anfangs darin, in TL?"),
        S(["Haftalık artış: ({y2} − {y1}) ÷ ({h2} − {h1}) = {w} TL.", "{h1}. haftaya kadar {h1} · {w} = {=h1*w} TL eklenmiş.", "Başlangıç = {y1} − {=h1*w} = {x} TL."],
          ["Weekly increase: ({y2} − {y1}) ÷ ({h2} − {h1}) = {w} TL.", "Up to week {h1}, {h1} · {w} = {=h1*w} TL were added.", "Start = {y1} − {=h1*w} = {x} TL."],
          ["Zuwachs pro Woche: ({y2} − {y1}) ÷ ({h2} − {h1}) = {w} TL.", "Bis Woche {h1} kamen {h1} · {w} = {=h1*w} TL dazu.", "Anfang = {y1} − {=h1*w} = {x} TL."]), { unit: "TL", level: 2 }),
    ],
  });

  // ---------- 2) Musluk ve havuz ----------
  const MH = { i: { min: 1, max: 10 }, a: "pick(i, 3, 4, 6, 10, 12, 5, 8, 9, 20, 12)", b: "pick(i, 6, 12, 12, 15, 24, 20, 24, 18, 30, 36)", t: "a * b / (a + b)" };
  add({
    id: "mat-9-musluk-havuz", topic: "mat-problemler", level: 2,
    ...K({ ...MH, x: "t", d1: "(a + b) / 2", d2: "a + b", d3: "t + 1", d4: "b - a" }, [],
      T("Şekildeki havuzu A musluğu tek başına {a} saatte, B musluğu tek başına {b} saatte dolduruyor. Boş havuzu iki musluk birlikte kaç saatte doldurur?",
        "Tap A alone fills the pool in {a} h and tap B alone in {b} h. How many hours do both taps take together to fill the empty pool?",
        "Hahn A füllt das Becken allein in {a} h, Hahn B allein in {b} h. Wie viele Stunden brauchen beide zusammen für das leere Becken?"),
      S(["A saatte havuzun 1/{a}, B ise 1/{b} kadarını doldurur.", "Birlikte bir saatte: 1/{a} + 1/{b} = {=(a+b)/(a*b):k}.", "Süre = 1 ÷ {=(a+b)/(a*b):k} = {x} saat."],
        ["A fills 1/{a} of the pool per hour, B fills 1/{b}.", "Together per hour: 1/{a} + 1/{b} = {=(a+b)/(a*b):k}.", "Time = 1 ÷ {=(a+b)/(a*b):k} = {x} h."],
        ["A füllt pro Stunde 1/{a} des Beckens, B 1/{b}.", "Zusammen pro Stunde: 1/{a} + 1/{b} = {=(a+b)/(a*b):k}.", "Zeit = 1 ÷ {=(a+b)/(a*b):k} = {x} h."]), { unit: SA }),
    // Kurgular: birlikte, musluk ve gider, eksik musluk süresi, önce A sonra B, kısmen dolu havuz
    scenarios: [
      {},
      K({ i: { min: 1, max: 10 }, a: "pick(i, 3, 4, 6, 10, 12, 4, 6, 2, 3, 6)", b: "pick(i, 6, 12, 12, 15, 24, 6, 10, 3, 4, 9)", t2: "a * b / (b - a)", x: "t2", d1: "b - a", d2: "a + b", d3: "t2 / 2", d4: "t2 + a" }, [],
        T("Şekildeki havuzu A musluğu {a} saatte dolduruyor, dipteki gider ise dolu havuzu {b} saatte boşaltıyor. Havuz boşken musluk ve gider birlikte açılırsa havuz kaç saatte dolar?",
          "Tap A fills the pool in {a} h; the drain at the bottom empties a full pool in {b} h. If the tap and the drain are both opened on the empty pool, how many hours does it take to fill?",
          "Hahn A füllt das Becken in {a} h, der Abfluss leert ein volles Becken in {b} h. Wie viele Stunden dauert es, wenn beim leeren Becken Hahn und Abfluss offen sind?"),
        S(["Musluk saatte 1/{a} doldurur, gider 1/{b} boşaltır.", "Net: 1/{a} − 1/{b} = {=(b-a)/(a*b):k}.", "Süre = 1 ÷ {=(b-a)/(a*b):k} = {x} saat."],
          ["The tap fills 1/{a} per hour, the drain empties 1/{b}.", "Net: 1/{a} − 1/{b} = {=(b-a)/(a*b):k}.", "Time = 1 ÷ {=(b-a)/(a*b):k} = {x} h."],
          ["Der Hahn füllt 1/{a} pro Stunde, der Abfluss leert 1/{b}.", "Netto: 1/{a} − 1/{b} = {=(b-a)/(a*b):k}.", "Zeit = 1 ÷ {=(b-a)/(a*b):k} = {x} h."]), { unit: SA }),
      K({ ...MH, x: "b", d1: "a - t", d2: "a + t", d3: "a * t", d4: "2 * b" }, [],
        T("A musluğu şekildeki havuzu tek başına {a} saatte dolduruyor. A ve B muslukları birlikte açıldığında havuz {t} saatte doluyor. B musluğu havuzu tek başına kaç saatte doldurur?",
          "Tap A alone fills the pool in {a} h. With taps A and B open together, it fills in {t} h. How many hours does tap B alone take?",
          "Hahn A füllt das Becken allein in {a} h. Mit A und B zusammen ist es in {t} h voll. Wie viele Stunden braucht Hahn B allein?"),
        S(["Birlikte saatte 1/{t}, A saatte 1/{a} doldurur.", "B saatte: 1/{t} − 1/{a} = {=(a-t)/(a*t):k}.", "B tek başına 1 ÷ {=(a-t)/(a*t):k} = {x} saat."],
          ["Together they fill 1/{t} per hour, A fills 1/{a}.", "B per hour: 1/{t} − 1/{a} = {=(a-t)/(a*t):k}.", "B alone: 1 ÷ {=(a-t)/(a*t):k} = {x} h."],
          ["Zusammen 1/{t} pro Stunde, A allein 1/{a}.", "B pro Stunde: 1/{t} − 1/{a} = {=(a-t)/(a*t):k}.", "B allein: 1 ÷ {=(a-t)/(a*t):k} = {x} h."]), { unit: SA }),
      K({ ...MH, h: { min: 1, max: 9 }, x: "b * (a - h) / a", d1: "b - h", d2: "a - h", d3: "b * h / a", d4: "b * (a - h) / a + h" }, ["h < a", "round(b * (a - h) / a) == b * (a - h) / a", "round(b * h / a) == b * h / a"],
        T("Şekildeki boş havuzu A musluğu {a} saatte, B musluğu {b} saatte dolduruyor. Önce yalnız A musluğu {h} saat açık kalıyor, sonra kapatılıp yalnız B açılıyor. B musluğu havuzu kaç saatte doldurur?",
          "Tap A fills the empty pool in {a} h, tap B in {b} h. First only A is open for {h} h; then it is closed and only B is opened. How many hours does B need to finish filling the pool?",
          "Hahn A füllt das leere Becken in {a} h, Hahn B in {b} h. Zuerst ist nur A {h} h offen, dann wird er geschlossen und nur B geöffnet. Wie viele Stunden braucht B für den Rest?"),
        S(["A, {h} saatte havuzun {h}/{a} kadarını doldurur.", "Kalan: 1 − {h}/{a} = {=(a-h)/a:k}.", "B bunu {=(a-h)/a:k} · {b} = {x} saatte doldurur."],
          ["In {h} h, A fills {h}/{a} of the pool.", "Remaining: 1 − {h}/{a} = {=(a-h)/a:k}.", "B fills that in {=(a-h)/a:k} · {b} = {x} h."],
          ["In {h} h füllt A {h}/{a} des Beckens.", "Rest: 1 − {h}/{a} = {=(a-h)/a:k}.", "B schafft das in {=(a-h)/a:k} · {b} = {x} h."]), { unit: SA, level: 3 }),
      K({ ...MH, qv: { min: 2, max: 4 }, x: "t * (qv - 1) / qv", d1: "t", d2: "t / qv", d3: "t + t / qv", d4: "t * (qv - 1) / qv + 1" }, ["round(t / qv) == t / qv"],
        T("Şekildeki havuzun 1/{qv} kadarı doludur. Havuzu boşken A musluğu {a} saatte, B musluğu {b} saatte dolduruyor. İki musluk birlikte açılırsa havuzun geri kalanı kaç saatte dolar?",
          "1/{qv} of the pool is already full. Starting empty, tap A fills it in {a} h and tap B in {b} h. With both taps open, how many hours does it take to fill the rest?",
          "Das Becken ist zu 1/{qv} gefüllt. Leer füllt es Hahn A in {a} h, Hahn B in {b} h. Wie viele Stunden dauert der Rest mit beiden Hähnen?"),
        S(["Birlikte boş havuzu {a} · {b} ÷ ({a} + {b}) = {t} saatte doldururlar.", "Doldurulacak kısım: 1 − 1/{qv} = {=(qv-1)/qv:k}.", "Süre = {=(qv-1)/qv:k} · {t} = {x} saat."],
          ["Together they fill the empty pool in {a} · {b} ÷ ({a} + {b}) = {t} h.", "Part to fill: 1 − 1/{qv} = {=(qv-1)/qv:k}.", "Time = {=(qv-1)/qv:k} · {t} = {x} h."],
          ["Zusammen füllen sie das leere Becken in {a} · {b} ÷ ({a} + {b}) = {t} h.", "Zu füllen: 1 − 1/{qv} = {=(qv-1)/qv:k}.", "Zeit = {=(qv-1)/qv:k} · {t} = {x} h."]), { unit: SA }),
    ],
  });

  // ---------- 3) Oturma planı ----------
  add({
    id: "mat-10-oturma-plani", topic: "mat-olasilik", grade: 10, level: 1,
    ...K({ n: { min: 4, max: 7 }, x: "fact(n)", d1: "n * n", d2: "fact(n - 1)", d3: "n * (n - 1)", d4: "2 * fact(n - 1)" }, [],
      T("Şekildeki {n} sandalyelik sıraya {n} arkadaş oturacaktır. Kaç farklı biçimde oturabilirler?",
        "{n} friends are to sit on the {n} chairs in a row shown. In how many different ways can they sit?",
        "{n} Freunde setzen sich auf die {n} abgebildeten Stühle in einer Reihe. Auf wie viele Arten geht das?"),
      S(["1. sandalyeye {n}, 2. sandalyeye {=n-1} kişi seçilebilir; böyle devam eder.", "Toplam = {n} · {=n-1} · … · 1 = {n}!.", "{n}! = {x}."],
        ["The 1st chair has {n} choices, the 2nd {=n-1}, and so on.", "Total = {n} · {=n-1} · … · 1 = {n}!.", "{n}! = {x}."],
        ["Für den 1. Stuhl gibt es {n} Möglichkeiten, für den 2. {=n-1} und so weiter.", "Gesamt = {n} · {=n-1} · … · 1 = {n}!.", "{n}! = {x}."])),
    // Kurgular: sıraya oturma, iki kişi yan yana, iki kişi yan yana değil, kız–erkek sırayla, yuvarlak masa
    scenarios: [
      {},
      K({ n: { min: 4, max: 7 }, x: "2 * fact(n - 1)", d1: "fact(n - 1)", d2: "fact(n)", d3: "fact(n) - 2 * fact(n - 1)", d4: "2 * fact(n - 2)" }, [],
        T("{n} arkadaş şekildeki sıraya oturacaktır. A ile B yan yana oturmak istediğine göre kaç farklı oturma düzeni vardır?",
          "{n} friends will sit in the row shown. A and B want to sit side by side. How many seating orders are possible?",
          "{n} Freunde setzen sich in die abgebildete Reihe. A und B wollen nebeneinander sitzen. Wie viele Sitzordnungen gibt es?"),
        S(["A ile B'yi tek bir kişi gibi düşünelim: {=n-1} birim sıralanır, ({=n-1})! = {=fact(n-1)}.", "A ile B kendi aralarında 2 biçimde oturur.", "Toplam = {=fact(n-1)} · 2 = {x}."],
          ["Treat A and B as one unit: {=n-1} units in a row, ({=n-1})! = {=fact(n-1)}.", "A and B can swap places: 2 ways.", "Total = {=fact(n-1)} · 2 = {x}."],
          ["A und B als eine Einheit: {=n-1} Einheiten, ({=n-1})! = {=fact(n-1)}.", "A und B können tauschen: 2 Arten.", "Gesamt = {=fact(n-1)} · 2 = {x}."]), { level: 2 }),
      K({ n: { min: 4, max: 7 }, x: "fact(n) - 2 * fact(n - 1)", d1: "2 * fact(n - 1)", d2: "fact(n)", d3: "fact(n) - fact(n - 1)", d4: "fact(n - 2) * (n - 2)" }, [],
        T("{n} kişilik bir grupta A ile B birbiriyle yan yana oturmak istemiyor. Grup şekildeki tek sıraya kaç farklı biçimde oturabilir?",
          "In a group of {n}, A and B do not want to sit next to each other. In how many ways can the group sit in the single row shown?",
          "In einer Gruppe von {n} Personen wollen A und B nicht nebeneinander sitzen. Auf wie viele Arten kann die Gruppe in der abgebildeten Reihe sitzen?"),
        S(["Tüm düzenler: {n}! = {=fact(n)}.", "A ile B'nin yan yana olduğu düzenler: 2 · ({=n-1})! = {=2*fact(n-1)}.", "Yan yana olmayanlar = {=fact(n)} − {=2*fact(n-1)} = {x}."],
          ["All orders: {n}! = {=fact(n)}.", "Orders with A and B together: 2 · ({=n-1})! = {=2*fact(n-1)}.", "Not together = {=fact(n)} − {=2*fact(n-1)} = {x}."],
          ["Alle Ordnungen: {n}! = {=fact(n)}.", "Mit A und B nebeneinander: 2 · ({=n-1})! = {=2*fact(n-1)}.", "Nicht nebeneinander = {=fact(n)} − {=2*fact(n-1)} = {x}."]), { level: 2 }),
      K({ g: { min: 2, max: 4 }, x: "2 * fact(g) * fact(g)", d1: "fact(g) * fact(g)", d2: "fact(2 * g)", d3: "2 * fact(g)", d4: "4 * fact(g) * fact(g)" }, [],
        T("{g} kız ve {g} erkek öğrenci, şekildeki {=2*g} sandalyelik sıraya kızlar ve erkekler sırayla (yan yana iki kız ya da iki erkek olmadan) oturacaktır. Kaç farklı oturma düzeni vardır?",
          "{g} girls and {g} boys will sit on the {=2*g} chairs shown so that girls and boys alternate (no two girls or two boys next to each other). How many seating orders are there?",
          "{g} Mädchen und {g} Jungen setzen sich auf die {=2*g} abgebildeten Stühle, abwechselnd Mädchen und Junge. Wie viele Sitzordnungen gibt es?"),
        S(["Sıra ya kızla ya da erkekle başlar: 2 seçenek.", "Kızlar kendi yerlerinde {g}!, erkekler de {g}! biçimde dizilir.", "Toplam = 2 · {g}! · {g}! = {x}."],
          ["The row starts with a girl or with a boy: 2 choices.", "The girls can be arranged in {g}! ways in their seats, the boys also in {g}!.", "Total = 2 · {g}! · {g}! = {x}."],
          ["Die Reihe beginnt mit einem Mädchen oder einem Jungen: 2 Möglichkeiten.", "Die Mädchen lassen sich auf ihren Plätzen auf {g}! Arten anordnen, die Jungen ebenso.", "Gesamt = 2 · {g}! · {g}! = {x}."]), { level: 2 }),
      K({ n: { min: 4, max: 7 }, x: "fact(n - 1)", d1: "fact(n)", d2: "fact(n - 2)", d3: "fact(n) / 2", d4: "n * fact(n - 2)" }, [],
        T("{n} arkadaş şekildeki yuvarlak masanın çevresine oturacaktır. Yalnız kişilerin birbirine göre konumu önemli olduğuna göre kaç farklı oturma düzeni vardır?",
          "{n} friends will sit around the round table shown. Only their positions relative to each other matter. How many seating orders are there?",
          "{n} Freunde setzen sich um den abgebildeten runden Tisch. Nur die Lage zueinander zählt. Wie viele Sitzordnungen gibt es?"),
        S(["Döndürmeyle aynı olan düzenler bir sayılır; bir kişiyi sabitleyelim.", "Kalan {=n-1} kişi ({=n-1})! biçimde dizilir.", "({=n-1})! = {x}."],
          ["Arrangements that are rotations of each other count once; fix one person.", "The other {=n-1} can be arranged in ({=n-1})! ways.", "({=n-1})! = {x}."],
          ["Durch Drehen gleiche Anordnungen zählen einmal; eine Person wird festgehalten.", "Die übrigen {=n-1} lassen sich auf ({=n-1})! Arten anordnen.", "({=n-1})! = {x}."])),
    ],
  });
})();
