// Matematik · questions/matematik-12-polinom-tasarim.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// polinomlar katsayı katsayı çarpılır, kökler ve çözümler taramayla bulunur
const carp = (A, B) => { const C = Array(A.length + B.length - 1).fill(0); A.forEach((a, i) => B.forEach((b, j) => { C[i + j] += a * b; })); return C; };
const de = (P, x) => P.reduce((t, c, i) => t + c * x ** i, 0);
const tam = (g, a, b) => { const l = []; for (let x = a; x <= b; x++) if (g(x)) l.push(x); return l; };
S["mat-12-polinom-tasarim-kolay"] = (s) => {
  if (s.kurgu === 1) return de(carp([-s.a, 1], [s.c]), s.b) + s.r;
  if (s.kurgu === 2) return yuv((s.t * s.t - s.a * s.a) / (s.t - s.a), 5);
  if (s.kurgu === 3) return carp(carp([s.a, 1], [s.b, 1]), [s.c, 1])[0];
  if (s.kurgu === 4) return de(carp(carp([0, 1], [s.a, 1]), [s.b, 1]), s.t);
  return tam((x) => x * x - (s.b + s.c) * x + s.b * s.c === 0, -100, 200).reduce((a, b) => a + b, 0);
};
S["mat-12-polinom-tasarim-orta"] = (s) => {
  if (s.kurgu === 1) return carp([s.b, s.a, 1], [s.d, s.c, 1])[2];
  if (s.kurgu === 2) { const P = carp(carp([s.b, s.a], [s.b, s.a]), [s.b, s.a]); return P[0] + P[2]; }
  if (s.kurgu === 3) { const x = tam((x) => x + s.k === s.t, -50, 50)[0]; return de([s.b, s.a, 1], x); }
  if (s.kurgu === 4) return tam((x) => x !== s.b && (s.c * s.k) / (x - s.b) > s.c, -500, 500).length;
  return yuv(kok((x) => (x + s.a) * (x + s.b) - x * x - (s.a + s.b) * s.x - s.a * s.b, 0, 1000), 4);
};
S["mat-12-polinom-tasarim-zor"] = (s) => {
  if (s.kurgu === 1) { for (let p = -60; p <= 60; p++) for (let q = -400; q <= 400; q++) { const r = s.a ** 2 - s.a ** 3 - p * s.a ** 2 - q * s.a, g = (x) => x ** 3 + p * x * x + q * x + r; if (g(s.b) === s.b ** 2 && g(s.c) === s.c ** 2) return g(s.d); } }
  if (s.kurgu === 2) { const P = Array(s.n + 1).fill(0); P[0] = s.b; P[1] = s.a; P[s.n] += 1; for (let i = s.n; i >= 2; i--) { P[i - 2] += P[i]; P[i] = 0; } return P[0] + P[1] * s.t; }
  if (s.kurgu === 3) return +tam((x) => x ** 3 - (s.p + s.q + s.r) * x * x + (s.p * s.q + s.q * s.r + s.p * s.r) * x - s.p * s.q * s.r === 0, 1, 50).reduce((t, x) => t + 1 / x, 0).toFixed(9);
  if (s.kurgu === 4) return tam((x) => x !== s.a && Math.abs((x * x) / (x - s.a) - ((s.a + s.b) * x - s.a * s.b) / (x - s.a)) < 1e-9, -100, 400).reduce((a, b) => a + b, 0);
  const g = (x) => x ** 3 - (s.b + s.c - s.a) * x * x + 2, m = (g(s.b) - g(-s.a)) / (s.b + s.a); return tam((x) => x !== s.b && x !== -s.a && Math.abs(g(x) - g(s.b) - m * (x - s.b)) < 1e-9, -100, 100)[0];
};
const Cc = (s, t) => (s.A * t) / (t * t + s.k * s.k), Rr = (s) => { const a = s.m * s.a * (s.a + s.b); return (x) => 1 / (1 / a + 1 / x); }, Af = (s, x) => (x + 2 * s.a) * (s.A / x + 2 * s.b);
const kk = (s) => kok((k) => s.p ** 3 - (s.p + s.q + s.r) * s.p ** 2 + k * s.p - s.p * s.q * s.r, -1000, 1000);
S["yazili-mat-12-polinom-tasarim"] = { parts: {
  0: (s) => yuv([Cc(s, s.t), s.T / s.n, kk(s), s.kurgu === 4 ? Rr(s)(s.m * s.b * (s.a + s.b)) : 0, s.A / s.x + 2 * s.b][s.kurgu - 1], 4),
  1: (s) => { if (s.kurgu === 1) { let m = 0; for (let t = 0; t <= 40; t += 0.25) m = Math.max(m, Cc(s, t)); return yuv(m, 4); } if (s.kurgu === 2) return yuv(s.T / (s.n - s.k) - s.T / s.n, 4); if (s.kurgu === 3) { const k = yuv(kk(s), 3); return Math.max(...tam((x) => Math.abs(x ** 3 - (s.p + s.q + s.r) * x * x + k * x - s.p * s.q * s.r) < 1e-6, 0, 60)); } if (s.kurgu === 4) return yuv(kok((x) => Rr(s)(x) - (s.m * s.a * (s.a + s.b)) / 2, 0.001, 5000), 3); return yuv(Af(s, s.x), 4); },
  2: (s) => { if (s.kurgu === 1) return yuv(kok((t) => Cc(s, t) - Cc(s, s.t), s.k, 500), 4); if (s.kurgu === 2) return tam((x) => Math.abs(s.T / x - s.T / s.z) < 1e-9, 1, 200)[0]; if (s.kurgu === 3) return Math.abs(-1 - (s.p + s.q + s.r) - yuv(kk(s), 3) - s.p * s.q * s.r); if (s.kurgu === 4) return yuv(Rr(s)(1e9), 3); return tam((x) => x !== s.x && Math.abs(Af(s, x) - Af(s, s.x)) < 1e-9, 1, 500)[0]; },
} };
module.exports = S;
