// Matematik · questions/matematik-11-cokgen-gunluk.js için bağımsız çözümler: çokgenler köşe koordinatlarıyla kurulur,
// direk, köşegen ve kenarlar tek tek sayılır, robot adım adım yürütülür; kalıpların kapalı formülü kullanılmaz.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ilk = (a, kosul) => { for (let x = a; x < 1e5; x++) if (kosul(x)) return x; return NaN; };
const R = Math.PI / 180;
// kenarı a olan düzgün n-gen (kenar boyunca dönerek)
const cokgen = (n, a) => { let x = 0, y = 0; const p = []; for (let i = 0; i < n; i++) { p.push([x, y]); x += a * Math.cos((360 / n) * i * R); y += a * Math.sin((360 / n) * i * R); } return p; };
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const aci = (o, p, q) => Math.acos(((p[0] - o[0]) * (q[0] - o[0]) + (p[1] - o[1]) * (q[1] - o[1])) / (uz(o, p) * uz(o, q))) / R;
const merkez = (p) => [p.reduce((t, k) => t + k[0], 0) / p.length, p.reduce((t, k) => t + k[1], 0) / p.length];
const cevre = (p) => p.reduce((t, k, i) => t + uz(k, p[(i + 1) % p.length]), 0);
const alan = (p) => Math.abs(p.reduce((t, k, i) => { const q = p[(i + 1) % p.length]; return t + k[0] * q[1] - q[0] * k[1]; }, 0)) / 2;
// komşu olmayan köşe çiftleri; disari: kullanılmayan köşeler
const kosegen = (n, disari = []) => { let s = 0; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1) && !disari.includes(i) && !disari.includes(j)) s++; return s; };
// robot: her adımda L gider, t derece döner
const robot = (t, L) => { let x = 0, y = 0, d = 0, n = 0; do { x += L * Math.cos(d * R); y += L * Math.sin(d * R); d = (d + t) % 360; n++; } while (n < 1000 && (Math.hypot(x, y) > 1e-6 || d !== 0)); return { n, tur: (n * t) / 360 }; };
// m çokgen masa sırası: her masanın kenarları sayılır, paylaşılanlar düşülür
const koltuk = (m, n) => { let s = 0; for (let i = 0; i < m; i++) for (let k = 0; k < n; k++) if (!((i > 0 && k === 0) || (i < m - 1 && k === 1))) s++; return s; };

S["mat-11-cokgen-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) { const p = cokgen(s.n, 1); return yuv(aci(p[0], merkez(p), p[1]), 3); }
  if (s.kurgu === 2) { const p = cokgen(s.n, s.a), set = new Set(); p.forEach((k, i) => { const q = p[(i + 1) % s.n]; for (let u = 0; u <= s.a + 1e-9; u += s.d) set.add(`${(k[0] + ((q[0] - k[0]) * u) / s.a).toFixed(4)},${(k[1] + ((q[1] - k[1]) * u) / s.a).toFixed(4)}`.replace(/-0\.0000/g, "0.0000")); }); return set.size; }
  if (s.kurgu === 3) { let t = 0; for (let k = 0; k < s.n; k++) for (let u = s.w; u <= s.a; u += s.w) t++; return t; }
  // yönlü dönüşler 360 eder; dışbükey köşelerdeki pay taranarak bulunur
  if (s.kurgu === 4) { const ters = s.r * (s.b - 180); const duz = ilk(0, (x) => x - ters === 360); return duz + ters; }
  return kosegen(s.n, s.r === 1 ? [0] : [0, 1]);
};
S["mat-11-cokgen-gunluk-orta"] = (s) => {
  if (s.kurgu === 1) { const n = ilk(3, (n) => { const p = cokgen(n, 1); return Math.abs(aci(p[0], merkez(p), p[1]) - s.q) < 1e-6; }); return yuv(cevre(cokgen(n, s.s)), 3); }
  if (s.kurgu === 2) return robot(s.t, s.L).n * s.L;
  if (s.kurgu === 3) { const n = ilk(4, (n) => kosegen(n) === s.D); return yuv(cevre(cokgen(n, s.a)), 3); }
  if (s.kurgu === 4) return ilk(3, (n) => koltuk(s.m, n) === s.N);
  return ilk(1, (h) => (12 * 5 + 6 * h) / 2 === s.S);
};
S["mat-11-cokgen-gunluk-zor"] = (s) => {
  if (s.kurgu === 1) {
    // duvarlar içeri t√3 kaydırılır, ardışık iki doğru kesiştirilerek yeni köşeler bulunur
    const p = cokgen(6, s.a), c = merkez(p);
    const d = p.map((k, i) => { const q = p[(i + 1) % 6], ux = (q[0] - k[0]) / s.a, uy = (q[1] - k[1]) / s.a; let nx = -uy, ny = ux; if ((c[0] - k[0]) * nx + (c[1] - k[1]) * ny < 0) { nx = -nx; ny = -ny; } return { x: k[0] + nx * s.t * Math.sqrt(3), y: k[1] + ny * s.t * Math.sqrt(3), ux, uy }; });
    const yeni = d.map((A, i) => { const B = d[(i + 1) % 6], det = A.ux * -B.uy + B.ux * A.uy, u = ((B.x - A.x) * -B.uy + B.ux * (B.y - A.y)) / det; return [A.x + u * A.ux, A.y + u * A.uy]; });
    return yuv(s.k * cevre(yeni), 3);
  }
  if (s.kurgu === 2) { const n = s.i === 1 ? 4 : 3, gercek = s.i === 1 ? s.S : s.S * Math.sqrt(3), a = Math.sqrt(gercek / alan(cokgen(n, 1))); return yuv(alan(cokgen(6, cevre(cokgen(n, a)) / 6)) / Math.sqrt(3), 3); }
  if (s.kurgu === 3) { const k = s.L / 6, kes = alan(cokgen(3, 3 * k)) - alan(cokgen(6, k)); return yuv(kes / Math.sqrt(3), 3); }
  if (s.kurgu === 4) { const n = ilk(3, (n) => { let d = 0; for (let i = 0; i < s.m; i++) d += 360 / n; return Math.abs(d - s.q) < 1e-6; }); let y = 0; for (let i = s.m; i < n; i++) y += s.a; return y; }
  return ilk(1, (a) => { const p = cokgen(6, a); return Math.abs((uz(p[0], p[1]) + uz(p[1], p[2]) + uz(p[2], p[3]) - uz(p[0], p[3])) / s.h - s.s) < 1e-6; }) * 6;
};
S["yazili-mat-11-cokgen-gunluk"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(cevre(cokgen(6, 2 * s.j)), 3);
    if (s.kurgu === 2) { const p = cokgen(s.n, 1), c = merkez(p); return yuv(aci(c, p[0], p[1]), 3); }
    if (s.kurgu === 3) return robot(s.t, s.L).n;
    if (s.kurgu === 4) return koltuk(s.m, 6);
    const p = cokgen(6, s.a); return yuv((2 * Math.abs(p[0][1] - merkez(p)[1])) / Math.sqrt(3), 3);
  },
  1: (s) => {
    if (s.kurgu === 1) { const p = cokgen(6, 2 * s.j); return yuv(Math.max(...p.map((k) => uz(p[0], k))), 3); }
    if (s.kurgu === 2) { const p = cokgen(s.n, 1); return yuv(aci(p[1], p[0], p[2]), 3); }
    if (s.kurgu === 3) return yuv(robot(s.t, s.L).tur, 3);
    if (s.kurgu === 4) return ilk(1, (k) => koltuk(k, 6) >= s.N);
    const p = cokgen(6, s.a); return yuv(Math.max(...p.map((k) => uz(p[0], k))), 3);
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(alan(cokgen(6, 2 * s.j)) / Math.sqrt(3), 3);
    if (s.kurgu === 2) return kosegen(s.n);
    if (s.kurgu === 3) return robot(s.t, s.L).n * s.L;
    if (s.kurgu === 4) return koltuk(s.m, 6) * s.a;
    let t = 0; for (let a = 0; a < s.m * 360; a += 60) t++; return t;
  },
} };
module.exports = S;
