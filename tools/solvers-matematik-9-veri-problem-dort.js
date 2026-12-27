// questions/matematik-9-veri-problem-dort.js için bağımsız çözümler: veri listeleri kurulup sıralanır, bilinmeyenler
// aday değerler tek tek denenerek bulunur, planlama ve oran soruları adım adım benzetilir.
"use strict";
const S = {};
const seq = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const top = (l) => l.reduce((a, b) => a + b, 0);
const ort = (l) => top(l) / l.length;
const esit = (a, b) => Math.abs(a - b) < 1e-7;
const orta = (l) => { const s = [...l].sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const ilk = (kosul) => { let i = 0; while (!kosul(i)) i++; return i; };

S["mat-9-veri-zor-uc"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const eski = Array(s.n).fill(s.m); return seq(0, 90).find((y) => esit(ort([...eski, y, y - s.d]), s.m + s.k)); }
  if (k === 2) {
    const bes = [s.a, s.b, s.c, s.e, s.h], t = seq(s.b, s.e).find((v) => esit(orta([...bes, v]), s.M));
    return ort([...bes, t]);
  }
  if (k === 3) {
    const A = [s.z, s.q1, s.md, s.q3, s.mx], B = A.map((v) => s.k * v + s.c);   // grafikten okunan iki beşli
    const kk = (B[3] - B[1]) / (A[3] - A[1]);
    return B[2] - kk * A[2];
  }
  if (k === 4) { for (let kiz = 0; kiz <= s.N; kiz++) if (esit(ort([...Array(kiz).fill(s.g), ...Array(s.N - kiz).fill(s.b)]), s.M)) return kiz - (s.N - kiz); }
  const bilinen = [s.c1, s.c2, s.c3, s.c4].flatMap((c, i) => Array(c).fill(i + 1));
  for (let f = 0; f <= 60; f++) { const l = [...bilinen, ...Array(f).fill(5)]; if (esit(ort(l), s.M)) return (100 * l.filter((v) => v > 3).length) / l.length; }
};

const butce = [
  (s) => { const pay = (n) => (s.B - s.sp) / n + s.e; return [() => pay(s.n), () => top(Array(s.n).fill(s.e)) + s.B, () => ilk((n) => n > 0 && pay(n) <= s.t + s.e + 1e-9)]; },
  (s) => { const lt = top(Array(s.D / 100).fill(s.c)), tp = lt * s.p + s.g; return [() => lt, () => tp / 4, () => ilk((n) => n > 0 && tp < n * s.bl)]; },
  (s) => { const ps = (s.P / 100) * s.q, kalan = s.P - ps, borc = kalan + (kalan / 100) * s.r; return [() => ps, () => borc / s.n, () => ps + borc - s.P, () => ilk((a) => a * s.m >= s.P)]; },
  (s) => { const kwh = (guc) => top(seq(1, 30).map(() => (s.n * guc * s.h) / 1000)), tas = (kwh(s.W) - kwh(s.w)) * s.p; return [() => kwh(s.W), () => tas, () => ilk((a) => a * tas >= s.n * s.fy - 1e-9)]; },
  (s) => { const kar = (x) => x * s.sf - x * s.m - s.F; return [() => kar(s.N), () => ilk((x) => kar(x) >= 0), () => ilk((x) => kar(x) === s.H)]; },
];
// açık uçlu: yalnız sayı bölümleri (3. kurguda dört, ötekilerde üç)
S["yazili-mat-9-problem-butce"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => { const f = butce[(s.kurgu || 1) - 1](s)[i]; return f ? f() : undefined; }])) };

S["mat-9-problem-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // saat saat ilerlet
    const hiz = [...Array(s.t1).fill(s.v1), ...Array(s.r).fill(0), ...Array(s.t2).fill(s.v2)];
    const once = top(hiz.slice(0, s.t1)), sonra = top(hiz.slice(s.t1));
    return [esit(top(hiz), s.P), esit(ort(hiz), s.A), s.big === 1 ? once > sonra : once < sonra];
  }
  if (k === 2) {
    const K = s.F * (1 - s.a / 100) * (1 - s.b / 100), Lm = s.F - (s.F * s.a) / 100 - (s.F * s.b) / 100;
    return [esit(100 * (1 - K / s.F), s.R), esit(Lm, s.PB), s.s3 === 1 ? esit(K - Lm, s.df) : esit(Lm - K, s.df)];
  }
  if (k === 3) {
    const tuz = (s.m1 / 100) * s.p + (s.m2 / 100) * s.q, m = s.m1 + s.m2;
    return [esit((100 * tuz) / m, s.sR), esit(tuz, s.sG), esit((100 * tuz) / (m + s.w), s.sZ)];
  }
  if (k === 4) {
    const kisi = (g) => (g / s.N) * s.M, tum = s.U + s.SK + s.Y;
    return [esit(kisi(s.U) + kisi(s.SK) + kisi(s.Y), s.ek), esit(kisi(s.SK), s.G), esit((100 * s.Y) / tum, s.pc)];
  }
  const hiz = s.N / s.D / s.K1;
  return [esit(hiz, s.rs), esit(ilk((g) => g * s.K1 * s.z * hiz >= s.N - 1e-9), s.D2), esit(s.K3 * s.D3 * hiz, s.N3)];
} };

module.exports = S;
