// questions/fizik-p31.js için bağımsız çözümler (K14 parti 21, issue #31): şablon formüllerini kullanmaz;
// alanı Biot–Savart sayısal integraliyle, ısıyı/yükü adım adım benzetimle hesaplar, bilinmeyeni bisection ile bulur.
"use strict";
const S = {};
const MU0 = 4e-7 * Math.PI;
const bis = (f, hedef, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
// Biot–Savart: sonsuz uzun düz tel; z = r·sinh(t) değişimiyle Simpson integrali (T = ±18); sonuç Tesla
function telB(I, r) {
  const n = 4000, T = 18, h = (2 * T) / n; let sum = 0;
  for (let i = 0; i <= n; i++) { const t = -T + i * h, w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2; sum += w / (r * Math.cosh(t) ** 2); }
  return (MU0 * I / (4 * Math.PI)) * sum * h / 3;
}

// ---- 10 manyetizma: düz tel ters ----
S["fiz10-manyetizma-duz-tel-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bis((I) => telB(I, s.r / 100), s.B * 1e-6, 0, 1e4);        // A
  if (k === 2) return bis((r) => -telB(s.I, r), -s.B * 1e-6, 1e-4, 1e3);        // m (alan r ile azalır)
  if (k === 3) return bis((r) => -telB(s.I, r / 100), -s.B * 1e-6, 1e-6, 1e6);  // cm
  if (k === 4) return bis((I) => telB(I, s.r / 1000), s.B * 1e-6, 0, 1e4);       // A
  const I = s.q / s.t; return telB(I, s.r / 100) * 1e6;                          // μT
};

// ---- 10 manyetizma: bobin ters — Ampère çevrimi: B·L = μ₀·N·I (ideal uzun bobin); bilinmeyen bisection ile ----
const bobB = (N, I, Lm) => MU0 * N * I / Lm; // T
S["fiz10-manyetizma-bobin-ters-orta"] = (s) => {
  const k = s.kurgu, B = s.k * Math.PI * 1e-4;
  if (k === 1) return Math.round(bis((N) => bobB(N, s.I, s.L / 100), B, 0, 1e5));
  if (k === 2) return bis((I) => bobB(s.N, I, s.L / 100), B, 0, 1e3);
  if (k === 3) return bis((L) => -bobB(s.N, s.I, L), -B, 1e-4, 1e3) * 100;
  if (k === 4) return bis((I) => bobB(1, I, 0.01 / s.nc), B, 0, 1e3);
  const N = bis((n) => bobB(n, s.I, s.L / 100), B, 0, 1e5); return (s.L / N) * 10; // mm
};

// ---- 10 manyetizma: tele etki eden kuvvet ters — F = I·(L × B) vektörel çarpımı; bilinmeyen bisection ile ----
const tel3 = (I, Lm, B, thDeg) => { const a = thDeg * Math.PI / 180, Lv = [Lm * Math.cos(a), Lm * Math.sin(a), 0], Bv = [B, 0, 0]; // B +x, tel x-y düzleminde
  const c = [Lv[1] * Bv[2] - Lv[2] * Bv[1], Lv[2] * Bv[0] - Lv[0] * Bv[2], Lv[0] * Bv[1] - Lv[1] * Bv[0]]; return I * Math.hypot(...c); };
S["fiz10-manyetizma-tel-kuvvet-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bis((B) => tel3(s.I, s.d / 100, B, 90), s.F * 1e-3, 0, 100) * 1000;     // mT
  if (k === 2) return bis((I) => tel3(I, s.L / 100, s.B, 90), s.F * 1e-3, 0, 1e3);             // A
  if (k === 3) return bis((L) => tel3(s.I, L, s.B, 90), s.F, 0, 1e3) * 100;                    // cm
  if (k === 4) return bis((I) => tel3(I, s.L / 100, s.B, s.th), s.F, 0, 1e3);                  // A
  return bis((I) => tel3(I, s.L / 100, s.B * 1e-3, 90), (s.m * 1e-3) * 10, 0, 1e3);            // A: F = m·g
};

// ---- 10 elektrostatik: yük nicemlenmesi — elektronları tek tek sayarak (tamsayı yük, coulomb): q = Σ(±e) ----
const yuk = (nElektronFazla) => nElektronFazla * 1.6e-19; // C
S["fiz10-elektrostatik-yuk-kuantumu-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yuk(s.a * 1e10) * 1e9;                            // nC
  if (k === 2) { let n = 0; while (yuk(n) * 1e9 < s.q - 1e-9) n += 1e9; return Math.round(n / 1e10 * 1e3) / 1e3; } // ·10¹⁰ (adım adım sayarak)
  if (k === 3) return yuk(s.b * 1e12) * 1e6;                            // μC
  if (k === 4) return (s.q0 * 1e-9 - yuk(s.a * 1e10)) * 1e9;            // elektron eklemek yükü azaltır
  return (yuk(s.b * 1e10) - yuk(-s.a * 1e10)) * 1e9;                    // q_B − q_A
};

// ---- 10 elektrostatik: yük korunumu — cisimlerin yük defterini (kayıt tablosu) tutarak: ilk toplam = son toplam ----
S["fiz10-elektrostatik-yuk-korunumu-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const d = { A: s.a0, B: s.b0 }; d.A -= s.a0 - s.a1; return d.B + (s.a0 - s.a1); }   // A'nın verdiği B'ye geçer
  if (k === 2) { const d = { A: s.a0, B: s.b0, C: s.c0 }; d.A = s.a1; d.B = s.b1; const kalan = s.a0 + s.b0 + s.c0 - d.A - d.B; return kalan; }
  if (k === 3) { const e = 1.6e-19, dq = s.n * 1e10 * e * 1e9; return s.b0 + dq; }                  // B elektron verir → pozitifleşir
  if (k === 4) return s.a1 + (s.b1 - s.b0);                                                         // A'nın sonu + B'nin kazancı
  const kayip = (s.q0 - s.q1) * 1e-9; return Math.round(kayip / 1.6e-19 / 1e10);                    // ·10¹⁰ elektron
};

// ---- 10 elektrostatik: özdeş kürelerin ortak dokunması — küre küre ikili dokunma dizisiyle (denge tekrarı) benzetilir ----
// Birlikte dokunma = bir tel ağıyla bağlama: her adımda rastgele iki küre ortalamasını alır; yakınsama = ortak yük (yük korunumu).
const yakinsat = (qs) => { const a = qs.slice(); for (let it = 0; it < 4000; it++) for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) { const m = (a[i] + a[j]) / 2; a[i] = m; a[j] = m; } return a[0]; };
S["fiz10-elektrostatik-ozdes-kure-ortak-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yakinsat([s.A, s.B, s.C]);
  if (k === 2) { const ab = yakinsat([s.A, s.B]); return yakinsat([ab, s.C]); }
  if (k === 3) { // ters: C'yi, ortak değerin F olmasını sağlayacak biçimde bisection ile bul
    return bis((c) => yakinsat([s.A, s.B, c]), s.F, -1e3, 1e3);
  }
  if (k === 4) return yakinsat([0, s.B]); // A topraklanınca 0
  return yakinsat([s.Q].concat(Array(s.n - 1).fill(0)));
};

// ---- 9 ısı: öz ısı — sıcaklığı küçük adımlarla yükselterek (her adımda dQ = m·c·dT toplanır); bilinmeyen için ısıyı adım adım harcar ----
const adimQ = (mc, T0, T1) => { const n = 2000, dT = (T1 - T0) / n; let q = 0; for (let i = 0; i < n; i++) q += mc * Math.abs(dT); return q; }; // J (mc: J/°C)
S["fiz9-isi-ozisi-q-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return adimQ(s.m * 4.2, s.T1, s.T1 + s.dT) / 1000;                 // kJ
  if (k === 2) return adimQ(s.m * 0.9, s.T1, s.T1 + s.dT);                          // J
  if (k === 3) return adimQ(s.m * 0.45, s.T2, s.T1) / 1000;                         // soğurken verilen ısı, kJ
  if (k === 4) { let T = s.T0, q = s.Qk * 1000; const mc = s.m * 4.2, h = 0.001; while (q > 1e-9) { const dq = Math.min(q, mc * h); T += dq / mc; q -= dq; } return T; } // °C
  return s.C * (s.T2 - s.T1) / 1000;                                                // C·ΔT, kJ
};

// ---- 9 ısı: hâl değişimi — gram gram ilerleyerek (her gram için L joule); bilinmeyen için ısıyı gram gram harcar ----
const gramGram = (m, L) => { let q = 0; for (let g = 0; g < m; g++) q += L; return q; }; // J
S["fiz9-isi-hal-degisimi-q-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return gramGram(s.m, 334) / 1000;
  if (k === 2) return gramGram(s.m, 2260) / 1000;
  if (k === 3) return gramGram(s.m, 25) / 1000;
  if (k === 4) { let L = 0; while (gramGram(s.m, L) < s.Q * 1000 - 1e-6) L += 1; return L; } // L'yi 1 J/g adımlarla artırarak bul
  let kalan = s.Q * 1000, g = 0; while (kalan > 1e-6) { kalan -= 334; g += 1; } return g; // kaç gram erir
};

// ---- 9 ısı: sıcaklık ölçekleri — her ölçeği iki sabit noktadan doğrusal fonksiyon olarak kurup (eğim, kesişim) tersleyerek ----
const olcek = (a, b) => ({ egim: (b - a) / 100, kes: a }); // °C → ölçek:  deger = kes + egim·t
const ters = (o, deger) => (deger - o.kes) / o.egim;
S["fiz9-isi-sicaklik-olcegi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ters(olcek(s.a, s.b), s.x);                                  // °C
  if (k === 2) { const o = olcek(s.a, s.b); return o.kes + o.egim * s.C; }           // °X
  if (k === 3) return s.C + 273.15 - 0.15;                                           // K (273 alınır)
  if (k === 4) { const o = olcek(s.a, s.b); return (o.kes + o.egim * s.dC) - (o.kes + o.egim * 0); } // fark
  const t = ters(olcek(s.a1, s.b1), s.x), o2 = olcek(s.a2, s.b2); return o2.kes + o2.egim * t; // °Y
};

// ---- 9 hareket: sabit sürat — zaman adımlı (saniye saniye / dakika dakika) konum ilerletme benzetimi ----
const ilerle = (vMs, tSn) => { let x = 0; const dt = 0.5; for (let t = 0; t < tSn - 1e-9; t += dt) x += vMs * dt; return x; }; // m
S["fiz9-hareket-sabit-surat-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ilerle(s.v * 1000 / 3600, s.t);                              // m
  if (k === 2) { let v = 0.1; while (ilerle(v, s.t) < s.x - 1e-6) v += 0.01; return Math.round(v * 100) / 100; } // m/s (hız tarayarak)
  if (k === 3) { let t = 0; while (ilerle(s.v * 1000 / 3600, t * 60) < s.x * 1000 - 1e-6) t += 1; return t; }      // dk (dakika dakika)
  if (k === 4) { let v = 1; while (ilerle(v / 3.6, s.t) < 400 - 1e-6) v += 0.1; return Math.round(v * 10) / 10; }  // km/h
  return ilerle(s.v * 1000 / 3600, s.t * 60) / 1000;                                // km
};

// ---- 9 hareket: konum–zaman grafiği — grafiğin köşe noktalarından (t, x) parçalı doğrusal fonksiyon kurar, eğimi sayısal türevle okur ----
const parcali = (pts) => (t) => { for (let i = 0; i + 1 < pts.length; i++) { const [t0, x0] = pts[i], [t1, x1] = pts[i + 1]; if (t >= t0 && t <= t1) return x0 + (x1 - x0) * (t - t0) / (t1 - t0); } return NaN; };
const turev = (f, t, h = 1e-3) => (f(t + h) - f(t - h)) / (2 * h);
S["fiz9-hareket-konum-zaman-grafik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.abs(turev(parcali([[0, 0], [s.t1, s.x1]]), s.t1 / 2));
  if (k === 2) return Math.abs(turev(parcali([[0, s.x0], [s.t1, s.x1]]), s.t1 / 2));
  if (k === 3) return Math.abs(turev(parcali([[0, s.x0], [s.t1, 0]]), s.t1 / 2));
  if (k === 4) return Math.abs(turev(parcali([[0, s.x0], [s.t1, s.x0], [s.t2, s.x2]]), (s.t1 + s.t2) / 2));
  const f = parcali([[0, s.x0], [s.t1, s.x1], [s.T, s.x0 + (s.x1 - s.x0) / s.t1 * s.T]]); return f(s.T); // doğrusal uzatma
};

// ---- 9 hareket: konum tablosu — tablodaki konumları (satırları) yeniden üretip ardışık farkların ortalamasından sürat bulur ----
const sutunlar = (x0, v, dt) => [0, 1, 2, 3].map((i) => x0 + v * i * dt);
const ortFark = (xs, dt) => { let t = 0; for (let i = 1; i < xs.length; i++) t += Math.abs(xs[i] - xs[i - 1]) / dt; return t / (xs.length - 1); };
S["fiz9-hareket-konum-tablo-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ortFark(sutunlar(s.x0, s.v, s.dt), s.dt);
  if (k === 2) return ortFark(sutunlar(s.x0, -s.v, s.dt), s.dt);
  if (k === 3) { const v = ortFark(sutunlar(s.x0, s.v, s.dt), s.dt); let x = s.x0; for (let t = 0; t < s.T; t++) x += v; return x; }   // saniye saniye ilerle
  if (k === 4) { const v = ortFark(sutunlar(s.x0, s.v, s.dt), s.dt); let x = s.x0, t = 0; while (x < s.X - 1e-9) { x += v; t += 1; } return t; }
  return ortFark(sutunlar(s.xL0, s.vL, s.dt), s.dt) - ortFark(sutunlar(s.xK0, s.vK, s.dt), s.dt);
};

module.exports = S;
