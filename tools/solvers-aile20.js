// aile-20 (#23) kalıplarının bağımsız çözümleri: şablonların kapalı formüllerini kullanmaz; konumu/olayı adım adım izler.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const D = Math.PI / 180;
const boy = (v) => Math.hypot(v[0], v[1]);
const topla = (vs) => vs.reduce((t, v) => [t[0] + v[0], t[1] + v[1]], [0, 0]);

// ---- 11 vektör ----
// yol: parçaları (doğu, kuzey) vektörü olarak sırayla ekler; A'dan B'ye uzaklık
S["fiz11-vektor-yol-yer-degistirme-2b"] = (s) => {
  const bacak = {
    1: [[0, s.b], [s.a, 0], [0, -s.c]],
    2: [[s.b, 0], [0, s.a], [-s.c, 0]],
    3: [[0, s.b], [s.a, 0], [0, s.c]],
    4: [[s.a1, 0], [0, s.b1], [-s.a2, 0], [0, s.b2]],
    5: [[0, s.b1], [s.a1, 0], [0, -s.b2], [s.a2, 0]],
  }[s.kurgu];
  let x = 0, y = 0;
  for (const [dx, dy] of bacak) { x += dx; y += dy; }
  return boy([x, y]);
};

module.exports = S;
