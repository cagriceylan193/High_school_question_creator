// Matematik · questions/matematik-11-dortgen-parca.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// şekiller koordinatlarla kurulur; uzunluk, açı ve alanlar ölçülür, sayılar aranarak bulunur
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const ac = (V, P, Q) => { const a = Math.atan2(P[1] - V[1], P[0] - V[0]) - Math.atan2(Q[1] - V[1], Q[0] - V[0]); const d = Math.abs((a * 180) / Math.PI) % 360; return d > 180 ? 360 - d : d; };
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const cevre = (P) => P.reduce((t, p, i) => t + uz(p, P[(i + 1) % P.length]), 0);
const kes = (A, B, C, D) => { const d = (B[0] - A[0]) * (D[1] - C[1]) - (B[1] - A[1]) * (D[0] - C[0]), t = ((C[0] - A[0]) * (D[1] - C[1]) - (C[1] - A[1]) * (D[0] - C[0])) / d; return [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]; };
const duz = (n) => Array.from({ length: n }, (_, i) => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)]);
S["mat-11-dortgen-parca-kolay"] = (s) => {
  if (s.kurgu === 1) return cevre([[-s.w, -s.w], [s.a + s.w, -s.w], [s.a + s.w, s.b + s.w], [-s.w, s.b + s.w]]);
  if (s.kurgu === 2) return yuv(kok((x) => x + (x + s.d) - 180, 0, 180), 4);
  if (s.kurgu === 3) { for (let n = 3; n < 100; n++) { const P = duz(n); let t = 0; for (let i = 0; i < n; i++) t += ac(P[i], P[(i + 1) % n], P[(i + n - 1) % n]); if (Math.abs(t - 180 * (s.n - 2)) < 1e-4) return n; } }
  if (s.kurgu === 4) { const h = Math.tan((s.a * Math.PI) / 180); return yuv(ac([0.5, h / 2], [1, 0], [1, h]), 4); }
  return yuv(cevre([[0, 0], [s.c + 2 * s.x, 0], [s.c + s.x, s.h], [s.x, s.h]]), 4);
};
S["mat-11-dortgen-parca-orta"] = (s) => {
  if (s.kurgu === 1) { const e = kok((e) => ac([1, 0], [0, 0], [e, e]) - s.a, 0.001, 0.999); return yuv(ac([e, e], [0, 0], [0, 1]), 3); }
  if (s.kurgu === 2) { const b = kok((b) => { const a = (3 * b) / 2; return 2 * (2 * a + a + b) - 22 * s.t; }, 0, 1000); return yuv(1.5 * b * b, 3); }
  if (s.kurgu === 3) { // A açısı taranır: D ve C aynı yükseklikte, açılar toplamı 90°
    const t = kok((t) => s.p * Math.sin(t) - s.q * Math.sin(Math.PI / 2 - t), 0, Math.PI / 2); return yuv(s.p * Math.cos(t) + s.c + s.q * Math.cos(Math.PI / 2 - t), 4); }
  if (s.kurgu === 4) { const g = 12 * s.k, A = [0, 0], B = [g, 0], C = [g + 2, 1], D = [2, 1], E = [g / 2, 0]; return yuv(alan([A, E, kes(A, C, D, E)]), 4); }
  for (let n = 3; n < 200; n++) { const P = duz(n), i = ac(P[1], P[0], P[2]); if (Math.abs(i - s.k * (180 - i)) < 1e-6) return n; }
};
S["mat-11-dortgen-parca-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => s.a * (1 - x / s.h) - x, 0, s.h), 5);
  if (s.kurgu === 2) { const D = [0, 0], A = [s.b, 0], E = [s.q, s.p]; return yuv((2 * alan([A, D, E])) / uz(D, E), 5); }
  if (s.kurgu === 3) { const m = (Math.max(0, s.b * s.b - s.c * s.c) + Math.min(s.a * s.a, s.b * s.b)) / 2, OA = Math.sqrt(s.a * s.a - m), OC = Math.sqrt(s.b * s.b - m), OD = Math.sqrt(s.c * s.c - OC * OC); return yuv(Math.hypot(OA, OD), 4); }
  if (s.kurgu === 4) { for (let n = 5; n < 100; n++) { const P = duz(n), K = kes(P[0], P[1], P[2], P[3]); if (Math.abs(ac(K, P[1], P[2]) - (180 - 720 / s.n)) < 1e-5) return n; } }
  const S1 = (s.w * s.x) / 2, S2 = ((s.h - s.x) * (s.w - s.z)) / 2, S3 = (s.h * s.z) / 2; // eni 1 alınır: |BE| = 2·S1, yükseklik T aranır
  const T = kok((T) => ((T - 2 * S1) * (1 - (2 * S3) / T)) / 2 - S2, Math.max(2 * S1, 2 * S3), 5000);
  return yuv(T - S1 - S2 - S3, 3);
};
S["yazili-mat-11-dortgen-parca"] = { parts: {
  0: (s) => { if (s.kurgu === 1) { let t = 5; for (let i = 2; i <= s.n; i++) t += 5 - 2; return t; } if (s.kurgu === 2) return yuv(2 * kok((q) => Math.hypot(s.p, q) - s.l, 0, s.l), 4); if (s.kurgu === 3) return alan([[0, 0], [0, s.a], [s.a / 2, s.a / 2]]); if (s.kurgu === 4) return yuv(kok((x) => Math.hypot(x, 0.75 * x) - 5 * s.k, 0, 1000), 4); return yuv(uz([0, 0], [s.w, s.h]), 4); },
  1: (s) => { if (s.kurgu === 1) { let t = 5, n = 1; while (t < 3 * s.m + 2) { t += 3; n++; } return n; } if (s.kurgu === 2) { const q = kok((q) => Math.hypot(s.p, q) - s.l, 0, s.l); return yuv(alan([[-s.p, 0], [0, q], [s.p, 0], [0, -q]]), 3); } if (s.kurgu === 3) { const b = s.a / 4; return alan([[2 * b, 2 * b], [3 * b, 3 * b], [4 * b, 2 * b], [3 * b, b]]); } if (s.kurgu === 4) { const x = kok((x) => Math.hypot(x, 0.75 * x) - 5 * s.k, 0, 1000); return yuv(0.75 * x * x, 3); } return yuv(uz([0, 0], kes([0, 0], [s.w, s.h], [s.w, 0], [0, s.h])), 4); },
  2: (s) => { if (s.kurgu === 1) { let t = 5; for (let i = 2; i <= s.n; i++) t += 3; return yuv((t * s.a) / 100, 4); } if (s.kurgu === 2) return yuv(2 * kok((x) => Math.hypot(s.q, x) - s.l, 0, s.l) - 2 * kok((x) => Math.hypot(s.p, x) - s.l, 0, s.l), 4); if (s.kurgu === 3) { const b = s.a / 4; return alan([[0, 0], [b, b], [3 * b, b], [2 * b, 0]]) + alan([[4 * b, 4 * b], [4 * b, 2 * b], [3 * b, 3 * b]]); } if (s.kurgu === 4) { const g = (d) => { const x = kok((x) => Math.hypot(x, 0.75 * x) - d, 0, 1000); return 0.75 * x * x; }; return yuv(g(5 * s.k * s.n) / g(5 * s.k), 4); } let t = 0; for (let i = 0; i < 2 * s.n; i++) t += Math.hypot(s.w, s.h); return yuv(t / 100, 4); },
} };
module.exports = S;
