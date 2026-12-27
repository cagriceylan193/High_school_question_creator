// Matematik · questions/matematik-10-trig-fonksiyon-acik.js için bağımsız çözümler: açılar Math.atan/asin ile kurulup
// noktalar koordinatta ölçülür; grafik okuma kalıplarında fonksiyon kurulup kökler, tepe, değerler taranır.
"use strict";
const S = {};
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const ikiye = (g, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (g(lo) * g(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
const nokta = (L, a) => [L * Math.cos(a), L * Math.sin(a)];

const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [0, 0], B = [s.b * s.k, 0], C = [s.b * s.k, s.a * s.k], al = Math.atan2(C[1], C[0]);
    const boy = uz(A, C);
    return [() => boy, () => Math.sin(al), () => 100 * Math.tan(al), () => boy * s.g, B];
  }
  if (k === 2) {
    const h = nokta(8 * s.k, Math.PI / 6)[1], be = Math.asin(4 / 5), t2 = h / Math.sin(be);
    return [() => h, () => t2, () => h / Math.tan(be), () => (8 * s.k + t2) * s.fz];
  }
  if (k === 3) {
    const al = Math.atan(3 / 4), yar = 4 * s.k, tepe = [yar, yar * Math.tan(al)], egik = uz([0, 0], tepe);
    return [() => tepe[1], () => egik, () => 2 * egik * s.boy, () => 2 * egik * s.boy * s.fz];
  }
  if (k === 4) {
    const al = Math.atan(1 / s.n), yol = s.h / Math.tan(al);
    return [() => yol, () => yol / s.v, () => s.v * Math.tan(al), () => (s.h - 0.75 * s.h) / Math.tan(al)];
  }
  const al = Math.acos(7 / 25), L = 25 * s.k, [ay, h] = nokta(L, al);
  return [() => ay, () => h, () => ay - h / 4, () => (L / 10) * s.fz];
};
S["yazili-mat-10-trig-kule"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };

S["mat-10-trig-oran-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return Math.tan(Math.atan2(s.p, s.q));
  if (k === 2) return 1 / Math.tan(Math.atan2(s.b, s.a));
  if (k === 3) { const al = Math.asin(s.p / s.q); return Math.sin(al) + Math.cos(Math.PI / 2 - al); }
  if (k === 4) { // köşegen uçları koordinatta: A(-a,0), B(0,-b)
    const A = [-s.a, 0], B = [0, -s.b], C = [s.a, 0], u = [C[0] - A[0], C[1] - A[1]], v = [B[0] - A[0], B[1] - A[1]];
    const al = Math.acos((u[0] * v[0] + u[1] * v[1]) / (uz(A, C) * uz(A, B)));
    return Math.tan(al);
  }
  const h = Math.sqrt(s.c * s.c - s.a * s.a), A = [0, h], B = [-s.a, 0];
  return (B[0] * -1) / uz(A, B);
};

S["mat-10-fonksiyon-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const h = s.n / 2, m = s.r + h, g = (x) => s.sa * (4 / (h * h)) * ((x - m) * (x - m) - h * h);
    return ikiye(g, m - h - 0.7, m - 0.1) * ikiye(g, m + 0.1, m + h + 0.7);
  }
  if (k === 2) { let en = -Infinity; for (let i = -1000; i <= 2000; i++) { const x = i / 200; en = Math.max(en, s.k - (x - s.h) ** 2); } return en; }
  if (k === 3) { // tanım kümesinin en küçük elemanı ve oradaki değer
    let x0 = 0; while (Number.isNaN(Math.sqrt(x0 - s.a))) x0++;
    return x0 + (Math.sqrt(x0 - s.a) + s.b);
  }
  if (k === 4) { // büyük |x| için yatay, patlama noktası için düşey asimptot
    const F = (x) => s.b + s.c / (x - s.a); let ya = 0; for (let x = 0; x <= 20; x += 1) if (!Number.isFinite(F(x))) ya = x;
    return ya * Math.round(F(1e9));
  }
  const f = (x) => s.a * x + s.c;
  return ikiye((x) => f(x) - s.k, -100, 100);
};
module.exports = S;
