// Matematik · piramit çatı, oda boyama, hediye kutusu (questions/matematik-10-cati-oda-kutu.js) için bağımsız çözümler:
// piramidi köşe koordinatlarıyla kurup yan yüz üçgenlerinin alanını vektörel çarpımla, hacmi yatay ince dilimlerle
// hesaplayarak; odayı ve kutuyu 1'lik karelere/birim küplere bölüp sayarak; kurdele ve teli kenar kenar toplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const ucgenAlan = (P, Q, R) => { const u = [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]], v = [R[0] - P[0], R[1] - P[1], R[2] - P[2]]; const c = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; return Math.hypot(...c) / 2; };
const yanlar = (a, h) => { const T = [a / 2, a / 2, h], K = [[0, 0, 0], [a, 0, 0], [a, a, 0], [0, a, 0]]; let t = 0; for (let i = 0; i < 4; i++) t += ucgenAlan(K[i], K[(i + 1) % 4], T); return t; };
S["mat-10-piramit-cati"] = (s) => {
  const kk = s.kurgu || 1, a = s.a, h = kk === 2 || kk === 4 ? Math.sqrt(s.s * s.s - (a / 2) ** 2) : s.h;
  if (kk === 1) { const N = 200000; let v = 0; for (let i = 0; i < N; i++) { const z = ((i + 0.5) * h) / N, k = a * (1 - z / h); v += k * k * (h / N); } return yuv(Math.round(v * 1000) / 1000); }
  if (kk === 2) return yuv(Math.round(yanlar(a, h) * 1e6) / 1e6);
  if (kk === 3) return yuv(Math.hypot(a / 2, h));
  if (kk === 4) return yuv(Math.round((a * a + yanlar(a, h)) * 1e6) / 1e6);
  return yuv(Math.round(yanlar(a, h) * s.c * 1e4) / 1e4);
};
const duvar = (L, W, H) => { let say = 0; for (let x = 0; x < L; x++) for (let y = 0; y < H; y++) say += 2; for (let z = 0; z < W; z++) for (let y = 0; y < H; y++) say += 2; return say; };
S["mat-10-oda-boya"] = (s) => {
  const kk = s.kurgu || 1, d = duvar(s.L, s.W, s.H), tavan = s.L * s.W;
  if (kk === 1) return d;
  if (kk === 2) return d + tavan;
  if (kk === 3) return d - 1 * 2 - s.p * s.q;
  if (kk === 4) { let kutu = 0, kalan = d; while (kalan > 0) { kalan -= s.c; kutu++; } return kutu; }
  return (d + tavan) * s.t;
};
S["mat-10-kutu-kurdele"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return [s.a, s.c, s.a, s.c].reduce((x, y) => x + y) + [s.b, s.c, s.b, s.c].reduce((x, y) => x + y) + s.k;
  if (kk === 2) { const yuz = [[s.a, s.b], [s.b, s.c], [s.a, s.c]]; let t = 0; yuz.forEach(([p, q]) => { for (let i = 0; i < p; i++) for (let j = 0; j < q; j++) t += 2; }); return t; }
  if (kk === 3) { let v = 0; for (let i = 0; i < s.a; i++) for (let j = 0; j < s.b; j++) for (let k = 0; k < s.c; k++) v++; return v; }
  if (kk === 4) { for (let e = 1; e <= 200; e++) if (8 * e + s.k === s.R) return e; return NaN; }
  return [s.a, s.b, s.c].reduce((t, k) => t + 4 * k, 0);
};
module.exports = S;
