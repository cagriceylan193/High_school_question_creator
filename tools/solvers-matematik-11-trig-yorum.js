// Matematik · questions/matematik-11-trig-yorum.js için bağımsız çözümler: fonksiyon zaman ekseninde sık örneklenir, sayılır ve taranır.
"use strict";
const S = {};
const sn = (d) => Math.sin((d * Math.PI) / 180), cs = (d) => Math.cos((d * Math.PI) / 180);
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ADIM = 0.001;
const ornek = (g, a, b) => { const l = []; for (let i = 0, n = Math.round((b - a) / ADIM); i <= n; i++) l.push(g(a + i * ADIM)); return l; };
const enb = (l) => l.reduce((t, x) => Math.max(t, x), -Infinity);
const enk = (l) => l.reduce((t, x) => Math.min(t, x), Infinity);
// koşulun [a, b] içinde sağlandığı toplam süre (orta nokta sayımı)
const sure = (g, a, b) => { let t = 0; const n = Math.round((b - a) / ADIM); for (let i = 0; i < n; i++) if (g(a + (i + 0.5) * ADIM)) t += ADIM; return t; };
// g'nin 0'dan sonra negatiften pozitife geçtiği ya da sıfıra değdiği anlar
const gecis = (g, b) => { const l = []; for (let t = ADIM / 2; t < b; t += ADIM) if (g(t) < 0 && g(t + ADIM) >= 0) l.push(t + ADIM); return l; };
// (0, b] içinde yerel en büyükler
const tepeler = (g, a, b) => { const l = []; for (let i = 1, n = Math.round((b - a) / ADIM); i <= n; i++) { const t = a + i * ADIM + 0.000137; if (g(t) >= g(t - ADIM) && g(t) > g(t + ADIM)) l.push(t); } return l; };
S["mat-11-trig-yorum-kolay"] = (s) => {
  if (s.kurgu === 1) { const l = ornek((t) => s.c + s.A * sn(s.w * t), 0, 360 / s.w); let y = 0; for (let i = 1; i < l.length; i++) y += Math.abs(l[i] - l[i - 1]); return yuv(y, 2); }
  if (s.kurgu === 2) { const a = (t) => sn(s.w * t), b = (t) => sn(s.w * t - s.n * s.w); for (let d = 1; d <= 720; d++) { let tamam = true; for (let t = 0; t < 40; t += 0.37) if (Math.abs(b(t) - a(t - d)) > 1e-9) { tamam = false; break; } if (tamam) return d; } }
  if (s.kurgu === 3) { let t = 0; for (let i = 1; i <= 4 * s.N; i++) t += s.c + s.A * sn(90 * i); return yuv(t, 4); }
  if (s.kurgu === 4) { const tur = (w) => tepeler((t) => -cs(w * t), 0, 200).reduce((a, x, i, l) => (i === 1 ? x - l[0] : a), 0); return yuv(tur(s.w) - tur(s.k * s.w), 1); }
  { const IK = [[1, 2], [1, 3], [2, 3], [3, 2], [2, 1], [3, 1], [3, 4], [4, 3], [2, 5], [5, 2]], [a, b] = IK[s.j - 1], say = (f, T) => tepeler((t) => sn(360 * f * t), 0, T).length; return say(b, s.m); }
};
S["mat-11-trig-yorum-orta"] = (s) => {
  if (s.kurgu === 1) { const esik = s.c + ((3 - 2 * s.j) * s.A) / 2, P = 360 / s.w; return Math.round(sure((t) => s.c + s.A * cs(s.w * t) >= esik, 0, P) * ((60 * s.H) / P)); }
  if (s.kurgu === 2) { const alt = enk(ornek((t) => s.c + s.k * s.r * sn(s.w * t), 0, 360 / s.w)); const yeni = enk(ornek((t) => s.r * sn(s.w * t), 0, 360 / s.w)); return yuv(alt - yeni, 3); }
  if (s.kurgu === 3) return yuv(enb(ornek((t) => Math.abs(s.c + (s.B + s.e) * sn(15 * t) - (s.c + s.d + s.B * sn(15 * t))), 0, 24)), 3);
  if (s.kurgu === 4) { const h = s.s + 90 / s.w; for (let x = 0; x < 360 / s.w; x++) { const t = tepeler((u) => sn(s.w * (u - x)), 0, 360 / s.w + 1); if (Math.abs(t[0] - h) < 0.01) return x; } return NaN; }
  { const l = -cs((360 * s.a) / s.P); return Math.round(sure((t) => -cs((360 * t) / s.P) > l, 0, s.m * s.P)); }
};
S["mat-11-trig-yorum-zor"] = (s) => {
  if (s.kurgu === 1) { const l = gecis((t) => s.c - s.A * cs(s.w * t) - (s.c + s.A / 2), (s.k + 1) * (360 / s.w)); return yuv(l[s.k - 1], 1); }
  if (s.kurgu === 2) { let n = 0; for (let t = 1; t <= s.T; t++) if (cs((360 / s.p) * t) > 1 - 1e-9 && cs((360 / s.q) * t) > 1 - 1e-9) n++; return n; }
  if (s.kurgu === 3) { const x = (t) => s.c + (s.B + s.d) * sn(s.w * t), z = (t) => s.c + ((3 - 2 * s.j) * s.d) / 2 + s.B * sn(s.w * t); return yuv(sure((t) => x(t) > z(t), 0, (s.m * 360) / s.w), 1); }
  if (s.kurgu === 4) { const t1 = s.P / 12, t2 = (3 * s.P) / 4, m = [[1, sn((360 / s.P) * t1), s.c + s.r], [1, sn((360 / s.P) * t2), s.c - 2 * s.r]], D = m[0][0] * m[1][1] - m[0][1] * m[1][0], c = (m[0][2] * m[1][1] - m[0][1] * m[1][2]) / D, A = (m[0][0] * m[1][2] - m[0][2] * m[1][0]) / D; return yuv(enb(ornek((t) => c + A * sn((360 / s.P) * t), 0, s.P)), 3); }
  { const P = s.k * s.e, p = s.k * s.a, f = (t) => cs((360 / P) * (t - p)), t = tepeler((x) => f(s.k * (x - s.s)), s.s - ADIM, s.s + (s.n + 1) * s.e); return yuv(t[s.n - 1], 1); }
};
S["yazili-mat-11-trig-yorum"] = { parts: {
  0: (s) => {
    const K = s.kurgu;
    if (K === 1) { const l = ornek((t) => s.c + s.A * sn(s.w * t), 0, 360 / s.w); return yuv(enb(l) - enk(l), 3); }
    if (K === 2) { for (let P = 1; P <= 400; P++) if (Math.abs(sn(s.w * (7.3 + P)) - sn(s.w * 7.3)) < 1e-9 && Math.abs(cs(s.w * (7.3 + P)) - cs(s.w * 7.3)) < 1e-9) return P; }
    if (K === 3) return yuv(enb(ornek((t) => s.H + (s.r + s.d) * sn((s.w / 2) * t), 0, 720 / s.w)), 3);
    if (K === 4) return yuv(enb(ornek((t) => Math.abs(s.A * sn(s.w * t) - s.A * sn(s.w * t - 180)), 0, 360 / s.w)), 3);
    return yuv(enk(ornek((t) => s.c + s.A * cs(s.w * t), 0, 360 / s.w)), 3);
  },
  1: (s) => {
    const K = s.kurgu;
    if (K === 1) return yuv(sure((t) => s.c + s.A * sn(s.w * t) > s.c, 0, 360 / s.w), 1);
    if (K === 2) return tepeler((t) => sn(s.k * s.w * t), 0, 360 / s.w).length;
    if (K === 3) return yuv(enk(ornek((t) => s.H + (s.r + s.d) * sn((s.w / 2) * t), 0, 720 / s.w)), 3);
    if (K === 4) return yuv(tepeler((t) => s.A * sn(s.w * t - 180), 0, 360 / s.w)[0], 1);
    return yuv(sure((t) => s.c + s.A * cs(s.w * t) >= s.c + s.A / 2, 0, 360 / s.w), 1);
  },
  2: (s) => {
    const K = s.kurgu;
    if (K === 1) return tepeler((t) => sn(s.w * t), 0, 60 * s.H).length;
    if (K === 2) { const t = tepeler((u) => sn(s.w * u), 0, 360 / s.w)[0]; return yuv(s.a * sn(s.w * t) - s.b * sn(s.k * s.w * t), 1); }
    if (K === 3) { const t = tepeler((u) => sn((s.w / 2) * u), 0, 3000 / s.w); return yuv(t[1] - t[0], 1); }
    if (K === 4) { const g = (t) => s.A * sn(s.w * t) - s.A * sn(s.w * t - 180), l = []; for (let t = ADIM / 2; l.length < 2; t += ADIM) if (g(t) * g(t + ADIM) < 0) l.push(t); return yuv(l[1] - l[0], 1); }
    let t = 0; while (cs(s.w * t) > 1e-12) t += 0.0025; return yuv(t, 2);
  },
} };
module.exports = S;
