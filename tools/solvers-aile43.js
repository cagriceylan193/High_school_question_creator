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

module.exports = S;
