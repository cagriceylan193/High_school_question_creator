// Matematik · questions/matematik-12-turev-model.js için bağımsız çözümler: türev sayısal olarak (simetrik fark) hesaplanır,
// en büyük ve en küçük değerler tanım aralığı sık adımlarla taranarak bulunur.
"use strict";
const S = {};
const tur = (g, x, h = 1e-5) => (g(x + h) - g(x - h)) / (2 * h);
const tara = (g, a, b, enBuyuk = true, n = 200000) => { let bx = a, by = g(a); for (let i = 1; i <= n; i++) { const x = a + ((b - a) * i) / n, y = g(x); if (enBuyuk ? y > by : y < by) { bx = x; by = y; } } return [bx, by]; };
const yuv = (t, k = 4) => Math.round(t * 10 ** k) / 10 ** k;

S["yazili-mat-12-turev-model"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return s.a * (4 * s.k - 2 * s.a);
    if (s.kurgu === 2) return yuv(tur((t) => -(t ** 3) + 3 * s.p * t * t, 1));
    if (s.kurgu === 3) return yuv(tur((x) => x + (s.m * s.m) / x, 2 * s.m));
    if (s.kurgu === 4) return 2 * 1 * (3 * s.a * s.a - 1);
    return s.c * s.t0 + 1;
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(tara((x) => x * (4 * s.k - 2 * x), 0, 2 * s.k)[0], 2);
    if (s.kurgu === 2) return yuv(tara((t) => tur((u) => -(u ** 3) + 3 * s.p * u * u, t), 0, 2 * s.p)[0], 2);
    if (s.kurgu === 3) return yuv(tara((x) => x + (s.m * s.m) / x, 0.1, 10 * s.m, false)[0], 2);
    if (s.kurgu === 4) { const k = 3 * s.a * s.a; return yuv(tara((x) => 2 * x * (k - x * x), 0, Math.sqrt(k))[0], 2); }
    return 4 * 3 / 3 * (s.c * s.t0 + 1) ** 3;
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(tara((x) => x * (4 * s.k - 2 * x), 0, 2 * s.k)[1], 2);
    if (s.kurgu === 2) return yuv(tara((t) => tur((u) => -(u ** 3) + 3 * s.p * u * u, t), 0, 2 * s.p)[1], 2);
    if (s.kurgu === 3) return yuv(tara((x) => x + (s.m * s.m) / x, 0.1, 10 * s.m, false)[1], 2);
    if (s.kurgu === 4) { const k = 3 * s.a * s.a; return yuv(tara((x) => 2 * x * (k - x * x), 0, Math.sqrt(k))[1], 2); }
    return yuv(tur((t) => 4 * (s.c * t + 1) ** 3, s.t0), 2);
  },
} };
module.exports = S;
