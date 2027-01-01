// Matematik · questions/matematik-11-veri-tablo.js için bağımsız çözümler: veri tablo ya da diyagramdaki gibi
// yeniden kurulur; sonuç sıralama, sayma, deneme ya da tarama ile bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((a, b) => a + b, 0);
const ort = (l) => top(l) / l.length;
const med = (l) => { const s = [...l].sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const ara = (a, b, adim, ok) => { for (let i = 0; a + i * adim <= b; i++) { const x = a + i * adim; if (ok(x)) return x; } return NaN; };
const DIZ = [[3, 6, 1, 5, 2, 4], [5, 2, 4, 1, 6, 3], [2, 4, 6, 3, 1, 5], [4, 1, 5, 6, 3, 2], [6, 3, 2, 4, 5, 1], [2, 5, 3, 6, 4, 1]];
const RP = [[3, -1, 2, -1, -2, -1], [-2, 1, 1, -2, 1, 1], [2, -1, -2, 1, 2, -2], [-1, -1, 4, -1, -2, 1], [1, 1, -3, 2, 1, -2], [-3, 2, -1, 2, -1, 1], [1, -2, 1, -2, 3, -1], [-1, 2, 1, 1, -1, -2]];
const DP = [[[-4, -3], [-2, -2], [-1, 1], [1, -1], [3, 1]], [[-3, -4], [-2, 1], [1, -2], [2, 3], [4, 4]], [[-4, -2], [-3, -3], [0, 1], [1, 2], [2, -2]], [[-2, -4], [-1, -1], [1, 0], [3, 2], [4, 3]], [[-4, -4], [-1, 2], [1, -3], [2, 1], [3, -1]], [[-3, 1], [-1, -3], [0, -1], [2, -1], [4, 1]]];
const ART5 = [[-1, 0, 2, -2, 1], [2, -1, -2, 0, 1], [0, 2, -1, 1, -2], [-2, 1, 0, 2, -1], [1, -2, 1, -1, 1], [-1, 3, -1, 0, -1]];
const AR = [[1, -2, 0, 3, -2], [-1, 2, 1, -3, 1], [2, 0, -1, 2, -3], [-2, 1, 2, -2, 1], [0, -1, -2, 1, 2], [3, -2, 1, -1, -1]];
const R4 = [[1, -1, -1, 1], [-1, 1, 1, -1], [2, -1, -2, 1], [-2, 1, 2, -1], [1, -2, 0, 1], [-1, 2, 0, -1]];

S["mat-11-veri-tablo-kolay"] = (s) => {
  if (s.kurgu === 1) { const sap = [s.a, s.b, s.c, s.d, s.e, s.g]; return DIZ[s.p - 1].map((t, i) => [2 * t, s.h + 4 * t + sap[i]]).sort((a, b) => a[0] - b[0])[s.r - 1][1]; }
  if (s.kurgu === 2) { const L = DIZ[s.p - 1].map((h, i) => ({ saat: h + 1, kg: s.t + 5 * DIZ[s.q - 1][i] })); return L.sort((a, b) => b.saat - a.saat)[0].kg; }
  if (s.kurgu === 3) { const cum = [0]; [s.a, s.b, s.c, s.d, s.e].forEach((t) => cum.push(cum[cum.length - 1] + t)); let en = 0; for (let i = 1; i < cum.length; i++) en = Math.max(en, cum[i] - cum[i - 1]); return en; }
  if (s.kurgu === 4) { const K = [[[4, 75], [5.5, 90], [4.5, 95], [6, 65]], [[8, 80], [9.5, 70], [7.5, 95], [10, 90]], [[5, 35], [6, 55], [4, 45], [5.5, 25]], [[8.5, 40], [7.5, 25], [10, 50], [9, 30]]]; const P = [s.n1, s.n2, s.n3, s.n4].flatMap((n, k) => K[k].slice(0, n)); const kos = [(x, y) => x < 7 && y >= 60, (x, y) => x >= 7 && y >= 60, (x, y) => x < 7 && y < 60, (x, y) => x >= 7 && y < 60][s.z - 1]; return P.filter(([x, y]) => kos(x, y)).length; }
  { const A = [s.a, s.b, s.c, s.d, s.x], B = [s.a + s.e, s.b + s.g, s.c + s.h, s.d + s.j]; return ara(-100, 200, 1, (v) => Math.abs(ort([...B, v].map((t, i) => t - A[i])) - s.m) < 1e-9); }
};
S["mat-11-veri-tablo-orta"] = (s) => {
  if (s.kurgu === 1) { const P = [[2, s.b - s.d], [5, s.b], [8, s.b + s.d], [12, s.b + s.u - s.e], [15, s.b + s.u + 2 * s.e], [18, s.b + s.u - s.e], [22, s.b - s.w - s.g], [27, s.b - s.w + s.g]]; const M = [0, 10, 20].map((a) => ort(P.filter(([x]) => x > a && x < a + 10).map((q) => q[1]))); return yuv(Math.max(...M) - Math.min(...M)); }
  if (s.kurgu === 2) { const X = [1, 2, 3, 4, 5, 6], Y = X.map((x, i) => s.m * x + s.n + RP[s.p - 1][i]), xo = ort(X), yo = ort(Y); return top(X.filter((x, i) => Y[i] > yo + s.m * (x - xo) + 1e-9)); }
  if (s.kurgu === 3) { const X = [0, 1, 2, 3, 4].map((i) => s.a + i * s.k), a = Math.min(...X), b = Math.max(...X), w = (b - a) / 4; let en = -Infinity; for (let i = 0; i <= 6000; i++) { const x = i / 100; if (x >= a - w - 1e-9 && x <= b + w + 1e-9) en = Math.max(en, s.m * x + s.n); } return yuv(en); }
  if (s.kurgu === 4) { const nA = s.p * s.t, A = [s.x, s.y0], T = [s.x + s.q * s.dx, s.y0 + s.q * s.dy], B = [s.x + (s.p + s.q) * s.dx, s.y0 + (s.p + s.q) * s.dy]; return ara(1, 500, 1, (nB) => [0, 1].every((j) => Math.abs((nA * A[j] + nB * B[j]) / (nA + nB) - T[j]) < 1e-9)); }
  { const M = [s.b]; [s.c, s.d, s.e, s.g].forEach((t) => M.push(M[M.length - 1] + t)); const gun = []; M.forEach((m, i) => gun.push(ara(0, 500, 1, (v) => Math.abs(ort([...gun, v]) - m) < 1e-9))); return gun[s.k - 1]; }
};
S["mat-11-veri-tablo-zor"] = (s) => {
  if (s.kurgu === 1) { const g1 = [s.b + s.a, s.b - s.c, s.b], g3 = [s.b + 2 * s.h, s.b + 2 * s.h + s.g, s.b + 2 * s.h - s.j]; return ara(-50, 200, 0.5, (v) => { const P = [[2, med(g1)], [5, med([s.b + s.h + s.e, v, s.b + s.h - s.d])], [8, med(g3)]]; return Math.abs((P[1][1] - P[0][1]) * (P[2][0] - P[0][0]) - (P[2][1] - P[0][1]) * (P[1][0] - P[0][0])) < 1e-9; }); }
  if (s.kurgu === 2) { const b1 = s.a + s.s, a2 = b1 + s.w, b2 = a2 + s.t; let n = 0; for (let x = 0; x <= 100; x++) { if (x < s.a || x > a2 || x < b1 || x > b2) continue; if ((s.m + s.d) * x + s.n > s.m * x + s.n + s.d * (b1 + s.j)) n++; } return n; }
  if (s.kurgu === 3) { const M = 3.5 * s.m + s.n, y1 = s.m + s.n + s.r1, y2 = 2 * s.m + s.n + s.r2, y4 = 4 * s.m + s.n + s.r4, y6 = 6 * s.m + s.n + s.r6; for (let Q = -100; Q <= 300; Q++) { const P = 6 * M - y1 - y2 - y4 - y6 - Q; const e = ((y4 + Q + y6) / 3 - (y1 + y2 + P) / 3) / (5 - 2); if (Math.abs(e - s.m) < 1e-9) return Q; } return NaN; }
  if (s.kurgu === 4) { const L = []; for (let i = 0; i < 20; i++) L.push(i < s.f1 ? [5, s.b] : i < s.f1 + s.f2 ? [15, s.b + s.u] : [25, s.b + s.u + s.w]); const xo = ort(L.map((q) => q[0])), yo = ort(L.map((q) => q[1])); return yuv(yo + s.m * (s.x - xo)); }
  { const P = DP[s.p - 1].map(([a, b]) => [s.gx + a, s.gy + b]); const x = ara(-60, 80, 1, (v) => Math.abs(ort([...P.map((q) => q[0]), v]) - s.gx) < 1e-9), y = ara(-60, 80, 1, (v) => Math.abs(ort([...P.map((q) => q[1]), v]) - s.gy) < 1e-9); return ara(0, 100, 1, (u) => Math.abs(y - (x + s.n)) === u); }
};
const bufe = (s) => DIZ[s.p - 1].map((k, i) => ({ x: s.t + 2 * k, y: s.m * (s.t + 2 * k) + s.n + RP[s.q - 1][i] }));
const tarti = (s) => [0, 1, 2, 3, 4].map((i) => { const r = s.a + i * s.h; return [r, r + s.c + ART5[s.p - 1][i] - r]; });
const gubre = (s, ikinci) => [1, 2, 3, 4].map((x, i) => s.m * x + s.a + (ikinci ? s.g + R4[(s.p + 2) % 6][i] : R4[s.p - 1][i]));
const yay = (s) => ({ 2: [s.b - s.d, s.b + s.d, s.b], 4: [s.b + s.h + s.k, s.b + s.h + s.k - s.e, s.b + s.h + s.k + s.e], 6: [s.b + 2 * s.h + s.g, s.b + 2 * s.h, s.b + 2 * s.h - s.g] });
const eksik = (s) => { const P = ara(-100, 200, 1, (v) => Math.abs(ort([s.a, s.b, v, s.c, s.d]) - s.X) < 1e-9), X = [s.a, s.b, P, s.c, s.d], Y = X.map((x, i) => s.m * x + s.n + AR[s.p - 1][i]); const Q = ara(-300, 500, 1, (v) => Math.abs(ort([Y[0], Y[1], Y[2], v, Y[4]]) - (s.m * s.X + s.n)) < 1e-9); return { P, Q }; };
S["yazili-mat-11-veri-tablo"] = { parts: {
  0: (s) => [() => bufe(s).sort((a, b) => b.x - a.x)[0].y, () => Math.max(...tarti(s).map((q) => q[1])), () => ort(gubre(s)), () => ort(yay(s)[2]), () => eksik(s).P][s.kurgu - 1](),
  1: (s) => [() => yuv(ort(bufe(s).map((q) => q.y))), () => yuv(ort(tarti(s).map((q) => q[1]))), () => ort(gubre(s, true)), () => yuv((ort(yay(s)[6]) - ort(yay(s)[2])) / 4), () => eksik(s).Q][s.kurgu - 1](),
  2: (s) => [() => bufe(s).filter((q) => q.y > s.m * q.x + s.n).length, () => s.x + yuv(ort(tarti(s).map((q) => q[1]))), () => { const f = (ikinci) => (x) => ort(gubre(s, ikinci)) + s.m * (x - 2.5); return yuv(f(true)(7) - f(false)(7)); }, () => { const M = yay(s), d = (x) => ort(M[2]) + ((ort(M[6]) - ort(M[2])) / 4) * (x - 2); return yuv(ort(M[4]) - d(4)); }, () => Math.abs(eksik(s).Q - (s.m * s.c + s.n))][s.kurgu - 1](),
} };
module.exports = S;
