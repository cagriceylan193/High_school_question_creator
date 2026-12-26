// Matematik · questions/matematik-12-cember-cizim.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// uzunluklar koordinat ve deneme ile, alanlar küçük dilimlerin toplamıyla (sonra π = 3'e uyarlanarak) bulunur
const p3 = (x, d = 4) => yuv((x * 3) / Math.PI, d);
const cevre = (r) => { let t = 0; const n = 20000; for (let i = 0; i < n; i++) t += Math.hypot(r * (Math.cos((2 * Math.PI * (i + 1)) / n) - Math.cos((2 * Math.PI * i) / n)), r * (Math.sin((2 * Math.PI * (i + 1)) / n) - Math.sin((2 * Math.PI * i) / n))); return yuv((t * 3) / Math.PI, 3); };
const daire = (r) => p3(integral((x) => 2 * Math.PI * x, 0, r, 200));
const dik = (h, a) => kok((x) => x * x + a * a - h * h, 0, h);
S["mat-12-cember-temel-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(2 * dik(s.R, s.d), 4);
  if (s.kurgu === 2) return yuv(daire(s.R) - daire(s.r), 2);
  if (s.kurgu === 3) return yuv(kok((r) => s.a + s.b + (s.b + r) + (r + s.a) - s.P, 0, 200), 4);
  if (s.kurgu === 4) return yuv((cevre(s.r) * s.n) / 100, 1);
  return yuv(kok((d) => s.a + s.c - s.b - d, 0, 100), 4);
};
S["mat-12-cember-uygulama"] = (s) => {
  if (s.kurgu === 1) { const t = s.l / s.R; return yuv(integral((x) => t * x, 0, s.R, 100), 4); }
  if (s.kurgu === 2) { let t = cevre(s.r); for (let i = 1; i < s.n; i++) t += 2 * (2 * s.r); return yuv(t, 2); }
  if (s.kurgu === 3) { let t = 0; for (let i = 0; i < s.n; i++) t += s.L + cevre(s.r) / 2 + s.L + cevre(s.r) / 2; return yuv(t, 1); }
  if (s.kurgu === 4) { const R = (s.a + s.b) / 2; return yuv(dik(R, Math.abs(R - s.a)), 4); }
  let t = (2 * s.n * s.r) ** 2; for (let i = 0; i < s.n * s.n; i++) t -= daire(s.r); return yuv(t, 1);
};
S["mat-12-cember-cizim-zor"] = (s) => {
  if (s.kurgu === 1) { const tt = (p, q) => dik(p + q, Math.abs(p - q)); return yuv(kok((r) => tt(s.a, r) + tt(r, s.b) - tt(s.a, s.b), 0.0001, s.b), 3); }
  if (s.kurgu === 2) { const c = Math.hypot(s.a, s.b), r = kok((r) => (r * (s.a + s.b + c)) / 2 - (s.a * s.b) / 2, 0, c); return yuv(daire(c / 2) - daire(r), 2); }
  if (s.kurgu === 3) { const al = Math.acos(s.R / s.d), g = al * 0.3, x = (q) => s.R * Math.tan(q / 2), PA = s.R * Math.tan(al), a = x(al - g), b = x(al + g); return yuv(PA - a + (a + b) + PA - b, 4); }
  if (s.kurgu === 4) return yuv((3 * daire(s.L)) / 4 + daire(s.L - s.a) / 4 + daire(s.L - s.b) / 4, 2);
  const x = kok((x) => s.P ** 2 - x * x - (s.Q ** 2 - (s.d - x) ** 2), -s.P, s.P); return yuv(2 * dik(s.P, Math.abs(x)), 3);
};
S["yazili-mat-12-cember-tasarim"] = { parts: {
  0: (s) => (s.kurgu === 1 ? yuv(s.L + s.L + cevre(s.r), 1) : s.kurgu === 2 ? (360 / 60) * s.t : s.kurgu === 3 ? yuv(daire(s.R) / 2, 3) : s.kurgu === 4 ? yuv(dik(s.d, s.R), 4) : yuv(daire(s.r + s.w) - daire(s.r), 2)),
  1: (s) => (s.kurgu === 1 ? yuv(2 * s.r * s.L + daire(s.r), 2) : s.kurgu === 2 ? yuv((cevre(s.r) * s.t) / 60, 1) : s.kurgu === 3 ? yuv(cevre(s.R) / 2, 1) : s.kurgu === 4 ? s.d - s.R : yuv(cevre(s.r + s.w), 1)),
  2: (s) => (s.kurgu === 1 ? yuv(cevre(s.r + s.w) - cevre(s.r), 1) : s.kurgu === 2 ? yuv((daire(s.r) * s.t) / 60, 1) : s.kurgu === 3 ? yuv(dik(s.R, s.x), 4) : s.kurgu === 4 ? yuv(2 * ((s.R * dik(s.d, s.R)) / 2), 3) : yuv(cevre(s.r + s.w) / s.m, 1)),
} };
module.exports = S;
