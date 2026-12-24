// MATEMATİK · Geometri 3 (şekilli sorular) — TYT; Maarif sınıfı questions/_mufredat-matematik.js'te (#221).
// Paralel doğrularda açılar, şekilde açı kuralları, ikizkenar ve özel üçgenler, açıortay, çemberde teğet, boyalı alanlar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Şekiller ölçekli değildir; verilenleri ve soruyu gösterir.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-geometri3.js bağımsız olarak (noktaları koordinatla kurup açıları ve uzunlukları ölçerek) yeniden hesaplar.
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
  const CM = { unit: "cm" }, CM2 = { unit: "cm²" };

  // ---------- şekil yardımcıları ----------
  const cm = (f, x, b = " cm") => f.n(x) + b;
  const der = (f, x) => f.n(x) + "°";
  const rad = (d) => (d * Math.PI) / 180;
  const kutup = (t, R = 1, m = [0, 0]) => [m[0] + R * Math.cos(rad(t)), m[1] + R * Math.sin(rad(t))];
  // Paralel iki doğru (d1: y = 1, d2: y = 0) ve onları a derecelik açıyla kesen doğru: _P1 üstte, _P2 altta.
  const paralel = (a, ek) => {
    const ct = 1 / Math.tan(rad(a)), u = [Math.cos(rad(a)), Math.sin(rad(a))];
    const P1 = [ct / 2, 1], P2 = [-ct / 2, 0];
    const q = { _X1: [-1.9, 1], _X2: [1.9, 1], _Y1: [-1.9, 0], _Y2: [1.9, 0], _P1: P1, _P2: P2, _Tu: [P1[0] + 0.55 * u[0], 1 + 0.55 * u[1]], _Ta: [P2[0] - 0.55 * u[0], -0.55 * u[1]] };
    if (ek) { q.A = P1; q.B = P2; }
    return q;
  };
  const parKenar = [["_X1", "_X2"], ["_Y1", "_Y2"], ["_Ta", "_Tu"]];
  const parYazi = [{ p: [2.15, 1], et: "d_1" }, { p: [2.15, 0], et: "d_2" }];
  // A tepede, B solda, C sağda; B ve C köşesindeki açılar verilir.
  const ucgen = (f, b, c) => { const t = f.ucgenAci(b, c); return { A: t.A, B: t.B, C: t.C }; };
  const uzat = (P, Q, k) => [Q[0] + k * (Q[0] - P[0]), Q[1] + k * (Q[1] - P[1])];
  const ikiz = [{ s: ["A", "B"], n: 1 }, { s: ["A", "C"], n: 1 }];

  const SEKIL = {
    "mat-tyt-paralel-aci": [
      (v, f) => f.geoSahne({ noktalar: paralel(5 * v.a), kenarlar: parKenar, yazi: parYazi, acilar: [{ k: ["_X2", "_P1", "_Tu"], et: der(f, 5 * v.a) }, { k: ["_Y2", "_P2", "_P1"], et: "x" }] }),
      (v, f) => f.geoSahne({ noktalar: paralel(5 * v.a), kenarlar: parKenar, yazi: parYazi, isaret: ["_P1", "_P2"], acilar: [{ k: ["_X1", "_P1", "_P2"], et: der(f, 5 * v.a) }, { k: ["_Y2", "_P2", "_P1"], et: "x" }] }),
      (v, f) => f.geoSahne({ noktalar: paralel(180 - 5 * v.b, { A: null, B: null }), kenarlar: parKenar, yazi: parYazi, acilar: [{ k: ["_X2", "_P1", "_P2"], et: der(f, 5 * v.b) }, { k: ["_Y2", "_P2", "_P1"], et: "x" }], konum: { A: [-12, -11], B: [12, 11] } }),
      (v, f) => f.geoSahne({ noktalar: paralel(v.m + v.g), kenarlar: parKenar, yazi: parYazi, acilar: [{ k: ["_X2", "_P1", "_Tu"], et: "(" + v.c + "x − " + v.e + ")°" }, { k: ["_Y2", "_P2", "_P1"], et: "(x + " + v.g + ")°" }] }),
      (v, f) => { const A = [0, 1], B = [0, 0], ta = rad(5 * v.a), tb = rad(5 * v.b), t = 1 / (Math.sin(ta) + Math.cos(ta) * Math.tan(tb)), Kp = [t * Math.cos(ta), 1 - t * Math.sin(ta)];
        return f.geoSahne({ noktalar: { _X1: [-0.9, 1], _X2: [2, 1], _Y1: [-0.9, 0], _Y2: [2, 0], A, B, K: Kp }, kenarlar: [["_X1", "_X2"], ["_Y1", "_Y2"], ["A", "K"], ["B", "K"]], yazi: [{ p: [2.25, 1], et: "d_1" }, { p: [2.25, 0], et: "d_2" }], acilar: [{ k: ["_X2", "A", "K"], et: der(f, 5 * v.a), r: 16 }, { k: ["K", "B", "_Y2"], et: der(f, 5 * v.b), r: 16 }, { k: ["A", "K", "B"], et: "?" }], konum: { A: [0, -12], B: [0, 13], K: [12, -12] }, w: 340, h: 250 }); },
    ],
    "mat-tyt-aci-sekil": [
      (v, f) => { const t = ucgen(f, 180 - v.E2, 180 - v.E3); t._P = uzat(t.C, t.B, 0.45); t._Q = uzat(t.B, t.C, 0.45); t._R = uzat(t.C, t.A, 0.45);
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], kenarlar: [["B", "_P"], ["C", "_Q"], ["A", "_R"]], acilar: [{ k: ["A", "B", "_P"], et: der(f, v.E2) }, { k: ["A", "C", "_Q"], et: der(f, v.E3) }, { k: ["B", "A", "_R"], et: "x" }], konum: { B: [2, 14], C: [-2, 14] } }); },
      (v, f) => { const u = f.ucgenAci(v.e / 2, v.e / 2), t = { C: u.A, A: u.B, B: u.C }; t._D = uzat(t.B, t.C, 0.5);
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], kenarlar: [["C", "_D"]], esit: [{ s: ["A", "C"], n: 1 }, { s: ["B", "C"], n: 1 }], acilar: [{ k: ["A", "C", "_D"], et: der(f, v.e) }, { k: ["C", "A", "B"], et: "x" }], konum: { C: [13, -6] } }); },
      (v, f) => { const t = ucgen(f, v.x + v.q, 180 - 3 * v.x + v.r); t._D = uzat(t.B, t.C, 0.5);
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], kenarlar: [["C", "_D"]], acilar: [{ k: ["B", "A", "C"], et: "(x + " + v.p + ")°" }, { k: ["A", "B", "C"], et: "(x + " + v.q + ")°" }, { k: ["A", "C", "_D"], et: "(3x − " + v.r + ")°" }], konum: { C: [-2, 14] } }); },
      (v, f) => { const E = [0, 0], A = [-1.3, 0.75], B = [-1.15, -0.8], C = [1.05, -0.6], D = [1.0, 0.7];
        return f.geoSahne({ noktalar: { A, B, C, D, E }, dolgu: [["A", "B", "E"], ["C", "D", "E"]], acilar: [{ k: ["B", "A", "E"], et: der(f, v.A) }, { k: ["E", "B", "A"], et: der(f, v.B) }, { k: ["E", "C", "D"], et: der(f, v.C) }, { k: ["C", "D", "E"], et: "x" }], konum: { E: [0, -13] } }); },
      (v, f) => { const dd = (180 - v.x) / 2, bb = v.B + dd, cc = v.C + dd, t = ucgen(f, bb, cc); t.D = [0.5, 0.5 * Math.tan(rad(dd))];
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "D", "C"]], acilar: [{ k: ["B", "A", "C"], et: der(f, v.A) }, { k: ["D", "B", "A"], et: der(f, v.B) }, { k: ["A", "C", "D"], et: der(f, v.C) }, { k: ["B", "D", "C"], et: "x" }], konum: { D: [0, -13] } }); },
    ],
    "mat-tyt-ikizkenar": [
      (v, f) => f.geoSahne({ noktalar: ucgen(f, (180 - v.a) / 2, (180 - v.a) / 2), dolgu: [["A", "B", "C"]], esit: ikiz, acilar: [{ k: ["B", "A", "C"], et: der(f, v.a) }, { k: ["C", "B", "A"], et: "x" }] }),
      (v, f) => f.geoSahne({ noktalar: ucgen(f, v.b, v.b), dolgu: [["A", "B", "C"]], esit: ikiz, acilar: [{ k: ["C", "B", "A"], et: der(f, v.b) }, { k: ["A", "C", "B"] }, { k: ["B", "A", "C"], et: "x" }] }),
      (v, f) => { const t = { A: [v.m, v.h], B: [0, 0], C: [2 * v.m, 0], H: [v.m, 0] };
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], kenarlar: [{ s: ["A", "H"], kesik: true }], esit: ikiz, acilar: [{ k: ["A", "H", "C"], dik: true, r: 8 }], etiket: [{ s: ["A", "B"], et: cm(f, v.s) }, { s: ["A", "H"], et: "?" }], yazi: [{ p: [v.m, -0.22 * Math.max(2 * v.m, v.h)], et: "|BC| = " + cm(f, 2 * v.m) }], konum: { H: [0, 13] } }); },
      (v, f) => { const t = ucgen(f, v.b, v.b); t.D = [0.25 / Math.cos(rad(v.b)) ** 2, 0];
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "D"], ["A", "D", "C"]], esit: [{ s: ["A", "B"], n: 1 }, { s: ["A", "C"], n: 1 }, { s: ["A", "D"], n: 2 }, { s: ["B", "D"], n: 2 }], acilar: [{ k: ["C", "B", "A"], et: der(f, v.b) }, { k: ["D", "A", "C"], et: "x" }], konum: { D: [0, 13] } }); },
      (v, f) => { const t = ucgen(f, 180 - v.e, 180 - v.e); t._D = uzat(t.B, t.C, 0.5);
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], kenarlar: [["C", "_D"]], esit: ikiz, acilar: [{ k: ["A", "C", "_D"], et: der(f, v.e) }, { k: ["B", "A", "C"], et: "x" }], konum: { C: [-2, 14] } }); },
    ],
    "mat-tyt-aciortay": [
      (v, f) => aciortaySahne(f, v.AB, v.AC, { AB: cm(f, v.AB), AC: cm(f, v.AC), BD: cm(f, v.BD), DC: "x" }),
      (v, f) => aciortaySahne(f, v.AB, v.AC, { AB: cm(f, v.AB), AC: "x", BD: cm(f, v.BD), DC: cm(f, v.DC) }),
      (v, f) => aciortaySahne(f, v.AB, v.AC, { AB: cm(f, v.AB), AC: cm(f, v.AC), BD: "x", BC: cm(f, v.BC) }),
      (v, f) => aciortaySahne(f, 3, 4, { alan: [cm(f, v.S1, " cm²"), "?"], AB: v.p + "k", AC: v.q + "k" }),
      (v, f) => aciortaySahne(f, v.p, v.q, { AB: "x", BD: cm(f, v.BD), DC: cm(f, v.DC), alt: "|AB| + |AC| = " + cm(f, v.s) }),
    ],
    "mat-tyt-ozel-ucgen": [
      (v, f) => ozel(f, 30, { AC: cm(f, 2 * v.a), AB: "x" }),
      (v, f) => ozel(f, 30, { AB: cm(f, v.a), AC: "x" }),
      (v, f) => ozel(f, 45, { AB: cm(f, v.a), BC: cm(f, v.a), alan: "?" }),
      (v, f) => ozel(f, 30, { AC: cm(f, 2 * v.a), BC: "?" }),
      (v, f) => { const t = { A: [0.5, Math.sqrt(3) / 2], B: [0, 0], C: [1, 0], H: [0.5, 0] };
        return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], kenarlar: [{ s: ["A", "H"], kesik: true }], esit: [{ s: ["A", "B"], n: 1 }, { s: ["A", "C"], n: 1 }, { s: ["B", "C"], n: 1 }], acilar: [{ k: ["A", "H", "C"], dik: true, r: 8 }], etiket: [{ s: ["A", "H"], et: "h" }], yazi: [{ p: [0.5, -0.2], et: "|BC| = " + cm(f, 2 * v.a) }], konum: { H: [0, 13] } }); },
    ],
    "mat-tyt-teget": [
      (v, f) => tegetSahne(f, 2.4, { PA: v.c + "x − " + v.p, PB: "x + " + v.q }),
      (v, f) => tegetSahne(f, v.d / v.r, { OA: cm(f, v.r), PA: cm(f, v.tg), OP: "?", tek: true }),
      (v, f) => tegetSahne(f, v.d / v.r, { OA: cm(f, v.r), OP: cm(f, v.d), PA: "?", tek: true }),
      (v, f) => { const ac = [-110, -20, 75, 160], q = {}; const ad = ["A", "B", "C", "D"];
        for (let i = 0; i < 4; i++) { const t1 = ac[i], t2 = ac[(i + 1) % 4] + (i === 3 ? 360 : 0), m = (t1 + t2) / 2; q[ad[i]] = kutup(m, 1 / Math.cos(rad((t2 - t1) / 2))); }
        q._O = [0, 0];
        return f.geoSahne({ noktalar: q, dolgu: [["A", "B", "C", "D"]], cemberler: [{ m: "_O", r: 1 }], etiket: [{ s: ["A", "B"], et: cm(f, v.AB) }, { s: ["B", "C"], et: cm(f, v.BC) }, { s: ["C", "D"], et: cm(f, v.CD) }, { s: ["D", "A"], et: "?" }] }); },
      (v, f) => { const a = v.y + v.z, b = v.x + v.z, c = v.x + v.y, t = f.ucgenKenar(a, b, c), s = a + b + c;
        const I = [(a * t.A[0] + b * t.B[0] + c * t.C[0]) / s, (a * t.A[1] + b * t.B[1] + c * t.C[1]) / s], r = Math.abs(t.A[1]) * a / s;
        const E = [t.A[0] + (t.B[0] - t.A[0]) * v.x / c, t.A[1] + (t.B[1] - t.A[1]) * v.x / c];
        return f.geoSahne({ noktalar: { A: t.A, B: t.B, C: t.C, _I: I, E }, dolgu: [["A", "B", "C"]], cemberler: [{ m: "_I", r }], isaret: ["E"], etiket: [{ s: ["B", "C"], et: cm(f, a), uzak: 16 }, { s: ["A", "C"], et: cm(f, b) }, { s: ["A", "B"], et: cm(f, c) }], konum: { E: [13, 3] } }); },
    ],
    "mat-tyt-boyali-alan": [
      (v, f) => f.geoSahne({ noktalar: { _A: [0, 0], _B: [1, 0], _C: [1, 1], _D: [0, 1] }, dolgu: [{ p: ["_A", "_B", "_C", "_D"], cls: "liq" }], dilimler: [{ m: "_A", r: 1, a1: 0, a2: 90 }], kenarlar: [["_B", "_C"], ["_C", "_D"]], etiket: [{ s: ["_A", "_B"], et: cm(f, v.a) }], yazi: [{ p: [0.86, 0.86], et: "?" }] }),
      (v, f) => { const w = Math.min(Math.max(v.a / v.b, 1.2), 2.4), e = w * 0.35;
        return f.geoSahne({ noktalar: { _A: [0, 0], _B: [w, 0], _C: [w, 1], _D: [0, 1], _E: [e, 1] }, dolgu: [["_A", "_B", "_C", "_D"], { p: ["_A", "_B", "_E"], cls: "liq" }], etiket: [{ s: ["_A", "_B"], et: cm(f, v.a) }, { s: ["_B", "_C"], et: cm(f, v.b) }], yazi: [{ p: [w * 0.08, 0.72], et: "?" }, { p: [w * 0.82, 0.72], et: "?" }] }); },
      (v, f) => f.geoSahne({ noktalar: { _O: [0, 0], _K1: [1, 0], _K2: [0, 1], _K3: [-1, 0], _K4: [0, -1] }, cemberler: [{ m: "_O", r: 1, cls: "liq" }], ust: [["_K1", "_K2", "_K3", "_K4"]], kenarlar: [["_O", "_K1"]], isaret: ["_O"], etiket: [{ s: ["_O", "_K1"], et: cm(f, v.r) }] }),
      (v, f) => f.geoSahne({ noktalar: { _A: [0, 0], _B: [2, 0], _C: [2, 1], _D: [0, 1], _M1: [0.5, 0.5], _M2: [1.5, 0.5] }, dolgu: [{ p: ["_A", "_B", "_C", "_D"], cls: "liq" }], cemberler: [{ m: "_M1", r: 0.5, dolgu: true }, { m: "_M2", r: 0.5, dolgu: true }], kenarlar: [["_A", "_B"], ["_B", "_C"], ["_C", "_D"], ["_D", "_A"]], etiket: [{ s: ["_A", "_B"], et: cm(f, 2 * v.a) }, { s: ["_B", "_C"], et: cm(f, v.a) }] }),
      (v, f) => { const k = Math.min(v.r / v.a, 0.42);
        return f.geoSahne({ noktalar: { _A: [0, 0], _B: [1, 0], _C: [1, 1], _D: [0, 1], _R: [k, 0] }, dolgu: [{ p: ["_A", "_B", "_C", "_D"], cls: "liq" }], dilimler: [{ m: "_A", r: k, a1: 0, a2: 90 }, { m: "_B", r: k, a1: 90, a2: 180 }, { m: "_C", r: k, a1: 180, a2: 270 }, { m: "_D", r: k, a1: 270, a2: 360 }], kenarlar: [["_A", "_B"], ["_B", "_C"], ["_C", "_D"], ["_D", "_A"]], etiket: [{ s: ["_D", "_C"], et: cm(f, v.a) }, { s: ["_A", "_R"], et: cm(f, v.r) }], yazi: [{ p: [0.5, 0.5], et: "?" }] }); },
    ],
  };
  // Açıortay: AB ve AC oranından üçgen; D, BC üzerinde açıortay ayağı.
  function aciortaySahne(f, ab, ac, o) {
    const bc = (ab + ac) * 0.8, t = f.ucgenKenar(bc, ac, ab), oran = ab / (ab + ac);
    const D = [t.B[0] + (t.C[0] - t.B[0]) * oran, t.B[1] + (t.C[1] - t.B[1]) * oran];
    const et = [];
    if (o.AB) et.push({ s: ["A", "B"], et: o.AB });
    if (o.AC) et.push({ s: ["A", "C"], et: o.AC });
    if (o.BD) et.push({ s: ["B", "D"], et: o.BD });
    if (o.DC) et.push({ s: ["D", "C"], et: o.DC });
    const yazi = [];
    if (o.BC) yazi.push({ p: [bc / 2, -0.17 * bc], et: "|BC| = " + o.BC });
    if (o.alan) { yazi.push({ p: [(t.A[0] + t.B[0] + D[0]) / 3, (t.A[1] + t.B[1] + D[1]) / 3], et: o.alan[0] }, { p: [(t.A[0] + t.C[0] + D[0]) / 3, (t.A[1] + t.C[1] + D[1]) / 3], et: o.alan[1] }); }
    if (o.alt) yazi.push({ p: [bc / 2, -0.17 * bc], et: o.alt });
    return f.geoSahne({ noktalar: { A: t.A, B: t.B, C: t.C, D }, dolgu: [["A", "B", "D"], ["A", "D", "C"]], acilar: [{ k: ["B", "A", "D"], r: 18 }, { k: ["D", "A", "C"], r: 22 }], etiket: et, yazi, konum: { D: [0, 13] } });
  }
  // Özel dik üçgen: B'de dik açı, C'de c derece (30 ya da 45), A tepede.
  function ozel(f, c, o) {
    const t = { A: [0, Math.tan(rad(c))], B: [0, 0], C: [1, 0] }, et = [];
    if (o.AB) et.push({ s: ["A", "B"], et: o.AB });
    if (o.BC) et.push({ s: ["B", "C"], et: o.BC });
    if (o.AC) et.push({ s: ["A", "C"], et: o.AC });
    const yazi = o.alan ? [{ p: [0.3, t.A[1] * 0.3], et: o.alan }] : [];
    return f.geoSahne({ noktalar: t, dolgu: [["A", "B", "C"]], acilar: [{ k: ["A", "B", "C"], dik: true }, { k: ["B", "C", "A"], et: der(f, c), r: 26 }, { k: ["C", "A", "B"], et: der(f, 90 - c), r: 18 }], etiket: et, yazi });
  }
  // Çember (O, yarıçap 1) ve dışındaki P noktasından teğetler; d = |OP| / r (şekilde 1,5 ile 3 arasına sıkıştırılır).
  function tegetSahne(f, d, o) {
    const D = Math.min(Math.max(d, 1.5), 3), ax = 1 / D, ay = Math.sqrt(1 - ax * ax);
    const q = { O: [0, 0], P: [D, 0], A: [ax, ay], B: [ax, -ay] }, et = [];
    if (o.PA) et.push({ s: ["P", "A"], et: o.PA });
    if (o.PB) et.push({ s: ["P", "B"], et: o.PB });
    if (o.OA) et.push({ s: ["O", "A"], et: o.OA });
    if (o.OP) et.push({ s: ["O", "P"], et: o.OP });
    const kenar = o.tek ? [["P", "A"], ["O", "A"], { s: ["O", "P"], kesik: true }] : [["P", "A"], ["P", "B"]];
    if (o.tek) delete q.B;
    return f.geoSahne({ noktalar: q, cemberler: [{ m: "O", r: 1 }], kenarlar: kenar, isaret: ["O"], acilar: o.tek ? [{ k: ["O", "A", "P"], dik: true, r: 8 }] : [], etiket: et, konum: { O: [-11, 0], A: [2, -13] } });
  }
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-geometri", grade: 9, celdiriciIsaret: true, ...t }));
  const DER = { unit: "°" };

  // ---------- 1) Kolay: paralel doğrularda açılar ----------
  add({
    id: "mat-tyt-paralel-aci", level: 1,
    ...K({ a: { min: 7, max: 16, step: 1 }, x: "5 * a", d1: "180 - 5 * a", d2: "90 - 5 * a", d3: "5 * a + 10", d4: "2 * 5 * a" },
      ["5 * a != 90", "2 * 5 * a != 180 - 5 * a"],
      T("Şekilde d₁ ∥ d₂ doğrularını bir doğru kesiyor. Üstteki kesişim noktasında işaretli açı {=5*a}° olduğuna göre alttaki kesişim noktasında aynı konumdaki (yöndeş) x açısı kaç derecedir?",
        "In the figure, a line cuts the parallel lines d₁ ∥ d₂. The marked angle at the upper intersection is {=5*a}°. How many degrees is the angle x in the same position (corresponding angle) at the lower intersection?",
        "In der Abbildung schneidet eine Gerade die Parallelen d₁ ∥ d₂. Der markierte Winkel am oberen Schnittpunkt beträgt {=5*a}°. Wie viel Grad misst der Winkel x in gleicher Lage (Stufenwinkel) am unteren Schnittpunkt?"),
      S(["Paralel doğruları kesen bir doğruda yöndeş açılar eşittir.", "x = {x}°. (Sık hata: yöndeş açıyı 180°'ye tamamlamak.)"],
        ["When a line cuts parallel lines, corresponding angles are equal.", "x = {x}°. (Common mistake: taking the supplement, 180° minus the angle.)"],
        ["Schneidet eine Gerade zwei Parallelen, sind Stufenwinkel gleich groß.", "x = {x}°. (Häufiger Fehler: auf 180° ergänzen.)"]),
      DER),
    // Kurgular: yöndeş, iç ters, karşı durumlu, ifadeli yöndeş, iki paralel arasında kırık çizgi
    scenarios: [
      {},
      K({ a: { min: 7, max: 16, step: 1 }, x: "5 * a", d1: "180 - 5 * a", d2: "90 + 5 * a", d3: "5 * a - 10", d4: "360 - 5 * a" },
        ["5 * a != 90"],
        T("Şekilde d₁ ∥ d₂'dir. Kesen doğrunun üst kesişim noktasındaki işaretli açı {=5*a}° olduğuna göre alttaki x açısı (iç ters açı) kaç derecedir?",
          "In the figure, d₁ ∥ d₂. The marked angle at the upper intersection of the cutting line is {=5*a}°. How many degrees is the lower angle x (alternate interior angle)?",
          "In der Abbildung ist d₁ ∥ d₂. Der markierte Winkel am oberen Schnittpunkt der schneidenden Geraden beträgt {=5*a}°. Wie viel Grad misst der untere Winkel x (Wechselwinkel)?"),
        S(["İki paralel arasında, kesenin zıt yanlarında kalan iç ters açılar eşittir.", "x = {x}°."],
          ["Alternate interior angles, between the parallels on opposite sides of the cutting line, are equal.", "x = {x}°."],
          ["Wechselwinkel zwischen den Parallelen, auf verschiedenen Seiten der Schneidenden, sind gleich groß.", "x = {x}°."]),
        DER),
      K({ b: { min: 20, max: 29, step: 1 }, x: "180 - 5 * b", d1: "5 * b", d2: "5 * b - 90", d3: "360 - 5 * b", d4: "180 - 5 * b + 10" },
        [],
        T("Şekilde d₁ ∥ d₂'dir. İki paralelin arasında, kesen doğrunun aynı yanında kalan iki iç açıdan biri {=5*b}° olduğuna göre diğeri olan x açısı kaç derecedir?",
          "In the figure, d₁ ∥ d₂. Of the two interior angles between the parallels on the same side of the cutting line, one is {=5*b}°. How many degrees is the other one, x?",
          "In der Abbildung ist d₁ ∥ d₂. Von den beiden Innenwinkeln zwischen den Parallelen auf derselben Seite der Schneidenden misst einer {=5*b}°. Wie viel Grad misst der andere, x?"),
        S(["Paraleller arasında, kesenin aynı yanındaki iç açılar (karşı durumlu açılar) bütünlerdir: toplamları 180°.", "x = 180° − {=5*b}° = {x}°."],
          ["Between the parallels, the interior angles on the same side of the cutting line are supplementary: they add up to 180°.", "x = 180° − {=5*b}° = {x}°."],
          ["Zwischen den Parallelen ergänzen sich die Innenwinkel auf derselben Seite der Schneidenden zu 180° (Nachbarwinkel).", "x = 180° − {=5*b}° = {x}°."]),
        DER),
      K({ m: { min: 15, max: 35, step: 1 }, c: { values: [2, 3] }, g: { values: [10, 15, 20, 25, 30, 35, 40] }, e: "(c - 1) * m - g", x: "m", d1: "m + g", d2: "m + 5", d3: "m - 5", d4: "2 * m" },
        ["e > 0", "m + g >= 30", "m + g <= 150", "m + g != 90"],
        T("Şekilde d₁ ∥ d₂'dir. Kesen doğrunun üst kesişim noktasındaki açı ({c}x − {e})°, alt kesişim noktasındaki aynı konumdaki açı (x + {g})° olduğuna göre x kaçtır?",
          "In the figure, d₁ ∥ d₂. The angle at the upper intersection of the cutting line is ({c}x − {e})°, and the angle in the same position at the lower intersection is (x + {g})°. What is x?",
          "In der Abbildung ist d₁ ∥ d₂. Der Winkel am oberen Schnittpunkt der Schneidenden beträgt ({c}x − {e})°, der Winkel in gleicher Lage am unteren Schnittpunkt (x + {g})°. Wie groß ist x?"),
        S(["Yöndeş açılar eşittir: {c}x − {e} = x + {g}.", "{=c-1}x = {=e+g}, x = {x}. (Sık hata: açının kendisini, {=m+g}°, cevap sanmak.)"],
          ["Corresponding angles are equal: {c}x − {e} = x + {g}.", "{=c-1}x = {=e+g}, x = {x}. (Common mistake: giving the angle itself, {=m+g}°.)"],
          ["Stufenwinkel sind gleich: {c}x − {e} = x + {g}.", "{=c-1}x = {=e+g}, x = {x}. (Häufiger Fehler: den Winkel selbst, {=m+g}°, angeben.)"])),
      K({ a: { min: 5, max: 13, step: 1 }, b: { min: 5, max: 13, step: 1 }, x: "5 * a + 5 * b", d1: "180 - 5 * a - 5 * b", d2: "360 - 5 * a - 5 * b", d3: "abs(5 * a - 5 * b) + 90", d4: "5 * a + 5 * b + 20" },
        ["a != b", "5 * a + 5 * b <= 150"],
        T("Şekilde d₁ ∥ d₂'dir ve K noktası iki doğrunun arasındadır. A noktasındaki açı {=5*a}°, B noktasındaki açı {=5*b}° olduğuna göre AKB açısı kaç derecedir?",
          "In the figure, d₁ ∥ d₂ and the point K lies between the two lines. The angle at A is {=5*a}° and the angle at B is {=5*b}°. How many degrees is angle AKB?",
          "In der Abbildung ist d₁ ∥ d₂, und der Punkt K liegt zwischen den beiden Geraden. Der Winkel bei A beträgt {=5*a}°, der bei B {=5*b}°. Wie viel Grad misst der Winkel AKB?"),
        S(["K noktasından d₁ ve d₂ ye paralel bir doğru çizilir; açı ikiye ayrılır.", "Üst parça {=5*a}° (A ile iç ters), alt parça {=5*b}° (B ile iç ters).", "AKB = {=5*a}° + {=5*b}° = {x}°."],
          ["Draw a line through K parallel to d₁ and d₂; it splits the angle in two.", "The upper part is {=5*a}° (alternate with A), the lower part {=5*b}° (alternate with B).", "AKB = {=5*a}° + {=5*b}° = {x}°."],
          ["Durch K zieht man eine Parallele zu d₁ und d₂; sie teilt den Winkel in zwei Teile.", "Oberer Teil {=5*a}° (Wechselwinkel zu A), unterer Teil {=5*b}° (Wechselwinkel zu B).", "AKB = {=5*a}° + {=5*b}° = {x}°."]),
        DER),
    ],
  });

  // ---------- 2) Orta: şekilde açı kuralları ----------
  add({
    id: "mat-tyt-aci-sekil", level: 2,
    ...K({ e2: { min: 22, max: 32, step: 1 }, e3: { min: 22, max: 32, step: 1 }, E2: "5 * e2", E3: "5 * e3", x: "360 - 5 * e2 - 5 * e3", d1: "5 * e2 + 5 * e3 - 180", d2: "180 - 5 * e2 - 5 * e3 + 180 - 10", d3: "540 - 5 * e2 - 5 * e3", d4: "360 - 5 * e2 - 5 * e3 + 20" },
      ["e2 != e3", "x > 90", "x < 170"],
      T("Şekildeki ABC üçgeninde B köşesindeki dış açı {E2}°, C köşesindeki dış açı {E3}°'dir. A köşesindeki x dış açısı kaç derecedir?",
        "In triangle ABC in the figure, the exterior angle at B is {E2}° and the exterior angle at C is {E3}°. How many degrees is the exterior angle x at A?",
        "Im Dreieck ABC der Abbildung beträgt der Außenwinkel bei B {E2}° und der Außenwinkel bei C {E3}°. Wie viel Grad misst der Außenwinkel x bei A?"),
      S(["Bir üçgenin (her köşeden birer tane alınan) dış açılarının toplamı 360°'dir.", "x = 360° − {E2}° − {E3}° = {x}°.", "(Sık hata: iç açılar gibi 180°'den çıkarmak.)"],
        ["The exterior angles of a triangle, one at each vertex, add up to 360°.", "x = 360° − {E2}° − {E3}° = {x}°.", "(Common mistake: subtracting from 180° as for interior angles.)"],
        ["Die Außenwinkel eines Dreiecks, je einer pro Ecke, ergeben zusammen 360°.", "x = 360° − {E2}° − {E3}° = {x}°.", "(Häufiger Fehler: wie bei Innenwinkeln von 180° abziehen.)"]),
      DER),
    // Kurgular: dış açılar toplamı, ikizkenarda dış açı, ifadeli dış açı, kelebek, ok (içbükey dörtgen)
    scenarios: [
      {},
      K({ k: { min: 7, max: 17, step: 1 }, e: "10 * k", x: "5 * k", d1: "10 * k", d2: "180 - 10 * k", d3: "90 - 5 * k", d4: "180 - 5 * k" },
        ["e >= 70", "e <= 170", "x != 60"],
        T("Şekildeki ABC üçgeninde |AC| = |BC|'dir. C köşesindeki dış açı {e}° olduğuna göre A açısı (x) kaç derecedir?",
          "In triangle ABC in the figure, |AC| = |BC|. The exterior angle at C is {e}°. How many degrees is angle A (x)?",
          "Im Dreieck ABC der Abbildung ist |AC| = |BC|. Der Außenwinkel bei C beträgt {e}°. Wie viel Grad misst der Winkel bei A (x)?"),
        S(["|AC| = |BC| olduğundan A ve B açıları eşittir.", "Dış açı, komşu olmayan iki iç açının toplamıdır: 2x = {e}°.", "x = {x}°."],
          ["Since |AC| = |BC|, the angles at A and B are equal.", "An exterior angle equals the sum of the two non-adjacent interior angles: 2x = {e}°.", "x = {x}°."],
          ["Wegen |AC| = |BC| sind die Winkel bei A und B gleich.", "Ein Außenwinkel ist die Summe der beiden nicht anliegenden Innenwinkel: 2x = {e}°.", "x = {x}°."]),
        DER),
      K({ p: { values: [5, 10, 15] }, q: { values: [5, 10, 15, 20] }, r: { values: [5, 10, 15, 20] }, x: "p + q + r", d1: "(p + q + r) / 2", d2: "p + q", d3: "p + q + r + 10", d4: "3 * (p + q + r) - r" },
        ["p != q", "3 * x - r <= 150"],
        T("Şekildeki ABC üçgeninde A açısı (x + {p})°, B açısı (x + {q})° ve C köşesindeki dış açı (3x − {r})°'dir. Buna göre x kaçtır?",
          "In triangle ABC in the figure, angle A is (x + {p})°, angle B is (x + {q})° and the exterior angle at C is (3x − {r})°. What is x?",
          "Im Dreieck ABC der Abbildung ist der Winkel bei A (x + {p})°, der Winkel bei B (x + {q})° und der Außenwinkel bei C (3x − {r})°. Wie groß ist x?"),
        S(["C'deki dış açı A ile B'nin toplamıdır: 3x − {r} = (x + {p}) + (x + {q}).", "3x − {r} = 2x + {=p+q}, x = {x}.", "(Sık hata: dış açıyı 180°'ye eşitlemek.)"],
          ["The exterior angle at C equals A plus B: 3x − {r} = (x + {p}) + (x + {q}).", "3x − {r} = 2x + {=p+q}, x = {x}.", "(Common mistake: setting the exterior angle equal to 180°.)"],
          ["Der Außenwinkel bei C ist die Summe von A und B: 3x − {r} = (x + {p}) + (x + {q}).", "3x − {r} = 2x + {=p+q}, x = {x}.", "(Häufiger Fehler: den Außenwinkel gleich 180° setzen.)"])),
      K({ a: { min: 9, max: 16, step: 1 }, b: { min: 9, max: 16, step: 1 }, c: { min: 9, max: 16, step: 1 }, A: "5 * a", B: "5 * b", C: "5 * c", x: "5 * a + 5 * b - 5 * c", d1: "5 * c", d2: "180 - 5 * a - 5 * b", d3: "5 * a + 5 * b + 5 * c - 180", d4: "5 * a + 5 * b - 5 * c + 15" },
        ["a != b", "a != c", "b != c", "x >= 25", "5 * a + 5 * b <= 160"],
        T("Şekilde [AC] ile [BD] doğru parçaları E noktasında kesişiyor. BAE açısı {A}°, ABE açısı {B}° ve ECD açısı {C}° olduğuna göre CDE açısı (x) kaç derecedir?",
          "In the figure, the segments [AC] and [BD] meet at E. Angle BAE is {A}°, angle ABE is {B}° and angle ECD is {C}°. How many degrees is angle CDE (x)?",
          "In der Abbildung schneiden sich die Strecken [AC] und [BD] im Punkt E. Der Winkel BAE beträgt {A}°, ABE {B}° und ECD {C}°. Wie viel Grad misst der Winkel CDE (x)?"),
        S(["E'deki ters açılar eşittir; iki üçgende kalan açıların toplamları da eşit olur.", "{A}° + {B}° = {C}° + x.", "x = {x}°."],
          ["The vertical angles at E are equal, so the remaining two angles of each triangle have the same sum.", "{A}° + {B}° = {C}° + x.", "x = {x}°."],
          ["Die Scheitelwinkel bei E sind gleich, also haben die übrigen zwei Winkel beider Dreiecke dieselbe Summe.", "{A}° + {B}° = {C}° + x.", "x = {x}°."]),
        DER),
      K({ a: { min: 8, max: 16, step: 1 }, b: { min: 3, max: 8, step: 1 }, c: { min: 3, max: 8, step: 1 }, A: "5 * a", B: "5 * b", C: "5 * c", x: "5 * a + 5 * b + 5 * c", d1: "180 - 5 * a", d2: "5 * b + 5 * c", d3: "360 - 5 * a - 5 * b - 5 * c", d4: "5 * a + 5 * b + 5 * c - 20" },
        ["b != c", "x <= 160", "x >= 100"],
        T("Şekildeki ABDC içbükey dörtgeninde (D noktası ABC üçgeninin içinde) A açısı {A}°, ABD açısı {B}° ve ACD açısı {C}°'dir. BDC açısı (x) kaç derecedir?",
          "In the concave quadrilateral ABDC in the figure (D lies inside triangle ABC), angle A is {A}°, angle ABD is {B}° and angle ACD is {C}°. How many degrees is angle BDC (x)?",
          "Im konkaven Viereck ABDC der Abbildung (D liegt im Dreieck ABC) misst der Winkel bei A {A}°, ABD {B}° und ACD {C}°. Wie viel Grad misst der Winkel BDC (x)?"),
        S(["A'dan D'ye bir doğru çizilip uzatılırsa iki üçgende birer dış açı oluşur.", "Bu dış açıların toplamı: x = {A}° + {B}° + {C}°.", "x = {x}°."],
          ["Drawing a line from A through D creates an exterior angle in each of the two triangles.", "Adding these exterior angles: x = {A}° + {B}° + {C}°.", "x = {x}°."],
          ["Zieht man eine Gerade von A durch D, entsteht in beiden Teildreiecken je ein Außenwinkel.", "Deren Summe ist x = {A}° + {B}° + {C}°.", "x = {x}°."]),
        DER),
    ],
  });

  // ---------- 3) Orta: ikizkenar üçgen ----------
  add({
    id: "mat-tyt-ikizkenar", level: 2,
    ...K({ k: { min: 2, max: 14, step: 1 }, a: "10 * k", x: "(180 - 10 * k) / 2", d1: "180 - 10 * k", d2: "10 * k", d3: "90 - 10 * k", d4: "(180 - 10 * k) / 2 + 10" },
      ["x != 60"],
      T("Şekildeki ABC üçgeninde |AB| = |AC|'dir. Tepe açısı A {a}° olduğuna göre B açısı (x) kaç derecedir?",
        "In triangle ABC in the figure, |AB| = |AC|. The apex angle A is {a}°. How many degrees is angle B (x)?",
        "Im Dreieck ABC der Abbildung ist |AB| = |AC|. Der Winkel an der Spitze A beträgt {a}°. Wie viel Grad misst der Winkel bei B (x)?"),
      S(["İkizkenar üçgende taban açıları eşittir: B = C = x.", "{a}° + 2x = 180°.", "x = {x}°."],
        ["In an isosceles triangle the base angles are equal: B = C = x.", "{a}° + 2x = 180°.", "x = {x}°."],
        ["Im gleichschenkligen Dreieck sind die Basiswinkel gleich: B = C = x.", "{a}° + 2x = 180°.", "x = {x}°."]),
      DER),
    // Kurgular: taban açısı, tepe açısı, yükseklik (Pisagor), iç noktada ikinci ikizkenar, dış açıdan tepe açısı
    scenarios: [
      {},
      K({ k: { min: 7, max: 17, step: 1 }, b: "5 * k", x: "180 - 10 * k", d1: "5 * k", d2: "180 - 5 * k", d3: "90 - 5 * k", d4: "180 - 10 * k + 20" },
        ["b != 60", "x != 90 - b"],
        T("Şekildeki ABC üçgeninde |AB| = |AC| ve B açısı {b}°'dir. A açısı (x) kaç derecedir?",
          "In triangle ABC in the figure, |AB| = |AC| and angle B is {b}°. How many degrees is angle A (x)?",
          "Im Dreieck ABC der Abbildung ist |AB| = |AC| und der Winkel bei B beträgt {b}°. Wie viel Grad misst der Winkel bei A (x)?"),
        S(["Taban açıları eşittir: C = B = {b}°.", "x = 180° − 2 · {b}° = {x}°."],
          ["The base angles are equal: C = B = {b}°.", "x = 180° − 2 · {b}° = {x}°."],
          ["Die Basiswinkel sind gleich: C = B = {b}°.", "x = 180° − 2 · {b}° = {x}°."]),
        DER),
      K({ t: { values: [1, 2, 3, 4] }, n: { min: 1, max: 3 }, m: "n * pick(t, 3, 5, 6, 8)", h: "n * pick(t, 4, 12, 8, 15)", s: "n * pick(t, 5, 13, 10, 17)", x: "h", d1: "s - m", d2: "s + m", d3: "2 * m", d4: "h + 1" },
        ["h != 2 * m", "s - m != h + 1"],
        T("Şekildeki ABC üçgeninde |AB| = |AC| = {s} cm ve |BC| = {=2*m} cm'dir. A'dan BC'ye inen [AH] yüksekliği kaç cm olur?",
          "In triangle ABC in the figure, |AB| = |AC| = {s} cm and |BC| = {=2*m} cm. How many cm is the height [AH] from A to BC?",
          "Im Dreieck ABC der Abbildung ist |AB| = |AC| = {s} cm und |BC| = {=2*m} cm. Wie viele cm misst die Höhe [AH] von A auf BC?"),
        S(["İkizkenar üçgende tepeden inen yükseklik tabanı ortalar: |BH| = {m} cm.", "ABH dik üçgeninde: {s}² = {m}² + |AH|².", "|AH|² = {=s*s-m*m}, |AH| = {x} cm."],
          ["In an isosceles triangle the height from the apex bisects the base: |BH| = {m} cm.", "In the right triangle ABH: {s}² = {m}² + |AH|².", "|AH|² = {=s*s-m*m}, |AH| = {x} cm."],
          ["Im gleichschenkligen Dreieck halbiert die Höhe von der Spitze die Basis: |BH| = {m} cm.", "Im rechtwinkligen Dreieck ABH: {s}² = {m}² + |AH|².", "|AH|² = {=s*s-m*m}, |AH| = {x} cm."]),
        CM),
      K({ k: { min: 6, max: 11, step: 1 }, b: "5 * k", x: "180 - 15 * k", d1: "180 - 10 * k", d2: "5 * k", d3: "90 - 5 * k", d4: "180 - 15 * k + 10" },
        ["x != b", "d3 != x"],
        T("Şekildeki ABC üçgeninde |AB| = |AC|'dir. D noktası [BC] üzerindedir ve |AD| = |BD|'dir. B açısı {b}° olduğuna göre DAC açısı (x) kaç derecedir?",
          "In triangle ABC in the figure, |AB| = |AC|. The point D lies on [BC] and |AD| = |BD|. Angle B is {b}°. How many degrees is angle DAC (x)?",
          "Im Dreieck ABC der Abbildung ist |AB| = |AC|. Der Punkt D liegt auf [BC] und es gilt |AD| = |BD|. Der Winkel bei B beträgt {b}°. Wie viel Grad misst der Winkel DAC (x)?"),
        S(["|AB| = |AC| olduğundan A açısı 180° − 2 · {b}° = {=180-2*b}°.", "|AD| = |BD| olduğundan BAD açısı da B'ye eşittir: {b}°.", "x = {=180-2*b}° − {b}° = {x}°."],
          ["Since |AB| = |AC|, angle A is 180° − 2 · {b}° = {=180-2*b}°.", "Since |AD| = |BD|, angle BAD equals angle B: {b}°.", "x = {=180-2*b}° − {b}° = {x}°."],
          ["Wegen |AB| = |AC| misst der Winkel bei A 180° − 2 · {b}° = {=180-2*b}°.", "Wegen |AD| = |BD| ist der Winkel BAD gleich dem Winkel bei B: {b}°.", "x = {=180-2*b}° − {b}° = {x}°."]),
        DER),
      K({ k: { min: 20, max: 34, step: 1 }, e: "5 * k", x: "10 * k - 180", d1: "180 - 5 * k", d2: "5 * k - 90", d3: "360 - 10 * k", d4: "10 * k - 170" },
        ["x != 60", "x != 90"],
        T("Şekildeki ABC üçgeninde |AB| = |AC|'dir. C köşesindeki dış açı {e}° olduğuna göre A açısı (x) kaç derecedir?",
          "In triangle ABC in the figure, |AB| = |AC|. The exterior angle at C is {e}°. How many degrees is angle A (x)?",
          "Im Dreieck ABC der Abbildung ist |AB| = |AC|. Der Außenwinkel bei C beträgt {e}°. Wie viel Grad misst der Winkel bei A (x)?"),
        S(["C'deki iç açı: 180° − {e}° = {=180-e}°; taban açıları eşit olduğundan B de {=180-e}°.", "x = 180° − 2 · {=180-e}° = {x}°."],
          ["Interior angle at C: 180° − {e}° = {=180-e}°; the base angles are equal, so B is also {=180-e}°.", "x = 180° − 2 · {=180-e}° = {x}°."],
          ["Innenwinkel bei C: 180° − {e}° = {=180-e}°; die Basiswinkel sind gleich, also misst auch B {=180-e}°.", "x = 180° − 2 · {=180-e}° = {x}°."]),
        DER),
    ],
  });

  // ---------- 4) Zor: açıortay teoremi ----------
  add({
    id: "mat-tyt-aciortay", level: 3,
    ...K({ p: { min: 2, max: 7 }, q: { min: 2, max: 7 }, k: { min: 2, max: 4 }, j: { min: 1, max: 3 }, AB: "k * p", AC: "k * q", BD: "j * p", x: "j * q", d1: "j * p * k / q", d2: "k * q - j * p", d3: "j * (p + q)", d4: "j * q + 1" },
      ["p != q", "j < k", "j * (p + q) > k * abs(p - q)"],
      T("Şekildeki ABC üçgeninde [AD], A açısının açıortayıdır. |AB| = {AB} cm, |AC| = {AC} cm ve |BD| = {BD} cm olduğuna göre |DC| = x kaç cm'dir?",
        "In triangle ABC in the figure, [AD] bisects angle A. |AB| = {AB} cm, |AC| = {AC} cm and |BD| = {BD} cm. How many cm is |DC| = x?",
        "Im Dreieck ABC der Abbildung ist [AD] die Winkelhalbierende von A. |AB| = {AB} cm, |AC| = {AC} cm und |BD| = {BD} cm. Wie viele cm ist |DC| = x?"),
      S(["Açıortay teoremi: |AB| / |AC| = |BD| / |DC|.", "{AB} / {AC} = {BD} / x.", "x = {BD} · {AC} / {AB} = {x} cm."],
        ["Angle bisector theorem: |AB| / |AC| = |BD| / |DC|.", "{AB} / {AC} = {BD} / x.", "x = {BD} · {AC} / {AB} = {x} cm."],
        ["Satz von der Winkelhalbierenden: |AB| / |AC| = |BD| / |DC|.", "{AB} / {AC} = {BD} / x.", "x = {BD} · {AC} / {AB} = {x} cm."]),
      CM),
    // Kurgular: DC, AC, BD (BC verilmiş), alanlar oranı, kenar toplamından AB
    scenarios: [
      {},
      K({ p: { min: 2, max: 7 }, q: { min: 2, max: 7 }, k: { min: 2, max: 4 }, j: { min: 1, max: 3 }, AB: "k * p", BD: "j * p", DC: "j * q", AC: "k * q", x: "k * q", d1: "j * q * p / k", d2: "k * p + j * q - j * p", d3: "k * q + j", d4: "k * (p + q)" },
        ["p != q", "j < k", "j * (p + q) > k * abs(p - q)"],
        T("Şekildeki ABC üçgeninde [AD] açıortaydır. |AB| = {AB} cm, |BD| = {BD} cm ve |DC| = {DC} cm olduğuna göre |AC| = x kaç cm'dir?",
          "In triangle ABC in the figure, [AD] is the angle bisector. |AB| = {AB} cm, |BD| = {BD} cm and |DC| = {DC} cm. How many cm is |AC| = x?",
          "Im Dreieck ABC der Abbildung ist [AD] die Winkelhalbierende. |AB| = {AB} cm, |BD| = {BD} cm und |DC| = {DC} cm. Wie viele cm ist |AC| = x?"),
        S(["|AB| / |AC| = |BD| / |DC|.", "{AB} / x = {BD} / {DC}.", "x = {AB} · {DC} / {BD} = {x} cm."],
          ["|AB| / |AC| = |BD| / |DC|.", "{AB} / x = {BD} / {DC}.", "x = {AB} · {DC} / {BD} = {x} cm."],
          ["|AB| / |AC| = |BD| / |DC|.", "{AB} / x = {BD} / {DC}.", "x = {AB} · {DC} / {BD} = {x} cm."]),
        CM),
      K({ p: { min: 2, max: 7 }, q: { min: 2, max: 7 }, k: { min: 2, max: 4 }, j: { min: 1, max: 3 }, AB: "k * p", AC: "k * q", BC: "j * (p + q)", x: "j * p", d1: "j * q", d2: "j * (p + q) / 2", d3: "j * p + 1", d4: "k * p - j" },
        ["p != q", "j < k", "j * (p + q) > k * abs(p - q)"],
        T("Şekildeki ABC üçgeninde [AD] açıortaydır. |AB| = {AB} cm, |AC| = {AC} cm ve |BC| = {BC} cm olduğuna göre |BD| = x kaç cm'dir?",
          "In triangle ABC in the figure, [AD] is the angle bisector. |AB| = {AB} cm, |AC| = {AC} cm and |BC| = {BC} cm. How many cm is |BD| = x?",
          "Im Dreieck ABC der Abbildung ist [AD] die Winkelhalbierende. |AB| = {AB} cm, |AC| = {AC} cm und |BC| = {BC} cm. Wie viele cm ist |BD| = x?"),
        S(["|BD| : |DC| = |AB| : |AC| = {p} : {q}.", "BC, {=p+q} eş parçaya bölünür; bir parça {BC} / {=p+q} = {j} cm.", "x = {p} · {j} = {x} cm. (Sık hata: BC'yi tam ortadan bölmek.)"],
          ["|BD| : |DC| = |AB| : |AC| = {p} : {q}.", "BC splits into {=p+q} equal parts; one part is {BC} / {=p+q} = {j} cm.", "x = {p} · {j} = {x} cm. (Common mistake: cutting BC in half.)"],
          ["|BD| : |DC| = |AB| : |AC| = {p} : {q}.", "BC wird in {=p+q} gleiche Teile geteilt; ein Teil ist {BC} / {=p+q} = {j} cm.", "x = {p} · {j} = {x} cm. (Häufiger Fehler: BC halbieren.)"]),
        CM),
      K({ p: { min: 2, max: 7 }, q: { min: 2, max: 7 }, t: { min: 2, max: 9 }, S1: "t * p", x: "t * q", d1: "t * p * p / q", d2: "t * (p + q)", d3: "t * q + t", d4: "t * p + q" },
        ["p != q", "d1 != x"],
        T("Şekildeki ABC üçgeninde [AD] açıortaydır ve |AB| ile |AC| uzunluklarının oranı {p} : {q} olarak verilmiştir. ABD üçgeninin alanı {S1} cm² olduğuna göre ADC üçgeninin alanı kaç cm² olur?",
          "In triangle ABC in the figure, [AD] is the angle bisector and |AB| : |AC| = {p} : {q}. The area of triangle ABD is {S1} cm². What is the area of triangle ADC in cm²?",
          "Im Dreieck ABC der Abbildung ist [AD] die Winkelhalbierende und |AB| : |AC| = {p} : {q}. Das Dreieck ABD hat den Flächeninhalt {S1} cm². Wie groß ist der Flächeninhalt des Dreiecks ADC in cm²?"),
        S(["ABD ve ADC üçgenlerinin A'dan inen yüksekliği ortaktır; alanları tabanlar oranındadır.", "|BD| : |DC| = |AB| : |AC| = {p} : {q}.", "Alan(ADC) = {S1} · {q} / {p} = {x} cm²."],
          ["Triangles ABD and ADC share the height from A, so their areas are in the ratio of their bases.", "|BD| : |DC| = |AB| : |AC| = {p} : {q}.", "Area(ADC) = {S1} · {q} / {p} = {x} cm²."],
          ["Die Dreiecke ABD und ADC haben dieselbe Höhe von A aus; ihre Flächen verhalten sich wie die Grundseiten.", "|BD| : |DC| = |AB| : |AC| = {p} : {q}.", "Fläche(ADC) = {S1} · {q} / {p} = {x} cm²."]),
        CM2),
      K({ p: { min: 2, max: 7 }, q: { min: 2, max: 7 }, k: { min: 2, max: 4 }, j: { min: 1, max: 3 }, s: "k * (p + q)", BD: "j * p", DC: "j * q", x: "k * p", d1: "k * q", d2: "k * (p + q) / 2", d3: "k * p + j", d4: "j * p * k" },
        ["p != q", "j < k", "j * (p + q) > k * abs(p - q)", "d4 != x"],
        T("Şekildeki ABC üçgeninde [AD] açıortaydır. |BD| = {BD} cm, |DC| = {DC} cm ve |AB| + |AC| = {s} cm olduğuna göre |AB| = x kaç cm'dir?",
          "In triangle ABC in the figure, [AD] is the angle bisector. |BD| = {BD} cm, |DC| = {DC} cm and |AB| + |AC| = {s} cm. How many cm is |AB| = x?",
          "Im Dreieck ABC der Abbildung ist [AD] die Winkelhalbierende. |BD| = {BD} cm, |DC| = {DC} cm und |AB| + |AC| = {s} cm. Wie viele cm ist |AB| = x?"),
        S(["|AB| : |AC| = |BD| : |DC| = {p} : {q}.", "{s} cm, {=p+q} eş parçaya bölünür; bir parça {k} cm.", "x = {p} · {k} = {x} cm."],
          ["|AB| : |AC| = |BD| : |DC| = {p} : {q}.", "{s} cm splits into {=p+q} equal parts of {k} cm.", "x = {p} · {k} = {x} cm."],
          ["|AB| : |AC| = |BD| : |DC| = {p} : {q}.", "{s} cm wird in {=p+q} gleiche Teile zu {k} cm geteilt.", "x = {p} · {k} = {x} cm."]),
        CM),
    ],
  });

  // ---------- 5) Orta: özel dik üçgenler ----------
  add({
    id: "mat-tyt-ozel-ucgen", level: 2,
    ...K({ a: { min: 2, max: 15 }, x: "a", d1: "2 * a", d2: "a / 2", d3: "a + 1", d4: "a * 3 / 2" },
      ["a % 2 == 0"],
      T("Şekildeki ABC dik üçgeninde B açısı 90°, C açısı 30° ve |AC| = {=2*a} cm'dir. |AB| = x kaç cm'dir?",
        "In the right triangle ABC in the figure, angle B is 90°, angle C is 30° and |AC| = {=2*a} cm. How many cm is |AB| = x?",
        "Im rechtwinkligen Dreieck ABC der Abbildung ist der Winkel bei B 90°, der bei C 30° und |AC| = {=2*a} cm. Wie viele cm ist |AB| = x?"),
      S(["30°-60°-90° üçgeninde 30°'nin karşısındaki kenar hipotenüsün yarısıdır.", "x = {=2*a} / 2 = {x} cm."],
        ["In a 30°-60°-90° triangle the side opposite 30° is half the hypotenuse.", "x = {=2*a} / 2 = {x} cm."],
        ["Im 30°-60°-90°-Dreieck ist die Seite gegenüber 30° halb so lang wie die Hypotenuse.", "x = {=2*a} / 2 = {x} cm."]),
      CM),
    // Kurgular: 30° karşısı, hipotenüs, ikizkenar dik üçgen alanı, 60° karşısının karesi, eşkenar üçgen yüksekliğinin karesi
    scenarios: [
      {},
      K({ a: { min: 2, max: 20 }, x: "2 * a", d1: "a / 2", d2: "3 * a", d3: "a + 2", d4: "a * a" },
        ["a != 2"],
        T("Şekildeki ABC dik üçgeninde B açısı 90°, C açısı 30° ve |AB| = {a} cm'dir. Hipotenüs |AC| = x kaç cm'dir?",
          "In the right triangle ABC in the figure, angle B is 90°, angle C is 30° and |AB| = {a} cm. How many cm is the hypotenuse |AC| = x?",
          "Im rechtwinkligen Dreieck ABC der Abbildung ist der Winkel bei B 90°, der bei C 30° und |AB| = {a} cm. Wie viele cm ist die Hypotenuse |AC| = x?"),
        S(["30°'nin karşısındaki kenar ([AB]) hipotenüsün yarısıdır.", "x = 2 · {a} = {x} cm."],
          ["The side opposite 30° ([AB]) is half the hypotenuse.", "x = 2 · {a} = {x} cm."],
          ["Die Seite gegenüber 30° ([AB]) ist halb so lang wie die Hypotenuse.", "x = 2 · {a} = {x} cm."]),
        CM),
      K({ a: { min: 2, max: 16 }, x: "a * a / 2", d1: "a * a", d2: "2 * a", d3: "a * a / 4", d4: "a * a / 2 + a" },
        ["a % 2 == 0", "a != 4"],
        T("Şekildeki ABC üçgeninde B açısı 90° ve C açısı 45°'dir. |AB| = {a} cm olduğuna göre üçgenin alanı kaç cm² olur?",
          "In triangle ABC in the figure, angle B is 90° and angle C is 45°. If |AB| = {a} cm, what is the area of the triangle in cm²?",
          "Im Dreieck ABC der Abbildung ist der Winkel bei B 90° und der bei C 45°. Bei |AB| = {a} cm, wie groß ist der Flächeninhalt in cm²?"),
        S(["Açılar 45°, 45°, 90° olduğundan üçgen ikizkenardır: |BC| = |AB| = {a} cm.", "Alan = {a} · {a} / 2 = {x} cm²."],
          ["The angles are 45°, 45° and 90°, so the triangle is isosceles: |BC| = |AB| = {a} cm.", "Area = {a} · {a} / 2 = {x} cm²."],
          ["Die Winkel betragen 45°, 45° und 90°, also ist das Dreieck gleichschenklig: |BC| = |AB| = {a} cm.", "Fläche = {a} · {a} / 2 = {x} cm²."]),
        CM2),
      K({ a: { min: 2, max: 12 }, x: "3 * a * a", d1: "a * a", d2: "4 * a * a", d3: "2 * a * a", d4: "3 * a" },
        [],
        T("Şekildeki ABC dik üçgeninde B açısı 90°, C açısı 30° ve |AC| = {=2*a} cm'dir. |BC| uzunluğunun karesi kaçtır?",
          "In the right triangle ABC in the figure, angle B is 90°, angle C is 30° and |AC| = {=2*a} cm. What is the square of the length |BC|?",
          "Im rechtwinkligen Dreieck ABC der Abbildung ist der Winkel bei B 90°, der bei C 30° und |AC| = {=2*a} cm. Wie groß ist das Quadrat der Länge |BC|?"),
        S(["30°'nin karşısı: |AB| = {=2*a} / 2 = {a} cm.", "Pisagor: |BC|² = {=2*a}² − {a}² = {=4*a*a} − {=a*a}.", "|BC|² = {x}."],
          ["Opposite 30°: |AB| = {=2*a} / 2 = {a} cm.", "Pythagoras: |BC|² = {=2*a}² − {a}² = {=4*a*a} − {=a*a}.", "|BC|² = {x}."],
          ["Gegenüber 30°: |AB| = {=2*a} / 2 = {a} cm.", "Pythagoras: |BC|² = {=2*a}² − {a}² = {=4*a*a} − {=a*a}.", "|BC|² = {x}."])),
      K({ a: { min: 2, max: 12 }, x: "3 * a * a", d1: "4 * a * a", d2: "2 * a * a", d3: "a * a", d4: "6 * a" },
        ["a != 2"],
        T("Şekilde bir kenarı {=2*a} cm olan ABC eşkenar üçgeni ve [AH] yüksekliği verilmiştir. h = |AH| olduğuna göre h² kaçtır?",
          "The figure shows the equilateral triangle ABC with side {=2*a} cm and its height [AH]. With h = |AH|, what is h²?",
          "Die Abbildung zeigt das gleichseitige Dreieck ABC mit Seitenlänge {=2*a} cm und seine Höhe [AH]. Mit h = |AH|: Wie groß ist h²?"),
        S(["Eşkenar üçgende yükseklik tabanı ortalar: |BH| = {a} cm.", "ABH dik üçgeninde: h² = {=2*a}² − {a}².", "h² = {x}."],
          ["In an equilateral triangle the height bisects the base: |BH| = {a} cm.", "In the right triangle ABH: h² = {=2*a}² − {a}².", "h² = {x}."],
          ["Im gleichseitigen Dreieck halbiert die Höhe die Grundseite: |BH| = {a} cm.", "Im rechtwinkligen Dreieck ABH: h² = {=2*a}² − {a}².", "h² = {x}."])),
    ],
  });

  // ---------- 6) Orta: çemberde teğet ----------
  add({
    id: "mat-tyt-teget", level: 2,
    ...K({ m: { min: 4, max: 14 }, c: { values: [2, 3] }, q: { min: 2, max: 9 }, p: "(c - 1) * m - q", x: "m", d1: "m + q", d2: "m - 1", d3: "m + 1", d4: "2 * m" },
      ["p > 0"],
      T("Şekilde P noktasından çembere [PA] ve [PB] teğetleri çizilmiştir. |PA| = ({c}x − {p}) cm ve |PB| = (x + {q}) cm olduğuna göre x kaçtır?",
        "In the figure, the tangents [PA] and [PB] are drawn from P to the circle. |PA| = ({c}x − {p}) cm and |PB| = (x + {q}) cm. What is x?",
        "In der Abbildung sind von P aus die Tangenten [PA] und [PB] an den Kreis gezeichnet. |PA| = ({c}x − {p}) cm und |PB| = (x + {q}) cm. Wie groß ist x?"),
      S(["Dışarıdaki bir noktadan çembere çizilen iki teğet parçası eşittir: |PA| = |PB|.", "{c}x − {p} = x + {q}.", "x = {x}. (Sık hata: teğet uzunluğunu, {=m+q} cm, cevap sanmak.)"],
        ["The two tangent segments from an outside point to a circle are equal: |PA| = |PB|.", "{c}x − {p} = x + {q}.", "x = {x}. (Common mistake: giving the tangent length, {=m+q} cm.)"],
        ["Die beiden Tangentenabschnitte von einem äußeren Punkt an einen Kreis sind gleich lang: |PA| = |PB|.", "{c}x − {p} = x + {q}.", "x = {x}. (Häufiger Fehler: die Tangentenlänge, {=m+q} cm, angeben.)"])),
    // Kurgular: eşit teğet parçaları, merkeze uzaklık, teğet uzunluğu, teğetler dörtgeni, iç teğet çemberi
    scenarios: [
      {},
      K({ t: { values: [1, 2, 3, 4] }, n: { min: 1, max: 3 }, r: "n * pick(t, 3, 5, 8, 7)", tg: "n * pick(t, 4, 12, 15, 24)", d: "n * pick(t, 5, 13, 17, 25)", x: "d", d1: "r + tg", d2: "tg - r", d3: "d + 1", d4: "2 * r" },
        ["d4 != x", "d2 != x"],
        T("Şekilde O merkezli, yarıçapı {r} cm olan çembere P noktasından çizilen teğet [PA]'dır ve |PA| = {tg} cm'dir. |OP| kaç cm'dir?",
          "In the figure, [PA] is the tangent from P to the circle with centre O and radius {r} cm, and |PA| = {tg} cm. How many cm is |OP|?",
          "In der Abbildung ist [PA] die Tangente von P an den Kreis mit Mittelpunkt O und Radius {r} cm, und |PA| = {tg} cm. Wie viele cm ist |OP|?"),
        S(["Teğet, değme noktasındaki yarıçapa diktir: OAP dik üçgen.", "|OP|² = {r}² + {tg}² = {=r*r+tg*tg}.", "|OP| = {x} cm."],
          ["A tangent is perpendicular to the radius at the point of contact: OAP is a right triangle.", "|OP|² = {r}² + {tg}² = {=r*r+tg*tg}.", "|OP| = {x} cm."],
          ["Die Tangente steht senkrecht auf dem Radius im Berührpunkt: OAP ist rechtwinklig.", "|OP|² = {r}² + {tg}² = {=r*r+tg*tg}.", "|OP| = {x} cm."]),
        CM),
      K({ t: { values: [1, 2, 3, 4] }, n: { min: 1, max: 3 }, r: "n * pick(t, 3, 5, 8, 9)", tg: "n * pick(t, 4, 12, 15, 12)", d: "n * pick(t, 5, 13, 17, 15)", x: "tg", d1: "d - r", d2: "d + r", d3: "tg + 1", d4: "r" },
        ["d1 != x"],
        T("Şekilde O merkezli çemberin yarıçapı {r} cm'dir. Çemberin dışındaki P noktasının merkeze uzaklığı {d} cm olduğuna göre P'den çizilen [PA] teğetinin uzunluğu kaç cm'dir?",
          "In the figure, the circle with centre O has radius {r} cm. The point P outside the circle is {d} cm from the centre. How long, in cm, is the tangent [PA] drawn from P?",
          "In der Abbildung hat der Kreis mit Mittelpunkt O den Radius {r} cm. Der Punkt P außerhalb des Kreises ist {d} cm vom Mittelpunkt entfernt. Wie viele cm ist die Tangente [PA] von P aus lang?"),
        S(["OAP dik üçgeninde dik açı A'dadır; hipotenüs [OP].", "|PA|² = {d}² − {r}² = {=d*d-r*r}.", "|PA| = {x} cm. (Sık hata: {d} − {r} = {=d-r} almak.)"],
          ["In the right triangle OAP the right angle is at A; the hypotenuse is [OP].", "|PA|² = {d}² − {r}² = {=d*d-r*r}.", "|PA| = {x} cm. (Common mistake: taking {d} − {r} = {=d-r}.)"],
          ["Im rechtwinkligen Dreieck OAP liegt der rechte Winkel bei A; die Hypotenuse ist [OP].", "|PA|² = {d}² − {r}² = {=d*d-r*r}.", "|PA| = {x} cm. (Häufiger Fehler: {d} − {r} = {=d-r} rechnen.)"]),
        CM),
      K({ AB: { min: 5, max: 14 }, BC: { min: 5, max: 14 }, CD: { min: 5, max: 14 }, x: "AB + CD - BC", d1: "AB + BC - CD", d2: "BC + CD - AB", d3: "(AB + BC + CD) / 3", d4: "AB + CD - BC + 2" },
        ["x >= 4", "AB != BC", "BC != CD"],
        T("Şekildeki ABCD dörtgeninin bütün kenarları içindeki çembere teğettir. |AB| = {AB} cm, |BC| = {BC} cm ve |CD| = {CD} cm olduğuna göre |DA| kaç cm'dir?",
          "All sides of quadrilateral ABCD in the figure touch the circle inside it. |AB| = {AB} cm, |BC| = {BC} cm and |CD| = {CD} cm. How many cm is |DA|?",
          "Alle Seiten des Vierecks ABCD der Abbildung berühren den Kreis in seinem Inneren. |AB| = {AB} cm, |BC| = {BC} cm und |CD| = {CD} cm. Wie viele cm ist |DA|?"),
        S(["Her köşeden çembere çizilen iki teğet parçası eşit olduğundan karşılıklı kenarların toplamları eşittir.", "|AB| + |CD| = |BC| + |DA|.", "|DA| = {AB} + {CD} − {BC} = {x} cm."],
          ["The two tangent segments from each vertex are equal, so the sums of opposite sides are equal.", "|AB| + |CD| = |BC| + |DA|.", "|DA| = {AB} + {CD} − {BC} = {x} cm."],
          ["Die beiden Tangentenabschnitte von jeder Ecke sind gleich lang, also sind die Summen gegenüberliegender Seiten gleich.", "|AB| + |CD| = |BC| + |DA|.", "|DA| = {AB} + {CD} − {BC} = {x} cm."]),
        CM),
      K({ x: { min: 2, max: 9 }, y: { min: 2, max: 9 }, z: { min: 2, max: 9 }, d1: "y", d2: "z", d3: "x + y", d4: "(x + y + z) / 3" },
        ["x != y", "x != z", "y != z"],
        T("Şekildeki ABC üçgeninin iç teğet çemberi [AB] kenarına E noktasında değiyor. |AB| = {=x+y} cm, |AC| = {=x+z} cm ve |BC| = {=y+z} cm olduğuna göre |AE| kaç cm'dir?",
          "The incircle of triangle ABC in the figure touches side [AB] at E. |AB| = {=x+y} cm, |AC| = {=x+z} cm and |BC| = {=y+z} cm. How many cm is |AE|?",
          "Der Inkreis des Dreiecks ABC der Abbildung berührt die Seite [AB] im Punkt E. |AB| = {=x+y} cm, |AC| = {=x+z} cm und |BC| = {=y+z} cm. Wie viele cm ist |AE|?"),
        S(["Her köşeden çembere çizilen teğet parçaları eşittir: A'dan u, B'den v, C'den w diyelim.", "u + v = {=x+y}, u + w = {=x+z}, v + w = {=y+z}; toplam 2(u + v + w) = {=2*(x+y+z)}.", "u = {=x+y+z} − {=y+z} = {x} cm."],
          ["The tangent segments from each vertex are equal: call them u from A, v from B, w from C.", "u + v = {=x+y}, u + w = {=x+z}, v + w = {=y+z}; adding gives 2(u + v + w) = {=2*(x+y+z)}.", "u = {=x+y+z} − {=y+z} = {x} cm."],
          ["Die Tangentenabschnitte von jeder Ecke sind gleich: u von A, v von B, w von C.", "u + v = {=x+y}, u + w = {=x+z}, v + w = {=y+z}; addiert 2(u + v + w) = {=2*(x+y+z)}.", "u = {=x+y+z} − {=y+z} = {x} cm."]),
        CM),
    ],
  });

  // ---------- 7) Zor: boyalı alanlar (π = 3) ----------
  add({
    id: "mat-tyt-boyali-alan", level: 3,
    ...K({ a: { min: 2, max: 16 }, x: "a * a / 4", d1: "3 * a * a / 4", d2: "a * a / 2", d3: "a * a", d4: "a * a / 4 + a" },
      ["a % 2 == 0", "a != 4"],
      T("Şekilde bir kenarı {a} cm olan karenin bir köşesi merkez kabul edilerek yarıçapı {a} cm olan çeyrek daire çizilmiştir. Karenin çeyrek daire dışında kalan boyalı bölgesinin alanı kaç cm² olur? (π = 3 alınız.)",
        "In the figure, a quarter circle of radius {a} cm is drawn with its centre at a corner of a square of side {a} cm. What is the area of the shaded part of the square outside the quarter circle, in cm²? (Take π = 3.)",
        "In der Abbildung ist um eine Ecke eines Quadrats mit Seitenlänge {a} cm ein Viertelkreis mit Radius {a} cm gezeichnet. Wie groß ist die schraffierte Fläche des Quadrats außerhalb des Viertelkreises in cm²? (π = 3.)"),
      S(["Kare: {a}² = {=a*a} cm².", "Çeyrek daire: 3 · {a}² / 4 = {=3*a*a/4} cm².", "Boyalı alan = {=a*a} − {=3*a*a/4} = {x} cm²."],
        ["Square: {a}² = {=a*a} cm².", "Quarter circle: 3 · {a}² / 4 = {=3*a*a/4} cm².", "Shaded area = {=a*a} − {=3*a*a/4} = {x} cm²."],
        ["Quadrat: {a}² = {=a*a} cm².", "Viertelkreis: 3 · {a}² / 4 = {=3*a*a/4} cm².", "Schraffierte Fläche = {=a*a} − {=3*a*a/4} = {x} cm²."]),
      CM2),
    // Kurgular: kare − çeyrek daire, dikdörtgende üçgen, daire − iç kare, dikdörtgen − iki daire, kare − dört çeyrek daire
    scenarios: [
      {},
      K({ a: { min: 6, max: 20 }, b: { min: 3, max: 12 }, x: "a * b / 2", d1: "a * b", d2: "a * b / 4", d3: "a + b", d4: "a * b / 2 + b" },
        ["a > b", "(a * b) % 2 == 0"],
        T("Şekilde kenarları {a} cm ve {b} cm olan dikdörtgenin alt köşeleri, üst kenar üzerindeki bir noktaya birleştirilerek boyalı üçgen elde edilmiştir. Dikdörtgenin boyalı olmayan iki bölgesinin alanları toplamı kaç cm² olur?",
          "In the figure, the two lower corners of a rectangle with sides {a} cm and {b} cm are joined to a point on its top side, giving the shaded triangle. What is the total area of the two unshaded parts of the rectangle, in cm²?",
          "In der Abbildung sind die beiden unteren Ecken eines Rechtecks mit den Seiten {a} cm und {b} cm mit einem Punkt der oberen Seite verbunden; so entsteht das schraffierte Dreieck. Wie groß ist die Fläche der beiden nicht schraffierten Teile zusammen, in cm²?"),
        S(["Boyalı üçgenin tabanı {a} cm, yüksekliği dikdörtgenin yüksekliği {b} cm'dir: alanı {=a*b/2} cm².", "Dikdörtgen {=a*b} cm²; kalan {=a*b} − {=a*b/2} = {x} cm².", "(Üst noktanın yeri sonucu değiştirmez.)"],
          ["The shaded triangle has base {a} cm and height {b} cm, the height of the rectangle: its area is {=a*b/2} cm².", "The rectangle is {=a*b} cm²; the rest is {=a*b} − {=a*b/2} = {x} cm².", "(Where the top point lies does not matter.)"],
          ["Das schraffierte Dreieck hat die Grundseite {a} cm und die Höhe {b} cm: Fläche {=a*b/2} cm².", "Das Rechteck hat {=a*b} cm²; übrig bleiben {=a*b} − {=a*b/2} = {x} cm².", "(Die Lage des oberen Punktes spielt keine Rolle.)"]),
        CM2),
      K({ r: { min: 2, max: 14 }, x: "r * r", d1: "3 * r * r", d2: "2 * r * r", d3: "4 * r * r", d4: "r * r + 2 * r" },
        ["r != 2"],
        T("Şekilde yarıçapı {r} cm olan dairenin içine, köşeleri çember üzerinde olan bir kare çizilmiştir. Dairenin kare dışında kalan boyalı bölgesinin alanı kaç cm² olur? (π = 3 alınız.)",
          "In the figure, a square with its corners on the circle is drawn inside a circle of radius {r} cm. What is the area of the shaded part of the disc outside the square, in cm²? (Take π = 3.)",
          "In der Abbildung ist in einen Kreis mit Radius {r} cm ein Quadrat gezeichnet, dessen Ecken auf dem Kreis liegen. Wie groß ist die schraffierte Fläche des Kreises außerhalb des Quadrats in cm²? (π = 3.)"),
        S(["Daire: 3 · {r}² = {=3*r*r} cm².", "Karenin köşegenleri çaptır ({=2*r} cm): alan = {=2*r} · {=2*r} / 2 = {=2*r*r} cm².", "Boyalı alan = {=3*r*r} − {=2*r*r} = {x} cm²."],
          ["Disc: 3 · {r}² = {=3*r*r} cm².", "The square's diagonals are diameters ({=2*r} cm): area = {=2*r} · {=2*r} / 2 = {=2*r*r} cm².", "Shaded area = {=3*r*r} − {=2*r*r} = {x} cm²."],
          ["Kreis: 3 · {r}² = {=3*r*r} cm².", "Die Diagonalen des Quadrats sind Durchmesser ({=2*r} cm): Fläche = {=2*r} · {=2*r} / 2 = {=2*r*r} cm².", "Schraffierte Fläche = {=3*r*r} − {=2*r*r} = {x} cm²."]),
        CM2),
      K({ a: { min: 2, max: 16 }, x: "a * a / 2", d1: "2 * a * a", d2: "3 * a * a / 2", d3: "a * a", d4: "a * a / 4" },
        ["a % 2 == 0", "a != 4"],
        T("Şekilde kenarları {=2*a} cm ve {a} cm olan dikdörtgenin içine, çapı {a} cm olan iki eş daire yan yana yerleştirilmiştir. Dikdörtgenin daireler dışında kalan boyalı bölgesinin alanı kaç cm² olur? (π = 3 alınız.)",
          "In the figure, two equal discs of diameter {a} cm sit side by side inside a rectangle with sides {=2*a} cm and {a} cm. What is the area of the shaded part of the rectangle outside the discs, in cm²? (Take π = 3.)",
          "In der Abbildung liegen zwei gleiche Kreise mit Durchmesser {a} cm nebeneinander in einem Rechteck mit den Seiten {=2*a} cm und {a} cm. Wie groß ist die schraffierte Fläche des Rechtecks außerhalb der Kreise in cm²? (π = 3.)"),
        S(["Dikdörtgen: {=2*a} · {a} = {=2*a*a} cm².", "Bir dairenin yarıçapı {=a/2} cm; iki daire: 2 · 3 · {=a/2}² = {=3*a*a/2} cm².", "Boyalı alan = {=2*a*a} − {=3*a*a/2} = {x} cm²."],
          ["Rectangle: {=2*a} · {a} = {=2*a*a} cm².", "Each disc has radius {=a/2} cm; two discs: 2 · 3 · {=a/2}² = {=3*a*a/2} cm².", "Shaded area = {=2*a*a} − {=3*a*a/2} = {x} cm²."],
          ["Rechteck: {=2*a} · {a} = {=2*a*a} cm².", "Jeder Kreis hat den Radius {=a/2} cm; zwei Kreise: 2 · 3 · {=a/2}² = {=3*a*a/2} cm².", "Schraffierte Fläche = {=2*a*a} − {=3*a*a/2} = {x} cm²."]),
        CM2),
      K({ a: { min: 6, max: 20 }, r: { min: 1, max: 9 }, x: "a * a - 3 * r * r", d1: "a * a - 12 * r * r", d2: "3 * r * r", d3: "a * a - r * r", d4: "a * a - 3 * r * r / 4" },
        ["2 * r < a", "d1 > 0", "(3 * r * r) % 4 == 0"],
        T("Şekilde bir kenarı {a} cm olan karenin her köşesi merkez kabul edilerek yarıçapı {r} cm olan dört çeyrek daire çizilmiştir. Karenin çeyrek daireler dışında kalan boyalı bölgesinin alanı kaç cm² olur? (π = 3 alınız.)",
          "In the figure, four quarter circles of radius {r} cm are drawn, each centred at a corner of a square of side {a} cm. What is the area of the shaded part of the square outside the quarter circles, in cm²? (Take π = 3.)",
          "In der Abbildung sind um jede Ecke eines Quadrats mit Seitenlänge {a} cm Viertelkreise mit Radius {r} cm gezeichnet. Wie groß ist die schraffierte Fläche des Quadrats außerhalb der Viertelkreise in cm²? (π = 3.)"),
        S(["Dört çeyrek daire birlikte bir tam daire eder: 3 · {r}² = {=3*r*r} cm².", "Kare: {a}² = {=a*a} cm².", "Boyalı alan = {=a*a} − {=3*r*r} = {x} cm². (Sık hata: dört tam daire çıkarmak.)"],
          ["Four quarter circles make one whole disc: 3 · {r}² = {=3*r*r} cm².", "Square: {a}² = {=a*a} cm².", "Shaded area = {=a*a} − {=3*r*r} = {x} cm². (Common mistake: subtracting four whole discs.)"],
          ["Vier Viertelkreise ergeben einen ganzen Kreis: 3 · {r}² = {=3*r*r} cm².", "Quadrat: {a}² = {=a*a} cm².", "Schraffierte Fläche = {=a*a} − {=3*r*r} = {x} cm². (Häufiger Fehler: vier ganze Kreise abziehen.)"]),
        CM2),
    ],
  });
})();
