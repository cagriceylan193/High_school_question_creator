// Matematik · Trigonometri 2 (questions/matematik-trigonometri2.js) için bağımsız çözümler:
// açıları birim çemberde dolaşarak (Math.sin / Math.cos ile) ölçer, denklemlerin köklerini 0,5° adımlarla tarar,
// periyodu fonksiyonun kendini tekrar ettiği en küçük kaymayı arayarak bulur.
"use strict";
const S = {};
const R = (d) => (d * Math.PI) / 180;
const yuv = (x) => Math.round(x * 1e10) / 1e10;
const esas = (d) => { let a = d; while (a < 0) a += 360; while (a >= 360) a -= 360; return a; };
// [0, L] aralığında f(x) = 0 köklerini 0,5° adımla sayar (işaret değişimi ya da tam sıfır)
const kokSay = (f, L) => { let n = 0; for (let x = 0; x <= L + 1e-9; x += 0.5) { const v = f(x); if (Math.abs(v) < 1e-9) n++; } return n; };
S["mat-ayt-esas-olcu"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return esas(s.A);
  if (k === 2) return esas(-s.A);
  if (k === 3) return yuv(esas((s.n * 180) / s.m));
  if (k === 4) { let say = 0; for (let a = 1; a < 5000; a++) if (esas(a) === 5 * s.e && ++say === s.j) return a; return NaN; }
  return esas(-6 * s.t);
};
S["mat-ayt-birim-cember"] = (s) => {
  const k = s.kurgu || 1, sin = (d) => Math.sin(R(d)), cos = (d) => Math.cos(R(d)), tan = (d) => sin(d) / cos(d);
  if (k === 1) return yuv(s.a * sin(150) + s.b * cos(300));
  if (k === 2) return yuv(s.a * cos(180) + s.b * sin(270) + s.c * tan(225));
  if (k === 3) return yuv(s.a * sin(210) - s.b * cos(120));
  if (k === 4) return yuv(s.a * tan(135) + s.b / tan(315));
  return yuv(4 * s.a * sin(240) ** 2);
};
// fonksiyonun kendini tekrarladığı en küçük pozitif kayma (derece, 0,5 adım)
const periyot = (f) => { for (let p = 0.5; p <= 720; p += 0.5) { let ok = true; for (let x = 0; x < 360; x += 7.3) if (Math.abs(f(x + p) - f(x)) > 1e-7) { ok = false; break; } if (ok) return p; } return NaN; };
// tan, sin ya da cos'tan açıyı bulup (bölgeyi dikkate alarak) istenen ifadeyi hesaplar
S["mat-ayt-trig-oran"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const x = Math.atan2(s.P, s.Q); return yuv(Math.sin(x) + Math.cos(x)); }
  if (k === 2) { const x = Math.PI - Math.asin(s.P / s.H); return yuv(Math.tan(x)); }
  if (k === 3) { const x = Math.atan2(s.P, s.Q); return yuv(Math.sin(x) * Math.cos(x)); }
  if (k === 4) { const x = Math.PI + Math.acos(s.Q / s.H); return yuv(Math.sin(x) - Math.cos(x)); }
  const x = Math.atan2(s.P, s.Q); return yuv((Math.sin(x) + Math.cos(x)) / (Math.sin(x) - Math.cos(x)));
};
module.exports = S;
