// Matematik 10 · ambalaj (açık uçlu), katı cisim yargıları ve temel uygulamalar (questions/matematik-10-kati-acik.js) için
// bağımsız çözümler: hacimler dilim toplanarak (orta nokta kuralı), yüzeyler parça parça kurularak, kökler taranarak bulunur.
"use strict";
const S = {};
const esit = (a, b) => Math.abs(a - b) <= 1e-5 * Math.max(1, Math.abs(b));
const yuv = (x) => Math.round(x * 1e6) / 1e6;
// ∫ kesit alanı dh (Simpson; kesit en fazla ikinci dereceden olduğundan kesin)
const dilim = (kesit, h) => (h / 6) * (kesit(0) + 4 * kesit(h / 2) + kesit(h));
const PI = Math.PI;
const silV = (r, h) => dilim(() => PI * r * r, h);
const koniV = (r, h) => dilim((y) => PI * ((r * y) / h) ** 2, h);
const kureV = (r) => dilim((y) => PI * (r * r - (y - r) ** 2), 2 * r);
const pirV = (a, h) => dilim((y) => ((a * y) / h) ** 2, h);
// koni yan yüzü: ince kesik koni şeritlerinin toplamı
const koniYan = (r, h) => { const l = Math.hypot(r, h), n = 1000; let t = 0; for (let i = 0; i < n; i++) t += 2 * PI * ((r * (i + 0.5)) / n) * (l / n); return t; };
const kok = (f, lo, hi) => { const s = Math.sign(f(lo)); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };

const amb = (s, i) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const [a, b, c] = [s.a * s.k, s.b * s.k, s.c * s.k];
    const yuz = [[a, b], [a, c], [b, c]].reduce((t, [x, y]) => t + 2 * x * y, 0), V = a * b * c;
    const e = Math.round(kok((x) => x * x * x - V, 0, 1000) * 1e6) / 1e6;
    return [V, yuz, e, yuz - 6 * e * e][i];
  }
  if (k === 2) {
    const [r, h] = [s.r, s.h], p = 3 / PI;
    const V = silV(r, h) * p, koli = 3 * 2 * r * (2 * 2 * r) * h;
    return yuv([V, 2 * PI * r * h * p, koli, koli - 6 * V][i]);
  }
  if (k === 3) {
    const r = s.r * s.k, h = s.h * s.k, p = 3 / PI, l = Math.hypot(r, h);
    // açınım: yay uzunluğu taban çevresine eşit olan merkez açı
    const aci = kok((a) => (a / 360) * 2 * PI * l - 2 * PI * r, 0, 360);
    return yuv([l, koniV(r, h) * p, s.n * koniYan(r, h) * p, aci][i]);
  }
  if (k === 4) {
    const a = 2 * s.u * s.k, h = s.h * s.k;
    const sf = Math.hypot(h, a / 2), alan = 4 * ((a * sf) / 2);
    return yuv([sf, alan, (alan / 100) * s.f, pirV(a, h)][i]);
  }
  const r = s.r, n = s.n;
  let H = 0; for (let j = 0; j < n; j++) H += 2 * r;
  return yuv([H, silV(r, H) / PI, (n * kureV(r)) / PI, (2 * PI * r * H) / PI][i]);
};
S["yazili-mat-10-kati-ambalaj"] = { parts: { 0: (s) => amb(s, 0), 1: (s) => amb(s, 1), 2: (s) => amb(s, 2), 3: (s) => amb(s, 3) } };

S["mat-10-kati-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const olc = (t) => { const [a, b, c] = [s.a * t, s.b * t, s.c * t]; return { A: 2 * (a * b + a * c + b * c), V: a * b * c, d: Math.hypot(a, b, c) }; };
    const x = olc(s.p), y = olc(s.q);
    return [esit(x.A / y.A, (s.s1 * s.p * s.p + (1 - s.s1) * s.p * s.q) / s.q ** 2), esit(x.V / y.V, (s.s2 * s.p ** 3 + (1 - s.s2) * s.p * s.p * s.q) / s.q ** 3), esit(y.d / x.d, (s.s3 * s.q + (1 - s.s3) * (s.q + 1)) / s.p)];
  }
  if (k === 2) {
    const Vp = s.a * s.a * s.h, Vq = pirV(s.a, s.h), yp = 4 * ((s.a * Math.hypot(s.h, s.a / 2)) / 2), yz = 4 * s.a * s.h;
    return [esit(Vq / Vp, 1 / (3 - s.s1)), esit(pirV(s.a, (3 - s.s2) * s.h), Vp), s.s3 ? yp < yz : yp > yz];
  }
  if (k === 3) {
    // p ekseni boyunca y yüksekliğinde yarıçap q(1 − y/p)
    const V = dilim((y) => PI * (s.q * (1 - y / s.p)) ** 2, s.p), yan = koniYan(s.q, s.p);
    const r = s.q, h = s.p;
    return [r === s.s1 * s.q + (1 - s.s1) * s.p && h === s.s1 * s.p + (1 - s.s1) * s.q, esit(V / PI, (s.s2 * s.q * s.q * s.p + (1 - s.s2) * s.p * s.p * s.q) / 3), esit(yan / PI, (s.s3 * s.q + (1 - s.s3) * s.p) * s.m)];
  }
  if (k === 4) {
    const r = (d) => kok((x) => x * x + d * d - s.R * s.R, 0, s.R);
    const kucul = r(s.u + 0.5) < r(s.u);
    return [esit(r(s.u), s.s1 * s.r0 + (1 - s.s1) * (s.R - s.u)), esit(r(s.u) ** 2, s.s2 * s.r0 ** 2 + (1 - s.s2) * (s.R ** 2 - s.u)), s.s3 ? kucul : !kucul];
  }
  return [esit((2 * PI * s.r) / PI, (1 + s.s1) * s.r), esit(2 * s.r * s.h, (1 + s.s2) * s.r * s.h), esit(silV(2 * s.r, s.h) / silV(s.r, s.h), 2 + 2 * s.s3)];
} };

S["mat-10-kati-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let t = 0; for (let i = 0; i < 4; i++) t += s.a * s.h; return t; }
  if (k === 2) return yuv(silV(s.r, s.h) / PI);
  if (k === 3) return yuv(koniYan(s.r, Math.sqrt(s.l * s.l - s.r * s.r)) / PI);
  if (k === 4) return yuv(pirV(s.a, s.h));
  // küre yüzeyi: ince kuşakların toplamı
  const n = 4000; let t = 0;
  for (let i = 0; i < n; i++) t += 2 * PI * s.r * Math.sin((PI * (i + 0.5)) / n) * s.r * (PI / n);
  return Math.round(t / PI);
};

module.exports = S;
