// questions/fizik-aile13-atom.js için bağımsız çözümler (tools/iskelet.js, 2026-12-12): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz12-atom-yari-omur-kolay"] = (s) => {
  // her yarı ömürde miktar yarıya bölünerek adım ilerletilir
  const yari = (N, n) => { for (let i = 0; i < n; i++) N /= 2; return N; };
  if (s.kurgu === 2) { // kalan aktivite verilir: hedefe inene dek yarılanır, geçen süre = sayaç·T
    let N = s.N0, g = 0;
    while (N > s.rem + 1e-9) { N /= 2; g++; }
    return g * s.T;
  }
  const kalan = yari(s.N0, Math.round(s.t / s.T));
  return s.kurgu === 4 ? s.N0 - kalan : kalan;           // k4: bozunan miktar
};

S["fiz12-atom-yari-omur-zor"] = (s) => {
  const yari = (N, n) => { for (let i = 0; i < n; i++) N /= 2; return N; };
  switch (s.kurgu) {
    case 1: return yari(s.a0, Math.round(s.t / s.TA)) + yari(s.b0, Math.round(s.t / s.TB));          // iki izotop, ayrı yarı ömür, toplam
    case 2: return yari(yari(s.A0, Math.round((s.n1 * s.T) / s.T)) / 2, Math.round((s.n2 * s.T) / s.T)); // bekle, ikiye böl, bekle
    case 3: return s.N0 - yari(s.N0, Math.round(s.t / s.T));                                            // oluşan kararlı ürün = ilk − kalan
    case 4: { let A = yari(s.A0, s.n1), g = 0; while (A > s.As + 1e-9) { A /= 2; g++; } return g * s.T; }          // kullanım sınırına inene dek yarılama
    case 5: return yari(s.R0 - s.b, Math.round(s.t / s.T)) + s.b;                                       // arka plan çıkar, bozun, geri ekle
    default: return NaN;
  }
};







// ---- Bohr ailesi: düzey merdiveni E_n = −13,6·Z²/n² ardışık farklardan kurulur ----
function duzey(Z, n) { let E = -13.6 * Z * Z; for (let k = 1; k < n; k++) E += 13.6 * Z * Z * (1 / (k * k) - 1 / ((k + 1) * (k + 1))); return E; }
S["fiz12-atom-hidrojen-bohr-kolay"] = (s) => {
  const fark = (Z, a, b) => Math.abs(duzey(Z, a) - duzey(Z, b));
  switch (s.kurgu) {
    case 1: return -duzey(1, s.n);                         // iyonlaşma: düzeyden 0'a
    case 2: return fark(2, s.ni, s.nf);                    // He+ n → m foton
    case 3: return fark(1, 1, s.n);                        // en az K: n = 1 → n
    case 4: return fark(3, 1, s.nf);                       // Li2+ soğurma 1 → n
    case 5: { let toplam = 0; for (let m = 3; m <= s.ni; m++) toplam += 1 / ((m - 1) * (m - 1)) - 1 / (m * m); return 1 / (0.01097 * (1 / 4 - 1 / (s.ni * s.ni))); }   // 1/λ = R·(1/4 − 1/n²)
    default: return NaN;
  }
};
S["fiz12-atom-hidrojen-bohr-zor"] = (s) => {
  const fark = (Z, a, b) => Math.abs(duzey(Z, a) - duzey(Z, b));
  switch (s.kurgu) {
    case 1: return 1240 / s.lam - (0 - duzey(1, s.ni));                         // foton − bağlanma
    case 2: return fark(1, s.ni, 2) - s.phi;                                     // Balmer fotonu − iş fonksiyonu
    case 3: { let n = 2; while (Math.abs(fark(1, 1, n) - 13.6 * (1 - 1 / (s.nn * s.nn))) > 1e-6) n++; return 1240 / fark(1, n, 2); } // soğurmadan n'i bul, n → 2 dalga boyu
    case 4: { let Z = 1; while (Math.abs(fark(Z, 3, 2) - s.Ep) > 0.01 * Z * Z && Z < 12) Z++; return -duzey(Z, 2); } // Ep'den Z, sonra n = 2 iyonlaşma
    case 5: return 1240 / fark(1, s.ni, 2) - 1240 / fark(1, 2, 1);               // iki fotonun dalga boyu farkı
    default: return NaN;
  }
};

// ---- nükleer enerji ailesi ----
const MeVJ = 1.602e-13, NAv = 6.022e23, uKg = 1.66054e-27, cc = 2.99792458e8;
S["fiz12-atom-nukleer-enerji-kolay"] = (s) => {
  // X çekirdeğinin nötron sayısı: nükleon ve proton sayıları ayrı ayrı korunur
  let nuk, pro;
  switch (s.kurgu) {
    case 1: nuk = 235 + 1 - s.ABa - s.nf; pro = 92 - 56; break;
    case 2: nuk = 24 - (s.sw === 0 ? 4 : 1); pro = 12 - (s.sw === 0 ? 2 : 1); break;
    case 3: { const A = [238, 226, 210][s.sw], Z = [92, 88, 84][s.sw]; nuk = A - 4; pro = Z - 2; break; }
    case 4: { const A = [131, 137, 90][s.sw], Z = [53, 55, 38][s.sw]; nuk = A; pro = Z + 1; break; }
    case 5: { const A = [59, 115, 197][s.sw], Z = [27, 49, 79][s.sw]; nuk = A + 1; pro = Z; break; }
    default: return NaN;
  }
  return nuk - pro;
};
S["fiz12-atom-nukleer-enerji-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return 141 * s.b1 + 92 * s.b2 - 235 * s.bU;
    case 2: return 4 * s.bH - (2 * s.bD + 3 * s.bT);
    case 3: { const E = 200 * 1.6e-13; const nGun = (s.P * 1e6 * 86400) / E; return ((nGun / 6e23) * 235) / 1000; }
    case 4: { const nSn = (s.Pq * 1e26) / (26.7 * 1.6e-13); return (nSn * 4 * 1.66e-27) / 1e11; }
    case 5: return 4 * s.bH + 3 * s.bT - 6 * s.bL;
    default: return NaN;
  }
};

module.exports = S;
