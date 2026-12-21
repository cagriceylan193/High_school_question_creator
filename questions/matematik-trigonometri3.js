// MATEMATİK · AYT trigonometri — toplam-fark ve iki kat açı formülleri (#238).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız AYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-trigonometri3.js bağımsız olarak açıları Math.asin/Math.atan ile bulup sinüs, kosinüs ve tanjantı
// doğrudan hesaplar ve sonucu en yakın sade kesre yuvarlar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-trigonometri", grade: 12, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, kesir: true, ...(extra || {}) });
  // dar açılı dik üçgen üçlüleri: karşı, komşu, hipotenüs
  const IKI = { u: { min: 1, max: 5 }, v: { min: 1, max: 5 } };
  const UCv = (vars) => Object.assign({}, IKI, { a1: "pick(u, 3, 5, 8, 7, 20)", b1: "pick(u, 4, 12, 15, 24, 21)", c1: "pick(u, 5, 13, 17, 25, 29)", a2: "pick(v, 3, 5, 8, 7, 20)", b2: "pick(v, 4, 12, 15, 24, 21)", c2: "pick(v, 5, 13, 17, 25, 29)" }, vars);
  // Bu dosyada çeldiricilerin işareti cevapla aynı olmak zorunda değil (özel açılarda −1/2 ile 1/2 bilinçli şık).
  // beş özel değer {−1, −1/2, 0, 1/2, 1} içinden cevap dışındaki dördü çeldirici
  const BES = { d1: "0 - x", d2: "0", d3: "1.5 - abs(x)", d4: "abs(x) - 1.5" };

  // ---------- 1) Orta: toplam ve fark formülleri ----------
  add({
    id: "mat-ayt-trig-toplam-fark", level: 2, grade: 11, // Maarif 12. sınıf programında yok: 12. sınıf listesine girmez, yalnız AYT
    ...K(UCv({ x: "(a1 * b2 + b1 * a2) / (c1 * c2)", d1: "(a1 * a2 + b1 * b2) / (c1 * c2)", d2: "(a1 * b2 - b1 * a2) / (c1 * c2)", d3: "(b1 * b2 - a1 * a2) / (c1 * c2)", d4: "(a1 + a2) / (c1 + c2)" }),
      ["u != v"],
      T("x ve y dar açılar, sin x = {a1}/{c1} ve sin y = {a2}/{c2} olduğuna göre sin(x + y) kaçtır?",
        "x and y are acute angles with sin x = {a1}/{c1} and sin y = {a2}/{c2}. What is sin(x + y)?",
        "x und y sind spitze Winkel mit sin x = {a1}/{c1} und sin y = {a2}/{c2}. Wie groß ist sin(x + y)?"),
      S(["Dar açıda kosinüs pozitiftir: cos x = {b1}/{c1}, cos y = {b2}/{c2} (dik üçgenden).", "sin(x + y) = sin x · cos y + cos x · sin y = ({a1} · {b2} + {b1} · {a2}) / ({c1} · {c2}).", "= {=a1*b2+b1*a2}/{=c1*c2}."],
        ["Cosine is positive for acute angles: cos x = {b1}/{c1}, cos y = {b2}/{c2} (from right triangles).", "sin(x + y) = sin x · cos y + cos x · sin y = ({a1} · {b2} + {b1} · {a2}) / ({c1} · {c2}).", "= {=a1*b2+b1*a2}/{=c1*c2}."],
        ["Für spitze Winkel ist der Kosinus positiv: cos x = {b1}/{c1}, cos y = {b2}/{c2} (aus rechtwinkligen Dreiecken).", "sin(x + y) = sin x · cos y + cos x · sin y = ({a1} · {b2} + {b1} · {a2}) / ({c1} · {c2}).", "= {=a1*b2+b1*a2}/{=c1*c2}."])),
    // Kurgular: sin(x + y), cos(x − y), tan(x + y), açılarla verilmiş açılım, sin(x + y) ve sin(x − y)'den sin x · cos y
    scenarios: [
      {},
      K(UCv({ x: "(b1 * b2 + a1 * a2) / (c1 * c2)", d1: "(b1 * b2 - a1 * a2) / (c1 * c2)", d2: "(a1 * b2 + b1 * a2) / (c1 * c2)", d3: "(b1 + b2) / (c1 + c2)", d4: "(a1 * b2 - b1 * a2) / (c1 * c2)" }),
        ["u != v"],
        T("x ve y dar açılar, cos x = {b1}/{c1} ve cos y = {b2}/{c2} olduğuna göre cos(x − y) kaçtır?",
          "x and y are acute angles with cos x = {b1}/{c1} and cos y = {b2}/{c2}. What is cos(x − y)?",
          "x und y sind spitze Winkel mit cos x = {b1}/{c1} und cos y = {b2}/{c2}. Wie groß ist cos(x − y)?"),
        S(["sin x = {a1}/{c1}, sin y = {a2}/{c2}.", "cos(x − y) = cos x · cos y + sin x · sin y (farkta işaret +).", "= ({=b1*b2} + {=a1*a2}) / {=c1*c2} = {=b1*b2+a1*a2}/{=c1*c2}."],
          ["sin x = {a1}/{c1}, sin y = {a2}/{c2}.", "cos(x − y) = cos x · cos y + sin x · sin y (plus sign for a difference).", "= ({=b1*b2} + {=a1*a2}) / {=c1*c2} = {=b1*b2+a1*a2}/{=c1*c2}."],
          ["sin x = {a1}/{c1}, sin y = {a2}/{c2}.", "cos(x − y) = cos x · cos y + sin x · sin y (bei der Differenz ein Plus).", "= ({=b1*b2} + {=a1*a2}) / {=c1*c2} = {=b1*b2+a1*a2}/{=c1*c2}."])),
      K({ m: { min: 1, max: 6 }, n: { min: 1, max: 6 }, x: "(m + n) / (1 - m * n)", d1: "(m + n) / (1 + m * n)", d2: "(m - n) / (1 + m * n)", d3: "m + n", d4: "0 - x" },
        ["m < n", "m * n != 1"],
        T("tan x = {m} ve tan y = {n} olduğuna göre tan(x + y) kaçtır?",
          "tan x = {m} and tan y = {n}. What is tan(x + y)?",
          "tan x = {m} und tan y = {n}. Wie groß ist tan(x + y)?"),
        S(["tan(x + y) = (tan x + tan y) / (1 − tan x · tan y).", "= ({m} + {n}) / (1 − {=m*n}) = {=m+n}/{=1-m*n}.", "{x}. (Sık hata: paydada + almak.)"],
          ["tan(x + y) = (tan x + tan y) / (1 − tan x · tan y).", "= ({m} + {n}) / (1 − {=m*n}) = {=m+n}/{=1-m*n}.", "{x}. (Common mistake: using + in the denominator.)"],
          ["tan(x + y) = (tan x + tan y) / (1 − tan x · tan y).", "= ({m} + {n}) / (1 − {=m*n}) = {=m+n}/{=1-m*n}.", "{x}. (Häufiger Fehler: im Nenner + nehmen.)"])),
      K(Object.assign({ w: { min: 1, max: 6 }, t: { min: 1, max: 5 }, T2: "pick(w, 30, 90, 150, 210, 270, 330)", X: "5 * t", Y: "T2 - X", x: "pick(w, 0.5, 1, 0.5, -0.5, -1, -0.5)" }, BES),
        [],
        T("sin {X}° · cos {Y}° + cos {X}° · sin {Y}° ifadesinin değeri kaçtır?",
          "What is the value of sin {X}° · cos {Y}° + cos {X}° · sin {Y}°?",
          "Welchen Wert hat sin {X}° · cos {Y}° + cos {X}° · sin {Y}°?"),
        S(["Bu, sin(a + b) açılımıdır: sin a · cos b + cos a · sin b = sin(a + b).", "sin({X}° + {Y}°) = sin {T2}°.", "sin {T2}° = {x}."],
          ["This is the expansion of sin(a + b): sin a · cos b + cos a · sin b = sin(a + b).", "sin({X}° + {Y}°) = sin {T2}°.", "sin {T2}° = {x}."],
          ["Das ist die Entwicklung von sin(a + b): sin a · cos b + cos a · sin b = sin(a + b).", "sin({X}° + {Y}°) = sin {T2}°.", "sin {T2}° = {x}."])),
      K({ q: { min: 5, max: 13 }, p: { min: 1, max: 12 }, r: { min: 1, max: 12 }, x: "(p + r) / (2 * q)", d1: "(p - r) / (2 * q)", d2: "(p + r) / q", d3: "(p * r) / (q * q)", d4: "(r - p) / (2 * q)" },
        ["p < q", "r < q", "p != r", "gcd(p, q) == 1", "gcd(r, q) == 1"],
        T("sin(x + y) = {p}/{q} ve sin(x − y) = {r}/{q} olduğuna göre sin x · cos y kaçtır?",
          "sin(x + y) = {p}/{q} and sin(x − y) = {r}/{q}. What is sin x · cos y?",
          "sin(x + y) = {p}/{q} und sin(x − y) = {r}/{q}. Wie groß ist sin x · cos y?"),
        S(["sin(x + y) = sin x cos y + cos x sin y; sin(x − y) = sin x cos y − cos x sin y.", "Toplayınca: 2 sin x cos y = {p}/{q} + {r}/{q} = {=p+r}/{q}.", "sin x · cos y = {x}."],
          ["sin(x + y) = sin x cos y + cos x sin y; sin(x − y) = sin x cos y − cos x sin y.", "Adding: 2 sin x cos y = {p}/{q} + {r}/{q} = {=p+r}/{q}.", "sin x · cos y = {x}."],
          ["sin(x + y) = sin x cos y + cos x sin y; sin(x − y) = sin x cos y − cos x sin y.", "Addieren: 2 sin x cos y = {p}/{q} + {r}/{q} = {=p+r}/{q}.", "sin x · cos y = {x}."])),
    ],
  });

  // ---------- 2) Orta: iki kat açı formülleri ----------
  add({
    id: "mat-ayt-trig-iki-kat", level: 2, grade: 11, // Maarif 12. sınıf programında yok: 12. sınıf listesine girmez, yalnız AYT
    ...K({ u: { min: 1, max: 5 }, a: "pick(u, 3, 5, 8, 7, 20)", b: "pick(u, 4, 12, 15, 24, 21)", c: "pick(u, 5, 13, 17, 25, 29)", x: "2 * a * b / (c * c)", d1: "2 * a / c", d2: "a * b / (c * c)", d3: "(b * b - a * a) / (c * c)", d4: "2 * b / c" },
      [],
      T("x dar açı ve sin x = {a}/{c} olduğuna göre sin 2x kaçtır?",
        "x is an acute angle with sin x = {a}/{c}. What is sin 2x?",
        "x ist ein spitzer Winkel mit sin x = {a}/{c}. Wie groß ist sin 2x?"),
      S(["cos x = {b}/{c} (dik üçgenden, dar açıda pozitif).", "sin 2x = 2 sin x cos x = 2 · ({a}/{c}) · ({b}/{c}).", "= {=2*a*b}/{=c*c}. (Sık hata: sin 2x = 2 sin x sanmak.)"],
        ["cos x = {b}/{c} (from the right triangle, positive for acute x).", "sin 2x = 2 sin x cos x = 2 · ({a}/{c}) · ({b}/{c}).", "= {=2*a*b}/{=c*c}. (Common mistake: taking sin 2x = 2 sin x.)"],
        ["cos x = {b}/{c} (aus dem rechtwinkligen Dreieck, für spitze x positiv).", "sin 2x = 2 sin x cos x = 2 · ({a}/{c}) · ({b}/{c}).", "= {=2*a*b}/{=c*c}. (Häufiger Fehler: sin 2x = 2 sin x annehmen.)"])),
    // Kurgular: sin 2x, cos 2x, tan 2x, sin x − cos x'ten sin 2x, cos²x − sin²x özel açıda
    scenarios: [
      {},
      K({ u: { min: 1, max: 5 }, a: "pick(u, 3, 5, 8, 7, 20)", b: "pick(u, 4, 12, 15, 24, 21)", c: "pick(u, 5, 13, 17, 25, 29)", x: "(b * b - a * a) / (c * c)", d1: "(a * a - b * b) / (c * c)", d2: "2 * a * b / (c * c)", d3: "2 * b / c", d4: "(b - a) / c" },
        [],
        T("x dar açı ve cos x = {b}/{c} olduğuna göre cos 2x kaçtır?",
          "x is an acute angle with cos x = {b}/{c}. What is cos 2x?",
          "x ist ein spitzer Winkel mit cos x = {b}/{c}. Wie groß ist cos 2x?"),
        S(["cos 2x = cos<sup>2</sup>x − sin<sup>2</sup>x = 2cos<sup>2</sup>x − 1.", "2 · {=b*b}/{=c*c} − 1 = ({=2*b*b} − {=c*c}) / {=c*c}.", "= {=b*b-a*a}/{=c*c}."],
          ["cos 2x = cos<sup>2</sup>x − sin<sup>2</sup>x = 2cos<sup>2</sup>x − 1.", "2 · {=b*b}/{=c*c} − 1 = ({=2*b*b} − {=c*c}) / {=c*c}.", "= {=b*b-a*a}/{=c*c}."],
          ["cos 2x = cos<sup>2</sup>x − sin<sup>2</sup>x = 2cos<sup>2</sup>x − 1.", "2 · {=b*b}/{=c*c} − 1 = ({=2*b*b} − {=c*c}) / {=c*c}.", "= {=b*b-a*a}/{=c*c}."])),
      K({ m: { min: 2, max: 9 }, x: "2 * m / (1 - m * m)", d1: "2 * m", d2: "2 * m / (1 + m * m)", d3: "m * m", d4: "0 - x" },
        [],
        T("tan x = {m} olduğuna göre tan 2x kaçtır?",
          "tan x = {m}. What is tan 2x?",
          "tan x = {m}. Wie groß ist tan 2x?"),
        S(["tan 2x = 2 tan x / (1 − tan<sup>2</sup>x).", "= 2 · {m} / (1 − {=m*m}) = {=2*m}/{=1-m*m}.", "{x}."],
          ["tan 2x = 2 tan x / (1 − tan<sup>2</sup>x).", "= 2 · {m} / (1 − {=m*m}) = {=2*m}/{=1-m*m}.", "{x}."],
          ["tan 2x = 2 tan x / (1 − tan<sup>2</sup>x).", "= 2 · {m} / (1 − {=m*m}) = {=2*m}/{=1-m*m}.", "{x}."])),
      K({ k: { min: 2, max: 9 }, x: "1 - 1 / (k * k)", d1: "1 / (k * k)", d2: "1 + 1 / (k * k)", d3: "1 / (k * k) - 1", d4: "2 / k" },
        ["d4 != x"],
        T("sin x − cos x = 1/{k} olduğuna göre sin 2x kaçtır?",
          "sin x − cos x = 1/{k}. What is sin 2x?",
          "sin x − cos x = 1/{k}. Wie groß ist sin 2x?"),
        S(["Kare alınır: sin<sup>2</sup>x − 2 sin x cos x + cos<sup>2</sup>x = 1/{=k*k}.", "1 − sin 2x = 1/{=k*k}.", "sin 2x = 1 − 1/{=k*k} = {x}."],
          ["Square both sides: sin<sup>2</sup>x − 2 sin x cos x + cos<sup>2</sup>x = 1/{=k*k}.", "1 − sin 2x = 1/{=k*k}.", "sin 2x = 1 − 1/{=k*k} = {x}."],
          ["Beide Seiten quadrieren: sin<sup>2</sup>x − 2 sin x cos x + cos<sup>2</sup>x = 1/{=k*k}.", "1 − sin 2x = 1/{=k*k}.", "sin 2x = 1 − 1/{=k*k} = {x}."])),
      K(Object.assign({ w: { min: 1, max: 5 }, A: "pick(w, 30, 60, 90, 120, 150)", A2: "2 * A", x: "pick(w, 0.5, -0.5, -1, -0.5, 0.5)" }, BES),
        [],
        T("cos<sup>2</sup> {A}° − sin<sup>2</sup> {A}° ifadesinin değeri kaçtır?",
          "What is the value of cos<sup>2</sup> {A}° − sin<sup>2</sup> {A}°?",
          "Welchen Wert hat cos<sup>2</sup> {A}° − sin<sup>2</sup> {A}°?"),
        S(["cos<sup>2</sup>a − sin<sup>2</sup>a = cos 2a.", "cos<sup>2</sup> {A}° − sin<sup>2</sup> {A}° = cos {A2}°.", "cos {A2}° = {x}."],
          ["cos<sup>2</sup>a − sin<sup>2</sup>a = cos 2a.", "cos<sup>2</sup> {A}° − sin<sup>2</sup> {A}° = cos {A2}°.", "cos {A2}° = {x}."],
          ["cos<sup>2</sup>a − sin<sup>2</sup>a = cos 2a.", "cos<sup>2</sup> {A}° − sin<sup>2</sup> {A}° = cos {A2}°.", "cos {A2}° = {x}."])),
    ],
  });
})();
