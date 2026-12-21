// Matematik · 11. sınıf açık uçlu yazılı soruları (questions/matematik-yazili11.js) için bağımsız çözümler:
// üstel modelde miktar periyot periyot çarpılarak ilerletilir (logaritma kullanılmaz); dik yamuk koordinatlarla
// kurulup alan ayakkabı bağı formülüyle, kenarlar uzaklıkla ölçülür.
"use strict";
const S = {};

const ilerlet = (s, k) => { let N = s.N0; for (let i = 0; i < k; i++) N *= s.r; return N; };
S["yazili-mat-ustel-model"] = { parts: {
  0: (s) => ilerlet(s, s.n),
  1: (s) => { const hedef = s.N0 * Math.pow(s.r, s.m); for (let k = 0; k < 100; k++) if (Math.abs(ilerlet(s, k) - hedef) < 1e-9 * hedef) return k; return NaN; },
  2: (s) => { const hedef = s.N0 * Math.pow(s.r, s.m); for (let k = 0; k < 100; k++) if (Math.abs(ilerlet(s, k) - hedef) < 1e-9 * hedef) return k * s.P; return NaN; },
  3: (s) => { for (let k = 1; k < 200; k++) { const N = ilerlet(s, k); if (s.r < 1 ? N < s.N0 / s.q : N > s.N0 * s.q) return k; } return NaN; },
} };

const yamuk = (s) => [[0, 0], [s.b, 0], [s.a, s.h], [0, s.h]];
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
S["yazili-mat-dik-yamuk"] = { parts: {
  0: (s) => { const P = yamuk(s); let t = 0; for (let i = 0; i < 4; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % 4]; t += x1 * y2 - x2 * y1; } return Math.abs(t) / 2; },
  1: (s) => { const P = yamuk(s); return Math.round(uz(P[1], P[2]) * 1e6) / 1e6; },
  2: (s) => { const P = yamuk(s); let t = 0; for (let i = 0; i < 4; i++) t += uz(P[i], P[(i + 1) % 4]); return Math.round(t * 1e6) / 1e6; },
} };
module.exports = S;
