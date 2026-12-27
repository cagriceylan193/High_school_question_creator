// questions/matematik-9-olasilik-veri-uc.js için bağımsız çözücüler: örnek uzay tek tek listelenip sayılır.
"use strict";
const S = {};
const seq = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const pairs = (A, B) => A.flatMap((a) => B.map((b) => [a, b]));
const oran = (U, f) => U.filter(f).length / U.length;
const list = (...g) => g.flatMap(([ad, n]) => Array(n).fill(ad));

S["mat-9-olasilik-zor-iki"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    for (let red = 1; red < 500; red++) if (red * (s.b - s.a) === s.a * s.m) return oran(list(["K", red], ["M", s.m + s.e]), (t) => t === "K");
    return NaN;
  }
  if (k === 2) { const C = list(["Y", s.g], ["o", s.n - s.g]); return oran(pairs(C, C), ([a, b]) => a === "Y" || b === "Y"); }
  if (k === 3) {
    const atis = [s.f1, s.f2, s.f3, s.f4, s.f5, s.f6].flatMap((f, i) => Array(f).fill(i + 1));
    const asal = (x) => x > 1 && seq(2, x - 1).every((d) => x % d);
    return Math.abs(oran(atis, asal) - oran(seq(1, 6), asal));
  }
  if (k === 4) return oran(pairs(seq(1, s.m), seq(1, s.n)), ([o, b]) => (10 * o + b) % 2 === 0 || o > s.t);
  for (let red = 0; red <= s.n; red++) if (red * s.N === s.Kk * s.n) return oran(list(["K", red], ["M", s.n - red - s.e]), (t) => t === "K");
  return NaN;
};

S["mat-9-olasilik-kolay-iki"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return oran(seq(1, s.n), (x) => x % s.d === 0);
  if (k === 2) return oran([s.f1, s.f2, s.f3, s.f4, s.f5, s.f6], (x) => x > s.t);
  if (k === 3) return oran(list(["kare", s.a], ["ucgen", s.b], ["daire", s.c]), (t) => t === "ucgen");
  if (k === 4) return oran(list(["K", s.k], ["S", s.s], ["M", s.m]), (t) => t !== "M");
  return oran(list(["y", s.a], ["servis", s.b], ["o", s.c], ["bi", s.d]), (t) => t === "servis");
};

const zar = (s) => pairs(seq(1, s.n), seq(1, s.n));
const tkm = (s) => pairs(list(["t", s.a], ["k", s.b], ["m", s.c]), list(["t", s.d], ["k", s.e], ["m", s.g]));
const yener = { t: "m", k: "t", m: "k" };
const bil = (s) => { const C = list(["K", s.r], ["M", s.m]); return pairs(C, C); };
const cark = (s) => list(["K", s.r], ["M", s.m]);
const kart = (s) => list(["A", s.a], ["B", s.b], ["0", s.N - s.a - s.b]);
const para = (s, t) => (t === "A" ? s.A : t === "B" ? s.B : 0);
const dal = (fs) => (s) => fs[(s.kurgu || 1) - 1](s);
const tur = (s) => seq(1, s.N).map((i) => cark(s)[(i - 1) % cark(s).length]);

S["yazili-mat-9-olasilik-oyun"] = { parts: {
  0: dal([(s) => zar(s).length, (s) => oran(cark(s), (t) => t === "K"), (s) => bil(s).length, (s) => tkm(s).length, (s) => oran(kart(s), (t) => t !== "0")]),
  1: dal([(s) => zar(s).filter(([a, b]) => a + b >= s.t).length, (s) => tur(s).filter((t) => t === "K").length, (s) => bil(s).filter(([a, b]) => a === b).length, (s) => oran(tkm(s), ([a, b]) => a === b), (s) => kart(s).reduce((u, t) => u + para(s, t), 0)]),
  2: dal([(s) => oran(zar(s), ([a, b]) => a + b >= s.t), (s) => tur(s).filter((t) => t === "K").length * s.p, (s) => oran(bil(s), ([a, b]) => a === b), (s) => oran(tkm(s), ([a, b]) => yener[a] === b), (s) => kart(s).reduce((u, t) => u + s.c - para(s, t), 0)]),
  3: dal([() => undefined, (s) => tur(s).filter((t) => t === "M").length * s.q, (s) => oran(bil(s), ([a, b]) => a !== b), () => undefined, () => undefined]),
} };

module.exports = S;
