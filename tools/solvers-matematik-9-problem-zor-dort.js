// Matematik · 9. sınıf zor problemler (questions/matematik-9-problem-zor-dort.js) için bağımsız çözümler: her
// problemde bilinmeyenin tam sayı değerlerini tek tek dener ve koşulları doğrudan sınar.
"use strict";
const S = {};
S["mat-9-esitsizlik-model-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const B = s.a * s.dd + s.b * (s.n - s.dd) + s.r; let best = -1; for (let d = 0; d <= s.n; d++) if (s.a * d + s.b * (s.n - d) <= B) best = d; return best; }
  if (k === 2) { let best = -1; for (let c = 0; c < 200; c++) if (2 * s.p + s.w * c <= s.W) best = c; return best; }
  if (k === 3) { const T = (s.m * s.k + s.y * s.j) / (s.k + s.j); for (let q = 0; q <= 200; q++) if ((s.m * s.k + q * s.j) / (s.k + s.j) >= T - 1e-9) return q; return NaN; }
  if (k === 4) { let best = -1; for (let y = 0; y < 500; y++) if ((40 * s.a + 10 * y) / (s.a + y) >= s.T - 1e-9) best = y; return best; }
  const t = s.s + s.g, G = s.s * s.u + t * (s.n - s.u); for (let o = 0; o <= s.n; o++) if (s.s * o + t * (s.n - o) === G) return o; return NaN;
};
S["mat-9-denklem-kurma-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const H = s.R + s.C, L = 4 * s.R + 2 * s.C; for (let r = 0; r <= H; r++) if (4 * r + 2 * (H - r) === L) return r; return NaN; }
  if (k === 2) { const n = s.fv + s.o, T = 5 * s.fv + s.o; for (let b = 0; b <= n; b++) if (5 * b + (n - b) === T) return b; return NaN; }
  if (k === 3) { const P = 6 * s.w + 2 * s.c; for (let w = 1; w < 100; w++) if (2 * (w + 2 * w + s.c) === P) return w * (2 * w + s.c); return NaN; }
  if (k === 4) { const S2 = 5 * s.cr - s.n; for (let d = 0; d <= s.n; d++) if (4 * d - (s.n - d) === S2) return d; return NaN; }
  const nn = s.m + (s.a - s.b) * s.y; for (let w = 1; w < 100; w++) if (s.a * w + s.m === s.b * w + nn) return w; return NaN;
};
S["mat-9-oruntu-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const S2 = 5 * s.n + 1; let sticks = 6; for (let h = 1; h < 500; h++) { if (sticks === S2) return h; sticks += 5; } return NaN; }
  if (k === 2) { const Q = s.c + s.m * s.k; let q = s.c; for (let st = 1; st < 500; st++) { q += s.m; if (q === Q) return st; } return NaN; }
  if (k === 3) { for (let n = 1; n < 500; n++) if (2 * n + 2 >= s.P) return n; return NaN; }
  if (k === 4) { const m1 = s.m2 + s.dm, c2 = s.c1 + s.dm * s.nE; for (let n = 1; n < 500; n++) if (m1 * n + s.c1 === s.m2 * n + c2) return n; return NaN; }
  let L = s.D; for (let i = 2; i <= s.n; i++) L += s.D - 2 * s.t; return L;
};
module.exports = S;
