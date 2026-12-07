// questions/fizik-aile15-cembersel.js için bağımsız çözümler (K14 parti 12, aile-15): şablonun formüllerini kullanmaz.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler. π = 3 kabulü yalnız açısal hız kalıbında (metinde belirtilir).
"use strict";
const S = {};

// açısal hız: bir devir süresi T = 60/rpm saniye; ω = (bir turda taranan açı 2π, π = 3) / T
S["fiz12-cembersel-acisal-hiz-kolay"] = (s) => {
  const T = 60 / s.rpm;
  return (2 * 3) / T;
};

// merkezcil ivme: önce çizgisel hız v = ω·r, sonra a = v²/r (ters yoldan)
S["fiz12-cembersel-merkezcil-ivme-kolay"] = (s) => {
  const v = s.omega * s.r;
  return v * v / s.r;
};

// aynı eksen: birinci noktanın periyodu T = 2π·r1/v1 bulunur; ikinci noktanın hızı bir çevre / T (π = Math.PI, oran π'den bağımsızdır)
S["fiz12-cembersel-eksen-orani-kolay"] = (s) => {
  const T = 2 * Math.PI * s.r1 / s.v1;
  return 2 * Math.PI * s.r2 / T;
};

module.exports = S;
