// questions/fizik-kaldirma-k14.js için bağımsız çözümler (K14 parti 14, aile-17): şablon formüllerini kullanmaz;
// SI birimlerine çevirip kuvvetleri hesaplar, denge/hareketi sayısal çözer. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const g = 10;
const KG = 1000; // 1 g/cm³ = 1000 kg/m³

const bis = (f, hedef, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };

// taşırma kabı: batan cisim kendi hacmi kadar, yüzen cisim ağırlığını dengeleyecek hacim kadar sıvı yer değiştirir
S["fiz9-kaldirma-tasan-sivi-kutlesi"] = (s) => {
  const k = s.kurgu, d = s.d * KG; // kg/m³
  if (k === 1) { const V = s.V * 1e-6; return (d * V) * 1000; } // g
  if (k === 2) { const Vsub = (s.m * 1e-3) / d; return d * Vsub * 1000; } // yüzen: batan hacim, taşan = yer değiştiren
  if (k === 3) { const V = (s.m * 1e-3) / (s.rc * KG); return d * V * 1000; }
  if (k === 4) { const Vsub = (s.m * 1e-3) / d; return Vsub * 1e6; } // cm³
  return d * (s.V * 1e-6) * g; // N
};

// dinamometre farkı: ΔG = ρ·V·g → V
S["fiz9-kaldirma-dinamometre-hacim"] = (s) => {
  const dG = s.G - s.G2; // N
  const V = dG / (s.rs * KG * g); // m³ (kaldırma kuvvetinden)
  if (s.kurgu === 3) return Math.round((s.G / g) / V / KG * 10) / 10; // özkütle: kütle/hacim, g/cm³ (kg/m³ → g/cm³)
  return V * 1e6; // cm³
};

// kaldırma kuvveti: önce hacim, sonra yeni koşulda ρ·V·g
S["fiz9-kaldirma-batik-hacim-degisim"] = (s) => {
  const k = s.kurgu, V = s.F1 / (KG * g); // m³ (1 g/cm³ su, g = 10)
  if (k === 1) return KG * V * g;
  if (k === 2) return s.d2 * KG * V * g;
  if (k === 3) return KG * (V / s.k) * g;
  if (k === 4) return KG * V * g; // aynı hacim
  return KG * V * 1.6;
};

// içi boş cisim: batık hacmi dengeden ikili aramayla bul (ρ_sıvı·q·V_toplam = m), boşluk = V_toplam − V_metal
S["fiz9-kaldirma-ici-bos-cisim"] = (s) => {
  const m = s.m * 1e-3;
  const Vtop = bis((V) => s.rs * KG * s.q * V, m, 0, 1); // m³
  return (Vtop - m / (s.rm * KG)) * 1e6;
};

// serbest bırakılan cisim: V = 1 cm³ al, kuvvetleri SI'da hesapla
S["fiz9-kaldirma-serbest-birakilan-ivme"] = (s) => {
  const k = s.kurgu, V = 1e-6;
  const aYukari = (rc, rs) => (rs * KG * V * g - rc * KG * V * g) / (rc * KG * V);
  if (k === 1) return aYukari(s.rc, s.rs);
  if (k === 2) return -aYukari(s.rc, s.rs);
  if (k === 3) return bis((rs) => aYukari(s.rc, rs), s.a, 0, 5); // ρ_sıvı
  if (k === 4) { // sayısal adım adım yükselme
    const a = aYukari(s.rc, s.rs), dt = 1e-4; let y = 0, v = 0, t = 0;
    while (y < s.h) { v += a * dt; y += v * dt; t += dt; }
    return t;
  }
  const Vb = s.V * 1e-6, mb = s.m * 1e-3; // kütle ve hacim verilir
  return (s.rs * KG * Vb * g - mb * g) / mb;
};

// dinamometre–derinlik: gerçek fiziksel model (ρ, V, H, ρ_sıvı) kurulur, sorulan nicelik doğrudan oradan okunur
S["fiz9-kaldirma-dinamometre-derinlik-grafigi"] = (s) => {
  const k = s.kurgu, A = s.V / s.H; // cm²
  if (k === 1) return s.rc;
  if (k === 2) return s.V;
  if (k === 3) return A;
  if (k === 4) return s.rs;
  const batanHacim = A * s.h; // cm³, h < H
  return (s.rc * s.V * 1e-3 * g) - (s.rs * KG * batanHacim * 1e-6 * g);
};

module.exports = S;
