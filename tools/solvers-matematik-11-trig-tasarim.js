// Matematik · questions/matematik-11-trig-tasarim.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// üçgenler koordinatla kurulup ölçülür; kökler ve titreşimler sayılarak, açılar ikiye bölmeyle bulunur
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29]];
const T60 = [[3, 8], [5, 8], [5, 21], [16, 21], [7, 15], [8, 15], [7, 40], [33, 40], [9, 24], [15, 24], [6, 16], [10, 16]];
const T120 = [[3, 5], [7, 8], [5, 16], [6, 10], [9, 15], [11, 24], [7, 33], [14, 16], [12, 20], [15, 25], [10, 32], [13, 35]];
const HR = [[13, 14, 15], [10, 13, 13], [9, 10, 17], [7, 15, 20], [10, 17, 21], [11, 13, 20], [13, 20, 21], [17, 25, 28], [13, 13, 24], [15, 28, 41], [17, 17, 16], [25, 25, 14], [12, 17, 25], [20, 21, 29]];
const D = Math.PI / 180, uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ucgen = (a, b, t) => uz([a, 0], [b * Math.cos(t * D), b * Math.sin(t * D)]); // iki kenar ve aradaki açı → üçüncü kenar
const alan3 = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * c), h = Math.sqrt(a * a - x * x); return (c * h) / 2; };
S["mat-11-trig-tasarim-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(((s.h * 60 + s.m) / 720) * 360, 6);
  if (s.kurgu === 2) { const [p, , r] = U[s.i - 1], A = kok((t) => Math.sin(t * D) - p / r, 0, 90); return yuv(s.k * r * Math.sin(A * D), 4); }
  if (s.kurgu === 3) { const g = (x) => Math.sin(s.a * s.n * x * D); for (let P = 0.5; P <= 720; P += 0.5) if ([7, 19.3, 41.7].every((x) => Math.abs(g(x + P) - g(x)) < 1e-9)) return P; }
  if (s.kurgu === 4) return yuv(kok((x) => Math.cos((180 - x) * D) + Math.sin(s.t * D), 0, 90), 4);
  const [a, b, c] = HR[s.i - 1].map((t) => t * s.k), A = alan3(a, b, c); return yuv(kok((h) => (c * h) / 2 - A, 0, 999), 4);
};
S["mat-11-trig-tasarim-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(ucgen(s.k * T60[s.i - 1][0], s.k * T60[s.i - 1][1], 60), 4);
  if (s.kurgu === 2) { const [p, , r] = U[s.i - 1], A = Math.asin(p / r), R = (s.n * r) / 2; return yuv(uz([R, 0], [R * Math.cos(2 * A), R * Math.sin(2 * A)]), 4); } // merkez açı 2A
  if (s.kurgu === 3) { const x = kok((x) => Math.tan(x) - s.c, 0, 1.57); return (s.a * Math.cos(x) + s.b * Math.sin(x)) / (s.b * Math.cos(x) + s.a * Math.sin(x)); }
  if (s.kurgu === 4) { const Q = [s.b * Math.cos(s.t * D), s.b * Math.sin(s.t * D)]; return yuv(Math.abs(s.a * Q[1]) / 2, 4); }
  const [, q, r] = U[s.i - 1], A = kok((t) => Math.cos(t) - q / r, 0, Math.PI / 2); return yuv(s.k * q * Math.tan(A), 4);
};
S["mat-11-trig-tasarim-zor"] = (s) => {
  if (s.kurgu === 1) { const [a, b, c] = HR[s.i - 1].map((t) => t * s.k), x = (a * a + c * c - b * b) / (2 * c), C = [x, Math.sqrt(a * a - x * x)]; // açıortayların kesiştiği nokta
    const t1 = Math.atan2(C[1], C[0]) / 2, t2 = Math.atan2(C[1], c - C[0]) / 2; return yuv(kok((h) => h / Math.tan(t1) + h / Math.tan(t2) - c, 0, 999), 4); }
  if (s.kurgu === 2) { const [a, b] = T120[s.i - 1], N = (d, t) => [d * Math.sin(t * D), d * Math.cos(t * D)]; return yuv(uz(N(s.k * a, s.g), N(s.k * b, s.g + 120)), 4); }
  if (s.kurgu === 3) { const c = s.t % 2 ? 0.75 : 0.25, L = 2 * s.n + s.t, g = (x) => Math.sin(x) ** 2 - c; let n = 0; const N = L * 997; for (let i = 0; i < N; i++) if (g((i * Math.PI) / 997) * g(((i + 1) * Math.PI) / 997) < 0) n++; return n; }
  if (s.kurgu === 4) { const [p, q] = U[s.i - 1], A = Math.atan(p / q); return yuv(kok((H) => H / Math.tan(A) - H - s.k * q, 0, 1e4), 3); }
  const [p, q, r] = U[s.i - 1], A = Math.acos((q * q - p * p) / (r * r)); return yuv(ucgen(s.k * r, s.k * r, A / D), 4);
};
const kule = (s) => { const [p, q] = U[s.i - 1], b = Math.atan(p / q), L = s.k * (p + q), x = kok((x) => x * Math.tan(45 * D) - (L - x) * Math.tan(b), 0, L); return { H: x, B: L - x, b }; };
const par = (s) => { const [p, , r] = U[s.i - 1], A = Math.asin(p / r), d = s.a * r; return { D: [d * Math.cos(A), d * Math.sin(A)], B: [s.b, 0] }; };
const nab = (s) => (t) => s.m + s.g * Math.sin(s.w * t * D);
S["yazili-mat-11-trig-tasarim"] = { parts: {
  0: (s) => yuv([() => 1000 * kok((t) => 360 * s.F * t - 360, 0, 1), () => ucgen(s.k * T120[s.i - 1][0], s.k * T120[s.i - 1][1], 120), () => kule(s).H, () => par(s).D[1], () => { const g = nab(s); return g(enBuyuk(g, 0, 1)); }][s.kurgu - 1](), 4),
  1: (s) => yuv([() => { let n = 0, t = 0; const T = 1 / s.F; while (t + T <= s.s + 1e-6) { t += T; n++; } return n; }, () => { const [a, b] = T120[s.i - 1].map((t) => t * s.k); return 3 * (a + b + ucgen(a, b, 120)); }, () => kule(s).B, () => s.b * par(s).D[1], () => 60 / (360 / s.w)][s.kurgu - 1](), 4),
  2: (s) => [() => yuv(s.A * Math.sin(((360 * s.F) / (12 * s.F)) * D), 6), () => { const [a, b] = T120[s.i - 1], c = ucgen(a, b, 120); return (a * a + c * c - b * b) / (2 * a * c); }, () => Math.sin(kule(s).b), () => { const t = par(s); return yuv(uz(t.B, t.D) ** 2, 3); }, () => yuv(nab(s)(210 / s.w), 6)][s.kurgu - 1](),
} };
module.exports = S;
