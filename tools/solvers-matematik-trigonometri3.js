// Matematik · AYT trigonometri (questions/matematik-trigonometri3.js) için bağımsız çözümler:
// açılar Math.asin, Math.acos ve Math.atan ile bulunur, sinüs, kosinüs ve tanjant doğrudan hesaplanır;
// sonuç en yakın sade kesre yuvarlanır.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 2000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-9) return p / q; } return v; };
const D = Math.PI / 180;
const tri = (i) => [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]][i - 1];

S["mat-ayt-trig-toplam-fark"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const [a1, , c1] = tri(s.u), [a2, , c2] = tri(s.v); return kesir(Math.sin(Math.asin(a1 / c1) + Math.asin(a2 / c2))); }
  if (k === 2) { const [, b1, c1] = tri(s.u), [, b2, c2] = tri(s.v); return kesir(Math.cos(Math.acos(b1 / c1) - Math.acos(b2 / c2))); }
  if (k === 3) return kesir(Math.tan(Math.atan(s.m) + Math.atan(s.n)));
  if (k === 4) return kesir(Math.sin(s.X * D) * Math.cos(s.Y * D) + Math.cos(s.X * D) * Math.sin(s.Y * D));
  return kesir((s.p / s.q + s.r / s.q) / 2);
};
S["mat-ayt-trig-iki-kat"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const [a, , c] = tri(s.u); return kesir(Math.sin(2 * Math.asin(a / c))); }
  if (k === 2) { const [, b, c] = tri(s.u); return kesir(Math.cos(2 * Math.acos(b / c))); }
  if (k === 3) return kesir(Math.tan(2 * Math.atan(s.m)));
  if (k === 4) { // sin x − cos x = 1/k olan bir x bulunur (√2 sin(x − 45°) = 1/k)
    const x = Math.asin(1 / (s.k * Math.SQRT2)) + Math.PI / 4; return kesir(Math.sin(2 * x)); }
  return kesir(Math.cos(s.A * D) ** 2 - Math.sin(s.A * D) ** 2);
};
module.exports = S;
