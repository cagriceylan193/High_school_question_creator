// MATEMATİK · 9. sınıf (#306): katı cisimler (kolay, açık uçlu tasarım) ve olasılık yargıları.
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-kati-olasilik-bes.js birim birim sayarak ve tüm sonuçları deneyerek yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, unit, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit, distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const br = (f, x, u) => f.n(x) + " " + u;
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const kurgulu = (o, k, figs) => add({ ...o, ...k[0], scenarios: [{}, ...k.slice(1)] }, figs);
  // sayı doğrusu: [lo, hi] aralığı 20..300 px; noktalar [değer, yazı, üstte mi]
  const dogru = (f, s, y, lo, hi, noktalar) => {
    const X = (t) => 24 + ((t - lo) / (hi - lo)) * 272;
    s.add(f.arrow(10, y, 312, y, "ln", 7));
    (noktalar || []).forEach(([t, et, alt]) => s.add(f.circle(X(t), y, 4, "dot"), yaz(f, X(t), alt ? y + 18 : y - 16, et)));
    return X;
  };
  // grafik ekseni: veri -> piksel
  const eksen = (o) => ({ X: (t) => o.x + (t / o.xmax) * o.w, Y: (v) => o.y + o.h - ((v - (o.ymin || 0)) / (o.ymax - (o.ymin || 0))) * o.h });
  const num = (points, unit, answer, text, solution) => ({ kind: "number", points, unit, answer, text: T(...text), solution: T(...solution), model: undefined, rubric: undefined });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: T(...text), solution: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  const tablo = (f, rows, w, W) => { const s = f.svg(320, 16 + rows.length * 28); s.add(f.table((320 - w.reduce((a, b) => a + b, 0)) / 2, 8, w, 28, rows)); return s; };



  // eğik çizimli dikdörtgenler prizması: (x, y) ön yüzün sol alt köşesi
  const kutu3 = (f, s, x, y, w, h, dx, dy, c) => s.add(f.poly([[x, y - h], [x + dx, y - h - dy], [x + w + dx, y - h - dy], [x + w, y - h]], c || "obj"), f.poly([[x + w, y], [x + w + dx, y - dy], [x + w + dx, y - h - dy], [x + w, y - h]], c || "obj"), f.rect(x, y - h, w, h, c || "obj"), f.poly([[x, y - h], [x + dx, y - h - dy], [x + w + dx, y - h - dy], [x + w, y - h]], "ln"), f.poly([[x + w, y], [x + w + dx, y - dy], [x + w + dx, y - h - dy], [x + w, y - h]], "ln"), f.rect(x, y - h, w, h, "ln"));
  const silindir = (f, s, cx, top, r, h, c) => s.add(f.rect(cx - r, top, 2 * r, h, c || "obj"), f.path(`M${cx - r},${top} A${r},${r / 3.5} 0 0 0 ${cx + r},${top} A${r},${r / 3.5} 0 0 0 ${cx - r},${top}`, "ln"), f.path(`M${cx - r},${top + h} A${r},${r / 3.5} 0 0 0 ${cx + r},${top + h}`, "ln"));

  // ---------- 5) Katı cisimler, kolay ----------
  const KT = [
    // k1: basamaklı birim küp yapısı
    K({ d: { min: 2, max: 4 }, a: { min: 1, max: 3 }, b: { min: 2, max: 5 }, c: { min: 3, max: 7 }, x: "d * (a + b + c)", d1: "a + b + c", d2: "3 * d * c", d3: "d * (a + c)", d4: "d + a + b + c" }, ["b > a", "c > b"], "",
      T("Ayrıtı 1 birim olan küplerden şekildeki basamaklı yapı kurulmuştur. Basamakların yükseklikleri {a}, {b}, {c} küp, her basamağın derinliği {d} küptür. Yapıda kaç küp vardır?",
        "A staircase solid is built from unit cubes (figure). The step heights are {a}, {b}, {c} cubes and each step is {d} cubes deep. How many cubes are there?",
        "Aus Einheitswürfeln ist ein Treppenkörper gebaut (Abbildung). Die Stufen sind {a}, {b}, {c} Würfel hoch und je {d} Würfel tief. Wie viele Würfel sind es?"),
      T(["Öndeki dilimde {a} + {b} + {c} = {=a+b+c} küp vardır.", "Yapı {d} eş dilimden oluşur.", "{d} · {=a+b+c} = {x}."],
        ["One slice has {a} + {b} + {c} = {=a+b+c} cubes.", "There are {d} equal slices.", "{d} · {=a+b+c} = {x}."],
        ["Eine Scheibe hat {a} + {b} + {c} = {=a+b+c} Würfel.", "Es gibt {d} gleiche Scheiben.", "{d} · {=a+b+c} = {x}."])),
    // k2: üstü açık kutu
    K({ a: { min: 4, max: 12 }, b: { min: 3, max: 9 }, h: { min: 2, max: 8 }, x: "a * b + 2 * h * (a + b)", d1: "2 * (a * b + a * h + b * h)", d2: "a * b * h", d3: "2 * h * (a + b)", d4: "a * b + h * (a + b)" }, ["a > b"], "cm²",
      T("Taban ayrıtları {a} cm ve {b} cm, yüksekliği {h} cm olan üstü açık bir kutu yapılacaktır (şekil). Kaç cm² karton gerekir?",
        "An open-topped pencil box has base edges {a} cm and {b} cm and height {h} cm (figure). How many cm² of card is needed?",
        "Ein oben offener Stiftekasten hat die Grundkanten {a} cm und {b} cm und die Höhe {h} cm (Abbildung). Wie viel cm² Karton braucht man?"),
      T(["Taban: {a} · {b} = {=a*b}.", "Dört yan yüz: 2 · {h} · ({a} + {b}) = {=2*h*(a+b)}.", "Toplam {x} cm²."],
        ["Base: {a} · {b} = {=a*b}.", "Four sides: 2 · {h} · ({a} + {b}) = {=2*h*(a+b)}.", "Total {x} cm²."],
        ["Boden: {a} · {b} = {=a*b}.", "Vier Seiten: 2 · {h} · ({a} + {b}) = {=2*h*(a+b)}.", "Zusammen {x} cm²."])),
    // k3: silindir hacmi
    K({ r: { min: 2, max: 7 }, h: { min: 5, max: 15 }, x: "3 * r * r * h", d1: "3 * r * h", d2: "6 * r * h", d3: "12 * r * r * h", d4: "r * r * h" }, [], "cm³",
      T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan silindir biçimli bardağın hacmi kaç cm³'tür? (π yerine 3 alınız.)",
        "A cylindrical glass has radius {r} cm and height {h} cm. What is its volume in cm³? (Use π = 3.)",
        "Ein zylindrisches Glas hat den Radius {r} cm und die Höhe {h} cm. Wie groß ist sein Volumen in cm³? (π = 3)"),
      T(["Hacim taban alanı ile yüksekliğin çarpımıdır.", "3 · {r}² = {=3*r*r} cm².", "{=3*r*r} · {h} = {x} cm³."],
        ["Volume = base area times height.", "3 · {r}² = {=3*r*r} cm².", "{=3*r*r} · {h} = {x} cm³."],
        ["Volumen = Grundfläche mal Höhe.", "3 · {r}² = {=3*r*r} cm².", "{=3*r*r} · {h} = {x} cm³."])),
    // k4: açınımdan hacim
    K({ a: { min: 4, max: 9 }, b: { min: 2, max: 5 }, c: { min: 2, max: 7 }, x: "a * b * c", d1: "2 * (a * b + a * c + b * c)", d2: "a * b + a * c + b * c", d3: "a + b + c", d4: "a * b" }, ["a > b", "c != a"], "cm³",
      T("Şekildeki açınım katlanarak kapalı bir dikdörtgenler prizması yapılıyor. Prizmanın hacmi kaç cm³'tür?",
        "The net in the figure is folded into a closed rectangular box. What is the volume of the box in cm³?",
        "Das Netz der Abbildung wird zu einem geschlossenen Quader gefaltet. Wie groß ist sein Volumen in cm³?"),
      T(["Açınımdan ayrıtlar {a} cm, {b} cm ve {c} cm okunur.", "Hacim = {a} · {b} · {c}.", "{x} cm³."],
        ["From the net the edges are {a} cm, {b} cm and {c} cm.", "Volume = {a} · {b} · {c}.", "{x} cm³."],
        ["Aus dem Netz: Kanten {a} cm, {b} cm, {c} cm.", "Volumen = {a} · {b} · {c}.", "{x} cm³."])),
    // k5: akvaryum, litre
    K({ p: { min: 3, max: 9 }, q: { min: 2, max: 5 }, r: { min: 2, max: 6 }, a: "10 * p", b: "10 * q", c: "10 * r", x: "p * q * r", d1: "10 * p * q * r", d2: "1000 * p * q * r", d3: "p + q + r", d4: "p * q" }, ["p > q"], "L",
      T("Ölçüleri {a} cm, {b} cm ve {c} cm olan dikdörtgenler prizması biçimli akvaryum tamamen su ile dolduruluyor (şekil). Akvaryuma kaç litre su gerekir?",
        "An aquarium measuring {a} cm by {b} cm by {c} cm is filled completely with water (figure). How many litres are needed?",
        "Ein Aquarium mit {a} cm × {b} cm × {c} cm wird ganz gefüllt (Abbildung). Wie viele Liter braucht man?"),
      T(["Hacim {a} · {b} · {c} = {=a*b*c} cm³.", "1 litre = 1000 cm³.", "{=a*b*c} : 1000 = {x} L."],
        ["Volume {a} · {b} · {c} = {=a*b*c} cm³.", "1 litre = 1000 cm³.", "{=a*b*c} : 1000 = {x} L."],
        ["Volumen {a} · {b} · {c} = {=a*b*c} cm³.", "1 Liter = 1000 cm³.", "{=a*b*c} : 1000 = {x} L."])),
  ];
  kurgulu({ id: "mat-9-kati-kolay-bes", topic: "mat-kati", level: 1 }, KT, [
    (v, f) => { const u = 17, ox = 70, oy = 172, dx = 10 * v.d * 0.8, dy = 6 * v.d, s = f.svg(320, 200);
      [v.a, v.b, v.c].forEach((h, i) => kutu3(f, s, ox + i * 2 * u, oy, 2 * u, h * u, dx, dy, "obj"));
      [v.a, v.b, v.c].forEach((h, i) => { for (let k = 1; k < h; k++) s.add(f.line(ox + i * 2 * u, oy - k * u, ox + i * 2 * u + 2 * u, oy - k * u, "thin")); });
      s.add(yaz(f, ox - 14, oy - (v.a * u) / 2, String(v.a)), yaz(f, ox + 3 * u - 12, oy - v.b * u - v.d * 6 - 10, String(v.b)), yaz(f, ox + 5 * u + dx + 8, oy - v.c * u - dy - 10, String(v.c)), yaz(f, ox + 6 * u + dx / 2 + 26, oy - dy / 2 + 8, L(f, "derinlik " + v.d, "depth " + v.d, "Tiefe " + v.d), { a: "start" })); return s; },
    (v, f) => { const w = v.a * 14, h = v.h * 12, dx = v.b * 7, dy = v.b * 5, x = 40, y = 170, s = f.svg(320, 196);
      s.add(f.poly([[x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y]], "ln"), f.line(x + dx, y - dy, x + dx, y - dy - h, "dash"));
      s.add(f.rect(x, y - h, w, h, "liq"), f.poly([[x + w, y], [x + w + dx, y - dy], [x + w + dx, y - dy - h], [x + w, y - h]], "obj"), f.poly([[x, y - h], [x + dx, y - dy - h], [x + w + dx, y - dy - h], [x + w, y - h]], "ln"));
      s.add(yaz(f, x + w / 2, y + 14, v.a + " cm"), yaz(f, x + w + dx / 2 + 8, y - dy / 2 + 6, v.b + " cm", { a: "start" }), yaz(f, x - 6, y - h / 2, v.h + " cm", { a: "end" })); return s; },
    (v, f) => { const r = 14 + v.r * 7, h = 40 + v.h * 8, s = f.svg(320, h + 60); silindir(f, s, 140, 28, r, h, "liq"); s.add(f.line(140, 28, 140 + r, 28, "dash"), f.dot(140, 28, 3), yaz(f, 140, 28 + r / 3.5 + 16, "r = " + v.r + " cm"), f.dimV(140 + r + 24, 28, 28 + h, "h = " + v.h + " cm", false)); return s; },
    (v, f) => { const k = Math.min(16, 240 / (2 * v.a + 2 * v.c), 150 / (v.b + 2 * v.c)), a = v.a * k, b = v.b * k, c = v.c * k, x = 44 + c, y = 16 + c, s = f.svg(320, y + b + c + 34);
      // yatay şerit: c, a, c, a (yan-taban-yan-üst); üstte ve altta b yüzleri
      s.add(f.rect(x - c, y, c, b, "obj"), f.rect(x, y, a, b, "liq"), f.rect(x + a, y, c, b, "obj"), f.rect(x + a + c, y, a, b, "liq"), f.rect(x, y - c, a, c, "obj"), f.rect(x, y + b, a, c, "obj"), f.rect(x, y, a, b, "ln"), f.rect(x + a + c, y, a, b, "ln"));
      s.add(yaz(f, x + a / 2, y + b / 2, v.a + " × " + v.b, { size: 11 })); s.add(f.dimH(x + a + c, x + 2 * a + c, y + b + 10, v.a + " cm", true), f.dimV(x - c - 12, y, y + b, v.b + " cm", true), f.dimV(x - 10, y - c, y, v.c + " cm", true)); return s; },
    (v, f) => { const k = Math.min(2, 180 / (v.a + v.b * 0.7)), w = v.a * k, h = v.c * k, dx = v.b * k * 0.7, dy = v.b * k * 0.45, x = 50, y = 30 + h + dy, s = f.svg(320, y + 30);
      kutu3(f, s, x, y, w, h, dx, dy, "liq");
      s.add(yaz(f, x + w / 2, y + 14, v.a + " cm"), yaz(f, x + w + dx / 2 + 8, y - dy / 2 + 6, v.b + " cm", { a: "start" }), yaz(f, x - 6, y - h / 2, v.c + " cm", { a: "end" })); return s; },
  ]);

  // ---------- 6) Açık uçlu: katı cisim tasarımı ----------
  const TS = [
    // k1: içecek kutusu ve koli
    { vars: { a: { values: [6, 7, 8] }, b: { values: [4, 5] }, h: { min: 12, max: 20 }, m: { min: 3, max: 6 }, n: { min: 2, max: 4 } }, where: ["a > b"],
      text: gir("Meyve suyu, ölçüleri {a} cm × {b} cm × {h} cm olan kapalı kutulara konuyor. Bir koliye kutular dik olarak {m} sıra, her sırada {n} kutu olacak biçimde yerleştiriliyor (şekil).",
        "Juice is packed in closed boxes {a} cm × {b} cm × {h} cm. A carton holds them upright in {m} rows of {n} boxes (figure).",
        "Saft wird in geschlossene Packungen von {a} cm × {b} cm × {h} cm gefüllt. Eine Kiste nimmt sie stehend in {m} Reihen zu je {n} auf (Abbildung)."),
      parts: [
        num(2, "mL", "a * b * h", ["Bir kutu en çok kaç mL meyve suyu alır?", "How many mL does one box hold at most?", "Wie viele mL fasst eine Packung höchstens?"],
          ["{a} · {b} · {h} = {=a*b*h} cm³ = {=a*b*h} mL.", "{a} · {b} · {h} = {=a*b*h} cm³ = {=a*b*h} mL.", "{a} · {b} · {h} = {=a*b*h} cm³ = {=a*b*h} mL."]),
        num(2, "cm²", "2 * (a * b + a * h + b * h)", ["Bir kutu için kaç cm² karton kullanılır?", "How many cm² of card does one box use?", "Wie viel cm² Karton braucht eine Packung?"],
          ["2 · ({=a*b} + {=a*h} + {=b*h}) = {=2*(a*b+a*h+b*h)} cm².", "2 · ({=a*b} + {=a*h} + {=b*h}) = {=2*(a*b+a*h+b*h)} cm².", "2 · ({=a*b} + {=a*h} + {=b*h}) = {=2*(a*b+a*h+b*h)} cm²."]),
        num(2, "cm²", "m * a * n * b", ["Kolinin tabanı (kutular {a} cm'lik ayrıtları sıra boyunca) en az kaç cm²'dir?", "What is the smallest base area of the carton in cm² (boxes placed with the {a} cm edge along the rows)?", "Wie groß ist die Grundfläche der Kiste mindestens (die {a}-cm-Kante längs der Reihen)?"],
          ["{m} · {a} = {=m*a} cm ve {n} · {b} = {=n*b} cm; alan {=m*a*n*b} cm².", "{m} · {a} = {=m*a} cm and {n} · {b} = {=n*b} cm; area {=m*a*n*b} cm².", "{m} · {a} = {=m*a} cm und {n} · {b} = {=n*b} cm; Fläche {=m*a*n*b} cm²."]),
        metin(["Kutuların ölçüleri iki katına çıkarılırsa hacmin ve yüzey alanının nasıl değiştiğini açıklayınız.", "If every edge of a box is doubled, explain how volume and surface area change.", "Erkläre, wie sich Volumen und Oberfläche ändern, wenn alle Kanten verdoppelt werden."],
          ["Her ayrıt 2 katına çıkınca hacim 2 · 2 · 2 = 8 katına, her yüzün alanı 2 · 2 = 4 katına, dolayısıyla yüzey alanı 4 katına çıkar.", "Doubling each edge multiplies volume by 2 · 2 · 2 = 8 and every face area, hence the surface, by 2 · 2 = 4.", "Verdoppelte Kanten: Volumen mal 8, jede Fläche und damit die Oberfläche mal 4."],
          [["Hacmin 8 katına çıktığını söyler.", "Says volume × 8.", "Nennt Volumen mal 8."], ["Alanın 4 katına çıktığını söyler.", "Says area × 4.", "Nennt Fläche mal 4."], ["Çarpan sayısını ayrıt sayısıyla gerekçelendirir.", "Justifies with dimensions.", "Begründet mit den Dimensionen."]]),
      ] },
    // k2: akvaryum
    { vars: { a: { values: [40, 50, 60, 80] }, b: { values: [20, 30, 40] }, c: { values: [30, 40, 50] }, d: { values: [5, 10] } }, where: ["a > b"],
      text: gir("Üstü açık bir akvaryumun taban ayrıtları {a} cm ve {b} cm, yüksekliği {c} cm'dir. Akvaryuma üstten {d} cm boşluk kalacak biçimde su konuyor (şekil).",
        "An open aquarium has base edges {a} cm and {b} cm and height {c} cm. Water is filled leaving {d} cm free at the top (figure).",
        "Ein offenes Aquarium hat die Grundkanten {a} cm und {b} cm und die Höhe {c} cm. Es wird bis {d} cm unter den Rand gefüllt (Abbildung)."),
      parts: [
        num(2, "L", "a * b * (c - d) / 1000", ["Akvaryumda kaç litre su vardır?", "How many litres of water are in it?", "Wie viele Liter Wasser sind darin?"],
          ["{a} · {b} · {=c-d} = {=a*b*(c-d)} cm³ = {=a*b*(c-d)/1000} L.", "{a} · {b} · {=c-d} = {=a*b*(c-d)} cm³ = {=a*b*(c-d)/1000} L.", "{a} · {b} · {=c-d} = {=a*b*(c-d)} cm³ = {=a*b*(c-d)/1000} L."]),
        num(2, "cm²", "a * b + 2 * c * (a + b)", ["Akvaryum için kaç cm² cam gerekir?", "How many cm² of glass does it need?", "Wie viel cm² Glas braucht es?"],
          ["{=a*b} + 2 · {c} · {=a+b} = {=a*b+2*c*(a+b)} cm².", "{=a*b} + 2 · {c} · {=a+b} = {=a*b+2*c*(a+b)} cm².", "{=a*b} + 2 · {c} · {=a+b} = {=a*b+2*c*(a+b)} cm²."]),
        num(2, "cm²", "a * b + 2 * (c - d) * (a + b)", ["Suyun değdiği iç yüzeyin alanı kaç cm²'dir?", "What area in cm² of the inside is wetted?", "Wie viel cm² der Innenfläche sind benetzt?"],
          ["{=a*b} + 2 · {=c-d} · {=a+b} = {=a*b+2*(c-d)*(a+b)} cm².", "{=a*b} + 2 · {=c-d} · {=a+b} = {=a*b+2*(c-d)*(a+b)} cm².", "{=a*b} + 2 · {=c-d} · {=a+b} = {=a*b+2*(c-d)*(a+b)} cm²."]),
        metin(["Akvaryuma hacmi 1000 cm³ olan bir taş bırakılırsa suyun ne kadar yükseleceğini nasıl bulacağınızı açıklayınız (su taşmıyor).", "Explain how to find the rise in water level when a 1000 cm³ stone is dropped in (no overflow).", "Erkläre, wie man den Anstieg findet, wenn ein Stein von 1000 cm³ hineingelegt wird (ohne Überlauf)."],
          ["Taş kendi hacmi kadar, yani 1000 cm³ su yer değiştirir. Yükselme miktarı 1000 cm³'ün taban alanı {=a*b} cm²'ye bölünmesiyle bulunur.", "The stone displaces 1000 cm³. The rise is 1000 cm³ divided by the base area {=a*b} cm².", "Der Stein verdrängt 1000 cm³. Der Anstieg ist 1000 cm³ durch die Grundfläche {=a*b} cm²."],
          [["Yer değiştirmeyi söyler.", "Names displacement.", "Nennt die Verdrängung."], ["Taban alanına böleceğini söyler.", "Divides by base area.", "Teilt durch die Grundfläche."], ["Sayıları doğru yazar.", "Uses the right numbers.", "Setzt richtige Zahlen ein."]]),
      ] },
    // k3: su borusu
    { vars: { r: { min: 2, max: 6 }, k: { min: 1, max: 3 }, Lb: { values: [100, 150, 200, 300] }, t: { values: [4, 5, 6, 8] }, R: "r + k" }, where: [],
      text: gir("İç yarıçapı {r} cm, dış yarıçapı {R} cm ve uzunluğu {Lb} cm olan bir su borusu vardır (şekil). π yerine 3 alınız.",
        "A water pipe has inner radius {r} cm, outer radius {R} cm and length {Lb} cm (figure). Use π = 3.",
        "Ein Wasserrohr hat den Innenradius {r} cm, den Außenradius {R} cm und die Länge {Lb} cm (Abbildung). π = 3."),
      parts: [
        num(2, "L", "3 * r * r * Lb / 1000", ["Boru dolu iken kaç litre su alır?", "How many litres does the full pipe hold?", "Wie viele Liter fasst das volle Rohr?"],
          ["3 · {r}² · {Lb} = {=3*r*r*Lb} cm³ = {=3*r*r*Lb/1000} L.", "3 · {r}² · {Lb} = {=3*r*r*Lb} cm³ = {=3*r*r*Lb/1000} L.", "3 · {r}² · {Lb} = {=3*r*r*Lb} cm³ = {=3*r*r*Lb/1000} L."]),
        num(2, "cm³", "3 * (R * R - r * r) * Lb", ["Boru malzemesinin hacmi kaç cm³'tür?", "What is the volume of the pipe material in cm³?", "Wie groß ist das Materialvolumen in cm³?"],
          ["3 · ({R}² − {r}²) · {Lb} = {=3*(R*R-r*r)*Lb} cm³.", "3 · ({R}² − {r}²) · {Lb} = {=3*(R*R-r*r)*Lb} cm³.", "3 · ({R}² − {r}²) · {Lb} = {=3*(R*R-r*r)*Lb} cm³."]),
        num(2, "cm²", "6 * R * Lb", ["Borunun dış yanal yüzeyi boyanacaktır. Boyanacak alan kaç cm²'dir?", "The outer lateral surface is painted. What area in cm²?", "Die äußere Mantelfläche wird gestrichen. Wie groß ist sie in cm²?"],
          ["2 · 3 · {R} · {Lb} = {=6*R*Lb} cm².", "2 · 3 · {R} · {Lb} = {=6*R*Lb} cm².", "2 · 3 · {R} · {Lb} = {=6*R*Lb} cm²."]),
        metin(["Malzeme hacmini hesaplarken neden dış silindirden iç silindiri çıkardığınızı açıklayınız.", "Explain why you subtract the inner cylinder from the outer one.", "Erkläre, warum man den inneren vom äußeren Zylinder abzieht."],
          ["Borunun ortası boştur. Dış yarıçapla bulunan hacimde bu boşluk da vardır; iç silindirin hacmi çıkarılınca geriye yalnız malzeme kalır.", "The middle of the pipe is empty. The outer cylinder includes that space, so removing the inner volume leaves only material.", "Die Rohrmitte ist leer. Der Außenzylinder enthält diesen Raum; zieht man den inneren ab, bleibt das Material."],
          [["Ortadaki boşluğu belirtir.", "Names the hollow.", "Nennt den Hohlraum."], ["Dış hacmin boşluğu da içerdiğini söyler.", "Says outer volume includes it.", "Sagt, dass er mitzählt."], ["Kalanın malzeme olduğunu söyler.", "Says the rest is material.", "Sagt, der Rest ist Material."]]),
      ] },
    // k4: köşe kesilmiş kartondan kutu
    { vars: { a: { min: 14, max: 30 }, b: { min: 10, max: 22 }, c: { min: 2, max: 4 } }, where: ["a > b"],
      text: gir("Boyutları {a} cm ve {b} cm olan dikdörtgen kartonun köşelerinden kenarı {c} cm olan kareler kesilip çıkarılıyor; kenarlar katlanarak üstü açık bir kutu yapılıyor (şekil).",
        "Squares of side {c} cm are cut from the corners of a {a} cm by {b} cm card and the sides are folded up to make an open box (figure).",
        "Aus den Ecken eines Kartons von {a} cm × {b} cm werden Quadrate der Seite {c} cm geschnitten und die Seiten zu einer offenen Schachtel gefaltet (Abbildung)."),
      parts: [
        num(3, "cm³", "(a - 2 * c) * (b - 2 * c) * c", ["Kutunun hacmi kaç cm³'tür?", "What is the volume of the box in cm³?", "Wie groß ist das Volumen der Schachtel in cm³?"],
          ["Taban {=a-2*c} × {=b-2*c}, yükseklik {c}: {=(a-2*c)*(b-2*c)*c} cm³.", "Base {=a-2*c} × {=b-2*c}, height {c}: {=(a-2*c)*(b-2*c)*c} cm³.", "Boden {=a-2*c} × {=b-2*c}, Höhe {c}: {=(a-2*c)*(b-2*c)*c} cm³."]),
        num(2, "cm²", "a * b - 4 * c * c", ["Kutu için kullanılan kartonun alanı kaç cm²'dir?", "What area of card in cm² is used for the box?", "Wie viel cm² Karton enthält die Schachtel?"],
          ["{a} · {b} − 4 · {c}² = {=a*b-4*c*c} cm².", "{a} · {b} − 4 · {c}² = {=a*b-4*c*c} cm².", "{a} · {b} − 4 · {c}² = {=a*b-4*c*c} cm²."]),
        num(2, "%", "round(4000 * c * c / (a * b)) / 10", ["Kesilen parçalar kartonun alanının yüzde kaçıdır? (Ondalıklı ise tek basamağa yuvarlayınız.)", "What percentage of the card is cut away? (Round to one decimal.)", "Wie viel Prozent des Kartons werden abgeschnitten? (Auf eine Stelle runden.)"],
          ["{=4*c*c} · 100 : {=a*b} ≈ {=round(4000*c*c/(a*b))/10}.", "{=4*c*c} · 100 : {=a*b} ≈ {=round(4000*c*c/(a*b))/10}.", "{=4*c*c} · 100 : {=a*b} ≈ {=round(4000*c*c/(a*b))/10}."]),
        metin(["Kare kenarı büyüdükçe kutunun hacminin neden sürekli büyümediğini açıklayınız.", "Explain why the volume does not keep growing as the squares get larger.", "Erkläre, warum das Volumen mit größeren Quadraten nicht immer weiter wächst."],
          ["Kare kenarı büyüdükçe yükseklik artar ama taban ayrıtları (her iki yandan azaldığı için) küçülür. Taban küçüldükçe hacim bir noktadan sonra azalır; kenar {=b/2} cm'ye yaklaşınca taban kaybolur.", "A larger square raises the height but shrinks the base from both ends; past some point the volume falls, and near {=b/2} cm the base vanishes.", "Größere Quadrate erhöhen die Höhe, verkleinern aber den Boden von beiden Seiten; irgendwann sinkt das Volumen, bei {=b/2} cm verschwindet der Boden."],
          [["Yüksekliğin arttığını söyler.", "Says height grows.", "Nennt die wachsende Höhe."], ["Tabanın küçüldüğünü söyler.", "Says base shrinks.", "Nennt den schrumpfenden Boden."], ["Sınır durumunu belirtir.", "Names the limit.", "Nennt den Grenzfall."]]),
      ] },
    // k5: küpten küçük küpler
    { vars: { n: { min: 2, max: 5 }, k: { values: [2, 3, 4, 5, 6] }, s: "n * k" }, where: [],
      text: gir("Ayrıtı {s} cm olan bir tahta küp, ayrıtları {k} cm olan eş küçük küplere kesiliyor (şekil: her ayrıt {n} parçaya bölünmüştür).",
        "A wooden cube of edge {s} cm is cut into equal small cubes of edge {k} cm (figure: each edge is divided into {n} parts).",
        "Ein Holzwürfel der Kante {s} cm wird in gleiche Würfel der Kante {k} cm zersägt (Abbildung: jede Kante in {n} Teile geteilt)."),
      parts: [
        num(2, "", "n * n * n", ["Kaç küçük küp oluşur?", "How many small cubes are made?", "Wie viele kleine Würfel entstehen?"],
          ["({s} : {k})³ = {n}³ = {=n*n*n}.", "({s} : {k})³ = {n}³ = {=n*n*n}.", "({s} : {k})³ = {n}³ = {=n*n*n}."]),
        num(2, "cm²", "6 * k * k * n * n * n", ["Küçük küplerin yüzey alanları toplamı kaç cm²'dir?", "What is the total surface area of the small cubes in cm²?", "Wie groß ist die Gesamtoberfläche der kleinen Würfel in cm²?"],
          ["{=n*n*n} · 6 · {k}² = {=6*k*k*n*n*n} cm².", "{=n*n*n} · 6 · {k}² = {=6*k*k*n*n*n} cm².", "{=n*n*n} · 6 · {k}² = {=6*k*k*n*n*n} cm²."]),
        num(2, "cm²", "6 * k * k * n * n * n - 6 * s * s", ["Yüzey alanı toplamı büyük küpün yüzey alanına göre kaç cm² artmıştır?", "By how many cm² has the total surface grown compared with the big cube?", "Um wie viel cm² ist die Gesamtoberfläche gewachsen?"],
          ["{=6*k*k*n*n*n} − 6 · {s}² = {=6*k*k*n*n*n-6*s*s} cm².", "{=6*k*k*n*n*n} − 6 · {s}² = {=6*k*k*n*n*n-6*s*s} cm².", "{=6*k*k*n*n*n} − 6 · {s}² = {=6*k*k*n*n*n-6*s*s} cm²."]),
        metin(["Kesim yapılınca toplam hacim değişmezken yüzey alanının neden arttığını açıklayınız.", "Explain why the total surface grows while the total volume stays the same.", "Erkläre, warum die Oberfläche wächst, das Volumen aber gleich bleibt."],
          ["Kesim malzeme eklemez ya da azaltmaz, bu yüzden hacim korunur. Her kesim daha önce içeride olan iki yeni yüzü açığa çıkarır; yüzey alanı bu yüzden artar.", "Cutting adds or removes no material, so volume is unchanged. Each cut exposes two new faces that were inside, so area grows.", "Beim Sägen geht nichts verloren, das Volumen bleibt. Jeder Schnitt legt zwei neue Flächen frei, die Fläche wächst."],
          [["Hacmin korunduğunu söyler.", "States volume is conserved.", "Nennt Volumenerhaltung."], ["Yeni yüzlerin açığa çıktığını söyler.", "Names newly exposed faces.", "Nennt neue Flächen."], ["Her kesimin iki yüz açtığını belirtir.", "Says each cut exposes two faces.", "Sagt: je Schnitt zwei Flächen."]]),
      ] },
  ];
  add({ id: "yazili-mat-9-kati-tasarim", type: "yazili", topic: "mat-kati", level: 2, skills: ["model", "hesap", "gerekce"], ...TS[0], scenarios: [{}, ...TS.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 170); kutu3(f, s, 40, 150, v.a * 8, v.h * 6, v.b * 5, v.b * 4, "liq"); s.add(yaz(f, 40 + v.a * 4, 162, v.a + " cm"), yaz(f, 40 + v.a * 8 + v.b * 5 + 6, 150 - v.b * 2, v.b + " cm", { a: "start" }), yaz(f, 32, 150 - v.h * 3, v.h + " cm", { a: "end", size: 11 }));
      for (let i = 0; i < v.m; i++) for (let j = 0; j < v.n; j++) s.add(f.rect(190 + j * 22, 30 + i * 22, 20, 20, "obj"), f.circle(200 + j * 22, 40 + i * 22, 3, "dot")); s.add(yaz(f, 190 + v.n * 11, 16, L(f, "koli (üstten)", "carton (top view)", "Kiste (Draufsicht)"))); return s; },
    (v, f) => { const w = v.a * 2.4, h = v.c * 2.4, dx = v.b * 1.4, dy = v.b * 1.0, x = 46, y = 24 + h + dy, gap = v.d * 2.4, s = f.svg(320, y + 28);
      s.add(f.rect(x, y - h + gap, w, h - gap, "liq"), f.rect(x, y - h, w, h, "ln"), f.poly([[x, y - h], [x + dx, y - h - dy], [x + w + dx, y - h - dy], [x + w, y - h]], "ln"), f.poly([[x + w, y], [x + w + dx, y - dy], [x + w + dx, y - h - dy], [x + w, y - h]], "ln"), f.line(x, y - h + gap, x + w, y - h + gap, "ln"));
      s.add(yaz(f, x + w / 2, y + 14, v.a + " cm"), yaz(f, x + w + dx / 2 + 6, y - dy / 2 + 8, v.b + " cm", { a: "start" }), f.dimV(x - 14, y - h, y, v.c + " cm", true), yaz(f, x + w / 2, y - h + gap / 2, v.d + " cm", { size: 11 })); return s; },
    (v, f) => { const s = f.svg(320, 150), R = 46, r = (R * v.r) / v.R, cx = 66, cy = 70; s.add(f.circle(cx, cy, R, "obj"), f.circle(cx, cy, r, "liq"), f.line(cx, cy, cx + r, cy, "dash"), f.line(cx, cy, cx, cy - R, "dash"), yaz(f, cx, cy + R + 14, "r = " + v.r + " cm", { size: 11 }), yaz(f, cx, cy - R - 10, "R = " + v.R + " cm", { size: 11 }));
      s.add(f.rect(134, 44, 140, 52, "obj"), f.path("M274,44 A10,26 0 0 1 274,96 A10,26 0 0 1 274,44", "ln"), f.path("M134,44 A10,26 0 0 0 134,96", "ln"), f.dimH(134, 274, 112, v.Lb + " cm", true)); return s; },
    (v, f) => { const k = Math.min(8, 230 / v.a, 150 / v.b), w = v.a * k, h = v.b * k, c = v.c * k, x = 36, y = 16, s = f.svg(320, h + 60);
      s.add(f.rect(x, y, w, h, "obj")); [[x, y], [x + w - c, y], [x, y + h - c], [x + w - c, y + h - c]].forEach(([px, py]) => s.add(f.rect(px, py, c, c, "liq"), f.rect(px, py, c, c, "ln")));
      s.add(f.line(x + c, y, x + c, y + h, "dash"), f.line(x + w - c, y, x + w - c, y + h, "dash"), f.line(x, y + c, x + w, y + c, "dash"), f.line(x, y + h - c, x + w, y + h - c, "dash"), f.dimH(x, x + w, y + h + 14, v.a + " cm", true), f.dimV(x + w + 14, y, y + h, v.b + " cm"), yaz(f, x + c / 2, y - 8, v.c + " cm", { size: 11 })); return s; },
    (v, f) => { const e = 120, x = 66, y = 168, dx = 50, dy = 36, s = f.svg(320, 196); kutu3(f, s, x, y, e, e, dx, dy, "obj"); for (let i = 1; i < v.n; i++) { const t = i / v.n; s.add(f.line(x + t * e, y, x + t * e, y - e, "thin"), f.line(x + t * e, y - e, x + t * e + dx, y - e - dy, "thin"), f.line(x, y - t * e, x + e, y - t * e, "thin"), f.line(x + e, y - t * e, x + e + dx, y - t * e - dy, "thin"), f.line(x + t * dx, y - e - t * dy, x + e + t * dx, y - e - t * dy, "thin"), f.line(x + e + t * dx, y - t * dy, x + e + t * dx, y - e - t * dy, "thin")); }
      s.add(yaz(f, x + e / 2, y + 14, v.s + " cm")); return s; },
  ]);

  // ---------- 7) Olasılık yargıları ----------
  const OY = [
    // k1: yüzlerine sayılar yazılı zar (küp kartları)
    { vars: { ...FL, b: { min: 1, max: 4 }, c: { min: 2, max: 5 }, t: { min: 3, max: 8 }, n1: "b", n2: "b", n3: "b + c", n4: "b + c", n5: "b + c", n6: "b + 2 * c",
        P1: "if(s1 == 1, 1 / 3, 1 / 2)", ek: "b + c", V: "if(s3 == 1, (6 * b + 5 * c) / 6, (6 * b + 5 * c) / 6 + 1)" },
      where: ["(6 * b + 5 * c) % 6 != 0"],
      text: yg("Şekilde bir küpün altı yüzüne yazılan sayılar verilmiştir. Küp bir kez atılıyor.", "The figure shows the numbers on the six faces of a die. The die is rolled once.", "Die Abbildung zeigt die Zahlen auf den sechs Seiten eines Würfels. Er wird einmal geworfen."),
      statements: Y3(T("Üste gelen sayının {n1} olma olasılığı {=P1:k} olur.", "The probability of rolling {n1} is {=P1:k}.", "Die Wahrscheinlichkeit für {n1} ist {=P1:k}."), "s1 == 1",
        T("En büyük olasılıklı sayı {if:s2 == 1|{ek}|{n1}} olur.", "The most likely number is {if:s2 == 1|{ek}|{n1}}.", "Am wahrscheinlichsten ist {if:s2 == 1|{ek}|{n1}}."), "s2 == 1",
        T("Yüzlerdeki altı sayının aritmetik ortalaması {=V:k} sayısıdır.", "The mean of the six numbers is {=V:k}.", "Der Mittelwert der sechs Zahlen ist {=V:k}."), "s3 == 1"),
      steps: T(["Yüzler: {n1}, {n2}, {n3}, {n4}, {n5}, {n6}.", "{n1} iki yüzde (olasılık 1/3), {ek} üç yüzde (1/2) vardır.", "Sayıların toplamı {=6*b+5*c}; ortalama {=6*b+5*c}/6."],
        ["Faces: {n1}, {n2}, {n3}, {n4}, {n5}, {n6}.", "{n1} is on two faces (1/3), {ek} on three (1/2).", "The sum is {=6*b+5*c}; mean {=6*b+5*c}/6."],
        ["Seiten: {n1}, {n2}, {n3}, {n4}, {n5}, {n6}.", "{n1} steht auf zwei (1/3), {ek} auf drei Seiten (1/2).", "Summe {=6*b+5*c}; Mittel {=6*b+5*c}/6."]) },
    // k2: çark
    { vars: { ...FL, k: { min: 2, max: 5 }, m: { min: 3, max: 6 }, j: { min: 1, max: 4 }, n: "k + m + j", PK: "if(s1 == 1, k / n, (k + 1) / n)", PnY: "if(s3 == 1, (n - j) / n, j / n)" }, where: ["k != m", "n <= 12", "2 * j != n"],
      text: yg("Şekildeki çark eş dilimlere ayrılmıştır; dilimlerin her birinde K (kırmızı), M (mavi) ya da S (sarı) harfi yazılıdır. Çark bir kez çevriliyor.", "The spinner in the figure has equal sectors, each marked K (red), M (blue) or S (yellow). It is spun once.", "Das Glücksrad der Abbildung hat gleiche Sektoren mit K (rot), M (blau) oder S (gelb). Es wird einmal gedreht."),
      statements: Y3(T("K gelme olasılığı {=PK:k} olur.", "The probability of K is {=PK:k}.", "Die Wahrscheinlichkeit für K ist {=PK:k}."), "s1 == 1",
        T("{if:s2 == 1|M gelme olasılığı K gelme olasılığından farklıdır|M gelme olasılığı K gelme olasılığına eşittir}.", "{if:s2 == 1|The probability of M differs from that of K|The probabilities of M and K are equal}.", "{if:s2 == 1|Die Wahrscheinlichkeiten von M und K sind verschieden|M und K sind gleich wahrscheinlich}."), "s2 == 1",
        T("S gelmeme olasılığı {=PnY:k} olur.", "The probability of not getting S is {=PnY:k}.", "Die Wahrscheinlichkeit, nicht S zu erhalten, ist {=PnY:k}."), "s3 == 1"),
      steps: T(["K {k}, M {m}, S {j} dilim; toplam {n}.", "K olasılığı {k}/{n}; {k} ≠ {m} olduğundan M ile K farklıdır.", "S gelmeme olasılığı ({n} − {j})/{n}."], ["K {k}, M {m}, S {j} sectors, {n} in all.", "P(K) = {k}/{n}; {k} ≠ {m}, so M and K differ.", "P(not S) = ({n} − {j})/{n}."], ["K {k}, M {m}, S {j} Sektoren, zusammen {n}.", "P(K) = {k}/{n}; {k} ≠ {m}, also verschieden.", "P(nicht S) = ({n} − {j})/{n}."]) },
    // k3: iki zarın toplamı yerine torbadan art arda iki top
    { vars: { ...FL, r: { min: 2, max: 6 }, m: { min: 2, max: 6 }, n: "r + m", P2: "r * (r - 1) / (n * (n - 1))", PK: "if(s1 == 1, P2, (r / n) * (r / n))", PF: "if(s2 == 1, 2 * r * m / (n * (n - 1)), r * m / (n * (n - 1)))" }, where: ["r != m"],
      text: yg("Şekildeki torbada {r} kırmızı ve {m} mavi bilye vardır. Torbadan, geri atılmadan art arda iki bilye çekiliyor.", "The bag in the figure holds {r} red and {m} blue marbles. Two marbles are drawn one after another without replacement.", "Im Beutel der Abbildung sind {r} rote und {m} blaue Kugeln. Zwei Kugeln werden nacheinander ohne Zurücklegen gezogen."),
      statements: Y3(T("İkisinin de kırmızı olma olasılığı {=PK:k} olur.", "The probability that both are red is {=PK:k}.", "Die Wahrscheinlichkeit für zweimal Rot ist {=PK:k}."), "s1 == 1",
        T("Farklı renkte olma olasılığı {=PF:k} olur.", "The probability of different colours is {=PF:k}.", "Die Wahrscheinlichkeit für verschiedene Farben ist {=PF:k}."), "s2 == 1",
        T("İkinci bilyenin kırmızı olma olasılığı, ilkinin kırmızı olma olasılığına {if:s3 == 1|eşittir|eşit değildir}.", "The probability that the second is red {if:s3 == 1|equals|does not equal} that the first is red.", "Die Wahrscheinlichkeit für Rot beim zweiten Zug {if:s3 == 1|ist gleich|ist nicht gleich} der beim ersten."), "s3 == 1"),
      steps: T(["P(KK) = {r}/{n} · {=r-1}/{=n-1}.", "Farklı renk: 2 · {r} · {m}/({n} · {=n-1}).", "İlk çekiliş bilinmezse ikinci bilyenin kırmızı olma olasılığı da {r}/{n} olur."], ["P(RR) = {r}/{n} · {=r-1}/{=n-1}.", "Different colours: 2 · {r} · {m}/({n} · {=n-1}).", "Not knowing the first draw, P(second red) = {r}/{n} too."], ["P(RR) = {r}/{n} · {=r-1}/{=n-1}.", "Verschiedene: 2 · {r} · {m}/({n} · {=n-1}).", "Ohne Kenntnis des ersten Zugs ist auch P(zweite rot) = {r}/{n}."]) },
    // k4: deneysel sıklık tablosu
    { vars: { ...FL, a: { min: 8, max: 25 }, b: { min: 8, max: 25 }, c: { min: 8, max: 25 }, N: "a + b + c", PA: "if(s1 == 1, a / N, (a + 1) / N)", V: "if(s3 == 1, floor(N / 3), a)" },
      where: ["3 * a != N", "a != b", "b != c", "a != c", "floor(N / 3) != a"],
      text: yg("Üç eş dilimli bir çark (A, B, C) birkaç kez çevrilmiş, sonuçlar tabloda verilmiştir (şekil).", "A spinner with three equal sectors (A, B, C) was spun several times; the results are in the table (figure).", "Ein Rad mit drei gleichen Sektoren (A, B, C) wurde mehrfach gedreht; die Tabelle zeigt die Ergebnisse (Abbildung)."),
      statements: Y3(T("A gelmesinin deneysel olasılığı {=PA:k} olur.", "The experimental probability of A is {=PA:k}.", "Die experimentelle Wahrscheinlichkeit für A ist {=PA:k}."), "s1 == 1",
        T("A gelmesinin deneysel olasılığı teorik olasılığından {if:s2 == 1|farklıdır|farklı değildir}.", "The experimental probability of A {if:s2 == 1|differs|does not differ} from the theoretical one.", "Die experimentelle Wahrscheinlichkeit für A {if:s2 == 1|weicht ab|weicht nicht ab} von der theoretischen."), "s2 == 1",
        T("Teorik olasılığa göre bu kadar çevirişte A için beklenen sayının tam kısmı {V} olur.", "By the theoretical probability, the whole-number part of the expected count of A in this many spins is {V}.", "Nach der Theorie ist der ganzzahlige Teil der erwarteten Anzahl von A gleich {V}."), "s3 == 1"),
      steps: T(["Toplam {N} çeviriş; deneysel P(A) = {a}/{N}.", "Teorik P(A) = 1/3 ve 3 · {a} ≠ {N}.", "Beklenen sayı {N}/3; tam kısmı {=floor(N/3)}."], ["{N} spins; experimental P(A) = {a}/{N}.", "Theory: P(A) = 1/3 and 3 · {a} ≠ {N}.", "Expected {N}/3; whole part {=floor(N/3)}."], ["{N} Drehungen; experimentell P(A) = {a}/{N}.", "Theorie: 1/3 und 3 · {a} ≠ {N}.", "Erwartet {N}/3; ganzzahliger Teil {=floor(N/3)}."]) },
    // k5: iki yönlü tablo, koşulsuz olasılıklar
    { vars: { ...FL, a: { min: 24, max: 60, step: 3 }, b: { min: 2, max: 9 }, c: { min: 24, max: 60, step: 3 }, d: { min: 2, max: 9 }, N: "a + b + c + d", P1: "if(s1 == 1, a / N, a / (a + b))", P2: "if(s2 == 1, (a + b + c) / N, (a + b) / N)" },
      where: ["c + d != a + b", "a + c != b + d", "a != c", "b != d"],
      text: yg("Bir fabrikada iki makinenin ürettiği parçaların kalite kontrolü tabloda verilmiştir (şekil). Bu parçalardan biri rastgele seçiliyor.", "The table shows the quality check of the parts made by two machines (figure). One part is chosen at random.", "Die Tabelle zeigt die Kontrolle der Teile zweier Maschinen (Abbildung). Ein Teil wird zufällig ausgewählt."),
      statements: Y3(T("Seçilen parçanın 1. makineden ve sağlam olma olasılığı {=P1:k} olur.", "The probability that the part is from machine 1 and good is {=P1:k}.", "Die Wahrscheinlichkeit für „Maschine 1 und gut“ ist {=P1:k}."), "s1 == 1",
        T("1. makineden ya da sağlam olma olasılığı {=P2:k} olur.", "The probability of being from machine 1 or good is {=P2:k}.", "Die Wahrscheinlichkeit für „Maschine 1 oder gut“ ist {=P2:k}."), "s2 == 1",
        T("Hatalı olma olasılığı sağlam olma olasılığından {if:s3 == 1|{if:a + c < b + d|büyüktür|küçüktür}|{if:a + c < b + d|küçüktür|büyüktür}}.", "The probability of being faulty is {if:s3 == 1|{if:a + c < b + d|larger|smaller}|{if:a + c < b + d|smaller|larger}} than that of being good.", "Die Wahrscheinlichkeit für „defekt“ ist {if:s3 == 1|{if:a + c < b + d|größer|kleiner}|{if:a + c < b + d|kleiner|größer}} als für „gut“."), "s3 == 1"),
      steps: T(["Toplam {N} parça.", "1. makine ve sağlam {a}/{N}; 1. makine ya da sağlam ({a} + {b} + {c})/{N}.", "Sağlam {=a+c}, hatalı {=b+d} parça."], ["{N} parts in all.", "Machine 1 and good {a}/{N}; machine 1 or good ({a} + {b} + {c})/{N}.", "Good {=a+c}, faulty {=b+d}."], ["Zusammen {N} Teile.", "Maschine 1 und gut {a}/{N}; oder ({a} + {b} + {c})/{N}.", "Gut {=a+c}, defekt {=b+d}."]) },
  ];
  add({ id: "mat-9-olasilik-yargi-bes", topic: "mat-olasilik", level: 2, type: "statements", ...OY[0], scenarios: [{}, ...OY.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 80), l = [v.n3, v.n1, v.n6, v.n4, v.n2, v.n5]; l.forEach((n, i) => s.add(f.rect(14 + i * 50, 18, 42, 42, "obj", 6), f.text(35 + i * 50, 39, String(n), { cls: "b", size: 16 }))); return s; },
    (v, f) => { const s = f.svg(320, 190), cx = 160, cy = 95, r = 82, l = []; for (let i = 0; i < v.k; i++) l.push("K"); for (let i = 0; i < v.m; i++) l.push("M"); for (let i = 0; i < v.j; i++) l.push("S");
      const sira = l.map((_, i) => l[(i * (v.n % 5 === 0 ? 7 : 5)) % v.n]);
      s.add(f.circle(cx, cy, r, "obj")); sira.forEach((h, i) => { const a = (2 * Math.PI * i) / v.n, m = (2 * Math.PI * (i + 0.5)) / v.n; s.add(f.line(cx, cy, cx + r * Math.sin(a), cy - r * Math.cos(a), "ln"), f.text(cx + r * 0.66 * Math.sin(m), cy - r * 0.66 * Math.cos(m), h, { cls: "b" })); });
      s.add(f.dot(cx, cy, 4), f.arrow(cx + r + 34, cy, cx + r + 4, cy, "ln", 10)); return s; },
    (v, f) => { const s = f.svg(320, 150); s.add(f.path("M90,24 L74,128 Q74,142 90,142 L230,142 Q246,142 246,128 L230,24", "ln thick")); const l = []; for (let i = 0; i < v.n; i++) l.push(i < v.r); const sira = l.map((_, i) => l[(i * 7) % v.n]);
      sira.forEach((kirm, i) => { const x = 98 + (i % 6) * 25, y = 126 - Math.floor(i / 6) * 25; s.add(f.circle(x, y, 11, kirm ? "liq" : "obj"), f.text(x, y, kirm ? L(f, "K", "R", "R") : L(f, "M", "B", "B"), { size: 11 })); }); return s; },
    (v, f) => tablo(f, [[L(f, "sonuç", "result", "Ergebnis"), "A", "B", "C"], [L(f, "sıklık", "frequency", "Häufigkeit"), v.a, v.b, v.c]], [110, 60, 60, 60]),
    (v, f) => tablo(f, [["", L(f, "sağlam", "good", "gut"), L(f, "hatalı", "faulty", "defekt")], [L(f, "1. makine", "machine 1", "Maschine 1"), v.a, v.b], [L(f, "2. makine", "machine 2", "Maschine 2"), v.c, v.d]], [120, 80, 80]),
  ]);
})();
