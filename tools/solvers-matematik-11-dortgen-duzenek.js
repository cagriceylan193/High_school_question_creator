// Matematik · questions/matematik-11-dortgen-duzenek.js için bağımsız çözümler: düzenek koordinatla kurulur, ölçülür ya da sayısal kök bulunur.
"use strict";
const S = {};
const D = Math.PI / 180;
const yuv = (t, k = 5) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const aci = (v, p, q) => { const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) / D; };
const alan = (l) => Math.abs(l.reduce((t, p, i) => { const q = l[(i + 1) % l.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const kok = (g, a, b) => { const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
// (x1,y1) ve (x2,y2) ile (x3,y3)-(x4,y4) doğrularının kesişimi
const kes = (a, b, c, d) => { const den = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]), t = ((a[0] - c[0]) * (c[1] - d[1]) - (a[1] - c[1]) * (c[0] - d[0])) / den; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
const R1 = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]];
const R2 = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]];
const KP = [[5, 13, 11, 20], [5, 13, 30, 37], [7, 25, 11, 30], [7, 25, 25, 40], [10, 26, 22, 40], [8, 17, 12, 25], [8, 17, 28, 39], [9, 41, 21, 50], [9, 41, 33, 58]];
const T2 = [[12, 5, 13], [15, 8, 17], [24, 7, 25], [21, 20, 29], [35, 12, 37], [40, 9, 41]];
const C1 = [[25, 24, 20], [25, 24, 15], [25, 20, 7], [50, 48, 40], [65, 63, 60], [65, 60, 39], [85, 84, 77], [65, 56, 25], [85, 75, 51]];
const C3 = [[80, 20], [75, 50], [90, 18], [120, 24], [96, 48], [66, 33], [84, 42], [60, 30], [90, 45], [70, 30], [90, 30], [120, 40], [105, 42], [72, 24], [60, 20], [80, 48], [100, 25]];
const C5 = [[12, 13, 15], [12, 13, 20], [12, 15, 20], [12, 13, 37], [24, 25, 30], [24, 26, 40], [15, 17, 25], [15, 17, 39], [20, 25, 29], [8, 10, 17], [12, 15, 37], [24, 25, 26], [24, 25, 40], [24, 30, 40], [30, 34, 50]];

S["mat-11-dortgen-duzenek-kolay"] = (s) => {
  if (s.kurgu === 1) { const c = Math.cos(s.a * D), n = Math.sin(s.a * D); return yuv(aci([0, 0], [-c, n], [c, n])); }
  if (s.kurgu === 2) { const [d, r] = T2[s.i - 1]; return yuv(alan([[0, 0], [d, r], [d, r + s.h], [0, s.h]])); }
  if (s.kurgu === 3) { const e = s.a - s.c, x = (s.b ** 2 - s.d ** 2 + e * e) / (2 * e), h = Math.sqrt(s.b ** 2 - x * x), A = [0, 0], B = [s.a, 0], C = [x + s.c, h], Dn = [x, h], E = [C[0] - (Dn[0] - A[0]), C[1] - (Dn[1] - A[1])]; return yuv(uz(E, B) + uz(B, C) + uz(C, E)); }
  if (s.kurgu === 4) { const h = s.a / 2, kose = [[-h, -h], [h, -h], [h, h], [-h, h]]; const dis = kose.map((p, i) => { const q = kose[(i + 1) % 4], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; return [p, [2 * m[0], 2 * m[1]]]; }).flat(); return yuv(alan(dis)); }
  const A = [0, 1 / Math.tan((s.a * D) / 2)], B = [-1, 0], C = [0, -1 / Math.tan((s.g * D) / 2)]; return yuv(aci(B, A, C));
};
S["mat-11-dortgen-duzenek-orta"] = (s) => {
  if (s.kurgu === 1) { const h = s.l - s.e; return yuv(kok((x) => uz([0, 0], [x, h]) - s.l, 0, 2 * s.l)); }
  if (s.kurgu === 2) { const [p, , r] = R2[s.i - 1], AB = 2 * r * s.m, AE = 2 * p * s.m; const A = 2 * Math.acos(p / r), b = AB / 2, Dn = [b * Math.cos(A), b * Math.sin(A)], E = [Dn[0] + b, Dn[1]]; if (Math.abs(uz([0, 0], E) - AE) > 1e-6) return NaN; if (Math.abs(aci([0, 0], E, [AB, 0]) - (A / D) / 2) > 1e-6) return NaN; return yuv(uz([AB, 0], E)); }
  if (s.kurgu === 3) { const [, w, h, dd] = KP[s.i - 1].map((t) => t * s.k); return yuv(kok((d) => Math.hypot(Math.sqrt(w * w - d * d), h + d) - dd, 0, w * 0.999)); }
  if (s.kurgu === 4) { const l = kok((t) => { const a = s.c + 2 * t * Math.cos(60 * D); return a + s.c + 2 * t - s.T; }, 0, 1000); return yuv(s.c + 2 * l * Math.cos(60 * D)); }
  { const h = s.S / s.m; return yuv(kok((a) => { const c = a - h / Math.tan(45 * D); return alan([[0, 0], [a, 0], [c, h], [0, h]]) - s.S; }, h, 500)); }
};
S["mat-11-dortgen-duzenek-zor"] = (s) => {
  if (s.kurgu === 1) { const [L, w1, w2] = C1[s.i - 1].map((t) => t * s.k); const yuk = (w) => kok((h) => Math.hypot(w, h) - L, 0, L); return yuv(s.n * yuk(w2) - s.n * yuk(w1), 4); }
  if (s.kurgu === 2) { const B = [-Math.sin(s.p * D), Math.cos(s.p * D)], q = (180 - s.g) * D, E = [B[0] + Math.sin(q), B[1] + Math.cos(q)], F = [E[0], E[1] + 0.5]; if (Math.abs(aci(E, B, F) - s.g) > 1e-6) return NaN; return yuv(aci(B, [0, 0], E)); }
  if (s.kurgu === 3) { const [a, c] = C3[s.i - 1].map((t) => t * s.k), h = a, o = (a - c) * 0.3, A = [0, 0], B = [a, 0], C = [o + c, h], Dn = [o, h], O = kes(A, C, B, Dn), sol = kes(A, Dn, O, [O[0] + 1, O[1]]), sag = kes(B, C, O, [O[0] + 1, O[1]]); return yuv(a + c + uz(sol, sag), 4); }
  if (s.kurgu === 4) { const [p, q] = [[3, 4], [4, 3], [5, 12], [12, 5], [8, 15], [15, 8]][s.i - 1], a = 4 * p * s.k, b = 2 * q * s.k, A = [0, 0], B = [a, 0], C = [a, b], Dn = [0, b], E = [a / 2, 0], F = [a / 2, b], G = kes(A, F, Dn, E), H = kes(B, F, C, E); return yuv(uz(E, G) + uz(G, F) + uz(F, H) + uz(H, E), 4); }
  { const [h, p, q] = C5[s.i - 1].map((t) => t * s.k); const x = kok((t) => Math.hypot(h, t) - p, 0, p), y = kok((t) => Math.hypot(h, t) - q, 0, q); return yuv(alan([[0, x], [-h, 0], [0, -y], [h, 0]]), 3); }
};
const y = [
  (s) => { const [L, yk] = [[5, 3], [13, 5], [17, 8], [25, 7]][s.i - 1].map((t) => t * s.m), t = s.t * D; const B1 = [Math.sin(t), Math.cos(t)]; const x = kok((v) => Math.hypot(v, yk) - L, 0, L); return [yuv(aci(B1, [0, 0], [B1[0], B1[1] + 1])), yuv(x, 4), yuv(alan([[0, 0], [x, yk], [x, yk + s.s], [0, s.s]]), 3)]; },
  (s) => { const W = [4, 3, 12, 5, 15, 8][s.i - 1] * s.m, H = [3, 4, 5, 12, 8, 15][s.i - 1] * s.m, A = [0, 0], B = [W, 0], C = [W, H], Dn = [0, H], O = kes(A, C, B, Dn), k = uz(A, C), sol = kes(A, Dn, O, [O[0] + 1, O[1]]), sag = kes(B, C, O, [O[0] + 1, O[1]]); return [yuv(k), yuv(uz(A, O) + uz(O, B) + W), yuv(2 * (W + H) + k + uz(B, Dn) + uz(sol, sag))]; },
  (s) => { const p = [3, 4, 8, 12][s.i - 1] * s.k, q = [4, 3, 15, 5][s.i - 1] * s.k; let toplam = 0, n = 0, bos = 0; const kenar = uz([p, 0], [0, q]); for (let r = 0; r < s.n; r++) for (let c = 0; c < s.m; c++) { const l = [[2 * p * c, 2 * q * r + q], [2 * p * c + p, 2 * q * r], [2 * p * c + 2 * p, 2 * q * r + q], [2 * p * c + p, 2 * q * r + 2 * q]]; toplam += l.reduce((t, v, i) => t + uz(v, l[(i + 1) % 4]), 0); n += alan(l); } for (let r = 1; r < s.n; r++) for (let c = 1; c < s.m; c++) bos += alan([[2 * p * c - p, 2 * q * r], [2 * p * c, 2 * q * r - q], [2 * p * c + p, 2 * q * r], [2 * p * c, 2 * q * r + q]]); return [yuv(kenar), yuv(toplam, 3), yuv(n + bos, 3)]; },
  (s) => { const h = [12, 12, 12, 12, 12, 12, 24, 24, 24, 24, 24, 24][s.i - 1] * s.k, m = [9, 16, 35, 16, 35, 35, 10, 18, 32, 18, 32, 32][s.i - 1] * s.k, d = [5, 5, 5, 9, 9, 16, 7, 7, 7, 10, 10, 18][s.i - 1] * s.k, A = [0, 0], B = [m + d, 0], Dn = [d, h], C = [m, h]; if (Math.abs(uz(Dn, C) - (m - d)) > 1e-9) return []; return [yuv(uz(A, Dn)), yuv(uz([(A[0] + Dn[0]) / 2, (A[1] + Dn[1]) / 2], [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2])), yuv(uz(A, C))]; },
  (s) => { const w = [12, 24, 15, 20, 40, 35][s.i - 1] * s.m, u = [4, 6, 6, 8, 9, 5][s.i - 1] * s.m, v = u + [5, 7, 8, 15, 9, 12][s.i - 1] * s.m, l = [[0, 0], [w, 0], [w, v], [0, u]], o = kes(l[3], l[2], [w / 2, 0], [w / 2, 1]); return [yuv(uz(l[3], l[2])), yuv(o[1], 3), yuv(alan(l), 3)]; },
];
S["yazili-mat-11-dortgen-duzenek"] = { parts: { 0: (s) => y[s.kurgu - 1](s)[0], 1: (s) => y[s.kurgu - 1](s)[1], 2: (s) => y[s.kurgu - 1](s)[2] } };
module.exports = S;
