// Matematik · Analitik inceleme (questions/matematik-analitik.js) için bağımsız çözümler:
// uzaklığı Math.hypot ile ölçerek, bilinmeyen noktaları tam sayı ızgarasında arayarak, eğimi iki noktadan hesaplayarak.
"use strict";
const S = {};
const eq = (x, y) => Math.abs(x - y) < 1e-9;
const kesir = (v) => { for (let q = 1; q <= 5000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-12) return p / q; } return v; };
S["mat-tyt-iki-nokta-uzaklik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 3) return Math.hypot(s.c - s.a, s.d - s.b);
  if (k === 2) return Math.hypot(s.s * s.dx, s.dy);
  if (k === 4) { for (let m = s.a + 1; m <= s.a + 50; m++) if (eq(Math.hypot(m - s.a, s.d - s.b), s.h)) return m; return NaN; }
  return Math.hypot(s.c - s.a, 0);
};
S["mat-tyt-orta-nokta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { // M, A ve B'ye eşit uzaklıkta ve doğru parçası üzerinde olan nokta: ızgarada ara
    for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) if (eq(Math.hypot(x - s.a, y - s.b), Math.hypot(x - s.c, y - s.d)) && eq(Math.hypot(x - s.a, y - s.b) * 2, Math.hypot(s.c - s.a, s.d - s.b))) return x + y;
    return NaN; }
  if (k === 2) { for (let x = -40; x <= 40; x++) for (let y = -40; y <= 40; y++) if ((s.a + x) / 2 === s.mx && (s.b + y) / 2 === s.my) return x + y; return NaN; }
  if (k === 3) { const L = Math.hypot(s.c - s.a, s.d - s.b); for (let x = -40; x <= 40; x++) { const t = (x - s.a) / (s.c - s.a), y = s.b + t * (s.d - s.b); if (t > 0 && t < 1 && eq(Math.hypot(x - s.a, y - s.b) / (L - Math.hypot(x - s.a, y - s.b)), s.m / s.n)) return x; } return NaN; }
  if (k === 4) { const A = [s.a, s.b], B = [s.a + s.p, s.b + s.q], C = [s.a + s.p + s.r, s.b + s.q + s.s]; for (let x = -40; x <= 40; x++) for (let y = -40; y <= 40; y++) if (eq((A[0] + C[0]) / 2, (B[0] + x) / 2) && eq((A[1] + C[1]) / 2, (B[1] + y) / 2)) return x + y; return NaN; }
  return (s.a + s.c) / 2;
};
S["mat-tyt-dogru-egim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kesir((s.d - s.b) / (s.c - s.a));
  if (k === 2) { const y = (x) => (s.a * x + s.c) / s.b; return kesir(y(1) - y(0)); } // iki noktadan eğim
  if (k === 3) { for (let n = -100; n <= 100; n++) if (s.m * s.p + n === s.q) return n; return NaN; }
  if (k === 4) { for (let x = -50; x <= 50; x++) if (s.a * x + s.b === s.c * x + s.d) return x; return NaN; }
  return s.m * s.p + s.n;
};
module.exports = S;
