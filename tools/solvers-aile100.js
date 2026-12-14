// questions/fizik-*-aile100.js için bağımsız çözümler (#112): şablonun kısa formüllerini kullanmaz; durumu SI ile benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- 10 elektrostatik: farklı yarıçaplı iletken küreler (eş potansiyel: V = kq/r eşitlenir) ----
// küreler listesi [{r (m), q (C)}] dokunduğunda ortak potansiyel V = k·Σq / Σr; her kürenin yükü q_i = V·r_i / k.
const esPotansiyel = (kureler) => {
  const k = 8.99e9, Q = kureler.reduce((t, x) => t + x.q, 0), C = kureler.reduce((t, x) => t + x.r / k, 0), V = Q / C;
  return kureler.map((x) => V * x.r / k);
};
const uC = 1e-6, cm = 1e-2;
S["fiz10-elektrostatik-farkli-yaricap-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return esPotansiyel([{ r: s.r * cm, q: s.Q * uC }, { r: s.n * s.r * cm, q: 0 }])[1] / uC;
    case 2: { const rK = [2, 2, 3, 4][s.i - 1], rL = [4, 6, 6, 6][s.i - 1];
      return esPotansiyel([{ r: rK * cm, q: s.qK * uC }, { r: rL * cm, q: -s.qL * uC }])[0] / uC; }
    case 3: return esPotansiyel([{ r: 1 * cm, q: s.qK * uC }, { r: 2 * cm, q: s.qL * uC }, { r: 4 * cm, q: -s.m * uC }])[1] / uC;
    case 4: { // ölçülen q_K'den ortak potansiyel, oradan q_L
      const k = 8.99e9, V = k * (s.b * uC) / (s.rK * cm); return V * (s.rL * cm) / k / uC; }
    case 5: { // içe dokunma: kapalı iletkenin içinde yük kalmaz → K'nin yükü sıfırlanır, toplam yük L'de
      let qK = s.qK * uC, qL = s.qL * uC; qL += qK; qK = 0; return qL / uC; }
  }
  return NaN;
};

// ---- 9 vektör: dengeleyen kuvvet = −(ΣF); bileşenleri topla, büyüklüğü al ----
const dengeleyen = (kuvvetler) => { const x = -kuvvetler.reduce((t, k) => t + k[0], 0), y = -kuvvetler.reduce((t, k) => t + k[1], 0); return Math.hypot(x, y); };
S["fiz9-vektor-dik-denge-kolay"] = (s) => {
  const a = [3, 4, 6, 8, 5][s.t - 1], b = [4, 3, 8, 6, 12][s.t - 1];
  if (s.kurgu === 5) {
    const K = [[4, 1], [1, 3], [5, -1], [2, 4]][s.t - 1], L = [[-1, 3], [3, 0], [-2, 5], [2, -1]][s.t - 1];
    return s.u * dengeleyen([K, L]);
  }
  if (s.kurgu === 3) return dengeleyen([[-s.u * a, 0], [0, -s.u * b]]); // ip duvara doğru çeker, ağırlık aşağı
  return dengeleyen([[s.u * a, 0], [0, s.u * b]]); // doğu (+x) ve kuzey (+y)
};

// ---- 9 enerji: enerji korunumu, SI birimlerinde (J, kg, m), g = 10 m/s² ----
const g10 = 10;
S["fiz9-enerji-donusum-yukseklik-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: case 5: return (s.E * 1e3) / (s.m * g10); // kJ → J
    case 2: return (s.E * 1e3) / (g10 * s.h);
    case 3: return (s.E / ((s.m * 1e-3) * g10)) * 100; // m → cm
    case 4: return (s.m * 1e3) * g10 * s.h / 1e6;      // J → MJ
  }
  return NaN;
};

// ---- 10 dalga: sürat ortamdan (SI: m/s), frekans kaynaktan; λ = v / f ----
S["fiz10-dalga-frekans-degisimi-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const v = (s.l1 / 100) * s.f1; return (v / s.f2) * 100; }
    case 2: { const v = (s.l1 / 100) * s.f1; return v / (s.l2 / 100); }
    case 3: { const v = (s.l1 / 100) * s.f1, lam = v / s.f2; return s.L / lam; }
    case 4: { const v = (s.d / 100) / s.t; return (v / s.f) * 100; }
    case 5: { const F1 = s.m * 10, F2 = 4 * s.m * 10, v1 = (s.l1 / 100) * s.f1, v2 = v1 * Math.sqrt(F2 / F1); return (v2 / s.f2) * 100; }
  }
  return NaN;
};

// ---- 9 ısı: art arda iki denge; her dengede alınan ısı = verilen ısı (J'ye çevirip hesapla, 1 cal = 4,18 J) ----
const dengeT = (parcalar) => { // parcalar: [ısı sığası (J/°C), ilk sıcaklık]; Σ C·(T − Ti) = 0
  let pay = 0, payda = 0; for (const [C, T] of parcalar) { pay += C * T; payda += C; } return pay / payda;
};
S["fiz9-isi-ardisik-denge-zor"] = (s) => {
  const cal = 4.18, su = (g) => g * 1 * cal;
  switch (s.kurgu) {
    case 1: { const T1 = dengeT([[su(s.m1), s.Ta], [s.C * cal, s.Tr]]); return dengeT([[su(s.m1) + s.C * cal, T1], [su(s.m2), s.Tm]]); }
    case 2: { const T1 = dengeT([[s.C * cal, s.T0], [s.my * 0.5 * cal, 20]]); return dengeT([[s.C * cal, T1], [su(s.mw), 20]]); }
    case 3: { const T1 = dengeT([[su(1000 * s.V1), s.Th], [su(1000 * s.V2), s.Tc]]); const kalan = 1000 * (s.V1 + s.V2) / 2; return dengeT([[su(kalan), T1], [su(1000 * s.A), s.Tc]]); }
    case 4: { // eklenecek kaynar su: ısı açığı / (100 − Tw)
      const T1 = dengeT([[su(s.mb), s.Tm], [su(s.mw), s.Tw]]); const acik = su(s.mw) * (s.Tw - T1); return acik / (cal * (100 - s.Tw)); }
    case 5: { const T1 = s.T0 + (s.Q * cal) / su(s.m); return dengeT([[su(s.m), T1], [su(s.m2), s.Tc]]); }
  }
  return NaN;
};

// ---- 9 bilim: dolaylı ölçüm; önce SI'ye çevir, tek parçayı bul, sonra istenen birime dön ----
S["fiz9-bilim-dolayli-olcum-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const tekKg = (s.M / 1000) / s.N, alan = 0.20 * 0.30; return (tekKg / alan) * 1000; } // g/m²
    case 2: { const dM = (s.L / 1000) / s.N, A = Math.PI * (dM / 2) ** 2; return (A * 3 / Math.PI) * 1e6; } // π = 3 kabulüyle mm²
    case 3: { const Vm3 = (s.V * 1e-6) / s.N, rho = 900; return rho * Vm3 * 1e6; } // kg → mg
    case 4: { const V = (s.m / 1000) / 2700, A = (s.a / 100) * (s.b / 100); return (V / A) * 1e6; } // m → μm
    case 5: { const cevre = s.L / s.N; return (cevre * s.n) / 1000; }
  }
  return NaN;
};

module.exports = S;
