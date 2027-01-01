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
S["mat-10-kok-iliski-zor"] = (s) => {
  if (s.kurgu === 1) { for (let m = 3; m <= 100; m++) { const k = kokler((x) => x * x - (m + 2) * x + 2 * m); if (Math.max(...k) - Math.min(...k) === s.d) return m; } return NaN; }
  if (s.kurgu === 2) return kokler((x) => x * x - (s.r + s.q) * x + s.r * s.q).reduce((t, x) => t + x * x, 0);
  if (s.kurgu === 3) { const [a, b] = kokler((x) => x * x - (s.r + s.q) * x + s.r * s.q); return a * a * b + a * b * b; }
  if (s.kurgu === 4) { let en = -Infinity; for (let m = -200; m <= 200; m++) if (4 * s.k * s.k - 4 * m > 0) en = m; return en; }
  const buyuk = Math.max(...kokler((x) => x * x - (s.r + s.s) * x + s.r * s.s)); return -(buyuk * buyuk - s.t * buyuk);
};
module.exports = S;
