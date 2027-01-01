// Matematik · questions/matematik-11-veri-model.js için bağımsız çözümler: veri yeniden kurulur, sorulan büyüklük sayma, tarama ya da regresyonla bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((a, b) => a + b, 0);
const ort = (l) => top(l) / l.length;
// en küçük kareler: [eğim, sabit]
const ekk = (X, Y) => { const a = ort(X), b = ort(Y); let p = 0, q = 0; X.forEach((x, i) => { p += (x - a) * (Y[i] - b); q += (x - a) ** 2; }); return [p / q, b - (p / q) * a]; };
const ara = (g, lo, hi, adim = 1) => { for (let t = lo; t <= hi + 1e-9; t += adim) if (g(t)) return yuv(t); return NaN; };
const ORAN = [[0, 1, 0, 1, 0, 1], [1, 0, 1, 0, 1, 0], [0, 0, 1, 1, 0, 1], [1, 1, 0, 0, 1, 0]];
const MEVSIM = [[3, 5, -2, -6], [5, -1, -6, 2], [-4, 2, 6, -4], [2, -5, -1, 4]];
const KAR = [[2, 0, 4, 1, 3], [4, 1, 2, 3, 0], [1, 3, 0, 4, 2], [3, 4, 1, 0, 2]];
S["mat-11-veri-model-kolay"] = (s) => {
  if (s.kurgu === 1) { let en = -1, x = 0; for (let i = 1; i <= 6; i++) { const y = i === s.p ? s.r * i + s.k : s.r * i - ORAN[s.w - 1][i - 1], o = y / (i * s.d); if (o > en) { en = o; x = i * s.d; } } return x; }
  if (s.kurgu === 2) { const q = s.g + s.h, Y = []; for (let i = 1; i <= 9; i++) Y.push(i < s.g ? s.T - 2 - ((i + s.s) % 3) : i === s.g ? s.T + 1 : i < q ? ((i - s.g) % 2 ? s.T + 2 : s.T - 1) : i === q ? s.T - 1 : s.T + ((i + s.s) % 3)); return ara((x) => Y.slice(x - 1).every((t) => t >= s.T), 1, 9); }
  if (s.kurgu === 3) { const A = [5, 3, 4, 1, 0, 2].map((e) => s.h - e), B = (s.n === 4 ? [-1, 0, 1, 2, 1, 3] : [-3, -1, 0, -2, 1, 2]).map((e) => s.h + e); return B.filter((b) => A.every((a) => b > a)).length; }
  if (s.kurgu === 4) { const bir = (s.s * s.a) / s.a; let t = 0; for (let i = 0; i < s.b; i++) t += bir; return t; }
  { const l = []; [[s.y1, s.k], [s.y1 + s.g, s.l], [s.y1 + s.g + s.h, s.m]].forEach(([y, n]) => { for (let i = 0; i < n; i++) l.push(y); }); return yuv(ort(l), 4); }
};
S["mat-11-veri-model-orta"] = (s) => {
  if (s.kurgu === 1) { let en = -1e9; for (const p of [-s.e, s.e]) for (const q of [-s.e, s.e]) en = Math.max(en, s.m * (s.a + s.d) + s.n + q - (s.m * s.a + s.n + p)); return en; }
  if (s.kurgu === 2) { let y = s.n; for (let i = 0; i < s.x; i++) y += s.m; let z = s.c; for (let i = 0; i < y; i++) z += s.k; return z; }
  if (s.kurgu === 3) { const [a, b] = ekk([2, 3], [2 * s.a + s.b, 3 * s.a + s.b]); return yuv(a * Math.sqrt(25) + b, 4); }
  if (s.kurgu === 4) { const c = s.m * s.B - s.k, X = [1, 2, 3, 4].map((i) => s.B + i); return yuv(ekk(X.map((x) => x - s.B), X.map((x) => s.m * x - c))[1], 4); }
  { const bilinen = [s.X - s.a, s.X - 1, s.X + s.c], ys = [...bilinen, s.X + s.a + 1 - s.c].map((t, i) => s.m * t + s.n + [1, -1, 1, -1][i]); return ara((u) => Math.abs(ort(ys) - s.m * ort([...bilinen, u]) - s.n) < 1e-9, -20, 60); }
};
S["mat-11-veri-model-zor"] = (s) => {
  if (s.kurgu === 1) { const S0 = [-s.p, -s.q, 0, s.r, s.t], Y = KAR[s.s - 1].map((j, i) => s.m * (i + 1) + s.M + S0[j]); let en = 1e9; for (let b = -20; b <= 40; b++) en = Math.min(en, top(Y.map((y, i) => Math.abs(y - s.m * (i + 1) - b)))); return en; }
  if (s.kurgu === 2) { let A = s.a, B = s.a; for (let x = 1; x <= s.k; x++) { A += s.a * s.r - s.a; B *= s.r; } return B - A; }
  if (s.kurgu === 3) { const X = [1, 2, 3, 6], Y = X.map((x, i) => s.m * x + s.n + [1, -2, 1, 0][i] * s.w), eski = ekk(X, Y), x5 = ort(X); const [m, n] = ekk([...X, x5], [...Y, eski[0] * x5 + eski[1] + s.k]); return yuv(m * s.P + n, 4); }
  if (s.kurgu === 4) { const art = []; for (let i = 0; i < 16; i++) art.push(MEVSIM[s.w - 1][i % 4] * s.h); return s.m * s.P + s.n + art[s.P - 1]; }
  { const y = [1, 2, 3, 4].map((x) => s.a * x * x + s.b * x + s.c); while (y.length < 7) { const n = y.length, d1 = y[n - 1] - y[n - 2], d0 = y[n - 2] - y[n - 3]; y.push(y[n - 1] + d1 + (d1 - d0)); } return y[6]; }
};
const P = [
  [(s) => s.n + 8 * s.m, (s) => s.m * 5 + s.n + s.h + s.j - (s.m * 5 + s.n), (s) => ara((k) => Math.abs(top([s.k, -s.k, s.j, -s.j].map((e) => s.h + e - k))) < 1e-9, -20, 20)],
  [(s) => { let y = s.a * s.TA; for (let i = 0; i < s.t; i++) y -= s.a; return y; }, (s) => (s.b * s.TB - (s.b * s.TB - s.b)) - (s.a * s.TA - (s.a * s.TA - s.a)), (s) => ara((x) => s.a * s.TA - s.a * x <= 0, 0, 50) - ara((x) => s.b * s.TB - s.b * x <= 0, 0, 50)],
  [(s) => yuv(ort([5 * s.k + s.d, 10 * s.k - s.d, 15 * s.k - s.d, 30 * s.k + s.d]) / ort([5, 10, 15, 30])), (s) => s.N * s.k, (s) => ara((x) => s.k * x >= 60 * s.T, 0, 1000)],
  [(s) => s.n + s.c * s.m, (s) => s.n + 30 * s.m, (s) => s.n + 30 * s.m - s.H],
  [(s) => s.n + s.m * s.j - s.n, (s) => s.m * s.x + s.n, (s) => ara((t) => s.m * t + s.n + s.m * s.j >= s.m * s.x + s.n, 0, 60)],
];
S["yazili-mat-11-veri-model"] = { parts: { 0: (s) => P[s.kurgu - 1][0](s), 1: (s) => P[s.kurgu - 1][1](s), 2: (s) => P[s.kurgu - 1][2](s) } };
module.exports = S;
