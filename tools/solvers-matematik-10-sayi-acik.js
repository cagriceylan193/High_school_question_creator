// Matematik · 10. sınıf sayılar (açık uçlu) için bağımsız çözücüler: rakamları ve sayıları tek tek deneyerek,
// saatleri adım adım ilerleterek ve sayfaları formalara dağıtarak bulur.
const S = {};
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const kod = (a, b) => 100 * (100 * s.p + 10 * s.q + s.r) + 10 * a + b;
    const b4 = [...Array(10).keys()].filter((b) => kod(s.a0, b) % 4 === 0).length;
    let enAz = Infinity; for (let a = 0; a <= 9; a++) for (let b = 0; b <= 9; b++) if (kod(a, b) % 9 === 0) enAz = Math.min(enAz, a + b);
    const b9 = [...Array(10).keys()].filter((b) => kod(s.a0, b) % 9 === 0);
    let enB = -1; for (let a = 0; a <= 9; a++) for (let b = 0; b <= 9; b++) if (kod(a, b) % 45 === 0) enB = Math.max(enB, kod(a, b));
    return [() => b4, () => enAz, () => (b9.length === 1 ? b9[0] : NaN), () => enB];
  }
  if (k === 2) {
    let x = 0, n = s.N; while (n % 2 === 0) { n /= 2; x++; }
    const kare = (m) => Number.isInteger(Math.round(Math.sqrt(m))) && Math.round(Math.sqrt(m)) ** 2 === m;
    const kup = (m) => Math.round(Math.cbrt(m)) ** 3 === m;
    let kk = 1; while (!kare(s.N * kk)) kk++;
    let kc = 1; while (!kup(s.N * kc)) kc++;
    return [() => x, () => kk, () => Math.round(Math.sqrt(s.N * kk)), () => kc];
  }
  if (k === 3) {
    const son = (n) => { let d = 1; for (let i = 0; i < n; i++) d = (d * s.g) % 10; return d; };
    const s4 = son(4);
    let say = 0; for (let n = 1; n <= s.N; n++) if (son(n) === s4) say++;
    return [() => son(s.n1), () => say, () => (son(s.n1) + son(s.n2)) % 10, () => son(s.n1) % 5];
  }
  if (k === 4) {
    let saat = s.h0, gun = 0; for (let i = 0; i < s.D; i++) { saat++; if (saat === 24) { saat = 0; gun++; } }
    let yer = saat; for (let i = 0; i < s.z; i++) yer = (yer + 1) % 24;
    let sef = 1, t = s.h0; do { t = (t + s.P) % 24; sef++; } while (t !== s.h0);
    return [() => saat, () => gun, () => yer, () => sef];
  }
  let forma = 0, dolu = 0; while (dolu < s.n) { forma++; dolu += s.F; }
  let hangi = 0, son = 0; while (son < s.sy) { hangi++; son += s.F; }
  return [() => forma, () => forma * s.F - s.n, () => hangi, () => s.K * forma];
};
S["yazili-mat-10-sayi-kalan"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
