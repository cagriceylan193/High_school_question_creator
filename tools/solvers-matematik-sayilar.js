// Matematik · EBOB/EKOK ailesi (questions/matematik-sayilar.js) için bağımsız çözümler.
// Şablonun formüllerini (gcd/lcm, EBOB·EKOK = a·b) kullanmaz: sayıları tek tek deneyerek (kaba kuvvetle) bulur.
"use strict";

// En küçük pozitif ortak kat: 1, 2, 3, … diye dener
function ortakKat(...xs) {
  for (let k = 1; k < 1e7; k++) if (xs.every((x) => k % x === 0)) return k;
  return NaN;
}
// En büyük ortak bölen: büyükten küçüğe dener
function ortakBolen(...xs) {
  for (let k = Math.min(...xs); k >= 1; k--) if (xs.every((x) => x % k === 0)) return k;
  return NaN;
}

const S = {};
S["mat-tyt-ebob-ekok-dogrudan"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 4) return ortakKat(s.a, s.b);
  if (k === 2 || k === 5) return ortakBolen(s.a, s.b);
  // k3: en büyük kare fayansla döşeme → fayans sayısı (kenarları tek tek sayarak)
  const t = ortakBolen(s.a, s.b);
  let say = 0;
  for (let x = 0; x < s.a; x += t) for (let y = 0; y < s.b; y += t) say++;
  return say;
};
S["mat-tyt-ebob-ekok-kalan"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let n = s.r + 1; ; n++) if (n % s.a === s.r && n % s.b === s.r) return n; }
  if (k === 2) { for (let n = 1; ; n++) if ((n + s.r) % s.a === 0 && (n + s.r) % s.b === 0) return n; }
  if (k === 3) {
    // diğer sayı y: EBOB(a, y) = g ve EKOK(a, y) = L olan y'yi dene
    for (let y = 1; y <= s.L; y++) if (ortakBolen(s.a, y) === s.g && ortakKat(s.a, y) === s.L) return y;
    return NaN;
  }
  if (k === 4) {
    // köşelerde fidan; aralık her iki kenarı da bölen en büyük sayı; çevre boyunca fidanları say
    const d = ortakBolen(s.a, s.b);
    let say = 0;
    for (let x = 0; x < 2 * (s.a + s.b); x += d) say++;
    return say;
  }
  // k5: saniye saniye ilerle, ikisi de başlangıç çizgisindeyse dur
  for (let t = 1; ; t++) if (t % s.a === 0 && t % s.b === 0) return t / s.a;
};
S["mat-tyt-ebob-ekok-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let n = 100; n <= 999; n++) if (n % s.a === s.r && n % s.b === s.r && n % s.c === s.r) return n; return NaN; }
  if (k === 2) { const t = ortakBolen(s.a, s.b); return (s.a / t) * (s.b / t) * s.f; }
  if (k === 3) { const e = ortakKat(s.a, s.b, s.c); return (e / s.a) * (e / s.b) * (e / s.c); }
  if (k === 4) {
    let say = 0;
    for (let t = 1; t <= s.M * 60; t++) if (t % s.a === 0 && t % s.b === 0 && t % s.c === 0) say++;
    return say;
  }
  const v = ortakBolen(s.a, s.b, s.c);
  return s.a / v + s.b / v + s.c / v;
};

// Bölünebilme: a rakamını 0…9 tek tek dener, sayıyı gerçekten kurup böler
const sayi = (...ds) => Number(ds.join(""));
S["mat-tyt-bolunebilme-rakam"] = (s) => {
  const k = s.kurgu || 1, A = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  if (k === 1) return A.filter((a) => sayi(s.p, a, s.q, s.r) % 9 === 0)[0];
  if (k === 2) return Math.max(...A.filter((a) => sayi(s.p, s.q, a, s.r) % 3 === 0));
  if (k === 3) return A.filter((a) => sayi(s.p, s.q, a, s.r) % 4 === 0).reduce((x, y) => x + y, 0);
  if (k === 4) return sayi(s.p, s.q, s.r, s.s) % 9;
  let say = 0;
  for (const a of A) for (const b of A) {
    const n = sayi(s.p, a, b);
    if (new Set([s.p, a, b]).size === 3 && n % 10 === 0 && n % 3 === 0) say++;
  }
  return say;
};

// Asal çarpan soruları: bölenleri tek tek sayarak, k'yı deneyerek, faktöriyelin sondaki sıfırlarını BigInt ile
const tamKare = (n) => Number.isInteger(Math.sqrt(n));
const asalMi = (p) => { if (p < 2) return false; for (let i = 2; i * i <= p; i++) if (p % i === 0) return false; return true; };
S["mat-tyt-asal-carpan-bolen"] = (s) => {
  const k = s.kurgu || 1;
  const bolenler = []; for (let d = 1; d <= s.n; d++) if (s.n % d === 0) bolenler.push(d);
  if (k === 1) return bolenler.length;
  if (k === 2) return bolenler.filter((d) => d % 2 === 0).length;
  if (k === 3) { for (let c = 1; ; c++) if (tamKare(s.n * c)) return c; }
  if (k === 4) return bolenler.filter(asalMi).reduce((a, b) => a + b, 0);
  let f = 1n; for (let i = 2n; i <= BigInt(s.m); i++) f *= i;
  let z = 0; while (f % 10n === 0n) { f /= 10n; z++; }
  return z;
};
// Basamak analizi: rakamları deneyerek sayıyı gerçekten kurar
S["mat-tyt-basamak-analizi"] = (s) => {
  const k = s.kurgu || 1;
  for (let A = 0; A <= 9; A++) for (let B = 0; B <= 9; B++) for (let C = 0; C <= 9; C++) {
    if (k === 1 && C === 0 && A > 0 && B > 0 && sayi(A, B) - sayi(B, A) === s.D) return A - B;
    if (k === 2 && C === 0 && A > 0 && B > 0 && A === s.A && sayi(A, B) + sayi(B, A) === s.S) return A + B;
    if (k === 3 && A > 0 && C > 0 && B === 0 && sayi(A, B, C) - sayi(C, B, A) === s.D) return A - C;
    if (k === 4 && C === 0 && A > 0 && A + B === s.s && A - B === s.d) return sayi(A, B);
  }
  for (let n = 10; n <= 99; n++) if (Number(String(n) + "0") - n === s.N) return n;
  return NaN;
};
// Üslü sayılar: üssü deneyerek (2ⁿ, 3ⁿ… gerçekten hesaplanır)
const usBul = (t, deger) => { for (let n = 0; n <= 60; n++) if (Math.pow(t, n) === deger) return n; return NaN; };
S["mat-tyt-uslu-sayilar"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return usBul(2, Math.pow(2, s.a) * Math.pow(4, s.b));
  if (k === 2) return usBul(3, Math.pow(Math.pow(3, s.a), s.b) / Math.pow(3, s.c));
  if (k === 3) { let t = 0; for (let i = 0; i < s.t; i++) t += Math.pow(s.t, s.a); return usBul(s.t, t); }
  if (k === 4) { let say = Math.pow(2, s.b); for (let dk = s.s; dk <= s.h * 60; dk += s.s) say *= 2; return usBul(2, say); }
  return usBul(10, (s.V * 1000) / s.m);
};
// Köklü sayılar: kök dışına çıkacak en büyük tam kareyi deneyerek bulur, değeri sayı olarak döner (x'ten bağımsız)
const kokSade = (n) => { let d = 1; for (let k = 1; k * k <= n; k++) if (n % (k * k) === 0) d = k; return d * Math.sqrt(n / (d * d)); };
S["mat-tyt-koklu-sayilar"] = {
  ifade: (s) => () => {
    const k = s.kurgu || 1;
    if (k === 1) return kokSade(s.n);
    if (k === 2) return kokSade(s.P) + kokSade(s.Q);
    if (k === 3) return kokSade(s.A) * kokSade(s.B);
    if (k === 4) return kokSade(s.S);
    return (Math.sqrt(s.m) + s.k) * (Math.sqrt(s.m) - s.k);
  },
};
module.exports = S;
