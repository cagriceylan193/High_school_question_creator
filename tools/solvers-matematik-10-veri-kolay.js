// Matematik · 10. sınıf kolay veri (questions/matematik-10-veri-kolay.js) için bağımsız çözümler: iki yönlü tabloyu
// iki boyutlu dizi olarak kurup satır ve sütun toplamlarını döngüyle bulur, koşullu oranları ilgili satır ya da
// sütunun toplamına bölerek hesaplar, kümeli sütun grafiğindeki değerleri dizide karşılaştırır.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const tab = (s) => [[s.a1, s.a2, s.a3], [s.b1, s.b2, s.b3]];
const satir = (t, i) => t[i].reduce((a, b) => a + b, 0);
const sutun = (t, j) => t.reduce((a, row) => a + row[j], 0);
S["mat-10-iki-yonlu-okuma"] = (s) => {
  const k = s.kurgu || 1, t = tab(s);
  if (k === 1) return satir(t, 0) - t[0][0] - t[0][1];
  if (k === 2) return sutun(t, 1);
  if (k === 3) return t[1][2] - t[0][2];
  if (k === 4) { const t2 = [[s.a1, s.a2], [s.b1, s.b2]]; return satir(t2, 0) - t2[0][0]; }
  return t[1][1];
};
S["mat-10-kosullu-oran-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 4) { const t = [[s.a1, s.n1 - s.a1], [s.b1, s.n2 - s.b1]]; return r(Math.abs(t[0][0] / satir(t, 0) - t[1][0] / satir(t, 1))); }
  const t = [[s.a1, s.a2], [s.b1, s.b2]], hepsi = satir(t, 0) + satir(t, 1);
  if (k === 1) return r(t[0][1] / satir(t, 0));
  if (k === 2) return r(t[1][0] / sutun(t, 0));
  if (k === 3) return r(t[0][0] / satir(t, 0));
  return r(t[1][1] / hepsi);
};
S["mat-10-kumeli-sutun-okuma"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 4) { const A = [s.a1, s.kk * s.b2, s.a3], B = [s.b1, s.b2, s.b3]; return r(A[1] / B[1]); }
  const A = [s.a1, s.a2, s.a3], B = [s.b1, s.b2, s.b3];
  if (k === 1) return Math.abs(A[1] - B[1]);
  if (k === 2) return A[2] + B[2];
  if (k === 3) return Math.max(...A.map((a, i) => Math.abs(a - B[i])));
  return A.reduce((x, y) => x + y, 0);
};
module.exports = S;
