// Matematik · questions/matematik-10-kati-problem-iki.js için bağımsız çözümler: hacimler ince dilimler toplanarak,
// yanal alanlar ince şeritlerle, denklemler ve karar soruları değerleri tek tek deneyerek bulunur (π = 3).
"use strict";
const S = {};
const say = (lo, hi, fn, adim = 1) => { const r = []; for (let i = 0; lo + i * adim <= hi + 1e-9; i++) { const x = lo + i * adim; if (fn(x)) r.push(x); } return r; };
const tek = (r) => (r.length >= 1 ? r[0] : NaN);
// dönel cisim hacmi: yarıçap fonksiyonunu dilimle (Simpson)
const hacim = (rf, a, b) => { const n = 200, d = (b - a) / n; let t = 0; for (let i = 0; i <= n; i++) t += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * 3 * rf(a + i * d) ** 2; return (t * d) / 3; };
const yuvar = (v) => Math.round(v * 1e6) / 1e6;

S["mat-10-kati-birlesik-iki"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuvar(hacim((z) => (s.r * z) / s.h, 0, s.h) / s.q);
  if (k === 2) {
    const koni = hacim((z) => (s.r * z) / s.h, 0, s.h);
    // yarım küre: z = r·sin t
    const n = 2000; let kure = 0; for (let i = 0; i < n; i++) { const t = ((i + 0.5) * Math.PI) / 2 / n; kure += 3 * (s.r * Math.cos(t)) ** 2 * s.r * Math.cos(t) * (Math.PI / 2 / n); }
    return Math.round(koni + kure);
  }
  if (k === 3) { const n = 2000; let kure = 0; for (let i = 0; i < n; i++) { const t = -Math.PI / 2 + ((i + 0.5) * Math.PI) / n; kure += 3 * (s.R * Math.cos(t)) ** 2 * s.R * Math.cos(t) * (Math.PI / n); } return Math.round(kure / hacim((z) => (s.r * z) / s.h, 0, s.h)); }
  if (k === 4) {
    const egik = Math.hypot(s.r, s.c), n = 1000;
    let cati = 0; for (let i = 0; i < n; i++) cati += 2 * 3 * ((s.r * (i + 0.5)) / n) * (egik / n);
    let govde = 0; for (let i = 0; i < n; i++) govde += 2 * 3 * s.r * (s.H / n);
    return yuvar(cati + govde);
  }
  return Math.round(hacim((z) => s.r + ((s.R - s.r) * z) / s.h, 0, s.h));
};

S["mat-10-problem-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return tek(say(1, 2000, (m) => s.n * m + s.a === s.b));
  if (k === 2) return tek(say(1, 200, (y) => s.n * s.s + y === s.Tt));
  if (k === 3) return tek(say(1, 3000, (un) => un * s.p === s.a * s.q));
  if (k === 4) return tek(say(1, 200, (t) => t * s.b === s.r * s.a));
  return tek(say(1, 200, (x) => x + (x + s.e) === s.Lt));
};

const ucretA = (s, m) => s.F + Math.max(0, m - 5) * s.e;
const net = (ay, tas, kurulum) => say(1, ay, () => true).reduce((t) => t + tas, -kurulum);
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return [() => ucretA(s, s.m), () => tek(say(6, 100, (m) => ucretA(s, m) === s.p * m)), () => tek(say(1, 100, (m) => ucretA(s, m) < s.p * m && m > 5)), () => 2 * ucretA(s, s.M / 2) - ucretA(s, s.M)];
  if (k === 2) {
    const sa = (s.F * s.pa) / 100, sb = (s.F * s.pb) / 100;
    return [() => s.F - (s.F * (100 - s.pa)) / 100, () => tek(say(1, 500, (a) => net(a, sa, s.CA) >= 0)), () => tek(say(1, 500, (a) => net(a, sb, s.CB) >= 0)), () => net(s.Tm, sa, s.CA) - net(s.Tm, sb, s.CB)];
  }
  if (k === 3) {
    const g = (x) => x * (s.N - s.k * x), fiyat = say(1, s.N, (x) => s.N - s.k * x >= 0);
    const tepe = fiyat.reduce((a, b) => (g(b) > g(a) ? b : a));
    return [() => g(s.p1), () => tepe, () => g(tepe), () => Math.max(...fiyat.filter((x) => s.N - s.k * x <= s.C).map(g))];
  }
  if (k === 4) {
    const dolum = (r) => tek(say(1, 100000, (t) => r * t >= s.V));
    return [() => dolum(s.rA), () => dolum(s.rA + s.rB), () => dolum(s.rA) * s.c1, () => dolum(s.rA + s.rB) * (s.c1 + s.c2)];
  }
  const L = () => tek(say(1, 500, (l) => l * s.c >= 2 * s.A));
  const secenek = () => { const r = []; for (let b = 0; b <= 20; b++) for (let kk = 0; kk <= 60; kk++) if (10 * b + 2 * kk >= L()) r.push({ b, kk, f: b * s.Bk + kk * s.s }); return r; };
  return [L, () => Math.min(...secenek().filter((o) => o.b === 0).map((o) => o.f)), () => Math.min(...secenek().filter((o) => o.kk === 0).map((o) => o.f)), () => Math.min(...secenek().map((o) => o.f))];
};
S["yazili-mat-10-problem-karar"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
