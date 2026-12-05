// FİZİK · Kütle çekim ve Kepler yasaları — çeşitlendirme şablonları
// Maarif 2026 programında kütle çekim yok (questions/_mufredat.js → 0); eski programda 12. sınıf, AYT konusu.
//   başka gezegende düşey atış: g oranı + kinematik (çok adımlı, zor), g–r grafiği: gezegenin içinde ve
//   dışında çekim ivmesi (şekilli), iki uydu: sürat, Kepler 3 ve kuvvet yargıları (yanılgılı), aynı robotun
//   farklı gezegenlerdeki ağırlık sıralaması (yanılgılı), uydu yörüngesi: g, sürat, periyot (yazılı, zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "kutlecekim", grade: 12, ...t });
  // ifadeler k ondalıkla yuvarlanınca hepsi farklı olsun
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;

  // ---------- 1) Başka gezegende düşey yukarı atış (çok adımlı, zor) ----------
  // g_X = g_D · (M_X/M_D) / (R_X/R_D)² ; uçuş süresi t = 2·v0 / g_X.
  add({
    id: "fiz12-kutle-cekim-gezegen-dusey-atis", level: 3,
    vars: {
      p: { min: 1, max: 17 },
      b: "pick(p, 0.5, 0.5, 0.5, 0.5, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1.5, 1.5, 1.5)",
      a: "pick(p, 0.1, 0.05, 0.2, 0.4, 2, 1, 1.6, 8, 6, 3.6, 4.5, 1.8, 18, 7.2, 0.9, 4.5, 1.8)",
      gX: "10 * a / (b * b)",
      v0: { min: 3, max: 30 },
      t: "2 * v0 / gX",
      d1: "2 * v0 / (10 * a / b)",       // yarıçapın karesini almamak
      d2: "2 * v0 / 10",                 // Dünya'daki g'yi kullanmak
      d3: "v0 / gX",                     // yalnız çıkış süresi
      d4: "2 * v0 / (10 * b * b / a)",   // oranı ters kurmak
      d5: "2 * v0 / (10 * a)",           // yarıçapı hiç hesaba katmamak
    },
    where: [exact("t", 2), "t >= 0.4", "t <= 20", ...distinct(["t", "d1", "d2", "d3", "d4"], 2)],
    answer: "t", decimals: 2, unit: "s",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "X gezegeninin kütlesi Dünya'nın kütlesinin {a} katı, yarıçapı ise Dünya'nın yarıçapının {b} katıdır. Bu gezegenin yüzeyindeki bir astronot, elindeki küçük bir taşı {v0} m/s süratle düşey yukarı fırlatıyor. Taş kaç saniye sonra astronotun eline geri döner? (Dünya yüzeyinde g = 10 m/s²; X gezegeninin atmosferi yok, gezegenin dönmesi önemsiz)",
      "Planet X has {a} times the mass of the Earth and {b} times its radius. An astronaut standing on its surface throws a small stone vertically upwards at {v0} m/s. After how many seconds does the stone return to the astronaut's hand? (g = 10 m/s² on the Earth's surface; planet X has no atmosphere, ignore its rotation)",
      "Der Planet X hat das {a}-Fache der Erdmasse und das {b}-Fache des Erdradius. Eine Astronautin auf seiner Oberfläche wirft einen kleinen Stein mit {v0} m/s senkrecht nach oben. Nach wie vielen Sekunden ist der Stein wieder in ihrer Hand? (g = 10 m/s² an der Erdoberfläche; X hat keine Atmosphäre, Rotation vernachlässigbar)",
    ),
    scenarios: [
      {},
      { // 2: gezici robot kolu, kaya parçası
        text: T("Ötegezegen X'in kütlesi Dünya'nın kütlesinin {a} katı, yarıçapı ise Dünya'nın yarıçapının {b} katıdır. Bu gezegenin yüzeyindeki bir gezici robot, kolundaki küçük bir kaya parçasını {v0} m/s süratle düşey yukarı fırlatıyor. Parça kaç saniye sonra robotun kolunun hizasına geri döner? (Dünya yüzeyinde g = 10 m/s²; X'in atmosferi yok, dönme önemsiz)",
          "The mass of exoplanet X is {a} times the Earth's mass and its radius is {b} times the Earth's radius. A rover on its surface throws a small piece of rock vertically upwards from its arm at {v0} m/s. After how many seconds does the rock come back down to the level of the arm? (g = 10 m/s² on the Earth's surface; X has no atmosphere, ignore its rotation)",
          "Die Masse des Exoplaneten X beträgt das {a}-Fache der Erdmasse, sein Radius das {b}-Fache des Erdradius. Ein Rover auf seiner Oberfläche wirft mit seinem Arm ein kleines Gesteinsstück mit {v0} m/s senkrecht nach oben. Nach wie vielen Sekunden ist das Stück wieder auf der Höhe des Arms? (g = 10 m/s² an der Erdoberfläche; X hat keine Atmosphäre, Rotation vernachlässigbar)"),
      },
      { // 3: golf topu
        text: T("Bir astronot, kütlesi Dünya'nın kütlesinin {a} katı, yarıçapı Dünya'nın yarıçapının {b} katı olan X gezegeninin yüzeyinde golf topuna vuruyor ve top {v0} m/s süratle düşey yukarı fırlıyor. Top kaç saniye sonra yere döner? (Dünya yüzeyinde g = 10 m/s²; X gezegeninin atmosferi yok, dönme önemsiz)",
          "On the surface of planet X, whose mass is {a} times the Earth's mass and whose radius is {b} times the Earth's radius, an astronaut hits a golf ball and it leaves vertically upwards at {v0} m/s. After how many seconds does the ball land? (g = 10 m/s² on the Earth's surface; X has no atmosphere, ignore its rotation)",
          "Auf der Oberfläche des Planeten X, dessen Masse das {a}-Fache und dessen Radius das {b}-Fache der Erde beträgt, schlägt ein Astronaut einen Golfball, der mit {v0} m/s senkrecht nach oben startet. Nach wie vielen Sekunden landet der Ball? (g = 10 m/s² an der Erdoberfläche; X hat keine Atmosphäre, Rotation vernachlässigbar)"),
      },
      { // 4: ulaşılan en büyük yükseklik (model değişir)
        vars: {
          p: { min: 1, max: 17 },
          b: "pick(p, 0.5, 0.5, 0.5, 0.5, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1.5, 1.5, 1.5)",
          a: "pick(p, 0.1, 0.05, 0.2, 0.4, 2, 1, 1.6, 8, 6, 3.6, 4.5, 1.8, 18, 7.2, 0.9, 4.5, 1.8)",
          gX: "10 * a / (b * b)",
          v0: { min: 3, max: 30 },
          H: "v0 * v0 / (2 * gX)",
          e1: "v0 * v0 / 20",
          e2: "v0 * v0 / gX",
          e3: "v0 * v0 / (2 * (10 * a / b))",
          e4: "v0 * v0 / (2 * (10 * b * b / a))",
        },
        where: [exact("H", 2), "H >= 0.5", "H <= 150", ...distinct(["H", "e1", "e2", "e3", "e4"], 2)],
        answer: "H", decimals: 2, unit: "m",
        distractors: ["e1", "e2", "e3", "e4"],
        text: T("Kütlesi Dünya'nınkinin {a} katı, yarıçapı {b} katı olan X gezegeninde bir astronot taşı {v0} m/s süratle düşey yukarı atıyor. Taş, atıldığı noktadan en çok kaç metre yükselir? (Dünya yüzeyinde g = 10 m/s²; X gezegeninin atmosferi yok, dönme önemsiz)",
          "Planet X has {a} times the mass of the Earth and {b} times its radius. An astronaut standing on its surface throws a small stone vertically upwards at {v0} m/s. What is the maximum height, in metres, that the stone reaches above the launch point? (g = 10 m/s² on the Earth's surface; X has no atmosphere, ignore its rotation)",
          "Der Planet X hat das {a}-Fache der Erdmasse und das {b}-Fache des Erdradius. Ein Astronaut auf seiner Oberfläche wirft einen kleinen Stein mit {v0} m/s senkrecht nach oben. Wie hoch steigt der Stein über den Abwurfpunkt, in Metern? (g = 10 m/s² an der Erdoberfläche; X hat keine Atmosphäre, Rotation vernachlässigbar)"),
        steps: { tr: ["Yüzeydeki çekim ivmesi: g<sub>X</sub> = 10 · {a} / {b}² = {gX:3} m/s².", "Yükselirken sürat sıfırlanır: v₀² = 2·g<sub>X</sub>·H → H = v₀² / (2·g<sub>X</sub>).", "H = {v0}² / (2 · {gX:3}) = {H:2} m. (Dünya'daki g ile hesap {=v0*v0/20:2} m verirdi; yarıçapın karesini unutmak da yanlış sonuç verir.)"],
          en: ["Surface gravity: g<sub>X</sub> = 10 · {a} / {b}² = {gX:3} m/s².", "At the top the speed is zero: v₀² = 2·g<sub>X</sub>·H → H = v₀² / (2·g<sub>X</sub>).", "H = {v0}² / (2 · {gX:3}) = {H:2} m. (Using Earth's g would give {=v0*v0/20:2} m; forgetting to square the radius ratio also gives a wrong result.)"],
          de: ["Fallbeschleunigung an der Oberfläche: g<sub>X</sub> = 10 · {a} / {b}² = {gX:3} m/s².", "Im höchsten Punkt ist die Geschwindigkeit null: v₀² = 2·g<sub>X</sub>·H → H = v₀² / (2·g<sub>X</sub>).", "H = {v0}² / (2 · {gX:3}) = {H:2} m. (Mit dem g der Erde ergäbe sich {=v0*v0/20:2} m; auch das Vergessen des Quadrats beim Radiusverhältnis führt zu einem falschen Ergebnis.)"] },
      },
      { // 5: yükseklikten bırakılan alet: düşme süresi (model değişir)
        vars: {
          p: { min: 1, max: 17 },
          b: "pick(p, 0.5, 0.5, 0.5, 0.5, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 1.5, 1.5, 1.5)",
          a: "pick(p, 0.1, 0.05, 0.2, 0.4, 2, 1, 1.6, 8, 6, 3.6, 4.5, 1.8, 18, 7.2, 0.9, 4.5, 1.8)",
          gX: "10 * a / (b * b)",
          hh: { values: [2, 4, 5, 8, 10, 16, 18, 20, 25, 32, 36, 40, 45, 50, 64, 72, 80] },
          t: "sqrt(2 * hh / gX)",
          f1: "sqrt(2 * hh / 10)", f2: "sqrt(2 * hh / (10 * a / b))", f3: "sqrt(hh / gX)", f4: "sqrt(2 * hh / (10 * b * b / a))",
        },
        where: [exact("t", 2), "t >= 0.4", "t <= 20", ...distinct(["t", "f1", "f2", "f3", "f4"], 2)],
        answer: "t", decimals: 2, unit: "s",
        distractors: ["f1", "f2", "f3", "f4"],
        text: T("X gezegeninin kütlesi Dünya'nın kütlesinin {a} katı, yarıçapı ise Dünya'nın yarıçapının {b} katıdır. İniş aracının {hh} m yüksekliğindeki bir platformundan, bir astronot çekici hareketsiz bırakıyor. Çekiç kaç saniye sonra yüzeye çarpar? (Dünya yüzeyinde g = 10 m/s²; atmosfer yok, dönme önemsiz)",
          "Planet X has {a} times the mass of the Earth and {b} times its radius. An astronaut lets a hammer go from rest on a platform of the lander {hh} m above the surface. After how many seconds does the hammer hit the surface? (g = 10 m/s² on the Earth's surface; no atmosphere, ignore rotation)",
          "Der Planet X hat das {a}-Fache der Erdmasse und das {b}-Fache des Erdradius. Ein Astronaut lässt auf einer {hh} m hohen Plattform der Landefähre einen Hammer aus der Ruhe los. Nach wie vielen Sekunden schlägt der Hammer auf der Oberfläche auf? (g = 10 m/s² an der Erdoberfläche; keine Atmosphäre, Rotation vernachlässigbar)"),
        steps: { tr: ["g<sub>X</sub> = 10 · {a} / {b}² = {gX:3} m/s².", "Serbest düşme: h = ½·g<sub>X</sub>·t² → t = √(2h / g<sub>X</sub>).", "t = √(2 · {hh} / {gX:3}) = {t:2} s. (Dünya'daki g ile {=sqrt(2*hh/10):2} s çıkardı.)"],
          en: ["g<sub>X</sub> = 10 · {a} / {b}² = {gX:3} m/s².", "Free fall: h = ½·g<sub>X</sub>·t² → t = √(2h / g<sub>X</sub>).", "t = √(2 · {hh} / {gX:3}) = {t:2} s. (With Earth's g it would be {=sqrt(2*hh/10):2} s.)"],
          de: ["g<sub>X</sub> = 10 · {a} / {b}² = {gX:3} m/s².", "Freier Fall: h = ½·g<sub>X</sub>·t² → t = √(2h / g<sub>X</sub>).", "t = √(2 · {hh} / {gX:3}) = {t:2} s. (Mit dem g der Erde wären es {=sqrt(2*hh/10):2} s.)"] },
      },
    ],
  });

  // ---------- 2) g–r grafiği: gezegenin dışında ve içinde çekim ivmesi (şekilli) ----------
  // Türdeş küre: r ≤ R için g = g0·r/R (doğrusal), r ≥ R için g = g0·R²/r².
  const grVars = (Rv, g0v) => ({
    R: { values: Rv }, g0: { values: g0v }, q: { values: [0, 1] },
    m: { values: [0.5, 1, 1.5, 2, 3] }, u: { values: [0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8] },
    hH: "m * R", hD: "u * R",
    g: "if(q, g0 * (1 - u), g0 / ((1 + m) ^ 2))",
    d1: "if(q, g0 / ((1 - u) ^ 2), g0 / (m * m))", d2: "if(q, g0 * u, g0 / (1 + m))",
    d3: "g0", d4: "if(q, g0 * (1 - u) ^ 2, g0 / (1 + m * m))",
  });
  const grFig = (ad) => (v, f) => {
    const s = f.svg(330, 200), pts = [];
    for (let i = 0; i <= 10; i++) pts.push([i / 10, (v.g0 * i) / 10]);
    for (let i = 1; i <= 40; i++) { const r = 1 + (3.3 * i) / 40; pts.push([r, v.g0 / (r * r)]); }
    s.add(f.graph({ x: 50, y: 30, w: 230, h: 140, xmax: 4.3, ymax: v.g0 * 1.18, xticks: [1, 2, 3, 4], yticks: [v.g0], pts, fx: (t) => (t === 1 ? "R" : t + "R"), fy: (y) => f.n(y), xLabel: "r", yLabel: "g (m/s²)" }),
      f.text(215, 12, f.t(ad), { cls: "mut", halo: true }));
    return s;
  };
  add({
    id: "fiz12-kutle-cekim-g-r-grafik", level: 2,
    vars: {
      R: { values: [2000, 2500, 3000, 3200, 4000, 5000, 6400] },
      g0: { values: [4, 5, 6, 8, 9, 10, 12, 16, 20] },
      q: { values: [0, 1] },
      m: { values: [0.5, 1, 1.5, 2, 3] },             // yükseklik = m·R
      u: { values: [0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8] },  // derinlik = u·R
      hH: "m * R", hD: "u * R",
      g: "if(q, g0 * (1 - u), g0 / ((1 + m) ^ 2))",
      d1: "if(q, g0 / ((1 - u) ^ 2), g0 / (m * m))",  // içeride de 1/r² / yüksekliği merkezden uzaklık sanmak
      d2: "if(q, g0 * u, g0 / (1 + m))",              // derinliği r sanmak / karesini almamak
      d3: "g0",                                       // g'nin değişmediğini sanmak
      d4: "if(q, g0 * (1 - u) ^ 2, g0 / (1 + m * m))",
    },
    where: [exact("g", 2), ...distinct(["g", "d1", "d2", "d3", "d4"], 2), "d1 <= 200"],
    answer: "g", decimals: 2, unit: "m/s²",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Özkütlesi her yerde aynı kabul edilen küre biçimli bir gezegenin yarıçapı R = {R} km'dir. Gezegenin çekim ivmesinin (g) merkezden uzaklığa (r) göre grafiği şekildeki gibidir. Buna göre {if:q|gezegenin yüzeyinden {hD} km derinlikte (yüzeyden merkeze doğru açılmış bir kuyunun içinde)|gezegenin yüzeyinden {hH} km yükseklikte} çekim ivmesi kaç m/s²'dir?",
      "A spherical planet whose density is taken to be the same everywhere has radius R = {R} km. The graph shows its gravitational acceleration g against the distance r from its centre. What is the gravitational acceleration, in m/s², {if:q|{hD} km below the surface (inside a shaft dug from the surface towards the centre)|{hH} km above the surface}?",
      "Ein kugelförmiger Planet, dessen Dichte überall gleich angenommen wird, hat den Radius R = {R} km. Das Diagramm zeigt seine Fallbeschleunigung g in Abhängigkeit vom Abstand r vom Mittelpunkt. Wie groß ist die Fallbeschleunigung in m/s² {if:q|{hD} km unter der Oberfläche (in einem Schacht, der von der Oberfläche zum Mittelpunkt gegraben wurde)|{hH} km über der Oberfläche}?",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 200);
      const pts = [];
      for (let i = 0; i <= 10; i++) pts.push([i / 10, (v.g0 * i) / 10]);
      for (let i = 1; i <= 40; i++) { const r = 1 + (3.3 * i) / 40; pts.push([r, v.g0 / (r * r)]); }
      s.add(
        f.graph({
          x: 50, y: 30, w: 230, h: 140, xmax: 4.3, ymax: v.g0 * 1.18,
          xticks: [1, 2, 3, 4], yticks: [v.g0], pts,
          fx: (t) => (t === 1 ? "R" : t + "R"), fy: (y) => f.n(y),
          xLabel: "r", yLabel: f.t(T("g (m/s²)", "g (m/s²)", "g (m/s²)")),
        }),
      );
      return s;
    },
    scenarios: [
      {},
      { // 2: Mars benzeri gezegen: sondaj kuyusu / balon
        figure: grFig({ tr: "Mars benzeri gezegen", en: "Mars-like planet", de: "Marsähnlicher Planet" }),
        vars: grVars([3200, 3400, 3600], [4]),
        text: T("{if:q|Bir mühendis, Mars benzeri türdeş bir gezegenin yüzeyinden {hD} km derine kadar bir sondaj kuyusu açıyor.|Bir keşif balonu, Mars benzeri türdeş bir gezegenin yüzeyinden {hH} km yüksekliğe çıkıyor.} Gezegenin yarıçapı R = {R} km; çekim ivmesinin (g) merkezden uzaklığa (r) göre değişimi şekildeki grafikteki gibidir. {if:q|Kuyunun dibinde|Balonun bulunduğu yerde} çekim ivmesi kaç m/s²'dir?",
          "{if:q|An engineer drills a borehole down to {hD} km below the surface of a uniform, Mars-like planet.|A survey balloon rises to {hH} km above the surface of a uniform, Mars-like planet.} The planet's radius is R = {R} km; the variation of its gravitational acceleration (g) with distance r from the centre is given by the graph. What is the gravitational acceleration {if:q|at the bottom of the borehole|at the balloon's position}, in m/s²?",
          "{if:q|Ein Ingenieur treibt eine Bohrung {hD} km unter die Oberfläche eines homogenen, marsähnlichen Planeten.|Ein Erkundungsballon steigt {hH} km über die Oberfläche eines homogenen, marsähnlichen Planeten.} Der Radius des Planeten ist R = {R} km; die Abhängigkeit seiner Fallbeschleunigung (g) vom Abstand r zum Mittelpunkt zeigt das Diagramm. Wie groß ist die Fallbeschleunigung {if:q|am Grund der Bohrung|am Ort des Ballons}, in m/s²?"),
      },
      { // 3: Ay benzeri cisim: boşluk / araç
        figure: grFig({ tr: "Ay benzeri cisim", en: "Moon-like body", de: "Mondartiger Körper" }),
        vars: grVars([1600, 1800, 2000], [1.6, 2]),
        text: T("Ay benzeri, türdeş bir cismin yarıçapı R = {R} km'dir ve g–r grafiği şekilde verilmiştir. {if:q|Bir jeolog, cismin yüzeyinden {hD} km aşağıdaki bir mağaraya iniyor; mağarada|Bir gözlem aracı, cismin yüzeyinden {hH} km yukarıda süzülüyor; araçta} çekim ivmesi kaç m/s² ölçülür?",
          "A uniform, Moon-like body has radius R = {R} km, and its g–r graph is shown in the figure. {if:q|A geologist descends into a cave {hD} km below the surface of the body; in the cave|An observation craft hovers {hH} km above the surface of the body; at the craft} what gravitational acceleration is measured, in m/s²?",
          "Ein homogener, mondartiger Körper hat den Radius R = {R} km; sein g–r-Diagramm zeigt die Abbildung. {if:q|Ein Geologe steigt in eine Höhle {hD} km unter der Oberfläche des Körpers hinab; in der Höhle|Ein Beobachtungsfahrzeug schwebt {hH} km über der Oberfläche des Körpers; am Fahrzeug} wird welche Fallbeschleunigung gemessen, in m/s²?"),
      },
      { // 4: süper-Dünya
        figure: grFig({ tr: "Süper-Dünya", en: "Super-Earth", de: "Supererde" }),
        vars: grVars([8000, 9600, 10000], [16, 20]),
        text: T("Türdeş kabul edilen bir süper-Dünya'nın (R = {R} km) çekim ivmesi, merkezden uzaklığa bağlı olarak şekildeki grafikteki gibi değişir. Gezegenin merkezinden {if:q|R − {hD} km|R + {hH} km} uzaklıktaki bir noktada çekim ivmesi kaç m/s²'dir?",
          "The gravitational acceleration of a super-Earth taken to be uniform (R = {R} km) varies with distance from its centre as shown in the graph. What is the gravitational acceleration at a point at a distance of {if:q|R − {hD} km|R + {hH} km} from the planet's centre, in m/s²?",
          "Die Fallbeschleunigung einer als homogen angenommenen Supererde (R = {R} km) ändert sich mit dem Abstand vom Mittelpunkt wie im Diagramm. Wie groß ist die Fallbeschleunigung in einem Punkt im Abstand {if:q|R − {hD} km|R + {hH} km} vom Mittelpunkt des Planeten, in m/s²?"),
      },
      { // 5: Dünya'nın türdeş modeli
        figure: grFig({ tr: "Dünya (türdeş model)", en: "Earth (uniform model)", de: "Erde (homogenes Modell)" }),
        vars: grVars([6400], [10]),
        text: T("Dünya'yı özkütlesi her yerde aynı olan bir küre ({R} km yarıçaplı) gibi ele alan basit bir modelde yüzeydeki çekim ivmesi {g0} m/s²'dir; g–r grafiği şekildeki gibidir. Bu modele göre {if:q|yüzeyin {hD} km altındaki bir maden galerisinde|yüzeyin {hH} km üstündeki bir uzay aracında} çekim ivmesi kaç m/s² olur?",
          "In a simple model that treats the Earth as a sphere of uniform density (radius {R} km), the gravitational acceleration at the surface is {g0} m/s²; the g–r graph is shown. According to this model, what is the gravitational acceleration {if:q|in a mine gallery {hD} km below the surface|in a spacecraft {hH} km above the surface}, in m/s²?",
          "In einem einfachen Modell, das die Erde als Kugel gleichmäßiger Dichte (Radius {R} km) behandelt, beträgt die Fallbeschleunigung an der Oberfläche {g0} m/s²; das g–r-Diagramm ist abgebildet. Wie groß ist nach diesem Modell die Fallbeschleunigung {if:q|in einem Bergwerksstollen {hD} km unter der Oberfläche|in einem Raumfahrzeug {hH} km über der Oberfläche}, in m/s²?"),
      },
    ],
  });

  // ---------- 3) İki uydu: sürat, Kepler'in 3. yasası ve çekim kuvveti (yargı, yanılgılı) ----------
  // v = √(GM/r) → içteki hızlı ; T² ∝ r³ → T_dış / T_iç = n^1,5 ; F = GMm/r² → kütle de önemli.
  const ikiVars = (mBv, mSv) => ({
    u: { values: [0, 1] }, a: { values: [1.5, 2, 3, 4] }, n: { values: [4, 4, 4, 9] },
    rK: "if(u, a * n, a)", rL: "if(u, a, a * n)",
    bK: { values: [0, 1] }, mB: { values: mBv }, mS: { values: mSv },
    mK: "if(bK, mB, mS)", mL: "if(bK, mS, mB)",
    FK: "mK / (rK * rK)", FL: "mL / (rL * rL)",
    s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
  });
  const ikiFig = (ad, pl) => (v, f) => {
    const s = f.svg(340, 230), cx = 170, cy = 118, px = (r) => 18 + 74 * Math.log(r) / Math.log(24);
    const rK = px(v.rK), rL = px(v.rL), c = Math.SQRT1_2;
    s.add(f.yorunge(cx, cy, rK), f.yorunge(cx, cy, rL), f.gezegen(cx, cy, 12, "", {}),
      f.text(cx, cy + 22, f.t(pl), { cls: "mut", halo: true }),
      f.uydu(cx + rK * c, cy - rK * c, "K", { ac: -45 }), f.uydu(cx - rL * c, cy + rL * c, "L", { ac: -45, yon: 1 }),
      f.text(cx, 14, f.t(ad), { cls: "mut", halo: true }),
      f.text(cx, 216, "r(K) = " + f.$("rK") + "R,   r(L) = " + f.$("rL") + "R", { cls: "mut", halo: true }));
    return s;
  };
  const ikiFig2 = (ad, mode) => (v, f) => {
    const s = f.svg(340, 230), mx = Math.max(v.rK, v.rL);
    s.add(f.text(170, 14, f.t(ad), { cls: "mut", halo: true }));
    if (mode === "yan") { // yan görünüş: gezegenin merkezinden aynı doğru üzerinde iki uydu (ölçekli)
      const cx = 36, cy = 80, sc = 270 / mx, Rp = Math.min(30, sc), xK = cx + v.rK * sc, xL = cx + v.rL * sc;
      s.add(f.gezegen(cx, cy, Rp, "", {}), f.dashed(cx, cy, 316, cy), f.uydu(xK, cy, "K", { yon: -1 }), f.uydu(xL, cy, "L", { yon: -1 }),
        f.uzaklik(cx, cy, xK, cy, f.$("rK") + "R", 48), f.uzaklik(cx, cy, xL, cy, f.$("rL") + "R", 92));
      return s;
    }
    const cx = 170, cy = 120, sc = 84 / mx, Rp = Math.max(4, sc), c = Math.SQRT1_2;
    s.add(f.yorunge(cx, cy, v.rK * sc), f.yorunge(cx, cy, v.rL * sc), f.gezegen(cx, cy, Rp, "", {}),
      f.uydu(cx + v.rK * sc * c, cy - v.rK * sc * c, "K", { ac: -45 }), f.uydu(cx - v.rL * sc * c, cy + v.rL * sc * c, "L", { ac: -45, yon: 1 }),
      f.text(cx, 216, "r(K) = " + f.$("rK") + "R,   r(L) = " + f.$("rL") + "R", { cls: "mut", halo: true }));
    if (mode === "ok") s.add(f.arrow(cx + v.rK * sc * c - 10, cy - v.rK * sc * c + 10, cx + v.rK * sc * c - 26, cy - v.rK * sc * c + 26, "acc", 7), f.arrow(cx - v.rL * sc * c + 10, cy + v.rL * sc * c - 10, cx - v.rL * sc * c + 26, cy + v.rL * sc * c - 26, "acc", 7));
    return s;
  };
  add({
    id: "fiz12-kutle-cekim-iki-uydu-yargi", level: 3,
    vars: {
      u: { values: [0, 1] },                      // u = 1: K dıştaki uydu
      a: { values: [1.5, 2, 3, 4] },
      n: { values: [4, 4, 4, 9] },
      rK: "if(u, a * n, a)", rL: "if(u, a, a * n)",
      // biri küçük (ör. küp uydu), biri büyük uydu: kütle oranı r²'deki farkı kimi zaman aşar
      bK: { values: [0, 1] },
      mB: { values: [1500, 2000, 2400, 3000, 4000, 4800] },
      mS: { values: [60, 80, 100, 120, 150] },
      mK: "if(bK, mB, mS)", mL: "if(bK, mS, mB)",
      FK: "mK / (rK * rK)", FL: "mL / (rL * rL)",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
    },
    where: ["abs(FK - FL) > 0.05 * max(FK, FL)", "a * n <= 24"],
    statements: [
      { text: T("K uydusuna etki eden kütle çekim kuvveti, L uydusuna etki edenden {if:s1|büyüktür|küçüktür}.", "The gravitational force on satellite K is {if:s1|greater|smaller} than the force on satellite L.", "Die Gravitationskraft auf den Satelliten K ist {if:s1|größer|kleiner} als die Kraft auf den Satelliten L."),
        truth: "if(s1, FK > FL, FK < FL)" },
      { text: T("{if:u|K|L} uydusunun dolanım periyodu, {if:u|L|K} uydusununkinin {if:s2|{=n^1.5}|{n}} katıdır.", "The orbital period of satellite {if:u|K|L} is {if:s2|{=n^1.5}|{n}} times that of satellite {if:u|L|K}.", "Die Umlaufdauer des Satelliten {if:u|K|L} ist {if:s2|{=n^1.5}|{n}}-mal so groß wie die des Satelliten {if:u|L|K}."),
        truth: "s2" },
      { text: T("K uydusunun yörünge sürati, L uydusununkinden {if:s3|büyüktür|küçüktür}.", "The orbital speed of satellite K is {if:s3|greater|smaller} than that of satellite L.", "Die Bahngeschwindigkeit des Satelliten K ist {if:s3|größer|kleiner} als die des Satelliten L."),
        truth: "if(s3, rK < rL, rK > rL)" },
    ],
    // L1: periyodu yarıçapla doğru orantılı sanan ve kuvvette uydunun kütlesini unutan öğrenci
    // L2: "büyük yörüngedeki uydu daha hızlı gider (çevresi büyük)" diyen öğrenci
    lures: [
      ["if(s1, rK < rL, rK > rL)", "1 - s2", "if(s3, rK < rL, rK > rL)"],
      ["if(s2 == 0 and not (if(s1, FK > FL, FK < FL)) and (if(s3, rK < rL, rK > rL)), 1, if(s1, FK > FL, FK < FL))", "s2", "if(s3, rK > rL, rK < rL)"],
    ],
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [
        ["if(s1, rK < rL, rK > rL)", "1 - s2", "if(s3, rK < rL, rK > rL)"],
        ["if(s1, FK > FL, FK < FL)", "s2", "if(s3, rK > rL, rK < rL)"],
      ],
    },
    text: T(
      "Bir gezegenin çevresinde K ve L uyduları dairesel yörüngelerde dolanıyor. K uydusunun kütlesi {mK} kg, yörüngesinin yarıçapı {rK}·R; L uydusunun kütlesi {mL} kg, yörüngesinin yarıçapı ise {rL}·R olarak veriliyor (R: gezegenin yarıçapı). Uydulara yalnız gezegenin çekim kuvveti etki ettiğine göre,",
      "Satellites K and L move in circular orbits around a planet. Satellite K has a mass of {mK} kg and an orbital radius of {rK}·R; satellite L has a mass of {mL} kg and an orbital radius of {rL}·R (R: radius of the planet). Only the planet's gravity acts on the satellites. Therefore,",
      "Die Satelliten K und L umkreisen einen Planeten auf Kreisbahnen. K hat die Masse {mK} kg und den Bahnradius {rK}·R, L hat die Masse {mL} kg und den Bahnradius {rL}·R (R: Radius des Planeten). Auf die Satelliten wirkt nur die Gravitation des Planeten. Damit gilt:",
    ),
    scenarios: [
      {},
      { // 2: Mars çevresinde yörünge aracı + küp uydu (üstten görünüş)
        figure: ikiFig2({ tr: "Mars çevresinde (üstten, ölçekli)", en: "Around Mars (top view, to scale)", de: "Um den Mars (Draufsicht, maßstäblich)" }, "ust"),
        vars: ikiVars([1500, 2000, 2400, 3000], [20, 30, 40, 60]),
        text: T("Mars'ın çevresinde, kütlesi {mK} kg olan K yörünge aracı yarıçapı {rK}·R'lik, kütlesi {mL} kg olan L uydusu ise yarıçapı {rL}·R'lik dairesel yörüngelerde dolanıyor (R: Mars'ın yarıçapı). Uydulara yalnız Mars'ın çekim kuvveti etki ettiğine göre,",
          "Around Mars, orbiter K of mass {mK} kg moves on a circular orbit of radius {rK}·R and satellite L of mass {mL} kg on a circular orbit of radius {rL}·R (R: radius of Mars). Only Mars's gravity acts on them. Therefore,",
          "Um den Mars bewegt sich der Orbiter K (Masse {mK} kg) auf einer Kreisbahn mit dem Radius {rK}·R und der Satellit L (Masse {mL} kg) auf einer Kreisbahn mit dem Radius {rL}·R (R: Radius des Mars). Auf beide wirkt nur die Gravitation des Mars. Damit gilt:"),
      },
      { // 3: uzay istasyonu + kapsül: yan görünüş, aynı doğru üzerinde
        figure: ikiFig2({ tr: "Yan görünüş (ölçekli)", en: "Side view (to scale)", de: "Seitenansicht (maßstäblich)" }, "yan"),
        vars: ikiVars([120000, 200000, 420000], [6000, 8000, 12000]),
        text: T("Dünya'nın merkezinden geçen aynı doğru üzerinde, merkeze {rK}·R ve {rL}·R uzaklıkta iki cisim, K ve L, dairesel yörüngelerde dolanıyor (R: Dünya'nın yarıçapı). K'nin kütlesi {mK} kg, L'nin kütlesi {mL} kg'dır; biri uzay istasyonu, öbürü ona yaklaşan bir kargo kapsülüdür. Yalnız Dünya'nın çekim kuvveti etki ettiğine göre,",
          "Two objects, K and L, lie on the same straight line through the Earth's centre, at distances {rK}·R and {rL}·R from it, and move on circular orbits (R: radius of the Earth). K has a mass of {mK} kg and L a mass of {mL} kg; one is a space station, the other a cargo capsule approaching it. Only the Earth's gravity acts on them. Therefore,",
          "Zwei Körper, K und L, liegen auf derselben Geraden durch den Erdmittelpunkt in den Abständen {rK}·R und {rL}·R und bewegen sich auf Kreisbahnen (R: Erdradius). K hat die Masse {mK} kg, L die Masse {mL} kg; einer ist eine Raumstation, der andere eine sich nähernde Frachtkapsel. Es wirkt nur die Gravitation der Erde. Damit gilt:"),
      },
      { // 4: Satürn: sonda + iniş modülü, çekim kuvveti yönleri gösterilir
        figure: ikiFig2({ tr: "Satürn çevresinde (üstten, ölçekli)", en: "Around Saturn (top view, to scale)", de: "Um den Saturn (Draufsicht, maßstäblich)" }, "ok"),
        vars: ikiVars([2500, 3000, 4000, 5000], [300, 320, 350, 400]),
        text: T("Satürn'ün çevresinde kütlesi {mK} kg olan K ve kütlesi {mL} kg olan L cisimleri dairesel yörüngelerde dolanıyor; yörünge yarıçapları sırasıyla {rK}·R ve {rL}·R'dir (R: Satürn'ün yarıçapı). Biri ana sonda, öbürü ondan ayrılmış küçük bir iniş modülüdür. Şekilde cisimlere etki eden çekim kuvvetlerinin yönü gösterilmiştir (uzunlukları kuvvetin büyüklüğünü göstermez). Buna göre,",
          "Around Saturn, bodies K (mass {mK} kg) and L (mass {mL} kg) move on circular orbits of radii {rK}·R and {rL}·R respectively (R: radius of Saturn). One is the main probe, the other a small landing module released from it. The figure shows the direction of the gravitational forces on the bodies (the arrow lengths do not indicate the magnitude). Therefore,",
          "Um den Saturn bewegen sich die Körper K (Masse {mK} kg) und L (Masse {mL} kg) auf Kreisbahnen mit den Radien {rK}·R bzw. {rL}·R (R: Saturnradius). Einer ist die Hauptsonde, der andere ein kleines, von ihr abgetrenntes Landemodul. Die Zeichnung zeigt die Richtung der Gravitationskräfte auf die Körper (die Pfeillängen geben nicht den Betrag an). Damit gilt:"),
      },
      { // 5: Venüs çevresinde radar uydusu + küçük sonda, yan görünüş
        figure: ikiFig2({ tr: "Venüs çevresinde (yan, ölçekli)", en: "Around Venus (side view, to scale)", de: "Um die Venus (Seitenansicht, maßstäblich)" }, "yan"),
        vars: ikiVars([1000, 1200, 1500], [50, 60, 80]),
        text: T("Venüs'ün merkezinden geçen aynı doğrultuda, merkeze {rK}·R ve {rL}·R uzaklıkta K ve L adlı iki araç dairesel yörüngelerde dolanıyor (R: Venüs'ün yarıçapı). K'nin kütlesi {mK} kg, L'nin kütlesi {mL} kg'dır; biri radar uydusu, öbürü küçük bir atmosfer sondasıdır. Araçlara yalnız Venüs'ün çekim kuvveti etki ettiğine göre,",
          "Two craft, K and L, move on circular orbits along the same line through Venus's centre, at distances {rK}·R and {rL}·R from it (R: radius of Venus). K has a mass of {mK} kg and L a mass of {mL} kg; one is a radar satellite, the other a small atmospheric probe. Only Venus's gravity acts on them. Therefore,",
          "Zwei Raumfahrzeuge, K und L, bewegen sich auf Kreisbahnen entlang derselben Geraden durch den Venusmittelpunkt in den Abständen {rK}·R und {rL}·R (R: Venusradius). K hat die Masse {mK} kg, L die Masse {mL} kg; eines ist ein Radarsatellit, das andere eine kleine Atmosphärensonde. Auf sie wirkt nur die Gravitation der Venus. Damit gilt:"),
      },
    ],
  });

  // ---------- 4) Aynı robotun farklı gezegenlerdeki ağırlığı (sıralama, yanılgılı) ----------
  // G = m·g, g ∝ M / R².  Yanılgılar: yalnız kütleye bakmak; R'nin karesini almamak.
  const ucFig = (ad) => (v, f) => {
    const s = f.svg(340, 200), px = (r) => 10 + 14 * Math.sqrt(r), xs = [60, 170, 280];
    [["K", "MK", "RK"], ["L", "ML", "RL"], ["M", "MM", "RM"]].forEach(([nm, m, r], i) => {
      s.add(f.gezegen(xs[i], 80, px(v[r]), nm, {}),
        f.text(xs[i], 148, f.t({ tr: "kütle ×", en: "mass ×", de: "Masse ×" }) + f.$(m), { cls: "mut", halo: true }),
        f.text(xs[i], 164, f.t({ tr: "yarıçap ×", en: "radius ×", de: "Radius ×" }) + f.$(r), { cls: "mut", halo: true }));
    });
    s.add(f.text(170, 14, f.t(ad), { cls: "mut", halo: true }), f.text(170, 187, f.t({ tr: "(Dünya'ya göre; boyutlar yaklaşık)", en: "(relative to Earth; sizes approximate)", de: "(relativ zur Erde; Größen ungefähr)" }), { cls: "mut", halo: true }));
    return s;
  };
  add({
    id: "fiz12-kutle-cekim-robot-agirlik-siralama", level: 2,
    vars: {
      MK: { values: [0.5, 1, 2, 3, 4, 6, 8, 9, 12, 16] },
      ML: { values: [0.5, 1, 2, 3, 4, 6, 8, 9, 12, 16] },
      MM: { values: [0.5, 1, 2, 3, 4, 6, 8, 9, 12, 16] },
      RK: { values: [0.5, 1, 1.5, 2, 3, 4] },
      RL: { values: [0.5, 1, 1.5, 2, 3, 4] },
      RM: { values: [0.5, 1, 1.5, 2, 3, 4] },
      gK: "MK / (RK * RK)", gL: "ML / (RL * RL)", gM: "MM / (RM * RM)",
    },
    where: [
      "gK >= 0.2 and gK <= 4 and gL >= 0.2 and gL <= 4 and gM >= 0.2 and gM <= 4",
      "MK != ML or RK != RL", "MK != MM or RK != RM", "ML != MM or RL != RM",
    ],
    items: { K: "gK", L: "gL", M: "gM" },
    lures: [{ K: "MK", L: "ML", M: "MM" }, { K: "MK / RK", L: "ML / RL", M: "MM / RM" }],
    symbol: "G",
    text: T(
      "Bir keşif robotu sırasıyla K, L ve M gezegenlerinin yüzeyine indiriliyor. K gezegeninin kütlesi Dünya'nın kütlesinin {MK} katı, yarıçapı Dünya'nın yarıçapının {RK} katıdır. L gezegeninde bu oranlar {ML} ve {RL}, M gezegeninde ise {MM} ve {RM} olarak veriliyor. Robotun bu gezegenlerin yüzeyindeki ağırlıkları G<sub>K</sub>, G<sub>L</sub> ve G<sub>M</sub> arasındaki ilişki nedir? (Gezegenler küre biçimli ve türdeş, dönmeleri önemsiz)",
      "An exploration robot is landed in turn on the surfaces of planets K, L and M. Planet K has {MK} times the mass of the Earth and {RK} times its radius. For planet L these ratios are {ML} and {RL}, for planet M they are {MM} and {RM}. How are the robot's weights G<sub>K</sub>, G<sub>L</sub> and G<sub>M</sub> on the surfaces of these planets related? (The planets are uniform spheres; ignore their rotation)",
      "Ein Erkundungsroboter wird nacheinander auf den Planeten K, L und M abgesetzt. K hat das {MK}-Fache der Erdmasse und das {RK}-Fache des Erdradius. Für L lauten diese Verhältnisse {ML} und {RL}, für M {MM} und {RM}. Wie verhalten sich die Gewichtskräfte G<sub>K</sub>, G<sub>L</sub> und G<sub>M</sub> des Roboters auf diesen Planeten zueinander? (Die Planeten sind homogene Kugeln; Rotation vernachlässigbar)",
    ),
    scenarios: [
      {},
      { // 2: gezici (rover), ötegezegenler
        figure: ucFig({ tr: "Üç ötegezegen", en: "Three exoplanets", de: "Drei Exoplaneten" }),
        text: T("K, L ve M ötegezegenlerinin Dünya'ya göre kütle ve yarıçap oranları şöyledir: K için {MK} ve {RK}, L için {ML} ve {RL}, M için {MM} ve {RM}. Bir gezici (rover) üçünün de yüzeyine indirilecek. Gezicinin bu yüzeylerdeki ağırlıkları G<sub>K</sub>, G<sub>L</sub> ve G<sub>M</sub> arasındaki ilişki nedir? (Gezegenler küre biçimli ve türdeş, dönmeleri önemsiz)",
          "The mass and radius ratios of exoplanets K, L and M relative to the Earth are: {MK} and {RK} for K, {ML} and {RL} for L, {MM} and {RM} for M. A rover is to be landed on all three. How are the rover's weights G<sub>K</sub>, G<sub>L</sub> and G<sub>M</sub> on these surfaces related? (The planets are uniform spheres; ignore their rotation)",
          "Die Massen- und Radienverhältnisse der Exoplaneten K, L und M relativ zur Erde sind: {MK} und {RK} für K, {ML} und {RL} für L, {MM} und {RM} für M. Ein Rover soll auf allen dreien aufsetzen. Wie verhalten sich die Gewichtskräfte G<sub>K</sub>, G<sub>L</sub> und G<sub>M</sub> des Rovers auf diesen Oberflächen zueinander? (Die Planeten sind homogene Kugeln; Rotation vernachlässigbar)"),
      },
      { // 3: astronot
        figure: ucFig({ tr: "Üç gezegen", en: "Three planets", de: "Drei Planeten" }),
        text: T("Uzay giysili bir astronot uzun bir görevde önce K gezegenine (kütle {MK} kat, yarıçap {RK} kat), sonra L gezegenine ({ML} kat ve {RL} kat), en son M gezegenine ({MM} kat ve {RM} kat) iniyor; tüm oranlar Dünya'ya göredir. Astronotun her gezegenin yüzeyindeki ağırlıkları G<sub>K</sub>, G<sub>L</sub> ve G<sub>M</sub> için hangi ilişki doğrudur? (Gezegenler küre biçimli ve türdeş, dönmeleri önemsiz)",
          "On a long mission an astronaut in a spacesuit lands first on planet K (mass {MK} times, radius {RK} times), then on planet L ({ML} times and {RL} times), and finally on planet M ({MM} times and {RM} times); all ratios are relative to the Earth. Which relation holds for the astronaut's weights G<sub>K</sub>, G<sub>L</sub> and G<sub>M</sub> on the surfaces of the planets? (The planets are uniform spheres; ignore their rotation)",
          "Bei einer langen Mission landet eine Astronautin im Raumanzug zuerst auf dem Planeten K (Masse {MK}-fach, Radius {RK}-fach), dann auf L ({ML}-fach und {RL}-fach) und zuletzt auf M ({MM}-fach und {RM}-fach); alle Verhältnisse beziehen sich auf die Erde. Welche Beziehung gilt für die Gewichtskräfte G<sub>K</sub>, G<sub>L</sub> und G<sub>M</sub> der Astronautin auf den Oberflächen der Planeten? (Die Planeten sind homogene Kugeln; Rotation vernachlässigbar)"),
      },
      { // 4: iniş modülü
        figure: ucFig({ tr: "Üç hedef gök cismi", en: "Three target bodies", de: "Drei Zielkörper" }),
        text: T("Bir uzay sondasının iniş modülü için üç aday gök cismi değerlendiriliyor. Dünya'ya göre K cisminin kütlesi {MK}, yarıçapı {RK} katıdır; L cisminde bu değerler {ML} ve {RL}, M cisminde {MM} ve {RM} olarak verilmiştir. Modülün bu üç cismin yüzeyindeki ağırlıkları G<sub>K</sub>, G<sub>L</sub> ve G<sub>M</sub> arasındaki ilişki nedir? (Cisimler küre biçimli ve türdeş, dönmeleri önemsiz)",
          "Three candidate bodies are being considered for a probe's landing module. Relative to the Earth, body K has a mass of {MK} and a radius of {RK}; for body L these values are {ML} and {RL}, for body M {MM} and {RM}. Comparing the module's surface weights G<sub>K</sub>, G<sub>L</sub> and G<sub>M</sub> on the three bodies, how are they related? (The bodies are uniform spheres; ignore their rotation)",
          "Für das Landemodul einer Raumsonde werden drei Zielkörper geprüft. Relativ zur Erde hat K die Masse {MK} und den Radius {RK}; für L sind es {ML} und {RL}, für M {MM} und {RM}. Wie verhalten sich die Gewichtskräfte G<sub>K</sub>, G<sub>L</sub> und G<sub>M</sub> des Moduls auf den drei Körpern zueinander? (Die Körper sind homogene Kugeln; Rotation vernachlässigbar)"),
      },
      { // 5: kaya örneği toplayıcı
        figure: ucFig({ tr: "Üç küçük dünya", en: "Three small worlds", de: "Drei kleine Welten" }),
        text: T("Kütle ve yarıçapları Dünya'nınkinin katları olarak verilen üç gök cismi var: K ({MK} ve {RK}), L ({ML} ve {RL}), M ({MM} ve {RM}). Her birinin yüzeyinde aynı kaya örneği toplayıcı tartılacak. Toplayıcının ağırlıkları G<sub>K</sub>, G<sub>L</sub> ve G<sub>M</sub> arasında nasıl bir ilişki vardır? (Cisimler küre biçimli ve türdeş, dönmeleri önemsiz)",
          "Three celestial bodies have masses and radii given as multiples of the Earth's: K ({MK} and {RK}), L ({ML} and {RL}), M ({MM} and {RM}). The same rock-sampling device will be weighed on the surface of each. How are the device's weights G<sub>K</sub>, G<sub>L</sub> and G<sub>M</sub> related? (The bodies are uniform spheres; ignore their rotation)",
          "Drei Himmelskörper haben Massen und Radien als Vielfache derer der Erde: K ({MK} und {RK}), L ({ML} und {RL}), M ({MM} und {RM}). Dasselbe Probenentnahmegerät wird auf der Oberfläche jedes Körpers gewogen. Wie verhalten sich seine Gewichtskräfte G<sub>K</sub>, G<sub>L</sub> und G<sub>M</sub> zueinander? (Die Körper sind homogene Kugeln; Rotation vernachlässigbar)"),
      },
    ],
  });

  // ---------- 5) Yazılı: uydu yörüngesi (MEB yazılı biçimi, zor) ----------
  // u0 = √(g0·R) ; r = n·R ; g_r = g0/n² ; v = u0/√n ; T = 2π·r/v (π = 3), dakika cinsinden.
  const yzVars = (g0s, Rs) => ({
    p: { min: 1, max: 4 },
    g0: "pick(p, " + g0s.join(", ") + ")", R: "pick(p, " + Rs.join(", ") + ")",
    u0: "sqrt(g0 * R * 1000) / 1000",
    n: { values: [1.5625, 2.25, 4, 6.25, 9, 16] },
    h: "(n - 1) * R", gr: "g0 / (n * n)", v: "u0 / sqrt(n)", Tdk: "2 * 3 * n * R / v / 60",
    q: { values: [0, 1, 2] },
  });
  QB.add({
    id: "yazili-kutle-cekim-uydu-yorunge",
    subject: "fizik", topic: "kutlecekim", grade: 12, level: 3,
    skills: ["hesap", "gerekce"],
    vars: {
      p: { min: 1, max: 12 },
      g0: "pick(p, 10, 10, 2.5, 9, 16, 12.5, 4, 6.4, 3.6, 8, 5, 20)",
      R: "pick(p, 6400, 3600, 6400, 4000, 4000, 8000, 4000, 10000, 10000, 2000, 7200, 3200)",
      u0: "sqrt(g0 * R * 1000) / 1000",
      n: { values: [1.5625, 2.25, 4, 6.25, 9, 16] },
      h: "(n - 1) * R",
      gr: "g0 / (n * n)",
      v: "u0 / sqrt(n)",
      Tdk: "2 * 3 * n * R / v / 60",
      q: { values: [0, 1, 2] },
    },
    text: T(
      "Yarıçapı {R} km olan bir gezegenin yüzeyinde çekim ivmesi g<sub>0</sub> = {g0} m/s²'dir. Bir uydu, gezegenin yüzeyinden {h} km yükseklikte dairesel bir yörüngede dolanıyor. Uyduya yalnız gezegenin çekim kuvveti etki ediyor; gezegenin atmosferi ve dönmesi önemsizdir. Buna göre aşağıdaki soruları cevaplayınız. (π = 3 alınız.)",
      "On the surface of a planet of radius {R} km the gravitational acceleration is g<sub>0</sub> = {g0} m/s². A satellite moves in a circular orbit {h} km above the surface. Only the planet's gravity acts on the satellite; ignore the planet's atmosphere and rotation. Answer the following questions. (Take π = 3.)",
      "Auf der Oberfläche eines Planeten mit dem Radius {R} km beträgt die Fallbeschleunigung g<sub>0</sub> = {g0} m/s². Ein Satellit umkreist den Planeten auf einer Kreisbahn {h} km über der Oberfläche. Auf ihn wirkt nur die Gravitation des Planeten; Atmosphäre und Rotation des Planeten sind vernachlässigbar. Beantworte die folgenden Fragen. (Rechne mit π = 3.)",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "m/s²", answer: "gr", decimals: 3,
        text: T("Uydunun bulunduğu yerde gezegenin çekim ivmesi kaç m/s²'dir?", "What is the planet's gravitational acceleration at the satellite's position, in m/s²?", "Wie groß ist die Fallbeschleunigung des Planeten am Ort des Satelliten in m/s²?"),
        partial: [{ points: 1, text: T("Merkezden uzaklığı r = R + h = {=n*R} km olarak bulur.", "Finds the distance from the centre as r = R + h = {=n*R} km.", "Bestimmt den Abstand vom Mittelpunkt als r = R + h = {=n*R} km.") },
          { points: 1, text: T("g ∝ 1/r² ilişkisini kurar.", "Uses g ∝ 1/r².", "Verwendet g ∝ 1/r².") }],
        solution: T(
          "r = R + h = {R} + {h} = {=n*R} km = {n}·R. g = g<sub>0</sub>·(R/r)² = {g0} / {n}² = {gr:3} m/s²",
          "r = R + h = {R} + {h} = {=n*R} km = {n}·R. g = g<sub>0</sub>·(R/r)² = {g0} / {n}² = {gr:3} m/s²",
          "r = R + h = {R} + {h} = {=n*R} km = {n}·R. g = g<sub>0</sub>·(R/r)² = {g0} / {n}² = {gr:3} m/s²",
        ),
      },
      {
        kind: "number", points: 3, unit: "km/s", answer: "v", decimals: 2,
        text: T("Uydunun yörünge sürati kaç km/s'dir?", "What is the orbital speed of the satellite, in km/s?", "Wie groß ist die Bahngeschwindigkeit des Satelliten in km/s?"),
        partial: [{ points: 1, text: T("Çekim kuvvetinin merkezcil kuvvet olduğunu yazar: m·g = m·v²/r.", "States that gravity provides the centripetal force: m·g = m·v²/r.", "Gibt an, dass die Gravitation die Zentripetalkraft liefert: m·g = m·v²/r.") }],
        solution: T(
          "m·g = m·v²/r → v = √(g·r) = √({gr:3} · {=n*R*1000}) ≈ {=v*1000:0} m/s = {v:2} km/s (ya da v = √(g<sub>0</sub>·R) / √n = {u0:2} / {=sqrt(n)} km/s)",
          "m·g = m·v²/r → v = √(g·r) = √({gr:3} · {=n*R*1000}) ≈ {=v*1000:0} m/s = {v:2} km/s (or v = √(g<sub>0</sub>·R) / √n = {u0:2} / {=sqrt(n)} km/s)",
          "m·g = m·v²/r → v = √(g·r) = √({gr:3} · {=n*R*1000}) ≈ {=v*1000:0} m/s = {v:2} km/s (oder v = √(g<sub>0</sub>·R) / √n = {u0:2} / {=sqrt(n)} km/s)",
        ),
      },
      {
        kind: "number", points: 3, unit: { tr: "dk", en: "min", de: "min" }, answer: "Tdk", decimals: 1,
        text: T("Uydunun dolanım periyodu kaç dakikadır?", "What is the orbital period of the satellite, in minutes?", "Wie groß ist die Umlaufdauer des Satelliten in Minuten?"),
        partial: [{ points: 1, text: T("T = 2π·r / v bağıntısını yazar.", "Writes T = 2π·r / v.", "Schreibt T = 2π·r / v.") }],
        solution: T(
          "T = 2π·r / v = 2 · 3 · {=n*R} / {v:2} ≈ {=Tdk*60:0} s → {=Tdk*60:0} / 60 ≈ {Tdk:1} dk",
          "T = 2π·r / v = 2 · 3 · {=n*R} / {v:2} ≈ {=Tdk*60:0} s → {=Tdk*60:0} / 60 ≈ {Tdk:1} min",
          "T = 2π·r / v = 2 · 3 · {=n*R} / {v:2} ≈ {=Tdk*60:0} s → {=Tdk*60:0} / 60 ≈ {Tdk:1} min",
        ),
      },
      {
        kind: "select", points: 2,
        text: T(
          "{if:q == 1|Uydu daha yüksek bir dairesel yörüngeye çıkarılsaydı|{if:q == 2|Uydu daha alçak bir dairesel yörüngeye indirilseydi|Uydunun kütlesi iki katı olsaydı (aynı yörüngede)}} yörünge sürati nasıl değişirdi?",
          "How would the orbital speed change {if:q == 1|if the satellite were moved to a higher circular orbit|{if:q == 2|if the satellite were moved to a lower circular orbit|if the satellite had twice the mass (same orbit)}}?",
          "Wie würde sich die Bahngeschwindigkeit ändern, {if:q == 1|wenn der Satellit auf eine höhere Kreisbahn gebracht würde|{if:q == 2|wenn der Satellit auf eine niedrigere Kreisbahn gebracht würde|wenn der Satellit die doppelte Masse hätte (gleiche Bahn)}}?",
        ),
        change: { before: "v", after: "if(q == 1, u0 / sqrt(n + 1), if(q == 2, u0 / sqrt(n - 0.5), v))" },
        solution: T(
          "v = √(g<sub>0</sub>·R² / r): {if:q == 1|r büyürse v azalır (dıştaki uydular daha yavaştır).|{if:q == 2|r küçülürse v artar (içteki uydular daha hızlıdır).|v uydunun kütlesine bağlı değildir; sürat değişmez.}}",
          "v = √(g<sub>0</sub>·R² / r): {if:q == 1|a larger r gives a smaller v (outer satellites are slower).|{if:q == 2|a smaller r gives a larger v (inner satellites are faster).|v does not depend on the satellite's mass; the speed stays the same.}}",
          "v = √(g<sub>0</sub>·R² / r): {if:q == 1|größeres r ergibt kleineres v (äußere Satelliten sind langsamer).|{if:q == 2|kleineres r ergibt größeres v (innere Satelliten sind schneller).|v hängt nicht von der Masse des Satelliten ab; die Geschwindigkeit bleibt gleich.}}",
        ),
      },
      {
        kind: "text",
        text: T(
          "Bir arkadaşınız “Uydudaki cisimler havada süzüldüğüne göre orada çekim kuvveti yoktur.” diyor. 1. maddedeki sonucunuzu kullanarak bu görüşe katılıp katılmadığınızı gerekçesiyle açıklayınız.",
          "A classmate says: “Objects float inside the satellite, so there is no gravity there.” Using your result from the first question, explain whether you agree.",
          "Ein Mitschüler sagt: „Im Satelliten schweben die Gegenstände, also gibt es dort keine Gravitation.“ Erkläre mit deinem Ergebnis aus der ersten Frage, ob du zustimmst.",
        ),
        model: T(
          "Katılmam. Uydunun bulunduğu yerde çekim ivmesi yaklaşık {gr:3} m/s²'dir; sıfır değildir. Çekim kuvveti uydunun ve içindeki cisimlerin dairesel hareketi için gereken merkezcil kuvveti sağlar. Uydu ve içindeki her şey aynı ivmeyle sürekli “düşer” (serbest düşme); cisimler uyduya göre hareketsiz kaldığı için süzülüyormuş gibi görünür. Çekim olmasaydı uydu dairesel yörüngede kalamaz, düz bir doğru boyunca uzaklaşırdı.",
          "I disagree. At the satellite's position the gravitational acceleration is about {gr:3} m/s², not zero. Gravity provides the centripetal force needed for the circular motion of the satellite and everything in it. The satellite and its contents all “fall” with the same acceleration (free fall), so the objects stay at rest relative to the satellite and seem to float. Without gravity the satellite could not stay in a circular orbit; it would move away along a straight line.",
          "Ich stimme nicht zu. Am Ort des Satelliten beträgt die Fallbeschleunigung etwa {gr:3} m/s², nicht null. Die Gravitation liefert die Zentripetalkraft für die Kreisbewegung des Satelliten und allem darin. Satellit und Inhalt „fallen“ mit derselben Beschleunigung (freier Fall), daher ruhen die Gegenstände relativ zum Satelliten und scheinen zu schweben. Ohne Gravitation könnte der Satellit nicht auf der Kreisbahn bleiben, er würde sich geradlinig entfernen.",
        ),
        rubric: [
          { points: 1, text: T("Görüşe katılmaz ve çekim ivmesinin sıfır olmadığını (≈ {gr:3} m/s²) belirtir.", "Disagrees and states that the gravitational acceleration is not zero (≈ {gr:3} m/s²).", "Widerspricht und gibt an, dass die Fallbeschleunigung nicht null ist (≈ {gr:3} m/s²).") },
          { points: 2, text: T("Süzülmeyi uydu ile cisimlerin birlikte serbest düşmesiyle (aynı ivme) açıklar.", "Explains the floating by the satellite and objects falling freely together (same acceleration).", "Erklärt das Schweben damit, dass Satellit und Gegenstände gemeinsam frei fallen (gleiche Beschleunigung).") },
          { points: 1, text: T("Çekim kuvvetinin merkezcil kuvvet olduğunu ya da çekim olmasa uydunun yörüngede kalamayacağını yazar.", "States that gravity is the centripetal force, or that without gravity the satellite could not stay in orbit.", "Gibt an, dass die Gravitation die Zentripetalkraft ist oder der Satellit ohne sie nicht auf der Bahn bliebe.") },
        ],
      },
    ],
    scenarios: [
      {},
      { // 2: Mars benzeri gezegen
        vars: yzVars([3.6, 4, 3.6, 4], [3400, 3400, 3600, 3600]),
        where: [exact("gr", 3)],
        text: T("Mars benzeri bir gezegenin yarıçapı {R} km, yüzeyindeki çekim ivmesi g<sub>0</sub> = {g0} m/s²'dir. Gezegenin çevresindeki bir yörünge aracı, yüzeyden {h} km yükseklikteki dairesel yörüngesinde dolanıyor. Araca yalnız gezegenin çekim kuvveti etki ediyor; gezegenin atmosferi ve dönmesi önemsizdir. Buna göre aşağıdaki soruları cevaplayınız. (π = 3 alınız.)",
          "On the surface of a Mars-like planet of radius {R} km the gravitational acceleration is g<sub>0</sub> = {g0} m/s². An orbiter moves in a circular orbit {h} km above the surface. Only the planet's gravity acts on the orbiter; ignore the planet's atmosphere and rotation. Answer the following questions. (Take π = 3.)",
          "Auf der Oberfläche eines marsähnlichen Planeten mit dem Radius {R} km beträgt die Fallbeschleunigung g<sub>0</sub> = {g0} m/s². Ein Orbiter umkreist den Planeten auf einer Kreisbahn {h} km über der Oberfläche. Auf ihn wirkt nur die Gravitation des Planeten; Atmosphäre und Rotation sind vernachlässigbar. Beantworte die folgenden Fragen. (Rechne mit π = 3.)"),
      },
      { // 3: Ay benzeri uydu
        vars: yzVars([1.6, 1.6, 1.8, 1.4], [1700, 1800, 1800, 1600]),
        where: [exact("gr", 3)],
        text: T("Yarıçapı {R} km olan Ay benzeri bir gök cisminin yüzeyinde çekim ivmesi g<sub>0</sub> = {g0} m/s²'dir. Bir keşif aracı, cismin yüzeyinden {h} km yükseklikte dairesel bir yörüngede dolanıyor. Araca yalnız cismin çekim kuvveti etki ediyor; atmosfer yoktur ve dönme önemsizdir. Buna göre aşağıdaki soruları cevaplayınız. (π = 3 alınız.)",
          "On the surface of a Moon-like body of radius {R} km the gravitational acceleration is g<sub>0</sub> = {g0} m/s². A survey craft moves in a circular orbit {h} km above the surface. Only the body's gravity acts on the craft; there is no atmosphere and rotation is negligible. Answer the following questions. (Take π = 3.)",
          "Auf der Oberfläche eines mondähnlichen Himmelskörpers mit dem Radius {R} km beträgt die Fallbeschleunigung g<sub>0</sub> = {g0} m/s². Ein Erkundungsfahrzeug umkreist ihn auf einer Kreisbahn {h} km über der Oberfläche. Auf es wirkt nur die Gravitation des Körpers; es gibt keine Atmosphäre, die Rotation ist vernachlässigbar. Beantworte die folgenden Fragen. (Rechne mit π = 3.)"),
      },
      { // 4: Jüpiter benzeri gaz devi
        vars: yzVars([24, 25, 20, 22], [70000, 70000, 60000, 72000]),
        where: [exact("gr", 3)],
        text: T("Jüpiter benzeri bir gaz devinin bulut tepelerindeki çekim ivmesi g<sub>0</sub> = {g0} m/s², bulut tepelerine kadar yarıçapı ise {R} km'dir. Bir sonda, bulut tepelerinden {h} km yükseklikte dairesel bir yörüngede dolanıyor. Sondaya yalnız gezegenin çekim kuvveti etki ediyor; ince üst atmosfer ve dönme önemsizdir. Buna göre aşağıdaki soruları cevaplayınız. (π = 3 alınız.)",
          "At the cloud tops of a Jupiter-like gas giant the gravitational acceleration is g<sub>0</sub> = {g0} m/s², and the radius up to the cloud tops is {R} km. A probe moves in a circular orbit {h} km above the cloud tops. Only the planet's gravity acts on the probe; ignore the thin upper atmosphere and the rotation. Answer the following questions. (Take π = 3.)",
          "An den Wolkenobergrenzen eines jupiterähnlichen Gasriesen beträgt die Fallbeschleunigung g<sub>0</sub> = {g0} m/s², der Radius bis zu den Wolkenobergrenzen {R} km. Eine Sonde umkreist den Planeten auf einer Kreisbahn {h} km über den Wolkenobergrenzen. Auf sie wirkt nur die Gravitation des Planeten; die dünne obere Atmosphäre und die Rotation sind vernachlässigbar. Beantworte die folgenden Fragen. (Rechne mit π = 3.)"),
      },
      { // 5: Venüs benzeri gezegen
        vars: yzVars([9, 8, 9, 8], [6000, 6000, 6400, 6400]),
        where: [exact("gr", 3)],
        text: T("Venüs benzeri sıcak bir gezegenin yüzeyindeki çekim ivmesi g<sub>0</sub> = {g0} m/s², yarıçapı {R} km'dir. Gezegeni inceleyen bir radar uydusu yüzeyden {h} km yükseklikteki dairesel yörüngesinde dolanıyor. Uyduya yalnız çekim kuvveti etki ediyor; yoğun atmosfer uydunun yüksekliğinde ihmal edilir, dönme önemsizdir. Buna göre aşağıdaki soruları cevaplayınız. (π = 3 alınız.)",
          "The gravitational acceleration at the surface of a hot, Venus-like planet is g<sub>0</sub> = {g0} m/s² and its radius is {R} km. A radar satellite studying the planet moves in a circular orbit {h} km above the surface. Only gravity acts on the satellite; the dense atmosphere is negligible at the satellite's height and rotation is negligible. Answer the following questions. (Take π = 3.)",
          "Die Fallbeschleunigung an der Oberfläche eines heißen, venusähnlichen Planeten beträgt g<sub>0</sub> = {g0} m/s², sein Radius {R} km. Ein Radarsatellit zur Erforschung des Planeten umkreist ihn auf einer Kreisbahn {h} km über der Oberfläche. Auf den Satelliten wirkt nur die Gravitation; die dichte Atmosphäre ist in seiner Höhe vernachlässigbar, ebenso die Rotation. Beantworte die folgenden Fragen. (Rechne mit π = 3.)"),
      },
    ],
  });

  QB.solve({
    "fiz12-kutle-cekim-gezegen-dusey-atis": {
      tr: [
        "Yüzeydeki çekim ivmesi g = G·M / R². Dünya ile oranlanırsa: g<sub>X</sub> = g<sub>D</sub> · (M<sub>X</sub>/M<sub>D</sub>) / (R<sub>X</sub>/R<sub>D</sub>)² = 10 · {a} / {b}² = 10 · {a} / {=b*b} = {gX} m/s².",
        "Taş yukarı çıkarken hızı her saniye {gX} m/s azalır: çıkış süresi t<sub>ç</sub> = v<sub>0</sub> / g<sub>X</sub> = {v0} / {gX} = {=v0/gX:2} s.",
        "İniş süresi çıkış süresine eşittir; toplam süre t = 2·v<sub>0</sub> / g<sub>X</sub> = 2 · {v0} / {gX} = {t:2} s. (Sık hatalar: yarıçapın karesini almamak, Dünya'daki g'yi kullanmak, yalnız çıkış süresini bulmak.)",
      ],
      en: [
        "Surface gravity g = G·M / R². Compared with the Earth: g<sub>X</sub> = g<sub>E</sub> · (M<sub>X</sub>/M<sub>E</sub>) / (R<sub>X</sub>/R<sub>E</sub>)² = 10 · {a} / {b}² = 10 · {a} / {=b*b} = {gX} m/s².",
        "On the way up the stone loses {gX} m/s of speed every second: rise time t<sub>up</sub> = v<sub>0</sub> / g<sub>X</sub> = {v0} / {gX} = {=v0/gX:2} s.",
        "The fall takes as long as the rise, so t = 2·v<sub>0</sub> / g<sub>X</sub> = 2 · {v0} / {gX} = {t:2} s. (Common mistakes: not squaring the radius ratio, using the Earth's g, giving only the rise time.)",
      ],
      de: [
        "Fallbeschleunigung an der Oberfläche g = G·M / R². Im Vergleich zur Erde: g<sub>X</sub> = g<sub>E</sub> · (M<sub>X</sub>/M<sub>E</sub>) / (R<sub>X</sub>/R<sub>E</sub>)² = 10 · {a} / {b}² = 10 · {a} / {=b*b} = {gX} m/s².",
        "Beim Steigen verliert der Stein pro Sekunde {gX} m/s: Steigzeit t<sub>s</sub> = v<sub>0</sub> / g<sub>X</sub> = {v0} / {gX} = {=v0/gX:2} s.",
        "Das Fallen dauert so lange wie das Steigen: t = 2·v<sub>0</sub> / g<sub>X</sub> = 2 · {v0} / {gX} = {t:2} s. (Häufige Fehler: Radienverhältnis nicht quadrieren, das g der Erde verwenden, nur die Steigzeit angeben.)",
      ],
    },
    "fiz12-kutle-cekim-g-r-grafik": {
      tr: [
        "Grafikten: yüzeyde (r = R) g<sub>0</sub> = {g0} m/s². Gezegenin içinde grafik doğrusaldır (g ∝ r), dışında g ∝ 1/r² biçiminde azalır.",
        "{if:q|Derinlik {hD} km → merkezden uzaklık r = R − {hD} = {=R-hD} km = {=1-u}·R. İçeride g = g<sub>0</sub>·r/R = {g0} · {=1-u} = {g:2} m/s².|Yükseklik {hH} km → merkezden uzaklık r = R + {hH} = {=R+hH} km = {=1+m}·R. Dışarıda g = g<sub>0</sub>·(R/r)² = {g0} / {=1+m}² = {g:2} m/s².}",
        "{if:q|(Sık hatalar: içeride de 1/r² kullanmak; derinliği merkezden uzaklık sanmak.)|(Sık hatalar: yüksekliği merkezden uzaklık sanmak; oranın karesini almamak.)}",
      ],
      en: [
        "From the graph: on the surface (r = R) g<sub>0</sub> = {g0} m/s². Inside the planet the graph is a straight line (g ∝ r); outside g falls off as 1/r².",
        "{if:q|Depth {hD} km → distance from the centre r = R − {hD} = {=R-hD} km = {=1-u}·R. Inside, g = g<sub>0</sub>·r/R = {g0} · {=1-u} = {g:2} m/s².|Height {hH} km → distance from the centre r = R + {hH} = {=R+hH} km = {=1+m}·R. Outside, g = g<sub>0</sub>·(R/r)² = {g0} / {=1+m}² = {g:2} m/s².}",
        "{if:q|(Common mistakes: using 1/r² inside as well; taking the depth as the distance from the centre.)|(Common mistakes: taking the height as the distance from the centre; not squaring the ratio.)}",
      ],
      de: [
        "Aus dem Diagramm: an der Oberfläche (r = R) ist g<sub>0</sub> = {g0} m/s². Im Inneren ist der Graph eine Gerade (g ∝ r), außerhalb fällt g wie 1/r² ab.",
        "{if:q|Tiefe {hD} km → Abstand vom Mittelpunkt r = R − {hD} = {=R-hD} km = {=1-u}·R. Innen gilt g = g<sub>0</sub>·r/R = {g0} · {=1-u} = {g:2} m/s².|Höhe {hH} km → Abstand vom Mittelpunkt r = R + {hH} = {=R+hH} km = {=1+m}·R. Außen gilt g = g<sub>0</sub>·(R/r)² = {g0} / {=1+m}² = {g:2} m/s².}",
        "{if:q|(Häufige Fehler: auch innen 1/r² verwenden; die Tiefe für den Abstand vom Mittelpunkt halten.)|(Häufige Fehler: die Höhe für den Abstand vom Mittelpunkt halten; das Verhältnis nicht quadrieren.)}",
      ],
    },
    "fiz12-kutle-cekim-iki-uydu-yargi": {
      tr: [
        "I. F = G·M·m / r² → F ∝ m / r². K için {mK} / {rK}² ≈ {=FK:2}, L için {mL} / {rL}² ≈ {=FL:2} (aynı birimlerle). Kuvvet K'de {if:FK > FL|büyüktür|küçüktür} → I {if:s1 == (FK > FL)|doğru|yanlış}. Uydunun kütlesi kuvveti etkiler; yalnız uzaklığa bakılamaz.",
        "II. Kepler'in 3. yasası: T² ∝ r³. Yarıçaplar oranı {n} olduğundan periyotlar oranı √{n}³ = {=n^1.5} olur (r ile doğru orantılı değildir) → II {if:s2|doğru|yanlış}.",
        "III. Çekim kuvveti merkezcil kuvvettir: G·M·m / r² = m·v² / r → v = √(G·M / r). Sürat uydunun kütlesine bağlı değildir; yarıçapı küçük olan (içteki) uydu daha hızlıdır. İçteki uydu {if:u|L|K}; K'nin sürati {if:u|küçüktür|büyüktür} → III {if:s3 == 1 - u|doğru|yanlış}.",
      ],
      en: [
        "I. F = G·M·m / r² → F ∝ m / r². For K: {mK} / {rK}² ≈ {=FK:2}, for L: {mL} / {rL}² ≈ {=FL:2} (same units). The force on K is {if:FK > FL|greater|smaller} → I is {if:s1 == (FK > FL)|true|false}. The satellite's mass affects the force; the distance alone does not decide.",
        "II. Kepler's 3rd law: T² ∝ r³. The radii are in the ratio {n}, so the periods are in the ratio √{n}³ = {=n^1.5} (not proportional to r) → II is {if:s2|true|false}.",
        "III. Gravity is the centripetal force: G·M·m / r² = m·v² / r → v = √(G·M / r). The speed does not depend on the satellite's mass; the satellite with the smaller radius (inner one) is faster. The inner satellite is {if:u|L|K}, so K is {if:u|slower|faster} → III is {if:s3 == 1 - u|true|false}.",
      ],
      de: [
        "I. F = G·M·m / r² → F ∝ m / r². Für K: {mK} / {rK}² ≈ {=FK:2}, für L: {mL} / {rL}² ≈ {=FL:2} (gleiche Einheiten). Die Kraft auf K ist {if:FK > FL|größer|kleiner} → I ist {if:s1 == (FK > FL)|richtig|falsch}. Die Masse des Satelliten beeinflusst die Kraft; der Abstand allein entscheidet nicht.",
        "II. 3. keplersches Gesetz: T² ∝ r³. Die Radien stehen im Verhältnis {n}, die Umlaufdauern also im Verhältnis √{n}³ = {=n^1.5} (nicht proportional zu r) → II ist {if:s2|richtig|falsch}.",
        "III. Die Gravitation ist die Zentripetalkraft: G·M·m / r² = m·v² / r → v = √(G·M / r). Die Geschwindigkeit hängt nicht von der Masse des Satelliten ab; der Satellit mit kleinerem Radius (innen) ist schneller. Innen ist {if:u|L|K}, also ist K {if:u|langsamer|schneller} → III ist {if:s3 == 1 - u|richtig|falsch}.",
      ],
    },
    "fiz12-kutle-cekim-robot-agirlik-siralama": {
      tr: [
        "Robotun kütlesi her yerde aynıdır; ağırlığı G = m·g ile yüzeydeki çekim ivmesine bağlıdır. g = G·M / R² olduğundan g ∝ M / R².",
        "K: {MK} / {RK}² = {gK:3}, L: {ML} / {RL}² = {gL:3}, M: {MM} / {RM}² = {gM:3} (Dünya'daki g'nin katı olarak).",
        "Ağırlıklar aynı sırayla dizilir. (Sık yanılgılar: yalnız gezegenin kütlesine bakmak; yarıçapın karesini almamak.)",
      ],
      en: [
        "The robot's mass is the same everywhere; its weight G = m·g depends on the surface gravity. Since g = G·M / R², g ∝ M / R².",
        "K: {MK} / {RK}² = {gK:3}, L: {ML} / {RL}² = {gL:3}, M: {MM} / {RM}² = {gM:3} (as multiples of the Earth's g).",
        "The weights are in the same order. (Common misconceptions: looking only at the planet's mass; not squaring the radius.)",
      ],
      de: [
        "Die Masse des Roboters ist überall gleich; seine Gewichtskraft G = m·g hängt von der Fallbeschleunigung an der Oberfläche ab. Wegen g = G·M / R² gilt g ∝ M / R².",
        "K: {MK} / {RK}² = {gK:3}, L: {ML} / {RL}² = {gL:3}, M: {MM} / {RM}² = {gM:3} (als Vielfache des g der Erde).",
        "Die Gewichtskräfte haben dieselbe Reihenfolge. (Häufige Irrtümer: nur auf die Masse des Planeten schauen; den Radius nicht quadrieren.)",
      ],
    },
  });
})();
