// Matematik · doğru ile çember, eksenlerle üçgen, seri ve paralel sistemler (questions/matematik-11-dogru-cember-eksen-devre.js)
// için bağımsız çözümler: doğru üzerinde ince adımlarla yürüyüp merkeze en yakın noktayı ve çemberle kesişimleri bularak;
// eksen kesişimlerini ve köşeleri sayısal olarak bulup alanı köşe formülüyle ölçerek; her parçanın 100 eşit durumdan
// hangilerinde çalıştığını sayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e4) / 1e4;
// 3x + 4y = k doğrusunu parametreyle tara
const dogruTara = (a, b, k, fn) => { const n = Math.hypot(a, b), d = [-b / n, a / n], P0 = [(a * k) / (n * n), (b * k) / (n * n)]; for (let t = -200; t <= 200; t += 0.0005) fn([P0[0] + d[0] * t, P0[1] + d[1] * t]); };
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
// doğru üzerinde merkeze en yakın nokta: uzaklık t'ye göre dışbükey olduğundan üçe bölme araması
const enYakin = (a, b, k, M) => { const n = Math.hypot(a, b), d = [-b / n, a / n], P0 = [(a * k) / (n * n), (b * k) / (n * n)], F = (t) => uz([P0[0] + d[0] * t, P0[1] + d[1] * t], M); let lo = -1000, hi = 1000; for (let i = 0; i < 200; i++) { const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3; if (F(m1) < F(m2)) hi = m2; else lo = m1; } return F((lo + hi) / 2); };
S["mat-11-dogru-cember-konum"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(enYakin(3, 4, s.k, [s.a, s.b]));
  if (kk === 2) { let top = 0; for (let k = -300; k <= 300; k++) if (Math.abs(enYakin(3, 4, k, [s.a, s.b]) - s.r) < 1e-6) top += k; return top; }
  if (kk === 3) { const ic = []; let onceki = null; dogruTara(3, 4, s.k, (P) => { const iceri = uz(P, [s.a, s.b]) < s.r; if (onceki !== null && iceri !== onceki) ic.push(P); onceki = iceri; }); return ic.length === 2 ? yuv(uz(ic[0], ic[1])) : NaN; }
  if (kk === 4) { const xs = []; let onceki = null; for (let x = -100; x <= 100; x += 0.0005) { const iceri = uz([x, 0], [s.a, s.b]) < s.r; if (onceki !== null && iceri !== onceki) xs.push(x); onceki = iceri; } return xs.length === 2 ? yuv(xs[1] - xs[0]) : NaN; }
  return yuv(uz([s.px, s.py], [s.a, s.b]) - s.r);
};
const alan = (pts) => { let t = 0; for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; t += x1 * y2 - x2 * y1; } return Math.abs(t) / 2; };
S["mat-11-dogru-eksen-ucgen"] = (s) => {
  const kk = s.kurgu || 1;
  // ax + by = c'nin eksen kesişimleri
  const kes = (a, b, c) => [[c / a, 0], [0, c / b]];
  if (kk === 1) { const [A, B] = kes(1 / s.p, 1 / s.q, 1); return yuv(alan([[0, 0], A, B])); }
  if (kk === 2) { const [A, B] = kes(s.a, s.b, s.c); return yuv(alan([[0, 0], A, B])); }
  if (kk === 3) { for (let m = 1; m <= 200; m++) if (Math.abs(alan([[0, 0], [m, 0], [0, s.n]]) - s.S) < 1e-9) return m; return NaN; }
  if (kk === 4) { const [A, B] = kes(4, 3, s.c); return yuv(uz([0, 0], A) + uz(A, B) + uz(B, [0, 0])); }
  let xI = NaN; for (let x = 0; x <= 50; x += 0.0005) if (Math.abs(s.m1 * x + s.n1 - (-s.m2 * x + s.n2)) < 1e-3) { xI = x; break; }
  return yuv(alan([[0, s.n1], [0, s.n2], [xI, s.m1 * xI + s.n1]]));
};
// her parça 100 eşit durumdan p tanesinde çalışır; tüm birleşimleri say
const say = (ps, sistem) => { let iyi = 0, top = 0; const rec = (i, dur) => { if (i === ps.length) { top++; if (sistem(dur)) iyi++; return; } for (let u = 0; u < 100; u++) rec(i + 1, [...dur, u < ps[i]]); }; rec(0, []); return (iyi / top) * 100; };
S["mat-11-devre-olasilik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(say([s.pA, s.pB], ([a, b]) => a && b));
  if (kk === 2) return yuv(say([s.pA, s.pB], ([a, b]) => a || b));
  if (kk === 3) return yuv(say([s.pA, s.pB], ([a, b]) => a !== b));
  if (kk === 4) return yuv(say([s.pA, s.pB, s.pC], ([a, b, c]) => a && b && c));
  return yuv(say([s.pA, s.pB, s.pC], ([a, b, c]) => (a && b) || c));
};
module.exports = S;
