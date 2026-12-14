// questions/fizik-*-aile47.js için bağımsız çözümler (#99): şablonun formüllerini kullanmaz; durumu ayrı yoldan benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- dalga: derin ↔ sığ geçiş. Kaynağın frekansı veriden (Hz, periyot, sayım ya da süre ölçümü) bulunur;
// tepe, iki bölgeyi küçük adımlarla (bölgenin süratiyle) yürür.
const DS_veri = (s) => {
  let f, v1;
  if (s.kurgu === 1) { f = s.f; v1 = s.lam1 * f; }
  else if (s.kurgu === 2) { f = 1 / s.T; v1 = s.lam1 * f; }
  else if (s.kurgu === 3) { f = s.N / s.tt; v1 = s.lam1 * f; }
  else if (s.kurgu === 4) { const lam = s.D / (5 - 1); f = s.N / 60; v1 = lam * f; }
  else { v1 = s.L1 / s.t5; f = v1 / s.lam1; }
  return { f, v1 };
};
const DS_yuru = (s) => {
  const { v1 } = DS_veri(s), L = s.L1 + s.L2, dt = 1e-4 * L / Math.min(v1, s.v2);
  let x = 0, t = 0;
  while (x < L) { const v = x < s.L1 ? v1 : s.v2; const kalan = (x < s.L1 ? s.L1 : L) - x; if (v * dt >= kalan) { t += kalan / v; x += kalan; } else { x += v * dt; t += dt; } }
  return t;
};
S["yazili-dalga-derin-sig-gecis"] = {
  parts: {
    0: (s) => (s.kurgu === 5 ? DS_veri(s).f : DS_veri(s).v1),
    1: (s) => s.v2 * (1 / DS_veri(s).f),          // bir periyotta ikinci bölgede alınan yol
    2: (s) => DS_yuru(s),
  },
};

// ---- dalga: atma yansıma/iletim. Atmalar küçük zaman adımlarıyla yürütülür; uçta/eklemde yön ve sürat ortama göre değişir.
const AT = (s) => {
  const k = s.kurgu, dt = 1e-5;
  if (k === 1 || k === 2) {           // eklem x = d (el x = 0); t anında yansıyan ve iletilen
    let x = 0, tt = 0; while (x < s.d) { x += s.v1 * dt; tt += dt; }
    const t1 = tt - (x - s.d) / s.v1; let xr = s.d, xg = s.d;
    for (let u = t1; u < s.t - dt / 2; u += dt) { xr -= s.v1 * dt; xg += s.v2 * dt; }
    return { t1, a2: xg - xr };
  }
  if (k === 3) {                       // duvar x = L; ikinci atma Δt sonra; karşılaşma noktası
    let a = 0, b = 0, va = s.v1, u = 0, t1 = NaN;
    while (true) { u += dt; a += va * dt; if (va > 0 && a >= s.L) { t1 = u - (a - s.L) / s.v1; a = 2 * s.L - a; va = -s.v1; } if (u > s.dt) b += s.v1 * dt; if (va < 0 && a <= b) return { t1, a2: (a + b) / 2 }; }
  }
  if (k === 4) {                       // halka x = L; t anında halkaya uzaklık
    const t1 = s.L / s.v1; let x = s.L; for (let u = t1; u < s.t - dt / 2; u += dt) x -= s.v1 * dt; return { t1, a2: s.L - x };
  }
  const v = s.s0 / s.t0; return { t1: v, a2: (v * s.Td) / 2 };   // k5: sürat ve halat boyu (gidiş-dönüş)
};
S["yazili-dalga-atma-yansima-iletim"] = {
  parts: { 0: (s) => AT(s).t1, 1: (s) => AT(s).a2 },   // (seçim maddesi dogruluk.js kapsamında değil)
};

// ---- manyetizma: pusula sapması. Düz telin alanı Biot–Savart integraliyle (μ₀/4π = 1e-7, ±5 km tel, Simpson) sayısal bulunur;
// makara ve halka için π = 3 alınmış μ₀ (metindeki gibi). İğne, iki dik alanın bileşke vektörü doğrultusunda durur.
const BS_tel = (I, d) => { const L = 5000, fm = Math.atan(L / d), n = 400, h = (2 * fm) / n; let sum = 0; for (let i = 0; i <= n; i++) { const w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2; sum += w * Math.cos(-fm + i * h); } return (1e-7 * I / d) * (sum * h / 3); };   // x = d·tan φ ile Simpson
const PS_B = (s, I) => {        // μT
  if (s.kurgu === 1 || s.kurgu === 5) return BS_tel(I, s.d / 100) * 1e6;
  if (s.kurgu === 2) return BS_tel(I, s.r / 100) * 1e6;
  const mu0 = 4 * 3 * 1e-7;
  if (s.kurgu === 3) return (mu0 * s.N * I / (s.l / 100)) * 1e6;
  return (mu0 * s.N * I / (2 * s.r / 100)) * 1e6;
};
const PS_aci = (s, I) => { const bx = PS_B(s, I), by = s.BD; return (Math.atan2(bx, by) * 180) / Math.PI; };
S["yazili-manyetizma-pusula-sapma"] = {
  parts: {
    0: (s) => PS_B(s, s.I),
    1: (s) => Math.tan((PS_aci(s, s.I) * Math.PI) / 180),
    2: (s) => {
      if (s.kurgu === 5) { const Bmax = s.BD * 0.18; let a = 1, b = 5000; for (let k = 0; k < 80; k++) { const m = (a + b) / 2; if (BS_tel(s.I, m / 100) * 1e6 > Bmax) a = m; else b = m; } return (a + b) / 2; }
      let a = 0, b = 100 * s.I; for (let k = 0; k < 80; k++) { const m = (a + b) / 2; if (PS_aci(s, m) < 45) a = m; else b = m; } return (s.kurgu === 3 ? 1000 : 1) * (a + b) / 2;
    },
  },
};

// >> yazili-manyetizma-devre-akim-alan
// ---- manyetizma: devreden akım + manyetik alan/kuvvet. Devre, düğüm gerilimi yöntemiyle (iletkenlik toplamı) çözülür;
// düz telin alanı Biot–Savart sayısal integraliyle (BS_tel), makara/halka π = 3 alınmış μ₀ ile, tel kuvveti F = I·L×B'nin büyüklüğüyle.
const DA_akim = (s, o = {}) => {
  const k = s.kurgu;
  if (k === 1) { const R = o.R != null ? o.R : s.R; return { I: s.e / (R + s.r) }; }
  if (k === 2) { const R = o.R != null ? o.R : s.R; return { I: s.V / (s.Rb + R) }; }
  if (k === 3) {            // düğüm: ana koldaki R0'dan sonra paralel kısım; düğüm gerilimi U: (V − U)/R0 = U·(1/R1 + 1/R2)
    const g2 = o.acik ? 0 : 1 / s.R2, U = (s.V / s.R0) / (1 / s.R0 + 1 / s.R1 + g2); return { I: U / s.R1 };
  }
  if (k === 4) { const iK = s.V / s.R1, iL = s.V / s.R2; return { I: iK + iL, iK, iL }; }
  return { I: s.V / s.R };
};
const DA_etki = (s, o = {}) => {
  const k = s.kurgu, mu0 = 4 * 3 * 1e-7, A = DA_akim(s, o);
  if (k === 1) return BS_tel(A.I, s.d / 100) * 1e6;                                  // μT
  if (k === 2) return (mu0 * s.N * A.I / (s.l / 100)) * 1e3;                          // mT
  if (k === 3) return (mu0 * s.N * A.I / (2 * s.r / 100)) * 1e6;                     // μT
  if (k === 4) { const bK = BS_tel(A.iK, s.a / 100), bL = BS_tel(A.iL, s.a / 100); return (o.ters ? bK + bL : Math.abs(bK - bL)) * 1e6; }
  const F = [0, A.I * s.L / 100, 0], Bv = [0, 0, s.B];                                // F = I·L × B
  const c = [F[1] * Bv[2] - F[2] * Bv[1], F[2] * Bv[0] - F[0] * Bv[2], F[0] * Bv[1] - F[1] * Bv[0]];
  return Math.hypot(...c) * 1e3;                                                       // mN
};
S["yazili-manyetizma-devre-akim-alan"] = {
  parts: {
    0: (s) => DA_akim(s).I,
    1: (s) => DA_etki(s),
    2: (s) => {
      const k = s.kurgu;
      if (k === 1) { const hedef = 2 * DA_etki(s); let a = 0, b = s.R; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (DA_etki(s, { R: m }) > hedef) a = m; else b = m; } return (a + b) / 2; }
      if (k === 2) return DA_etki(s, { R: 0 });
      if (k === 3) return DA_etki(s, { acik: true });
      if (k === 4) return DA_etki(s, { ters: true });
      const F = DA_etki(s) / 1e3, G = s.m / 1000 * 10, th = Math.atan2(F, G); return Math.tan(th);
    },
  },
};
// << yazili-manyetizma-devre-akim-alan

// >> yazili-optik-mercek-goruntu-konum-boy
// ---- optik: ince mercek. İki ışın (eksene paralel ve merkezden geçen) kırılma matrisiyle (θ' = θ − y/f) izlenir;
// mercekten sonra iki ışının kesiştiği yer (gerçek) ya da geri uzantılarının kesiştiği yer (sanal) görüntüdür.
const MG_iz = (F, u, h) => {
  // ışın 1: cismin ucundan eksene paralel; ışın 2: cismin ucundan merceğin merkezine
  const y1 = h, t1 = 0 - h / F, y2 = 0, t2 = -h / u;                 // mercekten çıkışta yükseklik ve eğim
  const x = (y2 - y1) / (t1 - t2);                                    // y1 + t1·x = y2 + t2·x
  return { v: x, hi: y1 + t1 * x };                                   // x < 0: sanal (merceğin önünde)
};
S["yazili-optik-mercek-goruntu-konum-boy"] = {
  parts: {
    0: (s) => {
      if (s.kurgu === 5) { let a = 1e-3, b = s.u1 * 0.9999; for (let i = 0; i < 90; i++) { const m = (a + b) / 2; if (MG_iz(m, s.u1, 1).v > s.D - s.u1) b = m; else a = m; } return (a + b) / 2; }
      const F = s.kurgu === 4 ? -s.F : s.f; return Math.abs(MG_iz(F, s.u, s.h).v);
    },
    1: (s) => {
      if (s.kurgu === 5) { const F = s.u1 * (s.D - s.u1) / s.D; return Math.abs(MG_iz(F, s.u1, s.h).hi); }
      const F = s.kurgu === 4 ? -s.F : s.f; return Math.abs(MG_iz(F, s.u, s.h).hi);
    },
    2: (s) => {
      const k = s.kurgu;
      if (k === 1) {                     // boy iki katı: cismi kaydır (taranır), perdenin yeni yeri
        const hedef = 2 * Math.abs(MG_iz(s.f, s.u, s.h).hi); let a = s.f * 1.0001, b = s.u;
        for (let i = 0; i < 90; i++) { const m = (a + b) / 2; if (Math.abs(MG_iz(s.f, m, s.h).hi) > hedef) a = m; else b = m; }
        return MG_iz(s.f, (a + b) / 2, s.h).v;
      }
      if (k === 2) { let a = 0.01, b = s.f * 0.9999; for (let i = 0; i < 90; i++) { const m = (a + b) / 2; if (-MG_iz(s.f, m, 1).v < 25) a = m; else b = m; } return (a + b) / 2; }
      if (k === 3) return MG_iz(s.f, s.u, 1).v - MG_iz(s.f, 2 * s.u, 1).v;
      if (k === 4) return s.u - Math.abs(MG_iz(-s.F, s.u, 1).v);
      // k5: cisim–perde sabit; ikinci net konum taranarak bulunur
      const F = s.u1 * (s.D - s.u1) / s.D; let a = s.u1 + 1e-6, b = s.D - F * 1.0001;
      const g = (x) => MG_iz(F, x, 1).v - (s.D - x);
      for (let i = 0; i < 90; i++) { const m = (a + b) / 2; if (g(a) * g(m) <= 0) b = m; else a = m; }
      return (a + b) / 2 - s.u1;
    },
  },
};
// << yazili-optik-mercek-goruntu-konum-boy

// >> yazili-optik-aydinlanma-isik-siddeti
// ---- optik: aydınlanma. Kaynak ve yüzey noktası koordinatlarla yerleştirilir; E = I·(n̂·û)/r² vektörle hesaplanır
// (û: yüzeyden kaynağa birim vektör, n̂: yüzeyin birim normali). I = Φ / (4π), metindeki gibi π = 3.
const AY_E = (I, kaynak, nokta, normal) => {
  const r = [kaynak[0] - nokta[0], kaynak[1] - nokta[1]], L = Math.hypot(r[0], r[1]);
  const cos = (r[0] * normal[0] + r[1] * normal[1]) / L; return I * Math.max(0, cos) / (L * L);
};
const AY_I = (Phi) => Phi / (4 * 3);
S["yazili-optik-aydinlanma-isik-siddeti"] = {
  parts: {
    0: (s) => (s.kurgu === 2 ? AY_E(s.I1, [-s.d1, 0], [0, 0], [-1, 0]) : AY_I(s.kurgu === 5 ? s.PhiA : s.Phi)),
    1: (s) => {
      const k = s.kurgu, yer = [0, 1];
      if (k === 1) return AY_E(AY_I(s.Phi), [0, s.h], [s.x, 0], yer);
      if (k === 2) { const E1 = AY_E(s.I1, [-s.d1, 0], [0, 0], [-1, 0]); let a = 0, b = 1e4; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (AY_E(m, [s.d2, 0], [0, 0], [1, 0]) < E1) a = m; else b = m; } return (a + b) / 2; }
      if (k === 3) return AY_E(AY_I(s.Phi), [-s.a, s.b], [0, 0], [-1, 0]);          // duvar x = 0, normal odaya doğru
      if (k === 4) { let a = 0.01, b = 10; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (AY_E(AY_I(s.Phi), [0, m], [0, 0], yer) > s.E) a = m; else b = m; } return (a + b) / 2; }
      return AY_E(AY_I(s.PhiA), [0, s.hA], [s.xA, 0], yer) + AY_E(AY_I(s.PhiB), [s.xA + s.xB, s.hB], [s.xA, 0], yer);
    },
    2: (s) => {
      const k = s.kurgu, yer = [0, 1];
      if (k === 1) return AY_E(AY_I(s.Phi), [0, s.h], [0, 0], yer);
      if (k === 2) { const p1 = S["yazili-optik-aydinlanma-isik-siddeti"].parts[1](s); return 4 * 3 * p1; }
      if (k === 3) return AY_E(AY_I(s.Phi), [-s.a, 0], [0, 0], [-1, 0]);
      if (k === 4) { const h = S["yazili-optik-aydinlanma-isik-siddeti"].parts[1](s); return AY_E(AY_I(s.Phi), [0, h], [s.x, 0], yer); }
      return AY_E(AY_I(s.PhiB), [s.xA + s.xB, s.hB], [s.xA, 0], yer);
    },
  },
};
// << yazili-optik-aydinlanma-isik-siddeti

// >> yazili-elektrikalan-sifir-alan-noktasi
// ---- elektrikalan: sıfır alan noktası. Kaynaklar bir eksene (x, m) yerleştirilir; her noktada alan, noktasal yüklerin
// k·q·(x − x_i)/|x − x_i|³ katkılarının ve düzgün alanın toplamıdır (N/C). Sıfır noktası işaret değişimiyle (ikiye bölme) aranır.
const SA_k = 9e9;
const SA_E = (kaynak, x) => kaynak.reduce((t, c) => t + (c.duz != null ? c.duz : SA_k * c.q * (x - c.x) / Math.pow(Math.abs(x - c.x), 3)), 0);
const SA_kok = (kaynak, a, b) => { let fa = SA_E(kaynak, a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = SA_E(kaynak, m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } return (a + b) / 2; };
const SA_kur = (s) => {
  const k = s.kurgu, u = 1e-6, d = (s.d || 0) / 100;
  if (k === 1) return [{ q: s.a * s.a * s.c * u, x: 0 }, { q: s.b * s.b * s.c * u, x: d }];
  if (k === 2) return [{ q: s.a * s.a * s.c * u, x: 0 }, { q: -s.b * s.b * s.c * u, x: d }];
  if (k === 3) return [{ q: s.q * 1e-9, x: 0 }, { duz: s.E0 * 1e3 }];
  return null;
};
S["yazili-elektrikalan-sifir-alan-noktasi"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu, K = SA_kur(s), d = (s.d || 0) / 100;
      if (k === 1) return 100 * SA_kok(K, 1e-6, d - 1e-6);
      if (k === 2) return 100 * (SA_kok(K, d + 1e-6, 50 * d) - d);
      if (k === 3) return 100 * -SA_kok(K, -10, -1e-6);
      if (k === 4) { let a = 0, b = 1000; const P = s.r1 / 100; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; const E = SA_E([{ q: s.q1 * 1e-6, x: 0 }, { q: m * 1e-6, x: P + s.r2 / 100 }], P); if (E > 0) a = m; else b = m; } return (a + b) / 2; }
      let a = 0, b = 1000; const h = s.h / 100; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; const E = SA_E([{ q: m * 1e-9, x: 0 }, { duz: -s.E }], h); if (E < 0) a = m; else b = m; } return (a + b) / 2;
    },
    1: (s) => {
      const k = s.kurgu, K = SA_kur(s), x0 = S["yazili-elektrikalan-sifir-alan-noktasi"].parts[0](s) / 100, d = (s.d || 0) / 100;
      if (k === 1) return Math.abs(SA_E([K[0]], x0)) / 1e3;
      if (k === 2) return Math.abs(SA_E([K[1]], d + x0)) / 1e3;
      if (k === 3) return Math.abs(SA_E(K, -x0 / 2)) / 1e3;
      if (k === 4) return Math.abs(SA_E([{ q: s.q1 * 1e-6, x: 0 }], s.r1 / 100)) / 1e3;
      return Math.abs(SA_E([{ q: x0 * 100 * 1e-9, x: 0 }, { duz: -s.E }], 2 * s.h / 100));
    },
    2: (s) => {
      const k = s.kurgu, K = SA_kur(s), d = (s.d || 0) / 100;
      if (k === 1 || k === 2) return Math.abs(SA_E(K, d / 2)) / 1e3;
      if (k === 3) return 100 * -SA_kok([{ q: 2 * s.q * 1e-9, x: 0 }, { duz: s.E0 * 1e3 }], -10, -1e-6);
      if (k === 4) { const qL = S["yazili-elektrikalan-sifir-alan-noktasi"].parts[0](s); return Math.abs(SA_E([{ q: s.q1 * 1e-6, x: 0 }, { q: -qL * 1e-6, x: (s.r1 + s.r2) / 100 }], s.r1 / 100)) / 1e3; }
      const q = S["yazili-elektrikalan-sifir-alan-noktasi"].parts[0](s); return Math.abs(SA_E([{ q: q * 1e-9, x: 0 }, { duz: -s.E }], -s.h / 100));
    },
  },
};
// << yazili-elektrikalan-sifir-alan-noktasi

// >> yazili-elektrikalan-levha-yuklu-cisim-denge
// ---- elektrikalan: levhalar arasında yüklü cismin dengesi. Alan potansiyelin uzaklıkla değişiminden (iki noktadaki V farkı),
// kuvvetler vektör olarak toplanır; ters kurgularda bilinmeyen ikiye bölmeyle bulunur (açılar sorudaki sin/cos değerlerinden).
const LY_E = (V, dcm) => { const d = dcm / 100, x1 = 0.3 * d, x2 = 0.7 * d, Vx = (x) => V * (1 - x / d); return (Vx(x1) - Vx(x2)) / (x2 - x1); };   // N/C
const LY_kok = (g, a, b) => { let fa = g(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = g(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } return (a + b) / 2; };
const LY = (s) => {
  const k = s.kurgu, Wn = s.m * 1e-3 * 10;                 // N
  if (k === 1) { const E = LY_E(s.V, s.d), F = s.q * 1e-9 * E; return [E / 1e3, F * 1e3, Math.hypot(F, Wn) * 1e3]; }
  if (k === 2) { const E = LY_E(s.V, s.d), F = s.q * 1e-9 * E; const Ty = -(F - Wn); return [E / 1e3, F * 1e3, Math.abs(Ty) * 1e3]; }  // ip yukarı çeker
  if (k === 3) {   // ipsiz denge: alan aşağı; yukarı kuvvet için q < 0, |q| ikiye bölmeyle
    const E = LY_E(s.V, s.d), q = LY_kok((q) => -q * E - Wn, -1e-3, 0);     // alan −y yönünde: net düşey kuvvet (yukarı +) = −q·E − W
    return [E / 1e3, -q * E * 1e3, Math.abs(q) * 1e9];
  }
  if (k === 4) { const E = LY_E(s.V, s.d), F = s.q * 1e-9 * E; return [E / 1e3, F * 1e3, (F - Wn) * 1e3]; }   // ip aşağı çeker
  // k5: eğik düzlem; eğim boyunca net kuvvet sıfır olacak E aranır
  const a = Math.atan(s.tn), u = [Math.cos(a), Math.sin(a)], n = [-Math.sin(a), Math.cos(a)];   // y yukarı
  const net = (E) => { const F = [s.q * 1e-9 * E, 0], G = [0, -Wn]; return (F[0] + G[0]) * u[0] + (F[1] + G[1]) * u[1]; };
  const E = LY_kok(net, 0, 1e7), F = [s.q * 1e-9 * E, 0], G = [0, -Wn];
  const N = -((F[0] + G[0]) * n[0] + (F[1] + G[1]) * n[1]);
  return [E / 1e3, E * (s.d / 100), N * 1e3];
};
S["yazili-elektrikalan-levha-yuklu-cisim-denge"] = { parts: { 0: (s) => LY(s)[0], 1: (s) => LY(s)[1], 2: (s) => LY(s)[2] } };
// << yazili-elektrikalan-levha-yuklu-cisim-denge

// >> yazili-manyetizma-indukleme-aki
// ---- manyetizma: indüklenme. Akı, alan bölgesi ile bobin yüzeyinin örtüşmesi ızgara toplamıyla (ya da döndürme açısıyla) hesaplanır;
// çerçeve kurgusunda çerçeve küçük adımlarla yürütülür. π = 3 ve μ₀ = 12·10⁻⁷ sorudaki gibi alınır.
const IA_kareAki = (B, a) => { const n = 200, h = a / n; let t = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) t += B * h * h; return t; };   // Wb, a: m
const IA = (s) => {
  const k = s.kurgu;
  if (k === 1) {
    const a = s.a / 100, dF = Math.abs(IA_kareAki(s.B2, a) - IA_kareAki(s.B1, a)), e = s.N * dF / s.dt;
    return [dF * 1e3, e, (e / s.R) * 1e3];
  }
  if (k === 2) {     // çerçevenin alan içinde kalan boyu x adımlarla azalır
    const a = s.a / 100, b = s.b / 100, dx = b / 20000; let x = 0, t = 0;
    const aki = (x) => s.B * a * Math.max(0, b - x);
    const F0 = aki(0); while (aki(x) > 1e-15) { const st = Math.min(dx, b - x); x += st; t += st / s.v; }
    const dF = F0 - aki(x), e = s.N * dF / t;
    return [dF * 1e3, e, (e / s.R) * 1e3];
  }
  if (k === 3) {
    const A = 3 * Math.pow(s.r / 100, 2), aki = (th) => s.B * A * Math.cos(th), dF = Math.abs(aki(0) - aki(Math.PI / 2)), e = s.N * dF / s.dt;
    return [dF * 1e3, e, (e / s.R) * 1e3];
  }
  if (k === 4) {
    const n = s.N1 / (s.L / 100), B = 12e-7 * n * s.I, dF = B * (s.A / 1e4), e = s.N2 * dF / s.dt;
    return [B * 1e3, e, (e / s.R) * 1e3];
  }
  const e = (s.I / 1e3) * s.R, dF = e * s.dt / s.N, B = dF / (s.A / 1e4);
  return [e, dF * 1e3, B * 1e3];
};
S["yazili-manyetizma-indukleme-aki"] = { parts: { 0: (s) => IA(s)[0], 1: (s) => IA(s)[1], 2: (s) => IA(s)[2] } };
// << yazili-manyetizma-indukleme-aki

// >> yazili-manyetizma-kayan-cubuk
// ---- manyetizma: kayan çubuk. Çubuk küçük zaman adımlarıyla yürütülür; emk akı değişim hızından (Φ = B·L·x),
// akım devre denkleminden, kuvvet F = B·I·L'den bulunur. Limit hız kurgularında hareket denklemi sönümlenene kadar çözülür.
const KC_emk = (B, L, x, v, dt) => (B * L * (x + v * dt) - B * L * x) / dt;      // ΔΦ / Δt
const KC_limit = (s, surucu, kutle) => {        // surucu: N (sabit itici kuvvet); kutle: kg (hareket eden toplam)
  const B = s.B, L = s.L / 100; let v = 0, x = 0;
  const tau = kutle * s.R / (B * B * L * L), dt = tau / 400;
  for (let i = 0; i < 400 * 40; i++) { const e = KC_emk(B, L, x, v, 1e-6), I = e / s.R, a = (surucu - B * I * L) / kutle; v += a * dt; x += v * dt; }
  const e = KC_emk(B, L, x, v, 1e-6), I = e / s.R;
  return [I, e, v];
};
const KC = (s) => {
  const k = s.kurgu, B = s.B, L = s.L / 100;
  if (k === 1) { const e = KC_emk(B, L, 0, s.v, 1e-6), I = e / s.R; return [e, I, B * I * L * 1e3]; }
  if (k === 2) return KC_limit(s, (s.m / 1000) * 10 * s.sn, s.m / 1000);
  if (k === 3) { const I = s.Pl / s.U, Rl = s.U * s.U / s.Pl; let v = 0, lo = 0, hi = 100; for (let i = 0; i < 100; i++) { v = (lo + hi) / 2; const Ii = KC_emk(B, L, 0, v, 1e-6) / Rl; if (Ii > I) hi = v; else lo = v; } return [I, v, B * I * L * 1e3]; }
  if (k === 4) { const e = KC_emk(B, L, 0, s.v, 1e-6), I = e / (s.R + s.r); return [e, I, I * s.R]; }
  return KC_limit(s, (s.M / 1000) * 10, (s.M + s.mc) / 1000);
};
S["yazili-manyetizma-kayan-cubuk"] = { parts: { 0: (s) => KC(s)[0], 1: (s) => KC(s)[1], 2: (s) => KC(s)[2] } };
// << yazili-manyetizma-kayan-cubuk

// >> yazili-vektor-hiz-degisimi-ivme
// ---- vektör: hız değişimi ve ortalama ivme. Hızlar bileşenleriyle kurulur (açılar sorudaki sin/cos değerlerinden), Δv⃗ = v⃗₂ − v⃗₁.
const HD_v = (b, aci) => [b * Math.cos(aci), b * Math.sin(aci)];          // x doğu, y kuzey; açı x ekseninden
const HD_fark = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const HD = (s) => {
  const k = s.kurgu;
  if (k === 1) { const d = HD_fark(HD_v(s.v1, 0), HD_v(s.v2, Math.PI / 2)); return [d, d / s.dt]; }
  if (k === 2) {   // duvar x = 0 düzleminde, normal −x; gelen hız normal ile θ yapar
    const th = Math.atan2(s.T === 1 ? 0.6 : 0.8, s.T === 1 ? 0.8 : 0.6), v1 = [s.v * Math.cos(th), -s.v * Math.sin(th)], v2 = [-v1[0], v1[1]];
    const d = HD_fark(v1, v2); return [d, d / s.dt];
  }
  if (k === 3) {   // çember üzerinde konum açısı φ; hız teğet
    const v = (2 * 3 * s.r) / s.P, w = (2 * Math.PI) / s.P, hiz = (t) => HD_v(v, -Math.PI / 2 + w * t + Math.PI / 2);
    const d = HD_fark(hiz(0), hiz(s.P / 2)); return [d, d / (s.P / 2)];
  }
  if (k === 4) { const a37 = Math.atan2(0.6, 0.8), d = HD_fark(HD_v(s.v1, Math.PI / 2), HD_v(s.v2, Math.PI / 2 - a37)); return [d, d / s.dt]; }
  const dv = (s.d / s.dt) * s.dt; let lo = 0, hi = 100;           // v₂ ikiye bölmeyle: |v⃗₂ − v⃗₁| = dv
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (HD_fark(HD_v(s.v1, 0), HD_v(m, Math.PI / 2)) > dv) hi = m; else lo = m; }
  return [dv, (lo + hi) / 2];
};
S["yazili-vektor-hiz-degisimi-ivme"] = { parts: { 0: (s) => HD(s)[0], 1: (s) => HD(s)[1] } };
// << yazili-vektor-hiz-degisimi-ivme

// >> yazili-vektor-cok-adimli-yer-degistirme
// ---- vektör: çok adımlı yer değiştirme. Her adım bir vektör (açılar sorudaki sin/cos değerlerinden); yol adım boylarının toplamı,
// yer değiştirme vektör toplamının büyüklüğü. Pist kurgusunda bitiş noktası çember üzerinde açıyla bulunur (yol sorudaki π = 3 ile).
const CY_top = (adimlar) => { let x = 0, y = 0, yol = 0; for (const [b, aci] of adimlar) { x += b * Math.cos(aci); y += b * Math.sin(aci); yol += b; } return { yer: Math.hypot(x, y), yol }; };
const CY = (s) => {
  const k = s.kurgu, D = Math.PI / 2;
  let r, t;
  if (k === 1) { r = CY_top([[s.d1, 0], [s.d2, Math.atan2(0.8, 0.6)]]); t = s.t1 + s.t2; }
  else if (k === 2) { r = CY_top([[s.a, 0], [s.b, D], [s.c, Math.PI]]); return [r.yer, (100 * r.yol) / s.T, (100 * r.yer) / s.T]; }   // cm/s
  else if (k === 3) { const b = [0, -s.r], son = [s.r * Math.cos(-D + 1.5 * Math.PI), s.r * Math.sin(-D + 1.5 * Math.PI)]; r = { yer: Math.hypot(son[0] - b[0], son[1] - b[1]), yol: 0.75 * 2 * 3 * s.r }; t = s.t; }
  else if (k === 4) { r = CY_top([[s.h1, D], [s.d, 0], [s.h2, -D]]); t = s.T; }
  else { let lo = 0, hi = 100; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (CY_top([[s.d1, D], [m, 0]]).yer > s.D) hi = m; else lo = m; } const x = (lo + hi) / 2; r = CY_top([[s.d1, D], [x, 0]]); return [x, r.yol / s.T, r.yer / s.T]; }
  return [r.yer, r.yol / t, r.yer / t];
};
S["yazili-vektor-cok-adimli-yer-degistirme"] = { parts: { 0: (s) => CY(s)[0], 1: (s) => CY(s)[1], 2: (s) => CY(s)[2] } };
// << yazili-vektor-cok-adimli-yer-degistirme
module.exports = S;
