// Kurgu şekilleri (mekanik): kurgulu kalıplarda kullanılan ortak çizimler.
// figures.js'teki QB_FIG'e eklenir; şablonlarda f.insan(…), f.tekne(…) gibi çağrılır.
// Tüm çizimler bu proje için özgündür.
(function (root) {
  "use strict";
  const F = root.QB_FIG;
  if (!F) return;
  // Ayakta insan: ayak hizası (x, y), etiket başın üstünde
  F.insan = (x, y, s) => F.circle(x, y - 38, 6) + F.line(x, y - 32, x, y - 14) + F.line(x, y - 14, x - 7, y) + F.line(x, y - 14, x + 7, y) +
    F.line(x, y - 27, x - 9, y - 18) + F.line(x, y - 27, x + 9, y - 18) + (s ? F.text(x, y - 54, s) : "");
  // Koşan insan: ayak hizası (x, y)
  F.kosucu = (x, y, s) => F.circle(x + 3, y - 34, 5) + F.line(x + 2, y - 29, x - 1, y - 14) + F.line(x - 1, y - 14, x - 9, y) +
    F.line(x - 1, y - 14, x + 7, y - 5) + F.line(x + 7, y - 5, x + 5, y) + F.line(x + 1, y - 25, x + 9, y - 19) + F.line(x + 1, y - 25, x - 7, y - 21) +
    (s ? F.text(x - 14, y - 34, s) : "");
  // Tekne (yandan): su hizası y, merkez x
  F.tekne = (x, y, s, w = 50) => F.poly([[x - w / 2, y - 12], [x + w / 2, y - 12], [x + w / 2 - 10, y], [x - w / 2 + 6, y]], "obj") +
    F.rect(x - 8, y - 22, 18, 10, "obj", 2) + (s ? F.text(x, y - 32, s) : "");
  // Su yüzeyi: dalgalı çizgi
  F.su = (x1, x2, y) => { let d = `M ${x1} ${y}`; for (let x = x1; x < x2; x += 16) d += ` q 4 -4 8 0 q 4 4 8 0`; return F.path(d, "thin"); };
  // Dron: gövde merkezi (x, y)
  F.dron = (x, y, s) => F.rect(x - 10, y - 3, 20, 7, "obj", 2) + F.line(x - 10, y - 2, x - 10, y - 8) + F.line(x + 10, y - 2, x + 10, y - 8) +
    F.line(x - 17, y - 8, x - 3, y - 8) + F.line(x + 3, y - 8, x + 17, y - 8) + (s ? F.text(x, y - 20, s) : "");
  // Top / küre
  F.top = (x, y, r = 8, s) => F.circle(x, y, r) + (s ? F.text(x, y - r - 10, s) : "");
  // Bayrak (direk dibi x, y)
  F.bayrak = (x, y, s) => F.line(x, y, x, y - 30) + F.poly([[x, y - 30], [x + 14, y - 25], [x, y - 20]], "obj") + (s ? F.text(x, y + 12, s, { cls: "mut", size: 10 }) : "");
  // Dijital gösterge: kutu + büyük yazı + alt yazı
  F.ekran = (x, y, w, h, big, small) => F.rect(x, y, w, h, "obj", 6) + F.rect(x + 6, y + 6, w - 12, h - 12, "thead", 4) +
    F.text(x + w / 2, y + h / 2 - (small ? 6 : 0), big, { size: 18, cls: "b" }) + (small ? F.text(x + w / 2, y + h / 2 + 12, small, { cls: "mut", size: 10 }) : "");
  // Bulut
  F.bulut = (x, y) => F.path(`M ${x} ${y} q 10 -22 30 -12 q 14 -16 32 -2 q 22 -4 20 16 z`, "obj");
  // Kule / direk
  F.kule = (x, yTop, yBot) => F.rect(x - 6, yTop + 10, 12, yBot - yTop - 10) + F.rect(x - 16, yTop, 32, 10);
})(typeof globalThis !== "undefined" ? globalThis : this);
