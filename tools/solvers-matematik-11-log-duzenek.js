// Matematik · questions/matematik-11-log-duzenek.js için bağımsız çözümler: logaritmalar sayısal kök aramayla
// ya da tam sayılar tek tek denenerek, düzenekler adım adım benzetilerek bulunur.
"use strict";
const S = {};
const yuv = (x, k = 6) => Math.round(x * 10 ** k) / 10 ** k;
const lb = (b, x) => Math.log(x) / Math.log(b);
const yak = (a, b) => Math.abs(a - b) < 1e-9;
// [lo, hi] aralığında artan g için g(x) = 0 kökü
const kok = (g, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) < 0) lo = m; else hi = m; } return (lo + hi) / 2; };
const bul = (a, b, k) => { for (let i = a; i <= b; i++) if (k(i)) return i; return NaN; };
const say = (a, b, k) => { let n = 0; for (let i = a; i <= b; i++) if (k(i)) n++; return n; };
const tam = (x) => Math.floor(x + 1e-9);

S["mat-11-log-duzenek-kolay"] = (s) => {
  if (s.kurgu === 1) { const x = kok((z) => lb(s.b, z) - s.m * s.q, 1, 1e40); return yuv(lb(s.b ** s.m, x), 5); }
  if (s.kurgu === 2) { let kaba = 1n; for (let i = 0; i < s.k; i++) kaba *= BigInt(s.b ** s.m); let ince = 1n; return bul(1, 200, () => { ince *= BigInt(s.b); return ince === kaba; }); }
  if (s.kurgu === 3) return say(-100, 100, (x) => s.k * x - s.a > 0 && s.b - x > 0);
  if (s.kurgu === 4) return yuv(s.b ** (lb(s.b, s.x) + s.c), 5);
  { let su = 0; for (let v = s.b ** s.p; v < s.b ** (s.p + s.d); v++) su++; return su; }
};
S["mat-11-log-duzenek-orta"] = (s) => {
  if (s.kurgu === 1) { const c = s.x * (s.b ** s.k - 1); return bul(1, 2000, (x) => yak(lb(s.b, x + c) - lb(s.b, x), s.k)); }
  if (s.kurgu === 2) { const bir = s.b ** s.p; return bul(1, 100000, (n) => yak(lb(s.b, n * bir), s.p + s.d)); }
  if (s.kurgu === 3) return yuv(kok((x) => Math.log10(x) - (s.a * Math.log10(2) + s.b * Math.log10(3) + s.c), 1, 1e7), 4);
  if (s.kurgu === 4) { for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) { const x = s.b ** i, y = s.b ** j; if (yak(lb(s.b, x * y), s.u + s.w) && yak(lb(s.b, x / y), s.u - s.w)) return x; } return NaN; }
  { const m = [0.079, 0.176, 0.255, 0.301, 0.398, 0.602, 0.699, 0.778, 0.903, 0.954][s.i - 1]; const x = 10 ** (s.n + m); return yuv(Math.round(x / 10 ** (s.n - 1)) * 10 ** (s.n - 1), 4); }
};
S["mat-11-log-duzenek-zor"] = (s) => {
  if (s.kurgu === 1) return say(1, 25000, (N) => { const u = lb(s.b, N) - s.d; if (u <= 1e-9) return false; const w = lb(s.c, u); return w > s.p + 1e-9 && w <= s.p + s.g + 1e-9; });
  if (s.kurgu === 2) { const debi = (s.b ** (s.n + 1) - s.b ** s.n) / s.t; return yuv(s.b ** (s.n + s.i + s.g) / debi - s.b ** (s.n + s.i) / debi, 5); }
  if (s.kurgu === 3) return say(1, 40000, (n) => tam(lb(s.u, n)) === s.a && tam(lb(s.w, n)) === s.c);
  if (s.kurgu === 4) { const tur = lb(2 ** s.p, 2 ** s.n), turB = (tur * s.m * s.d) / s.d; return yuv((2 ** s.q) ** turB, 4); }
  const sonuc = (x) => { let t = x * x; t = t / 2 ** s.m; t = t * t; return lb(2, t); };
  return yuv(kok((x) => sonuc(x) - (4 * s.L - 2 * s.m), 1e-3, 1e6), 5);
};
const yazi = (s) => {
  if (s.kurgu === 1) { const aci = (t) => s.g * lb(2, t), t = (a) => kok((x) => aci(x) - a, 1, 1e6); return [yuv(aci(2 ** s.k), 5), yuv(t(s.g * s.m), 4), yuv(t((aci(2 ** s.p) + aci(2 ** (s.p + s.h))) / 2), 4)]; }
  if (s.kurgu === 2) { const f = (x) => lb(s.b, x - s.a) + s.c; return [bul(-50, 500, (x) => x - s.a > 0), yuv(f(s.a + s.b ** s.n), 5), yuv(kok((x) => f(x) - (s.c + s.d), s.a + 1e-9, 1e6), 4)]; }
  if (s.kurgu === 3) return [yuv(Math.log(s.b ** (s.m * s.q)) / Math.log(s.b ** s.m), 5), yuv(kok((x) => Math.log(x) / Math.log(s.b) - s.k, 1, 1e6), 4), yuv(Math.exp(Math.log(s.s) + 2 * Math.log(s.t)), 4)];
  if (s.kurgu === 4) { const yanan = (S2) => say(1, 8, (k) => S2 >= s.u * s.b ** (k - 1)); return [yanan(s.u * s.b ** (s.n - 1) + s.h), bul(1, 40000, (x) => yanan(x) === 8), say(1, 40000, (x) => yanan(x) === s.n)]; }
  { let x = 1, n = 0; while (x <= s.M) { x *= s.p; n++; } const N = s.s ** 3; return [yuv(10 ** (Math.log10(s.q) + Math.log10(s.p)), 5), n, yuv(10 ** (Math.log10(N) / 3), 5)]; }
};
S["yazili-mat-11-log-duzenek"] = { parts: { 0: (s) => yazi(s)[0], 1: (s) => yazi(s)[1], 2: (s) => yazi(s)[2] } };
module.exports = S;
