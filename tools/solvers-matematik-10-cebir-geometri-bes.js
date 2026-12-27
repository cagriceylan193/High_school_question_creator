// Matematik · questions/matematik-10-cebir-geometri-bes.js için bağımsız çözümler: denklemler tarama ve ikiye bölmeyle,
// geometri soruları noktaları koordinatlara yerleştirip uzunluk ölçerek çözülür.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e4) / 1e4;
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ikiye = (g, a, b) => { for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (g(a) * g(m) <= 0) b = m; else a = m; } return (a + b) / 2; };

S["mat-10-cebir-kolay-iki"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let n = 0; for (let i = 0; i < s.a; i++) for (let j = 0; j < s.a; j++) if (!(i >= s.a - s.b && j < s.b)) n++; return n; }
  if (k === 2) { const x = (-s.b + Math.sqrt(s.b * s.b - 4 * s.a * s.c)) / (2 * s.a), y = (-s.b - Math.sqrt(s.b * s.b - 4 * s.a * s.c)) / (2 * s.a); return Math.round((s.a * (x - y)) ** 2); }
  if (k === 3) { const d = Math.sqrt(s.S * s.S - 4 * s.P), x1 = ikiye((x) => x * x - s.S * x + s.P, s.S / 2, s.S); return yuv(2 * x1 + 2 * (s.P / x1)); }
  if (k === 4) { let b = 0; while (b < 100 && !((-s.t) ** 2 - b * s.t + s.r * s.t === 0 && (-s.r) ** 2 - b * s.r + s.r * s.t === 0)) b++; return b; }
  let n = 0; for (let x = -100; x <= 100; x++) if ((x - s.p) * (x - s.q) < 0) n++; return n;
};

const FA = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const f = (x) => s.a * x + s.b, g = (x) => s.c * x - s.d;
    return [() => g(f(s.t)), () => f(g(s.t)), () => yuv(ikiye((x) => g(f(x)) - s.y, -100, 100)), () => g(f(1)) - g(f(0))];
  }
  if (k === 2) {
    const f = (x) => s.a * x + s.b;
    return [() => f(s.d), () => yuv(ikiye((x) => f(x) - (s.a * s.m + s.b), -100, 100)), () => f(s.d) - s.b / 2, () => yuv(ikiye((x) => f(x) - (s.a * s.m + s.b), -100, 100))];
  }
  if (k === 3) {
    const f = (x) => -x * x + 2 * s.p * x, g = (x) => f(x - s.h) + s.k;
    const tepe = (fn) => { let en = 0; for (let i = -200; i <= 2000; i++) if (fn(i / 100) > fn(en)) en = i / 100; return en; };
    return [() => yuv(f(tepe(f))), () => yuv(tepe(g)), () => yuv(g(tepe(g))), () => yuv(g(1) - g(0) + 1)];
  }
  if (k === 4) {
    const F = (x) => { let t = 0; for (let i = 0; i < x * 100; i++) t += (i < s.t * 100 ? s.a : s.a + s.e) / 100; return t; };
    return [() => yuv(F(s.x1)), () => yuv(F(s.x2)), () => { let x = 0; while (F(x) < s.a * s.t + (s.a + s.e) * 6 - 1e-6) x++; return x; }, () => yuv(F(s.x2) - s.a * s.x2)];
  }
  const fz = { "2": s.u, "-2": s.u, "3": s.v1, "-3": s.v1 }, gz = { "2": s.w, "-2": -s.w, "3": s.z, "-3": -s.z, "0": 0 };
  return [() => fz[-2] + fz[-3], () => gz[-2] + gz[-3], () => fz[-2] * gz[-2], () => gz[0]];
};
S["yazili-mat-10-fonksiyon-arastirma"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => FA(s)[i]()])) };

S["mat-10-geometri-kolay-bes"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const B = [0, s.a], C = [s.b, 0]; return yuv(uz([0, 0], [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2])); }
  if (k === 2) {
    // D noktası, AD ışınının iki kenarla eşit açı yaptığı yer olarak |DC| üzerinden taranır
    return yuv(ikiye((dc) => {
      const a = s.p + dc, x = (a * a + s.c * s.c - s.b * s.b) / (2 * a), A = [x, Math.sqrt(Math.max(0, s.c * s.c - x * x))];
      const aci = (P) => { const u = [P[0] - A[0], P[1] - A[1]], w = [s.p - A[0], -A[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))); };
      return aci([0, 0]) - aci([a, 0]);
    }, Math.max(0.01, Math.abs(s.c - s.b) - s.p + 1e-4), s.c + s.b - s.p - 1e-4));
  }
  if (k === 3) {
    const A = [0, 0], D = [3 * s.m, 0], Bp = [D[0] - 4, -7], Cp = [D[0] + 4, 7], G = [(A[0] + Bp[0] + Cp[0]) / 3, (A[1] + Bp[1] + Cp[1]) / 3];
    return yuv(uz(A, G));
  }
  if (k === 4) {
    const O = [0, 0], A = [-s.o, 0], B = [-s.o / 2, (s.o * Math.sqrt(3)) / 2];
    // AB paralel CD: D, AO ışınının devamında; |CD| / |AB| oranı benzerlik katsayısıdır
    const od = ikiye((d) => { const D = [d, 0], C = [(-d / s.o) * B[0], (-d / s.o) * B[1]]; return uz(C, D) - (uz(A, B) / s.a) * s.c; }, 0.01, 200);
    return yuv(od);
  }
  const h = s.h, A = [0, 0], B = [s.c, 0], D = [(s.c - s.a) / 2, h], C = [(s.c + s.a) / 2, h];
  return yuv(uz([(A[0] + D[0]) / 2, (A[1] + D[1]) / 2], [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2]));
};

module.exports = S;
