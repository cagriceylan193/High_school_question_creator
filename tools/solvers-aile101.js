// Bağımsız çözümler — aile101 (#156). Kalıp formüllerini kopyalamaz: SI birimlerine (kg, m³, N, Pa) çevirip
// durumu baştan hesaplar. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const g = 10;
const L = 1e-3, cm3 = 1e-6;

// ---- kaldırma: hava ----
S["fiz9-kaldirma-hava-kuvvet-kolay"] = (s) => {
  const k = s.kurgu;
  const yerdegisen = (rho, V) => rho * V;                     // yerinden edilen havanın kütlesi (kg)
  if (k === 1) return yerdegisen(1.2, s.V * L) * g;           // N
  if (k === 2) return (yerdegisen(1.2, s.V) * g) / 1000;      // kN
  if (k === 3) return yerdegisen(1.2, s.a * s.b * s.c * cm3) * g;
  if (k === 4) return yerdegisen(1.2, s.V) * g;
  return yerdegisen(1.0, s.V * L) * g;
};

S["fiz9-kaldirma-askida-kosul-kolay"] = (s) => {
  // askıda: yerinden edilen sıvının kütlesi = cismin kütlesi
  const k = s.kurgu;
  if (k === 1) return (s.d * s.V) / s.V;                     // ρ_sıvı = m/V (g/cm³)
  if (k === 2) { const rho = 1030; return rho * s.V * L; }   // kg
  if (k === 3) return (s.m / 1000) * g;                      // F_k = G
  if (k === 4) { const rho = 1030; return (s.M * 1000) / rho; } // m³
  return 1000 * s.V * cm3 * g;                               // G = ρ V g
};

S["fiz9-kaldirma-hava-hacim-ters-orta"] = (s) => {
  const k = s.kurgu, rhoH = 1.2;
  if (k === 1) return (s.dm / 1000) / rhoH / L;             // yer değiştiren hava kütlesi → L
  if (k === 2) return (s.F * 1000) / (rhoH * g);             // m³
  if (k === 3) return s.F / ((s.V * L) * g);                 // kg/m³
  if (k === 4) return s.F / (rhoH * g) / L;                  // L
  return s.F / (0.75 * g);                                   // m³
};

S["fiz9-kaldirma-hava-terazi-zor"] = (s) => {
  const k = s.kurgu, gL = (rho, VL) => rho * VL;     // kg/m³ · L = g
  if (k === 1) return gL(1.2, s.V) - gL(1.2, 420 / 8.4 / 1000);
  if (k === 2) { const m = s.M + gL(1.2, s.V); return m - gL(1.0, s.V); }
  if (k === 3) { const kaldirma = gL(1.2, s.V) - (5 + gL(0.18, s.V)); return s.M - kaldirma; }
  if (k === 4) return gL(2.4, s.V) - gL(1.2, s.V);
  const m = (s.R * 1000) / (1 - 1.2 / 1000);          // m − 1,2·(m/1000) = R (g)
  return m - s.R * 1000;
};

S["fiz9-kaldirma-askida-karisim-zor"] = (s) => {
  const k = s.kurgu;
  // karışım özkütlesi = toplam kütle / toplam hacim; askıda → cismin özkütlesine eşit. x'i ikiye bölme ile bul.
  const kok = (fn, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (fn(a) * fn(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
  const rho = (pairs) => pairs.reduce((t, [r, v]) => t + r * v, 0) / pairs.reduce((t, [, v]) => t + v, 0);
  if (k === 1) return kok((x) => rho([[1, s.V], [1.2, x]]) - s.d, 0, 1e5);
  if (k === 2) return kok((x) => rho([[0.8, s.V], [1, x]]) - s.d, 0, 1e5);
  if (k === 3) return rho([[1, s.V1], [2.8, s.V2]]);
  if (k === 4) return kok((x) => rho([[0.8, x], [1, s.T - x]]) - 0.92, 0, s.T);
  return kok((r) => rho([[1, s.Vw], [r, 100]]) - s.d, 1, 5);
};

S["fiz9-vektor-iki-kuvvet-aci-ters-orta"] = (s) => {
  // bileşenlerle: A x ekseninde, B θ açısında; |A + B| = R olan θ'yı 0–180° arasında tara
  let best = 0, err = Infinity;
  for (let t = 0; t <= 180; t += 0.5) {
    const r = Math.hypot(s.A + s.B * Math.cos((t * Math.PI) / 180), s.B * Math.sin((t * Math.PI) / 180));
    if (Math.abs(r - s.R) < err) { err = Math.abs(r - s.R); best = t; }
  }
  return best;
};

S["fiz9-vektor-toplam-fark-ayirma-zor"] = (s) => {
  const k = s.kurgu, h = (x, y) => Math.hypot(x, y);
  if (k === 1) { const S = [s.Ax + s.Bx, s.Ay + s.By], D = [s.Ax - s.Bx, s.Ay - s.By]; return s.u * h((S[0] + D[0]) / 2, (S[1] + D[1]) / 2); }
  // k2, k3: A x ekseninde, B θ açısında; (B, θ) ızgarasında |A+B| ve |A−B| koşullarını en iyi sağlayan B
  const ara = (S, D) => {
    let best = 0, err = Infinity;
    for (let B = 0.05; B <= 60; B += 0.05) for (let t = 0; t <= 180; t += 0.25) {
      const c = Math.cos((t * Math.PI) / 180), z = Math.sin((t * Math.PI) / 180);
      const e = Math.abs(h(s.A + B * c, B * z) - S) + Math.abs(h(s.A - B * c, B * z) - D);
      if (e < err) { err = e; best = B; }
    }
    return Math.round(best * 10) / 10;
  };
  if (k === 2) return ara(s.S, s.S);
  if (k === 3) return ara(s.S, s.D);
  if (k === 4) return h((s.Sx - s.Dx) / 2, (s.Sy - s.Dy) / 2);
  // eşit büyüklüklü vektörlerde toplam ve fark dik: v = √((S/2)² + (D/2)²)
  return h(s.S / 2, s.D / 2);
};

S["fiz9-vektor-iki-ip-denge-zor"] = (s) => {
  const k = s.kurgu, d = Math.PI / 180, sn = (a) => Math.round(Math.sin(a * d) * 10) / 10, cs = (a) => Math.round(Math.cos(a * d) * 10) / 10; // 37/53 yuvarlaması (0,6/0,8)
  // iki bilinmeyenli doğrusal sistem: a1·x + b1·y = c1, a2·x + b2·y = c2 (Cramer)
  const coz = (a1, b1, c1, a2, b2, c2) => { const det = a1 * b2 - a2 * b1; return [(c1 * b2 - c2 * b1) / det, (a1 * c2 - a2 * c1) / det]; };
  if (k === 1) return coz(cs(37), -cs(53), 0, sn(37), sn(53), s.G)[1];
  if (k === 2) return coz(sn(37), -1, 0, cs(37), 0, s.G)[1];           // T1, T2: yatay T1 sin37 = T2; düşey T1 cos37 = G
  if (k === 3) { const L = Math.hypot(2.4, 0.7); return s.G / (2 * (0.7 / L)); }
  if (k === 4) return 2 * s.T * sn(53);
  return (10 * s.m) / (2 * cs(37));
};

S["fiz9-basinc-yukseklik-acik-hava-kolay"] = (s) => {
  const k = s.kurgu, rho = [1.2, 1.1, 1.25, 1.2, 1.2][k - 1], dP = rho * g * s.h; // Pa
  if (k === 4) return (dP / (13600 * g)) * 1000;  // mm cıva
  if (k === 5) return dP;                           // Pa
  return dP / 1000;                                 // kPa
};

S["fiz9-basinc-su-yukselme-kolay"] = (s) => {
  const k = s.kurgu, rho = k === 4 ? 900 : 1000, Pa = k === 5 ? s.P * 1e6 : s.P * 1e3;
  // h'yi artırarak sütun basıncı verilen basınca ulaşana dek ilerle (1 cm adım)
  let h = 0; while (rho * g * (h + 0.01) <= Pa + 1e-6) h += 0.01;
  return Math.round(h * 100) / 100;
};

S["fiz10-manyetizma-yayli-cubuk-zor"] = (s) => {
  const k = s.kurgu, cm = 0.01;
  // Kuvvet dengesini doğrudan çöz: yukarı pozitif; yay kuvveti +n·k·x, ağırlık −m·g, manyetik kuvvet ±B·I·L.
  if (k === 1) { // iki denge denklemi: 2k·x1 = W + F, 2k·x2 = W − F → doğrusal sistem (W, F)
    const a = 2 * s.ky * s.x1 * cm, b = 2 * s.ky * (s.x1 - s.dx) * cm, W = (a + b) / 2, F = a - W;
    return F / (s.I * s.L * cm);
  }
  if (k === 2) { // F yukarı; x'i ikiye bölme ile bul
    const W = s.m / 1000 * g, F = s.B * s.I * s.L * cm, net = (x) => 2 * s.ky * x + F - W;
    let lo = 0, hi = 1; for (let i = 0; i < 80; i++) { const md = (lo + hi) / 2; if (net(md) > 0) hi = md; else lo = md; }
    return lo / cm;
  }
  if (k === 3) { // W = 2k·x0; yaylar gevşekken B·I·L = W
    const W = 2 * s.ky * s.x0 * cm; return W / (s.B * s.L * cm);
  }
  if (k === 4) { // F aşağı: 2k·x = W + F
    const W = 2 * s.ky * s.x1 * cm - s.B * s.I * s.L * cm; return W / g * 1000;
  }
  // k5: tek yay, ek uzama yalnız N·B·I·L'den
  const F = s.ky * s.dx * cm; return F / (s.N * s.I * s.L * cm) * 1000;
};

S["fiz10-elektrik-sigorta-cihaz-sayisi-orta"] = (s) => {
  const k = s.kurgu;
  // Cihazları birer birer ekle; toplam akım sigorta değerini aşacaksa dur (sayma yoluyla, bölme/yuvarlama yok).
  const say = (sinir, kol, baslangic = 0) => { let n = 0, I = baslangic; while (I + kol <= sinir + 1e-9) { I += kol; n++; } return n; };
  if (k === 1) return say(s.Is, 220 / s.R);
  if (k === 2) return say(s.Is, 12 / s.R);
  if (k === 3) return say(10, 220 / s.R, s.I0);
  if (k === 4) return say(s.Is, 220 / s.R1 + 220 / s.R2);
  const kol = s.I0 / s.n0; return say(s.Is, kol, s.I0);  // k5: mevcut n0 lambanın üstüne eklenebilenler
};

module.exports = S;
