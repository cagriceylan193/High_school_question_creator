// MATEMATİK · 9. sınıf (#306): katı cisimler (zor), kümeler (zor) ve küme yargıları.
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-kati-kume-alti.js kaba kuvvetle (birim küp sayma, küme tarama) yeniden hesaplar.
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
  const K = (vars, where, unit, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit, distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const br = (f, x, u) => f.n(x) + " " + u;
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const kurgulu = (o, k, figs) => add({ ...o, ...k[0], scenarios: [{}, ...k.slice(1)] }, figs);
  const tablo = (f, rows, w) => { const s = f.svg(320, 16 + rows.length * 28); s.add(f.table((320 - w.reduce((a, b) => a + b, 0)) / 2, 8, w, 28, rows)); return s; };
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const num = (points, unit, answer, text, solution, extra) => ({ kind: "number", points, unit, answer, text: T(...text), solution: T(...solution), partial: undefined, model: undefined, rubric: undefined, ...(extra || {}) });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: T(...text), solution: undefined, partial: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const kayit = (id, topic, level, SAHNE) => QB.add({ id, subject: "matematik", type: "yazili", grade: 9, level, topic, skills: ["model", "hesap", "gerekce"], parts: SAHNE[0].parts, scenarios: SAHNE });
  // ölçekli eğik prizma: ön yüz (x, taban y) g × h, derinlik d (piksel); su = sıvı yüksekliği
  const prizma = (f, s, x, y, g, h, d, su) => {
    const dx = 0.45 * d, dy = 0.32 * d;
    if (su > 0) s.add(f.rect(x, y - su, g, su, "liq"), f.poly([[x, y - su], [x + g, y - su], [x + g + dx, y - su - dy], [x + dx, y - su - dy]], "liq2"), f.poly([[x + g, y], [x + g + dx, y - dy], [x + g + dx, y - su - dy], [x + g, y - su]], "liq2"));
    s.add(f.rect(x, y - h, g, h, "ln"), f.polyline([[x, y - h], [x + dx, y - h - dy], [x + g + dx, y - h - dy], [x + g, y - h]], "ln"), f.polyline([[x + g + dx, y - h - dy], [x + g + dx, y - dy], [x + g, y]], "ln"),
      f.line(x, y, x + dx, y - dy, "dash"), f.line(x + dx, y - dy, x + g + dx, y - dy, "dash"), f.line(x + dx, y - dy, x + dx, y - h - dy, "dash"));
  };
  const cm = (f, v) => f.n(v) + " cm";

  // ---------- 1) Katı cisimler (zor) ----------
  const KZ = [
    // k1: kaptan kaba su aktarma
    K({ p: { min: 2, max: 5 }, q: { min: 1, max: 4 }, k: { min: 3, max: 10 }, w: { values: [10, 15, 20, 25] }, a: "10 * p", c: "10 * q", h: "(p + q) * k", x: "p * k", d1: "h / 2", d2: "q * k", d3: "h * p / q", d4: "h * p / (2 * q)" },
      ["p != q", "h <= 54", "h % 2 == 0", "(h * p) % (2 * q) == 0", "d3 <= 90"], "cm",
      T("Taban ayrıtları {a} cm ve {w} cm olan K kabında {h} cm yüksekliğinde su vardır. Taban ayrıtları {c} cm ve {w} cm olan M kabı boştur. İki kaptaki su yükseklikleri eşit oluncaya kadar K kabından M kabına su aktarılıyor (şekil). Ortak su yüksekliği kaç cm olur?", "Container K has base edges {a} cm and {w} cm and holds water {h} cm deep. Container M with base edges {c} cm and {w} cm is empty. Water is poured from K into M until both water depths are equal (figure). What is the common depth in cm?", "Gefäß K hat die Grundkanten {a} cm und {w} cm und enthält {h} cm hoch Wasser. Gefäß M mit den Grundkanten {c} cm und {w} cm ist leer. Wasser wird von K nach M gegossen, bis beide Wasserhöhen gleich sind (Abbildung). Wie hoch steht es dann in cm?"),
      T(["Su hacmi {a} · {w} · {h} = {=a*w*h} cm³ olur ve değişmez.", "Ortak yükseklik y ise ({a} + {c}) · {w} · y = {=a*w*h}.", "y = {=a*w*h} : {=(a+c)*w} = {x} cm."], ["The water volume {a} · {w} · {h} = {=a*w*h} cm³ stays the same.", "With common depth y: ({a} + {c}) · {w} · y = {=a*w*h}.", "y = {=a*w*h} : {=(a+c)*w} = {x} cm."], ["Das Wasservolumen {a} · {w} · {h} = {=a*w*h} cm³ bleibt gleich.", "Mit gemeinsamer Höhe y: ({a} + {c}) · {w} · y = {=a*w*h}.", "y = {=a*w*h} : {=(a+c)*w} = {x} cm."])),
    // k2: delinmiş kare prizma
    K({ a: { min: 6, max: 14 }, b: { min: 2, max: 9 }, H: { min: 8, max: 22 }, x: "4 * a * H + 4 * b * H + 2 * (a * a - b * b)", d1: "4 * a * H + 2 * (a * a - b * b)", d2: "4 * a * H + 4 * b * H + 2 * a * a", d3: "4 * a * H + 4 * b * H + a * a - b * b", d4: "4 * a * H + 2 * a * a" },
      ["b <= a - 3", "H >= a - 2", "H <= 2 * a"], "cm²",
      T("Taban kenarı {a} cm, yüksekliği {H} cm olan kare prizma biçimli bir tahta blok, ortasından taban kenarı {b} cm olan kare prizma biçiminde bir delikle boydan boya deliniyor (şekil). Deliğin iç yüzleri dahil bloğun bütün yüzeyi boyanacaktır. Boyanacak alan kaç cm²'dir?", "A wooden block is a square prism with base edge {a} cm and height {H} cm. A square hole with edge {b} cm is cut right through its middle (figure). All surfaces, including the inside of the hole, are painted. What is the painted area in cm²?", "Ein Holzblock ist ein quadratisches Prisma mit Grundkante {a} cm und Höhe {H} cm. Durch die Mitte wird ein quadratisches Loch mit Kante {b} cm ganz hindurch geschnitten (Abbildung). Alle Flächen, auch die Innenseiten, werden gestrichen. Wie groß ist die gestrichene Fläche in cm²?"),
      T(["Dış yan yüzler 4 · {a} · {H} = {=4*a*H}, deliğin iç yüzleri 4 · {b} · {H} = {=4*b*H} cm².", "İki taban: 2 · ({=a*a} − {=b*b}) = {=2*(a*a-b*b)} cm².", "Toplam {x} cm²."], ["Outer sides 4 · {a} · {H} = {=4*a*H}, inner sides 4 · {b} · {H} = {=4*b*H} cm².", "Two bases: 2 · ({=a*a} − {=b*b}) = {=2*(a*a-b*b)} cm².", "Total {x} cm²."], ["Außenflächen 4 · {a} · {H} = {=4*a*H}, Innenflächen 4 · {b} · {H} = {=4*b*H} cm².", "Zwei Grundflächen: 2 · ({=a*a} − {=b*b}) = {=2*(a*a-b*b)} cm².", "Zusammen {x} cm²."])),
    // k3: silindirden kare prizmaya
    K({ r: { min: 2, max: 6 }, h: { min: 8, max: 27 }, a: { min: 4, max: 12 }, H: { min: 14, max: 36 }, s: "3 * r * r * h / (a * a)", x: "H - s", d1: "s", d2: "H - h", d3: "H - s / 3", d4: "s / 3" },
      ["(r * r * h) % (a * a) == 0", "H - s >= 3", "s >= 6", "H > h + 2", "H <= 2 * h", "a != 2 * r"], "cm",
      T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan silindir biçimli kap meyve suyu ile tamamen doludur. Bu meyve suyunun hepsi, taban kenarı {a} cm ve yüksekliği {H} cm olan boş kare prizma biçimli kaba boşaltılıyor (şekil). Kare prizmada meyve suyu yüzeyinin üstünde kaç cm'lik boşluk kalır? (π yerine 3 alınız.)", "A cylinder with base radius {r} cm and height {h} cm is completely full of juice. All of it is poured into an empty square prism with base edge {a} cm and height {H} cm (figure). How many cm of empty space remain above the juice? (Use π = 3.)", "Ein Zylinder mit Grundradius {r} cm und Höhe {h} cm ist ganz mit Saft gefüllt. Der gesamte Saft wird in ein leeres quadratisches Prisma mit Grundkante {a} cm und Höhe {H} cm gegossen (Abbildung). Wie viele cm bleiben über dem Saft frei? (Rechne mit π = 3.)"),
      T(["Silindirin hacmi 3 · {r}² · {h} = {=3*r*r*h} cm³.", "Prizmada yükseklik {=3*r*r*h} : {=a*a} = {s} cm olur.", "Boşluk {H} − {s} = {x} cm."], ["Cylinder volume 3 · {r}² · {h} = {=3*r*r*h} cm³.", "Depth in the prism: {=3*r*r*h} : {=a*a} = {s} cm.", "Empty space {H} − {s} = {x} cm."], ["Zylindervolumen 3 · {r}² · {h} = {=3*r*r*h} cm³.", "Höhe im Prisma: {=3*r*r*h} : {=a*a} = {s} cm.", "Frei bleiben {H} − {s} = {x} cm."])),
    // k4: küplerden yapının boyanacak yüzeyi
    K({ h1: { min: 1, max: 4 }, h2: { min: 1, max: 4 }, h3: { min: 1, max: 4 }, h4: { min: 1, max: 4 }, h5: { min: 1, max: 4 }, h6: { min: 1, max: 4 }, e: { values: [2, 3] },
      dis: "h1 + h2 + h3 + h4 + h5 + h6 + h1 + h3 + h4 + h6", ic: "abs(h1 - h2) + abs(h2 - h3) + abs(h4 - h5) + abs(h5 - h6) + abs(h1 - h4) + abs(h2 - h5) + abs(h3 - h6)", S: "h1 + h2 + h3 + h4 + h5 + h6",
      x: "e * e * (6 + dis + ic)", d1: "e * e * (12 + dis + ic)", d2: "e * e * (6 + dis)", d3: "6 * e * e * S", d4: "e * e * e * S" },
      ["ic >= 3"], "cm²",
      T("Ayrıtı {e} cm olan eş küplerden yapılan bir yapının üstten görünümü ve her karedeki küp sayısı şekilde verilmiştir. Küpler birbirine yapıştırılmıştır; yapının tabana değen yüzü dışındaki bütün dış yüzeyi boyanacaktır. Boyanacak alan kaç cm²'dir?", "The figure gives the top view of a structure of equal cubes with edge {e} cm and the number of cubes on each square. The cubes are glued; every outer face except the bottom is painted. What is the painted area in cm²?", "Die Abbildung zeigt die Draufsicht eines Bauwerks aus gleichen Würfeln mit Kante {e} cm und die Würfelzahl je Feld. Die Würfel sind verklebt; alle Außenflächen außer der Unterseite werden gestrichen. Wie groß ist die gestrichene Fläche in cm²?"),
      T(["Üstten 6 kare yüz görünür.", "Dış kenarlardaki yan yüzler {dis}, basamaklardaki yan yüzler {ic} karedir.", "Alan {e}² · (6 + {dis} + {ic}) = {x} cm²."], ["6 square faces are seen from above.", "Side faces: {dis} on the outer edges and {ic} at the steps.", "Area {e}² · (6 + {dis} + {ic}) = {x} cm²."], ["Von oben sieht man 6 Quadrate.", "Seitenflächen: {dis} außen und {ic} an den Stufen.", "Fläche {e}² · (6 + {dis} + {ic}) = {x} cm²."])),
    // k5: akvaryuma küpler konunca doldurmak için gereken su
    K({ a: { values: [30, 40, 50, 60] }, b: { values: [20, 30, 40] }, H: { values: [30, 35, 40, 50] }, h: { values: [10, 15, 20, 25] }, n: { min: 2, max: 6 },
      x: "a * b * (H - h) / 1000 - n", d1: "a * b * (H - h) / 1000", d2: "a * b * (H - h) / 1000 + n", d3: "a * b * H / 1000 - n", d4: "a * b * h / 1000 - n" },
      ["H > h + 5", "(a * b * (H - h)) % 1000 == 0", "(a * b * h) % 1000 == 0", "(a * b * H) % 1000 == 0"], "L",
      T("Taban ayrıtları {a} cm ve {b} cm, yüksekliği {H} cm olan akvaryumda {h} cm yüksekliğinde su vardır. Akvaryuma ayrıtı 10 cm olan {n} tane dolu küp tamamen suya batacak biçimde yerleştiriliyor (şekil). Akvaryumun ağzına kadar dolması için kaç litre daha su gerekir? (1 L = 1000 cm³)", "An aquarium with base edges {a} cm and {b} cm and height {H} cm contains water {h} cm deep. {n} solid cubes with edge 10 cm are placed in it, fully submerged (figure). How many more litres of water fill it to the brim? (1 L = 1000 cm³)", "Ein Aquarium mit den Grundkanten {a} cm und {b} cm und der Höhe {H} cm enthält {h} cm hoch Wasser. {n} massive Würfel mit Kante 10 cm werden ganz untergetaucht hineingelegt (Abbildung). Wie viele Liter Wasser fehlen noch bis zum Rand? (1 L = 1000 cm³)"),
      T(["Boş kısım {a} · {b} · ({H} − {h}) = {=a*b*(H-h)} cm³ = {d1} L.", "Küpler {n} · 1000 cm³ = {n} L yer kaplar ve boşluğu bu kadar azaltır.", "Gereken su {d1} − {n} = {x} L."], ["Empty part {a} · {b} · ({H} − {h}) = {=a*b*(H-h)} cm³ = {d1} L.", "The cubes take {n} · 1000 cm³ = {n} L of that space.", "Water needed {d1} − {n} = {x} L."], ["Freier Teil {a} · {b} · ({H} − {h}) = {=a*b*(H-h)} cm³ = {d1} L.", "Die Würfel nehmen {n} L davon ein.", "Nötig sind {d1} − {n} = {x} L."])),
  ];
  kurgulu({ id: "mat-9-kati-zor-alti", topic: "mat-kati", level: 3 }, KZ, [
    (v, f) => { const k = Math.min(100 / v.a, 100 / v.c, 2.4, 96 / v.h), H = Math.max(v.h + 6, 20), s = f.svg(320, 210), y = 160, d = Math.min(v.w * k, 40);
      [[66, v.a, v.h, "K"], [210, v.c, 0, "M"]].forEach(([x, g, su, n]) => { prizma(f, s, x, y, g * k, H * k, d, su * k); s.add(f.dimH(x, x + g * k, y + 12, cm(f, g), true), yaz(f, x + g * k / 2, y - H * k - d * 0.32 - 10, n, { cls: "b" })); });
      s.add(f.dimV(58, y - v.h * k, y, cm(f, v.h), true), yaz(f, 160, 196, L(f, "derinlik: ", "depth: ", "Tiefe: ") + cm(f, v.w), { size: 11 })); return s; },
    (v, f) => { const k = Math.min(120 / v.a, 130 / v.H), a = v.a * k, H = v.H * k, b = v.b * k, x = 96, y = 40 + H + 0.32 * a, s = f.svg(320, y + 34); const dx = 0.45 * a, dy = 0.32 * a;
      prizma(f, s, x, y, a, H, a, 0); const q = (u, w) => [x + u * a + w * dx, y - H - w * dy], e = (1 - b / a) / 2;
      s.add(f.poly([q(e, e), q(1 - e, e), q(1 - e, 1 - e), q(e, 1 - e)], "obj"), f.dimH(x, x + a, y + 12, cm(f, v.a), true), f.dimV(x - 10, y - H, y, cm(f, v.H), true), yaz(f, x + a + dx + 14, y - H - dy - 4, L(f, "delik: ", "hole: ", "Loch: ") + cm(f, v.b), { a: "start", size: 11 })); return s; },
    (v, f) => { const k = Math.min(150 / v.H, 70 / Math.max(2 * v.r, v.a)), y = 20 + v.H * k + 14, s = f.svg(320, y + 34), cx = 84, r = v.r * k, h = v.h * k;
      s.add(f.rect(cx - r, y - h, 2 * r, h, "liq"), f.path(`M${cx - r},${y - h} V${y} A${r},${r * 0.3} 0 0 0 ${cx + r},${y} V${y - h}`, "ln"), f.path(`M${cx - r},${y - h} a${r},${r * 0.3} 0 1 0 ${2 * r},0 a${r},${r * 0.3} 0 1 0 ${-2 * r},0`, "ln"));
      s.add(f.dimV(cx - r - 10, y - h, y, cm(f, v.h), true), yaz(f, cx, y + 26, "r = " + cm(f, v.r), { size: 11 }));
      const x = 190, a = v.a * k; prizma(f, s, x, y, a, v.H * k, a * 0.7, 0); s.add(f.dimV(x + a * 1.32 + 10, y - v.H * k, y, cm(f, v.H), false), f.dimH(x, x + a, y + 14, cm(f, v.a), true)); return s; },
    (v, f) => { const s = f.svg(320, 148), c = 52, x0 = 82, y0 = 14; [[v.h1, v.h2, v.h3], [v.h4, v.h5, v.h6]].forEach((r, i) => r.forEach((n, j) => s.add(f.rect(x0 + j * c, y0 + i * c, c, c, "obj"), f.text(x0 + j * c + c / 2, y0 + i * c + c / 2, String(n), { size: 16, cls: "b" })))); s.add(yaz(f, 160, 134, L(f, "karedeki sayı: üst üste küp sayısı", "number: cubes stacked on the square", "Zahl: Würfel übereinander"), { size: 11 })); return s; },
    (v, f) => { const k = Math.min(116 / v.a, 100 / v.H), x = 54, y = 20 + v.H * k + v.b * k * 0.32, s = f.svg(320, y + 34), g = v.a * k;
      prizma(f, s, x, y, g, v.H * k, v.b * k, v.h * k); s.add(f.dimH(x, x + g, y + 12, cm(f, v.a), true), f.dimV(x - 8, y - v.h * k, y, cm(f, v.h), true), yaz(f, x + g + v.b * k * 0.45 + 6, y - v.H * k - v.b * k * 0.32 + 8, "H = " + cm(f, v.H), { a: "start", size: 11 }), yaz(f, x + g + v.b * k * 0.45 + 6, y - v.H * k - v.b * k * 0.32 + 25, "b = " + cm(f, v.b), { a: "start", size: 11 }));
      const e = 10 * k; for (let i = 0; i < v.n; i++) s.add(f.rect(222 + (i % 3) * (e + 6), y - e - Math.floor(i / 3) * (e + 6), e, e, "obj")); s.add(yaz(f, 222 + 1.5 * e + 6, y + 14, L(f, "küpler", "cubes", "Würfel"), { size: 11 })); return s; },
  ]);

  // ---------- Venn yardımcıları ----------
  const venn3 = (f, s, ad, b) => {
    s.add(f.circle(122, 84, 62, "ln"), f.circle(198, 84, 62, "ln"), f.circle(160, 144, 62, "ln"), f.text(58, 30, ad[0], { cls: "b" }), f.text(262, 30, ad[1], { cls: "b" }), f.text(236, 190, ad[2], { cls: "b" }));
    const P = [[90, 70], [230, 70], [160, 180], [160, 62], [119, 124], [201, 124], [160, 104]];
    b.forEach((t, i) => { if (t !== "") s.add(f.text(P[i][0], P[i][1], String(t))); });
  };
  const venn2 = (f, s, y, ad, b) => { s.add(f.circle(126, y, 60, "ln"), f.circle(194, y, 60, "ln"), f.text(66, y - 52, ad[0], { cls: "b" }), f.text(254, y - 52, ad[1], { cls: "b" })); [96, 160, 224].forEach((x, i) => { if (b[i] !== "") s.add(f.text(x, y, String(b[i]))); }); };
  const kartlar = (f, s, y, liste, ad) => { const n = liste.length, w = Math.min(34, 270 / n), x0 = 160 - (n * w) / 2 + (ad ? 14 : 0); if (ad) s.add(f.text(x0 - 20, y + 16, ad, { cls: "b" })); liste.forEach((t, i) => s.add(f.rect(x0 + i * w, y, w - 4, 32, "obj", 4), f.text(x0 + i * w + w / 2 - 2, y + 16, String(t), { size: 12 }))); };

  // ---------- 2) Kümeler (zor) ----------
  const KU = [
    // k1: üç küme, bilinmeyen bölge
    K({ a: { min: 3, max: 10 }, b: { min: 2, max: 10 }, c: { min: 6, max: 14 }, dd: { min: 2, max: 7 }, e: { min: 3, max: 9 }, g: { min: 1, max: 5 }, y: "c + e - a", x: "a + b + y + dd + e + g", d1: "a + b + y + dd + e", d2: "a + b + 2 * y + dd + e + 2 * g", d3: "a + b + c + y + dd + e + g", d4: "y" },
      ["y >= 2", "y <= 14"], "",
      T("Bir kültür merkezindeki A, B ve C atölyelerine kayıtlı öğrencilerin Venn şeması verilmiştir; yalnız A ile B atölyelerine birlikte kayıtlı olanların sayısı y ile gösterilmiştir. A atölyesine kayıtlı öğrenci sayısı, C atölyesine kayıtlı öğrenci sayısına eşit olduğuna göre s(A ∪ B) kaçtır?", "The Venn diagram shows the students in workshops A, B and C of a culture centre; y is the number enrolled in A and B only. Workshop A has as many students as workshop C. What is n(A ∪ B)?", "Das Venn-Diagramm zeigt die Kinder in den Werkstätten A, B und C; y ist die Anzahl derer, die nur in A und B sind. Werkstatt A hat gleich viele Teilnehmende wie C. Wie groß ist |A ∪ B|?"),
      T(["s(A) = {a} + y + {dd} + {g} ve s(C) = {c} + {dd} + {e} + {g}.", "s(A) = s(C) olduğundan y = {c} + {e} − {a} = {y}.", "s(A ∪ B) = {a} + {b} + {y} + {dd} + {e} + {g} = {x}."], ["n(A) = {a} + y + {dd} + {g} and n(C) = {c} + {dd} + {e} + {g}.", "n(A) = n(C) gives y = {c} + {e} − {a} = {y}.", "n(A ∪ B) = {a} + {b} + {y} + {dd} + {e} + {g} = {x}."], ["|A| = {a} + y + {dd} + {g}, |C| = {c} + {dd} + {e} + {g}.", "|A| = |C| liefert y = {c} + {e} − {a} = {y}.", "|A ∪ B| = {a} + {b} + {y} + {dd} + {e} + {g} = {x}."])),
    // k2: üçüne birden en çok
    K({ N: { min: 30, max: 45 }, a: { min: 16, max: 28 }, b: { min: 16, max: 28 }, c: { min: 16, max: 28 }, S: "a + b + c", x: "floor((S - N) / 2)", d1: "S - N", d2: "floor((S - N) / 3)", d3: "min(a, min(b, c))", d4: "N - max(a, max(b, c))" },
      ["S - N >= 6", "x < min(a, min(b, c))", "a != b", "b != c", "a != c"], "",
      T("{N} kişilik bir grupta herkes satranç, müzik ve resim kulüplerinden en az birine üyedir. Bu kulüplerin üye sayıları şekildeki tabloda verilmiştir. Üç kulübe birden üye olanların sayısı en çok kaç olabilir?", "Each of {N} people belongs to at least one of the chess, music and art clubs. The table shows the club sizes. What is the largest possible number of people in all three clubs?", "Jede der {N} Personen ist in mindestens einem der Klubs Schach, Musik und Kunst. Die Tabelle zeigt die Mitgliederzahlen. Wie viele können höchstens in allen drei Klubs sein?"),
      T(["Üyelikler toplamı {a} + {b} + {c} = {S}; kişi sayısından {=S-N} fazladır.", "Üç kulübe üye her kişi bu fazlalığa 2 katkı yapar.", "En çok {=S-N} : 2 bölümünün tam kısmı olan {x} kişi olur."], ["Memberships total {S}, which exceeds the number of people by {=S-N}.", "Each person in all three clubs adds 2 to the excess.", "At most the whole part of {=S-N} : 2, which is {x}."], ["Mitgliedschaften insgesamt {S}, das sind {=S-N} mehr als Personen.", "Wer in allen drei ist, erhöht den Überschuss um 2.", "Höchstens der ganze Teil von {=S-N} : 2, also {x}."])),
    // k3: A ⊂ C ⊂ B
    K({ d: { values: [2, 3, 4] }, m: { min: 5, max: 12 }, k: "floor(m / d)", n: "m - k", x: "pow(2, n) - 2", d1: "pow(2, n)", d2: "pow(2, n) - 1", d3: "pow(2, k) - 2", d4: "n" },
      ["n >= 3", "n <= 6", "k >= 2"], "",
      T("B kümesinin elemanları şekildeki kartlarda yazılıdır. A kümesi, B kümesinin {d} ile tam bölünen elemanlarından oluşuyor. A ⊂ C ⊂ B koşulunu sağlayan, A ve B kümelerinden farklı kaç C kümesi vardır?", "The elements of set B are on the cards. Set A consists of the elements of B divisible by {d}. How many sets C, different from A and B, satisfy A ⊂ C ⊂ B?", "Die Elemente der Menge B stehen auf den Karten. A enthält die durch {d} teilbaren Elemente von B. Wie viele Mengen C mit A ⊂ C ⊂ B, verschieden von A und B, gibt es?"),
      T(["A kümesinde {k} eleman, B − A kümesinde {n} eleman vardır.", "C, A kümesine B − A elemanlarından bazıları eklenerek oluşur: 2 üzeri {n} = {=pow(2,n)} küme.", "A ve B çıkarılırsa {x} küme kalır."], ["A has {k} elements, B − A has {n}.", "C is A plus some elements of B − A: 2 to the power {n} = {=pow(2,n)} sets.", "Removing A and B leaves {x}."], ["A hat {k} Elemente, B − A hat {n}.", "C ist A plus einige Elemente aus B − A: 2 hoch {n} = {=pow(2,n)} Mengen.", "Ohne A und B bleiben {x}."])),
    // k4: kartezyen çarpım eleman denklemi
    K({ p: { min: 3, max: 6 }, b: { min: 4, max: 9 }, t: { min: 1, max: 3 }, x: { min: 3, max: 10 }, N: "p * (b + x - t)", d1: "x - t", d2: "b + x - 2 * t", d3: "b + x - t", d4: "x - 2 * t" },
      ["x > 2 * t", "b > t + 1"], "",
      T("A kümesinin elemanları kartlarda yazılıdır. B ve C kümeleri Venn şemasındaki gibidir: s(B) = {b} ve s(B ∩ C) = {t}. s(A × (B ∪ C)) = {N} olduğuna göre s(C) kaçtır?", "The elements of A are on the cards. Sets B and C are as in the Venn diagram: n(B) = {b} and n(B ∩ C) = {t}. If n(A × (B ∪ C)) = {N}, what is n(C)?", "Die Elemente von A stehen auf den Karten. B und C sind wie im Venn-Diagramm: |B| = {b}, |B ∩ C| = {t}. Wenn |A × (B ∪ C)| = {N}, wie groß ist |C|?"),
      T(["s(A) = {p} olduğundan s(B ∪ C) = {N} : {p} = {d3}.", "s(B ∪ C) = s(B) + s(C) − s(B ∩ C).", "s(C) = {d3} − {b} + {t} = {x}."], ["n(A) = {p}, so n(B ∪ C) = {N} : {p} = {d3}.", "n(B ∪ C) = n(B) + n(C) − n(B ∩ C).", "n(C) = {d3} − {b} + {t} = {x}."], ["|A| = {p}, also |B ∪ C| = {N} : {p} = {d3}.", "|B ∪ C| = |B| + |C| − |B ∩ C|.", "|C| = {d3} − {b} + {t} = {x}."])),
    // k5: aralık kesişimi parametresi
    K({ c: { min: 6, max: 12 }, w: { min: 5, max: 10 }, G: { min: 4, max: 8 }, k: { min: 2, max: 5 }, e: "c + w", m: "c + k - 1 - G", x: "e - m + 1", d1: "e - m", d2: "G + 1 + w + 1", d3: "G + 1 + w + 1 - 2 * k", d4: "w + 1" },
      ["k <= G - 1", "m >= 1"], "",
      T("m bir tam sayı olmak üzere A = [m, m + {G}] ve B = [{c}, {e}] aralıkları veriliyor; m &lt; {c} olduğu biliniyor (şekil). A ∩ B kümesinde {k} tam sayı olduğuna göre A ∪ B kümesinde kaç tam sayı vardır?", "Let m be an integer, A = [m, m + {G}] and B = [{c}, {e}], with m &lt; {c} (figure). If A ∩ B contains {k} integers, how many integers does A ∪ B contain?", "Sei m eine ganze Zahl, A = [m, m + {G}] und B = [{c}, {e}], wobei m &lt; {c} (Abbildung). Enthält A ∩ B genau {k} ganze Zahlen, wie viele enthält A ∪ B?"),
      T(["A ∩ B = [{c}, m + {G}] olur; {k} tam sayı için m + {G} = {=c+k-1}.", "m = {m}.", "A ∪ B = [{m}, {e}] aralığında {e} − {m} + 1 = {x} tam sayı vardır."], ["A ∩ B = [{c}, m + {G}]; {k} integers means m + {G} = {=c+k-1}.", "m = {m}.", "A ∪ B = [{m}, {e}] has {e} − {m} + 1 = {x} integers."], ["A ∩ B = [{c}, m + {G}]; {k} ganze Zahlen heißt m + {G} = {=c+k-1}.", "m = {m}.", "A ∪ B = [{m}, {e}] enthält {e} − {m} + 1 = {x} ganze Zahlen."])),
  ];
  kurgulu({ id: "mat-9-kume-zor-alti", topic: "mat-kumeler", level: 3 }, KU, [
    (v, f) => { const s = f.svg(320, 216); venn3(f, s, ["A", "B", "C"], [v.a, v.b, v.c, "y", v.dd, v.e, v.g]); return s; },
    (v, f) => tablo(f, [[L(f, "kulüp", "club", "Klub"), L(f, "satranç", "chess", "Schach"), L(f, "müzik", "music", "Musik"), L(f, "resim", "art", "Kunst")], [L(f, "üye", "members", "Mitglieder"), v.a, v.b, v.c]], [90, 70, 70, 70]),
    (v, f) => { const s = f.svg(320, 56); kartlar(f, s, 12, Array.from({ length: v.m }, (_, i) => i + 1), "B"); return s; },
    (v, f) => { const s = f.svg(320, 200); kartlar(f, s, 8, Array.from({ length: v.p }, (_, i) => i + 1), "A"); venn2(f, s, 124, ["B", "C"], ["", v.t, ""]); s.add(f.text(160, 190, "s(B ∩ C) = " + v.t, { size: 12 })); return s; },
    (v, f) => { const s = f.svg(320, 124), lo = 0, hi = v.e + 2, X = (t) => 20 + ((t - lo) / (hi - lo)) * 280; s.add(f.arrow(10, 92, 312, 92, "ln", 7));
      for (let i = 0; i <= hi - 1; i++) s.add(f.line(X(i), 89, X(i), 95, "thin"));
      s.add(f.line(X(v.c), 72, X(v.e), 72, "ln thick"), f.circle(X(v.c), 72, 4, "dot"), f.circle(X(v.e), 72, 4, "dot"), f.line(X(v.c), 72, X(v.c), 92, "dash"), f.line(X(v.e), 72, X(v.e), 92, "dash"), yaz(f, (X(v.c) + X(v.e)) / 2, 58, "B"), f.text(X(v.c), 108, String(v.c), { size: 12 }), f.text(X(v.e), 108, String(v.e), { size: 12 }));
      const g = X(v.G) - X(0); s.add(f.line(24, 30, 24 + g, 30, "ln thick"), f.circle(24, 30, 4, "dot"), f.circle(24 + g, 30, 4, "dot"), yaz(f, 24 + g / 2, 14, "A: " + L(f, "boy ", "length ", "Länge ") + v.G), yaz(f, 32 + g, 30, L(f, "(konumu verilmiyor)", "(position not given)", "(Lage nicht gegeben)"), { a: "start", size: 11 })); return s; },
  ]);

  // ---------- 3) Küme yargıları ----------
  const KY = [
    // k1: üç küme Venn
    { vars: { ...FL, a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, c: { min: 2, max: 9 }, ab: { min: 1, max: 6 }, ac: { min: 1, max: 6 }, bc: { min: 1, max: 6 }, g: { min: 1, max: 4 }, o: { min: 2, max: 8 },
        At: "b + c + bc + o", N: "if(s1 == 1, At, At - o)", tek: "a + b + c", cok: "ab + ac + bc + g", q: "if(s2 == 1, 1, 0) * if(tek > cok, 1, 0) + if(s2 == 0, 1, 0) * if(tek > cok, 0, 1)", M: "if(s3 == 1, ab, ab + g)" }, where: ["tek != cok"],
      text: yg("Venn şemasında E evrensel kümesindeki A, B ve C kümelerinin bölgelerinde bulunan eleman sayıları verilmiştir.", "The Venn diagram gives the number of elements in each region for sets A, B and C in the universal set E.", "Das Venn-Diagramm gibt die Elementanzahlen der Bereiche für A, B, C in der Grundmenge E an."),
      statements: Y3(T("s(A′) = {N} olur.", "n(A′) = {N}.", "|A′| = {N}."), "s1 == 1",
        T("Yalnız bir kümede bulunan elemanlar, en az iki kümede bulunanlardan {if:q == 1|daha çoktur|daha çok değildir}.", "The elements in exactly one set are {if:q == 1||not }more than those in at least two sets.", "Die Elemente in genau einer Menge sind {if:q == 1||nicht }mehr als die in mindestens zwei Mengen."), "s2 == 1",
        T("s((A ∩ B) − C) = {M} olur.", "n((A ∩ B) − C) = {M}.", "|(A ∩ B) − C| = {M}."), "s3 == 1"),
      steps: T(["A′, A dışındaki bölgelerdir: {b} + {c} + {bc} + {o} = {At}.", "Yalnız bir kümede {tek}, en az iki kümede {cok} eleman vardır.", "(A ∩ B) − C bölgesinde {ab} eleman vardır."], ["A′ is everything outside A: {b} + {c} + {bc} + {o} = {At}.", "Exactly one set: {tek}; at least two sets: {cok}.", "(A ∩ B) − C holds {ab} elements."], ["A′ ist alles außerhalb von A: {b} + {c} + {bc} + {o} = {At}.", "Genau eine Menge: {tek}; mindestens zwei: {cok}.", "(A ∩ B) − C enthält {ab} Elemente."]) },
    // k2: kapalı aralıkta tümleyen
    { vars: { ...FL, n: { min: 8, max: 14 }, p: { min: 1, max: 5 }, G: { min: 2, max: 6 }, q: "p + G", say: "n + 1 - G", N: "if(s2 == 1, say, say + 1)" }, where: ["q <= n - 2"],
      text: yg("Evrensel küme E = [0, {n}] aralığıdır ve A = ({p}, {q}] aralığı şekilde gösterilmiştir. A′ kümesi A kümesinin E kümesine göre tümleyenidir.", "The universal set is E = [0, {n}] and the figure shows A = ({p}, {q}]. A′ is the complement of A in E.", "Grundmenge ist E = [0, {n}], die Abbildung zeigt A = ({p}, {q}]. A′ ist das Komplement von A in E."),
      statements: Y3(T("A′ = {if:s1 == 1|[0, {p}] ∪ ({q}, {n}]|[0, {p}) ∪ [{q}, {n}]} olur.", "A′ = {if:s1 == 1|[0, {p}] ∪ ({q}, {n}]|[0, {p}) ∪ [{q}, {n}]}.", "A′ = {if:s1 == 1|[0, {p}] ∪ ({q}, {n}]|[0, {p}) ∪ [{q}, {n}]}."), "s1 == 1",
        T("A′ kümesinde {N} tam sayı vardır.", "A′ contains {N} integers.", "A′ enthält {N} ganze Zahlen."), "s2 == 1",
        T("{q} sayısı {if:s3 == 1|A|A′} kümesinin elemanıdır.", "The number {q} belongs to {if:s3 == 1|A|A′}.", "Die Zahl {q} gehört zu {if:s3 == 1|A|A′}."), "s3 == 1"),
      steps: T(["A′ = [0, {p}] ∪ ({q}, {n}]: {p} dahil, {q} dahil değildir.", "Tam sayılar 0 ile {p} arası {=p+1} tane, {=q+1} ile {n} arası {=n-q} tane: toplam {say}.", "{q} sayısı A aralığının sağ kapalı ucudur."], ["A′ = [0, {p}] ∪ ({q}, {n}]: {p} included, {q} not.", "Integers: {=p+1} from 0 to {p} and {=n-q} from {=q+1} to {n}: {say}.", "{q} is the closed right end of A."], ["A′ = [0, {p}] ∪ ({q}, {n}]: {p} gehört dazu, {q} nicht.", "Ganze Zahlen: {=p+1} von 0 bis {p} und {=n-q} von {=q+1} bis {n}: {say}.", "{q} ist das geschlossene rechte Ende von A."]) },
    // k3: kartezyen grafiği
    { vars: { ...FL, m: { min: 3, max: 5 }, k: { min: 1, max: 3 }, n: { min: 2, max: 4 }, son: "k + n", ilk: "k + 1", t: "min(m, son) - k", N: "if(s1 == 1, m * n, m + n)", P: "if(s2 == 1, son, 1)", Q: "if(s2 == 1, 1, son)", M: "if(s3 == 1, t * t, t)" }, where: ["t >= 2", "m * n != m + n", "son <= 6"],
      text: yg("Şekilde birinci bileşeni A, ikinci bileşeni B kümesinden alınan A × B kümesinin noktaları işaretlenmiştir (yatay eksen birinci bileşendir).", "The figure marks the points of A × B; the horizontal axis is the first component.", "Die Abbildung zeigt die Punkte von A × B; die waagerechte Achse ist die erste Komponente."),
      statements: Y3(T("s(A × B) = {N} olur.", "n(A × B) = {N}.", "|A × B| = {N}."), "s1 == 1",
        T("({P}, {Q}) ikilisi B × A kümesinin elemanıdır.", "The pair ({P}, {Q}) belongs to B × A.", "Das Paar ({P}, {Q}) gehört zu B × A."), "s2 == 1",
        T("(A × B) ∩ (B × A) kümesi {M} elemanlıdır.", "(A × B) ∩ (B × A) has {M} elements.", "(A × B) ∩ (B × A) hat {M} Elemente."), "s3 == 1"),
      steps: T(["A = &#123;1, …, {m}&#125;, B = &#123;{ilk}, …, {son}&#125;: s(A × B) = {m} · {n} = {=m*n}.", "B × A kümesinde birinci bileşen B kümesindendir; ({son}, 1) bu koşulu sağlar, (1, {son}) sağlamaz.", "A ∩ B kümesinde {t} eleman vardır; kesişimde {t}² = {=t*t} ikili bulunur."], ["A = &#123;1, …, {m}&#125;, B = &#123;{ilk}, …, {son}&#125;: n(A × B) = {=m*n}.", "In B × A the first component is from B: ({son}, 1) qualifies, (1, {son}) does not.", "A ∩ B has {t} elements, so the intersection has {=t*t} pairs."], ["A = &#123;1, …, {m}&#125;, B = &#123;{ilk}, …, {son}&#125;: |A × B| = {=m*n}.", "In B × A stammt die erste Komponente aus B: ({son}, 1) passt, (1, {son}) nicht.", "A ∩ B hat {t} Elemente, der Schnitt also {=t*t} Paare."]) },
    // k4: alt küme sayıları
    { vars: { ...FL, n: { min: 3, max: 6 }, b: { min: 2, max: 9 }, e: "b + 1", tum: "pow(2, n)", N: "if(s1 == 1, tum, 2 * n)", M: "if(s2 == 1, tum / 2, tum - 1)", en: "tum - n - 1", R: "if(s3 == 1, en, tum - n)" }, where: ["tum != 2 * n"],
      text: yg("A kümesinin elemanları şekildeki kartlarda yazılıdır.", "The elements of set A are written on the cards.", "Die Elemente der Menge A stehen auf den Karten."),
      statements: Y3(T("A kümesinin {N} alt kümesi vardır.", "A has {N} subsets.", "A hat {N} Teilmengen."), "s1 == 1",
        T("A kümesinin {e} elemanını içeren alt küme sayısı {M} olur.", "The number of subsets of A containing {e} is {M}.", "Die Anzahl der Teilmengen von A, die {e} enthalten, ist {M}."), "s2 == 1",
        T("A kümesinin en az iki elemanlı alt küme sayısı {R} olur.", "A has {R} subsets with at least two elements.", "A hat {R} Teilmengen mit mindestens zwei Elementen."), "s3 == 1"),
      steps: T(["s(A) = {n}: alt küme sayısı 2 üzeri {n} = {tum}.", "{e} elemanı alındıktan sonra kalan elemanlar serbesttir: {tum} : 2 = {=tum/2}.", "Boş küme ve {n} tane tek elemanlı küme çıkarılır: {tum} − {=n+1} = {en}."], ["n(A) = {n}: {tum} subsets.", "With {e} fixed the other elements are free: {=tum/2}.", "Remove the empty set and {n} singletons: {tum} − {=n+1} = {en}."], ["|A| = {n}: {tum} Teilmengen.", "Mit {e} fest sind die übrigen frei: {=tum/2}.", "Ohne die leere und {n} einelementige Mengen: {tum} − {=n+1} = {en}."]) },
    // k5: üyelik tablosu
    { vars: { ...FL, e1: { values: [0, 1] }, e2: { values: [0, 1] }, e3: { values: [0, 1] }, e4: { values: [0, 1] }, e5: { values: [0, 1] }, e6: { values: [0, 1] }, f1: { values: [0, 1] }, f2: { values: [0, 1] }, f3: { values: [0, 1] }, f4: { values: [0, 1] }, f5: { values: [0, 1] }, f6: { values: [0, 1] },
        fark: "e1 * (1 - f1) + e2 * (1 - f2) + e3 * (1 - f3) + e4 * (1 - f4) + e5 * (1 - f5) + e6 * (1 - f6)", dis: "(1 - e1) * (1 - f1) + (1 - e2) * (1 - f2) + (1 - e3) * (1 - f3) + (1 - e4) * (1 - f4) + (1 - e5) * (1 - f5) + (1 - e6) * (1 - f6)", ters: "f1 * (1 - e1) + f2 * (1 - e2) + f3 * (1 - e3) + f4 * (1 - e4) + f5 * (1 - e5) + f6 * (1 - e6)",
        N: "if(s1 == 1, fark, fark + 1)", M: "if(s2 == 1, dis, dis + 1)", alt: "if(ters == 0, 1, 0)", q: "if(s3 == 1, alt, 1 - alt)" }, where: ["e1 + e2 + e3 + e4 + e5 + e6 >= 3", "f1 + f2 + f3 + f4 + f5 + f6 >= 2", "ters <= 2", "fark >= 1"],
      text: yg("Tabloda altı öğrencinin M (matematik) ve S (satranç) kulüplerine üyeliği gösterilmiştir (✓ üye, – üye değil). Evrensel küme bu altı öğrencidir.", "The table shows which of six students belong to clubs M (maths) and S (chess): ✓ member, – not. The universal set is these six students.", "Die Tabelle zeigt, welche von sechs Kindern in den Klubs M (Mathematik) und S (Schach) sind: ✓ Mitglied, – nicht. Grundmenge sind diese sechs."),
      statements: Y3(T("M − S kümesi {N} elemanlıdır.", "M − S has {N} elements.", "M − S hat {N} Elemente."), "s1 == 1",
        T("(M ∪ S)′ kümesi {M} elemanlıdır.", "(M ∪ S)′ has {M} elements.", "(M ∪ S)′ hat {M} Elemente."), "s2 == 1",
        T("S kümesi M kümesinin alt kümesi{if:q == 1|dir| değildir}.", "S is {if:q == 1||not }a subset of M.", "S ist {if:q == 1||k}eine Teilmenge von M."), "s3 == 1"),
      steps: T(["M üyesi olup S üyesi olmayan {fark} öğrenci vardır.", "İki kulübe de üye olmayan {dis} öğrenci vardır.", "S üyesi olup M üyesi olmayan {ters} öğrenci vardır; 0 ise S ⊂ M olur."], ["{fark} students are in M but not in S.", "{dis} students are in neither club.", "{ters} students are in S but not M; S ⊂ M only if 0."], ["{fark} Kinder sind in M, nicht in S.", "{dis} Kinder sind in keinem Klub.", "{ters} Kinder sind in S, nicht in M; S ⊂ M nur bei 0."]) },
  ];
  add({ id: "mat-9-kume-yargi-alti", topic: "mat-kumeler", level: 2, type: "statements", ...KY[0], scenarios: [{}, ...KY.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 230); s.add(f.rect(8, 6, 304, 216, "ln", 6), f.text(22, 210, "E", { cls: "b" }), f.text(290, 210, String(v.o))); venn3(f, s, ["A", "B", "C"], [v.a, v.b, v.c, v.ab, v.ac, v.bc, v.g]); return s; },
    (v, f) => { const s = f.svg(320, 82), X = (t) => 20 + (t / v.n) * 280; s.add(f.line(X(0), 40, X(v.n), 40, "ln")); for (let i = 0; i <= v.n; i++) s.add(f.line(X(i), 36, X(i), 44, "thin"), f.text(X(i), 58, String(i), { size: 11, cls: "mut" }));
      s.add(f.line(X(v.p), 30, X(v.q), 30, "ln thick"), f.circle(X(v.p), 30, 4, "obj"), f.circle(X(v.q), 30, 4, "dot"), yaz(f, (X(v.p) + X(v.q)) / 2, 14, "A", { cls: "b" })); return s; },
    (v, f) => { const s = f.svg(320, 210), X = (t) => 60 + (t - 1) * 40 + 0, Y = (t) => 172 - (t - 1) * 28; s.add(f.arrow(36, 192, 290, 192, "ln", 7), f.arrow(36, 192, 36, 8, "ln", 7));
      for (let i = 1; i <= v.m; i++) s.add(f.text(X(i), 204, String(i), { size: 11 }), f.line(X(i), 188, X(i), 196, "thin"));
      for (let j = 1; j <= v.son; j++) s.add(f.text(24, Y(j), String(j), { size: 11 }), f.line(32, Y(j), 40, Y(j), "thin"));
      for (let i = 1; i <= v.m; i++) for (let j = v.ilk; j <= v.son; j++) s.add(f.circle(X(i), Y(j), 4, "dot")); return s; },
    (v, f) => { const s = f.svg(320, 56); kartlar(f, s, 12, Array.from({ length: v.n }, (_, i) => v.b + i), "A"); return s; },
    (v, f) => tablo(f, [[L(f, "öğrenci", "student", "Kind"), "1", "2", "3", "4", "5", "6"], ["M", ...[1, 2, 3, 4, 5, 6].map((i) => (v["e" + i] ? "✓" : "–"))], ["S", ...[1, 2, 3, 4, 5, 6].map((i) => (v["f" + i] ? "✓" : "–"))]], [80, 36, 36, 36, 36, 36, 36]),
  ]);
})();
