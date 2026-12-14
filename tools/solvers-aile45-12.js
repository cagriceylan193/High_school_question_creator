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

// ---- fiz12-cembersel-donme-dolap-acik ----
// Yolcunun konumu r(t) = r·(cos(θ0 + ωt), sin(θ0 + ωt)) yazılır; ivme vektörü konumun sayısal ikinci türevinden (merkezî fark) bulunur.
// Koltuk/küre/bar kuvveti F = m·a − m·g vektörel olarak hesaplanır (g = (0, −10)); tepede θ0 = 90°, dipte θ0 = 270°. π ≈ 3 kabulü
// (ω = 6/T, ω = 6n/60) metinden gelir. Sürat istenen durumlar (N = 0, ölçülen N) ikiye bölmeyle aranır.
const C45_pi = 3;
const C45_ivme = (r, w, th) => { // th derece; dönüş: [ax, ay] (m/s²)
  const h = 1e-3 / Math.max(w, 1e-6), p = (t) => [r * Math.cos(th * Math.PI / 180 + w * t), r * Math.sin(th * Math.PI / 180 + w * t)];
  const a = p(-h), b = p(0), c = p(h);
  return [(a[0] - 2 * b[0] + c[0]) / (h * h), (a[1] - 2 * b[1] + c[1]) / (h * h)];
};
const C45_F = (m, r, w, th) => { const a = C45_ivme(r, w, th); return [m * a[0], m * a[1] + m * 10]; }; // m·a − m·g, g = (0, −10)
const C45_bol = (fn, hedef, lo, hi) => { const art = fn(hi) > fn(lo); for (let i = 0; i < 200; i++) { const md = (lo + hi) / 2; if ((fn(md) < hedef) === art) lo = md; else hi = md; } return (lo + hi) / 2; };
S["fiz12-cembersel-donme-dolap-acik"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu;
      if (k === 1) return C45_F(s.m, s.r, 2 * C45_pi / s.T, 90)[1]; // tepede koltuk yukarı iter (+y)
      if (k === 2) return C45_bol((v) => C45_F(1, s.r, v / s.r, 90)[1], 0, 1, 500); // koltuk kuvveti sıfır
      if (k === 3) return C45_bol((v) => C45_F(s.m, s.r, v / s.r, 90)[1], s.Nt, 0.01, 100);
      if (k === 4) return -C45_F(s.M, s.r, s.v / s.r, 90)[1]; // küre aşağı iter (−y)
      return -C45_F(s.m, s.r, 2 * C45_pi * s.n / 60, 90)[1];
    },
    1: (s) => {
      const k = s.kurgu;
      if (k === 1) return C45_F(s.m, s.r, 2 * C45_pi / s.T, 270)[1];
      if (k === 2) { const v = C45_bol((u) => C45_F(1, s.r, u / s.r, 90)[1], 0, 1, 500); return (2 * C45_pi * s.r) / v; }
      if (k === 3) { const v = C45_bol((u) => C45_F(s.m, s.r, u / s.r, 90)[1], s.Nt, 0.01, 100); return C45_F(s.m, s.r, v / s.r, 270)[1]; }
      if (k === 4) return C45_bol((u) => C45_F(s.M, s.r, u / s.r, 90)[1], 0, 0.1, 100);
      return C45_F(s.m, s.r, 2 * C45_pi * s.n / 60, 270)[1];
    },
  },
};

// ---- fiz12-cembersel-donen-platform-acik ----
// Gereken merkezcil kuvvet C45_ivme ile (sayısal türev) bulunur ve en büyük statik sürtünme μ·m·g ile karşılaştırılır; sınır açısal hız,
// sınır yarıçap ve μ ikiye bölmeyle (kayma eşiği) aranır. Devir sayısı n = ω·60/(2·3) (π ≈ 3).
const C45_merkezcil = (m, r, w) => { const a = C45_ivme(r, w, 0); return m * Math.hypot(a[0], a[1]); };
const C45_wSinir = (mu, r) => C45_bol((w) => C45_merkezcil(1, r, w) - mu * 10, 0, 1e-3, 200); // r metre
S["fiz12-cembersel-donen-platform-acik"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu;
      if (k === 1) return C45_wSinir(s.mu, s.r / 100);
      if (k === 2) return C45_bol((r) => C45_merkezcil(1, r, 2 * C45_pi / s.T) - s.mu * 10, 0, 1e-3, 100);
      if (k === 3) return C45_merkezcil(1, s.r1 / 100, 2 * C45_pi * s.n / 60) / 10;
      if (k === 4) return Math.min(C45_wSinir(s.mu1, s.r1 / 100), C45_wSinir(s.mu2, s.r2 / 100));
      return C45_merkezcil(s.m, s.r1 / 100, 2 * C45_pi * s.n / 60);
    },
    1: (s) => {
      const k = s.kurgu;
      if (k === 1) return (C45_wSinir(s.mu, s.r / 100) * 60) / (2 * C45_pi);
      if (k === 2) { const w = 2 * C45_pi / s.T, r = C45_bol((x) => C45_merkezcil(1, x, w) - s.mu * 10, 0, 1e-3, 100); return w * r; }
      if (k === 3) { const mu = C45_merkezcil(1, s.r1 / 100, 2 * C45_pi * s.n / 60) / 10; return (C45_wSinir(mu, s.r2 / 100) * 60) / (2 * C45_pi); }
      if (k === 4) {
        const wF = C45_wSinir(s.mu1, s.r1 / 100), wT = C45_wSinir(s.mu2, s.r2 / 100);
        return wF < wT ? C45_merkezcil(s.m2, s.r2 / 100, wF) : C45_merkezcil(s.m1, s.r1 / 100, wT);
      }
      const w = 2 * C45_pi * s.n / 60;
      return 100 * C45_bol((r) => C45_merkezcil(1, r, w) - s.mu * 10, 0, 1e-4, 10);
    },
  },
};

// ---- fiz12-kutlecekim-uydu-enerji-acik ----
// Yörünge sürati çekim = merkezcil eşitliğinden ikiye bölmeyle bulunur (E_k = ½mv²); potansiyel enerji, cismi r'den çok uzağa
// (r·10⁵) götürmek için çekim kuvvetine karşı yapılan işin sayısal tümlevinden (u = ln x değişkeniyle Simpson) eksi işaretle alınır.
// GM = g·R² (Dünya: 10 · (6,4·10⁶)², Ay: 1,6 · (1,7·10⁶)²). Sonuçlar GJ / MJ.
const K45_GMD = 10 * 6.4e6 * 6.4e6, K45_GMA = 1.6 * 1.7e6 * 1.7e6;
const K45_v = (GM, r) => { let lo = 0, hi = 1e5; for (let i = 0; i < 200; i++) { const v = (lo + hi) / 2; if (v * v / r < GM / (r * r)) lo = v; else hi = v; } return (lo + hi) / 2; };
const K45_Ep = (GM, m, r) => { // −∫_r^∞ GMm/x² dx, x = e^u
  const a = Math.log(r), b = Math.log(r * 1e5), n = 2000, h = (b - a) / n, F = (u) => GM * m / Math.exp(2 * u) * Math.exp(u);
  let t = F(a) + F(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * F(a + i * h);
  return -(t * h / 3 + GM * m / (r * 1e5));
};
const K45_Ek = (GM, m, r) => 0.5 * m * Math.pow(K45_v(GM, r), 2);
const K45_E = (GM, m, r) => K45_Ek(GM, m, r) + K45_Ep(GM, m, r);
S["fiz12-kutlecekim-uydu-enerji-acik"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu, R = 6.4e6;
      if (k === 1) return K45_Ek(K45_GMD, s.m, s.a * R) / 1e9;
      if (k === 2) return 0.5 * s.m * Math.pow(s.v * 1000, 2) / 1e9;
      if (k === 3) return (K45_Ek(K45_GMD, s.m, s.b * R) - K45_Ek(K45_GMD, s.m, s.a * R)) / 1e9;
      if (k === 4) return (K45_Ek(K45_GMD, s.m, (6400 + s.h2) * 1e3) - K45_Ek(K45_GMD, s.m, (6400 + s.h1) * 1e3)) / 1e9;
      return K45_E(K45_GMA, s.m, (1700 + s.h) * 1e3) / 1e6;
    },
    1: (s) => {
      const k = s.kurgu, R = 6.4e6;
      if (k === 1) return K45_E(K45_GMD, s.m, s.a * R) / 1e9;
      if (k === 2) { // yarıçap, ölçülen süratten ikiye bölmeyle (v azalır r artarken)
        let lo = 1e6, hi = 1e9; for (let i = 0; i < 200; i++) { const r = Math.sqrt(lo * hi); if (K45_v(K45_GMD, r) > s.v * 1000) lo = r; else hi = r; }
        return K45_Ep(K45_GMD, s.m, Math.sqrt(lo * hi)) / 1e9;
      }
      if (k === 3) return (K45_E(K45_GMD, s.m, s.b * R) - K45_E(K45_GMD, s.m, s.a * R)) / 1e9;
      if (k === 4) return (K45_Ep(K45_GMD, s.m, (6400 + s.h2) * 1e3) - K45_Ep(K45_GMD, s.m, (6400 + s.h1) * 1e3)) / 1e9;
      return (K45_E(K45_GMA, s.m, (1700 + s.h) * 1e3) - K45_Ep(K45_GMA, s.m, 1.7e6)) / 1e6;
    },
  },
};

// ---- fiz12-kutlecekim-denge-noktasi-acik ----
// Sıfır noktası iki çekim kuvvetinin farkı F(x) = M₁/x² − M₂/(d − x)² ikiye bölmeyle sıfırlanarak bulunur (oran/kök formülü yok);
// ters soruda kütle oranı, sıfır noktası verilen yere düşene kadar ikiye bölmeyle aranır. Kuvvet ve alan GM = g·R² ile hesaplanır.
const K45_sifir = (M1, M2, d) => { let lo = d * 1e-9, hi = d * (1 - 1e-9); for (let i = 0; i < 200; i++) { const x = (lo + hi) / 2; if (M1 / (x * x) > M2 / ((d - x) * (d - x))) lo = x; else hi = x; } return (lo + hi) / 2; };
S["fiz12-kutlecekim-denge-noktasi-acik"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu;
      if (k === 1) return K45_sifir(81, 1, s.d);
      if (k === 2) return K45_sifir(s.k, 1, s.d);
      if (k === 3) return K45_sifir(s.m1, s.m2, s.d);
      if (k === 4) { let lo = 1, hi = 1e4; for (let i = 0; i < 200; i++) { const q = Math.sqrt(lo * hi); if (K45_sifir(q, 1, s.d1 + s.d2) < s.d1) lo = q; else hi = q; } return Math.sqrt(lo * hi); }
      return K45_sifir(1, 333000, s.d * 1e6); // x Dünya'dan ölçülür: Dünya birinci cisim
    },
    1: (s) => {
      const k = s.kurgu;
      if (k === 1) { const x = K45_sifir(81, 1, s.d) * 1e3; return K45_GMD * s.m / (x * x); }
      if (k === 2) { const MB = (s.k + 1) / (s.j + 1); return K45_sifir(s.j * MB, MB, s.d); } // toplam kütle (k + 1)·M_B korunur
      if (k === 3) { const r = s.d / 200; return 6.67e-11 * s.m0 * (s.m1 / (r * r) - s.m2 / (r * r)) * 1e9; }
      if (k === 4) { let lo = 1, hi = 1e4; for (let i = 0; i < 200; i++) { const q = Math.sqrt(lo * hi); if (K45_sifir(q, 1, s.d1 + s.d2) < s.d1) lo = q; else hi = q; } return Math.sqrt(lo * hi) / (s.n * s.n); }
      const x = K45_sifir(1, 333000, s.d * 1e6) * 1e3; return K45_GMD / (x * x) * 1000;
    },
  },
};

// ---- fiz12-momentum-iki-boyut-carpisma-acik ----
// Momentum vektörleri [doğu, kuzey] dizileriyle toplanır; büyüklük ve açı atan2 ile (derece), şablonun ara değerleri kullanılmaz.
const Mo45_top = (...vs) => vs.reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
const Mo45_kat = (k, v) => [k * v[0], k * v[1]];
const Mo45_boy = (v) => Math.hypot(v[0], v[1]);
const Mo45_aci = (y, x) => (Math.atan2(y, x) * 180) / Math.PI;
const Mo45_iki = (s) => {
  const k = s.kurgu;
  if (k === 1) { const P = Mo45_top(Mo45_kat(s.m1, [s.v1, 0]), Mo45_kat(s.m2, [0, s.v2])); const V = Mo45_kat(1 / (s.m1 + s.m2), P); return [Mo45_boy(V), Mo45_aci(V[1], V[0])]; }
  if (k === 2) { const A = [s.vA * s.cs, s.vA * s.sn] /* metindeki sin/cos 37°–53° yaklaşık değerleri */, B = Mo45_top([s.v0, 0], Mo45_kat(-1, A)); return [Mo45_boy(B), Mo45_aci(-B[1], B[0])]; }
  if (k === 3) { const P3 = Mo45_kat(-1, Mo45_top(Mo45_kat(s.m1, [s.v1, 0]), Mo45_kat(s.m2, [0, s.v2]))); const V3 = Mo45_kat(1 / s.m3, P3); return [Mo45_boy(V3), Mo45_aci(-V3[1], -V3[0])]; }
  if (k === 4) { // B'nin kütlesi ikiye bölmeyle: ortak hız açısı θ olana dek
    let lo = 0, hi = 1000; // metindeki tan değeri (tan 37° = 0,75 …) hedeflenir
    for (let i = 0; i < 200; i++) { const mb = (lo + hi) / 2; if ((mb * s.v2) / (s.m1 * s.v1) < s.tn) lo = mb; else hi = mb; }
    const mb = (lo + hi) / 2, V = Mo45_kat(1 / (s.m1 + mb), Mo45_top([s.m1 * s.v1, 0], [0, mb * s.v2]));
    return [mb, Mo45_boy(V)];
  }
  const P0 = Mo45_kat(s.M + s.m, [s.v0, 0]), Pk = Mo45_kat(s.m, [s.v0, s.u]), Vk = Mo45_kat(1 / s.M, Mo45_top(P0, Mo45_kat(-1, Pk)));
  return [Mo45_boy(Vk), Mo45_aci(-Vk[1], Vk[0])];
};
S["fiz12-momentum-iki-boyut-carpisma-acik"] = {
  parts: {
    0: (s) => Mo45_iki(s)[0],
    1: (s) => Mo45_iki(s)[1],
  },
};

// ---- fiz12-momentum-kum-arabasi-acik ----
// Kütle küçük parçalar hâlinde eklenir/çıkarılır (her adımda yatay momentum korunur); itme ve kuvvet momentum farkından.
const Mo45_ekle = (M, v0, m, n = 20000) => { let mm = M, v = v0; const dm = m / n; for (let i = 0; i < n; i++) { v = (mm * v) / (mm + dm); mm += dm; } return v; };
const Mo45_kum = (s) => {
  const k = s.kurgu;
  if (k === 1) { const v = Mo45_ekle(s.M, s.v0, s.m); return [v, (0.5 * s.M * s.v0 ** 2 - 0.5 * (s.M + s.m) * v * v) / 1000]; }
  if (k === 2) { const v = Mo45_ekle(s.M, s.v0, s.m); return [v, Math.abs(s.M * v - s.M * s.v0) / (s.t * 60)]; }
  if (k === 3) { let mm = s.M, v = s.v0; const n = 1000, dm = s.m / n; for (let i = 0; i < n; i++) { const p = mm * v - dm * v; mm -= dm; v = p / mm; } return [v, mm * v]; }
  if (k === 4) { const p = (s.M + s.m) * s.v0, v = (p - s.m * 0) / s.M; return [v, Math.abs(s.m * 0 - s.m * s.v0)]; }
  // k5: kişinin kütlesi, salın son süratinden ikiye bölmeyle
  let lo = 0, hi = 1000; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Mo45_ekle(s.M, s.v0, m, 2000) > s.v) lo = m; else hi = m; }
  const m = (lo + hi) / 2; return [m, m * s.v];
};
S["fiz12-momentum-kum-arabasi-acik"] = {
  parts: {
    0: (s) => Mo45_kum(s)[0],
    1: (s) => Mo45_kum(s)[1],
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
