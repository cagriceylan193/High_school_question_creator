// Matematik · questions/matematik-11-cokgen-kurgu.js için bağımsız çözümler: şekil koordinatlarla kurulur; uzunluk, alan ve açı sayısal olarak ölçülür.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const cevre = (l) => l.reduce((t, p, i) => t + uz(p, l[(i + 1) % l.length]), 0);
const alan = (l) => Math.abs(l.reduce((t, p, i) => { const q = l[(i + 1) % l.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const nk = (r, a) => [r * Math.cos((a * Math.PI) / 180), r * Math.sin((a * Math.PI) / 180)];
const ek = (p, q) => [p[0] + q[0], p[1] + q[1]];
const orta = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const kok = (g, a, b) => { const isa = Math.sign(g(a)); for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
S["mat-11-cokgen-kurgu-kolay"] = (s) => {
  if (s.kurgu === 1) { const { W, H, d } = s; return yuv(cevre([[0, 0], [W, 0], [W, H * 0.62], [W * 0.76, H * 0.62], [W * 0.76, H], [W * 0.52, H], [W * 0.52, H - d], [W * 0.28, H - d], [W * 0.28, H], [0, H]]), 5); }
  if (s.kurgu === 2) { const A = [0, 0], C = [s.e, 0], B = [s.e * 0.3, -s.g * 0.3], D = [s.e * 0.3, s.g * 0.7]; return yuv(cevre([orta(A, B), orta(B, C), orta(C, D), orta(D, A)]), 5); }
  if (s.kurgu === 3) { const l = [[0, 0], [s.a, 0], [s.a, s.h], [s.m, s.k], [0, s.h]]; let t = 0; const N = 400; for (let i = 0; i < N * s.a; i++) { const x = (i + 0.5) / N, ust = x < s.m ? s.h + ((s.k - s.h) * x) / s.m : s.k + ((s.h - s.k) * (x - s.m)) / (s.a - s.m); t += ust / N; } return l.length === 5 ? yuv(t, 3) : NaN; }
  if (s.kurgu === 4) { let toplam = 0; const kenar = new Map(); for (let i = 0; i < s.n; i++) { const x = 3 * i, l = i % 2 === 0 ? [[x, 0], [x + 4, 0], [x + 3, 1], [x + 1, 1]] : [[x + 1, 0], [x + 3, 0], [x + 4, 1], [x, 1]]; l.forEach((p, j) => { const q = l[(j + 1) % 4], an = [p, q].map(String).sort().join("|"), boy = p[1] === q[1] ? (Math.abs(q[0] - p[0]) / 2) * s.a : s.a; kenar.set(an, kenar.has(an) ? 0 : boy); }); } kenar.forEach((v) => { toplam += v; }); return yuv(toplam, 5); }
  { const C = (t) => { const D = [Math.cos(t), Math.sin(t)], c = [D[0] + 1, D[1]], B = [c[0] + Math.cos(t), 0]; return { D, c, B }; }; const aci = (t) => { const { D, B } = C(t); return (Math.acos(((0 - B[0]) * (D[0] - B[0])) / (B[0] * uz(B, D))) * 180) / Math.PI; }; const t = kok((x) => aci(x) - s.a, 0.01, Math.PI / 2 - 0.001), { D, c, B } = C(t), v = [B[0] - c[0], B[1] - c[1]], w = [D[0] - c[0], D[1] - c[1]]; return yuv((Math.acos((v[0] * w[0] + v[1] * w[1]) / (Math.hypot(...v) * Math.hypot(...w))) * 180) / Math.PI, 4); }
};
S["mat-11-cokgen-kurgu-orta"] = (s) => {
  if (s.kurgu === 1) { const u = kok((x) => (x + (s.s - x)) * 0 + x * x - (s.s - x) * (s.s - x) - s.s * s.k, 0, s.s); return yuv(u, 4); }
  if (s.kurgu === 2) { for (let D = 1; D < 180; D++) { const E = 180 - D / 2 - s.c / 2; if (Math.abs(E - (s.a + s.b) / 2) < 1e-9) return D; } return NaN; }
  if (s.kurgu === 3) { for (let n = 3; n <= 400; n++) if (Math.abs(((n - 2) * 180) / n - 2 * s.t) < 1e-9) return n * s.L; return NaN; }
  if (s.kurgu === 4) { const { a, b } = s, P = 4 * (a + b - s.x), x = kok((t) => { const c = a - t; return cevre([[0, 0], [a, 0], [a, c], [c + b, c], [c + b, c + b], [c, c + b], [c, a], [0, a]]) - P; }, 0, b), c = a - x; return yuv(alan([[0, 0], [a, 0], [a, c], [c + b, c], [c + b, c + b], [c, c + b], [c, a], [0, a]]), 4); }
  { const P = 2 * s.m * (s.p + s.q), ha = s.p * s.k, hb = s.q * s.k, a = kok((x) => x * ha - (P / 2 - x) * hb, 0, P / 2), b = P / 2 - a, D = [Math.sqrt(b * b - ha * ha), ha]; return yuv(alan([[0, 0], [a, 0], ek([a, 0], D), D]), 4); }
};
S["mat-11-cokgen-kurgu-zor"] = (s) => {
  if (s.kurgu === 1) { for (let e = 1; e <= 60; e++) for (let g = 1; g <= 60; g++) { let p = [0, 0]; [s.a, s.b, s.c, s.d, e, g].forEach((L, i) => { p = ek(p, nk(L, 60 * i)); }); if (Math.hypot(...p) < 1e-6) return s.a + s.b + s.c + s.d + e + g; } return NaN; }
  if (s.kurgu === 2) { const x = kok((t) => t * t - s.b * s.b - (s.a - t) * (s.a - t), 0, s.a); return yuv(alan([[0, 0], [x, 0], [s.a, s.b], [s.a - x, s.b]]), 4); }
  if (s.kurgu === 3) { const H = [0, 1, 2, 3, 4, 5].map((i) => nk(s.a, 60 * i)), l = H.flatMap((p, i) => [ek(p, nk(s.a, 60 * i + 30)), ek(H[(i + 1) % 6], nk(s.a, 60 * i + 30))]), A = alan(l); for (let n = 0; n <= 6000; n++) { const m = A - n * Math.sqrt(3); if (Math.abs(m - Math.round(m)) < 1e-6 && Math.round(m) >= 0) return Math.round(m) + n; } return NaN; }
  if (s.kurgu === 4) { const p = s.p, A = 4 * s.p * s.p - 4 * s.p * s.q, yildiz = (h) => [[-p, -p], [0, -p + h], [p, -p], [p - h, 0], [p, p], [0, p - h], [-p, p], [-p + h, 0]], h = kok((t) => alan(yildiz(t)) - A, 0, p); return yuv(cevre(yildiz(h)), 4); }
  { const a = s.c + 2 * s.p, D = [0, s.h], C = [s.c, s.h], T = alan([[0, 0], [a, 0], C, D]), e = kok((x) => alan([[0, 0], [x, 0], D]) - T / 2, 0, a); return yuv(uz(C, [e, 0]), 4); }
};
const altigen = (a) => [0, 1, 2, 3, 4, 5].map((i) => nk(a, 60 * i));
const yildiz = (a) => altigen(a).flatMap((p, i) => [p, nk(a * Math.sqrt(3), 60 * i + 30)]);
const kulube = (s) => [[0, 0], [2 * s.p, 0], [2 * s.p, s.h], [s.p, s.h + s.r], [0, s.h]];
const ok = (s) => [[0, -s.w / 2], [s.L, -s.w / 2], [s.L, -s.p], [s.L + s.t, 0], [s.L, s.p], [s.L, s.w / 2], [0, s.w / 2]];
const park = (s) => [[0, 0], [s.g / 10, 0], [s.g / 10 + s.p / 10, s.q / 10], [s.p / 10, s.q / 10]];
const bahce = (s) => { const L = 2 * s.t, A = [0, 0], B = [L, 0], C = [L, L], D = [0, L]; return { L, A, B, C, D, E: orta(A, B), F: orta(B, C), G: orta(C, D), H: orta(D, A) }; };
const kes = (p, q, r, t) => { const d = (q[0] - p[0]) * (t[1] - r[1]) - (q[1] - p[1]) * (t[0] - r[0]), k = ((r[0] - p[0]) * (t[1] - r[1]) - (r[1] - p[1]) * (t[0] - r[0])) / d; return [p[0] + k * (q[0] - p[0]), p[1] + k * (q[1] - p[1])]; };
S["yazili-mat-11-cokgen-kurgu"] = { parts: {
  0: (s) => yuv([
    () => cevre(yildiz(s.a)),
    () => alan(kulube(s)),
    () => alan(ok(s)),
    () => alan(park(s)),
    () => { const g = bahce(s); return uz(g.D, g.E) ** 2; },
  ][s.kurgu - 1](), 4),
  1: (s) => yuv([
    () => (alan(yildiz(s.a)) / Math.sqrt(3)) * 1.7,
    () => cevre(kulube(s)),
    () => cevre(ok(s)),
    () => { let t = 0; const d = uz([0, 0], [s.p / 10, s.q / 10]); for (let i = 0; i <= s.n; i++) t += d; for (let i = 0; i < s.n; i++) t += 2 * (s.g / 10); return t; },
    () => { const g = bahce(s); return alan([g.A, g.D, g.E]); },
  ][s.kurgu - 1](), 3),
  2: (s) => yuv([
    () => uz(nk(s.a * Math.sqrt(3), 30), nk(s.a * Math.sqrt(3), 210)) ** 2,
    () => uz([0, 0], kulube(s)[3]) ** 2,
    () => { const l = ok(s), x = l.map((p) => p[0]), y = l.map((p) => p[1]); return (Math.max(...x) - Math.min(...x)) * (Math.max(...y) - Math.min(...y)) - alan(l); },
    () => Math.sqrt((s.m / 10) ** 2 - (s.q / 10) ** 2),
    () => { const g = bahce(s), P = kes(g.D, g.E, g.A, g.F), Q = kes(g.A, g.F, g.B, g.G), R = kes(g.B, g.G, g.C, g.H), T = kes(g.C, g.H, g.D, g.E); return alan([P, Q, R, T]); },
  ][s.kurgu - 1](), 3),
} };
module.exports = S;
