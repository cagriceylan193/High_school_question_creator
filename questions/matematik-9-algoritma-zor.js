// MATEMATİK · 9. sınıf (Maarif MAT.9.5 algoritma ve bilişim: liste, tablo, çizge, sözde kod, şifreleme ile
// algoritma tabanlı problemler; çizge teoremleri ve sınıflandırması yoktur), zor düzey: ağırlıklı çizgede en kısa
// yol ve tur; rakam şifrelerini kuralı tersine işleterek çözme; ikili arama ve döngülerde adım sayısı (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-algoritma-zor.js en kısa yolu Dijkstra yöntemiyle bulur,
// şifreleri kuralı ileri yönde deneyerek çözer, ikili aramayı ve döngüleri adım adım çalıştırır.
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
  const grafik = (f, parcalar, o) => {
    const W = 310, H = 240, s = f.svg(W, H), [xa, xb] = o.x, [ya, yb] = o.y, X = (x) => 26 + ((x - xa) / (xb - xa)) * (W - 50), Y = (y) => 22 + ((yb - y) / (yb - ya)) * (H - 54);
    s.add(f.arrow(X(xa), Y(0), X(xb) + 10, Y(0)), f.arrow(X(0), Y(ya), X(0), Y(yb) - 10), f.text(X(xb) + 8, Y(0) + 15, "x", { cls: "mut" }), f.text(X(0) + 8, Y(yb) - 2, "y", { cls: "mut", a: "start" }));
    if (o.tik) { const xs = Math.max(1, Math.ceil((xb - xa) / 12)), ys = Math.max(1, Math.ceil((yb - ya) / 12)); for (let v = Math.ceil(xa); v <= Math.floor(xb); v++) { s.add(f.line(X(v), Y(ya), X(v), Y(yb), "grid")); if (v % xs === 0 && X(v) - X(xa) > 10) s.add(f.text(X(v), Y(ya) + 13, String(v), { size: 10 })); } for (let v = Math.ceil(ya); v <= Math.floor(yb); v++) { s.add(f.line(X(xa), Y(v), X(xb), Y(v), "grid")); if (v % ys === 0 && Y(ya) - Y(v) > 8) s.add(f.text(X(xa) - 4, Y(v) + 4, String(v), { size: 10, a: "end" })); } }
    parcalar.forEach(([g, a, b]) => { let p = []; const bit = () => { if (p.length > 1) s.add(f.polyline(p, "plot")); p = []; }; for (let i = 0; i <= 160; i++) { const x = a + ((b - a) * i) / 160, y = g(x); if (Number.isFinite(y) && y >= ya && y <= yb) p.push([X(x), Y(y)]); else bit(); } bit(); });
    (o.isaret || []).forEach(([x, yz]) => s.add(f.line(X(x), Y(ya), X(x), Y(yb), "dash"), f.text(X(x), Y(0) + 15, yz, { size: 11, halo: true })));
    (o.nokta || []).forEach(([x, y, yz]) => s.add(f.dot(X(x), Y(y), 3.4), f.text(X(x) + 7, Y(y) - 7, yz, { size: 11, a: "start", halo: true })));
    (o.yatay || []).forEach(([y, yz]) => s.add(f.line(X(xa), Y(y), X(xb), Y(y), "dash"), f.text(X(xb) - 2, Y(y) - 6, yz, { size: 11, a: "end", halo: true })));
    (o.kesen || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash"), f.dot(X(x1), Y(y1), 3.4), f.dot(X(x2), Y(y2), 3.4)));
    if (o.not) s.add(f.text(W / 2, H - 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const kutu = (f, satir, o) => {
    const s = f.svg(310, 40 + 26 * satir.length + (o && o.not ? 20 : 0));
    s.add(f.rect(20, 14, 270, 18 + 26 * satir.length, "liq"));
    satir.forEach((t, i) => s.add(f.text(155, 38 + 26 * i, t, { size: 13 })));
    if (o && o.not) s.add(f.text(155, 40 + 26 * satir.length + 8, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const tablo = (f, satirlar) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), w0 = 70, cw = (280 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 15 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 12, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };
  const kisa = (x1, y1, x2, y2, r = 14) => { const L0 = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L0, uy = (y2 - y1) / L0; return [x1 + ux * r, y1 + uy * r, x2 - ux * r, y2 - uy * r]; };
  const NP = { A: [30, 110], B: [110, 40], C: [110, 180], D: [210, 40], E: [210, 180], F: [290, 110] };
  const cizge = (f, kenar, not, vurgu) => {
    const s = f.svg(310, not ? 236 : 220);
    kenar.forEach(([u, w, val]) => { const [x1, y1] = NP[u], [x2, y2] = NP[w]; s.add(f.line(...kisa(x1, y1, x2, y2), "ln")); const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = y1 === y2 ? 0 : (x1 === x2 ? -12 : 0), dy = y1 === y2 ? -7 : 0; s.add(f.text(mx + dx, my + dy + 4, String(val), { size: 12, cls: "b", halo: true })); });
    Object.entries(NP).forEach(([k, [x, y]]) => s.add(f.circle(x, y, 13, vurgu && vurgu.includes(k) ? "liq2" : "liq"), f.circle(x, y, 13, "thin"), f.text(x, y + 4, k, { size: 12, cls: "b" })));
    if (not) s.add(f.text(155, 228, not, { size: 11, cls: "mut" }));
    return s;
  };
  const dortlu = (f, w, not) => {
    const P = { A: [50, 40], B: [260, 40], C: [260, 180], D: [50, 180] }, s = f.svg(310, 236);
    [["A", "B", w.ab, 0, -8], ["B", "C", w.bc, 14, 0], ["C", "D", w.cd, 0, 16], ["D", "A", w.da, -14, 0], ["A", "C", w.ac, -26, -6], ["B", "D", w.bd, 26, -6]].forEach(([u, v2, val, dx, dy]) => { const [x1, y1] = P[u], [x2, y2] = P[v2]; s.add(f.line(...kisa(x1, y1, x2, y2), "ln"), f.text((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy + 4, String(val), { size: 12, cls: "b", halo: true })); });
    Object.entries(P).forEach(([k, [x, y]]) => s.add(f.circle(x, y, 13, "liq"), f.circle(x, y, 13, "thin"), f.text(x, y + 4, k, { size: 12, cls: "b" })));
    s.add(f.text(155, 228, not, { size: 11, cls: "mut" }));
    return s;
  };
  const kutular = (f, deger, alt, not) => {
    const n = deger.length, gp = n > 10 ? 1 : 4, w = Math.min(36, 292 / n - gp), s = f.svg(310, 70 + (alt ? 20 : 0) + (not ? 20 : 0)), x0 = 155 - (n * (w + gp) - gp) / 2;
    deger.forEach((d, i) => { s.add(f.rect(x0 + i * (w + gp), 16, w, 34, d === "?" ? "liq2" : "liq"), f.rect(x0 + i * (w + gp), 16, w, 34, "thin"), f.text(x0 + i * (w + gp) + w / 2, 38, String(d), { size: n > 10 ? 9 : 13, cls: "b" })); if (alt) s.add(f.text(x0 + i * (w + gp) + w / 2, 66, String(alt[i]), { size: 10, cls: "mut" })); });
    if (not) s.add(f.text(155, 66 + (alt ? 20 : 0) + 4, not, { size: 11, cls: "mut" }));
    return s;
  };
  const permF = (f, p, not) => {
    const s = f.svg(310, 190), X = (i) => 40 + i * 46;
    p.forEach((q, i) => { s.add(f.rect(X(i) - 14, 20, 28, 28, "liq"), f.rect(X(i) - 14, 20, 28, 28, "thin"), f.text(X(i), 39, String(i + 1), { size: 12, cls: "b" }), f.rect(X(i) - 14, 130, 28, 28, "liq"), f.rect(X(i) - 14, 130, 28, 28, "thin"), f.text(X(i), 149, String(i + 1), { size: 12, cls: "b" }), f.arrow(X(i), 50, X(q - 1), 126)); });
    s.add(f.text(155, 180, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-cizge-yol": [
      (v, f) => cizge(f, [["A", "B", v.a], ["A", "C", v.b], ["B", "C", v.c], ["B", "D", v.d], ["C", "E", v.e], ["D", "E", v.g], ["D", "F", v.h], ["E", "F", v.k]], L(f, "yürüme süreleri (dk)", "walking times (min)", "Gehzeiten (min)")),
      (v, f) => cizge(f, [["A", "B", v.a], ["A", "C", v.b], ["B", "C", v.c], ["B", "D", v.d], ["C", "E", v.e], ["D", "E", v.g], ["D", "F", v.h], ["E", "F", v.k]], L(f, "C'ye uğranacak (dk)", "must pass C (min)", "über C (min)"), ["C"]),
      (v, f) => cizge(f, [["A", "B", v.a], ["A", "C", v.b], ["B", "C", v.c], ["B", "D", v.d], ["C", "E", v.e], ["D", "E", v.g], ["D", "F", v.h], ["E", "F", v.k]], L(f, "D–F yolu kapanıyor (dk)", "road D–F closes (min)", "Weg D–F gesperrt (min)"), ["D", "F"]),
      (v, f) => dortlu(f, { ab: v.ab, bc: v.bc, cd: v.cd, da: v.da, ac: v.ac, bd: v.bd }, L(f, "uzaklıklar (km)", "distances (km)", "Entfernungen (km)")),
      (v, f) => cizge(f, [["A", "B", v.a], ["A", "C", v.b], ["B", "C", v.c], ["B", "D", v.d], ["C", "E", v.e], ["D", "E", v.g], ["D", "F", v.h], ["E", "F", v.k]], L(f, "biri A'da, biri F'de (dk)", "one at A, one at F (min)", "eine in A, eine in F (min)"), ["A", "F"]),
    ],
    "mat-9-rakam-sifre": [
      (v, f) => kutular(f, [v.c1, v.c2, v.c3, v.c4], null, L(f, "gizlenmiş şifre", "hidden code", "verborgener Code")),
      (v, f) => kutular(f, [v.q1, "?", v.q3, v.q4, v.q5, v.cc], ["·1", "·3", "·1", "·3", "·1", L(f, "kontrol", "check", "Prüf")]),
      (v, f) => permF(f, [[2, 1, 4, 3, 6, 5], [2, 3, 1, 5, 6, 4], [2, 3, 4, 1, 6, 5], [2, 3, 4, 5, 1, 6], [2, 3, 1, 5, 4, 6], [2, 1, 3, 5, 6, 4]][v.jp - 1], L(f, "her basışta haneler okla gösterilen yere geçer", "each press moves digits along the arrows", "bei jedem Druck wandern die Ziffern den Pfeilen nach")),
      (v, f) => kutular(f, [1, v.b5, v.b4, v.b3, v.b2, v.b1, v.b0], [64, 32, 16, 8, 4, 2, 1], L(f, "ikilik kod", "binary code", "Binärcode")),
      (v, f) => kutular(f, String(v.C).split(""), null, L(f, "şifreli sayı; anahtar " + v.kk, "coded number; key " + v.kk, "verschlüsselte Zahl; Schlüssel " + v.kk)),
    ],
    "mat-9-arama-dongu": [
      (v, f) => kutular(f, Array.from({ length: 15 }, (_, i) => v.a0 + v.st * i), Array.from({ length: 15 }, (_, i) => i + 1), L(f, "sıralı liste (altta sıra numarası)", "sorted list (position below)", "sortierte Liste (Position darunter)")),
      (v, f) => kutu(f, ["1, 2, 3, …, " + v.n, L(f, "her adımda ortadaki elemana bakılır", "each step checks the middle element", "jeder Schritt prüft das mittlere Element")], { not: L(f, "sıralı liste", "sorted list", "sortierte Liste") }),
      (v, f) => kutu(f, [L(f, "sayaç ← 0", "counter ← 0", "Zähler ← 0"), L(f, "i = 1, 2, …, " + v.n + " için", "for i = 1, 2, …, " + v.n, "für i = 1, 2, …, " + v.n), L(f, "  j = i, i + 1, …, " + v.n + " için", "  for j = i, i + 1, …, " + v.n, "  für j = i, i + 1, …, " + v.n), L(f, "    sayaç ← sayaç + 1", "    counter ← counter + 1", "    Zähler ← Zähler + 1")]),
      (v, f) => kutu(f, [L(f, "a ← " + v.a0 + ", b ← " + v.b0 + ", adım ← 0", "a ← " + v.a0 + ", b ← " + v.b0 + ", steps ← 0", "a ← " + v.a0 + ", b ← " + v.b0 + ", Schritte ← 0"), L(f, "a < b olduğu sürece:", "while a < b:", "solange a < b:"), "a ← a + " + v.p + ", b ← b + " + v.q, L(f, "adım ← adım + 1", "steps ← steps + 1", "Schritte ← Schritte + 1")]),
      (v, f) => kutu(f, [L(f, "sayı = 1, 2, …, " + v.N + " için", "for number = 1, 2, …, " + v.N, "für Zahl = 1, 2, …, " + v.N), L(f, v.m1 + " ile bölünür ve " + v.m2 + " ile bölünmezse", "if divisible by " + v.m1 + " and not by " + v.m2, "wenn durch " + v.m1 + " teilbar und nicht durch " + v.m2), L(f, "sayıyı yaz", "print the number", "Zahl ausgeben")]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // Çizgenin kenarları ve iki düğüm arasındaki bütün basit yolların uzunluklarından en küçüğü (ifade olarak).
  const KEN = [["A", "B", "a"], ["A", "C", "b"], ["B", "C", "c"], ["B", "D", "d"], ["C", "E", "e"], ["D", "E", "g"], ["D", "F", "h"], ["E", "F", "k"]];
  const UZ = (u, w, haric = []) => {
    const out = [], git = (n, gor, yol) => { if (n === w) { out.push(yol.join(" + ")); return; } KEN.forEach(([p, q, t]) => { if (haric.includes(t)) return; const m = p === n ? q : q === n ? p : null; if (m && !gor.includes(m)) git(m, gor.concat(m), yol.concat(t)); }); };
    git(u, [u], []);
    return out.length === 1 ? "(" + out[0] + ")" : "min(" + out.join(", ") + ")";
  };
  const AGIR = { a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, c: { min: 1, max: 6 }, d: { min: 2, max: 9 }, e: { min: 2, max: 9 }, g: { min: 1, max: 6 }, h: { min: 2, max: 9 }, k: { min: 2, max: 9 } };
  const BUL = "min(" + ["B", "C", "D", "E"].map((X) => "max(" + UZ("A", X) + ", " + UZ("F", X) + ")").join(", ") + ")";

  // ---------- 1) Ağırlıklı çizgede en kısa yol ----------
  add({
    id: "mat-9-cizge-yol", topic: "mat-mantik", level: 3,
    ...K({ ...AGIR, x: UZ("A", "F"), d1: "a + d + h", d2: "b + e + k", d3: "x + 1", d4: "x + 2" }, [],
      T("Şekildeki çizgede düğümler bir parktaki durakları, kenarlardaki sayılar duraklar arasındaki yürüme süresini (dakika) gösteriyor. A durağından F durağına en kısa sürede kaç dakikada gidilir?",
        "In the graph, the vertices are stops in a park and the numbers on the edges are walking times between stops (minutes). What is the shortest time, in minutes, to walk from stop A to stop F?",
        "Im Graphen sind die Knoten Haltepunkte in einem Park, die Zahlen an den Kanten Gehzeiten zwischen ihnen (Minuten). In wie vielen Minuten kommt man am schnellsten von A nach F?"),
      S(["Üst yol A–B–D–F {=a+d+h} dakika, alt yol A–C–E–F {=b+e+k} dakikadır.", "B–C ya da D–E kenarıyla geçiş yapan yollar da tek tek toplanır.", "En küçük toplam {x} dakikadır."],
        ["The upper route A–B–D–F takes {=a+d+h} minutes, the lower route A–C–E–F {=b+e+k}.", "Routes that switch sides along B–C or D–E are added up one by one too.", "The smallest total is {x} minutes."],
        ["Der obere Weg A–B–D–F dauert {=a+d+h} Minuten, der untere A–C–E–F {=b+e+k}.", "Auch die Wege, die über B–C oder D–E die Seite wechseln, werden einzeln addiert.", "Die kleinste Summe ist {x} Minuten."])),
    // Kurgular: en kısa yol, bir duraktan geçme zorunluluğu, bir yol kapanınca uzayan süre, dört adresli en kısa tur, iki kişinin en erken buluşması
    scenarios: [
      {},
      K({ ...AGIR, dAC: UZ("A", "C"), dCF: UZ("C", "F"), x: "dAC + dCF", d1: UZ("A", "F"), d2: "b + e + k", d3: "x + 1", d4: "x + 3" }, [],
        T("Şekildeki çizgede kenarlardaki sayılar duraklar arasındaki yürüme süresini (dakika) gösteriyor. A durağından F durağına giderken C durağındaki bilgi panosuna mutlaka uğranacaktır. Bu yürüyüş en az kaç dakika sürer?",
          "In the graph the edge numbers are walking times between stops (minutes). On the way from A to F one must stop at the notice board at C. What is the least time for this walk in minutes?",
          "Im Graphen geben die Zahlen an den Kanten die Gehzeiten zwischen Haltepunkten (Minuten) an. Auf dem Weg von A nach F muss man an der Infotafel bei C vorbei. Wie viele Minuten dauert dieser Weg mindestens?"),
        S(["Yürüyüş iki parçaya ayrılır: A'dan C'ye ve C'den F'ye.", "A'dan C'ye en kısa süre {dAC}, C'den F'ye en kısa süre {dCF} dakikadır.", "Toplam {dAC} + {dCF} = {x} dakika."],
          ["Split the walk in two: A to C and C to F.", "The shortest time from A to C is {dAC}, from C to F {dCF} minutes.", "Total {dAC} + {dCF} = {x} minutes."],
          ["Man teilt den Weg: von A nach C und von C nach F.", "Am kürzesten dauert A–C {dAC} und C–F {dCF} Minuten.", "Zusammen {dAC} + {dCF} = {x} Minuten."])),
      K({ ...AGIR, ES: UZ("A", "F"), YN: UZ("A", "F", ["h"]), x: "YN - ES", d1: "YN", d2: "h", d3: "x + 1", d4: "2 * x" }, ["x > 0"],
        T("Şekildeki çizgede kenarlardaki sayılar duraklar arasındaki yürüme süresini (dakika) gösteriyor. D ile F arasındaki yol bakım nedeniyle kapanırsa A durağından F durağına en kısa yürüme süresi kaç dakika uzar?",
          "In the graph the edge numbers are walking times between stops (minutes). If the path between D and F is closed for repairs, by how many minutes does the shortest walking time from A to F increase?",
          "Im Graphen geben die Zahlen an den Kanten die Gehzeiten (Minuten) an. Wenn der Weg zwischen D und F wegen Bauarbeiten gesperrt ist, um wie viele Minuten verlängert sich die kürzeste Gehzeit von A nach F?"),
        S(["Kapanmadan önce en kısa süre {ES} dakikadır.", "D–F kenarı kullanılmadan bulunan en kısa süre {YN} dakikadır.", "Uzama {YN} − {ES} = {x} dakika."],
          ["Before the closure the shortest time is {ES} minutes.", "Without the edge D–F the shortest time is {YN} minutes.", "Increase {YN} − {ES} = {x} minutes."],
          ["Vor der Sperrung beträgt die kürzeste Zeit {ES} Minuten.", "Ohne die Kante D–F beträgt sie {YN} Minuten.", "Verlängerung {YN} − {ES} = {x} Minuten."])),
      K({ ab: { min: 3, max: 12 }, bc: { min: 3, max: 12 }, cd: { min: 3, max: 12 }, da: { min: 3, max: 12 }, ac: { min: 4, max: 15 }, bd: { min: 4, max: 15 }, T1: "ab + bc + cd + da", T2: "ab + bd + cd + ac", T3: "ac + bc + bd + da", x: "min(T1, T2, T3)", d1: "max(T1, T2, T3)", d2: "T1 + T2 + T3 - max(T1, T2, T3) - min(T1, T2, T3)", d3: "x + 1", d4: "ab + bc + cd" }, ["T1 != T2", "T2 != T3", "T1 != T3"],
        T("Bir kurye A deposundan çıkıp B, C ve D adreslerine birer kez uğrayacak ve A'ya dönecektir. Şekildeki çizgede kenarlardaki sayılar adresler arasındaki uzaklıklardır (km). Kuryenin en kısa turu kaç km olur?",
          "A courier leaves depot A, visits addresses B, C and D once each, and returns to A. The edge numbers in the graph are distances between the places (km). How long, in km, is the shortest tour?",
          "Ein Kurier startet im Lager A, besucht die Adressen B, C und D je einmal und kehrt nach A zurück. Die Zahlen an den Kanten sind Entfernungen (km). Wie lang ist die kürzeste Tour in km?"),
        S(["Dönüş yönü aynı turu verdiğinden yalnız üç farklı tur vardır.", "A–B–C–D–A: {T1}; A–B–D–C–A: {T2}; A–C–B–D–A: {T3} km.", "En kısası {x} km."],
          ["Reversing a tour gives the same tour, so there are only three different tours.", "A–B–C–D–A: {T1}; A–B–D–C–A: {T2}; A–C–B–D–A: {T3} km.", "The shortest is {x} km."],
          ["Eine Tour rückwärts ist dieselbe Tour, also gibt es nur drei verschiedene.", "A–B–C–D–A: {T1}; A–B–D–C–A: {T2}; A–C–B–D–A: {T3} km.", "Die kürzeste ist {x} km."])),
      K({ ...AGIR, x: BUL, d1: UZ("A", "F"), d2: "x + 1", d3: "x + 2", d4: "2 * x" }, [],
        T("İki arkadaştan biri A durağında, diğeri F durağındadır; kenarlardaki sayılar yürüme süreleridir (dakika). İkisi aynı anda yürümeye başlayıp B, C, D ve E duraklarından birinde buluşacak, önce gelen bekleyecektir (şekil). En erken kaç dakika sonra buluşabilirler?",
          "Two friends stand at stops A and F; the edge numbers are walking times (minutes). They start walking at the same moment and will meet at one of the stops B, C, D or E, the first to arrive waiting (figure). After how many minutes at the earliest can they meet?",
          "Zwei Freunde stehen an den Haltepunkten A und F; die Zahlen sind Gehzeiten (Minuten). Sie gehen gleichzeitig los und treffen sich an einem der Haltepunkte B, C, D oder E; wer zuerst ankommt, wartet (Abbildung). Nach wie vielen Minuten können sie sich frühestens treffen?"),
        S(["Her buluşma durağı için iki kişinin en kısa süreleri bulunur; buluşma, uzun olan süre dolunca olur.", "B: {=max(" + UZ("A", "B") + ", " + UZ("F", "B") + ")}, C: {=max(" + UZ("A", "C") + ", " + UZ("F", "C") + ")}, D: {=max(" + UZ("A", "D") + ", " + UZ("F", "D") + ")}, E: {=max(" + UZ("A", "E") + ", " + UZ("F", "E") + ")} dakika.", "En küçüğü {x} dakikadır."],
          ["For each meeting stop find both people's shortest times; they meet when the longer one is over.", "B: {=max(" + UZ("A", "B") + ", " + UZ("F", "B") + ")}, C: {=max(" + UZ("A", "C") + ", " + UZ("F", "C") + ")}, D: {=max(" + UZ("A", "D") + ", " + UZ("F", "D") + ")}, E: {=max(" + UZ("A", "E") + ", " + UZ("F", "E") + ")} minutes.", "The smallest is {x} minutes."],
          ["Für jeden Treffpunkt bestimmt man die kürzesten Zeiten beider; sie treffen sich, wenn die längere vorbei ist.", "B: {=max(" + UZ("A", "B") + ", " + UZ("F", "B") + ")}, C: {=max(" + UZ("A", "C") + ", " + UZ("F", "C") + ")}, D: {=max(" + UZ("A", "D") + ", " + UZ("F", "D") + ")}, E: {=max(" + UZ("A", "E") + ", " + UZ("F", "E") + ")} Minuten.", "Der kleinste Wert ist {x} Minuten."])),
    ],
  });

  // ---------- 2) Rakam şifreleri ----------
  add({
    id: "mat-9-rakam-sifre", topic: "mat-mantik", level: 3,
    ...K({ ju: { min: 1, max: 3 }, u: "pick(ju, 3, 7, 9)", kk: { min: 1, max: 9 }, r1: { min: 1, max: 9 }, r2: { min: 0, max: 9 }, r3: { min: 0, max: 9 }, r4: { min: 1, max: 9 }, c1: "(u * r1 + kk) % 10", c2: "(u * r2 + kk) % 10", c3: "(u * r3 + kk) % 10", c4: "(u * r4 + kk) % 10", x: "1000 * r1 + 100 * r2 + 10 * r3 + r4", d1: "1000 * c1 + 100 * c2 + 10 * c3 + c4", d2: "1000 * ((c1 - kk + 10) % 10) + 100 * ((c2 - kk + 10) % 10) + 10 * ((c3 - kk + 10) % 10) + (c4 - kk + 10) % 10", d3: "1000 * r4 + 100 * r3 + 10 * r2 + r1", d4: "x + 1" }, ["c1 != 0"],
      T("Bir kasanın 4 haneli şifresi şöyle gizleniyor: her rakam {u} ile çarpılıyor, sonuca {kk} ekleniyor ve elde edilen sayının yalnız birler basamağı yazılıyor. Gizlenmiş şifre şekildeki gibi olduğuna göre kasanın asıl şifresi nedir?",
        "A safe's 4-digit code is hidden like this: each digit is multiplied by {u}, {kk} is added, and only the units digit of the result is written down. If the hidden code is as shown, what is the real code?",
        "Der 4-stellige Code eines Tresors wird so verborgen: Jede Ziffer wird mit {u} multipliziert, {kk} wird addiert, und nur die Einerstelle des Ergebnisses wird notiert. Wie lautet der echte Code, wenn der verborgene wie abgebildet ist?"),
      S(["Her gizli rakam için r = 0, 1, …, 9 denenir; ({u} · r + {kk}) sayısının birler basamağı o rakam olmalıdır.", "{u} ile 10 aralarında asal olduğundan her rakam için tek bir r vardır: {c1} → {r1}, {c2} → {r2}, {c3} → {r3}, {c4} → {r4}.", "Asıl şifre {x}."],
        ["For each hidden digit try r = 0, 1, …, 9; the units digit of ({u} · r + {kk}) must be that digit.", "Since {u} and 10 are coprime there is exactly one r each time: {c1} → {r1}, {c2} → {r2}, {c3} → {r3}, {c4} → {r4}.", "The real code is {x}."],
        ["Für jede verborgene Ziffer probiert man r = 0, 1, …, 9; die Einerstelle von ({u} · r + {kk}) muss diese Ziffer sein.", "Da {u} und 10 teilerfremd sind, gibt es jeweils genau ein r: {c1} → {r1}, {c2} → {r2}, {c3} → {r3}, {c4} → {r4}.", "Der echte Code ist {x}."])),
    // Kurgular: çarpıp ekleyerek gizlenen kasa şifresi, kontrol hanesinden silinen hane, yer değiştiren hanelerin başa dönmesi, ikilik kodu çözme, ekleyip ters çevirerek şifrelenen sayı
    scenarios: [
      {},
      K({ q1: { min: 1, max: 9 }, q2: { min: 1, max: 9 }, q3: { min: 0, max: 9 }, q4: { min: 0, max: 9 }, q5: { min: 0, max: 9 }, S0: "q1 + 3 * q2 + q3 + 3 * q4 + q5", cc: "(10 - S0 % 10) % 10", B0: "q1 + q3 + 3 * q4 + q5 + cc", x: "q2", d1: "(q2 + 5) % 10", d2: "(10 - B0 % 10) % 10", d3: "(q2 + 1) % 10", d4: "10 - q2" }, ["d1 > 0", "d2 > 0", "d3 > 0"],
        T("Bir ürün kodunun son hanesi kontrol hanesidir: ilk beş hane sırasıyla 1, 3, 1, 3 ve 1 ile çarpılıp toplanır; kontrol hanesi bu toplama eklenince 10'un katı elde edilir. Şekildeki kodun ikinci hanesi silinmiştir. Bu hane kaçtır?",
          "The last digit of a product code is a check digit: the first five digits are multiplied by 1, 3, 1, 3 and 1 and added; adding the check digit to this sum gives a multiple of 10. The second digit of the code shown has been erased. What is it?",
          "Die letzte Ziffer eines Produktcodes ist eine Prüfziffer: Die ersten fünf Ziffern werden mit 1, 3, 1, 3 und 1 multipliziert und addiert; mit der Prüfziffer ergibt sich ein Vielfaches von 10. Die zweite Ziffer des abgebildeten Codes ist gelöscht. Welche ist es?"),
        S(["Bilinen haneler katsayılarıyla toplanır: {q1} + {q3} + 3 · {q4} + {q5} + {cc} = {B0}.", "Silinen hane a ise {B0} + 3 · a toplamı 10'un katı olmalıdır.", "a = 0, 1, …, 9 denenince a = {x} bulunur."],
          ["Add the known digits with their weights: {q1} + {q3} + 3 · {q4} + {q5} + {cc} = {B0}.", "If the erased digit is a, then {B0} + 3 · a must be a multiple of 10.", "Trying a = 0, 1, …, 9 gives a = {x}."],
          ["Man addiert die bekannten Ziffern mit ihren Gewichten: {q1} + {q3} + 3 · {q4} + {q5} + {cc} = {B0}.", "Ist die gelöschte Ziffer a, muss {B0} + 3 · a ein Vielfaches von 10 sein.", "Probieren von a = 0, 1, …, 9 ergibt a = {x}."])),
      K({ jp: { min: 1, max: 6 }, x: "pick(jp, 2, 3, 4, 5, 6, 6)", d1: "x + 1", d2: "x + 3", d3: "2 * x + 2", d4: "10 * x" }, [],
        T("Bir kilit, 6 haneli kodun hanelerinin yerini her basışta şekildeki oklara göre değiştiriyor: üstteki konumdaki rakam, okun gösterdiği alttaki konuma geçiyor. Kod en az kaç basışta yeniden ilk hâline döner?",
          "Each time a button is pressed, a lock moves the digits of a 6-digit code along the arrows in the figure: the digit in an upper position goes to the lower position its arrow points to. After at least how many presses is the code back to its original form?",
          "Bei jedem Druck verschiebt ein Schloss die Ziffern eines 6-stelligen Codes entlang der Pfeile: Die Ziffer oben wandert an die Stelle unten, auf die ihr Pfeil zeigt. Nach wie vielen Drücken hat der Code frühestens wieder seine Ausgangsform?"),
        S(["Okları izleyince konumlar döngülere ayrılır; uzunlukları {if:jp == 1|2, 2 ve 2|}{if:jp == 2|3 ve 3|}{if:jp == 3|4 ve 2|}{if:jp == 4|5 ve 1|}{if:jp == 5|3, 2 ve 1|}{if:jp == 6|2, 3 ve 1|}.", "Her döngü kendi uzunluğu kadar basışta başa döner; kodun tamamı için hepsinin aynı anda tamamlanması gerekir.", "Döngü uzunluklarının EKOK değeri {x} basıştır."],
          ["Following the arrows splits the positions into cycles of lengths {if:jp == 1|2, 2 and 2|}{if:jp == 2|3 and 3|}{if:jp == 3|4 and 2|}{if:jp == 4|5 and 1|}{if:jp == 5|3, 2 and 1|}{if:jp == 6|2, 3 and 1|}.", "Each cycle returns after as many presses as its length; the whole code needs all of them to finish together.", "The least common multiple of the lengths is {x} presses."],
          ["Folgt man den Pfeilen, zerfallen die Stellen in Zyklen der Längen {if:jp == 1|2, 2 und 2|}{if:jp == 2|3 und 3|}{if:jp == 3|4 und 2|}{if:jp == 4|5 und 1|}{if:jp == 5|3, 2 und 1|}{if:jp == 6|2, 3 und 1|}.", "Jeder Zyklus ist nach so vielen Drücken zurück, wie er lang ist; der ganze Code braucht alle zugleich.", "Das kgV der Längen ist {x} Drücke."])),
      K({ b5: { min: 0, max: 1 }, b4: { min: 0, max: 1 }, b3: { min: 0, max: 1 }, b2: { min: 0, max: 1 }, b1: { min: 0, max: 1 }, b0: { min: 0, max: 1 }, x: "64 + 32 * b5 + 16 * b4 + 8 * b3 + 4 * b2 + 2 * b1 + b0", d1: "1 + 2 * b5 + 4 * b4 + 8 * b3 + 16 * b2 + 32 * b1 + 64 * b0", d2: "1 + b5 + b4 + b3 + b2 + b1 + b0", d3: "x + 1", d4: "x - 1" }, [],
        T("Bir mesajdaki sayılar ikilik sistemde, yalnız 0 ve 1 rakamlarıyla yazılmıştır: haneler sağdan sola doğru 1, 2, 4, 8, … değerlerini taşır ve 1 yazan hanelerin değerleri toplanır (şekil). Şekildeki kod hangi sayıyı gösterir?",
          "The numbers in a message are written in binary, using only the digits 0 and 1: from right to left the places are worth 1, 2, 4, 8, …, and the values of the places holding 1 are added (figure). Which number does the code shown stand for?",
          "Die Zahlen einer Nachricht sind binär, nur mit den Ziffern 0 und 1, geschrieben: Von rechts nach links sind die Stellen 1, 2, 4, 8, … wert, und die Werte der Stellen mit 1 werden addiert (Abbildung). Welche Zahl stellt der abgebildete Code dar?"),
        S(["Her hanenin altındaki değer, o hanede 1 varsa toplama katılır.", "64 + {=32*b5} + {=16*b4} + {=8*b3} + {=4*b2} + {=2*b1} + {b0} toplanır.", "Sayı {x}."],
          ["The value under a place is added if that place holds 1.", "Add 64 + {=32*b5} + {=16*b4} + {=8*b3} + {=4*b2} + {=2*b1} + {b0}.", "The number is {x}."],
          ["Der Wert unter einer Stelle zählt, wenn dort 1 steht.", "Man addiert 64 + {=32*b5} + {=16*b4} + {=8*b3} + {=4*b2} + {=2*b1} + {b0}.", "Die Zahl ist {x}."])),
      K({ s: { min: 150, max: 999 }, kk: { min: 11, max: 49 }, C: "100 * (s % 10) + 10 * (floor(s / 10) % 10) + floor(s / 100)", x: "s - kk", d1: "C - kk", d2: "s", d3: "C + kk", d4: "s + kk" }, ["s % 10 != 0", "C != s", "s - kk >= 100", "C > kk"],
        T("Bir oyunda üç basamaklı bir sayı şöyle şifreleniyor: sayıya anahtar sayı eklenir, sonra toplamın rakamları ters sırayla yazılır. Anahtar {kk} ve şifreli sayı şekildeki gibi olduğuna göre asıl sayı kaçtır?",
          "In a game a three-digit number is encoded like this: the key is added to the number, then the digits of the sum are written in reverse order. If the key is {kk} and the coded number is as shown, what is the original number?",
          "In einem Spiel wird eine dreistellige Zahl so verschlüsselt: Der Schlüssel wird addiert, dann werden die Ziffern der Summe rückwärts geschrieben. Wie lautet die ursprüngliche Zahl, wenn der Schlüssel {kk} ist und die verschlüsselte Zahl wie abgebildet aussieht?"),
        S(["Şifre çözülürken adımlar tersten ve ters işlemle yapılır.", "Önce rakamlar yeniden ters çevrilir: {C} → {s}.", "Sonra anahtar çıkarılır: {s} − {kk} = {x}."],
          ["To decode, undo the steps in reverse order.", "First reverse the digits again: {C} → {s}.", "Then subtract the key: {s} − {kk} = {x}."],
          ["Zum Entschlüsseln macht man die Schritte rückwärts rückgängig.", "Zuerst die Ziffern wieder umdrehen: {C} → {s}.", "Dann den Schlüssel abziehen: {s} − {kk} = {x}."])),
    ],
  });

  // ---------- 3) İkili arama ve döngülerde adım sayısı ----------
  add({
    id: "mat-9-arama-dongu", topic: "mat-mantik", level: 3,
    ...K({ a0: { min: 1, max: 9 }, st: { min: 2, max: 6 }, t: { min: 1, max: 15 }, V: "a0 + st * (t - 1)", m2: "if(t < 8, 4, 12)", m3: "if(t < m2, m2 - 2, m2 + 2)", m4: "if(t < m3, m3 - 1, m3 + 1)", x: "pick(t, 4, 3, 4, 2, 4, 3, 4, 1, 4, 3, 4, 2, 4, 3, 4)", d1: "t", d2: "16 - t", d3: "x + 4", d4: "15" }, ["t != 8"],
      T("Küçükten büyüğe sıralı 15 sayılık listede {V} sayısı ikili arama ile aranıyor: her adımda kalan aralığın ortasındaki sayıya bakılıyor; aranan sayı ondan küçükse sol yarıda, büyükse sağ yarıda aramaya devam ediliyor (şekil). {V} sayısı kaçıncı karşılaştırmada bulunur?",
        "The number {V} is searched for in a sorted list of 15 numbers by binary search: each step looks at the middle of the remaining range and continues in the left half if the target is smaller, in the right half if it is larger (figure). In which comparison is {V} found?",
        "In einer aufsteigend sortierten Liste aus 15 Zahlen wird {V} binär gesucht: Jeder Schritt prüft die Mitte des restlichen Bereichs und sucht links weiter, wenn die gesuchte Zahl kleiner ist, rechts, wenn sie größer ist (Abbildung). Im wievielten Vergleich wird {V} gefunden?"),
      S(["{V} sayısı listenin {t}. sırasındadır.", "Bakılan sıralar: 8{if:x >= 2|, {m2}|}{if:x >= 3|, {m3}|}{if:x >= 4|, {m4}|}.", "Sayı {x}. karşılaştırmada bulunur; baştan tek tek arasaydık {t} karşılaştırma gerekirdi."],
        ["{V} is in position {t} of the list.", "Positions checked: 8{if:x >= 2|, {m2}|}{if:x >= 3|, {m3}|}{if:x >= 4|, {m4}|}.", "It is found in comparison {x}; searching one by one from the start would take {t}."],
        ["{V} steht an Position {t} der Liste.", "Geprüfte Positionen: 8{if:x >= 2|, {m2}|}{if:x >= 3|, {m3}|}{if:x >= 4|, {m4}|}.", "Gefunden im {x}. Vergleich; der Reihe nach wären {t} Vergleiche nötig."])),
    // Kurgular: sıralı listede ikili aramanın karşılaştırma sayısı, ikili aramada en kötü durum, iç içe döngüde sayaç, iki sayaçlı döngüde adım, bölünme koşullu döngüde yazılan sayılar
    scenarios: [
      {},
      K({ jn: { min: 1, max: 8 }, n: "pick(jn, 7, 15, 31, 63, 100, 200, 500, 1000)", x: "pick(jn, 3, 4, 5, 6, 7, 8, 9, 10)", d1: "n", d2: "ceil(n / 2)", d3: "x + 1", d4: "x - 1" }, [],
        T("{n} elemanlı sıralı bir listede ikili arama yapılıyor; her karşılaştırmadan sonra aramaya kalan aralığın yarısında devam ediliyor (şekil). Aranan sayı nerede olursa olsun ya da listede hiç olmasa bile en çok kaç karşılaştırma yapılır?",
          "Binary search is used in a sorted list of {n} elements; after each comparison the search continues in half of the remaining range (figure). Wherever the target is, or even if it is not in the list, at most how many comparisons are made?",
          "In einer sortierten Liste mit {n} Elementen wird binär gesucht; nach jedem Vergleich geht die Suche in einer Hälfte des Restbereichs weiter (Abbildung). Wie viele Vergleiche sind höchstens nötig, egal wo die Zahl steht oder ob sie fehlt?"),
        S(["Her karşılaştırma, kalan eleman sayısını yarıya ya da daha azına indirir.", "{=2^(x-1)} ≤ {n} < {=2^x} olduğundan {=x-1} yarılamadan sonra en çok 1 eleman kalır.", "O elemana da bakılınca en çok {x} karşılaştırma yapılır."],
          ["Each comparison cuts the remaining elements to half or fewer.", "Since {=2^(x-1)} ≤ {n} < {=2^x}, after {=x-1} halvings at most 1 element is left.", "Checking that one too, at most {x} comparisons are made."],
          ["Jeder Vergleich halbiert die restlichen Elemente oder mehr.", "Wegen {=2^(x-1)} ≤ {n} < {=2^x} bleibt nach {=x-1} Halbierungen höchstens 1 Element.", "Mit dessen Prüfung sind es höchstens {x} Vergleiche."])),
      K({ n: { min: 4, max: 15 }, x: "n * (n + 1) / 2", d1: "n * n", d2: "n * (n - 1) / 2", d3: "2 * n", d4: "n * (n + 1)" }, [],
        T("Şekildeki algoritmada dış döngüde i değişkeni 1, 2, …, {n} değerlerini; iç döngüde j değişkeni i, i + 1, …, {n} değerlerini alıyor ve iç döngünün her adımında sayaç 1 artıyor. Algoritma bittiğinde sayacın değeri kaçtır?",
          "In the algorithm shown, the outer loop runs i through 1, 2, …, {n}; the inner loop runs j through i, i + 1, …, {n}, and the counter goes up by 1 at every step of the inner loop. What is the counter's value when the algorithm ends?",
          "Im abgebildeten Algorithmus durchläuft i in der äußeren Schleife 1, 2, …, {n}, in der inneren Schleife durchläuft j die Werte i, i + 1, …, {n}, und bei jedem Schritt der inneren Schleife steigt der Zähler um 1. Welchen Wert hat der Zähler am Ende?"),
        S(["i = 1 iken iç döngü {n} kez, i = 2 iken {=n-1} kez, …, i = {n} iken 1 kez döner.", "Sayaç {n} + {=n-1} + … + 1 olur.", "Toplam {n} · {=n+1} / 2 = {x}."],
          ["For i = 1 the inner loop runs {n} times, for i = 2 {=n-1} times, …, for i = {n} once.", "The counter is {n} + {=n-1} + … + 1.", "Sum {n} · {=n+1} / 2 = {x}."],
          ["Für i = 1 läuft die innere Schleife {n}-mal, für i = 2 {=n-1}-mal, …, für i = {n} einmal.", "Der Zähler ist {n} + {=n-1} + … + 1.", "Summe {n} · {=n+1} / 2 = {x}."])),
      K({ a0: { min: 1, max: 20 }, gap: { min: 10, max: 60 }, q: { min: 1, max: 4 }, dp: { min: 2, max: 5 }, p: "q + dp", b0: "a0 + gap", x: "ceil(gap / dp)", d1: "floor(gap / dp)", d2: "gap", d3: "x + 1", d4: "ceil(gap / p)" }, ["gap % dp != 0"],
        T("Şekildeki algoritmada başta a = {a0} ve b = {b0} değerleri var. a < b olduğu sürece her adımda a değeri {p}, b değeri {q} artırılıyor ve adım sayacı 1 artıyor. Döngü bittiğinde adım sayacı kaçtır?",
          "In the algorithm shown, a = {a0} and b = {b0} at the start. As long as a < b, each step increases a by {p}, b by {q} and the step counter by 1. What is the step counter when the loop ends?",
          "Im abgebildeten Algorithmus ist anfangs a = {a0} und b = {b0}. Solange a < b gilt, wird in jedem Schritt a um {p}, b um {q} und der Schrittzähler um 1 erhöht. Welchen Wert hat der Schrittzähler am Ende?"),
        S(["Her adımda aradaki fark {p} − {q} = {dp} azalır; başta fark {gap}.", "Döngü, fark 0 ya da daha küçük olunca biter: {dp} · adım ≥ {gap}.", "En küçük adım sayısı {x}."],
          ["Each step reduces the gap by {p} − {q} = {dp}; at the start the gap is {gap}.", "The loop stops when the gap is 0 or less: {dp} · steps ≥ {gap}.", "The least number of steps is {x}."],
          ["Jeder Schritt verringert den Abstand um {p} − {q} = {dp}; anfangs ist er {gap}.", "Die Schleife endet, wenn der Abstand 0 oder kleiner ist: {dp} · Schritte ≥ {gap}.", "Die kleinste Schrittzahl ist {x}."])),
      K({ N: { min: 50, max: 200 }, j1: { min: 1, max: 3 }, jt: { min: 1, max: 3 }, m1: "pick(j1, 3, 4, 6)", m2: "m1 * pick(jt, 2, 3, 5)", A1: "floor(N / m1)", A2: "floor(N / m2)", x: "A1 - A2", d1: "A1", d2: "A2", d3: "x + 1", d4: "N - A1" }, ["d3 != d1"],
        T("Şekildeki döngü 1 ile {N} arasındaki sayıları sırayla kontrol ediyor; sayı {m1} ile bölünüyor fakat {m2} ile bölünmüyorsa ekrana yazıyor. Döngü bittiğinde ekrana kaç sayı yazılmış olur?",
          "The loop shown checks the numbers from 1 to {N} in turn; it prints a number if it is divisible by {m1} but not by {m2}. How many numbers have been printed when the loop ends?",
          "Die abgebildete Schleife prüft die Zahlen von 1 bis {N} der Reihe nach; sie gibt eine Zahl aus, wenn sie durch {m1}, aber nicht durch {m2} teilbar ist. Wie viele Zahlen sind am Ende ausgegeben?"),
        S(["1 ile {N} arasında {m1} ile bölünen {A1} sayı vardır.", "{m2} sayısı {m1} sayısının katı olduğundan {m2} ile bölünen {A2} sayının hepsi bunların içindedir.", "Yazılan sayı adedi {A1} − {A2} = {x}."],
          ["From 1 to {N} there are {A1} numbers divisible by {m1}.", "Since {m2} is a multiple of {m1}, all {A2} numbers divisible by {m2} are among them.", "Printed: {A1} − {A2} = {x}."],
          ["Von 1 bis {N} gibt es {A1} durch {m1} teilbare Zahlen.", "Da {m2} ein Vielfaches von {m1} ist, liegen alle {A2} durch {m2} teilbaren darunter.", "Ausgegeben: {A1} − {A2} = {x}."])),
    ],
  });
})();
