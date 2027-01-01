// Matematik · questions/matematik-11-ustel-tasarim.js için bağımsız çözümler: parametreler tek tek denenir, süreçler adım adım benzetilir,
// bilinmeyenler ikiye bölmeyle bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const E = 1e-9;
const kok = (g, lo, hi) => { let a = lo, b = hi; const i = Math.sign(g(a)) || 1; for (let n = 0; n < 200; n++) { const m = (a + b) / 2; if (Math.sign(g(m)) === i) a = m; else b = m; } return (a + b) / 2; };
const tek = (l) => (l.length === 1 ? l[0] : NaN);
const tara = (n, ok) => { const l = []; for (let i = 1; i <= n; i++) if (ok(i)) l.push(i); return l; };
// t saatte, her h saatte ikiye katlanan sayı
const kat = (n0, h, t) => n0 * 2 ** (t / h);

S["mat-11-ustel-tasarim-kolay"] = (s) => {
  if (s.kurgu === 1) { let a = 1; for (;;) { const b = a + 1; let sigar = true; for (let i = 0; i <= 1000; i++) if (b ** ((s.w * i) / 1000) > s.H + E) sigar = false; if (!sigar) return a; a = b; } }
  if (s.kurgu === 2) { let n = 0; for (let x = -60; x <= 60; x++) { const y = s.k * 2 ** x; if (Number.isInteger(y) && y > 0 && y <= s.H) n++; } return n; }
  if (s.kurgu === 3) { const c = s.c, q = kok((z) => c - z - s.s, 0, c); return yuv(c - q * 0.5 ** s.n, 5); }
  if (s.kurgu === 4) return tek(tara(s.L, (x) => Math.abs(kat(x, s.h, s.T) - kat(s.L, 2 * s.h, s.T)) < 1e-6));
  { const t = 7.3; return yuv(kok((k) => s.a * 2 ** (t / k) - s.a * s.b ** (t / s.T), 0.05, 1000), 5); }
};
S["mat-11-ustel-tasarim-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((R) => R + (s.S - R) * 0.5 ** ((s.n * s.h) / s.h) - s.H, -50, s.H), 5);
  if (s.kurgu === 2) { const l = []; for (let a = 1; a <= 2000; a++) for (let b = 2; b <= 12; b++) if (a * b ** 3 - a * b ** 2 === s.P && a * b ** 4 - a * b ** 3 === s.Q) l.push(a); return tek(l); }
  if (s.kurgu === 3) { const r = (s.y2 - s.y1) / (s.y1 - s.y0); let y = s.y2, d = s.y2 - s.y1; for (let i = 0; i < 200; i++) { d *= r; y += d; } return yuv(y, 5); }
  if (s.kurgu === 4) return tek(tara(60, (k) => { let n = s.N; for (let t = 1; t <= s.T; t++) n *= t <= s.d ? 2 : k; return n === s.M; }));
  { const l = []; for (let b = 0; b <= s.n; b++) { let isik = 1; for (let i = 0; i < s.n; i++) isik *= i < b ? 1 / 8 : 1 / 2; if (Math.abs(isik - 1 / 2 ** s.m) < 1e-12) l.push(b); } return tek(l); }
};
S["mat-11-ustel-tasarim-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => x / s.h1 + (s.T - x) / s.h2 - s.n, 0, s.T), 5);
  if (s.kurgu === 2) { const kalan = (sure) => s.D * 0.5 ** (sure / s.h); return tek(tara(8, (k) => { const T = k * s.h; return kalan(T) >= s.L - E && s.D + kalan(T) + kalan(2 * T) <= s.U + E; }).map((k) => k * s.h)); }
  if (s.kurgu === 3) { const b = kok((z) => (s.M / z) * (1 + z * z) - s.S, 1.0000001, 100); return yuv((s.M / b) * b ** 3, 4); }
  if (s.kurgu === 4) { let n = 0; for (let b = 2; b <= 100; b++) for (let a = 1; a <= 200; a++) if (a * b ** 0 >= s.Lo && a * b ** s.n <= s.U) n++; return n; }
  { const l = []; for (let m = 1; m <= 12; m++) for (let k = 1; k <= 300; k++) if (2 ** m + k === s.V && 2 ** (s.p + m) + k === s.W) l.push(m + k); return tek(l); }
};
// hasat planı saat saat benzetilir
const hasat = (s, kez) => { let n = s.N, alinan = 0, toplam = 0; for (let t = 1; t <= 2 * s.h * kez; t++) { if (t % s.h === 0) n *= 2; if (t % (2 * s.h) === 0) { alinan = n / 2; n -= alinan; toplam += alinan; } } return { kalan: n, alinan, toplam }; };
// fiyat, ısı kaybı ve tracer miktarı zaman/kalınlık adımlarıyla izlenir
const yalitim = (kalinlik, hedef) => tek(tara(200, (x) => Math.abs(0.5 ** (x / kalinlik) - hedef) < 1e-12));
S["yazili-mat-11-ustel-tasarim"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(kok((h) => s.A * 2 ** (-s.T / h) - s.B, 0.5, 1000), 5);
    if (s.kurgu === 2) return yalitim(s.a, 1 / 2 ** s.m);
    if (s.kurgu === 3) { let p = 1; while (p * 2 <= s.N) p *= 2; return p; }
    if (s.kurgu === 4) return hasat(s, 1).alinan;
    return yuv(s.D * 0.5 ** (s.T / 2), 10);
  },
  1: (s) => {
    if (s.kurgu === 1) { let f = s.A; for (let t = s.h; t <= 2 * s.h; t += s.h) f /= 2; return yuv(f, 6); }
    if (s.kurgu === 2) return yalitim(s.b, 1 / 2 ** s.m);
    if (s.kurgu === 3) { let n = s.N, mac = 0; while (n & (n - 1)) { n--; mac++; } return mac; }
    if (s.kurgu === 4) return hasat(s, s.k).kalan;
    return tek([2, 3, 4, 6, 12].filter((h) => s.D * 0.5 ** (s.T / h) >= s.D / 2 ** (s.T / s.h) - E && s.D * 0.5 ** ((2 * s.T) / h) <= s.D / 2 ** ((2 * s.T) / s.h) + E));
  },
  2: (s) => {
    if (s.kurgu === 1) { let son = 0; for (let t = 0; t <= 1000; t++) if (s.A * 2 ** (-t / s.h) >= 2 * s.B - 1e-7) son = t; return son; }
    if (s.kurgu === 2) return Math.abs(yalitim(s.a, 1 / 2 ** s.m) * s.p - yalitim(s.b, 1 / 2 ** s.m) * s.q);
    if (s.kurgu === 3) { let n = s.N, tur = 0; while (n & (n - 1)) n--; if (n < s.N) tur++; while (n > 1) { n /= 2; tur++; } return tur; }
    if (s.kurgu === 4) return hasat(s, 3).toplam;
    return yuv(s.D * 0.5 ** (s.T / s.h) - s.D * 0.5 ** ((2 * s.T) / s.h), 10);
  },
} };
module.exports = S;
