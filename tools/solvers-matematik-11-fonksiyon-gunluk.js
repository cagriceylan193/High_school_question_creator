// Matematik · questions/matematik-11-fonksiyon-gunluk.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// değerler fonksiyonu adım adım hesaplayarak, tarayarak ya da denklemi sayısal çözerek bulunur
const kokler = (g, a, b, n = 4000) => { const r = [], h = (b - a) / n; for (let i = 0; i < n; i++) { const p = a + h * (i + 0.37), q = p + h; if (g(p) * g(q) < 0) r.push(kok(g, p, q)); } return r; };
const ucD = (g, a, b, n = 4000) => { let mn = Infinity, mx = -Infinity; for (let i = 0; i <= n; i++) { const y = g(a + ((b - a) * i) / n); if (y < mn) mn = y; if (y > mx) mx = y; } return [mn, mx]; };
S["mat-11-fonksiyon-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => x * x, f = (x) => s.a * x + s.b; return f(g(s.c)); }
  if (s.kurgu === 2) { const P = [[0, s.a], [2, s.b], [5, s.c], [8, s.d]], f = (x) => { const i = P.findIndex((p, j) => j < 3 && x >= p[0] && x <= P[j + 1][0]), [p, q] = [P[i], P[i + 1]]; return p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0]); }; return yuv(f(2) + f(5), 6); }
  if (s.kurgu === 3) { let x = 0; while (s.a * x + s.b < s.a * s.k + s.b) x++; return x; }
  if (s.kurgu === 4) { let x = 0; while (x + s.a < s.d) x++; return s.b * x + s.c; }
  const f = (x) => s.M - (x - 1) ** 2; return yuv(ucD((x) => s.k * f(x - s.h) + s.c, -10, 20, 3000)[1], 4);
};
S["mat-11-fonksiyon-donusum-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(integral((x) => 2 * x + s.b, s.p, s.q) / (s.q - s.p), 5);
  if (s.kurgu === 2) { const T = (s.a + s.c) * s.t + s.b + s.d, D = (s.a - s.c) * s.t + s.b - s.d, g = kok((g) => g + (g + D) - T, -500, 500); return yuv(g * (g + D), 4); }
  if (s.kurgu === 3) { const x = s.t / s.k; return yuv(s.k * s.k * s.m * x * x + s.k * s.n * x + s.c, 6); }
  if (s.kurgu === 4) { const r = kokler((x) => s.h - (x * x) / s.k - s.y0, -60, 60); return yuv(r[1] - r[0], 5); }
  let h = s.a; for (let i = 0; i < s.t; i++) h += s.b; return yuv(s.c * h, 6);
};
S["mat-11-fonksiyon-denklem-zor"] = (s) => {
  if (s.kurgu === 1) { const g = (F) => { const G = (s.m * s.t - F) / s.k; return G + s.k * F - s.m * (s.a - s.t); }; return yuv(kok(g, -5000, 5000), 4); }
  if (s.kurgu === 2) { const f = (x) => 3 * (x - s.w) + s.u, g = (x) => s.a * f(x - s.b) + s.c; return yuv(kok((x) => g(x) - (s.a * s.u + s.c), -200, 200), 5); }
  if (s.kurgu === 3) return yuv(ucD((x) => Math.min(s.p * x + s.a, s.b - s.q * x), 0, 10, 10000)[1], 3);
  if (s.kurgu === 4) { const f = (x) => Math.abs(x) - s.a; let t = 0; for (let x = -100; x <= 100; x++) if (f(f(x)) === 0) t += x * x; return t; }
  const [a, b] = ucD((x) => x * x - 2 * s.p * x + s.c, s.p - s.u, s.p + s.w, (s.u + s.w) * 100); return yuv(b - a, 5);
};
S["yazili-mat-11-fonksiyon-gunluk"] = { parts: {
  0: (s) => { if (s.kurgu === 1) { let e = 100; for (let i = 0; i < s.T; i++) e -= s.a; return e; } if (s.kurgu === 2) { let k = 0; for (let i = 0; i < s.t; i++) k += s.a / s.r; return yuv(k, 6); } if (s.kurgu === 3) return yuv(kok((x) => (x * (s.L - x)) / s.k, s.L / 2, 3 * s.L), 5); if (s.kurgu === 4) { let y = 0; for (let i = 0; i < s.a; i++) y += 2 * s.u; return y; } let k = s.c; for (let i = 0; i < s.n; i++) k += s.m; return k; },
  1: (s) => { if (s.kurgu === 1) return yuv(kok((t) => 100 - s.a * s.T + s.b * t - 100, 0, 100), 6); if (s.kurgu === 2) return yuv(kok((t) => (s.a * t) / s.r - (s.a * s.m) / s.r, 0, 500), 5); if (s.kurgu === 3) return yuv(ucD((x) => (x * (s.L - x)) / s.k, 0, s.L)[1], 6); if (s.kurgu === 4) return s.a + s.w - s.a; let x = 0; while (s.m * x + s.c < s.m * s.q + s.c) x++; return x; },
  2: (s) => { if (s.kurgu === 1) return yuv(integral((x) => (x < 0 ? 0 : -s.a), 0, s.T / 2) + 100, 4); if (s.kurgu === 2) return yuv(turev((t) => (s.a * t) / s.r, 7), 5); if (s.kurgu === 3) return yuv((s.d * s.L - s.d * s.d) / s.k, 6); if (s.kurgu === 4) return yuv((2 * s.u * s.a) / (s.a + s.w + s.b - (s.a + s.w)), 6); let t = 0; for (let g = 0; g < s.c + s.m * s.n; g += 5) t += 5 * s.p; return yuv(t, 6); },
} };
module.exports = S;
