// Matematik · 9. sınıf fonksiyonlar (açık uçlu) için bağımsız çözücüler: eşlemeyi kümeyle sayar, yolculuğu
// dakika dakika izler, ücreti dakika dakika hesaplar, asansörleri saniye saniye ilerletir, kenarları tarar.
const S = {};
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const b = [s.b1, s.b2, s.b3, s.b4, s.b5];
    return [() => b[2], () => new Set(b).size, () => b.filter((x) => x === s.b1).length, () => b.reduce((t, x) => t + x, 0)];
  }
  if (k === 2) {
    const konum = (t) => (t <= s.t1 ? (s.d * t) / s.t1 : t <= s.t1 + s.t2 ? s.d : s.d - (s.d * (t - s.t1 - s.t2)) / s.t3);
    let dur = 0; for (let t = 0; t < s.t1 + s.t2 + s.t3; t++) if (Math.abs(konum(t + 1) - konum(t)) < 1e-12) dur++;
    return [() => (konum(s.t1) - konum(0)) / (s.t1 / 60), () => dur, () => (konum(s.t1 + s.t2) - konum(s.t1 + s.t2 + s.t3)) / (s.t3 / 60), () => konum(s.t1 / 2)];
  }
  if (k === 3) {
    const ucret = (dk) => { let u = s.F, ek = dk - 60 * s.h0; while (ek > 0) { u += s.e; ek -= 60; } return u; };
    let enCok = 0; for (let dk = 1; dk <= 60 * 30; dk++) if (ucret(dk) === s.Y) enCok = dk;
    const ucretler = new Set(); for (let dk = 1; dk <= 720; dk++) if (ucret(dk) < 100) ucretler.add(ucret(dk));
    return [() => ucret(60 * s.h0 - 20), () => ucret(60 * (s.h0 + s.k) + 15), () => enCok / 60, () => ucretler.size];
  }
  if (k === 4) {
    const hA = (t) => s.h1 + s.v1 * t, hB = (t) => s.h2 - s.v2 * t;
    let T = 0; while (hA(T) < hB(T)) T++;
    let yer = 0; while (hB(yer) > 0) yer++;
    return [() => hA(s.t1), () => T, () => hA(T), () => yer];
  }
  const y = (x) => s.P / 2 - x;
  let say = 0; for (let x = 1; x < 1000; x++) if (y(x) > 0) say++;
  let xb = null; for (let x = 0; x <= s.P; x += 0.5) if (y(x) === s.b) xb = x;
  let kare = null; for (let x = 0; x <= s.P; x += 0.5) if (y(x) === x) kare = x;
  return [() => y(s.a), () => xb, () => say, () => kare];
};
S["yazili-mat-9-fonksiyon-yorum"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
