// Matematik · questions/matematik-12-veri-bolge.js için bağımsız çözümler: bölgeler nüfus ve alanlarıyla kurulur,
// hücreli haritalar 3 × 3 dizi olarak taranır (sınıf sayma, komşuluk), yoğunluklar toplam nüfus / toplam alandan bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const izgara = (s) => [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => s["h" + i]);
const sinifSay = (l, lo, hi) => l.filter((x) => x >= lo && x < hi).length;
// (r, c) hücresi ve ortak kenarlı komşuları
const komsu = (r, c) => [[r, c], [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([a, b]) => a >= 0 && a < 3 && b >= 0 && b < 3).map(([a, b]) => 3 * a + b);
const yog = (bolgeler) => { const P = bolgeler.reduce((t, b) => t + b.P, 0), A = bolgeler.reduce((t, b) => t + b.A, 0); return P / A; };
const ortaTahmin = (l) => [[0, 20, 10], [20, 40, 30], [40, 60, 50]].reduce((t, [lo, hi, m]) => t + m * sinifSay(l, lo, hi), 0);

S["mat-12-veri-bolge-kolay"] = (s) => {
  if (s.kurgu === 1) { const b = [{ P: s.d1 * s.A1, A: s.A1 }, { P: s.d2 * s.A2, A: s.A2 }]; return yuv(Math.max(...b.map((x) => x.P / x.A))); }
  if (s.kurgu === 2) return sinifSay(izgara(s), 60, 101);
  if (s.kurgu === 3) { const l = izgara(s); return [1, 2, 4, 5].reduce((t, i) => t + l[i], 0); }
  if (s.kurgu === 4) return yuv(Math.max((s.P1 * s.k1 / 1000 * 1e6) / (s.P1 * 1000), (s.P2 * s.k2 / 1000 * 1e6) / (s.P2 * 1000)));
  return yuv((s.d1 * s.A1) / s.A1 / ((s.d2 * s.A2) / s.A2));
};
S["mat-12-veri-bolge-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(yog([{ P: s.d1 * s.A1, A: s.A1 }, { P: s.d2 * s.A2, A: s.A2 }]));
  if (s.kurgu === 2) return ortaTahmin(izgara(s));
  if (s.kurgu === 3) { const P = (s.d0 * s.A) / 1000; let ek = 0; while ((1000 * (P + ek)) / s.A < s.d - 1e-9) ek += 1; return ek; }
  if (s.kurgu === 4) { const A = 1000, P = s.D * A; return yuv((P * s.b / 100) / (A * s.a / 100)); }
  const P0 = 1000, B0 = 1000 * 50, k0 = B0 / P0, k1 = (B0 * (1 + s.h / 100)) / (P0 * (1 + s.g / 100)); return yuv((100 * (k1 - k0)) / k0);
};
S["mat-12-veri-bolge-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(yog([[s.A1, s.d1], [s.A2, s.d2], [s.A3, s.d3]].map(([A, d]) => ({ P: A * d, A }))));
  if (s.kurgu === 2) { for (let x = 0; x <= s.A; x++) if (s.d1 * x + s.d2 * (s.A - x) === s.P) return x; return NaN; }
  if (s.kurgu === 3) { const l = izgara(s); return komsu(1, 1).reduce((t, i) => t + l[i], 0); }
  if (s.kurgu === 4) return yuv(yog([{ P: 1000 * s.P2, A: s.A2 }, { P: 1000 * s.p, A: s.a }]));
  const A = 100, P = 5000, d0 = P / A, d1 = (P * (1 - s.t / 100)) / (A * (1 - s.s / 100)); return yuv((100 * (d1 - d0)) / d0);
};
S["yazili-mat-12-veri-bolge"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv((s.A1 * s.d1) / s.A1);
    if (s.kurgu === 2) return sinifSay(izgara(s), 40, 60);
    if (s.kurgu === 3) { const l = izgara(s); return komsu(0, 0).reduce((t, i) => t + l[i], 0); }
    if (s.kurgu === 4) return yuv((s.P * 1000 * s.k) / 1e6);
    return yuv((1000 * (s.P1 - s.p)) / (s.A1 - s.a));
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv((s.A2 * s.d2) / s.A2);
    if (s.kurgu === 2) return sinifSay(izgara(s), 0, 20);
    if (s.kurgu === 3) return izgara(s).reduce((a, b) => a + b, 0);
    if (s.kurgu === 4) { const B = s.P * 1000 * s.k * (1 + s.h / 100), N = s.P * 1000 * (1 + s.g / 100); return yuv(B / N); }
    return yuv((1000 * (s.P2 + s.p)) / (s.A2 + s.a));
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(yog([{ P: s.A1 * s.d1, A: s.A1 }, { P: s.A2 * s.d2, A: s.A2 }]));
    if (s.kurgu === 2) return yuv(ortaTahmin(izgara(s)) / 9);
    if (s.kurgu === 3) { const l = izgara(s), top = l.reduce((a, b) => a + b, 0); return yuv((100 * komsu(0, 0).reduce((t, i) => t + l[i], 0)) / top); }
    if (s.kurgu === 4) return yuv(100 * ((1 + s.h / 100) / (1 + s.g / 100)) - 100);
    return yuv(yog([{ P: 1000 * (s.P1 - s.p), A: s.A1 - s.a }, { P: 1000 * (s.P2 + s.p), A: s.A2 + s.a }]));
  },
} };
module.exports = S;
