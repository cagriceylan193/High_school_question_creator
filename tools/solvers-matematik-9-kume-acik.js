// Matematik · 9. sınıf kümeler (açık uçlu) için bağımsız çözücüler: alt kümeleri ve sıralı ikilileri tek tek üretir,
// katları ve harfleri Set ile sayar, sayıları türlerine göre denetler.
const S = {};
const altKumeler = (n) => { const out = []; for (let m = 0; m < 1 << n; m++) out.push([...Array(n).keys()].filter((i) => m & (1 << i))); return out; };
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const a = altKumeler(s.n); // 0: mantar, 1: sucuk, 2: mısır
    return [() => a.length, () => a.filter((x) => x.length > 0).length, () => a.filter((x) => x.includes(0)).length, () => a.filter((x) => !x.includes(1) && !x.includes(2)).length];
  }
  if (k === 2) {
    const T = [...Array(s.a).keys()], P = [...Array(s.b).keys()], A = [...Array(s.c).keys()];
    const TP = T.flatMap((t) => P.map((p) => [t, p]));
    return [() => TP.length, () => TP.flatMap((x) => A.map((y) => [...x, y])).length, () => TP.filter(([t]) => t === 0).length, () => T.slice(1).length * (P.length + 1)];
  }
  if (k === 3) {
    const E = [...Array(s.N).keys()].map((i) => i + 1), A = new Set(E.filter((x) => x % 2 === 0)), B = new Set(E.filter((x) => x % 3 === 0));
    return [() => [...A].filter((x) => !B.has(x)).length, () => [...B].filter((x) => !A.has(x)).length, () => new Set([...A, ...B]).size, () => E.filter((x) => !A.has(x) && !B.has(x)).length];
  }
  if (k === 4) {
    const [w1, w2] = [["KALEM", "KİTAP"], ["BAHÇE", "BAKKAL"], ["SİNEMA", "MÜZİK"], ["ORMAN", "ARMUT"], ["KARPUZ", "KAVUN"]][s.iw - 1];
    const A = new Set(w1), B = new Set(w2), fark = (X, Y) => [...X].filter((h) => !Y.has(h)).length;
    return [() => new Set([...A, ...B]).size, () => [...A].filter((h) => B.has(h)).length, () => fark(A, B), () => fark(A, B) + fark(B, A)];
  }
  const d = [16, 5, 25, 12, 9, 20][s.id - 1], g = [9, 7, 16, 11][s.ig - 1], b = [12, 9, 10, 8, 14, 15][s.ib - 1], c = [4, 2, 5, 3, 4, 4][s.ib - 1];
  const kok = (x) => { const r = Math.round(Math.sqrt(x)); return r * r === x ? r : null; };
  // her sayı: [değer tam sayı mı, rasyonel mi]
  const L = [[-s.a, true], [b / c, true], [kok(d) !== null ? kok(d) : Math.sqrt(d), kok(d) !== null], [s.e / 10, true], [Math.PI, false], [s.fv, true], [kok(g) !== null ? -kok(g) : -Math.sqrt(g), kok(g) !== null], [0, true]];
  const tam = ([x, r]) => r && Number.isInteger(x);
  return [() => L.filter((z) => tam(z) && z[0] >= 0).length, () => L.filter(tam).length, () => L.filter((z) => z[1]).length, () => L.filter((z) => !z[1]).length];
};
S["yazili-mat-9-kume-islem"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
