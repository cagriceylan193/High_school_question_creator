// Matematik · questions/matematik-11-log-ozellik.js için bağımsız çözümler: büyük tam sayılarla basamak sayılır,
// noktalar, bölenler ve tam sayılar tek tek sayılır, logaritmalar ikiye bölmeyle kök olarak bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const coz = (b, x) => { let lo = -60, hi = 60; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (b ** m < x) lo = m; else hi = m; } return (lo + hi) / 2; };
const basamak = (x, taban = 10) => BigInt(x).toString(taban).length;
const alan = (l) => Math.abs(l.reduce((a, p, i) => { const q = l[(i + 1) % l.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// sayıyı 2, 3 ve 5 çarpanlarına ayırıp logaritmasını verilen asal logaritmalardan toplar
const asal = (n, L) => { let t = 0; for (const p of Object.keys(L).map(Number)) while (n % p === 0) { t += L[p]; n /= p; } if (n !== 1) throw new Error("çarpan " + n); return t; };

S["mat-11-log-ozellik-kolay"] = (s) => {
  if (s.kurgu === 1) { // ax + b doğrusu: x = 0 ve x = 1 için çarpanların logaritmaları toplanır
    const d = (x) => asal(s.M, { 2: x }) - asal(s.N, { 5: 1 - x });
    return (d(1) - d(0)) - d(0);
  }
  if (s.kurgu === 2) { // x = 0 ve x = 1 için u·x + v: c = b^x alınır
    const d = (x) => (s.m * x + coz(s.b, s.b ** s.n)) / coz(s.b, s.b ** s.k);
    return yuv(d(1) - d(0) + d(0), 10);
  }
  if (s.kurgu === 3) return [s.i, s.j].reduce((k, e) => k - s.c * 10 ** e, s.c * 10 ** 3);
  if (s.kurgu === 4) { // log değerlerine uyan sayıları büyük tam sayı olarak kurup çarp
    const kur = (l) => BigInt(Math.round(10 ** (l - Math.floor(l)) * 1e6)) * 10n ** BigInt(Math.floor(l));
    return basamak(kur(s.la) * kur(s.lb)) - 12;
  }
  return yuv(coz(s.b, s.b ** s.m * Math.pow(s.b ** s.k, 1 / s.n)), 10);
};

S["mat-11-log-ozellik-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(10 ** (s.r + s.s * s.p * Math.log10(s.b)), 2);
  if (s.kurgu === 2) return basamak(2n ** BigInt(s.n));
  if (s.kurgu === 3) { for (let t = 0; t <= 1000; t++) if (s.i + (s.m * t) / s.T >= s.J - 1e-9) return t; return -1; }
  if (s.kurgu === 4) { let say = 0; for (let k = -5; k < 40; k++) if (s.b ** k > s.M && 2 ** k < s.N) say++; return say; }
  // a = 3 alınıp b = a^y için verilen eşitliği sağlayan y ikiye bölmeyle aranır
  const f = (y) => { const a = 3, b = a ** y; return Math.log(a ** s.r * b ** s.q) / Math.log(a ** s.p * b ** s.s) - s.U / s.W; };
  let lo = 1e-6, hi = 12; const artan = f(hi) > f(lo);
  for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if ((f(m) > 0) === artan) hi = m; else lo = m; }
  return yuv(lo, 10);
};

S["mat-11-log-ozellik-zor"] = (s) => {
  if (s.kurgu === 1) return Number(String(BigInt(s.b) ** BigInt(s.n))[0]);
  if (s.kurgu === 2) { let say = 0; for (let t = 1; t <= s.N; t++) for (let y = 0; s.b ** y <= t; y++) say++; return say; }
  if (s.kurgu === 3) { // x^k sayısı D basamaklı olan x'leri dene
    const sonuc = new Set();
    const ilk = Math.floor(10 ** ((s.D - 1) / s.k)) - 2, son = Math.ceil(10 ** (s.D / s.k)) + 2;
    const adim = Math.max(1, Math.floor((son - ilk) / 4000));
    const bak = (x) => { if (x >= 1 && basamak(BigInt(x) ** BigInt(s.k)) === s.D) sonuc.add(basamak(BigInt(x) ** BigInt(s.m))); };
    for (let x = ilk; x <= son; x += adim) bak(x);
    for (let x = ilk; x < ilk + 8; x++) bak(x);
    for (let x = son - 8; x <= son; x++) bak(x);
    return sonuc.size === 1 ? [...sonuc][0] : -1;
  }
  if (s.kurgu === 4) { let t = 0; for (let d = 2; d <= s.N; d++) if (s.N % d === 0) t += 1 / coz(d, s.N); return yuv(t, 4); }
  const f = (t) => s.b ** t + s.c, A = [0, f(0)], B = [s.p, f(s.p)], ters = (P) => [P[1], P[0]];
  return yuv(alan([A, B, ters(B), ters(A)]), 4);
};

const YAZILI = [
  [(s) => yuv(asalLog(s.p) + asalLog(s.q), 3), (s) => yuv(2 * asalLog(s.p) - asalLog(s.q), 3), (s) => basamak(BigInt(s.q) ** BigInt(s.m))],
  [(s) => { let k = 0; while (s.b ** (k + 1) < s.N) k++; return k; }, (s) => { let x = 1; while (!(x > s.c ** s.k)) x++; return x; }, (s) => { const l = []; for (let x = 1; x < s.d ** (s.m + 1) + 5; x++) if (x >= s.d ** s.m && x < s.d ** (s.m + 1)) l.push(x); return l[0] + l[l.length - 1]; }],
  [(s) => basamak(s.N, 2), (s) => parseInt("1".repeat(s.k), 2), (s) => { let n = 0; for (let x = 1; x < s.d ** s.e + 5; x++) if (x.toString(s.d).length === s.e) n++; return n; }],
  [(s) => Math.round(10 ** (Math.log10(s.a) + Math.log10(s.b))), (s) => Math.round(10 ** (Math.log10(s.d) - Math.log10(s.a))), (s) => yuv(s.R * asalLog(s.a), 3)],
  [(s) => yuv(s.b ** (coz(s.b, s.c) + s.m), 3), (s) => yuv((s.b ** s.m) ** coz(s.b, s.c), 3), (s) => yuv(s.b ** (s.n - coz(s.b, s.c)), 2)],
];
// tablo değerleri: üç ondalığa yuvarlanmış logaritmalar (bileşik sayılar asal çarpanlardan)
function asalLog(n) { const T = {}; for (const p of [2, 3, 5, 7, 11, 13]) T[p] = yuv(Math.log10(p), 3); return asal(n, T); }
S["yazili-mat-11-log-ozellik"] = { parts: Object.fromEntries([0, 1, 2].map((j) => [j, (s) => YAZILI[s.kurgu - 1][j](s)])) };
module.exports = S;
