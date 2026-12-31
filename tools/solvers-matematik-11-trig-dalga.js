// Matematik · questions/matematik-11-trig-dalga.js için bağımsız çözümler: sinyaller zaman içinde adım adım taranır,
// sıfır geçişleri ve tepe noktaları sayılır, denklemler ikiye bölmeyle çözülür.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const sn = Math.sin, TAU = 2 * Math.PI;
const kok = (g, lo, hi) => { let a = lo, b = hi; const s = Math.sign(g(a)) || 1; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === s) a = m; else b = m; } return (a + b) / 2; };
// t > 0 için g'nin ilk işaret değiştirdiği an
const ilkSifir = (g, adim) => { let t = adim / 2; const s = Math.sign(g(t)); while (Math.sign(g(t + adim)) === s) t += adim; return kok(g, t, t + adim); };
const tepeAni = (g, P) => { let en = 0; for (let i = 0; i < 36000; i++) { const t = (i * P) / 36000; if (g(t) > g(en)) en = t; } return en; };

S["mat-11-trig-dalga-kolay"] = (s) => {
  if (s.kurgu === 1) { const T = ilkSifir((t) => sn((TAU * t) / (s.P * s.s)), s.s / 7) * 2; return yuv(1000 / T, 4); }
  if (s.kurgu === 2) { const tepe = Array.from({ length: s.n + 1 }, (_, i) => (i * s.n * s.d * s.h) / s.n / (25 * s.h)); return yuv(60 / ((tepe[s.n] - tepe[0]) / s.n), 4); }
  if (s.kurgu === 3) { const A = (x) => s.a * sn((TAU * x) / s.P), B = (x) => s.b * sn((TAU * (x - s.k)) / s.P); return yuv(((tepeAni(B, s.P) - tepeAni(A, s.P)) / s.P) * 360, 1); }
  if (s.kurgu === 4) { const uzunluk = (s.n * s.lam) / 10, sure = uzunluk / s.V; return yuv(s.n / sure, 4); }
  { const v = (t) => s.c + s.a * sn((TAU * t) / s.T), t1 = kok((t) => v(t) - (s.c + s.d), -s.T / 4, s.T / 4); return yuv(v(t1 + (s.T * (2 * s.m + 1)) / 2), 4); }
};
S["mat-11-trig-dalga-orta"] = (s) => {
  if (s.kurgu === 1) {
    const kalan = (d) => { let en = 0; for (let i = 0; i < 90; i++) { const t = i / (90 * s.fr); en = Math.max(en, Math.abs(sn(TAU * s.fr * t) + sn(TAU * s.fr * (t - d / 340)))); } return en; };
    let say = 0, d = 0.005; while (say < s.m) { d += 0.005; if (kalan(d) < 0.2 && kalan(d) < kalan(d - 0.005) && kalan(d) <= kalan(d + 0.005)) say++; }
    return yuv(d, 2);
  }
  if (s.kurgu === 2) { const tepe = (s.n * 500) / s.fr / s.n / 1000, f = kok((x) => ilkSifir((t) => sn(TAU * x * t), 1 / (37 * x)) - tepe, 1, 2000); return yuv(f, 4); }
  if (s.kurgu === 3) { const tepe = (g) => { let en = 0; for (let i = 0; i <= 3600; i++) en = Math.max(en, g(i / 360)); return en; }; const t1 = tepe((x) => ((s.A * s.w) / 2) * sn(TAU * x / 5) + ((s.B * s.w) / 2) * sn(TAU * x / 5)), t2 = tepe((x) => ((s.A * s.w) / 2) * sn(TAU * x / 5) + ((s.B * s.w) / 2) * sn(TAU * x / 5 + Math.PI)); return yuv((t1 - t2) / 2, 3); }
  if (s.kurgu === 4) { const T = (10 * s.s1) / s.N; return yuv((10 * s.s2) / T, 3); }
  { let toplam = 0, onceki = 0; for (let kare = 1; kare <= s.N; kare++) { const konum = ((kare * (s.k * s.N + s.d)) / s.N) % 1; let adim = konum - onceki; adim -= Math.round(adim); toplam += adim; onceki = konum; } return yuv(Math.abs(toplam), 4); }
};
S["mat-11-trig-dalga-zor"] = (s) => {
  if (s.kurgu === 1) { const G = new Set(); for (let k = 0; k < 4000; k++) G.add(Math.round(sn((TAU * ((k * s.D) % s.T)) / s.T) * 1e8) || 0); return G.size; }
  if (s.kurgu === 2) { const c = Math.sqrt([1, 2, 3][s.j - 1]) / 2, n = 600000; let yanik = 0; for (let i = 0; i < n; i++) if (Math.abs(sn(100 * Math.PI * ((i + 0.5) / n / 50))) > c) yanik++; return yuv((yanik / n) * 6 * s.m, 3); }
  if (s.kurgu === 3) { const G = 12 + s.a / 2, dogus = s.n * 30 - 30 * G, batis = s.n * 30 + 30 * G, A = (batis - dogus) / 60 - 12, t = [1, 5, 7, 9, 11][s.i - 1]; return yuv(24 - (12 + A * sn((30 * t * Math.PI) / 180)), 4); }
  if (s.kurgu === 4) { const fark = (t) => sn((TAU * t) / (s.P * s.s)) - sn((TAU * (t - s.d * s.s)) / (s.P * s.s)); return yuv(ilkSifir(fark, s.s / 50), 4); }
  { let x = s.p; for (let i = 0; i < s.t * 1000; i++) x -= s.w / 1000; return yuv(s.a * sn((TAU * x) / s.L), 4); }
};
const ucgen = (t, T, A) => { const u = ((t % T) + T) % T, q = T / 4; return u <= q ? (A * u) / q : u <= 3 * q ? (A * (2 * q - u)) / q : (A * (u - 4 * q)) / q; };
const tekYol = (a) => { let yol = 0, o = 0; for (let i = 1; i <= 360; i++) { const y = a * sn((TAU * i) / 360); yol += Math.abs(y - o); o = y; } return yol; };
const kaynak = (s) => (t) => (s.hi + s.lo) / 2 + ((s.hi - s.lo) / 2) * sn((TAU * t) / 12);
const tepeler = (s) => Array.from({ length: 10 * s.P }, (_, i) => s.H + (s.w / 2) * sn((TAU * (i + 1)) / s.P));
S["yazili-mat-11-trig-dalga"] = { parts: {
  0: (s) => yuv([() => ucgen(s.N * s.T + (s.m * s.T) / 8, s.T, s.A), () => ilkSifir((t) => sn(TAU * s.fr * t), 1 / (37 * s.fr)) * 2000,
    () => Math.max(...tepeler(s)) - Math.min(...tepeler(s)), () => { const v = Array.from({ length: 12 }, (_, i) => kaynak(s)(i)); return (Math.max(...v) + Math.min(...v)) / 2; },
    () => s.C / (1 / s.w)][s.kurgu - 1](), 10),
  1: (s) => yuv([() => { let n = 0; for (let t = 1; t <= 1000; t++) if (ucgen(t, s.T, s.A) === 0) n++; return n; }, () => s.n * tekYol(s.a),
    () => { const h = tepeler(s), m = Math.max(...h), i = h.map((x, j) => (m - x < 1e-9 ? j : -1)).filter((j) => j >= 0); return (i[1] - i[0]) * s.T; },
    () => { const v = Array.from({ length: 12 }, (_, i) => kaynak(s)(i)); return (Math.max(...v) - Math.min(...v)) / 2; }, () => 1000 / (s.p * s.w)][s.kurgu - 1](), 10),
  2: (s) => yuv([() => Math.abs(ucgen(1, s.T, s.A) - ucgen(0, s.T, s.A)), () => (s.fr * tekYol(s.a)) / 1000, () => tepeler(s)[5 * s.P + s.k - 1], () => kaynak(s)(s.k),
    () => { let tur = 0; while ((tur + 1) * s.C <= s.D + 1e-9) tur++; return tur * s.p; }][s.kurgu - 1](), 10),
} };
module.exports = S;
