// Matematik · questions/matematik-11-veri-kurgu.js için bağımsız çözümler: diyagramdaki veri yeniden kurulur, sorulan büyüklük sayma ve tarama ile bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const say = (l, k) => l.filter(k).length;
const top = (l) => l.reduce((a, b) => a + b, 0);
const egim = (p, q) => (q[1] - p[1]) / (q[0] - p[0]);
const DUS = [[3, 6], [2, 5], [2, 4, 7], [3, 5, 7], [4, 7], [2, 5, 7], [5, 7], [2, 4, 6], [3, 4, 7], [2, 8]];
const BANT = [[1, -4, 0, 1, -1, 4, 0, -1, 1, 0], [4, 0, -1, 1, -4, 0, 1, 4, -1, 0], [0, 1, -1, 4, 0, -4, 1, 0, -1, 4], [-1, 4, 1, -4, 0, 4, -1, 1, -4, 0], [0, -1, 4, 0, 1, -1, -4, 1, 0, -1], [1, 0, -4, -1, 4, 1, 0, -4, -1, 1], [-4, 1, 0, -1, 1, 4, -1, 4, 0, -4], [0, 4, -1, 1, -4, -1, 4, 0, 1, -1], [1, -1, 0, -4, 1, 0, 4, -1, 1, 0], [-1, 0, 4, 1, -4, 1, -1, 0, 4, 1]];
const XS = [4, 1, 6, 2, 5, 3], YS = [[4, 2, 5, 1, 6, 3], [3, 1, 6, 4, 5, 2], [4, 2, 6, 1, 5, 3], [5, 1, 4, 2, 6, 3], [2, 1, 6, 3, 4, 5], [4, 3, 5, 2, 6, 1], [6, 1, 5, 2, 4, 3], [5, 3, 6, 2, 4, 1]];
const KARIS = [[3, 6, 1, 4, 2, 5], [2, 4, 6, 1, 5, 3], [5, 1, 3, 6, 2, 4], [4, 2, 5, 3, 6, 1], [1, 5, 2, 6, 3, 4], [6, 3, 4, 1, 5, 2]];
const ORNEK = [[0.5, -0.3, 1, -0.6, 0.2, -0.45, 0.7], [-0.6, 0.4, -0.2, 0.55, -1, 0.3, -0.35], [0.3, -0.7, 0.45, -0.25, 0.6, -0.5, 1], [-1, 0.6, -0.4, 0.3, -0.55, 0.65, -0.2]];
const TERS = [[6, 1, 2, 4, 3, 5], [1, 3, 5, 4, 6, 2], [2, 4, 3, 5, 6, 1], [5, 1, 3, 2, 4, 6], [2, 6, 1, 3, 4, 5], [2, 3, 5, 4, 1, 6], [2, 3, 5, 6, 4, 1], [6, 1, 2, 5, 3, 4]];
const ISI = [[2, -1, 1, -2, 1, -1], [1, -3, 2, 1, -2, 1], [-2, 2, -1, 1, -1, 1], [3, -1, -2, 2, -3, 1], [-1, 2, -3, 1, 2, -1], [1, 1, -2, 3, -1, -2], [-3, 1, 2, -1, 3, -2], [2, -2, 3, -3, 1, -1]];
const FARK = [[3, 1, 2, 4, 0, 2], [4, 2, 3, 5, 1, 3], [1, 2, 0, 3, 1, -1], [5, 3, 4, 2, 6, 4], [2, 4, 3, 1, 5, 3], [6, 3, 5, 4, 2, 4]];
const SIKI = [[1, -1, 0, 1, -1, 0], [0, 1, -1, 0, 1, -1], [-1, 0, 1, -1, 0, 1], [1, 0, -1, -1, 0, 1]];
const GEVSEK = [[3, -2, -3, 2, 2, -2], [-2, 3, 2, -3, -2, 2], [2, 2, -4, 3, -1, -2], [-3, 1, 3, -2, 3, -2]];
S["mat-11-veri-kurgu-kolay"] = (s) => {
  if (s.kurgu === 1) { const l = [s.b + s.d]; for (let i = 1; i <= 8; i++) l.push(l[i - 1] + (DUS[s.p - 1].includes(i) ? -s.d : s.s)); return say(l.slice(1), (t, i) => t < l[i]); }
  if (s.kurgu === 2) return say([s.p, s.z, s.r, s.q, s.t], (x) => { let once = false, sonra = false; for (let v = s.a; v <= s.b; v++) { if (v <= x) once = true; if (v >= x) sonra = true; } return once && sonra; });
  if (s.kurgu === 3) return say(BANT[s.p - 1].map((e, i) => [i + 1, s.m * (i + 1) + s.n + e]), ([x, y]) => y > s.m * x + s.n + 2 || y < s.m * x + s.n - 2);
  if (s.kurgu === 4) { const sira = (l) => l.map((t) => 1 + say(l, (u) => u > t)); const a = sira(XS.map((r) => s.c + 7 * r)), b = sira(YS[s.p - 1].map((r) => s.d + 3 * r)); return say(a, (t, i) => t === b[i]); }
  { const g = [s.a, s.b, s.c, s.d, s.e].map((t, i) => [3 + 2 * i, 3 + 2 * i + Math.floor(t / 2), 3 + 2 * i + t]); let en = 0; g.forEach((l) => l.forEach((p) => l.forEach((q) => { en = Math.max(en, p - q); }))); return en; }
};
S["mat-11-veri-kurgu-orta"] = (s) => {
  if (s.kurgu === 1) { const S0 = 10 * s.s + s.a * s.j; let T = 20; while (10 * s.s + s.a * (T - 20) < S0) T++; return yuv(s.d + ((T - 20) / 5) * s.c, 4); }
  if (s.kurgu === 2) { let n = 0; for (let y = -50; y <= 90; y++) if (Math.abs(y - (s.m * s.p + s.n)) <= s.R + 1e-9) n++; return n; }
  if (s.kurgu === 3) { const d3 = s.c, d4 = s.c + s.g, D = [d3 - s.h - s.k, d3 - s.h, d3, d4, d4 + s.k, d4 + s.h + 1], N = KARIS[s.q - 1].map((r, i) => [i + 1, i + 1 + D[r - 1]]); let n = 0; for (let b = -60; b <= 60; b++) if (say(N, ([x, y]) => y > x + b) === 3 && say(N, ([x, y]) => y < x + b) === 3) n++; return n; }
  if (s.kurgu === 4) { const p = [s.x, s.m * s.x + s.n + s.e - s.e], q = [s.x + s.d, s.m * (s.x + s.d) + s.n - s.g + s.g], k = egim(p, q); return yuv(q[1] + k * s.k, 5); }
  { let n = 0; const alt = s.a, ust = s.a + s.t + 1; for (let p = alt - 3; p <= ust + 3; p++) for (let q = alt - 3; q <= ust + 3; q++) if (alt < p && p < q && q < ust) n++; return n; }
};
S["mat-11-veri-kurgu-zor"] = (s) => {
  if (s.kurgu === 1) { const l = TERS[s.p - 1].map((r) => s.b + s.s * r); const ters = (a) => say(a.flatMap((x, i) => a.slice(i + 1).map((y) => [x, y])), ([x, y]) => y < x); return Math.min(...l.map((_, k) => ters(l.filter((__, i) => i !== k)))); }
  if (s.kurgu === 2) { const A = [[28, s.Y + 2 * s.w], [30, s.Y], [32, s.Y - 2 * s.w]], B = A.map(([x, y]) => [x + s.D, y + s.m * s.D]), ort = (l) => [top(l.map((p) => p[0])) / 3, top(l.map((p) => p[1])) / 3]; return yuv(egim(ort(A), ort(B)) - egim(A[0], A[2]), 5); }
  if (s.kurgu === 3) { const Y = []; for (let i = 1; i <= 8; i++) Y.push(s.m * Math.min(i, s.k) + s.n); const k = egim([1, Y[0]], [2, Y[1]]); let t = Y[0]; for (let x = 1; x < s.p; x++) t += k; return yuv(t - Math.max(...Y), 5); }
  if (s.kurgu === 4) { const P = [0, 1, 2, 3, 4].map((i) => { const x = s.a + i * s.d; return i === s.j - 1 ? [2 * x + s.n, x] : [x, 2 * x + s.n]; }); return yuv(top(P.map(([x, y]) => (y === 2 * x + s.n ? x : y))) / 5, 5); }
  { const F = (c) => 1.8 * c + 32; return yuv(top(ISI[s.q - 1].map((e, i) => Math.abs(F(i + 1 + s.n + e) - F(i + 1 + s.n)))), 5); }
};
// açık uçlu: kurgu sırasıyla her maddenin çözümü
const boy = (s) => FARK[s.q - 1];
const ort = (s) => top(boy(s)) / 6;
S["yazili-mat-11-veri-kurgu"] = { parts: {
  0: (s) => yuv([
    () => { let y = s.n; for (let x = 0; x < s.p; x++) y++; return y; },
    () => { const L = [[s.a, s.h + s.e], [s.a + s.k, s.h], [3 * s.a + s.k, s.h + s.g + s.k], [3 * s.a + 2 * s.k, s.h + s.g + s.k - s.e - 3]].sort((p, q) => p[0] - q[0]); return L[3][1] - L[0][1]; },
    () => top(SIKI[s.q - 1].map((e) => Math.abs(e * s.c))),
    () => s.n + top(Array(s.x).fill(s.m)),
    () => top(boy(s)) / boy(s).length,
  ][s.kurgu - 1](), 4),
  1: (s) => yuv([
    () => (s.n + s.u) - (s.n - s.d),
    () => (s.h + s.g + s.k) - (s.h + s.g + s.k - s.e - 3),
    () => top(GEVSEK[s.r - 1].map((e) => Math.abs(e * s.c))),
    () => (s.n + top(Array(30).fill(s.m))) - s.h,
    () => s.r - ort(s),
  ][s.kurgu - 1](), 4),
  2: (s) => yuv([
    () => { let y = 200; while (y > s.q + s.n + s.u) y--; return y; },
    () => { const b = [s.h + s.g + s.k, s.h + s.g + s.k - s.e - 3], k = [s.h + s.e, s.h]; return top(b) / b.length - top(k) / k.length; },
    () => { const A = SIKI[s.q - 1], B = GEVSEK[s.r - 1], sec = top(A.map(Math.abs)) < top(B.map(Math.abs)) ? 0 : 1; return sec === 0 ? s.p + s.n : NaN; },
    () => { let x = 0; while (s.m * x + s.n < s.m * s.k + s.n) x++; return x; },
    () => Math.max(...boy(s).map((t) => Math.abs(ort(s) + s.w * (t - ort(s)) - ort(s)))),
  ][s.kurgu - 1](), 4),
} };
module.exports = S;
