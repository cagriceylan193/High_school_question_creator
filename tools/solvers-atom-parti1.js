// questions/fizik-aile13-atom.js için bağımsız çözümler (tools/iskelet.js, 2026-12-12): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz12-atom-yari-omur-kolay"] = (s) => {
  // her yarı ömürde miktar yarıya bölünerek adım adım ilerletilir
  let N = s.N0;
  for (let i = 0; i < Math.round(s.t / s.T); i++) N /= 2;
  return N;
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


module.exports = S;
