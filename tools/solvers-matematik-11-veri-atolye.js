// Matematik · questions/matematik-11-veri-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// noktalar tek tek sayılır, ortalamalar ve kare toplamları doğrudan hesaplanır, en küçük kareler değeri sayısal aramayla bulunur
const top = (l) => l.reduce((t, v) => t + v, 0);
const diz = (l) => (l.length < 2 ? [l] : l.flatMap((v, i) => diz([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [v, ...r])));
const SIRA = diz([1, 2, 3, 4, 5]).filter((l) => { const t = top(l.map((v, i) => (v - i - 1) ** 2)); return t >= 2 && t <= 16 && t !== 10 && l.some((v, i) => v === i + 1); }).filter((l, i) => i % 2 === 0);
// sıra korelasyonu: sıraların Pearson korelasyonu
const pear = (x, y) => { const n = x.length, a = top(x) / n, b = top(y) / n; return top(x.map((v, i) => (v - a) * (y[i] - b))) / Math.sqrt(top(x.map((v) => (v - a) ** 2)) * top(y.map((v) => (v - b) ** 2))); };
const adim = (s, X) => { let y = s.c; for (let g = 1; g <= X; g++) y += g <= s.x0 ? s.a : s.b; return y; };
S["mat-11-veri-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) { let n = 0; for (let i = 0; i < s.N; i++) if (!((i * 5) % s.N < s.a)) n++; return n; }
  if (s.kurgu === 2) return yuv(100 * (-s.r) ** 2, 4);
  if (s.kurgu === 3) return yuv((s.y1 + s.m * s.d - s.y1) / (s.x1 + s.d - s.x1), 4);
  if (s.kurgu === 4) { const g = (x) => s.n - s.m * x; for (let x = 0; ; x++) if (g(0) - g(x) === s.m * s.k) return x; }
  return yuv(top([s.p, s.q, s.r, s.t].slice(1)) / 3, 4);
};
S["mat-11-veri-atolye-orta"] = (s) => {
  if (s.kurgu === 1) { const x = Array.from({ length: s.n }, (_, i) => s.X + i - (s.n - 1) / 2); return yuv(top(x.map((v) => s.m * v + s.b)), 4); }
  if (s.kurgu === 2) { const x = [1, 2, 4, 7], y = x.map((v) => s.m * v + s.n - s.c), X = x.map((v) => s.k * v); return yuv((y[3] - y[0]) / (X[3] - X[0]), 6); }
  if (s.kurgu === 3) return adim(s, s.x0 + s.d);
  if (s.kurgu === 4) return yuv(pear([1, 2, 3, 4, 5], SIRA[s.i - 1]), 6);
  return yuv(((s.a * s.p * s.p) / (s.p * s.p)) * s.q * s.q, 4);
};
S["mat-11-veri-atolye-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((r) => r * r - s.r * s.t * (s.r / s.t), 0, 1), 5);
  if (s.kurgu === 2) { const x = [1, 2, 4, 5], y = [s.m + s.b + s.p, 2 * s.m + s.b - s.q, 4 * s.m + s.b, 5 * s.m + s.b + s.t]; return yuv(kok((b) => top(x.map((v, i) => y[i] - s.m * v - b)), -200, 200), 5); }
  if (s.kurgu === 3) { const x = [s.X - s.a, s.X - s.b, s.X + s.a + s.b]; return yuv(kok((k) => { const y = [s.p, s.p + s.d, k], a = top(x) / 3, b = top(y) / 3; return top(x.map((v, i) => (v - a) * (y[i] - b))); }, -500, 500), 5); }
  if (s.kurgu === 4) return yuv(kok((y) => Math.log2(y) - (s.k * s.h) / s.h - Math.log2(s.c), 0.01, 5000), 3);
  return top([s.p, s.q, s.r, s.t].map((v) => { let k = 0; for (let i = 0; i < v; i++) for (let j = 0; j < v; j++) k++; return k; }));
};
const lim = (s) => (x) => s.m * s.x1 - s.n + ((s.m * (s.x1 + s.e) - s.n - (s.m * s.x1 - s.n)) / s.e) * (x - s.x1);
// tablodaki (yaş, fiyat) çiftleri
const bisiklet = (s) => [s.e1, s.e2, s.e3, s.e4, s.e5].map((e, t) => [t + 1, s.N - s.m * (t + 1) + e]);
S["yazili-mat-11-veri-atolye"] = { parts: {
  0: (s) => yuv([() => s.a ** 2 / s.k, () => kok((y) => y + s.m * s.j - s.N, 0, 100), () => adim(s, s.x0), () => (s.n * s.Y) / s.n, () => lim(s)(11) - lim(s)(10)][s.kurgu - 1](), 4),
  1: (s) => yuv([() => kok((x) => (x * x) / s.k - (s.b * s.b) / s.k, 0, 500), () => bisiklet(s).filter(([x, y]) => y + s.m * x > s.N).length, () => adim(s, s.x0 + s.d), () => s.Y + s.m * (s.X + s.d) - s.m * s.X, () => lim(s)(s.k)][s.kurgu - 1](), 4),
  2: (s) => yuv([() => ((s.z * 37) ** 2 / s.k) / (37 ** 2 / s.k), () => bisiklet(s).map(([x, y]) => Math.abs(y + s.m * x - s.N)).sort((a, b) => b - a)[0], () => adim({ ...s, b: s.a }, s.x0 + s.d) - adim(s, s.x0 + s.d), () => kok((b) => s.m * s.X + b - s.Y, -500, 500), () => s.p * lim(s)(s.k)][s.kurgu - 1](), 4),
} };
module.exports = S;
