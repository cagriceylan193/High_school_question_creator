// Matematik · questions/matematik-11-trig-sinama.js için bağımsız çözümler: eşitlikler ve eşitsizlikler açı açı taranır,
// tanımsız açılar ve periyotlar sayısal olarak denenip sayılır.
"use strict";
const S = {};
const R = Math.PI / 180;
const sn = (a) => Math.sin(a * R), cs = (a) => Math.cos(a * R);
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ayni = (u, v) => Math.abs(u - v) < 1e-7;
// [0, son] aralığında kx ≡ 90 (mod 180) olan açılar: tam sayı aritmetiğiyle (x = 90·j/k)
const tanimsiz = (k, son) => { const L = []; for (let j = 1; 90 * j <= son * k; j += 2) L.push((90 * j) / k); return L; };
// x derece için esas periyot: 1/60 derecelik adımlarla ilk tutan kaydırma
const periyot = (g, son = 2160) => { for (let n = 1; n <= son * 60; n++) { const T = n / 60; if ([0, 7.3, 31.1, 77.7, 123.4, 200.9].every((x) => ayni(g(x + T), g(x)))) return T; } return NaN; };
// d(x)=0 köklerini [a, b) aralığında bulur: ince ağda sıfır ya da işaret değişimi
const kokSay = (d, a, b, adim) => { const N = Math.round((b - a) / adim); const K = []; const ekle = (x) => { if (x < b - 1e-6 && !K.some((y) => Math.abs(y - x) < 1e-4)) K.push(x); }; for (let i = 0; i < N; i++) { const x = a + i * adim, u = d(x), v = d(x + adim); if (Math.abs(u) < 1e-9) ekle(x); else if (u * v < 0) { let p = x, q = x + adim; for (let n = 0; n < 60; n++) { const m = (p + q) / 2; if (d(p) * d(m) <= 0) q = m; else p = m; } ekle((p + q) / 2); } } return K.length; };

S["mat-11-trig-sinama-kolay"] = (s) => {
  if (s.kurgu === 1) { const e = [s.p, s.q, s.r], d = [0, 1, 2, 3].map((j) => (j === s.i - 1 ? s.s * s.y : e.shift())), t = [30, 90, 210, 270], model = (a) => s.c + 2 * s.h * sn(a), olcum = t.map((a, j) => Math.round(model(a)) + d[j]); return yuv(Math.max(...t.map((a, j) => Math.abs(olcum[j] - model(a))))); }
  if (s.kurgu === 2) return yuv(periyot((x) => Math.abs(cs(s.k * x)) + s.c, 180), 5);
  if (s.kurgu === 3) { for (let c = 1; c < 360; c++) { let ok = true; for (let x = 0; x < 360; x += 7) if (!ayni(s.a * cs(x - c), s.a * sn(x + s.d))) { ok = false; break; } if (ok) return c; } return NaN; }
  if (s.kurgu === 4) { const L = [0.5, Math.SQRT1_2, Math.sqrt(3) / 2][s.t - 1]; let x = 1; while (!(sn(x / s.k) > L + 1e-9)) x++; return x; }
  { let n = 0; for (let x = 180 * s.m; x <= 180 * s.n; x++) if (ayni(sn(2 * x), 2 * sn(x))) n++; return n; }
};
S["mat-11-trig-sinama-orta"] = (s) => {
  if (s.kurgu === 1) { const v1 = sn(30 * s.t1), v2 = sn(30 * s.t2), h1 = s.c + s.h, h2 = s.c - s.h, a = (h1 - h2) / (v1 - v2), c = h1 - a * v1; return yuv(c + a * sn(30 * s.t3), 5); }
  if (s.kurgu === 2) { let t = 0; for (let k = s.b - s.a - 2; k <= s.b + s.a + 2; k++) { let n = 0; for (let x = 0; x <= 360; x++) { const u = s.a * sn(x) + s.b - k, v = s.a * sn(x + 1) + s.b - k; if (Math.abs(u) < 1e-9) n++; else if (x < 360 && u * v < 0 && Math.abs(v) > 1e-9) n++; } if (n !== 0 && n !== 2) t += k; } return t; }
  if (s.kurgu === 3) { let en = null; for (let M = 0; M <= 900; M++) if (tanimsiz(s.b, M).length === s.K) en = M; return en; }
  if (s.kurgu === 4) { let n = 0; for (let k = 1; k <= s.N; k++) if ([0, 11, 37, 101].every((x) => ayni(sn(k * (x + s.P)), sn(k * x)))) n++; return n; }
  { let en = 0; for (let a = 1; a <= 100; a++) { let ok = true; for (let x = s.L; x <= s.U; x++) if (!(s.b + a * sn(x) > 1e-9)) { ok = false; break; } if (ok) en = a; } return en; }
};
S["mat-11-trig-sinama-zor"] = (s) => {
  if (s.kurgu === 1) {
    const x = [0, 30, 90, 210, 270], h = [s.c, s.c + s.h, s.c + 2 * s.h, s.c - s.h, s.c - 2 * s.h]; h[s.w - 1] += s.e;
    for (let w = 0; w < 5; w++) { const o = [0, 1, 2, 3, 4].filter((j) => j !== w), [i, j] = o, a = (h[j] - h[i]) / (sn(x[j]) - sn(x[i])), c = h[i] - a * sn(x[i]); if (o.every((m) => ayni(c + a * sn(x[m]), h[m]))) return yuv(c + a * sn(x[w]), 5); }
    return NaN;
  }
  if (s.kurgu === 2) return kokSay((x) => sn(s.k * x) - sn(x), 0, 360 * s.p, 0.25);
  if (s.kurgu === 3) return yuv(periyot((x) => s.a * sn(s.m * x) + cs(s.n * x), 360), 5);
  if (s.kurgu === 4) { const L = [...tanimsiz(s.a, 360), ...tanimsiz(s.b, 360)].sort((p, q) => p - q); return L.filter((x, i) => !i || x - L[i - 1] > 1e-7).length; }
  { const işaret = s.i === 2 || s.i === 4 ? -1 : 1, f = (x) => işaret * s.a * (s.i < 3 ? cs(s.k * x) : sn(s.k * x)), g = (x, c) => s.a * (s.i < 3 ? sn(s.k * (x + c)) : cs(s.k * (x + c)));
    let t = 0; const adim = 360 * s.k; for (let n = 1; n < 360 * s.k; n++) { const c = n / s.k; if ([0, 13, 50, 99].every((x) => ayni(f(x), g(x, c)))) t += c; } return yuv(t, 4); }
};
S["yazili-mat-11-trig-sinama"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(tanimsiz(s.k, 360)[0], 12);
    if (s.kurgu === 2) return yuv(periyot((x) => sn(x / s.k), 2600), 5);
    if (s.kurgu === 3) return yuv(Math.abs(s.a * sn(30 * 3) - s.a * sn(s.j * 3)), 6);
    if (s.kurgu === 4) { let az = 1e9; for (let x = 0; x <= 360; x += 0.5) az = Math.min(az, s.b + 2 * s.b * sn(s.k * x)); return yuv(az); }
    { const x = -s.th / s.k; return yuv(Math.abs(sn(s.k * x)) - sn(Math.abs(s.k * x))); }
  },
  1: (s) => {
    if (s.kurgu === 1) return tanimsiz(s.k, 180 * s.p).length;
    if (s.kurgu === 2) { let n = 0; for (let x = 0; x <= 360 * s.k * s.p; x++) if (Math.abs(sn(x / s.k)) < 1e-9) n++; return n; }
    if (s.kurgu === 3) { let n = 0; for (let t = 1; t <= s.N; t++) if (ayni(sn(30 * t), sn(s.j * t))) n++; return n; }
    if (s.kurgu === 4) { let x = 0; while (s.b + 2 * s.b * sn(s.k * x) > 1e-9) x++; return x; }
    { let n = 0; for (let x = -360 * s.p; x <= 360 * s.p; x++) if (!ayni(sn(Math.abs(s.k * x)), Math.abs(sn(s.k * x)))) n++; return n; }
  },
  2: (s) => {
    if (s.kurgu === 1) { const f = (x) => Math.tan(s.k * x * R), f1 = f(45 / s.k); let x = Math.floor(45 / s.k) + 1; while (!(Math.abs(cs(s.k * x)) > 1e-9 && f(x) < f1 - 1e-9)) x++; return x; }
    if (s.kurgu === 2) { let en = -2, yer = 0; for (let x = 0; x <= 360 * s.k; x++) if (sn(x / s.k) > en + 1e-12) { en = sn(x / s.k); yer = x; } return yer; }
    if (s.kurgu === 3) { let n = 1; while (sn((s.j * n) / (7 * s.j)) < 1 - 1e-12) n++; return yuv(n / (7 * s.j), 12); }
    if (s.kurgu === 4) { let n = 0; for (let x = 0; x <= 360; x++) if (s.b + 2 * s.b * sn(s.k * x) < -1e-9) n++; return n; }
    { let x = 1; while (ayni(sn(Math.abs(s.k * x)), Math.abs(sn(s.k * x)))) x++; return x; }
  },
} };
module.exports = S;
