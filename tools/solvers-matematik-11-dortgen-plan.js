// Matematik · questions/matematik-11-dortgen-plan.js için bağımsız çözümler: şekiller koordinatla kurulur, ayakkabı bağı alanı, sayma ve tarama.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const cevre = (P) => P.reduce((t, p, i) => t + uz(p, P[(i + 1) % P.length]), 0);
// dışbükey iki çokgenin kesişimi (Sutherland–Hodgman), ikisi de saat yönünün tersine
const kes = (A, B) => B.reduce((P, a, i) => { const b = B[(i + 1) % B.length], yan = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); const Q = []; P.forEach((p, j) => { const q = P[(j + 1) % P.length], u = yan(p), v = yan(q); if (u >= 0) Q.push(p); if (u * v < 0) { const t = u / (u - v); Q.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); } }); return Q; }, A);
const dik = (x, y, X, Y) => [[x, y], [X, y], [X, Y], [x, Y]];
S["mat-11-dortgen-plan-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(alan([[0, 0], [s.L, 0], [s.L, s.w], [s.w, s.w]]));
  if (s.kurgu === 2) { const t = s.t, a = 3 * t; return yuv(alan([[t, 0], [a - t, 0], [a, t], [a, a - t], [a - t, a], [t, a], [0, a - t], [0, t]])); }
  if (s.kurgu === 3) { const A = [0, 0], B = [s.c + s.e, 0], C = [2 + s.c, s.h], D = [2, s.h], E = [C[0] - (D[0] - A[0]), 0]; return yuv(alan([A, B, C, D]) - alan([A, E, C, D])); }
  if (s.kurgu === 4) return yuv(s.a * uz([0, 0], [s.b / 10, s.h / 10]), 4);
  { let n = 0; while ((n + 1) * s.b + s.k <= s.L) n++; return n; }
};
S["mat-11-dortgen-plan-orta"] = (s) => {
  if (s.kurgu === 1) { const q = s.a / 2, masa = dik(-q, -q, q, q); for (let x = 1; x < q; x++) { const d = q + x, ortu = [[-d, 0], [0, -d], [d, 0], [0, d]]; if (Math.abs(alan(ortu) - alan(kes(ortu, masa)) - 4 * s.h * s.h) < 1e-6) return yuv(alan(ortu)); } }
  if (s.kurgu === 2) { const B = s.m * s.t, H = s.m * s.s, w = (s.m - s.j) * s.t, x = (B - w) / 2; const h = (x * H) / (B / 2); return yuv(alan(dik(x, 0, x + w, h))); }
  if (s.kurgu === 3) { for (let b = 1; b < 100; b++) { const a = s.p + b; if (Math.abs(alan([[0, 0], [b / 2, b / 2], [0, b]]) - s.r * s.r) < 1e-9) return yuv(cevre(dik(0, 0, a, b))); } }
  if (s.kurgu === 4) { for (let h = 1; h < 200; h++) if (Math.abs(alan([[0, 0], [2 * s.u, 0], [2 * s.u, s.e], [s.u, s.e + h], [0, s.e]]) - s.S) < 1e-9) return yuv(uz([0, s.e], [s.u, s.e + h])); }
  { for (let n = 3; n < 40; n++) if (Math.abs(180 - 360 / n - s.t) < 1e-9) { const R = s.a / (2 * Math.sin(Math.PI / n)); let T = 0; for (let i = 0; i < n; i++) { const p = [R * Math.cos((2 * Math.PI * i) / n), R * Math.sin((2 * Math.PI * i) / n)], q = [R * Math.cos((2 * Math.PI * (i + 1)) / n), R * Math.sin((2 * Math.PI * (i + 1)) / n)]; T += uz(p, q) * s.w; } return yuv(T, 6); } }
};
S["mat-11-dortgen-plan-zor"] = (s) => {
  if (s.kurgu === 1) { const bahce = dik(0, 0, s.a, s.b), egik = [[3, 0], [3 + s.p, 0], [5 + s.p, s.b], [5, s.b]], duz = dik(0, 2, s.a, 2 + s.q); return yuv(alan(bahce) - alan(egik) - alan(duz) + alan(kes(egik, duz))); }
  if (s.kurgu === 2) { const yari = s.y2 / 10, h = s.h / 10, egim = uz([0, 0], [yari, h]); return yuv(2 * alan(dik(0, 0, s.L + 2 * 0.5, egim + 0.5)) * s.k, 4); }
  if (s.kurgu === 3) { let n = 0; const icinde = (x, y) => x <= s.a - ((s.a - s.c) * y) / s.h + 1e-9; for (let i = 0; i < 20; i++) for (let j = 0; j < s.h; j++) if (icinde(i + 1, j + 1) && icinde(i + 1, j)) n++; return n; }
  if (s.kurgu === 4) { let T = 0; for (let i = 0; i <= s.m; i++) for (let j = 0; j <= s.n; j++) { const yatay = i > 0 && i < s.m && j < s.n, dusey = j > 0 && j < s.n && i < s.m; if (yatay) { const x = i * s.p, y = (j + 0.5) * s.q; T += alan([[x - s.p / 2, y], [x, y - s.q / 2], [x + s.p / 2, y], [x, y + s.q / 2]]); } if (dusey) { const x = (i + 0.5) * s.p, y = j * s.q; T += alan([[x - s.p / 2, y], [x, y - s.q / 2], [x + s.p / 2, y], [x, y + s.q / 2]]); } } return yuv(T); }
  { const R = Math.sqrt(s.K2 / 2 / 2), P = (i) => [R * Math.cos((Math.PI * i) / 6), R * Math.sin((Math.PI * i) / 6)]; if (Math.abs(alan([P(0), P(3), P(6), P(9)]) - s.K2 / 2) > 1e-6) return NaN; return yuv(alan(Array.from({ length: 12 }, (_, i) => P(i))) * 10 * s.p, 4); }
};
const kapak = (s) => { const L = s.c + 2 * s.e; return [[s.e, 0], [s.e + s.c, 0], [L, s.d], [L, s.d + s.W], [s.e + s.c, 2 * s.d + s.W], [s.e, 2 * s.d + s.W], [0, s.d + s.W], [0, s.d]]; };
const hali = (s) => { const a = s.P * s.t, b = s.Q * s.t, x = s.P * s.s; let y = 0; while (Math.abs((a - 2 * x) * b - (b - 2 * y) * a) > 1e-9 && y < b) y++; return { a, b, x, y }; };
const parca = (s) => { const a = 2 * s.x + s.e; return [[0, 0], [a - s.x, 0], [s.x, s.b], [0, s.b]]; };
const yuk = (l, x) => { let h = 0; while (uz([0, 0], [x, h]) < l - 1e-9) h++; return h; };
S["yazili-mat-11-dortgen-plan"] = { parts: {
  0: (s) => yuv([() => alan(kapak(s).slice(0, 2).concat([[s.c + 2 * s.e, s.d], [0, s.d]])), () => hali(s).y, () => alan(parca(s)), () => s.n * s.w, () => yuk(s.l, s.x1)][s.kurgu - 1](), 4),
  1: (s) => yuv([() => alan(kapak(s)), () => { const h = hali(s); return alan(dik(h.x, h.y, h.a - h.x, h.b - h.y)); }, () => uz(parca(s)[1], parca(s)[2]), () => { let x = 0, y = 0; for (let i = 0; i < s.n; i++) { const t = ((i % 2 ? -1 : 1) * Math.PI) / 3; x += s.w * Math.cos(t); y += s.w * Math.sin(t); } return Math.hypot(x, y); }, () => yuk(s.l, s.x2) - yuk(s.l, s.x1)][s.kurgu - 1](), 4),
  2: (s) => yuv([() => cevre(kapak(s)), () => { const h = hali(s); return h.a * h.b - (h.a - 2 * h.x) * (h.b - 2 * h.y); }, () => cevre(parca(s)), () => { let T = 0; for (let i = 0; i < s.n; i++) T += 2 * alan(dik(0, 0, s.w, s.H)); return T; }, () => { const h = yuk(s.l, s.x2); return alan([[0, 0], [s.x2, h], [s.x2, h + s.s], [0, s.s]]); }][s.kurgu - 1](), 4),
} };
module.exports = S;
