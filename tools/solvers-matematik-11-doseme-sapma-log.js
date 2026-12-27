// Matematik · 11. sınıf düzgün çokgenlerle döşeme, eğilim doğrusundan sapma ve logaritma aralığı
// (questions/matematik-11-doseme-sapma-log.js) için bağımsız çözümler: düzgün çokgenin köşelerini koordinatla kurup iç
// açıyı ölçerek, sapmaları doğrunun denklemini noktalara uygulayarak, logaritma aralıklarını kuvvetleri tarayarak bulur.
"use strict";
const S = {};
const ic = (n) => { // düzgün n-gen: köşeleri birim çembere koy, bir köşedeki açıyı vektörlerle ölç
  const P = (i) => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)];
  const [A, B, C] = [P(n - 1), P(0), P(1)], u = [A[0] - B[0], A[1] - B[1]], v = [C[0] - B[0], C[1] - B[1]];
  return (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180) / Math.PI;
};
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const kenar = (aci) => { for (let n = 3; n <= 400; n++) if (Math.abs(ic(n) - aci) < 1e-6) return n; return NaN; };
S["mat-11-cokgen-doseme"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(360 - s.p * ic(s.n));
  if (kk === 2) return kenar(360 - ic(s.A) - ic(s.B));
  if (kk === 3) return kenar(360 - ic(s.A) - ic(s.B) - ic(s.C));
  if (kk === 4) { for (let n = 3; n <= 400; n++) if (Math.abs(ic(n) - s.k * (180 - ic(n))) < 1e-6) return n; return NaN; }
  for (let n = 3; n <= 400; n++) if (Math.abs(ic(n) - (180 - ic(n)) - s.a) < 1e-6) return n; return NaN;
};
S["mat-11-artik-sapma"] = (s) => {
  const kk = s.kurgu || 1, t = (x) => s.m * x + s.b;
  if (kk === 1) return s.y0 - t(s.x0);
  if (kk === 2) return t(s.x0) - s.y0;
  if (kk === 3) { const nok = [[s.x1, t(s.x1) + s.r1], [s.x2, t(s.x2) - s.r2], [s.x3, t(s.x3) + s.r3]]; return Math.max(...nok.map(([x, y]) => Math.abs(y - t(x)))); }
  if (kk === 4) return t(s.x0) + s.r;
  return [[s.x1, s.r1], [s.x2, s.r2], [s.x3, s.r3]].reduce((top, [x, r]) => top + (t(x) + r - t(x)), 0);
};
S["mat-11-log-aralik"] = (s) => {
  const kk = s.kurgu || 1;
  const alt = (b, N) => { let k = 0, p = 1; while (p * b <= N) { p *= b; k++; } return k; };
  if (kk === 1) return alt(2, s.N);
  if (kk === 2) return alt(3, s.N);
  if (kk === 3) { let c = 0; for (let n = 1; n <= 2000; n++) if (Math.log2(n) < s.k - 1e-12) c++; return c; }
  if (kk === 4) { let c = 0; for (let x = 1; x <= 5000; x++) { const l = Math.log2(x); if (l > s.a + 1e-12 && l <= s.b + 1e-12) c++; } return c; }
  return alt(5, s.N);
};
module.exports = S;
