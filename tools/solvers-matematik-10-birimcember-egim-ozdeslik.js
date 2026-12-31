// Matematik · 10. sınıf birim çember, eğim ve özdeşlik (questions/matematik-10-birimcember-egim-ozdeslik.js) için
// bağımsız çözümler: noktaları Math.cos/Math.sin ile gerçekten döndürür, açıları atan ile bulur ve ifadeleri
// açının kendisinden sayısal olarak hesaplar; kalıptaki özel değer tablosuna (1/2, √3/2) dayanmaz.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e6) / 1e6;
const rad = (d) => (d * Math.PI) / 180;
const UC = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
S["mat-10-birim-cember-yukseklik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const th = [30, 150, 210, 330][s.j - 1]; return r(s.H + 2 * s.i * Math.sin(rad(th))); }
  if (k === 2) { const [a, , c] = UC[s.j - 1], C = c * s.m, A = a * s.m; const th = Math.PI - Math.acos(A / C); return r(C * Math.sin(th)); }
  if (k === 3) { const mm = [10, 20, 40, 50][s.j - 1], L = 2 * s.i; const aci = rad(90 - 6 * mm); return r(s.H + L * Math.sin(aci)); }
  if (k === 4) { const th = [30, 150, 210, 330][s.j - 1], R = 2 * s.i; const P = [R * Math.cos(rad(th)), R * Math.sin(rad(th))]; return r(Math.abs(R * P[1] - 0 * P[0]) / 2); }
  const L = 2 * s.i; return r(Math.min(...[90, 210, 330].map((a) => s.H + L * Math.sin(rad(a)))));
};
S["mat-10-egim-tanjant"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r(100 * Math.tan(Math.atan2(s.h, 50 * s.d)));
  if (k === 2) return r(50 * s.i * Math.tan(Math.atan(s.p / 100)));
  if (k === 3) { const [a, b] = UC[s.j - 1]; const W = 2 * b * s.m; return r((W / 2) * Math.tan(Math.atan2(a, b))); }
  if (k === 4) { const [a, b, c] = UC[s.j - 1]; return r(c * s.m * Math.sin(Math.atan2(a, b))); }
  const p = [5, 6, 8, 10, 12][s.j - 1]; for (let x = 1; x <= 100000; x++) if (s.h / x <= p / 100 + 1e-12) return x; return NaN;
};
S["mat-10-ozdeslik-deger"] = (s) => {
  const k = s.kurgu || 1, [a, b, c] = UC[s.j - 1];
  if (k === 1) { const t = Math.atan2(a, b); return r(c * (Math.sin(t) + Math.cos(t))); }
  if (k === 2) { const t = Math.asin(a / c); return r(a * b * (Math.tan(t) + 1 / Math.tan(t))); }
  if (k === 3) { const t = Math.acos(b / c); return r((c * (1 - Math.cos(t) ** 2)) / Math.sin(t)); }
  if (k === 4) { const t = Math.atan2(a, b); return r((c * Math.sin(t) * c * Math.cos(t)) / 2); }
  const t = Math.atan2(a, b), P = (a + b + c) * s.m; return r(P / (Math.sin(t) + Math.cos(t) + 1));
};
module.exports = S;
