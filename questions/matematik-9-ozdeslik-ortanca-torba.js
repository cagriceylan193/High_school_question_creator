// MATEMATİK · 9. sınıf, zor: özdeşliklerle şekil, ortalama ve ortanca, iki adımlı olasılık (şekilli) (#301).
// Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıpta 5 kurgu, her kurgunun kendi şekli
// vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-ozdeslik-ortanca-torba.js kenar uzunluklarını tarayarak, verileri sıralayıp sayarak ve
// bütün durumları listeleyerek bağımsız olarak hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const nf = (f, v) => { const a = String(Math.round(v * 100) / 100); return L(f, a.replace(".", ","), a, a.replace(".", ",")); };
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const olcuH = (s, f, x1, x2, y, t) => s.add(f.line(x1, y, x2, y, "thin"), f.line(x1, y - 4, x1, y + 4, "thin"), f.line(x2, y - 4, x2, y + 4, "thin"), et(f, (x1 + x2) / 2, y + 12, t));
  // nokta grafiği: deger[i] değerinden say[i] tane
  const nokta = (f, deger, say, alt) => {
    const s = f.svg(320, 170), n = deger.length, w = 260 / n, X = (i) => 30 + w * (i + 0.5);
    s.add(f.arrow(22, 116, 304, 116, "thin"));
    deger.forEach((d, i) => { s.add(f.line(X(i), 112, X(i), 120, "thin"), f.text(X(i), 132, String(d), { size: 11, cls: "b" })); for (let k = 0; k < say[i]; k++) s.add(f.circle(X(i), 101 - k * 18, 7, "liq2"), f.circle(X(i), 101 - k * 18, 7, "ln")); });
    s.add(f.text(160, 154, alt, { size: 11, cls: "mut" }));
    return s;
  };
  // sütun grafiği: null değerli sütun "?" (yüksekliği belli olmayan kesikli çerçeve)
  const sutun = (f, adlar, deger, yad) => {
    const s = f.svg(320, 190), ust = Math.max(...deger.filter((v) => v != null)), n = deger.length, w = 264 / n;
    s.add(f.line(34, 148, 306, 148, "ln"), f.text(8, 12, yad, { size: 11, a: "start" }));
    deger.forEach((v, i) => {
      const x = 40 + i * w, bw = w - 14;
      if (v == null) s.add(f.rect(x, 62, bw, 86, "ghost"), et(f, x + bw / 2, 105, "?", { size: 14 }));
      else { const h = (v / ust) * 108; s.add(f.rect(x, 148 - h, bw, h, "liq"), f.rect(x, 148 - h, bw, h, "ln"), et(f, x + bw / 2, 137 - h, String(v))); }
      s.add(f.text(x + bw / 2, 163, adlar[i], { size: 11 }));
    });
    return s;
  };
  const GUN = (f) => [L(f, "Pzt", "Mon", "Mo"), L(f, "Sal", "Tue", "Di"), L(f, "Çar", "Wed", "Mi"), L(f, "Per", "Thu", "Do"), L(f, "Cum", "Fri", "Fr"), L(f, "Cmt", "Sat", "Sa"), L(f, "Paz", "Sun", "So")];

  const SEKIL = {
    "mat-9-ozdeslik-sekil": [
      (v, f) => {
        const s = f.svg(320, 190), k = Math.min(250 / (v.a + v.b), 108 / v.a), x0 = 160 - (k * (v.a + v.b)) / 2, taban = 148;
        s.add(f.rect(x0, taban - k * v.a, k * v.a, k * v.a, "liq"), f.rect(x0, taban - k * v.a, k * v.a, k * v.a, "ln thick"), f.rect(x0 + k * v.a, taban - k * v.b, k * v.b, k * v.b, "liq2"), f.rect(x0 + k * v.a, taban - k * v.b, k * v.b, k * v.b, "ln thick"));
        olcuH(s, f, x0, x0 + k * (v.a + v.b), 160, v.top + " cm");
        s.add(et(f, 160, 12, L(f, "iki karenin toplam alanı: " + v.A + " cm²", "total area of the two squares: " + v.A + " cm²", "Gesamtfläche der zwei Quadrate: " + v.A + " cm²")));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 210), k = 150 / v.a, x0 = 80, y0 = 22, A = k * v.a, B = k * v.b;
        const p = [[x0, y0], [x0 + A - B, y0], [x0 + A - B, y0 + B], [x0 + A, y0 + B], [x0 + A, y0 + A], [x0, y0 + A]];
        s.add(f.poly(p, "liq"), f.polyline([...p, p[0]], "ln thick"), f.rect(x0 + A - B, y0, B, B, "ghost"));
        s.add(et(f, x0 - 8, y0 + A / 2, "a", { a: "end" }), et(f, x0 + A / 2, y0 + A + 16, "a"), et(f, x0 + A - B / 2, y0 - 9, "b"), et(f, x0 + A + 8, y0 + B / 2, "b", { a: "start" }), et(f, x0 + Math.max((A - B) / 2, 34), y0 + (A + B) / 2, v.A + " cm²"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 190), w = v.w * v.k, h = v.h * v.k, k = Math.min(230 / w, 130 / h), x0 = 160 - (k * w) / 2, y0 = 30, W = k * w, H = k * h;
        s.add(f.rect(x0, y0, W, H, "liq"), f.rect(x0, y0, W, H, "ln thick"), f.line(x0, y0 + H, x0 + W, y0, "ln"));
        s.add(et(f, x0 + W * 0.36, y0 + H * 0.34, v.c * v.k + " cm"), et(f, 160, 14, L(f, "çevre: ", "perimeter: ", "Umfang: ") + 2 * (w + h) + " cm"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 180), k = Math.min(230 / v.a, 110 / v.b), W = k * v.a, H = k * v.b, x0 = 160 - W / 2, y0 = 40;
        s.add(f.rect(x0, y0, W, H, "liq3"), f.rect(x0, y0, W, H, "ln thick"));
        s.add(et(f, 160, y0 + H / 2, v.A + " m²"), et(f, 160, 16, L(f, "çit uzunluğu: ", "fence length: ", "Zaunlänge: ") + v.P + " m"), et(f, x0 - 8, y0 + H / 2, "y", { a: "end" }), et(f, 160, y0 + H + 16, "x"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 210), n = v.a + v.b, k = 160 / n, x0 = 80, y0 = 24, R = (x, y, w, h) => { const X = x0 + k * x, Y = y0 + k * (n - y - h); s.add(f.rect(X, Y, k * w, k * h, "liq"), f.rect(X, Y, k * w, k * h, "ln thick")); };
        R(0, 0, v.a, v.b); R(v.a, 0, v.b, v.a); R(v.b, v.a, v.a, v.b); R(0, v.b, v.b, v.a);
        s.add(et(f, x0 + (k * (v.a + v.b)) / 2, y0 + (k * n) / 2, "?", { size: 13 }), et(f, x0 + (k * v.a) / 2, y0 + k * n + 14, "x"), et(f, x0 + k * n + 8, y0 + k * (n - v.a / 2), "x", { a: "start" }), et(f, x0 + k * (v.a + v.b / 2), y0 + k * n + 14, "y"), et(f, x0 + k * n + 8, y0 + (k * v.b) / 2, "y", { a: "start" }));
        return s;
      },
    ],
    "mat-9-ortalama-ortanca": [
      (v, f) => sutun(f, ["A", "B", "C", "D", "E"], [1, 2, 3, 4, 5].map((i) => { const j = v["o" + i]; return j === v.j ? null : v["s" + j]; }), L(f, "okunan kitap sayısı", "books read", "gelesene Bücher")),
      (v, f) => {
        const C = [0, 1, 2, 3, 4].map((i) => v["c" + i]);
        return nokta(f, [0, 1, 2, 3, 4].map((i) => v.w + v.s * i), C, L(f, "dokuz verinin nokta grafiği", "dot plot of nine values", "Punktdiagramm von neun Werten"));
      },
      (v, f) => {
        const s = f.svg(320, 170), d = [1, 2, 3, 4, 5].map((i) => v["s" + v["o" + i]]);
        s.add(f.text(160, 20, L(f, "teslim süreleri (dk)", "delivery times (min)", "Lieferzeiten (min)"), { size: 11, cls: "b" }));
        d.forEach((n, i) => { const x = 22 + i * 56; s.add(f.rect(x, 40, 50, 40, "thead"), f.rect(x, 40, 50, 40, "ln"), f.text(x + 25, 60, String(n), { size: 13, cls: "b" }), f.text(x + 25, 96, String(i + 1), { size: 11, cls: "mut" })); });
        s.add(f.text(160, 126, L(f, "sipariş sırası", "order number", "Bestellung Nr."), { size: 11, cls: "mut" }), f.text(160, 152, L(f, "en uzun süre: ", "longest time: ", "längste Zeit: ") + v.s5 + " → " + (v.s5 + v.D), { size: 13, cls: "b" }));
        return s;
      },
      (v, f) => sutun(f, GUN(f), [v["s" + v.o1], v["s" + v.o2], v["s" + v.o3], v["s" + v.o4], v["s" + v.o5], v.e, null], L(f, "satılan dondurma sayısı", "ice creams sold", "verkaufte Eis")),
      (v, f) => {
        const s = f.svg(320, 150), deger = [0, 1, 2, 3, 4].map((i) => v.w + i), fr = [v.f1, v.f2, v.f3, v.f4, v.f5];
        s.add(f.rect(10, 30, 60, 40, "thead"), f.rect(10, 70, 60, 40, "thead"), f.text(40, 50, L(f, "kitap", "books", "Bücher"), { size: 11, cls: "b" }), f.text(40, 90, L(f, "öğrenci", "pupils", "Kinder"), { size: 11, cls: "b" }));
        deger.forEach((d, i) => { const x = 70 + i * 48; s.add(f.rect(x, 30, 48, 40, "ln"), f.rect(x, 70, 48, 40, "ln"), f.text(x + 24, 50, String(d), { size: 12, cls: "b" }), f.text(x + 24, 90, i + 1 === v.q ? "?" : String(fr[i]), { size: 12 })); });
        s.add(f.text(160, 132, L(f, "toplam öğrenci: ", "pupils in total: ", "Kinder insgesamt: ") + v.N, { size: 11, cls: "b" }));
        return s;
      },
    ],
    "mat-9-olasilik-iki-adim": [
      (v, f) => {
        const s = f.svg(320, 190), renk = [], kir = L(f, "T", "O", "O"), mav = L(f, "M", "B", "B"), n = v.r + v.b;
        for (let i = 0; i < n; i++) renk.push(i < v.r);
        s.add(f.path("M96,34 Q84,50 74,90 Q52,168 100,174 L220,174 Q268,168 246,90 Q236,50 224,34", "ln thick"));
        renk.forEach((k, i) => { const x = 100 + (i % 5) * 30, y = 156 - Math.floor(i / 5) * 28; s.add(f.circle(x, y, 12, k ? "liq2" : "liq"), f.circle(x, y, 12, "ln"), f.text(x, y, k ? kir : mav, { size: 11, cls: "b" })); });
        s.add(f.text(160, 14, L(f, "T: turuncu, M: mavi", "O: orange, B: blue", "O: orange, B: blau"), { size: 11, cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 222), cx = 160, cy = 102, R = 90, ad = [L(f, "K", "R", "R"), L(f, "M", "B", "B"), L(f, "S", "Y", "G"), L(f, "Y", "G", "Gr")], acilar = [v.a, v.b, v.c, v.g];
        let bas = -90;
        acilar.forEach((g, i) => {
          const P = (a, r) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)], p = P(bas, R), m = P(bas + g / 2, g < 50 ? R * 0.72 : R * 0.6);
          s.add(f.line(cx, cy, p[0], p[1], "ln"), et(f, m[0], m[1] - 6, ad[i]), et(f, m[0], m[1] + 7, i === 3 ? "?" : g + "°"));
          bas += g;
        });
        s.add(f.circle(cx, cy, R, "ln thick"), f.circle(cx, cy, 3, "dot"), f.text(160, 210, L(f, "K: kırmızı, M: mavi, S: sarı, Y: yeşil", "R: red, B: blue, Y: yellow, G: green", "R: rot, B: blau, G: gelb, Gr: grün"), { size: 10, cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 200);
        s.add(f.rect(10, 26, 300, 168, "ln", 6), f.circle(124, 122, 62, "ln thick"), f.circle(196, 122, 62, "ln thick"));
        s.add(et(f, 20, 43, L(f, "futbol: ", "football: ", "Fußball: ") + v.F, { a: "start" }), et(f, 300, 43, L(f, "basketbol: ", "basketball: ", "Basketball: ") + v.B, { a: "end" }), et(f, 160, 122, "?", { size: 14 }), et(f, 292, 180, String(v.h), { a: "end" }), et(f, 160, 14, L(f, "sınıf mevcudu: ", "class size: ", "Klassenstärke: ") + v.N));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 224), c = 28, x0 = 76, y0 = 30;
        s.add(f.text(x0 + 3 * c, 10, L(f, "2. zar", "die 2", "2. Würfel"), { size: 11, cls: "mut" }), f.text(x0 - 34, y0 + 3 * c, L(f, "1. zar", "die 1", "1. W."), { size: 11, cls: "mut", a: "end" }));
        for (let i = 0; i < 6; i++) {
          s.add(f.text(x0 + i * c + c / 2, y0 - 7, String(i + 1), { size: 11, cls: "b" }), f.text(x0 - 10, y0 + i * c + c / 2, String(i + 1), { size: 11, cls: "b" }));
          for (let j = 0; j < 6; j++) s.add(f.rect(x0 + j * c, y0 + i * c, c, c, "ln"), f.text(x0 + j * c + c / 2, y0 + i * c + c / 2, String(i + j + 2), { size: 11 }));
        }
        s.add(f.text(x0 + 3 * c, y0 + 6 * c + 12, L(f, "hücreler: zarların toplamı", "cells: sum of the dice", "Felder: Augensumme"), { size: 10, cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 176), n = Math.min(v.m, 12), w = 280 / Math.max(n + 3, 8);
        for (let i = 0; i < n; i++) s.add(f.rect(20 + i * w, 22, w - 4, 36, "liq2", 3), f.rect(20 + i * w, 22, w - 4, 36, "ln", 3), f.text(20 + i * w + (w - 4) / 2, 40, L(f, "T", "O", "O"), { size: 10, cls: "b" }));
        s.add(f.rect(20 + n * w, 22, 2.4 * w, 36, "ghost", 3), f.text(20 + n * w + 1.2 * w, 40, "?", { size: 13, cls: "b" }), f.text(160, 76, L(f, v.m + " turuncu kart, diğerleri beyaz", v.m + " orange cards, the rest white", v.m + " orange Karten, die übrigen weiß"), { size: 11 }));
        s.add(f.rect(40, 96, 240, 30, "thead"), f.rect(40, 96, 240, 30, "ln"), f.rect(40, 126, 240, 30, "ln"), f.line(160, 96, 160, 156, "ln"), f.text(100, 111, L(f, "çekiliş", "draws", "Züge"), { size: 11, cls: "b" }), f.text(220, 111, L(f, "turuncu gelen", "orange drawn", "orange gezogen"), { size: 11, cls: "b" }), f.text(100, 141, String(v.D), { size: 12 }), f.text(220, 141, String(v.R), { size: 12 }));
        return s;
      },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, level: 3, ...t }));

  // ---------- 4) Özdeşliklerle şekil ----------
  add({
    id: "mat-9-ozdeslik-sekil", topic: "mat-cebir",
    ...K({ a: { min: 4, max: 12 }, b: { min: 2, max: 9 }, top: "a + b", A: "a * a + b * b", x: "a * b", d1: "top * top - A", d2: "A - top", d3: "A / 2", d4: "(top * top - A) / 4" }, ["b < a"],
      T("Yan yana duran iki karenin alanları toplamı {A} cm², kenar uzunlukları toplamı {top} cm'dir (şekil). Kenarları bu iki karenin kenarlarına eşit olan dikdörtgenin alanı kaç cm²'dir?",
        "Two squares stand side by side. Their areas add up to {A} cm² and their side lengths add up to {top} cm (figure). What is the area, in cm², of the rectangle whose sides equal the sides of the two squares?",
        "Zwei Quadrate stehen nebeneinander. Ihre Flächen ergeben zusammen {A} cm², ihre Seitenlängen zusammen {top} cm (Abbildung). Wie groß ist in cm² die Fläche des Rechtecks, dessen Seiten so lang wie die Seiten der beiden Quadrate sind?"),
      S(["Kenarlar a ve b olsun: a + b = {top}, a² + b² = {A}.", "(a + b)² = a² + b² + 2ab, yani {=top*top} = {A} + 2ab, 2ab = {=top*top-A}.", "Alan = ab = {x} cm²."],
        ["Let the sides be a and b: a + b = {top}, a² + b² = {A}.", "(a + b)² = a² + b² + 2ab, so {=top*top} = {A} + 2ab and 2ab = {=top*top-A}.", "Area = ab = {x} cm²."],
        ["Die Seiten seien a und b: a + b = {top}, a² + b² = {A}.", "(a + b)² = a² + b² + 2ab, also {=top*top} = {A} + 2ab und 2ab = {=top*top-A}.", "Fläche = ab = {x} cm²."]), { unit: "cm²" }),
    // Kurgular: iki kare, L biçimli bölge, köşegen ve çevre, alan ve çevreden fark, dört eş dikdörtgen
    scenarios: [
      {},
      K({ a: { min: 6, max: 15 }, b: { min: 2, max: 10 }, d: "a - b", A: "a * a - b * b", x: "a * a", d1: "a + b", d2: "a", d3: "A + d * d", d4: "(a + b) * (a + b)" }, ["d >= 2"],
        T("Kenarı a cm olan kare kartonun bir köşesinden kenarı b cm olan bir kare kesilince kalan L biçimli parçanın alanı {A} cm² oluyor (şekil). a − b = {d} cm olduğuna göre kesilmeden önceki kartonun alanı kaç cm²'dir?",
          "A square of side b cm is cut from one corner of a square card of side a cm, leaving an L-shaped piece of area {A} cm² (figure). Given a − b = {d} cm, what was the area of the card before cutting, in cm²?",
          "Aus einer Ecke eines quadratischen Kartons mit der Seite a cm wird ein Quadrat mit der Seite b cm ausgeschnitten; das L-förmige Reststück hat {A} cm² (Abbildung). Es gilt a − b = {d} cm. Wie groß war die Kartonfläche vorher in cm²?"),
        S(["a² − b² = (a − b)(a + b) = {A}, buradan a + b = {A} ÷ {d} = {=a+b}.", "a = ({=a+b} + {d}) ÷ 2 = {a}.", "Kartonun alanı = {a}² = {x} cm²."],
          ["a² − b² = (a − b)(a + b) = {A}, so a + b = {A} ÷ {d} = {=a+b}.", "a = ({=a+b} + {d}) ÷ 2 = {a}.", "Area of the card = {a}² = {x} cm²."],
          ["a² − b² = (a − b)(a + b) = {A}, also a + b = {A} ÷ {d} = {=a+b}.", "a = ({=a+b} + {d}) ÷ 2 = {a}.", "Kartonfläche = {a}² = {x} cm²."]), { unit: "cm²" }),
      K({ i: { min: 1, max: 6 }, k: { min: 1, max: 4 }, w: "pick(i, 4, 12, 15, 24, 21, 40)", h: "pick(i, 3, 5, 8, 7, 20, 9)", c: "pick(i, 5, 13, 17, 25, 29, 41)", x: "w * h * k * k", d1: "2 * w * h * k * k", d2: "(4 * (w + h) * (w + h) - c * c) * k * k / 2", d3: "c * c * k * k / 2", d4: "(w + h) * c * k * k / 2" }, ["w * k <= 80"],
        T("Bir dikdörtgenin çevresi {=2*(w+h)*k} cm, köşegeni {=c*k} cm'dir (şekil). Dikdörtgenin alanı kaç cm²'dir?",
          "A rectangle has perimeter {=2*(w+h)*k} cm and diagonal {=c*k} cm (figure). What is its area, in cm²?",
          "Ein Rechteck hat den Umfang {=2*(w+h)*k} cm und die Diagonale {=c*k} cm (Abbildung). Wie groß ist seine Fläche in cm²?"),
        S(["Kenarlar a ve b: a + b = {=(w+h)*k} ve a² + b² = {=c*k}² = {=c*c*k*k}.", "2ab = (a + b)² − (a² + b²) = {=(w+h)*(w+h)*k*k} − {=c*c*k*k} = {=2*w*h*k*k}.", "Alan = ab = {x} cm²."],
          ["For sides a and b: a + b = {=(w+h)*k} and a² + b² = {=c*k}² = {=c*c*k*k}.", "2ab = (a + b)² − (a² + b²) = {=(w+h)*(w+h)*k*k} − {=c*c*k*k} = {=2*w*h*k*k}.", "Area = ab = {x} cm²."],
          ["Für die Seiten a und b: a + b = {=(w+h)*k} und a² + b² = {=c*k}² = {=c*c*k*k}.", "2ab = (a + b)² − (a² + b²) = {=(w+h)*(w+h)*k*k} − {=c*c*k*k} = {=2*w*h*k*k}.", "Fläche = ab = {x} cm²."]), { unit: "cm²" }),
      K({ a: { min: 9, max: 30 }, b: { min: 5, max: 20 }, A: "a * b", P: "2 * (a + b)", x: "a - b", d1: "(a - b) * (a - b)", d2: "a + b", d3: "a", d4: "b" }, ["a - b >= 2", "b != a - b", "a <= 3 * b", "a != 2 * (a - b)"],
        T("Dikdörtgen biçimli bir bahçenin alanı {A} m², çevresindeki çitin uzunluğu {P} m'dir (şekil). Uzun kenar x, kısa kenar y olduğuna göre x − y kaç metredir?",
          "A rectangular garden has area {A} m² and is enclosed by a fence {P} m long (figure). With long side x and short side y, what is x − y in metres?",
          "Ein rechteckiger Garten hat die Fläche {A} m² und ist von einem {P} m langen Zaun umgeben (Abbildung). x ist die lange, y die kurze Seite. Wie groß ist x − y in Metern?"),
        S(["x + y = {P} ÷ 2 = {=a+b} ve xy = {A}.", "(x − y)² = (x + y)² − 4xy = {=(a+b)*(a+b)} − {=4*a*b} = {=(a-b)*(a-b)}.", "x − y = {x} m."],
          ["x + y = {P} ÷ 2 = {=a+b} and xy = {A}.", "(x − y)² = (x + y)² − 4xy = {=(a+b)*(a+b)} − {=4*a*b} = {=(a-b)*(a-b)}.", "x − y = {x} m."],
          ["x + y = {P} ÷ 2 = {=a+b} und xy = {A}.", "(x − y)² = (x + y)² − 4xy = {=(a+b)*(a+b)} − {=4*a*b} = {=(a-b)*(a-b)}.", "x − y = {x} m."]), { unit: "m" }),
      K({ a: { min: 6, max: 15 }, b: { min: 2, max: 9 }, A: "a * b", P: "2 * (a + b)", x: "(a - b) * (a - b)", d1: "a - b", d2: "a * a + b * b", d3: "(a + b) * (a + b) - A", d4: "4 * A" }, ["a - b >= 2", "a <= 3 * b"],
        T("Kenarları x cm ve y cm (x > y) olan dört eş dikdörtgen, ortada bir kare boşluk bırakacak biçimde şekildeki gibi diziliyor. Dikdörtgenlerden birinin çevresi {P} cm, alanı {A} cm² olduğuna göre ortadaki karenin alanı kaç cm²'dir?",
          "Four congruent rectangles with sides x cm and y cm (x > y) are arranged so that a square gap is left in the middle, as in the figure. One rectangle has perimeter {P} cm and area {A} cm². What is the area of the middle square, in cm²?",
          "Vier kongruente Rechtecke mit den Seiten x cm und y cm (x > y) werden wie in der Abbildung so gelegt, dass in der Mitte ein quadratisches Loch bleibt. Ein Rechteck hat den Umfang {P} cm und die Fläche {A} cm². Wie groß ist die Fläche des mittleren Quadrats in cm²?"),
        S(["x + y = {P} ÷ 2 = {=a+b}; dış karenin kenarı x + y'dir, alanı {=(a+b)*(a+b)} cm².", "Dört dikdörtgen çıkarılır: {=(a+b)*(a+b)} − 4 · {A}.", "Ortadaki karenin alanı (x − y)² = {x} cm²."],
          ["x + y = {P} ÷ 2 = {=a+b}; the outer square has side x + y and area {=(a+b)*(a+b)} cm².", "Subtract the four rectangles: {=(a+b)*(a+b)} − 4 · {A}.", "The middle square has area (x − y)² = {x} cm²."],
          ["x + y = {P} ÷ 2 = {=a+b}; das äußere Quadrat hat die Seite x + y und die Fläche {=(a+b)*(a+b)} cm².", "Die vier Rechtecke abziehen: {=(a+b)*(a+b)} − 4 · {A}.", "Das mittlere Quadrat hat die Fläche (x − y)² = {x} cm²."]), { unit: "cm²" }),
    ],
  });

  // ---------- 5) Ortalama ve ortanca ----------
  // sütunların / verilerin karışık sırası
  const SIRA = { p: { min: 1, max: 6 }, o1: "pick(p, 2, 4, 1, 5, 3, 3)", o2: "pick(p, 5, 1, 3, 2, 1, 5)", o3: "pick(p, 1, 3, 5, 4, 5, 2)", o4: "pick(p, 4, 5, 2, 1, 2, 4)", o5: "pick(p, 3, 2, 4, 3, 4, 1)" };
  const BES = { g1: { min: 1, max: 4 }, g2: { min: 1, max: 4 }, g3: { min: 1, max: 4 }, g4: { min: 1, max: 4 } };
  add({
    id: "mat-9-ortalama-ortanca", topic: "mat-veri",
    ...K({ ...SIRA, ...BES, s1: { min: 2, max: 6 }, s2: "s1 + g1", s3: "s2 + g2", s4: "s3 + g3", s5: "s4 + g4", j: { values: [1, 2, 4, 5] }, M: "(s1 + s2 + s3 + s4 + s5) / 5", eks: "pick(j, s1, s2, s3, s4, s5)", x: "s3", d1: "eks", d2: "M", d3: "pick(j, (s3 + s4) / 2, (s3 + s4) / 2, 0, (s2 + s3) / 2, (s2 + s3) / 2)", d4: "(s1 + s5) / 2" }, ["(s1 + s2 + s3 + s4 + s5) % 5 == 0"],
      T("Beş öğrencinin bir dönemde okuduğu kitap sayılarının sütun grafiğinde bir öğrencinin sütunu silinmiştir (şekil). Beş sayının ortalaması {M} olduğuna göre ortancası kaçtır?",
        "In the bar chart of the numbers of books five pupils read in a term, one bar has been erased (figure). The mean of the five numbers is {M}. What is their median?",
        "Im Säulendiagramm der Bücher, die fünf Kinder in einem Halbjahr gelesen haben, wurde eine Säule gelöscht (Abbildung). Das arithmetische Mittel der fünf Werte ist {M}. Wie groß ist der Median?"),
      S(["Beş sayının toplamı 5 · {M} = {=5*M}.", "Silinen değer = {=5*M} − {=5*M-eks} = {eks}.", "Sıralama: {s1}, {s2}, {s3}, {s4}, {s5}; ortanca = {x}."],
        ["The five values add up to 5 · {M} = {=5*M}.", "Erased value = {=5*M} − {=5*M-eks} = {eks}.", "Sorted: {s1}, {s2}, {s3}, {s4}, {s5}; median = {x}."],
        ["Die fünf Werte ergeben zusammen 5 · {M} = {=5*M}.", "Gelöschter Wert = {=5*M} − {=5*M-eks} = {eks}.", "Sortiert: {s1}, {s2}, {s3}, {s4}, {s5}; Median = {x}."])),
    // Kurgular: silinen sütun, tek tepe değer koşulu, düzeltilen en büyük değer, iki yeni veri, sıklık tablosunda eksik sıklık
    scenarios: [
      {},
      K({ w: { min: 2, max: 9 }, s: { min: 1, max: 2 }, i: { min: 1, max: 6 }, j: { min: 1, max: 2 }, c0: "pick(i, 3, 1, 3, 0, 2, 1)", c1: "pick(i, 1, 3, 1, 3, 3, 3)", c2: "pick(i, 1, 1, 2, 1, 0, 2)", c3: "pick(i, 3, 1, 3, 2, 3, 0)", c4: "pick(i, 1, 3, 0, 3, 1, 3)", p: "pick(j, pick(i, 0, 1, 0, 1, 1, 1), pick(i, 3, 4, 3, 4, 3, 4))", u: "pick(j, pick(i, 3, 4, 3, 4, 3, 4), pick(i, 0, 1, 0, 1, 1, 1))", t: "w + s * p", top: "9 * w + s * (c1 + 2 * c2 + 3 * c3 + 4 * c4)", x: "(top + t) / 10", d1: "t", d2: "(top + w + s * u) / 10", d3: "top / 10", d4: "w + 2 * s" }, [],
        T("Dokuz verinin nokta grafiği verilmiştir (şekil). Bu verilere onuncu bir veri eklenince verilerin tek tepe değeri {t} oluyor. On verinin ortalaması kaçtır?",
          "The dot plot shows nine data values (figure). After a tenth value is added, the data have the single mode {t}. What is the mean of the ten values?",
          "Das Punktdiagramm zeigt neun Werte (Abbildung). Nach Hinzufügen eines zehnten Wertes haben die Daten den einzigen Modalwert {t}. Wie groß ist das arithmetische Mittel der zehn Werte?"),
        S(["Grafikte en çok tekrar eden iki değer üçer kez görülüyor; tek tepe değer {t} olduğuna göre eklenen veri {t}.", "Dokuz verinin toplamı {top}; on verinin toplamı {=top+t}.", "Ortalama = {=top+t} ÷ 10 = {x}."],
          ["Two values occur three times each; for {t} to be the only mode, the added value is {t}.", "The nine values add up to {top}; the ten values to {=top+t}.", "Mean = {=top+t} ÷ 10 = {x}."],
          ["Zwei Werte kommen je dreimal vor; damit {t} einziger Modalwert ist, wird {t} hinzugefügt.", "Die neun Werte ergeben {top}, die zehn Werte {=top+t}.", "Mittel = {=top+t} ÷ 10 = {x}."])),
      K({ ...SIRA, ...BES, s1: { min: 10, max: 20 }, s2: "s1 + g1", s3: "s2 + g2", s4: "s3 + g3", s5: "s4 + g4", D: { min: 15, max: 40, step: 5 }, top: "s1 + s2 + s3 + s4 + s5", x: "(top + D) / 5 - s3", d1: "abs(top / 5 - s3)", d2: "D / 5", d3: "(top + D) / 5", d4: "s5 + D - s3" }, [],
        T("Bir kuryenin beş siparişteki teslim süreleri tabloda verilmiştir (şekil). En uzun sürenin {s5} dk değil {=s5+D} dk olduğu anlaşılıyor. Düzeltilmiş verilerde ortalama ortancadan kaç dakika büyüktür?",
          "The table shows a courier's delivery times for five orders (figure). It turns out that the longest time was {=s5+D} min, not {s5} min. In the corrected data, by how many minutes does the mean exceed the median?",
          "Die Tabelle zeigt die Lieferzeiten eines Kuriers für fünf Bestellungen (Abbildung). Die längste Zeit betrug nicht {s5} min, sondern {=s5+D} min. Um wie viele Minuten ist bei den berichtigten Daten das Mittel größer als der Median?"),
        S(["Sıralı süreler: {s1}, {s2}, {s3}, {s4}, {=s5+D}; ortanca {s3} dk (değişmez).", "Yeni ortalama = ({top} + {D}) ÷ 5 = {=(top+D)/5} dk.", "Fark = {=(top+D)/5} − {s3} = {x} dk."],
          ["Sorted times: {s1}, {s2}, {s3}, {s4}, {=s5+D}; the median stays {s3} min.", "New mean = ({top} + {D}) ÷ 5 = {=(top+D)/5} min.", "Difference = {=(top+D)/5} − {s3} = {x} min."],
          ["Sortiert: {s1}, {s2}, {s3}, {s4}, {=s5+D}; der Median bleibt {s3} min.", "Neues Mittel = ({top} + {D}) ÷ 5 = {=(top+D)/5} min.", "Unterschied = {=(top+D)/5} − {s3} = {x} min."]), { unit: { tr: "dk", en: "min", de: "min" } }),
      K({ ...SIRA, ...BES, s1: { min: 12, max: 24 }, s2: "s1 + g1", s3: "s2 + g2", s4: "s3 + g3", s5: "s4 + g4", e: { min: 12, max: 40 }, r: { min: 3, max: 15 }, u: "s5 + r", top: "s1 + s2 + s3 + s4 + s5", M: "(top + e + u) / 7", x: "u - min(s1, e)", d1: "s5 - s1", d2: "u", d3: "u - M", d4: "u - max(s1, e)" }, ["(top + e + u) % 7 == 0", "e < u", "e != s1"],
        T("Bir büfede hafta içi beş gün ve cumartesi satılan dondurma sayıları sütun grafiğinde verilmiştir (şekil). Pazar günü eklenince yedi günlük ortalama {M} oluyor ve pazar günü en çok satışın yapıldığı gün oluyor. Yedi günlük verinin açıklığı kaçtır?",
          "The bar chart shows the numbers of ice creams a kiosk sold on the five weekdays and on Saturday (figure). With Sunday included, the seven-day mean is {M}, and Sunday has the highest sales. What is the range of the seven values?",
          "Das Säulendiagramm zeigt, wie viele Eis ein Kiosk an den fünf Werktagen und am Samstag verkauft hat (Abbildung). Mit dem Sonntag beträgt das Mittel der sieben Tage {M}, und am Sonntag wurde am meisten verkauft. Wie groß ist die Spannweite der sieben Werte?"),
        S(["Yedi günün toplamı 7 · {M} = {=7*M}.", "Pazar = {=7*M} − {=top+e} = {u}.", "Açıklık = {u} − {=min(s1,e)} = {x}."],
          ["The seven days add up to 7 · {M} = {=7*M}.", "Sunday = {=7*M} − {=top+e} = {u}.", "Range = {u} − {=min(s1,e)} = {x}."],
          ["Die sieben Tage ergeben 7 · {M} = {=7*M}.", "Sonntag = {=7*M} − {=top+e} = {u}.", "Spannweite = {u} − {=min(s1,e)} = {x}."])),
      K({ w: { min: 1, max: 5 }, q: { min: 1, max: 5 }, f1: { min: 1, max: 6 }, f2: { min: 1, max: 8 }, f3: { min: 2, max: 8 }, f4: { min: 1, max: 8 }, f5: { min: 1, max: 6 }, N: "f1 + f2 + f3 + f4 + f5", sira: "(N + 1) / 2", x: "w + (sira > f1) + (sira > f1 + f2) + (sira > f1 + f2 + f3) + (sira > f1 + f2 + f3 + f4)", eks: "pick(q, f1, f2, f3, f4, f5)", d1: "eks", d2: "w + 2", d3: "sira", d4: "N - eks" }, ["N % 2 == 1"],
        T("Bir sınıftaki öğrencilerin bir ayda okuduğu kitap sayılarının sıklık tablosunda bir sıklık silinmiştir (şekil). Tabloda {N} öğrenci olduğuna göre okunan kitap sayılarının ortancası kaçtır?",
          "In the frequency table of the numbers of books pupils of a class read in a month, one frequency has been erased (figure). The table covers {N} pupils. What is the median number of books?",
          "In der Häufigkeitstabelle der Bücher, die die Kinder einer Klasse in einem Monat gelesen haben, wurde eine Häufigkeit gelöscht (Abbildung). Die Tabelle erfasst {N} Kinder. Wie groß ist der Median der Bücherzahlen?"),
        S(["Silinen sıklık = {N} − {=N-eks} = {eks}.", "{N} veri sıralanınca ortanca {sira}. veridir.", "Sıklıklar sırayla {f1}, {f2}, {f3}, {f4}, {f5}; birikimli sayınca {sira}. veri {x} kitaptır."],
          ["Erased frequency = {N} − {=N-eks} = {eks}.", "With {N} sorted values the median is value number {sira}.", "The frequencies are {f1}, {f2}, {f3}, {f4}, {f5}; counting cumulatively, value number {sira} is {x} books."],
          ["Gelöschte Häufigkeit = {N} − {=N-eks} = {eks}.", "Bei {N} geordneten Werten ist der Median der Wert Nummer {sira}.", "Die Häufigkeiten sind {f1}, {f2}, {f3}, {f4}, {f5}; fortlaufend gezählt ist Wert Nummer {sira} gleich {x} Bücher."])),
    ],
  });

  // ---------- 6) İki adımlı olasılık ----------
  const ZAR = { i: { min: 1, max: 4 }, s: { min: 4, max: 10 } };
  add({
    id: "mat-9-olasilik-iki-adim", topic: "mat-olasilik",
    ...K({ r: { min: 1, max: 6 }, b: { min: 2, max: 8 }, k: { min: 1, max: 12 }, N: "r + b + k", x: "k", d1: "r + k", d2: "N", d3: "k + b", d4: "abs(b - r)" }, ["r + b <= 12", "(r + k) / N >= 0.4"],
      T("Bir torbada şekildeki turuncu ve mavi toplar vardır. Torbaya kaç turuncu top daha eklenirse rastgele çekilen bir topun turuncu olma olasılığı {=(r+k)/(r+b+k):k} olur?",
        "A bag holds the orange and blue balls shown in the figure. How many more orange balls must be added so that a ball drawn at random is orange with probability {=(r+k)/(r+b+k):k}?",
        "In einem Beutel liegen die abgebildeten orangen und blauen Kugeln. Wie viele orange Kugeln müssen dazukommen, damit eine zufällig gezogene Kugel mit der Wahrscheinlichkeit {=(r+k)/(r+b+k):k} orange ist?"),
      S(["Mavi top sayısı {b} olarak kalır ve olasılığı 1 − {=(r+k)/(r+b+k):k} = {=b/(r+b+k):k} olur.", "Yeni toplam = {b} ÷ ({=b/(r+b+k):k}) = {N}.", "Eklenen turuncu top = {N} − {=r+b} = {x}."],
        ["The {b} blue balls stay; their probability becomes 1 − {=(r+k)/(r+b+k):k} = {=b/(r+b+k):k}.", "New total = {b} ÷ ({=b/(r+b+k):k}) = {N}.", "Orange balls added = {N} − {=r+b} = {x}."],
        ["Die {b} blauen Kugeln bleiben; ihre Wahrscheinlichkeit wird 1 − {=(r+k)/(r+b+k):k} = {=b/(r+b+k):k}.", "Neue Gesamtzahl = {b} ÷ ({=b/(r+b+k):k}) = {N}.", "Zugefügte orange Kugeln = {N} − {=r+b} = {x}."])),
    // Kurgular: torbaya ekleme, eksik çark dilimi, Venn şeması, iki zar tablosu, deneysel olasılık
    scenarios: [
      {},
      K({ a: { values: [60, 90, 120, 150] }, b: { values: [30, 60, 90, 120] }, c: { values: [30, 60, 90] }, m: { min: 5, max: 20 }, g: "360 - a - b - c", n: "12 * m", x: "n * g / 360", d1: "g", d2: "n / 4", d3: "n - x", d4: "n * a / 360" }, ["g >= 30", "g <= 150"],
        T("Şekildeki çarkta kırmızı, mavi, sarı ve yeşil dilimler vardır; yeşil dilimin merkez açısı yazılmamıştır. Çark {n} kez çevrilirse okun yeşilde durmasının beklenen sayısı kaçtır?",
          "The spinner in the figure has red, blue, yellow and green sectors; the central angle of the green sector is not given. If it is spun {n} times, how many times is it expected to stop on green?",
          "Das abgebildete Glücksrad hat rote, blaue, gelbe und grüne Sektoren; der Mittelpunktswinkel des grünen Sektors fehlt. Wie oft bleibt es bei {n} Drehungen erwartungsgemäß auf Grün stehen?"),
        S(["Yeşil dilim: 360° − ({a}° + {b}° + {c}°) = {g}°.", "Yeşilin olasılığı {g} ÷ 360.", "Beklenen sayı = {n} · {g} ÷ 360 = {x}."],
          ["Green sector: 360° − ({a}° + {b}° + {c}°) = {g}°.", "Probability of green: {g} ÷ 360.", "Expected number = {n} · {g} ÷ 360 = {x}."],
          ["Grüner Sektor: 360° − ({a}° + {b}° + {c}°) = {g}°.", "Wahrscheinlichkeit für Grün: {g} ÷ 360.", "Erwartete Anzahl = {n} · {g} ÷ 360 = {x}."])),
      K({ N: { values: [20, 40, 50] }, p: { min: 3, max: 20 }, q: { min: 3, max: 18 }, z: { min: 2, max: 9 }, F: "p + z", B: "q + z", h: "N - p - q - z", x: "100 * (p + q) / N", d1: "100 * (F + B) / N", d2: "100 * (N - h) / N", d3: "100 * p / N", d4: "100 * z / N" }, ["h >= 2", "p != q"],
        T("Bir sınıftaki futbol ve basketbol oynayan öğrenci sayıları Venn şemasında verilmiştir; iki sporu da oynayanların sayısı silinmiş, hiçbirini oynamayanlar kümelerin dışına yazılmıştır (şekil). Rastgele seçilen bir öğrencinin yalnız bir sporu oynama olasılığı yüzde kaçtır?",
          "The Venn diagram shows how many pupils of a class play football and basketball; the number playing both is erased, and the number playing neither is written outside the circles (figure). What is the probability, in percent, that a randomly chosen pupil plays exactly one of the two sports?",
          "Das Venn-Diagramm zeigt, wie viele Kinder einer Klasse Fußball und Basketball spielen; die Anzahl für beide Sportarten ist gelöscht, die Anzahl für keine steht außerhalb der Kreise (Abbildung). Mit wie viel Prozent spielt ein zufällig gewähltes Kind genau eine der beiden Sportarten?"),
        S(["En az birini oynayan: {N} − {h} = {=N-h}. İkisini de oynayan: {F} + {B} − {=N-h} = {z}.", "Yalnız bir spor: {=N-h} − {z} = {=p+q} öğrenci.", "Olasılık = {=p+q} ÷ {N} = %{x}."],
          ["At least one sport: {N} − {h} = {=N-h}. Both: {F} + {B} − {=N-h} = {z}.", "Exactly one: {=N-h} − {z} = {=p+q} pupils.", "Probability = {=p+q} ÷ {N} = {x}%."],
          ["Mindestens eine Sportart: {N} − {h} = {=N-h}. Beide: {F} + {B} − {=N-h} = {z}.", "Genau eine: {=N-h} − {z} = {=p+q} Kinder.", "Wahrscheinlichkeit = {=p+q} ÷ {N} = {x} %."]), { unit: "%" }),
      K({ ...ZAR,
        top: "pick(s - 3, 33, 30, 26, 21, 15, 10, 6)",
        kos: "pick(i, 27, 9, 30, 15)",
        iyi: "pick(i, pick(s - 3, 25, 24, 20, 18, 12, 9, 5), pick(s - 3, 8, 6, 6, 3, 3, 1, 1), pick(s - 3, 28, 26, 22, 18, 12, 8, 4), pick(s - 3, 14, 13, 11, 9, 6, 4, 2))",
        x: "iyi / 36", d1: "top / 36", d2: "kos / 36", d3: "top * kos / 1296", d4: "iyi / top" }, [],
        T("İki zar birlikte atılıyor; tablo zarların toplamlarını gösteriyor (şekil). Toplamın en az {s} ve {if:i==1|zarların çarpımının çift|}{if:i==2|zarların çarpımının tek|}{if:i==3|zarların birbirinden farklı|}{if:i==4|birinci zarın ikinciden büyük|} olma olasılığı kaçtır?",
          "Two dice are rolled; the table shows their sums (figure). What is the probability that the sum is at least {s} and {if:i==1|the product of the dice is even|}{if:i==2|the product of the dice is odd|}{if:i==3|the two dice differ|}{if:i==4|the first die beats the second|}?",
          "Zwei Würfel werden geworfen; die Tabelle zeigt die Augensummen (Abbildung). Mit welcher Wahrscheinlichkeit ist die Summe mindestens {s} und {if:i==1|das Produkt der Augenzahlen gerade|}{if:i==2|das Produkt der Augenzahlen ungerade|}{if:i==3|sind die beiden Augenzahlen verschieden|}{if:i==4|zeigt der erste Würfel mehr als der zweite|}?"),
        S(["Tabloda toplamı en az {s} olan {top} hücre vardır.", "Bunlardan ikinci koşulu da sağlayan {iyi} hücre sayılır.", "Olasılık = {iyi} ÷ 36 = {=iyi/36:k}."],
          ["The table has {top} cells with a sum of at least {s}.", "Of these, {iyi} cells also satisfy the second condition.", "Probability = {iyi} ÷ 36 = {=iyi/36:k}."],
          ["Die Tabelle hat {top} Felder mit einer Summe von mindestens {s}.", "Davon erfüllen {iyi} Felder auch die zweite Bedingung.", "Wahrscheinlichkeit = {iyi} ÷ 36 = {=iyi/36:k}."]), { kesir: true }),
      K({ m: { min: 3, max: 12 }, i: { min: 1, max: 6 }, u: "pick(i, 1, 1, 2, 2, 3, 3)", w: "pick(i, 3, 4, 5, 7, 5, 8)", t: { min: 8, max: 20 }, D: "w * t", R: "u * t", N: "m * w / u", x: "N - m", d1: "N", d2: "D - R", d3: "N + m", d4: "R" }, ["(m * w) % u == 0"],
        T("Bir kutuda {m} turuncu kart ve bir miktar beyaz kart vardır. Kutudan rastgele bir kart çekip geri koyma işlemi {D} kez yapılıyor ve {R} kez turuncu kart geliyor (şekil). Deneysel olasılık teorik olasılığa eşit kabul edilirse kutuda kaç beyaz kart vardır?",
          "A box holds {m} orange cards and some white cards. A card is drawn at random and put back {D} times, and an orange card comes up {R} times (figure). Taking the experimental probability to equal the theoretical one, how many white cards are in the box?",
          "In einer Schachtel liegen {m} orange und einige weiße Karten. Es wird {D}-mal eine Karte zufällig gezogen und zurückgelegt; {R}-mal ist sie orange (Abbildung). Wie viele weiße Karten sind in der Schachtel, wenn man die relative Häufigkeit als Wahrscheinlichkeit nimmt?"),
        S(["Deneysel olasılık = {R} ÷ {D} = {=R/D:k}.", "Toplam kart = {m} ÷ ({=R/D:k}) = {N}.", "Beyaz kart = {N} − {m} = {x}."],
          ["Experimental probability = {R} ÷ {D} = {=R/D:k}.", "Total cards = {m} ÷ ({=R/D:k}) = {N}.", "White cards = {N} − {m} = {x}."],
          ["Relative Häufigkeit = {R} ÷ {D} = {=R/D:k}.", "Karten insgesamt = {m} ÷ ({=R/D:k}) = {N}.", "Weiße Karten = {N} − {m} = {x}."])),
    ],
  });
})();
