// Matematik · questions/matematik-10-veri-sayi-alti.js için bağımsız çözümler: tablolar kişi listesiyle,
// bölünebilme ve EBOB/EKOK soruları tek tek deneme ve saymayla bulunur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e4) / 1e4;
const ebob = (a, b) => { let r = 1; for (let d = 1; d <= Math.min(a, b); d++) if (a % d === 0 && b % d === 0) r = d; return r; };
const say = (n, f) => { let c = 0; for (let i = 1; i <= n; i++) if (f(i)) c++; return c; };
const ara = (kosul, a, b) => { for (let v = a; v <= b; v++) if (kosul(v)) return v; return NaN; };

S["mat-10-veri-kolay-alti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara((v) => s.a + s.b + s.c + v === s.N, 0, 500);
  if (k === 2) {
    // beş grafiğin verisini kurup eğimi en negatif (doğrusal) olanı bul
    const J = [[0, 1, -1, 0, 1, -1, 0, 1], [1, -1, 0, 1, -1, 0, 1, 0], [-1, 0, 1, -1, 0, 1, -1, 0], [1, 0, -1, 1, 0, -1, 0, -1], [0, -1, 1, 0, 1, 0, -1, 1], [-1, 1, 0, -1, 0, 1, 0, -1]][s.z];
    const C = [[5, 1, 8, 3, 9, 2, 7, 4], [8, 2, 5, 9, 1, 7, 3, 6], [3, 9, 1, 7, 2, 8, 5, 4], [6, 2, 9, 4, 8, 1, 3, 7], [4, 8, 2, 9, 5, 1, 7, 3], [7, 3, 8, 1, 6, 9, 2, 5]][s.z];
    const tur = [(i) => 9 - i + J[i], (i) => i + 1 + J[i], (i) => C[i], (i) => 9 - 0.6 * (i - 3.5) ** 2 + J[i] * 0.3, (i) => 5 + J[i] * 0.6];
    let en = 0, no = 0;
    for (let n = 0; n < 5; n++) {
      const y = Array.from({ length: 8 }, (_, i) => tur[(n - (s.pos - 1) + 5) % 5](i)), my = y.reduce((t, v) => t + v, 0) / 8;
      const sxy = y.reduce((t, v, i) => t + (i - 3.5) * (v - my), 0), syy = y.reduce((t, v) => t + (v - my) ** 2, 0), r = sxy / Math.sqrt(42 * syy);
      if (r < en) { en = r; no = n + 1; }
    }
    return no;
  }
  if (k === 3) { let y = s.n; for (let w = 1; w <= s.x0; w++) y += s.m; return y; }
  if (k === 4) return say(s.N, (i) => i > (s.N * s.p) / 100 + (s.N * s.q) / 100);
  return yuv((100 * s.a) / (s.a + s.b));
};

S["mat-10-veri-zor-alti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    for (let kb = 0; kb <= s.G; kb++) {
      const eb = s.B - kb;
      if (eb === s.k * kb) return s.N - s.G - eb;
    }
    return NaN;
  }
  if (k === 2) return [s.y1, s.y2, s.y3, s.y4, s.y5].reduce((t, y, i) => t + Math.abs(y - (s.m * (i + 1) + s.n)), 0);
  if (k === 3) { const katildi = say(s.N1, (i) => i * 100 <= s.N1 * s.p) + say(s.N2, (i) => i * 100 <= s.N2 * s.q); return yuv((100 * katildi) / (s.N1 + s.N2)); }
  if (k === 4) { const oran = s.n / (s.N1 + s.N2 + s.N3), ornek = Math.round(s.N2 * oran); return say(ornek, (i) => i * 100 <= ornek * s.p); }
  const w = ara((x) => s.m1 * x + s.n1 === s.m2 * x + s.n2, 0, 100);
  return s.m2 * (w + s.k) + s.n2;
};

S["mat-10-sayi-zor-alti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    let en = Infinity;
    for (let a = s.g; a <= s.L; a += s.g) for (let b = a; b <= s.L; b += s.g) if (ebob(a, b) === s.g && (a * b) / s.g === s.L) en = Math.min(en, a + b);
    return en;
  }
  if (k === 2) return ara((v) => v % s.a === s.r && v % s.b === s.s && v % s.c === s.u, s.M + 1, s.M + 5000);
  if (k === 3) {
    for (let a = 1; a <= 12; a++) { const N = 2 ** a * 3 ** s.b * 5 ** s.c; if (say(N, (d) => N % d === 0 && d % 6 === 0) === s.Q) return a; }
    return NaN;
  }
  if (k === 4) return say(60 * s.m, (t) => t % s.a === 0 && t % s.b === 0 && t % s.c !== 0);
  const A = new Set();
  for (let a = 0; a <= 9; a++) for (let b = 0; b <= 9; b++) { const N = 1000 * s.p + 100 * a + 10 * s.q + b; if (N % 5 === s.r && N % 9 === 0) A.add(a); }
  return [...A].reduce((t, a) => t + a, 0);
};
module.exports = S;
