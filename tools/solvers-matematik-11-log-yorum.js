// Matematik · questions/matematik-11-log-yorum.js için bağımsız çözümler: tabanlar ve kökler sayısal aramayla
// bulunur, basamaklar büyük tam sayılarla ya da uç değer taramasıyla sayılır, tam sayılar tek tek denenir.
"use strict";
const S = {};
const yuv = (x, k = 6) => Math.round(x * 10 ** k) / 10 ** k;
const lb = (b, x) => Math.log(x) / Math.log(b);
const yak = (a, b) => Math.abs(a - b) < 1e-9;
// artan ya da azalan g için g(x) = 0 kökü
const kok = (g, a, b) => { const isa = Math.sign(g(a)); for (let i = 0; i < 300; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const bul = (a, b, k) => { for (let i = a; i <= b; i++) if (k(i)) return i; return NaN; };
const say = (a, b, k) => { let n = 0; for (let i = a; i <= b; i++) if (k(i)) n++; return n; };
const basamak = (x) => bul(1, 400, (d) => x < 10 ** d);

S["mat-11-log-yorum-kolay"] = (s) => {
  if (s.kurgu === 1) { const taban = (p) => kok((a) => lb(a, p) - 1, 1.01, 100); return yuv(taban(s.a) * taban(s.b), 5); }
  if (s.kurgu === 2) return say(1, 200, (x) => s.c - x > 0);
  if (s.kurgu === 3) { const N = [s.p + s.e, s.p + s.d, s.p].map((l) => kok((x) => Math.log10(x) - l, 1, 1e12)); return yuv(Math.max(...N) / Math.min(...N), 3); }
  if (s.kurgu === 4) return basamak(10 ** (s.m + s.s) * 10 ** (s.n + s.t));
  { const carpan = kok((q) => s.u * q * q - s.u * s.r * s.r, 0.5, 50); let x = s.u; for (let i = 0; i < s.k; i++) x *= carpan; return yuv(x, 4); }
};
S["mat-11-log-yorum-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((a) => lb(a, s.p * s.a ** s.d) - lb(a, s.p) - s.d, 1.01, 100), 5);
  if (s.kurgu === 2) { const kenar = Math.sqrt(10 ** s.s) * 100; return yuv(Math.log10(kenar) + 0.6, 6); }
  if (s.kurgu === 3) { const h = kok((t) => s.h + 1 - t - 1, -50, 50), a = kok((b) => lb(b, s.h + s.a * s.a - h) - 2, 1.01, 100); return yuv(a + h, 5); }
  if (s.kurgu === 4) { const a = kok((b) => Math.log(s.m ** s.p) / Math.log(b) + s.p, 0.01, 0.99); return yuv(kok((x) => lb(a, x) + s.q, 1, 1e5), 4); }
  // en küçük ve en büyük bölüm uç sayılarla (büyük tam sayı) bulunur
  const on = (n) => 10n ** BigInt(n);
  const enAz = on(s.m - 1) / (on(s.k) - 1n), enCok = (on(s.m) - 1n) / on(s.k - 1);
  return String(enAz).length + String(enCok).length;
};
S["mat-11-log-yorum-zor"] = (s) => {
  if (s.kurgu === 1) { const taban = (y) => kok((a) => lb(a, s.c) - y, 1.001, 1e5), a = taban(s.p), b = taban(s.q); const x = (t) => kok((z) => lb(t, z) - s.k, 1, 1e8); return yuv(Math.abs(x(a) - x(b)), 3); }
  if (s.kurgu === 2) { const y1 = s.u + s.r, y3 = s.u + 3 * s.r, m = (y3 - y1) / 2; return bul(1, 100, (t) => 2 ** (y1 + m * (t - 1)) > s.L); }
  if (s.kurgu === 3) return say(1, 25000, (n) => n >= s.b ** s.p && n < s.b ** (s.p + 1) && n >= s.c ** s.q && n < s.c ** (s.q + 1));
  if (s.kurgu === 4) { let t = 0; for (let x = -5; x <= 500; x++) { const ic = x - s.p; if (ic > 0 && s.k - lb(s.b, ic) > 1e-9) t += x; } return t; }
  return bul(1, 20000, (A) => A > s.D && yak(lb(s.b, A) - lb(s.b, A - s.D), s.k));
};
const yazi = (s) => {
  if (s.kurgu === 1) { const b = kok((a) => lb(a, s.b * s.b) - 2, 1.01, 100), x = kok((z) => lb(b, z) - s.k, 1, 1e6); return [yuv(b, 5), yuv(x, 4), yuv(kok((c) => lb(b, c * 7) - lb(b, 7) - s.m, 1, 1e5), 4)]; }
  if (s.kurgu === 2) { const A = 10 ** (s.m + s.s), B = 10 ** (s.n + s.t); return [basamak(A), basamak(A * B), basamak(Math.floor(A / B))]; }
  if (s.kurgu === 3) { const f = (x) => lb(s.b, x - s.p) - s.k; return [bul(-50, 500, (x) => x - s.p > 0), yuv(kok(f, s.p + 1e-9, 1e4), 4), say(s.p + 1, 2000, (x) => f(x) <= 1 + 1e-9)]; }
  if (s.kurgu === 4) { const f = (x) => lb(s.b, x), g = (x) => lb(s.b, s.b ** s.k * x); return [yuv(g(5.3) - f(5.3), 5), yuv(kok((x) => g(x) - s.m, 1e-6, 1e5), 4), yuv(kok((w) => f(w) - g(3), 1e-6, 1e6) / 3, 4)]; }
  const d = s.g / 10, carpan = Math.round(10 ** d); const logV = (t) => s.a + t * (s.g / 10);
  return [carpan, yuv(logV(s.T), 5), bul(0, 100, (t) => s.a * 10 + t * s.g > s.h * 10)];
};
S["yazili-mat-11-log-yorum"] = { parts: { 0: (s) => yazi(s)[0], 1: (s) => yazi(s)[1], 2: (s) => yazi(s)[2] } };
module.exports = S;
