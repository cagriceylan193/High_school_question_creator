// Bağımsız çözümler: questions/fizik-12-atom.js (#222).
// Enerjiler SI birimlerinde (joule) yürütülür ve dalga boyu λ = h·c / E bağıntısından h = 6,6261·10⁻³⁴ J·s, c = 2,9979·10⁸ m/s,
// e = 1,6022·10⁻¹⁹ C ile hesaplanır; kalıptaki "1240" kısayolu kopyalanmaz (h·c/e = 1239,8 eV·nm, sonuç tam sayıya yuvarlanır).
"use strict";
const S = {};
const h = 6.62607e-34, c = 2.99792e8, e = 1.602177e-19;
const lamPm = (EJ) => (h * c / EJ) * 1e12;
const kev = (k) => k * 1000 * e; // keV → J
const R = (x) => Math.round(x);

// X ışını tüpü: e·V enerjili elektronun tek fotona dönüşmesi
S["fiz12-atom-xisini-kesim-kolay"] = (s) => R(lamPm(kev(s.kurgu === 5 ? s.V1 * 2 : s.V)));

module.exports = S;
