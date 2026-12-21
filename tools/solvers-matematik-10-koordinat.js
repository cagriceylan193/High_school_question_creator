// Matematik · 10. sınıf koordinat geometrisi (questions/matematik-10-koordinat.js) için bağımsız çözümler:
// alanları Pick teoremiyle (içteki ve sınırdaki kafes noktalarını sayarak), paralel doğrular arasındaki uzaklığı
// bir doğru üzerindeki noktadan diğer doğrunun noktalarına en kısa uzaklığı tarayarak bularak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const icinde = (P, x, y) => { let ic = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) ic = !ic; } return ic; };
const sinirda = (P, x, y) => P.some((p, i) => { const q = P[(i + 1) % P.length]; const cr = (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]); return cr === 0 && x >= Math.min(p[0], q[0]) && x <= Math.max(p[0], q[0]) && y >= Math.min(p[1], q[1]) && y <= Math.max(p[1], q[1]); });
const pick = (P) => { let I = 0, B = 0; const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
  for (let x = Math.min(...xs); x <= Math.max(...xs); x++) for (let y = Math.min(...ys); y <= Math.max(...ys); y++) { if (sinirda(P, x, y)) B++; else if (icinde(P, x, y)) I++; }
  return I + B / 2 - 1; };
S["mat-10-koordinat-alan"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return pick([[s.x1, s.y1], [s.x1 + s.w, s.y1], [s.x3, s.y3]]);
  if (k === 2) return pick([[0, 0], [s.p, 0], [s.q, s.h], [0, s.h]]);
  if (k === 3) { for (let kk = 1; kk <= 100; kk++) if (pick([[s.x1, 0], [s.x1 + s.b, 0], [s.u, kk]]) === (s.b * s.k) / 2) return kk; return NaN; }
  if (k === 4) return pick([[s.ax, s.ay], [s.ax + s.p, s.ay], [s.ax + s.p + s.q, s.ay + s.r], [s.ax + s.q, s.ay + s.r]]);
  return pick([[-s.n, 0], [s.c, 0], [0, s.n]]);
};
const uzaklik = (c1, c2) => { // 3x + 4y = c1 üzerindeki bir noktadan 3x + 4y = c2 doğrusunun noktalarına en kısa uzaklık
  const P = [0, c1 / 4]; let en = Infinity; for (let t = -50; t <= 50; t += 0.001) { const Q = [t, (c2 - 3 * t) / 4]; en = Math.min(en, Math.hypot(P[0] - Q[0], P[1] - Q[1])); } return Math.round(en * 1000) / 1000; };
S["mat-10-paralel-uzaklik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return uzaklik(s.c1, s.c1 + 5 * s.d);
  if (k === 2) return uzaklik(4 * s.n1, 4 * (s.n1 + (5 * s.d) / 4));
  if (k === 3) { for (let c = s.c1 + 1; c <= s.c1 + 200; c++) if (Math.abs(uzaklik(s.c1, c) - s.d) < 1e-6) return c; return NaN; }
  if (k === 4) { const a = uzaklik(s.c1, s.c1 + 5 * s.d); return yuv(a * a); }
  return uzaklik(s.c1, s.c1 + 5 * s.d);
};
module.exports = S;
