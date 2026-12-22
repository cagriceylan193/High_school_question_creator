// MATEMATİK · 11. sınıf (Maarif MAT.11 Olasılık, MAT.11 Trigonometri): tekrarlanan bağımsız denemeleri olasılık ağacıyla
// incelemek; gelgitte su derinliğini sinüs modeliyle okumak; iki kenarı ve aradaki açısı bilinen arazinin alanı (½ab·sinC)
// (şekilli) (#277). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu,
// her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-11-binom-gelgit-arazi.js ağacın bütün dallarını tek tek dolaşarak, derinliği saat saat
// hesaplayıp en büyük/en küçük değeri arayarak, araziyi koordinatlara yerleştirip ayakkabı bağı formülüyle bağımsız olarak
// hesaplar.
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
  // olasılık ağacı: n kat; dallarda p ve 1 − p; yol: vurgulanacak yapraklar (dizi, "BBK" gibi), B: başarı, K: başarısız
  const agac = (f, n, pEt, qEt, vurgu) => {
    const W = 320, H = n === 3 ? 250 : 190, s = f.svg(W, H), dx = (W - 70) / n, yapraklar = 2 ** n, dy = (H - 30) / yapraklar;
    const ciz = (k, yol, x, y) => {
      if (k === n) { const v = vurgu(yol); s.add(f.text(x + 8, y, yol, { size: 10, cls: v ? "b" : "mut", a: "start" })); if (v) s.add(f.circle(x, y, 4, "liq2")); return; }
      const ara = (yapraklar / 2 ** (k + 2)) * dy;
      [["B", -1, pEt], ["K", 1, qEt]].forEach(([h, sg, et]) => { const nx = x + dx, ny = y + sg * ara / 1; s.add(f.line(x, y, nx, ny, "ln")); s.add(f.text((x + nx) / 2, (y + ny) / 2 + (sg < 0 ? -6 : 10), et, { size: 9, halo: true })); s.add(f.dot(nx, ny, 2.5)); ciz(k + 1, yol + h, nx, ny); });
    };
    s.add(f.dot(14, H / 2, 3));
    ciz(0, "", 14, H / 2);
    return s;
  };
  // gelgit grafiği: h(t) = c + A sin(πt/k), 0 ≤ t ≤ tm
  const gelgit = (f, c, A, k, tm, o = {}) => {
    const W = 320, H = 212, x0 = 40, y0 = 176, sx = (W - x0 - 20) / tm, sy = 128 / (c + A), X = (t) => x0 + t * sx, Y = (h) => y0 - h * sy, s = f.svg(W, H);
    s.add(f.rect(x0, Y(c + A) - 4, tm * sx, y0 - Y(c + A) + 4, "ghost"));
    const nok = []; for (let i = 0; i <= 120; i++) { const t = (tm * i) / 120; nok.push([X(t), Y(c + A * Math.sin((Math.PI * t) / k))]); }
    s.add(f.poly([[X(0), y0], ...nok, [X(tm), y0]], "liq"), f.polyline(nok, "plot"));
    s.add(f.arrow(x0, y0, W - 10, y0, "thin", 7), f.arrow(x0, y0, x0, 14, "thin", 7), f.text(W - 8, y0 + 30, L(f, "saat", "h", "h"), { size: 11, cls: "mut", a: "end" }), f.text(x0 + 6, 14, L(f, "derinlik (m)", "depth (m)", "Tiefe (m)"), { size: 11, cls: "mut", a: "start" }));
    for (let t = 0; t <= tm; t += k) s.add(f.text(X(t), y0 + 14, String(t), { size: 10 }));
    (o.cizgi || []).forEach(([h, et]) => s.add(f.line(x0, Y(h), X(tm), Y(h), "dash"), f.text(x0 - 6, Y(h), et, { size: 10, a: "end" })));
    (o.nokta || []).forEach(([t, et]) => { const h = c + A * Math.sin((Math.PI * t) / k); s.add(f.dot(X(t), Y(h), 4), f.line(X(t), y0, X(t), Y(h), "dash"), f.text(X(t) + 8, Y(h) - 8, et, { size: 12, cls: "b", a: "start", halo: true })); });
    if (o.formul) s.add(f.text(W - 12, 26, o.formul, { size: 11, a: "end", halo: true }));
    return s;
  };
  // arazi: C köşesinde açı, CA = a, CB = b (ölçekli); o.dortgen: ikinci üçgen; o.kes: kesilen köşe
  const arazi = (f, a, b, C, et, o = {}) => {
    const W = 320, s = f.svg(W, 210), t = (C * Math.PI) / 180, bx = b * Math.cos(t), xmin = Math.min(0, bx), xmax = Math.max(a, bx, o.paralel ? a + bx : 0), sc = Math.min(250 / (xmax - xmin), 150 / (b * Math.sin(t)));
    const cx = 35 - xmin * sc, cy = 180, Cn = [cx, cy], An = [cx + a * sc, cy], Bn = [cx + b * Math.cos(t) * sc, cy - b * Math.sin(t) * sc];
    if (o.paralel) { const Dn = [An[0] + Bn[0] - Cn[0], Bn[1]]; s.add(f.poly([Cn, An, Dn, Bn], "liq"), f.poly([Cn, An, Dn, Bn], "ln thick")); }
    else s.add(f.poly([Cn, An, Bn], "liq"), f.poly([Cn, An, Bn], "ln thick"));
    if (o.kes) { const P = [cx + o.kes[0] * sc, cy], Q = [cx + o.kes[1] * Math.cos(t) * sc, cy - o.kes[1] * Math.sin(t) * sc]; s.add(f.poly([Cn, P, Q], "liq2"), f.line(...P, ...Q, "ln thick"), f.text((Cn[0] + P[0]) / 2, cy + 16, o.kesEt[0], { size: 11 }), f.text((Cn[0] + Q[0]) / 2 - 14, (cy + Q[1]) / 2, o.kesEt[1], { size: 11, a: "end", halo: true })); }
    if (o.ust) s.add(f.text(160, 16, o.ust, { size: 12, cls: "b" }));
    const yay = []; for (let i = 0; i <= 16; i++) { const u = (t * i) / 16; yay.push([cx + 18 * Math.cos(u), cy - 18 * Math.sin(u)]); }
    s.add(f.polyline(yay, "acc"), f.text(cx + 34 * Math.cos(t / 2), cy - 30 * Math.sin(t / 2), C + "°", { size: 11, halo: true }));
    if (et.a) s.add(f.text((cx + An[0]) / 2 + (o.kes ? 30 : 0), cy + 16, et.a, { size: 12 }));
    if (et.b) s.add(f.text((cx + Bn[0]) / 2 - 10, (cy + Bn[1]) / 2, et.b, { size: 12, a: "end", halo: true }));
    if (et.ic) s.add(f.text((cx + An[0] + Bn[0] + (o.paralel ? An[0] + Bn[0] - cx : 0)) / (o.paralel ? 4 : 3) + (C > 90 ? 34 : 10), (2 * cy + Bn[1] + (o.paralel ? Bn[1] : 0)) / (o.paralel ? 4 : 3), et.ic, { size: 12, halo: true }));
    return s;
  };
  // dörtgen tarla: köşegen AC ile iki üçgen; B ve D'deki açılar
  const dortgen = (f, v) => {
    const s = f.svg(320, 220), A = [40, 120], C = [280, 120], B = [120, 200], D = [190, 24];
    s.add(f.poly([A, B, C, D], "liq"), f.poly([A, B, C, D], "ln thick"), f.line(...A, ...C, "dash"));
    [["A", A, -12, 0], ["B", B, 0, 14], ["C", C, 12, 0], ["D", D, 0, -10]].forEach(([k, P, dx, dy]) => s.add(f.text(P[0] + dx, P[1] + dy, k, { size: 12, cls: "b" })));
    s.add(f.text(70, 172, v.a + " m", { size: 11, a: "end" }), f.text(210, 172, v.b + " m", { size: 11, a: "start" }), f.text(104, 64, v.c + " m", { size: 11, a: "end" }), f.text(244, 64, v.d + " m", { size: 11, a: "start" }));
    s.add(f.text(B[0], B[1] - 18, v.C1 + "°", { size: 11, halo: true }), f.text(D[0], D[1] + 22, v.C2 + "°", { size: 11, halo: true }));
    return s;
  };

  const SEKIL = {
    "mat-11-binom-agac": [
      (v, f) => agac(f, 2, v.a + "/" + v.b, v.b - v.a + "/" + v.b, (y) => y === "BB"),
      (v, f) => agac(f, 2, v.a + "/" + v.b, v.b - v.a + "/" + v.b, (y) => y === "BK" || y === "KB"),
      (v, f) => agac(f, 3, v.a + "/" + v.b, v.b - v.a + "/" + v.b, (y) => y !== "KKK"),
      (v, f) => agac(f, 3, v.a + "/" + v.b, v.b - v.a + "/" + v.b, (y) => y.split("B").length === 3),
      (v, f) => agac(f, 3, v.a + "/" + v.b, v.b - v.a + "/" + v.b, (y) => y === "KKB"),
    ],
    "mat-11-gelgit": [
      (v, f) => gelgit(f, v.c, v.A, 6, 24, { formul: "h(t) = " + v.c + " + " + v.A + " sin(πt/6)", nokta: [[3, "?"]] }),
      (v, f) => gelgit(f, v.c, v.A, 6, 24, { formul: "h(t) = " + v.c + " + " + v.A + " sin(πt/6)", nokta: [[v.t, "t = " + v.t]] }),
      (v, f) => gelgit(f, v.c, v.A, 6, 24, { formul: "h(t) = " + v.c + " + " + v.A + " sin(πt/6)", cizgi: [[v.c + v.A, "?"], [v.c - v.A, "?"]] }),
      (v, f) => gelgit(f, v.c, v.A, v.k, 4 * v.k, { formul: "h(t) = " + v.c + " + " + v.A + " sin(πt/" + v.k + ")" }),
      (v, f) => gelgit(f, v.c, v.A, 6, 24, { cizgi: [[v.c + v.A, String(v.c + v.A)], [v.c - v.A, String(v.c - v.A)]] }),
    ],
    "mat-11-arazi-alan": [
      (v, f) => arazi(f, v.a, v.b, v.C, { a: v.a + " m", b: v.b + " m", ic: "?" }),
      (v, f) => arazi(f, v.a, v.b, v.C, { a: v.a + " m", b: v.b + " m", ic: "?" }, { paralel: true }),
      (v, f) => arazi(f, v.a, v.b, v.C, { a: v.a + " m", b: "?" }, { ust: L(f, "alan = ", "area = ", "Fläche = ") + v.Sa + " m²" }),
      (v, f) => dortgen(f, v),
      (v, f) => arazi(f, v.a, v.b, v.C, { a: v.a + " m", b: v.b + " m" }, { kes: [v.p, v.r], kesEt: [v.p + " m", v.r + " m"] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));
  const PB = { i: { min: 1, max: 5 }, a: "pick(i, 1, 1, 2, 1, 3)", b: "pick(i, 2, 3, 3, 4, 4)", p: "a / b", q: "1 - a / b" };
  const PB3 = { i: { min: 1, max: 6 }, a: "pick(i, 1, 1, 2, 1, 2, 3)", b: "pick(i, 2, 3, 3, 5, 5, 5)", p: "a / b", q: "1 - a / b" };

  // ---------- 1) Olasılık ağacı ----------
  add({
    id: "mat-11-binom-agac", topic: "mat-olasilik", level: 2, kesir: true,
    ...K({ ...PB, x: "p * p", d1: "p", d2: "2 * p", d3: "p * q", d4: "q * q" }, [],
      T("Her atışta {a}/{b} olasılıkla isabet eden bir basketbolcu iki atış yapıyor; atışlar birbirinden bağımsızdır. Şekildeki ağaç bu iki atışı gösteriyor (B: isabet, K: kaçan). İki atışın ikisinin de isabet etme olasılığı kaçtır?",
        "A player scores each shot with probability {a}/{b}, independently. The tree shows two shots (B: hit, K: miss). What is the probability that both shots go in?",
        "Ein Spieler trifft jeden Wurf mit Wahrscheinlichkeit {a}/{b}, unabhängig voneinander. Der Baum zeigt zwei Würfe (B: Treffer, K: Fehlwurf). Mit welcher Wahrscheinlichkeit treffen beide?"),
      S(["İstenen dal: B → B.", "Bir daldaki olasılıklar çarpılır: {a}/{b} · {a}/{b}.", "Olasılık = {=x:k}."],
        ["The branch we want: B → B.", "Multiply the probabilities along the branch: {a}/{b} · {a}/{b}.", "Probability = {=x:k}."],
        ["Gesuchter Pfad: B → B.", "Entlang eines Pfades wird multipliziert: {a}/{b} · {a}/{b}.", "Wahrscheinlichkeit = {=x:k}."])),
    // Kurgular: iki atışta ikisi de, iki atışta tam bir, üç atışta en az bir, üç atışta tam iki, ilk isabet üçüncü atışta
    scenarios: [
      {},
      K({ ...PB, x: "2 * p * q", d1: "p * q", d2: "p * p", d3: "q * q", d4: "p + q * q" }, ["a * 2 != b"],
        T("Her atışta {a}/{b} olasılıkla isabet eden bir basketbolcu iki atış yapıyor; atışlar bağımsızdır. Şekildeki ağaca göre iki atıştan tam olarak birinin isabet etme olasılığı kaçtır? (B: isabet, K: kaçan)",
          "A player scores each shot with probability {a}/{b}; shots are independent. Using the tree, what is the probability that exactly one of two shots goes in? (B: hit, K: miss)",
          "Ein Spieler trifft jeden Wurf mit Wahrscheinlichkeit {a}/{b}; die Würfe sind unabhängig. Mit welcher Wahrscheinlichkeit trifft laut Baum genau einer von zwei Würfen? (B: Treffer, K: Fehlwurf)"),
        S(["İki dal uygun: B → K ve K → B.", "Her birinin olasılığı {a}/{b} · {=b-a}/{b}; iki dal toplanır.", "Olasılık = 2 · {a}/{b} · {=b-a}/{b} = {=x:k}."],
          ["Two branches fit: B → K and K → B.", "Each has probability {a}/{b} · {=b-a}/{b}; add the two branches.", "Probability = 2 · {a}/{b} · {=b-a}/{b} = {=x:k}."],
          ["Zwei Pfade passen: B → K und K → B.", "Jeder hat die Wahrscheinlichkeit {a}/{b} · {=b-a}/{b}; beide werden addiert.", "Wahrscheinlichkeit = 2 · {a}/{b} · {=b-a}/{b} = {=x:k}."])),
      K({ ...PB3, x: "1 - q * q * q", d1: "p * p * p", d2: "q * q * q", d3: "3 * p", d4: "1 - p * p * p" }, [],
        T("Her atışta hedefi {a}/{b} olasılıkla vuran bir okçu üç atış yapıyor; atışlar bağımsızdır. Şekildeki ağaç üç atışı gösteriyor. Üç atışta en az bir kez vurma olasılığı kaçtır? (B: vurdu, K: ıskaladı)",
          "An archer hits the target with probability {a}/{b} on each shot, independently. The tree shows three shots. What is the probability of at least one hit in three shots? (B: hit, K: miss)",
          "Ein Bogenschütze trifft bei jedem Schuss mit Wahrscheinlichkeit {a}/{b}, unabhängig. Der Baum zeigt drei Schüsse. Wie wahrscheinlich ist mindestens ein Treffer in drei Schüssen? (B: Treffer, K: daneben)"),
        S(["Tümleyen olay: üçünü de ıskalamak (K → K → K).", "P(KKK) = ({=b-a}/{b})³ = {=q*q*q:k}.", "Olasılık = 1 − {=q*q*q:k} = {=x:k}."],
          ["Complement: missing all three (K → K → K).", "P(KKK) = ({=b-a}/{b})³ = {=q*q*q:k}.", "Probability = 1 − {=q*q*q:k} = {=x:k}."],
          ["Gegenereignis: alle drei daneben (K → K → K).", "P(KKK) = ({=b-a}/{b})³ = {=q*q*q:k}.", "Wahrscheinlichkeit = 1 − {=q*q*q:k} = {=x:k}."])),
      K({ ...PB3, x: "3 * p * p * q", d1: "p * p * q", d2: "3 * p * q * q", d3: "p * p", d4: "p * p * p" }, [],
        T("Her atışta hedefi {a}/{b} olasılıkla vuran bir okçu üç atış yapıyor; atışlar bağımsızdır. Şekildeki ağaca göre üç atıştan tam olarak ikisinde vurma olasılığı kaçtır? (B: vurdu, K: ıskaladı)",
          "An archer hits with probability {a}/{b} on each shot, independently. Using the tree, what is the probability of exactly two hits in three shots? (B: hit, K: miss)",
          "Ein Bogenschütze trifft mit Wahrscheinlichkeit {a}/{b} pro Schuss, unabhängig. Wie wahrscheinlich sind laut Baum genau zwei Treffer in drei Schüssen? (B: Treffer, K: daneben)"),
        S(["Uygun dallar: BBK, BKB, KBB (3 dal).", "Her dalın olasılığı ({a}/{b})² · {=b-a}/{b} = {=p*p*q:k}.", "Olasılık = 3 · {=p*p*q:k} = {=x:k}."],
          ["Branches that fit: BBK, BKB, KBB (3 branches).", "Each has probability ({a}/{b})² · {=b-a}/{b} = {=p*p*q:k}.", "Probability = 3 · {=p*p*q:k} = {=x:k}."],
          ["Passende Pfade: BBK, BKB, KBB (3 Pfade).", "Jeder hat die Wahrscheinlichkeit ({a}/{b})² · {=b-a}/{b} = {=p*p*q:k}.", "Wahrscheinlichkeit = 3 · {=p*p*q:k} = {=x:k}."])),
      K({ ...PB3, x: "q * q * p", d1: "p * p * q", d2: "q * q * q", d3: "p", d4: "3 * q * q * p" }, [],
        T("Her atışta hedefi {a}/{b} olasılıkla vuran bir okçu üç atış yapıyor; atışlar bağımsızdır. Okçunun hedefi ilk kez tam olarak üçüncü atışta vurma olasılığı kaçtır? (B: vurdu, K: ıskaladı)",
          "An archer hits with probability {a}/{b} on each shot, independently. What is the probability that the first hit comes exactly on the third shot? (B: hit, K: miss)",
          "Ein Bogenschütze trifft mit Wahrscheinlichkeit {a}/{b} pro Schuss, unabhängig. Wie wahrscheinlich ist es, dass der erste Treffer genau beim dritten Schuss fällt? (B: Treffer, K: daneben)"),
        S(["Tek bir dal uygun: K → K → B.", "Olasılık = {=b-a}/{b} · {=b-a}/{b} · {a}/{b}.", "Olasılık = {=x:k}."],
          ["Only one branch fits: K → K → B.", "Probability = {=b-a}/{b} · {=b-a}/{b} · {a}/{b}.", "Probability = {=x:k}."],
          ["Nur ein Pfad passt: K → K → B.", "Wahrscheinlichkeit = {=b-a}/{b} · {=b-a}/{b} · {a}/{b}.", "Wahrscheinlichkeit = {=x:k}."])),
    ],
  });

  // ---------- 2) Gelgit ----------
  const SIN = { j: { min: 1, max: 6 }, t: "pick(j, 1, 3, 5, 7, 9, 11)", sv: "pick(j, 0.5, 1, 0.5, -0.5, -1, -0.5)" };
  add({
    id: "mat-11-gelgit", topic: "mat-trigonometri", level: 2,
    ...K({ c: { min: 4, max: 9 }, A: { min: 1, max: 3 }, x: "c + A", d1: "c", d2: "c - A", d3: "2 * A", d4: "c + 2 * A" }, [],
      T("Bir limanda suyun derinliği, gece yarısından t saat sonra h(t) = {c} + {A} · sin(πt/6) metre ile modelleniyor (şekil). Saat 03.00'te su kaç metre derinliktedir?",
        "The water depth in a harbour t hours after midnight is modelled by h(t) = {c} + {A} · sin(πt/6) metres (figure). How deep is the water at 03:00?",
        "Die Wassertiefe in einem Hafen t Stunden nach Mitternacht wird durch h(t) = {c} + {A} · sin(πt/6) Meter beschrieben (Abbildung). Wie tief ist das Wasser um 03:00 Uhr?"),
      S(["Saat 03.00 için t = 3: h(3) = {c} + {A} · sin(π/2).", "sin(π/2) = 1.", "h(3) = {c} + {A} = {x} m."],
        ["At 03:00, t = 3: h(3) = {c} + {A} · sin(π/2).", "sin(π/2) = 1.", "h(3) = {c} + {A} = {x} m."],
        ["Um 03:00 ist t = 3: h(3) = {c} + {A} · sin(π/2).", "sin(π/2) = 1.", "h(3) = {c} + {A} = {x} m."]), { unit: "m" }),
    // Kurgular: tepe anındaki derinlik, verilen saatteki derinlik, en yüksek ve en alçak su farkı, periyot, grafikten ortalama derinlik
    scenarios: [
      {},
      K({ c: { min: 4, max: 9 }, A: { min: 2, max: 4 }, ...SIN, x: "c + A * sv", d1: "c - A * sv", d2: "c + A", d3: "c + A * sv + 1", d4: "c" }, ["A % 2 == 0", "j != 2", "j != 5"],
        T("Bir limanda suyun derinliği h(t) = {c} + {A} · sin(πt/6) metre ile modelleniyor (t: gece yarısından sonraki saat). Şekildeki grafiğe göre t = {t} anında su kaç metre derinliktedir?",
          "The water depth in a harbour is h(t) = {c} + {A} · sin(πt/6) metres (t: hours after midnight). Using the graph, how deep is the water at t = {t}?",
          "Die Wassertiefe in einem Hafen ist h(t) = {c} + {A} · sin(πt/6) Meter (t: Stunden nach Mitternacht). Wie tief ist das Wasser laut Graph zur Zeit t = {t}?"),
        S(["h({t}) = {c} + {A} · sin({t}π/6).", "sin({t}π/6) = {sv}.", "h({t}) = {c} + {A} · ({sv}) = {x} m."],
          ["h({t}) = {c} + {A} · sin({t}π/6).", "sin({t}π/6) = {sv}.", "h({t}) = {c} + {A} · ({sv}) = {x} m."],
          ["h({t}) = {c} + {A} · sin({t}π/6).", "sin({t}π/6) = {sv}.", "h({t}) = {c} + {A} · ({sv}) = {x} m."]), { unit: "m" }),
      K({ c: { min: 4, max: 9 }, A: { min: 1, max: 3 }, x: "2 * A", d1: "A", d2: "c + A", d3: "2 * c", d4: "c - A" }, [],
        T("Bir limanda suyun derinliği h(t) = {c} + {A} · sin(πt/6) metre ile modelleniyor. Şekildeki grafikte kesikli çizgiler en yüksek ve en alçak su düzeyini gösteriyor. Bu iki düzey arasındaki fark kaç metredir?",
          "The water depth in a harbour is h(t) = {c} + {A} · sin(πt/6) metres. The dashed lines mark high and low water. What is the difference between them in metres?",
          "Die Wassertiefe in einem Hafen ist h(t) = {c} + {A} · sin(πt/6) Meter. Die gestrichelten Linien zeigen Hoch- und Niedrigwasser. Wie groß ist der Unterschied in Metern?"),
        S(["sin en çok 1, en az −1 olur.", "En yüksek: {c} + {A} = {=c+A} m; en alçak: {c} − {A} = {=c-A} m.", "Fark = {=c+A} − {=c-A} = {x} m."],
          ["sin is at most 1 and at least −1.", "High water: {c} + {A} = {=c+A} m; low water: {c} − {A} = {=c-A} m.", "Difference = {=c+A} − {=c-A} = {x} m."],
          ["sin ist höchstens 1 und mindestens −1.", "Hochwasser: {c} + {A} = {=c+A} m; Niedrigwasser: {c} − {A} = {=c-A} m.", "Unterschied = {=c+A} − {=c-A} = {x} m."]), { unit: "m" }),
      K({ c: { min: 4, max: 9 }, A: { min: 1, max: 3 }, k: { min: 4, max: 8 }, x: "2 * k", d1: "k", d2: "4 * k", d3: "k / 2", d4: "2 * k + 2" }, [],
        T("Bir koyda suyun derinliği h(t) = {c} + {A} · sin(πt/{k}) metre ile modelleniyor (t saat). Şekildeki grafiğe göre su düzeyi kaç saatte bir aynı biçimde tekrar eder (periyot)?",
          "In a bay the water depth is h(t) = {c} + {A} · sin(πt/{k}) metres (t in hours). After how many hours does the pattern repeat (the period)?",
          "In einer Bucht ist die Wassertiefe h(t) = {c} + {A} · sin(πt/{k}) Meter (t in Stunden). Nach wie vielen Stunden wiederholt sich der Verlauf (Periode)?"),
        S(["sin(bt) fonksiyonunun periyodu 2π / b'dir.", "Burada b = π/{k}: periyot = 2π ÷ (π/{k}) = 2 · {k}.", "Periyot = {x} saat."],
          ["The period of sin(bt) is 2π / b.", "Here b = π/{k}: period = 2π ÷ (π/{k}) = 2 · {k}.", "Period = {x} hours."],
          ["Die Periode von sin(bt) ist 2π / b.", "Hier b = π/{k}: Periode = 2π ÷ (π/{k}) = 2 · {k}.", "Periode = {x} Stunden."]), { unit: { tr: "saat", en: "h", de: "h" } }),
      K({ c: { min: 4, max: 9 }, A: { min: 1, max: 3 }, H: "c + A", D: "c - A", x: "c", d1: "A", d2: "2 * A", d3: "H", d4: "c + 1" }, [],
        T("Şekildeki grafik bir limandaki su derinliğini gösteriyor: en yüksek su {H} m, en alçak su {D} m'dir. Derinlik h(t) = c + A · sin(πt/6) biçiminde olduğuna göre c (ortalama derinlik) kaç metredir?",
          "The graph shows the water depth in a harbour: high water is {H} m, low water {D} m. The depth has the form h(t) = c + A · sin(πt/6). What is c (the mean depth) in metres?",
          "Der Graph zeigt die Wassertiefe in einem Hafen: Hochwasser {H} m, Niedrigwasser {D} m. Die Tiefe hat die Form h(t) = c + A · sin(πt/6). Wie groß ist c (die mittlere Tiefe) in Metern?"),
        S(["En yüksek: c + A = {H}; en alçak: c − A = {D}.", "İki denklem toplanır: 2c = {=H+D}.", "c = {x} m."],
          ["High water: c + A = {H}; low water: c − A = {D}.", "Add the two equations: 2c = {=H+D}.", "c = {x} m."],
          ["Hochwasser: c + A = {H}; Niedrigwasser: c − A = {D}.", "Beide Gleichungen addieren: 2c = {=H+D}.", "c = {x} m."]), { unit: "m" }),
    ],
  });

  // ---------- 3) Arazi alanı ----------
  const ACI = { ii: { min: 1, max: 7 }, C: "pick(ii, 30, 37, 53, 90, 127, 143, 150)", sv: "pick(ii, 0.5, 0.6, 0.8, 1, 0.8, 0.6, 0.5)" };
  const KEN = { i: { min: 1, max: 5 }, j: { min: 1, max: 6 }, a: "10 * i", b: "10 * j" };
  add({
    id: "mat-11-arazi-alan", topic: "mat-trigonometri", level: 2,
    ...K({ ...ACI, ...KEN, x: "a * b * sv / 2", d1: "a * b * sv", d2: "a * b / 2", d3: "(a + b) * sv", d4: "a * b * sv / 2 + 10" }, ["C != 90"],
      T("Şekildeki üçgen biçimli arazinin iki kenarı {a} m ve {b} m, bu kenarlar arasındaki açı {C}°'dir. sin {C}° = {sv} alınırsa arazinin alanı kaç m²'dir?",
        "Two sides of the triangular field are {a} m and {b} m and the angle between them is {C}°. Taking sin {C}° = {sv}, what is the area of the field in m²?",
        "Zwei Seiten des dreieckigen Grundstücks sind {a} m und {b} m lang, der Winkel dazwischen beträgt {C}°. Mit sin {C}° = {sv}: Wie groß ist die Fläche in m²?"),
      S(["İki kenarı ve aradaki açısı bilinen üçgende Alan = ½ · a · b · sin C.", "Alan = ½ · {a} · {b} · {sv}.", "Alan = {x} m²."],
        ["For two sides and the included angle: Area = ½ · a · b · sin C.", "Area = ½ · {a} · {b} · {sv}.", "Area = {x} m²."],
        ["Bei zwei Seiten und eingeschlossenem Winkel gilt: Fläche = ½ · a · b · sin C.", "Fläche = ½ · {a} · {b} · {sv}.", "Fläche = {x} m²."]), { unit: "m²" }),
    // Kurgular: üçgen arazi alanı, paralelkenar arazi, alandan kenar, köşegenle bölünmüş dörtgen tarla, köşesi kesilen arazide kalan alan
    scenarios: [
      {},
      K({ ...ACI, ...KEN, x: "a * b * sv", d1: "a * b * sv / 2", d2: "a * b", d3: "2 * (a + b)", d4: "a * b * sv + 100" }, ["C != 90"],
        T("Şekildeki paralelkenar biçimli bahçenin komşu iki kenarı {a} m ve {b} m, aralarındaki açı {C}°'dir. sin {C}° = {sv} alınırsa bahçenin alanı kaç m²'dir?",
          "The parallelogram-shaped garden has adjacent sides {a} m and {b} m with an angle of {C}° between them. Taking sin {C}° = {sv}, what is its area in m²?",
          "Der Garten in Form eines Parallelogramms hat benachbarte Seiten {a} m und {b} m mit dem Winkel {C}° dazwischen. Mit sin {C}° = {sv}: Wie groß ist die Fläche in m²?"),
        S(["Köşegen, paralelkenarı iki eş üçgene ayırır; her birinin alanı ½ · {a} · {b} · {sv}.", "Paralelkenar alanı = {a} · {b} · sin {C}°.", "Alan = {a} · {b} · {sv} = {x} m²."],
          ["A diagonal splits the parallelogram into two congruent triangles, each of area ½ · {a} · {b} · {sv}.", "Parallelogram area = {a} · {b} · sin {C}°.", "Area = {a} · {b} · {sv} = {x} m²."],
          ["Eine Diagonale teilt das Parallelogramm in zwei kongruente Dreiecke mit je ½ · {a} · {b} · {sv}.", "Parallelogrammfläche = {a} · {b} · sin {C}°.", "Fläche = {a} · {b} · {sv} = {x} m²."]), { unit: "m²" }),
      K({ ...ACI, ...KEN, Sa: "a * b * sv / 2", x: "b", d1: "2 * Sa / a", d2: "Sa / a", d3: "b + 10", d4: "a" }, ["C != 90"],
        T("Şekildeki üçgen biçimli arazinin alanı {Sa} m²'dir. Arazinin bir kenarı {a} m ve bu kenarla diğer kenar arasındaki açı {C}°'dir. sin {C}° = {sv} alınırsa diğer kenar kaç metredir?",
          "The triangular field has an area of {Sa} m². One side is {a} m and the angle between it and the other side is {C}°. Taking sin {C}° = {sv}, how long is the other side in metres?",
          "Das dreieckige Grundstück hat die Fläche {Sa} m². Eine Seite ist {a} m lang, der Winkel zur anderen Seite beträgt {C}°. Mit sin {C}° = {sv}: Wie lang ist die andere Seite in Metern?"),
        S(["½ · {a} · b · {sv} = {Sa}.", "b = 2 · {Sa} ÷ ({a} · {sv}).", "b = {x} m."],
          ["½ · {a} · b · {sv} = {Sa}.", "b = 2 · {Sa} ÷ ({a} · {sv}).", "b = {x} m."],
          ["½ · {a} · b · {sv} = {Sa}.", "b = 2 · {Sa} ÷ ({a} · {sv}).", "b = {x} m."]), { unit: "m" }),
      K({ i: { min: 1, max: 4 }, j: { min: 1, max: 4 }, a: "10 * i", b: "10 * j + 10", c: "10 * j", d: "10 * i + 20", u: { min: 1, max: 3 }, w: { min: 1, max: 3 }, C1: "pick(u, 90, 127, 150)", s1: "pick(u, 1, 0.8, 0.5)", C2: "pick(w, 53, 90, 143)", s2: "pick(w, 0.8, 1, 0.6)", x: "a * b * s1 / 2 + c * d * s2 / 2", d1: "a * b * s1 + c * d * s2", d2: "(a * b + c * d) / 2", d3: "a * b * s1 / 2", d4: "a * b * s1 / 2 + c * d * s2 / 2 + 50" }, [],
        T("Şekildeki dörtgen tarla, AC köşegeniyle iki üçgene ayrılmıştır. |AB| = {a} m, |BC| = {b} m, B açısı {C1}°; |AD| = {c} m, |DC| = {d} m, D açısı {C2}°'dir. sin {C1}° = {s1} ve sin {C2}° = {s2} alınırsa tarlanın alanı kaç m²'dir?",
          "The quadrilateral field is split into two triangles by the diagonal AC. |AB| = {a} m, |BC| = {b} m, angle B = {C1}°; |AD| = {c} m, |DC| = {d} m, angle D = {C2}°. Taking sin {C1}° = {s1} and sin {C2}° = {s2}, what is the area in m²?",
          "Das viereckige Feld wird durch die Diagonale AC in zwei Dreiecke geteilt. |AB| = {a} m, |BC| = {b} m, Winkel B = {C1}°; |AD| = {c} m, |DC| = {d} m, Winkel D = {C2}°. Mit sin {C1}° = {s1} und sin {C2}° = {s2}: Wie groß ist die Fläche in m²?"),
        S(["A(ABC) = ½ · {a} · {b} · {s1} = {=a*b*s1/2} m².", "A(ADC) = ½ · {c} · {d} · {s2} = {=c*d*s2/2} m².", "Toplam alan = {=a*b*s1/2} + {=c*d*s2/2} = {x} m²."],
          ["A(ABC) = ½ · {a} · {b} · {s1} = {=a*b*s1/2} m².", "A(ADC) = ½ · {c} · {d} · {s2} = {=c*d*s2/2} m².", "Total area = {=a*b*s1/2} + {=c*d*s2/2} = {x} m²."],
          ["A(ABC) = ½ · {a} · {b} · {s1} = {=a*b*s1/2} m².", "A(ADC) = ½ · {c} · {d} · {s2} = {=c*d*s2/2} m².", "Gesamtfläche = {=a*b*s1/2} + {=c*d*s2/2} = {x} m²."]), { unit: "m²" }),
      K({ ...ACI, i: { min: 2, max: 5 }, j: { min: 2, max: 6 }, a: "10 * i", b: "10 * j", p: "5 * i", r: "5 * j", x: "3 * a * b * sv / 8", d1: "a * b * sv / 8", d2: "a * b * sv / 2", d3: "a * b * sv / 4", d4: "3 * a * b * sv / 4" }, ["C != 90", "round(3 * a * b * sv) % 8 == 0"],
        T("Şekildeki üçgen arazinin C köşesindeki açı {C}°, bu açının kolları {a} m ve {b} m'dir. Köşeden {p} m ve {r} m uzaklıktaki iki nokta birleştirilerek turuncu üçgen parça ayrılıyor. sin {C}° = {sv} alınırsa arazide kalan (mavi) bölümün alanı kaç m²'dir?",
          "The triangular field has an angle of {C}° at C with arms {a} m and {b} m. Joining the points {p} m and {r} m from the corner cuts off the orange triangle. Taking sin {C}° = {sv}, what is the area of the remaining (blue) part in m²?",
          "Das dreieckige Grundstück hat bei C den Winkel {C}° mit den Schenkeln {a} m und {b} m. Die Punkte in {p} m und {r} m Abstand von der Ecke werden verbunden, das orange Dreieck wird abgetrennt. Mit sin {C}° = {sv}: Wie groß ist der verbleibende (blaue) Teil in m²?"),
        S(["Bütün arazi: ½ · {a} · {b} · {sv} = {=a*b*sv/2} m².", "Ayrılan üçgen: ½ · {p} · {r} · {sv} = {=p*r*sv/2} m².", "Kalan = {=a*b*sv/2} − {=p*r*sv/2} = {x} m²."],
          ["Whole field: ½ · {a} · {b} · {sv} = {=a*b*sv/2} m².", "Cut-off triangle: ½ · {p} · {r} · {sv} = {=p*r*sv/2} m².", "Remaining = {=a*b*sv/2} − {=p*r*sv/2} = {x} m²."],
          ["Ganzes Grundstück: ½ · {a} · {b} · {sv} = {=a*b*sv/2} m².", "Abgetrenntes Dreieck: ½ · {p} · {r} · {sv} = {=p*r*sv/2} m².", "Rest = {=a*b*sv/2} − {=p*r*sv/2} = {x} m²."]), { unit: "m²" }),
    ],
  });
})();
