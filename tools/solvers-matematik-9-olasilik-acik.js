// Matematik · 9. sınıf olasılık (açık uçlu) için bağımsız çözücüler: zar çiftlerini, atışları, gelme dakikalarını,
// kartları ve tahta karelerini tek tek sayar.
const S = {};
const asal = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const c = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) c.push([a, b]);
    const P = (fn) => c.filter(([a, b]) => fn(a, b)).length / c.length;
    return [() => P((a, b) => a + b === s.s), () => P((a, b) => a + b >= s.t), () => P((a, b) => (a + b) % s.m === 0), () => P((a, b) => Math.abs(a - b) === s.fa)];
  }
  if (k === 2) {
    const u = (s.N * s.pu) / 100, u2 = (s.N2 * s.pu2) / 100;
    return [() => u / s.N, () => (s.N - u) / s.N, () => Math.round((1000 * u) / s.N), () => (u + u2) / (s.N + s.N2)];
  }
  if (k === 3) {
    const P = (T, fn) => { let say = 0; for (let m = 1; m <= T; m++) if (fn(T - m)) say++; return say / T; };
    return [() => P(s.T, (b) => b <= s.w), () => P(s.T, (b) => b > s.w2), () => P(s.T, (b) => b === 0), () => P(s.T2, (b) => b <= s.w)];
  }
  if (k === 4) {
    const N = [20, 24, 25, 30, 36, 40][s.iN - 1], kart = [...Array(N).keys()].map((i) => i + 1), P = (fn) => kart.filter(fn).length / N;
    return [() => P(asal), () => P((x) => x % 3 === 0), () => P((x) => asal(x) || x % 3 === 0), () => P((x) => !asal(x) && x % 3 !== 0)];
  }
  const n = s.n, kare = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) kare.push([i, j]);
  const kenar = ([i, j]) => i === 0 || j === 0 || i === n - 1 || j === n - 1, P = (fn) => kare.filter(fn).length / (n * n);
  return [() => P(kenar), () => P(([i, j]) => (i === 0 || i === n - 1) && (j === 0 || j === n - 1)), () => P((q) => !kenar(q)), () => P(([i, j]) => i === j || i + j === n - 1)];
};
S["yazili-mat-9-olasilik-model"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
