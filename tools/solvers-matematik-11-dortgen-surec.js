// Matematik · questions/matematik-11-dortgen-surec.js için bağımsız çözümler: şekiller koordinatla kurulur,
// uzunluk ve alanlar koordinattan (ayakkabı bağı formülü, ızgara sayımı) ölçülür, bilinmeyenler aramayla bulunur.
"use strict";
const S = {};
const yuv = (x, k = 6) => Math.round(x * 10 ** k) / 10 ** k;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const cevre = (p) => p.reduce((t, q, i) => t + uz(q, p[(i + 1) % p.length]), 0);
const alan = (p) => Math.abs(p.reduce((t, q, i) => { const r = p[(i + 1) % p.length]; return t + q[0] * r[1] - r[0] * q[1]; }, 0)) / 2;
const dik = (a, b) => [[0, 0], [a, 0], [a, b], [0, b]];
// artan g için kök
const kok = (g, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) < 0) lo = m; else hi = m; } return (lo + hi) / 2; };
const T1 = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [20, 21, 29]];
const T2 = [[5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25], [16, 12, 20], [15, 8, 17], [12, 5, 13], [20, 21, 29]];
const H3 = [[5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]];
const T4 = [[4, 3], [8, 6], [12, 5], [8, 15], [12, 9], [24, 7], [16, 30], [24, 10], [20, 21], [12, 35]];
const T5 = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [20, 21, 29]];
const IK = [[5, 12, 13, 9, 15], [9, 12, 15, 16, 20], [8, 15, 17, 20, 25], [6, 8, 10, 15, 17], [12, 16, 20, 30, 34], [7, 24, 25, 10, 26], [18, 24, 30, 32, 40], [15, 20, 25, 21, 29]];
const kat = (t, s) => t[s.i - 1].map((x) => x * s.k);

S["mat-11-dortgen-surec-kolay"] = (s) => {
  if (s.kurgu === 1) { const q = kok((w) => cevre(dik(w, s.p)) - cevre(dik(s.s, s.s)), 0, 1000); return yuv(alan(dik(q, s.p)), 4); }
  if (s.kurgu === 2) { const [a, b] = kat(T1, s); return yuv(cevre([[a, 0], [0, b], [-a, 0], [0, -b]]), 5); }
  if (s.kurgu === 3) { const [p, , c] = kat(T1, s), q = kok((h) => Math.hypot(p, h) - c, 0, 1000); return yuv(cevre(dik(2 * p, (4 * (p * q / 2)) / (2 * p))), 5); }
  if (s.kurgu === 4) { let t = 0; for (let k = 0; ; k++) { const x = k * s.d; if (x + s.d + s.w > s.L) break; t += alan([[x, 0], [x + s.d, 0], [x + s.d + s.w, s.w], [x + s.w, s.w]]); } return yuv(t, 4); }
  { let n = 0; for (let x = 0; x < s.a + s.p; x++) for (let y = 0; y < s.a + s.q; y++) { const ic = (dx, dy) => x >= dx && x < dx + s.a && y >= dy && y < dy + s.a; if (ic(0, 0) || ic(s.p, s.q)) n++; } return n; }
};
S["mat-11-dortgen-surec-orta"] = (s) => {
  if (s.kurgu === 1) { const [, h, l] = kat(T1, s), art = 2 * (l - h); return yuv(kok((x) => cevre([[0, 0], [s.a, 0], [s.a + x, h], [x, h]]) - cevre(dik(s.a, h)) - art, 0, 2000), 5); }
  if (s.kurgu === 2) {
    const h = Math.sqrt(s.l ** 2 - ((s.a - s.c) / 2) ** 2), d = (s.a - s.c) / 2, A = [0, 0], B = [s.a, 0], C = [s.a - d, h], D = [d, h], orta = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const E = orta(A, D), F = orta(B, C), don = (p) => [2 * F[0] - p[0], 2 * F[1] - p[1]];
    const P0 = cevre([A, B, C, D]), Q = cevre([A, don(D), don(E), E]);
    // m ve ℓ: 2m + 2ℓ = P0, 4m + ℓ = Q
    return yuv(kok((m) => 4 * m + (P0 - 2 * m) / 2 - Q, 0, 1000), 5);
  }
  if (s.kurgu === 3) { const [d, h, l] = kat(T2, s), tam = cevre([[-s.c - d, 0], [s.c + d, 0], [s.c, h], [-s.c, h]]), yari = cevre([[0, 0], [s.c + d, 0], [s.c, h], [0, h]]); return l > 0 ? yuv(yari - tam / 2, 5) : NaN; }
  if (s.kurgu === 4) { const S0 = s.a * s.b - (s.b * s.b) / 2; return yuv(kok((x) => alan([[0, 0], [x, 0], [x, s.b], [s.b, s.b]]) - S0, s.b, 1000), 5); }
  { const T = (3 * s.a * s.a) / 4 + s.b * s.b;
    // döndürülmüş ikinci kare ile birinci karenin ortak alanı ızgarada sayılır
    const birlik = (a) => { const N = 400, h = a / N, c = Math.cos(0.35), si = Math.sin(0.35); let n = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = -a / 2 + (i + 0.5) * h, y = -a / 2 + (j + 0.5) * h, u = x * c + y * si, v = -x * si + y * c; if (u >= 0 && v >= 0 && u <= s.b && v <= s.b) n++; } return a * a + s.b * s.b - n * h * h; };
    const a = kok((z) => birlik(z) - T, 1, 100); return Math.round(a) ** 2; }
};
S["mat-11-dortgen-surec-zor"] = (s) => {
  if (s.kurgu === 1) { const [b, , a] = kat(H3, s); const t = kok((q) => { const D = [b * Math.cos(q), b * Math.sin(q)]; return -(D[0] * (a - D[0]) - D[1] * D[1]); }, 0.01, Math.PI / 2); const D = [b * Math.cos(t), b * Math.sin(t)]; return yuv(a * b - alan([[0, 0], [a, 0], [a + D[0], D[1]], D]), 4); }
  if (s.kurgu === 2) { const a = (T4[s.i - 1][0] * s.k) / 2, b = T4[s.i - 1][1] * s.k, p = [[0, 0], [a, 0], [2 * a, b], [a, b]]; return yuv(Math.max(uz(p[0], p[2]), uz(p[1], p[3])), 5); }
  if (s.kurgu === 3) { const fark = (s.h * s.d) / 2; return yuv(kok((a) => { const c = 2 * s.m - a; return alan([[0, 0], [a, 0], [(a + s.m) / 2, s.h / 2], [(a - s.m) / 2, s.h / 2]]) - alan([[0, 0], [s.m, 0], [(s.m + c) / 2, s.h / 2], [(s.m - c) / 2, s.h / 2]]) - fark; }, s.m, 2 * s.m), 5); }
  if (s.kurgu === 4) { const [d, , l] = kat(T2, s), h = kok((y) => Math.hypot(d, y) - l, 0, 1000), a = s.c + 2 * d; return yuv(cevre([[0, 0], [a, 0], [a - d, h], [d, h]]) - cevre(dik(s.c + d, h)), 5); }
  { const [e, p, h] = kat(T5, s), a = e + h; return yuv(kok((x) => x - Math.hypot(p, a - x), 0, a), 5); }
};
const yazi = (s) => {
  if (s.kurgu === 1) { let boy = s.a, en = s.b, n = 0; const P = [], X = Math.floor(2 * (2 ** (s.n - 1) * s.a + s.b / 2 ** (s.n - 1))) + 10 * s.z; let ilk = null; while (ilk === null || n < 2) { boy *= 2; en /= 2; n++; P.push(cevre(dik(boy, en))); if (ilk === null && P[n - 1] > X) ilk = n; } return [P[0], P[1], ilk]; }
  if (s.kurgu === 2) { const [d, h] = kat(T2, s), p = [[0, 0], [s.q, 0], [s.q + d, h], [0, h]]; return [yuv(alan(p), 4), yuv(uz(p[1], p[2]), 5), yuv(cevre([[-s.q, 0], [s.q, 0], [s.q + d, h], [-s.q - d, h]]), 5)]; }
  if (s.kurgu === 3) { const [, h, l, , r] = kat(IK, s), x = kok((t) => Math.hypot(t, h) - l, 0, 1000), y = kok((t) => Math.hypot(t, h) - r, 0, 1000); const A = [0, 0], B = [x, -h], C = [x + y, 0], D = [x, h], K = alan([A, B, C, D]);
    // paralelkenar: ABC üçgeni ve onun AC'nin orta noktasına göre döndürülmüşü
    const P = [A, B, C, [x + y - x, h]]; return [yuv(K, 4), yuv(cevre(P), 5), yuv(alan(P) / uz(P[1], P[2]), 2)]; }
  if (s.kurgu === 4) { const ort = (t) => s.s * Math.max(0, Math.min(s.v * t, s.w) - Math.max(s.v * t - s.s, 0)); const dt = 0.001; let tam = 0, herhangi = 0; for (let t = dt / 2; t < (s.w + 2 * s.s) / s.v; t += dt) { const a = ort(t); if (a > s.s * s.s - 1e-9) tam += dt; if (a > 1e-9) herhangi += dt; } return [yuv(ort(s.t), 5), Math.round(tam), Math.round(herhangi)]; }
  { const [x, h, , y] = kat(IK, s), a = x + y - s.c, A = [0, 0], B = [a, 0], C = [x + s.c, h], D = [x, h], M = [(B[0] + C[0]) / 2, h / 2], E = [2 * M[0] - D[0], 2 * M[1] - D[1]]; return [yuv(uz(A, E), 5), yuv(alan([A, D, E]), 4), yuv(cevre([A, D, E]), 5)]; }
};
S["yazili-mat-11-dortgen-surec"] = { parts: { 0: (s) => yazi(s)[0], 1: (s) => yazi(s)[1], 2: (s) => yazi(s)[2] } };
module.exports = S;
