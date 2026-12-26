// Matematik · questions/matematik-11-olasilik-model.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// örnek uzay tek tek sayılır; ağırlıklı durumlar ağaç üzerinde dolaşılır
const dizi_ = (n, a = 1) => Array.from({ length: n }, (_, i) => i + a);
const oran = (uz, uygun) => uz.filter(uygun).length / uz.length;
const cift = (n) => dizi_(n).flatMap((i) => dizi_(n).filter((j) => j !== i).map((j) => [i, j]));
// bağımsız denemeler ağacı: p listesi, sonuç dizisine göre olasılık toplamı
const agac_ = (ps, uygun, yol = [], w = 1) => (yol.length === ps.length ? (uygun(yol) ? w : 0) : agac_(ps, uygun, [...yol, 1], w * ps[yol.length]) + agac_(ps, uygun, [...yol, 0], w * (1 - ps[yol.length])));
const tp = (l) => l.reduce((a, b) => a + b, 0);
S["mat-11-olasilik-ilk-adim"] = (s) => {
  if (s.kurgu === 1) return oran(dizi_(s.n).flatMap((i) => dizi_(s.n).map((j) => [i, j])), ([i, j]) => i <= s.r && j <= s.r);
  if (s.kurgu === 2) return oran(cift(s.a + s.b).filter(([i]) => i <= s.a), ([, j]) => j <= s.a);
  if (s.kurgu === 3) return oran(dizi_(s.n).filter((x) => x % 2 === 0), (x) => x >= s.m);
  if (s.kurgu === 4) return oran(dizi_(s.b).flatMap((i) => dizi_(s.b).map((j) => [i, j])), ([i, j]) => i <= s.a && j <= s.a);
  return agac_([1 / s.a, 1 / s.b], ([x, y]) => x && !y);
};
S["mat-11-olasilik-uygulama"] = (s) => {
  if (s.kurgu === 1) return agac_([s.a / s.n, s.b / s.m], (l) => tp(l) > 0);
  if (s.kurgu === 2) return oran(cift(s.a + s.b), ([i, j]) => i <= s.a !== j <= s.a);
  if (s.kurgu === 3) return agac_([1, 1, 1].map(() => s.a / s.n), (l) => tp(l) === s.k);
  if (s.kurgu === 4) return 0.5 * oran(dizi_(s.a + s.b), (i) => i <= s.a) + 0.5 * oran(dizi_(s.c + s.d), (i) => i <= s.c);
  const U = []; const n = s.g + s.b; for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) for (let k = j + 1; k <= n; k++) U.push([i, j, k]); return oran(U, (l) => l.filter((x) => x <= s.b).length === 1);
};
S["mat-11-olasilik-iki-adim-zor"] = (s) => {
  if (s.kurgu === 1) return tp(dizi_(s.a + s.b).map((i) => oran(dizi_(s.c + s.d + 1), (j) => j <= s.c || (j === s.c + s.d + 1 && i <= s.a)))) / (s.a + s.b);
  if (s.kurgu === 2) return agac_([1, 1, 1].map(() => s.a / s.n), (l) => tp(l) >= 2);
  if (s.kurgu === 3) { const g = (x) => (Math.min(s.T, x + s.w) - Math.max(0, x - s.w)) / s.T / s.T, k = [0, s.w, s.T - s.w, s.T].sort((a, b) => a - b); return yuv(tp([0, 1, 2].map((i) => integral(g, k[i], k[i + 1], 100))), 9); }
  if (s.kurgu === 4) { let t = 0, w = 1; for (let i = 0; i < 400; i++) { t += (w * s.a) / s.n; w *= (1 - s.a / s.n) * (1 - s.b / s.m); } return t; }
  return oran(cift(s.a + s.b).filter(([i, j]) => i <= s.a || j <= s.a), ([i, j]) => i <= s.a && j <= s.a);
};
const ZAR = dizi_(6).flatMap((i) => dizi_(6).map((j) => [i, j]));
const kus = (s) => { const A = (s.N * s.a) / 100, B = s.N - A; return [(A * s.p) / 100, (B * s.q) / 100]; };
S["yazili-mat-11-olasilik-durum"] = { parts: {
  0: (s) => (s.kurgu === 1 ? yuv(tp(kus(s)), 5) : s.kurgu === 2 ? oran(cift(s.a + s.b), ([i, j]) => i <= s.a && j <= s.a) : s.kurgu === 3 ? agac_([s.a / s.n, s.b / s.m], (l) => tp(l) === 2) : s.kurgu === 4 ? agac_([1, 1, 1].map(() => s.a / s.n), (l) => tp(l) === 3) : oran(ZAR, ([i, j]) => i + j === s.s)),
  1: (s) => (s.kurgu === 1 ? tp(kus(s)) / s.N : s.kurgu === 2 ? oran(cift(s.a + s.b), ([i, j]) => i <= s.a !== j <= s.a) : s.kurgu === 3 ? agac_([s.a / s.n, s.b / s.m], (l) => tp(l) > 0) : s.kurgu === 4 ? agac_([1, 1, 1].map(() => s.a / s.n), (l) => tp(l) > 0) : oran(ZAR.filter(([i]) => i === s.d), ([i, j]) => i + j >= s.s)),
  2: (s) => (s.kurgu === 1 ? kus(s)[0] / tp(kus(s)) : s.kurgu === 2 ? oran(cift(s.a + s.b), ([i, j]) => i <= s.a || j <= s.a) : s.kurgu === 3 ? agac_([s.a / s.n, s.b / s.m], (l) => l[0]) / agac_([s.a / s.n, s.b / s.m], (l) => tp(l) > 0) : s.kurgu === 4 ? yuv((s.T * s.a) / s.n, 6) : oran(ZAR.filter((l) => l.includes(6)), ([i, j]) => i + j === 10)),
} };
module.exports = S;
