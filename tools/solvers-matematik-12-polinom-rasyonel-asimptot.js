// Matematik · 12. sınıf dördüncü dereceden polinom, rasyonel eşitsizlik problemleri ve asimptotlar
// (questions/matematik-12-polinom-rasyonel-asimptot.js) için bağımsız çözümler: polinomu köklerinden kurup tam sayıları
// tek tek deneyerek ve katsayıları sayısal değerlendirerek; eşitsizlikleri tam sayı değerleri sırayla deneyerek;
// asimptotları fonksiyonun çok büyük x'te ve kutba çok yakında aldığı değerlerden sayısal olarak bularak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const pol = (a, rs) => (x) => rs.reduce((p, r) => p * (x - r), a);
S["mat-12-polinom-dorduncu"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const P = pol(1, [s.r1, s.r2, s.r3, s.r4]); let c = 0; for (let x = -100; x <= 100; x++) if (P(x) < 0) c++; return c; }
  if (kk === 2) return pol(1, [s.r1, s.r1, s.r2, s.r3])(0);
  if (kk === 3) { for (let a = -20; a <= 20; a++) if (a !== 0 && pol(a, [s.r1, s.r2, s.r3, s.r4])(0) === s.c) return a; return NaN; }
  if (kk === 4) { const P = (x) => x ** 4 - (s.u * s.u + s.w * s.w) * x * x + s.u * s.u * s.w * s.w; let t = 0; for (let x = 1; x <= 50; x++) if (P(x) === 0) t += x; return t; }
  return pol(-1, [s.r1, s.r2, s.r2, s.r3])(s.k);
};
const ilk = (kosul) => { for (let x = 1; x <= 100000; x++) if (kosul(x)) return x; return NaN; };
S["mat-12-rasyonel-model"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return ilk((x) => (s.F + s.p * x) / x <= s.c + 1e-12);
  if (kk === 2) return ilk((t) => (s.a * t) / (t + s.b) >= s.k - 1e-12);
  if (kk === 3) return ilk((v) => (2 * s.v1 * v) / (s.v1 + v) >= s.V - 1e-12);
  if (kk === 4) return ilk((x) => s.S / (s.W + x) <= s.k + 1e-12);
  return ilk((t) => s.a / (t + s.b) <= s.k + 1e-12);
};
S["mat-12-asimptot"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const f = (x) => (s.a * x + s.b) / (x - s.p), n = f(1e9); return yuv(s.p + Math.round(n * 1e6) / 1e6); }
  if (kk === 2) { const k = (s.q - s.y0) * s.p, f = (x) => s.q + k / (x - s.p); return yuv(f(s.p + 1)); }
  if (kk === 3) {
    // her kutupta, iki yanında |f| çok büyüyor mu
    const f = (x) => (x - s.c) / ((x - s.a) * (x - s.b) * (x - s.e));
    return [s.a, s.b, s.e].filter((r) => Math.abs(f(r + 1e-7)) > 1e5).length;
  }
  if (kk === 4) { const f = (x) => (s.q * x - (s.p * s.q - 2)) / (x - s.p), n = Math.round(f(1e9) * 1e6) / 1e6; return yuv(Math.abs(s.p * n)); }
  for (let x = -200; x <= 200; x++) if (x !== s.p && Math.abs(s.q + s.k / (x - s.p) - (s.q + 1)) < 1e-12) return x;
  return NaN;
};
module.exports = S;
