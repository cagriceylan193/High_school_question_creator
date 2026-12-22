// Matematik · 9. sınıf boyalı küpler ve şerit modeli (questions/matematik-9-kup-serit.js) için bağımsız çözümler:
// birim küpleri tek tek gezip her birinin kaç boyalı yüzü olduğunu sayarak ve şerit modelini birim parça değerinden kurarak.
"use strict";
const S = {};
// a × b × c cisimde her birim küpün boyalı yüz sayısı; ust: üst yüz boyalı mı
const yuzSay = (a, b, c, ust, kosul) => {
  let n = 0;
  for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) for (let k = 0; k < c; k++) {
    let y = 0;
    if (i === 0) y++; if (i === a - 1) y++;
    if (j === 0) y++; if (j === b - 1) y++;
    if (k === 0) y++; if (ust && k === c - 1) y++;
    if (kosul(y)) n++;
  }
  return n;
};
S["mat-9-boyali-kup"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuzSay(s.n, s.n, s.n, true, (y) => y === 2);
  if (kk === 2) return yuzSay(s.n, s.n, s.n, true, (y) => y === 1);
  if (kk === 3) return yuzSay(s.n, s.n, s.n, true, (y) => y === 0);
  if (kk === 4) return yuzSay(s.a, s.b, s.c, true, (y) => y === 0);
  return yuzSay(s.n, s.n, s.n, false, (y) => y === 0);
};
S["mat-9-serit-model"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const parca = s.t / (s.p + s.q); return s.p * parca; }
  if (kk === 2) { const parca = s.t / (s.p - s.q); return (s.p + s.q) * parca; }
  if (kk === 3) { const parca = s.t / (s.p + s.q + s.r); return s.q * parca; }
  if (kk === 4) { // başlangıcı deneyerek bul
    for (let b = 1; b <= 100000; b++) { const k1 = b - (b * s.u) / 5, k2 = k1 - k1 / 3; if (Math.abs(k2 - s.l) < 1e-9) return b; }
    return NaN;
  }
  const ece = s.p * s.k, can = s.q * s.k; return (ece - can) / 2;
};
module.exports = S;
