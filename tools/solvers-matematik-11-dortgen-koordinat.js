// Matematik · questions/matematik-11-dortgen-koordinat.js için bağımsız çözümler: koordinatla kurma, ızgara tarama ve sayma.
"use strict";
const S = {};
const u2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
const ic = (a, b, c, d) => (a[0] - b[0]) * (c[0] - d[0]) + (a[1] - b[1]) * (c[1] - d[1]); // (a-b)·(c-d)
const alan = (l) => Math.abs(l.reduce((t, p, i) => t + p[0] * l[(i + 1) % l.length][1] - l[(i + 1) % l.length][0] * p[1], 0)) / 2;
const disbukey = (l) => { const z = l.map((p, i) => Math.sign(cr(p, l[(i + 1) % 4], l[(i + 2) % 4]))); return z.every((x) => x !== 0 && x === z[0]); };
// yarım adımlı ızgarada koşulu sağlayan noktalar
const bul = (kosul, a = -60, b = 60, adim = 1) => { const r = []; for (let x = a; x <= b; x += adim) for (let y = a; y <= b; y += adim) if (kosul([x, y])) r.push([x, y]); return r; };
const tek = (l) => { if (l.length !== 1) throw new Error("tek çözüm değil: " + JSON.stringify(l)); return l[0]; };
S["mat-11-dortgen-koordinat-kolay"] = (s) => {
  if (s.kurgu === 1) { const A = [s.ax, s.ay], B = [s.bx, s.by], C = [s.cx, s.cy]; return tek(bul((D) => u2(A, D) === u2(A, B) && u2(C, D) === u2(C, B) && cr(A, C, D) * cr(A, C, B) < 0))[0]; }
  if (s.kurgu === 2) { const A = [s.ax, s.ay], B = [s.bx, s.ay], C = [s.cx, s.cy]; return tek(bul((D) => D[1] === C[1] && u2(A, C) === u2(B, D) && disbukey([A, B, C, D])))[0]; }
  if (s.kurgu === 3) { const A = [s.ax, s.ay], B = [s.bx, s.by]; const C = tek(bul((C) => ic(A, B, C, B) === 0 && u2(B, C) === s.k * s.k * u2(A, B) && C[1] > B[1])); return C[0] + C[1]; }
  if (s.kurgu === 4) { const K = [s.kx, s.ky], L = [s.lx, s.ly], M = [s.mx, s.my]; // A'yı herhangi seç, köşeleri orta noktalardan üret
    const A = [0, 0], B = [2 * K[0] - A[0], 2 * K[1] - A[1]], C = [2 * L[0] - B[0], 2 * L[1] - B[1]], D = [2 * M[0] - C[0], 2 * M[1] - C[1]]; return (D[0] + A[0]) / 2 + (D[1] + A[1]) / 2; }
  { const A = [s.ax, s.ay], B = [s.cx + 1, s.ay], C = [s.cx, s.cy], D = [s.dx, s.dy], S0 = alan([A, B, C, D]); const l = []; for (let y = -40; y <= 80; y++) { const E = [s.ex, y]; if (cr(A, C, E) > 0 && Math.abs(alan([A, B, C, E]) - S0) < 1e-9) l.push(y); } return tek(l); }
};
S["mat-11-dortgen-koordinat-orta"] = (s) => {
  if (s.kurgu === 1) { const A = [s.ax, s.ay], B = [s.bx, s.by], C = [s.cx, s.cy]; const l = []; for (let k = -40; k <= 60; k++) if (ic(C, A, [k, s.dy], B) === 0) l.push(k); return tek(l); }
  if (s.kurgu === 2) { const A = [s.ax, s.ay], B = [s.bx, s.by]; const l = []; for (let x = -30; x <= 30; x++) { const C = [x, s.m * x], D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]]; if (D[0] === 0) l.push(D[1]); } return tek(l); }
  if (s.kurgu === 3) { const A = [s.ax, s.ay], C = [s.cx, s.cy]; return tek(bul((B) => u2(A, B) === u2(C, B) && ic(A, B, C, B) === 0 && cr(A, C, B) < 0))[0]; }
  if (s.kurgu === 4) { const E = [s.ex, s.ey], F = [s.fx, s.fy], K = [s.ox, s.oy]; // A'yı tara: B, D orta noktalardan, C paralelkenardan; köşegen ortası K olmalı
    const A = tek(bul((A) => { const B = [2 * E[0] - A[0], 2 * E[1] - A[1]], D = [2 * F[0] - A[0], 2 * F[1] - A[1]]; return (B[0] + D[0]) / 2 === K[0] && (B[1] + D[1]) / 2 === K[1]; })); return 2 * K[0] - A[0] + 2 * K[1] - A[1]; }
  { const A = [s.ax, s.ay], B = [s.bx, s.by]; const l = []; for (let x = -40; x <= 60; x++) if (ic(A, B, [x, 0], B) === 0) l.push(x); const C = [tek(l), 0]; return A[0] + C[0] - B[0] + A[1] + C[1] - B[1]; }
};
S["mat-11-dortgen-koordinat-zor"] = (s) => {
  if (s.kurgu === 1) { // bütün dörtlüleri dene: köşegenleri birbirini ortalayan, düzleşmemiş olanlar
    const N = []; for (let i = 1; i <= s.p; i++) N.push([i, 0]); for (let i = 1; i <= s.q; i++) N.push([i, 2]);
    let t = 0; const n = N.length; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) for (let d = c + 1; d < n; d++) { const [P, Q, R, T] = [N[a], N[b], N[c], N[d]]; if (P[1] === Q[1] && R[1] === T[1] && P[1] !== R[1] && Q[0] - P[0] === T[0] - R[0]) t++; } return t; }
  if (s.kurgu === 2) { const A = [s.ax, 0], B = [s.ax + s.p * s.j, s.q * s.j], W = B[0]; const ick = (P) => P[0] >= 0 && P[0] <= W && P[1] >= 0 && P[1] <= s.H; let t = 0;
    for (let x = 0; x <= W; x++) for (let y = 0; y <= s.H; y++) { const D = [x, y], C = [B[0] + x - A[0], B[1] + y]; if (cr(A, B, D) > 0 && ic(D, A, B, A) === 0 && ick(C)) t++; } return t; }
  if (s.kurgu === 3) { const A = [s.ax, s.ay], B = [s.bx, s.by], C = [s.cx, s.cy]; let t = 0; for (let x10 = -6000; x10 <= 6000; x10++) { const D = [x10 / 100, 0]; const par = (a, b, c, d) => Math.abs((b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0])) < 1e-6; if ((par(A, B, D, C) || par(A, D, B, C)) && disbukey([A, B, C, D])) t += D[0]; } return Math.round(t * 100) / 100; }
  if (s.kurgu === 4) { const A = [s.ax, s.ay], C = [s.cx, s.cy]; const l = []; for (let x = -40; x <= 60; x++) if (u2(A, [x, 0]) === u2(C, [x, 0])) l.push(x); const B = [tek(l), 0], D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]]; return alan([A, B, C, D]); }
  { const A = [s.ax, s.ay], C = [s.cx, s.cy]; let t = 0, n = 0; for (let y = -60; y <= 80; y++) { const B = [0, y]; if (ic(A, B, C, B) === 0) { n++; t += Math.sqrt(u2(A, B) * u2(C, B)); } } if (n !== 2) throw new Error("iki konum yok"); return Math.round(t * 1e6) / 1e6; }
};
S["yazili-mat-11-dortgen-koordinat"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return Math.sqrt(u2([s.ax, s.ay], [s.dx, s.cy]));
    if (s.kurgu === 2) return alan([[0, 0], [s.a, 0], [s.c + s.s * s.t1, s.h], [s.d, s.h]]);
    if (s.kurgu === 3) { const A = [s.ax, s.ay], B = [s.bx, s.by], C = [s.cx, s.cy]; const D = tek(bul((D) => A[0] + C[0] === B[0] + D[0] && A[1] + C[1] === B[1] + D[1])); return D[0] + D[1]; }
    if (s.kurgu === 4) { const A = [s.ax, s.ay], B = [s.bx, s.by], C = [s.cx, s.cy], D = [s.dx, s.dy]; const M = [(A[0] + D[0]) / 2, (A[1] + D[1]) / 2], N = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2]; return Math.round(Math.sqrt(u2(M, N)) * 1e6) / 1e6; }
    { const A = [s.x1, s.y1], C = [s.x3, s.y3]; return A[1] + ((C[1] - A[1]) * (s.ox - A[0])) / (C[0] - A[0]); }
  },
  1: (s) => {
    if (s.kurgu === 1) return (s.ax + s.cx) / 2;
    if (s.kurgu === 2) { for (let t = 0; t <= 200; t++) { const C = [s.c + s.s * t, s.h], D = [s.d, s.h]; if (s.a + D[0] === C[0] + 0 && C[1] === D[1]) return t; } return NaN; }
    if (s.kurgu === 3) { const A = [s.ax, s.ay], B = [s.bx, s.by], C = [s.cx, s.cy]; const D = tek(bul((D) => B[0] + C[0] === A[0] + D[0] && B[1] + C[1] === A[1] + D[1])); return D[0] + D[1]; }
    if (s.kurgu === 4) { const A = [s.ax, s.ay], B = [s.bx, s.by], D = [s.dx, s.dy]; return Math.round((Math.abs(cr(A, B, D)) / Math.sqrt(u2(A, B))) * 1e6) / 1e6; }
    return alan([[s.x1, s.y1], [s.ox, s.bu], [s.ox, s.du]]);
  },
  2: (s) => {
    if (s.kurgu === 1) return alan([[s.ax, s.ay], [s.bx, s.ay], [s.cx, s.cy], [s.dx, s.cy]]);
    if (s.kurgu === 2) { for (let t = 0; t <= 200; t++) { const A = [0, 0], B = [s.a, 0], C = [s.c + s.s * t, s.h], D = [s.d, s.h]; if (u2(A, D) === u2(B, C) && C[0] - D[0] !== s.a) return t; } return NaN; }
    if (s.kurgu === 3) { const A = [s.ax, s.ay], B = [s.bx, s.by], C = [s.cx, s.cy]; const T = [[A, C, B], [A, B, C], [B, C, A]].map(([p, q, o]) => [p[0] + q[0] - o[0], p[1] + q[1] - o[1]]); return alan(T); }
    if (s.kurgu === 4) return alan([[s.ax, s.ay], [s.bx, s.by], [s.cx, s.cy], [s.dx, s.dy]]);
    return alan([[s.x1, s.y1], [s.ox, s.bu], [s.x3, s.y3], [s.ox, s.du]]);
  },
} };
module.exports = S;
