// MATEMATİK · 10. sınıf (Maarif MAT.10 Geometri ve Sayılar): paralelkenarın açı, kenar ve yükseklik özellikleri;
// mutlak değerle tolerans aralıkları; eşkenar üçgende iç noktanın kenarlara uzaklıkları, bölünme ve köşe kesme (şekilli)
// (#286). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her
// kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-paralelkenar-tolerans-eskenar.js paralelkenarı ve eşkenar üçgeni koordinatlarla kurarak,
// mutlak değer eşitsizliklerini tam sayıları tek tek deneyerek bağımsız olarak hesaplar.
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
  const foot = (P, U, V) => { const dx = V[0] - U[0], dy = V[1] - U[1], t = ((P[0] - U[0]) * dx + (P[1] - U[1]) * dy) / (dx * dx + dy * dy); return [U[0] + t * dx, U[1] + t * dy]; };
  const mid = (U, V, k = 0.5) => [U[0] + (V[0] - U[0]) * k, U[1] + (V[1] - U[1]) * k];
  // paralelkenar ABCD: A sol alt, B sağ alt, C sağ üst, D sol üst
  const PA = [50, 150], PB = [220, 150], PC = [280, 50], PD = [110, 50];
  const pk = (f, o = {}) => {
    const s = f.svg(320, 196);
    s.add(f.poly([PA, PB, PC, PD], "liq"), f.poly([PA, PB, PC, PD], "ln thick"));
    s.add(f.text(PA[0] - 10, PA[1] + 12, "A", { cls: "b" }), f.text(PB[0] + 8, PB[1] + 12, "B", { cls: "b" }), f.text(PC[0] + 10, PC[1] - 4, "C", { cls: "b" }), f.text(PD[0] - 10, PD[1] - 6, "D", { cls: "b" }));
    (o.ek || []).forEach((e) => s.add(e));
    if (o.alt) s.add(f.text(160, 188, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // sayı doğrusu: [lo, hi] aralığı, gölgeli bölge, işaretli noktalar
  const nd = (f, lo, hi, bolge, o = {}) => {
    const s = f.svg(320, 120), X = (v) => 30 + ((v - lo) / (hi - lo)) * 260, y = 64;
    s.add(f.arrow(16, y, 306, y, "ln"));
    bolge.forEach(([p, q, dolu]) => { s.add(f.line(X(p), y, X(q), y, "acc thick")); [p, q].forEach((v) => s.add(f.circle(X(v), y, 5, dolu ? "obj" : "ghost"), f.circle(X(v), y, 5, "ln"))); });
    (o.yazi || []).forEach(([v, t]) => s.add(f.line(X(v), y - 6, X(v), y + 6, "thin"), f.text(X(v), y + 22, t, { size: 11, cls: "b" })));
    if (o.ust) s.add(f.text(160, 24, o.ust, { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(160, 108, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // eşkenar üçgen ABC
  const EA = [160, 22], EB = [62, 192], EC = [258, 192];
  const ek = (f, o = {}) => {
    const s = f.svg(320, 230);
    s.add(f.poly([EA, EB, EC], "liq"), f.poly([EA, EB, EC], "ln thick"));
    s.add(f.text(EA[0], EA[1] - 8, "A", { cls: "b" }), f.text(EB[0] - 10, EB[1] + 12, "B", { cls: "b" }), f.text(EC[0] + 10, EC[1] + 12, "C", { cls: "b" }));
    (o.ek || []).forEach((e) => s.add(e));
    if (o.alt) s.add(f.text(160, 222, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // iç nokta ve kenarlara dikmeler
  const icNokta = (f, et) => {
    const P = [150, 128], kenar = [[EB, EC], [EA, EC], [EA, EB]], out = [];
    kenar.forEach(([U, V], i) => { const H = foot(P, U, V), M = mid(P, H, 0.5), nx = (H[1] - P[1]) * 0, off = i === 0 ? [12, 0] : i === 1 ? [6, -10] : [-6, -10]; out.push(f.line(P[0], P[1], H[0], H[1], "dash"), f.circle(H[0], H[1], 2.5, "obj")); if (et[i] != null) out.push(f.text(M[0] + off[0], M[1] + off[1] + nx, et[i], { size: 12, cls: "b", halo: true })); });
    out.push(f.circle(P[0], P[1], 3.5, "acc"), f.text(P[0] - 10, P[1] + 4, "P", { size: 12, cls: "b" }));
    return out;
  };
  const SEKIL = {
    "mat-10-paralelkenar-aci": [
      (v, f) => pk(f, { ek: [f.text(PA[0] + 24, PA[1] - 8, v.a + "°", { size: 12, cls: "b" }), f.text(PB[0] - 6, PB[1] - 10, "?", { size: 13, cls: "b" })] }),
      (v, f) => { const E = [PD[0] + (PC[0] - PD[0]) * (v.p / v.q), 50]; return pk(f, { ek: [f.line(PA[0], PA[1], E[0], E[1], "acc"), f.circle(E[0], E[1], 3, "obj"), f.text(E[0], E[1] - 8, "E", { cls: "b" }), f.text(PA[0] + (PB[0] - PA[0]) / 2, PA[1] + 16, "|AB| = " + v.q, { size: 11, cls: "b" }), f.text(PA[0] + 2, (PA[1] + PD[1]) / 2 - 6, "|AD| = " + v.p, { size: 11, cls: "b", a: "end" }), f.text((E[0] + PC[0]) / 2, 40, "?", { size: 13, cls: "b" })], alt: L(f, "[AE] açıortay", "AE bisects angle A", "AE halbiert den Winkel A") }); },
      (v, f) => pk(f, { ek: [f.text(PA[0] + 52, PA[1] - 8, "(2t + " + v.c + ")°", { size: 11, cls: "b" }), f.text(PC[0] - 64, PC[1] + 14, "(3t − " + v.d + ")°", { size: 11, cls: "b" }), f.text(PB[0] - 6, PB[1] - 10, "?", { size: 13, cls: "b" })] }),
      (v, f) => { const H = foot(PD, PA, PB), F = foot(PB, PA, PD); return pk(f, { ek: [f.line(PD[0], PD[1], H[0], H[1], "dash"), f.line(PB[0], PB[1], F[0], F[1], "dash"), f.text(H[0] + 12, (PD[1] + H[1]) / 2, String(v.h), { size: 12, cls: "b", halo: true }), f.text((PB[0] + F[0]) / 2 + 4, (PB[1] + F[1]) / 2 - 8, "?", { size: 13, cls: "b", halo: true }), f.text(PA[0] + 120, PA[1] + 16, "|AB| = " + v.q, { size: 11, cls: "b" }), f.text(PA[0] + 2, (PA[1] + PD[1]) / 2 - 6, "|AD| = " + v.p, { size: 11, cls: "b", a: "end" })] }); },
      (v, f) => pk(f, { ek: [f.text(PA[0] + (PB[0] - PA[0]) / 2, PA[1] + 16, "|AB| = |AD| + " + v.r, { size: 11, cls: "b" }), f.text(PA[0] + 2, (PA[1] + PD[1]) / 2 - 6, "|AD| = ?", { size: 11, cls: "b", a: "end" })], alt: L(f, "çevre = " + v.P, "perimeter = " + v.P, "Umfang = " + v.P) }),
    ],
    "mat-10-tolerans-mutlak": [
      (v, f) => nd(f, v.a - v.b - 2, v.a + v.b + 2, [[v.a - v.b, v.a + v.b, true]], { yazi: [[v.a - v.b, String(v.a - v.b)], [v.a, String(v.a)], [v.a + v.b, String(v.a + v.b)]], ust: "|x − " + v.a + "| ≤ " + v.b, alt: L(f, "kaç tam sayı?", "how many integers?", "wie viele ganze Zahlen?") }),
      (v, f) => nd(f, v.m - 4, v.M + 4, [[v.m, v.M, true]], { yazi: [[v.m, v.m + " °C"], [v.M, v.M + " °C"]], ust: "|T − a| ≤ b", alt: L(f, "b = ?", "b = ?", "b = ?") }),
      (v, f) => nd(f, (v.c - v.d) / 2 - 2, (v.c + v.d) / 2 + 2, [[(v.c - v.d) / 2, (v.c + v.d) / 2, false]], { ust: "|2x − " + v.c + "| < " + v.d, alt: L(f, "kaç tam sayı?", "how many integers?", "wie viele ganze Zahlen?") }),
      (v, f) => nd(f, 0, v.N + 1, [[1, v.a - v.b, true], [v.a + v.b, v.N, true]], { yazi: [[1, "1"], [v.a, String(v.a)], [v.N, String(v.N)]], ust: "|x − " + v.a + "| ≥ " + v.b, alt: L(f, "1 ile " + v.N + " arası kaç tam sayı?", "how many integers from 1 to " + v.N + "?", "wie viele ganze Zahlen von 1 bis " + v.N + "?") }),
      (v, f) => nd(f, v.a - v.b - 2, v.a + v.b + 2, [[v.a - v.b, v.a + v.b, true]], { yazi: [[v.a, String(v.a)]], ust: "|x − " + v.a + "| ≤ " + v.b, alt: L(f, "tam sayı çözümlerin toplamı = ?", "sum of integer solutions = ?", "Summe der ganzzahligen Lösungen = ?") }),
    ],
    "mat-10-eskenar-ucgen": [
      (v, f) => ek(f, { ek: icNokta(f, [String(v.u1), String(v.u2), String(v.u3)]), alt: L(f, "yükseklik = ?", "height = ?", "Höhe = ?") }),
      (v, f) => ek(f, { ek: icNokta(f, [String(v.u1), String(v.u2), "?"]), alt: L(f, "yükseklik = " + v.h, "height = " + v.h, "Höhe = " + v.h) }),
      (v, f) => { const g = Math.min(v.n, 12), out = []; for (let i = 1; i < g; i++) { const k = i / g, P1 = mid(EA, EB, k), P2 = mid(EA, EC, k), Q1 = mid(EB, EC, k), Q2 = mid(EB, EA, k), R1 = mid(EC, EA, k), R2 = mid(EC, EB, k); out.push(f.line(P1[0], P1[1], P2[0], P2[1], "thin"), f.line(Q1[0], Q1[1], Q2[0], Q2[1], "thin"), f.line(R1[0], R1[1], R2[0], R2[1], "thin")); } return ek(f, { ek: out, alt: L(f, "her kenar " + v.n + " eş parçaya bölündü", "each side cut into " + v.n + " equal parts", "jede Seite in " + v.n + " gleiche Teile") }); },
      (v, f) => { const D = mid(EB, EC, 0.32); return ek(f, { ek: [f.line(EA[0], EA[1], D[0], D[1], "acc"), f.circle(D[0], D[1], 3, "obj"), f.text(D[0], D[1] + 14, "D", { cls: "b" }), f.text(EA[0] - 12, EA[1] + 30, v.a + "°", { size: 12, cls: "b", halo: true }), f.text(D[0] + 16, D[1] - 8, "?", { size: 13, cls: "b" })] }); },
      (v, f) => { const k = 0.28, A1 = mid(EA, EB, k), A2 = mid(EA, EC, k), B1 = mid(EB, EA, k), B2 = mid(EB, EC, k), C1 = mid(EC, EB, k), C2 = mid(EC, EA, k); return ek(f, { ek: [f.poly([A1, A2, C2, C1, B2, B1], "liq3"), f.poly([A1, A2, C2, C1, B2, B1], "ln thick"), f.line(A1[0], A1[1], A2[0], A2[1], "dash"), f.text(EA[0] + 22, EA[1] + 22, String(v.c), { size: 11, cls: "b" }), f.text(160, 206, "|BC| = " + v.a, { size: 11, cls: "b" })], alt: L(f, "altıgenin çevresi = ?", "perimeter of the hexagon = ?", "Umfang des Sechsecks = ?") }); },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const DER = { tr: "derece", en: "degrees", de: "Grad" };
  const CM = { tr: "cm", en: "cm", de: "cm" };

  // ---------- 1) Paralelkenar ----------
  add({
    id: "mat-10-paralelkenar-aci", topic: "mat-geometri", level: 1,
    ...K({ a: { min: 40, max: 85 }, x: "180 - a", d1: "a", d2: "90 - a / 2", d3: "360 - 2 * a", d4: "180 - a + 10" }, ["a % 5 == 0"],
      T("Şekildeki ABCD paralelkenarında m(DAB) = {a}°'dir. m(ABC) kaç derecedir?",
        "In parallelogram ABCD in the figure, angle DAB measures {a}°. What is the measure of angle ABC, in degrees?",
        "Im Parallelogramm ABCD der Abbildung ist der Winkel DAB {a}° groß. Wie groß ist der Winkel ABC, in Grad?"),
      S(["Paralelkenarda ardışık iki açının toplamı 180°'dir.", "m(ABC) = 180° − {a}°.", "m(ABC) = {x}°."],
        ["In a parallelogram, two consecutive angles add up to 180°.", "ABC = 180° − {a}°.", "ABC = {x}°."],
        ["Im Parallelogramm ergeben zwei benachbarte Winkel zusammen 180°.", "ABC = 180° − {a}°.", "ABC = {x}°."]), { unit: DER }),
    // Kurgular: komşu açı, açıortayın kestiği parça, ifadeli karşı açılar, ikinci yükseklik, çevreden kenar
    scenarios: [
      {},
      K({ p: { min: 4, max: 14 }, r: { min: 2, max: 10 }, q: "p + r", x: "q - p", d1: "p", d2: "q", d3: "q + p", d4: "x + 1" }, [],
        T("Şekildeki ABCD paralelkenarında |AB| = {q} cm, |AD| = {p} cm dir. A açısının açıortayı [DC] kenarını E noktasında kesiyor. |EC| kaç cm'dir?",
          "In parallelogram ABCD in the figure, AB = {q} cm and AD = {p} cm. The bisector of angle A meets side DC at E. How long is EC, in cm?",
          "Im Parallelogramm ABCD der Abbildung ist AB = {q} cm und AD = {p} cm. Die Winkelhalbierende von A schneidet die Seite DC in E. Wie lang ist EC, in cm?"),
        S(["AB ∥ DC olduğundan m(DEA) = m(EAB) = m(DAE).", "ADE ikizkenar üçgendir: |DE| = |AD| = {p} cm.", "|EC| = {q} − {p} = {x} cm."],
          ["Since AB ∥ DC, angle DEA = angle EAB = angle DAE.", "Triangle ADE is isosceles: DE = AD = {p} cm.", "EC = {q} − {p} = {x} cm."],
          ["Wegen AB ∥ DC gilt Winkel DEA = EAB = DAE.", "Das Dreieck ADE ist gleichschenklig: DE = AD = {p} cm.", "EC = {q} − {p} = {x} cm."]), { unit: CM, level: 2 }),
      K({ t: { min: 20, max: 40 }, c: { min: 5, max: 30 }, d: "t - c", A: "2 * t + c", x: "180 - A", d1: "A", d2: "t", d3: "180 - t", d4: "x + 10" }, ["A < 90", "d > 0"],
        T("Şekildeki ABCD paralelkenarında m(DAB) = (2t + {c})° ve m(BCD) = (3t − {d})°'dir. m(ABC) kaç derecedir?",
          "In parallelogram ABCD in the figure, angle DAB = (2t + {c})° and angle BCD = (3t − {d})°. What is angle ABC, in degrees?",
          "Im Parallelogramm ABCD der Abbildung ist Winkel DAB = (2t + {c})° und Winkel BCD = (3t − {d})°. Wie groß ist Winkel ABC, in Grad?"),
        S(["Paralelkenarda karşı açılar eşittir: 2t + {c} = 3t − {d}.", "t = {=c+d}; m(DAB) = {A}°.", "m(ABC) = 180° − {A}° = {x}°."],
          ["Opposite angles are equal: 2t + {c} = 3t − {d}.", "t = {=c+d}; angle DAB = {A}°.", "ABC = 180° − {A}° = {x}°."],
          ["Gegenüberliegende Winkel sind gleich: 2t + {c} = 3t − {d}.", "t = {=c+d}; Winkel DAB = {A}°.", "ABC = 180° − {A}° = {x}°."]), { unit: DER, level: 2 }),
      K({ p: { min: 4, max: 15 }, q: { min: 6, max: 20 }, h: { min: 3, max: 14 }, x: "q * h / p", d1: "q * h", d2: "p * h / q", d3: "h", d4: "q * h / (p + q)" }, ["(q * h) % p == 0", "h < p", "p != q", "q * h / p < q"],
        T("Şekildeki ABCD paralelkenarında |AB| = {q} cm, |AD| = {p} cm ve D köşesinden [AB] kenarına inen yükseklik {h} cm'dir. B köşesinden [AD] kenarına inen yükseklik kaç cm'dir?",
          "In parallelogram ABCD in the figure, AB = {q} cm, AD = {p} cm, and the height from D to side AB is {h} cm. What is the height from B to side AD, in cm?",
          "Im Parallelogramm ABCD der Abbildung ist AB = {q} cm, AD = {p} cm, und die Höhe von D auf die Seite AB ist {h} cm. Wie lang ist die Höhe von B auf die Seite AD, in cm?"),
        S(["Alan = taban · yükseklik = {q} · {h} = {=q*h} cm².", "Aynı alan [AD] tabanıyla: {p} · y = {=q*h}.", "y = {=q*h} ÷ {p} = {x} cm."],
          ["Area = base · height = {q} · {h} = {=q*h} cm².", "The same area with base AD: {p} · y = {=q*h}.", "y = {=q*h} ÷ {p} = {x} cm."],
          ["Fläche = Grundseite · Höhe = {q} · {h} = {=q*h} cm².", "Dieselbe Fläche mit Grundseite AD: {p} · y = {=q*h}.", "y = {=q*h} ÷ {p} = {x} cm."]), { unit: CM, level: 2 }),
      K({ p: { min: 4, max: 20 }, r: { min: 2, max: 12 }, P: "2 * (2 * p + r)", x: "p", d1: "p + r", d2: "P / 4", d3: "P / 2", d4: "p + 1" }, ["P % 4 != 0"],
        T("Şekildeki ABCD paralelkenarının çevresi {P} cm'dir ve [AB] kenarı, [AD] kenarından {r} cm uzundur. |AD| kaç cm'dir?",
          "Parallelogram ABCD in the figure has a perimeter of {P} cm, and side AB is {r} cm longer than side AD. How long is AD, in cm?",
          "Das Parallelogramm ABCD der Abbildung hat einen Umfang von {P} cm, und die Seite AB ist {r} cm länger als AD. Wie lang ist AD, in cm?"),
        S(["|AD| = k olsun; |AB| = k + {r}.", "Çevre: 2 · (k + k + {r}) = {P} ⇒ 2k + {r} = {=P/2}.", "k = ({=P/2} − {r}) ÷ 2 = {x} cm."],
          ["Let AD = k; then AB = k + {r}.", "Perimeter: 2 · (k + k + {r}) = {P} ⇒ 2k + {r} = {=P/2}.", "k = ({=P/2} − {r}) ÷ 2 = {x} cm."],
          ["Sei AD = k; dann AB = k + {r}.", "Umfang: 2 · (k + k + {r}) = {P} ⇒ 2k + {r} = {=P/2}.", "k = ({=P/2} − {r}) ÷ 2 = {x} cm."]), { unit: CM }),
    ],
  });

  // ---------- 2) Mutlak değer ve tolerans ----------
  add({
    id: "mat-10-tolerans-mutlak", topic: "mat-mutlak", level: 1,
    ...K({ a: { min: 3, max: 25 }, b: { min: 2, max: 12 }, x: "2 * b + 1", d1: "2 * b", d2: "b + 1", d3: "2 * b - 1", d4: "2 * b + 2" }, [],
      T("|x − {a}| ≤ {b} eşitsizliğini sağlayan kaç tam sayı vardır (şekil)?",
        "How many integers satisfy |x − {a}| ≤ {b} (figure)?",
        "Wie viele ganze Zahlen erfüllen |x − {a}| ≤ {b} (Abbildung)?"),
      S(["−{b} ≤ x − {a} ≤ {b}.", "{=a-b} ≤ x ≤ {=a+b}.", "Tam sayılar: {=a+b} − ({=a-b}) + 1 = {x} tane."],
        ["−{b} ≤ x − {a} ≤ {b}.", "{=a-b} ≤ x ≤ {=a+b}.", "Integers: {=a+b} − ({=a-b}) + 1 = {x}."],
        ["−{b} ≤ x − {a} ≤ {b}.", "{=a-b} ≤ x ≤ {=a+b}.", "Ganze Zahlen: {=a+b} − ({=a-b}) + 1 = {x}."]), { unit: { tr: "tane", en: "integers", de: "Zahlen" } }),
    // Kurgular: çözüm sayısı, termostat aralığından b, katsayılı açık eşitsizlik, dışarıda kalanlar, çözümlerin toplamı
    scenarios: [
      {},
      K({ a: { min: 18, max: 26 }, b: { min: 1, max: 6 }, m: "a - b", M: "a + b", x: "b", d1: "a", d2: "2 * b", d3: "M - a + 1", d4: "b + 2" }, [],
        T("Bir seranın termostatı sıcaklığı {m} °C ile {M} °C arasında (sınırlar dâhil) tutuyor. Bu aralık |T − a| ≤ b biçiminde yazılırsa b kaçtır (şekil)?",
          "A greenhouse thermostat keeps the temperature between {m} °C and {M} °C (limits included). If this range is written as |T − a| ≤ b, what is b (figure)?",
          "Ein Gewächshaus-Thermostat hält die Temperatur zwischen {m} °C und {M} °C (Grenzen eingeschlossen). Schreibt man den Bereich als |T − a| ≤ b, wie groß ist b (Abbildung)?"),
        S(["a, aralığın orta noktasıdır: a = ({m} + {M}) ÷ 2 = {a}.", "b, orta noktadan uca uzaklıktır.", "b = {M} − {a} = {x}."],
          ["a is the midpoint: a = ({m} + {M}) ÷ 2 = {a}.", "b is the distance from the midpoint to an end.", "b = {M} − {a} = {x}."],
          ["a ist der Mittelpunkt: a = ({m} + {M}) ÷ 2 = {a}.", "b ist der Abstand vom Mittelpunkt zum Rand.", "b = {M} − {a} = {x}."]), { unit: "°C" }),
      K({ c: { min: 3, max: 31 }, d: { min: 3, max: 15 }, x: "d", d1: "d - 1", d2: "d + 1", d3: "2 * d - 1", d4: "d + 2" }, ["(c + d) % 2 == 1"],
        T("Bir oyunda seçilen x tam sayısının iki katı ile {c} arasındaki farkın mutlak değeri {d} sayısından küçük olmalıdır: |2x − {c}| < {d}. Buna göre x kaç farklı tam sayı değeri alabilir (şekil)?",
          "In a game, the chosen whole number x must satisfy: twice x differs from {c} by less than {d}, that is |2x − {c}| < {d}. How many different whole-number values can x take (figure)?",
          "In einem Spiel muss die gewählte ganze Zahl x so sein, dass das Doppelte von x um weniger als {d} von {c} abweicht: |2x − {c}| < {d}. Wie viele verschiedene ganzzahlige Werte kann x annehmen (Abbildung)?"),
        S(["−{d} < 2x − {c} < {d} ⇒ {=c-d} < 2x < {=c+d}.", "{=(c-d)/2} < x < {=(c+d)/2}.", "Arada {x} tam sayı vardır."],
          ["−{d} < 2x − {c} < {d} ⇒ {=c-d} < 2x < {=c+d}.", "{=(c-d)/2} < x < {=(c+d)/2}.", "There are {x} integers in between."],
          ["−{d} < 2x − {c} < {d} ⇒ {=c-d} < 2x < {=c+d}.", "{=(c-d)/2} < x < {=(c+d)/2}.", "Dazwischen liegen {x} ganze Zahlen."]), { unit: { tr: "tane", en: "integers", de: "Zahlen" }, level: 2 }),
      K({ N: { min: 30, max: 80 }, a: { min: 10, max: 40 }, b: { min: 3, max: 9 }, x: "N - 2 * b + 1", d1: "N - 2 * b - 1", d2: "2 * b - 1", d3: "N - 2 * b", d4: "2 * b + 1" }, ["a - b >= 1", "a + b <= N"],
        T("1 ile {N} arasındaki (ikisi de dâhil) tam sayılardan kaç tanesi |x − {a}| ≥ {b} eşitsizliğini sağlar (şekil)?",
          "How many integers from 1 to {N} (both included) satisfy |x − {a}| ≥ {b} (figure)?",
          "Wie viele ganze Zahlen von 1 bis {N} (beide eingeschlossen) erfüllen |x − {a}| ≥ {b} (Abbildung)?"),
        S(["Sağlamayanlar: |x − {a}| < {b}, yani {=a-b+1} ≤ x ≤ {=a+b-1}.", "Bunların sayısı {=2*b-1}.", "Sağlayanlar: {N} − {=2*b-1} = {x}."],
          ["Those that fail: |x − {a}| < {b}, i.e. {=a-b+1} ≤ x ≤ {=a+b-1}.", "That is {=2*b-1} integers.", "Those that satisfy it: {N} − {=2*b-1} = {x}."],
          ["Nicht erfüllt: |x − {a}| < {b}, also {=a-b+1} ≤ x ≤ {=a+b-1}.", "Das sind {=2*b-1} Zahlen.", "Erfüllt: {N} − {=2*b-1} = {x}."]), { unit: { tr: "tane", en: "integers", de: "Zahlen" }, level: 2 }),
      K({ a: { min: 3, max: 20 }, b: { min: 1, max: 8 }, x: "a * (2 * b + 1)", d1: "2 * a * b", d2: "a * (2 * b - 1)", d3: "2 * b + 1", d4: "a * b" }, ["b < a"],
        T("|x − {a}| ≤ {b} eşitsizliğini sağlayan tam sayıların toplamı kaçtır (şekil)?",
          "What is the sum of the integers that satisfy |x − {a}| ≤ {b} (figure)?",
          "Wie groß ist die Summe der ganzen Zahlen, die |x − {a}| ≤ {b} erfüllen (Abbildung)?"),
        S(["Çözümler {=a-b} ile {=a+b} arasındaki {=2*b+1} tam sayıdır.", "Bu sayılar {a} etrafında simetriktir; ortalamaları {a}.", "Toplam = {=2*b+1} · {a} = {x}."],
          ["The solutions are the {=2*b+1} integers from {=a-b} to {=a+b}.", "They are symmetric about {a}; their mean is {a}.", "Sum = {=2*b+1} · {a} = {x}."],
          ["Die Lösungen sind die {=2*b+1} ganzen Zahlen von {=a-b} bis {=a+b}.", "Sie liegen symmetrisch um {a}; ihr Mittelwert ist {a}.", "Summe = {=2*b+1} · {a} = {x}."]), { level: 2 }),
    ],
  });

  // ---------- 3) Eşkenar üçgen ----------
  add({
    id: "mat-10-eskenar-ucgen", topic: "mat-geometri", level: 2,
    ...K({ u1: { min: 2, max: 12 }, u2: { min: 2, max: 12 }, u3: { min: 2, max: 12 }, x: "u1 + u2 + u3", d1: "(u1 + u2 + u3) / 3", d2: "2 * (u1 + u2 + u3)", d3: "u1 * u2 * u3", d4: "x + 2" }, ["(u1 + u2 + u3) % 3 == 0", "u1 != u2", "u2 != u3", "u1 != u3"],
      T("Şekildeki ABC eşkenar üçgeninin içindeki P noktasının kenarlara uzaklıkları {u1} cm, {u2} cm ve {u3} cm'dir. Üçgenin yüksekliği kaç cm'dir?",
        "Point P inside equilateral triangle ABC in the figure is {u1} cm, {u2} cm and {u3} cm from the three sides. What is the height of the triangle, in cm?",
        "Der Punkt P im gleichseitigen Dreieck ABC der Abbildung hat von den drei Seiten die Abstände {u1} cm, {u2} cm und {u3} cm. Wie hoch ist das Dreieck, in cm?"),
      S(["P'yi köşelere birleştirince üç üçgen oluşur; kenar a olsun.", "a · {u1}/2 + a · {u2}/2 + a · {u3}/2 = a · h/2.", "h = {u1} + {u2} + {u3} = {x} cm."],
        ["Joining P to the vertices gives three triangles; let the side be a.", "a · {u1}/2 + a · {u2}/2 + a · {u3}/2 = a · h/2.", "h = {u1} + {u2} + {u3} = {x} cm."],
        ["Verbindet man P mit den Ecken, entstehen drei Dreiecke; die Seite sei a.", "a · {u1}/2 + a · {u2}/2 + a · {u3}/2 = a · h/2.", "h = {u1} + {u2} + {u3} = {x} cm."]), { unit: CM }),
    // Kurgular: uzaklıklardan yükseklik, eksik uzaklık, eş parçalara bölünen üçgenler, iç doğrunun açısı, köşeleri kesilen altıgen
    scenarios: [
      {},
      K({ u1: { min: 2, max: 10 }, u2: { min: 2, max: 10 }, u3: { min: 2, max: 10 }, h: "u1 + u2 + u3", x: "u3", d1: "h - u1", d2: "h / 3", d3: "u1 + u2", d4: "u3 + 2" }, ["u1 != u2", "u2 != u3", "u1 != u3"],
        T("Şekildeki ABC eşkenar üçgeninin yüksekliği {h} cm'dir. İçteki P noktasının [BC] ve [AC] kenarlarına uzaklıkları {u1} cm ve {u2} cm ise [AB] kenarına uzaklığı kaç cm'dir?",
          "Equilateral triangle ABC in the figure has height {h} cm. Point P inside it is {u1} cm from BC and {u2} cm from AC. How far is P from AB, in cm?",
          "Das gleichseitige Dreieck ABC der Abbildung hat die Höhe {h} cm. Ein innerer Punkt P hat von BC den Abstand {u1} cm und von AC {u2} cm. Wie weit ist P von AB entfernt, in cm?"),
        S(["Eşkenar üçgende iç noktanın kenarlara uzaklıklarının toplamı yüksekliğe eşittir.", "{u1} + {u2} + u = {h}.", "u = {h} − {=u1+u2} = {x} cm."],
          ["In an equilateral triangle the distances from an inside point to the sides add up to the height.", "{u1} + {u2} + u = {h}.", "u = {h} − {=u1+u2} = {x} cm."],
          ["Im gleichseitigen Dreieck ist die Summe der Abstände eines inneren Punktes zu den Seiten gleich der Höhe.", "{u1} + {u2} + u = {h}.", "u = {h} − {=u1+u2} = {x} cm."]), { unit: CM }),
      K({ n: { min: 3, max: 12 }, x: "n * n", d1: "n * (n + 1) / 2", d2: "3 * n", d3: "2 * n * n", d4: "n * n - 1" }, [],
        T("Şekildeki ABC eşkenar üçgeninin her kenarı {n} eş parçaya bölünüyor ve bölme noktalarından kenarlara paralel doğrular çiziliyor. Böylece büyük üçgen kaç küçük eşkenar üçgene ayrılır?",
          "Each side of equilateral triangle ABC in the figure is cut into {n} equal parts, and lines parallel to the sides are drawn through the cut points. Into how many small equilateral triangles is the big triangle divided?",
          "Jede Seite des gleichseitigen Dreiecks ABC der Abbildung wird in {n} gleiche Teile geteilt, und durch die Teilungspunkte werden Parallelen zu den Seiten gezogen. In wie viele kleine gleichseitige Dreiecke zerfällt das große Dreieck?"),
        S(["Küçük üçgenin kenarı büyüğünkünün 1/{n} katıdır.", "Alan oranı kenar oranının karesidir: {n}².", "Küçük üçgen sayısı {x}."],
          ["A small triangle's side is 1/{n} of the big side.", "The area ratio is the square of the side ratio: {n}².", "Number of small triangles: {x}."],
          ["Die Seite eines kleinen Dreiecks ist 1/{n} der großen Seite.", "Das Flächenverhältnis ist das Quadrat des Seitenverhältnisses: {n}².", "Anzahl kleiner Dreiecke: {x}."]), { unit: { tr: "üçgen", en: "triangles", de: "Dreiecke" } }),
      K({ a: { min: 10, max: 50 }, x: "60 + a", d1: "120 - a", d2: "180 - a", d3: "60 - a / 2", d4: "a + 30" }, ["a % 5 == 0", "a < 55"],
        T("Şekildeki ABC eşkenar üçgeninde D noktası [BC] kenarı üzerindedir ve m(BAD) = {a}°'dir. m(ADC) kaç derecedir?",
          "In equilateral triangle ABC in the figure, D lies on side BC and angle BAD = {a}°. What is angle ADC, in degrees?",
          "Im gleichseitigen Dreieck ABC der Abbildung liegt D auf der Seite BC, und Winkel BAD = {a}°. Wie groß ist Winkel ADC, in Grad?"),
        S(["Eşkenar üçgende m(ABC) = 60°.", "ADC açısı, ABD üçgeninin dış açısıdır.", "m(ADC) = 60° + {a}° = {x}°."],
          ["In an equilateral triangle, angle ABC = 60°.", "Angle ADC is an exterior angle of triangle ABD.", "ADC = 60° + {a}° = {x}°."],
          ["Im gleichseitigen Dreieck ist Winkel ABC = 60°.", "ADC ist ein Außenwinkel des Dreiecks ABD.", "ADC = 60° + {a}° = {x}°."]), { unit: DER }),
      K({ a: { min: 9, max: 36 }, c: { min: 2, max: 10 }, x: "3 * a - 3 * c", d1: "3 * a", d2: "3 * a - 6 * c", d3: "6 * c", d4: "3 * a - 2 * c" }, ["3 * c < a"],
        T("Kenarı {a} cm olan bir eşkenar üçgen biçimindeki kartonun her köşesinden kenarı {c} cm olan birer eşkenar üçgen kesilip atılıyor (şekil). Kalan altıgenin çevresi kaç cm'dir?",
          "From each corner of a card in the shape of an equilateral triangle with side {a} cm, an equilateral triangle with side {c} cm is cut off (figure). What is the perimeter of the remaining hexagon, in cm?",
          "Von jeder Ecke eines Kartons in Form eines gleichseitigen Dreiecks mit Seite {a} cm wird ein gleichseitiges Dreieck mit Seite {c} cm abgeschnitten (Abbildung). Wie groß ist der Umfang des übrigen Sechsecks, in cm?"),
        S(["Her eski kenardan iki uçtan {c} cm gider: kalan {a} − {=2*c} = {=a-2*c} cm.", "Her kesimde {c} cm'lik yeni bir kenar oluşur.", "Çevre = 3 · {=a-2*c} + 3 · {c} = {x} cm."],
          ["Each old side loses {c} cm at both ends: {a} − {=2*c} = {=a-2*c} cm remain.", "Each cut adds a new side of {c} cm.", "Perimeter = 3 · {=a-2*c} + 3 · {c} = {x} cm."],
          ["Jede alte Seite verliert an beiden Enden {c} cm: {a} − {=2*c} = {=a-2*c} cm bleiben.", "Jeder Schnitt ergibt eine neue Seite von {c} cm.", "Umfang = 3 · {=a-2*c} + 3 · {c} = {x} cm."]), { unit: CM }),
    ],
  });
})();
