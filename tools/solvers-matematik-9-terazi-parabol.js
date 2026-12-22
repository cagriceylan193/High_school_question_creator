// Matematik · 9-10. sınıf terazi ve parabol eşitsizliği (questions/matematik-9-terazi-parabol.js) için bağımsız çözümler:
// kutu (ve top) ağırlığını 1'den başlayarak deneyip teraziyi dengeleyerek / ağır bastırarak ve parabolü tam sayılarda
// tek tek hesaplayıp işaret sayarak.
"use strict";
const S = {};
S["mat-9-terazi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 2) { for (let y = 1; y <= 100; y++) for (let x = 1; x <= 100; x++) if (2 * x === 3 * y && x + y === 5 * s.u) return x; return NaN; }
  if (kk === 4) { for (let x = 1; x <= 1000; x++) if (s.a * x + s.b > s.c * x + s.d) return x; return NaN; }
  if (kk === 5) return s.a * s.x0 + s.b;
  const d = s.b + (s.a - s.c) * s.x0;
  for (let x = 1; x <= 1000; x++) if (s.a * x + s.b === s.c * x + d) return kk === 1 ? x : s.a * x + s.b;
  return NaN;
};
S["mat-10-parabol-esitsizlik"] = (s) => {
  const kk = s.kurgu || 1, r2 = s.r1 + s.w, sg = kk === 2 ? -1 : 1, f = (x) => sg * (x - s.r1) * (x - r2);
  const tam = []; for (let x = -50; x <= 50; x++) tam.push(x);
  if (kk === 1) return tam.filter((x) => f(x) < 0).length;
  if (kk === 2) return tam.filter((x) => f(x) >= 0).length;
  const kok = tam.filter((x) => f(x) === 0);
  if (kk === 3) return kok[0] + kok[1];
  if (kk === 4) return kok[0] * kok[1];
  return tam.filter((x) => x >= -5 && x <= 5 && f(x) > 0).length;
};
module.exports = S;
