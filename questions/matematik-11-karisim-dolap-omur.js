// MATEMATİK · 10-11. sınıf (Maarif MAT.10 Oran ve Yüzde Problemleri, MAT.11 Trigonometri, MAT.11 Üstel ve Logaritmik
// Fonksiyonlar): kaplarda karışım yüzdesi; dönme dolapta kabinin yüksekliği; yarı ömür ve ikiye katlanma (şekilli)
// (#275). Kalıplar TYT/AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her
// kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-11-karisim-dolap-omur.js karışımları gram gram tuz ve su olarak izleyerek, dolabı açıyla
// döndürüp kabin konumunu koordinatla bularak, yarı ömrü dönem dönem yarıya bölerek bağımsız olarak hesaplar.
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
  // kaplar: [{ dolu (0..1), ust, alt, cls }], aralara işaret
  const kaplar = (f, liste, isaretler = [], o = {}) => {
    const n = liste.length, W = 330, kw = 62, kh = 100, ara = (W - n * kw) / (n + 1), y0 = 30, s = f.svg(W, y0 + kh + 50);
    liste.forEach((k, i) => {
      const x = ara + i * (kw + ara), h = kh * k.dolu;
      s.add(f.rect(x, y0 + kh - h, kw, h, k.cls || "liq"), f.polyline([[x, y0], [x, y0 + kh], [x + kw, y0 + kh], [x + kw, y0]], "ln thick"));
      if (k.ust) s.add(f.text(x + kw / 2, y0 - 12, k.ust, { size: 12, cls: "b" }));
      if (k.ic) s.add(f.text(x + kw / 2, y0 + kh - Math.max(h / 2, 12), k.ic, { size: 12, halo: true }));
      if (k.alt) s.add(f.text(x + kw / 2, y0 + kh + 18, k.alt, { size: 12 }));
      if (i < n - 1 && isaretler[i]) s.add(f.text(x + kw + ara / 2, y0 + kh / 2, isaretler[i], { size: 18, cls: "b" }));
    });
    if (o.alt) s.add(f.text(W / 2, y0 + kh + 40, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // dönme dolap: yarıçap r, merkez yüksekliği c; kabin başlangıçta en altta; aci derece kadar döner
  const dolap = (f, r, c, aci, o = {}) => {
    const W = 300, H = 240, yz = 220, k = 170 / (c + r), cx = 140, cy = yz - c * k, R = r * k, t = (aci * Math.PI) / 180;
    const s = f.svg(W, H), kx = cx + R * Math.sin(t), ky = cy + R * Math.cos(t);
    s.add(f.line(10, yz, W - 10, yz, "ln thick"), f.circle(cx, cy, R, "ln"), f.line(cx, cy, cx - 30, yz, "ln"), f.line(cx, cy, cx + 30, yz, "ln"));
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; s.add(f.line(cx, cy, cx + R * Math.cos(a), cy + R * Math.sin(a), "thin"), f.circle(cx + R * Math.cos(a), cy + R * Math.sin(a), 4, "obj")); }
    s.add(f.circle(cx, cy + R, 7, "liq2"), f.circle(cx, cy + R, 7, "ln"));
    if (aci) s.add(f.circle(kx, ky, 8, "liq3"), f.circle(kx, ky, 8, "ln"), f.line(kx, ky, kx, yz, "dash"));
    s.add(f.line(W - 40, yz, W - 40, cy, "thin"), f.text(W - 36, (yz + cy) / 2, o.etC || c + " m", { size: 12, a: "start" }));
    s.add(f.text(cx + R / 2, cy - 6, o.etR || "r = " + r + " m", { size: 11, halo: true }));
    if (o.ust) s.add(f.text(cx, 14, o.ust, { size: 12, cls: "mut" }));
    if (o.etK) s.add(f.text(kx + 12, ky, o.etK, { size: 12, cls: "b", a: "start", halo: true }));
    return s;
  };
  // azalma ya da artma grafiği: noktalar [t, değer]; yatay çizgiler
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const PC = (f, p) => L(f, "%" + p, p + "%", p + " %");
  const grafik = (f, nokta, o = {}) => {
    const W = 320, H = 234, x0 = 50, y0 = 190, xm = Math.max(...nokta.map((p) => p[0])), ym = Math.max(...nokta.map((p) => p[1]));
    const sx = (W - x0 - 30) / xm, sy = (y0 - 30) / ym, X = (t) => x0 + t * sx, Y = (v) => y0 - v * sy, s = f.svg(W, H);
    s.add(f.arrow(x0, y0, W - 12, y0, "thin", 7), f.arrow(x0, y0, x0, 14, "thin", 7), f.text(W - 8, y0 + 28, o.xEt || L(f, "yıl", "years", "Jahre"), { size: 11, cls: "mut", a: "end" }), f.text(x0 + 6, 16, o.yEt || L(f, "kütle (g)", "mass (g)", "Masse (g)"), { size: 11, cls: "mut", a: "start" }));
    const egri = []; const a = nokta[0][1], b = nokta[1][1] / nokta[0][1], h = nokta[1][0] - nokta[0][0];
    for (let i = 0; i <= 60; i++) { const t = (xm * i) / 60; egri.push([X(t), Y(a * Math.pow(b, t / h))]); }
    s.add(f.polyline(egri, "plot"));
    const yY = [], xX = [];
    nokta.forEach(([t, v], i) => {
      s.add(f.dot(X(t), Y(v), 4), f.line(X(t), y0, X(t), Y(v), "dash"), f.line(x0, Y(v), X(t), Y(v), "dash"));
      if (o.etY !== false && (!o.gizle || !o.gizle.includes(i)) && yY.every((y) => Math.abs(y - Y(v)) >= 13)) { yY.push(Y(v)); s.add(f.text(x0 - 6, Y(v), String(v), { size: 10, a: "end" })); }
      if ((!o.gizleX || !o.gizleX.includes(i)) && xX.every((x) => Math.abs(x - X(t)) >= 22)) { xX.push(X(t)); s.add(f.text(X(t), y0 + 14, String(t), { size: 10 })); }
    });
    if (o.soru) { const [t, v] = o.soru; s.add(f.text(X(t) + 8, Y(v) - 8, "?", { size: 13, cls: "b", a: "start" })); }
    return s;
  };

  const SEKIL = {
    "mat-10-karisim-kap": [
      (v, f) => kaplar(f, [{ dolu: 0.5, ust: v.A + " L", ic: PC(f, v.p) }, { dolu: 0.6, ust: v.B + " L", ic: PC(f, v.q), cls: "liq3" }, { dolu: 0.9, ust: v.A + v.B + " L", ic: PC(f, "?"), cls: "liq2" }], ["+", "="]),
      (v, f) => kaplar(f, [{ dolu: 0.5, ust: v.A + " L", ic: PC(f, v.p) }, { dolu: 0.4, ust: v.W + " L", ic: L(f, "su", "water", "Wasser"), cls: "obj" }, { dolu: 0.85, ust: v.A + v.W + " L", ic: PC(f, "?"), cls: "liq2" }], ["+", "="]),
      (v, f) => kaplar(f, [{ dolu: 0.5, ust: v.A + " L", ic: PC(f, v.p) }, { dolu: 0.4, ust: "? L", ic: L(f, "su", "water", "Wasser"), cls: "obj" }, { dolu: 0.85, ic: PC(f, v.r), cls: "liq2" }], ["+", "="]),
      (v, f) => kaplar(f, [{ dolu: 0.7, ust: v.A + " g", ic: PC(f, v.p), alt: L(f, "şekerli su", "sugar water", "Zuckerwasser") }], [], { alt: L(f, "şeker = ? g", "sugar = ? g", "Zucker = ? g") }),
      (v, f) => kaplar(f, [{ dolu: 0.8, ust: v.A + " g", ic: PC(f, v.p) }, { dolu: 0.55, ust: v.A - v.E + " g", ic: PC(f, "?"), cls: "liq2" }], ["→"], { alt: v.E + L(f, " g su buharlaştı", " g water evaporated", " g Wasser verdunstet") }),
    ],
    "mat-11-donme-dolap": [
      (v, f) => dolap(f, v.r, v.c, v.a, { ust: L(f, "kabin en alttan " + v.a + "° döndü", "cabin turned " + v.a + "° from the bottom", "Kabine " + v.a + "° vom tiefsten Punkt gedreht"), etK: "?" }),
      (v, f) => dolap(f, v.r, v.c, (360 * v.t) / v.T, { ust: L(f, "bir tur " + v.T + " dakika", "one turn " + v.T + " min", "eine Runde " + v.T + " min"), etK: L(f, v.t + ". dk", v.t + " min", v.t + " min") }),
      (v, f) => dolap(f, v.r, v.c, 0, { etR: "r = ?", etC: "?", ust: L(f, "en yüksek " + (v.c + v.r) + " m, en alçak " + (v.c - v.r) + " m", "highest " + (v.c + v.r) + " m, lowest " + (v.c - v.r) + " m", "höchstens " + (v.c + v.r) + " m, mindestens " + (v.c - v.r) + " m") }),
      (v, f) => dolap(f, v.r, v.c, 120, { ust: L(f, "bir tur " + v.T + " dakika", "one turn " + v.T + " min", "eine Runde " + v.T + " min") }),
      (v, f) => dolap(f, v.r, v.c, 0, { ust: L(f, "bir tur " + v.T + " dakika", "one turn " + v.T + " min", "eine Runde " + v.T + " min") }),
    ],
    "mat-11-yari-omur": [
      (v, f) => grafik(f, Array.from({ length: v.n + 1 }, (_, i) => [i * v.h, v.m0 / Math.pow(2, i)]), { gizle: [v.n], soru: [v.n * v.h, v.m0 / Math.pow(2, v.n)] }),
      (v, f) => grafik(f, Array.from({ length: v.n + 1 }, (_, i) => [i * v.h, v.m0 / Math.pow(2, i)]), { gizleX: [v.n], soru: [v.n * v.h, v.m0 / Math.pow(2, v.n)] }),
      (v, f) => grafik(f, [[0, v.m0], [v.h, v.m0 / 2], [2 * v.h, v.m0 / 4]], { gizleX: [1] }),
      (v, f) => grafik(f, Array.from({ length: v.n + 1 }, (_, i) => [i * v.d, v.N0 * Math.pow(2, i)]), { xEt: L(f, "dakika", "min", "min"), yEt: L(f, "bakteri", "bacteria", "Bakterien"), gizle: [v.n], soru: [v.n * v.d, v.N0 * Math.pow(2, v.n)] }),
      (v, f) => grafik(f, Array.from({ length: v.n + 1 }, (_, i) => [i * v.d, Math.pow(2, i)]), { xEt: L(f, "saat", "hours", "Stunden"), yEt: L(f, "kat", "times", "fach"), gizleX: [v.n], soru: [v.n * v.d, Math.pow(2, v.n)] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", ...t }));

  // ---------- 1) Karışım kapları ----------
  add({
    id: "mat-10-karisim-kap", topic: "mat-problemler", grade: 10, level: 2,
    ...K({ A: { min: 2, max: 10 }, B: { min: 2, max: 10 }, p: { values: [10, 20, 30, 40, 50] }, q: { values: [5, 10, 15, 20, 25, 30] }, x: "(A * p + B * q) / (A + B)", d1: "(p + q) / 2", d2: "p + q", d3: "(A * q + B * p) / (A + B)", d4: "(A * p + B * q) / 10" }, ["(A * p + B * q) % (A + B) == 0", "p != q", "A != B"],
      T("Şekilde {A} litre %{p} tuzlu su ile {B} litre %{q} tuzlu su karıştırılıyor. Elde edilen karışımın tuz oranı yüzde kaçtır?",
        "{A} litres of {p}% salt water are mixed with {B} litres of {q}% salt water. What is the salt percentage of the mixture?",
        "{A} Liter Salzwasser mit {p} % werden mit {B} Litern Salzwasser mit {q} % gemischt. Wie viel Prozent Salz enthält die Mischung?"),
      S(["Tuz miktarları: {A} · {p}/100 = {=A*p/100} ve {B} · {q}/100 = {=B*q/100}.", "Toplam tuz {=(A*p+B*q)/100}, toplam karışım {=A+B} litre.", "Oran = {=(A*p+B*q)/100} ÷ {=A+B} · 100 = %{x}."],
        ["Salt amounts: {A} · {p}/100 = {=A*p/100} and {B} · {q}/100 = {=B*q/100}.", "Total salt {=(A*p+B*q)/100}, total mixture {=A+B} litres.", "Share = {=(A*p+B*q)/100} ÷ {=A+B} · 100 = {x}%."],
        ["Salzmengen: {A} · {p}/100 = {=A*p/100} und {B} · {q}/100 = {=B*q/100}.", "Salz gesamt {=(A*p+B*q)/100}, Mischung {=A+B} Liter.", "Anteil = {=(A*p+B*q)/100} ÷ {=A+B} · 100 = {x} %."]), { unit: "%" }),
    // Kurgular: iki karışımı birleştirme, su ekleyerek seyreltme, hedef orana göre eklenecek su, çözeltideki şeker, buharlaştırma
    scenarios: [
      {},
      K({ A: { min: 2, max: 12 }, W: { min: 1, max: 12 }, p: { values: [10, 20, 30, 40, 50, 60] }, x: "A * p / (A + W)", d1: "p - W", d2: "p * W / (A + W)", d3: "p / 2", d4: "A * p / W" }, ["(A * p) % (A + W) == 0"],
        T("Şekilde {A} litre %{p} şekerli suya {W} litre saf su ekleniyor. Yeni karışımın şeker oranı yüzde kaçtır?",
          "{W} litres of pure water are added to {A} litres of {p}% sugar water. What is the sugar percentage of the new mixture?",
          "Zu {A} Litern Zuckerwasser mit {p} % werden {W} Liter reines Wasser gegeben. Wie viel Prozent Zucker enthält die neue Mischung?"),
        S(["Şeker miktarı değişmez: {A} · {p}/100 = {=A*p/100}.", "Yeni karışım {A} + {W} = {=A+W} litre.", "Oran = {=A*p/100} ÷ {=A+W} · 100 = %{x}."],
          ["The sugar stays the same: {A} · {p}/100 = {=A*p/100}.", "The new mixture is {A} + {W} = {=A+W} litres.", "Share = {=A*p/100} ÷ {=A+W} · 100 = {x}%."],
          ["Die Zuckermenge bleibt: {A} · {p}/100 = {=A*p/100}.", "Die neue Mischung hat {A} + {W} = {=A+W} Liter.", "Anteil = {=A*p/100} ÷ {=A+W} · 100 = {x} %."]), { unit: "%" }),
      K({ A: { min: 2, max: 20 }, p: { values: [20, 30, 40, 50, 60] }, r: { values: [10, 15, 20, 25, 30] }, x: "A * (p - r) / r", d1: "A * p / r", d2: "A * (p - r) / 100", d3: "A * r / p", d4: "A + 1" }, ["(A * (p - r)) % r == 0", "p > r", "d4 != x"],
        T("Şekilde {A} litre %{p} tuzlu su vardır. Karışımın tuz oranını %{r} yapmak için kaç litre saf su eklenmelidir?",
          "There are {A} litres of {p}% salt water. How many litres of pure water must be added to bring the salt share down to {r}%?",
          "Es gibt {A} Liter Salzwasser mit {p} %. Wie viele Liter reines Wasser muss man hinzufügen, damit der Salzanteil {r} % beträgt?"),
        S(["Tuz: {A} · {p}/100 = {=A*p/100} litre karşılığı; su eklemek tuzu değiştirmez.", "Eklenen su w olsun: {=A*p/100} ÷ ({A} + w) = {r}/100 ⇒ {A} + w = {=A*p/r}.", "w = {=A*p/r} − {A} = {x} L."],
          ["Salt: {A} · {p}/100 = {=A*p/100}; adding water does not change it.", "Let w be the water added: {=A*p/100} ÷ ({A} + w) = {r}/100 ⇒ {A} + w = {=A*p/r}.", "w = {=A*p/r} − {A} = {x} L."],
          ["Salz: {A} · {p}/100 = {=A*p/100}; Wasser zugeben ändert es nicht.", "Sei w das zugegebene Wasser: {=A*p/100} ÷ ({A} + w) = {r}/100 ⇒ {A} + w = {=A*p/r}.", "w = {=A*p/r} − {A} = {x} L."]), { unit: "L" }),
      K({ A: { values: [200, 250, 300, 400, 500, 600, 800] }, p: { values: [5, 10, 12, 15, 20, 25] }, x: "A * p / 100", d1: "A - A * p / 100", d2: "A * p / 10", d3: "p", d4: "A / p" }, ["d4 != x"],
        T("Şekildeki kapta {A} gram şekerli su vardır ve karışımın %{p} kadarı şekerdir. Kapta kaç gram şeker vardır?",
          "The container holds {A} grams of sugar water, and {p}% of it is sugar. How many grams of sugar are in it?",
          "Im Gefäß sind {A} Gramm Zuckerwasser, davon sind {p} % Zucker. Wie viele Gramm Zucker sind darin?"),
        S(["%{p} = {p}/100.", "Şeker = {A} · {p}/100.", "Şeker = {x} g."],
          ["{p}% = {p}/100.", "Sugar = {A} · {p}/100.", "Sugar = {x} g."],
          ["{p} % = {p}/100.", "Zucker = {A} · {p}/100.", "Zucker = {x} g."]), { unit: "g" }),
      K({ A: { values: [200, 300, 400, 500, 600] }, E: { values: [50, 100, 150, 200, 300] }, p: { values: [6, 9, 10, 12, 15, 18, 20] }, x: "A * p / (A - E)", d1: "p + E / 10", d2: "A * p / (A + E)", d3: "2 * p", d4: "p * E / A" }, ["E < A", "(A * p) % (A - E) == 0", "d3 != x"],
        T("Şekildeki {A} gramlık %{p} tuzlu suyun {E} gramı ısıtılarak buharlaştırılıyor (yalnız su buharlaşır). Kalan karışımın tuz oranı yüzde kaçtır?",
          "{E} grams of the {A} grams of {p}% salt water are boiled off (only water evaporates). What is the salt percentage of what is left?",
          "Von {A} Gramm Salzwasser mit {p} % verdampfen {E} Gramm (nur Wasser verdampft). Wie viel Prozent Salz enthält der Rest?"),
        S(["Tuz: {A} · {p}/100 = {=A*p/100} g; buharlaşmayla azalmaz.", "Kalan karışım: {A} − {E} = {=A-E} g.", "Oran = {=A*p/100} ÷ {=A-E} · 100 = %{x}."],
          ["Salt: {A} · {p}/100 = {=A*p/100} g; evaporation does not remove it.", "Mixture left: {A} − {E} = {=A-E} g.", "Share = {=A*p/100} ÷ {=A-E} · 100 = {x}%."],
          ["Salz: {A} · {p}/100 = {=A*p/100} g; beim Verdampfen bleibt es.", "Restmischung: {A} − {E} = {=A-E} g.", "Anteil = {=A*p/100} ÷ {=A-E} · 100 = {x} %."]), { unit: "%" }),
    ],
  });

  // ---------- 2) Dönme dolap ----------
  const DD = { r: { values: [8, 10, 12, 14, 16, 20] }, b: { min: 1, max: 4 }, c: "r + b" };
  add({
    id: "mat-11-donme-dolap", topic: "mat-trigonometri", grade: 11, level: 2,
    ...K({ ...DD, i: { min: 1, max: 7 }, a: "pick(i, 60, 90, 120, 180, 240, 270, 300)", cv: "pick(i, 0.5, 0, -0.5, -1, -0.5, 0, 0.5)", x: "c - r * cv", d1: "c - r", d2: "2 * c", d3: "r * (1 - cv)", d4: "c - r * cv + r / 2" }, [],
      T("Şekildeki dönme dolabın yarıçapı {r} m'dir ve merkezi yerden {c} m yüksektedir. En alttaki kabin, dolap {a}° döndükten sonra yerden kaç metre yükseklikte olur?",
        "The Ferris wheel has a radius of {r} m and its centre is {c} m above the ground. The cabin starts at the bottom. How high above the ground is it after the wheel turns {a}°?",
        "Das Riesenrad hat den Radius {r} m, sein Mittelpunkt liegt {c} m über dem Boden. Die Kabine startet ganz unten. Wie hoch über dem Boden ist sie, nachdem sich das Rad um {a}° gedreht hat?"),
      S(["En alttaki kabin merkezin {r} m altındadır; θ kadar dönünce merkeze göre yüksekliği −{r} · cos θ olur.", "Yükseklik h = {c} − {r} · cos {a}°.", "h = {x} m."],
        ["At the bottom the cabin is {r} m below the centre; after turning θ its height relative to the centre is −{r} · cos θ.", "Height h = {c} − {r} · cos {a}°.", "h = {x} m."],
        ["Ganz unten liegt die Kabine {r} m unter dem Mittelpunkt; nach der Drehung θ ist ihre Höhe relativ zum Mittelpunkt −{r} · cos θ.", "Höhe h = {c} − {r} · cos {a}°.", "h = {x} m."]), { unit: "m" }),
    // Kurgular: dönme açısından yükseklik, dakikadan yükseklik, en yüksek ve en alçaktan yarıçap, merkezden yüksekte kalma süresi, kabinin hızı
    scenarios: [
      {},
      K({ ...DD, T: { values: [6, 12, 18, 24] }, j: { min: 1, max: 5 }, t: "j * T / 6", cv: "pick(j, 0.5, -0.5, -1, -0.5, 0.5)", x: "c - r * cv", d1: "c + r * cv", d2: "c", d3: "c + r", d4: "r * j / 6" }, ["d2 != x", "d3 != x", "d1 != x", "d4 != d2"],
        T("Şekildeki dönme dolabın yarıçapı {r} m, merkezinin yerden yüksekliği {c} m'dir ve dolap bir turu {T} dakikada tamamlıyor. En alttan binen bir yolcu, binişinden {t} dakika sonra yerden kaç metre yüksektedir?",
          "The Ferris wheel has a radius of {r} m, its centre is {c} m high, and one full turn takes {T} minutes. A rider gets on at the bottom. How high above the ground is the rider {t} minutes later?",
          "Das Riesenrad hat den Radius {r} m, der Mittelpunkt liegt {c} m hoch, eine Umdrehung dauert {T} Minuten. Jemand steigt unten ein. Wie hoch ist die Person {t} Minuten später?"),
        S(["{T} dakikada 360° dönülür; {t} dakikada {t}/{T} · 360° = {=60*j}°.", "h = {c} − {r} · cos {=60*j}°.", "h = {x} m."],
          ["In {T} minutes the wheel turns 360°; in {t} minutes it turns {t}/{T} · 360° = {=60*j}°.", "h = {c} − {r} · cos {=60*j}°.", "h = {x} m."],
          ["In {T} Minuten dreht sich das Rad um 360°; in {t} Minuten um {t}/{T} · 360° = {=60*j}°.", "h = {c} − {r} · cos {=60*j}°.", "h = {x} m."]), { unit: "m" }),
      K({ ...DD, x: "r", d1: "2 * r", d2: "c", d3: "2 * r + b", d4: "r / 2" }, [],
        T("Şekildeki dönme dolapta bir kabinin yerden en yüksek konumu {=c+r} m, en alçak konumu {=c-r} m'dir. Dolabın yarıçapı kaç metredir?",
          "A cabin of the Ferris wheel is at most {=c+r} m and at least {=c-r} m above the ground. What is the radius of the wheel in metres?",
          "Eine Kabine des Riesenrads ist höchstens {=c+r} m und mindestens {=c-r} m über dem Boden. Wie groß ist der Radius in Metern?"),
        S(["En yüksek ile en alçak konum arasındaki fark dolabın çapıdır.", "Çap = {=c+r} − {=c-r} = {=2*r} m.", "Yarıçap = {=2*r} ÷ 2 = {x} m."],
          ["The gap between highest and lowest positions is the diameter.", "Diameter = {=c+r} − {=c-r} = {=2*r} m.", "Radius = {=2*r} ÷ 2 = {x} m."],
          ["Der Unterschied zwischen höchster und tiefster Lage ist der Durchmesser.", "Durchmesser = {=c+r} − {=c-r} = {=2*r} m.", "Radius = {=2*r} ÷ 2 = {x} m."]), { unit: "m" }),
      K({ ...DD, T: { values: [9, 12, 15, 18, 21, 24, 30] }, x: "T / 3", d1: "T / 2", d2: "2 * T / 3", d3: "T / 4", d4: "T / 6" }, [],
        T("Şekildeki dönme dolabın yarıçapı {r} m, merkezinin yüksekliği {c} m'dir ve dolap bir turu {T} dakikada tamamlıyor. Bir turda kabin kaç dakika boyunca yerden {=c+r/2} m'den daha yüksekte kalır?",
          "The Ferris wheel has radius {r} m and its centre is {c} m high; one turn takes {T} minutes. For how many minutes of one turn is a cabin higher than {=c+r/2} m above the ground?",
          "Das Riesenrad hat den Radius {r} m, der Mittelpunkt liegt {c} m hoch; eine Umdrehung dauert {T} Minuten. Wie viele Minuten einer Umdrehung ist eine Kabine höher als {=c+r/2} m?"),
        S(["{=c+r/2} m, merkezin {=r/2} m üstüdür: −{r} · cos θ > {=r/2} ⇒ cos θ &lt; −1/2.", "Bu, 120° &lt; θ &lt; 240° aralığıdır: 120°lik bir yay, turun üçte biri.", "Süre = {T} ÷ 3 = {x} dakika."],
          ["{=c+r/2} m is {=r/2} m above the centre: −{r} · cos θ > {=r/2} ⇒ cos θ &lt; −1/2.", "That is 120° &lt; θ &lt; 240°: an arc of 120°, a third of the turn.", "Time = {T} ÷ 3 = {x} minutes."],
          ["{=c+r/2} m liegt {=r/2} m über dem Mittelpunkt: −{r} · cos θ > {=r/2} ⇒ cos θ &lt; −1/2.", "Das ist 120° &lt; θ &lt; 240°: ein Bogen von 120°, ein Drittel der Umdrehung.", "Zeit = {T} ÷ 3 = {x} Minuten."]), { unit: "dk" }),
      K({ ...DD, T: { values: [2, 3, 4, 5, 6, 8, 10, 12] }, x: "6 * r / T", d1: "3 * r / T", d2: "6 * r", d3: "r / T", d4: "12 * r / T" }, ["(6 * r) % T == 0"],
        T("Şekildeki dönme dolabın yarıçapı {r} m'dir ve dolap bir turu {T} dakikada tamamlıyor. Kabinler dakikada kaç metre yol alır? (π = 3 alınız.)",
          "The Ferris wheel has a radius of {r} m and turns once every {T} minutes. How many metres per minute does a cabin travel? (π = 3)",
          "Das Riesenrad hat den Radius {r} m und dreht sich alle {T} Minuten einmal. Wie viele Meter pro Minute legt eine Kabine zurück? (π = 3)"),
        S(["Bir turda kabin çember çevresi kadar yol alır: 2 · π · {r} = {=6*r} m.", "Bu yol {T} dakikada alınır.", "Hız = {=6*r} ÷ {T} = {x} m/dk."],
          ["In one turn a cabin covers the circumference: 2 · π · {r} = {=6*r} m.", "This takes {T} minutes.", "Speed = {=6*r} ÷ {T} = {x} m/min."],
          ["Bei einer Umdrehung legt die Kabine den Umfang zurück: 2 · π · {r} = {=6*r} m.", "Das dauert {T} Minuten.", "Geschwindigkeit = {=6*r} ÷ {T} = {x} m/min."]), { unit: "m/dk" }),
    ],
  });

  // ---------- 3) Yarı ömür ----------
  add({
    id: "mat-11-yari-omur", topic: "mat-logaritma", grade: 11, level: 2,
    ...K({ n: { min: 2, max: 4 }, h: { values: [5, 8, 10, 20, 30] }, j: { min: 1, max: 5 }, m0: "j * pow(2, n) * 10", x: "m0 / pow(2, n)", d1: "m0 / (2 * n)", d2: "m0 / pow(2, n - 1)", d3: "m0 / pow(2, n + 1)", d4: "m0 - m0 / pow(2, n)" }, ["d1 != x"],
      T("Şekildeki grafik, yarı ömrü {h} yıl olan radyoaktif bir maddenin kütlesini gösteriyor. Başlangıçta {m0} g olan maddeden {=n*h} yıl sonra kaç gram kalır?",
        "The graph shows the mass of a radioactive substance whose half-life is {h} years. It starts at {m0} g. How many grams are left after {=n*h} years?",
        "Die Grafik zeigt die Masse eines radioaktiven Stoffes mit einer Halbwertszeit von {h} Jahren. Zu Beginn sind es {m0} g. Wie viele Gramm sind nach {=n*h} Jahren übrig?"),
      S(["Her {h} yılda kütle yarıya iner.", "{=n*h} yıl = {n} yarı ömür.", "Kalan = {m0} ÷ 2^{n} = {x} g."],
        ["Every {h} years the mass halves.", "{=n*h} years = {n} half-lives.", "Left = {m0} ÷ 2^{n} = {x} g."],
        ["Alle {h} Jahre halbiert sich die Masse.", "{=n*h} Jahre = {n} Halbwertszeiten.", "Rest = {m0} ÷ 2^{n} = {x} g."]), { unit: "g" }),
    // Kurgular: süreden kalan kütle, kalan kütleden süre, grafikten yarı ömür, bakterilerin ikiye katlanması, k kat büyüme süresi
    scenarios: [
      {},
      K({ n: { min: 2, max: 5 }, h: { values: [5, 8, 10, 20, 30] }, j: { min: 1, max: 4 }, m0: "j * pow(2, n) * 10", m: "m0 / pow(2, n)", x: "n * h", d1: "(n - 1) * h", d2: "(n + 1) * h", d3: "h * pow(2, n)", d4: "n + h" }, ["d4 != d1"],
        T("Yarı ömrü {h} yıl olan {m0} g radyoaktif maddeden geriye {m} g kalması için kaç yıl geçmelidir? (Şekildeki grafikte noktalar her yarı ömürde işaretlenmiştir.)",
          "How many years must pass for {m0} g of a radioactive substance with a half-life of {h} years to drop to {m} g? (The points on the graph mark each half-life.)",
          "Wie viele Jahre müssen vergehen, bis von {m0} g eines radioaktiven Stoffes mit {h} Jahren Halbwertszeit nur noch {m} g übrig sind? (Die Punkte markieren jede Halbwertszeit.)"),
        S(["{m0} ÷ {m} = {=pow(2,n)} = 2^{n}: kütle {n} kez yarıya inmiştir.", "Her yarıya iniş {h} yıl sürer.", "Süre = {n} · {h} = {x} yıl."],
          ["{m0} ÷ {m} = {=pow(2,n)} = 2^{n}: the mass has halved {n} times.", "Each halving takes {h} years.", "Time = {n} · {h} = {x} years."],
          ["{m0} ÷ {m} = {=pow(2,n)} = 2^{n}: die Masse hat sich {n}-mal halbiert.", "Jede Halbierung dauert {h} Jahre.", "Zeit = {n} · {h} = {x} Jahre."]), { unit: "yıl" }),
      K({ h: { values: [4, 6, 8, 12, 15, 25] }, j: { min: 1, max: 5 }, m0: "40 * j", x: "h", d1: "2 * h", d2: "h / 2", d3: "h + 2", d4: "3 * h" }, [],
        T("Şekildeki grafikte radyoaktif bir maddenin kütlesi {m0} g'dan {=2*h} yıl sonra {=m0/4} g'a düşmektedir. Bu maddenin yarı ömrü kaç yıldır?",
          "On the graph the mass of a radioactive substance falls from {m0} g to {=m0/4} g in {=2*h} years. What is its half-life in years?",
          "In der Grafik sinkt die Masse eines radioaktiven Stoffes in {=2*h} Jahren von {m0} g auf {=m0/4} g. Wie groß ist die Halbwertszeit in Jahren?"),
        S(["{m0} → {=m0/4}: kütle dörtte birine, yani iki kez yarıya inmiştir.", "İki yarı ömür {=2*h} yıl sürmüştür.", "Yarı ömür = {=2*h} ÷ 2 = {x} yıl."],
          ["{m0} → {=m0/4}: the mass dropped to a quarter, so it halved twice.", "Two half-lives took {=2*h} years.", "Half-life = {=2*h} ÷ 2 = {x} years."],
          ["{m0} → {=m0/4}: die Masse fiel auf ein Viertel, halbierte sich also zweimal.", "Zwei Halbwertszeiten dauerten {=2*h} Jahre.", "Halbwertszeit = {=2*h} ÷ 2 = {x} Jahre."]), { unit: "yıl" }),
      K({ n: { min: 2, max: 5 }, d: { values: [10, 15, 20, 30] }, N0: { values: [50, 100, 200, 300, 500] }, x: "N0 * pow(2, n)", d1: "N0 * 2 * n", d2: "N0 * pow(2, n - 1)", d3: "N0 * pow(2, n + 1)", d4: "N0 + 2 * n" }, ["d1 != x"],
        T("Şekildeki grafikte bir bakteri kolonisi her {d} dakikada iki katına çıkıyor. Başlangıçta {N0} bakteri varsa {=n*d} dakika sonra kaç bakteri olur?",
          "On the graph a colony of bacteria doubles every {d} minutes. If there are {N0} bacteria at first, how many are there after {=n*d} minutes?",
          "In der Grafik verdoppelt sich eine Bakterienkolonie alle {d} Minuten. Zu Beginn sind es {N0}. Wie viele sind es nach {=n*d} Minuten?"),
        S(["{=n*d} dakika = {n} kez {d} dakika: {n} kez ikiye katlanır.", "N = {N0} · 2^{n}.", "N = {x}."],
          ["{=n*d} minutes = {n} times {d} minutes: it doubles {n} times.", "N = {N0} · 2^{n}.", "N = {x}."],
          ["{=n*d} Minuten = {n}-mal {d} Minuten: es verdoppelt sich {n}-mal.", "N = {N0} · 2^{n}.", "N = {x}."])),
      K({ n: { min: 3, max: 6 }, d: { values: [2, 3, 4, 5, 6] }, k: "pow(2, n)", x: "n * d", d1: "k * d", d2: "k / d", d3: "(n + 1) * d", d4: "n + d" }, ["d2 != x", "d4 != x"],
        T("Şekildeki grafikte bir yatırımın değeri her {d} saatte iki katına çıkıyor. Değerin başlangıcın {k} katı olması için kaç saat geçmelidir? (log₂ {k} = {n})",
          "On the graph a quantity doubles every {d} hours. How many hours pass until it is {k} times its starting value? (log₂ {k} = {n})",
          "In der Grafik verdoppelt sich eine Größe alle {d} Stunden. Nach wie vielen Stunden ist sie {k}-mal so groß wie am Anfang? (log₂ {k} = {n})"),
        S(["{k} kat = 2^{n}: değer {n} kez ikiye katlanmalıdır.", "Her katlanma {d} saat sürer.", "Süre = {n} · {d} = {x} saat."],
          ["{k} times = 2^{n}: the value must double {n} times.", "Each doubling takes {d} hours.", "Time = {n} · {d} = {x} hours."],
          ["{k}-fach = 2^{n}: der Wert muss sich {n}-mal verdoppeln.", "Jede Verdopplung dauert {d} Stunden.", "Zeit = {n} · {d} = {x} Stunden."]), { unit: "saat" }),
    ],
  });
})();
