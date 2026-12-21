// Matematik · 9. sınıf grafik okuma (questions/matematik-9-grafik-okuma.js) için bağımsız çözümler:
// daire grafiğini kişi kişi listeye açıp sayarak, sütun ve çizgi grafiğini kayıt listesi olarak işleyerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const top = (a) => a.reduce((x, y) => x + y, 0);
S["mat-9-daire-grafigi"] = (s) => {
  const k = s.kurgu || 1, p = [5 * s.u1, 5 * s.u2, 5 * s.u3]; p.push(100 - p[0] - p[1] - p[2]);
  if (k === 2) return yuv((p[1] / 100) * 360);
  if (k === 5) { const acilar = p.map((q) => (q / 100) * 360); return yuv(((360 - acilar[0] - acilar[1] - acilar[2]) / 360) * 100); }
  if (k === 4) { for (let T = 1; T <= 100000; T++) if (Math.abs((T * p[2]) / 100 - s.n * p[2]) < 1e-9) return T; return NaN; }
  const N = 20 * s.n, kisi = []; p.forEach((q, i) => { for (let j = 0; j < (N * q) / 100; j++) kisi.push(i); });
  const say = (i) => kisi.filter((x) => x === i).length;
  return k === 1 ? say(1) : say(0) - say(2);
};
S["mat-9-sutun-grafigi"] = (s) => {
  const k = s.kurgu || 1, v = [s.a, s.b, s.c, s.d, s.e];
  if (k === 1) return top(v);
  if (k === 2) return Math.max(...v) - Math.min(...v);
  if (k === 3) return yuv(top(v) / 5);
  if (k === 4) { const M = top(v) / 5; return 5 * M - (s.a + s.b + s.d + s.e); }
  return Math.abs(top([s.a, s.b, s.c, s.d]) - top([s.k1, s.k2, s.k3, s.k4]));
};
S["mat-9-cizgi-grafigi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 4) { let h = s.y1; for (let w = 2; w <= s.t; w++) h += s.g; return h; }
  const y = [s.y1, s.y2, s.y3, s.y4, s.y5, s.y6];
  if (k === 1) return Math.max(...y) - Math.min(...y);
  if (k === 2) { let en = -Infinity; for (let i = 1; i < 6; i++) en = Math.max(en, y[i] - y[i - 1]); return en; }
  if (k === 3) return yuv(top(y) / 6);
  return 6 * (top(y) / 6) - top(y.slice(0, 5));
};
module.exports = S;
