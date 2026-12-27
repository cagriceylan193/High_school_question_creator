// Matematik · 9. sınıf olasılık ve veri (questions/matematik-9-olasilik-veri-zor.js) için bağımsız çözümler:
// örnek uzayın her sonucu tek tek üretilip sayılır; veriler dizi olarak kurulup sıralanır.
"use strict";
const S = {};
const seri = (n) => Array.from({ length: n }, (_, i) => i + 1);
const toplam = (d) => d.reduce((a, b) => a + b, 0);
const ort = (d) => toplam(d) / d.length;
const ortanca = (d) => { const s = [...d].sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const aciklik = (d) => Math.max(...d) - Math.min(...d);
const sapma = (d) => Math.sqrt(toplam(d.map((x) => (x - ort(d)) ** 2)) / (d.length - 1));
const oran = (d, f) => d.filter(f).length / d.length;
const ikili = (a, b) => a.flatMap((x) => b.map((y) => [x, y]));

S["mat-9-olasilik-agac-zor"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return oran(ikili(seri(s.m), seri(s.n)), ([a, b]) => (a * b) % 2 === 0);
  if (kk === 2) {
    // her para yüzünde torbadan eşit ağırlıklı sonuç: torba büyüklükleri çarpımı kadar tekrar
    const t = (r, b, tekrar) => Array.from({ length: tekrar }, () => [...Array(r).fill(1), ...Array(b).fill(0)]).flat();
    return oran([...t(s.r1, s.b1, s.r2 + s.b2), ...t(s.r2, s.b2, s.r1 + s.b1)], (x) => x === 1);
  }
  if (kk === 3) return oran(ikili(seri(s.n), seri(s.n)), ([a, b]) => Math.abs(a - b) >= s.k);
  if (kk === 4) return oran(ikili(seri(s.n), seri(s.n)).filter(([a, b]) => a !== b), ([a, b]) => a + b <= s.t);
  return oran(ikili(seri(s.n), seri(s.n)), ([a, b]) => (a <= s.k) + (b <= s.k) === 1);
};

S["mat-9-veri-karsilastirma"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) {
    const t = [s.v1]; for (let i = 1; i <= 9; i++) t.push(t[i - 1] + s["e" + i]);
    const A = [0, 1, 3, 4, 6].map((i) => t[i]), B = [2, 5, 7, 8, 9].map((i) => t[i]);
    return ortanca([...A, ...B]) - ortanca(A);
  }
  if (kk === 2) {
    const d = [s.m, s.m - s.q, s.H, s.m + s.r, s.m - s.p, s.m + s.q + s.p - s.r], k = d.filter((x) => x !== Math.max(...d));
    return ort(d) - ort(k) + (ortanca(d) - ortanca(k));
  }
  if (kk === 3) { const ca = (q) => q[3] - q[1]; return ca([s.a0, s.a1, s.a2, s.a3, s.a4]) - ca([s.b0, s.b1, s.b2, s.b3, s.b4]); }
  if (kk === 4) {
    const not = (a, b, c) => (3 * a + 3 * b + 4 * c) / 10;
    for (let y = 0; y <= 100; y++) if (Math.abs(not(s.d, s.e, y) - not(s.a, s.b, s.c)) < 1e-9) return y;
    return NaN;
  }
  const veri = (c) => c.flatMap((n, i) => Array(n).fill(10 * i + 5));
  return ort(veri([s.b1, s.b2, s.b3, s.b4])) - ort(veri([s.a1, s.a2, s.a3, s.a4]));
};

// --- açık uçlu ---
const karar = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const A = [s.m + s.a, s.m - s.a, s.m, s.m + s.a, s.m - s.a], B = [s.m - s.b, s.m + s.b, s.m, s.m - s.b, s.m + s.b]; return [() => ort(A), () => sapma(A), () => ort(B), () => sapma(B)]; }
  if (kk === 2) { const A = [s.p - 1, s.p, s.p, s.p + 1, s.p + s.hu], B = [-2, -1, 0, 1, 2].map((k) => s.q + k); return [() => ort(A), () => ortanca(A), () => ort(B), () => aciklik(A)]; }
  if (kk === 3) { const A = [-2, -1, 0, 1, 2].map((k) => s.m + k * s.a), B = [-2, -1, 0, 1, 2].map((k) => s.mb + k * s.c); return [() => ort(A), () => ort(B), () => aciklik(A), () => aciklik(B)]; }
  if (kk === 4) { const A = [-3, -2, -1, 0, 1, 2, 3].map((k) => s.m + k * s.st), B = [-2, -1, 0, 0, 1, 1, 1].map((k) => s.n + k * s.u); return [() => ortanca(A), () => aciklik(A), () => aciklik(B), () => ort(B)]; }
  const K = [-1, 0, 1, -1, 1].map((k) => s.m + k * s.a), L = [-2, 1, 2, -1, 0].map((k) => s.mk + k * s.c);
  return [() => ort(K), () => sapma(K), () => ort(L), () => aciklik(L)];
};
S["yazili-mat-9-veri-karar"] = { parts: Object.fromEntries([0, 1, 2, 3].map((k) => [k, (s) => karar(s)[k]()])) };
module.exports = S;
