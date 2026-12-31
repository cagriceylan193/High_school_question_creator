// Matematik · 10. sınıf karekök eşitsizliği, rasyonel eşitsizlik ve öteleme (questions/matematik-10-karekok-maliyet-oteleme.js)
// için bağımsız çözümler: eşitsizliği sağlayan tam sayıları geniş bir aralıkta tek tek dener, en küçük ya da en büyük
// değeri adım adım arar; ötelenmiş grafiği f'nin noktalarını kaydırarak oluşturup değeri oradan okur.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e6) / 1e6;
S["mat-10-karekok-esitsizlik"] = (s) => {
  const k = s.kurgu || 1;
  let c = 0;
  if (k === 1) { for (let x = -200; x <= 400; x++) if (x - s.a >= 0 && Math.sqrt(x - s.a) <= s.b + 1e-12) c++; return c; }
  if (k === 2) { const b2 = s.b1 + s.g; for (let x = 0; x <= 200; x++) { const kn = Math.sqrt(x); if (kn >= s.b1 - 1e-12 && kn <= b2 + 1e-12) c++; } return c; }
  if (k === 3) { let en = 0; for (let h = 0; h <= 1000; h++) if (Math.sqrt(h / 5) <= s.T + 1e-12) en = h; return en; }
  if (k === 4) { for (let x = -200; x <= s.N; x++) if (x + s.a >= 0 && Math.sqrt(x + s.a) > s.b + 1e-12) c++; return c; }
  for (let x = s.a; x <= s.a + s.N; x++) { const kn = Math.sqrt(x - s.a); if (Math.abs(kn - Math.round(kn)) < 1e-9) c++; } return c;
};
S["mat-10-ortalama-maliyet"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const F = 100 * s.i, c = 10 * s.jj, p = c + 10 * s.kk; for (let n = 1; n <= 10000; n++) if ((F + c * n) / n <= p + 1e-12) return n; return NaN; }
  if (k === 2) { const F = 50 * s.i, q = 10 * s.jj; for (let n = 1; n <= 10000; n++) if (F / n < q - 1e-12) return n; return NaN; }
  if (k === 3) { const a = s.b * s.k; let c = 0; for (let x = 1; x <= s.N; x++) if (a / x >= s.b - 1e-12) c++; return c; }
  if (k === 4) { const S0 = s.c * s.V + s.e; for (let x = 0; x <= 10000; x++) if (S0 / (s.V + x) <= s.c + 1e-12) return x; return NaN; }
  for (let kk = 0; kk <= 10000; kk++) if ((s.n * s.m + 100 * kk) / (s.n + kk) >= s.M - 1e-12) return kk; return NaN;
};
S["mat-10-oteleme-karesel"] = (s) => {
  const k = s.kurgu || 1;
  const kaydir = (f, a, b) => (x) => f(x - a) + b;
  if (k === 1) return r(kaydir((x) => x * x, s.a, s.b)(s.c));
  if (k === 2) { const p = s.h - s.e, f = (x) => (x - s.h) ** 2 + s.k, y = f(p); for (let x = -50; x <= 100; x++) if (x !== p && Math.abs(f(x) - y) < 1e-9) return x; return NaN; }
  if (k === 3) { const g = kaydir((x) => (x >= 0 ? Math.sqrt(x) : NaN), s.a, s.b); for (let x = -50; x <= 500; x++) if (Math.abs(g(x) - (s.b + s.s)) < 1e-9) return x; return NaN; }
  if (k === 4) { const kk = s.dd * s.q; return r(kaydir((x) => kk / x, s.a, s.b)(s.a + s.dd)); }
  const g = (x) => -((x - s.a) ** 2) + s.s * s.s; let en = -Infinity; for (let x = -100; x <= 100; x += 0.5) if (Math.abs(g(x)) < 1e-9) en = Math.max(en, x); return en;
};
module.exports = S;
