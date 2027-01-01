// Matematik · 9. sınıf mantık (açık uçlu) için bağımsız çözücüler: önermeleri her x, her öğrenci ve her gün için
// doğrudan değerlendirir; Öklid algoritmasını çalıştırır; akıllı ev kuralının 8 satırlık tablosunu kurar.
const S = {};
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const xs = [...Array(s.N).keys()].map((i) => i + 1), p = (x) => x % 2 === 0, q = (x) => x > s.a, say = (fn) => xs.filter(fn).length;
    return [() => say((x) => p(x) && q(x)), () => say((x) => p(x) || q(x)), () => say((x) => !(!p(x) || q(x))), () => say((x) => !p(x) && !q(x))];
  }
  if (k === 2) {
    const pu = [1, 2, 3, 4, 5, 6].map((i) => s["s" + i]);
    let kEn = 0; for (let kk = 0; kk <= 100; kk++) if (pu.every((x) => x >= kk)) kEn = kk;
    return [() => pu.filter((x) => !(x >= s.a)).length, () => pu.filter((x) => x >= s.b).length, () => pu.filter((x) => !(x > s.a)).length, () => kEn];
  }
  if (k === 3) {
    const g = [...Array(10).keys()].map((i) => [s["r" + (i + 1)] === 1, s["e" + (i + 1)] === 1]), say = (fn) => g.filter(([p, q]) => fn(p, q)).length;
    const ise = (a, b) => !a || b;
    return [() => say((p, q) => !ise(p, q)), () => say((p, q) => !ise(q, p)), () => say((p, q) => p && q), () => say((p, q) => !(p || q))];
  }
  if (k === 4) {
    const A = s.g * s.u, B = s.g * s.w;
    let a = A, b = B, adim = 0, ilk = null;
    while (true) { const r = a % b; adim++; if (ilk === null) ilk = r; if (r === 0) break; a = b; b = r; }
    return [() => b, () => adim, () => ilk, () => { let m = A; while (m % B !== 0) m += A; return m; }];
  }
  const Lf = (h, kk, a) => (s.iF === 1 ? (h && kk) || a : s.iF === 2 ? h && (kk || a) : (h || kk) && !a);
  const satir = []; for (const h of [0, 1]) for (const kk of [0, 1]) for (const a of [0, 1]) satir.push([h, kk, a, Lf(h, kk, a) ? 1 : 0]);
  return [() => satir.filter((r) => r[3]).length, () => satir.filter((r) => r[2] && r[3]).length, () => satir.filter((r) => !r[0] && r[3]).length, () => (Lf(1, 0, 0) ? 1 : 0)];
};
S["yazili-mat-9-mantik-karar"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
