// Matematik 9 · tolerans, Pisagor-benzerlik cisimleri, algoritma (questions/matematik-9-mutlak-kati-acik.js) için
// bağımsız çözümler: aralıklar onda bir adımlarla taranır, cisim yüzeyleri köşe koordinatlarından ölçülür,
// algoritmalar adım adım çalıştırılır.
"use strict";
const S = {};
const y4 = (v) => Math.round(v * 1e4) / 1e4;
const tara = (lo, hi, kosul) => { const l = []; for (let i = lo; i <= hi; i++) if (kosul(i)) l.push(i); return l; };
const d4 = (v) => (v === undefined ? undefined : y4(v));
const parts = (f) => ({ parts: { 0: (s) => d4(f(s)[0]()), 1: (s) => d4(f(s)[1]()), 2: (s) => d4(f(s)[2]()), 3: (s) => d4(f(s)[3]()) } });

S["yazili-mat-9-mutlak-tolerans"] = parts((s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const uygun = tara(0, 1000, (x) => Math.abs(x - 10 * s.h) <= s.t), olcum = [s.e1, s.e2, s.e3, s.e4, s.e5].map((e) => 10 * s.h + e);
    return [() => uygun[uygun.length - 1] / 10, () => uygun[0] / 10, () => olcum.filter((o) => uygun.includes(o)).length, () => Math.max(...olcum.map((o) => Math.abs(o - 10 * s.h))) / 10];
  }
  if (k === 2) {
    const uygun = tara(-40, 40, (x) => x >= s.lo && x <= s.hi), orta = uygun.reduce((a, b) => a + b, 0) / uygun.length, o = [s.k1, s.k2, s.k3, s.k4, s.k5].map((v) => s.a + v);
    return [() => orta, () => (uygun.length - 1) / 2, () => o.filter((v) => !uygun.includes(v)).length, () => Math.max(...o.map((v) => Math.abs(v - orta)))];
  }
  if (k === 3) {
    const x = tara(-10000, 10000, () => true).map((i) => i / 100);
    const bul = (kos) => x.filter(kos)[0];
    return [() => Math.abs(s.q - s.p), () => bul((v) => Math.abs(Math.abs(v - s.p) - Math.abs(v - s.q)) < 1e-9), () => bul((v) => v >= s.p && v <= s.q && Math.abs(Math.abs(v - s.p) - 2 * Math.abs(v - s.q)) < 1e-9), () => bul((v) => v > s.q && Math.abs(Math.abs(v - s.p) - 2 * Math.abs(v - s.q)) < 1e-9)];
  }
  if (k === 4) {
    const bir = tara(0, 200, (x) => Math.abs(x - s.r1) <= s.e), iki = tara(0, 200, (x) => Math.abs(x - s.r2) <= s.e2), ort = bir.filter((x) => iki.includes(x));
    return [() => Math.max(...bir) / 10, () => Math.min(...ort) / 10, () => (ort.length - 1) / 10, () => { let t = 0; for (let i = 0; i < s.n; i++) t += Math.max(...bir); return t / 10; }];
  }
  const c = tara(1, 1000, (x) => Math.abs(x - s.g1) === Math.abs(x - s.g2))[0], hata = [s.g1, s.g2, s.g3, s.g4].map((g) => Math.abs(g - c));
  return [() => c, () => hata[0], () => Math.min(...hata), () => 100 - s.k * hata[2]];
});

// yüzey alanı: çokgen yüzlerin 3B köşelerinden (üçgenlere bölerek)
const cap = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const fark = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const yuz = (p) => { let t = 0; for (let i = 1; i + 1 < p.length; i++) t += Math.hypot(...cap(fark(p[i], p[0]), fark(p[i + 1], p[0]))) / 2; return t; };
const uz = (a, b) => Math.hypot(...fark(a, b));

S["mat-9-pisagor-uzay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let t = 0; for (let i = 0; i < s.n; i++) t += Math.hypot(s.a, s.b); return y4(t + s.e + s.e); }
  if (k === 2) {
    const p = 3 * s.k, q = 4 * s.k, taban = [[0, 0], [s.w - p, 0], [s.w, q], [s.w, s.d], [0, s.d]];
    const alt = taban.map(([x, y]) => [x, y, 0]), ust = taban.map(([x, y]) => [x, y, s.h]);
    let t = yuz(alt) + yuz(ust);
    for (let i = 0; i < 5; i++) t += yuz([alt[i], alt[(i + 1) % 5], ust[(i + 1) % 5], ust[i]]);
    return y4(t);
  }
  if (k === 3) { const w = 2 * s.k, c = [[0, 0, 0], [w, 0, 0], [w, w, 0], [0, w, 0]], T = [s.k, s.k, s.hh]; return y4(c.reduce((t, p, i) => t + yuz([p, c[(i + 1) % 4], T]), 0)); }
  if (k === 4) {
    const alt = [[-s.A, -s.A, 0], [s.A, -s.A, 0], [s.A, s.A, 0], [-s.A, s.A, 0]], ust = [[-s.B, -s.B, s.hh], [s.B, -s.B, s.hh], [s.B, s.B, s.hh], [-s.B, s.B, s.hh]];
    return y4(alt.reduce((t, p, i) => t + yuz([p, alt[(i + 1) % 4], ust[(i + 1) % 4], ust[i]]), 0));
  }
  const kenar = [s.R, 0, 0], oran = (s.H * s.j) / s.n / s.H, kesim = [s.R * oran, 0, s.H - s.H * oran];
  return y4(uz(kesim, kenar));
};

S["yazili-mat-9-algoritma"] = parts((s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const kos = (n) => { let S0 = 0, i = 1; do { S0 += i % s.d === 0 ? 2 * i : i; i++; } while (!(i > n)); return [S0, i]; };
    return [() => kos(s.n)[1], () => kos(s.n)[0], () => kos(s.n + s.d)[0], () => undefined];
  }
  if (k === 2) {
    let x = 0, y = 0, yon = 0, yol = 0, don = 0;
    const ileri = (m) => { x += m * [0, 1, 0, -1][yon]; y += m * [1, 0, -1, 0][yon]; yol += m; }, cevir = (d) => { yon = (yon + d + 4) % 4; don++; };
    for (let i = 0; i < s.n; i++) { ileri(s.a); cevir(1); ileri(s.b); cevir(-1); }
    return [() => yol, () => y, () => Math.hypot(x, y), () => don];
  }
  if (k === 3) {
    const l = [s.a1, s.a2, s.a3, s.a4, s.a5];
    if (l.slice().sort().join("") !== "12345") return [0, 1, 2, 3].map(() => () => NaN);
    let ilk = 0, dorduncu, top = 0, kars = 0;
    for (let g = 0; g < 4; g++) { for (let i = 0; i < 4 - g; i++) { kars++; if (l[i] > l[i + 1]) { [l[i], l[i + 1]] = [l[i + 1], l[i]]; top++; if (!g) ilk++; } } if (!g) dorduncu = l[3]; }
    return [() => ilk, () => dorduncu, () => top, () => kars];
  }
  if (k === 4) {
    const fiyat = (y) => (y < 7 ? 0 : y >= 65 ? s.p3 : y >= 18 ? s.p2 : s.p1), grup = [s.y, s.y - 2, s.c, s.g].reduce((t, y) => t + fiyat(y), 0);
    return [() => fiyat(s.c), () => grup, () => { let t = 0; for (let i = 1; i <= s.k; i++) { t += grup; if (i % 3 === 0) t -= s.p1; } return t; }, () => 200 - grup];
  }
  const oyna = (t) => { let lo = 1, hi = s.N; const l = []; for (;;) { const m = Math.floor((lo + hi) / 2); l.push(m); if (m === t) return l; if (t > m) lo = m + 1; else hi = m - 1; } };
  const hepsi = []; for (let t = 1; t <= s.N; t++) hepsi.push(oyna(t).length);
  return [() => oyna(s.t)[0], () => oyna(s.t)[2], () => oyna(s.t).length, () => Math.max(...hepsi)];
});
module.exports = S;
