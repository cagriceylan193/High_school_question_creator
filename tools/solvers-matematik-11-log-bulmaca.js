// Matematik · questions/matematik-11-log-bulmaca.js için bağımsız çözümler: tarama, sayma ve sayısal kök bulma.
"use strict";
const S = {};
const lg = (b, x) => Math.log(x) / Math.log(b);
const tam = (t) => Math.abs(t - Math.round(t)) < 1e-9;
const ilk = (f, lo, hi) => { for (let x = lo; x <= hi; x++) if (f(x)) return x; return NaN; };
const tek = (l) => (l.length === 1 ? l[0] : NaN);
const yakin = (a, b) => Math.abs(a - b) < 1e-9;

S["mat-11-log-bulmaca-kolay"] = (s) => {
  const L = (x) => lg(s.b, x);
  if (s.kurgu === 1) { const h = [s.p, s.q, s.r].reduce((t, e) => t + L(s.b ** e), 0); return ilk((x) => yakin(L(s.b ** s.s) + L(s.b ** s.t) + L(x), h), 1, 100000); }
  if (s.kurgu === 2) return tek(Array.from({ length: 200 }, (_, i) => i + 2).filter((a) => yakin(lg(a, s.c * s.a ** s.k) - lg(a, s.c), s.k)));
  if (s.kurgu === 3) { const K = [s.m, s.m + s.g, s.m + s.g + s.h, s.m + s.g + s.h + s.i, s.m * s.n].map((e) => s.b ** e); let en = 0; K.forEach((a, i) => K.forEach((c, j) => { if (i !== j) en = Math.max(en, lg(a, c)); })); return Math.round(en * 1e6) / 1e6; }
  if (s.kurgu === 4) { const A = ilk((x) => yakin(L(s.b ** s.i) * L(x), s.i * s.j), 2, 2e6); return Math.round(L(s.b ** s.i * A) * 1e6) / 1e6; }
  const sol = lg(s.a, s.a ** s.p) + lg(s.c, s.c ** s.q);
  return ilk((x) => yakin(lg(s.d, s.d ** s.r) + lg(s.e, x), sol), 1, 100000);
};

S["mat-11-log-bulmaca-orta"] = (s) => {
  if (s.kurgu === 1) { const L = (x) => lg(s.b, x), k = [s.i + s.j, s.i + s.k, s.j + s.k], U = Array.from({ length: 11 }, (_, e) => s.b ** e), C = []; U.forEach((x) => U.forEach((y) => U.forEach((z) => { if (yakin(L(x * y), k[0]) && yakin(L(x * z), k[1]) && yakin(L(y * z), k[2])) C.push(x); }))); return tek(C); }
  if (s.kurgu === 2) {
    // her satırın sayısal değeri hesaplanır; değeri ilk değişen satır aranır
    const L = (x) => lg(s.b, x), dogru = [L(s.b ** s.m), L(s.c * s.c), L(s.d * s.g), lg(s.b * s.b, s.z), L(s.w / s.c)];
    const yeni = [s.h === 1 ? s.b ** s.m : s.m, s.h === 2 ? L(s.c) ** 2 : 2 * L(s.c), s.h === 3 ? L(s.d) * L(s.g) : L(s.d) + L(s.g), s.h === 4 ? 2 * L(s.z) : L(s.z) / 2, s.h === 5 ? L(s.w) / L(s.c) : L(s.w) - L(s.c)];
    const deger = (k) => dogru.reduce((t, x, i) => t + (i < k ? yeni[i] : x), 0);
    return ilk((k) => Math.abs(deger(k) - deger(0)) > 1e-6, 1, 5);
  }
  if (s.kurgu === 3) { const C = []; for (let N = s.lo + 1; N < s.hi; N++) if (tam(lg(s.b ** s.m, N)) && tam(lg(s.b ** s.n, N))) C.push(N); return tek(C); }
  if (s.kurgu === 4) { const C = []; for (let k = -3; k < 25; k++) { let t = 0; for (let i = 0; i < s.n; i++) t += s.b ** (k + i); if (yakin(t, s.T)) C.push(s.b ** (k + s.n - 1)); } return tek(C); }
  const k = ilk((t) => t ** s.b + s.c === s.x1, 1, 100);
  return ilk((x) => yakin(lg(s.b, x - s.c), k), s.c + 1, 100000);
};

S["mat-11-log-bulmaca-zor"] = (s) => {
  if (s.kurgu === 1) {
    const ust = [s.c + s.a, s.c - s.a - s.d, s.c + s.d], T = ust[0] + ust[1] + ust[2], C = [];
    for (let m = 0; m <= 25; m++) for (let l = -25; l <= 50; l++) {
      const K = [ust, [l, m, T - l - m], [T - ust[0] - l, T - ust[1] - m, T - ust[2] - (T - l - m)]];
      const H = [...K, ...[0, 1, 2].map((j) => K.map((r) => r[j])), [K[0][0], K[1][1], K[2][2]], [K[0][2], K[1][1], K[2][0]]];
      if (H.every((r) => r[0] + r[1] + r[2] === T)) C.push(K[2][s.j - 1]);
    }
    return s.b ** tek(C);
  }
  if (s.kurgu === 2) { let t = 0, carpim = 1; for (let n = s.b; n <= s.N; n++) { carpim *= lg(n, n + 1); if (Math.abs(carpim - Math.round(carpim)) < 1e-7) t += n; } return t; }
  if (s.kurgu === 3) { const C = []; for (let A = 2; A <= 20000; A++) { const B = A + s.d; if (Math.abs(lg(A, B) - s.p / s.q) < 1e-11) C.push(A + B); } return tek(C); }
  if (s.kurgu === 4) { let t = 0; const son = s.k * s.k + s.k; for (let x = s.k + 1; x <= son; x++) if ((s.k * x) % (x - s.k) === 0) t++; return t; }
  const C = []; for (let N = s.lo + 1; N < s.hi; N++) if (tam(lg(s.p, N)) && tam(lg(s.q, N + s.c))) C.push(N); return tek(C);
};

const say = (l, f) => l.filter(f).length;
const aralik = (n) => Array.from({ length: n }, (_, i) => i + 1);
S["yazili-mat-11-log-bulmaca"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return Math.round(lg(s.b, s.b ** s.p) * 1e6) / 1e6;
    if (s.kurgu === 2) return Math.round(lg(s.b, s.b ** s.r * s.b ** s.c) * 1e6) / 1e6;
    if (s.kurgu === 3) return ilk((x) => s.b ** x === s.b ** s.m, 0, 60);
    if (s.kurgu === 4) return ilk((x) => yakin(2 * lg(s.b, x), s.u + s.w + s.u - s.w), 1, 100000);
    return Math.round(lg(2, 2 ** s.z * 4 ** s.w) * 1e6) / 1e6;
  },
  1: (s) => {
    if (s.kurgu === 1) return ilk((x) => yakin(lg(s.b, s.b ** s.p) + lg(s.b, x), s.s), 1, 100000);
    if (s.kurgu === 2) return ilk((x) => yakin(lg(s.b, s.b ** s.r * x), s.r + s.d), 1, 100000);
    if (s.kurgu === 3) return ilk((R) => yakin(lg(s.m, R), s.k), 1, 100000);
    if (s.kurgu === 4) return ilk((y) => yakin(lg(s.b, s.b ** s.u / y), s.u - s.w), 1, 100000);
    let t = 0; aralik(s.f).forEach((m) => aralik(s.f).forEach((n) => { if (yakin(lg(2, 2 ** m * 4 ** n), s.s + 1)) t++; })); return t;
  },
  2: (s) => {
    if (s.kurgu === 1) { let t = 0, i = 0; while (t < (s.n * (s.n + 1)) / 2) { i++; t += lg(s.b, s.b ** i); t = Math.round(t * 1e6) / 1e6; } return i + 1; }
    if (s.kurgu === 2) return Math.round([s.r, s.s].reduce((t, r) => t + [s.c, s.d].reduce((q, c) => q + lg(s.b, s.b ** r * s.b ** c), 0), 0) * 1e6) / 1e6;
    if (s.kurgu === 3) { const R = s.m ** s.k; return Math.round((s.t * Math.log(s.m)) / Math.log(R) * 100) / 100; }
    if (s.kurgu === 4) return Math.round(lg(s.b ** s.w, s.b ** s.u) * 1e6) / 1e6;
    return say(aralik(s.f).flatMap((m) => aralik(s.f).map((n) => lg(4, 2 ** m * 4 ** n))), tam);
  },
} };
module.exports = S;
