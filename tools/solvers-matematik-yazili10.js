// Matematik · 10. sınıf açık uçlu yazılı soruları (questions/matematik-yazili10.js) için bağımsız çözümler:
// alan fonksiyonu x taranarak en büyütülür; seçimler listeler üretilip sayılır; kosinüs teoremi yerine üçgen
// koordinatlarla kurulup kenar ve alan ölçülür; bölen nokta vektörle, EBOB/EKOK deneme yoluyla bulunur.
"use strict";
const S = {};

// --- alan: A(x) = x · (L − 2x), x küçük adımlarla taranır ---
const alan = (s, x) => x * (s.L - 2 * x);
S["yazili-mat-ikinci-derece-alan"] = { parts: {
  0: (s) => alan(s, s.x0),
  1: (s) => { let en = -1, ex = 0; for (let x = 0; x <= s.L / 2; x += 0.01) if (alan(s, x) > en + 1e-9) { en = alan(s, x); ex = x; } return Math.round(ex * 100) / 100; },
  2: (s) => { let en = -1; for (let x = 0; x <= s.L / 2; x += 0.01) en = Math.max(en, alan(s, x)); return Math.round(en * 100) / 100; },
  3: (s) => { for (let x = 1; x <= s.L; x++) if (alan(s, x) === s.x1 * (s.L - 2 * s.x1)) return x; return NaN; },
} };

// --- seçme: kişileri listele, alt kümeleri say ---
const kisiler = (s) => [...Array(s.k).fill("K"), ...Array(s.e).fill("E")];
const uclu = (arr, f) => { let n = 0; for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) for (let l = j + 1; l < arr.length; l++) if (f([arr[i], arr[j], arr[l]])) n++; return n; };
S["yazili-mat-siralama-secme"] = { parts: {
  0: (s) => { const p = kisiler(s); let n = 0; for (let i = 0; i < p.length; i++) for (let j = 0; j < p.length; j++) if (i !== j) n++; return n; },
  1: (s) => uclu(kisiler(s), () => true),
  2: (s) => uclu(kisiler(s), (t) => t.filter((x) => x === "K").length === 2),
  3: (s) => uclu(kisiler(s), (t) => t.includes("K")),
} };

// --- kosinüs: A orijinde, AB x ekseninde, AC açıyla; BC ölçülür ---
const kos = (s) => { const r = (s.A0 * Math.PI) / 180, B = [s.c, 0], C = [s.b * Math.cos(r), s.b * Math.sin(r)]; return { B, C, a: Math.hypot(B[0] - C[0], B[1] - C[1]), alan: Math.abs(B[0] * C[1] - B[1] * C[0]) / 2 }; };
S["yazili-mat-kosinus-teoremi"] = { parts: {
  0: (s) => Math.round(kos(s).a * 1e6) / 1e6,
  1: (s) => Math.round((kos(s).a + s.b + s.c) * 1e6) / 1e6,
  2: (s) => kos(s).alan / Math.sqrt(3),
} };

// --- analitik: A + (B − A)/3 ---
S["yazili-mat-analitik-harita"] = { parts: {
  0: (s) => Math.hypot(s.x2 - s.x1, s.y2 - s.y1),
  1: (s) => (s.y2 - s.y1) / (s.x2 - s.x1),
  2: (s) => s.x1 + (s.x2 - s.x1) / 3,
  3: (s) => s.y1 + (s.y2 - s.y1) / 3,
} };

// --- EBOB/EKOK: deneme ile ---
const ebob = (a, b) => { for (let d = Math.min(a, b); d >= 1; d--) if (a % d === 0 && b % d === 0) return d; return 1; };
const ekok = (a, b) => { for (let m = Math.max(a, b); ; m++) if (m % a === 0 && m % b === 0) return m; };
S["yazili-mat-ebob-ekok"] = { parts: {
  0: (s) => ebob(s.a, s.b),
  1: (s) => (s.a / ebob(s.a, s.b)) * (s.b / ebob(s.a, s.b)),
  2: (s) => ekok(s.a, s.b),
  3: (s) => (2 * (s.a + s.b)) / ebob(s.a, s.b),
} };
module.exports = S;
