// Matematik · teğet–kiriş açısı, büküm noktası, kâr parabolü (questions/matematik-12-teget-bukum-kar.js) için bağımsız
// çözümler: çemberi birim çember olarak kurup (B noktasını yaydan, P noktasını teğet açısından yerleştirip) açıları
// vektörlerle ölçerek; fonksiyonun ikinci türevini sayısal alıp işaret değişimini tarayarak; kârı tam sayılarda deneyerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const r2d = (r) => (r * 180) / Math.PI, d2r = (d) => (d * Math.PI) / 180;
const aci = (V, U, W) => { const a = [U[0] - V[0], U[1] - V[1]], b = [W[0] - V[0], W[1] - V[1]]; return r2d(Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b)))); };
const nok = (deg) => [Math.cos(d2r(deg)), Math.sin(d2r(deg))];
S["mat-12-teget-kiris-aci"] = (s) => {
  const kk = s.kurgu || 1, O = [0, 0], A = nok(-90), sag = [A[0] + 1, A[1]];
  if (kk === 1) { const B = nok(-90 + s.yay); return yuv(aci(A, sag, B)); }
  if (kk === 4) {
    // P, OA'ya dik teğetlerin kesişimi: OP = 1 / sin(APB / 2)
    const P = [1 / Math.sin(d2r(s.ph / 2)), 0], al = Math.acos(1 / P[0]), A2 = [Math.cos(al), Math.sin(al)], B2 = [Math.cos(al), -Math.sin(al)];
    return yuv(aci(A2, P, B2));
  }
  // teğet–kiriş açısı th olan B: teğetle AB arasındaki açıyı tarayarak bul
  let B = null; for (let d = 0.5; d < 360; d += 0.5) { const C = nok(-90 + d); if (Math.abs(aci(A, sag, C) - s.th) < 1e-9 && C[0] > 0) { B = C; break; } }
  if (kk === 2) return yuv(aci(O, A, B));
  if (kk === 3) return yuv(aci(A, O, B));
  // D: küçük yayın ortası
  const ab = Math.atan2(B[1], B[0]), aa = -Math.PI / 2, D = [Math.cos((ab + aa) / 2), Math.sin((ab + aa) / 2)];
  return yuv(aci(D, A, B));
};
const ikinci = (f, x, h = 1e-3) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
const birinci = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const bukum = (f) => { let onc = ikinci(f, -20); for (let x = -20 + 0.01; x <= 20; x += 0.01) { const y = ikinci(f, x); if (Math.sign(y) !== Math.sign(onc) && Math.sign(onc) !== 0) return Math.round(x * 100) / 100; onc = y; } return NaN; };
S["mat-12-bukum-grafik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 5) { for (let a = 0; a <= 60; a++) { const f = (x) => -(x ** 3) + a * x * x + s.C5 * x + s.D5; if (Math.abs(ikinci(f, s.p)) < 1e-3) return a; } return NaN; }
  const f = (x) => x ** 3 - s.B * x * x + s.C * x + s.Dd, xb = Math.round(bukum(f));
  if (kk === 1) return xb;
  if (kk === 2) return yuv(f(xb));
  if (kk === 3) { for (let x = -20; x <= 20; x++) if (ikinci(f, x) > 1e-6) return x; return NaN; }
  return yuv(Math.round(birinci(f, xb) * 1e4) / 1e4);
};
S["mat-12-kar-maks"] = (s) => {
  const kk = s.kurgu || 1;
  const enIyi = (K) => { let bx = 0, bv = -Infinity; for (let x = 0; x <= 500; x++) { const v = K(x); if (v > bv) { bv = v; bx = x; } } return [bx, bv]; };
  if (kk === 3) return yuv(enIyi((x) => x * (s.P - s.kk * x) - s.cc * x)[1]);
  if (kk === 4) { const K = (x) => -s.a * x * x + s.Bk * x - s.Ck; for (let x = 0; x <= 500; x++) if (K(x) >= 0) return x; return NaN; }
  const K = (x) => -s.a * x * x + s.b * x - s.c;
  if (kk === 1) return enIyi(K)[0];
  if (kk === 2) return yuv(enIyi(K)[1]);
  return yuv(Math.round(birinci(K, s.x0) * 1e4) / 1e4);
};
module.exports = S;
