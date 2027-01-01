// Matematik · questions/matematik-11-log-parca.js için bağımsız çözümler: parçalı kural koda yazılır, cevap tarama,
// sayma ve ikiye bölme ile bulunur; kapalı formül kullanılmaz.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const lg = (b, x) => Math.log(x) / Math.log(b);
// artan d fonksiyonunun sıfır yeri
const kok = (d, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (d(m) >= 0) b = m; else a = m; } return (a + b) / 2; };
// tam sayıları tarayıp koşulu sağlayanları sayar / ilkini bulur
const say = (a, b, kosul) => { let n = 0; for (let x = a; x <= b; x++) if (kosul(x)) n++; return n; };
const ilk = (a, kosul) => { for (let x = a; x < 1e6; x++) if (kosul(x)) return x; return NaN; };
// log_b x'in tam kısmı: bölerek sayılır
const tam = (b, x) => { let n = 0; while (x >= b) { x = Math.floor(x / b); n++; } return n; };

S["mat-11-log-parca-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((c) => c + s.k * lg(s.b, s.e) - s.m * s.e, -1e5, 1e5), 4);
  if (s.kurgu === 2) { const f = (x) => (x < s.t ? s.m * x : lg(s.b, x)); return yuv(f(f(s.x)), 4); }
  if (s.kurgu === 3) { const P = (t) => s.k * lg(s.b, t), art = P(s.n + 1) - P(s.n); return yuv(kok((h) => P(s.m + h) - P(s.m) - art, 0, 1000), 4); }
  if (s.kurgu === 4) { const D = (r) => (r < 1 ? lg(1 / s.b, r) : lg(s.c, r)); return yuv(D(s.b ** -s.p) + D(s.c ** s.q), 4); }
  const f = (x) => (x <= s.I ? s.s : s.s + s.k * lg(s.b, x / s.I)); return yuv(f(s.X), 4);
};
S["mat-11-log-parca-orta"] = (s) => {
  if (s.kurgu === 1) { const U = (x) => (x <= s.e ? s.m * x : s.m * s.e + s.k * lg(s.b, x / s.e)); return yuv(kok((x) => U(x) - s.F, 0, 1e4), 3); }
  if (s.kurgu === 2) { for (let n = 1; n < 20; n++) { const e = s.b ** n; const U = (x) => (x <= e ? s.m * x : s.m * e + s.k * lg(s.b, x / e)); if (Math.abs(U(s.X) - s.F) < 1e-7) return e; } return NaN; }
  if (s.kurgu === 3) return yuv(kok((t) => lg(s.b, t) + s.p - (lg(s.b * s.b, t) + s.q), 1, 1e6), 3);
  if (s.kurgu === 4) {
    const f = (x) => (x < 1 ? lg(1 / s.b, x) + s.u : lg(s.c, x) + s.w), a = s.b ** -s.m, z = s.c ** s.n;
    const deg = [f(a), f(1), f(z)]; for (let i = 0; i <= 4000; i++) deg.push(f(a * (z / a) ** (i / 4000)));
    return yuv(Math.max(...deg) - Math.min(...deg), 4);
  }
  const adet = (n) => say(1, s.b ** (n + 1) + 5, (P) => tam(s.b, P) === n);
  return ilk(1, (n) => n > 12 || adet(n + 1) - adet(n) === s.D);
};
S["mat-11-log-parca-zor"] = (s) => {
  if (s.kurgu === 1) {
    // eşikte süreklilik ve verilen ücretten c ile k
    const k = kok((k) => { const c = s.m * s.e - k * lg(s.b, s.e); return c + k * lg(s.b, s.X) - s.F; }, 0, 1000), c = s.m * s.e - k * lg(s.b, s.e);
    return yuv(c + k * lg(s.b, s.Z), 3);
  }
  if (s.kurgu === 2) {
    return yuv(kok((k) => { const x1 = kok((x) => k - lg(1 / s.b, x), 1e-12, 1), x2 = kok((x) => lg(s.c, x) - k, 1, 1e7); return x2 / x1 - s.N; }, 0.05, 8), 4);
  }
  if (s.kurgu === 3) return say(s.c + 1, 2000, (x) => (lg(s.b, x) - s.p) * lg(0.5, x - s.c) > 1e-9);
  if (s.kurgu === 4) return say(1, s.N, (x) => tam(s.b, x) % 2 === 0);
  const oku = (x) => (x <= 1 ? s.s : s.s + s.k * lg(s.b, x)); // x: x₀ biriminde
  const son = kok((x) => oku(x) - (s.s + s.D), 1, 1e6);
  return yuv(s.M / son, 3);
};
S["yazili-mat-11-log-parca"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) { const P = (x) => (x <= s.e ? s.m * x : s.m * s.e + s.k * lg(s.b, x / s.e)); return yuv(P(s.e / s.b), 4); }
    if (s.kurgu === 2) { const f = (x) => s.k * lg(s.b, x); return yuv(f(s.b ** s.q) - f(s.b ** s.p), 4); }
    if (s.kurgu === 3) { const R = (x) => (x <= s.t ? s.H : s.H - s.k * lg(s.b, x / s.t)); return yuv(R(s.t * s.b ** s.p), 4); }
    if (s.kurgu === 4) return say(-100, 100, (x) => x - s.c > 0 && s.d - x > 0);
    return tam(s.b, s.N);
  },
  1: (s) => {
    if (s.kurgu === 1) { const P = (x) => (x <= s.e ? s.m * x : s.m * s.e + s.k * lg(s.b, x / s.e)); return yuv(P(s.e * s.b * s.b), 4); }
    if (s.kurgu === 2) { let t = 0; const f = (x) => s.k * lg(s.b, x); for (let x = 1; x < s.b ** s.r; x++) t += f(x + 1) - f(x); return yuv(t, 4); }
    if (s.kurgu === 3) { const R = (x) => (x <= s.t ? s.H : s.H - s.k * lg(s.b, x / s.t)); return yuv(kok((x) => (s.H - s.k * s.q) - R(x), s.t, 1e6), 3); }
    if (s.kurgu === 4) { const kokler = []; const h = (x) => lg(s.b, x - s.c) * lg(s.b, s.d - x); for (let x = s.c + 1; x < s.d; x++) if (Math.abs(h(x)) < 1e-12) kokler.push(x); return kokler.length === 2 ? kokler[0] * kokler[1] : NaN; }
    return ilk(1, (P) => tam(s.b, P) === s.n + 2);
  },
  2: (s) => {
    if (s.kurgu === 1) { const P = (x) => (x <= s.e ? s.m * x : s.m * s.e + s.k * lg(s.b, x / s.e)); return yuv(kok((x) => P(x) - 2 * P(s.e), 0, 1e5), 3); }
    if (s.kurgu === 2) { const f = (x) => s.k * lg(s.b, x); return yuv(kok((c) => f(7 * c) - f(7) - s.k * s.g, 1, 1e5), 3); }
    if (s.kurgu === 3) { const R = (x) => s.H - s.k * lg(s.b, x / s.t), x = 2 * s.t; return yuv(R(x) - R(x * s.b ** s.d), 4); }
    if (s.kurgu === 4) { const h = (x) => lg(s.b, x - s.c) * lg(s.b, s.d - x); const ad = 1000; let n = 0; for (let i = 0; i < (s.d - s.c) * ad; i++) if (h(s.c + (i + 0.5) / ad) > 0) n++; return yuv(n / ad, 2); }
    return say(1, s.b ** (s.n + 2) + 5, (P) => tam(s.b, P) === s.n || tam(s.b, P) === s.n + 1);
  },
} };
module.exports = S;
