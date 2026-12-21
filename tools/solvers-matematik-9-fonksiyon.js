// Matematik · 9. sınıf fonksiyon grafikleri ve geometrik olasılık (questions/matematik-9-fonksiyon.js) için bağımsız çözümler:
// doğruyu iki noktasından kurarak, mutlak değer fonksiyonunu tam sayılarda ve ince adımlarla tarayarak, bölgeleri ince ızgarada sayarak.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 100000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-9) return p / q; } return v; };
const yuv = (v) => Math.round(v * 1e9) / 1e9;
const dogru = (P, Q) => (x) => P[1] + ((Q[1] - P[1]) / (Q[0] - P[0])) * (x - P[0]);
S["mat-9-dogrusal-grafik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(dogru([-s.a, 0], [0, s.b])(s.a * s.t));
  if (k === 2) { const f = dogru([-s.a, 0], [0, s.b]); return yuv(f(1) - f(0)); }
  if (k === 3) { const A = [-s.a, 0], B = [0, s.b]; return Math.abs(A[0] * B[1] - B[0] * A[1]) / 2; }
  if (k === 4) { const f = dogru([-s.a, 0], [0, s.b]); for (let x = -50; x <= 50; x += 0.5) if (Math.abs(f(x) - (s.b + s.m * s.s)) < 1e-9) return x; return NaN; }
  return yuv(dogru([0, s.n], [s.d, s.n + s.m * s.d])(s.D));
};
S["mat-9-mutlak-grafik"] = (s) => {
  const k = s.kurgu || 1;
  const f = (x) => Math.abs(x - s.h) - s.k;
  if (k === 1) { const kok = []; for (let x = -60; x <= 60; x += 0.5) if (f(x) === 0) kok.push(x); return kok[kok.length - 1] - kok[0]; }
  if (k === 2) { let a = 0; const d = 0.001; for (let x = -30; x < 30; x += d) { const y = f(x + d / 2); if (y < 0) a += -y * d; } return Math.round(a * 100) / 100; }
  if (k === 3) return f(s.h + s.u) + f(s.h - s.u);
  if (k === 4) { let n = 0; for (let x = -60; x <= 60; x++) if (f(x) < 0) n++; return n; }
  for (let a = 0.5; a <= 20; a += 0.5) if (a * Math.abs(0 - s.h) + s.c === s.a * s.h + s.c) return a; return NaN;
};
S["mat-9-geometrik-olasilik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 2) return kesir((s.q - s.p) / s.L);
  if (k === 5) return kesir(s.k / (s.n * s.m));
  const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
  const kare = (a) => [[-a / 2, -a / 2], [a / 2, -a / 2], [a / 2, a / 2], [-a / 2, a / 2]];
  if (k === 1) return kesir(alan(kare(s.t)) / alan(kare(s.s)));
  if (k === 3) return kesir(alan([[0, 0], [s.p, 0], [0, s.q]]) / alan([[0, 0], [s.w, 0], [s.w, s.h], [0, s.h]]));
  // halka: dairesel şeritlerin alanlarını topla (2πρ dρ, orta nokta kuralı bu integrali tam verir)
  const daire = (r) => { let t = 0; const n = 1000; for (let i = 0; i < n; i++) t += 2 * Math.PI * ((i + 0.5) * r / n) * (r / n); return t; };
  return kesir((daire(s.R) - daire(s.r)) / daire(s.R));
};
module.exports = S;
