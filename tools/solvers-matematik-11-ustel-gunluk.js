// Matematik · questions/matematik-11-ustel-gunluk.js için bağımsız çözümler: süreç adım adım benzetilir,
// bilinmeyenler tarama ve ikiye bölme ile bulunur; kalıpların kapalı formülü kullanılmaz.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ilk = (a, kosul) => { for (let x = a; x < 1e6; x++) if (kosul(x)) return x; return NaN; };
const yakin = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(b));
const kok = (d, a, b) => { const s = d(a) > 0; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (d(m) > 0 === s) a = m; else b = m; } return (a + b) / 2; };
// her adımda çarpan uygulanır
const uygula = (x, r, n) => { for (let i = 0; i < n; i++) x *= r; return x; };

S["mat-11-ustel-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) { const r = (s.B - s.o) / (s.A - s.o), t1 = s.o + (s.B - s.o) * r; return yuv(s.B - t1, 4); }
  if (s.kurgu === 2) { let a = uygula(1, s.b, s.T / s.d), b = 1; return yuv(a / b, 4); }
  if (s.kurgu === 3) { let x = s.D, y = s.D; for (let t = 1; t <= s.t; t++) { x *= Math.pow(0.5, 1 / s.h); y *= Math.pow(0.5, 1 / s.g); } return yuv(y / x, 4); }
  if (s.kurgu === 4) return yuv(kok((v) => v * Math.pow(s.B / s.A, 1) - s.A, 0, 1e6), 3);
  let kenar = s.L, alan = s.L * s.L; for (let i = 0; i < s.n; i++) { alan /= 2; kenar = Math.sqrt(alan); } return yuv(kenar, 4);
};
S["mat-11-ustel-gunluk-orta"] = (s) => {
  // oda sıcaklığı: farkların oranı eşitleninceye kadar taranır
  if (s.kurgu === 1) return ilk(-50, (o) => yakin((s.B - o) * (s.B - o), (s.A - o) * (s.C - o)));
  if (s.kurgu === 2) { const gecen = uygula(uygula(1, 1 / s.Q, s.m), 1 / s.b, s.n); return ilk(0, (x) => yakin(uygula(1, 1 / s.b, x) / gecen, 1)); }
  if (s.kurgu === 3) { for (let h = 1; h < 50; h++) { const E = s.D * Math.pow(0.5, s.a / h); if (yakin(s.F * Math.pow(0.5, s.c / h), E)) return yuv(E, 4); } return NaN; }
  if (s.kurgu === 4) { const T = kok((d) => Math.pow(2, (s.t2 - s.t1) / d) - s.B / s.A, 1, 1000); return yuv(s.A / Math.pow(2, s.t1 / T), 3); }
  return ilk(1, (t) => yakin(Math.pow(2, t / s.a) / Math.pow(2, t / s.b), Math.pow(2, s.k)));
};
S["mat-11-ustel-gunluk-zor"] = (s) => {
  if (s.kurgu === 1) { let tel = s.V0, kum = 0; return ilk(1, () => { tel = (tel * s.p) / s.q; kum += s.S; return tel + kum >= s.P - 1e-7; }); }
  if (s.kurgu === 2) { let f = s.T0 - s.o; for (let t = 1; t <= s.T; t++) { f *= Math.pow(0.5, 1 / s.d); if (t === s.k * s.d) f -= s.c; } return yuv(s.o + f, 4); }
  if (s.kurgu === 3) { let m = s.D1; for (let t = 1; t < 500; t++) { m *= Math.pow(0.5, 1 / s.h); if (t === s.t) m += s.D2; if (t > s.t && m <= s.E + 1e-7) return t; } return NaN; }
  if (s.kurgu === 4) { let n = s.N; for (let t = 1; t < 500; t++) { n *= Math.pow(2, 1 / (t <= s.t ? s.d : s.e)); if (n >= s.M - 1e-6) return t; } return NaN; }
  let son = 0; for (let t = 0; t < 2000; t++) if (s.L * Math.pow(0.5, t / s.h) * Math.pow(1 / s.Q, s.n) >= s.E - 1e-9) son = t; return son;
};
S["yazili-mat-11-ustel-gunluk"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return uygula(s.a, s.b, 2);
    if (s.kurgu === 2) return yuv(uygula(s.V0, s.p / s.q, 2), 4);
    if (s.kurgu === 3) return yuv(uygula(s.L, 1 / s.b, s.j), 4);
    if (s.kurgu === 4) return yuv(s.V0 * Math.pow(s.b, (2 * s.h) / s.h), 4);
    return yuv(uygula(s.L, 1 / s.b, 2), 4);
  },
  1: (s) => {
    if (s.kurgu === 1) return ilk(0, (t) => s.a * Math.pow(s.b, t) >= s.a * Math.pow(s.b, s.k) - 1e-9);
    if (s.kurgu === 2) return yuv(uygula(s.V0, s.p / s.q, 2) - uygula(s.V0, s.p / s.q, 3), 4);
    if (s.kurgu === 3) return ilk(0, (n) => uygula(s.L, 1 / s.b, n) <= s.E + 1e-7);
    if (s.kurgu === 4) return ilk(0, (t) => s.V0 * Math.pow(s.b, t / s.h) >= s.V0 * Math.pow(s.b, s.k) - 1e-7);
    const k2 = uygula(s.L, 1 / s.b, 2); return yuv((s.L * s.L) / (k2 * k2), 4);
  },
  2: (s) => {
    if (s.kurgu === 1) return ilk(0, (t) => yakin(s.a * Math.pow(s.b, t), s.a * Math.pow(s.b, s.j + t / 2)));
    if (s.kurgu === 2) return uygula(s.V0, s.p / s.q, 1) / uygula(s.V0, s.p / s.q, 3);
    if (s.kurgu === 3) return yuv(uygula(s.L, 1 / s.b, s.m - s.r) / uygula(s.L, 1 / s.b, s.m), 4);
    if (s.kurgu === 4) return yuv(Math.pow(s.b, (7 + s.g * s.h) / s.h) / Math.pow(s.b, 7 / s.h), 4);
    return ilk(0, (k) => uygula(s.L, 1 / s.b, k) <= s.u + 1e-7);
  },
} };
module.exports = S;
