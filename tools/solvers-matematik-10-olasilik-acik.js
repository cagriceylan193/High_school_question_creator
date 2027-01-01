// Matematik · 10. sınıf sayma ve olasılık (açık uçlu) için bağımsız çözücüler: şifreleri, parçaları, yolları ve
// dizilimleri tek tek üretip sayar; okçularda dört durumu ayrı ayrı toplar.
const S = {};
const kelimeler = ["KAYAK", "ANANAS", "MASAL", "SALATA", "KELEBEK"];
const dizilimler = (k) => { const out = new Set(); const rec = (kalan, yol) => { if (!kalan.length) { out.add(yol); return; } for (let i = 0; i < kalan.length; i++) rec(kalan.slice(0, i) + kalan.slice(i + 1), yol + kalan[i]); }; rec(k, ""); return [...out]; };
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const harf = [...Array(s.n).keys()], sesli = (h) => h < s.v;
    let fark = 0, tekrar = 0, ilkSes = 0, sessiz = 0;
    for (const a of harf) for (const b of harf) for (const c of harf) {
      tekrar++;
      if (a !== b && b !== c && a !== c) { fark++; if (sesli(a)) ilkSes++; if (!sesli(a) && !sesli(b) && !sesli(c)) sessiz++; }
    }
    return [() => fark, () => tekrar, () => ilkSes, () => sessiz / fark];
  }
  if (k === 2) {
    const parcalar = [];
    const nA = 10 * s.a, kA = (nA * s.dA) / 100, nB = 1000 - nA, kB = (nB * s.dB) / 100;
    for (let i = 0; i < nA; i++) parcalar.push({ m: "A", k: i < kA });
    for (let i = 0; i < nB; i++) parcalar.push({ m: "B", k: i < kB });
    const kus = parcalar.filter((p) => p.k), A = parcalar.filter((p) => p.m === "A");
    return [() => kus.length, () => kus.length / 1000, () => kus.filter((p) => p.m === "A").length / kus.length, () => A.filter((p) => !p.k).length / A.length];
  }
  if (k === 3) {
    let tot = 0, thru = 0;
    const git = (x, y, p) => { if (x === s.m && y === s.n) { tot++; if (p) thru++; return; } if (x < s.m) git(x + 1, y, p || (x + 1 === 1 && y === 1)); if (y < s.n) git(x, y + 1, p || (x === 1 && y + 1 === 1)); };
    git(0, 0, false);
    return [() => tot, () => thru, () => tot - thru, () => thru / tot];
  }
  if (k === 4) {
    const kel = kelimeler[s.iw - 1], d = dizilimler(kel), bas = s.iw === 2 ? "N" : s.iw === 3 ? "M" : s.iw === 4 ? "S" : "K", son = s.iw === 5 ? "E" : "A";
    return [() => d.length, () => d.filter((x) => x[0] === bas).length, () => d.filter((x) => x[x.length - 1] === son).length, () => 1 / d.length];
  }
  const p = s.pa / s.pb, q = s.qa / s.qb;
  const durum = [[1, 1, p * q], [1, 0, p * (1 - q)], [0, 1, (1 - p) * q], [0, 0, (1 - p) * (1 - q)]];
  const top = (fn) => durum.filter(([a, b]) => fn(a + b)).reduce((t, d) => t + d[2], 0);
  return [() => top((n) => n === 2), () => top((n) => n === 0), () => top((n) => n >= 1), () => top((n) => n === 1)];
};
S["yazili-mat-10-olasilik-karar"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
