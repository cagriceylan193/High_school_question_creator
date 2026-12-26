// MATEMATİK · 10. sınıf, trigonometri (şekilli): sinüs teoremiyle ölçme, iki gözlem açısıyla yükseklik ve uzaklık,
// bir trigonometrik orandan ötekine geçiş (#306). Her kalıpta 5 kurgu, her kurgunun kendi ölçekli şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-sinus-gozlem-oran.js üçgenleri koordinatla kurup ölçerek bağımsız hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const M = { unit: "m" }, KM = { unit: "km" };

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  // matematik koordinatlarını (y yukarı) ölçeği koruyarak kutuya sığdırır
  const sigdir = (pts, x0, y0, w, h) => {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), mx = Math.min(...xs), Mx = Math.max(...xs), my = Math.min(...ys), My = Math.max(...ys);
    const k = Math.min(w / (Mx - mx || 1), h / (My - my || 1)), ox = x0 + (w - k * (Mx - mx)) / 2, oy = y0 + (h - k * (My - my)) / 2;
    return (p) => [ox + (p[0] - mx) * k, oy + (My - p[1]) * k];
  };
  const cizgi = (f, A, B, cls) => f.line(A[0], A[1], B[0], B[1], cls || "ln thick");
  const dikAci = (f, P, U, V) => {
    const n = (Q) => { const d = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [(8 * (Q[0] - P[0])) / d, (8 * (Q[1] - P[1])) / d]; };
    const a = n(U), b = n(V);
    return f.polyline([[P[0] + a[0], P[1] + a[1]], [P[0] + a[0] + b[0], P[1] + a[1] + b[1]], [P[0] + b[0], P[1] + b[1]]], "thin");
  };
  // V köşesinde VP ile VQ arasındaki açı yayı ve yazısı
  const aci = (f, s, V, P, Q, r, yazi, uzak) => {
    const t1 = Math.atan2(P[1] - V[1], P[0] - V[0]);
    let d = Math.atan2(Q[1] - V[1], Q[0] - V[0]) - t1;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    const pt = (t, rr) => [V[0] + rr * Math.cos(t), V[1] + rr * Math.sin(t)];
    s.add(f.polyline(Array.from({ length: 13 }, (_, i) => pt(t1 + (d * i) / 12, r)), "thin"));
    if (yazi) { const p = pt(t1 + d / 2, r + (uzak || 12)); s.add(et(f, p[0], p[1], yazi)); }
  };
  // kenar etiketi: kenarın ortasında, g noktasından uzak tarafta
  const kenar = (f, p, q, g, t) => {
    const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    let nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l;
    if (nx * (mx - g[0]) + ny * (my - g[1]) < 0) { nx = -nx; ny = -ny; }
    return et(f, mx + 8 * nx, my + 12 * ny, t, { a: nx > 0.4 ? "start" : nx < -0.4 ? "end" : "middle" });
  };
  const orta = (...p) => [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length];
  const zemin = (f, x1, x2, y) => { const out = [f.line(x1, y, x2, y, "ln")]; for (let x = x1 + 6; x <= x2; x += 12) out.push(f.line(x, y, x - 6, y + 6, "thin")); return out.join(""); };
  const rad = (d) => (d * Math.PI) / 180;

  // ---------- 1) Sinüs teoremiyle ölçme ----------
  // yüksekliği h, taban parçaları p ve q olan üçgenler: kenarlar b = |AB köşesi solu| = √(h²+p²), a = √(h²+q²)
  const UH = "pick(i, 12, 12, 15, 8, 12, 24, 24)", UP = "pick(i, 9, 16, 8, 6, 5, 10, 32)", UQ = "pick(i, 5, 5, 20, 15, 35, 45, 7)";
  const UB = "pick(i, 15, 20, 17, 10, 13, 26, 40)", UA = "pick(i, 13, 13, 25, 17, 37, 51, 25)";
  const UCGEN = { i: { min: 1, max: 7 }, h: UH, p: UP, q: UQ, b: UB, a: UA };
  // üç köşe: A solda, C sağda (taban), B/T tepede
  const ucgenPts = (v) => [[0, 0], [v.p + v.q, 0], [v.p, v.h]];
  const irmakFig = (v, f) => {
    const P = sigdir(ucgenPts(v), 40, 34, 240, 124), [A, B, C] = ucgenPts(v).map(P), H = P([v.p, 0]), g = orta(A, B, C);
    const s = f.svg(320, 196);
    s.add(f.rect(10, C[1] + 14, 300, A[1] - C[1] - 28, "liq"), f.line(10, A[1], 310, A[1], "ln"), f.line(10, C[1], 310, C[1], "ln"));
    s.add(cizgi(f, A, B), cizgi(f, A, C, "dash"), cizgi(f, B, C, "dash"), cizgi(f, C, H, "ln"), dikAci(f, H, C, B));
    aci(f, s, A, B, C, 18, "α");
    aci(f, s, B, A, C, 18, "β");
    s.add(f.circle(C[0], C[1], 4, "dot"), et(f, A[0] - 4, A[1] + 12, "A", { a: "end" }), et(f, B[0] + 4, B[1] + 12, "B", { a: "start" }), et(f, C[0], C[1] - 13, "C"));
    s.add(kenar(f, A, B, g, v.c + " m"), et(f, H[0] + 6, (H[1] + C[1]) / 2 + 4, "?", { a: "start" }));
    return s;
  };
  const gemiFig = (v, f) => {
    const A0 = [0, 0], B0 = [v.c, 0], d = (v.c * Math.sin(rad(v.B))) / Math.sin(rad(v.S)), G0 = [d * Math.cos(rad(v.A)), d * Math.sin(rad(v.A))];
    const P = sigdir([A0, B0, G0], 40, 26, 240, 148), A = P(A0), B = P(B0), G = P(G0);
    const s = f.svg(320, 206);
    s.add(zemin(f, 14, 306, A[1]), cizgi(f, A, B), cizgi(f, A, G, "dash"), cizgi(f, B, G, "dash"));
    aci(f, s, A, B, G, 20, v.A + "°", 15);
    aci(f, s, B, G, A, 16, v.B + "°", 17);
    s.add(f.circle(G[0], G[1], 5, "dot"), et(f, G[0], G[1] - 14, L(f, "gemi G", "ship G", "Schiff G")), et(f, A[0] - 8, A[1] - 8, "A", { a: "end" }), et(f, B[0] + 8, B[1] - 8, "B", { a: "start" }), et(f, (A[0] + B[0]) / 2, A[1] + 17, v.c + " m"));
    return s;
  };
  const parkFig = (v, f) => {
    // LM kirişi altta yatay; merkez (0,0); K köşesi üst yayda
    const R = 1, al = rad(v.A), Lp = [-Math.sin(al), -Math.cos(al)], Mp = [Math.sin(al), -Math.cos(al)], th = Math.atan2(Lp[1], Lp[0]) - 2 * rad(v.C), Kp = [Math.cos(th), Math.sin(th)];
    const P = sigdir([[-R, -R], [R, R]], 70, 22, 180, 180), l = P(Lp), m = P(Mp), k = P(Kp), o = P([0, 0]), g = orta(l, m, k);
    const s = f.svg(320, 232);
    s.add(f.circle(o[0], o[1], 90, "ln"), f.poly([k, l, m], "liq"), cizgi(f, k, l), cizgi(f, l, m), cizgi(f, k, m));
    aci(f, s, l, m, k, 16, v.B + "°", 15);
    aci(f, s, m, k, l, 16, v.C + "°", 15);
    [k, l, m].forEach((p) => s.add(f.circle(p[0], p[1], 3.5, "dot")));
    s.add(et(f, k[0] + (k[0] - o[0]) * 0.12, k[1] + (k[1] - o[1]) * 0.12, "K"), et(f, l[0] - 9, l[1] + 7, "L", { a: "end" }), et(f, m[0] + 9, m[1] + 7, "M", { a: "start" }), et(f, 160, o[1] + 106, "|LM| = " + v.a + " m"));
    return s;
  };
  const dortgenFig = (v, f) => {
    const A0 = [0, 0], B0 = [v.c, 0], ad = (v.c * Math.sin(rad(v.al + v.de))) / Math.sin(rad(v.de)), D0 = [ad * Math.cos(rad(v.al)), ad * Math.sin(rad(v.al))];
    const bd = Math.hypot(B0[0] - D0[0], B0[1] - D0[1]), dc = (bd * Math.sin(rad(v.ga + v.ep))) / Math.sin(rad(v.ga));
    const t = Math.atan2(B0[1] - D0[1], B0[0] - D0[0]) + rad(v.ep), C0 = [D0[0] + dc * Math.cos(t), D0[1] + dc * Math.sin(t)];
    const P = sigdir([A0, B0, C0, D0], 42, 28, 236, 150), A = P(A0), B = P(B0), C = P(C0), D = P(D0), g = orta(A, B, C, D);
    const s = f.svg(320, 210);
    s.add(f.poly([A, B, C, D], "liq"), cizgi(f, A, B), cizgi(f, B, C), cizgi(f, C, D), cizgi(f, D, A), cizgi(f, B, D, "dash"));
    aci(f, s, A, B, D, 15, v.al + "°", 15);
    aci(f, s, D, A, B, 17, v.de + "°", 15);
    aci(f, s, D, B, C, 27, v.ep + "°", 14);
    aci(f, s, C, D, B, 15, v.ga + "°", 15);
    [["A", A], ["B", B], ["C", C], ["D", D]].forEach(([n, p]) => { const l = Math.hypot(p[0] - g[0], p[1] - g[1]); s.add(et(f, p[0] + (12 * (p[0] - g[0])) / l, p[1] + (12 * (p[1] - g[1])) / l, n)); });
    s.add(kenar(f, A, B, g, v.c + " m"), kenar(f, B, C, g, "?"));
    return s;
  };
  const ucakFig = (v, f) => {
    const P = sigdir(ucgenPts(v), 40, 34, 240, 120), [A, C, B] = ucgenPts(v).map(P), g = orta(A, B, C);
    const s = f.svg(320, 196);
    s.add(f.arrow(A[0], A[1], B[0], B[1], "ln thick"), f.arrow(B[0], B[1], C[0], C[1], "ln thick"), cizgi(f, A, C, "dash"));
    aci(f, s, A, C, B, 19, "α");
    aci(f, s, C, B, A, 19, "γ");
    s.add(f.circle(A[0], A[1], 3.5, "dot"), f.circle(C[0], C[1], 3.5, "dot"), et(f, A[0] - 8, A[1] + 8, "A", { a: "end" }), et(f, C[0] + 8, C[1] + 8, "C", { a: "start" }), et(f, B[0], B[1] - 13, "B"));
    s.add(kenar(f, A, B, g, v.c + " km"), et(f, (A[0] + C[0]) / 2, A[1] + 15, L(f, "planlanan rota", "planned route", "geplante Route")));
    return s;
  };
  const SIN3 = "h * (p + q) / (a * b)";
  const SEKIL = {};
  SEKIL["mat-10-sinus-teoremi-uygulama"] = [irmakFig, gemiFig, parkFig, dortgenFig, ucakFig];

  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  add({
    id: "mat-10-sinus-teoremi-uygulama", topic: "mat-trigonometri", level: 3,
    ...K({ ...UCGEN, k: { min: 1, max: 8 }, c: "(p + q) * k", x: "h * k", d1: "b * k", d2: "a * k", d3: "p * k", d4: "q * k" }, [],
      T("Bir ırmağın aynı kıyısındaki A ve B noktaları arasındaki uzaklık {c} m'dir. Karşı kıyıdaki C ağacı için m(CAB) = α ve m(CBA) = β ölçülüyor (şekil). sin α = {=h/b:k}, sin β = {=h/a:k} ve sin(α + β) = {=" + SIN3 + ":k} olduğuna göre ırmağın genişliği kaç m'dir?",
        "Points A and B on the same bank of a river are {c} m apart. For the tree C on the opposite bank, the angles CAB = α and CBA = β are measured (figure). Given sin α = {=h/b:k}, sin β = {=h/a:k} and sin(α + β) = {=" + SIN3 + ":k}, how wide is the river, in m?",
        "Die Punkte A und B am selben Flussufer sind {c} m voneinander entfernt. Zum Baum C am anderen Ufer werden die Winkel CAB = α und CBA = β gemessen (Abbildung). Es gilt sin α = {=h/b:k}, sin β = {=h/a:k} und sin(α + β) = {=" + SIN3 + ":k}. Wie breit ist der Fluss in m?"),
      T(["C açısı 180° − (α + β) olduğundan sin C = sin(α + β) = {=" + SIN3 + ":k}.", "Sinüs teoremi: |AC| = |AB| · sin β ÷ sin C = {=b*k} m.", "Genişlik = |AC| · sin α = {x} m."],
        ["Angle C is 180° − (α + β), so sin C = sin(α + β) = {=" + SIN3 + ":k}.", "Sine rule: |AC| = |AB| · sin β ÷ sin C = {=b*k} m.", "Width = |AC| · sin α = {x} m."],
        ["Der Winkel C ist 180° − (α + β), also sin C = sin(α + β) = {=" + SIN3 + ":k}.", "Sinussatz: |AC| = |AB| · sin β ÷ sin C = {=b*k} m.", "Breite = |AC| · sin α = {x} m."]), M),
    // Kurgular: ırmak genişliği, iki kuleden gemi, dairesel parkın yarıçapı, iki üçgenli dörtgen arsa, rota değiştiren uçak
    scenarios: [
      {},
      K({ j: { min: 1, max: 7 }, t: { min: 1, max: 8 }, A: "pick(j, 53, 37, 74, 30, 30, 74, 37)", B: "pick(j, 97, 113, 76, 97, 113, 53, 69)", S: "180 - A - B",
          sA: "pick(j, 0.8, 0.6, 0.96, 0.5, 0.5, 0.96, 0.6)", sS: "pick(j, 0.5, 0.5, 0.5, 0.8, 0.6, 0.8, 0.96)", c: "240 * t", x: "c * sA / sS", d1: "c * sS / sA", d2: "c * sA", d3: "c * sS", d4: "c / sS" }, [],
        T("Kıyıdaki A ve B gözetleme kuleleri arasındaki uzaklık {c} m'dir. Denizdeki G gemisi için m(GAB) = {A}° ve m(GBA) = {B}° ölçülüyor (şekil). sin {A}° = {sA} ve sin {S}° = {sS} alındığında geminin B kulesine uzaklığı kaç m olur?",
          "The watchtowers A and B on the shore are {c} m apart. For the ship G at sea, the angles GAB = {A}° and GBA = {B}° are measured (figure). Taking sin {A}° = {sA} and sin {S}° = {sS}, how far is the ship from tower B, in m?",
          "Die Wachtürme A und B am Ufer sind {c} m voneinander entfernt. Zum Schiff G auf dem Meer werden die Winkel GAB = {A}° und GBA = {B}° gemessen (Abbildung). Wie weit ist das Schiff vom Turm B entfernt, in m, wenn man sin {A}° = {sA} und sin {S}° = {sS} setzt?"),
        T(["Gemideki açı: m(AGB) = 180° − {A}° − {B}° = {S}°.", "Sinüs teoremi: |BG| ÷ sin {A}° = |AB| ÷ sin {S}°.", "|BG| = {c} · {sA} ÷ {sS} = {x} m."],
          ["Angle at the ship: AGB = 180° − {A}° − {B}° = {S}°.", "Sine rule: |BG| ÷ sin {A}° = |AB| ÷ sin {S}°.", "|BG| = {c} · {sA} ÷ {sS} = {x} m."],
          ["Winkel beim Schiff: AGB = 180° − {A}° − {B}° = {S}°.", "Sinussatz: |BG| ÷ sin {A}° = |AB| ÷ sin {S}°.", "|BG| = {c} · {sA} ÷ {sS} = {x} m."]), M),
      K({ j: { min: 1, max: 8 }, t: { min: 1, max: 6 }, B: "pick(j, 70, 82, 64, 82, 61, 48, 55, 67)", C: "pick(j, 73, 61, 63, 45, 45, 58, 88, 60)", A: "180 - B - C",
          sA: "pick(j, 0.6, 0.6, 0.8, 0.8, 0.96, 0.96, 0.6, 0.8)", a: "48 * t", x: "a / (2 * sA)", d1: "a / sA", d2: "a / 2", d3: "a * sA", d4: "2 * a * sA" }, [],
        T("Daire biçimli bir parkın kenarında K, L ve M aydınlatma direkleri vardır. |LM| = {a} m, m(KLM) = {B}° ve m(KML) = {C}°'dir (şekil). sin {A}° = {sA} alındığında parkın yarıçapı kaç m olur?",
          "Three lamp posts K, L and M stand on the edge of a circular park. |LM| = {a} m, angle KLM = {B}° and angle KML = {C}° (figure). Taking sin {A}° = {sA}, what is the radius of the park, in m?",
          "Am Rand eines kreisförmigen Parks stehen die Laternen K, L und M. Es gilt |LM| = {a} m, Winkel KLM = {B}° und Winkel KML = {C}° (Abbildung). Wie groß ist der Radius des Parks in m, wenn man sin {A}° = {sA} setzt?"),
        T(["m(LKM) = 180° − {B}° − {C}° = {A}°.", "Park, KLM üçgeninin çevrel çemberidir: |LM| ÷ sin {A}° = 2R.", "R = {a} ÷ (2 · {sA}) = {x} m."],
          ["Angle LKM = 180° − {B}° − {C}° = {A}°.", "The park is the circumcircle of triangle KLM: |LM| ÷ sin {A}° = 2R.", "R = {a} ÷ (2 · {sA}) = {x} m."],
          ["Winkel LKM = 180° − {B}° − {C}° = {A}°.", "Der Park ist der Umkreis des Dreiecks KLM: |LM| ÷ sin {A}° = 2R.", "R = {a} ÷ (2 · {sA}) = {x} m."]), M),
      K({ j: { min: 1, max: 8 }, t: { min: 1, max: 5 }, al: "pick(j, 106, 74, 53, 30, 37, 106, 30, 37)", de: "pick(j, 37, 30, 30, 37, 30, 30, 74, 53)", ga: "pick(j, 30, 53, 37, 74, 53, 74, 37, 74)", ep: "pick(j, 53, 37, 74, 53, 74, 53, 53, 30)",
          sa: "pick(j, 0.96, 0.96, 0.8, 0.5, 0.6, 0.96, 0.5, 0.6)", sd: "pick(j, 0.6, 0.5, 0.5, 0.6, 0.5, 0.5, 0.96, 0.8)", sg: "pick(j, 0.5, 0.8, 0.6, 0.96, 0.8, 0.96, 0.6, 0.96)", se: "pick(j, 0.8, 0.6, 0.96, 0.8, 0.96, 0.8, 0.8, 0.5)",
          c: "pick(j, 25, 25, 25, 36, 25, 25, 36, 64) * t", x: "c * sa / sd * se / sg", d1: "c * sa / sd", d2: "c * se / sg", d3: "c * sd / sa * sg / se", d4: "c * sa * se" }, [],
        T("Şekildeki ABCD arsasında [BD] köşegeni çizilmiştir. |AB| = {c} m, m(DAB) = {al}°, m(ADB) = {de}°, m(BDC) = {ep}° ve m(BCD) = {ga}°'dir. sin {al}° = {sa}, sin {de}° = {sd}, sin {ep}° = {se} ve sin {ga}° = {sg} alındığında |BC| kaç m olur?",
          "The diagonal [BD] is drawn in the plot ABCD (figure). |AB| = {c} m, angle DAB = {al}°, angle ADB = {de}°, angle BDC = {ep}° and angle BCD = {ga}°. Taking sin {al}° = {sa}, sin {de}° = {sd}, sin {ep}° = {se} and sin {ga}° = {sg}, what is |BC| in m?",
          "Im Grundstück ABCD ist die Diagonale [BD] eingezeichnet (Abbildung). Es gilt |AB| = {c} m, Winkel DAB = {al}°, ADB = {de}°, BDC = {ep}° und BCD = {ga}°. Wie lang ist |BC| in m, wenn man sin {al}° = {sa}, sin {de}° = {sd}, sin {ep}° = {se} und sin {ga}° = {sg} setzt?"),
        T(["ABD üçgeninde: |BD| = |AB| · sin {al}° ÷ sin {de}° = {=c*sa/sd} m.", "BCD üçgeninde: |BC| = |BD| · sin {ep}° ÷ sin {ga}°.", "|BC| = {x} m."],
          ["In triangle ABD: |BD| = |AB| · sin {al}° ÷ sin {de}° = {=c*sa/sd} m.", "In triangle BCD: |BC| = |BD| · sin {ep}° ÷ sin {ga}°.", "|BC| = {x} m."],
          ["Im Dreieck ABD: |BD| = |AB| · sin {al}° ÷ sin {de}° = {=c*sa/sd} m.", "Im Dreieck BCD: |BC| = |BD| · sin {ep}° ÷ sin {ga}°.", "|BC| = {x} m."]), M),
      K({ ...UCGEN, k: { min: 2, max: 9 }, c: "b * k", x: "(a + b - p - q) * k", d1: "(a + b) * k", d2: "(p + q) * k", d3: "a * k", d4: "(p + q - a) * k" }, [],
        T("A'dan C'ye düz uçacak bir uçak, fırtına yüzünden önce B noktasına, oradan C'ye uçuyor. |AB| = {c} km, m(BAC) = α ve m(BCA) = γ'dır (şekil). sin α = {=h/b:k}, sin γ = {=h/a:k} ve sin(α + γ) = {=" + SIN3 + ":k} olduğuna göre uçağın yolu kaç km uzamıştır?",
          "A plane that was to fly straight from A to C flies first to B and then to C because of a storm. |AB| = {c} km, angle BAC = α and angle BCA = γ (figure). Given sin α = {=h/b:k}, sin γ = {=h/a:k} and sin(α + γ) = {=" + SIN3 + ":k}, by how many km is the route longer?",
          "Ein Flugzeug, das geradeaus von A nach C fliegen sollte, fliegt wegen eines Sturms zuerst nach B und dann nach C. Es gilt |AB| = {c} km, Winkel BAC = α und Winkel BCA = γ (Abbildung). Mit sin α = {=h/b:k}, sin γ = {=h/a:k} und sin(α + γ) = {=" + SIN3 + ":k}: Um wie viele km ist der Weg länger?"),
        T(["|BC| = |AB| · sin α ÷ sin γ = {=a*k} km.", "B açısı 180° − (α + γ): |AC| = |AB| · sin(α + γ) ÷ sin γ = {=(p+q)*k} km.", "Uzama = {=b*k} + {=a*k} − {=(p+q)*k} = {x} km."],
          ["|BC| = |AB| · sin α ÷ sin γ = {=a*k} km.", "Angle B is 180° − (α + γ): |AC| = |AB| · sin(α + γ) ÷ sin γ = {=(p+q)*k} km.", "Extra distance = {=b*k} + {=a*k} − {=(p+q)*k} = {x} km."],
          ["|BC| = |AB| · sin α ÷ sin γ = {=a*k} km.", "Der Winkel B ist 180° − (α + γ): |AC| = |AB| · sin(α + γ) ÷ sin γ = {=(p+q)*k} km.", "Mehrweg = {=b*k} + {=a*k} − {=(p+q)*k} = {x} km."]), KM),
    ],
  });

  // ---------- 2) İki gözlem açısı ----------
  const oranYaz = (n, m) => "{=" + n + "/" + m + ":k}";
  const kule = (f, x, yb, yt, w) => { const out = [f.rect(x - (w || 7), yt, 2 * (w || 7), yb - yt, "obj")]; for (let y = yt + 9; y < yb - 4; y += 13) out.push(f.line(x - (w || 7), y, x + (w || 7), y, "thin")); return out.join(""); };
  // 1: kuleye doğru yürüme
  const kuleFig = (v, f) => {
    const x1 = (v.h * v.m1) / v.n1, x2 = (v.h * v.m2) / v.n2;
    const P = sigdir([[0, 0], [x1, 0], [x1, v.h]], 36, 30, 240, 128), A = P([0, 0]), B = P([x1 - x2, 0]), O = P([x1, 0]), Tp = P([x1, v.h]);
    const s = f.svg(320, 196);
    s.add(zemin(f, 14, 306, A[1]), kule(f, O[0], O[1], Tp[1]), cizgi(f, A, Tp, "dash"), cizgi(f, B, Tp, "dash"));
    aci(f, s, A, O, Tp, 24, "α");
    aci(f, s, B, O, Tp, 17, "β");
    s.add(f.circle(A[0], A[1], 3.5, "dot"), f.circle(B[0], B[1], 3.5, "dot"), et(f, A[0], A[1] + 17, "A"), et(f, B[0], B[1] + 17, "B"), et(f, (A[0] + B[0]) / 2, A[1] + 17, v.d + " m"), et(f, O[0] + 13, (O[1] + Tp[1]) / 2, "?", { a: "start" }));
    return s;
  };
  // 2: pencereden direk
  const direkFig = (v, f) => {
    const X = (v.w * v.m1) / v.n1, H = v.w + (X * v.n2) / v.m2;
    const P = sigdir([[0, 0], [X, 0], [X, H], [0, v.w]], 66, 24, 196, 140), O = P([0, 0]), E = P([0, v.w]), F = P([X, 0]), Tp = P([X, H]), Y = P([X, v.w]);
    const s = f.svg(320, 196), ust = Math.min(E[1] - 14, Tp[1]);
    s.add(zemin(f, 14, 306, O[1]), f.rect(O[0] - 34, ust, 34, O[1] - ust, "liq3"), f.line(F[0], F[1], Tp[0], Tp[1], "ln thick"), cizgi(f, E, Y, "dash"), cizgi(f, E, Tp, "ln"), cizgi(f, E, F, "ln"));
    aci(f, s, E, Y, Tp, 34, "α");
    aci(f, s, E, F, Y, 26, "β");
    s.add(f.circle(E[0], E[1], 3.5, "dot"), et(f, O[0] - 40, (O[1] + E[1]) / 2, v.w + " m", { a: "end" }), et(f, F[0] + 8, (F[1] + Tp[1]) / 2, "?", { a: "start" }));
    return s;
  };
  // 3: deniz fenerinin iki yanında iki tekne
  const fenerFig = (v, f) => {
    const x1 = (v.h * v.m1) / v.n1, x2 = (v.h * v.m2) / v.n2;
    const P = sigdir([[-x1, 0], [x2, 0], [0, v.h]], 30, 40, 260, 110), O = P([0, 0]), A = P([-x1, 0]), B = P([x2, 0]), Tp = P([0, v.h]);
    const s = f.svg(320, 196);
    s.add(f.rect(8, O[1], 304, 16, "liq"), f.line(8, O[1], 312, O[1], "ln"), kule(f, O[0], O[1], Tp[1], 6), cizgi(f, Tp, A, "dash"), cizgi(f, Tp, B, "dash"), f.line(A[0], Tp[1], B[0], Tp[1], "thin"));
    aci(f, s, Tp, [A[0], Tp[1]], A, 30, "α");
    aci(f, s, Tp, [B[0], Tp[1]], B, 30, "β");
    [A, B].forEach((p) => s.add(f.poly([[p[0] - 11, p[1] - 6], [p[0] + 11, p[1] - 6], [p[0] + 6, p[1] + 2], [p[0] - 6, p[1] + 2]], "obj"), f.line(p[0], p[1] - 6, p[0], p[1] - 14, "ln")));
    s.add(et(f, A[0], A[1] + 28, "K"), et(f, B[0], B[1] + 28, "L"), et(f, O[0], Tp[1] - 14, v.h + " m"));
    return s;
  };
  // 4: binanın üstündeki bayrak direği
  const bayrakFig = (v, f) => {
    const d = (v.L * v.m1 * v.m2) / (v.n2 * v.m1 - v.n1 * v.m2), h = (d * v.n1) / v.m1;
    const P = sigdir([[0, 0], [d, 0], [d, h + v.L]], 40, 20, 220, 144), A = P([0, 0]), O = P([d, 0]), C = P([d, h]), Tp = P([d, h + v.L]);
    const s = f.svg(320, 196);
    s.add(zemin(f, 14, 306, A[1]), f.rect(C[0], C[1], 34, O[1] - C[1], "liq3"), f.line(C[0], C[1], Tp[0], Tp[1], "ln thick"), f.poly([[Tp[0], Tp[1]], [Tp[0] + 20, Tp[1] + 5], [Tp[0], Tp[1] + 11]], "obj"), cizgi(f, A, C, "dash"), cizgi(f, A, Tp, "dash"));
    aci(f, s, A, O, C, 30, "α");
    aci(f, s, A, O, Tp, 48, "β", 10);
    s.add(f.circle(A[0], A[1], 3.5, "dot"), et(f, A[0], A[1] + 17, "A"), et(f, Tp[0] - 7, (Tp[1] + C[1]) / 2, v.L + " m", { a: "end" }), et(f, C[0] + 40, (O[1] + C[1]) / 2, "?", { a: "start" }));
    return s;
  };
  // 5: yamaçtaki ağaç
  const yamacFig = (v, f) => {
    const X = v.c * v.adj / v.hy, y0 = (X * v.opp) / v.adj, H = (X * v.n) / v.m;
    const P = sigdir([[0, 0], [X * 1.18, 0], [X, H]], 36, 24, 240, 140), A = P([0, 0]), O = P([X, 0]), F = P([X, y0]), Tp = P([X, H]), E = P([X * 1.18, y0 * 1.18]), Z = P([X * 1.18, 0]);
    const s = f.svg(320, 196);
    s.add(f.poly([A, E, Z], "liq3"), cizgi(f, A, E), f.line(A[0], A[1], Z[0], Z[1], "dash"), f.line(F[0], F[1], Tp[0], Tp[1], "ln thick"), f.circle(Tp[0], Tp[1] + 4, 6, "liq2"), cizgi(f, A, Tp, "dash"));
    aci(f, s, A, O, F, 40, "α");
    aci(f, s, A, O, Tp, 62, "β", 10);
    s.add(f.circle(A[0], A[1], 3.5, "dot"), et(f, A[0] - 8, A[1], "A", { a: "end" }), kenar(f, A, F, O, v.c + " m"), et(f, Tp[0] + 10, (Tp[1] + F[1]) / 2, "?", { a: "start" }));
    return s;
  };
  SEKIL["mat-10-iki-gozlem-acisi"] = [kuleFig, direkFig, fenerFig, bayrakFig, yamacFig];

  add({
    id: "mat-10-iki-gozlem-acisi", topic: "mat-trigonometri", level: 3,
    ...K({ i: { min: 1, max: 10 }, k: { min: 2, max: 8 }, n1: "pick(i, 1, 1, 2, 3, 3, 1, 1, 2, 1, 4)", m1: "pick(i, 2, 2, 3, 4, 4, 1, 1, 3, 2, 3)", n2: "pick(i, 1, 3, 1, 1, 3, 4, 2, 3, 2, 2)", m2: "pick(i, 1, 4, 1, 1, 2, 3, 1, 2, 3, 1)",
        h: "12 * k", d: "h * m1 / n1 - h * m2 / n2", x: "h", d1: "h * m1 / n1", d2: "d * n1 / m1", d3: "d * n2 / m2", d4: "h * m2 / n2" }, [],
      T("Düz bir arazide A noktasındaki gözlemci bir kulenin tepesini α yükseliş açısıyla görüyor. Kuleye doğru {d} m yürüyüp B noktasına gelince yükseliş açısı β oluyor (şekil). tan α = " + oranYaz("n1", "m1") + " ve tan β = " + oranYaz("n2", "m2") + " olduğuna göre kulenin yüksekliği kaç m'dir? (Gözlemcinin boyu önemsenmeyecektir.)",
        "On level ground an observer at A sees the top of a tower at an elevation angle α. After walking {d} m towards the tower to B, the angle is β (figure). Given tan α = " + oranYaz("n1", "m1") + " and tan β = " + oranYaz("n2", "m2") + ", how tall is the tower, in m? (Ignore the observer's height.)",
        "Auf ebenem Gelände sieht ein Beobachter in A die Turmspitze unter dem Höhenwinkel α. Nachdem er {d} m auf den Turm zu nach B gegangen ist, beträgt der Winkel β (Abbildung). Mit tan α = " + oranYaz("n1", "m1") + " und tan β = " + oranYaz("n2", "m2") + ": Wie hoch ist der Turm in m? (Die Augenhöhe wird vernachlässigt.)"),
      T(["Yükseklik h ise kuleye uzaklıklar h ÷ tan α ve h ÷ tan β olur.", "h ÷ (" + oranYaz("n1", "m1") + ") − h ÷ (" + oranYaz("n2", "m2") + ") = {d}.", "h = {x} m."],
        ["With height h, the distances to the tower are h ÷ tan α and h ÷ tan β.", "h ÷ (" + oranYaz("n1", "m1") + ") − h ÷ (" + oranYaz("n2", "m2") + ") = {d}.", "h = {x} m."],
        ["Bei der Höhe h sind die Abstände zum Turm h ÷ tan α und h ÷ tan β.", "h ÷ (" + oranYaz("n1", "m1") + ") − h ÷ (" + oranYaz("n2", "m2") + ") = {d}.", "h = {x} m."]), M),
    // Kurgular: kuleye yürüme, pencereden direk, deniz fenerinden iki tekne, bina üstünde bayrak direği, yamaçtaki ağaç
    scenarios: [
      {},
      K({ i: { min: 1, max: 9 }, k: { min: 2, max: 7 }, n1: "pick(i, 1, 1, 3, 3, 1, 2, 3, 1, 1)", m1: "pick(i, 2, 1, 4, 4, 2, 3, 2, 1, 1)", n2: "pick(i, 1, 1, 1, 1, 2, 1, 1, 2, 3)", m2: "pick(i, 4, 3, 2, 3, 3, 2, 2, 3, 4)",
          w: "3 * k", u: "w * m1 / n1", x: "w + u * n2 / m2", d1: "u * n2 / m2", d2: "u", d3: "w + w * n2 / m2", d4: "u + w" }, ["x <= 36", "(100 * x) % 100 == 0"],
        T("Bir binanın yerden {w} m yükseklikteki penceresinden bakan Ece, karşısındaki düşey direğin tepesini α yükseliş açısıyla, dibini β alçalış açısıyla görüyor (şekil). tan α = " + oranYaz("n2", "m2") + " ve tan β = " + oranYaz("n1", "m1") + " olduğuna göre direğin boyu kaç m'dir?",
          "From a window {w} m above the ground, Ece sees the top of a vertical pole opposite at an elevation angle α and its foot at a depression angle β (figure). Given tan α = " + oranYaz("n2", "m2") + " and tan β = " + oranYaz("n1", "m1") + ", how tall is the pole, in m?",
          "Aus einem Fenster in {w} m Höhe sieht Ece die Spitze eines senkrechten Mastes gegenüber unter dem Höhenwinkel α und seinen Fuß unter dem Tiefenwinkel β (Abbildung). Mit tan α = " + oranYaz("n2", "m2") + " und tan β = " + oranYaz("n1", "m1") + ": Wie hoch ist der Mast in m?"),
        T(["Yatay uzaklık = {w} ÷ tan β = {u} m.", "Direğin pencere hizasından yukarısı = {u} · tan α = {=u*n2/m2} m.", "Boy = {w} + {=u*n2/m2} = {x} m."],
          ["Horizontal distance = {w} ÷ tan β = {u} m.", "Part of the pole above window level = {u} · tan α = {=u*n2/m2} m.", "Height = {w} + {=u*n2/m2} = {x} m."],
          ["Waagerechter Abstand = {w} ÷ tan β = {u} m.", "Teil des Mastes über Fensterhöhe = {u} · tan α = {=u*n2/m2} m.", "Höhe = {w} + {=u*n2/m2} = {x} m."]), M),
      K({ i: { min: 1, max: 8 }, k: { min: 2, max: 7 }, n1: "pick(i, 1, 1, 1, 2, 1, 1, 3, 1)", m1: "pick(i, 2, 3, 4, 3, 6, 4, 4, 2)", n2: "pick(i, 3, 1, 1, 1, 1, 3, 1, 1)", m2: "pick(i, 4, 1, 2, 2, 2, 4, 3, 3)",
          h: "12 * k", x: "h * m1 / n1 + h * m2 / n2", d1: "abs(h * m1 / n1 - h * m2 / n2)", d2: "h * m1 / n1", d3: "h * m2 / n2", d4: "h * n1 / m1 + h * n2 / m2" }, [],
        T("Bir deniz fenerinin tepesi deniz düzeyinden {h} m yüksektedir. Tepeden bakıldığında fenerin iki yanında, fenerle aynı doğrultudaki K ve L tekneleri sırasıyla α ve β alçalış açılarıyla görülüyor (şekil). tan α = " + oranYaz("n1", "m1") + " ve tan β = " + oranYaz("n2", "m2") + " olduğuna göre tekneler arasındaki uzaklık kaç m'dir?",
          "The top of a lighthouse is {h} m above sea level. From the top, the boats K and L, on opposite sides and in line with the lighthouse, are seen at depression angles α and β (figure). Given tan α = " + oranYaz("n1", "m1") + " and tan β = " + oranYaz("n2", "m2") + ", how far apart are the boats, in m?",
          "Die Spitze eines Leuchtturms liegt {h} m über dem Meer. Von oben sieht man die Boote K und L, die auf verschiedenen Seiten in einer Linie mit dem Turm liegen, unter den Tiefenwinkeln α und β (Abbildung). Mit tan α = " + oranYaz("n1", "m1") + " und tan β = " + oranYaz("n2", "m2") + ": Wie weit sind die Boote voneinander entfernt, in m?"),
        T(["Alçalış açısı, teknedeki yükseliş açısına eşittir.", "K'nin fenere uzaklığı {h} ÷ tan α = {=h*m1/n1} m, L teknesininki {h} ÷ tan β = {=h*m2/n2} m.", "Toplam uzaklık {x} m."],
          ["The angle of depression equals the elevation angle at the boat.", "Distance of K: {h} ÷ tan α = {=h*m1/n1} m; distance of L: {h} ÷ tan β = {=h*m2/n2} m.", "Total distance {x} m."],
          ["Der Tiefenwinkel ist gleich dem Höhenwinkel am Boot.", "Abstand von K: {h} ÷ tan α = {=h*m1/n1} m; Abstand von L: {h} ÷ tan β = {=h*m2/n2} m.", "Gesamtabstand {x} m."]), M),
      K({ i: { min: 1, max: 8 }, k: { min: 1, max: 4 }, n1: "pick(i, 1, 3, 2, 1, 1, 4, 1, 2)", m1: "pick(i, 2, 4, 3, 1, 1, 3, 2, 3)", n2: "pick(i, 2, 1, 3, 7, 5, 3, 3, 5)", m2: "pick(i, 3, 1, 4, 6, 4, 2, 4, 6)",
          u: "12 * k", L: "u * n2 / m2 - u * n1 / m1", x: "u * n1 / m1", d1: "u", d2: "u * n2 / m2", d3: "L * n1 / m1", d4: "L * m1 / n1" }, [],
        T("Bir binanın çatısına, ön kenara {L} m boyunda düşey bir bayrak direği dikilmiştir. Yerdeki A noktasından direğin alt ucu α, üst ucu β yükseliş açısıyla görülüyor (şekil). tan α = " + oranYaz("n1", "m1") + " ve tan β = " + oranYaz("n2", "m2") + " olduğuna göre binanın yüksekliği kaç m'dir?",
          "A vertical flagpole {L} m long stands at the front edge of a building's roof. From the point A on the ground, its lower end is seen at an elevation angle α and its top at β (figure). Given tan α = " + oranYaz("n1", "m1") + " and tan β = " + oranYaz("n2", "m2") + ", how tall is the building, in m?",
          "An der Vorderkante eines Daches steht ein senkrechter, {L} m langer Fahnenmast. Vom Punkt A am Boden sieht man sein unteres Ende unter dem Höhenwinkel α, seine Spitze unter β (Abbildung). Mit tan α = " + oranYaz("n1", "m1") + " und tan β = " + oranYaz("n2", "m2") + ": Wie hoch ist das Gebäude in m?"),
        T(["A'nın binaya uzaklığı d ise d · tan β − d · tan α = {L}.", "d = {u} m.", "Binanın yüksekliği d · tan α = {x} m."],
          ["If A is d from the building, d · tan β − d · tan α = {L}.", "d = {u} m.", "Height of the building: d · tan α = {x} m."],
          ["Ist A um d vom Gebäude entfernt, so gilt d · tan β − d · tan α = {L}.", "d = {u} m.", "Höhe des Gebäudes: d · tan α = {x} m."]), M),
      K({ i: { min: 1, max: 8 }, k: { min: 3, max: 7 }, adj: "pick(i, 4, 4, 4, 12, 12, 12, 15, 15)", opp: "pick(i, 3, 3, 3, 5, 5, 5, 8, 8)", hy: "pick(i, 5, 5, 5, 13, 13, 13, 17, 17)", n: "pick(i, 1, 5, 3, 2, 3, 1, 4, 2)", m: "pick(i, 1, 4, 2, 3, 4, 2, 5, 3)",
          c: "hy * k", u: "adj * k", x: "u * n / m - u * opp / adj", d1: "c * n / m - c * opp / adj", d2: "u * n / m", d3: "u * opp / adj", d4: "c * n / m" }, [],
        T("Eğimi tan α = " + oranYaz("opp", "adj") + " olan düz bir yamacın eteğindeki A noktasından {c} m yukarıda (yamaç boyunca) düşey bir ağaç vardır. A noktasından ağacın tepesi yatayla β açısı yapacak biçimde görülüyor (şekil). tan β = " + oranYaz("n", "m") + " olduğuna göre ağacın boyu kaç m'dir?",
          "A vertical tree stands {c} m up a straight slope (measured along the slope) from the point A at its foot. The slope has tan α = " + oranYaz("opp", "adj") + ". From A the top of the tree is seen at an angle β to the horizontal with tan β = " + oranYaz("n", "m") + " (figure). How tall is the tree, in m?",
          "Ein senkrechter Baum steht an einem geraden Hang, {c} m (entlang des Hangs) oberhalb des Punktes A am Hangfuß. Für den Hang gilt tan α = " + oranYaz("opp", "adj") + ". Von A aus sieht man die Baumspitze unter dem Winkel β zur Waagerechten mit tan β = " + oranYaz("n", "m") + " (Abbildung). Wie hoch ist der Baum in m?"),
        T(["tan α = " + oranYaz("opp", "adj") + " ise cos α = " + oranYaz("adj", "hy") + "; yatay uzaklık {c} · " + oranYaz("adj", "hy") + " = {u} m.", "Ağacın dibi {=u*opp/adj} m, tepesi {=u*n/m} m yüksektedir.", "Boy = {=u*n/m} − {=u*opp/adj} = {x} m."],
          ["tan α = " + oranYaz("opp", "adj") + " gives cos α = " + oranYaz("adj", "hy") + "; horizontal distance {c} · " + oranYaz("adj", "hy") + " = {u} m.", "The foot of the tree is {=u*opp/adj} m high, the top {=u*n/m} m.", "Height = {=u*n/m} − {=u*opp/adj} = {x} m."],
          ["Aus tan α = " + oranYaz("opp", "adj") + " folgt cos α = " + oranYaz("adj", "hy") + "; waagerechter Abstand {c} · " + oranYaz("adj", "hy") + " = {u} m.", "Der Baumfuß liegt {=u*opp/adj} m hoch, die Spitze {=u*n/m} m.", "Höhe = {=u*n/m} − {=u*opp/adj} = {x} m."]), M),
    ],
  });

  // ---------- 3) Bir orandan ötekine ----------
  // dik üçgen (a, b, c): 14 üçlü ve ayna görüntüleri
  const UA2 = "pick(i, 3,4,5,12,8,15,7,24,20,21,9,40,12,35,11,60,28,45,33,56,13,84,36,77,39,80,65,72)";
  const UB2 = "pick(i, 4,3,12,5,15,8,24,7,21,20,40,9,35,12,60,11,45,28,56,33,84,13,77,36,80,39,72,65)";
  const UC2 = "pick(i, 5,5,13,13,17,17,25,25,29,29,41,41,37,37,61,61,53,53,65,65,85,85,85,85,89,89,97,97)";
  const ORAN = { i: { min: 1, max: 28 }, a: UA2, b: UB2, c: UC2 };
  const KO = (vars, text, steps) => ({ vars, where: ["x > 0", ...distinct(ANS).map((s) => s.replace(/100 \*/g, "1000000 *"))], answer: "x", distractors: ["d1", "d2", "d3", "d4"], text, steps });
  // α açısı solda, dik açı sağ altta
  // yon: "sag" α solda (varsayılan), "ayna" α sağda, "hip" hipotenüs tabanda
  const dikFig = (f, a, b, etiket, ekstra, yon) => {
    const c = Math.hypot(a, b), M = yon === "ayna" ? [[b, 0], [0, 0], [0, a]] : yon === "hip" ? [[0, 0], [(b * b) / c, (a * b) / c], [c, 0]] : [[0, 0], [b, 0], [b, a]];
    const [A, B, C] = M.map(sigdir(M, 66, 26, 180, 130)), g = orta(A, B, C);
    const s = f.svg(320, 196);
    s.add(f.poly([A, B, C], "liq"), cizgi(f, A, B), cizgi(f, B, C), cizgi(f, A, C), dikAci(f, B, A, C));
    if (ekstra) ekstra(s, A, B, C);
    aci(f, s, A, B, C, a / b < 0.75 ? Math.min(70, 0.6 * Math.hypot(B[0] - A[0], B[1] - A[1])) : 22, "α");
    if (etiket.alt) s.add(kenar(f, A, B, g, etiket.alt));
    if (etiket.dik) s.add(kenar(f, B, C, g, etiket.dik));
    if (etiket.hip) s.add(kenar(f, A, C, g, etiket.hip));
    return s;
  };
  SEKIL["mat-10-oran-gecisi"] = [
    (v, f) => dikFig(f, v.a, v.b, { dik: v.a + "k", hip: v.c + "k" }, null, "ayna"),
    (v, f) => dikFig(f, v.a, v.b, { dik: v.a + "t", alt: v.b + "t" }),
    (v, f) => {
      // kayak pisti: yamaç, tepedeki istasyon ve kayakçı
      const s = dikFig(f, v.a, v.b, { alt: v.b * v.t + " m", hip: v.c * v.t + " m" }, (s, A, B, C) => {
        s.add(zemin(f, 14, 306, A[1]), f.line(C[0], C[1], C[0], C[1] - 22, "ln thick"), f.poly([[C[0], C[1] - 22], [C[0] + 16, C[1] - 17], [C[0], C[1] - 12]], "obj"), f.circle(A[0] + (C[0] - A[0]) * 0.72, A[1] + (C[1] - A[1]) * 0.72 - 5, 4, "dot"));
      });
      return s;
    },
    (v, f) => {
      const h = Math.min(20, Math.floor(200 / v.b), Math.floor(150 / v.a)), x0 = 160 - (v.b * h) / 2, y0 = 34 + v.a * h;
      const s = f.svg(320, y0 + 34);
      for (let i = 0; i <= v.b; i++) s.add(f.line(x0 + i * h, y0, x0 + i * h, y0 - v.a * h, "grid"));
      for (let j = 0; j <= v.a; j++) s.add(f.line(x0, y0 - j * h, x0 + v.b * h, y0 - j * h, "grid"));
      const A = [x0, y0], B = [x0 + v.b * h, y0], C = [x0 + v.b * h, y0 - v.a * h];
      s.add(cizgi(f, A, B), cizgi(f, A, C));
      aci(f, s, A, B, C, v.a / v.b < 0.75 ? Math.min(70, 0.6 * v.b * h) : 20, "α");
      s.add(f.circle(A[0], A[1], 3.5, "dot"), f.circle(C[0], C[1], 3.5, "dot"), et(f, A[0] - 9, A[1] + 4, "A", { a: "end" }), et(f, C[0] + 9, C[1] - 4, "C", { a: "start" }), et(f, B[0] + 9, B[1] + 4, "B", { a: "start" }), et(f, 160, y0 + 22, L(f, "birim kareli zemin", "unit grid", "Einheitsraster")));
      return s;
    },
    (v, f) => dikFig(f, v.a, v.b, { dik: v.a + "k", hip: v.c + "k" }, (s, A, B, C) => aci(f, s, C, A, B, 20, "β"), "hip"),
  ];

  add({
    id: "mat-10-oran-gecisi", topic: "mat-trigonometri", level: 1, kesir: true,
    ...KO({ ...ORAN, x: "a / b", d1: "b / a", d2: "b / c", d3: "a / (c - a)", d4: "c / a" },
      T("α dar bir açı ve sin α = {=a/c:k} olduğuna göre tan α kaçtır?", "α is an acute angle and sin α = {=a/c:k}. What is tan α?", "α ist ein spitzer Winkel mit sin α = {=a/c:k}. Wie groß ist tan α?"),
      T(["Dik üçgende karşı kenar {a}k, hipotenüs {c}k alınır.", "Komşu kenar √(({c}k)² − ({a}k)²) = {b}k.", "tan α = {=a/b:k}."],
        ["In a right triangle take opposite side {a}k and hypotenuse {c}k.", "Adjacent side √(({c}k)² − ({a}k)²) = {b}k.", "tan α = {=a/b:k}."],
        ["Im rechtwinkligen Dreieck: Gegenkathete {a}k, Hypotenuse {c}k.", "Ankathete √(({c}k)² − ({a}k)²) = {b}k.", "tan α = {=a/b:k}."])),
    // Kurgular: sin'den tan, tan'dan cos, kayak pistinde eğim, ızgaradaki açı, tümler açı
    scenarios: [
      {},
      KO({ ...ORAN, x: "b / c", d1: "a / c", d2: "b / (a + b)", d3: "c / b", d4: "b / a" },
        T("Şekildeki dik üçgende tan α = {=a/b:k} olduğuna göre cos α kaçtır?", "In the right triangle shown, tan α = {=a/b:k}. What is cos α?", "Im abgebildeten rechtwinkligen Dreieck gilt tan α = {=a/b:k}. Wie groß ist cos α?"),
        T(["Karşı kenar {a}t, komşu kenar {b}t alınır.", "Hipotenüs √(({a}t)² + ({b}t)²) = {c}t.", "cos α = {=b/c:k}."],
          ["Take opposite side {a}t and adjacent side {b}t.", "Hypotenuse √(({a}t)² + ({b}t)²) = {c}t.", "cos α = {=b/c:k}."],
          ["Gegenkathete {a}t, Ankathete {b}t.", "Hypotenuse √(({a}t)² + ({b}t)²) = {c}t.", "cos α = {=b/c:k}."])),
      KO({ i: { values: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23] }, t: { min: 2, max: 9 }, a: UA2, b: UB2, c: UC2, x: "a / b", d1: "a / c", d2: "b / a", d3: "b / c", d4: "(c - b) / b" },
        T("Bir kayak pistinin uzunluğu {=c*t} m, bu pistin yatay zemindeki dik izdüşümünün uzunluğu {=b*t} m'dir (şekil). Pist yatayla α açısı yaptığına göre tan α kaçtır?",
          "A ski run is {=c*t} m long and its horizontal projection is {=b*t} m (figure). The run makes an angle α with the horizontal. What is tan α?",
          "Eine Skipiste ist {=c*t} m lang, ihre waagerechte Projektion {=b*t} m (Abbildung). Die Piste bildet mit der Waagerechten den Winkel α. Wie groß ist tan α?"),
        T(["Yükseklik farkı √({=c*t}² − {=b*t}²) = {=a*t} m.", "tan α = {=a*t} ÷ {=b*t} = {=a/b:k}."],
          ["Height difference √({=c*t}² − {=b*t}²) = {=a*t} m.", "tan α = {=a*t} ÷ {=b*t} = {=a/b:k}."],
          ["Höhenunterschied √({=c*t}² − {=b*t}²) = {=a*t} m.", "tan α = {=a*t} ÷ {=b*t} = {=a/b:k}."])),
      KO({ a: { min: 1, max: 8 }, b: { min: 2, max: 9 }, x: "a * b / (a * a + b * b)", d1: "a / b", d2: "b * b / (a * a + b * b)", d3: "a * b / ((a + b) * (a + b))", d4: "2 * a * b / (a * a + b * b)" },
        T("Birim kareli zeminde A, B, C noktaları kare köşeleridir; [AB] yatay, [BC] düşeydir (şekil). m(CAB) = α olduğuna göre sin α · cos α kaçtır?",
          "On a unit grid, A, B and C are grid points; [AB] is horizontal and [BC] vertical (figure). With angle CAB = α, what is sin α · cos α?",
          "Auf einem Einheitsraster sind A, B und C Gitterpunkte; [AB] ist waagerecht, [BC] senkrecht (Abbildung). Der Winkel CAB ist α. Wie groß ist sin α · cos α?"),
        T(["Izgaradan |AB| = {b}, |BC| = {a}; |AC|² = {b}² + {a}² = {=a*a+b*b}.", "sin α · cos α = ({a} ÷ |AC|) · ({b} ÷ |AC|) = {=a*b}/{=a*a+b*b} = {=a*b/(a*a+b*b):k}."],
          ["From the grid |AB| = {b}, |BC| = {a}; |AC|² = {b}² + {a}² = {=a*a+b*b}.", "sin α · cos α = ({a} ÷ |AC|) · ({b} ÷ |AC|) = {=a*b}/{=a*a+b*b} = {=a*b/(a*a+b*b):k}."],
          ["Aus dem Raster: |AB| = {b}, |BC| = {a}; |AC|² = {b}² + {a}² = {=a*a+b*b}.", "sin α · cos α = ({a} ÷ |AC|) · ({b} ÷ |AC|) = {=a*b}/{=a*a+b*b} = {=a*b/(a*a+b*b):k}."])),
      KO({ ...ORAN, x: "b / a", d1: "a / b", d2: "a / c", d3: "b / c", d4: "c / a" },
        T("α ve β dar açıları için α + β = 90° ve sin α = {=a/c:k} olduğuna göre tan β kaçtır?", "For acute angles α and β, α + β = 90° and sin α = {=a/c:k}. What is tan β?", "Für die spitzen Winkel α und β gilt α + β = 90° und sin α = {=a/c:k}. Wie groß ist tan β?"),
        T(["sin α = cos β olduğundan β açısına komşu kenar {a}k, hipotenüs {c}k olur.", "β açısının karşı kenarı {b}k.", "tan β = {=b/a:k}."],
          ["sin α = cos β, so for β the adjacent side is {a}k and the hypotenuse {c}k.", "The side opposite β is {b}k.", "tan β = {=b/a:k}."],
          ["sin α = cos β, also ist für β die Ankathete {a}k und die Hypotenuse {c}k.", "Die Gegenkathete von β ist {b}k.", "tan β = {=b/a:k}."])),
    ],
  });
})();
