// Matematik · questions/matematik-11-olasilik-durum.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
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
const uclu = (n) => cift(n).flatMap(([i, j]) => dizi_(n).filter((k) => k !== i && k !== j).map((k) => [i, j, k]));
const ikili = (n) => dizi_(n).flatMap((i) => dizi_(n).map((j) => [i, j]));
S["mat-11-kosullu-kolay"] = (s) => {
  if (s.kurgu === 1) { const l = dizi_(100).filter((i) => i <= s.a); return oran(l, (i) => i <= s.c); }
  if (s.kurgu === 2) return agac_([s.p / 100, s.q / 100], (y) => !y[0] && !y[1]);
  if (s.kurgu === 3) return oran(dizi_(s.n).filter((x) => x % s.k === 0), (x) => x % s.m === 0);
  if (s.kurgu === 4) return oran(dizi_(360).filter((t) => t <= s.a + s.b), (t) => t <= s.a);
  return tp(dizi_(s.a).flatMap((i) => (i === 1 ? dizi_(s.b).map((j) => (j <= s.t ? 1 / s.a / s.b : 0)) : [0])));
};
S["mat-11-kosullu-orta"] = (s) => {
  if (s.kurgu === 1) return agac_(Array(s.n).fill(1 / s.k), (y) => y.some((t) => t));
  if (s.kurgu === 2) return oran(cift(s.n), ([i, j]) => (i + j) % 2 === 1);
  if (s.kurgu === 3) return kok((x) => agac_([s.a / s.n, x], (y) => y[0] || y[1]) - s.U, 0, 1);
  if (s.kurgu === 4) return agac_([s.a / s.n, s.b / s.m, s.c / s.k], (y) => y[0] && y[1] && !y[2]);
  return (Math.PI * (5 * s.a) ** 2) / (Math.PI * (5 * s.b) ** 2);
};
S["mat-11-olasilik-durum-zor"] = (s) => {
  if (s.kurgu === 1) return agac_(Array(4).fill(s.a / s.n), (y) => tp(y.map((t) => (t ? 1 : -1))) === s.d);
  if (s.kurgu === 2) { let t = 0, g = 0; const gez = (y) => { if (y.length === s.k) { t++; if (new Set(y).size === s.k) g++; return; } for (let i = 0; i < s.n; i++) gez([...y, i]); }; gez([]); return g / t; }
  if (s.kurgu === 3) return oran(uclu(s.a + s.b), ([i, j, k]) => i > s.a && j > s.a && k <= s.a);
  if (s.kurgu === 4) { const n = 40 * s.a; let g = 0; for (let i = 0; i < n; i++) { const x = (i + 0.5) / 40; if (x - s.d / 2 > 0 && x + s.d / 2 < s.a) g++; } return (g / n) ** 2; }
  const p = s.a / s.n; let t = 0, w = 1; for (let i = 0; i < 6000; i++) { t += w * agac_([p, p], (y) => y[0] && y[1]); w *= agac_([p, p], (y) => y[0] !== y[1]); } return t;
};
S["yazili-mat-11-olasilik-deney"] = { parts: {
  0: (s) => (s.kurgu === 1 ? agac_([s.a / s.n], (y) => !y[0]) : s.kurgu === 2 ? (s.a + s.b) / tp([s.a, s.b, s.c, s.d]) : s.kurgu === 3 ? oran(dizi_(s.n).filter((x) => x % 2 === 0), (x) => x < 5) : s.kurgu === 4 ? agac_(Array(3).fill(s.a / s.n), (y) => tp(y) === 3) : oran(cift(s.N), ([i, j]) => i > s.b && j > s.b)),
  1: (s) => (s.kurgu === 1 ? agac_([s.a / s.n, s.a / s.n], (y) => y[0] && y[1]) : s.kurgu === 2 ? 1 - s.c / tp([s.c, s.d]) : s.kurgu === 3 ? oran(ikili(s.n), ([i, j]) => i === j) : s.kurgu === 4 ? agac_(Array(3).fill(s.a / s.n), (y) => y[0] && y[1] && !y[2]) : oran(cift(s.N), ([i, j]) => i <= s.b || j <= s.b)),
  2: (s) => (s.kurgu === 1 ? agac_([s.a / s.n, s.a / s.n], (y) => y[0] && y[1]) + agac_([s.a / s.n, s.b / s.n], (y) => !y[0] && y[1]) : s.kurgu === 2 ? 1 - s.c / tp([s.a, s.c]) : s.kurgu === 3 ? oran(ikili(s.n), ([i, j]) => i + j === s.s) : s.kurgu === 4 ? agac_(Array(3).fill(s.a / s.n), (y) => tp(y) === 1) : oran(uclu(s.N).filter(([i, j]) => i > s.b && j > s.b), ([, , k]) => k <= s.b)),
} };
module.exports = S;
