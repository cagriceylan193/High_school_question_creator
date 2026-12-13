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

// ---- ortak: foton (SI) ----
// Foton enerjisi E = h·c/λ; h·c = 1240 eV·nm = 1240·1,6·10⁻¹⁹ J · 10⁻⁹ m. Yük e = 1,6·10⁻¹⁹ C.
const QE = 1.6e-19;
const HCJ = 1240 * QE * 1e-9;
const fotonJ = (lamNm) => HCJ / (lamNm * 1e-9);

// ---- fiz12-modern-fotosel-akim-zor ----
// Işık gücü / foton enerjisi = saniyedeki foton; verim × foton = elektron; elektron × e = akım (SI'da, sonra birime çevrilir).
S["fiz12-modern-fotosel-akim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const N = (s.P * 1e-6) / fotonJ(s.lam); return N * (s.eta / 100) * QE * 1e6; }      // µA
  if (k === 2) { const n = (s.I * 1e-6) / QE, N = n / (s.eta / 100); return N * fotonJ(s.lam) * 1e6; } // µW
  if (k === 3) { const fot = ((s.Pp * 1e-12) / fotonJ(s.lam)) * s.t * 1e-3; return fot * (s.eta / 100) * QE * 1e15; } // fC
  if (k === 4) { const N = (s.P * 1e-6) / fotonJ(s.lam), n = (s.I * 1e-6) / QE; return (n / N) * 100; } // %
  const Ps = s.P * 1e-3 * (s.fr / 100), N = Ps / fotonJ(s.lam);
  return N * (s.eta / 100) * QE * 1e6; // µA
};

// ---- fiz12-modern-gunes-paneli-zor ----
// Elektrik gücü = ışınım × alan × verim (W); enerji J cinsinden hesaplanıp birime çevrilir.
S["fiz12-modern-gunes-paneli-zor"] = (s) => {
  const k = s.kurgu, eta = s.eta / 100, guc = (I, Am2) => I * Am2 * eta;
  if (k === 1) return (guc(s.Ir, s.n * s.Ap) * s.t * 3600) / 3.6e6;   // kWh
  if (k === 2) return (guc(s.Ir, s.A * 1e-4) / s.V) * 1000;           // mA
  if (k === 3) return s.Pn / guc(s.Ir, 1);                             // m² (1 m²'nin gücüyle oran)
  if (k === 4) { const EJ = guc(s.Ir, s.A) * s.tg * 3600; return EJ / s.PL / 3600; } // h
  return (s.Eb * 3.6e6) / guc(s.Ir, s.A) / 3600;                       // h
};

// ---- fiz12-modern-led-bant-zor ----
// Foton enerjisi ≈ bant aralığı (eV → J); foton sayısı = verim × I / e ya da P / E; λ = h·c / E.
S["fiz12-modern-led-bant-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const N = ((s.eta / 100) * s.I * 1e-3) / QE; return N * s.Eg * QE * 1e3; }       // mW
  if (k === 2) return s.Pt / fotonJ(s.lam) / 1e18;                                                // ×10¹⁸ /s
  if (k === 3) { const Pl = s.N * 1e17 * s.Eg * QE, Pe = s.V * s.I * 1e-3; return (Pl / Pe) * 100; } // %
  if (k === 4) { const N = ((s.eta / 100) * s.I * 1e-3) / QE, Ef = (s.P * 1e-3) / N; return (HCJ / Ef) * 1e9; } // nm
  return ((s.Po * 1e-3 * s.t) / (s.Eg * QE)) / 1e17;                                            // ×10¹⁷
};

// ---- kütle çekim (aile39-12) ----
// Çekim sabiti ayrı adla; ivme 1 kg'lık deneme cismine etkiyen kuvvetten, hız açısal hızdan, kütle v²·r/G'den bulunur.
const GN = 6.67e-11;
const kuvvet1kg = (M, R) => (GN * M * 1) / (R * R); // 1 kg'a etkiyen çekim kuvveti (N) = g sayıca

S["fiz12-kutlecekim-yuzey-g-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const M = [3.30e23, 1.08e23, 1.35e23, 1.08e20][s.sw - 1], R = [2.44e6, 2.41e6, 2.57e6, 2.52e5][s.sw - 1]; return kuvvet1kg(M, R) / 1; }
  if (k === 2) { // Dünya değerleri ölçekle: kütle ×m, uzaklık ×r ⇒ kuvvet ×m/r²
    const m = [0.107, 0.815, 14.5, 17.1][s.sw - 1], r = [0.532, 0.950, 4.01, 3.88][s.sw - 1];
    let g = 9.8; g *= m; g /= r; g /= r; return g;
  }
  if (k === 3) { const M = [9.38e20, 1.30e22, 1.66e22][s.sw - 1], R = [4.73e5, 1.19e6, 1.16e6][s.sw - 1]; return GN * M * s.m / (R * R); } // doğrudan G·M·m/R²
  if (k === 4) { // g·R² = G·M ⇒ M; ×10²² kg
    const g = [1.31, 1.80, 1.43, 0.78][s.sw - 1], R = [1.56e6, 1.82e6, 2.63e6, 1.35e6][s.sw - 1];
    return (g * R * R) / GN / 1e22;
  }
  const gAy = kuvvet1kg(7.35e22, 1.74e6);
  const vSon = Math.sqrt(2 * gAy * s.h);   // yere çarpma hızı
  return s.h / (vSon / 2);                // düzgün hızlanmada ortalama hız = vSon/2
};

S["fiz12-kutlecekim-sabit-uydu-kolay"] = (s) => {
  const k = s.kurgu, i = s.sw - 1;
  if (k === 1) { const r = [42200, 20400, 160000][i], Th = [24, 24.6, 9.93][i]; const w = (2 * Math.PI) / (Th * 3600); return w * r; }
  if (k === 2) { const r = [26600, 29600, 25500][i], v = [3.87, 3.67, 3.95][i]; const w = v / r; return (2 * Math.PI) / w / 3600; }
  if (k === 3) { const h = [420, 540, 390][i], Tm = [92.7, 95.4, 92.2][i]; const w = (2 * Math.PI) / (Tm * 60); return w * (6370 + h); }
  if (k === 4) { const v = [5.57, 8.48, 12.6][i], Td = [15.95, 4.52, 1.37][i]; const w = (2 * Math.PI) / (Td * 86400); return v / w / 1e5; }
  const h = [30, 50, 100][i], v = [1.66, 1.65, 1.63][i]; const w = v / (1740 + h); return (2 * Math.PI) / w / 60;
};

S["fiz12-kutlecekim-kutle-olcumu-kolay"] = (s) => {
  const k = s.kurgu, i = s.sw - 1;
  const veri = {
    1: [[3.84e8, 27.3 * 86400], [4.22e7, 86400], [6.79e6, 92.7 * 60], 1e24],
    2: [[9.38e6, 7.65 * 3600], [2.35e7, 30.3 * 3600], 1e23],
    3: [[4.22e8, 1.77 * 86400], [6.71e8, 3.55 * 86400], [1.07e9, 7.15 * 86400], 1e27],
    4: [[4.73e5, 4.32 * 3600], [9.50e5, 12.3 * 3600], [2.95e6, 67.3 * 3600], 1e20],
    5: [[1.50e11, 365 * 86400], [2.28e11, 687 * 86400], [1.08e11, 225 * 86400], 1e30],
  }[k];
  const [r, T] = veri[i], olcek = veri[veri.length - 1];
  const v = (2 * Math.PI * r) / T;   // yörünge hızı
  return (v * v * r) / GN / olcek;    // G·M/r = v² ⇒ M = v²·r/G
};

module.exports = S;
