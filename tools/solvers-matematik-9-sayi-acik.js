// Matematik · 9. sınıf sayılar (açık uçlu) için bağımsız çözücüler: kareleri tarayarak, adım adım büyüterek
// ve koltukları tek tek sayarak bulur. Kesirli cevaplar ondalık değer olarak döner.
const S = {};
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    let kk = 0; while ((kk + 1) * (kk + 1) <= s.A) kk++;
    let a = 1; for (let x = 1; x * x <= s.A; x++) if (s.A % (x * x) === 0) a = x;
    let cit = 0; const cevre = 4 * Math.sqrt(s.A); while (cit < cevre - 1e-9) cit++;
    return [() => kk, () => a, () => cit, () => kk * kk];
  }
  if (k === 2) {
    const t = (h) => Math.sqrt(h / 5);
    let h2 = 0; while (t(h2) < 2 * s.t0 - 1e-9) h2++;
    let tk = 0; while (tk + 1 <= t(s.h1) + 1e-12) tk++;
    let say = 0; for (let h = 1; h <= 10000; h++) if (t(h) <= s.T + 1e-12) say++;
    return [() => t(s.h0), () => h2, () => tk, () => say];
  }
  if (k === 3) {
    let w = s.w0, alan = 1; const gen = [w];
    for (let i = 0; i < 12; i++) { w = (w * 3) / 2; gen.push(w); }
    let n1 = 0; do { n1++; alan = Math.pow(9 / 4, n1); } while (alan <= s.R);
    const nL = gen.filter((g, i) => i > 0 && g <= s.Lm + 1e-9).length;
    return [() => gen[2], () => (gen[2] * gen[2]) / (s.w0 * s.w0), () => n1, () => nL];
  }
  if (k === 4) {
    const sac = s.a * 1e-5, vir = s.b * 1e-8, kag = s.c * 1e-5;
    return [() => Math.round(sac / vir), () => Math.round(1e-3 / vir), () => Math.round(kag / sac), () => Math.round((s.N * kag) / 1e-3 * 1e6) / 1e6];
  }
  const koltuk = (sira, sutun) => { let n = 0; for (let r = 0; r < sira; r++) for (let c = 0; c < sutun; c++) n++; return n; };
  const yeni = koltuk(s.m - s.k, s.m + s.k);
  return [() => yeni, () => koltuk(s.m, s.m) - yeni, () => koltuk(s.m - s.j, s.m + s.j), () => koltuk(s.m - 1, s.m + 1) + 1];
};
S["yazili-mat-9-sayi-model"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
