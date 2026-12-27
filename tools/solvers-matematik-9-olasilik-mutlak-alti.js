// questions/matematik-9-olasilik-mutlak-alti.js için bağımsız çözümler: olasılıklar bütün sonuçlar
// tek tek sayılarak, mutlak değer soruları aralıklar taranarak denetlenir.
"use strict";
const S = {};
const seq = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const say = (l, p) => l.filter(p).length;
const y6 = (v) => Math.round(v * 1e6) / 1e6;

S["mat-9-olasilik-orta-alti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    for (let R = 0; R <= s.m; R++) for (let B = 0; R + B <= s.m; B++) if (s.m - R === s.a && s.m - B === s.b) return (s.m - R - B) / s.m;
    return NaN;
  }
  if (k === 2) {
    const p = y6(2 * s.x * s.x / (s.a * s.a));
    // birim kareler ortasından nokta taraması (ince ızgara)
    for (let t = 1; t <= s.a / 2; t++) { let n = 0; const N = s.a * 4; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const u = (i + 0.5) / 4, v = (j + 0.5) / 4, du = Math.min(u, s.a - u), dv = Math.min(v, s.a - v); if (du + dv < t - 1e-9) n++; else if (Math.abs(du + dv - t) < 1e-9) n += 0.5; } if (Math.abs(n / (N * N) - p) < 1e-4) return t; }
    return NaN;
  }
  if (k === 3) {
    let hasar = 0; for (let paket = 0; paket < 10000; paket++) { const depoK = paket % 100 < s.a, sira = Math.floor(paket / 100); if (sira < (depoK ? s.p : s.q)) hasar++; }
    return hasar / 100;
  }
  if (k === 4) {
    const atis = [...seq(1, s.n1).map((i) => i <= s.k1), ...seq(1, s.n2).map((i) => i <= s.k2)];
    return say(atis, Boolean) * (s.M / atis.length);
  }
  const hedef = (s.x + s.e) / (s.x + s.e + s.m);
  for (let r = 0; r < 200; r++) { const t = [...Array(r + s.e).fill("K"), ...Array(s.m).fill("M")]; if (Math.abs(say(t, (c) => c === "K") / t.length - hedef) < 1e-9) return r; }
  return NaN;
};

S["mat-9-olasilik-zor-alti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const t = [...Array(s.r).fill("K"), ...Array(s.m).fill("M"), ...Array(s.y).fill("Y")]; let n = 0, f = 0;
    t.forEach((a, i) => t.forEach((b, j) => { if (i !== j) { n++; if (a !== b) f++; } })); return f / n;
  }
  if (k === 2) { const kalan = seq(1, s.N).filter((c) => c % s.d !== 0); return say(kalan, (c) => c % 2 === 0) / kalan.length; }
  if (k === 3) { let n = 0, f = 0; for (const a of [s.u1, s.u2, s.u3]) for (const b of [s.v1, s.v2, s.v3, s.v4]) { n++; if (a + b > s.T) f++; } return f / n; }
  if (k === 4) {
    for (let z = 0; z <= s.D; z++) if (s.a + s.b + z + s.k * z === s.D) { const c = [...Array(s.a).fill("K"), ...Array(s.k * z).fill("M"), ...Array(z).fill("S"), ...Array(s.b).fill("Y")]; return say(c, (r) => r === "K" || r === "M") / c.length; }
    return NaN;
  }
  const z = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) z.push(i + j);
  const e = say(z, (v) => v <= s.t), c = say(z, (v) => v > s.t);
  for (let x = 1; x <= 1000; x++) if (x * e === s.y * c) return x;
  return NaN;
};

const p = (f, n = [0, 1, 2, 3]) => ({ parts: Object.fromEntries(n.map((i) => [i, (s) => y6(f(s)[i]())])) });
S["yazili-mat-9-mutlak-proje"] = p((s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const K = [1, 2, 3, 4].map((i) => s.G + s["a" + i]), Lm = [1, 2, 3, 4].map((i) => s.G + s["b" + i]), uygun = seq(s.G - s.t, s.G + s.t);
    const sapma = (m) => Math.max(m - s.G, s.G - m);
    return [() => Math.max(...K.map(sapma)), () => say([...K, ...Lm], (m) => uygun.includes(m)), () => K.reduce((t, m) => t + sapma(m), 0) / K.length, () => { let t = 0; while (!Lm.every((m) => m >= s.G - t && m <= s.G + t)) t++; return t; }];
  }
  if (k === 2) {
    const uz = (x, kat) => Math.abs(x - kat), katlar = seq(1, 20);
    let en = katlar[0]; const enUzak = (x) => Math.max(uz(x, s.a), uz(x, s.b), uz(x, s.c)); katlar.forEach((x) => { if (enUzak(x) < enUzak(en)) en = x; });
    const cagri = [...Array(s.n1).fill(s.a), ...Array(s.n2).fill(s.b), ...Array(s.n3).fill(s.c)], yol = (x) => cagri.reduce((t, kat) => t + uz(x, kat), 0);
    return [() => en, () => enUzak(en), () => yol(s.b), () => yol(s.c)];
  }
  if (k === 3) {
    const T = [1, 2, 3, 4, 5].map((i) => s.N + s["k" + i]), d = T.map((t) => (t > s.N ? t - s.N : s.N - t));
    return [() => Math.max(...d), () => d.reduce((a, b) => a + b, 0) / 5, () => say(d, (x) => x > s.e), () => s.N - Math.max(...d)];
  }
  if (k === 4) {
    // ızgarada genişlik öncelikli arama
    const bfs = (a, b) => { const D = new Map([[a.join(), 0]]), q = [a]; while (q.length) { const [x, y] = q.shift(); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = [x + i, y + j]; if (n[0] < 0 || n[0] > 9 || n[1] < 0 || n[1] > 7 || D.has(n.join())) continue; D.set(n.join(), D.get([x, y].join()) + 1); q.push(n); } } return D.get(b.join()); };
    const A = [s.ax, s.ay], B = [s.bx, s.by], C = [s.cx, s.cy], ab = bfs(A, B) * 120, acb = (bfs(A, C) + bfs(C, B)) * 120;
    return [() => ab, () => ab / 60, () => acb, () => acb - ab];
  }
  // araba: kapıya göre konum adım adım
  const konum = (t) => s.v * t - s.v * s.t0, d = (t) => Math.max(konum(t), -konum(t)), X = seq(0, 100 * s.son).map((i) => i / 100);
  const yakin = X.filter((t) => d(t) <= s.M + 1e-9);
  return [() => (d(0) - d(1)) / 1, () => d(s.son), () => yakin[0], () => yakin[yakin.length - 1] - yakin[0]];
});

module.exports = S;
