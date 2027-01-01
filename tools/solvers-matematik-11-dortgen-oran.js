// Matematik · questions/matematik-11-dortgen-oran.js için bağımsız çözümler: şekil koordinatla kurulur, doğrular
// kesiştirilir, uzunluk ve alanlar ölçülür (benzerlik oranı kullanılmaz); bilinmeyenler ikiye bölmeyle aranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, lo, hi) => { let a = lo, b = hi; const s = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === s) a = m; else b = m; } return (a + b) / 2; };
const ara = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const art = (p, v) => [p[0] + v[0], p[1] + v[1]];
const kes = (a, b, c, d) => { const x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = d[0] - c[0], y2 = d[1] - c[1], t = ((c[0] - a[0]) * y2 - (c[1] - a[1]) * x2) / (x1 * y2 - y1 * x2); return [a[0] + t * x1, a[1] + t * y1]; };
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// kenarları a, b olan ve B-D uzaklığı d olan paralelkenarın köşeleri
const pk = (a, b, d) => { const x = (a * a + b * b - d * d) / (2 * a), D = [x, Math.sqrt(b * b - x * x)]; return { A: [0, 0], B: [a, 0], D, C: [a + x, D[1]] }; };

S["mat-11-dortgen-oran-kolay"] = (s) => {
  if (s.kurgu === 1) { const A = [0, 0], B = [s.a, 0], D = [3, s.e + s.d], C = art(D, B), E = ara(A, D, s.e / (s.e + s.d)), F = art(E, B); return yuv(uz(kes(A, C, E, F), F)); }
  if (s.kurgu === 2) { const u = [1, 0], v = [Math.cos(1.1), Math.sin(1.1)], B = [s.c * u[0], 0], C = [s.b * v[0], s.b * v[1]]; return yuv(kok((t) => alan(B, C, [t * (u[0] + v[0]), t * (u[1] + v[1])]) * Math.sign((C[0] - B[0]) * (t * v[1]) - (C[1] - B[1]) * (t * (1 + v[0]) - B[0])), 0, Math.min(s.b, s.c))); }
  if (s.kurgu === 3) return yuv(kes([0, 0], [s.a + s.b, s.b], [s.a, 0], [s.a, s.a])[1]);
  if (s.kurgu === 4) return yuv(kok((x) => Math.atan2(x, s.b) - Math.atan2(s.b, s.a), 0, s.a));
  { const B = [-s.w / 2, s.r], D = [s.w / 2, s.r], C = [0, 0], y = [-1000, s.x], z = [1000, s.x]; return yuv(uz(kes(C, B, y, z), kes(C, D, y, z))); }
};
S["mat-11-dortgen-oran-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((W) => { const A = [0, 0], D = [2, 5], C = art(D, [s.c, 0]), B = [W, 0], E = art(D, [B[0] - C[0], B[1] - C[1]]), F = kes(A, C, D, E); return uz(A, F) / uz(F, C) - s.p / s.q; }, s.c + 0.001, s.c * 20));
  if (s.kurgu === 2) { const { A, B, C, D } = pk(s.a, s.a, s.p + s.q); const t = kok((u) => uz(B, kes(A, ara(B, C, u), B, D)) - s.p, 0, 1); return yuv((1 - t) * s.a); }
  if (s.kurgu === 3) { const d = (s.a + s.x) * s.t, m = (s.a - s.x) * s.t, h = Math.sqrt(d * d - s.a * s.a), A = [0, 0], B = [s.a, 0], C = [s.a, h], D = [0, h]; return yuv(kok((x) => { const P = kes(D, [x, 0], A, C), Q = kes(B, [s.a - x, h], A, C); return (Q[0] - P[0]) * d / s.a - m; }, 0.0001, s.a - 0.0001), 5); }
  if (s.kurgu === 4) { const g = 0.3 * s.e, A = [0, s.e], C = [0, 0], B = [-s.f / 2, s.e - g], D = [s.f / 2, s.e - g], P = s.f * s.t * 2 + s.e * (1 - s.t) * 2; const olc = (t) => { const K = ara(A, B, t), N = ara(A, D, t), L = kes(C, B, K, [K[0], -1]); return [uz(K, N), 2 * (uz(K, N) + uz(K, L))]; }; return yuv(olc(kok((t) => olc(t)[1] - P, 0.0001, 0.9999))[0], 5); }
  { const x = kok((v) => (s.w + 2 * s.m) / (s.h + 2 * v) - s.w / s.h, 0, 999), P = [[0, 0], [s.w + 2 * s.m, 0], [s.w + 2 * s.m, s.h + 2 * x], [0, s.h + 2 * x]]; return yuv(P.reduce((t, p, i) => t + uz(p, P[(i + 1) % 4]), 0), 5); }
};
S["mat-11-dortgen-oran-zor"] = (s) => {
  if (s.kurgu === 1) { const A = [0, 0], B = [s.a, 0], D = [1.7, 6], C = [1.7 + s.c, 6], M = ara(D, C, 0.5); return yuv(uz(kes(A, M, B, D), kes(B, M, A, C))); }
  if (s.kurgu === 2) { const A = [0, 0], B = [10, 0], D = [3, 7], C = [13, 7]; const o = (u) => { const E = ara(B, C, u), K = kes(A, E, B, D); return uz(A, K) / uz(K, E); }; const E = ara(B, C, kok((u) => o(u) - s.p / s.q, 0.001, 1)), K = kes(A, E, B, D), F = kes(A, E, D, C); return yuv((uz(E, F) / uz(K, E)) * s.q, 5); }
  if (s.kurgu === 3) { const S1 = s.m * s.m * s.t, S2 = s.n * s.n * s.t, B = [0, 0], C = [10, 0], A = [3, 7]; const par = (u) => { const D = ara(B, C, u), E = kes(A, B, D, art(D, [C[0] - A[0], C[1] - A[1]])), F = kes(A, C, D, art(D, [B[0] - A[0], B[1] - A[1]])); return [alan(E, B, D), alan(F, D, C), alan(A, E, D, F)]; }; const p = par(kok((u) => { const [x, y] = par(u); return x / y - S1 / S2; }, 0.001, 0.999)); return yuv((p[2] * S1) / p[0], 5); }
  if (s.kurgu === 4) { const { A, B, C, D } = pk(s.a, s.b, s.d); const acio = (K, L, M) => { const u = [(L[0] - K[0]) / uz(K, L), (L[1] - K[1]) / uz(K, L)], v = [(M[0] - K[0]) / uz(K, M), (M[1] - K[1]) / uz(K, M)]; return art(K, art(u, v)); }; return yuv(uz(kes(A, acio(A, B, D), B, D), kes(C, acio(C, B, D), B, D)), 5); }
  { const c = s.m * s.m * s.t, a = s.n * s.n * s.t, L = s.k * (s.m + s.n), A = [0, 0], B = [a, 0], D = [0, L], C = [c, L]; const oran = (u) => { const E = ara(D, A, u), F = ara(C, B, u); return c / uz(E, F) - uz(E, F) / a; }; return yuv(kok(oran, 0.0001, 0.9999) * L, 5); }
};
S["yazili-mat-11-dortgen-oran"] = { parts: (() => {
  const panto = (s) => { const O = [0, 0], A = [0.6 * s.p * s.k, 0.8 * s.p * s.k], B = ara(O, A, 1 / s.k), AP = s.r * s.k, P = art(A, [0.96 * AP, -0.28 * AP]), T = kes(O, P, B, art(B, [0.96, -0.28])), C = art(A, [T[0] - B[0], T[1] - B[1]]); return { O, A, B, C, T, P }; };
  const golge = (s) => { const L = [0, 0], duvar = [[s.d * s.k, -999], [s.d * s.k, 999]]; const boy = (x) => uz(kes(L, [x, s.a / 2], ...duvar), kes(L, [x, -s.a / 2], ...duvar)); return boy; };
  const delt = (s) => { const A = [0, s.e], C = [0, 0], B = [-s.f / 2, 0.6 * s.e], D = [s.f / 2, 0.6 * s.e], L = [0, s.e - s.g], K = kes(A, B, L, art(L, [B[0] - C[0], B[1] - C[1]])), M = kes(A, D, L, art(L, [D[0] - C[0], D[1] - C[1]])); return { A, B, C, D, K, L, M }; };
  const cit = (s) => { const A = [0, 0], B = [s.w, 0], C = [s.w, s.h], D = [0, s.h], E = [s.m, 0], F = kes(B, C, E, art(E, [s.w, s.h])); return { A, B, C, D, E, F }; };
  const utu = (s) => { const A = [0, 0], B = [s.a, 0], x = (s.c - s.a) / 2, C = [s.a + x, s.H], D = [-x, s.H]; return { A, B, C, D, O: kes(A, C, B, D) }; };
  return {
    0: (s) => yuv([() => { const p = panto(s); return uz(p.C, p.P); }, () => golge(s)(s.d), () => { const p = delt(s); return uz(p.K, p.M); }, () => { const p = cit(s); return uz(p.B, p.F); }, () => utu(s).O[1]][s.kurgu - 1](), 6),
    1: (s) => yuv([() => { const p = panto(s), T2 = art(p.T, [s.u, 0]); return uz(p.P, [T2[0] * s.k, T2[1] * s.k]) * 1; }, () => golge(s)(s.d) * golge({ ...s, a: s.b })(s.d), () => { const p = delt(s); return alan(p.A, p.K, p.L, p.M); }, () => { const p = cit(s); return alan(p.E, p.B, p.F); }, () => { const p = utu(s); return alan(p.A, p.O, p.B); }][s.kurgu - 1](), 6),
    2: (s) => yuv([() => { const p = panto(s), k = uz(p.O, p.P) / uz(p.O, p.T), n = Math.sqrt(s.S); return alan([0, 0], [n * k, 0], [n * k, n * k], [0, n * k]); }, () => kok((x) => golge(s)(x) - s.a * s.j, 0.5, s.d * s.k), () => { const p = delt(s); return alan(p.A, p.B, p.C, p.D) - alan(p.A, p.K, p.L, p.M); }, () => { const p = cit(s); return alan(p.A, p.E, p.F, p.C, p.D); }, () => { const p = utu(s); return alan(p.A, p.O, p.D); }][s.kurgu - 1](), 6),
  };
})() };
module.exports = S;
