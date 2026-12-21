// MATEMATİK · AYT analitik geometri — doğrunun denklemi, noktanın doğruya uzaklığı, çemberin denklemi, dönüşümler (#238).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız AYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-analitik2.js bağımsız olarak (noktaları ve doğruları koordinatlarla dönüştürüp, uzaklıkları
// Math.hypot ile, kesişimleri doğrusal denklem çözerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-analitik", grade: 11, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const KS = { kesir: true };
  // Bu dosyada koordinat sorularında ters işaretli çeldiriciler (yansımada işaret hatası) bilinçli olarak tutulur.
  // normal vektörü tam sayı uzunluklu doğrular: (A, B, N) üçlüleri
  const NV = { u: { min: 1, max: 4 }, A: "pick(u, 3, 5, 6, 8)", B: "pick(u, 4, 12, 8, 15)", N: "pick(u, 5, 13, 10, 17)" };
  const SG = (v, t) => `{if:${v}>=0|+ {${v}}${t}|− {=0-${v}}${t}}`;

  // ---------- 1) Orta: doğrunun denklemi ----------
  add({
    id: "mat-ayt-dogru-denklem", level: 2,
    ...K({ x1: { min: -6, max: 6 }, y1: { min: -6, max: 6 }, dd: { min: 1, max: 4 }, m: { min: -3, max: 3 }, x2: "x1 + dd", y2: "y1 + m * dd", x: "y1 - m * x1", d1: "m", d2: "y1 + m * x1", d3: "0 - x", d4: "x + m" },
      ["m != 0", "x != 0"],
      T("A({x1}, {y1}) ve B({x2}, {y2}) noktalarından geçen doğrunun y eksenini kestiği noktanın ordinatı kaçtır?",
        "What is the y-coordinate of the point where the line through A({x1}, {y1}) and B({x2}, {y2}) meets the y-axis?",
        "Welche y-Koordinate hat der Schnittpunkt der Geraden durch A({x1}, {y1}) und B({x2}, {y2}) mit der y-Achse?"),
      S(["Eğim m = ({y2} − ({y1})) / ({x2} − ({x1})) = {m}.", "y − ({y1}) = {m}(x − ({x1})); x = 0 yazılır.", "y = {y1} − ({m}) · ({x1}) = {x}."],
        ["Slope m = ({y2} − ({y1})) / ({x2} − ({x1})) = {m}.", "y − ({y1}) = {m}(x − ({x1})); put x = 0.", "y = {y1} − ({m}) · ({x1}) = {x}."],
        ["Steigung m = ({y2} − ({y1})) / ({x2} − ({x1})) = {m}.", "y − ({y1}) = {m}(x − ({x1})); x = 0 einsetzen.", "y = {y1} − ({m}) · ({x1}) = {x}."])),
    // Kurgular: iki noktadan y-kesişimi, eksenlerle oluşan üçgenin alanı, dik doğrunun kesişimi, paralellik koşulu, x eksenini kestiği yer
    scenarios: [
      {},
      K({ p: { min: 2, max: 12 }, q: { min: 2, max: 12 }, P: "p * q", x: "p * q / 2", d1: "p * q", d2: "p + q", d3: "(p + q) / 2", d4: "p * q / 4" },
        ["p != q", "gcd(p, q) == 1"],
        T("{q}x + {p}y = {P} doğrusu ile koordinat eksenleri arasında kalan üçgensel bölgenin alanı kaç birimkaredir?",
          "What is the area of the triangle bounded by the line {q}x + {p}y = {P} and the coordinate axes?",
          "Wie groß ist die Fläche des Dreiecks zwischen der Geraden {q}x + {p}y = {P} und den Koordinatenachsen?"),
        S(["Her iki taraf {P} sayısına bölünce eksen kesim biçimi: x/{p} + y/{q} = 1.", "Doğru x eksenini {p}, y eksenini {q} noktasında keser.", "Alan = {p} · {q} / 2 = {x}."],
          ["Divide by {P} to get intercept form: x/{p} + y/{q} = 1.", "The line meets the x-axis at {p} and the y-axis at {q}.", "Area = {p} · {q} / 2 = {x}."],
          ["Teilen durch {P} ergibt die Achsenabschnittsform: x/{p} + y/{q} = 1.", "Die Gerade schneidet die x-Achse bei {p} und die y-Achse bei {q}.", "Fläche = {p} · {q} / 2 = {x}."]),
        KS),
      K({ m: { min: -4, max: 4 }, c: { min: -9, max: 9 }, x0: { min: -6, max: 6 }, y0: { min: -6, max: 6 }, x: "y0 + x0 / m", d1: "y0 - x0 / m", d2: "y0 - m * x0", d3: "0 - 1 / m", d4: "y0 + m * x0" },
        ["m != 0", "abs(m) != 1", "x0 != 0", "c != 0"],
        T("y = {m}x " + SG("c", "") + " doğrusuna dik olan ve P({x0}, {y0}) noktasından geçen doğrunun y eksenini kestiği noktanın ordinatı kaçtır?",
          "A line is perpendicular to y = {m}x " + SG("c", "") + " and passes through P({x0}, {y0}). What is the y-coordinate of the point where it meets the y-axis?",
          "Eine Gerade steht senkrecht auf y = {m}x " + SG("c", "") + " und geht durch P({x0}, {y0}). Welche y-Koordinate hat ihr Schnittpunkt mit der y-Achse?"),
        S(["Dik doğruların eğimleri çarpımı −1: yeni eğim −1/{m}.", "y − ({y0}) = (−1/{m})(x − ({x0})); x = 0 yazılır.", "y = {y0} + {x0}/{m} = {x}."],
          ["Perpendicular slopes multiply to −1: the new slope is −1/{m}.", "y − ({y0}) = (−1/{m})(x − ({x0})); put x = 0.", "y = {y0} + {x0}/{m} = {x}."],
          ["Senkrechte Steigungen haben das Produkt −1: neue Steigung −1/{m}.", "y − ({y0}) = (−1/{m})(x − ({x0})); x = 0 einsetzen.", "y = {y0} + {x0}/{m} = {x}."]),
        KS),
      K({ m: { min: -6, max: 9 }, p: { min: 1, max: 5 }, c: { min: -9, max: 9 }, x: "m + p", d1: "m - p", d2: "m", d3: "p - m", d4: "m * p" },
        ["m != 0", "c != 0", "m + p != 0", "abs(m) != 1"],
        T("y = (k − {p})x + 3 ve y = {m}x " + SG("c", "") + " doğruları paralel olduğuna göre k kaçtır?",
          "The lines y = (k − {p})x + 3 and y = {m}x " + SG("c", "") + " are parallel. What is k?",
          "Die Geraden y = (k − {p})x + 3 und y = {m}x " + SG("c", "") + " sind parallel. Wie groß ist k?"),
        S(["Paralel doğruların eğimleri eşittir.", "k − {p} = {m}.", "k = {x}."],
          ["Parallel lines have equal slopes.", "k − {p} = {m}.", "k = {x}."],
          ["Parallele Geraden haben gleiche Steigungen.", "k − {p} = {m}.", "k = {x}."])),
      K({ m: { min: -5, max: 5 }, x0: { min: -6, max: 6 }, y0: { min: -9, max: 9 }, x: "x0 - y0 / m", d1: "x0 + y0 / m", d2: "y0 - m * x0", d3: "0 - y0 / m", d4: "x0 - m * y0" },
        ["m != 0", "y0 != 0", "x0 != 0", "abs(m) != 1"],
        T("Eğimi {m} olan ve A({x0}, {y0}) noktasından geçen doğru x eksenini hangi apsisli noktada keser?",
          "A line with slope {m} passes through A({x0}, {y0}). At which x-coordinate does it meet the x-axis?",
          "Eine Gerade mit Steigung {m} geht durch A({x0}, {y0}). Bei welcher x-Koordinate schneidet sie die x-Achse?"),
        S(["y − ({y0}) = {m}(x − ({x0})).", "y = 0: −({y0}) = {m}(x − ({x0})) ⇒ x = {x0} − ({y0})/{m}.", "x = {x}."],
          ["y − ({y0}) = {m}(x − ({x0})).", "y = 0: −({y0}) = {m}(x − ({x0})) ⇒ x = {x0} − ({y0})/{m}.", "x = {x}."],
          ["y − ({y0}) = {m}(x − ({x0})).", "y = 0: −({y0}) = {m}(x − ({x0})) ⇒ x = {x0} − ({y0})/{m}.", "x = {x}."]),
        KS),
    ],
  });

  // ---------- 2) Orta: noktanın doğruya uzaklığı ----------
  add({
    id: "mat-ayt-nokta-dogru-uzaklik", level: 2, celdiriciIsaret: true,
    ...K(Object.assign({}, NV, { x0: { min: -6, max: 6 }, y0: { min: -6, max: 6 }, C: { min: -30, max: 30 }, V: "A * x0 + B * y0 + C", x: "abs(V) / N", d1: "abs(V)", d2: "abs(V) / (A + B)", d3: "abs(A * x0 + B * y0) / N", d4: "abs(V) / (N * N)" }),
      ["V != 0", "C != 0"],
      T("P({x0}, {y0}) noktasının {A}x + {B}y " + SG("C", "") + " = 0 doğrusuna uzaklığı kaç birimdir?",
        "What is the distance from P({x0}, {y0}) to the line {A}x + {B}y " + SG("C", "") + " = 0?",
        "Wie groß ist der Abstand von P({x0}, {y0}) zur Geraden {A}x + {B}y " + SG("C", "") + " = 0?"),
      S(["Uzaklık = |Ax<sub>0</sub> + By<sub>0</sub> + C| / √(A<sup>2</sup> + B<sup>2</sup>).", "|{A} · ({x0}) + {B} · ({y0}) + ({C})| = {=abs(V)}; √({=A*A} + {=B*B}) = {N}.", "{=abs(V)}/{N} = {x}."],
        ["Distance = |Ax<sub>0</sub> + By<sub>0</sub> + C| / √(A<sup>2</sup> + B<sup>2</sup>).", "|{A} · ({x0}) + {B} · ({y0}) + ({C})| = {=abs(V)}; √({=A*A} + {=B*B}) = {N}.", "{=abs(V)}/{N} = {x}."],
        ["Abstand = |Ax<sub>0</sub> + By<sub>0</sub> + C| / √(A<sup>2</sup> + B<sup>2</sup>).", "|{A} · ({x0}) + {B} · ({y0}) + ({C})| = {=abs(V)}; √({=A*A} + {=B*B}) = {N}.", "{=abs(V)}/{N} = {x}."]),
      KS),
    // Kurgular: noktadan doğruya, paralel doğrular arası, başlangıç noktasından, teğet çemberin yarıçapı, uzaklıktan sabit terim
    scenarios: [
      {},
      K(Object.assign({}, NV, { C1: { min: -30, max: 30 }, C2: { min: -30, max: 30 }, x: "abs(C1 - C2) / N", d1: "abs(C1 - C2)", d2: "abs(C1 + C2) / N", d3: "abs(C1 - C2) / (A + B)", d4: "(abs(C1) + abs(C2)) / N + 1" }),
        ["C1 != C2", "C1 != 0", "C2 != 0", "C1 + C2 != 0"],
        T("{A}x + {B}y " + SG("C1", "") + " = 0 ve {A}x + {B}y " + SG("C2", "") + " = 0 paralel doğruları arasındaki uzaklık kaç birimdir?",
          "What is the distance between the parallel lines {A}x + {B}y " + SG("C1", "") + " = 0 and {A}x + {B}y " + SG("C2", "") + " = 0?",
          "Wie groß ist der Abstand der parallelen Geraden {A}x + {B}y " + SG("C1", "") + " = 0 und {A}x + {B}y " + SG("C2", "") + " = 0?"),
        S(["Paralel doğrular arası uzaklık = |C<sub>1</sub> − C<sub>2</sub>| / √(A<sup>2</sup> + B<sup>2</sup>).", "|{C1} − ({C2})| = {=abs(C1-C2)}; √({=A*A} + {=B*B}) = {N}.", "{x}."],
          ["Distance between parallel lines = |C<sub>1</sub> − C<sub>2</sub>| / √(A<sup>2</sup> + B<sup>2</sup>).", "|{C1} − ({C2})| = {=abs(C1-C2)}; √({=A*A} + {=B*B}) = {N}.", "{x}."],
          ["Abstand paralleler Geraden = |C<sub>1</sub> − C<sub>2</sub>| / √(A<sup>2</sup> + B<sup>2</sup>).", "|{C1} − ({C2})| = {=abs(C1-C2)}; √({=A*A} + {=B*B}) = {N}.", "{x}."]),
        KS),
      K(Object.assign({}, NV, { t: { min: 1, max: 6 }, s: { values: [1, -1] }, C: "s * t * N", x: "t", d1: "t * N", d2: "t * N / (A + B)", d3: "t + 1", d4: "N" }),
        ["d4 != x"],
        T("{A}x + {B}y " + SG("C", "") + " = 0 doğrusunun başlangıç noktasına (orijine) uzaklığı kaç birimdir?",
          "What is the distance from the origin to the line {A}x + {B}y " + SG("C", "") + " = 0?",
          "Wie groß ist der Abstand des Ursprungs von der Geraden {A}x + {B}y " + SG("C", "") + " = 0?"),
        S(["Orijin için x<sub>0</sub> = y<sub>0</sub> = 0: uzaklık |C| / √(A<sup>2</sup> + B<sup>2</sup>).", "|{C}| / √({=A*A} + {=B*B}) = {=abs(C)}/{N}.", "{x}."],
          ["At the origin x<sub>0</sub> = y<sub>0</sub> = 0: distance |C| / √(A<sup>2</sup> + B<sup>2</sup>).", "|{C}| / √({=A*A} + {=B*B}) = {=abs(C)}/{N}.", "{x}."],
          ["Im Ursprung x<sub>0</sub> = y<sub>0</sub> = 0: Abstand |C| / √(A<sup>2</sup> + B<sup>2</sup>).", "|{C}| / √({=A*A} + {=B*B}) = {=abs(C)}/{N}.", "{x}."])),
      K(Object.assign({}, NV, { x0: { min: -6, max: 6 }, y0: { min: -6, max: 6 }, t: { min: 1, max: 5 }, C: "t * N - A * x0 - B * y0", x: "t", d1: "t * N", d2: "t * t", d3: "2 * t", d4: "t + N" }),
        ["C != 0", "d2 != x", "d3 != x"],
        T("Merkezi M({x0}, {y0}) olan bir çember {A}x + {B}y " + SG("C", "") + " = 0 doğrusuna teğettir. Çemberin yarıçapı kaç birimdir?",
          "A circle with centre M({x0}, {y0}) is tangent to the line {A}x + {B}y " + SG("C", "") + " = 0. What is its radius?",
          "Ein Kreis mit Mittelpunkt M({x0}, {y0}) berührt die Gerade {A}x + {B}y " + SG("C", "") + " = 0. Wie groß ist sein Radius?"),
        S(["Teğet doğru, merkezden yarıçap kadar uzaktadır: r = merkezin doğruya uzaklığı.", "r = |{A} · ({x0}) + {B} · ({y0}) + ({C})| / {N} = {=t*N}/{N}.", "r = {x}."],
          ["A tangent line is one radius away from the centre: r = distance from the centre to the line.", "r = |{A} · ({x0}) + {B} · ({y0}) + ({C})| / {N} = {=t*N}/{N}.", "r = {x}."],
          ["Eine Tangente hat vom Mittelpunkt den Abstand r: r = Abstand des Mittelpunkts zur Geraden.", "r = |{A} · ({x0}) + {B} · ({y0}) + ({C})| / {N} = {=t*N}/{N}.", "r = {x}."])),
      K(Object.assign({}, NV, { x0: { min: -5, max: 5 }, y0: { min: -5, max: 5 }, t: { min: 1, max: 4 }, P0: "A * x0 + B * y0", x: "t * N - P0", d1: "t * N + P0", d2: "t - P0", d3: "0 - t * N - P0", d4: "t * N" }),
        ["x > 0", "0 - t * N - P0 < 0", "P0 != 0"],
        T("P({x0}, {y0}) noktasının {A}x + {B}y + c = 0 doğrusuna uzaklığı {t} birimdir. c'nin pozitif değeri kaçtır?",
          "The distance from P({x0}, {y0}) to the line {A}x + {B}y + c = 0 is {t}. What is the positive value of c?",
          "Der Abstand von P({x0}, {y0}) zur Geraden {A}x + {B}y + c = 0 beträgt {t}. Wie groß ist der positive Wert von c?"),
        S(["|{A} · ({x0}) + {B} · ({y0}) + c| / {N} = {t} ⇒ |{P0} + c| = {=t*N}.", "{P0} + c = {=t*N} ya da {P0} + c = −{=t*N}.", "c = {x} ya da c = {=0-t*N-P0}; pozitif olan {x}."],
          ["|{A} · ({x0}) + {B} · ({y0}) + c| / {N} = {t} ⇒ |{P0} + c| = {=t*N}.", "{P0} + c = {=t*N} or {P0} + c = −{=t*N}.", "c = {x} or c = {=0-t*N-P0}; the positive one is {x}."],
          ["|{A} · ({x0}) + {B} · ({y0}) + c| / {N} = {t} ⇒ |{P0} + c| = {=t*N}.", "{P0} + c = {=t*N} oder {P0} + c = −{=t*N}.", "c = {x} oder c = {=0-t*N-P0}; positiv ist {x}."])),
    ],
  });

  // ---------- 3) Orta: çemberin denklemi ----------
  add({
    id: "mat-ayt-cember-denklem", level: 2,
    ...K({ a: { min: -6, max: 6 }, b: { min: -6, max: 6 }, r: { min: 1, max: 9 }, D: "0 - 2 * a", E: "0 - 2 * b", F: "a * a + b * b - r * r", x: "r", d1: "r * r", d2: "abs(F)", d3: "abs(a) + abs(b)", d4: "r + 1" },
      ["a != 0", "b != 0", "F != 0", "d2 != x"],
      T("x<sup>2</sup> + y<sup>2</sup> " + SG("D", "x") + " " + SG("E", "y") + " " + SG("F", "") + " = 0 çemberinin yarıçapı kaç birimdir?",
        "What is the radius of the circle x<sup>2</sup> + y<sup>2</sup> " + SG("D", "x") + " " + SG("E", "y") + " " + SG("F", "") + " = 0?",
        "Wie groß ist der Radius des Kreises x<sup>2</sup> + y<sup>2</sup> " + SG("D", "x") + " " + SG("E", "y") + " " + SG("F", "") + " = 0?"),
      S(["Kareye tamamlanınca merkez (−D/2, −E/2) = ({a}, {b}) bulunur.", "r<sup>2</sup> = ({a})<sup>2</sup> + ({b})<sup>2</sup> − ({F}) = {=r*r}.", "r = {x}."],
        ["Complete the squares: the centre is (−D/2, −E/2) = ({a}, {b}).", "r<sup>2</sup> = ({a})<sup>2</sup> + ({b})<sup>2</sup> − ({F}) = {=r*r}.", "r = {x}."],
        ["Quadratische Ergänzung: Mittelpunkt (−D/2, −E/2) = ({a}, {b}).", "r<sup>2</sup> = ({a})<sup>2</sup> + ({b})<sup>2</sup> − ({F}) = {=r*r}.", "r = {x}."])),
    // Kurgular: genel denklemden yarıçap, merkezin koordinatları toplamı, merkez ve noktadan yarıçap, x eksenine teğet çemberde sabit, çember üzerindeki noktalar
    scenarios: [
      {},
      K({ a: { min: -7, max: 7 }, b: { min: -7, max: 7 }, F: { min: -20, max: 5 }, D: "0 - 2 * a", E: "0 - 2 * b", x: "a + b", d1: "0 - a - b", d2: "D + E", d3: "a - b", d4: "(D + E) / 4" },
        ["a != 0", "b != 0", "a * a + b * b - F > 0", "a + b != 0", "F != 0"],
        T("x<sup>2</sup> + y<sup>2</sup> " + SG("D", "x") + " " + SG("E", "y") + " " + SG("F", "") + " = 0 çemberinin merkezinin koordinatları toplamı kaçtır?",
          "What is the sum of the coordinates of the centre of x<sup>2</sup> + y<sup>2</sup> " + SG("D", "x") + " " + SG("E", "y") + " " + SG("F", "") + " = 0?",
          "Wie groß ist die Summe der Koordinaten des Mittelpunkts von x<sup>2</sup> + y<sup>2</sup> " + SG("D", "x") + " " + SG("E", "y") + " " + SG("F", "") + " = 0?"),
        S(["x<sup>2</sup> + y<sup>2</sup> + Dx + Ey + F = 0 çemberinin merkezi (−D/2, −E/2).", "Merkez ({a}, {b}).", "Toplam {x}. (Sık hata: işaret değiştirmeyi unutmak.)"],
          ["The centre of x<sup>2</sup> + y<sup>2</sup> + Dx + Ey + F = 0 is (−D/2, −E/2).", "Centre ({a}, {b}).", "Sum {x}. (Common mistake: forgetting to change the sign.)"],
          ["Der Mittelpunkt von x<sup>2</sup> + y<sup>2</sup> + Dx + Ey + F = 0 ist (−D/2, −E/2).", "Mittelpunkt ({a}, {b}).", "Summe {x}. (Häufiger Fehler: Vorzeichenwechsel vergessen.)"])),
      K({ a: { min: -5, max: 5 }, b: { min: -5, max: 5 }, u: { min: 1, max: 4 }, p: "pick(u, 3, 5, 6, 8)", q: "pick(u, 4, 12, 8, 15)", x: "pick(u, 5, 13, 10, 17)", X1: "a + p", Y1: "b + q", d1: "x * x", d2: "p + q", d3: "x - 1", d4: "x + 2" },
        [],
        T("Merkezi M({a}, {b}) olan çember P({X1}, {Y1}) noktasından geçiyor. Çemberin yarıçapı kaç birimdir?",
          "A circle with centre M({a}, {b}) passes through P({X1}, {Y1}). What is its radius?",
          "Ein Kreis mit Mittelpunkt M({a}, {b}) geht durch P({X1}, {Y1}). Wie groß ist sein Radius?"),
        S(["Yarıçap |MP|'dir.", "|MP| = √({p}<sup>2</sup> + {q}<sup>2</sup>) = √{=x*x}.", "r = {x}."],
          ["The radius is |MP|.", "|MP| = √({p}<sup>2</sup> + {q}<sup>2</sup>) = √{=x*x}.", "r = {x}."],
          ["Der Radius ist |MP|.", "|MP| = √({p}<sup>2</sup> + {q}<sup>2</sup>) = √{=x*x}.", "r = {x}."])),
      K({ a: { min: -8, max: 8 }, b: { min: -8, max: 8 }, x: "a * a", d1: "b * b", d2: "a * a + b * b", d3: "a * a - b * b", d4: "2 * a" },
        ["a != 0", "b != 0", "abs(a) != abs(b)"],
        T("Merkezi M({a}, {b}) olan ve x eksenine teğet olan çemberin denklemi x<sup>2</sup> + y<sup>2</sup> + Dx + Ey + F = 0 biçiminde yazılırsa F kaçtır?",
          "The circle with centre M({a}, {b}) is tangent to the x-axis. Written as x<sup>2</sup> + y<sup>2</sup> + Dx + Ey + F = 0, what is F?",
          "Der Kreis mit Mittelpunkt M({a}, {b}) berührt die x-Achse. In der Form x<sup>2</sup> + y<sup>2</sup> + Dx + Ey + F = 0: Wie groß ist F?"),
        S(["x eksenine teğet çemberde yarıçap, merkezin x eksenine uzaklığıdır: r = |{b}|.", "(x − ({a}))<sup>2</sup> + (y − ({b}))<sup>2</sup> = {=b*b}; açınca sabit terim {=a*a} + {=b*b} − {=b*b}.", "F = {x}."],
          ["For a circle tangent to the x-axis, r is the distance from the centre to the x-axis: r = |{b}|.", "(x − ({a}))<sup>2</sup> + (y − ({b}))<sup>2</sup> = {=b*b}; expanding, the constant is {=a*a} + {=b*b} − {=b*b}.", "F = {x}."],
          ["Berührt der Kreis die x-Achse, ist r der Abstand des Mittelpunkts zur x-Achse: r = |{b}|.", "(x − ({a}))<sup>2</sup> + (y − ({b}))<sup>2</sup> = {=b*b}; ausmultipliziert ist das absolute Glied {=a*a} + {=b*b} − {=b*b}.", "F = {x}."])),
      K({ a: { min: -6, max: 6 }, b: { min: -6, max: 6 }, u: { min: 1, max: 4 }, p: "pick(u, 3, 5, 6, 8)", q: "pick(u, 4, 12, 8, 15)", r: "pick(u, 5, 13, 10, 17)", Y0: "b + q", R2: "r * r", x: "2 * a", d1: "a", d2: "2 * p", d3: "a + p", d4: "0 - 2 * a" },
        ["a != 0"],
        T("Merkezi M({a}, {b}) ve yarıçapı {r} olan çember üzerindeki P(k, {Y0}) noktaları için k'nin alabileceği değerlerin toplamı kaçtır?",
          "Points P(k, {Y0}) lie on the circle with centre M({a}, {b}) and radius {r}. What is the sum of the possible values of k?",
          "Punkte P(k, {Y0}) liegen auf dem Kreis mit Mittelpunkt M({a}, {b}) und Radius {r}. Wie groß ist die Summe der möglichen Werte von k?"),
        S(["(k − ({a}))<sup>2</sup> + ({Y0} − ({b}))<sup>2</sup> = {R2} ⇒ (k − ({a}))<sup>2</sup> = {=R2-q*q}.", "k − ({a}) = ±{p}: k = {=a+p} ya da k = {=a-p}.", "Toplam {x} (iki nokta merkezden geçen düşey doğruya göre simetriktir)."],
          ["(k − ({a}))<sup>2</sup> + ({Y0} − ({b}))<sup>2</sup> = {R2} ⇒ (k − ({a}))<sup>2</sup> = {=R2-q*q}.", "k − ({a}) = ±{p}: k = {=a+p} or k = {=a-p}.", "Sum {x} (the two points are symmetric about the vertical line through the centre)."],
          ["(k − ({a}))<sup>2</sup> + ({Y0} − ({b}))<sup>2</sup> = {R2} ⇒ (k − ({a}))<sup>2</sup> = {=R2-q*q}.", "k − ({a}) = ±{p}: k = {=a+p} oder k = {=a-p}.", "Summe {x} (die beiden Punkte liegen symmetrisch zur senkrechten Geraden durch den Mittelpunkt)."])),
    ],
  });

  // ---------- 4) Kolay: dönüşüm geometrisi ----------
  add({
    id: "mat-ayt-donusum", level: 1,
    ...K({ a: { min: -8, max: 8 }, b: { min: -8, max: 8 }, p: { min: -5, max: 5 }, q: { min: -5, max: 5 }, x: "(a + p) - (b + q)", d1: "(a + p) + (b + q)", d2: "a - b", d3: "(a - p) - (b - q)", d4: "0 - x" },
      ["a != 0", "b != 0", "p != 0", "q != 0"],
      T("A({a}, {b}) noktası önce (x, y) → (x " + SG("p", "") + ", y " + SG("q", "") + ") ötelemesiyle taşınıyor, sonra x eksenine göre yansıtılıyor. Elde edilen noktanın koordinatları toplamı kaçtır?",
        "A({a}, {b}) is first translated by (x, y) → (x " + SG("p", "") + ", y " + SG("q", "") + ") and then reflected in the x-axis. What is the sum of the coordinates of the image?",
        "A({a}, {b}) wird zuerst durch (x, y) → (x " + SG("p", "") + ", y " + SG("q", "") + ") verschoben und dann an der x-Achse gespiegelt. Wie groß ist die Summe der Koordinaten des Bildpunkts?"),
      S(["Öteleme: ({=a+p}, {=b+q}).", "x eksenine göre yansımada ordinatın işareti değişir: ({=a+p}, {=0-b-q}).", "Toplam {x}."],
        ["Translation: ({=a+p}, {=b+q}).", "Reflection in the x-axis flips the sign of y: ({=a+p}, {=0-b-q}).", "Sum {x}."],
        ["Verschiebung: ({=a+p}, {=b+q}).", "Spiegelung an der x-Achse ändert das Vorzeichen von y: ({=a+p}, {=0-b-q}).", "Summe {x}."])),
    // Kurgular: öteleme + x eksenine yansıma, orijine ve y eksenine yansıma, y = x doğrusuna yansıma ve öteleme, 90° döndürme, x = k doğrusuna yansıma
    scenarios: [
      {},
      K({ a: { min: -9, max: 9 }, b: { min: -9, max: 9 }, x: "a * (0 - b)", d1: "a * b", d2: "a - b", d3: "b - a", d4: "a + b" },
        ["a != 0", "b != 0", "abs(a) != 1", "abs(b) != 1"],
        T("B({a}, {b}) noktası önce orijine göre, sonra y eksenine göre yansıtılıyor. Son noktanın apsisi ile ordinatının çarpımı kaçtır?",
          "B({a}, {b}) is reflected first in the origin and then in the y-axis. What is the product of the image's coordinates?",
          "B({a}, {b}) wird zuerst am Ursprung und dann an der y-Achse gespiegelt. Wie groß ist das Produkt der Koordinaten des Bildpunkts?"),
        S(["Orijine göre yansıma: ({=0-a}, {=0-b}).", "y eksenine göre yansıma apsisin işaretini değiştirir: ({a}, {=0-b}).", "Çarpım {a} · ({=0-b}) = {x}. (Sonuç, x eksenine göre tek yansımayla aynıdır.)"],
          ["Reflection in the origin: ({=0-a}, {=0-b}).", "Reflection in the y-axis flips the sign of x: ({a}, {=0-b}).", "Product {a} · ({=0-b}) = {x}. (Same as a single reflection in the x-axis.)"],
          ["Spiegelung am Ursprung: ({=0-a}, {=0-b}).", "Spiegelung an der y-Achse ändert das Vorzeichen von x: ({a}, {=0-b}).", "Produkt {a} · ({=0-b}) = {x}. (Wie eine einzige Spiegelung an der x-Achse.)"])),
      K({ a: { min: -9, max: 9 }, b: { min: -9, max: 9 }, p: { min: -6, max: 6 }, x: "b + p", d1: "a + p", d2: "b - p", d3: "a - p", d4: "0 - b + p" },
        ["a != b", "p != 0", "a != 0", "b != 0"],
        T("C({a}, {b}) noktasının y = x doğrusuna göre yansıması alınıyor, sonra bulunan noktaya (x, y) → (x " + SG("p", "") + ", y) ötelemesi uygulanıyor. Son noktanın apsisi kaçtır?",
          "C({a}, {b}) is reflected in the line y = x, and the image is then moved by (x, y) → (x " + SG("p", "") + ", y). What is the x-coordinate of the final point?",
          "C({a}, {b}) wird an der Geraden y = x gespiegelt, danach wird (x, y) → (x " + SG("p", "") + ", y) angewendet. Welche x-Koordinate hat der Endpunkt?"),
        S(["y = x doğrusuna göre yansımada koordinatlar yer değiştirir: ({b}, {a}).", "Öteleme apsise {p} ekler: ({=b+p}, {a}).", "Apsis {x}."],
          ["Reflection in y = x swaps the coordinates: ({b}, {a}).", "The translation adds {p} to x: ({=b+p}, {a}).", "x-coordinate {x}."],
          ["Die Spiegelung an y = x vertauscht die Koordinaten: ({b}, {a}).", "Die Verschiebung addiert {p} zu x: ({=b+p}, {a}).", "x-Koordinate {x}."])),
      K({ a: { min: -9, max: 9 }, b: { min: -9, max: 9 }, x: "0 - b - a", d1: "b - a", d2: "a + b", d3: "a - b", d4: "0 - b" },
        ["a != 0", "b != 0", "abs(a) != abs(b)"],
        T("D({a}, {b}) noktası orijin etrafında saat yönünün tersine 90° döndürülüyor. Elde edilen noktanın apsisi ile ordinatının farkı (apsis − ordinat) kaçtır?",
          "D({a}, {b}) is rotated 90° anticlockwise about the origin. What is x-coordinate minus y-coordinate of the image?",
          "D({a}, {b}) wird um 90° gegen den Uhrzeigersinn um den Ursprung gedreht. Wie groß ist x-Koordinate minus y-Koordinate des Bildpunkts?"),
        S(["Saat yönünün tersine 90° döndürme: (x, y) → (−y, x).", "({a}, {b}) → ({=0-b}, {a}).", "{=0-b} − ({a}) = {x}."],
          ["Rotating 90° anticlockwise: (x, y) → (−y, x).", "({a}, {b}) → ({=0-b}, {a}).", "{=0-b} − ({a}) = {x}."],
          ["Drehung um 90° gegen den Uhrzeigersinn: (x, y) → (−y, x).", "({a}, {b}) → ({=0-b}, {a}).", "{=0-b} − ({a}) = {x}."])),
      K({ a: { min: -9, max: 9 }, b: { min: -9, max: 9 }, k: { min: -6, max: 6 }, x: "2 * k - a", d1: "k - a", d2: "2 * k + a", d3: "0 - a", d4: "a - 2 * k" },
        ["k != 0", "a != k", "a != 0", "b != 0"],
        T("E({a}, {b}) noktasının x = {k} doğrusuna göre yansımasının apsisi kaçtır?",
          "What is the x-coordinate of the reflection of E({a}, {b}) in the line x = {k}?",
          "Welche x-Koordinate hat das Spiegelbild von E({a}, {b}) an der Geraden x = {k}?"),
        S(["x = {k} doğrusu, nokta ile görüntüsünün tam ortasındadır.", "({a} + x′) / 2 = {k} ⇒ x′ = 2 · {k} − ({a}).", "x′ = {x}; ordinat {b} olarak kalır."],
          ["The line x = {k} lies exactly halfway between the point and its image.", "({a} + x′) / 2 = {k} ⇒ x′ = 2 · {k} − ({a}).", "x′ = {x}; the y-coordinate stays {b}."],
          ["Die Gerade x = {k} liegt genau in der Mitte zwischen Punkt und Bild.", "({a} + x′) / 2 = {k} ⇒ x′ = 2 · {k} − ({a}).", "x′ = {x}; die y-Koordinate bleibt {b}."])),
    ],
  });
})();
