// Matematik · questions/matematik-12-cember-konum.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// açılar koordinatlarla ölçülür, alanlar şerit toplamıyla, uzunluklar sayısal çözümle bulunur
const R2D = 180 / Math.PI, n = (t, r = 1) => [r * Math.cos(t / R2D), r * Math.sin(t / R2D)];
const aci = (V, A, B) => { const a = Math.atan2(A[1] - V[1], A[0] - V[0]) - Math.atan2(B[1] - V[1], B[0] - V[0]), d = Math.abs(a * R2D) % 360; return d > 180 ? 360 - d : d; };
const kes = (A, B, C, D) => { const d = (B[0] - A[0]) * (D[1] - C[1]) - (B[1] - A[1]) * (D[0] - C[0]), t = ((C[0] - A[0]) * (D[1] - C[1]) - (C[1] - A[1]) * (D[0] - C[0])) / d; return [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]; };
const DA = (r) => integral((x) => 6 * x, 0, r); // π = 3 ile daire alanı (halka toplamı)
S["mat-12-cember-konum-kolay"] = (s) => {
  if (s.kurgu === 1) { const B = 10, D = 10 + 2 * s.a; return yuv(aci(n((B + D) / 2), n(B), n(D)), 5); }
  if (s.kurgu === 2) { const g = aci(n(100), n(270 - s.q), n(270 + s.q)); return yuv(kok((x) => s.k * x + s.p - g, -100, 200), 4); }
  if (s.kurgu === 3) { const [A, B, C, D] = [n(s.p), n(0), n(300), n(300 - s.q)], K = kes(A, C, B, D); return yuv(aci(K, A, B), 5); }
  if (s.kurgu === 4) return yuv(DA(kok((r) => 6 * r - 6 * s.r, 0, 1000)), 4);
  return yuv(s.k * kok((x) => s.k * x - s.a - s.m * x - s.b, -100, 100) - s.a, 4);
};
S["mat-12-cember-konum-orta"] = (s) => {
  if (s.kurgu === 1) { const A = n(270), B = n(270 + 2 * s.a), C = n(270 + 2 * s.a + 2 * s.b); return yuv(aci(B, A, C), 5); }
  if (s.kurgu === 2) { const [A, B, C, D] = [n(180 - s.q / 2), n(s.p / 2), n(180 + s.q / 2), n(-s.p / 2)], P = kes(A, B, C, D); return yuv(aci(P, A, C), 5); }
  if (s.kurgu === 3) return yuv(DA(s.r) / 4 - integral((x) => s.r - x, 0, s.r), 4);
  if (s.kurgu === 4) return yuv(2 * (DA(s.a) / 4 - integral((x) => s.a - x, 0, s.a)), 4);
  return yuv(kok((x) => x * 6 * s.r - s.n * 6 * s.R, 0, 5000), 4);
};
S["mat-12-cember-konum-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((r) => Math.hypot(s.w, s.h - r) - r, 0, 500), 4);
  if (s.kurgu === 2) { const c = kok((t) => s.d * Math.cos(t) - (s.R - s.r), 0, Math.PI); return yuv(Math.hypot(s.d + (s.r - s.R) * Math.cos(c), (s.r - s.R) * Math.sin(c)), 5); }
  if (s.kurgu === 3) return yuv(DA(s.a / 2) / 2 + DA(s.b / 2) / 2 + integral((x) => s.b * (1 - x / s.a), 0, s.a) - DA(Math.hypot(s.a, s.b) / 2) / 2, 4);
  if (s.kurgu === 4) { const T = n(90 + s.p), P = [-1 / Math.sin(s.p / R2D), 0]; return yuv(aci([1, 0], T, P), 5); }
  let t = 0; for (let i = 0; i < 4; i++) t += s.a + integral(() => s.r, 0, 1.5); return yuv(t, 5);
};
S["yazili-mat-12-cember-konum"] = { parts: {
  0: (s) => (s.kurgu === 1 ? yuv(integral((x) => 6 * x, s.r, s.r + s.w), 4) : s.kurgu === 2 ? yuv(kok((c) => 2 * c + 2 * s.a - 360, 0, 360), 5) : s.kurgu === 3 ? yuv(DA(s.n * s.w), 4) : s.kurgu === 4 ? yuv(2 * s.r * s.h + DA(s.r) / 2, 4) : yuv(kok((b) => Math.hypot(s.a, b) - s.d, 0, 500), 5)),
  1: (s) => { if (s.kurgu === 1) return yuv(integral(() => s.r + s.w / 2, 0, 6), 5); if (s.kurgu === 2) return yuv(kok((c) => 2 * c + 2 * s.b - 360, 0, 360), 5); if (s.kurgu === 3) return yuv(integral((x) => 6 * x, (s.j - 1) * s.w, s.j * s.w), 4); if (s.kurgu === 4) return yuv(2 * s.r + s.h + s.h + integral(() => s.r, 0, 3), 5); return yuv(s.a * kok((b) => Math.hypot(s.a, b) - s.d, 0, 500), 4); },
  2: (s) => { if (s.kurgu === 1) return yuv(integral(() => s.r + s.w / 2, 0, 6) / s.v0, 5); if (s.kurgu === 2) return yuv(kok((t) => aci(n(180), n(-t / 2), n(t / 2)) - s.a, 0, 359), 4); if (s.kurgu === 3) { let k = 0; for (let i = 1; i <= s.n; i++) k += 2 * i - 1; return 1 / k; } if (s.kurgu === 4) return yuv(10 * s.c * (2 * s.r * s.h + DA(s.r) / 2), 3); return yuv(DA(s.d / 2) - s.a * kok((b) => Math.hypot(s.a, b) - s.d, 0, 500), 3); },
} };
module.exports = S;
