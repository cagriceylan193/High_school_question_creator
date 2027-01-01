// Matematik · questions/matematik-11-veri-karsilastir.js için bağımsız çözümler: veri noktaları ve modeller yeniden kurulur, sayılır ve taranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((t, x) => t + x, 0);
const ort = (l) => top(l) / l.length;
const mutT = (l) => top(l.map(Math.abs));
const RA = [[1, -2, 0, 2, -1], [2, -1, -2, 1, 0], [-1, 1, -1, 2, -1], [0, 2, -3, 1, 0], [-2, 0, 1, -1, 2], [1, 1, -2, -1, 1]];
const FARK = [[0, 2], [0, -2], [1, -3], [-1, 3], [1, -2], [-1, 4]];
const ciftler = () => { const L = []; for (const r of RA) for (const [p, q] of FARK) { const b = r.map((x, k) => x - (p * (k + 1) + q)); if (b.every((x) => Math.abs(x) <= 4) && mutT(b) - mutT(r) >= 3) L.push([r, b]); } return L; };
const GA = [[1, -1, 1, -1], [1, 1, -1, -1], [-1, 1, 1, -1], [-1, -1, 1, 1]], GB = [[-2, 3, -3, 2], [3, -2, -3, 4], [-3, -3, 4, -4], [4, -2, -2, 2]];
const AR = [[[1, 7], [3, 9], [5, 12], [2, 6]], [[2, 10], [4, 8], [1, 5], [7, 12]], [[1, 4], [2, 11], [6, 12], [3, 9]], [[3, 8], [1, 10], [5, 7], [6, 12]], [[1, 6], [4, 12], [2, 9], [8, 11]], [[2, 5], [1, 12], [4, 10], [9, 11]]];
const KAY = [[-2, 1, 0, 2, -1], [1, -1, -2, 0, 2], [2, 0, -1, 1, -2], [-1, 2, 1, -2, 0], [0, -2, 2, -1, 1]];
const XO = [[-5, -3, -2, 0, 1, 4, 5], [-6, -2, -1, 0, 2, 3, 4], [-4, -3, -1, 1, 2, 2, 3], [-5, -4, 0, 1, 2, 3, 3], [-3, -3, -2, -1, 2, 3, 4], [-6, -3, 0, 1, 1, 3, 4]];
const GN = [[1, -1, 0], [0, 1, -1], [-1, 1, 0], [0, -1, 1], [1, 0, -1]];
const egim = (P) => (P[1][1] - P[0][1]) / (P[1][0] - P[0][0]);
S["mat-11-veri-karsilastir-kolay"] = (s) => {
  if (s.kurgu === 1) { const A = (x) => s.c * x + s.n + 2, B = (x) => (s.a + s.c) * x + s.n; return yuv((B(2 + s.k) - B(2)) - (A(2 + s.k) - A(2))); }
  if (s.kurgu === 2) { const [a, b] = ciftler()[s.i - 1]; return mutT(b) - mutT(a); }
  if (s.kurgu === 3) { const d = (P) => ort(P.map(([x, y]) => Math.abs(y - (x + s.n)))); return yuv(d(GB[s.j - 1].map((o, k) => [[5, 6, 8, 9][k], [5, 6, 8, 9][k] + s.n + o])) - d(GA[s.i - 1].map((o, k) => [k + 1, k + 1 + s.n + o]))); }
  if (s.kurgu === 4) { let say = 0; for (let x = -5; x <= 30; x++) if (AR[s.i - 1].filter(([a, b]) => x >= a + s.s && x <= b + s.s).length >= 3) say++; return say; }
  { const A = [0, 1, -1, 0].map((o) => s.ya + o), B = [0, 1, -1, 0].map((o) => s.ya + s.d + o).concat([s.ya + s.d + 5 * s.w]); const P = Math.max(...B); B.splice(B.indexOf(P), 1); return yuv(ort(B) - ort(A)); }
};
S["mat-11-veri-karsilastir-orta"] = (s) => {
  if (s.kurgu === 1) { const A = (x) => s.m * x + s.n, B = (x) => A(x) + s.h, o = [s.o1, s.o2, s.o3]; for (let y = A(4) + 0.5; y < B(4); y += 0.5) { const Y = o.map((d, k) => A(k + 1) + d).concat([y]); const T = (M) => top(Y.map((v, k) => Math.abs(v - M(k + 1)))); if (Math.abs(T(A) - T(B)) < 1e-9) return y; } return NaN; }
  if (s.kurgu === 2) { const nA = s.p * s.t, XB = s.X + (s.p + s.q) * s.g, ortak = s.X + s.q * s.g; for (let N = 1; N < 500; N++) if (Math.abs((nA * s.X + N * XB) / (nA + N) - ortak) < 1e-9) return N; }
  if (s.kurgu === 3) { const A = (x) => s.a * x + s.b; for (let m = 0; m <= 20; m += 0.5) { const B = (x) => A(s.x0) + m * (x - s.x0); if (Math.abs(B(s.x0 + s.w) - A(s.x0 + s.w) - s.w * s.e) < 1e-9) return m; } }
  if (s.kurgu === 4) { const P = KAY[s.i - 1].map((d, k) => [k + 1, k + 1 + s.n + s.k + d]); for (let c = -20; c <= 20; c += 0.5) if (Math.abs(top(P.map(([x, y]) => y - (x + s.n + c)))) < 1e-9) return c; }
  { const A = (x) => (s.c + s.dm) * x + s.n, B = (x) => s.c * x + s.n + s.h, rA = s.r - s.dm * s.x + s.h; for (let x = 0; x < 200; x++) { const y = A(x) + rA; if (y - B(x) === s.r) return x; } }
};
S["mat-11-veri-karsilastir-zor"] = (s) => {
  if (s.kurgu === 1) { const A = GN[s.i - 1].map((d, k) => [k + 1, s.m * (k + 1) + s.na + d]), B = GN[s.j - 1].map((d, k) => [s.dx + k + 1, s.m * (k + 1) + s.nb + d]); const O = (P) => [ort(P.map((p) => p[0])), ort(P.map((p) => p[1]))]; for (let c = 0; c < 100; c++) if (Math.abs(egim([O(A), O(B.map(([x, y]) => [x, y + c]))]) - s.m) < 1e-9) return c; }
  if (s.kurgu === 2) { const P = [s.o1, s.o2, s.o3, s.o4, s.out].map((d, k) => [k + 1, k + 1 + s.n + d]); const uzak = P.reduce((m, p) => (Math.abs(p[1] - p[0] - s.n) > Math.abs(m[1] - m[0] - s.n) ? p : m)); const K = P.filter((p) => p !== uzak), T = (b) => mutT(K.map(([x, y]) => y - (x + b))); return T(s.n + s.h) - T(s.n); }
  if (s.kurgu === 3) { const X = XO[s.i - 1].map((o) => s.c + o), xm = ort(X), A = (x) => 2 * (x - xm), B = (x) => (2 + s.k) * (x - xm); return X.filter((x) => Math.abs(A(x) - B(x)) < s.k * s.t + 1 - 1e-9).length; }
  if (s.kurgu === 4) { const A = (x) => x + s.n, B = (x) => 2 * x + s.n - s.c; let en = 0; for (let x = s.p; x <= s.q + 1e-9; x += 0.25) en = Math.max(en, Math.abs(A(x) - B(x))); const r = s.c + s.j * (s.q - s.c); return yuv(Math.abs(A(r) - B(r)) / en); }
  { const A = Array(2 * s.t).fill([s.xa, s.ya]), B = Array(3 * s.t).fill([s.xa + 5 * s.d, s.ya + 5 * s.e]), T = A.concat(B), X = ort(T.map((p) => p[0])), Y = ort(T.map((p) => p[1])); return yuv(top(A.map(([x, y]) => y - (Y + s.m * (x - X))))); }
};
const RY = [[1, -1, 2, -2, 1], [2, -2, 0, 3, -1], [-1, 2, -2, 3, -1], [1, 2, -1, -2, 0]], RD = [[1, -3], [-1, 3], [0, 2], [0, -1]];
const uc = (s) => {
  const A = (x) => s.m * x + s.n, B = (x) => (s.m + s.k) * x + s.n - s.k * (s.a2 + s.j);
  const p5 = [[1, s.Y - 2], [2, s.Y], [3, s.Y], [4, s.Y + 2], [5, s.Y + s.h]];
  const mdl = (P) => { const X = ort(P.map((p) => p[0])), Y = ort(P.map((p) => p[1])); return (x) => Y + s.m * (x - X); };
  const RB = () => RY[s.i - 1].map((r, k) => r - (RD[s.j - 1][0] * (k + 1) + RD[s.j - 1][1]));
  const kA = (x) => s.a * x + s.b, kB = (yil) => s.m2 * (yil - 2015 - s.j) + s.b + s.a * s.j + (s.a - s.m2) * s.s;
  const mA = (x) => (s.c + s.d) * x + s.b, mB = (x) => s.c * x + s.b + s.e;
  return [
    [() => { let u = 0; for (let x = 0; x < 40; x += 0.5) if (x >= s.a1 && x + 0.5 <= s.a1 + s.w1 && x >= s.a2 && x + 0.5 <= s.a2 + s.w2) u += 0.5; return u; }, () => Math.abs(B(s.a2 + 2 * s.j) - A(s.a2 + 2 * s.j)), () => Math.abs(B(s.a2 + s.w2 + s.z) - A(s.a2 + s.w2 + s.z))],
    [() => Math.max(...RY[s.i - 1].map(Math.abs)), () => A(3) + RY[s.i - 1][2], () => A(3) + RY[s.i - 1][2] - RB()[2]],
    [() => ort(p5.map((p) => p[1])), () => ort(p5.slice(0, 4).map((p) => p[1])), () => mdl(p5)(s.q) - mdl(p5.slice(0, 4))(s.q)],
    [() => mA(s.T + s.k * s.c) - mA(s.T), () => { let d = 0; while (mB(s.T + d) - mB(s.T) < mA(s.k * s.c) - mA(0)) d++; return d; }, () => Math.abs(mA(s.T) - mB(s.T))],
    [() => kA(s.y1 - 2015), () => kB(2015), () => { let y = 2015; while (kA(y - 2015) !== kB(y)) y++; return y; }],
  ][s.kurgu - 1];
};
S["yazili-mat-11-veri-karsilastir"] = { parts: { 0: (s) => yuv(uc(s)[0](), 4), 1: (s) => yuv(uc(s)[1](), 4), 2: (s) => yuv(uc(s)[2](), 2) } };
module.exports = S;
