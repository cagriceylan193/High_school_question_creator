// Matematik · 10. sınıf mutlak değer (açık uçlu) için bağımsız çözücüler: tam sayıları ve ızgarayı tarayarak sayar.
const S = {};
const tara = (lo, hi, fn) => { const out = []; for (let x = lo; x <= hi; x++) if (fn(x)) out.push(x); return out; };
const enKucuk = (lo, hi, fn) => { let b = Infinity; for (let x = lo; x <= hi; x += 0.5) b = Math.min(b, fn(x)); return b; };
const coz = (s) => {
  const k = s.kurgu || 1, A = Math.abs;
  if (k === 1) {
    const f = (x) => A(x - s.a) + A(x - s.b), m = enKucuk(-100, 200, f);
    return [() => f(s.b + s.e), () => m, () => tara(-100, 200, (x) => f(x) === m).length, () => tara(-100, 200, (x) => f(x) <= s.L + 2 * s.k).length];
  }
  if (k === 2) {
    const P = (T) => s.k * A(T - s.H), kok = tara(-100, 200, (T) => P(T) === s.k * s.m);
    return [() => P(s.H - s.t1), () => kok[0] + kok[kok.length - 1], () => kok[kok.length - 1] - kok[0], () => tara(-100, 200, (T) => P(T) <= s.k * s.q).length];
  }
  if (k === 3) {
    const y = (x) => s.c - A(x - s.m), h = s.c - s.u, kok = tara(0, 2 * s.m, (x) => y(x) === h);
    let max = -Infinity; for (let x = 0; x <= 2 * s.m; x += 0.25) max = Math.max(max, y(x));
    return [() => max, () => y(0), () => kok[kok.length - 1] - kok[0], () => tara(0, 2 * s.m, (x) => y(x) >= h).length];
  }
  if (k === 4) {
    const dA = (x) => A(x - s.a), dB = (x) => A(x - s.b), iki = tara(-200, 400, (x) => dA(x) === 2 * dB(x));
    return [() => tara(-200, 400, (x) => dA(x) === dB(x))[0], () => iki.find((x) => x > s.b), () => iki.find((x) => x > s.a && x < s.b), () => tara(s.a, s.b, (x) => dB(x) < dA(x)).length];
  }
  const C = (x) => s.p * A(x - s.a) + s.q * A(x - s.b);
  let best = null; for (let x = -100; x <= 200; x++) if (best === null || C(x) < C(best)) best = x;
  return [() => C(s.b), () => C((s.a + s.b) / 2), () => best, () => C(best)];
};
S["yazili-mat-10-mutlak-karar"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
