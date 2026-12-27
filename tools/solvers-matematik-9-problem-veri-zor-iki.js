// Matematik 9 · hareket, yüzde-karışım ve açık uçlu veri (questions/matematik-9-problem-veri-zor-iki.js) için bağımsız
// çözümler: hareket zaman ilerletilerek, yüzdeler aday değerler taranarak, veri soruları liste kurulup sayılarak.
"use strict";
const S = {};
const ara = (f, lo, hi, adim = 1) => { for (let i = 0; lo + i * adim <= hi + 1e-9; i++) if (f(lo + i * adim)) return lo + i * adim; return NaN; };
const yuv = (x) => Math.round(x * 1e8) / 1e8;
// ikiye bölme: artan f için kök
const kokBul = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return yuv(lo); };

S["mat-9-hareket-zor-iki"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const t1 = kokBul((t) => s.v1 * t - s.D, 0, 100), t2 = kokBul((t) => s.v2 * t - s.D, 0, 100); return yuv((t2 - t1) * 60); }
  if (k === 2) {
    for (let v1 = 1; v1 <= 600; v1++) { const v2 = v1 - s.L / s.T1; if (v2 > 0 && Math.abs((v1 + v2) * s.t - s.L) < 1e-9) return v1; }
    return NaN;
  }
  if (k === 3) return kokBul((w) => s.D / s.v - (s.t1 + s.m / 60 + (s.D - s.v * s.t1) / w), 1, 1000);
  if (k === 4) { const bant = 1 / s.t2, yuru = 1 / s.t1 - bant; return yuv(1 / yuru); }
  const t = kokBul((z) => (s.vw * z - (2 * s.D - s.vb * z)), 0, 100); return yuv(s.vw * t);
};

S["mat-9-yuzde-karisim-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara((F) => Math.abs(F * (1 + s.p / 100) * (1 - s.q / 100) - F - s.D) < 1e-6, 100, 10000);
  if (k === 2) { const tuz = (s.M * s.s) / 100 + s.t, su = s.M - (s.M * s.s) / 100 - s.e; return yuv((100 * tuz) / (tuz + su)); }
  if (k === 3) { const doviz = s.T / s.a, alis = s.b + (s.b * s.p) / 100; return yuv(doviz * alis - s.T); }
  if (k === 4) { const once = 1000 / 1, sonra = (1000 * (1 + s.p / 100)) / (1 + s.q / 100); return yuv((100 * (once - sonra)) / once); }
  return kokBul((z) => s.a * (s.p / 100) + (100 - s.a) * (z / 100) - s.r, -100, 500);
};

const liste = (sayilar, deger) => sayilar.flatMap((c, i) => Array(c).fill(deger(i)));
const ortanca = (v) => { const a = [...v].sort((x, y) => x - y), n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; };
const top = (v) => v.reduce((a, b) => a + b, 0);
const eksik = (s) => ara((z) => Math.abs((s.p1 + s.p2 + s.p3 + s.p4 + s.p5 + z) / 6 - s.ort) < 1e-9, 0, 500);
S["yazili-mat-9-veri-rapor"] = { parts: {
  0: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) { const q1 = s.m + s.a, q3 = q1 + s.b + s.c; return q3 - q1; }
    if (k === 2) return s.N - liste([s.c1, s.c2, s.c4, s.c5], () => 1).length;
    if (k === 3) return eksik(s);
    if (k === 4) return (s.t + s.r * s.m - s.t) / (s.t + s.m - s.t);
    return liste([s.f1, s.f2, s.f3, s.f4, s.f5], (i) => 36 + i).length;
  },
  1: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) { const v = [s.m, s.m + s.a, s.m + s.a + s.b, s.m + s.a + s.b + s.c, s.m + s.a + s.b + s.c + s.d]; return Math.max(...v) - Math.min(...v); }
    if (k === 2) { const v = liste([s.c1, s.c2, s.c3, s.c4, s.c5], (i) => 10 * i + 5); return (100 * v.filter((x) => x >= 30).length) / v.length; }
    if (k === 3) { const v = [s.p1, s.p2, s.p3, eksik(s), s.p4, s.p5]; return Math.max(...v) - Math.min(...v); }
    if (k === 4) return (s.t + s.r * s.m) / (s.t + s.m);
    const v = liste([s.f1, s.f2, s.f3, s.f4, s.f5], (i) => 36 + i); return top(v) / v.length;
  },
  2: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) return s.m + s.a + s.b + s.c + s.d + s.e - s.m;
    if (k === 2) { const v = liste([s.c1, s.c2, s.c3, s.c4, s.c5], (i) => 10 * i); return ortanca(v); }
    if (k === 3) { const v = [s.p1, s.p2, s.p3, eksik(s), s.p4, s.p5, s.yeni]; return top(v) / v.length; }
    if (k === 4) { const A = s.t + s.m, B = s.t + s.r * s.m; return (100 * (B - A)) / A; }
    return ortanca(liste([s.f1, s.f2, s.f3, s.f4, s.f5], (i) => 36 + i));
  },
} };
module.exports = S;
