// Matematik · questions/matematik-11-veri-duzenek.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// en küçük kareler toplamları ve en büyük hatalar üçlü aramayla küçültülür; eksik artıklar tüm olasılıklar denenerek bulunur
const uclu = (g, a, b) => { for (let i = 0; i < 300; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (g(p) < g(q)) b = q; else a = p; } return (a + b) / 2; };
const UP = [[4, -5, 1], [-4, 5, -1], [-4, -3, 1], [4, 3, -1], [8, -6, 1], [-8, -2, 1], [8, 2, -1], [4, -9, 2], [-4, -7, 2], [4, 7, -2], [-4, 1, 0], [4, -1, 0], [8, -2, 0]];
const egim = (X, Y) => { const n = X.length, a = X.reduce((t, x) => t + x, 0) / n, b = Y.reduce((t, x) => t + x, 0) / n; let p = 0, q = 0; X.forEach((x, i) => { p += (x - a) * (Y[i] - b); q += (x - a) ** 2; }); return p / q; };
S["mat-11-veri-duzenek-kolay"] = (s) => {
  if (s.kurgu === 1) { const z = [0.4, -0.45, 0.3, -0.35, 0.45, -0.3, 0.4, -0.4, 0.35, -0.45]; z[s.x - 1] = s.x > 5 ? -3 : 3.2; let m = 0; z.forEach((e, i) => { if (Math.abs(e) > Math.abs(z[m])) m = i; }); return (m + 1) * s.d; }
  if (s.kurgu === 2) return [s.a, s.b, s.c].reduce((t, x) => t + s.m * x + s.n, 0);
  if (s.kurgu === 3) { let a = 1e9, b = -1e9; for (let x = s.a; x <= s.a + s.d; x++) { const y = s.m * x + s.n; a = Math.min(a, y); b = Math.max(b, y); } return b - a; }
  if (s.kurgu === 4) { const Y = [s.a, s.b, s.c, s.d, s.e, s.g].filter((y, i) => i + 1 > 3); return yuv(Y.reduce((t, y) => t + y, 0) / Y.length, 5); }
  { let y = s.L - s.m * s.t; for (let i = 0; i < s.t; i++) y += s.m; return y; }
};
S["mat-11-veri-duzenek-orta"] = (s) => {
  if (s.kurgu === 1) { const k = kok((t) => t / s.x - s.w, 0, 1e5); return yuv(k / s.z, 4); }
  if (s.kurgu === 2) { let y = s.a; for (let i = 0; i < s.n; i++) y *= s.r; return y; }
  if (s.kurgu === 3) { const r = s.z === 1 ? s.e : -s.e; return yuv(kok((y) => y - (s.m * s.x + s.n) - r, -99, 999), 5); }
  if (s.kurgu === 4) { let T = s.a; for (let i = 0; i < 6 * s.j; i++) T += (s.q * s.n) / (6 * s.n); return yuv(T, 5); }
  return yuv(kok((m) => m * s.X + s.n - (s.m * s.X + s.n), 0, 999), 5);
};
S["mat-11-veri-duzenek-zor"] = (s) => {
  if (s.kurgu === 1) { for (let p = -90; p <= 90; p++) for (let q = -90; q <= 90; q++) if (s.a + s.b + s.c + p + q === 0 && s.a + 2 * s.b + 3 * s.c + 4 * p + 5 * q === 0) return q; }
  if (s.kurgu === 2) { const y1 = s.a * s.p ** s.k, y2 = s.a * (s.p * s.t) ** s.k, k = Math.log(y2 / y1) / Math.log(s.t), a = y1 / s.p ** k; return yuv(a * (s.p * s.t * s.t) ** k, 3); }
  if (s.kurgu === 3) { const Y = [s.a, s.b, s.c, s.d].map((e, i) => [i + 1, s.m * (i + 1) + e]); return yuv(uclu((b) => Math.max(...Y.map(([x, y]) => Math.abs(y - s.m * x - b))), -50, 50), 3); }
  if (s.kurgu === 4) { const X = [1, 2, 3, 4, 5].map((i) => i * s.d), Y = X.map((x, i) => s.m * x + 7 + [1, -2, 0, 2, -1][i]); return yuv(s.m - egim(X, Y) + egim(X, Y.map((y, i) => y + (i + 1 === s.j ? 10 * s.e * s.d : 0))), 5); }
  { const [p, q, g] = UP[s.i - 1], D = [[1, s.a + p], [2, 4 * s.a + q], [4, 16 * s.a + g]]; return yuv(uclu((a) => D.reduce((t, [x, y]) => t + (y - a * x * x) ** 2, 0), -50, 50), 4); }
};
S["yazili-mat-11-veri-duzenek"] = { parts: (() => {
  const A = (s) => [[s.a, s.a - s.p], [s.b, s.b - s.q], [s.c, s.c + s.r]], B = (s) => [[s.a, s.a + s.t], [s.b, s.b - s.w], [s.c, s.c + s.z]], KT = (l) => l.reduce((t, [y, z]) => t + (y - z) ** 2, 0);
  return {
    0: (s) => yuv([() => s.x / 10 + 1, () => s.m * s.x + s.n, () => s.k * s.x - s.c, () => (60 * s.x) / s.h + s.n, () => KT(A(s))][s.kurgu - 1](), 4),
    1: (s) => yuv([() => kok((x) => x / 10 + 1 - (s.z / 10 + 1), 0, 999), () => kok((x) => s.m * x + s.n - (s.m * s.z + s.n), 0, 999), () => kok((x) => s.k * x - s.c - (s.k * s.z - s.c), 0, 999), () => kok((x) => x / s.h - (60 * s.z) / s.h, 0, 99999), () => Math.min(KT(A(s)), KT(B(s)))][s.kurgu - 1](), 3),
    2: (s) => yuv([() => s.x / 10 + 1 + s.e / 10 - (s.x / 10 + 1), () => (s.m * 40 + s.n) / 6 - (s.m * 10 + s.n) / 6, () => { let g = 0; while (s.k * g < s.k * s.g) g++; return g; }, () => { const d = 600 / s.h; return 600 / (d / 60); }, () => kok((c) => A(s).reduce((t, [y, z]) => t + y - (z + c), 0), -50, 50)][s.kurgu - 1](), 9),
  };
})() };
module.exports = S;
