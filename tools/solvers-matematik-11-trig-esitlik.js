// Matematik · questions/matematik-11-trig-esitlik.js için bağımsız çözümler: açıyı tarayıp sayma, sayısal kök bulma ve doğrudan toplama.
"use strict";
const S = {};
const R = Math.PI / 180;
const sn = (d) => Math.sin(d * R), cs = (d) => Math.cos(d * R), tn = (d) => Math.tan(d * R);
const yuv = (t, k = 9) => Math.round(t * 10 ** k) / 10 ** k;
// [a, b] derecede g'nin kökleri: işaret değişimi + teğet kökler (|g| küçük yerel en küçük)
const kokler = (g, a, b, h = 0.25) => {
  const l = []; const ekle = (x) => { if (x >= a - 1e-6 && x <= b + 1e-6 && Math.abs(g(x)) < 1e-6 && !l.some((z) => Math.abs(z - x) < 1e-3)) l.push(x); };
  const n = Math.round((b - a) / h);
  for (let i = 0; i <= n; i++) {
    const x = a + i * h, u = g(x), v = g(x + h);
    ekle(x);
    if (u * v < 0) { let p = x, q = x + h; for (let k = 0; k < 60; k++) { const m = (p + q) / 2; if (g(p) * g(m) <= 0) q = m; else p = m; } ekle(p); }
    if (Math.abs(u) <= Math.abs(g(x - h)) && Math.abs(u) <= Math.abs(v)) { let p = x - h, q = x + h; for (let k = 0; k < 90; k++) { const m1 = p + (q - p) / 3, m2 = q - (q - p) / 3; if (Math.abs(g(m1)) < Math.abs(g(m2))) q = m2; else p = m1; } ekle(Math.round(p * 1e4) / 1e4); }
  }
  return l.sort((p, q) => p - q);
};
const tara = (g) => { let en = -Infinity, az = Infinity; for (let i = 0; i <= 36000; i++) { const u = g(i / 100); en = Math.max(en, u); az = Math.min(az, u); } return [az, en]; };
S["mat-11-trig-esitlik-kolay"] = (s) => {
  if (s.kurgu === 1) { let t = s.k; for (let a = s.d; a <= 180; a += s.d) t += cs(a); return yuv(t, 6); }
  if (s.kurgu === 2) { const yari = Math.asin(s.p / s.r) / R; const A = 180 - 2 * yari; return sn(A / 2) ** 2; } // (B + C)/2 dar seçilir
  if (s.kurgu === 3) { const x = kokler((t) => s.a * sn(t) - s.b * cs(t), 0, 90)[0]; return sn(x) ** 2; }
  if (s.kurgu === 4) { const al = Math.acos(s.p / s.r) / R, be = 90 - al; return cs(be) ** 2 + s.m * tn(al) * tn(be); }
  { const gor = new Set(); for (let i = 3000; i <= 15000; i++) { const y = s.a * sn(i / 100) + s.c; if (Math.abs(y - Math.round(y)) < 0.002) gor.add(Math.round(y)); } return gor.size; }
};
S["mat-11-trig-esitlik-orta"] = (s) => {
  if (s.kurgu === 1) { const x = kokler((t) => sn(t) ** 6 + cs(t) ** 6 - s.V, 0, 45)[0]; return (sn(x) * cs(x)) ** 2; }
  if (s.kurgu === 2) { let t = 0; for (let x = 1; x < s.n; x++) { if (x % 90 === 0) continue; if (tn(x) - 1 / tn(x) > 1e-9) t++; } return t; }
  if (s.kurgu === 3) { const x = kokler((t) => s.k / (1 + sn(t)) + s.k / (1 - sn(t)) - s.m, 0, 89.9)[0]; return sn(x) ** 2; }
  if (s.kurgu === 4) { const [az, en] = tara((t) => (s.a + sn(t)) / (s.b - sn(t))); return en - az; }
  { const g = [(t) => sn(t) - 0.5, (t) => cs(t) - 0.5, (t) => sn(t) + 0.5, (t) => cs(t) + 0.5, (t) => sn(t) - cs(t)][s.i - 1]; // tan x = 1 ⇔ sin x = cos x
    const l = kokler(g, 0, 360 * 6).filter((x) => s.i !== 5 || Math.abs(cs(x)) > 1e-6); return Math.round(l[s.m - 1]); }
};
S["mat-11-trig-esitlik-zor"] = (s) => {
  if (s.kurgu === 1) { let t = s.m; for (let a = s.a; a <= 90 - s.a; a += s.d) t += 1 / (1 + tn(a)); return yuv(t, 6); }
  if (s.kurgu === 2) return kokler((t) => s.m * cs(t) ** 2 + s.s * (s.m + 1) * sn(t) - (s.m + 1), 0, 180 * s.n).length;
  if (s.kurgu === 3) return tn(kokler((t) => sn(t) + cs(t) - (s.q - s.p) / s.r, s.z > 0 ? 90.001 : 270.001, s.z > 0 ? 179.999 : 359.999)[0]);
  if (s.kurgu === 4) { const l = kokler((t) => sn(t) / (1 + cs(t)) + (1 + cs(t)) / sn(t) - 2 * s.m, 0.5, 360 * s.c - 0.5); return Math.round(l.reduce((a, b) => a + b, 0)); }
  return sn(kokler((t) => s.A * cs(t) - s.B * tn(t), 0, 89.9)[0]);
};
S["yazili-mat-11-trig-esitlik"] = { parts: (() => {
  const P = (x) => [cs(x), sn(x)];
  const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
  const aci = (s) => Math.atan2(s.q, s.p) / R;
  const ucR = (s) => (s.z > 0 ? 90 + aci(s) : s.z < 0 ? 270 - aci(s) : 90 - aci(s));
  const E = (x) => (tn(x) + 1 / tn(x)) * sn(x);
  const den = (s) => kokler((t) => 2 * sn(t) ** 2 + (2 * s.k - s.s) * sn(t) - s.s * s.k, 0, 360 * s.n);
  // tan x = m sin x ⇔ sin x · (1 − m cos x) = 0 (cos x = 0 kök olamaz)
  const tm = (s) => kokler((t) => sn(t) * (1 - s.m * cs(t)), 0, 360 * s.n).filter((x) => Math.abs(cs(x)) > 1e-6);
  return {
    0: (s) => yuv([() => d2(P(s.t), [s.k, 0]), () => E(Math.acos(s.p / s.r) / R), () => sn(den(s)[0]), () => cs(tm(s).filter((x) => Math.abs(sn(x)) > 1e-6)[0]), () => P(ucR(s))[0]][s.kurgu - 1](), 12),
    1: (s) => yuv([() => d2(P(37), [s.k, 0]) + d2(P(37), [-s.k, 0]), () => { let t = 0; for (let x = 0; x <= 360 * s.n; x++) if (Math.abs(sn(x)) < 1e-9 || Math.abs(cs(x)) < 1e-9) t++; return t; }, () => den(s).length, () => tm(s).length, () => Math.sqrt(d2(P(aci(s)), P(180 - aci(s))))][s.kurgu - 1](), 12),
    2: (s) => yuv([() => kokler((t) => d2(P(t), [s.k, 0]) - (s.k * s.k + 1), 0, 360 * s.n).length, () => kokler((t) => cs(t) - s.s / 2, 0, 360 * s.n).filter((x) => Math.abs(E(x) - 2 * s.s) < 1e-6).length, () => Math.round(den(s).slice(-1)[0]), () => Math.round(tm(s).reduce((a, b) => a + b, 0)), () => { const [a, b, c] = [P(aci(s)), P(180 - aci(s)), P(ucR(s))]; return Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2; }][s.kurgu - 1](), 12),
  };
})() };
module.exports = S;
