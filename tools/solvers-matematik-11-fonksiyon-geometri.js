// Matematik · questions/matematik-11-fonksiyon-geometri.js için bağımsız çözümler: şekiller köşe koordinatlarıyla kurulup
// alan ayakkabı bağı yöntemiyle ya da ince şeritlerle toplanır, bilinmeyenler ikiye bölme ve tarama ile bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (d, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (d(m) >= 0) b = m; else a = m; } return (a + b) / 2; };
const alan = (l) => Math.abs(l.reduce((t, [x, y], i) => { const [x2, y2] = l[(i + 1) % l.length]; return t + x * y2 - x2 * y; }, 0)) / 2;
const cevre = (l) => l.reduce((t, [x, y], i) => { const [x2, y2] = l[(i + 1) % l.length]; return t + Math.hypot(x2 - x, y2 - y); }, 0);
// orta nokta kurallı şerit toplamı
const serit = (g, a, b, n = 200000) => { let t = 0; const d = (b - a) / n; for (let i = 0; i < n; i++) t += g(a + (i + 0.5) * d) * d; return t; };
const kirik = (l) => (x) => { for (let i = 0; i + 1 < l.length; i++) { const [a, b] = l[i], [c, d] = l[i + 1]; if (x >= a && x <= c) return b + ((d - b) * (x - a)) / (c - a); } return 0; };
const dogruKes = (A, B, C, D) => { const d = (B[0] - A[0]) * (D[1] - C[1]) - (B[1] - A[1]) * (D[0] - C[0]); const t = ((C[0] - A[0]) * (D[1] - C[1]) - (C[1] - A[1]) * (D[0] - C[0])) / d; return [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]; };

S["mat-11-fonksiyon-geometri-kolay"] = (s) => {
  if (s.kurgu === 1) { let l = [[0, 0], [s.a, 0], [s.a, s.a], [0, s.a]]; for (let i = 0; i < 3; i++) l = l.map((p, j) => [(p[0] + l[(j + 1) % 4][0]) / 2, (p[1] + l[(j + 1) % 4][1]) / 2]); return yuv(alan(l)); }
  if (s.kurgu === 2) { const W = s.k + s.p, H = s.m * s.k - s.q; return yuv(cevre([[0, 0], [W, 0], [W, H - s.s], [W - s.s, H - s.s], [W - s.s, H], [0, H]])); }
  if (s.kurgu === 3) return yuv(kok((x) => { const l = [[0, 0], [s.k * x, 0], [s.k * x, x], [0, x]]; return alan(l) / cevre(l) - s.t; }, 0.001, 1000), 4);
  if (s.kurgu === 4) { const kenarlar = (u) => Array(s.n).fill(u).reduce((a, b) => a + b, 0); return kenarlar(s.a + s.c) - (kenarlar(s.a) + s.c); }
  const F = s.k + s.a, G = s.m * s.k + s.b, d = (G - F) / 2; return yuv(alan([[0, 0], [G, 0], [G - d, s.k], [d, s.k]]));
};
S["mat-11-fonksiyon-geometri-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => 2 * (s.a * x + s.b + s.c * x + s.d) - 4 * (s.e * x + s.n), -100, 100), 5);
  if (s.kurgu === 2) return yuv(kok((c) => s.S - serit((x) => Math.abs(kirik([[0, s.a], [s.p, s.b], [s.w, s.a]])(x) - kirik([[0, s.a], [s.p, c], [s.w, s.a]])(x)), 0, s.w, 4000), -50, s.a), 3);
  if (s.kurgu === 3) { const f = s.m * s.t + s.n; let say = 0; const N = Math.max(f, s.t); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if ((i < s.t && j < f) || (i < f && j < s.t)) say++; return say; }
  if (s.kurgu === 4) {
    const A = (t) => Math.max(0, Math.min(t, s.b) - Math.max(t - s.a, 0)) * s.a;
    const bul = []; for (let i = 0; i <= (s.a + s.b) * 100; i++) { const t = i / 100; if (Math.abs(A(t) - s.S) < 1e-9) bul.push(t); }
    return yuv(bul[bul.length - 1] - bul[0]);
  }
  const x = kok((x) => alan([[0, 0], [x + s.a, 0], [x + s.a, x + s.a], [0, x + s.a]]) - alan([[0, 0], [x, 0], [x, x], [0, x]]) - s.S, 0, 1000); return yuv(4 * (x + s.a), 5);
};
S["mat-11-fonksiyon-geometri-zor"] = (s) => {
  if (s.kurgu === 1) { const f = kirik([[0, 0], [s.p, s.h], [s.w, 0]]), g = (x) => f(2 * x); return yuv(serit((x) => Math.min(f(x), g(x)), 0, s.w / 2), 4); }
  if (s.kurgu === 2) {
    const ust = (x) => dogruKes([0, 0], [s.B / 2, s.H], [(s.B - x) / 2, 0], [(s.B - x) / 2, 1])[1];
    const x = kok((x) => s.P - 2 * (x + ust(x)), 0, s.B); return yuv(x * ust(x), 4);
  }
  if (s.kurgu === 3) { const h = (x) => { const r = Math.sqrt(3) / 2, k = x / 3, l = [[k, 0], [2 * k, 0], [2.5 * k, r * k], [2 * k, 2 * r * k], [k, 2 * r * k], [0.5 * k, r * k]]; return (cevre(l) / 4) ** 2; }; return yuv(3 * kok((x) => h(x) - s.S, 0, 1000), 5); }
  if (s.kurgu === 4) { const P = dogruKes([0, 0], [1, s.k], [s.p, s.h], [s.w, 0]); return yuv(alan([[0, 0], [s.p, s.h], P]), 5); }
  const f1 = [[0, -s.n], [1, s.m - s.n]], ters = f1.map(([x, y]) => [y, x]), L = [[0, s.s], [s.s, 0]];
  return yuv(alan([dogruKes(...f1, ...ters), dogruKes(...f1, ...L), dogruKes(...ters, ...L)]), 5);
};
const dik = (s) => (x) => [[0, 0], [x + s.a, 0], [x + s.a, s.m * x - s.d], [0, s.m * x - s.d]];
const fx = (s) => (x) => s.m * x + s.b;
const ikiKes = (s, ek) => dogruKes([0, s.c + ek], [1, s.c + ek - s.n], [0, s.b], [1, s.b + s.k]);
const gen = (s) => (y) => { const sol = dogruKes([0, 0], [s.W / 2, s.H], [0, y], [1, y]); return s.W - 2 * sol[0]; };
const AE = (s) => (x) => alan([[0, 0], [x, 0], [0, s.h]]);
const EB = (s) => (x) => alan([[x, 0], [s.L, 0], [s.L, s.h], [0, s.h]]);
S["yazili-mat-11-fonksiyon-geometri"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(cevre(dik(s)(s.k)));
    if (s.kurgu === 2) return yuv(kok((x) => fx(s)(x) - s.V, -100, 100), 5);
    if (s.kurgu === 3) return yuv(ikiKes(s, 0)[0], 5);
    if (s.kurgu === 4) return yuv(gen(s)(s.h0), 5);
    return yuv(AE(s)(s.x0));
  },
  1: (s) => {
    if (s.kurgu === 1) { const P = 2 * (s.z + s.a + s.m * s.z - s.d); return yuv(kok((x) => cevre(dik(s)(x)) - P, s.d / s.m, 200), 5); }
    if (s.kurgu === 2) return yuv(alan([[0, 0], [s.w, 0], [s.w, fx(s)(s.w)], [0, fx(s)(0)]]));
    if (s.kurgu === 3) return yuv(alan([[0, s.c], [0, s.b], ikiKes(s, 0)]), 5);
    if (s.kurgu === 4) return yuv(kok((y) => s.z - gen(s)(y), 0, s.H), 5);
    return yuv(kok((x) => 4 * AE(s)(x) - EB(s)(x), 0, s.L), 5);
  },
  2: (s) => {
    if (s.kurgu === 1) { const x = kok((x) => (s.m * x - s.d) - (x + s.a), -100, 200); return yuv(alan(dik(s)(x)), 4); }
    if (s.kurgu === 2) { const f = fx(s); return yuv(alan([[f(0), 0], [f(s.w), s.w], [f(s.w), 0]])); }
    if (s.kurgu === 3) return yuv(alan([[0, s.c + s.e], [0, s.b], ikiKes(s, s.e)]), 5);
    if (s.kurgu === 4) return yuv(serit(gen(s), 0, s.h0, 2000), 4);
    const x = kok((x) => AE(s)(x) - (s.t * s.h) / 2, 0, s.L); return yuv(EB(s)(x), 4);
  },
} };
module.exports = S;
