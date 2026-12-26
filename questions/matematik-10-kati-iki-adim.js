// MATEMATİK · 10. sınıf, katı cisimlerde iki adım (şekilli): birleşik ve oyulmuş cisimler, cisimde Pisagor ve
// trigonometri (#306). Her kalıpta 5 kurgu, her kurgunun kendi ölçekli şekli vardır. Tüm metinler bu proje için özgün
// yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-10-kati-iki-adim.js yüzeyleri tek tek toplayarak,
// bilinmeyeni tarayarak ve noktaları uzayda koordinatla kurup ölçerek bağımsız hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100000 * (${exprs[i]})) != round(100000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const U = (u, e) => ({ unit: u, ...(e || {}) });

  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, p, s, o) => f.text(p[0], p[1], s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  // eğik izdüşüm: x sağa, y derine (sağ yukarı), z yukarı; verilen köşeler kutuya sığdırılır
  const DX = 0.5, DY = 0.36;
  const izd = (pts, x0, y0, w, h) => {
    const P2 = pts.map(([x, y, z]) => [x + DX * y, z + DY * y]);
    const xs = P2.map((p) => p[0]), ys = P2.map((p) => p[1]), mx = Math.min(...xs), Mx = Math.max(...xs), my = Math.min(...ys), My = Math.max(...ys);
    const k = Math.min(w / (Mx - mx), h / (My - my)), ox = x0 + (w - k * (Mx - mx)) / 2, oy = y0 + (h - k * (My - my)) / 2;
    return (x, y, z) => [ox + (x + DX * y - mx) * k, oy + (My - z - DY * y) * k];
  };
  const kutuKose = (a, b, c) => [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0], [0, 0, c], [a, 0, c], [a, b, c], [0, b, c]];
  // dikdörtgenler prizması; arka ayrıtlar kesikli
  const kutu = (f, s, P, a, b, c, cls) => {
    const K8 = kutuKose(a, b, c).map((p) => P(...p)), [A, B, C, D, E, F, G, H] = K8;
    if (cls) s.add(f.poly([A, B, F, E], cls), f.poly([E, F, G, H], cls), f.poly([B, C, G, F], cls));
    const ln = (p, q, c2) => s.add(f.line(p[0], p[1], q[0], q[1], c2 || "ln"));
    ln(D, A, "dash"); ln(D, C, "dash"); ln(D, H, "dash");
    [[A, B], [B, C], [E, F], [F, G], [G, H], [H, E], [A, E], [B, F], [C, G]].forEach(([p, q]) => ln(p, q));
    return K8;
  };
  const cizgi = (f, p, q, c) => f.line(p[0], p[1], q[0], q[1], c || "ln");
  const orta = (p, q, dx, dy) => [(p[0] + q[0]) / 2 + (dx || 0), (p[1] + q[1]) / 2 + (dy || 0)];
  const aciYay = (f, V, P, Q, r, yazi, uzak) => {
    const a1 = Math.atan2(P[1] - V[1], P[0] - V[0]);
    let d = Math.atan2(Q[1] - V[1], Q[0] - V[0]) - a1;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    const pt = (t, rr) => [V[0] + rr * Math.cos(t), V[1] + rr * Math.sin(t)];
    return f.polyline(Array.from({ length: 11 }, (_, i) => pt(a1 + (d * i) / 10, r)), "thin") + et(f, pt(a1 + d / 2, r + (uzak || 11)), yazi);
  };

  // ---------- 1) birleşik ve oyulmuş cisimler ----------
  // önden görünüşü çokgen olan dik prizma (derinlik d): arkadaki köşeler ve görünen yan yüzler
  const prizma = (f, s, P, on, d, cls, gorunen) => {
    const on2 = on.map(([x, z]) => P(x, 0, z)), ar = on.map(([x, z]) => P(x, d, z));
    gorunen.forEach((i) => { const j = (i + 1) % on.length; s.add(f.poly([on2[i], on2[j], ar[j], ar[i]], cls), cizgi(f, ar[i], ar[j]), cizgi(f, on2[i], ar[i]), cizgi(f, on2[j], ar[j])); });
    s.add(f.poly(on2, cls));
    on2.forEach((p, i) => s.add(cizgi(f, p, on2[(i + 1) % on2.length])));
    return { on: on2, ar };
  };
  const kursuFig = (v, f) => {
    const w = v.w, on = [[0, 0], [3 * w, 0], [3 * w, v.h3], [2 * w, v.h3], [2 * w, v.h1], [w, v.h1], [w, v.h2], [0, v.h2]];
    const s = f.svg(320, 210), P = izd(on.flatMap(([x, z]) => [[x, 0, z], [x, v.d, z]]), 46, 26, 222, 144);
    // sol basamağın üstü, ortadaki basamağın arkasında kalan kısım çizilmeden
    const sol = [P(0, 0, v.h2), P(w, 0, v.h2), P(w - v.d / 2, v.d, v.h2), P(0, v.d, v.h2)];
    s.add(f.poly(sol, "liq3"), ...sol.map((p, i) => cizgi(f, p, sol[(i + 1) % 4])));
    const q = prizma(f, s, P, on, v.d, "liq3", [4, 2, 1, 3]);
    const [A, B, , , E, F, G, H] = q.on;
    s.add(et(f, [(P(0, 0, 0)[0] + P(w, 0, 0)[0]) / 2, A[1] + 14], v.w + " dm"));
    s.add(et(f, [A[0] - 7, (A[1] + H[1]) / 2], v.h2 + " dm", { a: "end" }));
    s.add(et(f, orta(P(1.5 * w, 0, 0), P(1.5 * w, 0, v.h1), 0, 6), v.h1 + " dm"));
    s.add(et(f, orta(P(2.5 * w, 0, 0), P(2.5 * w, 0, v.h3)), v.h3 + " dm"));
    s.add(et(f, orta(B, q.ar[1], 8, 8), v.d + " dm", { a: "start" }));
    return s;
  };
  const delikFig = (v, f) => {
    const a = v.kisa + v.m, b = v.kisa, h = v.h, c = v.c;
    const s = f.svg(320, 214), P = izd(kutuKose(a, b, h), 50, 28, 216, 148), K8 = kutu(f, s, P, a, b, h, "liq3");
    const x0 = (a - c) / 2, y0 = (b - c) / 2, delik = [P(x0, y0, h), P(x0 + c, y0, h), P(x0 + c, y0 + c, h), P(x0, y0 + c, h)];
    s.add(f.poly(delik, "liq2"), ...delik.map((p, i) => cizgi(f, p, delik[(i + 1) % 4])));
    const [A, B, C, , E] = K8;
    s.add(et(f, orta(A, B, 0, 14), "(x + " + v.m + ") cm"), et(f, orta(B, C, 8, 8), "x cm", { a: "start" }), et(f, orta(A, E, -7), h + " cm", { a: "end" }));
    s.add(et(f, [delik[1][0] + 18, (delik[1][1] + delik[2][1]) / 2], L(f, "delik: " + c + " cm", "hole: " + c + " cm", "Loch: " + c + " cm"), { a: "start" }));
    return s;
  };
  const evFig = (v, f) => {
    const a = 2 * v.yr, on = [[0, 0], [a, 0], [a, v.h], [v.yr, v.h + v.r], [0, v.h]];
    const s = f.svg(320, 214), P = izd(on.flatMap(([x, z]) => [[x, 0, z], [x, v.b, z]]), 46, 22, 224, 154);
    const q = prizma(f, s, P, on, v.b, "liq2", [2, 1]);
    const [A, B, C, D, E] = q.on;
    s.add(f.line(E[0], E[1], C[0], C[1], "dash"));
    s.add(et(f, orta(A, B, 0, 14), a + " m"), et(f, orta(A, E, -7), v.h + " m", { a: "end" }), et(f, orta(E, D, -6, -9), v.l + " m", { a: "end" }), et(f, orta(B, q.ar[1], 8, 8), v.b + " m", { a: "start" }));
    return s;
  };
  const duvarFig = (v, f) => {
    const on = [[0, 0], [v.p, 0], [v.p, v.t], [v.t, v.t], [v.t, v.q], [0, v.q]];
    const s = f.svg(320, 214), P = izd(on.flatMap(([x, z]) => [[x, 0, z], [x, v.U, z]]), 56, 22, 204, 156);
    const q = prizma(f, s, P, on, v.U, "liq3", [4, 2, 3, 1]);
    const [A, B, C, , E, F] = q.on;
    s.add(et(f, orta(A, B, 0, 14), f.n(v.p) + " m"), et(f, orta(A, F, -7), "h", { a: "end" }), et(f, [B[0] + 2, B[1] + 14], f.n(v.t) + " m", { a: "start" }), et(f, [F[0] - 6, F[1] - 4], f.n(v.t) + " m", { a: "end" }), et(f, orta(B, q.ar[1], 12, 10), v.U + " m", { a: "start" }));
    return s;
  };
  const akvFig = (v, f) => {
    const s = f.svg(320, 214), H = v.tank, x1 = v.a + v.b / 2 + 4, P = izd([...kutuKose(v.a, v.b, H), [x1, 0, H], [x1 + v.s + 4 + v.t, v.s, H]], 40, 30, 240, 146);
    const su = [P(0, 0, 0), P(v.a, 0, 0), P(v.a, 0, v.w), P(0, 0, v.w)];
    s.add(f.poly(su, "liq"), f.poly([P(v.a, 0, 0), P(v.a, v.b, 0), P(v.a, v.b, v.w), P(v.a, 0, v.w)], "liq"), f.poly([P(0, 0, v.w), P(v.a, 0, v.w), P(v.a, v.b, v.w), P(0, v.b, v.w)], "liq"));
    const K8 = kutu(f, s, P, v.a, v.b, H);
    const kup = (x0, e) => { const Q = (x, y, z) => P(x + x0, y, z + H - e); kutu(f, s, Q, e, e, e, "liq2"); return Q; };
    const Q1 = kup(x1, v.s), Q2 = kup(x1 + 4 + v.s, v.t);
    s.add(et(f, orta(Q1(0, 0, 0), Q1(v.s, 0, 0), 0, 13), v.s + " cm"), et(f, orta(Q2(0, 0, 0), Q2(v.t, 0, 0), 6, 14), v.t + " cm"));
    s.add(et(f, orta(K8[0], K8[1], 0, 14), v.a + " cm"), et(f, orta(K8[1], K8[2], 8, 8), v.b + " cm", { a: "start" }), et(f, orta(K8[0], su[3], -7), v.w + " cm", { a: "end" }));
    return s;
  };

  // ---------- 2) cisimde Pisagor ve trigonometri ----------
  const koliFig = (v, f) => {
    const h = (v.kos * v.tn) / v.td, s = f.svg(320, 214), P = izd(kutuKose(v.a, v.b, h), 52, 24, 208, 152), [A, B, C, , , , G] = kutu(f, s, P, v.a, v.b, h);
    s.add(cizgi(f, A, C, "dash"), cizgi(f, A, G, "ln thick"), aciYay(f, A, C, G, 34, "α", 10));
    s.add(et(f, orta(A, B, 0, 14), v.a + " cm"), et(f, orta(B, C, 8, 8), v.b + " cm", { a: "start" }), et(f, orta(C, G, 7), "h", { a: "start" }), f.circle(A[0], A[1], 3, "dot"), f.circle(G[0], G[1], 3, "dot"));
    return s;
  };
  const piramitFig = (v, f) => {
    const a = 2 * v.k, h = Math.sqrt(v.m * v.m - v.k * v.k), s = f.svg(320, 214);
    const P = izd([[0, 0, 0], [a, 0, 0], [a, a, 0], [0, a, 0], [v.k, v.k, h]], 56, 22, 200, 156);
    const A = P(0, 0, 0), B = P(a, 0, 0), C = P(a, a, 0), D = P(0, a, 0), Te = P(v.k, v.k, h), H = P(v.k, v.k, 0), M = P(v.k, 0, 0);
    s.add(f.poly([A, B, Te], "liq2"), f.poly([B, C, Te], "liq2"));
    s.add(cizgi(f, A, B), cizgi(f, B, C), cizgi(f, C, D, "dash"), cizgi(f, D, A, "dash"), cizgi(f, Te, A), cizgi(f, Te, B), cizgi(f, Te, C), cizgi(f, Te, D, "dash"), cizgi(f, Te, H, "dash"), cizgi(f, H, M, "dash"), cizgi(f, Te, M));
    s.add(aciYay(f, M, H, Te, 15, "α", 10), f.circle(H[0], H[1], 2.5, "dot"));
    s.add(et(f, orta(A, B, 0, 14), a + " dm"), et(f, orta(Te, C, 8, -3), v.l + " dm", { a: "start" }));
    return s;
  };
  const kamyonFig = (v, f) => {
    const sn = v.pay / v.hip, cs = v.kom / v.hip, O = [0, v.h0];
    const U1 = [v.boy * cs, v.h0 + v.boy * sn], Y1 = [-v.yan * sn, v.h0 + v.yan * cs], U2 = [U1[0] + Y1[0], U1[1] + v.yan * cs];
    const tum = [[0, 0], U1, U2, Y1, [v.boy * cs + 4, 0]], xs = tum.map((p) => p[0]), k = Math.min(220 / (Math.max(...xs) - Math.min(...xs)), 140 / (U2[1] + 0.001));
    const ox = 46 - k * Math.min(...xs), P = (p) => [ox + k * p[0], 172 - k * p[1]];
    const s = f.svg(320, 214), o = P(O), u1 = P(U1), u2 = P(U2), y1 = P(Y1), z = P([0, 0]), sag = P([v.boy * cs, v.h0])[0];
    s.add(f.line(8, 172, 312, 172, "ln thick"), f.rect(o[0] + 6, o[1], sag - o[0] - 6, 7, "obj"), f.circle(o[0] + 22, o[1] + 7 + (172 - o[1] - 7) / 2, (172 - o[1] - 7) / 2, "liq2"), f.circle(sag - 16, o[1] + 7 + (172 - o[1] - 7) / 2, (172 - o[1] - 7) / 2, "liq2"));
    s.add(f.poly([o, u1, u2, y1], "liq"), cizgi(f, o, u1, "ln thick"), cizgi(f, u1, u2, "ln thick"), cizgi(f, u2, y1), cizgi(f, y1, o, "ln thick"), f.line(o[0], o[1], sag, o[1], "dash"));
    s.add(aciYay(f, o, [sag, o[1]], u1, 30, "α", 10), f.circle(o[0], o[1], 3.5, "dot"), f.circle(u2[0], u2[1], 3.5, "dot"));
    const nx = sn, ny = cs;
    s.add(et(f, orta(o, u1, 11 * nx, 14 * ny), v.boy + " dm", { a: "start" }), et(f, orta(u1, u2, 8), v.yan + " dm", { a: "start" }), f.dimV(Math.max(16, y1[0] - 16), o[1], 172, v.h0 + " dm", { side: -1 }));
    return s;
  };
  const merdivenFig = (v, f) => {
    const yat = Math.sqrt(v.boy * v.boy - v.H * v.H), s = f.svg(320, 214);
    const k = Math.min(200 / (yat + v.sah), 148 / (2 * v.H)), x0 = 160 - (k * (yat + v.sah)) / 2, Y = (z) => 178 - k * z, X = (x) => x0 + k * x;
    const A = [X(0), Y(0)], B = [X(yat), Y(v.H)], C = [X(yat + v.sah), Y(v.H)], D = [X(v.sah), Y(2 * v.H)];
    s.add(f.line(14, Y(0), 306, Y(0), "ln thick"), f.line(14, Y(v.H), B[0], Y(v.H), "dash"), f.line(14, Y(2 * v.H), D[0], Y(2 * v.H), "dash"));
    s.add(cizgi(f, A, B, "ln thick"), cizgi(f, B, C, "ln thick"), cizgi(f, C, D, "ln thick"), f.circle(A[0], A[1], 3, "dot"), f.circle(D[0], D[1], 3, "dot"));
    s.add(aciYay(f, A, [A[0] + 40, A[1]], B, 24, "α", 10), et(f, orta(B, C, 0, 14), v.sah + " dm"));
    s.add(f.dimV(24, Y(v.H), Y(0), v.H + " dm", { side: 1 }), f.dimV(24, Y(2 * v.H), Y(v.H), v.H + " dm", { side: 1 }));
    return s;
  };
  const kupFig = (v, f) => {
    const a = 2 * v.n, s = f.svg(320, 214), P = izd(kutuKose(a, a, a), 70, 20, 180, 170);
    const B = P(a, 0, 0), E = P(0, 0, a), G = P(a, a, a);
    s.add(f.poly([B, E, G], "liq2"));
    kutu(f, s, P, a, a, a);
    s.add(cizgi(f, B, E, "ln thick"), cizgi(f, E, G, "ln thick"), cizgi(f, B, G, "ln thick"), ...[B, E, G].map((p) => f.circle(p[0], p[1], 3.5, "dot")));
    s.add(et(f, [(B[0] + E[0] + G[0]) / 3, (B[1] + E[1] + G[1]) / 3 + 4], v.alan + "√3 cm²"));
    return s;
  };

  const SEKIL = {
    "mat-10-kati-birlesik": [kursuFig, delikFig, evFig, duvarFig, akvFig],
    "mat-10-kati-trig": [koliFig, piramitFig, kamyonFig, merdivenFig, kupFig],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  add({
    id: "mat-10-kati-birlesik", topic: "mat-kati", level: 3,
    ...K({ w: { min: 4, max: 7 }, d: { min: 4, max: 8 }, h1: { min: 6, max: 9 }, h2: { min: 3, max: 7 }, h3: { min: 2, max: 5 },
        x: "2 * w * (h1 + h2 + h3) + 3 * w * d + 2 * h1 * d", d1: "w * (h1 + h2 + h3) + 3 * w * d + 2 * h1 * d", d2: "x + 3 * w * d", d3: "2 * w * (h1 + h2 + h3) + 3 * w * d + (h2 + h3) * d", d4: "w * d * (h1 + h2 + h3)" },
      ["h1 > h2", "h2 > h3"],
      T("Bir ödül kürsüsü, taban ölçüleri {w} dm × {d} dm olan üç dikdörtgenler prizmasının yan yana konmasıyla yapılmıştır. Basamak yükseklikleri soldan sağa {h2} dm, {h1} dm ve {h3} dm'dir (şekil). Kürsünün yere değen yüzü dışındaki bütün yüzeyi boyanacaktır. Boyanacak alan kaç dm²'dir?",
        "A winners' podium is made of three rectangular prisms side by side, each with a {w} dm × {d} dm base. From left to right the step heights are {h2} dm, {h1} dm and {h3} dm (figure). The whole surface except the face on the floor is to be painted. What area is painted, in dm²?",
        "Ein Siegerpodest besteht aus drei nebeneinander stehenden Quadern mit je {w} dm × {d} dm Grundfläche. Die Stufenhöhen betragen von links nach rechts {h2} dm, {h1} dm und {h3} dm (Abbildung). Die gesamte Oberfläche außer der Bodenfläche wird gestrichen. Wie groß ist die gestrichene Fläche in dm²?"),
      T(["Ön ve arka yüz: 2 · {w} · ({h2} + {h1} + {h3}) = {=2*w*(h1+h2+h3)} dm².", "Üst yüzler: 3 · {w} · {d} = {=3*w*d} dm². Yan yüzler ve basamak yüzlerinin toplamı: 2 · {h1} · {d} = {=2*h1*d} dm².", "Toplam = {x} dm²."],
        ["Front and back: 2 · {w} · ({h2} + {h1} + {h3}) = {=2*w*(h1+h2+h3)} dm².", "Tops: 3 · {w} · {d} = {=3*w*d} dm². Side faces and risers together: 2 · {h1} · {d} = {=2*h1*d} dm².", "Total = {x} dm²."],
        ["Vorder- und Rückseite: 2 · {w} · ({h2} + {h1} + {h3}) = {=2*w*(h1+h2+h3)} dm².", "Deckflächen: 3 · {w} · {d} = {=3*w*d} dm². Seiten- und Stufenflächen zusammen: 2 · {h1} · {d} = {=2*h1*d} dm².", "Summe = {x} dm²."]), U("dm²")),
    // Kurgular: ödül kürsüsü boyama, delikli beton blokta ayrıt, çatılı evin hacmi, L kesitli duvarda yükseklik, akvaryuma küpler
    scenarios: [
      {},
      K({ kisa: { min: 12, max: 30 }, m: { min: 4, max: 12 }, h: { values: [10, 15, 20, 25] }, c: { min: 5, max: 10 },
          V: "h * (kisa * (kisa + m) - c * c)", x: "kisa + m", d1: "kisa", d2: "kisa + 2 * m", d3: "kisa + m + c", d4: "kisa + m - c" }, ["kisa >= c + 6", "c != m", "c != 2 * m"],
        T("Dikdörtgenler prizması biçimindeki bir beton bloğun yüksekliği {h} cm, taban ayrıtları x cm ve (x + {m}) cm'dir. Bloğun ortasından, yüksekliği boyunca, kesiti bir kenarı {c} cm olan kare biçiminde bir delik açılmıştır (şekil). Kalan betonun hacmi {V} cm³ olduğuna göre tabanın uzun ayrıtı kaç cm'dir?",
          "A concrete block shaped like a rectangular prism is {h} cm high with base edges x cm and (x + {m}) cm. A hole with a square cross-section of side {c} cm runs through its full height (figure). The remaining concrete has a volume of {V} cm³. What is the longer base edge, in cm?",
          "Ein quaderförmiger Betonblock ist {h} cm hoch, seine Grundkanten sind x cm und (x + {m}) cm lang. Durch die ganze Höhe führt ein Loch mit quadratischem Querschnitt der Seitenlänge {c} cm (Abbildung). Der verbleibende Beton hat {V} cm³. Wie lang ist die längere Grundkante in cm?"),
        T(["Kalan hacim: {h} · (x(x + {m}) − {c}²) = {V}.", "x(x + {m}) = {=V/h} + {=c*c} = {=V/h+c*c}; pozitif kök x = {=kisa}.", "Uzun ayrıt = {=kisa} + {m} = {x} cm."],
          ["Remaining volume: {h} · (x(x + {m}) − {c}²) = {V}.", "x(x + {m}) = {=V/h} + {=c*c} = {=V/h+c*c}; the positive root is x = {=kisa}.", "Longer edge = {=kisa} + {m} = {x} cm."],
          ["Restvolumen: {h} · (x(x + {m}) − {c}²) = {V}.", "x(x + {m}) = {=V/h} + {=c*c} = {=V/h+c*c}; die positive Lösung ist x = {=kisa}.", "Längere Kante = {=kisa} + {m} = {x} cm."]), U("cm")),
      K({ j: { values: [1, 2, 4] }, b: { min: 8, max: 15 }, h: { min: 3, max: 4 }, yr: "pick(j, 3, 4, 3, 6)", r: "pick(j, 4, 3, 4, 8)", l: "sqrt(yr * yr + r * r)",
          x: "2 * yr * b * h + yr * r * b", d1: "2 * yr * b * h + 2 * yr * r * b", d2: "2 * yr * b * h + yr * l * b", d3: "2 * yr * b * h", d4: "2 * yr * b * (h + r) + yr * r * b" }, [],
        T("Bir kır evi, tabanı {=2*yr} m × {b} m ve duvar yüksekliği {h} m olan dikdörtgenler prizması ile üzerindeki üçgen prizma biçimli çatıdan oluşuyor. Çatının ön yüzü, eğik kenarları {l} m olan ikizkenar üçgendir (şekil). Evin toplam hacmi kaç m³'tür?",
          "A country house is a rectangular prism with a {=2*yr} m × {b} m base and walls {h} m high, topped by a roof shaped like a triangular prism. The front of the roof is an isosceles triangle with sloping sides of {l} m (figure). What is the total volume of the house, in m³?",
          "Ein Landhaus besteht aus einem Quader mit {=2*yr} m × {b} m Grundfläche und {h} m Wandhöhe und einem Dach in Form eines Dreiecksprismas. Die Vorderseite des Dachs ist ein gleichschenkliges Dreieck mit {l} m langen Schrägseiten (Abbildung). Wie groß ist das Gesamtvolumen des Hauses in m³?"),
        T(["Çatı yüksekliği (Pisagor): √({l}² − {yr}²) = {r} m.", "Gövde: {=2*yr} · {b} · {h} = {=2*yr*b*h} m³; çatı: ½ · {=2*yr} · {r} · {b} = {=yr*r*b} m³.", "Toplam = {x} m³."],
          ["Roof height (Pythagoras): √({l}² − {yr}²) = {r} m.", "Body: {=2*yr} · {b} · {h} = {=2*yr*b*h} m³; roof: ½ · {=2*yr} · {r} · {b} = {=yr*r*b} m³.", "Total = {x} m³."],
          ["Dachhöhe (Pythagoras): √({l}² − {yr}²) = {r} m.", "Unterbau: {=2*yr} · {b} · {h} = {=2*yr*b*h} m³; Dach: ½ · {=2*yr} · {r} · {b} = {=yr*r*b} m³.", "Summe = {x} m³."]), U("m³")),
      K({ p: { values: [1, 1.5, 2, 2.5] }, t: { values: [0.2, 0.3, 0.4, 0.5] }, q: { values: [1.6, 1.8, 2, 2.4, 2.5, 3] }, U: { min: 4, max: 9 },
          V: "round(1000 * U * t * (p + q - t)) / 1000", x: "q", d1: "q - t", d2: "p + q - t", d3: "q + t", d4: "p + q" }, ["p != q - t"],
        T("Bir havuzun kenarına kesiti L biçiminde beton bir duvar dökülecektir. L kesitinin taban uzunluğu {p} m, her iki kolunun kalınlığı {t} m, toplam yüksekliği h metredir; duvarın boyu {U} m'dir (şekil). Duvar için {V} m³ beton kullanıldığına göre h kaçtır?",
          "A concrete wall with an L-shaped cross-section is cast along the edge of a pool. The base of the L is {p} m long, both arms are {t} m thick, the total height is h metres and the wall is {U} m long (figure). {V} m³ of concrete is used. What is h?",
          "Am Rand eines Beckens wird eine Betonmauer mit L-förmigem Querschnitt gegossen. Die Grundseite des L ist {p} m lang, beide Schenkel sind {t} m dick, die Gesamthöhe ist h Meter und die Mauer ist {U} m lang (Abbildung). Es werden {V} m³ Beton verbraucht. Wie groß ist h?"),
        T(["Kesit alanı = hacim ÷ boy = {V} ÷ {U} = {=t*(p+q-t)} m².", "Kesit iki dikdörtgendir: {p} · {t} + (h − {t}) · {t} = {=t*(p+q-t)}.", "h = {x} m."],
          ["Cross-section area = volume ÷ length = {V} ÷ {U} = {=t*(p+q-t)} m².", "The section is two rectangles: {p} · {t} + (h − {t}) · {t} = {=t*(p+q-t)}.", "h = {x} m."],
          ["Querschnittsfläche = Volumen ÷ Länge = {V} ÷ {U} = {=t*(p+q-t)} m².", "Der Querschnitt besteht aus zwei Rechtecken: {p} · {t} + (h − {t}) · {t} = {=t*(p+q-t)}.", "h = {x} m."]), U("m", { decimals: 2 })),
      K({ a: { values: [20, 24, 25, 30, 32, 36, 40] }, b: { values: [15, 16, 18, 20, 24, 25] }, w: { min: 10, max: 18 }, s: { min: 6, max: 10 }, t: { min: 3, max: 8 },
          V: "s * s * s + t * t * t", tank: "w + 9", x: "w + V / (a * b)", d1: "w + s * s * s / (a * b)", d2: "V / (a * b)", d3: "w - V / (a * b)", d4: "w + 2 * V / (a * b)" },
        ["s > t", "s <= w", "100 * V / (a * b) == floor(100 * V / (a * b))", "V / (a * b) <= 8", "V / (a * b) >= 0.5"],
        T("Taban ayrıtları {a} cm ve {b} cm olan dikdörtgenler prizması biçimindeki akvaryumda {w} cm yüksekliğinde su vardır. Ayrıtları {s} cm ve {t} cm olan iki metal küp, tamamen suya batacak biçimde akvaryuma bırakılıyor (şekil) ve su taşmıyor. Suyun yeni yüksekliği kaç cm olur?",
          "An aquarium shaped like a rectangular prism with base edges {a} cm and {b} cm holds water {w} cm deep. Two metal cubes with edges {s} cm and {t} cm are lowered in until fully submerged (figure); no water spills. What is the new water height, in cm?",
          "In einem quaderförmigen Aquarium mit den Grundkanten {a} cm und {b} cm steht das Wasser {w} cm hoch. Zwei Metallwürfel mit den Kantenlängen {s} cm und {t} cm werden ganz eingetaucht (Abbildung); es läuft nichts über. Wie hoch steht das Wasser dann, in cm?"),
        T(["Küplerin toplam hacmi: {s}³ + {t}³ = {V} cm³.", "Su düzeyi {V} ÷ ({a} · {b}) = {=V/(a*b)} cm yükselir.", "Yeni yükseklik = {w} + {=V/(a*b)} = {x} cm."],
          ["Total volume of the cubes: {s}³ + {t}³ = {V} cm³.", "The water rises by {V} ÷ ({a} · {b}) = {=V/(a*b)} cm.", "New height = {w} + {=V/(a*b)} = {x} cm."],
          ["Gesamtvolumen der Würfel: {s}³ + {t}³ = {V} cm³.", "Das Wasser steigt um {V} ÷ ({a} · {b}) = {=V/(a*b)} cm.", "Neue Höhe = {w} + {=V/(a*b)} = {x} cm."]), U("cm", { decimals: 2 })),
    ],
  });

  add({
    id: "mat-10-kati-trig", topic: "mat-kati", level: 3,
    ...K({ j: { min: 1, max: 4 }, g: { min: 1, max: 5 }, k: { min: 1, max: 3 }, a: "pick(j, 3, 4, 6, 8) * g", b: "pick(j, 4, 3, 8, 6) * g", kos: "sqrt(a * a + b * b)",
        tn: "pick(k, 2, 3, 4)", td: "pick(k, 5, 5, 5)", x: "a * b * kos * tn / td", d1: "a * b * a * tn / td", d2: "a * b * b * tn / td", d3: "a * b * kos * td / tn", d4: "x / 2" }, ["kos <= 40", "kos >= 10"],
      T("Dikdörtgenler prizması biçimindeki bir kolinin taban ayrıtları {a} cm ve {b} cm'dir. Kolinin cisim köşegeni taban düzlemiyle α açısı yapıyor; tan α = {=tn/td:k} olarak veriliyor (şekil). Kolinin hacmi kaç cm³'tür?",
        "A box shaped like a rectangular prism has base edges of {a} cm and {b} cm. Its space diagonal makes an angle α with the base, and tan α = {=tn/td:k} (figure). What is the volume of the box, in cm³?",
        "Ein quaderförmiger Karton hat die Grundkanten {a} cm und {b} cm. Seine Raumdiagonale bildet mit der Grundfläche den Winkel α, und tan α = {=tn/td:k} (Abbildung). Wie groß ist das Volumen in cm³?"),
      T(["Taban köşegeni: √({a}² + {b}²) = {kos} cm.", "tan α = h ÷ {kos}, buradan h = {kos} · {=tn/td:k} = {=kos*tn/td} cm.", "Hacim = {a} · {b} · {=kos*tn/td} = {x} cm³."],
        ["Base diagonal: √({a}² + {b}²) = {kos} cm.", "tan α = h ÷ {kos}, so h = {kos} · {=tn/td:k} = {=kos*tn/td} cm.", "Volume = {a} · {b} · {=kos*tn/td} = {x} cm³."],
        ["Grundflächendiagonale: √({a}² + {b}²) = {kos} cm.", "tan α = h ÷ {kos}, also h = {kos} · {=tn/td:k} = {=kos*tn/td} cm.", "Volumen = {a} · {b} · {=kos*tn/td} = {x} cm³."]), U("cm³")),
    // Kurgular: koli cisim köşegeni, kare piramidin yan yüz eğimi, damperli kamyonun en yüksek noktası, iki kollu yangın merdiveni, küpte köşegen üçgeni
    scenarios: [
      {},
      K({ j: { min: 1, max: 5 }, g: { min: 1, max: 9 }, k: "g * pick(j, 3, 5, 8, 7, 20)", m: "g * pick(j, 4, 12, 15, 24, 21)", l: "g * pick(j, 5, 13, 17, 25, 29)",
          x: "k / m", d1: "k / l", d2: "m / l", d3: "2 * k / m", d4: "k / (m + k)" }, ["k <= 48", "l <= 90"],
        T("Kare dik piramit biçimindeki bir çadır çatının taban ayrıtı {=2*k} dm, yan ayrıtı {l} dm'dir. Bir yan yüzün taban düzlemiyle yaptığı açı α'dır (şekil). cos α kaçtır?",
          "A tent roof shaped like a right square pyramid has a base edge of {=2*k} dm and a lateral edge of {l} dm. A lateral face makes an angle α with the base (figure). What is cos α?",
          "Ein Zeltdach in Form einer geraden quadratischen Pyramide hat die Grundkante {=2*k} dm und die Seitenkante {l} dm. Eine Seitenfläche bildet mit der Grundfläche den Winkel α (Abbildung). Wie groß ist cos α?"),
        T(["Yan yüz yüksekliği: √({l}² − {k}²) = {m} dm.", "α açısı, tabanın merkezinden ayrıtın orta noktasına giden {k} dm'lik parça ile yan yüz yüksekliği arasındadır.", "cos α = {k} ÷ {m} = {=k/m:k}."],
          ["Slant height of a face: √({l}² − {k}²) = {m} dm.", "α is between the {k} dm segment from the base centre to the edge midpoint and the slant height.", "cos α = {k} ÷ {m} = {=k/m:k}."],
          ["Höhe einer Seitenfläche: √({l}² − {k}²) = {m} dm.", "α liegt zwischen der {k} dm langen Strecke vom Mittelpunkt zur Kantenmitte und der Seitenhöhe.", "cos α = {k} ÷ {m} = {=k/m:k}."]), U("", { kesir: true })),
      K({ j: { min: 1, max: 3 }, n: { min: 1, max: 3 }, h0: { min: 10, max: 14 }, mm: { min: 0, max: 3 }, pay: "pick(j, 3, 4, 5)", kom: "pick(j, 4, 3, 12)", hip: "pick(j, 5, 5, 13)",
          boy: "pick(j, 5 * (8 + mm), 5 * (8 + mm), 13 * (3 + floor(mm / 2)))", yan: "pick(j, 5 * n, 5 * n, 13)", x: "h0 + boy * pay / hip + yan * kom / hip",
          d1: "h0 + boy * pay / hip", d2: "h0 + boy * pay / hip + yan", d3: "h0 + boy + yan", d4: "h0 + boy * kom / hip + yan * pay / hip" }, [],
        T("Damperli bir kamyonun dikdörtgenler prizması biçimindeki kasasının boyu {boy} dm, yan duvar yüksekliği {yan} dm'dir. Kasa, yerden {h0} dm yüksekteki alt arka ayrıtı çevresinde, tabanı yatayla α açısı yapacak kadar kaldırılıyor (şekil). sin α = {=pay/hip:k} olduğuna göre kasanın en yüksek noktası yerden kaç dm yüksektedir?",
          "A tipper truck has a box shaped like a rectangular prism, {boy} dm long with side walls {yan} dm high. It is raised about its lower rear edge, {h0} dm above the ground, until its floor makes an angle α with the horizontal (figure). Given sin α = {=pay/hip:k}, how high above the ground is the highest point of the box, in dm?",
          "Die quaderförmige Ladefläche eines Kippers ist {boy} dm lang, die Seitenwände sind {yan} dm hoch. Sie wird um die hintere Unterkante, {h0} dm über dem Boden, angehoben, bis der Boden mit der Waagerechten den Winkel α bildet (Abbildung). Es gilt sin α = {=pay/hip:k}. Wie hoch ist der höchste Punkt der Ladefläche über dem Boden, in dm?"),
        T(["cos α = {=kom/hip:k} (dik üçgen).", "Kasa tabanı {boy} · {=pay/hip:k} = {=boy*pay/hip} dm yükselir; yan duvar {yan} · {=kom/hip:k} = {=yan*kom/hip:k} dm daha ekler.", "Yükseklik = {h0} + {=boy*pay/hip} + {=yan*kom/hip:k} = {=x:k} dm."],
          ["cos α = {=kom/hip:k} (right triangle).", "The floor rises {boy} · {=pay/hip:k} = {=boy*pay/hip} dm; the wall adds {yan} · {=kom/hip:k} = {=yan*kom/hip:k} dm.", "Height = {h0} + {=boy*pay/hip} + {=yan*kom/hip:k} = {=x:k} dm."],
          ["cos α = {=kom/hip:k} (rechtwinkliges Dreieck).", "Der Boden steigt um {boy} · {=pay/hip:k} = {=boy*pay/hip} dm; die Wand fügt {yan} · {=kom/hip:k} = {=yan*kom/hip:k} dm hinzu.", "Höhe = {h0} + {=boy*pay/hip} + {=yan*kom/hip:k} = {=x:k} dm."]), U("dm", { kesir: true })),
      K({ j: { min: 1, max: 2 }, mm: { min: 0, max: 5 }, sah: { min: 10, max: 18 }, pay: "pick(j, 3, 5)", hip: "pick(j, 5, 13)", H: "pick(j, 3 * (9 + mm), 5 * (6 + floor(mm / 2)))", boy: "H * hip / pay",
          x: "2 * boy + sah", d1: "boy + sah", d2: "2 * H + sah", d3: "2 * boy", d4: "2 * H * pay / hip + sah" }, [],
        T("Bir binanın yangın merdiveni, her biri {H} dm yükselen ve yatayla α açısı yapan iki düz koldan oluşur. Kollar, {sah} dm'lik yatay bir sahanlıkla birbirine bağlanır (şekil). sin α = {=pay/hip:k} olduğuna göre merdivenin alt ucundan üst ucuna korkuluk boyunca kaç dm yol vardır?",
          "A building's fire escape has two straight flights, each rising {H} dm at an angle α to the horizontal, joined by a horizontal landing of {sah} dm (figure). Given sin α = {=pay/hip:k}, how long is the handrail from the bottom to the top, in dm?",
          "Die Feuertreppe eines Gebäudes besteht aus zwei geraden Läufen, die je {H} dm ansteigen und mit der Waagerechten den Winkel α bilden, verbunden durch ein {sah} dm langes waagerechtes Podest (Abbildung). Es gilt sin α = {=pay/hip:k}. Wie lang ist das Geländer von unten bis oben in dm?"),
        T(["Bir kolun boyu: {H} ÷ sin α = {H} ÷ {=pay/hip:k} = {boy} dm.", "İki kol ve sahanlık: 2 · {boy} + {sah} = {x} dm."],
          ["Length of one flight: {H} ÷ sin α = {H} ÷ {=pay/hip:k} = {boy} dm.", "Two flights and the landing: 2 · {boy} + {sah} = {x} dm."],
          ["Länge eines Laufs: {H} ÷ sin α = {H} ÷ {=pay/hip:k} = {boy} dm.", "Zwei Läufe und Podest: 2 · {boy} + {sah} = {x} dm."]), U("dm", { decimals: 2 })),
      K({ n: { min: 2, max: 32 }, alan: "2 * n * n", x: "8 * n * n * n", d1: "n * n * n", d2: "24 * n * n", d3: "4 * n * n * n", d4: "4 * n * n * n / 3" }, ["n <= 30"],
        T("Bir küpün bir köşede birleşmeyen üç köşesi, üç yüz köşegeniyle birleştirilerek şekildeki eşkenar üçgen elde ediliyor. Üçgenin alanı {alan}√3 cm² olduğuna göre küpün hacmi kaç cm³'tür?",
          "Three face diagonals of a cube join three of its vertices into the equilateral triangle shown (figure). The area of the triangle is {alan}√3 cm². What is the volume of the cube, in cm³?",
          "Drei Flächendiagonalen eines Würfels verbinden drei seiner Ecken zum abgebildeten gleichseitigen Dreieck (Abbildung). Sein Flächeninhalt ist {alan}√3 cm². Wie groß ist das Volumen des Würfels in cm³?"),
        T(["Küpün ayrıtı a ise üçgenin kenarı yüz köşegenidir: a√2.", "Alan = (a√2)² · √3 ÷ 4 = a²√3 ÷ 2, yani a² = 2 · {alan} = {=4*n*n} ve a = {=2*n} cm.", "Hacim = {=2*n}³ = {x} cm³."],
          ["If the edge is a, each side of the triangle is a face diagonal a√2.", "Area = (a√2)² · √3 ÷ 4 = a²√3 ÷ 2, so a² = 2 · {alan} = {=4*n*n} and a = {=2*n} cm.", "Volume = {=2*n}³ = {x} cm³."],
          ["Bei der Kantenlänge a ist jede Dreiecksseite eine Flächendiagonale a√2.", "Fläche = (a√2)² · √3 ÷ 4 = a²√3 ÷ 2, also a² = 2 · {alan} = {=4*n*n} und a = {=2*n} cm.", "Volumen = {=2*n}³ = {x} cm³."]), U("cm³", { decimals: 2 })),
    ],
  });
})();
