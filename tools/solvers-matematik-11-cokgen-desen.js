// Matematik · questions/matematik-11-cokgen-desen.js için bağımsız çözümler: koordinatla kurma ve sayma.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const duz = (n, R = 1, a0 = Math.PI / 2, x = 0, y = 0) => Array.from({ length: n }, (_, i) => [x + R * Math.cos(a0 + (2 * Math.PI * i) / n), y + R * Math.sin(a0 + (2 * Math.PI * i) / n)]);
const don = (p, t) => [p[0] * Math.cos(t) - p[1] * Math.sin(t), p[0] * Math.sin(t) + p[1] * Math.cos(t)];
const icinde = (l, p) => l.some((q) => uz(p, q) < 1e-7);
const carpraz = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
// komşu olmayan köşe çiftleri
const kosegenler = (n) => { const L = []; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) L.push([i, j]); return L; };
// nokta adları aynı olan kenarlar bir kez sayılır
const anahtar = (p, q) => [p, q].map((r) => r.map((t) => Math.round(t * 1e5)).join(",")).sort().join("|");
const kenarlar = (L) => { const M = new Map(); L.forEach((P) => P.forEach((p, i) => { const q = P[(i + 1) % P.length], k = anahtar(p, q); M.set(k, { boy: uz(p, q), kac: (M.get(k)?.kac || 0) + 1 }); })); return [...M.values()]; };
// p'den q'ya giderken sağda kalan düzgün n-gen
const kur = (p, q, n) => { const L = [p, q], s = uz(p, q); let a = Math.atan2(q[1] - p[1], q[0] - p[0]), c = q; for (let i = 2; i < n; i++) { a -= (2 * Math.PI) / n; c = [c[0] + s * Math.cos(a), c[1] + s * Math.sin(a)]; L.push(c); } return L; };
const icAcilar = (P) => P.reduce((t, p, i) => { const o = P[(i + P.length - 1) % P.length], n = P[(i + 1) % P.length], u = [o[0] - p[0], o[1] - p[1]], v = [n[0] - p[0], n[1] - p[1]], a = (Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)))) * 180) / Math.PI; return t + (carpraz(o, p, n) >= 0 ? a : 360 - a); }, 0);

S["mat-11-cokgen-desen-kolay"] = (s) => {
  if (s.kurgu === 1) { const A = duz(s.g * s.m), B = duz(s.g * s.r, 0.78); for (let d = 1; d <= 360; d++) { const t = (d * Math.PI) / 180; if (A.every((p) => icinde(A, don(p, t))) && B.every((p) => icinde(B, don(p, t)))) return d; } return NaN; }
  if (s.kurgu === 2) { const P = duz(s.n); return kosegenler(s.n).filter(([i, j]) => Math.abs(carpraz(P[i], P[j], [0, 0])) > 1e-7).length; }
  if (s.kurgu === 3) { const R = 0.5 / Math.sin(Math.PI / s.q), M0 = duz(s.q, R), j = Math.round(s.q / 4) || 1, l = s.q - j, L = kur(M0[j % s.q], M0[(j + 1) % s.q], s.p), Q = kur(M0[l], M0[(l + 1) % s.q], s.r); const yon = (P) => (carpraz(P[0], P[1], P[2]) > 0 ? P : [...P].reverse()); return yuv(kenarlar([M0, yon(L), yon(Q)]).filter((e) => e.kac === 1).reduce((t, e) => t + e.boy, 0) * s.a, 4); }
  if (s.kurgu === 4) { const P = duz(s.n), boyali = P.filter((_, i) => i % s.k === 0).map((p, i) => [(p[0] + P[(i * s.k + 1) % s.n][0]) / 2, (p[1] + P[(i * s.k + 1) % s.n][1]) / 2]); let c = 0; for (let h = 1; h < s.n; h++) if (boyali.every((p) => icinde(boyali, don(p, (2 * Math.PI * h) / s.n)))) c++; return c; }
  { const P = duz(s.n), ara = (p, q) => [p[0] + 0.3 * (q[0] - p[0]), p[1] + 0.3 * (q[1] - p[1])], Q = [ara(P[0], P[s.n - 1]), ara(P[0], P[1]), ...P.slice(1)]; return kosegenler(Q.length).length; }
};
S["mat-11-cokgen-desen-orta"] = (s) => {
  if (s.kurgu === 1) { const L = [...duz(s.p)]; duz(s.q).forEach((p) => { if (!icinde(L, p)) L.push(p); }); return kosegenler(L.length).length; }
  if (s.kurgu === 2) { const P = duz(s.n), A = P[0], K = P[s.k]; return kosegenler(s.n).filter(([i, j]) => carpraz(A, K, P[i]) * carpraz(A, K, P[j]) < -1e-9 && carpraz(P[i], P[j], A) * carpraz(P[i], P[j], K) < -1e-9).length; }
  if (s.kurgu === 3) { const P = duz(s.n), Q = []; P.forEach((p, i) => { const q = P[(i + 1) % s.n], a = [p[0] + (q[0] - p[0]) / 3, p[1] + (q[1] - p[1]) / 3], b = [p[0] + (2 * (q[0] - p[0])) / 3, p[1] + (2 * (q[1] - p[1])) / 3]; Q.push(p, a, kur(b, a, 3)[2], b); }); return Math.round(icAcilar(Q)); }
  if (s.kurgu === 4) { const n = s.n, P = duz(n), dik = (a, b, c) => Math.abs((P[a][0] - P[b][0]) * (P[c][0] - P[b][0]) + (P[a][1] - P[b][1]) * (P[c][1] - P[b][1])) < 1e-7; let t = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) for (let d = c + 1; d < n; d++) if (a < s.k && dik(a, b, c) && dik(b, c, d) && dik(c, d, a)) t++; return t; }
  { const P = duz(s.n, 1, -Math.PI / 2 - Math.PI / s.n); return kosegenler(s.n).filter(([i, j]) => Math.abs(P[i][1] - P[j][1]) < 1e-7).length; }
};
S["mat-11-cokgen-desen-zor"] = (s) => {
  if (s.kurgu === 1) { let c = 2; while ((c - 1) * (s.t - 1) < s.S) c++; const d = 1 + Math.SQRT2, L = []; for (let i = 0; i < s.t; i++) for (let j = 0; j < c; j++) L.push(duz(8, 0.5 / Math.sin(Math.PI / 8), Math.PI / 8, i * d, j * d)); return yuv(kenarlar(L).reduce((t, e) => t + e.boy, 0) * s.a, 4); }
  if (s.kurgu === 2) { for (let n = 7; n <= 400; n++) { const P = duz(n, 0.5 / Math.sin(Math.PI / n)), Z = []; P.forEach((p, i) => { const q = P[(i + 1) % n]; Z.push(p, kur(q, p, 3)[2]); }); const u = Z[Z.length - 1], w = Z[1], o = Z[0], uc = (Math.acos(((u[0] - o[0]) * (w[0] - o[0]) + (u[1] - o[1]) * (w[1] - o[1])) / uz(u, o) / uz(w, o)) * 180) / Math.PI; if (Math.abs(uc - s.t) < 1e-6) return yuv(Z.reduce((t, p, i) => t + uz(p, Z[(i + 1) % Z.length]), 0) * s.a, 4); } return NaN; }
  if (s.kurgu === 3) { let k = 1, top = 1; while (top < s.N) top += ++k; const L = []; for (let r = 0; r < k; r++) for (let i = 0; i < k - r; i++) L.push(duz(6, 1, Math.PI / 2, (i + r / 2) * Math.sqrt(3), 1.5 * r)); return yuv(kenarlar(L).filter((e) => e.kac === 1).reduce((t, e) => t + e.boy, 0) * s.a, 4); }
  if (s.kurgu === 4) { const V = (e, g) => { const K = [s.a, s.b, s.c, s.d, e, g], P = [[0, 0]]; K.forEach((x, i) => { const p = P[P.length - 1]; P.push([p[0] + x * Math.cos((i * Math.PI) / 3), p[1] + x * Math.sin((i * Math.PI) / 3)]); }); return P; }; for (let e = 1; e <= 30; e++) for (let g = 1; g <= 30; g++) { const P = V(e, g); if (uz(P[6], [0, 0]) < 1e-7) { const A = Math.abs(P.slice(0, 6).reduce((t, p, i) => t + p[0] * P[i + 1][1] - P[i + 1][0] * p[1], 0)) / 2; return Math.round(A / (Math.sqrt(3) / 4)); } } return NaN; }
  { for (let n = 5; n <= 200; n++) { const P = duz(n), d = kosegenler(n).map(([i, j]) => uz(P[i], P[j])), boy = [...new Set(d.map((x) => Math.round(x * 1e6)))], en = Math.max(...boy), say = d.filter((x) => Math.round(x * 1e6) === en).length; if (boy.length === s.L && say === (s.w === 1 ? n : n / 2)) return d.length; } return NaN; }
};
const Y = {
  1: (s) => { const t = (2 * Math.PI) / s.n, A = [1, 0], B = don(A, t), T = [A[0] + B[0], A[1] + B[1]], P = [[0, 0], A, T, B]; const aciDeg = (o, p, q) => (Math.acos(((p[0] - o[0]) * (q[0] - o[0]) + (p[1] - o[1]) * (q[1] - o[1])) / uz(o, p) / uz(o, q)) * 180) / Math.PI; const genis = aciDeg(A, [0, 0], T), Z = []; for (let i = 0; i < s.n; i++) Z.push(don(T, i * t), don(B, i * t)); const Q = Z.map((p) => p); return [genis, 2 * genis, Q.reduce((c, p, i) => c + uz(p, Q[(i + 1) % Q.length]), 0) * s.a]; },
  2: (s) => { const K = [s.a + s.d, 0], L = [s.a, s.a + s.d], M = [-s.d, s.a], N = [0, -s.d], P = [K, L, M, N]; const A = Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % 4]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; return [uz(K, L), A, Math.abs(carpraz([s.a, 0], K, L)) / 2]; },
  3: (s) => { const H = Array.from({ length: s.t }, (_, i) => duz(6, (i + 1) * s.a, 0)); const tel = H.reduce((t, P) => t + P.reduce((c, p, i) => c + uz(p, P[(i + 1) % 6]), 0), 0) + H[s.t - 1].reduce((t, p) => t + uz(p, [0, 0]), 0); let goz = 0; for (let r = 1; r < s.t; r++) for (let i = 0; i < 6; i++) goz++; const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % 6]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; return [tel, goz, (alan(H[s.t - 1]) - alan(H[s.t - 2])) / alan(H[0])]; },
  4: (s) => { const P = duz(6, s.a, (-2 * Math.PI) / 3), kes = (a, b, c, d) => { const den = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]), t = ((a[0] - c[0]) * (c[1] - d[1]) - (a[1] - c[1]) * (c[0] - d[0])) / den; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; }, T = [kes(P[0], P[1], P[2], P[3]), kes(P[2], P[3], P[4], P[5]), kes(P[4], P[5], P[0], P[1])]; const alan = (Q) => Math.abs(Q.reduce((t, p, i) => { const q = Q[(i + 1) % Q.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; return [T.reduce((t, p, i) => t + uz(p, T[(i + 1) % 3]), 0), alan(T) / alan(P), uz(T[0], [0, 0]) ** 2]; },
  5: (s) => { const kare = [[0, 0], [0, 1], [0, 2], [-1, 1], [1, 1]], hucre = (dx, dy) => kare.map(([x, y]) => [x + dx, y + dy]), P = [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [1, 2], [1, 3], [0, 3], [0, 2], [-1, 2], [-1, 1], [0, 1]]; const sinir = hucre(2, 1); let ortak = 0; hucre(0, 0).forEach(([x, y]) => sinir.forEach(([u, v]) => { if (Math.abs(x - u) + Math.abs(y - v) === 1) ortak++; })); const karoAlan = kare.length * s.a * s.a; let N = 0; while ((N + 1) * karoAlan <= s.F) N++; return [icAcilar(P), ortak * s.a, N]; },
};
S["yazili-mat-11-cokgen-desen"] = { parts: { 0: (s) => yuv(Y[s.kurgu](s)[0], 4), 1: (s) => yuv(Y[s.kurgu](s)[1], 4), 2: (s) => yuv(Y[s.kurgu](s)[2], 4) } };
module.exports = S;
