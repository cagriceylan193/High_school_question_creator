// Matematik · questions/matematik-11-dortgen-olcek.js için bağımsız çözümler: gerçek ölçülerdeki köşeler koordinatla
// kurulup uzunluk ve alan ölçülür; ızgara kareleri tek tek sayılır; bilinmeyenler ikiye bölmeyle bulunur.
"use strict";
const S = {};
const E = 1e-9;
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const alan = (ps) => Math.abs(ps.reduce((t, [x, y], i) => t + x * ps[(i + 1) % ps.length][1] - ps[(i + 1) % ps.length][0] * y, 0)) / 2;
const cevre = (ps) => ps.reduce((t, p, i) => t + uz(p, ps[(i + 1) % ps.length]), 0);
const yuv = (x, k = 6) => Math.round(x * 10 ** k) / 10 ** k;
const carp = (ps, k) => ps.map(([x, y]) => [x * k, y * k]);
// yarım köşegenleri u, v olan eşkenar dörtgen
const rom = (u, v) => [[-u, 0], [0, -v], [u, 0], [0, v]];
const dik = (a, b) => [[0, 0], [a, 0], [a, b], [0, b]];
// artan f için f = 0 noktası
const kok = (f, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (f(m) > 0) b = m; else a = m; } return (a + b) / 2; };
// tabanları a, c; yan kenarı l olan ikizkenar yamuk: yükseklik ikiye bölmeyle bulunur
const ikizkenar = (a, c, l) => { const x = (a - c) / 2, h = kok((y) => uz([0, 0], [x, y]) - l, 0, l); return [[0, 0], [a, 0], [x + c, h], [x, h]]; };

S["mat-11-dortgen-olcek-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(cevre(carp(rom(s.u, s.w), s.n / 100)));
  if (s.kurgu === 2) { const K = carp(dik(s.a, s.b), s.p / 100); return yuv(uz(K[0], K[2])); }
  if (s.kurgu === 3) { const K = alan(carp(dik(s.a, s.b), s.f1)), L = alan(carp([[0, 0], [s.c, 0], [s.c + 1, s.d], [1, s.d]], s.f2)); return yuv(Math.abs(K - L)); }
  if (s.kurgu === 4) return yuv(uz([0, 0], [s.e, s.b]) - uz([0, 0], [s.a, s.b]));
  return yuv(alan(carp([[0, 0], [s.a, 0], [s.j + s.c, s.h], [s.j, s.h]], s.s)));
};
S["mat-11-dortgen-olcek-orta"] = (s) => {
  if (s.kurgu === 1) { // her |DC| adayı için |AB| = 2·m − |DC|, ikinci orta taban ölçülür
    for (let c = 1; c < 2 * s.m; c++) { const a = 2 * s.m - c; if (Math.abs((s.k * a + c) / 2 - s.M2) < E) return c; } return NaN; }
  if (s.kurgu === 2) { const oran = (x, y) => Math.max(x, y) / Math.min(x, y), t = new Set(); for (let b = 1; b <= 2000; b++) if (Math.abs(oran(s.k * s.e, b) - oran(s.e, s.g)) < E) t.add(b); return t.size === 2 ? [...t].reduce((x, y) => x + y) : NaN; }
  if (s.kurgu === 3) { const A = (ek) => alan([[0, 0], [s.p, -s.w / 2], [s.p + s.r + ek, 0], [s.p, s.w / 2]]); return yuv(kok((ek) => A(ek) - s.S, 0, 500), 5); }
  if (s.kurgu === 4) { // panel s × L/n, harita L × s; benzerlik ve panel alanı sağlanana dek kısa kenar aranır
    const s0 = kok((x) => { const L = (s.n * s.P) / x; return x / (L / s.n) - L / x; }, 1, 1000); return yuv((s.n * s.P) / s0, 5); }
  { const taban = [[0, 0], [10, 0], [8, 5], [2, 5]], ger = carp(taban, Math.sqrt(s.S / alan(taban)) * s.N1); return yuv(alan(carp(ger, 1 / s.n)), 5); }
};
S["mat-11-dortgen-olcek-zor"] = (s) => {
  if (s.kurgu === 1) { const p = ikizkenar(s.a, s.c, s.l); return yuv(alan(carp(p, s.R / uz(p[0], p[1]))), 3); }
  if (s.kurgu === 2) { let en = 0; for (let y = 5; y <= 1000; y += 5) if ((s.w * y) / 100 <= s.W + E && (s.h * y) / 100 <= s.H + E) en = y; return yuv(alan(carp(dik(s.w, s.h), en / 100))); }
  if (s.kurgu === 3) return yuv(cevre(rom(s.m * s.U, s.n * s.V)) - cevre(rom(s.U, s.V)));
  if (s.kurgu === 4) { const ic = (x, y) => Math.abs(x) / s.p + Math.abs(y) / s.q <= 1 + E; let n = 0;
    for (let i = -s.p; i < s.p; i++) for (let j = -s.q; j < s.q; j++) if (ic(i, j) && ic(i + 1, j) && ic(i, j + 1) && ic(i + 1, j + 1)) n++;
    return yuv((alan(rom(s.p, s.q)) - n) * s.s * s.s); }
  { const k = kok((t) => t * s.e + t * s.g - s.R, 0, 1000); return yuv(alan(rom((k * s.e) / 2, (k * s.g) / 2)), 4); }
};
S["yazili-mat-11-dortgen-olcek"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(uz([0, 0], [s.a * s.f0, 0]));
    if (s.kurgu === 2) return yuv(kok((w) => uz([0, 0], [w, (3 * w) / 4]) - 5 * s.k, 0, 1000), 5);
    if (s.kurgu === 3) return yuv(100 * Math.sqrt((s.b * s.h * s.f0 * s.f0) / alan([[0, 0], [s.b, 0], [s.b + 2, s.h], [2, s.h]])), 5);
    if (s.kurgu === 4) return yuv(uz([0, 0], [s.s, 0]) / 1);
    return yuv((s.a + s.b) / 2);
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(carp(ikizkenar(s.a, s.c, s.l), s.f0)[2][1], 5);
    if (s.kurgu === 2) { const w = kok((t) => uz([0, 0], [t, (3 * t) / 4]) - 5 * s.k, 0, 1000); return yuv((3 * w) / 4 - (9 * w) / 16, 5); }
    if (s.kurgu === 3) return yuv(2 * (s.b + s.e) * s.f0);
    if (s.kurgu === 4) return yuv(uz([0, 0], [s.u0 * s.s, 0]));
    return yuv(s.a + ((s.b - s.a) * 1) / 4);
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(cevre(carp(ikizkenar(s.a, s.c, s.l), s.f0)) * s.tl, 3);
    if (s.kurgu === 2) { const w = kok((t) => uz([0, 0], [t, (3 * t) / 4]) - 5 * s.m, 0, 1000); return yuv(alan(dik(w, (3 * w) / 4)), 3); }
    if (s.kurgu === 3) return yuv(alan(carp([[0, 0], [s.b, 0], [s.b + 2, s.h], [2, s.h]], 0.5)));
    if (s.kurgu === 4) return yuv((alan(carp([[0, 0], [s.u0, 0], [s.u0 + s.x, s.w0], [s.x, s.w0]], s.s)) / 10000) * s.gm, 2);
    let t = 0; for (let i = 0; i <= 4; i++) t += s.b - ((s.b - s.a) * i) / 4; return yuv(t);
  },
} };
module.exports = S;
