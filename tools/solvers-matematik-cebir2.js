// Matematik · AYT cebir (questions/matematik-cebir2.js) için bağımsız çözümler:
// karmaşık sayılar [gerçel, sanal] çiftleriyle çarpılır ve bölünür, i'nin kuvvetleri tekrar tekrar çarpılarak bulunur,
// polinom kalanları katsayı dizisiyle bölünerek, eşitsizlikler tam sayılar tek tek denenerek, parametreler taranarak hesaplanır.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 400; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-7) return p / q; } return v; };
const C = { carp: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], bol: (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }, us: (z, n) => { let r = [1, 0]; for (let i = 0; i < n; i++) r = C.carp(r, z); return r; }, mod: (z) => Math.hypot(z[0], z[1]) };
const I = [0, 1];
// katsayı dizisi (yüksek dereceden) ile polinom bölmesi: [bölüm, kalan]
const bol = (P, D) => { const p = P.slice(); const q = []; while (p.length >= D.length) { const c = p[0] / D[0]; q.push(c); for (let i = 0; i < D.length; i++) p[i] -= c * D[i]; p.shift(); } return [q, p]; };
const deger = (P, x) => P.reduce((t, c) => t * x + c, 0);
const say = (kosul) => { let n = 0; for (let x = -200; x <= 200; x++) if (kosul(x)) n++; return n; };

S["mat-ayt-karmasik-kuvvet"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const z = C.us(I, s.n1), w = C.us(I, s.n2); return kesir(s.k * z[0] + s.m * w[0]); }
  if (k === 2) { let n = 0; for (let e = s.L; e <= s.H; e++) { const z = C.us(I, e % 8 + 8); if (Math.abs(z[0]) < 1e-9 && Math.abs(z[1] + 1) < 1e-9) n++; } return n; }
  if (k === 3) return Math.round(C.us([1, 1], s.e)[0]);
  if (k === 4) { const z = C.carp([s.a, s.b], C.us(I, s.n)); return Math.round(z[0] + z[1]); }
  // x² + K2 = 0: kökler ±√K2 · i, karmaşık çarpımla
  const r = Math.sqrt(s.K2); return Math.round(C.carp([0, r], [0, -r])[0]);
};
S["mat-ayt-karmasik-islem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return C.carp([s.a, s.b], [s.c, s.d])[0];
  if (k === 2) return kesir(C.mod([s.a, -s.b]));
  if (k === 3) return C.carp([s.a, s.b], [s.a, -s.b])[0];
  if (k === 4) { const z = C.bol([s.A, s.B], [s.c, s.d]); return kesir(z[0] + z[1]); }
  return s.m * s.b - s.n * s.d;
};
S["mat-ayt-karmasik-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const a = (s.S2 + s.D) / 2, b = (s.S2 - s.D) / 2; return a * b; }
  if (k === 2) { const D = s.B * s.B - 4 * s.C; return kesir(Math.sqrt(-D) / 2); }
  if (k === 3) { for (let c = -500; c <= 500; c++) if (s.b * s.b - 4 * c < 0) return c; return NaN; }
  if (k === 4) { for (let a = -100; a <= 100; a += 0.5) if (Math.abs(a + C.mod([a, s.b]) - s.A) < 1e-9) return a; return NaN; }
  for (let a = -50; a <= 50; a++) { const z = C.carp([a, s.k], [1, 1]); if (z[1] === s.I) return z[0]; } return NaN;
};
S["mat-ayt-diskriminant"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let m = -10; m <= 200; m += 0.25) if (s.b * s.b - 4 * m === 0) return m; return NaN; }
  if (k === 2) { let en = NaN; for (let m = -500; m <= 500; m++) if (s.b * s.b - 4 * m > 0) en = m; return en; }
  if (k === 3) { // (x − r)(x − s) açılımının sabit terimi
    const P = [1, -s.r]; const Q = [1, -s.s]; return P[1] * Q[1]; }
  if (k === 4) { const D = s.P * s.P - 4 * s.Q; return kesir(Math.sqrt(D)); }
  let en = NaN; for (let m = -100; m <= 100; m++) { const c = m - s.k; if (c < 0 && s.b * s.b - 4 * c > 0) en = m; } return en;
};
S["mat-ayt-polinom-bolme"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { // kalan mx + n: iki koşuldan doğrusal sistem
    const m = (s.p - s.q) / (s.a - s.b), n = s.p - m * s.a; return kesir(m + n); }
  if (k === 2) { const [, R] = bol([s.a, s.b, s.c, s.d], [1, 0, 1]); return R[0] + R[1]; }
  if (k === 3) { for (let kk = -500; kk <= 500; kk++) if (deger([1, s.b, s.c, kk], s.r) === 0) return kk; return NaN; }
  if (k === 4) return kesir((s.Pk - s.R) / (s.k - s.r));
  return deger([s.a, s.b, s.c], s.k + 2 - 1);
};
S["mat-ayt-polinom-esitlik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return (s.a + 1) + (s.b - 2) + s.c;
  if (k === 2) { // derece: çarpımı açarak
    const P = [1].concat(Array(s.p).fill(1)), Q = [1].concat(Array(s.q).fill(1));
    let R = [1]; const carp = (A, B) => { const o = Array(A.length + B.length - 1).fill(0); A.forEach((x, i) => B.forEach((y, j) => (o[i + j] += x * y))); return o; };
    for (let i = 0; i < s.r; i++) R = carp(R, P); R = carp(R, Q); return R.length - 1; }
  if (k === 3) return s.a + s.b - s.c;
  if (k === 4) return s.p * s.q;
  return deger([s.a, s.b, s.c], 2);
};
S["mat-ayt-isaret-tablosu"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return say((x) => x !== s.b && ((x - s.a) * (x - s.c)) / ((x - s.b) * (x - s.b)) <= 0);
  if (k === 2) return say((x) => x !== s.b && (x - s.a) / (x - s.b) < 0);
  if (k === 3) return say((x) => !(x * x - s.P * x + s.Q > 0));
  if (k === 4) return say((x) => (x * x + s.k) * (x - s.a) * (x - s.b) <= 0);
  return say((x) => x * x - s.M < 0 && x - s.a >= 0);
};
module.exports = S;
