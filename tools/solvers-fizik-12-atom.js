// Bağımsız çözümler: questions/fizik-12-atom.js (#222).
// Enerjiler SI birimlerinde (joule) yürütülür ve dalga boyu λ = h·c / E bağıntısından hesaplanır. Soruda verilen veri
// (hc = 1240 eV·nm) J·m'ye çevrilerek kullanılır: h·c = 1240·10⁻⁹ m · e; e = 1,6·10⁻¹⁹ C. Kalıptaki formüller kopyalanmaz.
"use strict";
const S = {};
const e = 1.6e-19, h = 6.62607e-34, c = (1240e-9 * e) / h; // h·c = 1240 eV·nm (soruda verilen)
const lamPm = (EJ) => (h * c / EJ) * 1e12;
const kev = (k) => k * 1000 * e; // keV → J
const R = (x) => Math.round(x);

// X ışını tüpü: e·V enerjili elektronun tek fotona dönüşmesi
S["fiz12-atom-xisini-kesim-kolay"] = (s) => R(lamPm(kev(s.kurgu === 5 ? s.V1 * 2 : s.V)));
// ters: λ_min'den elektronun enerjisi (J) → gerilim (kV) = E / e / 1000
const kvOf = (lp) => (h * c / (lp * 1e-12)) / e / 1000;
S["fiz12-atom-xisini-gerilim-orta"] = (s) => R(s.kurgu === 4 ? kvOf(s.lnm * 1000) : s.kurgu === 5 ? kvOf(s.l2) - kvOf(s.l1) : kvOf(s.lam));
// güç: P = V·I (V volt, I amper); k4 %1'i X ışını; k5 akım = P / V
S["fiz12-atom-xisini-guc-zor"] = (s) => {
  const V = kvOf(s.lam) * 1000;
  if (s.kurgu === 5) return R(s.P / V * 1000);
  const P = V * s.I / 1000;
  return R(s.kurgu === 4 ? P * 0.01 : P);
};
S["fiz12-atom-xisini-tup-acik"] = { parts: { 0: (s) => R(lamPm(kev(s.V))), 1: (s) => R(s.V * 1000 * s.I / 1000) } };

module.exports = S;
