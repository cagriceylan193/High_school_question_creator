// Matematik · 10. sınıf veri (açık uçlu) için bağımsız çözücüler: veri listelerini kurup ortalama, standart sapma,
// medyan ve mod değerlerini doğrudan tanımlarından hesaplar; dönüşümleri örnek bir veri setinde uygular.
const S = {};
const ort = (d) => d.reduce((t, x) => t + x, 0) / d.length;
const sap = (d) => { const m = ort(d); return Math.sqrt(ort(d.map((x) => (x - m) ** 2))); };
const med = (d) => { const s = [...d].sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [s.m - 7 * s.t, s.m - s.t, s.m + s.t, s.m + 7 * s.t], B = [s.m - s.sB, s.m - s.sB, s.m + s.sB, s.m + s.sB];
    return [() => ort(A), () => yuv(sap(A)), () => yuv(sap(B)), () => yuv(Math.min(sap(A), sap(B)))];
  }
  if (k === 2) {
    // ortalaması ort, standart sapması ss olan örnek veri: ort ± ss (eşit sayıda)
    const d = [s.ort - s.ss, s.ort + s.ss, s.ort - s.ss, s.ort + s.ss], kat = s.kk / 100;
    return [() => yuv(ort(d.map((x) => x + s.c))), () => yuv(sap(d.map((x) => x + s.c))), () => yuv(ort(d.map((x) => x * kat))), () => yuv(sap(d.map((x) => x * kat)))];
  }
  if (k === 3) {
    const w3 = 100 - s.w1 - s.w2, not = (y) => (s.w1 * y + s.w2 * s.p + w3 * s.r) / 100;
    let gy = null; for (let y = 0; y <= 100; y++) if (Math.abs(not(y) - s.H) < 1e-9) gy = y;
    return [() => not(s.y), () => (s.w1 * s.y) / 100, () => gy, () => not(s.y + 10) - not(s.y)];
  }
  if (k === 4) {
    const h = [s.h1]; [2, 3, 4, 5, 6].forEach((i) => h.push(h[h.length - 1] + s["g" + i]));
    const d = [...h, s.X];
    return [() => yuv(ort(d)), () => med(d), () => yuv(ort(h)), () => med(h)];
  }
  const d = []; [0, 1, 2, 3, 4].forEach((c) => { for (let i = 0; i < s["f" + c]; i++) d.push(c); });
  const say = {}; d.forEach((x) => (say[x] = (say[x] || 0) + 1));
  const mod = +Object.keys(say).sort((a, b) => say[b] - say[a])[0];
  return [() => d.length, () => ort(d), () => mod, () => med(d)];
};
S["yazili-mat-10-veri-karar"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
