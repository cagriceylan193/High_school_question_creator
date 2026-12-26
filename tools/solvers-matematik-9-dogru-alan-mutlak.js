// Matematik · doğrularla bölgeler, grafik dönüşümleri, mutlak değerle konum ve alan (questions/matematik-9-dogru-alan-mutlak.js)
// için bağımsız çözümler: alanlar ince dikey dilimler toplanarak, kökler ve katsayılar aday değerler denenerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 100) / 100;
const esit = (a, b) => Math.abs(a - b) < 1e-6;
// [a, b] aralığında alt(x) ≤ y ≤ ust(x) bölgesinin alanı (orta nokta dilimleri)
const alan = (ust, alt, a, b) => { const N = 200000, h = (b - a) / N; let t = 0; for (let i = 0; i < N; i++) { const x = a + (i + 0.5) * h; t += Math.max(0, ust(x) - alt(x)); } return yuv(t * h); };
const dene = (kosul, a, b, adim) => { for (let i = 0; a + i * adim <= b + 1e-9; i++) { const v = a + i * adim; if (kosul(v)) return yuv(v); } return NaN; };

S["mat-9-dogru-bolge-alan"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const d1 = (x) => s.p * x - s.p * s.a, d2 = (x) => -s.q * x + s.q * s.b; return alan((x) => Math.min(d1(x), d2(x)), () => 0, -50, 100); }
  if (kk === 2) {
    const S0 = (s.m * s.r * s.r) / 2;
    const n = dene((n) => Math.abs(alan((x) => n - s.m * x, () => 0, 0, 60) - S0) < 0.02, 1, 60, 1);
    return n - s.m * s.z;
  }
  if (kk === 3) { const d = (x) => s.c - s.m * x, kenar = dene((v) => esit(d(v), v), 0, 100, 0.5); return yuv(alan(d, () => 0, 0, s.c / s.m) - kenar * kenar); }
  if (kk === 4) return alan((x) => -s.q * x + s.c2, (x) => s.p * x + s.c1, 0, 20);
  const P = s.m * s.r2 - s.m * s.px, n = dene((n) => esit(-s.m * s.px + n, P), 0, 100, 1);
  return alan((x) => n - s.m * x, (x) => Math.max(0, s.m * s.r1 - s.m * x), 0, n / s.m);
};

// grafik dönüşümleri: f fonksiyonundan g'yi nokta dönüşümüyle kurup kökleri, kesişimi ve alanı tarayarak
const kok = (g, a, b) => { let l = a, r = b; const sl = Math.sign(g(l)); for (let i = 0; i < 100; i++) { const m = (l + r) / 2; if (Math.sign(g(m)) === sl) l = m; else r = m; } return yuv((l + r) / 2); };
S["mat-9-grafik-oteleme"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const f = (x) => s.m * s.j - s.m * x, g = (x) => f(x - s.r) + s.m * s.e; return kok(g, -100, 200); }
  if (kk === 2) { const f = (x) => s.m * x + s.n, g = (x) => f(-x), h = (x) => s.p * x + s.q; return yuv(h(kok((x) => g(x) - h(x), -100, 100))); }
  if (kk === 3) { const f = (x) => s.a * Math.abs(x), g = (x) => f(x - s.r) - s.a * s.j; return alan(() => 0, g, -30, 30); }
  if (kk === 4) { const f = (x) => s.n - s.m1 * x, g = (x) => s.n - s.m2 * x; return yuv(Math.abs(kok(f, -10, 200) - kok(g, -10, 200))); }
  const b = s.pp * s.j, q = s.u - b - s.a * s.pp;
  return dene((a) => { const f = (x) => a * x + b, g = (x) => -f(x) + s.u; return esit(g(s.pp), q); }, -20, 40, 1);
};
module.exports = S;
