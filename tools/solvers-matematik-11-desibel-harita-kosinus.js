// Matematik · desibel ve pH, haritada orta nokta, kosinüs teoremi (questions/matematik-11-desibel-harita-kosinus.js)
// için bağımsız çözümler: şiddeti 10'un kuvvetleriyle çarpıp düzeyi Math.log10 ile hesaplayarak (log 2 için verilen
// 0,3 değeriyle); haritadaki noktaları birim adımlarla yürüterek ve ortalamalarını alarak; üçgeni koordinatla kurup
// kenarları ölçerek ve açıyı derece derece tarayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-11-log-desibel"] = (s) => {
  const kk = s.kurgu || 1, dB = (oran) => 10 * Math.log10(oran);
  if (kk === 1) return yuv(dB(Math.pow(10, s.n)));
  if (kk === 2) { let o = 1; while (dB(o) < s.L - 1e-9) o *= 10; return o; }
  if (kk === 3) return yuv(s.L1 + dB(Math.pow(10, s.m)));
  if (kk === 4) { let a = 0; for (let i = 0; i < s.j; i++) a += 10 * 0.3; return yuv(s.L1 + a); }
  return yuv(-Math.log10(Math.pow(10, -s.p) * Math.pow(10, s.m)));
};
S["mat-11-harita-orta-nokta"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return (s.x1 + s.x2) / 2 + (s.y1 + s.y2) / 2;
  if (kk === 2) return yuv(Math.hypot(s.dx, s.dy));
  if (kk === 3) { for (let a = 0; a <= 30; a++) for (let b = 0; b <= 30; b++) if (s.x1 + a === 2 * s.mx && s.y1 + b === 2 * s.my) return a + b; return NaN; }
  if (kk === 4) {
    const B = [s.x1 + 3 * s.ux, s.y1 + 3 * s.uy];
    for (let k = 0; k <= 300; k++) { const P = [s.x1 + ((B[0] - s.x1) * k) / 300, s.y1 + ((B[1] - s.y1) * k) / 300], da = Math.hypot(P[0] - s.x1, P[1] - s.y1), db = Math.hypot(B[0] - P[0], B[1] - P[1]); if (Math.abs(2 * da - db) < 1e-9) return yuv(P[0] + P[1]); }
    return NaN;
  }
  return yuv((s.x1 + s.x2 + s.x3) / 3 + (s.y1 + s.y2 + s.y3) / 3);
};
const ucuncu = (a, b, aci) => { const r = (aci * Math.PI) / 180, C = [b * Math.cos(r), b * Math.sin(r)]; return Math.hypot(C[0] - a, C[1]); };
S["mat-11-kosinus-arazi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(ucuncu(s.a, s.b, 120));
  if (kk === 2) return yuv(ucuncu(s.a, s.b, 60));
  if (kk === 3) { for (let d = 1; d < 180; d++) if (Math.abs(ucuncu(s.a, s.b, d) - s.c) < 1e-9) return d; return NaN; }
  if (kk === 4) return yuv(s.a + s.b + ucuncu(s.a, s.b, 120));
  // paralelkenar: köşegen = a vektörü + b vektörü (aralarında 60°)
  const r = Math.PI / 3; return yuv(Math.hypot(s.a + s.b * Math.cos(r), s.b * Math.sin(r)));
};
module.exports = S;
