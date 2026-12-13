// questions/fizik-hareket-ivme10.js, fizik-aile16-kaldirma.js ve fizik-aile4.js içindeki aile-21 kalıpları için bağımsız çözümler:
// yol/zaman toplamı, benzetim (küçük adımlı) ve ters problemlerde ikiye bölme ile hesaplanır; şablonun kısa formüllerini kullanmaz.
"use strict";
const S = {};
const g = 10;
// ikiye bölme: f artan fonksiyon, f(x) = hedef
const bisect = (f, hedef, lo, hi, n = 100) => { for (let i = 0; i < n; i++) { const m = (lo + hi) / 2; if (f(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
// parçalı hareketten ortalama sürat: parçalar [hız, süre]
const ortSurat = (p) => p.reduce((a, [v, t]) => a + v * t, 0) / p.reduce((a, [, t]) => a + t, 0);
// sabit ivmeli hareketin küçük adımlı benzetimi: [{x, v}] t anında
const sim = (x0, v0, a, T, dt = 1e-3) => { let x = x0, v = v0, yol = 0, xmax = x0; const n = Math.round(T / dt); for (let i = 0; i < n; i++) { const vs = v + a * dt; x += (v + vs) / 2 * dt; yol += Math.abs((v + vs) / 2 * dt); v = vs; xmax = Math.max(xmax, x); } return { x, v, yol, xmax }; };

// ---------- hareket-ortalama ----------
S["fiz10-hareket-ortalama-surat-kolay"] = (s) => {
  const k = s.kurgu, L = 720;
  if (k === 1) return ortSurat([[s.v1, (L / 2) / s.v1], [s.v2, (L / 2) / s.v2]]);          // yarı yarıya yol
  if (k === 2) return ortSurat([[s.v1, s.t], [s.v2, s.t]]);
  if (k === 3) return ortSurat([[s.v1, s.t1], [s.v2, s.t2], [s.v3, s.t3]]);
  if (k === 4) return ortSurat([[s.v1, s.t1], [0, s.tb], [s.v2, s.t3]]);
  return ortSurat([[s.v1, (L / 3) / s.v1], [s.v2, (2 * L / 3) / s.v2]]);                    // 1/3 + 2/3
};
S["fiz10-hareket-ortalama-ters-orta"] = (s) => {
  const k = s.kurgu, L = 720;
  if (k === 1) return bisect((v2) => ortSurat([[s.v1, (L / 2) / s.v1], [v2, (L / 2) / v2]]), s.vo, 0.001, 1e5);
  if (k === 2) return bisect((v2) => ortSurat([[s.v1, s.t], [v2, s.t]]), s.vo, 0, 1e5);
  if (k === 3) return bisect((v3) => ortSurat([[s.v1, s.t1], [s.v2, s.t2], [v3, s.t3]]), s.vo, 0, 1e5);
  if (k === 4) return bisect((tb) => -ortSurat([[s.v1, s.t1], [0, tb], [s.v2, s.t3]]), -s.vo, 0, 1e5);   // bekleme arttıkça ortalama azalır
  return bisect((v2) => ortSurat([[s.v1, (L / 3) / s.v1], [v2, (2 * L / 3) / v2]]), s.vo, 0.001, 1e5);
};

// ---------- hareket-vt-egim: grafik noktalarından doğrusal ilişki ----------
const dogru = (p, q) => (t) => p[1] + (q[1] - p[1]) * (t - p[0]) / (q[0] - p[0]);   // iki noktadan geçen doğru v(t)
S["fiz10-hareket-vt-egim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const v = dogru([0, s.v0], [s.t, s.v1]); return v(1) - v(0); }
  if (k === 2) { const v = dogru([0, s.v0], [s.t, s.v1]); return Math.abs(v(1) - v(0)); }
  if (k === 3) { const v = dogru([s.T1, s.vA], [s.T2, s.vB]); return v(1) - v(0); }
  if (k === 4) { const v = dogru([0, s.v0], [s.t, s.v1]); return v(s.T); }
  const v = dogru([0, s.v0], [s.t, -s.w1]); return Math.abs(v(1) - v(0));
};
S["fiz10-hareket-vt-egim-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const K = dogru([0, s.v0K], [s.tend, s.vK]), L = dogru([0, s.v0L], [s.tend, s.vL]); return bisect((t) => K(t) - L(t), 0, 0, s.tend * 10); }  // K - L = 0 anı (K'nın eğimi büyük, fark artar)
  if (k === 2) { const v = dogru([0, s.v0], [s.t, s.v1]); return bisect((t) => -v(t), 0, 0, 1e4); }                // v = 0
  if (k === 3) { const v0 = s.vT - s.a * s.T; return v0; }
  if (k === 4) { const v = dogru([0, s.v0], [s.t, s.v1]); return bisect(v, s.X, 0, 1e4); }
  const v = dogru([0, s.v0], [s.T, -s.w1]); return bisect((t) => -v(t), 0, 0, 1e4);
};

// ---------- hareket-isaretli: küçük adımlı benzetim ----------
S["fiz10-hareket-isaretli-hiz-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return sim(0, s.v0, -s.c, s.t).v;
  if (k === 2) return sim(0, -s.u, -s.c, s.t).v;
  if (k === 3) return sim(0, -s.u, s.c, s.t).v;
  if (k === 4) return sim(0, s.sv * s.u, s.sa * s.c, s.t).x;
  return sim(s.x0, s.sv * s.u, s.sa * s.c, s.t).x;
};
S["fiz10-hareket-donus-ani-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bisect((t) => -sim(0, s.u, -s.c, t).v, 0, 0, 10 * s.u / s.c, 40);                   // v = 0
  if (k === 2) return bisect((t) => -sim(0, s.u, -s.c, t).x, 0, s.u / s.c * 1.0001, 6 * s.u / s.c, 40);   // x = 0 (başlangıç dışı kök, durma anından sonra)
  if (k === 3) return sim(0, s.u, -s.c, 4 * s.u / s.c).xmax;
  if (k === 4) return sim(0, s.u, -s.c, s.T).yol;
  // k5: durma anında hız 0 ve yol d: u bulunur (v0 aranır)
  return bisect((u) => sim(0, u, -u / s.t0, s.t0).x, s.d, 0, 1e3, 40);
};

// ---------- kaldırma orta (fizik-aile16-kaldirma.js): kuvvet dengesiyle, ters problemlerde ikiye bölme ----------
// Arşimet: batan hacim V (cm³), sıvı özkütlesi d (g/cm³) → kaldırma kuvveti N cinsinden d·V·g/1000.
const Fk = (d, V) => d * V * g / 1000;
S["fiz10-kaldirma-terazi-ters-orta"] = (s) => {
  const k = s.kurgu;
  // terazi artışı (g) = sıvıya etkiyen tepki kuvveti / g · 1000
  if (k === 1) return bisect((d) => Fk(d, s.a ** 3) / g * 1000, s.M1 - s.M0, 0, 50);
  if (k === 2) { const V = bisect((V) => Fk(1, V) / g * 1000, s.M1 - s.M0, 0, 1e4); const m = s.M2 - s.M0; return m / V; }
  if (k === 3) return bisect((d) => Fk(d, s.S * s.x) / g * 1000, s.M1 - s.M0, 0, 50);   // yüzen: F_k = ağırlık = terazi artışı
  if (k === 4) { const V = bisect((V) => Fk(1, V) / g * 1000, s.dM, 0, 1e5); return s.G - Fk(1, V); }
  return bisect((d) => Fk(d, s.V) / g * 1000, s.M1 - s.M0, 0, 50);                       // askıda: tamamı batık
};
S["fiz10-kaldirma-tasirma-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.mt / (s.a * s.a * s.a);
  if (k === 2) { const m = s.V1 * 1, V = s.V1 + s.dV; return m / V; }
  if (k === 3) return bisect((V) => 0.9 * V, s.Vs * 1, 0, 1e4);                         // buzun kütlesi = taşan suyun kütlesi
  if (k === 4) return bisect((d) => -(s.V1 / d), -s.V2, 0.01, 50);                       // aynı kütle: 1·V1 = d·V2
  return s.G - Fk(1, s.Vs);
};
S["fiz10-kaldirma-seviye-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.m / (s.A * s.dh);
  if (k === 2) { const msu = s.A * (s.dhmm / 10) * 1; return msu / 0.9; }
  if (k === 3) return bisect((m) => (m / 1 - m / 2.5) / s.A * 10, s.dhmm, 0, 1e5);     // seviye düşüşü (mm) m ile artar
  if (k === 4) { const V = s.dF / g * 1000; return V / s.dh; }
  return s.m / (s.A * s.dh);
};

// ---------- manyetizma kolay: SI birimlerinde vektörel toplam (μ₀ = 4π·10⁻⁷), sonuç μT ya da oran ----------
const MU0 = 4 * Math.PI * 1e-7;
// sayfaya dik tel (x0, y0) [m], akım I (+: sayfadan dışarı); (x, y) noktasındaki alan vektörü (sayfa düzleminde), T
const dikAlan = (x0, y0, I, x, y) => { const dx = x - x0, dy = y - y0, r2 = dx * dx + dy * dy, k = MU0 * I / (2 * Math.PI * r2); return [-k * dy, k * dx]; };
const topla = (...vs) => vs.reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
const buyukluk = (v) => Math.hypot(v[0], v[1]);
const telB = (I, r) => MU0 * I / (2 * Math.PI * r);        // tek düz tel, T
const bobinB = (N, I, L) => MU0 * N * I / L;                // uzun bobin, T (L m)
S["fiz10-manyetizma-iki-tel-net-kolay"] = (s) => {
  const k = s.kurgu, cm = 0.01;
  if (k === 1) return buyukluk(topla(dikAlan(0, 0, s.I1, s.d * cm / 2, 0), dikAlan(s.d * cm, 0, -s.I2, s.d * cm / 2, 0))) * 1e6;
  if (k === 2) return buyukluk(topla(dikAlan(0, 0, s.I1, s.d * cm / 2, 0), dikAlan(s.d * cm, 0, s.I2, s.d * cm / 2, 0))) * 1e6;
  if (k === 3) { const x = (0.5 + s.r) * cm; return buyukluk(topla(dikAlan(0, 0, -s.I, x, 0), dikAlan(0.5 * cm, 0, s.I, x, 0))) * 1e6; }
  if (k === 4) { const x = (s.d + s.x) * cm; return buyukluk(topla(dikAlan(0, 0, s.I2, x, 0), dikAlan(s.d * cm, 0, s.I1, x, 0))) * 1e6; }
  // k5: yatay telin alanı sayfaya dik (z), dik telin alanı sayfa düzleminde → üç boyutta büyüklük
  const Bz = telB(s.I1, s.r1 * cm), Bd = buyukluk(dikAlan(0, 0, s.I2, s.r2 * cm, 0));
  return Math.hypot(Bz, Bd) * 1e6;
};
S["fiz10-manyetizma-tel-oran-kolay"] = (s) => {
  const k = s.kurgu, cm = 0.01, h = 8;                      // havai hat örneğinde yükseklik oranı etkilemez
  if (k === 1) return telB(s.I2, h) / telB(s.I1, h);
  if (k === 2) return telB(5, s.r2 * cm) / telB(5, s.r1 * cm);
  if (k === 3) return telB(s.b, s.r2 * cm) / telB(s.a, s.r1 * cm);
  if (k === 4) return buyukluk(dikAlan(0, 0, -s.I2, 0.03, 0)) / buyukluk(dikAlan(0, 0, s.I1, 0.03, 0));
  return telB(7, (s.r1 + s.x) * cm) / telB(7, s.r1 * cm);
};
S["fiz10-manyetizma-bobin-oran-kolay"] = (s) => {
  const k = s.kurgu, cm = 0.01, I = 2;
  if (k === 1) return bobinB(s.N2, I, s.L * cm) / bobinB(s.N1, I, s.L * cm);
  if (k === 2) return bobinB(s.N, I, s.L2 * cm) / bobinB(s.N, I, s.L1 * cm);
  if (k === 3) return bobinB(s.N / 2, I, s.L * cm / 2) / bobinB(s.N, I, s.L * cm);
  if (k === 4) return bobinB(s.NM, I, s.LM * cm) / bobinB(s.NK, I, s.LK * cm);
  return bobinB(100, s.I2, s.L2 * cm) / bobinB(100, s.I1, s.L1 * cm);
};

module.exports = S;
