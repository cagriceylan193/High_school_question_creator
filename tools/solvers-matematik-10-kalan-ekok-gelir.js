// Matematik · 10. sınıf kalan, EKOK ile buluşma ve karesel gelir modelleri
// (questions/matematik-10-kalan-ekok-gelir.js) için bağımsız çözümler: günleri, saatleri ve boncukları tek tek
// ilerleterek, kuvvetin birler basamağını tekrarlı çarpımla, ortak anı dakika dakika ilerleyerek, karesel modelleri
// tarayarak bulur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const ilkOrtak = (L) => { for (let t = 1; t <= 100000; t++) if (L.every((p) => t % p === 0)) return t; return NaN; };
S["mat-10-kalan-takvim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let g = s.d; for (let i = 0; i < s.N; i++) g = g === 7 ? 1 : g + 1; return g; }
  if (kk === 2) { let h = s.h; for (let i = 0; i < s.N; i++) h = (h + 1) % 24; return h; }
  if (kk === 3) { const desen = ["KMB", "KKMB", "KKMBB", "KKKMBB"][s.j - 1]; let c = 0; for (let i = 0; i < s.N; i++) if (desen[i % desen.length] === "K") c++; return c; }
  if (kk === 4) { let v = 1; for (let i = 0; i < s.n; i++) v = (v * s.t) % 10; return v; }
  return Number((BigInt(s.A) * BigInt(s.B) + BigInt(s.c)) % BigInt(s.m));
};
S["mat-10-ekok-bulusma"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return ilkOrtak([s.p, s.q]);
  if (kk === 2) return ilkOrtak([s.p, s.q, s.r]);
  if (kk === 3) { for (let n = s.k * ilkOrtak([s.p, s.q]); n < (s.k + 1) * ilkOrtak([s.p, s.q]) + 1; n++) if (n % s.p === 1 % s.p && n % s.q === 1 % s.q && n > 20 && n < 100) return n; return NaN; }
  if (kk === 4) { let dis = 0, tur = 0; do { dis += s.p; tur++; } while (dis % s.q !== 0); return tur; }
  return ilkOrtak([s.p, s.q]) / s.p;
};
S["mat-10-parabol-gelir"] = (s) => {
  const kk = s.kurgu || 1;
  const enIyi = (f, a, b) => { let bx = a, by = -Infinity; for (let i = 0; i <= 200000; i++) { const x = a + ((b - a) * i) / 200000, y = f(x); if (y > by) { by = y; bx = x; } } return [bx, by]; };
  if (kk === 1) return yuv(enIyi((x) => x * (s.a - s.b * x), 0, s.a / s.b)[0]);
  if (kk === 2) return yuv(enIyi((x) => x * (s.a - s.b * x), 0, s.a / s.b)[1]);
  if (kk === 3) return yuv(enIyi((x) => x * (s.S - x), 0, s.S)[1]);
  if (kk === 4) { for (let x = 100; x >= -100; x--) if (-((x - s.h) ** 2) + s.r * s.r === 0) return x; return NaN; }
  for (let n = 0; n <= 1000; n++) if (n * (s.c - n) === s.V) return n; return NaN;
};
module.exports = S;
