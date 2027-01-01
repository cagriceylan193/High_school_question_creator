// Matematik · questions/matematik-10-veri-iki-birlesik.js için bağımsız çözümler: gruplar sayı olarak kurulur, yüzdeler
// başarılı / toplam olarak yeniden hesaplanır; bilinmeyen grup yüzdesi, büyüklüğü ve yer değiştirme sayısı taramayla bulunur.
"use strict";
const S = {};
const esit = (x, y) => Math.abs(x - y) < 1e-9;
const tara = (g, a = 0, b = 2000) => { for (let x = a; x <= b; x++) if (g(x)) return x; return NaN; };
S["mat-10-capraz-oran-orta"] = (s) => {
  if (s.kurgu === 1) { const yA = (s.nA * s.pA) / 100, yB = (s.nB * s.pA * s.k) / 100; return yB / s.nB / (yA / s.nA); }
  if (s.kurgu === 2) { const hucre = [[s.a, s.b], [s.c, 100 - s.a - s.b - s.c]]; return (s.N * (hucre[1][0] + hucre[1][1])) / 100; }
  if (s.kurgu === 3) { const g = (s.n1 * s.p1) / 100 + (s.n2 * s.p2) / 100; return (100 * g) / (s.n1 + s.n2); }
  if (s.kurgu === 4) { const T = s.T, d = T - s.a - s.b - s.c; return (100 * s.c) / (s.a + s.b + s.c + d); }
  const gonullu = (2 * s.x * s.p + s.x * s.q) / 100, e = tara((e) => esit((2 * e * s.p) / 100 + (e * s.q) / 100, gonullu)); return 3 * e;
};
S["mat-10-birlesik-oran-zor"] = (s) => {
  if (s.kurgu === 1) { const genel = (s.nA * s.pA + s.nB * s.pB) / (s.nA + s.nB), toplam = ((s.nA + s.nB) * genel) / 100, b = toplam - (s.nA * s.pA) / 100; return (100 * b) / s.nB; }
  if (s.kurgu === 2) { const i = s.i - 1, t = [128, 144, 135, 120, 144][i] + [18, 3, 8, 14, 4][i], d = [34, 19, 18, 32, 38][i] + [80, 90, 81, 72, 56][i];
    const E = [160, 180, 180, 160, 160][i], H = 200 - E; // her iki vaka türünde Dere daha başarılı mı?
    const kontrol = [34, 19, 18, 32, 38][i] / H > [128, 144, 135, 120, 144][i] / E && [80, 90, 81, 72, 56][i] / E > [18, 3, 8, 14, 4][i] / H; return kontrol ? (100 * t) / 200 - (100 * d) / 200 : NaN; }
  if (s.kurgu === 3) return tara((k) => esit((s.a - k) / s.n, (s.b + k) / s.n));
  if (s.kurgu === 4) { const cocuk = (s.nA * s.pA + s.x * s.pB) / 100; return tara((x) => esit((s.nA * s.pA) / 100 + (x * s.pB) / 100, cocuk), 1); }
  const alan = (s.n1 * s.p1) / 100 + (s.n2 * s.p2) / 100; return 100 - (100 * alan) / (s.n1 + s.n2);
};
S["mat-10-tablo-grafik-kolay"] = (s) => {
  if (s.kurgu === 1) { const M = [[s.c1, s.k1], [s.c2, s.T - s.c1 - s.k1 - s.c2]]; return (100 * (M[0][1] + M[1][1])) / (M[0][0] + M[0][1] + M[1][0] + M[1][1]); }
  if (s.kurgu === 2) { const sutunToplam = s.s1 + s.s2; return tara((x) => s.s1 + x === sutunToplam); }
  if (s.kurgu === 3) return s.t1 + s.t2 - (s.o1 + s.o2);
  if (s.kurgu === 4) return [s.a1, s.a2, s.a3].reduce((t, x) => t + x, 0);
  return [s.a, s.b, s.c, s.d, s.e, s.g].sort((x, y) => y - x)[0];
};
S["mat-10-yuzde-tablo-orta"] = (s) => {
  if (s.kurgu === 1) { const robotik = (s.n * s.p) / 100; return tara((n) => esit((n * s.p) / 100, robotik), 1); }
  if (s.kurgu === 2) return s.n1 - (s.n1 * s.p1) / 100 + (s.n2 - (s.n2 * s.p2) / 100);
  if (s.kurgu === 3) { const K = s.m * (s.a + s.b), G = s.k * (s.c + s.d); return (K * s.a) / (s.a + s.b) + (G * s.c) / (s.c + s.d); }
  if (s.kurgu === 4) { const satir = tara((n) => esit((n * (100 - s.p)) / 100, s.h), 1); return (satir * s.p) / 100; }
  return 2 * tara((b) => 2 * b + b === 3 * s.e, 1);
};
S["mat-10-capraz-denklem-zor"] = (s) => {
  if (s.kurgu === 1) { const N = 7 * s.x + 2 * s.p - s.q, x = tara((x) => x + (2 * x + s.p) + (3 * x - s.q) + (x + s.p) === N, 1); return 3 * x - s.q; }
  if (s.kurgu === 2) { const i = s.i - 1, p = [40, 30, 60, 25, 20][i], q = [25, 45, 40, 50, 30][i], N = s.j * [13, 50, 25, 6, 25][i]; return tara((k) => esit((k * p) / 100, ((N - k) * q) / 100), 1); }
  if (s.kurgu === 3) { for (let a = 0; a <= 100; a += 0.5) { const b = a - s.d; if (b >= 0 && esit((a + b) / 2, s.g)) return a; } return NaN; }
  if (s.kurgu === 4) return tara((n) => esit((s.nA * s.pA + n * s.pB) / (s.nA + n), s.g), 1);
  const servis = (s.A * s.pA + (s.N - s.A) * s.pB) / 100; return tara((g) => esit((g * s.pA + (s.N - g) * s.pB) / 100, servis), 1);
};
S["mat-10-veri-karar-orta"] = (s) => {
  if (s.kurgu === 1) return Math.max((100 * s.m1) / s.n1, (100 * s.m2) / s.n2);
  if (s.kurgu === 2) return Math.min(...[s.e1, s.e2, s.e3].map((e) => (100 * e) / 20));
  if (s.kurgu === 3) return Math.max(...[s.a, s.b, s.c].map((x) => Math.abs((100 * x) / 20 - (100 * (20 - x)) / 20)));
  if (s.kurgu === 4) return Math.max((s.n1 * (100 - s.p1)) / 100, (s.n2 * (100 - s.p2)) / 100);
  const M = [[s.a, s.b], [s.c, s.T - s.a - s.b - s.c]]; return (100 * (M[0][0] + M[1][0])) / (M[0][0] + M[0][1] + M[1][0] + M[1][1]);
};
S["mat-10-veri-cikarim-zor"] = (s) => {
  if (s.kurgu === 1) { const r1 = [s.a, s.b, s.c], r2 = [s.k * s.a, s.k * s.b]; return tara((x) => esit(r2[0] / (r2[0] + r2[1] + x), r1[0] / (s.a + s.b + s.c)), 1); }
  if (s.kurgu === 2) return (s.N * (s.p + s.d)) / 100 - (s.N * s.p) / 100;
  if (s.kurgu === 3) { const kiz = (s.N * s.p) / 100; return tara((x) => esit((100 * (kiz + x)) / (s.N + x), s.q), 1, 5000); }
  if (s.kurgu === 4) { const i = s.i - 1, a = [50, 40, 60, 20, 20][i], b = [30, 20, 50, 60, 40][i], c = [20, 20, 25, 10, 10][i], N = 1000, kiz = (N * a) / 100, yk = (kiz * b) / 100, ye = ((N - kiz) * c) / 100; return (100 * yk) / (yk + ye); }
  const K = (s.E * s.a + (s.N - s.E) * s.b) / 100; return tara((x) => esit((x * s.a) / 100 + ((s.N - x) * s.b) / 100, K), 1);
};
module.exports = S;
