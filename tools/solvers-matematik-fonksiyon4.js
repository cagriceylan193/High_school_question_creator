// Matematik · AYT fonksiyonlar, üstel ve logaritmik denklemler (questions/matematik-fonksiyon4.js) için bağımsız çözümler:
// tam sayılar tek tek denenerek tanım ve çözüm kümeleri sayılır, görüntü kümesi fonksiyonun ince taranmasıyla,
// üstel denklemler kökler taranarak bulunur.
"use strict";
const S = {};
const say = (kosul, a = -300, b = 300) => { let n = 0; for (let x = a; x <= b; x++) if (kosul(x)) n++; return n; };
const tanimli = (f) => (x) => { const v = f(x); return Number.isFinite(v) && !Number.isNaN(v); };
const kokler = (f, a, b) => { const o = []; for (let x = a; x <= b; x += 0.5) if (Math.abs(f(x)) < 1e-9) o.push(x); return o; };

S["mat-ayt-tanim-kumesi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return say(tanimli((x) => Math.sqrt(x - s.a) + Math.sqrt(s.b - x)));
  if (k === 2) return say(tanimli((x) => Math.log10(x - s.a) + Math.log10(s.b - x)));
  if (k === 3) { const yok = []; for (let x = -50; x <= 50; x++) if (x * x - s.K2 === 0) yok.push(x); return yok.reduce((t, v) => t + v, 0) + 2 * Math.max(...yok) + s.c; }
  if (k === 4) return say((x) => x !== s.b && (x - s.a) / (s.b - x) >= 0);
  return say((x) => !(x * x - s.K2 >= 0));
};
S["mat-ayt-goruntu-kumesi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => s.m * x + s.c; let lo = Infinity, hi = -Infinity; for (let x = s.a; x <= s.b + 1e-9; x += 0.001) { lo = Math.min(lo, f(x)); hi = Math.max(hi, f(x)); } return say((y) => y >= Math.round(lo) && y <= Math.round(hi)); }
  if (k === 2) { let hi = -Infinity; for (let x = -s.a; x <= s.b + 1e-9; x += 0.001) hi = Math.max(hi, x * x); return Math.round(hi); }
  if (k === 3) { let lo = Infinity; for (let x = -30; x <= 30; x += 0.001) lo = Math.min(lo, s.k * Math.abs(x - s.a) + s.c); return Math.round(lo); }
  if (k === 4) { // büyük x'te f'nin yaklaştığı ama ulaşmadığı değer
    const f = (x) => (s.a * x + s.b) / (x + s.c); return Math.round(f(1e9)); }
  let hi = -Infinity; for (let x = -30; x <= 30; x += 0.001) hi = Math.max(hi, -x * x + s.B * x + s.C); return Math.round(hi);
};
S["mat-ayt-log-esitsizlik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return say((x) => x - s.a > 0 && Math.log2(x - s.a) < s.k - 1e-12);
  if (k === 2) return say((x) => x > 0 && Math.log(x) / Math.log(1 / 3) > -s.k + 1e-12, -10, 1000);
  if (k === 3) return say((x) => x > 0 && Math.log(x * (x + s.c)) / Math.log(s.M) <= 1 + 1e-12);
  if (k === 4) return say((x) => x - s.a > 0 && Math.log2(x - s.a) > 1e-12 && Math.log2(x - s.a) < s.k - 1e-12);
  for (let x = -300; x <= 300; x++) if (x - s.a > 0 && Math.log(x - s.a) / Math.log(3) > s.k + 1e-12) return x; return NaN;
};
S["mat-ayt-ustel-denklem-2"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kokler((x) => 4 ** x - s.P * 2 ** x + s.Q, -10, 10).reduce((t, v) => t + v, 0);
  if (k === 2) return kokler((x) => 2 ** (x + s.j) + 2 ** x - s.R, -10, 20)[0];
  if (k === 3) return kokler((x) => Math.log(9 ** x) - Math.log(27 ** (x - s.a)), -10, 40)[0];
  if (k === 4) return Math.max(...kokler((x) => 9 ** x - s.P * 3 ** x + s.Q, -10, 10));
  return Math.max(...kokler((x) => 2 ** x + 2 ** (s.k - x) - s.P, -10, 10));
};
module.exports = S;
