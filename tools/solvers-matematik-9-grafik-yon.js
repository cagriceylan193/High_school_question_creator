// Matematik · 9-10. sınıf grafik ve yön kalıpları (questions/matematik-9-grafik-yon.js) için bağımsız çözümler:
// doğruları tam sayı x değerlerinde tarayıp kesişimi bularak, yönleri birim vektörlere çevirip açıyı skaler çarpımla
// ölçerek ve kutu grafiğinin beş sayısını (en küçük, Q1, ortanca, Q3, en büyük) veri sayısıyla eşleyerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const kes = (m1, b1, m2, b2) => { for (let x = -50; x <= 50; x++) if (m1 * x + b1 === m2 * x + b2) return [x, m1 * x + b1]; return null; };
const alan = (P) => { let t = 0; for (let i = 0; i < P.length; i++) { const u = P[i], w = P[(i + 1) % P.length]; t += u[0] * w[1] - w[0] * u[1]; } return Math.abs(t) / 2; };
S["mat-9-denklem-grafik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1 || kk === 2) { const b1 = s.y0 - s.m1 * s.x0, b2 = s.y0 + s.n2 * s.x0, K = kes(s.m1, b1, -s.n2, b2); return kk === 1 ? K[0] + K[1] : K[1]; }
  if (kk === 3) { const b1 = s.y0 - s.x0, b2 = s.y0 + s.x0, K = kes(1, b1, -1, b2); return yuv(alan([[-b1, 0], [b2, 0], K])); }
  if (kk === 4) { for (let a = 1; a <= 100; a++) if (s.p * (s.k * s.q) - a * (s.k * s.p) === 0) return a; return NaN; }
  const f2 = s.f1 + (s.r1 - s.r2) * s.x0; for (let km = 0; km <= 200; km++) if (s.f1 + s.r1 * km === f2 + s.r2 * km) return km; return NaN;
};
const vek = (a) => [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)]; // (doğu, kuzey)
const aci = (u, w) => (Math.acos(Math.max(-1, Math.min(1, u[0] * w[0] + u[1] * w[1]))) * 180) / Math.PI;
const yon = (u) => ((Math.atan2(u[0], u[1]) * 180) / Math.PI + 360) % 360;
S["mat-9-yon-acisi"] = (s) => {
  const kk = s.kurgu || 1, al = 5 * s.a5;
  if (kk === 1 || kk === 5) return yuv(aci(vek(al), vek(5 * s.b5)));
  if (kk === 2) { const u = vek(al); return yuv(yon([-u[0], -u[1]])); }
  if (kk === 3) { const g = (5 * s.g5 * Math.PI) / 180, u = vek(al); return yuv(yon([u[0] * Math.cos(g) + u[1] * Math.sin(g), -u[0] * Math.sin(g) + u[1] * Math.cos(g)])); }
  return yuv(aci(vek(al), [1, 0]));
};
S["mat-10-kutu-grafigi"] = (s) => {
  const kk = s.kurgu || 1, q1 = s.mn + s.a, me = q1 + s.b, q3 = me + s.c, mx = q3 + s.d, bes = [s.mn, q1, me, q3, mx];
  if (kk === 1) return bes[3] - bes[1];
  if (kk === 2) return bes[1] + s.b;
  if (kk === 3) return bes[4] - (mx - s.mn);
  if (kk === 4) return (me + s.s2) - bes[2];
  const N = 4 * s.u, veri = []; for (let i = 0; i < N; i++) veri.push(i); return veri.filter((i) => i >= (3 * N) / 4).length;
};
module.exports = S;
