// Matematik · questions/matematik-10-cebir-yargi-acik.js için bağımsız çözümler: kökler tarama/ikiye bölme ile bulunur,
// eşitsizlik çözümleri tam sayılar tek tek denenerek, uç değerler taranarak hesaplanır.
"use strict";
const S = {};
const say = (lo, hi, fn) => { const r = []; for (let x = lo; x <= hi; x++) if (fn(x)) r.push(x); return r; };
const uc = (g, max, lo = -50, hi = 50) => { let m = max ? -Infinity : Infinity; for (let i = lo * 100; i <= hi * 100; i++) { const y = g(i / 100); m = max ? Math.max(m, y) : Math.min(m, y); } return m; };
const ikiye = (g, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (g(lo) * g(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
// ax²+bx+c kökleri: tepenin iki yanında ikiye bölme (Δ formülü kullanılmaz)
const kokler = (a, b, c) => {
  const g = (x) => a * x * x + b * x + c, t = -b / (2 * a), y = g(t);
  if (Math.abs(y) < 1e-9) return [t];
  if (y * a > 0) return [];
  return [ikiye(g, -1000, t), ikiye(g, t, 1000)];
};
const eq = (a, b) => Math.abs(a - b) < 1e-5;

S["mat-10-ikinci-derece-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = kokler(1, -2 * s.p, s.cA), B = kokler(1, -2 * s.q, s.cB), C = kokler(2, s.m, s.nC);
    return [A.length === 2, B.length === 1, C.length === 0];
  }
  if (k === 2) {
    const [x, y] = kokler(s.a, s.b, s.c);
    return [eq(x + y, s.s1 ? -s.b / s.a : s.b / s.a), eq(x * y, s.s2 ? s.c / s.a : -s.c / s.a), eq(1 / x + 1 / y, s.s3 ? -s.b / s.c : -s.c / s.b)];
  }
  if (k === 3) {
    const [x, y] = kokler(1, -s.S, s.P), buyuk = Math.abs(x) > Math.abs(y) ? x : y;
    return [s.s1 ? x * y > 0 : x * y < 0, s.s2 ? buyuk > 0 : buyuk < 0, eq(x * x + y * y, s.S * s.S - 2 * s.P * (2 * s.s3 - 1))];
  }
  if (k === 4) {
    const h = (x) => (x - s.p) * (x + s.q), r = kokler(1, s.q - s.p, -s.p * s.q);
    const ic = []; for (let x = -s.q + 0.05; x < s.p; x += 0.05) ic.push(h(x));
    return [eq(r[0] + r[1], s.s1 ? s.p - s.q : s.q - s.p), eq(h(s.p + s.m + 1 - s.s2), s.Kk), ic.every((y) => (s.s3 ? y < 0 : y > 0))];
  }
  // model: alan = dikdörtgen − kare; kısa kenar tarayarak bulunur
  const alan = (x) => x * (x + s.d) - s.e * s.e, x = say(1, 100, (t) => alan(t) === s.A)[0];
  const p = x * x + s.d * x - (s.s1 ? s.A + s.e * s.e : s.A - s.e * s.e);
  const r = kokler(1, s.d, -(s.A + s.e * s.e)).filter((t) => t > s.e).length;
  const cevre = [[0, 0], [x + s.d - s.e, 0], [x + s.d - s.e, s.e], [x + s.d, s.e], [x + s.d, x], [0, x]].reduce((t, q, i, a) => t + Math.hypot(q[0] - a[(i + 1) % 6][0], q[1] - a[(i + 1) % 6][1]), 0);
  return [p === 0, s.s2 ? r === 1 : r === 2, eq(cevre, 4 * x + 2 * s.d - (1 - s.s3) * 2 * s.e)];
} };

const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const K = (x) => -x * x + 2 * s.v * x - s.r1 * (s.r1 + 2 * s.w), n = (fn) => say(-100, 100, fn).length;
    return [() => n((x) => K(x) > 0), () => uc(K, true), () => n((x) => K(x) >= s.w * s.w - s.j * s.j), () => n((x) => K(x) - (s.w * s.w - s.u * s.u) > 0)];
  }
  if (k === 2) {
    const A = (x) => (s.a + x) * (s.b + x), lo = (s.a + s.x1) * (s.b + s.x1), hi = (s.a + s.x2) * (s.b + s.x2);
    const iyi = say(1, 100, (x) => A(x) >= lo && A(x) <= hi);
    return [() => iyi[0], () => iyi[iyi.length - 1], () => iyi.length, () => { const x = iyi[0]; return (s.a + x + s.b + x + s.a + x + s.b + x) * s.fz; }];
  }
  if (k === 3) {
    const h = (t) => -5 * t * t + 10 * s.V * t, ust = say(0, 2000, (i) => h(i / 100) >= s.H - 1e-9).map((i) => i / 100);
    const hava = say(1, 3000, (i) => h(i / 100) > 1e-9).length / 100 + 0.01;
    return [() => uc(h, true), () => ust[0], () => ust[ust.length - 1] - ust[0], () => (ust[ust.length - 1] - ust[0]) / hava];
  }
  if (k === 4) {
    const A = (x) => x * ((4 * s.m - 2 * x) / 2), iyi = say(1, 2 * s.m - 1, (x) => A(x) >= s.m * s.m - s.u * s.u);
    return [() => iyi[0], () => iyi.length, () => uc(A, true, 0, 2 * s.m), () => uc(A, true, 0, 2 * s.m) * s.fz];
  }
  const T = (t) => t * t - 2 * s.v * t + s.v * s.v - s.w * s.w;
  const sure = (fn) => say(0, 200 * s.v, (i) => fn(T((i + 0.5) / 100))).length / 100;
  return [() => uc(T, false, 0, 2 * s.v), () => sure((y) => y < 0), () => sure((y) => y <= -(s.w * s.w - s.u * s.u)), () => sure((y) => y < 0) * s.fz];
};
S["yazili-mat-10-esitsizlik-model"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };

S["mat-10-esitsizlik-kolay"] = (s) => {
  const k = s.kurgu || 1, hep = (fn) => say(-200, 200, fn);
  if (k === 1) return hep((x) => (x - s.a) * (x - s.b) < 0).reduce((t, x) => t + x, 0);
  if (k === 2) return hep((x) => (x - s.a) * (x + s.b) <= 0).length;
  if (k === 3) return hep((x) => x > 0 && x * x < s.k * x).length;
  if (k === 4) return hep((x) => x !== s.b && (x - s.a) / (x - s.b) <= 0).length;
  return hep((x) => (x + s.p) * (s.q - x) > 0).length;
};
module.exports = S;
