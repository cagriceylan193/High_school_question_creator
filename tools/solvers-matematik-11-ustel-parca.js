// Matematik · questions/matematik-11-ustel-parca.js için bağımsız çözümler: parçalı kural doğrudan kurulur,
// bilinmeyenler tarama ve ikiye bölme ile bulunur; kalıpların kapalı formülü kullanılmaz.
"use strict";
const S = {};
const P = Math.pow, E = 1e-7;
const ilk = (a, kosul) => { for (let x = a; x < 1e5; x++) if (kosul(x)) return x; return NaN; };
const yakin = (a, b) => Math.abs(a - b) < E * Math.max(1, Math.abs(b));
// işaret değiştiren fonksiyonun kökü
const kok = (d, a, b) => { const s = d(a) > 0; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (d(m) > 0 === s) a = m; else b = m; } return (a + b) / 2; };
const yuv = (t) => Math.round(t * 1e6) / 1e6;

S["mat-11-ustel-parca-kolay"] = (s) => {
  if (s.kurgu === 1) { let x = s.A; for (let t = 1; t <= s.T; t++) if (t > s.c) x *= P(0.5, 1 / s.h); return yuv(x); }
  if (s.kurgu === 2) return yuv(kok((k) => (k - s.c) - (P(s.b, s.c - 1e-12) + s.d), -1e4, 1e5));
  if (s.kurgu === 3) { const N = (t) => Math.min(s.a * P(2, t), s.Mx); return N(s.p) + N(s.q); }
  if (s.kurgu === 4) { const f = (x) => (x < s.c ? P(s.b, x) : P(2, s.s - x)); return f(f(s.p)); }
  let x = s.a; for (let t = 1; t <= s.t; t++) if (t % s.d === 0) x *= 2; return x;
};
S["mat-11-ustel-parca-orta"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => (x <= s.m ? P(s.b, x) : P(s.b, 3 * s.m - 2 * x)); let t = 0; for (let i = -200; i <= 400; i++) if (yakin(f(i / 2), P(s.b, s.k))) t += i / 2; return t; }
  if (s.kurgu === 2) { for (let k = 1; k <= 200; k++) { const n = P(s.b, s.p) + k * s.p; if (yakin(n - k * s.q, P(2, s.s - s.q))) return n + k; } return NaN; }
  if (s.kurgu === 3) { let n = 0; for (let x = 0; x <= 60; x++) { const y = x <= s.c ? P(2, x) : P(2, s.c - (x - s.c) / 2); if (y >= s.E) n++; } return n; }
  if (s.kurgu === 4) { const f = (x) => (x <= s.c ? P(2, x) : P(2, s.c) + s.m * (x - s.c)); const ters = (v) => kok((x) => f(x) - v, -20, 500); return yuv(ters(s.A) + ters(s.B)); }
  for (let c = 0; c < 100; c++) { const f = (t) => (t <= c ? s.A : s.A * P(0.5, (t - c) / s.h)); if (yakin(f(s.T1), s.P1) && yakin(f(s.T2), s.u)) return c; } return NaN;
};
S["mat-11-ustel-parca-zor"] = (s) => {
  if (s.kurgu === 1) { let mx = -1e9, mn = 1e9; const n = (s.z - s.a) * 1000; for (let i = 0; i <= n; i++) { const x = s.a + i / 1000, y = x < s.m ? P(2, x) - s.k : P(2, s.s - x) + s.w; mx = Math.max(mx, y); mn = Math.min(mn, y); } return yuv(mx + mn); }
  if (s.kurgu === 2) { let say = 0; for (let t = -5; t <= 200; t++) { let c = 0; if (t > 0 && t <= P(2, s.m)) c++; if (t > s.h) { const x = s.s - Math.log2(t - s.h); if (x > s.m + 1e-9) c++; } if (c === 2) say++; } return say; }
  if (s.kurgu === 3) { const A = (t) => Math.min(s.a * P(4, t), s.Mx), B = (t) => s.a * P(2, t + s.m); let gecti = false; for (let t = 0; t < 200; t++) { if (A(t) > B(t)) gecti = true; else if (gecti && B(t) > A(t)) return t; } return NaN; }
  if (s.kurgu === 4) { const ucret = (dk) => Math.min(s.a * P(2, Math.ceil(dk / 60) - 1), s.C); let son = NaN; for (let dk = 1; dk <= 720; dk++) if (ucret(dk) + ucret(720) === s.T) son = dk; return son; }
  const g = (t, c, h) => (t <= c ? 1 : P(0.5, (t - c) / h)); return ilk(s.c1 + 1, (t) => yakin(g(t, s.c1, s.h1), g(t, s.c2, s.h2)));
};
const f1 = (s) => (k) => (x) => (x < s.c ? P(s.b, x) - P(s.b, s.j) : k * P(s.b, -x));
S["yazili-mat-11-ustel-parca"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(kok((k) => f1(s)(k)(s.c) - (P(s.b, s.c) - P(s.b, s.j)), 0, 1e6));
    if (s.kurgu === 2) { let m = 0; for (let t = 0; t <= s.c + 40; t++) m = Math.max(m, t <= s.c ? s.w * t : s.A * P(0.5, (t - s.c) / s.h)); return m + 20; }
    if (s.kurgu === 3) { let n = s.a; for (let t = 0; t < s.c; t++) n *= 4; return n; }
    if (s.kurgu === 4) return yuv(s.Dx * P(0.5, 1));
    for (let n = 1; n < 20; n++) if (yakin(s.a * n, s.a * s.b)) return n; return NaN;
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(f1(s)((P(s.b, s.c) - P(s.b, s.j)) * P(s.b, s.c))(s.c + 1));
    if (s.kurgu === 2) return yuv(s.A * P(0.5, 2) + 20);
    if (s.kurgu === 3) { let n = s.a; for (let t = 0; t < s.c + s.j; t++) n *= t < s.c ? 4 : 2; return n; }
    if (s.kurgu === 4) return ilk(1, (t) => s.Dx * P(0.5, t / s.h) <= s.e + E);
    let y = s.a; for (let i = 0; i < s.c; i++) y *= s.b; return y;
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(kok((x) => f1(s)(1)(x), -20, s.c - 1e-9));
    if (s.kurgu === 2) { const F = (t) => (t <= s.c ? s.w * t : s.A * P(0.5, (t - s.c) / s.h)); let n = 0; for (let t = 0; t < 500; t++) if (F(t) >= s.A / 4 - E && F(t + 1) >= s.A / 4 - E) n++; return n; }
    if (s.kurgu === 3) { let n = s.a; for (let t = 1; t < 100; t++) { n *= t <= s.c ? 4 : 2; if (yakin(n, s.a * P(4, s.r))) return t; } return NaN; }
    if (s.kurgu === 4) { let m = s.Dx, t = 0; while (m > s.e + E) { t++; m = s.Dx * P(0.5, t / s.h); } while (m > E) { t++; m -= s.w; } return t; }
    const F = s.a * P(s.b, s.c); return yuv(kok((x) => F * (s.z - x) / (s.z - s.c) - F / s.b, s.c, s.z));
  },
} };
module.exports = S;
