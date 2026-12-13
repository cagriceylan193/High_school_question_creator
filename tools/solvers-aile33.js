// questions/fizik-dalga-aile33.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz12-dalga-kirinim-agi-kolay"] = (s) => {
  // SI birimlerinde; aydınlık doğrultusu θ, komşu yarıklardan gelen yol farkı d·sinθ = n·λ olacak biçimde ikiye bölme ile aranır
  const aci = (d, lam, n) => { let lo = 0, hi = Math.PI / 2; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (d * Math.sin(m) < n * lam) lo = m; else hi = m; } return Math.sin((lo + hi) / 2); };
  switch (s.kurgu) {
    case 1: return aci(1e-3 / s.N, s.lam * 1e-9, s.n);
    case 2: return aci((s.disk === 1 ? 1.6 : 0.74) * 1e-6, s.lam * 1e-9, s.n);
    case 3: { const d = 1e-3 / s.N, lam = s.lam * 1e-9; let n = 0; while ((n + 1) * lam < d) n++; return n; } // yol farkı d'yi aşmayan son mertebe
    case 4: return aci(s.d / 100, 3e8 / (s.f * 1e9), 1);
    case 5: return aci(1e-3 / s.N, s.l2 * 1e-9, s.n) - aci(1e-3 / s.N, s.l1 * 1e-9, s.n);
    default: return NaN;
  }
};

S["fiz12-dalga-kirinim-agi-orta"] = (s) => {
  // SI birimlerinde ters çözüm: ağ aralığı d (m), yol farkı d·sinθ = n·λ
  switch (s.kurgu) {
    case 1: { const d = 1e-3 / s.N; return ((d * s.s) / s.n) * 1e9; }                                 // nm
    case 2: { const d = (s.n * s.lam * 1e-9) / s.sn; return 1e-3 / d; }                               // çizgi/mm
    case 3: { const sin = s.y / Math.hypot(s.L, s.y), d = 1e-3 / s.N; return d * sin * 1e9; }         // perde geometrisi → sinθ
    case 4: return ((s.n * s.lam * 1e-9) / s.s) * 1e6;                                                // µm
    case 5: { const lam = (s.d / 100) * s.sn; return 3e8 / lam / 1e9; }                               // GHz
    default: return NaN;
  }
};

S["fiz12-dalga-cift-kaynak-cizgi-kolay"] = (s) => {
  // S₁S₂ üzerinde adım adım ilerlenir; iki dalganın faz farkı φ = 2π·Δx/λ (+π zıt fazda). Düğüm: cos(φ/2) işaret değiştirir;
  // kuvvetlendirme: sin(φ/2) işaret değiştirir. İşaret değişimleri sayılır.
  const say = (d, lam, zit, dugum) => {
    const M = 200000; let onceki = null, sayac = 0;
    for (let i = 1; i < M; i++) {
      const x = (d * i) / M, dx = d - x - x, phi = (2 * Math.PI * dx) / lam + (zit ? Math.PI : 0);
      const g = dugum ? Math.cos(phi / 2) : Math.sin(phi / 2);
      if (onceki !== null && Math.sign(g) !== Math.sign(onceki) && g !== 0) sayac++;
      onceki = g;
    }
    return sayac;
  };
  switch (s.kurgu) {
    case 1: return say(s.d, s.lam, false, true);
    case 2: return say(s.d, 340 / s.f, false, false);
    case 3: return say(s.d, 3e8 / (s.f * 1e6), true, false);
    case 4: return say(s.d, s.v / s.f2, false, true);
    case 5: return say(s.d, s.lam, true, true);
    default: return NaN;
  }
};

S["fiz12-dalga-cift-kaynak-cizgi-orta"] = (s) => {
  // P'deki toplam faz farkı: φ = 2π·Δx/λ + φ₀ (φ₀ = π zıt fazda). Orta dikmeden sayılan çizginin gerektirdiği φ'den λ çözülür.
  const lamBul = (dx, phiGerek, phi0) => (2 * Math.PI * dx) / (phiGerek - phi0);
  const dx = s.b - s.a;
  switch (s.kurgu) {
    case 1: return lamBul(dx, (2 * s.n - 1) * Math.PI, 0);                     // aynı faz, n. düğüm → λ (cm)
    case 2: return 340 / lamBul(dx, 2 * Math.PI * s.n, 0);                     // aynı faz, n. kuvvetlendirme → f
    case 3: return lamBul(dx, (2 * s.n + 1) * Math.PI, Math.PI) * s.f;         // zıt faz, orta dikmeden sonraki n. düğüm → v = λf
    case 4: return 3e8 / lamBul(dx, 2 * Math.PI * s.n, Math.PI) / 1e6;         // zıt faz, n. kuvvetlendirme → MHz
    case 5: return lamBul(dx, (2 * (s.k + 1) - 1) * Math.PI, 0) * s.f;         // k sessiz nokta + P → (k+1). düğüm, v = λf
    default: return NaN;
  }
};

S["fiz12-dalga-tek-yarik-aci-kolay"] = (s) => {
  // Yarık M noktasal kaynağa bölünür (Huygens); u = sinθ taranarak toplam genliğin n. sıfırı bulunur, altın oranla inceltilir.
  const sifir = (a, lam, n) => {
    const M = 40, I = (u) => { let re = 0, im = 0; for (let j = 0; j < M; j++) { const p = (2 * Math.PI * a * (j / M) * u) / lam; re += Math.cos(p); im += Math.sin(p); } return re * re + im * im; };
    const h = 2e-4; let say = 0;
    for (let u = h; u < 1; u += h) {
      if (I(u) < I(u - h) && I(u) <= I(u + h)) {
        if (++say === n) { let lo = u - h, hi = u + h; for (let i = 0; i < 80; i++) { const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3; if (I(m1) < I(m2)) hi = m2; else lo = m1; } return (lo + hi) / 2; }
      }
    }
    return NaN;
  };
  switch (s.kurgu) {
    case 1: return sifir(s.a * 1e-6, s.lam * 1e-9, 1);
    case 2: return sifir(s.a, 340 / s.f, 1);
    case 3: return sifir(s.a / 100, s.lam / 100, 1);
    case 4: return sifir(s.a / 100, 3e8 / (s.f * 1e9), 1);
    case 5: return sifir(s.a * 1e-6, (s.src === 1 ? 589 : 546) * 1e-9, 2);
    default: return NaN;
  }
};

S["fiz12-dalga-tek-yarik-aci-orta"] = (s) => {
  // Ters çözüm SI birimlerinde: n. en zayıf doğrultuda yarığın iki ucundan gelen yol farkı a·sinθ = n·λ
  switch (s.kurgu) {
    case 1: return ((s.lam * 1e-9) / s.s) * 1e6;                                       // a (µm)
    case 2: { const lam = s.a * s.sn; return 340 / lam; }                              // f (Hz)
    case 3: return s.a * s.sn;                                                         // λ (cm)
    case 4: { const lam = (s.a / 100) * s.s / 2; return 3e8 / lam / 1e9; }             // f (GHz)
    case 5: { const f = 3e8 / (s.lam * 1e-9), lamSu = (3e8 / (4 / 3)) / f; return (lamSu / s.s) * 1e6; } // suda v = c/n, f aynı
    default: return NaN;
  }
};

// ---- Kütle çekim: G·M sayısal olarak (G = 6,674·10⁻¹¹; Dünya için g₀R²/G'den kütle) kurulur, enerji korunumu / merkezcil kuvvet ayrı yazılır ----
const KC_G = 6.674e-11;
const kcKutle = (g0, Rm) => (g0 * Rm * Rm) / KC_G;                  // yüzey çekiminden kütle
const kcU = (M, m, r) => (-KC_G * M * m) / r;                        // potansiyel enerji (sonsuzda 0)
const kcKacis = (M, r) => { const m = 1; return Math.sqrt((2 * (0 - kcU(M, m, r))) / m); };   // ½mv² + U = 0
const kcYorunge = (M, r) => Math.sqrt((KC_G * M / (r * r)) * r);   // a_merkezcil = g(r) = v²/r
const M_DUNYA = kcKutle(10, 6.4e6);
S["fiz12-kc-kacis-hizi-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: { const vD = 11.2, MD = M_DUNYA, RD = 6.4e6; return vD * kcKacis(s.a * MD, s.b * RD) / kcKacis(MD, RD); }   // Dünya'ya göre oran
    case 2: return kcKacis(kcKutle(s.g, s.R * 1000), s.R * 1000) / 1000;
    case 3: { const M = s.M * 1e15, r = s.R * 1000; return Math.sqrt(2 * 6.67e-11 * M / r); }   // metindeki G = 6,67·10⁻¹¹
    case 4: return kcKacis(M_DUNYA, (6400 + s.h) * 1000) / 1000;
    case 5: { const R = 7e8, M = (s.v0 * 1000) ** 2 * R / (2 * KC_G); return kcKacis(M, R / s.n) / 1000; }   // önce kütleyi bul, sonra küçük yarıçap
    default: return NaN;
  }
};

S["fiz12-kc-yorunge-hizi-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return kcYorunge(M_DUNYA, (6400 + s.h) * 1000) / 1000;
    case 2: { const RD = 6.4e6; return 8 * kcYorunge(s.a * M_DUNYA, s.b * RD) / kcYorunge(M_DUNYA, RD); }
    case 3: { const AB = 1.496e11, MG = (30000 ** 2) * AB / KC_G; return kcYorunge(s.n * MG, s.r * AB) / 1000; }   // Güneş kütlesi 30 km/s'den
    case 4: { const g0 = s.F / 4, R = s.R * 1000; return kcYorunge(kcKutle(g0, R), R); }
    case 5: return kcYorunge(kcKutle(25, 7e7), s.r * 1000) / 1000;
    default: return NaN;
  }
};

S["fiz12-kc-potansiyel-enerji-kolay"] = (s) => {
  const fark = (M, m, r1, r2) => Math.abs(kcU(M, m, r2) - kcU(M, m, r1));
  switch (s.kurgu) {
    case 1: return fark(M_DUNYA, s.m, 6.4e6, (6400 + s.h) * 1000) / 1e9;
    case 2: return (0 - kcU(M_DUNYA, s.m, (6400 + s.h) * 1000)) / 1e9;              // sonsuzda U = 0
    case 3: return fark(M_DUNYA, s.m, s.a * 6.4e6, s.b * 6.4e6) / 1e9;
    case 4: return (0 - kcU(kcKutle(1.6, 1.7e6), s.m, 1.7e6)) / 1e6;
    case 5: return fark(kcKutle(3.7, 3.4e6), s.m, 3.4e6, (3400 + s.h) * 1000) / 1e6;
    default: return NaN;
  }
};

// ---- BHH zor: π = 3, g = 10. Önce durum (denge kuvveti / kinematik / momentum) ayrı kurulur; BHH büyüklükleri
// enerji korunumundan (½kA² = ½mv²_maks) ya da hareket denkleminin sayısal tümlevinden bulunur. ----
const BG = 10, PI3 = 3;
// x'' = −(k/m)·x, x(0) = x0, v(0) = v0; sayısal tümlevle en büyük |x|, |v|, |a|
function bhhSim(k, m, x0, v0) {
  const w = Math.sqrt(k / m), T = (2 * Math.PI) / w, n = 20000, dt = T / n;
  let x = x0, v = v0, X = Math.abs(x), V = Math.abs(v), Acc = Math.abs((k / m) * x);
  for (let i = 0; i < n; i++) { // hız-Verlet
    const a1 = -(k / m) * x; x += v * dt + 0.5 * a1 * dt * dt; const a2 = -(k / m) * x; v += 0.5 * (a1 + a2) * dt;
    X = Math.max(X, Math.abs(x)); V = Math.max(V, Math.abs(v)); Acc = Math.max(Acc, Math.abs(a2));
  }
  return { A: X, vmax: V, amax: Acc };
}
S["fiz12-bhh-dusey-yay-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const k = (s.m * BG) / (s.x0 / 100); return Math.sqrt((k * (s.A / 100) ** 2) / s.m); }        // ½kA² = ½mv²
    case 2: { const k = (s.m * BG) / (s.D / 100); return 2 * PI3 * Math.sqrt((s.M + s.m) / k); }
    case 3: { const k = (s.Mt * BG) / (s.x1 / 100), F = k * (s.A / 100); return F / (s.Mt + s.m); }           // uçta net kuvvet = k·A
    case 4: { const k = (s.m1 * BG) / (s.x1 / 100); return k * (s.T / (2 * PI3)) ** 2; }
    case 5: { const k = s.k, x0 = (s.m * BG) / k; return Math.sqrt((2 * s.m * BG * x0 - k * x0 * x0) / s.m); } // doğal boydan dengeye: mgx₀ − ½kx₀² = ½mv²
    default: return NaN;
  }
};

S["fiz12-bhh-ivmeli-sarkac-zor"] = (s) => {
  const T = (L, g) => 2 * PI3 * Math.sqrt(L / g);
  switch (s.kurgu) {
    case 1: { const a = (s.v - 0) / s.t; return T(s.L, BG + a); }              // ivme yukarı (+)
    case 2: { const a = (0 - s.v) / s.t; return T(s.L, BG + a); }              // ivme aşağı (−), işaretli toplam
    case 3: { const a = s.v / s.t; return T(s.L, Math.hypot(BG, a)); }
    case 4: { const gp = BG * s.k / (s.n * s.n); return T(s.L, gp); }
    case 5: { const W = s.m * BG, a = (W - s.N) / s.m; return T(s.L, BG - a); } // baskül: mg − N = ma
    default: return NaN;
  }
};

S["fiz12-bhh-carpisma-genlik-zor"] = (s) => {
  const yapis = (m1, v1, m2, v2) => (m1 * v1 + m2 * v2) / (m1 + m2);   // tam esnek olmayan çarpışma
  switch (s.kurgu) {
    case 1: { const m = s.m / 1000, u = yapis(m, s.v, s.M, 0); return bhhSim(s.k, m + s.M, 0, u).A * 100; }
    case 2: { const u = yapis(s.m, s.v, s.M, 0); return bhhSim(s.k, s.m + s.M, 0, u).amax; }
    case 3: { const u = yapis(s.m1, s.v, s.m2, 0), mt = s.m1 + s.m2; return Math.sqrt((mt * u * u) / s.k) * 100; } // ½(m₁+m₂)u² = ½kx²
    case 4: { const u = yapis(0.16, s.v, s.M, 0); return s.k * bhhSim(s.k, 0.16 + s.M, 0, u).A; }
    case 5: { const v0 = bhhSim(s.k, s.M, s.A0 / 100, 0).vmax, u = yapis(s.M, v0, s.m, 0); return bhhSim(s.k, s.M + s.m, 0, u).A * 100; }
    default: return NaN;
  }
};

module.exports = S;
