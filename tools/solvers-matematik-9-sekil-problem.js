// Matematik · 9. sınıf şekil problemleri (questions/matematik-9-sekil-problem.js) için bağımsız çözümler:
// örüntüyü adım adım kurup çöpleri/noktaları/karoları tek tek sayarak, ibre konumlarını dakikadan bularak,
// üçgeni ve dörtgeni koordinatla kurup orta noktalar arası uzaklıkları ölçerek, hareketi zaman adımlarıyla izleyerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
// kenar kümesiyle çöp sayımı
const copKare = (n) => { const E = new Set(); for (let i = 0; i < n; i++) [[i, 0, i + 1, 0], [i, 1, i + 1, 1], [i, 0, i, 1], [i + 1, 0, i + 1, 1]].forEach((e) => E.add(e.join(","))); return E.size; };
const copUcgen = (n) => { const E = new Set(); for (let i = 0; i < n; i++) { const k = Math.floor(i / 2); const p = i % 2 === 0 ? [[2 * k, 0], [2 * k + 2, 0], [2 * k + 1, 1]] : [[2 * k + 1, 1], [2 * k + 3, 1], [2 * k + 2, 0]]; for (let a = 0; a < 3; a++) { const u = p[a], w = p[(a + 1) % 3]; E.add([u, w].map(String).sort().join("|")); } } return E.size; };
S["mat-9-sekil-oruntu"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return copKare(s.k);
  if (kk === 2) { for (let n = 1; n < 200; n++) if (copUcgen(n) === s.cs) return n; return NaN; }
  if (kk === 3) { let a = 0, b = 0; for (let i = 0; i < s.k + 1; i++) for (let j = 0; j < s.k + 1; j++) a++; for (let i = 0; i < s.k; i++) for (let j = 0; j < s.k; j++) b++; return a - b; }
  if (kk === 4) { const m = s.k + 2; let c = 0; for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) if (i === 0 || j === 0 || i === m - 1 || j === m - 1) c++; return c; }
  let c = 0; for (let i = 1; i <= s.k; i++) for (let j = 1; j <= i; j++) c++; return c;
};
const ibre = (h, m) => { const H = ((h % 12) * 60 + m) * (360 / 720), M = m * (360 / 60); return [H % 360, M % 360]; };
const fark = (a, b) => { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };
S["mat-9-saat-acisi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const [H, M] = ibre(s.h, s.m); return yuv(fark(H, M)); }
  if (kk === 2) { const a = ibre(s.h, 0)[0], b = ibre(s.h, s.m)[0]; return yuv(b - a); }
  if (kk === 3) { const [H, M] = ibre(s.h, s.m); return yuv(360 - fark(H, M)); }
  if (kk === 4) { const [H, M] = ibre(s.h, 0); return yuv(fark(H, M)); }
  const [H] = ibre(s.h, s.m); return yuv(fark(H, 180));
};
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const orta = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
const ucgen = (c, b, a) => { const B = [0, 0], C = [a, 0], x = (c * c - b * b + a * a) / (2 * a), A = [x, Math.sqrt(Math.max(0, c * c - x * x))]; return { A, B, C }; };
const alan = (P) => { let t = 0; for (let i = 0; i < P.length; i++) { const u = P[i], w = P[(i + 1) % P.length]; t += u[0] * w[1] - w[0] * u[1]; } return Math.abs(t) / 2; };
S["mat-9-orta-taban"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const { A, B, C } = ucgen(2 * s.u + 1, 2 * s.u + 2, 2 * s.u); return yuv(uz(orta(A, B), orta(A, C))); }
  if (kk === 2 || kk === 3) {
    const { A, B, C } = ucgen(2 * s.p, 2 * s.q, 2 * s.r), D = orta(A, B), E = orta(A, C);
    return yuv(kk === 2 ? uz(A, D) + uz(D, E) + uz(E, A) : uz(D, B) + uz(B, C) + uz(C, E) + uz(E, D));
  }
  if (kk === 4) { const a = 4, A = [1, (2 * 4 * s.k) / a], B = [0, 0], C = [a, 0]; const D = orta(A, B), E = orta(A, C); return yuv(alan([D, B, C, E])); }
  const A = [0, 0], C = [s.p1, 0], B = [s.p1 * 0.4, 3], D = [B[0] + 0.28 * s.q1, B[1] - 0.96 * s.q1];
  const K = orta(A, B), L = orta(B, C), M = orta(C, D), N = orta(D, A);
  return yuv(uz(K, L) + uz(L, M) + uz(M, N) + uz(N, K));
};
// konum: zaman adımlarıyla hareket
const yol = (s, donus) => { const seg = [[0, 0], [s.t1, s.v1 * s.t1], [s.t1 + s.r, s.v1 * s.t1], [s.t1 + s.r + s.dd, donus ? 0 : s.v1 * s.t1 + s.v2 * s.dd]]; return seg; };
const konumAt = (seg, t) => { for (let i = 1; i < seg.length; i++) if (t <= seg[i][0] + 1e-9) { const [a, p] = seg[i - 1], [b, q] = seg[i]; return p + ((q - p) * (t - a)) / (b - a); } return seg[seg.length - 1][1]; };
S["mat-9-konum-zaman"] = (s) => {
  const kk = s.kurgu || 1, seg = yol(s, kk === 4), dt = 1 / 600;
  if (kk === 1) return yuv(konumAt(seg, s.t1) / s.t1);
  if (kk === 2) { let dur = 0; for (let t = 0; t < seg[3][0] - 1e-9; t += dt) if (Math.abs(konumAt(seg, t + dt) - konumAt(seg, t)) < 1e-9) dur += dt; return Math.round(dur * 60); }
  if (kk === 3) return yuv((konumAt(seg, seg[3][0]) - konumAt(seg, seg[2][0])) / (seg[3][0] - seg[2][0]));
  if (kk === 4) { let top = 0; for (let t = 0; t < seg[3][0] - 1e-9; t += dt) top += Math.abs(konumAt(seg, t + dt) - konumAt(seg, t)); return Math.round(top); }
  const hedef = (s.v1 * s.t1) / 2; for (let dk = 0; dk <= 600; dk++) if (Math.abs(konumAt(seg, dk / 60) - hedef) < 1e-9) return dk; return NaN;
};
module.exports = S;
