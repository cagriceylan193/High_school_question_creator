// Matematik · questions/matematik-12-veri-temizleme.js için bağımsız çözümler: kayıtlar dizilere konur, boş, çift,
// olanaksız ya da yanlış birimli olanlar tek tek ayıklanır; kalanlar sayılıp toplanır, gerekirse sıralanır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((a, b) => a + b, 0);
const ort = (l) => top(l) / l.length;
const tekil = (kayit) => { const gor = new Set(); return kayit.filter((r) => { const k = JSON.stringify(r); if (gor.has(k)) return false; gor.add(k); return true; }); };

S["mat-12-veri-temizleme-kolay"] = (s) => {
  if (s.kurgu === 1) { const formlar = [...Array(s.N - s.b).fill("dolu"), ...Array(s.b).fill("bos")].filter((x) => x === "dolu"); return yuv((100 * s.E) / formlar.length); }
  if (s.kurgu === 2) return top(tekil([["P", s.s1], ["S", s.s2], ["C", s.s3], ["C", s.s3], ["E", s.s4], ["F", s.s5]]).map((r) => r[1]));
  if (s.kurgu === 3) { const kayit = [[s.a, "cm"], [s.b, "cm"], [s.c, "cm"], [s.e / 100, "m"], [s.d, "cm"]]; return yuv(ort(kayit.map(([x, b]) => (b === "m" ? x * 100 : x)))); }
  if (s.kurgu === 4) return yuv(ort([s.h1, s.h2, s.z, s.h3, s.h4, s.h5].filter((x) => x >= 0 && x <= 100)));
  const A = Array.from({ length: s.a }, (_, i) => "k" + i), B = Array.from({ length: s.b }, (_, i) => "k" + (s.a - s.c + i));
  return new Set([...A, ...B]).size;
};
S["mat-12-veri-temizleme-orta"] = (s) => {
  if (s.kurgu === 1) { const gor = [s.b4, s.b1, s.b5, s.b2], eksik = s.T - top(gor); const l = [...gor, eksik].sort((a, b) => a - b); return l[2]; }
  if (s.kurgu === 2) { const l = [s.m - s.r1, s.m + s.r3, s.m - s.r2, s.m, s.m + s.D + s.e, s.m + s.r4, s.m - s.r5]; const sir = [...l].sort((a, b) => a - b), med = sir[3]; return yuv(ort(l.filter((x) => Math.abs(x - med) <= s.D))); }
  if (s.kurgu === 3) { let memnun = 0; const yan = (s.N * s.r) / 100; for (let i = 0; i < yan; i++) if (i < (yan * s.p) / 100) memnun++; return yuv((100 * memnun) / s.N); }
  if (s.kurgu === 4) { const topl = s.n * s.M - s.k * s.r + s.k * (6 - s.r); return yuv(topl / s.n); }
  const insan = s.V - s.B; return yuv((100 * s.P) / insan);
};
S["mat-12-veri-temizleme-zor"] = (s) => {
  if (s.kurgu === 1) { const gun = Array.from({ length: s.n }, (_, i) => (i < s.m ? s.c : 0)); return yuv(s.M - top(gun) / s.n); }
  if (s.kurgu === 2) { const puan = s.n1 * s.m1 + s.n2 * s.m2 - s.k * s.m3, kisi = s.n1 + s.n2 - s.k; return yuv(puan / kisi); }
  if (s.kurgu === 3) { const p = s.r / 100; return yuv(p * s.a + (1 - p) * s.b); }
  if (s.kurgu === 4) { const ogr = s.N - s.k, evet = s.Y - s.d; return yuv((100 * evet) / ogr); }
  let n = s.N; n -= (n * s.a) / 100; n -= (n * s.b) / 100; return yuv(n - s.c);
};
S["yazili-mat-12-veri-temizleme"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(ort([s.s1, s.s2, s.z, s.s3, s.s4, s.s5]));
    if (s.kurgu === 2) return s.N - s.k;
    if (s.kurgu === 3) return yuv((1000 * s.g1 + 1000 * s.g2) / 1000);
    if (s.kurgu === 4) return yuv((s.N * s.r) / 100);
    return yuv(s.N - (s.N * s.a) / 100);
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(ort([s.s1, s.s2, s.z, s.s3, s.s4, s.s5].filter((x) => x <= 24)));
    if (s.kurgu === 2) return yuv(s.T - s.k * s.dv);
    if (s.kurgu === 3) return yuv(top([s.a, 1000 * s.g1, s.b, s.c, 1000 * s.g2, s.d].map((x) => (x >= 100 ? x / 1000 : x))));
    if (s.kurgu === 4) { const p = s.r / 100; return yuv(p * s.a + (1 - p) * s.b); }
    let n = s.N; n -= (n * s.a) / 100; n -= (n * s.b) / 100; return yuv(n);
  },
  2: (s) => {
    if (s.kurgu === 1) { const l = [s.s1, s.s2, s.z, s.s3, s.s4, s.s5]; return yuv(ort(l) - ort(l.filter((x) => x <= 24))); }
    if (s.kurgu === 2) return yuv((s.T - s.k * s.dv) / (s.N - s.k));
    if (s.kurgu === 3) return yuv(ort([s.a, 1000 * s.g1, s.b, s.c, 1000 * s.g2, s.d].map((x) => (x >= 100 ? x / 1000 : x))));
    if (s.kurgu === 4) { const p = s.r / 100; return yuv(s.a - (p * s.a + (1 - p) * s.b)); }
    let n = s.N; n -= (n * s.a) / 100; n -= (n * s.b) / 100; return yuv((100 * (n - s.c)) / s.N);
  },
} };
module.exports = S;
