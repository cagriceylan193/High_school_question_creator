// Matematik 9 · olasılık ve katı cisim yargıları, iki adımlı hacim (questions/matematik-9-olasilik-kati-yargi.js) için
// bağımsız çözümler: sonuçlar tek tek sayılır, küp yüzleri ve birim küpler gezilir, hacimler dilimlenir.
"use strict";
const S = {};
const PI = Math.PI;
const tam = (n) => Array.from({ length: n }, (_, i) => i + 1);
const yakin = (a, b) => Math.abs(a - b) < 1e-7;
const y4 = (v) => Math.round(v * 1e4) / 1e4;
// z ekseni boyunca dilimleyerek hacim
const dilim = (alan, h) => { let v = 0; const n = 400; for (let i = 0; i < n; i++) v += alan(((i + 0.5) * h) / n) * (h / n); return v; };

S["mat-9-olasilik-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const at = [s.f1, s.f2, s.f3, s.f4, s.f5, s.f6].flatMap((c, i) => Array(c).fill(i + 1)), den = at.filter((v) => v % 2 === 0).length / at.length, teo = tam(6).filter((v) => v % 2 === 0).length / 6;
    return [yakin(at.filter((v) => v === 6).length / at.length, s.Q / 60), s.s2 ? den > teo : den < teo, yakin(tam(6).filter((v) => v === 1).length / 6, s.R / 60)];
  }
  if (k === 2) {
    const c = [...Array(s.r).fill("k"), ...Array(s.b).fill("m"), ...Array(s.y).fill("s")], P = (f) => c.filter(f).length / c.length;
    return [yakin(P((x) => x === "k"), s.Q / s.n), yakin(P((x) => x !== "m"), s.R / s.n), s.s3 ? P((x) => x === "s") > P((x) => x === "k") : P((x) => x === "s") < P((x) => x === "k")];
  }
  if (k === 3) {
    const t = tam(s.n).flatMap((i) => tam(s.n).map((j) => i + j)), say = (v) => t.filter((x) => x === v).length;
    const en = Math.max(...t.map(say)), az = t.filter((x) => x <= s.t).length, cok = t.length - az;
    return [yakin(say(s.t) / t.length, s.Q / (s.n * s.n)), say(s.M) === en, s.s3 ? az > cok : az < cok];
  }
  if (k === 4) {
    const bir = [...Array(s.k1).fill(1), ...Array(s.m1).fill(0)], iki = [...Array(s.k2).fill(1), ...Array(s.m2).fill(0)], P = (l) => l.filter(Boolean).length / l.length;
    const art = P(bir.concat(1));
    return [s.s1 ? P(bir) > P(iki) : P(bir) < P(iki), yakin(P(bir.concat(iki)), s.Q / (s.T1 + s.T2)), s.s3 ? art > P(iki) : art < P(iki)];
  }
  const o = [["kız", 1, s.a], ["kız", 0, s.b], ["erkek", 1, s.c], ["erkek", 0, s.d]].flatMap(([c, g, n]) => Array(n).fill({ c, g })), say = (f) => o.filter(f).length;
  const kiz = say((x) => x.c === "kız"), erk = say((x) => x.c === "erkek");
  return [say((x) => !x.g) === s.Q, say((x) => x.c === "kız" || x.g) === s.R, s.s3 ? kiz > erk : kiz < erk];
} };

S["mat-9-kati-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // açınımı küpe sar: kare merkezlerinin katlanınca baktığı yönler (artı biçimli açınım)
    const yon = [[0, 1, 0], [-1, 0, 0], [0, 0, 1], [1, 0, 0], [0, -1, 0], [0, 0, -1]], l = [s.l0, s.l1, s.l2, s.l3, s.l4, s.l5];
    const nic = (a, b) => yon[l.indexOf(a)].reduce((t, v, i) => t + v * yon[l.indexOf(b)][i], 0);
    const karsi = (a) => l.find((b) => nic(a, b) === -1);
    const yedi = l.every((a) => a + karsi(a) === 7);
    return [karsi(s.A) === s.B, s.s2 ? yedi : !yedi, nic(s.A, s.D) === 0];
  }
  if (k === 2) {
    const sil = (r, h) => dilim(() => PI * r * r, h), koni = (r, h) => { let v = 0; const n = 4000; for (let i = 0; i < n; i++) v += PI * (r * (1 - (i + 0.5) / n)) ** 2 * (h / n); return v; };
    const V = sil(s.r, s.h), es = (a, b) => Math.abs(a - b) / b < 1e-5;
    return [es(V, s.K * koni(s.r, s.h)), es(koni(s.r, s.m * s.h), V), es(sil(2 * s.r, s.h / 2), (s.s3 ? 2 : 1) * V)];
  }
  if (k === 3) {
    const hacim = (a, b, c) => a * b * c, alan = (a, b, c) => [a * b, a * c, b * c].reduce((t, v) => t + 2 * v, 0), n = s.k, a = s.a, b = s.b, c = s.c;
    const f3 = s.s3 ? hacim : alan;
    return [hacim(n * a, n * b, n * c) === s.K * hacim(a, b, c), alan(n * a, n * b, n * c) === s.R * alan(a, b, c), f3(2 * a, b / 2, c) === f3(a, b, c)];
  }
  if (k === 4) {
    const say = [0, 0, 0, 0];
    for (let x = 0; x < s.a; x++) for (let y = 0; y < s.b; y++) for (let z = 0; z < s.c; z++)
      say[[x === 0, x === s.a - 1, y === 0, y === s.b - 1, z === 0, z === s.c - 1].filter(Boolean).length]++;
    return [say[3] === s.Q, say[2] === s.R, say[0] === s.S];
  }
  const r = s.r, kure = dilim((z) => PI * (r * r - (z - r) ** 2), 2 * r), sil = dilim(() => PI * r * r, 2 * r), es = (a, b) => Math.abs(a - b) / b < 1e-4;
  let alanK = 0; const n = 4000; for (let i = 0; i < n; i++) { const t = (PI * (i + 0.5)) / n; alanK += 2 * PI * r * Math.sin(t) * r * (PI / n); }
  return [es(kure / sil, s.Q / 3), es(alanK, 2 * PI * r * 2 * r) === !!s.s2, es(sil - kure, (s.S * r ** 3 * PI) / 3)];
} };

S["mat-9-kati-hacim-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const su = dilim(() => 3 * s.R * s.R, s.H); return y4((s.a * s.b * s.h0 + su) / (s.a * s.b)); }
  if (k === 2) { const metal = dilim(() => PI * s.R * s.R - PI * s.r * s.r, s.Lb), birim = dilim(() => PI * s.s * s.s, 1); return y4(metal / birim); }
  if (k === 3) { const hac = dilim((x) => (s.h1 + ((s.h2 - s.h1) * x) / s.l) * s.w, s.l); let t = 0, dolu = 0; while (dolu < hac - 1e-6) { dolu += s.q; t++; } return t; }
  if (k === 4) { const sil = dilim(() => PI * s.R * s.R, s.H), kure = dilim((z) => PI * (s.r * s.r - (z - s.r) ** 2), 2 * s.r); return Math.round(sil / kure); }
  // eğik su: taban boyunca x ilerledikçe yükseklik H'den h1'e iner; düz kapta boş kalan hacim
  const su = dilim((x) => (s.H + ((s.h1 - s.H) * x) / s.w) * s.dp, s.w);
  return y4((s.w * s.dp * s.H - su) / 1000);
};
module.exports = S;
