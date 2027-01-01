// Matematik · questions/matematik-11-veri-surec.js için bağımsız çözümler: süreç dakika dakika ve gün gün yürütülür,
// ortalamalar listeler kurulup toplanarak, bilinmeyenler deneyerek ya da ikiye bölerek bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (d, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (d(m) >= 0) b = m; else a = m; } return (a + b) / 2; };
const top = (l) => l.reduce((t, x) => t + x, 0);
const ort = (l) => top(l) / l.length;
const dizi = (n, f) => Array.from({ length: n }, (_, i) => f(i));
// ortalaması (X, Y) olan n noktalık örnek veri
const ornek = (n, X, Y) => dizi(n, (i) => ({ x: X + (i - (n - 1) / 2), y: Y + 2 * (i - (n - 1) / 2) }));

S["mat-11-veri-surec-kolay"] = (s) => {
  if (s.kurgu === 1) { let t = 0; for (let g = 0; g < s.p; g++) { if (g) t += s.u; for (let k = 0; k < s.r; k++) t += s.t; } return t; }
  if (s.kurgu === 2) { let okunan = s.z; for (let i = 0; i < s.L; i++) okunan++; return s.n + top(dizi(okunan, () => s.m)); }
  if (s.kurgu === 3) { let eski = s.Y, yeni = s.Y; for (let x = s.X; x < s.a; x++) { eski += s.m1; yeni += s.m2; } return yeni - eski; }
  if (s.kurgu === 4) return [2, 3, 5, 6, 8].filter((x, i) => { const y = s.m * x + s.n + s["r" + (i + 1)], t = s.m * x + s.n; return y >= t - s.e && y <= t + s.e; }).length;
  let gun = 0, d = s.d0, ay = 3; while (!(ay === 4 && d === s.g)) { d++; gun++; if (ay === 3 && d > 31) { ay = 4; d = 1; } }
  return s.n + top(dizi(gun, () => s.m));
};
S["mat-11-veri-surec-orta"] = (s) => {
  if (s.kurgu === 1) { const goster = (t) => s.a + ((s.b - s.a) * t) / 500; return yuv(kok((t) => goster(t) - s.R, -100, 2000), 5); }
  if (s.kurgu === 2) { for (let n = 1; n < 100; n++) { const l = ornek(n, s.X, s.Y).concat({ x: s.px, y: s.py }); if (Math.abs(ort(l.map((p) => p.x)) - (s.X + s.s)) < 1e-9 && Math.abs(ort(l.map((p) => p.y)) - (s.Y + s.t)) < 1e-9) return n; } return NaN; }
  if (s.kurgu === 3) { let nokta = 0; for (let t = 0; ; t++) { if (t % s.a === 0 && t % s.b === 0) nokta++; if (nokta === s.N) return t; } }
  if (s.kurgu === 4) { for (let h = 1; h < 200; h++) { const dogru = dizi(s.n - 1, () => s.c).concat(s.c), t = top(dogru); const yanlis = t - h + 10 * h; if (Math.abs(yanlis / s.n - s.W) < 1e-9) return h; } return NaN; }
  const fark = (x) => -s.p + ((s.q + s.p) * (x - s.a)) / (s.b - s.a); return yuv(kok(fark, -100, 200), 5);
};
S["mat-11-veri-surec-zor"] = (s) => {
  if (s.kurgu === 1) {
    const gercek = []; let k = 0; for (let x = s.N; x >= 1; x--) { gercek.push({ x, y: s.M * x + s.B - k * s.d }); k++; }
    const A = gercek[0], B = gercek[gercek.length - 1]; return yuv(B.y + ((A.y - B.y) * (s.a - B.x)) / (A.x - B.x));
  }
  if (s.kurgu === 2) { let say = 0; for (let x = s.G - s.s; x <= s.G + s.t; x++) { const f = s.m * x + s.c + s.d * s.G - ((s.m + s.d) * x + s.c); if (f <= s.e && f >= -s.e) say++; } return say; }
  if (s.kurgu === 3) {
    const xs = dizi(s.N, (i) => i + 1), eski = xs.map((x) => ({ x, y: s.m * x + s.n }));
    let y = s.m * s.a + s.n; for (;; y++) { const l = eski.concat({ x: s.a, y: y + 1 }); if (ort(l.map((p) => p.y)) - (s.m * ort(l.map((p) => p.x)) + s.n) > s.h + 1e-9) return y; }
  }
  if (s.kurgu === 4) { let n = s.n; for (const [x, y] of [[s.x1, s.y1], [s.x2, s.y2]]) n += (y - (s.m * x + n)) / 2; return s.m * s.x3 + n; }
  const A = [1, 2, 3, 4].map((x, i) => [x, x * s.m + s.c + s["e" + (i + 1)]]), B = [3, 4, 5, 6].map((x) => [x, x * s.m + s.c + s["g" + x]]);
  const l = [1, 2, 3, 4, 5, 6].map((x) => ({ x, y: ort(A.concat(B).filter((p) => p[0] === x).map((p) => p[1])) }));
  return yuv(ort(l.map((p) => p.y)) - s.m * ort(l.map((p) => p.x)));
};
const ekli = (s) => ornek(s.N, s.X, s.Y).concat({ x: s.X + (s.N + 1) * s.s, y: s.Y + (s.N + 1) * s.t });
const olcum = (s) => { const l = ornek(s.p + s.q, s.X, s.Y); return l.map((p, i) => ({ x: p.x, y: p.y + (i < s.p ? s.e / 10 : 0), ayse: i < s.p })); };
const duzelt = (s) => olcum(s).map((p) => ({ x: p.x, y: p.y - (p.ayse ? s.e / 10 : 0) }));
const birlesik = (s) => ornek(10 * s.p, s.X, s.Y).concat(ornek(10 * s.q, s.X + (s.p + s.q) * s.s, s.Y + (s.p + s.q) * s.t));
S["yazili-mat-11-veri-surec"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(ort(ekli(s).map((p) => p.x)));
    if (s.kurgu === 2) return yuv(ort(duzelt(s).map((p) => p.y)));
    if (s.kurgu === 3) return yuv(ort(birlesik(s).map((p) => p.x)));
    if (s.kurgu === 4) return Math.abs(((s.m + s.d) * s.a + s.n - s.d * s.K) - (s.m * s.a + s.n));
    let r = s.s; for (let i = 0; i < s.g; i++) r += s.k; return r;
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(ort(ekli(s).map((p) => p.y)));
    if (s.kurgu === 2) { const l = duzelt(s); return yuv(kok((n) => s.m * ort(l.map((p) => p.x)) + n - ort(l.map((p) => p.y)), -500, 500), 5); }
    if (s.kurgu === 3) return yuv(ort(birlesik(s).map((p) => p.y)));
    if (s.kurgu === 4) return yuv(kok((x) => (s.m + s.d) * x + s.n - s.d * s.K - (s.m * x + s.n), -100, 200), 5);
    return s.M0 * (s.k * s.g + s.s) + s.B;
  },
  2: (s) => {
    if (s.kurgu === 1) { const l = ekli(s); return yuv(ort(l.map((p) => p.y)) - s.m * ort(l.map((p) => p.x))); }
    if (s.kurgu === 2) { const l = duzelt(s); return yuv(ort(l.map((p) => p.y)) + s.m * (s.a - ort(l.map((p) => p.x)))); }
    if (s.kurgu === 3) { const l = birlesik(s); return yuv(ort(l.map((p) => p.y)) - (s.Y + s.m * (ort(l.map((p) => p.x)) - s.X))); }
    if (s.kurgu === 4) { const x = s.K + s.u, olculen = s.m * x + s.n + s.h; return Math.abs((s.m + s.d) * x + s.n - s.d * s.K - olculen) - Math.abs(s.m * x + s.n - olculen); }
    const y = (g) => s.M0 * (s.k * g + s.s) + s.B; return y(s.g + s.w) - y(s.g);
  },
} };
module.exports = S;
