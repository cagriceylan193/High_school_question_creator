// Matematik · questions/matematik-11-ustel-geometri.js için bağımsız çözümler: eğriler üzerindeki noktalar koordinata
// yerleştirilir, kesişimler ikiye bölmeyle bulunur, alanlar köşelerden (ayakkabı bağı) ya da ince dilim toplamıyla ölçülür.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// g'nin [lo, hi] aralığındaki işaret değiştiren kökü
const kok = (g, lo, hi) => { let a = lo, b = hi; const s = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === s) a = m; else b = m; } return (a + b) / 2; };
const dilim = (g, p, q, n = 20000) => { let t = 0; for (let i = 0; i < n; i++) t += g(p + ((i + 0.5) * (q - p)) / n); return (t * (q - p)) / n; };
const kesis = (p, q, r, s) => { const d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]), t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d; return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]; };

S["mat-11-ustel-geometri-kolay"] = (s) => {
  const { b, c, p, d, k, n, a, h, m } = s;
  if (s.kurgu === 1) return yuv(dilim((x) => (b ** x + c) - b ** x, p, p + d), 4);
  if (s.kurgu === 2) { const Y = c * b ** (k * n); return yuv(kok((x) => c * b ** x - Y, -1, 60) - kok((x) => c * (b ** k) ** x - Y, -1, 60), 5); }
  if (s.kurgu === 3) return yuv(alan([p, 0], [p, b ** p], [p + d, b ** (p + d)], [p + d, 0]), 4);
  if (s.kurgu === 4) { let L = a; for (let t = 0; t < m * h; t++) L *= 2 ** (1 / h); return yuv(L * L, 3); }
  const A = [p, c * b ** p]; return yuv(alan(A, [-A[0], A[1]], [-A[0], -A[1]], [A[0], -A[1]]), 4);
};
S["mat-11-ustel-geometri-orta"] = (s) => {
  const { a, b, c, d, k, m, p } = s;
  if (s.kurgu === 1) { const D = b ** p * (b ** m - 1); return yuv(kok((x) => b ** (x + m) - b ** x - D, -5, 20), 5); }
  if (s.kurgu === 2) { const T = a * b ** p + 2 * p; const r = kok((x) => T - a * b ** x - 2 * x, 0, 20); return yuv(2 * r, 5); }
  if (s.kurgu === 3) { const R = (b ** (p + k) * (p + k)) / (b ** p * p); const alanO = (x) => alan([0, 0], [x, 0], [x, b ** x], [0, b ** x]); return yuv(kok((t) => alanO(t + k) / alanO(t) - R, 0.01, 60), 5); }
  if (s.kurgu === 4) { const f = (x) => a * b ** x, D = (a * b ** p * (b - 1) ** 2) / 2; return yuv(kok((t) => (f(t) + f(t + 2)) / 2 - f(t + 1) - D, -5, 20), 5); }
  // yatay aralık d olacak biçimde m aranır: y = 7 doğrusunun iki eğriyi kestiği apsislerin farkı
  const ap = (k0) => kok((x) => k0 * b ** x - 7, -40, 40);
  return yuv(kok((M) => ap(c) - ap(M) - d, c, c * b ** d * 3), 4);
};
S["mat-11-ustel-geometri-zor"] = (s) => {
  const { a, b, p, d, h, g, k, r } = s;
  if (s.kurgu === 1) { const A = [p, b ** p], B = [p + d, b ** (p + d)]; return yuv(kesis(A, [p + d, 0], [p, 0], B)[1], 12); }
  if (s.kurgu === 2) { const A = [p, a * b ** p], B = [p + d, a * b ** (p + d)]; const K0 = kesis(A, B, [0, 0], [1, 0]); return yuv(alan(A, K0, [p, 0]), 12); }
  if (s.kurgu === 3) { const q = p + d, h1 = b ** p, h2 = h * b ** q * b ** -q; return yuv(dilim((x) => Math.max(x < p ? h1 : 0, x < q ? h2 : 0), 0, q, 1000 * q), 4); }
  if (s.kurgu === 4) { const ic = (t) => a * 2 ** (t / h), dis = (t) => a * 2 ** k * 2 ** (t / g); const t = kok((x) => ic(x) - dis(x), 0, 1000); return yuv(ic(t) ** 2, 2); }
  const A0 = (t) => a * b ** t, D0 = (t) => a * (b * r) ** t;
  const t = kok((x) => D0(x) / A0(x) - 1 - (r ** p - 1), 0, 10);
  const T = Math.round(t * 1e6) / 1e6;
  return yuv(alan([T, A0(T)], [T + 1, A0(T + 1)], [T + 1, D0(T + 1)], [T, D0(T)]), 4);
};
S["yazili-mat-11-ustel-geometri"] = { parts: {
  0: (s) => [
    () => { let t = 0; for (let i = 0; i < s.n; i++) t += s.a * s.b ** (s.p + i); return t; },
    () => s.a * s.b ** s.p,
    () => s.a * s.b ** Math.abs(-s.p),
    () => 6 * Math.hypot(s.s * 2 ** s.n * Math.cos(Math.PI / 3), s.s * 2 ** s.n * Math.sin(Math.PI / 3)),
    () => yuv(kok((x) => s.a * s.b ** s.r - s.a * s.b ** x, 0, 30), 5),
  ][s.kurgu - 1](),
  1: (s) => [
    () => { let t = 0; for (let i = 0; i < s.n; i++) t += s.a * s.b ** (s.p + i + 1); return t; },
    () => { const B = s.a * s.b ** s.p; return yuv(alan([0, s.a], [s.p, B], [s.p + s.d, B], [s.d, s.a]), 5); },
    () => { const y = s.a * s.b ** s.m, x = kok((t) => s.a * s.b ** t - y, -0.5, 20); return yuv(2 * x, 5); },
    () => { const L = s.s * 2 ** s.n, P = [0, 1, 2, 3, 4, 5].map((i) => [L * Math.cos((i * Math.PI) / 3), L * Math.sin((i * Math.PI) / 3)]); return yuv(alan(...P) / Math.sqrt(3), 4); },
    () => { const y = s.a * s.b ** s.r - s.a * s.b ** 2; return yuv(alan([0, 0], [2, 0], [2, y], [0, y]), 5); },
  ][s.kurgu - 1](),
  2: (s) => [
    () => { let t = 0; for (let i = 0; i < s.n; i++) t += s.a * s.b ** (s.p + i + 1) - s.a * s.b ** (s.p + i); return t; },
    () => { const f = (x) => s.a * s.b ** x; return yuv(f(s.d) / f(0) === s.b ** s.d ? kok((M) => M * s.b ** (s.p + s.d) - f(s.p), 0, 10 * s.a) : NaN, 12); },
    () => { const Y = s.a * s.b ** s.p, y = s.a * s.b ** s.m; return yuv(alan([-s.p, Y], [s.p, Y], [s.m, y], [-s.m, y]), 5); },
    () => { let t = 0; while (6 * s.s * 2 ** (t / s.h) < 6 * s.s * 2 ** s.m - 1e-9) t++; return t; },
    () => { let en = 0; for (let w = 1; w < s.r; w++) en = Math.max(en, w * (s.a * s.b ** s.r - s.a * s.b ** w)); return en; },
  ][s.kurgu - 1](),
} };
module.exports = S;
