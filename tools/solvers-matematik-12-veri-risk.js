// Matematik · questions/matematik-12-veri-risk.js için bağımsız çözümler: her grup kişi kişi ya da 1000'lik bloklar hâlinde
// kurulur; riskler sayılıp bölünür, göreli ve mutlak farklar ayrı hesaplanır, beklenen sayılar grup grup toplanır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const binde = (olay, kisi) => (1000 * olay) / kisi;
const beklenen = (kisi, binde_) => (kisi * binde_) / 1000;

S["mat-12-veri-risk-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(binde(s.k, s.n));
  if (s.kurgu === 2) return s.a - s.b;
  if (s.kurgu === 3) return yuv(s.a / s.b);
  if (s.kurgu === 4) return yuv(s.A2 / s.k2);
  let say = 0; for (let i = 0; i < 100; i++) if (i < s.k) say++; return yuv((s.N * say) / 100);
};
S["mat-12-veri-risk-orta"] = (s) => {
  if (s.kurgu === 1) return yuv((100 * (s.r1 - s.r2)) / s.r1);
  if (s.kurgu === 2) { const onlenen = s.r1 - s.r2; let kisi = 0, say = 0; while (say < 1) { kisi += 1; say = (kisi * onlenen) / 1000; } return kisi; }
  if (s.kurgu === 3) { const yasli = (s.N * s.g) / 100; return yuv(beklenen(yasli, s.b) + beklenen(s.N - yasli, s.a)); }
  if (s.kurgu === 4) return yuv(s.a / 100 / (s.b / 100));
  return yuv(beklenen(s.h, s.r2));
};
S["mat-12-veri-risk-zor"] = (s) => {
  if (s.kurgu === 1) { const once = beklenen(s.N, s.r), sonra = beklenen(s.N, (s.r * (100 - s.c)) / 100); return yuv(once - sonra); }
  if (s.kurgu === 2) { const onl = (r) => beklenen(s.N, r) - beklenen(s.N, (r * (100 - s.c)) / 100); return yuv(onl(s.rB) - onl(s.rA)); }
  if (s.kurgu === 3) { const vaka = (g) => beklenen((10000 * g) / 100, s.b) + beklenen((10000 * (100 - g)) / 100, s.a); return yuv(vaka(s.gB) - vaka(s.gA)); }
  if (s.kurgu === 4) { const p1 = s.k1 / s.n1, p2 = s.k2 / s.n2; return yuv(s.N * p2 - s.N * p1); }
  const kaza = (yolculuk, km, r) => ((yolculuk * km) * r) / 1000; return yuv(kaza(s.T, s.dB, s.rB) - kaza(s.T, s.dA, s.rA));
};
S["yazili-mat-12-veri-risk"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv((s.a * (100 - s.c)) / 100);
    if (s.kurgu === 2) return yuv(s.A1 / s.k1);
    if (s.kurgu === 3) return yuv(s.a / s.b);
    if (s.kurgu === 4) return yuv(beklenen((s.N * s.g) / 100, s.b));
    return s.n * s.h;
  },
  1: (s) => {
    if (s.kurgu === 1) { const asili = (s.a * (100 - s.c)) / 100; return yuv(beklenen(s.n, s.a) - beklenen(s.n, asili)); }
    if (s.kurgu === 2) return yuv(s.A2 / s.k2);
    if (s.kurgu === 3) return s.a - s.b;
    if (s.kurgu === 4) { const y = (s.N * s.g) / 100; return yuv(beklenen(y, s.b) + beklenen(s.N - y, s.a)); }
    return yuv(beklenen(s.n * s.h, s.r));
  },
  2: (s) => {
    if (s.kurgu === 1) { const onl = s.a - (s.a * (100 - s.c)) / 100; return yuv(1000 / onl); }
    if (s.kurgu === 2) return s.k2 * (s.A1 / s.k1);
    if (s.kurgu === 3) return yuv((s.N * (s.a - s.b)) / 100);
    if (s.kurgu === 4) { const y = (s.N * s.g) / 100, A = beklenen(y, s.b), B = beklenen(s.N - y, s.a); return yuv((100 * A) / (A + B)); }
    return yuv((beklenen(s.n * s.h, s.r) * s.c) / 100);
  },
} };
module.exports = S;
