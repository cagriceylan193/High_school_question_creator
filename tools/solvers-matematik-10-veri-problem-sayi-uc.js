// Matematik · questions/matematik-10-veri-problem-sayi-uc.js için bağımsız çözümler: doğrular iki noktadan yeniden kurulur,
// tablolar tek tek sayılır, problem cevapları deneme/tarama ile, bölünebilme yargıları sayma ile bulunur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const ara = (lo, hi, fn, adim = 1) => { for (let i = 0; lo + i * adim <= hi + 1e-9; i++) if (fn(lo + i * adim)) return yuv(lo + i * adim); return NaN; };
const dogru = (x1, y1, x2, y2) => { const m = (y2 - y1) / (x2 - x1); return { m, f: (x) => y1 + m * (x - x1) }; };
const OFF = [[1, 1, -1, 1, -1, 1, -1, -1], [1, -1, -1, -1, 1, -1, -1, 1], [1, 1, 1, -1, 1, 1, -1, 1], [-1, 1, -1, 1, -1, -1, 1, -1], [1, 1, -1, 1, 1, -1, 1, 1]];
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const d = dogru(15, 15 * s.m + s.n, 35, 35 * s.m + s.n);
    return [() => d.m, () => yuv(d.f(s.X)), () => OFF[s.w - 1].reduce((t, o) => t + (o > 0 ? 1 : 0), 0), () => ara(0, 100, (x) => Math.abs(d.f(x) - (s.m * s.t + s.n)) < 1e-9)];
  }
  if (k === 2) {
    const U = s.U, a = U - s.c, b = 200 - 80 - a, ogr = [];
    const ekle = (g, u, n) => { for (let i = 0; i < n; i++) ogr.push({ g, u }); };
    ekle(9, 1, a); ekle(9, 0, b); ekle(10, 1, s.c); ekle(10, 0, 80 - s.c);
    const say = (fn) => ogr.filter(fn).length;
    return [() => yuv((100 * say((o) => o.g === 10 && o.u)) / say((o) => o.g === 10)), () => yuv((100 * say((o) => o.g === 10 && o.u)) / say((o) => o.u)), () => yuv((100 * say((o) => o.g === 9 && !o.u)) / ogr.length), () => yuv((say((o) => o.u) / ogr.length) * 200 * s.k)];
  }
  if (k === 3) {
    const d = dogru(2, s.e * (s.z - 2), 8, s.e * (s.z - 8));
    return [() => -d.m, () => yuv(d.f(s.yas)), () => ara(0, 40, (x) => Math.abs(d.f(x) - s.e * (s.z - s.q)) < 1e-9), () => ara(0, 60, (x) => Math.abs(d.f(x)) < 1e-9)];
  }
  if (k === 4) {
    const N9 = 10 * s.s9, N10 = 10 * s.s10;
    const s9 = () => ara(0, 50, (x) => Math.abs(x / 50 - N9 / (N9 + N10)) < 1e-12);
    const oran = () => (s.y9 + s.y10) / 50;
    return [s9, () => yuv(100 * oran()), () => yuv((N9 + N10) * oran()), () => yuv((N9 + N10) * (s.y10 / s.s10))];
  }
  const xs = [1, 2, 4, 5, 6, 6].map((t) => t + s.h), ys = [[-14, -10, -2, 4, 10, 12], [-12, -8, 4, -4, 8, 12], [-6, -10, 14, -2, -1, 5]][s.w - 1].map((t) => t + s.o);
  const ort = (a) => a.reduce((t, x) => t + x, 0) / a.length;
  return [() => yuv(ort(xs)), () => yuv(ort(ys)), () => yuv(ort(ys) + s.m * (s.X - ort(xs))), () => xs.filter((x, i) => x > ort(xs) && ys[i] > ort(ys)).length];
};
S["yazili-mat-10-veri-arastirma"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };

S["mat-10-problem-zor-uc"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let lo = 0, hi = s.v - 1e-6; for (let i = 0; i < 80; i++) { const c = (lo + hi) / 2; if (s.d / (s.v + c) + s.d / (s.v - c) > s.Tt) hi = c; else lo = c; } return yuv((lo + hi) / 2); }
  if (k === 2) { let en = -Infinity, fiyat = 0; for (let x = 0; x <= s.n / 2; x++) { const dolu = s.n - 2 * x, f = s.p + 50 * x, kar = dolu * f - dolu * s.g; if (kar > en) { en = kar; fiyat = f; } } return fiyat; }
  if (k === 3) { let en = 0; for (let v = 1; v <= 300; v++) if (v / s.a + (v * v) / s.b <= s.D + 1e-9) en = v; return en; }
  if (k === 4) return ara(1, 200, (x) => Math.abs(s.Tt * (1 / x - 1 / (x + s.g)) - 1) < 1e-9);
  let enAlan = 0; for (let a = 0; a <= s.W / 2; a += 0.5) enAlan = Math.max(enAlan, a * (s.W - 2 * a)); return yuv((enAlan * s.U * 100) / 1000);
};

const ebob = (a, b) => { let d = Math.min(a, b); while (a % d || b % d) d--; return d; };
const ekok = (a, b) => { let t = a; while (t % b) t += a; return t; };
S["mat-10-sayi-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const N = s.N, rakam = String(N).split("").map(Number).reduce((t, x) => t + x, 0);
    const b6 = N % 2 === 0 && rakam % 3 === 0, b11 = Number.isInteger(N / 11);
    return [s.s1 === 1 ? b6 : !b6, rakam % 9 === (N % 9 + 1 - s.s2) % 9, s.s3 === 1 ? b11 : !b11];
  }
  if (k === 2) {
    const a = s.g * s.m, b = s.g * s.n, ortak = [];
    for (let t = 0; t <= 720; t++) if (t % a === 0 && t % b === 0) ortak.push(t);
    return [(s.s1 === 1 ? s.E : a * b) === ekok(a, b), ortak.length === Math.floor(720 / s.E) + s.s2, ebob(a, b) === s.g + 1 - s.s3];
  }
  if (k === 3) {
    const g = ebob(s.a, s.b), say = (e) => { let n = 0; for (let x = 0; x < s.a; x += e) for (let y = 0; y < s.b; y += e) n++; return n; };
    return [g === (s.s1 === 1 ? s.g : 2 * s.g), say(g) === s.m * s.n + (1 - s.s2) * s.m, say(g / 2) === say(g) * (s.s3 === 1 ? 4 : 2)];
  }
  if (k === 4) {
    const n = s.q * s.d + s.r;
    return [(2 * n) % s.d === (2 * s.r + 1 - s.s1) % s.d, (n + s.d - s.r + 1 - s.s2) % s.d === 0, (n * n) % s.d === (s.r * s.r + 1 - s.s3) % s.d];
  }
  let dik = 0, asal = 0, kare = false;
  for (let i = 1; i <= s.N; i++) {
    if (s.N % i) continue;
    if (i <= s.N / i) dik++;
    if (i * i === s.N) kare = true;
    let p = i > 1; for (let j = 2; j * j <= i; j++) if (i % j === 0) p = false;
    if (p) asal += i;
  }
  return [dik === Math.floor((s.tau + 1) / 2) + 1 - s.s1, asal === (s.s2 === 1 ? 5 + 5 * s.c : 7 + 5 * s.c), s.s3 === 1 ? kare : !kare];
} };
module.exports = S;
