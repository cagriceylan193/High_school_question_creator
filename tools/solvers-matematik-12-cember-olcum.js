// Matematik · questions/matematik-12-cember-olcum.js için bağımsız çözümler: çemberler koordinat düzlemine yerleştirilir;
// kesişim noktaları, teğet doğruları ve kare köşeleri sayısal olarak (ikiye bölme) bulunur; açılar vektörlerden hesaplanır.
"use strict";
const S = {};
const PI = 3;
const OKT = [[12, 5, 13, 9, 15], [12, 5, 13, 16, 20], [24, 7, 25, 10, 26], [24, 7, 25, 18, 30], [8, 6, 10, 15, 17]];
const bol = (g, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(a)) === Math.sign(g(m))) a = m; else b = m; } return (a + b) / 2; };
// iki çember: O1 = (0,0), O2 = (d,0); kesişimin x'i ve y'si
const kesisim = (i) => { const [, x1, r1, x2, r2] = OKT[i - 1], d = x1 + x2, x = (r1 * r1 - r2 * r2 + d * d) / (2 * d), y = Math.sqrt(r1 * r1 - x * x); return { d, x, y }; };
const aci = (V, A, B) => { const u = [A[0] - V[0], A[1] - V[1]], w = [B[0] - V[0], B[1] - V[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180) / Math.PI; };

S["mat-12-cember-olcum-kolay"] = (s) => {
  if (s.kurgu === 1) return [s.d1, s.d2, s.d3, s.d4, s.d5].filter((d) => d < s.r).length;
  if (s.kurgu === 2) { const q = s.p + 2 * s.d; return (s.p + q) / 2; }
  if (s.kurgu === 3) { const r = (s.L * 360) / (2 * PI * s.a); return 2 * PI * r; }
  if (s.kurgu === 4) { let x = 0; for (let i = 0; i < s.n; i++) x += 2 * s.r; return x; }
  const q = 3 * s.x - s.p; for (let x = 0; x <= 100; x++) if (2 * x + s.p === 5 * x - q) return 2 * x + s.p; return NaN;
};
S["mat-12-cember-olcum-orta"] = (s) => {
  if (s.kurgu === 1) { // O = (0,0), r = 1; P = (-D,0); teğet noktası sayısal; T = (-1,0) noktasındaki teğet x = -1
    const D = 2.5, r = 1, t = Math.sqrt(D * D - r * r), A = [-(r * r) / D, (r * Math.sqrt(D * D - r * r)) / D], P = [-D, 0], C = [-1, (A[1] / (A[0] + D)) * (-1 + D)];
    const cevre = 2 * Math.hypot(C[0] - P[0], C[1] - P[1]) + 2 * C[1]; return (cevre / t) * s.t;
  }
  if (s.kurgu === 2) return 2 * kesisim(s.i).y;
  if (s.kurgu === 3) { const a = (s.L / (2 * PI * s.r)) * 360; return (PI * s.r * s.r * a) / 360; }
  if (s.kurgu === 4) { const r = Math.sqrt((3 * s.r * s.r) / PI); let c = 0; for (let k = 0; k < 6; k++) { const p = [r * Math.cos((k * Math.PI) / 3), r * Math.sin((k * Math.PI) / 3)], q = [r * Math.cos(((k + 1) * Math.PI) / 3), r * Math.sin(((k + 1) * Math.PI) / 3)]; c += Math.hypot(q[0] - p[0], q[1] - p[1]); } return c; }
  const r = (6 * s.r) / (2 * PI), kenar = Math.hypot(r, r); return kenar * kenar;
};
S["mat-12-cember-olcum-zor"] = (s) => {
  if (s.kurgu === 1) { const { d, y } = kesisim(s.i); return (d * 2 * y) / 2; }
  if (s.kurgu === 2) { const r = 5 * s.k, sKenar = bol((x) => (x / 2) ** 2 + (x - r) ** 2 - r * r, r * 0.5, 2 * r); return sKenar * sKenar; }
  if (s.kurgu === 3) { const P = (k) => [Math.cos((2 * Math.PI * k) / s.n), Math.sin((2 * Math.PI * k) / s.n)]; return aci(P(0), P(s.i), P(s.i + s.g)); }
  if (s.kurgu === 4) { const R = s.m * s.r, yol = 2 * PI * (R + s.r); return yol / (2 * PI * s.r); }
  const R = 4 * s.k; return bol((r) => (R + r) ** 2 - R * R - (R - r) ** 2, 0.001, R);
};
S["yazili-mat-12-cember-olcum"] = { parts: {
  0: (s) => { if (s.kurgu === 1) return s.t; if (s.kurgu === 2) return kesisim(s.i).x; if (s.kurgu === 3) return 2 * PI * (s.m * s.r + s.r); if (s.kurgu === 4) return PI * (s.a / 2) ** 2; return 2 * PI * s.R; },
  1: (s) => { if (s.kurgu === 1) return S["mat-12-cember-olcum-orta"]({ kurgu: 1, t: s.t }); if (s.kurgu === 2) return 2 * kesisim(s.i).y; if (s.kurgu === 3) return (s.m * s.r + s.r) / s.r; if (s.kurgu === 4) return (s.a * s.a) / 2 / ((s.a / 2) ** 2); return bol((x) => 2 * PI * (s.R + x) - 2 * PI * s.R - s.D, 0, 100); },
  2: (s) => { if (s.kurgu === 1) return 360 - 90 - 90 - s.x; if (s.kurgu === 2) { const { d, y } = kesisim(s.i); return d * y; } if (s.kurgu === 3) return (s.m * s.r - s.r) / s.r; if (s.kurgu === 4) return PI * (s.a * s.a) / 2 - s.a * s.a; return bol((x) => 2 * PI * (2 * s.R + x) - 2 * PI * 2 * s.R - s.D, 0, 100); },
} };
module.exports = S;
