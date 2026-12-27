// Matematik · questions/matematik-12-kati-olcu.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// hacimler ince dilimlerin toplamıyla (Simpson), yüzeyler şerit şerit; π yerine 3
const dilim = (rf, h) => integral((z) => 3 * rf(z) ** 2, 0, h, 2000);
const kureYuzey = (r) => (3 * integral((x) => 2 * r, -r, r, 200)); // Arşimet: şerit alanı 2πr·dx
const mantel = (r, h) => 6 * r * h;
S["mat-12-kati-olcu-kolay"] = (s) => {
  if (s.kurgu === 1) return s.a * s.h + s.b * s.h + s.a * s.h + s.b * s.h;
  if (s.kurgu === 2) { let t = 0; for (let i = 0; i < 360; i++) t += ((6 * s.r) / 360) * s.h; return yuv(t); }
  if (s.kurgu === 3) return yuv(kureYuzey(s.r));
  if (s.kurgu === 4) return yuv(integral((z) => (s.a * (1 - z / s.h)) ** 2, 0, s.h));
  return yuv(kok((a) => 6 * a * a - 6 * s.a * s.a, 0.01, 50) ** 3, 3);
};
S["mat-12-kati-birlesik"] = (s) => {
  if (s.kurgu === 1) return yuv(dilim(() => s.r, s.h) + dilim((z) => s.r * (1 - z / s.k), s.k));
  if (s.kurgu === 2) return yuv(mantel(s.r, s.h) + kureYuzey(s.r));
  if (s.kurgu === 3) return yuv(integral((z) => (z <= s.c ? s.a : 0) * s.b, 0, s.c) + integral((z) => s.a * (1 - z / s.t) * s.b, 0, s.t));
  if (s.kurgu === 4) return yuv(dilim((z) => (s.r * z) / s.h, s.h) + integral((z) => 3 * (s.r * s.r - z * z), 0, s.r));
  return yuv(dilim(() => s.R, s.L) - dilim(() => s.R - s.t, s.L));
};
S["mat-12-kati-iki-adim"] = (s) => {
  if (s.kurgu === 1) { const u = (s.l + s.l + s.a) / 2, A = Math.sqrt(u * (u - s.l) * (u - s.l) * (u - s.a)); return yuv(s.a * s.a + 4 * A); } // Heron
  if (s.kurgu === 2) { const r = kok((x) => 6 * x - 6 * s.r, 0.01, 200); return yuv(dilim((z) => r * (1 - z / Math.sqrt(s.l ** 2 - r * r)), Math.sqrt(s.l ** 2 - r * r)), 3); }
  if (s.kurgu === 3) { const V = s.n * integral((z) => 3 * (s.R ** 2 - z * z), -s.R, s.R); return yuv(kok((L) => 3 * s.r * s.r * L - V, 0.001, 1e5), 4); }
  if (s.kurgu === 4) { const a = kok((x) => x ** 3 - s.b * s.b * s.t, 0.01, 100); return yuv(6 * a * a, 4); }
  // karşı köşeye yol: ortak ayrıtı hangi noktada geçtiği taranır
  const yol = (p, q, r) => { let m = Infinity; for (let i = 0; i <= 20000; i++) { const z = (r * i) / 20000; m = Math.min(m, Math.hypot(p, z) + Math.hypot(q, r - z)); } return m; };
  return yuv(Math.min(yol(s.a, s.b, s.c), yol(s.a, s.c, s.b), yol(s.b, s.c, s.a)), 3);
};
S["yazili-mat-12-kati-tasarim"] = { parts: {
  0: (s) => [0, () => yuv(dilim(() => s.r, s.h)), () => yuv(Math.hypot(s.h, s.a / 2)), () => yuv(integral(() => s.a * s.b, 0, s.c - s.t) / 1000), () => yuv(dilim((z) => (s.r * z) / s.h, s.h)), () => yuv(dilim(() => s.r, 2 * s.r * s.n))][s.kurgu](),
  1: (s) => [0, () => mantel(s.r, s.h) + 2 * yuv(integral((x) => 6 * x, 0, s.r)), () => yuv((4 * s.a * Math.hypot(s.h, s.a / 2)) / 2), () => 2 * s.a * s.c + 2 * s.b * s.c + s.a * s.b, () => yuv(integral((x) => 6 * x * (Math.hypot(s.r, s.h) / s.r), 0, s.r)), () => yuv(dilim(() => s.r, 2 * s.r * s.n) - s.n * integral((z) => 3 * (s.r ** 2 - z * z), -s.r, s.r))][s.kurgu](),
  2: (s) => [0, () => yuv(dilim(() => 2 * s.r, s.h)), () => yuv(integral((z) => (s.a * (1 - z / s.h)) ** 2, 0, s.h)), () => (s.a * s.b * s.c - s.a * s.b * (s.c - s.t)) / 1000, () => { let k = yuv(dilim((z) => (s.r * z) / s.h, s.h)), n = 0; while (k > 1e-6) { k -= 4 * s.n; n++; } return n; }, () => mantel(s.r, 2 * s.r * s.n) + 2 * yuv(integral((x) => 6 * x, 0, s.r))][s.kurgu](),
} };
module.exports = S;
