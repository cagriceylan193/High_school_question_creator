// Matematik · questions/matematik-11-fonksiyon-optimum.js için bağımsız çözümler: tarama, sayma ve adım adım benzetme.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [a, b] aralığını ince adımlarla tarayıp g'nin en büyük / en küçük değerini verir
const tara = (g, a, b, n = 24000) => Array.from({ length: n + 1 }, (_, i) => g(a + ((b - a) * i) / n));
const ust = (g, a, b, n) => tara(g, a, b, n).reduce((m, x) => Math.max(m, x), -Infinity);
const alt = (g, a, b, n) => tara(g, a, b, n).reduce((m, x) => Math.min(m, x), Infinity);
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
// g'yi en büyük yapan noktayı üçe bölerek bulur
const tepe = (g, a, b) => { for (let i = 0; i < 300; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (g(p) > g(q)) b = q; else a = p; } return g((a + b) / 2); };

S["mat-11-fonksiyon-optimum-kolay"] = (s) => {
  if (s.kurgu === 1) { const d = [0, 3, 6, 8, 10]; return Math.max(...d.map((_, i) => s.A - s.c * (s.b + d[(s.j + 2 * i) % 5]))); }
  if (s.kurgu === 2) return yuv(ust((t) => s.a + s.p * t + (s.b - s.q * t), 0, s.n, 1200), 4);
  if (s.kurgu === 3) return yuv(ust((t) => Math.abs(s.m + s.k * t - s.c), 0, s.n, 1200), 4);
  if (s.kurgu === 4) { const o = []; for (let n = s.a; n <= s.a * s.r; n++) o.push((s.a * s.r * s.s) / n + s.c); return yuv(Math.max(...o) - Math.min(...o), 4); }
  { const g = new Set(); for (let x = s.a; x <= s.a + s.w; x++) { let koli = 0; while (koli * s.s < x) koli++; g.add(s.p * koli + 40); } return g.size; }
};
S["mat-11-fonksiyon-optimum-orta"] = (s) => {
  if (s.kurgu === 1) { const T0 = s.a + s.k * s.n + s.d, V = (x) => s.M - (s.a + s.k * x - T0) ** 2, hedef = s.M - s.d * s.d; return yuv(kok((b) => ust(V, 0, b, 400) - hedef, 0, (T0 - s.a) / s.k), 4); }
  if (s.kurgu === 2) { const N = s.cA + s.m; let en = Infinity; for (let x = 1; x <= s.cA; x++) { const y = N - x; if (y >= 1 && y <= s.m + 20) en = Math.min(en, s.p * x + s.s + (s.p + s.e) * y + s.r); } return en; }
  if (s.kurgu === 3) { const P = s.v + s.s * s.j, N = [[0, 1], [2, P], [4, s.v], [8, s.v + 4 * s.s]]; const f = (x) => { for (let i = 1; i < N.length; i++) if (x <= N[i][0] + 1e-12) { const [a, p] = N[i - 1], [b, q] = N[i]; return p + ((q - p) * (x - a)) / (b - a); } return NaN; }; let en = s.c; for (let b = s.c; b <= 8 + s.c; b++) if (ust((x) => f(x - s.c), s.c, b, 2400) <= P + 1e-9) en = b; return en; }
  if (s.kurgu === 4) { const hedef = s.e * s.n - s.d, A = (t) => s.a + (s.q + s.e) * t, B = (t) => s.a + s.d + s.q * t; return yuv(kok((N) => ust((t) => Math.abs(A(t) - B(t)), 0, N, 300) - hedef - 1e-9, 0.001, 100), 3); }
  { const G = (s.d * s.d) / 4; return yuv(kok((m) => tepe((x) => s.k * x - x * x - m * x, 0, s.k) - G, 0, s.k), 4); }
};
S["mat-11-fonksiyon-optimum-zor"] = (s) => {
  if (s.kurgu === 1) { const P = (t) => (s.H - (t - 14) ** 2 / 4 - (s.H - s.g)) ** 2 + s.e; return Math.round(ust(P, 8, 20, 120000) + alt(P, 8, 20, 120000)); }
  if (s.kurgu === 2) { const C = s.a - s.g, K = (x) => x * (2 * s.a - x) - s.F; return yuv(ust(K, 0, C, 6000) - ust((x) => K(x) - 2 * s.u * x, 0, C, C * 100), 4); }
  if (s.kurgu === 3) { const L = s.p + s.far, I = (x) => ((s.h * s.h + s.far * s.far) * s.s * s.h * s.h) / ((x - s.p) ** 2 + s.h * s.h); return Math.round(ust(I, 0, L, L * 1000) - alt(I, 0, L, L * 1000)); }
  if (s.kurgu === 4) { let en = Infinity; for (let x = 0; x <= s.N; x++) en = Math.min(en, Math.max(s.p * x, s.q * (s.N - x) + s.s)); return en; }
  { const A = (t) => t * t - (2 * s.v - s.r) * t + s.s - s.M + s.v * s.v, B = (t) => s.r * t + s.s; return yuv(ust((t) => Math.abs(A(t) - B(t)), 0, s.T, s.T * 1000), 4); }
};
const G = [[2, 4, 2, 5, 4], [1, 3, 3, 1, 1], [5, 1, 4, 1, 2]], F = [0, 1, 3, 2, 5];
const tb = (s) => { const f = F.map((_, i) => s.a + s.d * F[(s.j + i) % 5]), g = F.map((_, i) => G[s.m - 1][(s.k + i) % 5]); return { f, g }; };
const depo = (s) => { const a = [s.a1, s.a2, s.a3], b = [s.b1, s.b2, s.b3]; const V = (t) => { let v = s.V; for (let i = 0; i < 3; i++) { const pay = Math.max(0, Math.min(1, (t - 2 * i) / 2)); v += (a[i] - b[i]) * pay; } return v; }; return V; };
const otobus = (s) => { const P = s.c * (s.c * s.k + 1) * s.u, L = []; for (let n = s.c * s.k - s.x; n <= s.c * s.k + s.w; n++) { let o = 0; while (o * s.c < n) o++; L.push([n, o * P, (o * P) / n]); } return L; };
S["yazili-mat-11-fonksiyon-optimum"] = { parts: {
  0: (s) => yuv([() => 100 - s.k * Math.abs(0 - s.c), () => Math.min(...tb(s).f.map((x, i) => x + tb(s).g[i])), () => depo(s)(6), () => ust((v) => s.D / v, s.a, s.b, 2000), () => otobus(s).at(-1)[1]][s.kurgu - 1](), 4),
  1: (s) => yuv([() => alt((t) => 100 - s.k * Math.abs(t - s.c), 0, s.n, s.n * 100), () => { const { f, g } = tb(s); return Math.max(...g.map((x) => f[x - 1])); }, () => ust(depo(s), 0, 6, 600), () => 60 * (ust((v) => s.D / v, s.a, s.b, 2000) - alt((v) => s.D / v, s.a, s.b, 2000)), () => Math.min(...otobus(s).map((r) => r[2]))][s.kurgu - 1](), 4),
  2: (s) => yuv([() => { let n = 0; for (let i = 0; i < s.n * 100; i++) if (100 - s.k * Math.abs((i + 0.5) / 100 - s.c) >= 100 - s.k * s.w) n++; return n / 100; }, () => { const { f, g } = tb(s); return new Set(g.map((x) => f[x - 1])).size; }, () => alt(depo(s), 0, 6, 600), () => kok((v) => (60 * s.D) / v + 10 * s.m - ((60 * s.D) / s.z + 10 * s.m), s.a, s.b), () => Math.max(...otobus(s).map((r) => r[2]))][s.kurgu - 1](), 4),
} };
module.exports = S;
