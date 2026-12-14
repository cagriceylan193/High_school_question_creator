// questions/fizik-atom-aile44-12.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- fiz12-atom-spektral-cizgi-sayisi-kolay ----
// Düzey listesi kurulur, her düzey çifti tek tek gezilerek farklı foton enerjileri bir kümede toplanır (formül yok).
const A44_ciftFarklari = (E) => { const o = []; for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) o.push(Math.round(Math.abs(E[j] - E[i]) * 1000) / 1000); return o; };
const A44_bohrDuzey = (n) => Array.from({ length: n }, (_, i) => -13.6 / ((i + 1) * (i + 1)));
S["fiz12-atom-spektral-cizgi-sayisi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return new Set(A44_ciftFarklari(A44_bohrDuzey(s.n))).size;
  if (k === 2) {
    const E = [-10.4, -5.5, -3.7, -2.7].slice(0, s.u), F = A44_ciftFarklari(E);
    return s.s === 1 ? Math.max(...F) : Math.min(...F);
  }
  if (k === 3) return A44_ciftFarklari([0, 16.6, 18.7, s.E4]).filter((e) => e > s.T).length;
  if (k === 4) { const E = [0, 2.1, 3.19, 3.62, 3.75, 4.12].filter((e) => e <= s.K); return A44_ciftFarklari(E).length; }
  // k5: en üst düzeyi 2'den başlayarak dene; Bohr düzeylerinde gözlenecek çizgi sayısı N'ye eşit olan ilk n
  for (let n = 2; n < 40; n++) if (new Set(A44_ciftFarklari(A44_bohrDuzey(n))).size === s.N) return n;
  return NaN;
};

// ---- fiz12-atom-alfa-bozunma-enerji-orta ----
// Payı formülle değil, momentum eşitliğini sayısal olarak sağlayarak bulur: ortak momentum p için K = p²/2m'lerin toplamı Q olmalı;
// p ikiye bölme ile aranır (kütleler kütle numarası × u, enerji MeV).
const A44_paylas = (Q, mA, mB) => { // durgun çekirdekten iki parça: [K_A, K_B]
  let lo = 0, hi = 1e3;
  for (let i = 0; i < 200; i++) { const p = (lo + hi) / 2; if (p * p / (2 * mA) + p * p / (2 * mB) > Q) hi = p; else lo = p; }
  const p = (lo + hi) / 2; return [p * p / (2 * mA), p * p / (2 * mB)];
};
S["fiz12-atom-alfa-bozunma-enerji-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) {
    const T = { 226: [226.025410, 222.017578], 224: [224.020212, 220.011394], 223: [223.018502, 219.009480] }[s.A];
    const Q = (T[0] - T[1] - 4.002603) * 931.5;
    return A44_paylas(Q, 4, s.A - 4)[0];
  }
  if (k === 2) { // K_α ölçülü: Np'nin momentumu α'nınkine eşit → K_Np = p²/2m_Np
    const p = Math.sqrt(2 * 4 * s.Ka); return s.Ka + p * p / (2 * 237);
  }
  if (k === 3) { const Q = { 210: 5.41, 214: 7.83, 218: 6.11 }[s.A]; return A44_paylas(Q, 4, s.A - 4)[1] * 1000; }
  if (k === 4) { const Q = { 238: 4.27, 234: 4.86, 230: 4.77 }[s.A]; return A44_paylas(Q, 4, s.A - 4)[0]; }
  const K = A44_paylas(5.59, 4, 234); return s.s === 1 ? K[0] : K[1];
};

// ---- fiz12-atom-foton-geri-tepme-zor ----
// Momentum vektörleri (x ekseni) SI'da toplanır: önce/sonra toplam momentum eşitlenir; foton momentumu h·f/c ile (f = E/h).
const A44_H = 6.63e-34, A44_C = 3e8, A44_EV = 1.6e-19, A44_U = 1.66e-27;
const A44_fotonP = (EJ) => (A44_H * (EJ / A44_H)) / A44_C; // p = h·f / c
S["fiz12-atom-foton-geri-tepme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // yayınma: 0 = p_foton(+x) + M·v(−x)
    const Ei = -13.6 / (s.n * s.n), Ef = -13.6, pf = A44_fotonP((Ei - Ef) * A44_EV);
    return Math.abs((0 - pf) / (1 * A44_U));
  }
  if (k === 2) { const f = A44_C / (s.lam * 1e-9), pf = A44_H * f / A44_C; return Math.abs(-pf / (23 * A44_U)) * 100; }
  if (k === 3) { // atom +x yönünde, fotonlar −x yönünde: hız sıfırı geçene dek soğurma say (10'luk paketler, son paket tek tek)
    const M = 87 * A44_U, pf = A44_H / 780e-9; let P = M * s.v0, N = 0;
    while (P - 1000 * pf > 0) { P -= 1000 * pf; N += 1000; }
    while (P > 0) { P -= pf; N += 1; }
    const kesir = (P + pf) / pf; // son fotonun ne kadarı gerekiyordu
    return (N - 1 + kesir) / 1e4;
  }
  if (k === 4) { const E = { 57: 14.4, 119: 23.9, 83: 9.4 }[s.A] * 1e3 * A44_EV, p = A44_fotonP(E), M = s.A * A44_U, v = p / M; return (0.5 * M * v * v) / A44_EV * 1000; }
  // k5: soğurma, önce: p_foton; sonra: M·v
  const E = { 2: [-10.4, -5.5], 3: [-10.4, -3.7] }[s.n], pf = A44_fotonP((E[1] - E[0]) * A44_EV);
  return pf / (s.A * A44_U) * 1000;
};

// ---- fiz12-dalga-young-sacak-arasi-kolay ----
// Perde boyunca yol farkı (uzak alan, küçük açı: Δr = d·y/L) taranır; yol farkı = kλ olan noktalar ikiye bölmeyle bulunur.
const D44_parlak = (lam, d, L, k) => { // k. aydınlık saçağın merkezden uzaklığı (m)
  let lo = 0, hi = L;
  for (let i = 0; i < 200; i++) { const y = (lo + hi) / 2, fark = (d * y) / L; if (fark > k * lam) hi = y; else lo = y; }
  return (lo + hi) / 2;
};
const D44_aralik = (lam, d, L) => D44_parlak(lam, d, L, 1) - D44_parlak(lam, d, L, 0);
const D44_ara = (f, hedef, lo, hi) => { // f artan: f(x) = hedef
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > hedef) hi = m; else lo = m; }
  return (lo + hi) / 2;
};
S["fiz12-dalga-young-sacak-arasi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return D44_aralik(s.lam * 1e-9, s.d * 1e-3, s.L) * 1e3;
  if (k === 2) return D44_ara((d) => -D44_aralik(532e-9, d, s.L), -s.dx * 1e-3, 1e-5, 1e-2) * 1e3; // Δx d ile azalır
  if (k === 3) return D44_ara((L) => D44_aralik(589e-9, s.d * 1e-3, L), s.dx * 1e-3, 0.01, 20);
  if (k === 4) { const lam = 470e-9, d = s.d * 1e-3; return (D44_parlak(lam, d, s.L, s.n) * 2) * 1e3; }
  return D44_ara((lam) => D44_parlak(lam, s.d * 1e-3, s.L, s.N), s.y * 1e-3, 1e-7, 2e-6) * 1e9;
};

// ---- fiz12-dalga-iki-anten-girisim-orta ----
// İki dalganın faz farkı φ = 2π·Δr/λ; girişim çizgileri orta dikmeden başlayarak tek tek listelenir (güçlü: cos φ = 1, zayıf: cos φ = −1).
const D44_C = 3e8;
const D44_cizgiler = (tur, adet) => { // orta dikmeden itibaren çizgilerin yol farkı (λ biriminde)
  const o = []; for (let j = 0; o.length < adet; j++) { const x = j / 2; const c = Math.cos(2 * Math.PI * x); if (tur === "guclu" ? c > 0.99 && x > 0 : c < -0.99) o.push(x); }
  return o;
};
S["fiz12-dalga-iki-anten-girisim-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // P'deki yol farkını zayıf çizgiler listesinde ara
    const lam = D44_C / 100e6, x = (s.r2 - s.r1) / lam, L = D44_cizgiler("zayif", 20);
    return L.findIndex((y) => Math.abs(y - x) < 1e-6) + 1;
  }
  if (k === 2) { const lamCm = (D44_C / (s.f * 1e9)) * 100; return D44_cizgiler(s.t === 1 ? "guclu" : "zayif", s.n)[s.n - 1] * lamCm; }
  if (k === 3) { // frekansı tara: Δr, n. zayıf çizginin yol farkına eşit olmalı
    const D = (s.r2 - s.r1) / 100, hedef = D44_cizgiler("zayif", s.n)[s.n - 1];
    return D44_ara((f) => (D * f) / D44_C, hedef, 1e8, 1e12) / 1e9;
  }
  if (k === 4) { // kule aralığını 0,5 m adımla artır; şehirdeki genlik cos(φ) için ilk yerel en küçük (sönme) ya da en büyük (güçlenme)
    const lam = D44_C / (s.f * 1e6), c = (d) => Math.cos((2 * Math.PI * d) / lam) * (s.t === 1 ? 1 : -1);
    for (let d = 1; d < 5000; d += 0.5) if (c(d) < c(d - 0.5) && c(d) <= c(d + 0.5)) return d;
    return NaN;
  }
  const lam = D44_C / (s.f * 1e6); return (Math.hypot(s.L, s.dd) - s.L) / lam;
};

S["fiz12-dalga-young-eksik-sacak-zor"] = (s) => {
  // açıları tek tek tarayarak: aydınlık n, sinθ = nλ/d; zarf ilk karanlığı sinθ = λ/a; kayıp: a·sinθ/λ sıfırdan farklı tam sayı
  const k = s.kurgu, e = 1e-9;
  const zarfIci = (d, a) => { let n = 0; while ((n + 1) / d < 1 / a - e) n++; return n; }; // zarf içindeki en büyük sıra
  if (k === 1) { const n = zarfIci(s.d, s.a), lam = s.lam * 1e-9; return (n * lam * s.L / (s.d * 1e-3)) * 1e3; }
  if (k === 2) { const a = (s.d / 3) * 1e-3; return 2 * Math.asin(589e-9 / a) * s.L * 1e3; } // küçük açı: tan ≈ sin ≈ θ
  if (k === 3) { const a = (2 * s.L * 532e-9) / (s.W * 1e-3) * 1e3; return 2 * zarfIci(s.d, a) + 1; }
  if (k === 4) {
    let say = 0;
    for (let n = -50; n <= 50; n++) {
      const sn = (3 * n) / s.d; if (Math.abs(sn) >= 1) continue;
      const q = (s.a * sn) / 3; if (n !== 0 && Math.abs(q - Math.round(q)) < 1e-6 && Math.round(q) !== 0) continue;
      say++;
    }
    return say;
  }
  const d = (s.L * 650e-9) / (s.dx * 1e-3); return (d / s.m) * 1e6; // m. saçak ilk kayıp ⇒ d/a = m
};

S["fiz12-momentum-ortalama-kuvvet-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-momentum-kinetik-kayip-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-momentum-hareketli-rampa-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-kutlecekim-kuvvet-oran-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-kutlecekim-kepler-periyot-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-bhh-sarkac-uzunluk-olcum-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

module.exports = S;
