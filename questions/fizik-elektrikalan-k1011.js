// FİZİK · Elektrik alan (11. sınıf) — k1011: noktasal yüklerin alanının vektörel toplamı (dik ve eşkenar
// yerleşim), sondayla yapılan ölçümlerden E ∝ q/r² ilişkisine tümevarım, düşey ve yatay düzgün alanda
// yüklü cismin hareketi, yönü değişen alanda iki evreli hareket, alan bilgisinden bilinmeyen yük.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k1011-ea.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;
  const K9 = "k = 9·10<sup>9</sup> N·m²/C²";
  const E = (q, r) => "90 * (" + q + ") / (" + r + ") ^ 2"; // kN/C (q nC, r cm)
  const T = (tr, en, de) => X((w) => w(tr, en, de));
  const ST = (...a) => X((w) => a.map((t) => w(t[0], t[1], t[2])));
  const isr = (q) => (q > 0 ? "+" : "−");
  const qy = (f, q) => (q > 0 ? "+" : "−") + f.n(Math.abs(q)) + " nC";

  // ---------- şekiller ----------
  // Dik yerleşim: P köşede, A solda (a cm), B yukarıda (b cm). o: {qa, qb, a, b, eksen, Pet, not}
  const dikFig = (f, o) => {
    const s = f.svg(340, 220), px = 210, py = 170, sa = 140 / Math.max(o.a, o.b), ax = px - o.a * sa, by = py - o.b * sa;
    if (o.eksen) s.add(f.arrow(30, py, 320, py, "thin"), f.arrow(px, 206, px, 12, "thin"), f.text(316, py + 14, "x", { a: "end" }), f.text(px + 10, 16, "y", { a: "start" }));
    else s.add(f.line(ax + 12, py, px, py, "thin"), f.line(px, by + 12, px, py, "thin"), f.rect(px - 10, py - 10, 10, 10, "thin"));
    s.add(f.yuk(ax, py, isr(o.qa), {}), f.text(ax, py + 24, "A: " + (o.qaEt || qy(f, o.qa)), { halo: true }), f.yuk(px, by, isr(o.qb), {}), f.text(px - 18, by, "B: " + (o.qbEt || qy(f, o.qb)), { a: "end", halo: true }));
    s.add(f.dot(px, py, 4), f.text(px + 10, py + 16, o.Pet || "P", { a: "start", cls: "b", halo: true }));
    s.add(f.text((ax + px) / 2, py - 10, f.n(o.a) + " cm", { cls: "mut", halo: true }), f.text(px + 8, (by + py) / 2, f.n(o.b) + " cm", { a: "start", cls: "mut", halo: true }));
    if (o.not) s.add(f.text(14, 18, o.not, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  // Eşkenar üçgen: A sol alt, B sağ alt, C (P) tepe. o: {qa, qb, a, tepe ("P" | yük etiketi), not}
  const ucgenFig = (f, o) => {
    const s = f.svg(340, 220), Ax = 80, Bx = 260, y = 186, Cx = 170, Cy = y - 180 * 0.866;
    s.add(f.line(Ax, y, Bx, y, "thin"), f.line(Ax, y, Cx, Cy, "thin"), f.line(Bx, y, Cx, Cy, "thin"));
    s.add(f.yuk(Ax, y, isr(o.qa), {}), f.text(Ax - 16, y - 18, "A: " + qy(f, o.qa), { a: "end", halo: true }), f.yuk(Bx, y, isr(o.qb), {}), f.text(Bx + 16, y - 18, "B: " + qy(f, o.qb), { a: "start", halo: true }));
    if (o.q0) s.add(f.yuk(Cx, Cy, isr(o.q0), { r: 9, size: 11 }), f.text(Cx + 14, Cy - 8, "C: " + o.q0et, { a: "start", halo: true }));
    else if (!o.cBos) s.add(f.dot(Cx, Cy, 4), f.text(Cx + 12, Cy - 6, "C", { a: "start", cls: "b", halo: true }));
    s.add(f.text(170, y + 22, f.n(o.a) + " cm", { cls: "mut", halo: true }));
    if (o.merkez) s.add(f.dashed(Ax, y, 170, 134), f.dashed(Bx, y, 170, 134), f.dashed(Cx, Cy, 170, 134), f.dot(170, 134, 3.5), f.text(178, 146, "O", { a: "start", cls: "b", halo: true }));
    if (o.cBos) s.add(f.circle(Cx, Cy, 12, "ghost"), f.text(Cx + 18, Cy - 2, o.cEt, { a: "start", cls: "mut", halo: true }));
    if (o.not) s.add(f.text(330, 18, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  // İletken küresel kabuk, merkezde noktasal yük. o: {q, Q (kabuk yükü, null: yazılmaz), P ("dis" | "ic" | yok), not}
  const kabukFig = (f, o) => {
    const s = f.svg(340, 220), cx = 110, cy = 116, R2 = 84, R1 = 56;
    s.add(f.circle(cx, cy, R2, "wire"), f.circle(cx, cy, R1, "obj"), f.yuk(cx, cy, isr(o.q), {}), f.text(cx, cy + 30, "q = " + qy(f, o.q), { halo: true }));
    s.add(f.line(cx, cy, cx - R1 * 0.707, cy - R1 * 0.707, "thin"), f.text(cx - 30, cy - 22, "R₁", { cls: "mut", halo: true }), f.line(cx, cy, cx - R2 * 0.707, cy + R2 * 0.707, "thin"), f.text(cx - 64, cy + 52, "R₂", { cls: "mut", halo: true }));
    if (o.Qet) s.add(f.text(cx + R2 + 6, cy - R2 + 4, o.Qet, { a: "start", halo: true }));
    if (o.P === "dis") s.add(f.dashed(cx + 14, cy, 296, cy), f.dot(300, cy, 4), f.text(300, cy - 14, "P", { cls: "b", halo: true }), f.text(250, cy + 18, "r", { cls: "mut", halo: true }));
    if (o.P === "ic") s.add(f.dashed(cx + 10, cy - 8, cx + 34, cy - 26), f.dot(cx + 38, cy - 29, 4), f.text(cx + 44, cy - 34, "P", { a: "start", cls: "b", halo: true }));
    if (o.not) s.add(f.text(334, 210, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  // Doğru üzerinde yükler ve noktalar. o: {ch [{x, s, et}], pts [{x, et}], segs [[a, b, et]], not}
  const cizgiFig = (f, o) => {
    const xs = o.ch.map((c) => c.x).concat(o.pts.map((p) => p.x)), mn = Math.min(...xs), mx = Math.max(...xs), X0 = (c) => 40 + (c - mn) * 260 / (mx - mn || 1), y = 90;
    const s = f.svg(340, 170);
    s.add(f.line(20, y, 320, y, "thin"));
    o.ch.forEach((c) => s.add(c.bos ? f.circle(X0(c.x), y, 12, "ghost") : f.yuk(X0(c.x), y, c.s, {}), f.text(X0(c.x), y - 24, c.et, { cls: "b", halo: true })));
    o.pts.forEach((p) => s.add(f.dot(X0(p.x), y, 4), f.text(X0(p.x), y - 16, p.et, { cls: "b", halo: true })));
    (o.segs || []).forEach(([a, b, l]) => s.add(f.dimH(X0(a), X0(b), 136, l, false, true)));
    if (o.not) s.add(f.text(14, 18, o.not, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  // Doğru üzerinde ölçüm: yük (ya da "?" konumu) ve sonda noktaları. o: {q (sayı ya da "?"), pts [{x (cm), et, alt}], qx, segs [[a, b, et]], not}
  const olcFig = (f, o) => {
    const xs = o.pts.map((p) => p.x).concat(o.qx === null ? [] : [o.qx]), mn = Math.min(...xs), mx = Math.max(...xs), px = 260 / (mx - mn || 1), X0 = (c) => 40 + (c - mn) * px, y = 90;
    const s = f.svg(340, 170);
    s.add(f.line(20, y, 320, y, "thin"));
    if (o.qx !== null) s.add(f.yuk(X0(o.qx), y, o.qs || "+", {}), f.text(X0(o.qx), y - 26, o.qet, { cls: "b", halo: true }));
    o.pts.forEach((p) => s.add(f.rect(X0(p.x) - 5, y - 5, 10, 10, "obj", 1), f.text(X0(p.x), y - 22, p.et, { cls: "b", halo: true }), p.alt ? f.text(X0(p.x), y + 22, p.alt, { cls: "mut", halo: true }) : ""));
    (o.segs || []).forEach(([a, b, l]) => s.add(f.dimH(X0(a), X0(b), 146, l, false, true)));
    if (o.not) s.add(f.text(14, 18, o.not, { a: "start", cls: "mut", halo: true }));
    return s;
  };

  // ---------- Aile "k1011-ea-ucgen" (11 | elektrikalan | orta): dik yerleşimde iki yükün alanı ----------
  const DIK = "sqrt((" + E("qa", "a") + ") ^ 2 + (" + E("qb", "b") + ") ^ 2)";
  QB.add({
    id: "fiz11-elektrikalan-dik-yerlesim-orta", subject: "fizik", topic: "elektrikalan", grade: 11, level: 2,
    aile: "k1011-ea-ucgen", outcome: "FİZ.11.2.2", celdiriciIsaret: true,
    unit: "kN/C", decimals: 1,
    scenarios: [
      { // k1 dik üçgende iki pozitif yük
        vars: { qa: { values: [2, 4, 5] }, qb: { values: [2, 3, 4] }, a: { values: [3, 5, 6] }, b: { values: [3, 5, 6] } },
        answer: DIK,
        distractors: [E("qa", "a") + " + " + E("qb", "b"), "abs(" + E("qa", "a") + " - " + E("qb", "b") + ")", "90 * (qa + qb) / (a ^ 2 + b ^ 2)", "sqrt((" + E("qa", "a") + ") ^ 2 + (" + E("qb", "b") + ") ^ 2) / 10"],
        figure: (v, f) => dikFig(f, { qa: v.qa, qb: v.qb, a: v.a, b: v.b }),
        text: X((w) => w("Havada, P noktasında dik açı yapan iki doğru üzerine A ve B noktasal yükleri şekildeki gibi sabitlenmiştir: A'da +{qa} nC, P'ye {a} cm uzakta; B'de +{qb} nC, P'ye {b} cm uzakta. P noktasındaki bileşke elektrik alanın büyüklüğü kaç kN/C'dir? " + K9,
          "In air, point charges A and B are fixed on two lines meeting at a right angle at P, as shown: +{qa} nC at A, {a} cm from P, and +{qb} nC at B, {b} cm from P. What is the magnitude of the net electric field at P, in kN/C? " + K9,
          "In Luft sind die Punktladungen A und B wie abgebildet auf zwei Geraden befestigt, die sich in P rechtwinklig schneiden: +{qa} nC in A, {a} cm von P, und +{qb} nC in B, {b} cm von P. Wie groß ist das resultierende elektrische Feld in P in kN/C? " + K9)),
        steps: X((w) => [
          w("E_A = k·q/r² = {=" + E("qa", "a") + ":1} kN/C (A'dan uzağa), E_B = {=" + E("qb", "b") + ":1} kN/C (B'den uzağa); iki alan birbirine diktir.", "E_A = k·q/r² = {=" + E("qa", "a") + ":1} kN/C (away from A), E_B = {=" + E("qb", "b") + ":1} kN/C (away from B); the two fields are perpendicular.", "E_A = k·q/r² = {=" + E("qa", "a") + ":1} kN/C (von A weg), E_B = {=" + E("qb", "b") + ":1} kN/C (von B weg); die beiden Felder stehen senkrecht."),
          w("E = √(E_A² + E_B²) = {=" + DIK + ":1} kN/C.", "E = √(E_A² + E_B²) = {=" + DIK + ":1} kN/C.", "E = √(E_A² + E_B²) = {=" + DIK + ":1} kN/C.")]),
      },
      { // k2 koordinat eksenlerinde zıt işaretli yükler
        vars: { qa: { values: [-3, -4, -6] }, qb: { values: [2, 5] }, a: { values: [3, 6] }, b: { values: [3, 5] }, A: "abs(qa)" },
        answer: "sqrt((" + E("A", "a") + ") ^ 2 + (" + E("qb", "b") + ") ^ 2)",
        distractors: [E("A", "a") + " + " + E("qb", "b"), "abs(" + E("A", "a") + " - " + E("qb", "b") + ")", "90 * (A + qb) / (a ^ 2 + b ^ 2)", "sqrt((" + E("A", "a") + ") ^ 2 + (" + E("qb", "b") + ") ^ 2) * 10"],
        figure: (v, f) => dikFig(f, { qa: v.qa, qb: v.qb, a: v.a, b: v.b, eksen: true, Pet: "O" }),
        text: X((w) => w("Bir koordinat sisteminde −x ekseni üzerinde, orijine {a} cm uzaklıkta {qa} nC'luk A yükü; +y ekseni üzerinde, orijine {b} cm uzaklıkta +{qb} nC'luk B yükü sabitlenmiştir. Orijindeki (O) bileşke elektrik alanın büyüklüğü kaç kN/C'dir? (Ortam hava) " + K9,
          "In a coordinate system, charge A of {qa} nC is fixed on the −x axis {a} cm from the origin, and charge B of +{qb} nC on the +y axis {b} cm from the origin. What is the magnitude of the net electric field at the origin (O), in kN/C? (The medium is air) " + K9,
          "In einem Koordinatensystem ist Ladung A mit {qa} nC auf der −x-Achse {a} cm vom Ursprung entfernt befestigt, Ladung B mit +{qb} nC auf der +y-Achse {b} cm vom Ursprung. Wie groß ist das resultierende elektrische Feld im Ursprung (O) in kN/C? (Medium Luft) " + K9)),
        steps: X((w) => [
          w("E_A = {=" + E("A", "a") + ":1} kN/C (−x yönünde, negatif yüke doğru), E_B = {=" + E("qb", "b") + ":1} kN/C (−y yönünde, pozitif yükten uzağa).", "E_A = {=" + E("A", "a") + ":1} kN/C (in the −x direction, towards the negative charge), E_B = {=" + E("qb", "b") + ":1} kN/C (in the −y direction, away from the positive charge).", "E_A = {=" + E("A", "a") + ":1} kN/C (in −x-Richtung, zur negativen Ladung hin), E_B = {=" + E("qb", "b") + ":1} kN/C (in −y-Richtung, von der positiven Ladung weg)."),
          w("Bileşenler dik: E = √(E_A² + E_B²) = {=sqrt((" + E("A", "a") + ") ^ 2 + (" + E("qb", "b") + ") ^ 2):1} kN/C.", "The components are perpendicular: E = √(E_A² + E_B²) = {=sqrt((" + E("A", "a") + ") ^ 2 + (" + E("qb", "b") + ") ^ 2):1} kN/C.", "Die Komponenten stehen senkrecht: E = √(E_A² + E_B²) = {=sqrt((" + E("A", "a") + ") ^ 2 + (" + E("qb", "b") + ") ^ 2):1} kN/C.")]),
      },
      { // k3 P'ye konan deneme yüküne etkiyen kuvvet
        vars: { qa: { values: [3, 6] }, qb: { values: [4, 8] }, a: { values: [3, 6] }, b: { values: [5, 6] }, q0: { values: [2, 5] } },
        answer: "q0 * " + DIK, unit: "μN", decimals: 1,
        distractors: ["q0 * (" + E("qa", "a") + " + " + E("qb", "b") + ")", DIK, "q0 * " + DIK + " / 1000", "q0 * abs(" + E("qa", "a") + " - " + E("qb", "b") + ")"],
        figure: (v, f) => dikFig(f, { qa: v.qa, qb: v.qb, a: v.a, b: v.b, Pet: "P: +" + f.n(v.q0) + " nC", not: "F = ?" }),
        text: X((w) => w("Şekildeki dik yerleşimde A'da +{qa} nC, B'de +{qb} nC'luk yükler sabittir; PA = {a} cm, PB = {b} cm'dir. P noktasına +{q0} nC'luk küçük bir deneme yükü konuyor. Deneme yüküne etkiyen elektriksel kuvvetin büyüklüğü kaç μN'dur? (Ortam hava) " + K9,
          "In the right-angled arrangement shown, charges of +{qa} nC at A and +{qb} nC at B are fixed; PA = {a} cm, PB = {b} cm. A small test charge of +{q0} nC is placed at P. What is the magnitude of the electric force on the test charge, in μN? (The medium is air) " + K9,
          "In der abgebildeten rechtwinkligen Anordnung sind in A +{qa} nC und in B +{qb} nC befestigt; PA = {a} cm, PB = {b} cm. In P wird eine kleine Probeladung von +{q0} nC gebracht. Wie groß ist die elektrische Kraft auf die Probeladung in μN? (Medium Luft) " + K9)),
        steps: X((w) => [
          w("P'deki alan: E = √({=" + E("qa", "a") + ":1}² + {=" + E("qb", "b") + ":1}²) = {=" + DIK + ":1} kN/C.", "Field at P: E = √({=" + E("qa", "a") + ":1}² + {=" + E("qb", "b") + ":1}²) = {=" + DIK + ":1} kN/C.", "Feld in P: E = √({=" + E("qa", "a") + ":1}² + {=" + E("qb", "b") + ":1}²) = {=" + DIK + ":1} kN/C."),
          w("F = q₀·E = {q0}·10⁻⁹ C · {=" + DIK + ":1}·10³ N/C = {=q0*" + DIK + ":0} μN.", "F = q₀·E = {q0}·10⁻⁹ C · {=" + DIK + ":1}·10³ N/C = {=q0*" + DIK + ":0} μN.", "F = q₀·E = {q0}·10⁻⁹ C · {=" + DIK + ":1}·10³ N/C = {=q0*" + DIK + ":0} μN.")]),
      },
      { // k4 bileşke alanın yönü
        vars: { qa: { values: [2, 4, 8] }, qb: { values: [2, 4, 8] }, a: { values: [2, 4] }, b: { values: [2, 4] } },
        where: "abs(" + E("qa", "a") + " - " + E("qb", "b") + ") > 1",
        where: ["atan((" + E("qb", "b") + ") / (" + E("qa", "a") + ")) > 10", "atan((" + E("qb", "b") + ") / (" + E("qa", "a") + ")) < 80"],
        answer: "atan((" + E("qb", "b") + ") / (" + E("qa", "a") + "))", unit: "°", decimals: 0,
        distractors: ["atan((" + E("qa", "a") + ") / (" + E("qb", "b") + "))", "45", "atan(b / a)", "atan(qb / qa)"],
        figure: (v, f) => dikFig(f, { qa: v.qa, qb: v.qb, a: v.a, b: v.b, not: FC(f, "θ: E ile AP doğrusu arası", "θ: between E and line AP", "θ: zwischen E und Gerade AP") }),
        text: X((w) => w("Şekildeki dik yerleşimde A'da +{qa} nC, B'de +{qb} nC'luk yükler sabittir; PA = {a} cm, PB = {b} cm'dir. P noktasındaki bileşke elektrik alan, AP doğrusunun uzantısıyla kaç derecelik açı yapar? (Ortam hava)",
          "In the right-angled arrangement shown, charges of +{qa} nC at A and +{qb} nC at B are fixed; PA = {a} cm, PB = {b} cm. What angle, in degrees, does the net electric field at P make with the extension of line AP? (The medium is air)",
          "In der abgebildeten rechtwinkligen Anordnung sind in A +{qa} nC und in B +{qb} nC befestigt; PA = {a} cm, PB = {b} cm. Welchen Winkel in Grad bildet das resultierende elektrische Feld in P mit der Verlängerung der Geraden AP? (Medium Luft)")),
        steps: X((w) => [
          w("E_A = {=" + E("qa", "a") + ":1} kN/C, AP uzantısı boyunca; E_B = {=" + E("qb", "b") + ":1} kN/C, ona dik.", "E_A = {=" + E("qa", "a") + ":1} kN/C along the extension of AP; E_B = {=" + E("qb", "b") + ":1} kN/C perpendicular to it.", "E_A = {=" + E("qa", "a") + ":1} kN/C entlang der Verlängerung von AP; E_B = {=" + E("qb", "b") + ":1} kN/C senkrecht dazu."),
          w("tan θ = E_B/E_A = {=(" + E("qb", "b") + ")/(" + E("qa", "a") + "):3} → θ ≈ {=atan((" + E("qb", "b") + ")/(" + E("qa", "a") + ")):0}°.", "tan θ = E_B/E_A = {=(" + E("qb", "b") + ")/(" + E("qa", "a") + "):3} → θ ≈ {=atan((" + E("qb", "b") + ")/(" + E("qa", "a") + ")):0}°.", "tan θ = E_B/E_A = {=(" + E("qb", "b") + ")/(" + E("qa", "a") + "):3} → θ ≈ {=atan((" + E("qb", "b") + ")/(" + E("qa", "a") + ")):0}°.")]),
      },
      { // k5 bileşke alandan bilinmeyen yük
        vars: { qa: { values: [3, 5] }, a: { values: [3, 5] }, b: { values: [3, 5, 6] }, qb: { values: [2, 4, 6] }, Et: "round(10 * " + DIK + ") / 10" },
        answer: "sqrt(Et ^ 2 - (" + E("qa", "a") + ") ^ 2) * b ^ 2 / 90", unit: "nC", decimals: 1,
        distractors: ["(Et - " + E("qa", "a") + ") * b ^ 2 / 90", "Et * b ^ 2 / 90", "sqrt(Et ^ 2 - (" + E("qa", "a") + ") ^ 2) * b / 90", "sqrt(Et ^ 2 + (" + E("qa", "a") + ") ^ 2) * b ^ 2 / 90"],
        figure: (v, f) => dikFig(f, { qa: v.qa, qb: 1, qbEt: "+? nC", a: v.a, b: v.b, not: "E_P = " + f.n(v.Et) + " kN/C" }),
        text: X((w) => w("Şekildeki dik yerleşimde A'daki yük +{qa} nC'dur ve P'ye {a} cm uzaktadır. B'deki pozitif yük P'ye {b} cm uzaktadır ve değeri bilinmemektedir. P'deki bileşke alan bir sondayla {Et} kN/C ölçülüyor. B'deki yük kaç nC'dur? (Ortam hava) " + K9,
          "In the right-angled arrangement shown, the charge at A is +{qa} nC, {a} cm from P. The positive charge at B is {b} cm from P and its value is unknown. A probe measures the net field at P as {Et} kN/C. What is the charge at B, in nC? (The medium is air) " + K9,
          "In der abgebildeten rechtwinkligen Anordnung beträgt die Ladung in A +{qa} nC, {a} cm von P entfernt. Die positive Ladung in B ist {b} cm von P entfernt, ihr Wert ist unbekannt. Eine Sonde misst das resultierende Feld in P zu {Et} kN/C. Wie groß ist die Ladung in B in nC? (Medium Luft) " + K9)),
        steps: X((w) => [
          w("E_A = {=" + E("qa", "a") + ":1} kN/C; dik bileşen: E_B = √(E² − E_A²) = {=sqrt(Et^2-(" + E("qa", "a") + ")^2):1} kN/C.", "E_A = {=" + E("qa", "a") + ":1} kN/C; perpendicular component: E_B = √(E² − E_A²) = {=sqrt(Et^2-(" + E("qa", "a") + ")^2):1} kN/C.", "E_A = {=" + E("qa", "a") + ":1} kN/C; senkrechte Komponente: E_B = √(E² − E_A²) = {=sqrt(Et^2-(" + E("qa", "a") + ")^2):1} kN/C."),
          w("q_B = E_B·r²/k → {=sqrt(Et^2-(" + E("qa", "a") + ")^2):1}·{b}²/90 = {=sqrt(Et^2-(" + E("qa", "a") + ")^2)*b^2/90:1} nC.", "q_B = E_B·r²/k → {=sqrt(Et^2-(" + E("qa", "a") + ")^2):1}·{b}²/90 = {=sqrt(Et^2-(" + E("qa", "a") + ")^2)*b^2/90:1} nC.", "q_B = E_B·r²/k → {=sqrt(Et^2-(" + E("qa", "a") + ")^2):1}·{b}²/90 = {=sqrt(Et^2-(" + E("qa", "a") + ")^2)*b^2/90:1} nC.")]),
      },
    ],
  });

  // ---------- Aile "k1011-ea-olcum": sondayla ölçümden E ∝ q/r² ilişkisi ----------
  QB.add({
    id: "fiz11-elektrikalan-sonda-olcum-kolay", subject: "fizik", topic: "elektrikalan", grade: 11, level: 1,
    aile: "k1011-ea-olcum", outcome: "FİZ.11.2.2", celdiriciIsaret: true,
    unit: "kN/C", decimals: 1,
    scenarios: [
      { // k1 uzaklık iki katına
        vars: { E1: { values: [40, 72, 90, 120] }, r: { values: [2, 3, 5] } },
        answer: "E1 / 4", distractors: ["E1 / 2", "E1 * 4", "E1", "E1 / 8"],
        figure: (v, f) => olcFig(f, { qx: 0, qet: "+q", pts: [{ x: v.r, et: "1", alt: f.n(v.E1) + " kN/C" }, { x: 2 * v.r, et: "2", alt: "?" }], segs: [[0, v.r, f.n(v.r) + " cm"], [v.r, 2 * v.r, f.n(v.r) + " cm"]] }),
        text: T("Noktasal +q yükünün elektrik alanını ölçen bir sonda, yükten {r} cm uzaktaki 1 noktasında {E1} kN/C değerini gösteriyor. Sonda aynı doğru üzerinde, yükten {=2*r:0} cm uzaktaki 2 noktasına götürülürse kaç kN/C gösterir? (Ortam hava)",
          "A probe measuring the electric field of a point charge +q reads {E1} kN/C at point 1, {r} cm from the charge. If the probe is moved along the same line to point 2, {=2*r:0} cm from the charge, what does it read, in kN/C? (The medium is air)",
          "Eine Sonde, die das elektrische Feld der Punktladung +q misst, zeigt im Punkt 1, {r} cm von der Ladung entfernt, {E1} kN/C an. Welchen Wert in kN/C zeigt sie, wenn sie auf derselben Geraden zum Punkt 2, {=2*r:0} cm von der Ladung, gebracht wird? (Medium Luft)"),
        steps: ST(["E = k·q/r²: uzaklık 2 katına çıkınca alan 2² = 4'te birine iner.", "E = k·q/r²: when the distance doubles, the field drops to 1/2² = 1/4.", "E = k·q/r²: verdoppelt sich der Abstand, sinkt das Feld auf 1/2² = 1/4."],
          ["E₂ = {E1}/4 = {=E1/4:1} kN/C.", "E₂ = {E1}/4 = {=E1/4:1} kN/C.", "E₂ = {E1}/4 = {=E1/4:1} kN/C."]),
      },
      { // k2 uzaklık üç katına
        vars: { E1: { values: [90, 180, 270, 360] }, r: { values: [2, 3] } },
        answer: "E1 / 9", distractors: ["E1 / 3", "E1 / 6", "E1 * 9", "E1 / 27"],
        figure: (v, f) => olcFig(f, { qx: 0, qet: FC(f, "yüklü küre", "charged sphere", "geladene Kugel"), pts: [{ x: v.r, et: "K", alt: f.n(v.E1) + " kN/C" }, { x: 3 * v.r, et: "L", alt: "?" }], segs: [[0, v.r, f.n(v.r) + " cm"], [v.r, 3 * v.r, f.n(2 * v.r) + " cm"]] }),
        text: T("Pozitif yüklü küçük bir metal kürenin merkezinden {r} cm uzaktaki K noktasında alan ölçer {E1} kN/C gösteriyor. Ölçer aynı doğrultuda {=2*r:0} cm daha uzaklaştırılarak L noktasına götürülüyor. L noktasında ölçülecek alan kaç kN/C'dir? (Küre noktasal yük gibi düşünülecek, ortam hava)",
          "A field meter reads {E1} kN/C at point K, {r} cm from the centre of a small positively charged metal sphere. The meter is moved {=2*r:0} cm further along the same line to point L. What field will be measured at L, in kN/C? (Treat the sphere as a point charge; the medium is air)",
          "Ein Feldmessgerät zeigt im Punkt K, {r} cm vom Mittelpunkt einer kleinen positiv geladenen Metallkugel, {E1} kN/C an. Das Gerät wird in derselben Richtung um {=2*r:0} cm weiter zum Punkt L gebracht. Welches Feld wird in L gemessen, in kN/C? (Kugel als Punktladung betrachten, Medium Luft)"),
        steps: ST(["L'nin merkeze uzaklığı {r} + {=2*r:0} = {=3*r:0} cm, yani K'nin 3 katıdır.", "The distance of L from the centre is {r} + {=2*r:0} = {=3*r:0} cm, i.e. 3 times that of K.", "Der Abstand von L zum Mittelpunkt ist {r} + {=2*r:0} = {=3*r:0} cm, also das 3-Fache von K."],
          ["E ∝ 1/r² → E_L = {E1}/3² = {=E1/9:1} kN/C.", "E ∝ 1/r² → E_L = {E1}/3² = {=E1/9:1} kN/C.", "E ∝ 1/r² → E_L = {E1}/3² = {=E1/9:1} kN/C."]),
      },
      { // k3 yaklaşınca
        vars: { E1: { values: [5, 10, 15, 20] }, r: { values: [2, 3, 4] } },
        answer: "E1 * 4", distractors: ["E1 * 2", "E1 / 4", "E1 / 2", "E1 * 8"],
        figure: (v, f) => olcFig(f, { qx: 0, qet: "+q", pts: [{ x: v.r, et: "2", alt: "?" }, { x: 2 * v.r, et: "1", alt: f.n(v.E1) + " kN/C" }], segs: [[0, v.r, f.n(v.r) + " cm"], [v.r, 2 * v.r, f.n(v.r) + " cm"]], not: FC(f, "sonda 1'den 2'ye yaklaştırılıyor", "probe moved from 1 to 2", "Sonde von 1 nach 2 verschoben") }),
        text: T("Bir sonda, noktasal +q yükünden {=2*r:0} cm uzaktaki 1 noktasında {E1} kN/C ölçüyor. Sonda yüke doğru {r} cm yaklaştırılarak 2 noktasına getiriliyor. Sonda 2 noktasında kaç kN/C gösterir? (Ortam hava)",
          "A probe measures {E1} kN/C at point 1, {=2*r:0} cm from a point charge +q. The probe is moved {r} cm closer to the charge, to point 2. What does it read at point 2, in kN/C? (The medium is air)",
          "Eine Sonde misst im Punkt 1, {=2*r:0} cm von der Punktladung +q, {E1} kN/C. Sie wird um {r} cm zur Ladung hin zum Punkt 2 verschoben. Welchen Wert in kN/C zeigt sie in Punkt 2? (Medium Luft)"),
        steps: ST(["2 noktası yüke {r} cm uzaktadır; uzaklık yarıya inmiştir.", "Point 2 is {r} cm from the charge; the distance has halved.", "Punkt 2 ist {r} cm von der Ladung entfernt; der Abstand hat sich halbiert."],
          ["Alan 2² = 4 katına çıkar: E₂ = 4·{E1} = {=4*E1:1} kN/C.", "The field becomes 2² = 4 times larger: E₂ = 4·{E1} = {=4*E1:1} kN/C.", "Das Feld wird 2² = 4-mal so groß: E₂ = 4·{E1} = {=4*E1:1} kN/C."]),
      },
      { // k4 yük ve uzaklık birlikte değişiyor
        vars: { E1: { values: [36, 72, 108] }, r: { values: [2, 3] }, n: { values: [2, 3, 4] }, m: { values: [2, 3] } },
        where: "n != m",
        answer: "E1 * n / m ^ 2", distractors: ["E1 * n / m", "E1 * m ^ 2 / n", "E1 / m ^ 2", "E1 * n"],
        figure: (v, f) => olcFig(f, { qx: 0, qet: "q → " + f.n(v.n) + "q", pts: [{ x: v.r, et: FC(f, "1. ölçüm", "1st", "1. Messung"), alt: f.n(v.E1) + " kN/C" }, { x: v.m * v.r, et: FC(f, "2. ölçüm", "2nd", "2. Messung"), alt: "?" }], segs: [[0, v.r, f.n(v.r) + " cm"], [0, v.m * v.r, f.n(v.m * v.r) + " cm"]] }),
        text: T("Bir deneyde q yüklü küçük bir küreden {r} cm uzakta alan {E1} kN/C ölçülüyor. Sonra kürenin yükü {n} katına çıkarılıyor ve ölçüm küreden {=m*r:0} cm uzakta yapılıyor. İkinci ölçümde alan kaç kN/C bulunur? (Ortam hava)",
          "In an experiment, the field {r} cm from a small sphere with charge q is measured as {E1} kN/C. Then the sphere's charge is increased {n} times and the measurement is made {=m*r:0} cm from the sphere. What field is found in the second measurement, in kN/C? (The medium is air)",
          "In einem Versuch wird {r} cm von einer kleinen Kugel mit der Ladung q ein Feld von {E1} kN/C gemessen. Dann wird die Ladung der Kugel auf das {n}-Fache erhöht und {=m*r:0} cm von der Kugel gemessen. Welches Feld ergibt die zweite Messung in kN/C? (Medium Luft)"),
        steps: ST(["E ∝ q/r²: yük {n} katı → alan {n} katı; uzaklık {m} katı → alan 1/{=m*m:0} katı.", "E ∝ q/r²: charge ×{n} → field ×{n}; distance ×{m} → field ×1/{=m*m:0}.", "E ∝ q/r²: Ladung ×{n} → Feld ×{n}; Abstand ×{m} → Feld ×1/{=m*m:0}."],
          ["E₂ = {E1}·{n}/{=m*m:0} = {=E1*n/(m*m):1} kN/C.", "E₂ = {E1}·{n}/{=m*m:0} = {=E1*n/(m*m):1} kN/C.", "E₂ = {E1}·{n}/{=m*m:0} = {=E1*n/(m*m):1} kN/C."]),
      },
      { // k5 iki ölçümden üçüncüyü kestirme
        vars: { E1: { values: [90, 180, 360] }, r: { values: [2, 3] } },
        answer: "E1 / 9", distractors: ["E1 / 6", "E1 / 3", "E1 / 8", "E1 / 12"],
        figure: (v, f) => olcFig(f, { qx: 0, qet: "+q", pts: [{ x: v.r, et: "1", alt: f.n(v.E1) }, { x: 2 * v.r, et: "2", alt: f.n(v.E1 / 4) }, { x: 3 * v.r, et: "3", alt: "?" }], segs: [[0, v.r, f.n(v.r)], [v.r, 2 * v.r, f.n(v.r)], [2 * v.r, 3 * v.r, f.n(v.r)]], not: FC(f, "uzaklıklar cm, alanlar kN/C", "distances in cm, fields in kN/C", "Abstände in cm, Felder in kN/C") }),
        text: T("Bir öğrenci noktasal +q yükünden {r} cm uzakta {E1} kN/C, {=2*r:0} cm uzakta {=E1/4:1} kN/C ölçüyor. Bu iki ölçümün gösterdiği ilişkiye göre, yükten {=3*r:0} cm uzaktaki 3 noktasında alan kaç kN/C olmalıdır? (Ortam hava)",
          "A student measures {E1} kN/C at {r} cm from a point charge +q and {=E1/4:1} kN/C at {=2*r:0} cm. Using the relation these two readings show, what should the field be at point 3, {=3*r:0} cm from the charge, in kN/C? (The medium is air)",
          "Ein Schüler misst {r} cm von der Punktladung +q entfernt {E1} kN/C und in {=2*r:0} cm Abstand {=E1/4:1} kN/C. Welches Feld in kN/C sollte nach der Beziehung, die diese beiden Messungen zeigen, im Punkt 3, {=3*r:0} cm von der Ladung, herrschen? (Medium Luft)"),
        steps: ST(["Uzaklık 2 katına çıkınca alan 4'te birine inmiş: E ∝ 1/r².", "Doubling the distance cut the field to a quarter: E ∝ 1/r².", "Bei doppeltem Abstand sank das Feld auf ein Viertel: E ∝ 1/r²."],
          ["3 noktasında uzaklık 3 katı: E₃ = {E1}/9 = {=E1/9:1} kN/C.", "At point 3 the distance is 3 times: E₃ = {E1}/9 = {=E1/9:1} kN/C.", "In Punkt 3 ist der Abstand dreifach: E₃ = {E1}/9 = {=E1/9:1} kN/C."]),
      },
    ],
  });

  QB.add({
    id: "fiz11-elektrikalan-sonda-olcum-orta", subject: "fizik", topic: "elektrikalan", grade: 11, level: 2,
    aile: "k1011-ea-olcum", outcome: "FİZ.11.2.2", celdiriciIsaret: true,
    unit: "nC", decimals: 1,
    scenarios: [
      { // k1 ölçümden yük
        vars: { q: { values: [2, 3, 4, 5] }, r: { values: [3, 4, 5, 6] }, Eg: "round(900 * q / r ^ 2) / 10" },
        answer: "Eg * r ^ 2 / 90", distractors: ["Eg * r / 90", "Eg * r ^ 2 / 9", "Eg * r ^ 2 / 900", "Eg * r ^ 2 / 45"],
        figure: (v, f) => olcFig(f, { qx: 0, qet: "+q = ?", pts: [{ x: v.r, et: FC(f, "sonda", "probe", "Sonde"), alt: f.n(v.Eg) + " kN/C" }], segs: [[0, v.r, f.n(v.r) + " cm"]] }),
        text: T("Havada duran noktasal bir yükten {r} cm uzaktaki bir sonda, yükten dışa doğru {Eg} kN/C'luk alan ölçüyor. Yükün büyüklüğü kaç nC'dur? " + K9,
          "A probe {r} cm from a point charge in air measures a field of {Eg} kN/C pointing away from the charge. What is the charge, in nC? " + K9,
          "Eine Sonde {r} cm von einer Punktladung in Luft misst ein von der Ladung weg gerichtetes Feld von {Eg} kN/C. Wie groß ist die Ladung in nC? " + K9),
        steps: ST(["q = E·r²/k = {Eg}·10³ N/C · ({r}·10⁻² m)² / (9·10⁹).", "q = E·r²/k = {Eg}·10³ N/C · ({r}·10⁻² m)² / (9·10⁹).", "q = E·r²/k = {Eg}·10³ N/C · ({r}·10⁻² m)² / (9·10⁹)."],
          ["q = {=Eg*r*r/90:1}·10⁻⁹ C = {=Eg*r*r/90:1} nC (alan dışa doğru → pozitif).", "q = {=Eg*r*r/90:1}·10⁻⁹ C = {=Eg*r*r/90:1} nC (field outward → positive).", "q = {=Eg*r*r/90:1}·10⁻⁹ C = {=Eg*r*r/90:1} nC (Feld nach außen → positiv)."]),
      },
      { // k2 hedef alanın ölçüleceği uzaklık
        vars: { r1: { values: [2, 3, 4] }, E1: { values: [72, 90, 144] }, m: { values: [2, 3, 5] } },
        answer: "r1 * sqrt(m)", unit: "cm", distractors: ["r1 * m", "r1 / sqrt(m)", "r1 * m ^ 2", "r1 + m"],
        figure: (v, f) => olcFig(f, { qx: 0, qet: "+q", pts: [{ x: v.r1, et: "1", alt: f.n(v.E1) + " kN/C" }, { x: v.r1 * Math.sqrt(v.m), et: "2", alt: f.n(Math.round(10 * v.E1 / v.m) / 10) + " kN/C" }], segs: [[0, v.r1, f.n(v.r1) + " cm"], [0, v.r1 * Math.sqrt(v.m), "x = ?"]] }),
        text: T("Noktasal +q yükünden {r1} cm uzakta alan {E1} kN/C ölçülüyor. Aynı doğru üzerinde, yükten kaç cm uzakta alan {=E1/m:1} kN/C ölçülür? (Ortam hava)",
          "The field {r1} cm from a point charge +q is measured as {E1} kN/C. On the same line, at what distance from the charge, in cm, is the field {=E1/m:1} kN/C? (The medium is air)",
          "{r1} cm von der Punktladung +q entfernt wird ein Feld von {E1} kN/C gemessen. In welchem Abstand von der Ladung in cm misst man auf derselben Geraden {=E1/m:1} kN/C? (Medium Luft)"),
        steps: ST(["E₁/E₂ = (x/r₁)² → {m} = (x/{r1})².", "E₁/E₂ = (x/r₁)² → {m} = (x/{r1})².", "E₁/E₂ = (x/r₁)² → {m} = (x/{r1})²."],
          ["x = {r1}·√{m} = {=r1*sqrt(m):1} cm.", "x = {r1}·√{m} = {=r1*sqrt(m):1} cm.", "x = {r1}·√{m} = {=r1*sqrt(m):1} cm."]),
      },
      { // k3 bilinen yükle karşılaştırma
        vars: { q1: { values: [2, 4] }, r1: { values: [2, 3] }, q2: { values: [3, 5, 6] }, r2: { values: [4, 6] }, E1: "round(900 * q1 / r1 ^ 2) / 10", E2: "round(900 * q2 / r2 ^ 2) / 10" },
        answer: "q1 * E2 / E1 * (r2 / r1) ^ 2", distractors: ["q1 * E2 / E1", "q1 * E2 / E1 * r2 / r1", "q1 * E1 / E2 * (r2 / r1) ^ 2", "q1 * E2 / E1 * (r1 / r2) ^ 2"],
        figure: (v, f) => olcFig(f, { qx: 0, qet: "+" + f.n(v.q1) + " nC", pts: [{ x: v.r1, et: "A", alt: f.n(v.E1) + " kN/C" }, { x: v.r2, et: "B", alt: f.n(v.E2) + " kN/C" }], segs: [[0, v.r1, f.n(v.r1) + " cm"], [0, v.r2, f.n(v.r2) + " cm"]], not: FC(f, "B ölçümü: yük değiştirildikten sonra", "B: after the charge was replaced", "B: nach Austausch der Ladung") }),
        text: T("Bir sonda +{q1} nC'luk yükten {r1} cm uzaktaki A noktasında {E1} kN/C gösteriyor. Ardından bu yük kaldırılıp aynı yere bilinmeyen pozitif bir yük konuyor; sonda yükten {r2} cm uzaktaki B noktasında {E2} kN/C gösteriyor. Bilinmeyen yük kaç nC'dur? (k değeri kullanmadan oranla çözünüz, ortam hava)",
          "A probe reads {E1} kN/C at point A, {r1} cm from a +{q1} nC charge. This charge is then removed and an unknown positive charge is put in its place; the probe reads {E2} kN/C at point B, {r2} cm from it. What is the unknown charge, in nC? (Solve by ratios without using k; the medium is air)",
          "Eine Sonde zeigt im Punkt A, {r1} cm von einer Ladung +{q1} nC, {E1} kN/C. Dann wird diese Ladung entfernt und eine unbekannte positive Ladung an ihre Stelle gesetzt; die Sonde zeigt im Punkt B, {r2} cm davon, {E2} kN/C. Wie groß ist die unbekannte Ladung in nC? (Mit Verhältnissen ohne k lösen, Medium Luft)"),
        steps: ST(["E ∝ q/r² → q₂/q₁ = (E₂/E₁)·(r₂/r₁)².", "E ∝ q/r² → q₂/q₁ = (E₂/E₁)·(r₂/r₁)².", "E ∝ q/r² → q₂/q₁ = (E₂/E₁)·(r₂/r₁)²."],
          ["q₂ = {q1}·({E2}/{E1})·({r2}/{r1})² = {=q1*E2/E1*(r2/r1)^2:1} nC.", "q₂ = {q1}·({E2}/{E1})·({r2}/{r1})² = {=q1*E2/E1*(r2/r1)^2:1} nC.", "q₂ = {q1}·({E2}/{E1})·({r2}/{r1})² = {=q1*E2/E1*(r2/r1)^2:1} nC."]),
      },
      { // k4 alan yüke doğru: negatif yük
        vars: { q: { values: [2, 3, 4, 6] }, r: { values: [3, 5] }, Eg: "round(900 * q / r ^ 2) / 10" },
        answer: "-Eg * r ^ 2 / 90", distractors: ["Eg * r ^ 2 / 90", "-Eg * r / 90", "-Eg * r ^ 2 / 9", "-Eg * r ^ 2 / 900"],
        figure: (v, f) => olcFig(f, { qx: 0, qs: "−", qet: "q = ?", pts: [{ x: v.r, et: FC(f, "sonda", "probe", "Sonde"), alt: f.n(v.Eg) + " kN/C ←" }], segs: [[0, v.r, f.n(v.r) + " cm"]], not: FC(f, "ok: ölçülen alanın yönü", "arrow: direction of the measured field", "Pfeil: Richtung des gemessenen Feldes") }),
        text: T("Yükü bilinmeyen noktasal bir cisimden {r} cm uzaktaki sonda, cisme doğru yönelmiş {Eg} kN/C'luk bir alan ölçüyor. Cismin yükü kaç nC'dur? (İşaretiyle yazınız, ortam hava) " + K9,
          "A probe {r} cm from a point object of unknown charge measures a field of {Eg} kN/C pointing towards the object. What is the object's charge, in nC? (Give its sign; the medium is air) " + K9,
          "Eine Sonde {r} cm von einem punktförmigen Körper unbekannter Ladung misst ein zum Körper hin gerichtetes Feld von {Eg} kN/C. Wie groß ist die Ladung des Körpers in nC? (Mit Vorzeichen, Medium Luft) " + K9),
        steps: ST(["Alan yüke doğru yönelmişse yük negatiftir.", "A field pointing towards the charge means the charge is negative.", "Zeigt das Feld zur Ladung hin, ist die Ladung negativ."],
          ["|q| = E·r²/k = {Eg}·{r}²/90 = {=Eg*r*r/90:1} nC → q = −{=Eg*r*r/90:1} nC.", "|q| = E·r²/k = {Eg}·{r}²/90 = {=Eg*r*r/90:1} nC → q = −{=Eg*r*r/90:1} nC.", "|q| = E·r²/k = {Eg}·{r}²/90 = {=Eg*r*r/90:1} nC → q = −{=Eg*r*r/90:1} nC."]),
      },
      { // k5 deneme yüküne etkiyen kuvvetten yük
        vars: { q: { values: [2, 3, 4] }, r: { values: [3, 6] }, q0: { values: [2, 5] }, F: "round(900 * q0 * q / r ^ 2) / 10" },
        answer: "F * r ^ 2 / (90 * q0)", distractors: ["F * r ^ 2 / 90", "F * q0 * r ^ 2 / 90", "F * r / (90 * q0)", "F / q0"],
        figure: (v, f) => olcFig(f, { qx: 0, qet: "+q = ?", pts: [{ x: v.r, et: "+" + f.n(v.q0) + " nC", alt: "F = " + f.n(v.F) + " μN" }], segs: [[0, v.r, f.n(v.r) + " cm"]] }),
        text: T("Pozitif noktasal bir yükten {r} cm uzağa konan +{q0} nC'luk küçük bir deneme yüküne {F} μN'luk itme kuvveti etkiyor. Önce bu noktadaki elektrik alanı, sonra yükün büyüklüğünü bulunuz. Yük kaç nC'dur? (Ortam hava) " + K9,
          "A small test charge of +{q0} nC placed {r} cm from a positive point charge feels a repulsive force of {F} μN. First find the electric field at this point, then the charge. What is the charge, in nC? (The medium is air) " + K9,
          "Auf eine kleine Probeladung von +{q0} nC, die {r} cm von einer positiven Punktladung entfernt ist, wirkt eine abstoßende Kraft von {F} μN. Bestimme zuerst das Feld an dieser Stelle, dann die Ladung. Wie groß ist die Ladung in nC? (Medium Luft) " + K9),
        steps: ST(["E = F/q₀ = {F}·10⁻⁶ N / ({q0}·10⁻⁹ C) = {=F/q0:2} kN/C.", "E = F/q₀ = {F}·10⁻⁶ N / ({q0}·10⁻⁹ C) = {=F/q0:2} kN/C.", "E = F/q₀ = {F}·10⁻⁶ N / ({q0}·10⁻⁹ C) = {=F/q0:2} kN/C."],
          ["q = E·r²/k = {=F/q0:2}·{r}²/90 = {=F*r*r/(90*q0):1} nC.", "q = E·r²/k = {=F/q0:2}·{r}²/90 = {=F*r*r/(90*q0):1} nC.", "q = E·r²/k = {=F/q0:2}·{r}²/90 = {=F*r*r/(90*q0):1} nC."]),
      },
    ],
  });

  const R1 = "d / (sqrt(E1 / E2) - 1)";
  QB.add({
    id: "fiz11-elektrikalan-sonda-yuk-konumu-zor", subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    aile: "k1011-ea-olcum", outcome: "FİZ.11.2.2", celdiriciIsaret: true,
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 aynı taraftaki iki sondadan uzaklık
        vars: { r1: { values: [2, 3, 4, 5] }, n: { values: [2, 3] }, q: { values: [2, 4, 6] }, d: "(n - 1) * r1", E1: "90 * q / r1 ^ 2", E2: "E1 / n ^ 2" },
        answer: R1, distractors: ["d / (E1 / E2 - 1)", "d * sqrt(E1 / E2)", "d / sqrt(E1 / E2)", "d / (sqrt(E1 / E2) + 1)"],
        figure: (v, f) => olcFig(f, { qx: null, pts: [{ x: 0, et: "1", alt: f.n(Math.round(10 * v.E1) / 10) + " kN/C" }, { x: v.d, et: "2", alt: f.n(Math.round(100 * v.E2) / 100) + " kN/C" }], segs: [[0, v.d, f.n(v.d) + " cm"]], not: FC(f, "yük doğru üzerinde, 1'in solunda", "the charge is on the line, left of 1", "Ladung auf der Geraden, links von 1") }),
        text: T("Yeri bilinmeyen noktasal bir yük, bir doğru üzerinde 1 noktasının solundadır. Aynı doğru üzerinde, aralarında {d} cm bulunan iki sonda 1 noktasında {=E1:1} kN/C, 2 noktasında {=E2:2} kN/C ölçüyor. Yük 1 noktasından kaç cm uzaktadır?",
          "A point charge of unknown position lies on a line to the left of point 1. Two probes on the same line, {d} cm apart, measure {=E1:1} kN/C at point 1 and {=E2:2} kN/C at point 2. How far is the charge from point 1, in cm?",
          "Eine Punktladung unbekannter Lage befindet sich auf einer Geraden links vom Punkt 1. Zwei Sonden auf derselben Geraden im Abstand {d} cm messen in Punkt 1 {=E1:1} kN/C und in Punkt 2 {=E2:2} kN/C. Wie weit ist die Ladung von Punkt 1 entfernt, in cm?"),
        steps: ST(["E₁/E₂ = ((x + d)/x)² → (x + {d})/x = √({=E1:1}/{=E2:2}) = {=sqrt(E1/E2):2}.", "E₁/E₂ = ((x + d)/x)² → (x + {d})/x = √({=E1:1}/{=E2:2}) = {=sqrt(E1/E2):2}.", "E₁/E₂ = ((x + d)/x)² → (x + {d})/x = √({=E1:1}/{=E2:2}) = {=sqrt(E1/E2):2}."],
          ["x = {d}/({=sqrt(E1/E2):2} − 1) = {=" + R1 + ":1} cm.", "x = {d}/({=sqrt(E1/E2):2} − 1) = {=" + R1 + ":1} cm.", "x = {d}/({=sqrt(E1/E2):2} − 1) = {=" + R1 + ":1} cm."]),
      },
      { // k2 aynı ölçümlerden yükün büyüklüğü
        vars: { r1: { values: [2, 3, 4] }, n: { values: [2, 3] }, q: { values: [2, 4, 6] }, d: "(n - 1) * r1", E1: "90 * q / r1 ^ 2", E2: "E1 / n ^ 2" },
        answer: "E1 * (" + R1 + ") ^ 2 / 90", unit: "nC", distractors: ["E1 * d ^ 2 / 90", "E2 * (" + R1 + ") ^ 2 / 90", "E1 * (" + R1 + ") / 90", "E1 * (d + " + R1 + ") ^ 2 / 90"],
        figure: (v, f) => olcFig(f, { qx: null, pts: [{ x: 0, et: "K", alt: f.n(Math.round(10 * v.E1) / 10) + " kN/C" }, { x: v.d, et: "L", alt: f.n(Math.round(100 * v.E2) / 100) + " kN/C" }], segs: [[0, v.d, f.n(v.d) + " cm"]], not: FC(f, "+q: K'nin solunda, doğru üzerinde", "+q: left of K, on the line", "+q: links von K, auf der Geraden") }),
        text: T("Pozitif noktasal bir yük, bir doğru üzerinde K noktasının solunda bir yerdedir. K'de alan {=E1:1} kN/C, K'nin {d} cm sağındaki L'de {=E2:2} kN/C ölçülüyor. Önce yükün K'ye uzaklığını bulunuz. Yük kaç nC'dur? (Ortam hava) " + K9,
          "A positive point charge lies somewhere on a line to the left of point K. The field is {=E1:1} kN/C at K and {=E2:2} kN/C at L, {d} cm to the right of K. First find the distance of the charge from K. What is the charge, in nC? (The medium is air) " + K9,
          "Eine positive Punktladung liegt auf einer Geraden irgendwo links vom Punkt K. In K misst man {=E1:1} kN/C, in L, {d} cm rechts von K, {=E2:2} kN/C. Bestimme zuerst den Abstand der Ladung von K. Wie groß ist die Ladung in nC? (Medium Luft) " + K9),
        steps: ST(["(x + {d})/x = √(E_K/E_L) = {=sqrt(E1/E2):2} → x = {=" + R1 + ":1} cm.", "(x + {d})/x = √(E_K/E_L) = {=sqrt(E1/E2):2} → x = {=" + R1 + ":1} cm.", "(x + {d})/x = √(E_K/E_L) = {=sqrt(E1/E2):2} → x = {=" + R1 + ":1} cm."],
          ["q = E_K·x²/k = {=E1:1}·{=" + R1 + ":1}²/90 = {=E1*(" + R1 + ")^2/90:1} nC.", "q = E_K·x²/k = {=E1:1}·{=" + R1 + ":1}²/90 = {=E1*(" + R1 + ")^2/90:1} nC.", "q = E_K·x²/k = {=E1:1}·{=" + R1 + ":1}²/90 = {=E1*(" + R1 + ")^2/90:1} nC."]),
      },
      { // k3 sondalar yükün iki yanında
        vars: { r1: { values: [2, 3, 4] }, n: { values: [2, 3] }, q: { values: [3, 6] }, d: "(1 + n) * r1", E1: "90 * q / r1 ^ 2", E2: "E1 / n ^ 2" },
        answer: "d / (1 + sqrt(E1 / E2))", distractors: ["d / (sqrt(E1 / E2) - 1)", "d / 2", "d * sqrt(E2 / E1)", "d / (1 + E1 / E2)"],
        figure: (v, f) => olcFig(f, { qx: null, pts: [{ x: 0, et: "1", alt: "← " + f.n(Math.round(10 * v.E1) / 10) + " kN/C" }, { x: v.d, et: "2", alt: f.n(Math.round(100 * v.E2) / 100) + " kN/C →" }], segs: [[0, v.d, f.n(v.d) + " cm"]], not: FC(f, "yük 1 ile 2 arasında", "the charge is between 1 and 2", "Ladung zwischen 1 und 2") }),
        text: T("Aralarında {d} cm bulunan 1 ve 2 noktalarındaki sondalar, aynı doğru üzerinde ikisinin arasında bulunan pozitif bir yükün alanını ölçüyor: 1'de sola doğru {=E1:1} kN/C, 2'de sağa doğru {=E2:2} kN/C. Yük 1 noktasından kaç cm uzaktadır?",
          "Probes at points 1 and 2, {d} cm apart, measure the field of a positive charge that lies on the same line between them: {=E1:1} kN/C to the left at 1 and {=E2:2} kN/C to the right at 2. How far is the charge from point 1, in cm?",
          "Sonden in den Punkten 1 und 2 im Abstand {d} cm messen das Feld einer positiven Ladung, die auf derselben Geraden zwischen ihnen liegt: in 1 {=E1:1} kN/C nach links, in 2 {=E2:2} kN/C nach rechts. Wie weit ist die Ladung von Punkt 1 entfernt, in cm?"),
        steps: ST(["x₁ + x₂ = {d} ve E₁/E₂ = (x₂/x₁)² → x₂ = {=sqrt(E1/E2):2}·x₁.", "x₁ + x₂ = {d} and E₁/E₂ = (x₂/x₁)² → x₂ = {=sqrt(E1/E2):2}·x₁.", "x₁ + x₂ = {d} und E₁/E₂ = (x₂/x₁)² → x₂ = {=sqrt(E1/E2):2}·x₁."],
          ["x₁ = {d}/(1 + {=sqrt(E1/E2):2}) = {=d/(1+sqrt(E1/E2)):1} cm.", "x₁ = {d}/(1 + {=sqrt(E1/E2):2}) = {=d/(1+sqrt(E1/E2)):1} cm.", "x₁ = {d}/(1 + {=sqrt(E1/E2):2}) = {=d/(1+sqrt(E1/E2)):1} cm."]),
      },
      { // k4 iki sondanın orta noktasındaki alan
        vars: { r1: { values: [2, 4] }, n: { values: [2, 3] }, q: { values: [8, 16] }, d: "(n - 1) * r1", E1: "90 * q / r1 ^ 2", E2: "E1 / n ^ 2" },
        answer: "E1 * (" + R1 + ") ^ 2 / (" + R1 + " + d / 2) ^ 2", unit: "kN/C", decimals: 2, distractors: ["(E1 + E2) / 2", "sqrt(E1 * E2)", "E1 / 4", "2 * E2"],
        figure: (v, f) => olcFig(f, { qx: null, pts: [{ x: 0, et: "A", alt: f.n(Math.round(10 * v.E1) / 10) }, { x: v.d / 2, et: "M", alt: "?" }, { x: v.d, et: "B", alt: f.n(Math.round(100 * v.E2) / 100) }], segs: [[0, v.d / 2, f.n(v.d / 2) + " cm"], [v.d / 2, v.d, f.n(v.d / 2) + " cm"]], not: FC(f, "+q: A'nın solunda; alanlar kN/C", "+q: left of A; fields in kN/C", "+q: links von A; Felder in kN/C") }),
        text: T("Pozitif noktasal bir yük bir doğru üzerinde A'nın solundadır. A'da {=E1:1} kN/C, A'nın {d} cm sağındaki B'de {=E2:2} kN/C ölçülüyor. AB'nin orta noktası M'de alan kaç kN/C'dir? (Ortalama almak yanlış sonuç verir.)",
          "A positive point charge lies on a line to the left of A. The field is {=E1:1} kN/C at A and {=E2:2} kN/C at B, {d} cm to the right of A. What is the field at M, the midpoint of AB, in kN/C? (Taking the average gives a wrong result.)",
          "Eine positive Punktladung liegt auf einer Geraden links von A. In A misst man {=E1:1} kN/C, in B, {d} cm rechts von A, {=E2:2} kN/C. Wie groß ist das Feld im Mittelpunkt M von AB, in kN/C? (Mitteln liefert ein falsches Ergebnis.)"),
        steps: ST(["(x + {d})/x = √(E_A/E_B) → yükün A'ya uzaklığı x = {=" + R1 + ":1} cm; M'ye uzaklığı {=" + R1 + "+d/2:1} cm.", "(x + {d})/x = √(E_A/E_B) → distance of the charge from A: x = {=" + R1 + ":1} cm; from M: {=" + R1 + "+d/2:1} cm.", "(x + {d})/x = √(E_A/E_B) → Abstand der Ladung von A: x = {=" + R1 + ":1} cm; von M: {=" + R1 + "+d/2:1} cm."],
          ["E_M = E_A·(x/r_M)² = {=E1:1}·({=" + R1 + ":1}/{=" + R1 + "+d/2:1})² = {=E1*(" + R1 + ")^2/(" + R1 + "+d/2)^2:1} kN/C.", "E_M = E_A·(x/r_M)² = {=E1:1}·({=" + R1 + ":1}/{=" + R1 + "+d/2:1})² = {=E1*(" + R1 + ")^2/(" + R1 + "+d/2)^2:1} kN/C.", "E_M = E_A·(x/r_M)² = {=E1:1}·({=" + R1 + ":1}/{=" + R1 + "+d/2:1})² = {=E1*(" + R1 + ")^2/(" + R1 + "+d/2)^2:1} kN/C."]),
      },
      { // k5 sonda yaklaştırılınca okuma artıyor
        vars: { r0: { values: [6, 12] }, n: { values: [2, 3] }, q: { values: [2, 4] }, x: "r0 * (n - 1) / n", E1: "90 * q / r0 ^ 2", E2: "E1 * n ^ 2" },
        answer: "x * sqrt(E2 / E1) / (sqrt(E2 / E1) - 1)", distractors: ["x / (sqrt(E2 / E1) - 1)", "x * sqrt(E2 / E1)", "x * E2 / E1", "x / (E2 / E1 - 1)"],
        figure: (v, f) => olcFig(f, { qx: null, pts: [{ x: 0, et: FC(f, "son", "end", "Ende"), alt: f.n(Math.round(100 * v.E2) / 100) }, { x: v.x, et: FC(f, "ilk", "start", "Anfang"), alt: f.n(Math.round(100 * v.E1) / 100) }], segs: [[0, v.x, f.n(v.x) + " cm"]], not: FC(f, "sonda yüke doğru kaydırıldı (kN/C)", "probe moved towards the charge (kN/C)", "Sonde zur Ladung hin verschoben (kN/C)") }),
        text: T("Bir sonda, noktasal bir yükün alanını {=E1:2} kN/C olarak ölçüyor. Sonda yükün bulunduğu doğrultuda yüke doğru {x} cm kaydırılınca {=E2:2} kN/C gösteriyor. Sondanın ilk konumu yüke kaç cm uzaktaydı?",
          "A probe measures the field of a point charge as {=E1:2} kN/C. When the probe is moved {x} cm towards the charge along the line to it, it reads {=E2:2} kN/C. How far from the charge was the probe at first, in cm?",
          "Eine Sonde misst das Feld einer Punktladung zu {=E1:2} kN/C. Wird sie entlang der Verbindungslinie um {x} cm zur Ladung hin verschoben, zeigt sie {=E2:2} kN/C. Wie weit war die Sonde anfangs von der Ladung entfernt, in cm?"),
        steps: ST(["E₂/E₁ = (r/(r − {x}))² → r/(r − {x}) = √({=E2/E1:2}) = {=sqrt(E2/E1):2}.", "E₂/E₁ = (r/(r − {x}))² → r/(r − {x}) = √({=E2/E1:2}) = {=sqrt(E2/E1):2}.", "E₂/E₁ = (r/(r − {x}))² → r/(r − {x}) = √({=E2/E1:2}) = {=sqrt(E2/E1):2}."],
          ["r = {x}·{=sqrt(E2/E1):2}/({=sqrt(E2/E1):2} − 1) = {=x*sqrt(E2/E1)/(sqrt(E2/E1)-1):1} cm.", "r = {x}·{=sqrt(E2/E1):2}/({=sqrt(E2/E1):2} − 1) = {=x*sqrt(E2/E1)/(sqrt(E2/E1)-1):1} cm.", "r = {x}·{=sqrt(E2/E1):2}/({=sqrt(E2/E1):2} − 1) = {=x*sqrt(E2/E1)/(sqrt(E2/E1)-1):1} cm."]),
      },
    ],
  });

  // ---------- Aile "k1011-ea-ucgen" (zor): eşkenar üçgenin tepesinde bileşke alan ----------
  const EA3 = "90 * abs(qa) / a ^ 2", EB3 = "90 * abs(qb) / a ^ 2";
  const AYNI = "sqrt((" + EA3 + ") ^ 2 + (" + EB3 + ") ^ 2 + (" + EA3 + ") * (" + EB3 + "))";
  const ZIT = "sqrt((" + EA3 + ") ^ 2 + (" + EB3 + ") ^ 2 - (" + EA3 + ") * (" + EB3 + "))";
  QB.add({
    id: "fiz11-elektrikalan-eskenar-bileske-zor", subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    aile: "k1011-ea-ucgen", outcome: "FİZ.11.2.2", celdiriciIsaret: true,
    unit: "kN/C", decimals: 1,
    scenarios: [
      { // k1 aynı işaretli iki yük
        vars: { qa: { values: [2, 4, 6] }, qb: { values: [3, 5] }, a: { values: [3, 6] } },
        answer: AYNI, distractors: [EA3 + " + " + EB3, "sqrt((" + EA3 + ") ^ 2 + (" + EB3 + ") ^ 2)", ZIT, "abs(" + EA3 + " - " + EB3 + ")"],
        figure: (v, f) => ucgenFig(f, { qa: v.qa, qb: v.qb, a: v.a }),
        text: T("Kenar uzunluğu {a} cm olan eşkenar üçgenin A köşesinde +{qa} nC, B köşesinde +{qb} nC'luk noktasal yükler sabitlenmiştir. C köşesindeki bileşke elektrik alanın büyüklüğü kaç kN/C'dir? (Ortam hava, cos 60° = 0,5) " + K9,
          "Point charges of +{qa} nC at vertex A and +{qb} nC at vertex B are fixed on an equilateral triangle of side {a} cm. What is the magnitude of the net electric field at vertex C, in kN/C? (The medium is air, cos 60° = 0.5) " + K9,
          "An den Ecken A und B eines gleichseitigen Dreiecks mit der Seitenlänge {a} cm sind die Punktladungen +{qa} nC und +{qb} nC befestigt. Wie groß ist das resultierende elektrische Feld an der Ecke C in kN/C? (Medium Luft, cos 60° = 0,5) " + K9),
        steps: ST(["E_A = {=" + EA3 + ":1} kN/C (AC doğrultusunda, A'dan uzağa), E_B = {=" + EB3 + ":1} kN/C (BC doğrultusunda, B'den uzağa); aralarındaki açı 60°.", "E_A = {=" + EA3 + ":1} kN/C (along AC, away from A), E_B = {=" + EB3 + ":1} kN/C (along BC, away from B); the angle between them is 60°.", "E_A = {=" + EA3 + ":1} kN/C (entlang AC, von A weg), E_B = {=" + EB3 + ":1} kN/C (entlang BC, von B weg); der Winkel dazwischen beträgt 60°."],
          ["E² = E_A² + E_B² + 2·E_A·E_B·cos 60° → E = {=" + AYNI + ":1} kN/C.", "E² = E_A² + E_B² + 2·E_A·E_B·cos 60° → E = {=" + AYNI + ":1} kN/C.", "E² = E_A² + E_B² + 2·E_A·E_B·cos 60° → E = {=" + AYNI + ":1} kN/C."]),
      },
      { // k2 zıt işaretli yükler
        vars: { qa: { values: [3, 5, 6] }, qb: { values: [-2, -4, -6] }, a: { values: [3, 6] } },
        where: "qa != abs(qb)",
        answer: ZIT, distractors: [AYNI, EA3 + " + " + EB3, "sqrt((" + EA3 + ") ^ 2 + (" + EB3 + ") ^ 2)", "abs(" + EA3 + " - " + EB3 + ")"],
        figure: (v, f) => ucgenFig(f, { qa: v.qa, qb: v.qb, a: v.a }),
        text: T("Kenarı {a} cm olan eşkenar üçgenin A köşesinde +{qa} nC, B köşesinde {qb} nC'luk yük vardır. C köşesindeki bileşke elektrik alan kaç kN/C'dir? (Ortam hava, cos 120° = −0,5) " + K9,
          "An equilateral triangle of side {a} cm has a charge of +{qa} nC at vertex A and {qb} nC at vertex B. What is the net electric field at vertex C, in kN/C? (The medium is air, cos 120° = −0.5) " + K9,
          "Ein gleichseitiges Dreieck mit der Seitenlänge {a} cm trägt an der Ecke A +{qa} nC und an der Ecke B {qb} nC. Wie groß ist das resultierende elektrische Feld an der Ecke C in kN/C? (Medium Luft, cos 120° = −0,5) " + K9),
        steps: ST(["E_A = {=" + EA3 + ":1} kN/C (A'dan uzağa), E_B = {=" + EB3 + ":1} kN/C (B'ye doğru, yük negatif); bu iki vektör arasındaki açı 120°'dir.", "E_A = {=" + EA3 + ":1} kN/C (away from A), E_B = {=" + EB3 + ":1} kN/C (towards B, the charge is negative); the angle between these vectors is 120°.", "E_A = {=" + EA3 + ":1} kN/C (von A weg), E_B = {=" + EB3 + ":1} kN/C (zu B hin, die Ladung ist negativ); der Winkel zwischen den Vektoren beträgt 120°."],
          ["E² = E_A² + E_B² − E_A·E_B → E = {=" + ZIT + ":1} kN/C.", "E² = E_A² + E_B² − E_A·E_B → E = {=" + ZIT + ":1} kN/C.", "E² = E_A² + E_B² − E_A·E_B → E = {=" + ZIT + ":1} kN/C."]),
      },
      { // k3 tepedeki deneme yüküne kuvvet
        vars: { qa: { values: [3, 6] }, qb: { values: [-3, -6] }, a: { values: [3, 6] }, q0: { values: [2, 4] } },
        answer: "q0 * " + ZIT, unit: "μN", decimals: 0,
        distractors: ["q0 * " + AYNI, "q0 * (" + EA3 + " + " + EB3 + ")", ZIT, "q0 * sqrt((" + EA3 + ") ^ 2 + (" + EB3 + ") ^ 2)"],
        figure: (v, f) => ucgenFig(f, { qa: v.qa, qb: v.qb, a: v.a, q0: 1, q0et: "+" + f.n(v.q0) + " nC" }),
        text: T("Kenarı {a} cm olan eşkenar üçgenin A köşesinde +{qa} nC, B köşesinde {qb} nC'luk yükler sabittir. C köşesine +{q0} nC'luk küçük bir yük konuyor. Bu yüke etkiyen bileşke elektriksel kuvvet kaç μN'dur? (Ortam hava) " + K9,
          "Charges of +{qa} nC at vertex A and {qb} nC at vertex B are fixed on an equilateral triangle of side {a} cm. A small charge of +{q0} nC is placed at vertex C. What is the net electric force on it, in μN? (The medium is air) " + K9,
          "An einem gleichseitigen Dreieck mit der Seitenlänge {a} cm sind an der Ecke A +{qa} nC und an der Ecke B {qb} nC befestigt. An die Ecke C wird eine kleine Ladung von +{q0} nC gebracht. Wie groß ist die resultierende elektrische Kraft auf sie in μN? (Medium Luft) " + K9),
        steps: ST(["C'deki alan: alanlar arasındaki açı 120° → E = √(E_A² + E_B² − E_A·E_B) = {=" + ZIT + ":1} kN/C.", "Field at C: the angle between the fields is 120° → E = √(E_A² + E_B² − E_A·E_B) = {=" + ZIT + ":1} kN/C.", "Feld in C: der Winkel zwischen den Feldern beträgt 120° → E = √(E_A² + E_B² − E_A·E_B) = {=" + ZIT + ":1} kN/C."],
          ["F = q₀·E = {q0}·{=" + ZIT + ":1} = {=q0*" + ZIT + ":0} μN.", "F = q₀·E = {q0}·{=" + ZIT + ":1} = {=q0*" + ZIT + ":0} μN.", "F = q₀·E = {q0}·{=" + ZIT + ":1} = {=q0*" + ZIT + ":0} μN."]),
      },
      { // k4 üç eşit yükten biri kaldırılınca merkezdeki alan
        vars: { q: { values: [2, 4, 5] }, a: { values: [3, 6] } },
        answer: "270 * q / a ^ 2", distractors: ["0", "540 * q / a ^ 2", "90 * q / a ^ 2", "270 * sqrt(3) * q / a ^ 2"],
        figure: (v, f) => ucgenFig(f, { qa: v.q, qb: v.q, a: v.a, merkez: true, cBos: true, cEt: FC(f, "C: yük kaldırıldı", "C: charge removed", "C: Ladung entfernt") }),
        text: T("Kenarı {a} cm olan eşkenar üçgenin üç köşesinde de +{q} nC'luk yükler varken üçgenin ağırlık merkezi O'da alan sıfırdır. C köşesindeki yük kaldırılırsa O noktasındaki elektrik alan kaç kN/C olur? (O'nun köşelere uzaklığı a/√3'tür, ortam hava) " + K9,
          "With charges of +{q} nC at all three vertices of an equilateral triangle of side {a} cm, the field at the centroid O is zero. If the charge at vertex C is removed, what is the electric field at O, in kN/C? (The distance of O from each vertex is a/√3; the medium is air) " + K9,
          "Liegen an allen drei Ecken eines gleichseitigen Dreiecks mit der Seitenlänge {a} cm je +{q} nC, ist das Feld im Schwerpunkt O null. Wie groß ist das elektrische Feld in O in kN/C, wenn die Ladung an der Ecke C entfernt wird? (O ist von jeder Ecke a/√3 entfernt, Medium Luft) " + K9),
        steps: ST(["Üç yükün alanı toplamı sıfır olduğuna göre A ve B'nin alanları toplamı, C'deki yükün alanına eşit ve zıt yönlüdür.", "Since the three fields add up to zero, the fields of A and B together are equal and opposite to the field of the charge at C.", "Da die drei Felder zusammen null ergeben, ist die Summe der Felder von A und B gleich groß und entgegengesetzt zum Feld der Ladung in C."],
          ["E = k·q/(a/√3)² = 3·90·{q}/{a}² = {=270*q/(a*a):1} kN/C (O'dan C'ye doğru).", "E = k·q/(a/√3)² = 3·90·{q}/{a}² = {=270*q/(a*a):1} kN/C (from O towards C).", "E = k·q/(a/√3)² = 3·90·{q}/{a}² = {=270*q/(a*a):1} kN/C (von O zu C hin)."]),
      },
      { // k5 ölçülen bileşke alandan bilinmeyen yük
        vars: { qa: { values: [2, 4] }, qb: { values: [3, 5, 6] }, a: { values: [3, 6] }, Em: "round(10 * " + AYNI + ") / 10" },
        answer: "(-(" + EA3 + ") + sqrt(4 * Em ^ 2 - 3 * (" + EA3 + ") ^ 2)) / 2 * a ^ 2 / 90", unit: "nC",
        distractors: ["(Em - " + EA3 + ") * a ^ 2 / 90", "sqrt(Em ^ 2 - (" + EA3 + ") ^ 2) * a ^ 2 / 90", "Em * a ^ 2 / 90", "(-(" + EA3 + ") + sqrt(4 * Em ^ 2 - 3 * (" + EA3 + ") ^ 2)) * a ^ 2 / 90"],
        figure: (v, f) => ucgenFig(f, { qa: v.qa, qb: 1, qbEt: "+? nC", a: v.a, not: "E_C = " + f.n(v.Em) + " kN/C" }),
        text: T("Kenarı {a} cm olan eşkenar üçgenin A köşesinde +{qa} nC'luk yük, B köşesinde değeri bilinmeyen pozitif bir yük vardır. C köşesinde bileşke alan {Em} kN/C ölçülüyor. B'deki yük kaç nC'dur? (Ortam hava) " + K9,
          "An equilateral triangle of side {a} cm has a charge of +{qa} nC at vertex A and an unknown positive charge at vertex B. The net field at vertex C is measured as {Em} kN/C. What is the charge at B, in nC? (The medium is air) " + K9,
          "Ein gleichseitiges Dreieck mit der Seitenlänge {a} cm trägt an der Ecke A +{qa} nC und an der Ecke B eine unbekannte positive Ladung. An der Ecke C wird ein resultierendes Feld von {Em} kN/C gemessen. Wie groß ist die Ladung in B in nC? (Medium Luft) " + K9),
        steps: ST(["E_A = {=" + EA3 + ":1} kN/C; alanlar arası açı 60° → E² = E_A² + E_B² + E_A·E_B.", "E_A = {=" + EA3 + ":1} kN/C; the angle between the fields is 60° → E² = E_A² + E_B² + E_A·E_B.", "E_A = {=" + EA3 + ":1} kN/C; der Winkel zwischen den Feldern beträgt 60° → E² = E_A² + E_B² + E_A·E_B."],
          ["E_B² + {=" + EA3 + ":1}·E_B + {=(" + EA3 + ")^2:1} − {Em}² = 0 → E_B = {=(-(" + EA3 + ")+sqrt(4*Em^2-3*(" + EA3 + ")^2))/2:1} kN/C.", "E_B² + {=" + EA3 + ":1}·E_B + {=(" + EA3 + ")^2:1} − {Em}² = 0 → E_B = {=(-(" + EA3 + ")+sqrt(4*Em^2-3*(" + EA3 + ")^2))/2:1} kN/C.", "E_B² + {=" + EA3 + ":1}·E_B + {=(" + EA3 + ")^2:1} − {Em}² = 0 → E_B = {=(-(" + EA3 + ")+sqrt(4*Em^2-3*(" + EA3 + ")^2))/2:1} kN/C."],
          ["q_B = E_B·a²/k = {=(-(" + EA3 + ")+sqrt(4*Em^2-3*(" + EA3 + ")^2))/2*a*a/90:1} nC.", "q_B = E_B·a²/k = {=(-(" + EA3 + ")+sqrt(4*Em^2-3*(" + EA3 + ")^2))/2*a*a/90:1} nC.", "q_B = E_B·a²/k = {=(-(" + EA3 + ")+sqrt(4*Em^2-3*(" + EA3 + ")^2))/2*a*a/90:1} nC."]),
      },
    ],
  });

  // ---------- Aile "k1011-ea-kabuk" (zor): iletken kabuk ve içindeki yük (Faraday kafesi) ----------
  const KABUK = (tr, en, de) => T("İç yarıçapı R₁ = {R1} cm, dış yarıçapı R₂ = {R2} cm olan kalın, iletken küresel bir kabuğun merkezine yalıtkan bir iple " + tr,
    "A thick conducting spherical shell has inner radius R₁ = {R1} cm and outer radius R₂ = {R2} cm. Hung on an insulating thread at its centre " + en,
    "Eine dicke leitende Kugelschale hat den Innenradius R₁ = {R1} cm und den Außenradius R₂ = {R2} cm. An einem isolierenden Faden in ihrem Mittelpunkt " + de);
  QB.add({
    id: "fiz11-elektrikalan-kabuk-faraday-zor", subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    aile: "k1011-ea-kabuk", outcome: "FİZ.11.2.3", celdiriciIsaret: true,
    unit: "kN/C", decimals: 2,
    scenarios: [
      { // k1 yüksüz kabuk, dışarıdaki alan
        vars: { q: { values: [2, 4, 6] }, r: { values: [10, 15, 20] }, R1: { values: [4, 5] }, R2: { values: [7, 8] } },
        answer: "90 * q / r ^ 2", distractors: ["0", "180 * q / r ^ 2", "90 * q / R2 ^ 2", "90 * q / (r - R2) ^ 2"],
        figure: (v, f) => kabukFig(f, { q: v.q, Qet: FC(f, "yüksüz kabuk", "neutral shell", "neutrale Schale"), P: "dis", not: "r = " + f.n(v.r) + " cm" }),
        text: KABUK("+{q} nC'luk küçük bir yük asılmıştır; kabuğun kendisi yüksüzdür. Merkezden r = {r} cm uzaktaki P noktasında elektrik alan kaç kN/C'dir? (Ortam hava) " + K9,
          "is a small charge of +{q} nC; the shell itself is neutral. What is the electric field at point P, r = {r} cm from the centre, in kN/C? (The medium is air) " + K9,
          "hängt eine kleine Ladung von +{q} nC; die Schale selbst ist neutral. Wie groß ist das elektrische Feld im Punkt P, r = {r} cm vom Mittelpunkt, in kN/C? (Medium Luft) " + K9),
        steps: ST(["İç yüzeyde −{q} nC, dış yüzeyde +{q} nC birikir (etkiyle yüklenme); dış yüzeydeki yük düzgün dağılır.", "−{q} nC gathers on the inner surface and +{q} nC on the outer surface (induction); the outer charge spreads evenly.", "Auf der Innenfläche sammeln sich −{q} nC, auf der Außenfläche +{q} nC (Influenz); die äußere Ladung verteilt sich gleichmäßig."],
          ["Dışarıda alan, toplam yük merkezdeymiş gibidir: E = 90·{q}/{r}² = {=90*q/(r*r):2} kN/C.", "Outside, the field is as if the total charge sat at the centre: E = 90·{q}/{r}² = {=90*q/(r*r):2} kN/C.", "Außen wirkt die Gesamtladung wie im Mittelpunkt: E = 90·{q}/{r}² = {=90*q/(r*r):2} kN/C."]),
      },
      { // k2 yüklü kabuk, dışarıdaki alan
        vars: { q: { values: [3, 5] }, Q: { values: [-8, -1, 2, 4] }, r: { values: [10, 15, 30] }, R1: { values: [4, 5] }, R2: { values: [7, 8] } },
        where: "q + Q != 0",
        answer: "90 * abs(q + Q) / r ^ 2", distractors: ["90 * (abs(q) + abs(Q)) / r ^ 2", "90 * abs(Q) / r ^ 2", "90 * q / r ^ 2", "90 * abs(q - Q) / r ^ 2"],
        figure: (v, f) => kabukFig(f, { q: v.q, Qet: FC(f, "kabuk: ", "shell: ", "Schale: ") + qy(f, v.Q), P: "dis", not: "r = " + f.n(v.r) + " cm" }),
        text: T("Önceden {Q} nC yüklenmiş kalın bir metal küre kabuğun (R₁ = {R1} cm, R₂ = {R2} cm) içine, bir delikten yalıtkan bir çubukla +{q} nC'luk bir bilye indirilip tam ortada tutuluyor; bilye kabuğa değmiyor. Kabuğun merkezinden r = {r} cm uzaktaki P noktasında alanın büyüklüğü kaç kN/C'dir? (Ortam hava) " + K9,
          "A thick metal spherical shell (R₁ = {R1} cm, R₂ = {R2} cm) was charged with {Q} nC beforehand. A bead of +{q} nC is lowered through a small hole on an insulating rod and held exactly at the centre without touching the shell. What is the magnitude of the field at point P, r = {r} cm from the centre of the shell, in kN/C? (The medium is air) " + K9,
          "Eine dicke Metall-Kugelschale (R₁ = {R1} cm, R₂ = {R2} cm) wurde vorher mit {Q} nC geladen. Durch ein kleines Loch wird an einem isolierenden Stab eine Perle mit +{q} nC hinabgelassen und genau im Mittelpunkt gehalten, ohne die Schale zu berühren. Wie groß ist das Feld im Punkt P, r = {r} cm vom Mittelpunkt der Schale, in kN/C? (Medium Luft) " + K9),
        steps: ST(["İç yüzey: −{q} nC; dış yüzey: {Q} + {q} = {=Q+q:0} nC.", "Inner surface: −{q} nC; outer surface: {Q} + {q} = {=Q+q:0} nC.", "Innenfläche: −{q} nC; Außenfläche: {Q} + {q} = {=Q+q:0} nC."],
          ["Dışarıdaki alanı yalnız dış yüzey yükü belirler: E = 90·{=abs(Q+q):0}/{r}² = {=90*abs(q+Q)/(r*r):2} kN/C.", "Only the outer surface charge sets the field outside: E = 90·{=abs(Q+q):0}/{r}² = {=90*abs(q+Q)/(r*r):2} kN/C.", "Außen bestimmt nur die Ladung der Außenfläche das Feld: E = 90·{=abs(Q+q):0}/{r}² = {=90*abs(q+Q)/(r*r):2} kN/C."]),
      },
      { // k3 dış yüzeydeki yük
        vars: { q: { values: [2, 3, 5] }, Q: { values: [-6, -4, 4, 6] }, R1: { values: [4, 5] }, R2: { values: [7, 8] } },
        where: "q + Q != 0",
        answer: "q + Q", unit: "nC", decimals: 0, distractors: ["Q", "q", "Q - q", "-q"],
        figure: (v, f) => kabukFig(f, { q: v.q, Qet: FC(f, "kabuk: ", "shell: ", "Schale: ") + qy(f, v.Q) }),
        text: KABUK("+{q} nC'luk küçük bir yük asılmıştır; kabuğun net yükü {Q} nC'dur. Denge kurulduğunda kabuğun dış yüzeyinde kaç nC yük bulunur?",
          "is a small charge of +{q} nC; the net charge of the shell is {Q} nC. When equilibrium is reached, how much charge is on the outer surface of the shell, in nC?",
          "hängt eine kleine Ladung von +{q} nC; die Nettoladung der Schale beträgt {Q} nC. Wie viel Ladung in nC befindet sich im Gleichgewicht auf der Außenfläche der Schale?"),
        steps: ST(["İletkenin içinde (metal duvarda) alan sıfır olmalı; bunun için iç yüzeyde −{q} nC toplanır.", "The field inside the conductor (in the metal wall) must be zero, so −{q} nC gathers on the inner surface.", "Im Leiter (in der Metallwand) muss das Feld null sein; dazu sammeln sich auf der Innenfläche −{q} nC."],
          ["Kabuğun net yükü korunur: dış yüzey = {Q} − (−{q}) = {=q+Q:0} nC.", "The shell's net charge is conserved: outer surface = {Q} − (−{q}) = {=q+Q:0} nC.", "Die Nettoladung der Schale bleibt erhalten: Außenfläche = {Q} − (−{q}) = {=q+Q:0} nC."]),
      },
      { // k4 kovuğun içindeki alan
        vars: { q: { values: [2, 4] }, Q: { values: [3, 6, -5] }, R1: { values: [6, 8] }, R2: { values: [10, 12] }, r: { values: [2, 3, 4] } },
        answer: "90 * q / r ^ 2", decimals: 2, distractors: ["90 * abs(q + Q) / r ^ 2", "0", "90 * q / R1 ^ 2", "90 * abs(Q) / r ^ 2"],
        figure: (v, f) => kabukFig(f, { q: v.q, Qet: FC(f, "kabuk: ", "shell: ", "Schale: ") + qy(f, v.Q), P: "ic", not: "r = " + f.n(v.r) + " cm" }),
        text: KABUK("+{q} nC'luk küçük bir yük asılmıştır; kabuğun net yükü {Q} nC'dur. Kabuğun içindeki boşlukta, merkezden r = {r} cm uzaktaki P noktasında alan kaç kN/C'dir? (Boşlukta hava var) " + K9,
          "is a small charge of +{q} nC; the net charge of the shell is {Q} nC. What is the field at point P in the cavity inside the shell, r = {r} cm from the centre, in kN/C? (The cavity contains air) " + K9,
          "hängt eine kleine Ladung von +{q} nC; die Nettoladung der Schale beträgt {Q} nC. Wie groß ist das Feld im Punkt P im Hohlraum der Schale, r = {r} cm vom Mittelpunkt, in kN/C? (Im Hohlraum ist Luft) " + K9),
        steps: ST(["Kabuk yüzeylerindeki yükler düzgün dağılmış küresel katmanlardır; içlerinde alan oluşturmazlar.", "The charges on the shell's surfaces are evenly spread spherical layers; they produce no field inside themselves.", "Die Ladungen auf den Schalenflächen sind gleichmäßig verteilte Kugelschichten; in ihrem Inneren erzeugen sie kein Feld."],
          ["P'deki alanı yalnız merkezdeki yük oluşturur: E = 90·{q}/{r}² = {=90*q/(r*r):1} kN/C; kabuğun yükü sonucu değiştirmez.", "Only the central charge produces the field at P: E = 90·{q}/{r}² = {=90*q/(r*r):1} kN/C; the shell's charge does not change it.", "Nur die Ladung im Mittelpunkt erzeugt das Feld in P: E = 90·{q}/{r}² = {=90*q/(r*r):1} kN/C; die Ladung der Schale ändert es nicht."]),
      },
      { // k5 dışarıdaki ölçümden kabuğun yükü
        vars: { q: { values: [2, 4] }, Q: { values: [3, 5, 6] }, r: { values: [10, 15] }, R1: { values: [4, 5] }, R2: { values: [7, 8] }, Em: "round(900 * (q + Q) / r ^ 2) / 10" },
        answer: "Em * r ^ 2 / 90 - q", unit: "nC", decimals: 1, distractors: ["Em * r ^ 2 / 90", "Em * r ^ 2 / 90 + q", "Em * r / 90 - q", "q - Em * r ^ 2 / 90"],
        figure: (v, f) => kabukFig(f, { q: v.q, Qet: FC(f, "kabuk: Q = ?", "shell: Q = ?", "Schale: Q = ?"), P: "dis", not: "r = " + f.n(v.r) + " cm, E = " + f.n(v.Em) + " kN/C" }),
        text: KABUK("+{q} nC'luk küçük bir yük asılmıştır. Kabuğa bilinmeyen bir pozitif Q yükü de verilmiştir. Merkezden r = {r} cm uzaktaki P noktasında alan {Em} kN/C ölçülüyor. Q kaç nC'dur? (Ortam hava) " + K9,
          "is a small charge of +{q} nC. The shell has also been given an unknown positive charge Q. The field at point P, r = {r} cm from the centre, is measured as {Em} kN/C. What is Q, in nC? (The medium is air) " + K9,
          "hängt eine kleine Ladung von +{q} nC. Die Schale hat zusätzlich eine unbekannte positive Ladung Q erhalten. Im Punkt P, r = {r} cm vom Mittelpunkt, werden {Em} kN/C gemessen. Wie groß ist Q in nC? (Medium Luft) " + K9),
        steps: ST(["Dışarıdaki alan dış yüzey yükünden gelir: q_dış = E·r²/k = {Em}·{r}²/90 = {=Em*r*r/90:1} nC.", "The field outside comes from the outer surface charge: q_out = E·r²/k = {Em}·{r}²/90 = {=Em*r*r/90:1} nC.", "Das Feld außen stammt von der Ladung der Außenfläche: q_außen = E·r²/k = {Em}·{r}²/90 = {=Em*r*r/90:1} nC."],
          ["q_dış = q + Q → Q = {=Em*r*r/90:1} − {q} = {=Em*r*r/90-q:1} nC.", "q_out = q + Q → Q = {=Em*r*r/90:1} − {q} = {=Em*r*r/90-q:1} nC.", "q_außen = q + Q → Q = {=Em*r*r/90:1} − {q} = {=Em*r*r/90-q:1} nC."]),
      },
    ],
  });

  // ---------- Aile "k1011-ea-bileske-ivme" (zor): bileşke alanda yüklü toz parçacığının ivmesi ----------
  const MASA = ["Sürtünmesiz, yatay ve yalıtkan bir masada", "On a frictionless, horizontal, insulating table", "Auf einem reibungsfreien, waagerechten, isolierenden Tisch"];
  const DK = "sqrt((" + E("qa", "a") + ") ^ 2 + (" + E("qb", "b") + ") ^ 2)";
  const ESK = "sqrt((" + E("qa", "a") + ") ^ 2 + (" + E("qb", "a") + ") ^ 2 + (" + E("qa", "a") + ") * (" + E("qb", "a") + "))";
  QB.add({
    id: "fiz11-elektrikalan-bileske-ivme-zor", subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    aile: "k1011-ea-bileske-ivme", outcome: "FİZ.11.2.2", celdiriciIsaret: true,
    unit: "m/s²", decimals: 1,
    scenarios: [
      { // k1 dik yerleşim
        vars: { qa: { values: [3, 6] }, qb: { values: [4, 8] }, a: { values: [3, 6] }, b: { values: [3, 6] }, q0: { values: [2, 4] }, m: { values: [5, 10, 15] } },
        answer: "q0 * " + DK + " / m", distractors: ["q0 * (" + E("qa", "a") + " + " + E("qb", "b") + ") / m", "q0 * " + DK + " * m", DK + " / m", "m * " + DK + " / q0"],
        figure: (v, f) => dikFig(f, { qa: v.qa, qb: v.qb, a: v.a, b: v.b, Pet: "P: +" + f.n(v.q0) + " nC, " + f.n(v.m) + " mg" }),
        text: T(MASA[0] + " A'da +{qa} nC, B'de +{qb} nC'luk yükler şekildeki gibi sabitlenmiştir (PA = {a} cm, PB = {b} cm, PA ⊥ PB). P noktasına kütlesi {m} mg, yükü +{q0} nC olan bir toz parçacığı bırakılıyor. Parçacığın ilk ivmesi kaç m/s²'dir? " + K9,
          MASA[1] + ", charges of +{qa} nC at A and +{qb} nC at B are fixed as shown (PA = {a} cm, PB = {b} cm, PA ⊥ PB). A dust particle of mass {m} mg and charge +{q0} nC is released at P. What is its initial acceleration, in m/s²? " + K9,
          MASA[2] + " sind in A +{qa} nC und in B +{qb} nC wie abgebildet befestigt (PA = {a} cm, PB = {b} cm, PA ⊥ PB). In P wird ein Staubteilchen mit der Masse {m} mg und der Ladung +{q0} nC losgelassen. Wie groß ist seine Anfangsbeschleunigung in m/s²? " + K9),
        steps: ST(["P'deki alan: E = √({=" + E("qa", "a") + ":1}² + {=" + E("qb", "b") + ":1}²) = {=" + DK + ":1} kN/C.", "Field at P: E = √({=" + E("qa", "a") + ":1}² + {=" + E("qb", "b") + ":1}²) = {=" + DK + ":1} kN/C.", "Feld in P: E = √({=" + E("qa", "a") + ":1}² + {=" + E("qb", "b") + ":1}²) = {=" + DK + ":1} kN/C."],
          ["F = q₀E = {=q0*" + DK + ":1} μN; a = F/m = {=q0*" + DK + ":1}·10⁻⁶ N / ({m}·10⁻⁶ kg) = {=q0*" + DK + "/m:1} m/s².", "F = q₀E = {=q0*" + DK + ":1} μN; a = F/m = {=q0*" + DK + ":1}·10⁻⁶ N / ({m}·10⁻⁶ kg) = {=q0*" + DK + "/m:1} m/s².", "F = q₀E = {=q0*" + DK + ":1} μN; a = F/m = {=q0*" + DK + ":1}·10⁻⁶ N / ({m}·10⁻⁶ kg) = {=q0*" + DK + "/m:1} m/s²."]),
      },
      { // k2 eşkenar üçgenin tepesi
        vars: { qa: { values: [2, 4] }, qb: { values: [3, 6] }, a: { values: [3, 6] }, q0: { values: [2, 5] }, m: { values: [10, 20] } },
        answer: "q0 * " + ESK + " / m", distractors: ["q0 * (" + E("qa", "a") + " + " + E("qb", "a") + ") / m", "q0 * sqrt((" + E("qa", "a") + ") ^ 2 + (" + E("qb", "a") + ") ^ 2) / m", ESK + " / m", "q0 * " + ESK + " * m"],
        figure: (v, f) => ucgenFig(f, { qa: v.qa, qb: v.qb, a: v.a, q0: 1, q0et: "+" + f.n(v.q0) + " nC, " + f.n(v.m) + " mg" }),
        text: T(MASA[0] + " kenarı {a} cm olan eşkenar üçgenin A köşesinde +{qa} nC, B köşesinde +{qb} nC'luk yükler sabittir. C köşesine kütlesi {m} mg, yükü +{q0} nC olan küçük bir boncuk bırakılıyor. Boncuğun ilk ivmesi kaç m/s²'dir? " + K9,
          MASA[1] + ", charges of +{qa} nC at vertex A and +{qb} nC at vertex B of an equilateral triangle of side {a} cm are fixed. A small bead of mass {m} mg and charge +{q0} nC is released at vertex C. What is its initial acceleration, in m/s²? " + K9,
          MASA[2] + " sind an den Ecken A und B eines gleichseitigen Dreiecks mit der Seitenlänge {a} cm +{qa} nC und +{qb} nC befestigt. An der Ecke C wird eine kleine Perle mit der Masse {m} mg und der Ladung +{q0} nC losgelassen. Wie groß ist ihre Anfangsbeschleunigung in m/s²? " + K9),
        steps: ST(["C'deki alanlar arasında 60° var: E = √(E_A² + E_B² + E_A·E_B) = {=" + ESK + ":1} kN/C.", "The fields at C are 60° apart: E = √(E_A² + E_B² + E_A·E_B) = {=" + ESK + ":1} kN/C.", "Die Felder in C schließen 60° ein: E = √(E_A² + E_B² + E_A·E_B) = {=" + ESK + ":1} kN/C."],
          ["a = q₀E/m = {q0}·{=" + ESK + ":1}/{m} = {=q0*" + ESK + "/m:1} m/s².", "a = q₀E/m = {q0}·{=" + ESK + ":1}/{m} = {=q0*" + ESK + "/m:1} m/s².", "a = q₀E/m = {q0}·{=" + ESK + ":1}/{m} = {=q0*" + ESK + "/m:1} m/s²."]),
      },
      { // k3 aynı işaretli iki yükün arasında
        vars: { qa: { values: [4, 8] }, qb: { values: [2, 3] }, a: { values: [3, 4] }, b: { values: [2, 3] }, q0: { values: [2, 4] }, m: { values: [5, 10] } },
        where: "abs(" + E("qa", "a") + " - " + E("qb", "b") + ") > 2",
        answer: "q0 * abs(" + E("qa", "a") + " - " + E("qb", "b") + ") / m", distractors: ["q0 * (" + E("qa", "a") + " + " + E("qb", "b") + ") / m", "q0 * " + E("qa + qb", "a + b") + " / m", "abs(" + E("qa", "a") + " - " + E("qb", "b") + ") / m", "q0 * abs(" + E("qa", "a") + " - " + E("qb", "b") + ") * m"],
        figure: (v, f) => cizgiFig(f, { ch: [{ x: 0, s: "+", et: "A: +" + f.n(v.qa) + " nC" }, { x: v.a + v.b, s: "+", et: "B: +" + f.n(v.qb) + " nC" }], pts: [{ x: v.a, et: "P" }], segs: [[0, v.a, f.n(v.a) + " cm"], [v.a, v.a + v.b, f.n(v.b) + " cm"]], not: "+" + f.n(v.q0) + " nC, " + f.n(v.m) + " mg" }),
        text: T(MASA[0] + " +{qa} nC'luk A ve +{qb} nC'luk B yükleri arasındaki AB doğrusu üzerinde, A'ya {a} cm, B'ye {b} cm uzaklıktaki P noktasına kütlesi {m} mg, yükü +{q0} nC olan bir parçacık bırakılıyor. Parçacığın ilk ivmesinin büyüklüğü kaç m/s²'dir? " + K9,
          MASA[1] + ", a particle of mass {m} mg and charge +{q0} nC is released at point P on line AB between charges A (+{qa} nC) and B (+{qb} nC), {a} cm from A and {b} cm from B. What is the magnitude of its initial acceleration, in m/s²? " + K9,
          MASA[2] + " wird ein Teilchen mit der Masse {m} mg und der Ladung +{q0} nC im Punkt P auf der Strecke AB zwischen den Ladungen A (+{qa} nC) und B (+{qb} nC) losgelassen, {a} cm von A und {b} cm von B entfernt. Wie groß ist seine Anfangsbeschleunigung in m/s²? " + K9),
        steps: ST(["E_A = {=" + E("qa", "a") + ":1} kN/C (B'ye doğru), E_B = {=" + E("qb", "b") + ":1} kN/C (A'ya doğru): zıt yönlüler.", "E_A = {=" + E("qa", "a") + ":1} kN/C (towards B), E_B = {=" + E("qb", "b") + ":1} kN/C (towards A): opposite directions.", "E_A = {=" + E("qa", "a") + ":1} kN/C (zu B hin), E_B = {=" + E("qb", "b") + ":1} kN/C (zu A hin): entgegengesetzt."],
          ["E = |E_A − E_B| = {=abs(" + E("qa", "a") + "-" + E("qb", "b") + "):1} kN/C; a = q₀E/m = {=q0*abs(" + E("qa", "a") + "-" + E("qb", "b") + ")/m:1} m/s².", "E = |E_A − E_B| = {=abs(" + E("qa", "a") + "-" + E("qb", "b") + "):1} kN/C; a = q₀E/m = {=q0*abs(" + E("qa", "a") + "-" + E("qb", "b") + ")/m:1} m/s².", "E = |E_A − E_B| = {=abs(" + E("qa", "a") + "-" + E("qb", "b") + "):1} kN/C; a = q₀E/m = {=q0*abs(" + E("qa", "a") + "-" + E("qb", "b") + ")/m:1} m/s²."]),
      },
      { // k4 zıt yüklerin dışında
        vars: { qa: { values: [8, 9] }, qb: { values: [1, 2] }, a: { values: [4, 7] }, b: { values: [2, 3] }, q0: { values: [2, 4] }, m: { values: [2, 5] } },
        where: "abs(" + E("qa", "a + b") + " - " + E("qb", "b") + ") > 2",
        answer: "q0 * abs(" + E("qa", "a + b") + " - " + E("qb", "b") + ") / m", distractors: ["q0 * (" + E("qa", "a + b") + " + " + E("qb", "b") + ") / m", "q0 * abs(" + E("qa", "a") + " - " + E("qb", "b") + ") / m", "abs(" + E("qa", "a + b") + " - " + E("qb", "b") + ") / m", "q0 * abs(" + E("qa", "a + b") + " - " + E("qb", "b") + ") * m"],
        figure: (v, f) => cizgiFig(f, { ch: [{ x: 0, s: "+", et: "A: +" + f.n(v.qa) + " nC" }, { x: v.a, s: "−", et: "B: −" + f.n(v.qb) + " nC" }], pts: [{ x: v.a + v.b, et: "P" }], segs: [[0, v.a, f.n(v.a) + " cm"], [v.a, v.a + v.b, f.n(v.b) + " cm"]], not: "+" + f.n(v.q0) + " nC, " + f.n(v.m) + " mg" }),
        text: T(MASA[0] + " +{qa} nC'luk A yükü ile −{qb} nC'luk B yükü arasında {a} cm vardır. AB doğrusunun uzantısında, B'nin {b} cm ötesindeki P noktasına kütlesi {m} mg, yükü +{q0} nC olan bir parçacık bırakılıyor. Parçacığın ilk ivmesinin büyüklüğü kaç m/s²'dir? " + K9,
          MASA[1] + ", charge A (+{qa} nC) and charge B (−{qb} nC) are {a} cm apart. A particle of mass {m} mg and charge +{q0} nC is released at point P on the extension of AB, {b} cm beyond B. What is the magnitude of its initial acceleration, in m/s²? " + K9,
          MASA[2] + " sind die Ladung A (+{qa} nC) und die Ladung B (−{qb} nC) {a} cm voneinander entfernt. Auf der Verlängerung von AB, {b} cm hinter B, wird im Punkt P ein Teilchen mit der Masse {m} mg und der Ladung +{q0} nC losgelassen. Wie groß ist seine Anfangsbeschleunigung in m/s²? " + K9),
        steps: ST(["E_A = 90·{qa}/{=a+b:0}² = {=" + E("qa", "a + b") + ":1} kN/C (A'dan uzağa), E_B = 90·{qb}/{b}² = {=" + E("qb", "b") + ":1} kN/C (B'ye doğru): zıt yönlü.", "E_A = 90·{qa}/{=a+b:0}² = {=" + E("qa", "a + b") + ":1} kN/C (away from A), E_B = 90·{qb}/{b}² = {=" + E("qb", "b") + ":1} kN/C (towards B): opposite.", "E_A = 90·{qa}/{=a+b:0}² = {=" + E("qa", "a + b") + ":1} kN/C (von A weg), E_B = 90·{qb}/{b}² = {=" + E("qb", "b") + ":1} kN/C (zu B hin): entgegengesetzt."],
          ["E = {=abs(" + E("qa", "a + b") + "-" + E("qb", "b") + "):1} kN/C; a = q₀E/m = {=q0*abs(" + E("qa", "a + b") + "-" + E("qb", "b") + ")/m:1} m/s².", "E = {=abs(" + E("qa", "a + b") + "-" + E("qb", "b") + "):1} kN/C; a = q₀E/m = {=q0*abs(" + E("qa", "a + b") + "-" + E("qb", "b") + ")/m:1} m/s².", "E = {=abs(" + E("qa", "a + b") + "-" + E("qb", "b") + "):1} kN/C; a = q₀E/m = {=q0*abs(" + E("qa", "a + b") + "-" + E("qb", "b") + ")/m:1} m/s²."]),
      },
      { // k5 ölçülen ivmeden kütle
        vars: { qa: { values: [3, 6] }, qb: { values: [4, 8] }, a: { values: [3, 6] }, b: { values: [3, 6] }, q0: { values: [2, 5] }, m: { values: [4, 8, 10] }, am: "round(10 * q0 * " + DK + " / m) / 10" },
        answer: "q0 * " + DK + " / am", unit: "mg", distractors: ["q0 * (" + E("qa", "a") + " + " + E("qb", "b") + ") / am", DK + " / am", "am * q0 / " + DK, "q0 * " + DK + " * am"],
        figure: (v, f) => dikFig(f, { qa: v.qa, qb: v.qb, a: v.a, b: v.b, Pet: "P: +" + f.n(v.q0) + " nC", not: "a = " + f.n(v.am) + " m/s²" }),
        text: T(MASA[0] + " A'da +{qa} nC, B'de +{qb} nC'luk yükler sabittir (PA = {a} cm, PB = {b} cm, PA ⊥ PB). P'ye bırakılan +{q0} nC yüklü bir parçacığın ilk ivmesi {am} m/s² ölçülüyor. Parçacığın kütlesi kaç mg'dır? " + K9,
          MASA[1] + ", charges of +{qa} nC at A and +{qb} nC at B are fixed (PA = {a} cm, PB = {b} cm, PA ⊥ PB). A particle with charge +{q0} nC released at P has a measured initial acceleration of {am} m/s². What is its mass, in mg? " + K9,
          MASA[2] + " sind in A +{qa} nC und in B +{qb} nC befestigt (PA = {a} cm, PB = {b} cm, PA ⊥ PB). Ein in P losgelassenes Teilchen mit +{q0} nC hat eine gemessene Anfangsbeschleunigung von {am} m/s². Wie groß ist seine Masse in mg? " + K9),
        steps: ST(["E = √(E_A² + E_B²) = {=" + DK + ":1} kN/C → F = q₀E = {=q0*" + DK + ":1} μN.", "E = √(E_A² + E_B²) = {=" + DK + ":1} kN/C → F = q₀E = {=q0*" + DK + ":1} μN.", "E = √(E_A² + E_B²) = {=" + DK + ":1} kN/C → F = q₀E = {=q0*" + DK + ":1} μN."],
          ["m = F/a = {=q0*" + DK + ":1}·10⁻⁶ N / {am} m/s² = {=q0*" + DK + "/am:1} mg.", "m = F/a = {=q0*" + DK + ":1}·10⁻⁶ N / {am} m/s² = {=q0*" + DK + "/am:1} mg.", "m = F/a = {=q0*" + DK + ":1}·10⁻⁶ N / {am} m/s² = {=q0*" + DK + "/am:1} mg."]),
      },
    ],
  });

  // ---------- Aile "k1011-ea-cizgi" (zor): bir doğru üzerindeki yüklerin alanı ----------
  QB.add({
    id: "fiz11-elektrikalan-dogru-uc-yuk-zor", subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    aile: "k1011-ea-cizgi", outcome: "FİZ.11.2.2", celdiriciIsaret: true,
    unit: "kN/C", decimals: 1,
    scenarios: [
      { // k1 zıt yüklerin dışındaki nokta
        vars: { qa: { values: [6, 8, 9] }, qb: { values: [2, 3] }, d1: { values: [3, 4] }, d2: { values: [2, 3] } },
        where: "abs(" + E("qa", "d1 + d2") + " - " + E("qb", "d2") + ") > 1",
        answer: "abs(" + E("qa", "d1 + d2") + " - " + E("qb", "d2") + ")", distractors: [E("qa", "d1 + d2") + " + " + E("qb", "d2"), "abs(" + E("qa", "d1") + " - " + E("qb", "d2") + ")", E("qa - qb", "d1 + d2"), "abs(" + E("qa", "d1 + d2") + " - " + E("qb", "d1 + d2") + ")"],
        figure: (v, f) => cizgiFig(f, { ch: [{ x: 0, s: "+", et: "A: +" + f.n(v.qa) + " nC" }, { x: v.d1, s: "−", et: "B: −" + f.n(v.qb) + " nC" }], pts: [{ x: v.d1 + v.d2, et: "P" }], segs: [[0, v.d1, f.n(v.d1) + " cm"], [v.d1, v.d1 + v.d2, f.n(v.d2) + " cm"]] }),
        text: T("Havada, aralarında {d1} cm bulunan +{qa} nC'luk A ve −{qb} nC'luk B noktasal yükleri sabittir. AB doğrusunun uzantısında, B'den {d2} cm ötedeki P noktasında bileşke elektrik alanın büyüklüğü kaç kN/C'dir? " + K9,
          "In air, point charges A (+{qa} nC) and B (−{qb} nC) are fixed {d1} cm apart. What is the magnitude of the net electric field at point P on the extension of AB, {d2} cm beyond B, in kN/C? " + K9,
          "In Luft sind die Punktladungen A (+{qa} nC) und B (−{qb} nC) im Abstand {d1} cm befestigt. Wie groß ist das resultierende elektrische Feld im Punkt P auf der Verlängerung von AB, {d2} cm hinter B, in kN/C? " + K9),
        steps: ST(["E_A = 90·{qa}/{=d1+d2:0}² = {=" + E("qa", "d1 + d2") + ":1} kN/C (A'dan uzağa, sağa); E_B = 90·{qb}/{d2}² = {=" + E("qb", "d2") + ":1} kN/C (B'ye doğru, sola).", "E_A = 90·{qa}/{=d1+d2:0}² = {=" + E("qa", "d1 + d2") + ":1} kN/C (away from A, to the right); E_B = 90·{qb}/{d2}² = {=" + E("qb", "d2") + ":1} kN/C (towards B, to the left).", "E_A = 90·{qa}/{=d1+d2:0}² = {=" + E("qa", "d1 + d2") + ":1} kN/C (von A weg, nach rechts); E_B = 90·{qb}/{d2}² = {=" + E("qb", "d2") + ":1} kN/C (zu B hin, nach links)."],
          ["E = |E_A − E_B| = {=abs(" + E("qa", "d1 + d2") + "-" + E("qb", "d2") + "):1} kN/C.", "E = |E_A − E_B| = {=abs(" + E("qa", "d1 + d2") + "-" + E("qb", "d2") + "):1} kN/C.", "E = |E_A − E_B| = {=abs(" + E("qa", "d1 + d2") + "-" + E("qb", "d2") + "):1} kN/C."]),
      },
      { // k2 üç yük, B ile C'nin orta noktası
        vars: { q1: { values: [4, 8] }, q2: { values: [1, 2] }, q3: { values: [1, 3] }, d: { values: [4, 6] } },
        answer: "abs(" + E("q1", "1.5 * d") + " - " + E("q2", "0.5 * d") + " - " + E("q3", "0.5 * d") + ")",
        distractors: [E("q1", "1.5 * d") + " + " + E("q2", "0.5 * d") + " + " + E("q3", "0.5 * d"), "abs(" + E("q1", "1.5 * d") + " - " + E("q2", "0.5 * d") + " + " + E("q3", "0.5 * d") + ")", "abs(" + E("q2", "0.5 * d") + " - " + E("q3", "0.5 * d") + ")", "abs(" + E("q1", "1.5 * d") + " + " + E("q2", "0.5 * d") + " - " + E("q3", "0.5 * d") + ")"],
        figure: (v, f) => cizgiFig(f, { ch: [{ x: 0, s: "+", et: "A: +" + f.n(v.q1) }, { x: v.d, s: "−", et: "B: −" + f.n(v.q2) }, { x: 2 * v.d, s: "+", et: "C: +" + f.n(v.q3) }], pts: [{ x: 1.5 * v.d, et: "P" }], segs: [[0, v.d, f.n(v.d) + " cm"], [v.d, 2 * v.d, f.n(v.d) + " cm"]], not: FC(f, "yükler nC", "charges in nC", "Ladungen in nC") }),
        text: T("Bir doğru üzerinde eşit aralıklarla ({d} cm) +{q1} nC'luk A, −{q2} nC'luk B ve +{q3} nC'luk C yükleri sabitlenmiştir. B ile C'nin tam ortasındaki P noktasında bileşke elektrik alanın büyüklüğü kaç kN/C'dir? (Ortam hava) " + K9,
          "Charges A (+{q1} nC), B (−{q2} nC) and C (+{q3} nC) are fixed on a line at equal spacings of {d} cm. What is the magnitude of the net electric field at point P, exactly midway between B and C, in kN/C? (The medium is air) " + K9,
          "Auf einer Geraden sind im gleichen Abstand ({d} cm) die Ladungen A (+{q1} nC), B (−{q2} nC) und C (+{q3} nC) befestigt. Wie groß ist das resultierende elektrische Feld im Punkt P genau in der Mitte zwischen B und C, in kN/C? (Medium Luft) " + K9),
        steps: ST(["Sağ yön pozitif: E_A = +{=" + E("q1", "1.5 * d") + ":1} (P'ye {=1.5*d:1} cm), E_B = −{=" + E("q2", "0.5 * d") + ":1} (B'ye doğru), E_C = −{=" + E("q3", "0.5 * d") + ":1} (C'den uzağa) kN/C.", "Take right as positive: E_A = +{=" + E("q1", "1.5 * d") + ":1} ({=1.5*d:1} cm from P), E_B = −{=" + E("q2", "0.5 * d") + ":1} (towards B), E_C = −{=" + E("q3", "0.5 * d") + ":1} (away from C) kN/C.", "Rechts positiv: E_A = +{=" + E("q1", "1.5 * d") + ":1} ({=1.5*d:1} cm von P), E_B = −{=" + E("q2", "0.5 * d") + ":1} (zu B hin), E_C = −{=" + E("q3", "0.5 * d") + ":1} (von C weg) kN/C."],
          ["Toplam: E = {=abs(" + E("q1", "1.5 * d") + "-" + E("q2", "0.5 * d") + "-" + E("q3", "0.5 * d") + "):1} kN/C.", "Sum: E = {=abs(" + E("q1", "1.5 * d") + "-" + E("q2", "0.5 * d") + "-" + E("q3", "0.5 * d") + "):1} kN/C.", "Summe: E = {=abs(" + E("q1", "1.5 * d") + "-" + E("q2", "0.5 * d") + "-" + E("q3", "0.5 * d") + "):1} kN/C."]),
      },
      { // k3 alanı sıfırlayan üçüncü yük
        vars: { qa: { values: [2, 4] }, qb: { values: [1, 2] }, d: { values: [2, 4] }, c: { values: [2, 3] }, e: { values: [2, 4] } },
        answer: "(qa / (d + c) ^ 2 + qb / c ^ 2) * e ^ 2", unit: "nC",
        distractors: ["-(qa / (d + c) ^ 2 + qb / c ^ 2) * e ^ 2", "(qa + qb) * e ^ 2 / c ^ 2", "(qa / (d + c) ^ 2 + qb / c ^ 2) * e", "(qa / (d + c + e) ^ 2 + qb / (c + e) ^ 2) * e ^ 2"],
        figure: (v, f) => cizgiFig(f, { ch: [{ x: 0, s: "+", et: "A: +" + f.n(v.qa) }, { x: v.d, s: "+", et: "B: +" + f.n(v.qb) }, { x: v.d + v.c + v.e, bos: true, et: "C: ?" }], pts: [{ x: v.d + v.c, et: "P" }], segs: [[0, v.d, f.n(v.d) + " cm"], [v.d, v.d + v.c, f.n(v.c) + " cm"], [v.d + v.c, v.d + v.c + v.e, f.n(v.e) + " cm"]], not: FC(f, "yükler nC", "charges in nC", "Ladungen in nC") }),
        text: T("Havada +{qa} nC'luk A ve +{qb} nC'luk B yükleri arasında {d} cm vardır. AB uzantısında B'den {c} cm ötede P noktası, P'den {e} cm ötede C noktası bulunuyor. P'deki bileşke alanın sıfır olması için C noktasına kaç nC'luk yük konmalıdır? (İşaretiyle yazınız)",
          "In air, charges A (+{qa} nC) and B (+{qb} nC) are {d} cm apart. On the extension of AB, point P is {c} cm beyond B and point C is {e} cm beyond P. What charge, in nC, must be placed at C so that the net field at P is zero? (Give its sign)",
          "In Luft sind die Ladungen A (+{qa} nC) und B (+{qb} nC) {d} cm voneinander entfernt. Auf der Verlängerung von AB liegt P {c} cm hinter B und C {e} cm hinter P. Welche Ladung in nC muss nach C gebracht werden, damit das resultierende Feld in P null ist? (Mit Vorzeichen)"),
        steps: ST(["A ve B'nin P'deki alanları aynı yöndedir (C'ye doğru): E = 90·({qa}/{=d+c:0}² + {qb}/{c}²) = {=90*(qa/(d+c)^2+qb/c^2):1} kN/C.", "The fields of A and B at P point the same way (towards C): E = 90·({qa}/{=d+c:0}² + {qb}/{c}²) = {=90*(qa/(d+c)^2+qb/c^2):1} kN/C.", "Die Felder von A und B in P zeigen in dieselbe Richtung (zu C hin): E = 90·({qa}/{=d+c:0}² + {qb}/{c}²) = {=90*(qa/(d+c)^2+qb/c^2):1} kN/C."],
          ["C'nin alanı P'de A'ya doğru olmalı → C pozitif: q = E·e²/90 = {=(qa/(d+c)^2+qb/c^2)*e^2:1} nC.", "The field of C at P must point towards A → C is positive: q = E·e²/90 = {=(qa/(d+c)^2+qb/c^2)*e^2:1} nC.", "Das Feld von C muss in P zu A hin zeigen → C ist positiv: q = E·e²/90 = {=(qa/(d+c)^2+qb/c^2)*e^2:1} nC."]),
      },
      { // k4 aynı işaretli yükler arasında sıfır noktası
        vars: { qa: { values: [4, 9] }, qb: { values: [1, 4] }, d: { values: [8, 12, 16] } },
        where: "qa != qb",
        answer: "d * sqrt(qa) / (sqrt(qa) + sqrt(qb))", unit: "cm",
        distractors: ["d * qa / (qa + qb)", "d * sqrt(qb) / (sqrt(qa) + sqrt(qb))", "d / 2", "d * sqrt(qa) / (sqrt(qa) - sqrt(qb))"],
        figure: (v, f) => cizgiFig(f, { ch: [{ x: 0, s: "+", et: "A: +" + f.n(v.qa) + " nC" }, { x: v.d, s: "+", et: "B: +" + f.n(v.qb) + " nC" }], pts: [], segs: [[0, v.d, f.n(v.d) + " cm"]] }),
        text: T("Havada, aralarında {d} cm bulunan +{qa} nC'luk A ve +{qb} nC'luk B yüklerini birleştiren doğru parçası üzerinde bileşke elektrik alanın sıfır olduğu nokta A'dan kaç cm uzaktadır?",
          "In air, charges A (+{qa} nC) and B (+{qb} nC) are {d} cm apart. On the segment joining them, how far from A, in cm, is the point where the net electric field is zero?",
          "In Luft sind die Ladungen A (+{qa} nC) und B (+{qb} nC) {d} cm voneinander entfernt. Wie weit von A in cm liegt auf der Verbindungsstrecke der Punkt, an dem das resultierende elektrische Feld null ist?"),
        steps: ST(["Arada alanlar zıt yönlü: {qa}/x² = {qb}/({d} − x)² → x/({d} − x) = √({qa}/{qb}).", "Between them the fields are opposite: {qa}/x² = {qb}/({d} − x)² → x/({d} − x) = √({qa}/{qb}).", "Dazwischen sind die Felder entgegengesetzt: {qa}/x² = {qb}/({d} − x)² → x/({d} − x) = √({qa}/{qb})."],
          ["x = {d}·√{qa}/(√{qa} + √{qb}) = {=d*sqrt(qa)/(sqrt(qa)+sqrt(qb)):1} cm.", "x = {d}·√{qa}/(√{qa} + √{qb}) = {=d*sqrt(qa)/(sqrt(qa)+sqrt(qb)):1} cm.", "x = {d}·√{qa}/(√{qa} + √{qb}) = {=d*sqrt(qa)/(sqrt(qa)+sqrt(qb)):1} cm."]),
      },
      { // k5 zıt işaretli yüklerin dışında sıfır noktası
        vars: { qs: { values: [1, 2] }, n: { values: [4, 9] }, d: { values: [4, 6, 8] }, qL: "n * qs" },
        answer: "d / (sqrt(n) - 1)", unit: "cm",
        distractors: ["d / (n - 1)", "d / (sqrt(n) + 1)", "d * sqrt(n) / (sqrt(n) - 1)", "d / sqrt(n)"],
        figure: (v, f) => cizgiFig(f, { ch: [{ x: 0, s: "+", et: "A: +" + f.n(v.qL) + " nC" }, { x: v.d, s: "−", et: "B: −" + f.n(v.qs) + " nC" }], pts: [], segs: [[0, v.d, f.n(v.d) + " cm"]] }),
        text: T("Havada, aralarında {d} cm bulunan +{qL} nC'luk A ve −{qs} nC'luk B yükleri sabittir. AB doğrusu üzerinde bileşke elektrik alanın sıfır olduğu nokta B'den kaç cm uzaktadır?",
          "In air, charges A (+{qL} nC) and B (−{qs} nC) are fixed {d} cm apart. On line AB, how far from B, in cm, is the point where the net electric field is zero?",
          "In Luft sind die Ladungen A (+{qL} nC) und B (−{qs} nC) im Abstand {d} cm befestigt. Wie weit von B in cm liegt auf der Geraden AB der Punkt, an dem das resultierende elektrische Feld null ist?"),
        steps: ST(["Zıt işaretli yüklerde sıfır noktası dışarıda, küçük yükün (B) yanındadır: {qL}/({d} + x)² = {qs}/x².", "For opposite charges the zero point lies outside, next to the smaller charge (B): {qL}/({d} + x)² = {qs}/x².", "Bei ungleichnamigen Ladungen liegt der Nullpunkt außen, neben der kleineren Ladung (B): {qL}/({d} + x)² = {qs}/x²."],
          ["({d} + x)/x = √{n} → x = {d}/(√{n} − 1) = {=d/(sqrt(n)-1):1} cm.", "({d} + x)/x = √{n} → x = {d}/(√{n} − 1) = {=d/(sqrt(n)-1):1} cm.", "({d} + x)/x = √{n} → x = {d}/(√{n} − 1) = {=d/(sqrt(n)-1):1} cm."]),
      },
    ],
  });


  // ---------- Aile "k1011-ea-ip-sapma" (zor): noktasal yükün alanında iple asılı yüklü top ----------
  // Şekil: tavandan iple asılı yüklü top; aynı hizada yalıtkan ayaklı sabit yük(ler). o: {Qet, Q2et, top, d, d2, not}
  const ipFig = (f, o) => {
    const s = f.svg(340, 220), px = 160, py = 16, L = 120, th = 28 * Math.PI / 180, bx = px + L * Math.sin(th), by = py + L * Math.cos(th), qx = bx - 104;
    s.add(f.tavan(px - 40, px + 40, py), f.line(px, py, bx, by), f.dashed(px, py, px, by + 10));
    s.add(f.text(px + 10, py + 36, "θ", { a: "start", cls: "mut", halo: true }));
    s.add(f.yuk(bx, by, "+", { r: 10, size: 11 }), f.text(bx + 16, o.Q2et ? by - 44 : by - 14, o.top, { a: "start", halo: true }));
    s.add(f.line(qx, by + 12, qx, 204, "ln"), f.line(qx - 16, 204, qx + 16, 204), f.yuk(qx, by, "+", {}), f.text(qx - 16, by - 18, o.Qet, { a: "end", halo: true }));
    s.add(f.dimH(qx, bx, by + 34, o.d, true, true));
    if (o.Q2et) { const q2 = bx + 80; s.add(f.line(q2, by + 12, q2, 204, "ln"), f.line(q2 - 16, 204, q2 + 16, 204), f.yuk(q2, by, "+", {}), f.text(q2, by - 22, o.Q2et, { halo: true }), f.dimH(bx, q2, by + 60, o.d2, true, true)); }
    if (o.not) s.add(f.text(334, 16, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  const FQ = "q0 * " + E("Q", "d"); // μN
  const TOPET = (f, v) => "+" + f.n(v.q0) + " nC" + (v.m ? ", " + f.n(v.m) + " mg" : "");
  QB.add({
    id: "fiz11-elektrikalan-ip-sapma-zor", subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    aile: "k1011-ea-ip-sapma", outcome: "FİZ.11.2.2", celdiriciIsaret: true,
    unit: "°", decimals: 0,
    scenarios: [
      { // k1 ipin düşeyle yaptığı açı
        vars: { q0: { values: [10, 20] }, Q: { values: [10, 20] }, d: { values: [3, 5, 6] }, m: { values: [50, 100, 200] } },
        where: ["atan(" + FQ + " / (10 * m)) > 8", "atan(" + FQ + " / (10 * m)) < 65"],
        answer: "atan(" + FQ + " / (10 * m))", distractors: ["atan(10 * m / (" + FQ + "))", "atan(" + FQ + " / m)", "asin(" + FQ + " / (10 * m + " + FQ + "))", "90 - atan(" + FQ + " / (10 * m))"],
        figure: (v, f) => ipFig(f, { Qet: "+" + f.n(v.Q) + " nC", top: TOPET(f, v), d: f.n(v.d) + " cm" }),
        text: T("Kütlesi {m} mg, yükü +{q0} nC olan küçük bir top yalıtkan bir iple tavana asılıdır. Yalıtkan ayak üzerindeki +{Q} nC'luk sabit yük yaklaştırılınca top dengede, sabit yükle aynı yatay hizada ve ondan {d} cm uzakta kalıyor. İp düşeyle kaç derecelik açı yapar? (g = 10 m/s², ortam hava) " + K9,
          "A small ball of mass {m} mg and charge +{q0} nC hangs from the ceiling on an insulating thread. When a fixed charge of +{Q} nC on an insulating stand is brought near, the ball rests at the same height as the fixed charge, {d} cm from it. What angle, in degrees, does the thread make with the vertical? (g = 10 m/s², the medium is air) " + K9,
          "Eine kleine Kugel mit der Masse {m} mg und der Ladung +{q0} nC hängt an einem isolierenden Faden von der Decke. Wird eine feste Ladung von +{Q} nC auf einem isolierenden Fuß genähert, ruht die Kugel auf gleicher Höhe wie die feste Ladung, {d} cm von ihr entfernt. Welchen Winkel in Grad bildet der Faden mit der Senkrechten? (g = 10 m/s², Medium Luft) " + K9),
        steps: ST(["Topun yerindeki alan E = 90·{Q}/{d}² = {=" + E("Q", "d") + ":1} kN/C; elektriksel kuvvet F = q₀E = {=" + FQ + ":0} μN (yatay).", "Field at the ball E = 90·{Q}/{d}² = {=" + E("Q", "d") + ":1} kN/C; electric force F = q₀E = {=" + FQ + ":0} μN (horizontal).", "Feld am Ort der Kugel E = 90·{Q}/{d}² = {=" + E("Q", "d") + ":1} kN/C; elektrische Kraft F = q₀E = {=" + FQ + ":0} μN (waagerecht)."],
          ["Ağırlık G = mg = {m}·10⁻⁶·10 N = {=10*m:0} μN; tan θ = F/G = {=(" + FQ + ")/(10*m):3} → θ ≈ {=atan((" + FQ + ")/(10*m)):0}°.", "Weight G = mg = {m}·10⁻⁶·10 N = {=10*m:0} μN; tan θ = F/G = {=(" + FQ + ")/(10*m):3} → θ ≈ {=atan((" + FQ + ")/(10*m)):0}°.", "Gewicht G = mg = {m}·10⁻⁶·10 N = {=10*m:0} μN; tan θ = F/G = {=(" + FQ + ")/(10*m):3} → θ ≈ {=atan((" + FQ + ")/(10*m)):0}°."]),
      },
      { // k2 açıdan kütle
        vars: { q0: { values: [10, 20] }, Q: { values: [10, 20] }, d: { values: [3, 5] }, th: { values: [37, 45, 53] } },
        answer: "(" + FQ + ") * cos(th) / (10 * sin(th))", unit: "mg", decimals: 0,
        distractors: ["(" + FQ + ") * sin(th) / (10 * cos(th))", "(" + FQ + ") / 10", "(" + FQ + ") * cos(th) / sin(th)", "(" + FQ + ") / (10 * sin(th))"],
        figure: (v, f) => ipFig(f, { Qet: "+" + f.n(v.Q) + " nC", top: "+" + f.n(v.q0) + " nC, m = ?", d: f.n(v.d) + " cm", not: "θ = " + f.n(v.th) + "°" }),
        text: T("Yalıtkan bir iple asılı, +{q0} nC yüklü küçük bir boncuk, +{Q} nC'luk sabit bir yükün itmesiyle ipi düşeyle {th}° açı yapacak biçimde dengede kalıyor; bu durumda boncuk sabit yükle aynı yatay hizada ve ondan {d} cm uzaktadır. Boncuğun kütlesi kaç mg'dır? (g = 10 m/s², sin 37° = 0,6, sin 53° = 0,8; ortam hava) " + K9,
          "A small bead with charge +{q0} nC hangs on an insulating thread and is pushed by a fixed charge of +{Q} nC so that it rests with the thread at {th}° to the vertical; the bead is then at the same height as the fixed charge, {d} cm from it. What is the bead's mass, in mg? (g = 10 m/s², sin 37° = 0.6, sin 53° = 0.8; the medium is air) " + K9,
          "Eine kleine Perle mit +{q0} nC hängt an einem isolierenden Faden und wird von einer festen Ladung +{Q} nC so abgestoßen, dass der Faden im Gleichgewicht {th}° mit der Senkrechten bildet; die Perle liegt dann auf gleicher Höhe wie die feste Ladung, {d} cm entfernt. Wie groß ist die Masse der Perle in mg? (g = 10 m/s², sin 37° = 0,6, sin 53° = 0,8; Medium Luft) " + K9),
        steps: ST(["F = q₀·E = {q0}·{=" + E("Q", "d") + ":1} = {=" + FQ + ":0} μN.", "F = q₀·E = {q0}·{=" + E("Q", "d") + ":1} = {=" + FQ + ":0} μN.", "F = q₀·E = {q0}·{=" + E("Q", "d") + ":1} = {=" + FQ + ":0} μN."],
          ["tan θ = F/(mg) → mg = F/tan {th}° = {=(" + FQ + ")*cos(th)/sin(th):0} μN → m = {=(" + FQ + ")*cos(th)/(10*sin(th)):0} mg.", "tan θ = F/(mg) → mg = F/tan {th}° = {=(" + FQ + ")*cos(th)/sin(th):0} μN → m = {=(" + FQ + ")*cos(th)/(10*sin(th)):0} mg.", "tan θ = F/(mg) → mg = F/tan {th}° = {=(" + FQ + ")*cos(th)/sin(th):0} μN → m = {=(" + FQ + ")*cos(th)/(10*sin(th)):0} mg."]),
      },
      { // k3 ipteki gerilme
        vars: { q0: { values: [10, 20] }, Q: { values: [10, 20] }, d: { values: [5, 6] }, m: { values: [50, 100] } },
        answer: "sqrt((" + FQ + ") ^ 2 + (10 * m) ^ 2)", unit: "μN", decimals: 0,
        distractors: ["(" + FQ + ") + 10 * m", "10 * m", "abs((" + FQ + ") - 10 * m)", "sqrt((" + FQ + ") ^ 2 + m ^ 2)"],
        figure: (v, f) => ipFig(f, { Qet: "+" + f.n(v.Q) + " nC", top: TOPET(f, v), d: f.n(v.d) + " cm", not: FC(f, "T = ?", "T = ?", "T = ?") }),
        text: T("Kütlesi {m} mg, yükü +{q0} nC olan bir top yalıtkan iple asılıdır ve +{Q} nC'luk sabit yükün etkisiyle, o yükle aynı yatay hizada ve ondan {d} cm uzakta dengededir. İpteki gerilme kuvveti kaç μN'dur? (g = 10 m/s², ortam hava) " + K9,
          "A ball of mass {m} mg and charge +{q0} nC hangs on an insulating thread and, under the effect of a fixed charge of +{Q} nC, rests at the same height as that charge, {d} cm from it. What is the tension in the thread, in μN? (g = 10 m/s², the medium is air) " + K9,
          "Eine Kugel mit der Masse {m} mg und der Ladung +{q0} nC hängt an einem isolierenden Faden und ruht unter der Wirkung einer festen Ladung +{Q} nC auf gleicher Höhe wie diese, {d} cm entfernt. Wie groß ist die Fadenkraft in μN? (g = 10 m/s², Medium Luft) " + K9),
        steps: ST(["Yatay: F = q₀E = {=" + FQ + ":0} μN; düşey: G = {=10*m:0} μN.", "Horizontal: F = q₀E = {=" + FQ + ":0} μN; vertical: G = {=10*m:0} μN.", "Waagerecht: F = q₀E = {=" + FQ + ":0} μN; senkrecht: G = {=10*m:0} μN."],
          ["Gerilme bu ikisinin bileşkesini dengeler: T = √(F² + G²) = {=sqrt((" + FQ + ")^2+(10*m)^2):0} μN.", "The tension balances their resultant: T = √(F² + G²) = {=sqrt((" + FQ + ")^2+(10*m)^2):0} μN.", "Die Fadenkraft hält ihrer Resultierenden das Gleichgewicht: T = √(F² + G²) = {=sqrt((" + FQ + ")^2+(10*m)^2):0} μN."]),
      },
      { // k4 açıdan sabit yük
        vars: { q0: { values: [10, 20] }, d: { values: [3, 6] }, m: { values: [60, 120] }, th: { values: [37, 45] } },
        answer: "10 * m * sin(th) / cos(th) * d ^ 2 / (90 * q0)", unit: "nC", decimals: 1,
        distractors: ["10 * m * cos(th) / sin(th) * d ^ 2 / (90 * q0)", "10 * m * sin(th) / cos(th) * d ^ 2 / 90", "10 * m * sin(th) / cos(th) * d / (90 * q0)", "m * sin(th) / cos(th) * d ^ 2 / (90 * q0)"],
        figure: (v, f) => ipFig(f, { Qet: "Q = ?", top: TOPET(f, v), d: f.n(v.d) + " cm", not: "θ = " + f.n(v.th) + "°" }),
        text: T("Kütlesi {m} mg, yükü +{q0} nC olan bir top ipe asılıdır. Pozitif yüklü sabit bir küre yaklaştırılınca ip düşeyle {th}° açı yapıyor ve top, kürenin merkeziyle aynı yatay hizada, ondan {d} cm uzakta dengeye geliyor. Kürenin yükü kaç nC'dur? (g = 10 m/s², sin 37° = 0,6; küre noktasal yük sayılacak, ortam hava) " + K9,
          "A ball of mass {m} mg and charge +{q0} nC hangs on a thread. When a fixed positively charged sphere is brought near, the thread makes {th}° with the vertical and the ball comes to rest at the same height as the sphere's centre, {d} cm from it. What is the sphere's charge, in nC? (g = 10 m/s², sin 37° = 0.6; treat the sphere as a point charge; the medium is air) " + K9,
          "Eine Kugel mit der Masse {m} mg und der Ladung +{q0} nC hängt an einem Faden. Wird eine feste, positiv geladene Kugel genähert, bildet der Faden {th}° mit der Senkrechten, und die Kugel kommt auf gleicher Höhe wie der Mittelpunkt der festen Kugel, {d} cm davon, zur Ruhe. Wie groß ist deren Ladung in nC? (g = 10 m/s², sin 37° = 0,6; als Punktladung betrachten, Medium Luft) " + K9),
        steps: ST(["F = mg·tan θ = {=10*m:0}·{=sin(th)/cos(th):2} = {=10*m*sin(th)/cos(th):0} μN → E = F/q₀ = {=10*m*sin(th)/cos(th)/q0:1} kN/C.", "F = mg·tan θ = {=10*m:0}·{=sin(th)/cos(th):2} = {=10*m*sin(th)/cos(th):0} μN → E = F/q₀ = {=10*m*sin(th)/cos(th)/q0:1} kN/C.", "F = mg·tan θ = {=10*m:0}·{=sin(th)/cos(th):2} = {=10*m*sin(th)/cos(th):0} μN → E = F/q₀ = {=10*m*sin(th)/cos(th)/q0:1} kN/C."],
          ["Q = E·d²/k = {=10*m*sin(th)/cos(th)/q0:1}·{d}²/90 = {=10*m*sin(th)/cos(th)*d*d/(90*q0):1} nC.", "Q = E·d²/k = {=10*m*sin(th)/cos(th)/q0:1}·{d}²/90 = {=10*m*sin(th)/cos(th)*d*d/(90*q0):1} nC.", "Q = E·d²/k = {=10*m*sin(th)/cos(th)/q0:1}·{d}²/90 = {=10*m*sin(th)/cos(th)*d*d/(90*q0):1} nC."]),
      },
      { // k5 iki yanda sabit yük
        vars: { q0: { values: [10, 20] }, Q: { values: [40, 80] }, Q2: { values: [10, 20] }, d: { values: [4, 6] }, d2: { values: [4, 6] }, m: { values: [100, 200] } },
        where: ["(" + E("Q", "d") + " - " + E("Q2", "d2") + ") * q0 / (10 * m) > 0.15", "(" + E("Q", "d") + " - " + E("Q2", "d2") + ") * q0 / (10 * m) < 2"],
        answer: "atan(q0 * (" + E("Q", "d") + " - " + E("Q2", "d2") + ") / (10 * m))",
        distractors: ["atan(q0 * (" + E("Q", "d") + " + " + E("Q2", "d2") + ") / (10 * m))", "atan(" + FQ + " / (10 * m))", "atan(q0 * (" + E("Q", "d") + " - " + E("Q2", "d2") + ") / m)", "90 - atan(q0 * (" + E("Q", "d") + " - " + E("Q2", "d2") + ") / (10 * m))"],
        figure: (v, f) => ipFig(f, { Qet: "+" + f.n(v.Q) + " nC", Q2et: "+" + f.n(v.Q2) + " nC", top: TOPET(f, v), d: f.n(v.d) + " cm", d2: f.n(v.d2) + " cm" }),
        text: T("Kütlesi {m} mg, yükü +{q0} nC olan ipe asılı bir top, iki yanındaki sabit yüklerle aynı yatay hizada dengededir: solunda {d} cm uzakta +{Q} nC, sağında {d2} cm uzakta +{Q2} nC vardır. İp düşeyle kaç derecelik açı yapar? (g = 10 m/s², ortam hava) " + K9,
          "A ball of mass {m} mg and charge +{q0} nC hangs on a thread and rests at the same height as two fixed charges on either side: +{Q} nC at {d} cm to its left and +{Q2} nC at {d2} cm to its right. What angle, in degrees, does the thread make with the vertical? (g = 10 m/s², the medium is air) " + K9,
          "Eine Kugel mit der Masse {m} mg und der Ladung +{q0} nC hängt an einem Faden und ruht auf gleicher Höhe wie zwei feste Ladungen zu beiden Seiten: +{Q} nC in {d} cm links und +{Q2} nC in {d2} cm rechts. Welchen Winkel in Grad bildet der Faden mit der Senkrechten? (g = 10 m/s², Medium Luft) " + K9),
        steps: ST(["Topun yerinde alanlar zıt yönlü: E = {=" + E("Q", "d") + ":1} − {=" + E("Q2", "d2") + ":1} = {=" + E("Q", "d") + "-" + E("Q2", "d2") + ":1} kN/C (sağa).", "At the ball the fields are opposite: E = {=" + E("Q", "d") + ":1} − {=" + E("Q2", "d2") + ":1} = {=" + E("Q", "d") + "-" + E("Q2", "d2") + ":1} kN/C (to the right).", "Am Ort der Kugel sind die Felder entgegengesetzt: E = {=" + E("Q", "d") + ":1} − {=" + E("Q2", "d2") + ":1} = {=" + E("Q", "d") + "-" + E("Q2", "d2") + ":1} kN/C (nach rechts)."],
          ["tan θ = q₀E/(mg) = {=q0*(" + E("Q", "d") + "-" + E("Q2", "d2") + ")/(10*m):3} → θ ≈ {=atan(q0*(" + E("Q", "d") + "-" + E("Q2", "d2") + ")/(10*m)):0}°.", "tan θ = q₀E/(mg) = {=q0*(" + E("Q", "d") + "-" + E("Q2", "d2") + ")/(10*m):3} → θ ≈ {=atan(q0*(" + E("Q", "d") + "-" + E("Q2", "d2") + ")/(10*m)):0}°.", "tan θ = q₀E/(mg) = {=q0*(" + E("Q", "d") + "-" + E("Q2", "d2") + ")/(10*m):3} → θ ≈ {=atan(q0*(" + E("Q", "d") + "-" + E("Q2", "d2") + ")/(10*m)):0}°."]),
      },
    ],
  });

  // ---------- Açık uçlu: sonda ölçümleri tablosu (aile k1011-ea-olcum) ----------
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });
  const tabloFig = (f, v, o) => {
    const s = f.svg(340, 200), r = (x) => f.n(Math.round(100 * x) / 100);
    s.add(f.yuk(40, 50, o.isaret || "+", {}), f.line(56, 50, 300, 50, "thin"), f.rect(o.sx - 6, 44, 12, 12, "obj", 1), f.text(o.sx, 30, o.sonda, { cls: "b", halo: true }));
    if (o.ust) s.add(f.text(334, 16, o.ust, { a: "end", cls: "mut", halo: true }));
    s.add(f.table(40, 96, [130, 130], 26, [["r (cm)", "E (kN/C)"], [f.n(v.r0), r(v.E1)], [f.n(2 * v.r0), r(v.E1 / 4)], [f.n(4 * v.r0), r(v.E1 / 16)]]));
    return s;
  };
  QB.add({
    id: "yazili-elektrikalan-k1011-sonda-tablosu", subject: "fizik", topic: "elektrikalan", grade: 11, level: 2,
    aile: "k1011-ea-olcum", type: "yazili", skills: ["veri", "hesap", "gerekce"], outcome: "FİZ.11.2.2",
    parts: [
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("E, r² ile ters orantılıdır", "E is inversely proportional to r²", "E ist umgekehrt proportional zu r²"),
          L3("E, r ile ters orantılıdır", "E is inversely proportional to r", "E ist umgekehrt proportional zu r"),
          L3("E, r ile doğru orantılı azalır", "E decreases in direct proportion to r", "E nimmt proportional zu r ab")),
        text: L3("Tablodaki ölçümler alan ile uzaklık arasında hangi ilişkiyi gösterir?", "Which relation between field and distance do the readings in the table show?", "Welche Beziehung zwischen Feld und Abstand zeigen die Messwerte der Tabelle?"),
        solution: L3("Uzaklık 2 katına çıkınca alan 4'te birine, 4 katına çıkınca 16'da birine iniyor: E·r² sabittir, yani E ∝ 1/r².", "When the distance doubles the field drops to a quarter, and at four times the distance to a sixteenth: E·r² is constant, so E ∝ 1/r².", "Bei doppeltem Abstand sinkt das Feld auf ein Viertel, bei vierfachem auf ein Sechzehntel: E·r² ist konstant, also E ∝ 1/r².") },
      { kind: "number", points: 3, unit: "nC", answer: "E1 * r0 ^ 2 / 90", decimals: 1,
        text: L3("Ölçümleri kullanarak yükün büyüklüğünü bulunuz. (k = 9·10⁹ N·m²/C²)", "Use the readings to find the magnitude of the charge. (k = 9·10⁹ N·m²/C²)", "Bestimme mit den Messwerten den Betrag der Ladung. (k = 9·10⁹ N·m²/C²)"),
        partial: [{ points: 1, text: L3("E·r² çarpımını tablodan sabit bir değer olarak hesaplar.", "Calculates the product E·r² from the table as a constant value.", "Berechnet das Produkt E·r² aus der Tabelle als konstanten Wert.") }],
        solution: L3("q = E·r²/k = {=E1:2}·10³ · ({r0}·10⁻²)² / (9·10⁹) = {=E1*r0*r0/90:1}·10⁻⁹ C = {=E1*r0*r0/90:1} nC.", "q = E·r²/k = {=E1:2}·10³ · ({r0}·10⁻²)² / (9·10⁹) = {=E1*r0*r0/90:1}·10⁻⁹ C = {=E1*r0*r0/90:1} nC.", "q = E·r²/k = {=E1:2}·10³ · ({r0}·10⁻²)² / (9·10⁹) = {=E1*r0*r0/90:1}·10⁻⁹ C = {=E1*r0*r0/90:1} nC.") },
      { kind: "number", points: 2, unit: "cm", answer: "r0 * sqrt(m)", decimals: 1,
        text: L3("Sonda yükten kaç cm uzaktayken {=E1/m:2} kN/C gösterir?", "At what distance from the charge, in cm, does the probe read {=E1/m:2} kN/C?", "In welchem Abstand von der Ladung in cm zeigt die Sonde {=E1/m:2} kN/C?"),
        solution: L3("E₁/E = (r/r₀)² → r = {r0}·√{m} = {=r0*sqrt(m):1} cm.", "E₁/E = (r/r₀)² → r = {r0}·√{m} = {=r0*sqrt(m):1} cm.", "E₁/E = (r/r₀)² → r = {r0}·√{m} = {=r0*sqrt(m):1} cm.") },
      { kind: "text",
        text: L3("Yük iki katına çıkarılıp aynı uzaklıklarda ölçüm tekrarlanırsa tablonun E sütunu nasıl değişir? E·r² çarpımının bir yüke ait sabit olmasının nedenini açıklayınız.", "If the charge is doubled and the measurements are repeated at the same distances, how does the E column change? Explain why the product E·r² is a constant for a given charge.", "Wie ändert sich die E-Spalte, wenn die Ladung verdoppelt und an denselben Abständen erneut gemessen wird? Erkläre, warum das Produkt E·r² für eine Ladung konstant ist."),
        model: L3("Her satırdaki alan iki katına çıkar (ilk satır {=2*E1:2} kN/C olur); E ∝ q olduğundan oranlar aynı kalır. E = k·q/r² olduğundan E·r² = k·q'dur; k ve q değişmediği için çarpım sabittir ve yalnız yükün büyüklüğüne bağlıdır.", "Every field value doubles (the first row becomes {=2*E1:2} kN/C); since E ∝ q the ratios stay the same. Because E = k·q/r², E·r² = k·q; as k and q do not change, the product is constant and depends only on the size of the charge.", "Jeder Feldwert verdoppelt sich (die erste Zeile wird {=2*E1:2} kN/C); wegen E ∝ q bleiben die Verhältnisse gleich. Da E = k·q/r², gilt E·r² = k·q; weil sich k und q nicht ändern, ist das Produkt konstant und hängt nur von der Ladung ab."),
        rubric: [
          { points: 1, text: L3("Alan değerlerinin iki katına çıktığını yazar.", "States that the field values double.", "Gibt an, dass sich die Feldwerte verdoppeln.") },
          { points: 1, text: L3("E·r² = k·q eşitliğini kurar.", "Writes E·r² = k·q.", "Stellt E·r² = k·q auf.") },
          { points: 1, text: L3("Çarpımın yalnız yüke bağlı olduğunu açıklar.", "Explains that the product depends only on the charge.", "Erklärt, dass das Produkt nur von der Ladung abhängt.") },
        ] },
    ],
    scenarios: [
      { // k1 Van de Graaff kubbesi
        vars: { rot: "0", ans: "1", r0: { values: [10, 20] }, q: { values: [20, 30] }, m: { values: [2, 3] }, E1: "90 * q / r0 ^ 2" },
        figure: (v, f) => tabloFig(f, v, { sx: 150, sonda: FC(f, "alan ölçer", "field meter", "Feldmesser"), ust: FC(f, "Van de Graaff kubbesi", "Van de Graaff dome", "Van-de-Graaff-Kuppel") }),
        text: T("Bir laboratuvarda yüklü bir Van de Graaff kubbesinin elektrik alanı, kubbenin merkezinden farklı uzaklıklarda bir alan ölçerle ölçülüyor ve sonuçlar tabloya yazılıyor (kubbe dışarıdan noktasal yük gibi davranır, ortam hava). Aşağıdaki soruları cevaplayınız.",
          "In a laboratory, the electric field of a charged Van de Graaff dome is measured with a field meter at different distances from its centre, and the results are written in the table (outside, the dome behaves like a point charge; the medium is air). Answer the questions below.",
          "In einem Labor wird das elektrische Feld einer geladenen Van-de-Graaff-Kuppel mit einem Feldmesser in verschiedenen Abständen vom Mittelpunkt gemessen und in die Tabelle eingetragen (außen wirkt die Kuppel wie eine Punktladung, Medium Luft). Beantworte die folgenden Fragen."),
      },
      { // k2 sürtünmeyle yüklenmiş küçük top
        vars: { rot: "1", ans: "3", r0: { values: [2, 3] }, q: { values: [2, 4] }, m: { values: [2, 5] }, E1: "90 * q / r0 ^ 2" },
        figure: (v, f) => tabloFig(f, v, { sx: 110, sonda: FC(f, "sonda", "probe", "Sonde"), ust: FC(f, "yüklü top", "charged ball", "geladene Kugel") }),
        text: T("Yünlü kumaşa sürtülerek yüklenmiş küçük bir köpük topun alanı, toptan farklı uzaklıklarda bir sondayla ölçülüyor; sonuçlar tabloda verilmiştir (top noktasal yük sayılacak, ortam hava). Aşağıdaki soruları cevaplayınız.",
          "The field of a small foam ball charged by rubbing it with wool is measured with a probe at different distances from the ball; the results are given in the table (treat the ball as a point charge; the medium is air). Answer the questions below.",
          "Das Feld einer kleinen Schaumstoffkugel, die durch Reiben an Wolle geladen wurde, wird mit einer Sonde in verschiedenen Abständen gemessen; die Ergebnisse stehen in der Tabelle (Kugel als Punktladung, Medium Luft). Beantworte die folgenden Fragen."),
      },
      { // k3 kablosuz veri toplama sensörü
        vars: { rot: "2", ans: "2", r0: { values: [5] }, q: { values: [5, 10] }, m: { values: [2, 3, 5] }, E1: "90 * q / r0 ^ 2" },
        figure: (v, f) => tabloFig(f, v, { sx: 200, sonda: FC(f, "sensör", "sensor", "Sensor"), ust: FC(f, "veri toplama sensörü", "data-logging sensor", "Messwerterfassung") }),
        text: T("Bir öğrenci grubu, kablosuz bir elektrik alan sensörünü yüklü küçük bir kürenin merkezinden belirli uzaklıklara koyarak tablodaki verileri topluyor (küre noktasal yük sayılacak, ortam hava). Aşağıdaki soruları cevaplayınız.",
          "A group of students collects the data in the table by placing a wireless electric field sensor at set distances from the centre of a small charged sphere (treat the sphere as a point charge; the medium is air). Answer the questions below.",
          "Eine Schülergruppe sammelt die Daten der Tabelle, indem sie einen kabellosen Feldsensor in bestimmten Abständen vom Mittelpunkt einer kleinen geladenen Kugel aufstellt (Kugel als Punktladung, Medium Luft). Beantworte die folgenden Fragen."),
      },
      { // k4 negatif yüklü cisim, alan yüke doğru
        vars: { rot: "0", ans: "1", r0: { values: [4, 6] }, q: { values: [3, 6] }, m: { values: [3, 5] }, E1: "90 * q / r0 ^ 2" },
        figure: (v, f) => tabloFig(f, v, { isaret: "−", sx: 130, sonda: FC(f, "sonda", "probe", "Sonde"), ust: FC(f, "alan yüke doğru", "field towards the charge", "Feld zur Ladung hin") }),
        text: T("Negatif yüklü küçük bir metal bilyenin çevresinde sondayla ölçüm yapılıyor; sonda her konumda alanın bilyeye doğru yöneldiğini gösteriyor. Alanın büyüklükleri tabloda verilmiştir (bilye noktasal yük sayılacak, ortam hava). Aşağıdaki soruları cevaplayınız; yük için büyüklüğü yazınız.",
          "Measurements are made with a probe around a small negatively charged metal bead; at every position the probe shows the field pointing towards the bead. The field magnitudes are given in the table (treat the bead as a point charge; the medium is air). Answer the questions below; give the magnitude of the charge.",
          "Um eine kleine negativ geladene Metallkugel wird mit einer Sonde gemessen; an jeder Stelle zeigt das Feld zur Kugel hin. Die Feldbeträge stehen in der Tabelle (Kugel als Punktladung, Medium Luft). Beantworte die folgenden Fragen; gib den Betrag der Ladung an."),
      },
      { // k5 bilgisayar benzetimi
        vars: { rot: "1", ans: "3", r0: { values: [3, 4] }, q: { values: [1, 2] }, m: { values: [2, 4] }, E1: "90 * q / r0 ^ 2" },
        figure: (v, f) => tabloFig(f, v, { sx: 250, sonda: FC(f, "sanal sonda", "virtual probe", "virtuelle Sonde"), ust: FC(f, "benzetim ekranı", "simulation screen", "Simulationsbildschirm") }),
        text: T("Bir bilgisayar benzetiminde ekrana tek bir noktasal yük yerleştiriliyor ve sanal bir sonda yükten farklı uzaklıklara sürüklenerek tablodaki değerler okunuyor (ortam hava). Aşağıdaki soruları cevaplayınız.",
          "In a computer simulation a single point charge is placed on the screen, and a virtual probe is dragged to different distances from it to read the values in the table (the medium is air). Answer the questions below.",
          "In einer Computersimulation wird eine einzelne Punktladung auf den Bildschirm gesetzt und eine virtuelle Sonde in verschiedene Abstände gezogen, um die Werte der Tabelle abzulesen (Medium Luft). Beantworte die folgenden Fragen."),
      },
    ],
  });

  // ---------- Açık uçlu: iletken kabuk ve Faraday kafesi (aile k1011-ea-kabuk) ----------
  QB.add({
    id: "yazili-elektrikalan-k1011-faraday-kabuk", subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    aile: "k1011-ea-kabuk", type: "yazili", skills: ["hesap", "model", "aciklama"], outcome: "FİZ.11.2.3",
    parts: [
      { kind: "number", points: 1, unit: "nC", answer: "-q", decimals: 0,
        text: L3("Denge kurulduğunda kabuğun iç yüzeyinde kaç nC yük bulunur?", "At equilibrium, how much charge, in nC, is on the inner surface of the shell?", "Wie viel Ladung in nC befindet sich im Gleichgewicht auf der Innenfläche der Schale?"),
        solution: L3("Metal duvarın içinde alan sıfır olmalı; bunun için iç yüzeyde merkezdeki yükün tersi, {=-q:0} nC toplanır.", "The field inside the metal wall must be zero, so the opposite of the central charge, {=-q:0} nC, gathers on the inner surface.", "Im Metall der Wand muss das Feld null sein; dazu sammelt sich auf der Innenfläche das Gegenteil der Ladung im Mittelpunkt, {=-q:0} nC.") },
      { kind: "number", points: 2, unit: "nC", answer: "q + Q", decimals: 0,
        text: L3("Kabuğun dış yüzeyinde kaç nC yük bulunur?", "How much charge, in nC, is on the outer surface of the shell?", "Wie viel Ladung in nC befindet sich auf der Außenfläche der Schale?"),
        partial: [{ points: 1, text: L3("Kabuğun net yükünün korunduğunu kullanır.", "Uses the fact that the shell's net charge is conserved.", "Nutzt, dass die Nettoladung der Schale erhalten bleibt.") }],
        solution: L3("Kabuğun net yükü {Q} nC: dış yüzey = {Q} − ({=-q:0}) = {=q+Q:0} nC.", "The shell's net charge is {Q} nC: outer surface = {Q} − ({=-q:0}) = {=q+Q:0} nC.", "Die Nettoladung der Schale beträgt {Q} nC: Außenfläche = {Q} − ({=-q:0}) = {=q+Q:0} nC.") },
      { kind: "number", points: 2, unit: "kN/C", answer: "90 * abs(q + Q) / r ^ 2", decimals: 2,
        text: L3("Merkezden r = {r} cm uzaktaki P noktasında elektrik alanın büyüklüğü kaç kN/C'dir? (k = 9·10⁹ N·m²/C²)", "What is the magnitude of the electric field at point P, r = {r} cm from the centre, in kN/C? (k = 9·10⁹ N·m²/C²)", "Wie groß ist das elektrische Feld im Punkt P, r = {r} cm vom Mittelpunkt, in kN/C? (k = 9·10⁹ N·m²/C²)"),
        solution: L3("Dışarıdaki alanı dış yüzey yükü belirler: E = 90·{=abs(q+Q):0}/{r}² = {=90*abs(q+Q)/(r*r):2} kN/C.", "The outer surface charge sets the field outside: E = 90·{=abs(q+Q):0}/{r}² = {=90*abs(q+Q)/(r*r):2} kN/C.", "Die Ladung der Außenfläche bestimmt das Feld außen: E = 90·{=abs(q+Q):0}/{r}² = {=90*abs(q+Q)/(r*r):2} kN/C.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Sıfırdır", "It is zero", "Es ist null"),
          L3("Merkezdeki yükün alanına eşittir", "It equals the field of the central charge", "Es ist gleich dem Feld der Ladung im Mittelpunkt"),
          L3("Dış yüzey yükünün alanına eşittir", "It equals the field of the outer surface charge", "Es ist gleich dem Feld der Ladung der Außenfläche")),
        text: L3("Kabuğun metal duvarının içindeki bir noktada elektrik alan için hangisi doğrudur?", "Which statement is true for the electric field at a point inside the metal wall of the shell?", "Welche Aussage gilt für das elektrische Feld an einem Punkt in der Metallwand der Schale?"),
        solution: L3("Dengedeki bir iletkenin içinde alan sıfırdır; olmasaydı serbest elektronlar hareket etmeye devam ederdi.", "Inside a conductor in equilibrium the field is zero; otherwise the free electrons would keep moving.", "Im Inneren eines Leiters im Gleichgewicht ist das Feld null; sonst würden sich die freien Elektronen weiter bewegen.") },
      { kind: "text",
        text: L3("Kabuk yalıtkan ayağından alınıp bir telle toprağa bağlanırsa P noktasındaki alan ne olur? Aynı ilkeyle, metal kafes içindeki bir cihazın dışarıdaki elektrik alanlardan nasıl korunduğunu açıklayınız.", "If the shell is taken off its insulating stand and connected to the ground with a wire, what happens to the field at P? Using the same idea, explain how a device inside a metal cage is protected from outside electric fields.", "Was geschieht mit dem Feld in P, wenn die Schale von ihrem isolierenden Fuß genommen und mit einem Draht geerdet wird? Erkläre mit derselben Idee, wie ein Gerät in einem Metallkäfig vor äußeren elektrischen Feldern geschützt wird."),
        model: L3("Topraklanınca dış yüzeydeki {=q+Q:0} nC toprağa akar, iç yüzeydeki {=-q:0} nC kalır; dış yüzey yüksüz kalacağı için P'deki alan sıfır olur. Dışarıdaki bir alan ise metal kafesin yüzeyindeki yükleri yeniden dağıtır; bu yükler kafesin içinde dış alanı sıfırlayacak biçimde dizilir, bu yüzden içerideki cihaz dış alanı hissetmez (Faraday kafesi).", "When grounded, the {=q+Q:0} nC on the outer surface flows to the ground and the {=-q:0} nC on the inner surface stays; with the outer surface uncharged, the field at P becomes zero. An outside field rearranges the charges on the surface of a metal cage so that they cancel the field inside, so a device inside does not feel the outside field (Faraday cage).", "Beim Erden fließen die {=q+Q:0} nC der Außenfläche zur Erde ab, die {=-q:0} nC der Innenfläche bleiben; da die Außenfläche ungeladen ist, wird das Feld in P null. Ein äußeres Feld verschiebt die Ladungen auf der Oberfläche eines Metallkäfigs so, dass sie das Feld im Inneren aufheben; ein Gerät darin spürt das äußere Feld nicht (Faradayscher Käfig)."),
        rubric: [
          { points: 1, text: L3("Dış yüzey yükünün toprağa aktığını ve P'de alanın sıfır olduğunu yazar.", "States that the outer surface charge flows to the ground and the field at P is zero.", "Gibt an, dass die Ladung der Außenfläche abfließt und das Feld in P null ist.") },
          { points: 1, text: L3("İç yüzey yükünün yerinde kaldığını belirtir.", "States that the inner surface charge stays in place.", "Nennt, dass die Ladung der Innenfläche bleibt.") },
          { points: 2, text: L3("Dış alanın iletken yüzeydeki yükleri yeniden dağıttığını ve içeride alanın sıfırlandığını açıklar.", "Explains that an outside field rearranges the charges on the conducting surface and the field inside cancels.", "Erklärt, dass ein äußeres Feld die Ladungen auf der Leiteroberfläche verschiebt und das Feld innen aufgehoben wird.") },
        ] },
    ],
    scenarios: [
      { // k1 laboratuvar küresi
        vars: { rot: "0", ans: "1", q: { values: [2, 4] }, Q: { values: [3, 6] }, r: { values: [10, 15] } },
        figure: (v, f) => kabukFig(f, { q: v.q, Qet: FC(f, "kabuk: ", "shell: ", "Schale: ") + qy(f, v.Q), P: "dis", not: "r = " + f.n(v.r) + " cm" }),
        text: T("Yalıtkan bir ayak üzerinde duran kalın, iletken küresel bir kabuğa önceden {Q} nC yük verilmiştir. Kabuğun merkezine yalıtkan bir iple +{q} nC'luk küçük bir top asılıyor (ortam hava). Aşağıdaki soruları cevaplayınız.",
          "A thick conducting spherical shell on an insulating stand was given {Q} nC beforehand. A small ball of +{q} nC is hung at its centre on an insulating thread (the medium is air). Answer the questions below.",
          "Eine dicke leitende Kugelschale auf einem isolierenden Fuß hat vorher {Q} nC erhalten. In ihrem Mittelpunkt wird an einem isolierenden Faden eine kleine Kugel mit +{q} nC aufgehängt (Medium Luft). Beantworte die folgenden Fragen."),
      },
      { // k2 yüksüz alüminyum kabuk
        vars: { rot: "1", ans: "3", q: { values: [3, 5] }, Q: "0", r: { values: [12, 20] } },
        figure: (v, f) => kabukFig(f, { q: v.q, Qet: FC(f, "yüksüz kabuk", "neutral shell", "neutrale Schale"), P: "dis", not: "r = " + f.n(v.r) + " cm" }),
        text: T("İki yarım küre birleştirilerek yapılmış, yüksüz ve kalın bir alüminyum kabuğun içine, merkezde duracak biçimde +{q} nC'luk yüklü bir boncuk yerleştiriliyor; kabuğun net yükü Q = {Q} nC'dur (ortam hava). Aşağıdaki soruları cevaplayınız.",
          "A charged bead of +{q} nC is placed at the centre of a thick, neutral aluminium shell made by joining two hemispheres; the net charge of the shell is Q = {Q} nC (the medium is air). Answer the questions below.",
          "In eine dicke, neutrale Aluminiumschale aus zwei Halbkugeln wird im Mittelpunkt eine geladene Perle mit +{q} nC gesetzt; die Nettoladung der Schale ist Q = {Q} nC (Medium Luft). Beantworte die folgenden Fragen."),
      },
      { // k3 Faraday'ın buz kovası benzeri deney, eksi yüklü kabuk
        vars: { rot: "2", ans: "2", q: { values: [4, 6] }, Q: { values: [-10, -2] }, r: { values: [15, 20] } },
        figure: (v, f) => kabukFig(f, { q: v.q, Qet: FC(f, "kabuk: ", "shell: ", "Schale: ") + qy(f, v.Q), P: "dis", not: FC(f, "r = ", "r = ", "r = ") + f.n(v.r) + " cm · P: " + FC(f, "sonda", "probe", "Sonde") }),
        text: T("Faraday'ın kova deneyine benzer bir düzenekte, {Q} nC yüklü kalın bir iletken küresel kabuğun içine, merkezine gelecek biçimde +{q} nC'luk bir metal top sarkıtılıyor; top kabuğa değmiyor (ortam hava). Aşağıdaki soruları cevaplayınız (dış yüzey yükünü işaretiyle yazınız).",
          "In a set-up like Faraday's pail experiment, a metal ball of +{q} nC is lowered to the centre of a thick conducting spherical shell carrying {Q} nC, without touching it (the medium is air). Answer the questions below (give the outer surface charge with its sign).",
          "In einem Aufbau ähnlich Faradays Eimerversuch wird eine Metallkugel mit +{q} nC in den Mittelpunkt einer dicken leitenden Kugelschale mit {Q} nC abgesenkt, ohne sie zu berühren (Medium Luft). Beantworte die folgenden Fragen (Ladung der Außenfläche mit Vorzeichen)."),
      },
      { // k4 negatif merkez yükü
        vars: { rot: "0", ans: "1", q: { values: [-3, -5] }, Q: { values: [8, 10] }, r: { values: [10, 12] } },
        figure: (v, f) => kabukFig(f, { q: v.q, Qet: FC(f, "bakır kabuk: ", "copper shell: ", "Kupferschale: ") + qy(f, v.Q), P: "dis", not: "r = " + f.n(v.r) + " cm" }),
        text: T("{Q} nC yüklü kalın bir bakır küresel kabuğun merkezine yalıtkan bir çubukla {q} nC'luk küçük bir yük tutturuluyor (ortam hava). Aşağıdaki soruları cevaplayınız (yükleri işaretiyle yazınız).",
          "A small charge of {q} nC is fixed at the centre of a thick copper spherical shell carrying {Q} nC, using an insulating rod (the medium is air). Answer the questions below (give charges with their signs).",
          "Eine kleine Ladung von {q} nC wird mit einem isolierenden Stab im Mittelpunkt einer dicken Kupfer-Kugelschale mit {Q} nC befestigt (Medium Luft). Beantworte die folgenden Fragen (Ladungen mit Vorzeichen)."),
      },
      { // k5 çelik kabukta yüklü toz
        vars: { rot: "1", ans: "3", q: { values: [1, 2] }, Q: { values: [4, 7] }, r: { values: [6, 9] } },
        figure: (v, f) => kabukFig(f, { q: v.q, Qet: FC(f, "çelik kabuk: ", "steel shell: ", "Stahlschale: ") + qy(f, v.Q), P: "dis", not: FC(f, "toz tanesi merkezde, r = ", "dust grain at centre, r = ", "Staubkorn im Mittelpunkt, r = ") + f.n(v.r) + " cm" }),
        text: T("Küçük, kalın duvarlı çelik bir küresel kabuğa {Q} nC yük verilmiştir. Kabuğun ortasında, ince bir yalıtkan lifle asılı duran +{q} nC yüklü bir toz tanesi vardır (ortam hava). Aşağıdaki soruları cevaplayınız.",
          "A small, thick-walled steel spherical shell has been given {Q} nC. At its centre a dust grain with +{q} nC hangs on a thin insulating fibre (the medium is air). Answer the questions below.",
          "Eine kleine, dickwandige Stahl-Kugelschale hat {Q} nC erhalten. In ihrer Mitte hängt an einer dünnen isolierenden Faser ein Staubkorn mit +{q} nC (Medium Luft). Beantworte die folgenden Fragen."),
      },
    ],
  });
})();
