// Matematik · questions/matematik-12-veri-endeks.js için bağımsız çözümler: tablo ve grafik verisi dizilere konur;
// endeks oranlanır, kişi başına değerler tek tek bölünür, birikimli seriden ardışık farklar alınır, hareketli ortalama
// pencere kaydırılarak, büyüme oranı tarama ile, grup oranları ayrı ayrı toplanarak bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((a, b) => a + b, 0);
const fark = (l) => l.slice(1).map((t, i) => t - l[i]);
const pencere = (l, n) => l.map((_, i) => (i + 1 >= n ? top(l.slice(i + 1 - n, i + 1)) / n : NaN));

S["mat-12-veri-endeks-kolay"] = (s) => {
  if (s.kurgu === 1) { const oran = s.I3 / 100; return yuv(s.P * oran); }
  if (s.kurgu === 2) { const o = [[s.B1, s.n1], [s.B2, s.n2], [s.B3, s.n3]].map(([b, n]) => b / n); return yuv(Math.max(...o)); }
  if (s.kurgu === 3) return fark([0, s.C1, s.C2, s.C3, s.C4])[2];
  if (s.kurgu === 4) { const yur = (o, b) => 100 - o - b; return yur(s.o2, s.b2) - yur(s.o1, s.b1); }
  let toplam = 0; for (const [tam, yarim] of [[s.a, s.h], [s.b, 0], [s.c, s.g]]) toplam += tam * s.k + yarim * (s.k / 2); return toplam;
};
S["mat-12-veri-endeks-orta"] = (s) => {
  if (s.kurgu === 1) return yuv((s.I23 / s.I21) * 100);
  if (s.kurgu === 2) { for (let x = 0; x <= 1000; x++) if (Math.abs(pencere([s.m1, s.m2, s.m3, s.m4, x], 3)[4] - s.A5) < 1e-9) return x; return NaN; }
  if (s.kurgu === 3) { for (let x = 1; x <= 100000; x++) if (Math.abs(x * (1 + s.q / 100) - s.B) < 1e-9) return x; return NaN; }
  if (s.kurgu === 4) { const A = [s.A1, s.A2, s.A3, s.A4, s.A5], B = [s.B1, s.B2, s.B3, s.B4, s.B5]; return Math.max(...A.map((t, i) => Math.abs(B[i] - t))); }
  const oran = (u, l) => (u / (l * 1000)) * 100; return yuv(oran(s.U2, s.L2) - oran(s.U1, s.L1));
};
S["mat-12-veri-endeks-zor"] = (s) => {
  if (s.kurgu === 1) { const reel1 = s.W1 / 1, reel2 = s.W2 / (s.I / 100); return yuv(Math.abs(((reel2 - reel1) / reel1) * 100)); }
  if (s.kurgu === 2) { const A = (s.a1 + 4 * s.a2) / 500, B = (4 * s.b1 + s.b2) / 500; return yuv((B - A) * 100); }
  if (s.kurgu === 3) { for (let r = 0.5; r <= 100; r += 0.5) { let p = s.P0; p *= 1 + r / 100; p *= 1 + r / 100; if (Math.abs(p - s.P2) < 1e-6) return r; } return NaN; }
  if (s.kurgu === 4) { const k1 = (s.T1 * s.p1) / 100, k2 = (s.T2 * s.p2) / 100; return yuv(((k2 - k1) / k1) * 100); }
  return s.P2 * s.r2 - s.P1 * s.r1;
};
S["yazili-mat-12-veri-endeks"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv((s.P * s.I22) / 100);
    if (s.kurgu === 2) return yuv(((s.W2 - s.W1) / s.W1) * 100);
    if (s.kurgu === 3) return yuv(pencere([s.m1, s.m2, s.m3, s.m4, s.m5, s.m6], 3)[2]);
    if (s.kurgu === 4) return fark([0, s.C1, s.C2, s.C3, s.C4])[2];
    return yuv(((s.kA * 100) / (s.nA * 10000)) * 100);
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(((s.I22 - s.I21) / s.I21) * 100);
    if (s.kurgu === 2) return yuv((s.W2 * 100) / s.I);
    if (s.kurgu === 3) return yuv(pencere([s.m1, s.m2, s.m3, s.m4, s.m5, s.m6], 3)[5]);
    if (s.kurgu === 4) return yuv(top(fark([0, s.C1, s.C2, s.C3, s.C4])) / 4);
    return yuv(((s.kB * 100) / (s.nB * 10000)) * 100);
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv((s.I22 / s.I21) * 100);
    if (s.kurgu === 2) { const reel = (s.W2 * 100) / s.I; return yuv(((reel - s.W1) / s.W1) * 100, 4); }
    if (s.kurgu === 3) { const h = pencere([s.m1, s.m2, s.m3, s.m4, s.m5, s.m6], 3); return yuv(h[3] - h[2], 4); }
    if (s.kurgu === 4) { const d = fark([0, s.C1, s.C2, s.C3, s.C4]); return yuv(((d[3] - d[1]) / d[1]) * 100); }
    const kisiBasi = (s.kA * 100) / (s.nA * 10000); return yuv(s.nB * 10000 * kisiBasi);
  },
} };
module.exports = S;
