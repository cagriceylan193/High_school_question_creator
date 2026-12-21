// Matematik · 9. sınıf açık uçlu yazılı soruları (questions/matematik-yazili9.js) için bağımsız çözümler:
// tablo değerleri yeniden üretilip doğru iki noktadan kurulur; tarifeler tam sayılar taranarak karşılaştırılır;
// dik üçgen koordinatlarla kurulup uzaklıklar ölçülür; veri dizisi kurulup sıralanır; olasılıklar nesneler sayılarak bulunur.
"use strict";
const S = {};

// --- doğrusal model: tablodaki iki noktadan eğim ve kesişim, sonra x taraması ---
const tablo = (s) => [s.p, s.q, s.r].map((x) => [x, s.a + s.b * x]);
const dogru = (s) => { const [[x1, y1], [x2, y2]] = tablo(s); const m = (y2 - y1) / (x2 - x1); return { m, c: y1 - m * x1 }; };
S["yazili-mat-dogrusal-model"] = { parts: {
  0: (s) => dogru(s).m,
  1: (s) => dogru(s).c,
  2: (s) => { const d = dogru(s); return d.c + d.m * s.x0; },
  3: (s) => { const d = dogru(s), Y = s.a + s.b * s.n; for (let x = 0; x <= 1000; x++) if (Math.abs(d.c + d.m * x - Y) < 1e-9) return x; return NaN; },
} };

// --- tarife: ücretleri ayrı ayrı hesapla, eşitlik noktasını tam sayılar arasında ara ---
const ucret = (s, k, x) => (k === "A" ? s.aA + s.bA * x : s.aB + s.bB * x);
S["yazili-mat-tarife-esitsizlik"] = { parts: {
  0: (s) => ucret(s, "A", s.n),
  1: (s) => ucret(s, "B", s.n),
  2: (s) => { for (let x = 0; x <= 2000; x++) if (ucret(s, "A", x) === ucret(s, "B", x)) return x; return NaN; },
} };

// --- Pisagor: dik köşe orijinde, kenarlar eksenlerde; uzaklıklar koordinatlardan ---
const ucgen = (s) => ({ B: [s.L2, 0], C: [0, s.L1] });
S["yazili-mat-pisagor"] = { parts: {
  0: (s) => { const { B, C } = ucgen(s); return Math.hypot(B[0] - C[0], B[1] - C[1]); },
  1: (s) => { const { B, C } = ucgen(s); return Math.abs(B[0] * C[1] - B[1] * C[0]) / 2; },
  2: (s) => { const { B, C } = ucgen(s); return Math.abs(B[0] * C[1] - C[0] * B[1]) / Math.hypot(B[0] - C[0], B[1] - C[1]); },
} };

// --- veri: diziyi kur, sırala ---
const dizi = (s) => { const x = [s.x1]; for (const e of [s.e1, s.e2, s.e3, s.e4, s.e5]) x.push(x[x.length - 1] + e); x.push(x[5] + s.g); return x.sort((a, b) => a - b); };
S["yazili-mat-veri-ozet"] = { parts: {
  0: (s) => dizi(s).reduce((a, b) => a + b, 0) / 7,
  1: (s) => dizi(s)[3],
  2: (s) => { const d = dizi(s); return d[6] - d[0]; },
} };

// --- olasılık: nesneleri listele, say ---
const kume = (r, m, y) => [...Array(r).fill("K"), ...Array(m).fill("M"), ...Array(y).fill("Y")];
S["yazili-mat-olasilik-deney"] = { parts: {
  0: (s) => { const k = kume(s.r, s.m, s.y); return k.filter((c) => c === "K").length / k.length; },
  1: (s) => { const k = kume(s.r, s.m, s.y); return k.filter((c) => c !== "Y").length / k.length; },
  2: (s) => { for (let a = 0; a <= 100; a++) { const k = kume(s.r + a, s.m, s.y); if (2 * k.filter((c) => c === "K").length === k.length) return a; } return NaN; },
} };
module.exports = S;
