// Matematik · 9-10. sınıf köklü kareler ve çözüm bölgesi (questions/matematik-9-koklu-bolge.js) için bağımsız çözümler:
// kare kenarlarını Math.sqrt ile bulup uzunlukları √m'ye bölerek katsayıyı, bölgedeki tam sayı noktalarını tek tek tarayarak
// ve amaç fonksiyonunu bölgedeki bütün tam sayı noktalarında deneyerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-9-koklu-kare"] = (s) => {
  const kk = s.kurgu || 1, a = Math.sqrt(s.m * s.p * s.p), b = Math.sqrt(s.m * (s.q || 1) ** 2), r = Math.sqrt(s.m);
  if (kk === 1) return yuv((a + b) / r);
  if (kk === 2) return yuv((a - b) / r);
  if (kk === 3) return yuv((2 * (a + b) + a + b + (a - b)) / r);
  if (kk === 4) return yuv(a * a + a * a);
  return yuv(a * b);
};
const say = (kosul, M) => { let n = 0; for (let x = -1; x <= M; x++) for (let y = -1; y <= M; y++) if (kosul(x, y)) n++; return n; };
S["mat-10-esitsizlik-bolge"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return say((x, y) => x >= 0 && y >= 0 && x + y <= s.n, 30);
  if (kk === 2) { let m = -Infinity; for (let x = 0; x <= s.n; x++) for (let y = 0; x + y <= s.n; y++) m = Math.max(m, s.p * x + s.q * y); return m; }
  if (kk === 3) return say((x, y) => x >= 0 && y >= 0 && x <= s.a && y <= s.b, 30);
  if (kk === 4) { const N = 2000; let t = 0; for (let i = 0; i < N; i++) { const x = ((i + 0.5) * s.u) / N; t += Math.max(0, s.w - (s.w * x) / s.u) * (s.u / N); } return yuv(t); }
  return say((x, y) => x > 0 && y > 0 && x + y < s.n, 30);
};
module.exports = S;
