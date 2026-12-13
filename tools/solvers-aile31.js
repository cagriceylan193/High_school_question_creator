// Bağımsız çözümler — aile-31 (#48). Kalıp formüllerini kopyalamaz: SI birimlerine (Pa, N, kg, m) çevirip hesaplar.
"use strict";
const S = {};
const g = 10;
const cm2 = 1e-4;

// ---- basınç ----
S["fiz9-basinc-birimler-donusum-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (s.b * 1e5) / 1e3;              // bar → Pa → kPa
  if (k === 2) return (s.P * 100) / 1e3;               // hPa → Pa → kPa
  if (k === 3) return (s.A * 1e5) / 1e6; // atm (≈100 kPa) → Pa → MPa
  if (k === 4) return (s.n / cm2) / 1e3;                // N/cm² → N/m² → kPa
  return (s.M * 1e6) / 1e5;                             // MPa → Pa → bar
};

S["fiz9-basinc-katlari-oran-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const F = 100; return (F / s.A2) / (F / s.A1); }                     // aynı ağırlık
  if (k === 2) { const rho = 1000; return (rho * g * s.h2) / (rho * g * s.h1); }
  if (k === 3) return (s.r2 * g * s.h) / (s.r1 * g * s.h);
  if (k === 4) return (s.GK / (s.AK * cm2)) / (s.GL / (s.AL * cm2));
  const h = 3, rho = 900; return (rho * g * h * s.A2) / (rho * g * h * s.A1);         // kuvvet = P·A
};

S["fiz9-basinc-lastik-yuk-kolay"] = (s) => {
  const k = s.kurgu;
  const Pa = (kPa) => kPa * 1e3;
  if (k === 1) return (4 * Pa(s.P) * s.A * cm2) / g;               // kg
  if (k === 2) return 2 * Pa(s.P) * s.A * cm2;                      // N
  if (k === 3) return (s.n * Pa(s.P) * s.A * cm2) / g / 1000;       // ton
  if (k === 4) return Pa(s.P) * s.A * cm2;                           // N
  return (s.M * 1e6 * s.A * cm2) / 1e3;                              // kN
};
// ---- kaldırma ----
S["fiz9-kaldirma-batar-yuzer-karar-kolay"] = (s) => {
  const k = s.kurgu;
  const sonuc = (mkg, Vm3, rhoS) => { const rhoC = mkg / Vm3; return rhoC < rhoS ? mkg * g : rhoS * Vm3 * g; }; // yüzer: ağırlık, batar: ρ·V·g
  if (k === 1) return sonuc(s.m / 1000, s.V * 1e-6, 1000);
  if (k === 2) return sonuc(7800 * s.V * 1e-6, s.V * 1e-6, 1000);
  if (k === 3) return sonuc(900 * s.V * 1e-6, s.V * 1e-6, 800);
  if (k === 4) return sonuc(s.m / 1000, s.V * 1e-6, 1200);
  return sonuc(s.m / 1000, s.V * 1e-6, s.ds * 1000);
};

S["fiz9-kaldirma-kismi-batma-kuvvet-kolay"] = (s) => {
  const k = s.kurgu, Fk = (rho, hacim) => rho * hacim * g;
  if (k === 1) return Fk(1000, (s.A * cm2) * (s.h / 100));             // N
  if (k === 2) return Fk(1000, s.A * s.d) / 1000;                       // kN
  if (k === 3) return Fk(800, (s.A * cm2) * (s.h / 100));
  if (k === 4) return Fk(1000, (s.A * cm2) * (s.h / 100));
  return Fk(1000, (s.a / 100) * (s.b / 100) * (s.h / 100));
};

S["fiz9-kaldirma-ek-yuk-tam-batma-kolay"] = (s) => {
  const k = s.kurgu;
  // sınır: tüm hacim batık → taşınabilir toplam kütle ρ_sıvı·V ; ek yük = bu − cismin kütlesi
  if (k === 1) return (1000 * s.V * 1e-6 - s.dc * 1000 * s.V * 1e-6) * 1000;   // g
  if (k === 2) return 1030 * s.V * 1e-3 - s.m;                                  // kg
  if (k === 3) return 1030 * s.V - 900 * s.V;                                   // kg
  if (k === 4) return 1000 * (s.A * s.H) - s.m;                                 // kg
  return (900 * s.V * 1e-6 - s.m / 1000) * 1000;                                // g
};
// ---- optik ----
S["fiz10-optik-isik-sure-mesafe-kolay"] = (s) => {
  const c = 3e8, k = s.kurgu;
  if (k === 1) return (s.d * 1e10) / c;                    // s
  if (k === 2) return (2 * s.d * 1e8) / c;                 // s (gidiş-dönüş)
  if (k === 3) { const v = c / 1.5; return ((s.L * 1e3) / v) * 1e3; } // ms
  if (k === 4) return ((s.h * 1e3) / c) * 1e3;             // ms
  return (c * s.t) / 4e7;                                  // tur
};

S["fiz10-optik-golge-nokta-kaynak-kolay"] = (s) => {
  const k = s.kurgu;
  // ışın doğrultusu: kaynaktan perdeye kadar boyut orantılı büyür (benzer üçgen); kenarlar ayrı ayrı izlenir
  const buyut = (yarim, a, D) => 2 * (yarim * (D / a));
  if (k === 1) return buyut(s.d / 2, s.a, s.D);
  if (k === 2) return buyut(s.h / 2, s.a, s.D);
  if (k === 3) return buyut(s.h / 2, s.a, s.D);
  if (k === 4) return buyut(s.l / 2, s.a, s.D);
  const kenar = buyut(s.e / 2, s.a, s.D); return kenar * kenar;
};

S["fiz10-optik-mercek-guc-diyoptri-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return 1 / (s.f / 100);                      // D
  if (k === 2) return 1 / (-s.f / 100);                     // D (ıraksak)
  if (k === 3) return (1 / s.P) * 100;                      // cm
  if (k === 4) return 1 / (s.f1 / 100) + 1 / (s.f2 / 100);  // D
  return (1 / s.P) * 100;                                   // cm (büyüklük)
};

module.exports = S;
