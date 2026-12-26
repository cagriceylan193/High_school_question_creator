// Matematik · bölen, EBOB-EKOK ve kontrol basamağı (questions/matematik-10-bolen-obeb-rakam.js) için bağımsız çözümler:
// bölenler tek tek sayılır, ortak katlar adım adım aranır, rakamlar denenir.
"use strict";
const S = {};
const bolen = (n) => { const a = []; for (let d = 1; d <= n; d++) if (n % d === 0) a.push(d); return a; };
const kare = (n) => Number.isInteger(Math.sqrt(n));
const kat = (...a) => { for (let m = 1; ; m++) if (a.every((x) => m % x === 0)) return m; };
const ortak = (...a) => { for (let d = Math.min(...a); d >= 1; d--) if (a.every((x) => x % d === 0)) return d; };

S["mat-10-bolen-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return bolen(s.A).filter((p) => p >= s.m && s.A / p >= s.m && p <= s.A / p).length;
  if (k === 2) { let t = 1; while (!kare(s.N * t)) t++; return bolen(s.N * t).length; }
  if (k === 3) { for (let n = 1; n <= 20; n++) { const N = 2 ** s.a * s.p ** n; if (bolen(N).length === s.D) return N; } return NaN; }
  if (k === 4) return bolen(s.N).filter(kare).length;
  let n = 0;
  for (let sira = 2; sira <= s.N; sira++) if (s.N % sira === 0 && (s.N / sira) % s.m === 0) n++;
  return n;
};
S["mat-10-ebob-ekok-duzenek"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let t = 1; while ((t * s.p) % s.q || (t * s.p) % s.r) t++; return t; }
  if (k === 2) { const g = ortak(s.a, s.b, s.c); let n = 0; for (let x = 0; x < s.a; x += g) for (let y = 0; y < s.b; y += g) for (let z = 0; z < s.c; z += g) n++; return n; }
  if (k === 3) { for (let t = (12 - s.H) * 60 + 1; ; t++) if (t % s.a === 0 && t % s.b === 0) return t - (12 - s.H) * 60; }
  if (k === 4) { for (let b = 1; b <= 2000; b++) if (ortak(s.a, b) === s.g && kat(s.a, b) === s.L) return b - s.a; return NaN; }
  const g = ortak(s.a, s.b, s.c);
  let n = 0;
  for (let t = 0; t < s.a + s.b + s.c; t += g) n++;
  return n * s.fiyat;
};
const RK = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
S["mat-10-kontrol-basamagi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const w = [3, 1, 3, 1, 3, 1]; return RK.find((a) => ([s.p, s.q, a, s.r, s.s, s.t].reduce((t, d, i) => t + d * w[i], s.k)) % 10 === 0); }
  if (k === 2) return RK.filter((a) => Number("" + s.p + s.q + a + s.r) % 7 === s.k).reduce((t, a) => t + a, 0);
  if (k === 3) return RK.find((a) => Number("" + s.p + s.q + a + s.r + s.s) % 11 === 0);
  if (k === 4) { const set = new Set(); for (const a of RK) for (const b of RK) if (Number("" + s.p + a + s.q + b) % 36 === 0) set.add(a); return [...set].reduce((t, a) => t + a, 0); }
  const c = [s.c1, s.c2, s.c3, s.c4, s.c5];
  let en = 0;
  c.forEach((a, i) => c.forEach((b, j) => c.forEach((d, l) => { const n = 100 * a + 10 * b + d; if (i !== j && j !== l && i !== l && n % 3 === 0) en = Math.max(en, n); })));
  return en;
};
module.exports = S;
