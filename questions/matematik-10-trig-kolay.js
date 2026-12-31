// MATEMATİK · 10. sınıf (Maarif MAT.10.1 dik üçgende trigonometrik oranlar, özel açılar ve birim çember), kolay
// düzey: verilen oran ve bir kenardan öteki kenarı bulma; 30°, 45°, 60°, 0° ve 90° için oran değerleriyle hesap;
// birim çember üzerindeki noktanın koordinatlarından sinüs, kosinüs ve tanjant (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-trig-kolay.js açıyı atan ile bulup Math.sin, Math.cos ve
// Math.tan ile hesaplar; özel açı değerlerini tablodan almaz.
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
    "mat-10-trig-kenar-kolay": [
      (v, f) => dikucgen(f, v.a, v.b, { hip: v.c * v.m + " cm", sag: "?", not: "sin α = " + v.a + "/" + v.c }),
      (v, f) => dikucgen(f, v.a, v.b, { hip: v.c * v.m + " cm", alt: "?", not: "cos α = " + v.b + "/" + v.c }),
      (v, f) => dikucgen(f, v.a, v.b, { alt: v.b * v.m + " m", sag: "?", not: L(f, "gölge ve direk, tan α = ", "shadow and pole, tan α = ", "Schatten und Mast, tan α = ") + v.a + "/" + v.b }),
      (v, f) => dikucgen(f, v.a, v.b, { hip: v.c * v.m + " dm", alt: "?", not: L(f, "duvara dayalı merdiven", "ladder against a wall", "Leiter an der Wand") }),
      (v, f) => dikucgen(f, v.a, v.b, { hip: "?", sag: v.a * v.m + " m", not: "sin α = " + v.a + "/" + v.c }),
    ],
    "mat-10-ozel-aci-deger": [
      (v, f) => kutu(f, [v.a + " · sin 30° + " + v.b + " · cos 60°"], {}),
      (v, f) => kutu(f, [v.a + " · tan 45° + " + v.b], {}),
      (v, f) => kutu(f, [v.k + " · (sin² " + v.t + "° + cos² " + v.t + "°)"], {}),
      (v, f) => kutu(f, [v.a + " · cos 0° + " + v.b + " · sin 90°"], {}),
      (v, f) => kutu(f, ["(" + v.a + " · sin 30°) / (" + v.b + " · cos 60°)"], {}),
    ],
    "mat-10-birim-cember-koordinat": [
      (v, f) => { const s = f.svg(310, 230), cx = 130, cy = 120, r = 90, t = Math.atan2(v.b, v.a), P = [cx + r * Math.cos(t), cy - r * Math.sin(t)]; s.add(f.arrow(20, cy, 260, cy), f.arrow(cx, 220, cx, 15), f.circle(cx, cy, r, "ln"), f.line(cx, cy, P[0], P[1], "ln"), f.line(P[0], P[1], P[0], cy, "dash"), f.dot(P[0], P[1], 3.4), f.text(P[0] + 8, P[1] - 6, "P(" + v.a + "/" + v.c + ", " + v.b + "/" + v.c + ")", { size: 11, a: "start", halo: true }), f.text(cx + 30 * Math.cos(t / 2), cy - 30 * Math.sin(t / 2) + 4, "θ", { size: 12, halo: true }), f.text(cx + r + 4, cy + 14, "1", { size: 10, a: "start" })); return s; },
      (v, f) => { const s = f.svg(310, 230), cx = 130, cy = 120, r = 90, t = Math.atan2(v.b, v.a), P = [cx + r * Math.cos(t), cy - r * Math.sin(t)]; s.add(f.arrow(20, cy, 260, cy), f.arrow(cx, 220, cx, 15), f.circle(cx, cy, r, "ln"), f.line(cx, cy, P[0], P[1], "ln"), f.line(P[0], P[1], P[0], cy, "dash"), f.dot(P[0], P[1], 3.4), f.text(P[0] + 8, P[1] - 6, "P(" + v.a + "/" + v.c + ", y)", { size: 11, a: "start", halo: true }), f.text(cx + 30 * Math.cos(t / 2), cy - 30 * Math.sin(t / 2) + 4, "θ", { size: 12, halo: true })); return s; },
      (v, f) => { const s = f.svg(310, 230), cx = 130, cy = 120, r = 90, P = [cx + r * Math.cos(Math.PI / 3), cy - r * Math.sin(Math.PI / 3)]; s.add(f.arrow(20, cy, 260, cy), f.arrow(cx, 220, cx, 15), f.circle(cx, cy, r, "ln"), f.line(cx, cy, P[0], P[1], "ln"), f.line(P[0], P[1], P[0], cy, "dash"), f.dot(P[0], P[1], 3.4), f.text(P[0] + 8, P[1] - 6, "P", { size: 12, a: "start" }), f.text(cx + 22, cy - 8, "60°", { size: 11 }), f.text(275, 40, "r = " + v.R, { size: 12, a: "end" })); return s; },
      (v, f) => { const s = f.svg(310, 230), cx = 130, cy = 120, r = 90, t = Math.atan2(v.b, v.a), P = [cx + r * Math.cos(t), cy - r * Math.sin(t)]; s.add(f.arrow(20, cy, 260, cy), f.arrow(cx, 220, cx, 15), f.circle(cx, cy, r, "ln"), f.line(cx, cy, P[0], P[1], "ln"), f.dot(P[0], P[1], 3.4), f.text(P[0] + 8, P[1] - 6, "P", { size: 12, a: "start" }), f.text(cx + 30 * Math.cos(t / 2), cy - 30 * Math.sin(t / 2) + 4, "θ", { size: 12, halo: true }), f.text(155, 224, "sin θ = " + v.b + "/" + v.c, { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 230), cx = 130, cy = 120, r = 90; s.add(f.arrow(20, cy, 260, cy), f.arrow(cx, 220, cx, 15), f.circle(cx, cy, r, "ln")); [[0, "A"], [90, "B"], [180, "C"], [270, "D"]].forEach(([a, ad]) => { const P = [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)]; s.add(f.dot(P[0], P[1], 3.6), f.text(P[0] + 8, P[1] - 8, ad, { size: 12, a: "start", halo: true })); }); s.add(f.text(275, 40, "r = " + v.R, { size: 12, a: "end" })); return s; },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  const UC = (j) => ({ a: `pick(${j}, 3, 5, 8, 7, 20, 9)`, b: `pick(${j}, 4, 12, 15, 24, 21, 40)`, c: `pick(${j}, 5, 13, 17, 25, 29, 41)` });

  // ---------- 1) Orandan kenar ----------
  add({
    id: "mat-10-trig-kenar-kolay", topic: "mat-trigonometri", level: 1,
    ...K({ j: { min: 1, max: 6 }, ...UC("j"), m: { min: 1, max: 4 }, x: "a * m", d1: "b * m", d2: "c * m", d3: "(c - a) * m", d4: "(a + b) * m" }, ["d3 != d1", "d3 != x"],
      T("Hipotenüsü {=c*m} cm olan bir dik üçgende dar açılardan biri α'dır ve sin α = {a}/{c} veriliyor (şekil). α açısının karşısındaki dik kenar kaç cm'dir?",
        "In a right triangle with hypotenuse {=c*m} cm, one acute angle is α and sin α = {a}/{c} (figure). How long is the leg opposite α, in cm?",
        "In einem rechtwinkligen Dreieck mit Hypotenuse {=c*m} cm ist ein spitzer Winkel α mit sin α = {a}/{c} (Abbildung). Wie lang ist die Gegenkathete von α, in cm?"),
      S(["sin α = karşı dik kenar / hipotenüs.", "Karşı dik kenar = {=c*m} · {a}/{c}.", "{x} cm."],
        ["sin α = opposite / hypotenuse.", "Opposite = {=c*m} · {a}/{c}.", "{x} cm."],
        ["sin α = Gegenkathete / Hypotenuse.", "Gegenkathete = {=c*m} · {a}/{c}.", "{x} cm."]), { unit: "cm" }),
    // Kurgular: sinüs ve hipotenüsten karşı kenar, kosinüs ve hipotenüsten komşu kenar, gölge ve tanjanttan direk boyu, merdivenin ayağının duvara uzaklığı, sinüs ve karşı kenardan hipotenüs
    scenarios: [
      {},
      K({ j: { min: 1, max: 6 }, ...UC("j"), m: { min: 1, max: 4 }, x: "b * m", d1: "a * m", d2: "c * m", d3: "(c - b) * m", d4: "(a + b) * m" }, ["d3 != d1"],
        T("Hipotenüsü {=c*m} cm olan bir dik üçgende dar açılardan biri α'dır ve cos α = {b}/{c} veriliyor (şekil). α açısına komşu dik kenar kaç cm'dir?",
          "In a right triangle with hypotenuse {=c*m} cm, one acute angle is α and cos α = {b}/{c} (figure). How long is the leg adjacent to α, in cm?",
          "In einem rechtwinkligen Dreieck mit Hypotenuse {=c*m} cm ist ein spitzer Winkel α mit cos α = {b}/{c} (Abbildung). Wie lang ist die Ankathete von α, in cm?"),
        S(["cos α = komşu dik kenar / hipotenüs.", "Komşu dik kenar = {=c*m} · {b}/{c}.", "{x} cm."],
          ["cos α = adjacent / hypotenuse.", "Adjacent = {=c*m} · {b}/{c}.", "{x} cm."],
          ["cos α = Ankathete / Hypotenuse.", "Ankathete = {=c*m} · {b}/{c}.", "{x} cm."]), { unit: "cm" }),
      K({ j: { min: 1, max: 6 }, ...UC("j"), m: { min: 1, max: 3 }, x: "a * m", d1: "c * m", d2: "b * m", d3: "(a + b) * m", d4: "a * m + 1" }, ["a < b"],
        T("Güneş ışınları yerle α açısı yapıyor ve tan α = {a}/{b}. Düz zemindeki bir bayrak direğinin gölgesi {=b*m} m'dir (şekil). Direğin boyu kaç metredir?",
          "Sunlight meets the ground at angle α with tan α = {a}/{b}. A flagpole on flat ground casts a shadow {=b*m} m long (figure). How tall is the pole, in metres?",
          "Sonnenstrahlen treffen den Boden unter dem Winkel α mit tan α = {a}/{b}. Ein Fahnenmast auf ebenem Boden wirft einen {=b*m} m langen Schatten (Abbildung). Wie hoch ist der Mast, in Metern?"),
        S(["Direk, gölge ve ışın bir dik üçgen oluşturur; tan α = direk / gölge.", "Direk = {=b*m} · {a}/{b}.", "{x} m."],
          ["Pole, shadow and ray form a right triangle; tan α = pole / shadow.", "Pole = {=b*m} · {a}/{b}.", "{x} m."],
          ["Mast, Schatten und Strahl bilden ein rechtwinkliges Dreieck; tan α = Mast / Schatten.", "Mast = {=b*m} · {a}/{b}.", "{x} m."]), { unit: "m" }),
      K({ j: { min: 1, max: 6 }, ...UC("j"), m: { min: 1, max: 3 }, x: "b * m", d1: "a * m", d2: "c * m", d3: "(c - b) * m", d4: "(b + 1) * m" }, ["d3 != d1", "d4 != d2"],
        T("{=c*m} dm uzunluğundaki bir merdiven duvara dayanmış ve yerle α açısı yapıyor; cos α = {b}/{c} (şekil). Merdivenin ayağı duvardan kaç dm uzaktadır?",
          "A ladder {=c*m} dm long leans against a wall and makes angle α with the ground; cos α = {b}/{c} (figure). How far is the foot of the ladder from the wall, in dm?",
          "Eine {=c*m} dm lange Leiter lehnt an einer Wand und bildet mit dem Boden den Winkel α; cos α = {b}/{c} (Abbildung). Wie weit ist der Fuß der Leiter von der Wand entfernt, in dm?"),
        S(["Merdiven hipotenüs, yerdeki uzaklık α açısına komşu dik kenardır.", "Uzaklık = {=c*m} · cos α = {=c*m} · {b}/{c}.", "{x} dm."],
          ["The ladder is the hypotenuse; the distance on the ground is the leg adjacent to α.", "Distance = {=c*m} · cos α = {=c*m} · {b}/{c}.", "{x} dm."],
          ["Die Leiter ist die Hypotenuse, der Abstand am Boden die Ankathete von α.", "Abstand = {=c*m} · cos α = {=c*m} · {b}/{c}.", "{x} dm."]), { unit: "dm" }),
      K({ j: { min: 1, max: 6 }, ...UC("j"), m: { min: 1, max: 3 }, x: "c * m", d1: "a * m", d2: "b * m", d3: "(a + b) * m", d4: "(c + a) * m" }, [],
        T("Bir dik üçgende α açısının karşısındaki dik kenar {=a*m} m'dir ve sin α = {a}/{c} veriliyor (şekil). Üçgenin hipotenüsü kaç metredir?",
          "In a right triangle the leg opposite angle α is {=a*m} m and sin α = {a}/{c} (figure). How long is the hypotenuse, in metres?",
          "In einem rechtwinkligen Dreieck ist die Gegenkathete von α {=a*m} m lang, und sin α = {a}/{c} (Abbildung). Wie lang ist die Hypotenuse, in Metern?"),
        S(["sin α = karşı dik kenar / hipotenüs ⇒ hipotenüs = karşı dik kenar / sin α.", "Hipotenüs = {=a*m} · {c}/{a}.", "{x} m."],
          ["sin α = opposite / hypotenuse ⇒ hypotenuse = opposite / sin α.", "Hypotenuse = {=a*m} · {c}/{a}.", "{x} m."],
          ["sin α = Gegenkathete / Hypotenuse ⇒ Hypotenuse = Gegenkathete / sin α.", "Hypotenuse = {=a*m} · {c}/{a}.", "{x} m."]), { unit: "m" }),
    ],
  });

  // ---------- 2) Özel açılarla değer ----------
  add({
    id: "mat-10-ozel-aci-deger", topic: "mat-trigonometri", level: 1, kesir: true,
    ...K({ a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, x: "(a + b) / 2", d1: "a + b", d2: "(a + b) / 4", d3: "a / 2 + b", d4: "(a + b) / 2 + 1" }, ["a != b"],
      T("Şekildeki ifadenin değeri kaçtır? ({a} · sin 30° + {b} · cos 60°)",
        "What is the value of the expression in the figure? ({a} · sin 30° + {b} · cos 60°)",
        "Welchen Wert hat der Ausdruck in der Abbildung? ({a} · sin 30° + {b} · cos 60°)"),
      S(["sin 30° = 1/2 ve cos 60° = 1/2.", "{a} · 1/2 + {b} · 1/2 = ({a} + {b}) / 2.", "{=(a+b)/2:k}."],
        ["sin 30° = 1/2 and cos 60° = 1/2.", "{a} · 1/2 + {b} · 1/2 = ({a} + {b}) / 2.", "{=(a+b)/2:k}."],
        ["sin 30° = 1/2 und cos 60° = 1/2.", "{a} · 1/2 + {b} · 1/2 = ({a} + {b}) / 2.", "{=(a+b)/2:k}."])),
    // Kurgular: sin 30° ile cos 60° toplamı, tan 45° ile hesap, sin² + cos² özdeşliği, cos 0° ile sin 90°, sin 30° ile cos 60° oranı
    scenarios: [
      {},
      K({ a: { min: 2, max: 12 }, b: { min: 1, max: 9 }, x: "a + b", d1: "a * b", d2: "b", d3: "a + b + 1", d4: "a / 2 + b" }, ["d1 != x", "d1 != d3"],
        T("{a} · tan 45° + {b} ifadesinin değeri kaçtır (şekil)?",
          "What is the value of {a} · tan 45° + {b} (figure)?",
          "Welchen Wert hat {a} · tan 45° + {b} (Abbildung)?"),
        S(["45° açılı dik üçgende dik kenarlar eşittir, bu yüzden tan 45° = 1.", "{a} · 1 + {b}.", "{x}."],
          ["In a right triangle with a 45° angle the legs are equal, so tan 45° = 1.", "{a} · 1 + {b}.", "{x}."],
          ["Im rechtwinkligen Dreieck mit 45° sind die Katheten gleich, also tan 45° = 1.", "{a} · 1 + {b}.", "{x}."])),
      K({ k: { min: 2, max: 15 }, t: { min: 11, max: 79 }, x: "k", d1: "2 * k", d2: "k / 2", d3: "k + 1", d4: "k * k" }, ["t != 30", "t != 45", "t != 60"],
        T("Bir öğrenci hesap makinesi kullanmadan {k} · (sin² {t}° + cos² {t}°) ifadesinin değerini bulmak istiyor (şekil). Bu ifadenin değeri kaçtır?",
          "A student wants to find the value of {k} · (sin² {t}° + cos² {t}°) without a calculator (figure). What is its value?",
          "Eine Schülerin möchte {k} · (sin² {t}° + cos² {t}°) ohne Taschenrechner ausrechnen (Abbildung). Welchen Wert hat der Ausdruck?"),
        S(["Her α açısı için sin² α + cos² α = 1.", "Ayraç içi 1 olur.", "{k} · 1 = {x}."],
          ["For every angle α, sin² α + cos² α = 1.", "The bracket equals 1.", "{k} · 1 = {x}."],
          ["Für jeden Winkel α gilt sin² α + cos² α = 1.", "Die Klammer ist 1.", "{k} · 1 = {x}."])),
      K({ a: { min: 2, max: 12 }, b: { min: 2, max: 12 }, x: "a + b", d1: "a", d2: "b", d3: "a * b", d4: "(a + b) / 2" }, ["a != b", "d3 != x"],
        T("Birim çemberde 0° ve 90° açılarına karşılık gelen noktalardan yararlanarak {a} · cos 0° + {b} · sin 90° ifadesinin değerini bulunuz (şekil).",
          "Using the points on the unit circle for 0° and 90°, find the value of {a} · cos 0° + {b} · sin 90° (figure).",
          "Bestimme mithilfe der Punkte des Einheitskreises zu 0° und 90° den Wert von {a} · cos 0° + {b} · sin 90° (Abbildung)."),
        S(["0° noktası (1, 0): cos 0° = 1.", "90° noktası (0, 1): sin 90° = 1.", "{a} · 1 + {b} · 1 = {x}."],
          ["The 0° point is (1, 0): cos 0° = 1.", "The 90° point is (0, 1): sin 90° = 1.", "{a} · 1 + {b} · 1 = {x}."],
          ["Der Punkt zu 0° ist (1, 0): cos 0° = 1.", "Der Punkt zu 90° ist (0, 1): sin 90° = 1.", "{a} · 1 + {b} · 1 = {x}."])),
      K({ a: { min: 1, max: 9 }, b: { min: 2, max: 9 }, x: "a / b", d1: "b / a", d2: "a / (2 * b)", d3: "2 * a / b", d4: "(a + 1) / b" }, ["a != b", "a % b != 0"],
        T("({a} · sin 30°) / ({b} · cos 60°) oranı kaçtır (şekil)?",
          "What is the ratio ({a} · sin 30°) / ({b} · cos 60°) (figure)?",
          "Wie groß ist das Verhältnis ({a} · sin 30°) / ({b} · cos 60°) (Abbildung)?"),
        S(["sin 30° = cos 60° = 1/2.", "({a} · 1/2) / ({b} · 1/2); 1/2 çarpanları sadeleşir.", "{=a/b:k}."],
          ["sin 30° = cos 60° = 1/2.", "({a} · 1/2) / ({b} · 1/2); the factors 1/2 cancel.", "{=a/b:k}."],
          ["sin 30° = cos 60° = 1/2.", "({a} · 1/2) / ({b} · 1/2); die Faktoren 1/2 kürzen sich.", "{=a/b:k}."])),
    ],
  });

  // ---------- 3) Birim çemberde koordinat ----------
  add({
    id: "mat-10-birim-cember-koordinat", topic: "mat-trigonometri", level: 1, kesir: true,
    ...K({ j: { min: 1, max: 6 }, ...UC("j"), x: "b / a", d1: "a / b", d2: "b / c", d3: "a / c", d4: "(a + b) / c" }, [],
      T("Birim çember üzerindeki P noktası şekilde gösterilmiştir; OP ışını pozitif x ekseniyle θ açısı yapıyor. tan θ kaçtır?",
        "Point P on the unit circle is shown in the figure; ray OP makes angle θ with the positive x-axis. What is tan θ?",
        "Der Punkt P auf dem Einheitskreis ist in der Abbildung dargestellt; der Strahl OP bildet mit der positiven x-Achse den Winkel θ. Wie groß ist tan θ?"),
      S(["Birim çemberde P = (cos θ, sin θ).", "cos θ = {a}/{c}, sin θ = {b}/{c}.", "tan θ = sin θ / cos θ = {b}/{a}."],
        ["On the unit circle P = (cos θ, sin θ).", "cos θ = {a}/{c}, sin θ = {b}/{c}.", "tan θ = sin θ / cos θ = {b}/{a}."],
        ["Auf dem Einheitskreis ist P = (cos θ, sin θ).", "cos θ = {a}/{c}, sin θ = {b}/{c}.", "tan θ = sin θ / cos θ = {b}/{a}."])),
    // Kurgular: noktanın koordinatlarından tanjant, apsisten ordinat, 60°'lik noktanın apsisi, sinüsten kosinüs, eksenler üzerindeki noktaların ordinat farkı
    scenarios: [
      {},
      K({ j: { min: 1, max: 6 }, ...UC("j"), x: "b / c", d1: "a / c", d2: "(c - a) / c", d3: "b / a", d4: "b / (a + c)" }, [],
        T("Birinci bölgedeki P noktası birim çember üzerindedir ve apsisi {a}/{c} olarak veriliyor (şekil). P noktasının ordinatı kaçtır?",
          "Point P in the first quadrant lies on the unit circle and its x-coordinate is {a}/{c} (figure). What is its y-coordinate?",
          "Der Punkt P im I. Quadranten liegt auf dem Einheitskreis, seine x-Koordinate ist {a}/{c} (Abbildung). Wie groß ist seine y-Koordinate?"),
        S(["Birim çemberde x² + y² = 1.", "y² = 1 − {=a*a}/{=c*c} = {=b*b}/{=c*c}; birinci bölgede y > 0.", "y = {b}/{c}."],
          ["On the unit circle x² + y² = 1.", "y² = 1 − {=a*a}/{=c*c} = {=b*b}/{=c*c}; in the first quadrant y > 0.", "y = {b}/{c}."],
          ["Auf dem Einheitskreis gilt x² + y² = 1.", "y² = 1 − {=a*a}/{=c*c} = {=b*b}/{=c*c}; im I. Quadranten ist y > 0.", "y = {b}/{c}."])),
      K({ k: { min: 1, max: 9 }, R: "2 * k", x: "k", d1: "R", d2: "k + 1", d3: "R + k", d4: "k * k + 1" }, ["d4 != d3", "d4 != d1", "d4 != d2"],
        T("Merkezi orijinde, yarıçapı {R} birim olan çember üzerindeki P noktası için OP ışını pozitif x ekseniyle 60° açı yapıyor (şekil). P noktasının apsisi kaçtır?",
          "For point P on the circle centred at the origin with radius {R} units, ray OP makes a 60° angle with the positive x-axis (figure). What is the x-coordinate of P?",
          "Für den Punkt P auf dem Kreis um den Ursprung mit Radius {R} bildet der Strahl OP mit der positiven x-Achse einen Winkel von 60° (Abbildung). Wie groß ist die x-Koordinate von P?"),
        S(["Yarıçapı r olan çemberde P = (r cos θ, r sin θ).", "cos 60° = 1/2.", "Apsis {R} · 1/2 = {x}."],
          ["On a circle of radius r, P = (r cos θ, r sin θ).", "cos 60° = 1/2.", "x-coordinate {R} · 1/2 = {x}."],
          ["Auf einem Kreis mit Radius r ist P = (r cos θ, r sin θ).", "cos 60° = 1/2.", "x-Koordinate {R} · 1/2 = {x}."])),
      K({ j: { min: 1, max: 6 }, ...UC("j"), x: "a / c", d1: "b / c", d2: "a / b", d3: "(c - b) / c", d4: "b / a" }, [],
        T("θ dar açı olmak üzere birim çember üzerindeki P noktası için sin θ = {b}/{c} veriliyor (şekil). cos θ kaçtır?",
          "θ is acute, and for point P on the unit circle sin θ = {b}/{c} (figure). What is cos θ?",
          "θ ist spitz, und für den Punkt P auf dem Einheitskreis gilt sin θ = {b}/{c} (Abbildung). Wie groß ist cos θ?"),
        S(["sin² θ + cos² θ = 1.", "cos² θ = 1 − {=b*b}/{=c*c} = {=a*a}/{=c*c}; θ dar olduğundan cos θ > 0.", "cos θ = {a}/{c}."],
          ["sin² θ + cos² θ = 1.", "cos² θ = 1 − {=b*b}/{=c*c} = {=a*a}/{=c*c}; θ is acute, so cos θ > 0.", "cos θ = {a}/{c}."],
          ["sin² θ + cos² θ = 1.", "cos² θ = 1 − {=b*b}/{=c*c} = {=a*a}/{=c*c}; θ ist spitz, also cos θ > 0.", "cos θ = {a}/{c}."])),
      K({ R: { min: 2, max: 12 }, x: "2 * R", d1: "R", d2: "R / 2", d3: "4 * R", d4: "2 * R + 1" }, [],
        T("Merkezi orijinde, yarıçapı {R} birim olan çember eksenleri A, B, C ve D noktalarında kesiyor; bu noktalar sırasıyla 0°, 90°, 180° ve 270°'lik açılara karşılık gelir (şekil). B noktasının ordinatı ile D noktasının ordinatı arasındaki fark kaçtır?",
          "The circle centred at the origin with radius {R} meets the axes at A, B, C and D, which belong to the angles 0°, 90°, 180° and 270° (figure). What is the difference between the y-coordinates of B and D?",
          "Der Kreis um den Ursprung mit Radius {R} schneidet die Achsen in A, B, C und D; sie gehören zu den Winkeln 0°, 90°, 180° und 270° (Abbildung). Wie groß ist der Unterschied der y-Koordinaten von B und D?"),
        S(["B = ({R} cos 90°, {R} sin 90°) = (0, {R}).", "D = ({R} cos 270°, {R} sin 270°) = (0, −{R}).", "Fark {R} − (−{R}) = {x}."],
          ["B = ({R} cos 90°, {R} sin 90°) = (0, {R}).", "D = ({R} cos 270°, {R} sin 270°) = (0, −{R}).", "Difference {R} − (−{R}) = {x}."],
          ["B = ({R} cos 90°, {R} sin 90°) = (0, {R}).", "D = ({R} cos 270°, {R} sin 270°) = (0, −{R}).", "Unterschied {R} − (−{R}) = {x}."])),
    ],
  });
})();
