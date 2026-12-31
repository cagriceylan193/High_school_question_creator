// Matematik · 10. sınıf kolay trigonometri (questions/matematik-10-trig-kolay.js) için bağımsız çözümler: açıyı
// verilen orandan Math.asin/acos/atan ile bulur, kenarları ve ifadeleri Math.sin/cos/tan ile sayısal hesaplar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e12) / 1e12;
const rad = (d) => (d * Math.PI) / 180;
const UC = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
S["mat-10-trig-kenar-kolay"] = (s) => {
  const k = s.kurgu || 1, [a, b, c] = UC[s.j - 1];
  if (k === 1) return r(c * s.m * Math.sin(Math.asin(a / c)));
  if (k === 2) return r(c * s.m * Math.cos(Math.acos(b / c)));
  if (k === 3) return r(b * s.m * Math.tan(Math.atan(a / b)));
  if (k === 4) return r(c * s.m * Math.cos(Math.acos(b / c)));
  return r((a * s.m) / Math.sin(Math.asin(a / c)));
};
S["mat-10-ozel-aci-deger"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r(s.a * Math.sin(rad(30)) + s.b * Math.cos(rad(60)));
  if (k === 2) return r(s.a * Math.tan(rad(45)) + s.b);
  if (k === 3) return r(s.k * (Math.sin(rad(s.t)) ** 2 + Math.cos(rad(s.t)) ** 2));
  if (k === 4) return r(s.a * Math.cos(0) + s.b * Math.sin(rad(90)));
  return r((s.a * Math.sin(rad(30))) / (s.b * Math.cos(rad(60))));
};
S["mat-10-birim-cember-koordinat"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 3) return r(2 * s.k * Math.cos(rad(60)));
  if (k === 5) return r(s.R * Math.sin(rad(90)) - s.R * Math.sin(rad(270)));
  const [a, b, c] = UC[s.j - 1];
  if (k === 1) { const t = Math.acos(a / c); return r(Math.tan(t)); }
  if (k === 2) { const t = Math.acos(a / c); return r(Math.sin(t)); }
  const t = Math.asin(b / c); return r(Math.cos(t));
};
module.exports = S;
