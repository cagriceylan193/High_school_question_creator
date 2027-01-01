// Matematik · questions/matematik-11-dortgen-hareket.js için bağımsız çözümler: noktalar koordinatta zaman içinde yürütülür,
// alanlar köşelerden (ayakkabı bağı) ölçülür, bilinmeyen anlar tarama ve ikiye bölmeyle bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const kok = (g, lo, hi) => { let a = lo, b = hi; const s = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === s) a = m; else b = m; } return (a + b) / 2; };
// kırık yol üzerinde s uzunluk yürünce varılan nokta
const yol = (P, s) => { for (let i = 0; i + 1 < P.length; i++) { const l = uz(P[i], P[i + 1]); if (s <= l + 1e-12) { const t = s / l; return [P[i][0] + t * (P[i + 1][0] - P[i][0]), P[i][1] + t * (P[i + 1][1] - P[i][1])]; } s -= l; } return P[P.length - 1]; };
const dk = (a, b) => [[0, 0], [a, 0], [a, b], [0, b]];

S["mat-11-dortgen-hareket-kolay"] = (s) => {
  if (s.kurgu === 1) { const [A, B, C, D] = dk(s.a, s.b), P = yol([A, B, C], s.v * s.t); return yuv(alan(A, P, C, D)); }
  if (s.kurgu === 2) { const [, B, C] = dk(s.a, s.b), P = [s.a * s.t / s.T, s.b * s.t / s.T]; return yuv(alan(P, B, C)); }
  if (s.kurgu === 3) { const [A, B, C, D] = dk(s.a, s.h); return yuv(alan(A, yol([A, B], s.u * s.t), C, yol([C, D], s.w * s.t))); }
  if (s.kurgu === 4) { // deste ince şeritlere bölünür; her şerit kayar ama genişliği L kalır
    const N = 4000; let t = 0; for (let i = 0; i < N; i++) { const x = (s.d * (i + 0.5)) / N; t += ((x + s.L) - x) * (s.H / N); } return yuv(t, 4); }
  const [A, B, C, D] = dk(s.a, s.a); let kalan = s.v * s.t; while (kalan > 4 * s.a) kalan -= 4 * s.a; return yuv(alan(A, B, yol([A, B, C, D, A], kalan)));
};
S["mat-11-dortgen-hareket-orta"] = (s) => {
  if (s.kurgu === 1) { // hız ikiye bölmeyle: A→B p saniye, B→C q saniye ve en büyük APD alanı S
    const h = kok((v) => { const [A, B, C, D] = dk(v * s.p, v * s.q); return alan(A, yol([A, B, C, D], v * (s.p + s.q / 2)), D) - s.S; }, 1e-6, 1000); return yuv(h * s.p, 5); }
  if (s.kurgu === 2) { const [A, B, C, D] = dk(s.a, s.b); return yuv(kok((t) => { const P = yol([A, B], s.u * t), Q = yol([C, D], s.w * t); return alan(A, P, Q, D) / alan(P, B, C, Q) - s.m / s.n; }, 0, s.a / s.u), 5); }
  if (s.kurgu === 3) { const [A, B, , D] = dk(s.a, s.a); const x = kok((t) => alan(A, B, [s.a - t, t]) - s.S, 0, s.a); return yuv(uz([s.a - x, x], D) / Math.SQRT2, 5); }
  if (s.kurgu === 4) { const x = kok((t) => { const h = Math.sqrt(s.b * s.b - t * t), P = [[0, 0], [s.a, 0], [s.a + t, h], [t, h]], M = P.map((p, i) => [(p[0] + P[(i + 1) % 4][0]) / 2, (p[1] + P[(i + 1) % 4][1]) / 2]); return alan(...M) - s.K2; }, 0, s.b - 1e-9); return yuv(x, 5); }
  const H = s.h, A = [0, 0], B = [s.a, 0], C = [1 + s.c, H], D = [1, H]; return yuv(kok((t) => { const P = [s.v * t, 0]; return alan(A, P, C, D) - alan(P, B, C); }, 0, s.a / s.v), 5);
};
S["mat-11-dortgen-hareket-zor"] = (s) => {
  if (s.kurgu === 1) { const [A, B, C, D] = dk(s.a, s.a), T = s.a / Math.max(s.u, s.w), f = (t) => alan(D, yol([A, B], s.u * t), yol([B, C], s.w * t)); let lo = 0, hi = T; for (let i = 0; i < 200; i++) { const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3; if (f(m1) < f(m2)) hi = m2; else lo = m1; } return yuv(f(lo), 5); }
  if (s.kurgu === 2) { const L = s.s * s.z, c = s.s * s.c, h = s.s * s.h, x = Math.sqrt(L * L - h * h); return yuv(alan([0, 0], [c + x, 0], [c, h], [0, h]), 5); }
  if (s.kurgu === 3) { const yk = Math.sqrt(s.l * s.l - ((s.a - s.c) / 2) ** 2), e = (s.a - s.c) / 2, A = [0, 0], B = [s.a, 0], C = [e + s.c, yk], D = [e, yk]; const t = kok((t) => { const P = yol([A, B], s.p * t), Q = yol([C, D], s.w * t); return uz(P, B) - uz(Q, C); }, 0, s.c / s.w); return yuv(alan(yol([A, B], s.p * t), B, C, yol([C, D], s.w * t)), 5); }
  if (s.kurgu === 4) { const [A, B, C, D] = dk(s.a, s.b), tum = s.a * s.b; const t = kok((t) => { const P = yol([A, B], s.p * t), Q = yol([B, C, D], s.w * t); const sag = s.w * t <= s.b ? alan(P, B, Q) : alan(P, B, C, Q); return sag - tum / 2; }, 1e-9, Math.min(s.a / s.p, (s.a + s.b) / s.w)); return yuv(uz(yol([A, B], s.p * t), yol([B, C, D], s.w * t)), 5); }
  const d = Math.hypot(s.a, s.b), f = (x) => { const P = [s.a * x, s.b * x], E = [P[0], 0], F = [s.a, P[1]]; return alan(P, E, [s.a, 0], F) - s.S; }; const x1 = kok(f, 0, 0.5), x2 = kok(f, 0.5, 1); return yuv((x2 - x1) * d, 5);
};
S["yazili-mat-11-dortgen-hareket"] = { parts: {
  0: (s) => [
    () => { const [A, B, C, D] = dk(s.a, s.b); return yuv(alan(A, yol([B, C, D], s.v * s.t1), C)); },
    () => { const [A, B, C, D] = dk(s.a, s.a), y = s.v * s.t1; return yuv(alan(yol([A, B], y), yol([B, C], y), yol([C, D], y), yol([D, A], y))); },
    () => { const d = s.f0 + s.r * s.t1, P = [[-s.g / 2, 0], [0, -d / 2], [s.g / 2, 0], [0, d / 2]], M = P.map((p, i) => [(p[0] + P[(i + 1) % 4][0]) / 2, (p[1] + P[(i + 1) % 4][1]) / 2]); return yuv(alan(...M)); },
    () => yuv(alan([0, 0], [s.p * s.t1, 0], [s.w * s.t1, s.h], [0, s.h])),
    () => yuv(alan([0, 0], [s.v * s.t1, 0], [s.v * s.t1, s.h], [0, s.h])),
  ][s.kurgu - 1](),
  1: (s) => [
    () => { const [A, B, C, D] = dk(s.a, s.b); return yuv(alan(A, yol([B, C, D], s.v * s.t2), C)); },
    () => { let en = 1e18; for (let i = 0; i <= 2000; i++) { const x = (s.a * i) / 2000; en = Math.min(en, alan([x, 0], [s.a, x], [s.a - x, s.a], [0, s.a - x])); } return yuv(en, 4); },
    () => yuv(kok((t) => (s.f0 + s.r * t) / 2 - s.g / 2, 0, 1000), 5),
    () => yuv(kok((t) => alan([0, 0], [s.p * t, 0], [s.w * t, s.h], [0, s.h]) - alan([0, 0], [s.a, 0], [s.c, s.h], [0, s.h]) / 2, 0, 1000), 5),
    () => yuv(kok((t) => s.v * t - s.c, 0, 1000), 5),
  ][s.kurgu - 1](),
  2: (s) => [
    () => { const [A, B, C, D] = dk(s.a, s.b), f = (t) => alan(A, yol([B, C, D], s.v * t), C) - s.S, tc = s.b / s.v; return yuv(kok(f, tc, (s.a + s.b) / s.v) - kok(f, 0, tc), 5); },
    () => yuv(kok((t) => alan([s.v * t, 0], [s.a, s.v * t], [s.a - s.v * t, s.a], [0, s.a - s.v * t]) - (s.x * s.x + (s.a - s.x) ** 2), 0, s.a / (2 * s.v)), 5),
    () => { const d = kok((y) => alan([-s.g / 2, 0], [0, -y / 2], [s.g / 2, 0], [0, y / 2]) - s.S, 0, 1000), P = [[-s.g / 2, 0], [0, -d / 2], [s.g / 2, 0], [0, d / 2]], M = P.map((p, i) => [(p[0] + P[(i + 1) % 4][0]) / 2, (p[1] + P[(i + 1) % 4][1]) / 2]); return yuv(M.reduce((t, p, i) => t + uz(p, M[(i + 1) % 4]), 0), 4); },
    () => yuv(uz([s.p * s.t3, 0], [s.w * s.t3, s.h]), 5),
    () => { const x = s.c + s.d, k = [s.a, 0], C = [s.c, s.h], t = (x - s.a) / (C[0] - s.a), Y = [x, k[1] + t * (C[1] - k[1])]; return yuv(alan([x, 0], k, Y), 5); },
  ][s.kurgu - 1](),
} };
module.exports = S;
