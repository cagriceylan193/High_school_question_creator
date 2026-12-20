// Matematik · Sayılar 4 (questions/matematik-sayilar4.js) için bağımsız çözümler:
// kuvvetleri BigInt ile tam hesaplar, sayıları yazıya döküp rakamlarını sayar, aralıkları tek tek dener.
"use strict";
const S = {};
const sonRakam = (b, n) => Number((BigInt(b) ** BigInt(n)) % 10n);
const say = (a, b, f) => { let c = 0; for (let i = a; i <= b; i++) if (f(i)) c++; return c; };
const tabanda = (n, t) => { const r = []; while (n > 0) { r.unshift(n % t); n = Math.floor(n / t); } return r; };
const tabandan = (dz, t) => dz.reduce((a, d) => a * t + d, 0);
const sirala = (dz) => dz.slice().sort((x, y) => x - y);
S["mat-tyt-son-rakam"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return sonRakam(2, s.n);
  if (k === 2) return sonRakam(3, s.n);
  if (k === 3) return sonRakam(7, s.n);
  if (k === 4) return Number((2n ** BigInt(s.n) + 3n ** BigInt(s.n)) % 10n);
  return sonRakam(8, s.n);
};
S["mat-tyt-sayi-tabani"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return tabandan([s.a, s.b, s.c, s.d], 2);
  if (k === 2) return tabandan([s.a, s.b], 5);
  if (k === 3) return Number(tabanda(s.N, 5).join(""));
  if (k === 4) return tabanda(s.N, 2).length;
  return tabandan([s.a, s.b], s.t) + tabandan([s.c, s.e], s.t);
};
S["mat-tyt-tam-kare"] = (s) => {
  const k = s.kurgu || 1;
  const kareMi = (v) => Number.isInteger(Math.sqrt(v));
  const kupMu = (v) => { const r = Math.round(Math.cbrt(v)); return r * r * r === v; };
  if (k === 1) { for (let m = 1; m < 1e5; m++) if (kareMi(s.n * m)) return m; return NaN; }
  if (k === 2) return say(s.A, s.B, kareMi);
  if (k === 3) { for (let m = 1; m < 1e5; m++) if (kupMu(s.n * m)) return m; return NaN; }
  if (k === 4) { let a = 0; while ((a + 1) * (a + 1) <= s.N) a++; return a; }
  return say(1, s.N, kareMi);
};
S["mat-tyt-mod-aritmetik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return Number((BigInt(s.a) * BigInt(s.b)) % BigInt(s.m));
  if (k === 2) return (s.a + s.b) % s.m;
  if (k === 3) return Number((3n ** BigInt(s.n)) % 5n);
  if (k === 4) { let h = s.h; for (let i = 0; i < s.n; i++) h = h === 23 ? 0 : h + 1; return h; }
  let renk = 0; for (let i = 1; i <= s.n; i++) renk = renk === s.p ? 1 : renk + 1; return renk;
};
S["mat-tyt-sayi-yazma"] = (s) => {
  const k = s.kurgu || 1;
  const enBuyuk = (dz) => Number(sirala(dz).reverse().join(""));
  const enKucuk = (dz) => { const z = sirala(dz); const i = z.findIndex((d) => d !== 0); const bas = z.splice(i, 1); return Number(bas.concat(z).join("")); };
  if (k === 1) return enBuyuk([s.a, s.b, s.c, s.d]) - enKucuk([s.a, s.b, s.c, s.d]);
  if (k === 2) return enBuyuk([s.a, s.b, s.c]) + enKucuk([s.a, s.b, s.c]);
  if (k === 3) return enKucuk([0, s.a, s.b, s.c]);
  if (k === 4) { for (let n = 10; n <= 99; n++) if (Math.floor(n / 10) + (n % 10) === s.s) return n; return NaN; }
  for (let n = 10; n <= 99; n++) if (Math.floor(n / 10) * (n % 10) === s.p) return n; return NaN;
};
S["mat-tyt-sayi-dogrusu"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return say(s.a + 1, s.b - 1, () => true);
  if (k === 2) { let d = 0; for (let x = s.a; x < s.b; x++) d++; return d; }
  if (k === 3) { for (let x = s.a; x <= s.b; x++) if (x - s.a === s.b - x) return x; return NaN; }
  if (k === 4) { let t = 0; for (let x = s.c - 50; x <= s.c + 50; x++) if (Math.abs(x - s.c) === s.d) t += x; return t; }
  return say(-100, 100, (x) => Math.abs(x) <= s.d);
};
S["mat-tyt-bolunebilme-2"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let A = 0; A <= 8; A++) if ((100 * s.p + 10 * A + s.q) % 9 === 0) return A; return NaN; }
  if (k === 2) { let t = 0; for (let A = 0; A <= 9; A++) if ((100 * s.p + 10 * A + s.q) % 3 === 0) t += A; return t; }
  if (k === 3) return say(0, 9, (A) => (100 * s.p + 10 * s.q + A) % 4 === 0);
  if (k === 4) return s.N % 11;
  return say(0, 9, (A) => (10 * s.p + A) % 6 === 0);
};
S["mat-tyt-sayarak-cozum"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let r = 0; for (let i = 1; i <= s.n; i++) r += String(i).length; return r; }
  if (k === 2) { let n = 0; for (let x = 0; x <= s.L; x += s.d) n++; return n; }
  if (k === 3) { let ip = 1, sure = 0; while (ip < s.n) { ip++; sure += s.t; } return sure; }
  if (k === 4) { let sn = 0; for (let kat = 1; kat < s.k; kat++) for (let b = 0; b < s.s; b++) sn += s.t; return sn; }
  let c = 0; for (let i = 1; i <= s.n; i++) for (const ch of String(i)) if (ch === String(s.D)) c++; return c;
};
module.exports = S;
