// Matematik · yüzlük tablo, çarpan ağacı, rafta kitap dizilişi (questions/matematik-9-yuzluk-carpan-raf.js) için bağımsız
// çözümler: tablodaki sayıları tek tek dolaşıp koşula uyanları sayarak ya da toplayarak; sayıyı deneme bölmesiyle asal
// çarpanlarına ayırıp bölenleri 1'den sayıya kadar tek tek deneyerek; kitapların bütün sıralamalarını kurup koşula
// uyanları sayarak.
"use strict";
const S = {};
S["mat-9-yuzluk-tablo"] = (s) => {
  const kk = s.kurgu || 1;
  let say = 0, top = 0;
  if (kk <= 3) for (let n = 1; n <= 100; n++) { const A = n % s.a === 0, B = n % s.b === 0; if ((kk === 1 && (A || B)) || (kk === 2 && A && !B) || (kk === 3 && !A && !B)) say++; }
  if (kk <= 3) return say;
  if (kk === 4) { for (let n = 1; n <= 10 * s.R; n++) if (n % s.a === 0) top += n; return top; }
  for (let n = 1; n <= 10 * s.R; n++) if ((n - 1) % 10 === s.c - 1) top += n; return top;
};
const N = (s) => 2 ** s.e2 * 3 ** s.e3 * 5 ** s.e5 * 7 ** s.e7;
const ayir = (n) => { const p = []; for (let d = 2; n > 1; ) { if (n % d === 0) { p.push(d); n /= d; } else d++; } return p; };
S["mat-9-carpan-agaci"] = (s) => {
  const kk = s.kurgu || 1, n = N(s), p = ayir(n);
  if (kk === 1) return p.reduce((a, b) => a * b, 1);
  if (kk === 2) return n / p[0] / p[1];
  if (kk === 3) { let say = 0; for (let d = 1; d <= n; d++) if (n % d === 0) say++; return say; }
  if (kk === 4) return p.reduce((a, b) => a + b, 0);
  for (let k = 1; k <= n; k++) { const r = Math.round(Math.sqrt(n * k)); if (r * r === n * k) return k; }
  return NaN;
};
const siralar = (d) => (d.length <= 1 ? [d] : d.flatMap((x, i) => siralar(d.filter((_, j) => j !== i)).map((r) => [x, ...r])));
S["mat-10-raf-dizilis"] = (s) => {
  const kk = s.kurgu || 1, kit = [...Array.from({ length: s.m }, (_, i) => "A" + (i + 1)), ...Array.from({ length: s.n }, (_, i) => "B" + (i + 1))];
  const hepsi = siralar(kit), A = (k) => k[0] === "A";
  const kos = [
    () => true,
    (r) => { const yer = r.map((k, i) => (A(k) ? i : -1)).filter((i) => i >= 0); return yer[yer.length - 1] - yer[0] === s.m - 1; },
    (r) => A(r[0]) && A(r[r.length - 1]),
    (r) => r.every((k, i) => i === 0 || !(A(k) && A(r[i - 1]))),
    (r) => r[(r.length - 1) / 2] === "A1",
  ][kk - 1];
  return hepsi.filter(kos).length;
};
module.exports = S;
