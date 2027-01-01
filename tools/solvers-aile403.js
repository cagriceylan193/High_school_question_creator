// questions/fizik-*-aile403.js için bağımsız çözümler (#403): şablonun kısa formüllerini kullanmaz; durumu SI birimleriyle benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const kC = 8.99e9, nC = 1e-9, cm = 1e-2;

// ---- iletken küre durum makinesi: dokunma (eş potansiyel), içe dokunma, topraklama ----
const dokun = (kureler, ...ad) => { // kureler: {ad: {r (m), q (C)}}; dokunan küreler ortak potansiyele gelir
  const top = ad.reduce((t, a) => t + kureler[a].q, 0), C = ad.reduce((t, a) => t + kureler[a].r / kC, 0), V = top / C;
  ad.forEach((a) => { kureler[a].q = V * kureler[a].r / kC; });
};
const iceDokun = (kureler, ic, dis) => { kureler[dis].q += kureler[ic].q; kureler[ic].q = 0; };
const toprakla = (kureler, a) => { kureler[a].q = 0; };
const K = (r, q) => ({ r: r * cm, q: q * nC });

S["fiz10-elektrostatik-farkli-yaricap-zor"] = (s) => {
  const p = (...a) => a[s.i - 1];
  switch (s.kurgu) {
    case 1: { const k = { K: K(p(2, 3, 2, 4), s.Q), L: K(p(4, 6, 6, 4), 0), M: K(p(4, 3, 3, 8), 0) }; dokun(k, "K", "L"); dokun(k, "L", "M"); return k.M.q / nC; }
    case 2: { const k = { K: K(p(2, 3, 4, 2), s.qK), L: K(p(4, 3, 2, 6), -s.qL), M: K(p(2, 6, 6, 3), 0) }; dokun(k, "K", "L"); dokun(k, "L", "M"); return k.M.q / nC; }
    case 3: { // ters: ilk yükü 1 nC deneyerek ölçek bulunur (süreç doğrusal)
      const dene = (q0) => { const k = { K: K(p(2, 3, 4, 2), q0), L: K(p(2, 6, 2, 6), 0), M: K(p(6, 3, 4, 2), 0) }; dokun(k, "K", "L"); dokun(k, "K", "M"); return k.M.q / nC; };
      return s.b / dene(1); }
    case 4: { const k = { K: K(1, s.qK), L: K(p(6, 8, 9), s.qL), M: K(p(3, 2, 3), 0) }; iceDokun(k, "K", "L"); dokun(k, "L", "M"); return k.M.q / nC; }
    case 5: { const k = { K: K(p(2, 3, 2, 6), s.qK), L: K(p(4, 6, 6, 3), s.qL) }; dokun(k, "K", "L"); toprakla(k, "K"); dokun(k, "K", "L"); return k.L.q / nC; }
  }
  return NaN;
};

// ---- Coulomb: F = k|q1 q2| / d². q birimi keyfi (1 nC), d = 0,1 m; önce verilen F'den ölçek katsayısı çıkarılır ----
const coul = (q1, q2, d) => kC * Math.abs(q1 * q2) / (d * d);
S["fiz10-elektrostatik-ht1-coulomb-dokunma-zor"] = (s) => {
  const p = (...a) => a[s.i - 1], q = nC, d = 0.1;
  switch (s.kurgu) {
    case 1: { const a = p(1, 1, 1, 3), b = p(3, 5, 9, 7), k = { K: { r: 0.01, q: a * q }, L: { r: 0.01, q: -b * q } };
      const olcek = s.F / coul(k.K.q, k.L.q, d); dokun(k, "K", "L"); return olcek * coul(k.K.q, k.L.q, d); }
    case 2: { const a = p(1, 1, 2, 1), b = p(3, 2, 4, 8), k = { K: { r: 0.01, q: a * q }, L: { r: 0.01, q: b * q } };
      const olcek = s.F / coul(k.K.q, k.L.q, d); dokun(k, "K", "L"); return olcek * coul(k.K.q, k.L.q, s.n * d); }
    case 3: { // x ekseni: K x=0, M x=d, L x=3d; hepsi pozitif; M'ye kuvvetlerin vektör toplamı
      const qK = q, qL = s.n * q, q0 = q, olcek = s.F / coul(qK, q0, d);
      const FK = +coul(qK, q0, d), FL = -coul(qL, q0, 2 * d); // K, M'yi +x'e; L, M'yi −x'e iter
      return olcek * Math.abs(FK + FL); }
    case 4: { const a = p(1, 1, 4), b = p(9, 4, 1), D = s.d * cm, k = { K: { r: 0.01, q: a * q }, L: { r: 0.01, q: -b * q } };
      const F0 = coul(k.K.q, k.L.q, D); dokun(k, "K", "L");
      // aynı kuvveti veren uzaklığı ikiye bölmeyle ara (kuvvet uzaklıkla azalır)
      let lo = 1e-4, hi = 10; for (let t = 0; t < 200; t++) { const m = (lo + hi) / 2; if (coul(k.K.q, k.L.q, m) > F0) lo = m; else hi = m; }
      return (lo + hi) / 2 / cm; }
    case 5: { const a = p(5, 8, 7, 3), b = p(1, 1, 2, 3), k = { K: { r: 0.01, q: a * q }, L: { r: 0.02, q: b * q } };
      const olcek = s.F / coul(k.K.q, k.L.q, d); dokun(k, "K", "L"); return olcek * coul(k.K.q, k.L.q, d); }
  }
  return NaN;
};

// ---- 10 kaldırma: seviye değişimi. Her durumda yer değiştiren sıvı hacmi kuvvet dengesinden (SI) bulunur; Δh = ΔV / A ----
const gK = 10, rhoSu = 1000;
const yerDegisen = (Fk, rho) => Fk / (rho * gK); // m³
S["fiz10-kaldirma-seviye-zor"] = (s) => {
  const A = s.A * 1e-4; let V1, V2; // m³; önce / sonra yer değiştiren hacim
  switch (s.kurgu) {
    case 1: { const V = s.V * 1e-6, G = s.d * 1000 * V * gK; V1 = yerDegisen(G, rhoSu); V2 = V; return Math.abs(V2 - V1) / A * 1000; }
    case 2: { const m = s.m / 1000, G = m * gK; V1 = yerDegisen(G, rhoSu); V2 = m / 2500; return Math.abs(V1 - V2) / A * 1000; }
    case 3: { const m = s.m / 1000; V1 = yerDegisen(m * gK, 1200); V2 = m / 1000; return Math.abs(V2 - V1) / A * 1000; }
    case 4: { // batıkta F_k = G + T, yüzerken F_k = G → fark T
      const dF = s.T; return yerDegisen(dF, 800) / A * 1000; }
    case 5: { const dk = [2500, 8000][s.i - 1], A1 = 0.02, m = A1 * (s.h1 / 1000) * rhoSu; // A'dan bağımsız: keyfi 200 cm² ile benzet
      V1 = yerDegisen(m * gK, rhoSu); V2 = m / dk; return (V1 - V2) / A1 * 1000; }
  }
  return NaN;
};

// ---- 11 vektör: bileşenlerle (x, y) vektör toplama; açı verilen vektörler cos/sin ile bileşene ayrılır ----
const vek = (b, aci) => [b * Math.cos(aci * Math.PI / 180), b * Math.sin(aci * Math.PI / 180)];
const topla = (...v) => v.reduce((t, x) => [t[0] + x[0], t[1] + x[1]], [0, 0]);
const boy = (v) => Math.hypot(v[0], v[1]);
S["fiz11-vektor-izgara-bileske-kolay"] = (s) => {
  if (s.kurgu === 5) { const K = [[4, 4], [5, 1], [1, 5], [6, 2]][s.j - 1], L = [[1, 0], [1, -2], [4, 1], [-2, -4]][s.j - 1]; return s.s * boy(topla(K, [-L[0], -L[1]])); }
  const a = [[1, 3], [4, 1], [5, 2], [-1, 4], [5, -1]][s.i - 1], b = [[2, 1], [0, 2], [1, 6], [4, 0], [3, 7]][s.i - 1];
  return s.s * boy(topla(a, b));
};
S["fiz11-vektor-hiz-degisim-zor"] = (s) => {
  const fark = (v1, v2) => boy(topla(v2, [-v1[0], -v1[1]]));
  switch (s.kurgu) {
    case 1: { const v1 = [[12, 0], [16, 0], [15, 0], [20, 0]][s.i - 1], v2 = [0, [16, 12, 20, 15][s.i - 1]]; return fark(v1, v2) / s.t; }
    case 2: return fark([s.v1, 0], [-s.v2, 0]) / (s.tm / 1000);
    case 3: { const sure = (Math.PI * s.r / s.v) * (3.14 / Math.PI); return fark([s.v, 0], [-s.v, 0]) / sure; }
    case 4: return fark(vek(s.v, 0), vek(s.v, 60)) / s.t;
    case 5: { const al = s.j === 1 ? Math.asin(0.6) * 180 / Math.PI : Math.asin(0.8) * 180 / Math.PI; // bant x ekseni; gelen −y bileşenli, giden +y
      return fark(vek(s.v, -al), vek(s.v, al)) / (s.tm / 1000); }
  }
  return NaN;
};
S["fiz11-vektor-kosinus-zor"] = (s) => {
  const P60 = [[3, 5], [5, 3], [7, 8], [8, 7], [5, 16], [16, 5]], P120 = [[3, 8], [8, 3], [5, 8], [8, 5], [7, 15], [15, 7], [8, 15], [5, 21]];
  const R = (p, th) => boy(topla(vek(p[0] * s.s, 0), vek(p[1] * s.s, th)));
  switch (s.kurgu) {
    case 1: return (R(P60[s.i - 1], 60) * 1000 - s.Dk * 1000) / (s.m * 1000);
    case 2: return R(P60[s.i - 1], 60) / s.vy * 60;
    case 3: return s.L / R(P120[s.i - 1], 120) * 60;
    case 4: return (R(P120[s.i - 1], 120) - s.fs) / s.m;
    case 5: { // F₁ + F₂ + F₃ = 0; |F₃| bilinir: F₂ büyüklüğünü ikiye bölmeyle ara
      const F1 = P60[s.i - 1][0] * s.s, F3 = [7, 7, 13, 13, 19, 19][s.i - 1] * s.s;
      let lo = 0, hi = 1000; for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (boy(topla(vek(F1, 0), vek(m, 60))) < F3) lo = m; else hi = m; }
      return (lo + hi) / 2; }
  }
  return NaN;
};

// ---- 9 kaldırma (açık uçlu): Arşimet, SI; yük = kaldırma kuvveti − ağırlıklar ----
S["yazili-kaldirma-balon-en-buyuk-yuk"] = { parts: {
  0: (s) => s.dh * s.V * gK,
  1: (s) => { const Fk = s.dh * s.V * gK, Ggaz = s.dg * s.V * gK, Gkilif = s.mk * gK; return (Fk - Ggaz - Gkilif) / gK; },
} };
S["yazili-kaldirma-yuzen-blok-en-buyuk-yuk"] = { parts: {
  0: (s) => { // yüzme: d_c·A·H = d_s·A·h (A = 1 m² alınır, oran bağımsız)
    const A = 1, H = s.H / 100, G = s.dc * 1000 * A * H * gK; return G / (s.ds * 1000 * A * gK) * 100; },
  1: (s) => { const V = (s.a / 100) * (s.a / 100) * (s.H / 100), Fk = s.ds * 1000 * V * gK, G = s.dc * 1000 * V * gK; return (Fk - G) / gK; },
} };

// ---- 9 vektör (açık uçlu) ----
S["yazili-vektor-kareli-uc-kuvvet-bileske"] = { parts: (() => {
  const set = (s) => { const k = s.t - 1; return [[[-1, 3], [5, 0], [-4, -1], [-3, 5], [0, -5]][k], [[5, 0], [-2, -4], [1, 5], [-5, 1], [4, 2]][k], [[2, 5], [3, -4], [-3, 4], [5, -2], [4, -3]][k]]; };
  return { 0: (s) => { const [a, b, c] = set(s); return s.s * boy(topla(a, b, c)); }, 1: (s) => { const [a, b] = set(s); return s.s * boy(topla(a, b)); } };
})() };
S["yazili-vektor-ayni-dogrultu-net-kuvvet"] = { parts: (() => {
  const net = (s) => { const art = [s.p1, s.p2].filter((x) => x !== undefined), eks = [s.m1, s.m2, s.m3].filter((x) => x !== undefined);
    return art.reduce((t, x) => t + x, 0) - eks.reduce((t, x) => t + x, 0); };
  return { 0: (s) => Math.abs(net(s)), 2: (s) => Math.abs(net(s)) };
})() };
S["yazili-vektor-dik-kuvvetler-bileske-aci"] = { parts: {
  0: (s) => boy([s.F1, s.F2]),
  1: (s) => Math.round(Math.atan2(s.F2, s.F1) * 180 / Math.PI),
} };
S["yazili-vektor-yol-yer-degistirme"] = { parts: (() => {
  const yollar = (s) => { // [parçalar listesi (dx, dy)] → yol ve yer değiştirme
    switch (s.kurgu) {
      case 1: { const a = [60, 120, 90][s.t0 - 1], b = [80, 160, 120][s.t0 - 1]; return [[b, 0], [0, a]]; }
      case 2: { const n = 600, P = []; for (let i = 0; i < n; i++) { const a0 = Math.PI - Math.PI * i / n, a1 = Math.PI - Math.PI * (i + 1) / n; P.push([s.r * (Math.cos(a1) - Math.cos(a0)), s.r * (Math.sin(a1) - Math.sin(a0))]); } return P; }
      case 3: { const h = [9, 12, 15][s.t0 - 1], d = [12, 16, 20][s.t0 - 1]; return [[0, h], [d, 0]]; }
      case 4: { const x1 = [200, 300, 500][s.t0 - 1], y = [600, 1200, 900][s.t0 - 1], x2 = [600, 600, 700][s.t0 - 1]; return [[x1, 0], [0, y], [x2, 0]]; }
      case 5: { const P = []; for (let i = 0; i < s.n; i++) P.push([i % 2 === 0 ? s.L : -s.L, 0]); return P; }
    }
    return [];
  };
  const yol = (s) => { const P = yollar(s); let L = P.reduce((t, p) => t + boy(p), 0); if (s.kurgu === 2) L = L * 3 / Math.PI; return L; }; // π = 3 kabulü
  const yd = (s) => boy(topla(...yollar(s)));
  return { 0: yol, 1: yd, 2: (s) => yd(s) / s.t };
})() };

// ---- 9 madde (açık uçlu): kütle ve hacim toplamlarıyla ----
S["yazili-madde-karisim-hedef-ozkutle"] = { parts: {
  0: (s) => (s.d1 * s.V1 + s.d2 * s.V2) / (s.V1 + s.V2),
  1: (s) => { // eklenecek hacmi ikiye bölmeyle ara: karışım özkütlesi eklenen hacimle tekdüze değişir
    const d = (x) => (s.d1 * s.V1 + s.d2 * (s.V2 + x)) / (s.V1 + s.V2 + x); let lo = 0, hi = 1e6;
    const art = s.d2 > s.d1; for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if ((d(m) < s.dt) === art) lo = m; else hi = m; } return (lo + hi) / 2; },
} };
S["yazili-madde-kutle-hacim-grafik-iki-madde"] = { parts: {
  0: (s) => (s.dK * s.VK) / s.VK,
  1: (s) => { const V = 1, m = s.dK * V + s.dL * V; return m / (2 * V); },
} };
S["yazili-madde-kilcal-boru-yukseklik"] = { parts: {
  1: (s) => (s.h1 * s.r1) / s.H,
  0: (s) => { const C = s.h1 * s.r1; return C / s.r2; }, // Jurin: h·r sabit
} };
S["yazili-madde-ici-bos-cisim-bosluk"] = { parts: {
  0: (s) => s.m / s.d,
  1: (s) => s.V - s.m / s.d,
} };

// ---- 10 basınç (açık uçlu): P = d·g·h, SI ----
S["yazili-basinc-u-borusu-iki-sivi"] = { parts: {
  0: (s) => { const PA = s.dA * 1000 * gK * (s.D / 100); return PA / (gK * (s.hB / 100)) / 1000; }, // aynı düzeyde basınç eşitliği
  1: (s) => { const PA = s.dA * 1000 * gK * (s.D / 100); return PA; }, // ara yüzeyde sol koldaki basınç = sağ koldaki Δ sütununun basıncı
} };
S["yazili-basinc-barometre-yukseklik"] = { parts: {
  0: (s) => 13600 * gK * (Math.abs(s.h0 - s.h1) / 1000),
  1: (s) => { const dP = 13600 * gK * (Math.abs(s.h0 - s.h1) / 1000); return dP / (1.2 * gK); },
} };
S["yazili-basinc-kapak-kuvveti"] = { parts: {
  0: (s) => s.d * gK * s.h2 / 1000,
  1: (s) => { // kapağı ince yatay şeritlere bölüp topla
    const n = 20000, dh = (s.h2 - s.h1) / n; let F = 0; for (let i = 0; i < n; i++) { const h = s.h1 + (i + 0.5) * dh; F += s.d * gK * h * s.b * dh; } return F / 1000; },
} };

// --- manyetizma (açık uçlu) ---
S["yazili-manyetizma-yayli-cubuk-denge"] = { parts: (() => {
  const P = (s) => { // [B (T), alandaki boy (m), kütle (kg), yay sayısı]
    const B = s.kurgu === 5 ? s.BmT / 1000 : s.B, boyCm = s.kurgu === 4 ? s.d : s.L, kutleG = s.kurgu === 5 ? s.lam * s.L : s.m;
    return [B, boyCm / 100, kutleG / 1000, s.kurgu === 2 ? 1 : 2]; };
  return {
    1: (s) => { const [B, L, m] = P(s); return m * gK / (B * L); }, // B·I·L = m·g
    2: (s) => { const [, , m, n] = P(s); return (m * gK + m * gK) / n / s.k * 100; }, // ters akım: yaylar 2mg taşır
  };
})() };

S["yazili-manyetizma-motor-cerceve-kuvvet"] = { parts: (() => {
  const P = (s) => { // [sarım, B (T), I (A), a (m), b (cm)]
    const B = s.kurgu === 3 ? s.BmT / 1000 : s.BT, I = s.kurgu === 4 ? s.e / s.R : s.I, a = s.kurgu === 5 ? s.Pc / 4 : s.a, b = s.kurgu === 5 ? s.Pc / 4 : s.b;
    return [s.Ns, B, I, a / 100, b]; };
  return {
    1: (s) => { const [n, B, I, a] = P(s); return n * B * I * a; }, // her sarımdaki tel parçası
    2: (s) => { const [n, B, I, a, b] = P(s); return n * B * I * a * b; }, // kuvvet çifti: F · b
  };
})() };
S["yazili-manyetizma-iki-makara-alan"] = { parts: (() => {
  const mu0 = 4 * 3 * 1e-7;
  const P = (s) => { // [NK, IK, ℓK (m), NL, IL, ℓL (m)]
    const NK = s.kurgu === 5 ? s.tel / (2 * 3 * s.rK / 100) : s.NK, NL = s.kurgu === 5 ? s.tel / (2 * 3 * s.rL / 100) : s.NL;
    const IK = s.kurgu === 4 ? s.eK / s.RK : s.IK, IL = s.kurgu === 4 ? s.eL / s.RL : s.kurgu === 3 ? IK : s.IL;
    return [NK, IK, s.lK / 100, NL, IL, s.lL / 100]; };
  const B = (N, I, l) => mu0 * N * I / l;
  return {
    0: (s) => { const p = P(s); return B(p[0], p[1], p[2]) * 1000; },
    1: (s) => { const p = P(s); return B(p[0], p[1], p[2]) / B(p[3], p[4], p[5]); },
    2: (s) => { const p = P(s); return B(p[0], p[1], p[2]) * p[5] / (mu0 * p[3]); },
  };
})() };

// --- dalga (açık uçlu) ---
S["yazili-dalga-yay-boyuna-sikisma"] = { parts: (() => {
  const lam = (s) => [0, s.d / 3, 2 * s.e, s.d / 4, s.lam, s.Ly / s.nL][s.kurgu]; // cm
  const f = (s) => s.kurgu === 2 ? 1 / s.T : s.kurgu === 3 ? s.nG / s.t : s.ff; // Hz
  return { 1: (s) => lam(s), 2: (s) => lam(s) * f(s) };
})() };
S["yazili-dalga-ip-gerginlik-tablo"] = { parts: (() => {
  const F1 = (s) => s.kurgu === 1 ? s.m1 / 1000 * gK : s.kurgu === 4 ? s.m1 * gK : s.F1; // N
  const kat = (s) => [0, 9, 9, 16, 4, 0.25][s.kurgu]; // son satırın gerilmesi / ilk satırınki (tablodan)
  const mu = (s) => F1(s) / (s.v1 * s.v1); // kg/m, v = √(F/μ)
  return {
    0: (s) => Math.sqrt(kat(s) * F1(s) / mu(s)),
    1: (s) => mu(s) * 1000,
    2: (s) => s.l / Math.sqrt(s.F4 / mu(s)),
  };
})() };

module.exports = S;
