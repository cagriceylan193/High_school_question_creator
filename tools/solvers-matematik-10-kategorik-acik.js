// Matematik · 10. sınıf iki kategorik değişken (açık uçlu) için bağımsız çözücüler: her kişi, ziyaretçi, yolculuk ya da
// fidan için bir kayıt oluşturur; istenen grupları süzerek sayar ve yüzdeleri bu sayımlardan hesaplar.
const S = {};
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const kayit = (gruplar) => { const L = []; for (const [g, d, n] of gruplar) for (let i = 0; i < n; i++) L.push({ g, d }); return L; };
const say = (L, f) => L.filter(f).length;
const yuzde = (L, f, h) => yuv((100 * say(L, (r) => f(r) && h(r))) / say(L, f));
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const nG = 20 * s.i, nY = 20 * s.j, a = (nG * 5 * s.ka) / 100, b = (nY * 5 * s.kb) / 100;
    const L = kayit([["genc", "roman", a], ["genc", "bilim", nG - a], ["yet", "roman", b], ["yet", "bilim", nY - b]]);
    return [() => say(L, (r) => r.g === "genc" && r.d === "bilim"), () => say(L, (r) => r.g === "yet" && r.d === "bilim"), () => yuzde(L, (r) => r.g === "genc", (r) => r.d === "roman"), () => yuzde(L, (r) => r.g === "yet", (r) => r.d === "roman")];
  }
  if (k === 2) {
    const nA = 50 * s.i, nB = 50 * s.j, a = s.i * s.ka, c = s.j * s.kb;
    const L = kayit([["A", 1, a], ["A", 0, nA - a], ["B", 1, c], ["B", 0, nB - c]]);
    const pA = yuzde(L, (r) => r.g === "A", (r) => r.d === 1), pB = yuzde(L, (r) => r.g === "B", (r) => r.d === 1);
    return [() => pA, () => pB, () => say(L, (r) => r.d === 1), () => yuv((1000 * Math.max(pA, pB)) / 100)];
  }
  if (k === 3) {
    const nO = 20 * s.i, nT = 20 * s.j, s2 = (nO * 5 * s.p) / 100, t2 = (nT * 5 * s.q) / 100;
    const L = kayit([["ogr", "ici", nO - s2], ["ogr", "sonu", s2], ["tam", "ici", nT - t2], ["tam", "sonu", t2]]);
    return [() => yuzde(L, (r) => r.d === "sonu", (r) => r.g === "ogr"), () => yuzde(L, (r) => r.g === "ogr", (r) => r.d === "sonu"), () => yuzde(L, (r) => r.g === "tam", (r) => r.d === "sonu"), () => L.length];
  }
  if (k === 4) {
    const nM = 20 * s.i, nK = 20 * s.j, a = (nM * 5 * s.ka) / 100, c = (nK * 5 * s.kb) / 100;
    const L = kayit([["M", 1, a], ["M", 0, nM - a], ["K", 1, c], ["K", 0, nK - c]]);
    const oran = say(L, (r) => r.d === 1) / L.length, EM = nM * oran, EK = nK * oran;
    return [() => yuv(100 * oran), () => yuv(EM), () => yuv(Math.abs(a - EM)), () => yuv(EK)];
  }
  const nX = 20 * s.i, nY = 20 * s.j, x = (nX * 5 * s.ka) / 100, y = (nY * 5 * s.kb) / 100;
  const L = kayit([["X", 1, x], ["X", 0, nX - x], ["Y", 1, y], ["Y", 0, nY - y]]);
  const pX = yuzde(L, (r) => r.g === "X", (r) => r.d === 1), pY = yuzde(L, (r) => r.g === "Y", (r) => r.d === 1);
  return [() => pX, () => pY, () => yuzde(L, (r) => r.d === 0, (r) => r.g === "X"), () => yuv((200 * Math.max(pX, pY)) / 100)];
};
S["yazili-mat-10-kategorik-karar"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
