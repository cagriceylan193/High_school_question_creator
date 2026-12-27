// Matematik · questions/matematik-11-analitik-tasarim.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// noktalar koordinatla kurulur; uzaklıklar en küçük değer aramasıyla, alanlar yamuk toplamıyla, teğet ve yansıma sayısal çözümle bulunur
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alanP = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + ((q[0] - p[0]) * (q[1] + p[1])) / 2; }, 0));
const enAz = (g, a, b) => { for (let i = 0; i < 300; i++) { const c = a + (b - a) / 3, d = b - (b - a) / 3; if (g(c) < g(d)) b = d; else a = c; } return (a + b) / 2; };
S["mat-11-analitik-temel-kolay"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => s.b + ((x - s.a) * s.q) / s.p; return (g(50) - g(10)) / 40; }
  if (s.kurgu === 2) return uz([s.a, s.b], [s.a, -s.b]);
  if (s.kurgu === 3) return alanP([[0, 0], [s.a, 0], [s.a, s.b], [0, s.b]]);
  if (s.kurgu === 4) { let m = -1e9; for (let t = 0; t < 360; t++) m = Math.max(m, s.b + s.r * Math.sin((t * Math.PI) / 180)); return yuv(m, 6); }
  let y = s.c; for (let x = 0; x < s.t; x += s.q) y += s.p; return y;
};
S["mat-11-analitik-simetri-orta"] = (s) => {
  if (s.kurgu === 1) { const c = kok((c) => s.a / c + s.b / c - 1, 0.5, 100); return yuv(alanP([[0, 0], [c, 0], [0, c]]), 5); }
  if (s.kurgu === 2) return yuv(kok((k) => alanS([s.a, s.b], [s.a + s.p, s.b + s.q], [s.a + s.k * s.p, k]), -500, 500), 5);
  if (s.kurgu === 3) return yuv(kok((x) => Math.abs(x - s.c) - Math.abs(s.a - s.c), s.c, 100), 5);
  if (s.kurgu === 4) { const g = (y) => uz([0, y], [s.a, s.r]) - s.r; return yuv(kok(g, s.r, 5 * s.r) - kok(g, -5 * s.r, s.r), 4); }
  const A = [s.a, s.b], B = [s.a + s.p, s.b + s.q]; return alanP([A, B, [B[0] - s.q, B[1] + s.p], [A[0] - s.q, A[1] + s.p]]);
};
const alanS = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
S["mat-11-analitik-tasarim-zor"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => Math.abs(x) - s.k * Math.abs(x - s.d); return yuv((kok(g, s.d, 50 * s.d) - kok(g, 0, s.d)) / 2, 4); }
  if (s.kurgu === 2) return kok((m) => (m * s.c) / Math.hypot(m, 1) - s.r, 0, 50);
  if (s.kurgu === 3) return alanP([[0, 0], [s.p, 0], [s.q, s.s], [0, s.t]]);
  if (s.kurgu === 4) { const M_ = [s.a, s.b], N = [s.a + s.k * s.p, s.b + s.k * s.q], P = (t) => [M_[0] + t * (N[0] - M_[0]), M_[1] + t * (N[1] - M_[1])], t = kok((t) => uz(P(t), M_) - s.n * s.c, 0, 1); return yuv(P(t)[0] + P(t)[1], 5); }
  // yansıma: toplam yolu en kısa yapan yükseklikte çarpma noktası c olmalı
  return yuv(kok((h) => { const x = enAz((x) => uz([0, s.p], [x, 0]) + uz([x, 0], [s.d, h]), 0, s.d); return s.c - x; }, 0.001, 200), 2);
};
S["yazili-mat-11-analitik-tasarim"] = { parts: {
  0: (s) => (s.kurgu === 1 ? uz([s.a, s.b], [s.a + 4 * s.k, s.b + 3 * s.k]) : s.kurgu === 2 ? yuv(kok((x) => (s.a + x) ** 2 + s.b ** 2 - 2 * s.a * (s.a + x) - 2 * s.b * s.b + s.d ** 2 - s.r ** 2, 0, 200), 5) : s.kurgu === 3 ? yuv(kok((x) => s.m * s.x * 0 + s.m * x + s.c - (-s.n * x + s.c + (s.m + s.n) * s.x), -10, 100), 5) : s.kurgu === 4 ? (() => { const e = 3 * s.p + 4 * s.q, A = [s.p + 3 * s.t, s.q + 4 * s.t], g = (x) => uz(A, [x, (e - 3 * x) / 4]); return yuv(g(enAz(g, -200, 200)), 4); })() : uz([s.a / 2, s.b / 2], [s.a, s.b])),
  1: (s) => { if (s.kurgu === 1) return alanP([[s.a, s.b], [s.a + 4 * s.k, s.b + 3 * s.k], [s.a - 3 * s.m, s.b + 4 * s.m]]); if (s.kurgu === 2) return yuv(Math.hypot(s.a, s.b) - s.r, 6); if (s.kurgu === 3) return s.c + (s.m + s.n) * s.x - s.n * s.x; if (s.kurgu === 4) { const e = 3 * s.p + 4 * s.q, A = [s.p + 3 * s.t, s.q + 4 * s.t], g = (x) => uz(A, [x, (e - 3 * x) / 4]); return yuv((g(enAz(g, -200, 200)) / (10 * s.w)) * 60, 4); } return yuv(3 * uz([s.a / 2, s.b / 2], [0, 0]) ** 2 - alanP([[0, 0], [s.a, 0], [s.a, s.b], [0, s.b]]), 5); },
  2: (s) => { if (s.kurgu === 1) { const A = [s.a, s.b], B = [s.a + 4 * s.k, s.b + 3 * s.k], C = [s.a - 3 * s.m, s.b + 4 * s.m], a1 = 2 * (B[0] - A[0]), b1 = 2 * (B[1] - A[1]), a2 = 2 * (C[0] - A[0]), b2 = 2 * (C[1] - A[1]), n = (P) => P[0] ** 2 + P[1] ** 2, e1 = n(B) - n(A), e2 = n(C) - n(A); return yuv((e1 * b2 - e2 * b1) / (a1 * b2 - a2 * b1), 6); } if (s.kurgu === 2) { let t = 0; for (let i = 0; i < 1000; i++) t += (6 * s.r * (i + 0.5) * s.r) / 1e6; return yuv(t, 5); } if (s.kurgu === 3) return alanP([[0, s.c], [s.x, s.m * s.x + s.c], [0, s.c + (s.m + s.n) * s.x]]); if (s.kurgu === 4) { const e = 3 * s.p + 4 * s.q, A = [s.p + 3 * s.t, s.q + 4 * s.t]; return yuv(enAz((x) => uz(A, [x, (e - 3 * x) / 4]), -200, 200), 3); } const g = (t) => uz([0, 0], [s.a * (1 - t), s.b * t]); return yuv(g(enAz(g, 0, 1)), 5); },
} };
module.exports = S;
