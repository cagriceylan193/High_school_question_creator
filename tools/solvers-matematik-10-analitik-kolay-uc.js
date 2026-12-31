// Matematik · 10. sınıf kolay analitik (questions/matematik-10-analitik-kolay-uc.js) için bağımsız çözümler:
// uzaklıkları koordinatlardan hesaplar, eğimi iki noktadan bulur, bölen noktaları doğru parçasında adım adım ilerleyerek bulur.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const uz = (a, b) => r(Math.hypot(b[0] - a[0], b[1] - a[1]));
const UC = (s) => [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]][s.jo - 1];
S["mat-10-uzaklik-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const [p, q] = UC(s); return uz([s.x1, s.y1], [s.x1 + p * s.k, s.y1 + q * s.k]); }
  if (k === 2) { const M = [(s.x1 + s.x2) / 2, (s.y1 + s.y2) / 2]; return M[0] + M[1]; }
  if (k === 3) { const [p, , rr] = UC(s); for (let t = s.b + 1; t <= 200; t++) if (Math.abs(uz([s.a, s.b], [s.a + p * s.k, t]) - rr * s.k) < 1e-9) return t; return NaN; }
  if (k === 4) { const [p, q] = UC(s), A = [s.x1, s.y1], B = [s.x1 + p * s.k, s.y1], C = [s.x1, s.y1 + q * s.k]; return r(uz(A, B) + uz(B, C) + uz(C, A)); }
  return uz([s.a, s.b], [s.a, -s.b]);
};
S["mat-10-egim-kolay"] = (s) => {
  const k = s.kurgu || 1, eg = (a, b) => r((b[1] - a[1]) / (b[0] - a[0]));
  if (k === 1) return eg([s.x1, s.y1], [s.x1 + s.d, s.y1 + s.m * s.d]);
  if (k === 2) return eg([-s.p, 0], [0, s.c]);
  if (k === 3) { for (let t = -100; t <= 100; t++) if (eg([s.a, s.b], [s.a + s.d, t]) === 1) return t; return NaN; }
  if (k === 4) { for (let t = -100; t <= 100; t++) if (eg([s.p, s.q], [s.p + 2, t]) === s.m) return t; return NaN; }
  const m = eg([0, 0], [2, 2 * s.m]); for (let t = 1; t <= 100; t++) if (eg([0, 0], [t, s.kk * s.m]) === m) return t; return NaN;
};
S["mat-10-bolen-nokta-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const A = [s.x1, s.y1], B = [s.x1 + 3 * s.u, s.y1 + 3 * s.w], P = [A[0] + (B[0] - A[0]) / 3, A[1] + (B[1] - A[1]) / 3]; return r(2 * (P[0] + P[1])); }
  if (k === 2) { for (let b = -100; b <= 100; b++) if ((s.x1 + b) / 2 === s.mx) return b; return NaN; }
  if (k === 3) { const bx = s.x1 + 3 * s.u, adim = (bx - s.x1) / 3; return r(s.x1 + adim + s.x1 + 2 * adim); }
  if (k === 4) { const py = s.y1 + s.m * s.w, parca = (py - s.y1) / s.m; return r(py + s.n * parca); }
  const by = s.y1 + 5 * s.w; return r(s.y1 + (2 / 5) * (by - s.y1));
};
module.exports = S;
