// Matematik · questions/matematik-11-veri-gunluk.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// veriler tek tek kurulur; en iyi doğrular sayısal aramayla bulunur
const top = (l) => l.reduce((a, b) => a + b, 0), ort = (l) => top(l) / l.length;
const medy = (l) => [...l].sort((a, b) => a - b)[(l.length - 1) / 2];
const egim = (X, Y) => { const a = ort(X), b = ort(Y); return top(X.map((x, i) => (x - a) * (Y[i] - b))) / top(X.map((x) => (x - a) ** 2)); };
S["mat-11-veri-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) { const l = [...Array(s.a).fill(1), ...Array(s.b).fill(0)]; return yuv(ort(l) * 100, 6); }
  const g = (x) => s.m * x + s.n;
  if (s.kurgu === 2) return g(s.p) + g(s.q);
  if (s.kurgu === 3) { const d = (t) => g(t / 60); return yuv(d(61) - d(60), 8); }
  if (s.kurgu === 4) { const T = [s.P, s.P + 7, s.P + 15, s.P + 22], O = [T[0] + s.p, T[1] - s.q, T[2] + s.r, T[3] - s.t]; return ort(T.map((t, i) => Math.abs(t - O[i]))); }
  return kok((w) => w + s.c - g(s.x), -100, 1000);
};
S["mat-11-veri-gunluk-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(((s.r / 100) * s.p) / s.q, 8);
  if (s.kurgu === 2) { let y = s.b; for (let i = 0; i < 100 * s.k; i++) y += s.a / 100; return yuv(y * s.p, 4); }
  if (s.kurgu === 3) { const a = [s.p + s.g, s.p - s.e, s.p], b = [s.p + s.d, s.p + s.d + s.h, s.p + s.d - s.i]; return (medy(b) - medy(a)) / (medy([7, 8, 9]) - medy([1, 2, 3])); }
  if (s.kurgu === 4) { const n = s.g - s.e - s.m * s.x; return yuv(kok((p) => s.g * (1 - p / 100) - (s.m * s.x + n), 0, 100), 6); }
  const P = [[1, 1 + s.n + s.a], [2, 2 + s.n - s.b], [4, 4 + s.n + s.c], [5, 5 + s.n - s.d], [6, 6 + s.n + s.e]]; return top(P.map(([x, y]) => Math.abs(y - x - s.n)));
};
S["mat-11-veri-gunluk-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(enBuyuk((m) => -top([s.a, s.b, s.c].map((y, i) => (y - m * (i + 1)) ** 2)), -5, 50), 4);
  if (s.kurgu === 2) { const l = [s.M - s.a, s.M - s.b, s.M + s.c, s.M + s.a + s.b - s.c]; let e = 1e9; for (let t = 0; t <= 400; t++) e = Math.min(e, top(l.map((y) => (y - t / 4) ** 2))); return e; }
  if (s.kurgu === 3) { const n = 10 * s.p, k = 10 * s.q, x = (n * (s.X - s.q * s.e) + k * (s.X + s.p * s.e)) / (n + k), y = (n * (s.Y - s.q * s.g) + k * (s.Y + s.p * s.g)) / (n + k); return yuv(y + s.m * (s.X + s.d - x), 6); }
  if (s.kurgu === 4) { const y = [s.M - s.a, s.M - s.b, s.M + s.b, s.M + s.a], t = [y[0] + s.e, y[1] - s.g, y[2] + s.g, y[3] - s.e], o = ort(y); return 1 - top(y.map((v, i) => (v - t[i]) ** 2)) / top(y.map((v) => (v - o) ** 2)); }
  return yuv(kok((y) => egim([1, 2, 3, 4, 5], [s.p, s.p + s.m + s.i, s.p + 2 * s.m + s.j, s.p + 3 * s.m + s.k, y]) - s.m, -500, 500), 4);
};
const med3 = (s) => { const P = [[s.x1, s.m * s.x1 + s.n], [s.x1 + s.d, s.m * (s.x1 + s.d) + s.n + 3 * s.h], [s.x1 + 2 * s.d, s.m * (s.x1 + 2 * s.d) + s.n]], e = (P[2][1] - P[0][1]) / (P[2][0] - P[0][0]); return [e, ort(P.map(([x, y]) => y - e * x))]; };
const art = (s) => [[1, 1 + s.n + s.a], [2, 2 + s.n - s.b], [4, 4 + s.n - s.c], [5, 5 + s.n + s.d]].map(([x, y]) => y - x - s.n);
S["yazili-mat-11-veri-gunluk"] = { parts: {
  0: (s) => yuv([() => s.m * s.z - s.m * s.k, () => ort([...Array(5 * s.p).fill(s.X - s.q * s.e), ...Array(5 * s.q).fill(s.X + s.p * s.e)]), () => Math.max(...art(s).map(Math.abs)), () => med3(s)[0], () => (s.a / 100) * 100 * s.k + s.b][s.kurgu - 1](), 5),
  1: (s) => yuv([() => { let t = 0; for (let i = 0; i < s.g; i++) t += (s.m * s.z - s.m * s.k) * s.p; return t; }, () => ort([...Array(5 * s.p).fill(s.Y - s.q * s.g), ...Array(5 * s.q).fill(s.Y + s.p * s.g)]), () => top(art(s).map((r) => r * r)), () => med3(s)[1], () => kok((x) => (s.a / 100) * x + s.b - (s.a * s.z + s.b), 0, 9000)][s.kurgu - 1](), 5),
  2: (s) => yuv([() => s.m * s.z - s.m * (3 - s.h) - (s.m * s.z - s.m * 3), () => (s.Y + s.p * s.g - (s.Y - s.q * s.g)) / (s.X + s.p * s.e - (s.X - s.q * s.e)), () => ort(art(s).map(Math.abs)), () => { const [e, c] = med3(s); return e * (s.x1 + 2 * s.d + 2) + c; }, () => { const g = (x) => (s.a / 100) * x + s.b; return g(300 + 100 * s.g) - g(300); }][s.kurgu - 1](), 5),
} };
module.exports = S;
