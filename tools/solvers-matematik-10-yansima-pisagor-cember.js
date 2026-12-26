// Matematik · yansıtmayla en kısa yol, ikinci derece denklem ve Pisagor, alan ve çember
// (questions/matematik-10-yansima-pisagor-cember.js) için bağımsız çözümler: ayna üzerindeki değme noktasını yol
// uzunluğunu küçülterek arayarak; denklemin uygun kökünü tarayarak; üçgenleri koordinatla kurup ölçerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e3) / 1e3;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
// dışbükey fonksiyonun en küçük değeri
const enaz = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (f(a) < f(b)) hi = b; else lo = a; } return (lo + hi) / 2; };
// koşulu sağlayan uzunluğu 0,5 adımla tara
const tara = (kosul) => { for (let i = 1; i <= 4000; i++) if (kosul(i / 2)) return i / 2; return NaN; };
const dik = (p, q, r) => Math.abs(p * p + q * q - r * r) < 1e-6;
const alan = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;

S["mat-10-en-kisa-yol"] = (s) => {
  const kk = s.kurgu || 1, A = [s.ax, s.ay], B = [s.bx, s.by];
  const yolX = (t) => uz(A, [t, 0]) + uz([t, 0], B);
  if (kk === 1) return yuv(yolX(enaz(yolX, -100, 100)));
  if (kk === 2) return yuv(Math.round(enaz(yolX, -100, 100) * 1e5) / 1e5);
  if (kk === 3) { const f = (t) => uz(A, [0, t]) + uz([0, t], B); return yuv(f(enaz(f, -100, 100))); }
  if (kk === 4) { const f = (t) => uz(A, [t, s.w]) + uz([t, s.w], B); return yuv(f(enaz(f, -100, 100))); }
  // iki duvar: y eksenindeki (0,p) ve x eksenindeki (q,0) noktaları
  const icte = (p) => { const g = (q) => uz([0, p], [q, 0]) + uz([q, 0], B); return uz(A, [0, p]) + g(enaz(g, 0, 100)); };
  return yuv(icte(enaz(icte, 0, 100)));
};
S["mat-10-pisagor-denklem"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const x = tara((x) => dik(x, x + s.d, x + 2 * s.d)); return yuv(3 * x + 3 * s.d); }
  if (kk === 2) { const x = tara((x) => dik(x, x + s.q, x + s.p)); return yuv(x * (x + s.q)); }
  if (kk === 3) { const x = tara((x) => dik(x, x + s.p, s.c)); return yuv(x + s.p); }
  if (kk === 4) { const x = tara((x) => x > s.p && dik(x - s.p, x, x + s.q)); return yuv(x + s.q); }
  const x = tara((x) => x > Math.max(s.p, s.q) && dik(x - s.p, x - s.q, x));
  return yuv(((x - s.p) * (x - s.q)) / 2);
};
S["mat-10-ucgen-alan-cember"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) {
    // kenarları teğet parçalarından kur, alanı koordinatla ölç; iç yarıçap da tutmalı
    const a = s.y + s.z, b = s.u + s.z, c = s.u + s.y, x = (c * c - b * b + a * a) / (2 * a), y = Math.sqrt(c * c - x * x), F = alan([0, 0], [a, 0], [x, y]);
    return Math.abs((2 * F) / (a + b + c) - s.r) < 1e-6 ? yuv(F) : NaN;
  }
  if (kk === 2) {
    const b = tara((b) => dik(s.a, b, s.c));
    // dik köşe (0,0); iç merkez (r,r) hipotenüse de r uzaklıkta
    let lo = 0, hi = Math.min(s.a, b) / 2;
    for (let i = 0; i < 100; i++) { const r = (lo + hi) / 2, d = Math.abs(s.a * r + b * r - s.a * b) / s.c; if (d > r) lo = r; else hi = r; }
    return yuv(lo * lo);
  }
  if (kk === 3) {
    const A = [0, 0], B = [s.c, 0], x = (s.b * s.b - s.a * s.a + s.c * s.c) / (2 * s.c), C = [x, Math.sqrt(s.b * s.b - x * x)];
    const oy = enaz((y) => Math.abs(uz([s.c / 2, y], C) - uz([s.c / 2, y], A)), -2000, 2000);
    return Math.abs(C[1] - s.h) < 1e-6 ? yuv(uz([s.c / 2, oy], B)) : NaN;
  }
  if (kk === 4) {
    const h = (s.p + s.q + s.w) * Math.sqrt(3);
    const a = tara((a) => Math.abs((a * Math.sqrt(3)) / 2 - h) < 1e-6);
    return yuv(alan([0, 0], [a, 0], [a / 2, h]) / Math.sqrt(3));
  }
  // açıortay: BC üzerinde dik kenarlara eşit uzaklıktaki noktayı ikiye bölerek bul
  let lo = 0, hi = 1;
  for (let i = 0; i < 100; i++) { const t = (lo + hi) / 2; if (s.c * (1 - t) > s.b * t) lo = t; else hi = t; }
  return yuv(alan([0, 0], [s.c, 0], [s.c * (1 - lo), s.b * lo]));
};
module.exports = S;
