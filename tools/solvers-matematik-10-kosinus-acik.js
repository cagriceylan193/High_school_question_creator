// Matematik · 10. sınıf kosinüs teoremi (açık uçlu) için bağımsız çözücüler: açıyı ve iki kenarı kullanarak noktaları
// koordinat düzlemine yerleştirir, uzaklıkları iki nokta arasındaki uzaklık formülüyle ölçer; açıyı vektörlerden bulur.
const S = {};
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const r = (d) => (d * Math.PI) / 180;
const uc = (b, c, aci) => { const P = [b * Math.cos(r(aci)), b * Math.sin(r(aci))], Q = [c, 0]; return Math.hypot(P[0] - Q[0], P[1] - Q[1]); };
const coz = (s) => {
  const k = s.kurgu || 1, b = s.b, c = s.c;
  if (k === 1) return [() => yuv(uc(b, c, 60)), () => yuv(b + c + uc(b, c, 60)), () => yuv(uc(b, c, 120) ** 2), () => yuv(uc(2 * b, 2 * c, 60))];
  if (k === 2) {
    // A = (0,0), B = (c,0); C, |AC| = b ve |BC| = a olacak biçimde iki çember kesişimiyle
    const a = s.a, x = (b * b - a * a + c * c) / (2 * c), y = Math.sqrt(b * b - x * x), cosA = x / b;
    return [() => yuv(cosA), () => yuv((Math.acos(cosA) * 180) / Math.PI), () => a + b + c, () => yuv(uc(b, c, 120) ** 2)];
  }
  if (k === 3) {
    const A = [0, 0], B = [c, 0], D = [b * Math.cos(r(60)), b * Math.sin(r(60))], C = [B[0] + D[0], D[1]];
    const d1 = Math.hypot(B[0] - D[0], B[1] - D[1]), d2 = Math.hypot(C[0] - A[0], C[1] - A[1]);
    return [() => yuv(Math.min(d1, d2)), () => yuv(Math.max(d1, d2) ** 2), () => yuv(d1 * d1 + d2 * d2), () => 2 * (b + c)];
  }
  if (k === 4) return [() => yuv(uc(b, c, 120)), () => yuv(uc(b, c, 180)), () => yuv(uc(b, c, 60) ** 2), () => yuv(uc(b, c, 0))];
  // saat: yelkovan 12'de (90°), akrep h saatte 90° − 30h
  const uzak = (h) => { const M = [0, c], H = [b * Math.cos(r(90 - 30 * h)), b * Math.sin(r(90 - 30 * h))]; return Math.hypot(M[0] - H[0], M[1] - H[1]); };
  return [() => yuv(uzak(4)), () => yuv(uzak(2) ** 2), () => yuv(uzak(6)), () => yuv(uzak(3) ** 2)];
};
S["yazili-mat-10-kosinus-teoremi"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
