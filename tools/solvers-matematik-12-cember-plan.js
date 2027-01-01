// Matematik · questions/matematik-12-cember-plan.js için bağımsız çözümler: çemberler koordinatlara yerleştirilir, kesişim
// ve teğet noktaları hesaplanır; dilim, halka ve yay problemleri sayısal aramayla (ikiye bölme, tarama) çözülür; pistteki
// karşılaşmalar saniye saniye izlenir.
"use strict";
const S = {};
const PI = 3;
const bol = (g, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(a)) === Math.sign(g(m))) a = m; else b = m; } return (a + b) / 2; };
const DRT = [[7, 24, 15, 20, 25], [15, 20, 7, 24, 25], [16, 63, 33, 56, 65], [25, 60, 39, 52, 65], [33, 56, 16, 63, 65]];
const OKT = [[12, 5, 13, 9, 15], [12, 5, 13, 16, 20], [24, 7, 25, 10, 26], [24, 7, 25, 18, 30], [8, 6, 10, 15, 17]];
const esMer = (r) => { const O1 = [0, 0], O2 = [r, 0], x = r / 2, y = Math.sqrt(r * r - x * x); return { O1, O2, A: [x, y], B: [x, -y] }; };
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const tegetSay = (R, r, d) => (d > R + r ? 4 : d === R + r ? 3 : d > R - r ? 2 : d === R - r ? 1 : 0);
const dilimR = (a) => bol((r) => PI * r * r * a / 360 - (2 * r + (2 * PI * r * a) / 360), 0.5, 100);
const yaylar = (n, d) => { const a = bol((x) => n * x + (d * n * (n - 1)) / 2 - 360, -1000, 1000); return Array.from({ length: n }, (_, k) => a + k * d); };
const karsilas = (C, v1, v2, k, ayni = false) => { let t = 0, x = 0; const v = ayni ? v1 - v2 : v1 + v2; let say = 0; while (say < k) { t += 1; x += v; if (Math.abs(x % C) < 1e-9 && x > 0) say++; if (t > 1e6) return NaN; } return t; };
const kiris120 = (R) => R * Math.cos(Math.PI / 3);

S["mat-12-cember-plan-orta"] = (s) => {
  if (s.kurgu === 1) { const { O1, O2, A, B } = esMer(s.r); return uz(O1, A) + uz(A, O2) + uz(O2, B) + uz(B, O1); }
  if (s.kurgu === 2) { const [ab, bc, cd] = DRT[s.i - 1], ac2 = ab * ab + bc * bc; return Math.sqrt(ac2 - cd * cd); }
  if (s.kurgu === 3) { const d = [s.R + s.r + s.j, s.R + s.r, s.R - s.r + s.m, s.R - s.r][s.c - 1]; return tegetSay(s.R, s.r, d); }
  if (s.kurgu === 4) return bol((x) => 2 * PI * (s.R + x) - 2 * PI * s.R - s.L, 0, 100);
  return kiris120(2 * s.r);
};
S["mat-12-cember-plan-zor"] = (s) => {
  if (s.kurgu === 1) return dilimR(s.a);
  if (s.kurgu === 2) return s.r * s.r - (PI * s.r * s.r) / 4;
  if (s.kurgu === 3) { const l = yaylar(s.n, s.d); return Math.max(...l) / 2; }
  if (s.kurgu === 4) return karsilas(2 * PI * s.r, s.v1, s.v2, s.k);
  return Math.sqrt(s.r * s.r * (s.k + 1));
};
S["yazili-mat-12-cember-plan"] = { parts: {
  0: (s) => { if (s.kurgu === 1) return dilimR(s.a); if (s.kurgu === 2) return s.r; if (s.kurgu === 3) return Math.min(...yaylar(s.n, s.d)); if (s.kurgu === 4) return PI * s.r * s.r; return 2 * PI * s.r; },
  1: (s) => { if (s.kurgu === 1) { const r = dilimR(s.a); return (2 * PI * r * s.a) / 360; } if (s.kurgu === 2) return (2 * PI * s.r) / 4; if (s.kurgu === 3) return Math.max(...yaylar(s.n, s.d)); if (s.kurgu === 4) return Math.sqrt(s.r * s.r * (s.k + 1)); return karsilas(2 * PI * s.r, s.v1, s.v2, 1); },
  2: (s) => { if (s.kurgu === 1) { const r = dilimR(s.a); return (PI * r * r * s.a) / 360; } if (s.kurgu === 2) return s.r * s.r - (PI * s.r * s.r) / 4; if (s.kurgu === 3) { const l = yaylar(s.n, s.d).sort((a, b) => a - b); return l[1] / 2; } if (s.kurgu === 4) return 2 * PI * Math.sqrt(s.r * s.r * (s.k + 1)); return karsilas(2 * PI * s.r, s.v1, s.v2, 1, true); },
} };
S["yazili-mat-12-cember-kare"] = { parts: {
  0: (s) => { if (s.kurgu === 1) { const r = 5 * s.k; return bol((x) => (x / 2) ** 2 + (x - r) ** 2 - r * r, r * 0.5, 2 * r); } if (s.kurgu === 2) return 2 * 4 * s.k; if (s.kurgu === 3) return 6 * s.r; if (s.kurgu === 4) { const [ab, bc] = DRT[s.i - 1]; return Math.hypot(ab, bc); } return 360 / s.n; },
  1: (s) => { if (s.kurgu === 1) { const r = 5 * s.k, x = bol((t) => (t / 2) ** 2 + (t - r) ** 2 - r * r, r * 0.5, 2 * r); return x * x; } if (s.kurgu === 2) { const R = 4 * s.k; return bol((r) => (R + r) ** 2 - R * R - (R - r) ** 2, 0.001, R); } if (s.kurgu === 3) return 6 * s.T; if (s.kurgu === 4) { const [ab, bc, cd] = DRT[s.i - 1]; return Math.sqrt(ab * ab + bc * bc - cd * cd); } return (s.g * (360 / s.n)) / 2; },
  2: (s) => { if (s.kurgu === 1) { const r = 5 * s.k, x = bol((t) => (t / 2) ** 2 + (t - r) ** 2 - r * r, r * 0.5, 2 * r); return PI * r * r - x * x; } if (s.kurgu === 2) { const R = 4 * s.k, r = bol((q) => (R + q) ** 2 - R * R - (R - q) ** 2, 0.001, R); return 2 * PI * r; } if (s.kurgu === 3) return PI * s.r * s.r - 6 * s.T; if (s.kurgu === 4) { const [ab, bc, cd] = DRT[s.i - 1], ad = Math.sqrt(ab * ab + bc * bc - cd * cd); return (ab * bc) / 2 + (cd * ad) / 2; } return (s.i * (360 / s.n)) / 2; },
} };
S["yazili-mat-12-cember-tegetler"] = { parts: {
  0: (s) => { if (s.kurgu === 1) return tegetSay(s.R, s.r, s.R + s.r + s.j); if (s.kurgu === 2) { const { O1, O2 } = esMer(s.r); return uz(O1, O2); } if (s.kurgu === 3) { const r = [5, 10, 13, 17][s.i - 1], d = [3, 6, 5, 8][s.i - 1]; return r - d; } if (s.kurgu === 4) return 2 * s.r * (s.n - 1); return (s.L * s.r) / 2; },
  1: (s) => { if (s.kurgu === 1) return tegetSay(s.R, s.r, s.R - s.r + s.m); if (s.kurgu === 2) { const { O1, A, B } = esMer(s.r); const u = [A[0] - O1[0], A[1] - O1[1]], w = [B[0] - O1[0], B[1] - O1[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / (s.r * s.r)) * 180) / Math.PI; } if (s.kurgu === 3) return 2 * [5, 10, 13, 17][s.i - 1]; if (s.kurgu === 4) return 2 * s.r * s.n; return (s.L * 360) / (2 * PI * s.r); },
  2: (s) => { if (s.kurgu === 1) { for (let d = 0; d < 100; d++) if (tegetSay(s.R, s.r, d) === 3) return d; return NaN; } if (s.kurgu === 2) { const { O1, O2, A, B } = esMer(s.r); return uz(O1, A) + uz(A, O2) + uz(O2, B) + uz(B, O1); } if (s.kurgu === 3) { const r = [5, 10, 13, 17][s.i - 1], d = [3, 6, 5, 8][s.i - 1]; return 2 * Math.sqrt(r * r - d * d); } if (s.kurgu === 4) return 2 * 2 * s.r * (s.n - 1) + 2 * PI * s.r; return 2 * s.r + s.L; },
} };
module.exports = S;
