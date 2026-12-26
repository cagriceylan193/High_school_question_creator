// Matematik · bileşke denklemi, iç içe cisimler, boyalı bölge (questions/matematik-11-bileske-cisim-daire.js) için
// bağımsız çözümler: tanım kümesini tek tek deneme; hacmi ince disklerle, alanı ince şeritlerle toplayıp
// sonucu π = 3'e oranlama; bilinmeyen uzunlukları ikiye bölmeyle bulma.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 100) / 100;
const bul = (l, fn) => { const r = l.filter(fn); return r.length === 1 ? r[0] : NaN; };
const aralik = (n, m = 1) => Array.from({ length: n - m + 1 }, (_, i) => i + m);
S["mat-11-bileske-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const g = [s.g1, s.g2, s.g3, s.g4], f = [s.f1, s.f2, s.f3, s.f4], C = [s.w, s.w + 3, s.w + 6, s.w + 9]; return bul(aralik(4), (x) => C[f[g[x - 1] - 1] - 1] === s.c); }
  if (k === 2) { const g = [s.g1, s.g2, s.g3, s.g4, s.g5], f = [s.f1, s.f2, s.f3, s.f4, s.f5]; return bul(aralik(5), (x) => f[g[x - 1] - 1] === s.c); }
  if (k === 3) {
    const P = [[0, s.b], [2, s.b + s.h1], [6, s.b + s.h1 + s.h2], [8, s.b + s.h1 + s.h2 + s.h3]];
    const f = (u) => { for (let i = 0; i < 3; i++) if (u >= P[i][0] && u <= P[i + 1][0]) return P[i][1] + ((u - P[i][0]) * (P[i + 1][1] - P[i][1])) / (P[i + 1][0] - P[i][0]); return NaN; };
    return bul(aralik(40, 0), (x) => Math.abs(f(2 * x - s.n) - s.c) < 1e-9);
  }
  if (k === 4) return bul(aralik(200), (x) => (2 * x + s.b) * (2 * x + s.b) - s.dd === s.c);
  return bul(aralik(200), (x) => (x + s.w + s.w) * (x + s.w + s.w) === s.c);
};
const topla = (fn, a, b, n = 4000) => { const h = (b - a) / n; let t = 0; for (let i = 0; i < n; i++) t += fn(a + (i + 0.5) * h); return t * h; };
const bol = (fn, lo, hi) => { const s = Math.sign(fn(lo)); for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (Math.sign(fn(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };
const hacim = (yc, a, b) => topla((z) => 3 * yc(z) ** 2, a, b);   // kesit alanı π·r², π = 3
const kure = (r) => hacim((z) => Math.sqrt(Math.max(0, r * r - z * z)), -r, r);
S["mat-12-ic-ice-cisim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const h = bol((t) => Math.hypot(t, s.Rb - s.rk) - s.l, 0, s.l); return yuv(hacim((z) => s.rk + ((s.Rb - s.rk) * z) / h, 0, h)); }
  if (k === 2) {   // merkez (0, ρ): yan doğruya uzaklık ρ
    const uz = (q) => Math.abs(s.h * 0 + s.Rb * q - s.Rb * s.h) / Math.hypot(s.h, s.Rb);
    return yuv(kure(bol((q) => uz(q) - q, 0, Math.min(s.Rb, s.h))));
  }
  if (k === 3) { const z = bol((t) => s.rk * s.rk + t * t - s.Rb * s.Rb, 0, s.Rb); return yuv(hacim(() => s.rk, -z, z)); }
  if (k === 4) { const h = bol((z) => s.Rb * (1 - z / s.H) - s.rk, 0, s.H); return yuv(hacim(() => s.rk, 0, h)); }
  const a = bol((t) => 6 * t * t - s.Sa, 0, s.Sa);
  return yuv(kure(a / 2));
};
// daire parçalarının alanı şeritlerle ölçülür, π = 3'e oranlanır (her biri yay içeren parça)
const disk = (r) => (topla((t) => 2 * r * r * Math.cos(t) ** 2, -Math.PI / 2, Math.PI / 2) * 3) / Math.PI;
S["mat-12-boyali-bolge"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const r = 7, R = Math.hypot(r, s.t); return yuv(disk(R) - disk(r)); }
  if (k === 2) { const dikdortgen = topla(() => 2 * s.r, 0, s.dm); return yuv(dikdortgen + 2 * (disk(s.r) / 2) - 2 * disk(s.r)); }
  if (k === 3) return yuv(disk(s.a + s.b) / 2 - disk(s.a) / 2 - disk(s.b) / 2);
  if (k === 4) {   // köşe açıları koordinatlardan ölçülür
    const P = aralik(s.n).map((i) => [Math.cos((2 * Math.PI * i) / s.n), Math.sin((2 * Math.PI * i) / s.n)]);
    let t = 0;
    for (let i = 0; i < s.n; i++) {
      const V = P[i], U = P[(i + 1) % s.n], W = P[(i + s.n - 1) % s.n];
      const a = Math.acos(((U[0] - V[0]) * (W[0] - V[0]) + (U[1] - V[1]) * (W[1] - V[1])) / (Math.hypot(U[0] - V[0], U[1] - V[1]) * Math.hypot(W[0] - V[0], W[1] - V[1])));
      t += disk(s.r) * (a / (2 * Math.PI));
    }
    return yuv(t);
  }
  const ucgen = (s.r * s.r) / 2, aci = Math.acos(0);   // kirişi gören merkez açı 90°
  return yuv(disk(s.r) * (1 - aci / (2 * Math.PI)) + ucgen);
};
module.exports = S;
