// Matematik · 9. sınıf kareli alan ve EBOB döşeme (questions/matematik-9-izgara-ebob.js) için bağımsız çözümler:
// çokgen alanını köşe koordinatlarından ayakkabı bağı formülüyle, çevreyi kenar uzunluklarını toplayarak, EBOB ve EKOK'u
// adayları tek tek deneyerek hesaplar.
"use strict";
const S = {};
const alan = (P) => { let t = 0; for (let i = 0; i < P.length; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length]; t += x1 * y2 - x2 * y1; } return Math.abs(t) / 2; };
const cevre = (P) => P.reduce((t, p, i) => t + Math.hypot(P[(i + 1) % P.length][0] - p[0], P[(i + 1) % P.length][1] - p[1]), 0);
const L = (s) => [[0, 0], [s.w, 0], [s.w, s.h - s.v], [s.w - s.u, s.h - s.v], [s.w - s.u, s.h], [0, s.h]];
S["mat-9-izgara-alan"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return alan([[0, s.y1], [s.x2, 0], [s.w, s.h]]);
  if (kk === 2) return alan([[s.k, 0], [s.n, s.k], [s.n - s.k, s.n], [0, s.n - s.k]]);
  if (kk === 3) return alan([[0, 0], [s.b, 0], [s.s + s.a, s.h], [s.s, s.h]]);
  if (kk === 4) return alan(L(s));
  return Math.round(cevre(L(s)) * 1e6) / 1e6;
};
const ebob = (a, b) => { for (let d = Math.min(a, b); d >= 1; d--) if (a % d === 0 && b % d === 0) return d; return 1; };
const ekok = (a, b) => { for (let m = Math.max(a, b); ; m++) if (m % a === 0 && m % b === 0) return m; };
S["mat-9-ebob-doseme"] = (s) => {
  const kk = s.kurgu || 1, a = s.g * s.p, b = s.g * s.q, e = ebob(a, b);
  if (kk === 1) return (a / e) * (b / e);
  if (kk === 2) return e;
  if (kk === 3) return ekok(a, b);
  if (kk === 4) return (2 * (a + b)) / e;
  return a / e + b / e;
};
module.exports = S;
