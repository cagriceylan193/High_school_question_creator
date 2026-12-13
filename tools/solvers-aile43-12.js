// questions/fizik-cembersel-aile43-12.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- C43 ortak (çembersel): ivme konumun sayısal ikinci türevinden, ters sorular ikiye bölmeyle, atış adım adım benzetimle ----
const C43_G = 10, C43_PI = 3; // metinlerdeki kabuller: g = 10 m/s², π = 3
// C43_ivme: r yarıçaplı çemberde ω açısal hızla dönen noktanın ivme büyüklüğü (x(t) = r·cos ωt, y(t) = r·sin ωt; merkezi fark)
const C43_ivme = (r, w) => {
  const h = 1e-4 / Math.max(w, 1e-9), P = (t) => [r * Math.cos(w * t), r * Math.sin(w * t)];
  const [a, b, c] = [P(-h), P(0), P(h)];
  return Math.hypot((a[0] - 2 * b[0] + c[0]) / (h * h), (a[1] - 2 * b[1] + c[1]) / (h * h));
};
// C43_kok: [a, b] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const C43_kok = (g, a, b) => { let ga = g(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, gm = g(m); if ((gm > 0) === (ga > 0)) { a = m; ga = gm; } else b = m; } return (a + b) / 2; };

S["fiz12-cembersel-yatay-ip-gerilme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.m * C43_ivme(s.r, s.v / s.r);
  if (k === 2) return s.m * C43_ivme(s.r, (2 * C43_PI) / s.P);
  if (k === 3) return (s.m / 1000) * C43_ivme(s.r / 100, 2 * C43_PI * (s.n / 60));
  if (k === 4) return C43_kok((w) => s.m * C43_ivme(s.r, w) - s.F, 1e-3, 100);
  return C43_kok((v) => s.m * C43_ivme(s.r, v / s.r) - s.Tm, 1e-3, 500);
};

// düz viraj: gereken merkezcil ivme (sayısal) ile sürtünmenin verebileceği en büyük ivme μ·g karşılaştırılır; sınır ikiye bölmeyle
S["fiz12-cembersel-duz-viraj-surtunme-kolay"] = (s) => {
  const k = s.kurgu, gerek = (v, r) => C43_ivme(r, v / r);
  if (k === 1) return C43_kok((mu) => mu * C43_G - gerek(s.v, s.r), 1e-4, 5);
  if (k === 2) return C43_kok((v) => gerek(v, s.r) - s.mu * C43_G, 1e-3, 200);
  if (k === 3) return C43_kok((r) => s.mu * C43_G - gerek(s.v, r), 1e-3, 1e4);
  if (k === 4) return C43_kok((v) => gerek(v, s.r) - s.mu * C43_G, 1e-3, 200) * 3600 / 1000;
  const m = s.mt * 1000, fGerek = m * gerek(s.v, s.r);
  return fGerek <= s.mu * m * C43_G ? fGerek / 1000 : NaN; // kaymıyorsa statik sürtünme yalnız gerektiği kadar
};

// dönen duvar: duvarın tepkisi N = m·a (a sayısal merkezcil ivme); düşmeme için sürtünmenin üst sınırı μ·N, düşeyde ağırlığı karşılamalı
S["fiz12-cembersel-rotor-duvar-orta"] = (s) => {
  const k = s.kurgu, fark = (mu, r, w) => mu * C43_ivme(r, w) - C43_G; // birim kütle için (μ·N − m·g) / m
  if (k === 1) return C43_kok((w) => fark(s.mu, s.r, w), 1e-3, 100) * 60 / (2 * C43_PI);
  if (k === 2) return C43_kok((mu) => fark(mu, s.D / 200, 2 * C43_PI * s.n / 60), 1e-5, 50);
  if (k === 3) return fark(s.mu, s.r, s.w) >= 0 ? s.m * C43_G : NaN; // kaymıyor: düşey dengede sürtünme = ağırlık
  if (k === 4) return 2 * C43_PI / C43_kok((w) => C43_ivme(s.r, w) - C43_G, 1e-4, 10);
  return C43_kok((v) => fark(s.mu, s.r, v / s.r), 1e-3, 100);
};

// delik–asılı kütle: asılı cisim dengede → ip gerilmesi = M·g; dönen cismin m·a'sı bu gerilmeye eşitlenir (bilinmeyen ikiye bölmeyle)
S["fiz12-cembersel-delikten-asili-kutle-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return C43_kok((v) => s.m * C43_ivme(s.r, v / s.r) - s.M * C43_G, 1e-4, 100);
  if (k === 2) return 100 * C43_kok((r) => s.M * C43_G - s.m * C43_ivme(r, s.v / r), 1e-4, 100);
  if (k === 3) { const T = (s.n * 10 / 1000) * C43_G, w = C43_kok((w) => (s.mg / 1000) * C43_ivme(s.r, w) - T, 1e-3, 200); return 2 * C43_PI / w; }
  if (k === 4) return 1000 * (s.m / 1000) * C43_ivme(s.r, 2 * C43_PI * s.n / 60) / C43_G;
  // k5: pak kütlesi verilmiyor; keyfî bir m seçilir, ilk durumdan yarıçap sayısal bulunur, sonra aynı yarıçapta yeni sürat aranır
  const m = 0.17, r1 = C43_kok((rr) => s.M * C43_G - m * C43_ivme(rr, s.v1 / rr), 1e-5, 100);
  return C43_kok((v) => m * C43_ivme(r1, v / r1) - (s.M + s.dM) * C43_G, 1e-4, 100);
};

// C43_kay: sürtünmesiz 30° eğik düzlemde h0 yüksekliğinden h1 yüksekliğine v0 ilk süratle kayan cismin sürat karesi (zaman adımlı benzetim;
// korunumlu kuvvette sonuç yoldan bağımsız olduğundan ray biçimi yerine eğik düzlem benzetilir)
const C43_kay = (h0, h1, v0) => {
  const a = C43_G * Math.sin(Math.PI / 6), L = (h0 - h1) / Math.sin(Math.PI / 6), dt = Math.max(L, 1e-6) / 4000 / Math.max(v0 + 1, 1);
  let x = 0, v = v0 || 0;
  for (let i = 0; i < 1e7; i++) {
    const xn = x + v * dt + 0.5 * a * dt * dt;
    if (xn >= L) { const t = (-v + Math.sqrt(v * v + 2 * a * (L - x))) / a; v += a * t; break; }
    x = xn; v += a * dt;
  }
  return v * v;
};
// enerji + düşey çember: sürat benzetimden, merkeze yönelen net kuvvet = m·(sayısal merkezcil ivme)
S["fiz12-cembersel-enerji-dusey-cember-zor"] = (s) => {
  const k = s.kurgu, ac = (v2, R) => C43_ivme(R, Math.sqrt(v2) / R);
  if (k === 1) return s.m * ac(C43_kay(s.h, 2 * s.R, 0), s.R) - s.m * C43_G; // tepede N + mg merkeze
  if (k === 2) { const R = s.R / 100; return 100 * C43_kok((h) => ac(C43_kay(h, 2 * R, 0), R) - C43_G, 2 * R + 1e-6, 10 * R); }
  if (k === 3) return s.m * C43_G + s.m * ac(C43_kay(s.h, 0, 0), s.R); // dipte N − mg merkeze
  if (k === 4) return (C43_G + ac(C43_kay(s.R, 0, s.v0), s.R)) / C43_G;
  return s.m * ac(C43_kay(s.h, s.R, 0), s.R); // yan noktada yalnız N yatay
};

// C43_atis: h yüksekliğinden vx yatay süratle atılan cismin zaman adımlı benzetimi → { t, x, vy } (son adım tam çözülür)
const C43_atis = (vx, h) => {
  const dt = 1e-4; let t = 0, y = h, vy = 0;
  for (let i = 0; i < 1e7; i++) {
    const yn = y - vy * dt - 0.5 * C43_G * dt * dt;
    if (yn <= 0) { const tau = (-vy + Math.sqrt(vy * vy + 2 * C43_G * y)) / C43_G; t += tau; vy += C43_G * tau; break; }
    y = yn; vy += C43_G * dt; t += dt;
  }
  return { t, x: vx * t, vy };
};
// ip kopma + atış: kopma sürati sayısal merkezcil ivmeden (ikiye bölme), uçuş benzetimden; ters sorular ikiye bölmeyle
S["fiz12-cembersel-ip-kopma-atis-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const v = C43_kok((u) => s.m * C43_ivme(s.r, u / s.r) - s.Tm, 1e-3, 500); return C43_atis(v, s.h).x; }
  if (k === 2) return C43_kok((w) => C43_atis(w * s.r, s.h).x - s.x, 1e-3, 100);
  if (k === 3) { const v = (2 * C43_PI * s.r) / s.P, a = C43_atis(v, s.h); return Math.hypot(a.x, s.r); } // kuşbakışı: bırakma (0, r), iniş (x, r)
  if (k === 4) { const v = ((2 * C43_PI * s.n) / 60) * s.r; return C43_kok((h) => C43_atis(v, h).x - s.x, 0.01, 50); }
  const v = ((2 * C43_PI * s.n) / 60) * (s.r / 100), a = C43_atis(v, s.h);
  return Math.hypot(v, a.vy);
};

// ---- T43 ortak (tork): torklar vektörel çarpımla (τ = x·F_y − y·F_x), bilinmeyen ikiye bölmeyle; makaralar doğrusal denklem sistemiyle ----
const T43_G = 10;
// T43_tork: kuvvetlerin [x, y, Fx, Fy] listesinden dönme eksenine (orijin) göre net tork (saat yönünün tersi +)
const T43_tork = (L) => L.reduce((t, [x, y, Fx, Fy]) => t + x * Fy - y * Fx, 0);
// T43_kok: [a, b] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const T43_kok = (g, a, b) => { let ga = g(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, gm = g(m); if ((gm > 0) === (ga > 0)) { a = m; ga = gm; } else b = m; } return (a + b) / 2; };
// T43_coz: Gauss yok etmesiyle A·x = b
const T43_coz = (A, b) => {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < n; r++) if (r !== c) { const k = M[r][c] / M[c][c]; for (let j = c; j <= n; j++) M[r][j] -= k * M[c][j]; }
  }
  return M.map((r, i) => r[n] / r[i]);
};
// T43_yuv: eğimi φ olan düzlemde kaymadan yuvarlanan cisim (I = k·m·r², m = 1): m·a = m·g·sin φ − f, f·r = I·(a/r) ⇒ [a, f]
const T43_yuv = (k, sinf) => T43_coz([[1, 1], [k, -1]], [T43_G * sinf, 0]);

// kapı kolu: istenen tork vektörel çarpımla kurulur, bilinmeyen (kuvvet / uzaklık) ikiye bölmeyle aranır
S["fiz12-tork-kapi-kolu-kolay"] = (s) => {
  const k = s.kurgu, rad = Math.PI / 180;
  if (k === 1) { const hedef = T43_tork([[s.d1, 0, 0, s.F1]]); return T43_kok((F) => T43_tork([[s.d2, 0, 0, F]]) - hedef, 0, 1e4); }
  if (k === 2) return T43_kok((L) => Math.abs(T43_tork([[L * Math.cos(s.al * rad), L * Math.sin(s.al * rad), 0, -s.m * T43_G]])) - s.tau, 0, 10);
  if (k === 3) return 100 * T43_kok((r) => T43_tork([[r, 0, 0, s.F]]) - s.tau, 0, 1);
  if (k === 4) { // krank 0,17 m; yatayken ve düşeyle θ açısındayken düşey aşağı kuvvet
    const hedef = Math.abs(T43_tork([[0.17, 0, 0, -s.F1]]));
    return T43_kok((F) => Math.abs(T43_tork([[0.17 * Math.sin(s.th * rad), 0.17 * Math.cos(s.th * rad), 0, -F]])) - hedef, 0, 1e4);
  }
  return T43_kok((F) => Math.abs(T43_tork([[-s.D / 2, 0, 0, F], [s.D / 2, 0, 0, -F]])) - s.tau, 0, 1e4); // kuvvet çifti
};

// dönme dengesi: dayanağa göre net tork fonksiyonu kurulur, sıfır yapan bilinmeyen ikiye bölmeyle bulunur
S["fiz12-tork-tahterevalli-denge-kolay"] = (s) => {
  const k = s.kurgu, W = (m) => m * T43_G;
  if (k === 1) return T43_kok((d) => T43_tork([[-s.d1, 0, 0, -W(s.m1)], [d, 0, 0, -W(s.m2)]]), 0, 2);
  if (k === 2) return T43_kok((M) => T43_tork([[-s.a, 0, 0, -W(M)], [s.x, 0, 0, -W(s.m0)]]), 0, 100);
  if (k === 3) return T43_kok((m) => T43_tork([[-s.d1, 0, 0, -W(s.m1)], [s.d2, 0, 0, -W(m)]]), 0, 1000);
  if (k === 4) return T43_kok((x) => T43_tork([[x, 0, 0, -W(s.m1)], [x - s.L, 0, 0, -W(s.m2)]]), 0, s.L); // omuz orijinde: ön uç +x'te
  const p1 = 15 - s.d1; // cetvel okumaları; dayanak 15 cm'de
  return T43_kok((p) => T43_tork([[p1 - 15, 0, 0, -s.n1], [p - 15, 0, 0, -s.n2]]), 15, 30);
};

// yuvarlanma: enerji yerine eğik düzlemde kuvvet + tork denklemleri (sürtünme bilinmeyen) çözülür; v² = 2·a·s
S["fiz12-tork-yuvarlanan-cisim-zor"] = (s) => {
  const k = s.kurgu, sin30 = 0.5, vDip = (kI, h) => { const [a] = T43_yuv(kI, sin30); return Math.sqrt(2 * a * (h / sin30)); }; // h'den bağımsız eğim: 30°
  if (k === 1) return vDip(0.5, s.h) / s.r;
  if (k === 2) { const [a] = T43_yuv(1, s.h / s.L); return T43_kok((t) => 0.5 * a * t * t - s.L, 0, 100); }
  if (k === 3) { const v = vDip(0.4, s.h), r = 0.11, w = v / r; return 0.5 * (0.4 * s.m * r * r) * w * w; } // yarıçap sadeleşir
  if (k === 4) { const v = vDip(2 / 3, s.h / 100); return (100 * v * v) / (2 * T43_G); } // sürtünmesiz rampada yalnız öteleme
  const v = vDip(0.5, s.h), t = T43_kok((t) => 0.5 * T43_G * t * t - s.H, 0, 10);
  return v * t;
};

// kütleli makara: her cisim ve makara için Newton/tork denklemleri doğrusal sistem olarak çözülür
S["fiz12-tork-agir-makara-zor"] = (s) => {
  const k = s.kurgu, g = T43_G;
  if (k === 1) { const [a] = T43_coz([[s.m, 1], [-s.M / 2, 1]], [s.m * g, 0]); return T43_kok((t) => 0.5 * a * t * t - s.H, 0, 100); }
  if (k === 2) { const [a] = T43_coz([[s.m2, 0, 1], [s.m1, -1, 0], [-s.M / 2, -1, 1]], [s.m2 * g, -s.m1 * g, 0]); return (a / s.r) * s.t; }
  if (k === 3) { const [, T1, T2] = T43_coz([[-s.m1, 1, 0], [s.m2, 0, 1], [-s.M / 2, -1, 1]], [0, s.m2 * g, 0]); return T2 - T1; }
  if (k === 4) { const [a] = T43_coz([[s.m, 1], [-s.I / s.r, s.r]], [s.m * g, 0]); return 0.5 * a * s.t * s.t; }
  const [, T] = T43_coz([[s.m, 1], [-s.M, 1]], [s.m * g, 0]);
  return T;
};

// ---- kütle çekim (K43_): ikili sistem ve uydu yörüngesi — kuvvet dengeleri ikiye bölmeyle sayısal çözülür ----
const K43_G = 6.67e-11, K43_Ms = 2e30, K43_AU = 1.5e11, K43_yil = 3.15e7;
// logaritmik ikiye bölme (pozitif, çok geniş aralıklar için)
const K43_kok = (g, a, b) => { let ga = g(a); for (let i = 0; i < 300; i++) { const m = Math.sqrt(a * b), gm = g(m); if ((gm > 0) === (ga > 0)) { a = m; ga = gm; } else b = m; } return Math.sqrt(a * b); };
// kütle merkezi: m1·r1 = m2·(d − r1) denklemini r1 için (doğrusal ikiye bölme) çöz
const K43_kmr1 = (m1, m2, d) => { let a = 0, b = d; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (m1 * m - m2 * (d - m) > 0) b = m; else a = m; } return (a + b) / 2; };
// ikili sistemde açısal hız: 1. cisim için çekim kuvveti = m1·ω²·r1
const K43_omega = (m1, m2, d) => { const r1 = K43_kmr1(m1, m2, d), F = (K43_G * m1 * m2) / (d * d); return K43_kok((w) => m1 * w * w * r1 - F, 1e-15, 1e5); };
// periyodu T olan ikili sistemin uzaklığı
const K43_uzaklik = (m1, m2, T) => K43_kok((d) => 2 * Math.PI / K43_omega(m1, m2, d) - T, 1e3, 1e16);
// yörüngedeki cismin sürat ve merkezcil ivmesinden merkezdeki kütle (G·M/r² = v²/r)
const K43_kutle = (r, T) => { const v = (2 * Math.PI * r) / T; return K43_kok((M) => (K43_G * M) / (r * r) - (v * v) / r, 1e10, 1e35); };
// küre hacmi: 4π·x² kabuklarının Simpson toplamı
const K43_hacim = (R) => { const n = 200, h = R / n; let t = 0; for (let k = 0; k <= n; k++) { const x = k * h, c = k === 0 || k === n ? 1 : k % 2 ? 4 : 2; t += c * 4 * Math.PI * x * x; } return (t * h) / 3; };
// yüzeyde 1 kg'lık cisme etkiyen çekim kuvveti = g
const K43_g = (M, R) => (K43_G * M * 1) / (R * R);

S["fiz12-kutlecekim-ikili-yildiz-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const mA = s.mA * K43_Ms, mB = s.mB * K43_Ms, d = K43_uzaklik(mA, mB, s.T * K43_yil); return (d - K43_kmr1(mA, mB, d)) / K43_AU; }
  if (k === 2) { // B'nin kütlesi A'nın ivmesinden, A'nınki kütle merkezi koşulundan
    const d = s.d * K43_AU, rA = s.rA * K43_AU, w = (2 * Math.PI) / (s.T * K43_yil), mB = (w * w * rA * d * d) / K43_G;
    return K43_kok((mA) => mA * rA - mB * (d - rA), 1e20, 1e35) / K43_Ms;
  }
  if (k === 3) { const m1 = s.m1 * K43_Ms, m2 = s.m2 * K43_Ms, d = s.dk * 1e8, w = K43_omega(m2, m1, d); return (w * K43_kmr1(m2, m1, d)) / 1000; }
  if (k === 4) { // kendi çizelgesi: Plüton–Kharon, Eris–Dysnomia, Haumea–Hiʻiaka, Orcus–Vanth
    const C = [[1.30e22, 1.59e21, 1.96e7], [1.66e22, 8.2e19, 3.74e7], [4.01e21, 1.8e19, 4.99e7], [5.5e20, 8.7e19, 9.0e6]][s.sw - 1];
    return (2 * Math.PI) / K43_omega(C[1], C[0], C[2]) / 86400;
  }
  const m1 = s.m1 * K43_Ms, m2 = s.m2 * K43_Ms, d = K43_uzaklik(m1, m2, s.Ts);
  return (K43_omega(m1, m2, d) * K43_kmr1(m1, m2, d)) / 1000;
};

S["fiz12-kutlecekim-uydu-gezegen-yogunluk-zor"] = (s) => {
  const k = s.kurgu, gun = 86400, saat = 3600;
  if (k === 1) { const r = [4.22e8, 6.71e8, 1.07e9][s.sw - 1], T = [1.77, 3.55, 7.15][s.sw - 1] * gun; return K43_kutle(r, T) / K43_hacim(6.99e7); }
  if (k === 2) { const r = [9.38e6, 2.35e7, 3.69e6][s.sw - 1], T = [7.65, 30.3, 1.89][s.sw - 1] * saat; return K43_g(K43_kutle(r, T), 3.39e6); }
  if (k === 3) { const r = [1.222e9, 5.27e8, 2.38e8][s.sw - 1], T = [15.95, 4.518, 1.370][s.sw - 1] * gun; return K43_g(K43_kutle(r, T), 6.03e7); }
  if (k === 4) { const r = [3.84e8, 2.66e7, 6.91e6][s.sw - 1], T = [27.3 * gun, 11.97 * saat, 95.4 * 60][s.sw - 1]; return K43_kutle(r, T) / K43_hacim(6.37e6) / 1000; }
  const R = s.R * 1000, r = R + s.hk * 1000;
  return K43_kutle(r, s.Th * saat) / K43_hacim(R);
};

module.exports = S;
