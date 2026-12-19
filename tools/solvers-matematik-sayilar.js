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
module.exports = S;
