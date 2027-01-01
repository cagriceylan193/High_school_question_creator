// Matematik · questions/matematik-12-veri-dagilim.js için bağımsız çözümler: sıklık tabloları tek tek verilere açılıp
// sıralanır, ortanca sıradan okunur; histogramda her grup sınıf ortasıyla ya da grup içinde eşit aralıklı verilerle
// benzetilir; ortalamalar toplayıp bölerek, bilinmeyen değerler tarama ile bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((a, b) => a + b, 0);
const ort = (l) => top(l) / l.length;
const sirali = (l) => [...l].sort((a, b) => a - b);
const ortanca = (l) => { const s = sirali(l), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const ac = (deger, sik) => deger.flatMap((d, i) => Array(sik[i]).fill(d));
// gruplanmış veriyi grup içinde eşit aralıklı noktalara yay (ara değerli ortanca için)
const yay = (sinir, sik) => sik.flatMap((h, i) => Array.from({ length: h }, (_, j) => sinir[i] + ((j + 1) / h) * (sinir[i + 1] - sinir[i])));

S["mat-12-veri-dagilim-kolay"] = (s) => {
  if (s.kurgu === 1) return ortanca(ac([1, 2, 3, 4, 5], [s.f1, s.f2, s.f3, s.f4, s.f5]));
  if (s.kurgu === 2) { const sinir = [0, 10, 20, 30, 40, 50], h = [s.h1, s.h2, s.h3, s.h4, s.h5]; return top(h.filter((_, i) => sinir[i + 1] <= 20)); }
  if (s.kurgu === 3) return yuv(ort([s.t1, s.t2, s.t3, s.t4, s.t5].map((c) => 1.8 * c + 32)));
  if (s.kurgu === 4) { const l = [s.s1, s.s2, s.s3, s.s4, s.s5, s.s6, s.s7]; return yuv(ort(l) - ortanca(l)); }
  const l = sirali([s.p1, s.p2, s.p3, s.p4, s.p5, s.L, s.H]); return yuv(ort(l.slice(1, -1)));
};
S["mat-12-veri-dagilim-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(ort([...Array(s.n1).fill(s.m1), ...Array(s.n2).fill(s.m2)]));
  if (s.kurgu === 2) return yuv(ort(ac([110, 130, 150, 170, 190], [s.h1, s.h2, s.h3, s.h4, s.h5])));
  if (s.kurgu === 3) return ortanca(ac([36, 37, 38, 39, 40], [s.f1, s.f2, s.f3, s.f4, s.f5]));
  if (s.kurgu === 4) { for (let x = 0; x <= 200; x++) if (Math.abs(ort(ac([1, 2, 3, 4], [s.f1, s.f2, x, s.f4])) - s.M) < 1e-9) return x; return NaN; }
  return yuv(ort([s.w1, s.w2, s.w3, s.w4, s.w5].map((w) => w * (1 + s.p / 100) + s.c)));
};
S["mat-12-veri-dagilim-zor"] = (s) => {
  if (s.kurgu === 1) { const l = [s.v1, s.v2, s.v3, s.v4, s.v5, s.v6]; for (let x = 0; x <= 100; x++) if (Math.abs(ort([...l, x]) - s.m7) < 1e-9) return ortanca([...l, x]); return NaN; }
  if (s.kurgu === 2) { for (let m = 0; m <= 100; m += 0.5) if (Math.abs(ort([...Array(s.n1).fill(s.m1), ...Array(s.n2).fill(m)]) - s.M) < 1e-9) return m; return NaN; }
  if (s.kurgu === 3) { const l = sirali(yay([10, 20, 30, 40, 50, 60], [s.h1, s.h2, s.h3, s.h4, s.h5])); return yuv(l[l.length / 2 - 1], 4); }
  if (s.kurgu === 4) { const toplam = s.n * s.m - s.X + s.Y; return yuv(toplam / s.n); }
  for (let F = 0; F <= 100; F++) if (Math.abs(0.3 * s.s1 + 0.3 * s.s2 + 0.4 * F - s.g) < 1e-9) return F; return NaN;
};
S["yazili-mat-12-veri-dagilim"] = { parts: {
  0: (s) => {
    const gol = ac([0, 1, 2, 3, 4], [s.f0, s.f1, s.f2, s.f3, s.f4]);
    if (s.kurgu === 1) return yuv(ort(gol));
    if (s.kurgu === 2) return s.h1 + s.h2 + s.h3 + s.h4;
    if (s.kurgu === 3) return yuv(ort([...Array(s.n1).fill(s.m1), ...Array(s.n2).fill(s.m2)]));
    if (s.kurgu === 4) return yuv(ort([s.t1, s.t2, s.t3, s.t4, s.t5, s.t6]));
    return yuv(ort([s.p1, s.p2, s.p3, s.p4, s.p5, s.L, s.H]));
  },
  1: (s) => {
    if (s.kurgu === 1) return ortanca(ac([0, 1, 2, 3, 4], [s.f0, s.f1, s.f2, s.f3, s.f4]));
    if (s.kurgu === 2) return yuv(ort(ac([15, 25, 35, 45], [s.h1, s.h2, s.h3, s.h4])));
    if (s.kurgu === 3) return yuv(ort([...Array(s.n1).fill(s.m1), s.s]));
    if (s.kurgu === 4) return yuv(ort([s.t1, s.t2, s.t3, s.t4, s.t5, s.t6].map((c) => 1.8 * c + 32)));
    return yuv(ort(sirali([s.p1, s.p2, s.p3, s.p4, s.p5, s.L, s.H]).slice(1, -1)));
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(ort([...ac([0, 1, 2, 3, 4], [s.f0, s.f1, s.f2, s.f3, s.f4]), s.g]));
    if (s.kurgu === 2) { const h = [s.h1, s.h2, s.h3, s.h4]; return yuv((100 * (h[2] + h[3])) / top(h)); }
    if (s.kurgu === 3) return yuv(ort([...Array(s.n1).fill(s.m1), s.s, ...Array(s.n2).fill(s.m2)]));
    if (s.kurgu === 4) { const F = [s.t1, s.t2, s.t3, s.t4, s.t5, s.t6].map((c) => 1.8 * c + 32); return yuv(Math.max(...F) - Math.min(...F)); }
    return ortanca([s.p1, s.p2, s.p3, s.p4, s.p5, s.L, s.H]);
  },
} };
module.exports = S;
