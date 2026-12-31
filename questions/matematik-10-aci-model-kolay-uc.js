// MATEMATİK · 10. sınıf (Maarif MAT.10.1 birim çember ve yönlü açı; MAT.10.4 karesel ve karekök fonksiyonlarla
// modellenen gerçek yaşam durumları), kolay düzey: yönlü açının esas ölçüsü ve dönme miktarları; pusula yönleri,
// dönme dolap ve dişli çarkta açılar; karekök fonksiyonuyla düşme süresi, kenar ve hız (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-aci-model-kolay-uc.js açıları 360°'lik turlar çıkararak indirger,
// pusula yönlerini derece derece döndürerek, karekök modellerini tam kareleri deneyerek çözer.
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
  // birim çemberde yönlü açı: aci derece (eksi saat yönü), not
  const yonluAci = (f, aci, not) => {
    const s = f.svg(310, not ? 196 : 180), cx = 155, cy = 92, R = 70, e = ((aci % 360) + 360) % 360, a = (e * Math.PI) / 180;
    s.add(f.line(cx - R - 14, cy, cx + R + 14, cy, "ln"), f.line(cx, cy + R + 14, cx, cy - R - 14, "ln"), f.circle(cx, cy, R, "thin"));
    const p = [], n = 40, son = (aci * Math.PI) / 180; for (let i = 0; i <= n; i++) { const t = (son * i) / n, r = 18 + (8 * Math.min(Math.abs(aci), 1080) * i) / (n * 1080); p.push([cx + r * Math.cos(t), cy - r * Math.sin(t)]); }
    s.add(f.polyline(p, "plot"), f.line(cx, cy, cx + R, cy, "plot"), f.line(cx, cy, cx + R * Math.cos(a), cy - R * Math.sin(a), "plot"), f.dot(cx + R * Math.cos(a), cy - R * Math.sin(a), 3.4));
    s.add(f.text(cx + R + 10, cy - 6, "x", { size: 11, cls: "mut" }), f.text(cx + 8, cy - R - 6, "y", { size: 11, cls: "mut" }));
    if (not) s.add(f.text(155, 190, not, { size: 11, cls: "mut" }));
    return s;
  };
  // pusula: oklar [[derece, etiket]]
  const pusula = (f, oklar, not) => {
    const s = f.svg(310, not ? 216 : 196), cx = 155, cy = 96, R = 70;
    s.add(f.circle(cx, cy, R, "thin"), f.line(cx, cy - R - 6, cx, cy + R + 6, "thin"), f.line(cx - R - 6, cy, cx + R + 6, cy, "thin"));
    [["K", 0], ["D", 90], ["G", 180], ["B", 270]].forEach(([h, d]) => { const a = (d * Math.PI) / 180; s.add(f.text(cx + (R + 16) * Math.sin(a), cy - (R + 16) * Math.cos(a) + 4, L(f, h, { K: "N", D: "E", G: "S", B: "W" }[h], { K: "N", D: "O", G: "S", B: "W" }[h]), { size: 11, cls: "b" })); });
    oklar.forEach(([d, et]) => { const a = (d * Math.PI) / 180, x = cx + (R - 8) * Math.sin(a), y = cy - (R - 8) * Math.cos(a); s.add(f.arrow(cx, cy, x, y, "acc", 8)); if (et) s.add(f.text(cx + (R - 26) * Math.sin(a) + 8, cy - (R - 26) * Math.cos(a), et, { size: 11, cls: "b", halo: true })); });
    if (not) s.add(f.text(155, 208, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-yonlu-aci-kolay": [
      (v, f) => yonluAci(f, v.A, v.A + "°"),
      (v, f) => yonluAci(f, -v.A, "−" + v.A + "°"),
      (v, f) => { const s = f.svg(310, 180), cx = 155, cy = 90, R = 70; s.add(f.circle(cx, cy, R, "liq"), f.circle(cx, cy, R, "thin")); for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; s.add(f.text(cx + 56 * Math.sin(a), cy - 56 * Math.cos(a) + 4, String(i === 0 ? 12 : i), { size: 10 })); } s.add(f.line(cx, cy, cx, cy - 42, "plot"), f.dot(cx, cy, 3), f.text(155, 176, L(f, "yelkovan " + v.t + " dakika dönüyor", "minute hand turns for " + v.t + " min", "Minutenzeiger dreht " + v.t + " min"), { size: 11, cls: "mut" })); return s; },
      (v, f) => yonluAci(f, 360 * v.n + v.a, L(f, v.n + " tam tur ve " + v.a + "°", v.n + " full turns and " + v.a + "°", v.n + " volle Umdrehungen und " + v.a + "°")),
      (v, f) => yonluAci(f, -v.a, L(f, "bitim kolu aynı olan açılar", "angles with the same terminal side", "Winkel mit gleichem Endschenkel")),
    ],
    "mat-10-pusula-aci-kolay": [
      (v, f) => pusula(f, [[v.a, ""]], L(f, "gemi " + v.a + "° yönünde", "ship on " + v.a + "°", "Schiff auf " + v.a + "°")),
      (v, f) => pusula(f, [[v.a, "1"], [v.b, "2"]], L(f, "iki teknenin yönleri", "the two boats' bearings", "Kurse der zwei Boote")),
      (v, f) => pusula(f, [[0, ""]], L(f, "saniyede " + v.r + "°, saat yönünde", v.r + "° per second, clockwise", v.r + "° pro Sekunde, im Uhrzeigersinn")),
      (v, f) => { const s = f.svg(310, 190), cx = 155, cy = 92, R = 72; s.add(f.circle(cx, cy, R, "thin")); for (let i = 0; i < v.n; i++) { const a = (2 * Math.PI * i) / v.n - Math.PI / 2; s.add(f.line(cx, cy, cx + R * Math.cos(a), cy + R * Math.sin(a), "thin"), f.rect(cx + R * Math.cos(a) - 5, cy + R * Math.sin(a) - 5, 10, 10, i === 0 || i === v.k ? "liq2" : "liq")); } s.add(f.text(155, 184, L(f, v.n + " kabin, eşit aralıklı", v.n + " cabins, evenly spaced", v.n + " Gondeln, gleichmäßig"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 170), R1 = 56, R2 = R1 / v.m; s.add(f.circle(110, 80, R1, "liq"), f.circle(110, 80, R1, "thin"), f.circle(110 + R1 + R2, 80, R2, "liq2"), f.circle(110 + R1 + R2, 80, R2, "thin"), f.dot(110, 80, 3), f.dot(110 + R1 + R2, 80, 2.5), f.text(110, 156, L(f, v.D + " diş", v.D + " teeth", v.D + " Zähne"), { size: 11 }), f.text(110 + R1 + R2, 156, L(f, v.d + " diş", v.d + " teeth", v.d + " Zähne"), { size: 11 })); return s; },
    ],
    "mat-10-karekok-model-kolay": [
      (v, f) => grafik(f, [[(h) => Math.sqrt(h / 5), 0, v.h * 1.3]], { x: [-v.h * 0.05, v.h * 1.35], y: [-0.3, Math.sqrt(v.h * 1.3 / 5) + 0.6], not: "t(h) = √(h / 5)" }),
      (v, f) => { const s = f.svg(310, 150), w = 90; s.add(f.rect(110, 25, w, w, "liq"), f.rect(110, 25, w, w, "thin"), f.text(155, 74, L(f, "alan " + v.A + " m²", "area " + v.A + " m²", "Fläche " + v.A + " m²"), { size: 12 }), f.text(155, 138, L(f, "kare biçimli oda", "square room", "quadratischer Raum"), { size: 11, cls: "mut" })); return s; },
      (v, f) => grafik(f, [[(x) => Math.sqrt(x - v.a) + v.b, v.a, v.a + v.s * v.s + 4]], { x: [Math.min(-1, v.a - 1), v.a + v.s * v.s + 5], y: [-1, v.b + v.s + 3], nokta: [[v.a, v.b, "(" + v.a + ", " + v.b + ")"]], not: "f(x) = √(" + (v.a < 0 ? "x + " + (-v.a) : "x − " + v.a) + ") + " + v.b }),
      (v, f) => kutu(f, ["v = √(10 · d)", L(f, "v: dalga hızı (m/s), d: derinlik (m)", "v: wave speed (m/s), d: depth (m)", "v: Wellengeschwindigkeit (m/s), d: Tiefe (m)")]),
      (v, f) => { const s = f.svg(310, 150), n = 5, c = 100 / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s.add(f.rect(105 + i * c, 20 + j * c, c, c, (i + j) % 2 ? "liq" : "liq2")); s.add(f.rect(105, 20, 100, 100, "thin"), f.text(155, 140, L(f, v.N + " kare fayans (şekil ölçekli değil)", v.N + " square tiles (not to scale)", v.N + " quadratische Fliesen (nicht maßstäblich)"), { size: 11, cls: "mut" })); return s; },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Yönlü açı ve esas ölçü ----------
  add({
    id: "mat-10-yonlu-aci-kolay", topic: "mat-trigonometri", level: 1,
    ...K({ A: { min: 370, max: 1070 }, x: "A % 360", d1: "A - 360", d2: "360 - A % 360", d3: "floor(A / 360)", d4: "A % 360 + 180" }, ["A % 360 != 0", "A % 360 != 180"],
      T("Şekilde pozitif yönde {A}° ölçülü bir yönlü açı gösterilmiştir. Bu açının esas ölçüsü kaç derecedir?",
        "The figure shows a directed angle of {A}° in the positive direction. What is its principal measure in degrees?",
        "Die Abbildung zeigt einen orientierten Winkel von {A}° in positiver Richtung. Wie groß ist sein Hauptmaß in Grad?"),
      S(["Esas ölçü, açının 0° ile 360° arasındaki eş bitim kollu karşılığıdır.", "{A}° içinden {=floor(A/360)} tam tur, yani {=360*floor(A/360)}° çıkarılır.", "Esas ölçü {A} − {=360*floor(A/360)} = {x}°."],
        ["The principal measure is the equivalent angle between 0° and 360°.", "Take {=floor(A/360)} full turns, {=360*floor(A/360)}°, out of {A}°.", "Principal measure {A} − {=360*floor(A/360)} = {x}°."],
        ["Das Hauptmaß ist der gleichwertige Winkel zwischen 0° und 360°.", "Aus {A}° werden {=floor(A/360)} volle Umdrehungen, also {=360*floor(A/360)}°, herausgenommen.", "Hauptmaß {A} − {=360*floor(A/360)} = {x}°."])),
    // Kurgular: büyük açının esas ölçüsü, negatif yönlü açının esas ölçüsü, yelkovanın taradığı yönlü açı, tam turlarla dönen tekerlek, eş bitim kollu en küçük pozitif açı
    scenarios: [
      {},
      K({ A: { min: 10, max: 350 }, x: "360 - A", d1: "A", d2: "abs(180 - A)", d3: "360 + A", d4: "x + 10" }, ["A != 180"],
        T("Şekilde negatif yönde (saat yönünde) çizilen −{A}° ölçülü yönlü açı gösterilmiştir. Bu açının esas ölçüsü kaç derecedir?",
          "The figure shows the directed angle −{A}°, drawn in the negative (clockwise) direction. What is its principal measure in degrees?",
          "Die Abbildung zeigt den orientierten Winkel −{A}°, im negativen Sinn (im Uhrzeigersinn) gezeichnet. Wie groß ist sein Hauptmaß?"),
        S(["Negatif yönlü açıya bir tam tur (360°) eklenir.", "−{A} + 360 = {=360-A}.", "Esas ölçü {x}°."],
          ["Add one full turn (360°) to the negative angle.", "−{A} + 360 = {=360-A}.", "The principal measure is {x}°."],
          ["Zum negativen Winkel eine volle Umdrehung (360°) addieren.", "−{A} + 360 = {=360-A}.", "Das Hauptmaß ist {x}°."])),
      K({ t: { min: 5, max: 55 }, x: "360 - 6 * t", d1: "6 * t", d2: "30 * t", d3: "360 + 6 * t", d4: "abs(180 - 6 * t)" }, ["t != 30"],
        T("Bir duvar saatinin yelkovanı {t} dakika boyunca saat yönünde dönüyor (şekil). Saat yönündeki dönme negatif yönlüdür. Yelkovanın taradığı yönlü açının esas ölçüsü kaç derecedir?",
          "The minute hand of a wall clock turns clockwise for {t} minutes (figure). Clockwise turning is negative. What is the principal measure of the directed angle swept?",
          "Der Minutenzeiger einer Wanduhr dreht sich {t} Minuten im Uhrzeigersinn (Abbildung). Drehung im Uhrzeigersinn ist negativ. Wie groß ist das Hauptmaß des überstrichenen orientierten Winkels?"),
        S(["Yelkovan 60 dakikada 360°, 1 dakikada 6° döner: {t} dakikada {=6*t}°.", "Saat yönünde olduğundan yönlü açı −{=6*t}°.", "Esas ölçü −{=6*t} + 360 = {x}°."],
          ["The minute hand turns 360° in 60 min, 6° per minute: {=6*t}° in {t} minutes.", "Clockwise, so the directed angle is −{=6*t}°.", "Principal measure −{=6*t} + 360 = {x}°."],
          ["Der Minutenzeiger dreht 360° in 60 min, 6° pro Minute: {=6*t}° in {t} Minuten.", "Im Uhrzeigersinn, also −{=6*t}°.", "Hauptmaß −{=6*t} + 360 = {x}°."])),
      K({ n: { min: 1, max: 4 }, a: { min: 10, max: 350 }, x: "360 * n + a", d1: "a", d2: "360 * n", d3: "360 * (n + 1) + a", d4: "360 * n - a" }, [],
        T("Bir bisiklet tekerleğindeki işaretli bir nokta, tekerleğin merkezi çevresinde pozitif yönde {n} tam tur ve {a}° daha dönüyor (şekil). Noktanın döndüğü yönlü açının ölçüsü kaç derecedir?",
          "A marked point on a bicycle wheel turns about the centre {n} full turns and another {a}° in the positive direction (figure). What is the measure of the directed angle it turns through?",
          "Ein markierter Punkt eines Fahrradrads dreht sich um die Mitte {n} volle Umdrehungen und weitere {a}° in positiver Richtung (Abbildung). Wie groß ist der orientierte Drehwinkel?"),
        S(["Bir tam tur 360°'dir.", "{n} tam tur {=360*n}°.", "Toplam {=360*n} + {a} = {x}°."],
          ["One full turn is 360°.", "{n} full turns are {=360*n}°.", "Total {=360*n} + {a} = {x}°."],
          ["Eine volle Umdrehung sind 360°.", "{n} volle Umdrehungen sind {=360*n}°.", "Insgesamt {=360*n} + {a} = {x}°."])),
      K({ a: { min: 370, max: 1070 }, x: "360 - a % 360", d1: "a % 360", d2: "a - 360", d3: "x + 360", d4: "x + 180" }, ["a % 360 != 0", "a % 360 != 180"],
        T("−{a}° ölçülü yönlü açı ile bitim kolu aynı olan en küçük pozitif açı kaç derecedir (şekil)?",
          "What is the smallest positive angle with the same terminal side as the directed angle −{a}° (figure)?",
          "Welcher kleinste positive Winkel hat denselben Endschenkel wie der orientierte Winkel −{a}° (Abbildung)?"),
        S(["Bitim kolları aynı açılar 360° katı farkla bulunur.", "−{a} + {=360*(floor(a/360)+1)} = {x}.", "Bundan küçük pozitif açı yoktur; cevap {x}°."],
          ["Angles with the same terminal side differ by multiples of 360°.", "−{a} + {=360*(floor(a/360)+1)} = {x}.", "No smaller positive one exists; the answer is {x}°."],
          ["Winkel mit gleichem Endschenkel unterscheiden sich um Vielfache von 360°.", "−{a} + {=360*(floor(a/360)+1)} = {x}.", "Kein kleinerer positiver Winkel; Antwort {x}°."])),
    ],
  });

  // ---------- 2) Pusula ve dönme açıları ----------
  add({
    id: "mat-10-pusula-aci-kolay", topic: "mat-trigonometri", level: 1,
    ...K({ a: { min: 10, max: 170 }, x: "a + 180", d1: "180 - a", d2: "360 - a", d3: "a + 90", d4: "a" }, ["a != 90"],
      T("Pusulada yönler kuzeyden başlayarak saat yönünde ölçülür. Bir gemi {a}° yönünde ilerliyor (şekil). Geminin geri dönmek için izlemesi gereken tam ters yön kaç derecedir?",
        "On a compass, bearings are measured clockwise from north. A ship sails on a bearing of {a}° (figure). What is the exactly opposite bearing it must take to go back?",
        "Auf dem Kompass misst man Kurse im Uhrzeigersinn ab Norden. Ein Schiff fährt auf Kurs {a}° (Abbildung). Welcher genau entgegengesetzte Kurs führt zurück?"),
      S(["Ters yön, aynı doğrunun öbür ucudur: 180° fark vardır.", "{a} + 180 = {=a+180}.", "Bu değer 360° sayısından küçük olduğundan ters yön {x}°."],
        ["The opposite direction is the other end of the same line: it differs by 180°.", "{a} + 180 = {=a+180}.", "It is less than 360°, so the opposite bearing is {x}°."],
        ["Die Gegenrichtung ist das andere Ende derselben Linie: 180° Unterschied.", "{a} + 180 = {=a+180}.", "Das ist kleiner als 360°, also {x}°."])),
    // Kurgular: ters yön, iki rota arasındaki açı, dönen radar çizgisinin yönü, dönme dolapta kabinler arası açı, dişli çarkta dönme açısı
    scenarios: [
      {},
      K({ a: { min: 10, max: 150 }, w: { min: 20, max: 170 }, b: "a + w", x: "w", d1: "a + b", d2: "360 - w", d3: "b", d4: "180 - w" }, ["b < 360", "w != 90"],
        T("Bir limandan çıkan iki tekneden biri {a}°, öbürü {b}° pusula yönünde ilerliyor (şekil). İki teknenin rotaları arasındaki açı kaç derecedir?",
          "Two boats leave a harbour on bearings {a}° and {b}° (figure). What is the angle between their courses?",
          "Zwei Boote verlassen einen Hafen auf den Kursen {a}° und {b}° (Abbildung). Wie groß ist der Winkel zwischen ihren Kursen?"),
        S(["İki yön de kuzeyden saat yönünde ölçülmüştür.", "Aradaki açı {b} − {a}.", "= {x}°."],
          ["Both bearings are measured clockwise from north.", "The angle between them is {b} − {a}.", "= {x}°."],
          ["Beide Kurse sind im Uhrzeigersinn ab Norden gemessen.", "Der Winkel dazwischen ist {b} − {a}.", "= {x}°."])),
      K({ r: { min: 6, max: 30 }, t: { min: 15, max: 60 }, x: "(r * t) % 360", d1: "r * t", d2: "360 - (r * t) % 360", d3: "r + t", d4: "floor(r * t / 360)" }, ["r * t > 360", "(r * t) % 360 != 0", "(r * t) % 360 != 180"],
        T("Bir radar ekranındaki tarama çizgisi kuzeyden başlayıp saat yönünde saniyede {r}° dönüyor (şekil). {t} saniye sonra çizgi pusulada kaç derecelik yönü gösterir?",
          "The sweep line of a radar screen starts at north and turns clockwise {r}° per second (figure). After {t} seconds, which bearing does it point to?",
          "Die Abtastlinie eines Radarschirms beginnt bei Norden und dreht sich {r}° pro Sekunde im Uhrzeigersinn (Abbildung). Welchen Kurs zeigt sie nach {t} Sekunden?"),
        S(["{t} saniyede {r} · {t} = {=r*t}° döner.", "Tam turlar çıkarılır: {=r*t} − {=360*floor(r*t/360)}.", "Çizgi {x}° yönünü gösterir."],
          ["In {t} s it turns {r} · {t} = {=r*t}°.", "Remove full turns: {=r*t} − {=360*floor(r*t/360)}.", "It points to {x}°."],
          ["In {t} s dreht sie {r} · {t} = {=r*t}°.", "Volle Umdrehungen abziehen: {=r*t} − {=360*floor(r*t/360)}.", "Sie zeigt auf {x}°."])),
      K({ jo: { min: 1, max: 5 }, n: "pick(jo, 8, 10, 12, 18, 20)", k: { min: 2, max: 6 }, x: "360 * k / n", d1: "360 / n", d2: "k * n", d3: "180 * k / n", d4: "x + 360 / n" }, ["2 * k < n", "d3 != floor(d3) || d3 != d1"],
        T("Bir dönme dolabın çemberi üzerinde {n} kabin eşit aralıklarla yerleştirilmiştir (şekil). Aralarında {k} kabin aralığı bulunan iki kabin, dolabın merkezinden bakıldığında kaç derecelik açı oluşturur?",
          "{n} cabins are spaced evenly around a Ferris wheel (figure). Two cabins {k} gaps apart form what angle, seen from the centre?",
          "{n} Gondeln sind gleichmäßig an einem Riesenrad verteilt (Abbildung). Welchen Winkel bilden, von der Mitte aus gesehen, zwei Gondeln im Abstand von {k} Lücken?"),
        S(["Komşu iki kabin arasındaki açı 360 / {n} = {=360/n}°.", "{k} aralık için açı {k} · {=360/n}.", "= {x}°."],
          ["Neighbouring cabins are 360 / {n} = {=360/n}° apart.", "For {k} gaps: {k} · {=360/n}.", "= {x}°."],
          ["Benachbarte Gondeln liegen 360 / {n} = {=360/n}° auseinander.", "Für {k} Lücken: {k} · {=360/n}.", "= {x}°."])),
      K({ d: { min: 10, max: 20 }, m: { min: 2, max: 4 }, D: "d * m", a10: { min: 3, max: 18 }, a: "10 * a10", x: "a * m", d1: "a", d2: "a / m", d3: "a * m + 360", d4: "a + m" }, ["d2 != floor(d2) || d2 != d4"],
        T("Birbirine geçmiş iki dişli çarktan büyüğünün {D}, küçüğünün {d} dişi vardır. Büyük dişli {a}° döndüğünde küçük dişli kaç derece döner (şekil)?",
          "Two meshing gears have {D} and {d} teeth. When the large gear turns {a}°, how many degrees does the small gear turn (figure)?",
          "Zwei ineinandergreifende Zahnräder haben {D} und {d} Zähne. Wie viele Grad dreht sich das kleine, wenn sich das große um {a}° dreht (Abbildung)?"),
        S(["Temas noktasından geçen diş sayısı iki dişlide aynıdır.", "Büyük dişli {a}° dönünce {D} · {a} / 360 diş geçer; küçük dişlinin dönme açısı bunun {D} / {d} = {m} katıdır.", "{a} · {m} = {x}°."],
          ["The same number of teeth passes the contact point on both gears.", "The small gear turns {D} / {d} = {m} times the angle of the large one.", "{a} · {m} = {x}°."],
          ["An der Berührstelle laufen bei beiden Rädern gleich viele Zähne vorbei.", "Das kleine Rad dreht sich {D} / {d} = {m}-mal so weit wie das große.", "{a} · {m} = {x}°."])),
    ],
  });

  // ---------- 3) Karekök modelleri ----------
  add({
    id: "mat-10-karekok-model-kolay", topic: "mat-problemler", level: 1,
    ...K({ t: { min: 1, max: 8 }, h: "5 * t * t", x: "t", d1: "h / 5", d2: "2 * t", d3: "t + 1", d4: "h / 10" }, ["d1 != x", "d4 != x"],
      T("Hava direnci önemsenmediğinde {h} m yükseklikten bırakılan bir cismin yere düşme süresi t(h) = √(h / 5) saniyedir (şekil). Cisim kaç saniyede yere düşer?",
        "Ignoring air resistance, an object dropped from {h} m takes t(h) = √(h / 5) seconds to land (figure). How many seconds does it take?",
        "Ohne Luftwiderstand braucht ein aus {h} m fallen gelassener Körper t(h) = √(h / 5) Sekunden bis zum Boden (Abbildung). Wie viele Sekunden sind das?"),
      S(["h = {h} yazılır: t = √({h} / 5).", "{h} / 5 = {=h/5}.", "t = √{=h/5} = {x} s."],
        ["Put h = {h}: t = √({h} / 5).", "{h} / 5 = {=h/5}.", "t = √{=h/5} = {x} s."],
        ["h = {h} einsetzen: t = √({h} / 5).", "{h} / 5 = {=h/5}.", "t = √{=h/5} = {x} s."])),
    // Kurgular: serbest düşme süresi, kare odanın süpürgeliği, ötelenmiş karekök fonksiyonunda değer, derinlikten dalga hızı, fayans sayısından bir kenardaki fayans
    scenarios: [
      {},
      K({ s: { min: 3, max: 15 }, A: "s * s", x: "4 * s", d1: "s", d2: "2 * s", d3: "A / 2", d4: "4 * s + 4" }, ["d3 != x"],
        T("Kare biçimli bir odanın tabanının alanı {A} m²'dir (şekil). Odanın duvar dibine, kapı payı düşünülmeden kaç metre süpürgelik döşenir?",
          "A square room has a floor area of {A} m² (figure). Ignoring the door, how many metres of skirting board go along the walls?",
          "Ein quadratischer Raum hat {A} m² Bodenfläche (Abbildung). Wie viele Meter Sockelleiste braucht man ringsum, ohne die Tür zu beachten?"),
        S(["Kenar uzunluğu alanın kareköküdür: √{A} = {s} m.", "Süpürgelik odanın çevresi kadardır: 4 · {s}.", "= {x} m."],
          ["The side is the square root of the area: √{A} = {s} m.", "The skirting equals the perimeter: 4 · {s}.", "= {x} m."],
          ["Die Seite ist die Wurzel der Fläche: √{A} = {s} m.", "Die Leiste entspricht dem Umfang: 4 · {s}.", "= {x} m."])),
      K({ a: { min: -3, max: 6 }, b: { min: 0, max: 6 }, s: { min: 1, max: 5 }, xa: "a + s * s", x: "b + s", d1: "s * s + b", d2: "s", d3: "b + s + 1", d4: "abs(a) + s" }, ["d1 != x", "d4 != x"],
        T("Şekilde f(x) = √({if:a < 0|x + {=-a}|x − {a}}) + {b} fonksiyonunun grafiği verilmiştir; grafik ({a}, {b}) noktasından başlıyor. f({xa}) kaçtır?",
          "The figure shows the graph of f(x) = √({if:a < 0|x + {=-a}|x − {a}}) + {b}, starting at ({a}, {b}). What is f({xa})?",
          "Die Abbildung zeigt den Graphen von f(x) = √({if:a < 0|x + {=-a}|x − {a}}) + {b}, der in ({a}, {b}) beginnt. Wie groß ist f({xa})?"),
        S(["f({xa}) = √({xa} {if:a < 0|+ {=-a}|− {a}}) + {b}.", "{xa} {if:a < 0|+ {=-a}|− {a}} = {=s*s}, √{=s*s} = {s}.", "f({xa}) = {s} + {b} = {x}."],
          ["f({xa}) = √({xa} {if:a < 0|+ {=-a}|− {a}}) + {b}.", "{xa} {if:a < 0|+ {=-a}|− {a}} = {=s*s}, √{=s*s} = {s}.", "f({xa}) = {s} + {b} = {x}."],
          ["f({xa}) = √({xa} {if:a < 0|+ {=-a}|− {a}}) + {b}.", "{xa} {if:a < 0|+ {=-a}|− {a}} = {=s*s}, √{=s*s} = {s}.", "f({xa}) = {s} + {b} = {x}."])),
      K({ n: { min: 1, max: 6 }, d: "10 * n * n", x: "10 * n", d1: "10 * n * n", d2: "n", d3: "100 * n", d4: "x + 10" }, ["d1 != x", "d3 != d1"],
        T("Sığ sularda bir dalganın hızı v = √(10 · d) m/s formülüyle yaklaşık hesaplanır; d, suyun metre cinsinden derinliğidir (şekil). Derinliği {d} m olan bir koyda dalganın hızı kaç m/s'dir?",
          "In shallow water, wave speed is roughly v = √(10 · d) m/s, where d is the depth in metres (figure). What is the speed in a bay {d} m deep?",
          "In flachem Wasser ist die Wellengeschwindigkeit etwa v = √(10 · d) m/s, d die Tiefe in Metern (Abbildung). Wie schnell ist die Welle in einer {d} m tiefen Bucht?"),
        S(["d = {d} yazılır: v = √(10 · {d}).", "10 · {d} = {=100*n*n}.", "v = √{=100*n*n} = {x} m/s."],
          ["Put d = {d}: v = √(10 · {d}).", "10 · {d} = {=100*n*n}.", "v = √{=100*n*n} = {x} m/s."],
          ["d = {d} einsetzen: v = √(10 · {d}).", "10 · {d} = {=100*n*n}.", "v = √{=100*n*n} = {x} m/s."])),
      K({ n: { min: 4, max: 20 }, N: "n * n", x: "n", d1: "N / 2", d2: "4 * n", d3: "n + 1", d4: "N / 4" }, ["d1 != d2", "d4 != d3", "d4 != d2"],
        T("Kare biçimli bir salonun tabanı, kenarları birbirine eşit {N} kare fayansla boşluk kalmadan döşenmiştir (şekil). Salonun bir kenarı boyunca kaç fayans vardır?",
          "The square floor of a hall is covered exactly with {N} equal square tiles (figure). How many tiles lie along one side?",
          "Der quadratische Boden eines Saals ist lückenlos mit {N} gleichen quadratischen Fliesen belegt (Abbildung). Wie viele Fliesen liegen an einer Seite?"),
        S(["Bir kenarda n fayans varsa toplam n · n = n² fayans vardır.", "n² = {N}.", "n = √{N} = {x}."],
          ["With n tiles per side there are n · n = n² tiles.", "n² = {N}.", "n = √{N} = {x}."],
          ["Bei n Fliesen pro Seite gibt es n · n = n² Fliesen.", "n² = {N}.", "n = √{N} = {x}."])),
    ],
  });
})();
