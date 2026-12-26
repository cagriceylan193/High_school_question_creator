// Matematik · questions/matematik-12-kati-proje.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// hacimler kesit alanlarının sayısal toplamıyla, yüzeyler ince şeritlerle; π yerine 3
const hac = (kesit, h, d = 3, n = 2000) => yuv(integral(kesit, 0, h, n), d);
const D = (r) => 3 * r * r, C = (r) => 6 * r;
const kure = (r) => hac((x) => 3 * (r * r - (x - r) ** 2), 2 * r);
const koni = (r, h) => hac((x) => D((r * x) / h), h);
S["mat-12-kati-temel-kolay"] = (s) => {
  if (s.kurgu === 1) return hac((x) => ((s.b * x) / s.h) * s.L, s.h, 1);
  if (s.kurgu === 2) return hac(() => C(s.r), s.h, 1);
  if (s.kurgu === 3) return hac(() => C(s.r), 2 * s.r, 1);
  if (s.kurgu === 4) { const l = Math.hypot(s.r, s.h); return hac((x) => C((s.r * x) / l), l, 2); }
  let t = 0; for (let i = 0; i < s.n; i++) t += s.a + s.a + s.h; return t;
};
S["mat-12-kati-uygulama"] = (s) => {
  if (s.kurgu === 1) return hac((x) => ((3 * x) * s.L), s.r, 2);
  if (s.kurgu === 2) { let t = 0; for (let i = 0; i < s.k; i++) for (let j = 0; j < s.k; j++) for (let m = 0; m < s.k; m++) t += s.V; return t; }
  if (s.kurgu === 3) { const r = kok((r) => C(r) - 6 * s.r, 0, 100); return hac(() => D(r), s.b, 1); }
  if (s.kurgu === 4) return yuv(Math.hypot(Math.hypot(s.a, s.b), s.c), 6);
  return yuv(s.n * ((2 * s.r) ** 3 - kure(s.r)), 1);
};
S["mat-12-kati-kesit-zor"] = (s) => {
  if (s.kurgu === 1) return hac((x) => D(s.r + ((s.R - s.r) * x) / s.h), s.h, 1);
  if (s.kurgu === 2) { const r = kok((r) => C(r) - (C(s.l) * s.t) / 360, 0, s.l), h = kok((h) => h * h + r * r - s.l * s.l, 0, s.l); return yuv(koni(r, h), 0); }
  if (s.kurgu === 3) return yuv(hac((x) => s.b * (s.c - (x * s.p) / s.q), s.a) / 1000, 2);
  if (s.kurgu === 4) { const h = s.n; const A = (x) => (3 * s.V * x * x) / h ** 3; return yuv(integral(A, s.m, h, 2000), 2); }
  const r = kok((r) => r * s.H - s.R * (s.H - s.h), 0, s.R); return hac(() => D(r), s.h, 1);
};
S["yazili-mat-12-kati-proje"] = { parts: {
  0: (s) => (s.kurgu === 1 ? hac((x) => ((2 * s.w * x) / s.h) * s.L, s.h, 1) : s.kurgu === 2 ? yuv(koni(s.r, s.h), 1) : s.kurgu === 3 ? hac((x) => s.p + ((s.q - s.p) * x) / s.L, s.L, 3) : s.kurgu === 4 ? hac(() => D(s.R) - D(s.r), s.h, 1) : yuv(kure(s.x / 2), 1)),
  1: (s) => (s.kurgu === 1 ? Math.hypot(s.w, s.h) : s.kurgu === 2 ? yuv(kure(s.r) / 2, 1) : s.kurgu === 3 ? hac((x) => s.W * (s.p + ((s.q - s.p) * x) / s.L), s.L, 2) : s.kurgu === 4 ? hac(() => s.d * (D(s.R) - D(s.r)), s.h, 1) : yuv(s.x ** 3 - kure(s.x / 2), 1)),
  2: (s) => (s.kurgu === 1 ? 2 * Math.hypot(s.w, s.h) * s.L : s.kurgu === 2 ? yuv(hac((x) => C((s.r * x) / s.l), s.l) + hac(() => C(s.r), s.r), 1) : s.kurgu === 3 ? yuv(hac((x) => s.W * (s.p + ((s.q - s.p) * x) / s.L), s.L) / s.Q, 3) : s.kurgu === 4 ? hac(() => C(s.r), s.h, 1) : yuv(6 * s.x ** 2 - hac(() => C(s.x / 2), s.x), 1)),
} };
module.exports = S;
