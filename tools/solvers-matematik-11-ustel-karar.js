// Matematik · questions/matematik-11-ustel-karar.js için bağımsız çözümler: kapalı formül yerine adım adım yürütme, deneme ve sayma.
"use strict";
const S = {};
const E = 1e-9;
// koşulu sağlayan en küçük tam sayı
const ilk = (kos, a = 0, b = 100000) => { for (let n = a; n <= b; n++) if (kos(n)) return n; return NaN; };
const say = (a, b, kos) => { let c = 0; for (let n = a; n <= b; n++) if (kos(n)) c++; return c; };
// x, h birimlik her sürede yarıya iner
const kalan = (x, t, h) => x * Math.pow(0.5, t / h);
const yuv = (x) => Math.round(x * 1e8) / 1e8;

S["mat-11-ustel-karar-kolay"] = (s) => {
  if (s.kurgu === 1) { let r = 1; for (let f = s.a; f < s.a + s.k; f++) r *= 2; return r; }
  if (s.kurgu === 2) return ilk((t) => s.a * Math.pow(2, t / s.h) > s.a * Math.pow(2, s.k) * (1 + E)) - 1;
  if (s.kurgu === 3) return yuv(kalan(16 * s.s, 2 * s.h * s.m, 2 * s.h) - kalan(64 * s.j, 2 * s.h * s.m, s.h));
  if (s.kurgu === 4) return say(1, 5000, (t) => { const P = s.a + s.b * Math.log2(t); return P >= s.a + s.b * s.j - E && P <= s.a + s.b * (s.j + s.d) + E; });
  const dolu = (pay, kat, gun) => { let a = 1, t = 0; while (a < pay) { a *= kat; t += gun; } return t; };
  return Math.abs(dolu(2 ** s.p, 2, s.d) - dolu(4 ** s.q, 4, s.e));
};
S["mat-11-ustel-karar-orta"] = (s) => {
  if (s.kurgu === 1) return ilk((n) => kalan(n * s.W, s.n * s.h, s.h) >= s.M - E, 1);
  if (s.kurgu === 2) { const seviye = (x) => { let n = 0; while (x >= s.c * s.b ** (n + 1)) n++; return n; }; const x = s.c * s.b ** s.n + s.e; return ilk((t) => seviye(x + t * s.g) >= seviye(x) + 2); }
  if (s.kurgu === 3) return ilk((t) => kalan(s.c * 2 ** s.a, t, s.p) <= s.c + E && kalan(s.d * 2 ** s.b, t, s.q) <= s.d + E);
  if (s.kurgu === 4) { let c = s.m * 2 ** s.k, n = 0; const carp = Math.pow(0.5, 1 / s.d); for (let t = 1; t <= s.D; t++) { c *= carp; if (c <= s.m * (1 + E)) { n++; c = s.m * 2 ** s.k; } } return n; }
  return ilk((x) => s.P * x ** s.n >= s.P * (s.r ** s.n - s.e), 1);
};
S["mat-11-ustel-karar-zor"] = (s) => {
  if (s.kurgu === 1) return ilk((t) => s.C * Math.pow(2, t / s.g) > kalan(s.C * 2 ** s.m, t, s.h) * (1 + E));
  if (s.kurgu === 2) return say(0, 1000, (t) => { const T = s.R + kalan(s.u * 2 ** s.m, t, s.h); return T <= s.R + s.u * 2 ** s.b + E && T >= s.R + 2 * s.u - E; });
  if (s.kurgu === 3) { const ustel = (t) => s.a * Math.pow(2, t / s.h), dog = (t) => s.a + (s.a * t) / s.h; const olcum = (s.j === 1 ? 8 : 4) * s.a; const m = Math.abs(ustel(3 * s.h) - olcum) < E ? ustel : dog; return ilk((t) => m(t) >= s.a * 2 ** s.k - 1e-6); }
  if (s.kurgu === 4) { const F = s.s * 2 ** s.k + s.e; return ilk((t) => s.s * Math.ceil((s.C * Math.pow(2, t / s.p)) / s.C - E) > F); }
  const yas = (dolu) => { let a = 16, t = 0; while (a > dolu) { a /= 2; t += s.h; } return t; };
  return yas(2 ** (4 - s.k)) - yas(2 ** (4 - s.m));
};
S["yazili-mat-11-ustel-karar"] = { parts: (() => {
  const N = (s) => [500, 1000, 2000, 5000][s.j - 1];
  const sure = (s, h) => { let t = 0; while (s.R + kalan(16 * s.u, t + 1, h) >= s.R + 2 * s.u - E) t++; return t; };
  const A = (s, t) => s.a * 3 ** t, B = (s, t) => s.a * 3 ** (s.n - 1) + s.e - s.d * (s.n - 1) + s.d * t;
  const omur = (s) => ilk((m) => Math.pow(0.5, m) < 1 / N(s));
  const ev = (N2, t) => Math.log2((N2 * N2) / t);
  const asama = (s) => { let x = s.c * 4 ** s.n; for (let i = 0; i < s.n; i++) x -= (3 * x) / 4; return x; };
  const bk = (s) => ilk((m) => (s.c * 4 ** s.n) / 2 ** m <= asama(s) + E);
  return {
    0: (s) => yuv([() => s.R + kalan(16 * s.u, 2 * s.p, s.p), () => ev(2 ** s.a, 1 / 2 ** s.k), () => A(s, 4), () => 1 / kalan(1, s.k * s.h, s.h), () => asama(s)][s.kurgu - 1]()),
    1: (s) => yuv([() => sure(s, s.p + s.d), () => ilk((x) => ev(2 ** (s.a + s.n), 1 / x) >= ev(2 ** s.a, 1 / 2 ** s.k) - E, 1), () => ilk((t) => A(s, t) > B(s, t)), () => omur(s), () => bk(s)][s.kurgu - 1]()),
    2: (s) => yuv([() => sure(s, s.p + s.d) - sure(s, s.p), () => 2 ** (ev(2 ** (s.a + s.n), 1 / 2 ** s.k) - ev(2 ** s.a, 1 / 2 ** s.k)), () => { const t = ilk((x) => A(s, x) > B(s, x)); return A(s, t) - B(s, t); }, () => omur(s) * s.h, () => bk(s) * s.y - s.n * s.x][s.kurgu - 1]()),
  };
})() };
module.exports = S;
