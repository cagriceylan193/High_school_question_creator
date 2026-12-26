// MATEMATİK · 9. sınıf, zor: grafikten iki doğrusal kural ve kesişim, iki adımlı benzerlik, iki adımlı Pisagor
// (şekilli) (#301). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıpta 5 kurgu, her
// kurgunun kendi ölçekli şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla
// hesaplanır; tools/solvers-matematik-9-kesisim-benzer-pisagor.js adım adım tarama, doğruları kesiştirme ve
// koordinatla ölçme yoluyla bağımsız olarak hesaplar.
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
  const nf = (f, v) => { const a = String(Math.round(v * 100) / 100); return L(f, a.replace(".", ","), a, a.replace(".", ",")); };
  // doğrusal grafikler: her çizgi (0, y0) noktasından okuma anı (r, y1) noktasına kadar çizilir
  const grafik = (f, r, cizgi, o) => {
    const s = f.svg(320, 232), top = Math.max(...cizgi.map((c) => Math.max(c.y0, c.y1))) * 1.12;
    const X = (x) => 56 + (x / (1.55 * r)) * 244, Y = (y) => 190 - (y / top) * 150;
    s.add(f.arrow(56, 190, 312, 190, "thin"), f.arrow(56, 190, 56, 22, "thin"), f.text(312, 220, o.xad, { size: 11, a: "end" }), f.text(8, 12, o.yad, { size: 11, a: "start" }));
    s.add(f.line(X(r), 190, X(r), Math.min(...cizgi.map((c) => Y(c.y1))), "dash"), f.text(X(r), 204, nf(f, r), { size: 11, cls: "b" }), f.text(50, 202, "0", { size: 11, a: "end" }));
    const ilk = cizgi.filter((c) => c.y0 > 0).map((c) => ({ c, y: Y(c.y0) })).sort((a, b) => a.y - b.y);
    if (ilk.length === 2 && ilk[1].y - ilk[0].y < 14) { const m = (ilk[0].y + ilk[1].y) / 2; ilk[0].y = m - 7; ilk[1].y = m + 7; }
    ilk.forEach((p) => s.add(f.text(50, p.y, nf(f, p.c.y0), { size: 11, cls: "b", a: "end" })));
    const ust = cizgi[0].y1 > cizgi[1].y1 ? 0 : 1;
    cizgi.forEach((c, i) => {
      s.add(f.line(X(0), Y(c.y0), X(r), Y(c.y1), i ? "plot" : "ln thick"), f.circle(X(0), Y(c.y0), 3, "dot"), f.circle(X(r), Y(c.y1), 3, "dot"));
      const et = c.ad + ": " + nf(f, c.y1);
      s.add(i === ust ? f.text(X(r), Y(c.y1) - 12, et, { size: 11, cls: "b", halo: true }) : f.text(X(r) + 8, Math.min(Y(c.y1) + 7, 181), et, { size: 11, cls: "b", a: "start", halo: true }));
    });
    return s;
  };
  // matematik koordinatlarını ölçeği koruyarak kutuya sığdırır
  const sigdir = (pts, x0, y0, w, h) => {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), mx = Math.min(...xs), Mx = Math.max(...xs), my = Math.min(...ys), My = Math.max(...ys);
    const k = Math.min(w / (Mx - mx), h / (My - my)), ox = x0 + (w - k * (Mx - mx)) / 2, oy = y0 + (h - k * (My - my)) / 2;
    return (p) => [ox + (p[0] - mx) * k, oy + (My - p[1]) * k];
  };
  const cizgiPx = (f, A, B, cls) => f.line(A[0], A[1], B[0], B[1], cls || "ln thick");
  // P köşesinde dik açı işareti (U ve V yönünde)
  const dikAci = (f, P, U, V) => {
    const n = (Q) => { const d = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [(8 * (Q[0] - P[0])) / d, (8 * (Q[1] - P[1])) / d]; };
    const a = n(U), b = n(V);
    return f.polyline([[P[0] + a[0], P[1] + a[1]], [P[0] + a[0] + b[0], P[1] + a[1] + b[1]], [P[0] + b[0], P[1] + b[1]]], "thin");
  };
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });

  const SEKIL = {
    "mat-9-dogrusal-kesisim": [
      (v, f) => grafik(f, v.r, [{ ad: "A", y0: v.a, y1: v.a - v.p * v.r }, { ad: "B", y0: v.b, y1: v.b - v.q * v.r }], { xad: L(f, "süre (saat)", "time (h)", "Zeit (h)"), yad: L(f, "mum boyu (cm)", "candle height (cm)", "Kerzenhöhe (cm)") }),
      (v, f) => grafik(f, v.r, [{ ad: "A", y0: v.a, y1: v.a + v.p * v.r }, { ad: "B", y0: v.b, y1: v.b - v.q * v.r }], { xad: L(f, "süre (dk)", "time (min)", "Zeit (min)"), yad: L(f, "su miktarı (L)", "water (L)", "Wasser (L)") }),
      (v, f) => grafik(f, v.r, [{ ad: "A", y0: v.a, y1: v.a + v.p * v.r }, { ad: "B", y0: v.b, y1: v.b + v.q * v.r }], { xad: L(f, "yol (km)", "distance (km)", "Strecke (km)"), yad: L(f, "ücret (TL)", "fare (TL)", "Preis (TL)") }),
      (v, f) => grafik(f, v.r, [{ ad: "A", y0: 0, y1: (v.w + v.e) * v.r }, { ad: "B", y0: v.s0, y1: v.s0 + v.w * v.r }], { xad: L(f, "süre (s)", "time (s)", "Zeit (s)"), yad: L(f, "konum (m)", "position (m)", "Position (m)") }),
      (v, f) => grafik(f, v.n0, [{ ad: L(f, "maliyet", "cost", "Kosten"), y0: v.F, y1: v.F + v.c * v.n0 }, { ad: L(f, "gelir", "revenue", "Erlös"), y0: 0, y1: (v.c + v.m) * v.n0 }], { xad: L(f, "satılan adet", "items sold", "verkaufte Stück"), yad: "TL" }),
    ],
    "mat-9-benzerlik-iki-adim": [
      (v, f) => {
        const s = f.svg(320, 210), P = sigdir([[0, 0], [v.b, 0], [0, v.a]], 56, 20, 220, 150), q = (v.a * v.b) / (v.a + v.b);
        const A = P([0, v.a]), C = P([0, 0]), B = P([v.b, 0]), D = P([q, 0]), E = P([q, q]), G = P([0, q]);
        s.add(f.poly([C, D, E, G], "liq"), cizgiPx(f, A, C), cizgiPx(f, C, B), cizgiPx(f, A, B), cizgiPx(f, D, E, "ln"), cizgiPx(f, G, E, "ln"), dikAci(f, C, A, B));
        s.add(et(f, C[0] - 8, (A[1] + C[1]) / 2, v.a + " cm", { a: "end" }), et(f, (C[0] + B[0]) / 2, C[1] + 16, v.b + " cm"), et(f, (C[0] + D[0]) / 2, (C[1] + G[1]) / 2, "?"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 220), ax = 0.4 * v.c, P = sigdir([[0, 0], [v.c, 0], [ax, v.h]], 66, 16, 194, 160);
        const A = P([0, 0]), B = P([v.c, 0]), C = P([ax, v.h]), t = v.y / v.h, D = P([ax * t, v.y]), E = P([v.c - (v.c - ax) * t, v.y]), D0 = P([ax * t, 0]), E0 = P([v.c - (v.c - ax) * t, 0]), H = P([ax, 0]);
        s.add(f.poly([D0, E0, E, D], "liq"), f.polyline([D0, D, E, E0], "ln"), cizgiPx(f, A, B), cizgiPx(f, A, C), cizgiPx(f, B, C), cizgiPx(f, C, H, "dash"), dikAci(f, H, C, B));
        const xb = P([v.c, 0])[0] + 16;
        s.add(f.line(E[0] + 2, E[1], xb, E[1], "dash"), f.line(B[0] + 2, B[1], xb, B[1], "dash"), f.line(xb, E[1], xb, B[1], "thin"), et(f, xb + 6, (E[1] + B[1]) / 2, v.y + " cm", { a: "start" }));
        const xh = A[0] - 14;
        s.add(f.line(C[0] - 3, C[1], xh, C[1], "dash"), f.line(A[0] - 3, A[1], xh, A[1], "dash"), f.line(xh, C[1], xh, A[1], "thin"), et(f, xh - 6, (C[1] + A[1]) / 2, v.h + " cm", { a: "end" }));
        s.add(et(f, (A[0] + B[0]) / 2, A[1] + 30, L(f, "taban " + v.c + " cm", "base " + v.c + " cm", "Grundseite " + v.c + " cm")), f.line(A[0], A[1] + 18, B[0], B[1] + 18, "thin"), f.line(A[0], A[1] + 14, A[0], A[1] + 22, "thin"), f.line(B[0], B[1] + 14, B[0], B[1] + 22, "thin"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 210), P = sigdir([[0, 0], [v.d, 0], [0, v.a], [v.d, v.b]], 62, 20, 196, 140);
        const A = P([0, 0]), B = P([v.d, 0]), A1 = P([0, v.a]), B1 = P([v.d, v.b]), t = v.a / (v.a + v.b), O = P([v.d * t, v.a * (1 - t)]), O0 = P([v.d * t, 0]);
        s.add(f.line(A[0] - 30, A[1], B[0] + 30, B[1], "ln"), cizgiPx(f, A, A1), cizgiPx(f, B, B1), cizgiPx(f, A1, B, "ln"), cizgiPx(f, B1, A, "ln"), cizgiPx(f, O, O0, "dash"), f.circle(O[0], O[1], 3, "dot"));
        s.add(et(f, A[0] - 8, (A[1] + A1[1]) / 2, v.a + " m", { a: "end" }), et(f, B[0] + 8, (B[1] + B1[1]) / 2, v.b + " m", { a: "start" }), et(f, O0[0] + 8, (O[1] + O0[1]) / 2, "?", { size: 13 }), et(f, (A[0] + B[0]) / 2, A[1] + 20, v.d + " m"));
        return s;
      },
      (v, f) => {
        // AB ∥ CD, AD ile BC O'da kesişir. O çevresinde benzerlik oranı a:b.
        const a = v.a, b = v.b, t = a / (a + b), H = 0.7 * v.L, W = Math.sqrt(v.L * v.L - H * H);
        const A = [0, H], B = [a, H], D = [W, 0], C = [W - b, 0], O = [W * t, H * (1 - t)];
        const P = sigdir([A, B, C, D, O], 40, 52, 240, 128), a1 = P(A), b1 = P(B), c1 = P(C), d1 = P(D), o1 = P(O), s = f.svg(320, 210);
        s.add(cizgiPx(f, a1, b1), cizgiPx(f, c1, d1), cizgiPx(f, a1, d1, "ln"), cizgiPx(f, b1, c1, "ln"), f.circle(o1[0], o1[1], 3, "dot"));
        s.add(et(f, a1[0] - 8, a1[1], "A", { a: "end" }), et(f, b1[0] + 8, b1[1], "B", { a: "start" }), et(f, c1[0] - 8, c1[1], "C", { a: "end" }), et(f, d1[0] + 8, d1[1], "D", { a: "start" }), et(f, o1[0] + 11, o1[1], "O", { a: "start" }));
        s.add(et(f, (a1[0] + b1[0]) / 2, a1[1] - 12, v.a + " cm"), et(f, (c1[0] + d1[0]) / 2, c1[1] + 16, v.b + " cm"), et(f, 160, 14, "AD = " + v.L + " cm, AO = ?"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 222), H = v.h * (v.k + 1), dd = v.k * v.s1, w = v.k * v.g, s2 = v.s1 + v.g, son = dd + w + s2;
        const k = Math.min(262 / son, 120 / H), X = (x) => 34 + x * k, Y = (y) => 140 - y * k;
        s.add(f.line(16, 140, 308, 140, "ln"), f.line(X(0), 140, X(0), Y(H), "ln thick"), f.circle(X(0), Y(H), 5, "liq2"), f.circle(X(0), Y(H), 5, "ln"));
        [[dd, v.s1], [dd + w, s2]].forEach(([x, g]) => s.add(f.line(X(x), 140, X(x), Y(v.h), "ln thick"), f.circle(X(x), Y(v.h) - 3, 3, "dot"), f.line(X(0), Y(H), X(x + g), 140, "dash")));
        s.add(et(f, X(0) + 8, Y(H) - 2, L(f, "lamba: ?", "lamp: ?", "Lampe: ?"), { a: "start" }), et(f, X(dd) - 6, Y(v.h / 2), nf(f, v.h) + " m", { a: "end" }));
        const olcu = (x1, x2, y, t) => { s.add(f.line(X(x1), y, X(x2), y, "thin"), f.line(X(x1), y - 4, X(x1), y + 4, "thin"), f.line(X(x2), y - 4, X(x2), y + 4, "thin"), et(f, (X(x1) + X(x2)) / 2, y + 11, t)); };
        olcu(dd, dd + v.s1, 150, nf(f, v.s1) + " m");
        olcu(dd, dd + w, 174, L(f, "yürüyüş ", "walk ", "Weg ") + nf(f, w) + " m");
        olcu(dd + w, dd + w + s2, 198, nf(f, s2) + " m");
        return s;
      },
    ],
    "mat-9-pisagor-iki-adim": [
      (v, f) => {
        const s = f.svg(320, 214), P = sigdir([[0, 0], [v.d, 0], [0, v.h]], 76, 24, 190, 150);
        const O = P([0, 0]), B = P([0, v.h]), U = P([v.d, 0]);
        s.add(f.line(O[0] - 40, O[1], U[0] + 24, U[1], "ln"), f.line(O[0], O[1], B[0], B[1], "ln thick"), f.line(B[0], B[1], U[0], U[1], "ln thick"), dikAci(f, O, B, U), f.circle(B[0], B[1], 3, "dot"));
        // devrilen tepenin dalları
        const yon = Math.atan2(U[1] - B[1], U[0] - B[0]);
        [0.55, 0.72, 0.88].forEach((t) => [-0.7, 0.7].forEach((a) => { const x = B[0] + t * (U[0] - B[0]), y = B[1] + t * (U[1] - B[1]), bx = x + 11 * Math.cos(yon + a), by = Math.min(y + 11 * Math.sin(yon + a), O[1]); s.add(f.line(x, y, bx, by, "ln")); }));
        s.add(et(f, O[0] - 8, (O[1] + B[1]) / 2, nf(f, v.h) + " m", { a: "end" }), et(f, (O[0] + U[0]) / 2, O[1] + 18, nf(f, v.d) + " m"));
        return s;
      },
      (v, f) => {
        const dep = v.len - v.a, P = sigdir([[0, 0], [v.d, dep], [0, v.len]], 80, 26, 170, 150), s = f.svg(320, 206);
        const dip = P([0, 0]), su = P([0, dep]), uc = P([0, v.len]), yat = P([v.d, dep]);
        s.add(f.rect(20, su[1], 280, dip[1] - su[1], "liq"), f.line(20, su[1], 300, su[1], "liq-edge"), f.line(20, dip[1], 300, dip[1], "ln thick"));
        s.add(f.line(dip[0], dip[1], uc[0], uc[1], "ghost"), f.line(dip[0], dip[1], yat[0], yat[1], "ln thick"), f.circle(uc[0], uc[1], 3, "dot"), f.circle(yat[0], yat[1], 3, "dot"));
        s.add(et(f, uc[0] - 8, (uc[1] + su[1]) / 2, v.a + " dm", { a: "end" }), f.line(uc[0] - 4, uc[1], uc[0] + 4, uc[1], "thin"), et(f, (su[0] + yat[0]) / 2, su[1] - 11, v.d + " dm"), et(f, 24, su[1] - 9, L(f, "su", "water", "Wasser"), { a: "start", cls: "mut" }), et(f, (dip[0] + yat[0]) / 2 + 10, (dip[1] + yat[1]) / 2 + 8, L(f, "kamış: ?", "reed: ?", "Schilf: ?"), { a: "start" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 210), h2 = v.h1 + v.e, P = sigdir([[0, 0], [v.d, 0], [0, v.h1], [v.d, h2]], 62, 28, 196, 142);
        const A = P([0, 0]), B = P([v.d, 0]), A1 = P([0, v.h1]), B1 = P([v.d, h2]);
        s.add(f.line(A[0] - 30, A[1], B[0] + 30, B[1], "ln"), cizgiPx(f, A, A1), cizgiPx(f, B, B1), f.line(A1[0], A1[1], B1[0], B1[1], "ln"), f.circle(A1[0], A1[1], 3, "dot"), f.circle(B1[0], B1[1], 3, "dot"));
        const M = [(A1[0] + B1[0]) / 2, (A1[1] + B1[1]) / 2];
        s.add(et(f, A[0] - 8, (A[1] + A1[1]) / 2, nf(f, v.h1) + " m", { a: "end" }), et(f, B[0] + 8, (B[1] + B1[1]) / 2, nf(f, h2) + " m", { a: "start" }), et(f, M[0] - 4, M[1] - 12, L(f, "ip: ?", "rope: ?", "Seil: ?"), { a: "end" }), et(f, (A[0] + B[0]) / 2, A[1] + 18, nf(f, v.d) + " m"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 200), P = sigdir([[0, 0], [2 * v.m, 0], [v.m, v.h]], 40, 20, 240, 128);
        const A = P([0, 0]), B = P([2 * v.m, 0]), C = P([v.m, v.h]);
        s.add(f.poly([A, B, C], "liq"), cizgiPx(f, A, B), cizgiPx(f, A, C), cizgiPx(f, B, C), f.line(A[0], A[1] + 14, B[0], A[1] + 14, "thin"), f.line(A[0], A[1] + 10, A[0], A[1] + 18, "thin"), f.line(B[0], A[1] + 10, B[0], A[1] + 18, "thin"));
        s.add(et(f, (A[0] + C[0]) / 2 - 8, (A[1] + C[1]) / 2 - 6, nf(f, v.c) + " m", { a: "end" }), et(f, (B[0] + C[0]) / 2 + 8, (B[1] + C[1]) / 2 - 6, nf(f, v.c) + " m", { a: "start" }), et(f, (A[0] + B[0]) / 2, A[1] + 30, nf(f, 2 * v.m) + " m"));
        return s;
      },
      (v, f) => {
        const e = Math.hypot(v.a, v.b), A = [0, v.a], B = [0, 0], C = [v.b, 0], D = [v.b + (v.f * v.a) / e, (v.f * v.b) / e];
        const P = sigdir([A, B, C, D], 46, 26, 228, 156), a = P(A), b = P(B), c = P(C), d = P(D), s = f.svg(320, 216);
        s.add(f.poly([a, b, c, d], "liq"), cizgiPx(f, a, b), cizgiPx(f, b, c), cizgiPx(f, c, d), cizgiPx(f, d, a), cizgiPx(f, a, c, "dash"), dikAci(f, b, a, c), dikAci(f, c, a, d));
        // etiketler kenarın dış tarafına, kenarın ortasından uzağa konur
        const g = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4];
        const dis = (p, q, t) => { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, l = Math.hypot(q[0] - p[0], q[1] - p[1]); let nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l; if (nx * (mx - g[0]) + ny * (my - g[1]) < 0) { nx = -nx; ny = -ny; } return et(f, mx + 8 * nx, my + 11 * ny, t, { a: nx > 0.4 ? "start" : nx < -0.4 ? "end" : "middle" }); };
        s.add(dis(a, b, v.a + " cm"), dis(b, c, v.b + " cm"), dis(c, d, v.f + " cm"), dis(d, a, "?"));
        const ko = (p, t) => { const dx = p[0] - g[0], dy = p[1] - g[1], l = Math.hypot(dx, dy); return et(f, p[0] + (11 * dx) / l, p[1] + (11 * dy) / l, t); };
        s.add(ko(a, "A"), ko(b, "B"), ko(c, "C"), ko(d, "D"));
        return s;
      },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, level: 3, ...t }));
  const M2 = { unit: { tr: "cm²", en: "cm²", de: "cm²" } };

  // ---------- 1) Grafikten iki doğrusal kural ve kesişim ----------
  add({
    id: "mat-9-dogrusal-kesisim", topic: "mat-fonksiyon",
    ...K({ t: { min: 4, max: 8 }, r: { min: 1, max: 2 }, q: { min: 1, max: 2 }, e: { min: 1, max: 3 }, z: { min: 6, max: 10 }, p: "q + e", b: "q * t + z", a: "b + e * t", x: "t", d1: "t - r", d2: "t + r", d3: "a - b", d4: "a - p * t" }, ["e * t >= 6"],
      T("İki mum aynı anda yakılıyor. Grafik, A ve B mumlarının boylarının başlangıçta ve {r} saat sonra kaç cm olduğunu gösteriyor (şekil). Mumların boyları zamanla doğrusal olarak azalıyor. Yakıldıktan kaç saat sonra iki mumun boyu eşit olur?",
        "Two candles are lit at the same time. The graph shows the heights of candles A and B, in cm, at the start and after {r} h (figure). Both heights decrease linearly. How many hours after lighting are the two candles equally tall?",
        "Zwei Kerzen werden gleichzeitig angezündet. Das Diagramm zeigt die Höhen der Kerzen A und B in cm zu Beginn und nach {r} h (Abbildung). Beide Höhen nehmen linear ab. Wie viele Stunden nach dem Anzünden sind beide Kerzen gleich hoch?"),
      S(["Kurallar: A(t) = {a} − {p}t ve B(t) = {b} − {if:q == 1||{q}}t (eğim = boy değişimi ÷ {r} saat).", "Eşitle: {a} − {p}t = {b} − {if:q == 1||{q}}t, yani {=a-b} = {e}t.", "t = {x} saat."],
        ["Rules: A(t) = {a} − {p}t and B(t) = {b} − {if:q == 1||{q}}t (slope = change in height ÷ {r} h).", "Set equal: {a} − {p}t = {b} − {if:q == 1||{q}}t, so {=a-b} = {e}t.", "t = {x} h."],
        ["Terme: A(t) = {a} − {p}t und B(t) = {b} − {if:q == 1||{q}}t (Steigung = Höhenänderung ÷ {r} h).", "Gleichsetzen: {a} − {p}t = {b} − {if:q == 1||{q}}t, also {=a-b} = {e}t.", "t = {x} h."])),
    // Kurgular: iki mum, dolan ve boşalan depo, iki taksi tarifesi, iki koşucu, maliyet ve gelir
    scenarios: [
      {},
      K({ t: { min: 4, max: 10 }, r: { min: 1, max: 2 }, p: { min: 2, max: 6 }, q: { min: 2, max: 6 }, h: { min: 2, max: 6 }, a: "10 * h", b: "a + (p + q) * t", x: "a + p * t", d1: "t", d2: "a + p * r", d3: "a + q * t", d4: "(a + b) / 2" }, ["p != q", "(p + q) * t % 2 == 0"],
        T("A deposuna sabit hızla su doldurulurken B deposu sabit hızla boşaltılıyor. Grafik, depolardaki su miktarlarını başlangıçta ve {r} dakika sonra gösteriyor (şekil). Depolardaki su miktarları eşitlendiğinde her birinde kaç litre su olur?",
          "Tank A is being filled and tank B is being emptied, each at a constant rate. The graph shows the amounts of water at the start and after {r} min (figure). When the two amounts are equal, how many litres are in each tank?",
          "Tank A wird mit konstanter Rate gefüllt, Tank B mit konstanter Rate geleert. Das Diagramm zeigt die Wassermengen zu Beginn und nach {r} min (Abbildung). Wie viele Liter sind in jedem Tank, wenn beide Mengen gleich sind?"),
        S(["Kurallar: A(t) = {a} + {p}t ve B(t) = {b} − {q}t.", "Eşitle: {a} + {p}t = {b} − {q}t, buradan t = {t} dk.", "Su miktarı: {a} + {p} · {t} = {x} L."],
          ["Rules: A(t) = {a} + {p}t and B(t) = {b} − {q}t.", "Set equal: {a} + {p}t = {b} − {q}t, so t = {t} min.", "Amount: {a} + {p} · {t} = {x} L."],
          ["Terme: A(t) = {a} + {p}t und B(t) = {b} − {q}t.", "Gleichsetzen: {a} + {p}t = {b} − {q}t, also t = {t} min.", "Menge: {a} + {p} · {t} = {x} L."]), { unit: "L" }),
      K({ t: { min: 4, max: 10 }, r: { min: 2, max: 3 }, q: { min: 20, max: 30, step: 5 }, e: { min: 3, max: 8 }, a: { min: 30, max: 60, step: 5 }, p: "q + e", b: "a + e * t", x: "t", d1: "t - r", d2: "a + p * t", d3: "b - a", d4: "t + r" }, [],
        T("A ve B taksi durakları farklı açılış ücreti ve kilometre ücreti uyguluyor. Grafik, iki tarifede 0 km ve {r} km için ödenecek tutarı TL olarak gösteriyor (şekil). Ücret yolla doğrusal arttığına göre kaç kilometrelik yolculukta iki tarife aynı tutarı verir?",
          "Taxi ranks A and B charge different starting fees and prices per kilometre. The graph shows the fare in TL under both tariffs for 0 km and {r} km (figure). The fare grows linearly with distance. For a ride of how many kilometres do both tariffs give the same fare?",
          "Die Taxistände A und B verlangen verschiedene Grundgebühren und Kilometerpreise. Das Diagramm zeigt den Preis in TL nach beiden Tarifen für 0 km und {r} km (Abbildung). Der Preis steigt linear mit der Strecke. Bei wie vielen Kilometern sind beide Tarife gleich teuer?"),
        S(["Kurallar: A(k) = {a} + {p}k ve B(k) = {b} + {q}k (kilometre ücreti = artış ÷ {r}).", "Eşitle: {a} + {p}k = {b} + {q}k, yani {e}k = {=b-a}.", "k = {x} km."],
          ["Rules: A(k) = {a} + {p}k and B(k) = {b} + {q}k (price per km = increase ÷ {r}).", "Set equal: {a} + {p}k = {b} + {q}k, so {e}k = {=b-a}.", "k = {x} km."],
          ["Terme: A(k) = {a} + {p}k und B(k) = {b} + {q}k (Kilometerpreis = Zunahme ÷ {r}).", "Gleichsetzen: {a} + {p}k = {b} + {q}k, also {e}k = {=b-a}.", "k = {x} km."]), { unit: "km" }),
      K({ w: { min: 2, max: 4 }, e: { min: 1, max: 3 }, j: { min: 3, max: 6 }, n: { min: 5, max: 30, step: 5 }, r: { min: 5, max: 10, step: 5 }, c: "5 * j", s0: "e * c", t: "c + n", x: "e * n", d1: "e * t", d2: "e * t + s0", d3: "(w + e) * t", d4: "s0 + w * t" }, [],
        T("A ve B koşucuları aynı düz pistte, aynı yönde sabit süratlerle koşuyor. Grafik, koşucuların başlangıç çizgisine uzaklığını t = 0 anında ve {r} s sonra gösteriyor (şekil). t = {t} s anında aralarındaki uzaklık kaç metredir?",
          "Runners A and B run in the same direction on a straight track at constant speeds. The graph shows their distances from the starting line at t = 0 and after {r} s (figure). How many metres apart are they at t = {t} s?",
          "Die Läufer A und B laufen mit konstanten Geschwindigkeiten in dieselbe Richtung auf einer geraden Bahn. Das Diagramm zeigt ihre Abstände von der Startlinie bei t = 0 und nach {r} s (Abbildung). Wie viele Meter sind sie bei t = {t} s voneinander entfernt?"),
        S(["Kurallar: A(t) = {=w+e}t ve B(t) = {s0} + {w}t.", "t = {t} için A = {=(w+e)*t} m, B = {=s0+w*t} m.", "Uzaklık = {=(w+e)*t} − {=s0+w*t} = {x} m."],
          ["Rules: A(t) = {=w+e}t and B(t) = {s0} + {w}t.", "At t = {t}: A = {=(w+e)*t} m, B = {=s0+w*t} m.", "Distance = {=(w+e)*t} − {=s0+w*t} = {x} m."],
          ["Terme: A(t) = {=w+e}t und B(t) = {s0} + {w}t.", "Bei t = {t}: A = {=(w+e)*t} m, B = {=s0+w*t} m.", "Abstand = {=(w+e)*t} − {=s0+w*t} = {x} m."]), { unit: "m" }),
      K({ c: { min: 10, max: 30, step: 5 }, m: { min: 5, max: 25, step: 5 }, b: { min: 20, max: 60, step: 10 }, u: { min: 20, max: 100, step: 20 }, F: "m * b", n0: "10", n: "b + u", x: "m * u", d1: "(c + m) * n", d2: "m * n", d3: "(c + m) * n - F", d4: "c * n + F" }, [],
        T("Bir atölyenin ürettiği bez çantalar için toplam maliyet ve satış geliri, adede bağlı doğrusal kurallardır. Grafik bu değerleri 0 ve {n0} adet için TL olarak gösteriyor (şekil). {n} çanta üretilip satılırsa kâr kaç TL olur?",
          "A workshop makes cloth bags; total cost and sales revenue are linear in the number of bags. The graph shows both in TL for 0 and {n0} bags (figure). What is the profit, in TL, if {n} bags are made and sold?",
          "Eine Werkstatt stellt Stoffbeutel her; Gesamtkosten und Erlös hängen linear von der Stückzahl ab. Das Diagramm zeigt beide in TL für 0 und {n0} Beutel (Abbildung). Wie hoch ist der Gewinn in TL, wenn {n} Beutel hergestellt und verkauft werden?"),
        S(["Kurallar: maliyet = {F} + {c}n, gelir = {=c+m}n.", "n = {n} için gelir {=(c+m)*n} TL, maliyet {=F+c*n} TL.", "Kâr = {=(c+m)*n} − {=F+c*n} = {x} TL."],
          ["Rules: cost = {F} + {c}n, revenue = {=c+m}n.", "For n = {n}: revenue {=(c+m)*n} TL, cost {=F+c*n} TL.", "Profit = {=(c+m)*n} − {=F+c*n} = {x} TL."],
          ["Terme: Kosten = {F} + {c}n, Erlös = {=c+m}n.", "Für n = {n}: Erlös {=(c+m)*n} TL, Kosten {=F+c*n} TL.", "Gewinn = {=(c+m)*n} − {=F+c*n} = {x} TL."]), { unit: "TL" }),
    ],
  });

  // ---------- 2) İki adımlı benzerlik ----------
  add({
    id: "mat-9-benzerlik-iki-adim", topic: "mat-geometri",
    ...K({ i: { min: 1, max: 10 }, k: { min: 1, max: 4 }, a: "k * pick(i, 3, 4, 6, 10, 12, 5, 12, 20, 15, 21)", b: "k * pick(i, 6, 12, 12, 15, 24, 20, 36, 30, 30, 28)", q: "a * b / (a + b)", x: "q * q", d1: "q", d2: "4 * q", d3: "a * b / 2", d4: "a * b / 2 - q * q" }, ["b <= 84"],
      T("Dik kenarları {a} cm ve {b} cm olan dik üçgenin içine, bir köşesi dik açı köşesi, karşı köşesi hipotenüs üzerinde olacak biçimde bir kare çiziliyor (şekil). Karenin alanı kaç cm²'dir?",
        "A square is drawn inside a right triangle with legs {a} cm and {b} cm so that one corner is the right-angle vertex and the opposite corner lies on the hypotenuse (figure). What is the area of the square, in cm²?",
        "In ein rechtwinkliges Dreieck mit den Katheten {a} cm und {b} cm wird ein Quadrat so gezeichnet, dass eine Ecke im rechten Winkel und die gegenüberliegende Ecke auf der Hypotenuse liegt (Abbildung). Wie groß ist die Quadratfläche in cm²?"),
      S(["Karenin kenarı s olsun; üstte kalan küçük üçgen büyüğe benzer: s ÷ {b} = ({a} − s) ÷ {a}.", "Buradan s = {a} · {b} ÷ ({a} + {b}) = {q} cm.", "Alan = {q}² = {x} cm²."],
        ["Let the side be s; the small triangle above is similar to the large one: s ÷ {b} = ({a} − s) ÷ {a}.", "So s = {a} · {b} ÷ ({a} + {b}) = {q} cm.", "Area = {q}² = {x} cm²."],
        ["Die Seite sei s; das kleine Dreieck oben ist zum großen ähnlich: s ÷ {b} = ({a} − s) ÷ {a}.", "Also s = {a} · {b} ÷ ({a} + {b}) = {q} cm.", "Fläche = {q}² = {x} cm²."]), M2),
    // Kurgular: dik üçgende kare, tabana oturan dikdörtgen, iki direğin çapraz ipleri, kum saati benzerliği, lamba altında iki gölge
    scenarios: [
      {},
      K({ u: { min: 2, max: 4 }, v: { min: 2, max: 6 }, n: { min: 3, max: 6 }, j: { min: 1, max: 4 }, h: "u * n", c: "v * n", y: "u * j", w: "v * (n - j)", x: "w * y", d1: "w", d2: "c * y", d3: "v * j * y", d4: "c * h / 2" }, ["j < n", "n != 2 * j", "c <= 2 * h", "h <= 2 * c"],
        T("Tabanı {c} cm, bu tabana ait yüksekliği {h} cm olan bir üçgenin içine, bir kenarı taban üzerinde ve diğer iki köşesi öteki kenarlarda olan, yüksekliği {y} cm olan bir dikdörtgen çiziliyor (şekil). Dikdörtgenin alanı kaç cm²'dir?",
          "A triangle has base {c} cm and height {h} cm to that base. A rectangle of height {y} cm is drawn inside it with one side on the base and the other two corners on the other sides (figure). What is the area of the rectangle, in cm²?",
          "Ein Dreieck hat die Grundseite {c} cm und die zugehörige Höhe {h} cm. Ein {y} cm hohes Rechteck wird so eingezeichnet, dass eine Seite auf der Grundseite und die beiden anderen Ecken auf den übrigen Seiten liegen (Abbildung). Wie groß ist die Rechteckfläche in cm²?"),
        S(["Dikdörtgenin üstündeki küçük üçgenin yüksekliği {h} − {y} = {=h-y} cm; büyük üçgene benzerdir.", "Genişlik: w ÷ {c} = {=h-y} ÷ {h}, w = {w} cm.", "Alan = {w} · {y} = {x} cm²."],
          ["The small triangle above the rectangle has height {h} − {y} = {=h-y} cm and is similar to the large one.", "Width: w ÷ {c} = {=h-y} ÷ {h}, w = {w} cm.", "Area = {w} · {y} = {x} cm²."],
          ["Das kleine Dreieck über dem Rechteck hat die Höhe {h} − {y} = {=h-y} cm und ist zum großen ähnlich.", "Breite: w ÷ {c} = {=h-y} ÷ {h}, w = {w} cm.", "Fläche = {w} · {y} = {x} cm²."]), M2),
      K({ i: { min: 1, max: 12 }, a: "pick(i, 3, 4, 6, 5, 10, 6, 4, 6, 8, 9, 8, 12)", b: "pick(i, 6, 12, 12, 20, 15, 30, 6, 9, 12, 18, 24, 24)", d: { min: 6, max: 14, step: 2 }, x: "a * b / (a + b)", d1: "(a + b) / 2", d2: "b - a", d3: "a / 2", d4: "a - a * b / (a + b)" }, ["b <= 2.5 * d"],
        T("Aralarında {d} m olan, boyları {a} m ve {b} m olan iki dik direk vardır. Her direğin tepesinden öteki direğin dibine gergin birer ip çekiliyor (şekil). İplerin kesiştiği nokta yerden kaç metre yüksektedir?",
          "Two vertical poles {a} m and {b} m tall stand {d} m apart. A taut rope runs from the top of each pole to the foot of the other (figure). How high above the ground, in metres, do the ropes cross?",
          "Zwei senkrechte Masten von {a} m und {b} m Höhe stehen {d} m auseinander. Von der Spitze jedes Mastes ist ein straffes Seil zum Fuß des anderen gespannt (Abbildung). In welcher Höhe über dem Boden, in Metern, kreuzen sich die Seile?"),
        S(["Kesişim yüksekliği z, direklere uzaklıkları m ve n olsun: z ÷ {b} = m ÷ {d} ve z ÷ {a} = n ÷ {d}.", "Toplayınca z ÷ {a} + z ÷ {b} = 1.", "z = {a} · {b} ÷ ({a} + {b}) = {x} m."],
          ["Let z be the crossing height and m, n its distances from the poles: z ÷ {b} = m ÷ {d} and z ÷ {a} = n ÷ {d}.", "Adding gives z ÷ {a} + z ÷ {b} = 1.", "z = {a} · {b} ÷ ({a} + {b}) = {x} m."],
          ["z sei die Kreuzungshöhe, m und n die Abstände zu den Masten: z ÷ {b} = m ÷ {d} und z ÷ {a} = n ÷ {d}.", "Addiert: z ÷ {a} + z ÷ {b} = 1.", "z = {a} · {b} ÷ ({a} + {b}) = {x} m."]), { unit: "m" }),
      K({ p: { min: 2, max: 6 }, q: { min: 2, max: 6 }, k: { min: 2, max: 5 }, m: { min: 2, max: 4 }, a: "p * m", b: "q * m", L: "(p + q) * k", x: "p * k", d1: "q * k", d2: "L / 2", d3: "abs(q - p) * k", d4: "L - a" }, ["p != q", "L > 0.65 * (a + b)", "L < 3 * (a + b)"],
        T("[AB] // [CD] olmak üzere [AD] ve [BC] doğru parçaları O noktasında kesişiyor (şekil). AB = {a} cm, CD = {b} cm ve AD = {L} cm olduğuna göre AO kaç cm'dir?",
          "[AB] is parallel to [CD], and the segments [AD] and [BC] cross at O (figure). Given AB = {a} cm, CD = {b} cm and AD = {L} cm, what is AO in cm?",
          "[AB] ist parallel zu [CD], und die Strecken [AD] und [BC] schneiden sich in O (Abbildung). Gegeben sind AB = {a} cm, CD = {b} cm und AD = {L} cm. Wie lang ist AO in cm?"),
        S(["AOB ile DOC üçgenleri benzerdir: AO ÷ OD = AB ÷ CD = {a} ÷ {b}.", "AO = {=p}n, OD = {=q}n alınırsa {=p+q}n = {L}, n = {k}.", "AO = {p} · {k} = {x} cm."],
          ["Triangles AOB and DOC are similar: AO ÷ OD = AB ÷ CD = {a} ÷ {b}.", "With AO = {=p}n and OD = {=q}n: {=p+q}n = {L}, n = {k}.", "AO = {p} · {k} = {x} cm."],
          ["Die Dreiecke AOB und DOC sind ähnlich: AO ÷ OD = AB ÷ CD = {a} ÷ {b}.", "Mit AO = {=p}n und OD = {=q}n: {=p+q}n = {L}, n = {k}.", "AO = {p} · {k} = {x} cm."]), { unit: "cm" }),
      K({ h: { values: [1.5, 1.6, 1.8] }, s1: { min: 1, max: 3 }, g: { values: [1, 1.5, 2] }, k: { min: 2, max: 4 }, w: "k * g", s2: "s1 + g", x: "h * (k + 1)", d1: "h * k", d2: "h + w", d3: "w + s2", d4: "h * (k + 2)" }, [],
        T("Boyu {h} m olan Deniz, bir sokak lambasının yakınında dururken gölgesi {s1} m'dir. Lambadan uzaklaşacak yönde {w} m yürüdüğünde gölgesi {s2} m oluyor (şekil). Lambanın yerden yüksekliği kaç metredir?",
          "Deniz is {h} m tall. Standing near a street lamp, Deniz casts a shadow of {s1} m. After walking {w} m directly away from the lamp, the shadow is {s2} m long (figure). How high is the lamp above the ground, in metres?",
          "Deniz ist {h} m groß. In der Nähe einer Straßenlaterne ist der Schatten {s1} m lang. Nach {w} m Weg direkt von der Laterne weg ist er {s2} m lang (Abbildung). Wie hoch hängt die Lampe, in Metern?"),
        S(["Benzerlikten lambaya uzaklık d için gölge = d · {h} ÷ (H − {h}).", "Gölge farkı: {s2} − {s1} = {g} = {w} · {h} ÷ (H − {h}).", "H − {h} = {=h*k}, H = {x} m."],
          ["By similarity, at distance d from the lamp the shadow is d · {h} ÷ (H − {h}).", "Difference of shadows: {s2} − {s1} = {g} = {w} · {h} ÷ (H − {h}).", "H − {h} = {=h*k}, H = {x} m."],
          ["Aus der Ähnlichkeit folgt im Abstand d die Schattenlänge d · {h} ÷ (H − {h}).", "Schattendifferenz: {s2} − {s1} = {g} = {w} · {h} ÷ (H − {h}).", "H − {h} = {=h*k}, H = {x} m."]), { unit: "m" }),
    ],
  });

  // ---------- 3) İki adımlı Pisagor ----------
  add({
    id: "mat-9-pisagor-iki-adim", topic: "mat-geometri",
    ...K({ i: { min: 1, max: 22 }, h: "pick(i, 3, 4, 6, 8, 5, 12, 9, 12, 8, 7, 12, 15, 1.5, 2.5, 4.5, 2, 6, 6, 10, 4.5, 3.5, 7.5)", d: "pick(i, 4, 3, 8, 6, 12, 5, 12, 9, 15, 24, 16, 8, 2, 6, 6, 1.5, 2.5, 4.5, 7.5, 2.4, 12, 10)", c: "pick(i, 5, 5, 10, 10, 13, 13, 15, 15, 17, 25, 20, 17, 2.5, 6.5, 7.5, 2.5, 6.5, 7.5, 12.5, 5.1, 12.5, 12.5)", x: "h + c", d1: "c", d2: "h + d", d3: "c - h", d4: "d + c" }, ["x <= 35"],
      T("Rüzgârda bir ağaç yerden {h} m yükseklikten kırılıyor ve tepesi ağacın dibinden {d} m uzakta yere değiyor (şekil). Ağaç kırılmadan önce kaç metre boyundaydı?",
        "In a storm a tree snaps {h} m above the ground, and its top touches the ground {d} m from the foot of the tree (figure). How tall was the tree before it broke, in metres?",
        "Im Sturm knickt ein Baum in {h} m Höhe ab, und seine Spitze berührt den Boden {d} m vom Stamm entfernt (Abbildung). Wie hoch war der Baum vorher, in Metern?"),
      S(["Kırılan parça, dik kenarları {h} m ve {d} m olan üçgenin hipotenüsüdür.", "Parça = √({h}² + {d}²) = {c} m.", "Ağacın boyu = {h} + {c} = {x} m."],
        ["The broken part is the hypotenuse of a right triangle with legs {h} m and {d} m.", "Part = √({h}² + {d}²) = {c} m.", "Height of the tree = {h} + {c} = {x} m."],
        ["Das abgeknickte Stück ist die Hypotenuse eines Dreiecks mit den Katheten {h} m und {d} m.", "Stück = √({h}² + {d}²) = {c} m.", "Baumhöhe = {h} + {c} = {x} m."]), { unit: "m" }),
    // Kurgular: kırılan ağaç, sudaki kamış, iki direk arasındaki ip, ikizkenar çatı alanı, ortak kenarlı iki dik üçgen
    scenarios: [
      {},
      K({ i: { min: 1, max: 7 }, k: { min: 1, max: 4 }, a: "k * pick(i, 1, 2, 2, 1, 3, 4, 2)", d: "k * pick(i, 3, 4, 6, 5, 9, 8, 8)", len: "(d * d + a * a) / (2 * a)", x: "len", d1: "len - a", d2: "len + a", d3: "d * d / (2 * a)", d4: "d * d / a" }, [],
        T("Durgun bir gölette dibe dik duran bir kamışın ucu su yüzeyinden {a} dm yukarıdadır. Kamış, dibindeki noktadan yana doğru eğildiğinde ucu, ilk durumundan yatayda {d} dm uzakta su yüzeyine değiyor (şekil). Kamışın boyu kaç dm'dir?",
          "In a still pond a reed stands upright on the bottom with its tip {a} dm above the water. When it is tilted sideways about its foot, the tip touches the water surface {d} dm horizontally from where it was (figure). How long is the reed, in dm?",
          "In einem stillen Teich steht ein Schilfrohr senkrecht auf dem Grund; seine Spitze ragt {a} dm aus dem Wasser. Kippt man es um seinen Fußpunkt zur Seite, berührt die Spitze die Wasseroberfläche waagerecht {d} dm von der alten Lage entfernt (Abbildung). Wie lang ist das Schilfrohr in dm?"),
        S(["Boy L ise su derinliği L − {a} olur; eğik kamış hipotenüstür: L² = (L − {a})² + {d}².", "Açınca {=2*a}L = {=d*d+a*a}.", "L = {x} dm."],
          ["If the length is L, the depth is L − {a}; the tilted reed is the hypotenuse: L² = (L − {a})² + {d}².", "Expanding gives {=2*a}L = {=d*d+a*a}.", "L = {x} dm."],
          ["Bei der Länge L ist die Wassertiefe L − {a}; das schräge Rohr ist die Hypotenuse: L² = (L − {a})² + {d}².", "Ausmultipliziert: {=2*a}L = {=d*d+a*a}.", "L = {x} dm."]), { unit: "dm" }),
      K({ i: { min: 1, max: 9 }, h1: { min: 3, max: 6 }, e: "pick(i, 3, 5, 6, 8, 4, 2.5, 7, 9, 4.5)", d: "pick(i, 4, 12, 8, 15, 7.5, 6, 24, 12, 6)", c: "pick(i, 5, 13, 10, 17, 8.5, 6.5, 25, 15, 7.5)", h2: "h1 + e", x: "c", d1: "d + e", d2: "d + h2", d3: "c + e", d4: "d" }, [],
        T("Boyları {h1} m ve {h2} m olan iki dik direk arasında {d} m vardır. Direklerin tepeleri arasına gergin bir ip çekiliyor (şekil). İpin uzunluğu kaç metredir?",
          "Two vertical poles {h1} m and {h2} m tall stand {d} m apart. A taut rope joins their tops (figure). How long is the rope, in metres?",
          "Zwei senkrechte Masten von {h1} m und {h2} m Höhe stehen {d} m auseinander. Ein straffes Seil verbindet ihre Spitzen (Abbildung). Wie lang ist das Seil in Metern?"),
        S(["Kısa direğin tepesinden yatay çizince dik kenarlar: {d} m ve yükseklik farkı {h2} − {h1} = {e} m.", "İp = √({d}² + {e}²).", "İp = {x} m."],
          ["A horizontal from the shorter top gives legs {d} m and the height difference {h2} − {h1} = {e} m.", "Rope = √({d}² + {e}²).", "Rope = {x} m."],
          ["Die Waagerechte von der kürzeren Spitze ergibt die Katheten {d} m und den Höhenunterschied {h2} − {h1} = {e} m.", "Seil = √({d}² + {e}²).", "Seil = {x} m."]), { unit: "m" }),
      K({ i: { min: 1, max: 8 }, z: { values: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4] }, h: "z * pick(i, 3, 4, 5, 12, 8, 15, 7, 20)", m: "z * pick(i, 4, 3, 12, 5, 15, 8, 24, 21)", c: "z * pick(i, 5, 5, 13, 13, 17, 17, 25, 29)", x: "m * h", d1: "2 * m * h", d2: "m * c", d3: "m * h / 2", d4: "2 * c + 2 * m" }, ["h <= 12", "m <= 18", "m >= 2", "h <= 2 * m", "m <= 4 * h"],
        T("Bir evin çatısının ön yüzü, eğik kenarları {c} m ve tabanı {=2*m} m olan ikizkenar üçgen biçimindedir (şekil). Bu yüzün alanı kaç m²'dir?",
          "The gable of a house is an isosceles triangle with sloping sides {c} m and base {=2*m} m (figure). What is its area, in m²?",
          "Der Giebel eines Hauses ist ein gleichschenkliges Dreieck mit den Schenkeln {c} m und der Grundseite {=2*m} m (Abbildung). Wie groß ist seine Fläche in m²?"),
        S(["Tabana inen yükseklik tabanı ikiye böler: yarım taban {m} m.", "Yükseklik = √({c}² − {m}²) = {h} m.", "Alan = {=2*m} · {h} ÷ 2 = {x} m²."],
          ["The height to the base halves it: half base {m} m.", "Height = √({c}² − {m}²) = {h} m.", "Area = {=2*m} · {h} ÷ 2 = {x} m²."],
          ["Die Höhe halbiert die Grundseite: halbe Grundseite {m} m.", "Höhe = √({c}² − {m}²) = {h} m.", "Fläche = {=2*m} · {h} ÷ 2 = {x} m²."]), { unit: "m²" }),
      K({ i: { min: 1, max: 11 }, k: { min: 1, max: 3 }, a: "k * pick(i, 3, 4, 6, 9, 12, 12, 16, 24, 8, 7, 15)", b: "k * pick(i, 4, 3, 8, 12, 9, 16, 12, 7, 6, 24, 20)", f: "k * pick(i, 12, 12, 24, 8, 8, 15, 21, 60, 24, 60, 60)", e: "sqrt(a * a + b * b)", g: "sqrt(e * e + f * f)", x: "a + b + f + g", d1: "x + e", d2: "e + f + g", d3: "a + b + f + e", d4: "a + b + e" }, ["f <= 4 * e", "e <= 4 * f", "f <= 90", "a * 5 >= g", "b * 5 >= g", "f * 5 >= g"],
        T("ABCD dörtgeninde B açısı ile ACD açısı diktir. AB = {a} cm, BC = {b} cm ve CD = {f} cm'dir (şekil). Dörtgenin çevresi kaç cm'dir?",
          "In quadrilateral ABCD the angle at B and the angle ACD are right angles. AB = {a} cm, BC = {b} cm and CD = {f} cm (figure). What is the perimeter of the quadrilateral, in cm?",
          "Im Viereck ABCD sind der Winkel bei B und der Winkel ACD rechte Winkel. AB = {a} cm, BC = {b} cm und CD = {f} cm (Abbildung). Wie groß ist der Umfang des Vierecks in cm?"),
        S(["ABC üçgeninde AC = √({a}² + {b}²) = {e} cm.", "ACD üçgeninde AD = √({e}² + {f}²) = {g} cm.", "Çevre = {a} + {b} + {f} + {g} = {x} cm."],
          ["In triangle ABC, AC = √({a}² + {b}²) = {e} cm.", "In triangle ACD, AD = √({e}² + {f}²) = {g} cm.", "Perimeter = {a} + {b} + {f} + {g} = {x} cm."],
          ["Im Dreieck ABC ist AC = √({a}² + {b}²) = {e} cm.", "Im Dreieck ACD ist AD = √({e}² + {f}²) = {g} cm.", "Umfang = {a} + {b} + {f} + {g} = {x} cm."]), { unit: "cm" }),
    ],
  });
})();
