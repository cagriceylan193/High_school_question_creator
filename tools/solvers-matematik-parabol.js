// Matematik · İkinci dereceden fonksiyonlar (questions/matematik-parabol.js) için bağımsız çözümler:
// fonksiyonu tam sayılarda tarar, kökleri ikiye bölme yöntemiyle bulur, eşitsizlikleri tek tek sayar.
"use strict";
const S = {};
const tara = (f, alt = -200, ust = 200) => { let enIyi = alt; for (let x = alt; x <= ust; x++) if (f(x) < f(enIyi)) enIyi = x; return enIyi; };
const kok = (f, a, b) => { let fa = f(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if ((fa <= 0) === (fm <= 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const kokler = (A, B, C) => { // ikinci dereceden fonksiyonun gerçek kökleri (sayısal)
  const f = (x) => A * x * x + B * x + C; const g = A > 0 ? f : (x) => -f(x);
  let t = -B / (2 * A); const enAz = g(t);
  if (enAz > 1e-12) return []; if (Math.abs(enAz) < 1e-12) return [t];
  return [kok(g, t - 1e6, t), kok(g, t, t + 1e6)];
};
const kesir = (v) => { for (let q = 1; q <= 5000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-7) return p / q; } return v; };
const ara = (f, hedef, alt = -1000, ust = 1000) => { for (let x = alt; x <= ust; x++) if (Math.abs(f(x) - hedef) < 1e-9) return x; return NaN; };
const say = (kosul, alt = -500, ust = 500) => { let n = 0; for (let x = alt; x <= ust; x++) if (kosul(x)) n++; return n; };
S["mat-ayt-parabol-tepe"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => x * x + s.b * x + s.c; return f(tara(f)); }
  if (k === 2) { const f = (x) => s.a * x * x + s.b * x + s.c; return tara(f); }
  if (k === 3) return s.a * (0 - s.r) ** 2 + s.k;
  if (k === 4) { const f = (x) => x * x - s.b2 * x + s.c; return f(tara(f)); }
  const h = (t) => -t * t + s.b2 * t + s.c; return -(-h(tara((t) => -h(t))));
};
S["mat-ayt-parabol-kesisim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const r = kokler(1, s.b, s.c); return Math.round((r[1] - r[0]) * 1e6) / 1e6; }
  if (k === 2) return (0 - s.p) * (0 + s.q);
  if (k === 3) return kokler(1, s.b, s.c).length;
  if (k === 4) { const r = kokler(1, -s.m, -s.n); return Math.round((r[0] + r[1]) * 1e6) / 1e6; }
  for (let m = -500; m <= 500; m++) if (kokler(1, -s.b2, m).length === 1) return m; return NaN;
};
S["mat-ayt-kok-katsayi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const r = kokler(1, s.b, s.P); return Math.round((r[0] ** 2 + r[1] ** 2) * 1e6) / 1e6; }
  if (k === 2) { const r = kokler(1, s.b, s.P); return kesir(1 / r[0] + 1 / r[1]); }
  if (k === 3) { // b'yi kökten bul, sonra öbür kökü
    const b = -(s.r1 * s.r1 + s.c) / s.r1; const r = kokler(1, b, s.c); return Math.abs(r[0] - s.r1) < 1e-6 ? r[1] : r[0]; }
  if (k === 4) { const f = (x) => (x - s.r1) * (x - s.r2); const c = f(0), b = f(1) - 1 - c; return b + c; }
  const r = kokler(s.a, s.b, s.c); return kesir(r[0] * r[1]);
};
S["mat-ayt-ters-fonksiyon"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara((x) => s.a * x + s.b, s.v);
  if (k === 2) return ara((x) => (x + s.b) / s.a, s.v);
  if (k === 3) { // f(kx+m) değerlerinden iki nokta, doğrusal f
    const g = (x) => s.A * x + s.B; const x1 = s.k * 0 + s.m, y1 = g(0), x2 = s.k * 1 + s.m, y2 = g(1);
    const e = (y2 - y1) / (x2 - x1); return y1 + e * (s.v - x1); }
  if (k === 4) { const e = (s.P3 - s.P1) / 2, f = (x) => s.P1 + e * (x - 1); return ara(f, s.V); }
  return ara((x) => x ** 3 + s.c, s.v);
};
S["mat-ayt-parcali-fonksiyon"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 2) { const f = (x) => (x < s.p ? x * x + s.a : s.b * x - s.c); return k === 1 ? f(s.v1) + f(s.v2) : f(s.p); }
  if (k === 3) { const f = (n) => (n % 2 === 0 ? n / 2 : 3 * n + 1); return f(f(f(s.v))); }
  if (k === 4) { let u = s.F; for (let km = s.p + 1; km <= s.d; km++) u += s.r; return u; }
  const h = (x) => (x >= 0 ? 2 * x + 1 : -x); return h(-s.a) + h(s.b);
};
S["mat-ayt-grafik-donusum"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => x * x; const g = (x) => f(x - s.a) + s.b; return g(s.v); }
  if (k === 2) { const f = (x) => (x - s.h) ** 2 + s.k; const g = (x) => f(x - s.a) + s.b; return tara(g); }
  if (k === 3) { const f = (x) => x * x + s.b * x + s.c; return f(-s.v); }
  if (k === 4) { const f = (x) => (x === 3 ? s.m : 0); return s.k * f(5 - 2) + 1; }
  return 2 ** (s.v - s.a) + s.b;
};
S["mat-ayt-esitsizlik-2"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return say((x) => x * x + s.b * x + s.c <= 0);
  if (k === 2) return say((x) => (x - s.p) * (x - s.q) < 0);
  if (k === 3) return say((x) => x * x <= s.K2);
  if (k === 4) { let m = -Infinity; for (let x = -500; x <= 500; x++) if (x * x + s.b * x + s.c <= 0) m = x; return m; }
  return say((x) => -x * x + s.s * x - s.c > 0);
};
S["mat-ayt-parabol-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return s.c / ((0 - s.p) * (0 - s.q));
  if (k === 2) return (s.c - s.k) / (s.r * s.r);
  if (k === 3) { // c, a+b, a−b denklemleri: Cramer
    const c = s.C, u = s.P - c, w = s.M - c; return (u + w) / 2; }
  if (k === 4) { const a = s.c / (s.p * s.q); return a * (s.v - s.p) * (s.v - s.q); }
  const f = (x) => s.a * (x - s.r) ** 2 + s.k; const c = f(0), b = f(1) - s.a - c; return b + c;
};
module.exports = S;
