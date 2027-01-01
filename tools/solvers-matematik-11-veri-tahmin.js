// Matematik · questions/matematik-11-veri-tahmin.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve tarama.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const say = (l, g) => l.filter(g).length;
const tara = (g, a, b, adim) => { for (let i = 0; i <= Math.round((b - a) / adim); i++) { const x = a + i * adim; if (Math.abs(g(x)) < 1e-7) return yuv(x); } return NaN; };
const kok = (g, a, b) => { const ia = Math.sign(g(a)); for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === ia) a = m; else b = m; } return (a + b) / 2; };
const R = (s, n) => Array.from({ length: n }, (_, i) => s["r" + (i + 1)]);

S["mat-11-veri-tahmin-kolay"] = (s) => {
  if (s.kurgu === 1) { const yc = s.m * s.x + s.n; return tara((t) => s.m * t + s.n - yc, 0, 20, 0.5); }
  if (s.kurgu === 2) { let z = 2, T = 0; for (let i = 1; i <= 8; i++) { let y; if ([s.p, s.q, s.r].includes(i)) y = i + s.n; else { y = i + s.n + z; z = -z; } if (y - (i + s.n) === 0) T += i; } return T; }
  if (s.kurgu === 3) { let z = 0; for (let x = s.g; x < s.t; x++) z += s.c; return z; }
  if (s.kurgu === 4) { const Y = [1, -1, -1, 1].map((e, i) => s.m * (i + 1) + s.n + e), ort = Y.reduce((a, b) => a + b, 0) / 4, yeni = s.m * s.p + s.n - s.s; return Math.abs(yeni - ort) - Math.abs(yeni - (s.m * s.p + s.n)); }
  { const z = [0, 1, -1, 0, 1, -1, 0, 0], Y = z.map((e, i) => (i + 1 === s.o ? s.n + 8 + s.d : i + 1 + s.n + e)), ac = (l) => Math.max(...l) - Math.min(...l); return ac(Y) - ac(Y.filter((y, i) => i + 1 !== s.o)); }
};

S["mat-11-veri-tahmin-orta"] = (s) => {
  if (s.kurgu === 1) { const Y = (s.a * s.x + s.b + s.c * s.x + s.b + s.k) / 2; return yuv(kok((x) => (Y - (s.a * x + s.b)) + (Y - (s.c * x + s.b + s.k)), -100, 200), 4); }
  if (s.kurgu === 2) { const Y = R(s, 8).map((r, i) => s.m * (i + 1) + s.n + r); return say(Y.slice(1), (y, i) => y < Y[i]); }
  if (s.kurgu === 3) { const T = [1, 2, 4, 8].map((k) => k * s.m), E = [s.e1, s.e2, s.e3, s.e4]; let j = 0; E.forEach((e, i) => { if (e / T[i] > E[j] / T[j]) j = i; }); return E[j]; }
  if (s.kurgu === 4) { const yanlis = 60 * s.m * s.h + s.n, dk = tara((x) => s.m * x + s.n - yanlis, 0, 1000, 1); return s.m * (dk / 60) + s.n; }
  return say([1, 2, 3, 4, 5, 6, 7, 8], (i) => { const y = i + s.a + s["o" + i]; return Math.abs(y - (i + s.a + 4)) < Math.abs(y - (i + s.a)); });
};

S["mat-11-veri-tahmin-zor"] = (s) => {
  if (s.kurgu === 1) { let n = 0; for (let x = -100; x <= 200; x++) if (Math.abs(s.Y - (s.a * x + s.Y - s.a * s.xa + s.rb)) <= s.d && Math.abs(s.Y - ((s.a + 1) * x + s.Y - (s.a + 1) * (s.xa + s.q) + s.rg)) <= s.d) n++; return n; }
  if (s.kurgu === 2) { const R = [1, 2, 3, 4, 5].map((i) => s.s * i - s.t); let r = R[0]; for (let x = 1; x < s.p; x++) r += R[x % 4 + 1] - R[x % 4]; return s.m * s.p + s.n + r; }
  if (s.kurgu === 3) { const x1 = s.p, x2 = s.p + s.j, y1 = (s.m + s.k) * x1 + s.n - s.k * s.z, y2 = (s.m + s.k) * x2 + s.n - s.k * s.z, e = (y2 - y1) / (x2 - x1); return yuv(kok((x) => y1 + e * (x - x1) - (s.m * x + s.n) - s.k * s.w, -100, 300), 4); }
  if (s.kurgu === 4) { for (let x = 1; x < 1000; x++) if ((s.m2 + s.dm) * x + s.n1 - s.e1 > s.m2 * x + s.n1 + s.fark + s.e2) return x; return NaN; }
  { const Y = s.m * s.h + s.n + s.t; for (let i = 0; i <= 6000; i++) { const gercek = i / 100, okunan = gercek - s.s; if (Math.abs(s.m * okunan + s.n + s.t - Y) < 1e-9) return gercek; } return NaN; }
};

S["yazili-mat-11-veri-tahmin"] = { parts: (() => {
  const A = (s) => 10 * (s.a * s.x + s.b), B = (s) => 10 * (s.c * s.z + s.d), F = (s) => A(s) + 10 * s.r;
  const yakit = (s, x) => s.n + Array.from({ length: x }, () => s.m).reduce((a, b) => a + b, 0);
  const ara = (s) => { const y4 = 4 * s.m + s.n + s.a, y8 = 8 * s.m + s.n + s.b; return y4 + ((y8 - y4) * (6 - 4)) / (8 - 4); };
  const P = (s) => s.m * s.o + s.n, kayit = (s) => Number(String(10 * s.h + s.bir).split("").reverse().join(""));
  return {
    0: (s) => [() => A(s), () => yakit(s, s.p), () => yakit(s, s.x), () => ara(s), () => P(s)][s.kurgu - 1](),
    1: (s) => [() => B(s), () => yakit(s, s.p) + yakit(s, s.q), () => yakit(s, s.x + s.e) - yakit(s, s.x - s.e), () => yakit(s, 6), () => kayit(s) - P(s)][s.kurgu - 1](),
    2: (s) => [() => Math.min(Math.abs(F(s) - A(s)), Math.abs(F(s) - B(s))), () => s.k * yakit(s, s.s) - yakit(s, s.k * s.s), () => yuv(kok((e) => s.m * e - (s.m * s.h) / 10, -10, 10), 4), () => { const g = 6 * s.m + s.n + s.r; return Math.min(Math.abs(g - ara(s)), Math.abs(g - yakit(s, 6))); }, () => Number(String(kayit(s)).split("").reverse().join("")) - P(s)][s.kurgu - 1](),
  };
})() };
module.exports = S;
