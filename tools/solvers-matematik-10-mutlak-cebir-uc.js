// Matematik · questions/matematik-10-mutlak-cebir-uc.js için bağımsız çözümler: alanlar ince dilimlerle, kesişimler ve
// kökler tarama/ikiye bölme ile, parametreler değerleri tek tek deneyerek bulunur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
// [a, b] aralığındaki işaret değiştiren kökler (ikiye bölme)
const kokler = (fn, a, b, n = 4000) => {
  const r = [], h = (b - a) / n;
  for (let i = 0; i < n; i++) {
    let u = a + i * h + 1e-7, v = a + (i + 1) * h + 1e-7;
    if (fn(u) === 0) { r.push(u); continue; }
    if (fn(u) * fn(v) < 0) { for (let j = 0; j < 60; j++) { const m = (u + v) / 2; if (fn(u) * fn(m) <= 0) v = m; else u = m; } r.push((u + v) / 2); }
  }
  return r;
};

S["mat-10-mutlak-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const f = (x) => Math.abs(x - s.a) + Math.abs(x - s.b), h = 1 / 200;
    let t = 0;
    for (let x = -100 + h / 2; x < 100; x += h) t += Math.max(0, s.c - f(x)) * h;
    return Math.round(t * 1000) / 1000;
  }
  if (k === 2) {
    let r = 0; for (let x = 1; x <= 100; x++) if (x * x === s.m * x + s.n) r = x;
    const A = [-r, r * r], B = [r, r * r];
    return Math.abs(A[0] * B[1] - B[0] * A[1]) / 2;
  }
  if (k === 3) {
    let say = 0;
    for (let kk = -5; kk <= 120; kk++) {
      const g = (x) => Math.abs(x * x - 2 * s.p * x + s.c) - kk;
      if (kokler(g, s.p - 25, s.p + 25, 5000).length === 4) say++;
    }
    return say;
  }
  if (k === 4) { let t = 0; for (let i = -200; i <= 200; i++) { const x = i / 2; if (Math.abs(x - s.a) - Math.abs(x - s.b) === x - s.c) t += x; } return t; }
  for (let c = 0; c <= 40; c++) {
    const r = []; for (let i = -200; i <= 200; i++) { const x = i / 2; if (Math.abs(Math.abs(x - s.a) - s.b) === c) r.push(x); }
    if (r.length === 3) return Math.max(...r);
  }
  return NaN;
};

// açık uçlu modeller: her bölüm ayrı hesaplanır
const bisect = (g, a, b) => { for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (g(a) * g(m) <= 0) b = m; else a = m; } return yuv((a + b) / 2); };
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const h = (x) => (s.p / s.q) * Math.abs(x - s.c), H = s.p * s.t;
    const sol = () => bisect((x) => h(x) - H, s.c - 10000, s.c), sag = () => bisect((x) => h(x) - H, s.c, s.c + 10000);
    const alan = () => { let t = 0; const a = sol(), b = sag(), n = 2000, d = (b - a) / n; for (let i = 0; i < n; i++) t += (H - h(a + (i + 0.5) * d)) * d; return yuv(Math.round(t * 100) / 100); };
    return [() => yuv(h(0)), () => yuv(sag() - sol()), alan, () => yuv(Math.hypot(sol() - s.c, H) + Math.hypot(sag() - s.c, H))];
  }
  if (k === 2) {
    const y = (x) => 0.75 * Math.abs(x - s.p);
    const yol = () => yuv(Math.hypot(s.p, y(0)) + Math.hypot(s.w - s.p, y(s.w)));
    const nokta = () => { const h = 3 * s.hv; return yuv(bisect((x) => y(x) - h, 0, s.p) + bisect((x) => y(x) - h, s.p, s.w)); };
    const yeniP = () => bisect((x) => (y(0) + 3) - 0.75 * x, 0, 1000);
    return [() => yuv(y(0) + y(s.w)), yol, nokta, yeniP];
  }
  if (k === 3) {
    const d = (t) => Math.abs(s.D - s.m * t);
    const gecis = () => bisect((t) => s.D - s.m * t, 0, 1000);
    const sure = () => { let n = 0; const h = 0.001; for (let t = h / 2; t < 200; t += h) if (d(t) <= s.r) n++; return Math.round(n * h * 100) / 100; };
    return [gecis, () => yuv(d(gecis() + s.e)), sure, () => bisect((t) => d(t) - d(0), gecis(), 1000)];
  }
  if (k === 4) {
    const y = (x) => s.hh - 0.75 * Math.abs(x - s.c);
    const uzun = (h) => yuv(bisect((x) => y(x) - h, s.c, s.c + 1000) - bisect((x) => y(x) - h, s.c - 1000, s.c));
    return [() => yuv(y(0)), () => yuv(y(s.c + 4 * s.u)), () => uzun(s.hh - 3 * s.z), () => yuv(Math.hypot(s.c, y(s.c) - y(0)) + Math.hypot(s.c, y(s.c) - y(2 * s.c)))];
  }
  const h = (t) => s.A - 0.5 * Math.abs(t - s.Tt);
  const izin = () => { const r = []; for (let i = 0; i <= 1200; i++) if (h(i / 100) >= s.A - s.k - 1e-9) r.push(i / 100); return r; };
  return [() => yuv(h(0)), () => yuv(h(12)), () => { const r = izin(); return yuv(r[r.length - 1] - r[0]); }, () => { const r = izin(); return r[r.length - 1]; }];
};
S["yazili-mat-10-mutlak-model"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };

S["mat-10-cebir-zor-iki"] = (s) => {
  const k = s.kurgu || 1;
  const kok = (b, c) => kokler((x) => x * x - b * x + c, -1, b + 1, 20000);
  if (k === 1) { const [u, v] = kok(s.s, s.p); return yuv((u + s.k) * (v + s.k)); }
  if (k === 2) { const [u, v] = kok(s.s, s.p); return 1 / (u * u) + 1 / (v * v); }
  if (k === 3) { for (let m = 0; m <= 600; m += 0.25) { const r = kok(s.s, m); if (r.length === 2 && Math.abs(r[1] - r[0] - s.g) < 1e-6) return m; } return NaN; }
  if (k === 4) { let t = 0; const B = s.r + s.t, C = s.r * s.t; for (let x = 0; x <= 400; x++) if (Math.abs(x - B * Math.sqrt(x) + C) < 1e-9) t += x; return t; }
  for (let m = 1; m <= 600; m++) { const r = kok(s.S, m); if (r.length === 2 && Math.abs(r[1] - s.k * r[0]) < 1e-6) return m; }
  return NaN;
};
module.exports = S;
