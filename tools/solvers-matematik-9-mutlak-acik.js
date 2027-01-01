// Matematik · 9. sınıf mutlak değer (açık uçlu) için bağımsız çözücüler: blok blok yürür, sıcaklıkları sayı
// doğrusunda sayar, fiyatı gün gün izler, sapmaları tek tek hesaplar, teslim bölgelerini 0,01 km adımla tarar.
const S = {};
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const yuru = (P, Q) => { let [x, y] = P, adim = 0; while (x !== Q[0]) { x += Math.sign(Q[0] - x); adim++; } while (y !== Q[1]) { y += Math.sign(Q[1] - y); adim++; } return adim; };
    const A = [s.x1, s.y1], B = [s.x2, s.y2], C = [s.x3, s.y3];
    return [() => yuru(A, B), () => yuru(A, C), () => yuru(A, B) + yuru(B, C), () => yuru(A, B) + yuru(B, C) - yuru(A, C)];
  }
  if (k === 2) {
    const ara = (p, q) => { let n = 0; for (let t = Math.min(p, q); t < Math.max(p, q); t++) n++; return n; };
    return [() => ara(-s.a, s.b), () => ara(-s.c, s.d), () => ara(-s.a, -s.c), () => ara(-s.a - s.e, s.b)];
  }
  if (k === 3) {
    const d = [s.d1, s.d2, s.d3, s.d4, s.d5]; let fiyat = s.P, hareket = 0;
    d.forEach((x) => { hareket += Math.abs(x); fiyat += x; });
    return [() => fiyat, () => hareket, () => Math.max(...d.map(Math.abs)), () => d.filter((x) => Math.abs(x) >= s.k).length];
  }
  if (k === 4) {
    const e5 = -(s.e1 + s.e2 + s.e3 + s.e4), w = [s.e1, s.e2, s.e3, s.e4, e5].map((e) => s.m + e), ort = w.reduce((t, x) => t + x, 0) / 5;
    const sap = w.map((x) => Math.abs(x - ort)), top = sap.reduce((t, x) => t + x, 0);
    return [() => ort, () => top, () => top / 5, () => sap.filter((x) => x <= 2).length];
  }
  const c = s.a + s.g, bir = (x) => Math.abs(x - s.a) <= s.r1 + 1e-9, iki = (x) => Math.abs(x - c) <= s.r2 + 1e-9;
  let ortak = 0, birlesim = 0; for (let i = 0; i < 100000; i++) { const x = i / 1000 + 0.0005; if (bir(x) && iki(x)) ortak += 0.001; if (bir(x) || iki(x)) birlesim += 0.001; }
  let tamBir = 0, tamIki = 0; for (let x = -100; x <= 200; x++) { if (bir(x)) tamBir++; if (bir(x) && iki(x)) tamIki++; }
  return [() => tamBir, () => Math.round(ortak * 100) / 100, () => Math.round(birlesim * 100) / 100, () => tamIki];
};
S["yazili-mat-9-mutlak-model"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
