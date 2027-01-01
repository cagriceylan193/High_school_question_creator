// Matematik · questions/matematik-11-veri-deney.js için bağımsız çözümler: kapalı formül yerine tarama, sayma ve deneme.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, a, b) => { const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const ort = (l) => l.reduce((t, x) => t + x, 0) / l.length;
const tara = (a, b, ok) => { for (let x = a; x <= b; x++) if (ok(x)) return x; return NaN; };
S["mat-11-veri-deney-kolay"] = (s) => {
  if (s.kurgu === 1) { const T = [s.a, s.b, s.c, s.d, s.e, s.g], P = T.slice(); P[s.k - 1] += s.z * s.s; return Math.max(...T.map((t, i) => Math.abs(P[i] - t))); }
  if (s.kurgu === 2) { const Y = [s.a, s.b, s.c, s.d], A = [s.a + s.p, s.b - s.q, s.c + s.r, s.d - s.t], B = [s.a - s.e, s.b + s.g, s.c - s.h, s.d + s.i]; return Y.reduce((t, y, i) => t + Math.min(Math.abs(y - A[i]), Math.abs(y - B[i])), 0); }
  if (s.kurgu === 3) { const Z = [0, 1].map((x) => 10 * s.K - (10 * s.m * x + 10 * s.n)); return Z[0] + (Z[1] - Z[0]); }
  if (s.kurgu === 4) { const G = [s.a, s.b, s.c, s.d], T = G.map((g, i) => g + [s.p, s.q, s.r, s.t][i]); return yuv(ort(T) - ort(G), 5); }
  { const P = [[0, s.h]]; [[1, s.p], [3, s.q], [4, s.r], [6, s.t]].forEach(([x, hiz]) => { const [x0, y0] = P[P.length - 1]; P.push([x, y0 + hiz * (x - x0)]); }); return Math.max(...P.slice(1).map(([x, y], i) => (y - P[i][1]) / (x - P[i][0]))); }
};
S["mat-11-veri-deney-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((n) => (10 * s.m * n + 10 * s.k * s.x) / n - 10 * (s.m + s.k), 0.01, 1e5), 4);
  if (s.kurgu === 2) { const S0 = s.r1 ** 2 + s.r2 ** 2 + s.r3 ** 2 + s.e ** 2; for (let y = -200; y <= 200; y++) { const r = y - (4 * s.m + s.n); if (r < 0 && s.r1 ** 2 + s.r2 ** 2 + s.r3 ** 2 + r * r === S0) return y; } return NaN; }
  if (s.kurgu === 3) return tara(1, 2000, (y) => Math.abs(ort([(2 * (s.k + s.g)) / 2, (4 * (s.k + s.h)) / 4, y / 5]) - s.k) < 1e-9);
  if (s.kurgu === 4) { const sbt = s.Y - s.m * s.X + s.d; return tara(-5000, 5000, (y) => { const xo = (4 * s.X + s.X + 5 * s.p) / 5, yo = (4 * s.Y + y) / 5; return Math.abs(yo - s.m * xo - sbt) < 1e-9; }); }
  { const h = s.h, D = [[h - 3, s.w - 8 * s.a], [h - 1, s.w], [h + 3, s.w - 8 * s.a]]; for (let hh = -5; hh <= 20; hh++) for (let k = 1; k <= 20; k++) { const c = D[0][1] + k * (D[0][0] - hh) ** 2; if (D.every(([x, y]) => -k * (x - hh) ** 2 + c === y)) { let m = -Infinity; for (let x = 0; x <= 15; x += 0.5) m = Math.max(m, -k * (x - hh) ** 2 + c); return m; } } return NaN; }
};
S["mat-11-veri-deney-zor"] = (s) => {
  if (s.kurgu === 1) { const az = [], cok = []; const ekle = (l, n, v) => { for (let i = 0; i < n; i++) l.push(v); }; ekle(az, 2 * s.t, s.P); ekle(cok, 8 * s.t, s.P + s.g); ekle(az, 8 * s.t, s.P + s.F); ekle(cok, 2 * s.t, s.P + s.F + s.h); return yuv(ort(az) - ort(cok), 5); }
  if (s.kurgu === 2) { const E = [s.a, s.b, s.c, s.d], Y = E.map((e, i) => s.m * (i + 1) + e), SSE = (k) => Y.reduce((t, y, i) => t + (y - s.m * (i + 1) - k) ** 2, 0), h = SSE(s.n); for (let k = -200; k <= 200; k += 0.5) if (Math.abs(k - s.n) > 0.1 && Math.abs(SSE(k) - h) < 1e-9) return k; return NaN; }
  if (s.kurgu === 3) { const y1 = s.a + s.b, y2 = s.a / 2 + s.b; for (let a = 0; a <= 500; a++) { const b = y1 - a; if (Math.abs(a / 2 + b - y2) < 1e-9) return yuv(a / s.k + b, 5); } return NaN; }
  if (s.kurgu === 4) { const P = [1, 2, 3, 4, 5].map((x, i) => [x, s.m * x + s.n + (i - 2) * s.z * s.u]); const egim = (P[4][1] - P[0][1]) / 4; return yuv(P[0][1] + egim * (s.X - 1), 5); }
  return tara(1, 1000, (x) => x * x - (s.m * x + s.n) >= s.D);
};
S["yazili-mat-11-veri-deney"] = { parts: {
  0: (s) => yuv([() => s.m * s.x + s.n, () => s.n - (s.j / 10) * s.x, () => { let d = 0; for (let i = 0; i < s.K; i++) if (i >= s.m * s.x + s.n) d++; return d; }, () => { const g = (x) => (x <= s.h ? s.s + s.a * (x - 1) : s.s + s.a * (s.h - 1) - s.b * (x - s.h)); let best = 1; for (let x = 2; x <= 8; x++) if (g(x) > g(x - 1)) best = x; return best; }, () => Math.max(...[s.a, s.b, s.c, s.d, s.e, s.g].map(Math.abs))][s.kurgu - 1](), 5),
  1: (s) => yuv([() => kok((x) => s.m * x + s.n - (s.m * s.x + s.n + s.m * s.d), -100, 500), () => kok((x) => s.n - (s.j / 10) * x - s.t, 0, 1e4), () => (s.K - (s.m * 1 + s.n)) - (s.K - (s.m * 2 + s.n)), () => { const g = (x) => s.s + s.a * (x - 1); return g(2) - g(1); }, () => [s.a, s.b, s.c, s.d, s.e, s.g].filter((t) => t < 0).length][s.kurgu - 1](), 5),
  2: (s) => yuv([() => { const l = []; for (let i = 0; i < 10; i++) l.push(s.m * s.X + s.n); for (let i = 0; i < 30; i++) l.push(s.m * s.X + s.n + s.m * s.d); return ort(l); }, () => kok((x) => s.n - (s.j / 10) * x, 0, 1e4), () => tara(0, 1000, (x) => s.m * x + s.n === s.K - (s.m * x + s.n)), () => { let y = s.s + s.a * (s.h - 1); for (let x = s.h; x < 10; x++) y -= s.b; return y; }, () => s.m * s.k + s.n + [s.a, s.b, s.c, s.d, s.e, s.g][s.k - 1]][s.kurgu - 1](), 5),
} };
module.exports = S;
