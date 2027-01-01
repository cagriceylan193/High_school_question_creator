// Matematik · 9. sınıf doğrusal denklem ve eşitsizlik (açık uçlu) için bağımsız çözücüler: koli, saat, dakika, not ve
// kenar uzunluklarını birer birer deneyerek koşulları sağlayan tam sayıları bulur ve sayar.
const S = {};
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const uygun = (lo, hi, f) => { const L = []; for (let x = lo; x <= hi; x++) if (f(x)) L.push(x); return L; };
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const bir = uygun(0, 100, (x) => s.p + s.k * x <= s.Lm), iki = uygun(0, 100, (x) => 2 * s.p + s.k * x <= s.Lm), x1 = Math.max(...bir);
    return [() => x1, () => s.Lm - s.p - s.k * x1, () => Math.max(...iki), () => Math.min(...uygun(0, 100, (x) => s.k * x >= 200))];
  }
  if (k === 2) {
    const ok = (B) => uygun(0, 200, (h) => s.c + s.r * h <= B), secenek = uygun(0, 200, (h) => h >= s.m && s.c + s.r * h <= s.B);
    return [() => Math.max(...ok(s.B)), () => s.c + s.r * s.m, () => secenek.length, () => Math.max(...ok(s.B + s.e))];
  }
  if (k === 3) {
    const b0 = s.a0 + (s.ra + s.rb) * s.t, A = (t) => s.a0 + s.ra * t, B = (t) => b0 - s.rb * t;
    let te = null, tf = null, tb = null; for (let t = 0; t < 10000; t++) { if (te === null && A(t) === B(t)) te = t; if (tf === null && A(t) - B(t) >= s.D) tf = t; if (tb === null && B(t) <= 0) tb = t; }
    return [() => te, () => A(te), () => tf, () => tb];
  }
  if (k === 4) {
    const S0 = s.n1 + s.n2 + s.n3, gecer = uygun(0, 100, (x) => (S0 + x) / 4 >= s.H);
    return [() => yuv(S0 / 3), () => Math.min(...gecer), () => yuv((S0 + 100) / 4), () => gecer.length];
  }
  const P = 6 * s.w + 6, cevre = (x) => 2 * (x + 2 * x + 3), L = uygun(1, 500, (x) => cevre(x) <= P), secim = L.filter((x) => x >= s.g), xm = Math.max(...L);
  return [() => xm, () => 2 * xm + 3, () => secim.length, () => P - cevre(s.g)];
};
S["yazili-mat-9-denklem-esitsizlik"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
