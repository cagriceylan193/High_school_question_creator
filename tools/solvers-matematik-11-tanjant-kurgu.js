// Matematik · questions/matematik-11-tanjant-kurgu.js için bağımsız çözümler: koordinatla kurma, tarama ve sayısal kök bulma.
"use strict";
const S = {};
const R = Math.PI / 180;
const tan = (x) => Math.tan(x * R);
const yuv = (t, k = 12) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, a, b) => { let p = a, q = b; const i = Math.sign(g(a)) || 1; for (let k = 0; k < 200; k++) { const m = (p + q) / 2; if (Math.sign(g(m)) === i) p = m; else q = m; } return (p + q) / 2; };
// 37° ve 53° için "alınız" değerlerine karşılık gelen açılar
const acik = (t) => ({ 37: Math.atan(3 / 4), 53: Math.atan(4 / 3), 127: Math.PI - Math.atan(4 / 3), 143: Math.PI - Math.atan(3 / 4) }[t] ?? t * R);

S["mat-11-tanjant-kurgu-kolay"] = (s) => {
  if (s.kurgu === 1) { const th = Math.atan2(s.m / s.n, -1); return yuv(Math.cos(th) / Math.sin(th)); }
  if (s.kurgu === 2) { const x = s.b, y = s.a; const d = [x * Math.cos(90 * R) - y * Math.sin(90 * R), x * Math.sin(90 * R) + y * Math.cos(90 * R)]; return yuv(d[1] / d[0]); }
  if (s.kurgu === 3) { let t = 0; for (let x = 0; x < 360; x++) if (Math.abs(Math.cos((x - s.a) * R)) < 1e-9) t += x; return t; }
  if (s.kurgu === 4) { let t = 0; for (let x = 1; x < 360; x++) if (Math.abs(tan(x) + tan(s.a)) < 1e-9) t += x; return t; }
  const cot = (x) => Math.cos(x * R) / Math.sin(x * R), y1 = s.a + s.b, y2 = s.b, a = (y1 - y2) / (cot(45) - cot(90)), b = y2 - a * cot(90); return yuv(a * cot(135) + b);
};
S["mat-11-tanjant-kurgu-orta"] = (s) => {
  if (s.kurgu === 1) { for (let x = 1; x < 90; x++) { let t = 0; for (let j = 0; j < s.n; j++) t += x + 180 * j; if (t === s.S) return x + 180 * (s.n - 1); } return NaN; }
  if (s.kurgu === 2) { const a0 = kok((t) => 1 / Math.cos(t * R) - s.H / s.A, 0, 89.999999); const th = [180 - a0, 180 + a0, 360 - a0][s.q - 2] * R; return yuv(Math.sin(th) + Math.cos(th)); }
  if (s.kurgu === 3) return yuv(kok((d) => s.h - d * (s.p / s.q) - s.w, 0, 1000), 4);
  if (s.kurgu === 4) { const al = Math.atan2(s.dd, s.s * s.c); return yuv(kok((x) => s.b + Math.tan(al) * (x - s.a), -500, 500), 5); }
  const a = Math.atan(s.pd / s.pn), b = Math.atan(s.qd / s.qn); return yuv(kok((h) => s.u + h / Math.tan(a) + h / Math.tan(b) - s.B, 0, 1000), 4);
};
S["mat-11-tanjant-kurgu-zor"] = (s) => {
  if (s.kurgu === 1) { const adim = 90 / (s.m * s.n); let c = 0; for (let t = 1; t * adim < s.N - 1e-9; t++) { const x = t * adim * R; if (Math.abs(Math.cos(s.m * x)) < 1e-8 || Math.abs(Math.sin(s.n * x)) < 1e-8) c++; } return c; }
  if (s.kurgu === 2) { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= s.n * 1000; i++) { const x = Math.atan(i / 1000), t = Math.tan(x), y = t * t - 2 * s.h * t + s.q; lo = Math.min(lo, y); hi = Math.max(hi, y); } let top = 0; for (let k = Math.ceil(lo - 1e-6); k <= Math.floor(hi + 1e-6); k++) top += k; return top; }
  if (s.kurgu === 3) { const yer = (t) => { const th = s.w * t + s.c; return s.d * Math.tan(Math.sign(th) * acik(Math.abs(th))); }; return yuv(Math.abs(yer(s.t2) - yer(s.t1)) / (s.t2 - s.t1), 2); }
  if (s.kurgu === 4) { const m = s.p / s.q, xa = kok((x) => s.h + m * x, -1000, 0), xb = kok((x) => s.h - x / m, 0, 1000); return yuv(((xb - xa) * s.h) / 2, 4); }
  const nokta = (t) => { const x = Math.cos(t), y = Math.sin(t), k = s.a / Math.max(Math.abs(x), Math.abs(y)); return [x * k, y * k]; };
  const a0 = acik(s.t1), a1 = acik(s.t2), n = 20000; let yol = 0, on = nokta(a0);
  for (let i = 1; i <= n; i++) { const p = nokta(a0 + ((a1 - a0) * i) / n); yol += Math.hypot(p[0] - on[0], p[1] - on[1]); on = p; }
  return yuv(yol, 3);
};
S["yazili-mat-11-tanjant-kurgu"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv((s.sn * s.B) / (s.cs * s.A));
    if (s.kurgu === 2) { for (let p = 1; p <= 180; p++) if ([1, 7, 13].every((x) => Math.abs(tan(s.k * (x + p) - s.s) - tan(s.k * x - s.s)) < 1e-6)) return p; return NaN; }
    if (s.kurgu === 3) return yuv(s.L1 * Math.tan(Math.atan(s.p / s.q)));
    if (s.kurgu === 4) { for (let p = 1; p <= 360; p++) if ([3, 50, 77, 130].every((x) => Math.abs(Math.abs(tan(x + p)) - Math.abs(tan(x))) < 1e-9)) return p; return NaN; }
    return yuv(s.w * Math.tan(Math.atan(s.p / s.q)));
  },
  1: (s) => {
    if (s.kurgu === 1) { const th = Math.atan2(s.sn * s.B, s.cs * s.A); return yuv(Math.cos(th) / Math.sin(th)); }
    if (s.kurgu === 2) { for (let x = 1; x < 180; x++) if (Math.abs(tan(s.k * x - s.s) - 1) < 1e-9) return x; return NaN; }
    if (s.kurgu === 3) return yuv(s.L1 * (s.p / s.q) + s.L2 / (1 / Math.tan(Math.atan(1 / s.r))));
    if (s.kurgu === 4) return yuv(Math.abs(tan(180 * s.m - Math.atan(s.a / s.b) / R)));
    const cati = (x) => (s.w - Math.abs(x)) * (s.p / s.q); return yuv(2 * kok((x) => cati(x) - s.y1, 0, s.w), 4);
  },
  2: (s) => {
    if (s.kurgu === 1) { const th = Math.atan2(s.sn * s.B, s.cs * s.A), t = Math.tan(th); return yuv(Math.hypot(1, t) + Math.hypot(1 / t, 1)); }
    if (s.kurgu === 2) { let t = 0; for (let x = 0; x < 360; x++) if (Math.abs(tan(s.k * x - s.s) - 1) < 1e-9) t += x; return t; }
    if (s.kurgu === 3) return yuv((s.L1 * (s.p / s.q) + s.L2 / s.r) / (s.L1 + s.L2));
    if (s.kurgu === 4) { const c = s.a / s.b, g = (x) => Math.abs(tan(x)) - c; let say = 0; for (let x = 0.0137; x < 180 * s.N - 0.05; x += 0.05) if (g(x) * g(x + 0.05) < 0) say++; return say; }
    return yuv((s.w - s.b / 2) * (s.p / s.q), 4);
  },
} };
module.exports = S;
