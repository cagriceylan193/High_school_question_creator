// questions/fizik-aile6.js için bağımsız çözümler (Muzaffer-A8): şablonun formüllerini kullanmaz; SI'ye çevirip farklı yoldan hesaplar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const g = 10;
// yardımcı: f(x) azalan/artan monoton ise ikili aramayla f(x) = hedef çöz (tek-düzenli fonksiyonlar için bağımsız ters çözüm)
const bisect = (f, lo, hi, hedef, artan = true) => { for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if ((f(mid) < hedef) === artan) lo = mid; else hi = mid; } return (lo + hi) / 2; };

S["fiz9-basinc-kati-dogrudan"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (s.m * g / s.A) * 1e4; // N/cm² → Pa
  if (k === 2) return (s.m * 1000 * g / 4) / (s.A * 1e-4) / 1000; // bir ayağa düşen kuvvet / ayak alanı, kPa
  if (k === 3) return (s.m * 1000 * g / 2) / s.A / 1000; // bir palete düşen kuvvet / palet alanı, kPa
  if (k === 4) return (s.m * g) / ((s.L / 100) * (s.w / 1000)) / 1e6; // MPa
  return (s.m * g / 2) / (s.A * 1e-4) / 1000; // bir lastik, kPa
};

S["fiz9-basinc-kati-dayanim-ters"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bisect((A) => s.m * g / (A * 1e-4) / 1000, 1, 1e5, s.P, false); // alan arttıkça basınç azalır, cm²
  if (k === 2) return bisect((M) => M * 1000 * g / (4 * s.A) / 1000, 0, 1e4, s.P, true); // kütle (ton) arttıkça basınç artar
  if (k === 3) return bisect((m) => m * g / (s.A * 1e-4) / 1000, 0, 1e5, s.P, true); // kg
  if (k === 4) return bisect((A) => (s.m * g / 4) / (A * 1e-4) / 1000, 1, 1e5, s.P, false); // cm²
  return bisect((F) => F / (s.A * 1e-6) / 1e6, 0, 1e4, s.P, true); // N
};

S["fiz9-basinc-kati-kesme-degisim"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (s.m * (1 - 1 / s.n) * g) / (s.A * 1e-4) / 1000; // kalan kütle (yükseklik oranıyla) / taban
  if (k === 2) { const A0 = 0.5; const kutle = s.r1 * s.h1 * A0 + s.r2 * s.h2 * A0; return (kutle * g) / A0 / 1000; } // keyfi kesitte katman kütleleri
  if (k === 3) { const alt = (s.A * 1e-4) * (s.n - 1) / s.n; return (s.m * g) / alt / 1000; } // iki parçanın yükü alt parçanın tabanında
  if (k === 4) { const F = (s.ma + s.my) * g; return (F / (3 * s.a * 1e-4) - F / (4 * s.a * 1e-4)) / 1000; }
  const F = s.m * g; return (F / (2 * s.As * 1e-4) - F / (2 * s.Ak * 1e-4)) / 1000;
};

S["fiz9-basinc-u-boru-karismayan"] = (s) => {
  const k = s.kurgu, dHg = 13.6;
  // sütun basıncı birimi: ρ(g/cm³)·h(cm); iki kolun basınç dengesinden bilinmeyen ikili aramayla bulunur
  if (k === 1) return bisect((rho) => rho * s.hC, 0.01, 20, 0.8 * s.hB, true);
  if (k === 2) return bisect((h) => s.ry * h, 0.01, 200, 1.2 * s.D, true);
  if (k === 3) return bisect((hw) => 1 * hw, 0.01, 500, 0.8 * s.hy + dHg * s.D, true);
  if (k === 4) return bisect((rho) => rho * s.h, 0.01, 20, dHg * s.D, true);
  return bisect((rho) => rho * s.hy + dHg * s.D, 0.01, 20, 1 * s.hs, true);
};

S["fiz9-basinc-hidrolik-iki-adim"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const P = (s.F * s.r) / s.a1; return P * (s.a1 * s.q); } // basınç (N/cm²) × büyük alan
  if (k === 2) { let hacim = 0; for (let i = 0; i < s.n; i++) hacim += s.a1 * s.s; return hacim / (s.a1 * s.q); }
  if (k === 3) { const P = (s.m * g) / s.a1; return (P * s.a1 * s.q) / 1000; } // kN
  if (k === 4) { const P = (s.m * g) / (s.a1 * s.q); return P * s.a1; }
  return ((s.mk + s.mp) * g) / (s.a2 * 1e-4) / 1000;
};

S["fiz9-kaldirma-dogrudan-batan"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return 1000 * g * ((s.V2 - s.V1) * 1e-6); // seviye farkından hacim → yer değiştiren suyun ağırlığı
  if (k === 2) return (s.d * 1000) * g * (s.Vt * 1e-6);
  if (k === 3) return s.G - s.G2; // dengede G = T + Fk
  if (k === 4) return 1.2 * g * s.V;
  return (s.m / 1000) * g; // yüzme: Fk = G
};

S["fiz9-kaldirma-dinamometre-ozkutle"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bisect((V) => Math.abs(s.r2 - 1) * V / 100, 0, 1e5, Math.abs(s.G2 - s.G1), true); // |ΔT| = |Δd|·g·V, birimler N ve cm³
  if (k === 2) { // iki okumadan hacim, sonra havadaki ağırlık, sonra özkütle
    const V = bisect((v) => 0.2 * v / 100, 0, 1e5, s.G1 - s.G2, true);
    const G = s.G1 + 1 * V / 100;
    return (G / g * 1000) / V; // g / cm³
  }
  if (k === 3) { const Ftam = 2 * (s.G - s.G2); const V = Ftam / (1000 * g); return (s.G / g) / V / 1000; } // yarım batık → tam batık kaldırma → V (m³) → kg/m³ → g/cm³
  if (k === 4) { const V = s.mt; const m = (s.G / g) * 1000; return m / V; } // taşan su kütlesi = hacim (cm³)
  { const V = (50 + s.V) - 50; const m = (s.G / g) * 1000; return m / V; }
};

S["fiz9-kaldirma-karismayan-askida"] = (s) => {
  const k = s.kurgu;
  // basınç yöntemi: üst yüzey derinliği h0 alınır, alt yüzeydeki fark kaldırma kuvvetini (A = 1) verir
  const kaldirma = (xUst, dUst, xAlt, dAlt) => { const h0 = 3; const Pu = dUst * g * h0; const Pa = Pu + dUst * g * xUst + dAlt * g * xAlt; return Pa - Pu; };
  if (k === 1) { return kaldirma(s.x, 0.8, s.H - s.x, 1) / (g * s.H); } // F = ρ_c·g·H·A
  if (k === 2) return bisect((x) => kaldirma(x, 0.8, s.H - x, 1) / (g * s.H), 0, s.H, s.rc, false);
  if (k === 3) return bisect((xb) => kaldirma(s.H - xb, 1, xb, 13.6) / (g * s.H), 0, s.H, s.rc, true);
  if (k === 4) { const mYag = 0.8 * s.V1, mSu = 1 * (s.V - s.V1); return s.G - ((mYag + mSu) / 1000) * g; }
  return bisect((rt) => kaldirma(s.x, rt, s.H - s.x, 1) / (g * s.H), 0.01, 5, s.rc, true);
};

S["fiz9-kaldirma-gemi-yuk-seviye"] = (s) => {
  const k = s.kurgu, rho = 1000;
  if (k === 1) { const dV = s.A * (s.dh / 100); return (rho * dV) / 1000; } // ΔV → kütle (kg) → ton
  if (k === 2) { const kutle = s.n * s.ma; const dV = kutle / rho; return (dV / s.A) * 100; } // cm
  if (k === 3) { const V1 = (s.M * 1000) / 1000, V2 = (s.M * 1000) / (s.r2 * 1000); return ((V1 - V2) / s.A) * 100; }
  if (k === 4) { const dkutle = rho * s.A * (s.dh / 100); return dkutle / s.m; }
  { const toplam = s.m0 + s.n * 100; const Vbatan = toplam / 1; return Vbatan / s.A; } // g, cm³, cm
};

S["fiz9-kaldirma-tasan-seviye-degisim"] = (s) => {
  const k = s.kurgu, mk = 50; // kutu/tekne kütlesi sonucu etkilemez: keyfi seçilir
  if (k === 1) { const V1 = (mk + s.m) / 1, V2 = mk / 1 + s.m / s.rs; return (V1 - V2) / s.A; }
  if (k === 2) { const mt = 300, V1 = (mt + s.m) / 1000, V2 = mt / 1000 + s.m / (s.rs * 1000); return ((V1 - V2) / s.A) * 1000; } // mm
  if (k === 3) { const V1 = (mk + s.m) / 1.2, V2 = mk / 1.2 + s.m / s.rs; return (V1 - V2) / s.A; }
  if (k === 4) { const V = s.A * s.dh; return s.G - 1000 * g * (V * 1e-6); }
  { const V1 = (s.mb + s.m) / 1, V2 = s.mb / 1 + s.m / s.rs; return (V1 - V2) / s.A; }
};

// ---- açık uçlu (yazılı) kalıplar: maddeler SI birimlerine çevrilerek, şablondan farklı yoldan hesaplanır ----
S["fiz9-basinc-yaz-prizma-yuzey"] = {
  parts: {
    0: (s) => { const Fx = ({ 2: s.m2 * g, 4: s.Fe, 5: s.m2 * g })[s.kurgu] || 0; return (s.m * g + Fx) / ((s.a / 100) * (s.b / 100)); },   // en geniş yüzey
    1: (s) => { const Fx = ({ 2: s.m2 * g, 4: s.Fe, 5: s.m2 * g })[s.kurgu] || 0; return (s.m * g + Fx) / ((s.b / 100) * (s.c / 100)); },   // en küçük yüzey
    2: (s) => { const Fx = ({ 2: s.m2 * g, 4: s.Fe, 5: s.m2 * g })[s.kurgu] || 0, F = s.m * g + Fx; return (F / ((s.b / 100) * (s.c / 100))) / (F / ((s.a / 100) * (s.b / 100))); },
  },
};

S["fiz9-basinc-yaz-sivi-derinlik"] = {
  parts: {
    0: (s) => (s.d * 1000 * g * s.h) / 1000,                                                        // kPa
    1: (s) => 100 + (s.d * 1000 * g * s.h) / 1000,                                                  // açık hava 100 kPa
    2: (s) => s.d * 1000 * g * s.h * (s.A * 1e-4),                                                  // N
  },
};

S["fiz9-basinc-yaz-hidrolik-is"] = (() => {
  // F₁ ve s₁ kurguya göre bulunur; sonra basınç × alan, hacim korunumu ve iş SI birimleriyle hesaplanır
  const girdi = (s) => ({ F1: s.kurgu === 3 ? s.Fp * s.n : s.kurgu === 4 ? s.m1 * g : s.F1, s1: s.kurgu === 5 ? s.n * s.s : s.s1 });
  return { parts: {
    0: (s) => { const { F1 } = girdi(s); return F1 / (s.A1 * 1e-4) * (s.A1 * s.r * 1e-4); },
    1: (s) => { const { s1 } = girdi(s); const V = (s.A1 * 1e-4) * (s1 / 100); return V / (s.A1 * s.r * 1e-4) * 100; },
    2: (s) => { const { F1, s1 } = girdi(s); const P = F1 / (s.A1 * 1e-4), V = (s.A1 * 1e-4) * (s1 / 100), x = V / (s.A1 * s.r * 1e-4); return P * (s.A1 * s.r * 1e-4) * x; },
  } };
})();

S["fiz9-kaldirma-yaz-yuzen-blok"] = {
  parts: {
    0: (s) => (s.dc * 1000 * (s.V * 1e-6)) * g,                                                     // ağırlık, N
    1: (s) => (s.dc * 1000 * (s.V * 1e-6)) / (s.ds * 1000) * 1e6,                                   // batan hacim, cm³
    2: (s) => { const Vm = s.V * 1e-6, mk = s.dc * 1000 * Vm; return 100 * (mk / (s.ds * 1000)) / Vm; }, // yüzde
  },
};

S["fiz9-kaldirma-yaz-terazi-okuma"] = {
  parts: {
    0: (s) => s.ds * 1000 * g * (s.V * 1e-6),                                                       // N
    1: (s) => (s.dc * 1000 * (s.V * 1e-6)) * g - s.ds * 1000 * g * (s.V * 1e-6),                    // T = G − F
    2: (s) => { const Fn = s.ds * 1000 * g * (s.V * 1e-6); return s.M0 + (Fn / g) * 1000; },       // terazi g: M₀ + F/g
  },
};

S["fiz9-kaldirma-yaz-batirma-kuvveti"] = {
  parts: {
    0: (s) => (s.dc / s.ds) * s.V,                                                                  // oran × hacim
    1: (s) => s.ds * 1000 * g * (s.V * 1e-6) - s.dc * 1000 * g * (s.V * 1e-6),                      // Fk − G
    2: (s) => (s.V - (s.dc / s.ds) * s.V) / s.A,                                                    // cm
  },
};

module.exports = S;
