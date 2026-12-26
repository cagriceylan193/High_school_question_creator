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

// mutlak değerle konum: yolu/sayı doğrusunu küçük adımlarla gezip koşulu sağlayan yerleri toplayarak
const gez = (kosul, a, b, adim) => { const L = []; const n = Math.round((b - a) / adim); for (let i = 0; i <= n; i++) { const x = a + i * adim; if (kosul(x)) L.push(yuv(x)); } return L; };
S["mat-9-mutlak-konum"] = (s) => {
  const kk = s.kurgu || 1, m = Math.abs;
  if (kk === 1) { const b = s.a + s.g, L = gez((x) => esit(m(x - s.a) + m(x - b), s.g + 2 * s.e), -50, 80, 0.5); return L.length === 2 ? L[0] * L[1] : NaN; }
  if (kk === 2) { const B = s.p + s.D, L = gez((x) => esit(m(x - s.p), s.k * m(x - B)), 0, B + 2 * s.D, 1); return L.length === 2 ? L[1] - L[0] : NaN; }
  if (kk === 3) { const ab = s.r1 + s.r2 - s.o; let n = 0; for (let x = -40; x <= 80; x += 0.01) if (m(x + 0.005) <= s.r1 && m(x + 0.005 - ab) <= s.r2) n++; return Math.round(n * 0.01 * 10) / 10; }
  if (kk === 4) { const b = s.a + s.g; let n = 0; for (let x = 1; x <= b + s.t; x++) if (x >= s.lo && m(x - s.a) < m(x - b)) n++; return n; }
  const q = s.p + s.g, rr = q + s.h, yer = rr + s.t, top = (x) => m(x - s.p) + m(x - q) + m(x - rr);
  let en = Infinity; for (let x = 0; x <= yer; x += 0.5) en = Math.min(en, top(x));
  return yuv(top(yer) - en);
};

// mutlak değerli bölgeler ve uzunluklar: kesişimleri tarayıp alanı dilimlerle toplayarak
S["mat-9-mutlak-bolge"] = (s) => {
  const kk = s.kurgu || 1, m = Math.abs;
  if (kk === 1) return alan(() => s.k, (x) => s.a * m(x - s.h) + s.c, -60, 60);
  if (kk === 2) {
    const k = s.a * s.j, S0 = s.a * s.j * s.j;
    const a = dene((a) => m(alan(() => k, (x) => a * m(x - s.h), -30, 40) - S0) < 0.02, 1, 10, 1);
    return a * m(s.z - s.h);
  }
  if (kk === 3) { const M = [1, 2, 2][s.i - 1], A = [3, 3, 4][s.i - 1], n = s.n; return alan((x) => M * x + n, (x) => A * m(x - s.h), -40, 80); }
  if (kk === 4) {
    // eğim, ışının x = 0'daki yüksekliğinden bulunur; K yüksekliğindeki iki nokta taranır
    const egim = s.H / s.h, L = []; for (let i = 0; i <= 100000; i++) { const x = i / 1000; const y0 = egim * m(x - s.h) - s.K, y1 = egim * m(x + 0.001 - s.h) - s.K; if (y0 === 0 || y0 * y1 < 0) L.push(x); }
    return L.length >= 2 ? Math.round((L[L.length - 1] - L[0]) * 2) / 2 : NaN;
  }
  const a = s.c / (s.B / 2), n = 200000; let uz = 0; const d = s.B / n;
  for (let i = 0; i < n; i++) { const x = -s.B / 2 + (i + 0.5) * d; if (s.c - a * m(x) >= s.H) uz += d; }
  return Math.round(uz * 10) / 10;
};
module.exports = S;
