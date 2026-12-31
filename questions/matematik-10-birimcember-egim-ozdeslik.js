// MATEMATİK · 10. sınıf (Maarif MAT.10.1 dik üçgende trigonometrik oranlar, birim çember ve yönlü açı, özdeşlikler):
// dönme dolap, saat ve pervane gibi dönen cisimlerde birim çemberden yükseklik; rampa, yol ve çatıda eğim ile
// tanjant; dik üçgen üzerinden sin² α + cos² α = 1 ve tan α = sin α / cos α özdeşlikleriyle değer bulma (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-birimcember-egim-ozdeslik.js noktaları koordinatla
// döndürerek, eğimi dik üçgenin kenarlarından ve özdeşlikleri açının kendisinden (atan) sayısal olarak hesaplar.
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
  const yay = (f, cx, cy, r, a0, a1) => { const p = []; for (let i = 0; i <= 24; i++) { const t = ((a0 + ((a1 - a0) * i) / 24) * Math.PI) / 180; p.push([cx + r * Math.cos(t), cy - r * Math.sin(t)]); } return f.polyline(p, "thin"); };
  // merkez (cx, cy), yarıçap r piksel, açı derece: noktanın ekran konumu
  const nk = (cx, cy, r, aci) => [cx + r * Math.cos((aci * Math.PI) / 180), cy - r * Math.sin((aci * Math.PI) / 180)];
  const donen = (f, aci, o) => {
    const s = f.svg(310, 230), cx = 150, cy = 100, r = 70, P = nk(cx, cy, r, aci);
    s.add(f.circle(cx, cy, r, "ln"), f.line(cx - r - 14, cy, cx + r + 14, cy, "dash"), f.line(cx, cy, P[0], P[1], "ln"), f.circle(P[0], P[1], 6, "liq2"), f.dot(cx, cy, 3));
    if (!o.aciyok) { const ya = nk(cx, cy, 30, aci / 2); s.add(yay(f, cx, cy, 20, 0, aci), f.text(ya[0] + 4, ya[1] + 4, aci + "°", { size: 11, halo: true })); } else s.add(f.text(cx, cy - r - 8, "12", { size: 11, cls: "mut" }));
    if (o.zemin) s.add(f.line(20, 205, 290, 205, "ln"), f.line(cx, cy, cx, 205, "dash"), f.text(cx + 6, 160, o.zemin, { size: 11, a: "start", halo: true }));
    if (o.r) { const m = nk(cx, cy, r / 2, aci); s.add(f.text(m[0] + 8, m[1] - 4, o.r, { size: 11, halo: true })); }
    if (o.not) s.add(f.text(155, 224, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const dikucgen = (f, a, b, o) => {
    const k = Math.min(200 / b, 140 / a), Bx = 50, By = 175, Cx = Bx + b * k, Ay = By - a * k, s = f.svg(310, 220);
    s.add(f.poly([[Bx, By], [Cx, By], [Cx, Ay]], "liq"), f.poly([[Bx, By], [Cx, By], [Cx, Ay]], "ln"), f.polyline([[Cx - 12, By], [Cx - 12, By - 12], [Cx, By - 12]], "thin"));
    const t = Math.atan2(a, b) * 180 / Math.PI; const tr2 = (t / 2) * Math.PI / 180; s.add(yay(f, Bx, By, 26, 0, t), f.text(Bx + 40 * Math.cos(tr2) + 4, By - 40 * Math.sin(tr2) + 5, "α", { size: 12, halo: true }));
    (o.etiket || []).forEach(([x, y, yz]) => s.add(f.text(x, y, yz, { size: 12, halo: true })));
    if (o.alt) s.add(f.text((Bx + Cx) / 2, By + 18, o.alt, { size: 12, halo: true }));
    if (o.sag) s.add(f.text(Cx + 8, (By + Ay) / 2, o.sag, { size: 12, a: "start", halo: true }));
    if (o.hip) s.add(f.text((Bx + Cx) / 2 - 14, (By + Ay) / 2 - 8, o.hip, { size: 12, a: "end", halo: true }));
    if (o.not) s.add(f.text(155, 214, o.not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-birim-cember-yukseklik": [
      (v, f) => donen(f, v.th, { zemin: v.H + " m", r: v.R + " m", not: L(f, "merkez yerden " + v.H + " m yukarıda", "centre " + v.H + " m above the ground", "Mitte " + v.H + " m über dem Boden") }),
      (v, f) => { const s = f.svg(310, 230), cx = 155, cy = 115, r = 80, aci = 180 - Math.atan2(v.b, v.a) * 180 / Math.PI, P = nk(cx, cy, r, aci); s.add(f.arrow(40, cy, 280, cy), f.arrow(cx, 210, cx, 20), f.circle(cx, cy, r, "ln"), f.line(cx, cy, P[0], P[1], "ln"), f.line(P[0], P[1], P[0], cy, "dash"), f.dot(P[0], P[1], 3.4), f.text(P[0] - 6, P[1] - 8, "P", { size: 12, a: "end" }), f.text(P[0], cy + 16, "−" + v.A, { size: 11, halo: true }), f.text(cx + 8, cy + 16, "O", { size: 11, a: "start" }), f.text(cx + r + 4, cy - 6, String(v.C), { size: 11, a: "start", halo: true }), f.text(272, cy + 16, "x", { cls: "mut" }), f.text(cx + 8, 28, "y", { cls: "mut", a: "start" })); return s; },
      (v, f) => { const aci = 90 - 6 * v.mm; return donen(f, ((aci % 360) + 360) % 360, { aciyok: true, zemin: v.H + " cm", r: v.L + " cm", not: L(f, "saat " + v.mm + " dakikayı gösteriyor", "the hand points at minute " + v.mm, "der Zeiger zeigt auf Minute " + v.mm) }); },
      (v, f) => { const s = f.svg(310, 230), cx = 155, cy = 115, r = 80, P = nk(cx, cy, r, v.th), A = [cx + r, cy]; s.add(f.arrow(40, cy, 280, cy), f.arrow(cx, 210, cx, 20), f.circle(cx, cy, r, "ln"), f.poly([[cx, cy], A, P], "liq"), f.poly([[cx, cy], A, P], "ln"), yay(f, cx, cy, 18, 0, v.th), f.text(P[0] + (P[0] < cx ? -8 : 8), P[1] + (P[1] < cy ? -6 : 14), "P", { size: 12 }), f.text(A[0] + 8, cy - 6, "A", { size: 12, a: "start" }), f.text(v.th > 180 ? cx + 30 : cx - 8, v.th > 180 ? cy + 11 : cy + 16, "O", { size: 11 }), f.text(v.th > 180 ? cx - 32 : cx + 26, v.th > 180 ? cy - 22 : cy - 10, v.th + "°", { size: 11, halo: true }), f.text(155, 224, "|OA| = |OP| = " + v.R, { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 230), cx = 155, cy = 95, r = 70; s.add(f.line(20, 210, 290, 210, "ln"), f.line(cx, cy, cx, 210, "ln")); [90, 210, 330].forEach((a, i) => { const P = nk(cx, cy, r, a); s.add(f.line(cx, cy, P[0], P[1], "ln"), f.circle(P[0], P[1], 5, i ? "liq" : "liq2")); }); s.add(f.circle(cx, cy, 7, "liq2"), yay(f, cx, cy, 18, 90, 210), f.text(cx - 26, cy - 16, "120°", { size: 11, halo: true }), f.text(cx + 8, 170, v.H + " cm", { size: 11, a: "start", halo: true }), f.text(cx + 8, cy - 40, v.L + " cm", { size: 11, a: "start", halo: true })); return s; },
    ],
    "mat-10-egim-tanjant": [
      (v, f) => dikucgen(f, v.h, v.D, { alt: v.D + " cm", sag: v.h + " cm", not: L(f, "rampa", "ramp", "Rampe") }),
      (v, f) => dikucgen(f, 3, 10, { alt: v.d + " m", sag: "?", not: L(f, "yol tabelası: %" + v.p + " eğim", "road sign: " + v.p + "% gradient", "Verkehrsschild: " + v.p + " % Steigung") }),
      (v, f) => { const s = f.svg(310, 200), w = 220, x0 = 45, y0 = 160, hh = Math.min(100, (w / 2) * (v.a / v.b)); s.add(f.rect(x0, y0, w, 30, "liq"), f.rect(x0, y0, w, 30, "thin"), f.poly([[x0, y0], [x0 + w, y0], [x0 + w / 2, y0 - hh]], "liq2"), f.poly([[x0, y0], [x0 + w, y0], [x0 + w / 2, y0 - hh]], "ln"), f.line(x0 + w / 2, y0, x0 + w / 2, y0 - hh, "dash"), yay(f, x0, y0, 24, 0, Math.atan2(v.a, v.b) * 180 / Math.PI), f.text(x0 + 40 * Math.cos(Math.atan2(v.a, v.b) / 2) + 4, y0 - 40 * Math.sin(Math.atan2(v.a, v.b) / 2) + 5, "α", { size: 12, halo: true }), f.text(x0 + w / 2 + 6, y0 - hh / 2, "?", { size: 12, a: "start" }), f.text(x0 + w / 2, y0 + 20, v.W + " m", { size: 12 }), f.text(155, 196, "tan α = " + v.a + "/" + v.b, { size: 11, cls: "mut" })); return s; },
      (v, f) => dikucgen(f, v.a, v.b, { hip: v.c * v.m + " m", sag: "?", not: L(f, "eğim oranı " + v.a + "/" + v.b, "gradient ratio " + v.a + "/" + v.b, "Steigungsverhältnis " + v.a + "/" + v.b) }),
      (v, f) => dikucgen(f, 1, 8, { alt: "?", sag: v.h + " cm", not: L(f, "en büyük eğim %" + v.p, "greatest gradient " + v.p + "%", "größte Steigung " + v.p + " %") }),
    ],
    "mat-10-ozdeslik-deger": [
      (v, f) => dikucgen(f, v.a, v.b, { alt: String(v.b), sag: String(v.a), not: "tan α = " + v.a + "/" + v.b }),
      (v, f) => dikucgen(f, v.a, v.b, { hip: String(v.c), sag: String(v.a), not: "sin α = " + v.a + "/" + v.c + ", tan α + cot α = ?" }),
      (v, f) => dikucgen(f, v.a, v.b, { hip: String(v.c), alt: String(v.b), not: "cos α = " + v.b + "/" + v.c }),
      (v, f) => dikucgen(f, v.a, v.b, { hip: v.c + " cm", not: "tan α = " + v.a + "/" + v.b }),
      (v, f) => dikucgen(f, v.a, v.b, { hip: "?", not: L(f, "tan α = " + v.a + "/" + v.b + ", çevre " + v.P + " cm", "tan α = " + v.a + "/" + v.b + ", perimeter " + v.P + " cm", "tan α = " + v.a + "/" + v.b + ", Umfang " + v.P + " cm") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  const UC = (j) => ({ a: `pick(${j}, 3, 5, 8, 7, 20, 9)`, b: `pick(${j}, 4, 12, 15, 24, 21, 40)`, c: `pick(${j}, 5, 13, 17, 25, 29, 41)` });

  // ---------- 1) Dönen cisimlerde birim çember ve yükseklik ----------
  add({
    id: "mat-10-birim-cember-yukseklik", topic: "mat-trigonometri", level: 2,
    ...K({ j: { min: 1, max: 4 }, i: { min: 4, max: 15 }, R: "2 * i", H: { min: 34, max: 60 }, th: "pick(j, 30, 150, 210, 330)", sg: "pick(j, 1, 1, -1, -1)", x: "H + sg * R / 2", d1: "H + R", d2: "H - sg * R / 2", d3: "round(H + sg * R * sqrt(3) / 2)", d4: "H" }, ["H > R + 4"],
      T("Bir dönme dolabın merkezi yerden {H} m yüksektedir ve yarıçapı {R} m'dir. Bir kabin, merkezden geçen yatay doğruyla saat yönünün tersine {th}° açı yapan konumdadır (şekil). Bu kabin yerden kaç m yüksektedir?",
        "The centre of a Ferris wheel is {H} m above the ground and its radius is {R} m. A cabin is at the position that makes a {th}° angle, measured anticlockwise, with the horizontal line through the centre (figure). How high above the ground is the cabin, in m?",
        "Der Mittelpunkt eines Riesenrads liegt {H} m über dem Boden, sein Radius ist {R} m. Eine Kabine steht an der Stelle, die mit der waagrechten Geraden durch den Mittelpunkt gegen den Uhrzeigersinn einen Winkel von {th}° bildet (Abbildung). Wie hoch über dem Boden ist die Kabine, in m?"),
      S(["Kabinin merkeze göre düşey konumu R · sin {th}° olur.", "sin {th}° = {if:sg > 0|1/2|−1/2}; bu yüzden {R} · sin {th}° = {=sg*R/2}.", "Yükseklik {H} {if:sg > 0|+|−} {=R/2} = {x} m."],
        ["The cabin's vertical position relative to the centre is R · sin {th}°.", "sin {th}° = {if:sg > 0|1/2|−1/2}, so {R} · sin {th}° = {=sg*R/2}.", "Height {H} {if:sg > 0|+|−} {=R/2} = {x} m."],
        ["Die senkrechte Lage der Kabine relativ zum Mittelpunkt ist R · sin {th}°.", "sin {th}° = {if:sg > 0|1/2|−1/2}, also {R} · sin {th}° = {=sg*R/2}.", "Höhe {H} {if:sg > 0|+|−} {=R/2} = {x} m."]), { unit: "m" }),
    // Kurgular: dönme dolapta kabin yüksekliği, çember üzerinde II. bölgedeki noktanın ordinatı, duvar saatinde yelkovan ucunun yüksekliği, çember üzerindeki noktayla kurulan üçgenin alanı, üç kanatlı pervanede alttaki kanat ucunun yüksekliği
    scenarios: [
      {},
      K({ j: { min: 1, max: 6 }, ...UC("j"), m: { min: 1, max: 3 }, A: "a * m", C: "c * m", x: "b * m", d1: "a * m", d2: "c * m", d3: "(c - a) * m", d4: "(a + b) * m" }, ["C <= 60"],
        T("Merkezi orijinde ve yarıçapı {C} birim olan çember üzerindeki P noktası II. bölgededir. P noktasının apsisi −{A} olarak veriliyor (şekil). P noktasının ordinatı kaçtır?",
          "Point P lies in the second quadrant on the circle centred at the origin with radius {C} units. The x-coordinate of P is −{A} (figure). What is the y-coordinate of P?",
          "Der Punkt P liegt im II. Quadranten auf dem Kreis um den Ursprung mit Radius {C} Einheiten. Die x-Koordinate von P ist −{A} (Abbildung). Wie groß ist die y-Koordinate von P?"),
        S(["OP ışını pozitif x ekseniyle θ açısı yaparsa P = ({C} cos θ, {C} sin θ) olur; cos θ = −{A}/{C}.", "sin² θ + cos² θ = 1 ⇒ sin² θ = 1 − {=A*A}/{=C*C}; II. bölgede sin θ > 0.", "Ordinat {C} · sin θ = √({=C*C} − {=A*A}) = {x}."],
          ["If ray OP makes angle θ with the positive x-axis, P = ({C} cos θ, {C} sin θ); cos θ = −{A}/{C}.", "sin² θ + cos² θ = 1 ⇒ sin² θ = 1 − {=A*A}/{=C*C}; in quadrant II sin θ > 0.", "y-coordinate {C} · sin θ = √({=C*C} − {=A*A}) = {x}."],
          ["Bildet der Strahl OP mit der positiven x-Achse den Winkel θ, ist P = ({C} cos θ, {C} sin θ); cos θ = −{A}/{C}.", "sin² θ + cos² θ = 1 ⇒ sin² θ = 1 − {=A*A}/{=C*C}; im II. Quadranten ist sin θ > 0.", "y-Koordinate {C} · sin θ = √({=C*C} − {=A*A}) = {x}."])),
      K({ j: { min: 1, max: 4 }, mm: "pick(j, 10, 20, 40, 50)", sg: "pick(j, 1, -1, -1, 1)", i: { min: 5, max: 20 }, L: "2 * i", H: { min: 120, max: 220 }, x: "H + sg * L / 2", d1: "H + L", d2: "H - sg * L / 2", d3: "H - L", d4: "round(H + sg * L * sqrt(3) / 2)" }, ["H % 10 == 0"],
        T("Bir duvar saatinin merkezi yerden {H} cm yüksektedir ve yelkovanı {L} cm uzunluğundadır. Yelkovan {mm} dakikayı gösterirken (şekil) yelkovanın ucu yerden kaç cm yüksektedir?",
          "The centre of a wall clock is {H} cm above the floor and its minute hand is {L} cm long. When the minute hand points at minute {mm} (figure), how high above the floor is its tip, in cm?",
          "Der Mittelpunkt einer Wanduhr liegt {H} cm über dem Boden, ihr Minutenzeiger ist {L} cm lang. Wenn der Minutenzeiger auf Minute {mm} zeigt (Abbildung), wie hoch über dem Boden ist seine Spitze, in cm?"),
        S(["Yelkovan her dakikada 6° döner; {mm} dakikada 12 yönünden {=6*mm}° dönmüştür.", "Ucun merkeze göre düşey konumu {L} · cos {=6*mm}° = {L} · ({if:sg > 0|1/2|−1/2}) = {=sg*L/2}.", "Yükseklik {H} {if:sg > 0|+|−} {=L/2} = {x} cm."],
          ["The minute hand turns 6° per minute; at minute {mm} it has turned {=6*mm}° from 12.", "The tip's vertical position relative to the centre is {L} · cos {=6*mm}° = {L} · ({if:sg > 0|1/2|−1/2}) = {=sg*L/2}.", "Height {H} {if:sg > 0|+|−} {=L/2} = {x} cm."],
          ["Der Minutenzeiger dreht sich um 6° pro Minute; bei Minute {mm} hat er sich von 12 aus um {=6*mm}° gedreht.", "Die senkrechte Lage der Spitze relativ zum Mittelpunkt ist {L} · cos {=6*mm}° = {L} · ({if:sg > 0|1/2|−1/2}) = {=sg*L/2}.", "Höhe {H} {if:sg > 0|+|−} {=L/2} = {x} cm."]), { unit: "cm" }),
      K({ j: { min: 1, max: 4 }, i: { min: 2, max: 10 }, R: "2 * i", th: "pick(j, 30, 150, 210, 330)", x: "R * R / 4", d1: "R * R / 2", d2: "round(R * R * sqrt(3) / 4)", d3: "R * R", d4: "R * R / 4 + R" }, [],
        T("Merkezi O olan {R} birim yarıçaplı çemberde A noktası pozitif x ekseni üzerindedir. P noktası, OP ışını OA ile saat yönünün tersine {th}° açı yapacak biçimde çember üzerindedir (şekil). OAP üçgeninin alanı kaç birimkaredir?",
          "On the circle with centre O and radius {R} units, point A lies on the positive x-axis. Point P is on the circle so that ray OP makes a {th}° angle anticlockwise with OA (figure). What is the area of triangle OAP, in square units?",
          "Auf dem Kreis mit Mittelpunkt O und Radius {R} Einheiten liegt A auf der positiven x-Achse. P liegt so auf dem Kreis, dass der Strahl OP mit OA gegen den Uhrzeigersinn einen Winkel von {th}° bildet (Abbildung). Wie groß ist der Flächeninhalt des Dreiecks OAP in Flächeneinheiten?"),
        S(["Taban [OA] = {R}; P noktasının x eksenine uzaklığı yüksekliktir: |{R} · sin {th}°|.", "|sin {th}°| = 1/2 olduğundan yükseklik {=R/2}.", "Alan (1/2) · {R} · {=R/2} = {x} birimkare."],
          ["Base [OA] = {R}; the distance of P from the x-axis is the height: |{R} · sin {th}°|.", "|sin {th}°| = 1/2, so the height is {=R/2}.", "Area (1/2) · {R} · {=R/2} = {x} square units."],
          ["Grundseite [OA] = {R}; der Abstand von P zur x-Achse ist die Höhe: |{R} · sin {th}°|.", "|sin {th}°| = 1/2, also ist die Höhe {=R/2}.", "Fläche (1/2) · {R} · {=R/2} = {x} Flächeneinheiten."])),
      K({ i: { min: 10, max: 30 }, L: "2 * i", H: { min: 90, max: 160 }, x: "H - L / 2", d1: "H - L", d2: "H + L / 2", d3: "H", d4: "H - round(L * sqrt(3) / 2)" }, ["H > L + 10"],
        T("Üç kanadı aralarında 120° açı olacak biçimde yerleştirilmiş bir pervanenin göbeği yerden {H} cm yüksektedir ve her kanat {L} cm uzunluğundadır. Kanatlardan biri dik olarak yukarıyı gösterirken (şekil) öteki kanatların uçları yerden kaç cm yüksektedir?",
          "A fan has three blades set 120° apart; its hub is {H} cm above the floor and each blade is {L} cm long. When one blade points straight up (figure), how high above the floor are the tips of the other blades, in cm?",
          "Ein Ventilator hat drei Flügel im Abstand von 120°; die Nabe ist {H} cm über dem Boden, jeder Flügel ist {L} cm lang. Wenn ein Flügel senkrecht nach oben zeigt (Abbildung), wie hoch über dem Boden sind die Spitzen der anderen Flügel, in cm?"),
        S(["Yukarıdaki kanat 90° konumundaysa ötekiler 210° ve 330° konumundadır.", "Düşey konumları {L} · sin 210° = {L} · sin 330° = −{=L/2}.", "Yükseklik {H} − {=L/2} = {x} cm."],
          ["If the upper blade is at 90°, the others are at 210° and 330°.", "Their vertical positions are {L} · sin 210° = {L} · sin 330° = −{=L/2}.", "Height {H} − {=L/2} = {x} cm."],
          ["Steht der obere Flügel bei 90°, stehen die anderen bei 210° und 330°.", "Ihre senkrechte Lage ist {L} · sin 210° = {L} · sin 330° = −{=L/2}.", "Höhe {H} − {=L/2} = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 2) Eğim ve tanjant ----------
  add({
    id: "mat-10-egim-tanjant", topic: "mat-trigonometri", level: 1,
    ...K({ d: { min: 4, max: 24 }, h: { min: 1, max: 30 }, D: "50 * d", x: "100 * h / D", d1: "x + 2", d2: "2 * x", d3: "h", d4: "x - 1" }, ["(100 * h) % D == 0", "x >= 3", "x <= 20", "d3 != x"],
      T("Bir rampa {D} cm'lik yatay uzaklıkta {h} cm yükseliyor (şekil). Rampanın yatayla yaptığı açı α ise eğim yüzdesi 100 · tan α kaçtır?",
        "A ramp rises {h} cm over a horizontal distance of {D} cm (figure). If α is the ramp's angle with the horizontal, what is its gradient in percent, 100 · tan α?",
        "Eine Rampe steigt auf {D} cm waagrechter Strecke um {h} cm (Abbildung). Ist α ihr Winkel zur Waagrechten, wie groß ist die Steigung in Prozent, 100 · tan α?"),
      S(["Dik üçgende tan α = karşı dik kenar / komşu dik kenar.", "tan α = {h}/{D}.", "100 · tan α = {x}; eğim %{x}."],
        ["In the right triangle tan α = opposite / adjacent.", "tan α = {h}/{D}.", "100 · tan α = {x}; the gradient is {x}%."],
        ["Im rechtwinkligen Dreieck gilt tan α = Gegenkathete / Ankathete.", "tan α = {h}/{D}.", "100 · tan α = {x}; die Steigung beträgt {x} %."])),
    // Kurgular: rampanın eğim yüzdesi, yol tabelasındaki eğimle yükselme, çatı mahyasının yüksekliği, eğik yol boyunca yürüyünce kazanılan yükseklik, en büyük eğime göre rampanın en kısa yatay uzunluğu
    scenarios: [
      {},
      K({ p: { min: 4, max: 12 }, i: { min: 2, max: 30 }, d: "50 * i", x: "p * d / 100", d1: "p * d / 10", d2: "x + p", d3: "2 * x", d4: "p" }, ["x % 1 == 0", "d4 != x"],
        T("Bir yol tabelası yolun %{p} eğimli olduğunu gösteriyor. Bu yolda yatayda {d} m ilerleyen bir bisikletli kaç m yükselir (şekil)?",
          "A road sign shows a {p}% gradient. How many metres does a cyclist climb while advancing {d} m horizontally on this road (figure)?",
          "Ein Verkehrsschild zeigt {p} % Steigung. Um wie viele Meter steigt eine Radfahrerin, die auf dieser Straße waagrecht {d} m vorankommt (Abbildung)?"),
        S(["%{p} eğim, tan α = {p}/100 demektir.", "Yükselme = yatay uzaklık · tan α = {d} · {p}/100.", "{x} m yükselir."],
          ["A {p}% gradient means tan α = {p}/100.", "Rise = horizontal distance · tan α = {d} · {p}/100.", "The cyclist climbs {x} m."],
          ["{p} % Steigung bedeutet tan α = {p}/100.", "Anstieg = waagrechte Strecke · tan α = {d} · {p}/100.", "Der Anstieg beträgt {x} m."]), { unit: "m" }),
      K({ j: { min: 1, max: 4 }, ...UC("j"), m: { min: 1, max: 3 }, W: "2 * b * m", x: "a * m", d1: "b * m", d2: "c * m", d3: "2 * a * m", d4: "(a + b) * m" }, ["a < b"],
        T("Genişliği {W} m olan bir binanın çatısı, iki eş eğik yüzden oluşuyor ve her yüz yatayla α açısı yapıyor; tan α = {a}/{b} (şekil). Çatının en yüksek noktası, çatının oturduğu düzlemden kaç m yüksektir?",
          "A building {W} m wide has a roof made of two equal sloping faces, each making angle α with the horizontal, where tan α = {a}/{b} (figure). How many metres above the roof's base is its highest point?",
          "Ein {W} m breites Gebäude hat ein Dach aus zwei gleichen schrägen Flächen, die jeweils mit der Waagrechten den Winkel α bilden, tan α = {a}/{b} (Abbildung). Wie viele Meter liegt der höchste Punkt des Dachs über seiner Grundfläche?"),
        S(["Mahyadan inen dikme genişliği ikiye böler: her yarı {=W/2} m.", "Yükseklik = {=W/2} · tan α = {=W/2} · {a}/{b}.", "{x} m."],
          ["The perpendicular from the ridge halves the width: each half is {=W/2} m.", "Height = {=W/2} · tan α = {=W/2} · {a}/{b}.", "{x} m."],
          ["Das Lot vom First halbiert die Breite: jede Hälfte ist {=W/2} m.", "Höhe = {=W/2} · tan α = {=W/2} · {a}/{b}.", "{x} m."]), { unit: "m" }),
      K({ j: { min: 1, max: 6 }, ...UC("j"), m: { min: 2, max: 20 }, x: "a * m", d1: "b * m", d2: "c * m", d3: "(c - b) * m", d4: "a * c * m / b" }, ["a < b", "c * m <= 500", "d4 % 1 != 0"],
        T("Bir patikanın eğim oranı, yani tan α değeri {a}/{b} olarak veriliyor. Patika boyunca (eğik olarak) {=c*m} m yürüyen bir yürüyüşçü kaç m yükselir (şekil)?",
          "A footpath has gradient ratio tan α = {a}/{b}. A hiker walks {=c*m} m along the path (on the slope). How many metres does the hiker climb (figure)?",
          "Ein Pfad hat das Steigungsverhältnis tan α = {a}/{b}. Eine Wanderin geht {=c*m} m entlang des Pfads (schräg). Um wie viele Meter steigt sie (Abbildung)?"),
        S(["tan α = {a}/{b} olan dik üçgenin hipotenüsü √({=a*a} + {=b*b}) = {c} birimdir; sin α = {a}/{c}.", "Yükselme = eğik yol · sin α = {=c*m} · {a}/{c}.", "{x} m."],
          ["A right triangle with tan α = {a}/{b} has hypotenuse √({=a*a} + {=b*b}) = {c}; sin α = {a}/{c}.", "Rise = path length · sin α = {=c*m} · {a}/{c}.", "{x} m."],
          ["Ein rechtwinkliges Dreieck mit tan α = {a}/{b} hat die Hypotenuse √({=a*a} + {=b*b}) = {c}; sin α = {a}/{c}.", "Anstieg = Weglänge · sin α = {=c*m} · {a}/{c}.", "{x} m."]), { unit: "m" }),
      K({ j: { min: 1, max: 5 }, p: "pick(j, 5, 6, 8, 10, 12)", h: { min: 6, max: 90 }, x: "100 * h / p", d1: "h * p", d2: "x / 2", d3: "x + h", d4: "10 * h" }, ["(100 * h) % p == 0", "d4 != x", "d1 != d4"],
        T("Bir tasarım kuralına göre bir rampanın eğimi en çok %{p} olabilir. {h} cm yüksekliğindeki bir kapı eşiğine çıkan rampanın yatay uzunluğu en az kaç cm olmalıdır (şekil)?",
          "A design rule says a ramp may have a gradient of at most {p}%. What is the least horizontal length, in cm, of a ramp up to a {h} cm high door step (figure)?",
          "Nach einer Planungsregel darf eine Rampe höchstens {p} % Steigung haben. Wie lang muss eine Rampe zu einer {h} cm hohen Türschwelle waagrecht mindestens sein, in cm (Abbildung)?"),
        S(["tan α = {h} / yatay uzunluk ≤ {p}/100.", "Yatay uzunluk ≥ {h} · 100/{p}.", "En az {x} cm."],
          ["tan α = {h} / horizontal length ≤ {p}/100.", "Horizontal length ≥ {h} · 100/{p}.", "At least {x} cm."],
          ["tan α = {h} / waagrechte Länge ≤ {p}/100.", "Waagrechte Länge ≥ {h} · 100/{p}.", "Mindestens {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 3) Dik üçgenle özdeşlik değeri ----------
  add({
    id: "mat-10-ozdeslik-deger", topic: "mat-trigonometri", level: 2,
    ...K({ j: { min: 1, max: 6 }, ...UC("j"), x: "a + b", d1: "c", d2: "c + a", d3: "b - a", d4: "a * b" }, [],
      T("α dar bir açı ve tan α = {a}/{b} olduğuna göre {c} · (sin α + cos α) ifadesinin değeri kaçtır (şekil)?",
        "α is an acute angle and tan α = {a}/{b}. What is the value of {c} · (sin α + cos α) (figure)?",
        "α ist ein spitzer Winkel und tan α = {a}/{b}. Welchen Wert hat {c} · (sin α + cos α) (Abbildung)?"),
      S(["Dik kenarları {a} (karşı) ve {b} (komşu) olan dik üçgen çizilir; hipotenüs √({=a*a} + {=b*b}) = {c}.", "sin α = {a}/{c}, cos α = {b}/{c}.", "{c} · ({a}/{c} + {b}/{c}) = {x}."],
        ["Draw a right triangle with legs {a} (opposite) and {b} (adjacent); hypotenuse √({=a*a} + {=b*b}) = {c}.", "sin α = {a}/{c}, cos α = {b}/{c}.", "{c} · ({a}/{c} + {b}/{c}) = {x}."],
        ["Man zeichnet ein rechtwinkliges Dreieck mit Katheten {a} (gegenüber) und {b} (anliegend); Hypotenuse √({=a*a} + {=b*b}) = {c}.", "sin α = {a}/{c}, cos α = {b}/{c}.", "{c} · ({a}/{c} + {b}/{c}) = {x}."])),
    // Kurgular: tanjanttan sinüs ve kosinüs toplamı, tan α + cot α özdeşliği, 1 − cos² α = sin² α özdeşliği, hipotenüs ve tanjanttan alan, tanjant ve çevreden hipotenüs
    scenarios: [
      {},
      K({ j: { min: 1, max: 6 }, ...UC("j"), x: "c * c", d1: "a * a", d2: "b * b", d3: "2 * a * b", d4: "(a + b) * (a + b)" }, [],
        T("α dar bir açı ve sin α = {a}/{c} olduğuna göre {=a*b} · (tan α + cot α) ifadesinin değeri kaçtır (şekil)?",
          "α is an acute angle and sin α = {a}/{c}. What is the value of {=a*b} · (tan α + cot α) (figure)?",
          "α ist ein spitzer Winkel und sin α = {a}/{c}. Welchen Wert hat {=a*b} · (tan α + cot α) (Abbildung)?"),
        S(["tan α + cot α = sin α / cos α + cos α / sin α = (sin² α + cos² α) / (sin α · cos α) = 1 / (sin α · cos α).", "Dik üçgende komşu dik kenar √({=c*c} − {=a*a}) = {b}; sin α · cos α = {=a*b}/{=c*c}.", "{=a*b} · {=c*c}/{=a*b} = {x}."],
          ["tan α + cot α = sin α / cos α + cos α / sin α = (sin² α + cos² α) / (sin α · cos α) = 1 / (sin α · cos α).", "In the right triangle the adjacent leg is √({=c*c} − {=a*a}) = {b}; sin α · cos α = {=a*b}/{=c*c}.", "{=a*b} · {=c*c}/{=a*b} = {x}."],
          ["tan α + cot α = sin α / cos α + cos α / sin α = (sin² α + cos² α) / (sin α · cos α) = 1 / (sin α · cos α).", "Im rechtwinkligen Dreieck ist die Ankathete √({=c*c} − {=a*a}) = {b}; sin α · cos α = {=a*b}/{=c*c}.", "{=a*b} · {=c*c}/{=a*b} = {x}."])),
      K({ j: { min: 1, max: 6 }, ...UC("j"), x: "a", d1: "b", d2: "c - b", d3: "a * a", d4: "c" }, [],
        T("α dar bir açı ve cos α = {b}/{c} olduğuna göre {c} · (1 − cos² α) / sin α ifadesinin değeri kaçtır (şekil)?",
          "α is an acute angle and cos α = {b}/{c}. What is the value of {c} · (1 − cos² α) / sin α (figure)?",
          "α ist ein spitzer Winkel und cos α = {b}/{c}. Welchen Wert hat {c} · (1 − cos² α) / sin α (Abbildung)?"),
        S(["1 − cos² α = sin² α olduğundan (1 − cos² α) / sin α = sin α.", "Dik üçgende karşı dik kenar √({=c*c} − {=b*b}) = {a}; sin α = {a}/{c}.", "{c} · {a}/{c} = {x}."],
          ["Since 1 − cos² α = sin² α, (1 − cos² α) / sin α = sin α.", "In the right triangle the opposite leg is √({=c*c} − {=b*b}) = {a}; sin α = {a}/{c}.", "{c} · {a}/{c} = {x}."],
          ["Da 1 − cos² α = sin² α, ist (1 − cos² α) / sin α = sin α.", "Im rechtwinkligen Dreieck ist die Gegenkathete √({=c*c} − {=b*b}) = {a}; sin α = {a}/{c}.", "{c} · {a}/{c} = {x}."])),
      K({ j: { min: 1, max: 6 }, ...UC("j"), x: "a * b / 2", d1: "a * b", d2: "a + b + c", d3: "c * c", d4: "a * b / 2 + c" }, [],
        T("Hipotenüsü {c} cm olan bir dik üçgende dar açılardan biri α'dır ve tan α = {a}/{b} olarak veriliyor (şekil). Bu üçgenin alanı kaç cm²'dir?",
          "In a right triangle with hypotenuse {c} cm, one acute angle is α and tan α = {a}/{b} (figure). What is the triangle's area, in cm²?",
          "In einem rechtwinkligen Dreieck mit Hypotenuse {c} cm ist ein spitzer Winkel α mit tan α = {a}/{b} (Abbildung). Wie groß ist der Flächeninhalt des Dreiecks, in cm²?"),
        S(["Dik kenarlar {c} · sin α ve {c} · cos α olur; alan (1/2) · {=c*c} · sin α · cos α.", "tan α = {a}/{b} ⇒ sin α = {a}/{c}, cos α = {b}/{c}; sin α · cos α = {=a*b}/{=c*c}.", "Alan (1/2) · {=a*b} = {x} cm²."],
          ["The legs are {c} · sin α and {c} · cos α; area (1/2) · {=c*c} · sin α · cos α.", "tan α = {a}/{b} ⇒ sin α = {a}/{c}, cos α = {b}/{c}; sin α · cos α = {=a*b}/{=c*c}.", "Area (1/2) · {=a*b} = {x} cm²."],
          ["Die Katheten sind {c} · sin α und {c} · cos α; Fläche (1/2) · {=c*c} · sin α · cos α.", "tan α = {a}/{b} ⇒ sin α = {a}/{c}, cos α = {b}/{c}; sin α · cos α = {=a*b}/{=c*c}.", "Fläche (1/2) · {=a*b} = {x} cm²."]), { unit: "cm²" }),
      K({ j: { min: 1, max: 6 }, ...UC("j"), m: { min: 1, max: 4 }, P: "(a + b + c) * m", x: "c * m", d1: "a * m", d2: "b * m", d3: "(a + b) * m", d4: "P / 2" }, ["d4 != d3"],
        T("Dik üçgen biçimindeki bir levhanın dar açılarından biri α'dır ve tan α = {a}/{b}. Levhanın çevresi {P} cm'dir (şekil). Levhanın en uzun kenarı kaç cm'dir?",
          "A metal plate shaped like a right triangle has an acute angle α with tan α = {a}/{b}. Its perimeter is {P} cm (figure). How long is its longest side, in cm?",
          "Eine Platte in Form eines rechtwinkligen Dreiecks hat einen spitzen Winkel α mit tan α = {a}/{b}. Ihr Umfang ist {P} cm (Abbildung). Wie lang ist ihre längste Seite, in cm?"),
        S(["tan α = {a}/{b} ise kenarlar {a}k, {b}k ve hipotenüs √({=a*a} + {=b*b}) · k = {c}k olur.", "Çevre ({a} + {b} + {c})k = {=a+b+c}k = {P} ⇒ k = {m}.", "Hipotenüs {c} · {m} = {x} cm."],
          ["If tan α = {a}/{b}, the sides are {a}k, {b}k and the hypotenuse √({=a*a} + {=b*b}) · k = {c}k.", "Perimeter ({a} + {b} + {c})k = {=a+b+c}k = {P} ⇒ k = {m}.", "Hypotenuse {c} · {m} = {x} cm."],
          ["Ist tan α = {a}/{b}, so sind die Seiten {a}k, {b}k und die Hypotenuse √({=a*a} + {=b*b}) · k = {c}k.", "Umfang ({a} + {b} + {c})k = {=a+b+c}k = {P} ⇒ k = {m}.", "Hypotenuse {c} · {m} = {x} cm."]), { unit: "cm" }),
    ],
  });
})();
