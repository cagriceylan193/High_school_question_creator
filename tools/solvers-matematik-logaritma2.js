// Matematik · Üstel ve logaritmik fonksiyonlar 2 (questions/matematik-logaritma2.js) için bağımsız çözümler:
// logaritmaları Math.log ile ölçer, eşitsizliklerin çözümlerini tam sayıları tek tek deneyerek sayar,
// ters fonksiyonu ve eksen kesişimlerini taramayla bulur.
"use strict";
const S = {};
const yuv = (x) => Math.round(x * 1e9) / 1e9;
const lg = (b, x) => Math.log(x) / Math.log(b);
const say = (f, alt, ust) => { let n = 0; for (let x = alt; x <= ust; x++) if (f(x)) n++; return n; };
const ilk = (f, alt, ust) => { for (let x = alt; x <= ust; x++) if (f(x)) return x; return NaN; };
const son = (f, alt, ust) => { for (let x = ust; x >= alt; x--) if (f(x)) return x; return NaN; };
S["mat-ayt-ln-e"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(Math.log(Math.exp(s.a)) + Math.log(Math.exp(s.b)));
  if (k === 2) return yuv(Math.exp(s.b * Math.log(s.a)));
  if (k === 3) return yuv(Math.log(Math.exp(s.a)) / Math.log(Math.exp(s.b)));
  if (k === 4) { const y = Math.exp(s.a); return yuv(Math.log(y ** s.n)); }
  // N0 e^{kt} = N0 e^c: t'yi 0,5 saat adımlarla ara
  for (let t = 0.5; t <= 1000; t += 0.5) if (Math.abs(t / s.m - s.c) < 1e-9) return t; return NaN;
};
S["mat-ayt-log-taban"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(lg(s.a, s.b) * lg(s.b, s.C));
  if (k === 2) return yuv(lg(s.A, s.N));
  if (k === 3) { const y = s.a ** s.k; return yuv(lg(y, s.P)); }
  if (k === 4) { const y = 2 ** (s.m * s.n), a = y ** (1 / s.m), b = y ** (1 / s.n); return yuv(lg(a * b, y)); }
  return yuv(lg(s.a, s.b) * lg(s.b, s.c) * lg(s.c, s.N));
};
module.exports = S;
