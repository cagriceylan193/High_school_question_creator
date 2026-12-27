// MATEMATİK · 10. sınıf: trigonometri uygulamaları, katı cisim modelleri ve fonksiyon yargıları (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-trig-kati-uc.js koordinat kurma, dilim toplama ve sayma ile bulur.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = o.x0 || 40, y0 = o.y0 || 24, w = o.w || 240, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, o.xad || "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 8, y0 - 8, o.yad || "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 81 }, (_, i) => { const x = a + ((b - a) * i) / 80; return [X(x), Y(fn(x))]; }), cls || "plot");
    const iz = (x, y) => s.add(f.line(X(x), Y(0), X(x), Y(y), "dash"), f.line(X(0), Y(y), X(x), Y(y), "dash"));
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri, iz };
  };
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  const tablo = (f, s, x, y, w, rows, h) => s.add(f.table(x, y, w, h || 26, rows));
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const PI = T("(π = 3 alınız.)", "(Take π = 3.)", "(Nimm π = 3.)");
  const gir = (tr, en, de) => T(tr + " " + PI.tr + " Aşağıdaki soruları cevaplayınız.", en + " " + PI.en + " Answer the questions below.", de + " " + PI.de + " Beantworte die folgenden Fragen.");
  const duz = (tr, en, de) => T(tr + " Aşağıdaki soruları cevaplayınız.", en + " Answer the questions below.", de + " Beantworte die folgenden Fragen.");
  const elips = (f, cx, cy, rx, ry, cls) => f.path(`M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy} Z`, cls || "ln");

  // açı yayı (t0 → t1, matematik yönünde, radyan)
  const yay = (f, cx, cy, R, t0, t1) => f.path(`M${cx + R * Math.cos(t0)},${cy - R * Math.sin(t0)} A${R},${R} 0 0 0 ${cx + R * Math.cos(t1)},${cy - R * Math.sin(t1)}`, "thin");
  // ---------- 1) Trigonometri: tek uygulama ----------
  // sinüsü kesirli açılar: [pay, payda]
  const SN = [[3, 5], [4, 5], [5, 13], [12, 13], [8, 17], [15, 17], [1, 2]];
  const sec = (liste, i) => `pick(i, ${liste.map((t) => t[i]).join(", ")})`;
  // üçüncü kenarı tam sayı çıkan üçgenler: [a, b, c, cos payı, cos paydası]
  const TRC = [[7, 15, 20, -3, 5], [6, 25, 29, -3, 5], [9, 10, 17, -3, 5], [15, 26, 37, -3, 5], [4, 13, 15, -5, 13], [11, 13, 20, -5, 13], [8, 26, 30, -5, 13], [13, 14, 15, 5, 13], [5, 6, 5, 3, 5], [10, 21, 17, 3, 5], [11, 30, 25, 3, 5], [14, 15, 13, 3, 5], [13, 21, 20, 5, 13], [10, 13, 13, 5, 13]];
  const tri = (j) => `pick(i, ${TRC.map((t) => t[j]).join(", ")})`;
  const TG = [
    // --- köşegenli dörtgen: ters soru ---
    K({ i: { min: 1, max: 7 }, t: { min: 2, max: 8 }, p: sec(SN, 0), q: sec(SN, 1), d: "2 * q * t", x: "2 * p * t + 2 * q", S: "d * x * p / (2 * q)", d1: "x / 2", d2: "S / d", d3: "x * p / q", d4: "2 * x" }, [],
      T("Köşegenleri [AC] ve [BD] olan ABCD dörtgeni biçimindeki bir vitrayda |AC| = {d} cm'dir. Köşegenlerin arasındaki açı α için sin α = {p}/{q} ve vitrayın alanı {S} cm² olduğuna göre |BD| kaç cm'dir?",
        "A stained-glass window is a quadrilateral ABCD with diagonals [AC] and [BD], |AC| = {d} cm. For the angle α between the diagonals sin α = {p}/{q}, and the area is {S} cm². How long is |BD| in cm?",
        "Ein Buntglasfenster ist ein Viereck ABCD mit den Diagonalen [AC] und [BD], |AC| = {d} cm. Für den Winkel α zwischen den Diagonalen gilt sin α = {p}/{q}, der Flächeninhalt ist {S} cm². Wie lang ist |BD| in cm?"),
      L3(["Dörtgenin alanı ½ · |AC| · |BD| · sin α olur.", "{S} = ½ · {d} · |BD| · {p}/{q}, buradan |BD| = {x} cm."],
        ["The area of the quadrilateral is ½ · |AC| · |BD| · sin α.", "{S} = ½ · {d} · |BD| · {p}/{q}, so |BD| = {x} cm."],
        ["Die Fläche des Vierecks ist ½ · |AC| · |BD| · sin α.", "{S} = ½ · {d} · |BD| · {p}/{q}, also |BD| = {x} cm."]),
      { unit: "cm", kesir: true, figure: (v, f) => {
        const s = f.svg(320, 190), al = Math.asin(v.p / v.q), c = [160, 95], ux = Math.cos(al), uy = -Math.sin(al), yari = Math.min((110 * v.x) / v.d, 74 / Math.sin(al), 140);
        const A = [50, 95], C = [270, 95], B = [c[0] - yari * ux, c[1] - yari * uy], D = [c[0] + yari * ux, c[1] + yari * uy];
        s.add(f.poly([A, B, C, D], "liq"), f.polyline([A, B, C, D, A], "ln"), f.line(A[0], A[1], C[0], C[1], "dash"), f.line(B[0], B[1], D[0], D[1], "dash"), yay(f, c[0], c[1], 20, 0, al));
        s.add(et(f, 40, 99, "A"), et(f, B[0] - 6, B[1] + 14, "B"), et(f, 282, 99, "C"), et(f, D[0] + 6, D[1] - 6, "D"), et(f, c[0] + 30, c[1] - 7, "α"), et(f, 66, 26, "|AC| = " + v.d + " cm"));
        return s;
      } }),
    // --- direk ve iki tel: sinüs teoremi ---
    K({ i: { values: [1, 2, 3, 4] }, t: { min: 1, max: 12 }, p: "pick(i, 3, 4, 5, 3)", q: "pick(i, 5, 5, 13, 5)", r: "pick(i, 4, 3, 3, 12)", w: "pick(i, 5, 5, 5, 13)", a: "p * w * t", x: "r * q * t", d1: "a * p * w / (q * r)", d2: "a * r / w", d3: "a * q / p", d4: "a * r / q" }, ["a <= 200", "x <= 200"],
      T("Yerdeki A ve B noktalarından bir direğin tepesi C'ye iki tel gerilmiştir. ABC üçgeninde sin A = {p}/{q}, sin B = {r}/{w} ve |BC| = {a} m'dir. |AC| telinin uzunluğu kaç metredir?",
        "Two wires run from the points A and B on the ground to the top C of a mast. In triangle ABC, sin A = {p}/{q}, sin B = {r}/{w} and |BC| = {a} m. How long is the wire [AC] in metres?",
        "Von den Bodenpunkten A und B führen zwei Seile zur Mastspitze C. Im Dreieck ABC gilt sin A = {p}/{q}, sin B = {r}/{w} und |BC| = {a} m. Wie lang ist das Seil [AC] in Metern?"),
      L3(["Sinüs teoremi: |BC| / sin A = |AC| / sin B.", "{a} : ({p}/{q}) = |AC| : ({r}/{w}), buradan |AC| = {x} m."],
        ["Sine rule: |BC| / sin A = |AC| / sin B.", "{a} : ({p}/{q}) = |AC| : ({r}/{w}), so |AC| = {x} m."],
        ["Sinussatz: |BC| / sin A = |AC| / sin B.", "{a} : ({p}/{q}) = |AC| : ({r}/{w}), also |AC| = {x} m."]),
      { unit: "m", kesir: true, figure: (v, f) => {
        const s = f.svg(320, 176), aA = Math.asin(v.p / v.q), aB = Math.asin(v.r / v.w), bc = v.p / v.q, ac = v.r / v.w;
        const cx = ac * Math.cos(aA), cy = ac * Math.sin(aA), ab = cx + bc * Math.cos(aB), k = Math.min(250 / ab, 120 / cy), x0 = 160 - (ab * k) / 2;
        const A = [x0, 146], B = [x0 + ab * k, 146], C = [x0 + cx * k, 146 - cy * k];
        s.add(f.line(14, 146, 306, 146, "ln thick"), f.line(C[0], C[1], C[0], 146, "ln thick"), f.line(A[0], A[1], C[0], C[1], "plot"), f.line(B[0], B[1], C[0], C[1], "plot"));
        s.add(et(f, A[0], 164, "A"), et(f, B[0], 164, "B"), et(f, C[0], C[1] - 9, "C"), et(f, (B[0] + C[0]) / 2 + 12, (B[1] + C[1]) / 2 - 6, v.a + " m", { a: "start" }), et(f, (A[0] + C[0]) / 2 - 12, (A[1] + C[1]) / 2 - 6, "?", { a: "end" }));
        return s;
      } }),
    // --- robot kolu: kosinüs teoremi ---
    K({ i: { min: 1, max: 14 }, k: { min: 1, max: 3 }, a: tri(0) + " * k", b: tri(1) + " * k", x: tri(2) + " * k", cp: tri(3), cq: tri(4), isr: "if(cp < 0, 0 - 1, 1)", ap: "abs(cp)", d1: "a + b", d2: "abs(a - b)", d3: "round(sqrt(a * a + b * b))", d4: "round(sqrt(a * a + b * b + 2 * a * b * cp / cq))" }, [],
      T("Bir robot kolunda O dirseğinden çıkan [OP] parçası {a} cm, [OQ] parçası {b} cm'dir. İki parça arasındaki α açısı için cos α = {if:cp < 0|−|}{ap}/{cq} olduğuna göre P ve Q uçları arasındaki uzaklık kaç cm'dir?",
        "A robot arm has segments [OP] of {a} cm and [OQ] of {b} cm joined at the elbow O. For the angle α between them cos α = {if:cp < 0|−|}{ap}/{cq}. How far apart are the ends P and Q in cm?",
        "Ein Roboterarm hat am Gelenk O die Glieder [OP] mit {a} cm und [OQ] mit {b} cm. Für den Winkel α dazwischen gilt cos α = {if:cp < 0|−|}{ap}/{cq}. Wie weit sind die Enden P und Q voneinander entfernt (cm)?"),
      L3(["Kosinüs teoremi: |PQ|² = {a}² + {b}² − 2 · {a} · {b} · cos α.", "|PQ|² = {=a*a+b*b} {if:cp < 0|+|−} {=2*a*b*ap/cq} = {=x*x}.", "|PQ| = {x} cm."],
        ["Cosine rule: |PQ|² = {a}² + {b}² − 2 · {a} · {b} · cos α.", "|PQ|² = {=a*a+b*b} {if:cp < 0|+|−} {=2*a*b*ap/cq} = {=x*x}.", "|PQ| = {x} cm."],
        ["Kosinussatz: |PQ|² = {a}² + {b}² − 2 · {a} · {b} · cos α.", "|PQ|² = {=a*a+b*b} {if:cp < 0|+|−} {=2*a*b*ap/cq} = {=x*x}.", "|PQ| = {x} cm."]),
      { unit: "cm", figure: (v, f) => {
        const s = f.svg(320, 180), al = Math.acos(v.cp / v.cq), Q0 = [v.b, 0], P0 = [v.a * Math.cos(al), v.a * Math.sin(al)];
        const xs = [0, Q0[0], P0[0]], lo = Math.min(...xs), hi = Math.max(...xs), k = Math.min(240 / (hi - lo), 112 / P0[1]), x0 = 160 - ((hi + lo) / 2) * k;
        const P = (p) => [x0 + p[0] * k, 146 - p[1] * k], O = P([0, 0]), Q = P(Q0), Pp = P(P0);
        s.add(f.line(O[0], O[1], Q[0], Q[1], "ln thick"), f.line(O[0], O[1], Pp[0], Pp[1], "ln thick"), f.line(Pp[0], Pp[1], Q[0], Q[1], "dash"), yay(f, O[0], O[1], 18, 0, al));
        nokta(f, s, O); nokta(f, s, Pp); nokta(f, s, Q);
        s.add(et(f, O[0] - 6, O[1] + 14, "O"), et(f, Q[0] + 6, Q[1] + 14, "Q"), et(f, Pp[0], Pp[1] - 9, "P"), et(f, (O[0] + Q[0]) / 2, O[1] + 16, v.b + " cm"), et(f, (O[0] + Pp[0]) / 2 - 10, (O[1] + Pp[1]) / 2, v.a + " cm", { a: "end" }), et(f, O[0] + 26, O[1] - 7, "α"), et(f, (Pp[0] + Q[0]) / 2 + 10, (Pp[1] + Q[1]) / 2 - 4, "?", { a: "start" }));
        return s;
      } }),
    // --- daire biçimli pist: çevrel çember ---
    K({ i: { min: 1, max: 7 }, t: { min: 3, max: 12 }, p: sec(SN, 0), q: sec(SN, 1), a: "2 * p * t", x: "q * t", d1: "2 * q * t", d2: "a", d3: "a * p / (2 * q)", d4: "a / 2" }, [],
      T("Daire biçimli bir koşu pistinin üzerindeki A, B ve C noktaları için |BC| = {a} m ve sin(m(BAC)) = {p}/{q} olarak ölçülüyor. Pistin yarıçapı kaç metredir?",
        "For points A, B, C on a circular running track, |BC| = {a} m and sin(m(BAC)) = {p}/{q}. What is the radius of the track in metres?",
        "Für die Punkte A, B, C auf einer kreisförmigen Laufbahn gilt |BC| = {a} m und sin(m(BAC)) = {p}/{q}. Wie groß ist der Radius der Bahn in Metern?"),
      L3(["Sinüs teoreminde |BC| / sin A = 2R.", "2R = {a} : ({p}/{q}) = {=2*x}, R = {x} m."],
        ["By the sine rule |BC| / sin A = 2R.", "2R = {a} : ({p}/{q}) = {=2*x}, R = {x} m."],
        ["Nach dem Sinussatz ist |BC| / sin A = 2R.", "2R = {a} : ({p}/{q}) = {=2*x}, R = {x} m."]),
      { unit: "m", kesir: true, figure: (v, f) => {
        const s = f.svg(320, 190), c = [160, 95], R = 76, al = Math.asin(v.p / v.q), P = (t) => [c[0] + R * Math.cos(t), c[1] - R * Math.sin(t)];
        const B = P(-Math.PI / 2 - al), C = P(-Math.PI / 2 + al), A = P(Math.PI / 2 + 0.35);
        s.add(f.circle(c[0], c[1], R, "ln"), f.polyline([A, B, C, A], "plot"));
        nokta(f, s, A); nokta(f, s, B); nokta(f, s, C);
        s.add(et(f, A[0] - 8, A[1] - 6, "A"), et(f, B[0] - 10, B[1] + 8, "B"), et(f, C[0] + 10, C[1] + 8, "C"), et(f, 160, (B[1] + C[1]) / 2 + 14, v.a + " m"));
        return s;
      } }),
    // --- güneşlik ---
    K({ i: { min: 1, max: 4 }, p: "pick(i, 4, 12, 15, 3)", q: "pick(i, 3, 5, 8, 2)", g: { values: [20, 30, 36, 40, 45, 60] }, Hp: { values: [96, 120, 135, 144, 150, 180] }, x: "(g + Hp) * q / p", d1: "Hp * q / p", d2: "(g + Hp) * p / q", d3: "(Hp - g) * q / p", d4: "g + Hp" }, ["((g + Hp) * q) % p == 0"],
      T("Yüksekliği {Hp} cm olan bir pencerenin üst kenarının {g} cm yukarısına, duvara dik bir güneşlik takılacaktır. Öğle vakti güneş ışınlarının yatayla yaptığı α açısı için tan α = {p}/{q} olarak veriliyor. Pencerenin tamamının gölgede kalması için güneşlik en az kaç cm çıkıntı yapmalıdır?",
        "A sunshade perpendicular to the wall is fitted {g} cm above the top edge of a window {Hp} cm high. At noon the sun's rays make an angle α with the horizontal where tan α = {p}/{q}. How far (cm) must the shade stick out at least so that the whole window is in shadow?",
        "Ein senkrecht zur Wand stehender Sonnenschutz wird {g} cm über der Oberkante eines {Hp} cm hohen Fensters angebracht. Mittags fallen die Sonnenstrahlen unter dem Winkel α zur Waagerechten ein, tan α = {p}/{q}. Wie weit (cm) muss der Schutz mindestens auskragen, damit das ganze Fenster im Schatten liegt?"),
      L3(["Güneşliğin ucundan geçen ışın pencerenin alt kenarına ulaşmalıdır; düşey uzaklık {g} + {Hp} = {=g+Hp} cm.", "tan α = {=g+Hp} / x = {p}/{q}, buradan x = {x} cm."],
        ["The ray through the edge of the shade must reach the bottom of the window; vertical drop {g} + {Hp} = {=g+Hp} cm.", "tan α = {=g+Hp} / x = {p}/{q}, so x = {x} cm."],
        ["Der Strahl durch die Kante muss die Fensterunterkante treffen; Höhenunterschied {g} + {Hp} = {=g+Hp} cm.", "tan α = {=g+Hp} / x = {p}/{q}, also x = {x} cm."]),
      { unit: "cm", kesir: true, figure: (v, f) => {
        const s = f.svg(320, 212), k = 160 / (v.g + v.Hp), y0 = 24, yu = y0 + v.g * k, ya = y0 + (v.g + v.Hp) * k, xw = 90, d = ((v.g + v.Hp) * v.q * k) / v.p;
        s.add(f.line(xw, 8, xw, 204, "ln thick"), f.rect(xw - 14, yu, 14, ya - yu, "liq"), f.rect(xw - 14, yu, 14, ya - yu, "ln"), f.line(xw, y0, xw + d, y0, "ln thick"), f.arrow(xw + d + 18 * (v.q / v.p), y0 - 18, xw, ya, "plot", 8), f.line(xw, ya, xw + d + 24, ya, "dash"), yay(f, xw, ya, 24, 0, Math.atan(v.p / v.q)));
        s.add(f.dimV(xw - 34, y0, yu, v.g + " cm", true), f.dimV(xw - 34, yu, ya, v.Hp + " cm", true), et(f, xw + 34, ya - 8, "α"), et(f, xw + d / 2, y0 - 8, "x"));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-trig-orta-uc", topic: "mat-trigonometri", level: 2, ...TG[0], scenarios: [{}, ...TG.slice(1)] });

  // ---------- 2) Açık uçlu: katı cisim modelleri ----------
  const KM = [
    // --- tahıl silosu ---
    {
      vars: { r: { min: 2, max: 5 }, h: { min: 4, max: 12 }, c: { min: 2, max: 6 }, q: { values: [2, 3, 4, 6] }, V: "3 * r * r * h + r * r * c" },
      where: ["V % q == 0", "h > c"],
      text: gir("Bir tahıl silosu, üstte dik silindir, altta tepesi aşağıda dik koni biçimli huniden oluşuyor (şekil). Ortak yarıçap {r} m, silindirin yüksekliği {h} m, huninin yüksekliği {c} m'dir.",
        "A grain silo consists of a right cylinder on top of a funnel shaped as an inverted right cone (figure). The common radius is {r} m, the cylinder is {h} m high and the funnel {c} m.",
        "Ein Getreidesilo besteht aus einem geraden Zylinder über einem Trichter in Form eines umgekehrten geraden Kegels (Abbildung). Gemeinsamer Radius {r} m, Zylinderhöhe {h} m, Trichterhöhe {c} m."),
      figure: (v, f) => {
        const s = f.svg(320, 214), k = Math.min(70 / v.r, 150 / (v.h + v.c)), R = v.r * k, H = v.h * k, C = v.c * k, cx = 140, y = 32;
        s.add(f.rect(cx - R, y, 2 * R, H, "liq"), f.poly([[cx - R, y + H], [cx + R, y + H], [cx, y + H + C]], "liq2"));
        s.add(f.line(cx - R, y, cx - R, y + H, "ln"), f.line(cx + R, y, cx + R, y + H, "ln"), f.polyline([[cx - R, y + H], [cx, y + H + C], [cx + R, y + H]], "ln"), elips(f, cx, y, R, Math.min(10, R * 0.2)), elips(f, cx, y + H, R, Math.min(10, R * 0.2), "dash"), f.line(cx, y, cx + R, y, "dash"));
        s.add(et(f, cx + R / 2, y - Math.min(10, R * 0.2) - 9, v.r + " m"), f.dimV(cx + R + 18, y, y + H, v.h + " m"), f.dimV(cx + R + 18, y + H, y + H + C, v.c + " m"));
        return s;
      },
      parts: [
        say(2, "3 * r * r * h", ["Silindir bölümün hacmi kaç m³'tür?", "What is the volume of the cylindrical part in m³?", "Wie groß ist das Volumen des Zylinders in m³?"], ["3 · {=r*r} · {h} = {=3*r*r*h} m³.", "3 · {=r*r} · {h} = {=3*r*r*h} m³.", "3 · {=r*r} · {h} = {=3*r*r*h} m³."]),
        say(2, "r * r * c", ["Huni bölümün hacmi kaç m³'tür?", "What is the volume of the funnel in m³?", "Wie groß ist das Volumen des Trichters in m³?"], ["3 · {=r*r} · {c} / 3 = {=r*r*c} m³.", "3 · {=r*r} · {c} / 3 = {=r*r*c} m³.", "3 · {=r*r} · {c} / 3 = {=r*r*c} m³."]),
        say(2, "V / q", ["Dolu silo dakikada {q} m³ hızla boşaltılırsa tamamen boşalması kaç dakika sürer?", "If the full silo is emptied at {q} m³ per minute, how many minutes does it take?", "Wird das volle Silo mit {q} m³ pro Minute entleert, wie viele Minuten dauert es?"], ["Toplam {V} m³; {V} / {q} = {=V/q} dakika.", "Total {V} m³; {V} / {q} = {=V/q} minutes.", "Insgesamt {V} m³; {V} / {q} = {=V/q} Minuten."]),
        say(2, "6 * r * h", ["Silindir bölümün yan yüzeyi boyanacaktır. Kaç m² yüzey boyanır?", "The curved surface of the cylinder is to be painted. How many m² is that?", "Der Mantel des Zylinders wird gestrichen. Wie viel m² sind das?"], ["2 · 3 · {r} · {h} = {=6*r*h} m².", "2 · 3 · {r} · {h} = {=6*r*h} m².", "2 · 3 · {r} · {h} = {=6*r*h} m²."]),
        yazi(["Yeni bir siloda yarıçap iki katına çıkarılıp yükseklikler aynı bırakılırsa depolanabilecek tahıl ve boyanacak yan yüzey nasıl değişir? Açıklayınız.", "In a new silo the radius is doubled and the heights stay the same. How do the storable grain and the painted surface change? Explain.", "In einem neuen Silo wird der Radius verdoppelt, die Höhen bleiben gleich. Wie ändern sich Fassungsvermögen und Anstrichfläche? Erkläre."],
          ["Hacim r² ile orantılı olduğundan 4 katına çıkar ({V} m³ yerine {=4*V} m³). Silindirin yan yüzeyi r ile orantılıdır, yalnız 2 katına çıkar ({=6*r*h} m² yerine {=12*r*h} m²).", "Volume is proportional to r², so it becomes 4 times as large ({=4*V} instead of {V} m³). The curved surface is proportional to r and only doubles ({=12*r*h} instead of {=6*r*h} m²).", "Das Volumen ist proportional zu r² und vervierfacht sich ({=4*V} statt {V} m³). Der Mantel ist proportional zu r und verdoppelt sich nur ({=12*r*h} statt {=6*r*h} m²)."],
          [["Hacmin 4 katına çıktığını söyler.", "States that the volume quadruples.", "Nennt das vierfache Volumen."], ["Yan yüzeyin 2 katına çıktığını söyler.", "States that the surface doubles.", "Nennt die doppelte Fläche."], ["r² ve r bağımlılığını gerekçe gösterir.", "Justifies with r² versus r.", "Begründet mit r² und r."]]),
      ],
    },
    // --- piramit çatı ---
    {
      vars: { i: { min: 1, max: 5 }, k: { min: 1, max: 2 }, y: "pick(i, 3, 4, 6, 5, 8) * k", h: "pick(i, 4, 3, 8, 12, 6) * k", l: "pick(i, 5, 5, 10, 13, 10) * k", a: "2 * y", n: { values: [10, 12, 15, 20] } },
      where: ["(a * a * h) % 3 == 0"],
      text: duz("Bir çardağın çatısı, tabanı kenarı {a} dm olan kare, yüksekliği {h} dm olan düzgün kare piramit biçimindedir (şekil). Yalnız dört yan yüz kiremitle kaplanacaktır.",
        "The roof of a pavilion is a right square pyramid with base side {a} dm and height {h} dm (figure). Only the four lateral faces are tiled.",
        "Das Dach eines Pavillons ist eine gerade quadratische Pyramide mit Grundkante {a} dm und Höhe {h} dm (Abbildung). Nur die vier Seitenflächen werden gedeckt."),
      figure: (v, f) => {
        const s = f.svg(320, 206), k = Math.min(150 / v.a, 120 / v.h), w = v.a * k, H = v.h * k, cx = 140, yb = 160, dx = w * 0.3, dy = w * 0.2;
        const A = [cx - w / 2 - dx / 2, yb], B = [cx + w / 2 - dx / 2, yb], C = [cx + w / 2 + dx / 2, yb - dy], D = [cx - w / 2 + dx / 2, yb - dy], O = [cx, yb - dy / 2], Tp = [cx, yb - dy / 2 - H];
        s.add(f.poly([A, B, Tp], "liq"), f.poly([B, C, Tp], "liq2"), f.polyline([A, B, C, Tp, A], "ln"), f.line(B[0], B[1], Tp[0], Tp[1], "ln"), f.polyline([A, D, C], "dash"), f.line(D[0], D[1], Tp[0], Tp[1], "dash"), f.line(O[0], O[1], Tp[0], Tp[1], "dash"));
        s.add(f.dimH(A[0], B[0], yb + 12, "", true), et(f, (A[0] + B[0]) / 2, yb + 26, v.a + " dm"), f.dimV(C[0] + 24, Tp[1], O[1], v.h + " dm"));
        return s;
      },
      parts: [
        say(2, "l", ["Bir yan yüzün, taban kenarının orta noktasından tepeye uzanan yüksekliği kaç dm'dir?", "What is the slant height (from the midpoint of a base side to the apex) in dm?", "Wie lang ist die Seitenhöhe (Mitte der Grundkante bis zur Spitze) in dm?"], ["√({h}² + {y}²) = {l} dm.", "√({h}² + {y}²) = {l} dm.", "√({h}² + {y}²) = {l} dm."]),
        say(2, "2 * a * l", ["Kiremitle kaplanacak toplam alan kaç dm²'dir?", "What is the total tiled area in dm²?", "Wie groß ist die gedeckte Gesamtfläche in dm²?"], ["4 · {a} · {l} / 2 = {=2*a*l} dm².", "4 · {a} · {l} / 2 = {=2*a*l} dm².", "4 · {a} · {l} / 2 = {=2*a*l} dm²."]),
        say(2, "a * a * h / 3", ["Çatının altındaki boşluğun hacmi kaç dm³'tür?", "What is the volume of the space under the roof in dm³?", "Wie groß ist das Volumen unter dem Dach in dm³?"], ["{a}² · {h} / 3 = {=a*a*h/3} dm³.", "{a}² · {h} / 3 = {=a*a*h/3} dm³.", "{a}² · {h} / 3 = {=a*a*h/3} dm³."]),
        say(2, "2 * a * l * n", ["Her 1 dm² için {n} gram boya kullanılırsa kaplanan yüzeye toplam kaç gram boya gider?", "At {n} g of paint per dm², how many grams of paint does the roof need?", "Bei {n} g Farbe je dm²: Wie viel Gramm braucht das Dach?"], ["{=2*a*l} · {n} = {=2*a*l*n} g.", "{=2*a*l} · {n} = {=2*a*l*n} g.", "{=2*a*l} · {n} = {=2*a*l*n} g."]),
        yazi(["Ustanın biri \"Çatıyı iki kat yüksek yaparsak kiremit alanı da iki katına çıkar\" diyor. Bu görüşü hesapla ya da gerekçeyle değerlendiriniz.", "A builder says: if we make the roof twice as high, the tiled area doubles too. Judge this with a calculation or reasoning.", "Ein Handwerker sagt: Wird das Dach doppelt so hoch, verdoppelt sich auch die Dachfläche. Beurteile das mit Rechnung oder Begründung."],
          ["Yanlıştır. Taban aynı kalırken yeni yan yüz yüksekliği √({=2*h}² + {y}²) = √{=4*h*h+y*y} dm olur. Bu değer 2 · {l} = {=2*l} sayısından küçüktür (√{=4*l*l} = {=2*l}), çünkü yalnız yükseklik ikiye katlanmış, yarı kenar aynı kalmıştır. Alan 2 katından az artar.", "False. With the same base the new slant height is √({=2*h}² + {y}²) = √{=4*h*h+y*y} dm, which is less than 2 · {l} = {=2*l} (= √{=4*l*l}) because only the height doubled, not the half side. The area grows by less than a factor of 2.", "Falsch. Bei gleicher Grundfläche wird die neue Seitenhöhe √({=2*h}² + {y}²) = √{=4*h*h+y*y} dm, weniger als 2 · {l} = {=2*l} (= √{=4*l*l}), weil nur die Höhe verdoppelt wurde. Die Fläche wächst um weniger als das Doppelte."],
          [["Görüşün yanlış olduğunu söyler.", "Says the claim is wrong.", "Sagt, dass es falsch ist."], ["Yeni yan yüz yüksekliğini kurar.", "Sets up the new slant height.", "Stellt die neue Seitenhöhe auf."], ["Alanın 2 katından az arttığını açıklar.", "Explains that the area grows less than twofold.", "Erklärt, dass die Fläche weniger als doppelt so groß wird."]]),
      ],
    },
    // --- top kutusu ---
    {
      vars: { r: { min: 2, max: 6 }, m: { values: [2, 3] }, n: { values: [3, 4, 5] } },
      where: ["m < n"],
      text: gir("Yarıçapı {r} cm olan top biçimli süsler, dikdörtgenler prizması biçimindeki bir kutuya tek kat hâlinde, {m} sıra ve her sırada {n} top olacak biçimde birbirine ve kutunun yüzlerine değecek şekilde yerleştiriliyor (şekil kutunun üstten görünüşüdür).",
        "Ball ornaments of radius {r} cm are packed in one layer into a rectangular box, in {m} rows of {n}, touching each other and the faces of the box (the figure is the top view).",
        "Kugelförmige Schmuckstücke mit Radius {r} cm liegen einlagig in einer quaderförmigen Schachtel, in {m} Reihen zu je {n}, sie berühren sich und die Wände (Abbildung: Draufsicht)."),
      figure: (v, f) => {
        const s = f.svg(320, 160), k = Math.min(240 / (2 * v.n * v.r), 110 / (2 * v.m * v.r)), R = v.r * k, w = 2 * R * v.n, h = 2 * R * v.m, x = 160 - w / 2, y = 14;
        s.add(f.rect(x, y, w, h, "ln"));
        for (let i = 0; i < v.n; i++) for (let j = 0; j < v.m; j++) s.add(f.circle(x + R + 2 * R * i, y + R + 2 * R * j, R, "liq"), f.circle(x + R + 2 * R * i, y + R + 2 * R * j, R, "ln"));
        s.add(f.line(x + R, y + R, x + 2 * R, y + R, "ln"), et(f, x + R, y + R - 5, v.r + " cm"), f.text(160, y + h + 22, L(f, "üstten görünüş", "top view", "Draufsicht"), { size: 11 }));
        return s;
      },
      parts: [
        say(2, "8 * m * n * r * r * r", ["Kutunun hacmi kaç cm³'tür?", "What is the volume of the box in cm³?", "Wie groß ist das Volumen der Schachtel in cm³?"], ["Boyutlar {=2*r*n} × {=2*r*m} × {=2*r} cm; hacim {=8*m*n*r*r*r} cm³.", "Dimensions {=2*r*n} × {=2*r*m} × {=2*r} cm; volume {=8*m*n*r*r*r} cm³.", "Maße {=2*r*n} × {=2*r*m} × {=2*r} cm; Volumen {=8*m*n*r*r*r} cm³."]),
        say(2, "4 * m * n * r * r * r", ["Kutudaki topların toplam hacmi kaç cm³'tür?", "What is the total volume of the balls in cm³?", "Wie groß ist das Gesamtvolumen der Kugeln in cm³?"], ["{=m*n} top, her biri 4 · 3 · {=r*r*r} / 3 = {=4*r*r*r} cm³; toplam {=4*m*n*r*r*r} cm³.", "{=m*n} balls of 4 · 3 · {=r*r*r} / 3 = {=4*r*r*r} cm³; total {=4*m*n*r*r*r} cm³.", "{=m*n} Kugeln zu 4 · 3 · {=r*r*r} / 3 = {=4*r*r*r} cm³; zusammen {=4*m*n*r*r*r} cm³."]),
        say(2, "12 * r * r", ["Toplardan birinin yüzey alanı kaç cm²'dir?", "What is the surface area of one ball in cm²?", "Wie groß ist die Oberfläche einer Kugel in cm²?"], ["4 · 3 · {=r*r} = {=12*r*r} cm².", "4 · 3 · {=r*r} = {=12*r*r} cm².", "4 · 3 · {=r*r} = {=12*r*r} cm²."]),
        say(2, "8 * r * r * (m * n + m + n)", ["Kapaklı kutu için kaç cm² karton gerekir? (Bindirme payı yoktur.)", "How much cardboard (cm²) does the closed box need? (No overlaps.)", "Wie viel Karton (cm²) braucht die geschlossene Schachtel? (Ohne Klebelaschen.)"], ["2 · ({=4*r*r*m*n} + {=4*r*r*n} + {=4*r*r*m}) = {=8*r*r*(m*n+m+n)} cm².", "2 · ({=4*r*r*m*n} + {=4*r*r*n} + {=4*r*r*m}) = {=8*r*r*(m*n+m+n)} cm².", "2 · ({=4*r*r*m*n} + {=4*r*r*n} + {=4*r*r*m}) = {=8*r*r*(m*n+m+n)} cm²."]),
        yazi(["Aynı yerleşim yarıçapı {=2*r} cm olan toplarla yapılsaydı kutunun boş kalan bölümünün yüzdesi değişir miydi? Gerekçesiyle açıklayınız.", "If the same layout used balls of radius {=2*r} cm, would the percentage of empty space change? Explain.", "Änderte sich der Leeranteil in Prozent, wenn man dieselbe Anordnung mit Kugeln vom Radius {=2*r} cm verwendete? Begründe."],
          ["Değişmez. Hem kutunun hem de topların hacmi r³ ile orantılıdır: {=m*n} top için oran 4mn r³ / (8mn r³) = 1/2 olur. Kutunun her zaman yarısı boş kalır (%50).", "It does not change. Both the box and the balls scale with r³: the ratio is 4mn r³ / (8mn r³) = 1/2. Half of the box is always empty (50 %).", "Nein. Schachtel und Kugeln wachsen beide mit r³: 4mn r³ / (8mn r³) = 1/2. Stets bleibt die Hälfte leer (50 %)."],
          [["Yüzdenin değişmediğini söyler.", "Says the percentage stays the same.", "Sagt, dass der Anteil gleich bleibt."], ["İki hacmin de r³ ile orantılı olduğunu belirtir.", "Notes both volumes scale with r³.", "Nennt die r³-Abhängigkeit beider Volumen."], ["Boş oranı %50 bulur.", "Finds 50 % empty.", "Bestimmt 50 % leer."]]),
      ],
    },
    // --- koni bardak ---
    {
      vars: { R: { values: [4, 6, 8] }, H: { values: [8, 10, 12, 16] }, V: { values: [2, 3, 5] } },
      where: ["(R * R * H) % 8 == 0", "H >= R"],
      text: gir("Kâğıt bardak, ağzı yukarıda dik koni biçimindedir: ağız yarıçapı {R} cm, yüksekliği {H} cm'dir (şekil).",
        "A paper cup is a right cone with its opening at the top: rim radius {R} cm, height {H} cm (figure).",
        "Ein Papierbecher ist ein gerader Kegel mit der Öffnung oben: Randradius {R} cm, Höhe {H} cm (Abbildung)."),
      figure: (v, f) => {
        const s = f.svg(320, 198), k = Math.min(75 / v.R, 140 / v.H), R = v.R * k, H = v.H * k, cx = 140, y = 32, ry = R * 0.2;
        s.add(f.poly([[cx - R, y], [cx + R, y], [cx, y + H]], "liq"), f.polyline([[cx - R, y], [cx, y + H], [cx + R, y]], "ln"), elips(f, cx, y, R, ry), f.line(cx, y, cx + R, y, "dash"), f.line(cx, y, cx, y + H, "dash"));
        s.add(et(f, cx + R / 2, y - ry - 9, v.R + " cm"), f.dimV(cx + R + 20, y, y + H, v.H + " cm"));
        return s;
      },
      parts: [
        say(2, "R * R * H", ["Bardak ağzına kadar kaç cm³ su alır?", "How much water (cm³) does the cup hold when full?", "Wie viel Wasser (cm³) fasst der volle Becher?"], ["3 · {=R*R} · {H} / 3 = {=R*R*H} cm³.", "3 · {=R*R} · {H} / 3 = {=R*R*H} cm³.", "3 · {=R*R} · {H} / 3 = {=R*R*H} cm³."]),
        say(2, "R * R * H / 8", ["Bardak, su yüksekliği {=H/2} cm olacak biçimde doldurulursa içinde kaç cm³ su olur?", "If filled to a water height of {=H/2} cm, how many cm³ of water are in the cup?", "Wie viele cm³ Wasser sind bei einer Füllhöhe von {=H/2} cm im Becher?"], ["Yarı yükseklikte yarıçap da yarıya iner: {=R*R*H} / 8 = {=R*R*H/8} cm³.", "At half height the radius halves too: {=R*R*H} / 8 = {=R*R*H/8} cm³.", "Bei halber Höhe halbiert sich auch der Radius: {=R*R*H} / 8 = {=R*R*H/8} cm³."]),
        say(2, "floor(V * 1000 / (R * R * H))", ["{V} litrelik bir sürahiden ağzına kadar dolu kaç bardak çıkar?", "How many completely full cups come from a {V} litre jug?", "Wie viele ganz volle Becher ergibt ein Krug mit {V} Litern?"], ["{=V*1000} : {=R*R*H} = {=floor(V*1000/(R*R*H))} tam bardak.", "{=V*1000} : {=R*R*H} gives {=floor(V*1000/(R*R*H))} full cups.", "{=V*1000} : {=R*R*H} ergibt {=floor(V*1000/(R*R*H))} volle Becher."]),
        say(2, "V * 1000 - R * R * H * floor(V * 1000 / (R * R * H))", ["Bu bardaklar doldurulunca sürahide kaç cm³ su kalır?", "How many cm³ remain in the jug after filling those cups?", "Wie viele cm³ bleiben nach dem Füllen im Krug?"], ["{=V*1000} − {=floor(V*1000/(R*R*H))} · {=R*R*H} = {=V*1000-R*R*H*floor(V*1000/(R*R*H))} cm³.", "{=V*1000} − {=floor(V*1000/(R*R*H))} · {=R*R*H} = {=V*1000-R*R*H*floor(V*1000/(R*R*H))} cm³.", "{=V*1000} − {=floor(V*1000/(R*R*H))} · {=R*R*H} = {=V*1000-R*R*H*floor(V*1000/(R*R*H))} cm³."]),
        yazi(["Deniz \"Bardak yarı yüksekliğine kadar doluysa yarısı dolu demektir\" diyor. Koninin kesitlerinin benzerliğini kullanarak bu görüşü değerlendiriniz.", "Deniz says: a cup filled to half its height is half full. Judge this using the similarity of the cone's cross-sections.", "Deniz sagt: Ist der Becher bis zur halben Höhe gefüllt, ist er halb voll. Beurteile das mit der Ähnlichkeit der Kegelschnitte."],
          ["Yanlıştır. Sudaki küçük koni bardağa benzerdir, benzerlik oranı 1/2'dir; hacim oranı (1/2)³ = 1/8 olur. Yarı yükseklikte {=R*R*H/8} cm³ su vardır, {=R*R*H/2} cm³ değil.", "False. The water cone is similar to the cup with ratio 1/2, so the volume ratio is (1/2)³ = 1/8. At half height there are {=R*R*H/8} cm³, not {=R*R*H/2} cm³.", "Falsch. Der Wasserkegel ist dem Becher ähnlich mit Faktor 1/2, das Volumenverhältnis ist 1/8. Bei halber Höhe sind es {=R*R*H/8} cm³, nicht {=R*R*H/2} cm³."],
          [["Görüşün yanlış olduğunu söyler.", "Says the claim is wrong.", "Sagt, dass es falsch ist."], ["Benzerlik oranını 1/2 olarak belirtir.", "States the similarity ratio 1/2.", "Nennt den Ähnlichkeitsfaktor 1/2."], ["Hacim oranını 1/8 bulur.", "Finds the volume ratio 1/8.", "Bestimmt das Volumenverhältnis 1/8."]]),
      ],
    },
    // --- heykel kaidesi ---
    {
      vars: { a: { min: 8, max: 12 }, b: { min: 4, max: 8 }, p: { min: 2, max: 4 }, h: { min: 5, max: 12 } },
      where: ["b < a - 1"],
      text: duz("Bir heykel kaidesi, üst üste iki kare dik prizmadan oluşuyor: alttaki bloğun taban kenarı {a} dm, yüksekliği {p} dm; üstte ortalanmış bloğun taban kenarı {b} dm, yüksekliği {h} dm'dir (şekil). Taş 1 dm³ başına 3 kg'dır.",
        "A statue pedestal consists of two square prisms: the lower block has base side {a} dm and height {p} dm; centred on it, the upper block has base side {b} dm and height {h} dm (figure). The stone weighs 3 kg per dm³.",
        "Ein Statuensockel besteht aus zwei quadratischen Prismen: unten Grundkante {a} dm, Höhe {p} dm; mittig darauf oben Grundkante {b} dm, Höhe {h} dm (Abbildung). Der Stein wiegt 3 kg pro dm³."),
      figure: (v, f) => {
        const s = f.svg(320, 210), k = Math.min(150 / v.a, 135 / (v.p + v.h + 0.4 * v.a)), A = v.a * k, B = v.b * k, P = v.p * k, H = v.h * k, cx = 130, y0 = 172;
        const kutu3 = (w, x, y, ht) => { const d = w * 0.28; s.add(f.poly([[x, y - ht], [x + w, y - ht], [x + w + d, y - ht - d * 0.7], [x + d, y - ht - d * 0.7]], "liq2"), f.poly([[x + w, y], [x + w + d, y - d * 0.7], [x + w + d, y - ht - d * 0.7], [x + w, y - ht]], "liq3"), f.rect(x, y - ht, w, ht, "liq"), f.rect(x, y - ht, w, ht, "ln"), f.polyline([[x, y - ht], [x + d, y - ht - d * 0.7], [x + w + d, y - ht - d * 0.7], [x + w + d, y - d * 0.7], [x + w, y]], "ln"), f.line(x + w, y - ht, x + w + d, y - ht - d * 0.7, "ln")); };
        kutu3(A, cx - A / 2, y0, P);
        const x2 = cx - A / 2 + (A * 0.28 - B * 0.28) / 2 + (A - B) / 2, y2 = y0 - P - ((A - B) * 0.28 * 0.7) / 2;
        kutu3(B, x2, y2, H);
        s.add(f.dimH(cx - A / 2, cx + A / 2, y0 + 10, "", true), et(f, cx, y0 + 24, v.a + " dm"), f.dimV(cx - A / 2 - 16, y0 - P, y0, v.p + " dm", true), f.dimV(x2 - 14, y2 - H, y2, v.h + " dm", true), et(f, x2 + B / 2, y2 - H + 14, v.b + " dm"));
        return s;
      },
      parts: [
        say(2, "a * a * p + b * b * h", ["Kaidenin toplam hacmi kaç dm³'tür?", "What is the total volume of the pedestal in dm³?", "Wie groß ist das Gesamtvolumen des Sockels in dm³?"], ["{=a*a} · {p} + {=b*b} · {h} = {=a*a*p+b*b*h} dm³.", "{=a*a} · {p} + {=b*b} · {h} = {=a*a*p+b*b*h} dm³.", "{=a*a} · {p} + {=b*b} · {h} = {=a*a*p+b*b*h} dm³."]),
        say(2, "3 * (a * a * p + b * b * h)", ["Kaidenin kütlesi kaç kg'dır?", "What is the mass of the pedestal in kg?", "Welche Masse hat der Sockel in kg?"], ["{=a*a*p+b*b*h} · 3 = {=3*(a*a*p+b*b*h)} kg.", "{=a*a*p+b*b*h} · 3 = {=3*(a*a*p+b*b*h)} kg.", "{=a*a*p+b*b*h} · 3 = {=3*(a*a*p+b*b*h)} kg."]),
        say(2, "a * a - b * b", ["Alt bloğun üst yüzünün açıkta kalan bölümü kaç dm²'dir?", "What area (dm²) of the top of the lower block stays visible?", "Welche Fläche (dm²) der Oberseite des unteren Blocks bleibt sichtbar?"], ["{=a*a} − {=b*b} = {=a*a-b*b} dm².", "{=a*a} − {=b*b} = {=a*a-b*b} dm².", "{=a*a} − {=b*b} = {=a*a-b*b} dm²."]),
        say(2, "a * a + 4 * a * p + 4 * b * h", ["Yere oturan taban hariç kaidenin görünen tüm yüzleri cilalanacaktır. Cilalanacak alan kaç dm²'dir?", "All visible faces except the base on the floor are polished. How many dm² is that?", "Alle sichtbaren Flächen außer der Standfläche werden poliert. Wie viel dm² sind das?"], ["Üstler {=a*a}, yanlar 4 · {a} · {p} + 4 · {b} · {h}; toplam {=a*a+4*a*p+4*b*h} dm².", "Tops {=a*a}, sides 4 · {a} · {p} + 4 · {b} · {h}; total {=a*a+4*a*p+4*b*h} dm².", "Oberseiten {=a*a}, Seiten 4 · {a} · {p} + 4 · {b} · {h}; zusammen {=a*a+4*a*p+4*b*h} dm²."]),
        yazi(["Kaidenin bütün boyutları iki katına çıkarılırsa kütle ve cilalanacak alan kaç katına çıkar? Gerekçesiyle açıklayınız.", "If all dimensions of the pedestal are doubled, by what factors do the mass and the polished area grow? Explain.", "Werden alle Maße des Sockels verdoppelt, um welche Faktoren wachsen Masse und Polierfläche? Begründe."],
          ["Benzer cisimlerde alanlar oranın karesi, hacimler küpü ile değişir. Kütle 2³ = 8 katına ({=24*(a*a*p+b*b*h)} kg), cilalanacak alan 2² = 4 katına ({=4*(a*a+4*a*p+4*b*h)} dm²) çıkar.", "For similar solids areas scale with the square and volumes with the cube of the factor. The mass grows 2³ = 8 times ({=24*(a*a*p+b*b*h)} kg), the polished area 2² = 4 times ({=4*(a*a+4*a*p+4*b*h)} dm²).", "Bei ähnlichen Körpern wachsen Flächen mit dem Quadrat, Volumen mit der dritten Potenz. Die Masse wird 8-mal ({=24*(a*a*p+b*b*h)} kg), die Polierfläche 4-mal so groß ({=4*(a*a+4*a*p+4*b*h)} dm²)."],
          [["Kütlenin 8 katına çıktığını söyler.", "States the mass grows 8 times.", "Nennt die 8-fache Masse."], ["Alanın 4 katına çıktığını söyler.", "States the area grows 4 times.", "Nennt die 4-fache Fläche."], ["Benzerlikte kare ve küp kuralını açıklar.", "Explains the square and cube rules.", "Erklärt Quadrat- und Kubikregel."]]),
      ],
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "yazili-mat-10-kati-model", topic: "mat-kati", level: 2, type: "yazili", ...KM[0], scenarios: [{}, ...KM.slice(1)] });

  // ---------- 3) Fonksiyon yargıları ----------
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const yargi = (vars, where, text, statements, steps, figure) => ({ vars: { ...vars, ...FL }, where, text, statements, steps, figure });
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const sb = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  const incele = (tr, en, de) => T(tr + " Aşağıdaki yargıları inceleyiniz.", en + " Examine the statements below.", de + " Prüfe die folgenden Aussagen.");
  const PF = [[2, 4, 6, 1, 3, 5], [3, 1, 5, 6, 2, 4], [4, 6, 2, 5, 1, 3], [5, 3, 1, 2, 6, 4], [6, 5, 4, 3, 2, 1], [2, 5, 1, 6, 4, 3]];
  const PG = [[3, 5, 2, 6, 1, 4], [6, 4, 1, 3, 5, 2], [2, 6, 5, 1, 4, 3], [4, 1, 6, 2, 3, 5], [5, 2, 4, 6, 3, 1], [1, 3, 6, 5, 2, 4]];
  const tabloF = (T6, ix, x) => `pick(${ix}, ${T6.map((r) => `pick(${x}, ${r.join(", ")})`).join(", ")})`;
  const ters = (T6, ix, y) => `pick(${ix}, ${T6.map((r) => `pick(${y}, ${[1, 2, 3, 4, 5, 6].map((v) => r.indexOf(v) + 1).join(", ")})`).join(", ")})`;
  const FY = [
    // --- tablo: bileşke ve ters ---
    yargi({ i: { min: 1, max: 6 }, j: { min: 1, max: 6 }, u: { min: 1, max: 6 }, w: { min: 1, max: 6 }, z: { min: 1, max: 6 }, fg: tabloF(PF, "i", tabloF(PG, "j", "u")), gf: tabloF(PG, "j", tabloF(PF, "i", "w")), ti: ters(PF, "i", "z") }, ["u != w"],
      incele("1'den 6'ya kadar tam sayılarda tanımlı f ve g fonksiyonlarının değerleri tabloda verilmiştir.", "The table gives the values of the functions f and g defined on the integers 1 to 6.", "Die Tabelle zeigt die Werte der auf den Zahlen 1 bis 6 definierten Funktionen f und g."),
      [B("(f ∘ g)({u}) = {=if(s1 == 1, fg, fg % 6 + 1)} olur.", "(f ∘ g)({u}) = {=if(s1 == 1, fg, fg % 6 + 1)}.", "(f ∘ g)({u}) = {=if(s1 == 1, fg, fg % 6 + 1)}.", "s1 == 1"),
        B("(g ∘ f)({w}) = {=if(s2 == 1, gf, gf % 6 + 1)} olur.", "(g ∘ f)({w}) = {=if(s2 == 1, gf, gf % 6 + 1)}.", "(g ∘ f)({w}) = {=if(s2 == 1, gf, gf % 6 + 1)}.", "s2 == 1"),
        B("f⁻¹({z}) = {=if(s3 == 1, ti, ti % 6 + 1)} olur.", "f⁻¹({z}) = {=if(s3 == 1, ti, ti % 6 + 1)}.", "f⁻¹({z}) = {=if(s3 == 1, ti, ti % 6 + 1)}.", "s3 == 1")],
      L3(["(f ∘ g)({u}) = f(g({u})) = {fg}.", "(g ∘ f)({w}) = g(f({w})) = {gf}.", "f({ti}) = {z} olduğundan f⁻¹({z}) = {ti}."],
        ["(f ∘ g)({u}) = f(g({u})) = {fg}.", "(g ∘ f)({w}) = g(f({w})) = {gf}.", "Since f({ti}) = {z}, f⁻¹({z}) = {ti}."],
        ["(f ∘ g)({u}) = f(g({u})) = {fg}.", "(g ∘ f)({w}) = g(f({w})) = {gf}.", "Wegen f({ti}) = {z} ist f⁻¹({z}) = {ti}."]),
      (v, f) => {
        const s = f.svg(320, 108), F = PF[v.i - 1], G = PG[v.j - 1];
        tablo(f, s, 16, 8, [72, 36, 36, 36, 36, 36, 36], [["x", 1, 2, 3, 4, 5, 6], ["f(x)", ...F], ["g(x)", ...G]], 28);
        return s;
      }),
    // --- doğrusal fonksiyon ve tersi ---
    yargi({ m: { min: 2, max: 4 }, w: { min: 1, max: 4 }, t: { min: 2, max: 7 }, n: "(m - 1) * w" }, ["n <= 9"],
      incele("Şekilde f(x) = {m}x + {n} fonksiyonunun grafiği verilmiştir.", "The figure shows the graph of f(x) = {m}x + {n}.", "Die Abbildung zeigt den Graphen von f(x) = {m}x + {n}."),
      [B("f⁻¹({=m*t+n}) = {=t + 1 - s1} olur.", "f⁻¹({=m*t+n}) = {=t + 1 - s1}.", "f⁻¹({=m*t+n}) = {=t + 1 - s1}.", "s1 == 1"),
        B("(f ∘ f)(x) = {=m*m}x + {=m*n + n * s2} olur.", "(f ∘ f)(x) = {=m*m}x + {=m*n + n * s2}.", "(f ∘ f)(x) = {=m*m}x + {=m*n + n * s2}.", "s2 == 1"),
        B("f ile f⁻¹ fonksiyonlarının grafikleri apsisi {=(1 - 2 * s3) * w} olan noktada kesişir.", "The graphs of f and f⁻¹ meet at the point with x-coordinate {=(1 - 2 * s3) * w}.", "Die Graphen von f und f⁻¹ schneiden sich im Punkt mit der x-Koordinate {=(1 - 2 * s3) * w}.", "s3 == 1")],
      L3(["f(x) = {=m*t+n} için {m}x + {n} = {=m*t+n}, x = {t}.", "(f ∘ f)(x) = {m}({m}x + {n}) + {n} = {=m*m}x + {=m*n+n}.", "f ve f⁻¹ grafikleri y = x üzerinde kesişir: {m}x + {n} = x, x = −{w}."],
        ["For f(x) = {=m*t+n}: {m}x + {n} = {=m*t+n}, x = {t}.", "(f ∘ f)(x) = {m}({m}x + {n}) + {n} = {=m*m}x + {=m*n+n}.", "The graphs meet on y = x: {m}x + {n} = x, x = −{w}."],
        ["Für f(x) = {=m*t+n}: {m}x + {n} = {=m*t+n}, x = {t}.", "(f ∘ f)(x) = {m}({m}x + {n}) + {n} = {=m*m}x + {=m*n+n}.", "Die Graphen schneiden sich auf y = x: {m}x + {n} = x, x = −{w}."]),
      (v, f) => {
        const s = f.svg(320, 200), x0 = -3, x1 = 3, top = v.m * x1 + v.n, bot = v.m * x0 + v.n;
        const d = duzlem(f, s, x0 - 1, x1 + 1, Math.min(bot, -2), top, { h: 150, x0: 48, w: 224 });
        s.add(d.egri((x) => v.m * x + v.n, x0, x1));
        nokta(f, s, d.P(0, v.n));
        s.add(et(f, d.X(0) - 7, d.Y(v.n) - 4, String(v.n), { a: "end" }), et(f, d.X(x1) - 24, d.Y(top) + 6, "y = f(x)", { a: "end" }));
        return s;
      }),
    // --- tek fonksiyon grafiği ---
    yargi({ p: { min: 1, max: 4 }, e: { min: 1, max: 4 }, q: "p + e" }, [],
      incele("Gerçek sayılarda tanımlı f fonksiyonu tek fonksiyondur. Şekilde f grafiğinin yalnız x ≥ 0 için olan bölümü verilmiştir.", "The function f, defined on the real numbers, is odd. The figure shows only the part of its graph for x ≥ 0.", "Die auf den reellen Zahlen definierte Funktion f ist ungerade. Die Abbildung zeigt nur den Teil des Graphen für x ≥ 0."),
      [B("f(−2) + f(5) = {=q - p + (1 - s1) * 2 * p} olur.", "f(−2) + f(5) = {=q - p + (1 - s1) * 2 * p}.", "f(−2) + f(5) = {=q - p + (1 - s1) * 2 * p}.", "s1 == 1"),
        B(`g(x) = x · f(x) fonksiyonu ${sb("s2", "çift", "tek")} fonksiyondur.`, `The function g(x) = x · f(x) is ${sb("s2", "even", "odd")}.`, `Die Funktion g(x) = x · f(x) ist ${sb("s2", "gerade", "ungerade")}.`, "s2 == 1"),
        B("f(x) = −{q} denkleminin bir kökü {if:s3 == 1|x = −5|x = 5} olur.", "One root of f(x) = −{q} is {if:s3 == 1|x = −5|x = 5}.", "Eine Lösung von f(x) = −{q} ist {if:s3 == 1|x = −5|x = 5}.", "s3 == 1")],
      L3(["Tek fonksiyonda f(−x) = −f(x); f(−2) = −{p}, f(5) = {q}.", "Toplam {=q-p}. x · f(x) çarpımında (−x)(−f(x)) = x · f(x), yani çifttir.", "f(−5) = −{q} olduğundan kök x = −5."],
        ["For an odd function f(−x) = −f(x); f(−2) = −{p}, f(5) = {q}.", "Sum {=q-p}. For x · f(x): (−x)(−f(x)) = x · f(x), so it is even.", "f(−5) = −{q}, so x = −5 is a root."],
        ["Für ungerade Funktionen gilt f(−x) = −f(x); f(−2) = −{p}, f(5) = {q}.", "Summe {=q-p}. (−x)(−f(x)) = x · f(x): x · f(x) ist gerade.", "Wegen f(−5) = −{q} ist x = −5 eine Lösung."]),
      (v, f) => {
        const s = f.svg(320, 196), d = duzlem(f, s, -1, 6, 0, v.q * 1.25, { h: 140, x0: 46, w: 230 });
        s.add(f.polyline([d.P(0, 0), d.P(2, v.p), d.P(5, v.q)], "plot"));
        d.iz(2, v.p); d.iz(5, v.q); nokta(f, s, d.P(2, v.p)); nokta(f, s, d.P(5, v.q));
        s.add(et(f, d.X(2), d.Y(0) + 13, "2"), et(f, d.X(5), d.Y(0) + 13, "5"), et(f, d.X(0) - 7, d.Y(v.p), String(v.p), { a: "end" }), et(f, d.X(0) - 7, d.Y(v.q), String(v.q), { a: "end" }));
        return s;
      }),
    // --- dönüşüm ---
    yargi({ h: { min: 2, max: 5 }, a: { min: 1, max: 4 }, b: { min: 1, max: 6 } }, ["b != h"],
      incele("Şekilde [0, 6] aralığında tanımlı f fonksiyonunun grafiği verilmiştir. g(x) = −f(x − {a}) + {b} fonksiyonu tanımlanıyor.", "The figure shows the graph of f defined on [0, 6]. The function g(x) = −f(x − {a}) + {b} is defined.", "Die Abbildung zeigt den Graphen der auf [0, 6] definierten Funktion f. Es sei g(x) = −f(x − {a}) + {b}."),
      [B("g({=a+2}) = {=b - h + (1 - s1) * 2 * h} olur.", "g({=a+2}) = {=b - h + (1 - s1) * 2 * h}.", "g({=a+2}) = {=b - h + (1 - s1) * 2 * h}.", "s1 == 1"),
        B("g fonksiyonunun en büyük değeri {=b + (1 - s2) * h} olur.", "The greatest value of g is {=b + (1 - s2) * h}.", "Der größte Wert von g ist {=b + (1 - s2) * h}.", "s2 == 1"),
        B("g fonksiyonunun tanım kümesi {if:s3 == 1|[{a}, {=a+6}]|[−{a}, {=6-a}]} aralığıdır.", "The domain of g is {if:s3 == 1|[{a}, {=a+6}]|[−{a}, {=6-a}]}.", "Der Definitionsbereich von g ist {if:s3 == 1|[{a}, {=a+6}]|[−{a}, {=6-a}]}.", "s3 == 1")],
      L3(["g({=a+2}) = −f(2) + {b} = {=b-h}.", "f(x) en az 0 olduğundan g en çok {b} olur.", "x − {a} sayısı [0, 6] aralığında olmalı: x ∈ [{a}, {=a+6}]."],
        ["g({=a+2}) = −f(2) + {b} = {=b-h}.", "Since f(x) is at least 0, g is at most {b}.", "x − {a} must lie in [0, 6]: x ∈ [{a}, {=a+6}]."],
        ["g({=a+2}) = −f(2) + {b} = {=b-h}.", "Da f(x) mindestens 0 ist, ist g höchstens {b}.", "x − {a} muss in [0, 6] liegen: x ∈ [{a}, {=a+6}]."]),
      (v, f) => {
        const s = f.svg(320, 180), d = duzlem(f, s, -1, 7, 0, v.h * 1.4, { h: 120, x0: 46, w: 232 });
        s.add(f.polyline([d.P(0, 0), d.P(2, v.h), d.P(4, v.h), d.P(6, 0)], "plot"));
        d.iz(2, v.h); d.iz(4, v.h);
        s.add(et(f, d.X(2), d.Y(0) + 13, "2"), et(f, d.X(4), d.Y(0) + 13, "4"), et(f, d.X(6), d.Y(0) + 13, "6"), et(f, d.X(0) - 7, d.Y(v.h), String(v.h), { a: "end" }), et(f, d.X(3), d.Y(v.h) - 9, "y = f(x)"));
        return s;
      }),
    // --- köklü ve rasyonel fonksiyon ---
    yargi({ a: { min: 2, max: 6 }, b: { min: 1, max: 5 }, c: { min: 2, max: 4 }, m: { min: 2, max: 5 }, r: { min: 1, max: 6 }, e: { min: 1, max: 6 } }, ["a != b", "m != e"],
      incele("f(x) = √(x − {a}) + {b} ve g(x) = ({m}x + {r}) / (x − {e}) fonksiyonları veriliyor (şekilde f grafiği vardır).", "The functions f(x) = √(x − {a}) + {b} and g(x) = ({m}x + {r}) / (x − {e}) are given (the figure shows the graph of f).", "Gegeben sind f(x) = √(x − {a}) + {b} und g(x) = ({m}x + {r}) / (x − {e}) (die Abbildung zeigt den Graphen von f)."),
      [B("f fonksiyonunun en geniş tanım kümesi x ≥ {=if(s1 == 1, a, b)} koşulunu sağlayan gerçek sayılardır.", "The largest domain of f consists of the real numbers with x ≥ {=if(s1 == 1, a, b)}.", "Der größtmögliche Definitionsbereich von f besteht aus den reellen Zahlen mit x ≥ {=if(s1 == 1, a, b)}.", "s1 == 1"),
        B("f⁻¹({=b+c}) = {=a + c * c + (1 - s2) * (c - c * c)} olur.", "f⁻¹({=b+c}) = {=a + c * c + (1 - s2) * (c - c * c)}.", "f⁻¹({=b+c}) = {=a + c * c + (1 - s2) * (c - c * c)}.", "s2 == 1"),
        B("g fonksiyonunun görüntü kümesinde bulunmayan gerçek sayı {=if(s3 == 1, m, e)} olur.", "The real number missing from the range of g is {=if(s3 == 1, m, e)}.", "Die reelle Zahl, die nicht im Wertebereich von g liegt, ist {=if(s3 == 1, m, e)}.", "s3 == 1")],
      L3(["Kök içi negatif olamaz: x ≥ {a}.", "f(x) = {=b+c} için √(x − {a}) = {c}, x = {=a+c*c}.", "g(x) = {m} olsaydı {m}x + {r} = {m}x − {=m*e} olurdu; bu imkânsızdır."],
        ["The radicand cannot be negative: x ≥ {a}.", "For f(x) = {=b+c}: √(x − {a}) = {c}, x = {=a+c*c}.", "g(x) = {m} would give {m}x + {r} = {m}x − {=m*e}, which is impossible."],
        ["Der Radikand darf nicht negativ sein: x ≥ {a}.", "Für f(x) = {=b+c}: √(x − {a}) = {c}, x = {=a+c*c}.", "g(x) = {m} ergäbe {m}x + {r} = {m}x − {=m*e}, das ist unmöglich."]),
      (v, f) => {
        const s = f.svg(320, 180), d = duzlem(f, s, -1, v.a + 12, 0, v.b + 4.5, { h: 120, x0: 46, w: 232 });
        s.add(d.egri((x) => Math.sqrt(Math.max(0, x - v.a)) + v.b, v.a, v.a + 11));
        nokta(f, s, d.P(v.a, v.b));
        s.add(et(f, d.X(v.a) + 9, d.Y(v.b) - 1, "(" + v.a + ", " + v.b + ")", { a: "start" }), et(f, d.X(v.a + 9), d.Y(v.b + 3) - 12, "y = f(x)"));
        return s;
      }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-fonksiyon-yargi-uc", topic: "mat-fonksiyon", level: 2, type: "statements", ...FY[0], scenarios: [{}, ...FY.slice(1)] });
})();
