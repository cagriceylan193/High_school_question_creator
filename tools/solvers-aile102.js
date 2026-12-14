// questions/fizik-kaldirma-aile102.js için bağımsız çözümler (tools/iskelet.js, 2026-12-14): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// f(x) = 0 kökü, [lo, hi] aralığında ikiye bölme
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };

// ---- 10 kaldırma orta: yüzen blok kesilir. Denge: ağırlık = kaldırma kuvveti (L·d_c = h_batan·d_s), batan boy kökle bulunur.
const batan = (L, dc, ds) => kok((h) => h * ds - L * dc, 0, L); // birim kesit, g ihmal (oran)
S["fiz10-kaldirma-kesilen-blok-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 5) {
    const dc = (s.H - s.a) / s.H; // ilk yüzmeden
    let L = s.H;
    for (let i = 0; i < (k === 5 ? 2 : 1); i++) L = batan(L, dc, 1); // kesimden sonra kalan = önceki batan kısım
    return L - batan(L, dc, 1);
  }
  if (k === 2) return kok((H) => { const dc = (H - s.a) / H, L = H - s.a; return (L - batan(L, dc, 1)) - s.b; }, s.a + 1e-6, 1000);
  if (k === 3) { const dc = (s.H - s.a) / s.H, L = s.H - s.c; return L - batan(L, dc, 1); }
  // k4: gazyağı (0,8) → su
  const dc = 0.8 * (s.H - s.a) / s.H, L = batan(s.H, dc, 0.8); return L - batan(L, dc, 1);
};

// ---- 10 kaldırma zor: havada tartım. Kuvvet dengesi (g = 1 birimi; kütleler g, hacimler cm³), bilinmeyen kökle.
const HAVA = 0.0012, CO2 = 0.002, HE = 0.00018;
S["fiz10-kaldirma-havada-tartim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // sol kefe net kuvveti = sağ kefe net kuvveti; sağdaki gerçek kütle 1000 g kabul edilip fark ölçülür
    const ma = 1000, mp = kok((m) => (m - HAVA * s.Vp) - (ma - HAVA * s.Vd), 0, 5000); return mp - ma;
  }
  if (k === 2) { // bilinmeyen d: havadaki okuma d·V − HAVA·V; V vakum okumasından d'ye bağlı
    return kok((d) => { const V = s.Mv / d; return (s.Mv - HAVA * V) - s.Ma; }, 0.01, 10);
  }
  if (k === 3) { // iki bilinmeyen (m, V): V'yi kökle, m'yi havadaki okumadan
    const V = kok((V) => (s.m1 + HAVA * V - CO2 * V) - s.m2, 0, 1e5); return s.m1 + HAVA * V;
  }
  if (k === 4) return kok((ma) => (s.m1 + ma - HAVA * s.V) - s.m2, 0, 1000);
  // k5: hacim L → cm³; okuma = M + mz + HE·V − HAVA·V
  return kok((VL) => { const V = VL * 1000; return s.M + s.mz + HE * V - HAVA * V - s.R; }, 0, 100);
};

module.exports = S;
