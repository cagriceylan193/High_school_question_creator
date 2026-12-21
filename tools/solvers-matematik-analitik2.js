// Matematik · AYT analitik geometri (questions/matematik-analitik2.js) için bağımsız çözümler:
// doğrular iki noktadan kurulup eksenlerle kesiştirilir, uzaklıklar doğru üzerindeki en yakın noktanın Math.hypot ile
// ölçülmesiyle, çember merkezi ve yarıçapı denklemdeki noktalardan, dönüşümler matris çarpımıyla hesaplanır.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 2000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-7) return p / q; } return v; };
const NV = (u) => [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]][u - 1];
// (x0, y0) noktasının Ax + By + C = 0 doğrusuna uzaklığı: dik izdüşüm noktası bulunup Math.hypot ile ölçülür
const uzak = (A, B, C, x0, y0) => { const t = (A * x0 + B * y0 + C) / (A * A + B * B); return Math.hypot(t * A, t * B); };
// iki noktadan geçen doğrunun x = X'teki değeri
const dogru = (x1, y1, x2, y2) => (X) => y1 + ((y2 - y1) / (x2 - x1)) * (X - x1);
const yansit = (P, M) => [M[0][0] * P[0] + M[0][1] * P[1], M[1][0] * P[0] + M[1][1] * P[1]];

S["mat-ayt-dogru-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kesir(dogru(s.x1, s.y1, s.x2, s.y2)(0));
  if (k === 2) { const xk = s.P / s.q, yk = s.P / s.p; return kesir((xk * yk) / 2); }
  if (k === 3) { const m2 = -1 / s.m; return kesir(dogru(s.x0, s.y0, s.x0 + 1, s.y0 + m2)(0)); }
  if (k === 4) { for (let kk = -50; kk <= 50; kk++) if (kk - s.p === s.m) return kk; return NaN; }
  const f = dogru(s.x0, s.y0, s.x0 + 1, s.y0 + s.m); return kesir(s.x0 - f(s.x0) / s.m);
};
S["mat-ayt-nokta-dogru-uzaklik"] = (s) => {
  const k = s.kurgu || 1; const [A, B] = NV(s.u);
  if (k === 1) return kesir(uzak(A, B, s.C, s.x0, s.y0));
  if (k === 2) { // ikinci doğru üzerinden bir nokta alınıp birinciye uzaklığı ölçülür
    const px = B === 0 ? -s.C2 / A : 0, py = B === 0 ? 0 : -s.C2 / B; return kesir(uzak(A, B, s.C1, px, py)); }
  if (k === 3) return kesir(uzak(A, B, s.C, 0, 0));
  if (k === 4) return kesir(uzak(A, B, s.C, s.x0, s.y0));
  for (let c = 1; c <= 500; c++) if (Math.abs(uzak(A, B, c, s.x0, s.y0) - s.t) < 1e-9) return c; return NaN;
};
S["mat-ayt-cember-denklem"] = (s) => {
  const k = s.kurgu || 1;
  const merkez = (D, E) => [-D / 2, -E / 2];
  if (k === 1) { const [a, b] = merkez(s.D, s.E); return kesir(Math.sqrt(a * a + b * b - s.F)); }
  if (k === 2) { const [a, b] = merkez(s.D, s.E); return a + b; }
  if (k === 3) return kesir(Math.hypot(s.X1 - s.a, s.Y1 - s.b));
  if (k === 4) { const r = Math.abs(s.b); return s.a * s.a + s.b * s.b - r * r; }
  let t = 0; for (let kk = -60; kk <= 60; kk++) if ((kk - s.a) ** 2 + (s.Y0 - s.b) ** 2 === s.R2) t += kk; return t;
};
S["mat-ayt-donusum"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const P = yansit([s.a + s.p, s.b + s.q], [[1, 0], [0, -1]]); return P[0] + P[1]; }
  if (k === 2) { let P = yansit([s.a, s.b], [[-1, 0], [0, -1]]); P = yansit(P, [[-1, 0], [0, 1]]); return P[0] * P[1]; }
  if (k === 3) { const P = yansit([s.a, s.b], [[0, 1], [1, 0]]); return P[0] + s.p; }
  if (k === 4) { const P = yansit([s.a, s.b], [[0, -1], [1, 0]]); return P[0] - P[1]; }
  return s.k + (s.k - s.a);
};
module.exports = S;
