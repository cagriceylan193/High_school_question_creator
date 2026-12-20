// Matematik · Problemler 4 (questions/matematik-problemler4.js) için bağımsız çözümler:
// faizi yıl yıl / ay ay ekler, indirimleri adım adım uygular, bilinmeyenleri tam sayıları deneyerek bulur,
// tarifeleri dakika dakika ya da m³ m³ toplar.
"use strict";
const S = {};
const r6 = (v) => Math.round(v * 1e6) / 1e6;
const dene = (f, alt = -10000, ust = 100000) => { for (let x = alt; x <= ust; x++) if (f(x)) return x; return NaN; };
S["mat-tyt-basit-faiz"] = (s) => {
  const k = s.kurgu || 1;
  const faiz = (P, r, yil) => { let f = 0; for (let i = 0; i < yil; i++) f += (P * r) / 100; return f; };
  if (k === 1) return r6(faiz(s.P, s.r, s.t));
  if (k === 2) return r6(s.P + faiz(s.P, s.r, s.t));
  if (k === 3) return dene((r) => Math.abs(faiz(s.P, r, s.t) - s.F) < 1e-9, 1, 100);
  if (k === 4) return dene((t) => Math.abs(faiz(s.P, s.r, t) - s.F) < 1e-9, 1, 100);
  let f = 0; for (let i = 0; i < s.ay; i++) f += (s.P * s.r) / 100 / 12; return r6(f);
};
S["mat-tyt-indirim-zincir"] = (s) => {
  const k = s.kurgu || 1;
  const indir = (v, p) => v - (v * p) / 100;
  if (k === 1) return r6(indir(indir(s.P, s.a), s.b));
  if (k === 2) return r6(100 - indir(indir(100, s.a), s.b));
  if (k === 3) return r6(indir(s.P + (s.P * s.z) / 100, s.z));
  if (k === 4) return dene((P) => Math.abs(indir(P, s.a) - s.F) < 1e-9, 1, 100000);
  return r6(s.P + (s.P * s.k) / 100);
};
S["mat-tyt-ortalama-2"] = (s) => {
  const k = s.kurgu || 1;
  const ort = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
  if (k === 1) return r6(ort([...Array(s.n).fill(s.o), s.y]));
  if (k === 2) return dene((c) => Math.abs((s.n * s.o - c) / (s.n - 1) - (s.o + s.e)) < 1e-9, -1000, 1000);
  if (k === 3) return r6(ort([...Array(s.a).fill(s.p), ...Array(s.b).fill(s.q)]));
  if (k === 4) return dene((u) => Math.abs(ort([s.s1, s.s2, u]) - s.h) < 1e-9, -500, 500);
  return dene((a) => Math.abs(ort([...Array(s.k).keys()].map((i) => a + i)) - s.m) < 1e-9, -100, 200);
};
S["mat-tyt-oranli-paylasim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const pay = s.M / (s.a + s.b + s.c); return Math.max(s.a, s.b, s.c) * pay; }
  if (k === 2) { const kk = dene((v) => s.b * v - s.a * v === s.D, 1, 10000); return s.b * kk; }
  if (k === 3) { const kk = dene((v) => (s.a + s.b) * v === s.Y, 1, 10000); return s.a * kk; }
  if (k === 4) return (s.M * s.b) / (s.a + s.b);
  return dene((sek) => sek * s.b === s.Su * s.a, 0, 10000);
};
S["mat-tyt-sayi-problemi-2"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dene((x) => s.k * x + s.e === s.R);
  if (k === 2) { const a = dene((x) => x % 2 === 0 && x + (x + 2) + (x + 4) === s.S3); return a + 4; }
  if (k === 3) { for (let a = 0; a <= 1000; a++) for (let b = 0; b <= a; b++) if (a + b === s.Sm && a - b === s.F) return b; return NaN; }
  if (k === 4) { let kalan = s.N; kalan -= s.N / s.a; kalan -= kalan / s.b; return r6(kalan); }
  for (let koyun = 0; koyun <= s.H; koyun++) if (2 * (s.H - koyun) + 4 * koyun === s.A) return koyun; return NaN;
};
S["mat-tyt-olcek-birim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r6((s.h * s.n) / 100 / 1000);
  if (k === 2) return r6((s.g * 1000 * 100) / s.n);
  if (k === 3) return r6((s.v * 1000) / (60 * 60));
  if (k === 4) return r6(s.dk / 60);
  return r6((s.A * s.k * s.k) / (100 * 100));
};
S["mat-tyt-ucret-tarife"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let u = s.s; for (let d = 0; d < s.m; d++) u += s.b; return u; }
  if (k === 2) return dene((d) => s.s1 + s.b1 * d === s.s2 + s.b2 * d, 0, 10000);
  if (k === 3) { let u = 0; for (let m3 = 1; m3 <= s.q; m3++) u += m3 <= s.L ? s.p1 : s.p2; return u; }
  if (k === 4) return s.t * s.n - s.A;
  let u = 0; for (let saat = 1; saat <= s.h; saat++) u += saat === 1 ? s.f : s.s; return u;
};
S["mat-tyt-tablo-okuma"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const v = [s.a, s.b, s.c, s.d].sort((x, y) => x - y); return v[3] - v[0]; }
  if (k === 2) return [s.a, s.b, s.c].reduce((x, y) => x + y, 0);
  if (k === 3) return r6([s.a, s.b, s.c, s.d, s.e].reduce((x, y) => x + y, 0) / 5);
  if (k === 4) return r6((s.a * 100) / (s.a + s.b + s.c));
  return Math.abs(s.a1 + s.a2 - (s.b1 + s.b2));
};
module.exports = S;
