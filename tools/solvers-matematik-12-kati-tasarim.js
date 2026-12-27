// Matematik · questions/matematik-12-kati-tasarim.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// hacimler dilim toplamıyla (integral), alanlar şerit toplamıyla, küpler tek tek sayılarak, kesişimler sayısal çözümle bulunur
const kesit = (A, a, b) => integral(A, a, b, 2000);
const mantel = (r1, r2, h, n = 2000) => { const l = Math.hypot(r1 - r2, h) / n; let t = 0; for (let i = 0; i < n; i++) t += 6 * (r1 + ((r2 - r1) * (i + 0.5)) / n) * l; return t; };
S["mat-12-kati-boyama-kolay"] = (s) => {
  if (s.kurgu === 1) { let n = 0; const u = (i, m) => (i === 1 ? 1 : 0) + (i === m ? 1 : 0); for (let i = 1; i <= s.a; i++) for (let j = 1; j <= s.b; j++) for (let k = 1; k <= s.c; k++) if (u(i, s.a) + u(j, s.b) + u(k, s.c) === 1) n++; return n; }
  if (s.kurgu === 2) return yuv(kesit(() => 3 * s.r * s.r, 0, s.h), 5);
  if (s.kurgu === 3) { let t = 0; for (let i = 1; i <= s.n; i++) t += i * s.b * s.a * s.w; return yuv(t, 5); }
  if (s.kurgu === 4) { const a = Math.sqrt(s.S) * s.k; return yuv(6 * a * a, 5); }
  return yuv(kesit((x) => 3 * (s.r * s.r - x * x), 0, s.r), 5);
};
S["mat-12-kati-kesme-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kesit((z) => s.a * s.a - (s.a * (1 - z / s.a)) ** 2, 0, s.a), 5);
  if (s.kurgu === 2) { const tam = 6 * s.r * s.r + 6 * s.r * s.h, yar = 2 * (3 * s.r * s.r) * 0.5 + 3 * s.r * s.h + 2 * s.r * s.h; return yuv(2 * yar - tam, 5); }
  if (s.kurgu === 3) { const V = kesit((z) => 3 * ((s.p * z) / s.h) ** 2, 0, s.h); return yuv(kok((x) => V - 3 * s.q * s.q * x, 0, 500), 4); }
  if (s.kurgu === 4) { const [A, B, C] = [s.a * s.b, s.b * s.c, s.a * s.c], x = kok((x) => (A / x) * (C / x) - B, 0.01, 100); return yuv(x * (A / x) * (C / x), 4); }
  const r = kok((r) => s.R - Math.hypot(r, s.d), 0, s.R); return yuv(3 * r * r, 4);
};
S["mat-12-kati-donel-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(mantel(s.R, s.r, s.h), 4);
  if (s.kurgu === 2) { let t = 0; const n = 1000; for (let i = 0; i < n; i++) t += Math.hypot((3 * s.r) / n, s.h / n); return yuv(t, 5); }
  if (s.kurgu === 3) return yuv(kok((r) => (s.R * s.h - s.h * 0 - s.R * r) / Math.hypot(s.R, s.h) - r, 0, s.h), 5);
  if (s.kurgu === 4) return yuv(kok((x) => s.a * s.a * s.d - (s.a * s.a - s.c * s.c) * x, 0, 500), 5);
  return yuv(2 * kesit((z) => 2 * (s.a / 2 - z) ** 2, 0, s.a / 2), 5);
};
S["yazili-mat-12-kati-yapi"] = { parts: {
  0: (s) => (s.kurgu === 1 ? yuv(kesit(() => s.a * s.b, 0, s.d), 6) : s.kurgu === 2 ? yuv(mantel(0, s.r, s.h), 4) : s.kurgu === 3 ? yuv(kesit(() => 3 * s.r * s.r, 0, s.a), 5) : s.kurgu === 4 ? yuv(kesit(() => 3 * s.r * s.r, 0, 2 * s.r * s.n), 4) : yuv(Math.hypot(s.h, s.a / 2), 6)),
  1: (s) => { if (s.kurgu === 1) return yuv(10 * (kok((x) => s.a * s.b * s.d + s.s - s.a * s.b * x, 0, 100) - s.d), 5); if (s.kurgu === 2) return yuv(kesit((z) => 3 * ((s.r * z) / s.h) ** 2, 0, s.h), 5); if (s.kurgu === 3) return yuv(kesit(() => s.a * s.a - 3 * s.r * s.r, 0, s.a), 5); if (s.kurgu === 4) return yuv(s.n * kesit((x) => 3 * s.r * s.r - 3 * (s.r * s.r - x * x), -s.r, s.r), 4); return yuv(4 * integral((x) => s.a * (1 - x / Math.hypot(s.h, s.a / 2)), 0, Math.hypot(s.h, s.a / 2)), 4); },
  2: (s) => { if (s.kurgu === 1) return s.a * s.b + s.a * s.h + s.a * s.h + s.b * s.h + s.b * s.h; if (s.kurgu === 2) return yuv(kesit((z) => 3 * ((s.r * z) / s.h) ** 2, 0, s.h / 2), 5); if (s.kurgu === 3) return yuv(4 * s.a * s.a + 2 * (s.a * s.a - 3 * s.r * s.r) + integral(() => 6 * s.r, 0, s.a), 5); if (s.kurgu === 4) return yuv(mantel(s.r, s.r, 2 * s.r * s.n), 4); return yuv(kesit((z) => (s.a * (1 - z / s.h)) ** 2, 0, s.h), 4); },
} };
module.exports = S;
