// Matematik · 9. sınıf zor kümeler (questions/matematik-9-kume-zor.js) için bağımsız çözümler: aralıkları üyelik
// fonksiyonu olarak yazıp tam sayıları ya da ince adımlarla bütün sayı doğrusunu tarar; kesişimin en az ve en çok
// değerini olası bütün kesişim büyüklüklerini deneyerek bulur.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e6) / 1e6;
const ar = (p, q, sa, ga) => (x) => (sa ? x > p : x >= p) && (ga ? x < q : x <= q);
const say = (kosul) => { let c = 0; for (let x = -200; x <= 300; x++) if (kosul(x)) c++; return c; };
const uzunluk = (kosul) => { const h = 0.001; let c = 0; for (let x = -50; x <= 100; x += h) if (kosul(x)) c++; return Math.round(c * h * 100) / 100; };
const AB = (s) => { const b1 = s.a1 + s.g1, a2 = b1 + s.g2, b2 = a2 + s.g3; return [ar(s.a1, a2, false, true), ar(b1, b2, true, false), b1, a2, b2]; };
S["mat-9-aralik-fark-tumleme"] = (s) => {
  const k = s.kurgu || 1, [A, B, , , b2] = AB(s);
  if (k === 1) return say((x) => A(x) && !B(x));
  if (k === 2) { const E = ar(s.a1 - s.k1, b2 + s.k2, false, false); return say((x) => E(x) && !(A(x) || B(x))); }
  if (k === 3) return say((x) => (A(x) || B(x)) && !(A(x) && B(x)));
  if (k === 4) return uzunluk((x) => A(x) && !B(x));
  return say((x) => !A(x) && B(x));
};
S["mat-9-kesisim-en-az-en-cok"] = (s) => {
  const k = s.kurgu || 1, N = 5 * s.i;
  const olasi = (a, b, n) => { const o = []; for (let t = 0; t <= Math.min(a, b); t++) if (a + b - t <= n) o.push(t); return o; };
  if (k === 1) return Math.min(...olasi(s.a, s.b, N));
  if (k === 2) { const a = s.b + s.e; return Math.max(...olasi(a, s.b, N)); }
  if (k === 3) return Math.min(...olasi(s.a, s.b, N).map((t) => N - (s.a + s.b - t)));
  if (k === 4) { const u = s.a + s.b - s.k; let kes = null; for (let t = 0; t <= 100; t++) if (s.a + s.b - t === u) kes = t; return u - kes; }
  const o = olasi(s.a, s.b, N); return Math.max(...o) - Math.min(...o);
};
S["mat-9-uc-aralik"] = (s) => {
  const k = s.kurgu || 1, b = s.a + s.h1, c = b + s.h2, d = c + s.h3, e = d + s.h4, f = e + s.h5;
  const A = ar(s.a, d, false, false), B = ar(b, e, false, false), C = ar(c, f, false, false);
  if (k === 1) return uzunluk((x) => A(x) && B(x) && C(x));
  if (k === 2) return say((x) => A(x) || B(x) || C(x));
  if (k === 3) return say((x) => A(x) && B(x) && !C(x));
  if (k === 4) return say((x) => A(x) && !B(x) && !C(x));
  return say((x) => (A(x) || C(x)) && !B(x));
};
module.exports = S;
