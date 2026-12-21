// Matematik · 10. sınıf analitik kalıpları (questions/matematik-10-analitik.js) için bağımsız çözümler:
// bölen nokta vektörle ilerletilerek, doğrular iki noktadan kurulup kesişimler 2 × 2 sistemle (Cramer) çözülerek,
// diklik ve paralellik yön vektörlerinin iç ve dış çarpımıyla denenerek bulunur.
"use strict";
const S = {};
const tara = (f, a = -100, b = 100, h = 1) => { for (let x = a; x <= b + 1e-9; x += h) { const r = Math.round(x * 1000) / 1000; if (f(r)) return r; } return NaN; };
// a1 x + b1 y = c1, a2 x + b2 y = c2
const cramer = (a1, b1, c1, a2, b2, c2) => { const D = a1 * b2 - a2 * b1; return [(c1 * b2 - c2 * b1) / D, (a1 * c2 - a2 * c1) / D]; };
S["mat-10-bolen-nokta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 2) { const A = [s.x1, s.y1], B = [s.x1 + (s.m + s.n) * s.u, s.y1 + (s.m + s.n) * s.w], t = s.m / (s.m + s.n), P = [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]; return k === 1 ? P[0] : P[1]; }
  if (k === 3) { const M = [s.x1 + s.u, s.y1 + s.w], B = [2 * M[0] - s.x1, 2 * M[1] - s.y1]; return B[0] + B[1]; }
  if (k === 4) return (s.x1 + s.x2 + s.x3) / 3;
  return tara((bx) => Math.abs((s.x1 + s.u - s.x1) * 3 - (bx - s.x1)) < 1e-9);
};
S["mat-10-dogru-paralel-dik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const [x0, y0] = cramer(1 / s.m, 1, s.q + s.p / s.m, 0, 1, 0); return tara((c) => Math.abs(s.q - ((-1 / s.m) * s.p + c)) < 1e-9, -100, 100, 0.5); }
  if (k === 2) return tara((a) => Math.abs(a * s.b - 2 * 4) < 1e-9, -50, 50, 0.5);
  if (k === 3) return tara((kk) => Math.abs(kk * s.a2 + s.b1 * s.b2) < 1e-9, -50, 50, 0.5);
  if (k === 4) { const AB = [s.dx, s.dy]; return tara((kk) => Math.abs(AB[0] * (kk - s.ax) + AB[1] * (s.cy - s.ay)) < 1e-9); }
  return s.q + s.m * (s.r - s.p);
};
S["mat-10-dogru-kesisim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return cramer(-s.a, 1, s.b, -s.c, 1, s.d)[0];
  if (k === 2) return cramer(-s.a, 1, s.b, -s.c, 1, s.d)[1];
  if (k === 3) { const X = tara((x) => x / s.p === 1, 0, 100), Y = tara((y) => y / s.q === 1, 0, 100); return (X * Y) / 2; }
  if (k === 4) { const b1 = s.v0 - s.a * s.u, [x0, y0] = cramer(-s.a, 1, b1, 0, 1, s.v0); return (y0 - s.c) / x0; }
  const b1 = -s.a * s.r1, b2 = -s.c * s.r2; return Math.abs(-b2 / s.c - -b1 / s.a);
};
module.exports = S;
