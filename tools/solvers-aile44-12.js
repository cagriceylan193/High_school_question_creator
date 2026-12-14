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

// ---- fiz12-momentum-ortalama-kuvvet-kolay ----
// Formül yerine itme adım adım uygulanır: sabit bir F kuvveti Δt boyunca küçük adımlarla hızı değiştirir (Euler, sabit kuvvette tam);
// istenen son hızı veren F (ya da Δt, ya da son hız) ikiye bölme ile bulunur. SI birimleri.
const Mo44_itme = (m, v0, F, dt, n = 400) => { let v = v0; const h = dt / n; for (let i = 0; i < n; i++) v += (F / m) * h; return v; };
const Mo44_ara = (f, hedef, lo, hi) => { // f artan: f(x) = hedef
  for (let i = 0; i < 200; i++) { const x = (lo + hi) / 2; if (f(x) > hedef) hi = x; else lo = x; }
  return (lo + hi) / 2;
};
S["fiz12-momentum-ortalama-kuvvet-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // +x yönünde gelen top durur: gereken kuvvet −F; |F| ara
    const m = s.m / 1000, dt = s.dt / 1000;
    return Mo44_ara((F) => -Mo44_itme(m, s.v, -F, dt), 0, 0, 1e6);
  }
  if (k === 2) { const m = 0.145, dt = s.dt / 1000; return Mo44_ara((F) => -Mo44_itme(m, s.v1, -F, dt), s.v2, 0, 1e7) / 1000; }
  if (k === 3) { // aşağı yönde v ile gelen yumurta: net ivme (F − mg)/m yukarı; hız sıfıra inene dek süre say (1 µs adım, son adım kesirli)
    const m = s.m / 1000, a = (s.F - m * 10) / m; let v = s.v, t = 0; const h = 1e-6;
    while (v - a * h > 0) { v -= a * h; t += h; }
    return (t + v / a) * 1000;
  }
  if (k === 4) { // iki cisim arasında sabit etkileşme kuvveti: bağıl hız sıfırlanana dek geçen süre Δt olmalı
    const tYapis = (F) => { const aK = F / s.m, aA = F / s.M; return s.v / (aK + aA); }; // F büyüdükçe süre kısalır
    return Mo44_ara((F) => -tYapis(F), -s.dt, 1e-6, 1e6);
  }
  // k5: ters yönde F kuvveti Δt boyunca; son hızın büyüklüğü
  return Math.abs(Mo44_itme(s.m / 1000, s.v1, -s.F, s.dt / 1000));
};

// ---- fiz12-momentum-kinetik-kayip-orta ----
// Her cismin momentum ve enerjisi ayrı ayrı yazılır; çarpışma sonrası hız momentum tablosundan, kayıp ise enerji tablosu farkından çıkar.
const Mo44_K = (m, v) => 0.5 * m * v * v;
const Mo44_yapis = (cisimler) => { const P = cisimler.reduce((a, [m, v]) => a + m * v, 0), Mt = cisimler.reduce((a, [m]) => a + m, 0); return P / Mt; };
const Mo44_kayip = (cisimler) => { const u = Mo44_yapis(cisimler), Mt = cisimler.reduce((a, [m]) => a + m, 0); return cisimler.reduce((a, [m, v]) => a + Mo44_K(m, v), 0) - Mo44_K(Mt, u); };
S["fiz12-momentum-kinetik-kayip-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Mo44_kayip([[s.m, s.v], [s.M, 0]]);
  if (k === 2) { // kaybı ΔK yapan ilk hızı ara (ton → kg, kJ → J)
    const m1 = s.m1 * 1000, m2 = s.m2 * 1000;
    return Mo44_ara((v) => Mo44_kayip([[m1, v], [m2, 0]]), s.dK * 1000, 0, 100);
  }
  if (k === 3) { const m = s.m * 1000, M = s.M * 1000; return (100 * Mo44_kayip([[m, s.v], [M, 0]])) / Mo44_K(m, s.v); }
  if (k === 4) return Mo44_kayip([[s.m1, s.v1], [s.m2, s.v2]]) / 1000;
  // k5: B'nin hızı toplam momentumdan; kayıp enerji farkından
  const P = 20 * s.v1, vB = (P - 20 * s.a) / 20;
  return Mo44_K(20, s.v1) - Mo44_K(20, s.a) - Mo44_K(20, vB);
};

// ---- fiz12-momentum-hareketli-rampa-zor ----
// Formül yerine hareket denklemleri sayısal olarak çözülür: serbest gövde (kütle M, x konumu X) üzerindeki y = A·u² parabol pistinde
// (u: gövdeye göre yatay konum) kayan m kütlesi. Lagrange denklemleri: (M+m)·Ẍ + m·ü = 0 ve
// ü·(1 + y'² − m/(M+m)) = −y'·y''·u̇² − g·y'. RK4 ile adım adım; sonuç pist biçiminden bağımsızdır.
const Mo44_G = 10, Mo44_A = 2;
const Mo44_pist = (m, M, u0, ud0, dur) => { // dur(st, önceki) true olunca durur; st = {u, ud, Xd}
  const ivme = (u, ud) => { const yp = 2 * Mo44_A * u, ypp = 2 * Mo44_A; const uu = (-yp * ypp * ud * ud - Mo44_G * yp) / (1 + yp * yp - m / (M + m)); return uu; };
  let u = u0, ud = ud0, Xd = 0; const h = 2e-4;
  const Xd0 = 0, P = (M + m) * Xd0 + m * ud0; // toplam yatay momentum (gövde başta durgun)
  for (let i = 0; i < 2e6; i++) {
    const k1u = ud, k1v = ivme(u, ud);
    const k2u = ud + 0.5 * h * k1v, k2v = ivme(u + 0.5 * h * k1u, ud + 0.5 * h * k1v);
    const k3u = ud + 0.5 * h * k2v, k3v = ivme(u + 0.5 * h * k2u, ud + 0.5 * h * k2v);
    const k4u = ud + h * k3v, k4v = ivme(u + h * k3u, ud + h * k3v);
    const yeni = { u: u + (h / 6) * (k1u + 2 * k2u + 2 * k3u + k4u), ud: ud + (h / 6) * (k1v + 2 * k2v + 2 * k3v + k4v) };
    yeni.Xd = (P - m * yeni.ud) / (M + m);
    const st = { u, ud, Xd };
    if (dur(yeni, st)) { // son adımı doğrusal ara değerle böl
      return { onceki: st, sonra: yeni };
    }
    u = yeni.u; ud = yeni.ud; Xd = yeni.Xd;
  }
  return null;
};
const Mo44_lerp = (a, b, t) => a + (b - a) * t;
S["fiz12-momentum-hareketli-rampa-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 5) { // h yükseklikten durgun bırak; u = 0 (dip) geçilince gövde ve cisim hızları
    const h = k === 1 ? s.h : s.R, r = Mo44_pist(s.m, s.M, Math.sqrt(h / Mo44_A), 0, (y) => y.u <= 0);
    const t = r.onceki.u / (r.onceki.u - r.sonra.u), Xd = Mo44_lerp(r.onceki.Xd, r.sonra.Xd, t), ud = Mo44_lerp(r.onceki.ud, r.sonra.ud, t);
    return k === 1 ? Math.abs(Xd) : Math.abs(Xd + ud);
  }
  const tepe = (m, M, v0) => { // dipten v0 ile gir; bağıl hız sıfırlanınca yükseklik
    const r = Mo44_pist(m, M, 0, v0, (y) => y.ud <= 0), t = r.onceki.ud / (r.onceki.ud - r.sonra.ud), u = Mo44_lerp(r.onceki.u, r.sonra.u, t);
    return Mo44_A * u * u;
  };
  if (k === 2) return tepe(s.m, s.M, s.v0) * 100;
  if (k === 3) return Mo44_ara((v0) => tepe(s.m, s.M, v0), s.h, 0.1, 20);
  // k4: dipten gir, çıkıp geri dön; u yeniden 0'a inince gövdenin hızı
  const r = Mo44_pist(s.m, s.M, 1e-9, s.v0, (y, o) => o.ud < 0 && y.u <= 0);
  const t = r.onceki.u / (r.onceki.u - r.sonra.u);
  return Math.abs(Mo44_lerp(r.onceki.Xd, r.sonra.Xd, t));
};

// ---- fiz12-kutlecekim-kuvvet-oran-kolay ----
// Kuvvetler gerçek SI değerleriyle (G = 6,67·10⁻¹¹, kütleler kg, uzaklıklar m) ayrı ayrı hesaplanıp bölünür;
// sıfır kuvvet noktası ve yükseklik ikiye bölme ile aranır.
const K44_G = 6.674e-11, K44_MS = 1.989e30, K44_MD = 5.972e24, K44_AB = 1.496e11;
const K44_F = (m1, m2, r) => (K44_G * m1 * m2) / (r * r);
const K44_ara = (f, hedef, lo, hi) => { // f artan
  for (let i = 0; i < 200; i++) { const x = (lo + hi) / 2; if (f(x) > hedef) hi = x; else lo = x; }
  return (lo + hi) / 2;
};
S["fiz12-kutlecekim-kuvvet-oran-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const m = 0.73; return K44_F(s.M2, m, s.r2 / 100) / K44_F(s.M1, m, s.r1 / 100); }
  if (k === 2) { const d = 3e10; return K44_F((s.M1 - s.dm) * K44_MS, (s.M2 + s.dm) * K44_MS, d) / K44_F(s.M1 * K44_MS, s.M2 * K44_MS, d); }
  if (k === 3) return K44_F(K44_MS, s.mK * K44_MD, s.rK * K44_AB) / K44_F(K44_MS, s.mL * K44_MD, s.rL * K44_AB);
  if (k === 4) { // gezegenden x uzaklıkta net kuvvet (uyduya doğru +): x arttıkça artar
    const m = 7.3e22, M = s.n2 * m, d = s.d * 1000, net = (x) => K44_F(m, 1000, d - x) - K44_F(M, 1000, x);
    return K44_ara(net, 0, 1, d - 1) / 1000;
  }
  // k5: yükseklik h'de çekim kuvveti W olmalı (h arttıkça kuvvet azalır)
  const R = 6.4e6, gM = 10 * R * R, W = (h) => (s.m * gM) / ((R + h) * (R + h));
  return K44_ara((h) => -W(h), -s.W, 0, 1e9) / 1000;
};

// ---- fiz12-kutlecekim-kepler-periyot-orta ----
// Periyot dairesel yörüngede merkezcil kuvvet = çekim kuvvetinden adım adım: v = √(GM/r), T = 2πr/v (gerçek SI birimleri);
// sonuç yıl/gün/km'ye çevrilir; ters sorularda r ikiye bölme ile aranır.
const K44_T = (GM, r) => (2 * Math.PI * r) / Math.sqrt(GM / r);
const K44_YIL = K44_T(K44_G * K44_MS, K44_AB); // Dünya'nın yörünge periyodu (s), 1 yıl tanımı
S["fiz12-kutlecekim-kepler-periyot-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // yıldız kütlesini K'nin verisinden bul, sonra L'nin periyodu
    const rK = s.rK * K44_AB, TK = s.TK * K44_YIL, GM = (4 * Math.PI * Math.PI * rK ** 3) / (TK * TK);
    return K44_T(GM, s.rL * K44_AB) / K44_YIL;
  }
  if (k === 2) {
    const gun = 86400, rA = s.rA * 1000, GM = (4 * Math.PI * Math.PI * rA ** 3) / (s.TA * gun) ** 2;
    return K44_ara((r) => K44_T(GM, r), s.TB * gun, 1, 1e13) / 1000;
  }
  if (k === 3) {
    const sa = 3600, rG = 42000e3, GM = (4 * Math.PI * Math.PI * rG ** 3) / (24 * sa) ** 2;
    return (K44_ara((r) => K44_T(GM, r), s.T * sa, 1, 1e10) - 6400e3) / 1000;
  }
  if (k === 4) { const a = ((s.rp + s.ra) / 2) * K44_AB; return K44_T(K44_G * K44_MS, a) / K44_YIL; }
  return K44_T(K44_G * K44_MS * s.n, s.r * K44_AB) / K44_YIL;
};

// Basit sarkaç: küçük açılı hareket denklemi θ'' = −(g/L)·θ RK4 ile sayısal çözülür; periyot, θ'nın
// art arda iki aynı yönlü sıfır geçişi arasındaki süredir. Soru π² ≈ 10 kabul ettiği için gerçek g yerine
// eşdeğer g_e = g·π²/10 ile benzetilir (T² = 40L/g ⇔ T² = 4π²L/g_e). L ile T² arasındaki oran 1 m'lik
// sarkacın benzetiminden bulunur; diğer büyüklükler bu ölçekten çıkarılır.
const B44_periyot = (L, g) => {
  const w2 = g / L, h = 1e-4;
  let th = 0.01, om = 0, t = 0, onceki = null, gecis = [];
  const f = (a, b) => [b, -w2 * a];
  while (gecis.length < 3 && t < 200) {
    const k1 = f(th, om), k2 = f(th + h / 2 * k1[0], om + h / 2 * k1[1]), k3 = f(th + h / 2 * k2[0], om + h / 2 * k2[1]), k4 = f(th + h * k3[0], om + h * k3[1]);
    const yth = th + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), yom = om + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    if (th > 0 && yth <= 0) gecis.push(t + h * th / (th - yth)); // aşağı yönlü sıfır geçişi (doğrusal ara değer)
    th = yth; om = yom; t += h;
  }
  return gecis[2] - gecis[1];
};
const B44_ge = (g) => g * Math.PI * Math.PI / 10;
let B44_T1m = null; // g = 10 için (π² ≈ 10 kabulüyle) 1 m'lik sarkacın periyodu
const B44_T1 = () => (B44_T1m === null ? (B44_T1m = B44_periyot(1, B44_ge(10))) : B44_T1m);
const B44_boy = (T) => { const T1 = B44_T1(); return (T / T1) * (T / T1); }; // m, g = 10
S["fiz12-bhh-sarkac-uzunluk-olcum-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return 100 * B44_boy(s.t / s.N); // cm
  if (k === 2) { // ölçülen T'ye göre g: aynı L'li sarkacın g = 10'daki periyodundan ölçekle (T ∝ 1/√g)
    const T10 = B44_T1() * Math.sqrt(s.L);
    return 10 * (T10 / s.T) * (T10 / s.T);
  }
  if (k === 3) return 100 * Math.abs(B44_boy(2) - B44_boy(s.T1)); // cm
  if (k === 4) return B44_boy(s.T) + s.hb; // askı noktası, ağırlığın merkezinin L üstünde
  if (k === 5) { // eğim = T²/L (L = 1 m'de T² = k); g = 10 için eğim T1², g ∝ 1/eğim
    const T1 = B44_T1();
    return 10 * T1 * T1 / s.k;
  }
  return NaN;
};

module.exports = S;
