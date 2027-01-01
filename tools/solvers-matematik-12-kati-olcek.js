// Matematik · questions/matematik-12-kati-olcek.js için bağımsız çözümler: ölçüler önce ayrı ayrı bulunur (yarıçap,
// ayrıt, yükseklik), hacim ve alanlar kendi formülleriyle (π = 3) hesaplanır; küp yapıları tek tek sayılır.
"use strict";
const S = {};
const PI = 3;
const kureV = (r) => (4 / 3) * PI * r ** 3, kureA = (r) => 4 * PI * r * r;
const pir = [[6, 3, 9], [6, 7, 11], [12, 6, 18], [12, 14, 22]];
const oran = [[1, 2, 3], [2, 3, 4], [1, 3, 4]];
const sise = [[2, 3], [2, 5], [3, 4], [3, 5]];
const ici = (n) => { let say = 0; for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) if (x > 0 && y > 0 && z > 0 && x < n - 1 && y < n - 1 && z < n - 1) say++; return say; };
const hipo = (k) => { const a = 3 * k, b = 4 * k, c = Math.hypot(a, b), h = (a * b) / c; return { a, b, c, h }; };
const yan = (s) => { const [p, , e] = pir[s.i - 1], h = Math.sqrt(e * e - 2 * p * p); return { p, e, h }; };
const kutuK = (s) => { const [a, b, c] = oran[s.i - 1], V = a * b * c * s.k ** 3; let k = 1; while (a * b * c * k ** 3 < V) k++; return { a, b, c, k }; };

S["mat-12-kati-olcek-kolay"] = (s) => {
  if (s.kurgu === 1) { const r = Math.cbrt(s.V / ((4 / 3) * PI)); return kureV(s.k * r); }
  if (s.kurgu === 2) { const tabanYuk = 3 * s.V; return tabanYuk; }
  if (s.kurgu === 3) { const a = (12 * s.a) / 12; return a * a * a; }
  if (s.kurgu === 4) { const a = [8, 12, 16, 20][s.i - 1], b = 2 * a; return a ** 3 / (b * b); }
  const bina = (s.m * s.k * s.k) / 100, maketM2 = bina / (s.k * s.k); return maketM2 * 10000;
};
S["mat-12-kati-paket-kolay"] = (s) => {
  if (s.kurgu === 1) { let t = 0; for (let i = 0; i < 6; i++) t += s.a * s.h; return t; }
  if (s.kurgu === 2) return 4 * s.r * 6 * s.r * s.h - 6 * PI * s.r * s.r * s.h;
  if (s.kurgu === 3) return s.a * s.L + s.a * s.L + s.a * s.L;
  if (s.kurgu === 4) return (s.a * s.a * s.h) / (s.a * s.a);
  const ayri = s.n ** 3 * 6 * s.a * s.a, buyuk = 6 * (s.n * s.a) ** 2; return ayri - buyuk;
};
S["mat-12-kati-olcek-zor"] = (s) => {
  if (s.kurgu === 1) { const { a, b, c, k } = kutuK(s); return 2 * (a * k * b * k + b * k * c * k + a * k * c * k); }
  if (s.kurgu === 2) { const [p, q] = sise[s.i - 1], V = s.m * p ** 3 * 10; return V * (q / p) ** 3; }
  if (s.kurgu === 3) { const r = Math.sqrt((12 * s.r * s.r) / (4 * PI)); return PI * r * r * 2 * r; }
  if (s.kurgu === 4) { const { c, h } = hipo(s.k); return (1 / 3) * PI * h * h * c; }
  const { p, h } = yan(s); return ((2 * p) ** 2 * h) / 3;
};
S["yazili-mat-12-kati-olcek"] = { parts: {
  0: (s) => { if (s.kurgu === 1) { const [p, q] = sise[s.i - 1]; return q / p; } if (s.kurgu === 2) return hipo(s.k).h; if (s.kurgu === 3) { const { c, k } = kutuK(s); return c * k; } if (s.kurgu === 4) return kureV(s.r); return yan(s).h; },
  1: (s) => { if (s.kurgu === 1) { const [p, q] = sise[s.i - 1]; return s.m * p * p * (q / p) ** 2; } if (s.kurgu === 2) { const { c, h } = hipo(s.k); return (PI * h * h * c) / 3; } if (s.kurgu === 3) { const { a, b, c, k } = kutuK(s); return 2 * k * k * (a * b + b * c + a * c); } if (s.kurgu === 4) return kureV(s.k * s.r) / kureV(s.r); const { p, h } = yan(s); return ((2 * p) ** 2 * h) / 3; },
  2: (s) => { if (s.kurgu === 1) { const [p, q] = sise[s.i - 1]; return s.m * p ** 3 * 10 * (q / p) ** 3; } if (s.kurgu === 2) { const { a, b, h } = hipo(s.k); return PI * h * a + PI * h * b; } if (s.kurgu === 3) { const { a, b, c, k } = kutuK(s); return 4 * k * (a + b + c); } if (s.kurgu === 4) return kureA(s.k * s.r) - kureA(s.r); const { p, h } = yan(s); return Math.hypot(p, h); },
} };
S["yazili-mat-12-kati-paket"] = { parts: {
  0: (s) => { if (s.kurgu === 1) return 4 * s.r * 6 * s.r * s.h; if (s.kurgu === 2) return 6 * s.a * s.h; if (s.kurgu === 3) return s.n * s.a; if (s.kurgu === 4) return 3 * s.a * s.L + 2 * s.T; return s.a * s.a * s.h; },
  1: (s) => { if (s.kurgu === 1) return 6 * PI * s.r * s.r * s.h; if (s.kurgu === 2) return 6 * s.T; if (s.kurgu === 3) return 6 * (s.n * s.a) ** 2; if (s.kurgu === 4) return s.T * s.L; return (s.a * s.a * s.h * (1 + s.p / 100)) / (s.a * s.a); },
  2: (s) => { if (s.kurgu === 1) { const K = 24 * s.r * s.r * s.h; return ((K - 6 * PI * s.r * s.r * s.h) / K) * 100; } if (s.kurgu === 2) return 6 * s.T * s.h; if (s.kurgu === 3) return ici(s.n); if (s.kurgu === 4) return s.n * (3 * s.a * s.L + 2 * s.T); return 4 * s.a * s.h * (1 + s.p / 100); },
} };
module.exports = S;
