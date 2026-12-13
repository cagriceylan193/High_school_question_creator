// aile-43 (#86) kalıpları için bağımsız çözümler: şablonun formüllerini kullanmaz; Biot–Savart toplamı / sayısal kök bulma /
// kinematik adım benzetimi ile durumu yeniden kurar. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
// Cevap değişkenini (ters sorularda sorulan nicelik) okumaz; yalnız verilenleri kullanır.
"use strict";
const S = {};

// ---------- ortak sayısal araçlar ----------
// monoton f için f(x) = hedef kökünü ikiye bölerek bulur
const kok = (f, hedef, a, b) => {
  const artan = f(b) > f(a);
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((f(m) < hedef) === artan) a = m; else b = m; }
  return (a + b) / 2;
};
// halka merkezi: Biot–Savart toplamı (π = 3 → çevre 6r), N sarım; r metre → T
const halkaB = (N, I, r) => { let t = 0; const n = 360, dl = (2 * 3 * r) / n; for (let i = 0; i < n; i++) t += 1e-7 * I * dl / (r * r); return N * t; };
// uzun düz tel: B = (μ₀I / 4πr) ∫ cosθ dθ (−π/2 … π/2), sayısal; r metre → T
const telB = (I, r) => { let t = 0; const n = 20000, h = Math.PI / n; for (let i = 0; i < n; i++) t += Math.cos(-Math.PI / 2 + (i + 0.5) * h) * h; return 1e-7 * I / r * t; };
// bobin: N = ℓ / (2πr) sarım (gerçek π), B = μ₀·N·I / L
const bobinB = (l, r, L, I) => 4 * Math.PI * 1e-7 * (l / (2 * Math.PI * r)) * I / L;

// ===== manyetizma: halka =====
S["fiz10-manyetizma-halka-merkez-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return halkaB(1, s.I, s.r / 100) * 1e6;
  if (k === 2) return halkaB(s.N, s.I, s.r / 100) * 1e3;
  if (k === 3) return kok((I) => halkaB(1, I, s.d / 200) * 1e6, s.B, 0, 100);
  if (k === 4) return kok((r) => halkaB(s.N, s.I, r / 100) * 1e3, s.B, 0.5, 200) ;
  return halkaB(1, s.I, (s.l / 6) / 100) * 1e6;
};
S["fiz10-manyetizma-halka-merkez-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((I) => halkaB(s.N, I, s.r / 100) * 1e6, s.BD, 0, 100);
  if (k === 2) { for (let N = 1; N <= 50; N++) if (Math.abs(halkaB(N, s.I, s.l / (6 * N) / 100) * 1e6 - s.B) < 1e-6) return N; return NaN; }
  if (k === 3) { for (let N = 1; N <= 500; N++) if (Math.abs(halkaB(N, s.I, s.r / 100) * 1e3 - s.B) < 1e-6) return N; return NaN; }
  if (k === 4) { const B1 = halkaB(1, s.I1, s.r1 / 100); return kok((I) => halkaB(1, I, s.r2 / 100), B1, 0, 1000); }
  return 2 * kok((r) => halkaB(s.N, s.I, r / 100) * 1e3, s.B, 0.1, 500);
};

// ===== manyetizma: telden bobin =====
S["fiz10-manyetizma-bobin-tel-boyu-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bobinB(s.l, s.r / 100, s.L / 100, s.I) * 1e3;
  if (k === 2) return bobinB(s.l, s.d / 200, s.L / 100, s.I) * 1e3;
  if (k === 3) return kok((I) => bobinB(s.l, s.r / 100, s.L / 100, I) * 1e3, s.B, 0, 100);
  if (k === 4) return kok((L) => bobinB(s.l, s.r / 100, L / 100, s.I) * 1e3, s.B, 0.01, 1000);
  return kok((l) => bobinB(l, s.r / 100, s.L / 100, s.I) * 1e3, s.B, 0, 1000);
};
S["fiz10-manyetizma-bobin-tel-boyu-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((l) => bobinB(l, s.r / 100, s.L / 100, s.I) * 1e3, s.B, 0, 1000);
  if (k === 2) return 2 * kok((r) => bobinB(s.l, r / 100, s.L / 100, s.I) * 1e3, s.B, 0.05, 100);
  if (k === 3) return kok((L) => bobinB(s.l, s.r / 100, L / 100, s.I) * 1e3, s.B, 0.01, 1000);
  if (k === 4) { const B1 = bobinB(1, 0.01, s.L1 / 100, s.I1); return kok((I) => bobinB(1, 0.01, s.L2 / 100, I), B1, 0, 1000); }
  // k5: aynı tel uzunluğu, aynı L ve I; ℓ'yi B₁ ve r₁'den kurup yeni boruya sar (L = 1 m, I = 1 A alınabilir: B yalnız ℓ/r'ye bağlı)
  const l = kok((x) => bobinB(x, s.r1 / 100, 1, 1) * 1e3, s.B1, 0, 1e6);
  return bobinB(l, s.r2 / 100, 1, 1) * 1e3;
};

// ===== manyetizma: yük akışı → akım → düz tel =====
S["fiz10-manyetizma-yuk-akim-alan-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return telB(s.Q / (s.t / 1000), s.r) * 1e6;
  if (k === 2) return telB(s.Q / s.t, s.r / 100) * 1e6;
  if (k === 3) return telB(s.n * 1e15 * 1.6e-19, s.r / 100) * 1e9;
  if (k === 4) return telB(s.Q / (s.t * 60), s.r / 100) * 1e6;
  return kok((I) => telB(I, s.r / 100) * 1e6, s.B, 0, 1000) * s.t; // k5: Q = I·t
};
S["fiz10-manyetizma-yuk-akim-alan-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const I = kok((i) => telB(i, s.r) * 1e6, s.B, 0, 1e6); return (s.Q / I) * 1000; }
  if (k === 2) { const I = kok((i) => telB(i, s.r / 100) * 1e9, s.B, 0, 1); return I / 1.6e-19 / 1e15; }
  if (k === 3) { const I = s.Q1 / s.t1; return kok((r) => telB(I, r / 100) * 1e6, s.B, 0.1, 1000); }
  if (k === 4) { const Ia = 1 / s.t1, Ib = 1 / s.t2; const B1 = telB(Ia, s.r1 / 100); return kok((r) => telB(Ib, r / 100), B1, 0.01, 1e5) ; }
  const I = kok((i) => telB(i, s.r / 100) * 1e6, s.B, 0, 1000);
  return s.Q / I / 60;
};

// ===== dalga =====
// gidiş–dönüş süresi: ses d kadar gider, d kadar döner
const gidisDonus = (d, v) => (d + d) / v;
// kaynaktan d uzaklığa varış zamanı
const varis = (d, v) => d / v;
S["fiz10-dalga-ortam-gecisi-lambda-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const f = s.v1 / (s.l1 / 100); return (s.v2 / f) * 100; }   // cm
  if (k === 2) { const f = s.v1 / s.l1; return f * s.l2; }                    // cm/s
  if (k === 3) { const f = 340 / s.la; return f * s.ls; }                     // m/s
  if (k === 4) { const f = s.vs / s.ls; return f * s.ld; }                    // cm/s
  const f = s.v1 / (s.l1 / 100); return (s.v3 / f) * 100;                     // cm
};
S["fiz10-dalga-yanki-sonar-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((d) => gidisDonus(d, 1500), s.t, 0, 1e5);            // m
  if (k === 2) return gidisDonus(s.d, 340);                                    // s
  if (k === 3) return kok((v) => gidisDonus(s.d, v), s.t, 1, 1e5);             // m/s (süre v ile azalır)
  if (k === 4) { const d1 = kok((d) => gidisDonus(d, 340), s.t1, 0, 1e5), d2 = kok((d) => gidisDonus(d, 340), s.t2, 0, 1e5); return d1 - d2; }
  const dB = kok((d) => gidisDonus(d, 1500), s.tb, 0, 1e5), dT = kok((d) => gidisDonus(d, 1500), s.tt, 0, 1e5); return dT - dB;
};
S["fiz10-dalga-iki-alici-zaman-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((v) => varis(s.dB, v) - varis(s.dA, v), s.dt, 0.1, 100);
  if (k === 2) return kok((b) => varis(b, 340) - varis(s.a, 340), s.dt, 0, 1e5);
  if (k === 3) return kok((d) => varis(d, 340), s.t1, 0, 1e5) + kok((d) => varis(d, 340), s.t2, 0, 1e5);
  if (k === 4) return kok((dt) => dt * 60 * s.vt, (s.dB - s.dA) * 1000, 0, 1e5); // dk: yol = v·t
  return kok((d) => varis(d, s.vs), s.dt, 0, 1e5);
};

// ===== hareket (küçük zaman adımlarıyla benzetim; formül kullanmaz) =====
const DT = 1e-3;
// a ivmesiyle (negatif = yavaşlama) v0'dan başlayıp T süre gider: [yol, son hız]
const git = (v0, a, T) => { let x = 0, v = v0; const n = Math.floor(T / DT), r = T - n * DT; for (let i = 0; i < n; i++) { x += v * DT + 0.5 * a * DT * DT; v += a * DT; } x += v * r + 0.5 * a * r * r; v += a * r; return [x, v]; };
// v0'dan a büyüklüğüyle durana kadar alınan yol
const durYol = (v0, a) => { let x = 0, v = v0; while (v > 0) { const dv = a * DT; if (v - dv <= 0) { x += (v * v) / (2 * a); break; } x += v * DT - 0.5 * a * DT * DT; v -= dv; } return x; };
// tepki süresi tr (sabit hız) + frenle durma yolu
const durTepki = (v0, tr, a) => v0 * tr + durYol(v0, a);
S["fiz10-hareket-kmh-ivmeli-yol-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return git(0, (s.v / 3.6) / s.t, s.t)[0];
  if (k === 2) return kok((a) => durYol(s.v / 3.6, a), s.x, 0.01, 50);
  if (k === 3) return kok((t) => git(0, (s.v / 3.6) / t, t)[0], s.x, 0.5, 200);
  if (k === 4) return git(s.v1 / 3.6, ((s.v2 - s.v1) / 3.6) / s.t, s.t)[0];
  return kok((v0) => durYol(v0, s.a), s.x, 0.1, 100) * 3.6;
};
// polis (durgun başlar, a) hırsızı (v, d0 önde) yakalayana kadar geçen süre: ilk t ki polis >= hırsız
const yakala = (v, a, d0) => { for (let i = 1; i < 1e6; i++) { const t = i * 0.001; if (0.5 * a * t * t >= v * t + d0) return t; } return NaN; };
S["fiz10-hareket-ivmeli-yakalama-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yakala(s.v, s.a, 0);
  if (k === 2) return kok((a) => yakala(s.v, a, 0), s.t, 0.01, 20);
  if (k === 3) { const t = yakala(s.v, s.a, 0); return s.v * t; }
  if (k === 4) return yakala(s.v, s.a, s.d);
  const a = s.v1 / s.t1, t = yakala(s.v, a, 0); return a * t;
};
S["fiz10-hareket-tepki-fren-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return durTepki(s.v, s.tr, s.a);
  if (k === 2) return kok((tr) => durTepki(s.v, tr, s.a), s.x, 0, 5);
  if (k === 3) return kok((v) => durTepki(v, s.tr, s.a), s.d, 0.1, 100);
  if (k === 4) return durYol(s.v, s.a2) - durYol(s.v, s.a1);
  // k5: tepki yolunu sabit hızla git, kalanını frenle; kalan yola varış süresini bulup o andaki hızı oku
  const kalan = s.d - s.v * s.tr;
  if (git(s.v, -s.a, s.v / s.a)[0] <= kalan) return 0;
  const T = kok((tt) => git(s.v, -s.a, tt)[0], kalan, 0, s.v / s.a);
  return git(s.v, -s.a, T)[1];
};

module.exports = S;
