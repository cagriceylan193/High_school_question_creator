// Matematik · questions/matematik-10-mutlak-problem-bes.js için bağımsız çözümler: kökler ikiye bölmeyle, sayımlar taramayla,
// en iyiler sık ızgarayla, hareket ve karışım soruları adım adım benzetimle bulunur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e4) / 1e4;
const kokler = (g, a, b, n = 4000) => { const r = []; for (let i = 0; i < n; i++) { let l = a + ((b - a) * i) / n, h = a + ((b - a) * (i + 1)) / n; if (g(l) === 0) { r.push(l); continue; } if (g(l) * g(h) < 0) { for (let j = 0; j < 60; j++) { const m = (l + h) / 2; if (g(l) * g(m) <= 0) h = m; else l = m; } r.push((l + h) / 2); } } return r; };
const ara = (kosul, a, b, adim) => { for (let v = a; v <= b + 1e-9; v += adim) if (kosul(v)) return yuv(v); return NaN; };
const enbuyuk = (fn, a, b, n = 20000) => { let m = -Infinity; for (let i = 0; i <= n; i++) m = Math.max(m, fn(a + ((b - a) * i) / n)); return m; };

S["mat-10-mutlak-orta-bes"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(kokler((x) => 2 * Math.abs(x - s.a) - Math.abs(x - s.b) - s.c, -60.0013, 60).reduce((t, x) => t + x, 0));
  if (k === 2) return ara((m) => Math.abs(-Math.min(...Array.from({ length: 2001 }, (_, i) => { const x = s.s / 2 - 10 + i / 100; return x * x - s.s * x + m; })) - s.h) < 1e-6, -50, 200, 1);
  if (k === 3) {
    let say = 0;
    for (let t = -200; t <= 200; t++) {
      const g = (x) => { const u = Math.abs(x); return u * u - 2 * s.p * u + s.q - t; };
      const r = kokler(g, -30.00137, 30, 6000);
      if (r.length === 4) say++;
    }
    return say;
  }
  if (k === 4) return ara((r) => { let n = 0; const h = 0.01; for (let x = s.a - s.r; x < s.b + 40; x += h) { const m = x + h / 2; if (Math.abs(m - s.a) <= s.r && Math.abs(m - s.b) <= r) n++; } return Math.abs(n * h - s.o) < 1e-6 && r < s.u; }, 1, s.u, 1);
  const r = ara((v) => { let alan = 0; const h = 0.01; for (let y = -v; y < v; y += h) alan += 2 * (v - Math.abs(y + h / 2)) * h; return Math.abs(alan - s.S) < 1e-3; }, 1, 20, 1);
  return s.a + r;
};

S["mat-10-problem-orta-bes"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara((l) => Math.abs(l / s.t1 - (l + s.L) / s.t2) < 1e-9, 1, 2000, 1);
  if (k === 2) return ara((P) => Math.abs(P * (1 - s.a / 100) * (1 - s.b / 100) - s.c - s.S) < 1e-6, 1, 3000, 1);
  if (k === 3) { const v = ara((w) => Math.abs((-5 * s.t1 ** 2 + w * s.t1) - (-5 * s.t2 ** 2 + w * s.t2)) < 1e-6, 0, 200, 1); return yuv(enbuyuk((t) => -5 * t * t + v * t + s.h, 0, 12, 120000)); }
  if (k === 4) return ara((o) => o * s.q + (s.n - o) * s.p === s.G, 0, s.n, 1);
  return ara((N) => {
    const gun = (hizla) => { let kalan = N, g = 0; while (kalan > 1e-9) { g++; kalan -= hizla(g); } return { g, tam: Math.abs(kalan) < 1e-9 }; };
    const plan = gun(() => s.p), real = gun((g) => (g <= s.d ? s.p : s.p + s.k));
    return plan.tam && real.tam && plan.g - real.g === s.e;
  }, 1, 3000, 1);
};

S["mat-10-problem-zor-bes"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let m = 0; for (let i = 0; i <= s.W * 100; i++) { const u = i / 100; m = Math.max(m, u * ((s.Lm - u) / 2)); } return yuv(m); }
  if (k === 2) return ara((t) => Math.abs(s.v2 * t - s.v1 * (t + s.h) - s.se) < 1e-9, 0, 100, 0.5);
  if (k === 3) { let l = 0, h = s.V; for (let i = 0; i < 80; i++) { const x = (l + h) / 2; let seker = s.p; for (let n = 0; n < 2; n++) seker -= (seker * x) / s.V; if (seker > s.q) l = x; else h = x; } return yuv(l); }
  if (k === 4) { let m = -Infinity; for (let x = 0; x <= s.Ka; x++) m = Math.max(m, x * (s.P - x) - s.c * x - s.F); return m; }
  return ara((D) => {
    // feribot hızları ilk karşılaşmadan: A'dan çıkan d1k, B'den çıkan D − d1k km yol alır
    const va = s.d1k, vb = D - s.d1k; if (vb <= 0) return false;
    const yer = (v, t) => { const u = (v * t) % (2 * D); return u <= D ? u : 2 * D - u; };
    const a = (t) => yer(va, t), b = (t) => D - yer(vb, t), r = kokler((t) => a(t) - b(t), 0.001, 6, 6000);
    return r.length >= 2 && va * r[1] > D && va * r[1] < 2 * D && vb * r[1] > D && vb * r[1] < 2 * D && Math.abs(D - a(r[1]) - s.d2k) < 1e-6;
  }, 4, 90, 1);
};

module.exports = S;
