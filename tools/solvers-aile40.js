// questions/fizik-elektrik-aile40.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ===== YAZAR A ===== (fizik-elektrik-aile40.js, fizik-elektrikalan-aile40.js): şablon formüllerini kopyalamaz; devre/yük düzeneğini benzetir.
const A_seri = (piller) => piller.reduce((t, p) => t + p, 0);                       // işaretli pil gerilimleri (ters takılan negatif)
const A_paralel = (siralar) => { const v = siralar.map(A_seri); if (v.some((x) => Math.abs(x - v[0]) > 1e-9)) return NaN; return v[0]; };
S["fiz10-elektrik-pil-baglama-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return A_seri(Array(s.n).fill(s.e));
  if (k === 2) return A_seri([s.e1, s.e2, -s.e3]);
  if (k === 3) return A_paralel(Array.from({ length: s.n }, () => [s.e]));
  if (k === 4) return A_paralel(Array.from({ length: s.m }, () => Array(s.k).fill(s.e)));
  return A_seri([A_paralel([[s.e1], [s.e1]]), s.e2]);
};
S["fiz10-elektrik-gerilim-toplam-kolay"] = (s) => {
  const k = s.kurgu;
  const kapali = (kaynak, dususler) => kaynak - dususler.reduce((t, x) => t + x, 0); // çevrimde: kaynak − Σ düşüş = kalan düşüş
  if (k === 1) return kapali(s.V, [s.V1, s.V2]);
  if (k === 2) return kapali(s.V1, [s.V2]);                     // alt kolun toplamı üst kolun gerilimine eşit
  if (k === 3) return [s.V1, s.V2, s.V3].reduce((t, x) => t + x, 0);
  if (k === 4) return s.V1;
  const pot = { K: s.a, L: s.a - s.d1, M: s.a - s.d1 - s.d2, N: 0 };
  return pot.L - pot.M;
};
S["fiz10-elektrik-dugum-akim-kolay"] = (s) => {
  const k = s.kurgu;
  const dugum = (giren, cikan) => giren.reduce((t, x) => t + x, 0) - cikan.reduce((t, x) => t + x, 0);
  if (k === 1) return dugum([s.I], [s.I1, s.I2]);
  if (k === 2) return s.I;                                          // tek yol: yük korunur
  if (k === 3) return dugum([s.I1, s.I2, s.I3], []);
  if (k === 4) return dugum([s.a, s.b], [s.c, s.d]);
  const R = 30, V = s.n * s.i1 * (R / s.n);                         // özdeş kollar: U = I·R_eş, kol akımı U / R
  return V / R;
};
// 11. sınıf: alan sıfır noktası ikiye bölmeyle; kuvvetler SI'da vektörel toplanır; ivmeler F = m·a ile.
const A_k = 9e9;
const A_kok = (g, a, b) => { let fa = g(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = g(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
S["fiz11-elektrikalan-sifir-nokta-kolay"] = (s) => {
  const k = s.kurgu, e = 1e-9;
  if (k === 1 || k === 3) { const q1 = s.q1, q2 = s.s * s.s * s.q1; return A_kok((x) => q1 / (x * x) - q2 / ((s.d - x) ** 2), e, s.d - e); }
  if (k === 2) { const q1 = s.q1, q2 = s.s * s.s * s.q1; return A_kok((y) => q1 / (y * y) - q2 / ((s.d + y) ** 2), e, 100 * s.d); }
  if (k === 4) { const Q = s.s * s.s * s.q; return A_kok((x) => Q / (x * x) - s.q / ((s.D - x) ** 2), s.R, s.D - e) - s.R; }
  const Q = s.s * s.s * s.q; return A_kok((x) => Q / (x * x) - s.q / ((x - s.d) ** 2), s.d + e, 100 * s.d);
};
const A_net = (hedef, digerleri) => { // [x(m), y(m), q(C)]; bileşke kuvvetin büyüklüğü (N)
  let Fx = 0, Fy = 0;
  for (const [x, y, q] of digerleri) { const dx = hedef[0] - x, dy = hedef[1] - y, r = Math.hypot(dx, dy), F = (A_k * hedef[2] * q) / (r * r); Fx += (F * dx) / r; Fy += (F * dy) / r; }
  return Math.hypot(Fx, Fy);
};
S["fiz11-elektrikalan-net-kuvvet-kolay"] = (s) => {
  const k = s.kurgu, c = 0.01, u = 1e-6;
  if (k === 1) return A_net([s.r1 * c, 0, s.q2 * u], [[0, 0, s.q1 * u], [(s.r1 + s.r2) * c, 0, -s.q3 * u]]);
  if (k === 2) return A_net([(s.a + s.b) * c, 0, s.q3 * u], [[0, 0, s.q1 * u], [s.a * c, 0, -s.q2 * u]]);
  if (k === 3) return A_net([0, 0, s.q0 * u], [[0, s.a * c, s.qK * u], [s.b * c, 0, s.qL * u]]);
  if (k === 4) { const a = s.a * c; return A_net([a / 2, (a * Math.sqrt(3)) / 2, s.q * u], [[0, 0, s.q * u], [a, 0, -s.q * u]]); }
  return A_net([s.r1 * c, 0, s.q2 * u], [[0, 0, s.q1 * u], [(s.r1 + s.r2) * c, 0, s.q3 * u]]);
};
S["fiz11-elektrikalan-karsilikli-ivme-kolay"] = (s) => {
  const k = s.kurgu, g = 1e-3;
  if (k === 1) return (s.mK * g * s.aK) / (s.mL * g);
  if (k === 2) return (s.F * 1e-3) / (s.mL * g);
  if (k === 3) { const mp = 1.6726e-27, F = mp * s.ap * 1e10; return F / (4 * mp) / 1e10; }
  if (k === 4) return (s.mK * g * s.aK) / s.aL / g;
  return (s.mL * g * s.aL) * 1e3;
};
// ===== YAZAR A sonu =====

// ===== YAZAR B ===== (aile40: 9. sınıf ısı ve hareket, kolay) — bağımsız çözümler: SI'ya çevirip ayrı yoldan hesaplar.
S["fiz9-isi-isi-sigasi-kolay"] = (s) => {
  const k = s.kurgu;
  const dQ1C = (m, c) => m * c * 1;                       // 1 °C ısıtmak için gereken ısı = ısı sığası
  if (k === 1) return dQ1C(s.m, 450);
  if (k === 2) { const Q = s.Q * 1e3, dT = s.T2 - s.T1; return Q / dT; }
  if (k === 3) return dQ1C(s.mk, 500) + dQ1C(s.ms, 4200);
  if (k === 4) { const Qa = 0, Qb = s.Q * 1e3; return (Qb - Qa) / (s.T2 - s.T1); }  // grafiğin iki noktası
  let m = 0; while (m * 390 < s.C - 1e-9) m += 0.1;           // C = m·c'yi sağlayan kütle (0,1 kg adım)
  return Math.round(m * 10) / 10;
};
S["fiz9-isi-isitici-sure-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const Q = s.m * 4200 * (100 - s.T1); let t = 0, E = 0; while (E < Q - 1e-9) { E += s.P; t++; } return t; } // saniye saniye
  if (k === 2) { let T = s.T1; for (let i = 0; i < s.t; i++) T += s.q / (s.m * 1); return T; }  // dakika dakika
  if (k === 3) { const J = (s.m * 4200) * s.dT, sn = s.t * 60; return J / sn; }
  if (k === 4) { const E = s.P * s.t, dT = s.T2 - s.T1; return (E / (4000 * dT)) * 1000; }
  const E = s.P * s.t * 60, dT = s.T2 - s.T1; return E / (s.m * dT);
};
S["fiz9-isi-isil-denge-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.ms * 1 * (s.Td - s.Ts);               // suyun aldığı = demirin verdiği
  if (k === 2) { let a = s.TK, b = s.TL; while (a - b > 1e-9) { a -= 0.5; b += 0.5; } return a; } // eşit C: eşit adımlarla yaklaşır
  if (k === 3) { const CH = s.mh * 1; return s.Th - s.Q / CH; }
  if (k === 4) { const Q = s.mA * 0.2 * s.dTA; return Q / (s.ms * 1); }
  const Q = s.ms * 1 * (s.Td - s.Ts); return s.Td + Q / (s.mt * 0.2);
};
S["fiz9-hareket-yer-degistirme-geometri-kolay"] = (s) => {
  const k = s.kurgu;
  const uz = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);        // konumlar (x doğu, y kuzey) arası uzaklık
  if (k === 1) return uz([0, 0], [s.a, s.b]);
  if (k === 2) return uz([-s.r, 0], [s.r, 0]);                          // yarım çemberin iki ucu
  if (k === 3) { let y = 0; y += s.n1 * s.h; y -= (s.n1 - s.n2) * s.h; return Math.abs(y); }
  if (k === 4) { const p = [s.a, 0], q = [p[0], s.b], B = [q[0] + s.c, q[1]]; return uz([0, 0], B); }
  return 2 * s.r * 0.7;                                                 // kiriş = 2r·sin45° (sin45° ≈ 0,7; metinde √2 = 1,4)
};
S["fiz9-hareket-yanki-uzaklik-kolay"] = (s) => {
  const k = s.kurgu;
  const gidisDonus = (v, t) => (v * t) / 2;
  if (k === 1) return gidisDonus(340, s.t);
  if (k === 2) return gidisDonus(1500, s.t);
  if (k === 3) return gidisDonus(340, s.t / 1000) * 100;                // ms → s, m → cm
  if (k === 4) return (s.d + s.d) / 340;
  return 340 * s.t;
};
S["fiz9-hareket-yuruyen-bant-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let x = 0, t = 0; while (x < s.L - 1e-9) { x += s.vb + s.vy; t++; } return t; } // saniye saniye konum
  if (k === 2) return -(-s.vc + s.vm);                                  // yukarı +: (+vc) + (−vm)
  if (k === 3) return s.t * 60 * s.v + s.t * 60 * s.u;                  // suya göre yol + akıntının taşıdığı yol
  if (k === 4) { const vYer = (s.vh - s.w) / 60; return s.d / vYer; }   // km/dk
  return s.V - s.u;
};

module.exports = S;
