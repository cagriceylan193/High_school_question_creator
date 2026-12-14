// questions/fizik-bhh-aile45-12.js için bağımsız çözümler (tools/iskelet.js, 2026-12-14): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- fiz12-bhh-iki-yay-periyot-zor ----
// Eşdeğer yay sabiti formülle değil "1 N'luk kuvvet uygula, toplam uzamayı topla" yoluyla bulunur; periyot, hareket denklemi sayısal
// olarak tümlenip (hız Verlet) ardışık iki aynı yönlü sıfır geçişinden ölçülür, sonra metnin π² = 10 kabulüne çevrilir.
// Ters sorularda kütle ikiye bölmeyle aranır.
const B45_uzama = (yaylar) => yaylar.reduce((x, y) => x + y.F / y.k, 0); // [{k, F (yayın taşıdığı kuvvet, N)}] → toplam uzama (m)
const B45_periyot = (k, m) => { // sayısal benzetim; gerçek π ile periyot → π² = 10 ölçeğine çevrilir
  const w = Math.sqrt(k / m), dt = (2 * Math.PI / w) / 20000;
  let x = 1, v = 0, t = 0, a = -k / m * x, onceki = x, gecis = [];
  while (gecis.length < 3 && t < 1e4) {
    x += v * dt + 0.5 * a * dt * dt; const a2 = -k / m * x; v += 0.5 * (a + a2) * dt; a = a2; t += dt;
    if (onceki > 0 && x <= 0) gecis.push(t - dt * x / (x - onceki)); onceki = x;
  }
  return (gecis[2] - gecis[1]) * Math.sqrt(10) / Math.PI;
};
const B45_kutleAra = (k, T) => { let lo = 1e-4, hi = 1e3; for (let i = 0; i < 80; i++) { const mid = Math.sqrt(lo * hi); if (Math.sqrt(40 * mid / k) > T) hi = mid; else lo = mid; } return lo; };
S["fiz12-bhh-iki-yay-periyot-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const ke = 1 / B45_uzama([{ k: s.k1, F: 1 }, { k: s.k2, F: 1 }]); return 1 / B45_periyot(ke, s.m); }
  if (k === 2) { const kp = 1 / B45_uzama([{ k: s.k1, F: s.k1 / (s.k1 + s.k2) }]); return B45_kutleAra(kp, s.T) - s.mp; } // 1 N'u yaylar sertlikleri oranında paylaşır
  if (k === 3) {
    const kp = 1 / B45_uzama([{ k: s.k2, F: s.k2 / (s.k1 + s.k2) }]), ks = 1 / B45_uzama([{ k: s.k1, F: 1 }, { k: s.k2, F: 1 }]);
    const m = kp * s.Tp * s.Tp / 40; // önce cismin kütlesi (π² = 10), sonra yeni düzende periyot
    return B45_periyot(ks, m);
  }
  if (k === 4) { const ke = 1 / B45_uzama([{ k: s.k1, F: 1 }, { k: s.k2, F: 1 }]); return B45_kutleAra(ke, s.T) - s.m0; }
  const ke = 1 / B45_uzama([{ k: s.ka, F: 0.5 }, { k: s.kb, F: 1 }]); // üst çiftte her yay yükün yarısını taşır, alt yay tamamını
  return B45_periyot(ke, s.m);
};

// ---- fiz12-modern-esik-frekans-grafik-kolay ----
// Grafikteki iki noktadan geçen doğru kurulur (frekans 10¹⁴ Hz, enerji eV); W doğrunun f = 0'a uzantısından, eşik ve istenen frekans
// ikiye bölmeyle K(f) = 0 / K(f) = K_hedef çözülerek; h, iki noktadan çıkan bağlanma enerjilerini eşitleyen eğim aranarak bulunur;
// iki metalde B için foton enerjisi E = K_A + W_A hesaplanıp B'nin bağlanma enerjisi çıkarılır.
const M45_dogru = (p, q) => (f) => p[1] + (q[1] - p[1]) * (f - p[0]) / (q[0] - p[0]);
const M45_kok = (fn, hedef, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (fn(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; }; // fn artan
S["fiz12-modern-esik-frekans-grafik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return -M45_dogru([s.f0, 0], [s.f0 + s.d, 0.4 * s.d])(0);
  if (k === 2) { const W = 0.4 * s.f0, f1 = s.f0 + s.d; return M45_kok(M45_dogru([0, -W], [f1, 0.4 * s.d]), 0, 0, 100); }
  if (k === 3) { // W(h) = h·f − K iki noktada aynı olmalı: farkları h ile artar
    const K1 = s.s * (s.f1 - s.f0), K2 = s.s * (s.f2 - s.f0);
    return 10 * M45_kok((h) => (h * s.f2 - K2) - (h * s.f1 - K1), 0, 0, 10);
  }
  if (k === 4) {
    const fB = s.fA + s.D, f = fB + s.e, KA = 0.4 * (f - s.fA), h = KA / (f - s.fA);
    const E = KA + h * s.fA; // fotonun enerjisi (eV)
    return E - h * fB;
  }
  const f1 = s.f0 + s.d; return M45_kok(M45_dogru([s.f0, 0], [f1, 0.4 * s.d]), s.Kt, 0, 100);
};

// ---- fiz12-modern-fotoelektron-elektrik-alan-zor ----
// Fotoelektron SI birimlerinde adım adım hareket ettirilir (F = −e·E sabit; hız Verlet): durma anı ve en uzak nokta, hızın işaret
// değiştirdiği adımda doğrusal ara değerle bulunur. Hızlandırıcı gerilimde 1 cm'lik hayali aralık (E = U/d) koşulur; sonuç d'den
// bağımsızdır. En küçük alan, en uzak noktanın d'ye eşit olduğu E ikiye bölmeyle aranır.
const M45_e = 1.6e-19, M45_m = 9.1e-31;
const M45_kos = (KeV, E, x1) => { // E > 0: geciktirici. x1 verilirse x1'e varınca durur. → {s (m), t (s), v (m/s)}
  let v = Math.sqrt(2 * KeV * M45_e / M45_m), x = 0, t = 0;
  const a = -M45_e * E / M45_m, tt = v > 0 ? Math.abs(v / a) : 1e-9, dt = (x1 ? Math.min(tt, 1e-8) : tt) / 4000;
  for (let i = 0; i < 4e6; i++) {
    const v2 = v + a * dt, x2 = x + v * dt + 0.5 * a * dt * dt;
    if (x1 && x2 >= x1) { const q = (x1 - x) / (x2 - x); return { s: x1, t: t + q * dt, v: v + q * (v2 - v) }; }
    if (v2 <= 0) { const q = v / (v - v2); return { s: x + v * q * dt + 0.5 * a * q * q * dt * dt, t: t + q * dt, v: 0 }; }
    v = v2; x = x2; t += dt;
  }
  return { s: x, t, v };
};
S["fiz12-modern-fotoelektron-elektrik-alan-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return M45_kos(1240 / s.lam - s.W, s.U / (s.d / 100)).s * 1000;
  if (k === 2) return M45_kos(1240 / s.lam - s.W, -s.U / 0.01, 0.01).v / 1e6;
  if (k === 3) {
    const K = 4.14 * s.fr - s.W; let lo = 1, hi = 1e5;
    for (let i = 0; i < 60; i++) { const mid = Math.sqrt(lo * hi); if (M45_kos(K, mid).s > s.d / 100) lo = mid; else hi = mid; }
    return Math.sqrt(lo * hi);
  }
  if (k === 4) { const isJ = M45_e * s.E * s.s / 1000; return 1240 / (isJ / M45_e + s.W); } // alanın yaptığı iş (J) → eV
  return M45_kos(1240 / s.lam - s.W, s.E).t * 1e9;
};

// ---- fiz12-tork-asili-tabela-orta ----
// Düzlemde vektörlerle: O = (0, 0), çubuk +x yönünde. Her kuvvetin O'ya göre torku τ = r × F (z bileşeni) hesaplanır; tel/payanda
// kuvveti, bağlandığı iki noktayı birleştiren birim vektörle 1 N alınıp torku bulunur ve denge Στ = 0'dan ölçeklenir.
// Ters sorularda bilinmeyen (kütle, konum) ikiye bölmeyle Στ = 0 yapılarak aranır.
const T45_tork = (r, F) => r[0] * F[1] - r[1] * F[0];
const T45_birim = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return [dx / L, dy / L]; };
const T45_LH = (p) => [[1.2, 0.9], [1.6, 1.2], [0.9, 1.2]][p - 1];
const T45_yukTork = (yukler) => yukler.reduce((t, [x, m]) => t + T45_tork([x, 0], [0, -10 * m]), 0); // [konum (m), kütle (kg)]
const T45_ipBirim = (att, duvar) => T45_tork(att, T45_birim(att, duvar)); // 1 N'luk tel/payanda kuvvetinin torku
const T45_bol = (fn, lo, hi) => { const s0 = Math.sign(fn(lo)); for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (Math.sign(fn(m)) === s0) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-tork-asili-tabela-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) {
    const [L, h] = T45_LH(s.p), a2 = L - 0.2;
    return -T45_yukTork([[L / 2, s.M], [0.3, s.m / 2], [a2, s.m / 2]]) / T45_ipBirim([L, 0], [0, h]);
  }
  if (k === 2) {
    const L = [1.2, 1.6, 1.8][s.p - 1], h = [0.8, 0.6, 1.2][s.p - 1], tIp = s.Tm * T45_ipBirim([L / 2, 0], [0, h]);
    return T45_bol((m) => tIp + T45_yukTork([[L / 2, s.M], [L, m]]), 0, 500);
  }
  if (k === 3) {
    const [L, h] = T45_LH(s.p), tIp = s.T * T45_ipBirim([L, 0], [0, h]);
    return T45_bol((x) => tIp + T45_yukTork([[L / 2, s.M], [x, s.m]]), -50, 50);
  }
  if (k === 4) {
    const b = [0.3, 0.4, 0.45][s.q - 1], hs = [0.4, 0.3, 0.6][s.q - 1];
    const tItme = T45_tork([b, 0], T45_birim([0, -hs], [b, 0])); // payanda iter: kuvvet duvardaki uçtan rafa doğru
    return -T45_yukTork([[s.L / 2, s.M], [s.L - 0.1, s.m]]) / tItme;
  }
  const [L, h] = T45_LH(s.p), tIp = s.T * T45_ipBirim([L, 0], [0, h]);
  return T45_bol((M) => tIp + T45_yukTork([[L / 2, M], [L - 0.2, s.m]]), -100, 100);
};

S["fiz12-cembersel-donme-dolap-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-cembersel-donen-platform-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-kutlecekim-uydu-enerji-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-kutlecekim-denge-noktasi-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-momentum-iki-boyut-carpisma-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-momentum-kum-arabasi-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

// ---- fiz12-atom-iyonlasma-enerji-acik ----
// İyonlaşma enerjisi düzey farkları toplanarak (n → n+1 → … zinciri, telesko kuyruğu ayrı) bulunur; dalga boyu foton enerjisi
// E(λ) = 1240/λ'nın ikiye bölmeyle tersine çevrilmesiyle; Z, n ve n_H tam sayı taramasıyla (ters yön) bulunur.
const A45_Ry = 13.6, A45_hc = 1240;
const A45_iyon = (Z, n) => { // Σ (E_{k+1} − E_k), k = n … N−1, artı N'den sonsuza kalan (≈ Ry·Z²/N²)
  let t = 0, N = 4000;
  for (let k = n; k < N; k++) t += A45_Ry * Z * Z * (1 / (k * k) - 1 / ((k + 1) * (k + 1)));
  return t + (A45_Ry * Z * Z) / (N * N);
};
const A45_lamda = (E) => { // 1240/λ = E çözümü (λ büyüdükçe foton enerjisi azalır)
  let a = 1, b = 1e5;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (A45_hc / m > E) a = m; else b = m; }
  return (a + b) / 2;
};
const A45_tara = (f, hedef, ust) => { let en = 1, fark = Infinity; for (let k = 1; k <= ust; k++) { const d = Math.abs(f(k) - hedef); if (d < fark) { fark = d; en = k; } } return en; };
S["fiz12-atom-iyonlasma-enerji-acik"] = {
  parts: {
    0: (s) => {
      if (s.kurgu === 1) return A45_iyon(1, s.n);
      if (s.kurgu === 2) return A45_iyon(s.Z, 1);
      if (s.kurgu === 3) return A45_tara((z) => A45_iyon(z, 1), s.Em, 20);
      if (s.kurgu === 4) return A45_tara((k) => A45_iyon(1, 1) - A45_iyon(1, k), s.E1, 30);
      const Z = s.p <= 3 ? 2 : 3, n = Z * (s.p <= 3 ? s.p : s.p - 3);
      return A45_iyon(Z, n);
    },
    1: (s) => {
      if (s.kurgu === 1) return A45_lamda(A45_iyon(1, s.n));
      if (s.kurgu === 2) return A45_hc / s.lam - A45_iyon(s.Z, 1);
      if (s.kurgu === 3) { const Z = A45_tara((z) => A45_iyon(z, 1), s.Em, 20); return A45_iyon(Z, 2); }
      if (s.kurgu === 4) { const n = A45_tara((k) => A45_iyon(1, 1) - A45_iyon(1, k), s.E1, 30); return A45_lamda(A45_iyon(1, n)); }
      const Z = s.p <= 3 ? 2 : 3, n = Z * (s.p <= 3 ? s.p : s.p - 3);
      return A45_tara((k) => A45_iyon(1, k), A45_iyon(Z, n), 30);
    },
  },
};

// ---- fiz12-bhh-sarkac-gezegen-acik ----
// g, Newton'un kütle çekim yasasıyla gerçek sabitlerden (G, M_D, R_D) hesaplanır ve Dünya değeri 10 m/s²'ye ölçeklenir (metnin kabulü);
// periyot B45_periyot benzetimiyle (k → g, m → L: ẍ = −(g/L)·x), boy ve kütle oranı ters yoldan (ikiye bölme) bulunur.
const B45_G = 6.674e-11, B45_MD = 5.972e24, B45_RD = 6.371e6;
const B45_gYuzey = (Mkat, Rkat) => { const gGercek = B45_G * B45_MD * Mkat / Math.pow(B45_RD * Rkat, 2), gD = B45_G * B45_MD / (B45_RD * B45_RD); return 10 * gGercek / gD; };
const B45_ara = (fn, hedef, lo, hi) => { for (let i = 0; i < 100; i++) { const mid = (lo + hi) / 2; if (fn(mid) < hedef) lo = mid; else hi = mid; } return (lo + hi) / 2; }; // fn artan
const B45_gez = (s) => {
  const k = s.kurgu;
  if (k === 1) return B45_gYuzey(s.a, s.b);
  if (k === 2) return B45_gYuzey(1 / 81, 0.27);
  if (k === 3) return B45_ara((g) => -B45_periyot(g, s.L), -s.T, 0.1, 100); // periyot g ile azalır
  if (k === 4) return B45_gYuzey(Math.pow(s.n, 3), s.n); // aynı yoğunluk: kütle R³ ile
  return B45_gYuzey(s.a, s.b);
};
S["fiz12-bhh-sarkac-gezegen-acik"] = {
  parts: {
    0: (s) => B45_gez(s),
    1: (s) => {
      const k = s.kurgu, g = B45_gez(s);
      if (k === 1 || k === 4) return B45_periyot(g, s.L);
      if (k === 2) return B45_ara((L) => B45_periyot(g, L), s.T, 1e-4, 10) * 100;
      if (k === 3) return B45_ara((M) => B45_gYuzey(M, s.b), g, 1e-4, 100); // g'yi veren kütle katı
      const LD = B45_ara((L) => B45_periyot(10, L), s.TE, 1e-4, 10), LP = B45_ara((L) => B45_periyot(g, L), s.TE, 1e-4, 10);
      return (LP - LD) * 100;
    },
  },
};

module.exports = S;
