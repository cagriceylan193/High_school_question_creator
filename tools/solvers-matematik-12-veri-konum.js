// Matematik · questions/matematik-12-veri-konum.js için bağımsız çözümler: öğrenciler ya da değerler tek tek diziye
// konur, sıralanır ve sayılır; çeyrekler ve standart puanlar tanımlarından hesaplanır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ort = (l) => l.reduce((a, b) => a + b, 0) / l.length;
const ss = (l) => { const m = ort(l); return Math.sqrt(ort(l.map((x) => (x - m) ** 2))); };
// yüzdelik sıra: kendisinden düşük olanlar (+ eşitlerin yarısı) / toplam
const ysira = (liste, x, yarim = false) => (100 * (liste.filter((t) => t < x).length + (yarim ? liste.filter((t) => t === x).length / 2 : 0))) / liste.length;
const sinif = (k, e, N) => [...Array(k).fill(1), ...Array(e).fill(2), ...Array(N - k - e).fill(3)];

S["mat-12-veri-konum-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(ysira(sinif(s.k, 1, s.N), 2));
  if (s.kurgu === 2) return s.q3 - s.q1;
  if (s.kurgu === 3) { const l = [s.a4, s.a9, s.a1, s.a6, s.a3, s.a7, s.a2, s.a10, s.a5, s.a8].sort((a, b) => b - a); return l[Math.ceil(0.2 * l.length) - 1]; }
  if (s.kurgu === 4) { const l = [...Array(s.c5).fill(5), ...Array(s.c4).fill(4), ...Array(s.c3).fill(3)]; return l.indexOf(4) + 1; }
  return yuv((s.x - s.m) / s.sd);
};
S["mat-12-veri-konum-orta"] = (s) => {
  if (s.kurgu === 1) { const z = (s.x2 - s.m2) / s.s2; return yuv(s.m1 + z * s.s1); }
  if (s.kurgu === 2) { const iqr = s.q3 - s.q1; return yuv(s.q3 + 1.5 * iqr); }
  if (s.kurgu === 3) { const alt = Math.round((s.N * s.p) / 100); const l = sinif(alt, 1, s.N); return l.filter((t) => t === 3).length; }
  if (s.kurgu === 4) { const l = [[10, s.f1], [30, s.f2], [50, s.f3], [70, s.f4], [90, s.f5]].flatMap(([o, n]) => Array(n).fill(o)); return yuv((100 * l.filter((t) => t < 60).length) / l.length); }
  return yuv(s.m + s.z * s.sd);
};
S["mat-12-veri-konum-zor"] = (s) => {
  if (s.kurgu === 1) { const l = [...sinif(s.kA, 1, s.nA), ...sinif(s.kB, 0, s.nB).map((t) => (t === 1 ? 1 : 3))]; return yuv(ysira(l, 2)); }
  if (s.kurgu === 2) { const once = [50 - s.sd, 50 + s.sd], sonra = once.map((x) => (x + s.c) * s.k); return yuv(ss(sonra)); }
  if (s.kurgu === 3) { const q = [s.bq1, s.bmd, s.bq3], amd = s.a1 + s.e1 + s.e2; const i = q.indexOf(amd); return 100 - 25 * (i + 1); }
  if (s.kurgu === 4) { const l = [[10, s.c10], [9, s.c9], [8, s.c8], [7, s.c7], [6, s.c6]].flatMap(([p, n]) => Array(n).fill(p)); return l[l.length / 5 - 1]; }
  return yuv(ysira(sinif(s.k, s.e, s.N), 2, true));
};
S["yazili-mat-12-veri-konum"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return s.mx - s.mn;
    if (s.kurgu === 2) return yuv((s.x1 - s.m1) / s.s1);
    if (s.kurgu === 3) return s.c1 + s.c2 + s.c3 + s.c4 + s.c5;
    if (s.kurgu === 4) return yuv(ort([s.m - s.sd, s.m + s.sd].map((x) => s.k * x + s.c)));
    return Math.round(s.N * 0.1);
  },
  1: (s) => {
    if (s.kurgu === 1) return s.q3 - s.q1;
    if (s.kurgu === 2) return yuv((s.x2 - s.m2) / s.s2);
    if (s.kurgu === 3) { const l = [[1, s.c1], [2, s.c2], [3, s.c3], [4, s.c4], [5, s.c5]].flatMap(([p, n]) => Array(n).fill(p)); return l.filter((t) => t > 3).length; }
    if (s.kurgu === 4) return yuv(ss([s.m - s.sd, s.m + s.sd].map((x) => s.k * x + s.c)));
    return yuv(ysira(sinif(s.k, 1, s.N), 2));
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(s.q3 + 1.5 * (s.q3 - s.q1));
    if (s.kurgu === 2) return yuv(s.m1 + ((s.x2 - s.m2) / s.s2) * s.s1);
    if (s.kurgu === 3) { const l = [[1, s.c1], [2, s.c2], [3, s.c3], [4, s.c4], [5, s.c5]].flatMap(([p, n]) => Array(n).fill(p)); return yuv(ysira(l, 3)); }
    if (s.kurgu === 4) { const yeni = (x) => s.k * x + s.c, m2 = yeni(s.m), sd2 = ss([s.m - s.sd, s.m + s.sd].map(yeni)); return yuv((yeni(s.m + s.z * s.sd) - m2) / sd2); }
    const l = sinif(s.k, 1, s.N), finalist = Math.round(s.N * 0.1); return l.filter((t) => t === 3).length - finalist;
  },
} };
module.exports = S;
