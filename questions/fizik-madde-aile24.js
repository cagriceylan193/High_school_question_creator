// FİZİK · madde ve özellikleri (9. sınıf, kolay) — aile-24 (#33): oyuk cisimler, dayanıklılık ve aynı kütle/aynı hacim karşılaştırmaları.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile24.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;

  // kup: önden kare, üstte ve yanda eğik yüzler. (x, y) ön yüzün sol üst köşesi, a kenar (px), et ön yüzdeki yazı
  function kup(f, x, y, a, et, cls) {
    const d = a * 0.35, c = cls || "obj";
    return f.poly([[x, y], [x + d, y - d], [x + a + d, y - d], [x + a, y]], c) + f.poly([[x + a, y], [x + a + d, y - d], [x + a + d, y + a - d], [x + a, y + a]], c) +
      f.rect(x, y, a, a, c) + (et ? f.text(x + a / 2, y + a / 2, et, { size: 12, halo: true }) : "");
  }
  // esitKollu: eşit kollu terazi; sol ve sağ kefede çizilecek SVG parçaları (kefe üst yüzü y = 110)
  function esitKollu(f, sol, sag) {
    let g = f.poly([[170, 90], [158, 180], [182, 180]], "obj") + f.line(130, 180, 210, 180, "ln thick") + f.line(70, 90, 270, 90, "ln thick") + f.dot(170, 90, 3);
    g += f.line(70, 90, 30, 150) + f.line(70, 90, 110, 150) + f.line(270, 90, 230, 150) + f.line(270, 90, 310, 150) + f.line(30, 150, 110, 150, "ln thick") + f.line(230, 150, 310, 150, "ln thick");
    return g + sol + sag;
  }

  // ---------- Aile "madde-oyuk-cisim" (9 | madde | kolay): oyuk cisimde boşluk hacmi ve kütle ----------
  QB.add({
    id: "fiz9-madde-oyuk-cisim-kolay", subject: "fizik", topic: "madde", grade: 9, level: 1,
    aile: "madde-oyuk-cisim",
    unit: "cm³",
    scenarios: [
      { // k1 oyuk metal top
        vars: { V: { values: [100, 150, 200, 250] }, d: { values: [2.5, 4, 5, 8] }, Vb: { values: [20, 40, 50, 60] }, m: "d * (V - Vb)" },
        where: ["V > 2 * Vb"],
        answer: "V - m / d",
        distractors: ["m / d", "V - m * d", "V + m / d", "(V - m / d) / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(f.circle(120, 85, 60, "obj"), f.circle(120, 85, 24, "ghost"), f.text(120, 85, FC(f, "boşluk?", "cavity?", "Hohlraum?"), { size: 11, cls: "mut", halo: true }),
            f.text(200, 40, "V = " + f.n(v.V) + " cm³", { a: "start", halo: true }), f.text(200, 70, "m = " + f.n(v.m) + " g", { a: "start", halo: true }),
            f.text(200, 100, "d = " + f.n(v.d) + " g/cm³", { a: "start", halo: true }), f.text(200, 130, FC(f, "(metalin özkütlesi)", "(density of the metal)", "(Dichte des Metalls)"), { a: "start", cls: "mut", size: 11, halo: true }));
          return s;
        },
        text: X((w) => w("Dış hacmi {V} cm³ olan metal bir topun içinde kapalı bir boşluk vardır. Topun kütlesi {m} g, topun yapıldığı metalin özkütlesi {d} g/cm³'tür. İçteki boşluğun hacmi kaç cm³'tür? (Boşluktaki havanın kütlesi önemsizdir.)",
          "A metal ball with an outer volume of {V} cm³ has a closed cavity inside. The ball's mass is {m} g, and the density of its metal is {d} g/cm³. What is the volume of the cavity, in cm³? (The mass of the air inside is negligible.)",
          "Eine Metallkugel mit {V} cm³ Außenvolumen hat innen einen geschlossenen Hohlraum. Ihre Masse ist {m} g, die Dichte des Metalls {d} g/cm³. Wie groß ist das Volumen des Hohlraums, in cm³? (Die Luft darin ist vernachlässigbar.)")),
        steps: X((w) => [
          w("Metalin hacmi: V (metal) = m / d = {m} / {d} = {=m/d} cm³.", "Volume of metal: V (metal) = m / d = {m} / {d} = {=m/d} cm³.", "Metallvolumen: V (Metall) = m / d = {m} / {d} = {=m/d} cm³."),
          w("Boşluk = {V} − {=m/d} = {=V-m/d} cm³.", "Cavity = {V} − {=m/d} = {=V-m/d} cm³.", "Hohlraum = {V} − {=m/d} = {=V-m/d} cm³.")]),
      },
      { // k2 oyuk küp
        vars: { a: { values: [4, 5, 6, 10] }, d: { values: [2, 3, 5] }, Vb: { values: [8, 20, 27, 40] }, m: "d * (a * a * a - Vb)" },
        where: ["a * a * a > 2 * Vb"],
        answer: "a * a * a - m / d",
        distractors: ["m / d", "a * a * a", "a * a * a - m * d", "6 * a * a - m / d"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(kup(f, 60, 50, 90, ""), f.rect(85, 75, 40, 40, "ghost"), f.dimH(60, 150, 160, "a = " + f.n(v.a) + " cm"),
            f.text(210, 60, "m = " + f.n(v.m) + " g", { a: "start", halo: true }), f.text(210, 90, "d = " + f.n(v.d) + " g/cm³", { a: "start", halo: true }),
            f.text(210, 120, FC(f, "boşluk = ?", "cavity = ?", "Hohlraum = ?"), { a: "start", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir kenarı {a} cm olan küp biçimindeki bir süs eşyasının içi kısmen boştur. Eşyanın kütlesi {m} g, yapıldığı malzemenin özkütlesi {d} g/cm³'tür. İçteki boşluğun hacmi kaç cm³'tür?",
          "A cube-shaped ornament with an edge of {a} cm is partly hollow inside. Its mass is {m} g, and the density of its material is {d} g/cm³. What is the volume of the hollow part, in cm³?",
          "Ein würfelförmiger Zierwürfel mit {a} cm Kantenlänge ist innen teilweise hohl. Seine Masse ist {m} g, die Dichte des Materials {d} g/cm³. Wie groß ist der Hohlraum, in cm³?")),
        steps: X((w) => [
          w("Dış hacim: {a}³ = {=a*a*a} cm³. Malzemenin hacmi: {m} / {d} = {=m/d} cm³.", "Outer volume: {a}³ = {=a*a*a} cm³. Volume of material: {m} / {d} = {=m/d} cm³.", "Außenvolumen: {a}³ = {=a*a*a} cm³. Materialvolumen: {m} / {d} = {=m/d} cm³."),
          w("Boşluk = {=a*a*a} − {=m/d} = {=a*a*a-m/d} cm³.", "Hollow part = {=a*a*a} − {=m/d} = {=a*a*a-m/d} cm³.", "Hohlraum = {=a*a*a} − {=m/d} = {=a*a*a-m/d} cm³.")]),
      },
      { // k3 oyuk silindir (π = 3)
        vars: { r: { values: [2, 3, 4] }, h: { values: [10, 12, 15] }, d: { values: [2, 4, 7] }, Vb: { values: [30, 36, 45, 60] }, m: "d * (3 * r * r * h - Vb)" },
        where: ["3 * r * r * h > 2 * Vb"],
        answer: "3 * r * r * h - m / d",
        distractors: ["m / d", "3 * r * r * h", "3 * r * h - m / d", "3 * r * r * h - m * d"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.rect(80, 20, 80, 130, "obj", 3), f.rect(105, 55, 30, 60, "ghost"), f.dimV(66, 20, 150, "h = " + f.n(v.h) + " cm", true, true), f.dimH(80, 120, 186, "r = " + f.n(v.r) + " cm"),
            f.text(180, 60, "m = " + f.n(v.m) + " g", { a: "start", halo: true }), f.text(180, 90, "d = " + f.n(v.d) + " g/cm³", { a: "start", halo: true }),
            f.text(180, 120, FC(f, "boşluk = ?", "cavity = ?", "Hohlraum = ?"), { a: "start", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Taban yarıçapı {r} cm ve yüksekliği {h} cm olan silindir biçimindeki bir kalemliğin gövdesinde kapalı bir boşluk vardır. Kalemliğin kütlesi {m} g, yapıldığı malzemenin özkütlesi {d} g/cm³'tür. Boşluğun hacmi kaç cm³'tür? (π = 3)",
          "A cylindrical pen holder with a base radius of {r} cm and a height of {h} cm has a closed cavity in its body. Its mass is {m} g, and the density of its material is {d} g/cm³. What is the volume of the cavity, in cm³? (π = 3)",
          "Ein zylindrischer Stiftehalter mit {r} cm Radius und {h} cm Höhe hat im Körper einen geschlossenen Hohlraum. Seine Masse ist {m} g, die Dichte des Materials {d} g/cm³. Wie groß ist der Hohlraum, in cm³? (π = 3)")),
        steps: X((w) => [
          w("Dış hacim: π·r²·h = 3·{=r*r}·{h} = {=3*r*r*h} cm³. Malzemenin hacmi: {m} / {d} = {=m/d} cm³.", "Outer volume: π·r²·h = 3·{=r*r}·{h} = {=3*r*r*h} cm³. Volume of material: {m} / {d} = {=m/d} cm³.", "Außenvolumen: π·r²·h = 3·{=r*r}·{h} = {=3*r*r*h} cm³. Materialvolumen: {m} / {d} = {=m/d} cm³."),
          w("Boşluk = {=3*r*r*h} − {=m/d} = {=3*r*r*h-m/d} cm³.", "Cavity = {=3*r*r*h} − {=m/d} = {=3*r*r*h-m/d} cm³.", "Hohlraum = {=3*r*r*h} − {=m/d} = {=3*r*r*h-m/d} cm³.")]),
      },
      { // k4 heykelciğin boşluğu suyla doldurulup tartılıyor
        vars: { m1: { values: [300, 450, 600, 750] }, Vb: { values: [50, 80, 120, 150] }, m2: "m1 + Vb" },
        answer: "m2 - m1",
        distractors: ["m2", "m1", "m2 + m1", "(m2 - m1) / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(f.poly([[70, 120], [80, 50], [110, 36], [140, 50], [150, 120]], "obj"), f.terazi(70, 120, 80, f.n(v.m1) + " g"),
            f.poly([[220, 120], [230, 50], [260, 36], [290, 50], [300, 120]], "obj"), f.poly([[236, 110], [242, 62], [278, 62], [284, 110]], "liq"), f.terazi(220, 120, 80, f.n(v.m2) + " g"),
            f.text(110, 20, FC(f, "boş", "empty", "leer"), { cls: "mut", halo: true }), f.text(260, 20, FC(f, "su dolu", "filled with water", "mit Wasser"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("İçi oyuk bir heykelcik boşken tartıldığında {m1} g geliyor. Heykelciğin altındaki küçük delikten boşluğu tamamen suyla doldurulunca terazi {m2} g gösteriyor. Heykelcikteki boşluğun hacmi kaç cm³'tür? (Suyun özkütlesi 1 g/cm³'tür.)",
          "A hollow figurine weighs {m1} g when empty. When its cavity is completely filled with water through a small hole in its base, the scale shows {m2} g. What is the volume of the cavity, in cm³? (The density of water is 1 g/cm³.)",
          "Eine hohle Figur wiegt leer {m1} g. Wird der Hohlraum durch ein kleines Loch im Boden ganz mit Wasser gefüllt, zeigt die Waage {m2} g. Wie groß ist der Hohlraum, in cm³? (Dichte von Wasser: 1 g/cm³.)")),
        steps: X((w) => [
          w("Eklenen suyun kütlesi: {m2} − {m1} = {=m2-m1} g.", "Mass of the added water: {m2} − {m1} = {=m2-m1} g.", "Masse des Wassers: {m2} − {m1} = {=m2-m1} g."),
          w("Suyun hacmi boşluğun hacmidir: V = {=m2-m1} / 1 = {=m2-m1} cm³.", "The water's volume is the cavity's volume: V = {=m2-m1} / 1 = {=m2-m1} cm³.", "Das Wasservolumen ist der Hohlraum: V = {=m2-m1} / 1 = {=m2-m1} cm³.")]),
      },
      { // k5 ters: boşluk biliniyor, kütle soruluyor
        vars: { V: { values: [120, 160, 200, 300] }, Vb: { values: [20, 40, 60] }, d: { values: [2.5, 3, 7.5, 9] } },
        answer: "d * (V - Vb)", decimals: 1, unit: "g",
        distractors: ["d * V", "d * Vb", "d * (V + Vb)", "(V - Vb) / d"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(f.rect(50, 50, 130, 90, "obj", 4), f.rect(85, 75, 60, 40, "ghost"), f.text(115, 95, "V' = " + f.n(v.Vb) + " cm³", { size: 11, halo: true }),
            f.text(200, 60, "V = " + f.n(v.V) + " cm³", { a: "start", halo: true }), f.text(200, 90, "d = " + f.n(v.d) + " g/cm³", { a: "start", halo: true }),
            f.text(200, 120, "m = ?", { a: "start", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir tasarımcı, dış hacmi {V} cm³ olan dikdörtgen prizma biçimli bir tutacağı hafifletmek için içinde {Vb} cm³'lük kapalı bir boşluk bırakıyor. Tutacağın yapıldığı malzemenin özkütlesi {d} g/cm³ olduğuna göre tutacağın kütlesi kaç g'dır?",
          "To make a box-shaped handle with an outer volume of {V} cm³ lighter, a designer leaves a closed cavity of {Vb} cm³ inside it. The density of its material is {d} g/cm³. What is the mass of the handle, in g?",
          "Um einen quaderförmigen Griff mit {V} cm³ Außenvolumen leichter zu machen, lässt eine Designerin innen einen geschlossenen Hohlraum von {Vb} cm³. Die Dichte des Materials ist {d} g/cm³. Wie groß ist die Masse des Griffs, in g?")),
        steps: X((w) => [
          w("Malzemenin hacmi: {V} − {Vb} = {=V-Vb} cm³.", "Volume of material: {V} − {Vb} = {=V-Vb} cm³.", "Materialvolumen: {V} − {Vb} = {=V-Vb} cm³."),
          w("m = d·V = {d}·{=V-Vb} = {=d*(V-Vb):1} g.", "m = d·V = {d}·{=V-Vb} = {=d*(V-Vb):1} g.", "m = d·V = {d}·{=V-Vb} = {=d*(V-Vb):1} g.")]),
      },
    ],
  });

  // ---------- Aile "madde-dayaniklilik-oran" (9 | madde | kolay): dayanıklılık = kesit alanı / hacim ----------
  QB.add({
    id: "fiz9-madde-dayaniklilik-oran-kolay", subject: "fizik", topic: "madde", grade: 9, level: 1,
    aile: "madde-dayaniklilik-oran",
    unit: "", decimals: 2,
    scenarios: [
      { // k1 iki küp
        vars: { a1: { values: [2, 3, 4, 5] }, a2: { values: [4, 6, 8, 10, 12] } },
        where: ["a1 < a2", E2("a2 / a1")],
        answer: "a2 / a1",
        distractors: ["a1 / a2", "(a2 / a1) * (a2 / a1)", "(a2 / a1) * (a2 / a1) * (a2 / a1)", "a2 - a1"],
        figure: (v, f) => {
          const s = f.svg(340, 170), k = 90 / v.a2;
          s.add(kup(f, 40, 140 - v.a1 * k, v.a1 * k, "K"), kup(f, 170, 140 - v.a2 * k, v.a2 * k, "L"), f.line(20, 140, 320, 140, "ln"),
            f.text(40 + v.a1 * k / 2, 158, f.n(v.a1) + " cm", { halo: true }), f.text(170 + v.a2 * k / 2, 158, f.n(v.a2) + " cm", { halo: true }));
          return s;
        },
        text: X((w) => w("Aynı maddeden yapılmış K ve L küplerinin kenar uzunlukları sırasıyla {a1} cm ve {a2} cm'dir. Dayanıklılık, kesit alanının hacme oranı olarak alınırsa K'nin dayanıklılığı L'ninkinin kaç katıdır?",
          "Cubes K and L are made of the same material, with edges of {a1} cm and {a2} cm. If strength is taken as cross-sectional area divided by volume, how many times L's strength is K's strength?",
          "Die Würfel K und L sind aus demselben Stoff und haben {a1} cm und {a2} cm Kantenlänge. Gilt Festigkeit als Querschnittsfläche geteilt durch Volumen: Das Wievielfache der Festigkeit von L ist die von K?")),
        steps: X((w) => [
          w("Küpte kesit / hacim = a² / a³ = 1 / a.", "For a cube, area / volume = a² / a³ = 1 / a.", "Beim Würfel: Fläche / Volumen = a² / a³ = 1 / a."),
          w("K / L = (1/{a1}) / (1/{a2}) = {a2} / {a1} = {=a2/a1:2}.", "K / L = (1/{a1}) / (1/{a2}) = {a2} / {a1} = {=a2/a1:2}.", "K / L = (1/{a1}) / (1/{a2}) = {a2} / {a1} = {=a2/a1:2}.")]),
      },
      { // k2 büyütülmüş heykel ile maketi
        vars: { k: { values: [2, 4, 5] } },
        answer: "1 / k",
        distractors: ["k", "1 / (k * k)", "k * k", "1 / (k * k * k)"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(f.kisi(80, 140, 30), f.kisi(230, 140, 30 * Math.min(v.k, 4)), f.line(20, 140, 320, 140, "ln"),
            f.text(80, 160, FC(f, "maket", "model", "Modell"), { cls: "mut", halo: true }), f.text(230, 160, FC(f, "heykel (" + v.k + " kat)", "statue (" + v.k + "×)", "Statue (" + v.k + "-fach)"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir heykeltıraş önce küçük bir maket yapıyor, sonra aynı malzemeden, her boyutu maketin {k} katı olan heykeli döküyor. Dayanıklılık kesit alanının hacme oranı olarak alınırsa heykelin dayanıklılığı maketinkinin kaç katıdır?",
          "A sculptor first makes a small model, then casts the statue from the same material with every dimension {k} times the model's. If strength is cross-sectional area divided by volume, how many times the model's strength is the statue's strength?",
          "Ein Bildhauer fertigt zuerst ein kleines Modell und gießt dann aus demselben Material die Statue, deren Maße alle {k}-mal so groß sind. Gilt Festigkeit als Querschnittsfläche geteilt durch Volumen: Das Wievielfache der Festigkeit des Modells hat die Statue?")),
        steps: X((w) => [
          w("Boyutlar {k} katına çıkınca kesit {=k*k} katına, hacim {=k*k*k} katına çıkar.", "When dimensions grow {k} times, area grows {=k*k} times and volume {=k*k*k} times.", "Wachsen die Maße {k}-fach, wächst die Fläche {=k*k}-fach, das Volumen {=k*k*k}-fach."),
          w("Oran: {=k*k} / {=k*k*k} = 1/{k} = {=1/k:2}.", "Ratio: {=k*k} / {=k*k*k} = 1/{k} = {=1/k:2}.", "Verhältnis: {=k*k} / {=k*k*k} = 1/{k} = {=1/k:2}.")]),
      },
      { // k3 aynı yarıçaplı iki sütun
        vars: { h1: { values: [2, 3, 4, 5] }, h2: { values: [6, 8, 10, 12] } },
        where: [E2("h2 / h1")],
        answer: "h2 / h1",
        distractors: ["h1 / h2", "(h2 / h1) * (h2 / h1)", "h2 - h1", "h2 + h1"],
        figure: (v, f) => {
          const s = f.svg(340, 180), k = 120 / v.h2;
          s.add(f.rect(70, 150 - v.h1 * k, 50, v.h1 * k, "obj", 2), f.rect(210, 150 - v.h2 * k, 50, v.h2 * k, "obj", 2), f.line(20, 150, 320, 150, "ln"),
            f.dimV(60, 150 - v.h1 * k, 150, f.n(v.h1) + " m", true, true), f.dimV(200, 150 - v.h2 * k, 150, f.n(v.h2) + " m", true, true),
            f.text(95, 168, "K", { cls: "b", halo: true }), f.text(235, 168, "L", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Aynı taştan yontulmuş, taban yarıçapları eşit K ve L sütunlarının yükseklikleri sırasıyla {h1} m ve {h2} m'dir. Dayanıklılık kesit alanının hacme oranı olarak alınırsa K'nin dayanıklılığı L'ninkinin kaç katıdır?",
          "Columns K and L are carved from the same stone and have equal base radii; their heights are {h1} m and {h2} m. If strength is cross-sectional area divided by volume, how many times L's strength is K's strength?",
          "Die Säulen K und L sind aus demselben Stein, haben gleiche Grundradien und sind {h1} m bzw. {h2} m hoch. Gilt Festigkeit als Querschnittsfläche geteilt durch Volumen: Das Wievielfache der Festigkeit von L ist die von K?")),
        steps: X((w) => [
          w("Silindirde kesit / hacim = πr² / (πr²h) = 1 / h.", "For a cylinder, area / volume = πr² / (πr²h) = 1 / h.", "Beim Zylinder: Fläche / Volumen = πr² / (πr²h) = 1 / h."),
          w("K / L = {h2} / {h1} = {=h2/h1:2}.", "K / L = {h2} / {h1} = {=h2/h1:2}.", "K / L = {h2} / {h1} = {=h2/h1:2}.")]),
      },
      { // k4 tuğlanın yatık ve dik durması
        vars: { i: { values: [1, 2, 3] }, a: "pick(i, 5, 4, 6)", b: "pick(i, 10, 8, 12)", c: "pick(i, 20, 24, 30)" },
        answer: "c / a",
        distractors: ["a / c", "b / a", "c / b", "(c / a) * (c / a)"],
        figure: (v, f) => {
          const s = f.svg(340, 170), k = 3;
          s.add(f.rect(30, 140 - v.a * k, v.c * k, v.a * k, "obj"), f.rect(240, 140 - v.c * k, v.a * k, v.c * k, "obj"), f.line(20, 140, 320, 140, "ln"),
            f.text(30 + v.c * k / 2, 158, FC(f, "yatık", "lying", "liegend"), { cls: "mut", halo: true }), f.text(240 + v.a * k / 2, 158, FC(f, "dik", "upright", "stehend"), { cls: "mut", halo: true }),
            f.text(20, 18, f.n(v.a) + " cm × " + f.n(v.b) + " cm × " + f.n(v.c) + " cm", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Boyutları {a} cm × {b} cm × {c} cm olan bir tuğla önce en büyük yüzü üzerine yatık, sonra en küçük yüzü üzerine dik olarak konuyor. Dayanıklılık, cismin durduğu yüzeye paralel kesit alanının hacme oranı olarak alınırsa yatık tuğlanın dayanıklılığı dik tuğlanınkinin kaç katıdır?",
          "A brick measuring {a} cm × {b} cm × {c} cm is first laid on its largest face, then stood on its smallest face. If strength is the cross-sectional area parallel to the supporting surface divided by the volume, how many times the upright brick's strength is the lying brick's strength?",
          "Ein Ziegel mit {a} cm × {b} cm × {c} cm liegt zuerst auf seiner größten Fläche und steht dann auf seiner kleinsten. Gilt Festigkeit als Querschnitt parallel zur Auflage geteilt durch Volumen: Das Wievielfache der Festigkeit des stehenden Ziegels hat der liegende?")),
        steps: X((w) => [
          w("Kesit / hacim = taban alanı / (taban alanı · yükseklik) = 1 / yükseklik.", "Area / volume = base area / (base area · height) = 1 / height.", "Fläche / Volumen = Grundfläche / (Grundfläche · Höhe) = 1 / Höhe."),
          w("Yatıkta yükseklik {a} cm, dikte {c} cm: oran = {c} / {a} = {=c/a:2}.", "Lying, the height is {a} cm; upright, {c} cm: ratio = {c} / {a} = {=c/a:2}.", "Liegend {a} cm hoch, stehend {c} cm: Verhältnis = {c} / {a} = {=c/a:2}.")]),
      },
      { // k5 küp küçük küplere bölünüyor
        vars: { n: { values: [2, 3, 4, 5] }, a: { values: [6, 10, 12, 20, 24, 30, 60] } },
        where: ["abs(a / n - round(a / n)) < 0.000001"],
        answer: "n",
        distractors: ["n * n", "n * n * n", "1 / n", "1 / (n * n)"],
        figure: (v, f) => {
          const s = f.svg(340, 170), A = 90, p = A / v.n;
          s.add(kup(f, 40, 50, A, ""));
          for (let i = 1; i < v.n; i++) s.add(f.line(40 + i * p, 50, 40 + i * p, 50 + A, "thin"), f.line(40, 50 + i * p, 40 + A, 50 + i * p, "thin"));
          s.add(f.text(85, 160, f.n(v.a) + " cm", { halo: true }), f.arrow(170, 95, 210, 95, "acc", 8), kup(f, 240, 95 - p / 2, p, ""), f.text(250, 160, f.n(v.a / v.n) + " cm", { halo: true }));
          return s;
        },
        text: X((w) => w("Kenarı {a} cm olan bir peynir kalıbı, her kenarı {n} eşit parçaya bölünecek biçimde küçük küplere kesiliyor. Dayanıklılık kesit alanının hacme oranı olarak alınırsa küçük bir küpün dayanıklılığı büyük kalıbınkinin kaç katıdır?",
          "A cheese block with an edge of {a} cm is cut into small cubes so that each edge is divided into {n} equal parts. If strength is cross-sectional area divided by volume, how many times the large block's strength is the strength of one small cube?",
          "Ein Käsewürfel mit {a} cm Kante wird in kleine Würfel geschnitten, wobei jede Kante in {n} gleiche Teile geteilt wird. Gilt Festigkeit als Querschnittsfläche geteilt durch Volumen: Das Wievielfache der Festigkeit des großen Blocks hat ein kleiner Würfel?")),
        steps: X((w) => [
          w("Küçük küpün kenarı {a} / {n} = {=a/n:2} cm; küpte kesit / hacim = 1 / kenar.", "A small cube's edge is {a} / {n} = {=a/n:2} cm; for a cube area / volume = 1 / edge.", "Kante eines kleinen Würfels: {a} / {n} = {=a/n:2} cm; beim Würfel Fläche / Volumen = 1 / Kante."),
          w("Oran: (1 / {=a/n:2}) / (1 / {a}) = {n}.", "Ratio: (1 / {=a/n:2}) / (1 / {a}) = {n}.", "Verhältnis: (1 / {=a/n:2}) / (1 / {a}) = {n}.")]),
      },
    ],
  });

  // ---------- Aile "madde-esit-kutle-hacim" (9 | madde | kolay): aynı kütle ya da aynı hacimdeki iki maddenin karşılaştırılması ----------
  QB.add({
    id: "fiz9-madde-esit-kutle-hacim-kolay", subject: "fizik", topic: "madde", grade: 9, level: 1,
    aile: "madde-esit-kutle-hacim",
    unit: "", decimals: 2,
    scenarios: [
      { // k1 eşit kütle: hacim oranı
        vars: { dX: { values: [2, 4, 5, 8] }, dY: { values: [1, 2, 3, 4, 10] } },
        where: ["dX != dY", E2("dY / dX")],
        answer: "dY / dX",
        distractors: ["dX / dY", "dX * dY", "1", "(dX + dY) / dX"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(kup(f, 50, 60, 70, "X"), kup(f, 200, 60, 70, "Y"), f.text(85, 150, "d = " + f.n(v.dX) + " g/cm³", { halo: true }), f.text(235, 150, "d = " + f.n(v.dY) + " g/cm³", { halo: true }),
            f.text(170, 24, FC(f, "kütleleri eşit", "equal masses", "gleiche Massen"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Özkütlesi {dX} g/cm³ olan X maddesinden ve özkütlesi {dY} g/cm³ olan Y maddesinden kütleleri eşit iki parça kesiliyor. X parçasının hacmi Y parçasının hacminin kaç katıdır?",
          "Two pieces of equal mass are cut, one from substance X with a density of {dX} g/cm³ and one from substance Y with a density of {dY} g/cm³. How many times the volume of the Y piece is the volume of the X piece?",
          "Aus Stoff X (Dichte {dX} g/cm³) und Stoff Y (Dichte {dY} g/cm³) werden zwei Stücke gleicher Masse geschnitten. Das Wievielfache des Volumens von Y ist das Volumen von X?")),
        steps: X((w) => [
          w("V = m / d ve kütleler eşit olduğundan V(X) / V(Y) = d(Y) / d(X).", "V = m / d with equal masses, so V(X) / V(Y) = d(Y) / d(X).", "V = m / d bei gleicher Masse, also V(X) / V(Y) = d(Y) / d(X)."),
          w("Oran = {dY} / {dX} = {=dY/dX:2}.", "Ratio = {dY} / {dX} = {=dY/dX:2}.", "Verhältnis = {dY} / {dX} = {=dY/dX:2}.")]),
      },
      { // k2 eşit hacim: kütle oranı (bal ve zeytinyağı)
        vars: { dB: { values: [1.2, 1.4, 1.5] }, dZ: { values: [0.8, 0.9] }, V: { values: [200, 250, 500] } },
        where: [E2("dB / dZ")],
        answer: "dB / dZ",
        distractors: ["dZ / dB", "dB * dZ", "dB - dZ", "1"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(f.kapSivi(60, 40, 70, 110, 80, { cls: "liq2" }), f.kapSivi(210, 40, 70, 110, 80, { cls: "liq" }),
            f.text(95, 162, FC(f, "bal", "honey", "Honig"), { halo: true }), f.text(245, 162, FC(f, "zeytinyağı", "olive oil", "Olivenöl"), { halo: true }),
            f.text(170, 24, f.n(v.V) + " mL", { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Özdeş iki kavanozdan birine {V} mL bal, diğerine {V} mL zeytinyağı konuyor. Balın özkütlesi {dB} g/cm³, zeytinyağının özkütlesi {dZ} g/cm³'tür. Kavanozdaki balın kütlesi zeytinyağının kütlesinin kaç katıdır?",
          "One of two identical jars holds {V} mL of honey, the other {V} mL of olive oil. The density of honey is {dB} g/cm³ and that of olive oil is {dZ} g/cm³. How many times the mass of the olive oil is the mass of the honey?",
          "In einem von zwei gleichen Gläsern sind {V} mL Honig, im anderen {V} mL Olivenöl. Honig hat {dB} g/cm³, Olivenöl {dZ} g/cm³. Das Wievielfache der Masse des Öls ist die Masse des Honigs?")),
        steps: X((w) => [
          w("Hacimler eşit; m = d·V olduğundan kütle oranı özkütle oranına eşittir.", "Volumes are equal; since m = d·V, the mass ratio equals the density ratio.", "Gleiche Volumen; wegen m = d·V ist das Massenverhältnis gleich dem Dichteverhältnis."),
          w("Oran = {dB} / {dZ} = {=dB/dZ:2}.", "Ratio = {dB} / {dZ} = {=dB/dZ:2}.", "Verhältnis = {dB} / {dZ} = {=dB/dZ:2}.")]),
      },
      { // k3 eşit kollu terazi: bir X küpü n tane özdeş Y küpünü dengeliyor
        vars: { dY: { values: [1.5, 2, 2.5, 3] }, n: { values: [2, 3, 4] } },
        answer: "n * dY", decimals: 1, unit: "g/cm³",
        distractors: ["dY / n", "n + dY", "dY", "n * n * dY"],
        figure: (v, f) => {
          let sag = "";
          for (let i = 0; i < v.n; i++) sag += kup(f, 270 + (i - (v.n - 1) / 2) * 20 - 8, 134, 16, "");
          const s = f.svg(340, 196);
          s.add(esitKollu(f, kup(f, 62, 134, 16, "") + f.text(70, 168, "X", { cls: "b", halo: true }), sag + f.text(270, 168, "Y", { cls: "b", halo: true })),
            f.text(170, 24, FC(f, "küplerin hepsi aynı büyüklükte", "all cubes have the same size", "alle Würfel gleich groß"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Eşit kollu bir terazinin bir kefesine X maddesinden yapılmış bir küp, diğer kefesine Y maddesinden yapılmış {n} özdeş küp konunca terazi dengede kalıyor. Bütün küpler aynı büyüklüktedir ve Y'nin özkütlesi {dY} g/cm³'tür. X'in özkütlesi kaç g/cm³'tür?",
          "One pan of an equal-arm balance holds a cube made of substance X; the other holds {n} identical cubes made of substance Y, and the balance is level. All cubes are the same size, and the density of Y is {dY} g/cm³. What is the density of X, in g/cm³?",
          "Auf der einen Schale einer gleicharmigen Waage liegt ein Würfel aus Stoff X, auf der anderen {n} gleiche Würfel aus Stoff Y; die Waage ist im Gleichgewicht. Alle Würfel sind gleich groß, Y hat {dY} g/cm³. Welche Dichte hat X, in g/cm³?")),
        steps: X((w) => [
          w("Denge: m(X) = {n}·m(Y). Hacimler eşit olduğundan d(X) = {n}·d(Y).", "Balance: m(X) = {n}·m(Y). With equal volumes, d(X) = {n}·d(Y).", "Gleichgewicht: m(X) = {n}·m(Y). Bei gleichem Volumen d(X) = {n}·d(Y)."),
          w("d(X) = {n}·{dY} = {=n*dY:1} g/cm³.", "d(X) = {n}·{dY} = {=n*dY:1} g/cm³.", "d(X) = {n}·{dY} = {=n*dY:1} g/cm³.")]),
      },
      { // k4 özdeş silindirlerde eşit kütleli sıvıların yükseklikleri
        vars: { hX: { values: [6, 8, 10, 12] }, dX: { values: [0.8, 1, 1.2] }, dY: { values: [0.8, 1, 1.2, 1.6] } },
        where: ["dX != dY", E1("hX * dX / dY")],
        answer: "hX * dX / dY", decimals: 1, unit: "cm",
        distractors: ["hX * dY / dX", "hX", "hX * dX * dY", "hX / (dX * dY)"],
        figure: (v, f) => {
          const s = f.svg(340, 192), k = 6, hY = v.hX * v.dX / v.dY;
          s.add(f.kapSivi(60, 30, 60, 130, v.hX * k, { cls: "liq" }), f.kapSivi(210, 30, 60, 130, hY * k, { cls: "liq2" }),
            f.dimV(50, 160 - v.hX * k, 160, f.n(v.hX) + " cm", true, true), f.dimV(200, 160 - hY * k, 160, "h = ?", true, true),
            f.text(90, 174, "X: " + f.n(v.dX) + " g/cm³", { halo: true }), f.text(240, 174, "Y: " + f.n(v.dY) + " g/cm³", { halo: true }));
          return s;
        },
        text: X((w) => w("Özdeş iki silindirik kaptan birine X sıvısı, diğerine aynı kütlede Y sıvısı konuyor. X sıvısının yüksekliği {hX} cm'dir. X'in özkütlesi {dX} g/cm³, Y'nin özkütlesi {dY} g/cm³ olduğuna göre Y sıvısının yüksekliği kaç cm'dir?",
          "Two identical cylindrical containers hold liquid X and the same mass of liquid Y. Liquid X stands {hX} cm high. The density of X is {dX} g/cm³ and that of Y is {dY} g/cm³. How high does liquid Y stand, in cm?",
          "In zwei gleichen zylindrischen Gefäßen sind Flüssigkeit X und dieselbe Masse Flüssigkeit Y. X steht {hX} cm hoch. X hat {dX} g/cm³, Y {dY} g/cm³. Wie hoch steht Y, in cm?")),
        steps: X((w) => [
          w("Kütleler eşit: d(X)·A·h(X) = d(Y)·A·h(Y).", "Equal masses: d(X)·A·h(X) = d(Y)·A·h(Y).", "Gleiche Massen: d(X)·A·h(X) = d(Y)·A·h(Y)."),
          w("h(Y) = {hX}·{dX} / {dY} = {=hX*dX/dY:1} cm.", "h(Y) = {hX}·{dX} / {dY} = {=hX*dX/dY:1} cm.", "h(Y) = {hX}·{dX} / {dY} = {=hX*dX/dY:1} cm.")]),
      },
      { // k5 aynı kalıptan iki malzemeyle dökülen parça
        vars: { mX: { values: [270, 540, 810] }, dX: { values: [2.7] }, dY: { values: [7.8, 8.9, 11.3, 1.2] } },
        answer: "mX * dY / dX", decimals: 1, unit: "g",
        distractors: ["mX * dX / dY", "mX", "mX * dY", "mX / dY"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(f.poly([[40, 120], [60, 60], [140, 60], [160, 120]], "obj"), f.poly([[190, 120], [210, 60], [290, 60], [310, 120]], "obj"),
            f.text(100, 95, f.n(v.mX) + " g", { halo: true }), f.text(250, 95, "m = ?", { cls: "b", halo: true }),
            f.text(100, 142, "d = " + f.n(v.dX) + " g/cm³", { cls: "mut", halo: true }), f.text(250, 142, "d = " + f.n(v.dY) + " g/cm³", { cls: "mut", halo: true }),
            f.text(170, 30, FC(f, "aynı kalıp", "same mould", "dieselbe Form"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir atölyede bir kalıba özkütlesi {dX} g/cm³ olan alüminyum dökülünce {mX} g'lık bir parça elde ediliyor. Aynı kalıp tamamen, özkütlesi {dY} g/cm³ olan başka bir malzemeyle doldurulursa elde edilen parçanın kütlesi kaç g olur?",
          "In a workshop, pouring aluminium with a density of {dX} g/cm³ into a mould gives a {mX} g part. If the same mould is filled completely with another material whose density is {dY} g/cm³, what is the mass of the new part, in g?",
          "In einer Werkstatt ergibt Aluminium (Dichte {dX} g/cm³) in einer Form ein Teil von {mX} g. Wird dieselbe Form ganz mit einem anderen Stoff der Dichte {dY} g/cm³ gefüllt: Welche Masse hat das neue Teil, in g?")),
        steps: X((w) => [
          w("Kalıbın hacmi: V = {mX} / {dX} = {=mX/dX:1} cm³.", "Volume of the mould: V = {mX} / {dX} = {=mX/dX:1} cm³.", "Volumen der Form: V = {mX} / {dX} = {=mX/dX:1} cm³."),
          w("m = {dY}·{=mX/dX:1} = {=mX*dY/dX:1} g.", "m = {dY}·{=mX/dX:1} = {=mX*dY/dX:1} g.", "m = {dY}·{=mX/dX:1} = {=mX*dY/dX:1} g.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
