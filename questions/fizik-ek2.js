// FİZİK · Ek şablonlar 2 (Maarif 2026): kütle çekimi, atom, momentum, basit harmonik hareket,
//   elektrostatik, fizik bilimi, vektörler, manyetizma, kaldırma kuvveti, modern fizik, tork.
// Tüm sorular ve metinler bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından
// alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Her bölümün adım adım çözümleri bölümün sonundaki QB.solve bloğundadır.  g = 10 m/s², π = 3.

// ===================== KÜTLE ÇEKİMİ · ATOM · MOMENTUM =====================
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", ...t });
  const V = (q, right, wrong, why) => ({ q, right, wrong, why });

  // ---------- kütle çekimi ----------
  const yukFig = (ad) => (v, f) => {
    const s = f.svg(340, 190), cx = 62, cy = 90, R = 40, sx = 272, sy = 90;
    const a = -35 * Math.PI / 180;
    s.add(f.gezegen(cx, cy, R, f.t({ tr: "Dünya", en: "Earth", de: "Erde" }), { ic: false }),
      f.line(cx, cy, cx + R * Math.cos(a), cy + R * Math.sin(a), "thin"), f.text(cx + 22 * Math.cos(a) + 3, cy + 22 * Math.sin(a) - 8, "R", { cls: "mut", halo: true }),
      f.dashed(cx + R, cy, cx + R, 150), f.dashed(sx, sy + 12, sx, 150), f.dimH(cx + R, sx, 150, "h = " + f.$("k") + "R", true),
      f.uydu(sx, sy, f.t(ad), { yon: -1 }), f.arrow(sx - 18, sy, sx - 78, sy, "acc", 8), f.text(sx - 48, sy + 12, "F", { cls: "b", halo: true }));
    return s;
  };
  const yukFig2 = (v, f) => {
    const s = f.svg(340, 230), cx = 170, cy = 118, mk = Math.max(v.k1, v.k2), sc = 85 / (1 + mk), c = Math.SQRT1_2;
    s.add(f.yorunge(cx, cy, (1 + v.k1) * sc), f.yorunge(cx, cy, (1 + v.k2) * sc), f.gezegen(cx, cy, sc, "", {}),
      f.uydu(cx + (1 + v.k1) * sc * c, cy - (1 + v.k1) * sc * c, "", { ac: -45 }), f.text(cx + (1 + v.k1) * sc * c + 4, cy - (1 + v.k1) * sc * c - 15, "1", { cls: "b", halo: true }),
      f.uydu(cx - (1 + v.k2) * sc * c, cy + (1 + v.k2) * sc * c, "", { ac: -45 }), f.text(cx - (1 + v.k2) * sc * c - 4, cy + (1 + v.k2) * sc * c + 15, "2", { cls: "b", halo: true }),
      f.text(cx, 14, f.t({ tr: "Aynı uydunun iki yörüngesi (ölçekli)", en: "Two orbits of the same satellite (to scale)", de: "Zwei Bahnen desselben Satelliten (maßstäblich)" }), { cls: "mut", halo: true }),
      f.text(cx, 216, "h₁ = " + f.$("k1") + "R,   h₂ = " + f.$("k2") + "R", { cls: "mut", halo: true }));
    return s;
  };
  add({
    id: "fiz12-kutle-cekim-yukseklik", topic: "kutlecekim", grade: 12, level: 2,
    vars: { Gw: { values: [720, 1440, 2160, 2880] }, k: { values: [0.5, 1, 2, 3] }, F: "Gw / ((1 + k) ^ 2)" },
    answer: "F", unit: "N",
    distractors: ["Gw / (k * k)", "Gw / (1 + k)", "Gw", "Gw / (1 + k * k)"],
    text: T(
      "Yer yüzeyinde ağırlığı {Gw} N olan bir uydu, yüzeyden Dünya yarıçapının {k} katı kadar yükseklikteki dairesel bir yörüngeye yerleştiriliyor. Uyduya bu yörüngede etki eden kütle çekim kuvveti kaç N olur?",
      "A satellite weighs {Gw} N on the Earth's surface. It is placed in a circular orbit at a height of {k} times the Earth's radius above the surface. What is the gravitational force on the satellite in this orbit, in N?",
      "Ein Satellit hat an der Erdoberfläche die Gewichtskraft {Gw} N. Er wird auf eine Kreisbahn in einer Höhe von {k} Erdradien über der Oberfläche gebracht. Wie groß ist die Gravitationskraft auf den Satelliten auf dieser Bahn in N?",
    ),
    scenarios: [
      {},
      { // 2: GPS uydusu (≈3,2R)
        figure: yukFig({ tr: "GPS uydusu", en: "GPS satellite", de: "GPS-Satellit" }),
        vars: { Gw: { values: [17640, 21168, 24696] }, k: { values: [3.2] }, F: "Gw / ((1 + k) ^ 2)" },
        text: T("Yer yüzeyinde ağırlığı {Gw} N olan bir GPS uydusu, yüzeyden Dünya yarıçapının {k} katı kadar yükseklikteki dairesel bir yörüngede dolanıyor. Uyduya bu yörüngede etki eden kütle çekim kuvveti kaç N'dir?",
          "A GPS satellite weighs {Gw} N on the Earth's surface. It orbits in a circle at a height of {k} times the Earth's radius above the surface. What is the gravitational force on the satellite in this orbit, in N?",
          "Ein GPS-Satellit hat an der Erdoberfläche die Gewichtskraft {Gw} N. Er umkreist die Erde in einer Höhe von {k} Erdradien über der Oberfläche. Wie groß ist die Gravitationskraft auf den Satelliten auf dieser Bahn in N?"),
      },
      { // 3: ters soru: çekim kuvveti 1/n'e inince yükseklik
        figure: yukFig({ tr: "uzay aracı", en: "spacecraft", de: "Raumfahrzeug" }),
        vars: { Gw: { values: [3600, 7200, 10800] }, n: { values: [4, 9, 16, 25] }, F: "Gw / n", k: "sqrt(n) - 1" },
        answer: "k", unit: { tr: "R", en: "R", de: "R" }, decimals: 0,
        distractors: ["n", "n - 1", "sqrt(n)", "(n - 1) / 2"],
        text: T("Yer yüzeyinde ağırlığı {Gw} N olan bir uzay aracı Dünya'dan uzaklaştırılıyor. Dünya'nın araca uyguladığı çekim kuvveti {F} N'a düştüğünde araç, yüzeyden Dünya yarıçapının (R) kaç katı yüksekliktedir? (Cevabı R cinsinden, kaç R olarak veriniz.)",
          "A spacecraft that weighs {Gw} N on the Earth's surface is moving away from the Earth. When the Earth's gravitational force on it has dropped to {F} N, at what height above the surface is it, in units of the Earth's radius R? (Give the answer as a multiple of R.)",
          "Ein Raumfahrzeug mit der Gewichtskraft {Gw} N an der Erdoberfläche entfernt sich von der Erde. Wenn die Gravitationskraft der Erde auf es auf {F} N gesunken ist, in welcher Höhe über der Oberfläche befindet es sich, in Vielfachen des Erdradius R? (Gib das Ergebnis als Vielfaches von R an.)"),
        steps: { tr: ["Çekim kuvveti merkeze olan uzaklığın karesiyle ters orantılı: F = G<sub>w</sub>·(R / r)².", "{F} = {Gw}·(R / r)² → (r / R)² = {Gw} / {F} = {n} → r = {=sqrt(n)}·R.", "Yükseklik h = r − R = {k}·R. (r'yi yükseklik sanmak yanlış: {=sqrt(n)}R merkezden uzaklıktır.)"],
          en: ["Gravity is inversely proportional to the square of the distance from the centre: F = G<sub>w</sub>·(R / r)².", "{F} = {Gw}·(R / r)² → (r / R)² = {Gw} / {F} = {n} → r = {=sqrt(n)}·R.", "Height h = r − R = {k}·R. (Taking r as the height is wrong: {=sqrt(n)}R is the distance from the centre.)"],
          de: ["Die Gravitation ist umgekehrt proportional zum Quadrat des Abstands vom Mittelpunkt: F = G<sub>w</sub>·(R / r)².", "{F} = {Gw}·(R / r)² → (r / R)² = {Gw} / {F} = {n} → r = {=sqrt(n)}·R.", "Höhe h = r − R = {k}·R. (r als Höhe zu nehmen ist falsch: {=sqrt(n)}R ist der Abstand vom Mittelpunkt.)"] },
      },
      { // 4: aynı uydunun iki yörüngesi
        figure: yukFig2,
        vars: { k1: { values: [1, 2, 3] }, k2: { values: [3, 5, 7] }, F1: { values: [1800, 3600, 7200] }, F2: "F1 * ((1 + k1) / (1 + k2)) ^ 2" },
        where: ["k2 > k1", "abs(F2 * 100 - round(F2 * 100)) < 0.000001"],
        answer: "F2", unit: "N", decimals: 2,
        distractors: ["F1 * (1 + k1) / (1 + k2)", "F1 * (k1 / k2) ^ 2", "F1 * k1 / k2", "F1"],
        text: T("Bir gözlem uydusu, yüzeyden Dünya yarıçapının {k1} katı yükseklikteki dairesel yörüngede dolanırken Dünya'nın ona uyguladığı çekim kuvveti {F1} N'dur. Uydu, itki sistemiyle yüzeyden Dünya yarıçapının {k2} katı yükseklikteki yeni bir dairesel yörüngeye çıkarılıyor. Yeni yörüngede çekim kuvveti kaç N olur?",
          "While an observation satellite orbits {k1} Earth radii above the surface, the Earth's gravitational force on it is {F1} N. Using its thrusters the satellite is raised to a new circular orbit {k2} Earth radii above the surface. What is the gravitational force on it in the new orbit, in N?",
          "Solange ein Beobachtungssatellit {k1} Erdradien über der Oberfläche kreist, beträgt die Gravitationskraft der Erde auf ihn {F1} N. Mit seinem Antrieb wird er auf eine neue Kreisbahn in {k2} Erdradien Höhe über der Oberfläche gehoben. Wie groß ist die Gravitationskraft auf ihn auf der neuen Bahn, in N?"),
        steps: { tr: ["Merkeze uzaklıklar: r₁ = R + {k1}R = {=1+k1}R ve r₂ = R + {k2}R = {=1+k2}R (yükseklik değil, merkezden uzaklık kullanılır).", "F ∝ 1 / r² → F₂ = F₁·(r₁ / r₂)² = {F1} · ({=1+k1} / {=1+k2})².", "F₂ = {F2:2} N."],
          en: ["Distances from the centre: r₁ = R + {k1}R = {=1+k1}R and r₂ = R + {k2}R = {=1+k2}R (use the distance from the centre, not the height).", "F ∝ 1 / r² → F₂ = F₁·(r₁ / r₂)² = {F1} · ({=1+k1} / {=1+k2})².", "F₂ = {F2:2} N."],
          de: ["Abstände vom Mittelpunkt: r₁ = R + {k1}R = {=1+k1}R und r₂ = R + {k2}R = {=1+k2}R (Abstand vom Mittelpunkt verwenden, nicht die Höhe).", "F ∝ 1 / r² → F₂ = F₁·(r₁ / r₂)² = {F1} · ({=1+k1} / {=1+k2})².", "F₂ = {F2:2} N."] },
      },
      { // 5: yüzey g'sinden yükseklikteki g (başka gezegen)
        figure: yukFig({ tr: "gözlem aracı", en: "survey craft", de: "Erkundungsfahrzeug" }),
        vars: { g0: { values: [3.6, 4] }, k: { values: [0.5, 2, 3] }, g: "g0 / ((1 + k) ^ 2)" },
        where: ["abs(g * 1000 - round(g * 1000)) < 0.000001"],
        answer: "g", unit: "m/s²", decimals: 3,
        distractors: ["g0 / (k * k)", "g0 / (1 + k)", "g0", "g0 / (1 + k * k)"],
        text: T("Mars benzeri bir gezegenin yüzeyindeki çekim ivmesi {g0} m/s²'dir. Gezegenin çevresinde, yüzeyden gezegen yarıçapının {k} katı yükseklikte dolanan bir gözlem aracının bulunduğu yerde çekim ivmesi kaç m/s²'dir?",
          "The gravitational acceleration at the surface of a Mars-like planet is {g0} m/s². What is the gravitational acceleration at the position of a survey craft orbiting {k} planetary radii above the surface?",
          "Die Fallbeschleunigung an der Oberfläche eines marsähnlichen Planeten beträgt {g0} m/s². Wie groß ist die Fallbeschleunigung am Ort eines Erkundungsfahrzeugs, das {k} Planetenradien über der Oberfläche kreist?"),
        steps: { tr: ["Çekim ivmesi merkeze olan uzaklığın karesiyle ters orantılıdır: g = g<sub>0</sub>·(R / r)².", "r = R + {k}R = {=1+k}R olduğundan g = {g0} / {=1+k}² = {g0} / {=(1+k)*(1+k)}.", "g = {g:3} m/s²."],
          en: ["Gravitational acceleration is inversely proportional to the square of the distance from the centre: g = g<sub>0</sub>·(R / r)².", "With r = R + {k}R = {=1+k}R: g = {g0} / {=1+k}² = {g0} / {=(1+k)*(1+k)}.", "g = {g:3} m/s²."],
          de: ["Die Fallbeschleunigung ist umgekehrt proportional zum Quadrat des Abstands vom Mittelpunkt: g = g<sub>0</sub>·(R / r)².", "Mit r = R + {k}R = {=1+k}R: g = {g0} / {=1+k}² = {g0} / {=(1+k)*(1+k)}.", "g = {g:3} m/s²."] },
      },
    ],
  });

  add({
    id: "fiz12-kutle-cekim-gezegen-ozkutle", topic: "kutlecekim", grade: 12, level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { n: { values: [0.5, 2, 3, 4] }, dd: { values: [0.5, 2, 3] }, g: "10 * n * dd" },
    where: "n * dd != 1",
    answer: "g", unit: "m/s²",
    distractors: ["10 * dd / n", "10 * n * n * dd", "10 * n / dd", "10 * dd"],
    text: T(
      "Küre biçimli bir gezegenin yarıçapı Dünya'nın yarıçapının {n} katı, ortalama özkütlesi ise Dünya'nın ortalama özkütlesinin {dd} katıdır. Dünya yüzeyinde çekim ivmesi 10 m/s² olduğuna göre bu gezegenin yüzeyindeki çekim ivmesi kaç m/s² olur?",
      "A spherical planet has a radius {n} times the Earth's radius and an average density {dd} times the Earth's average density. The gravitational acceleration on the Earth's surface is 10 m/s². What is the gravitational acceleration on the surface of this planet in m/s²?",
      "Ein kugelförmiger Planet hat den {n}-fachen Erdradius und die {dd}-fache mittlere Dichte der Erde. An der Erdoberfläche beträgt die Fallbeschleunigung 10 m/s². Wie groß ist die Fallbeschleunigung an der Oberfläche dieses Planeten in m/s²?",
    ),
    scenarios: [
      {},
      { // 2: Merkür benzeri yoğun küçük gezegen
        vars: { n: { values: [0.4, 0.5] }, dd: { values: [0.8, 1.2] }, g: "10 * n * dd" },
        text: T("Bir uzay aracı, Dünya'nın yarıçapının {n} katı yarıçaplı, Dünya'nın ortalama özkütlesinin {dd} katı özkütleli Merkür benzeri küre biçimli bir gezegenin yüzeyine iniyor. Aracın bırakılan bir aleti, yüzeyde hangi ivmeyle düşer? (Dünya yüzeyinde g = 10 m/s²; atmosfer yok, dönme önemsiz; cevabı m/s² olarak yazınız.)",
          "A spherical, Mercury-like planet has a radius {n} times the Earth's radius and an average density {dd} times the Earth's average density. The gravitational acceleration on the Earth's surface is 10 m/s². What is the gravitational acceleration on the surface of this planet in m/s²?",
          "Ein kugelförmiger, merkurähnlicher Planet hat den {n}-fachen Erdradius und die {dd}-fache mittlere Dichte der Erde. An der Erdoberfläche beträgt die Fallbeschleunigung 10 m/s². Wie groß ist die Fallbeschleunigung an der Oberfläche dieses Planeten in m/s²?"),
      },
      { // 3: gaz devi (bulut tepesi)
        vars: { n: { values: [8, 10] }, dd: { values: [0.2, 0.25] }, g: "10 * n * dd" },
        text: T("Bir sonda, gaz devi bir gezegenin bulut tepelerine yaklaşıyor. Gezegen küre biçimli; bulut tepelerine kadar yarıçapı Dünya'nınkinin {n} katı, ortalama özkütlesi Dünya'nınkinin {dd} katı. Dünya'da yüzey çekim ivmesi 10 m/s² ise sondanın bulut tepelerindeki çekim ivmesi kaç m/s² olur?",
          "A spherical, Jupiter-like gas giant has a radius (up to its cloud tops) {n} times the Earth's radius and an average density {dd} times the Earth's average density. The gravitational acceleration on the Earth's surface is 10 m/s². What is the gravitational acceleration at the cloud tops of this planet in m/s²?",
          "Ein kugelförmiger, jupiterähnlicher Gasriese hat (bis zu den Wolkenobergrenzen) den {n}-fachen Erdradius und die {dd}-fache mittlere Dichte der Erde. An der Erdoberfläche beträgt die Fallbeschleunigung 10 m/s². Wie groß ist die Fallbeschleunigung an den Wolkenobergrenzen dieses Planeten in m/s²?"),
      },
      { // 4: Ay benzeri kayalık uydu
        vars: { n: { values: [0.25, 0.3] }, dd: { values: [0.5, 0.6] }, g: "10 * n * dd" },
        text: T("Bir kâşif, Ay benzeri küçük kayalık bir cisme ineceğini düşünüyor. Cisim küre biçimli olup Dünya'nınkinin {n} katı yarıçapa ve {dd} katı özkütleye sahip. Dünya'da g = 10 m/s² alındığına göre kâşifin cismin yüzeyinde ölçeceği çekim ivmesi kaç m/s² olur?",
          "A spherical, Moon-like satellite has a radius {n} times the Earth's radius and an average density {dd} times the Earth's average density. The gravitational acceleration on the Earth's surface is 10 m/s². What is the gravitational acceleration on the surface of this moon in m/s²?",
          "Ein kugelförmiger, mondähnlicher Himmelskörper hat den {n}-fachen Erdradius und die {dd}-fache mittlere Dichte der Erde. An der Erdoberfläche beträgt die Fallbeschleunigung 10 m/s². Wie groß ist die Fallbeschleunigung an der Oberfläche dieses Mondes in m/s²?"),
      },
      { // 5: dinamometre okuması (model genişler: W = W0 · n · dd)
        vars: { n: { values: [0.5, 2, 3, 4] }, dd: { values: [0.5, 2, 3] }, W0: { values: [400, 600, 800] }, W: "W0 * n * dd" },
        where: ["n != dd"],
        answer: "W", unit: "N", decimals: 0,
        distractors: ["W0 * dd / n", "W0 * n * n * dd", "W0 * n", "W0 * dd"],
        text: T("Dünya'da dinamometreyle ağırlığı {W0} N ölçülen bir astronot, yarıçapı Dünya'nınkinin {n} katı ve ortalama özkütlesi Dünya'nınkinin {dd} katı olan küre biçimli bir gezegenin yüzeyinde aynı dinamometreyle tartılıyor. Dinamometre kaç N gösterir?",
          "An astronaut whose weight is measured as {W0} N on Earth with a spring balance is weighed with the same balance on the surface of a spherical planet whose radius is {n} times Earth's and whose average density is {dd} times Earth's. What does the balance read, in N?",
          "Ein Astronaut, dessen Gewichtskraft auf der Erde mit einer Federwaage zu {W0} N gemessen wird, wird mit derselben Waage auf der Oberfläche eines kugelförmigen Planeten gewogen, dessen Radius das {n}-Fache und dessen mittlere Dichte das {dd}-Fache der Erde beträgt. Was zeigt die Waage an, in N?"),
        steps: { tr: ["g = G·M/R² ve M = ρ·(4/3)πR³ olduğundan g = (4/3)πGρ·R: g, özkütle ve yarıçapla doğru orantılıdır.", "g<sub>gezegen</sub> / g<sub>Dünya</sub> = {n} · {dd} = {=n*dd}. Kütle sabit olduğundan ağırlık da aynı oranda değişir.", "W = {W0} · {=n*dd} = {W} N."],
          en: ["g = G·M/R² and M = ρ·(4/3)πR³, so g = (4/3)πGρ·R: g is proportional to density and radius.", "g<sub>planet</sub> / g<sub>Earth</sub> = {n} · {dd} = {=n*dd}. The mass stays the same, so the weight changes by the same factor.", "W = {W0} · {=n*dd} = {W} N."],
          de: ["g = G·M/R² und M = ρ·(4/3)πR³, also g = (4/3)πGρ·R: g ist proportional zur Dichte und zum Radius.", "g<sub>Planet</sub> / g<sub>Erde</sub> = {n} · {dd} = {=n*dd}. Die Masse bleibt gleich, die Gewichtskraft ändert sich um denselben Faktor.", "W = {W0} · {=n*dd} = {W} N."] },
      },
    ],
  });

  const orbFig2 = (ad1, ad2, pl) => (v, f) => {
    const s = f.svg(340, 230), cx = 170, cy = 115, rK = 50, rL = Math.max(24, Math.min(88, rK + 12 * Math.log2(v.n)));
    s.add(f.yorunge(cx, cy, rK), f.yorunge(cx, cy, rL), f.gezegen(cx, cy, 9, "", {}),
      f.text(cx, cy + 20, f.t(pl), { cls: "mut", halo: true }),
      f.uydu(cx + rK * 0.7, cy - rK * 0.7, "K", { ac: -45 }), f.uydu(cx - rL * 0.7, cy + rL * 0.7, "L", { ac: -45, yon: 1 }),
      f.text(cx, 18, f.t(ad1), { cls: "mut", halo: true }), f.text(cx, 214, "r(L) = " + f.$("n") + " · r(K)", { cls: "mut", halo: true }));
    return s;
  };
  add({
    id: "fiz12-uydu-hiz-oran", topic: "kutlecekim", grade: 12, level: 2,
    vars: { vK: { values: [3, 6, 8, 12, 24] }, n: { values: [0.25, 4, 9, 16] }, v: "vK / sqrt(n)" },
    answer: "v", decimals: 2, unit: "km/s",
    distractors: ["vK / n", "vK * sqrt(n)", "vK * n", "vK"],
    text: T(
      "K ve L uyduları aynı gezegen çevresinde dairesel yörüngelerde dolanıyor. L uydusunun yörünge yarıçapı, K uydusununkinin {n} katıdır. K uydusunun yörünge sürati {vK} km/s olduğuna göre L uydusunun yörünge sürati kaç km/s'dir?",
      "Satellites K and L move in circular orbits around the same planet. The orbital radius of L is {n} times that of K. The orbital speed of K is {vK} km/s. What is the orbital speed of L in km/s?",
      "Die Satelliten K und L umkreisen denselben Planeten auf Kreisbahnen. Der Bahnradius von L ist {n}-mal so groß wie der von K. K hat die Bahngeschwindigkeit {vK} km/s. Wie groß ist die Bahngeschwindigkeit von L in km/s?",
    ),
    scenarios: [
      {},
      { // 2: Dünya çevresinde iki uydu
        figure: orbFig2({ tr: "Dünya çevresinde iki uydu", en: "Two satellites around Earth", de: "Zwei Satelliten um die Erde" }, null, { tr: "Dünya", en: "Earth", de: "Erde" }),
        vars: { vK: { values: [7.2, 7.6, 8] }, n: { values: [4, 9] }, v: "vK / sqrt(n)" },
        text: T("Bir haberleşme şirketi, Dünya çevresindeki iki uydusunu karşılaştırıyor: alçaktaki K uydusu {vK} km/s süratle dolanıyor, L uydusunun yörüngesinin yarıçapı ise K'nınkinin {n} katı. Yörüngeler dairesel ve aynı düzlemde olduğuna göre L'nin yörünge sürati kaç km/s'dir?",
          "Satellites K and L orbit the Earth in the same plane on circular orbits. The orbital radius of L is {n} times that of K. The orbital speed of K is {vK} km/s. What is the orbital speed of L in km/s?",
          "Die Satelliten K und L umkreisen die Erde in derselben Ebene auf Kreisbahnen. Der Bahnradius von L ist {n}-mal so groß wie der von K. K hat die Bahngeschwindigkeit {vK} km/s. Wie groß ist die Bahngeschwindigkeit von L in km/s?"),
      },
      { // 3: dev gezegenin iki uydusu
        figure: orbFig2({ tr: "Dev gezegenin iki uydusu", en: "Two moons of a giant planet", de: "Zwei Monde eines Riesenplaneten" }, null, { tr: "gezegen", en: "planet", de: "Planet" }),
        vars: { vK: { values: [10, 12, 15, 18] }, n: { values: [4, 9, 16] }, v: "vK / sqrt(n)" },
        text: T("K ve L, dev bir gezegenin iki küçük uydusu. L'nin yörünge yarıçapı K'ninkinin {n} katı; K'nin yörünge sürati {vK} km/s. Dairesel yörüngeler varsayılırsa L kaç km/s süratle ilerler?",
          "Moons K and L of a giant planet move on circular orbits. The orbital radius of L is {n} times that of K. The orbital speed of K is {vK} km/s. What is the orbital speed of L in km/s?",
          "Die Monde K und L eines Riesenplaneten bewegen sich auf Kreisbahnen. Der Bahnradius von L ist {n}-mal so groß wie der von K. K hat die Bahngeschwindigkeit {vK} km/s. Wie groß ist die Bahngeschwindigkeit von L in km/s?"),
      },
      { // 4: Mars çevresinde, L daha içeride
        figure: orbFig2({ tr: "Mars çevresinde iki küçük uydu", en: "Two small moons around Mars", de: "Zwei kleine Monde um den Mars" }, null, { tr: "Mars", en: "Mars", de: "Mars" }),
        vars: { vK: { values: [1.2, 1.8, 2.4] }, n: { values: [0.25, 0.64, 0.81] }, v: "vK / sqrt(n)" },
        text: T("Mars çevresinde dolanan iki küçük uydudan L'nin yörünge yarıçapı, K uydusununkinin {n} katıdır. K uydusunun yörünge sürati {vK} km/s olduğuna göre L uydusunun yörünge sürati kaç km/s'dir? (Yörüngeler dairesel kabul ediliyor.)",
          "Of two small moons orbiting Mars, the orbital radius of L is {n} times that of K. The orbital speed of K is {vK} km/s. What is the orbital speed of L in km/s? (Take the orbits to be circular.)",
          "Von zwei kleinen Marsmonden hat L den {n}-fachen Bahnradius von K. K hat die Bahngeschwindigkeit {vK} km/s. Wie groß ist die Bahngeschwindigkeit von L in km/s? (Die Bahnen werden als kreisförmig angenommen.)"),
      },
      { // 5: yüzey çekim ivmesi ve yarıçaptan yörünge sürati (model değişir)
        vars: { p: { min: 1, max: 3 }, g0: "pick(p, 10, 4, 1.6)", R: "pick(p, 6400, 3400, 1700)", n: { values: [4, 9, 16] }, v: "sqrt(g0 * R * 1000 / n) / 1000" },
        answer: "v", decimals: 2, unit: "km/s",
        distractors: ["sqrt(g0 * R * 1000) / 1000", "v * n", "v / n", "v * v"],
        text: T("Yarıçapı {R} km olan {if:p == 1|Dünya benzeri|{if:p == 2|Mars benzeri|Ay benzeri}} bir gök cisminin yüzeyinde çekim ivmesi {g0} m/s²'dir. Bu cismin çevresinde, merkezden {n}·R uzaklıkta dairesel yörüngede dolanan bir uydunun sürati kaç km/s'dir? (R: cismin yarıçapı)",
          "On the surface of a {if:p == 1|Earth-like|{if:p == 2|Mars-like|Moon-like}} body of radius {R} km the gravitational acceleration is {g0} m/s². What is the speed, in km/s, of a satellite in a circular orbit {n}·R from the centre of this body? (R: radius of the body)",
          "Auf der Oberfläche eines {if:p == 1|erdähnlichen|{if:p == 2|marsähnlichen|mondähnlichen}} Körpers mit dem Radius {R} km beträgt die Fallbeschleunigung {g0} m/s². Wie groß ist die Geschwindigkeit eines Satelliten auf einer Kreisbahn im Abstand {n}·R vom Mittelpunkt dieses Körpers, in km/s? (R: Radius des Körpers)"),
        steps: { tr: ["Çekim kuvveti merkezcil kuvvettir: m·g(r) = m·v²/r ve g(r) = g<sub>0</sub>·(R/r)², dolayısıyla v = √(g<sub>0</sub>·R²/r).", "r = {n}·R için v = √(g<sub>0</sub>·R / {n}) = √({g0} · {=R*1000} / {n}) m/s.", "v = {v:2} km/s."],
          en: ["Gravity provides the centripetal force: m·g(r) = m·v²/r with g(r) = g<sub>0</sub>·(R/r)², so v = √(g<sub>0</sub>·R²/r).", "For r = {n}·R: v = √(g<sub>0</sub>·R / {n}) = √({g0} · {=R*1000} / {n}) m/s.", "v = {v:2} km/s."],
          de: ["Die Gravitation liefert die Zentripetalkraft: m·g(r) = m·v²/r mit g(r) = g<sub>0</sub>·(R/r)², also v = √(g<sub>0</sub>·R²/r).", "Für r = {n}·R: v = √(g<sub>0</sub>·R / {n}) = √({g0} · {=R*1000} / {n}) m/s.", "v = {v:2} km/s."] },
      },
    ],
  });

  const kepFig = (cen, mov, yildiz, ee = 0.6) => (v, f) => {
    const s = f.svg(340, 210), fx = 230, fy = 105, a = 110, e = ee;
    const o = f.yorungeOdak(fx, fy, a, e), kx = fx + a * (1 - e), lx = fx - a * (1 + e), P = o.nokta(2.5);
    s.add(o.svg, f.dashed(fx, fy, kx, fy), f.dashed(fx, fy, lx, fy),
      f.gezegen(fx, fy, 10, "", { yildiz }), f.text(fx, fy + (yildiz ? 28 : 22), f.t(cen), { cls: "mut", halo: true }),
      f.circle(kx, fy, 4, "dot"), f.text(kx + 12, fy - 2, "K", { cls: "b", halo: true }),
      f.circle(lx, fy, 4, "dot"), f.text(lx - 12, fy - 2, "L", { cls: "b", halo: true }),
      f.circle(P[0], P[1], 5, "obj"), f.text(P[0], P[1] - 14, f.t(mov), { cls: "mut", halo: true }));
    return s;
  };
  add({
    id: "fiz12-kepler-yargi", topic: "kutlecekim", grade: 12, level: 2,
    vars: { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
    where: "s1 + s2 + s3 >= 1",
    statements: [
      { text: T("Gezegenin sürati {if:s1|K|L} noktasında daha büyüktür.", "The planet's speed is greater at point {if:s1|K|L}.", "Die Geschwindigkeit des Planeten ist im Punkt {if:s1|K|L} größer."), truth: "s1" },
      { text: T("Gezegeni Güneş'e birleştiren doğru, eşit sürelerde {if:s2|eşit alanlar|eşit uzunlukta yaylar} tarar.", "The line joining the planet to the Sun sweeps out {if:s2|equal areas|arcs of equal length} in equal times.", "Die Verbindungslinie Planet–Sonne überstreicht in gleichen Zeiten {if:s2|gleiche Flächen|gleich lange Bögen}."), truth: "s2" },
      { text: T("Gezegene etki eden çekim kuvveti K noktasında L noktasındakinden {if:s3|büyüktür|küçüktür}.", "The gravitational force on the planet is {if:s3|greater|smaller} at K than at L.", "Die Gravitationskraft auf den Planeten ist in K {if:s3|größer|kleiner} als in L."), truth: "s3" },
    ],
    text: T(
      "Bir gezegen Güneş çevresinde eliptik bir yörüngede dolanıyor. K noktası yörüngenin Güneş'e en yakın, L noktası ise en uzak noktasıdır. Buna göre,",
      "A planet moves around the Sun in an elliptical orbit. Point K is the point of the orbit closest to the Sun and point L the farthest.",
      "Ein Planet umläuft die Sonne auf einer Ellipsenbahn. K ist der sonnennächste, L der sonnenfernste Punkt der Bahn.",
    ),
    scenarios: [
      {},
      { // 2: Halley benzeri kuyruklu yıldız
        figure: kepFig({ tr: "Güneş", en: "Sun", de: "Sonne" }, { tr: "kuyruklu yıldız", en: "comet", de: "Komet" }, true),
        text: T("Halley benzeri bir kuyruklu yıldız, Güneş'e en yakın K noktasından geçtikten sonra çok uzun eliptik yörüngesinin Güneş'ten en uzak L noktasına doğru uzaklaşıyor. Kuyruklu yıldızın bu yörüngedeki hareketi için,",
          "A Halley-like comet moves around the Sun on a very long, elliptical orbit. Point K is the point of the orbit closest to the Sun and point L the farthest.",
          "Ein halleyähnlicher Komet umläuft die Sonne auf einer sehr langgestreckten Ellipsenbahn. K ist der sonnennächste, L der sonnenfernste Punkt der Bahn."),
        statements: [
          { text: T("Kuyruklu yıldızın sürati {if:s1|K|L} noktasında daha büyüktür.", "The comet's speed is greater at point {if:s1|K|L}.", "Die Geschwindigkeit des Kometen ist im Punkt {if:s1|K|L} größer.") },
          { text: T("Kuyruklu yıldızı Güneş'e birleştiren doğru, eşit sürelerde {if:s2|eşit alanlar|eşit uzunlukta yaylar} tarar.", "The line joining the comet to the Sun sweeps out {if:s2|equal areas|arcs of equal length} in equal times.", "Die Verbindungslinie Komet–Sonne überstreicht in gleichen Zeiten {if:s2|gleiche Flächen|gleich lange Bögen}.") },
          { text: T("Kuyruklu yıldıza etki eden çekim kuvveti K noktasında L noktasındakinden {if:s3|büyüktür|küçüktür}.", "The gravitational force on the comet is {if:s3|greater|smaller} at K than at L.", "Die Gravitationskraft auf den Kometen ist in K {if:s3|größer|kleiner} als in L.") },
        ],
      },
      { // 3: Dünya'nın yörüngesi (basıklık abartılı)
        figure: kepFig({ tr: "Güneş", en: "Sun", de: "Sonne" }, { tr: "Dünya", en: "Earth", de: "Erde" }, true, 0.3),
        text: T("Dünya, Güneş çevresinde hafif basık bir elips biçimli yörüngede dolanır (şekilde basıklık abartılı çizilmiştir). K noktası Dünya'nın Güneş'e en yakın, L noktası ise en uzak olduğu noktadır. Buna göre,",
          "The Earth moves around the Sun on a slightly flattened elliptical orbit (the flattening is exaggerated in the figure). Point K is where the Earth is closest to the Sun and point L where it is farthest. Therefore,",
          "Die Erde umläuft die Sonne auf einer leicht abgeflachten Ellipsenbahn (in der Zeichnung ist die Abflachung übertrieben). K ist der Punkt der größten, L der Punkt der kleinsten Nähe zur Sonne. Damit gilt:"),
        statements: [
          { text: T("Dünya'nın yörünge sürati {if:s1|K|L} noktasında daha büyüktür.", "The Earth's orbital speed is greater at point {if:s1|K|L}.", "Die Bahngeschwindigkeit der Erde ist im Punkt {if:s1|K|L} größer.") },
          { text: T("Dünya'yı Güneş'e birleştiren doğru, eşit sürelerde {if:s2|eşit alanlar|eşit uzunlukta yaylar} tarar.", "The line joining the Earth to the Sun sweeps out {if:s2|equal areas|arcs of equal length} in equal times.", "Die Verbindungslinie Erde–Sonne überstreicht in gleichen Zeiten {if:s2|gleiche Flächen|gleich lange Bögen}.") },
          { text: T("Dünya'ya etki eden çekim kuvveti K noktasında L noktasındakinden {if:s3|büyüktür|küçüktür}.", "The gravitational force on the Earth is {if:s3|greater|smaller} at K than at L.", "Die Gravitationskraft auf die Erde ist in K {if:s3|größer|kleiner} als in L.") },
        ],
      },
      { // 4: eliptik yörüngedeki yapay uydu (yerberi/yerotu)
        figure: kepFig({ tr: "Dünya", en: "Earth", de: "Erde" }, { tr: "uydu", en: "satellite", de: "Satellit" }, false),
        text: T("Bir haberleşme uydusu, Dünya çevresinde eliptik bir yörüngede dolanıyor. K noktası uydunun Dünya'ya en yakın, L noktası ise en uzak olduğu noktadır. Uyduya yalnız Dünya'nın çekim kuvveti etki ettiğine göre,",
          "A communications satellite moves around the Earth on an elliptical orbit. Point K is where the satellite is closest to the Earth and point L where it is farthest. Only the Earth's gravity acts on the satellite. Therefore,",
          "Ein Kommunikationssatellit umläuft die Erde auf einer Ellipsenbahn. K ist der Punkt der größten, L der Punkt der geringsten Annäherung an die Erde. Auf den Satelliten wirkt nur die Gravitation der Erde. Damit gilt:"),
        statements: [
          { text: T("Uydunun sürati {if:s1|K|L} noktasında daha büyüktür.", "The satellite's speed is greater at point {if:s1|K|L}.", "Die Geschwindigkeit des Satelliten ist im Punkt {if:s1|K|L} größer.") },
          { text: T("Uyduyu Dünya'ya birleştiren doğru, eşit sürelerde {if:s2|eşit alanlar|eşit uzunlukta yaylar} tarar.", "The line joining the satellite to the Earth sweeps out {if:s2|equal areas|arcs of equal length} in equal times.", "Die Verbindungslinie Satellit–Erde überstreicht in gleichen Zeiten {if:s2|gleiche Flächen|gleich lange Bögen}.") },
          { text: T("Uyduya etki eden çekim kuvveti K noktasında L noktasındakinden {if:s3|büyüktür|küçüktür}.", "The gravitational force on the satellite is {if:s3|greater|smaller} at K than at L.", "Die Gravitationskraft auf den Satelliten ist in K {if:s3|größer|kleiner} als in L.") },
        ],
      },
      { // 5: Merkür (belirgin eliptik yörünge)
        figure: kepFig({ tr: "Güneş", en: "Sun", de: "Sonne" }, { tr: "Merkür", en: "Mercury", de: "Merkur" }, true, 0.45),
        text: T("Merkür'ün Güneş çevresindeki yörüngesi diğer gezegenlerinkine göre belirgin biçimde basıktır. K noktasında Merkür Güneş'e en yakın, L noktasında ise en uzaktır (şekil ölçekli değildir). Merkür'ün bu yörüngedeki hareketi için,",
          "Mercury's orbit around the Sun is noticeably more flattened than those of the other planets. At point K Mercury is closest to the Sun and at point L farthest (the figure is not to scale). For Mercury's motion on this orbit,",
          "Merkurs Bahn um die Sonne ist deutlich stärker abgeflacht als die der anderen Planeten. Im Punkt K ist Merkur der Sonne am nächsten, im Punkt L am fernsten (die Zeichnung ist nicht maßstäblich). Für Merkurs Bewegung auf dieser Bahn gilt:"),
        statements: [
          { text: T("Merkür'ün sürati {if:s1|K|L} noktasında daha büyüktür.", "Mercury's speed is greater at point {if:s1|K|L}.", "Merkurs Geschwindigkeit ist im Punkt {if:s1|K|L} größer.") },
          { text: T("Merkür'ü Güneş'e birleştiren doğru, eşit sürelerde {if:s2|eşit alanlar|eşit uzunlukta yaylar} tarar.", "The line joining Mercury to the Sun sweeps out {if:s2|equal areas|arcs of equal length} in equal times.", "Die Verbindungslinie Merkur–Sonne überstreicht in gleichen Zeiten {if:s2|gleiche Flächen|gleich lange Bögen}.") },
          { text: T("Merkür'e etki eden çekim kuvveti K noktasında L noktasındakinden {if:s3|büyüktür|küçüktür}.", "The gravitational force on Mercury is {if:s3|greater|smaller} at K than at L.", "Die Gravitationskraft auf Merkur ist in K {if:s3|größer|kleiner} als in L.") },
        ],
      },
    ],
  });

  add({
    id: "fiz12-kavram-kutle-cekim", topic: "kutlecekim", grade: 12, level: 1,
    bank: [
      V(T("Uluslararası Uzay İstasyonundaki astronotların ağırlıksız gibi havada süzülmesinin nedeni aşağıdakilerden hangisidir?", "Why do astronauts on the International Space Station float as if weightless?", "Warum schweben Astronauten auf der Internationalen Raumstation scheinbar schwerelos?"),
        T("İstasyonla birlikte sürekli serbest düşme hâlindedirler", "They are in continuous free fall together with the station", "Sie befinden sich zusammen mit der Station im ständigen freien Fall"),
        [T("O yükseklikte Dünya'nın çekim kuvveti sıfırdır", "At that height the Earth's gravity is zero", "In dieser Höhe ist die Erdanziehung null"), T("Uzayda hava olmadığı için kütle çekimi etki etmez", "There is no air in space, so gravity does not act", "Im Weltraum gibt es keine Luft, daher wirkt keine Gravitation"), T("Astronotların kütlesi uzayda sıfır olur", "The astronauts' mass becomes zero in space", "Die Masse der Astronauten wird im Weltraum null"), T("Ay'ın çekimi Dünya'nın çekimini tam olarak dengeler", "The Moon's pull exactly balances the Earth's pull", "Die Anziehung des Mondes gleicht die der Erde genau aus")],
        T("İstasyon yaklaşık 400 km yüksekliktedir; orada çekim ivmesi yaklaşık 8,7 m/s², yani sıfırdan çok uzaktır. Çekim kuvveti merkezcil kuvveti sağlar ve istasyon ile astronotlar aynı ivmeyle birlikte düşer. Bu yüzden birbirlerine kuvvet uygulamazlar; tartı sıfır gösterir.",
          "The station is at about 400 km; there the gravitational acceleration is about 8.7 m/s², far from zero. Gravity provides the centripetal force, and the station and the astronauts fall together with the same acceleration. So they exert no force on each other, and a scale reads zero.",
          "Die Station fliegt in etwa 400 km Höhe; dort beträgt die Fallbeschleunigung etwa 8,7 m/s², also längst nicht null. Die Gravitation liefert die Zentripetalkraft, Station und Astronauten fallen gemeinsam mit derselben Beschleunigung. Deshalb üben sie keine Kraft aufeinander aus, eine Waage zeigt null.")),
      V(T("Dünya Ay'ı F büyüklüğünde bir kütle çekim kuvvetiyle çekiyor. Ay'ın Dünya'ya uyguladığı kütle çekim kuvveti için ne söylenebilir?", "The Earth pulls the Moon with a gravitational force of magnitude F. What can be said about the gravitational force of the Moon on the Earth?", "Die Erde zieht den Mond mit einer Gravitationskraft vom Betrag F an. Was gilt für die Gravitationskraft des Mondes auf die Erde?"),
        T("Büyüklüğü F'ye eşittir ve Dünya'yı Ay'a doğru çeker", "Its magnitude is F and it pulls the Earth towards the Moon", "Sie hat den Betrag F und zieht die Erde zum Mond hin"),
        [T("Ay'ın kütlesi küçük olduğundan F'den küçüktür", "It is smaller than F because the Moon's mass is smaller", "Sie ist kleiner als F, weil der Mond die kleinere Masse hat"), T("Dünya'nın kütlesi büyük olduğundan F'den büyüktür", "It is larger than F because the Earth's mass is larger", "Sie ist größer als F, weil die Erde die größere Masse hat"), T("Sıfırdır; yalnızca büyük kütle küçük kütleyi çeker", "It is zero; only the larger mass attracts the smaller one", "Sie ist null; nur die größere Masse zieht die kleinere an"), T("Büyüklüğü F'dir ama Dünya'yı Ay'dan uzaklaştırır", "Its magnitude is F but it pushes the Earth away from the Moon", "Sie hat den Betrag F, drückt die Erde aber vom Mond weg")],
        T("Kütle çekim kuvvetleri etki–tepki çiftidir (Newton'ın 3. yasası): büyüklükleri eşit, yönleri zıttır ve her biri karşı cismi kendine doğru çeker. Kuvvetler eşit olsa da ivmeler farklıdır (a = F / m); bu yüzden Ay'ın hareketi çok daha belirgindir.",
          "Gravitational forces form an action–reaction pair (Newton's 3rd law): equal in magnitude, opposite in direction, each pulling the other body towards itself. The forces are equal but the accelerations differ (a = F / m), which is why the Moon's motion is much more noticeable.",
          "Gravitationskräfte bilden ein Wechselwirkungspaar (3. newtonsches Gesetz): gleich groß, entgegengesetzt gerichtet, jede zieht den anderen Körper zu sich. Die Kräfte sind gleich, die Beschleunigungen aber verschieden (a = F / m); deshalb fällt die Bewegung des Mondes viel stärker auf.")),
      V(T("Bir cisim Dünya yüzeyinden Ay yüzeyine götürülüyor. Cismin kütlesi ve ağırlığı için ne söylenebilir?", "An object is taken from the Earth's surface to the Moon's surface. What happens to its mass and weight?", "Ein Körper wird von der Erdoberfläche zur Mondoberfläche gebracht. Was gilt für seine Masse und seine Gewichtskraft?"),
        T("Kütlesi değişmez, ağırlığı azalır", "Its mass stays the same, its weight decreases", "Die Masse bleibt gleich, die Gewichtskraft nimmt ab"),
        [T("Kütlesi de ağırlığı da azalır", "Both its mass and its weight decrease", "Masse und Gewichtskraft nehmen beide ab"), T("Kütlesi azalır, ağırlığı değişmez", "Its mass decreases, its weight stays the same", "Die Masse nimmt ab, die Gewichtskraft bleibt gleich"), T("Kütlesi de ağırlığı da değişmez", "Neither its mass nor its weight changes", "Weder Masse noch Gewichtskraft ändern sich"), T("Kütlesi artar, ağırlığı azalır", "Its mass increases, its weight decreases", "Die Masse nimmt zu, die Gewichtskraft nimmt ab")],
        T("Kütle madde miktarıdır ve bulunulan yere bağlı değildir. Ağırlık G = m·g'dir; Ay yüzeyinde g yaklaşık 1,6 m/s² olduğundan ağırlık Dünya'dakinin yaklaşık altıda biri olur.",
          "Mass is the amount of matter and does not depend on location. Weight is W = m·g; on the Moon g is about 1.6 m/s², so the weight is about one sixth of that on Earth.",
          "Die Masse ist die Stoffmenge und hängt nicht vom Ort ab. Die Gewichtskraft ist F<sub>G</sub> = m·g; auf dem Mond ist g etwa 1,6 m/s², die Gewichtskraft also etwa ein Sechstel der auf der Erde.")),
      V(T("Dünya çevresinde dairesel yörüngede dolanan bir uydunun yörünge yarıçapı iki katına çıkarılırsa uyduya etki eden kütle çekim kuvveti nasıl değişir?", "If the orbital radius of a satellite in a circular orbit around the Earth is doubled, how does the gravitational force on the satellite change?", "Wie ändert sich die Gravitationskraft auf einen Satelliten auf einer Kreisbahn um die Erde, wenn man den Bahnradius verdoppelt?"),
        T("Dörtte birine düşer", "It drops to one quarter", "Sie sinkt auf ein Viertel"),
        [T("Yarıya düşer", "It drops to one half", "Sie sinkt auf die Hälfte"), T("Değişmez, çünkü uydunun kütlesi aynı kalır", "It stays the same because the satellite's mass is unchanged", "Sie bleibt gleich, weil die Masse des Satelliten unverändert ist"), T("İki katına çıkar", "It doubles", "Sie verdoppelt sich"), T("Sekizde birine düşer", "It drops to one eighth", "Sie sinkt auf ein Achtel")],
        T("Kütle çekim kuvveti F = G·M·m/r² olduğundan kuvvet, merkezler arası uzaklığın karesiyle ters orantılıdır. Yarıçap iki katına çıkınca kuvvet 1/2² = 1/4 olur.",
          "Since F = G·M·m/r², the force is inversely proportional to the square of the distance between the centres. When the radius doubles, the force becomes 1/2² = 1/4.",
          "Da F = G·M·m/r² gilt, ist die Kraft umgekehrt proportional zum Quadrat des Abstands der Mittelpunkte. Bei doppeltem Radius wird sie 1/2² = 1/4.")),
      V(T("Yarıçapı R, kütlesi M olan bir gezegenin yüzeyindeki çekim ivmesi g'dir. Yarıçapı R, kütlesi 2M olan başka bir gezegenin yüzeyindeki çekim ivmesi kaçtır?", "The gravitational acceleration at the surface of a planet of radius R and mass M is g. What is it at the surface of another planet with radius R and mass 2M?", "Die Fallbeschleunigung an der Oberfläche eines Planeten mit Radius R und Masse M beträgt g. Wie groß ist sie an der Oberfläche eines anderen Planeten mit Radius R und Masse 2M?"),
        T("2g", "2g", "2g"),
        [T("g", "g", "g"), T("g/2", "g/2", "g/2"), T("4g", "4g", "4g"), T("g/4", "g/4", "g/4")],
        T("Yüzeydeki çekim ivmesi g = G·M/R² ile verilir ve gezegenin kütlesiyle doğru orantılıdır. Yarıçap aynı kaldığına göre kütle iki katına çıkınca g de iki katına çıkar.",
          "The surface gravitational acceleration is g = G·M/R² and is directly proportional to the planet's mass. With the same radius, doubling the mass doubles g.",
          "Die Fallbeschleunigung an der Oberfläche ist g = G·M/R² und direkt proportional zur Masse des Planeten. Bei gleichem Radius verdoppelt eine doppelte Masse auch g.")),
    ],
  });

  // ---------- atom ----------
  add({
    id: "fiz12-bohr-yaricap-oran", topic: "atom", grade: 12, level: 1,
    vars: { n1: { values: [1, 2, 3] }, n2: { min: 2, max: 6 }, r: "(n2 / n1) ^ 2" },
    where: "n2 > n1",
    answer: "r", unit: "",
    distractors: ["n2 / n1", "n2 - n1", "(n2 - n1) ^ 2", "n2 * n2 - n1 * n1"],
    text: T(
      "Bohr atom modeline göre hidrojen atomundaki elektron n = {n1} enerji düzeyinden n = {n2} enerji düzeyine uyarılıyor. Elektronun yörünge yarıçapı kaç katına çıkar?",
      "According to the Bohr model, the electron of a hydrogen atom is excited from energy level n = {n1} to n = {n2}. By what factor does the radius of the electron's orbit increase?",
      "Nach dem bohrschen Atommodell wird das Elektron eines Wasserstoffatoms vom Energieniveau n = {n1} auf n = {n2} angeregt. Um welchen Faktor wächst der Bahnradius des Elektrons?",
    ),
  });

  add({
    id: "fiz12-spektrum-cizgi-sayisi", topic: "atom", grade: 12, level: 2,
    vars: { n: { min: 2, max: 7 }, N: "n * (n - 1) / 2" },
    answer: "N", unit: "",
    distractors: ["n - 1", "n", "n * (n - 1)", "n * (n + 1) / 2"],
    text: T(
      "Hidrojen atomları n = {n} enerji düzeyine uyarılıyor. Atomlar temel hâle dönerken yayımlanabilecek farklı dalga boylu ışınların (spektrum çizgilerinin) sayısı en fazla kaçtır?",
      "Hydrogen atoms are excited to energy level n = {n}. As they return to the ground state, what is the maximum number of different wavelengths (spectral lines) that can be emitted?",
      "Wasserstoffatome werden auf das Energieniveau n = {n} angeregt. Wie viele verschiedene Wellenlängen (Spektrallinien) können höchstens ausgesandt werden, wenn sie in den Grundzustand zurückkehren?",
    ),
  });

  add({
    id: "fiz12-elektron-carpma-uyarma", topic: "atom", grade: 12, level: 3,
    vars: {
      s: { min: 1, max: 6 },
      E: "pick(s, 10.5, 11.4, 12.3, 12.9, 13.1, 13.3)",
      nmax: "pick(s, 2, 2, 3, 4, 5, 6)",
    },
    answer: "nmax", unit: "",
    distractors: ["nmax + 1", "nmax - 1", "nmax + 2", "floor(E / 3.4)"],
    text: T(
      "Temel hâldeki hidrojen atomlarından oluşan bir gaz, kinetik enerjisi {E:1} eV olan elektronlarla bombardıman ediliyor. Hidrojen atomları en fazla hangi enerji düzeyine (n) kadar uyarılabilir? (Hidrojen için E<sub>n</sub> = −13,6 / n² eV)",
      "A gas of hydrogen atoms in the ground state is bombarded with electrons of kinetic energy {E:1} eV. Up to which energy level (n) can the hydrogen atoms be excited at most? (For hydrogen E<sub>n</sub> = −13.6 / n² eV)",
      "Ein Gas aus Wasserstoffatomen im Grundzustand wird mit Elektronen der kinetischen Energie {E:1} eV beschossen. Bis zu welchem Energieniveau (n) können die Atome höchstens angeregt werden? (Für Wasserstoff gilt E<sub>n</sub> = −13,6 / n² eV)",
    ),
  });

  add({
    id: "fiz12-bozunma-notron", topic: "atom", grade: 12, level: 2,
    vars: {
      s: { min: 1, max: 4 },
      Z: "pick(s, 92, 90, 88, 94)",
      A: "pick(s, 238, 232, 226, 239)",
      x: { min: 1, max: 4 },
      y: { min: 1, max: 3 },
      N: "A - Z - 2 * x - y",
    },
    answer: "N", unit: "",
    distractors: ["A - Z - 2 * x + y", "A - Z - 4 * x", "A - 4 * x", "Z - 2 * x + y"],
    text: T(
      "Atom numarası {Z}, kütle numarası {A} olan radyoaktif bir çekirdek art arda {x} alfa ve {y} beta-eksi (β⁻) bozunması yapıyor. Oluşan çekirdeğin nötron sayısı kaçtır?",
      "A radioactive nucleus with atomic number {Z} and mass number {A} undergoes {x} alpha decays and {y} beta-minus (β⁻) decays in succession. How many neutrons does the resulting nucleus have?",
      "Ein radioaktiver Kern mit der Ordnungszahl {Z} und der Massenzahl {A} durchläuft nacheinander {x} Alpha- und {y} Beta-minus-Zerfälle (β⁻). Wie viele Neutronen hat der entstehende Kern?",
    ),
  });

  add({
    id: "fiz12-kavram-atom", topic: "atom", grade: 12, level: 1,
    bank: [
      V(T("Rutherford'un deneyinde ince altın yaprağa gönderilen alfa parçacıklarının çoğu yapraktan sapmadan geçmiş, çok azı büyük açılarla geri saçılmıştır. Bu sonuçtan hangi yargıya varılmıştır?", "In Rutherford's experiment most alpha particles passed through a thin gold foil undeflected, and very few bounced back at large angles. What was concluded?", "In Rutherfords Versuch flogen die meisten Alphateilchen ungestört durch eine dünne Goldfolie, nur sehr wenige wurden stark zurückgestreut. Was wurde daraus geschlossen?"),
        Object.assign(T("Atomun kütlesi ve pozitif yükü çok küçük bir çekirdekte toplanmıştır; atomun büyük kısmı boşluktur", "The atom's mass and positive charge are concentrated in a tiny nucleus; most of the atom is empty space", "Masse und positive Ladung sind in einem winzigen Kern konzentriert; das Atom ist größtenteils leer"), { v2: T("Kütle ve pozitif yük küçük bir çekirdekte toplanmıştır; atom çoğunlukla boştur", "Mass and positive charge sit in a tiny nucleus; most of the atom is empty space", "Masse und positive Ladung sitzen in einem winzigen Kern; das Atom ist größtenteils leer") }),
        [Object.assign(T("Pozitif yük atomun her yerine düzgün dağılmıştır", "The positive charge is spread evenly throughout the atom", "Die positive Ladung ist gleichmäßig über das Atom verteilt"), { v2: T("Pozitif yük atomun hacmine düzgün dağılmıştır; atom içi boş değildir", "The positive charge is spread evenly through the atom, which has no empty space", "Die positive Ladung ist gleichmäßig über das Atom verteilt, ohne leeren Raum") }), Object.assign(T("Elektronlar belirli enerji düzeylerinde bulunur", "Electrons occupy definite energy levels", "Elektronen besetzen bestimmte Energieniveaus"), { v2: T("Elektronlar belirli enerji düzeylerinde bulunur ve kesikli ışıma yapar", "Electrons occupy definite energy levels and emit discrete light", "Elektronen besetzen bestimmte Energieniveaus und senden diskretes Licht aus") }), Object.assign(T("Atom bölünemez, dolu bir küredir", "The atom is an indivisible solid sphere", "Das Atom ist eine unteilbare volle Kugel"), { v2: T("Atom bölünemez, her yeri dolu bir küredir ve içi boşluk içermez", "The atom is an indivisible solid sphere with no empty space inside", "Das Atom ist eine unteilbare volle Kugel ohne leeren Raum im Inneren") }), Object.assign(T("Çekirdekte nötronlar bulunur", "The nucleus contains neutrons", "Der Kern enthält Neutronen"), { v2: T("Çekirdekte nötronlar bulunur ve yükün büyük kısmı nötronlardadır", "The nucleus contains neutrons, which carry most of the charge", "Der Kern enthält Neutronen, die den größten Teil der Ladung tragen") })],
        T("Parçacıkların çoğunun sapmadan geçmesi atomun büyük ölçüde boş olduğunu, çok azının geri dönmesi ise pozitif yükün ve kütlenin çok küçük bir bölgede (çekirdekte) toplandığını gösterir. Enerji düzeyleri Bohr'un, nötron ise Chadwick'in katkısıdır.",
          "Most particles passing straight through shows the atom is mostly empty; the few bouncing back show that the positive charge and the mass are concentrated in a tiny region (the nucleus). Energy levels came from Bohr, the neutron from Chadwick.",
          "Dass die meisten Teilchen ungestört durchfliegen, zeigt, dass das Atom größtenteils leer ist; die wenigen zurückgestreuten zeigen, dass positive Ladung und Masse in einem winzigen Bereich (dem Kern) sitzen. Energieniveaus stammen von Bohr, das Neutron von Chadwick.")),
      V(T("Bohr atom modeline göre elektron ne zaman ışık (foton) yayımlar?", "According to the Bohr model, when does an electron emit light (a photon)?", "Wann sendet ein Elektron nach dem bohrschen Modell Licht (ein Photon) aus?"),
        T("Yüksek bir enerji düzeyinden daha düşük bir enerji düzeyine geçtiğinde", "When it moves from a higher energy level to a lower one", "Wenn es von einem höheren auf ein niedrigeres Energieniveau wechselt"),
        [T("İzinli bir yörüngede dolanırken sürekli olarak", "Continuously while orbiting in an allowed orbit", "Ständig, während es auf einer erlaubten Bahn kreist"), T("Düşük bir düzeyden yüksek bir düzeye geçtiğinde", "When it moves from a lower level to a higher one", "Wenn es von einem niedrigeren auf ein höheres Niveau wechselt"), T("Yalnızca atomdan tamamen koptuğunda", "Only when it leaves the atom completely", "Nur wenn es das Atom ganz verlässt"), T("Çekirdeğe çarptığında", "When it hits the nucleus", "Wenn es auf den Kern trifft")],
        T("Bohr'a göre elektron izinli yörüngelerde ışıma yapmadan dolanır. Üst düzeyden alt düzeye geçerken aradaki enerji farkı kadar enerjili bir foton yayımlar: E<sub>foton</sub> = E<sub>üst</sub> − E<sub>alt</sub>. Alttan üste geçiş için ise enerji soğurması gerekir.",
          "In Bohr's model the electron moves in allowed orbits without radiating. When it drops from a higher to a lower level it emits a photon carrying the energy difference: E<sub>photon</sub> = E<sub>upper</sub> − E<sub>lower</sub>. Moving up requires absorbing energy.",
          "Nach Bohr kreist das Elektron auf erlaubten Bahnen, ohne zu strahlen. Beim Übergang von einem höheren auf ein niedrigeres Niveau sendet es ein Photon mit der Energiedifferenz aus: E<sub>Photon</sub> = E<sub>oben</sub> − E<sub>unten</sub>. Für den Übergang nach oben muss Energie aufgenommen werden.")),
      V(T("Hidrojen gazının yayınma spektrumu sürekli değildir; belirli renklerde çizgilerden oluşur. Bunun nedeni nedir?", "The emission spectrum of hydrogen gas is not continuous but consists of lines of certain colours. Why?", "Das Emissionsspektrum von Wasserstoff ist nicht kontinuierlich, sondern besteht aus Linien bestimmter Farben. Warum?"),
        T("Atomdaki elektronun enerjisi yalnızca belirli (kesikli) değerler alabilir", "The electron's energy in the atom can take only certain (discrete) values", "Die Energie des Elektrons im Atom kann nur bestimmte (diskrete) Werte annehmen"),
        [T("Hidrojen atomlarının kütleleri birbirinden farklıdır", "Hydrogen atoms have different masses", "Wasserstoffatome haben unterschiedliche Massen"), T("Işık yalnızca dalga gibi davranır", "Light behaves only as a wave", "Licht verhält sich nur wie eine Welle"), T("Gazın sıcaklığı sürekli değişir", "The temperature of the gas keeps changing", "Die Temperatur des Gases ändert sich ständig"), T("Çekirdek ışığın bir kısmını soğurur", "The nucleus absorbs part of the light", "Der Kern absorbiert einen Teil des Lichts")],
        T("Enerji düzeyleri kesikli olduğundan iki düzey arasındaki farklar da belirli değerlerdir. Her geçiş E = h·f bağıntısına göre belirli frekansta (renkte) bir foton verir; bu yüzden spektrum çizgilidir.",
          "Because the energy levels are discrete, the differences between them are fixed values too. Each transition gives a photon of definite frequency (colour) according to E = h·f, so the spectrum consists of lines.",
          "Da die Energieniveaus diskret sind, sind auch ihre Differenzen feste Werte. Jeder Übergang liefert nach E = h·f ein Photon bestimmter Frequenz (Farbe); deshalb besteht das Spektrum aus Linien.")),
      V(T("Thomson atom modeli ile Rutherford atom modeli arasındaki temel fark aşağıdakilerden hangisidir?", "What is the main difference between the Thomson atomic model and the Rutherford atomic model?", "Was ist der wesentliche Unterschied zwischen dem Thomsonschen und dem Rutherfordschen Atommodell?"),
        T("Thomson'da pozitif yük atoma yayılmıştır, Rutherford'da küçük bir çekirdekte toplanmıştır", "Thomson: positive charge spread through the atom; Rutherford: it sits in a tiny nucleus", "Im Thomson-Modell ist die positive Ladung verteilt, im Rutherford-Modell im Kern gebündelt"),
        [T("Thomson modelinde elektron yoktur, Rutherford modelinde ise elektron vardır", "Thomson's model has no electrons, while Rutherford's model has electrons", "Im Thomson-Modell gibt es keine Elektronen, im Rutherford-Modell dagegen schon"), T("Rutherford'a göre atomun kütlesinin neredeyse tamamı elektronlarda toplanmıştır", "According to Rutherford almost all of the atom's mass is concentrated in the electrons", "Nach Rutherford ist fast die gesamte Masse des Atoms in den Elektronen konzentriert"), T("Thomson'a göre elektronlar, kesikli enerji düzeylerinde dolanan yörüngelerde bulunur", "According to Thomson the electrons move in orbits at discrete energy levels", "Nach Thomson befinden sich die Elektronen auf Bahnen mit diskreten Energieniveaus"), T("Rutherford modelinde atom, içi dolu ve bölünemez tek bir kürenin kendisidir", "In Rutherford's model the atom is itself a single solid, indivisible sphere", "Im Rutherford-Modell ist das Atom selbst eine einzige massive, unteilbare Kugel")],
        T("Thomson modeli pozitif yüklü bir bulut içine gömülü elektronları (üzümlü kek) anlatır. Rutherford'un saçılma deneyi ise pozitif yükün ve kütlenin büyük kısmının çok küçük bir çekirdekte toplandığını gösterdi. Kesikli enerji düzeyleri ise Bohr modeline aittir.",
          "Thomson's model describes electrons embedded in a positively charged cloud (plum pudding). Rutherford's scattering experiment showed that the positive charge and most of the mass sit in a very small nucleus. Discrete energy levels belong to Bohr's model.",
          "Das Thomson-Modell beschreibt Elektronen, die in eine positiv geladene Wolke eingebettet sind (Rosinenkuchen). Rutherfords Streuversuch zeigte, dass die positive Ladung und der Großteil der Masse in einem sehr kleinen Kern sitzen. Diskrete Energieniveaus gehören zum Bohr-Modell.")),
      V(T("Bohr modeline göre hidrojen atomundaki bir elektronun daha yüksek bir enerji düzeyine geçebilmesi için aşağıdakilerden hangisi gerekir?", "According to the Bohr model, what is required for the electron in a hydrogen atom to move to a higher energy level?", "Was ist nach dem Bohrschen Modell nötig, damit das Elektron eines Wasserstoffatoms auf ein höheres Energieniveau wechselt?"),
        T("İki düzey arasındaki enerji farkına eşit enerjili bir foton soğurması", "It must absorb a photon whose energy exactly equals the gap between the two levels", "Es muss ein Photon mit genau der Energie des Niveauunterschieds absorbieren"),
        [T("Enerjisi ne olursa olsun herhangi bir fotonu soğurması", "It can absorb a photon of any energy whatsoever, large or small", "Es kann ein Photon beliebiger Energie absorbieren, ob groß oder klein"), T("Enerji farkından küçük enerjili birçok fotonu art arda soğurup biriktirmesi", "It must absorb many photons with energy below the difference, one after another, adding them up", "Es muss nacheinander viele Photonen mit Energie unterhalb des Unterschieds absorbieren und aufsummieren"), T("Çekirdeğin elektronu yörüngesinden kuvvetle dışarı itmesi", "The nucleus must forcefully push the electron out of its orbit", "Der Kern muss das Elektron kräftig aus seiner Bahn hinausstoßen"), T("Elektronun kütlesinin foton enerjisi kadar artması", "The electron's mass must increase by an amount equal to the photon's energy", "Die Masse des Elektrons muss um die Photonenenergie zunehmen")],
        T("Bohr modelinde enerji düzeyleri kesiklidir; elektron yalnızca enerjisi E = h·f = E₂ − E₁ olan bir fotonu soğurarak üst düzeye geçer. Farklı enerjili fotonlar soğurulmaz ve enerjiler birikmez.",
          "In the Bohr model the energy levels are discrete; the electron moves up only by absorbing a photon with energy E = h·f = E₂ − E₁. Photons of other energies are not absorbed, and energies do not accumulate.",
          "Im Bohr-Modell sind die Energieniveaus diskret; das Elektron wechselt nur nach oben, indem es ein Photon mit der Energie E = h·f = E₂ − E₁ absorbiert. Photonen anderer Energie werden nicht absorbiert, und Energien addieren sich nicht auf.")),
    ],
  });

  // ---------- momentum ----------
  add({
    id: "fiz12-momentum-geri-tepme", topic: "momentum", grade: 12, level: 1,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { M: { values: [2, 3, 4, 5] }, m: { values: [10, 20, 25, 40] }, v: { values: [300, 400, 500, 600, 800] }, V: "m / 1000 * v / M" },
    answer: "V", unit: "m/s",
    distractors: ["m * v / M / 100", "m / 1000 * v * M", "2 * m / 1000 * v / M", "m / 1000 * v / (2 * M)"],
    text: T(
      "Durgun hâldeki {M} kg kütleli bir tüfekten {m} g kütleli bir mermi {v} m/s süratle yatay olarak ateşleniyor. Tüfeğin geri tepme sürati kaç m/s'dir? (Dış kuvvetler önemsenmiyor.)",
      "A bullet of mass {m} g is fired horizontally at {v} m/s from a rifle of mass {M} kg that is initially at rest. What is the recoil speed of the rifle in m/s? (Ignore external forces.)",
      "Aus einem ruhenden Gewehr der Masse {M} kg wird ein Geschoss der Masse {m} g waagerecht mit {v} m/s abgefeuert. Mit welcher Geschwindigkeit in m/s stößt das Gewehr zurück? (Äußere Kräfte werden vernachlässigt.)",
    ),
    // Kurgular: aynı ilke (toplam momentum sıfır); farklı bilinen/istenen (ters soru, enerji oranı, tüfek + kızak).
    scenarios: [
      {}, // 1: tüfek ve mermi, geri tepme sürati (ana şablon)
      { // 2: atıcılık — geri tepme hızından merminin sürati
        vars: { M: { values: [2, 3, 4, 5] }, m: { values: [10, 20, 25, 40] }, V: { values: [0.5, 1, 1.5, 2, 2.4, 3] }, v: "V * M * 1000 / m" },
        where: ["abs(v - round(v)) < 0.000001", "v >= 100", "v <= 1000"],
        answer: "v", decimals: 0, unit: "m/s",
        distractors: ["V * M / m", "V * M * m / 1000", "V * M * 1000 / (2 * m)", "V * m / (M * 1000)"],
        text: T(
          "Bir atıcılık yarışmasında durgun hâldeki {M} kg kütleli spor tüfeği, {m} g kütleli bir mermiyi yatay olarak ateşlediğinde omuz yönünde {V:2} m/s süratle geri tepiyor. Merminin namludan çıkış sürati kaç m/s'dir? (Dış kuvvetler önemsenmiyor.)",
          "At a shooting contest a stationary sport rifle of mass {M} kg fires a {m} g bullet horizontally and recoils at {V:2} m/s towards the shoulder. What is the muzzle speed of the bullet, in m/s? (Ignore external forces.)",
          "Bei einem Schießwettbewerb feuert ein ruhendes Sportgewehr der Masse {M} kg ein Geschoss von {m} g waagerecht ab und stößt mit {V:2} m/s zur Schulter zurück. Mit welcher Geschwindigkeit in m/s verlässt das Geschoss den Lauf? (Äußere Kräfte werden vernachlässigt.)",
        ),
        steps: {
          tr: ["Ateşlemeden önce toplam momentum sıfırdır; momentumun korunumu: 0 = m·v − M·V.", "m = {m} g = {=m/1000} kg → v = M·V / m = {M} · {V:2} / {=m/1000} = {v} m/s."],
          en: ["Before firing the total momentum is zero; conservation of momentum: 0 = m·v − M·V.", "m = {m} g = {=m/1000} kg → v = M·V / m = {M} · {V:2} / {=m/1000} = {v} m/s."],
          de: ["Vor dem Schuss ist der Gesamtimpuls null; Impulserhaltung: 0 = m·v − M·V.", "m = {m} g = {=m/1000} kg → v = M·V / m = {M} · {V:2} / {=m/1000} = {v} m/s."],
        },
      },
      { // 3: hava tüfeği — tüfeğin kütlesi (ters soru)
        answer: "M", decimals: 1, unit: "kg",
        distractors: ["M * 2", "M / 2", "m * v / 1000", "m * v / (1000 * V * M)"],
        text: T(
          "Askıda durgun hâlde tutulan bir hava tüfeğinden {m} g kütleli bir saçma yatay olarak {v} m/s süratle çıkıyor ve tüfek ters yönde {V:2} m/s süratle geri hareket ediyor. Tüfeğin kütlesi kaç kg'dır? (Dış kuvvetler önemsenmiyor.)",
          "A {m} g pellet leaves an air rifle, initially held at rest on a sling, horizontally at {v} m/s and the rifle moves back at {V:2} m/s in the opposite direction. What is the mass of the rifle, in kg? (Ignore external forces.)",
          "Aus einem zunächst in Ruhe an einem Riemen hängenden Luftgewehr tritt ein Diabolo von {m} g waagerecht mit {v} m/s aus, und das Gewehr bewegt sich mit {V:2} m/s in Gegenrichtung zurück. Wie groß ist die Masse des Gewehrs in kg? (Äußere Kräfte werden vernachlässigt.)",
        ),
        steps: {
          tr: ["Toplam momentum sıfır: 0 = m·v − M·V → M = m·v / V.", "M = {=m/1000} · {v} / {V:2} = {M} kg."],
          en: ["Total momentum is zero: 0 = m·v − M·V → M = m·v / V.", "M = {=m/1000} · {v} / {V:2} = {M} kg."],
          de: ["Gesamtimpuls null: 0 = m·v − M·V → M = m·v / V.", "M = {=m/1000} · {v} / {V:2} = {M} kg."],
        },
      },
      { // 4: av tüfeği — tüfeğin ve merminin kinetik enerji oranı
        vars: { M: { values: [2, 3, 4, 5] }, m: { values: [10, 20, 25, 40] }, v: { values: [300, 400, 500, 600, 800] }, r: "100 * m / (1000 * M)" },
        where: ["abs(100 * r - round(100 * r)) < 0.000001"],
        answer: "r", decimals: 2, unit: "%",
        distractors: ["100 * M * 1000 / m", "100 * m / M", "m / (1000 * M)", "100 * m * v / (1000 * M)"],
        text: T(
          "Sürtünmesiz bir düzenekte durgun hâlde bulunan {M} kg kütleli bir av tüfeğinden {m} g kütleli bir mermi {v} m/s süratle yatay olarak ateşleniyor. Tüfeğin geri tepme hareketinde kazandığı kinetik enerji, merminin kinetik enerjisinin yüzde kaçıdır?",
          "A hunting rifle of mass {M} kg rests on a frictionless mounting and fires a {m} g bullet horizontally at {v} m/s. The kinetic energy the rifle gains in recoil is what percentage of the bullet's kinetic energy?",
          "Ein Jagdgewehr der Masse {M} kg liegt reibungsfrei gelagert und feuert ein Geschoss von {m} g waagerecht mit {v} m/s ab. Wie viel Prozent der kinetischen Energie des Geschosses erhält das Gewehr beim Rückstoß?",
        ),
        steps: {
          tr: ["Momentum korunur: M·V = m·v. Kinetik enerji K = p² / (2·kütle) olduğundan iki cismin momentumu eşitken K<sub>tüfek</sub> / K<sub>mermi</sub> = m / M.", "Oran = {=m/1000} / {M} = {=m/(1000*M):4} → %{r:2}. (Hafif mermi hızlıdır, enerjinin neredeyse tamamı onda kalır.)"],
          en: ["Momentum is conserved: M·V = m·v. Since K = p² / (2·mass) and the momenta are equal, K<sub>rifle</sub> / K<sub>bullet</sub> = m / M.", "Ratio = {=m/1000} / {M} = {=m/(1000*M):4} → {r:2} %. (The light bullet is fast and keeps almost all the energy.)"],
          de: ["Der Impuls bleibt erhalten: M·V = m·v. Wegen K = p² / (2·Masse) und gleicher Beträge gilt K<sub>Gewehr</sub> / K<sub>Geschoss</sub> = m / M.", "Verhältnis = {=m/1000} / {M} = {=m/(1000*M):4} → {r:2} %. (Das leichte Geschoss ist schnell und behält fast die gesamte Energie.)"],
        },
      },
      { // 5: deney tüfeği arabada — tüfek + kızak birlikte geri tepiyor
        vars: { M: { values: [2, 3, 4, 5] }, Mc: { values: [4, 6, 8, 10, 15] }, m: { values: [10, 20, 25, 40] }, v: { values: [300, 400, 500, 600, 800] }, V: "m / 1000 * v / (M + Mc)" },
        answer: "V", decimals: 2, unit: "m/s",
        distractors: ["m / 1000 * v / M", "m / 1000 * v / Mc", "m / 1000 * v * (M + Mc)", "m / 1000 * v / (M + Mc) / 2"],
        text: T(
          "Hava yastıklı bir rayda durgun hâldeki {Mc} kg kütleli bir kızak üzerine {M} kg kütleli bir deney tüfeği sabitlenmiştir. Tüfekten {m} g kütleli bir mermi yatay olarak {v} m/s süratle ateşlendiğinde tüfek ve kızak birlikte geri hareket eder. Geri hareketin sürati kaç m/s'dir? (Sürtünme yok.)",
          "A test rifle of mass {M} kg is fixed on a sled of mass {Mc} kg that is at rest on an air track. A {m} g bullet is fired horizontally at {v} m/s and the rifle and sled move back together. What is their speed, in m/s? (No friction.)",
          "Ein Versuchsgewehr der Masse {M} kg ist auf einem ruhenden Schlitten der Masse {Mc} kg auf einer Luftkissenbahn befestigt. Ein Geschoss von {m} g wird waagerecht mit {v} m/s abgefeuert, und Gewehr und Schlitten bewegen sich gemeinsam zurück. Wie groß ist ihre Geschwindigkeit in m/s? (Keine Reibung.)",
        ),
        steps: {
          tr: ["Tüfek ve kızak tek cisim gibi geri gider; toplam kütle M + M<sub>c</sub> = {=M+Mc} kg.", "0 = m·v − (M + M<sub>c</sub>)·V → V = {=m/1000} · {v} / {=M+Mc} = {V:2} m/s."],
          en: ["Rifle and sled recoil as one body of total mass M + M<sub>c</sub> = {=M+Mc} kg.", "0 = m·v − (M + M<sub>c</sub>)·V → V = {=m/1000} · {v} / {=M+Mc} = {V:2} m/s."],
          de: ["Gewehr und Schlitten stoßen als ein Körper der Gesamtmasse M + M<sub>c</sub> = {=M+Mc} kg zurück.", "0 = m·v − (M + M<sub>c</sub>)·V → V = {=m/1000} · {v} / {=M+Mc} = {V:2} m/s."],
        },
      },
    ],
  });

  add({
    id: "fiz12-momentum-esnek", topic: "momentum", grade: 12, level: 3,
    vars: { m1: { values: [1, 2, 3, 4] }, m2: { values: [1, 2, 3, 4, 6] }, v: { values: [3, 4, 6, 8, 10, 12] }, v2: "2 * m1 * v / (m1 + m2)" },
    where: "m1 != m2",
    answer: "v2", unit: "m/s",
    distractors: ["m1 * v / (m1 + m2)", "v", "abs(m1 - m2) * v / (m1 + m2)", "m1 * v / m2"],
    text: T(
      "Sürtünmesiz yatay düzlemde {v} m/s süratle giden {m1} kg kütleli K cismi, durmakta olan {m2} kg kütleli L cismine merkezî ve esnek olarak çarpıyor. Çarpışmadan sonra L cisminin sürati kaç m/s olur?",
      "On a frictionless horizontal surface, object K of mass {m1} kg moving at {v} m/s makes a head-on elastic collision with object L of mass {m2} kg at rest. What is the speed of L after the collision in m/s?",
      "Auf einer reibungsfreien waagerechten Ebene stößt der Körper K (Masse {m1} kg, {v} m/s) zentral und elastisch auf den ruhenden Körper L (Masse {m2} kg). Wie schnell ist L nach dem Stoß in m/s?",
    ),
    // Kurgular: aynı model (esnek merkezî çarpışma, v₂' = 2·m₁·v/(m₁+m₂)); farklı nesneler.
    scenarios: [
      {}, // 1: K ve L cisimleri (ana şablon)
      { // 2: bilardo topları
        text: T(
          "Sürtünmesiz sayılan yatay bir bilardo masasında {v} m/s süratle giden {m1} kg kütleli K topu, durmakta olan {m2} kg kütleli L topuna merkezî ve esnek olarak çarpıyor. Çarpışmadan sonra L topunun sürati kaç m/s olur?",
          "On a horizontal billiard table, taken as frictionless, ball K ({m1} kg) moving at {v} m/s hits ball L ({m2} kg), which is at rest, in a central elastic collision. What is the speed of ball L after the collision, in m/s?",
          "Auf einem waagerechten, als reibungsfrei angenommenen Billardtisch stößt die Kugel K ({m1} kg) mit {v} m/s zentral und elastisch gegen die ruhende Kugel L ({m2} kg). Wie groß ist die Geschwindigkeit der Kugel L nach dem Stoß in m/s?",
        ),
      },
      { // 3: hava rayı arabaları
        text: T(
          "Sürtünmesiz bir hava rayında {v} m/s süratle giden {m1} kg kütleli K arabası, durmakta olan {m2} kg kütleli L arabasına yaylı tamponlarıyla merkezî ve esnek olarak çarpıyor. Çarpışmadan sonra L arabasının sürati kaç m/s olur?",
          "On a frictionless air track, cart K ({m1} kg) moving at {v} m/s hits cart L ({m2} kg), which is at rest, in a central elastic collision via spring bumpers. What is the speed of cart L after the collision, in m/s?",
          "Auf einer reibungsfreien Luftkissenbahn stößt der Wagen K ({m1} kg) mit {v} m/s über Federpuffer zentral und elastisch gegen den ruhenden Wagen L ({m2} kg). Wie groß ist die Geschwindigkeit des Wagens L nach dem Stoß in m/s?",
        ),
      },
      { // 4: buzda curling taşları
        text: T(
          "Sürtünmesiz sayılan düz buzda {v} m/s süratle kayan {m1} kg kütleli K curling taşı, durmakta olan {m2} kg kütleli L taşına merkezî ve esnek olarak çarpıyor. Çarpışmadan sonra L taşının sürati kaç m/s olur?",
          "On flat ice, taken as frictionless, curling stone K ({m1} kg) sliding at {v} m/s hits stone L ({m2} kg), which is at rest, in a central elastic collision. What is the speed of stone L after the collision, in m/s?",
          "Auf ebenem Eis, als reibungsfrei angenommen, stößt der Curlingstein K ({m1} kg) mit {v} m/s zentral und elastisch gegen den ruhenden Stein L ({m2} kg). Wie groß ist die Geschwindigkeit des Steins L nach dem Stoß in m/s?",
        ),
      },
      { // 5: atom/parçacık modeli, çelik bilyeler
        vars: { m1: { values: [0.05, 0.1, 0.15, 0.2] }, m2: { values: [0.05, 0.1, 0.15, 0.2, 0.3] }, v: { values: [3, 4, 6, 8, 10, 12] }, v2: "2 * m1 * v / (m1 + m2)" },
        text: T(
          "Sürtünmesiz yatay bir olukta {v} m/s süratle yuvarlanan {m1} kg kütleli K çelik bilyesi, durmakta olan {m2} kg kütleli L bilyesine merkezî ve esnek olarak çarpıyor. Çarpışmadan sonra L bilyesinin sürati kaç m/s olur?",
          "In a frictionless horizontal groove, steel ball K ({m1} kg) rolling at {v} m/s hits ball L ({m2} kg), which is at rest, in a central elastic collision. What is the speed of ball L after the collision, in m/s?",
          "In einer reibungsfreien waagerechten Rinne stößt die Stahlkugel K ({m1} kg) mit {v} m/s zentral und elastisch gegen die ruhende Kugel L ({m2} kg). Wie groß ist die Geschwindigkeit der Kugel L nach dem Stoß in m/s?",
        ),
      },
    ],
  });

  add({
    id: "fiz12-momentum-patlama", topic: "momentum", grade: 12, level: 2,
    vars: {
      m1: { values: [1, 2, 3] }, m2: { values: [2, 4, 6] }, v1: { values: [6, 12, 18, 24] },
      v2: "m1 * v1 / m2", E: "0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2",
    },
    where: "m1 != m2",
    answer: "E", unit: "J",
    distractors: ["0.5 * m1 * v1 * v1", "0.5 * (m1 + m2) * v1 * v1", "0.5 * m2 * v2 * v2", "m1 * v1 * v1 + m2 * v2 * v2"],
    text: T(
      "Sürtünmesiz yatay düzlemde durmakta olan bir cisim, iç patlamayla {m1} kg ve {m2} kg kütleli iki parçaya ayrılıyor. {m1} kg kütleli parça {v1} m/s süratle hareket ettiğine göre patlamada parçalara aktarılan toplam kinetik enerji kaç J olur?",
      "An object at rest on a frictionless horizontal surface explodes into two pieces of mass {m1} kg and {m2} kg. The {m1} kg piece moves at {v1} m/s. How much kinetic energy in total, in J, did the explosion give to the pieces?",
      "Ein ruhender Körper auf einer reibungsfreien waagerechten Ebene zerplatzt in zwei Teile mit {m1} kg und {m2} kg. Das {m1}-kg-Teil bewegt sich mit {v1} m/s. Wie viel kinetische Energie in J erhalten die Teile insgesamt?",
    ),
    // Kurgular: aynı model (iç patlama, toplam momentum sıfır; E = ΣE_k); farklı nesne ve ortam.
    scenarios: [
      {}, // 1: patlayan cisim (ana şablon)
      { // 2: buzda patlayıcı kapsül
        text: T(
          "Sürtünmesiz yatay buzda durmakta olan içi patlayıcı dolu bir kapsül, patlayarak {m1} kg ve {m2} kg kütleli iki parçaya ayrılıyor. {m1} kg kütleli parça {v1} m/s süratle hareket ettiğine göre patlamada parçalara aktarılan toplam kinetik enerji kaç J olur?",
          "A capsule filled with explosive, at rest on frictionless horizontal ice, bursts into two pieces of {m1} kg and {m2} kg. The {m1} kg piece moves at {v1} m/s. What is the total kinetic energy given to the pieces in the explosion, in J?",
          "Eine mit Sprengstoff gefüllte Kapsel, die auf reibungsfreiem waagerechtem Eis ruht, zerplatzt in zwei Stücke von {m1} kg und {m2} kg. Das Stück mit {m1} kg bewegt sich mit {v1} m/s. Wie groß ist die gesamte kinetische Energie, die die Stücke bei der Explosion erhalten, in J?",
        ),
      },
      { // 3: hava rayında arabalar, yay
        text: T(
          "Sürtünmesiz yatay hava rayında durmakta olan bir araba, içindeki patlayıcı kapsülün çalışmasıyla {m1} kg ve {m2} kg kütleli iki parçaya ayrılıyor. {m1} kg kütleli parça {v1} m/s süratle hareket ettiğine göre patlamada parçalara aktarılan toplam kinetik enerji kaç J olur?",
          "On a frictionless horizontal air track, a cart at rest splits into two pieces of {m1} kg and {m2} kg when an explosive capsule inside it fires. The {m1} kg piece moves at {v1} m/s. What is the total kinetic energy given to the pieces in the explosion, in J?",
          "Auf einer reibungsfreien waagerechten Luftkissenbahn zerfällt ein ruhender Wagen, wenn eine Sprengkapsel in ihm zündet, in zwei Stücke von {m1} kg und {m2} kg. Das Stück mit {m1} kg bewegt sich mit {v1} m/s. Wie groß ist die gesamte kinetische Energie, die die Stücke bei der Explosion erhalten, in J?",
        ),
      },
      { // 4: model roket / havai fişek
        text: T(
          "Yatay bir kayar masada durmakta olan bir oyuncak havai fişek, sürtünmesiz zeminde patlayarak {m1} kg ve {m2} kg kütleli iki parçaya ayrılıyor. {m1} kg kütleli parça {v1} m/s süratle hareket ettiğine göre patlamada parçalara aktarılan toplam kinetik enerji kaç J olur?",
          "A toy firework at rest on a frictionless horizontal surface explodes into two pieces of {m1} kg and {m2} kg. The {m1} kg piece moves at {v1} m/s. What is the total kinetic energy given to the pieces in the explosion, in J?",
          "Ein ruhendes Spielzeugfeuerwerk auf einer reibungsfreien waagerechten Fläche explodiert in zwei Stücke von {m1} kg und {m2} kg. Das Stück mit {m1} kg bewegt sich mit {v1} m/s. Wie groß ist die gesamte kinetische Energie, die die Stücke bei der Explosion erhalten, in J?",
        ),
      },
      { // 5: kayan bomba modeli, kaya
        text: T(
          "Buzlu bir gölün sürtünmesiz yüzeyinde durmakta olan bir kaya, içindeki patlayıcıyla kontrollü olarak patlatılıyor ve {m1} kg ile {m2} kg kütleli iki parçaya ayrılıyor. {m1} kg kütleli parça {v1} m/s süratle hareket ettiğine göre patlamada parçalara aktarılan toplam kinetik enerji kaç J olur?",
          "A rock at rest on the frictionless surface of a frozen lake is blasted in a controlled way with explosives and splits into two pieces of {m1} kg and {m2} kg. The {m1} kg piece moves at {v1} m/s. What is the total kinetic energy given to the pieces in the explosion, in J?",
          "Ein ruhender Felsen auf der reibungsfreien Oberfläche eines zugefrorenen Sees wird kontrolliert gesprengt und zerfällt in zwei Stücke von {m1} kg und {m2} kg. Das Stück mit {m1} kg bewegt sich mit {v1} m/s. Wie groß ist die gesamte kinetische Energie, die die Stücke bei der Sprengung erhalten, in J?",
        ),
      },
    ],
  });

  add({
    id: "fiz12-itme-ft-ucgen", topic: "momentum", grade: 12, level: 2,
    vars: { Fm: { values: [20, 40, 60, 80, 100] }, t: { values: [0.1, 0.2, 0.4, 0.5] }, m: { values: [0.2, 0.4, 0.5] }, v: "0.5 * Fm * t / m" },
    answer: "v", unit: "m/s",
    distractors: ["Fm * t / m", "0.5 * Fm * t", "0.25 * Fm * t / m", "Fm / m"],
    text: T(
      "Sürtünmesiz yatay buzda durmakta olan {m} kg kütleli bir diske, sopayla {t} s süren yatay bir vuruş yapılıyor. Vuruş kuvveti sıfırdan başlayıp düzgün biçimde artarak vuruşun tam ortasında {Fm} N değerine ulaşıyor, sonra yine düzgün biçimde azalarak sıfır oluyor. Vuruştan hemen sonra diskin sürati kaç m/s'dir?",
      "A puck of mass {m} kg rests on frictionless horizontal ice and is hit horizontally with a stick; the hit lasts {t} s. The force rises uniformly from zero to {Fm} N exactly at the middle of the hit and then falls uniformly back to zero. What is the speed of the puck right after the hit in m/s?",
      "Eine ruhende Scheibe der Masse {m} kg auf reibungsfreiem Eis erhält einen waagerechten Schlag mit dem Schläger, der {t} s dauert. Die Kraft steigt gleichmäßig von null bis {Fm} N genau in der Mitte des Schlags und fällt dann gleichmäßig wieder auf null. Wie schnell ist die Scheibe direkt nach dem Schlag in m/s?",
    ),
    // Kurgular: aynı model (I = F–t alanı = ½·t·Fm, v = I/m); farklı oyun/ortam.
    scenarios: [
      {}, // 1: hokey diski (ana şablon)
      { // 2: curling taşı
        text: T(
          "Sürtünmesiz yatay buzda durmakta olan {m} kg kütleli bir curling taşına, süpürge sapıyla {t} s süren yatay bir itme uygulanıyor. İtme kuvveti sıfırdan başlayıp düzgün biçimde artarak sürenin tam ortasında {Fm} N değerine ulaşıyor, sonra yine düzgün biçimde azalarak sıfır oluyor. İtmeden hemen sonra taşın sürati kaç m/s'dir?",
          "A horizontal push lasting {t} s is applied with a broom handle to a {m} kg curling stone at rest on frictionless horizontal ice. The force rises uniformly from zero to {Fm} N exactly halfway through, then falls uniformly back to zero. What is the stone's speed right after the push, in m/s?",
          "Auf einen ruhenden Curlingstein der Masse {m} kg auf reibungsfreiem waagerechtem Eis wirkt {t} s lang ein waagerechter Stoß mit einem Besenstiel. Die Kraft steigt gleichmäßig von null auf {Fm} N genau in der Mitte der Zeit und fällt dann gleichmäßig wieder auf null. Wie groß ist die Geschwindigkeit des Steins unmittelbar nach dem Stoß in m/s?",
        ),
      },
      { // 3: hava hokeyi
        text: T(
          "Hava hokeyi masasında (sürtünme ihmal) duran {m} kg kütleli diske raketle {t} s boyunca yatay bir vuruş uygulanıyor. Kuvvet sıfırdan düzgün artar, vuruşun tam yarısında {Fm} N'a varır ve düzgün azalarak sıfırlanır. Vuruş biter bitmez disk kaç m/s sürate sahiptir?",
          "An air-hockey puck of {m} kg rests on a table (friction neglected) and a racket applies a horizontal strike for {t} s. The force grows uniformly from zero, reaches {Fm} N exactly halfway and falls uniformly to zero. How fast is the puck moving just after the strike, in m/s?",
          "Ein Puck von {m} kg ruht auf einem Lufthockeytisch (Reibung vernachlässigt); ein Schläger wirkt {t} s lang waagerecht. Die Kraft steigt gleichmäßig von null, erreicht genau zur Hälfte {Fm} N und sinkt gleichmäßig auf null. Wie schnell ist der Puck direkt nach dem Schlag in m/s?",
        ),
      },
      { // 4: kızak, çocuk itişi
        text: T(
          "Sürtünmesiz yatay karda durmakta olan {m} kg kütleli bir kızağa, bir çocuk {t} s süren yatay bir itme uyguluyor. İtme kuvveti sıfırdan başlayıp düzgün biçimde artarak sürenin tam ortasında {Fm} N değerine ulaşıyor, sonra yine düzgün biçimde azalarak sıfır oluyor. İtmeden hemen sonra kızağın sürati kaç m/s'dir?",
          "A child gives a horizontal push lasting {t} s to a {m} kg sled at rest on frictionless horizontal snow. The force rises uniformly from zero to {Fm} N exactly halfway through the push, then falls uniformly back to zero. What is the sled's speed right after the push, in m/s?",
          "Ein Kind schiebt einen ruhenden Schlitten der Masse {m} kg auf reibungsfreiem waagerechtem Schnee {t} s lang waagerecht. Die Kraft steigt gleichmäßig von null auf {Fm} N genau in der Mitte des Schiebens und fällt dann gleichmäßig wieder auf null. Wie groß ist die Geschwindigkeit des Schlittens unmittelbar nach dem Schieben in m/s?",
        ),
      },
      { // 5: bilye, laboratuvar kuvvet sensörü
        text: T(
          "Sürtünmesiz yatay bir rayda durmakta olan {m} kg kütleli bir laboratuvar arabasına, kuvvet sensörlü bir çekiçle {t} s süren yatay bir vuruş yapılıyor. Sensör kuvvetin sıfırdan başlayıp düzgün biçimde arttığını ve vuruşun tam ortasında {Fm} N değerine ulaştıktan sonra düzgün biçimde azalarak sıfır olduğunu kaydediyor. Vuruştan hemen sonra arabanın sürati kaç m/s'dir?",
          "A horizontal strike lasting {t} s is made with a force-sensor hammer on a {m} kg lab cart at rest on a frictionless horizontal track. The sensor records the force rising uniformly from zero, reaching {Fm} N exactly halfway through the strike, then falling uniformly to zero. What is the cart's speed right after the strike, in m/s?",
          "Auf einen ruhenden Laborwagen der Masse {m} kg auf einer reibungsfreien waagerechten Schiene wirkt {t} s lang ein waagerechter Schlag mit einem Kraftsensor-Hammer. Der Sensor zeichnet auf, dass die Kraft gleichmäßig von null ansteigt, genau in der Mitte des Schlags {Fm} N erreicht und dann gleichmäßig auf null abfällt. Wie groß ist die Geschwindigkeit des Wagens unmittelbar nach dem Schlag in m/s?",
        ),
      },
    ],
  });

  add({
    id: "fiz12-momentum-kinetik-siralama", topic: "momentum", grade: 12, level: 2,
    vars: { mK: { values: [1, 2, 3, 4, 6] }, mL: { values: [1, 2, 3, 4, 6] }, mM: { values: [1, 2, 3, 4, 6] } },
    where: "mK != mL || mL != mM",
    items: { K: "1 / mK", L: "1 / mL", M: "1 / mM" },
    symbol: "E",
    text: T(
      "K, L ve M cisimlerinin momentumlarının büyüklükleri birbirine eşittir. Cisimlerin kütleleri sırasıyla {mK} kg, {mL} kg ve {mM} kg olduğuna göre kinetik enerjileri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
      "Objects K, L and M have momenta of equal magnitude. Their masses are {mK} kg, {mL} kg and {mM} kg. How are their kinetic energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> related?",
      "Die Körper K, L und M haben Impulse vom gleichen Betrag. Ihre Massen sind {mK} kg, {mL} kg und {mM} kg. Wie verhalten sich ihre kinetischen Energien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>?",
    ),
    // Kurgular: aynı model (E = p²/2m); farklı eşit tutulan büyüklük ve sıralanan büyüklük (momentum, süre, sürat).
    scenarios: [
      {}, // 1: eşit momentumda kinetik enerji (ana şablon)
      { // 2: buzda kızaklar — eşit hızda momentum sıralaması
        items: { K: "mK", L: "mL", M: "mM" },
        lures: [{ K: "1 / mK", L: "1 / mL", M: "1 / mM" }],
        symbol: "p",
        text: T(
          "Buz pistinde K, L ve M kızakları aynı büyüklükte süratle kayıyor. Kızakların kütleleri sırasıyla {mK} kg, {mL} kg ve {mM} kg'dır. Momentumlarının büyüklükleri p<sub>K</sub>, p<sub>L</sub> ve p<sub>M</sub> arasındaki ilişki nedir?",
          "On an ice rink sleds K, L and M slide at the same speed. Their masses are {mK} kg, {mL} kg and {mM} kg. How are the magnitudes of their momenta p<sub>K</sub>, p<sub>L</sub> and p<sub>M</sub> related?",
          "Auf einer Eisfläche gleiten die Schlitten K, L und M mit gleichem Betrag der Geschwindigkeit. Ihre Massen betragen {mK} kg, {mL} kg und {mM} kg. Wie verhalten sich die Beträge ihrer Impulse p<sub>K</sub>, p<sub>L</sub> und p<sub>M</sub>?",
        ),
        steps: {
          tr: ["Momentum p = m·v. Süratler eşit olduğundan momentum kütleyle doğru orantılıdır.", "Kütleler {mK} kg, {mL} kg, {mM} kg; momentum sıralaması kütle sıralamasıyla aynıdır (eşit kütleler eşit momentum)."],
          en: ["Momentum p = m·v. With equal speeds the momentum is proportional to the mass.", "Masses {mK} kg, {mL} kg, {mM} kg; the momentum order is the same as the mass order (equal masses, equal momenta)."],
          de: ["Impuls p = m·v. Bei gleichem Betrag der Geschwindigkeit ist der Impuls proportional zur Masse.", "Massen {mK} kg, {mL} kg, {mM} kg; die Impulsreihenfolge entspricht der Massenreihenfolge (gleiche Massen, gleiche Impulse)."],
        },
      },
      { // 3: hava rayı — eşit kinetik enerjide momentum sıralaması
        items: { K: "sqrt(mK)", L: "sqrt(mL)", M: "sqrt(mM)" },
        lures: [{ K: "1 / mK", L: "1 / mL", M: "1 / mM" }],
        symbol: "p",
        text: T(
          "Hava rayında K, L ve M kızakları, kinetik enerjileri eşit olacak biçimde hareket ettiriliyor. Kütleleri {mK} kg, {mL} kg ve {mM} kg olan bu kızakların momentumlarının büyüklükleri p<sub>K</sub>, p<sub>L</sub> ve p<sub>M</sub> için hangi ilişki doğrudur?",
          "Sleds K, L and M on an air track are set moving with equal kinetic energies. Their masses are {mK} kg, {mL} kg and {mM} kg. Which relation holds for the magnitudes of their momenta p<sub>K</sub>, p<sub>L</sub> and p<sub>M</sub>?",
          "Die Gleiter K, L und M auf einer Luftkissenbahn werden mit gleicher kinetischer Energie in Bewegung gesetzt. Ihre Massen sind {mK} kg, {mL} kg und {mM} kg. Welche Beziehung gilt für die Beträge ihrer Impulse p<sub>K</sub>, p<sub>L</sub> und p<sub>M</sub>?",
        ),
        steps: {
          tr: ["E = p² / (2m) olduğundan eşit E için p = √(2mE), yani momentum kütlenin karekökü ile orantılıdır.", "Kütleler {mK} kg, {mL} kg, {mM} kg; büyük kütleli cismin momentumu büyüktür (eşit kütleler eşit momentum)."],
          en: ["Since E = p² / (2m), equal E gives p = √(2mE): the momentum is proportional to the square root of the mass.", "Masses {mK} kg, {mL} kg, {mM} kg; the heavier object has the larger momentum (equal masses, equal momenta)."],
          de: ["Wegen E = p² / (2m) folgt bei gleichem E p = √(2mE): der Impuls ist proportional zur Wurzel aus der Masse.", "Massen {mK} kg, {mL} kg, {mM} kg; der schwerere Körper hat den größeren Impuls (gleiche Massen, gleiche Impulse)."],
        },
      },
      { // 4: top — eşit momentumda durma süresi (aynı sürtünme katsayısı)
        items: { K: "1 / mK", L: "1 / mL", M: "1 / mM" },
        lures: [{ K: "mK", L: "mL", M: "mM" }],
        symbol: "t",
        text: T(
          "Aynı pürüzlü masada K, L ve M bilyeleri eşit büyüklükte momentumla yuvarlanmaya başlıyor ve sürtünme katsayısı hepsi için aynı. Bilyelerin kütleleri {mK} kg, {mL} kg ve {mM} kg olduğuna göre durana kadar geçen süreler t<sub>K</sub>, t<sub>L</sub> ve t<sub>M</sub> arasındaki ilişki nedir?",
          "Marbles K, L and M start rolling on the same rough table with momenta of equal magnitude, and the coefficient of friction is the same for all. Their masses are {mK} kg, {mL} kg and {mM} kg. How are the times t<sub>K</sub>, t<sub>L</sub> and t<sub>M</sub> until they stop related?",
          "Die Kugeln K, L und M beginnen auf demselben rauen Tisch mit Impulsen gleichen Betrags zu rollen; der Reibungskoeffizient ist für alle gleich. Ihre Massen sind {mK} kg, {mL} kg und {mM} kg. Wie verhalten sich die Zeiten t<sub>K</sub>, t<sub>L</sub> und t<sub>M</sub> bis zum Stillstand?",
        ),
        steps: {
          tr: ["Sürtünme kuvveti f = μ·m·g kütleyle orantılıdır; impuls–momentum: f·t = p.", "t = p / (μ·m·g): momentum ve μ aynı olduğundan t ∝ 1/m. Kütleler {mK} kg, {mL} kg, {mM} kg; kütlesi küçük olan daha uzun sürede durur."],
          en: ["The friction force f = μ·m·g is proportional to the mass; impulse–momentum: f·t = p.", "t = p / (μ·m·g): with p and μ the same, t ∝ 1/m. Masses {mK} kg, {mL} kg, {mM} kg; the lighter one takes longer to stop."],
          de: ["Die Reibungskraft f = μ·m·g ist proportional zur Masse; Impuls–Impulsänderung: f·t = p.", "t = p / (μ·m·g): bei gleichem p und μ gilt t ∝ 1/m. Massen {mK} kg, {mL} kg, {mM} kg; die leichtere Kugel braucht länger bis zum Stillstand."],
        },
      },
      { // 5: araçlar — eşit kinetik enerjide süratler
        items: { K: "1 / sqrt(mK)", L: "1 / sqrt(mL)", M: "1 / sqrt(mM)" },
        lures: [{ K: "mK", L: "mL", M: "mM" }],
        symbol: "v",
        text: T(
          "Düz bir yolda K, L ve M araçlarının kinetik enerjileri birbirine eşittir. Araçların kütleleri sırasıyla {mK} ton, {mL} ton ve {mM} ton olduğuna göre süratleri v<sub>K</sub>, v<sub>L</sub> ve v<sub>M</sub> arasındaki ilişki nedir?",
          "Vehicles K, L and M on a straight road have equal kinetic energies. Their masses are {mK} t, {mL} t and {mM} t. How are their speeds v<sub>K</sub>, v<sub>L</sub> and v<sub>M</sub> related?",
          "Die Fahrzeuge K, L und M auf einer geraden Straße haben gleiche kinetische Energie. Ihre Massen betragen {mK} t, {mL} t und {mM} t. Wie verhalten sich ihre Geschwindigkeiten v<sub>K</sub>, v<sub>L</sub> und v<sub>M</sub>?",
        ),
        steps: {
          tr: ["E = ½·m·v² eşit olduğundan v = √(2E / m): sürat kütlenin karekökü ile ters orantılıdır.", "Kütleler {mK} t, {mL} t, {mM} t; en hafif araç en hızlıdır (eşit kütleler eşit sürat)."],
          en: ["With E = ½·m·v² equal, v = √(2E / m): the speed is inversely proportional to the square root of the mass.", "Masses {mK} t, {mL} t, {mM} t; the lightest vehicle is the fastest (equal masses, equal speeds)."],
          de: ["Bei gleichem E = ½·m·v² gilt v = √(2E / m): die Geschwindigkeit ist umgekehrt proportional zur Wurzel aus der Masse.", "Massen {mK} t, {mL} t, {mM} t; das leichteste Fahrzeug ist am schnellsten (gleiche Massen, gleiche Geschwindigkeiten)."],
        },
      },
    ],
  });

  QB.solve({
    "fiz12-kutle-cekim-yukseklik": {
      tr: ["Kütle çekim kuvveti merkezden uzaklığın karesiyle ters orantılıdır: F = G·M·m / d².", "Yüzeyde d = R, yörüngede d = R + {k}·R = {=1+k}·R (yükseklik yüzeyden ölçülür; merkezden uzaklık için R eklenir).", "F = {Gw} / {=1+k}² = {Gw} / {=(1+k)^2} = {F} N."],
      en: ["Gravity is inversely proportional to the square of the distance from the centre: F = G·M·m / d².", "On the surface d = R, in orbit d = R + {k}·R = {=1+k}·R (the height is measured from the surface; add R for the distance from the centre).", "F = {Gw} / {=1+k}² = {Gw} / {=(1+k)^2} = {F} N."],
      de: ["Die Gravitationskraft ist umgekehrt proportional zum Quadrat des Abstands vom Mittelpunkt: F = G·M·m / d².", "An der Oberfläche d = R, auf der Bahn d = R + {k}·R = {=1+k}·R (die Höhe zählt ab der Oberfläche; für den Abstand vom Mittelpunkt R addieren).", "F = {Gw} / {=1+k}² = {Gw} / {=(1+k)^2} = {F} N."],
    },
    "fiz12-kutle-cekim-gezegen-ozkutle": {
      tr: ["Yüzeydeki çekim ivmesi g = G·M / R². Küre için M = d·(4/3)·π·R³ olduğundan g = (4/3)·π·G·d·R, yani g ∝ d·R.", "g<sub>gezegen</sub> / g<sub>Dünya</sub> = (özkütle oranı)·(yarıçap oranı) = {dd} · {n} = {=dd*n}.", "g = 10 · {=dd*n} = {g} m/s². (Sık hata: g ∝ 1/R² deyip kütlenin de R³ ile arttığını unutmak.)"],
      en: ["Surface gravity g = G·M / R². For a sphere M = ρ·(4/3)·π·R³, so g = (4/3)·π·G·ρ·R, i.e. g ∝ ρ·R.", "g<sub>planet</sub> / g<sub>Earth</sub> = (density ratio)·(radius ratio) = {dd} · {n} = {=dd*n}.", "g = 10 · {=dd*n} = {g} m/s². (Common mistake: using g ∝ 1/R² and forgetting that the mass also grows with R³.)"],
      de: ["Fallbeschleunigung an der Oberfläche g = G·M / R². Für eine Kugel ist M = ρ·(4/3)·π·R³, also g = (4/3)·π·G·ρ·R, d. h. g ∝ ρ·R.", "g<sub>Planet</sub> / g<sub>Erde</sub> = (Dichteverhältnis)·(Radienverhältnis) = {dd} · {n} = {=dd*n}.", "g = 10 · {=dd*n} = {g} m/s². (Häufiger Fehler: g ∝ 1/R² ansetzen und vergessen, dass die Masse mit R³ wächst.)"],
    },
    "fiz12-uydu-hiz-oran": {
      tr: ["Yörüngede çekim kuvveti merkezcil kuvveti sağlar: G·M·m / r² = m·v² / r → v = √(G·M / r). Uydunun kütlesi sadeleşir.", "Sürat yörünge yarıçapının kareköküyle ters orantılıdır: v<sub>L</sub> / v<sub>K</sub> = √(r<sub>K</sub> / r<sub>L</sub>) = √(1 / {n}).", "v<sub>L</sub> = {vK} / √{n} = {v:2} km/s."],
      en: ["In orbit gravity provides the centripetal force: G·M·m / r² = m·v² / r → v = √(G·M / r). The satellite's mass cancels.", "The speed is inversely proportional to the square root of the radius: v<sub>L</sub> / v<sub>K</sub> = √(r<sub>K</sub> / r<sub>L</sub>) = √(1 / {n}).", "v<sub>L</sub> = {vK} / √{n} = {v:2} km/s."],
      de: ["Auf der Bahn liefert die Gravitation die Zentripetalkraft: G·M·m / r² = m·v² / r → v = √(G·M / r). Die Satellitenmasse kürzt sich.", "Die Geschwindigkeit ist umgekehrt proportional zur Wurzel des Bahnradius: v<sub>L</sub> / v<sub>K</sub> = √(r<sub>K</sub> / r<sub>L</sub>) = √(1 / {n}).", "v<sub>L</sub> = {vK} / √{n} = {v:2} km/s."],
    },
    "fiz12-kepler-yargi": {
      tr: ["Kepler'in 2. yasası: Gezegeni Güneş'e birleştiren doğru eşit sürelerde eşit alanlar tarar. Bu yüzden gezegen Güneş'e yakınken (K) hızlı, uzakken (L) yavaş hareket eder.", "I. yargı: Sürat K noktasında büyüktür → yargı {if:s1|doğru|yanlış}. II. yargı: Eşit sürelerde taranan alanlar eşittir, yaylar ise eşit değildir → yargı {if:s2|doğru|yanlış}.", "III. yargı: F = G·M·m / d²; K noktasında d küçük olduğundan çekim kuvveti büyüktür → yargı {if:s3|doğru|yanlış}."],
      en: ["Kepler's 2nd law: the line joining the planet to the Sun sweeps out equal areas in equal times. So the planet is fast near the Sun (K) and slow far from it (L).", "Statement I: the speed is greater at K → {if:s1|true|false}. Statement II: equal areas are swept in equal times, but the arcs are not equal → {if:s2|true|false}.", "Statement III: F = G·M·m / d²; d is smaller at K, so the force is greater there → {if:s3|true|false}."],
      de: ["2. keplersches Gesetz: Die Verbindungslinie Planet–Sonne überstreicht in gleichen Zeiten gleiche Flächen. Daher ist der Planet sonnennah (K) schnell und sonnenfern (L) langsam.", "Aussage I: Die Geschwindigkeit ist in K größer → {if:s1|richtig|falsch}. Aussage II: In gleichen Zeiten werden gleiche Flächen überstrichen, die Bögen sind nicht gleich lang → {if:s2|richtig|falsch}.", "Aussage III: F = G·M·m / d²; in K ist d kleiner, die Kraft also größer → {if:s3|richtig|falsch}."],
    },
    "fiz12-bohr-yaricap-oran": {
      tr: ["Bohr modelinde yörünge yarıçapı r<sub>n</sub> = n²·r<sub>1</sub> (r<sub>1</sub> ≈ 0,053 nm); yarıçap n ile değil n² ile orantılıdır.", "r<sub>{n2}</sub> / r<sub>{n1}</sub> = {n2}² / {n1}² = {=n2*n2} / {=n1*n1}.", "Yarıçap {r:2} katına çıkar."],
      en: ["In the Bohr model the orbit radius is r<sub>n</sub> = n²·r<sub>1</sub> (r<sub>1</sub> ≈ 0.053 nm); it is proportional to n², not to n.", "r<sub>{n2}</sub> / r<sub>{n1}</sub> = {n2}² / {n1}² = {=n2*n2} / {=n1*n1}.", "The radius grows by a factor of {r:2}."],
      de: ["Im bohrschen Modell ist der Bahnradius r<sub>n</sub> = n²·r<sub>1</sub> (r<sub>1</sub> ≈ 0,053 nm); er ist proportional zu n², nicht zu n.", "r<sub>{n2}</sub> / r<sub>{n1}</sub> = {n2}² / {n1}² = {=n2*n2} / {=n1*n1}.", "Der Radius wächst um den Faktor {r:2}."],
    },
    "fiz12-spektrum-cizgi-sayisi": {
      tr: ["Elektron n = {n} düzeyinden temel hâle doğrudan ya da ara düzeylere uğrayarak inebilir; her farklı düzey çifti arasındaki geçiş farklı enerjili bir foton verir.", "Farklı geçiş sayısı, {n} düzeyden ikisinin seçilme sayısıdır: C({n}, 2) = {n} · {=n-1} / 2.", "En fazla {N} farklı çizgi gözlenir."],
      en: ["From n = {n} the electron can return to the ground state directly or via intermediate levels; each different pair of levels gives a photon of a different energy.", "The number of different transitions is the number of ways to choose two of the {n} levels: C({n}, 2) = {n} · {=n-1} / 2.", "At most {N} different lines are observed."],
      de: ["Von n = {n} kann das Elektron direkt oder über Zwischenniveaus in den Grundzustand zurückkehren; jedes verschiedene Niveaupaar liefert ein Photon anderer Energie.", "Die Anzahl verschiedener Übergänge ist die Zahl der Möglichkeiten, zwei der {n} Niveaus auszuwählen: C({n}, 2) = {n} · {=n-1} / 2.", "Es sind höchstens {N} verschiedene Linien zu sehen."],
    },
    "fiz12-elektron-carpma-uyarma": {
      tr: ["Gelen elektron enerjisinin yalnızca bir kısmını atoma verebilir (fotondan farklı olarak tamamını vermesi gerekmez). Atom, E<sub>n</sub> − E<sub>1</sub> ≤ {E:1} eV olan düzeylere uyarılabilir.", "Uyarma enerjileri 13,6·(1 − 1/n²): n = 2 → 10,2 eV; n = 3 → 12,09 eV; n = 4 → 12,75 eV; n = 5 → 13,06 eV; n = 6 → 13,22 eV; n = 7 → 13,32 eV.", "{E:1} eV ile ulaşılabilecek en yüksek düzey n = {nmax}; elektron kalan enerjiyle yoluna devam eder."],
      en: ["An incoming electron can give only part of its energy to the atom (unlike a photon, it need not give all of it). The atom can be excited to levels with E<sub>n</sub> − E<sub>1</sub> ≤ {E:1} eV.", "Excitation energies 13.6·(1 − 1/n²): n = 2 → 10.2 eV; n = 3 → 12.09 eV; n = 4 → 12.75 eV; n = 5 → 13.06 eV; n = 6 → 13.22 eV; n = 7 → 13.32 eV.", "The highest level reachable with {E:1} eV is n = {nmax}; the electron moves on with the remaining energy."],
      de: ["Ein Elektron kann dem Atom auch nur einen Teil seiner Energie abgeben (anders als ein Photon). Das Atom kann auf Niveaus mit E<sub>n</sub> − E<sub>1</sub> ≤ {E:1} eV angeregt werden.", "Anregungsenergien 13,6·(1 − 1/n²): n = 2 → 10,2 eV; n = 3 → 12,09 eV; n = 4 → 12,75 eV; n = 5 → 13,06 eV; n = 6 → 13,22 eV; n = 7 → 13,32 eV.", "Mit {E:1} eV ist höchstens n = {nmax} erreichbar; das Elektron fliegt mit der Restenergie weiter."],
    },
    "fiz12-bozunma-notron": {
      tr: ["Alfa bozunmasında çekirdek bir He-4 çekirdeği yayımlar: A 4, Z 2 azalır. Beta-eksi bozunmasında bir nötron protona dönüşür: A değişmez, Z 1 artar.", "Yeni kütle numarası A' = {A} − 4·{x} = {=A-4*x}; yeni atom numarası Z' = {Z} − 2·{x} + {y} = {=Z-2*x+y}.", "Nötron sayısı N' = A' − Z' = {=A-4*x} − {=Z-2*x+y} = {N}."],
      en: ["In alpha decay the nucleus emits a He-4 nucleus: A decreases by 4, Z by 2. In beta-minus decay a neutron turns into a proton: A stays the same, Z increases by 1.", "New mass number A' = {A} − 4·{x} = {=A-4*x}; new atomic number Z' = {Z} − 2·{x} + {y} = {=Z-2*x+y}.", "Neutron number N' = A' − Z' = {=A-4*x} − {=Z-2*x+y} = {N}."],
      de: ["Beim Alphazerfall sendet der Kern einen He-4-Kern aus: A sinkt um 4, Z um 2. Beim Beta-minus-Zerfall wird ein Neutron zum Proton: A bleibt, Z steigt um 1.", "Neue Massenzahl A' = {A} − 4·{x} = {=A-4*x}; neue Ordnungszahl Z' = {Z} − 2·{x} + {y} = {=Z-2*x+y}.", "Neutronenzahl N' = A' − Z' = {=A-4*x} − {=Z-2*x+y} = {N}."],
    },
    "fiz12-momentum-geri-tepme": {
      tr: ["Ateşlemeden önce sistemin (tüfek + mermi) toplam momentumu sıfırdır; iç kuvvetler toplam momentumu değiştirmez.", "m = {m} g = {=m/1000} kg. Momentumun korunumu: 0 = m·v − M·V → V = m·v / M.", "V = {=m/1000} · {v} / {M} = {V:2} m/s (merminin tersi yönde). Sık hata: gramı kilograma çevirmemek."],
      en: ["Before firing, the total momentum of the system (rifle + bullet) is zero; internal forces do not change it.", "m = {m} g = {=m/1000} kg. Conservation of momentum: 0 = m·v − M·V → V = m·v / M.", "V = {=m/1000} · {v} / {M} = {V:2} m/s (opposite to the bullet). Common mistake: not converting grams to kilograms."],
      de: ["Vor dem Schuss ist der Gesamtimpuls (Gewehr + Geschoss) null; innere Kräfte ändern ihn nicht.", "m = {m} g = {=m/1000} kg. Impulserhaltung: 0 = m·v − M·V → V = m·v / M.", "V = {=m/1000} · {v} / {M} = {V:2} m/s (entgegen dem Geschoss). Häufiger Fehler: Gramm nicht in Kilogramm umrechnen."],
    },
    "fiz12-momentum-esnek": {
      tr: ["Esnek çarpışmada hem momentum hem kinetik enerji korunur.", "Kütle merkezinin hızı: v<sub>km</sub> = m<sub>K</sub>·v / (m<sub>K</sub> + m<sub>L</sub>) = {m1} · {v} / {=m1+m2} = {=m1*v/(m1+m2):2} m/s. Esnek çarpışmada her cismin kütle merkezine göre hızı ters döner.", "L başlangıçta durgundu (kütle merkezine göre hızı −v<sub>km</sub>); çarpışmadan sonra +v<sub>km</sub> olur: v<sub>L</sub>' = 2·v<sub>km</sub> = {v2:2} m/s."],
      en: ["In an elastic collision both momentum and kinetic energy are conserved.", "Velocity of the centre of mass: v<sub>cm</sub> = m<sub>K</sub>·v / (m<sub>K</sub> + m<sub>L</sub>) = {m1} · {v} / {=m1+m2} = {=m1*v/(m1+m2):2} m/s. In an elastic collision each velocity relative to the centre of mass is reversed.", "L was at rest (−v<sub>cm</sub> relative to the centre of mass); afterwards it has +v<sub>cm</sub>: v<sub>L</sub>' = 2·v<sub>cm</sub> = {v2:2} m/s."],
      de: ["Beim elastischen Stoß bleiben Impuls und kinetische Energie erhalten.", "Schwerpunktgeschwindigkeit: v<sub>S</sub> = m<sub>K</sub>·v / (m<sub>K</sub> + m<sub>L</sub>) = {m1} · {v} / {=m1+m2} = {=m1*v/(m1+m2):2} m/s. Beim elastischen Stoß kehrt sich jede Geschwindigkeit relativ zum Schwerpunkt um.", "L ruhte (relativ zum Schwerpunkt −v<sub>S</sub>); danach hat es +v<sub>S</sub>: v<sub>L</sub>' = 2·v<sub>S</sub> = {v2:2} m/s."],
    },
    "fiz12-momentum-patlama": {
      tr: ["Başlangıçta momentum sıfırdır; parçalar zıt yönlerde eşit büyüklükte momentum kazanır: m<sub>1</sub>·v<sub>1</sub> = m<sub>2</sub>·v<sub>2</sub>.", "v<sub>2</sub> = {m1} · {v1} / {m2} = {v2:2} m/s.", "Toplam kinetik enerji: ½ · {m1} · {v1}² + ½ · {m2} · {v2:2}² = {=0.5*m1*v1*v1:2} + {=0.5*m2*v2*v2:2} = {E:2} J. (Enerji patlayıcının kimyasal enerjisinden gelir.)"],
      en: ["The initial momentum is zero; the pieces get equal and opposite momenta: m<sub>1</sub>·v<sub>1</sub> = m<sub>2</sub>·v<sub>2</sub>.", "v<sub>2</sub> = {m1} · {v1} / {m2} = {v2:2} m/s.", "Total kinetic energy: ½ · {m1} · {v1}² + ½ · {m2} · {v2:2}² = {=0.5*m1*v1*v1:2} + {=0.5*m2*v2*v2:2} = {E:2} J. (The energy comes from the chemical energy of the explosive.)"],
      de: ["Der Anfangsimpuls ist null; die Teile erhalten entgegengesetzt gleich große Impulse: m<sub>1</sub>·v<sub>1</sub> = m<sub>2</sub>·v<sub>2</sub>.", "v<sub>2</sub> = {m1} · {v1} / {m2} = {v2:2} m/s.", "Gesamte kinetische Energie: ½ · {m1} · {v1}² + ½ · {m2} · {v2:2}² = {=0.5*m1*v1*v1:2} + {=0.5*m2*v2*v2:2} = {E:2} J. (Die Energie stammt aus der chemischen Energie des Sprengstoffs.)"],
    },
    "fiz12-itme-ft-ucgen": {
      tr: ["Kuvvet–zaman grafiği tabanı {t} s, yüksekliği {Fm} N olan bir üçgendir; grafiğin altındaki alan itmeyi verir.", "İtme: I = ½ · {t} · {Fm} = {=0.5*t*Fm:2} N·s.", "İtme momentum değişimine eşittir: I = m·v − 0 → v = {=0.5*t*Fm:2} / {m} = {v:2} m/s. (Sık hata: ½'yi unutup dikdörtgen alanı almak.)"],
      en: ["The force–time graph is a triangle with base {t} s and height {Fm} N; the area under it is the impulse.", "Impulse: I = ½ · {t} · {Fm} = {=0.5*t*Fm:2} N·s.", "Impulse equals the change in momentum: I = m·v − 0 → v = {=0.5*t*Fm:2} / {m} = {v:2} m/s. (Common mistake: forgetting the ½ and using a rectangle.)"],
      de: ["Das Kraft-Zeit-Diagramm ist ein Dreieck mit der Grundseite {t} s und der Höhe {Fm} N; die Fläche darunter ist der Kraftstoß.", "Kraftstoß: I = ½ · {t} · {Fm} = {=0.5*t*Fm:2} N·s.", "Der Kraftstoß ist gleich der Impulsänderung: I = m·v − 0 → v = {=0.5*t*Fm:2} / {m} = {v:2} m/s. (Häufiger Fehler: das ½ vergessen und mit einem Rechteck rechnen.)"],
    },
    "fiz12-momentum-kinetik-siralama": {
      tr: ["Kinetik enerji ile momentum arasındaki bağıntı: E = ½·m·v² = p² / (2m).", "Momentumlar eşit olduğundan kinetik enerji kütleyle ters orantılıdır: kütlesi küçük olanın kinetik enerjisi büyüktür.", "Kütleler {mK} kg, {mL} kg, {mM} kg; kinetik enerji sıralaması kütle sıralamasının tersidir (eşit kütlelerin enerjileri de eşittir)."],
      en: ["Kinetic energy and momentum are related by E = ½·m·v² = p² / (2m).", "With equal momenta the kinetic energy is inversely proportional to the mass: the lighter object has the larger kinetic energy.", "Masses {mK} kg, {mL} kg, {mM} kg; the energy order is the reverse of the mass order (equal masses have equal energies)."],
      de: ["Kinetische Energie und Impuls hängen über E = ½·m·v² = p² / (2m) zusammen.", "Bei gleichem Impuls ist die kinetische Energie umgekehrt proportional zur Masse: der leichtere Körper hat die größere Energie.", "Massen {mK} kg, {mL} kg, {mM} kg; die Energiereihenfolge ist die Umkehrung der Massenreihenfolge (gleiche Massen, gleiche Energien)."],
    },
  });
})();

// ===================== BASİT HARMONİK HAREKET · ELEKTROSTATİK · FİZİK BİLİMİ · VEKTÖRLER =====================
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  // Çeldirici ve cevabın ikişer ikişer farklı olması için where koşulları (eps: en küçük fark)
  const farkli = (a, eps = 0.05) => a.flatMap((x, i) => a.slice(i + 1).map((y) => `abs(${x} - ${y}) > ${eps}`));
  const add = (t) => QB.add({ subject: "fizik", ...t });
  const V = (q, right, wrong, why) => ({ q, right, wrong, why });
  const TRIG = T("(sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)", "(sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8)", "(sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)");
  const withTrig = (t) => ({ tr: t.tr + " " + TRIG.tr, en: t.en + " " + TRIG.en, de: t.de + " " + TRIG.de });
  const UNIT = T("birim", "units", "Einheiten");

  // ---------- basit harmonik hareket ----------
  add({
    id: "fiz12-bhh-max-ivme", topic: "bhh", grade: 12, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { A: { values: [0.1, 0.2, 0.3, 0.5] }, T: { values: [0.5, 1, 2, 3] }, w: "6 / T", a: "w * w * A" },
    answer: "a", unit: "m/s²",
    distractors: ["w * A", "w * w * A / 2", "w * A * A", "2 * w * w * A"],
    text: T(
      "Bir yayın ucuna bağlı cisim, genliği {A} m ve periyodu {T} s olan basit harmonik hareket yapıyor. Cismin ivmesinin büyüklüğü en fazla kaç m/s² olur? (π = 3)",
      "An object on a spring performs simple harmonic motion with amplitude {A} m and period {T} s. What is the maximum magnitude of its acceleration in m/s²? (π = 3)",
      "Ein Körper an einer Feder führt eine harmonische Schwingung mit der Amplitude {A} m und der Periodendauer {T} s aus. Wie groß ist der Betrag seiner Beschleunigung höchstens in m/s²? (π = 3)",
    ),
    scenarios: [
      {},
      { // 2: hoparlör zarı (frekans ve mm genlik verilir; model: ω = 2π·f)
        vars: { f: { values: [50, 80, 100] }, A: { values: [0.2, 0.5, 1] }, a: "(6 * f) ^ 2 * A / 1000" },
        distractors: ["6 * f * A / 1000", "f * f * A / 1000", "(6 * f) ^ 2 * A / 2000", "(6 * f) ^ 2 * A / 100"],
        text: T(
          "Bir hoparlörün zarı, {f} Hz frekansla ve {A} mm genlikle basit harmonik hareket yapıyor. Zarın ivmesinin büyüklüğü en fazla kaç m/s² olur? (π = 3)",
          "The cone of a loudspeaker performs simple harmonic motion with a frequency of {f} Hz and an amplitude of {A} mm. What is the maximum magnitude of its acceleration in m/s²? (π = 3)",
          "Die Membran eines Lautsprechers schwingt harmonisch mit der Frequenz {f} Hz und der Amplitude {A} mm. Wie groß ist der Betrag ihrer Beschleunigung höchstens in m/s²? (π = 3)",
        ),
        steps: {
          tr: ["Açısal frekans: ω = 2π·f = 2 · 3 · {f} = {=6*f} rad/s. Genlik: A = {A} mm = {=A/1000:4} m.", "İvme uzanımla orantılıdır (a = −ω²·x); en büyük değerini uç noktada alır: a<sub>maks</sub> = ω²·A.", "a<sub>maks</sub> = {=6*f}² · {=A/1000:4} = {a:2} m/s². (Genliği mm'den m'ye çevirmeyi unutma.)"],
          en: ["Angular frequency: ω = 2π·f = 2 · 3 · {f} = {=6*f} rad/s. Amplitude: A = {A} mm = {=A/1000:4} m.", "The acceleration is proportional to the displacement (a = −ω²·x); it is largest at the turning point: a<sub>max</sub> = ω²·A.", "a<sub>max</sub> = {=6*f}² · {=A/1000:4} = {a:2} m/s². (Do not forget to convert mm to m.)"],
          de: ["Kreisfrequenz: ω = 2π·f = 2 · 3 · {f} = {=6*f} rad/s. Amplitude: A = {A} mm = {=A/1000:4} m.", "Die Beschleunigung ist proportional zur Auslenkung (a = −ω²·x); sie ist im Umkehrpunkt am größten: a<sub>max</sub> = ω²·A.", "a<sub>max</sub> = {=6*f}² · {=A/1000:4} = {a:2} m/s². (mm nicht ohne Umrechnung in m verwenden.)"],
        },
      },
      { // 3: rüzgârda sallanan gökdelen (uzun periyot, küçük ivme)
        vars: { A: { values: [0.2, 0.4, 0.6] }, T: { values: [3, 4, 6, 12] }, w: "6 / T", a: "w * w * A" },
        text: T(
          "Rüzgârda sallanan bir gökdelenin tepesi, denge konumu çevresinde genliği {A} m ve periyodu {T} s olan basit harmonik hareket yapıyor. Tepedeki ivmenin büyüklüğü en fazla kaç m/s² olur? (π = 3)",
          "In the wind, the top of a skyscraper sways about its equilibrium position in simple harmonic motion with an amplitude of {A} m and a period of {T} s. What is the maximum magnitude of the acceleration at the top in m/s²? (π = 3)",
          "Die Spitze eines Wolkenkratzers schwankt im Wind harmonisch um ihre Ruhelage mit der Amplitude {A} m und der Periodendauer {T} s. Wie groß ist der Betrag der Beschleunigung an der Spitze höchstens in m/s²? (π = 3)",
        ),
      },
      { // 4: duvar saati sarkacı (tepeden tepeye mesafe verilir; A = d/2)
        vars: { d: { values: [4, 6, 10, 20] }, T: { values: [1, 2] }, w: "6 / T", a: "w * w * d / 200" },
        distractors: ["w * w * d / 100", "w * d / 200", "w * w * d / 400", "w * w * d / 50"],
        text: T(
          "Bir duvar saatinin sarkacının ucu, birbirinden {d} cm uzaktaki iki uç konum arasında gidip geliyor ve her tam salınımı {T} s'de tamamlıyor. Küçük açılar için salınımı basit harmonik sayarsak ucun ivmesinin büyüklüğü en fazla kaç m/s² olur? (π = 3)",
          "The tip of a wall-clock pendulum swings back and forth between two extreme positions {d} cm apart and completes each full oscillation in {T} s. Treating the motion as simple harmonic (small angles), what is the maximum magnitude of the tip's acceleration in m/s²? (π = 3)",
          "Die Spitze des Pendels einer Wanduhr pendelt zwischen zwei Umkehrpunkten, die {d} cm voneinander entfernt sind, und braucht für eine volle Schwingung {T} s. Behandelt man die Bewegung (kleine Winkel) als harmonisch, wie groß ist der Betrag der Beschleunigung der Spitze höchstens in m/s²? (π = 3)",
        ),
        steps: {
          tr: ["İki uç konum arası uzaklık tepeden tepeye mesafedir: genlik bunun yarısıdır, A = {d} / 2 = {=d/2} cm = {=d/200:3} m.", "Açısal frekans: ω = 2π / T = 2 · 3 / {T} = {w:2} rad/s. En büyük ivme uç noktada: a<sub>maks</sub> = ω²·A.", "a<sub>maks</sub> = {w:2}² · {=d/200:3} = {a:2} m/s². (Genlik yerine {d} cm'i kullanmak iki kat büyük sonuç verir.)"],
          en: ["The distance between the two extreme positions is the peak-to-peak distance: the amplitude is half of it, A = {d} / 2 = {=d/2} cm = {=d/200:3} m.", "Angular frequency: ω = 2π / T = 2 · 3 / {T} = {w:2} rad/s. The maximum acceleration occurs at the turning point: a<sub>max</sub> = ω²·A.", "a<sub>max</sub> = {w:2}² · {=d/200:3} = {a:2} m/s². (Using {d} cm instead of the amplitude doubles the result.)"],
          de: ["Der Abstand der beiden Umkehrpunkte ist die doppelte Amplitude: A = {d} / 2 = {=d/2} cm = {=d/200:3} m.", "Kreisfrequenz: ω = 2π / T = 2 · 3 / {T} = {w:2} rad/s. Die größte Beschleunigung tritt im Umkehrpunkt auf: a<sub>max</sub> = ω²·A.", "a<sub>max</sub> = {w:2}² · {=d/200:3} = {a:2} m/s². (Setzt man {d} cm statt der Amplitude ein, wird das Ergebnis doppelt so groß.)"],
        },
      },
      { // 5: titreşen makinedeki sensörün üzerindeki en büyük net kuvvet (F = m·ω²·A)
        vars: { m: { values: [0.2, 0.5, 1] }, A: { values: [1, 2, 4, 5] }, T: { values: [0.5, 1] }, w: "6 / T", F: "m * w * w * A / 100" },
        answer: "F", unit: "N",
        distractors: ["m * w * A / 100", "m * w * w * A / 200", "m * w * w * A", "w * w * A / 100"],
        text: T(
          "Titreşen bir makinenin gövdesine sabitlenmiş {m} kg kütleli bir sensör, {A} cm genlikle ve {T} s periyotla basit harmonik hareket yapıyor. Sensöre etki eden net kuvvetin büyüklüğü en fazla kaç N olur? (π = 3)",
          "A sensor of mass {m} kg is fixed to the housing of a vibrating machine and performs simple harmonic motion with an amplitude of {A} cm and a period of {T} s. What is the maximum magnitude of the net force on the sensor in N? (π = 3)",
          "Ein Sensor der Masse {m} kg ist am Gehäuse einer vibrierenden Maschine befestigt und schwingt harmonisch mit der Amplitude {A} cm und der Periodendauer {T} s. Wie groß ist der Betrag der Nettokraft auf den Sensor höchstens in N? (π = 3)",
        ),
        steps: {
          tr: ["Net kuvvet F = m·a ve ivme uç noktada en büyüktür: F<sub>maks</sub> = m·ω²·A. Açısal frekans: ω = 2π / T = 2 · 3 / {T} = {w:2} rad/s.", "Genlik: A = {A} cm = {=A/100:2} m.", "F<sub>maks</sub> = {m} · {w:2}² · {=A/100:2} = {F:3} N."],
          en: ["Net force F = m·a and the acceleration is largest at the turning point: F<sub>max</sub> = m·ω²·A. Angular frequency: ω = 2π / T = 2 · 3 / {T} = {w:2} rad/s.", "Amplitude: A = {A} cm = {=A/100:2} m.", "F<sub>max</sub> = {m} · {w:2}² · {=A/100:2} = {F:3} N."],
          de: ["Nettokraft F = m·a, und die Beschleunigung ist im Umkehrpunkt am größten: F<sub>max</sub> = m·ω²·A. Kreisfrequenz: ω = 2π / T = 2 · 3 / {T} = {w:2} rad/s.", "Amplitude: A = {A} cm = {=A/100:2} m.", "F<sub>max</sub> = {m} · {w:2}² · {=A/100:2} = {F:3} N."],
        },
      },
    ],
  });

  add({
    id: "fiz12-sarkac-gezegen", topic: "bhh", grade: 12, level: 2,
    vars: { T: { values: [1, 1.5, 2, 3] }, k: { values: [0.25, 0.16, 0.36, 2.25, 4] }, T2: "T / sqrt(k)" },
    answer: "T2", decimals: 2, unit: "s",
    distractors: ["T * sqrt(k)", "T / k", "T * k", "T"],
    text: T(
      "Dünya'da periyodu {T} s olan bir basit sarkaç, yüzeyindeki çekim ivmesi Dünya'dakinin {k} katı olan bir gezegene götürülüyor. Sarkacın boyu değişmediğine göre bu gezegendeki periyodu kaç s olur?",
      "A simple pendulum has a period of {T} s on Earth. It is taken to a planet whose surface gravity is {k} times that of the Earth. If its length does not change, what is its period on this planet in s?",
      "Ein Fadenpendel hat auf der Erde die Periodendauer {T} s. Es wird auf einen Planeten gebracht, dessen Fallbeschleunigung das {k}-Fache der irdischen beträgt. Wie groß ist seine Periodendauer dort in s, wenn die Länge gleich bleibt?",
    ),
    scenarios: [
      {},
      { // 2: ters soru — iki periyottan gezegenin çekim ivmesi
        vars: { T: { values: [1, 2, 3, 4] }, r: { values: [1.25, 2, 2.5] }, T2: "r * T", g2: "10 / (r * r)" },
        answer: "g2", decimals: 2, unit: "m/s²",
        distractors: ["10 * r * r", "10 / r", "10 * r", "5 / (r * r)"],
        text: T(
          "Boyu değişmeyen bir sarkaç Dünya'da (g = 10 m/s²) {T} s periyotla salınırken, bir gök cisminin yüzeyinde {T2} s periyotla salınıyor. Bu gök cisminin yüzeyindeki çekim ivmesi kaç m/s²'dir?",
          "A pendulum of fixed length swings with a period of {T} s on Earth (g = 10 m/s²) and with a period of {T2} s on the surface of another body. What is the gravitational acceleration on the surface of this body in m/s²?",
          "Ein Pendel unveränderter Länge schwingt auf der Erde (g = 10 m/s²) mit der Periodendauer {T} s und auf der Oberfläche eines anderen Himmelskörpers mit {T2} s. Wie groß ist die Fallbeschleunigung auf der Oberfläche dieses Körpers in m/s²?",
        ),
        steps: {
          tr: ["Periyot T = 2π·√(L / g) olduğundan g = 4π²·L / T²; boy aynı kaldığı için g ∝ 1 / T².", "g' / g = (T / T')² = ({T} / {T2})² = {=1/(r*r):4}.", "g' = 10 · {=1/(r*r):4} = {g2:2} m/s². (Periyot büyüdüyse çekim zayıftır.)"],
          en: ["Since T = 2π·√(L / g), we have g = 4π²·L / T²; with the length unchanged, g ∝ 1 / T².", "g' / g = (T / T')² = ({T} / {T2})² = {=1/(r*r):4}.", "g' = 10 · {=1/(r*r):4} = {g2:2} m/s². (A longer period means weaker gravity.)"],
          de: ["Aus T = 2π·√(L / g) folgt g = 4π²·L / T²; bei gleicher Länge gilt g ∝ 1 / T².", "g' / g = (T / T')² = ({T} / {T2})² = {=1/(r*r):4}.", "g' = 10 · {=1/(r*r):4} = {g2:2} m/s². (Längere Periodendauer bedeutet schwächere Gravitation.)"],
        },
      },
      { // 3: fırlatılan roketin içindeki sarkaç (ivmeli çerçeve, g_eş = g + a)
        vars: { T: { values: [1, 2, 3] }, a: { values: [6, 15, 30] }, T2: "T / sqrt(1 + a / 10)" },
        answer: "T2", decimals: 2, unit: "s",
        distractors: ["T * sqrt(1 + a / 10)", "T / (1 + a / 10)", "T * (1 + a / 10)", "T / sqrt(a / 10)"],
        text: T(
          "Yerde periyodu {T} s olan bir sarkaç, kalkışta düşey yukarı doğru {a} m/s² ivmeyle yükselen bir roketin içine asılıyor. Sarkaç roketin içinde küçük genlikle salındığında periyodu kaç s olur? (g = 10 m/s²)",
          "A pendulum with a period of {T} s on the ground is hung inside a rocket that accelerates vertically upward at {a} m/s² during lift-off. What is its period in s when it swings with a small amplitude inside the rocket? (g = 10 m/s²)",
          "Ein Pendel mit der Periodendauer {T} s auf dem Boden hängt in einer Rakete, die beim Start senkrecht nach oben mit {a} m/s² beschleunigt. Wie groß ist seine Periodendauer in s bei kleiner Amplitude in der Rakete? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["İvmeli roketin içinde sarkaca etkiyen görünür çekim ivmesi g' = g + a = 10 + {a} = {=10+a} m/s²'dir (yukarı ivmede \"ağırlık\" artar).", "T' / T = √(g / g') = √(10 / {=10+a}).", "T' = {T} / √({=1+a/10:2}) = {T2:2} s."],
          en: ["Inside the accelerating rocket the pendulum feels an effective gravity g' = g + a = 10 + {a} = {=10+a} m/s² (upward acceleration increases the apparent weight).", "T' / T = √(g / g') = √(10 / {=10+a}).", "T' = {T} / √({=1+a/10:2}) = {T2:2} s."],
          de: ["In der beschleunigten Rakete wirkt auf das Pendel die effektive Fallbeschleunigung g' = g + a = 10 + {a} = {=10+a} m/s² (Beschleunigung nach oben erhöht das scheinbare Gewicht).", "T' / T = √(g / g') = √(10 / {=10+a}).", "T' = {T} / √({=1+a/10:2}) = {T2:2} s."],
        },
      },
      { // 4: boy da uzatılıyor (iki değişiklik birlikte)
        vars: { T: { values: [1, 1.5, 2, 3] }, k: { values: [0.25, 0.16, 0.36, 2.25, 4] }, n: { values: [4, 9, 16] }, T2: "T * sqrt(n / k)" },
        where: ["T2 <= 20"],
        answer: "T2", decimals: 2, unit: "s",
        distractors: ["T * sqrt(k / n)", "T * n / k", "T * sqrt(n * k)", "T * sqrt(n) / k"],
        text: T(
          "Dünya'da periyodu {T} s olan bir laboratuvar sarkacının ipi {n} katına uzatılıyor ve sarkaç, yüzeyindeki çekim ivmesi Dünya'dakinin {k} katı olan bir gezegene götürülüyor. Sarkacın bu gezegendeki periyodu kaç s olur?",
          "The string of a laboratory pendulum with a period of {T} s on Earth is lengthened to {n} times its original length, and the pendulum is taken to a planet whose surface gravity is {k} times that of Earth. What is its period on this planet in s?",
          "Die Schnur eines Laborpendels mit der Periodendauer {T} s auf der Erde wird auf das {n}-Fache verlängert, und das Pendel kommt auf einen Planeten, dessen Fallbeschleunigung das {k}-Fache der irdischen beträgt. Wie groß ist seine Periodendauer dort in s?",
        ),
        steps: {
          tr: ["T = 2π·√(L / g): periyot √L ile doğru, √g ile ters orantılıdır. Boy {n} katına, çekim ivmesi {k} katına çıkıyor.", "T' / T = √(L' / L) · √(g / g') = √({n}) · √(1 / {k}) = √({n} / {k}).", "T' = {T} · √({n} / {k}) = {T2:2} s."],
          en: ["T = 2π·√(L / g): the period is proportional to √L and inversely proportional to √g. The length becomes {n} times and the gravity {k} times as large.", "T' / T = √(L' / L) · √(g / g') = √({n}) · √(1 / {k}) = √({n} / {k}).", "T' = {T} · √({n} / {k}) = {T2:2} s."],
          de: ["T = 2π·√(L / g): Die Periodendauer ist proportional zu √L und umgekehrt proportional zu √g. Die Länge wird {n}-mal, die Fallbeschleunigung {k}-mal so groß.", "T' / T = √(L' / L) · √(g / g') = √({n}) · √(1 / {k}) = √({n} / {k}).", "T' = {T} · √({n} / {k}) = {T2:2} s."],
        },
      },
      { // 5: dakikadaki salınım sayısı
        vars: { T: { values: [1, 1.5, 2, 3] }, k: { values: [0.25, 0.16, 0.36, 2.25, 4] }, T2: "T / sqrt(k)", N: "60 / T2" },
        answer: "N", decimals: 0, unit: "",
        distractors: ["60 * k / T", "60 / T", "60 / (T * k)", "60 * T2"],
        text: T(
          "Dünya'da periyodu {T} s olan bir sarkaç, yüzeyindeki çekim ivmesi Dünya'dakinin {k} katı olan bir gök cismine götürülüyor. Sarkaç bu gök cisminde 1 dakikada kaç tam salınım yapar?",
          "A pendulum with a period of {T} s on Earth is taken to a body whose surface gravity is {k} times that of Earth. How many complete oscillations does it make in one minute on this body?",
          "Ein Pendel mit der Periodendauer {T} s auf der Erde wird zu einem Himmelskörper gebracht, dessen Fallbeschleunigung das {k}-Fache der irdischen beträgt. Wie viele volle Schwingungen führt es dort in einer Minute aus?",
        ),
        steps: {
          tr: ["Önce yeni periyodu bulalım: T' = T·√(g / g') = {T} / √{k} = {T2:3} s.", "Frekans periyodun tersidir; 1 dakika = 60 s içindeki salınım sayısı N = 60 / T'.", "N = 60 / {T2:3} = {N:0} tam salınım."],
          en: ["First find the new period: T' = T·√(g / g') = {T} / √{k} = {T2:3} s.", "Frequency is the reciprocal of the period; the number of oscillations in one minute (60 s) is N = 60 / T'.", "N = 60 / {T2:3} = {N:0} complete oscillations."],
          de: ["Zuerst die neue Periodendauer: T' = T·√(g / g') = {T} / √{k} = {T2:3} s.", "Die Frequenz ist der Kehrwert der Periodendauer; die Anzahl der Schwingungen in einer Minute (60 s) ist N = 60 / T'.", "N = 60 / {T2:3} = {N:0} volle Schwingungen."],
        },
      },
    ],
  });

  add({
    id: "fiz12-bhh-yay-baglama", topic: "bhh", grade: 12, level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      m: { values: [0.5, 1, 2, 4] }, k: { values: [50, 100, 200, 400] }, n: { values: [2, 3, 4] }, par: { values: [0, 1] },
      Te: "6 * sqrt(if(par, m / (n * k), n * m / k))",
    },
    answer: "Te", unit: "s",
    distractors: ["6 * sqrt(if(par, n * m / k, m / (n * k)))", "6 * sqrt(m / k)", "3 * sqrt(if(par, m / (n * k), n * m / k))", "6 * n * sqrt(if(par, m / (n * k), n * m / k))"],
    text: T(
      "Yay sabiti {k} N/m olan {n} özdeş yay {if:par|paralel|seri} bağlanıyor ve oluşan sistemin ucuna {m} kg kütleli bir cisim asılıyor. Cisim düşey doğrultuda küçük genlikle titreştirildiğinde periyodu kaç s olur? (π = 3)",
      "{n} identical springs with spring constant {k} N/m are connected {if:par|in parallel|in series}, and an object of mass {m} kg is hung from the combination. What is the period in s when the object oscillates vertically with a small amplitude? (π = 3)",
      "{n} gleiche Federn mit der Federkonstante {k} N/m werden {if:par|parallel|in Reihe} geschaltet; daran hängt ein Körper der Masse {m} kg. Wie groß ist die Periodendauer in s, wenn er senkrecht mit kleiner Amplitude schwingt? (π = 3)",
    ),
    scenarios: [
      {},
      { // 2: iki farklı yay (şekilli), seri ya da paralel
        vars: {
          m: { values: [0.5, 1, 2, 4] }, k1: { values: [100, 200, 300] }, k2: { values: [100, 400, 600] }, par: { values: [0, 1] },
          kp: "k1 + k2", ks: "k1 * k2 / (k1 + k2)", ke: "if(par, kp, ks)", Te: "6 * sqrt(m / ke)",
        },
        where: ["k1 != k2", "Te <= 3"],
        answer: "Te", decimals: 2, unit: "s",
        distractors: ["6 * sqrt(m / if(par, ks, kp))", "3 * sqrt(m / ke)", "6 * sqrt(m / ((k1 + k2) / 2))", "6 * sqrt(m / k1)"],
        text: T(
          "Yay sabitleri k₁ = {k1} N/m ve k₂ = {k2} N/m olan iki yay şekildeki gibi {if:par|paralel|seri} bağlanıyor ve oluşan sistemin ucuna {m} kg kütleli bir cisim asılıyor. Cisim düşey doğrultuda küçük genlikle titreştirildiğinde periyodu kaç s olur? (π = 3)",
          "Two springs with spring constants k₁ = {k1} N/m and k₂ = {k2} N/m are connected {if:par|in parallel|in series} as shown, and an object of mass {m} kg is hung from the combination. What is the period in s when the object oscillates vertically with a small amplitude? (π = 3)",
          "Zwei Federn mit den Federkonstanten k₁ = {k1} N/m und k₂ = {k2} N/m sind wie abgebildet {if:par|parallel|in Reihe} geschaltet; daran hängt ein Körper der Masse {m} kg. Wie groß ist die Periodendauer in s, wenn er senkrecht mit kleiner Amplitude schwingt? (π = 3)",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 200);
          if (v.par) {
            s.add(f.tavan(110, 240, 14), f.yayCiz(140, 14, 140, 100, 9, 7), f.yayCiz(210, 14, 210, 100, 9, 7), f.line(120, 100, 230, 100, "ln thick"),
              f.line(175, 100, 175, 118), f.nesne("weight", 150, 118, 50, 36, "m"),
              f.text(128, 58, "k_1", { a: "end", cls: "b", halo: true }), f.text(222, 58, "k_2", { a: "start", cls: "b", halo: true }));
          } else {
            s.add(f.tavan(140, 210, 14), f.yayCiz(175, 14, 175, 70, 7, 7), f.yayCiz(175, 70, 175, 126, 7, 7), f.nesne("weight", 150, 126, 50, 36, "m"),
              f.text(190, 42, "k_1", { a: "start", cls: "b", halo: true }), f.text(190, 98, "k_2", { a: "start", cls: "b", halo: true }));
          }
          return s;
        },
        steps: {
          tr: ["{if:par|Paralel bağlı yaylarda yay sabitleri toplanır: k<sub>eş</sub> = {k1} + {k2} = {kp} N/m.|Seri bağlı yaylarda 1/k<sub>eş</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> olur: k<sub>eş</sub> = {k1}·{k2} / ({k1} + {k2}) = {ks:2} N/m.}", "Yay–kütle sisteminin periyodu: T = 2π·√(m / k<sub>eş</sub>); çekim ivmesine bağlı değildir.", "T = 2 · 3 · √({m} / {ke:2}) = {Te:2} s."],
          en: ["{if:par|For springs in parallel the spring constants add: k<sub>eq</sub> = {k1} + {k2} = {kp} N/m.|For springs in series 1/k<sub>eq</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub>: k<sub>eq</sub> = {k1}·{k2} / ({k1} + {k2}) = {ks:2} N/m.}", "Period of a mass–spring system: T = 2π·√(m / k<sub>eq</sub>); it does not depend on gravity.", "T = 2 · 3 · √({m} / {ke:2}) = {Te:2} s."],
          de: ["{if:par|Bei Parallelschaltung addieren sich die Federkonstanten: k<sub>ges</sub> = {k1} + {k2} = {kp} N/m.|Bei Reihenschaltung gilt 1/k<sub>ges</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub>: k<sub>ges</sub> = {k1}·{k2} / ({k1} + {k2}) = {ks:2} N/m.}", "Periodendauer des Federpendels: T = 2π·√(m / k<sub>ges</sub>); sie hängt nicht von g ab.", "T = 2 · 3 · √({m} / {ke:2}) = {Te:2} s."],
        },
      },
      { // 3: yatay düzlemde kütle iki duvar arasında, iki yay iki yandan (şekilli)
        vars: { m: { values: [0.5, 1, 2, 4] }, k1: { values: [20, 40, 60, 100] }, k2: { values: [30, 60, 100, 140] }, kt: "k1 + k2", Te: "6 * sqrt(m / kt)" },
        answer: "Te", decimals: 2, unit: "s",
        distractors: ["6 * sqrt(m * (k1 + k2) / (k1 * k2))", "6 * sqrt(m / k1)", "3 * sqrt(m / kt)", "6 * sqrt(2 * m / kt)"],
        text: T(
          "Sürtünmesiz yatay düzlemde {m} kg kütleli bir blok, yay sabitleri k₁ = {k1} N/m ve k₂ = {k2} N/m olan iki yayla şekildeki gibi iki duvar arasına bağlanmıştır. Yaylar blok dengedeyken doğal boylarındadır. Blok yatayda hafifçe çekilip bırakılırsa periyodu kaç s olur? (π = 3)",
          "On a frictionless horizontal surface a block of mass {m} kg is held between two walls by two springs with spring constants k₁ = {k1} N/m and k₂ = {k2} N/m, as shown. The springs are at their natural length when the block is at rest. If the block is pulled slightly sideways and released, what is its period in s? (π = 3)",
          "Auf einer reibungsfreien waagerechten Ebene ist ein Block der Masse {m} kg wie abgebildet mit zwei Federn (k₁ = {k1} N/m, k₂ = {k2} N/m) zwischen zwei Wänden befestigt. Im Gleichgewicht haben die Federn ihre natürliche Länge. Wird der Block seitlich ausgelenkt und losgelassen, wie groß ist seine Periodendauer in s? (π = 3)",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 130);
          s.add(f.zemin("plain", 26, 314, 96), f.duvar(26, 36, 96, -1), f.duvar(314, 36, 96, 1), f.yayCiz(26, 74, 140, 74, 8, 7), f.yayCiz(200, 74, 314, 74, 8, 7), f.nesne("crate", 140, 52, 60, 44, "m"),
            f.text(83, 54, "k_1", { cls: "b", halo: true }), f.text(257, 54, "k_2", { cls: "b", halo: true }));
          return s;
        },
        steps: {
          tr: ["Blok x kadar kaydırılınca bir yay uzar, öbürü sıkışır; ikisi de bloğu denge konumuna doğru iter: F = −(k<sub>1</sub> + k<sub>2</sub>)·x. Yani k<sub>eş</sub> = k<sub>1</sub> + k<sub>2</sub> = {k1} + {k2} = {kt} N/m (paralel gibi davranırlar).", "T = 2π·√(m / k<sub>eş</sub>).", "T = 2 · 3 · √({m} / {kt}) = {Te:2} s."],
          en: ["When the block is displaced by x, one spring stretches and the other is compressed; both push the block back toward equilibrium: F = −(k<sub>1</sub> + k<sub>2</sub>)·x. So k<sub>eq</sub> = k<sub>1</sub> + k<sub>2</sub> = {k1} + {k2} = {kt} N/m (they act like parallel springs).", "T = 2π·√(m / k<sub>eq</sub>).", "T = 2 · 3 · √({m} / {kt}) = {Te:2} s."],
          de: ["Wird der Block um x verschoben, wird eine Feder gedehnt und die andere gestaucht; beide treiben ihn zur Gleichgewichtslage zurück: F = −(k<sub>1</sub> + k<sub>2</sub>)·x. Also k<sub>ges</sub> = k<sub>1</sub> + k<sub>2</sub> = {k1} + {k2} = {kt} N/m (wie parallelgeschaltete Federn).", "T = 2π·√(m / k<sub>ges</sub>).", "T = 2 · 3 · √({m} / {kt}) = {Te:2} s."],
        },
      },
      { // 4: ters soru — periyottan kütle
        vars: {
          m: { values: [0.5, 1, 2, 4] }, k: { values: [50, 100, 200, 400] }, n: { values: [2, 3, 4] }, par: { values: [0, 1] },
          ke: "if(par, n * k, k / n)", Te: "6 * sqrt(m / ke)",
        },
        where: ["abs(round(100 * Te) - 100 * Te) < 0.000001", "Te <= 2.5"],
        answer: "m", unit: "kg",
        distractors: ["if(par, k / n, n * k) * Te * Te / 36", "k * Te * Te / 36", "ke * Te * Te / 9", "ke * Te / 6"],
        text: T(
          "Yay sabiti {k} N/m olan {n} özdeş yay {if:par|paralel|seri} bağlanıyor ve sistemin ucuna bir cisim asılıyor. Cisim düşey doğrultuda küçük genlikle titreştirildiğinde periyodu {Te} s olarak ölçülüyor. Cismin kütlesi kaç kg'dır? (π = 3)",
          "{n} identical springs with spring constant {k} N/m are connected {if:par|in parallel|in series} and an object is hung from the combination. When the object oscillates vertically with a small amplitude, the period is measured as {Te} s. What is the mass of the object in kg? (π = 3)",
          "{n} gleiche Federn mit der Federkonstante {k} N/m werden {if:par|parallel|in Reihe} geschaltet; daran hängt ein Körper. Schwingt er senkrecht mit kleiner Amplitude, wird die Periodendauer {Te} s gemessen. Wie groß ist die Masse des Körpers in kg? (π = 3)",
        ),
        steps: {
          tr: ["{if:par|Paralel bağlı yaylarda k<sub>eş</sub> = {n} · {k} = {=n*k} N/m.|Seri bağlı özdeş yaylarda k<sub>eş</sub> = {k} / {n} = {=k/n:2} N/m.}", "T = 2π·√(m / k<sub>eş</sub>) bağıntısından m = k<sub>eş</sub>·T² / (4π²) = k<sub>eş</sub>·T² / 36.", "m = {ke:2} · {Te}² / 36 = {m:2} kg."],
          en: ["{if:par|For springs in parallel k<sub>eq</sub> = {n} · {k} = {=n*k} N/m.|For identical springs in series k<sub>eq</sub> = {k} / {n} = {=k/n:2} N/m.}", "From T = 2π·√(m / k<sub>eq</sub>): m = k<sub>eq</sub>·T² / (4π²) = k<sub>eq</sub>·T² / 36.", "m = {ke:2} · {Te}² / 36 = {m:2} kg."],
          de: ["{if:par|Bei Parallelschaltung k<sub>ges</sub> = {n} · {k} = {=n*k} N/m.|Bei Reihenschaltung gleicher Federn k<sub>ges</sub> = {k} / {n} = {=k/n:2} N/m.}", "Aus T = 2π·√(m / k<sub>ges</sub>) folgt m = k<sub>ges</sub>·T² / (4π²) = k<sub>ges</sub>·T² / 36.", "m = {ke:2} · {Te}² / 36 = {m:2} kg."],
        },
      },
      { // 5: yay eşit parçalara kesilir
        vars: { m: { values: [0.5, 1, 2, 4] }, k: { values: [20, 50, 100, 200] }, n: { values: [2, 3, 4] }, kn: "n * k", Te: "6 * sqrt(m / kn)" },
        answer: "Te", decimals: 2, unit: "s",
        distractors: ["6 * sqrt(m / k)", "6 * sqrt(n * m / k)", "3 * sqrt(m / kn)", "6 * sqrt(m / (n * n * k))"],
        text: T(
          "Yay sabiti {k} N/m olan homojen bir yay {n} eşit parçaya kesiliyor. Parçalardan biri tavana asılıyor ve ucuna {m} kg kütleli bir cisim bağlanıyor. Cisim düşey doğrultuda küçük genlikle titreştirildiğinde periyodu kaç s olur? (π = 3)",
          "A uniform spring with spring constant {k} N/m is cut into {n} equal pieces. One piece is hung from the ceiling and an object of mass {m} kg is attached to its end. What is the period in s when the object oscillates vertically with a small amplitude? (π = 3)",
          "Eine gleichmäßige Feder mit der Federkonstante {k} N/m wird in {n} gleiche Stücke geschnitten. Ein Stück wird an der Decke aufgehängt und mit einem Körper der Masse {m} kg belastet. Wie groß ist die Periodendauer in s, wenn er senkrecht mit kleiner Amplitude schwingt? (π = 3)",
        ),
        steps: {
          tr: ["Yayı {n} eşit parçaya kesmek, aynı yayın {n} parçasını seri bağlamanın tersidir: seri bağlı {n} parçanın eşdeğeri {k} N/m olduğuna göre her parçanın yay sabiti k' = {n}·{k} = {kn} N/m'dir (kısa yay daha serttir).", "T = 2π·√(m / k').", "T = 2 · 3 · √({m} / {kn}) = {Te:2} s."],
          en: ["Cutting the spring into {n} equal pieces is the reverse of connecting {n} pieces in series: since {n} pieces in series are equivalent to {k} N/m, each piece has k' = {n}·{k} = {kn} N/m (a shorter spring is stiffer).", "T = 2π·√(m / k').", "T = 2 · 3 · √({m} / {kn}) = {Te:2} s."],
          de: ["Das Zerschneiden in {n} gleiche Stücke ist die Umkehrung der Reihenschaltung: {n} Stücke in Reihe ergeben {k} N/m, also hat jedes Stück k' = {n}·{k} = {kn} N/m (eine kürzere Feder ist härter).", "T = 2π·√(m / k').", "T = 2 · 3 · √({m} / {kn}) = {Te:2} s."],
        },
      },
    ],
  });

  add({
    id: "fiz12-bhh-yargi", topic: "bhh", grade: 12, level: 2,
    vars: { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
    where: "s1 + s2 + s3 >= 1",
    statements: [
      { text: T("Cismin sürati {if:s1|denge konumunda|uç noktalarda} en büyüktür.", "The speed of the object is greatest {if:s1|at the equilibrium position|at the turning points}.", "Die Geschwindigkeit des Körpers ist {if:s1|in der Gleichgewichtslage|in den Umkehrpunkten} am größten."), truth: "s1" },
      { text: T("Cismin ivmesinin büyüklüğü {if:s2|uç noktalarda|denge konumunda} en büyüktür.", "The magnitude of its acceleration is greatest {if:s2|at the turning points|at the equilibrium position}.", "Der Betrag der Beschleunigung ist {if:s2|in den Umkehrpunkten|in der Gleichgewichtslage} am größten."), truth: "s2" },
      { text: T("Genlik iki katına çıkarılırsa periyot {if:s3|değişmez|iki katına çıkar}.", "If the amplitude is doubled, the period {if:s3|stays the same|doubles}.", "Wird die Amplitude verdoppelt, {if:s3|bleibt die Periodendauer gleich|verdoppelt sich die Periodendauer}."), truth: "s3" },
    ],
    text: T(
      "Sürtünmesiz yatay düzlemde bir yaya bağlı cisim, denge konumu etrafında basit harmonik hareket yapıyor. Buna göre,",
      "An object attached to a spring on a frictionless horizontal surface performs simple harmonic motion about its equilibrium position.",
      "Ein Körper an einer Feder führt auf einer reibungsfreien waagerechten Ebene eine harmonische Schwingung um seine Gleichgewichtslage aus.",
    ),
    scenarios: [
      {},
      { // 2: basit sarkaç
        text: T(
          "Boyu 1 m olan bir basit sarkaç, ucundaki cisimle birlikte düşeyle 6° yapacak şekilde çekilip serbest bırakıldı ve küçük açılarla salınıyor. Buna göre,",
          "A simple pendulum of length 1 m with a bob is pulled aside by 6° from the vertical, released, and swings with small angles. Accordingly,",
          "Ein Fadenpendel der Länge 1 m wird um 6° aus der Senkrechten ausgelenkt, losgelassen und schwingt mit kleinen Winkeln. Demnach gilt:",
        ),
        statements: [
          { text: T("Cismin sürati {if:s1|en alt noktadan geçerken|uç noktalarda} en büyüktür.", "The speed of the bob is greatest {if:s1|as it passes the lowest point|at the turning points}.", "Die Geschwindigkeit des Pendelkörpers ist {if:s1|beim Durchgang durch den tiefsten Punkt|in den Umkehrpunkten} am größten.") },
          { text: T("İpteki gerilme kuvveti {if:s2|en alt noktada|uç noktalarda} en büyüktür.", "The tension in the string is greatest {if:s2|at the lowest point|at the turning points}.", "Die Seilkraft ist {if:s2|im tiefsten Punkt|in den Umkehrpunkten} am größten.") },
          { text: T("İpin boyu 4 katına çıkarılırsa periyot {if:s3|2 katına|4 katına} çıkar.", "If the length of the string is quadrupled, the period becomes {if:s3|2 times|4 times} as long.", "Wird die Schnurlänge vervierfacht, wird die Periodendauer {if:s3|2-mal|4-mal} so groß.") },
        ],
        steps: {
          tr: ["Enerjinin korunumundan en alt noktada potansiyel enerji en küçük, sürat en büyüktür; uç noktada sürat sıfırdır. Gerilme T = m·g·cosθ + m·v²/L olduğundan en alt noktada (θ = 0, v en büyük) en büyüktür.", "I. yargı: Sürat en alt noktada en büyüktür → {if:s1|doğru|yanlış}. II. yargı: Gerilme en alt noktada en büyüktür → {if:s2|doğru|yanlış}.", "III. yargı: T = 2π·√(L / g) → boy 4 katına çıkınca periyot √4 = 2 katına çıkar → {if:s3|doğru|yanlış}."],
          en: ["By energy conservation the potential energy is lowest and the speed greatest at the lowest point; the speed is zero at the turning points. The tension T = m·g·cosθ + m·v²/L is largest at the lowest point (θ = 0, greatest v).", "Statement I: the speed is greatest at the lowest point → {if:s1|true|false}. Statement II: the tension is greatest at the lowest point → {if:s2|true|false}.", "Statement III: T = 2π·√(L / g) → quadrupling the length multiplies the period by √4 = 2 → {if:s3|true|false}."],
          de: ["Nach dem Energiesatz ist im tiefsten Punkt die potenzielle Energie am kleinsten und die Geschwindigkeit am größten; in den Umkehrpunkten ist sie null. Die Seilkraft T = m·g·cosθ + m·v²/L ist im tiefsten Punkt (θ = 0, größtes v) am größten.", "Aussage I: Die Geschwindigkeit ist im tiefsten Punkt am größten → {if:s1|richtig|falsch}. Aussage II: Die Seilkraft ist im tiefsten Punkt am größten → {if:s2|richtig|falsch}.", "Aussage III: T = 2π·√(L / g) → bei vierfacher Länge wird die Periodendauer √4 = 2-mal so groß → {if:s3|richtig|falsch}."],
        },
      },
      { // 3: tavandan asılı yay–kütle (düşey)
        text: T(
          "Tavana asılı bir yayın ucuna bağlanan cisim, denge konumundan aşağı çekilip bırakılıyor ve düşey doğrultuda basit harmonik hareket yapıyor. Yay hareket boyunca hep gergin kalıyor. Buna göre,",
          "An object attached to the end of a spring hung from the ceiling is pulled down from its equilibrium position and released, and performs simple harmonic motion in the vertical direction. The spring stays taut throughout. Accordingly,",
          "Ein Körper an einer von der Decke hängenden Feder wird aus der Gleichgewichtslage nach unten gezogen, losgelassen und schwingt senkrecht harmonisch. Die Feder bleibt dabei stets gespannt. Demnach gilt:",
        ),
        statements: [
          { text: T("Cisim dengedeyken yay {if:s1|uzamış durumdadır|doğal boyundadır}.", "When the object is at equilibrium the spring is {if:s1|stretched|at its natural length}.", "Im Gleichgewicht ist die Feder {if:s1|gedehnt|in ihrer natürlichen Länge}.") },
          { text: T("Cisim en alt noktadayken ivmesi {if:s2|yukarı|aşağı} yönlüdür.", "At the lowest point the acceleration of the object points {if:s2|upward|downward}.", "Im tiefsten Punkt ist die Beschleunigung des Körpers nach {if:s2|oben|unten} gerichtet.") },
          { text: T("Sistem Ay'a götürülüp aynı şekilde titreştirilirse periyot {if:s3|değişmez|artar}.", "If the system is taken to the Moon and set oscillating in the same way, the period {if:s3|stays the same|increases}.", "Wird das System zum Mond gebracht und genauso in Schwingung versetzt, {if:s3|bleibt die Periodendauer gleich|nimmt die Periodendauer zu}.") },
        ],
        steps: {
          tr: ["Dengede yay kuvveti ağırlığı dengeler: k·Δℓ = m·g → yay doğal boyuna göre uzamıştır. En alt noktada yay kuvveti k·(Δℓ + A), ağırlıktan büyüktür; net kuvvet ve ivme yukarı yönlüdür.", "I. yargı: Dengede yay uzamıştır → {if:s1|doğru|yanlış}. II. yargı: En alt noktada ivme yukarı yönlüdür → {if:s2|doğru|yanlış}.", "III. yargı: T = 2π·√(m / k) çekim ivmesine bağlı değildir; Ay'da da aynıdır → {if:s3|doğru|yanlış}."],
          en: ["At equilibrium the spring force balances the weight: k·Δℓ = m·g, so the spring is stretched. At the lowest point the spring force k·(Δℓ + A) exceeds the weight; the net force and acceleration point upward.", "Statement I: at equilibrium the spring is stretched → {if:s1|true|false}. Statement II: at the lowest point the acceleration points upward → {if:s2|true|false}.", "Statement III: T = 2π·√(m / k) does not depend on gravity; it is the same on the Moon → {if:s3|true|false}."],
          de: ["Im Gleichgewicht hält die Federkraft das Gewicht: k·Δℓ = m·g, die Feder ist also gedehnt. Im tiefsten Punkt ist die Federkraft k·(Δℓ + A) größer als das Gewicht; Nettokraft und Beschleunigung zeigen nach oben.", "Aussage I: Im Gleichgewicht ist die Feder gedehnt → {if:s1|richtig|falsch}. Aussage II: Im tiefsten Punkt zeigt die Beschleunigung nach oben → {if:s2|richtig|falsch}.", "Aussage III: T = 2π·√(m / k) hängt nicht von g ab; auf dem Mond ist sie gleich → {if:s3|richtig|falsch}."],
        },
      },
      { // 4: konum denklemi x = A·cos(2πt/T) üzerinden yargılar
        text: T(
          "Bir cismin denge konumuna göre uzanımı x = A·cos(2π·t / T) bağıntısıyla veriliyor (A: genlik, T: periyot). Buna göre,",
          "The displacement of an object from its equilibrium position is given by x = A·cos(2π·t / T) (A: amplitude, T: period). Accordingly,",
          "Die Auslenkung eines Körpers aus der Gleichgewichtslage ist durch x = A·cos(2π·t / T) gegeben (A: Amplitude, T: Periodendauer). Demnach gilt:",
        ),
        statements: [
          { text: T("t = 0 anında cismin sürati {if:s1|sıfırdır|en büyüktür}.", "At t = 0 the speed of the object is {if:s1|zero|at its maximum}.", "Zur Zeit t = 0 ist die Geschwindigkeit des Körpers {if:s1|null|am größten}.") },
          { text: T("t = T/4 anında cismin ivmesi {if:s2|sıfırdır|en büyüktür}.", "At t = T/4 the acceleration of the object is {if:s2|zero|at its maximum}.", "Zur Zeit t = T/4 ist die Beschleunigung des Körpers {if:s2|null|am größten}.") },
          { text: T("t = T/2 anında cismin uzanımı {if:s3|−A değerindedir|sıfırdır}.", "At t = T/2 the displacement of the object is {if:s3|−A|zero}.", "Zur Zeit t = T/2 beträgt die Auslenkung des Körpers {if:s3|−A|null}.") },
        ],
        steps: {
          tr: ["x = A·cos(ωt) için v = −A·ω·sin(ωt) ve a = −A·ω²·cos(ωt) (ω = 2π / T).", "I. yargı: t = 0'da sin 0 = 0 → v = 0 (cisim uç noktadadır) → {if:s1|doğru|yanlış}. II. yargı: t = T/4'te cos(π/2) = 0 → a = 0 (cisim denge konumundan geçer) → {if:s2|doğru|yanlış}.", "III. yargı: t = T/2'de cos π = −1 → x = −A → {if:s3|doğru|yanlış}."],
          en: ["For x = A·cos(ωt): v = −A·ω·sin(ωt) and a = −A·ω²·cos(ωt) (ω = 2π / T).", "Statement I: at t = 0, sin 0 = 0 → v = 0 (the object is at a turning point) → {if:s1|true|false}. Statement II: at t = T/4, cos(π/2) = 0 → a = 0 (the object passes through equilibrium) → {if:s2|true|false}.", "Statement III: at t = T/2, cos π = −1 → x = −A → {if:s3|true|false}."],
          de: ["Für x = A·cos(ωt) gilt v = −A·ω·sin(ωt) und a = −A·ω²·cos(ωt) (ω = 2π / T).", "Aussage I: Bei t = 0 ist sin 0 = 0 → v = 0 (der Körper ist im Umkehrpunkt) → {if:s1|richtig|falsch}. Aussage II: Bei t = T/4 ist cos(π/2) = 0 → a = 0 (Durchgang durch die Gleichgewichtslage) → {if:s2|richtig|falsch}.", "Aussage III: Bei t = T/2 ist cos π = −1 → x = −A → {if:s3|richtig|falsch}."],
        },
      },
      { // 5: enerji dönüşümü
        text: T(
          "Sürtünmesiz yatay düzlemde yaya bağlı bir cisim, genliği A olan basit harmonik hareket yapıyor. Toplam mekanik enerji E'dir. Buna göre,",
          "An object attached to a spring on a frictionless horizontal surface performs simple harmonic motion with amplitude A. The total mechanical energy is E. Accordingly,",
          "Ein an einer Feder befestigter Körper schwingt auf einer reibungsfreien waagerechten Ebene harmonisch mit der Amplitude A. Die mechanische Gesamtenergie ist E. Demnach gilt:",
        ),
        statements: [
          { text: T("Denge konumundan geçerken kinetik enerji {if:s1|en büyüktür|sıfırdır}.", "When the object passes the equilibrium position its kinetic energy is {if:s1|at its maximum|zero}.", "Beim Durchgang durch die Gleichgewichtslage ist die kinetische Energie {if:s1|am größten|null}.") },
          { text: T("Uç noktada yayın esneklik potansiyel enerjisi {if:s2|E'ye eşittir|sıfırdır}.", "At a turning point the elastic potential energy of the spring is {if:s2|equal to E|zero}.", "In einem Umkehrpunkt ist die Spannenergie der Feder {if:s2|gleich E|null}.") },
          { text: T("x = A/2 konumundan geçerken kinetik enerji E'nin {if:s3|3/4'üdür|yarısıdır}.", "When the object passes x = A/2 its kinetic energy is {if:s3|3/4 of E|half of E}.", "Beim Durchgang durch x = A/2 beträgt die kinetische Energie {if:s3|3/4 von E|die Hälfte von E}.") },
        ],
        steps: {
          tr: ["E = ½·k·A² sabittir; E<sub>p</sub> = ½·k·x² ve E<sub>k</sub> = E − E<sub>p</sub>. Denge konumunda (x = 0) E<sub>p</sub> = 0, E<sub>k</sub> = E; uç noktada (x = A) E<sub>p</sub> = E, E<sub>k</sub> = 0.", "I. yargı → {if:s1|doğru|yanlış}. II. yargı → {if:s2|doğru|yanlış}.", "III. yargı: x = A/2'de E<sub>p</sub> = ½·k·(A/2)² = E/4, dolayısıyla E<sub>k</sub> = ¾·E (yarısı değil) → {if:s3|doğru|yanlış}."],
          en: ["E = ½·k·A² is constant; E<sub>p</sub> = ½·k·x² and E<sub>k</sub> = E − E<sub>p</sub>. At equilibrium (x = 0) E<sub>p</sub> = 0 and E<sub>k</sub> = E; at a turning point (x = A) E<sub>p</sub> = E and E<sub>k</sub> = 0.", "Statement I → {if:s1|true|false}. Statement II → {if:s2|true|false}.", "Statement III: at x = A/2, E<sub>p</sub> = ½·k·(A/2)² = E/4, so E<sub>k</sub> = ¾·E (not half) → {if:s3|true|false}."],
          de: ["E = ½·k·A² ist konstant; E<sub>p</sub> = ½·k·x² und E<sub>k</sub> = E − E<sub>p</sub>. In der Gleichgewichtslage (x = 0) ist E<sub>p</sub> = 0 und E<sub>k</sub> = E; im Umkehrpunkt (x = A) ist E<sub>p</sub> = E und E<sub>k</sub> = 0.", "Aussage I → {if:s1|richtig|falsch}. Aussage II → {if:s2|richtig|falsch}.", "Aussage III: Bei x = A/2 ist E<sub>p</sub> = ½·k·(A/2)² = E/4, also E<sub>k</sub> = ¾·E (nicht die Hälfte) → {if:s3|richtig|falsch}."],
        },
      },
    ],
  });

  add({
    id: "fiz12-bhh-konum-hiz", topic: "bhh", grade: 12, level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      s: { min: 1, max: 5 },
      A: "pick(s, 5, 5, 10, 10, 13)", x: "pick(s, 3, 4, 6, 8, 5)", r: "pick(s, 4, 3, 8, 6, 12)",
      w: { values: [5, 10, 20] }, m: { values: [0.5, 1, 2] }, k: "w * w * m", v: "w * r / 100",
    },
    answer: "v", unit: "m/s",
    distractors: ["w * x / 100", "w * A / 100", "w * (A - x) / 100", "w * w * r / 100"],
    text: T(
      "Yay sabiti {k} N/m olan bir yaya bağlı {m} kg kütleli cisim, sürtünmesiz yatay düzlemde genliği {A} cm olan basit harmonik hareket yapıyor. Cisim denge konumundan {x} cm uzaktayken sürati kaç m/s olur?",
      "An object of mass {m} kg on a spring with spring constant {k} N/m performs simple harmonic motion with amplitude {A} cm on a frictionless horizontal surface. What is its speed in m/s when it is {x} cm from the equilibrium position?",
      "Ein Körper der Masse {m} kg an einer Feder mit {k} N/m schwingt auf einer reibungsfreien waagerechten Ebene harmonisch mit der Amplitude {A} cm. Wie schnell ist er in m/s, wenn er {x} cm von der Gleichgewichtslage entfernt ist?",
    ),
    scenarios: [
      {},
      { // 2: yatay yay, konumdaki ivme (model: a = ω²·x)
        vars: {
          s: { min: 1, max: 5 }, A: "pick(s, 5, 5, 10, 10, 13)", x: "pick(s, 3, 4, 6, 8, 5)", r: "pick(s, 4, 3, 8, 6, 12)",
          w: { values: [5, 10, 20] }, m: { values: [0.5, 1, 2] }, k: "w * w * m", a: "w * w * x / 100",
        },
        answer: "a", unit: "m/s²",
        distractors: ["w * w * A / 100", "w * x / 100", "w * w * (A - x) / 100", "w * w * r / 100"],
        text: T(
          "Sürtünmesiz yatay rayda yay sabiti {k} N/m olan bir yaya bağlı {m} kg kütleli oyuncak vagon, genliği {A} cm olan basit harmonik hareket yapıyor. Vagon denge konumundan {x} cm uzaktayken ivmesinin büyüklüğü kaç m/s² olur?",
          "A toy wagon of mass {m} kg attached to a spring with spring constant {k} N/m on a frictionless horizontal track performs simple harmonic motion with amplitude {A} cm. What is the magnitude of its acceleration in m/s² when it is {x} cm from the equilibrium position?",
          "Ein Spielzeugwagen der Masse {m} kg an einer Feder mit {k} N/m schwingt auf einer reibungsfreien waagerechten Schiene harmonisch mit der Amplitude {A} cm. Wie groß ist der Betrag seiner Beschleunigung in m/s², wenn er {x} cm von der Gleichgewichtslage entfernt ist?",
        ),
        steps: {
          tr: ["İvme uzanımla doğru orantılıdır: a = ω²·x (büyüklükçe), ω = √(k / m) = √({k} / {m}) = {w} rad/s.", "Genlik bu sorunun cevabını etkilemez; yalnız uzanım gerekir: x = {x} cm = {=x/100:2} m.", "a = {w}² · {=x/100:2} = {a:2} m/s². (En büyük ivme uç noktada, ω²·A = {=w*w*A/100:2} m/s²'dir.)"],
          en: ["The acceleration is proportional to the displacement: a = ω²·x (in magnitude), ω = √(k / m) = √({k} / {m}) = {w} rad/s.", "The amplitude does not affect this answer; only the displacement matters: x = {x} cm = {=x/100:2} m.", "a = {w}² · {=x/100:2} = {a:2} m/s². (The maximum acceleration, at the turning point, is ω²·A = {=w*w*A/100:2} m/s².)"],
          de: ["Die Beschleunigung ist proportional zur Auslenkung: a = ω²·x (dem Betrag nach), ω = √(k / m) = √({k} / {m}) = {w} rad/s.", "Die Amplitude beeinflusst diese Antwort nicht; es kommt nur auf die Auslenkung an: x = {x} cm = {=x/100:2} m.", "a = {w}² · {=x/100:2} = {a:2} m/s². (Die größte Beschleunigung im Umkehrpunkt ist ω²·A = {=w*w*A/100:2} m/s².)"],
        },
      },
      { // 3: hava masasında kinetik enerji (model: E_k = ½k(A² − x²))
        vars: {
          s: { min: 1, max: 5 }, A: "pick(s, 5, 5, 10, 10, 13)", x: "pick(s, 3, 4, 6, 8, 5)", r: "pick(s, 4, 3, 8, 6, 12)",
          k: { values: [50, 100, 200, 400] }, Ek: "k * r * r / 20000",
        },
        answer: "Ek", decimals: 3, unit: "J",
        distractors: ["k * A * A / 20000", "k * x * x / 20000", "k * (A - x) * (A - x) / 20000", "k * r * r / 10000"],
        text: T(
          "Hava masasında sürtünmesiz kayan bir puk, yay sabiti {k} N/m olan bir yaya bağlı ve genliği {A} cm olan basit harmonik hareket yapıyor. Puk denge konumundan {x} cm uzaktan geçerken kinetik enerjisi kaç J olur?",
          "A puck gliding without friction on an air table is attached to a spring with spring constant {k} N/m and performs simple harmonic motion with amplitude {A} cm. What is its kinetic energy in J when it passes a point {x} cm from the equilibrium position?",
          "Ein reibungsfrei gleitender Puck auf einem Lufttisch ist an einer Feder mit {k} N/m befestigt und schwingt harmonisch mit der Amplitude {A} cm. Wie groß ist seine kinetische Energie in J, wenn er einen Punkt {x} cm von der Gleichgewichtslage entfernt passiert?",
        ),
        steps: {
          tr: ["Toplam mekanik enerji E = ½·k·A² korunur; uzanım x iken yayda E<sub>p</sub> = ½·k·x² depolanmıştır, gerisi kinetik enerjidir.", "E<sub>k</sub> = ½·k·(A² − x²) = ½ · {k} · ({=A/100:3}² − {=x/100:3}²) (A, x metre cinsinden).", "A² − x² = r² = {=r/100:3}² → E<sub>k</sub> = ½ · {k} · {=r*r/10000:4} = {Ek:3} J."],
          en: ["The total mechanical energy E = ½·k·A² is conserved; at displacement x the spring stores E<sub>p</sub> = ½·k·x², the rest is kinetic energy.", "E<sub>k</sub> = ½·k·(A² − x²) = ½ · {k} · ({=A/100:3}² − {=x/100:3}²) (A, x in metres).", "A² − x² = r² = {=r/100:3}² → E<sub>k</sub> = ½ · {k} · {=r*r/10000:4} = {Ek:3} J."],
          de: ["Die mechanische Gesamtenergie E = ½·k·A² bleibt erhalten; bei der Auslenkung x ist E<sub>p</sub> = ½·k·x² in der Feder gespeichert, der Rest ist kinetische Energie.", "E<sub>k</sub> = ½·k·(A² − x²) = ½ · {k} · ({=A/100:3}² − {=x/100:3}²) (A, x in Metern).", "A² − x² = r² = {=r/100:3}² → E<sub>k</sub> = ½ · {k} · {=r*r/10000:4} = {Ek:3} J."],
        },
      },
      { // 4: şamandıra; yay sabiti yok, periyot verilmiş (model: v = (2π/T)·√(A² − x²))
        vars: {
          s: { min: 1, max: 5 }, A: "pick(s, 5, 5, 10, 10, 13)", x: "pick(s, 3, 4, 6, 8, 5)", r: "pick(s, 4, 3, 8, 6, 12)",
          T: { values: [2, 3, 4, 6] }, v: "6 * r / T",
        },
        answer: "v", decimals: 1, unit: "cm/s",
        distractors: ["6 * A / T", "6 * x / T", "3 * r / T", "6 * r * T"],
        text: T(
          "Dalgalı denizde düşey doğrultuda yukarı aşağı salınan bir şamandıra, denge düzeyi çevresinde genliği {A} cm ve periyodu {T} s olan basit harmonik hareket yapıyor. Şamandıra denge düzeyinden {x} cm uzaktan geçerken sürati kaç cm/s olur? (π = 3)",
          "A buoy bobbing up and down on a choppy sea performs simple harmonic motion about its equilibrium level with an amplitude of {A} cm and a period of {T} s. What is its speed in cm/s as it passes a point {x} cm from the equilibrium level? (π = 3)",
          "Eine Boje wippt auf bewegter See senkrecht auf und ab und schwingt harmonisch um ihr Gleichgewichtsniveau mit der Amplitude {A} cm und der Periodendauer {T} s. Wie schnell ist sie in cm/s, wenn sie einen Punkt {x} cm vom Gleichgewichtsniveau passiert? (π = 3)",
        ),
        steps: {
          tr: ["Açısal frekans: ω = 2π / T = 2 · 3 / {T} = {=6/T:2} rad/s. Sürat: v = ω·√(A² − x²).", "√(A² − x²) = √({A}² − {x}²) = {r} cm.", "v = {=6/T:2} · {r} = {v:1} cm/s."],
          en: ["Angular frequency: ω = 2π / T = 2 · 3 / {T} = {=6/T:2} rad/s. Speed: v = ω·√(A² − x²).", "√(A² − x²) = √({A}² − {x}²) = {r} cm.", "v = {=6/T:2} · {r} = {v:1} cm/s."],
          de: ["Kreisfrequenz: ω = 2π / T = 2 · 3 / {T} = {=6/T:2} rad/s. Geschwindigkeit: v = ω·√(A² − x²).", "√(A² − x²) = √({A}² − {x}²) = {r} cm.", "v = {=6/T:2} · {r} = {v:1} cm/s."],
        },
      },
      { // 5: sarkaç ucunun yatay uzanımı (model: ω = √(g/L))
        vars: {
          s: { min: 1, max: 5 }, A: "pick(s, 5, 5, 10, 10, 13)", x: "pick(s, 3, 4, 6, 8, 5)", r: "pick(s, 4, 3, 8, 6, 12)",
          L: { values: [0.4, 1.6, 2.5] }, w: "sqrt(10 / L)", v: "w * r / 100",
        },
        where: ["A / 100 <= 0.17 * L"],
        answer: "v", decimals: 3, unit: "m/s",
        distractors: ["w * x / 100", "w * A / 100", "w * w * r / 100", "w * (A - x) / 100"],
        text: T(
          "Boyu {L} m olan bir basit sarkaç küçük açılarla salınıyor; cismin denge konumundan en büyük yatay uzaklığı {A} cm'dir. Cisim denge konumundan yatayda {x} cm uzaktan geçerken sürati kaç m/s olur? (g = 10 m/s²; küçük açılarda hareket basit harmonik alınır.)",
          "A simple pendulum of length {L} m swings with small angles; the largest horizontal distance of the bob from its equilibrium position is {A} cm. What is the speed of the bob in m/s as it passes a point {x} cm horizontally from the equilibrium position? (g = 10 m/s²; treat the motion as simple harmonic for small angles.)",
          "Ein Fadenpendel der Länge {L} m schwingt mit kleinen Winkeln; die größte waagerechte Entfernung des Pendelkörpers von der Ruhelage beträgt {A} cm. Wie schnell ist er in m/s, wenn er einen Punkt {x} cm waagerecht von der Ruhelage passiert? (g = 10 m/s²; für kleine Winkel als harmonisch betrachten.)",
        ),
        steps: {
          tr: ["Sarkaçta ω = √(g / L) = √(10 / {L}) = {w:2} rad/s (kütle ve yay sabiti yoktur).", "Yatay uzanım x, genlik A için v = ω·√(A² − x²); √(A² − x²) = √({A}² − {x}²) = {r} cm = {=r/100:2} m.", "v = {w:2} · {=r/100:2} = {v:3} m/s."],
          en: ["For a pendulum ω = √(g / L) = √(10 / {L}) = {w:2} rad/s (there is no spring constant or mass).", "With horizontal displacement x and amplitude A: v = ω·√(A² − x²); √(A² − x²) = √({A}² − {x}²) = {r} cm = {=r/100:2} m.", "v = {w:2} · {=r/100:2} = {v:3} m/s."],
          de: ["Beim Pendel gilt ω = √(g / L) = √(10 / {L}) = {w:2} rad/s (keine Federkonstante, keine Masse nötig).", "Mit waagerechter Auslenkung x und Amplitude A: v = ω·√(A² − x²); √(A² − x²) = √({A}² − {x}²) = {r} cm = {=r/100:2} m.", "v = {w:2} · {=r/100:2} = {v:3} m/s."],
        },
      },
    ],
  });

  // ---------- elektrostatik ----------
  add({
    id: "fiz10-elektrostatik-kure-yaricap", topic: "elektrostatik", grade: 10, level: 2,
    vars: {
      qK: { values: [12, 18, 24, 30, -6, -12] }, qL: { values: [-6, 0, 6, 12, -18] },
      rK: { min: 1, max: 3 }, rL: { min: 1, max: 3 }, q2: "(qK + qL) * rL / (rK + rL)",
    },
    where: ["rK != rL", "qK + qL != 0"],
    answer: "q2", decimals: 1, unit: "μC",
    distractors: ["(qK + qL) / 2", "(qK + qL) * rK / (rK + rL)", "qK + qL", "qK"],
    text: T(
      "Yarıçapı {rK} cm olan iletken K küresinin yükü {qK} μC, yarıçapı {rL} cm olan iletken L küresinin yükü ise {qL} μC olarak ölçülüyor. Küreler birbirine dokundurulup ayrıldıktan sonra L küresinin yükü kaç μC olur? (Küreler çevredeki cisimlerden uzaktadır.)",
      "Conducting sphere K with radius {rK} cm carries a charge of {qK} μC, and conducting sphere L with radius {rL} cm carries {qL} μC. The spheres are brought into contact and then separated. What is the charge on L afterwards, in μC? (The spheres are far from other objects.)",
      "Die leitende Kugel K mit dem Radius {rK} cm trägt die Ladung {qK} μC, die leitende Kugel L mit dem Radius {rL} cm die Ladung {qL} μC. Die Kugeln werden berührt und wieder getrennt. Welche Ladung in μC trägt L danach? (Die Kugeln sind weit von anderen Körpern entfernt.)",
    ),
    // Kurgular: iki küre (özgün), yüksüz küçük küre, ters soru (yarıçap), üç küre aynı anda, tel ile bağlı kürelerde yük yoğunluğu oranı
    scenarios: [
      {},
      { vars: { qK: { values: [24, 30, 36, 48, 60, -24, -36] }, rK: { values: [4, 5, 6, 8, 10] }, rL: { values: [1, 2, 3] }, q2: "qK * rL / (rK + rL)" },
        where: ["rK > rL", "q2 != qK", "q2 != qK / 2", "q2 != qK * rK / (rK + rL)", "qK * rK / (rK + rL) != qK / 2"],
        answer: "q2", decimals: 1, unit: "μC", distractors: ["qK / 2", "qK * rK / (rK + rL)", "qK", "qK * rL / rK"],
        text: T(
          "Yarıçapı {rK} cm olan, yalıtkan ayaklı iletken K küresi {qK} μC yüklüdür. Yarıçapı {rL} cm olan yüksüz, iletken L küresi K'ye dokundurulup uzaklaştırılıyor. L küresinin yükü kaç μC olur? (Küreler çevredeki cisimlerden uzaktadır.)",
          "A conducting sphere K of radius {rK} cm on an insulating stand carries {qK} μC. An uncharged conducting sphere L of radius {rL} cm is touched to K and then moved away. What is the charge on L in μC? (The spheres are far from other objects.)",
          "Eine leitende Kugel K mit dem Radius {rK} cm auf einem isolierenden Ständer trägt {qK} μC. Eine ungeladene leitende Kugel L mit dem Radius {rL} cm wird an K gehalten und dann entfernt. Welche Ladung in μC trägt L? (Die Kugeln sind weit von anderen Körpern entfernt.)"),
        figure: (v, f) => {
          const s = f.svg(340, 190), k = 5, RK = k * v.rK, RL = k * v.rL, cy = 64, sg = (x) => (x > 0 ? "+" : "−"), nn = (R) => (R < 14 ? 1 : R < 24 ? 3 : 6), x1 = 20 + RK, x2 = 250;
          s.add(f.yukluKure(x1, cy, RK, sg(v.qK), { ayak: 24, n: nn(RK) }), f.yukluKure(x2, cy, RL, "", { ayak: 24 }),
            f.text(x1, cy + RK + 44, "K: " + v.rK + " cm", { size: 12 }), f.text(x1, cy + RK + 62, (v.qK > 0 ? "+" : "") + f.n(v.qK) + " μC", { size: 12 }),
            f.text(x2, cy + RK + 44, "L: " + v.rL + " cm", { size: 12 }), f.text(x2, cy + RK + 62, f.t({ tr: "yüksüz", en: "uncharged", de: "ungeladen" }), { size: 12 }));
          return s;
        },
        steps: { tr: ["Dokunan iletken küreler aynı potansiyele gelir: q<sub>K</sub>' / r<sub>K</sub> = q<sub>L</sub>' / r<sub>L</sub>, yani yük yarıçapla orantılı paylaşılır. Toplam yük {qK} μC korunur.", "q<sub>L</sub>' = {qK} · {rL} / ({rK} + {rL}) = {q2:1} μC.", "(Sık hata: yarıçapları farklı kürelerde yükü eşit paylaştırmak; sonuç {=qK/2} μC çıkardı.)"],
          en: ["Touching conducting spheres reach the same potential: q<sub>K</sub>' / r<sub>K</sub> = q<sub>L</sub>' / r<sub>L</sub>, so the charge is shared in proportion to the radii. The total of {qK} μC is conserved.", "q<sub>L</sub>' = {qK} · {rL} / ({rK} + {rL}) = {q2:1} μC.", "(Common mistake: sharing equally although the radii differ; that would give {=qK/2} μC.)"],
          de: ["Sich berührende leitende Kugeln erreichen dasselbe Potential: q<sub>K</sub>' / r<sub>K</sub> = q<sub>L</sub>' / r<sub>L</sub>, die Ladung verteilt sich also im Verhältnis der Radien. Die Gesamtladung von {qK} μC bleibt erhalten.", "q<sub>L</sub>' = {qK} · {rL} / ({rK} + {rL}) = {q2:1} μC.", "(Häufiger Fehler: gleich aufteilen trotz verschiedener Radien; das ergäbe {=qK/2} μC.)"] } },
      { vars: { qK: { values: [12, 18, 24, 30, -12, -18] }, qL: { values: [-6, 0, 6, 12, -18] }, rK: { min: 1, max: 4 }, rL: { min: 1, max: 4 }, qKs: "(qK + qL) * rK / (rK + rL)" },
        where: ["rK != rL", "qK + qL != 0", "qKs != 0", "qK + qL != qKs", "qKs * rK != (qK + qL) * rL"],
        answer: "rL", decimals: 1, unit: "cm", distractors: ["rK + rL", "rK * rK / rL", "rK + 1", "rL + 1"],
        text: T(
          "Yarıçapı {rK} cm olan iletken K küresi {qK} μC, yarıçapı bilinmeyen iletken L küresi {qL} μC yüklüdür. Küreler dokundurulup ayrıldıktan sonra K'nin yükü {qKs} μC olarak ölçülüyor. L küresinin yarıçapı kaç cm'dir? (Küreler çevredeki cisimlerden uzaktadır.)",
          "A conducting sphere K of radius {rK} cm carries {qK} μC and a conducting sphere L of unknown radius carries {qL} μC. After the spheres are touched and separated, K is measured to carry {qKs} μC. What is the radius of L in cm? (The spheres are far from other objects.)",
          "Eine leitende Kugel K mit dem Radius {rK} cm trägt {qK} μC, eine leitende Kugel L mit unbekanntem Radius trägt {qL} μC. Nach Berühren und Trennen misst man auf K die Ladung {qKs} μC. Welchen Radius in cm hat L? (Die Kugeln sind weit von anderen Körpern entfernt.)"),
        steps: { tr: ["Toplam yük korunur: Q = {qK} + ({qL}) = {=qK+qL} μC. Dokunduktan sonra yük yarıçapla orantılıdır: q<sub>K</sub>' / Q = r<sub>K</sub> / (r<sub>K</sub> + r<sub>L</sub>).", "{qKs} / {=qK+qL} = {rK} / ({rK} + r<sub>L</sub>) → {rK} + r<sub>L</sub> = {rK} · {=qK+qL} / {qKs} = {=rK*(qK+qL)/qKs:1}.", "r<sub>L</sub> = {=rK*(qK+qL)/qKs:1} − {rK} = {rL:1} cm."],
          en: ["Total charge is conserved: Q = {qK} + ({qL}) = {=qK+qL} μC. After contact the charge is proportional to the radius: q<sub>K</sub>' / Q = r<sub>K</sub> / (r<sub>K</sub> + r<sub>L</sub>).", "{qKs} / {=qK+qL} = {rK} / ({rK} + r<sub>L</sub>) → {rK} + r<sub>L</sub> = {rK} · {=qK+qL} / {qKs} = {=rK*(qK+qL)/qKs:1}.", "r<sub>L</sub> = {=rK*(qK+qL)/qKs:1} − {rK} = {rL:1} cm."],
          de: ["Die Gesamtladung bleibt erhalten: Q = {qK} + ({qL}) = {=qK+qL} μC. Nach dem Kontakt ist die Ladung proportional zum Radius: q<sub>K</sub>' / Q = r<sub>K</sub> / (r<sub>K</sub> + r<sub>L</sub>).", "{qKs} / {=qK+qL} = {rK} / ({rK} + r<sub>L</sub>) → {rK} + r<sub>L</sub> = {rK} · {=qK+qL} / {qKs} = {=rK*(qK+qL)/qKs:1}.", "r<sub>L</sub> = {=rK*(qK+qL)/qKs:1} − {rK} = {rL:1} cm."] } },
      { vars: { qK: { values: [24, 36, 48, 60, -24, -36] }, rK: { values: [1, 2, 3] }, rL: { values: [2, 3, 4] }, rM: { values: [3, 4, 5, 6] }, qM: "qK * rM / (rK + rL + rM)" },
        where: ["rK != rL", "rL != rM", "rK != rM", "qM == round(qM)", "qM != qK / 3", "qM != qK / 2"],
        answer: "qM", decimals: 1, unit: "μC", distractors: ["qK / 3", "qK * rK / (rK + rL + rM)", "qK / 2", "qK * rM / (rL + rM)"],
        text: T(
          "Yarıçapları sırasıyla {rK} cm, {rL} cm ve {rM} cm olan iletken K, L, M küreleri yalıtkan ayaklar üzerindedir; yalnız K küresi {qK} μC yüklüdür. Üç küre aynı anda birbirine değecek biçimde bir araya getirilip ayrılıyor. M küresinin yükü kaç μC olur? (Küreler çevredeki cisimlerden uzaktadır.)",
          "The conducting spheres K, L and M, of radii {rK} cm, {rL} cm and {rM} cm, stand on insulating stands; only K is charged, with {qK} μC. The three spheres are brought together so that all touch at once and are then separated. What is the charge on M in μC? (The spheres are far from other objects.)",
          "Die leitenden Kugeln K, L und M mit den Radien {rK} cm, {rL} cm und {rM} cm stehen auf isolierenden Ständern; nur K ist mit {qK} μC geladen. Die drei Kugeln werden so zusammengebracht, dass sich alle gleichzeitig berühren, und danach getrennt. Welche Ladung in μC trägt M? (Die Kugeln sind weit von anderen Körpern entfernt.)"),
        figure: (v, f) => {
          const s = f.svg(340, 172), k = 9, cy = 62, g = 28, nn = (R) => (R < 14 ? 1 : R < 24 ? 3 : 6), xs = [26 + k * v.rK, 0, 0];
          xs[1] = xs[0] + k * v.rK + k * v.rL + g; xs[2] = xs[1] + k * v.rL + k * v.rM + g;
          [["K", v.rK, xs[0]], ["L", v.rL, xs[1]], ["M", v.rM, xs[2]]].forEach(([n, r, x]) => s.add(f.yukluKure(x, cy, k * r, n === "K" && k * r >= 14 ? (v.qK > 0 ? "+" : "−") : "", { n: nn(k * r) }), f.text(x, cy + k * v.rM + 16, n + ": " + r + " cm", { size: 12 })));
          s.add(f.text(170, 160, f.t({ tr: "yalnız K yüklü: ", en: "only K charged: ", de: "nur K geladen: " }) + (v.qK > 0 ? "+" : "") + f.n(v.qK) + " μC", { size: 12 }));
          return s;
        },
        steps: { tr: ["Aynı anda temas eden iletkenlerin potansiyeli eşittir; yük yarıçapla orantılı bölüşülür. Toplam yük {qK} μC, yarıçaplar toplamı {rK} + {rL} + {rM} = {=rK+rL+rM} cm.", "q<sub>M</sub> = {qK} · {rM} / {=rK+rL+rM} = {qM:1} μC.", "(Kontrol: q<sub>K</sub> = {=qK*rK/(rK+rL+rM):1}, q<sub>L</sub> = {=qK*rL/(rK+rL+rM):1} μC; toplam {qK} μC ✓.)"],
          en: ["Conductors touching at once reach the same potential; the charge is shared in proportion to the radii. Total charge {qK} μC, sum of radii {rK} + {rL} + {rM} = {=rK+rL+rM} cm.", "q<sub>M</sub> = {qK} · {rM} / {=rK+rL+rM} = {qM:1} μC.", "(Check: q<sub>K</sub> = {=qK*rK/(rK+rL+rM):1}, q<sub>L</sub> = {=qK*rL/(rK+rL+rM):1} μC; total {qK} μC ✓.)"],
          de: ["Sich gleichzeitig berührende Leiter haben dasselbe Potential; die Ladung verteilt sich im Verhältnis der Radien. Gesamtladung {qK} μC, Summe der Radien {rK} + {rL} + {rM} = {=rK+rL+rM} cm.", "q<sub>M</sub> = {qK} · {rM} / {=rK+rL+rM} = {qM:1} μC.", "(Kontrolle: q<sub>K</sub> = {=qK*rK/(rK+rL+rM):1}, q<sub>L</sub> = {=qK*rL/(rK+rL+rM):1} μC; Summe {qK} μC ✓.)"] } },
      { vars: { rK: { values: [1, 2, 3, 4] }, rL: { values: [1, 2, 3, 4, 6, 8] }, o: "rL / rK" },
        where: ["rK != rL", "o != 1", "o != rK / rL", "o != (rL / rK) ^ 2", "o != (rK / rL) ^ 2", "(rK / rL) ^ 2 != rK / rL"],
        answer: "o", decimals: 2, distractors: ["rK / rL", "(rL / rK) ^ 2", "(rK / rL) ^ 2", "1"],
        text: T(
          "Yarıçapları {rK} cm ve {rL} cm olan iki iletken küre, uzun ve ince bir iletken telle birbirine bağlanmıştır; sistem yüklenmiştir ve çevredeki cisimlerden uzaktadır. Dengeye gelindiğinde K küresinin yüzeyindeki yük yoğunluğunun (σ = q / 4πr²) L küresinin yüzeyindeki yük yoğunluğuna oranı σ<sub>K</sub> / σ<sub>L</sub> kaçtır? (Telin yükü önemsizdir.)",
          "Two conducting spheres of radii {rK} cm and {rL} cm are joined by a long thin conducting wire; the system is charged and far from other objects. In equilibrium, what is the ratio σ<sub>K</sub> / σ<sub>L</sub> of the surface charge density of K (σ = q / 4πr²) to that of L? (The charge on the wire is negligible.)",
          "Zwei leitende Kugeln mit den Radien {rK} cm und {rL} cm sind durch einen langen dünnen leitenden Draht verbunden; das System ist geladen und weit von anderen Körpern entfernt. Wie groß ist im Gleichgewicht das Verhältnis σ<sub>K</sub> / σ<sub>L</sub> der Flächenladungsdichte von K (σ = q / 4πr²) zu der von L? (Die Ladung auf dem Draht ist vernachlässigbar.)"),
        figure: (v, f) => {
          const s = f.svg(340, 150), k = 6, cy = 52, nn = (R) => (R < 14 ? 1 : R < 24 ? 3 : 6), x1 = 30 + k * v.rK, x2 = 310 - k * v.rL;
          s.add(f.line(x1 + k * v.rK, cy, x2 - k * v.rL, cy, "ln thick"), f.yukluKure(x1, cy, k * v.rK, k * v.rK >= 14 ? "+" : "", { n: nn(k * v.rK) }), f.yukluKure(x2, cy, k * v.rL, k * v.rL >= 14 ? "+" : "", { n: nn(k * v.rL) }),
            f.text(x1, cy + 8 * k + 16, "K: " + v.rK + " cm", { size: 12 }), f.text(x2, cy + 8 * k + 16, "L: " + v.rL + " cm", { size: 12 }),
            f.text(170, cy - 14, f.t({ tr: "iletken tel", en: "wire", de: "Draht" }), { size: 11, cls: "mut" }));
          return s;
        },
        steps: { tr: ["Tel ile bağlı iletkenler aynı potansiyeldedir: k·q<sub>K</sub> / r<sub>K</sub> = k·q<sub>L</sub> / r<sub>L</sub> → q yarıçapla orantılıdır.", "σ = q / 4πr² ∝ r / r² = 1 / r. Bu yüzden σ<sub>K</sub> / σ<sub>L</sub> = r<sub>L</sub> / r<sub>K</sub>.", "σ<sub>K</sub> / σ<sub>L</sub> = {rL} / {rK} = {o:2}. Küçük küre yüzeyinde yük yoğunluğu daha büyüktür (sivri uçlarda yoğunluk büyük)."],
          en: ["Conductors joined by a wire are at the same potential: k·q<sub>K</sub> / r<sub>K</sub> = k·q<sub>L</sub> / r<sub>L</sub> → q is proportional to the radius.", "σ = q / 4πr² ∝ r / r² = 1 / r. Hence σ<sub>K</sub> / σ<sub>L</sub> = r<sub>L</sub> / r<sub>K</sub>.", "σ<sub>K</sub> / σ<sub>L</sub> = {rL} / {rK} = {o:2}. The smaller sphere has the larger surface charge density (as at sharp points)."],
          de: ["Durch einen Draht verbundene Leiter haben dasselbe Potential: k·q<sub>K</sub> / r<sub>K</sub> = k·q<sub>L</sub> / r<sub>L</sub> → q ist proportional zum Radius.", "σ = q / 4πr² ∝ r / r² = 1 / r. Also gilt σ<sub>K</sub> / σ<sub>L</sub> = r<sub>L</sub> / r<sub>K</sub>.", "σ<sub>K</sub> / σ<sub>L</sub> = {rL} / {rK} = {o:2}. Die kleinere Kugel hat die größere Flächenladungsdichte (wie an Spitzen)."] } },
    ],
  });

  add({
    id: "fiz10-elektrostatik-ardisik-dokunma", topic: "elektrostatik", grade: 10, level: 2,
    vars: { q: { values: [64, 96, 128, -64, -96, -128] }, n: { values: [2, 3, 4] }, qs: "q / (2 ^ n)" },
    answer: "qs", unit: "μC",
    distractors: ["q / (n + 1)", "q / n", "q / (2 * n)", "q - q / (2 ^ n)"],
    text: T(
      "Yükü {q} μC olan iletken bir K küresi, kendisiyle özdeş ve yüksüz {n} iletken küreye sırayla tek tek dokundurulup ayrılıyor. Son durumda K küresinin yükü kaç μC olur?",
      "A conducting sphere K with charge {q} μC is touched, one after another, to {n} identical uncharged conducting spheres and separated each time. What is the final charge on K in μC?",
      "Eine leitende Kugel K mit der Ladung {q} μC wird nacheinander einzeln mit {n} gleichen, ungeladenen leitenden Kugeln berührt und jeweils wieder getrennt. Welche Ladung in μC trägt K am Ende?",
    ),
    // Kurgular: K ardışık nötr kürelere (özgün), ters soru, nötr kürelerdeki toplam yük, zincir (her küre bir sonrakine), hepsi aynı anda (nC)
    scenarios: [
      {},
      { vars: { qs: { values: [2, 3, 4, 5, -2, -3, -4] }, n: { values: [3, 4] }, q: "qs * (2 ^ n)" },
        where: [],
        answer: "q", unit: "μC", distractors: ["qs * (n + 1)", "qs * n", "qs * 2 * n", "qs * (2 ^ n - 1)"],
        text: T(
          "Yüklü bir iletken K küresi, kendisiyle özdeş ve yüksüz {n} iletken küreye sırayla tek tek dokundurulup her seferinde ayrılıyor. Son durumda K küresinin yükü {qs} μC olduğuna göre K'nin ilk yükü kaç μC'dir?",
          "A charged conducting sphere K is touched, one after another, to {n} identical uncharged conducting spheres and separated each time. The final charge on K is {qs} μC. What was the initial charge of K in μC?",
          "Eine geladene leitende Kugel K wird nacheinander einzeln mit {n} gleichen, ungeladenen leitenden Kugeln berührt und jeweils wieder getrennt. Am Ende trägt K {qs} μC. Welche Anfangsladung in μC hatte K?"),
        steps: { tr: ["Yüksüz özdeş küreye dokunan K, her seferinde yükünün yarısını verir: {n} dokunuştan sonra q' = q / 2<sup>{n}</sup>.", "Ters çözülür: q = q' · 2<sup>{n}</sup> = {qs} · {=2^n}.", "q = {q} μC. Kontrol: {q} / {=2^n} = {qs} μC ✓."],
          en: ["Each time K touches an uncharged identical sphere it gives away half of its charge: after {n} contacts q' = q / 2<sup>{n}</sup>.", "Solving backwards: q = q' · 2<sup>{n}</sup> = {qs} · {=2^n}.", "q = {q} μC. Check: {q} / {=2^n} = {qs} μC ✓."],
          de: ["Bei jeder Berührung mit einer ungeladenen gleichen Kugel gibt K die Hälfte seiner Ladung ab: nach {n} Berührungen gilt q' = q / 2<sup>{n}</sup>.", "Rückwärts gerechnet: q = q' · 2<sup>{n}</sup> = {qs} · {=2^n}.", "q = {q} μC. Kontrolle: {q} / {=2^n} = {qs} μC ✓."] } },
      { vars: { q: { values: [64, 96, 128, -64, -96, -128] }, n: { values: [2, 3, 4] }, qs: "q - q / (2 ^ n)" },
        where: [],
        answer: "qs", unit: "μC", distractors: ["q / (2 ^ n)", "q / (n + 1)", "q * n / (n + 1)", "q / 2"],
        text: T(
          "Yükü {q} μC olan iletken bir K küresi, kendisiyle özdeş ve yüksüz {n} iletken küreye sırayla tek tek dokundurulup her seferinde ayrılıyor. Son durumda bu {n} yüksüz kürenin toplam yükü kaç μC olur?",
          "A conducting sphere K with charge {q} μC is touched, one after another, to {n} identical uncharged conducting spheres and separated each time. What is the total charge on these {n} spheres at the end, in μC?",
          "Eine leitende Kugel K mit der Ladung {q} μC wird nacheinander einzeln mit {n} gleichen, ungeladenen leitenden Kugeln berührt und jeweils getrennt. Welche Gesamtladung in μC tragen diese {n} Kugeln am Ende?"),
        steps: { tr: ["Yüksüz özdeş küreye dokunan K her seferinde yükünün yarısını verir: {n} dokunuştan sonra K'de q / 2<sup>{n}</sup> = {=q/2^n:2} μC kalır.", "Yük korunur: toplam yük {q} μC olduğundan diğer {n} kürede toplam q − q / 2<sup>{n}</sup> bulunur.", "{q} − {=q/2^n:2} = {qs} μC."],
          en: ["Each time K touches an uncharged identical sphere it gives away half of its charge: after {n} contacts K keeps q / 2<sup>{n}</sup> = {=q/2^n:2} μC.", "Charge is conserved: the total is {q} μC, so the other {n} spheres together hold q − q / 2<sup>{n}</sup>.", "{q} − {=q/2^n:2} = {qs} μC."],
          de: ["Bei jeder Berührung mit einer ungeladenen gleichen Kugel gibt K die Hälfte seiner Ladung ab: nach {n} Berührungen behält K q / 2<sup>{n}</sup> = {=q/2^n:2} μC.", "Die Ladung bleibt erhalten: Die Gesamtladung ist {q} μC, also tragen die anderen {n} Kugeln zusammen q − q / 2<sup>{n}</sup>.", "{q} − {=q/2^n:2} = {qs} μC."] } },
      { vars: { q: { values: [64, 96, 128, -64, -96, -128] }, n: { values: [4, 5] }, qs: "q / (2 ^ n)" },
        where: [],
        answer: "qs", unit: "μC", distractors: ["q / n", "q / (n + 1)", "q / (2 ^ (n - 1))", "q / 2"],
        text: T(
          "Yalıtkan ayaklar üzerinde özdeş, iletken K, L₁, L₂, … küreleri sıra sıra dizilmiştir; yalnız K'nin yükü vardır: {q} μC. K ile L₁, sonra L₁ ile L₂, sonra L₂ ile L₃ … dokundurulup her seferinde ayrılıyor. Son sırada {n}. küre olan L<sub>{n}</sub> ile dokunma yapıldıktan sonra L<sub>{n}</sub>'nin yükü kaç μC olur?",
          "Identical conducting spheres K, L₁, L₂, … stand in a row on insulating stands; only K is charged: {q} μC. K is touched to L₁, then L₁ to L₂, then L₂ to L₃ and so on, separating each time. The last contact is made with the {n}th sphere L<sub>{n}</sub>. What is the charge on L<sub>{n}</sub> afterwards, in μC?",
          "Gleiche leitende Kugeln K, L₁, L₂, … stehen in einer Reihe auf isolierenden Ständern; nur K ist geladen: {q} μC. K wird mit L₁ berührt, dann L₁ mit L₂, dann L₂ mit L₃ usw., jeweils mit Trennung. Der letzte Kontakt erfolgt mit der {n}. Kugel L<sub>{n}</sub>. Welche Ladung in μC trägt L<sub>{n}</sub> danach?"),
        steps: { tr: ["Her dokunmada ikisinin ortak yükü eşit paylaşılır; bu sefer paylaşılan yük bir sonraki küreye taşınır.", "K–L₁: q / 2 = {=q/2} μC. L₁–L₂: {=q/2} / 2 = {=q/4} μC. Her adımda yük yarıya iner.", "{n} dokunuştan sonra L<sub>{n}</sub>'nin yükü q / 2<sup>{n}</sup> = {q} / {=2^n} = {qs} μC."],
          en: ["At every contact the shared charge is split equally; this time the shared charge is carried on to the next sphere.", "K–L₁: q / 2 = {=q/2} μC. L₁–L₂: {=q/2} / 2 = {=q/4} μC. The charge is halved at every step.", "After {n} contacts the charge on L<sub>{n}</sub> is q / 2<sup>{n}</sup> = {q} / {=2^n} = {qs} μC."],
          de: ["Bei jeder Berührung wird die gemeinsame Ladung gleichmäßig geteilt; diesmal wird sie zur nächsten Kugel weitergetragen.", "K–L₁: q / 2 = {=q/2} μC. L₁–L₂: {=q/2} / 2 = {=q/4} μC. Die Ladung halbiert sich in jedem Schritt.", "Nach {n} Berührungen trägt L<sub>{n}</sub> die Ladung q / 2<sup>{n}</sup> = {q} / {=2^n} = {qs} μC."] } },
      { vars: { q: { values: [60, 120, 180, -60, -120, -180] }, n: { values: [2, 3, 4] }, qs: "q / (n + 1)" },
        where: [],
        answer: "qs", unit: "nC", distractors: ["q / (2 ^ n)", "q / n", "q / (2 * n)", "q / 2"],
        text: T(
          "Yükü {q} nC olan iletken bir K küresi, kendisiyle özdeş ve yüksüz {n} iletken küre ile aynı anda birbirine değecek biçimde bir araya getirilip ayrılıyor. Ayrıldıktan sonra her bir kürenin yükü kaç nC olur?",
          "A conducting sphere K with charge {q} nC is brought together with {n} identical uncharged conducting spheres so that all of them touch at once, and then they are separated. What is the charge on each sphere afterwards, in nC?",
          "Eine leitende Kugel K mit der Ladung {q} nC wird mit {n} gleichen, ungeladenen leitenden Kugeln so zusammengebracht, dass sich alle gleichzeitig berühren, und danach getrennt. Welche Ladung in nC trägt jede Kugel danach?"),
        steps: { tr: ["Aynı anda temas eden özdeş iletkenlerde toplam yük kürelere eşit bölüşülür; yük korunur.", "Küre sayısı: 1 + {n} = {=n+1}; toplam yük {q} nC.", "Her birinin yükü: {q} / {=n+1} = {qs} nC. (Tek tek dokundurulsaydı K'de yalnız {=q/2^n:2} nC kalırdı.)"],
          en: ["When identical conductors touch all at once, the total charge is divided equally among them; charge is conserved.", "Number of spheres: 1 + {n} = {=n+1}; total charge {q} nC.", "Charge on each: {q} / {=n+1} = {qs} nC. (If they were touched one by one, K would keep only {=q/2^n:2} nC.)"],
          de: ["Berühren sich gleiche Leiter gleichzeitig, teilt sich die Gesamtladung gleichmäßig auf; die Ladung bleibt erhalten.", "Anzahl der Kugeln: 1 + {n} = {=n+1}; Gesamtladung {q} nC.", "Ladung jeder Kugel: {q} / {=n+1} = {qs} nC. (Bei einzelner Berührung behielte K nur {=q/2^n:2} nC.)"] } },
    ],
  });

  add({
    id: "fiz11-coulomb-denge-noktasi", topic: "elektrostatik", grade: 11, level: 3,
    vars: {
      s: { min: 1, max: 6 }, q1: "pick(s, 1, 4, 1, 4, 9, 9)", q2: "pick(s, 4, 1, 9, 9, 4, 1)",
      d: { values: [20, 30, 40, 60] }, x: "d * sqrt(q1) / (sqrt(q1) + sqrt(q2))",
    },
    answer: "x", decimals: 1, unit: "cm",
    distractors: ["d * q1 / (q1 + q2)", "d / 2", "d * sqrt(q2) / (sqrt(q1) + sqrt(q2))", "d * q2 / (q1 + q2)"],
    text: T(
      "Yükleri +{q1} μC ve +{q2} μC olan noktasal K ve L cisimleri aralarında {d} cm uzaklık olacak biçimde sabitleniyor. K ile L arasındaki doğru parçası üzerine yüklü üçüncü bir cisim konuyor. Bu cisme etki eden net elektriksel kuvvetin sıfır olması için cisim K cisminden kaç cm uzağa konmalıdır?",
      "Point charges K (+{q1} μC) and L (+{q2} μC) are fixed {d} cm apart. A third charged object is placed on the segment between K and L. How far from K, in cm, must it be placed so that the net electric force on it is zero?",
      "Die Punktladungen K (+{q1} μC) und L (+{q2} μC) sind im Abstand {d} cm fest angebracht. Ein dritter geladener Körper wird auf die Strecke zwischen K und L gebracht. In welchem Abstand von K in cm muss er liegen, damit die resultierende elektrische Kraft auf ihn null ist?",
    ),
    // Kurgular: ara nokta (özgün), ters soru (yük), zıt işaretli yüklerde dış nokta, üç yükün de dengesi, elektrik alanın sıfır olduğu nokta (nC)
    scenarios: [
      {},
      { vars: { s: { min: 1, max: 6 }, q1: "pick(s, 1, 4, 1, 4, 9, 9)", q2: "pick(s, 4, 1, 9, 9, 4, 1)", d: { values: [60, 120] }, x: "d * sqrt(q1) / (sqrt(q1) + sqrt(q2))",
          d1: "q1 * (d - x) / x", d2: "q1 * x / (d - x)", d3: "q1 * (x / (d - x)) ^ 2", d4: "q1 * d / x" },
        where: farkli(["q2", "d1", "d2", "d3", "d4"], 0.02),
        answer: "q2", decimals: 2, unit: "μC", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Aralarında {d} cm uzaklık bulunan noktasal K (+{q1} μC) ve L cisimleri sabitlenmiştir; ikisi de pozitif yüklüdür. K ile L arasındaki doğru parçası üzerinde, K'ye {x} cm uzaklıktaki noktaya konan küçük bir yüke etki eden net elektriksel kuvvet sıfırdır. L cisminin yükü kaç μC'dir?",
          "Point objects K (+{q1} μC) and L are fixed {d} cm apart; both are positively charged. A small charge placed on the segment between them, {x} cm from K, feels zero net electric force. What is the charge of L in μC?",
          "Die Punktkörper K (+{q1} μC) und L sind im Abstand {d} cm befestigt; beide sind positiv geladen. Eine kleine Ladung auf der Strecke zwischen ihnen, {x} cm von K entfernt, erfährt keine resultierende elektrische Kraft. Welche Ladung in μC hat L?"),
        steps: { tr: ["Kuvvetin sıfır olduğu noktada iki kuvvet eşit büyüklüktedir: k·q<sub>K</sub>·q / x² = k·q<sub>L</sub>·q / (d − x)². Test yükü sadeleşir.", "q<sub>L</sub> = q<sub>K</sub> · ((d − x) / x)² = {q1} · (({d} − {x}) / {x})² = {q1} · {=((d-x)/x)^2:2}.", "q<sub>L</sub> = {q2} μC. (Sık hata: uzaklık oranının karesini almamak.)"],
          en: ["At the zero-force point the two forces are equal in magnitude: k·q<sub>K</sub>·q / x² = k·q<sub>L</sub>·q / (d − x)². The test charge cancels.", "q<sub>L</sub> = q<sub>K</sub> · ((d − x) / x)² = {q1} · (({d} − {x}) / {x})² = {q1} · {=((d-x)/x)^2:2}.", "q<sub>L</sub> = {q2} μC. (Common mistake: forgetting to square the distance ratio.)"],
          de: ["Am Punkt ohne Kraft sind die beiden Kräfte betragsgleich: k·q<sub>K</sub>·q / x² = k·q<sub>L</sub>·q / (d − x)². Die Probeladung kürzt sich.", "q<sub>L</sub> = q<sub>K</sub> · ((d − x) / x)² = {q1} · (({d} − {x}) / {x})² = {q1} · {=((d-x)/x)^2:2}.", "q<sub>L</sub> = {q2} μC. (Häufiger Fehler: das Abstandsverhältnis nicht quadrieren.)"] } },
      { vars: { s: { min: 1, max: 6 }, qb: "pick(s, 4, 9, 9, 16, 16, 25)", qs: "pick(s, 1, 1, 4, 9, 1, 9)", d: { values: [30, 60] }, x: "d * sqrt(qs) / (sqrt(qb) - sqrt(qs))",
          d1: "d * sqrt(qs) / (sqrt(qb) + sqrt(qs))", d2: "d * qs / (qb - qs)", d3: "d / 2", d4: "d * qs / (qb + qs)" },
        where: farkli(["x", "d1", "d2", "d3", "d4"], 0.1),
        answer: "x", decimals: 1, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Noktasal K (+{qb} μC) ve L (−{qs} μC) cisimleri aralarında {d} cm uzaklık olacak biçimde sabitlenmiştir. K ile L'yi birleştiren doğrunun L tarafındaki uzantısı üzerine yüklü üçüncü bir cisim konuyor. Bu cisme etki eden net elektriksel kuvvetin sıfır olması için cisim L'den kaç cm uzağa konmalıdır?",
          "Point objects K (+{qb} μC) and L (−{qs} μC) are fixed {d} cm apart. A third charged object is placed on the extension of the line KL beyond L. How far from L, in cm, must it be placed so that the net electric force on it is zero?",
          "Die Punktkörper K (+{qb} μC) und L (−{qs} μC) sind im Abstand {d} cm befestigt. Ein dritter geladener Körper wird auf der Verlängerung der Geraden KL hinter L angebracht. In welchem Abstand von L in cm muss er liegen, damit die resultierende elektrische Kraft auf ihn null ist?"),
        steps: { tr: ["Zıt işaretli yüklerin arasında kuvvetler aynı yönlüdür; sıfır nokta dışarıda, küçük yükün (L) yanındadır. Cisim L'den x uzaktadır: K'ye uzaklığı {d} + x.", "k·{qb} / ({d} + x)² = k·{qs} / x² → x / ({d} + x) = √({qs} / {qb}) = {=sqrt(qs/qb):2}.", "x = {d} · √{qs} / (√{qb} − √{qs}) = {x:1} cm."],
          en: ["Between opposite charges the forces point the same way; the zero point lies outside, next to the smaller charge (L). Let the object be x from L, so {d} + x from K.", "k·{qb} / ({d} + x)² = k·{qs} / x² → x / ({d} + x) = √({qs} / {qb}) = {=sqrt(qs/qb):2}.", "x = {d} · √{qs} / (√{qb} − √{qs}) = {x:1} cm."],
          de: ["Zwischen ungleichnamigen Ladungen zeigen die Kräfte in dieselbe Richtung; der Nullpunkt liegt außerhalb, neben der kleineren Ladung (L). Der Körper sei x von L entfernt, also {d} + x von K.", "k·{qb} / ({d} + x)² = k·{qs} / x² → x / ({d} + x) = √({qs} / {qb}) = {=sqrt(qs/qb):2}.", "x = {d} · √{qs} / (√{qb} − √{qs}) = {x:1} cm."] } },
      { vars: { s: { min: 1, max: 6 }, q1: "pick(s, 1, 4, 9, 4, 9, 16)", q2: "pick(s, 4, 9, 16, 4, 9, 16)", d: { values: [20, 30, 40, 60] }, q3: "q1 * q2 / (sqrt(q1) + sqrt(q2)) ^ 2",
          d1: "q1 * q2 / (q1 + q2)", d2: "(q1 + q2) / 2", d3: "sqrt(q1 * q2)", d4: "q1 * q2 / (sqrt(q1) + sqrt(q2))" },
        where: farkli(["q3", "d1", "d2", "d3", "d4"], 0.02),
        answer: "q3", decimals: 2, unit: "μC", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Aynı doğru üzerinde, aralarında {d} cm uzaklık bulunan K (+{q1} μC) ve L (+{q2} μC) noktasal yükleri serbesttir. İkisinin arasına üçüncü bir M yükü, her üç yük de dengede kalacak biçimde yerleştiriliyor. M yükünün büyüklüğü kaç μC'dir? (Yerçekimi ve sürtünme önemsizdir.)",
          "The point charges K (+{q1} μC) and L (+{q2} μC) are free and lie on one line {d} cm apart. A third charge M is placed between them so that all three charges are in equilibrium. What is the magnitude of M in μC? (Gravity and friction are negligible.)",
          "Die Punktladungen K (+{q1} μC) und L (+{q2} μC) sind frei beweglich und liegen im Abstand {d} cm auf einer Geraden. Zwischen ihnen wird eine dritte Ladung M so platziert, dass alle drei Ladungen im Gleichgewicht sind. Wie groß ist die Ladung M in μC? (Schwerkraft und Reibung sind vernachlässigbar.)"),
        steps: { tr: ["M'nin dengede olması için K ve L'nin M'ye uyguladığı kuvvetler eşit olmalıdır: M, K'dan x = {d} · √{q1} / (√{q1} + √{q2}) = {=d*sqrt(q1)/(sqrt(q1)+sqrt(q2)):2} cm uzaktadır.", "K'nin dengesi için L'nin itmesi M'nin çekmesine eşit olmalıdır (M zıt işaretlidir): k·{q1}·{q2} / {d}² = k·{q1}·q<sub>M</sub> / x².", "q<sub>M</sub> = {q2} · (x / {d})² = {q2} · {=(sqrt(q1)/(sqrt(q1)+sqrt(q2)))^2:3} = {q3:2} μC. M negatif işaretlidir; sonuç d'den bağımsızdır."],
          en: ["For M to be in equilibrium the forces from K and L on it must be equal: M is x = {d} · √{q1} / (√{q1} + √{q2}) = {=d*sqrt(q1)/(sqrt(q1)+sqrt(q2)):2} cm from K.", "For K to be in equilibrium, L's repulsion must equal M's attraction (M has the opposite sign): k·{q1}·{q2} / {d}² = k·{q1}·q<sub>M</sub> / x².", "q<sub>M</sub> = {q2} · (x / {d})² = {q2} · {=(sqrt(q1)/(sqrt(q1)+sqrt(q2)))^2:3} = {q3:2} μC. M is negative; the result does not depend on d."],
          de: ["Damit M im Gleichgewicht ist, müssen die Kräfte von K und L auf M gleich sein: M liegt x = {d} · √{q1} / (√{q1} + √{q2}) = {=d*sqrt(q1)/(sqrt(q1)+sqrt(q2)):2} cm von K entfernt.", "Damit K im Gleichgewicht ist, muss die Abstoßung durch L gleich der Anziehung durch M sein (M hat das entgegengesetzte Vorzeichen): k·{q1}·{q2} / {d}² = k·{q1}·q<sub>M</sub> / x².", "q<sub>M</sub> = {q2} · (x / {d})² = {q2} · {=(sqrt(q1)/(sqrt(q1)+sqrt(q2)))^2:3} = {q3:2} μC. M ist negativ; das Ergebnis hängt nicht von d ab."] } },
      { vars: { s: { min: 1, max: 6 }, q1: "pick(s, 1, 4, 1, 4, 9, 9)", q2: "pick(s, 4, 1, 9, 9, 4, 1)", d: { values: [20, 30, 40, 60] }, x: "d * sqrt(q1) / (sqrt(q1) + sqrt(q2))",
          d1: "d * q1 / (q1 + q2)", d2: "d / 2", d3: "d * sqrt(q2) / (sqrt(q1) + sqrt(q2))", d4: "d * q2 / (q1 + q2)" },
        where: farkli(["x", "d1", "d2", "d3", "d4"], 0.1),
        answer: "x", decimals: 1, unit: "cm",  distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yalıtkan bir zeminde aralarında {d} cm uzaklık bulunan K (+{q1} nC) ve L (+{q2} nC) noktasal yükleri sabitlenmiştir. K ile L'yi birleştiren doğru parçası üzerinde, bileşke elektrik alanın sıfır olduğu nokta K'dan kaç cm uzaktadır?",
          "Point charges K (+{q1} nC) and L (+{q2} nC) are fixed on an insulating floor {d} cm apart. On the segment joining K and L, how far from K, in cm, is the point where the resultant electric field is zero?",
          "Die Punktladungen K (+{q1} nC) und L (+{q2} nC) sind im Abstand {d} cm auf einem isolierenden Boden befestigt. Wie weit von K entfernt (in cm) liegt auf der Verbindungsstrecke KL der Punkt, an dem das resultierende elektrische Feld null ist?"),
        steps: { tr: ["İki aynı işaretli yükün arasında alan vektörleri zıt yönlüdür; E = k·q / r² olduğundan bileşke alan büyüklükler eşit olunca sıfırdır.", "k·{q1} / x² = k·{q2} / ({d} − x)² → x / ({d} − x) = √({q1} / {q2}) = {=sqrt(q1/q2):2}.", "x = {d} · √{q1} / (√{q1} + √{q2}) = {x:1} cm. Nokta küçük yüke daha yakındır."],
          en: ["Between two charges of the same sign the field vectors point in opposite directions; with E = k·q / r² the resultant field vanishes where the magnitudes are equal.", "k·{q1} / x² = k·{q2} / ({d} − x)² → x / ({d} − x) = √({q1} / {q2}) = {=sqrt(q1/q2):2}.", "x = {d} · √{q1} / (√{q1} + √{q2}) = {x:1} cm. The point is closer to the smaller charge."],
          de: ["Zwischen zwei gleichnamigen Ladungen zeigen die Feldvektoren in entgegengesetzte Richtungen; mit E = k·q / r² verschwindet das Gesamtfeld, wo die Beträge gleich sind.", "k·{q1} / x² = k·{q2} / ({d} − x)² → x / ({d} − x) = √({q1} / {q2}) = {=sqrt(q1/q2):2}.", "x = {d} · √{q1} / (√{q1} + √{q2}) = {x:1} cm. Der Punkt liegt näher an der kleineren Ladung."] } },
    ],
  });

  add({
    id: "fiz10-elektrostatik-yargi", topic: "elektrostatik", grade: 10, level: 2,
    vars: { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
    where: "s1 + s2 + s3 >= 1",
    statements: [
      { text: T("Sürtünme sırasında tarak ile kumaş arasında {if:s1|elektron|proton} alışverişi olur.", "During rubbing, {if:s1|electrons|protons} are transferred between the comb and the cloth.", "Beim Reiben werden zwischen Kamm und Tuch {if:s1|Elektronen|Protonen} übertragen."), truth: "s1" },
      { text: T("Ayrıldıktan sonra tarak ile kumaşın yükleri {if:s2|eşit büyüklükte ve zıt işaretlidir|eşit büyüklükte ve aynı işaretlidir}.", "After separation the charges of the comb and the cloth are {if:s2|equal in size and opposite in sign|equal in size and of the same sign}.", "Nach dem Trennen sind die Ladungen von Kamm und Tuch {if:s2|gleich groß und entgegengesetzt|gleich groß und gleichnamig}."), truth: "s2" },
      { text: T("Tarak yalıtkan olduğundan kazandığı yük {if:s3|sürtülen bölgede kalır|tarağın tüm yüzeyine düzgün olarak dağılır}.", "Since the comb is an insulator, the charge it gains {if:s3|stays in the rubbed region|spreads evenly over its whole surface}.", "Da der Kamm ein Isolator ist, {if:s3|bleibt seine Ladung an der geriebenen Stelle|verteilt sich seine Ladung gleichmäßig über die ganze Oberfläche}."), truth: "s3" },
    ],
    text: T(
      "Yüksüz plastik bir tarak, yüksüz yünlü bir kumaşa sürtülüp kumaştan ayrılıyor. Buna göre,",
      "An uncharged plastic comb is rubbed with an uncharged woollen cloth and then separated from it.",
      "Ein ungeladener Plastikkamm wird an einem ungeladenen Wolltuch gerieben und dann davon getrennt.",
    ),
    // Kurgular: tarak (özgün), PVC boru, balon ile duvar, elde tutulan metal çubuk, kaydıraktan kayan çocuk
    scenarios: [
      {},
      {
        statements: [
          { text: T(
          "PVC boru yünlü kumaşa sürtüldüğünde boru elektron {if:s1|kazanır|kaybeder}.",
          "When a PVC pipe is rubbed with a woollen cloth, the pipe {if:s1|gains|loses} electrons.",
          "Wird ein PVC-Rohr mit einem Wolltuch gerieben, {if:s1|nimmt das Rohr Elektronen auf|gibt das Rohr Elektronen ab}.") },
          { text: T(
          "Sürtünmeden sonra borunun yükü ile kumaşın yükünün toplamı {if:s2|sıfırdır|sıfırdan farklıdır}.",
          "After rubbing, the sum of the charges of the pipe and the cloth is {if:s2|zero|not zero}.",
          "Nach dem Reiben ist die Summe der Ladungen von Rohr und Tuch {if:s2|null|nicht null}.") },
          { text: T(
          "Boru yalıtkan olduğundan yük, boru yüzeyinde {if:s3|sürtülen bölgede kalır|hemen her yere yayılır}.",
          "Since the pipe is an insulator, the charge {if:s3|stays in the rubbed region of the surface|quickly spreads over the whole pipe}.",
          "Da das Rohr ein Isolator ist, {if:s3|bleibt die Ladung an der geriebenen Stelle der Oberfläche|verteilt sich die Ladung rasch über das ganze Rohr}.") },
        ],
        text: T(
          "Yüksüz bir PVC boru, yüksüz bir yünlü kumaşla sürtülüp kumaştan ayrılıyor. Buna göre,",
          "An uncharged PVC pipe is rubbed with an uncharged woollen cloth and then separated from it.",
          "Ein ungeladenes PVC-Rohr wird an einem ungeladenen Wolltuch gerieben und dann davon getrennt."),
        steps: { tr: ["Yünlü kumaşa göre PVC elektrona daha ilgilidir: sürtünmede elektronlar kumaştan boruya geçer, boru elektron kazanır ((−) yüklenir) → I. yargı {if:s1|doğru|yanlış}.", "Yük korunur: borunun kazandığı yük kadar kumaş kaybeder, toplam yük sıfırdır → II. yargı {if:s2|doğru|yanlış}.", "Yalıtkanda yükler hareket edemez, sürtülen bölgede kalır → III. yargı {if:s3|doğru|yanlış}."],
          en: ["PVC attracts electrons more strongly than wool: in rubbing, electrons move from the cloth to the pipe, so the pipe gains electrons and becomes (−) → statement I is {if:s1|true|false}.", "Charge is conserved: the cloth loses as much charge as the pipe gains, so the total is zero → statement II is {if:s2|true|false}.", "In an insulator the charges cannot move and stay in the rubbed region → statement III is {if:s3|true|false}."],
          de: ["PVC zieht Elektronen stärker an als Wolle: Beim Reiben wandern Elektronen vom Tuch zum Rohr, das Rohr nimmt Elektronen auf und wird (−) → Aussage I ist {if:s1|richtig|falsch}.", "Die Ladung bleibt erhalten: Das Tuch verliert so viel Ladung, wie das Rohr gewinnt; die Summe ist null → Aussage II ist {if:s2|richtig|falsch}.", "In einem Isolator können sich Ladungen nicht bewegen und bleiben an der geriebenen Stelle → Aussage III ist {if:s3|richtig|falsch}."] },
      },
      {
        statements: [
          { text: T(
          "Balon saça sürtüldüğünde saç, balona elektron {if:s1|verir|kaptırmaz, proton verir}.",
          "When a balloon is rubbed on hair, the hair {if:s1|gives electrons to the balloon|gives protons to the balloon}.",
          "Wird ein Luftballon am Haar gerieben, {if:s1|gibt das Haar Elektronen an den Ballon ab|gibt das Haar Protonen an den Ballon ab}.") },
          { text: T(
          "Yüklü balon duvara yaklaştırılınca duvarın balona bakan yüzeyinde balonun yüküne {if:s2|zıt|aynı} işaretli yük toplanır.",
          "When the charged balloon is brought near the wall, charge of {if:s2|opposite|the same} sign to the balloon's charge gathers on the wall surface facing it.",
          "Nähert man den geladenen Ballon der Wand, sammelt sich auf der zugewandten Wandfläche Ladung {if:s2|entgegengesetzten|gleichen} Vorzeichens wie die des Ballons.") },
          { text: T(
          "Balon duvara {if:s3|yapışıp kalır, çünkü çekim kuvveti oluşur|yapışmaz, çünkü duvar yüksüzdür ve yüksüz cisimle etkileşim olmaz}.",
          "The balloon {if:s3|sticks to the wall because an attractive force arises|does not stick, because the wall is uncharged and an uncharged body cannot interact}.",
          "Der Ballon {if:s3|bleibt an der Wand haften, weil eine Anziehungskraft entsteht|haftet nicht, weil die Wand ungeladen ist und ein ungeladener Körper nicht wechselwirkt}.") },
        ],
        text: T(
          "Yüksüz bir balon kuru ve yüksüz saça sürtülüyor, sonra balon yüksüz bir duvara dokundurulmadan yaklaştırılıyor. Buna göre,",
          "An uncharged balloon is rubbed on dry, uncharged hair and then brought near an uncharged wall without touching it. Accordingly,",
          "Ein ungeladener Luftballon wird an trockenem, ungeladenem Haar gerieben und dann, ohne sie zu berühren, einer ungeladenen Wand genähert. Demnach gilt:"),
        steps: { tr: ["Balon saçtan elektron alır (balon (−), saç (+)): katılarda yer değiştiren yük elektrondur → I. yargı {if:s1|doğru|yanlış}.", "Yüklü balon duvarda etkiyle yük ayrışması yapar: yakın yüzeyde zıt işaretli yük toplanır → II. yargı {if:s2|doğru|yanlış}.", "Zıt yükler arasındaki çekim, itmeden büyüktür (yük uzak yüzeyde, daha uzakta); duvar yüksüz olsa da etkiyle çekim oluşur ve balon yapışır → III. yargı {if:s3|doğru|yanlış}."],
          en: ["The balloon takes electrons from the hair (balloon (−), hair (+)); the moving charges in solids are electrons → statement I is {if:s1|true|false}.", "The charged balloon polarises the wall: charge of opposite sign gathers on the near surface → statement II is {if:s2|true|false}.", "The attraction between the opposite charges (near) is stronger than the repulsion (far), so even an uncharged wall attracts the balloon by induction and it sticks → statement III is {if:s3|true|false}."],
          de: ["Der Ballon nimmt dem Haar Elektronen ab (Ballon (−), Haar (+)); in Festkörpern bewegen sich Elektronen → Aussage I ist {if:s1|richtig|falsch}.", "Der geladene Ballon polarisiert die Wand: Auf der nahen Fläche sammelt sich entgegengesetzte Ladung → Aussage II ist {if:s2|richtig|falsch}.", "Die Anziehung der nahen ungleichnamigen Ladungen ist stärker als die Abstoßung der fernen; auch eine ungeladene Wand zieht den Ballon durch Influenz an, er haftet → Aussage III ist {if:s3|richtig|falsch}."] },
      },
      {
        statements: [
          { text: T(
          "Sürtünme sırasında metal çubuk ile kumaş arasında {if:s1|elektron|proton} alışverişi olur.",
          "During rubbing, {if:s1|electrons|protons} are exchanged between the metal rod and the cloth.",
          "Beim Reiben werden zwischen Metallstab und Tuch {if:s1|Elektronen|Protonen} ausgetauscht.") },
          { text: T(
          "Çubuk elle tutulduğundan fazla yük, vücut üzerinden {if:s2|toprağa gider|çubukta kalır}.",
          "Because the rod is held in the hand, the excess charge {if:s2|flows away through the body to the earth|stays on the rod}.",
          "Weil der Stab in der Hand gehalten wird, {if:s2|fließt die überschüssige Ladung über den Körper zur Erde ab|bleibt die überschüssige Ladung auf dem Stab}.") },
          { text: T(
          "Çubuk yalıtkan bir sapla tutulsaydı çubuk {if:s3|yüklü kalırdı|yüksüz kalırdı}.",
          "If the rod were held with an insulating handle, it {if:s3|would stay charged|would stay uncharged}.",
          "Würde der Stab mit einem isolierenden Griff gehalten, {if:s3|bliebe er geladen|bliebe er ungeladen}.") },
        ],
        text: T(
          "Yüksüz bir metal çubuk elle tutularak yüksüz bir yünlü kumaşa sürtülüyor. Buna göre,",
          "An uncharged metal rod held in the hand is rubbed with an uncharged woollen cloth. Accordingly,",
          "Ein ungeladener Metallstab wird in der Hand gehalten und an einem ungeladenen Wolltuch gerieben. Demnach gilt:"),
        steps: { tr: ["Sürtünmede yine elektronlar geçer; proton geçmez → I. yargı {if:s1|doğru|yanlış}.", "Metal iletkendir ve elle tutulan çubuk vücut aracılığıyla toprağa bağlıdır: yük toprağa akar, çubuk yüklü kalamaz → II. yargı {if:s2|doğru|yanlış}.", "Yalıtkan saplı çubukta yük toprağa gidemez; çubuk yüklü kalır → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Electrons are exchanged again; protons are not → statement I is {if:s1|true|false}.", "Metal is a conductor and the rod held in the hand is connected to the earth through the body: the charge flows away, so the rod cannot stay charged → statement II is {if:s2|true|false}.", "With an insulating handle the charge cannot flow to the earth; the rod stays charged → statement III is {if:s3|true|false}."],
          de: ["Es werden wieder Elektronen ausgetauscht, keine Protonen → Aussage I ist {if:s1|richtig|falsch}.", "Metall leitet, und der in der Hand gehaltene Stab ist über den Körper mit der Erde verbunden: Die Ladung fließt ab, der Stab kann nicht geladen bleiben → Aussage II ist {if:s2|richtig|falsch}.", "Bei isoliertem Griff kann die Ladung nicht zur Erde fließen; der Stab bleibt geladen → Aussage III ist {if:s3|richtig|falsch}."] },
      },
      {
        statements: [
          { text: T(
          "Kaydıraktan kayan çocuğun saç telleri aynı işaretli yüklendiğinden birbirini {if:s1|iter|çeker}.",
          "Because the hairs of the child sliding down are charged with the same sign, they {if:s1|repel|attract} each other.",
          "Weil die Haare des rutschenden Kindes gleichnamig geladen sind, {if:s1|stoßen sie sich ab|ziehen sie sich an}.") },
          { text: T(
          "Kayma sonunda çocuğun yükü ile kaydırağın yükü {if:s2|eşit büyüklükte ve zıt işaretlidir|eşit büyüklükte ve aynı işaretlidir}.",
          "After sliding, the charge of the child and that of the slide are {if:s2|equal in size and opposite in sign|equal in size and of the same sign}.",
          "Nach dem Rutschen sind die Ladungen von Kind und Rutsche {if:s2|gleich groß und entgegengesetzt|gleich groß und gleichnamig}.") },
          { text: T(
          "Çocuk metal kapı koluna dokunduğunda elektronlar {if:s3|çocuktan kola|koldan çocuğa} geçer.",
          "When the child touches a metal door handle, electrons flow {if:s3|from the child to the handle|from the handle to the child}.",
          "Berührt das Kind einen Türgriff aus Metall, fließen Elektronen {if:s3|vom Kind zum Griff|vom Griff zum Kind}.") },
        ],
        text: T(
          "Yüksüz bir çocuk, yalıtkan plastik bir kaydıraktan kayarken sürtünmeyle negatif (−) yükleniyor; sonra kaydıraktan iner. Buna göre,",
          "An uncharged child becomes negatively (−) charged by friction while sliding down an insulating plastic slide and then gets off. Accordingly,",
          "Ein ungeladenes Kind wird beim Rutschen auf einer isolierenden Plastikrutsche durch Reibung negativ (−) geladen und steigt dann ab. Demnach gilt:"),
        steps: { tr: ["Saç telleri çocukla aynı işaretli (−) yüklenir; aynı işaretli yükler birbirini iter ve saçlar kabarır → I. yargı {if:s1|doğru|yanlış}.", "Yük korunur: çocuk elektron kazandıysa kaydırak aynı miktarda kaybeder; yükleri eşit büyüklükte ve zıttır → II. yargı {if:s2|doğru|yanlış}.", "Çocuk (−) yüklüdür, elektron fazlası vardır; iletken kola dokununca elektronlar çocuktan kola geçer (kıvılcım) → III. yargı {if:s3|doğru|yanlış}."],
          en: ["The hairs get the same (−) sign as the child; like charges repel, so the hair stands up → statement I is {if:s1|true|false}.", "Charge is conserved: if the child gained electrons, the slide lost the same amount; the charges are equal and opposite → statement II is {if:s2|true|false}.", "The child is (−) charged, with excess electrons; on touching the conducting handle the electrons flow from the child to the handle (spark) → statement III is {if:s3|true|false}."],
          de: ["Die Haare erhalten dasselbe (−) Vorzeichen wie das Kind; gleichnamige Ladungen stoßen sich ab, die Haare stehen ab → Aussage I ist {if:s1|richtig|falsch}.", "Die Ladung bleibt erhalten: Hat das Kind Elektronen aufgenommen, hat die Rutsche gleich viele abgegeben; die Ladungen sind gleich groß und entgegengesetzt → Aussage II ist {if:s2|richtig|falsch}.", "Das Kind ist (−) geladen, mit Elektronenüberschuss; beim Berühren des leitenden Griffs fließen Elektronen vom Kind zum Griff (Funke) → Aussage III ist {if:s3|richtig|falsch}."] },
      },
    ],
  });

  add({
    id: "fiz10-kavram-elektroskop", topic: "elektrostatik", grade: 10, level: 2,
    bank: [
      V(T("Yüksüz bir elektroskobun topuzuna, dokundurmadan pozitif yüklü bir çubuk yaklaştırılıyor. Bu sırada elektroskobun yaprakları için ne söylenebilir?", "A positively charged rod is brought near the knob of an uncharged electroscope without touching it. What happens to the leaves?", "Einem ungeladenen Elektroskop wird ein positiv geladener Stab genähert, ohne den Knopf zu berühren. Was geschieht mit den Blättchen?"),
        T("Yapraklar pozitif yüklenir ve açılır; topuz negatif yüklenir", "The leaves become positive and spread apart; the knob becomes negative", "Die Blättchen werden positiv und spreizen sich; der Knopf wird negativ"),
        [T("Yapraklar negatif yüklenir ve açılır", "The leaves become negative and spread apart", "Die Blättchen werden negativ und spreizen sich"), T("Yapraklar yüksüz kalır, hiç hareket etmez", "The leaves stay uncharged and do not move", "Die Blättchen bleiben ungeladen und bewegen sich nicht"), T("Çubuktan elektroskoba proton geçer", "Protons move from the rod to the electroscope", "Protonen fließen vom Stab zum Elektroskop"), T("Elektroskobun toplam yükü pozitif olur", "The total charge of the electroscope becomes positive", "Die Gesamtladung des Elektroskops wird positiv")],
        T("Etki ile elektriklenme: Pozitif çubuk elektroskoptaki serbest elektronları topuza çeker. Topuz negatif, yapraklar pozitif yüklenir ve aynı işaretli yapraklar birbirini iter. Dokunma olmadığı için elektroskobun toplam yükü sıfır kalır; çubuk uzaklaştırılınca yapraklar kapanır.",
          "Charging by induction: the positive rod attracts free electrons to the knob. The knob becomes negative, the leaves positive, and the like-charged leaves repel. Nothing touches, so the total charge stays zero; when the rod is removed the leaves close.",
          "Influenz: Der positive Stab zieht freie Elektronen zum Knopf. Der Knopf wird negativ, die Blättchen positiv, und die gleichnamig geladenen Blättchen stoßen sich ab. Ohne Berührung bleibt die Gesamtladung null; entfernt man den Stab, fallen die Blättchen zusammen.")),
      V(T("Negatif yüklü bir elektroskobun yaprakları açıktır. Topuza pozitif yüklü bir çubuk dokundurmadan yaklaştırıldığında yapraklar biraz kapanıyor. Buna göre aşağıdakilerden hangisi doğrudur?", "The leaves of a negatively charged electroscope are spread apart. When a positively charged rod is brought near the knob without touching it, the leaves close a little. Which statement is true?", "Die Blättchen eines negativ geladenen Elektroskops sind gespreizt. Nähert man dem Knopf einen positiv geladenen Stab, ohne ihn zu berühren, gehen die Blättchen etwas zusammen. Was gilt?"),
        T("Yaprakların negatif yükünün bir kısmı topuza çekilmiştir", "Part of the negative charge of the leaves has been drawn up to the knob", "Ein Teil der negativen Ladung der Blättchen wurde zum Knopf gezogen"),
        [T("Çubuktan elektroskoba pozitif yük geçmiştir", "Positive charge has moved from the rod to the electroscope", "Positive Ladung ist vom Stab auf das Elektroskop übergegangen"), T("Elektroskobun toplam yükü azalmıştır", "The total charge of the electroscope has decreased", "Die Gesamtladung des Elektroskops hat abgenommen"), T("Yapraklar pozitif yüklenmiştir", "The leaves have become positive", "Die Blättchen sind positiv geworden"), T("Elektroskop topraklanmıştır", "The electroscope has been earthed", "Das Elektroskop wurde geerdet")],
        T("Pozitif çubuk elektroskoptaki elektronların bir kısmını topuza çeker; yapraklardaki negatif yük azalır ve yapraklar birbirini daha az iterek biraz kapanır. Dokunma olmadığından toplam yük değişmez.",
          "The positive rod pulls some of the electrons up to the knob; the negative charge on the leaves decreases, they repel less and close a little. Nothing touches, so the total charge does not change.",
          "Der positive Stab zieht einen Teil der Elektronen zum Knopf; die negative Ladung der Blättchen nimmt ab, sie stoßen sich weniger ab und gehen etwas zusammen. Ohne Berührung bleibt die Gesamtladung gleich.")),
      V(T("Pozitif yüklü bir elektroskobun topuzuna parmakla dokunuluyor (topraklama). Bu sırada ne olur?", "The knob of a positively charged electroscope is touched with a finger (earthing). What happens?", "Der Knopf eines positiv geladenen Elektroskops wird mit dem Finger berührt (Erdung). Was geschieht?"),
        T("Topraktan elektroskoba elektron geçer, elektroskop yüksüzleşir ve yapraklar kapanır", "Electrons flow from the earth to the electroscope, it becomes neutral and the leaves close", "Elektronen fließen von der Erde zum Elektroskop, es wird neutral und die Blättchen fallen zusammen"),
        [T("Elektroskoptan toprağa proton geçer ve yapraklar kapanır", "Protons flow from the electroscope to the earth and the leaves close", "Protonen fließen vom Elektroskop zur Erde und die Blättchen fallen zusammen"), T("Elektroskobun yükü iki katına çıkar ve yapraklar daha çok açılır", "The electroscope's charge doubles and the leaves spread further", "Die Ladung verdoppelt sich und die Blättchen spreizen sich weiter"), T("Elektroskop negatif yüklenir, yapraklar açık kalır", "The electroscope becomes negative and the leaves stay apart", "Das Elektroskop wird negativ und die Blättchen bleiben gespreizt"), T("Hiçbir şey olmaz; insan vücudu yalıtkandır", "Nothing happens; the human body is an insulator", "Nichts geschieht; der menschliche Körper ist ein Isolator")],
        T("İnsan vücudu üzerinden elektroskop toprağa bağlanır. Pozitif yüklü (elektron eksiği olan) elektroskoba topraktan elektron akar ve elektroskop yüksüz kalır; yapraklar kapanır. Katılarda hareket eden yükler elektronlardır, protonlar yer değiştirmez.",
          "Through the body the electroscope is connected to the earth. Electrons flow from the earth to the positively charged (electron-deficient) electroscope until it is neutral; the leaves close. In solids the moving charges are electrons; protons do not move.",
          "Über den Körper wird das Elektroskop geerdet. Zum positiv geladenen Elektroskop (Elektronenmangel) fließen Elektronen aus der Erde, bis es neutral ist; die Blättchen fallen zusammen. In Festkörpern bewegen sich Elektronen, keine Protonen.")),
      V(T("Yüksüz bir elektroskobun topuzuna negatif yüklü bir çubuk dokundurulup çekiliyor. Bu işlemden sonra elektroskop için ne söylenebilir?", "A negatively charged rod touches the knob of an uncharged electroscope and is then removed. What can be said about the electroscope afterwards?", "Ein negativ geladener Stab berührt den Knopf eines ungeladenen Elektroskops und wird dann entfernt. Was gilt danach für das Elektroskop?"),
        T("Elektroskoba çubuktan elektron geçmiştir; negatif yüklüdür, yaprakları açıktır", "Electrons passed from the rod to the electroscope; it is negative and its leaves stay apart", "Elektronen sind vom Stab auf das Elektroskop übergegangen; es ist negativ, die Blättchen bleiben gespreizt"),
        [T("Elektroskoptan çubuğa elektron geçmiştir; yapraklar kapalı kalır", "Electrons passed from the electroscope to the rod; the leaves stay closed", "Elektronen sind vom Elektroskop auf den Stab übergegangen; die Blättchen bleiben geschlossen"), T("Çubuktan elektroskoba proton geçmiştir; elektroskop pozitif yüklenmiştir", "Protons passed from the rod to the electroscope; it is positively charged", "Protonen sind vom Stab auf das Elektroskop übergegangen; es ist positiv geladen"), T("Elektroskop pozitif yüklenir, çünkü yüklü çubuk zıt yük indükler", "The electroscope becomes positive because the charged rod induces the opposite charge", "Das Elektroskop wird positiv, weil der geladene Stab die entgegengesetzte Ladung influenziert"), T("Elektroskop yüksüz kalır, yapraklar kapalıdır; yük aktarımı için topraklama gerekir", "It stays uncharged with closed leaves; grounding is required to transfer charge", "Es bleibt ungeladen mit geschlossenen Blättchen; zur Ladungsübertragung ist Erdung nötig")],
        T("Dokunma ile yüklemede yüklü cisim, iletken elektroskoba yük aktarır ve elektroskop çubukla aynı cins yükle yüklenir. Hareket eden yükler elektronlardır: negatif çubuktan elektroskoba elektron geçer, yapraklar birbirini iter.",
          "In charging by contact the charged body passes charge to the conducting electroscope, which ends up with the same sign as the rod. The moving charges are electrons: they flow from the negative rod to the electroscope, and the leaves repel each other.",
          "Beim Aufladen durch Berührung gibt der geladene Körper Ladung an das leitende Elektroskop ab, das danach das gleiche Vorzeichen wie der Stab trägt. Bewegt werden Elektronen: Sie fließen vom negativen Stab auf das Elektroskop, und die Blättchen stoßen sich ab.")),
      V(T("Pozitif yüklü bir elektroskobun yaprakları açıktır. Topuza dokundurmadan pozitif yüklü bir çubuk yaklaştırılırsa yapraklar için ne söylenebilir?", "The leaves of a positively charged electroscope are apart. A positively charged rod is brought near the knob without touching it. What happens to the leaves?", "Die Blättchen eines positiv geladenen Elektroskops sind gespreizt. Ein positiv geladener Stab wird dem Knopf genähert, ohne ihn zu berühren. Was geschieht mit den Blättchen?"),
        T("Daha çok açılır; elektronlar topuza çekilir, yapraklar daha pozitif olur", "They spread further; electrons move to the knob, so the leaves become more positive", "Sie spreizen sich weiter; Elektronen wandern zum Knopf, die Blättchen werden positiver"),
        [T("Biraz kapanır, çünkü çubuk elektronları yapraklara doğru iter", "They close a little because the rod pushes electrons to the leaves", "Sie schließen sich etwas, weil der Stab Elektronen zu den Blättchen drängt"), T("Açıklık değişmez, çünkü çubuk topuza hiç dokunmamıştır", "The spread stays the same because the rod does not touch the knob", "Die Spreizung bleibt gleich, weil der Stab den Knopf nicht berührt"), T("Elektroskobun toplam yükü artar, çünkü çubuk ona yük verir", "The total charge of the electroscope increases because the rod gives it charge", "Die Gesamtladung des Elektroskops nimmt zu, weil der Stab ihm Ladung gibt"), T("Çubuktan elektroskoba elektronlar geçer ve yapraklar kapanır", "Electrons pass from the rod to the electroscope and the leaves close", "Elektronen gehen vom Stab auf das Elektroskop über und die Blättchen schließen sich")],
        T("Pozitif çubuk, elektroskoptaki serbest elektronları topuza doğru çeker. Yapraklarda elektron eksikliği artar, yapraklar daha pozitif olur ve birbirini daha çok iter. Elektroskobun toplam yükü değişmez; yalnız dağılımı değişir.",
          "The positive rod attracts the free electrons of the electroscope towards the knob. The leaves lose more electrons, become more positive and repel each other more. The total charge is unchanged; only its distribution changes.",
          "Der positive Stab zieht die freien Elektronen des Elektroskops zum Knopf. Den Blättchen fehlen dadurch noch mehr Elektronen, sie werden positiver und stoßen sich stärker ab. Die Gesamtladung bleibt gleich; nur ihre Verteilung ändert sich.")),
    ],
  });

  // ---------- fizik bilimi ----------
  add({
    id: "fiz9-bilim-birim-donusum", topic: "bilim", grade: 9, level: 1,
    vars: { v: { values: [18, 36, 54, 72, 90, 108, 144] }, ms: "v / 3.6" },
    answer: "ms", decimals: 1, unit: "m/s",
    distractors: ["v * 3.6", "v / 36", "v * 1000 / 60", "v / 60"],
    text: T(
      "Bir otomobilin hız göstergesi {v} km/sa değerini gösteriyor. Otomobilin bu sürati kaç m/s'dir?",
      "A car's speedometer shows {v} km/h. What is this speed in m/s?",
      "Der Tacho eines Autos zeigt {v} km/h. Wie groß ist diese Geschwindigkeit in m/s?",
    ),
    // Kurgular: hız göstergesi km/sa → m/s; m/s → km/sa (buz pateni); km/sa ve süreden yol; dakikada metreden km/sa; iki sürati karşılaştırma
    scenarios: [
      {},
      { vars: { v: { values: [5, 8, 10, 12, 15, 20, 25] }, ms: "v * 3.6" },
        answer: "ms", decimals: 1, unit: { tr: "km/sa", en: "km/h", de: "km/h" },
        distractors: ["v / 3.6", "v * 36", "v * 6", "v * 60"],
        text: T("Bir buz patencisi, düz bir pistte {v} m/s sürate ulaşıyor. Patencinin bu sürati kaç km/sa'dir?",
          "An ice skater reaches a speed of {v} m/s on a straight track. What is this speed in km/h?",
          "Eine Eisläuferin erreicht auf einer geraden Bahn eine Geschwindigkeit von {v} m/s. Wie groß ist diese Geschwindigkeit in km/h?"),
        steps: { tr: ["1 m = 1/1000 km ve 1 s = 1/3600 sa olduğundan 1 m/s = 3600 / 1000 km/sa = 3,6 km/sa.", "{v} m/s = {v} · 3,6 km/sa = {ms} km/sa.", "(Kontrol: km/sa değeri m/s değerinden her zaman büyüktür.)"],
          en: ["1 m = 1/1000 km and 1 s = 1/3600 h, so 1 m/s = 3600 / 1000 km/h = 3.6 km/h.", "{v} m/s = {v} · 3.6 km/h = {ms} km/h.", "(Check: the value in km/h is always larger than in m/s.)"],
          de: ["1 m = 1/1000 km und 1 s = 1/3600 h, also 1 m/s = 3600 / 1000 km/h = 3,6 km/h.", "{v} m/s = {v} · 3,6 km/h = {ms} km/h.", "(Kontrolle: Der Wert in km/h ist immer größer als in m/s.)"] } },
      { vars: { v: { values: [18, 36, 54, 72, 90, 108] }, t: { values: [5, 10, 20, 30, 40] }, ms: "v / 3.6 * t" },
        answer: "ms", decimals: 0, unit: "m",
        distractors: ["v * t", "v * 3.6 * t", "v / 3.6", "v / 36 * t"],
        text: T("Bir tren, düz bir rayda {v} km/sa sabit süratle gidiyor. Tren, bir tünelin önündeki iki işaret arasından {t} s'de geçtiğine göre bu iki işaret arasındaki uzaklık kaç m'dir?",
          "A train runs at a constant {v} km/h on a straight track. If it takes {t} s to pass between two signs in front of a tunnel, what is the distance between the two signs in m?",
          "Ein Zug fährt mit konstant {v} km/h auf gerader Strecke. Wenn er für die Strecke zwischen zwei Schildern vor einem Tunnel {t} s braucht, wie groß ist dann der Abstand der beiden Schilder in m?"),
        steps: { tr: ["Süratı m/s'ye çevirelim: {v} km/sa = {v} / 3,6 = {=v/3.6} m/s.", "Sabit süratte yol = sürat · süre = {=v/3.6} · {t} = {ms} m.", "(Sık hata: km/sa değerini çevirmeden süre ile çarpmak.)"],
          en: ["Convert the speed to m/s: {v} km/h = {v} / 3.6 = {=v/3.6} m/s.", "At constant speed, distance = speed · time = {=v/3.6} · {t} = {ms} m.", "(Common mistake: multiplying the km/h value by the time without converting.)"],
          de: ["Umrechnung des Tempos in m/s: {v} km/h = {v} / 3,6 = {=v/3.6} m/s.", "Bei konstantem Tempo gilt Strecke = Tempo · Zeit = {=v/3.6} · {t} = {ms} m.", "(Häufiger Fehler: den km/h-Wert ohne Umrechnung mit der Zeit multiplizieren.)"] } },
      { vars: { d: { values: [100, 150, 200, 250, 300] }, ms: "d * 60 / 1000" },
        answer: "ms", decimals: 1, unit: { tr: "km/sa", en: "km/h", de: "km/h" },
        distractors: ["d / 1000", "d * 60", "d / 60", "d * 3.6"],
        text: T("Bir koşucu, parkta düzenli bir tempoyla koşarak her dakikada {d} m yol alıyor. Koşucunun sürati kaç km/sa'dir?",
          "A runner jogs at a steady pace in a park and covers {d} m every minute. What is the runner's speed in km/h?",
          "Ein Läufer joggt in einem Park in gleichmäßigem Tempo und legt jede Minute {d} m zurück. Wie groß ist sein Tempo in km/h?"),
        steps: { tr: ["1 dakikada {d} m = {=d/1000} km gidiliyor.", "1 sa = 60 dk olduğundan bir saatte {=d/1000} · 60 = {ms} km gidilir.", "Sürat = {ms} km/sa. (Sık hata: dakikayı saate çevirmeyi unutmak.)"],
          en: ["The runner covers {d} m = {=d/1000} km in 1 minute.", "Since 1 h = 60 min, in one hour the runner covers {=d/1000} · 60 = {ms} km.", "Speed = {ms} km/h. (Common mistake: forgetting to convert minutes to hours.)"],
          de: ["In 1 Minute werden {d} m = {=d/1000} km zurückgelegt.", "Wegen 1 h = 60 min sind es in einer Stunde {=d/1000} · 60 = {ms} km.", "Tempo = {ms} km/h. (Häufiger Fehler: Minuten nicht in Stunden umrechnen.)"] } },
      { vars: { v: { values: [36, 72, 108, 144] }, u: { values: [2, 4, 5, 10] }, ms: "v / 3.6 / u" },
        where: ["v / 3.6 != u"],
        answer: "ms", decimals: 2, unit: { tr: "kat", en: "times", de: "mal" },
        distractors: ["v / u", "v * 3.6 / u", "u / (v / 3.6)", "v / 36 / u"],
        text: T("Bir otoyolda bir otomobil {v} km/sa, aynı yolda koşan bir geyik ise {u} m/s süratle gidiyor. Otomobilin sürati geyiğin süratinin kaç katıdır?",
          "On a motorway a car travels at {v} km/h, while a deer running alongside moves at {u} m/s. How many times the deer's speed is the car's speed?",
          "Auf einer Autobahn fährt ein Auto mit {v} km/h, ein daneben laufender Hirsch bewegt sich mit {u} m/s. Das Wievielfache des Tempos des Hirsches ist das Tempo des Autos?"),
        steps: { tr: ["Süratleri aynı birime getirelim: otomobil {v} km/sa = {v} / 3,6 = {=v/3.6} m/s.", "Oran = {=v/3.6} / {u} = {ms}.", "(Sık hata: km/sa ile m/s değerlerini doğrudan oranlamak: {=v/u}.)"],
          en: ["Put the speeds in the same unit: the car's {v} km/h = {v} / 3.6 = {=v/3.6} m/s.", "Ratio = {=v/3.6} / {u} = {ms}.", "(Common mistake: dividing the km/h value directly by the m/s value: {=v/u}.)"],
          de: ["Beide Tempi in dieselbe Einheit: {v} km/h des Autos = {v} / 3,6 = {=v/3.6} m/s.", "Verhältnis = {=v/3.6} / {u} = {ms}.", "(Häufiger Fehler: den km/h-Wert direkt durch den m/s-Wert teilen: {=v/u}.)"] } },
    ],
  });

  add({
    id: "fiz9-kavram-bilim-yontem", topic: "bilim", grade: 9, level: 1,
    bank: [
      V(T("Bir öğrenci, bir topun bırakıldığı yüksekliğin, topun yerden sıçrama yüksekliğine etkisini araştırıyor. Hep aynı topu ve aynı zemini kullanıyor; bırakma yüksekliğini değiştirip sıçrama yüksekliğini ölçüyor. Bu deneyde bağımlı değişken hangisidir?", "A student investigates how the drop height of a ball affects how high it bounces. The same ball and floor are always used; the drop height is varied and the bounce height measured. What is the dependent variable?", "Eine Schülerin untersucht, wie die Fallhöhe eines Balls seine Rücksprunghöhe beeinflusst. Sie verwendet immer denselben Ball und Boden, ändert die Fallhöhe und misst die Rücksprunghöhe. Was ist die abhängige Variable?"),
        T("Topun sıçrama yüksekliği", "The bounce height of the ball", "Die Rücksprunghöhe des Balls"),
        [T("Topun bırakıldığı yükseklik", "The drop height of the ball", "Die Fallhöhe des Balls"), T("Topun kütlesi", "The mass of the ball", "Die Masse des Balls"), T("Zeminin cinsi", "The type of floor", "Die Art des Bodens"), T("Deneyin yapıldığı gün", "The day of the experiment", "Der Tag des Versuchs")],
        T("Araştırmacının bilerek değiştirdiği büyüklük bağımsız değişkendir (bırakma yüksekliği). Buna bağlı olarak değişen ve ölçülen büyüklük bağımlı değişkendir (sıçrama yüksekliği). Top ve zemin gibi sabit tutulanlar kontrol değişkenleridir.",
          "The quantity the researcher deliberately changes is the independent variable (drop height). The quantity that changes in response and is measured is the dependent variable (bounce height). Things kept the same, like the ball and the floor, are control variables.",
          "Die bewusst veränderte Größe ist die unabhängige Variable (Fallhöhe). Die Größe, die sich dadurch ändert und gemessen wird, ist die abhängige Variable (Rücksprunghöhe). Konstant gehaltene Größen wie Ball und Boden sind Kontrollvariablen.")),
      V(T("Bilimsel bilgiyle ilgili aşağıdakilerden hangisi doğrudur?", "Which statement about scientific knowledge is true?", "Welche Aussage über naturwissenschaftliches Wissen ist richtig?"),
        T("Yeni kanıtlar ortaya çıktığında değişebilir", "It can change when new evidence appears", "Es kann sich ändern, wenn neue Belege auftauchen"),
        [T("Yeterince kanıtlanan bir teori zamanla yasaya dönüşür", "A theory that is proven well enough eventually becomes a law", "Eine gut genug bewiesene Theorie wird mit der Zeit zum Gesetz"), T("Kesindir ve hiçbir zaman değişmez", "It is certain and never changes", "Es ist sicher und ändert sich nie"), T("Çok sayıda deneyle desteklenen bir hipotez kesin doğru olur", "A hypothesis supported by many experiments becomes certainly true", "Eine durch viele Versuche gestützte Hypothese ist sicher wahr"), T("Yalnızca deneyle elde edilir; gözlem ve model kullanılmaz", "It comes only from experiments; observation and models are not used", "Es entsteht nur durch Experimente; Beobachtungen und Modelle werden nicht genutzt")],
        T("Bilimsel bilgi kanıta dayanır ama kesin değildir; yeni gözlemler eski açıklamaları değiştirebilir. Yasa bir olgunun nasıl gerçekleştiğini (çoğu zaman matematiksel bir ilişkiyle) betimler, teori ise nedenini açıklar. Bunlar farklı türde bilgilerdir; teori yasaya dönüşmez.",
          "Scientific knowledge is based on evidence but is not certain; new observations can change older explanations. A law describes how something happens (often as a mathematical relation), a theory explains why. They are different kinds of knowledge; a theory does not turn into a law.",
          "Naturwissenschaftliches Wissen beruht auf Belegen, ist aber nicht endgültig; neue Beobachtungen können ältere Erklärungen ändern. Ein Gesetz beschreibt, wie etwas geschieht (oft als mathematische Beziehung), eine Theorie erklärt, warum. Es sind verschiedene Arten von Wissen; eine Theorie wird nicht zum Gesetz.")),
      V(T("Bir araştırmacı, çok düşük sıcaklıklarda bazı metallerin elektriksel direncinin sıfıra inmesini (süper iletkenliği) inceliyor. Bu araştırmacı fiziğin en çok hangi alt alanında çalışmaktadır?", "A researcher studies how the electrical resistance of some metals drops to zero at very low temperatures (superconductivity). Which branch of physics does this research mainly belong to?", "Eine Forscherin untersucht, wie der elektrische Widerstand mancher Metalle bei sehr tiefen Temperaturen auf null fällt (Supraleitung). Zu welchem Teilgebiet der Physik gehört das vor allem?"),
        Object.assign(T("Katıhal (yoğun madde) fiziği", "Solid-state (condensed matter) physics", "Festkörperphysik"), { v2: T("Katıhal fiziği (yoğun madde)", "Solid-state (condensed matter) physics", "Festkörperphysik (kondensierte Materie)") }),
        [Object.assign(T("Optik", "Optics", "Optik"), { v2: T("Optik (ışığın davranışı)", "Optics (the behaviour of light)", "Optik (das Verhalten des Lichts)") }), Object.assign(T("Mekanik", "Mechanics", "Mechanik"), { v2: T("Mekanik (hareket ve kuvvet)", "Mechanics (motion and forces)", "Mechanik (Bewegung und Kräfte)") }), Object.assign(T("Nükleer fizik", "Nuclear physics", "Kernphysik"), { v2: T("Nükleer fizik (atom çekirdekleri)", "Nuclear physics (atomic nuclei)", "Kernphysik (Atomkerne und Zerfälle)") }), Object.assign(T("Akışkanlar mekaniği", "Fluid mechanics", "Strömungsmechanik"), { v2: T("Akışkanlar mekaniği (sıvı ve gaz)", "Fluid mechanics (liquids and gases)", "Strömungsmechanik (Flüssigkeiten und Gase)") })],
        T("Katıhal fiziği katı maddelerin elektriksel, manyetik ve ısıl özelliklerini atom ve elektron düzeyinde inceler; yarı iletkenler ve süper iletkenler bu alanın konusudur. Optik ışığı, nükleer fizik çekirdeği, mekanik ise kuvvet ve hareketi inceler.",
          "Solid-state physics studies the electrical, magnetic and thermal properties of solids at the level of atoms and electrons; semiconductors and superconductors belong here. Optics studies light, nuclear physics the nucleus, mechanics force and motion.",
          "Die Festkörperphysik untersucht elektrische, magnetische und thermische Eigenschaften fester Stoffe auf der Ebene von Atomen und Elektronen; Halbleiter und Supraleiter gehören dazu. Die Optik untersucht Licht, die Kernphysik den Atomkern, die Mechanik Kraft und Bewegung.")),
      V(T("Bir açıklamanın bilimsel bir hipotez sayılabilmesi için aşağıdaki özelliklerden hangisini taşıması gerekir?", "Which property must an explanation have to count as a scientific hypothesis?", "Welche Eigenschaft muss eine Erklärung haben, um als wissenschaftliche Hypothese zu gelten?"),
        T("Deneyle sınanabilir ve yanlışlanabilir olması", "It must be testable by experiment and falsifiable", "Sie muss durch Experimente überprüfbar und widerlegbar sein"),
        [T("Çok sayıda insan tarafından doğru kabul edilmesi", "It must be accepted as true by a large number of people", "Sie muss von sehr vielen Menschen akzeptiert werden"), T("Ünlü bir bilim insanı tarafından ileri sürülmesi", "It must be put forward by a famous scientist or institution", "Sie muss von einem berühmten Wissenschaftler aufgestellt worden sein"), T("Doğru olduğunun baştan kesin olarak bilinmesi", "It must be known to be certainly true from the start", "Von Anfang an muss sicher feststehen, dass sie wahr ist"), T("Daha önce hiç kimse tarafından tartışılmamış olması", "It must never have been debated by anyone before", "Sie darf zuvor von niemandem diskutiert worden sein")],
        T("Bilimsel bir hipotez, gözlem ya da deneyle sınanabilmeli ve sonuçlar beklentiye uymazsa yanlışlanabilmelidir. Kimin ileri sürdüğü, kaç kişinin kabul ettiği ya da önceden doğru bilinmesi bir ölçüt değildir.",
          "A scientific hypothesis must be testable by observation or experiment and must be refutable if the results disagree with the prediction. Who proposed it, how many people accept it, or whether it is known to be true beforehand is not a criterion.",
          "Eine wissenschaftliche Hypothese muss durch Beobachtung oder Experiment überprüfbar sein und widerlegt werden können, wenn die Ergebnisse der Vorhersage widersprechen. Wer sie aufstellt, wie viele sie akzeptieren oder ob sie vorab als wahr gilt, ist kein Kriterium.")),
      V(T("Bir öğrenci, bir sarkacın uzunluğunun salınım periyoduna etkisini araştırıyor. Deneyin adil olması için aşağıdakilerden hangisini sabit tutmalıdır?", "A student investigates how the length of a pendulum affects its period. To keep the test fair, which of the following should be held constant?", "Eine Schülerin untersucht, wie die Länge eines Pendels die Schwingungsdauer beeinflusst. Was sollte sie konstant halten, damit der Versuch fair ist?"),
        T("Sarkacın ucundaki cismin kütlesini ve genliğini", "The mass of the bob and the swing amplitude", "Die Masse des Pendelkörpers und die Schwingungsweite"),
        [T("Sarkacın ipinin uzunluğunu", "The length of the pendulum string", "Die Länge des Pendels, also des Fadens"), T("Ölçülen salınım periyodunu", "The measured period of the swing", "Die gemessene Schwingungsdauer des Pendels"), T("Hiçbirini; tüm değişkenler birlikte değiştirilmelidir", "None of them; all variables should be changed together", "Keine; alle Variablen sollten gemeinsam verändert werden"), T("Hem sarkacın uzunluğunu hem de ölçülen periyodu", "Both the pendulum length and the measured period", "Sowohl die Pendellänge als auch die Schwingungsdauer")],
        T("Uzunluk bağımsız, periyot bağımlı değişkendir; ikisi de sabit tutulmaz. Sonucu yalnız uzunluğun belirlediğinden emin olmak için kütle ve genlik gibi diğer değişkenler (kontrol değişkenleri) sabit tutulur.",
          "Length is the independent variable and the period the dependent one; neither is held constant. To be sure that only the length causes the result, the other variables such as mass and amplitude (control variables) are kept constant.",
          "Die Länge ist die unabhängige und die Schwingungsdauer die abhängige Variable; keine von beiden wird konstant gehalten. Damit nur die Länge das Ergebnis bestimmt, werden die übrigen Variablen wie Masse und Schwingungsweite (Kontrollvariablen) konstant gehalten.")),
    ],
  });

  add({
    id: "fiz9-kavram-olcum-hata", topic: "bilim", grade: 9, level: 2,
    bank: [
      V(T("Bir öğrenci masanın boyunu aynı cetvelle beş kez ölçüyor. Sonuçlar birbirine çok yakın, ancak hepsi gerçek değerden yaklaşık 2 cm fazla. Bu ölçümler için ne söylenebilir?", "A student measures the length of a table five times with the same ruler. The results are very close to each other but all about 2 cm larger than the true value. What can be said about these measurements?", "Ein Schüler misst die Länge eines Tisches fünfmal mit demselben Lineal. Die Ergebnisse liegen sehr nah beieinander, sind aber alle etwa 2 cm größer als der wahre Wert. Was gilt für diese Messungen?"),
        T("Kesinliği yüksek, doğruluğu düşüktür; sistematik bir hata vardır", "They are precise but not accurate; there is a systematic error", "Sie sind präzise, aber nicht richtig; es gibt einen systematischen Fehler"),
        [T("Doğruluğu yüksek, kesinliği düşüktür", "They are accurate but not precise", "Sie sind richtig, aber nicht präzise"), T("Hem doğruluğu hem kesinliği yüksektir", "They are both accurate and precise", "Sie sind richtig und präzise"), T("Yalnızca rastgele hata vardır; ölçüm sayısı artırılırsa hata kaybolur", "There is only random error; it disappears if more measurements are made", "Es gibt nur zufällige Fehler; sie verschwinden bei mehr Messungen"), T("Hiç hata yoktur", "There is no error at all", "Es gibt überhaupt keinen Fehler")],
        T("Sonuçların birbirine yakın olması kesinliğin (tekrarlanabilirliğin), gerçek değere yakın olması doğruluğun ölçüsüdür. Hepsinin aynı yönde ve aynı miktarda kayması sistematik hatadır (örneğin cetvelin ucu aşınmıştır); ölçümü tekrarlamak bu hatayı gidermez.",
          "Results close to each other mean high precision; results close to the true value mean high accuracy. A shift of all results in the same direction by the same amount is a systematic error (e.g. a worn ruler end); repeating the measurement does not remove it.",
          "Nah beieinanderliegende Ergebnisse bedeuten hohe Präzision, Nähe zum wahren Wert hohe Richtigkeit. Eine Verschiebung aller Werte in dieselbe Richtung um denselben Betrag ist ein systematischer Fehler (z. B. abgenutzter Linealanfang); Wiederholen beseitigt ihn nicht.")),
      V(T("Ölçümlerdeki rastgele hataların etkisini azaltmak için en uygun yöntem hangisidir?", "What is the best way to reduce the effect of random errors in measurements?", "Wie verringert man den Einfluss zufälliger Messfehler am besten?"),
        T("Ölçümü birçok kez tekrarlayıp ortalamasını almak", "Repeat the measurement many times and take the average", "Die Messung oft wiederholen und den Mittelwert bilden"),
        [T("Tek bir ölçüm yapıp sonucu çok basamakla yazmak", "Make one measurement and write it with many digits", "Einmal messen und das Ergebnis mit vielen Stellen angeben"), T("Yalnızca en büyük sonucu kaydetmek", "Record only the largest result", "Nur das größte Ergebnis notieren"), T("Ölçüm birimini değiştirmek", "Change the unit of measurement", "Die Maßeinheit wechseln"), T("Sonuçlardan beklentiye uymayanları silmek", "Delete the results that do not match expectations", "Ergebnisse streichen, die nicht zur Erwartung passen")],
        T("Rastgele hatalar ölçümü bazen büyük bazen küçük yönde etkiler; çok sayıda ölçümün ortalamasında bu sapmalar birbirini büyük ölçüde götürür. Sonucu çok basamakla yazmak doğruluğu artırmaz; beklentiye uymayan verileri gerekçesiz silmek bilimsel değildir.",
          "Random errors push a measurement sometimes up and sometimes down; in the average of many measurements these deviations largely cancel. Writing more digits does not improve accuracy, and deleting unexpected data without reason is not scientific.",
          "Zufällige Fehler verschieben Messwerte mal nach oben, mal nach unten; im Mittelwert vieler Messungen heben sie sich weitgehend auf. Mehr Stellen machen das Ergebnis nicht genauer, und unerwartete Daten grundlos zu streichen ist unwissenschaftlich.")),
      V(T("Sıfır ayarı bozuk bir terazi, her ölçümde gerçek değerden 20 g fazla gösteriyor. Bu hata hangi türdendir?", "A balance with a faulty zero setting always reads 20 g more than the true value. What kind of error is this?", "Eine Waage mit verstelltem Nullpunkt zeigt bei jeder Messung 20 g zu viel an. Welche Art von Fehler ist das?"),
        T("Sistematik hata", "Systematic error", "Systematischer Fehler"),
        [T("Rastgele hata", "Random error", "Zufälliger Fehler"), T("Okuma (paralaks) hatası", "Reading (parallax) error", "Ablesefehler (Parallaxe)"), T("Yuvarlama hatası", "Rounding error", "Rundungsfehler"), T("Hata yoktur; terazi kesin sonuç verir", "There is no error; the balance gives exact results", "Kein Fehler; die Waage misst exakt")],
        T("Her ölçümü aynı yönde ve aynı miktarda etkileyen hata sistematik hatadır. Alet ayarlanarak (sıfır ayarı yapılarak) ya da sonuçlardan 20 g çıkarılarak düzeltilebilir; ölçümü tekrarlamak bu hatayı azaltmaz.",
          "An error that shifts every measurement in the same direction by the same amount is a systematic error. It is fixed by adjusting the instrument (zeroing it) or by subtracting 20 g; repeating the measurement does not reduce it.",
          "Ein Fehler, der jede Messung in gleicher Richtung um denselben Betrag verschiebt, ist systematisch. Man behebt ihn durch Justieren (Nullpunkt einstellen) oder Abziehen von 20 g; Wiederholen verringert ihn nicht.")),
      V(T("Bir öğrenci aynı uzunluğu beş kez ölçüyor. Sonuçlar birbirinden belirgin biçimde farklı, ancak ortalamaları gerçek değere çok yakın. Bu ölçümler için ne söylenebilir?", "A student measures the same length five times. The results differ noticeably from one another, but their average is very close to the true value. What can be said about these measurements?", "Eine Schülerin misst dieselbe Länge fünfmal. Die Ergebnisse unterscheiden sich deutlich voneinander, ihr Mittelwert liegt aber sehr nah am wahren Wert. Was gilt für diese Messungen?"),
        T("Kesinlikleri düşüktür, ortalamaları doğrudur; rastgele hata baskındır", "Their precision is low but the average is accurate; random error dominates", "Ihre Präzision ist gering, der Mittelwert aber richtig; zufällige Fehler überwiegen"),
        [T("Kesinlikleri yüksektir, doğrulukları düşüktür; sistematik hata baskındır", "Their precision is high and accuracy low; systematic error dominates", "Ihre Präzision ist hoch und die Richtigkeit gering; systematische Fehler überwiegen"), T("Hem kesinlikleri hem doğrulukları yüksektir; hata payı yok sayılabilir", "Both precision and accuracy are high, so the error can be ignored", "Sowohl Präzision als auch Richtigkeit sind hoch, der Fehler ist vernachlässigbar"), T("Yalnızca sistematik hata vardır, rastgele hata yoktur", "Only systematic error is present, with no random error", "Es liegt nur ein systematischer Fehler und kein zufälliger Fehler vor"), T("Hiç hata yoktur; bu yüzden ölçümü tekrarlamak gereksizdir", "There is no error, so repeating the measurement is irrelevant", "Es gibt keinen Fehler, daher ist das Wiederholen der Messung unwichtig")],
        T("Sonuçların birbirinden dağınık olması kesinliğin (tekrarlanabilirliğin) düşük olduğunu, yani rastgele hata bulunduğunu gösterir. Rastgele hatalar her iki yönde dağıldığından ortalama gerçek değere yaklaşır.",
          "Widely scattered results mean low precision (repeatability), i.e. random error is present. Random errors scatter in both directions, so the average approaches the true value.",
          "Stark streuende Ergebnisse bedeuten geringe Präzision (Wiederholbarkeit), also zufällige Fehler. Diese streuen in beide Richtungen, sodass sich der Mittelwert dem wahren Wert nähert.")),
      V(T("Bir öğrenci bir cismin kütlesini 0,0450 kg olarak yazmıştır. Bu sonuçta kaç anlamlı basamak vardır?", "A student writes the mass of an object as 0.0450 kg. How many significant figures does this result have?", "Eine Schülerin gibt die Masse eines Körpers mit 0,0450 kg an. Wie viele signifikante Stellen hat dieses Ergebnis?"),
        T("3", "3", "3"),
        [T("5", "5", "5"), T("4", "4", "4"), T("2", "2", "2"), T("1", "1", "1")],
        T("Baştaki sıfırlar yalnızca ondalık virgülün yerini belirler, anlamlı değildir. 4, 5 ve sondaki 0 (ölçümün o basamağa kadar yapıldığını gösterir) anlamlıdır; yani 3 anlamlı basamak vardır (4,50·10⁻² kg).",
          "Leading zeros only locate the decimal point and are not significant. The 4, the 5 and the trailing 0 (showing the measurement was made to that digit) are significant, so there are 3 significant figures (4.50·10⁻² kg).",
          "Führende Nullen legen nur die Lage des Kommas fest und sind nicht signifikant. Die 4, die 5 und die abschließende 0 (sie zeigt, dass bis zu dieser Stelle gemessen wurde) sind signifikant, also sind es 3 signifikante Stellen (4,50·10⁻² kg).")),
    ],
  });

  // ---------- vektörler ----------
  add({
    id: "fiz9-vektor-bileske-aci", topic: "vektor", grade: 9, level: 2,
    vars: {
      s: { min: 1, max: 6 }, kk: { values: [1, 2] },
      a: "kk * pick(s, 6, 5, 3, 7, 3, 8)", b: "kk * pick(s, 8, 8, 5, 8, 8, 15)",
      th: "pick(s, 90, 120, 60, 60, 120, 90)", R: "kk * pick(s, 10, 7, 7, 13, 7, 17)",
    },
    answer: "R", unit: "N",
    distractors: ["a + b", "abs(a - b)", "sqrt(a * a + b * b)", "sqrt(a * a + b * b - 2 * a * b * cos(th))"],
    text: T(
      "Aynı noktaya etki eden {a} N ve {b} N büyüklüğündeki iki kuvvet arasındaki açı {th}° olduğuna göre bileşke kuvvetin büyüklüğü kaç N olur? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
      "Two forces of {a} N and {b} N act on the same point, with an angle of {th}° between them. What is the magnitude of the resultant force in N? (cos 60° = 0.5; cos 90° = 0; cos 120° = −0.5)",
      "Zwei Kräfte von {a} N und {b} N greifen im selben Punkt an und schließen den Winkel {th}° ein. Wie groß ist die resultierende Kraft in N? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
    ),
    // Kurgular: iki vektörün açılı toplamı (kosinüs teoremi); yer değiştirme, halat kuvvetleri, dengeleyici kuvvet, hız.
    scenarios: [
      {}, // 1: aynı noktaya etki eden iki kuvvet (ana şablon)
      { // 2: yelkenlinin iki bacaklı rotası; limandan uzaklık
        unit: "km",
        text: T(
          "Bir yelkenli limandan çıkıp önce {a} km doğuya gidiyor. Sonra rotasını kuzeye doğru {th}° çevirerek {b} km daha yol alıyor. Yelkenli bu noktada limandan kaç km uzaktadır? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
          "A sailing boat leaves the harbour and first sails {a} km east. It then turns its course {th}° towards the north and sails another {b} km. How far from the harbour is the boat now, in km? (cos 60° = 0.5; cos 90° = 0; cos 120° = −0.5)",
          "Ein Segelboot verlässt den Hafen und segelt zuerst {a} km nach Osten. Dann dreht es seinen Kurs um {th}° nach Norden und segelt weitere {b} km. Wie viele km ist es jetzt vom Hafen entfernt? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)"),
        figure: (v, f) => {
          const r = (v.th * Math.PI) / 180, P = [[0, 0], [v.a, 0], [v.a + v.b * Math.cos(r), v.b * Math.sin(r)]];
          const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), k = Math.min(200 / (Math.max(...xs) - Math.min(...xs)), 110 / (Math.max(...ys) - Math.min(...ys) || 1));
          const X = (p) => 30 + (p[0] - Math.min(...xs)) * k, Y = (p) => 140 - p[1] * k, s = f.svg(260, 160);
          s.add(f.arrow(X(P[0]), Y(P[0]), X(P[1]), Y(P[1]), "acc"), f.arrow(X(P[1]), Y(P[1]), X(P[2]), Y(P[2]), "acc"), f.dashed(X(P[0]), Y(P[0]), X(P[2]), Y(P[2])), f.dot(X(P[0]), Y(P[0]), 3),
            f.text(X(P[0]), Y(P[0]) + 14, f.t({ tr: "liman", en: "harbour", de: "Hafen" }), { cls: "mut", size: 10 }), f.text(240, 16, "K ↑", { cls: "mut", size: 10 }));
          return s;
        },
        steps: {
          tr: ["Yer değiştirmeler vektörel toplanır; iki yer değiştirme vektörü arasındaki açı, rotanın döndüğü açıdır: {th}°.", "d² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "d = {R} km. (Alınan yol {=a+b} km'dir; uzaklık bundan küçüktür.)"],
          en: ["Displacements add as vectors; the angle between the two displacement vectors is the angle the course turned through: {th}°.", "d² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "d = {R} km. (The distance sailed is {=a+b} km; the distance from the harbour is smaller.)"],
          de: ["Verschiebungen addieren sich vektoriell; der Winkel zwischen den beiden Verschiebungen ist der Drehwinkel des Kurses: {th}°.", "d² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "d = {R} km. (Der gesegelte Weg ist {=a+b} km; der Abstand zum Hafen ist kleiner.)"],
        },
      },
      { // 3: gemiyi çeken iki römorkör
        unit: "kN",
        distractors: ["a + b", "abs(a - b)", "sqrt(a * a + b * b)", "sqrt(a * a + b * b - 2 * a * b * cos(th))", "(a + b) / 2"],
        text: T(
          "Limana yanaşan bir gemi, iki römorkör tarafından halatlarla çekiliyor. Halatlardaki çekme kuvvetleri {a} kN ve {b} kN, iki halat arasındaki açı ise {th}°'dir. Halatların gemiye uyguladığı bileşke kuvvetin büyüklüğü kaç kN'dir? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
          "A ship coming into port is pulled by two tugboats with ropes. The ropes pull with {a} kN and {b} kN, and the angle between the two ropes is {th}°. What is the magnitude of the resultant force of the ropes on the ship, in kN? (cos 60° = 0.5; cos 90° = 0; cos 120° = −0.5)",
          "Ein einlaufendes Schiff wird von zwei Schleppern an Trossen gezogen. Die Trossen ziehen mit {a} kN und {b} kN, der Winkel zwischen ihnen beträgt {th}°. Wie groß ist die resultierende Kraft der Trossen auf das Schiff in kN? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)"),
        figure: (v, f) => {
          const s = f.svg(260, 150), h = (v.th * Math.PI) / 360, L = 100;
          s.add(f.path("M 20 75 q 30 -22 70 -12 l 0 24 q -40 10 -70 -12 z", "obj"),
            f.arrow(90, 75, 90 + L * Math.cos(h), 75 - L * Math.sin(h), "acc"), f.arrow(90, 75, 90 + L * Math.cos(h), 75 + L * Math.sin(h), "acc"),
            f.text(100 + L * Math.cos(h), 75 - L * Math.sin(h), f.$("a") + " kN", { cls: "mut", size: 10, a: "start" }), f.text(100 + L * Math.cos(h), 80 + L * Math.sin(h), f.$("b") + " kN", { cls: "mut", size: 10, a: "start" }),
            f.text(120, 79, f.$("th") + "°", { size: 10, a: "start" }));
          return s;
        },
        steps: {
          tr: ["Halat kuvvetleri aynı noktaya (gemiye) etki eden iki vektördür; aralarındaki açı {th}°.", "R² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "R = {R} kN."],
          en: ["The rope forces are two vectors acting on the same object (the ship) with {th}° between them.", "R² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "R = {R} kN."],
          de: ["Die Trossenkräfte sind zwei Vektoren am selben Körper (dem Schiff) mit {th}° dazwischen.", "R² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "R = {R} kN."],
        },
      },
      { // 4: üç ipe bağlı halka; üçüncü ipteki gerilme (dengeleyici)
        text: T(
          "Yatay ve sürtünmesiz bir masada duran hafif bir halkaya üç ip bağlıdır ve halka durgundur. İki ipteki gerilme kuvvetleri {a} N ve {b} N, bu iki ip arasındaki açı {th}°'dir. Üçüncü ipteki gerilme kuvveti kaç N'dir? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
          "Three strings are tied to a light ring resting on a smooth horizontal table, and the ring is at rest. The tensions in two of the strings are {a} N and {b} N, and the angle between these two strings is {th}°. What is the tension in the third string, in N? (cos 60° = 0.5; cos 90° = 0; cos 120° = −0.5)",
          "An einem leichten Ring auf einem glatten waagerechten Tisch sind drei Schnüre befestigt; der Ring ruht. Zwei Schnüre ziehen mit {a} N und {b} N, der Winkel zwischen ihnen beträgt {th}°. Wie groß ist die Kraft in der dritten Schnur in N? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)"),
        steps: {
          tr: ["Halka durgun olduğundan üç kuvvetin bileşkesi sıfırdır: üçüncü ip, ilk iki kuvvetin bileşkesine eşit büyüklükte ve zıt yönde çeker.", "R² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "Üçüncü ipteki gerilme: {R} N."],
          en: ["The ring is at rest, so the three forces add up to zero: the third string pulls with the same magnitude as the resultant of the first two, in the opposite direction.", "R² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "Tension in the third string: {R} N."],
          de: ["Der Ring ruht, also ist die Summe der drei Kräfte null: Die dritte Schnur zieht so stark wie die Resultierende der ersten beiden, aber entgegengesetzt.", "R² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "Kraft in der dritten Schnur: {R} N."],
        },
      },
      { // 5: akıntıda motorbot; yere göre sürat
        vars: {
          s: { min: 1, max: 6 }, kk: { values: [1] },
          a: "pick(s, 6, 5, 3, 7, 3, 8)", b: "pick(s, 8, 8, 5, 8, 8, 15)",
          th: "pick(s, 90, 120, 60, 60, 120, 90)", R: "pick(s, 10, 7, 7, 13, 7, 17)",
        },
        unit: "km/h",
        text: T(
          "Bir motorbot suya göre {b} km/h süratle ilerliyor. Nehirde akıntının sürati {a} km/h'tir ve akıntının yönü ile motorbotun burnunun yönü arasındaki açı {th}°'dir. Motorbotun kıyıya göre süratinin büyüklüğü kaç km/h'tir? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
          "A motorboat moves at {b} km/h relative to the water. The river current flows at {a} km/h, and the angle between the current and the direction the bow points is {th}°. What is the magnitude of the boat's velocity relative to the bank, in km/h? (cos 60° = 0.5; cos 90° = 0; cos 120° = −0.5)",
          "Ein Motorboot fährt mit {b} km/h relativ zum Wasser. Die Strömung hat {a} km/h, und der Winkel zwischen Strömung und Bugrichtung beträgt {th}°. Wie groß ist die Geschwindigkeit des Boots relativ zum Ufer in km/h? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)"),
        steps: {
          tr: ["Kıyıya göre hız = suya göre hız + akıntının hızı (vektörel); aralarındaki açı {th}°.", "υ² = {b}² + {a}² + 2 · {b} · {a} · cos {th}° = {=a*a+b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "υ = {R} km/h."],
          en: ["Velocity relative to the bank = velocity relative to the water + current velocity (vectors), with {th}° between them.", "υ² = {b}² + {a}² + 2 · {b} · {a} · cos {th}° = {=a*a+b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "υ = {R} km/h."],
          de: ["Geschwindigkeit relativ zum Ufer = Geschwindigkeit relativ zum Wasser + Strömungsgeschwindigkeit (vektoriell), mit {th}° dazwischen.", "υ² = {b}² + {a}² + 2 · {b} · {a} · cos {th}° = {=a*a+b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "υ = {R} km/h."],
        },
      },
    ],
  });

  add({
    id: "fiz9-vektor-bilesenler", topic: "vektor", grade: 9, level: 1,
    vars: { F: { values: [10, 20, 25, 50, 100] }, ang: { values: [37, 53] }, ax: { values: [0, 1] } },
    answer: "F * if(ax, if(ang == 37, 0.8, 0.6), if(ang == 37, 0.6, 0.8))", unit: "N",
    distractors: ["F * if(ax, if(ang == 37, 0.6, 0.8), if(ang == 37, 0.8, 0.6))", "F", "F / 2", "F * 1.4"],
    text: withTrig(T(
      "Büyüklüğü {F} N olan bir kuvvet, +x ekseniyle {ang}° açı yapacak biçimde birinci bölgeye doğru uygulanıyor. Kuvvetin {if:ax|x|y} bileşeninin büyüklüğü kaç N olur?",
      "A force of {F} N points into the first quadrant at an angle of {ang}° to the +x axis. What is the magnitude of its {if:ax|x|y} component in N?",
      "Eine Kraft von {F} N zeigt in den ersten Quadranten und schließt mit der +x-Achse den Winkel {ang}° ein. Wie groß ist ihre {if:ax|x|y}-Komponente in N?",
    )),
    // Kurgular: bir vektörü dik bileşenlerine ayırma; kızak ipi, kalkan uçağın hızı, rampadaki ağırlık, patikada yer değiştirme.
    scenarios: [
      {}, // 1: x–y ekseninde kuvvet (ana şablon)
      { // 2: kızağı açılı iple çeken çocuk
        text: withTrig(T(
          "Bir çocuk, karla kaplı yatay zemindeki kızağını yatayla {ang}° açı yapan bir iple {F} N büyüklüğünde kuvvetle çekiyor. İpteki kuvvetin {if:ax|kızağı yatayda ileri çeken bileşeninin|kızağı yukarı doğru kaldırmaya çalışan düşey bileşeninin} büyüklüğü kaç N'dir?",
          "On level snow a child pulls a sledge with a rope at {ang}° to the horizontal, with a force of {F} N. What is the magnitude of the {if:ax|horizontal component that pulls the sledge forward|vertical component that tends to lift the sledge}, in N?",
          "Ein Kind zieht seinen Schlitten auf ebenem Schnee mit einem Seil, das {ang}° mit der Waagerechten bildet, mit einer Kraft von {F} N. Wie groß ist die {if:ax|waagerechte Komponente, die den Schlitten nach vorn zieht|senkrechte Komponente, die den Schlitten anzuheben versucht}, in N?")),
        figure: (v, f) => {
          const s = f.svg(260, 120), r = (v.ang * Math.PI) / 180;
          s.add(f.ground(10, 250, 100), f.rect(40, 84, 60, 12, "obj", 4), f.line(36, 98, 104, 98), f.arrow(100, 88, 100 + 110 * Math.cos(r), 88 - 110 * Math.sin(r), "acc"), f.dashed(100, 88, 220, 88),
            f.text(130, 82, f.$("ang") + "°", { size: 10, a: "start" }), f.text(106 + 110 * Math.cos(r), 84 - 110 * Math.sin(r), f.$("F") + " N", { cls: "mut", size: 10, a: "start" }));
          return s;
        },
        steps: {
          tr: ["İp kuvveti yatayla θ = {ang}° yapar: yatay bileşen F·cos θ, düşey bileşen F·sin θ.", "Yatay: {F} · cos {ang}° = {=F*if(ang==37,0.8,0.6)} N; düşey: {F} · sin {ang}° = {=F*if(ang==37,0.6,0.8)} N.", "İstenen bileşen: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} N."],
          en: ["The rope force makes θ = {ang}° with the horizontal: horizontal component F·cos θ, vertical component F·sin θ.", "Horizontal: {F} · cos {ang}° = {=F*if(ang==37,0.8,0.6)} N; vertical: {F} · sin {ang}° = {=F*if(ang==37,0.6,0.8)} N.", "Requested component: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} N."],
          de: ["Die Seilkraft bildet θ = {ang}° mit der Waagerechten: waagerechte Komponente F·cos θ, senkrechte F·sin θ.", "Waagerecht: {F} · cos {ang}° = {=F*if(ang==37,0.8,0.6)} N; senkrecht: {F} · sin {ang}° = {=F*if(ang==37,0.6,0.8)} N.", "Gesuchte Komponente: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} N."],
        },
      },
      { // 3: kalkıştan sonra yükselen uçak; yatay hız / yükselme hızı
        vars: { F: { values: [50, 75, 100, 150] }, ang: { values: [37, 53] }, ax: { values: [0, 1] } },
        unit: "m/s",
        text: withTrig(T(
          "Kalkıştan sonra bir uçak, yatayla {ang}° açı yapan doğrultuda {F} m/s sabit süratle doğrusal olarak yükseliyor. Uçağın {if:ax|yatay hız bileşeninin|yükselme (düşey) hız bileşeninin} büyüklüğü kaç m/s'dir?",
          "After take-off an aeroplane climbs in a straight line at a constant {F} m/s along a direction at {ang}° to the horizontal. What is the magnitude of its {if:ax|horizontal velocity component|rate of climb (vertical velocity component)}, in m/s?",
          "Nach dem Start steigt ein Flugzeug geradlinig mit konstant {F} m/s unter {ang}° zur Waagerechten. Wie groß ist seine {if:ax|waagerechte Geschwindigkeitskomponente|Steiggeschwindigkeit (senkrechte Komponente)} in m/s?")),
        steps: {
          tr: ["Hız vektörü yatayla {ang}° yapar: υ<sub>x</sub> = υ·cos {ang}°, υ<sub>y</sub> = υ·sin {ang}°.", "υ<sub>x</sub> = {F} · {=if(ang==37,0.8,0.6)} = {=F*if(ang==37,0.8,0.6)} m/s; υ<sub>y</sub> = {F} · {=if(ang==37,0.6,0.8)} = {=F*if(ang==37,0.6,0.8)} m/s.", "İstenen: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} m/s."],
          en: ["The velocity makes {ang}° with the horizontal: υ<sub>x</sub> = υ·cos {ang}°, υ<sub>y</sub> = υ·sin {ang}°.", "υ<sub>x</sub> = {F} · {=if(ang==37,0.8,0.6)} = {=F*if(ang==37,0.8,0.6)} m/s; υ<sub>y</sub> = {F} · {=if(ang==37,0.6,0.8)} = {=F*if(ang==37,0.6,0.8)} m/s.", "Requested: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} m/s."],
          de: ["Die Geschwindigkeit bildet {ang}° mit der Waagerechten: υ<sub>x</sub> = υ·cos {ang}°, υ<sub>y</sub> = υ·sin {ang}°.", "υ<sub>x</sub> = {F} · {=if(ang==37,0.8,0.6)} = {=F*if(ang==37,0.8,0.6)} m/s; υ<sub>y</sub> = {F} · {=if(ang==37,0.6,0.8)} = {=F*if(ang==37,0.6,0.8)} m/s.", "Gesucht: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} m/s."],
        },
      },
      { // 4: rampadaki kutunun ağırlığı; rampaya dik / paralel bileşen
        text: withTrig(T(
          "Eğim açısı {ang}° olan bir yükleme rampasının üzerinde ağırlığı {F} N olan bir koli duruyor. Kolinin ağırlığının {if:ax|rampa yüzeyine dik|rampa yüzeyine paralel} bileşeninin büyüklüğü kaç N'dir?",
          "A parcel of weight {F} N rests on a loading ramp inclined at {ang}°. What is the magnitude of the component of its weight {if:ax|perpendicular to|parallel to} the ramp surface, in N?",
          "Ein Paket mit der Gewichtskraft {F} N liegt auf einer Laderampe mit dem Neigungswinkel {ang}°. Wie groß ist die Komponente der Gewichtskraft {if:ax|senkrecht zur|parallel zur} Rampenfläche in N?")),
        figure: (v, f) => {
          const s = f.svg(260, 150), t = (v.ang * Math.PI) / 180, c = Math.cos(t), n = Math.sin(t), H = 150;
          const x0 = 40, y0 = 135, x2 = x0 + H * c, y2 = y0 - H * n, mx = x0 + 0.5 * H * c, my = y0 - 0.5 * H * n;
          s.add(f.poly([[x0, y0], [x2, y0], [x2, y2]], "thin"), f.poly([[mx, my], [mx + 26 * c, my - 26 * n], [mx + 26 * c - 22 * n, my - 26 * n - 22 * c], [mx - 22 * n, my - 22 * c]], "obj"),
            f.text(x0 + 34, y0 - 5, f.$("ang") + "°", { size: 10 }));
          return s;
        },
        steps: {
          tr: ["Ağırlık düşeydir; rampaya dik doğrultu ile düşey arasındaki açı da {ang}°'dir.", "Rampaya dik bileşen G·cos {ang}° = {=F*if(ang==37,0.8,0.6)} N; rampaya paralel bileşen G·sin {ang}° = {=F*if(ang==37,0.6,0.8)} N.", "İstenen: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} N. Kontrol: iki bileşenin karelerinin toplamı {=F*F} = G²."],
          en: ["The weight is vertical; the angle between the normal to the ramp and the vertical is also {ang}°.", "Perpendicular component W·cos {ang}° = {=F*if(ang==37,0.8,0.6)} N; parallel component W·sin {ang}° = {=F*if(ang==37,0.6,0.8)} N.", "Requested: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} N. Check: the squares of the components add up to {=F*F} = W²."],
          de: ["Die Gewichtskraft ist senkrecht; auch der Winkel zwischen der Normalen der Rampe und der Senkrechten ist {ang}°.", "Senkrechte Komponente G·cos {ang}° = {=F*if(ang==37,0.8,0.6)} N; parallele Komponente G·sin {ang}° = {=F*if(ang==37,0.6,0.8)} N.", "Gesucht: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} N. Kontrolle: Die Quadrate der Komponenten ergeben {=F*F} = G²."],
        },
      },
      { // 5: kuzeydoğuya giden patika; doğuya / kuzeye ilerleme
        vars: { F: { values: [100, 200, 250, 500, 1000] }, ang: { values: [37, 53] }, ax: { values: [0, 1] } },
        unit: "m",
        text: withTrig(T(
          "Bir yürüyüşçü, doğu doğrultusuyla {ang}° açı yapan ve kuzeydoğuya uzanan düz bir patikada {F} m yürüyor. Yürüyüşçü başladığı noktaya göre {if:ax|doğuya|kuzeye} doğru kaç m ilerlemiştir?",
          "A hiker walks {F} m along a straight path that runs north-east at {ang}° to the east direction. How far {if:ax|east|north} of the starting point has the hiker moved, in metres?",
          "Eine Wanderin geht {F} m auf einem geraden Pfad, der nach Nordosten unter {ang}° zur Ostrichtung verläuft. Wie viele Meter ist sie vom Startpunkt aus nach {if:ax|Osten|Norden} vorangekommen?")),
        steps: {
          tr: ["Yer değiştirme vektörü doğuyla {ang}° yapar: doğu bileşeni d·cos {ang}°, kuzey bileşeni d·sin {ang}°.", "Doğu: {F} · {=if(ang==37,0.8,0.6)} = {=F*if(ang==37,0.8,0.6)} m; kuzey: {F} · {=if(ang==37,0.6,0.8)} = {=F*if(ang==37,0.6,0.8)} m.", "İstenen: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} m."],
          en: ["The displacement makes {ang}° with east: east component d·cos {ang}°, north component d·sin {ang}°.", "East: {F} · {=if(ang==37,0.8,0.6)} = {=F*if(ang==37,0.8,0.6)} m; north: {F} · {=if(ang==37,0.6,0.8)} = {=F*if(ang==37,0.6,0.8)} m.", "Requested: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} m."],
          de: ["Die Verschiebung bildet {ang}° mit Osten: Ostkomponente d·cos {ang}°, Nordkomponente d·sin {ang}°.", "Osten: {F} · {=if(ang==37,0.8,0.6)} = {=F*if(ang==37,0.8,0.6)} m; Norden: {F} · {=if(ang==37,0.6,0.8)} = {=F*if(ang==37,0.6,0.8)} m.", "Gesucht: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} m."],
        },
      },
    ],
  });

  add({
    id: "fiz11-vektor-iki-ip-denge", topic: "vektor", grade: 11, level: 3,
    vars: { W: { values: [50, 100, 150, 200, 250, 300] }, ang: { values: [37, 53] }, T: "W * if(ang == 37, 0.6, 0.8)" },
    answer: "T", unit: "N",
    distractors: ["W * if(ang == 37, 0.8, 0.6)", "W / 2", "W", "W * if(ang == 37, 0.75, 4 / 3)"],
    text: withTrig(T(
      "Ağırlığı {W} N olan bir lamba, tavana bağlı iki iple asılı olarak dengede duruyor. İplerden biri yatayla 37°, diğeri 53° açı yapıyor; ipler birbirine diktir. Yatayla {ang}° açı yapan ipteki gerilme kuvveti kaç N olur?",
      "A lamp of weight {W} N hangs in equilibrium from two ropes attached to the ceiling. One rope makes 37° with the horizontal, the other 53°; the ropes are perpendicular to each other. What is the tension in N in the rope at {ang}° to the horizontal?",
      "Eine Lampe mit der Gewichtskraft {W} N hängt im Gleichgewicht an zwei an der Decke befestigten Seilen. Ein Seil bildet mit der Waagerechten 37°, das andere 53°; die Seile stehen senkrecht aufeinander. Wie groß ist die Seilkraft in N im Seil, das {ang}° mit der Waagerechten bildet?",
    )),
    // Kurgular: üç kuvvetle denge (iki destek kuvveti birbirine dik ya da biri yatay); hamak, eğik düzlemde iple tutulan araba, V oluktaki top, yatay çekilen saksı.
    scenarios: [
      {}, // 1: iki iple asılı lamba (ana şablon)
      { // 2: iki ağaca bağlı hamakta oturan çocuk
        text: withTrig(T(
          "İki ağaç arasına bağlanmış bir hamakta bir çocuk oturuyor; çocuk ve hamağın toplam ağırlığı {W} N'dir. Çocuk ortada oturmadığı için hamağın iki ucundaki halatlardan biri yatayla 37°, diğeri 53° açı yapıyor ve halatlar birbirine dik duruyor. Yatayla {ang}° açı yapan halattaki gerilme kuvveti kaç N'dir?",
          "A child sits in a hammock tied between two trees; the child and the hammock weigh {W} N together. Because the child is not in the middle, one end rope makes 37° with the horizontal and the other 53°, and the ropes are perpendicular to each other. What is the tension in the rope at {ang}° to the horizontal, in N?",
          "Ein Kind sitzt in einer zwischen zwei Bäumen gespannten Hängematte; Kind und Hängematte wiegen zusammen {W} N. Da das Kind nicht in der Mitte sitzt, bildet ein Endseil 37° und das andere 53° mit der Waagerechten, und die Seile stehen senkrecht aufeinander. Wie groß ist die Kraft im Seil, das {ang}° mit der Waagerechten bildet, in N?")),
        figure: (v, f) => {
          const s = f.svg(260, 130), px = 130, py = 96, L1 = 110, L2 = 82;
          const A = [px - L1 * 0.8, py - L1 * 0.6], B = [px + L2 * 0.6, py - L2 * 0.8];
          s.add(f.rect(A[0] - 8, A[1] - 10, 8, 138 - A[1], "obj"), f.rect(B[0], B[1] - 10, 8, 138 - B[1], "obj"), f.line(A[0], A[1], px, py), f.line(px, py, B[0], B[1]), f.rect(px - 12, py, 24, 16, "obj", 5),
            f.text(A[0] + 38, A[1] + 7, "37°", { size: 10 }), f.text(B[0] - 34, B[1] + 8, "53°", { size: 10 }));
          return s;
        },
        steps: {
          tr: ["Halatların birleştiği yerde denge: yatay bileşenler eşit, düşey bileşenlerin toplamı {W} N.", "T<sub>37</sub>·0,8 = T<sub>53</sub>·0,6 ve T<sub>37</sub>·0,6 + T<sub>53</sub>·0,8 = {W} → T<sub>37</sub> = 0,6 · {W} = {=0.6*W} N, T<sub>53</sub> = 0,8 · {W} = {=0.8*W} N.", "İstenen gerilme: {T} N (dik duran halat yükün büyük kısmını taşır)."],
          en: ["Equilibrium where the ropes meet: horizontal components equal, vertical components add up to {W} N.", "T<sub>37</sub>·0.8 = T<sub>53</sub>·0.6 and T<sub>37</sub>·0.6 + T<sub>53</sub>·0.8 = {W} → T<sub>37</sub> = 0.6 · {W} = {=0.6*W} N, T<sub>53</sub> = 0.8 · {W} = {=0.8*W} N.", "Requested tension: {T} N (the steeper rope carries more of the load)."],
          de: ["Gleichgewicht am Treffpunkt der Seile: waagerechte Komponenten gleich, senkrechte zusammen {W} N.", "T<sub>37</sub>·0,8 = T<sub>53</sub>·0,6 und T<sub>37</sub>·0,6 + T<sub>53</sub>·0,8 = {W} → T<sub>37</sub> = 0,6 · {W} = {=0.6*W} N, T<sub>53</sub> = 0,8 · {W} = {=0.8*W} N.", "Gesuchte Kraft: {T} N (das steilere Seil trägt mehr von der Last)."],
        },
      },
      { // 3: sürtünmesiz eğik düzlemde iple tutulan oyuncak araba
        text: withTrig(T(
          "Eğim açısı {ang}° olan sürtünmesiz bir eğik düzlemde ağırlığı {W} N olan bir oyuncak araba, düzleme paralel bir iple tepedeki bir kancaya bağlanarak durgun tutuluyor. İpteki gerilme kuvveti kaç N'dir?",
          "On a frictionless incline of {ang}° a toy car of weight {W} N is held at rest by a string parallel to the incline, tied to a hook at the top. What is the tension in the string, in N?",
          "Auf einer reibungsfreien schiefen Ebene mit dem Neigungswinkel {ang}° wird ein Spielzeugauto mit der Gewichtskraft {W} N von einer zur Ebene parallelen Schnur an einem Haken oben in Ruhe gehalten. Wie groß ist die Kraft in der Schnur in N?")),
        steps: {
          tr: ["Arabaya üç kuvvet etki eder: ağırlık, düzlemin tepkisi (düzleme dik) ve ip gerilmesi (düzleme paralel); tepki ile gerilme birbirine diktir.", "Düzleme paralel doğrultuda denge: T = G · sin {ang}°.", "T = {W} · {=if(ang==37,0.6,0.8)} = {T} N."],
          en: ["Three forces act on the car: weight, the normal force (perpendicular to the incline) and the tension (parallel to the incline); normal force and tension are perpendicular.", "Equilibrium along the incline: T = W · sin {ang}°.", "T = {W} · {=if(ang==37,0.6,0.8)} = {T} N."],
          de: ["Auf das Auto wirken drei Kräfte: Gewichtskraft, Normalkraft (senkrecht zur Ebene) und Schnurkraft (parallel zur Ebene); Normal- und Schnurkraft stehen senkrecht aufeinander.", "Gleichgewicht längs der Ebene: T = G · sin {ang}°.", "T = {W} · {=if(ang==37,0.6,0.8)} = {T} N."],
        },
      },
      { // 4: birbirine dik iki eğik duvar arasındaki (V oluk) top; tepki kuvveti
        answer: "W * if(ang == 37, 0.8, 0.6)",
        distractors: ["W * if(ang == 37, 0.6, 0.8)", "W / 2", "W", "W * if(ang == 37, 0.75, 4 / 3)"],
        text: withTrig(T(
          "Ağırlığı {W} N olan bir bilye, birbirine dik iki sürtünmesiz eğik yüzeyin oluşturduğu V biçimli bir oluğun içinde duruyor. Yüzeylerden biri yatayla 37°, diğeri 53° açı yapıyor. Yatayla {ang}° açı yapan yüzeyin bilyeye uyguladığı tepki kuvveti kaç N'dir?",
          "A ball of weight {W} N rests in a V-shaped groove formed by two smooth inclined surfaces perpendicular to each other. One surface makes 37° with the horizontal, the other 53°. What is the normal force, in N, that the surface at {ang}° to the horizontal exerts on the ball?",
          "Eine Kugel mit der Gewichtskraft {W} N liegt in einer V-förmigen Rinne aus zwei glatten, zueinander senkrechten schrägen Flächen. Eine Fläche bildet 37° mit der Waagerechten, die andere 53°. Wie groß ist die Normalkraft in N, die die Fläche unter {ang}° auf die Kugel ausübt?")),
        figure: (v, f) => {
          const s = f.svg(240, 130), O = [110, 115];
          s.add(f.line(O[0], O[1], O[0] - 100 * 0.8, O[1] - 100 * 0.6, "ln thick"), f.line(O[0], O[1], O[0] + 100 * 0.6, O[1] - 100 * 0.8, "ln thick"), f.circle(O[0] - 3, O[1] - 18, 13),
            f.text(O[0] - 66, O[1] - 32, "37°", { size: 10 }), f.text(O[0] + 52, O[1] - 46, "53°", { size: 10 }));
          return s;
        },
        steps: {
          tr: ["Tepki kuvvetleri yüzeylere diktir; yatayla α açısı yapan yüzeyin tepkisi düşeyle α açısı yapar. İki tepki birbirine diktir.", "Yatay: N<sub>37</sub>·sin 37° = N<sub>53</sub>·sin 53°; düşey: N<sub>37</sub>·cos 37° + N<sub>53</sub>·cos 53° = {W}. Çözüm: N<sub>37</sub> = 0,8 · {W} = {=0.8*W} N, N<sub>53</sub> = 0,6 · {W} = {=0.6*W} N.", "İstenen tepki: {=W*if(ang==37,0.8,0.6)} N (daha yatık yüzey daha büyük tepki uygular)."],
          en: ["The normal forces are perpendicular to the surfaces; the normal of a surface at α to the horizontal makes α with the vertical. The two normal forces are perpendicular.", "Horizontal: N<sub>37</sub>·sin 37° = N<sub>53</sub>·sin 53°; vertical: N<sub>37</sub>·cos 37° + N<sub>53</sub>·cos 53° = {W}. Solution: N<sub>37</sub> = 0.8 · {W} = {=0.8*W} N, N<sub>53</sub> = 0.6 · {W} = {=0.6*W} N.", "Requested normal force: {=W*if(ang==37,0.8,0.6)} N (the flatter surface pushes harder)."],
          de: ["Die Normalkräfte stehen senkrecht auf den Flächen; die Normale einer Fläche unter α zur Waagerechten bildet α mit der Senkrechten. Beide Normalkräfte stehen senkrecht aufeinander.", "Waagerecht: N<sub>37</sub>·sin 37° = N<sub>53</sub>·sin 53°; senkrecht: N<sub>37</sub>·cos 37° + N<sub>53</sub>·cos 53° = {W}. Lösung: N<sub>37</sub> = 0,8 · {W} = {=0.8*W} N, N<sub>53</sub> = 0,6 · {W} = {=0.6*W} N.", "Gesuchte Normalkraft: {=W*if(ang==37,0.8,0.6)} N (die flachere Fläche drückt stärker)."],
        },
      },
      { // 5: yatay kuvvetle yana çekilen asılı saksı
        vars: { W: { values: [60, 120, 150, 240, 300] }, ang: { values: [37, 53] }, T: "W * if(ang == 37, 0.75, 4 / 3)" },
        decimals: 1,
        distractors: ["W * if(ang == 37, 0.6, 0.8)", "W * if(ang == 37, 0.8, 0.6)", "W", "W * if(ang == 37, 1.25, 5 / 3)"],
        text: withTrig(T(
          "Ağırlığı {W} N olan bir saksı, tavana bağlı bir ipin ucunda asılıdır. Saksı yatay bir F kuvvetiyle yana doğru çekildiğinde ip düşeyle {ang}° açı yaparak dengede kalıyor. F kuvvetinin büyüklüğü kaç N'dir?",
          "A flowerpot of weight {W} N hangs from a rope tied to the ceiling. When the pot is pulled sideways by a horizontal force F, it stays in equilibrium with the rope at {ang}° to the vertical. What is the magnitude of F, in N?",
          "Ein Blumentopf mit der Gewichtskraft {W} N hängt an einem an der Decke befestigten Seil. Wird er mit einer waagerechten Kraft F zur Seite gezogen, bleibt er im Gleichgewicht, wenn das Seil {ang}° mit der Senkrechten bildet. Wie groß ist F in N?")),
        steps: {
          tr: ["İp gerilmesi T düşeyle {ang}° yapar: düşey bileşeni ağırlığı, yatay bileşeni F'yi dengeler.", "T·cos {ang}° = {W} ve T·sin {ang}° = F → F = {W} · tan {ang}° = {W} · {=if(ang==37,0.75,4/3):2}.", "F = {T:1} N."],
          en: ["The tension T makes {ang}° with the vertical: its vertical component balances the weight, its horizontal component balances F.", "T·cos {ang}° = {W} and T·sin {ang}° = F → F = {W} · tan {ang}° = {W} · {=if(ang==37,0.75,4/3):2}.", "F = {T:1} N."],
          de: ["Die Seilkraft T bildet {ang}° mit der Senkrechten: Ihre senkrechte Komponente gleicht die Gewichtskraft aus, ihre waagerechte F.", "T·cos {ang}° = {W} und T·sin {ang}° = F → F = {W} · tan {ang}° = {W} · {=if(ang==37,0.75,4/3):2}.", "F = {T:1} N."],
        },
      },
    ],
  });

  add({
    id: "fiz9-vektor-fark", topic: "vektor", grade: 9, level: 2,
    vars: {
      s: { min: 1, max: 6 }, kk: { values: [1, 2] },
      a: "kk * pick(s, 5, 3, 7, 3, 6, 8)", b: "kk * pick(s, 8, 5, 8, 8, 8, 15)",
      th: "pick(s, 60, 120, 120, 60, 90, 90)", D: "kk * pick(s, 7, 7, 13, 7, 10, 17)",
    },
    answer: "D", unit: UNIT,
    distractors: ["sqrt(a * a + b * b + 2 * a * b * cos(th))", "abs(a - b)", "a + b", "b - a / 2"],
    text: T(
      "Aralarındaki açı {th}° olan A ve B vektörlerinin büyüklükleri |A| = {a} birim ve |B| = {b} birimdir. A − B vektörünün büyüklüğü kaç birimdir? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
      "Vectors A and B have magnitudes |A| = {a} units and |B| = {b} units, and the angle between them is {th}°. What is the magnitude of A − B in units? (cos 60° = 0.5; cos 90° = 0; cos 120° = −0.5)",
      "Die Vektoren A und B haben die Beträge |A| = {a} Einheiten und |B| = {b} Einheiten und schließen den Winkel {th}° ein. Wie groß ist der Betrag von A − B in Einheiten? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
    ),
    // Kurgular: iki vektörün farkı (|A − B|²= a² + b² − 2ab·cos θ); viraj sonrası hız değişimi, iki geminin bağıl hızı, iki yürüyüşçü arası uzaklık, eklenmesi gereken kuvvet.
    scenarios: [
      {}, // 1: soyut A − B (ana şablon)
      { // 2: virajı dönen aracın hız değişimi
        unit: "m/s",
        text: T(
          "Bir araç {a} m/s süratle giderken bir virajı dönüyor ve virajdan {b} m/s süratle, ilk hareket yönüyle {th}° açı yapan doğrultuda çıkıyor. Aracın hız değişiminin (Δυ = υ<sub>son</sub> − υ<sub>ilk</sub>) büyüklüğü kaç m/s'dir? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
          "A car travelling at {a} m/s goes round a bend and leaves it at {b} m/s in a direction at {th}° to its original direction of motion. What is the magnitude of the car's change in velocity (Δυ = υ<sub>final</sub> − υ<sub>initial</sub>), in m/s? (cos 60° = 0.5; cos 90° = 0; cos 120° = −0.5)",
          "Ein Auto fährt mit {a} m/s in eine Kurve und verlässt sie mit {b} m/s in einer Richtung, die {th}° mit der ursprünglichen Fahrtrichtung bildet. Wie groß ist der Betrag der Geschwindigkeitsänderung (Δυ = υ<sub>End</sub> − υ<sub>Anfang</sub>) in m/s? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)"),
        steps: {
          tr: ["Δυ = υ<sub>son</sub> − υ<sub>ilk</sub>: ilk hız ters çevrilip son hızla toplanır.", "|Δυ|² = {b}² + {a}² − 2 · {a} · {b} · cos {th}° = {=a*a+b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|Δυ| = {D} m/s. (Süratler farkı {=abs(b-a)} m/s değildir; yön de değişmiştir.)"],
          en: ["Δυ = υ<sub>final</sub> − υ<sub>initial</sub>: reverse the initial velocity and add it to the final one.", "|Δυ|² = {b}² + {a}² − 2 · {a} · {b} · cos {th}° = {=a*a+b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|Δυ| = {D} m/s. (It is not the difference of the speeds, {=abs(b-a)} m/s; the direction changed too.)"],
          de: ["Δυ = υ<sub>End</sub> − υ<sub>Anfang</sub>: Anfangsgeschwindigkeit umkehren und zur Endgeschwindigkeit addieren.", "|Δυ|² = {b}² + {a}² − 2 · {a} · {b} · cos {th}° = {=a*a+b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|Δυ| = {D} m/s. (Nicht die Differenz der Beträge, {=abs(b-a)} m/s; auch die Richtung ändert sich.)"],
        },
      },
      { // 3: limandan ayrılan iki gemi; bağıl hız
        unit: "km/h",
        text: T(
          "K ve L gemileri aynı limandan aynı anda ayrılıyor. K gemisi {a} km/h, L gemisi {b} km/h sabit süratle gidiyor ve hareket doğrultuları arasındaki açı {th}°'dir. L gemisinin K gemisine göre hızının büyüklüğü kaç km/h'tir? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
          "Ships K and L leave the same port at the same time. K sails at a constant {a} km/h and L at {b} km/h, and the angle between their directions of motion is {th}°. What is the magnitude of L's velocity relative to K, in km/h? (cos 60° = 0.5; cos 90° = 0; cos 120° = −0.5)",
          "Die Schiffe K und L verlassen gleichzeitig denselben Hafen. K fährt mit konstant {a} km/h, L mit {b} km/h; der Winkel zwischen ihren Fahrtrichtungen beträgt {th}°. Wie groß ist die Geschwindigkeit von L relativ zu K in km/h? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)"),
        figure: (v, f) => {
          const s = f.svg(240, 150), r = (v.th * Math.PI) / 180, k = 100 / Math.max(v.a, v.b), O = [v.th > 90 ? 120 : 40, 130];
          s.add(f.dot(O[0], O[1], 3), f.arrow(O[0], O[1], O[0] + v.a * k, O[1], "acc"), f.arrow(O[0], O[1], O[0] + v.b * k * Math.cos(r), O[1] - v.b * k * Math.sin(r), "acc"),
            f.text(O[0] + v.a * k + 4, O[1] - 4, "K", { cls: "b", a: "start" }), f.text(O[0] + v.b * k * Math.cos(r) + 6, O[1] - v.b * k * Math.sin(r), "L", { cls: "b", a: "start" }), f.text(O[0] + 22, O[1] - 8, f.$("th") + "°", { size: 10, a: "start" }));
          return s;
        },
        steps: {
          tr: ["L'nin K'ye göre hızı: υ<sub>LK</sub> = υ<sub>L</sub> − υ<sub>K</sub> (vektörel fark).", "|υ<sub>LK</sub>|² = {b}² + {a}² − 2 · {a} · {b} · cos {th}° = {=a*a+b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|υ<sub>LK</sub>| = {D} km/h."],
          en: ["Velocity of L relative to K: υ<sub>LK</sub> = υ<sub>L</sub> − υ<sub>K</sub> (vector difference).", "|υ<sub>LK</sub>|² = {b}² + {a}² − 2 · {a} · {b} · cos {th}° = {=a*a+b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|υ<sub>LK</sub>| = {D} km/h."],
          de: ["Geschwindigkeit von L relativ zu K: υ<sub>LK</sub> = υ<sub>L</sub> − υ<sub>K</sub> (Vektordifferenz).", "|υ<sub>LK</sub>|² = {b}² + {a}² − 2 · {a} · {b} · cos {th}° = {=a*a+b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|υ<sub>LK</sub>| = {D} km/h."],
        },
      },
      { // 4: aynı noktadan farklı yönlere yürüyen iki arkadaş; aradaki uzaklık
        vars: {
          s: { min: 1, max: 6 }, kk: { values: [10, 20] },
          a: "kk * pick(s, 5, 3, 7, 3, 6, 8)", b: "kk * pick(s, 8, 5, 8, 8, 8, 15)",
          th: "pick(s, 60, 120, 120, 60, 90, 90)", D: "kk * pick(s, 7, 7, 13, 7, 10, 17)",
        },
        unit: "m",
        text: T(
          "Bir parkta aynı noktadan yürümeye başlayan Ece ve Can, iki düz yol boyunca yürüyor. Ece {a} m, Can {b} m yürüdüğünde duruyorlar; yürüdükleri doğrultular arasındaki açı {th}°'dir. Bu anda Ece ile Can arasındaki uzaklık kaç m'dir? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
          "In a park, Ece and Can start walking from the same point along two straight paths. They stop when Ece has walked {a} m and Can {b} m; the angle between their directions is {th}°. How far apart are Ece and Can now, in metres? (cos 60° = 0.5; cos 90° = 0; cos 120° = −0.5)",
          "In einem Park gehen Ece und Can vom selben Punkt aus auf zwei geraden Wegen los. Sie bleiben stehen, als Ece {a} m und Can {b} m gegangen ist; der Winkel zwischen ihren Richtungen beträgt {th}°. Wie viele Meter sind Ece und Can jetzt voneinander entfernt? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)"),
        steps: {
          tr: ["Konum vektörleri r<sub>E</sub> ({a} m) ve r<sub>C</sub> ({b} m); aradaki uzaklık |r<sub>C</sub> − r<sub>E</sub>|'dir.", "d² = {a}² + {b}² − 2 · {a} · {b} · cos {th}° = {=a*a+b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "d = {D} m."],
          en: ["Position vectors r<sub>E</sub> ({a} m) and r<sub>C</sub> ({b} m); the distance between them is |r<sub>C</sub> − r<sub>E</sub>|.", "d² = {a}² + {b}² − 2 · {a} · {b} · cos {th}° = {=a*a+b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "d = {D} m."],
          de: ["Ortsvektoren r<sub>E</sub> ({a} m) und r<sub>C</sub> ({b} m); der Abstand ist |r<sub>C</sub> − r<sub>E</sub>|.", "d² = {a}² + {b}² − 2 · {a} · {b} · cos {th}° = {=a*a+b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "d = {D} m."],
        },
      },
      { // 5: bileşkeyi istenen değere getirmek için eklenecek kuvvet
        unit: "N",
        text: T(
          "Bir halkaya {a} N büyüklüğünde F<sub>1</sub> kuvveti uygulanıyor. Halkaya ikinci bir F<sub>2</sub> kuvveti eklenerek bileşke kuvvetin, F<sub>1</sub> ile {th}° açı yapan ve büyüklüğü {b} N olan bir kuvvet olması isteniyor. F<sub>2</sub> kuvvetinin büyüklüğü kaç N olmalıdır? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
          "A force F<sub>1</sub> of {a} N acts on a ring. A second force F<sub>2</sub> is to be added so that the resultant has a magnitude of {b} N and makes {th}° with F<sub>1</sub>. What must the magnitude of F<sub>2</sub> be, in N? (cos 60° = 0.5; cos 90° = 0; cos 120° = −0.5)",
          "Auf einen Ring wirkt die Kraft F<sub>1</sub> = {a} N. Eine zweite Kraft F<sub>2</sub> soll so hinzukommen, dass die Resultierende den Betrag {b} N hat und {th}° mit F<sub>1</sub> bildet. Wie groß muss F<sub>2</sub> in N sein? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)"),
        steps: {
          tr: ["F<sub>1</sub> + F<sub>2</sub> = R olduğundan F<sub>2</sub> = R − F<sub>1</sub> (vektörel fark).", "|F<sub>2</sub>|² = {b}² + {a}² − 2 · {a} · {b} · cos {th}° = {=a*a+b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|F<sub>2</sub>| = {D} N."],
          en: ["Since F<sub>1</sub> + F<sub>2</sub> = R, F<sub>2</sub> = R − F<sub>1</sub> (vector difference).", "|F<sub>2</sub>|² = {b}² + {a}² − 2 · {a} · {b} · cos {th}° = {=a*a+b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|F<sub>2</sub>| = {D} N."],
          de: ["Aus F<sub>1</sub> + F<sub>2</sub> = R folgt F<sub>2</sub> = R − F<sub>1</sub> (Vektordifferenz).", "|F<sub>2</sub>|² = {b}² + {a}² − 2 · {a} · {b} · cos {th}° = {=a*a+b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|F<sub>2</sub>| = {D} N."],
        },
      },
    ],
  });

  add({
    id: "fiz9-vektor-bileske-siralama", topic: "vektor", grade: 9, level: 2,
    vars: { a: { values: [3, 4, 5, 6] }, tK: { values: [0, 60, 90, 120] }, tL: { values: [0, 60, 90, 120] }, tM: { values: [0, 60, 90, 120] } },
    where: "tK != tL && tL != tM && tK != tM",
    items: { K: "sqrt(2 + 2 * cos(tK))", L: "sqrt(2 + 2 * cos(tL))", M: "sqrt(2 + 2 * cos(tM))" },
    symbol: "R",
    text: T(
      "K, L ve M durumlarının her birinde büyüklüğü {a} N olan iki kuvvet aynı noktaya uygulanıyor. Kuvvetler arasındaki açı K durumunda {tK}°, L durumunda {tL}° ve M durumunda {tM}° olduğuna göre bileşke kuvvetlerin büyüklükleri R<sub>K</sub>, R<sub>L</sub> ve R<sub>M</sub> arasındaki ilişki nedir?",
      "In each of the cases K, L and M, two forces of {a} N act on the same point. The angle between the forces is {tK}° in K, {tL}° in L and {tM}° in M. How are the magnitudes of the resultants R<sub>K</sub>, R<sub>L</sub> and R<sub>M</sub> related?",
      "In den Fällen K, L und M greifen jeweils zwei Kräfte von {a} N im selben Punkt an. Der Winkel zwischen ihnen beträgt in K {tK}°, in L {tL}° und in M {tM}°. Wie verhalten sich die Beträge der Resultierenden R<sub>K</sub>, R<sub>L</sub> und R<sub>M</sub>?",
    ),
    // Kurgular: eşit büyüklükte iki vektörün açıya bağlılığı; asılı tabloda ip gerilmesi (ters sıra), robotun dönüşlü yolu, yön değiştiren patencinin hız değişimi, römorkörlerle çekilen gemilerin ivmesi.
    scenarios: [
      {}, // 1: iki eşit kuvvetin bileşkesi (ana şablon)
      { // 2: iki iple tek noktadan asılı tablolar; ip gerilmesi
        vars: { a: { values: [20, 40, 60, 80] }, tK: { values: [0, 60, 90, 120] }, tL: { values: [0, 60, 90, 120] }, tM: { values: [0, 60, 90, 120] } },
        items: { K: "1 / sqrt(2 + 2 * cos(tK))", L: "1 / sqrt(2 + 2 * cos(tL))", M: "1 / sqrt(2 + 2 * cos(tM))" },
        symbol: "T",
        text: T(
          "Ağırlığı {a} N olan özdeş K, L ve M tabloları, her biri eşit uzunlukta iki iple simetrik olarak asılıdır. İki ip arasındaki açı K'de {tK}°, L'de {tL}° ve M'de {tM}°'dir. Bir ipteki gerilme kuvvetleri T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir?",
          "Identical pictures K, L and M, each of weight {a} N, are each hung symmetrically from two ropes of equal length. The angle between the two ropes is {tK}° for K, {tL}° for L and {tM}° for M. How are the tensions in one rope, T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub>, related?",
          "Die gleichen Bilder K, L und M mit je {a} N Gewichtskraft hängen jeweils symmetrisch an zwei gleich langen Seilen. Der Winkel zwischen den Seilen beträgt bei K {tK}°, bei L {tL}° und bei M {tM}°. Wie verhalten sich die Seilkräfte T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub> in einem Seil?"),
        steps: {
          tr: ["İki ip gerilmesinin bileşkesi ağırlığa eşittir: T·√(2 + 2·cos θ) = G → T = G / √(2 + 2·cos θ).", "Açı büyüdükçe √(2 + 2·cos θ) küçülür, gerilme büyür: θ = 0° → G/2, 60° → G/√3, 90° → G/√2, 120° → G.", "Açısı en büyük olan durumda gerilme en büyüktür; sıralama açıların sıralamasıyla aynıdır."],
          en: ["The resultant of the two tensions equals the weight: T·√(2 + 2·cos θ) = W → T = W / √(2 + 2·cos θ).", "As the angle grows, √(2 + 2·cos θ) shrinks and the tension grows: θ = 0° → W/2, 60° → W/√3, 90° → W/√2, 120° → W.", "The largest angle gives the largest tension; the order follows the order of the angles."],
          de: ["Die Resultierende der beiden Seilkräfte ist gleich der Gewichtskraft: T·√(2 + 2·cos θ) = G → T = G / √(2 + 2·cos θ).", "Mit wachsendem Winkel wird √(2 + 2·cos θ) kleiner und T größer: θ = 0° → G/2, 60° → G/√3, 90° → G/√2, 120° → G.", "Der größte Winkel liefert die größte Seilkraft; die Reihenfolge folgt den Winkeln."],
        },
      },
      { // 3: iki kez eşit yol alan robot; dönüş açısına göre başlangıca uzaklık
        symbol: "d",
        text: T(
          "Bir oyuncak robot K, L ve M denemelerinin her birinde düz bir zeminde önce {a} m ilerliyor, sonra yerinde sola dönüp yine {a} m ilerliyor. Robotun dönüş açısı K'de {tK}°, L'de {tL}° ve M'de {tM}°'dir. Robotun son konumunun başlangıç noktasına uzaklıkları d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir?",
          "In each of the trials K, L and M a toy robot on a flat floor first moves {a} m, then turns left on the spot and moves {a} m again. The turning angle is {tK}° in K, {tL}° in L and {tM}° in M. How are the distances of its final position from the start, d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub>, related?",
          "In jedem der Versuche K, L und M fährt ein Spielzeugroboter auf ebenem Boden zuerst {a} m, dreht sich dann auf der Stelle nach links und fährt wieder {a} m. Der Drehwinkel beträgt in K {tK}°, in L {tL}° und in M {tM}°. Wie verhalten sich die Abstände der Endlage vom Start, d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub>?"),
        steps: {
          tr: ["Dönüş açısı, iki yer değiştirme vektörü arasındaki açıdır: d = √({a}² + {a}² + 2·{a}²·cos θ) = {a}·√(2 + 2·cos θ).", "θ = 0° → 2·{a}, 60° → {a}√3, 90° → {a}√2, 120° → {a}.", "Dönüş açısı küçüldükçe uzaklık büyür; sıralama açıların sıralamasının tersidir."],
          en: ["The turning angle is the angle between the two displacement vectors: d = √({a}² + {a}² + 2·{a}²·cos θ) = {a}·√(2 + 2·cos θ).", "θ = 0° → 2·{a}, 60° → {a}√3, 90° → {a}√2, 120° → {a}.", "The smaller the turn, the larger the distance; the order is the reverse of the order of the angles."],
          de: ["Der Drehwinkel ist der Winkel zwischen den beiden Verschiebungen: d = √({a}² + {a}² + 2·{a}²·cos θ) = {a}·√(2 + 2·cos θ).", "θ = 0° → 2·{a}, 60° → {a}√3, 90° → {a}√2, 120° → {a}.", "Je kleiner die Drehung, desto größer der Abstand; die Reihenfolge ist die Umkehrung der Winkelreihenfolge."],
        },
      },
      { // 4: süratini koruyup yön değiştiren patenci; hız değişimi
        vars: { a: { values: [4, 5, 6, 8] }, tK: { values: [60, 90, 120, 180] }, tL: { values: [60, 90, 120, 180] }, tM: { values: [60, 90, 120, 180] } },
        items: { K: "sqrt(2 - 2 * cos(tK))", L: "sqrt(2 - 2 * cos(tL))", M: "sqrt(2 - 2 * cos(tM))" },
        symbol: "Δυ",
        text: T(
          "Buz pistindeki K, L ve M patencileri {a} m/s süratle kayarken süratlerini değiştirmeden hareket yönlerini değiştiriyor. Yön değişimi K'de {tK}°, L'de {tL}° ve M'de {tM}°'dir. Patencilerin hız değişimlerinin büyüklükleri Δυ<sub>K</sub>, Δυ<sub>L</sub> ve Δυ<sub>M</sub> arasındaki ilişki nedir?",
          "Skaters K, L and M glide on the ice at {a} m/s and change their direction of motion without changing their speed. The change of direction is {tK}° for K, {tL}° for L and {tM}° for M. How are the magnitudes of their changes in velocity, Δυ<sub>K</sub>, Δυ<sub>L</sub> and Δυ<sub>M</sub>, related?",
          "Die Eisläufer K, L und M gleiten mit {a} m/s und ändern ihre Bewegungsrichtung, ohne die Geschwindigkeit zu ändern. Die Richtungsänderung beträgt bei K {tK}°, bei L {tL}° und bei M {tM}°. Wie verhalten sich die Beträge der Geschwindigkeitsänderungen Δυ<sub>K</sub>, Δυ<sub>L</sub> und Δυ<sub>M</sub>?"),
        steps: {
          tr: ["Δυ = υ<sub>son</sub> − υ<sub>ilk</sub>; iki hız eşit büyüklükte ve aralarında θ açısı var: |Δυ| = υ·√(2 − 2·cos θ).", "θ = 60° → υ, 90° → υ√2, 120° → υ√3, 180° → 2υ.", "Yön değişimi büyüdükçe hız değişimi büyür (sürat aynı kalsa da); sıralama açıların sıralamasıyla aynıdır."],
          en: ["Δυ = υ<sub>final</sub> − υ<sub>initial</sub>; both velocities have the same magnitude with angle θ between them: |Δυ| = υ·√(2 − 2·cos θ).", "θ = 60° → υ, 90° → υ√2, 120° → υ√3, 180° → 2υ.", "The larger the change of direction, the larger the change in velocity (even at constant speed); the order follows the angles."],
          de: ["Δυ = υ<sub>End</sub> − υ<sub>Anfang</sub>; beide Geschwindigkeiten sind gleich groß und schließen θ ein: |Δυ| = υ·√(2 − 2·cos θ).", "θ = 60° → υ, 90° → υ√2, 120° → υ√3, 180° → 2υ.", "Je größer die Richtungsänderung, desto größer die Geschwindigkeitsänderung (auch bei gleichem Betrag); die Reihenfolge folgt den Winkeln."],
        },
      },
      { // 5: iki özdeş römorkörle çekilen özdeş mavnalar; ivme
        symbol: "a",
        text: T(
          "Durgun sudaki özdeş K, L ve M mavnalarının her biri, ikişer özdeş römorkör tarafından halatlarla çekiliyor; her halattaki kuvvet {a} kN'dir. Halatlar arasındaki açı K'de {tK}°, L'de {tL}° ve M'de {tM}°'dir. Suyun direnci önemsiz olduğuna göre mavnaların ivmelerinin büyüklükleri a<sub>K</sub>, a<sub>L</sub> ve a<sub>M</sub> arasındaki ilişki nedir?",
          "Identical barges K, L and M in still water are each pulled by two identical tugboats with ropes; the force in each rope is {a} kN. The angle between the ropes is {tK}° for K, {tL}° for L and {tM}° for M. Ignoring water resistance, how are the magnitudes of the barges' accelerations a<sub>K</sub>, a<sub>L</sub> and a<sub>M</sub> related?",
          "Die gleichen Lastkähne K, L und M in ruhigem Wasser werden jeweils von zwei gleichen Schleppern an Trossen gezogen; jede Trosse zieht mit {a} kN. Der Winkel zwischen den Trossen beträgt bei K {tK}°, bei L {tL}° und bei M {tM}°. Wie verhalten sich bei vernachlässigbarem Wasserwiderstand die Beschleunigungsbeträge a<sub>K</sub>, a<sub>L</sub> und a<sub>M</sub>?"),
        steps: {
          tr: ["Kütleler eşit olduğundan ivme bileşke kuvvetle orantılıdır: a = R / m.", "R = F·√(2 + 2·cos θ): θ = 0° → 2F, 60° → F√3, 90° → F√2, 120° → F.", "Halatlar arasındaki açısı en küçük olan mavna en büyük ivmeyi alır; sıralama açıların sıralamasının tersidir."],
          en: ["The masses are equal, so the acceleration is proportional to the resultant force: a = R / m.", "R = F·√(2 + 2·cos θ): θ = 0° → 2F, 60° → F√3, 90° → F√2, 120° → F.", "The barge with the smallest angle between the ropes accelerates most; the order is the reverse of the order of the angles."],
          de: ["Die Massen sind gleich, also ist die Beschleunigung proportional zur Resultierenden: a = R / m.", "R = F·√(2 + 2·cos θ): θ = 0° → 2F, 60° → F√3, 90° → F√2, 120° → F.", "Der Kahn mit dem kleinsten Winkel zwischen den Trossen beschleunigt am stärksten; die Reihenfolge ist die Umkehrung der Winkelreihenfolge."],
        },
      },
    ],
  });

  QB.solve({
    "fiz12-bhh-max-ivme": {
      tr: ["Açısal frekans: ω = 2π / T = 2 · 3 / {T} = {w:2} rad/s.", "Geri çağırıcı ivme uzanımla orantılıdır (a = −ω²·x); en büyük değerini uç noktada (x = A) alır: a<sub>maks</sub> = ω²·A.", "a<sub>maks</sub> = {w:2}² · {A} = {a:2} m/s². (ω·A = {=w*A:2} m/s ise en büyük sürattir; ikisi karıştırılmamalı.)"],
      en: ["Angular frequency: ω = 2π / T = 2 · 3 / {T} = {w:2} rad/s.", "The restoring acceleration is proportional to the displacement (a = −ω²·x); it is largest at the turning point (x = A): a<sub>max</sub> = ω²·A.", "a<sub>max</sub> = {w:2}² · {A} = {a:2} m/s². (ω·A = {=w*A:2} m/s is the maximum speed; do not mix them up.)"],
      de: ["Kreisfrequenz: ω = 2π / T = 2 · 3 / {T} = {w:2} rad/s.", "Die rücktreibende Beschleunigung ist proportional zur Auslenkung (a = −ω²·x); sie ist im Umkehrpunkt (x = A) am größten: a<sub>max</sub> = ω²·A.", "a<sub>max</sub> = {w:2}² · {A} = {a:2} m/s². (ω·A = {=w*A:2} m/s ist die größte Geschwindigkeit; nicht verwechseln.)"],
    },
    "fiz12-sarkac-gezegen": {
      tr: ["Basit sarkacın periyodu T = 2π·√(L / g); periyot √g ile ters orantılıdır, kütleye ve küçük açılarda genliğe bağlı değildir.", "T' / T = √(g / g') = √(1 / {k}).", "T' = {T} / √{k} = {T2:2} s. (Çekim ivmesi büyürse sarkaç hızlanır, periyot küçülür.)"],
      en: ["The period of a simple pendulum is T = 2π·√(L / g); it is inversely proportional to √g and does not depend on the mass or (for small angles) the amplitude.", "T' / T = √(g / g') = √(1 / {k}).", "T' = {T} / √{k} = {T2:2} s. (Stronger gravity makes the pendulum swing faster, so the period gets shorter.)"],
      de: ["Die Periodendauer eines Fadenpendels ist T = 2π·√(L / g); sie ist umgekehrt proportional zu √g und hängt nicht von der Masse und (bei kleinen Winkeln) nicht von der Amplitude ab.", "T' / T = √(g / g') = √(1 / {k}).", "T' = {T} / √{k} = {T2:2} s. (Größere Fallbeschleunigung → schnellere Schwingung, kürzere Periodendauer.)"],
    },
    "fiz12-bhh-yay-baglama": {
      tr: ["{if:par|Paralel bağlı yaylarda yay sabitleri toplanır: k<sub>eş</sub> = {n} · {k} = {=n*k} N/m.|Seri bağlı yaylarda 1/k<sub>eş</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> + … olur; özdeş yaylar için k<sub>eş</sub> = {k} / {n} = {=k/n:2} N/m.}", "Yay–kütle sisteminin periyodu: T = 2π·√(m / k<sub>eş</sub>); çekim ivmesine bağlı değildir.", "T = 2 · 3 · √({m} / {=if(par, n*k, k/n):2}) = {Te:2} s."],
      en: ["{if:par|For springs in parallel the spring constants add: k<sub>eq</sub> = {n} · {k} = {=n*k} N/m.|For springs in series 1/k<sub>eq</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> + …; for identical springs k<sub>eq</sub> = {k} / {n} = {=k/n:2} N/m.}", "Period of a mass–spring system: T = 2π·√(m / k<sub>eq</sub>); it does not depend on gravity.", "T = 2 · 3 · √({m} / {=if(par, n*k, k/n):2}) = {Te:2} s."],
      de: ["{if:par|Bei Parallelschaltung addieren sich die Federkonstanten: k<sub>ges</sub> = {n} · {k} = {=n*k} N/m.|Bei Reihenschaltung gilt 1/k<sub>ges</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> + …; für gleiche Federn k<sub>ges</sub> = {k} / {n} = {=k/n:2} N/m.}", "Periodendauer des Federpendels: T = 2π·√(m / k<sub>ges</sub>); sie hängt nicht von g ab.", "T = 2 · 3 · √({m} / {=if(par, n*k, k/n):2}) = {Te:2} s."],
    },
    "fiz12-bhh-yargi": {
      tr: ["Basit harmonik harekette ivme uzanımla orantılıdır (a = −ω²·x), sürat ise denge konumunda en büyük, uç noktalarda sıfırdır.", "I. yargı: Sürat denge konumunda en büyüktür → {if:s1|doğru|yanlış}. II. yargı: İvmenin büyüklüğü uzanımın en büyük olduğu uç noktalarda en büyüktür → {if:s2|doğru|yanlış}.", "III. yargı: Periyot T = 2π·√(m / k) genliğe bağlı değildir → {if:s3|doğru|yanlış}."],
      en: ["In simple harmonic motion the acceleration is proportional to the displacement (a = −ω²·x); the speed is greatest at equilibrium and zero at the turning points.", "Statement I: the speed is greatest at equilibrium → {if:s1|true|false}. Statement II: the acceleration is greatest at the turning points, where the displacement is largest → {if:s2|true|false}.", "Statement III: the period T = 2π·√(m / k) does not depend on the amplitude → {if:s3|true|false}."],
      de: ["Bei der harmonischen Schwingung ist die Beschleunigung proportional zur Auslenkung (a = −ω²·x); die Geschwindigkeit ist in der Gleichgewichtslage am größten und in den Umkehrpunkten null.", "Aussage I: Die Geschwindigkeit ist in der Gleichgewichtslage am größten → {if:s1|richtig|falsch}. Aussage II: Die Beschleunigung ist in den Umkehrpunkten (größte Auslenkung) am größten → {if:s2|richtig|falsch}.", "Aussage III: Die Periodendauer T = 2π·√(m / k) hängt nicht von der Amplitude ab → {if:s3|richtig|falsch}."],
    },
    "fiz12-bhh-konum-hiz": {
      tr: ["Mekanik enerji korunur: ½·k·A² = ½·k·x² + ½·m·v² → v = √(k / m)·√(A² − x²).", "√(k / m) = √({k} / {m}) = {w} rad/s; A = {=A/100} m, x = {=x/100} m.", "v = {w} · √({=A/100}² − {=x/100}²) = {w} · {=r/100} = {v:2} m/s."],
      en: ["Mechanical energy is conserved: ½·k·A² = ½·k·x² + ½·m·v² → v = √(k / m)·√(A² − x²).", "√(k / m) = √({k} / {m}) = {w} rad/s; A = {=A/100} m, x = {=x/100} m.", "v = {w} · √({=A/100}² − {=x/100}²) = {w} · {=r/100} = {v:2} m/s."],
      de: ["Die mechanische Energie bleibt erhalten: ½·k·A² = ½·k·x² + ½·m·v² → v = √(k / m)·√(A² − x²).", "√(k / m) = √({k} / {m}) = {w} rad/s; A = {=A/100} m, x = {=x/100} m.", "v = {w} · √({=A/100}² − {=x/100}²) = {w} · {=r/100} = {v:2} m/s."],
    },
    "fiz10-elektrostatik-kure-yaricap": {
      tr: ["Dokunan iletkenler aynı potansiyele gelinceye kadar yük alışverişi yapar. Küre için V = k·q / r olduğundan q<sub>K</sub>' / r<sub>K</sub> = q<sub>L</sub>' / r<sub>L</sub>: yük yarıçapla orantılı paylaşılır.", "Toplam yük korunur: q<sub>K</sub>' + q<sub>L</sub>' = {qK} + ({qL}) = {=qK+qL} μC.", "q<sub>L</sub>' = {=qK+qL} · {rL} / ({rK} + {rL}) = {q2:1} μC. (Sık hata: yükü eşit paylaştırmak; bu yalnız özdeş kürelerde doğrudur.)"],
      en: ["Touching conductors exchange charge until they are at the same potential. For a sphere V = k·q / r, so q<sub>K</sub>' / r<sub>K</sub> = q<sub>L</sub>' / r<sub>L</sub>: the charge is shared in proportion to the radii.", "Total charge is conserved: q<sub>K</sub>' + q<sub>L</sub>' = {qK} + ({qL}) = {=qK+qL} μC.", "q<sub>L</sub>' = {=qK+qL} · {rL} / ({rK} + {rL}) = {q2:1} μC. (Common mistake: sharing equally; that holds only for identical spheres.)"],
      de: ["Sich berührende Leiter tauschen Ladung aus, bis sie dasselbe Potential haben. Für eine Kugel gilt φ = k·q / r, also q<sub>K</sub>' / r<sub>K</sub> = q<sub>L</sub>' / r<sub>L</sub>: Die Ladung verteilt sich im Verhältnis der Radien.", "Die Gesamtladung bleibt erhalten: q<sub>K</sub>' + q<sub>L</sub>' = {qK} + ({qL}) = {=qK+qL} μC.", "q<sub>L</sub>' = {=qK+qL} · {rL} / ({rK} + {rL}) = {q2:1} μC. (Häufiger Fehler: gleich aufteilen; das gilt nur für gleiche Kugeln.)"],
    },
    "fiz10-elektrostatik-ardisik-dokunma": {
      tr: ["Özdeş iki iletken küre dokununca toplam yüklerini eşit paylaşır; yüksüz bir küreye dokunan K her seferinde yükünün yarısını kaybeder.", "{n} dokunuştan sonra: q' = q / 2<sup>{n}</sup> = {q} / {=2^n}.", "q' = {qs} μC. (Kürelerin hepsine aynı anda dokundurulsaydı yük {=n+1} küreye eşit paylaşılır, {=q/(n+1):2} μC olurdu.)"],
      en: ["Two identical conducting spheres share their total charge equally; each time K touches an uncharged sphere it keeps half of its charge.", "After {n} contacts: q' = q / 2<sup>{n}</sup> = {q} / {=2^n}.", "q' = {qs} μC. (If K touched all spheres at once, the charge would be shared among {=n+1} spheres: {=q/(n+1):2} μC.)"],
      de: ["Zwei gleiche leitende Kugeln teilen ihre Gesamtladung gleichmäßig; bei jeder Berührung mit einer ungeladenen Kugel behält K die Hälfte.", "Nach {n} Berührungen: q' = q / 2<sup>{n}</sup> = {q} / {=2^n}.", "q' = {qs} μC. (Bei gleichzeitiger Berührung aller Kugeln würde sich die Ladung auf {=n+1} Kugeln verteilen: {=q/(n+1):2} μC.)"],
    },
    "fiz11-coulomb-denge-noktasi": {
      tr: ["Aynı işaretli iki yükün arasındaki bir noktada iki kuvvet zıt yönlüdür; net kuvvet büyüklükler eşit olduğunda sıfırdır. Üçüncü yükün işareti ve büyüklüğü sonucu etkilemez.", "k·q<sub>K</sub>·q / x² = k·q<sub>L</sub>·q / ({d} − x)² → x / ({d} − x) = √(q<sub>K</sub> / q<sub>L</sub>) = √({q1} / {q2}) = {=sqrt(q1/q2):2}.", "x = {d} · √{q1} / (√{q1} + √{q2}) = {x:1} cm. Denge noktası küçük yüke daha yakındır."],
      en: ["Between two charges of the same sign the two forces point in opposite directions; the net force is zero where their magnitudes are equal. The sign and size of the third charge do not matter.", "k·q<sub>K</sub>·q / x² = k·q<sub>L</sub>·q / ({d} − x)² → x / ({d} − x) = √(q<sub>K</sub> / q<sub>L</sub>) = √({q1} / {q2}) = {=sqrt(q1/q2):2}.", "x = {d} · √{q1} / (√{q1} + √{q2}) = {x:1} cm. The balance point is closer to the smaller charge."],
      de: ["Zwischen zwei gleichnamigen Ladungen zeigen die beiden Kräfte in entgegengesetzte Richtungen; die Resultierende ist null, wo beide gleich groß sind. Vorzeichen und Größe der dritten Ladung spielen keine Rolle.", "k·q<sub>K</sub>·q / x² = k·q<sub>L</sub>·q / ({d} − x)² → x / ({d} − x) = √(q<sub>K</sub> / q<sub>L</sub>) = √({q1} / {q2}) = {=sqrt(q1/q2):2}.", "x = {d} · √{q1} / (√{q1} + √{q2}) = {x:1} cm. Der Gleichgewichtspunkt liegt näher an der kleineren Ladung."],
    },
    "fiz10-elektrostatik-yargi": {
      tr: ["Katılarda hareket edebilen yükler elektronlardır; sürtünmede elektronlar bir cisimden diğerine geçer → I. yargı {if:s1|doğru|yanlış}.", "Yük korunur: biri ne kadar elektron kazanırsa diğeri o kadar kaybeder; yükler eşit büyüklükte ve zıt işaretlidir → II. yargı {if:s2|doğru|yanlış}.", "Yalıtkanlarda yükler serbestçe hareket edemez, sürtülen bölgede kalır → III. yargı {if:s3|doğru|yanlış}."],
      en: ["In solids the charges that can move are electrons; rubbing transfers electrons from one body to the other → statement I is {if:s1|true|false}.", "Charge is conserved: one body gains as many electrons as the other loses, so the charges are equal and opposite → statement II is {if:s2|true|false}.", "In insulators charges cannot move freely and stay where they were produced → statement III is {if:s3|true|false}."],
      de: ["In Festkörpern sind die beweglichen Ladungen Elektronen; beim Reiben gehen Elektronen von einem Körper auf den anderen über → Aussage I ist {if:s1|richtig|falsch}.", "Die Ladung bleibt erhalten: Ein Körper gewinnt so viele Elektronen, wie der andere verliert; die Ladungen sind gleich groß und entgegengesetzt → Aussage II ist {if:s2|richtig|falsch}.", "In Isolatoren können sich Ladungen nicht frei bewegen und bleiben an der geriebenen Stelle → Aussage III ist {if:s3|richtig|falsch}."],
    },
    "fiz9-bilim-birim-donusum": {
      tr: ["1 km = 1000 m ve 1 sa = 3600 s olduğundan 1 km/sa = 1000 / 3600 m/s = 1 / 3,6 m/s.", "{v} km/sa = {v} · 1000 m / 3600 s = {v} / 3,6 m/s.", "= {ms} m/s. (Kontrol: m/s değeri km/sa değerinden her zaman küçüktür.)"],
      en: ["1 km = 1000 m and 1 h = 3600 s, so 1 km/h = 1000 / 3600 m/s = 1 / 3.6 m/s.", "{v} km/h = {v} · 1000 m / 3600 s = {v} / 3.6 m/s.", "= {ms} m/s. (Check: the value in m/s is always smaller than in km/h.)"],
      de: ["1 km = 1000 m und 1 h = 3600 s, also 1 km/h = 1000 / 3600 m/s = 1 / 3,6 m/s.", "{v} km/h = {v} · 1000 m / 3600 s = {v} / 3,6 m/s.", "= {ms} m/s. (Kontrolle: Der Wert in m/s ist immer kleiner als in km/h.)"],
    },
    "fiz9-vektor-bileske-aci": {
      tr: ["İki vektörün bileşkesinin büyüklüğü kosinüs teoremiyle bulunur: R² = a² + b² + 2·a·b·cos θ.", "R² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "R = {R} N. (Bileşke her zaman {=abs(a-b)} N ile {=a+b} N arasındadır.)"],
      en: ["The magnitude of the resultant of two vectors follows from the law of cosines: R² = a² + b² + 2·a·b·cos θ.", "R² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "R = {R} N. (The resultant always lies between {=abs(a-b)} N and {=a+b} N.)"],
      de: ["Der Betrag der Resultierenden zweier Vektoren folgt aus dem Kosinussatz: R² = a² + b² + 2·a·b·cos θ.", "R² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "R = {R} N. (Die Resultierende liegt immer zwischen {=abs(a-b)} N und {=a+b} N.)"],
    },
    "fiz9-vektor-bilesenler": {
      tr: ["Kuvvetin +x ekseniyle yaptığı açı θ = {ang}° ise bileşenler: F<sub>x</sub> = F·cos θ, F<sub>y</sub> = F·sin θ.", "F<sub>x</sub> = {F} · cos {ang}° = {=F*if(ang==37,0.8,0.6)} N; F<sub>y</sub> = {F} · sin {ang}° = {=F*if(ang==37,0.6,0.8)} N.", "İstenen bileşen: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} N. Kontrol: F<sub>x</sub>² + F<sub>y</sub>² = F² = {=F*F}."],
      en: ["If the force makes θ = {ang}° with the +x axis, its components are F<sub>x</sub> = F·cos θ and F<sub>y</sub> = F·sin θ.", "F<sub>x</sub> = {F} · cos {ang}° = {=F*if(ang==37,0.8,0.6)} N; F<sub>y</sub> = {F} · sin {ang}° = {=F*if(ang==37,0.6,0.8)} N.", "Requested component: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} N. Check: F<sub>x</sub>² + F<sub>y</sub>² = F² = {=F*F}."],
      de: ["Schließt die Kraft mit der +x-Achse den Winkel θ = {ang}° ein, gilt F<sub>x</sub> = F·cos θ und F<sub>y</sub> = F·sin θ.", "F<sub>x</sub> = {F} · cos {ang}° = {=F*if(ang==37,0.8,0.6)} N; F<sub>y</sub> = {F} · sin {ang}° = {=F*if(ang==37,0.6,0.8)} N.", "Gesuchte Komponente: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} N. Kontrolle: F<sub>x</sub>² + F<sub>y</sub>² = F² = {=F*F}."],
    },
    "fiz11-vektor-iki-ip-denge": {
      tr: ["Lamba dengededir: iki ip gerilmesi ile ağırlığın bileşkesi sıfırdır. T<sub>1</sub>: yatayla 37° yapan ip, T<sub>2</sub>: 53° yapan ip.", "Yatay: T<sub>1</sub>·cos 37° = T<sub>2</sub>·cos 53° → 0,8·T<sub>1</sub> = 0,6·T<sub>2</sub>. Düşey: T<sub>1</sub>·sin 37° + T<sub>2</sub>·sin 53° = {W} → 0,6·T<sub>1</sub> + 0,8·T<sub>2</sub> = {W}.", "Çözüm: T<sub>1</sub> = 0,6 · {W} = {=0.6*W} N, T<sub>2</sub> = 0,8 · {W} = {=0.8*W} N. İstenen gerilme {T} N. (Daha dik olan ip yükün daha büyük kısmını taşır.)"],
      en: ["The lamp is in equilibrium: the two tensions and the weight add up to zero. T<sub>1</sub>: rope at 37° to the horizontal, T<sub>2</sub>: rope at 53°.", "Horizontal: T<sub>1</sub>·cos 37° = T<sub>2</sub>·cos 53° → 0.8·T<sub>1</sub> = 0.6·T<sub>2</sub>. Vertical: T<sub>1</sub>·sin 37° + T<sub>2</sub>·sin 53° = {W} → 0.6·T<sub>1</sub> + 0.8·T<sub>2</sub> = {W}.", "Solution: T<sub>1</sub> = 0.6 · {W} = {=0.6*W} N, T<sub>2</sub> = 0.8 · {W} = {=0.8*W} N. Requested tension: {T} N. (The steeper rope carries the larger part of the load.)"],
      de: ["Die Lampe ist im Gleichgewicht: Die beiden Seilkräfte und die Gewichtskraft ergeben zusammen null. T<sub>1</sub>: Seil unter 37° zur Waagerechten, T<sub>2</sub>: Seil unter 53°.", "Waagerecht: T<sub>1</sub>·cos 37° = T<sub>2</sub>·cos 53° → 0,8·T<sub>1</sub> = 0,6·T<sub>2</sub>. Senkrecht: T<sub>1</sub>·sin 37° + T<sub>2</sub>·sin 53° = {W} → 0,6·T<sub>1</sub> + 0,8·T<sub>2</sub> = {W}.", "Lösung: T<sub>1</sub> = 0,6 · {W} = {=0.6*W} N, T<sub>2</sub> = 0,8 · {W} = {=0.8*W} N. Gesuchte Seilkraft: {T} N. (Das steilere Seil trägt den größeren Teil der Last.)"],
    },
    "fiz9-vektor-fark": {
      tr: ["A − B = A + (−B): B vektörünün yönü ters çevrilir; −B ile A arasındaki açı 180° − {th}° = {=180-th}° olur.", "|A − B|² = a² + b² − 2·a·b·cos {th}° = {=a*a} + {=b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|A − B| = {D} birim. (Sık hata: toplamadaki gibi + işaretini kullanmak.)"],
      en: ["A − B = A + (−B): reverse B; the angle between A and −B is 180° − {th}° = {=180-th}°.", "|A − B|² = a² + b² − 2·a·b·cos {th}° = {=a*a} + {=b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|A − B| = {D} units. (Common mistake: using the + sign as for the sum.)"],
      de: ["A − B = A + (−B): B wird umgekehrt; der Winkel zwischen A und −B ist 180° − {th}° = {=180-th}°.", "|A − B|² = a² + b² − 2·a·b·cos {th}° = {=a*a} + {=b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|A − B| = {D} Einheiten. (Häufiger Fehler: das Pluszeichen wie bei der Summe verwenden.)"],
    },
    "fiz9-vektor-bileske-siralama": {
      tr: ["Eşit büyüklükteki iki kuvvetin bileşkesi: R = √(F² + F² + 2F²·cos θ) = F·√(2 + 2·cos θ).", "Açı büyüdükçe cos θ küçülür, bileşke de küçülür: θ = 0° → 2F, θ = 60° → F√3, θ = 90° → F√2, θ = 120° → F.", "Açısı en küçük olan durumun bileşkesi en büyüktür; sıralama açıların sıralamasının tersidir (F = {a} N sonucu değiştirmez)."],
      en: ["Resultant of two equal forces: R = √(F² + F² + 2F²·cos θ) = F·√(2 + 2·cos θ).", "As the angle grows, cos θ and therefore R decrease: θ = 0° → 2F, θ = 60° → F√3, θ = 90° → F√2, θ = 120° → F.", "The smallest angle gives the largest resultant; the order is the reverse of the order of the angles (F = {a} N does not matter)."],
      de: ["Resultierende zweier gleich großer Kräfte: R = √(F² + F² + 2F²·cos θ) = F·√(2 + 2·cos θ).", "Mit wachsendem Winkel werden cos θ und damit R kleiner: θ = 0° → 2F, θ = 60° → F√3, θ = 90° → F√2, θ = 120° → F.", "Der kleinste Winkel liefert die größte Resultierende; die Reihenfolge ist die Umkehrung der Winkelreihenfolge (F = {a} N spielt keine Rolle)."],
    },
  });
})();

// ===================== MANYETİZMA · KALDIRMA KUVVETİ · MODERN FİZİK · TORK =====================
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", ...t });
  const V = (q, right, wrong, why) => ({ q, right, wrong, why });
  const TRIG = T("(sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)", "(sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8)", "(sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)");
  const withTrig = (t) => ({ tr: t.tr + " " + TRIG.tr, en: t.en + " " + TRIG.en, de: t.de + " " + TRIG.de });

  // ---------- manyetizma ----------
const dstTel = (e, k) => e.flatMap((a, i) => e.slice(i + 1).map((b) => `round(${10 ** k} * (${a})) != round(${10 ** k} * (${b}))`));

  add({
    id: "fiz11-manyetik-alan-tel", topic: "manyetizma", grade: 11, level: 1,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { I: { values: [2, 4, 5, 10, 20] }, d: { values: [2, 4, 5, 10] }, B: "20 * I / d" },
    answer: "B", decimals: 2, unit: "μT",
    distractors: ["2 * I / d", "20 * I * d", "40 * I / d", "10 * I / d"],
    text: T(
      "Çok uzun, düz bir telden {I} A akım geçiyor. Telden {d} cm uzaklıktaki bir noktada akımın oluşturduğu manyetik alanın büyüklüğü kaç μT olur? (B = 2·10⁻⁷ · I / d; d metre cinsinden)",
      "A current of {I} A flows through a very long straight wire. What is the magnitude of the magnetic field in μT at a point {d} cm from the wire? (B = 2·10⁻⁷ · I / d, with d in metres)",
      "Durch einen sehr langen geraden Draht fließt ein Strom von {I} A. Wie groß ist die magnetische Flussdichte in μT in einem Punkt im Abstand {d} cm vom Draht? (B = 2·10⁻⁷ · I / d, d in Metern)",
    ),
    scenarios: [
      {}, // 1: ana kalıp
      { text: T(
        "Elektrikli bir ısıtıcının uzun ve düz bir besleme kablosundan {I} A akım geçiyor. Kablodan {d} cm uzaktaki bir noktada akımın oluşturduğu manyetik alanın büyüklüğü kaç μT olur? (B = 2·10⁻⁷ · I / d; d metre cinsinden)",
        "A current of {I} A flows through the long straight supply cable of an electric heater. What is the magnitude of the magnetic field in μT that the current produces at a point {d} cm from the cable? (B = 2·10⁻⁷ · I / d, with d in metres)",
        "Durch das lange gerade Zuleitungskabel eines Heizgeräts fließt ein Strom von {I} A. Wie groß ist die magnetische Flussdichte in μT, die der Strom in einem Punkt im Abstand {d} cm vom Kabel erzeugt? (B = 2·10⁻⁷ · I / d, d in Metern)") },
      { where: [...dstTel(["I", "B * d / 2", "B * d / 200", "B * d * 20", "B / (20 * d)"], 1)],
        answer: "I", decimals: 1, unit: "A",
        distractors: ["B * d / 2", "B * d / 200", "B * d * 20", "B / (20 * d)"],
        text: T(
          "Bir öğrenci, düşey duran uzun ve düz bir iletkenden {d} cm uzaktaki bir noktada manyetik alanı {B} μT ölçüyor. Buna göre iletkenden geçen akım kaç A'dir? (B = 2·10⁻⁷ · I / d; d metre cinsinden)",
          "A student measures a magnetic field of {B} μT at a point {d} cm from a long vertical straight conductor. What current in A flows through the conductor? (B = 2·10⁻⁷ · I / d, with d in metres)",
          "Eine Schülerin misst in einem Punkt im Abstand {d} cm von einem langen senkrechten geraden Leiter eine Flussdichte von {B} μT. Welcher Strom in A fließt durch den Leiter? (B = 2·10⁻⁷ · I / d, d in Metern)"),
        steps: {
          tr: ["Düz telin alanı B = 2·10⁻⁷ · I / d bağıntısından akım I = B·d / (2·10⁻⁷) bulunur.", "B = {B} μT = {=B/1000000} T, d = {d} cm = {=d/100} m.", "I = {=B/1000000} · {=d/100} / (2·10⁻⁷) = {I} A. (Sık hata: μT ya da cm'yi çevirmemek.)"],
          en: ["From B = 2·10⁻⁷ · I / d the current is I = B·d / (2·10⁻⁷).", "B = {B} μT = {=B/1000000} T, d = {d} cm = {=d/100} m.", "I = {=B/1000000} · {=d/100} / (2·10⁻⁷) = {I} A. (Common mistake: not converting μT or cm.)"],
          de: ["Aus B = 2·10⁻⁷ · I / d folgt I = B·d / (2·10⁻⁷).", "B = {B} μT = {=B/1000000} T, d = {d} cm = {=d/100} m.", "I = {=B/1000000} · {=d/100} / (2·10⁻⁷) = {I} A. (Häufiger Fehler: μT oder cm nicht umrechnen.)"],
        } },
      { where: [...dstTel(["20 * I / B", "20 * I * B", "I / (20 * B)", "2 * I / B", "200 * I / B"], 1)],
        answer: "20 * I / B", decimals: 1, unit: "cm",
        distractors: ["20 * I * B", "I / (20 * B)", "2 * I / B", "200 * I / B"],
        text: T(
          "Çok uzun, düz bir telden {I} A akım geçmektedir. Telden kaç cm uzaktaki bir noktada akımın oluşturduğu manyetik alanın büyüklüğü {B} μT olur? (B = 2·10⁻⁷ · I / d; d metre cinsinden)",
          "A current of {I} A flows through a very long straight wire. At what distance from the wire, in cm, is the magnitude of the magnetic field produced by the current {B} μT? (B = 2·10⁻⁷ · I / d, with d in metres)",
          "Durch einen sehr langen geraden Draht fließt ein Strom von {I} A. In welchem Abstand vom Draht in cm beträgt die vom Strom erzeugte magnetische Flussdichte {B} μT? (B = 2·10⁻⁷ · I / d, d in Metern)"),
        steps: {
          tr: ["B = 2·10⁻⁷ · I / d bağıntısından uzaklık d = 2·10⁻⁷ · I / B bulunur.", "I = {I} A, B = {B} μT = {=B/1000000} T.", "d = 2·10⁻⁷ · {I} / {=B/1000000} = {=20*I/B/100} m = {=20*I/B} cm. (Sık hata: μT'yi tesla'ya çevirmemek.)"],
          en: ["From B = 2·10⁻⁷ · I / d the distance is d = 2·10⁻⁷ · I / B.", "I = {I} A, B = {B} μT = {=B/1000000} T.", "d = 2·10⁻⁷ · {I} / {=B/1000000} = {=20*I/B/100} m = {=20*I/B} cm. (Common mistake: not converting μT to tesla.)"],
          de: ["Aus B = 2·10⁻⁷ · I / d folgt d = 2·10⁻⁷ · I / B.", "I = {I} A, B = {B} μT = {=B/1000000} T.", "d = 2·10⁻⁷ · {I} / {=B/1000000} = {=20*I/B/100} m = {=20*I/B} cm. (Häufiger Fehler: μT nicht in Tesla umrechnen.)"],
        } },
      { where: [...dstTel(["10 * I / d", "20 * I / d", "40 * I / d", "5 * I / d", "30 * I / d"], 2)],
        answer: "10 * I / d", decimals: 2, unit: "μT",
        distractors: ["20 * I / d", "40 * I / d", "5 * I / d", "30 * I / d"],
        text: T(
          "Bir elektrik hattının uzun ve düz bir telinden {I} A akım geçiyor. Telden {d} cm ve {=2*d} cm uzaklıktaki iki noktada akımın oluşturduğu manyetik alan büyüklükleri arasındaki fark kaç μT'dır? (B = 2·10⁻⁷ · I / d; d metre cinsinden)",
          "A current of {I} A flows through a long straight wire of a power line. By how many μT do the magnitudes of the magnetic field produced by the current differ at two points {d} cm and {=2*d} cm from the wire? (B = 2·10⁻⁷ · I / d, with d in metres)",
          "Durch einen langen geraden Draht einer Stromleitung fließt ein Strom von {I} A. Um wie viele μT unterscheiden sich die vom Strom erzeugten Flussdichten in zwei Punkten im Abstand {d} cm und {=2*d} cm vom Draht? (B = 2·10⁻⁷ · I / d, d in Metern)"),
        steps: {
          tr: ["Her noktada B = 2·10⁻⁷ · I / d: yakın noktada B<sub>1</sub> = {=20*I/d} μT.", "Uzaklık iki katına çıktığından B<sub>2</sub> = B<sub>1</sub> / 2 = {=10*I/d} μT (alan uzaklıkla ters orantılıdır).", "Fark = {=20*I/d} − {=10*I/d} = {=10*I/d} μT. (Sık hata: yalnız bir noktadaki alanı vermek.)"],
          en: ["At each point B = 2·10⁻⁷ · I / d: at the nearer point B<sub>1</sub> = {=20*I/d} μT.", "The distance is doubled, so B<sub>2</sub> = B<sub>1</sub> / 2 = {=10*I/d} μT (the field is inversely proportional to distance).", "Difference = {=20*I/d} − {=10*I/d} = {=10*I/d} μT. (Common mistake: giving the field at just one point.)"],
          de: ["In jedem Punkt gilt B = 2·10⁻⁷ · I / d: im näheren Punkt B<sub>1</sub> = {=20*I/d} μT.", "Der Abstand verdoppelt sich, also B<sub>2</sub> = B<sub>1</sub> / 2 = {=10*I/d} μT (das Feld ist umgekehrt proportional zum Abstand).", "Differenz = {=20*I/d} − {=10*I/d} = {=10*I/d} μT. (Häufiger Fehler: nur das Feld an einem Punkt angeben.)"],
        } },
    ],
  });

  add({
    id: "fiz11-manyetik-alfa-proton-yaricap", topic: "manyetizma", grade: 11, level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { r: { values: [2, 4, 6, 8, 10, 12] }, c: { values: [1, 2, 3] }, ra: "r * pick(c, 2, 0.5, 1)" },
    answer: "ra", unit: "cm",
    distractors: ["2 * r", "r / 2", "r", "4 * r", "r / 4"],
    text: T(
      "Bir proton ve bir alfa parçacığı (m<sub>α</sub> = 4·m<sub>p</sub>, q<sub>α</sub> = 2·q<sub>p</sub>) {if:c == 1|aynı süratle|{if:c == 2|aynı momentumla|aynı kinetik enerjiyle}} düzgün bir manyetik alana, alan çizgilerine dik olarak giriyor. Protonun çizdiği çembersel yörüngenin yarıçapı {r} cm olduğuna göre alfa parçacığının yörünge yarıçapı kaç cm olur?",
      "A proton and an alpha particle (m<sub>α</sub> = 4·m<sub>p</sub>, q<sub>α</sub> = 2·q<sub>p</sub>) enter a uniform magnetic field perpendicular to the field lines {if:c == 1|with the same speed|{if:c == 2|with the same momentum|with the same kinetic energy}}. The proton moves on a circle of radius {r} cm. What is the radius of the alpha particle's circle in cm?",
      "Ein Proton und ein Alphateilchen (m<sub>α</sub> = 4·m<sub>p</sub>, q<sub>α</sub> = 2·q<sub>p</sub>) treten {if:c == 1|mit gleicher Geschwindigkeit|{if:c == 2|mit gleichem Impuls|mit gleicher kinetischer Energie}} senkrecht zu den Feldlinien in ein homogenes Magnetfeld ein. Das Proton beschreibt einen Kreis mit dem Radius {r} cm. Welchen Radius in cm hat die Kreisbahn des Alphateilchens?",
    ),
    scenarios: [
      {}, // 1: ana kalıp
      { vars: { r: { values: [12, 24, 36, 60] }, c: { values: [2, 3, 4] }, ra: "r / c" },
        answer: "ra", unit: "cm",
        distractors: ["r * c", "r", "r / (c * c)", "r * c * c"],
        text: T(
          "Bir proton, düzgün bir manyetik alana alan çizgilerine dik olarak giriyor ve yarıçapı {r} cm olan bir çember çiziyor. Aynı proton, aynı süratle manyetik alanın büyüklüğü {c} katına çıkarıldığında alana dik olarak yeniden giriyor. Protonun yeni yörüngesinin yarıçapı kaç cm olur?",
          "A proton enters a uniform magnetic field perpendicular to the field lines and moves on a circle of radius {r} cm. The magnitude of the field is then increased {c} times and the same proton enters it again, perpendicular to the lines and at the same speed. What is the radius of its new circular path, in cm?",
          "Ein Proton tritt senkrecht zu den Feldlinien in ein homogenes Magnetfeld ein und beschreibt einen Kreis mit dem Radius {r} cm. Das Feld wird auf das {c}-fache erhöht, und dasselbe Proton tritt mit gleicher Geschwindigkeit wieder senkrecht zu den Feldlinien ein. Welchen Radius in cm hat seine neue Kreisbahn?"),
        steps: {
          tr: ["Yörünge yarıçapı r = m·υ / (q·B) olduğundan, m, q ve υ değişmediğinde r ∝ 1 / B'dir.", "B, {c} katına çıktığından yarıçap {c} kat küçülür.", "r' = {r} / {c} = {ra} cm. (Sık hata: yarıçapı B ile doğru orantılı sanmak.)"],
          en: ["The radius is r = m·υ / (q·B), so for fixed m, q and υ, r ∝ 1 / B.", "B is multiplied by {c}, so the radius becomes {c} times smaller.", "r' = {r} / {c} = {ra} cm. (Common mistake: thinking the radius is proportional to B.)"],
          de: ["Der Radius ist r = m·υ / (q·B); bei festem m, q und υ gilt also r ∝ 1 / B.", "B wird mit {c} multipliziert, der Radius wird also {c}-mal kleiner.", "r' = {r} / {c} = {ra} cm. (Häufiger Fehler: den Radius proportional zu B annehmen.)"],
        } },
      { vars: { r: { values: [2, 4, 6, 8, 10, 12] }, c: { values: [2, 3, 4] }, ra: "r * c" },
        answer: "ra", unit: "cm",
        distractors: ["r / c", "r", "r * c * c", "r / (c * c)"],
        text: T(
          "Bir siklotronda yarıçapı {r} cm olan çembersel yörüngede dönen bir protonun sürati, alanın büyüklüğü değişmeden {c} katına çıkarılıyor ve proton yine alan çizgilerine dik olarak alana giriyor. Protonun yeni yörüngesinin yarıçapı kaç cm olur?",
          "In a cyclotron a proton moves on a circular path of radius {r} cm. Its speed is increased {c} times while the field strength is kept the same, and the proton again enters the field perpendicular to the field lines. What is the radius of its new path, in cm?",
          "In einem Zyklotron läuft ein Proton auf einer Kreisbahn mit dem Radius {r} cm. Seine Geschwindigkeit wird auf das {c}-fache erhöht, die Feldstärke bleibt gleich, und das Proton tritt wieder senkrecht zu den Feldlinien ein. Welchen Radius in cm hat seine neue Bahn?"),
        steps: {
          tr: ["r = m·υ / (q·B) olduğundan B, m ve q sabitken r ∝ υ'dir.", "Sürat {c} katına çıktığından yarıçap da {c} katına çıkar.", "r' = {r} · {c} = {ra} cm. (Sık hata: yarıçapı sürat karesiyle orantılı sanmak.)"],
          en: ["Since r = m·υ / (q·B), for constant B, m and q we have r ∝ υ.", "The speed is multiplied by {c}, so the radius is multiplied by {c} too.", "r' = {r} · {c} = {ra} cm. (Common mistake: taking the radius proportional to the square of the speed.)"],
          de: ["Wegen r = m·υ / (q·B) gilt bei konstantem B, m und q: r ∝ υ.", "Die Geschwindigkeit wird mit {c} multipliziert, also auch der Radius.", "r' = {r} · {c} = {ra} cm. (Häufiger Fehler: den Radius proportional zum Quadrat der Geschwindigkeit annehmen.)"],
        } },
      { vars: { r: { values: [2, 4, 6, 8, 10, 12] }, c: { values: [1, 2, 3] }, ra: "r * pick(c, 8, 0.5, 2)" },
        answer: "ra", unit: "cm",
        distractors: ["r * pick(c, 4, 1, 4)", "r * pick(c, 16, 2, 1)", "r * pick(c, 2, 0.25, 0.5)", "r * pick(c, 1, 4, 8)"],
        text: T(
          "Bir proton ve bir oksijen iyonu (O<sup>2+</sup>; m = 16·m<sub>p</sub>, q = 2·q<sub>p</sub>) {if:c == 1|aynı süratle|{if:c == 2|aynı momentumla|aynı kinetik enerjiyle}} bir kütle spektrometresinin düzgün manyetik alanına, alan çizgilerine dik olarak giriyor. Protonun çizdiği çembersel yörüngenin yarıçapı {r} cm olduğuna göre iyonun yörünge yarıçapı kaç cm olur?",
          "A proton and an oxygen ion (O<sup>2+</sup>; m = 16·m<sub>p</sub>, q = 2·q<sub>p</sub>) enter the uniform magnetic field of a mass spectrometer perpendicular to the field lines {if:c == 1|with the same speed|{if:c == 2|with the same momentum|with the same kinetic energy}}. The proton moves on a circle of radius {r} cm. What is the radius of the ion's circular path, in cm?",
          "Ein Proton und ein Sauerstoffion (O<sup>2+</sup>; m = 16·m<sub>p</sub>, q = 2·q<sub>p</sub>) treten {if:c == 1|mit gleicher Geschwindigkeit|{if:c == 2|mit gleichem Impuls|mit gleicher kinetischer Energie}} senkrecht zu den Feldlinien in das homogene Magnetfeld eines Massenspektrometers ein. Das Proton beschreibt einen Kreis mit dem Radius {r} cm. Welchen Radius in cm hat die Kreisbahn des Ions?"),
        steps: {
          tr: ["r = m·υ / (q·B) = p / (q·B) ve p = √(2mE<sub>k</sub>) olduğundan: aynı süratte r ∝ m/q, aynı momentumda r ∝ 1/q, aynı kinetik enerjide r ∝ √m / q.", "Oksijen iyonu için m = 16, q = 2 (proton: m = 1, q = 1): {if:c == 1|m/q oranı 8 kat|{if:c == 2|1/q oranı 0,5 kat|√m/q oranı 2 kat}} .", "r' = {r} · {=pick(c, 8, 0.5, 2)} = {ra} cm."],
          en: ["r = m·υ / (q·B) = p / (q·B) and p = √(2mE<sub>k</sub>), so: same speed r ∝ m/q, same momentum r ∝ 1/q, same kinetic energy r ∝ √m / q.", "For the oxygen ion m = 16, q = 2 (proton: m = 1, q = 1): {if:c == 1|the ratio m/q is 8 times|{if:c == 2|the ratio 1/q is 0.5 times|the ratio √m/q is 2 times}}.", "r' = {r} · {=pick(c, 8, 0.5, 2)} = {ra} cm."],
          de: ["r = m·υ / (q·B) = p / (q·B) und p = √(2mE<sub>k</sub>), also: gleiche Geschwindigkeit r ∝ m/q, gleicher Impuls r ∝ 1/q, gleiche kinetische Energie r ∝ √m / q.", "Für das Sauerstoffion gilt m = 16, q = 2 (Proton: m = 1, q = 1): {if:c == 1|das Verhältnis m/q ist 8-mal so groß|{if:c == 2|das Verhältnis 1/q ist 0,5-mal so groß|das Verhältnis √m/q ist 2-mal so groß}}.", "r' = {r} · {=pick(c, 8, 0.5, 2)} = {ra} cm."],
        } },
      { vars: { r: { values: [4, 8, 12, 16, 20] }, c: { values: [1, 2, 3] }, ra: "r * pick(c, 4, 1, 2)" },
        answer: "ra", unit: "cm",
        distractors: ["r * pick(c, 2, 2, 4)", "r * pick(c, 8, 4, 1)", "r * pick(c, 1, 0.5, 0.5)", "r * pick(c, 0.5, 8, 8)"],
        text: T(
          "Bir proton ve bir helyum iyonu (He<sup>+</sup>; m = 4·m<sub>p</sub>, q = q<sub>p</sub>) {if:c == 1|aynı süratle|{if:c == 2|aynı momentumla|aynı kinetik enerjiyle}} düzgün bir manyetik alana, alan çizgilerine dik olarak giriyor. Protonun çizdiği çembersel yörüngenin yarıçapı {r} cm olduğuna göre He<sup>+</sup> iyonunun yörünge yarıçapı kaç cm olur?",
          "A proton and a helium ion (He<sup>+</sup>; m = 4·m<sub>p</sub>, q = q<sub>p</sub>) enter a uniform magnetic field perpendicular to the field lines {if:c == 1|with the same speed|{if:c == 2|with the same momentum|with the same kinetic energy}}. The proton moves on a circle of radius {r} cm. What is the radius of the He<sup>+</sup> ion's circular path, in cm?",
          "Ein Proton und ein Heliumion (He<sup>+</sup>; m = 4·m<sub>p</sub>, q = q<sub>p</sub>) treten {if:c == 1|mit gleicher Geschwindigkeit|{if:c == 2|mit gleichem Impuls|mit gleicher kinetischer Energie}} senkrecht zu den Feldlinien in ein homogenes Magnetfeld ein. Das Proton beschreibt einen Kreis mit dem Radius {r} cm. Welchen Radius in cm hat die Kreisbahn des He<sup>+</sup>-Ions?"),
        steps: {
          tr: ["r = m·υ / (q·B) = p / (q·B) ve p = √(2mE<sub>k</sub>) olduğundan: aynı süratte r ∝ m/q, aynı momentumda r ∝ 1/q, aynı kinetik enerjide r ∝ √m / q.", "He<sup>+</sup> için m = 4, q = 1 (proton: m = 1, q = 1): {if:c == 1|m/q oranı 4 kat|{if:c == 2|1/q oranı değişmez (1 kat)|√m/q oranı 2 kat}}.", "r' = {r} · {=pick(c, 4, 1, 2)} = {ra} cm."],
          en: ["r = m·υ / (q·B) = p / (q·B) and p = √(2mE<sub>k</sub>), so: same speed r ∝ m/q, same momentum r ∝ 1/q, same kinetic energy r ∝ √m / q.", "For He<sup>+</sup> m = 4, q = 1 (proton: m = 1, q = 1): {if:c == 1|the ratio m/q is 4 times|{if:c == 2|the ratio 1/q is unchanged (factor 1)|the ratio √m/q is 2 times}}.", "r' = {r} · {=pick(c, 4, 1, 2)} = {ra} cm."],
          de: ["r = m·υ / (q·B) = p / (q·B) und p = √(2mE<sub>k</sub>), also: gleiche Geschwindigkeit r ∝ m/q, gleicher Impuls r ∝ 1/q, gleiche kinetische Energie r ∝ √m / q.", "Für He<sup>+</sup> gilt m = 4, q = 1 (Proton: m = 1, q = 1): {if:c == 1|das Verhältnis m/q ist 4-mal so groß|{if:c == 2|das Verhältnis 1/q bleibt gleich (Faktor 1)|das Verhältnis √m/q ist 2-mal so groß}}.", "r' = {r} · {=pick(c, 4, 1, 2)} = {ra} cm."],
        } },
    ],
  });

  add({
    id: "fiz11-paralel-tel-yargi", topic: "manyetizma", grade: 11, level: 2,
    vars: {
      same: { values: [0, 1] }, IK: { values: [2, 4, 6] }, IL: { values: [3, 5, 8] },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
    },
    where: "if(s1 == same, 1, 0) + s2 + s3 >= 1",
    statements: [
      { text: T("Teller birbirini {if:s1|çeker|iter}.", "The wires {if:s1|attract|repel} each other.", "Die Drähte {if:s1|ziehen sich an|stoßen sich ab}."), truth: "s1 == same" },
      { text: T("Akımı büyük olan telin diğer tele uyguladığı kuvvet, diğer telin ona uyguladığı kuvvete {if:s2|eşittir|göre daha büyüktür}.", "The force exerted by the wire with the larger current on the other wire is {if:s2|equal to|larger than} the force the other wire exerts on it.", "Die Kraft, die der Draht mit dem größeren Strom auf den anderen ausübt, ist {if:s2|gleich groß wie|größer als} die Kraft des anderen auf ihn."), truth: "s2" },
      { text: T("L telindeki akım iki katına çıkarılırsa teller arasındaki kuvvet {if:s3|iki katına|dört katına} çıkar.", "If the current in wire L is doubled, the force between the wires becomes {if:s3|twice|four times} as large.", "Verdoppelt man den Strom in L, wird die Kraft zwischen den Drähten {if:s3|doppelt|viermal} so groß."), truth: "s3" },
    ],
    text: T(
      "Birbirine paralel, çok uzun K ve L tellerinden {if:same|aynı|zıt} yönlü {IK} A ve {IL} A şiddetinde akımlar geçiyor. Buna göre,",
      "Two very long parallel wires K and L carry currents of {IK} A and {IL} A in {if:same|the same direction|opposite directions}.",
      "Durch die sehr langen parallelen Drähte K und L fließen Ströme von {IK} A und {IL} A in {if:same|gleicher|entgegengesetzter} Richtung.",
    ),
    // Kurgular: yargılar; ana (yön, kuvvet eşitliği, akım), uzaklık/alan/kuvvet sayıları, üç eşit aralıklı tel, orta nokta, telin yanındaki çerçeve.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: uzaklık, alan ve birim boy kuvveti sayıları
        vars: { d: { values: [5, 10, 20] }, IK: { values: [2, 4, 6] }, IL: { values: [3, 5, 8] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: "s1 + s2 + s3 >= 1",
        statements: [
          { text: T(
          "Teller arasındaki uzaklık yarıya indirilirse tellerin birbirine uyguladığı kuvvet {if:s1|iki katına|dört katına} çıkar.",
          "If the distance between the wires is halved, the force between them becomes {if:s1|twice|four times} as large.",
          "Halbiert man den Abstand der Drähte, wird die Kraft zwischen ihnen {if:s1|doppelt|viermal} so groß."), truth: "s1" },
          { text: T(
          "K telinin L telinin bulunduğu yerde oluşturduğu manyetik alanın büyüklüğü {if:s2|{=20*IK/d:1}|{=20*IL/d:1}} μT'dır.",
          "The magnitude of the magnetic field that wire K produces at the position of wire L is {if:s2|{=20*IK/d:1}|{=20*IL/d:1}} μT.",
          "Der Betrag des Magnetfeldes, das Draht K am Ort von Draht L erzeugt, beträgt {if:s2|{=20*IK/d:1}|{=20*IL/d:1}} μT."), truth: "s2" },
          { text: T(
          "Tellerin birer metrelik bölümleri arasındaki karşılıklı kuvvet {if:s3|{=20*IK*IL/d:1}|{=40*IK*IL/d:1}} μN'dur.",
          "The mutual force between one-metre lengths of the wires is {if:s3|{=20*IK*IL/d:1}|{=40*IK*IL/d:1}} μN.",
          "Die gegenseitige Kraft zwischen einem Meter langen Drahtstücken beträgt {if:s3|{=20*IK*IL/d:1}|{=40*IK*IL/d:1}} μN."), truth: "s3" },
        ],
        text: T(
          "Birbirine paralel, çok uzun K ve L tellerinden aynı yönde sırasıyla {IK} A ve {IL} A akımlar geçiyor; teller arası uzaklık {d} cm'dir. (Düz telin alanı B = 2·10<sup>−7</sup>·I / d) Buna göre,",
          "Two very long parallel wires K and L carry currents of {IK} A and {IL} A in the same direction; the wires are {d} cm apart. (Field of a straight wire B = 2·10<sup>−7</sup>·I / d) Accordingly,",
          "Durch die sehr langen parallelen Drähte K und L fließen gleichgerichtete Ströme von {IK} A und {IL} A; der Drahtabstand beträgt {d} cm. (Feld eines geraden Drahtes B = 2·10<sup>−7</sup>·I / d) Demnach gilt:"),
        steps: {
          tr: ["Kuvvet F ∝ 1 / d; uzaklık yarıya inince kuvvet iki katına çıkar → I. yargı {if:s1|doğru|yanlış}.", "K'nin L'deki alanı B = 2·10<sup>−7</sup> · {IK} / {=d/100} = {=20*IK/d:1} μT (L'nin akımı kendi alanını L'de oluşturmaz) → II. yargı {if:s2|doğru|yanlış}.", "Birim boydaki kuvvet F = 2·10<sup>−7</sup> · {IK} · {IL} / {=d/100} = {=20*IK*IL/d:1} μN → III. yargı {if:s3|doğru|yanlış}."],
          en: ["The force F ∝ 1 / d; halving the distance doubles the force → statement I is {if:s1|true|false}.", "The field of K at L is B = 2·10<sup>−7</sup> · {IK} / {=d/100} = {=20*IK/d:1} μT (L's own current does not produce a field at L) → statement II is {if:s2|true|false}.", "Force per metre F = 2·10<sup>−7</sup> · {IK} · {IL} / {=d/100} = {=20*IK*IL/d:1} μN → statement III is {if:s3|true|false}."],
          de: ["Die Kraft F ∝ 1 / d; halber Abstand verdoppelt die Kraft → Aussage I ist {if:s1|richtig|falsch}.", "Das Feld von K bei L ist B = 2·10<sup>−7</sup> · {IK} / {=d/100} = {=20*IK/d:1} μT (der eigene Strom von L erzeugt bei L kein Feld) → Aussage II ist {if:s2|richtig|falsch}.", "Kraft pro Meter F = 2·10<sup>−7</sup> · {IK} · {IL} / {=d/100} = {=20*IK*IL/d:1} μN → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 3: üç eşit aralıklı tel, aynı yönlü akımlar
        vars: { d: { values: [10, 20, 25] }, I: { values: [2, 4, 5, 6] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: "s1 + s2 + s3 >= 1",
        statements: [
          { text: T(
          "L teline etki eden net kuvvet {if:s1|sıfırdır|K telinin bulunduğu yöndedir}.",
          "The net force on wire L {if:s1|is zero|points towards wire K}.",
          "Die Nettokraft auf Draht L {if:s1|ist null|zeigt in Richtung von Draht K}."), truth: "s1" },
          { text: T(
          "M telinin K teline uyguladığı kuvvet, L telinin K teline uyguladığı kuvvetin {if:s2|yarısı kadardır|iki katıdır}.",
          "The force of wire M on wire K is {if:s2|half|twice} the force of wire L on wire K.",
          "Die Kraft von Draht M auf Draht K ist {if:s2|halb so groß wie|doppelt so groß wie} die Kraft von Draht L auf Draht K."), truth: "s2" },
          { text: T(
          "K telinin birer metrelik bölümüne etki eden net kuvvet {if:s3|{=30*I*I/d:1}|{=20*I*I/d:1}} μN'dur.",
          "The net force on a one-metre length of wire K is {if:s3|{=30*I*I/d:1}|{=20*I*I/d:1}} μN.",
          "Die Nettokraft auf ein ein Meter langes Stück von Draht K beträgt {if:s3|{=30*I*I/d:1}|{=20*I*I/d:1}} μN."), truth: "s3" },
        ],
        text: T(
          "Birbirine paralel, çok uzun, aynı düzlemde ve eşit aralıklarla yan yana duran K, L ve M tellerinin her birinden aynı yönde {I} A akım geçiyor; komşu teller arası uzaklık {d} cm'dir. (Düz telin alanı B = 2·10<sup>−7</sup>·I / d) Buna göre,",
          "Three very long parallel wires K, L and M lie side by side in one plane at equal spacings; each carries {I} A in the same direction and neighbouring wires are {d} cm apart. (Field of a straight wire B = 2·10<sup>−7</sup>·I / d) Accordingly,",
          "Drei sehr lange parallele Drähte K, L und M liegen in einer Ebene mit gleichen Abständen nebeneinander; jeder führt {I} A in gleicher Richtung, benachbarte Drähte sind {d} cm voneinander entfernt. (Feld eines geraden Drahtes B = 2·10<sup>−7</sup>·I / d) Demnach gilt:"),
        steps: {
          tr: ["Aynı yönlü akımlar çeker. L'ye K ve M eşit büyüklükte, zıt yönde kuvvet uygular → net kuvvet sıfır → I. yargı {if:s1|doğru|yanlış}.", "F ∝ 1 / d; M, K'ye L'nin iki katı uzaktadır → kuvveti yarısı kadardır → II. yargı {if:s2|doğru|yanlış}.", "K'ye L: 2·10<sup>−7</sup> · {I}² / {=d/100} = {=20*I*I/d:1} μN, M: {=10*I*I/d:1} μN; ikisi de L tarafına çeker → toplam {=30*I*I/d:1} μN → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Parallel currents attract. K and M pull on L with equal magnitude in opposite directions → net force zero → statement I is {if:s1|true|false}.", "F ∝ 1 / d; M is twice as far from K as L is → its force is half → statement II is {if:s2|true|false}.", "On K, L gives 2·10<sup>−7</sup> · {I}² / {=d/100} = {=20*I*I/d:1} μN, M gives {=10*I*I/d:1} μN; both pull towards L's side → total {=30*I*I/d:1} μN → statement III is {if:s3|true|false}."],
          de: ["Gleichgerichtete Ströme ziehen sich an. K und M ziehen an L gleich stark in entgegengesetzter Richtung → Nettokraft null → Aussage I ist {if:s1|richtig|falsch}.", "F ∝ 1 / d; M ist doppelt so weit von K entfernt wie L → ihre Kraft ist halb so groß → Aussage II ist {if:s2|richtig|falsch}.", "Auf K wirkt von L 2·10<sup>−7</sup> · {I}² / {=d/100} = {=20*I*I/d:1} μN, von M {=10*I*I/d:1} μN; beide ziehen zur Seite von L → insgesamt {=30*I*I/d:1} μN → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 4: iki telin tam ortasındaki nokta
        vars: { same: { values: [0, 1] }, I: { values: [2, 4, 5, 6, 8] }, d: { values: [10, 20, 40] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: "if(s1 == same, 1, 0) + s2 + s3 >= 1",
        statements: [
          { text: T(
          "Tellerin tam ortasındaki M noktasında bileşke manyetik alan {if:s1|sıfırdır|sıfırdan farklıdır}.",
          "At the midpoint M between the wires the resultant magnetic field {if:s1|is zero|is not zero}.",
          "Im Mittelpunkt M zwischen den Drähten {if:s1|ist die resultierende Flussdichte null|ist die resultierende Flussdichte nicht null}."), truth: "s1 == same" },
          { text: T(
          "Teller arasındaki uzaklık artırılırsa tellerin birbirine uyguladığı kuvvet {if:s2|azalır|artar}.",
          "If the distance between the wires is increased, the force they exert on each other {if:s2|decreases|increases}.",
          "Vergrößert man den Abstand der Drähte, {if:s2|wird die Kraft zwischen ihnen kleiner|wird die Kraft zwischen ihnen größer}."), truth: "s2" },
          { text: T(
          "Her bir telin M noktasında oluşturduğu manyetik alanın büyüklüğü {if:s3|{=40*I/d:1}|{=20*I/d:1}} μT'dır.",
          "The magnitude of the field each wire produces at M is {if:s3|{=40*I/d:1}|{=20*I/d:1}} μT.",
          "Der Betrag des Feldes, das jeder Draht in M erzeugt, beträgt {if:s3|{=40*I/d:1}|{=20*I/d:1}} μT."), truth: "s3" },
        ],
        text: T(
          "Birbirine paralel, çok uzun K ve L tellerinden {if:same|aynı|zıt} yönlü ve eşit {I} A akımlar geçiyor; teller arası uzaklık {d} cm'dir. M noktası, tellerden geçen doğru üzerinde tellerin tam ortasındadır. (Düz telin alanı B = 2·10<sup>−7</sup>·I / d) Buna göre,",
          "Two very long parallel wires K and L carry equal currents of {I} A in {if:same|the same direction|opposite directions}; they are {d} cm apart. Point M lies on the line through the wires, exactly halfway between them. (Field of a straight wire B = 2·10<sup>−7</sup>·I / d) Accordingly,",
          "Durch die sehr langen parallelen Drähte K und L fließen gleich große Ströme von {I} A in {if:same|gleicher|entgegengesetzter} Richtung; ihr Abstand beträgt {d} cm. Der Punkt M liegt auf der Verbindungsgeraden genau in der Mitte zwischen den Drähten. (Feld eines geraden Drahtes B = 2·10<sup>−7</sup>·I / d) Demnach gilt:"),
        steps: {
          tr: ["M'de iki telin alanı {if:same|zıt yönlü ve eşit büyüklükte → bileşke sıfır|aynı yönlü → bileşke sıfırdan farklı (iki katı)}. I. yargı {if:s1 == same|doğru|yanlış}.", "F ∝ 1 / d; uzaklık artınca kuvvet azalır → II. yargı {if:s2|doğru|yanlış}.", "Her tel M'ye {=d/2} cm uzaktadır: B = 2·10<sup>−7</sup> · {I} / {=d/200} = {=40*I/d:1} μT → III. yargı {if:s3|doğru|yanlış}."],
          en: ["At M the two fields are {if:same|opposite and equal → resultant zero|in the same direction → resultant non-zero (twice one field)}. Statement I is {if:s1 == same|true|false}.", "F ∝ 1 / d; a larger distance means a smaller force → statement II is {if:s2|true|false}.", "Each wire is {=d/2} cm from M: B = 2·10<sup>−7</sup> · {I} / {=d/200} = {=40*I/d:1} μT → statement III is {if:s3|true|false}."],
          de: ["In M sind die beiden Felder {if:same|entgegengesetzt und gleich groß → Resultierende null|gleichgerichtet → Resultierende ungleich null (doppelt so groß)}. Aussage I ist {if:s1 == same|richtig|falsch}.", "F ∝ 1 / d; ein größerer Abstand bedeutet eine kleinere Kraft → Aussage II ist {if:s2|richtig|falsch}.", "Jeder Draht ist {=d/2} cm von M entfernt: B = 2·10<sup>−7</sup> · {I} / {=d/200} = {=40*I/d:1} μT → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 5: telin yanındaki dikdörtgen çerçeve
        vars: { near: { values: [0, 1] }, I1: { values: [5, 10, 20] }, I2: { values: [2, 4, 5] }, l: { values: [10, 20, 30] }, d1: { values: [2, 4, 5, 10] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: "if(s1 == near, 1, 0) + s2 + s3 >= 1",
        statements: [
          { text: T(
          "Çerçeve, tele doğru {if:s1|çekilir|itilir}.",
          "The frame is {if:s1|pulled towards|pushed away from} the wire.",
          "Der Rahmen wird {if:s1|zum Draht hingezogen|vom Draht abgestoßen}."), truth: "s1 == near" },
          { text: T(
          "Çerçevenin tele yakın kenarına etki eden kuvvet, uzak kenarına etki eden kuvvetten {if:s2|büyüktür|küçüktür}.",
          "The force on the side of the frame nearer to the wire is {if:s2|greater|smaller} than the force on the far side.",
          "Die Kraft auf die dem Draht nähere Seite des Rahmens ist {if:s2|größer|kleiner} als die auf die ferne Seite."), truth: "s2" },
          { text: T(
          "Çerçeveye etki eden net kuvvetin büyüklüğü {if:s3|{=0.1*I1*I2*l/d1:2}|{=0.2*I1*I2*l/d1:2}} μN'dur.",
          "The magnitude of the net force on the frame is {if:s3|{=0.1*I1*I2*l/d1:2}|{=0.2*I1*I2*l/d1:2}} μN.",
          "Der Betrag der Nettokraft auf den Rahmen beträgt {if:s3|{=0.1*I1*I2*l/d1:2}|{=0.2*I1*I2*l/d1:2}} μN."), truth: "s3" },
        ],
        text: T(
          "Uzun, düz bir telden {I1} A akım geçiyor. Telle aynı düzlemde duran dikdörtgen çerçevenin tele paralel kenarları {l} cm uzunluğundadır; yakın kenar telden {d1} cm, uzak kenar {=2*d1} cm uzaklıktadır. Çerçeveden {I2} A akım geçiyor ve yakın kenardaki akım telin akımıyla {if:near|aynı|zıt} yönlüdür. (Tele dik kenarlara etki eden kuvvetler birbirini dengeler. Düz telin alanı B = 2·10<sup>−7</sup>·I / d) Buna göre,",
          "A current of {I1} A flows through a long straight wire. A rectangular frame in the same plane has sides parallel to the wire that are {l} cm long; the near side is {d1} cm from the wire and the far side {=2*d1} cm. The frame carries {I2} A and the current in the near side is in the {if:near|same|opposite} direction as the current in the wire. (The forces on the sides perpendicular to the wire cancel. Field of a straight wire B = 2·10<sup>−7</sup>·I / d) Accordingly,",
          "Durch einen langen geraden Draht fließen {I1} A. Ein rechteckiger Rahmen in derselben Ebene hat zum Draht parallele Seiten von {l} cm Länge; die nahe Seite ist {d1} cm, die ferne {=2*d1} cm vom Draht entfernt. Der Rahmen führt {I2} A, und der Strom in der nahen Seite fließt {if:near|in derselben|in der entgegengesetzten} Richtung wie der im Draht. (Die Kräfte auf die zum Draht senkrechten Seiten heben sich auf. Feld eines geraden Drahtes B = 2·10<sup>−7</sup>·I / d) Demnach gilt:"),
        steps: {
          tr: ["Yakın kenar telle {if:near|aynı|zıt} yönlü akım taşıdığından {if:near|çekilir|itilir}; yakın kenardaki kuvvet daha büyük olduğundan çerçeve de {if:near|çekilir|itilir} → I. yargı {if:s1 == near|doğru|yanlış}.", "F ∝ 1 / d; yakın kenar daha yakın olduğundan kuvveti daha büyüktür → II. yargı {if:s2|doğru|yanlış}.", "Yakın kenar: 2·10<sup>−7</sup> · {I1} · {I2} · {=l/100} / {=d1/100} = {=0.2*I1*I2*l/d1:2} μN; uzak kenar bunun yarısı; net = {=0.1*I1*I2*l/d1:2} μN → III. yargı {if:s3|doğru|yanlış}."],
          en: ["The near side carries current in the {if:near|same|opposite} direction as the wire, so it is {if:near|attracted|repelled}; its force is larger, so the frame is {if:near|attracted|repelled} → statement I is {if:s1 == near|true|false}.", "F ∝ 1 / d; the near side is closer, so its force is larger → statement II is {if:s2|true|false}.", "Near side: 2·10<sup>−7</sup> · {I1} · {I2} · {=l/100} / {=d1/100} = {=0.2*I1*I2*l/d1:2} μN; the far side gives half of it; net = {=0.1*I1*I2*l/d1:2} μN → statement III is {if:s3|true|false}."],
          de: ["Die nahe Seite führt Strom in {if:near|derselben|entgegengesetzter} Richtung wie der Draht und wird {if:near|angezogen|abgestoßen}; ihre Kraft ist größer, also wird der Rahmen {if:near|angezogen|abgestoßen} → Aussage I ist {if:s1 == near|richtig|falsch}.", "F ∝ 1 / d; die nahe Seite ist näher, ihre Kraft ist also größer → Aussage II ist {if:s2|richtig|falsch}.", "Nahe Seite: 2·10<sup>−7</sup> · {I1} · {I2} · {=l/100} / {=d1/100} = {=0.2*I1*I2*l/d1:2} μN; die ferne Seite liefert die Hälfte; netto = {=0.1*I1*I2*l/d1:2} μN → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
    ],
  });

const dstFar = (e, k) => e.flatMap((a, i) => e.slice(i + 1).map((b) => `round(${10 ** k} * (${a})) != round(${10 ** k} * (${b}))`));
  const FARV = { N: { values: [50, 100, 200] }, A: { values: [0.02, 0.05, 0.1] }, B1: { values: [0.2, 0.4] }, B2: { values: [0.6, 0.8, 1] }, dt: { values: [0.1, 0.2, 0.5] }, e: "N * A * (B2 - B1) / dt" };

  add({
    id: "fiz11-induksiyon-faraday", topic: "manyetizma", grade: 11, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      N: { values: [50, 100, 200] }, A: { values: [0.02, 0.05, 0.1] }, B1: { values: [0.2, 0.4] }, B2: { values: [0.6, 0.8, 1] },
      dt: { values: [0.1, 0.2, 0.5] }, e: "N * A * (B2 - B1) / dt",
    },
    answer: "e", decimals: 2, unit: "V",
    distractors: ["A * (B2 - B1) / dt", "N * A * B2 / dt", "N * A * (B2 - B1) * dt", "N * (B2 - B1) / dt"],
    text: T(
      "{N} sarımlı, her sarımının alanı {A} m² olan bir bobin, yüzeyi manyetik alan çizgilerine dik olacak biçimde düzgün bir manyetik alanın içinde duruyor. Manyetik alan {dt} s içinde düzgün olarak {B1} T değerinden {B2} T değerine çıkarılıyor. Bobinde oluşan indüksiyon emk'sinin büyüklüğü kaç V olur?",
      "A coil with {N} turns, each of area {A} m², sits in a uniform magnetic field with its plane perpendicular to the field lines. The field is increased uniformly from {B1} T to {B2} T in {dt} s. What is the magnitude of the induced emf in the coil in V?",
      "Eine Spule mit {N} Windungen der Fläche {A} m² befindet sich so in einem homogenen Magnetfeld, dass die Feldlinien senkrecht durch ihre Fläche gehen. Das Feld wird in {dt} s gleichmäßig von {B1} T auf {B2} T erhöht. Wie groß ist die induzierte Spannung in V?",
    ),
    scenarios: [
      {}, // 1: ana kalıp
      { text: T(
        "Bir indüksiyon ocağının bobini {N} sarımlıdır ve her sarımın alanı {A} m²'dir. Bobinin yüzeyi, ocağın oluşturduğu düzgün manyetik alanın çizgilerine diktir. Alan {dt} s içinde düzgün olarak {B1} T değerinden {B2} T değerine çıkıyor. Bobinde oluşan indüksiyon emk'sinin büyüklüğü kaç V olur?",
        "The coil of an induction hob has {N} turns, each of area {A} m², and its plane is perpendicular to the lines of the uniform magnetic field the hob produces. The field rises uniformly from {B1} T to {B2} T in {dt} s. What is the magnitude of the induced emf in the coil, in V?",
        "Die Spule eines Induktionsherds hat {N} Windungen der Fläche {A} m² und steht senkrecht zu den Linien des vom Herd erzeugten homogenen Magnetfeldes. Das Feld steigt in {dt} s gleichmäßig von {B1} T auf {B2} T. Wie groß ist die in der Spule induzierte Spannung in V?") },
      { vars: Object.assign({}, FARV, { R: { values: [10, 20, 40, 50] }, I: "e / R" }),
        where: [...dstFar(["I", "e", "e * R", "A * (B2 - B1) / (dt * R)", "N * A * B2 / (dt * R)"], 2), "abs(I * 100 - round(I * 100)) < 0.000001"],
        answer: "I", decimals: 2, unit: "A",
        distractors: ["e", "e * R", "A * (B2 - B1) / (dt * R)", "N * A * B2 / (dt * R)"],
        text: T(
          "Bir deney bobini {N} sarımlıdır ve her sarımının alanı {A} m²'dir; uçları {R} Ω'luk bir dirençle birleştirilmiştir. Bobinin yüzeyi düzgün bir manyetik alanın çizgilerine dik tutulmuştur ve alan {dt} s içinde düzgün olarak {B1} T değerinden {B2} T değerine çıkarılmaktadır. Bu sürede dirençten geçen akım kaç A'dir? (Bobinin kendi direnci önemsiz)",
          "A test coil has {N} turns, each of area {A} m², and its ends are joined by a {R} Ω resistor. The coil's plane is held perpendicular to the lines of a uniform magnetic field, and the field is increased uniformly from {B1} T to {B2} T in {dt} s. What current flows through the resistor during this time, in A? (The coil's own resistance is negligible)",
          "Eine Versuchsspule hat {N} Windungen der Fläche {A} m²; ihre Enden sind über einen Widerstand von {R} Ω verbunden. Die Spulenfläche steht senkrecht zu den Linien eines homogenen Magnetfeldes, das in {dt} s gleichmäßig von {B1} T auf {B2} T erhöht wird. Welcher Strom in A fließt in dieser Zeit durch den Widerstand? (Der Eigenwiderstand der Spule ist vernachlässigbar)"),
        steps: {
          tr: ["Önce indüksiyon emk'sı: ε = N·A·ΔB / Δt = {N} · {A} · ({B2} − {B1}) / {dt} = {e:2} V.", "Bobinin direnci önemsiz olduğundan akım I = ε / R.", "I = {e:2} / {R} = {I:2} A. (Sık hata: emk'yı akım sanmak.)"],
          en: ["First the induced emf: ε = N·A·ΔB / Δt = {N} · {A} · ({B2} − {B1}) / {dt} = {e:2} V.", "The coil's resistance is negligible, so I = ε / R.", "I = {e:2} / {R} = {I:2} A. (Common mistake: taking the emf for the current.)"],
          de: ["Zuerst die induzierte Spannung: ε = N·A·ΔB / Δt = {N} · {A} · ({B2} − {B1}) / {dt} = {e:2} V.", "Der Spulenwiderstand ist vernachlässigbar, also I = ε / R.", "I = {e:2} / {R} = {I:2} A. (Häufiger Fehler: die Spannung mit dem Strom verwechseln.)"],
        } },
      { vars: FARV,
        where: [...dstFar(["N", "e * dt / (A * B2)", "e / (A * (B2 - B1))", "e * dt * (B2 - B1) / A", "2 * e * dt / (A * (B2 - B1))"], 0), "abs(e * 100 - round(e * 100)) < 0.000001"],
        answer: "N", decimals: 0, unit: "",
        distractors: ["e * dt / (A * B2)", "e / (A * (B2 - B1))", "e * dt * (B2 - B1) / A", "2 * e * dt / (A * (B2 - B1))"],
        text: T(
          "Yüzeyi düzgün bir manyetik alanın çizgilerine dik olan bir bobinin her sarımının alanı {A} m²'dir. Alan {dt} s içinde düzgün olarak {B1} T değerinden {B2} T değerine çıkarıldığında bobinde büyüklüğü {e} V olan bir indüksiyon emk'sı oluşuyor. Buna göre bobinin sarım sayısı kaçtır?",
          "Each turn of a coil whose plane is perpendicular to the lines of a uniform magnetic field has an area of {A} m². When the field is increased uniformly from {B1} T to {B2} T in {dt} s, an induced emf of magnitude {e} V appears in the coil. How many turns does the coil have?",
          "Jede Windung einer Spule, deren Fläche senkrecht zu den Linien eines homogenen Magnetfeldes steht, hat die Fläche {A} m². Wird das Feld in {dt} s gleichmäßig von {B1} T auf {B2} T erhöht, entsteht in der Spule eine induzierte Spannung vom Betrag {e} V. Wie viele Windungen hat die Spule?"),
        steps: {
          tr: ["ε = N·A·ΔB / Δt bağıntısından N = ε·Δt / (A·ΔB) bulunur.", "ΔB = {B2} − {B1} = {=B2-B1:1} T, Δt = {dt} s, ε = {e} V.", "N = {e} · {dt} / ({A} · {=B2-B1:1}) = {N}. (Sık hata: ΔB yerine B<sub>2</sub>'yi kullanmak.)"],
          en: ["From ε = N·A·ΔB / Δt, N = ε·Δt / (A·ΔB).", "ΔB = {B2} − {B1} = {=B2-B1:1} T, Δt = {dt} s, ε = {e} V.", "N = {e} · {dt} / ({A} · {=B2-B1:1}) = {N}. (Common mistake: using B<sub>2</sub> instead of ΔB.)"],
          de: ["Aus ε = N·A·ΔB / Δt folgt N = ε·Δt / (A·ΔB).", "ΔB = {B2} − {B1} = {=B2-B1:1} T, Δt = {dt} s, ε = {e} V.", "N = {e} · {dt} / ({A} · {=B2-B1:1}) = {N}. (Häufiger Fehler: B<sub>2</sub> statt ΔB verwenden.)"],
        } },
      { vars: { N: { values: [50, 100, 200] }, A: { values: [0.02, 0.05, 0.1] }, B: { values: [0.2, 0.4, 0.5, 0.8] }, dt: { values: [0.1, 0.2, 0.5] }, e2: "N * A * B / dt" },
        where: [...dstFar(["e2", "N * A * B * dt", "A * B / dt", "N * A * B / (2 * dt)", "N * B / dt"], 2)],
        answer: "e2", decimals: 2, unit: "V",
        distractors: ["N * A * B * dt", "A * B / dt", "N * A * B / (2 * dt)", "N * B / dt"],
        text: T(
          "Küçük bir jeneratörün {N} sarımlı bobininin her sarımının alanı {A} m²'dir. Bobin, başlangıçta yüzeyi {B} T'lık düzgün manyetik alana dik olacak biçimde duruyor; {dt} s içinde yüzeyi alanla paralel olana kadar düzgün olarak döndürülüyor. Bu sürede bobinde oluşan ortalama indüksiyon emk'sının büyüklüğü kaç V'tur?",
          "The {N}-turn coil of a small generator has an area of {A} m² per turn. It starts with its plane perpendicular to a uniform magnetic field of {B} T and is turned steadily in {dt} s until its plane is parallel to the field. What is the magnitude of the average induced emf in the coil during this time, in V?",
          "Die Spule eines kleinen Generators hat {N} Windungen mit je {A} m² Fläche. Sie steht zunächst mit ihrer Fläche senkrecht zu einem homogenen Feld von {B} T und wird in {dt} s gleichmäßig gedreht, bis ihre Fläche parallel zum Feld liegt. Wie groß ist die mittlere induzierte Spannung in der Spule in dieser Zeit in V?"),
        steps: {
          tr: ["Başlangıçta akı Φ<sub>1</sub> = N·B·A, alan çizgileri yüzeye paralel olunca akı Φ<sub>2</sub> = 0: |ΔΦ| = N·B·A.", "N = {N}, A = {A} m², B = {B} T, Δt = {dt} s.", "ε = N·B·A / Δt = {N} · {B} · {A} / {dt} = {e2:2} V. (Sık hata: yüzey alana paralelken akıyı maksimum sanmak.)"],
          en: ["Initially the flux is Φ<sub>1</sub> = N·B·A; once the field lines are parallel to the plane the flux is Φ<sub>2</sub> = 0, so |ΔΦ| = N·B·A.", "N = {N}, A = {A} m², B = {B} T, Δt = {dt} s.", "ε = N·B·A / Δt = {N} · {B} · {A} / {dt} = {e2:2} V. (Common mistake: thinking the flux is maximal when the plane is parallel to the field.)"],
          de: ["Anfangs ist der Fluss Φ<sub>1</sub> = N·B·A; liegen die Feldlinien parallel zur Fläche, ist Φ<sub>2</sub> = 0, also |ΔΦ| = N·B·A.", "N = {N}, A = {A} m², B = {B} T, Δt = {dt} s.", "ε = N·B·A / Δt = {N} · {B} · {A} / {dt} = {e2:2} V. (Häufiger Fehler: den Fluss bei zum Feld paralleler Fläche für maximal halten.)"],
        } },
    ],
  });

const dstTa = (e, k) => e.flatMap((a, i) => e.slice(i + 1).map((b) => `round(${10 ** k} * (${a})) != round(${10 ** k} * (${b}))`));
  const TAV = { s: { min: 1, max: 4 }, Vs: "pick(s, 12, 24, 60, 120)", Vp: 240, Np: { values: [400, 800, 1200] }, Ns: "Np * Vs / Vp", R: { values: [5, 10, 20, 40] }, Ip: "Vs * Vs / (R * Vp)" };

  add({
    id: "fiz11-transformator-akim", topic: "manyetizma", grade: 11, level: 3,
    vars: {
      s: { min: 1, max: 4 }, Vs: "pick(s, 12, 24, 60, 120)", Vp: 240,
      Np: { values: [400, 800, 1200] }, Ns: "Np * Vs / Vp", R: { values: [5, 10, 20, 40] }, Ip: "Vs * Vs / (R * Vp)",
    },
    where: "Ip >= 0.05",
    answer: "Ip", decimals: 3, unit: "A",
    distractors: ["Vs / R", "Vs / R * Np / Ns", "Vp / R", "2 * Vs * Vs / (R * Vp)", "Vs * Vs / (2 * R * Vp)"],
    text: T(
      "İdeal bir transformatörün primer bobininde {Np}, sekonder bobininde {Ns} sarım vardır. Primer bobin {Vp} V etkin gerilimli şebekeye, sekonder bobinin uçları ise {R} Ω dirençli bir ısıtıcıya bağlanıyor. Primer bobinden geçen etkin akım kaç A olur?",
      "An ideal transformer has {Np} turns on the primary and {Ns} turns on the secondary coil. The primary is connected to a {Vp} V (rms) mains supply and the secondary to a heater of resistance {R} Ω. What is the rms current in the primary coil in A?",
      "Ein idealer Transformator hat {Np} Windungen auf der Primär- und {Ns} Windungen auf der Sekundärspule. Die Primärspule liegt an {Vp} V (Effektivwert), an die Sekundärspule ist ein Heizgerät mit {R} Ω angeschlossen. Wie groß ist der effektive Strom in der Primärspule in A?",
    ),
    scenarios: [
      {}, // 1: ana kalıp
      { text: T(
        "Bir sahne aydınlatmasında, {Np} sarımlı primer ve {Ns} sarımlı sekonder bobine sahip ideal bir transformatör kullanılıyor. {Vp} V etkin gerilimli prizden beslenen bu transformatörün çıkışına toplam direnci {R} Ω olan bir lamba grubu takılmıştır. Prizden çekilen etkin akım kaç A'dir?",
        "Stage lighting uses an ideal transformer with a {Np}-turn primary and an {Ns}-turn secondary. It is fed from a {Vp} V (rms) socket and its output drives a bank of lamps of total resistance {R} Ω. What rms current does the transformer draw from the socket, in A?",
        "Eine Bühnenbeleuchtung nutzt einen idealen Transformator mit {Np} Primär- und {Ns} Sekundärwindungen. Er wird aus einer Steckdose mit {Vp} V (Effektivwert) gespeist und versorgt eine Lampengruppe mit dem Gesamtwiderstand {R} Ω. Welchen effektiven Strom nimmt der Transformator aus der Steckdose auf, in A?") },
      { vars: TAV, where: ["Ip >= 0.05", ...dstTa(["Vs / R", "Ip", "Vs / (2 * R)", "Vp / R", "Vs * Vp / R"], 3)],
        answer: "Vs / R", decimals: 3, unit: "A",
        distractors: ["Ip", "Vs / (2 * R)", "Vp / R", "Vs * Vp / R"],
        text: T(
          "İdeal bir transformatörün primer bobininde {Np}, sekonder bobininde {Ns} sarım vardır. Primer bobin {Vp} V etkin gerilimli şebekeye bağlandığında, sekonder uçlarına bağlı {R} Ω'luk bir direnç üzerinden geçen etkin akım kaç A olur?",
          "An ideal transformer has {Np} turns on the primary and {Ns} turns on the secondary coil. When the primary is connected to a {Vp} V (rms) supply, what rms current flows through a {R} Ω resistor connected across the secondary, in A?",
          "Ein idealer Transformator hat {Np} Windungen auf der Primär- und {Ns} Windungen auf der Sekundärspule. Liegt die Primärspule an {Vp} V (Effektivwert), welcher effektive Strom in A fließt durch einen an die Sekundärspule angeschlossenen Widerstand von {R} Ω?"),
        steps: {
          tr: ["Sekonder gerilim: V<sub>s</sub> = V<sub>p</sub>·N<sub>s</sub> / N<sub>p</sub> = {Vp} · {Ns} / {Np} = {Vs} V.", "Sekonder devre yalnız {R} Ω'luk dirençten oluştuğundan Ohm yasası uygulanır.", "I<sub>s</sub> = V<sub>s</sub> / R = {Vs} / {R} = {=Vs/R:3} A. (Sık hata: primer akımı ile karıştırmak.)"],
          en: ["Secondary voltage: V<sub>s</sub> = V<sub>p</sub>·N<sub>s</sub> / N<sub>p</sub> = {Vp} · {Ns} / {Np} = {Vs} V.", "The secondary circuit is just the {R} Ω resistor, so Ohm's law applies.", "I<sub>s</sub> = V<sub>s</sub> / R = {Vs} / {R} = {=Vs/R:3} A. (Common mistake: confusing it with the primary current.)"],
          de: ["Sekundärspannung: U<sub>s</sub> = U<sub>p</sub>·N<sub>s</sub> / N<sub>p</sub> = {Vp} · {Ns} / {Np} = {Vs} V.", "Der Sekundärkreis besteht nur aus dem Widerstand {R} Ω; es gilt das Ohmsche Gesetz.", "I<sub>s</sub> = U<sub>s</sub> / R = {Vs} / {R} = {=Vs/R:3} A. (Häufiger Fehler: mit dem Primärstrom verwechseln.)"],
        } },
      { vars: TAV, where: ["Ip >= 0.05", ...dstTa(["Vs * Vs / R", "Vs * Vs / (R * 2)", "Vs / R", "Vp * Vp / R", "Vs * Vs * Ns / (R * Np)"], 1)],
        answer: "Vs * Vs / R", decimals: 1, unit: "W",
        distractors: ["Vs * Vs / (R * 2)", "Vs / R", "Vp * Vp / R", "Vs * Vs * Ns / (R * Np)"],
        text: T(
          "İdeal bir transformatörün primer bobininde {Np}, sekonder bobininde {Ns} sarım vardır. Primer bobin {Vp} V etkin gerilimli şebekeye, sekonder uçları ise {R} Ω dirençli bir ısıtıcıya bağlanıyor. Isıtıcının harcadığı ortalama güç kaç W'tır?",
          "An ideal transformer has {Np} turns on the primary and {Ns} turns on the secondary coil. The primary is connected to a {Vp} V (rms) supply and the secondary to a heater of resistance {R} Ω. What is the average power dissipated in the heater, in W?",
          "Ein idealer Transformator hat {Np} Windungen auf der Primär- und {Ns} Windungen auf der Sekundärspule. Die Primärspule liegt an {Vp} V (Effektivwert), an der Sekundärspule hängt ein Heizgerät mit {R} Ω. Welche mittlere Leistung in W wird im Heizgerät umgesetzt?"),
        steps: {
          tr: ["Sekonder gerilim: V<sub>s</sub> = {Vp} · {Ns} / {Np} = {Vs} V (etkin).", "Isıtıcıda harcanan ortalama güç P = V<sub>s</sub>² / R.", "P = {Vs}² / {R} = {=Vs*Vs/R:1} W. (İdeal transformatörde bu güç şebekeden çekilen güce eşittir.)"],
          en: ["Secondary voltage: V<sub>s</sub> = {Vp} · {Ns} / {Np} = {Vs} V (rms).", "The average power dissipated in the heater is P = V<sub>s</sub>² / R.", "P = {Vs}² / {R} = {=Vs*Vs/R:1} W. (In an ideal transformer this equals the power drawn from the mains.)"],
          de: ["Sekundärspannung: U<sub>s</sub> = {Vp} · {Ns} / {Np} = {Vs} V (Effektivwert).", "Die im Heizgerät umgesetzte mittlere Leistung ist P = U<sub>s</sub>² / R.", "P = {Vs}² / {R} = {=Vs*Vs/R:1} W. (Im idealen Transformator ist das die aus dem Netz entnommene Leistung.)"],
        } },
      { vars: Object.assign({}, TAV, { Rq: "R" }), where: ["Ip >= 0.05", "abs(Ip * 1000 - round(Ip * 1000)) < 0.000001", ...dstTa(["R", "Vs / Ip", "Vs * Vs / Ip", "Vp / Ip", "Vs * Vs / (Ip * Vp) / 2"], 0)],
        answer: "R", decimals: 0, unit: "Ω",
        distractors: ["Vs / Ip", "Vs * Vs / Ip", "Vp / Ip", "Vs * Vs / (Ip * Vp) / 2"],
        text: T(
          "İdeal bir transformatörün primer bobininde {Np}, sekonder bobininde {Ns} sarım vardır. Primer bobin {Vp} V etkin gerilimli şebekeye bağlandığında şebekeden {Ip} A etkin akım çekiliyor. Sekonder bobinin uçlarına bağlı yük omik bir dirençtir. Bu direncin değeri kaç Ω'dur?",
          "An ideal transformer has {Np} turns on the primary and {Ns} turns on the secondary coil. When the primary is connected to a {Vp} V (rms) supply, an rms current of {Ip} A is drawn from it. The load across the secondary is an ohmic resistor. What is the value of this resistance, in Ω?",
          "Ein idealer Transformator hat {Np} Windungen auf der Primär- und {Ns} Windungen auf der Sekundärspule. An {Vp} V (Effektivwert) wird dem Netz ein effektiver Strom von {Ip} A entnommen. Die Last an der Sekundärspule ist ein ohmscher Widerstand. Wie groß ist dieser Widerstand in Ω?"),
        steps: {
          tr: ["Sekonder gerilim: V<sub>s</sub> = {Vp} · {Ns} / {Np} = {Vs} V.", "İdeal transformatörde güç korunur: V<sub>p</sub>·I<sub>p</sub> = V<sub>s</sub>² / R → R = V<sub>s</sub>² / (V<sub>p</sub>·I<sub>p</sub>).", "R = {Vs}² / ({Vp} · {Ip}) = {R} Ω. (Sık hata: Ohm yasasında primer akımını sekonder gerilimle birlikte kullanmak.)"],
          en: ["Secondary voltage: V<sub>s</sub> = {Vp} · {Ns} / {Np} = {Vs} V.", "Power is conserved in an ideal transformer: V<sub>p</sub>·I<sub>p</sub> = V<sub>s</sub>² / R → R = V<sub>s</sub>² / (V<sub>p</sub>·I<sub>p</sub>).", "R = {Vs}² / ({Vp} · {Ip}) = {R} Ω. (Common mistake: using the primary current together with the secondary voltage in Ohm's law.)"],
          de: ["Sekundärspannung: U<sub>s</sub> = {Vp} · {Ns} / {Np} = {Vs} V.", "Im idealen Transformator bleibt die Leistung erhalten: U<sub>p</sub>·I<sub>p</sub> = U<sub>s</sub>² / R → R = U<sub>s</sub>² / (U<sub>p</sub>·I<sub>p</sub>).", "R = {Vs}² / ({Vp} · {Ip}) = {R} Ω. (Häufiger Fehler: den Primärstrom mit der Sekundärspannung im Ohmschen Gesetz verwenden.)"],
        } },
    ],
  });

  // ---------- kaldırma kuvveti ----------
  add({
    id: "fiz9-kaldirma-disarida-kalan", topic: "kaldirma", grade: 9, level: 1,
    vars: { dc: { values: [0.4, 0.5, 0.6, 0.75, 0.8, 0.9] }, d: { values: [1, 1.2, 1.5] }, p: "100 - 100 * dc / d" },
    where: "dc < d",
    answer: "p", unit: "%",
    distractors: ["100 * dc / d", "100 * dc", "100 * (d - dc)", "100 - 100 * dc"],
    text: T(
      "Özkütlesi {dc} g/cm³ olan türdeş bir cisim, özkütlesi {d} g/cm³ olan bir sıvıda yüzüyor. Cismin hacminin yüzde kaçı sıvının dışında kalır?",
      "A uniform object of density {dc} g/cm³ floats in a liquid of density {d} g/cm³. What percentage of its volume is above the liquid surface?",
      "Ein homogener Körper der Dichte {dc} g/cm³ schwimmt in einer Flüssigkeit der Dichte {d} g/cm³. Wie viel Prozent seines Volumens ragen aus der Flüssigkeit heraus?",
    ),
    scenarios: [
      { // 1: genel yüzen cisim, kapta
        figure: (v, f) => {
          const s = f.svg(260, 190), ys = 84, h = 60, fr = v.dc / v.d;
          s.add(f.kapSivi(40, 40, 180, 130, 170 - ys, {}), f.cisimSekli(130, ys + fr * h - h / 2, 70, h, "blok"), f.text(48, 158, f.$("d") + " g/cm³", { a: "start", size: 11, cls: "mut", halo: true }), f.text(130, ys + fr * h - h / 2, f.$("dc") + " g/cm³", { size: 11, halo: true }));
          return s;
        },
      },
      { // 2: kütüğün dışarıda kalan hacmi (cm³)
        vars: { V: { values: [200, 500, 1000, 2000] }, dc: { values: [0.5, 0.6, 0.7, 0.8] }, d: { values: [1] }, q: "V * (1 - dc / d)" },
        answer: "q", decimals: 0, unit: "cm³",
        distractors: ["V * dc / d", "V * (1 - dc)", "V * (d - dc) / dc", "V * dc"],
        text: T(
          "Hacmi {V} cm³ olan türdeş bir tahta kütük, özkütlesi {d} g/cm³ olan suda yüzüyor. Kütüğün özkütlesi {dc} g/cm³ olduğuna göre suyun dışında kalan kısmının hacmi kaç cm³'tür?",
          "A uniform wooden log of volume {V} cm³ floats in water of density {d} g/cm³. If the density of the log is {dc} g/cm³, what is the volume of the part above the water in cm³?",
          "Ein homogener Holzstamm mit dem Volumen {V} cm³ schwimmt in Wasser der Dichte {d} g/cm³. Wie groß ist das Volumen des Teils über dem Wasser in cm³, wenn die Dichte des Stamms {dc} g/cm³ beträgt?",
        ),
        steps: {
          tr: ["Yüzen cisimde F<sub>k</sub> = G: V<sub>batan</sub> · d<sub>su</sub> · g = V · d<sub>kütük</sub> · g.", "V<sub>batan</sub> = V · d<sub>kütük</sub> / d<sub>su</sub> = {V} · {dc} / {d} = {=V*dc/d:0} cm³.", "Dışarıda kalan hacim: {V} − {=V*dc/d:0} = {q:0} cm³. (Sık hata: batan hacmi dışarıdaki sanmak.)"],
          en: ["For a floating object F<sub>b</sub> = W: V<sub>sub</sub> · ρ<sub>water</sub> · g = V · ρ<sub>log</sub> · g.", "V<sub>sub</sub> = V · ρ<sub>log</sub> / ρ<sub>water</sub> = {V} · {dc} / {d} = {=V*dc/d:0} cm³.", "Volume above the water: {V} − {=V*dc/d:0} = {q:0} cm³. (Common mistake: giving the submerged volume.)"],
          de: ["Beim Schwimmen gilt F<sub>A</sub> = F<sub>G</sub>: V<sub>ein</sub> · ρ<sub>W</sub> · g = V · ρ<sub>Stamm</sub> · g.", "V<sub>ein</sub> = V · ρ<sub>Stamm</sub> / ρ<sub>W</sub> = {V} · {dc} / {d} = {=V*dc/d:0} cm³.", "Volumen über dem Wasser: {V} − {=V*dc/d:0} = {q:0} cm³. (Häufiger Fehler: das eingetauchte Volumen angeben.)"],
        },
        figure: (v, f) => {
          const s = f.svg(300, 170), fr = v.dc / v.d, L = 150, hh = 26, ys = 100;
          s.add(f.kapSivi(14, 70, 272, 90, 60, { kind: "havuz" }), f.cisimSekli(150, ys - hh / 2 + fr * hh, L, hh, "kutuk"), f.text(150, 46, f.$("V") + " cm³", { size: 12, halo: true }), f.dimH(75, 225, 56, "", false));
          s.add(f.text(24, 150, f.$("d") + " g/cm³", { a: "start", size: 11, cls: "mut", halo: true }));
          return s;
        },
      },
      { // 3: tatlı sudan tuzlu suya geçince dışarıda kalan yüzde kaç puan artar
        vars: { dc: { values: [0.6, 0.75, 0.9] }, d1: { values: [1] }, d2: { values: [1.2, 1.5] }, q: "100 * dc / d1 - 100 * dc / d2" },
        where: "dc < d1",
        answer: "q", decimals: 1, unit: T("yüzde puan", "percentage points", "Prozentpunkte"),
        distractors: ["100 * dc / d2", "100 - 100 * dc / d2", "100 * dc * (d2 - d1)", "100 * (d2 - d1) / d2"],
        text: T(
          "Özkütlesi {dc} g/cm³ olan türdeş bir cisim, özkütlesi {d1} g/cm³ olan tatlı suda yüzüyor. Cisim aynı kaptaki suya tuz katılarak özkütlesi {d2} g/cm³'e çıkarılan sıvıda yüzdürülüyor. Cismin sıvının dışında kalan kısmı, hacminin yüzde kaç puanı kadar artar?",
          "A uniform object of density {dc} g/cm³ floats in fresh water of density {d1} g/cm³. Salt is then added to the water in the same container until its density is {d2} g/cm³, and the object floats in this liquid. By how many percentage points of its volume does the part above the liquid increase?",
          "Ein homogener Körper der Dichte {dc} g/cm³ schwimmt in Süßwasser der Dichte {d1} g/cm³. Dem Wasser im selben Gefäß wird Salz zugesetzt, bis die Dichte {d2} g/cm³ beträgt, und der Körper schwimmt in dieser Flüssigkeit. Um wie viele Prozentpunkte seines Volumens nimmt der Teil über der Flüssigkeit zu?",
        ),
        steps: {
          tr: ["Yüzen cisimde batan hacim oranı d<sub>cisim</sub> / d<sub>sıvı</sub>'dir. Tatlı suda: {dc} / {d1} = %{=100*dc/d1:1}; tuzlu suda: {dc} / {d2} = %{=100*dc/d2:1}.", "Dışarıda kalan kısım: tatlı suda %{=100-100*dc/d1:1}, tuzlu suda %{=100-100*dc/d2:1}.", "Artış: {=100-100*dc/d2:1} − {=100-100*dc/d1:1} = {q:1} yüzde puan. (Sık hata: yeni yüzdeyi artış sanmak.)"],
          en: ["For a floating object the submerged fraction is ρ<sub>object</sub> / ρ<sub>liquid</sub>. In fresh water: {dc} / {d1} = {=100*dc/d1:1}%; in salt water: {dc} / {d2} = {=100*dc/d2:1}%.", "Part above the liquid: {=100-100*dc/d1:1}% in fresh water, {=100-100*dc/d2:1}% in salt water.", "Increase: {=100-100*dc/d2:1} − {=100-100*dc/d1:1} = {q:1} percentage points. (Common mistake: giving the new percentage as the increase.)"],
          de: ["Beim Schwimmen ist der eingetauchte Anteil ρ<sub>K</sub> / ρ<sub>Fl</sub>. In Süßwasser: {dc} / {d1} = {=100*dc/d1:1} %; in Salzwasser: {dc} / {d2} = {=100*dc/d2:1} %.", "Teil über der Flüssigkeit: {=100-100*dc/d1:1} % in Süßwasser, {=100-100*dc/d2:1} % in Salzwasser.", "Zunahme: {=100-100*dc/d2:1} − {=100-100*dc/d1:1} = {q:1} Prozentpunkte. (Häufiger Fehler: den neuen Prozentsatz als Zunahme angeben.)"],
        },
        figure: (v, f) => {
          const s = f.svg(300, 200), h = 56, x = 14, w = 124;
          s.add(f.kapSivi(x, 50, w, 120, 80, {}), f.kapSivi(160, 50, w, 120, 80, { cls: "liq3" }));
          s.add(f.cisimSekli(x + w / 2, 90 + v.dc / v.d1 * h - h / 2, 56, h, "blok"), f.cisimSekli(160 + w / 2, 90 + v.dc / v.d2 * h - h / 2, 56, h, "blok"));
          s.add(f.text(x + w / 2, 186, f.$("d1") + " g/cm³", { size: 11, cls: "mut" }), f.text(160 + w / 2, 186, f.$("d2") + " g/cm³", { size: 11, cls: "mut" }), f.arrow(142, 100, 156, 100, "acc"));
          return s;
        },
      },
      { // 4: buz kütlesinin dışarıda kalan kütlesi
        vars: { M: { values: [450, 900, 1800] }, dc: { values: [0.9] }, d: { values: [1, 1.2] }, q: "M * (1 - dc / d)" },
        answer: "q", decimals: 1, unit: "g",
        distractors: ["M * dc / d", "M * (1 - dc)", "M * (d - dc)", "M * dc"],
        text: T(
          "Bir deney havuzunda, kütlesi {M} g olan türdeş bir buz kütlesi (özkütlesi {dc} g/cm³) özkütlesi {d} g/cm³ olan sıvıda yüzüyor. Sıvının dışında kalan buz parçasının kütlesi kaç g'dır?",
          "In a test tank, a uniform block of ice of mass {M} g (density {dc} g/cm³) floats in a liquid of density {d} g/cm³. What is the mass in g of the part of the ice that is above the liquid?",
          "In einem Versuchsbecken schwimmt ein homogener Eisblock der Masse {M} g (Dichte {dc} g/cm³) in einer Flüssigkeit der Dichte {d} g/cm³. Wie groß ist die Masse des Eisteils über der Flüssigkeit in g?",
        ),
        steps: {
          tr: ["Buz türdeş olduğundan kütle oranı, hacim oranına eşittir. Yüzmede batan hacim oranı d<sub>buz</sub> / d<sub>sıvı</sub> = {dc} / {d} = {=dc/d:3}.", "Sıvının dışında kalan oran: 1 − {=dc/d:3} = {=1-dc/d:3}.", "Dışarıdaki kütle: {M} · {=1-dc/d:3} = {q:1} g. (Sık hata: batan kütleyi dışarıdaki sanmak.)"],
          en: ["The ice is uniform, so the mass fraction equals the volume fraction. For floating, the submerged fraction is ρ<sub>ice</sub> / ρ<sub>liquid</sub> = {dc} / {d} = {=dc/d:3}.", "Fraction above the liquid: 1 − {=dc/d:3} = {=1-dc/d:3}.", "Mass above: {M} · {=1-dc/d:3} = {q:1} g. (Common mistake: giving the submerged mass.)"],
          de: ["Das Eis ist homogen, also ist der Massenanteil gleich dem Volumenanteil. Beim Schwimmen ist der eingetauchte Anteil ρ<sub>Eis</sub> / ρ<sub>Fl</sub> = {dc} / {d} = {=dc/d:3}.", "Anteil über der Flüssigkeit: 1 − {=dc/d:3} = {=1-dc/d:3}.", "Masse darüber: {M} · {=1-dc/d:3} = {q:1} g. (Häufiger Fehler: die eingetauchte Masse angeben.)"],
        },
        figure: (v, f) => {
          const s = f.svg(280, 190), ys = 90, h = 60, fr = v.dc / v.d;
          s.add(f.kapSivi(30, 36, 200, 134, 170 - ys, {}), f.cisimSekli(130, ys + fr * h - h / 2, 80, h, "buz"), f.text(130, 24, f.$("M") + " g", { size: 12, halo: true }), f.text(40, 158, f.$("d") + " g/cm³", { a: "start", size: 11, cls: "mut", halo: true }));
          return s;
        },
      },
      { // 5: yağ-su katmanı: cisim iki sıvının sınırında yüzüyor
        vars: { dy: { values: [0.8] }, dc: { values: [0.84, 0.85, 0.88, 0.9, 0.92, 0.95, 0.96] }, q: "(dc - dy) / (1 - dy) * 100" },
        where: "dc < 1",
        answer: "q", decimals: 0, unit: "%",
        distractors: ["dc * 100", "(1 - dc) / (1 - dy) * 100", "(dc - dy) * 100", "100 - dc * 100"],
        text: T(
          "Bir kapta özkütlesi 1 g/cm³ olan su ile onun üstünde özkütlesi {dy} g/cm³ olan yağ katmanı bulunuyor. Özkütlesi {dc} g/cm³ olan türdeş bir plastik top, iki sıvının ara yüzeyinde yüzerek tamamen sıvıların içinde dengede kalıyor. Topun hacminin yüzde kaçı suyun içindedir?",
          "A container holds water (1 g/cm³) with a layer of oil of density {dy} g/cm³ on top. A uniform plastic ball of density {dc} g/cm³ floats at the interface of the two liquids, completely inside the liquids and at rest. What percentage of the ball's volume is in the water?",
          "In einem Gefäß befindet sich Wasser (1 g/cm³) mit einer Ölschicht der Dichte {dy} g/cm³ darüber. Ein homogener Plastikball der Dichte {dc} g/cm³ schwimmt an der Grenzfläche beider Flüssigkeiten, vollständig in den Flüssigkeiten und in Ruhe. Wie viel Prozent des Ballvolumens befinden sich im Wasser?",
        ),
        steps: {
          tr: ["Top dengede: F<sub>k,su</sub> + F<sub>k,yağ</sub> = G → x · V · 1 + (1 − x) · V · {dy} = V · {dc}; x suyun içindeki hacim oranıdır.", "x + {dy} − {dy} · x = {dc} → x · (1 − {dy}) = {dc} − {dy} → x = ({dc} − {dy}) / (1 − {dy}).", "x = {=(dc-dy)/(1-dy):2} → %{q:0}. (Sık hata: özkütleyi doğrudan yüzde sanmak.)"],
          en: ["The ball is at rest: F<sub>b,water</sub> + F<sub>b,oil</sub> = W → x · V · 1 + (1 − x) · V · {dy} = V · {dc}; x is the fraction of the volume in the water.", "x + {dy} − {dy} · x = {dc} → x · (1 − {dy}) = {dc} − {dy} → x = ({dc} − {dy}) / (1 − {dy}).", "x = {=(dc-dy)/(1-dy):2} → {q:0}%. (Common mistake: reading the density directly as a percentage.)"],
          de: ["Der Ball ruht: F<sub>A,W</sub> + F<sub>A,Öl</sub> = F<sub>G</sub> → x · V · 1 + (1 − x) · V · {dy} = V · {dc}; x ist der Volumenanteil im Wasser.", "x + {dy} − {dy} · x = {dc} → x · (1 − {dy}) = {dc} − {dy} → x = ({dc} − {dy}) / (1 − {dy}).", "x = {=(dc-dy)/(1-dy):2} → {q:0} %. (Häufiger Fehler: die Dichte direkt als Prozentsatz lesen.)"],
        },
        figure: (v, f) => {
          const s = f.svg(260, 200), x = (v.dc - v.dy) / (1 - v.dy), h = 60, yi = 110;
          s.add(f.kapSivi(40, 40, 140, 140, 70, { cls: "liq", cls2: "liq2", lh2: 70 }), f.cisimSekli(110, yi - (1 - x) * h + h / 2, 56, h, "top"));
          s.add(f.text(190, 160, f.t({ tr: "su", en: "water", de: "Wasser" }), { a: "start", size: 11, cls: "mut" }), f.text(190, 80, f.t({ tr: "yağ ", en: "oil ", de: "Öl " }) + f.$("dy"), { a: "start", size: 11, cls: "mut" }), f.text(110, 190, f.$("dc") + " g/cm³", { size: 11, cls: "mut" }));
          return s;
        },
      },
    ],
  });

  add({
    id: "fiz9-kaldirma-ip-gerilme", topic: "kaldirma", grade: 9, level: 2,
    vars: { Vc: { values: [200, 400, 500, 1000] }, dc: { values: [0.2, 0.4, 0.5, 0.6] }, d: { values: [1, 1.2] }, Tn: "Vc * (d - dc) / 100" },
    answer: "Tn", decimals: 2, unit: "N",
    distractors: ["Vc * d / 100", "Vc * dc / 100", "Vc * (d + dc) / 100", "Vc * (d - dc) / 10"],
    text: T(
      "Hacmi {Vc} cm³, özkütlesi {dc} g/cm³ olan bir cisim, özkütlesi {d} g/cm³ olan sıvının bulunduğu kabın tabanına bir iple bağlanıyor; cisim tamamen sıvının içinde dengede duruyor. İpteki gerilme kuvveti kaç N olur? (g = 10 m/s²)",
      "An object of volume {Vc} cm³ and density {dc} g/cm³ is tied with a string to the bottom of a container of liquid with density {d} g/cm³; it stays at rest completely under the surface. What is the tension in the string in N? (g = 10 m/s²)",
      "Ein Körper mit dem Volumen {Vc} cm³ und der Dichte {dc} g/cm³ ist mit einem Faden am Boden eines Gefäßes mit einer Flüssigkeit der Dichte {d} g/cm³ befestigt und ruht vollständig untergetaucht. Wie groß ist die Fadenkraft in N? (g = 10 m/s²)",
    ),
    scenarios: [
      { // 1: tabana iple bağlı hafif cisim (ana düzenek) — şekil
        figure: (v, f) => {
          const s = f.svg(260, 200);
          s.add(f.kapSivi(50, 30, 160, 150, 128, {}), f.line(130, 180, 130, 126, "thin"), f.cisimSekli(130, 108, 64, 36, "blok"), f.text(130, 192, f.$("d") + " g/cm³", { size: 11, cls: "mut" }));
          s.add(f.text(130, 108, f.$("Vc") + " cm³", { size: 10 }));
          return s;
        },
      },
      { // 2: tavana iple asılı ağır cisim, sıvıda batık
        vars: { Vc: { values: [200, 400, 500, 1000] }, dc: { values: [2, 2.5, 3, 4] }, d: { values: [1, 1.2] }, Tn: "Vc * (dc - d) / 100" },
        answer: "Tn", decimals: 2, unit: "N",
        distractors: ["Vc * dc / 100", "Vc * d / 100", "Vc * (dc + d) / 100", "Vc * (dc - d) / 10"],
        text: T(
          "Hacmi {Vc} cm³, özkütlesi {dc} g/cm³ olan metal bir cisim, tavana bağlı bir iple özkütlesi {d} g/cm³ olan sıvının içine tamamen daldırılarak dengede tutuluyor (cisim kabın tabanına değmiyor). İpteki gerilme kuvveti kaç N olur? (g = 10 m/s²)",
          "A metal object of volume {Vc} cm³ and density {dc} g/cm³ is held at rest completely immersed in a liquid of density {d} g/cm³ by a string tied to the ceiling (the object does not touch the bottom). What is the tension in the string in N? (g = 10 m/s²)",
          "Ein Metallkörper mit dem Volumen {Vc} cm³ und der Dichte {dc} g/cm³ wird von einem an der Decke befestigten Faden vollständig in eine Flüssigkeit der Dichte {d} g/cm³ getaucht in Ruhe gehalten (er berührt den Boden nicht). Wie groß ist die Fadenkraft in N? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["Cisme yukarı yönde ip gerilmesi ve kaldırma kuvveti, aşağı yönde ağırlık etki eder: T + F<sub>k</sub> = G.", "G = {=Vc*dc} g · 10 / 1000 = {=Vc*dc/100:2} N; F<sub>k</sub> = {=Vc*d} g · 10 / 1000 = {=Vc*d/100:2} N.", "T = G − F<sub>k</sub> = {=Vc*dc/100:2} − {=Vc*d/100:2} = {Tn:2} N. (Sık hata: kaldırma kuvvetini toplamak.)"],
          en: ["The tension and the buoyant force act upwards, the weight downwards: T + F<sub>b</sub> = W.", "W = {=Vc*dc} g · 10 / 1000 = {=Vc*dc/100:2} N; F<sub>b</sub> = {=Vc*d} g · 10 / 1000 = {=Vc*d/100:2} N.", "T = W − F<sub>b</sub> = {=Vc*dc/100:2} − {=Vc*d/100:2} = {Tn:2} N. (Common mistake: adding the buoyant force.)"],
          de: ["Fadenkraft und Auftriebskraft wirken nach oben, die Gewichtskraft nach unten: T + F<sub>A</sub> = F<sub>G</sub>.", "F<sub>G</sub> = {=Vc*dc} g · 10 / 1000 = {=Vc*dc/100:2} N; F<sub>A</sub> = {=Vc*d} g · 10 / 1000 = {=Vc*d/100:2} N.", "T = F<sub>G</sub> − F<sub>A</sub> = {=Vc*dc/100:2} − {=Vc*d/100:2} = {Tn:2} N. (Häufiger Fehler: die Auftriebskraft addieren.)"],
        },
        figure: (v, f) => {
          const s = f.svg(260, 200);
          s.add(f.line(60, 8, 200, 8), f.line(130, 8, 130, 100, "ln"), f.kapSivi(50, 40, 160, 140, 100, {}), f.cisimSekli(130, 118, 44, 40, "tas"), f.text(130, 192, f.$("d") + " g/cm³", { size: 11, cls: "mut" }), f.text(138, 60, "T", { a: "start", cls: "acc" }));
          s.add(f.text(130, 118, f.$("dc"), { size: 10, halo: true }));
          return s;
        },
      },
      { // 3: yarısı batık duran cisim tabana bağlı (ip gergin)
        vars: { Vc: { values: [200, 400, 500, 1000] }, dc: { values: [0.2, 0.3, 0.4] }, d: { values: [1, 1.2] }, Tn: "Vc * (d / 2 - dc) / 100" },
        answer: "Tn", decimals: 2, unit: "N",
        distractors: ["Vc * (d - dc) / 100", "Vc * d / 200", "Vc * (d / 2 + dc) / 100", "Vc * dc / 100"],
        text: T(
          "Hacmi {Vc} cm³, özkütlesi {dc} g/cm³ olan bir şamandıra, kabın tabanına bağlı iple tutulduğunda hacminin tam yarısı özkütlesi {d} g/cm³ olan sıvının içinde kalacak biçimde dengede duruyor. İpteki gerilme kuvveti kaç N'dur? (g = 10 m/s²)",
          "A buoy of volume {Vc} cm³ and density {dc} g/cm³ is held by a string tied to the bottom of the container so that exactly half of its volume is in the liquid of density {d} g/cm³ and it is at rest. What is the tension in the string in N? (g = 10 m/s²)",
          "Eine Boje mit dem Volumen {Vc} cm³ und der Dichte {dc} g/cm³ wird von einem am Gefäßboden befestigten Faden so gehalten, dass genau die Hälfte ihres Volumens in der Flüssigkeit der Dichte {d} g/cm³ liegt und sie ruht. Wie groß ist die Fadenkraft in N? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["Dengede: yukarı yönde F<sub>k</sub>, aşağı yönde G ve T: F<sub>k</sub> = G + T.", "Hacmin yarısı batık: F<sub>k</sub> = (V/2) · d · g = {=Vc*d/2} g · 10 / 1000 = {=Vc*d/200:2} N. G = {=Vc*dc} g · 10 / 1000 = {=Vc*dc/100:2} N.", "T = F<sub>k</sub> − G = {=Vc*d/200:2} − {=Vc*dc/100:2} = {Tn:2} N. (Sık hata: tüm hacmi batık saymak.)"],
          en: ["At rest: buoyant force upwards, weight and tension downwards: F<sub>b</sub> = W + T.", "Half the volume is submerged: F<sub>b</sub> = (V/2) · ρ · g = {=Vc*d/2} g · 10 / 1000 = {=Vc*d/200:2} N. W = {=Vc*dc} g · 10 / 1000 = {=Vc*dc/100:2} N.", "T = F<sub>b</sub> − W = {=Vc*d/200:2} − {=Vc*dc/100:2} = {Tn:2} N. (Common mistake: treating the whole volume as submerged.)"],
          de: ["In Ruhe: Auftriebskraft nach oben, Gewichtskraft und Fadenkraft nach unten: F<sub>A</sub> = F<sub>G</sub> + T.", "Die halbe Bojenhälfte ist eingetaucht: F<sub>A</sub> = (V/2) · ρ · g = {=Vc*d/2} g · 10 / 1000 = {=Vc*d/200:2} N. F<sub>G</sub> = {=Vc*dc} g · 10 / 1000 = {=Vc*dc/100:2} N.", "T = F<sub>A</sub> − F<sub>G</sub> = {=Vc*d/200:2} − {=Vc*dc/100:2} = {Tn:2} N. (Häufiger Fehler: das ganze Volumen als eingetaucht rechnen.)"],
        },
        figure: (v, f) => {
          const s = f.svg(260, 200);
          s.add(f.kapSivi(50, 30, 160, 150, 100, {}), f.line(130, 180, 130, 128, "thin"), f.cisimSekli(130, 98, 56, 60, "mantar"), f.text(130, 192, f.$("d") + " g/cm³", { size: 11, cls: "mut" }), f.text(138, 156, "T", { a: "start", cls: "acc" }));
          s.add(f.text(130, 98, f.$("dc") + " g/cm³", { size: 10, halo: true }));
          return s;
        },
      },
      { // 4: iple bağlı iki cisim sıvıda askıda (K üstte hafif, L altta ağır)
        vars: { Vc: { values: [200, 400, 500, 1000] }, dK: { values: [0.4, 0.6, 0.8] }, d: { values: [1, 1.2] }, Tn: "Vc * (d - dK) / 100" },
        answer: "Tn", decimals: 2, unit: "N",
        distractors: ["Vc * d / 100", "Vc * dK / 100", "Vc * (d + dK) / 100", "2 * Vc * (d - dK) / 100"],
        text: T(
          "Hacimleri eşit ({Vc} cm³) K ve L cisimleri bir iple birbirine bağlanıyor ve özkütlesi {d} g/cm³ olan sıvıya bırakılınca iki cisim de tamamen sıvının içinde, ip gergin biçimde askıda dengede kalıyor (K üstte, L altta). K'nin özkütlesi {dK} g/cm³ olduğuna göre iki cismi bağlayan ipteki gerilme kaç N'dur? (g = 10 m/s²)",
          "Objects K and L of equal volume ({Vc} cm³) are tied together with a string and placed in a liquid of density {d} g/cm³; both end up completely inside the liquid, suspended at rest with the string taut (K above, L below). The density of K is {dK} g/cm³. What is the tension in the string connecting them in N? (g = 10 m/s²)",
          "Die Körper K und L gleichen Volumens ({Vc} cm³) sind durch einen Faden verbunden und werden in eine Flüssigkeit der Dichte {d} g/cm³ gegeben; beide schweben vollständig eingetaucht in Ruhe, der Faden ist gespannt (K oben, L unten). Die Dichte von K beträgt {dK} g/cm³. Wie groß ist die Fadenkraft zwischen ihnen in N? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["Üstteki K cismine yukarı yönde kaldırma kuvveti, aşağı yönde K'nin ağırlığı ve ipin çekmesi etki eder: F<sub>k,K</sub> = G<sub>K</sub> + T.", "F<sub>k,K</sub> = {=Vc*d} g · 10 / 1000 = {=Vc*d/100:2} N; G<sub>K</sub> = {=Vc*dK} g · 10 / 1000 = {=Vc*dK/100:2} N.", "T = {=Vc*d/100:2} − {=Vc*dK/100:2} = {Tn:2} N. (L'nin özkütlesi bu hesapta gerekmez; sık hata: iki cismin kuvvetlerini toplamak.)"],
          en: ["On the upper object K, the buoyant force acts upwards while K's weight and the pull of the string act downwards: F<sub>b,K</sub> = W<sub>K</sub> + T.", "F<sub>b,K</sub> = {=Vc*d} g · 10 / 1000 = {=Vc*d/100:2} N; W<sub>K</sub> = {=Vc*dK} g · 10 / 1000 = {=Vc*dK/100:2} N.", "T = {=Vc*d/100:2} − {=Vc*dK/100:2} = {Tn:2} N. (The density of L is not needed here; common mistake: adding the forces of both objects.)"],
          de: ["Am oberen Körper K wirkt die Auftriebskraft nach oben, die Gewichtskraft von K und der Zug des Fadens nach unten: F<sub>A,K</sub> = F<sub>G,K</sub> + T.", "F<sub>A,K</sub> = {=Vc*d} g · 10 / 1000 = {=Vc*d/100:2} N; F<sub>G,K</sub> = {=Vc*dK} g · 10 / 1000 = {=Vc*dK/100:2} N.", "T = {=Vc*d/100:2} − {=Vc*dK/100:2} = {Tn:2} N. (Die Dichte von L wird hier nicht gebraucht; häufiger Fehler: die Kräfte beider Körper addieren.)"],
        },
        figure: (v, f) => {
          const s = f.svg(260, 200);
          s.add(f.kapSivi(50, 20, 160, 160, 140, {}), f.cisimSekli(130, 70, 40, 34, "blok", { et: "K", size: 12 }), f.line(130, 87, 130, 118), f.cisimSekli(130, 135, 40, 34, "blok", { et: "L", size: 12 }), f.text(138, 103, "T", { a: "start", cls: "acc" }), f.text(130, 192, f.$("d") + " g/cm³", { size: 11, cls: "mut" }));
          s.add(f.text(58, 70, f.$("dK") + " g/cm³", { a: "start", size: 10, cls: "mut", halo: true }));
          return s;
        },
      },
      { // 5: ip kesilince cismin ilk ivmesi
        vars: { dc: { values: [0.2, 0.4, 0.5, 0.8] }, d: { values: [1, 1.2] }, a: "10 * (d - dc) / dc" },
        answer: "a", decimals: 1, unit: "m/s²",
        distractors: ["10 * (d - dc)", "10 * d / dc", "10 * (d - dc) / d", "10 * dc / d"],
        text: T(
          "Özkütlesi {dc} g/cm³ olan türdeş bir cisim, özkütlesi {d} g/cm³ olan sıvının bulunduğu kabın tabanına bir iple bağlanmış ve tamamen sıvının içinde dengededir. İp kesildiği anda cismin ivmesi kaç m/s² olur? (Sıvı direnci ihmal edilir, g = 10 m/s²)",
          "A uniform object of density {dc} g/cm³ is tied by a string to the bottom of a container of liquid with density {d} g/cm³ and is at rest completely under the surface. What is the acceleration of the object at the instant the string is cut, in m/s²? (Neglect fluid drag, g = 10 m/s²)",
          "Ein homogener Körper der Dichte {dc} g/cm³ ist mit einem Faden am Boden eines Gefäßes mit einer Flüssigkeit der Dichte {d} g/cm³ befestigt und ruht vollständig untergetaucht. Wie groß ist die Beschleunigung des Körpers in dem Moment, in dem der Faden durchtrennt wird, in m/s²? (Flüssigkeitswiderstand vernachlässigen, g = 10 m/s²)",
        ),
        steps: {
          tr: ["İp kesilince cisme yalnızca yukarı yönde kaldırma kuvveti ve aşağı yönde ağırlık etki eder: F<sub>net</sub> = F<sub>k</sub> − G = V · g · (d − d<sub>c</sub>).", "Kütle m = V · d<sub>c</sub> olduğundan a = F<sub>net</sub> / m = g · (d − d<sub>c</sub>) / d<sub>c</sub>.", "a = 10 · ({d} − {dc}) / {dc} = {a:1} m/s² (yukarı yönde). (Sık hata: paydaya d<sub>c</sub> yerine d yazmak.)"],
          en: ["When the string is cut only the buoyant force (up) and the weight (down) act: F<sub>net</sub> = F<sub>b</sub> − W = V · g · (ρ − ρ<sub>c</sub>).", "The mass is m = V · ρ<sub>c</sub>, so a = F<sub>net</sub> / m = g · (ρ − ρ<sub>c</sub>) / ρ<sub>c</sub>.", "a = 10 · ({d} − {dc}) / {dc} = {a:1} m/s² (upwards). (Common mistake: dividing by ρ instead of ρ<sub>c</sub>.)"],
          de: ["Nach dem Durchtrennen wirken nur die Auftriebskraft (nach oben) und die Gewichtskraft (nach unten): F<sub>res</sub> = F<sub>A</sub> − F<sub>G</sub> = V · g · (ρ − ρ<sub>K</sub>).", "Die Masse ist m = V · ρ<sub>K</sub>, also a = F<sub>res</sub> / m = g · (ρ − ρ<sub>K</sub>) / ρ<sub>K</sub>.", "a = 10 · ({d} − {dc}) / {dc} = {a:1} m/s² (nach oben). (Häufiger Fehler: durch ρ statt durch ρ<sub>K</sub> teilen.)"],
        },
        figure: (v, f) => {
          const s = f.svg(260, 200);
          s.add(f.kapSivi(50, 30, 160, 150, 128, {}), f.line(130, 180, 130, 126, "thin"), f.cisimSekli(130, 108, 50, 36, "blok"), f.line(122, 150, 138, 156, "ln thick"), f.line(122, 156, 138, 150, "ln thick"), f.arrow(184, 120, 184, 84, "acc"), f.text(184, 72, "a = ?", { cls: "acc" }));
          s.add(f.text(130, 192, f.$("d") + " g/cm³", { size: 11, cls: "mut" }), f.text(130, 108, f.$("dc") + " g/cm³", { size: 10, halo: true }));
          return s;
        },
      },
    ],
  });

  add({
    id: "fiz9-kaldirma-balon", topic: "kaldirma", grade: 9, level: 3,
    vars: { Vb: { values: [4, 6, 8, 10, 12] }, mb: { values: [1, 2, 3] }, ml: "Vb * (1.3 - 0.2) - mb" },
    where: "ml > 0.5",
    answer: "ml", decimals: 1, unit: "kg",
    distractors: ["Vb * 1.3 - mb", "Vb * 1.1", "Vb * 1.3", "Vb * 1.1 + mb"],
    text: T(
      "Hacmi {Vb} m³ olan bir balon helyum gazıyla dolduruluyor; balonun zarı ile ipinin toplam kütlesi {mb} kg olarak ölçülüyor. Balonun havada asılı kalması (yükselmemesi ve alçalmaması) için balona kaç kg kütleli yük bağlanmalıdır? (d<sub>hava</sub> = 1,3 kg/m³, d<sub>helyum</sub> = 0,2 kg/m³; yükün hacmi önemsenmiyor)",
      "A balloon of volume {Vb} m³ is filled with helium; the skin and string together have a mass of {mb} kg. What mass of load in kg must be attached so that the balloon hovers in the air (neither rises nor sinks)? (ρ<sub>air</sub> = 1.3 kg/m³, ρ<sub>helium</sub> = 0.2 kg/m³; ignore the volume of the load)",
      "Ein Ballon mit dem Volumen {Vb} m³ wird mit Helium gefüllt; Hülle und Schnur haben zusammen die Masse {mb} kg. Welche Last in kg muss man anhängen, damit der Ballon in der Luft schwebt (weder steigt noch sinkt)? (ρ<sub>Luft</sub> = 1,3 kg/m³, ρ<sub>Helium</sub> = 0,2 kg/m³; das Volumen der Last wird vernachlässigt)",
    ),
    scenarios: [
      { // 1: helyum balonu + yük (ana düzenek) — şekil
        figure: (v, f) => {
          const s = f.svg(220, 210);
          s.add(f.balonSekli(110, 70, 42, 52, { ip: 44, sepet: true, et: "He" }), f.kuvvetOku(190, 100, 50, "F_k", {}), f.text(14, 70, f.$("Vb") + " m³", { a: "start", size: 12, cls: "mut" }));
          s.add(f.text(126, 150, "m = ?", { a: "start", size: 12, halo: true }));
          return s;
        },
      },
      { // 2: ters soru: yük için gereken hacim
        vars: { Vb: { values: [4, 6, 8, 10] }, mb: { values: [1, 2, 3] }, ml: "Vb * (1.3 - 0.2) - mb" },
        where: "ml > 0.5",
        answer: "Vb", decimals: 0, unit: "m³",
        distractors: ["(mb + ml) / 1.3", "(mb + ml) / 0.2", "mb + ml", "(mb + ml) / 1.5"],
        text: T(
          "Zarı ve ipi birlikte {mb} kg kütleli olan bir balon helyum gazıyla doldurularak {ml} kg kütleli bir ölçüm cihazını havada asılı tutacak (yükselmeyecek ve alçalmayacak) biçimde hazırlanacaktır. Balonun hacmi en az kaç m³ olmalıdır? (d<sub>hava</sub> = 1,3 kg/m³, d<sub>helyum</sub> = 0,2 kg/m³; cihazın hacmi ihmal edilecektir)",
          "A balloon whose skin and string together have a mass of {mb} kg is to be filled with helium so that it holds a {ml} kg measuring instrument hanging in the air (neither rising nor sinking). What must the volume of the balloon be, in m³? (ρ<sub>air</sub> = 1.3 kg/m³, ρ<sub>helium</sub> = 0.2 kg/m³; ignore the volume of the instrument)",
          "Ein Ballon, dessen Hülle und Schnur zusammen {mb} kg wiegen, soll so mit Helium gefüllt werden, dass er ein Messgerät von {ml} kg in der Luft schwebend trägt (weder steigt noch sinkt). Welches Volumen in m³ muss der Ballon haben? (ρ<sub>Luft</sub> = 1,3 kg/m³, ρ<sub>Helium</sub> = 0,2 kg/m³; das Volumen des Geräts wird vernachlässigt)",
        ),
        steps: {
          tr: ["Asılı kalma koşulu: F<sub>k</sub> = (m<sub>helyum</sub> + m<sub>zar</sub> + m<sub>yük</sub>) · g; F<sub>k</sub> = V · d<sub>hava</sub> · g.", "V · 1,3 = V · 0,2 + {mb} + {ml} → V · (1,3 − 0,2) = {=mb+ml:1}.", "V = {=mb+ml:1} / 1,1 = {Vb} m³. (Sık hata: helyumun kütlesini unutup {=mb+ml:1} / 1,3 bulmak.)"],
          en: ["Hovering condition: F<sub>b</sub> = (m<sub>helium</sub> + m<sub>skin</sub> + m<sub>load</sub>) · g; F<sub>b</sub> = V · ρ<sub>air</sub> · g.", "V · 1.3 = V · 0.2 + {mb} + {ml} → V · (1.3 − 0.2) = {=mb+ml:1}.", "V = {=mb+ml:1} / 1.1 = {Vb} m³. (Common mistake: forgetting the helium's mass and getting {=mb+ml:1} / 1.3.)"],
          de: ["Schwebebedingung: F<sub>A</sub> = (m<sub>Helium</sub> + m<sub>Hülle</sub> + m<sub>Last</sub>) · g; F<sub>A</sub> = V · ρ<sub>Luft</sub> · g.", "V · 1,3 = V · 0,2 + {mb} + {ml} → V · (1,3 − 0,2) = {=mb+ml:1}.", "V = {=mb+ml:1} / 1,1 = {Vb} m³. (Häufiger Fehler: die Heliummasse vergessen und {=mb+ml:1} / 1,3 erhalten.)"],
        },
        figure: (v, f) => {
          const s = f.svg(220, 210);
          s.add(f.balonSekli(110, 70, 42, 52, { ip: 44, sepet: true, et: "He" }), f.text(14, 70, "V = ?", { a: "start", size: 12, cls: "mut" }), f.text(126, 150, f.$("ml") + " kg", { a: "start", size: 12, halo: true }));
          return s;
        },
      },
      { // 3: sıcak hava balonu (içerideki sıcak havanın özkütlesi)
        vars: { Vb: { values: [1000, 2000, 3000] }, ds: { values: [0.9, 1, 1.1] }, mb: { values: [150, 250, 300, 400] }, ml: "Vb * (1.3 - ds) - mb" },
        where: "ml > 50",
        text: T(
          "Hacmi {Vb} m³ olan bir sıcak hava balonunun içindeki sıcak havanın özkütlesi {ds} kg/m³'tür; balonun zarı, sepeti ve yakıtının toplam kütlesi {mb} kg'dır. Balonun havada asılı kalması (yükselmemesi ve alçalmaması) için sepetteki yolcu ve yükün toplam kütlesi kaç kg olmalıdır? (d<sub>hava</sub> = 1,3 kg/m³)",
          "The hot air inside a hot-air balloon of volume {Vb} m³ has a density of {ds} kg/m³; the envelope, basket and fuel together have a mass of {mb} kg. What must the total mass of passengers and cargo in the basket be, in kg, for the balloon to hover (neither rise nor sink)? (ρ<sub>air</sub> = 1.3 kg/m³)",
          "Die heiße Luft in einem Heißluftballon mit dem Volumen {Vb} m³ hat die Dichte {ds} kg/m³; Hülle, Korb und Brennstoff haben zusammen die Masse {mb} kg. Wie groß muss die Gesamtmasse von Passagieren und Fracht im Korb in kg sein, damit der Ballon schwebt (weder steigt noch sinkt)? (ρ<sub>Luft</sub> = 1,3 kg/m³)",
        ),
        steps: {
          tr: ["Kaldırma kuvveti, yerini aldığı soğuk havanın ağırlığıdır: F<sub>k</sub> = V · d<sub>hava</sub> · g = {Vb} · 1,3 · 10 = {=Vb*13:0} N.", "Asılı kalma: F<sub>k</sub> = (m<sub>sıcak hava</sub> + m<sub>zarf-sepet-yakıt</sub> + m<sub>yük</sub>) · g; sıcak havanın kütlesi {Vb} · {ds} = {=Vb*ds:0} kg.", "m<sub>yük</sub> = {=Vb*1.3:0} − {=Vb*ds:0} − {mb} = {ml:0} kg. (Sık hata: sıcak havanın kütlesini katmamak.)"],
          en: ["The buoyant force is the weight of the displaced cold air: F<sub>b</sub> = V · ρ<sub>air</sub> · g = {Vb} · 1.3 · 10 = {=Vb*13:0} N.", "Hovering: F<sub>b</sub> = (m<sub>hot air</sub> + m<sub>envelope, basket, fuel</sub> + m<sub>load</sub>) · g; the hot air has a mass of {Vb} · {ds} = {=Vb*ds:0} kg.", "m<sub>load</sub> = {=Vb*1.3:0} − {=Vb*ds:0} − {mb} = {ml:0} kg. (Common mistake: leaving out the mass of the hot air.)"],
          de: ["Die Auftriebskraft ist die Gewichtskraft der verdrängten kalten Luft: F<sub>A</sub> = V · ρ<sub>Luft</sub> · g = {Vb} · 1,3 · 10 = {=Vb*13:0} N.", "Schweben: F<sub>A</sub> = (m<sub>Heißluft</sub> + m<sub>Hülle, Korb, Brennstoff</sub> + m<sub>Last</sub>) · g; die Heißluft hat die Masse {Vb} · {ds} = {=Vb*ds:0} kg.", "m<sub>Last</sub> = {=Vb*1.3:0} − {=Vb*ds:0} − {mb} = {ml:0} kg. (Häufiger Fehler: die Masse der Heißluft weglassen.)"],
        },
        decimals: 0,
        distractors: ["Vb * 1.3 - mb", "Vb * (1.3 - ds)", "Vb * ds - mb", "Vb * (1.3 + ds) - mb"],
        figure: (v, f) => {
          const s = f.svg(220, 220);
          s.add(f.balonSekli(110, 64, 56, 62, { ip: 0 }), f.line(86, 124, 98, 150), f.line(134, 124, 122, 150), f.rect(94, 150, 32, 24, "obj", 3), f.rect(104, 124, 12, 8, "ghost"), f.text(110, 64, f.$("ds") + " kg/m³", { size: 11, halo: true }), f.text(110, 196, f.$("Vb") + " m³", { size: 12, cls: "mut" }), f.text(110, 162, "m", { size: 11, halo: true }));
          return s;
        },
      },
      { // 4: suyun içinde: hava torbasıyla batık sandığı kaldırma
        vars: { m: { values: [500, 1000, 2000] }, rr: { values: [2, 2.5, 4, 5] }, Vt: "m * (1 - 1 / rr) / 1000" },
        where: "m > 0",
        answer: "Vt", decimals: 3, unit: "m³",
        distractors: ["m / 1000", "m * (rr - 1) / 1000", "m / (rr * 1000)", "m * (1 + 1 / rr) / 1000"],
        text: T(
          "Deniz tabanında duran, kütlesi {m} kg ve özkütlesi {rr} g/cm³ olan türdeş bir taş blok, havayla şişirilen bir kaldırma torbası bağlanarak yüzeye çıkarılacaktır. Torbadaki havanın ve torbanın kütlesi ihmal edildiğine göre blokla birlikte askıda kalmaları için torbanın en az kaç m³ hacme şişirilmesi gerekir? (d<sub>su</sub> = 1 g/cm³ = 1000 kg/m³)",
          "A uniform stone block of mass {m} kg and density {rr} g/cm³ lies on the sea floor and is to be raised with an inflatable lift bag filled with air. Neglecting the mass of the air in the bag and of the bag itself, to what volume in m³ must the bag be inflated at least for the bag and block to just hang suspended? (ρ<sub>water</sub> = 1 g/cm³ = 1000 kg/m³)",
          "Ein homogener Steinblock der Masse {m} kg und der Dichte {rr} g/cm³ liegt auf dem Meeresboden und soll mit einem aufblasbaren, luftgefüllten Hebesack gehoben werden. Die Masse der Luft im Sack und des Sacks wird vernachlässigt. Auf welches Volumen in m³ muss der Sack mindestens aufgeblasen werden, damit Sack und Block gerade schweben? (ρ<sub>Wasser</sub> = 1 g/cm³ = 1000 kg/m³)",
        ),
        steps: {
          tr: ["Blok de torba da suyun içindedir: Sistem askıda iken toplam kaldırma kuvveti, bloğun ağırlığına eşittir: (V<sub>blok</sub> + V<sub>torba</sub>) · d<sub>su</sub> · g = m · g.", "V<sub>blok</sub> = m / d = {m} / {=rr*1000:0} = {=m/(rr*1000):3} m³; toplam hacim = m / d<sub>su</sub> = {m} / 1000 = {=m/1000:2} m³.", "V<sub>torba</sub> = {=m/1000:2} − {=m/(rr*1000):3} = {Vt:3} m³. (Sık hata: yalnızca m / 1000 yazmak, bloğun kendi kaldırmasını unutmak.)"],
          en: ["Both block and bag are underwater. With the system suspended, the total buoyant force equals the block's weight: (V<sub>block</sub> + V<sub>bag</sub>) · ρ<sub>water</sub> · g = m · g.", "V<sub>block</sub> = m / ρ = {m} / {=rr*1000:0} = {=m/(rr*1000):3} m³; total volume = m / ρ<sub>water</sub> = {m} / 1000 = {=m/1000:2} m³.", "V<sub>bag</sub> = {=m/1000:2} − {=m/(rr*1000):3} = {Vt:3} m³. (Common mistake: writing just m / 1000, forgetting the buoyancy of the block itself.)"],
          de: ["Block und Sack sind unter Wasser. Beim Schweben ist die gesamte Auftriebskraft gleich der Gewichtskraft des Blocks: (V<sub>Block</sub> + V<sub>Sack</sub>) · ρ<sub>Wasser</sub> · g = m · g.", "V<sub>Block</sub> = m / ρ = {m} / {=rr*1000:0} = {=m/(rr*1000):3} m³; Gesamtvolumen = m / ρ<sub>Wasser</sub> = {m} / 1000 = {=m/1000:2} m³.", "V<sub>Sack</sub> = {=m/1000:2} − {=m/(rr*1000):3} = {Vt:3} m³. (Häufiger Fehler: nur m / 1000 schreiben und den Auftrieb des Blocks selbst vergessen.)"],
        },
        figure: (v, f) => {
          const s = f.svg(260, 220);
          s.add(f.rect(20, 40, 220, 150, "liq"), f.line(20, 40, 240, 40, "liq-edge"), f.line(10, 190, 250, 190, "ln thick"), f.cisimSekli(130, 168, 60, 44, "tas", { et: "m", size: 12 }), f.balonSekli(130, 84, 32, 36, { cls: "ghost" }), f.line(130, 128, 130, 146), f.text(130, 84, "?", { size: 14 }), f.text(222, 30, f.t({ tr: "su", en: "water", de: "Wasser" }), { a: "end", size: 11, cls: "mut" }));
          return s;
        },
      },
      { // 5: dağ irtifasında seyrek hava
        vars: { Vb: { values: [4, 6, 8, 10, 12] }, mb: { values: [1, 2, 3] }, dh: { values: [0.9, 1] }, ml: "Vb * (dh - 0.2) - mb" },
        where: "ml > 0.5",
        text: T(
          "Hacmi {Vb} m³ olan, zarı ve ipi toplam {mb} kg kütleli bir balon, yükseklik nedeniyle havanın özkütlesinin {dh} kg/m³ olduğu bir dağ yamacında helyumla dolduruluyor. Balonun havada asılı kalması için balona kaç kg kütleli yük bağlanmalıdır? (d<sub>helyum</sub> = 0,2 kg/m³; yükün hacmi ihmal edilecektir)",
          "A balloon of volume {Vb} m³ whose skin and string have a total mass of {mb} kg is filled with helium on a mountain slope where, because of the altitude, the density of the air is {dh} kg/m³. What mass of load in kg must be attached so that the balloon hovers in the air? (ρ<sub>helium</sub> = 0.2 kg/m³; ignore the volume of the load)",
          "Ein Ballon mit dem Volumen {Vb} m³, dessen Hülle und Schnur zusammen {mb} kg wiegen, wird an einem Berghang mit Helium gefüllt, wo die Luftdichte wegen der Höhe {dh} kg/m³ beträgt. Welche Last in kg muss angehängt werden, damit der Ballon schwebt? (ρ<sub>Helium</sub> = 0,2 kg/m³; das Volumen der Last wird vernachlässigt)",
        ),
        steps: {
          tr: ["Yükseklikte hava seyrektir; kaldırma kuvveti yerini aldığı havanın ağırlığıdır: F<sub>k</sub> = V · d<sub>hava</sub> · g = {Vb} · {dh} · 10 = {=Vb*dh*10:1} N.", "Asılı kalma: F<sub>k</sub> = (m<sub>helyum</sub> + m<sub>zar</sub> + m<sub>yük</sub>) · g; helyumun kütlesi {Vb} · 0,2 = {=Vb*0.2:1} kg.", "m<sub>yük</sub> = {=Vb*dh:1} − {=Vb*0.2:1} − {mb} = {ml:1} kg. (Sık hata: deniz seviyesindeki 1,3 kg/m³ değerini kullanmak.)"],
          en: ["The air is thinner at altitude; the buoyant force is the weight of the displaced air: F<sub>b</sub> = V · ρ<sub>air</sub> · g = {Vb} · {dh} · 10 = {=Vb*dh*10:1} N.", "Hovering: F<sub>b</sub> = (m<sub>helium</sub> + m<sub>skin</sub> + m<sub>load</sub>) · g; the helium has a mass of {Vb} · 0.2 = {=Vb*0.2:1} kg.", "m<sub>load</sub> = {=Vb*dh:1} − {=Vb*0.2:1} − {mb} = {ml:1} kg. (Common mistake: using the sea-level value 1.3 kg/m³.)"],
          de: ["In der Höhe ist die Luft dünner; die Auftriebskraft ist die Gewichtskraft der verdrängten Luft: F<sub>A</sub> = V · ρ<sub>Luft</sub> · g = {Vb} · {dh} · 10 = {=Vb*dh*10:1} N.", "Schweben: F<sub>A</sub> = (m<sub>Helium</sub> + m<sub>Hülle</sub> + m<sub>Last</sub>) · g; das Helium hat die Masse {Vb} · 0,2 = {=Vb*0.2:1} kg.", "m<sub>Last</sub> = {=Vb*dh:1} − {=Vb*0.2:1} − {mb} = {ml:1} kg. (Häufiger Fehler: den Meeresspiegelwert 1,3 kg/m³ verwenden.)"],
        },
        decimals: 1,
        distractors: ["Vb * 1.3 - Vb * 0.2 - mb", "Vb * dh - mb", "Vb * dh", "Vb * (dh + 0.2) - mb"],
        figure: (v, f) => {
          const s = f.svg(260, 210);
          s.add(f.poly([[0, 200], [60, 150], [100, 172], [170, 110], [260, 200]], "obj"), f.balonSekli(110, 46, 32, 38, { ip: 24, sepet: true, et: "He", size: 11 }), f.text(250, 40, f.$("dh") + " kg/m³", { a: "end", size: 11, cls: "mut" }));
          s.add(f.text(126, 108, "m", { a: "start", size: 11, halo: true }));
          return s;
        },
      },
    ],
  });

  add({
    id: "fiz9-kaldirma-siralama", topic: "kaldirma", grade: 9, level: 2,
    vars: { dS: { values: [1, 1.2] }, dK: { values: [0.5, 0.8, 1, 1.2, 1.5, 2] }, dL: { values: [0.5, 0.8, 1, 1.2, 1.5, 2] }, dM: { values: [0.5, 0.8, 1, 1.2, 1.5, 2] } },
    where: "dK != dL || dL != dM",
    items: { K: "min(dK, dS)", L: "min(dL, dS)", M: "min(dM, dS)" },
    symbol: "F",
    text: T(
      "Hacimleri eşit, türdeş K, L ve M cisimlerinin özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³ ve {dM} g/cm³ olarak veriliyor. Cisimler özkütlesi {dS} g/cm³ olan sıvının bulunduğu derin bir kaba bırakılıyor. Dengeye geldiklerinde cisimlere etki eden kaldırma kuvvetleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir?",
      "Uniform objects K, L and M have equal volumes and densities of {dK} g/cm³, {dL} g/cm³ and {dM} g/cm³. They are released into a deep container of liquid with density {dS} g/cm³. Once they are at rest, how are the buoyant forces F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> related?",
      "Die homogenen Körper K, L und M haben gleiches Volumen und die Dichten {dK} g/cm³, {dL} g/cm³ und {dM} g/cm³. Sie werden in ein tiefes Gefäß mit einer Flüssigkeit der Dichte {dS} g/cm³ gegeben. Wie verhalten sich die Auftriebskräfte F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub>, wenn sie zur Ruhe gekommen sind?",
    ),
    scenarios: [
      {}, // 1: eşit hacimli cisimler, kaldırma kuvvetleri
      { // 2: eşit KÜTLELİ cisimler
        vars: { dS: { values: [1, 1.2] }, dK: { values: [0.5, 0.8, 1.5, 2, 2.5, 4] }, dL: { values: [0.5, 0.8, 1.5, 2, 2.5, 4] }, dM: { values: [0.5, 0.8, 1.5, 2, 2.5, 4] } },
        where: "dK != dL || dL != dM",
        items: { K: "min(1, dS / dK)", L: "min(1, dS / dL)", M: "min(1, dS / dM)" },
        text: T(
          "Üç parçanın (K, L, M) kütleleri birbirine eşittir; parçalar aynı maddeden yapılmadığı için özkütleleri {dK} g/cm³, {dL} g/cm³ ve {dM} g/cm³'tür. Parçalar, içinde {dS} g/cm³ özkütleli sıvı bulunan derin bir kaba teker teker bırakılıp dengeye gelince her birine etki eden kaldırma kuvvetleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir?",
          "Uniform objects K, L and M have equal masses and densities of {dK} g/cm³, {dL} g/cm³ and {dM} g/cm³. They are released into a deep container of liquid with density {dS} g/cm³. Once they are at rest, how are the buoyant forces F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> related?",
          "Die homogenen Körper K, L und M haben gleiche Massen und die Dichten {dK} g/cm³, {dL} g/cm³ und {dM} g/cm³. Sie werden in ein tiefes Gefäß mit einer Flüssigkeit der Dichte {dS} g/cm³ gegeben. Wie verhalten sich die Auftriebskräfte F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub>, wenn sie zur Ruhe gekommen sind?",
        ),
        steps: {
          tr: ["Kütleler eşit olduğundan ağırlıklar eşittir. Yüzen ya da askıda kalan cisimde F<sub>k</sub> = G; batan cisimde F<sub>k</sub> = V · d<sub>sıvı</sub> · g = (m / d<sub>cisim</sub>) · d<sub>sıvı</sub> · g < G.", "Oranlar F<sub>k</sub> / G: K için {=min(1,dS/dK):2}, L için {=min(1,dS/dL):2}, M için {=min(1,dS/dM):2} (d<sub>cisim</sub> ≤ d<sub>sıvı</sub> ise 1; değilse d<sub>sıvı</sub> / d<sub>cisim</sub>).", "Bu oranlar karşılaştırılarak kuvvetler sıralanır. (Sık hata: hacimler eşitmiş gibi özkütleyi doğrudan karşılaştırmak.)"],
          en: ["The masses are equal, so the weights are equal. For a floating or suspended object F<sub>b</sub> = W; for a sunk object F<sub>b</sub> = V · ρ<sub>liquid</sub> · g = (m / ρ<sub>object</sub>) · ρ<sub>liquid</sub> · g < W.", "Ratios F<sub>b</sub> / W: K gives {=min(1,dS/dK):2}, L gives {=min(1,dS/dL):2}, M gives {=min(1,dS/dM):2} (1 if ρ<sub>object</sub> ≤ ρ<sub>liquid</sub>; otherwise ρ<sub>liquid</sub> / ρ<sub>object</sub>).", "Comparing these ratios gives the order of the forces. (Common mistake: comparing the densities directly as if the volumes were equal.)"],
          de: ["Die Massen sind gleich, also auch die Gewichtskräfte. Beim Schwimmen oder Schweben ist F<sub>A</sub> = F<sub>G</sub>; beim Sinken F<sub>A</sub> = V · ρ<sub>Fl</sub> · g = (m / ρ<sub>K</sub>) · ρ<sub>Fl</sub> · g < F<sub>G</sub>.", "Verhältnisse F<sub>A</sub> / F<sub>G</sub>: K ergibt {=min(1,dS/dK):2}, L ergibt {=min(1,dS/dL):2}, M ergibt {=min(1,dS/dM):2} (1, wenn ρ<sub>K</sub> ≤ ρ<sub>Fl</sub>; sonst ρ<sub>Fl</sub> / ρ<sub>K</sub>).", "Der Vergleich dieser Verhältnisse ergibt die Reihenfolge der Kräfte. (Häufiger Fehler: die Dichten direkt vergleichen, als wären die Volumina gleich.)"],
        },
      },
      { // 3: dinamometre okumaları (tamamen batık, eşit hacim)
        vars: { dS: { values: [1, 1.2] }, dK: { values: [1.5, 2, 2.5, 3, 4] }, dL: { values: [1.5, 2, 2.5, 3, 4] }, dM: { values: [1.5, 2, 2.5, 3, 4] } },
        where: "dK != dL || dL != dM",
        items: { K: "dK - dS", L: "dL - dS", M: "dM - dS" },
        symbol: "T",
        text: T(
          "Hacimleri eşit, türdeş K, L ve M metal cisimlerinin özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³ ve {dM} g/cm³'tür. Cisimler sırayla dinamometreye asılıp özkütlesi {dS} g/cm³ olan sıvıya tamamen daldırılıyor ve dinamometre okumaları T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> kaydediliyor. Bu okumalar arasındaki ilişki nedir?",
          "Uniform metal objects K, L and M of equal volume have densities of {dK} g/cm³, {dL} g/cm³ and {dM} g/cm³. Each is hung from a spring scale in turn and completely immersed in a liquid of density {dS} g/cm³, and the readings T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub> are recorded. How are these readings related?",
          "Die homogenen Metallkörper K, L und M gleichen Volumens haben die Dichten {dK} g/cm³, {dL} g/cm³ und {dM} g/cm³. Jeder wird nacheinander an einen Kraftmesser gehängt und vollständig in eine Flüssigkeit der Dichte {dS} g/cm³ getaucht; die Anzeigen T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub> werden notiert. Wie verhalten sich diese Anzeigen?",
        ),
        steps: {
          tr: ["Cisimler sıvıdan yoğun olduğundan tamamen batıktır; dinamometre okuması T = G − F<sub>k</sub> = V · g · (d<sub>cisim</sub> − d<sub>sıvı</sub>).", "Hacimler eşit olduğundan okuma (d<sub>cisim</sub> − d<sub>sıvı</sub>) ile orantılıdır: K için {=dK-dS:2}, L için {=dL-dS:2}, M için {=dM-dS:2}.", "Bu farklar karşılaştırılarak okumalar sıralanır. (Sık hata: kaldırma kuvvetinin cisimlerde farklı olduğunu sanmak; F<sub>k</sub> üçünde de aynıdır.)"],
          en: ["The objects are denser than the liquid, so they are completely submerged; the reading is T = W − F<sub>b</sub> = V · g · (ρ<sub>object</sub> − ρ<sub>liquid</sub>).", "With equal volumes the reading is proportional to (ρ<sub>object</sub> − ρ<sub>liquid</sub>): K gives {=dK-dS:2}, L gives {=dL-dS:2}, M gives {=dM-dS:2}.", "Comparing these differences gives the order of the readings. (Common mistake: thinking the buoyant force differs between the objects; F<sub>b</sub> is the same for all three.)"],
          de: ["Die Körper sind dichter als die Flüssigkeit und daher vollständig eingetaucht; die Anzeige ist T = F<sub>G</sub> − F<sub>A</sub> = V · g · (ρ<sub>K</sub> − ρ<sub>Fl</sub>).", "Bei gleichen Volumina ist die Anzeige proportional zu (ρ<sub>K</sub> − ρ<sub>Fl</sub>): K ergibt {=dK-dS:2}, L ergibt {=dL-dS:2}, M ergibt {=dM-dS:2}.", "Der Vergleich dieser Differenzen ergibt die Reihenfolge der Anzeigen. (Häufiger Fehler: zu glauben, die Auftriebskraft sei bei den Körpern verschieden; F<sub>A</sub> ist bei allen dreien gleich.)"],
        },
      },
      { // 4: aynı cisim üç sıvıda yüzer: batan hacimler
        vars: { dX: { values: [0.8, 1, 1.2, 1.5, 2] }, dY: { values: [0.8, 1, 1.2, 1.5, 2] }, dZ: { values: [0.8, 1, 1.2, 1.5, 2] }, dc: { values: [0.5] } },
        where: "dX != dY || dY != dZ",
        items: { X: "1 / dX", Y: "1 / dY", Z: "1 / dZ" },
        symbol: "V",
        text: T(
          "Özkütlesi {dc} g/cm³ olan türdeş bir tahta blok, özkütleleri sırasıyla {dX} g/cm³, {dY} g/cm³ ve {dZ} g/cm³ olan X, Y ve Z sıvılarında ayrı ayrı yüzdürülüyor. Bloğun bu sıvılarda sıvının içinde kalan hacimleri V<sub>X</sub>, V<sub>Y</sub> ve V<sub>Z</sub> arasındaki ilişki nedir?",
          "A uniform wooden block of density {dc} g/cm³ is floated separately in liquids X, Y and Z of densities {dX} g/cm³, {dY} g/cm³ and {dZ} g/cm³. How are the submerged volumes V<sub>X</sub>, V<sub>Y</sub> and V<sub>Z</sub> of the block in these liquids related?",
          "Ein homogener Holzblock der Dichte {dc} g/cm³ schwimmt nacheinander in den Flüssigkeiten X, Y und Z der Dichten {dX} g/cm³, {dY} g/cm³ und {dZ} g/cm³. Wie verhalten sich die eingetauchten Volumina V<sub>X</sub>, V<sub>Y</sub> und V<sub>Z</sub> des Blocks in diesen Flüssigkeiten?",
        ),
        steps: {
          tr: ["Blok her sıvıda yüzer (d<sub>blok</sub> = {dc} g/cm³ en küçük özkütledir), bu yüzden F<sub>k</sub> = G sabittir: V<sub>batan</sub> · d<sub>sıvı</sub> · g = G.", "V<sub>batan</sub> = G / (d<sub>sıvı</sub> · g) ∝ 1 / d<sub>sıvı</sub>: X için {=1/dX:2}, Y için {=1/dY:2}, Z için {=1/dZ:2} (birimsiz oran).", "Sıvı ne kadar yoğunsa blok o kadar az batar; sıralama özkütlelerin tersidir. (Sık hata: özkütlesi büyük sıvıda daha çok batacağını sanmak.)"],
          en: ["The block floats in every liquid (ρ<sub>block</sub> = {dc} g/cm³ is the smallest density), so F<sub>b</sub> = W is constant: V<sub>sub</sub> · ρ<sub>liquid</sub> · g = W.", "V<sub>sub</sub> = W / (ρ<sub>liquid</sub> · g) ∝ 1 / ρ<sub>liquid</sub>: {=1/dX:2} for X, {=1/dY:2} for Y, {=1/dZ:2} for Z (unitless ratio).", "The denser the liquid, the less the block sinks in; the order is the inverse of the densities. (Common mistake: thinking it sinks deeper in the denser liquid.)"],
          de: ["Der Block schwimmt in jeder Flüssigkeit (ρ<sub>Block</sub> = {dc} g/cm³ ist die kleinste Dichte), also ist F<sub>A</sub> = F<sub>G</sub> konstant: V<sub>ein</sub> · ρ<sub>Fl</sub> · g = F<sub>G</sub>.", "V<sub>ein</sub> = F<sub>G</sub> / (ρ<sub>Fl</sub> · g) ∝ 1 / ρ<sub>Fl</sub>: X ergibt {=1/dX:2}, Y ergibt {=1/dY:2}, Z ergibt {=1/dZ:2} (einheitenloses Verhältnis).", "Je dichter die Flüssigkeit, desto weniger taucht der Block ein; die Reihenfolge ist die Umkehrung der Dichten. (Häufiger Fehler: zu glauben, er tauche in der dichteren Flüssigkeit tiefer ein.)"],
        },
      },
      { // 5: tabana bağlı hafif cisimlerin ip gerilmeleri
        vars: { dS: { values: [1, 1.2] }, dK: { values: [0.2, 0.4, 0.5, 0.6, 0.8] }, dL: { values: [0.2, 0.4, 0.5, 0.6, 0.8] }, dM: { values: [0.2, 0.4, 0.5, 0.6, 0.8] } },
        where: "dK != dL || dL != dM",
        items: { K: "dS - dK", L: "dS - dL", M: "dS - dM" },
        symbol: "T",
        text: T(
          "Hacimleri eşit, türdeş K, L ve M cisimlerinin özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³ ve {dM} g/cm³'tür. Cisimler, her biri ayrı bir iple özkütlesi {dS} g/cm³ olan sıvının bulunduğu kabın tabanına bağlanıyor ve tamamen sıvı içinde dengede duruyor. İplerdeki gerilme kuvvetleri T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir?",
          "Uniform objects K, L and M of equal volume have densities of {dK} g/cm³, {dL} g/cm³ and {dM} g/cm³. Each is tied by its own string to the bottom of a container of liquid with density {dS} g/cm³ and stays at rest completely under the surface. How are the tensions T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub> in the strings related?",
          "Die homogenen Körper K, L und M gleichen Volumens haben die Dichten {dK} g/cm³, {dL} g/cm³ und {dM} g/cm³. Jeder ist mit einem eigenen Faden am Boden eines Gefäßes mit einer Flüssigkeit der Dichte {dS} g/cm³ befestigt und ruht vollständig untergetaucht. Wie verhalten sich die Fadenkräfte T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub>?",
        ),
        steps: {
          tr: ["Her cisimde yukarı yönde F<sub>k</sub>, aşağı yönde G ve T etki eder: T = F<sub>k</sub> − G = V · g · (d<sub>sıvı</sub> − d<sub>cisim</sub>).", "Hacimler eşit olduğundan T, (d<sub>sıvı</sub> − d<sub>cisim</sub>) ile orantılıdır: K için {=dS-dK:2}, L için {=dS-dL:2}, M için {=dS-dM:2}.", "Cisim ne kadar hafifse ip o kadar gergindir. (Sık hata: kaldırma kuvvetinin cisimlere göre değiştiğini sanmak; F<sub>k</sub> üçünde de aynıdır.)"],
          en: ["On each object F<sub>b</sub> acts upwards and W and T downwards: T = F<sub>b</sub> − W = V · g · (ρ<sub>liquid</sub> − ρ<sub>object</sub>).", "With equal volumes T is proportional to (ρ<sub>liquid</sub> − ρ<sub>object</sub>): K gives {=dS-dK:2}, L gives {=dS-dL:2}, M gives {=dS-dM:2}.", "The lighter the object, the tauter the string. (Common mistake: thinking the buoyant force differs between the objects; F<sub>b</sub> is the same for all three.)"],
          de: ["An jedem Körper wirkt F<sub>A</sub> nach oben, F<sub>G</sub> und T nach unten: T = F<sub>A</sub> − F<sub>G</sub> = V · g · (ρ<sub>Fl</sub> − ρ<sub>K</sub>).", "Bei gleichen Volumina ist T proportional zu (ρ<sub>Fl</sub> − ρ<sub>K</sub>): K ergibt {=dS-dK:2}, L ergibt {=dS-dL:2}, M ergibt {=dS-dM:2}.", "Je leichter der Körper, desto straffer der Faden. (Häufiger Fehler: zu glauben, die Auftriebskraft sei bei den Körpern verschieden; F<sub>A</sub> ist bei allen dreien gleich.)"],
        },
      },
    ],
  });

  add({
    id: "fiz9-kaldirma-sivi-ozkutle", topic: "kaldirma", grade: 9, level: 2,
    vars: {
      G: { values: [20, 30, 40, 60] }, Lw: { values: [4, 5, 8, 10] }, dl: { values: [0.6, 0.7, 0.8, 0.9, 1.2, 1.5] },
      G1: "G - Lw", G2: "G - Lw * dl",
    },
    where: "G / Lw > max(dl, 1) + 0.5",
    answer: "dl", unit: "g/cm³",
    distractors: ["(G - G1) / (G - G2)", "G2 / G1", "G1 / G2", "G / G2"],
    text: T(
      "Bir taş parçası dinamometreye asılıyor. Dinamometre taş havadayken {G} N, taş suya tamamen daldırıldığında {G1} N, X sıvısına tamamen daldırıldığında ise {G2} N değerini gösteriyor. X sıvısının özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³)",
      "A stone hangs from a spring balance. The balance reads {G} N in air, {G1} N with the stone completely in water and {G2} N with it completely in liquid X. What is the density of liquid X in g/cm³? (ρ<sub>water</sub> = 1 g/cm³)",
      "Ein Stein hängt an einem Federkraftmesser. Er zeigt in Luft {G} N, vollständig in Wasser {G1} N und vollständig in der Flüssigkeit X {G2} N an. Wie groß ist die Dichte von X in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³)",
    ),
    scenarios: [
      {}, // 1: dinamometre: havada, suda, X sıvısında
      { // 2: taşırma kabı: taşan X sıvısının kütlesi
        vars: { V: { values: [100, 200, 250, 400] }, dl: { values: [0.8, 0.9, 1.2, 1.5] }, mx: "V * dl" },
        where: "V > 0",
        answer: "dl", decimals: 2, unit: "g/cm³",
        distractors: ["mx / (V + 100)", "V / mx", "mx * V / 1000", "mx / (2 * V)"],
        text: T(
          "Hacmi {V} cm³ olan bir cam parçası, ağzına kadar X sıvısı dolu bir taşırma kabına tamamen daldırılıyor ve kaptan taşan X sıvısı bir kapta toplanıyor; toplanan sıvının kütlesi {mx} g ölçülüyor. X sıvısının özkütlesi kaç g/cm³'tür?",
          "A piece of glass of volume {V} cm³ is completely lowered into an overflow can filled to the brim with liquid X, and the overflowing liquid X is collected in a cup; the collected liquid has a mass of {mx} g. What is the density of liquid X in g/cm³?",
          "Ein Glasstück mit dem Volumen {V} cm³ wird vollständig in ein bis zum Rand mit Flüssigkeit X gefülltes Überlaufgefäß getaucht, und die überlaufende Flüssigkeit X wird in einem Becher aufgefangen; die aufgefangene Flüssigkeit hat die Masse {mx} g. Wie groß ist die Dichte der Flüssigkeit X in g/cm³?",
        ),
        steps: {
          tr: ["Cisim tamamen battığı için taşan sıvının hacmi, cismin hacmine eşittir: V<sub>taşan</sub> = {V} cm³.", "Özkütle, kütlenin hacme oranıdır: d = m / V.", "d = {mx} / {V} = {dl:2} g/cm³. (Sık hata: cismin kütlesini ya da suyun özkütlesini karıştırmak.)"],
          en: ["The object is fully submerged, so the volume of the overflowed liquid equals the volume of the object: V<sub>overflow</sub> = {V} cm³.", "Density is mass divided by volume: ρ = m / V.", "ρ = {mx} / {V} = {dl:2} g/cm³. (Common mistake: mixing up the mass of the object or the density of water.)"],
          de: ["Der Körper ist vollständig eingetaucht, also ist das Volumen der übergelaufenen Flüssigkeit gleich dem Körpervolumen: V<sub>Überlauf</sub> = {V} cm³.", "Dichte ist Masse durch Volumen: ρ = m / V.", "ρ = {mx} / {V} = {dl:2} g/cm³. (Häufiger Fehler: die Masse des Körpers oder die Dichte von Wasser verwechseln.)"],
        },
      },
      { // 3: aynı cisim suda ve X sıvısında yüzüyor: batan hacim yüzdeleri
        vars: { p1: { values: [50, 60, 75, 80] }, p2: { values: [40, 50, 60, 75, 80, 100] }, dl: "p1 / p2" },
        where: ["abs(dl * 100 - round(dl * 100)) < 0.000001", "dl != 1", "dl >= 0.6", "dl <= 1.6"],
        answer: "dl", decimals: 2, unit: "g/cm³",
        distractors: ["p2 / p1", "p1 / 100", "p2 / 100", "(p1 + p2) / 100"],
        text: T(
          "Türdeş bir tahta blok suda yüzerken hacminin yüzde {p1} kadarı suyun içinde kalıyor. Aynı blok X sıvısında yüzdürüldüğünde hacminin yüzde {p2} kadarı sıvının içinde kalıyor. X sıvısının özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³)",
          "A uniform wooden block floating in water has {p1}% of its volume under the surface. When the same block floats in liquid X, {p2}% of its volume is under the surface. What is the density of liquid X in g/cm³? (ρ<sub>water</sub> = 1 g/cm³)",
          "Ein homogener Holzblock schwimmt im Wasser mit {p1} % seines Volumens unter der Oberfläche. Schwimmt derselbe Block in Flüssigkeit X, liegen {p2} % seines Volumens unter der Oberfläche. Wie groß ist die Dichte der Flüssigkeit X in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³)",
        ),
        steps: {
          tr: ["Blok her iki sıvıda da yüzer: F<sub>k</sub> = G aynıdır. V<sub>batan,su</sub> · d<sub>su</sub> = V<sub>batan,X</sub> · d<sub>X</sub>.", "V<sub>batan</sub> hacmin yüzdesi olarak: {p1} · 1 = {p2} · d<sub>X</sub>.", "d<sub>X</sub> = {p1} / {p2} = {dl:2} g/cm³. (Sık hata: oranı ters yazmak; daha az batan blok daha yoğun sıvıdadır.)"],
          en: ["The block floats in both liquids: F<sub>b</sub> = W is the same. V<sub>sub,water</sub> · ρ<sub>water</sub> = V<sub>sub,X</sub> · ρ<sub>X</sub>.", "With the submerged volume as a percentage: {p1} · 1 = {p2} · ρ<sub>X</sub>.", "ρ<sub>X</sub> = {p1} / {p2} = {dl:2} g/cm³. (Common mistake: inverting the ratio; the block that sinks in less is in the denser liquid.)"],
          de: ["Der Block schwimmt in beiden Flüssigkeiten: F<sub>A</sub> = F<sub>G</sub> ist gleich. V<sub>ein,W</sub> · ρ<sub>W</sub> = V<sub>ein,X</sub> · ρ<sub>X</sub>.", "Mit dem eingetauchten Volumen in Prozent: {p1} · 1 = {p2} · ρ<sub>X</sub>.", "ρ<sub>X</sub> = {p1} / {p2} = {dl:2} g/cm³. (Häufiger Fehler: das Verhältnis umdrehen; der Block, der weniger eintaucht, liegt in der dichteren Flüssigkeit.)"],
        },
      },
      { // 4: dinamometre yalnız X'te, cismin özkütlesi biliniyor
        vars: { G: { values: [20, 30, 40, 60] }, dc: { values: [2, 2.5, 4, 5] }, dl: { values: [0.8, 1.2, 1.5] }, G2: "G * (1 - dl / dc)" },
        where: "G2 == round(G2 * 2) / 2",
        answer: "dl", decimals: 1, unit: "g/cm³",
        distractors: ["dc * G2 / G", "dc * (G - G2)", "G2 / (G - G2)", "dc * G / G2"],
        text: T(
          "Özkütlesi {dc} g/cm³ olan türdeş bir cisim dinamometreye asıldığında dinamometre havada {G} N, X sıvısına tamamen daldırıldığında {G2} N gösteriyor. X sıvısının özkütlesi kaç g/cm³'tür?",
          "A uniform object of density {dc} g/cm³ hangs from a spring scale; the scale reads {G} N in air and {G2} N when the object is completely immersed in liquid X. What is the density of liquid X in g/cm³?",
          "Ein homogener Körper der Dichte {dc} g/cm³ hängt an einem Kraftmesser; dieser zeigt in Luft {G} N und bei vollständigem Eintauchen in die Flüssigkeit X {G2} N an. Wie groß ist die Dichte der Flüssigkeit X in g/cm³?",
        ),
        steps: {
          tr: ["Kaldırma kuvveti, okumadaki azalmadır: F<sub>k</sub> = {G} − {G2} = {=G-G2:1} N.", "Tamamen batık cisimde F<sub>k</sub> / G = d<sub>X</sub> / d<sub>cisim</sub> → d<sub>X</sub> = d<sub>cisim</sub> · F<sub>k</sub> / G.", "d<sub>X</sub> = {dc} · {=G-G2:1} / {G} = {dl:1} g/cm³. (Sık hata: oranı ters kurmak.)"],
          en: ["The buoyant force is the decrease in the reading: F<sub>b</sub> = {G} − {G2} = {=G-G2:1} N.", "For a fully submerged object F<sub>b</sub> / W = ρ<sub>X</sub> / ρ<sub>object</sub> → ρ<sub>X</sub> = ρ<sub>object</sub> · F<sub>b</sub> / W.", "ρ<sub>X</sub> = {dc} · {=G-G2:1} / {G} = {dl:1} g/cm³. (Common mistake: inverting the ratio.)"],
          de: ["Die Auftriebskraft ist die Abnahme der Anzeige: F<sub>A</sub> = {G} − {G2} = {=G-G2:1} N.", "Beim vollständig eingetauchten Körper gilt F<sub>A</sub> / F<sub>G</sub> = ρ<sub>X</sub> / ρ<sub>K</sub> → ρ<sub>X</sub> = ρ<sub>K</sub> · F<sub>A</sub> / F<sub>G</sub>.", "ρ<sub>X</sub> = {dc} · {=G-G2:1} / {G} = {dl:1} g/cm³. (Häufiger Fehler: das Verhältnis umdrehen.)"],
        },
      },
      { // 5: terazideki kap: cisim daldırılınca terazi okuması artışı
        vars: { dm: { values: [100, 200, 250, 400] }, dl: { values: [0.8, 0.9, 1.2, 1.25, 1.5] }, dx: "dm * dl" },
        where: "dx == round(dx)",
        answer: "dl", decimals: 2, unit: "g/cm³",
        distractors: ["dm / dx", "dx / (dm + 100)", "dx / 100", "(dx + dm) / dm"],
        text: T(
          "Terazi üzerindeki bir su kabına, dinamometreye asılı bir cisim kabın tabanına değmeden tamamen daldırıldığında terazinin okuması {dm} g artıyor. Aynı cisim aynı kaptaki X sıvısına (kap bu kez X ile dolu) aynı biçimde daldırıldığında terazinin okuması {dx} g artıyor. X sıvısının özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³)",
          "When an object hanging from a spring scale is completely lowered into a container of water on a balance without touching the bottom, the balance reading increases by {dm} g. When the same object is lowered in the same way into the same container filled with liquid X, the reading increases by {dx} g. What is the density of liquid X in g/cm³? (ρ<sub>water</sub> = 1 g/cm³)",
          "Wird ein am Kraftmesser hängender Körper vollständig, ohne den Boden zu berühren, in ein Wassergefäß auf einer Waage getaucht, steigt die Anzeige der Waage um {dm} g. Wird derselbe Körper auf dieselbe Weise in dasselbe, nun mit Flüssigkeit X gefüllte Gefäß getaucht, steigt die Anzeige um {dx} g. Wie groß ist die Dichte der Flüssigkeit X in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³)",
        ),
        steps: {
          tr: ["Teraziye iletilen artış, sıvının cisme uyguladığı kaldırma kuvvetine eşittir (etki–tepki): suda {dm} g, X'te {dx} g kütlenin ağırlığı kadar.", "Cisim her iki sıvıda tamamen battığı için F<sub>k</sub> = V · d · g: artışlar özkütleyle orantılıdır.", "d<sub>X</sub> = d<sub>su</sub> · {dx} / {dm} = {dl:2} g/cm³. (Sık hata: cismin ağırlığını işleme katmak.)"],
          en: ["The increase passed on to the balance equals the buoyant force the liquid exerts on the object (action–reaction): the weight of {dm} g in water and {dx} g in X.", "The object is fully submerged in both liquids, so F<sub>b</sub> = V · ρ · g: the increases are proportional to the density.", "ρ<sub>X</sub> = ρ<sub>water</sub> · {dx} / {dm} = {dl:2} g/cm³. (Common mistake: including the object's weight.)"],
          de: ["Die an die Waage weitergegebene Zunahme entspricht der Auftriebskraft, die die Flüssigkeit auf den Körper ausübt (actio–reactio): die Gewichtskraft von {dm} g in Wasser und {dx} g in X.", "Der Körper ist in beiden Flüssigkeiten vollständig eingetaucht, also F<sub>A</sub> = V · ρ · g: die Zunahmen sind der Dichte proportional.", "ρ<sub>X</sub> = ρ<sub>Wasser</sub> · {dx} / {dm} = {dl:2} g/cm³. (Häufiger Fehler: das Gewicht des Körpers einrechnen.)"],
        },
      },
    ],
  });

  // ---------- modern fizik ----------
  add({
    id: "fiz12-esik-dalga-boyu", topic: "modern", grade: 12, level: 1,
    vars: { W0: { values: [2, 2.48, 3.1, 4.96, 6.2] }, lam: "1240 / W0" },
    answer: "lam", unit: "nm",
    distractors: ["1240 * W0", "12400 / W0", "620 / W0", "2480 / W0"],
    text: T(
      "Bağlanma enerjisi {W0} eV olan bir metalden fotoelektron koparabilecek ışığın dalga boyu en fazla kaç nm olabilir? (h·c = 1240 eV·nm)",
      "The work function of a metal is {W0} eV. What is the longest wavelength of light, in nm, that can eject photoelectrons from it? (h·c = 1240 eV·nm)",
      "Die Austrittsarbeit eines Metalls beträgt {W0} eV. Wie groß ist die größte Wellenlänge in nm, bei der noch Photoelektronen ausgelöst werden? (h·c = 1240 eV·nm)",
    ),
    // Kurgular: 1 ana (W → eşik dalga boyu); 2 ters soru (λ → en büyük W); 3 eşik frekansından eşik dalga boyu;
    // 4 iki metalin eşik dalga boyu oranı; 5 eşik dalga boyundan bağlanma enerjisi (joule).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: dalga boyundan en büyük bağlanma enerjisi
        vars: { lam: { values: [248, 310, 400, 496, 620] }, W0: "1240 / lam" },
        answer: "W0", decimals: 1, unit: "eV",
        distractors: ["1240 * lam", "620 / lam", "2480 / lam", "12400 / lam", "lam / 1240"],
        text: T(
          "Dalga boyu {lam} nm olan ışık bir metal yüzeye düşürüldüğünde yüzeyden fotoelektron sökülebilmesi için metalin bağlanma enerjisi en fazla kaç eV olabilir? (h·c = 1240 eV·nm)",
          "Light of wavelength {lam} nm falls on a metal surface. What is the greatest work function, in eV, that the metal can have if photoelectrons are to be ejected? (h·c = 1240 eV·nm)",
          "Licht der Wellenlänge {lam} nm fällt auf eine Metalloberfläche. Welche größte Austrittsarbeit in eV darf das Metall haben, damit Photoelektronen ausgelöst werden? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["Elektron sökülebilmesi için foton enerjisi bağlanma enerjisinden küçük olmamalıdır: E ≥ W.", "Fotonun enerjisi E = 1240 / {lam} = {W0:1} eV.", "Bu nedenle W en fazla {W0:1} eV olabilir. (Sık hata: dalga boyunu doğrudan enerji sanmak.)"],
          en: ["For electrons to be ejected the photon energy must not be smaller than the work function: E ≥ W.", "The photon energy is E = 1240 / {lam} = {W0:1} eV.", "So W can be at most {W0:1} eV. (Common mistake: taking the wavelength as the energy directly.)"],
          de: ["Damit Elektronen ausgelöst werden, darf die Photonenenergie nicht kleiner als die Austrittsarbeit sein: E ≥ W.", "Die Photonenenergie ist E = 1240 / {lam} = {W0:1} eV.", "W darf also höchstens {W0:1} eV betragen. (Häufiger Fehler: die Wellenlänge direkt als Energie nehmen.)"],
        } },
      { // 3: eşik frekansından eşik dalga boyu
        vars: { f0: { values: [5, 6, 7.5, 10, 12] }, lam: "3000 / f0" },
        answer: "lam", unit: "nm",
        distractors: ["3 * f0", "300 / f0", "30000 / f0", "1240 / f0", "3000 * f0"],
        text: T(
          "Bir metalin eşik frekansı {f0}·10¹⁴ Hz'dir. Bu metalden fotoelektron koparabilecek ışığın dalga boyu en fazla kaç nm olabilir? (c = 3·10⁸ m/s)",
          "The threshold frequency of a metal is {f0}·10¹⁴ Hz. What is the longest wavelength of light, in nm, that can eject photoelectrons from this metal? (c = 3·10⁸ m/s)",
          "Die Grenzfrequenz eines Metalls beträgt {f0}·10¹⁴ Hz. Welche größte Wellenlänge in nm kann Licht haben, das aus diesem Metall Photoelektronen auslöst? (c = 3·10⁸ m/s)"),
        steps: {
          tr: ["Eşik dalga boyu ile eşik frekansı c = λ<sub>0</sub>·f<sub>0</sub> bağıntısıyla bağlıdır.", "λ<sub>0</sub> = c / f<sub>0</sub> = 3·10⁸ / ({f0}·10¹⁴) m = {=3000/f0:0}·10⁻⁹ m.", "λ<sub>0</sub> = {lam:0} nm. (Sık hata: m'yi nm'ye çevirirken 10'un kuvvetini şaşırmak.)"],
          en: ["The threshold wavelength and frequency are related by c = λ<sub>0</sub>·f<sub>0</sub>.", "λ<sub>0</sub> = c / f<sub>0</sub> = 3·10⁸ / ({f0}·10¹⁴) m = {=3000/f0:0}·10⁻⁹ m.", "λ<sub>0</sub> = {lam:0} nm. (Common mistake: a wrong power of ten when converting m to nm.)"],
          de: ["Grenzwellenlänge und Grenzfrequenz hängen über c = λ<sub>0</sub>·f<sub>0</sub> zusammen.", "λ<sub>0</sub> = c / f<sub>0</sub> = 3·10⁸ / ({f0}·10¹⁴) m = {=3000/f0:0}·10⁻⁹ m.", "λ<sub>0</sub> = {lam:0} nm. (Häufiger Fehler: eine falsche Zehnerpotenz bei der Umrechnung von m in nm.)"],
        } },
      { // 4: iki metalin eşik dalga boyu oranı
        vars: { lK: { values: [240, 360, 480, 600, 720, 840] }, k: { values: [2, 3, 4] }, lL: "lK / k" },
        where: [],
        answer: "lL", unit: "nm",
        distractors: ["lK * k", "lK / (k * k)", "lK - k", "lK / (k + 1)", "lK * (k - 1) / k"],
        text: T(
          "K metalinin eşik dalga boyu {lK} nm'dir. L metalinin bağlanma enerjisi K metalinin bağlanma enerjisinin {k} katı olduğuna göre L metalinin eşik dalga boyu kaç nm'dir?",
          "The threshold wavelength of metal K is {lK} nm. The work function of metal L is {k} times that of metal K. What is the threshold wavelength of metal L, in nm?",
          "Die Grenzwellenlänge von Metall K beträgt {lK} nm. Die Austrittsarbeit von Metall L ist das {k}-fache der von Metall K. Welche Grenzwellenlänge in nm hat Metall L?"),
        steps: {
          tr: ["Eşik dalga boyu λ<sub>0</sub> = h·c / W olduğundan λ<sub>0</sub> ∝ 1 / W.", "W<sub>L</sub> = {k}·W<sub>K</sub> olduğundan λ<sub>L</sub> = λ<sub>K</sub> / {k}.", "λ<sub>L</sub> = {lK} / {k} = {lL:0} nm. (Sık hata: dalga boyunu bağlanma enerjisiyle doğru orantılı sanmak.)"],
          en: ["The threshold wavelength is λ<sub>0</sub> = h·c / W, so λ<sub>0</sub> ∝ 1 / W.", "Since W<sub>L</sub> = {k}·W<sub>K</sub>, λ<sub>L</sub> = λ<sub>K</sub> / {k}.", "λ<sub>L</sub> = {lK} / {k} = {lL:0} nm. (Common mistake: taking the wavelength proportional to the work function.)"],
          de: ["Die Grenzwellenlänge ist λ<sub>0</sub> = h·c / W, also λ<sub>0</sub> ∝ 1 / W.", "Wegen W<sub>L</sub> = {k}·W<sub>K</sub> ist λ<sub>L</sub> = λ<sub>K</sub> / {k}.", "λ<sub>L</sub> = {lK} / {k} = {lL:0} nm. (Häufiger Fehler: die Wellenlänge proportional zur Austrittsarbeit ansetzen.)"],
        } },
      { // 5: eşik dalga boyundan bağlanma enerjisi (joule)
        vars: { lam: { values: [248, 310, 400, 496, 620] }, WJ: "1240 / lam * 1.6" },
        answer: "WJ", decimals: 2, unit: "× 10⁻¹⁹ J",
        distractors: ["1240 / lam", "1240 / lam / 1.6", "1240 / lam * 16", "620 / lam * 1.6", "2480 / lam * 1.6"],
        text: T(
          "Bir fotoselin katodunu oluşturan metalin eşik dalga boyu {lam} nm'dir. Bu metalin bağlanma enerjisi kaç × 10⁻¹⁹ J'dür? (h·c = 1240 eV·nm; 1 eV = 1,6·10⁻¹⁹ J)",
          "The metal forming the cathode of a photocell has a threshold wavelength of {lam} nm. What is the work function of this metal, in × 10⁻¹⁹ J? (h·c = 1240 eV·nm; 1 eV = 1.6·10⁻¹⁹ J)",
          "Das Kathodenmetall einer Fotozelle hat die Grenzwellenlänge {lam} nm. Welche Austrittsarbeit in × 10⁻¹⁹ J hat dieses Metall? (h·c = 1240 eV·nm; 1 eV = 1,6·10⁻¹⁹ J)"),
        steps: {
          tr: ["Eşikte foton enerjisi bağlanma enerjisine eşittir: W = h·c / λ<sub>0</sub> = 1240 / {lam} = {=1240/lam:2} eV.", "1 eV = 1,6·10⁻¹⁹ J olduğundan 1,6 ile çarpılır.", "W = {=1240/lam:2} · 1,6·10⁻¹⁹ = {WJ:2}·10⁻¹⁹ J."],
          en: ["At threshold the photon energy equals the work function: W = h·c / λ<sub>0</sub> = 1240 / {lam} = {=1240/lam:2} eV.", "Since 1 eV = 1.6·10⁻¹⁹ J, multiply by 1.6.", "W = {=1240/lam:2} · 1.6·10⁻¹⁹ = {WJ:2}·10⁻¹⁹ J."],
          de: ["An der Schwelle ist die Photonenenergie gleich der Austrittsarbeit: W = h·c / λ<sub>0</sub> = 1240 / {lam} = {=1240/lam:2} eV.", "Wegen 1 eV = 1,6·10⁻¹⁹ J multipliziert man mit 1,6.", "W = {=1240/lam:2} · 1,6·10⁻¹⁹ = {WJ:2}·10⁻¹⁹ J."],
        } },
    ],
  });

  add({
    id: "fiz12-durdurma-gerilimi", topic: "modern", grade: 12, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { lam: { values: [200, 248, 310, 400] }, W0: { values: [1.8, 2, 2.2, 2.5] }, Vd: "1240 / lam - W0" },
    where: "Vd > 0.3",
    answer: "Vd", unit: "V",
    distractors: ["1240 / lam", "1240 / lam + W0", "W0", "(1240 / lam - W0) / 2"],
    text: T(
      "Bağlanma enerjisi {W0} eV olan bir metal yüzeye dalga boyu {lam} nm olan ışık düşürülüyor. Kopan fotoelektronların tümünü durdurmak için gereken en küçük gerilim (durdurma gerilimi) kaç V olur? (h·c = 1240 eV·nm)",
      "Light of wavelength {lam} nm falls on a metal with a work function of {W0} eV. What is the smallest voltage (stopping voltage) in V needed to stop all emitted photoelectrons? (h·c = 1240 eV·nm)",
      "Licht der Wellenlänge {lam} nm fällt auf ein Metall mit der Austrittsarbeit {W0} eV. Wie groß ist die kleinste Spannung (Gegenspannung) in V, die alle Photoelektronen abbremst? (h·c = 1240 eV·nm)",
    ),
    // Kurgular: 1 ana (λ ve W → V₀); 2 ters soru (V₀ ve W → λ); 3 ışık şiddeti artınca V₀ (değişmez);
    // 4 frekanstan V₀ (h = 4,14·10⁻¹⁵ eV·s); 5 hızlandırıcı gerilimle anoda varan elektronun kinetik enerjisi.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: V₀ ve W → λ
        vars: { lam: { values: [200, 310, 400, 496] }, W0: { values: [1.9, 2.1, 2.3] }, Vd: "1240 / lam - W0" },
        where: [],
        answer: "lam", unit: "nm",
        distractors: ["1240 / Vd", "1240 / (Vd + 2 * W0)", "1240 / (Vd + W0 + 1)", "1240 * (Vd + W0)", "2 * 1240 / (Vd + W0)", "1240 / (Vd + W0) / 2"],
        text: T(
          "Bağlanma enerjisi {W0} eV olan bir metal yüzeye tek renkli ışık düşürüldüğünde sökülen fotoelektronların durdurma gerilimi {Vd:1} V olarak ölçülüyor. Işığın dalga boyu kaç nm'dir? (h·c = 1240 eV·nm)",
          "When monochromatic light falls on a metal surface with a work function of {W0} eV, the stopping voltage of the ejected photoelectrons is measured as {Vd:1} V. What is the wavelength of the light, in nm? (h·c = 1240 eV·nm)",
          "Fällt monochromatisches Licht auf eine Metalloberfläche mit der Austrittsarbeit {W0} eV, wird für die herausgelösten Photoelektronen eine Gegenspannung von {Vd:1} V gemessen. Welche Wellenlänge in nm hat das Licht? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["Durdurma gerilimi, en büyük kinetik enerjiyi verir: E<sub>k,maks</sub> = e·V<sub>0</sub> = {Vd:1} eV.", "Foton enerjisi E = W + E<sub>k,maks</sub> = {W0} + {Vd:1} = {=W0+Vd:1} eV.", "λ = h·c / E = 1240 / {=W0+Vd:1} = {lam:0} nm. (Sık hata: yalnız durdurma gerilimini foton enerjisi sanmak.)"],
          en: ["The stopping voltage gives the maximum kinetic energy: E<sub>k,max</sub> = e·V<sub>0</sub> = {Vd:1} eV.", "Photon energy E = W + E<sub>k,max</sub> = {W0} + {Vd:1} = {=W0+Vd:1} eV.", "λ = h·c / E = 1240 / {=W0+Vd:1} = {lam:0} nm. (Common mistake: taking the stopping voltage alone as the photon energy.)"],
          de: ["Die Gegenspannung liefert die maximale kinetische Energie: E<sub>k,max</sub> = e·V<sub>0</sub> = {Vd:1} eV.", "Photonenenergie E = W + E<sub>k,max</sub> = {W0} + {Vd:1} = {=W0+Vd:1} eV.", "λ = h·c / E = 1240 / {=W0+Vd:1} = {lam:0} nm. (Häufiger Fehler: die Gegenspannung allein als Photonenenergie nehmen.)"],
        } },
      { // 3: ışık şiddeti artırılırsa durdurma gerilimi
        vars: { lam: { values: [200, 248, 310, 400] }, W0: { values: [1.8, 2, 2.2, 2.5] }, k: { values: [2, 3, 4, 5] }, Vd: "1240 / lam - W0" },
        where: "Vd > 0.3",
        answer: "Vd", decimals: 1, unit: "V",
        distractors: ["k * Vd", "Vd / k", "Vd + k", "k * Vd + W0", "Vd + W0"],
        text: T(
          "Bağlanma enerjisi {W0} eV olan bir metal yüzeye dalga boyu {lam} nm olan ışık düşürülüyor. Işık kaynağının gücü {k} katına çıkarılır, dalga boyu değişmezse sökülen elektronların durdurma gerilimi kaç V olur? (h·c = 1240 eV·nm)",
          "Light of wavelength {lam} nm falls on a metal surface with a work function of {W0} eV. If the power of the light source is increased {k} times while the wavelength stays the same, what is the stopping voltage of the ejected electrons, in V? (h·c = 1240 eV·nm)",
          "Licht der Wellenlänge {lam} nm fällt auf eine Metalloberfläche mit der Austrittsarbeit {W0} eV. Wie groß ist die Gegenspannung der herausgelösten Elektronen in V, wenn die Leistung der Lichtquelle auf das {k}-fache erhöht wird und die Wellenlänge gleich bleibt? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["Işığın gücü (şiddeti) yalnız birim zamanda gelen foton sayısını değiştirir; bir fotonun enerjisi 1240 / {lam} = {=1240/lam:2} eV olarak aynı kalır.", "E<sub>k,maks</sub> = E − W = {=1240/lam:2} − {W0} = {Vd:1} eV değişmez; durdurma gerilimi de değişmez.", "V<sub>0</sub> = {Vd:1} V. (Sık hata: durdurma geriliminin ışık şiddetiyle arttığını sanmak; artan şey fotoakımdır.)"],
          en: ["The power (intensity) of the light only changes the number of photons arriving per second; the energy of one photon stays 1240 / {lam} = {=1240/lam:2} eV.", "E<sub>k,max</sub> = E − W = {=1240/lam:2} − {W0} = {Vd:1} eV does not change, so neither does the stopping voltage.", "V<sub>0</sub> = {Vd:1} V. (Common mistake: thinking the stopping voltage grows with intensity; what grows is the photocurrent.)"],
          de: ["Die Leistung (Intensität) des Lichts ändert nur die Zahl der pro Sekunde ankommenden Photonen; die Energie eines Photons bleibt 1240 / {lam} = {=1240/lam:2} eV.", "E<sub>k,max</sub> = E − W = {=1240/lam:2} − {W0} = {Vd:1} eV ändert sich nicht, also auch nicht die Gegenspannung.", "V<sub>0</sub> = {Vd:1} V. (Häufiger Fehler: zu glauben, die Gegenspannung wachse mit der Intensität; es wächst der Fotostrom.)"],
        } },
      { // 4: frekanstan durdurma gerilimi
        vars: { f: { values: [6, 7.5, 9, 10, 12] }, W0: { values: [1.9, 2.1, 2.3, 2.5] }, Vd: "4.14 * f / 10 - W0" },
        where: "Vd > 0.2",
        answer: "Vd", decimals: 3, unit: "V",
        distractors: ["4.14 * f / 10 + W0", "4.14 * f / 10", "4.14 * f - W0", "4.14 * f / 100 + W0", "3 * W0 - 4.14 * f / 10"],
        text: T(
          "Bağlanma enerjisi {W0} eV olan bir metal yüzeye frekansı {f}·10¹⁴ Hz olan ışık düşürülüyor. Sökülen fotoelektronların durdurma gerilimi kaç V'tur? (h = 4,14·10⁻¹⁵ eV·s)",
          "Light of frequency {f}·10¹⁴ Hz falls on a metal surface with a work function of {W0} eV. What is the stopping voltage of the ejected photoelectrons, in V? (h = 4.14·10⁻¹⁵ eV·s)",
          "Licht der Frequenz {f}·10¹⁴ Hz fällt auf eine Metalloberfläche mit der Austrittsarbeit {W0} eV. Wie groß ist die Gegenspannung der herausgelösten Photoelektronen in V? (h = 4,14·10⁻¹⁵ eV·s)"),
        steps: {
          tr: ["Fotonun enerjisi E = h·f = 4,14·10⁻¹⁵ · {f}·10¹⁴ = {=4.14*f/10:3} eV.", "E<sub>k,maks</sub> = E − W = {=4.14*f/10:3} − {W0} = {Vd:3} eV.", "e·V<sub>0</sub> = E<sub>k,maks</sub> olduğundan V<sub>0</sub> = {Vd:3} V."],
          en: ["The photon energy is E = h·f = 4.14·10⁻¹⁵ · {f}·10¹⁴ = {=4.14*f/10:3} eV.", "E<sub>k,max</sub> = E − W = {=4.14*f/10:3} − {W0} = {Vd:3} eV.", "Since e·V<sub>0</sub> = E<sub>k,max</sub>, V<sub>0</sub> = {Vd:3} V."],
          de: ["Die Photonenenergie ist E = h·f = 4,14·10⁻¹⁵ · {f}·10¹⁴ = {=4.14*f/10:3} eV.", "E<sub>k,max</sub> = E − W = {=4.14*f/10:3} − {W0} = {Vd:3} eV.", "Wegen e·V<sub>0</sub> = E<sub>k,max</sub> ist V<sub>0</sub> = {Vd:3} V."],
        } },
      { // 5: hızlandırıcı gerilimle anoda varan elektron
        vars: { lam: { values: [200, 248, 310, 400] }, W0: { values: [1.8, 2, 2.2, 2.5] }, Va: { values: [2, 5, 10, 20] }, Ek: "1240 / lam - W0", Ea: "Ek + Va" },
        where: "Ek > 0.3",
        answer: "Ea", decimals: 1, unit: "eV",
        distractors: ["abs(Ek - Va)", "Va", "Ek", "1240 / lam + Va", "Ek * Va"],
        text: T(
          "Bir fotoselin katoduna dalga boyu {lam} nm olan ışık düşürülüyor; katodun bağlanma enerjisi {W0} eV'tur. Anot, katoda göre {Va} V yüksek gerilime bağlanarak elektronlar hızlandırılıyor. Katottan en büyük kinetik enerjiyle çıkan bir fotoelektron anoda çarptığında kinetik enerjisi kaç eV olur? (h·c = 1240 eV·nm)",
          "Light of wavelength {lam} nm falls on the cathode of a photocell whose work function is {W0} eV. The anode is connected {Va} V above the cathode, so the electrons are accelerated. What is the kinetic energy, in eV, of a photoelectron that left the cathode with the greatest kinetic energy when it hits the anode? (h·c = 1240 eV·nm)",
          "Licht der Wellenlänge {lam} nm fällt auf die Kathode einer Fotozelle mit der Austrittsarbeit {W0} eV. Die Anode liegt {Va} V über der Kathode, die Elektronen werden also beschleunigt. Welche kinetische Energie in eV hat ein Photoelektron, das die Kathode mit der größten kinetischen Energie verlassen hat, beim Auftreffen auf die Anode? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["Katottan çıkarken en büyük kinetik enerji: E<sub>k,maks</sub> = 1240 / {lam} − {W0} = {Ek:1} eV.", "Hızlandırıcı gerilim elektrona e·V = {Va} eV ek enerji kazandırır.", "Anotta: E<sub>k</sub> = {Ek:1} + {Va} = {Ea:1} eV. (Sık hata: gerilimi durdurma gerilimi gibi çıkarmak.)"],
          en: ["Greatest kinetic energy on leaving the cathode: E<sub>k,max</sub> = 1240 / {lam} − {W0} = {Ek:1} eV.", "The accelerating voltage gives the electron an extra e·V = {Va} eV.", "At the anode: E<sub>k</sub> = {Ek:1} + {Va} = {Ea:1} eV. (Common mistake: subtracting the voltage as if it were a stopping voltage.)"],
          de: ["Größte kinetische Energie beim Verlassen der Kathode: E<sub>k,max</sub> = 1240 / {lam} − {W0} = {Ek:1} eV.", "Die Beschleunigungsspannung gibt dem Elektron zusätzlich e·V = {Va} eV.", "An der Anode: E<sub>k</sub> = {Ek:1} + {Va} = {Ea:1} eV. (Häufiger Fehler: die Spannung wie eine Gegenspannung abziehen.)"],
        } },
    ],
  });

  add({
    id: "fiz12-fotoelektrik-grafik-yargi", topic: "modern", grade: 12, level: 3,
    vars: {
      fK: { values: [4, 5, 6, 7, 8, 9] }, fL: { values: [4, 5, 6, 7, 8, 9] }, f: { values: [5, 6, 7, 8] },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
    },
    where: ["fK != fL", "f != fK && f != fL", "s1 + if(s2, if(fK > fL, 1, 0), if(fL > fK, 1, 0)) + if(s3, if(f > fK, 1, 0), if(f > fL, 1, 0)) >= 1"],
    statements: [
      { text: T("K ve L doğrularının eğimleri {if:s1|eşittir|birbirinden farklıdır}.", "The slopes of the lines for K and L are {if:s1|equal|different}.", "Die Geraden für K und L haben {if:s1|die gleiche Steigung|verschiedene Steigungen}."), truth: "s1" },
      { text: T("{if:s2|K|L} metalinin bağlanma enerjisi diğerininkinden büyüktür.", "The work function of metal {if:s2|K|L} is larger than that of the other metal.", "Die Austrittsarbeit von Metall {if:s2|K|L} ist größer als die des anderen."), truth: "if(s2, fK > fL, fL > fK)" },
      { text: T("Frekansı {f}·10¹⁴ Hz olan ışık {if:s3|K|L} metalinden fotoelektron koparır.", "Light of frequency {f}·10¹⁴ Hz ejects photoelectrons from metal {if:s3|K|L}.", "Licht der Frequenz {f}·10¹⁴ Hz löst aus Metall {if:s3|K|L} Photoelektronen aus."), truth: "if(s3, f > fK, f > fL)" },
    ],
    text: T(
      "K ve L metalleri için fotoelektronların en büyük kinetik enerjisinin gelen ışığın frekansına bağlı grafikleri çiziliyor. Doğruların frekans eksenini kestiği eşik frekansları K için {fK}·10¹⁴ Hz, L için {fL}·10¹⁴ Hz olarak okunuyor. Buna göre,",
      "Graphs of the maximum kinetic energy of photoelectrons against the frequency of the incident light are drawn for metals K and L. The threshold frequencies where the lines cross the frequency axis are {fK}·10¹⁴ Hz for K and {fL}·10¹⁴ Hz for L.",
      "Für die Metalle K und L wird die maximale kinetische Energie der Photoelektronen gegen die Frequenz des Lichts aufgetragen. Die Grenzfrequenzen, bei denen die Geraden die Frequenzachse schneiden, sind {fK}·10¹⁴ Hz für K und {fL}·10¹⁴ Hz für L.",
    ),
    // Kurgular: 1 ana (E_k–f grafikleri, iki metal); 2 durdurma gerilimi–frekans grafikleri; 3 tek metal, frekans katlama ve şiddet;
    // 4 eşik frekansları verilen üç metal levha; 5 bağlanma enerjisi ve iki dalga boyu (h·c = 1240 eV·nm).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: V0–f grafikleri
        vars: {
          fK: { values: [4, 5, 6, 7] }, fL: { values: [4, 5, 6, 7] }, f: { values: [8, 9, 10, 11] },
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        where: ["fK != fL", "s1 + if(s2, if(fK < fL, 1, 0), if(fL < fK, 1, 0)) + if(s3, if(fK > fL, 1, 0), if(fL > fK, 1, 0)) >= 1"],
        statements: [
          { text: T("K ve L doğrularının eğimleri {if:s1|eşittir (h/e)|birbirinden farklıdır}.", "The slopes of the lines for K and L are {if:s1|equal (h/e)|different}.", "Die Geraden für K und L haben {if:s1|die gleiche Steigung (h/e)|verschiedene Steigungen}."), truth: "s1" },
          { text: T("Frekansı {f}·10¹⁴ Hz olan ışık iki metale de düşürülürse durdurma gerilimi {if:s2|K|L} metalinde diğerininkinden büyük olur.", "If light of frequency {f}·10¹⁴ Hz falls on both metals, the stopping voltage is larger for metal {if:s2|K|L} than for the other.", "Fällt Licht der Frequenz {f}·10¹⁴ Hz auf beide Metalle, ist die Gegenspannung bei Metall {if:s2|K|L} größer als beim anderen."), truth: "if(s2, fK < fL, fL < fK)" },
          { text: T("{if:s3|K|L} doğrusunun uzantısının gerilim eksenini kestiği noktanın mutlak değeri diğerininkinden büyüktür.", "The absolute value of the point where the extension of the line for {if:s3|K|L} crosses the voltage axis is larger than for the other line.", "Der Betrag des Punktes, an dem die Verlängerung der Geraden für {if:s3|K|L} die Spannungsachse schneidet, ist größer als bei der anderen Geraden."), truth: "if(s3, fK > fL, fL > fK)" },
        ],
        text: T(
          "Bir öğrenci, katotları K ve L metalinden yapılmış iki fotoselde ışığın frekansını değiştirerek durdurma gerilimini ölçüyor ve ölçümleri gerilim–frekans doğruları olarak çiziyor. Doğruların frekans eksenini kestiği noktalar K'de {fK}·10¹⁴ Hz, L'de {fL}·10¹⁴ Hz'dir. Buna göre,",
          "A student measures the stopping voltage of two photocells with cathodes of metal K and metal L while changing the frequency of the light, and draws the results as voltage–frequency lines. The lines cross the frequency axis at {fK}·10¹⁴ Hz for K and {fL}·10¹⁴ Hz for L. Therefore,",
          "Eine Schülerin misst bei zwei Fotozellen mit Kathoden aus Metall K und Metall L die Gegenspannung bei wechselnder Lichtfrequenz und zeichnet die Messwerte als Spannungs-Frequenz-Geraden. Die Geraden schneiden die Frequenzachse bei {fK}·10¹⁴ Hz (K) und {fL}·10¹⁴ Hz (L). Damit gilt:"),
        steps: {
          tr: ["e·V<sub>0</sub> = h·f − h·f<sub>0</sub> → V<sub>0</sub> = (h/e)·f − (h/e)·f<sub>0</sub>. Doğruların eğimi h/e'dir ve her metalde aynıdır → I. yargı {if:s1|doğru|yanlış}.", "Frekansı {f}·10¹⁴ Hz olan ışıkta V<sub>0</sub> = (h/e)·(f − f<sub>0</sub>); eşik frekansı küçük olan metalin durdurma gerilimi büyüktür (K: {fK}, L: {fL}) → II. yargı {if:s2|{if:fK < fL|doğru|yanlış}|{if:fL < fK|doğru|yanlış}}.", "Doğrunun gerilim eksenini kestiği nokta −h·f<sub>0</sub>/e = −W/e'dir; eşik frekansı büyük olanın mutlak değeri büyüktür (K: {fK}, L: {fL}) → III. yargı {if:s3|{if:fK > fL|doğru|yanlış}|{if:fL > fK|doğru|yanlış}}."],
          en: ["e·V<sub>0</sub> = h·f − h·f<sub>0</sub> → V<sub>0</sub> = (h/e)·f − (h/e)·f<sub>0</sub>. The slope is h/e, the same for every metal → statement I is {if:s1|true|false}.", "For light of frequency {f}·10¹⁴ Hz, V<sub>0</sub> = (h/e)·(f − f<sub>0</sub>); the metal with the smaller threshold frequency has the larger stopping voltage (K: {fK}, L: {fL}) → statement II is {if:s2|{if:fK < fL|true|false}|{if:fL < fK|true|false}}.", "The line crosses the voltage axis at −h·f<sub>0</sub>/e = −W/e; the metal with the larger threshold frequency has the larger absolute value (K: {fK}, L: {fL}) → statement III is {if:s3|{if:fK > fL|true|false}|{if:fL > fK|true|false}}."],
          de: ["e·U<sub>0</sub> = h·f − h·f<sub>0</sub> → U<sub>0</sub> = (h/e)·f − (h/e)·f<sub>0</sub>. Die Steigung ist h/e, für alle Metalle gleich → Aussage I ist {if:s1|richtig|falsch}.", "Bei Licht der Frequenz {f}·10¹⁴ Hz gilt U<sub>0</sub> = (h/e)·(f − f<sub>0</sub>); das Metall mit der kleineren Grenzfrequenz hat die größere Gegenspannung (K: {fK}, L: {fL}) → Aussage II ist {if:s2|{if:fK < fL|richtig|falsch}|{if:fL < fK|richtig|falsch}}.", "Die Gerade schneidet die Spannungsachse bei −h·f<sub>0</sub>/e = −W/e; beim Metall mit der größeren Grenzfrequenz ist der Betrag größer (K: {fK}, L: {fL}) → Aussage III ist {if:s3|{if:fK > fL|richtig|falsch}|{if:fL > fK|richtig|falsch}}."],
        } },
      { // 3: tek metal, frekans iki katına çıkarılır, şiddet artırılır
        vars: {
          f0: { values: [4, 5, 6, 7] }, f1: { values: [8, 9, 10, 11] }, fa: { values: [3, 4, 5, 6, 7, 8, 9, 10] },
          s1: { values: [0, 1] }, s2: { values: [0, 1] },
        },
        where: ["fa != f0", "s1 + s2 + if(fa > f0, 1, 0) >= 1"],
        statements: [
          { text: T("Işığın frekansı {f1}·10¹⁴ Hz'den {=2*f1}·10¹⁴ Hz'e çıkarılırsa sökülen elektronların en büyük kinetik enerjisi {if:s1|iki katından fazla artar|tam iki katına çıkar}.", "If the frequency of the light is raised from {f1}·10¹⁴ Hz to {=2*f1}·10¹⁴ Hz, the maximum kinetic energy of the ejected electrons {if:s1|more than doubles|exactly doubles}.", "Wird die Lichtfrequenz von {f1}·10¹⁴ Hz auf {=2*f1}·10¹⁴ Hz erhöht, {if:s1|mehr als verdoppelt sich|verdoppelt sich genau} die maximale kinetische Energie der herausgelösten Elektronen."), truth: "s1" },
          { text: T("Işığın şiddeti artırılırsa sökülen elektronların en büyük kinetik enerjisi {if:s2|değişmez|artar}.", "If the intensity of the light is increased, the maximum kinetic energy of the ejected electrons {if:s2|does not change|increases}.", "Wird die Lichtintensität erhöht, {if:s2|ändert sich die maximale kinetische Energie der Elektronen nicht|nimmt die maximale kinetische Energie der Elektronen zu}."), truth: "s2" },
          { text: T("Frekansı {fa}·10¹⁴ Hz olan ışık aynı metalden elektron koparır.", "Light of frequency {fa}·10¹⁴ Hz ejects electrons from the same metal.", "Licht der Frequenz {fa}·10¹⁴ Hz löst aus demselben Metall Elektronen heraus."), truth: "fa > f0" },
        ],
        text: T(
          "Eşik frekansı {f0}·10¹⁴ Hz olan bir metal levhaya frekansı {f1}·10¹⁴ Hz olan ışık düşürülüyor ve levhadan elektron sökülüyor. Buna göre,",
          "Light of frequency {f1}·10¹⁴ Hz falls on a metal plate with a threshold frequency of {f0}·10¹⁴ Hz, and electrons are ejected from the plate. Therefore,",
          "Licht der Frequenz {f1}·10¹⁴ Hz fällt auf eine Metallplatte mit der Grenzfrequenz {f0}·10¹⁴ Hz, und es werden Elektronen herausgelöst. Damit gilt:"),
        steps: {
          tr: ["E<sub>k,maks</sub> = h·(f − f<sub>0</sub>): f = {f1} için h·{=f1-f0}, f = {=2*f1} için h·{=2*f1-f0} (·10¹⁴ Hz). Oran {=(2*f1-f0)/(f1-f0):2} {if:s1|> 2: iki katından fazladır|≠ 2: tam iki kat değildir} → I. yargı {if:s1|doğru|yanlış}. (Frekans iki katına çıkar, E<sub>k</sub> değil.)", "Şiddet yalnız birim zamandaki foton sayısını değiştirir, her fotonun enerjisini değil; en büyük kinetik enerji değişmez → II. yargı {if:s2|doğru|yanlış}.", "Elektron sökülmesi için f > f<sub>0</sub> olmalıdır: {fa} {if:fa > f0|>|<} {f0} → III. yargı {if:fa > f0|doğru|yanlış}."],
          en: ["E<sub>k,max</sub> = h·(f − f<sub>0</sub>): for f = {f1} it is h·{=f1-f0}, for f = {=2*f1} it is h·{=2*f1-f0} (·10¹⁴ Hz). The ratio is {=(2*f1-f0)/(f1-f0):2}, {if:s1|more than 2|not exactly 2} → statement I is {if:s1|true|false}. (The frequency doubles, not E<sub>k</sub>.)", "The intensity changes only the number of photons per second, not the energy of each photon; the maximum kinetic energy does not change → statement II is {if:s2|true|false}.", "Electrons are ejected only if f > f<sub>0</sub>: {fa} {if:fa > f0|>|<} {f0} → statement III is {if:fa > f0|true|false}."],
          de: ["E<sub>kin,max</sub> = h·(f − f<sub>0</sub>): bei f = {f1} ist es h·{=f1-f0}, bei f = {=2*f1} h·{=2*f1-f0} (·10¹⁴ Hz). Das Verhältnis ist {=(2*f1-f0)/(f1-f0):2}, {if:s1|mehr als 2|nicht genau 2} → Aussage I ist {if:s1|richtig|falsch}. (Die Frequenz verdoppelt sich, nicht E<sub>kin</sub>.)", "Die Intensität ändert nur die Photonenzahl pro Sekunde, nicht die Energie jedes Photons; die maximale kinetische Energie bleibt gleich → Aussage II ist {if:s2|richtig|falsch}.", "Elektronen werden nur herausgelöst, wenn f > f<sub>0</sub>: {fa} {if:fa > f0|>|<} {f0} → Aussage III ist {if:fa > f0|richtig|falsch}."],
        } },
      { // 4: eşik frekansları verilen üç metal levha
        vars: {
          fK: { values: [3, 4, 5, 6, 7, 8] }, fL: { values: [3, 4, 5, 6, 7, 8] }, fM: { values: [3, 4, 5, 6, 7, 8] }, f: { values: [9, 10, 11] }, g: { values: [3, 4, 5, 6, 7, 8] },
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        where: ["fK != fL", "fL != fM", "fK != fM", "g != fK", "g != fM", "if(s2, if(fK < fM, 1, 0), if(fM < fK, 1, 0)) + if(s3, if(g < fK, 1, 0), if(g < fM, 1, 0)) >= 1"],
        statements: [
          { text: T("{if:s1|K|L} levhasından elektron sökülür.", "Electrons are ejected from plate {if:s1|K|L}.", "Aus Platte {if:s1|K|L} werden Elektronen herausgelöst."), truth: "if(s1, f > fK, f > fL)" },
          { text: T("{if:s2|K|M} levhasından sökülen elektronların en büyük kinetik enerjisi diğer levhadakinden büyüktür (K ve M levhalarının karşılaştırması).", "The maximum kinetic energy of the electrons ejected from plate {if:s2|K|M} is larger than that of the other plate (comparing plates K and M).", "Die maximale kinetische Energie der aus Platte {if:s2|K|M} herausgelösten Elektronen ist größer als bei der anderen Platte (Vergleich der Platten K und M)."), truth: "if(s2, fK < fM, fM < fK)" },
          { text: T("Işığın frekansı {g}·10¹⁴ Hz'e düşürülürse {if:s3|K|M} levhasından elektron sökülmesi durur.", "If the frequency of the light is lowered to {g}·10¹⁴ Hz, electron ejection from plate {if:s3|K|M} stops.", "Wird die Lichtfrequenz auf {g}·10¹⁴ Hz gesenkt, hört das Herauslösen von Elektronen aus Platte {if:s3|K|M} auf."), truth: "if(s3, g < fK, g < fM)" },
        ],
        text: T(
          "Eşik frekansları K için {fK}·10¹⁴ Hz, L için {fL}·10¹⁴ Hz, M için {fM}·10¹⁴ Hz olan üç metal levhaya frekansı {f}·10¹⁴ Hz olan ışık düşürülüyor. Buna göre,",
          "Light of frequency {f}·10¹⁴ Hz falls on three metal plates with threshold frequencies of {fK}·10¹⁴ Hz (K), {fL}·10¹⁴ Hz (L) and {fM}·10¹⁴ Hz (M). Therefore,",
          "Licht der Frequenz {f}·10¹⁴ Hz fällt auf drei Metallplatten mit den Grenzfrequenzen {fK}·10¹⁴ Hz (K), {fL}·10¹⁴ Hz (L) und {fM}·10¹⁴ Hz (M). Damit gilt:"),
        steps: {
          tr: ["Işığın frekansı {f}·10¹⁴ Hz, üç levhanın eşik frekansından da büyüktür (K: {fK}, L: {fL}, M: {fM}); her levhadan elektron sökülür → I. yargı {if:s1|{if:f > fK|doğru|yanlış}|{if:f > fL|doğru|yanlış}}.", "E<sub>k,maks</sub> = h·(f − f<sub>0</sub>) olduğundan eşik frekansı küçük olan levhadan sökülen elektronların enerjisi büyüktür (K: {fK}, M: {fM}) → II. yargı {if:s2|{if:fK < fM|doğru|yanlış}|{if:fM < fK|doğru|yanlış}}.", "Elektron sökülmesinin durması için frekans eşik frekansının altına inmelidir: {g} {if:s3|{if:g < fK|<|≥} {fK} (K)|{if:g < fM|<|≥} {fM} (M)} → III. yargı {if:s3|{if:g < fK|doğru|yanlış}|{if:g < fM|doğru|yanlış}}."],
          en: ["The frequency {f}·10¹⁴ Hz exceeds the threshold frequency of all three plates (K: {fK}, L: {fL}, M: {fM}); electrons are ejected from every plate → statement I is {if:s1|{if:f > fK|true|false}|{if:f > fL|true|false}}.", "E<sub>k,max</sub> = h·(f − f<sub>0</sub>), so the plate with the smaller threshold frequency gives the more energetic electrons (K: {fK}, M: {fM}) → statement II is {if:s2|{if:fK < fM|true|false}|{if:fM < fK|true|false}}.", "Ejection stops only if the frequency falls below the threshold: {g} {if:s3|{if:g < fK|<|≥} {fK} (K)|{if:g < fM|<|≥} {fM} (M)} → statement III is {if:s3|{if:g < fK|true|false}|{if:g < fM|true|false}}."],
          de: ["Die Frequenz {f}·10¹⁴ Hz liegt über der Grenzfrequenz aller drei Platten (K: {fK}, L: {fL}, M: {fM}); aus jeder Platte werden Elektronen herausgelöst → Aussage I ist {if:s1|{if:f > fK|richtig|falsch}|{if:f > fL|richtig|falsch}}.", "E<sub>kin,max</sub> = h·(f − f<sub>0</sub>); die Platte mit der kleineren Grenzfrequenz liefert energiereichere Elektronen (K: {fK}, M: {fM}) → Aussage II ist {if:s2|{if:fK < fM|richtig|falsch}|{if:fM < fK|richtig|falsch}}.", "Das Herauslösen hört nur auf, wenn die Frequenz unter die Grenzfrequenz sinkt: {g} {if:s3|{if:g < fK|<|≥} {fK} (K)|{if:g < fM|<|≥} {fM} (M)} → Aussage III ist {if:s3|{if:g < fK|richtig|falsch}|{if:g < fM|richtig|falsch}}."],
        } },
      { // 5: bağlanma enerjisi ve iki dalga boyu
        vars: {
          W: { min: 1.8, max: 4.2, step: 0.1 }, lam1: { values: [248, 310, 400, 496, 620] }, lam2: { values: [248, 310, 400, 496, 620] },
          E1: "1240 / lam1", E2: "1240 / lam2",
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        where: ["lam1 != lam2", "abs(E1 - W) >= 0.2", "abs(E2 - W) >= 0.2", "if(s1, if(E1 > W, 1, 0), if(E1 < W, 1, 0)) + if(s2, if(E2 > W, 1, 0), if(E2 < W, 1, 0)) >= 1"],
        statements: [
          { text: T("Dalga boyu {lam1} nm olan ışık katottan elektron {if:s1|koparır|koparamaz}.", "Light of wavelength {lam1} nm {if:s1|ejects|cannot eject} electrons from the cathode.", "Licht der Wellenlänge {lam1} nm {if:s1|löst Elektronen aus der Kathode heraus|kann keine Elektronen aus der Kathode herauslösen}."), truth: "if(s1, E1 > W, E1 < W)" },
          { text: T("Dalga boyu {lam2} nm olan ışık katottan elektron {if:s2|koparır|koparamaz}.", "Light of wavelength {lam2} nm {if:s2|ejects|cannot eject} electrons from the cathode.", "Licht der Wellenlänge {lam2} nm {if:s2|löst Elektronen aus der Kathode heraus|kann keine Elektronen aus der Kathode herauslösen}."), truth: "if(s2, E2 > W, E2 < W)" },
          { text: T("Dalga boyu {if:s3|{lam1}|{lam2}} nm olan ışığın fotonlarının enerjisi diğerininkinden büyüktür.", "The photons of the light of wavelength {if:s3|{lam1}|{lam2}} nm have more energy than those of the other light.", "Die Photonen des Lichts der Wellenlänge {if:s3|{lam1}|{lam2}} nm haben mehr Energie als die des anderen Lichts."), truth: "if(s3, lam1 < lam2, lam2 < lam1)" },
        ],
        text: T(
          "Bağlanma enerjisi {W} eV olan bir fotosel katoduna dalga boyları {lam1} nm ve {lam2} nm olan iki ışık sırayla düşürülüyor. (h·c = 1240 eV·nm) Buna göre,",
          "Two lights of wavelengths {lam1} nm and {lam2} nm fall in turn on a photocell cathode with a work function of {W} eV. (h·c = 1240 eV·nm) Therefore,",
          "Zwei Lichter der Wellenlängen {lam1} nm und {lam2} nm fallen nacheinander auf eine Fotozellenkathode mit der Austrittsarbeit {W} eV. (h·c = 1240 eV·nm) Damit gilt:"),
        steps: {
          tr: ["Foton enerjileri: {lam1} nm → {E1:2} eV, {lam2} nm → {E2:2} eV; bağlanma enerjisi W = {W} eV.", "Elektron sökülmesi için E > W gerekir: {lam1} nm ışık için {E1:2} {if:E1 > W|>|<} {W} → I. yargı {if:s1|{if:E1 > W|doğru|yanlış}|{if:E1 < W|doğru|yanlış}}; {lam2} nm ışık için {E2:2} {if:E2 > W|>|<} {W} → II. yargı {if:s2|{if:E2 > W|doğru|yanlış}|{if:E2 < W|doğru|yanlış}}.", "Foton enerjisi dalga boyuyla ters orantılıdır (E = 1240 / λ): dalga boyu küçük olanın fotonu daha enerjiklidir → III. yargı {if:s3|{if:lam1 < lam2|doğru|yanlış}|{if:lam2 < lam1|doğru|yanlış}}."],
          en: ["Photon energies: {lam1} nm → {E1:2} eV, {lam2} nm → {E2:2} eV; work function W = {W} eV.", "Ejection requires E > W: for the {lam1} nm light {E1:2} {if:E1 > W|>|<} {W} → statement I is {if:s1|{if:E1 > W|true|false}|{if:E1 < W|true|false}}; for the {lam2} nm light {E2:2} {if:E2 > W|>|<} {W} → statement II is {if:s2|{if:E2 > W|true|false}|{if:E2 < W|true|false}}.", "Photon energy is inversely proportional to wavelength (E = 1240 / λ): the shorter wavelength has the more energetic photons → statement III is {if:s3|{if:lam1 < lam2|true|false}|{if:lam2 < lam1|true|false}}."],
          de: ["Photonenenergien: {lam1} nm → {E1:2} eV, {lam2} nm → {E2:2} eV; Austrittsarbeit W = {W} eV.", "Zum Herauslösen ist E > W nötig: beim Licht mit {lam1} nm gilt {E1:2} {if:E1 > W|>|<} {W} → Aussage I ist {if:s1|{if:E1 > W|richtig|falsch}|{if:E1 < W|richtig|falsch}}; beim Licht mit {lam2} nm gilt {E2:2} {if:E2 > W|>|<} {W} → Aussage II ist {if:s2|{if:E2 > W|richtig|falsch}|{if:E2 < W|richtig|falsch}}.", "Die Photonenenergie ist umgekehrt proportional zur Wellenlänge (E = 1240 / λ): die kürzere Wellenlänge hat die energiereicheren Photonen → Aussage III ist {if:s3|{if:lam1 < lam2|richtig|falsch}|{if:lam2 < lam1|richtig|falsch}}."],
        } },
    ],
  });

  add({
    id: "fiz12-foton-sayisi", topic: "modern", grade: 12, level: 3,
    vars: { P: { values: [1, 2, 4, 5] }, lam: { values: [620, 496, 310] }, E: "1240 / lam", n15: "P * 6.25 / E" },
    answer: "n15", decimals: 3, unit: "× 10¹⁵",
    distractors: ["P / E", "P * 6.25 * E", "P * 0.625 / E", "P * 62.5 / E"],
    text: T(
      "Gücü {P} mW olan bir lazer, dalga boyu {lam} nm olan ışık yayıyor. Lazerin bir saniyede yaydığı foton sayısı kaç × 10¹⁵ olur? (h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J)",
      "A laser with a power of {P} mW emits light of wavelength {lam} nm. How many photons, in units of 10¹⁵, does it emit per second? (h·c = 1240 eV·nm, 1 eV = 1.6·10⁻¹⁹ J)",
      "Ein Laser mit der Leistung {P} mW sendet Licht der Wellenlänge {lam} nm aus. Wie viele Photonen, in Einheiten von 10¹⁵, sendet er pro Sekunde aus? (h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J)",
    ),
    // Kurgular: 1 ana (P ve λ → saniyedeki foton sayısı); 2 ters soru (foton sayısı → güç); 3 göze giren yıldız ışığı;
    // 4 lazer atımındaki foton sayısı; 5 LED ampulün ışık gücü ve verimi.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: foton sayısından güç
        vars: { N: { values: [5, 10, 20, 25] }, lam: { values: [620, 496, 310] }, E: "1240 / lam", P: "N * E * 0.16" },
        where: [],
        answer: "P", decimals: 2, unit: "mW",
        distractors: ["N * E * 1.6", "N * E / 1.6", "N * 0.16 / E", "N * E * 0.016", "N * E"],
        text: T(
          "Dalga boyu {lam} nm olan ışık yayan bir lazer, bir saniyede {N}·10¹⁵ foton yayıyor. Lazerin gücü kaç mW'tır? (h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J)",
          "A laser emitting light of wavelength {lam} nm emits {N}·10¹⁵ photons per second. What is the power of the laser, in mW? (h·c = 1240 eV·nm, 1 eV = 1.6·10⁻¹⁹ J)",
          "Ein Laser, der Licht der Wellenlänge {lam} nm aussendet, sendet pro Sekunde {N}·10¹⁵ Photonen aus. Welche Leistung in mW hat der Laser? (h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J)"),
        steps: {
          tr: ["Bir fotonun enerjisi E = 1240 / {lam} = {E:2} eV = {=E*1.6:2}·10⁻¹⁹ J.", "Güç = (saniyedeki foton sayısı) · (bir fotonun enerjisi): P = {N}·10¹⁵ · {=E*1.6:2}·10⁻¹⁹ J/s.", "P = {=N*E*1.6/10000:5} W = {P:2} mW. (Sık hata: W ile mW'yi karıştırmak.)"],
          en: ["The energy of one photon is E = 1240 / {lam} = {E:2} eV = {=E*1.6:2}·10⁻¹⁹ J.", "Power = (photons per second) · (energy of one photon): P = {N}·10¹⁵ · {=E*1.6:2}·10⁻¹⁹ J/s.", "P = {=N*E*1.6/10000:5} W = {P:2} mW. (Common mistake: mixing up W and mW.)"],
          de: ["Die Energie eines Photons ist E = 1240 / {lam} = {E:2} eV = {=E*1.6:2}·10⁻¹⁹ J.", "Leistung = (Photonen pro Sekunde) · (Energie eines Photons): P = {N}·10¹⁵ · {=E*1.6:2}·10⁻¹⁹ J/s.", "P = {=N*E*1.6/10000:5} W = {P:2} mW. (Häufiger Fehler: W und mW verwechseln.)"],
        } },
      { // 3: göze giren yıldız ışığı
        vars: { P: { values: [1.6, 3.2, 6.4, 8, 16] }, lam: { values: [310, 496, 620] }, E: "1240 / lam", N: "P * 100 / (E * 1.6)" },
        where: [],
        answer: "N", decimals: 0, unit: { tr: "foton/s", en: "photons/s", de: "Photonen/s" },
        distractors: ["P * 10 / (E * 1.6)", "P * 1000 / (E * 1.6)", "P * 100 / E", "P * 100 * E / 1.6", "P * 100 / (E * 16)"],
        text: T(
          "Uzak bir yıldızdan gelen {lam} nm dalga boylu ışığın bir gözbebeğine giren gücü {P}·10⁻¹⁷ W'tır. Göze bir saniyede kaç foton girer? (h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J)",
          "The power of light of wavelength {lam} nm from a distant star entering the pupil of an eye is {P}·10⁻¹⁷ W. How many photons enter the eye per second? (h·c = 1240 eV·nm, 1 eV = 1.6·10⁻¹⁹ J)",
          "Die Leistung von Licht der Wellenlänge {lam} nm eines fernen Sterns, die in die Pupille eines Auges gelangt, beträgt {P}·10⁻¹⁷ W. Wie viele Photonen gelangen pro Sekunde ins Auge? (h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J)"),
        steps: {
          tr: ["Bir fotonun enerjisi E = 1240 / {lam} = {E:2} eV = {=E*1.6:2}·10⁻¹⁹ J.", "Saniyedeki foton sayısı N = P / E = {P}·10⁻¹⁷ / ({=E*1.6:2}·10⁻¹⁹).", "N = {N:0} foton/s. (Sık hata: 10'un kuvvetlerini yanlış bölmek.)"],
          en: ["The energy of one photon is E = 1240 / {lam} = {E:2} eV = {=E*1.6:2}·10⁻¹⁹ J.", "Photons per second N = P / E = {P}·10⁻¹⁷ / ({=E*1.6:2}·10⁻¹⁹).", "N = {N:0} photons/s. (Common mistake: dividing the powers of ten incorrectly.)"],
          de: ["Die Energie eines Photons ist E = 1240 / {lam} = {E:2} eV = {=E*1.6:2}·10⁻¹⁹ J.", "Photonen pro Sekunde N = P / E = {P}·10⁻¹⁷ / ({=E*1.6:2}·10⁻¹⁹).", "N = {N:0} Photonen/s. (Häufiger Fehler: die Zehnerpotenzen falsch dividieren.)"],
        } },
      { // 4: lazer atımı
        vars: { Ep: { values: [1.6, 3.2, 4.8, 8] }, lam: { values: [310, 496, 620] }, E: "1240 / lam", N: "Ep / (E * 1.6) * 10" },
        where: [],
        answer: "N", decimals: 2, unit: "× 10¹⁵",
        distractors: ["Ep / (E * 1.6) * 100", "Ep / (E * 1.6) * 10000", "Ep / (E * 1.6)", "Ep * E / 1.6 * 10", "Ep / (E * 16) * 10"],
        text: T(
          "Bir lazer, dalga boyu {lam} nm olan ve enerjisi {Ep} mJ olan kısa bir ışık atımı gönderiyor. Bu atımdaki foton sayısı kaç × 10¹⁵'tir? (h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J)",
          "A laser sends a short light pulse of wavelength {lam} nm and energy {Ep} mJ. How many photons, in units of 10¹⁵, are in this pulse? (h·c = 1240 eV·nm, 1 eV = 1.6·10⁻¹⁹ J)",
          "Ein Laser sendet einen kurzen Lichtpuls der Wellenlänge {lam} nm und der Energie {Ep} mJ aus. Wie viele Photonen, in Einheiten von 10¹⁵, enthält dieser Puls? (h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J)"),
        steps: {
          tr: ["Bir fotonun enerjisi E = 1240 / {lam} = {E:2} eV = {=E*1.6:2}·10⁻¹⁹ J.", "Atımın enerjisi {Ep} mJ = {Ep}·10⁻³ J olduğundan foton sayısı N = {Ep}·10⁻³ / ({=E*1.6:2}·10⁻¹⁹).", "N = {N:2}·10¹⁵. (Sık hata: mJ'yi J'e çevirmeyi unutmak.)"],
          en: ["The energy of one photon is E = 1240 / {lam} = {E:2} eV = {=E*1.6:2}·10⁻¹⁹ J.", "The pulse energy is {Ep} mJ = {Ep}·10⁻³ J, so N = {Ep}·10⁻³ / ({=E*1.6:2}·10⁻¹⁹).", "N = {N:2}·10¹⁵. (Common mistake: forgetting to convert mJ to J.)"],
          de: ["Die Energie eines Photons ist E = 1240 / {lam} = {E:2} eV = {=E*1.6:2}·10⁻¹⁹ J.", "Die Pulsenergie ist {Ep} mJ = {Ep}·10⁻³ J, also N = {Ep}·10⁻³ / ({=E*1.6:2}·10⁻¹⁹).", "N = {N:2}·10¹⁵. (Häufiger Fehler: die Umrechnung von mJ in J vergessen.)"],
        } },
      { // 5: LED ampulün saniyedeki foton sayısı (verim)
        vars: { Pe: { values: [5, 10, 20] }, eta: { values: [20, 25, 40, 50] }, lam: { values: [496, 620] }, E: "1240 / lam", Pl: "Pe * eta / 100", N: "Pl / (E * 1.6) * 10" },
        where: "Pl <= 5",
        answer: "N", decimals: 3, unit: "× 10¹⁸",
        distractors: ["Pe / (E * 1.6) * 10", "Pl / (E * 1.6)", "Pl / (E * 1.6) * 100", "Pl * E / 1.6 * 10", "Pl / E * 10"],
        text: T(
          "Elektriksel gücü {Pe} W olan bir LED ampul, harcadığı gücün yüzde {eta} kadarını dalga boyu {lam} nm olan ışığa dönüştürüyor. Ampul bir saniyede kaç × 10¹⁸ foton yayar? (h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J)",
          "An LED bulb with an electrical power of {Pe} W converts {eta}% of the power it uses into light of wavelength {lam} nm. How many photons, in units of 10¹⁸, does the bulb emit per second? (h·c = 1240 eV·nm, 1 eV = 1.6·10⁻¹⁹ J)",
          "Eine LED-Lampe mit der elektrischen Leistung {Pe} W wandelt {eta} % der aufgenommenen Leistung in Licht der Wellenlänge {lam} nm um. Wie viele Photonen, in Einheiten von 10¹⁸, sendet die Lampe pro Sekunde aus? (h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J)"),
        steps: {
          tr: ["Işık gücü: P = {Pe} · {eta} / 100 = {Pl:2} W.", "Bir fotonun enerjisi E = 1240 / {lam} = {E:2} eV = {=E*1.6:2}·10⁻¹⁹ J.", "N = P / E = {Pl:2} / ({=E*1.6:2}·10⁻¹⁹) = {N:3}·10¹⁸ foton/s. (Sık hata: elektriksel gücün tümünü ışık gücü sanmak.)"],
          en: ["Light power: P = {Pe} · {eta} / 100 = {Pl:2} W.", "The energy of one photon is E = 1240 / {lam} = {E:2} eV = {=E*1.6:2}·10⁻¹⁹ J.", "N = P / E = {Pl:2} / ({=E*1.6:2}·10⁻¹⁹) = {N:3}·10¹⁸ photons/s. (Common mistake: taking all of the electrical power as light power.)"],
          de: ["Lichtleistung: P = {Pe} · {eta} / 100 = {Pl:2} W.", "Die Energie eines Photons ist E = 1240 / {lam} = {E:2} eV = {=E*1.6:2}·10⁻¹⁹ J.", "N = P / E = {Pl:2} / ({=E*1.6:2}·10⁻¹⁹) = {N:3}·10¹⁸ Photonen/s. (Häufiger Fehler: die gesamte elektrische Leistung als Lichtleistung nehmen.)"],
        } },
    ],
  });

  add({
    id: "fiz12-foton-enerji-siralama", topic: "modern", grade: 12, level: 2,
    vars: { lK: { values: [400, 500, 600, 700] }, EL: { values: [1.8, 2.2, 2.6, 3] }, fM: { values: [4.5, 5, 6, 7] } },
    items: { K: "1240 / lK", L: "EL", M: "1240 * fM / 3000" },
    symbol: "E",
    text: T(
      "Üç ışık kaynağının fotonları için şu bilgiler veriliyor: K ışığının dalga boyu {lK} nm, L ışığının bir fotonunun enerjisi {EL} eV, M ışığının frekansı {fM}·10¹⁴ Hz. K, L ve M fotonlarının enerjileri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir? (h·c = 1240 eV·nm, c = 3·10⁸ m/s)",
      "For the photons of three light sources: the wavelength of K is {lK} nm, the energy of one photon of L is {EL} eV, and the frequency of M is {fM}·10¹⁴ Hz. How are the photon energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> related? (h·c = 1240 eV·nm, c = 3·10⁸ m/s)",
      "Für die Photonen dreier Lichtquellen gilt: Die Wellenlänge von K beträgt {lK} nm, ein Photon von L hat die Energie {EL} eV, die Frequenz von M ist {fM}·10¹⁴ Hz. Wie verhalten sich die Photonenenergien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>? (h·c = 1240 eV·nm, c = 3·10⁸ m/s)",
    ),
    // Kurgular: 1 ana (dalga boyu, enerji, frekans karışık → E); 2 üç lazerin dalga boyundan E; 3 eşit güçte saniyedeki foton sayısı;
    // 4 farklı güç ve dalga boyunda foton sayısı; 5 farklı ortamlarda ölçülen dalga boyundan E (frekans ortamla değişmez).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: üç lazerin foton enerjileri
        vars: { lK: { values: [400, 450, 500, 550, 600, 650, 700, 750] }, lL: { values: [400, 450, 500, 550, 600, 650, 700, 750] }, lM: { values: [400, 450, 500, 550, 600, 650, 700, 750] } },
        where: ["lK != lL", "lL != lM", "lK != lM"],
        items: { K: "1240 / lK", L: "1240 / lL", M: "1240 / lM" },
        // yanılgı: dalga boyu uzun olan fotonun enerjisi büyüktür
        lures: [{ K: "lK", L: "lL", M: "lM" }],
        symbol: "E",
        text: T(
          "Bir laboratuvarda dalga boyları vakumda {lK} nm, {lL} nm ve {lM} nm olan K, L ve M lazerleri kullanılıyor. Bu lazerlerin bir fotonunun enerjileri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir? (h·c = 1240 eV·nm)",
          "A laboratory uses lasers K, L and M whose wavelengths in vacuum are {lK} nm, {lL} nm and {lM} nm. How are the energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> of one photon of these lasers related? (h·c = 1240 eV·nm)",
          "In einem Labor werden die Laser K, L und M mit den Vakuumwellenlängen {lK} nm, {lL} nm und {lM} nm verwendet. Wie verhalten sich die Energien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub> eines Photons dieser Laser zueinander? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["Foton enerjisi E = h·c / λ olduğundan E ∝ 1 / λ.", "Enerjiler (eV): K: {=1240/lK:2}, L: {=1240/lL:2}, M: {=1240/lM:2}.", "Dalga boyu küçük olanın fotonu daha enerjiklidir. (Sık hata: sıralamayı dalga boyuyla aynı yönde yapmak.)"],
          en: ["Photon energy E = h·c / λ, so E ∝ 1 / λ.", "Energies (eV): K: {=1240/lK:2}, L: {=1240/lL:2}, M: {=1240/lM:2}.", "The photon with the shorter wavelength is more energetic. (Common mistake: ordering in the same direction as the wavelengths.)"],
          de: ["Photonenenergie E = h·c / λ, also E ∝ 1 / λ.", "Energien (eV): K: {=1240/lK:2}, L: {=1240/lL:2}, M: {=1240/lM:2}.", "Das Photon mit der kürzeren Wellenlänge ist energiereicher. (Häufiger Fehler: in derselben Richtung wie die Wellenlängen ordnen.)"],
        } },
      { // 3: eşit güçte saniyedeki foton sayısı
        vars: { lK: { values: [400, 450, 500, 550, 600, 650, 700, 750] }, lL: { values: [400, 450, 500, 550, 600, 650, 700, 750] }, lM: { values: [400, 450, 500, 550, 600, 650, 700, 750] } },
        where: ["lK != lL", "lL != lM", "lK != lM"],
        items: { K: "lK", L: "lL", M: "lM" },
        // yanılgı: foton enerjisi büyük olan (dalga boyu kısa) kaynak daha çok foton yayar
        lures: [{ K: "1 / lK", L: "1 / lL", M: "1 / lM" }],
        symbol: "N",
        text: T(
          "Güçleri eşit olan üç ışık kaynağından K'nin dalga boyu {lK} nm, L'nin {lL} nm, M'nin {lM} nm'dir. Kaynakların bir saniyede yaydığı foton sayıları N<sub>K</sub>, N<sub>L</sub> ve N<sub>M</sub> arasındaki ilişki nedir?",
          "Three light sources of equal power have wavelengths of {lK} nm (K), {lL} nm (L) and {lM} nm (M). How are the numbers of photons N<sub>K</sub>, N<sub>L</sub> and N<sub>M</sub> they emit per second related?",
          "Drei Lichtquellen gleicher Leistung haben die Wellenlängen {lK} nm (K), {lL} nm (L) und {lM} nm (M). Wie verhalten sich die Photonenzahlen N<sub>K</sub>, N<sub>L</sub> und N<sub>M</sub>, die sie pro Sekunde aussenden?"),
        steps: {
          tr: ["Güç P = N·E ve E = h·c / λ olduğundan N = P·λ / (h·c).", "P eşit olduğundan N ∝ λ: dalga boyu büyük olan kaynak saniyede daha çok foton yayar.", "N<sub>K</sub> : N<sub>L</sub> : N<sub>M</sub> = {lK} : {lL} : {lM}. (Sık hata: enerjisi büyük fotonu çok sayıda sanmak.)"],
          en: ["Power P = N·E and E = h·c / λ, so N = P·λ / (h·c).", "With equal P, N ∝ λ: the source with the longer wavelength emits more photons per second.", "N<sub>K</sub> : N<sub>L</sub> : N<sub>M</sub> = {lK} : {lL} : {lM}. (Common mistake: thinking the more energetic photons are more numerous.)"],
          de: ["Leistung P = N·E und E = h·c / λ, also N = P·λ / (h·c).", "Bei gleichem P gilt N ∝ λ: Die Quelle mit der größeren Wellenlänge sendet pro Sekunde mehr Photonen aus.", "N<sub>K</sub> : N<sub>L</sub> : N<sub>M</sub> = {lK} : {lL} : {lM}. (Häufiger Fehler: die energiereicheren Photonen für zahlreicher halten.)"],
        } },
      { // 4: farklı güç ve dalga boyu
        vars: {
          PK: { values: [1, 2, 3, 5, 10] }, PL: { values: [1, 2, 3, 5, 10] }, PM: { values: [1, 2, 3, 5, 10] },
          lK: { values: [400, 500, 600, 700] }, lL: { values: [400, 500, 600, 700] }, lM: { values: [400, 500, 600, 700] },
        },
        where: ["PK * lK != PL * lL", "PL * lL != PM * lM", "PK * lK != PM * lM"],
        items: { K: "PK * lK", L: "PL * lL", M: "PM * lM" },
        // yanılgılar: yalnız güce bakmak; foton enerjisi büyük olan çok foton yayar sanmak
        lures: [{ K: "PK", L: "PL", M: "PM" }, { K: "PK / lK", L: "PL / lL", M: "PM / lM" }],
        symbol: "N",
        text: T(
          "Üç lazer işaretleyiciden K, L ve M'nin güçleri sırasıyla {PK} mW, {PL} mW, {PM} mW; ışıklarının dalga boyları {lK} nm, {lL} nm, {lM} nm'dir. Lazerlerin bir saniyede yaydığı foton sayıları N<sub>K</sub>, N<sub>L</sub> ve N<sub>M</sub> arasındaki ilişki nedir?",
          "Three laser pointers K, L and M have powers of {PK} mW, {PL} mW, {PM} mW and wavelengths of {lK} nm, {lL} nm, {lM} nm. How are the numbers of photons N<sub>K</sub>, N<sub>L</sub> and N<sub>M</sub> they emit per second related?",
          "Drei Laserpointer K, L und M haben die Leistungen {PK} mW, {PL} mW, {PM} mW und die Wellenlängen {lK} nm, {lL} nm, {lM} nm. Wie verhalten sich die Photonenzahlen N<sub>K</sub>, N<sub>L</sub> und N<sub>M</sub>, die sie pro Sekunde aussenden?"),
        steps: {
          tr: ["N = P / E = P·λ / (h·c) olduğundan N ∝ P·λ.", "P·λ çarpımları (mW·nm): K: {=PK*lK:0}, L: {=PL*lL:0}, M: {=PM*lM:0}.", "Çarpımı büyük olan saniyede daha çok foton yayar. (Sık hata: yalnız güce ya da yalnız dalga boyuna bakmak.)"],
          en: ["N = P / E = P·λ / (h·c), so N ∝ P·λ.", "The products P·λ (mW·nm): K: {=PK*lK:0}, L: {=PL*lL:0}, M: {=PM*lM:0}.", "The larger the product, the more photons per second. (Common mistake: looking only at the power or only at the wavelength.)"],
          de: ["N = P / E = P·λ / (h·c), also N ∝ P·λ.", "Die Produkte P·λ (mW·nm): K: {=PK*lK:0}, L: {=PL*lL:0}, M: {=PM*lM:0}.", "Je größer das Produkt, desto mehr Photonen pro Sekunde. (Häufiger Fehler: nur auf die Leistung oder nur auf die Wellenlänge achten.)"],
        } },
      { // 5: farklı ortamlarda ölçülen dalga boyu
        vars: {
          lK: { values: [400, 450, 500, 600] }, lL: { values: [300, 350, 400, 450] }, lM: { values: [300, 350, 400, 450] },
          nL: { values: [1.33, 1.5] }, nM: { values: [1.33, 1.5, 2] },
          eK: "1240 / lK", eL: "1240 / (nL * lL)", eM: "1240 / (nM * lM)",
        },
        where: ["abs(eK - eL) > 0.02", "abs(eL - eM) > 0.02", "abs(eK - eM) > 0.02"],
        items: { K: "eK", L: "eL", M: "eM" },
        // yanılgı: ortamdaki dalga boyunu vakum dalga boyu sanmak (E ∝ 1/λ)
        lures: [{ K: "1 / lK", L: "1 / lL", M: "1 / lM" }],
        symbol: "E",
        text: T(
          "K ışığının dalga boyu vakumda {lK} nm'dir. L ışığının dalga boyu kırılma indisi {nL} olan suda {lL} nm, M ışığının dalga boyu kırılma indisi {nM} olan bir cam levhada {lM} nm ölçülüyor. Üç ışığın birer fotonunun enerjileri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir? (h·c = 1240 eV·nm; ışığın frekansı ortam değişince değişmez.)",
          "The wavelength of light K in vacuum is {lK} nm. The wavelength of light L is measured as {lL} nm in water of refractive index {nL}, and that of light M as {lM} nm in a glass plate of refractive index {nM}. How are the energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> of one photon of the three lights related? (h·c = 1240 eV·nm; the frequency of light does not change with the medium.)",
          "Die Wellenlänge von Licht K im Vakuum beträgt {lK} nm. Die Wellenlänge von Licht L wird in Wasser mit der Brechzahl {nL} zu {lL} nm gemessen, die von Licht M in einer Glasplatte mit der Brechzahl {nM} zu {lM} nm. Wie verhalten sich die Energien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub> je eines Photons der drei Lichter? (h·c = 1240 eV·nm; die Frequenz des Lichts ändert sich beim Medienwechsel nicht.)"),
        steps: {
          tr: ["Foton enerjisi E = h·f ve frekans ortamla değişmez; ortamdaki dalga boyu λ' = λ<sub>vakum</sub> / n olduğundan λ<sub>vakum</sub> = n·λ'.", "Vakum dalga boyları: K: {lK} nm, L: {nL}·{lL} = {=nL*lL:0} nm, M: {nM}·{lM} = {=nM*lM:0} nm.", "E = 1240 / λ<sub>vakum</sub>: K: {eK:2}, L: {eL:2}, M: {eM:2} eV. (Sık hata: ortamdaki dalga boyunu doğrudan kullanmak.)"],
          en: ["Photon energy E = h·f and the frequency does not change with the medium; since λ' = λ<sub>vacuum</sub> / n, λ<sub>vacuum</sub> = n·λ'.", "Vacuum wavelengths: K: {lK} nm, L: {nL}·{lL} = {=nL*lL:0} nm, M: {nM}·{lM} = {=nM*lM:0} nm.", "E = 1240 / λ<sub>vacuum</sub>: K: {eK:2}, L: {eL:2}, M: {eM:2} eV. (Common mistake: using the wavelength in the medium directly.)"],
          de: ["Photonenenergie E = h·f, und die Frequenz ändert sich mit dem Medium nicht; wegen λ' = λ<sub>Vakuum</sub> / n ist λ<sub>Vakuum</sub> = n·λ'.", "Vakuumwellenlängen: K: {lK} nm, L: {nL}·{lL} = {=nL*lL:0} nm, M: {nM}·{lM} = {=nM*lM:0} nm.", "E = 1240 / λ<sub>Vakuum</sub>: K: {eK:2}, L: {eL:2}, M: {eM:2} eV. (Häufiger Fehler: die Wellenlänge im Medium direkt verwenden.)"],
        } },
    ],
  });

  // ---------- tork ----------
  add({
    id: "fiz12-tork-cubuk-ip", topic: "tork", grade: 12, level: 2,
    vars: { L: { values: [2, 4, 6] }, x: { values: [1, 1.5, 2, 3] }, P: { values: [20, 40, 60] }, W: { values: [50, 100, 150] }, Tn: "(P * L / 2 + W * x) / L" },
    where: "x < L",
    answer: "Tn", unit: "N",
    distractors: ["(P + W) / 2", "W * x / L", "P / 2 + W", "P + W - (P * L / 2 + W * x) / L"],
    text: T(
      "Ağırlığı {P} N, boyu {L} m olan türdeş bir çubuk, bir ucundan duvara menteşeyle bağlanmış; diğer ucundan tavana bağlı düşey bir iple yatay olarak dengede tutuluyor. Çubuğun üzerine, menteşeden {x} m uzaklığa {W} N ağırlığında bir yük konuyor. İpteki gerilme kuvveti kaç N olur?",
      "A uniform rod of weight {P} N and length {L} m is hinged to a wall at one end and held horizontal by a vertical rope from the ceiling at the other end. A load of {W} N is placed on the rod {x} m from the hinge. What is the tension in the rope in N?",
      "Ein homogener Stab (Gewichtskraft {P} N, Länge {L} m) ist an einem Ende mit einem Scharnier an der Wand befestigt und wird am anderen Ende von einem senkrechten Seil zur Decke waagerecht gehalten. Im Abstand {x} m vom Scharnier liegt eine Last von {W} N. Wie groß ist die Seilkraft in N?",
    ),
    // Kurgular: aynı model (menteşeye göre tork dengesi, T·L = P·L/2 + W·x); farklı düzenek.
    scenarios: [
      {}, // 1: menteşeli çubuk (ana şablon)
      { // 2: raf
        text: T(
          "Bir balkon askı kolu, {L} m uzunluğunda ve {P} N ağırlığında türdeş bir çubuktur. Kolun duvardaki ucu menteşelidir; serbest ucu tavandan inen düşey bir iple tutulduğu için kol yatay kalır. Menteşeden {x} m ötesine {W} N'luk bir saksı asıldığında ipteki gerilme kaç N olur?",
          "A balcony bracket is a uniform rod {L} m long weighing {P} N. Its wall end is hinged, and its free end is held by a vertical rope from the ceiling so the bracket stays horizontal. When a {W} N flowerpot is hung {x} m beyond the hinge, what is the tension in the rope, in N?",
          "Ein Balkonhalter ist ein gleichförmiger Stab von {L} m Länge und {P} N Gewichtskraft. Sein Wandende ist gelenkig, das freie Ende hält ein senkrechtes Seil von der Decke, sodass der Halter waagerecht bleibt. Wird {x} m vom Gelenk entfernt ein Blumentopf mit {W} N aufgehängt, wie groß ist dann die Seilkraft in N?",
        ),
      },
      { // 3: tabela direği
        text: T(
          "Ağırlığı {P} N, boyu {L} m olan türdeş bir tabela çubuğu, bir ucundan duvara menteşeyle bağlanmış; diğer ucundan üstteki bir çatı kirişine bağlı düşey bir iple yatay olarak dengede tutuluyor. Çubuğa menteşeden {x} m uzaklıkta {W} N ağırlığında bir tabela asılıyor. İpteki gerilme kuvveti kaç N olur?",
          "A uniform sign bar of weight {P} N and length {L} m is hinged to a wall at one end and held horizontal by a vertical rope tied to a roof beam above at its other end. A sign of weight {W} N is hung on the bar {x} m from the hinge. What is the tension in the rope, in N?",
          "Eine gleichförmige Schilderstange mit {P} N Gewichtskraft und {L} m Länge ist an einem Ende gelenkig an der Wand befestigt und wird am anderen Ende durch ein senkrechtes, an einem Dachbalken befestigtes Seil waagerecht gehalten. Ein Schild mit {W} N Gewichtskraft hängt {x} m vom Gelenk entfernt an der Stange. Wie groß ist die Seilkraft in N?",
        ),
      },
      { // 4: vinç kolu
        text: T(
          "Ağırlığı {P} N, boyu {L} m olan türdeş bir yük kolu, bir ucundan duvardaki bir direğe menteşeyle bağlanmış; diğer ucundan üstteki makaraya bağlı düşey bir halatla yatay olarak dengede tutuluyor. Kola menteşeden {x} m uzaklıkta {W} N ağırlığında bir yük asılıyor. Halattaki gerilme kuvveti kaç N olur?",
          "A uniform load arm of weight {P} N and length {L} m is hinged to a post on a wall at one end and held horizontal by a vertical cable tied to a pulley above at its other end. A load of weight {W} N is hung on the arm {x} m from the hinge. What is the tension in the cable, in N?",
          "Ein gleichförmiger Lastarm mit {P} N Gewichtskraft und {L} m Länge ist an einem Ende gelenkig an einem Pfosten an der Wand befestigt und wird am anderen Ende durch ein senkrechtes, an einer Rolle darüber befestigtes Stahlseil waagerecht gehalten. Eine Last mit {W} N Gewichtskraft hängt {x} m vom Gelenk entfernt am Arm. Wie groß ist die Seilkraft in N?",
        ),
      },
      { // 5: lamba kolu
        text: T(
          "Ağırlığı {P} N, boyu {L} m olan türdeş bir çubuk kol, bir ucundan duvara menteşeyle bağlanmış; diğer ucundan tavana bağlı düşey bir telle yatay olarak dengede tutuluyor. Kola menteşeden {x} m uzaklıkta {W} N ağırlığında bir sokak lambası asılıyor. Teldeki gerilme kuvveti kaç N olur?",
          "A uniform rod arm of weight {P} N and length {L} m is hinged to a wall at one end and held horizontal by a vertical wire tied to the ceiling at its other end. A street lamp of weight {W} N is hung on the arm {x} m from the hinge. What is the tension in the wire, in N?",
          "Ein gleichförmiger Stabarm mit {P} N Gewichtskraft und {L} m Länge ist an einem Ende gelenkig an der Wand befestigt und wird am anderen Ende durch einen senkrechten, an der Decke befestigten Draht waagerecht gehalten. Eine Straßenlampe mit {W} N Gewichtskraft hängt {x} m vom Gelenk entfernt am Arm. Wie groß ist die Drahtkraft in N?",
        ),
      },
    ],
  });

  add({
    id: "fiz12-tork-tahta-devrilme", topic: "tork", grade: 12, level: 3,
    vars: { L: { values: [4, 6, 8] }, a: { values: [1, 1.5, 2] }, P: { values: [200, 300, 400] }, W: { values: [500, 600, 800] }, y: "P * (L / 2 - a) / W" },
    where: ["L / 2 > a", "y < a", "y > 0.2", "abs(y * 100 - round(y * 100, 0)) < 0.001"],
    answer: "y", decimals: 2, unit: "m",
    distractors: ["P * a / W", "P * L / (2 * W)", "W * (L / 2 - a) / P", "L / 2 - a"],
    text: T(
      "Boyu {L} m, ağırlığı {P} N olan türdeş bir tahta yatay olarak iki desteğin üzerinde duruyor: desteklerden biri tahtanın sol ucunda, diğeri sağ ucundan {a} m içeridedir. Ağırlığı {W} N olan bir çocuk, sağdaki desteği geçip tahtanın dışarı taşan kısmında uca doğru yürüyor. Tahta devrilmeden çocuk sağdaki desteğin en fazla kaç m ötesine gidebilir?",
      "A uniform plank of length {L} m and weight {P} N lies horizontally on two supports: one at its left end and one {a} m in from its right end. A child of weight {W} N walks past the right support onto the overhanging part towards the end. How far beyond the right support, in m, can the child go before the plank tips?",
      "Ein homogenes Brett (Länge {L} m, Gewichtskraft {P} N) liegt waagerecht auf zwei Stützen: eine am linken Ende, die andere {a} m vom rechten Ende entfernt. Ein Kind mit der Gewichtskraft {W} N geht über die rechte Stütze hinaus auf das überstehende Stück. Wie weit in m hinter die rechte Stütze kann es gehen, bevor das Brett kippt?",
    ),
    // Kurgular: aynı model (sağ desteğe göre tork dengesi); farklı bilinmeyen ve düzenek.
    scenarios: [
      {}, // 1: iki destek üzerinde tahta, devrilmeden gidilebilen en büyük uzaklık (ana şablon)
      { // 2: ters soru — tahtanın ağırlığı
        answer: "P", decimals: 0, unit: "N",
        distractors: ["W * y / (L / 2)", "W * y / a", "W * (L / 2 - a) / y", "W"],
        text: T(
          "Boyu {L} m olan türdeş bir iskele tahtası yatay olarak iki desteğin üzerinde duruyor: desteklerden biri sol uçta, diğeri sağ uçtan {a} m içeridedir. Ağırlığı {W} N olan bir işçi sağdaki desteği geçip tahtanın taşan kısmında yürüyor ve desteğin {y:2} m ötesine geçince tahta devrilmeye başlıyor. Tahtanın ağırlığı kaç N'dur?",
          "A uniform scaffold plank of length {L} m rests horizontally on two supports: one at the left end and one {a} m in from the right end. A worker of weight {W} N walks past the right support onto the overhang; the plank begins to tip when the worker is {y:2} m beyond the support. What is the weight of the plank, in N?",
          "Ein homogenes Gerüstbrett der Länge {L} m liegt waagerecht auf zwei Stützen: eine am linken Ende, die andere {a} m vom rechten Ende entfernt. Ein Arbeiter mit {W} N geht über die rechte Stütze hinaus; das Brett beginnt zu kippen, sobald er {y:2} m hinter der Stütze steht. Wie groß ist die Gewichtskraft des Bretts in N?"),
        steps: {
          tr: ["Devrilme anında sol destek ayrılır; torkları sağ desteğe göre yazarız. Tahtanın ağırlık merkezi sağ destekten {=L/2-a} m uzaktadır.", "P · {=L/2-a} = {W} · {y:2} → P = {=W*y:2} / {=L/2-a} = {P} N."],
          en: ["At the tipping point the left support loses contact; take torques about the right support. The plank's centre of gravity is {=L/2-a} m from it.", "P · {=L/2-a} = {W} · {y:2} → P = {=W*y:2} / {=L/2-a} = {P} N."],
          de: ["Beim Kippen löst sich die linke Stütze; Drehmomente um die rechte Stütze. Der Schwerpunkt des Bretts liegt {=L/2-a} m von ihr entfernt.", "P · {=L/2-a} = {W} · {y:2} → P = {=W*y:2} / {=L/2-a} = {P} N."],
        },
      },
      { // 3: devrilme eşiğinde sağ desteğin yükü (ΣF = 0)
        answer: "P + W", decimals: 0, unit: "N",
        distractors: ["P", "W", "P + W - W * y / a", "(P + W) / 2"],
        text: T(
          "Boyu {L} m, ağırlığı {P} N olan türdeş bir inşaat tahtası, biri sol uçta, diğeri sağ uçtan {a} m içeride iki iskele desteğinin üzerinde yatay duruyor. Ağırlığı {W} N olan bir usta taşan kısımda ilerleyip tahtanın tam devrilmek üzere olduğu konuma geliyor. Bu anda sağdaki destek tahtaya kaç N'luk kuvvet uygular?",
          "A uniform building plank of length {L} m and weight {P} N lies horizontally on two scaffold supports, one at the left end and one {a} m in from the right end. A builder of weight {W} N moves along the overhang to the point where the plank is just about to tip. What force does the right support exert on the plank at that moment, in N?",
          "Ein homogenes Baubrett der Länge {L} m und der Gewichtskraft {P} N liegt waagerecht auf zwei Gerüststützen, eine am linken Ende, die andere {a} m vom rechten Ende entfernt. Ein Bauarbeiter mit {W} N geht auf dem überstehenden Stück bis zu der Stelle, an der das Brett gerade kippt. Welche Kraft übt die rechte Stütze in diesem Moment auf das Brett aus, in N?"),
        steps: {
          tr: ["Devrilme eşiğinde sol destek tahtaya kuvvet uygulamaz; tüm yükü sağ destek taşır.", "Düşey kuvvetlerin dengesi: N<sub>sağ</sub> = {P} + {W} = {=P+W} N."],
          en: ["At the tipping threshold the left support exerts no force; the right support carries the whole load.", "Vertical force balance: N<sub>right</sub> = {P} + {W} = {=P+W} N."],
          de: ["An der Kippgrenze übt die linke Stütze keine Kraft aus; die rechte trägt die gesamte Last.", "Kräftegleichgewicht senkrecht: N<sub>rechts</sub> = {P} + {W} = {=P+W} N."],
        },
      },
      { // 4: oyun parkı — uca varabilen en büyük ağırlık
        vars: { L: { values: [4, 6, 8] }, a: { values: [1, 1.5, 2] }, P: { values: [200, 300, 400, 600] }, M: "P * (L / 2 - a) / a" },
        where: ["L / 2 > a", "abs(M - round(M)) < 0.000001"],
        answer: "M", decimals: 0, unit: "N",
        distractors: ["P * a / (L / 2 - a)", "P * (L / 2 - a)", "P * L / (2 * a)", "P * (L / 2) / (L - a)"],
        text: T(
          "Boyu {L} m, ağırlığı {P} N olan türdeş bir oyun parkı tahtası, biri sol uçta, diğeri sağ uçtan {a} m içeride iki beton ayağın üzerinde yatay duruyor. Bir çocuk sağ ayağın ötesinde, tahtanın tam ucuna kadar yürüyebilecek. Tahta devrilmeden bunun mümkün olması için çocuğun ağırlığı en fazla kaç N olabilir?",
          "A uniform playground plank of length {L} m and weight {P} N lies horizontally on two concrete posts, one at the left end and one {a} m in from the right end. A child wants to walk beyond the right post all the way to the very end of the plank. What is the largest weight, in N, the child may have so that the plank does not tip?",
          "Ein homogenes Spielplatzbrett der Länge {L} m und der Gewichtskraft {P} N liegt waagerecht auf zwei Betonpfosten, einer am linken Ende, der andere {a} m vom rechten Ende entfernt. Ein Kind soll über den rechten Pfosten hinaus bis ganz ans Ende gehen können. Wie groß darf die Gewichtskraft des Kindes höchstens sein, in N, damit das Brett nicht kippt?"),
        steps: {
          tr: ["Sınır durum: çocuk tahtanın ucunda (sağ destekten {a} m ötede) iken sol destek ayrılmak üzeredir. Torklar sağ desteğe göre:", "M · {a} = {P} · {=L/2-a} → M = {=P*(L/2-a)} / {a} = {M} N."],
          en: ["Limit case: with the child at the very end ({a} m beyond the right support) the left support is about to lift off. Torques about the right support:", "M · {a} = {P} · {=L/2-a} → M = {=P*(L/2-a)} / {a} = {M} N."],
          de: ["Grenzfall: Steht das Kind am Ende ({a} m hinter der rechten Stütze), hebt die linke Stütze gerade ab. Drehmomente um die rechte Stütze:", "M · {a} = {P} · {=L/2-a} → M = {=P*(L/2-a)} / {a} = {M} N."],
        },
      },
      { // 5: laboratuvar — çocuk sağ desteğin üzerindeyken sol desteğin kuvveti
        vars: { L: { values: [4, 6, 8] }, a: { values: [1, 1.5, 2] }, P: { values: [200, 300, 400, 600] }, W: { values: [500, 600, 800] }, N: "P * (L / 2 - a) / (L - a)" },
        where: ["L / 2 > a", "abs(N * 100 - round(N * 100)) < 0.000001"],
        answer: "N", decimals: 2, unit: "N",
        distractors: ["P / 2", "P * a / (L - a)", "P - N", "(P + W) * (L / 2 - a) / (L - a)"],
        text: T(
          "Boyu {L} m, ağırlığı {P} N olan türdeş bir ahşap tahta, laboratuvarda biri sol uçta, diğeri sağ uçtan {a} m içeride iki bıçak desteğin üzerinde yatay duruyor. Ağırlığı {W} N olan bir yük, sağdaki desteğin tam üzerine konuyor. Bu durumda soldaki destek tahtaya kaç N'luk kuvvet uygular?",
          "A uniform wooden plank of length {L} m and weight {P} N lies horizontally in a lab on two knife-edge supports, one at the left end and one {a} m in from the right end. A load of weight {W} N is placed exactly on the right support. What force does the left support exert on the plank, in N?",
          "Ein homogenes Holzbrett der Länge {L} m und der Gewichtskraft {P} N liegt im Labor waagerecht auf zwei Schneidenlagern, eines am linken Ende, das andere {a} m vom rechten Ende entfernt. Eine Last von {W} N wird genau auf die rechte Stütze gelegt. Welche Kraft übt die linke Stütze auf das Brett aus, in N?"),
        steps: {
          tr: ["Yük sağ desteğin tam üzerinde olduğundan sağ desteğe göre torka katkısı sıfırdır.", "Sağ desteğe göre tork dengesi: N · ({L} − {a}) = {P} · {=L/2-a} → N = {=P*(L/2-a)} / {=L-a} = {N:2} N. (Yükün ağırlığı sonucu etkilemez.)"],
          en: ["The load sits right on the right support, so it contributes no torque about it.", "Torque balance about the right support: N · ({L} − {a}) = {P} · {=L/2-a} → N = {=P*(L/2-a)} / {=L-a} = {N:2} N. (The load's weight does not matter.)"],
          de: ["Die Last liegt genau auf der rechten Stütze und liefert bezüglich ihr kein Drehmoment.", "Drehmomentgleichgewicht um die rechte Stütze: N · ({L} − {a}) = {P} · {=L/2-a} → N = {=P*(L/2-a)} / {=L-a} = {N:2} N. (Die Last spielt keine Rolle.)"],
        },
      },
    ],
  });

  add({
    id: "fiz12-tork-acili-kuvvet", topic: "tork", grade: 12, level: 1,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { F: { values: [10, 20, 30, 40, 50] }, d: { values: [0.5, 0.8, 1, 1.2, 2] }, ang: { values: [37, 53, 90] }, tau: "F * d * if(ang == 90, 1, if(ang == 37, 0.6, 0.8))" },
    answer: "tau", unit: "N·m",
    distractors: ["F * d", "F * d * if(ang == 90, 0.5, if(ang == 37, 0.8, 0.6))", "F / d", "F * d / 2"],
    text: withTrig(T(
      "Bir kapıya, menteşe ekseninden {d} m uzaklıktaki bir noktadan, kapı yüzeyiyle {ang}° açı yapan {F} N büyüklüğünde bir kuvvet uygulanıyor. Kuvvetin menteşe eksenine göre torkunun büyüklüğü kaç N·m olur?",
      "A force of {F} N is applied to a door at a point {d} m from the hinge axis, at an angle of {ang}° to the door surface. What is the magnitude of the torque about the hinge axis in N·m?",
      "Auf eine Tür wirkt im Abstand {d} m von der Scharnierachse eine Kraft von {F} N, die mit der Türfläche den Winkel {ang}° einschließt. Wie groß ist das Drehmoment bezüglich der Scharnierachse in N·m?",
    )),
    // Kurgular: aynı ilke (τ = F·d·sin θ); farklı bilinen/istenen ve düzenek.
    scenarios: [
      {}, // 1: kapı, tork büyüklüğü (ana şablon)
      { // 2: bahçe kapısı — torktan kuvveti bulma
        answer: "F", unit: "N", decimals: 0,
        distractors: ["tau / d", "tau * d", "tau / (d * if(ang == 90, 0.5, if(ang == 37, 0.8, 0.6)))", "tau"],
        text: withTrig(T(
          "Bir bahçe kapısını menteşe ekseninden {d} m uzaklıktaki bir noktadan iten kişi, kuvvetin doğrultusunu kapı yüzeyiyle {ang}° açı yapacak biçimde tutuyor. Kapıya menteşe eksenine göre {tau:2} N·m'lik tork uygulanması için kuvvetin büyüklüğü kaç N olmalıdır?",
          "Someone pushes a garden gate at a point {d} m from the hinge axis, holding the force at {ang}° to the gate surface. What must the magnitude of the force be, in N, to give a torque of {tau:2} N·m about the hinge axis?",
          "Eine Person drückt ein Gartentor in {d} m Abstand von der Scharnierachse, wobei die Kraft mit der Torfläche {ang}° einschließt. Wie groß muss die Kraft in N sein, damit bezüglich der Scharnierachse ein Drehmoment von {tau:2} N·m entsteht?",
        )),
        steps: {
          tr: ["τ = F·d·sin θ eşitliğinde F çözülür: F = τ / (d·sin θ).", "sin {ang}° = {=if(ang==90,1,if(ang==37,0.6,0.8))} olduğundan F = {tau:2} / ({d} · {=if(ang==90,1,if(ang==37,0.6,0.8))}) = {F} N."],
          en: ["Solve τ = F·d·sin θ for F: F = τ / (d·sin θ).", "With sin {ang}° = {=if(ang==90,1,if(ang==37,0.6,0.8))}: F = {tau:2} / ({d} · {=if(ang==90,1,if(ang==37,0.6,0.8))}) = {F} N."],
          de: ["M = F·d·sin θ nach F umgestellt: F = M / (d·sin θ).", "Mit sin {ang}° = {=if(ang==90,1,if(ang==37,0.6,0.8))}: F = {tau:2} / ({d} · {=if(ang==90,1,if(ang==37,0.6,0.8))}) = {F} N."],
        },
      },
      { // 3: garaj kapısı — torktan kuvvet uygulama noktasının uzaklığı
        answer: "d", unit: "m", decimals: 1,
        distractors: ["tau / F", "tau * F", "tau / (F * if(ang == 90, 0.5, if(ang == 37, 0.8, 0.6)))", "F / tau"],
        text: withTrig(T(
          "Bir garaj kapısının kolu, kuvvetin kapı yüzeyiyle {ang}° açı yapacağı biçimde {F} N'luk kuvvetle çekiliyor ve kapıya menteşe eksenine göre {tau:2} N·m'lik tork uygulanıyor. Kuvvetin uygulandığı nokta menteşe ekseninden kaç m uzaktadır?",
          "The handle of a garage door is pulled with a {F} N force that makes {ang}° with the door surface, giving a torque of {tau:2} N·m about the hinge axis. How far from the hinge axis is the point of application, in m?",
          "Der Griff eines Garagentors wird mit einer Kraft von {F} N gezogen, die mit der Torfläche {ang}° einschließt; bezüglich der Scharnierachse entsteht ein Drehmoment von {tau:2} N·m. Wie weit ist der Angriffspunkt von der Scharnierachse entfernt, in m?",
        )),
        steps: {
          tr: ["τ = F·d·sin θ eşitliğinden d = τ / (F·sin θ).", "sin {ang}° = {=if(ang==90,1,if(ang==37,0.6,0.8))} olduğundan d = {tau:2} / ({F} · {=if(ang==90,1,if(ang==37,0.6,0.8))}) = {d} m."],
          en: ["From τ = F·d·sin θ we get d = τ / (F·sin θ).", "With sin {ang}° = {=if(ang==90,1,if(ang==37,0.6,0.8))}: d = {tau:2} / ({F} · {=if(ang==90,1,if(ang==37,0.6,0.8))}) = {d} m."],
          de: ["Aus M = F·d·sin θ folgt d = M / (F·sin θ).", "Mit sin {ang}° = {=if(ang==90,1,if(ang==37,0.6,0.8))}: d = {tau:2} / ({F} · {=if(ang==90,1,if(ang==37,0.6,0.8))}) = {d} m."],
        },
      },
      { // 4: mutfak dolabı — iki zıt tork, bileşke tork
        vars: { F: { values: [10, 20, 30, 40, 50] }, d: { values: [0.5, 0.8, 1, 1.2, 2] }, ang: { values: [37, 53, 90] }, F2: { values: [2, 4, 5, 8] }, d2: { values: [0.2, 0.3, 0.4, 0.5] }, tau: "F * d * if(ang == 90, 1, if(ang == 37, 0.6, 0.8)) - F2 * d2" },
        where: ["tau > 0.2"],
        answer: "tau", unit: "N·m", decimals: 2,
        distractors: ["F * d * if(ang == 90, 1, if(ang == 37, 0.6, 0.8)) + F2 * d2", "F * d - F2 * d2", "F * d * if(ang == 90, 1, if(ang == 37, 0.6, 0.8))", "F2 * d2"],
        text: withTrig(T(
          "Bir mutfak dolabının kapağını, menteşe ekseninden {d} m uzaktan kapak yüzeyiyle {ang}° açı yapan {F} N'luk kuvvetle açmaya çalışan kişiye karşı, kapağı kapalı tutan mıknatıs menteşeden {d2} m uzakta kapak yüzeyine dik doğrultuda {F2} N'luk zıt yönlü bir kuvvet uygular. Kapağa menteşe eksenine göre etkiyen bileşke torkun büyüklüğü kaç N·m'dir?",
          "A person tries to open a kitchen cabinet door with a {F} N force applied {d} m from the hinge axis at {ang}° to the door surface. A magnet holding the door shut exerts an opposing {F2} N force perpendicular to the door surface, {d2} m from the hinge. What is the magnitude of the net torque on the door about the hinge axis, in N·m?",
          "Eine Person versucht, eine Küchenschranktür mit einer Kraft von {F} N zu öffnen, die {d} m von der Scharnierachse unter {ang}° zur Türfläche angreift. Ein Magnet hält die Tür zu und übt {d2} m vom Scharnier eine entgegengesetzte Kraft von {F2} N senkrecht zur Türfläche aus. Wie groß ist das resultierende Drehmoment auf die Tür bezüglich der Scharnierachse in N·m?",
        )),
        steps: {
          tr: ["Açan kuvvetin torku: τ<sub>1</sub> = {F} · {d} · sin {ang}° = {=F*d*if(ang==90,1,if(ang==37,0.6,0.8)):2} N·m.", "Mıknatısın torku (dik, zıt yönlü): τ<sub>2</sub> = {F2} · {d2} = {=F2*d2:2} N·m.", "Bileşke tork: {=F*d*if(ang==90,1,if(ang==37,0.6,0.8)):2} − {=F2*d2:2} = {tau:2} N·m."],
          en: ["Torque of the opening force: τ<sub>1</sub> = {F} · {d} · sin {ang}° = {=F*d*if(ang==90,1,if(ang==37,0.6,0.8)):2} N·m.", "Torque of the magnet (perpendicular, opposite sense): τ<sub>2</sub> = {F2} · {d2} = {=F2*d2:2} N·m.", "Net torque: {=F*d*if(ang==90,1,if(ang==37,0.6,0.8)):2} − {=F2*d2:2} = {tau:2} N·m."],
          de: ["Drehmoment der öffnenden Kraft: M<sub>1</sub> = {F} · {d} · sin {ang}° = {=F*d*if(ang==90,1,if(ang==37,0.6,0.8)):2} N·m.", "Drehmoment des Magneten (senkrecht, entgegengesetzt): M<sub>2</sub> = {F2} · {d2} = {=F2*d2:2} N·m.", "Resultierendes Drehmoment: {=F*d*if(ang==90,1,if(ang==37,0.6,0.8)):2} − {=F2*d2:2} = {tau:2} N·m."],
        },
      },
      { // 5: sınıf kapısı — torktan kuvvetin açısını bulma
        answer: "ang", unit: "°", decimals: 0,
        distractors: ["90 - ang", "if(ang == 90, 53, 90)", "45", "30"],
        text: withTrig(T(
          "Okul sınıfının kapısını bir öğrenci menteşe ekseninden {d} m uzaklıktaki bir noktadan {F} N'luk kuvvetle itiyor ve kapıya menteşe eksenine göre {tau:2} N·m'lik tork uyguluyor. Kuvvet, kapı yüzeyiyle kaç derecelik açı yapmaktadır? (Açı 37°, 53° ya da 90° olarak ölçülmüştür.)",
          "A student pushes a classroom door with a {F} N force at a point {d} m from the hinge axis and produces a torque of {tau:2} N·m about the hinge axis. What angle, in degrees, does the force make with the door surface? (The angle was measured as 37°, 53° or 90°.)",
          "Ein Schüler drückt eine Klassenzimmertür mit einer Kraft von {F} N in {d} m Abstand von der Scharnierachse und erzeugt bezüglich der Scharnierachse ein Drehmoment von {tau:2} N·m. Welchen Winkel in Grad schließt die Kraft mit der Türfläche ein? (Gemessen wurde 37°, 53° oder 90°.)",
        )),
        steps: {
          tr: ["Dik bileşenin torku τ = F·d·sin θ olduğundan sin θ = τ / (F·d).", "sin θ = {tau:2} / ({F} · {d}) = {=tau/(F*d):2} → θ = {ang}°."],
          en: ["Since τ = F·d·sin θ, sin θ = τ / (F·d).", "sin θ = {tau:2} / ({F} · {d}) = {=tau/(F*d):2} → θ = {ang}°."],
          de: ["Wegen M = F·d·sin θ ist sin θ = M / (F·d).", "sin θ = {tau:2} / ({F} · {d}) = {=tau/(F*d):2} → θ = {ang}°."],
        },
      },
    ],
  });

  add({
    id: "fiz12-tork-siralama", topic: "tork", grade: 12, level: 2,
    vars: {
      FK: { values: [20, 40, 60] }, FL: { values: [20, 40, 60] }, FM: { values: [20, 40, 60] },
      dK: { values: [10, 20, 30] }, dL: { values: [10, 20, 30] }, dM: { values: [10, 20, 30] },
      sK: { values: [0.5, 1] }, sL: { values: [0.5, 1] }, sM: { values: [0.5, 1] },
    },
    where: "FK * dK * sK != FL * dL * sL || FL * dL * sL != FM * dM * sM",
    items: { K: "FK * dK * sK", L: "FL * dL * sL", M: "FM * dM * sM" },
    symbol: "τ",
    text: T(
      "K, L ve M anahtarlarıyla cıvatalar döndürülüyor. K anahtarına cıvatadan {dK} cm uzaklıkta, anahtarla {if:sK == 1|90|30}° açı yapan {FK} N; L anahtarına {dL} cm uzaklıkta, {if:sL == 1|90|30}° açıyla {FL} N; M anahtarına ise {dM} cm uzaklıkta, {if:sM == 1|90|30}° açıyla {FM} N büyüklüğünde kuvvet uygulanıyor. Cıvatalara uygulanan torklar τ<sub>K</sub>, τ<sub>L</sub> ve τ<sub>M</sub> arasındaki ilişki nedir? (sin 30° = 0,5)",
      "Bolts are turned with wrenches K, L and M. On K a force of {FK} N acts {dK} cm from the bolt at {if:sK == 1|90|30}° to the wrench; on L {FL} N acts {dL} cm from the bolt at {if:sL == 1|90|30}°; on M {FM} N acts {dM} cm from the bolt at {if:sM == 1|90|30}°. How are the torques τ<sub>K</sub>, τ<sub>L</sub> and τ<sub>M</sub> related? (sin 30° = 0.5)",
      "Schrauben werden mit den Schlüsseln K, L und M gedreht. Auf K wirkt {dK} cm von der Schraube entfernt eine Kraft von {FK} N unter {if:sK == 1|90|30}° zum Schlüssel; auf L {FL} N im Abstand {dL} cm unter {if:sL == 1|90|30}°; auf M {FM} N im Abstand {dM} cm unter {if:sM == 1|90|30}°. Wie verhalten sich die Drehmomente τ<sub>K</sub>, τ<sub>L</sub> und τ<sub>M</sub>? (sin 30° = 0,5)",
    ),
    // Kurgular: aynı model (τ = F·d·sinθ ile sıralama); farklı düzenek ve anlatım (kapı, pedal, direksiyon, mafsallı çubuk).
    scenarios: [
      {}, // 1: K, L, M anahtarları (ana şablon)
      { // 2: bisiklet pedal kolları
        text: T(
          "Üç bisikletçinin pedal kolları farklıdır. Pedal ekseni ile pedal arası K'de {dK} cm, L'de {dL} cm, M'de {dM} cm'dir. Pedallara ayakla K'de {FK} N, L'de {FL} N, M'de {FM} N'luk kuvvet uygulanıyor; kuvvet, pedal koluyla K'de {if:sK == 1|90|30}°, L'de {if:sL == 1|90|30}°, M'de {if:sM == 1|90|30}° yapıyor. Pedal eksenine göre torklar τ<sub>K</sub>, τ<sub>L</sub> ve τ<sub>M</sub> için doğru sıralama hangisidir? (sin 30° = 0,5)",
          "Three cyclists have different crank arms: the distance from the pedal axle to the pedal is {dK} cm for K, {dL} cm for L and {dM} cm for M. The foot pushes with {FK} N on K, {FL} N on L and {FM} N on M, the force making {if:sK == 1|90|30}°, {if:sL == 1|90|30}° and {if:sM == 1|90|30}° with the crank arm respectively. Which ordering of the torques τ<sub>K</sub>, τ<sub>L</sub> and τ<sub>M</sub> about the axle is correct? (sin 30° = 0.5)",
          "Drei Radfahrer haben unterschiedliche Kurbelarme: Der Abstand von der Tretlagerachse zum Pedal beträgt bei K {dK} cm, bei L {dL} cm und bei M {dM} cm. Der Fuß drückt bei K mit {FK} N, bei L mit {FL} N und bei M mit {FM} N, wobei die Kraft mit dem Kurbelarm {if:sK == 1|90|30}°, {if:sL == 1|90|30}° bzw. {if:sM == 1|90|30}° einschließt. Welche Reihenfolge der Drehmomente τ<sub>K</sub>, τ<sub>L</sub> und τ<sub>M</sub> bezüglich der Achse stimmt? (sin 30° = 0,5)",
        ),
      },
      { // 3: kapılar, menteşeye göre
        text: T(
          "K, L ve M kapıları menteşelerinden itiliyor: K kapısında menteşeden {dK} cm ötede kapı yüzeyi ile {if:sK == 1|90|30}° açıyla {FK} N, L kapısında {dL} cm ötede {if:sL == 1|90|30}° açıyla {FL} N, M kapısında {dM} cm ötede {if:sM == 1|90|30}° açıyla {FM} N'luk itme var. Menteşe eksenlerine göre torkları büyükten küçüğe nasıl sıralanır? (sin 30° = 0,5)",
          "Doors K, L and M are pushed away from their hinges: on door K, {FK} N at {dK} cm from the hinge and {if:sK == 1|90|30}° to the door surface; on door L, {FL} N at {dL} cm and {if:sL == 1|90|30}°; on door M, {FM} N at {dM} cm and {if:sM == 1|90|30}°. How do the torques about the hinge axes compare? (sin 30° = 0.5)",
          "Die Türen K, L und M werden abseits der Scharniere gedrückt: bei Tür K mit {FK} N im Abstand {dK} cm vom Scharnier und {if:sK == 1|90|30}° zur Türfläche, bei Tür L mit {FL} N im Abstand {dL} cm und {if:sL == 1|90|30}°, bei Tür M mit {FM} N im Abstand {dM} cm und {if:sM == 1|90|30}°. Wie verhalten sich die Drehmomente bezüglich der Scharnierachsen? (sin 30° = 0,5)",
        ),
      },
      { // 4: direksiyonlar
        text: T(
          "Farklı çaplarda üç direksiyon simidi var. Dönme ekseninden elin tuttuğu noktaya uzaklık simit K'de {dK} cm, simit L'de {dL} cm, simit M'de {dM} cm'dir. Eller simidi K'de {FK} N, L'de {FL} N, M'de {FM} N ile çeviriyor; kuvvet, yarıçap doğrultusuyla K'de {if:sK == 1|90|30}°, L'de {if:sL == 1|90|30}°, M'de {if:sM == 1|90|30}° yapıyor (90° ise kuvvet simidin teğetidir). Direksiyon milinde oluşan τ<sub>K</sub>, τ<sub>L</sub>, τ<sub>M</sub> torkları arasındaki ilişki nedir? (sin 30° = 0,5)",
          "Three steering wheels have different sizes. The hand grips the rim at {dK} cm from the column axis on K, {dL} cm on L and {dM} cm on M. The hands turn with {FK} N on K, {FL} N on L and {FM} N on M; the force makes {if:sK == 1|90|30}°, {if:sL == 1|90|30}° and {if:sM == 1|90|30}° with the radius direction (90° means tangential to the rim). How are the torques τ<sub>K</sub>, τ<sub>L</sub>, τ<sub>M</sub> on the steering column related? (sin 30° = 0.5)",
          "Drei Lenkräder haben unterschiedliche Größen. Die Hand greift am Kranz im Abstand {dK} cm (K), {dL} cm (L) bzw. {dM} cm (M) von der Lenksäulenachse. Die Hände drehen mit {FK} N (K), {FL} N (L) und {FM} N (M); die Kraft schließt mit der Radiusrichtung {if:sK == 1|90|30}°, {if:sL == 1|90|30}° bzw. {if:sM == 1|90|30}° ein (90° heißt tangential zum Kranz). Wie verhalten sich die Drehmomente τ<sub>K</sub>, τ<sub>L</sub>, τ<sub>M</sub> an der Lenksäule? (sin 30° = 0,5)",
        ),
      },
      { // 5: mafsallı çubuklar
        text: T(
          "Yatay üç çubuk, birer uçlarından duvardaki mafsala bağlıdır. İpler çubuklara mafsaldan {dK} cm (K), {dL} cm (L) ve {dM} cm (M) uzakta bağlanmıştır. İplerdeki gerilmeler sırasıyla {FK} N, {FL} N ve {FM} N'dur; ipler çubuklarla sırasıyla {if:sK == 1|90|30}°, {if:sL == 1|90|30}° ve {if:sM == 1|90|30}° açı oluşturur. Mafsal noktasına göre ipin çubuklara uyguladığı τ<sub>K</sub>, τ<sub>L</sub>, τ<sub>M</sub> torkları için hangisi doğrudur? (sin 30° = 0,5)",
          "Three horizontal rods are each hinged to a wall at one end. Strings are tied to the rods {dK} cm (K), {dL} cm (L) and {dM} cm (M) from the hinge. The string tensions are {FK} N, {FL} N and {FM} N, and the strings make {if:sK == 1|90|30}°, {if:sL == 1|90|30}° and {if:sM == 1|90|30}° with the rods. Which statement about the torques τ<sub>K</sub>, τ<sub>L</sub>, τ<sub>M</sub> of the strings about the hinge is correct? (sin 30° = 0.5)",
          "Drei waagerechte Stäbe sind mit je einem Ende an einer Wand gelenkig befestigt. Seile greifen {dK} cm (K), {dL} cm (L) bzw. {dM} cm (M) vom Gelenk entfernt an. Die Seilkräfte betragen {FK} N, {FL} N und {FM} N; die Seile schließen mit den Stäben {if:sK == 1|90|30}°, {if:sL == 1|90|30}° bzw. {if:sM == 1|90|30}° ein. Welche Aussage über die Drehmomente τ<sub>K</sub>, τ<sub>L</sub>, τ<sub>M</sub> der Seile bezüglich des Gelenks stimmt? (sin 30° = 0,5)",
        ),
      },
    ],
  });

  add({
    id: "fiz12-kavram-tork", topic: "tork", grade: 12, level: 1,
    bank: [
      V(T("Ağır bir kapıyı en küçük kuvvetle açmak için kuvvet nereye ve nasıl uygulanmalıdır?", "To open a heavy door with the smallest possible force, where and how should the force be applied?", "Wo und wie muss man die Kraft ansetzen, um eine schwere Tür mit möglichst kleiner Kraft zu öffnen?"),
        T("Menteşeden en uzak noktaya, kapı yüzeyine dik olarak", "At the point farthest from the hinge, perpendicular to the door", "Am weitesten vom Scharnier entfernt, senkrecht zur Tür"),
        [T("Menteşenin hemen yanına, kapıya dik olarak", "Right next to the hinge, perpendicular to the door", "Direkt neben dem Scharnier, senkrecht zur Tür"), T("Menteşeden en uzak noktaya, kapı yüzeyine paralel olarak", "At the point farthest from the hinge, parallel to the door", "Am weitesten vom Scharnier entfernt, parallel zur Tür"), T("Kapının ortasına, menteşeye doğru", "At the middle of the door, towards the hinge", "In der Türmitte, zum Scharnier hin"), T("Nereye uygulandığı önemli değildir, yalnızca büyüklüğü önemlidir", "It does not matter where; only the size of the force matters", "Der Angriffspunkt ist egal, nur der Betrag zählt")],
        T("Tork τ = F·d·sin θ'dır. Gereken torku en küçük kuvvetle elde etmek için d (menteşeye uzaklık) en büyük, sin θ ise 1 olmalıdır; yani kuvvet en uzak noktaya ve kapıya dik uygulanır. Kapıya paralel kuvvet menteşeden geçtiği için tork oluşturmaz.",
          "Torque is τ = F·d·sin θ. To get the required torque with the smallest force, d (distance from the hinge) must be largest and sin θ = 1, so push at the farthest point, perpendicular to the door. A force parallel to the door points through the hinge and produces no torque.",
          "Das Drehmoment ist M = F·d·sin θ. Für das nötige Drehmoment mit kleinster Kraft muss d (Abstand vom Scharnier) maximal und sin θ = 1 sein: also am weitesten entfernt und senkrecht zur Tür drücken. Eine Kraft parallel zur Tür zeigt durch das Scharnier und erzeugt kein Drehmoment.")),
      V(T("Bir cismin dengede (durgun) kalabilmesi için hangi koşullar birlikte sağlanmalıdır?", "Which conditions must hold together for an object to stay in equilibrium (at rest)?", "Welche Bedingungen müssen zusammen erfüllt sein, damit ein Körper im Gleichgewicht (in Ruhe) bleibt?"),
        T("Cisme etki eden net kuvvet de net tork da sıfır olmalıdır", "Both the net force and the net torque on it must be zero", "Sowohl die resultierende Kraft als auch das resultierende Drehmoment müssen null sein"),
        [T("Yalnızca net kuvvet sıfır olmalıdır", "Only the net force must be zero", "Nur die resultierende Kraft muss null sein"), T("Yalnızca net tork sıfır olmalıdır", "Only the net torque must be zero", "Nur das resultierende Drehmoment muss null sein"), T("Cisme hiç kuvvet etki etmemelidir", "No force may act on it at all", "Es darf überhaupt keine Kraft wirken"), T("Bütün kuvvetler aynı noktaya uygulanmalıdır", "All forces must act at the same point", "Alle Kräfte müssen im selben Punkt angreifen")],
        T("Net kuvvet sıfır olsa bile kuvvetler farklı noktalara uygulanmışsa (kuvvet çifti) cisim döner; net tork sıfır olsa bile net kuvvet varsa cisim öteleme hareketi yapar. Durgun denge için ikisi birden sıfır olmalıdır. Dengedeki cisme kuvvet etki edebilir; önemli olan kuvvetlerin ve torkların birbirini dengelemesidir.",
          "Even with zero net force, forces acting at different points (a couple) make the object rotate; even with zero net torque, a net force makes it accelerate. For static equilibrium both must be zero. Forces can act on an object in equilibrium; what matters is that forces and torques cancel.",
          "Auch bei verschwindender resultierender Kraft dreht sich der Körper, wenn die Kräfte an verschiedenen Punkten angreifen (Kräftepaar); auch bei verschwindendem Drehmoment beschleunigt eine resultierende Kraft ihn. Für das Gleichgewicht müssen beide null sein. Kräfte dürfen wirken, sie müssen sich nur aufheben.")),
      V(T("Bir kuvvetin bir dönme eksenine göre torku hangi durumda sıfırdır?", "When is the torque of a force about an axis of rotation zero?", "Wann ist das Drehmoment einer Kraft bezüglich einer Drehachse null?"),
        T("Kuvvetin doğrultusu dönme ekseninden geçtiğinde", "When the line of action of the force passes through the axis", "Wenn die Wirkungslinie der Kraft durch die Achse geht"),
        [T("Kuvvet kola dik uygulandığında", "When the force is perpendicular to the lever arm", "Wenn die Kraft senkrecht zum Hebelarm wirkt"), T("Kuvvet çok büyük olduğunda", "When the force is very large", "Wenn die Kraft sehr groß ist"), T("Kuvvet eksenden en uzak noktaya uygulandığında", "When the force acts at the point farthest from the axis", "Wenn die Kraft am weitesten von der Achse angreift"), T("Cisim hareket hâlindeyken", "When the object is moving", "Wenn sich der Körper bewegt")],
        T("Tork, kuvvet ile kuvvetin doğrultusunun eksene olan dik uzaklığının çarpımıdır. Kuvvetin doğrultusu eksenden geçiyorsa bu dik uzaklık sıfırdır, tork da sıfır olur. Kola dik kuvvet ise en büyük torku verir.",
          "Torque is the force times the perpendicular distance from the axis to its line of action. If the line of action passes through the axis, this distance is zero and so is the torque. A force perpendicular to the arm gives the largest torque.",
          "Das Drehmoment ist Kraft mal senkrechter Abstand der Wirkungslinie von der Achse. Geht die Wirkungslinie durch die Achse, ist dieser Abstand und damit das Drehmoment null. Eine Kraft senkrecht zum Hebelarm liefert das größte Drehmoment.")),
      V(T("Bir kuvvet, dönme eksenine r uzaklıktaki bir noktaya uygulanıyor ve doğrultusu, eksenden bu noktaya çizilen doğru ile θ açısı yapıyor. Kuvvetin eksene göre torku nasıl bulunur?", "A force is applied at a point a distance r from the axis of rotation, and its line makes an angle θ with the line from the axis to that point. How is the torque about the axis found?", "Eine Kraft greift in einem Abstand r von der Drehachse an, und ihre Richtung schließt mit der Geraden von der Achse zum Angriffspunkt den Winkel θ ein. Wie berechnet man das Drehmoment bezüglich der Achse?"),
        T("τ = F·r·sinθ; yalnız kuvvetin kola dik bileşeni tork oluşturur", "τ = F·r·sinθ; only the force component perpendicular to the arm gives torque", "τ = F·r·sinθ; nur die zum Hebelarm senkrechte Kraftkomponente wirkt als Drehmoment"),
        [T("τ = F·r·cosθ; yalnız kola paralel bileşen tork oluşturur", "τ = F·r·cosθ; only the force component parallel to the arm gives torque", "τ = F·r·cosθ; nur die zum Hebelarm parallele Komponente erzeugt ein Drehmoment"), T("τ = F·r; kuvvetin yönünden bağımsızdır, açının etkisi yoktur", "τ = F·r; it does not depend on the angle of the force at all", "τ = F·r; es hängt überhaupt nicht vom Winkel zwischen Kraft und Arm ab"), T("τ = F + r; kuvvet ile kola olan uzaklık toplanarak bulunur", "τ = F + r; the force and the distance to the pivot are added", "τ = F + r; Kraft und Abstand zur Drehachse werden einfach addiert"), T("τ = F/r; kuvvetin uygulandığı uzaklık arttıkça tork azalır", "τ = F/r; the torque decreases as the distance from the pivot grows", "τ = F/r; das Drehmoment sinkt mit wachsendem Abstand zur Drehachse")],
        T("Tork, kuvvetin eksene göre dönme etkisidir: τ = r·F·sinθ. Kolun doğrultusundaki bileşen (F·cosθ) eksen doğrultusunda çektiği için dönme oluşturmaz; θ = 90° iken tork en büyük, θ = 0° iken sıfırdır.",
          "Torque is the turning effect of a force about an axis: τ = r·F·sinθ. The component along the arm (F·cosθ) pulls along the line through the axis and causes no rotation; the torque is greatest at θ = 90° and zero at θ = 0°.",
          "Das Drehmoment ist die Drehwirkung einer Kraft bezüglich einer Achse: τ = r·F·sinθ. Die Komponente entlang des Hebelarms (F·cosθ) zieht in Richtung der Achse und bewirkt keine Drehung; bei θ = 90° ist das Drehmoment maximal, bei θ = 0° null.")),
      V(T("Ağırlığı ihmal edilen bir tahterevallinin dayanak noktasının bir yanında 40 kg'lık çocuk, dayanaktan 1,5 m uzakta oturuyor. Tahterevalli yatay dengede kalması için diğer yanda, dayanaktan 1,0 m uzakta oturması gereken çocuğun kütlesi kaç kg olmalıdır?", "On a seesaw of negligible weight, a 40 kg child sits 1.5 m from the pivot. For the seesaw to stay balanced horizontally, what must be the mass of a child sitting 1.0 m from the pivot on the other side?", "Auf einer Wippe mit vernachlässigbarem Gewicht sitzt ein 40-kg-Kind 1,5 m vom Drehpunkt entfernt. Welche Masse muss ein Kind haben, das auf der anderen Seite 1,0 m vom Drehpunkt entfernt sitzt, damit die Wippe waagerecht im Gleichgewicht bleibt?"),
        T("60 kg", "60 kg", "60 kg"),
        [T("40 kg", "40 kg", "40 kg"), T("30 kg", "30 kg", "30 kg"), T("90 kg", "90 kg", "90 kg"), T("27 kg", "27 kg", "27 kg")],
        T("Dengede net tork sıfırdır: m₁·g·d₁ = m₂·g·d₂ olduğundan m₂ = 40·1,5/1,0 = 60 kg bulunur. Dayanağa daha yakın oturan çocuğun dengeyi sağlaması için daha ağır olması gerekir.",
          "At balance the net torque is zero: m₁·g·d₁ = m₂·g·d₂, so m₂ = 40·1.5/1.0 = 60 kg. The child sitting closer to the pivot has to be heavier to balance it.",
          "Im Gleichgewicht ist das Gesamtdrehmoment null: m₁·g·d₁ = m₂·g·d₂, also m₂ = 40·1,5/1,0 = 60 kg. Das Kind, das näher am Drehpunkt sitzt, muss schwerer sein, um die Wippe auszugleichen.")),
    ],
  });

  QB.solve({
    "fiz11-manyetik-alan-tel": {
      tr: ["Uzun düz telin manyetik alanı B = 2·10⁻⁷ · I / d (tesla); d metre cinsinden yazılmalıdır: d = {d} cm = {=d/100} m.", "B = 2·10⁻⁷ · {I} / {=d/100} = {=20*I/d:2}·10⁻⁶ T.", "B = {B:2} μT. (Uzaklık iki katına çıkarsa alan yarıya iner.)"],
      en: ["The field of a long straight wire is B = 2·10⁻⁷ · I / d (tesla) with d in metres: d = {d} cm = {=d/100} m.", "B = 2·10⁻⁷ · {I} / {=d/100} = {=20*I/d:2}·10⁻⁶ T.", "B = {B:2} μT. (Doubling the distance halves the field.)"],
      de: ["Für einen langen geraden Draht gilt B = 2·10⁻⁷ · I / d (Tesla), d in Metern: d = {d} cm = {=d/100} m.", "B = 2·10⁻⁷ · {I} / {=d/100} = {=20*I/d:2}·10⁻⁶ T.", "B = {B:2} μT. (Doppelter Abstand → halbe Flussdichte.)"],
    },
    "fiz11-manyetik-alfa-proton-yaricap": {
      tr: ["Manyetik kuvvet merkezcil kuvveti sağlar: q·v·B = m·v² / r → r = m·v / (q·B) = p / (q·B).", "{if:c == 1|Sürat aynı: r ∝ m / q; r<sub>α</sub> / r<sub>p</sub> = 4 / 2 = 2.|{if:c == 2|Momentum aynı: r ∝ 1 / q; r<sub>α</sub> / r<sub>p</sub> = 1 / 2.|Kinetik enerji aynı: p = √(2·m·E) olduğundan r ∝ √m / q; r<sub>α</sub> / r<sub>p</sub> = √4 / 2 = 1.}}", "r<sub>α</sub> = {ra} cm."],
      en: ["The magnetic force provides the centripetal force: q·v·B = m·v² / r → r = m·v / (q·B) = p / (q·B).", "{if:c == 1|Same speed: r ∝ m / q; r<sub>α</sub> / r<sub>p</sub> = 4 / 2 = 2.|{if:c == 2|Same momentum: r ∝ 1 / q; r<sub>α</sub> / r<sub>p</sub> = 1 / 2.|Same kinetic energy: p = √(2·m·E), so r ∝ √m / q; r<sub>α</sub> / r<sub>p</sub> = √4 / 2 = 1.}}", "r<sub>α</sub> = {ra} cm."],
      de: ["Die Lorentzkraft liefert die Zentripetalkraft: q·v·B = m·v² / r → r = m·v / (q·B) = p / (q·B).", "{if:c == 1|Gleiche Geschwindigkeit: r ∝ m / q; r<sub>α</sub> / r<sub>p</sub> = 4 / 2 = 2.|{if:c == 2|Gleicher Impuls: r ∝ 1 / q; r<sub>α</sub> / r<sub>p</sub> = 1 / 2.|Gleiche kinetische Energie: p = √(2·m·E), also r ∝ √m / q; r<sub>α</sub> / r<sub>p</sub> = √4 / 2 = 1.}}", "r<sub>α</sub> = {ra} cm."],
    },
    "fiz11-paralel-tel-yargi": {
      tr: ["Aynı yönlü akım taşıyan paralel teller birbirini çeker, zıt yönlü akım taşıyanlar iter. Akımlar {if:same|aynı|zıt} yönlü olduğundan teller birbirini {if:same|çeker|iter} → I. yargı {if:s1 == same|doğru|yanlış}.", "Teller arasındaki kuvvetler etki–tepki çiftidir (Newton'ın 3. yasası); akımlar farklı olsa da büyüklükleri eşittir → II. yargı {if:s2|doğru|yanlış}.", "Birim uzunluk başına kuvvet F / ℓ = 2·10⁻⁷ · I<sub>K</sub>·I<sub>L</sub> / d; akımlardan biri iki katına çıkarsa kuvvet de iki katına çıkar → III. yargı {if:s3|doğru|yanlış}."],
      en: ["Parallel wires with currents in the same direction attract, with opposite currents they repel. The currents are in {if:same|the same|opposite} directions, so the wires {if:same|attract|repel} → statement I is {if:s1 == same|true|false}.", "The forces between the wires form an action–reaction pair (Newton's 3rd law); they are equal even if the currents differ → statement II is {if:s2|true|false}.", "Force per unit length F / ℓ = 2·10⁻⁷ · I<sub>K</sub>·I<sub>L</sub> / d; doubling one current doubles the force → statement III is {if:s3|true|false}."],
      de: ["Parallele Drähte mit gleichgerichteten Strömen ziehen sich an, mit entgegengesetzten stoßen sie sich ab. Die Ströme sind {if:same|gleich|entgegengesetzt} gerichtet, die Drähte {if:same|ziehen sich an|stoßen sich ab} → Aussage I ist {if:s1 == same|richtig|falsch}.", "Die Kräfte zwischen den Drähten bilden ein Wechselwirkungspaar (3. newtonsches Gesetz); sie sind auch bei verschiedenen Strömen gleich groß → Aussage II ist {if:s2|richtig|falsch}.", "Kraft pro Länge F / ℓ = 2·10⁻⁷ · I<sub>K</sub>·I<sub>L</sub> / d; verdoppelt man einen Strom, verdoppelt sich die Kraft → Aussage III ist {if:s3|richtig|falsch}."],
    },
    "fiz11-induksiyon-faraday": {
      tr: ["Bir sarımdan geçen manyetik akı Φ = B·A; akı değişimi ΔΦ = (B<sub>2</sub> − B<sub>1</sub>)·A = ({B2} − {B1}) · {A} = {=(B2-B1)*A:4} Wb.", "Faraday yasası: ε = N·ΔΦ / Δt (Lenz yasası emk'nin yönünü belirler, büyüklüğünü değiştirmez).", "ε = {N} · {=(B2-B1)*A:4} / {dt} = {e:2} V."],
      en: ["Flux through one turn Φ = B·A; change of flux ΔΦ = (B<sub>2</sub> − B<sub>1</sub>)·A = ({B2} − {B1}) · {A} = {=(B2-B1)*A:4} Wb.", "Faraday's law: ε = N·ΔΦ / Δt (Lenz's law gives the direction, not the size).", "ε = {N} · {=(B2-B1)*A:4} / {dt} = {e:2} V."],
      de: ["Fluss durch eine Windung Φ = B·A; Flussänderung ΔΦ = (B<sub>2</sub> − B<sub>1</sub>)·A = ({B2} − {B1}) · {A} = {=(B2-B1)*A:4} Wb.", "Induktionsgesetz: U<sub>ind</sub> = N·ΔΦ / Δt (die lenzsche Regel bestimmt die Richtung, nicht den Betrag).", "U<sub>ind</sub> = {N} · {=(B2-B1)*A:4} / {dt} = {e:2} V."],
    },
    "fiz11-transformator-akim": {
      tr: ["Sekonder gerilim: V<sub>s</sub> = V<sub>p</sub> · N<sub>s</sub> / N<sub>p</sub> = {Vp} · {Ns} / {Np} = {Vs} V.", "Sekonder akım: I<sub>s</sub> = V<sub>s</sub> / R = {Vs} / {R} = {=Vs/R:3} A.", "İdeal transformatörde güç korunur: V<sub>p</sub>·I<sub>p</sub> = V<sub>s</sub>·I<sub>s</sub> → I<sub>p</sub> = {Vs} · {=Vs/R:3} / {Vp} = {Ip:3} A. (Gerilimi düşüren transformatör akımı artırır; bu yüzden I<sub>p</sub> < I<sub>s</sub>.)"],
      en: ["Secondary voltage: V<sub>s</sub> = V<sub>p</sub> · N<sub>s</sub> / N<sub>p</sub> = {Vp} · {Ns} / {Np} = {Vs} V.", "Secondary current: I<sub>s</sub> = V<sub>s</sub> / R = {Vs} / {R} = {=Vs/R:3} A.", "An ideal transformer conserves power: V<sub>p</sub>·I<sub>p</sub> = V<sub>s</sub>·I<sub>s</sub> → I<sub>p</sub> = {Vs} · {=Vs/R:3} / {Vp} = {Ip:3} A. (A step-down transformer increases the current, so I<sub>p</sub> < I<sub>s</sub>.)"],
      de: ["Sekundärspannung: U<sub>s</sub> = U<sub>p</sub> · N<sub>s</sub> / N<sub>p</sub> = {Vp} · {Ns} / {Np} = {Vs} V.", "Sekundärstrom: I<sub>s</sub> = U<sub>s</sub> / R = {Vs} / {R} = {=Vs/R:3} A.", "Beim idealen Transformator bleibt die Leistung erhalten: U<sub>p</sub>·I<sub>p</sub> = U<sub>s</sub>·I<sub>s</sub> → I<sub>p</sub> = {Vs} · {=Vs/R:3} / {Vp} = {Ip:3} A. (Ein Abwärtstransformator erhöht den Strom, also I<sub>p</sub> < I<sub>s</sub>.)"],
    },
    "fiz9-kaldirma-disarida-kalan": {
      tr: ["Yüzen cisimde kaldırma kuvveti ağırlığa eşittir: V<sub>batan</sub>·d<sub>sıvı</sub>·g = V·d<sub>cisim</sub>·g.", "V<sub>batan</sub> / V = d<sub>cisim</sub> / d<sub>sıvı</sub> = {dc} / {d} → hacmin %{=100*dc/d:2} kadarı sıvının içindedir.", "Dışarıda kalan kısım: %100 − %{=100*dc/d:2} = %{p:2}."],
      en: ["For a floating object the buoyant force equals the weight: V<sub>sub</sub>·ρ<sub>liquid</sub>·g = V·ρ<sub>object</sub>·g.", "V<sub>sub</sub> / V = ρ<sub>object</sub> / ρ<sub>liquid</sub> = {dc} / {d} → {=100*dc/d:2}% of the volume is under the surface.", "Part above the surface: 100% − {=100*dc/d:2}% = {p:2}%."],
      de: ["Beim Schwimmen ist die Auftriebskraft gleich der Gewichtskraft: V<sub>ein</sub>·ρ<sub>Fl</sub>·g = V·ρ<sub>K</sub>·g.", "V<sub>ein</sub> / V = ρ<sub>K</sub> / ρ<sub>Fl</sub> = {dc} / {d} → {=100*dc/d:2} % des Volumens sind eingetaucht.", "Herausragender Teil: 100 % − {=100*dc/d:2} % = {p:2} %."],
    },
    "fiz9-kaldirma-ip-gerilme": {
      tr: ["Cisme yukarı yönde kaldırma kuvveti, aşağı yönde ağırlık ve ip gerilmesi etki eder; denge: F<sub>k</sub> = G + T.", "F<sub>k</sub>: cismin yerini aldığı {=Vc*d} g sıvının ağırlığı = {=Vc*d/100:2} N; G: {=Vc*dc} g kütlenin ağırlığı = {=Vc*dc/100:2} N.", "T = F<sub>k</sub> − G = {=Vc*d/100:2} − {=Vc*dc/100:2} = {Tn:2} N."],
      en: ["The buoyant force acts upwards, the weight and the tension downwards; equilibrium: F<sub>b</sub> = W + T.", "F<sub>b</sub>: weight of the displaced {=Vc*d} g of liquid = {=Vc*d/100:2} N; W: weight of {=Vc*dc} g = {=Vc*dc/100:2} N.", "T = F<sub>b</sub> − W = {=Vc*d/100:2} − {=Vc*dc/100:2} = {Tn:2} N."],
      de: ["Nach oben wirkt die Auftriebskraft, nach unten Gewichtskraft und Fadenkraft; Gleichgewicht: F<sub>A</sub> = F<sub>G</sub> + T.", "F<sub>A</sub>: Gewichtskraft der verdrängten {=Vc*d} g Flüssigkeit = {=Vc*d/100:2} N; F<sub>G</sub>: Gewichtskraft von {=Vc*dc} g = {=Vc*dc/100:2} N.", "T = F<sub>A</sub> − F<sub>G</sub> = {=Vc*d/100:2} − {=Vc*dc/100:2} = {Tn:2} N."],
    },
    "fiz9-kaldirma-balon": {
      tr: ["Balona etki eden kaldırma kuvveti, yerini aldığı havanın ağırlığıdır: F<sub>k</sub> = V·d<sub>hava</sub>·g = {Vb} · 1,3 · 10 = {=Vb*13:1} N.", "Asılı kalma koşulu: F<sub>k</sub> = (m<sub>helyum</sub> + m<sub>zar</sub> + m<sub>yük</sub>)·g; helyumun kütlesi {Vb} · 0,2 = {=Vb*0.2:1} kg.", "m<sub>yük</sub> = {Vb} · 1,3 − {=Vb*0.2:1} − {mb} = {ml:1} kg. (Sık hata: helyumun kütlesini unutmak.)"],
      en: ["The buoyant force on the balloon is the weight of the displaced air: F<sub>b</sub> = V·ρ<sub>air</sub>·g = {Vb} · 1.3 · 10 = {=Vb*13:1} N.", "Hovering: F<sub>b</sub> = (m<sub>helium</sub> + m<sub>skin</sub> + m<sub>load</sub>)·g; the helium has a mass of {Vb} · 0.2 = {=Vb*0.2:1} kg.", "m<sub>load</sub> = {Vb} · 1.3 − {=Vb*0.2:1} − {mb} = {ml:1} kg. (Common mistake: forgetting the mass of the helium.)"],
      de: ["Die Auftriebskraft ist die Gewichtskraft der verdrängten Luft: F<sub>A</sub> = V·ρ<sub>Luft</sub>·g = {Vb} · 1,3 · 10 = {=Vb*13:1} N.", "Schweben: F<sub>A</sub> = (m<sub>Helium</sub> + m<sub>Hülle</sub> + m<sub>Last</sub>)·g; das Helium hat die Masse {Vb} · 0,2 = {=Vb*0.2:1} kg.", "m<sub>Last</sub> = {Vb} · 1,3 − {=Vb*0.2:1} − {mb} = {ml:1} kg. (Häufiger Fehler: die Masse des Heliums vergessen.)"],
    },
    "fiz9-kaldirma-siralama": {
      tr: ["Yüzen ya da askıda kalan cisimde F<sub>k</sub> = ağırlık = V·d<sub>cisim</sub>·g; batan cisimde F<sub>k</sub> = V·d<sub>sıvı</sub>·g (cismin tamamı sıvının içindedir).", "Hacimler eşit olduğundan F<sub>k</sub>, d<sub>cisim</sub> ile d<sub>sıvı</sub> değerlerinden küçük olanıyla orantılıdır: K → {=min(dK,dS)}, L → {=min(dL,dS)}, M → {=min(dM,dS)}.", "Kaldırma kuvvetleri bu değerlere göre sıralanır; sıvıdan yoğun olan (batan) cisimlerin hepsinde kaldırma kuvveti eşittir."],
      en: ["For a floating or suspended object F<sub>b</sub> = weight = V·ρ<sub>object</sub>·g; for a sunk object F<sub>b</sub> = V·ρ<sub>liquid</sub>·g (it is completely submerged).", "The volumes are equal, so F<sub>b</sub> is proportional to the smaller of ρ<sub>object</sub> and ρ<sub>liquid</sub>: K → {=min(dK,dS)}, L → {=min(dL,dS)}, M → {=min(dM,dS)}.", "The buoyant forces follow these values; all objects denser than the liquid (sunk) feel the same buoyant force."],
      de: ["Beim Schwimmen oder Schweben ist F<sub>A</sub> = Gewichtskraft = V·ρ<sub>K</sub>·g; beim Sinken ist F<sub>A</sub> = V·ρ<sub>Fl</sub>·g (vollständig eingetaucht).", "Bei gleichen Volumina ist F<sub>A</sub> proportional zum kleineren der Werte ρ<sub>K</sub> und ρ<sub>Fl</sub>: K → {=min(dK,dS)}, L → {=min(dL,dS)}, M → {=min(dM,dS)}.", "Die Auftriebskräfte folgen diesen Werten; alle Körper, die dichter als die Flüssigkeit sind (sinken), erfahren denselben Auftrieb."],
    },
    "fiz9-kaldirma-sivi-ozkutle": {
      tr: ["Dinamometredeki azalma kaldırma kuvvetidir: suda F<sub>su</sub> = {G} − {G1} = {Lw} N, X sıvısında F<sub>X</sub> = {G} − {G2} = {=Lw*dl:2} N.", "Taşın hacmi iki sıvıda da aynıdır; F<sub>k</sub> = V·d·g olduğundan kaldırma kuvvetleri özkütlelerle orantılıdır: d<sub>X</sub> / d<sub>su</sub> = F<sub>X</sub> / F<sub>su</sub>.", "d<sub>X</sub> = 1 · {=Lw*dl:2} / {Lw} = {dl} g/cm³."],
      en: ["The drop in the reading is the buoyant force: in water F<sub>w</sub> = {G} − {G1} = {Lw} N, in liquid X F<sub>X</sub> = {G} − {G2} = {=Lw*dl:2} N.", "The stone has the same volume in both liquids; since F<sub>b</sub> = V·ρ·g, the buoyant forces are proportional to the densities: ρ<sub>X</sub> / ρ<sub>water</sub> = F<sub>X</sub> / F<sub>w</sub>.", "ρ<sub>X</sub> = 1 · {=Lw*dl:2} / {Lw} = {dl} g/cm³."],
      de: ["Die Abnahme der Anzeige ist die Auftriebskraft: in Wasser F<sub>W</sub> = {G} − {G1} = {Lw} N, in X F<sub>X</sub> = {G} − {G2} = {=Lw*dl:2} N.", "Das Volumen des Steins ist in beiden Flüssigkeiten gleich; wegen F<sub>A</sub> = V·ρ·g sind die Auftriebskräfte proportional zu den Dichten: ρ<sub>X</sub> / ρ<sub>Wasser</sub> = F<sub>X</sub> / F<sub>W</sub>.", "ρ<sub>X</sub> = 1 · {=Lw*dl:2} / {Lw} = {dl} g/cm³."],
    },
    "fiz12-esik-dalga-boyu": {
      tr: ["Fotoelektrik olay için foton enerjisi en az bağlanma enerjisi kadar olmalıdır: h·c / λ ≥ W<sub>0</sub>.", "Foton enerjisi dalga boyuyla ters orantılıdır; en büyük (eşik) dalga boyu λ<sub>0</sub> = h·c / W<sub>0</sub>.", "λ<sub>0</sub> = 1240 / {W0} = {lam:1} nm. Daha uzun dalga boylu ışık, şiddeti ne olursa olsun elektron koparamaz."],
      en: ["For the photoelectric effect the photon energy must be at least the work function: h·c / λ ≥ W<sub>0</sub>.", "Photon energy is inversely proportional to wavelength; the longest (threshold) wavelength is λ<sub>0</sub> = h·c / W<sub>0</sub>.", "λ<sub>0</sub> = 1240 / {W0} = {lam:1} nm. Longer wavelengths cannot eject electrons, however intense the light."],
      de: ["Für den Photoeffekt muss die Photonenenergie mindestens die Austrittsarbeit sein: h·c / λ ≥ W<sub>A</sub>.", "Die Photonenenergie ist umgekehrt proportional zur Wellenlänge; die größte (Grenz-)Wellenlänge ist λ<sub>0</sub> = h·c / W<sub>A</sub>.", "λ<sub>0</sub> = 1240 / {W0} = {lam:1} nm. Längere Wellenlängen lösen unabhängig von der Intensität keine Elektronen aus."],
    },
    "fiz12-durdurma-gerilimi": {
      tr: ["Foton enerjisi: E = h·c / λ = 1240 / {lam} = {=1240/lam:2} eV.", "En hızlı fotoelektronun kinetik enerjisi: E<sub>k,maks</sub> = E − W<sub>0</sub> = {=1240/lam:2} − {W0} = {Vd:2} eV.", "Durdurma gerilimi: e·V<sub>d</sub> = E<sub>k,maks</sub> → V<sub>d</sub> = {Vd:2} V (eV cinsinden enerji, volt cinsinden gerilime sayıca eşittir)."],
      en: ["Photon energy: E = h·c / λ = 1240 / {lam} = {=1240/lam:2} eV.", "Kinetic energy of the fastest photoelectron: E<sub>k,max</sub> = E − W<sub>0</sub> = {=1240/lam:2} − {W0} = {Vd:2} eV.", "Stopping voltage: e·V<sub>s</sub> = E<sub>k,max</sub> → V<sub>s</sub> = {Vd:2} V (an energy in eV equals the voltage in volts numerically)."],
      de: ["Photonenenergie: E = h·c / λ = 1240 / {lam} = {=1240/lam:2} eV.", "Kinetische Energie der schnellsten Photoelektronen: E<sub>kin,max</sub> = E − W<sub>A</sub> = {=1240/lam:2} − {W0} = {Vd:2} eV.", "Gegenspannung: e·U = E<sub>kin,max</sub> → U = {Vd:2} V (eine Energie in eV entspricht zahlenmäßig der Spannung in Volt)."],
    },
    "fiz12-fotoelektrik-grafik-yargi": {
      tr: ["Einstein bağıntısı: E<sub>k,maks</sub> = h·f − h·f<sub>0</sub>. Grafik eğimi h (Planck sabiti) olan bir doğrudur; eğim bütün metaller için aynıdır → I. yargı {if:s1|doğru|yanlış}.", "Bağlanma enerjisi W<sub>0</sub> = h·f<sub>0</sub>; eşik frekansı büyük olan metalin bağlanma enerjisi büyüktür (K: {fK}, L: {fL}) → II. yargı {if:s2|{if:fK > fL|doğru|yanlış}|{if:fL > fK|doğru|yanlış}}.", "Işık, frekansı metalin eşik frekansından büyükse elektron koparır: {if:s3|K için {f} ile {fK}|L için {f} ile {fL}} karşılaştırılır → III. yargı {if:s3|{if:f > fK|doğru|yanlış}|{if:f > fL|doğru|yanlış}}."],
      en: ["Einstein's relation: E<sub>k,max</sub> = h·f − h·f<sub>0</sub>. The graph is a straight line with slope h (Planck's constant), the same for every metal → statement I is {if:s1|true|false}.", "Work function W<sub>0</sub> = h·f<sub>0</sub>; the metal with the higher threshold frequency has the larger work function (K: {fK}, L: {fL}) → statement II is {if:s2|{if:fK > fL|true|false}|{if:fL > fK|true|false}}.", "Light ejects electrons if its frequency exceeds the threshold: compare {if:s3|{f} with {fK} for K|{f} with {fL} for L} → statement III is {if:s3|{if:f > fK|true|false}|{if:f > fL|true|false}}."],
      de: ["Einstein-Gleichung: E<sub>kin,max</sub> = h·f − h·f<sub>0</sub>. Der Graph ist eine Gerade mit der Steigung h (Planck-Konstante), für alle Metalle gleich → Aussage I ist {if:s1|richtig|falsch}.", "Austrittsarbeit W<sub>A</sub> = h·f<sub>0</sub>; das Metall mit der höheren Grenzfrequenz hat die größere Austrittsarbeit (K: {fK}, L: {fL}) → Aussage II ist {if:s2|{if:fK > fL|richtig|falsch}|{if:fL > fK|richtig|falsch}}.", "Licht löst Elektronen aus, wenn seine Frequenz über der Grenzfrequenz liegt: {if:s3|für K {f} mit {fK}|für L {f} mit {fL}} vergleichen → Aussage III ist {if:s3|{if:f > fK|richtig|falsch}|{if:f > fL|richtig|falsch}}."],
    },
    "fiz12-foton-sayisi": {
      tr: ["Bir fotonun enerjisi: E = h·c / λ = 1240 / {lam} = {E:2} eV = {E:2} · 1,6·10⁻¹⁹ J = {=E*1.6:2}·10⁻¹⁹ J.", "Lazer bir saniyede {P} mW · 1 s = {P}·10⁻³ J enerji yayar.", "Foton sayısı: n = {P}·10⁻³ / ({=E*1.6:2}·10⁻¹⁹) = {n15:3} × 10¹⁵."],
      en: ["Energy of one photon: E = h·c / λ = 1240 / {lam} = {E:2} eV = {E:2} · 1.6·10⁻¹⁹ J = {=E*1.6:2}·10⁻¹⁹ J.", "In one second the laser emits {P} mW · 1 s = {P}·10⁻³ J.", "Number of photons: n = {P}·10⁻³ / ({=E*1.6:2}·10⁻¹⁹) = {n15:3} × 10¹⁵."],
      de: ["Energie eines Photons: E = h·c / λ = 1240 / {lam} = {E:2} eV = {E:2} · 1,6·10⁻¹⁹ J = {=E*1.6:2}·10⁻¹⁹ J.", "In einer Sekunde sendet der Laser {P} mW · 1 s = {P}·10⁻³ J aus.", "Anzahl der Photonen: n = {P}·10⁻³ / ({=E*1.6:2}·10⁻¹⁹) = {n15:3} × 10¹⁵."],
    },
    "fiz12-foton-enerji-siralama": {
      tr: ["Enerjileri aynı birimde (eV) karşılaştırmak için E = h·c / λ kullanılır.", "E<sub>K</sub> = 1240 / {lK} = {=1240/lK:2} eV; E<sub>L</sub> = {EL} eV.", "M için önce dalga boyu: λ<sub>M</sub> = c / f = 3·10⁸ / ({fM}·10¹⁴) m = {=3000/fM:1} nm → E<sub>M</sub> = {=1240*fM/3000:2} eV. Enerjiler bu değerlere göre sıralanır."],
      en: ["To compare the energies in the same unit (eV), use E = h·c / λ.", "E<sub>K</sub> = 1240 / {lK} = {=1240/lK:2} eV; E<sub>L</sub> = {EL} eV.", "For M first the wavelength: λ<sub>M</sub> = c / f = 3·10⁸ / ({fM}·10¹⁴) m = {=3000/fM:1} nm → E<sub>M</sub> = {=1240*fM/3000:2} eV. Order the energies by these values."],
      de: ["Um die Energien in derselben Einheit (eV) zu vergleichen, verwendet man E = h·c / λ.", "E<sub>K</sub> = 1240 / {lK} = {=1240/lK:2} eV; E<sub>L</sub> = {EL} eV.", "Für M zuerst die Wellenlänge: λ<sub>M</sub> = c / f = 3·10⁸ / ({fM}·10¹⁴) m = {=3000/fM:1} nm → E<sub>M</sub> = {=1240*fM/3000:2} eV. Die Energien werden nach diesen Werten geordnet."],
    },
    "fiz12-tork-cubuk-ip": {
      tr: ["Torkları menteşeye göre alalım; menteşedeki tepki kuvvetinin bu noktaya göre torku sıfırdır.", "Saat yönündeki torklar: çubuğun ağırlığı (orta noktada) {P} · {=L/2} = {=P*L/2} N·m, yük {W} · {x} = {=W*x} N·m. Ters yöndeki tork: T · {L}.", "Denge: T · {L} = {=P*L/2} + {=W*x} → T = {Tn:2} N."],
      en: ["Take torques about the hinge; the hinge force has zero torque about this point.", "Clockwise torques: rod weight (at the middle) {P} · {=L/2} = {=P*L/2} N·m, load {W} · {x} = {=W*x} N·m. Anticlockwise torque: T · {L}.", "Equilibrium: T · {L} = {=P*L/2} + {=W*x} → T = {Tn:2} N."],
      de: ["Drehmomente bezüglich des Scharniers; die Scharnierkraft hat dort kein Drehmoment.", "Im Uhrzeigersinn: Gewichtskraft des Stabs (in der Mitte) {P} · {=L/2} = {=P*L/2} N·m, Last {W} · {x} = {=W*x} N·m. Gegen den Uhrzeigersinn: T · {L}.", "Gleichgewicht: T · {L} = {=P*L/2} + {=W*x} → T = {Tn:2} N."],
    },
    "fiz12-tork-tahta-devrilme": {
      tr: ["Devrilme eşiğinde soldaki destek tahtadan ayrılır (tepki kuvveti sıfır olur) ve tahta sağdaki desteğin çevresinde dönmeye başlar. Torkları sağdaki desteğe göre alalım.", "Tahtanın ağırlık merkezi ortasındadır; sağdaki destekten uzaklığı ({L} − {a}) − {=L/2} = {=L/2-a} m. Çocuk destekten y kadar ötede olsun.", "Sınır durumu: {W} · y = {P} · {=L/2-a} → y = {y:2} m. (y < {a} m olduğundan çocuk tahtanın ucuna varmadan tahta devrilir.)"],
      en: ["At the tipping point the left support loses contact (its force becomes zero) and the plank starts to turn about the right support. Take torques about the right support.", "The plank's centre of gravity is at its middle, ({L} − {a}) − {=L/2} = {=L/2-a} m from the right support. Let the child be y beyond the support.", "Limit: {W} · y = {P} · {=L/2-a} → y = {y:2} m. (Since y < {a} m, the plank tips before the child reaches the end.)"],
      de: ["An der Kippgrenze hebt das Brett von der linken Stütze ab (deren Kraft wird null) und dreht sich um die rechte Stütze. Drehmomente bezüglich der rechten Stütze.", "Der Schwerpunkt des Bretts liegt in der Mitte, ({L} − {a}) − {=L/2} = {=L/2-a} m von der rechten Stütze. Das Kind stehe y hinter der Stütze.", "Grenzfall: {W} · y = {P} · {=L/2-a} → y = {y:2} m. (Da y < {a} m, kippt das Brett, bevor das Kind das Ende erreicht.)"],
    },
    "fiz12-tork-acili-kuvvet": {
      tr: ["Tork, kuvvetin kapı yüzeyine dik bileşeni ile dönme eksenine uzaklığın çarpımıdır: τ = F·d·sin θ.", "Dik bileşen: F<sub>⊥</sub> = {F} · sin {ang}° = {=F*if(ang==90,1,if(ang==37,0.6,0.8))} N (kapıya paralel bileşen menteşeden geçer, kapıyı döndürmez).", "τ = {=F*if(ang==90,1,if(ang==37,0.6,0.8))} · {d} = {tau:2} N·m."],
      en: ["Torque is the component of the force perpendicular to the door times the distance from the axis: τ = F·d·sin θ.", "Perpendicular component: F<sub>⊥</sub> = {F} · sin {ang}° = {=F*if(ang==90,1,if(ang==37,0.6,0.8))} N (the component parallel to the door points through the hinge and does not turn it).", "τ = {=F*if(ang==90,1,if(ang==37,0.6,0.8))} · {d} = {tau:2} N·m."],
      de: ["Das Drehmoment ist die zur Türfläche senkrechte Kraftkomponente mal Abstand zur Achse: M = F·d·sin θ.", "Senkrechte Komponente: F<sub>⊥</sub> = {F} · sin {ang}° = {=F*if(ang==90,1,if(ang==37,0.6,0.8))} N (die zur Tür parallele Komponente zeigt durch das Scharnier und dreht nicht).", "M = {=F*if(ang==90,1,if(ang==37,0.6,0.8))} · {d} = {tau:2} N·m."],
    },
    "fiz12-tork-siralama": {
      tr: ["Tork τ = F·d·sin θ; θ kuvvet ile anahtar arasındaki açıdır (sin 90° = 1, sin 30° = 0,5).", "τ<sub>K</sub> = {FK} · {dK} · {sK} = {=FK*dK*sK} N·cm; τ<sub>L</sub> = {FL} · {dL} · {sL} = {=FL*dL*sL} N·cm; τ<sub>M</sub> = {FM} · {dM} · {sM} = {=FM*dM*sM} N·cm.", "Torklar bu değerlere göre büyükten küçüğe sıralanır (eşit olanlar = ile gösterilir)."],
      en: ["Torque τ = F·d·sin θ, where θ is the angle between force and wrench (sin 90° = 1, sin 30° = 0.5).", "τ<sub>K</sub> = {FK} · {dK} · {sK} = {=FK*dK*sK} N·cm; τ<sub>L</sub> = {FL} · {dL} · {sL} = {=FL*dL*sL} N·cm; τ<sub>M</sub> = {FM} · {dM} · {sM} = {=FM*dM*sM} N·cm.", "Order the torques from largest to smallest by these values (equal ones joined with =)."],
      de: ["Drehmoment M = F·d·sin θ; θ ist der Winkel zwischen Kraft und Schlüssel (sin 90° = 1, sin 30° = 0,5).", "M<sub>K</sub> = {FK} · {dK} · {sK} = {=FK*dK*sK} N·cm; M<sub>L</sub> = {FL} · {dL} · {sL} = {=FL*dL*sL} N·cm; M<sub>M</sub> = {FM} · {dM} · {sM} = {=FM*dM*sM} N·cm.", "Die Drehmomente werden nach diesen Werten vom größten zum kleinsten geordnet (gleiche mit =)."],
    },
  });
})();
