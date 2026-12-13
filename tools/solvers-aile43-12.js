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

S["fiz12-tork-kapi-kolu-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-tork-tahterevalli-denge-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-tork-yuvarlanan-cisim-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-tork-agir-makara-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-kutlecekim-ikili-yildiz-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-kutlecekim-uydu-gezegen-yogunluk-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

module.exports = S;
