// Matematik · questions/matematik-11-fonksiyon-surec.js için bağımsız çözümler: istasyonlar sırayla uygulanır, bilinmeyenler deneme ile aranır.
"use strict";
const S = {};
const E = 1e-9;
const esit = (a, b) => Math.abs(a - b) < E;
// [a, b] içinde adım adım ilk uyan sayı
const ara = (a, b, kos, adim = 1) => { for (let i = 0; i <= (b - a) / adim; i++) { const x = a + i * adim; if (kos(x)) return x; } return NaN; };
const hat = (...f) => (x) => f.reduce((t, g) => g(t), x);
const zik = (V) => (x) => { const i = Math.min(2, Math.floor(x / 2)); return V[i] + ((V[i + 1] - V[i]) * (x - 2 * i)) / 2; };

S["mat-11-fonksiyon-surec-kolay"] = (s) => {
  if (s.kurgu === 1) { const A = (x) => x + s.a, B = (x) => s.k * x, C = (x) => x - s.b; return hat(A, B, C)(ara(0, 200, (x) => esit(hat(A, C)(x), s.Y))); }
  if (s.kurgu === 2) { let kapak = s.s, sise = 0; for (let h = 0; h < s.t; h++) { kapak += s.a; sise += s.b; } while (kapak > 0 && sise > 0) { kapak--; sise--; } return kapak + sise; }
  if (s.kurgu === 3) { const f = zik([s.v0, s.v1, s.v2, s.v3]); return ara(0, 6 * s.h, (x) => esit(s.m * f(x / s.h) + s.n, s.Y), 0.5); }
  if (s.kurgu === 4) { const kod = (x) => s.a * x + s.b, coz = (u) => ara(-100, 2000, (x) => esit(kod(x), u)); return coz(kod(s.x) + s.c); }
  const cikis = []; for (let n = 1; n <= 100; n++) { const giris = (n - 1) * s.d; cikis.push(giris + s.p + s.q); } return cikis.indexOf(s.t) + 1;
};
S["mat-11-fonksiyon-surec-orta"] = (s) => {
  const kare = (x) => x * x, ekle = (x) => x + s.a;
  if (s.kurgu === 1) return ara(1, 500, (x) => hat(ekle, kare)(x) - hat(kare, ekle)(x) === s.D);
  if (s.kurgu === 2) return ara(0, 500, (b) => hat((x) => s.k * x - s.a, (x) => x + b)(s.x) === s.x);
  if (s.kurgu === 3) return ara(0, s.c, (x0) => { let x = x0; for (let i = 0; i < s.N; i++) x = s.c - (x + s.a); return x === s.Y; });
  if (s.kurgu === 4) { const c = ara(0, 50, (c) => esit(s.m * (s.x1 / s.k + c) - s.n, s.y1)); return ara(0, 1000, (x) => esit(s.m * (x / s.k + c) - s.n, s.y2)); }
  return ara(0, 500, (t) => (s.d * t + s.c) * s.k === s.a * t + s.b);
};
S["mat-11-fonksiyon-surec-zor"] = (s) => {
  if (s.kurgu === 1) { for (let x = s.p; x <= s.N; x++) { const A = s.a * (x - s.p), B = s.b * (s.N - x) - s.q; if (A === B) return A + B; } return NaN; }
  if (s.kurgu === 2) {
    const ist = [(x) => x + s.a, (x) => x * x, (x) => x - s.b], P = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    const uyan = P.map((p) => hat(...p.map((i) => ist[i]))).filter((h) => h(s.u) === s.m), c = [...new Set(uyan.map((h) => h(s.w)))];
    return c.length === 1 ? c[0] : NaN;
  }
  if (s.kurgu === 3) { const ek = (x) => x + s.a, ger = (x) => s.k * x; return ara(0, s.N, (m) => m * hat(ek, ger)(s.x) + (s.N - m) * hat(ger, ek)(s.x) === s.T); }
  if (s.kurgu === 4) { let kasa = 0, islenen = 0, acik = false; const h = 1 / 2520; for (let i = 1; i < 2000000; i++) { kasa += s.a * h; if (acik) { const al = Math.min(kasa, s.b * h); kasa -= al; islenen += al; if (kasa < 1e-6) break; } else if (kasa >= s.c - 1e-6) acik = true; } return Math.round((islenen / s.r) * 1000) / 1000; }
  let x = s.n; for (let i = 0; i < s.N; i++) x = 1 - 1 / x; return x;
};
const y = [
  (s) => { const sise = (x, p) => 4 * p(x - s.k); const eski = (u) => u / 2; return [sise(s.x, eski), ara(s.k, 500, (x) => esit(sise(x, eski), s.B)), Math.round(sise(s.x, (u) => (3 * u) / 5) - sise(s.x, eski))]; },
  (s) => { const f = (t) => s.a * t, g = (t) => s.b * Math.max(0, t - s.s); return [f(s.T) + g(s.T), ara(0, 100, (t) => f(t) + g(t) === s.Z), ara(s.s, 200, (t) => f(t) === g(t))]; },
  (s) => { const f = zik([s.v0, s.v1, s.v2, s.v3]), h = (x) => s.c - s.k * f(x); let mx = -1e9, n = 0, once = h(0) - (s.c - s.k * s.w); for (let i = 1; i <= 6000; i++) { const v = h(i / 1000), d = v - (s.c - s.k * s.w); mx = Math.max(mx, v, h(0)); if (once * d < 0 || Math.abs(d) < E) n++; once = d; } return [h(s.p), Math.round(mx), n]; },
  (s) => { const f = (x) => s.c - x, g = (x) => s.n / x; return [hat(f, g)(s.a), hat(g, f)(s.a), ara(-200, 200, (x) => x !== s.c && esit(hat(f, g)(x), s.d))]; },
  (s) => { const p = (s.u2 - s.u1) / (s.x2 - s.x1), q = s.u1 - p * s.x1, r = (s.y2 - s.y1) / (s.u2 - s.u1), t = s.y1 - r * s.u1, f = (x) => p * x + q, g = (u) => r * u + t; return [f(s.x3), g(s.w), ara(0, 100, (x) => esit(g(f(x)), s.Z))]; },
];
S["yazili-mat-11-fonksiyon-surec"] = { parts: { 0: (s) => y[s.kurgu - 1](s)[0], 1: (s) => y[s.kurgu - 1](s)[1], 2: (s) => y[s.kurgu - 1](s)[2] } };
module.exports = S;
