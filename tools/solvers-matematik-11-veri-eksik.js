// Matematik · questions/matematik-11-veri-eksik.js için bağımsız çözümler: bilinmeyen, verilen koşulu sağlayana
// kadar denenir; ortalamalar listeler kurularak sayılır, doğrular iki noktadan hesaplanır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((t, x) => t + x, 0);
const ort = (l) => top(l) / l.length;
const ara = (kosul, a, b, adim = 1) => { for (let i = 0; a + i * adim <= b + 1e-9; i++) { const x = a + i * adim; if (kosul(x)) return x; } return NaN; };
const PER = [[3, 1, 5, 2, 4], [2, 5, 1, 4, 3], [4, 2, 1, 5, 3], [5, 3, 2, 1, 4], [2, 4, 5, 3, 1], [3, 5, 4, 1, 2]];
const BOS = [[2, 5, 8], [3, 4, 7], [2, 6, 7], [4, 6, 8], [3, 5, 6], [2, 3, 8], [5, 7, 8], [2, 4, 5]];
S["mat-11-veri-eksik-kolay"] = (s) => {
  if (s.kurgu === 1) { const va = s.T + s.s * s.u, vb = s.T + s.s * (s.u + s.o), bir = (vb - va) / s.o; let y = va, k = s.u; while (k !== s.c) { const d = s.c > k ? 1 : -1; k += d; y += d * bir; } return y; }
  if (s.kurgu === 2) { const l = [s.a, s.b, s.c]; l.push(4 * s.M - top(l)); const yanlis = ort([...l, l[s.i - 1]]); const liste = [...l, l[s.i - 1]]; return yuv((yanlis * liste.length - l[s.i - 1]) / l.length); }
  if (s.kurgu === 3) { const l = [s.a, s.a + s.p, s.a + s.p + s.q, s.a + s.p + s.q + s.r], kayit = l.map((t, j) => (j === s.i - 1 ? t / 100 : t)); return yuv(ort(kayit.map((t) => (t < 3 ? t * 100 : t)))); }
  if (s.kurgu === 4) { const y = [s.y1, s.y2, s.y3, s.y4, s.y5], nokta = y.map((q, j) => [2 * j + 2, q]), x = PER[s.i - 1].map((k) => 2 * k), puan = (ad) => nokta.find((p) => p[0] === x[ad])[1]; return Math.abs(puan(0) - puan(2)); }
  { let t = 0; for (let x = 1; x <= 9; x++) if (BOS[s.i - 1].indexOf(x) >= 0) t += s.m * x + s.n; return t; }
};
S["mat-11-veri-eksik-orta"] = (s) => {
  if (s.kurgu === 1) { const y = [s.y1, s.y2, s.y3, s.y4, s.y5, s.y6, s.y7], M = (top(y) + y[s.i - 1]) / 8, uyan = y.map((q, j) => [j + 1, q]).filter(([, q]) => Math.abs(ort([...y, q]) - M) < 1e-9); return uyan.length === 1 ? uyan[0][0] * s.d : NaN; }
  if (s.kurgu === 2) { const l = [1, 2, 3, 4, 5, 6].map((x) => s.m * x + s.n), a = s.a - 1, b = a + s.h; [l[a], l[b]] = [l[b], l[a]]; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { const d = l.slice(); [d[i], d[j]] = [d[j], d[i]]; const e = d[1] - d[0]; if (d.every((q, k) => q === d[0] + k * e)) return d[0] + (s.X - 1) * e; } return NaN; }
  if (s.kurgu === 3) { const y = [2 * s.m + s.n + s.p, 4 * s.m + s.n - s.p, 6 * s.m + s.n - s.q, 8 * s.m + s.n + s.q]; return s.m * s.x + s.n - ort(y); }
  if (s.kurgu === 4) { const gercek = yuv((s.w * s.p) / (s.q * s.h), 2); return yuv(ara((v) => Math.abs((s.p * v) / (s.q * s.h) - gercek) < 1e-9, 1, 80)); }
  { const y = [s.y1, s.y2, s.y3, s.y4, s.y5], Q = s.M + (5 * s.M - top(y)) / s.r; return ara((k) => Math.abs(ort([...y, ...Array(k).fill(Q)]) - s.M) < 1e-9, 1, 500); }
};
S["mat-11-veri-eksik-zor"] = (s) => {
  if (s.kurgu === 1) { const x2 = 2 + s.d, X = x2 + s.j, y1 = s.a * s.r, y2 = y1 + s.s * s.r; let en = -1e9, az = 1e9; for (let i = 0; i <= 20; i++) for (let k = 0; k <= 20; k++) { const p = y1 - s.r / 2 + (s.r * i) / 20, q = y2 - s.r / 2 + (s.r * k) / 20, t = p + ((q - p) / (x2 - 2)) * (X - 2); en = Math.max(en, t); az = Math.min(az, t); } return yuv(en - az); }
  if (s.kurgu === 2) { const A = [s.m + s.a + s.h, 2 * s.m + s.a - 2 * s.h, 3 * s.m + s.a + s.h], egim = (k) => { const B = [s.p, s.p + 1, s.p + 2].map((x) => s.m * x + k); return (ort(B) - ort(A)) / (s.p + 1 - 2); }; let k = -500; while (egim(k + 1) < 0) k++; return k; }
  if (s.kurgu === 3) { const Sx = s.N * s.X, Sy = s.N * (s.m * s.X + s.n); return ara((k) => Math.abs(Sy / k - (s.m * Sx) / k - s.n) < 1e-9, 1, 1000); }
  if (s.kurgu === 4) { const l = [2 * s.m + s.n + s.e1, 3 * s.m + s.n - s.e2, 5 * s.m + s.n + s.e3]; l.push(s.m * (16 + s.x) + 5 * s.n - s.k * s.x - s.c - top(l)); return ara((a) => Math.abs(ort([...l, s.k * a + s.c]) - (s.m * ort([2, 3, 5, 6, a]) + s.n)) < 1e-9, 0, 200); }
  { const P = [s.a + 2, s.n + s.m * (s.a + 2)], Q = [s.a + 6, s.n + s.m * (s.a + 6)], e = (Q[1] - P[1]) / (Q[0] - P[0]); let x = P[0], y = P[1]; while (x > 0) { x -= 1; y -= e; } return yuv(y); }
};
S["yazili-mat-11-veri-eksik"] = { parts: (() => {
  const tablo = (s) => [s.m + s.n + s.p, 2 * s.m + s.n - s.q, 3 * s.m + s.n + s.r, null, 5 * s.m + s.n - s.s];
  const silinen = (s) => { const l = tablo(s).filter((v) => v !== null); return ara((v) => Math.abs(ort([...l, v]) - (s.m * 3 + s.n)) < 1e-9, -200, 500); };
  const sens = (s) => [1, 2, 3, 4, 5, 6, 7, 8].map((x) => [s.m * x + s.n, Math.min(s.m * x + s.n, s.m * s.k + s.n)]);
  const cihaz = (s) => [1, 2, 3, 4, 5, 6].map((x) => s.m * x + s.n + (x > 3 ? s.d : 0));
  const art = (s) => { const R = 10 * Math.round((s.m * s.x + s.n) / 10) + s.t, T = s.m * s.x + s.n, l = []; for (let v = R - 5; v <= R + 5 + 1e-9; v += 0.5) l.push(Math.abs(v - T)); return l; };
  const yeni = (s) => [ara((x) => Math.abs((s.N * s.X + x) / (s.N + 1) - (s.X + s.a)) < 1e-9, -200, 500), ara((y) => Math.abs((s.N * s.Y + y) / (s.N + 1) - (s.Y + s.b)) < 1e-9, -500, 1000)];
  const duz = (s) => cihaz(s).map((v, i) => (i >= 3 ? v - (cihaz(s)[3] - cihaz(s)[2] - (cihaz(s)[1] - cihaz(s)[0])) : v));
  return {
    0: (s) => yuv([() => ort([...tablo(s).filter((v) => v !== null), silinen(s)]), () => sens(s)[1][1] - sens(s)[0][1], () => cihaz(s)[3] - cihaz(s)[2] - (cihaz(s)[1] - cihaz(s)[0]), () => { let t = s.n; for (let i = 0; i < s.x; i++) t += s.m; return t; }, () => yeni(s)[0]][s.kurgu - 1]()),
    1: (s) => yuv([() => silinen(s), () => { const l = sens(s); let y = l[1][1]; for (let x = 2; x < 8; x++) y += l[1][1] - l[0][1]; return y; }, () => ort(duz(s)), () => Math.min(...art(s)), () => yeni(s)[1]][s.kurgu - 1]()),
    2: (s) => yuv([() => silinen(s) - (4 * s.m + s.n), () => top(sens(s).map(([g, o]) => g - o)), () => { const d = duz(s), e = d[1] - d[0]; return d[0] + 9 * e; }, () => Math.max(...art(s)), () => { const [x, y] = yeni(s); return y - (s.Y + s.m * (x - s.X)); }][s.kurgu - 1]()),
  };
})() };
module.exports = S;
