// Matematik · questions/matematik-12-veri-birlesik.js için bağımsız çözümler: her alt grup kişi kişi kurulur
// (başarılı/başarısız, aşılı/aşısız...), gruplar tek listede birleştirilip sayılır; paylar ve katkılar bu sayımlardan çıkar.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// n kişilik grup, yüzde p kadarı "evet" (1); birim: yüzde yerine ölçek (ör. 1000'de)
const grup = (n, p, olcek = 100) => Array.from({ length: n }, (_, i) => (i < (n * p) / olcek ? 1 : 0));
const yuzde = (l) => (100 * l.filter((x) => x === 1).length) / l.length;
const say = (l) => l.filter((x) => x === 1).length;
// 100 birimlik bir bütünün payları ve oranları: birleşik yüzde
const karisim = (paylar, oranlar) => yuzde(paylar.flatMap((p, i) => grup(p * 100, oranlar[i])));

S["mat-12-veri-birlesik-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(yuzde([...grup(s.n1, s.p1), ...grup(s.n2, s.p2)]));
  if (s.kurgu === 2) return yuv(karisim([s.a, s.b, 100 - s.a - s.b], [s.r1, s.r2, s.r3]));
  if (s.kurgu === 3) return say([...grup(s.n1, s.p1), ...grup(s.n2, s.p2), ...grup(s.n3, s.p3)]);
  if (s.kurgu === 4) { const A = say(grup(s.n1, s.p1)), B = say(grup(s.n2, s.p2)); return yuv((100 * A) / (A + B)); }
  return Math.max(...[[s.n1, s.r1], [s.n2, s.r2], [s.n3, s.r3]].map(([n, r]) => say(grup(n * 1000, r, 1000))));
};
S["mat-12-veri-birlesik-orta"] = (s) => {
  if (s.kurgu === 1) { const N = s.n1 + s.n2, T = (N * s.P) / 100, A = say(grup(s.n1, s.p1)); return yuv((100 * (T - A)) / s.n2); }
  if (s.kurgu === 2) return yuv(karisim([s.b, 100 - s.b], [s.p1, s.p2]) - karisim([s.a, 100 - s.a], [s.p1, s.p2]));
  if (s.kurgu === 3) { const l = [...Array(s.m1).keys()].map((i) => (i < s.s1 ? 1 : 0)).concat([...Array(s.m2).keys()].map((i) => (i < s.s2 ? 1 : 0))); return yuv(yuzde(l)); }
  if (s.kurgu === 4) { let once = 0, sonra = 0; [[s.a, s.g1], [s.b, s.g2], [100 - s.a - s.b, s.g3]].forEach(([p, g]) => { once += p; sonra += p * (1 + g / 100); }); return yuv((100 * (sonra - once)) / once); }
  return yuv((s.P1 * 1000 * s.u1 + s.P2 * 1000 * s.u2) / ((s.P1 + s.P2) * 1000));
};
S["mat-12-veri-birlesik-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(karisim([s.nB1 / 100, 1 - s.nB1 / 100].map((x) => x * 100), [s.pB1, s.pB2]) - karisim([s.nA1, 100 - s.nA1], [s.pA1, s.pA2]));
  if (s.kurgu === 2) return yuv(karisim([s.nA1, 100 - s.nA1], [s.pB1, s.pB2]));
  if (s.kurgu === 3) { const hedef = (s.s * s.pA + (100 - s.s) * s.pB) / 100; for (let x = 0; x <= 100; x++) if (Math.abs(karisim([x, 100 - x], [s.pA, s.pB]) - hedef) < 1e-9) return x; return NaN; }
  if (s.kurgu === 4) return yuv(karisim([s.a, 100 - s.a], [s.p1, s.p2]) - karisim([s.b, 100 - s.b], [s.p1 + s.d, s.p2 + s.d]));
  const k = [[s.a, s.g1], [s.b, s.g2], [100 - s.a - s.b, s.g3]].map(([p, g]) => p * g); return yuv((100 * k[0]) / (k[0] + k[1] + k[2]));
};
S["yazili-mat-12-veri-birlesik"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv((100 * s.k1) / s.n1);
    if (s.kurgu === 2) return yuv(karisim([s.nA1, 100 - s.nA1], [s.pA1, s.pA2]));
    if (s.kurgu === 3) return yuv(karisim([s.a, 100 - s.a], [s.p1, s.p2]));
    if (s.kurgu === 4) return say(grup(s.n2 * 1000, s.r2, 1000));
    return yuv((s.a * s.g1) / 100);
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv((100 * s.k2) / s.n2);
    if (s.kurgu === 2) return yuv(karisim([s.nB1, 100 - s.nB1], [s.pB1, s.pB2]));
    if (s.kurgu === 3) return yuv(karisim([s.b, 100 - s.b], [s.p1, s.p2]));
    if (s.kurgu === 4) return [[s.n1, s.r1], [s.n2, s.r2], [s.n3, s.r3]].reduce((t, [n, r]) => t + say(grup(n * 1000, r, 1000)), 0);
    return yuv((-(100 - s.a - s.b) * s.g3) / 100);
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv((100 * (s.k1 + s.k2)) / (s.n1 + s.n2));
    if (s.kurgu === 2) return yuv(karisim([s.nA1, 100 - s.nA1], [s.pB1, s.pB2]));
    if (s.kurgu === 3) return yuv(karisim([s.b, 100 - s.b], [s.p1, s.p2]) - karisim([s.a, 100 - s.a], [s.p1, s.p2]));
    if (s.kurgu === 4) { const v = [[s.n1, s.r1], [s.n2, s.r2], [s.n3, s.r3]].map(([n, r]) => say(grup(n * 1000, r, 1000))); return yuv((100 * v[1]) / (v[0] + v[1] + v[2])); }
    let once = 0, sonra = 0; [[s.a, s.g1], [s.b, s.g2], [100 - s.a - s.b, s.g3]].forEach(([p, g]) => { once += p; sonra += p * (1 + g / 100); }); return yuv((100 * (sonra - once)) / once);
  },
} };
module.exports = S;
