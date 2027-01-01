// Matematik · questions/matematik-11-fonksiyon-tahmin.js için bağımsız çözümler: bilinmeyen katsayılar aday taramasıyla bulunur,
// grafikler nokta nokta okunur, kural bulunduktan sonra yeni değer uygulanarak hesaplanır.
"use strict";
const S = {};
const E = 1e-7;
const esit = (a, b) => Math.abs(a - b) < E;
const ara = (a, b, kos, adim = 1) => { for (let i = 0; i <= Math.round((b - a) / adim); i++) { const x = a + i * adim; if (kos(x)) return x; } return NaN; };
// iki bilinmeyenli tarama
const ikili = (l1, h1, l2, h2, kos) => { for (let i = l1; i <= h1; i++) for (let j = l2; j <= h2; j++) if (kos(i, j)) return [i, j]; return [NaN, NaN]; };
// parçalı doğrusal: noktalardan değer okuma
const oku = (P) => (x) => { for (let i = 1; i < P.length; i++) if (x >= P[i - 1][0] - E && x <= P[i][0] + E) return P[i - 1][1] + ((P[i][1] - P[i - 1][1]) * (x - P[i - 1][0])) / (P[i][0] - P[i - 1][0]); return NaN; };
const zik = (s) => oku([[0, s.v0], [2, s.v1], [4, s.v2], [6, s.v3]]);
const yigin = (v0, adimlar) => adimlar.reduce((l, d) => l.concat(l[l.length - 1] + d), [v0]);

S["mat-11-fonksiyon-tahmin-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = zik(s), k = ara(1, 20, (k) => esit(k * f(2 * s.i), s.R)); return k * f(2 * s.j); }
  if (s.kurgu === 2) { const F = yigin(s.p1, [s.s1, s.s2, s.s3]), a = ara(0, 50, (a) => F[s.j - 1] + a * s.j === s.H); let t = F[s.X - 1]; for (let i = 0; i < s.X; i++) t += a; return t; }
  if (s.kurgu === 3) { const F = yigin(s.v0, [s.d1, s.d2, s.d3, s.d4, s.d5, s.d6]), d = [1, 2, 3, 4, 5, 6, 7, 8].filter((d) => F[s.p - d] === s.w); return d.length === 1 ? F[s.T - d[0]] : NaN; }
  if (s.kurgu === 4) { const F = yigin(0, [s.d1, s.d2, s.d3]), C = ara(0, 100, (C) => C - F[s.i] === s.R); return C - F[s.j]; }
  const [a, b] = ikili(1, 20, 0, 100, (a, b) => a * s.p ** 2 + b === s.P && a * s.q ** 2 + b === s.Q); return a * s.s ** 2 + b;
};
S["mat-11-fonksiyon-tahmin-orta"] = (s) => {
  if (s.kurgu === 1) { const [m, n] = ikili(1, 10, 1, 10, (m, n) => m * s.f1 + n * s.g1 === s.h1 && m * s.f2 + n * s.g2 === s.h2); return m * s.f3 + n * s.g3; }
  if (s.kurgu === 2) {
    const f = oku([[0, 0], [s.a, s.H], [s.b, 0]]);
    const k = ara(1, 10, (k) => esit(f(s.P / k), s.H));
    return ara(s.P, 200, (t) => esit(f(t / k), 0), 0.5);
  }
  if (s.kurgu === 3) { const f = zik(s), m = ara(0, 30, (m) => esit(m - (f(2 * s.i) - m), s.r)), g = (x) => m - (f(x) - m); return f(2 * s.j) * g(2 * s.j); }
  if (s.kurgu === 4) {
    const kenar = (t1, t2) => ikili(0, 40, 0, 40, (x, y) => x + y === t1 && x - y === t2);
    const [f1, g1] = kenar(s.s1, s.d1), [f2, g2] = kenar(s.s2, s.d2);
    let f = f1, g = g1; for (let t = 1; t < s.T; t++) { f += f2 - f1; g += g2 - g1; }
    return f * g;
  }
  const a = ara(1, 3000, (a) => esit(a / s.n1 - a / s.n2, s.A - s.B)), b = s.A - a / s.n1; return ara(1, 200, (n) => esit(a / n + b, s.W));
};
S["mat-11-fonksiyon-tahmin-zor"] = (s) => {
  if (s.kurgu === 1) {
    const e = s.s + s.w, f = oku([[0, 0], [s.s, s.h], [e, 0]]);
    const Ax = s.a, Ay = s.b, Bx = s.a + s.s, By = s.k * s.h + s.b;
    const c = Ax, d = Ay, k = ara(1, 10, (k) => esit(k * f(Bx - c) + d, By));
    return k * f(s.X - c) + d;
  }
  if (s.kurgu === 2) { const [a, b] = ikili(1, 20, 0, 40, (a, b) => (a * s.p + b) ** 2 === s.P && (a * s.q + b) ** 2 === s.Q); return (a * s.s + b) ** 2; }
  if (s.kurgu === 3) {
    const g1 = ara(1, 500, (g) => g * s.f1 === s.R1), g2 = ara(1, 500, (g) => g * (s.f1 + s.df) === s.R2);
    let f = s.f1, g = g1; for (let x = 1; x < s.X; x++) { f += s.df; g += g2 - g1; }
    return f * g;
  }
  if (s.kurgu === 4) { const b = ara(-50, 100, (b) => { const f = (x) => s.a * x + b; return f(f(1)) === s.w; }); return s.a * s.X + b; }
  const f = (x) => s.a * x + s.c, [m, n] = ikili(-20, 20, -20, 40, (m, n) => f(m + n) === s.h1 && f(2 * m + n) === s.h2); return m * f(s.p) + n;
};
const y = [
  (s) => {
    const m = s.m, f = (x) => (x % 2 ? (x + 1) / 2 : m + x / 2), yeni = [];
    for (let x = 1; x <= 2 * m; x++) yeni[f(x)] = x;
    return [f(2 * s.j), yeni[s.P], f(f(s.z))];
  },
  (s) => {
    const y1 = s.a * s.x1 + s.b, y2 = s.a * s.x2 + s.b, [a, b] = ikili(1, 20, 0, 100, (a, b) => a * s.x1 + b === y1 && a * s.x2 + b === y2), f = (x) => a * x + b;
    return [f(s.X), ara(1, 100, (x) => f(x) === s.a * s.W + s.b), ara(1, 100, (x) => f(x) === (s.a + s.d) * x)];
  },
  (s) => {
    const F = [s.t1, s.t2, s.t3, s.t4], g1 = s.a * s.t1 + s.b, g2 = s.a * s.t2 + s.b, [a, b] = ikili(1, 20, 0, 100, (a, b) => a * s.t1 + b === g1 && a * s.t2 + b === g2), g = (x) => a * F[x - 1] + b;
    return [g(3), ara(1, 4, (x) => g(x) === s.a * s.t4 + s.b), g(4) - F[3]];
  },
  (s) => {
    const f1 = s.a * 2 + s.b, f3 = s.a * 8 + s.b, [a, b] = ikili(1, 20, 0, 100, (a, b) => a * 2 + b === f1 && a * 8 + b === f3), f = (x) => a * 2 ** x + b;
    return [f(0), f(s.n), ara(0, 20, (x) => f(x) === s.a * 2 ** s.w + s.b)];
  },
  (s) => {
    const f = zik(s);
    const tepe = (c) => { let en = -1e9, yer = NaN; for (let i = 0; i <= 600; i++) { const x = c - 6 + i / 100, v = f(Math.min(6, Math.max(0, c - x))); if (v > en + E) { en = v; yer = x; } } return yer; };
    const c = ara(6, 30, (c) => esit(tepe(c), s.P)), g = (x) => f(c - x);
    return [c, g(c - 4) + g(c - 6), ara(-10, 30, (x) => Number.isFinite(g(x)))];
  },
];
S["yazili-mat-11-fonksiyon-tahmin"] = { parts: { 0: (s) => y[s.kurgu - 1](s)[0], 1: (s) => y[s.kurgu - 1](s)[1], 2: (s) => y[s.kurgu - 1](s)[2] } };
module.exports = S;
