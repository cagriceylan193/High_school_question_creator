// Matematik · ekran köşegeni, takım seçme, kart çekme (questions/matematik-10-ekran-takim-kart.js) için bağımsız
// çözümler: ekranı köşe koordinatlarıyla çizip uzaklık ölçerek (orandan birim uzunluğu köşegene bölerek); takımları bit
// maskeleriyle tek tek sayarak; kartları ve kart çiftlerini tek tek deneyip uygun olanları sayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-10-ekran-kosegen"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(Math.hypot(s.w, s.h));
  if (kk === 2) return yuv(Math.sqrt(s.d * s.d - s.w * s.w));
  if (kk === 3) return yuv(s.w * Math.sqrt(s.d * s.d - s.w * s.w));
  const birim = s.d / Math.hypot(s.q, s.p);
  if (kk === 4) return yuv(2 * (s.q + s.p) * birim);
  return yuv(s.q * birim * 2.5);
};
const say = (n, uygun) => { let c = 0; for (let m = 0; m < 1 << n; m++) if (uygun(m)) c++; return c; };
const bit = (m) => { let c = 0; while (m) { c += m & 1; m >>= 1; } return c; };
S["mat-10-takim-secim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return say(s.n, (m) => bit(m) === s.k);
  if (kk === 2) return say(s.n, (m) => bit(m) === s.k) * s.k;
  if (kk === 4) return say(s.n, (m) => bit(m) === s.k && (m & 1) === 1);
  const kiz = (1 << s.a) - 1, n = s.a + s.b;
  if (kk === 3) return say(n, (m) => bit(m & kiz) === 2 && bit(m & ~kiz) === 2);
  return say(n, (m) => bit(m) === s.k && (m & kiz) !== 0);
};
const asal = (m) => { if (m < 2) return false; for (let d = 2; d * d <= m; d++) if (m % d === 0) return false; return true; };
S["mat-10-kart-cekme"] = (s) => {
  const kk = s.kurgu || 1, K = []; for (let i = 1; i <= s.n; i++) K.push(i);
  const p = (f) => K.filter(f).length / s.n;
  if (kk === 1) return p((i) => i % 2 === 0);
  if (kk === 2) return p((i) => i % 3 === 0);
  if (kk === 3) { let u = 0, t = 0; for (const a of K) for (const b of K) if (a !== b) { t++; if (a % 2 === 0 && b % 2 === 0) u++; } return u / t; }
  if (kk === 4) return p(asal);
  return p((i) => i % 2 === 0 || i % 3 === 0);
};
module.exports = S;
