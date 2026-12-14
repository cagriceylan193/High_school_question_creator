// questions/fizik-bilim-ht1.js için bağımsız çözümler (tools/iskelet.js, 2026-12-14): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz9-bilim-ht1-ozkutle-iki-olcum-zor"] = (s) => {
  const k = s.kurgu;
  // her kurguda kütle (g) ve hacim (cm³) ayrı bulunur; özkütle kg/m³ = (kg) / (m³)
  let kg, m3;
  if (k === 1) { const m = s.rho * s.dV / 1000; kg = m / 1000; m3 = s.dV * 1e-6; }
  else if (k === 2) { const m = s.rho * Math.pow(s.a, 3) / 1e3; kg = m / 1000; m3 = Math.pow(s.a / 100, 3); }
  else if (k === 3) { const ml = s.rho * s.V / 1e3; kg = ((s.m1 + ml) - s.m1) / 1000; m3 = s.V * 1e-6; }
  else if (k === 4) { const m = s.rho * s.L * s.w * s.e / 1e4; kg = m / 1000; m3 = (s.L / 100) * (s.w / 100) * (s.e / 1000); }
  else { const m = s.rho * s.a * s.b * s.h / 1000; kg = m * 1000; m3 = s.a * s.b * s.h; }
  return kg / m3;
};

const us = (x) => Number(x.toExponential().split("e")[1]);
const sf2 = (x) => Number(x.toPrecision(2));
const bilimsel = (s) => {
  const k = s.kurgu;
  if (k === 1) { const D = s.a * 1e8 * 1e3; return { D, R: D / 3e8 }; }
  if (k === 2) { const D = s.d * 1e-6; return { D, R: (s.Lm * 1e-3) / D }; }
  if (k === 3) { const D = s.a * 1e-6; return { D, R: 1 / D }; }
  if (k === 4) { const D = s.y * 9.46e15; return { D, R: D / (17 * 1e3) / 3.15e7 }; }
  const D = s.f0 * 1e9; return { D, R: D * (s.t0 * 1e-3) };
};
S["yazili-bilim-ht1-bilimsel-gosterim-zincir"] = {
  parts: {
    0: (s) => us(bilimsel(s).D),
    1: (s) => bilimsel(s).R,
    2: (s) => sf2(bilimsel(s).R),
  },
};

S["fiz9-vektor-ht1-fark-kareli-kolay"] = (s) => {
  // her kurguda bileşkeyi bileşen bileşen topla: R = a·K + b·L (K ve L şekilde çizilen vektörler)
  const [a, b] = { 1: [1, 1], 2: [1, -1], 3: [2, -1], 4: [-1, 1], 5: [3, -1] }[s.kurgu];
  const R = [a * s.kx + b * s.lx, a * s.ky + b * s.ly];
  return Math.hypot(R[0], R[1]) * s.p;
};

S["fiz10-elektrostatik-ht1-coulomb-oran-kolay"] = (s) => {
  // k = Coulomb sabiti ve yük/uzaklık gerçek değerleriyle: önce F → q1q2/d² sabiti çıkarılır, sonra yeni durum hesaplanır
  const durum = {
    1: { q1: 1, q2: 1, d: 1, Q1: 1, Q2: 1, D: s.r },
    2: { q1: 1, q2: 1, d: 1, Q1: 1, Q2: 1, D: 1 / s.n },
    3: { q1: 1, q2: 1, d: 1, Q1: s.a, Q2: 1, D: s.r },
    4: { q1: 1, q2: 1, d: 1, Q1: s.a, Q2: s.a, D: s.r },
    5: { q1: 1, q2: 1, d: 1, Q1: 0.5, Q2: 3, D: s.r },
  }[s.kurgu];
  const k = s.F * durum.d * durum.d / (durum.q1 * durum.q2);      // F = k q1 q2 / d²
  return k * durum.Q1 * durum.Q2 / (durum.D * durum.D);
};

S["fiz10-hareket-ht1-rampa-duz-yol-zor"] = (s) => {
  // iki evre zaman adımlarıyla: rampada L'ye kadar, sonra yatayda durana kadar (sayısal integral)
  const L = s.v * s.v / (2 * s.a1), dt = 1e-5;
  let x = 0, v = 0, t = 0;
  while (x < L) { v += s.a1 * dt; x += v * dt; t += dt; }
  const t1 = t; let x2 = 0;
  while (v > 0) { const vn = Math.max(0, v - s.a2 * dt); x2 += (v + vn) / 2 * dt; t += (v - vn) / s.a2; v = vn; }
  const k = s.kurgu;
  if (k === 2) return t;
  if (k === 4) return t - t1;
  return x2;
};

S["fiz10-hareket-ht1-at-grafik-konum-zor"] = (s) => {
  // a(t) parçalı sabit fonksiyonundan sayısal integral: v = ∫a dt, x = ∫v dt (yamuk kuralı)
  const k = s.kurgu;
  let seg, v0 = 0;
  if (k === 4) { seg = [[s.t1, s.a1], [s.t2, s.a2]]; v0 = s.v0; }
  else if (k === 5) seg = [[s.t1, s.a1], [s.t2, -s.a2]];
  else { const t3 = s.a1 * s.t1 / s.a3; seg = [[s.t1, s.a1], [s.t2, 0], [t3, -s.a3]]; }
  const dt = 1e-4; let x = 0, v = v0;
  for (const [T, a] of seg) { const n = Math.round(T / dt); for (let i = 0; i < n; i++) { const vn = v + a * dt; x += (v + vn) / 2 * dt; v = vn; } }
  return x;
};

module.exports = S;

// ---- basınç (fizik-basinc-ht1.js): Pa cinsinden ayrı ayrı; g = 10 ----
S["yazili-basinc-ht1-u-borusu-iki-sivi"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu, g = 10;
      if (k === 1) return 1000 * g * (s.r * s.hx / 100) / 1000;
      if (k === 2) return 1000 * g * (s.r * s.dh / 100) / 1000;
      if (k === 3) return 1000 * g * (13.6 * s.dh / 100) / 1000;
      if (k === 4) return (s.V / s.A1);
      return 800 * g * (s.hB / 100) / 1000;
    },
    1: (s) => {
      const k = s.kurgu, g = 10;
      if (k === 1) { const P = 1000 * g * (s.r * s.hx / 100); return P / (g * s.hx / 100) / 1000; }
      if (k === 2) { const P = 1000 * g * (s.r * s.dh / 100); return P / (g * s.dh / 100) / 1000; }
      if (k === 3) { const P = 1000 * g * (13.6 * s.dh / 100); return P / (13600 * g) * 100; }
      if (k === 4) { const h = s.V / s.A1; return 800 * h / 1000; }
      const P = 800 * g * (s.hB / 100); return P / (g * (s.hB * 8 / 7) / 100) / 1000;
    },
  },
};

S["yazili-basinc-ht1-barometre-cmhg"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu, g = 10, rhg = 13600;
      if (k === 4) return 76 - s.hs;
      if (k === 5) return s.P0 * 1000 / (rhg * g) * 100;
      return rhg * g * (s.h / 100) / 1000;
    },
    1: (s) => {
      const k = s.kurgu, g = 10, rhg = 13600;
      if (k === 1) return rhg * g * (s.h / 100) / (1000 * g);
      if (k === 2) return (76 - s.h) * 100;
      if (k === 3) return s.h / ({ 30: 0.5, 37: 0.6, 53: 0.8 }[s.th]);
      if (k === 4) return rhg * g * ((76 - s.hs) / 100) / 1000;
      return s.P0 * 1000 / (1000 * g);
    },
  },
};

S["yazili-basinc-ht1-bilesik-kap-seviye"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu;
      if (k === 1) return s.V / (s.A + s.A);
      if (k === 2) return s.V / (s.A1 + s.A2);
      if (k === 3) return s.dh * (s.A1 + s.A2 + s.A3);
      if (k === 4) return (s.H - s.h0) * (s.A1 + s.A2);
      return s.A1 * s.h1 / (s.A1 + s.A2);
    },
    1: (s) => {
      const k = s.kurgu, g = 10;
      if (k === 1) return 1000 * g * (s.V / (2 * s.A) / 100) / 1000;
      if (k === 2) { const dh = s.V / (s.A1 + s.A2); return dh * s.A2; }
      if (k === 3) return 1000 * g * (s.dh / 100) / 1000;
      if (k === 4) return 1000 * g * (s.H / 100) / 1000;
      const h = s.A1 * s.h1 / (s.A1 + s.A2); return s.A2 * h;
    },
  },
};

S["yazili-basinc-ht1-kesit-aktarma-basinc-kuvvet"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu, g = 10;
      if (k === 1) return 1000 * g * (s.h1 / 100) / 1000;
      if (k === 2) return (s.F1 / (s.A1 / 1e4)) / 1000;
      if (k === 3) return 800 * g * (s.h1 / 100) / 1000;
      if (k === 4) return s.P2 * 1000 / (1000 * g) * 100;
      const V = s.A1 * s.h1, h2 = V / s.A2; return 13600 * g * (h2 / 100) / 1000;
    },
    1: (s) => {
      const k = s.kurgu, g = 10;
      if (k === 1) { const V = (s.k * s.A2) * s.h1; return 1000 * g * (V / s.A2 / 100) / 1000; }
      if (k === 2) { const h1 = s.F1 / (1000 * g * (s.A1 / 1e4)); const V = s.A1 * 1e-4 * h1, h2 = V / (s.A2 * 1e-4); return 1000 * g * h2 / 1000; }
      if (k === 3) { const V = 2 * s.A2 * s.h1, A3 = s.A2 / s.r; return 800 * g * ((V / 2 / A3) / 100) / 1000; }
      if (k === 4) { const h = s.P2 * 1000 / (1000 * g) * 100; return 1000 * s.A2 * h / 1e6; }
      const V = s.A1 * s.h1, h2 = V / s.A2, P = 13600 * g * (h2 / 100); return P * (s.A2 / 1e4);
    },
  },
};

S["yazili-basinc-ht1-kati-ust-uste-kesme-oran"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu, g = 10;
      if (k === 1) { const V = 0.5 * 0.5 * (s.h / 100), m = s.d * V; return m * g / (0.25) / 1000; }
      if (k === 2) { const A = 0.3 * (s.b / 100), m = 2700 * A * (s.h / 100); return m * g / A / 1000; }
      if (k === 3) { const m = s.d * Math.pow(s.b / 100, 3); return m * g / Math.pow(s.b / 100, 2) / 1000; }
      if (k === 4) return s.m2 * g / (s.A2 / 1e4) / 1000;
      return (s.m1 + s.m2) * g / (4 * s.s / 1e4) / 1000;
    },
    1: (s) => {
      const k = s.kurgu, g = 10;
      if (k === 1) { const A = 0.25, Vk = A * ((s.h - s.h / 4) / 100), m = s.d * Vk; return m * g / A / 1000; }
      if (k === 2) { const A = ((s.a - s.c) / 100) * (s.b / 100), m = 2700 * A * (s.h / 100); return m * g; }
      if (k === 3) { const a = s.a / 100, b = s.b / 100, m = s.d * (a * a * a + b * b * b); return m * g / (a * a) / 1000; }
      if (k === 4) return (s.m1 + s.m2) * g / (s.A1 / 1e4) / 1000;
      return (s.m1 + s.m2) * g / (3 * s.s / 1e4) / 1000;
    },
  },
};

S["yazili-bilim-ht1-deney-degiskenler-sonuc"] = {
  parts: {
    1: (s) => {
      const k = s.kurgu;
      if (k === 1) return (s.h4 + 2 * s.d - s.s0) / 10;
      if (k === 2) return 10 / s.t60;
      if (k === 3) return s.mb / (s.t0 / s.k1);
      if (k === 4) return 1.2 / s.t15;
      return (s.T0 - (s.T0 - s.dB - 8)) / 10;
    },
    2: (s) => {
      const k = s.kurgu;
      if (k === 1) return (s.h4 + 2 * s.d) - s.h4;
      if (k === 2) return (s.t60 * s.f2) / s.t60;
      if (k === 3) return (s.t0 - s.t0 / s.k1) / s.t0 * 100;
      if (k === 4) return 1.2 / s.t15 - 1.2 / (2 * s.t15);
      return (s.T0 - s.dB + 2 + s.dS) - (s.T0 - s.dB - 8);
    },
  },
};

// birim üssü: tanım bağıntılarından bağımsız türetme (boyut analizi): [kg, m, s] üs vektörleri
const dim = { kg: [1, 0, 0], m: [0, 1, 0], s: [0, 0, 1] };
const dmul = (a, b) => a.map((x, i) => x + b[i]), ddiv = (a, b) => a.map((x, i) => x - b[i]), dpow = (a, n) => a.map((x) => x * n);
const hiz = ddiv(dim.m, dim.s), ivme = ddiv(hiz, dim.s), kuvvet = dmul(dim.kg, ivme), basinc = ddiv(kuvvet, dpow(dim.m, 2));
const enerji = dmul(dim.kg, dpow(hiz, 2)), guc = ddiv(enerji, dim.s), ozkutle = ddiv(dim.kg, dpow(dim.m, 3));
S["yazili-bilim-ht1-turetilmis-nicelik-skaler-vektor"] = {
  parts: {
    0: (s) => ({ 1: basinc[2], 2: enerji[1], 3: guc[2], 4: ozkutle[1], 5: ivme[2] })[s.kurgu],
    1: (s) => {
      const k = s.kurgu;
      if (k === 1) return (s.F / (s.A * 1e-4)) / 1000;
      if (k === 2) return 0.5 * s.m * Math.pow(s.vk / 3.6, 2) / 1000;
      if (k === 3) return (s.W * 1000) / (s.t * 60);
      if (k === 4) return (s.dd * s.V / 1000) / (s.V * 1e-6);
      return (s.vk / 3.6 - 0) / s.t;
    },
  },
};
