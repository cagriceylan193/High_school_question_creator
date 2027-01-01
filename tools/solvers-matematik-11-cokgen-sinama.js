// Matematik · questions/matematik-11-cokgen-sinama.js için bağımsız çözümler: köşegenler tek tek sayılır,
// kenar sayıları taranır, açılar koordinatlardan ölçülür.
"use strict";
const S = {};
const rad = (a) => (a * Math.PI) / 180;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const say = (a, b, kosul) => { let n = 0; for (let x = a; x <= b; x++) if (kosul(x)) n++; return n; };
// komşu olmayan köşe çiftleri
const kosegenler = (n) => { const L = []; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) L.push([i, j]); return L; };
const D = (n) => kosegenler(n).length;
const ic = (n) => (n - 2) * 180 / n;
const kose = (n, i) => [Math.cos(rad((360 * i) / n)), Math.sin(rad((360 * i) / n))];
const uz = (n, i, j) => Math.hypot(kose(n, i)[0] - kose(n, j)[0], kose(n, i)[1] - kose(n, j)[1]);
// P köşesinde PA ile PB arasındaki açı
const aci = (P, A, B) => { const u = [A[0] - P[0], A[1] - P[1]], w = [B[0] - P[0], B[1] - P[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180) / Math.PI; };
// iç açısı tam olarak a olan düzgün çokgen var mı
const duzgunMu = (a) => { for (let n = 3; n <= 2000; n++) if (Math.abs(ic(n) - a) < 1e-9) return true; return false; };

S["mat-11-cokgen-sinama-kolay"] = (s) => {
  if (s.kurgu === 1) { for (let a = s.A + 1; a < 180; a++) if (duzgunMu(a)) return a; return NaN; }
  if (s.kurgu === 2) return D(s.k * s.n) - s.k * D(s.n);
  if (s.kurgu === 3) {
    // A C E eşkenar üçgen, B D F köşeleri dışarıda: B'deki açı b için A köşesindeki açı koordinatla ölçülür, b ikiye bölmeyle bulunur
    const aAcisi = (b) => { const ac = 2 * Math.sin(rad(b / 2)), h = Math.cos(rad(b / 2)), R = ac / Math.sqrt(3); const T = [0, 120, 240].map((t) => [R * Math.cos(rad(t)), R * Math.sin(rad(t))]); const disa = (P, Q) => { const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], l = Math.hypot(...m); return [m[0] * (1 + h / l), m[1] * (1 + h / l)]; }; return aci(T[0], disa(T[0], T[1]), disa(T[2], T[0])); };
    let lo = 61, hi = 179; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (aAcisi(m) > s.A) lo = m; else hi = m; } return yuv(lo, 5);
  }
  if (s.kurgu === 4) { const b = 180 - s.p, c = 180 - s.q, B = [0, 0], C = [1, 0], t = Math.sin(rad(c)) / Math.sin(rad(b + c)), K = [t * Math.cos(rad(b)), t * Math.sin(rad(b))]; return yuv(aci(K, B, C), 5); }
  let bos = 0; for (let d = 0; d < 360; d++) { const m = d + 0.5; if (m > ic(s.n1) + ic(s.n2) + ic(s.n3)) bos++; } return bos;
};
S["mat-11-cokgen-sinama-orta"] = (s) => {
  if (s.kurgu === 1) return say(s.L, s.N, (n) => n % 2 === 1 && (n * (n - 3) / 2) % 2 === 0);
  if (s.kurgu === 2) { for (let n = 3; n < 500; n++) if (Math.abs(ic(s.k * n) - ic(n) - s.d) < 1e-9) return n; return NaN; }
  if (s.kurgu === 3) { for (let n = 4; n < 200; n++) if (D(n + s.k) - D(n) === s.W) return n; return NaN; }
  if (s.kurgu === 4) { for (let a = 1; a < 180; a++) { const diger = 360 + a; if (diger + a === s.T) return 180 + a; } return NaN; }
  return say(s.L, s.N, (n) => n % 2 === 0 && Math.abs(360 / ic(n) - Math.round(360 / ic(n))) > 1e-9);
};
S["mat-11-cokgen-sinama-zor"] = (s) => {
  if (s.kurgu === 1) return say(3, 1000, (n) => ic(n) >= s.a - s.e - 1e-9 && ic(n) <= s.a + s.e + 1e-9);
  if (s.kurgu === 2) return say(1, 179, (x) => { const L = [x, x, x, x + s.d, x - s.e]; L.push(720 - L.reduce((t, a) => t + a, 0)); return L.every((a) => a > 0 && a < 180); });
  if (s.kurgu === 3) { const T = []; for (let p = s.m; p <= s.S - s.m; p++) T.push(D(p) + D(s.S - p)); return Math.max(...T) - Math.min(...T); }
  if (s.kurgu === 4) return say(s.L, s.N, (n) => { if (n % 2) return false; let kalan = n; while (kalan > s.k) kalan -= s.k - 2; return kalan !== s.k; });
  // dış açılar en çok e, e−g, …, e−(n−1)g olabilir; toplamı 360'a ulaşan en küçük tam e
  for (let e = 1; e < 180; e++) { let t = 0; for (let i = 0; i < s.n; i++) t += e - i * s.g; if (e - (s.n - 1) * s.g > 0 && t >= 360) return 180 - e; }
  return NaN;
};
const ekli = { 1: [2], 2: [0, 2], 3: [1, 2], 4: [0, 1, 2] };
const ev = (i) => { const K = [[0, 0], [1, 0], [1, 1], [0, 1]], U = [[0.5, -Math.sqrt(3) / 2], [1 + Math.sqrt(3) / 2, 0.5], [0.5, 1 + Math.sqrt(3) / 2], [-Math.sqrt(3) / 2, 0.5]], P = []; K.forEach((p, j) => { P.push(p); if (ekli[i].includes(j)) P.push(U[j]); }); return P; };
const icler = (P) => P.map((p, j) => { const o = P[(j + P.length - 1) % P.length], n = P[(j + 1) % P.length], a = aci(p, o, n), yon = (p[0] - o[0]) * (n[1] - p[1]) - (p[1] - o[1]) * (n[0] - p[0]); return yon > 0 ? a : 360 - a; });
S["yazili-mat-11-cokgen-sinama"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) { const P = ev(s.i); return yuv(P.reduce((t, p, j) => t + Math.hypot(p[0] - P[(j + 1) % P.length][0], p[1] - P[(j + 1) % P.length][1]), 0) * s.a, 5); }
    if (s.kurgu === 2) return (s.n - 2) * 180;
    if (s.kurgu === 3) { const U = new Set(kosegenler(s.n).map(([i, j]) => uz(s.n, i, j).toFixed(8))); return U.size; }
    if (s.kurgu === 4) { const a = new Set(); for (let i = 0; i < s.p; i++) a.add("p" + i); for (let i = 0; i < s.q; i++) a.add("q" + i); return a.size - 2; }
    return say(0, s.n - 1, (i) => i >= s.k) + 1;
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(Math.max(...icler(ev(s.i))), 5);
    if (s.kurgu === 2) { for (let r = 1; r < 180; r++) if (3 * s.d + (s.n - 3) * r === (s.n - 2) * 180) return r; return NaN; }
    if (s.kurgu === 3) { const L = uz(s.n, 0, s.k); return kosegenler(s.n).filter(([i, j]) => Math.abs(uz(s.n, i, j) - L) < 1e-8).length; }
    if (s.kurgu === 4) return yuv(ic(s.p) + ic(s.q), 5);
    return Math.abs((s.n - s.k + 1 - 2) * 180 - (s.k + 1 - 2) * 180);
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(icler(ev(s.i)).reduce((t, a) => t + a, 0), 5);
    if (s.kurgu === 2) { let m = 0; for (let k = 1; k <= 12; k++) if (k * 90 < 360) m = k; return m; }
    if (s.kurgu === 3) return D(s.n);
    if (s.kurgu === 4) return (s.p - 2) * 180 + (s.q - 2) * 180;
    return kosegenler(s.n).filter(([i, j]) => j - i === s.n - (j - i)).length;
  },
} };
module.exports = S;
