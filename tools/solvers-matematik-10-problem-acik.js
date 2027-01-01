// Matematik · 10. sınıf problemler (açık uçlu) için bağımsız çözücüler: karışımı, koşuyu, fiyatları ve yaşları
// adım adım benzeterek ya da tam sayıları tarayarak bulur.
const S = {};
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const seker = (kgA, kgB) => (kgA * s.p + kgB * s.q) / 100;
    let a = null; for (let x = 0; x <= s.T * 10; x++) { const kg = x / 10; if (Math.abs(seker(kg, s.T - kg) - (s.t * s.T) / 100) < 1e-9) { a = kg; break; } }
    let w = null; const sk = (s.t * s.T) / 100; for (let x = 0; x <= 5000; x++) if (Math.abs((100 * sk) / (s.T + x) - s.s) < 1e-9) { w = x; break; }
    return [() => seker(s.x1, s.y1), () => (100 * seker(s.x1, s.y1)) / (s.x1 + s.y1), () => a, () => w];
  }
  if (k === 2) {
    // saniye saniye benzetim (0,01 dk adım): konumlar tur uzunluğunda
    const dt = 0.01, C = s.C;
    const ilk = (yon) => { for (let i = 1; i < 100000; i++) { const t = i * dt, p1 = s.v1 * t, p2 = yon * s.v2 * t, fark = ((p1 - p2) % C + C) % C; if (fark < 1e-6 || C - fark < 1e-6) return Math.round(t * 100) / 100; } return NaN; };
    const tZit = ilk(-1), tAyni = ilk(1);
    let say = 0; for (let i = 1; i * dt <= s.Tm + 1e-9; i++) { const t = i * dt, top = (s.v1 + s.v2) * t; if (Math.abs(top / C - Math.round(top / C)) < 1e-7 && Math.round(top / C) > 0) say++; }
    return [() => tZit, () => tAyni, () => say, () => (s.v1 * tAyni) / C];
  }
  if (k === 3) {
    const f1 = (s.P * (100 + s.a)) / 100, f2 = f1 - (f1 * s.b) / 100;
    const ters = s.P - (s.P * s.b) / 100, son = ters + (ters * s.a) / 100;
    return [() => f1, () => f2, () => (100 * (s.P - f2)) / s.P, () => son];
  }
  if (k === 4) {
    let c = null; for (let x = 1; x < 100; x++) if (s.k * x + s.n === s.m * (x + s.n)) { c = x; break; }
    const A = s.k * c; let z = null; for (let y = 0; y < 100; y++) if (A + y + c + y === A + c + 2 * s.z) { z = y; break; }
    return [() => c, () => A, () => A - c, () => z];
  }
  const yum = (s.e * s.N) / s.kisi; let kol = 0; while (kol * s.yk < yum) kol++;
  let enCok = 0; for (let n = 1; n < 1000; n++) if ((s.u * n) / s.kisi <= s.un + 1e-9) enCok = n;
  return [() => (s.u * s.N) / s.kisi, () => yum, () => kol * s.pk, () => enCok];
};
S["yazili-mat-10-problem-plan"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
