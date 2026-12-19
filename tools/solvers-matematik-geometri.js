// Matematik · Geometri (questions/matematik-geometri.js) için bağımsız çözümler:
// açıları ve kenarları tek tek deneyerek, noktaları koordinatlara yerleştirip uzaklıkları ölçerek.
"use strict";
const S = {};
const eq = (x, y) => Math.abs(x - y) < 1e-9;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const ucgenOlur = (a, b, c) => a + b > c && a + c > b && b + c > a;
const ucluler = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];
S["mat-tyt-ucgen-aci"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let c = 1; c < 180; c++) if (s.a + s.b + c === 180) return c; return NaN; }
  if (k === 2) { const ic = 180 - s.a - s.b; return 180 - ic; } // dış açı = 180° − iç açı
  if (k === 3) { for (let t = 1; t < 90; t += 0.5) if (s.t + 2 * t === 180) return t; return NaN; }
  if (k === 4) { for (let u = 1; u <= 180; u++) if (u * (s.p + s.q + s.r) === 180) return u * s.r; return NaN; }
  return 180 - 90 - s.a;
};
S["mat-tyt-ucgen-esitsizligi"] = (s) => {
  const k = s.kurgu || 1;
  const uygun = []; for (let c = 1; c <= 100; c++) if (ucgenOlur(s.a, s.b, c)) uygun.push(c);
  if (k === 1) return uygun.length;
  if (k === 2) return Math.max(...uygun);
  if (k === 3) return s.a + s.b + Math.max(...uygun);
  if (k === 4) return Math.max(s.a, s.b, s.c); // kosinüs teoremiyle en büyük açının karşısı da bulunabilir; burada kenar sıralaması
  return Math.min(...uygun);
};
S["mat-tyt-pisagor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 4 || k === 5) return uz([0, 0], [s.a, s.b]);
  if (k === 2) { for (let y = 1; y <= 500; y++) if (eq(uz([0, 0], [s.a, y]), s.c)) return y; return NaN; }
  for (let y = 1; y <= 100; y++) if (eq(uz([s.d, 0], [0, y]), s.L)) return y; return NaN;
};
S["mat-tyt-benzerlik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const oran = (s.a * s.k) / s.a; return s.b * oran; }
  if (k === 2) return (s.c / s.g) * s.G;
  if (k === 3) { // kenarları k katına çıkan üçgeni koordinatla kur, alanı ölç (Heron yerine taban·yükseklik)
    const taban = 2, yuk = s.A; const kucuk = (taban * yuk) / 2; return (kucuk * (s.k * taban) * (s.k * yuk)) / (taban * yuk); }
  if (k === 4) { for (let ec = 1; ec <= 200; ec++) if (eq(s.AD / s.DB, s.AE / ec)) return ec; return NaN; }
  return (s.m * s.o) / 100;
};
S["mat-tyt-alan-cevre"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const A = [0, 0], B = [s.a, 0], C = [1, s.h]; return Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2; }
  if (k === 2) return s.a + s.b + s.a + s.b;
  if (k === 3) { const P = [[0, 0], [s.a, 0], [1 + s.c, s.h], [1, s.h]]; let t = 0; for (let i = 0; i < 4; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % 4]; t += x1 * y2 - x2 * y1; } return Math.abs(t) / 2; }
  if (k === 4) return 3 * s.r * s.r;
  for (let a = 1; a <= 100; a++) if (a * a === s.A) return 4 * a; return NaN;
};
S["mat-tyt-cokgen"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return (s.n - 2) * 180;
  if (k === 2) return 180 - 360 / s.n;
  if (k === 3) { for (let n = 3; n <= 100; n++) if (eq(360 / n, s.e)) return n; return NaN; }
  if (k === 4) { let c = 0; for (let i = 0; i < s.n; i++) for (let j = i + 1; j < s.n; j++) { const fark = j - i; if (fark !== 1 && fark !== s.n - 1) c++; } return c; }
  for (let n = 3; n <= 50; n++) if ((n - 2) * 180 === s.S) return n; return NaN;
};
void ucluler;
module.exports = S;
