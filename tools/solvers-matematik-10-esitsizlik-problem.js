// Matematik · mutlak değer, en iyileme ve eşitsizlik kalıpları (questions/matematik-10-esitsizlik-problem.js) için bağımsız
// çözümler: koşullar sayılar üzerinde tek tek denenir, en büyük / en küçük değerler üçlü arama ile bulunur.
"use strict";
const S = {};
const aralik = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const say = (a, b, fn) => aralik(a, b).filter(fn).length;
const uc = (f, lo, hi, max) => {
  for (let i = 0; i < 200; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if ((f(a) < f(b)) === max) lo = a; else hi = b; }
  return f((lo + hi) / 2);
};

S["mat-10-mutlak-kare"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const alan = [];
    for (let i = 0; i <= 10000; i++) { const x = i / 100; if (Math.sqrt((x - s.a) ** 2) <= s.t + 1e-9) alan.push(x * x); }
    return Math.max(...alan) - Math.min(...alan);
  }
  if (k === 2) return say(-100, 100, (x) => Math.abs(x * x - s.a) <= s.b);
  if (k === 3) return uc((x) => Math.abs((x - s.r1) * (x - s.r2)), s.r1, s.r2, true);
  if (k === 4) {
    const kok = [];
    for (let i = 0; i <= 2000000; i++) { const x = i / 1000 - 500; if (Math.abs(Math.abs(x - s.a) - s.k * Math.abs(x - s.b)) < 1e-7) kok.push(x); }
    return kok[kok.length - 1] - kok[0];
  }
  for (let i = -100000; i <= 100000; i++) { const x = i / 100; if (Math.abs(Math.sqrt(x * x - 2 * s.a * x + s.a * s.a) - (s.p * x - s.q)) < 1e-9) return x; }
  return NaN;
};

S["mat-10-optimizasyon"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // h uzunluklu n + 1 tel, kalan tel iki yatay kenara
    return uc((h) => h * (s.L - (s.n + 1) * h) / 2, 0, s.L / (s.n + 1), true);
  }
  if (k === 2) return Math.max(...aralik(0, Math.floor(s.n / s.e)).map((t) => (s.p + s.d * t) * (s.n - s.e * t)));
  if (k === 3) return uc((c) => (c / 4) ** 2 + 2 * ((s.L - c) / 6) ** 2, 0, s.L, false);
  if (k === 4) {
    const alan = (u) => u * s.a * (1 - u / s.b);
    let en = 0, u0 = 0;
    for (let i = 0; i <= 100000; i++) { const u = (s.b * i) / 100000; if (alan(u) > en) { en = alan(u); u0 = u; } }
    return Math.hypot(u0, en / u0);
  }
  return uc((t) => Math.hypot(s.a - s.u * t, s.w * t), 0, s.a / s.u, false);
};

S["mat-10-esitsizlik-sistem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return say(1, 200, (x) => 2 * (x + x + s.d) <= s.P && x * (x + s.d) >= s.A);
  if (k === 2) return say(-100, 100, (x) => x !== s.c && ((x - s.a) * (x - s.b)) / (x - s.c) <= 0 && x * x <= s.m);
  if (k === 3) {
    return say(1, 100, (x) => {
      if (!(x < s.a + s.b && x > Math.abs(s.a - s.b))) return false;
      const d = [s.a, s.b, x].sort((p, q) => p - q);
      return d[2] ** 2 < d[0] ** 2 + d[1] ** 2;
    });
  }
  if (k === 4) return say(-100, 100, (x) => x * x > s.m && x * x <= s.sm * x + s.tm);
  return say(s.L, 500, (x) => 1 / x + 1 / (x + s.d) >= 1 / s.T - 1e-12);
};
module.exports = S;
