// questions/fizik-dalga-aile39.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ===== YAZAR B ===== (dalga 10 kolay, kuvvet 9 orta; g = 10 N/kg)
S["fiz10-dalga-frekans-dalgaboyu-kolay"] = (s) => {
  // ortam aynı → sürat aynı; önce SI'da v'yi bul, sonra yeni kaynağın periyoduyla bir periyotta alınan yol = λ
  const k = s.kurgu;
  if (k === 1 || k === 2) { const v = (s.lam / 100) * s.f1; return (v * (1 / s.f2)) * 100; }  // cm
  if (k === 3) { const v = s.l1 * s.f1; return 1 / (s.l2 / v); }                                  // Hz
  if (k === 4) { const v = s.l1 / s.T1; return v * s.T2; }                                         // m
  const c = s.lK * s.fK * 1e6; return c / (s.fL * 1e6);                                            // m
};

S["fiz10-dalga-nokta-yol-genlik-kolay"] = (s) => {
  // noktanın konumunu küçük adımlarla benzet (y = A·sin(2πt/T)) ve |Δy| topla — formülü kullanmaz
  const yol = (A, T, t) => { let top = 0, yOnce = 0; const N = 20000; for (let i = 1; i <= N; i++) { const y = A * Math.sin((2 * Math.PI * (t * i / N)) / T); top += Math.abs(y - yOnce); yOnce = y; } return top; };
  const k = s.kurgu;
  if (k === 1) return yol(s.A, 1 / s.f, s.t);
  if (k === 2) return yol(s.h / 2, s.T, s.t);
  if (k === 3) return s.L / yol(1, 1 / s.f, s.t); // yol genlikle orantılı: birim genlikteki yola böl
  if (k === 4) return yol(s.A, s.T, s.t);
  return yol(s.A, s.T, s.t);
};

S["fiz10-dalga-yarim-dalgaboyu-surat-kolay"] = (s) => {
  // bir periyotta dalga bir λ ilerler; λ'yı tepe(sıkışma)→tepe(sıkışma) aralığı olarak kur: iki yarım aralık
  const k = s.kurgu, lam = (yarim) => yarim + yarim;
  if (k === 1) return lam(s.d) / (1 / s.f);                 // cm/s
  if (k === 2) return lam(s.d) / s.T;                       // cm/s
  if (k === 3) return 1 / (lam(s.d) / 340);                 // Hz
  if (k === 4) return lam(s.d / 100) / (s.v / 100);         // s
  return lam(s.x2 - s.x1) * s.f;                            // m/s
};

// ===== YAZAR A ===== (tork 11 kolay, enerji 11 kolay; g = 10 m/s²) — şablon formüllerini kullanmaz:
// torkları kuvvet vektörlerinin r × F çarpımından toplar, kuvvetleri tork dengesinin kökünden (ikiye bölme) bulur,
// enerjiyi kinematik benzetimle (sabit ivme / adım adım) izler.
{
  const gA = 10;
  const kokA = (f, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
  // düzlemde z-tork: r = (x, y) dayanaktan uygulama noktasına, F = (Fx, Fy); y yukarı
  const tz = (x, y, Fx, Fy) => x * Fy - y * Fx;
  // türdeş çubuğu n parçaya bölüp her parçanın ağırlığının torkunu toplar (uç a'dan b'ye, açı th°)
  const cubukTork = (M, a, b, th = 0, n = 2000) => {
    let t = 0; const c = Math.cos(th * Math.PI / 180), sn = Math.sin(th * Math.PI / 180);
    for (let i = 0; i < n; i++) { const u = a + (b - a) * (i + 0.5) / n; t += tz(u * c, u * sn, 0, -M * gA / n); }
    return Math.abs(t);
  };
  S["fiz11-tork-kendi-agirlik-kolay"] = (s) => {
    const k = s.kurgu;
    if (k === 1) return cubukTork(s.m, 0, s.L);
    if (k === 2) return cubukTork(s.m, 0, s.L, 53.13010235415598);
    if (k === 3) return cubukTork(s.m, -s.a, s.L - s.a); // dayanak O, kalas −a … L − a
    if (k === 4) return cubukTork(s.M, 0, s.L) + Math.abs(tz(s.L, 0, 0, -s.m * gA));
    return kokA((F) => tz(s.L, 0, 0, F) - cubukTork(s.m, 0, s.L), 0, 1e5); // k5: kapak dengesi
  };
  S["fiz11-tork-gereken-kuvvet-kolay"] = (s) => {
    const k = s.kurgu, dik = (r, tau) => kokA((F) => Math.abs(tz(r, 0, 0, F)) - tau, 0, 1e6);
    if (k === 1) return dik(s.D / 100 / 2, s.tau);
    if (k === 2 || k === 3) return dik(s.d / 100, s.tau);
    if (k === 4) return dik(s.r / 1000, s.tau);
    return dik(s.L1, s.tau) - dik(s.L2, s.tau);
  };
  S["fiz11-tork-vucut-kaldirac-kolay"] = (s) => {
    const k = s.kurgu, G = (s.m || 0) * gA;
    // net tork (O'ya göre) sıfır olacak kuvveti arar; konumlar O'dan işaretli (+ sağ)
    if (k === 1) return kokA((F) => tz(s.d1, 0, 0, F) + tz(s.d2, 0, 0, -G), 0, 1e5);
    if (k === 2) return kokA((F) => tz(s.d1, 0, 0, F) + tz(s.d2, 0, 0, -G), 0, 1e5);
    if (k === 3) return kokA((F) => tz(-s.d1, 0, 0, -F) + tz(s.d2, 0, 0, -G), 0, 1e5);
    if (k === 4) return kokA((R) => tz(s.d1, 0, 0, s.F) + tz(s.d2, 0, 0, -R), 0, 1e5);
    return kokA((F) => tz(s.d1, 0, 0, F) + tz(s.d2, 0, 0, -G), 0, 1e5);
  };
  // ---- enerji: iş integrali (P = F·v, sayısal) ve yol boyunca m·g·dy toplamı ile bağımsız çözüm ----
  const isNet = (m, v1, v2, n = 4000) => { // sabit ivmeyle v1→v2: W = Σ F·v·dt (orta nokta, doğrusal v için kesin)
    const T = 1, a = (v2 - v1) / T, dt = T / n; let W = 0;
    for (let i = 0; i < n; i++) { const v = v1 + a * (i + 0.5) * dt; W += m * a * v * dt; }
    return W;
  };
  const pYol = (m, y1, y2, n = 2000) => { let E = 0; const dy = (y2 - y1) / n; for (let i = 0; i < n; i++) E += m * gA * dy; return E; };
  S["fiz11-enerji-hiz-degisimi-kolay"] = (s) => {
    const k = s.kurgu;
    if (k === 1) return isNet(s.m, s.v1, s.v2) / 1000;
    if (k === 2) return isNet(s.m, s.v1, s.v2);
    if (k === 3) return -isNet(s.m / 1000, s.v1, s.v2); // yön değişimi enerjiye girmez; sürat v1 → v2
    if (k === 4) return isNet(1, 1, s.n) / isNet(1, 0, 1);
    return Math.abs(isNet(s.m / 1000, s.v1, s.v2));
  };
  S["fiz11-enerji-potansiyel-fark-kolay"] = (s) => {
    const k = s.kurgu;
    if (k === 1) return pYol(s.m, 3 * s.n1, 3 * s.n2) / 1000;
    if (k === 2) return -pYol(s.m, s.h1, s.h2);
    if (k === 3) return pYol(s.V, -s.h1, s.h2) / 1000;
    if (k === 4) { const m = s.E1 / (gA * s.h1); return pYol(m, 0, s.h2); }
    // k5: direk dilimlerinin her birinin yükselişi toplanır
    let E = 0; const n = 2000;
    for (let i = 0; i < n; i++) E += pYol(s.m / n, 0, (i + 0.5) * s.L / n, 1);
    return E;
  };
  S["fiz11-enerji-isi-kaybi-kolay"] = (s) => {
    const k = s.kurgu; // ısı = −(ΔE_k + ΔE_p)
    if (k === 1) return -(isNet(s.m, 0, s.v) + pYol(s.m, s.h, 0));
    if (k === 2) return -(isNet(s.m, s.v, s.v) + pYol(s.m, s.dh, 0));
    if (k === 3) return -isNet(s.m, s.v, 0);
    if (k === 4) return -(isNet(s.m, s.v0, 0) + pYol(s.m, 0, s.h));
    return -(isNet(s.m, 0, 0) + pYol(s.m, s.h1, s.h2));
  };
}
// ===== /YAZAR A =====

S["fiz9-kuvvet-dusey-net-kuvvet-orta"] = (s) => {
  // serbest cisim: kuvvetleri işaretli topla (yukarı +), ΣF = m·a'yı bilinmeyene göre çöz
  const g = 10, k = s.kurgu;
  if (k === 1) { const aY = +s.a; return s.m * aY + s.m * g; }          // T yukarı, G aşağı
  if (k === 2) { const net = s.F + (-s.m * g); return net / s.m; }       // ivme
  if (k === 3) { const aY = +s.a; return s.m * aY + s.m * g; }          // yavaşlayan iniş: ivme yukarı
  if (k === 4) { const aY = -s.a; return s.m * aY + s.m * g; }          // ivme aşağı (−)
  return s.F / (g + s.a);                                                 // kütle
};

S["fiz9-kuvvet-kutle-agirlik-gezegen-orta"] = (s) => {
  // kütleyi ağırlığın ölçüldüğü yerin g'sinden bul; yatay hareket yalnız kütleye bağlı
  const k = s.kurgu, kutle = (G, g) => G / g;
  if (k === 1) return s.F / kutle(s.G, 10);
  if (k === 2) return kutle(s.G, 3.7) * s.a;
  if (k === 3) return (s.F / s.a) * 10;
  if (k === 4) return s.F / kutle(s.G, 1.6);
  const m = 1, F = m * s.a1; return F / m;      // aynı F, aynı m → aynı ivme
};

S["fiz9-kuvvet-kayarak-durma-orta"] = (s) => {
  // hareketi küçük zaman adımlarıyla benzet (a = μg ya da f/m); bilinmeyen μ / v₀ için ikiye bölme
  const g = 10, k = s.kurgu;
  const kay = (v0, a) => { let v = v0, x = 0, t = 0; const dt = 1e-4; while (v > 0) { const dv = Math.min(v, a * dt); x += (v - dv / 2) * (dv / a); t += dv / a; v -= dv; } return { x, t }; };
  const bol = (fn, hedef, lo, hi) => { for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (fn(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
  if (k === 1) return bol((mu) => -kay(s.v0, mu * g).t, -s.t, 1e-4, 1);           // t μ arttıkça azalır
  if (k === 2) return bol((mu) => -kay(s.v0, mu * g).x, -s.x, 1e-4, 1);
  if (k === 3) return bol((v0) => kay(v0, s.mu * g).x, s.x, 0.1, 60);
  if (k === 4) return kay(s.v0, s.mu * g).t;
  return kay(s.v0, s.fs / s.m).x;
};

module.exports = S;
