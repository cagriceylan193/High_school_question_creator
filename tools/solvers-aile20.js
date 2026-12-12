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

// bağıl hız: v_gözlenen − v_gözlemci (ya da yere göre bileşke) vektörleri açıkça kurulup büyüklüğü alınır (+x doğu, +y kuzey)
S["fiz11-bagil-hiz-dik-yonler"] = (s) => {
  const k = s.kurgu, a = s.a, b = s.b;
  const v = {
    1: [[b, 0], [0, a]],       // L doğuya (b), K kuzeye (a): L − K
    2: [[0, b], [-a, 0]],      // L kuzeye (b), K batıya (a)
    3: [[a, 0], [0, b]],       // bant doğuya + yolcu bant-göre kuzeye
    4: [[0, -b], [a, 0]],      // damla aşağı (b) − tren doğuya (a)
    5: [[0, a], [b, 0]],       // tekne kuzeye (a, suya göre) + akıntı doğuya (b)
  }[k];
  const topla = k === 3 || k === 5;
  return boy(topla ? [v[0][0] + v[1][0], v[0][1] + v[1][1]] : [v[0][0] - v[1][0], v[0][1] - v[1][1]]);
};

// dik kuvvetler: kuvvetler açılı vektör olarak toplanır, a = |ΣF| / m (k2: sürtünme batıya)
S["fiz11-vektor-dik-kuvvet-ivme"] = (s) => {
  const ac = { 1: [0, 90], 2: [0, 90, 180], 3: [30, 120], 4: [90, 0], 5: [150, 240] }[s.kurgu];
  const F = s.kurgu === 2 ? [s.fa, s.fb, s.f] : s.kurgu === 4 ? [s.fa, s.fb] : [s.fa, s.fb];
  const top = topla(F.map((q, i) => [q * Math.cos(ac[i] * D), q * Math.sin(ac[i] * D)]));
  return boy(top) / s.m;
};

module.exports = S;
