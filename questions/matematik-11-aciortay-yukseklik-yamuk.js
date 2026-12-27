// MATEMATİK · 11. sınıf (Maarif MAT.11.2 dörtgenlerin açı, kenar ve alan özellikleri): dörtgende ve paralelkenarda
// açıortaylar, paralelkenarda yükseklikler ve alan, gerçek yaşamda yamuk alanı (şekilli). Kalıplar 11. sınıfta çıkar;
// Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-aciortay-yukseklik-yamuk.js dörtgenleri koordinatla kurup
// açıortayları birim vektörlerle çizerek, kesişim noktalarını ve uzunlukları ölçerek, alanları ayakkabı bağı
// formülüyle bulur.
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

  const RD = Math.PI / 180;
  const dortgen = (f, P, ad, o) => {
    const s = f.svg(310, 200);
    s.add(f.poly(P, "liq"), f.poly(P, "thin"));
    (o.cizgi || []).forEach(([a, b, cls]) => s.add(f.line(a[0], a[1], b[0], b[1], cls || "dash")));
    const G = [P.reduce((t, p) => t + p[0], 0) / P.length, P.reduce((t, p) => t + p[1], 0) / P.length];
    P.forEach((p, i) => { const d = [p[0] - G[0], p[1] - G[1]], n = Math.hypot(...d) || 1; s.add(f.text(p[0] + (d[0] / n) * 14, p[1] + (d[1] / n) * 14 + 4, ad[i], { size: 13, cls: "b" })); });
    (o.et || []).forEach(([x, y, t]) => s.add(f.text(x, y, t, { size: 12, halo: true })));
    (o.nokta || []).forEach(([x, y, t]) => s.add(f.dot(x, y, 3), f.text(x + 8, y - 6, t, { size: 12, cls: "b", a: "start" })));
    return s;
  };
  const SEKIL = {
    "mat-11-dortgen-aciortay": [
      (v, f) => { const A = [40, 160], B = [270, 160], D = [100, 50], C = [330 - 30, 50]; const E = [100 + 120, 50]; return dortgen(f, [A, B, C, D], ["A", "B", "C", "D"], { cizgi: [[A, E]], nokta: [[E[0], E[1], "E"]], et: [[64, 100, String(v.a)], [200, 26, "|DC| = " + v.c]] }); },
      (v, f) => { const A = [40, 165], B = [270, 170], C = [230, 40], D = [80, 60], P = [150, 120]; return dortgen(f, [A, B, C, D], ["A", "B", "C", "D"], { cizgi: [[A, P], [B, P]], nokta: [[P[0], P[1], "P"]], et: [[218, 62, v.c + "°"], [96, 78, v.d + "°"], [150, 104, "?"]] }); },
      (v, f) => { const A = [40, 170], B = [270, 170], C = [270, 22], D = [40, 22], P = [155, 55]; return dortgen(f, [A, B, C, D], ["A", "B", "C", "D"], { cizgi: [[A, P], [B, P]], nokta: [[P[0], P[1], "P"]], et: [[155, 186, "|AB| = " + 2 * v.k]] }); },
      (v, f) => { const A = [40, 160], B = [160, 160], C = [280, 50], D = [160, 50], P = [220, 105]; return dortgen(f, [A, B, C, D], ["A", "B", "C", "D"], { cizgi: [[A, P], [D, P]], nokta: [[P[0], P[1], ""]], et: [[100, 176, String(v.a)], [P[0] + 18, P[1] + 6, "P"]] }); },
      (v, f) => { const A = [40, 160], B = [270, 160], D = [100, 50], C = [300, 50], E = [220, 50]; return dortgen(f, [A, B, C, D], ["A", "B", "C", "D"], { cizgi: [[A, E]], nokta: [[E[0], E[1], "E"]], et: [[150, 176, String(v.c)], [252, 40, String(v.e)]] }); },
    ],
    "mat-11-paralelkenar-yukseklik": [
      (v, f) => dortgen(f, [[40, 160], [240, 160], [290, 50], [90, 50]], ["A", "B", "C", "D"], { cizgi: [[[90, 50], [90, 160]]], et: [[140, 176, String(v.a)], [100, 110, "h = " + v.h]] }),
      (v, f) => dortgen(f, [[40, 160], [240, 160], [290, 50], [90, 50]], ["A", "B", "C", "D"], { cizgi: [[[90, 50], [90, 160]], [[240, 160], [272, 90]]], et: [[140, 176, String(v.a)], [52, 100, String(v.b)], [100, 130, String(v.ha)], [278, 132, "?"]] }),
      (v, f) => dortgen(f, [[40, 160], [240, 160], [290, 50], [90, 50]], ["A", "B", "C", "D"], { et: [[140, 176, String(v.a)], [150, 110, L(f, "alan ", "area ", "Fläche ") + v.A]] }),
      (v, f) => dortgen(f, [[40, 160], [240, 160], [290, 50], [90, 50]], ["A", "B", "C", "D"], { cizgi: [[[40, 160], [290, 50]]], et: [[140, 176, String(v.a)], [150, 118, L(f, "alan ", "area ", "Fläche ") + v.A]] }),
      (v, f) => dortgen(f, [[40, 160], [240, 160], [290, 50], [90, 50]], ["A", "B", "C", "D"], { nokta: [[180, 105, "P"]], cizgi: [[[180, 105], [40, 160], "thin"], [[180, 105], [240, 160], "thin"]], et: [[140, 176, String(v.a)]] }),
    ],
    "mat-11-yamuk-model": [
      (v, f) => dortgen(f, [[40, 160], [280, 160], [220, 60], [100, 60]], ["", "", "", ""], { et: [[160, 176, String(v.a) + " m"], [160, 52, String(v.b) + " m"], [168, 114, "h = " + v.h + " m"]], cizgi: [[[160, 60], [160, 160]]] }),
      (v, f) => dortgen(f, [[40, 160], [280, 160], [220, 60], [100, 60]], ["A", "B", "C", "D"], { et: [[160, 176, String(v.a)], [160, 52, String(v.b)]], cizgi: [[[70, 110], [250, 110], "plot"]] }),
      (v, f) => dortgen(f, [[40, 160], [280, 160], [280, 60], [120, 60]], ["", "", "", ""], { et: [[160, 176, String(v.a) + " m"], [200, 52, String(v.b) + " m"], [292, 114, String(v.h) + " m"]] }),
      (v, f) => dortgen(f, [[40, 160], [280, 160], [220, 60], [100, 60]], ["A", "B", "C", "D"], { et: [[160, 176, String(v.a)], [160, 52, "?"], [160, 114, L(f, "alan ", "area ", "Fläche ") + v.A]] }),
      (v, f) => dortgen(f, [[40, 160], [280, 160], [220, 60], [100, 60]], ["", "", "", ""], { et: [[160, 176, String(v.a) + " m"], [160, 52, String(v.b) + " m"], [168, 114, v.h + " m"], [160, 140, "L = " + v.L + " m"]] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Dörtgende açıortaylar ----------
  add({
    id: "mat-11-dortgen-aciortay", topic: "mat-geometri", level: 2,
    ...K({ a: { min: 3, max: 15 }, c: { min: 6, max: 30 }, x: "c - a", d1: "a", d2: "c", d3: "c + a", d4: "x + 1" }, ["c > a + 1", "d1 != x", "d4 != d1"],
      T("Şekildeki ABCD paralelkenarında A köşesindeki açının açıortayı [DC] kenarını E noktasında kesiyor. |AD| = {a} cm ve |DC| = {c} cm olduğuna göre |EC| kaç cm'dir?",
        "In parallelogram ABCD the bisector of angle A meets DC at E. If |AD| = {a} cm and |DC| = {c} cm, how long is EC, in cm?",
        "Im Parallelogramm ABCD schneidet die Winkelhalbierende von A die Seite DC in E. Mit |AD| = {a} cm und |DC| = {c} cm, wie lang ist EC in cm?"),
      S(["AB ∥ DC olduğundan m(DEA) = m(EAB) (iç ters açılar); açıortay da m(EAB) = m(DAE) yapar.", "ADE üçgeni ikizkenardır: |DE| = |AD| = {a} cm.", "|EC| = {c} − {a} = {x} cm."],
        ["Since AB ∥ DC, angle DEA = angle EAB (alternate angles); the bisector makes EAB = DAE.", "Triangle ADE is isosceles: |DE| = |AD| = {a} cm.", "|EC| = {c} − {a} = {x} cm."],
        ["Wegen AB ∥ DC ist ∠DEA = ∠EAB (Wechselwinkel); die Halbierende macht ∠EAB = ∠DAE.", "Das Dreieck ADE ist gleichschenklig: |DE| = |AD| = {a} cm.", "|EC| = {c} − {a} = {x} cm."]), { unit: "cm" }),
    // Kurgular: paralelkenarda açıortayın ayırdığı parça, dörtgende iki açıortay arasındaki açı, dikdörtgende açıortayların kesiştiği nokta, açıortayların kenarda kesiştiği paralelkenarın çevresi, kenar parçasından çevre
    scenarios: [
      {},
      K({ c: { min: 60, max: 140 }, d: { min: 60, max: 140 }, x: "(c + d) / 2", d1: "c + d", d2: "180 - x", d3: "360 - c - d", d4: "x + 10" }, ["(c + d) % 2 == 0", "c + d < 300", "c + d > 140", "d2 != x", "d3 != x", "d3 != d2"],
        T("Şekildeki dışbükey ABCD dörtgeninde m(BCD) = {c}° ve m(ADC) = {d}°'dir. A ve B köşelerindeki açıların açıortayları P noktasında kesişiyor. m(APB) kaç derecedir?",
          "In convex quadrilateral ABCD, angle BCD = {c}° and angle ADC = {d}°. The bisectors of the angles at A and B meet at P. What is angle APB?",
          "Im konvexen Viereck ABCD ist ∠BCD = {c}° und ∠ADC = {d}°. Die Winkelhalbierenden bei A und B schneiden sich in P. Wie groß ist ∠APB?"),
        S(["Dörtgenin iç açıları toplamı 360°: m(A) + m(B) = 360° − {c}° − {d}° = {=360-c-d}°.", "ABP üçgeninde m(PAB) + m(PBA) = {=360-c-d}° / 2 = {=(360-c-d)/2}°.", "m(APB) = 180° − {=(360-c-d)/2}° = {x}°."],
          ["The interior angles add up to 360°: A + B = 360° − {c}° − {d}° = {=360-c-d}°.", "In triangle ABP, PAB + PBA = {=360-c-d}° / 2 = {=(360-c-d)/2}°.", "Angle APB = 180° − {=(360-c-d)/2}° = {x}°."],
          ["Die Innenwinkel ergeben 360°: A + B = 360° − {c}° − {d}° = {=360-c-d}°.", "Im Dreieck ABP ist PAB + PBA = {=360-c-d}° / 2 = {=(360-c-d)/2}°.", "∠APB = 180° − {=(360-c-d)/2}° = {x}°."]), { unit: "°" }),
      K({ k: { min: 2, max: 15 }, x: "k", d1: "2 * k", d2: "k + 1", d3: "k - 1", d4: "3 * k" }, [],
        T("Şekildeki ABCD dikdörtgeninde |AB| = {=2*k} cm'dir. A ve B köşelerindeki açıların açıortayları dikdörtgenin içinde P noktasında kesişiyor. P noktasının [AB] kenarına uzaklığı kaç cm'dir?",
          "In rectangle ABCD, |AB| = {=2*k} cm. The bisectors of the angles at A and B meet inside at P. How far is P from AB, in cm?",
          "Im Rechteck ABCD ist |AB| = {=2*k} cm. Die Winkelhalbierenden bei A und B schneiden sich innen in P. Wie weit ist P von AB entfernt, in cm?"),
        S(["Açıortaylar AB ile 45° yapar; ABP üçgeni ikizkenar dik üçgendir (P'deki açı 90°).", "P'den AB'ye inen dikme AB'yi ortalar ve bu dikmenin uzunluğu |AB|'nin yarısıdır.", "{=2*k} / 2 = {x} cm."],
          ["The bisectors make 45° with AB; triangle ABP is a right isosceles triangle (90° at P).", "The perpendicular from P to AB bisects AB and its length is half of |AB|.", "{=2*k} / 2 = {x} cm."],
          ["Die Halbierenden bilden mit AB je 45°; ABP ist ein gleichschenklig-rechtwinkliges Dreieck (90° bei P).", "Das Lot von P auf AB halbiert AB und ist halb so lang wie |AB|.", "{=2*k} / 2 = {x} cm."]), { unit: "cm" }),
      K({ a: { min: 2, max: 15 }, x: "6 * a", d1: "4 * a", d2: "3 * a", d3: "8 * a", d4: "x + 2" }, [],
        T("Şekildeki ABCD paralelkenarında A ve D köşelerindeki açıların açıortayları [BC] kenarı üzerindeki P noktasında kesişiyor. |AB| = {a} cm olduğuna göre paralelkenarın çevresi kaç cm'dir?",
          "In parallelogram ABCD the bisectors of the angles at A and D meet at a point P on BC. If |AB| = {a} cm, what is the perimeter in cm?",
          "Im Parallelogramm ABCD schneiden sich die Winkelhalbierenden bei A und D in einem Punkt P auf BC. Mit |AB| = {a} cm, wie groß ist der Umfang in cm?"),
        S(["A'daki açıortay ile ABP üçgeni ikizkenar olur: |BP| = |AB| = {a}; aynı biçimde |PC| = |DC| = {a}.", "|BC| = |BP| + |PC| = {=2*a} cm.", "Çevre 2 · ({a} + {=2*a}) = {x} cm."],
          ["The bisector at A makes triangle ABP isosceles: |BP| = |AB| = {a}; likewise |PC| = |DC| = {a}.", "|BC| = |BP| + |PC| = {=2*a} cm.", "Perimeter 2 · ({a} + {=2*a}) = {x} cm."],
          ["Die Halbierende bei A macht ABP gleichschenklig: |BP| = |AB| = {a}; ebenso |PC| = |DC| = {a}.", "|BC| = |BP| + |PC| = {=2*a} cm.", "Umfang 2 · ({a} + {=2*a}) = {x} cm."]), { unit: "cm" }),
      K({ c: { min: 8, max: 30 }, e: { min: 2, max: 10 }, x: "2 * (2 * c - e)", d1: "2 * (c + e)", d2: "2 * c", d3: "4 * c", d4: "x + e" }, ["e < c - 2", "d1 != x", "d3 != x"],
        T("Şekildeki ABCD paralelkenarında |DC| = {c} cm'dir. A köşesindeki açının açıortayı [DC] kenarını E noktasında kesiyor ve |EC| = {e} cm oluyor. Paralelkenarın çevresi kaç cm'dir?",
          "In parallelogram ABCD, |DC| = {c} cm. The bisector of angle A meets DC at E with |EC| = {e} cm. What is the perimeter in cm?",
          "Im Parallelogramm ABCD ist |DC| = {c} cm. Die Winkelhalbierende von A schneidet DC in E mit |EC| = {e} cm. Wie groß ist der Umfang in cm?"),
        S(["ADE üçgeni ikizkenar: |AD| = |DE| = {c} − {e} = {=c-e} cm.", "Kenarlar {c} cm ve {=c-e} cm.", "Çevre 2 · ({c} + {=c-e}) = {x} cm."],
          ["Triangle ADE is isosceles: |AD| = |DE| = {c} − {e} = {=c-e} cm.", "The sides are {c} cm and {=c-e} cm.", "Perimeter 2 · ({c} + {=c-e}) = {x} cm."],
          ["Das Dreieck ADE ist gleichschenklig: |AD| = |DE| = {c} − {e} = {=c-e} cm.", "Die Seiten sind {c} cm und {=c-e} cm.", "Umfang 2 · ({c} + {=c-e}) = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 2) Paralelkenarda yükseklik ve alan ----------
  add({
    id: "mat-11-paralelkenar-yukseklik", topic: "mat-geometri", level: 2,
    ...K({ a: { min: 4, max: 20 }, h: { min: 3, max: 15 }, x: "a * h", d1: "a * h / 2", d2: "2 * (a + h)", d3: "a + h", d4: "x + a" }, ["(a * h) % 2 == 0", "a != h"],
      T("Bir bahçe kapısındaki paralelkenar biçimli bir camın [AB] tabanı {a} dm, bu tabana ait yüksekliği {h} dm'dir (şekil). Camın alanı kaç dm²'dir?",
        "A parallelogram-shaped glass pane in a garden gate has base AB = {a} dm and height {h} dm to that base (figure). What is its area in dm²?",
        "Eine parallelogrammförmige Glasscheibe in einem Gartentor hat die Grundseite AB = {a} dm und die zugehörige Höhe {h} dm (Abbildung). Wie groß ist ihre Fläche in dm²?"),
      S(["Paralelkenarın alanı = taban · o tabana ait yükseklik.", "{a} · {h}.", "{x} dm²."],
        ["Parallelogram area = base · height to that base.", "{a} · {h}.", "{x} dm²."],
        ["Fläche eines Parallelogramms = Grundseite · zugehörige Höhe.", "{a} · {h}.", "{x} dm²."]), { unit: "dm²" }),
    // Kurgular: taban ve yükseklikten alan, iki yükseklik ilişkisi, alandan yükseklik, köşegenin ayırdığı üçgenin alanı, içteki noktanın oluşturduğu iki üçgenin alan toplamı
    scenarios: [
      {},
      K({ a: { min: 6, max: 20 }, b: { min: 4, max: 15 }, ha: { min: 2, max: 12 }, x: "a * ha / b", d1: "b * ha / a", d2: "a * ha", d3: "x + 1", d4: "ha" }, ["(a * ha) % b == 0", "ha < b", "a != b", "d1 % 1 == 0", "d1 != x", "d4 != x"],
        T("Paralelkenar biçimli bir masa örtüsünün uzun kenarı {a} cm, kısa kenarı {b} cm'dir. Uzun kenarlar arasındaki uzaklık {ha} cm olduğuna göre kısa kenarlar arasındaki uzaklık kaç cm'dir (şekil)?",
          "A parallelogram tablecloth has long sides {a} cm and short sides {b} cm. The long sides are {ha} cm apart. How far apart are the short sides, in cm (figure)?",
          "Eine parallelogrammförmige Tischdecke hat lange Seiten von {a} cm und kurze von {b} cm. Die langen Seiten sind {ha} cm voneinander entfernt. Wie weit sind die kurzen Seiten voneinander entfernt, in cm (Abbildung)?"),
        S(["Alan iki biçimde yazılabilir: |AB| · h₁ = |BC| · h₂.", "{a} · {ha} = {b} · h₂ (|BC| = |AD| = {b}).", "h₂ = {=a*ha} / {b} = {x} cm."],
          ["The area can be written two ways: |AB| · h₁ = |BC| · h₂.", "{a} · {ha} = {b} · h₂ (|BC| = |AD| = {b}).", "h₂ = {=a*ha} / {b} = {x} cm."],
          ["Die Fläche lässt sich zweifach schreiben: |AB| · h₁ = |BC| · h₂.", "{a} · {ha} = {b} · h₂ (|BC| = |AD| = {b}).", "h₂ = {=a*ha} / {b} = {x} cm."]), { unit: "cm" }),
      K({ a: { min: 4, max: 25 }, x: { min: 3, max: 20 }, A: "a * x", d1: "A / 2", d2: "2 * x", d3: "x + 1", d4: "a" }, ["d1 % 1 == 0", "d1 != x", "d4 != x"],
        T("Alanı {A} m² olan paralelkenar biçimli bir otoparkın bir kenarı {a} m'dir (şekil). Bu kenara ait yükseklik kaç m'dir?",
          "A parallelogram-shaped car park has area {A} m² and one side {a} m (figure). How long is the height to that side, in m?",
          "Ein parallelogrammförmiger Parkplatz hat {A} m² Fläche und eine Seite von {a} m (Abbildung). Wie lang ist die Höhe auf diese Seite in m?"),
        S(["Alan = taban · yükseklik.", "{A} = {a} · h.", "h = {x} m."],
          ["Area = base · height.", "{A} = {a} · h.", "h = {x} m."],
          ["Fläche = Grundseite · Höhe.", "{A} = {a} · h.", "h = {x} m."]), { unit: "m" }),
      K({ a: { min: 4, max: 25 }, h: { min: 2, max: 20 }, A: "a * h", x: "A / 2", d1: "A", d2: "A / 4", d3: "x + a", d4: "a + h" }, ["A % 4 == 0", "d4 != x"],
        T("Şekildeki ABCD paralelkenarının alanı {A} cm²'dir ve [AC] köşegeni çizilmiştir. ABC üçgeninin alanı kaç cm²'dir?",
          "Parallelogram ABCD has area {A} cm² and diagonal AC is drawn. What is the area of triangle ABC in cm²?",
          "Das Parallelogramm ABCD hat {A} cm² Fläche; die Diagonale AC ist eingezeichnet. Wie groß ist die Fläche des Dreiecks ABC in cm²?"),
        S(["Köşegen paralelkenarı iki eş üçgene ayırır (KKK).", "Her üçgenin alanı paralelkenarın yarısıdır.", "{A} / 2 = {x} cm²."],
          ["A diagonal splits a parallelogram into two congruent triangles (SSS).", "Each triangle has half the area.", "{A} / 2 = {x} cm²."],
          ["Eine Diagonale teilt ein Parallelogramm in zwei kongruente Dreiecke (SSS).", "Jedes hat die halbe Fläche.", "{A} / 2 = {x} cm²."]), { unit: "cm²" }),
      K({ a: { min: 4, max: 20 }, h: { min: 2, max: 16 }, x: "a * h / 2", d1: "a * h", d2: "a * h / 4", d3: "x + h", d4: "a + h" }, ["(a * h) % 4 == 0", "d4 != x"],
        T("Şekildeki ABCD paralelkenarında |AB| = {a} cm ve [AB] kenarına ait yükseklik {h} cm'dir. Paralelkenarın içindeki bir P noktası için PAB ve PCD üçgenlerinin alanları toplamı kaç cm²'dir?",
          "In parallelogram ABCD, |AB| = {a} cm and the height to AB is {h} cm. For a point P inside, what is the sum of the areas of triangles PAB and PCD, in cm²?",
          "Im Parallelogramm ABCD ist |AB| = {a} cm und die Höhe auf AB {h} cm. Für einen Punkt P im Inneren: Wie groß ist die Summe der Flächen der Dreiecke PAB und PCD in cm²?"),
        S(["P'nin AB'ye ve DC'ye uzaklıklarının toplamı yükseklik kadardır: h₁ + h₂ = {h}.", "Alanlar toplamı {a} · h₁ / 2 + {a} · h₂ / 2 = {a} · {h} / 2.", "{x} cm²; P nerede olursa olsun değişmez."],
          ["The distances from P to AB and to DC add up to the height: h₁ + h₂ = {h}.", "Sum of areas {a} · h₁ / 2 + {a} · h₂ / 2 = {a} · {h} / 2.", "{x} cm², wherever P is."],
          ["Die Abstände von P zu AB und zu DC ergeben zusammen die Höhe: h₁ + h₂ = {h}.", "Flächensumme {a} · h₁ / 2 + {a} · h₂ / 2 = {a} · {h} / 2.", "{x} cm², egal wo P liegt."]), { unit: "cm²" }),
    ],
  });

  // ---------- 3) Gerçek yaşamda yamuk ----------
  add({
    id: "mat-11-yamuk-model", topic: "mat-geometri", level: 2,
    ...K({ a: { min: 10, max: 40 }, b: { min: 4, max: 20 }, h: { min: 2, max: 12 }, x: "(a + b) * h / 2", d1: "(a + b) * h", d2: "a * h", d3: "(a - b) * h / 2", d4: "x + h" }, ["a > b + 2", "((a + b) * h) % 2 == 0", "((a - b) * h) % 2 == 0"],
      T("Bir sulama kanalının kesiti ikizkenar yamuk biçimindedir: tabanda {b} m, üst açıklıkta {a} m genişliğinde ve {h} m derinliktedir (şekilde ters çevrilmiş görünüm). Kesitin alanı kaç m²'dir?",
        "An irrigation channel has an isosceles-trapezoid cross-section: {b} m wide at the bottom, {a} m at the top, {h} m deep (shown upside down in the figure). What is the cross-section area in m²?",
        "Ein Bewässerungskanal hat einen gleichschenklig-trapezförmigen Querschnitt: unten {b} m, oben {a} m breit, {h} m tief (in der Abbildung umgedreht). Wie groß ist die Querschnittsfläche in m²?"),
      S(["Yamuğun alanı = (taban toplamı) · yükseklik / 2.", "({a} + {b}) · {h} / 2.", "{x} m²."],
        ["Trapezoid area = (sum of the parallel sides) · height / 2.", "({a} + {b}) · {h} / 2.", "{x} m²."],
        ["Trapezfläche = (Summe der parallelen Seiten) · Höhe / 2.", "({a} + {b}) · {h} / 2.", "{x} m²."]), { unit: "m²" }),
    // Kurgular: kanal kesitinin alanı, orta taban, dik yamuk biçimli rampa, alandan kısa taban, kanaldaki su hacmi
    scenarios: [
      {},
      K({ a: { min: 10, max: 40 }, b: { min: 4, max: 30 }, x: "(a + b) / 2", d1: "a + b", d2: "(a - b) / 2", d3: "x + 1", d4: "a - b" }, ["a > b + 2", "(a + b) % 2 == 0", "d4 != x"],
        T("Şekildeki ABCD yamuğunda tabanlar |AB| = {a} cm ve |DC| = {b} cm'dir. Yan kenarların orta noktalarını birleştiren orta taban kaç cm'dir?",
          "In trapezoid ABCD the bases are |AB| = {a} cm and |DC| = {b} cm. How long is the midsegment joining the midpoints of the legs, in cm?",
          "Im Trapez ABCD sind die Grundseiten |AB| = {a} cm und |DC| = {b} cm. Wie lang ist die Mittellinie zwischen den Schenkelmitten in cm?"),
        S(["Orta taban, tabanlara paraleldir ve uzunluğu tabanların ortalamasıdır.", "({a} + {b}) / 2.", "{x} cm."],
          ["The midsegment is parallel to the bases and its length is their average.", "({a} + {b}) / 2.", "{x} cm."],
          ["Die Mittellinie ist parallel zu den Grundseiten und so lang wie deren Mittelwert.", "({a} + {b}) / 2.", "{x} cm."]), { unit: "cm" }),
      K({ a: { min: 6, max: 30 }, b: { min: 2, max: 20 }, h: { min: 2, max: 10 }, x: "(a + b) * h / 2", d1: "a * h", d2: "(a + b) * h", d3: "b * h", d4: "x - h" }, ["a > b", "((a + b) * h) % 2 == 0", "d4 > 0"],
        T("Bir okul bahçesindeki rampanın yan yüzü dik yamuk biçimindedir: alt kenarı {a} m, üst kenarı {b} m, dik kenarı {h} m'dir (şekil). Bu yan yüze boya yapılacaktır. Boyanacak alan kaç m²'dir?",
          "The side face of a ramp in a schoolyard is a right trapezoid: bottom edge {a} m, top edge {b} m, vertical edge {h} m (figure). It will be painted. What area is painted, in m²?",
          "Die Seitenfläche einer Rampe im Schulhof ist ein rechtwinkliges Trapez: unten {a} m, oben {b} m, senkrechte Kante {h} m (Abbildung). Sie wird gestrichen. Wie viel m² werden gestrichen?"),
        S(["Dik yamukta dik kenar yüksekliktir: {h} m.", "Alan ({a} + {b}) · {h} / 2.", "{x} m²."],
          ["In a right trapezoid the vertical edge is the height: {h} m.", "Area ({a} + {b}) · {h} / 2.", "{x} m²."],
          ["Im rechtwinkligen Trapez ist die senkrechte Kante die Höhe: {h} m.", "Fläche ({a} + {b}) · {h} / 2.", "{x} m²."]), { unit: "m²" }),
      K({ a: { min: 10, max: 30 }, x: { min: 2, max: 20 }, h: { min: 2, max: 10 }, A: "(a + x) * h / 2", d1: "2 * A / h", d2: "a - x", d3: "x + 2", d4: "A / h" }, ["a > x + 2", "((a + x) * h) % 2 == 0", "d4 % 1 == 0", "d2 != x", "d4 != x", "d1 != d4"],
        T("Şekildeki ABCD yamuğunun alanı {A} cm², uzun tabanı |AB| = {a} cm ve yüksekliği {h} cm'dir. Kısa taban |DC| kaç cm'dir?",
          "Trapezoid ABCD has area {A} cm², long base |AB| = {a} cm and height {h} cm. How long is the short base DC, in cm?",
          "Das Trapez ABCD hat {A} cm² Fläche, die lange Grundseite |AB| = {a} cm und die Höhe {h} cm. Wie lang ist die kurze Grundseite DC in cm?"),
        S(["({a} + |DC|) · {h} / 2 = {A}.", "{a} + |DC| = {=2*A/h}.", "|DC| = {x} cm."],
          ["({a} + |DC|) · {h} / 2 = {A}.", "{a} + |DC| = {=2*A/h}.", "|DC| = {x} cm."],
          ["({a} + |DC|) · {h} / 2 = {A}.", "{a} + |DC| = {=2*A/h}.", "|DC| = {x} cm."]), { unit: "cm" }),
      K({ a: { min: 4, max: 12 }, b: { min: 2, max: 8 }, h: { min: 1, max: 4 }, L: { min: 10, max: 100 }, x: "(a + b) * h / 2 * L", d1: "(a + b) * h * L", d2: "a * h * L", d3: "x + L", d4: "(a + b) * h / 2" }, ["a > b", "((a + b) * h) % 2 == 0", "L % 10 == 0"],
        T("Bir dere yatağı {L} m boyunca aynı kesitle uzanıyor; kesit, üstte {a} m, altta {b} m genişliğinde ve {h} m derinliğinde bir yamuktur (şekil). Yatak tamamen doluyken içinde kaç m³ su vardır?",
          "A stream bed keeps the same cross-section for {L} m; the section is a trapezoid {a} m wide at the top, {b} m at the bottom and {h} m deep (figure). How many m³ of water does it hold when full?",
          "Ein Bachbett hat auf {L} m denselben Querschnitt: ein Trapez, oben {a} m, unten {b} m breit und {h} m tief (Abbildung). Wie viele m³ Wasser fasst es voll?"),
        S(["Kesit alanı ({a} + {b}) · {h} / 2 = {=(a+b)*h/2} m².", "Hacim = kesit alanı · uzunluk.", "{=(a+b)*h/2} · {L} = {x} m³."],
          ["Cross-section area ({a} + {b}) · {h} / 2 = {=(a+b)*h/2} m².", "Volume = cross-section area · length.", "{=(a+b)*h/2} · {L} = {x} m³."],
          ["Querschnitt ({a} + {b}) · {h} / 2 = {=(a+b)*h/2} m².", "Volumen = Querschnitt · Länge.", "{=(a+b)*h/2} · {L} = {x} m³."]), { unit: "m³" }),
    ],
  });
})();
