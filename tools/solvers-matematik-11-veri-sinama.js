// Matematik · questions/matematik-11-veri-sinama.js için bağımsız çözümler: veriler listeye dökülüp taranır ve
// sayılır; doğrular iki noktasından kurulur, bilinmeyen değerler adım adım denenerek bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const sira = (s, ad, n) => Array.from({ length: n }, (_, i) => s[ad + (i + 1)]);
const en = (l) => Math.max(...l), az = (l) => Math.min(...l);
const top = (l) => l.reduce((t, x) => t + x, 0);
// (x1, y1), (x2, y2) noktalarından geçen doğrunun x'teki değeri
const dogru = (x1, y1, x2, y2) => (x) => y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
const ilk = (kosul, bas = 0, adim = 1, son = 1e5) => { for (let x = bas; x <= son; x += adim) if (kosul(x)) return x; return NaN; };

S["mat-11-veri-sinama-kolay"] = (s) => {
  if (s.kurgu === 1) { const y = sira(s, "e", 8).map((e, i) => e + i + 1); return y.filter((q, i) => i && q < y[i - 1]).length; }
  if (s.kurgu === 2) { const H = [s.h]; sira(s, "d", 6).forEach((d) => H.push(H[H.length - 1] + d)); return ilk((k) => !H.every((q, i) => !i || q - H[i - 1] >= k)) - 1; }
  if (s.kurgu === 3) { return sira(s, "e", 9).map((e, i) => [i + 1, 2 * (9 - (i + 1) + e) + 18]).filter(([x, y]) => x >= s.t && !(y < s.s)).length; }
  if (s.kurgu === 4) { return sira(s, "g", 7).map((g, i) => [2 * (i + 1) + s.c + g, 2 * (i + 1) + s.c]).filter(([yeni, eski]) => !(yeni > eski)).length; }
  if (s.kurgu === 5) { const f = dogru(2, s.n + 2 * s.m, 6, s.n + 6 * s.m); return yuv(2 * f(4) - f(8)); }
};
S["mat-11-veri-sinama-orta"] = (s) => {
  if (s.kurgu === 1) { const P = sira(s, "e", 6).map((e, i) => [i + 5, 10 * (i + 1 + e)]); let c = 0; P.forEach((a) => P.forEach((b) => { if (a[0] > b[0] && a[1] < b[1]) c++; })); return c; }
  if (s.kurgu === 2) { const v = sira(s, "r", 8); v[s.p - 1] = -s.R; v[s.q - 1] = Math.max(v[s.q - 1], 2); const dip = az(v); return ilk((x) => s.m * x + s.n + dip >= s.T); }
  if (s.kurgu === 3) { const L = [[s.va, s.c * s.va], [s.vb, s.a * s.vb], [s.vc, s.rc * s.vc], [s.vd, s.rd * s.vd], [s.ve, s.re * s.ve]]; const azK = L.reduce((p, q) => (q[1] < p[1] ? q : p)), cokK = L.reduce((p, q) => (q[1] > p[1] ? q : p)); return yuv(azK[1] / azK[0] - cokK[1] / cokK[0]); }
  if (s.kurgu === 4) { const t = Array.from({ length: 8 }, (_, i) => s.S - Math.min(i, s.c - 1) * s.d), f = dogru(1, t[0], 2, t[1]); return yuv(t[7] - f(8)); }
  if (s.kurgu === 5) { const b = sira(s, "u", 5).map((u, i) => (u * (i + 1)) / (i + 1)).sort((p, q) => p - q); return yuv(b[4] - b[0]); }
};
S["mat-11-veri-sinama-zor"] = (s) => {
  if (s.kurgu === 1) { const A = (x) => s.m * x + s.nB + s.g, B = (x) => s.m * x + s.nB; return ilk((k) => B(k / 2) >= A(s.x0), 0) / 2; }
  if (s.kurgu === 2) { const ort = (l) => top(l) / l.length, f = dogru(ort([1, 2, 3]), ort([s.h1, s.h2, s.h3]), ort([4, 5, 6]), ort([s.h4, s.h5, s.h6])); return yuv(s.T - f(10), 4); }
  if (s.kurgu === 3) { const once = dogru(0, 2 * s.B, 12, 2 * s.B - 12 * s.m1), sonra = dogru(0, s.A, 12, s.A - 12 * s.m2); return yuv(sonra(6) - once(6) / 2, 4); }
  if (s.kurgu === 4) { const W = [2, 3, 4, 6, 8], T = W.map((w, i) => (24 * s.q) / w + (i + 1 === s.j ? s.e : 0)), P = W.map((w, i) => w * T[i]); const k = P.find((p) => P.filter((r) => Math.abs(r - p) < 1e-9).length >= 4), i = P.findIndex((p) => Math.abs(p - k) > 1e-9); return yuv(T[i] - k / W[i], 4); }
  if (s.kurgu === 5) { const f = dogru(1, s.c + s.n, 5, 5 * s.c + s.n); let reklam = 0; for (let i = 0; i < s.D; i++) reklam += s.L; return yuv(f(s.D) - reklam, 4); }
};
S["yazili-mat-11-veri-sinama"] = { parts: (() => {
  const kurs = (s) => dogru(2, 2 * s.k + s.n, 6, 6 * s.k + s.n);
  const ayak = (s) => { const L = [[29, s.p + s.e1], [30, s.p + s.m1], [31, s.p], [35, s.q + s.e2], [36, s.q + s.m2], [37, s.q]]; const ort = (l) => top(l.map((x) => x[1])) / l.length; return { L, fark: ort(L.filter((x) => x[0] > 33)) - ort(L.filter((x) => x[0] < 33)) }; };
  const firin = (s) => [3, 4, 5, 7, 8, 10, 13].map((x, i) => [x, x + s["d" + (i + 1)]]);
  const cay = (s) => { const t = [s.T]; [s.r, s.r - s.a, s.r - s.a - 1, s.r - s.a - 2].forEach((d) => t.push(t[t.length - 1] - 5 * d)); return t; };
  const F = [
    [(s) => kurs(s)(3) - kurs(s)(2), (s) => kurs(s)(10), (s) => { let p = s.n; for (let h = 0; h < 10; h++) p += s.c; return p - kurs(s)(10); }],
    [(s) => ayak(s).fark, (s) => ayak(s).L[0][1] - ayak(s).L[2][1], (s) => ayak(s).L[3][1] - ayak(s).L[5][1]],
    [(s) => firin(s).filter(([x, y]) => y < x).length, (s) => top(firin(s).map(([x, y]) => ilk((k) => y + k >= x))), (s) => firin(s).find((p) => p[0] === 10)[1] / 10],
    [(s) => (cay(s)[0] - cay(s)[1]) / 5, (s) => (cay(s)[3] - cay(s)[4]) / 5, (s) => cay(s)[4] - dogru(0, cay(s)[0], 5, cay(s)[1])(20)],
    [(s) => dogru(0, s.n, 1, s.n + s.m)(30), (s) => dogru(0, s.n, 1, s.n + s.m)(30) - s.z, (s) => ilk((x) => s.m * x + s.n >= s.z, 0)],
  ];
  return [0, 1, 2].map((i) => (s) => yuv(F[s.kurgu - 1][i](s), 4));
})() };
module.exports = S;
