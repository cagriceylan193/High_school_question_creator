// Matematik · questions/matematik-11-analitik-rota.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// formülsüz: ızgarada arama, kök arama, tarama ve yansımayı adım adım izleme
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const enK = (g, a, b) => { const x = enBuyuk((t) => -g(t), a, b); return g(x); };
S["mat-11-analitik-rota-kolay"] = (s) => {
  if (s.kurgu === 1) { // genişlik öncelikli arama
    const B = [s.a + s.p, s.b + s.q], g = new Set([`${s.a},${s.b}`]); let l = [[s.a, s.b]], n = 0; while (!l.some((t) => t[0] === B[0] && t[1] === B[1])) { const y = []; for (const [x, z] of l) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = `${x + i},${z + j}`; if (!g.has(k)) { g.add(k); y.push([x + i, z + j]); } } l = y; n++; } return n * s.g; }
  if (s.kurgu === 2) return s.a + (s.c - s.b); // AD = BC vektörü
  if (s.kurgu === 3) return yuv(kok((m) => s.a * m - s.b * s.k * s.a, -1, 1000), 4);
  if (s.kurgu === 4) return yuv(kok((y) => (s.a + y) / 2 - s.m, -100, 200), 4);
  const r = uz([s.a, s.b], [0, 0]); return yuv(kok((y) => uz([0, y], [s.a, s.b]) - r, s.b, s.b + 2 * r), 4);
};
S["mat-11-analitik-rota-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => uz([x, 0], [s.a, s.b]) - uz([x, 0], [s.c, s.d]), -200, 200), 4);
  if (s.kurgu === 2) return yuv(uz([((s.a * s.k) / s.t) * s.t, 0], [0, s.b * s.k + s.q * s.t - s.q * s.t]), 4);
  if (s.kurgu === 3) return yuv(kok((y) => uz([0, y], [s.a, s.b]) - uz([0, y], [s.a + 2 * s.p, s.b + 2 * s.q]), -200, 200), 4);
  if (s.kurgu === 4) return yuv(kok((x) => s.c1 + (s.m2 + s.e) * x - (s.c1 + s.d + s.m2 * x), 0, 1000), 4);
  const A = [s.a, s.b], C = [s.a + s.p, s.b + s.q], m = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], B = [m[0] - (C[1] - m[1]), m[1] + (C[0] - m[0])]; return yuv(uz(A, B) * uz(B, C), 4);
};
S["mat-11-analitik-rota-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(enK((t) => uz([s.m * t, 0], [s.c * s.h, s.n * t]), 0, 200), 3);
  if (s.kurgu === 2) { const A = [s.h - s.m * s.k, s.n * s.k], B = [s.h + s.n * s.k, s.m * s.k], x = kok((x) => uz([x, 0], A) - uz([x, 0], B), -300, 300); return yuv(uz([x, 0], A), 4); }
  if (s.kurgu === 3) return yuv(enK((a) => (a * ((s.q * a) / (a - s.p))) / 2, s.p * 1.05, s.p * 6), 3);
  if (s.kurgu === 4) { // y eksenindeki çarpma noktası taranır, ikinci çarpma yansıma yasasıyla bulunur
    const A = [s.a, s.b], B = [s.X * s.k - s.a, s.Y * s.k - s.b]; const git = (y) => { const e = (y - A[1]) / A[0]; return y + e * B[0] + B[1]; }; const y = kok(git, -500, s.b), x = -y / ((y - A[1]) / A[0]); return x > 0 && y > 0 ? yuv(uz(A, [0, y]) + uz([0, y], [x, 0]) + uz([x, 0], B), 3) : NaN; }
  let e = -1e9; for (let i = 0; i < 720000; i++) { const t = (i * Math.PI) / 360000; e = Math.max(e, s.m * (s.a + s.r * Math.cos(t)) + s.n * (s.b + s.r * Math.sin(t))); } return yuv(e, 3);
};
S["yazili-mat-11-analitik-rota"] = { parts: {
  0: (s) => yuv([() => uz([s.a, s.b], [s.a + s.g * s.p, s.b + s.g * s.q]), () => uz([0, 0], [s.p * s.k, s.q * s.k]), () => uz([0, 0], [s.m * s.k, s.n * s.k]) + uz([0, 0], [-s.n * s.j, s.m * s.j]), () => (s.p / 100) * 100 * s.L, () => uz([0, 0], [s.a, s.h])][s.kurgu - 1](), 4),
  1: (s) => yuv([() => kok((w) => w * s.g - uz([s.a, s.b], [s.a + s.g * s.p, s.b + s.g * s.q]), 0, 500), () => { const P = [[0, 0], [s.h * s.b, 0], [s.h * s.b + s.p * s.k, s.q * s.k], [s.p * s.k, s.q * s.k]]; let t = 0; P.forEach((a, i) => { const b = P[(i + 1) % 4]; t += ((a[0] - b[0]) * (a[1] + b[1])) / 2; }); return t; }, () => { const A = [s.a, s.b], B = [s.a + s.m * s.k, s.b + s.n * s.k], C = [B[0] - s.n * s.j, B[1] + s.m * s.j]; return Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])) / 2; }, () => kok((x) => ((s.p + s.d) / 100) * x - (s.p + s.d) * s.H, 0, 1e5), () => { const gen = (y) => s.a + s.t + s.e - (s.e * y) / s.h - (s.a * y) / s.h; let t = 0; for (let i = 0; i < 1000; i++) t += (gen(((i + 0.5) * s.h) / 1000) * s.h) / 1000; return t; }][s.kurgu - 1](), 3),
  2: (s) => yuv([() => { const A = [s.a, s.b], B = [s.a + s.g * s.p, s.b + s.g * s.q], Y = (x) => A[1] + ((B[1] - A[1]) / (B[0] - A[0])) * (x - A[0]), x = kok((x) => uz(B, [x, Y(x)]) * s.g - uz(A, B) * s.e, B[0], B[0] + 500); return Y(x); }, () => { const e = [s.p * s.k, s.q * s.k]; return enK((t) => uz([s.h * s.b, 0], [e[0] * t, e[1] * t]), -20, 20); }, () => { const A = [s.a, s.b], B = [s.a + s.m * s.k, s.b + s.n * s.k], C = [B[0] - s.n * s.j, B[1] + s.m * s.j]; return A[0] + C[0] - B[0]; }, () => ((s.p + s.d) / 100) * 500 * s.T - (s.p / 100) * 500 * s.T, () => kok((x) => s.h * (s.a + s.t + s.e - x) - (s.h / 2) * s.e, s.a, s.a + s.t + s.e) - kok((x) => (s.h / s.a) * x - s.h / 2, 0, s.a)][s.kurgu - 1](), 3),
} };
module.exports = S;
