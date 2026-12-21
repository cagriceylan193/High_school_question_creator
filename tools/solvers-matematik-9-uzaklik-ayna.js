// Matematik · 9. sınıf kareli zeminde uzaklık ve aynada açı (questions/matematik-9-uzaklik-ayna.js) için bağımsız
// çözümler: uzaklıkları Math.hypot ile; yansımaları ışının doğrultu vektörünü ayna normaline göre çevirip açıları
// Math.atan2 ile ölçerek; bilardo çarpma noktasını B'nin x eksenine göre yansımasıyla A'yı birleştiren doğrudan bularak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-9-izgara-uzaklik"] = (s) => {
  const kk = s.kurgu || 1, d = Math.hypot(s.dx, s.dy);
  if (kk === 1) return yuv(d);
  if (kk === 2) return yuv(s.dx + s.dy + d);
  if (kk === 3) return yuv(4 * Math.hypot(s.dx / 2, s.dy / 2));
  if (kk === 4) return yuv(s.dx + s.dy - d);
  for (let t = 0; t <= s.b; t += 0.5) if (Math.abs(Math.hypot(t, s.a) - Math.abs(s.b - t)) < 1e-9) return t;
  return NaN;
};
const derece = 180 / Math.PI;
const aciArasi = (u, v) => Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * derece;
const yansit = (d, n) => { const k = d[0] * n[0] + d[1] * n[1]; return [d[0] - 2 * k * n[0], d[1] - 2 * k * n[1]]; };
S["mat-9-ayna-aci"] = (s) => {
  const kk = s.kurgu || 1, r = Math.PI / 180;
  if (kk === 1) { const gel = [Math.cos(s.a * r), -Math.sin(s.a * r)], yan = yansit(gel, [0, 1]); return yuv(aciArasi([-gel[0], -gel[1]], yan)); }
  if (kk === 2) { const gel = [-Math.cos(s.a * r), -Math.sin(s.a * r)], yan = yansit(gel, [0, 1]); return yuv(aciArasi(yan, [0, 1])); } // dikey aynanın yukarı yönüyle
  if (kk === 3) { // alt ayna x ekseni, üst ayna th açısıyla; ışın −x yönünde gelir
    const th = s.th * r, n = [-Math.sin(th), Math.cos(th)], gel = [-1, 0], yan = yansit(gel, n);
    return yuv(aciArasi([-yan[0], -yan[1]], [-1, 0]) ); // Q'da ışının geldiği yön ile O'ya doğru ayna arasındaki açı
  }
  if (kk === 4) { for (let a = 0.5; a < 90; a += 0.5) { const gel = [Math.cos(a * r), -Math.sin(a * r)], yan = yansit(gel, [0, 1]); if (Math.abs(aciArasi([-gel[0], -gel[1]], yan) - s.g) < 1e-6) return a; } return NaN; }
  const Bp = [s.b, -s.c], t = s.a / (s.a + s.c); return yuv(t * Bp[0]); // A(0,a) ile B'(b, −c) doğrusu y = 0'ı keser
};
module.exports = S;
