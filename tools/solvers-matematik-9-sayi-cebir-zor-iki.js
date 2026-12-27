// Matematik 9 · üslü/köklü, cebir problemleri ve gerçek sayı keşfi (questions/matematik-9-sayi-cebir-zor-iki.js) için
// bağımsız çözümler: parçalar sayılır, denklemler aday değerler taranarak, kökler karşılaştırmayla bulunur.
"use strict";
const S = {};
const ara = (f, lo, hi, adim = 1) => { for (let i = 0; lo + i * adim <= hi + 1e-9; i++) if (f(lo + i * adim)) return lo + i * adim; return NaN; };
const lg2 = (n) => { let k = 0; while (n > 1) { n /= 2; k++; } return n === 1 ? k : NaN; };
const kok = (n) => ara((k) => (k + 1) * (k + 1) > n, 0, 100000);
const ebob = (a, b) => (b ? ebob(b, a % b) : a);

S["mat-9-uslu-koklu-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = Math.sqrt(s.p * s.p * s.k), B = Math.sqrt(s.q * s.q * s.k);
    const kose = [[0, 0], [A + B, 0], [A + B, B], [A, B], [A, A], [0, A]];
    let c = 0; kose.forEach((p, i) => { const q = kose[(i + 1) % kose.length]; c += Math.hypot(q[0] - p[0], q[1] - p[1]); });
    return Math.round((c / Math.sqrt(s.k)) * 1e8) / 1e8;
  }
  if (k === 2) { const e = Math.round(Math.cbrt(2 ** (3 * s.m))), kc = Math.round(Math.cbrt(2 ** (3 * s.n))), adet = (e / kc) ** 3; return lg2(adet * kc); }
  if (k === 3) return (BigInt(2) ** BigInt(s.p) * BigInt(5) ** BigInt(s.q)).toString().length;
  if (k === 4) { const tel = Math.sqrt(s.k * s.p * s.p) + Math.sqrt(s.k * s.q * s.q); return Math.round((tel / 4) ** 2 * 1e8) / 1e8; }
  return lg2((8 ** s.a * 4 ** s.b * 2 ** s.c) / 16 ** s.d);
};

S["mat-9-cebir-problem-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const t = ara((t) => s.a * t + s.b * (s.N - t) === s.P, 0, s.N); return t - (s.N - t); }
  if (k === 2) return ara((d) => s.a * d - s.b * (s.N - s.e - d) === s.P, 0, s.N - s.e);
  if (k === 3) { for (let a = 1; a < s.P / 2; a++) { const b = s.P / 2 - a; if (a * b === s.A) return Math.round(Math.hypot(a, b) * 1e8) / 1e8; } return NaN; }
  if (k === 4) { const c = ara((c) => s.k * c + s.n === s.m * (c + s.n), 1, 100); return c + s.k * c; }
  for (let r = 2; r <= 60; r++) for (let q = 2; q <= 60; q++) if ((r + 2) * (q - 1) - r * q === s.D && (r - 1) * (q + 3) - r * q === s.E) return r * q;
  return NaN;
};

S["yazili-mat-9-sayi-kesif"] = { parts: {
  0: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) { let h = 1; for (let i = 1; i <= s.n; i++) h = Math.hypot(h, 1); return Math.round(h * h); }
    if (k === 2) return Math.round((s.s * s.s * Math.SQRT2) / Math.SQRT2);
    if (k === 3) { let a = s.c * s.d; while (a >= 10) a /= 10; return a; }
    if (k === 4) return kok(s.p * s.p + s.q * s.q);
    for (let n = 1; n <= 99; n++) { const m = ((10 * s.a + s.b) * n) / 99; if (Number.isInteger(m)) return m + n; }
    return NaN;
  },
  1: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) { let h2 = 1, i = 0; while (h2 !== s.m * s.m) { h2 += 1; i++; } return i; }
    if (k === 2) { const uzun = s.s * Math.SQRT2; return Math.round((Math.min(s.s, uzun / 2) / Math.SQRT2) * 1e8) / 1e8; }
    if (k === 3) { let t = s.c * s.d, n = s.e - 6; while (t >= 10) { t /= 10; n++; } return n; }
    if (k === 4) { const n = s.p * s.p + s.q * s.q, a = kok(n); let c = 0; for (let m = 1; m <= 400; m++) if (Math.sqrt(m) > a && Math.sqrt(m) < a + 1) c++; return c; }
    return ara((t) => Math.abs((10 * s.a + s.b) / 99 + (10 * s.b + s.a) / 99 - t / 9) < 1e-12, 0, 100);
  },
  2: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) { let c = 0; for (let i = 1; i <= s.N; i++) { const r = kok(i + 1); if (r * r === i + 1) c++; } return c; }
    if (k === 2) { let x = s.s, y = s.s * Math.SQRT2; for (let i = 0; i < s.n; i++) { [x, y] = [y / 2, x].sort((u, v) => u - v); } return Math.round((x * y) / Math.SQRT2 * 1e8) / 1e8; }
    if (k === 3) return (s.c * 10 ** s.e * s.d) / 10 ** 6 / 4e7;
    if (k === 4) { const n = s.p * s.p + s.q * s.q; return ara((L) => L * L >= 16 * n, 1, 1000); }
    let c = 0; const x = 10 * s.a + s.b, y = 10 * s.b + s.a; for (let m = 0; m <= 99; m++) if (m > Math.min(x, y) && m < Math.max(x, y)) c++; return c;
  },
} };
module.exports = S;
