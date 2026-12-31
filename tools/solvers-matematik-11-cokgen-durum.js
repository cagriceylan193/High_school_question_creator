// Matematik · questions/matematik-11-cokgen-durum.js için bağımsız çözümler: koordinat kurma, adım adım benzetme, deneme.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const rad = (a) => (a * Math.PI) / 180;
// ayakbağı formülüyle alan ve çevre
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const cevre = (P) => P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + Math.hypot(q[0] - p[0], q[1] - p[1]); }, 0);
const kosegen = (n) => { let s = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (j - i !== 1 && !(i === 0 && j === n - 1)) s++; return s; };
const T3 = [3, 6, 5, 9, 8, 12], T4 = [4, 8, 12, 12, 15, 16];

S["mat-11-cokgen-durum-kolay"] = (s) => {
  if (s.kurgu === 1) { let yon = 0; for (let i = 0; i < s.k; i++) { yon += 360 / s.n; if (yon >= 360 - 1e-9) yon -= 360; } return yuv(yon); }
  if (s.kurgu === 2) { const p = T3[s.t - 1], q = T4[s.t - 1]; return yuv(cevre([[0, 0], [s.a, 0], [s.a, s.b - q], [s.a - p, s.b], [0, s.b]]), 4); }
  if (s.kurgu === 3) { let top = 0; for (const [n, ad] of [[s.p, s.m], [s.q, s.r]]) for (let c = 0; c < ad; c++) { let k = n; while (k > 3) { k--; top++; } } return top; }
  if (s.kurgu === 4) { const olcum = (s.n - 2) * 180 + (s.s * s.n * s.d) / 10; let h = 0; while (Math.abs(olcum - s.n * h - (s.n - 2) * 180) > 1e-6) h += s.s * 0.1; return yuv(s.a - h, 4); }
  { let aci = 0, yol = 0; while (aci < (s.k * 360) / s.n - 1e-6) { aci += 360 / s.n; yol += s.a; } return yol; }
};
S["mat-11-cokgen-durum-orta"] = (s) => {
  if (s.kurgu === 1) { for (let x = 1; x < 180; x++) { const yon = s.a + s.b + s.c + s.d + s.e - x; if (yon === 360) return x; } }
  if (s.kurgu === 2) { let en = 0; for (let k = 1; k * (360 / s.n) <= s.S + 1e-9; k++) en = k * (360 / s.n); let d = 0, h = 0; while (d < s.T - 1e-9) { d += en; h++; } return h; }
  if (s.kurgu === 3) { for (let E = 1; E < 180; E += 0.5) { const F = E - s.g; if (Math.abs(s.a + s.b + s.c + s.d + E + F - 720) < 1e-9) return E; } }
  if (s.kurgu === 4) { const p = s.r ? T4[s.t - 1] : T3[s.t - 1], kalan = s.a * s.b - [6, 24, 30, 54, 60, 96][s.t - 1]; for (let q = 1; q < 100; q++) if (Math.abs(alan([[0, 0], [s.a, 0], [s.a, s.b], [p, s.b], [0, s.b - q]]) - kalan) < 1e-9) return yuv(Math.hypot(p, q), 4); }
  { const P = [0, 1, 2, 3, 4, 5].map((i) => [Math.cos(rad(60 * i)), Math.sin(rad(60 * i))]); const d = [2, 3, 4].map((i) => Math.hypot(P[i][0] - P[0][0], P[i][1] - P[0][1])); const boy = d.reduce((t, x) => t + (Math.abs(x - Math.sqrt(3)) < 1e-9 ? 1.7 : x), 0); return yuv((27 * s.k) / boy, 4); }
};
S["mat-11-cokgen-durum-zor"] = (s) => {
  if (s.kurgu === 1) { const n = [6, 6, 8, 9, 12, 12, 6, 15, 18, 5, 10, 20, 24, 5][s.t - 1], N2 = [8, 9, 10, 12, 15, 18, 12, 18, 24, 6, 15, 24, 30, 8][s.t - 1], d = 360 / n - 360 / N2; let N = n + 1; while (Math.abs(360 / n - 360 / N - d) > 1e-9) N++; return s.c * kosegen(N); }
  if (s.kurgu === 2) { const L = [3, 6, 5, 8, 9, 12, 7, 20], M2 = [4, 8, 12, 15, 12, 16, 24, 21], p = s.r ? M2[s.t - 1] : L[s.t - 1], d = [2, 4, 4, 6, 6, 8, 6, 12][s.t - 1]; for (let q = 1; q < 100; q++) if (Math.abs(p + q - Math.hypot(p, q) - d) < 1e-9) return yuv(alan([[0, 0], [s.a - p, 0], [s.a, q], [s.a, s.b], [0, s.b]]) , 4); }
  if (s.kurgu === 3) { const a = 10 * s.a, t = 10 * s.t, V = [0, 1, 2, 3, 4, 5].map((i) => [a * Math.cos(rad(60 * i)), a * Math.sin(rad(60 * i))]), P = []; V.forEach((p, i) => { [V[(i + 5) % 6], V[(i + 1) % 6]].forEach((o) => P.push([p[0] + ((o[0] - p[0]) * t) / a, p[1] + ((o[1] - p[1]) * t) / a])); }); let top = 0; P.forEach((p, i) => { const q = P[(i + 1) % 12], l = Math.hypot(q[0] - p[0], q[1] - p[1]); top += Math.abs(l - t * Math.sqrt(3)) < 1e-6 ? t * 1.7 : l; }); return yuv(top, 4); }
  if (s.kurgu === 4) { let x = 0, y = 0, yon = 0, yol = 0; for (let i = 0; i < 6 * s.j + s.r; i++) { x += s.s * Math.cos(rad(yon)); y += s.s * Math.sin(rad(yon)); yon += 60; yol += s.s; } let d = Math.hypot(x, y) / s.s; if (Math.abs(d - Math.sqrt(3)) < 1e-6) d = 1.7; return yuv(yol + d * s.s, 4); }
  { const b = s.a + s.z * s.j + s.g, c = s.a + 10 * s.z, h = (s.H * s.j) / 10, hedef = alan([[0, 0], [s.a, 0], [b, h], [c, s.H], [0, s.H]]); let lo = -500, hi = 500; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; const A = ((s.a + m) * s.H) / 2; if (A < hedef) lo = m; else hi = m; } return yuv(lo, 4); }
};
S["yazili-mat-11-cokgen-durum"] = { parts: (() => {
  const i = (x) => (x === 12 ? 0 : x === 16 ? 1 : 2);
  const kos = (s) => ({ H: s.o * s.h, h2: s.o * s.h - [9, 12, 10][i(s.m)], h1: s.o * s.h - [9, 12, 10][i(s.n)] });
  const P5 = (s) => { const { H, h1, h2 } = kos(s); return [[0, 0], [s.m + s.n, 0], [s.m + s.n, h1], [s.m, H], [0, h2]]; };
  const levha = (s) => { const p = 4 * s.t, q = 3 * s.t, r = 12 * s.m, k = 5 * s.m; return [[r, 0], [s.a, 0], [s.a, s.b - q], [s.a - p, s.b], [0, s.b], [0, k]]; };
  const L6 = (s) => { const k = s.k; return [[0, 0], [(s.c + 8) * k, 0], [(s.c + 8) * k, s.d * k], [8 * k, s.d * k], [8 * k, 15 * k], [0, 15 * k]]; };
  const ac = (s) => [30, 45, 60][s.t - 1];
  const boru = (s) => { const a = ac(s), l = 10 * s.L, B = [l * Math.cos(rad(a)), l * Math.sin(rad(a))], C = [B[0] + l * Math.cos(rad(a - 2 * a)), B[1] + l * Math.sin(rad(-a))]; return { l, B, C }; };
  return {
    0: (s) => yuv([() => { let d = 0; while (s.b + d < 180) d++; return d; }, () => { const p = levha(s); return Math.hypot(p[3][0] - p[2][0], p[3][1] - p[2][1]) + Math.hypot(p[5][0] - p[0][0], p[5][1] - p[0][1]); }, () => alan(L6(s)), () => { const { B, C } = boru(s); const giris = Math.atan2(B[1], B[0]), cikis = Math.atan2(C[1] - B[1], C[0] - B[0]); return ((0 - cikis) * 180) / Math.PI + 0 * giris; }, () => alan(P5(s))][s.kurgu - 1](), 4),
    1: (s) => yuv([() => { for (let D = 180; D < 360; D++) if (s.a + s.b + s.c + D + s.e + s.g === 720) return D; }, () => alan(levha(s)), () => cevre(L6(s)), () => { const { B, C } = boru(s), u = [-B[0], -B[1]], w = [C[0] - B[0], C[1] - B[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) * 180) / Math.PI; }, () => { const P = P5(s); return Math.hypot(P[3][0] - P[4][0], P[3][1] - P[4][1]) + Math.hypot(P[2][0] - P[3][0], P[2][1] - P[3][1]); }][s.kurgu - 1](), 4),
    2: (s) => yuv([() => { for (let D = 180; D < 360; D++) if (s.a + s.b + s.c + D + s.e + s.g === 720) return D - 180; }, () => s.c * cevre(levha(s)), () => { const k = s.k; return 15 * k + 8 * k - Math.hypot(8 * k, 15 * k); }, () => { const { l, C } = boru(s); const d = Math.hypot(C[0], C[1]) / l, y = Math.abs(d - Math.sqrt(3)) < 1e-6 ? 1.7 : Math.abs(d - Math.SQRT2) < 1e-6 ? 1.4 : d; return 2 * l - y * l; }, () => { const P = P5(s); return s.p * (Math.hypot(P[3][0] - P[4][0], P[3][1] - P[4][1]) + Math.hypot(P[2][0] - P[3][0], P[2][1] - P[3][1])); }][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
