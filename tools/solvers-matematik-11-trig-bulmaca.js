// Matematik · questions/matematik-11-trig-bulmaca.js için bağımsız çözümler: açı birim çemberde 0,01° adımla aranır, değerler o açıdan hesaplanır.
"use strict";
const S = {};
const R = Math.PI / 180;
const sn = (x) => Math.sin(x * R), cs = (x) => Math.cos(x * R), tn = (x) => Math.tan(x * R);
const yuv = (x) => Math.round(x * 1e10) / 1e10;
// [a, b] aralığında g'yi sıfır yapan açı (ince tarama + ikiye bölme); kos ek koşul
const ara = (g, a = 0, b = 360, kos = () => true) => { const h = 0.01; let x0 = a + 1e-7, y0 = g(x0); for (let x = x0 + h; x < b; x += h) { const y = g(x); if (y0 * y <= 0 && Math.abs(y - y0) < 1) { let lo = x - h, hi = x; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (g(lo) * g(m) <= 0) hi = m; else lo = m; } if (kos(lo)) return lo; } x0 = x; y0 = y; } return NaN; };
const bolge = (j) => [90 * (j - 1), 90 * j];
const R7 = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];

S["mat-11-trig-bulmaca-kolay"] = (s) => {
  if (s.kurgu === 1) { const tanT = ((3 - 2 * s.j) * s.p) / s.q; const t = ara((x) => sn(x) - s.p / s.c, 0, 180, (x) => Math.abs(tn(x) - tanT) < 1e-6); return yuv(cs(t)); }
  if (s.kurgu === 2) return yuv(ara((x) => sn(x) ** 2 + sn(s.a) ** 2 - 1, 90.001, 180));
  if (s.kurgu === 3) { const T = [Math.sqrt(3) / 3, 1, Math.sqrt(3)][s.j - 1], sg = [[1, 1], [1, -1], [-1, -1], [-1, 1]][s.k - 1]; for (let x = 360 * s.n + 1; x < 360 * s.n + 360; x++) if (Math.abs(Math.abs(tn(x)) - T) < 1e-9 && Math.sign(sn(x)) === sg[0] && Math.sign(cs(x)) === sg[1]) return x; return NaN; }
  if (s.kurgu === 4) { for (let r = 0; r < 4; r++) { let [p, q, c] = R7[(s.s + r) % 7]; if (s.z) [p, q] = [q, p]; const yazilan = r === s.w - 1 ? (c - p) / c : q / c; if (Math.abs((p / c) ** 2 + yazilan ** 2 - 1) > 1e-9) return yuv(cs(ara((x) => sn(x) - p / c, 0, 90))); } return NaN; }
  const t = ara((x) => sn(180 + x) - (-s.S * s.p) / s.c, 0, 360, (x) => Math.abs(cs(360 - x) - (s.T * s.q) / s.c) < 1e-6); return yuv(tn(180 - t));
};
S["mat-11-trig-bulmaca-orta"] = (s) => {
  if (s.kurgu === 1) { const u = s.h + s.m, w = s.h - s.m; const a = (u - w) / (sn(30) - sn(210)), b = u - a * sn(30); return yuv(a * sn(270) + b); }
  if (s.kurgu === 2) { const x = ara((t) => sn(t) - s.p / s.c, 0, 90); const ct = (t) => 1 / tn(t); const sol = [cs(90 + x), sn(180 + x), sn(270 - x), cs(180 - x), tn(90 + x)], yazi = [-cs(x), sn(x), -sn(x), cs(x), -tn(x)], dogru = [-sn(x), -sn(x), -cs(x), -cs(x), -ct(x)]; const ogr = dogru.map((d, i) => (i === s.w - 1 ? yazi[i] : d)); const k = ogr.findIndex((d, i) => Math.abs(d - sol[i]) > 1e-6); return yuv(sol[k]); }
  if (s.kurgu === 3) { const [a, b] = bolge(s.j), D = (s.p * s.p - s.q * s.q) / (s.c * s.c); const t = ara((x) => sn(x) ** 2 - cs(x) ** 2 - D, a, b); return yuv(sn(t) - cs(t)); }
  if (s.kurgu === 4) { const [a, b] = bolge(s.j); const t = ara((x) => cs(90 + x) - (-s.S * s.p) / s.c, a, b); return yuv(tn(t)); }
  const al = ara((x) => cs(x) - s.q / s.c, 0, 90); const be = s.j === 1 ? 180 - al : 90 + al, ga = s.j === 1 ? 90 + be : 180 + be; return yuv(cs(360 - ga));
};
S["mat-11-trig-bulmaca-zor"] = (s) => {
  if (s.kurgu === 1) { const [a, b] = bolge(s.j), K = (2 * (s.c + s.q)) / s.c; const t = ara((x) => (cs(x) - 1) ** 2 + sn(x) ** 2 - K, a, b); return yuv(sn(t)); }
  if (s.kurgu === 2) { const t = ara((x) => cs(x) - s.q / s.c, 0, 90), u = s.b + s.k * s.p, w = s.b - s.k * s.p; const a = (u - w) / (sn(t) - sn(180 + t)), b = u - a * sn(t); return yuv(a * sn(270) + b); }
  if (s.kurgu === 3) { const T = (s.S * s.T * s.p) / s.q; const kos = [(x) => sn(x) + cs(x) > 0, (x) => sn(x) + cs(x) < 0, (x) => sn(x) - cs(x) > 0, (x) => sn(x) - cs(x) < 0][s.j - 1]; for (let n = 0; n < 2; n++) { const t = ara((x) => sn(x) - T * cs(x), 180 * n, 180 * n + 180); if (kos(t)) return yuv(s.j < 3 ? sn(t) - cs(t) : sn(t) + cs(t)); } return NaN; }
  if (s.kurgu === 4) { const A = s.m * s.c, B = s.n * s.c, Y = s.m * s.q - s.n * s.p, D = -s.m * s.q - s.n * s.p; const t = ara((x) => A * cs(180 - x) + B * sn(180 + x) - D, 0, 90, (x) => Math.abs(A * cs(x) + B * sn(180 + x) - Y) < 1e-5); return yuv(tn(t)); }
  const t = ara((x) => cs(x) - s.q / s.c, 0, 90), K = [sn(180 + t), cs(90 - t), cs(180 - t), sn(90 + t), tn((s.j === 1 ? 180 : 90) + t)]; return yuv(Math.max(...K) - Math.min(...K));
};
S["yazili-mat-11-trig-bulmaca"] = { parts: (() => {
  const t3 = (s) => ara((x) => cs(x) + s.q / s.c, 90, 180), t4 = (s) => ara((x) => sn(x) - (s.S * s.p) / s.c, ...bolge(s.j)), t5 = (s) => ara((x) => tn(x) - (s.S * s.T * s.p) / s.q, ...bolge(s.j));
  // grafik: c ve a, en büyük ve en küçük değerden
  const g = (s) => { const a = 2 * s.h, c = a + s.d, V = []; for (let x = 0; x <= 360; x++) V.push(c - a * sn(x)); return { f: (x) => c - a * sn(x), M: Math.max(...V), m: Math.min(...V) }; };
  const leke = (hedef, g2) => { for (let n = -100; n <= 100; n++) if (Math.abs(g2(n) - hedef) < 1e-9) return n; return NaN; };
  return {
    0: (s) => yuv([() => (g(s).M + g(s).m) / 2, () => leke(s.k, (n) => n * sn(150)), () => sn(t3(s)), () => cs(t4(s)), () => sn(t5(s))][s.kurgu - 1]()),
    1: (s) => yuv([() => (g(s).M - g(s).m) / 2, () => leke(s.m + s.n, (n) => n * tn(135) + s.m), () => cs(180 - t3(s)), () => tn(t4(s)), () => sn(t5(s)) * cs(t5(s))][s.kurgu - 1]()),
    2: (s) => yuv([() => { const y = s.j === 1 ? 3 * s.h + s.d : s.h + s.d; for (let x = 1; x < 360; x++) if (Math.abs(g(s).f(x) - y) < 1e-9) return x; return NaN; }, () => leke(1 - s.k - s.m, (n) => n * cs(240) + tn(225)), () => tn(s.j === 1 ? t3(s) : 180 - t3(s)), () => sn(270 - t4(s)) + cs(90 + t4(s)), () => cs(t5(s)) ** 2 - sn(t5(s)) ** 2][s.kurgu - 1]()),
  };
})() };
module.exports = S;
