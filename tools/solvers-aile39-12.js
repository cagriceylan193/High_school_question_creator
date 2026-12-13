// questions/fizik-atom-aile39-12.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- fiz12-atom-iyonlasma-kolay ----
// İyonlaşma = elektronu serbest (E = 0) düzeye çıkarmak: gereken enerji 0 − E(düzey). Düzeyler tablo/bağıntıdan ayrı kurulur.
S["fiz12-atom-iyonlasma-kolay"] = (s) => {
  const k = s.kurgu;
  const hidrojenBenzeri = (Z, n) => (-13.6 * Z * Z) / (n * n);
  if (k === 1) return 0 - hidrojenBenzeri(s.Z, s.n);
  if (k === 2) { const civa = { 1: -10.4, 2: -5.5, 3: -3.7, 4: -2.7, 5: -1.6 }; return 0 - civa[s.n]; }
  if (k === 3) { let best = 1; for (let n = 1; n <= 20; n++) if (Math.abs(-hidrojenBenzeri(1, n) - s.E) < Math.abs(-hidrojenBenzeri(1, best) - s.E)) best = n; return best; }
  if (k === 4) return (0 - hidrojenBenzeri(1, s.a)) / (0 - hidrojenBenzeri(1, s.b));
  const tablo = s.s === 1 ? [-5.14, -3.03, -1.95, -1.52] : [-5.39, -3.54, -2.02, -1.56];
  const EJ = (0 - tablo[s.k]) * 1.6e-19; // gereken enerji (J)
  return EJ / 1.6e-19;                    // e·V = E ⇒ V = E / e
};

// ---- fiz12-atom-standart-model-kolay ----
// Kuark yükleri tablodan; "~" önekli ad karşıt kuark (yük ters). Bileşimler adlarıyla ayrıca yazılmıştır.
const KY = { u: 2 / 3, c: 2 / 3, d: -1 / 3, s: -1 / 3 };
const yukTop = (liste) => liste.reduce((t, q) => t + (q[0] === "~" ? -KY[q[1]] : KY[q]), 0);
S["fiz12-atom-standart-model-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) {
    const H = { 1: ["u", "u", "d"], 2: ["u", "u", "u"], 3: ["u", "~d"], 4: ["u", "~s"], 5: ["u", "u", "c"], 6: ["u", "d", "c"], 7: ["~s", "~s", "~s"] };
    return yukTop(H[s.h]);
  }
  if (k === 2) { // [hadron yükü, bilinen kuarklar]
    const H = { 1: [1, ["u", "s"]], 2: [2, ["u", "u"]], 3: [1, ["~s", "~s"]], 4: [1, ["~d", "~s"]], 5: [1, ["~d"]], 6: [1, ["u"]] };
    const [Q, bilinen] = H[s.o];
    return Q - yukTop(bilinen);
  }
  if (k === 3) { const kuarklar = []; for (let i = 0; i < s.Z; i++) kuarklar.push(..."uud"); for (let i = 0; i < s.N; i++) kuarklar.push(..."udd"); return yukTop(kuarklar.filter((q) => q === "u")); }
  if (k === 4) {
    const E = { 1: [["u", "u", "d"], ["u", "d", "d"], ["u", "~d"]], 2: [["u", "u", "u"], ["u", "~d"], ["u", "d", "s"]], 3: [["u", "u", "d"], ["u", "~s"], ["u", "u", "s"]],
      4: [["u", "u", "u"], ["u", "~s"], ["u", "u", "d"]], 5: [["u", "d", "d"], ["u", "d", "s"], ["u", "~d"]] };
    return E[s.ev].reduce((t, h) => t + yukTop(h), 0);
  }
  const e = 1.6e-19, ke = 9e9, cift = { 1: ["u", "u"], 2: ["d", "d"], 3: ["u", "d"] }[s.c];
  const q1 = KY[cift[0]] * e, q2 = KY[cift[1]] * e, r = s.r * 1e-15;
  return Math.abs((ke * q1 * q2) / (r * r));
};

// ---- ortak: fisyon enerjisi (SI) ----
const EF = 200e6 * 1.6e-19; // J (200 MeV)
const NA = 6e23, MU = 0.235; // mol⁻¹, kg/mol
const GUN = 24 * 3600;

// ---- fiz12-atom-reaktor-guc-kolay ----
S["fiz12-atom-reaktor-guc-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (s.N * 1e18 * EF) / 1e6;                 // MW
  if (k === 2) return (s.P * 1e6) / EF / 1e17;                 // ×10¹⁷ fisyon/s
  if (k === 3) { const E = s.Nm * 1e20 * EF; return E / 60 / 1e6; }
  if (k === 4) return (s.P * 1e3) / (s.N * 1e15) / 1.6e-13;    // MeV
  return (s.n * s.N * 1e17 * EF) / 1e6;
};

// ---- fiz12-atom-reaktor-yakit-zor ----
// Isıl güç → saniyedeki fisyon (her fisyon bir U-235 çekirdeği) → süre boyunca çekirdek sayısı → mol → kütle.
const kutleKg = (PisilW, saniye) => ((PisilW / EF) * saniye / NA) * MU;
S["fiz12-atom-reaktor-yakit-zor"] = (s) => {
  const k = s.kurgu, eta = s.eta / 100;
  if (k === 1) return kutleKg((s.Pe * 1e6) / eta, GUN);
  if (k === 2) return kutleKg((s.Pm * 1e6) / eta, s.d * GUN);
  if (k === 3) { const fisyonSn = ((s.m / MU) * NA) / GUN, Pisil = fisyonSn * EF; return (Pisil * eta) / 1e6; }
  if (k === 4) return kutleKg((s.Pe * 1e3) / eta, 10 * 365 * GUN) * 1000; // g
  const gunluk = kutleKg((s.Pm * 1e6) / eta, GUN);
  return s.m / gunluk;
};

// ---- fiz12-atom-fuzyon-kutle-zor ----
// Kütleler (u); Q = (giren − çıkan)·931,5 MeV; sonra ikinci adım SI birimlerinde.
const MK = { H1: 1.00783, n: 1.00867, H2: 2.0141, H3: 3.01605, He3: 3.01603, He4: 4.0026, Li6: 6.01512, Li7: 7.016, B11: 11.00931, C12: 12 };
const QJ = (giren, cikan) => (giren.reduce((t, x) => t + MK[x], 0) - cikan.reduce((t, x) => t + MK[x], 0)) * 931.5 * 1.6e-13;
S["fiz12-atom-fuzyon-kutle-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (s.P * 1e6) / QJ(["H2", "H3"], ["He4", "n"]) / 1e20;
  if (k === 2) { const n = ((s.mC * 1000) / 12) * NA; return (n * QJ(["He4", "He4", "He4"], ["C12"])) / 1e13; }
  if (k === 3) { const n = ((s.m * 1000) / 3) * NA, E = n * QJ(["H2", "He3"], ["He4", "H1"]); return E / (s.Pc * 1e6) / GUN; }
  if (k === 4) {
    const R = { 1: [["H1", "Li7"], 2], 2: [["H2", "Li6"], 2], 3: [["H1", "B11"], 3] }[s.sw];
    const Ea = QJ(R[0], Array(R[1]).fill("He4")) / R[1];
    return Math.sqrt((2 * Ea) / 6.64e-27) / 1e7;
  }
  const nD = ((s.m * 1e-6) / 2) * NA, E = (nD / 2) * QJ(["H2", "H2"], ["He3", "n"]);
  return E / s.P / 3600;
};

// ---- fiz12-atom-lazer-foton-zor ----
// Foton enerjisi = iki düzeyin farkı; foton sayısı = güç / foton enerjisi; λ = h·c / E (h·c = 1240 eV·nm).
const EV = 1.6e-19;
S["fiz12-atom-lazer-foton-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (s.P * 1e-3) / ((20.66 - s.EL) * EV) / 1e15;
  if (k === 2) { const Ej = (s.P * 1e-3) / (s.N * 1e15); return 1240 / (Ej / EV); }
  if (k === 3) return ((s.P * s.fr) / 100) / ((-5.55 - -10.44) * EV) / 1e19;
  if (k === 4) { const ust = s.sw === 1 ? 4.19 : 1.97, alt = s.sw === 1 ? 1.97 : 0; return (s.N * 1e6 * (ust - alt) * EV) / 1e-13; }
  return s.Ep / ((1.79 - 0) * EV) / 1e18;
};

S["fiz12-modern-fotosel-akim-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-modern-gunes-paneli-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-modern-led-bant-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-kutlecekim-yuzey-g-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-kutlecekim-sabit-uydu-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-kutlecekim-kutle-olcumu-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

module.exports = S;
