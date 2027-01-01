// Matematik · questions/matematik-11-veri-proje.js için bağımsız çözümler: sayma, tarama ve adım adım benzetme.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ara = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const top = (l) => l.reduce((t, x) => t + x, 0);
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return yuv((a + b) / 2, 5); };
const OR = [[1, -3, 4, -1, 1, -2], [-2, 5, -1, -3, 2, -1], [2, -4, 3, -2, 2, -1], [-1, 3, -5, 2, -1, 2], [4, -2, -1, 3, -2, -2], [-3, 1, 5, -2, 1, -2], [2, -2, -4, 5, -2, 1]];
const SB = [[3, -1, 0, -3, 1], [-4, 2, 1, 0, 1], [2, -3, 3, -1, -1], [0, 4, -2, -3, 1], [1, -1, -4, 4, 0], [-2, -2, 3, -1, 2]];
const SA = [[1, -2, 3, 0, -2], [-1, 3, -3, 2, -1], [4, -1, -1, -2, 0], [-2, 0, 2, -3, 3], [3, -4, 1, 0, 0], [0, 1, -1, 4, -4]];
const DG = [[2, -1, -4, 1, 3, -1], [-2, 3, 1, -5, 2, 1], [1, -3, 5, -1, -2, 0], [3, 1, -2, -1, -6, 5], [-1, -2, 2, 6, -3, -2], [4, -1, 1, -2, -5, 3]];
S["mat-11-veri-proje-kolay"] = (s) => {
  if (s.kurgu === 1) { let n = 0; for (let T = s.a; T <= s.a + s.k * s.d; T += s.d) for (let i = 0; i < s.r; i++) n++; return n; }
  if (s.kurgu === 2) { const y = 20 * s.p + ((10 + 5 * s.j - 10) / 5) * 20 * s.q; let koli = 0; while (koli * s.k < y) koli++; return koli; }
  if (s.kurgu === 3) { const bosX = ara(1, s.a), bosY = ara(s.a - s.c + 1, s.a - s.c + s.b); return ara(1, s.N).filter((i) => !bosX.includes(i) && !bosY.includes(i)).length; }
  if (s.kurgu === 4) { const c = (s.n + s.e) * s.d - s.g; let son = s.n * s.d, k = 0; while (son < c) { son += s.d; k++; } return k; }
  { let n = 0; for (const c of [s.c1, s.c2, s.c3, s.c4, s.c5]) { let m = c; while (m < s.r) { m++; n++; } } return n; }
};
S["mat-11-veri-proje-orta"] = (s) => {
  if (s.kurgu === 1) { const T = s.P + s.t * s.N + s.g, y1 = s.P + s.t * s.p, y2 = s.P + s.t * (s.p + s.h), m = (y2 - y1) / s.h, b = y1 - m * s.p; let n = 0; while (b + m * (n + 1) <= T) n++; return n; }
  if (s.kurgu === 2) { let en = null; for (let y = 0; y <= 500; y++) { const r = [s.r1, -s.r2, s.r3, y - (s.m * s.x + s.n)]; if (top(r.map(Math.abs)) / 4 <= s.E) en = y; } return en; }
  if (s.kurgu === 3) { const ilk = (m, n) => { let x = 0; while (m * x + n < 10 * s.H) x++; return x; }; return ilk(s.b, 10 * s.H - s.b * (s.s + s.g)) - ilk(s.a, 10 * s.H - s.a * s.s); }
  if (s.kurgu === 4) { const x0 = kok((x) => s.m * (5 * s.d + s.e) - s.m * x, 0, 999); return yuv(x0 - Math.max(...ara(1, 5).map((i) => i * s.d)), 5); }
  { const D = (s.q * (s.q - 1)) / 2; let q = 2; while ((q * (q - 1)) / 2 < D) q++; let dk = 0; for (let i = 0; i < s.n; i++) for (let j = 0; j < q; j++) dk += s.t; return dk; }
};
S["mat-11-veri-proje-zor"] = (s) => {
  if (s.kurgu === 1) return ara(1, s.c + s.h).filter((x) => Math.abs((s.m + s.dm) * x + s.nb - s.dm * s.c - (s.m * x + s.nb)) <= s.dm * s.w + s.s).length;
  if (s.kurgu === 2) { const r = OR[s.i - 1], t = s.m * s.p + s.n, haz = t + Math.max(...r), sat = t + Math.min(...r); let kar = 0; for (let i = 0; i < haz; i++) kar += (i < sat ? s.c + s.k : 0) - s.c; return kar; }
  if (s.kurgu === 3) return ara(1, 200).filter((d) => { const l = []; for (let x = s.a; x <= s.a + s.L; x += d) l.push(x); return l[l.length - 1] === s.a + s.L && l.length >= 4 && l.length * s.r <= s.B; }).length;
  if (s.kurgu === 4) return ara(s.p, s.p + s.W).filter((x) => s.a * x + s.b >= s.b + s.a * (s.p + s.u) - s.g && s.z + s.d * (s.p + s.W - s.v) + s.g - s.d * x >= s.z).length;
  { const B = SB[s.i - 1].map((e) => e + s.k), ort = top(B) / B.length; return [...B.map((r) => r - ort), ...SA[s.j - 1]].filter((r) => Math.abs(r) > s.t + 1e-9).length; }
};
S["yazili-mat-11-veri-proje"] = { parts: (() => {
  const ortanca = (l) => [...l].sort((a, b) => a - b)[1];
  const yay = (s) => { const y2 = ortanca([s.u + 2, s.u - 1, s.u]), y6 = ortanca([s.u + 4 * s.s, s.u + 4 * s.s + 1, s.u + 4 * s.s - 2]); return { y2, m: (y6 - y2) / 4 }; };
  const fide = (s) => [[1, s.u], [2, s.u + s.g + s.j2], [3, s.u + 2 * s.g + s.j3], [5, s.u + 4 * s.g + s.j5], [6, s.u + 5 * s.g]];
  const art = (s) => DG[s.i - 1], olc = (s) => art(s).map((r, i) => s.m * (i + 1) + s.n + r);
  return {
    0: (s) => yuv([() => yay(s).y2, () => (s.m + s.d) * s.p + s.n - (s.m * s.p + s.n + s.d * (s.q + s.g)), () => olc(s)[s.k - 1], () => (s.a * s.x1) / s.a, () => { const P = fide(s); return (P[4][1] - P[0][1]) / (P[4][0] - P[0][0]); }][s.kurgu - 1](), 5) * (s.kurgu === 2 ? -1 : 1),
    1: (s) => yuv([() => yay(s).m, () => kok((x) => (s.m + s.d) * x + s.n - (s.m * x + s.n + s.d * (s.q + s.g)), 0, 99), () => olc(s).filter((y, i) => y > s.m * (i + 1) + s.n).length, () => (s.b * s.x2 * s.y2) / 10 / (s.b * s.x2), () => { const P = fide(s); return P[2][1] + (P[3][1] - P[2][1]) * ((4 - 3) / (5 - 3)); }][s.kurgu - 1](), 5),
    2: (s) => yuv([() => { const { y2, m } = yay(s); return s.u + (s.c - 2) * s.s + s.e - (y2 + m * (s.c - 2)); }, () => kok((x) => (s.m + s.d) * x + s.n - (s.m * x + s.n + s.d * (s.q + s.g)), 0, 99) - s.q, () => { const r = olc(s).map((y, i) => y - (s.m * (i + 1) + s.n)); let k = 0; r.forEach((e, i) => { if (Math.abs(e) > Math.abs(r[k])) k = i; }); return top(r.filter((_, i) => i !== k)); }, () => (s.c * s.x3 * (s.n - s.m * s.x3 + s.r)) / 10 / (s.c * s.x3) - (s.n - s.m * s.x3) / 10, () => { const P = fide(s), m = (P[4][1] - P[0][1]) / 5; return P[0][1] + m * 9 - (s.u + 9 * s.g - s.h); }][s.kurgu - 1](), 5),
  };
})() };
module.exports = S;
