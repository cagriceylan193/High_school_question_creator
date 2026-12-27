// Matematik · 11. sınıf tanjant fonksiyonu, sabit oranlı artış-azalış ve fonksiyonlarda dört işlem
// (questions/matematik-11-tanjant-oran-isaret.js) için bağımsız çözümler: tanjantı Math.tan ile sayısal tarayarak
// (asimptotlarda kosinüsün işaret değiştirmesiyle), üstel değerleri yıl yıl çarparak, işaret sorularını tam sayıları
// tek tek deneyerek bulur.
"use strict";
const S = {};
const RD = Math.PI / 180, yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-11-tanjant-grafik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let c = 0, onceki = Math.cos(s.k * 0.001 * RD); for (let i = 1; i <= 360000; i++) { const x = i / 1000; if (x >= 360) break; const v = Math.cos(s.k * x * RD); if (v * onceki < 0) c++; onceki = v; } return c; }
  if (kk === 2) { for (let b = 181; b < 360; b++) if (Math.abs(Math.tan(b * RD) - Math.tan(s.a * RD)) < 1e-9) return b; return NaN; }
  if (kk === 3) { const f = (x) => s.a * Math.tan(x * RD) + s.b; return yuv(f(225) - f(135) + f(180)); }
  if (kk === 4) { const f = (x) => Math.tan((Math.PI * x) / s.k); for (let P = 1; P <= 100; P++) if ([0.3, 0.71, 1.13].every((x) => Math.abs(f(x + P) - f(x)) < 1e-6)) return P; return NaN; }
  const th = Math.atan2(s.m * s.p, s.p); return yuv(Math.tan(th) + Math.tan(th + Math.PI) + Math.tan(th + 2 * Math.PI));
};
S["mat-11-ustel-oran"] = (s) => {
  const kk = s.kurgu || 1;
  const uygula = (P, oran, t) => { let v = P; for (let i = 0; i < t; i++) v *= oran; return yuv(v); };
  if (kk === 1) return uygula(s.P, 1.5, s.t);
  if (kk === 2) return uygula(s.P, 0.75, s.t);
  if (kk === 3) return uygula(s.P, 4 / 3, s.t);
  if (kk === 4) { for (let P = 1; P <= 10000; P++) if (Math.abs(uygula(P, 1.5, s.t) - s.A) < 1e-6) return P; return NaN; }
  let v = 1, n = 0; while (v < s.k - 1e-12) { v *= 1.5; n++; } return n;
};
S["mat-11-fonk-isaret"] = (s) => {
  const kk = s.kurgu || 1, f = (x) => x - s.a, g = (x) => s.b - x;
  if (kk === 1) { let c = 0; for (let x = -100; x <= 100; x++) if (f(x) * g(x) > 0) c++; return c; }
  if (kk === 2) { let c = 0; for (let x = -s.n; x <= s.n; x++) if (g(x) !== 0 && f(x) / g(x) <= 0) c++; return c; }
  if (kk === 3) return f(s.c) + g(s.c);
  if (kk === 4) { let en = -Infinity; for (let i = 0; i <= 100000; i++) { const x = s.a + ((s.b - s.a) * i) / 100000; en = Math.max(en, f(x) * g(x)); } return yuv(en); }
  for (let x = -100; x <= 100; x += 0.5) if (f(x) - g(x) === 0) return x; return NaN;
};
module.exports = S;
