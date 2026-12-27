// MATEMATİK · 10. sınıf (Maarif MAT.10.2 iki kategorik değişken; MAT.10.1.2 üçgenin yardımcı elemanları; MAT.10.6 analitik
// inceleme): iki yönlü tabloda koşullu göreli sıklık ve ilişki, kenarortay ve ağırlık merkezi, doğru parçasını oranla bölen
// nokta ve eğim (şekilli). Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-tablo-agirlik-bolen.js tabloyu hücre hücre kurup oranları sayarak,
// üçgeni koordinatlarla kurup kenarortayları ve alanları hesaplayarak, noktaları vektörlerle bularak çözer.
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

  const ucgen = (f, P, ad, o) => {
    const s = f.svg(310, 230);
    s.add(f.poly(P, "liq"));
    P.forEach((p, i) => { const cx = (P[0][0] + P[1][0] + P[2][0]) / 3, cy = (P[0][1] + P[1][1] + P[2][1]) / 3, dx = p[0] - cx, dy = p[1] - cy, d = Math.hypot(dx, dy) || 1; s.add(f.text(p[0] + (dx / d) * 14, p[1] + (dy / d) * 14 + 4, ad[i], { size: 13, cls: "b" })); });
    (o.cizgi || []).forEach(([a, b]) => s.add(f.line(a[0], a[1], b[0], b[1], "dash")));
    (o.nokta || []).forEach(([p, yz, dx, dy]) => s.add(f.dot(p[0], p[1], 3.2), f.text(p[0] + (dx || 8), p[1] + (dy || -6), yz, { size: 12, a: "start", halo: true })));
    (o.etiket || []).forEach(([x, y, yz]) => s.add(f.text(x, y, yz, { size: 12, halo: true })));
    if (o.dik) { const [q, u, w] = o.dik; s.add(f.poly([q, [q[0] + u[0], q[1] + u[1]], [q[0] + u[0] + w[0], q[1] + u[1] + w[1]], [q[0] + w[0], q[1] + w[1]]], "thin")); }
    if (o.not) s.add(f.text(155, 224, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const orta = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const agir = (A, B, C) => [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const sutun = (f, gr, o) => {
    const s = f.svg(310, 234), mx = Math.max(...gr.flatMap((g) => g[1])) * 1.15, H = 150, y0 = 180, bw = 26;
    s.add(f.line(30, y0, 295, y0, "thin"));
    gr.forEach(([ad, v], i) => { const x0 = 55 + i * (240 / gr.length); v.forEach((d, j) => { const h = (d / mx) * H, x = x0 + j * (bw + 4); s.add(f.rect(x, y0 - h, bw, h, j === 0 ? "liq" : "thin"), f.text(x + bw / 2, y0 - h - 5, String(d), { size: 11 })); }); s.add(f.text(x0 + bw + 2, y0 + 16, ad, { size: 12 })); });
    s.add(f.rect(40, 212, 10, 10, "liq"), f.text(54, 221, o.l1, { size: 11, a: "start" }), f.rect(165, 212, 10, 10, "thin"), f.text(179, 221, o.l2, { size: 11, a: "start" }));
    return s;
  };

  const SEKIL = {
    "mat-10-iki-yonlu-oran": [
      (v, f) => tablo(f, [["", L(f, "Yapıyor", "Yes", "Ja"), L(f, "Yapmıyor", "No", "Nein"), L(f, "Toplam", "Total", "Summe")], [L(f, "9. sınıf", "Grade 9", "Klasse 9"), v.T - v.a, v.n9, v.T - v.a + v.n9], [L(f, "10. sınıf", "Grade 10", "Klasse 10"), v.a, v.n10, v.a + v.n10], [L(f, "Toplam", "Total", "Summe"), v.T, v.n9 + v.n10, v.T + v.n9 + v.n10]]),
      (v, f) => tablo(f, [["", L(f, "Yakın", "Near", "Nah"), L(f, "Uzak", "Far", "Weit"), L(f, "Toplam", "Total", "Summe")], [L(f, "Bisiklet", "Bike", "Fahrrad"), v.p, "?", v.R1], [L(f, "Diğer", "Other", "Andere"), v.q, v.r, v.q + v.r], [L(f, "Toplam", "Total", "Summe"), v.p + v.q, v.R1 - v.p + v.r, v.R1 + v.q + v.r]]),
      (v, f) => sutun(f, [["A", [v.a1, 20 - v.a1]], ["B", [v.b1, 25 - v.b1]]], { l1: L(f, "geçti", "passed", "bestanden"), l2: L(f, "kaldı", "failed", "nicht bestanden") }),
      (v, f) => sutun(f, [[L(f, "Sabah", "Morning", "Früh"), [v.e1, v.h1]], [L(f, "Akşam", "Evening", "Abend"), [v.e2, v.h2]]], { l1: L(f, "kahve", "coffee", "Kaffee"), l2: L(f, "çay", "tea", "Tee") }),
      (v, f) => tablo(f, [["", L(f, "Kahvaltı yapar", "Breakfast", "Frühstück"), L(f, "Yapmaz", "No breakfast", "Kein Frühstück")], [L(f, "Yürüyerek", "On foot", "Zu Fuß"), v.a, v.b], [L(f, "Servisle", "By bus", "Mit Bus"), v.c, "n"]]),
    ],
    "mat-10-agirlik-kenarortay": [
      (v, f) => { const A = [150, 25], B = [40, 195], C = [275, 195], D = orta(B, C), G = agir(A, B, C); return ucgen(f, [A, B, C], ["A", "B", "C"], { cizgi: [[A, D]], nokta: [[D, "D", 4, 16], [G, "G", 8, 0]], etiket: [[(A[0] + G[0]) / 2 - 16, (A[1] + G[1]) / 2, String(v.a)]] }); },
      (v, f) => grafik(f, [[(x) => NaN, 0, 1]], { x: [-1, 10], y: [-1, 10], nokta: [[v.x1, v.y1, "A"], [v.x2, v.y2, "B"], [v.x3, v.y3, "C"]], kesen: [[v.x1, v.y1, v.x2, v.y2], [v.x2, v.y2, v.x3, v.y3], [v.x3, v.y3, v.x1, v.y1]] }),
      (v, f) => { const C = [50, 195], A = [50, 35], B = [265, 195], D = orta(A, B), G = agir(A, B, C); return ucgen(f, [A, B, C], ["A", "B", "C"], { cizgi: [[C, D]], nokta: [[G, "G", 8, 2]], dik: [C, [0, -12], [12, 0]], etiket: [[32, 118, String(9 * v.j)], [158, 212, String(12 * v.j)]] }); },
      (v, f) => { const A = [140, 25], B = [35, 195], C = [280, 195], D = orta(B, C), E = orta(A, C), F = orta(A, B), G = agir(A, B, C); return ucgen(f, [A, B, C], ["A", "B", "C"], { cizgi: [[A, D], [B, E], [C, F]], nokta: [[D, "D", 4, 16], [G, "G", 8, -4]] }); },
      (v, f) => { const A = [150, 25], B = [35, 195], C = [280, 195], E = orta(A, C), G = agir(A, B, C); return ucgen(f, [A, B, C], ["A", "B", "C"], { cizgi: [[B, E]], nokta: [[E, "E", 8, -2], [G, "G", 4, 16]], etiket: [[(G[0] + E[0]) / 2, (G[1] + E[1]) / 2 - 8, String(v.g)]] }); },
    ],
    "mat-10-bolen-nokta-egim": [
      (v, f) => grafik(f, [[(x) => NaN, 0, 1]], { x: [Math.min(-1, v.x1 - 1), Math.max(v.x1, v.x1 + (v.m + v.n) * v.u) + 1], y: [Math.min(-1, v.y1 - 1, v.y1 + (v.m + v.n) * v.w - 1), Math.max(v.y1, v.y1 + (v.m + v.n) * v.w) + 2], nokta: [[v.x1, v.y1, "A"], [v.x1 + (v.m + v.n) * v.u, v.y1 + (v.m + v.n) * v.w, "B"]], kesen: [[v.x1, v.y1, v.x1 + (v.m + v.n) * v.u, v.y1 + (v.m + v.n) * v.w]] }),
      (v, f) => grafik(f, [[(x) => v.y1 + v.sg * (x - v.x1), -1, 9]], { x: [-1, 9.5], y: [-2, 12], nokta: [[v.x1, v.y1, "(" + v.x1 + ", " + v.y1 + ")"], [v.x1 + v.k, v.y1 + v.sg * v.k, "(" + (v.x1 + v.k) + ", " + (v.y1 + v.sg * v.k) + ")"]] }),
      (v, f) => grafik(f, [[(x) => v.m * x + v.c, -6, 6], [(x) => v.m * (x - v.a) + v.b, -6, 6]], { x: [-6, 6.5], y: [-12, 14], nokta: [[v.a, v.b, "P(" + v.a + ", " + v.b + ")"]], not: "d: y = " + (v.m < 0 ? "−" + -v.m : v.m) + "x " + (v.c < 0 ? "− " + -v.c : "+ " + v.c) }),
      (v, f) => grafik(f, [[(x) => NaN, 0, 1]], { x: [Math.min(-1, v.x1 - 1), v.x1 + 4 * v.k + 1], y: [Math.min(-1, v.y1 - 1), v.y1 + 3 * v.k + 2], nokta: [[v.x1, v.y1, "A(" + v.x1 + ", " + v.y1 + ")"], [v.x1 + 4 * v.k, v.y1 + 3 * v.k, "B(" + (v.x1 + 4 * v.k) + ", " + (v.y1 + 3 * v.k) + ")"]], kesen: [[v.x1, v.y1, v.x1 + 4 * v.k, v.y1 + 3 * v.k]] }),
      (v, f) => { const s = f.svg(310, 150); s.add(f.poly([[30, 120], [280, 120], [280, 120 - Math.min(90, (v.h / v.d) * 250)]], "liq"), f.text(155, 138, v.d + " m", { size: 12 }), f.text(272, 120 - Math.min(90, (v.h / v.d) * 250) / 2 + 4, v.h + " m", { size: 12, a: "end", halo: true })); return s; },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) İki yönlü tablo ve koşullu göreli sıklık ----------
  add({
    id: "mat-10-iki-yonlu-oran", topic: "mat-veri", level: 2,
    ...K({ i: { min: 1, max: 3 }, T: "pick(i, 20, 25, 50)", a: { min: 3, max: 17 }, n9: { min: 5, max: 30 }, n10: { min: 5, max: 30 }, x: "a * 100 / T", d1: "round(a * 100 / (a + n10))", d2: "(T - a) * 100 / T", d3: "round(a * 100 / (T + n9 + n10))", d4: "x + 10" }, ["a < T"],
      T("Bir okulda 9 ve 10. sınıf öğrencilerine düzenli spor yapıp yapmadıkları sorulmuş, yanıtlar şekildeki tabloda toplanmıştır. Düzenli spor yapan öğrencilerin yüzde kaçı 10. sınıftadır?",
        "Students in grades 9 and 10 were asked whether they do sport regularly; the answers are in the table. What percentage of the students who do sport regularly are in grade 10?",
        "Schüler der Klassen 9 und 10 wurden gefragt, ob sie regelmäßig Sport treiben; die Antworten stehen in der Tabelle. Wie viel Prozent der regelmäßig Sport treibenden Schüler sind in Klasse 10?"),
      S(["Koşul “spor yapan” olduğundan payda yalnız bu sütunun toplamıdır: {T}.", "Bu sütunda 10. sınıf {a} öğrencidir.", "Oran {a} / {T} = %{x}."],
        ["The condition is “does sport”, so the denominator is that column total: {T}.", "In this column {a} students are in grade 10.", "Rate {a} / {T} = {x}%."],
        ["Die Bedingung ist „treibt Sport“, also ist der Nenner die Spaltensumme: {T}.", "In dieser Spalte sind {a} Schüler in Klasse 10.", "Anteil {a} / {T} = {x} %."]), { unit: "%" }),
    // Kurgular: koşullu yüzde, eksik hücre, iki grubun geçme oranları farkı, kümeli sütunda koşullu oran, ilişkisizlik için eksik hücre
    scenarios: [
      {},
      K({ p: { min: 5, max: 40 }, R1: { min: 30, max: 90 }, q: { min: 5, max: 40 }, r: { min: 5, max: 40 }, x: "R1 - p", d1: "R1 + p", d2: "R1 - q", d3: "x + r", d4: "p + q" }, ["R1 > p + 3"],
        T("Bir okuldaki öğrencilerin okula geliş biçimi ile evlerinin okula yakın ya da uzak olması şekildeki tabloda verilmiştir; bir hücre okunamıyor. Evi uzak olup bisikletle gelen kaç öğrenci vardır?",
          "The table shows how students come to school and whether they live near or far; one cell is unreadable. How many students live far away and come by bike?",
          "Die Tabelle zeigt, wie Schüler zur Schule kommen und ob sie nah oder weit weg wohnen; eine Zelle ist unleserlich. Wie viele Schüler wohnen weit weg und kommen mit dem Fahrrad?"),
        S(["“Bisiklet” satırının toplamı {R1}.", "Bu satırda “yakın” hücresi {p}.", "Eksik hücre {R1} − {p} = {x}."],
          ["The “Bike” row total is {R1}.", "In this row the “Near” cell is {p}.", "Missing cell {R1} − {p} = {x}."],
          ["Die Zeilensumme „Fahrrad“ ist {R1}.", "In dieser Zeile ist die Zelle „Nah“ {p}.", "Fehlende Zelle {R1} − {p} = {x}."])),
      K({ a1: { min: 6, max: 19 }, b1: { min: 6, max: 24 }, x: "abs(5 * a1 - 4 * b1)", d1: "abs(a1 - b1)", d2: "5 * a1", d3: "4 * b1", d4: "x + 5" }, ["x > 0"],
        T("A sınıfındaki 20 ve B sınıfındaki 25 öğrencinin bir sınavdan geçme ve kalma sayıları şekildeki kümeli sütun grafiğinde verilmiştir. İki sınıfın geçme yüzdeleri arasındaki fark kaç puandır?",
          "The clustered bar chart shows how many of the 20 students in class A and the 25 in class B passed or failed a test. By how many percentage points do the two pass rates differ?",
          "Das gruppierte Säulendiagramm zeigt, wie viele der 20 Schüler der Klasse A und der 25 der Klasse B einen Test bestanden haben. Um wie viele Prozentpunkte unterscheiden sich die Bestehensquoten?"),
        S(["A sınıfında geçme oranı {a1} / 20 = %{=5*a1}.", "B sınıfında geçme oranı {b1} / 25 = %{=4*b1}.", "Fark |{=5*a1} − {=4*b1}| = {x} puan; sayılar değil oranlar karşılaştırılır."],
          ["Class A pass rate {a1} / 20 = {=5*a1}%.", "Class B pass rate {b1} / 25 = {=4*b1}%.", "Difference |{=5*a1} − {=4*b1}| = {x} points; compare rates, not counts."],
          ["Klasse A: {a1} / 20 = {=5*a1} %.", "Klasse B: {b1} / 25 = {=4*b1} %.", "Unterschied |{=5*a1} − {=4*b1}| = {x} Punkte; verglichen werden Anteile, nicht Anzahlen."]), { unit: "puan" }),
      K({ j: { min: 1, max: 4 }, e1: { min: 4, max: 40 }, h1: { min: 4, max: 40 }, e2: "pick(j, 5, 10, 15, 20)", h2: "pick(j, 20, 15, 10, 5)", x: "e2 * 4", d1: "e2", d2: "round(e1 * 100 / (e1 + h1))", d3: "h2 * 4", d4: "round(e2 * 100 / (e1 + e2))" }, [],
        T("Bir kafede sabah ve akşam satılan kahve ve çay bardakları şekildeki kümeli sütun grafiğinde gösterilmiştir. Akşam satılan içeceklerin yüzde kaçı kahvedir?",
          "The clustered bar chart shows cups of coffee and tea sold in a café in the morning and in the evening. What percentage of the evening drinks were coffee?",
          "Das gruppierte Säulendiagramm zeigt die morgens und abends in einem Café verkauften Tassen Kaffee und Tee. Wie viel Prozent der abends verkauften Getränke waren Kaffee?"),
        S(["Koşul “akşam” olduğundan payda akşamın toplamıdır: {e2} + {h2} = 25.", "Akşam satılan kahve {e2} bardak.", "Oran {e2} / 25 = %{x}."],
          ["The condition is “evening”, so the denominator is the evening total: {e2} + {h2} = 25.", "Evening coffee: {e2} cups.", "Rate {e2} / 25 = {x}%."],
          ["Die Bedingung ist „abends“, also ist der Nenner die Abendsumme: {e2} + {h2} = 25.", "Abends Kaffee: {e2} Tassen.", "Anteil {e2} / 25 = {x} %."]), { unit: "%" }),
      K({ a: { min: 2, max: 12 }, b: { min: 2, max: 12 }, k: { min: 2, max: 5 }, c: "a * k", x: "b * k", d1: "b + c", d2: "a * b", d3: "c - a + b", d4: "x + k" }, ["a != b"],
        T("Bir okulda öğrencilerin okula geliş biçimi ile kahvaltı yapıp yapmaması şekildeki tabloda verilmiştir. Kahvaltı yapma oranı iki grupta aynı olursa bu iki değişken arasında ilişki yoktur denir. Bu durumun sağlanması için n kaç olmalıdır?",
          "The table shows how students come to school and whether they have breakfast. If the breakfast rate is the same in both groups, the two variables are said to be unrelated. What must n be for this?",
          "Die Tabelle zeigt, wie Schüler zur Schule kommen und ob sie frühstücken. Ist der Frühstücksanteil in beiden Gruppen gleich, gelten die beiden Merkmale als unabhängig. Wie groß muss n dafür sein?"),
        S(["Yürüyenlerde kahvaltı yapanlar ile yapmayanların oranı {a} : {b}.", "Servisle gelenlerde de aynı oran olmalı: {c} : n = {a} : {b}.", "n = {c} · {b} / {a} = {x}."],
          ["Among walkers, breakfast to no breakfast is {a} : {b}.", "The bus group needs the same ratio: {c} : n = {a} : {b}.", "n = {c} · {b} / {a} = {x}."],
          ["Bei Fußgängern ist das Verhältnis Frühstück zu kein Frühstück {a} : {b}.", "Die Busgruppe braucht dasselbe Verhältnis: {c} : n = {a} : {b}.", "n = {c} · {b} / {a} = {x}."])),
    ],
  });

  // ---------- 2) Kenarortay ve ağırlık merkezi ----------
  add({
    id: "mat-10-agirlik-kenarortay", topic: "mat-geometri", level: 2,
    ...K({ j: { min: 2, max: 12 }, a: "2 * j", x: "3 * j", d1: "j", d2: "a", d3: "4 * j", d4: "6 * j" }, [],
      T("ABC üçgeninde [AD] kenarortay ve G ağırlık merkezidir. |AG| = {a} cm olduğuna göre |AD| kaç cm'dir (şekil)?",
        "In triangle ABC, [AD] is a median and G is the centroid. If |AG| = {a} cm, how long is |AD| in cm (figure)?",
        "Im Dreieck ABC ist [AD] eine Seitenhalbierende und G der Schwerpunkt. Wie lang ist |AD| in cm, wenn |AG| = {a} cm (Abbildung)?"),
      S(["Ağırlık merkezi kenarortayı köşeden itibaren 2 : 1 oranında böler.", "|AG| = 2 · |GD| ⇒ |GD| = {j} cm.", "|AD| = {a} + {j} = {x} cm."],
        ["The centroid divides a median in the ratio 2 : 1 from the vertex.", "|AG| = 2 · |GD| ⇒ |GD| = {j} cm.", "|AD| = {a} + {j} = {x} cm."],
        ["Der Schwerpunkt teilt eine Seitenhalbierende vom Eckpunkt aus im Verhältnis 2 : 1.", "|AG| = 2 · |GD| ⇒ |GD| = {j} cm.", "|AD| = {a} + {j} = {x} cm."]), { unit: "cm" }),
    // Kurgular: kenarortay uzunluğu, koordinatlarla ağırlık merkezi, dik üçgende dik köşeden ağırlık merkezine uzaklık, altı eş alan, GE'den kenarortaya
    scenarios: [
      {},
      K({ x1: { min: 0, max: 8 }, y1: { min: 0, max: 8 }, x2: { min: 0, max: 8 }, y2: { min: 0, max: 8 }, x3: { min: 0, max: 8 }, y3: { min: 0, max: 8 }, x: "(x1 + x2 + x3) / 3 + (y1 + y2 + y3) / 3", d1: "x1 + x2 + x3 + y1 + y2 + y3", d2: "(x1 + x2 + x3) / 3", d3: "(y1 + y2 + y3) / 3", d4: "x + 1" }, ["(x1 + x2 + x3) % 3 == 0", "(y1 + y2 + y3) % 3 == 0", "(x2 - x1) * (y3 - y1) != (x3 - x1) * (y2 - y1)", "x1 != x2 || y1 != y2"],
        T("Şekilde köşeleri A({x1}, {y1}), B({x2}, {y2}) ve C({x3}, {y3}) olan üçgen verilmiştir. Üçgenin ağırlık merkezi G(a, b) olduğuna göre a + b kaçtır?",
          "The figure shows the triangle with vertices A({x1}, {y1}), B({x2}, {y2}) and C({x3}, {y3}). Its centroid is G(a, b). What is a + b?",
          "Die Abbildung zeigt das Dreieck mit den Ecken A({x1}, {y1}), B({x2}, {y2}) und C({x3}, {y3}). Sein Schwerpunkt ist G(a, b). Wie groß ist a + b?"),
        S(["Ağırlık merkezinin koordinatları köşe koordinatlarının ortalamasıdır.", "a = ({x1} + {x2} + {x3}) / 3 = {=(x1+x2+x3)/3}, b = ({y1} + {y2} + {y3}) / 3 = {=(y1+y2+y3)/3}.", "a + b = {x}."],
          ["The centroid's coordinates are the averages of the vertex coordinates.", "a = ({x1} + {x2} + {x3}) / 3 = {=(x1+x2+x3)/3}, b = ({y1} + {y2} + {y3}) / 3 = {=(y1+y2+y3)/3}.", "a + b = {x}."],
          ["Die Koordinaten des Schwerpunkts sind die Mittelwerte der Eckkoordinaten.", "a = ({x1} + {x2} + {x3}) / 3 = {=(x1+x2+x3)/3}, b = ({y1} + {y2} + {y3}) / 3 = {=(y1+y2+y3)/3}.", "a + b = {x}."])),
      K({ j: { min: 1, max: 6 }, x: "5 * j", d1: "15 * j", d2: "6 * j", d3: "4 * j", d4: "10 * j" }, [],
        T("ABC dik üçgeninde C açısı 90°, |AC| = {=9*j} cm ve |BC| = {=12*j} cm'dir. G üçgenin ağırlık merkezi olduğuna göre |CG| kaç cm'dir (şekil)?",
          "In right triangle ABC the angle at C is 90°, |AC| = {=9*j} cm and |BC| = {=12*j} cm. G is the centroid. How long is |CG| in cm (figure)?",
          "Im rechtwinkligen Dreieck ABC ist der Winkel bei C 90°, |AC| = {=9*j} cm und |BC| = {=12*j} cm. G ist der Schwerpunkt. Wie lang ist |CG| in cm (Abbildung)?"),
        S(["Hipotenüs |AB| = √({=81*j*j} + {=144*j*j}) = {=15*j} cm.", "Dik köşeden hipotenüse çizilen kenarortay hipotenüsün yarısıdır: {=7.5*j} cm.", "|CG| = (2/3) · {=7.5*j} = {x} cm."],
          ["Hypotenuse |AB| = √({=81*j*j} + {=144*j*j}) = {=15*j} cm.", "The median from the right angle is half the hypotenuse: {=7.5*j} cm.", "|CG| = (2/3) · {=7.5*j} = {x} cm."],
          ["Hypotenuse |AB| = √({=81*j*j} + {=144*j*j}) = {=15*j} cm.", "Die Seitenhalbierende vom rechten Winkel ist die halbe Hypotenuse: {=7.5*j} cm.", "|CG| = (2/3) · {=7.5*j} = {x} cm."]), { unit: "cm" }),
      K({ j: { min: 2, max: 20 }, S0: "6 * j", x: "j", d1: "2 * j", d2: "4 * j", d3: "S0 / 2", d4: "j + 1" }, [],
        T("ABC üçgeninde üç kenarortay G ağırlık merkezinde kesişiyor ve D noktası [BC]'nin orta noktasıdır (şekil). ABC üçgeninin alanı {S0} cm² olduğuna göre GBD üçgeninin alanı kaç cm²'dir?",
          "In triangle ABC the three medians meet at the centroid G, and D is the midpoint of [BC] (figure). The area of ABC is {S0} cm². What is the area of triangle GBD in cm²?",
          "Im Dreieck ABC schneiden sich die drei Seitenhalbierenden im Schwerpunkt G; D ist der Mittelpunkt von [BC] (Abbildung). Die Fläche von ABC ist {S0} cm². Wie groß ist die Fläche des Dreiecks GBD in cm²?"),
        S(["Üç kenarortay üçgeni alanları eşit altı küçük üçgene ayırır.", "GBD bu altı üçgenden biridir.", "Alan {S0} / 6 = {x} cm²."],
          ["The three medians split the triangle into six small triangles of equal area.", "GBD is one of these six.", "Area {S0} / 6 = {x} cm²."],
          ["Die drei Seitenhalbierenden teilen das Dreieck in sechs flächengleiche Teildreiecke.", "GBD ist eines davon.", "Fläche {S0} / 6 = {x} cm²."]), { unit: "cm²" }),
      K({ g: { min: 2, max: 15 }, x: "3 * g", d1: "2 * g", d2: "g", d3: "4 * g", d4: "x + 1" }, [],
        T("ABC üçgeninde E noktası [AC]'nin orta noktası, G ağırlık merkezidir ve |GE| = {g} cm'dir (şekil). [BE] kenarortayının uzunluğu kaç cm'dir?",
          "In triangle ABC, E is the midpoint of [AC], G is the centroid and |GE| = {g} cm (figure). How long is the median [BE] in cm?",
          "Im Dreieck ABC ist E der Mittelpunkt von [AC], G der Schwerpunkt und |GE| = {g} cm (Abbildung). Wie lang ist die Seitenhalbierende [BE] in cm?"),
        S(["G, [BE]'yi B'den itibaren 2 : 1 oranında böler; kısa parça [GE]'dir.", "|BG| = 2 · {g} = {=2*g} cm.", "|BE| = {=2*g} + {g} = {x} cm."],
          ["G divides [BE] in the ratio 2 : 1 from B; the short part is [GE].", "|BG| = 2 · {g} = {=2*g} cm.", "|BE| = {=2*g} + {g} = {x} cm."],
          ["G teilt [BE] von B aus im Verhältnis 2 : 1; der kurze Teil ist [GE].", "|BG| = 2 · {g} = {=2*g} cm.", "|BE| = {=2*g} + {g} = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 3) Oranla bölen nokta, eğim ve uzaklık ----------
  add({
    id: "mat-10-bolen-nokta-egim", topic: "mat-analitik", level: 2,
    ...K({ x1: { min: -3, max: 4 }, y1: { min: -3, max: 4 }, u: { min: -2, max: 2 }, w: { min: -2, max: 2 }, m: { min: 1, max: 3 }, n: { min: 1, max: 3 }, px: "x1 + m * u", py: "y1 + m * w", x: "px + py", d1: "x1 + n * u + y1 + n * w", d2: "px", d3: "py", d4: "x + m + n" }, ["u != 0 || w != 0", "m != n", "px != py"],
      T("Şekilde A({x1}, {y1}) ve B({=x1+(m+n)*u}, {=y1+(m+n)*w}) noktaları verilmiştir. [AB] üzerindeki P noktası için |AP| : |PB| = {m} : {n} olduğuna göre P(a, b) için a + b kaçtır?",
        "The figure shows A({x1}, {y1}) and B({=x1+(m+n)*u}, {=y1+(m+n)*w}). Point P on [AB] has |AP| : |PB| = {m} : {n}. For P(a, b), what is a + b?",
        "Die Abbildung zeigt A({x1}, {y1}) und B({=x1+(m+n)*u}, {=y1+(m+n)*w}). Für den Punkt P auf [AB] gilt |AP| : |PB| = {m} : {n}. Wie groß ist a + b für P(a, b)?"),
      S(["A'dan B'ye yer değiştirme ({=(m+n)*u}, {=(m+n)*w}); P bu yer değiştirmenin {m}/{=m+n} katı kadar ilerler.", "a = {x1} + {m} · ({u}) = {px}, b = {y1} + {m} · ({w}) = {py}.", "a + b = {x}."],
        ["The step from A to B is ({=(m+n)*u}, {=(m+n)*w}); P goes {m}/{=m+n} of it.", "a = {x1} + {m} · ({u}) = {px}, b = {y1} + {m} · ({w}) = {py}.", "a + b = {x}."],
        ["Der Schritt von A nach B ist ({=(m+n)*u}, {=(m+n)*w}); P geht {m}/{=m+n} davon.", "a = {x1} + {m} · ({u}) = {px}, b = {y1} + {m} · ({w}) = {py}.", "a + b = {x}."])),
    // Kurgular: oranla bölen nokta, eğim açısı, paralel doğrunun y eksenini kestiği nokta, iki nokta arası uzaklık, rampa eğimi yüzdesi
    scenarios: [
      {},
      K({ x1: { min: 0, max: 4 }, y1: { min: 2, max: 7 }, k: { min: 1, max: 4 }, i: { min: 1, max: 2 }, sg: "pick(i, 1, -1)", x: "if(sg > 0, 45, 135)", d1: "90", d2: "60", d3: "180 - x", d4: "30" }, ["y1 + sg * k >= -1", "y1 + sg * k <= 11"],
        T("Şekildeki doğru ({x1}, {y1}) ve ({=x1+k}, {=y1+sg*k}) noktalarından geçiyor. Bu doğrunun x ekseninin pozitif yönüyle yaptığı eğim açısı kaç derecedir?",
          "The line in the figure passes through ({x1}, {y1}) and ({=x1+k}, {=y1+sg*k}). What is its angle of inclination with the positive x-axis, in degrees?",
          "Die Gerade in der Abbildung geht durch ({x1}, {y1}) und ({=x1+k}, {=y1+sg*k}). Wie groß ist ihr Steigungswinkel zur positiven x-Achse in Grad?"),
        S(["Eğim m = ({=y1+sg*k} − {y1}) / ({=x1+k} − {x1}) = {sg}.", "Eğim açısı α için tan α = {sg}, 0° ≤ α &lt; 180°.", "α = {x}°."],
          ["Slope m = ({=y1+sg*k} − {y1}) / ({=x1+k} − {x1}) = {sg}.", "For the angle α, tan α = {sg} with 0° ≤ α &lt; 180°.", "α = {x}°."],
          ["Steigung m = ({=y1+sg*k} − {y1}) / ({=x1+k} − {x1}) = {sg}.", "Für den Winkel α gilt tan α = {sg}, 0° ≤ α &lt; 180°.", "α = {x}°."]), { unit: "°" }),
      K({ m: { min: -3, max: 3 }, c: { min: -4, max: 4 }, a: { min: -4, max: 4 }, b: { min: -6, max: 8 }, x: "b - m * a", d1: "c", d2: "b + m * a", d3: "b", d4: "x + m" }, ["m != 0", "a != 0", "x != c", "abs(x) <= 12"],
        T("Şekilde d: y = {m}x {if:c < 0|− {=0-c}|+ {c}} doğrusu ve P({a}, {b}) noktası verilmiştir. P'den geçen ve d'ye paralel olan doğru y eksenini hangi ordinatlı noktada keser?",
          "The figure shows the line d: y = {m}x {if:c < 0|− {=0-c}|+ {c}} and the point P({a}, {b}). At which y-value does the line through P parallel to d cross the y-axis?",
          "Die Abbildung zeigt die Gerade d: y = {m}x {if:c < 0|− {=0-c}|+ {c}} und den Punkt P({a}, {b}). Bei welchem y-Wert schneidet die Parallele zu d durch P die y-Achse?"),
        S(["Paralel doğruların eğimleri eşittir: eğim {m}.", "Doğru y = {m}x + k biçimindedir ve P'den geçer: {b} = {m} · ({a}) + k.", "k = {b} − ({=m*a}) = {x}."],
          ["Parallel lines have equal slopes: slope {m}.", "The line is y = {m}x + k and passes through P: {b} = {m} · ({a}) + k.", "k = {b} − ({=m*a}) = {x}."],
          ["Parallele Geraden haben gleiche Steigung: {m}.", "Die Gerade ist y = {m}x + k und geht durch P: {b} = {m} · ({a}) + k.", "k = {b} − ({=m*a}) = {x}."])),
      K({ x1: { min: -2, max: 3 }, y1: { min: -2, max: 3 }, k: { min: 1, max: 3 }, x: "5 * k", d1: "7 * k", d2: "4 * k", d3: "3 * k", d4: "6 * k" }, [],
        T("Şekilde A({x1}, {y1}) ve B({=x1+4*k}, {=y1+3*k}) noktaları verilmiştir. |AB| kaç birimdir?",
          "The figure shows A({x1}, {y1}) and B({=x1+4*k}, {=y1+3*k}). How long is |AB|?",
          "Die Abbildung zeigt A({x1}, {y1}) und B({=x1+4*k}, {=y1+3*k}). Wie lang ist |AB|?"),
        S(["Yatay fark {=4*k}, dikey fark {=3*k}.", "|AB|² = {=16*k*k} + {=9*k*k} = {=25*k*k}.", "|AB| = {x}."],
          ["Horizontal difference {=4*k}, vertical difference {=3*k}.", "|AB|² = {=16*k*k} + {=9*k*k} = {=25*k*k}.", "|AB| = {x}."],
          ["Waagerechter Unterschied {=4*k}, senkrechter {=3*k}.", "|AB|² = {=16*k*k} + {=9*k*k} = {=25*k*k}.", "|AB| = {x}."])),
      K({ i: { min: 1, max: 4 }, d: "pick(i, 20, 25, 50, 100)", h: { min: 1, max: 12 }, x: "h * 100 / d", d1: "h", d2: "d / h", d3: "x * 2", d4: "x + 5" }, ["h < d / 3"],
        T("Bir tekerlekli sandalye rampası yatayda {d} m ilerlerken {h} m yükseliyor (şekil). Rampanın eğimi yüzde kaçtır?",
          "A wheelchair ramp rises {h} m over a horizontal run of {d} m (figure). What is its slope as a percentage?",
          "Eine Rollstuhlrampe steigt auf {d} m waagerechter Strecke um {h} m (Abbildung). Wie groß ist ihre Steigung in Prozent?"),
        S(["Eğim = dikey değişim / yatay değişim = {h} / {d}.", "Yüzde olarak {h} / {d} · 100.", "Eğim %{x}."],
          ["Slope = rise / run = {h} / {d}.", "As a percentage: {h} / {d} · 100.", "Slope {x}%."],
          ["Steigung = Höhe / Länge = {h} / {d}.", "In Prozent: {h} / {d} · 100.", "Steigung {x} %."]), { unit: "%" }),
    ],
  });
})();
