// Matematik · Geometri 2 (questions/matematik-geometri2.js) için bağımsız çözümler:
// alanları köşe koordinatlarından (ayakkabı bağı formülü) ya da birim kareleri sayarak, uzunlukları Pisagor ile,
// tur ve fayans sayılarını döngüyle bulur. π = 3.
"use strict";
const S = {};
const PI = 3;
const alan = (pts) => { let t = 0; for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; t += x1 * y2 - x2 * y1; } return Math.abs(t) / 2; };
const kareSay = (w, h, icinde) => { let n = 0; for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) if (icinde(i + 0.5, j + 0.5)) n++; return n; };
const hip = (a, b) => Math.round(Math.hypot(a, b) * 1e9) / 1e9;
S["mat-tyt-dortgen-alan"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const b = s.C / 2 - s.a; return alan([[0, 0], [s.a, 0], [s.a, b], [0, b]]); }
  if (k === 2) { const kay = Math.sqrt(s.s * s.s - s.h * s.h); return alan([[0, 0], [s.t, 0], [s.t + kay, s.h], [kay, s.h]]); }
  if (k === 3) return alan([[0, 0], [s.a, 0], [1 + s.c, s.h], [1, s.h]]);
  if (k === 4) return alan([[-s.e / 2, 0], [0, s.f / 2], [s.e / 2, 0], [0, -s.f / 2]]);
  const kenar = s.d / Math.SQRT2; return Math.round(kenar * kenar * 1e9) / 1e9;
};
S["mat-tyt-dikdortgen-kosegen"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 5) return hip(s.a, s.b);
  if (k === 2) { for (let b = 1; b < s.d; b++) if (s.a * s.a + b * b === s.d * s.d) return b; return NaN; }
  if (k === 3) return s.a * s.a + s.a * s.a;
  for (let a = 1; a < s.C; a++) { const b = s.C / 2 - a; if (b > 0 && a * a + b * b === s.d * s.d) return a * b; } return NaN;
};
S["mat-tyt-cember-daire"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return 2 * PI * s.r;
  if (k === 2) return PI * s.r * s.r;
  if (k === 3) { const r = s.D / 2; return PI * r * r; }
  if (k === 4) { let yol = 0; for (let t = 0; t < s.n; t++) yol += 2 * PI * s.r; return Math.round(yol) / 100; }
  for (let r = 1; r <= 1000; r++) if (2 * PI * r === s.C) return r; return NaN;
};
S["mat-tyt-daire-dilimi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return Math.round(PI * s.r * s.r * (s.a / 360) * 1e9) / 1e9;
  if (k === 2) return Math.round(2 * PI * s.r * (s.a / 360) * 1e9) / 1e9;
  if (k === 3) return (PI * s.r * s.r) / s.n;
  if (k === 4) { for (let r = 1; r <= 500; r++) if (Math.abs(2 * PI * r * s.a / 360 - s.L) < 1e-9) return r; return NaN; }
  return PI * s.R * s.R - PI * s.r * s.r;
};
S["mat-tyt-cember-aci"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return s.m / 2;
  if (k === 2) return s.c * 2;
  if (k === 3) { // çember üzerinde koordinatla: A(−1,0), B(1,0), C açısı b'den
    const C = [Math.cos(Math.PI - 2 * s.b * Math.PI / 180), Math.sin(Math.PI - 2 * s.b * Math.PI / 180)];
    const u = [1 - -1, 0], v = [C[0] + 1, C[1]]; const aci = Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v)));
    return Math.round(aci * 180 / Math.PI * 1e6) / 1e6; }
  if (k === 4) return s.c;
  return s.y / 2;
};
S["mat-tyt-kare-dikdortgen-problem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const w = s.n * s.a, h = s.a; return 2 * w + 2 * h; }
  if (k === 2) return 2 * s.a + 2 * s.b - s.k;
  if (k === 3) { let n = 0; for (let x = 0; x + s.s <= s.A; x += s.s) for (let y = 0; y + s.s <= s.B; y += s.s) n++; return n; }
  if (k === 4) return kareSay(s.a, s.b, (x, y) => !((x < s.k || x > s.a - s.k) && (y < s.k || y > s.b - s.k)));
  // artı şekli: yatay [0,a]×[c,c+b], dikey [c,c+b]×[0,a], c = (a−b)/2 — birim karelerle (ölçek 2)
  const c = (s.a - s.b) / 2, A = 2 * s.a; return kareSay(A, A, (x, y) => { x /= 2; y /= 2; return (y > c && y < c + s.b) || (x > c && x < c + s.b); }) / 4;
};
S["mat-tyt-ucgen-alan-2"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return alan([[0, 0], [s.p, 0], [0, s.q]]);
  if (k === 2) { for (let h2 = 1; h2 <= 1000; h2++) if (alan([[0, 0], [s.t, 0], [1, h2 / 2]]) === s.A) return h2 / 2; return NaN; }
  if (k === 3) return alan([[0, 0], [s.p, 0], [0, s.q]]);
  if (k === 4) { const h = 6, B = [0, 0], D = [s.m, 0], C = [s.m + s.n, 0], A = [1, h]; const oran = s.A1 / alan([A, B, D]); return Math.round(alan([A, D, C]) * oran * 1e9) / 1e9; }
  const B = [0, 0], C = [8, 0], A = [3, s.A / 4], D = [4, 0]; return alan([A, B, D]);
};
S["mat-tyt-cevre-alan-iliski"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const a = Math.sqrt(s.A) * s.k; return a * a; }
  if (k === 2) { const a = 10, b = 20, y = (a * (1 + s.p / 100)) * (b * (1 + s.p / 100)); return Math.round((y / (a * b) - 1) * 100 * 1e9) / 1e9; }
  if (k === 3) return s.s * s.s - (s.s + s.e) * (s.s - s.e);
  if (k === 4) { const r = 7; return (PI * (r * s.k) ** 2) / (PI * r * r); }
  const r = s.a / 2; return s.a * s.a - PI * r * r;
};
module.exports = S;
