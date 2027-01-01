// Bağımsız çözücüler: questions/matematik-9-sayilar-veri.js. Kuvvetler çarpan çarpan sayılır, kökler
// tam sayı aranarak bulunur, özdeşlikler doğrudan sayıyla hesaplanır, veriler listeye dökülüp işlenir.
const S = {};
const P = (i, ...l) => l[i - 1];
const kuvvetUs = (taban, deger) => { let k = 0, v = 1; while (v < deger) { v *= taban; k++; } return v === deger ? k : NaN; };
const kokTam = (n) => { for (let r = 0; r <= 100000; r++) { if (r * r === n) return r; if (r * r > n) return NaN; } return NaN; };
const ortanca = (l) => { const a = [...l].sort((x, y) => x - y); return a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2; };
const ort = (l) => l.reduce((t, x) => t + x, 0) / l.length;
S["mat-9-uslu-gosterim-kolay"] = (s) => {
  if (s.kurgu === 1) { let h = 1; for (let i = 0; i < s.n; i++) h *= 2; return h; }
  if (s.kurgu === 2) return kuvvetUs(s.t, Math.pow(s.t, s.a) * Math.pow(s.t, s.b));
  if (s.kurgu === 3) return kuvvetUs(s.t, Math.pow(Math.pow(s.t, s.a), s.b));
  if (s.kurgu === 4) { const k = Math.pow(2, s.a); return kuvvetUs(2, k * k * k); }
  return kuvvetUs(3, Math.round(Math.pow(3, s.b) / Math.pow(3, s.a)));
};
S["mat-9-koklu-gosterim-kolay"] = (s) => {
  if (s.kurgu === 1) return kokTam(s.m * s.m);
  if (s.kurgu === 2) { const N = s.k * s.m * s.m; for (let a = 100; a >= 1; a--) if (N % (a * a) === 0 && N / (a * a) === s.k) return a; return NaN; }
  if (s.kurgu === 3) return kokTam(s.p * s.p * s.k * s.q * s.q * s.k);
  if (s.kurgu === 4) { let k = 0; while ((k + 1) * (k + 1) <= s.n) k++; return k; }
  const ikinci = kokTam((s.k * s.m * s.m) / s.k); return s.a + s.b * ikinci;
};
S["mat-9-ozdeslik-kolay"] = (s) => {
  if (s.kurgu === 1) { const x = 7; return ((x + s.a) * (x + s.a) - x * x - s.a * s.a) / x; }
  if (s.kurgu === 2) { const n = 10 * s.m + s.d; return n * n; }
  if (s.kurgu === 3) return s.a * s.a - (s.a - s.d) * (s.a - s.d);
  if (s.kurgu === 4) { for (let m = 0; m <= 100; m++) { const x = 17; if ((x - s.a) * (x + m) === x * x - s.a * s.a) return m; } return NaN; }
  { const x = 13; return ((x + s.a) * (x + s.b) - x * x - s.a * s.b) / x; }
};
S["mat-9-ozdeslik-model-zor"] = (s) => {
  if (s.kurgu === 1) { for (let a = 1; a < 50; a++) for (let b = 1; b < 50; b++) if ((a + b) * (a + b) === (s.x + s.z) * (s.x + s.z) && (a - b) * (a - b) === (s.x - s.z) * (s.x - s.z)) return a * b; return NaN; }
  if (s.kurgu === 2) { const artis = 2 * s.d * s.x + s.d * s.d; for (let x = 1; x < 200; x++) if ((x + s.d) * (x + s.d) - x * x === artis) return x; return NaN; }
  if (s.kurgu === 3) { const t = Math.pow(10, s.k); return (t - s.m) * (t + s.m); }
  if (s.kurgu === 4) { for (let m = 0; m < 50; m++) if (2 * m === 2 * s.a) return m * m; return NaN; }
  return kokTam(s.n * (s.n + 1) * (s.n + 2) * (s.n + 3) + 1);
};
S["mat-9-merkezi-egilim-kolay"] = (s) => {
  if (s.kurgu === 1) return ortanca([s.d, s.a, s.e, s.c, s.b]);
  if (s.kurgu === 2) { const C = [s.c1, s.c2, s.c3, s.c4, s.c5]; let bi = 0; C.forEach((c, i) => { if (c > C[bi]) bi = i; }); return s.x0 + bi; }
  if (s.kurgu === 3) return ort([s.a, s.b, s.c, s.d, s.e]);
  if (s.kurgu === 4) { const l = [s.a, s.b, s.c, s.d, s.e, s.g]; return Math.max(...l) - Math.min(...l); }
  for (let v = 0; v <= 200; v++) if (ort([s.a, s.b, s.c, v]) === s.m) return v; return NaN;
};
const acik = (F, x0) => { const l = []; F.forEach((c, i) => { for (let k = 0; k < c; k++) l.push(x0 + i); }); return l; };
S["mat-9-siklik-tablosu-kolay"] = (s) => {
  if (s.kurgu === 1) return ort(acik([s.f0, s.f1, s.f2, s.f3], 0));
  if (s.kurgu === 2) return ortanca(acik([s.f1, s.f2, s.f3, s.f4, s.f5], 1));
  if (s.kurgu === 3) { const l = acik([s.f1, s.f2, s.f3, s.f4, s.f5], s.x0); return Math.max(...l) - Math.min(...l); }
  if (s.kurgu === 4) return acik([s.f0, s.f1, s.f2, s.f3, s.f4], 0).reduce((t, x) => t + x, 0);
  const F = [s.f1, s.f2, s.f3, s.f4, s.f5]; return Math.max(...F) - Math.min(...F);
};
S["mat-9-veri-karsilastir-kolay"] = (s) => {
  if (s.kurgu === 1) return Math.abs(ort([s.a1, s.a2, s.a3]) - ort([s.b1, s.b2, s.b3]));
  if (s.kurgu === 2) { const l = Array.from({ length: s.n }, (_, i) => s.m + (i % 2 ? 1 : -1) * (i < s.n - (s.n % 2) ? 1 : 0)); return ort(l.map((x) => x + s.c)); }
  if (s.kurgu === 3) { const l = Array(s.n).fill(s.m); l.push(s.m + s.k * (s.n + 1)); return ort(l); }
  if (s.kurgu === 4) { const l = [s.lo, s.lo + s.R, s.lo + Math.floor(s.R / 2)].map((x) => x * s.k); return Math.max(...l) - Math.min(...l); }
  const A = [s.a1, s.a2, s.a3, s.a4], B = [s.b1, s.b2, s.b3, s.b4]; return Math.abs((Math.max(...A) - Math.min(...A)) - (Math.max(...B) - Math.min(...B)));
};
module.exports = S;
