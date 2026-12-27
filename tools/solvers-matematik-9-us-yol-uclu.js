// Matematik · 9. sınıf üslü sayılar, yolda mutlak değerle uzaklık ve üç aşamalı deneyler
// (questions/matematik-9-us-yol-uclu.js) için bağımsız çözümler: üslü işlemleri birim dönüşümünü adım adım yaparak,
// uzaklıkları konumları tarayarak, deneyleri örnek uzayı tam listeleyip sayarak bulur.
"use strict";
const S = {};
const liste = (harfler, n) => { let L = [""]; for (let i = 0; i < n; i++) L = L.flatMap((w) => harfler.map((h) => w + h)); return L; };
const say = (L, f) => L.filter(f).length;
S["mat-9-us-bellek"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return Math.floor((2 ** s.b * 1024) / 2 ** s.a);
  if (kk === 2) { let bayt = 2 ** s.a * 1024, n = 0; while (bayt > 1) { bayt /= 2; n++; } return n; }
  if (kk === 3) { let v = 1; for (let i = 0; i < s.t; i++) v *= s.r; return v; }
  if (kk === 4) return (s.n * 10 ** s.p + s.m * 10 ** (s.p - 1)) / 10 ** (s.p - 1);
  let kat = 1, n = 0; while (kat < s.N) { kat *= 2; n++; } return n;
};
S["mat-9-mutlak-yol"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let t = 0; for (let x = -50; x <= 50; x++) if (Math.abs(x - s.a) === s.d) t += x; return t; }
  if (kk === 2) { for (let x = -50; x <= 50; x += 0.5) if (Math.abs(x - s.p) === Math.abs(x - s.q)) return x; return NaN; }
  if (kk === 3) { let c = 0; for (let x = 0; x <= 20; x++) if (Math.abs(x - s.a) <= s.d) c++; return c; }
  if (kk === 4) { const yolu = [0, s.p, s.q, s.r, 0]; let t = 0; for (let i = 1; i < yolu.length; i++) t += Math.abs(yolu[i] - yolu[i - 1]); return t; }
  let en = Infinity; for (let x = -20; x <= 40; x += 0.25) en = Math.min(en, Math.abs(x - s.p) + Math.abs(x - s.q)); return en;
};
S["mat-9-uclu-deney"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const L = liste(["Y", "T"], 3), c = (w, h) => w.split(h).length - 1; const f = [(w) => c(w, "T") >= 1, (w) => c(w, "Y") === 2, (w) => w[0] === w[1] && w[1] === w[2], (w) => w[0] === "Y", (w) => c(w, "Y") > c(w, "T")][s.j - 1]; return say(L, f); }
  if (kk === 2) { const L = liste(["K", "E"], 3), c = (w, h) => w.split(h).length - 1; const f = [(w) => c(w, "K") >= 2, (w) => w[0] === "E" && c(w, "K") >= 1, (w) => c(w, "K") === 0, (w) => c(w, "K") >= 1 && c(w, "E") >= 1][s.j - 1]; return say(L, f); }
  if (kk === 3) { const L = liste(Array.from({ length: s.s }, (_, i) => String(i)), 3); return say(L, (w) => w.split("").every((h) => h !== "0")); }
  if (kk === 4) { const L = liste(["A", "B", "C"], 3); const f = [(w) => new Set(w).size === 3, (w) => new Set(w).size === 2, (w) => w.includes("A")][s.j - 1]; return say(L, f); }
  let c = 0; for (let i = 0; i < s.a; i++) for (let j = 0; j < s.b; j++) for (let k = 0; k < s.c; k++) c++; return c;
};
module.exports = S;
