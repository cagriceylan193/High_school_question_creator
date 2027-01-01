// Matematik · questions/matematik-11-ustel-tablo.js için bağımsız çözümler: soruda görünen tablo sayılarından taban ve katsayı deneyerek bulunur.
"use strict";
const S = {};
const E = 1e-7;
const es = (a, b) => Math.abs(a - b) <= E * Math.max(1, Math.abs(b));
// koşulu sağlayan ilk tam sayı
const ilk = (kos, a = 0, b = 100000) => { for (let n = a; n <= b; n++) if (kos(n)) return n; return NaN; };
// tablo satırından taban: oran deneme (adım x farkı)
const taban = (v1, v2, dx = 1) => ilk((a) => es(v1 * a ** dx, v2), 1, 100000);

S["mat-11-ustel-tablo-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = [0, 1].map((i) => s.c * s.b ** i), g0 = s.c * s.b ** s.h; const a = taban(f[0], f[1]); return ilk((h) => es(f[0] * a ** h, g0)); }
  if (s.kurgu === 2) return taban(s.c, s.c * s.a * s.a, 2);
  if (s.kurgu === 3) { const a = s.r * s.b, b = s.b; let h = 1; for (let i = 0; i < s.n; i++) h = (h * a) / b; return h; }
  if (s.kurgu === 4) {
    const F = [1, 2, 3, 4, 5].map((i) => (i === s.w ? (s.c * s.a ** (i - 1) * (s.a * s.a + 1)) / 2 : s.c * s.a ** i));
    // hangi değeri atarsak kalanlar tek bir k·a^x ile uyuşur
    for (let w = 0; w < 5; w++) for (let a = 2; a <= 8; a++) { const kl = F.map((v, i) => (i === w ? null : v / a ** (i + 1))).filter((v) => v !== null); if (kl.every((k) => es(k, kl[0]))) return kl[0] * a ** (w + 1); }
    return NaN;
  }
  const T = [s.c * s.a, s.c * s.a * s.a]; const a = taban(T[0], T[1]); let v = T[0]; for (let x = 1; x < s.n; x++) v *= a; return v;
};
S["mat-11-ustel-tablo-orta"] = (s) => {
  if (s.kurgu === 1) { const F = [0, 1, 2, 3].map((i) => s.k * s.a ** i + s.s); return ilk((m) => { const g = F.map((v) => v - m); return g[0] > 0 && es(g[1] * g[1], g[0] * g[2]) && es(g[2] * g[2], g[1] * g[3]); }); }
  if (s.kurgu === 2) { const f1 = s.c * s.a, a = taban(f1, s.c * s.a ** 3, 2); return ilk((x) => es(f1 * a ** (x - 1), s.c * s.a ** s.m), 1); }
  if (s.kurgu === 3) { const u = s.k * s.a * (s.a - 1), v = s.k * s.a * s.a * (s.a - 1); const a = taban(u, v); return ilk((k) => es(k * a * a - k * a, u), 1); }
  if (s.kurgu === 4) { const f1 = s.c * s.b ** s.p, g1 = s.c * s.b ** s.q, F = (x) => s.c * Math.pow(f1 / s.c, x); let lo = 0, hi = 20; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (F(m) < g1) lo = m; else hi = m; } return lo; }
  const w = s.c * s.r * s.r; return ilk((m) => es(s.c / m, m / w), 1);
};
S["mat-11-ustel-tablo-zor"] = (s) => {
  if (s.kurgu === 1) { const D0 = s.k * (s.a - 1), D2 = D0 * s.a * s.a, f1 = s.k * s.a + s.s; const a = taban(D0, D2, 2); let v = f1, d = D0 * a; for (let x = 1; x < 4; x++) { v += d; d *= a; } return v; }
  if (s.kurgu === 2) { const P = s.q * s.q * s.r, B = s.r; for (let a = 1; a <= 200; a++) for (let b = 1; b <= 200; b++) if (a * b === P && a === B * b) return a ** s.n + b ** s.n; return NaN; }
  if (s.kurgu === 3) { const N = s.b ** s.p, a = taban(1, N, s.p), xB = s.p - s.h, m = N / a ** xB; return m * a ** s.n; }
  if (s.kurgu === 4) { const d = s.c * s.r ** s.t, F = (x) => s.c * (s.r * s.b) ** x, G = (x) => d * s.b ** x; return ilk((x) => es(F(x), G(x))); }
  const u = s.a + s.s, v = s.a * s.a + s.s, w = s.a ** s.n + s.s; for (let a = 2; a <= 50; a++) { const c = u - a; if (es(a * a + c, v)) return ilk((x) => es(a ** x + c, w)); } return NaN;
};
S["yazili-mat-11-ustel-tablo"] = { parts: (() => {
  const a1 = (s) => taban(s.k, s.k * s.a * s.a, 2);
  const a2 = (s) => taban(s.c * s.a, s.c * s.a ** 3, 2);
  const T3 = (s) => [0, 1, 2].map((i) => s.c + (16 * s.j) / 2 ** i);
  const c3 = (s) => { const [u, v] = T3(s); return u - 2 * (u - v); };
  const K3 = (s) => T3(s)[0] - c3(s);
  const b4 = (s) => (s.a * s.b) / s.a;
  const a5 = (s) => taban(1, s.a ** 3, 3);
  const ters = (a, N) => ilk((x) => es(a ** x, N));
  return {
    0: (s) => [() => a1(s), () => a2(s), () => c3(s), () => b4(s), () => ters(a5(s), s.a ** s.p)][s.kurgu - 1](),
    1: (s) => [() => s.k * a1(s) ** s.n, () => (s.c * s.a) / a2(s), () => c3(s) + K3(s) / 16, () => b4(s) ** 3, () => ters(a5(s), s.a ** s.p * s.a ** s.q)][s.kurgu - 1](),
    2: (s) => [() => ilk((x) => es(a1(s) ** x / a1(s) ** -x, s.a ** (2 * s.m))), () => ilk((x) => es((s.c * s.a) * a2(s) ** (x - s.p), s.c * s.a ** (s.m + 1))), () => ilk((x) => K3(s) / 2 ** x < 1), () => ilk((x) => es(b4(s) ** (x + 2) - b4(s) ** x, s.b ** s.x0 * (s.b * s.b - 1))), () => a5(s) ** (ters(a5(s), s.a ** s.p) / 2)][s.kurgu - 1](),
  };
})() };
module.exports = S;
