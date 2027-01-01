// MATEMATİK · 11. sınıf (Maarif MAT.11 Logaritma, Analitik Geometri, Trigonometri): ses düzeyinde desibel ve pH
// ölçeğinde logaritma; harita üzerinde orta nokta, uzaklık, bölen nokta ve ağırlık merkezi; arazi ölçümünde kosinüs
// teoremi (şekilli) (#284). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir;
// 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla
// hesaplanır; tools/solvers-matematik-11-desibel-harita-kosinus.js ses şiddetlerini 10'un kuvvetleriyle çarpıp bölerek,
// haritadaki noktaları kafes üzerinde yürüterek, üçgeni koordinatla kurup kenarı ölçerek bağımsız olarak hesaplar.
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
  const rad = (d) => (d * Math.PI) / 180;
  // dikey ölçek: [değer, etiket] işaretleri, en büyük değer
  const olcek = (f, isaret, mx, o = {}) => {
    const s = f.svg(320, 214), x = 120, y0 = 196, y1 = 20, Y = (v) => y0 - (v / mx) * (y0 - y1);
    s.add(f.rect(x - 12, y1, 24, y0 - y1, o.cls || "liq"), f.rect(x - 12, y1, 24, y0 - y1, "ln", 4));
    let son = null;
    isaret.forEach(([v, , gizle]) => { let ty = Y(v); if (son !== null && Math.abs(son - ty) < 16) ty = son - 16; son = ty; s.add(f.line(x - 16, Y(v), x + 16, Y(v), "ln"), f.text(x - 22, ty, gizle ? "?" : String(o.ters ? mx - v : v), { size: 11, a: "end", cls: gizle ? "b" : undefined })); });
    son = null;
    isaret.forEach(([v, et]) => { let ty = Y(v); if (son !== null && Math.abs(son - ty) < 16) ty = son - 16; son = ty; s.add(f.text(x + 24, ty, et, { size: 11, cls: "b", a: "start" })); });
    if (o.birim) s.add(f.text(x, 12, o.birim, { size: 11, cls: "mut" }));
    if (o.alt) s.add(f.text(308, 206, o.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // harita kafesi: noktalar [[x, y, ad, koordinat göster?]]
  const harita = (f, nok, o = {}) => {
    const s = f.svg(320, 226), n = 12, k = 15, x0 = 40, y0 = 196, P = (x, y) => [x0 + x * k, y0 - y * k];
    for (let i = 0; i <= n; i++) s.add(f.line(x0 + i * k, y0, x0 + i * k, y0 - n * k, "grid"), f.line(x0, y0 - i * k, x0 + n * k, y0 - i * k, "grid"));
    s.add(f.arrow(x0, y0, x0 + n * k + 10, y0, "thin"), f.arrow(x0, y0, x0, y0 - n * k - 10, "thin"), f.text(x0 - 6, y0 + 12, "O", { size: 10, a: "end" }));
    if (o.cizgi) o.cizgi.forEach(([a, b]) => { const p = P(...nok[a]), q = P(...nok[b]); s.add(f.line(p[0], p[1], q[0], q[1], "dash")); });
    if (o.ucgen) s.add(f.poly(o.ucgen.map((i) => P(nok[i][0], nok[i][1])), "liq"));
    // nokta adı: sağ üst, sağ alt, sol üst, sol alt yerlerinden, başka yazıya ve noktaya binmeyen ilki
    const kutu = [], cak = ([x, y, w]) => kutu.some(([a, b, c]) => x < a + c && a < x + w && Math.abs(y - b) < 13) || nok.some(([a, b]) => { const q = P(a, b); return q[0] > x - 4 && q[0] < x + w + 4 && Math.abs(q[1] - y) < 11; });
    nok.forEach(([x, y, ad, kg]) => {
      const p = P(x, y), et = ad + (kg ? " (" + x + ", " + y + ")" : ""), g = et.length * 6.5;
      const yer = [[6, -8], [6, 15], [-6, -8], [-6, 15]].map(([dx, dy]) => ({ dx, dy, k: [p[0] + dx - (dx < 0 ? g : 0), p[1] + dy, g] })), c = yer.find((e) => !cak(e.k)) || yer[0];
      kutu.push(c.k);
      s.add(f.circle(p[0], p[1], 4, kg === null ? "ghost" : "liq2"), f.circle(p[0], p[1], 4, "ln"), f.text(p[0] + c.dx, p[1] + c.dy, et, { size: 10, cls: "b", a: c.dx < 0 ? "end" : "start", halo: true }));
    });
    if (o.alt) s.add(f.text(312, 220, o.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // iki kenar ve aradaki açı (derece); kenar etiketleri; paralelkenar seçeneği
  const kenarAci = (f, a, b, aci, et) => {
    const s = f.svg(320, 214), ca = Math.cos(rad(aci)), sa = Math.sin(rad(aci));
    const pts = et.paralel ? [[0, 0], [a, 0], [a + b * ca, b * sa], [b * ca, b * sa]] : [[0, 0], [a, 0], [b * ca, b * sa]];
    const xs = pts.map((p) => p[0]), mn = Math.min(...xs), mx = Math.max(...xs), my = Math.max(...pts.map((p) => p[1])), sc = Math.min(230 / (mx - mn), 140 / my), P = (p) => [160 + (p[0] - (mn + mx) / 2) * sc, 180 - p[1] * sc], Q = pts.map(P);
    s.add(f.poly(Q, "liq"), f.poly(Q, "ln"));
    if (et.paralel) s.add(f.line(Q[0][0], Q[0][1], Q[2][0], Q[2][1], "acc"));
    const O = Q[0]; s.add(f.path(`M${O[0] + 22},${O[1]} A22,22 0 0,0 ${O[0] + 22 * ca},${O[1] - 22 * sa}`, "thin"), f.text(O[0] + 30 * Math.cos(rad(aci / 2)) + 4, O[1] - 30 * Math.sin(rad(aci / 2)), et.aci || aci + "°", { size: 11, cls: "b", a: "start", halo: true }));
    s.add(f.text((Q[0][0] + Q[1][0]) / 2, Q[0][1] + 16, et.a, { size: 12, cls: "b" }));
    const U = et.paralel ? Q[3] : Q[2]; s.add(f.text((O[0] + U[0]) / 2 - 10, (O[1] + U[1]) / 2, et.b, { size: 12, cls: "b", a: "end", halo: true }));
    if (et.c) { const V = et.paralel ? Q[2] : Q[2], W = et.paralel ? Q[0] : Q[1]; s.add(f.text((V[0] + W[0]) / 2 + (et.paralel ? 0 : 12), (V[1] + W[1]) / 2 - (et.paralel ? 12 : 0), et.c, { size: 12, cls: "b", a: et.paralel ? "middle" : "start", halo: true })); }
    if (et.alt) s.add(f.text(308, 20, et.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };

  const SEKIL = {
    "mat-11-log-desibel": [
      (v, f) => olcek(f, [[0, L(f, "duyma eşiği I₀", "threshold I₀", "Hörschwelle I₀")], [10 * v.n, "I = 10^" + v.n + " · I₀", true]], 130, { birim: "dB" }),
      (v, f) => olcek(f, [[0, "I₀"], [v.L, v.L + " dB → I = ?"]], 130, { birim: "dB" }),
      (v, f) => olcek(f, [[v.L1, v.L1 + " dB"], [v.L1 + 10 * v.m, L(f, "şiddet × " + Math.pow(10, v.m), "intensity × " + Math.pow(10, v.m), "Intensität × " + Math.pow(10, v.m)), true]], 130, { birim: "dB" }),
      (v, f) => olcek(f, [[v.L1, L(f, "1 hoparlör", "1 speaker", "1 Lautsprecher")], [v.L1 + 3 * v.j, Math.pow(2, v.j) + L(f, " hoparlör", " speakers", " Lautsprecher"), true]], 130, { birim: "dB", alt: "log 2 = 0,3" }),
      (v, f) => olcek(f, [[14 - v.p, "pH = " + v.p], [14 - v.p + v.m, "[H⁺] × " + Math.pow(10, v.m), true]], 14, { birim: "pH", ters: true, cls: "liq2" }),
    ],
    "mat-11-harita-orta-nokta": [
      (v, f) => harita(f, [[v.x1, v.y1, "A", true], [v.x2, v.y2, "B", true], [(v.x1 + v.x2) / 2, (v.y1 + v.y2) / 2, "M", null]], { cizgi: [[0, 1]], alt: L(f, "M orta nokta", "M midpoint", "M Mittelpunkt") }),
      (v, f) => harita(f, [[v.x1, v.y1, "A", true], [v.x1 + v.dx, v.y1 + v.dy, "B", true]], { cizgi: [[0, 1]], alt: "|AB| = ?" }),
      (v, f) => harita(f, [[v.x1, v.y1, "A", true], [v.mx, v.my, "M", true], [2 * v.mx - v.x1, 2 * v.my - v.y1, "B", null]], { cizgi: [[0, 2]], alt: L(f, "B = ?", "B = ?", "B = ?") }),
      (v, f) => harita(f, [[v.x1, v.y1, "A", true], [v.x1 + 3 * v.ux, v.y1 + 3 * v.uy, "B", true], [v.x1 + v.ux, v.y1 + v.uy, "P", null]], { cizgi: [[0, 1]], alt: "|AP| : |PB| = 1 : 2" }),
      (v, f) => harita(f, [[v.x1, v.y1, "A", true], [v.x2, v.y2, "B", true], [v.x3, v.y3, "C", true]], { ucgen: [0, 1, 2], alt: L(f, "buluşma: ağırlık merkezi", "meet at the centroid", "Treffpunkt: Schwerpunkt") }),
    ],
    "mat-11-kosinus-arazi": [
      (v, f) => kenarAci(f, v.a, v.b, 120, { a: v.a + " m", b: v.b + " m", c: "?", alt: L(f, "arazi: üçüncü kenar", "plot: third side", "Grundstück: dritte Seite") }),
      (v, f) => kenarAci(f, v.a, v.b, 60, { a: v.a + " m", b: v.b + " m", c: "?", alt: L(f, "üçüncü çit", "third fence", "dritter Zaun") }),
      (v, f) => kenarAci(f, v.a, v.b, v.ang, { a: v.a + " m", b: v.b + " m", c: v.c + " m", aci: "?" }),
      (v, f) => kenarAci(f, v.a, v.b, 120, { a: v.a + " m", b: v.b + " m", alt: L(f, "çevre = ?", "perimeter = ?", "Umfang = ?") }),
      (v, f) => kenarAci(f, v.a, v.b, 60, { a: v.a + " m", b: v.b + " m", paralel: true, c: "?" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));
  const DB = "dB";

  // ---------- 1) Desibel ve pH ----------
  const LOGT = T("Ses düzeyi L = 10 · log(I / I₀) desibel (dB) ile hesaplanır; I₀ duyma eşiğidir (şekil). ", "Sound level is L = 10 · log(I / I₀) decibels (dB), where I₀ is the threshold of hearing (figure). ", "Der Schallpegel ist L = 10 · log(I / I₀) Dezibel (dB), I₀ ist die Hörschwelle (Abbildung). ");
  const lg = (t) => T(LOGT.tr + t.tr, LOGT.en + t.en, LOGT.de + t.de);
  add({
    id: "mat-11-log-desibel", topic: "mat-logaritma", level: 1,
    ...K({ n: { min: 2, max: 12 }, x: "10 * n", d1: "n", d2: "100 * n", d3: "10 * n + 10", d4: "20 * n" }, [],
      lg(T("Şiddeti I = 10^{n} · I₀ olan bir sesin düzeyi kaç dB'dir?", "A sound has intensity I = 10^{n} · I₀. What is its level, in dB?", "Ein Schall hat die Intensität I = 10^{n} · I₀. Welchen Pegel hat er, in dB?")),
      S(["L = 10 · log(10^{n} · I₀ / I₀) = 10 · log 10^{n}.", "log 10^{n} = {n}.", "L = 10 · {n} = {x} dB."],
        ["L = 10 · log(10^{n} · I₀ / I₀) = 10 · log 10^{n}.", "log 10^{n} = {n}.", "L = 10 · {n} = {x} dB."],
        ["L = 10 · log(10^{n} · I₀ / I₀) = 10 · log 10^{n}.", "log 10^{n} = {n}.", "L = 10 · {n} = {x} dB."]), { unit: DB }),
    // Kurgular: şiddetten düzey, düzeyden şiddet katı, şiddet katlanınca düzey, aynı hoparlörler, pH
    scenarios: [
      {},
      K({ k: { min: 2, max: 6 }, L: "10 * k", x: "pow(10, k)", d1: "10 * k", d2: "pow(10, k + 1)", d3: "k", d4: "pow(10, k - 1)" }, [],
        lg(T("Düzeyi {L} dB olan bir ses, duyma eşiğinin kaç katı şiddettedir?", "A sound at {L} dB is how many times as intense as the threshold of hearing?", "Ein Schall von {L} dB ist wie viel-mal so intensiv wie die Hörschwelle?")),
        S(["{L} = 10 · log(I / I₀) ⇒ log(I / I₀) = {k}.", "I / I₀ = 10^{k}.", "I = {x} · I₀."],
          ["{L} = 10 · log(I / I₀) ⇒ log(I / I₀) = {k}.", "I / I₀ = 10^{k}.", "I = {x} · I₀."],
          ["{L} = 10 · log(I / I₀) ⇒ log(I / I₀) = {k}.", "I / I₀ = 10^{k}.", "I = {x} · I₀."]), { level: 2 }),
      K({ L1: { min: 30, max: 80 }, m: { min: 1, max: 4 }, x: "L1 + 10 * m", d1: "L1 + m", d2: "L1 * m", d3: "10 * L1", d4: "L1 + 10 * (m + 1)" }, ["L1 % 5 == 0", "L1 + 10 * m <= 130"],
        lg(T("Bir makinenin ses düzeyi {L1} dB'dir. Ses şiddeti 10^{m} katına çıkarılırsa yeni ses düzeyi kaç dB olur?", "A machine's sound level is {L1} dB. If its intensity is multiplied by 10^{m}, what is the new level, in dB?", "Der Pegel einer Maschine beträgt {L1} dB. Wird die Intensität mit 10^{m} multipliziert, welcher Pegel ergibt sich, in dB?")),
        S(["L₂ = 10 · log(10^{m} · I / I₀) = 10 · (log 10^{m} + log(I / I₀)).", "L₂ = 10 · {m} + {L1}.", "L₂ = {x} dB."],
          ["L₂ = 10 · log(10^{m} · I / I₀) = 10 · (log 10^{m} + log(I / I₀)).", "L₂ = 10 · {m} + {L1}.", "L₂ = {x} dB."],
          ["L₂ = 10 · log(10^{m} · I / I₀) = 10 · (log 10^{m} + log(I / I₀)).", "L₂ = 10 · {m} + {L1}.", "L₂ = {x} dB."]), { unit: DB, level: 2 }),
      K({ L1: { min: 40, max: 90 }, j: { min: 1, max: 4 }, x: "L1 + 3 * j", d1: "2 * L1", d2: "L1 + j", d3: "L1 + 10 * j", d4: "L1 + 3 * j + 3" }, ["L1 % 5 == 0"],
        lg(T("Tek bir hoparlörün oluşturduğu ses düzeyi {L1} dB'dir. Aynı hoparlörden {=pow(2,j)} tanesi birlikte çalışırsa ses şiddeti {=pow(2,j)} katına çıkar. Yeni ses düzeyi kaç dB olur? (log 2 = 0,3 alınız.)",
          "One speaker produces {L1} dB. With {=pow(2,j)} identical speakers the intensity is {=pow(2,j)} times as great. What is the new level, in dB? (Take log 2 = 0.3.)",
          "Ein Lautsprecher erzeugt {L1} dB. Mit {=pow(2,j)} gleichen Lautsprechern ist die Intensität {=pow(2,j)}-mal so groß. Welcher Pegel ergibt sich, in dB? (log 2 = 0,3)")),
        S(["Şiddet 2^{j} katına çıkar: ΔL = 10 · log 2^{j} = 10 · {j} · log 2.", "ΔL = 10 · {j} · 0,3 = {=3*j} dB.", "L = {L1} + {=3*j} = {x} dB."],
          ["The intensity grows by 2^{j}: ΔL = 10 · log 2^{j} = 10 · {j} · log 2.", "ΔL = 10 · {j} · 0.3 = {=3*j} dB.", "L = {L1} + {=3*j} = {x} dB."],
          ["Die Intensität wächst um 2^{j}: ΔL = 10 · log 2^{j} = 10 · {j} · log 2.", "ΔL = 10 · {j} · 0,3 = {=3*j} dB.", "L = {L1} + {=3*j} = {x} dB."]), { unit: DB, level: 2 }),
      K({ p: { min: 5, max: 12 }, m: { min: 1, max: 3 }, x: "p - m", d1: "p + m", d2: "p * m", d3: "p", d4: "p - m + 1" }, [],
        T("Bir çözeltinin asitliği pH = −log[H⁺] ile ölçülür ve bu çözeltinin pH değeri {p} olarak ölçülmüştür (şekil). Çözeltideki [H⁺] derişimi 10^{m} katına çıkarılırsa yeni pH değeri kaç olur?",
          "Acidity is measured as pH = −log[H⁺], and this solution has pH {p} (figure). If its [H⁺] concentration is multiplied by 10^{m}, what is the new pH?",
          "Die Säure wird als pH = −log[H⁺] gemessen, diese Lösung hat pH {p} (Abbildung). Wird [H⁺] mit 10^{m} multipliziert, welcher pH-Wert ergibt sich?"),
        S(["Başlangıçta [H⁺] = 10^−{p}.", "Yeni [H⁺] = 10^{m} · 10^−{p} = 10^−{=p-m}.", "pH = −log 10^−{=p-m} = {x}."],
          ["At first [H⁺] = 10^−{p}.", "New [H⁺] = 10^{m} · 10^−{p} = 10^−{=p-m}.", "pH = −log 10^−{=p-m} = {x}."],
          ["Anfangs [H⁺] = 10^−{p}.", "Neues [H⁺] = 10^{m} · 10^−{p} = 10^−{=p-m}.", "pH = −log 10^−{=p-m} = {x}."]), { level: 2 }),
    ],
  });

  // ---------- 2) Haritada orta nokta ----------
  const HP = { x1: { min: 0, max: 12 }, y1: { min: 0, max: 12 }, x2: { min: 0, max: 12 }, y2: { min: 0, max: 12 } };
  add({
    id: "mat-11-harita-orta-nokta", topic: "mat-analitik", level: 1,
    ...K({ ...HP, x: "(x1 + x2) / 2 + (y1 + y2) / 2", d1: "x1 + x2 + y1 + y2", d2: "(x1 + x2) / 2", d3: "(y1 + y2) / 2", d4: "(x1 + x2) / 2 + (y1 + y2) / 2 + 1" }, ["(x1 + x2) % 2 == 0", "(y1 + y2) % 2 == 0", "x1 != x2", "y1 != y2"],
      T("Bir kasabanın haritasında A evi ({x1}, {y1}), B evi ({x2}, {y2}) noktasındadır (şekil). İki evin tam ortasına bir park yapılacaktır. Parkın bulunduğu M(a, b) noktası için a + b kaçtır?",
        "On a town map, house A is at ({x1}, {y1}) and house B at ({x2}, {y2}) (figure). A park is built exactly halfway between them at M(a, b). What is a + b?",
        "Auf einem Ortsplan liegt Haus A bei ({x1}, {y1}) und Haus B bei ({x2}, {y2}) (Abbildung). Genau in der Mitte entsteht ein Park bei M(a, b). Wie groß ist a + b?"),
      S(["Orta nokta: M = ((x₁ + x₂)/2, (y₁ + y₂)/2).", "M = ({=(x1+x2)/2}, {=(y1+y2)/2}).", "a + b = {x}."],
        ["Midpoint: M = ((x₁ + x₂)/2, (y₁ + y₂)/2).", "M = ({=(x1+x2)/2}, {=(y1+y2)/2}).", "a + b = {x}."],
        ["Mittelpunkt: M = ((x₁ + x₂)/2, (y₁ + y₂)/2).", "M = ({=(x1+x2)/2}, {=(y1+y2)/2}).", "a + b = {x}."])),
    // Kurgular: orta nokta, uzaklık, verilen orta noktadan uç nokta, 1:2 bölen nokta, ağırlık merkezi
    scenarios: [
      {},
      K({ i: { min: 1, max: 4 }, dx: "pick(i, 3, 4, 6, 8)", dy: "pick(i, 4, 3, 8, 6)", x1: { min: 0, max: 4 }, y1: { min: 0, max: 4 }, x: "pick(i, 5, 5, 10, 10)", d1: "dx + dy", d2: "dx * dy", d3: "pick(i, 5, 5, 10, 10) + 1", d4: "abs(dx - dy) + 4" }, [],
        T("Haritada okul A({x1}, {y1}), kütüphane B({=x1+dx}, {=y1+dy}) noktasındadır; birimler km'dir (şekil). Okul ile kütüphane arasındaki kuş uçuşu uzaklık kaç km'dir?",
          "On the map the school is at A({x1}, {y1}) and the library at B({=x1+dx}, {=y1+dy}); units are km (figure). What is the straight-line distance between them, in km?",
          "Auf der Karte liegt die Schule bei A({x1}, {y1}) und die Bibliothek bei B({=x1+dx}, {=y1+dy}); Einheiten in km (Abbildung). Wie groß ist die Luftlinie zwischen beiden, in km?"),
        S(["Δx = {dx}, Δy = {dy}.", "|AB| = √(Δx² + Δy²) = √({=dx*dx} + {=dy*dy}).", "|AB| = {x} km."],
          ["Δx = {dx}, Δy = {dy}.", "|AB| = √(Δx² + Δy²) = √({=dx*dx} + {=dy*dy}).", "|AB| = {x} km."],
          ["Δx = {dx}, Δy = {dy}.", "|AB| = √(Δx² + Δy²) = √({=dx*dx} + {=dy*dy}).", "|AB| = {x} km."]), { unit: "km" }),
      K({ x1: { min: 0, max: 6 }, y1: { min: 0, max: 6 }, mx: { min: 2, max: 9 }, my: { min: 2, max: 9 }, bx: "2 * mx - x1", by: "2 * my - y1", x: "bx + by", d1: "mx + my", d2: "x1 + y1", d3: "2 * (mx + my)", d4: "bx + by + 2" }, ["bx >= 0", "by >= 0", "bx <= 12", "by <= 12", "mx != x1", "my != y1"],
        T("Bir bisiklet yolu A({x1}, {y1}) noktasından başlıyor ve tam ortası M({mx}, {my}) noktasında bulunuyor (şekil). Yolun bittiği B(a, b) noktası için a + b kaçtır?",
          "A cycle path starts at A({x1}, {y1}) and its exact middle is at M({mx}, {my}) (figure). For the end point B(a, b), what is a + b?",
          "Ein Radweg beginnt bei A({x1}, {y1}), seine Mitte liegt bei M({mx}, {my}) (Abbildung). Wie groß ist a + b für den Endpunkt B(a, b)?"),
        S(["M orta nokta: {mx} = ({x1} + a)/2 ve {my} = ({y1} + b)/2.", "a = 2 · {mx} − {x1} = {bx}, b = 2 · {my} − {y1} = {by}.", "a + b = {x}."],
          ["M is the midpoint: {mx} = ({x1} + a)/2 and {my} = ({y1} + b)/2.", "a = 2 · {mx} − {x1} = {bx}, b = 2 · {my} − {y1} = {by}.", "a + b = {x}."],
          ["M ist Mittelpunkt: {mx} = ({x1} + a)/2 und {my} = ({y1} + b)/2.", "a = 2 · {mx} − {x1} = {bx}, b = 2 · {my} − {y1} = {by}.", "a + b = {x}."]), { level: 2 }),
      K({ x1: { min: 0, max: 4 }, y1: { min: 0, max: 4 }, ux: { min: 1, max: 2 }, uy: { min: 1, max: 2 }, x: "x1 + ux + y1 + uy", d1: "x1 + 1.5 * ux + y1 + 1.5 * uy", d2: "x1 + 2 * ux + y1 + 2 * uy", d3: "x1 + 3 * ux + y1 + 3 * uy", d4: "x1 + y1" }, [],
        T("Haritada A({x1}, {y1}) ve B({=x1+3*ux}, {=y1+3*uy}) duraklarını birleştiren düz yol üzerinde, A'ya olan uzaklığı B'ye olan uzaklığının yarısı kadar olan bir P(a, b) durağı yapılacaktır (şekil). a + b kaçtır?",
          "On the straight road from stop A({x1}, {y1}) to stop B({=x1+3*ux}, {=y1+3*uy}), a stop P(a, b) is placed so that its distance from A is half its distance from B (figure). What is a + b?",
          "Auf der geraden Straße von Haltestelle A({x1}, {y1}) nach B({=x1+3*ux}, {=y1+3*uy}) entsteht eine Haltestelle P(a, b), deren Abstand zu A halb so groß ist wie zu B (Abbildung). Wie groß ist a + b?"),
        S(["|AP| : |PB| = 1 : 2, yani P, AB'nin A'dan itibaren 1/3'ündedir.", "P = A + (B − A)/3 = ({x1} + {ux}, {y1} + {uy}).", "a + b = {x}."],
          ["|AP| : |PB| = 1 : 2, so P is 1/3 of the way from A to B.", "P = A + (B − A)/3 = ({x1} + {ux}, {y1} + {uy}).", "a + b = {x}."],
          ["|AP| : |PB| = 1 : 2, also liegt P bei 1/3 der Strecke von A nach B.", "P = A + (B − A)/3 = ({x1} + {ux}, {y1} + {uy}).", "a + b = {x}."]), { level: 2 }),
      K({ x1: { min: 0, max: 12 }, y1: { min: 0, max: 12 }, x2: { min: 0, max: 12 }, y2: { min: 0, max: 12 }, x3: { min: 0, max: 12 }, y3: { min: 0, max: 12 }, gx: "(x1 + x2 + x3) / 3", gy: "(y1 + y2 + y3) / 3", x: "gx + gy", d1: "(x1 + x2 + x3 + y1 + y2 + y3) / 2", d2: "gx", d3: "x1 + x2 + x3", d4: "gx + gy + 2" }, ["(x1 + x2 + x3) % 3 == 0", "(y1 + y2 + y3) % 3 == 0", "(x2 - x1) * (y3 - y1) != (x3 - x1) * (y2 - y1)", "x1 != x2", "x2 != x3"],
        T("Üç arkadaşın evleri haritada A({x1}, {y1}), B({x2}, {y2}) ve C({x3}, {y3}) noktalarındadır (şekil). ABC üçgeninin ağırlık merkezi G(a, b) noktasında buluşacaklarına göre a + b kaçtır?",
          "Three friends live at A({x1}, {y1}), B({x2}, {y2}) and C({x3}, {y3}) on the map (figure). They meet at the centroid G(a, b) of triangle ABC. What is a + b?",
          "Drei Freunde wohnen auf der Karte bei A({x1}, {y1}), B({x2}, {y2}) und C({x3}, {y3}) (Abbildung). Sie treffen sich im Schwerpunkt G(a, b) des Dreiecks ABC. Wie groß ist a + b?"),
        S(["Ağırlık merkezi köşelerin ortalamasıdır.", "G = (({x1} + {x2} + {x3})/3, ({y1} + {y2} + {y3})/3) = ({gx}, {gy}).", "a + b = {x}."],
          ["The centroid is the average of the vertices.", "G = (({x1} + {x2} + {x3})/3, ({y1} + {y2} + {y3})/3) = ({gx}, {gy}).", "a + b = {x}."],
          ["Der Schwerpunkt ist der Mittelwert der Ecken.", "G = (({x1} + {x2} + {x3})/3, ({y1} + {y2} + {y3})/3) = ({gx}, {gy}).", "a + b = {x}."]), { level: 2 }),
    ],
  });

  // ---------- 3) Kosinüs teoremi ----------
  const K120 = { i: { min: 1, max: 4 }, s: { min: 1, max: 3 }, a: "s * pick(i, 3, 5, 7, 8)", b: "s * pick(i, 5, 3, 8, 7)", c: "s * pick(i, 7, 7, 13, 13)" };
  const K60 = { i: { min: 1, max: 4 }, s: { min: 1, max: 3 }, a: "s * pick(i, 3, 5, 7, 8)", b: "s * pick(i, 8, 8, 15, 15)", c: "s * pick(i, 7, 7, 13, 13)" };
  add({
    id: "mat-11-kosinus-arazi", topic: "mat-trigonometri", level: 2,
    ...K({ ...K120, x: "c", d1: "a + b", d2: "c - 1", d3: "a + b - c + s", d4: "2 * c - s" }, [],
      T("Üçgen biçimindeki bir arazinin iki kenarı {a} m ve {b} m, bu kenarlar arasındaki açı 120°'dir (şekil). Üçüncü kenar kaç m'dir? (cos 120° = −1/2)",
        "A triangular plot has two sides of {a} m and {b} m with an angle of 120° between them (figure). How long is the third side, in m? (cos 120° = −1/2)",
        "Ein dreieckiges Grundstück hat zwei Seiten von {a} m und {b} m mit einem Winkel von 120° dazwischen (Abbildung). Wie lang ist die dritte Seite, in m? (cos 120° = −1/2)"),
      S(["Kosinüs teoremi: c² = a² + b² − 2ab · cos C.", "c² = {=a*a} + {=b*b} − 2 · {a} · {b} · (−1/2) = {=a*a+b*b+a*b}.", "c = {x} m."],
        ["Law of cosines: c² = a² + b² − 2ab · cos C.", "c² = {=a*a} + {=b*b} − 2 · {a} · {b} · (−1/2) = {=a*a+b*b+a*b}.", "c = {x} m."],
        ["Kosinussatz: c² = a² + b² − 2ab · cos γ.", "c² = {=a*a} + {=b*b} − 2 · {a} · {b} · (−1/2) = {=a*a+b*b+a*b}.", "c = {x} m."]), { unit: "m" }),
    // Kurgular: 120° ile kenar, 60° ile kenar, üç kenardan açı, çevre, paralelkenarın uzun köşegeni
    scenarios: [
      {},
      K({ ...K60, x: "c", d1: "a + b", d2: "b - a", d3: "c + s", d4: "c - s" }, [],
        T("Bir bahçenin üçgen biçimindeki köşesinde iki çitin uzunlukları {a} m ve {b} m, aralarındaki açı 60°'dir (şekil). Bu iki çitin uçlarını birleştiren üçüncü çit kaç m olmalıdır? (cos 60° = 1/2)",
          "In a triangular corner of a garden, two fences are {a} m and {b} m long with 60° between them (figure). How long must the third fence joining their ends be, in m? (cos 60° = 1/2)",
          "In einer dreieckigen Gartenecke sind zwei Zäune {a} m und {b} m lang, dazwischen 60° (Abbildung). Wie lang muss der dritte Zaun zwischen ihren Enden sein, in m? (cos 60° = 1/2)"),
        S(["c² = a² + b² − 2ab · cos 60°.", "c² = {=a*a} + {=b*b} − 2 · {a} · {b} · 1/2 = {=a*a+b*b-a*b}.", "c = {x} m."],
          ["c² = a² + b² − 2ab · cos 60°.", "c² = {=a*a} + {=b*b} − 2 · {a} · {b} · 1/2 = {=a*a+b*b-a*b}.", "c = {x} m."],
          ["c² = a² + b² − 2ab · cos 60°.", "c² = {=a*a} + {=b*b} − 2 · {a} · {b} · 1/2 = {=a*a+b*b-a*b}.", "c = {x} m."]), { unit: "m" }),
      K({ i: { min: 1, max: 8 }, s: { min: 1, max: 3 }, a: "s * pick(i, 3, 5, 7, 8, 3, 5, 7, 8)", b: "s * pick(i, 5, 3, 8, 7, 8, 8, 15, 15)", c: "s * pick(i, 7, 7, 13, 13, 7, 7, 13, 13)", ang: "pick(i, 120, 120, 120, 120, 60, 60, 60, 60)", x: "ang", d1: "180 - ang", d2: "90", d3: "150", d4: "30" }, [],
        T("Kenarları {a} m, {b} m ve {c} m olan üçgen biçimindeki bir arazide, {c} m'lik kenarın karşısındaki açı kaç derecedir (şekil)?",
          "A triangular plot has sides of {a} m, {b} m and {c} m. What is the angle opposite the {c} m side, in degrees (figure)?",
          "Ein dreieckiges Grundstück hat die Seiten {a} m, {b} m und {c} m. Wie groß ist der Winkel gegenüber der Seite von {c} m, in Grad (Abbildung)?"),
        S(["cos C = (a² + b² − c²) / (2ab).", "cos C = ({=a*a} + {=b*b} − {=c*c}) / {=2*a*b} = {=(a*a+b*b-c*c)/(2*a*b):k}.", "C = {x}°."],
          ["cos C = (a² + b² − c²) / (2ab).", "cos C = ({=a*a} + {=b*b} − {=c*c}) / {=2*a*b} = {=(a*a+b*b-c*c)/(2*a*b):k}.", "C = {x}°."],
          ["cos γ = (a² + b² − c²) / (2ab).", "cos γ = ({=a*a} + {=b*b} − {=c*c}) / {=2*a*b} = {=(a*a+b*b-c*c)/(2*a*b):k}.", "γ = {x}°."]), { unit: "°" }),
      K({ ...K120, x: "a + b + c", d1: "a + b", d2: "2 * (a + b)", d3: "a + b + c + s", d4: "c" }, [],
        T("Üçgen biçimindeki bir arazinin {a} m ve {b} m uzunluğundaki kenarları arasındaki açı 120°'dir (şekil). Arazinin çevresine kaç m çit gerekir? (cos 120° = −1/2)",
          "A triangular plot has sides of {a} m and {b} m with 120° between them (figure). How many metres of fence go around the plot? (cos 120° = −1/2)",
          "Ein dreieckiges Grundstück hat Seiten von {a} m und {b} m mit 120° dazwischen (Abbildung). Wie viele Meter Zaun braucht man für den Umfang? (cos 120° = −1/2)"),
        S(["Üçüncü kenar: c² = {=a*a} + {=b*b} + {=a*b} = {=c*c} ⇒ c = {c}.", "Çevre = a + b + c.", "Çevre = {a} + {b} + {c} = {x} m."],
          ["Third side: c² = {=a*a} + {=b*b} + {=a*b} = {=c*c} ⇒ c = {c}.", "Perimeter = a + b + c.", "Perimeter = {a} + {b} + {c} = {x} m."],
          ["Dritte Seite: c² = {=a*a} + {=b*b} + {=a*b} = {=c*c} ⇒ c = {c}.", "Umfang = a + b + c.", "Umfang = {a} + {b} + {c} = {x} m."]), { unit: "m", level: 1 }),
      K({ ...K120, x: "c", d1: "a + b", d2: "c - s", d3: "2 * c", d4: "a * b / s" }, [],
        T("Paralelkenar biçimindeki bir parkın kenarları {a} m ve {b} m, bu kenarlar arasındaki dar açı 60°'dir (şekil). Parkın uzun köşegeni kaç m'dir? (cos 120° = −1/2)",
          "A park shaped like a parallelogram has sides of {a} m and {b} m with an acute angle of 60° (figure). How long is its longer diagonal, in m? (cos 120° = −1/2)",
          "Ein Park in Form eines Parallelogramms hat Seiten von {a} m und {b} m mit einem spitzen Winkel von 60° (Abbildung). Wie lang ist die längere Diagonale, in m? (cos 120° = −1/2)"),
        S(["Paralelkenarda komşu açılar bütünlerdir: geniş açı 120°.", "Uzun köşegen 120°'lik açının karşısındadır: d² = {=a*a} + {=b*b} + {=a*b}.", "d = {x} m."],
          ["Adjacent angles of a parallelogram are supplementary: the obtuse angle is 120°.", "The longer diagonal is opposite the 120° angle: d² = {=a*a} + {=b*b} + {=a*b}.", "d = {x} m."],
          ["Benachbarte Winkel im Parallelogramm ergänzen sich zu 180°: der stumpfe Winkel ist 120°.", "Die längere Diagonale liegt dem 120°-Winkel gegenüber: d² = {=a*a} + {=b*b} + {=a*b}.", "d = {x} m."]), { unit: "m", level: 3 }),
    ],
  });
})();
