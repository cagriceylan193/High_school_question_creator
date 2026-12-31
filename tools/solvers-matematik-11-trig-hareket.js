// Matematik · questions/matematik-11-trig-hareket.js için bağımsız çözümler: konumlar koordinatla kurulur, anlar
// küçük adımlarla taranır ya da sayılır; soru metnindeki kapalı formül yeniden yazılmaz.
"use strict";
const S = {};
const R = Math.PI / 180;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ebob = (a, b) => (b ? ebob(b, a % b) : a);
// [a, b] aralığında g'nin ilk işaret değiştirdiği yer (tarama + ikiye bölme)
const ilkKok = (g, a, b, n = 20000) => { let p = a, gp = g(a); for (let i = 1; i <= n; i++) { const q = a + ((b - a) * i) / n, gq = g(q); if (gp === 0) return p; if (gp * gq <= 0) { let lo = p, hi = q; for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; if (g(lo) * g(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; } p = q; gp = gq; } return NaN; };
S["mat-11-trig-hareket-kolay"] = (s) => {
  if (s.kurgu === 1) { const [a, b] = [[0, 2], [2, 4], [4, 6], [0, 4], [2, 6]][s.i - 1], yuk = (h) => { let v = [0, s.L]; for (let i = 0; i < h * 30; i++) v = [v[0] * Math.cos(R) + v[1] * Math.sin(R), -v[0] * Math.sin(R) + v[1] * Math.cos(R)]; return v[1]; }; return yuv(yuk(a) - yuk(b), 4); }
  if (s.kurgu === 2) { let x = s.r; for (let i = 0; i < s.t; i++) x -= s.r * (Math.cos(i * R) - Math.cos((i + 1) * R)); return yuv(s.r - x, 4); }
  if (s.kurgu === 3) { let k = Array.from({ length: s.n }, (_, i) => i + 1); const ust = s.n / 2; for (let a = 0; a < s.j; a++) k = k.map((_, i) => k[(i + s.n - 1) % s.n]); return k[ust]; }
  if (s.kurgu === 4) { const [p, c] = [[3, 5], [4, 5], [5, 13], [12, 13], [8, 17], [15, 17]][s.i - 1], a = Math.asin(p / c), r = s.k * c, y1 = r * Math.sin(a), y2 = r * Math.sin(a + Math.PI); return yuv(y1 - y2, 4); }
  { const hiz = (360 * s.n) / 60, kanat = 360 / s.b; return yuv(ilkKok((t) => hiz * t - kanat, 0, 100), 6); }
};
S["mat-11-trig-hareket-orta"] = (s) => {
  if (s.kurgu === 1) { const a = s.H + s.L, b = s.H - s.L / 2; for (let h = 0; h <= 200; h += 0.5) { const boy = a - h; if (Math.abs(h + boy * Math.cos(120 * R) - b) < 1e-9) return h; } return NaN; }
  if (s.kurgu === 2) { const y = (t, T) => -Math.cos((2 * Math.PI * t) / T); const T = ilkKok((P) => y(s.a, P) - y(s.b, P), s.b + 0.01, 2 * s.b - 0.01); return yuv(60 / T, 5); }
  if (s.kurgu === 3) { const A = s.g * s.p, B = s.g * s.q; let n = 1; while (n % A || n % B) n++; return n / A; }
  if (s.kurgu === 4) { const set = new Set(); for (let k = 0; k < 400; k++) set.add(Math.round(1e6 * Math.cos((2 * Math.PI * k * s.D) / s.T))); return set.size; }
  { const d = [s.r / 2, s.r, (3 * s.r) / 2, 2 * s.r][s.i - 1], th = d === 2 * s.r ? Math.PI : ilkKok((a) => s.r - s.r * Math.cos(a) - d, 0, Math.PI - 1e-9); const yol = (2 * 3 * s.r * th) / (2 * Math.PI); return yuv(yol / s.t, 4); }
};
S["mat-11-trig-hareket-zor"] = (s) => {
  const faz = () => { const L = []; for (let a = 3; a <= 15; a++) for (let b = 4; b <= 16; b += 2) { let ilk = 0; for (let t = 1; t <= 500 && !ilk; t++) if (t % a === 0 && Math.cos((2 * Math.PI * t) / b + Math.PI) > 1 - 1e-9) ilk = t; if (ilk && ilk !== b / 2 && ilk !== a && ilk / a <= 16) L.push([a, b, ilk]); } return L; };
  if (s.kurgu === 1) return faz()[s.i - 1][2];
  if (s.kurgu === 2) { let x = 0, y = -s.R; const don = (dk, T) => { const n = 1000 * dk, d = (2 * Math.PI) / (1000 * T); for (let i = 0; i < n; i++) [x, y] = [x * Math.cos(d) - y * Math.sin(d), x * Math.sin(d) + y * Math.cos(d)]; }; don(s.p, s.A); don(s.q, s.B); return yuv(s.b + s.R + y, 4); }
  if (s.kurgu === 3) { const [c, b] = [[0.5, 120], [0, 120], [0.8, 60], [0.8, 90], [0.6, 60]][s.i - 1], yukA = -s.L * c; const d = ilkKok((d) => -d - (s.L - d) * Math.cos(b * R) - yukA, 0, s.L - 0.001); return yuv(d, 5); }
  if (s.kurgu === 4) { const y = (t) => s.d * Math.cos((2 * Math.PI * t) / s.T), t1 = ilkKok((t) => y(t) - s.d / 2, 0, s.T / 2), t2 = ilkKok(y, 0, s.T / 2); return yuv((y(t1) - y(t2)) / (t2 - t1) - (y(0) - y(t1)) / t1, 5); }
  { let U = [s.R, s.H], V = [s.r, 0]; const d1 = s.a * R, d2 = s.b * R, don = ([x, y], d) => [x * Math.cos(d) - y * Math.sin(d), x * Math.sin(d) + y * Math.cos(d)]; let u = [s.R, 0]; for (let t = 0; t < s.t; t++) { u = don(u, d1); V = don(V, d2); } U = [u[0], s.H + u[1]]; return yuv(U[1] + V[1], 4); }
};
S["yazili-mat-11-trig-hareket"] = { parts: (() => {
  const uc = (H, L, saat) => H + L * Math.sin((90 - 30 * saat) * R);
  const tara = (w) => { let n = 0; for (let t = 0; t < 60; t += 0.001) { const a = Math.sin(w * t * R), b = Math.sin(w * (t + 0.001) * R), c = Math.sin(w * (t - 0.001) * R); if (t > 0 && a >= c && a > b && a > 0.999) n++; } return n; };
  const supap = (a, b) => { let x = 1; const ca = 6 * a, cb = 6 * b; while (x % ca || x % cb) x++; return x; };
  return {
    0: (s) => yuv([() => uc(s.H, s.L, 2), () => ilkKok((T) => 60 * Math.sin((s.w * T) * R), 1, 500) * 2, () => supap(s.g * s.q, s.g * s.q), () => ilkKok((a) => (360 / s.P) * 1 - a, 0, 400), () => (s.c / 360) * (360 * s.n + s.f)][s.kurgu - 1](), 9),
    1: (s) => yuv([() => { let t = 0; for (let h = 2; h < 8 - 1e-9; h += 0.001) t += 2 * s.L * Math.sin(0.015 * R) * (3 / Math.PI); return t; }, () => s.L * Math.cos(0) - s.L * Math.cos(60 * R), () => supap(s.g * s.q, s.g * s.p), () => ilkKok((t) => (360 / s.P) * t - s.a, 0, 200), () => Math.abs(s.r * Math.sin((360 * s.n + s.f) * R))][s.kurgu - 1](), 9),
    2: (s) => yuv([() => uc(s.H, s.L, 2) - uc(s.H, s.L, 6), () => tara(s.w), () => { const d = supap(s.g * s.q, s.g * s.p); return d / (6 * s.g * s.q) - d / (6 * s.g * s.p); }, () => Math.abs(s.d * Math.cos(s.a * R)), () => (2 * 3 * s.r * (360 * s.n + s.f)) / 360][s.kurgu - 1](), 9),
  };
})() };
module.exports = S;
