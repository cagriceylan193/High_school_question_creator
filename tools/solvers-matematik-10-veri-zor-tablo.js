// Matematik · 10. sınıf zor veri (questions/matematik-10-veri-zor-tablo.js) için bağımsız çözümler: iki yönlü
// tabloyu hücre hücre kurar, satır ve sütun toplamlarını sayar; eşitlik ve fark koşullarını deneme yoluyla
// (bütün olası hücre değerlerini tarayarak) çözer.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e12) / 1e12;
const tablo = (N, a, b, c) => { const A = Math.round((N * a) / 100), B = N - A, ya = Math.round((A * b) / 100), yb = Math.round((B * c) / 100); return { A, B, ya, na: A - ya, yb, nb: B - yb }; };
S["mat-10-yuzdeden-tablo"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 4) { for (let c = 0; c <= 100; c++) if (Math.abs(s.a * s.b + (100 - s.a) * c - 100 * s.g) < 1e-9) return c; return NaN; }
  if (k === 5) { for (let A = 0; A <= s.N; A++) if (Math.abs(A * s.b - (s.N - A) * s.c) < 1e-9) return A; return NaN; }
  const t = tablo(s.N, s.a, s.b, s.c);
  if (k === 1) return t.ya + t.yb;
  if (k === 2) return r(t.ya / (t.ya + t.yb));
  return t.nb;
};
S["mat-10-iliski-guc"] = (s) => {
  const k = s.kurgu || 1, yz = (x, T) => (100 * x) / T;
  if (k === 1) return Math.max(Math.abs(yz(s.a1, 50) - yz(s.a2, 50)), Math.abs(yz(s.b1, 50) - yz(s.b2, 50)));
  if (k === 2) { const P = [yz(s.x1, s.T1), yz(s.x2, s.T2), yz(s.x3, s.T3)]; return r(Math.max(...P) - Math.min(...P)); }
  if (k === 3) return r(yz(s.x1, s.T1) / yz(s.x2, 50));
  if (k === 4) { const g1 = (s.P * s.g) / 100, g2 = (s.Q * s.h) / 100; return r((100 * g1) / (g1 + g2)); }
  for (let a = 0; a <= 50; a++) { const b = s.E - a; if (b >= 0 && b <= 25 && Math.abs(yz(a, 50) - yz(b, 25) - s.dd) < 1e-9) return a; }
  return NaN;
};
S["mat-10-yigili-sutun"] = (s) => {
  const k = s.kurgu || 1, ev = (T, p) => (T * p) / 100;
  if (k === 4) return r(Math.max(s.c1 / s.T1, s.c2 / s.T2, s.c3 / s.T3));
  const e = [ev(s.T1, s.p1), ev(s.T2, s.p2), ev(s.T3, s.p3)];
  if (k === 1) return r(e[0] + e[1] + e[2]);
  if (k === 2) return r(e[0] / (e[0] + e[1] + e[2]));
  if (k === 3) { const h = [s.T1 - e[0], s.T2 - e[1], s.T3 - e[2]]; return r(Math.max(...h) - Math.min(...h)); }
  return r((e[0] + s.y) / (s.T1 + s.y));
};
module.exports = S;
