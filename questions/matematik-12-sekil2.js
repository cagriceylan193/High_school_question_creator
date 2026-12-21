// MATEMATİK · 12. sınıf (Maarif MAT.12 Diziler, Katı cisimler): grafikten dizi terimleri, kürenin düzlemle kesiti ve
// döndürme ile oluşan cisimler (şekilli) (#254). Kalıplar AYT/TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te 12.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-12-sekil2.js diziyi terim terim üreterek, küre kesitini koordinatla
// (çember ile doğrunun kesişimi) bularak ve döndürme cisimlerinin hacmini ince dilimlerin toplamıyla yaklaşık hesaplayıp
// yuvarlayarak yeniden hesaplar (π = 3).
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
  const t3 = (f, tr, en, de) => f.t({ tr, en, de });

  // ---------- şekil yardımcıları ----------
  // dizi grafiği: terimler ys (n = 1, 2, ...); goster: hangi terimlerin değeri yazılsın ("?" için null)
  const diziGrafik = (f, ys, goster, o = {}) => {
    const s = f.svg(320, 230), x0 = 44, y0 = 196, n = ys.length, lo = Math.min(0, ...ys), hi = Math.max(...ys);
    const X = (i) => x0 + 24 + i * (230 / n), Y = (v) => y0 - 14 - ((v - lo) / (hi - lo || 1)) * 150, Y0 = Y(0);
    s.add(f.arrow(x0, Math.max(Y0, y0 - 14) + 8, x0, 16), f.arrow(x0 - 6, Y0, x0 + 270, Y0), f.text(x0 + 268, Y0 + 16, "n", { cls: "mut" }), f.text(x0 - 10, 18, "aₙ", { a: "end", cls: "mut" }));
    ys.forEach((v, i) => {
      s.add(f.dashed(X(i), Y0, X(i), Y(v)), f.dot(X(i), Y(v), 4), f.text(X(i), Y0 + (v < 0 ? -8 : 16), String(i + 1), { size: 11 }));
      if (goster[i] !== undefined) s.add(f.text(X(i) + 14, Y(v) - 8, goster[i] === null ? "?" : f.n(v), { size: 11, halo: true, a: "start" }));
    });
    if (o.not) s.add(f.text(x0 + 95, 22, o.not, { size: 12, cls: "b" }));
    return s;
  };
  // küre kesiti (iki boyutlu): R, kesit uzaklıkları ds; etiketler
  const kure = (f, R, ds, o = {}) => {
    const N = { O: [0, 0] }, ken = [], yazi = [];
    ds.forEach((d, i) => { const r = Math.sqrt(Math.max(0, R * R - d * d)); N["_L" + i] = [-r, d]; N["_R" + i] = [r, d]; N["_M" + i] = [0, d]; ken.push(["_L" + i, "_R" + i]); ken.push({ s: ["O", "_M" + i], kesik: true }); });
    if (o.yaricap) { N._T = N._R0; ken.push(["O", "_T"]); }
    if (o.yuzey) { N._a = [-R * 1.2, ds[0]]; N._b = [-R * 0.95, ds[0]]; N._c = [R * 0.95, ds[0]]; N._d = [R * 1.2, ds[0]]; ken.push({ s: ["_a", "_b"], kesik: true }, { s: ["_c", "_d"], kesik: true }); }
    return f.geoSahne({ noktalar: N, cemberler: [{ m: "O", r: R }], kenarlar: ken, dolgu: o.dolgu ? [{ p: o.dolgu, cls: "liq" }] : undefined, isaret: ["O"], yazi: o.yazi || [], etiket: o.etiket || [], konum: { O: [-12, 6] }, w: 280, h: 240 });
  };
  // döndürme: çokgen (dolu), eksen (kesik), dönme oku
  const dondur = (f, P, eksen, o = {}) => {
    const N = {}, ad = P.map((p, i) => { N["_p" + i] = p; return "_p" + i; });
    N._e1 = eksen[0]; N._e2 = eksen[1];
    const ken = ad.map((a, i) => [a, ad[(i + 1) % ad.length]]);
    return f.geoSahne({ noktalar: N, dolgu: [{ p: ad, cls: "liq" }], kenarlar: [...ken, { s: ["_e1", "_e2"], kesik: true }], yazi: [{ p: [eksen[1][0] + 0.35, eksen[1][1] - 0.1], et: "⟲" }, ...(o.yazi || [])], etiket: o.etiket || [], w: 280, h: 230 });
  };

  const SEKIL = {
    "mat-12-dizi-grafik": [
      (v, f) => diziGrafik(f, [0, 1, 2, 3, 4].map((i) => v.a + i * v.d), [v.a, v.a + v.d]),
      (v, f) => diziGrafik(f, [0, 1, 2, 3, 4].map((i) => v.a + i * v.d), [undefined, 1, null, 1]),
      (v, f) => diziGrafik(f, [0, 1, 2].map((i) => v.a * v.r ** i), [1, 1, 1], { not: "aₙ₊₁ / aₙ = ?" }),
      (v, f) => diziGrafik(f, [0, 1, 2, 3, 4, 5].map((i) => v.a + i * v.d), [1, 1]),
      (v, f) => diziGrafik(f, [0, 1, 2, 3].map((i) => v.A - i * v.e), [1, 1]),
    ],
    "mat-12-kure-kesit": [
      (v, f) => kure(f, 5, [-2.6], { yaricap: true, etiket: [{ s: ["O", "_M0"], et: f.n(v.k * v.dd) }, { s: ["O", "_T"], et: f.n(v.k * v.R) }, { s: ["_M0", "_R0"], et: "?" }] }),
      (v, f) => kure(f, 5, [2.6], { yaricap: true, yuzey: true, etiket: [{ s: ["O", "_M0"], et: f.n(v.k * v.dd) }, { s: ["_M0", "_R0"], et: f.n(v.k * v.rr) }, { s: ["O", "_T"], et: "?" }] }),
      (v, f) => kure(f, 5, [-2.6], { yaricap: true, dolgu: null, yazi: [{ p: [0, -3.4], et: "A = ?" }], etiket: [{ s: ["O", "_M0"], et: f.n(v.k * v.dd) }, { s: ["O", "_T"], et: f.n(v.k * v.R) }] }),
      (v, f) => kure(f, 5, [-1.8, -3.8], { etiket: [{ s: ["_L0", "_M0"], et: f.n(v.r1) }, { s: ["_L1", "_M1"], et: f.n(v.r2) }], yazi: [{ p: [5.2, 4.6], et: "R = " + v.R }] }),
      (v, f) => f.geoSahne({ noktalar: { O: [0, 0], _a: [-5, 0], _b: [5, 0], _L: [-4, -3], _R: [4, -3], _M: [0, -3], _D: [0, -5] }, yaylar: [{ m: "O", r: 5, a1: 180, a2: 360 }], kenarlar: [["_a", "_b"], ["_L", "_R"], { s: ["O", "_M"], kesik: true }, ["_M", "_D"]], dolgu: [{ p: ["_L", "_R", "_D"], cls: "liq" }], isaret: ["O"], etiket: [{ s: ["_M", "_D"], et: f.n(v.h) }, { s: ["_M", "_R"], et: "?" }], yazi: [{ p: [3.2, 0.5], et: "R = " + v.R }], konum: { O: [0, -12] }, w: 280, h: 200 }),
    ],
    "mat-12-dondurme": [
      (v, f) => dondur(f, [[0, 0], [2.2, 0], [2.2, 3], [0, 3]], [[0, -0.5], [0, 3.6]], { etiket: [{ s: ["_p0", "_p1"], et: f.n(v.a) }, { s: ["_p1", "_p2"], et: f.n(v.b) }] }),
      (v, f) => dondur(f, [[0, 0], [2.4, 0], [0, 3]], [[0, -0.5], [0, 3.6]], { etiket: [{ s: ["_p0", "_p1"], et: f.n(v.a) }, { s: ["_p0", "_p2"], et: f.n(v.b) }] }),
      (v, f) => dondur(f, [[0, 0], [2.2, 0], [2.2, 3], [0, 3]], [[-0.5, 0], [2.8, 0]], { etiket: [{ s: ["_p1", "_p2"], et: f.n(v.b) }, { s: ["_p2", "_p3"], et: f.n(v.a) }], yazi: [{ p: [1.1, 1.5], et: "V₂" }] }),
      (v, f) => dondur(f, [[1.2, 0], [2.6, 0], [2.6, 3], [1.2, 3]], [[0, -0.5], [0, 3.6]], { etiket: [{ s: ["_p0", "_p1"], et: f.n(v.a) }, { s: ["_p1", "_p2"], et: f.n(v.b) }], yazi: [{ p: [0.6, 1.5], et: f.n(v.dd) }] }),
      (v, f) => f.geoSahne({ noktalar: { _O: [0, 0], _p0: [-2.5, 0], _p1: [2.5, 0], _e1: [-3.1, 0], _e2: [3.1, 0] }, dilimler: [{ m: "_O", r: 2.5, a1: 0, a2: 180, cls: "liq" }], yaylar: [{ m: "_O", r: 2.5, a1: 0, a2: 180 }], kenarlar: [["_p0", "_p1"], { s: ["_e1", "_p0"], kesik: true }, { s: ["_p1", "_e2"], kesik: true }], isaret: ["_O"], yazi: [{ p: [1.25, -0.4], et: "r = " + v.r }, { p: [3.45, -0.1], et: "⟲" }], w: 280, h: 200 }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Grafikten dizi ----------
  add({
    id: "mat-12-dizi-grafik", topic: "mat-diziler", level: 1,
    ...K({ a: { min: 2, max: 9 }, d: { min: 2, max: 6 }, k: { min: 10, max: 20 }, x: "a + (k - 1) * d", d1: "a + k * d", d2: "a * k", d3: "k * d", d4: "a + (k - 2) * d" }, ["a != d"],
      T("Şekilde bir aritmetik dizinin ilk beş terimi (n, aₙ) noktaları olarak gösterilmiştir. Dizinin {k}. terimi kaçtır?",
        "The figure shows the first five terms of an arithmetic sequence as points (n, aₙ). What is term {k} of the sequence?",
        "Die Abbildung zeigt die ersten fünf Glieder einer arithmetischen Folge als Punkte (n, aₙ). Wie lautet das {k}. Glied?"),
      S(["Grafikten a₁ = {a}, a₂ = {=a+d}: ortak fark d = {d}.", "aₙ = a₁ + (n − 1)d ⇒ a{k} = {a} + {=k-1} · {d} = {x}."],
        ["From the graph a₁ = {a}, a₂ = {=a+d}: common difference d = {d}.", "aₙ = a₁ + (n − 1)d ⇒ a{k} = {a} + {=k-1} · {d} = {x}."],
        ["Aus dem Graphen a₁ = {a}, a₂ = {=a+d}: Differenz d = {d}.", "aₙ = a₁ + (n − 1)d ⇒ a{k} = {a} + {=k-1} · {d} = {x}."])),
    // Kurgular: ardışık iki terimden genel terim, atlanmış terim, geometrik dizi, ilk n terim toplamı, ilk negatif terim
    scenarios: [
      {},
      K({ a: { min: 2, max: 9 }, d: { min: 2, max: 6 }, x: "a + 2 * d", d1: "a + 3 * d", d2: "a + d + 1", d3: "2 * a + 2 * d", d4: "a + 4 * d" }, [],
        T("Şekilde bir aritmetik dizinin terimleri gösterilmiştir; a₂ = {=a+d} ve a₄ = {=a+3*d} olarak okunuyor. Soru işaretli a₃ kaçtır?",
          "The figure shows the terms of an arithmetic sequence; a₂ = {=a+d} and a₄ = {=a+3*d} can be read off. What is a₃, marked with a question mark?",
          "Die Abbildung zeigt Glieder einer arithmetischen Folge; abzulesen sind a₂ = {=a+d} und a₄ = {=a+3*d}. Wie groß ist das mit Fragezeichen markierte a₃?"),
        S(["Aritmetik dizide her terim komşularının ortalamasıdır.", "a₃ = ({=a+d} + {=a+3*d}) / 2 = {x}."],
          ["In an arithmetic sequence every term is the mean of its neighbours.", "a₃ = ({=a+d} + {=a+3*d}) / 2 = {x}."],
          ["In einer arithmetischen Folge ist jedes Glied das Mittel seiner Nachbarn.", "a₃ = ({=a+d} + {=a+3*d}) / 2 = {x}."])),
      K({ a: { min: 1, max: 3 }, r: { min: 2, max: 3 }, x: "a * pow(r, 5)", d1: "a * pow(r, 6)", d2: "a * pow(r, 4)", d3: "a + 5 * r", d4: "a * r * 6" }, [],
        T("Şekilde bir geometrik dizinin ilk üç terimi ({a}, {=a*r}, {=a*r*r}) gösterilmiştir. Dizinin 6. terimi kaçtır?",
          "The figure shows the first three terms of a geometric sequence ({a}, {=a*r}, {=a*r*r}). What is term 6?",
          "Die Abbildung zeigt die ersten drei Glieder einer geometrischen Folge ({a}, {=a*r}, {=a*r*r}). Wie lautet das 6. Glied?"),
        S(["Ortak çarpan r = {=a*r} / {a} = {r}.", "a₆ = a₁ · r⁵ = {a} · {r}⁵ = {x}."],
          ["Common ratio r = {=a*r} / {a} = {r}.", "a₆ = a₁ · r⁵ = {a} · {r}⁵ = {x}."],
          ["Quotient r = {=a*r} / {a} = {r}.", "a₆ = a₁ · r⁵ = {a} · {r}⁵ = {x}."])),
      K({ a: { min: 2, max: 9 }, d: { min: 2, max: 5 }, n: { min: 8, max: 15 }, x: "n * (2 * a + (n - 1) * d) / 2", d1: "a + (n - 1) * d", d2: "n * (a + (n - 1) * d)", d3: "n * (2 * a + n * d) / 2", d4: "n * a + d" }, ["(n * (2 * a + n * d)) % 2 == 0"],
        T("Şekilde bir aritmetik dizinin ilk terimleri gösterilmiştir (a₁ = {a}, a₂ = {=a+d}). Dizinin ilk {n} teriminin toplamı kaçtır?",
          "The figure shows the first terms of an arithmetic sequence (a₁ = {a}, a₂ = {=a+d}). What is the sum of the first {n} terms?",
          "Die Abbildung zeigt die ersten Glieder einer arithmetischen Folge (a₁ = {a}, a₂ = {=a+d}). Wie groß ist die Summe der ersten {n} Glieder?"),
        S(["d = {d}, a{n} = {a} + {=n-1} · {d} = {=a+(n-1)*d}.", "Sₙ = n(a₁ + aₙ) / 2 = {n} · ({a} + {=a+(n-1)*d}) / 2 = {x}."],
          ["d = {d}, a{n} = {a} + {=n-1} · {d} = {=a+(n-1)*d}.", "Sₙ = n(a₁ + aₙ) / 2 = {n} · ({a} + {=a+(n-1)*d}) / 2 = {x}."],
          ["d = {d}, a{n} = {a} + {=n-1} · {d} = {=a+(n-1)*d}.", "Sₙ = n(a₁ + aₙ) / 2 = {n} · ({a} + {=a+(n-1)*d}) / 2 = {x}."])),
      K({ e: { min: 3, max: 7 }, A: { min: 20, max: 60 }, x: "floor(A / e) + 2", d1: "floor(A / e) + 1", d2: "floor(A / e)", d3: "floor(A / e) + 3", d4: "A - e" }, ["A % e != 0"],
        T("Şekilde terimleri azalan bir aritmetik dizinin ilk terimleri gösterilmiştir (a₁ = {A}, a₂ = {=A-e}). Bu dizinin negatif olan ilk terimi kaçıncı terimdir?",
          "The figure shows the first terms of a decreasing arithmetic sequence (a₁ = {A}, a₂ = {=A-e}). Which term is the first negative one?",
          "Die Abbildung zeigt die ersten Glieder einer fallenden arithmetischen Folge (a₁ = {A}, a₂ = {=A-e}). Das wievielte Glied ist das erste negative?"),
        S(["d = −{e}: aₙ = {A} − (n − 1) · {e}.", "aₙ &lt; 0 ⇔ n − 1 &gt; {A} / {e} ≈ {=round(100*A/e)/100}.", "En küçük n = {x}."],
          ["d = −{e}: aₙ = {A} − (n − 1) · {e}.", "aₙ &lt; 0 ⇔ n − 1 &gt; {A} / {e} ≈ {=round(100*A/e)/100}.", "Smallest n = {x}."],
          ["d = −{e}: aₙ = {A} − (n − 1) · {e}.", "aₙ &lt; 0 ⇔ n − 1 &gt; {A} / {e} ≈ {=round(100*A/e)/100}.", "Kleinstes n = {x}."])),
    ],
  });

  // ---------- 2) Kürenin düzlemle kesiti ----------
  const KK = { i: { min: 1, max: 6 }, rr: "pick(i, 4, 3, 12, 5, 8, 24)", dd: "pick(i, 3, 4, 5, 12, 6, 7)", R: "pick(i, 5, 5, 13, 13, 10, 25)", k: { min: 1, max: 2 } };
  add({
    id: "mat-12-kure-kesit", topic: "mat-kati", grade: 9, level: 2,
    ...K({ ...KK, x: "k * rr", d1: "k * (R - dd)", d2: "k * R", d3: "k * (rr + 1)", d4: "k * dd" }, [],
      T("Yarıçapı {=k*R} cm olan bir küre, merkezinden {=k*dd} cm uzaklıktaki bir düzlemle kesiliyor. Şekildeki kesit dairesinin yarıçapı kaç cm'dir?",
        "A sphere of radius {=k*R} cm is cut by a plane {=k*dd} cm from its centre. What is the radius of the circle of the cut, in cm?",
        "Eine Kugel mit Radius {=k*R} cm wird von einer Ebene im Abstand {=k*dd} cm vom Mittelpunkt geschnitten. Wie groß ist der Radius des Schnittkreises in cm?"),
      S(["Merkezden düzleme inen dikme kesit dairesinin merkezine gider; R, d ve r dik üçgen oluşturur.", "r² = {=k*R}² − {=k*dd}² = {=k*k*rr*rr}.", "r = {x} cm."],
        ["The perpendicular from the centre meets the plane at the centre of the cut circle; R, d and r form a right triangle.", "r² = {=k*R}² − {=k*dd}² = {=k*k*rr*rr}.", "r = {x} cm."],
        ["Das Lot vom Mittelpunkt trifft die Ebene im Mittelpunkt des Schnittkreises; R, d und r bilden ein rechtwinkliges Dreieck.", "r² = {=k*R}² − {=k*dd}² = {=k*k*rr*rr}.", "r = {x} cm."]), { unit: "cm" }),
    // Kurgular: kesit yarıçapı, küre yarıçapı, kesit alanı, iki paralel kesit arası, yarım küre kâsedeki su yüzeyi
    scenarios: [
      {},
      K({ ...KK, x: "k * R", d1: "k * (rr + dd)", d2: "k * rr", d3: "k * (R + 1)", d4: "k * dd" }, [],
        T("Bir küre, merkezinden {=k*dd} cm uzaklıktaki bir düzlemle kesildiğinde yarıçapı {=k*rr} cm olan bir daire oluşuyor. Kürenin yarıçapı kaç cm'dir?",
          "A sphere cut by a plane {=k*dd} cm from its centre gives a circle of radius {=k*rr} cm. What is the radius of the sphere in cm?",
          "Eine Kugel, die von einer Ebene im Abstand {=k*dd} cm vom Mittelpunkt geschnitten wird, ergibt einen Kreis mit Radius {=k*rr} cm. Wie groß ist der Kugelradius in cm?"),
        S(["R² = r² + d² = {=k*rr}² + {=k*dd}² = {=k*k*R*R}.", "R = {x} cm."],
          ["R² = r² + d² = {=k*rr}² + {=k*dd}² = {=k*k*R*R}.", "R = {x} cm."],
          ["R² = r² + d² = {=k*rr}² + {=k*dd}² = {=k*k*R*R}.", "R = {x} cm."]), { unit: "cm" }),
      K({ ...KK, x: "3 * k * k * rr * rr", d1: "3 * k * k * R * R", d2: "6 * k * rr", d3: "3 * k * k * dd * dd", d4: "k * k * rr * rr" }, [],
        T("Yarıçapı {=k*R} cm olan bir küre, merkezinden {=k*dd} cm uzaklıktaki bir düzlemle kesiliyor. Kesit dairesinin alanı kaç cm²'dir? (π = 3)",
          "A sphere of radius {=k*R} cm is cut by a plane {=k*dd} cm from its centre. What is the area of the circle of the cut, in cm²? (π = 3)",
          "Eine Kugel mit Radius {=k*R} cm wird von einer Ebene im Abstand {=k*dd} cm vom Mittelpunkt geschnitten. Wie groß ist der Flächeninhalt des Schnittkreises in cm²? (π = 3)"),
        S(["r² = {=k*R}² − {=k*dd}² = {=k*k*rr*rr}.", "Alan = πr² = 3 · {=k*k*rr*rr} = {x} cm²."],
          ["r² = {=k*R}² − {=k*dd}² = {=k*k*rr*rr}.", "Area = πr² = 3 · {=k*k*rr*rr} = {x} cm²."],
          ["r² = {=k*R}² − {=k*dd}² = {=k*k*rr*rr}.", "Fläche = πr² = 3 · {=k*k*rr*rr} = {x} cm²."]), { unit: "cm²" }),
      K({ i: { min: 1, max: 5 }, R: "pick(i, 25, 25, 25, 13, 10)", r1: "pick(i, 24, 24, 20, 12, 8)", r2: "pick(i, 20, 15, 7, 5, 6)", e1: "pick(i, 7, 7, 15, 5, 6)", e2: "pick(i, 15, 20, 24, 12, 8)", x: "e2 - e1", d1: "e1 + e2", d2: "r1 - r2", d3: "e2", d4: "R - r2" }, [],
        T("Yarıçapı {R} cm olan bir küre, merkezin aynı tarafında kalan iki paralel düzlemle kesiliyor; kesit dairelerinin yarıçapları {r1} cm ve {r2} cm'dir. İki düzlem arasındaki uzaklık kaç cm'dir?",
          "A sphere of radius {R} cm is cut by two parallel planes on the same side of the centre; the circles of the cut have radii {r1} cm and {r2} cm. How far apart are the planes, in cm?",
          "Eine Kugel mit Radius {R} cm wird von zwei parallelen Ebenen auf derselben Seite des Mittelpunkts geschnitten; die Schnittkreise haben die Radien {r1} cm und {r2} cm. Wie weit liegen die Ebenen auseinander, in cm?"),
        S(["Büyük kesit merkeze yakındır: d₁² = {R}² − {r1}² ⇒ d₁ = {e1}.", "d₂² = {R}² − {r2}² ⇒ d₂ = {e2}.", "Aynı taraf: {e2} − {e1} = {x} cm."],
          ["The bigger circle is closer to the centre: d₁² = {R}² − {r1}² ⇒ d₁ = {e1}.", "d₂² = {R}² − {r2}² ⇒ d₂ = {e2}.", "Same side: {e2} − {e1} = {x} cm."],
          ["Der größere Kreis liegt näher am Mittelpunkt: d₁² = {R}² − {r1}² ⇒ d₁ = {e1}.", "d₂² = {R}² − {r2}² ⇒ d₂ = {e2}.", "Dieselbe Seite: {e2} − {e1} = {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 6 }, R: "pick(i, 5, 13, 13, 10, 25, 25)", h: "pick(i, 2, 1, 8, 4, 18, 5)", rr: "pick(i, 4, 5, 12, 8, 24, 15)", x: "rr", d1: "R - h", d2: "R", d3: "rr + h", d4: "2 * h" }, [],
        T("Yarıçapı {R} cm olan yarım küre biçimli bir kâseye en derin yeri {h} cm olacak kadar su konuyor. Su yüzeyinin oluşturduğu dairenin yarıçapı kaç cm'dir?",
          "Water is poured into a hemispherical bowl of radius {R} cm until it is {h} cm deep at the deepest point. What is the radius of the water surface, in cm?",
          "In eine halbkugelförmige Schale mit Radius {R} cm wird Wasser gefüllt, bis es an der tiefsten Stelle {h} cm tief ist. Wie groß ist der Radius der Wasseroberfläche in cm?"),
        S(["Su yüzeyi merkezden {R} − {h} = {=R-h} cm aşağıdadır.", "r² = {R}² − {=R-h}² = {=rr*rr}.", "r = {x} cm."],
          ["The water surface is {R} − {h} = {=R-h} cm below the centre.", "r² = {R}² − {=R-h}² = {=rr*rr}.", "r = {x} cm."],
          ["Die Wasseroberfläche liegt {R} − {h} = {=R-h} cm unter dem Mittelpunkt.", "r² = {R}² − {=R-h}² = {=rr*rr}.", "r = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 3) Döndürme ile oluşan cisimler ----------
  add({
    id: "mat-12-dondurme", topic: "mat-kati", grade: 9, level: 2,
    ...K({ a: { min: 2, max: 6 }, b: { min: 3, max: 9 }, x: "3 * a * a * b", d1: "3 * a * b * b", d2: "a * a * b", d3: "6 * a * b", d4: "3 * a * a * b / 2" }, ["a != b"],
      T("Kenarları {a} cm ve {b} cm olan dikdörtgen, şekildeki gibi {b} cm'lik kenarı etrafında 360° döndürülüyor. Oluşan cismin hacmi kaç cm³'tür? (π = 3)",
        "A rectangle with sides {a} cm and {b} cm is turned through 360° about its {b} cm side, as shown. What is the volume of the solid, in cm³? (π = 3)",
        "Ein Rechteck mit den Seiten {a} cm und {b} cm wird wie abgebildet um seine {b} cm lange Seite um 360° gedreht. Wie groß ist das Volumen des entstehenden Körpers in cm³? (π = 3)"),
      S(["Dönme ekseni üzerindeki kenar yükseklik, diğeri taban yarıçapı olur: silindir, r = {a}, h = {b}.", "V = πr²h = 3 · {=a*a} · {b} = {x} cm³."],
        ["The side on the axis becomes the height, the other the radius: a cylinder with r = {a}, h = {b}.", "V = πr²h = 3 · {=a*a} · {b} = {x} cm³."],
        ["Die Seite auf der Achse wird die Höhe, die andere der Radius: ein Zylinder mit r = {a}, h = {b}.", "V = πr²h = 3 · {=a*a} · {b} = {x} cm³."]), { unit: "cm³" }),
    // Kurgular: dikdörtgenden silindir, dik üçgenden koni, iki eksene göre hacim oranı, eksenden uzak dikdörtgenden boru, yarım daireden küre
    scenarios: [
      {},
      K({ a: { min: 2, max: 6 }, b: { min: 3, max: 9 }, x: "a * a * b", d1: "3 * a * a * b", d2: "a * b * b", d3: "a * a * b / 2", d4: "3 * a * b" }, ["a != b"],
        T("Dik kenarları {a} cm ve {b} cm olan dik üçgen, şekildeki gibi {b} cm'lik dik kenarı etrafında 360° döndürülüyor. Oluşan cismin hacmi kaç cm³'tür? (π = 3)",
          "A right triangle with legs {a} cm and {b} cm is turned through 360° about its {b} cm leg, as shown. What is the volume of the solid, in cm³? (π = 3)",
          "Ein rechtwinkliges Dreieck mit den Katheten {a} cm und {b} cm wird wie abgebildet um die {b} cm lange Kathete um 360° gedreht. Wie groß ist das Volumen in cm³? (π = 3)"),
        S(["Oluşan cisim koni: r = {a}, h = {b}.", "V = πr²h / 3 = 3 · {=a*a} · {b} / 3 = {x} cm³."],
          ["The solid is a cone: r = {a}, h = {b}.", "V = πr²h / 3 = 3 · {=a*a} · {b} / 3 = {x} cm³."],
          ["Der Körper ist ein Kegel: r = {a}, h = {b}.", "V = πr²h / 3 = 3 · {=a*a} · {b} / 3 = {x} cm³."]), { unit: "cm³" }),
      K({ a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, x: "a / b", d1: "b / a", d2: "a * a / (b * b)", d3: "(a + 1) / (b + 1)", d4: "b * b / (a * a)" }, ["a != b"],
        T("Kenarları {a} cm ve {b} cm olan dikdörtgen önce {b} cm'lik kenarı, sonra {a} cm'lik kenarı etrafında döndürülüyor (şekilde ikinci dönme gösterilmiştir). Birinci cismin hacminin ikincisinin hacmine oranı kaçtır?",
          "A rectangle with sides {a} cm and {b} cm is turned first about its {b} cm side, then about its {a} cm side (the figure shows the second turn). What is the ratio of the first volume to the second?",
          "Ein Rechteck mit den Seiten {a} cm und {b} cm wird zuerst um seine {b} cm lange Seite, dann um seine {a} cm lange Seite gedreht (die Abbildung zeigt die zweite Drehung). In welchem Verhältnis steht das erste Volumen zum zweiten?"),
        S(["V₁ = π · {a}² · {b}, V₂ = π · {b}² · {a}.", "V₁ / V₂ = {a} / {b} = {=x:k}."],
          ["V₁ = π · {a}² · {b}, V₂ = π · {b}² · {a}.", "V₁ / V₂ = {a} / {b} = {=x:k}."],
          ["V₁ = π · {a}² · {b}, V₂ = π · {b}² · {a}.", "V₁ / V₂ = {a} / {b} = {=x:k}."]), { kesir: true }),
      K({ a: { min: 1, max: 4 }, b: { min: 2, max: 8 }, dd: { min: 1, max: 4 }, x: "3 * ((dd + a) * (dd + a) - dd * dd) * b", d1: "3 * (dd + a) * (dd + a) * b", d2: "3 * a * a * b", d3: "3 * a * b * (dd + a)", d4: "x + 3 * a * b" }, ["d3 != x"],
        T("Kenarları {a} cm ve {b} cm olan dikdörtgen, {b} cm'lik kenarına paralel ve bu kenardan {dd} cm uzaktaki eksen etrafında 360° döndürülüyor (şekil). Oluşan boru biçimli cismin hacmi kaç cm³'tür? (π = 3)",
          "A rectangle with sides {a} cm and {b} cm is turned through 360° about an axis parallel to its {b} cm side and {dd} cm away from it (figure). What is the volume of the tube-shaped solid, in cm³? (π = 3)",
          "Ein Rechteck mit den Seiten {a} cm und {b} cm wird um eine Achse gedreht, die parallel zur {b} cm langen Seite im Abstand {dd} cm liegt (Abbildung). Wie groß ist das Volumen des rohrförmigen Körpers in cm³? (π = 3)"),
        S(["Dış yarıçap {=dd+a}, iç yarıçap {dd}, yükseklik {b}.", "V = π({=dd+a}² − {dd}²) · {b} = 3 · {=(dd+a)*(dd+a)-dd*dd} · {b} = {x} cm³."],
          ["Outer radius {=dd+a}, inner radius {dd}, height {b}.", "V = π({=dd+a}² − {dd}²) · {b} = 3 · {=(dd+a)*(dd+a)-dd*dd} · {b} = {x} cm³."],
          ["Außenradius {=dd+a}, Innenradius {dd}, Höhe {b}.", "V = π({=dd+a}² − {dd}²) · {b} = 3 · {=(dd+a)*(dd+a)-dd*dd} · {b} = {x} cm³."]), { unit: "cm³" }),
      K({ r: { min: 2, max: 9 }, x: "4 * r * r * r", d1: "3 * r * r * r", d2: "2 * r * r * r", d3: "12 * r * r", d4: "8 * r * r * r" }, [],
        T("Yarıçapı {r} cm olan yarım daire, çapı etrafında 360° döndürülüyor. Oluşan cismin hacmi kaç cm³'tür? (π = 3)",
          "A semicircle of radius {r} cm is turned through 360° about its diameter. What is the volume of the solid, in cm³? (π = 3)",
          "Ein Halbkreis mit Radius {r} cm wird um seinen Durchmesser um 360° gedreht. Wie groß ist das Volumen des Körpers in cm³? (π = 3)"),
        S(["Oluşan cisim yarıçapı {r} olan küredir.", "V = 4πr³ / 3 = 4 · 3 · {=r*r*r} / 3 = {x} cm³."],
          ["The solid is a sphere of radius {r}.", "V = 4πr³ / 3 = 4 · 3 · {=r*r*r} / 3 = {x} cm³."],
          ["Der Körper ist eine Kugel mit Radius {r}.", "V = 4πr³ / 3 = 4 · 3 · {=r*r*r} / 3 = {x} cm³."]), { unit: "cm³" }),
    ],
  });
})();
