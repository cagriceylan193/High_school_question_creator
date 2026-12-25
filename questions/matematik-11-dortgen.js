// MATEMATİK · Maarif 11. sınıf — Geometrik Şekiller: dörtgenler, özel dörtgenler, dışbükey çokgenler (MAT.11.2.1–MAT.11.2.5) (#224).
// Eski programda dörtgenler ve çokgenler 10. sınıf geometrisidir; kalıplar TYT'de de çıkar.
// Her kalıp kendi ailesidir; 5 kurgu. Şekilli kalıplarda her kurgunun kendi şekli vardır; şekiller ölçekli değildir,
// verilenleri ve soruyu gösterir.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-11-dortgen.js bağımsız olarak (dörtgeni koordinatla kurup açıları ve uzunlukları ölçerek,
// alanı köşe koordinatlarından hesaplayarak, çokgenleri kenar sayısını deneyerek) yeniden hesaplar.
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
  const DER = { unit: "°" }, CM = { unit: "cm" }, CM2 = { unit: "cm²" };

  // ---------- şekil yardımcıları ----------
  const cm = (f, x, b = " cm") => f.n(x) + b;
  const der = (f, x) => f.n(x) + "°";
  const rad = (d) => (d * Math.PI) / 180;
  const DORT = [["A", "B", "C", "D"]];
  const kesik = (a, b) => ({ s: [a, b], kesik: true });
  // Paralelkenar: A sol alt, AB yatay; A'daki açı a, kenarlar w ve L
  const parKen = (a, w = 1.7, L = 1.1) => { const d = [L * Math.cos(rad(a)), L * Math.sin(rad(a))]; return { A: [0, 0], B: [w, 0], C: [w + d[0], d[1]], D: d }; };
  // İkizkenar yamuk: AB alt taban (w), taban açısı a, yan kenar L
  const yamuk = (a, w = 2.2, L = 1) => { const c = L * Math.cos(rad(a)), h = L * Math.sin(rad(a)); return { A: [0, 0], B: [w, 0], C: [w - c, h], D: [c, h] }; };
  // Deltoid: simetri ekseni AC yatay; A'daki açı a, C'deki açı c (|AB| = |AD|, |CB| = |CD|)
  const deltoid = (a, c) => { const h = Math.tan(rad(a / 2)), p = 1 + h / Math.tan(rad(c / 2)); return { A: [0, 0], B: [1, -h], C: [p, 0], D: [1, h] }; };
  // Eşkenar dörtgen: A'daki açı al, kenar 1
  const eskenar = (al) => ({ A: [0, 0], B: [1, 0], C: [1 + Math.cos(rad(al)), Math.sin(rad(al))], D: [Math.cos(rad(al)), Math.sin(rad(al))] });
  // Açıları a (A), b (B), d (D) olan dışbükey dörtgen: C, B'den ve D'den çıkan ışınların kesişimi
  const genel = (a, b, d) => {
    const A = [0, 0], B = [1.6, 0], D = [1.1 * Math.cos(rad(a)), 1.1 * Math.sin(rad(a))];
    const u = [Math.cos(rad(180 - b)), Math.sin(rad(180 - b))], w = [Math.cos(rad(a + 180 + d)), Math.sin(rad(a + 180 + d))];
    const det = u[0] * -w[1] - u[1] * -w[0], rx = D[0] - B[0], ry = D[1] - B[1];
    const s = (rx * -w[1] - ry * -w[0]) / det;
    return { A, B, C: [B[0] + s * u[0], B[1] + s * u[1]], D };
  };
  const sekilli = (fg) => (t) => { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); return t; };
  const add = (fg) => (t) => QB.add(sekilli(fg || [])({ subject: "matematik", topic: "mat-geometri", grade: 10, celdiriciIsaret: true, ...t }));

  // ======================= 1) Kolay: dörtgenlerde açılar =======================
  add([
    (v, f) => f.geoSahne({ noktalar: parKen(v.A), dolgu: DORT, acilar: [{ k: ["B", "A", "D"], et: der(f, v.A) }, { k: ["C", "B", "A"], et: "?" }] }),
    (v, f) => f.geoSahne({ noktalar: yamuk(v.A), dolgu: DORT, esit: [{ s: ["A", "D"], n: 1 }, { s: ["B", "C"], n: 1 }], acilar: [{ k: ["B", "A", "D"], et: der(f, v.A) }, { k: ["B", "C", "D"], et: "?" }] }),
    (v, f) => f.geoSahne({ noktalar: deltoid(v.a, v.c), dolgu: DORT, esit: [{ s: ["A", "B"], n: 1 }, { s: ["A", "D"], n: 1 }, { s: ["C", "B"], n: 2 }, { s: ["C", "D"], n: 2 }], acilar: [{ k: ["B", "A", "D"], et: der(f, v.a) }, { k: ["D", "C", "B"], et: der(f, v.c) }, { k: ["C", "B", "A"], et: "?" }], konum: { A: [-12, 0] } }),
    (v, f) => f.geoSahne({ noktalar: eskenar(180 - 2 * v.b), dolgu: DORT, kenarlar: [kesik("B", "D")], esit: [{ s: ["A", "B"], n: 1 }, { s: ["B", "C"], n: 1 }, { s: ["C", "D"], n: 1 }, { s: ["D", "A"], n: 1 }], acilar: [{ k: ["D", "B", "A"], et: der(f, v.b), r: 26 }, { k: ["B", "A", "D"], et: "?" }] }),
    (v, f) => f.geoSahne({ noktalar: genel(v.P, v.Q, v.R), dolgu: DORT, acilar: [{ k: ["B", "A", "D"], et: der(f, v.P) }, { k: ["C", "B", "A"], et: der(f, v.Q) }, { k: ["A", "D", "C"], et: der(f, v.R) }, { k: ["D", "C", "B"], et: "?" }] }),
  ])({
    id: "mat-11-dortgen-aci", level: 1,
    ...K({ a: { min: 9, max: 16, step: 1 }, A: "5 * a", x: "180 - 5 * a", d1: "5 * a", d2: "360 - 2 * 5 * a", d3: "90", d4: "2 * 5 * a" },
      [],
      T("Şekildeki ABCD paralelkenarında m(DAB) = {A}° olduğuna göre m(ABC) kaç derecedir?",
        "In the parallelogram ABCD in the figure, m(DAB) = {A}°. How many degrees is m(ABC)?",
        "Im Parallelogramm ABCD der Abbildung ist m(DAB) = {A}°. Wie viel Grad misst m(ABC)?"),
      S(["Paralelkenarda karşılıklı kenarlar paraleldir: AD ∥ BC.", "Bir kenara komşu iki açı (A ile B) iç açılar olarak bütünlerdir: m(A) + m(B) = 180°.", "m(ABC) = 180° − {A}° = {x}°. (Sık hata: komşu açıları eşit sanmak; eşit olanlar karşılıklı açılardır.)"],
        ["In a parallelogram opposite sides are parallel: AD ∥ BC.", "Two angles next to the same side (A and B) are supplementary: m(A) + m(B) = 180°.", "m(ABC) = 180° − {A}° = {x}°. (Common mistake: thinking adjacent angles are equal; opposite angles are.)"],
        ["Im Parallelogramm sind gegenüberliegende Seiten parallel: AD ∥ BC.", "Zwei Winkel an derselben Seite (A und B) ergänzen sich zu 180°.", "m(ABC) = 180° − {A}° = {x}°. (Häufiger Fehler: benachbarte Winkel für gleich halten; gleich sind gegenüberliegende.)"]),
      DER),
    // Kurgular: paralelkenarda komşu açı, ikizkenar yamukta üst taban açısı, deltoidde eş açı,
    // eşkenar dörtgende köşegenin açıortay olması, açıları verilen dışbükey dörtgende dördüncü açı
    scenarios: [
      {},
      K({ a: { min: 10, max: 16, step: 1 }, A: "5 * a", x: "180 - 5 * a", d1: "5 * a", d2: "90 - 5 * a + 90 + 10", d3: "360 - 5 * a", d4: "2 * 5 * a - 60" },
        [],
        T("Şekildeki ABCD ikizkenar yamuğunda AB ∥ DC ve |AD| = |BC|'dir. m(DAB) = {A}° olduğuna göre m(BCD) kaç derecedir?",
          "In the isosceles trapezoid ABCD in the figure, AB ∥ DC and |AD| = |BC|. Given m(DAB) = {A}°, how many degrees is m(BCD)?",
          "Im gleichschenkligen Trapez ABCD der Abbildung ist AB ∥ DC und |AD| = |BC|. Es ist m(DAB) = {A}°. Wie viel Grad misst m(BCD)?"),
        S(["İkizkenar yamukta alt taban açıları eşittir: m(B) = m(A) = {A}°.", "AB ∥ DC olduğundan aynı yan kenardaki açılar bütünlerdir: m(B) + m(C) = 180°.", "m(BCD) = 180° − {A}° = {x}°. (Sık hata: C açısını da {A}° almak.)"],
          ["In an isosceles trapezoid the base angles are equal: m(B) = m(A) = {A}°.", "Since AB ∥ DC, angles on the same leg are supplementary: m(B) + m(C) = 180°.", "m(BCD) = 180° − {A}° = {x}°. (Common mistake: taking angle C as {A}° too.)"],
          ["Im gleichschenkligen Trapez sind die Basiswinkel gleich: m(B) = m(A) = {A}°.", "Wegen AB ∥ DC ergänzen sich die Winkel an einem Schenkel zu 180°.", "m(BCD) = 180° − {A}° = {x}°. (Häufiger Fehler: auch C mit {A}° ansetzen.)"]),
        DER),
      K({ a: { values: [40, 50, 60, 70, 80, 90] }, c: { values: [50, 60, 70, 80, 90, 100, 110] }, x: "(360 - a - c) / 2", d1: "360 - a - c", d2: "180 - a", d3: "180 - c", d4: "(a + c) / 2" },
        ["a != c", "round(x) == x"],
        T("Şekildeki ABCD deltoidinde |AB| = |AD| ve |CB| = |CD|'dir. m(DAB) = {a}° ve m(BCD) = {c}° olduğuna göre m(ABC) kaç derecedir?",
          "In the kite ABCD in the figure, |AB| = |AD| and |CB| = |CD|. Given m(DAB) = {a}° and m(BCD) = {c}°, how many degrees is m(ABC)?",
          "Im Drachenviereck ABCD der Abbildung ist |AB| = |AD| und |CB| = |CD|. Es ist m(DAB) = {a}° und m(BCD) = {c}°. Wie viel Grad misst m(ABC)?"),
        S(["Deltoid AC köşegenine göre simetriktir; bu yüzden B ve D açıları eşittir.", "Dörtgenin iç açıları toplamı 360°: {a}° + {c}° + 2 · m(B) = 360°.", "m(ABC) = ({=360-a-c}°) / 2 = {x}°. (Sık hata: ikiye bölmeyi unutmak.)"],
          ["The kite is symmetric about the diagonal AC, so angles B and D are equal.", "The interior angles of a quadrilateral add up to 360°: {a}° + {c}° + 2 · m(B) = 360°.", "m(ABC) = ({=360-a-c}°) / 2 = {x}°. (Common mistake: forgetting to halve.)"],
          ["Das Drachenviereck ist symmetrisch zur Diagonale AC; daher sind die Winkel B und D gleich.", "Die Innenwinkel eines Vierecks ergeben 360°: {a}° + {c}° + 2 · m(B) = 360°.", "m(ABC) = ({=360-a-c}°) / 2 = {x}°. (Häufiger Fehler: das Halbieren vergessen.)"]),
        DER),
      K({ b: { min: 25, max: 65, step: 5 }, x: "180 - 2 * b", d1: "2 * b", d2: "180 - b", d3: "90 - b + 90 - b + 10", d4: "b" },
        ["b != 45", "b != 60"],
        T("Şekildeki ABCD eşkenar dörtgeninde BD köşegeni çiziliyor ve m(ABD) = {b}° oluyor. Buna göre m(DAB) kaç derecedir?",
          "In the rhombus ABCD in the figure, the diagonal BD is drawn and m(ABD) = {b}°. How many degrees is m(DAB)?",
          "In der Raute ABCD der Abbildung wird die Diagonale BD gezogen; es ist m(ABD) = {b}°. Wie viel Grad misst m(DAB)?"),
        S(["Eşkenar dörtgende |AB| = |AD| olduğundan ABD üçgeni ikizkenardır: m(ADB) = m(ABD) = {b}°.", "ABD üçgeninde açılar toplamı 180°.", "m(DAB) = 180° − 2 · {b}° = {x}°. (Köşegen, B açısının açıortayıdır: m(B) = {=2*b}°.)"],
          ["In a rhombus |AB| = |AD|, so triangle ABD is isosceles: m(ADB) = m(ABD) = {b}°.", "The angles of triangle ABD add up to 180°.", "m(DAB) = 180° − 2 · {b}° = {x}°. (The diagonal bisects angle B: m(B) = {=2*b}°.)"],
          ["In der Raute ist |AB| = |AD|, also ist das Dreieck ABD gleichschenklig: m(ADB) = m(ABD) = {b}°.", "Die Winkel im Dreieck ABD ergeben 180°.", "m(DAB) = 180° − 2 · {b}° = {x}°. (Die Diagonale halbiert den Winkel B: m(B) = {=2*b}°.)"]),
        DER),
      K({ a: { min: 14, max: 22, step: 1 }, b: { min: 14, max: 22, step: 1 }, d: { min: 16, max: 24, step: 1 }, P: "5 * a", Q: "5 * b", R: "5 * d", x: "360 - 5 * a - 5 * b - 5 * d", d1: "180 - 5 * a", d2: "540 - 5 * a - 5 * b - 5 * d", d3: "5 * a + 5 * b - 5 * d", d4: "180 - 5 * d" },
        ["x >= 50", "x <= 150", "a != b"],
        T("Şekildeki ABCD dışbükey dörtgeninde m(A) = {P}°, m(B) = {Q}° ve m(D) = {R}°'dir. Buna göre m(C) kaç derecedir?",
          "In the convex quadrilateral ABCD in the figure, m(A) = {P}°, m(B) = {Q}° and m(D) = {R}°. How many degrees is m(C)?",
          "Im konvexen Viereck ABCD der Abbildung ist m(A) = {P}°, m(B) = {Q}° und m(D) = {R}°. Wie viel Grad misst m(C)?"),
        S(["AC köşegeni dörtgeni iki üçgene ayırır; iç açılar toplamı 2 · 180° = 360°.", "m(C) = 360° − ({P}° + {Q}° + {R}°).", "= {x}°. (Sık hata: toplamı 540° almak; o beşgenin toplamıdır.)"],
          ["The diagonal AC splits the quadrilateral into two triangles; the angle sum is 2 · 180° = 360°.", "m(C) = 360° − ({P}° + {Q}° + {R}°).", "= {x}°. (Common mistake: using 540°, the sum for a pentagon.)"],
          ["Die Diagonale AC teilt das Viereck in zwei Dreiecke; die Winkelsumme ist 2 · 180° = 360°.", "m(C) = 360° − ({P}° + {Q}° + {R}°).", "= {x}°. (Häufiger Fehler: 540° nehmen, die Summe beim Fünfeck.)"]),
        DER),
    ],
  });

  // ======================= 2) Orta: dörtgenlerde uzunluk ve alan =======================
  add([
    (v, f) => { const d = (v.a - v.c) / 2, h = 0.45 * v.a, M = [d / 2, h / 2], N = [v.a - d / 2, h / 2];
      return f.geoSahne({ noktalar: { A: [0, 0], B: [v.a, 0], C: [v.a - d, h], D: [d, h], E: M, F: N }, dolgu: DORT, kenarlar: [kesik("E", "F")], esit: [{ s: ["A", "E"], n: 1 }, { s: ["E", "D"], n: 1 }, { s: ["B", "F"], n: 2 }, { s: ["F", "C"], n: 2 }], etiket: [{ s: ["A", "B"], et: cm(f, v.a) }, { s: ["D", "C"], et: cm(f, v.c) }], yazi: [{ p: [v.a / 2, h / 2 + 0.07 * v.a], et: "?" }], konum: { E: [-12, 0], F: [12, 0] } }); },
    (v, f) => { const q = parKen(62, 1.8, 1.1); q.O = [(q.A[0] + q.C[0]) / 2, (q.A[1] + q.C[1]) / 2];
      return f.geoSahne({ noktalar: q, dolgu: [...DORT, { p: ["A", "B", "O"], cls: "liq" }], kenarlar: [kesik("A", "C"), kesik("B", "D")], yazi: [{ p: [0.9, -0.28], et: "A(ABCD) = " + cm(f, v.S, " cm²") }], konum: { O: [0, -13] } }); },
    (v, f) => { const p = 3 * v.k, q = 4 * v.k; const n = { A: [-q, 0], B: [0, -p], C: [q, 0], D: [0, p], O: [0, 0] };
      return f.geoSahne({ noktalar: n, dolgu: DORT, kenarlar: [kesik("A", "C"), kesik("B", "D")], acilar: [{ k: ["C", "O", "D"], dik: true, r: 8 }], yazi: [{ p: [-q, -p * 0.9], et: "|AC| = " + cm(f, 2 * q) }, { p: [q, p * 0.9], et: "|BD| = " + cm(f, 2 * p) }], konum: { O: [8, 12] }, pad: 40, w: 320 }); },
    (v, f) => { const n = { A: [0, 0], B: [0.35 * v.e, -v.f / 2], C: [v.e, 0], D: [0.35 * v.e, v.f / 2] };
      return f.geoSahne({ noktalar: n, dolgu: DORT, kenarlar: [kesik("A", "C"), kesik("B", "D")], esit: [{ s: ["A", "B"], n: 1 }, { s: ["A", "D"], n: 1 }, { s: ["C", "B"], n: 2 }, { s: ["C", "D"], n: 2 }], yazi: [{ p: [-v.e * 0.12, -v.f * 0.42], et: "|AC| = " + cm(f, v.e) }, { p: [-v.e * 0.12, v.f * 0.42], et: "|BD| = " + cm(f, v.f) }], konum: { A: [-12, 0] }, pad: 40, w: 320 }); },
    (v, f) => { const sc = 1 / Math.max(v.a, v.b), q = parKen(30, v.a * sc * 1.8, v.b * sc * 1.8);
      return f.geoSahne({ noktalar: q, dolgu: DORT, acilar: [{ k: ["B", "A", "D"], et: "30°", r: 30 }], etiket: [{ s: ["A", "B"], et: cm(f, v.a) }, { s: ["A", "D"], et: cm(f, v.b), taraf: -1 }] }); },
  ])({
    id: "mat-11-dortgen-uzunluk-alan", level: 2,
    ...K({ a: { min: 10, max: 24 }, c: { min: 4, max: 14 }, x: "(a + c) / 2", d1: "a + c", d2: "(a - c) / 2", d3: "a - c", d4: "(a + c) / 2 + 2" },
      ["c < a - 2", "round(x) == x"],
      T("Şekildeki ABCD yamuğunda AB ∥ DC, |AB| = {a} cm ve |DC| = {c} cm'dir. E ve F yan kenarların orta noktaları olduğuna göre |EF| kaç cm'dir?",
        "In the trapezoid ABCD in the figure, AB ∥ DC, |AB| = {a} cm and |DC| = {c} cm. E and F are the midpoints of the legs. How many cm is |EF|?",
        "Im Trapez ABCD der Abbildung ist AB ∥ DC, |AB| = {a} cm und |DC| = {c} cm. E und F sind die Mittelpunkte der Schenkel. Wie viel cm ist |EF|?"),
      S(["Yan kenarların orta noktalarını birleştiren EF, yamuğun orta tabanıdır ve tabanlara paraleldir.", "Orta taban, tabanların aritmetik ortalamasıdır: |EF| = (|AB| + |DC|) / 2.", "|EF| = ({a} + {c}) / 2 = {x} cm. (Sık hata: tabanların farkının yarısını almak.)"],
        ["EF, joining the midpoints of the legs, is the midline of the trapezoid and is parallel to the bases.", "The midline is the mean of the bases: |EF| = (|AB| + |DC|) / 2.", "|EF| = ({a} + {c}) / 2 = {x} cm. (Common mistake: taking half the difference of the bases.)"],
        ["EF verbindet die Mittelpunkte der Schenkel; das ist die Mittellinie, parallel zu den Grundseiten.", "Die Mittellinie ist der Mittelwert der Grundseiten: |EF| = (|AB| + |DC|) / 2.", "|EF| = ({a} + {c}) / 2 = {x} cm. (Häufiger Fehler: die halbe Differenz der Grundseiten nehmen.)"]),
      CM),
    // Kurgular: yamukta orta taban, paralelkenarda köşegenlerin ayırdığı üçgenin alanı, eşkenar dörtgende köşegenlerden çevre,
    // deltoidin köşegenlerden alanı, açısı 30° olan paralelkenarın alanı
    scenarios: [
      {},
      K({ S: { min: 12, max: 60, step: 4 }, x: "S / 4", d1: "S / 2", d2: "S", d3: "S / 3", d4: "S / 8" },
        [],
        T("Şekildeki ABCD paralelkenarının köşegenleri O noktasında kesişiyor. A(ABCD) = {S} cm² olduğuna göre taralı AOB üçgeninin alanı kaç cm²'dir?",
          "The diagonals of the parallelogram ABCD in the figure meet at O. Given A(ABCD) = {S} cm², what is the area of the shaded triangle AOB in cm²?",
          "Die Diagonalen des Parallelogramms ABCD der Abbildung schneiden sich in O. Es ist A(ABCD) = {S} cm². Wie viel cm² misst das schraffierte Dreieck AOB?"),
        S(["Paralelkenarda köşegenler birbirini ortalar: |AO| = |OC| ve |BO| = |OD|.", "Bu yüzden köşegenlerin oluşturduğu dört üçgen eşit alanlıdır (eş taban, eş yükseklik).", "A(AOB) = {S} / 4 = {x} cm². (Sık hata: köşegenin ayırdığı yarıyı, {=S/2} cm², almak.)"],
          ["In a parallelogram the diagonals bisect each other: |AO| = |OC| and |BO| = |OD|.", "So the four triangles formed by the diagonals have equal areas (equal bases, equal heights).", "A(AOB) = {S} / 4 = {x} cm². (Common mistake: taking the half cut off by one diagonal, {=S/2} cm².)"],
          ["Im Parallelogramm halbieren sich die Diagonalen: |AO| = |OC| und |BO| = |OD|.", "Daher haben die vier Dreiecke gleichen Flächeninhalt (gleiche Grundseite, gleiche Höhe).", "A(AOB) = {S} / 4 = {x} cm². (Häufiger Fehler: die Hälfte, {=S/2} cm², nehmen.)"]),
        CM2),
      K({ k: { min: 1, max: 4 }, x: "20 * k", d1: "28 * k", d2: "5 * k", d3: "14 * k", d4: "40 * k" },
        [],
        T("Şekildeki ABCD eşkenar dörtgeninin köşegenleri |AC| = {=8*k} cm ve |BD| = {=6*k} cm'dir. Eşkenar dörtgenin çevresi kaç cm'dir?",
          "The diagonals of the rhombus ABCD in the figure are |AC| = {=8*k} cm and |BD| = {=6*k} cm. What is the perimeter of the rhombus in cm?",
          "Die Diagonalen der Raute ABCD der Abbildung sind |AC| = {=8*k} cm und |BD| = {=6*k} cm. Wie viel cm beträgt der Umfang der Raute?"),
        S(["Eşkenar dörtgenin köşegenleri birbirini dik ortalar: |AO| = {=4*k} cm, |BO| = {=3*k} cm, m(AOB) = 90°.", "AOB dik üçgeninde |AB|² = {=4*k}² + {=3*k}² ⇒ |AB| = {=5*k} cm.", "Çevre = 4 · {=5*k} = {x} cm. (Sık hata: köşegenlerin toplamını, {=14*k} cm, çevre sanmak.)"],
          ["The diagonals of a rhombus are perpendicular bisectors of each other: |AO| = {=4*k} cm, |BO| = {=3*k} cm, m(AOB) = 90°.", "In the right triangle AOB, |AB|² = {=4*k}² + {=3*k}² ⇒ |AB| = {=5*k} cm.", "Perimeter = 4 · {=5*k} = {x} cm. (Common mistake: taking the sum of the diagonals, {=14*k} cm.)"],
          ["Die Diagonalen einer Raute halbieren sich senkrecht: |AO| = {=4*k} cm, |BO| = {=3*k} cm, m(AOB) = 90°.", "Im rechtwinkligen Dreieck AOB: |AB|² = {=4*k}² + {=3*k}² ⇒ |AB| = {=5*k} cm.", "Umfang = 4 · {=5*k} = {x} cm. (Häufiger Fehler: die Summe der Diagonalen, {=14*k} cm, nehmen.)"]),
        CM),
      K({ e: { min: 8, max: 20, step: 2 }, f: { min: 6, max: 16, step: 2 }, x: "e * f / 2", d1: "e * f", d2: "e + f", d3: "e * f / 4", d4: "2 * (e + f)" },
        ["e != f"],
        T("Şekildeki ABCD deltoidinin köşegenleri |AC| = {e} cm ve |BD| = {f} cm'dir. Deltoidin alanı kaç cm²'dir?",
          "The diagonals of the kite ABCD in the figure are |AC| = {e} cm and |BD| = {f} cm. What is the area of the kite in cm²?",
          "Die Diagonalen des Drachenvierecks ABCD der Abbildung sind |AC| = {e} cm und |BD| = {f} cm. Wie viel cm² misst der Flächeninhalt?"),
        S(["Deltoidin köşegenleri birbirine diktir; AC köşegeni deltoidi ABC ve ADC üçgenlerine ayırır.", "Her üçgenin tabanı {e} cm; yüksekliklerinin toplamı |BD| = {f} cm.", "Alan = |AC| · |BD| / 2 = {e} · {f} / 2 = {x} cm². (Sık hata: 2'ye bölmeyi unutmak.)"],
          ["The diagonals of a kite are perpendicular; AC splits the kite into triangles ABC and ADC.", "Each triangle has base {e} cm; their heights add up to |BD| = {f} cm.", "Area = |AC| · |BD| / 2 = {e} · {f} / 2 = {x} cm². (Common mistake: forgetting to halve.)"],
          ["Die Diagonalen eines Drachenvierecks stehen senkrecht; AC teilt es in die Dreiecke ABC und ADC.", "Beide haben die Grundseite {e} cm; ihre Höhen ergeben zusammen |BD| = {f} cm.", "Fläche = |AC| · |BD| / 2 = {e} · {f} / 2 = {x} cm². (Häufiger Fehler: das Halbieren vergessen.)"]),
        CM2),
      K({ a: { min: 6, max: 16 }, b: { min: 4, max: 12, step: 2 }, x: "a * b / 2", d1: "a * b", d2: "a * b / 4", d3: "a + b", d4: "a * b * 3 / 4" },
        ["a != b", "round(x) == x"],
        T("Şekildeki ABCD paralelkenarında |AB| = {a} cm, |AD| = {b} cm ve m(DAB) = 30°'dir. Paralelkenarın alanı kaç cm²'dir?",
          "In the parallelogram ABCD in the figure, |AB| = {a} cm, |AD| = {b} cm and m(DAB) = 30°. What is the area of the parallelogram in cm²?",
          "Im Parallelogramm ABCD der Abbildung ist |AB| = {a} cm, |AD| = {b} cm und m(DAB) = 30°. Wie viel cm² misst der Flächeninhalt?"),
        S(["D'den AB'ye inilen yükseklik h = |AD| · sin 30° = {b} · 1/2 = {=b/2} cm.", "Alan = taban · yükseklik = {a} · {=b/2}.", "= {x} cm². (Kısaca alan = |AB| · |AD| · sin 30°. Sık hata: kenarların çarpımını, {=a*b} cm², almak.)"],
          ["The height from D to AB is h = |AD| · sin 30° = {b} · 1/2 = {=b/2} cm.", "Area = base · height = {a} · {=b/2}.", "= {x} cm². (In short, area = |AB| · |AD| · sin 30°. Common mistake: taking the product of the sides, {=a*b} cm².)"],
          ["Die Höhe von D auf AB ist h = |AD| · sin 30° = {b} · 1/2 = {=b/2} cm.", "Fläche = Grundseite · Höhe = {a} · {=b/2}.", "= {x} cm². (Kurz: Fläche = |AB| · |AD| · sin 30°. Häufiger Fehler: das Produkt der Seiten, {=a*b} cm², nehmen.)"]),
        CM2),
    ],
  });

  // ======================= 3) Orta: dışbükey çokgenlerin özellikleri =======================
  add()({
    id: "mat-11-cokgen-ozellik", level: 2,
    ...K({ t: { values: [1, 2, 3, 4, 5, 6] }, A: "pick(t, 108, 120, 135, 140, 144, 150)", n: "360 / (180 - A)", x: "n * (n - 3) / 2", d1: "n", d2: "n - 3", d3: "n * (n - 3)", d4: "n * (n - 1) / 2" },
      [],
      T("Bir iç açısı {A}° olan düzgün çokgenin kaç köşegeni vardır?",
        "How many diagonals does a regular polygon with interior angle {A}° have?",
        "Wie viele Diagonalen hat ein regelmäßiges Vieleck mit dem Innenwinkel {A}°?"),
      S(["1. adım: bir dış açı 180° − {A}° = {=180-A}°; düzgün çokgende dış açılar toplamı 360° ⇒ n = 360 / {=180-A} = {n}.", "2. adım: her köşeden n − 3 köşegen çıkar ve her köşegen iki kez sayılır: n(n − 3) / 2.", "{n} · {=n-3} / 2 = {x}. (Sık hata: 2'ye bölmeyi unutmak.)"],
        ["Step 1: one exterior angle is 180° − {A}° = {=180-A}°; the exterior angles of a polygon add up to 360° ⇒ n = 360 / {=180-A} = {n}.", "Step 2: n − 3 diagonals start at each vertex and each diagonal is counted twice: n(n − 3) / 2.", "{n} · {=n-3} / 2 = {x}. (Common mistake: forgetting to halve.)"],
        ["Schritt 1: ein Außenwinkel ist 180° − {A}° = {=180-A}°; die Außenwinkel ergeben 360° ⇒ n = 360 / {=180-A} = {n}.", "Schritt 2: von jeder Ecke gehen n − 3 Diagonalen aus, jede wird doppelt gezählt: n(n − 3) / 2.", "{n} · {=n-3} / 2 = {x}. (Häufiger Fehler: das Halbieren vergessen.)"])),
    // Kurgular: iç açıdan köşegen sayısı, bir köşeden çizilen köşegenlerden iç açılar toplamı,
    // bir köşede birleşen düzgün çokgenlerle döşeme (parke), iç açısı dış açısının katı olan düzgün çokgen,
    // dış açıları kısmen verilen dışbükey çokgen
    scenarios: [
      {},
      K({ m: { min: 3, max: 12 }, x: "(m + 1) * 180", d1: "(m + 3) * 180", d2: "m * 180", d3: "(m + 2) * 180", d4: "360" },
        [],
        T("Dışbükey bir çokgenin bir köşesinden {m} köşegen çizilebiliyor. Bu çokgenin iç açılarının toplamı kaç derecedir?",
          "From one vertex of a convex polygon, {m} diagonals can be drawn. What is the sum of its interior angles in degrees?",
          "Von einer Ecke eines konvexen Vielecks lassen sich {m} Diagonalen ziehen. Wie groß ist die Summe seiner Innenwinkel in Grad?"),
        S(["Bir köşeden n − 3 köşegen çizilir (kendisine ve iki komşusuna çizilmez): n − 3 = {m} ⇒ n = {=m+3}.", "Bu köşegenler çokgeni n − 2 = {=m+1} üçgene ayırır; iç açılar toplamı (n − 2) · 180°.", "{=m+1} · 180° = {x}°. (Sık hata: n · 180° almak.)"],
          ["From one vertex n − 3 diagonals can be drawn (not to itself or its two neighbours): n − 3 = {m} ⇒ n = {=m+3}.", "These diagonals cut the polygon into n − 2 = {=m+1} triangles; the angle sum is (n − 2) · 180°.", "{=m+1} · 180° = {x}°. (Common mistake: taking n · 180°.)"],
          ["Von einer Ecke gehen n − 3 Diagonalen aus (nicht zu sich selbst und den zwei Nachbarn): n − 3 = {m} ⇒ n = {=m+3}.", "Sie zerlegen das Vieleck in n − 2 = {=m+1} Dreiecke; die Winkelsumme ist (n − 2) · 180°.", "{=m+1} · 180° = {x}°. (Häufiger Fehler: n · 180° nehmen.)"]),
        DER),
      K({ t: { values: [1, 2, 3] }, m: "pick(t, 3, 4, 6)", I: "pick(t, 60, 90, 120)", J: "(360 - I) / 2", x: "360 / (180 - J)", d1: "J / 10", d2: "m", d3: "360 / J", d4: "360 / (180 - J) + 2" },
        [],
        T("Bir salonun zemini parke taşlarıyla döşeniyor. Bir köşe noktasında bir düzgün {if:t==1|üçgen|{if:t==2|dörtgen (kare)|altıgen}} ile iki eş düzgün çokgen boşluksuz ve üst üste binmeden birleşiyor. Bu eş düzgün çokgenler kaç kenarlıdır?",
          "A floor is being tiled. At one vertex, a regular {if:t==1|triangle|{if:t==2|quadrilateral (square)|hexagon}} and two congruent regular polygons meet with no gaps and no overlaps. How many sides do the congruent regular polygons have?",
          "Ein Boden wird gefliest. In einem Eckpunkt treffen ein regelmäßiges {if:t==1|Dreieck|{if:t==2|Viereck (Quadrat)|Sechseck}} und zwei kongruente regelmäßige Vielecke lückenlos und ohne Überlappung zusammen. Wie viele Seiten haben die kongruenten Vielecke?"),
        S(["Bir noktada boşluksuz birleşen açıların toplamı 360°'dir; düzgün {m}-genin bir iç açısı {I}°.", "İki eş çokgenin her birinin iç açısı (360° − {I}°) / 2 = {J}°; bir dış açısı 180° − {J}° = {=180-J}°.", "n = 360 / {=180-J} = {x}. (Sık hata: dış açıyı değil iç açıyı 360'a bölmek.)"],
          ["Angles meeting at a point with no gaps add up to 360°; one interior angle of the regular {m}-gon is {I}°.", "Each of the two congruent polygons has interior angle (360° − {I}°) / 2 = {J}°; an exterior angle is 180° − {J}° = {=180-J}°.", "n = 360 / {=180-J} = {x}. (Common mistake: dividing 360 by the interior angle instead of the exterior one.)"],
          ["Lückenlos in einem Punkt zusammentreffende Winkel ergeben 360°; ein Innenwinkel des regelmäßigen {m}-Ecks ist {I}°.", "Jedes der zwei kongruenten Vielecke hat den Innenwinkel (360° − {I}°) / 2 = {J}°; ein Außenwinkel ist 180° − {J}° = {=180-J}°.", "n = 360 / {=180-J} = {x}. (Häufiger Fehler: 360 durch den Innen- statt den Außenwinkel teilen.)"])),
      K({ k: { min: 2, max: 6 }, x: "2 * k + 2", d1: "2 * k", d2: "k + 2", d3: "2 * k + 1", d4: "k * 3" },
        [],
        T("Bir düzgün çokgenin bir iç açısı, bir dış açısının {k} katıdır. Bu çokgen kaç kenarlıdır?",
          "One interior angle of a regular polygon is {k} times one of its exterior angles. How many sides does it have?",
          "Ein Innenwinkel eines regelmäßigen Vielecks ist {k}-mal so groß wie ein Außenwinkel. Wie viele Seiten hat es?"),
        S(["İç açı + dış açı = 180° ve iç açı = {k} · dış açı ⇒ {=k+1} · dış açı = 180°.", "Dış açı = 180° / {=k+1} = {=180/(k+1)}°.", "n = 360° / {=180/(k+1)}° = {x}. (Sık hata: n = 180 / dış açı almak.)"],
          ["Interior + exterior = 180° and interior = {k} · exterior ⇒ {=k+1} · exterior = 180°.", "Exterior angle = 180° / {=k+1} = {=180/(k+1)}°.", "n = 360° / {=180/(k+1)}° = {x}. (Common mistake: taking n = 180 / exterior angle.)"],
          ["Innen- + Außenwinkel = 180° und Innenwinkel = {k} · Außenwinkel ⇒ {=k+1} · Außenwinkel = 180°.", "Außenwinkel = 180° / {=k+1} = {=180/(k+1)}°.", "n = 360° / {=180/(k+1)}° = {x}. (Häufiger Fehler: n = 180 / Außenwinkel nehmen.)"])),
      K({ p: { min: 2, max: 4 }, e1: { min: 12, max: 20, step: 1 }, q: { min: 3, max: 6 }, E: "5 * e1", x: "(360 - p * 5 * e1) / q", d1: "(360 - p * 5 * e1) / (p + q)", d2: "180 - (360 - p * 5 * e1) / q", d3: "(180 - p * 5 * e1 / 2) / q + 10", d4: "360 / (p + q)" },
        ["round(x) == x", "x >= 20", "x != E"],
        T("Dışbükey bir çokgenin {p} dış açısının her biri {E}°'dir; kalan {q} dış açısı birbirine eşittir. Kalan dış açılardan biri kaç derecedir?",
          "In a convex polygon, {p} of the exterior angles are {E}° each, and the remaining {q} exterior angles are equal. How many degrees is one of the remaining exterior angles?",
          "In einem konvexen Vieleck sind {p} Außenwinkel je {E}°, die übrigen {q} Außenwinkel sind gleich groß. Wie viel Grad misst einer der übrigen Außenwinkel?"),
        S(["Dışbükey her çokgende dış açılar toplamı 360°'dir (kenar sayısından bağımsız).", "Kalan açıların toplamı 360° − {p} · {E}° = {=360-p*E}°.", "Biri {=360-p*E}° / {q} = {x}°. (Sık hata: kenar sayısının hepsine, {=p+q}, bölmek.)"],
          ["In every convex polygon the exterior angles add up to 360° (whatever the number of sides).", "The remaining angles add up to 360° − {p} · {E}° = {=360-p*E}°.", "One of them is {=360-p*E}° / {q} = {x}°. (Common mistake: dividing by all {=p+q} sides.)"],
          ["In jedem konvexen Vieleck ergeben die Außenwinkel 360° (unabhängig von der Seitenzahl).", "Die übrigen Winkel ergeben 360° − {p} · {E}° = {=360-p*E}°.", "Einer davon ist {=360-p*E}° / {q} = {x}°. (Häufiger Fehler: durch alle {=p+q} Seiten teilen.)"]),
        DER),
    ],
  });

  // ======================= 4) Zor: özel dörtgen problemleri (iki adım) =======================
  add([
    (v, f) => { const d = (v.a - v.c) / 2, h = v.h; return f.geoSahne({ noktalar: { A: [0, 0], B: [v.a, 0], C: [v.a - d, h], D: [d, h], _H: [d, 0] }, dolgu: DORT, kenarlar: [kesik("D", "_H")], acilar: [{ k: ["D", "_H", "B"], dik: true, r: 8 }], esit: [{ s: ["A", "D"], n: 1 }, { s: ["B", "C"], n: 1 }], etiket: [{ s: ["A", "B"], et: cm(f, v.a) }, { s: ["D", "C"], et: cm(f, v.c) }, { s: ["A", "D"], et: cm(f, v.l) }] }); },
    (v, f) => { const n = { A: [-v.q, 0], B: [0, -v.p], C: [v.q, 0], D: [0, v.p], O: [0, 0] };
      return f.geoSahne({ noktalar: n, dolgu: DORT, kenarlar: [kesik("A", "C"), kesik("B", "D")], acilar: [{ k: ["C", "O", "D"], dik: true, r: 8 }], yazi: [{ p: [0, -v.p * 1.95], et: "|BD| = " + cm(f, 2 * v.p) }, { p: [0, -v.p * 1.6], et: f.t({ tr: "Çevre ", en: "Perimeter ", de: "Umfang " }) + cm(f, 4 * v.s) }], konum: { O: [8, 12] }, pad: 40, w: 320 }); },
    (v, f) => f.geoSahne({ noktalar: { A: [0, 0], B: [4, 0], C: [4, 3], D: [0, 3] }, dolgu: DORT, kenarlar: [kesik("A", "C")], etiket: [{ s: ["A", "C"], et: cm(f, 5 * v.k), taraf: 1 }], yazi: [{ p: [2, -0.75], et: "|AB| : |BC| = 4 : 3" }] }),
    (v, f) => { const q = parKen(60, 1.9 * v.a / Math.max(v.a, v.b), 1.9 * v.b / Math.max(v.a, v.b)), H = [q.D[0], 0], E = (() => { const ux = q.C[0] - q.B[0], uy = q.C[1] - q.B[1], L = Math.hypot(ux, uy), t = ((q.A[0] - q.B[0]) * ux + (q.A[1] - q.B[1]) * uy) / (L * L); return [q.B[0] + t * ux, q.B[1] + t * uy]; })();
      return f.geoSahne({ noktalar: Object.assign(q, { _H: H, _E: E }), dolgu: DORT, kenarlar: [kesik("D", "_H"), kesik("A", "_E")], acilar: [{ k: ["D", "_H", "B"], dik: true, r: 7 }, { k: ["A", "_E", "C"], dik: true, r: 7 }], etiket: [{ s: ["A", "B"], et: cm(f, v.a) }, { s: ["D", "_H"], et: cm(f, v.h), taraf: -1 }, { s: ["B", "C"], et: cm(f, v.b) }, { s: ["A", "_E"], et: "?", taraf: 1 }] }); },
    (v, f) => { const n = { A: [0, 0], B: [v.e1, -v.m], C: [v.e1 + v.e2, 0], D: [v.e1, v.m], _E: [v.e1, 0] };
      return f.geoSahne({ noktalar: n, dolgu: DORT, kenarlar: [kesik("A", "C"), kesik("B", "D")], acilar: [{ k: ["C", "_E", "D"], dik: true, r: 7 }], etiket: [{ s: ["A", "D"], et: cm(f, v.s1) }, { s: ["C", "D"], et: cm(f, v.s2) }, ], yazi: [{ p: [v.e1 + 0.8 * v.e2, -v.m * 0.8], et: "|BD| = " + cm(f, 2 * v.m) }], konum: { A: [-12, 0] }, pad: 34, w: 320 }); },
  ])({
    id: "mat-11-ozel-dortgen-problem", level: 3,
    ...K({ t: { values: [1, 2, 3, 4] }, k: { min: 1, max: 2 }, u: "pick(t, 3, 6, 5, 8) * k", h: "pick(t, 4, 8, 12, 6) * k", l: "pick(t, 5, 10, 13, 10) * k", c: { min: 4, max: 10 }, a: "c + 2 * u",
        x: "(a + c) / 2 * h", d1: "(a + c) / 2 * l", d2: "(a + c) * h", d3: "a * h", d4: "(a + c) / 2 * u" },
      ["a <= 40"],
      T("Şekildeki ABCD ikizkenar yamuğunda AB ∥ DC, |AB| = {a} cm, |DC| = {c} cm ve |AD| = |BC| = {l} cm'dir. Yamuğun alanı kaç cm²'dir?",
        "In the isosceles trapezoid ABCD in the figure, AB ∥ DC, |AB| = {a} cm, |DC| = {c} cm and |AD| = |BC| = {l} cm. What is the area of the trapezoid in cm²?",
        "Im gleichschenkligen Trapez ABCD der Abbildung ist AB ∥ DC, |AB| = {a} cm, |DC| = {c} cm und |AD| = |BC| = {l} cm. Wie viel cm² misst der Flächeninhalt?"),
      S(["1. adım: D'den AB'ye dik inilir; ikizkenar yamukta |AH| = ({a} − {c}) / 2 = {u} cm. ADH dik üçgeninde h² = {l}² − {u}² ⇒ h = {h} cm.", "2. adım: Alan = (|AB| + |DC|) / 2 · h = {=(a+c)/2} · {h}.", "= {x} cm². (Sık hata: yüksekliğin yerine yan kenarı, {l} cm, kullanmak.)"],
        ["Step 1: drop a perpendicular from D to AB; in an isosceles trapezoid |AH| = ({a} − {c}) / 2 = {u} cm. In the right triangle ADH, h² = {l}² − {u}² ⇒ h = {h} cm.", "Step 2: Area = (|AB| + |DC|) / 2 · h = {=(a+c)/2} · {h}.", "= {x} cm². (Common mistake: using the leg, {l} cm, instead of the height.)"],
        ["Schritt 1: Lot von D auf AB fällen; im gleichschenkligen Trapez ist |AH| = ({a} − {c}) / 2 = {u} cm. Im rechtwinkligen Dreieck ADH: h² = {l}² − {u}² ⇒ h = {h} cm.", "Schritt 2: Fläche = (|AB| + |DC|) / 2 · h = {=(a+c)/2} · {h}.", "= {x} cm². (Häufiger Fehler: den Schenkel, {l} cm, statt der Höhe nehmen.)"]),
      CM2),
    // Kurgular: ikizkenar yamukta yükseklik ve alan, çevresi ve bir köşegeni verilen eşkenar dörtgenin alanı,
    // köşegeni ve kenar oranı verilen dikdörtgenin alanı, paralelkenarda iki yükseklik, kenarları ve bir köşegeni verilen deltoidin alanı
    scenarios: [
      {},
      K({ t: { values: [1, 2, 3, 4] }, k: { min: 1, max: 3 }, p: "pick(t, 3, 4, 5, 8) * k", q: "pick(t, 4, 3, 12, 6) * k", s: "pick(t, 5, 5, 13, 10) * k",
          x: "2 * p * q", d1: "4 * p * q", d2: "p * q", d3: "s * s", d4: "2 * p * s" },
        ["s <= 30"],
        T("Şekildeki ABCD eşkenar dörtgeninin çevresi {=4*s} cm ve BD köşegeni {=2*p} cm'dir. Eşkenar dörtgenin alanı kaç cm²'dir?",
          "The perimeter of the rhombus ABCD in the figure is {=4*s} cm and the diagonal BD is {=2*p} cm. What is the area of the rhombus in cm²?",
          "Der Umfang der Raute ABCD der Abbildung beträgt {=4*s} cm, die Diagonale BD ist {=2*p} cm lang. Wie viel cm² misst der Flächeninhalt?"),
        S(["1. adım: kenar {=4*s} / 4 = {s} cm; köşegenler dik ortalar: |BO| = {p} cm ⇒ |AO|² = {s}² − {p}² ⇒ |AO| = {q} cm, |AC| = {=2*q} cm.", "2. adım: Alan = |AC| · |BD| / 2 = {=2*q} · {=2*p} / 2.", "= {x} cm². (Sık hata: kenarın karesini, {=s*s} cm², almak; eşkenar dörtgen kare değildir.)"],
          ["Step 1: side {=4*s} / 4 = {s} cm; the diagonals are perpendicular bisectors: |BO| = {p} cm ⇒ |AO|² = {s}² − {p}² ⇒ |AO| = {q} cm, |AC| = {=2*q} cm.", "Step 2: Area = |AC| · |BD| / 2 = {=2*q} · {=2*p} / 2.", "= {x} cm². (Common mistake: squaring the side, {=s*s} cm²; a rhombus is not a square.)"],
          ["Schritt 1: Seite {=4*s} / 4 = {s} cm; die Diagonalen halbieren sich senkrecht: |BO| = {p} cm ⇒ |AO|² = {s}² − {p}² ⇒ |AO| = {q} cm, |AC| = {=2*q} cm.", "Schritt 2: Fläche = |AC| · |BD| / 2 = {=2*q} · {=2*p} / 2.", "= {x} cm². (Häufiger Fehler: die Seite quadrieren, {=s*s} cm²; eine Raute ist kein Quadrat.)"]),
        CM2),
      K({ k: { min: 1, max: 6 }, x: "12 * k * k", d1: "25 * k * k", d2: "7 * k * k", d3: "14 * k", d4: "6 * k * k" },
        [],
        T("Şekildeki ABCD dikdörtgeninde |AB| : |BC| = 4 : 3 ve köşegen |AC| = {=5*k} cm'dir. Dikdörtgenin alanı kaç cm²'dir?",
          "In the rectangle ABCD in the figure, |AB| : |BC| = 4 : 3 and the diagonal |AC| = {=5*k} cm. What is the area of the rectangle in cm²?",
          "Im Rechteck ABCD der Abbildung ist |AB| : |BC| = 4 : 3 und die Diagonale |AC| = {=5*k} cm. Wie viel cm² misst der Flächeninhalt?"),
        S(["1. adım: |AB| = 4t, |BC| = 3t; ABC dik üçgeninde |AC|² = (4t)² + (3t)² = 25t² ⇒ 5t = {=5*k} ⇒ t = {k}.", "2. adım: kenarlar {=4*k} cm ve {=3*k} cm; alan = {=4*k} · {=3*k}.", "= {x} cm². (Sık hata: köşegenin karesini, {=25*k*k}, alan sanmak.)"],
          ["Step 1: |AB| = 4t, |BC| = 3t; in the right triangle ABC, |AC|² = (4t)² + (3t)² = 25t² ⇒ 5t = {=5*k} ⇒ t = {k}.", "Step 2: the sides are {=4*k} cm and {=3*k} cm; area = {=4*k} · {=3*k}.", "= {x} cm². (Common mistake: taking the square of the diagonal, {=25*k*k}, as the area.)"],
          ["Schritt 1: |AB| = 4t, |BC| = 3t; im rechtwinkligen Dreieck ABC ist |AC|² = (4t)² + (3t)² = 25t² ⇒ 5t = {=5*k} ⇒ t = {k}.", "Schritt 2: Seiten {=4*k} cm und {=3*k} cm; Fläche = {=4*k} · {=3*k}.", "= {x} cm². (Häufiger Fehler: das Quadrat der Diagonale, {=25*k*k}, für die Fläche halten.)"]),
        CM2),
      K({ a: { min: 8, max: 18 }, h: { min: 3, max: 9 }, b: { min: 4, max: 12 }, x: "a * h / b", d1: "b * h / a", d2: "h", d3: "a * h", d4: "a - b + h" },
        ["b < a", "h < b", "round(x) == x", "x != h"],
        T("Şekildeki ABCD paralelkenarında |AB| = {a} cm, |BC| = {b} cm ve D'den AB'ye inilen yükseklik {h} cm'dir. A'dan BC kenarına inilen yükseklik kaç cm'dir?",
          "In the parallelogram ABCD in the figure, |AB| = {a} cm, |BC| = {b} cm and the height from D to AB is {h} cm. How many cm is the height from A to the side BC?",
          "Im Parallelogramm ABCD der Abbildung ist |AB| = {a} cm, |BC| = {b} cm und die Höhe von D auf AB ist {h} cm. Wie viel cm ist die Höhe von A auf die Seite BC?"),
        S(["1. adım: Alan = |AB| · h = {a} · {h} = {=a*h} cm².", "2. adım: aynı alan BC tabanıyla da yazılır: {b} · h' = {=a*h}.", "h' = {=a*h} / {b} = {x} cm. (Sık hata: iki yüksekliği eşit sanmak.)"],
          ["Step 1: Area = |AB| · h = {a} · {h} = {=a*h} cm².", "Step 2: the same area with base BC: {b} · h' = {=a*h}.", "h' = {=a*h} / {b} = {x} cm. (Common mistake: assuming the two heights are equal.)"],
          ["Schritt 1: Fläche = |AB| · h = {a} · {h} = {=a*h} cm².", "Schritt 2: dieselbe Fläche mit Grundseite BC: {b} · h' = {=a*h}.", "h' = {=a*h} / {b} = {x} cm. (Häufiger Fehler: beide Höhen für gleich halten.)"]),
        CM),
      K({ t: { values: [1, 2, 3, 4, 5] }, m: "pick(t, 12, 12, 12, 24, 24)", e1: "pick(t, 5, 5, 9, 7, 10)", s1: "pick(t, 13, 13, 15, 25, 26)", e2: "pick(t, 9, 16, 16, 10, 18)", s2: "pick(t, 15, 20, 20, 26, 30)",
          x: "m * (e1 + e2)", d1: "s1 * s2", d2: "2 * m * (e1 + e2)", d3: "m * (s1 + s2)", d4: "m * (e1 + e2) / 2" },
        [],
        T("Şekildeki ABCD deltoidinde |AB| = |AD| = {s1} cm, |CB| = |CD| = {s2} cm ve BD köşegeni {=2*m} cm'dir. Deltoidin alanı kaç cm²'dir?",
          "In the kite ABCD in the figure, |AB| = |AD| = {s1} cm, |CB| = |CD| = {s2} cm and the diagonal BD is {=2*m} cm. What is the area of the kite in cm²?",
          "Im Drachenviereck ABCD der Abbildung ist |AB| = |AD| = {s1} cm, |CB| = |CD| = {s2} cm und die Diagonale BD ist {=2*m} cm lang. Wie viel cm² misst der Flächeninhalt?"),
        S(["1. adım: AC, BD'yi E'de dik ortalar: |DE| = {m} cm. ADE'de |AE|² = {s1}² − {m}² ⇒ |AE| = {e1}; CDE'de |CE|² = {s2}² − {m}² ⇒ |CE| = {e2}; |AC| = {=e1+e2} cm.", "2. adım: Alan = |AC| · |BD| / 2 = {=e1+e2} · {=2*m} / 2.", "= {x} cm². (Sık hata: kenarların çarpımını, {=s1*s2}, almak.)"],
          ["Step 1: AC is the perpendicular bisector of BD at E: |DE| = {m} cm. In ADE, |AE|² = {s1}² − {m}² ⇒ |AE| = {e1}; in CDE, |CE|² = {s2}² − {m}² ⇒ |CE| = {e2}; |AC| = {=e1+e2} cm.", "Step 2: Area = |AC| · |BD| / 2 = {=e1+e2} · {=2*m} / 2.", "= {x} cm². (Common mistake: taking the product of the sides, {=s1*s2}.)"],
          ["Schritt 1: AC halbiert BD senkrecht in E: |DE| = {m} cm. In ADE: |AE|² = {s1}² − {m}² ⇒ |AE| = {e1}; in CDE: |CE|² = {s2}² − {m}² ⇒ |CE| = {e2}; |AC| = {=e1+e2} cm.", "Schritt 2: Fläche = |AC| · |BD| / 2 = {=e1+e2} · {=2*m} / 2.", "= {x} cm². (Häufiger Fehler: das Produkt der Seiten, {=s1*s2}, nehmen.)"]),
        CM2),
    ],
  });
})();
