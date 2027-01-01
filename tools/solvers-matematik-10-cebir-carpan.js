// Matematik · questions/matematik-10-cebir-carpan.js için bağımsız çözümler: her denklemin polinomu kurulur ve tam sayı
// kökleri −100…100 aralığında yerine koyarak taranır; c katsayısı kökler üzerinden açılımla hesaplanır.
"use strict";
const S = {};
const kokler = (p) => { const l = []; for (let x = -100; x <= 100; x++) if (Math.abs(p(x)) < 1e-9) l.push(x); return l; };
S["mat-10-carpan-denklem-kolay"] = (s) => {
  if (s.kurgu === 1) return kokler((x) => x * x + (s.a + s.b) * x + s.a * s.b).reduce((t, x) => t + Math.abs(x), 0);
  if (s.kurgu === 2) return kokler((x) => x * x - s.a * x).filter((x) => x !== 0)[0];
  if (s.kurgu === 3) return kokler((x) => x * x - 2 * s.a * x + s.a * s.a)[0];
  if (s.kurgu === 4) return kokler((x) => x * x - s.a * s.a).filter((x) => x > 0)[0];
  const p = (x) => (x - s.p) * (x - s.q); return p(0);
};
module.exports = S;
