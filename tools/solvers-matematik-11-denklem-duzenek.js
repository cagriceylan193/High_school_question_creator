// Matematik · questions/matematik-11-denklem-duzenek.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// kökler ikiye bölmeyle ya da denenerek bulunur, geometrik koşullar koordinatla kurulur, toplamlar sayılarak alınır
const ME = [[7, 24], [8, 15], [20, 21], [5, 12], [3, 4], [9, 40], [12, 35], [28, 45]];
const DD = [[9, 8], [25, 18], [32, 25], [49, 32], [50, 49], [72, 49], [81, 50], [98, 81]];
const KK = (S, P) => { const g = (x) => x * x - S * x + P; return [kok(g, S / 2 - 1e3, S / 2), kok(g, S / 2, S / 2 + 1e3)]; };
S["mat-11-denklem-duzenek-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => s.a * x - s.b, 0.0001, 999), 9);
  if (s.kurgu === 2) return yuv(kok((r) => (s.j * Math.PI * r * r) / (2 * Math.PI * r) - s.k, 0.01, 999), 5);
  if (s.kurgu === 3) { let t = 0; for (let x = -100; x <= 100; x++) if (x * (x - s.a) === s.b * (x - s.a)) t += x; return t; }
  if (s.kurgu === 4) { const T = s.k * s.h * s.h; return yuv(kok((x) => s.k * x * x - T, 0, 99) - kok((x) => s.k * x * x - T, -99, 0), 5); }
  { for (let c = -999; c < 9999; c++) if (s.p * s.p - (s.p + s.q) * s.p + c === 0) return c; }
};
S["mat-11-denklem-duzenek-orta"] = (s) => {
  if (s.kurgu === 1) { for (let N = 1; N < 5000; N++) { const n = Math.floor(Math.sqrt(N - s.r)); if (N > s.r && n * n + s.r === N && (n + 1) ** 2 - (2 * s.n + 1 - s.r) === N) return N; } }
  if (s.kurgu === 2) { const [p, q] = ME[s.i - 1].map((x) => x * s.k), L = Math.hypot(p, q); return yuv(kok((x) => Math.hypot(p + x, q - x) - L, 1e-3, q), 4); }
  if (s.kurgu === 3) { const [a, b] = KK(s.p + s.q, s.p * s.q); return yuv(1 / (a * a) + 1 / (b * b), 9); }
  if (s.kurgu === 4) { const S1 = 2 * s.p + s.d; return yuv(kok((c) => Math.sqrt(Math.max(0, S1 * S1 - 4 * c)) - s.d, 0, (S1 * S1) / 4), 4); }
  { let t = 0; for (let x = -100; x <= 100; x++) if (x * x - (2 * s.a + s.d) * x + s.a * (s.a + s.d) <= 0) t += x; return t; }
};
S["mat-11-denklem-duzenek-zor"] = (s) => {
  if (s.kurgu === 1) { const x = kok((x) => x * x - s.k * x - s.c, 0, 999); return yuv(x ** 3 - (s.c / x) ** 3, 3); }
  if (s.kurgu === 2) { const [p, q] = DD[s.i - 1].map((x) => x * s.k); return yuv(kok((r) => Math.hypot(p - 2 * r, q - 2 * r) - 2 * r, 0, q / 2), 5); }
  if (s.kurgu === 3) { const [a, b] = KK(s.S, s.P); return yuv(a ** 4 + b ** 4, 2); }
  if (s.kurgu === 4) { let r = 0; for (let n = 1; n < 3000; n++) { const K2 = n * n + (2 * s.m + 1) * n, k = Math.round(Math.sqrt(K2)); if (k * k === K2) r = n; } return r; }
  { const [a, b] = KK(s.q - s.p, -s.p * s.q); return yuv(Math.abs(a * b * b - b * a * a) / 2, 4); }
};
S["yazili-mat-11-denklem-duzenek"] = { parts: (() => {
  const A = (s, x) => (s.a - 2 * x) * (s.b - 2 * x), sihir = (s, x) => (x + 2 * s.a) * x + s.a * s.a, buyu = (N, x) => { for (let i = 0; i < 2; i++) N += (N * x) / 100; return N; };
  return {
    0: (s) => yuv([() => A(s, s.t), () => Math.sqrt(sihir(s, s.x)), () => 0.4 * s.j * s.x * (0.3 * s.j * s.x), () => (s.d * s.d) / s.k + s.c, () => buyu(s.P, s.x)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => kok((x) => A(s, x) - A(s, s.z), 0, s.a / 2), () => Math.sqrt(sihir(s, 7)) - 7, () => kok((x) => 0.4 * s.j * x * 0.3 * s.j * x - 0.12 * s.j * s.j * s.z * s.z, 0, 99), () => kok((d) => (d * d) / s.k - (s.z * s.z) / s.k, 0, 99), () => kok((x) => buyu(s.P, x) - buyu(s.P, s.z), 0, 99)][s.kurgu - 1](), 4),
    2: (s) => yuv([() => 2 * s.t * s.b + 2 * s.t * (s.a - 2 * s.t), () => kok((x) => sihir(s, x) - (s.z + s.a) ** 2, 0, 999), () => Math.hypot(0.4 * s.j * s.x, 0.3 * s.j * s.x), () => ((s.d + 2) ** 2) / s.k - (s.d * s.d) / s.k, () => (100 * (buyu(s.P, s.x) - s.P)) / s.P][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
