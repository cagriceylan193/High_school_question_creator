// MATEMATİK · 9. sınıf, zor: doğrularla sınırlı bölgeler, grafik dönüşümleri, mutlak değerle konum ve alan (#303).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// tools/solvers-matematik-9-dogru-alan-mutlak.js alanları ince dilimlerle toplayarak, konumları yolu tarayarak
// bağımsız hesaplar.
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
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const olcuH = (s, f, x1, x2, y, t) => s.add(f.line(x1, y, x2, y, "thin"), f.line(x1, y - 4, x1, y + 4, "thin"), f.line(x2, y - 4, x2, y + 4, "thin"), et(f, (x1 + x2) / 2, y + 12, t));
  const eksi = (v) => (v < 0 ? "−" : "") + Math.abs(v);
  // "y = 2x − 3" biçiminde doğru denklemi
  const dnk = (m, n, ad) => (ad || "y") + " = " + (m === 1 ? "x" : m === -1 ? "−x" : eksi(m) + "x") + (n ? (n < 0 ? " − " : " + ") + Math.abs(n) : "");
  // koordinat düzlemi: [x0, x1] × [y0, y1] penceresi 34..296 × üst..alt piksellerine doğrusal taşınır
  const duz = (f, x0, x1, y0, y1, o = {}) => {
    const s = f.svg(320, o.h || 232), ust = o.ust || 36, alt = (o.h || 232) - 14;
    let kx = 262 / (x1 - x0), ky = (alt - ust) / (y1 - y0), sol = 34;
    if (o.es) { const k = Math.min(kx, ky); sol += (262 - k * (x1 - x0)) / 2; kx = ky = k; }
    const X = (v) => sol + (v - x0) * kx, Y = (v) => alt - (v - y0) * ky;
    s.add(f.arrow(X(x0), Y(0), X(x1) + 14, Y(0), "thin"), f.arrow(X(0), Y(y0), X(0), Y(y1) - 4, "thin"));
    s.add(f.text(X(x1) + 14, Y(0) + 11, "x", { size: 11 }), f.text(X(0) - 9, Y(y1), "y", { size: 11 }), f.text(X(0) - 8, Y(0) + 11, "O", { size: 11 }));
    // y = m·x + n doğrusunun pencere içindeki parçası
    const uc = (m, n, a = x0, b = x1) => {
      let l = a, r = b;
      if (m > 0) { l = Math.max(l, (y0 - n) / m); r = Math.min(r, (y1 - n) / m); }
      if (m < 0) { l = Math.max(l, (y1 - n) / m); r = Math.min(r, (y0 - n) / m); }
      return [[X(l), Y(m * l + n)], [X(r), Y(m * r + n)]];
    };
    const dogru = (m, n, cls, a, b) => { const [p, q] = uc(m, n, a, b); s.add(f.line(p[0], p[1], q[0], q[1], cls)); return [p, q]; };
    const bolge = (p, cls) => s.add(f.poly(p.map(([a, b]) => [X(a), Y(b)]), cls || "liq3"));
    return { s, X, Y, dogru, bolge };
  };
  // üst şeritte açıklama: [[metin, çizgi sınıfı | null], …]
  const acik = (g, f, ogeler) => {
    const w = 320 / ogeler.length;
    ogeler.forEach(([t, cls], i) => {
      const cx = w * (i + 0.5), yari = String(t).length * 3.1;
      if (cls) g.s.add(f.line(cx - yari - 24, 14, cx - yari - 6, 14, cls), f.text(cx + 6, 14, t, { size: 11, cls: "b" }));
      else g.s.add(f.text(cx, 14, t, { size: 11, cls: "b" }));
    });
  };
  // yol / sayı doğrusu üzerinde işaretli noktalar
  const yol = (f, s, x0, x1, y) => { const X = (v) => 22 + ((v - x0) * 276) / (x1 - x0); s.add(f.line(12, y, 308, y, "ln thick")); return X; };
  const direk = (f, s, x, y, ad) => s.add(f.line(x, y, x, y - 40, "ln"), f.line(x - 7, y, x, y - 14, "ln"), f.line(x + 7, y, x, y - 14, "ln"), f.circle(x, y - 42, 3, "dot"), et(f, x, y - 55, ad));

  const SEKIL = {
    "mat-9-dogru-bolge-alan": [
      (v, f) => {
        const h = v.p * v.u, g = duz(f, 0, v.a + v.u + v.w + 1.2, -0.34 * h, 1.3 * h), tepe = v.a + v.u, b = tepe + v.w;
        g.bolge([[v.a, 0], [tepe, h], [b, 0]]);
        const d1 = g.dogru(v.p, -v.p * v.a, "plot", v.a - 0.24 * v.u, tepe + 0.22 * v.u), d2 = g.dogru(-v.q, v.q * b, "ln thick", tepe - 0.22 * v.w, b + 0.24 * v.w);
        g.s.add(et(f, d1[0][0] + (Math.abs(d1[0][0] - 10 - g.X(0)) < 15 ? 12 : -10), d1[0][1], "d₁"), et(f, d2[1][0] + 11, d2[1][1], "d₂"));
        acik(g, f, [["d₁: " + dnk(v.p, -v.p * v.a), null], ["d₂: " + dnk(-v.q, v.q * b), null]]);
        return g.s;
      },
      (v, f) => {
        const c = v.m * v.r, g = duz(f, 0, v.r * 1.15, -0.1 * c, 1.15 * c);
        g.bolge([[0, 0], [v.r, 0], [0, c]]);
        g.dogru(-v.m, c, "plot", -0.04 * v.r, v.r * 1.08);
        g.s.add(et(f, g.X(v.r * 0.3), g.Y(c * 0.28), f.t({ tr: "alan: ", en: "area: ", de: "Fläche: " }) + nf(f, (v.m * v.r * v.r) / 2), { size: 12 }));
        acik(g, f, [["y = n − " + v.m + "x", null]]);
        return g.s;
      },
      (v, f) => {
        const xi = v.c / v.m, g = duz(f, 0, xi * 1.12, -0.08 * v.c, 1.12 * v.c, { es: true });
        g.bolge([[0, 0], [xi, 0], [0, v.c]]);
        g.bolge([[0, 0], [v.sq, 0], [v.sq, v.sq], [0, v.sq]], "obj");
        g.dogru(-v.m, v.c, "plot", -0.03 * xi, xi * 1.05);
        acik(g, f, [[dnk(-v.m, v.c), null]]);
        return g.s;
      },
      (v, f) => {
        const c2 = v.c1 + (v.p + v.q) * v.z, g = duz(f, 0, v.z * 1.4, -0.08 * c2, 1.12 * c2), y = v.c1 + v.p * v.z;
        g.bolge([[0, v.c1], [v.z, y], [0, c2]]);
        const d1 = g.dogru(v.p, v.c1, "plot", 0, v.z * 1.3), d2 = g.dogru(-v.q, c2, "ln thick", 0, v.z * 1.3);
        g.s.add(et(f, d1[1][0] + 11, d1[1][1], "d₁"), et(f, d2[1][0] + 11, d2[1][1], "d₂"));
        acik(g, f, [["d₁: " + dnk(v.p, v.c1), null], ["d₂: " + dnk(-v.q, c2), null]]);
        return g.s;
      },
      (v, f) => {
        const c1 = v.m * v.r1, c2 = v.m * v.r2, g = duz(f, 0, v.r2 * 1.2, -0.1 * c2, 1.14 * c2);
        g.bolge([[v.r1, 0], [v.r2, 0], [0, c2], [0, c1]]);
        const d1 = g.dogru(-v.m, c1, "plot", -0.04 * v.r2, v.r1 + 0.08 * v.r2);
        const d2 = g.dogru(-v.m, c2, "ln thick", -0.04 * v.r2, v.r2 * 1.08);
        const Q = c2 - v.m * v.px;
        g.s.add(f.circle(g.X(v.px), g.Y(Q), 3.5, "dot"), et(f, g.X(v.px) + 7, g.Y(Q) - 9, "P(" + v.px + ", " + Q + ")", { a: "start" }), et(f, d1[0][0] - 10, d1[0][1], "d₁"), et(f, d2[0][0] - 10, d2[0][1], "d₂"));
        acik(g, f, [["d₁: " + dnk(-v.m, c1), null], ["d₂ ∥ d₁", null]]);
        return g.s;
      },
    ],
    "mat-9-grafik-oteleme": [
      (v, f) => {
        const n = v.m * v.j, u = v.m * v.e, xg = v.r + v.j + v.e, ust = n + u + v.m * v.r, g = duz(f, -1, xg + 1, -0.22 * ust, ust * 1.05);
        g.dogru(-v.m, n, "dash"); g.dogru(-v.m, ust, "plot");
        acik(g, f, [["f: " + dnk(-v.m, n), "dash"], ["g", "plot"]]);
        return g.s;
      },
      (v, f) => {
        const xm = Math.max(v.z, v.n / v.m) + 1.5, g = duz(f, -xm, xm, -0.3 * v.n, 1.8 * v.n);
        g.dogru(v.m, v.n, "dash"); g.dogru(-v.m, v.n, "plot"); g.dogru(v.p, v.q, "ln");
        acik(g, f, [["f: " + dnk(v.m, v.n), "dash"], ["g", "plot"], ["h: " + dnk(v.p, v.q), "ln"]]);
        return g.s;
      },
      (v, f) => {
        const k = v.a * v.j, x0 = Math.min(-v.j - 0.5, v.r - v.j - 1), x1 = v.r + v.j + 1.5, g = duz(f, x0, x1, -1.3 * k, 1.7 * k);
        g.bolge([[v.r - v.j, 0], [v.r, -k], [v.r + v.j, 0]]);
        [[0, 0, "dash"], [v.r, -k, "plot"]].forEach(([h, d, cls]) => { g.dogru(-v.a, v.a * h + d, cls, x0, h); g.dogru(v.a, -v.a * h + d, cls, h, x1); });
        acik(g, f, [["f(x) = " + (v.a === 1 ? "" : v.a) + "|x|", "dash"], ["g", "plot"]]);
        return g.s;
      },
      (v, f) => {
        const xm = v.n / Math.min(v.m1, v.m2), g = duz(f, 0, xm * 1.12, -0.12 * v.n, 1.18 * v.n);
        g.dogru(-v.m1, v.n, "dash", 0, xm * 1.08); g.dogru(-v.m2, v.n, "plot", 0, xm * 1.08);
        g.s.add(f.circle(g.X(0), g.Y(v.n), 3, "dot"), et(f, g.X(0) - 7, g.Y(v.n), String(v.n), { a: "end" }));
        acik(g, f, [["f: " + dnk(-v.m1, v.n), "dash"], ["g: " + dnk(-v.m2, v.n), "plot"]]);
        return g.s;
      },
      (v, f) => {
        const b = v.pp * v.j, q = v.u - b - v.a * v.pp, x1 = v.pp + 1.6, F = (x) => v.a * x + b, G = (x) => -v.a * x - b + v.u;
        const d = [F(-1), F(x1), G(-1), G(x1), 0, q], lo = Math.min(...d), hi = Math.max(...d), g = duz(f, -1, x1, lo - 0.05 * (hi - lo), hi + 0.05 * (hi - lo));
        g.dogru(v.a, b, "dash"); g.dogru(-v.a, v.u - b, "plot");
        const ustte = F(v.pp) < q;
        g.s.add(f.circle(g.X(v.pp), g.Y(q), 3.5, "dot"), et(f, g.X(v.pp) + (ustte ? 7 : -7), g.Y(q) + (ustte ? -9 : 12), "P(" + v.pp + ", " + eksi(q) + ")", { a: ustte ? "start" : "end" }));
        acik(g, f, [["f(x) = ax + " + b, "dash"], ["g", "plot"]]);
        return g.s;
      },
    ],
    "mat-9-mutlak-konum": [
      (v, f) => {
        const s = f.svg(320, 140), X = yol(f, s, 0, v.a + v.b, 84);
        for (let i = 0; i <= v.a + v.b; i++) s.add(f.line(X(i), 80, X(i), 88, "thin"));
        [[0, "0"], [v.a, String(v.a)], [v.b, String(v.b)]].forEach(([p, t]) => s.add(f.line(X(p), 76, X(p), 92, "ln"), f.text(X(p), 104, t, { size: 12, cls: "b" })));
        s.add(f.circle(X(v.a), 84, 4.5, "dot"), f.circle(X(v.b), 84, 4.5, "dot"), f.text(160, 30, "|x − " + v.a + "| + |x − " + v.b + "| = " + (v.b - v.a + 2 * v.e), { size: 13, cls: "b" }), f.text(304, 70, "x", { size: 12 }));
        return s;
      },
      (v, f) => {
        const D = (v.k * v.k - 1) * v.t, L2 = v.p + 2.1 * D, s = f.svg(320, 140), X = yol(f, s, 0, L2, 84);
        [[v.p, "A"], [v.p + D, "B"]].forEach(([p, ad]) => {
          const x = X(p);
          s.add(f.rect(x - 9, 66, 18, 14, "obj"), f.poly([[x - 12, 66], [x, 54], [x + 12, 66]], "obj"), et(f, x, 40, ad, { size: 13 }), f.line(x, 84, x, 92, "ln"), f.text(x, 104, "km " + p, { size: 11, cls: "b" }));
        });
        s.add(f.line(X(0), 78, X(0), 90, "ln"), f.text(X(0), 104, "km 0", { size: 11, cls: "mut" }));
        return s;
      },
      (v, f) => {
        const b = v.a + v.r1 + v.r2 - v.o, s = f.svg(320, 196), x0 = v.a - v.r1 - 2, x1 = b + v.r2 + 2, X = yol(f, s, x0, x1, 112);
        [[v.a, v.r1, "dash", "A"], [b, v.r2, "ln", "B"]].forEach(([p, rr, cls, ad], i) => {
          s.add(f.path("M" + X(p - rr) + ",112 A" + (X(p + rr) - X(p)) + ",70 0 0 1 " + X(p + rr) + ",112", cls));
          direk(f, s, X(p), 112, ad);
          const y = 136 + i * 34;
          olcuH(s, f, X(p), X(i ? p - rr : p + rr), y, rr + " km");
          s.add(f.line(X(p), 114, X(p), y - 4, "dash"));
        });
        s.add(f.text(160, 14, "AB = " + (b - v.a) + " km", { size: 12, cls: "b" }));
        return s;
      },
      (v, f) => {
        const b = v.a + v.g, N = b + v.t, s = f.svg(320, 130), w = 300 / N, X = (i) => 10 + w * (i - 0.5);
        for (let i = 1; i <= N; i++) s.add(f.path("M" + (X(i) - w * 0.45) + ",40 Q" + X(i) + "," + (40 - w * 0.8) + " " + (X(i) + w * 0.45) + ",40 Z", "liq2"), f.line(X(i), 40, X(i), 56, "thin"));
        [1, v.lo, v.a, b, N].forEach((i) => s.add(f.text(X(i), 68, String(i), { size: 10, cls: "b" })));
        [[v.a, "A"], [b, "B"]].forEach(([i, ad]) => s.add(f.rect(X(i) - 11, 82, 22, 18, "obj"), et(f, X(i), 91, ad)));
        s.add(f.text(160, 118, f.t({ tr: "şemsiye numaraları ve büfeler", en: "umbrella numbers and kiosks", de: "Schirmnummern und Kioske" }), { size: 11, cls: "mut" }));
        return s;
      },
      (v, f) => {
        const q = v.p + v.g, rr = q + v.h, S = rr + v.t, s = f.svg(320, 130), X = yol(f, s, 0, S, 72);
        [[v.p, "A"], [q, "B"], [rr, "C"]].forEach(([p, ad]) => s.add(f.line(X(p), 72, X(p), 42, "ln"), f.circle(X(p), 36, 11, "obj"), et(f, X(p), 36, ad), f.text(X(p), 90, String(p), { size: 11, cls: "b" })));
        s.add(f.rect(X(S) - 9, 56, 18, 16, "liq2"), f.rect(X(S) - 9, 56, 18, 16, "ln"), et(f, X(S), 43, f.t({ tr: "depo", en: "depot", de: "Depot" })), f.text(X(S), 90, String(S), { size: 11, cls: "b" }), f.text(160, 116, f.t({ tr: "konumlar km olarak", en: "positions in km", de: "Positionen in km" }), { size: 11, cls: "mut" }));
        return s;
      },
    ],
    "mat-9-mutlak-bolge": [
      (v, f) => {
        const H = v.a * v.d, k = v.c + H, x0 = Math.min(-0.5, v.h - v.d * 1.3), x1 = v.h + v.d * 1.3, g = duz(f, x0, x1, -0.14 * k, 1.34 * k);
        g.bolge([[v.h - v.d, k], [v.h, v.c], [v.h + v.d, k]]);
        g.dogru(-v.a, v.a * v.h + v.c, "plot", x0, v.h); g.dogru(v.a, -v.a * v.h + v.c, "plot", v.h, x1); g.dogru(0, k, "ln thick");
        acik(g, f, [["y = " + (v.a === 1 ? "" : v.a) + "|x − " + v.h + "| + " + v.c, "plot"], ["y = " + k, "ln thick"]]);
        return g.s;
      },
      (v, f) => {
        const k = v.a * v.j, x0 = Math.min(-0.5, v.h - v.j * 1.35), x1 = v.h + v.j * 1.35, g = duz(f, x0, x1, -0.24 * k, 1.34 * k);
        g.bolge([[v.h - v.j, k], [v.h, 0], [v.h + v.j, k]]);
        g.dogru(-v.a, v.a * v.h, "plot", x0, v.h); g.dogru(v.a, -v.a * v.h, "plot", v.h, x1); g.dogru(0, k, "ln thick");
        g.s.add(et(f, g.X(v.h), g.Y(k * 0.68), String(v.a * v.j * v.j), { size: 12 }), et(f, g.X(v.h), g.Y(0) + 11, String(v.h)));
        acik(g, f, [["y = a|x − " + v.h + "|", "plot"], ["y = " + k, "ln thick"]]);
        return g.s;
      },
      (v, f) => {
        const a = v.i === 3 ? 4 : 3, m = v.i === 1 ? 1 : 2, w = v.u * [2, 5, 3][v.i - 1], n = a * v.u - m * (v.h - v.u), top = a * w;
        const x0 = Math.min(-0.5, v.h - v.u * 1.6), x1 = v.h + w * 1.15, g = duz(f, x0, x1, -0.14 * top, 1.25 * top);
        g.bolge([[v.h - v.u, a * v.u], [v.h, 0], [v.h + w, a * w]]);
        g.dogru(-a, a * v.h, "plot", x0, v.h); g.dogru(a, -a * v.h, "plot", v.h, x1); g.dogru(m, n, "ln thick", x0, x1);
        acik(g, f, [["y = " + a + "|x − " + v.h + "|", "plot"], [dnk(m, n), "ln thick"]]);
        return g.s;
      },
      (v, f) => {
        const hh = v.h, x2 = hh + (v.K * hh) / v.H, W = x2 + 0.18 * hh + 0.6, son = (v.H * (W - hh)) / hh, s = f.svg(320, 200);
        const k = Math.min(240 / W, 135 / Math.max(v.H, son)), X = (x) => 44 + x * k, Y = (y) => 168 - y * k;
        s.add(f.line(X(0), 168, X(W) + 8, 168, "ln thick"), f.line(X(0), 168, X(0), 20, "ln thick"));
        for (let x = X(0) + 6; x < X(W) + 6; x += 11) s.add(f.line(x, 169, x - 6, 176, "thin"));
        s.add(f.polyline([[X(0), Y(v.H)], [X(hh), Y(0)], [X(W), Y(son)]], "plot"), f.circle(X(0), Y(v.H), 4, "dot"), f.line(X(0), Y(v.K), X(W) + 8, Y(v.K), "dash"));
        s.add(et(f, X(0) - 8, Y(v.H), v.H + " m", { a: "end" }), et(f, X(0) - 8, Y(v.K) + (v.H - v.K < 14 / k ? 9 : 0), v.K + " m", { a: "end" }));
        olcuH(s, f, X(0), X(hh), 182, hh + " m");
        s.add(f.text(160, 12, "y = a|x − " + hh + "|", { size: 12, cls: "b" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 200), k = Math.min(250 / v.B, 112 / v.c), X = (x) => 160 + x * k, Y = (y) => 148 - y * k, yari = ((v.B / 2) * (v.c - v.H)) / v.c;
        s.add(f.polyline([[X(-v.B / 2), Y(0)], [X(0), Y(v.c)], [X(v.B / 2), Y(0)]], "ln thick"), f.line(X(-v.B / 2), Y(0), X(v.B / 2), Y(0), "ln"), f.line(X(-v.B / 2), Y(0), X(-v.B / 2), 170, "thin"), f.line(X(v.B / 2), Y(0), X(v.B / 2), 170, "thin"));
        s.add(f.line(X(-yari), Y(v.H), X(yari), Y(v.H), "plot"), f.line(X(0), Y(0), X(0), Y(v.c), "dash"));
        olcuH(s, f, X(-v.B / 2), X(v.B / 2), 170, v.B + " m");
        s.add(et(f, X(0) + 5, Y(v.H) - 9, "?", { size: 14, a: "start" }), et(f, 160, 16, f.t({ tr: "tepe: ", en: "ridge: ", de: "First: " }) + v.c + " m, " + f.t({ tr: "kiriş: ", en: "beam: ", de: "Balken: " }) + v.H + " m"));
        return s;
      },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, level: 3, ...t }));

  // ---------- 5) Doğrularla sınırlı bölgenin alanı ----------
  add({
    id: "mat-9-dogru-bolge-alan", topic: "mat-fonksiyon",
    ...K({ p: { min: 1, max: 3 }, u: { min: 2, max: 6 }, q: { min: 1, max: 3 }, a: { min: 2, max: 5 }, w: "p * u / q", b: "a + u + w", h: "p * u", x: "(u + w) * h / 2", d1: "(u + w) * h", d2: "b * h / 2", d3: "(u + w) * q * b / 2", d4: "u * h / 2" }, ["w == round(w)", "w <= 8", "w >= 2", "b <= 16"],
      T("d₁ ve d₂ doğrularının denklemleri şekilde verilmiştir. Bu iki doğru ile x ekseni arasında kalan üçgensel bölgenin alanı kaç birimkaredir?",
        "The equations of the lines d₁ and d₂ are given in the figure. What is the area, in square units, of the triangle enclosed by the two lines and the x-axis?",
        "Die Gleichungen der Geraden d₁ und d₂ stehen in der Abbildung. Wie groß ist in Flächeneinheiten das Dreieck, das die beiden Geraden mit der x-Achse einschließen?"),
      S(["x eksenini kestikleri noktalar: d₁ için x = {a}, d₂ için x = {b}.", "Kesişim: {p}x − {=p*a} = {=q*b} − {q}x eşitliğinden x = {=a+u}, y = {h}.", "Alan = ({b} − {a}) · {h} ÷ 2 = {x}."],
        ["They meet the x-axis at x = {a} (d₁) and x = {b} (d₂).", "Intersection: {p}x − {=p*a} = {=q*b} − {q}x gives x = {=a+u}, y = {h}.", "Area = ({b} − {a}) · {h} ÷ 2 = {x}."],
        ["Schnittstellen mit der x-Achse: x = {a} (d₁) und x = {b} (d₂).", "Schnittpunkt: aus {p}x − {=p*a} = {=q*b} − {q}x folgt x = {=a+u}, y = {h}.", "Fläche = ({b} − {a}) · {h} ÷ 2 = {x}."])),
    // Kurgular: iki doğru ve x ekseni, alandan katsayı, doğru altındaki kare, y eksenini kesen iki doğru, paralel doğrular
    scenarios: [
      {},
      K({ m: { min: 1, max: 4 }, r: { min: 4, max: 10 }, z: { min: 1, max: 6 }, x: "m * (r - z)", d1: "m * r", d2: "r - z", d3: "m * (r + z)", d4: "r" }, ["z <= r - 2", "m * r * r / 2 <= 100"],
        T("n pozitif olmak üzere f(x) = n − {m}x doğrusunun eksenlerle oluşturduğu üçgensel bölgenin alanı {=m*r*r/2} birimkaredir (şekil). f({z}) kaçtır?",
          "For a positive n, the line f(x) = n − {m}x forms with the axes a triangle of area {=m*r*r/2} square units (figure). What is f({z})?",
          "Für ein positives n bildet die Gerade f(x) = n − {m}x mit den Achsen ein Dreieck mit {=m*r*r/2} Flächeneinheiten (Abbildung). Wie groß ist f({z})?"),
        S(["x = 0 için y = n, y = 0 için x = n ÷ {m}.", "Alan: n · (n ÷ {m}) ÷ 2 = {=m*r*r/2}, buradan n² = {=m*m*r*r}, n = {=m*r}.", "f({z}) = {=m*r} − {m} · {z} = {x}."],
          ["For x = 0, y = n; for y = 0, x = n ÷ {m}.", "Area: n · (n ÷ {m}) ÷ 2 = {=m*r*r/2}, so n² = {=m*m*r*r} and n = {=m*r}.", "f({z}) = {=m*r} − {m} · {z} = {x}."],
          ["Für x = 0 ist y = n; für y = 0 ist x = n ÷ {m}.", "Fläche: n · (n ÷ {m}) ÷ 2 = {=m*r*r/2}, also n² = {=m*m*r*r} und n = {=m*r}.", "f({z}) = {=m*r} − {m} · {z} = {x}."])),
      K({ m: { min: 1, max: 3 }, sq: { min: 2, max: 12 }, c: "sq * (1 + m)", A: "c * c / (2 * m)", x: "A - sq * sq", d1: "A", d2: "sq * sq", d3: "A - sq", d4: "2 * A - sq * sq" }, ["2 * A == round(2 * A)"],
        T("Şekilde denklemi verilen doğru ile eksenler arasındaki bölgeye, iki kenarı eksenler üzerinde olan ve bir köşesi doğru üzerinde bulunan bir kare yerleştirilmiştir. Üçgensel bölgenin karenin dışında kalan kısmının alanı kaç birimkaredir?",
          "Inside the region between the line whose equation is shown and the axes, a square is placed with two sides on the axes and one vertex on the line. What is the area, in square units, of the part of the triangle outside the square?",
          "In das Gebiet zwischen der Geraden mit der angegebenen Gleichung und den Achsen ist ein Quadrat gelegt: zwei Seiten liegen auf den Achsen, eine Ecke auf der Geraden. Wie groß ist in Flächeneinheiten der Teil des Dreiecks außerhalb des Quadrats?"),
        S(["Karenin kenarı s ise (s, s) doğru üzerindedir: s = {c} − {m}s, s = {sq}.", "Üçgen: {c} · {=c/m:2} ÷ 2 = {A}.", "Aranan alan = {A} − {sq}² = {x}."],
          ["With side s the point (s, s) is on the line: s = {c} − {m}s, s = {sq}.", "Triangle: {c} · {=c/m:2} ÷ 2 = {A}.", "Required area = {A} − {sq}² = {x}."],
          ["Mit Seitenlänge s liegt (s, s) auf der Geraden: s = {c} − {m}s, s = {sq}.", "Dreieck: {c} · {=c/m:2} ÷ 2 = {A}.", "Gesuchte Fläche = {A} − {sq}² = {x}."])),
      K({ p: { min: 1, max: 3 }, q: { min: 1, max: 3 }, z: { min: 2, max: 6 }, c1: { min: 1, max: 8 }, c2: "c1 + (p + q) * z", x: "(c2 - c1) * z / 2", d1: "(c2 - c1) * z", d2: "c2 * z / 2", d3: "c1 * z / 2", d4: "(c1 + p * z) * z / 2" }, ["(p + q) * z >= c1", "c1 + p * z - 0.4 * q * z >= 0"],
        T("Şekildeki d₁ ve d₂ doğruları y eksenini farklı noktalarda kesiyor, sonra birbiriyle kesişiyor. Kenarları bu iki doğru ve y ekseni üzerinde olan boyalı bölge kaç birimkaredir?",
          "In the figure the lines d₁ and d₂ cross the y-axis at different points and then meet each other. How many square units is the shaded region whose sides lie on the two lines and on the y-axis?",
          "In der Abbildung schneiden die Geraden d₁ und d₂ die y-Achse in verschiedenen Punkten und treffen sich dann. Wie viele Flächeneinheiten hat das gefärbte Gebiet, dessen Seiten auf den beiden Geraden und der y-Achse liegen?"),
        S(["Kesişim: {p}x + {c1} = {c2} − {q}x, x = {z}.", "y ekseni üzerindeki taban: {c2} − {c1} = {=c2-c1}.", "Alan = {=c2-c1} · {z} ÷ 2 = {x}."],
          ["Intersection: {p}x + {c1} = {c2} − {q}x, x = {z}.", "Base on the y-axis: {c2} − {c1} = {=c2-c1}.", "Area = {=c2-c1} · {z} ÷ 2 = {x}."],
          ["Schnittpunkt: {p}x + {c1} = {c2} − {q}x, x = {z}.", "Grundseite auf der y-Achse: {c2} − {c1} = {=c2-c1}.", "Fläche = {=c2-c1} · {z} ÷ 2 = {x}."])),
      K({ m: { min: 1, max: 3 }, r1: { min: 3, max: 6 }, g: { min: 2, max: 5 }, r2: "r1 + g", px: { min: 1, max: 6 }, x: "m * (r2 * r2 - r1 * r1) / 2", d1: "m * r2 * r2 / 2", d2: "m * (r2 * r2 - r1 * r1)", d3: "m * g * g / 2", d4: "m * g * r1" }, ["px <= r2 - 2", "px >= 0.25 * r2"],
        T("d₁ doğrusunun denklemi şekilde verilmiştir. d₁ doğrusuna paralel olan d₂ doğrusu P noktasından geçiyor. İki doğru ile koordinat eksenleri arasında kalan yamuksal bölgenin alanı kaç birimkaredir?",
          "The equation of the line d₁ is given in the figure. The line d₂ is parallel to d₁ and passes through P. What is the area, in square units, of the trapezium between the two lines and the coordinate axes?",
          "Die Gleichung der Geraden d₁ steht in der Abbildung. Die Gerade d₂ ist parallel zu d₁ und geht durch P. Wie groß ist in Flächeneinheiten das Trapez zwischen den beiden Geraden und den Koordinatenachsen?"),
        S(["d₂'nin eğimi −{m}: y = −{m}x + n ve P noktasından n = {=m*r2-m*px} + {m} · {px} = {=m*r2}.", "Büyük üçgen: {=m*r2} · {r2} ÷ 2 = {=m*r2*r2/2}; küçük üçgen: {=m*r1} · {r1} ÷ 2 = {=m*r1*r1/2}.", "Yamuk = {=m*r2*r2/2} − {=m*r1*r1/2} = {x}."],
          ["d₂ has slope −{m}: y = −{m}x + n, and P gives n = {=m*r2-m*px} + {m} · {px} = {=m*r2}.", "Large triangle: {=m*r2} · {r2} ÷ 2 = {=m*r2*r2/2}; small one: {=m*r1} · {r1} ÷ 2 = {=m*r1*r1/2}.", "Trapezium = {=m*r2*r2/2} − {=m*r1*r1/2} = {x}."],
          ["d₂ hat die Steigung −{m}: y = −{m}x + n, mit P folgt n = {=m*r2-m*px} + {m} · {px} = {=m*r2}.", "Großes Dreieck: {=m*r2} · {r2} ÷ 2 = {=m*r2*r2/2}; kleines: {=m*r1} · {r1} ÷ 2 = {=m*r1*r1/2}.", "Trapez = {=m*r2*r2/2} − {=m*r1*r1/2} = {x}."])),
    ],
  });
})();
