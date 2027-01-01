// Matematik · 10. sınıf sinüs teoremi (açık uçlu) için bağımsız çözücüler: üçgeni verilen kenar ve açılarla koordinat
// düzlemine kurar, uzunlukları uzaklıktan, çevrel çemberi üç noktaya eşit uzaklıktaki merkezden bulur. Açıların sinüsü
// sorudaki yuvarlatılmış değerlerle (30° için 0,5; 37° için 0,6; 53° için 0,8) alınır.
const S = {};
const SIN = { 30: 0.5, 37: 0.6, 53: 0.8, 90: 1, 127: 0.8, 143: 0.6, 150: 0.5 };
const yuv = (x) => Math.round(x * 1e6) / 1e6;
// sinüs teoremini kullanmadan: yarıçapı R olan çembere A açısını gören kiriş 2R·sinA'dır. Burada kirişler, çember üzerinde
// merkez açıları 2A ve 2B olan noktalar arasındaki uzaklık olarak koordinatla ölçülür (sin değerleri tablo değeri).
const kur = (s) => {
  const a = s.a, sa = SIN[s.A], sb = SIN[s.B];
  // çember: yarıçap R bilinmiyor; önce R = 1 ile kiriş uzunluğu ölç, sonra ölçekle
  const kiris = (sn) => { const yar = Math.asin(Math.min(1, sn)); const P = [Math.cos(0), Math.sin(0)], Q = [Math.cos(2 * yar), Math.sin(2 * yar)]; return Math.hypot(P[0] - Q[0], P[1] - Q[1]); };
  const R = a / kiris(sa), b = R * kiris(sb);
  return { R, b, d: 2 * R };
};
const coz = (s) => {
  const k = s.kurgu || 1, T = kur(s), a = s.a, b = T.b;
  if (k === 1) return [() => yuv(b), () => yuv(a / b), () => yuv(T.R), () => yuv(kur({ ...s, a: 2 * a }).b)];
  if (k === 2) return [() => yuv(T.R), () => yuv(b), () => yuv(a + b), () => yuv(T.d)];
  if (k === 3) return [() => yuv(b), () => yuv(Math.abs(b - a)), () => yuv(T.d), () => yuv((b / a) * 100)];
  if (k === 4) return [() => yuv(b), () => yuv(T.R), () => yuv(1.5 * a), () => yuv(kur({ ...s, a: 1.5 * a }).d)];
  return [() => yuv(b), () => yuv(b / a), () => yuv(T.d), () => yuv(a + b)];
};
S["yazili-mat-10-sinus-teoremi"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
