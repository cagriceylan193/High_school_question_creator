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
module.exports = S;
