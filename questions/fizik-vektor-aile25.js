// FİZİK · vektörler (9. sınıf, kolay ve zor) — aile-25 (#34): yol ve yer değiştirme, bileşenlerle toplama, bileşkenin sınırları;
// çokgen üzerinde vektör toplamı, bileşkenin doğrultu şartı, eşit büyüklüklü vektörlerin farkı.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile25.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;

  // eksen: (ox, oy) başlangıçlı x–y eksenleri
  function eksen(f, ox, oy, L) {
    return f.arrow(ox - 10, oy, ox + L, oy, "ln", 7) + f.arrow(ox, oy + 10, ox, oy - L, "ln", 7) + f.text(ox + L + 4, oy + 14, "x", { a: "start", cls: "mut" }) + f.text(ox + 8, oy - L, "y", { a: "start", cls: "mut" });
  }
  // yay: (cx, cy) merkezli, r yarıçaplı, a1→a2 (derece, saat yönünün tersi) yay; kesik çizgi
  function yay(f, cx, cy, r, a1, a2, cls) {
    const p = [];
    for (let a = a1; a <= a2 + 0.01; a += 5) p.push([cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)]);
    return f.polyline(p, cls || "ln");
  }

  // ---------- Aile "vektor-yol-yer-degistirme" (9 | vektor | kolay): eğri ve kırık yollarda alınan yol ile yer değiştirme ----------
  QB.add({
    id: "fiz9-vektor-yol-yer-degistirme-kolay", subject: "fizik", topic: "vektor", grade: 9, level: 1,
    aile: "vektor-yol-yer-degistirme",
    unit: "m",
    scenarios: [
      { // k1 dairesel pistte yarım tur
        vars: { r: { values: [20, 30, 40, 50] } },
        answer: "2 * r",
        distractors: ["3 * r", "r", "6 * r", "4 * r"],
        figure: (v, f) => {
          const s = f.svg(340, 170), cx = 170, cy = 120, R = 90;
          s.add(yay(f, cx, cy, R, 0, 180, "ghost"), f.line(cx, cy, cx + R, cy, "thin"), f.dot(cx, cy, 3), f.text(cx + R / 2, cy + 14, "r = " + f.n(v.r) + " m", { halo: true }),
            f.dot(cx + R, cy, 4), f.dot(cx - R, cy, 4), f.text(cx + R + 8, cy, "A", { a: "start", cls: "b" }), f.text(cx - R - 8, cy, "B", { a: "end", cls: "b" }),
            f.arrow(cx - 10, cy - R, cx - 30, cy - R + 4, "acc", 7));
          return s;
        },
        text: X((w) => w("Bir atlet, yarıçapı {r} m olan dairesel bir pistin A noktasından başlayıp pistin yarısını koşarak tam karşıdaki B noktasına geliyor. Atletin yer değiştirmesinin büyüklüğü kaç m'dir?",
          "An athlete starts at point A of a circular track of radius {r} m and runs half way round it to point B directly opposite. What is the magnitude of the athlete's displacement, in m?",
          "Eine Läuferin startet am Punkt A einer kreisförmigen Bahn mit {r} m Radius und läuft die halbe Runde bis zum gegenüberliegenden Punkt B. Wie groß ist der Betrag ihrer Verschiebung, in m?")),
        steps: X((w) => [
          w("Yer değiştirme, ilk noktadan son noktaya çizilen doğru parçasıdır: A ile B çapın iki ucudur.", "Displacement is the straight line from start to end: A and B are the ends of a diameter.", "Die Verschiebung ist die Strecke vom Start zum Ziel: A und B sind Enden eines Durchmessers."),
          w("|Δx| = 2r = 2·{r} = {=2*r} m.", "|Δx| = 2r = 2·{r} = {=2*r} m.", "|Δx| = 2r = 2·{r} = {=2*r} m.")]),
      },
      { // k2 çeyrek çember (√2 = 1,4)
        vars: { r: { values: [10, 20, 50, 100] } },
        answer: "1.4 * r", decimals: 1,
        distractors: ["1.5 * r", "r", "2 * r", "2.8 * r"],
        figure: (v, f) => {
          const s = f.svg(340, 180), cx = 120, cy = 150, R = 120;
          s.add(yay(f, cx, cy, R, 0, 90, "ghost"), f.line(cx, cy, cx + R, cy, "thin"), f.line(cx, cy, cx, cy - R, "thin"), f.text(cx + R / 2, cy + 14, f.n(v.r) + " m", { halo: true }),
            f.dot(cx + R, cy, 4), f.dot(cx, cy - R, 4), f.text(cx + R + 8, cy, "A", { a: "start", cls: "b" }), f.text(cx - 8, cy - R, "B", { a: "end", cls: "b" }),
            f.arrow(cx + R, cy, cx + 4, cy - R + 4, "acc", 8));
          return s;
        },
        text: X((w) => w("Bir oyuncak tren, yarıçapı {r} m olan dairesel rayın dörtte birini dolaşarak A noktasından B noktasına gidiyor. Trenin yer değiştirmesinin büyüklüğü kaç m'dir? (√2 = 1,4)",
          "A toy train travels a quarter of a circular track of radius {r} m, from point A to point B. What is the magnitude of the train's displacement, in m? (√2 = 1.4)",
          "Eine Spielzeugbahn fährt ein Viertel eines Kreisgleises mit {r} m Radius von A nach B. Wie groß ist der Betrag ihrer Verschiebung, in m? (√2 = 1,4)")),
        steps: X((w) => [
          w("A ve B merkeze göre birbirine dik iki yarıçapın uçlarıdır; aradaki doğru parçası dik üçgenin hipotenüsüdür.", "A and B are ends of two perpendicular radii; the straight line between them is a hypotenuse.", "A und B sind Enden zweier senkrechter Radien; die Verbindung ist eine Hypotenuse."),
          w("|Δx| = r·√2 = {r}·1,4 = {=1.4*r:1} m.", "|Δx| = r·√2 = {r}·1.4 = {=1.4*r:1} m.", "|Δx| = r·√2 = {r}·1,4 = {=1.4*r:1} m.")]),
      },
      { // k3 kare parkın üç kenarı
        vars: { a: { values: [40, 60, 80, 120] } },
        answer: "a",
        distractors: ["3 * a", "4 * a", "2 * a", "1.4 * a"],
        figure: (v, f) => {
          const s = f.svg(340, 180), x = 110, y = 30, A = 120;
          s.add(f.rect(x, y, A, A, "ghost"), f.polyline([[x, y + A], [x + A, y + A], [x + A, y], [x, y]], "acc"), f.arrow(x + 40, y, x + 20, y, "acc", 7),
            f.dot(x, y + A, 4), f.dot(x, y, 4), f.text(x - 8, y + A, "A", { a: "end", cls: "b" }), f.text(x - 8, y, "B", { a: "end", cls: "b" }), f.text(x + A / 2, y + A + 16, f.n(v.a) + " m", { halo: true }));
          return s;
        },
        text: X((w) => w("Kenar uzunluğu {a} m olan kare biçimli bir parkın A köşesinden yürümeye başlayan bir kişi, parkın kenarları boyunca üç kenarı yürüyüp B köşesinde duruyor. Kişinin yer değiştirmesinin büyüklüğü kaç m'dir?",
          "A person starts walking from corner A of a square park with sides of {a} m, walks along three of its sides and stops at corner B. What is the magnitude of the person's displacement, in m?",
          "Eine Person startet an Ecke A eines quadratischen Parks mit {a} m Seitenlänge, geht drei Seiten entlang und hält an Ecke B. Wie groß ist der Betrag ihrer Verschiebung, in m?")),
        steps: X((w) => [
          w("Alınan yol 3·{a} = {=3*a} m'dir, ancak yer değiştirme yalnız ilk ve son noktaya bağlıdır.", "The distance walked is 3·{a} = {=3*a} m, but displacement depends only on the start and end points.", "Der Weg ist 3·{a} = {=3*a} m, die Verschiebung hängt aber nur von Start und Ziel ab."),
          w("A ve B komşu köşelerdir: |Δx| = {a} m.", "A and B are adjacent corners: |Δx| = {a} m.", "A und B sind benachbarte Ecken: |Δx| = {a} m.")]),
      },
      { // k4 dikdörtgen tarlanın iki kenarı (3-4-5)
        vars: { a: { values: [30, 60, 90, 120] }, b: "4 * a / 3" },
        answer: "5 * a / 3",
        distractors: ["a + b", "b", "b - a", "2 * a"],
        figure: (v, f) => {
          const s = f.svg(340, 192), x = 60, y = 40, W = 200, H = 120;
          s.add(f.rect(x, y, W, H, "ghost"), f.polyline([[x, y + H], [x + W, y + H], [x + W, y]], "acc"), f.arrow(x, y + H, x + W - 4, y + 4, "ln", 8),
            f.dot(x, y + H, 4), f.dot(x + W, y, 4), f.text(x - 8, y + H, "A", { a: "end", cls: "b" }), f.text(x + W + 8, y, "B", { a: "start", cls: "b" }),
            f.text(x + W / 2, y + H + 16, f.n(v.b) + " m", { halo: true }), f.text(x + W + 8, y + H / 2, f.n(v.a) + " m", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir traktör, dikdörtgen biçimli bir tarlanın A köşesinden çıkıp önce {b} m'lik kenar boyunca, sonra {a} m'lik kenar boyunca ilerleyerek karşı köşedeki B noktasına varıyor. Traktörün yer değiştirmesinin büyüklüğü kaç m'dir?",
          "A tractor leaves corner A of a rectangular field, drives first along the {b} m side and then along the {a} m side, and reaches the opposite corner B. What is the magnitude of the tractor's displacement, in m?",
          "Ein Traktor fährt von Ecke A eines rechteckigen Feldes zuerst die {b} m lange Seite, dann die {a} m lange Seite entlang bis zur gegenüberliegenden Ecke B. Wie groß ist der Betrag seiner Verschiebung, in m?")),
        steps: X((w) => [
          w("Yer değiştirme tarlanın köşegenidir: √({b}² + {a}²).", "The displacement is the field's diagonal: √({b}² + {a}²).", "Die Verschiebung ist die Diagonale: √({b}² + {a}²)."),
          w("|Δx| = √({=b*b} + {=a*a}) = {=5*a/3} m.", "|Δx| = √({=b*b} + {=a*a}) = {=5*a/3} m.", "|Δx| = √({=b*b} + {=a*a}) = {=5*a/3} m.")]),
      },
      { // k5 yarım çemberde alınan yol (π = 3)
        vars: { d: { values: [20, 40, 60, 80] } },
        answer: "3 * d / 2",
        distractors: ["d", "3 * d", "2 * d", "d / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 170), cx = 170, cy = 130, R = 100;
          s.add(yay(f, cx, cy, R, 0, 180, "acc"), f.arrow(cx - R, cy, cx + R - 4, cy, "ln", 8), f.text(cx, cy + 16, "|Δx| = " + f.n(v.d) + " m", { halo: true }),
            f.dot(cx - R, cy, 4), f.dot(cx + R, cy, 4), f.text(cx - R - 8, cy, "A", { a: "end", cls: "b" }), f.text(cx + R + 8, cy, "B", { a: "start", cls: "b" }), f.text(cx, cy - R - 10, FC(f, "yol = ?", "distance = ?", "Weg = ?"), { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir robot süpürge, A noktasından B noktasına yarım çember biçiminde bir yol izleyerek gidiyor. Robotun yer değiştirmesinin büyüklüğü {d} m olduğuna göre robotun aldığı yol kaç m'dir? (π = 3)",
          "A robot vacuum goes from point A to point B along a semicircular path. The magnitude of its displacement is {d} m. What distance does the robot travel, in m? (π = 3)",
          "Ein Saugroboter fährt auf einem Halbkreis von A nach B. Der Betrag seiner Verschiebung ist {d} m. Welchen Weg legt er zurück, in m? (π = 3)")),
        steps: X((w) => [
          w("Yer değiştirme çaptır: 2r = {d} m, r = {=d/2} m.", "The displacement is the diameter: 2r = {d} m, r = {=d/2} m.", "Die Verschiebung ist der Durchmesser: 2r = {d} m, r = {=d/2} m."),
          w("Yarım çemberin uzunluğu π·r = 3·{=d/2} = {=3*d/2} m.", "The semicircle's length is π·r = 3·{=d/2} = {=3*d/2} m.", "Länge des Halbkreises: π·r = 3·{=d/2} = {=3*d/2} m.")]),
      },
    ],
  });

  // ---------- Aile "vektor-bilesen-toplam" (9 | vektor | kolay): bileşenleri verilen vektörlerin toplamı ----------
  QB.add({
    id: "fiz9-vektor-bilesen-toplam-kolay", subject: "fizik", topic: "vektor", grade: 9, level: 1,
    aile: "vektor-bilesen-toplam",
    unit: "N",
    scenarios: [
      { // k1 iki kuvvet bileşenleriyle
        vars: { k: { values: [1, 2, 3] }, a1: { values: [1, 2] }, b1: { values: [1, 2, 3] }, a2: "3 * k - a1", b2: "4 * k - b1" },
        answer: "5 * k",
        distractors: ["7 * k", "4 * k", "3 * k", "a1 + b1 + a2 + b2 - 1"],
        figure: (v, f) => {
          const s = f.svg(340, 180), ox = 60, oy = 150, u = 120 / (4 * v.k);
          s.add(eksen(f, ox, oy, 150), f.arrow(ox, oy, ox + v.a1 * u, oy - v.b1 * u, "acc", 8), f.arrow(ox, oy, ox + v.a2 * u, oy - v.b2 * u, "acc", 8),
            f.text(ox + v.a1 * u + 6, oy - v.b1 * u, "F₁", { a: "start", cls: "b", halo: true }), f.text(ox + v.a2 * u + 6, oy - v.b2 * u, "F₂", { a: "start", cls: "b", halo: true }),
            f.text(230, 40, "F₁ = (" + f.n(v.a1) + ", " + f.n(v.b1) + ") N", { a: "start", halo: true }), f.text(230, 66, "F₂ = (" + f.n(v.a2) + ", " + f.n(v.b2) + ") N", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir noktasal cisme etki eden iki kuvvetin x ve y bileşenleri F₁ = ({a1} N, {b1} N) ve F₂ = ({a2} N, {b2} N) biçimindedir. Bu iki kuvvetin bileşkesinin büyüklüğü kaç N'dur?",
          "Two forces act on a point object; their x and y components are F₁ = ({a1} N, {b1} N) and F₂ = ({a2} N, {b2} N). What is the magnitude of the resultant of the two forces, in N?",
          "Auf einen Massenpunkt wirken zwei Kräfte mit den Komponenten F₁ = ({a1} N, {b1} N) und F₂ = ({a2} N, {b2} N). Wie groß ist der Betrag der Resultierenden, in N?")),
        steps: X((w) => [
          w("Bileşenler toplanır: Rx = {a1} + {a2} = {=3*k} N, Ry = {b1} + {b2} = {=4*k} N.", "Add the components: Rx = {a1} + {a2} = {=3*k} N, Ry = {b1} + {b2} = {=4*k} N.", "Komponenten addieren: Rx = {a1} + {a2} = {=3*k} N, Ry = {b1} + {b2} = {=4*k} N."),
          w("R = √({=3*k}² + {=4*k}²) = {=5*k} N.", "R = √({=3*k}² + {=4*k}²) = {=5*k} N.", "R = √({=3*k}² + {=4*k}²) = {=5*k} N.")]),
      },
      { // k2 uçak ve rüzgâr: yere göre hız
        vars: { k: { values: [20, 30, 40] }, c: { values: [10, 20] }, vx: "3 * k - c", vy: "4 * k" },
        answer: "5 * k", unit: "m/s",
        distractors: ["vx + vy + c", "4 * k", "sqrt(vx * vx + vy * vy)", "vy + c"],
        figure: (v, f) => {
          const s = f.svg(340, 180), ox = 60, oy = 150, u = 120 / (4 * v.k);
          s.add(eksen(f, ox, oy, 150), f.arrow(ox, oy, ox + v.vx * u, oy - v.vy * u, "acc", 8), f.arrow(ox + v.vx * u, oy - v.vy * u, ox + (v.vx + v.c) * u, oy - v.vy * u, "acc", 8),
            f.text(ox + v.vx * u / 2 - 8, oy - v.vy * u / 2, FC(f, "uçak", "plane", "Flugzeug"), { a: "end", halo: true }), f.text(ox + (v.vx + v.c / 2) * u, oy - v.vy * u - 12, FC(f, "rüzgâr", "wind", "Wind"), { halo: true }),
            f.text(230, 40, FC(f, "doğu: x", "east: x", "Osten: x"), { a: "start", cls: "mut", halo: true }), f.text(230, 64, FC(f, "kuzey: y", "north: y", "Norden: y"), { a: "start", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir uçağın havaya göre hızının doğu bileşeni {vx} m/s, kuzey bileşeni {vy} m/s'dir. Rüzgâr doğuya doğru {c} m/s hızla esmektedir. Uçağın yere göre hızının büyüklüğü kaç m/s'dir?",
          "A plane's velocity relative to the air has an east component of {vx} m/s and a north component of {vy} m/s. The wind blows east at {c} m/s. What is the magnitude of the plane's velocity relative to the ground, in m/s?",
          "Die Geschwindigkeit eines Flugzeugs relativ zur Luft hat eine Ostkomponente von {vx} m/s und eine Nordkomponente von {vy} m/s. Der Wind weht mit {c} m/s nach Osten. Wie groß ist die Geschwindigkeit relativ zum Boden, in m/s?")),
        steps: X((w) => [
          w("Rüzgâr yalnız doğu bileşenine eklenir: {vx} + {c} = {=3*k} m/s; kuzey bileşeni {vy} m/s.", "The wind adds only to the east component: {vx} + {c} = {=3*k} m/s; north component {vy} m/s.", "Der Wind addiert sich nur zur Ostkomponente: {vx} + {c} = {=3*k} m/s; Nordkomponente {vy} m/s."),
          w("v = √({=3*k}² + {vy}²) = {=5*k} m/s.", "v = √({=3*k}² + {vy}²) = {=5*k} m/s.", "v = √({=3*k}² + {vy}²) = {=5*k} m/s.")]),
      },
      { // k3 eksenler boyunca üç kuvvet
        vars: { i: { values: [1, 2, 3, 4] }, a: "pick(i, 9, 14, 20, 17)", b: "pick(i, 8, 12, 15, 24)", c: "pick(i, 3, 9, 12, 10)" },
        answer: "sqrt((a - c) * (a - c) + b * b)",
        distractors: ["a + b + c", "a + b - c", "sqrt(a * a + b * b)", "b + c"],
        figure: (v, f) => {
          const s = f.svg(340, 180), ox = 150, oy = 120;
          s.add(f.dot(ox, oy, 4), f.arrow(ox, oy, ox + 110, oy, "acc", 8), f.arrow(ox, oy, ox, oy - 90, "acc", 8), f.arrow(ox, oy, ox - 70, oy, "acc", 8),
            f.text(ox + 114, oy - 10, f.n(v.a) + " N", { a: "start", halo: true }), f.text(ox + 8, oy - 92, f.n(v.b) + " N", { a: "start", halo: true }), f.text(ox - 74, oy - 10, f.n(v.c) + " N", { a: "end", halo: true }),
            f.text(20, 170, FC(f, "üstten görünüş", "top view", "Draufsicht"), { a: "start", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Yatay bir masadaki bir halkaya, üstten bakıldığında doğuya {a} N, kuzeye {b} N ve batıya {c} N'luk üç yatay kuvvet etki ediyor. Kuvvetlerin bileşkesinin büyüklüğü kaç N'dur?",
          "Three horizontal forces act on a ring on a table: seen from above, {a} N east, {b} N north and {c} N west. What is the magnitude of their resultant, in N?",
          "Auf einen Ring auf einem Tisch wirken drei horizontale Kräfte: von oben gesehen {a} N nach Osten, {b} N nach Norden und {c} N nach Westen. Wie groß ist der Betrag der Resultierenden, in N?")),
        steps: X((w) => [
          w("Doğu–batı: {a} − {c} = {=a-c} N (doğu); kuzey: {b} N.", "East–west: {a} − {c} = {=a-c} N (east); north: {b} N.", "Ost–West: {a} − {c} = {=a-c} N (Osten); Norden: {b} N."),
          w("R = √({=a-c}² + {b}²) = {=sqrt((a-c)*(a-c)+b*b)} N.", "R = √({=a-c}² + {b}²) = {=sqrt((a-c)*(a-c)+b*b)} N.", "R = √({=a-c}² + {b}²) = {=sqrt((a-c)*(a-c)+b*b)} N.")]),
      },
      { // k4 büyüklüğü ve bir bileşeni bilinen vektörün diğer bileşeni
        vars: { i: { values: [1, 2, 3, 4] }, R: "pick(i, 10, 13, 25, 20)", Rx: "pick(i, 6, 5, 7, 12)" },
        answer: "sqrt(R * R - Rx * Rx)",
        distractors: ["R - Rx", "R + Rx", "sqrt(R * R + Rx * Rx)", "R / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 180), ox = 60, oy = 150, u = 120 / v.R, ry = Math.sqrt(v.R * v.R - v.Rx * v.Rx);
          s.add(eksen(f, ox, oy, 150), f.arrow(ox, oy, ox + v.Rx * u, oy - ry * u, "acc", 8), f.dashed(ox + v.Rx * u, oy - ry * u, ox + v.Rx * u, oy), f.dashed(ox + v.Rx * u, oy - ry * u, ox, oy - ry * u),
            f.text(ox + v.Rx * u + 8, oy - ry * u, "F = " + f.n(v.R) + " N", { a: "start", halo: true }), f.text(ox + v.Rx * u, oy + 14, f.n(v.Rx) + " N", { halo: true }), f.text(ox - 6, oy - ry * u, "Fy = ?", { a: "end", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir paraşütçüye rüzgârın uyguladığı {R} N'luk kuvvetin yatay bileşeni {Rx} N'dur. Bu kuvvetin düşey bileşeninin büyüklüğü kaç N'dur?",
          "The wind exerts a force of {R} N on a parachutist; its horizontal component is {Rx} N. What is the magnitude of its vertical component, in N?",
          "Der Wind übt auf einen Fallschirmspringer eine Kraft von {R} N aus; ihre Horizontalkomponente ist {Rx} N. Wie groß ist die Vertikalkomponente, in N?")),
        steps: X((w) => [
          w("Bileşenler birbirine diktir: F² = Fx² + Fy².", "The components are perpendicular: F² = Fx² + Fy².", "Die Komponenten stehen senkrecht: F² = Fx² + Fy²."),
          w("Fy = √({R}² − {Rx}²) = √{=R*R-Rx*Rx} = {=sqrt(R*R-Rx*Rx)} N.", "Fy = √({R}² − {Rx}²) = √{=R*R-Rx*Rx} = {=sqrt(R*R-Rx*Rx)} N.", "Fy = √({R}² − {Rx}²) = √{=R*R-Rx*Rx} = {=sqrt(R*R-Rx*Rx)} N.")]),
      },
      { // k5 iki yer değiştirmenin farkı (birimler km)
        vars: { k: { values: [1, 2, 3] }, a1: { values: [5, 6, 8, 10, 11] }, b1: { values: [6, 9, 12, 14, 15] }, a2: "a1 - 3 * k", b2: "b1 - 4 * k" },
        where: ["a2 >= 1", "b2 >= 1"],
        answer: "5 * k", unit: "km",
        distractors: ["7 * k", "sqrt((a1 + a2) * (a1 + a2) + (b1 + b2) * (b1 + b2))", "4 * k", "3 * k"],
        figure: (v, f) => {
          const s = f.svg(340, 180), ox = 60, oy = 150, u = 8;
          s.add(eksen(f, ox, oy, 150), f.dashed(ox + v.a2 * u, oy - v.b2 * u, ox + v.a1 * u, oy - v.b1 * u), f.dot(ox, oy, 4), f.text(ox - 6, oy + 14, FC(f, "meydan", "square", "Markt"), { a: "end", cls: "mut", halo: true }),
            f.dot(ox + v.a1 * u, oy - v.b1 * u, 5), f.dot(ox + v.a2 * u, oy - v.b2 * u, 5),
            f.text(ox + v.a1 * u + 8, oy - v.b1 * u, "K", { a: "start", cls: "b", halo: true }), f.text(ox + v.a2 * u + 8, oy - v.b2 * u + 4, "L", { a: "start", cls: "b", halo: true }),
            f.text(230, 40, "K = (" + f.n(v.a1) + ", " + f.n(v.b1) + ") km", { a: "start", halo: true }), f.text(230, 66, "L = (" + f.n(v.a2) + ", " + f.n(v.b2) + ") km", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir kasabanın meydanı başlangıç noktası alındığında K köyünün konumu ({a1} km, {b1} km), L köyünün konumu ({a2} km, {b2} km)'dir (x doğu, y kuzey). L köyünden K köyüne kuş uçuşu uzaklık kaç km'dir?",
          "Taking a town square as the origin, village K is at ({a1} km, {b1} km) and village L at ({a2} km, {b2} km) (x east, y north). What is the straight-line distance from L to K, in km?",
          "Mit dem Marktplatz als Ursprung liegt Dorf K bei ({a1} km, {b1} km) und Dorf L bei ({a2} km, {b2} km) (x Osten, y Norden). Wie groß ist die Luftlinie von L nach K, in km?")),
        steps: X((w) => [
          w("L'den K'ye vektör: K − L = ({a1} − {a2}, {b1} − {b2}) = ({=3*k}, {=4*k}) km.", "Vector from L to K: K − L = ({a1} − {a2}, {b1} − {b2}) = ({=3*k}, {=4*k}) km.", "Vektor von L nach K: K − L = ({a1} − {a2}, {b1} − {b2}) = ({=3*k}, {=4*k}) km."),
          w("Uzaklık = √({=3*k}² + {=4*k}²) = {=5*k} km.", "Distance = √({=3*k}² + {=4*k}²) = {=5*k} km.", "Abstand = √({=3*k}² + {=4*k}²) = {=5*k} km.")]),
      },
    ],
  });

  // ---------- Aile "vektor-bileske-sinir" (9 | vektor | kolay): en büyük ve en küçük bileşkeden kuvvetler ----------
  QB.add({
    id: "fiz9-vektor-bileske-sinir-kolay", subject: "fizik", topic: "vektor", grade: 9, level: 1,
    aile: "vektor-bileske-sinir",
    unit: "N",
    scenarios: [
      { // k1 büyük kuvvet
        vars: { M: { values: [14, 18, 20, 24, 30] }, m: { values: [2, 4, 6, 8] } },
        where: ["M > m"],
        answer: "(M + m) / 2",
        distractors: ["(M - m) / 2", "M", "M - m", "M + m"],
        figure: (v, f) => {
          const s = f.svg(340, 150), u = 180 / v.M;
          s.add(f.text(20, 30, FC(f, "aynı yönde", "same direction", "gleiche Richtung"), { a: "start", cls: "mut" }), f.arrow(60, 50, 60 + v.M * u, 50, "acc", 8), f.text(70 + v.M * u, 50, "R = " + f.n(v.M) + " N", { a: "start", halo: true }),
            f.text(20, 90, FC(f, "zıt yönde", "opposite", "entgegengesetzt"), { a: "start", cls: "mut" }), f.arrow(60, 110, 60 + v.m * u, 110, "acc", 8), f.text(70 + v.m * u, 110, "R = " + f.n(v.m) + " N", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("İki kuvvet aynı yönde uygulandığında bileşkeleri {M} N, zıt yönde uygulandığında bileşkeleri {m} N oluyor. Büyük olan kuvvet kaç N'dur?",
          "When two forces act in the same direction their resultant is {M} N; when they act in opposite directions it is {m} N. What is the larger force, in N?",
          "Wirken zwei Kräfte in gleicher Richtung, ist die Resultierende {M} N, in entgegengesetzter Richtung {m} N. Wie groß ist die größere Kraft, in N?")),
        steps: X((w) => [
          w("F₁ + F₂ = {M} ve F₁ − F₂ = {m}.", "F₁ + F₂ = {M} and F₁ − F₂ = {m}.", "F₁ + F₂ = {M} und F₁ − F₂ = {m}."),
          w("Taraf tarafa toplanırsa 2F₁ = {=M+m} ⇒ F₁ = {=(M+m)/2} N.", "Adding: 2F₁ = {=M+m} ⇒ F₁ = {=(M+m)/2} N.", "Addition: 2F₁ = {=M+m} ⇒ F₁ = {=(M+m)/2} N.")]),
      },
      { // k2 küçük kuvvet (iki römorkör)
        vars: { M: { values: [14, 18, 20, 24, 30] }, m: { values: [2, 4, 6, 8] } },
        where: ["M > m"],
        answer: "(M - m) / 2", unit: "kN",
        distractors: ["(M + m) / 2", "m", "M - m", "M / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 150), u = 180 / v.M;
          s.add(f.text(20, 30, FC(f, "aynı yönde çekerken", "pulling the same way", "in gleicher Richtung"), { a: "start", cls: "mut" }), f.arrow(60, 50, 60 + v.M * u, 50, "acc", 8), f.text(70 + v.M * u, 50, f.n(v.M) + " kN", { a: "start", halo: true }),
            f.text(20, 90, FC(f, "zıt yönde çekerken", "pulling opposite ways", "in Gegenrichtung"), { a: "start", cls: "mut" }), f.arrow(60, 110, 60 + v.m * u, 110, "acc", 8), f.text(70 + v.m * u, 110, f.n(v.m) + " kN", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("İki römorkör bir mavnayı aynı yönde çektiğinde mavnaya etki eden bileşke kuvvet {M} kN, zıt yönlerde çektiğinde {m} kN oluyor. Daha zayıf olan römorkörün çekme kuvveti kaç kN'dur?",
          "When two tugboats pull a barge in the same direction the resultant force on it is {M} kN; when they pull in opposite directions it is {m} kN. What is the pulling force of the weaker tugboat, in kN?",
          "Ziehen zwei Schlepper einen Lastkahn in dieselbe Richtung, ist die Resultierende {M} kN, in entgegengesetzte Richtungen {m} kN. Wie groß ist die Zugkraft des schwächeren Schleppers, in kN?")),
        steps: X((w) => [
          w("F₁ + F₂ = {M}, F₁ − F₂ = {m}.", "F₁ + F₂ = {M}, F₁ − F₂ = {m}.", "F₁ + F₂ = {M}, F₁ − F₂ = {m}."),
          w("Taraf tarafa çıkarılırsa 2F₂ = {=M-m} ⇒ F₂ = {=(M-m)/2} kN.", "Subtracting: 2F₂ = {=M-m} ⇒ F₂ = {=(M-m)/2} kN.", "Subtraktion: 2F₂ = {=M-m} ⇒ F₂ = {=(M-m)/2} kN.")]),
      },
      { // k3 kuvvetler dik olursa bileşke
        vars: { i: { values: [1, 2, 3, 4] }, M: "pick(i, 7, 14, 17, 21)", m: "pick(i, 1, 2, 7, 3)" },
        answer: "sqrt(((M + m) / 2) * ((M + m) / 2) + ((M - m) / 2) * ((M - m) / 2))",
        distractors: ["(M + m) / 2", "M", "sqrt(M * M - m * m)", "(M + m) / 2 + 1"],
        figure: (v, f) => {
          const s = f.svg(340, 170), ox = 90, oy = 140, F1 = (v.M + v.m) / 2, F2 = (v.M - v.m) / 2, u = 110 / F1;
          s.add(f.arrow(ox, oy, ox + F1 * u, oy, "acc", 8), f.arrow(ox, oy, ox, oy - F2 * u, "acc", 8), f.dashed(ox + F1 * u, oy, ox + F1 * u, oy - F2 * u), f.dashed(ox, oy - F2 * u, ox + F1 * u, oy - F2 * u),
            f.arrow(ox, oy, ox + F1 * u - 3, oy - F2 * u + 2, "ln", 8), f.text(ox + F1 * u + 8, oy - F2 * u, "R = ?", { a: "start", cls: "b", halo: true }), f.text(ox - 6, oy, "90°", { a: "end", cls: "mut" }),
            f.text(20, 24, "Rmax = " + f.n(v.M) + " N, Rmin = " + f.n(v.m) + " N", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("İki kuvvetin bileşkesinin alabileceği en büyük değer {M} N, en küçük değer {m} N'dur. Bu iki kuvvet aralarında 90° açı olacak biçimde uygulanırsa bileşkeleri kaç N olur?",
          "The largest possible resultant of two forces is {M} N and the smallest is {m} N. If the two forces act at 90° to each other, what is their resultant, in N?",
          "Die größtmögliche Resultierende zweier Kräfte ist {M} N, die kleinstmögliche {m} N. Wie groß ist die Resultierende, wenn die Kräfte im Winkel von 90° wirken, in N?")),
        steps: X((w) => [
          w("F₁ = ({M} + {m}) / 2 = {=(M+m)/2} N, F₂ = ({M} − {m}) / 2 = {=(M-m)/2} N.", "F₁ = ({M} + {m}) / 2 = {=(M+m)/2} N, F₂ = ({M} − {m}) / 2 = {=(M-m)/2} N.", "F₁ = ({M} + {m}) / 2 = {=(M+m)/2} N, F₂ = ({M} − {m}) / 2 = {=(M-m)/2} N."),
          w("Dik iken R = √({=(M+m)/2}² + {=(M-m)/2}²) = {=sqrt(((M+m)/2)*((M+m)/2)+((M-m)/2)*((M-m)/2))} N.", "At right angles R = √({=(M+m)/2}² + {=(M-m)/2}²) = {=sqrt(((M+m)/2)*((M+m)/2)+((M-m)/2)*((M-m)/2))} N.", "Senkrecht: R = √({=(M+m)/2}² + {=(M-m)/2}²) = {=sqrt(((M+m)/2)*((M+m)/2)+((M-m)/2)*((M-m)/2))} N.")]),
      },
      { // k4 aynı doğrultuda üç kuvvetin en küçük bileşkesi
        vars: { F1: { values: [3, 4, 5] }, F2: { values: [6, 7, 8] }, F3: { values: [15, 18, 20, 24] } },
        where: ["F3 > F1 + F2"],
        answer: "F3 - F1 - F2",
        distractors: ["F1 + F2 + F3", "F3 - F1 + F2", "F3 + F1 - F2", "F2 - F1"],
        figure: (v, f) => {
          const s = f.svg(340, 150), u = 9;
          s.add(f.arrow(40, 40, 40 + v.F1 * u, 40, "acc", 7), f.text(48 + v.F1 * u, 40, f.n(v.F1) + " N", { a: "start", halo: true }),
            f.arrow(40, 75, 40 + v.F2 * u, 75, "acc", 7), f.text(48 + v.F2 * u, 75, f.n(v.F2) + " N", { a: "start", halo: true }),
            f.arrow(40, 110, 40 + v.F3 * u, 110, "acc", 7), f.text(48 + v.F3 * u, 110, f.n(v.F3) + " N", { a: "start", halo: true }),
            f.text(20, 140, FC(f, "yönler değiştirilebilir, doğrultu aynı", "directions may change, same line", "Richtung frei, gleiche Gerade"), { a: "start", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Büyüklükleri {F1} N, {F2} N ve {F3} N olan üç kuvvet aynı doğrultuda, yönleri istenildiği gibi seçilerek bir cisme uygulanabiliyor. Bu kuvvetlerin bileşkesi en az kaç N olabilir?",
          "Three forces of {F1} N, {F2} N and {F3} N can act on an object along the same line, with their directions chosen freely. What is the smallest possible resultant, in N?",
          "Drei Kräfte von {F1} N, {F2} N und {F3} N wirken auf einen Körper entlang derselben Geraden; die Richtungen sind frei wählbar. Wie klein kann die Resultierende höchstens werden, in N?")),
        steps: X((w) => [
          w("En küçük bileşke için küçük iki kuvvet en büyüğüne zıt yönde uygulanır: {F1} + {F2} = {=F1+F2} N.", "For the smallest resultant, the two smaller forces oppose the largest: {F1} + {F2} = {=F1+F2} N.", "Für die kleinste Resultierende wirken die zwei kleinen Kräfte gegen die größte: {F1} + {F2} = {=F1+F2} N."),
          w("R (en az) = {F3} − {=F1+F2} = {=F3-F1-F2} N.", "R (min) = {F3} − {=F1+F2} = {=F3-F1-F2} N.", "R (min) = {F3} − {=F1+F2} = {=F3-F1-F2} N.")]),
      },
      { // k5 nehirde akıntıya karşı ve akıntı yönünde hız
        vars: { v: { values: [5, 6, 8, 10] }, c: { values: [1, 2, 3] } },
        answer: "v - c", unit: "m/s",
        distractors: ["v + c", "v", "c", "sqrt(v * v - c * c)"],
        figure: (v, f) => {
          const s = f.svg(340, 150);
          s.add(f.rect(10, 60, 320, 60, "liq"), f.arrow(250, 135, 310, 135, "ln", 7), f.text(240, 135, FC(f, "akıntı ", "current ", "Strömung ") + f.n(v.c) + " m/s", { a: "end", cls: "mut", halo: true }),
            f.poly([[196, 80], [136, 80], [120, 90], [136, 100], [196, 100]], "obj"), f.arrow(120, 90, 70, 90, "acc", 8), f.text(20, 40, FC(f, "durgun suya göre ", "relative to still water ", "relativ zu ruhendem Wasser ") + f.n(v.v) + " m/s", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Durgun suya göre hızı {v} m/s olan bir tekne, akıntı hızı {c} m/s olan bir nehirde akıntıya karşı ilerliyor. Teknenin kıyıya göre hızının büyüklüğü kaç m/s'dir?",
          "A boat whose speed relative to still water is {v} m/s moves upstream in a river whose current is {c} m/s. What is the magnitude of its velocity relative to the bank, in m/s?",
          "Ein Boot mit {v} m/s relativ zu ruhendem Wasser fährt in einem Fluss mit {c} m/s Strömung stromaufwärts. Wie groß ist seine Geschwindigkeit relativ zum Ufer, in m/s?")),
        steps: X((w) => [
          w("Teknenin hızı ile akıntı hızı aynı doğrultuda ve zıt yöndedir.", "The boat's velocity and the current are on the same line, in opposite directions.", "Boot und Strömung liegen auf derselben Geraden, entgegengesetzt."),
          w("v (kıyıya göre) = {v} − {c} = {=v-c} m/s.", "v (relative to the bank) = {v} − {c} = {=v-c} m/s.", "v (relativ zum Ufer) = {v} − {c} = {=v-c} m/s.")]),
      },
    ],
  });

  // cokgen: köşe noktaları pts [[x,y],…], etiketler, A'dan çizilecek oklar (köşe sırası) ya da zincir oklar
  function cokgen(f, pts, ad, oklar, zincir) {
    let o = f.poly(pts, "ghost");
    const n = pts.length, mx = pts.reduce((t, p) => t + p[0], 0) / n, my = pts.reduce((t, p) => t + p[1], 0) / n;
    pts.forEach((p, i) => {
      const dx = p[0] - mx, dy = p[1] - my, L = Math.hypot(dx, dy) || 1;
      o += f.dot(p[0], p[1], 3) + f.text(p[0] + 16 * dx / L, p[1] + 16 * dy / L + 5, ad[i], { cls: "b", halo: true });
    });
    const kisalt = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return [b[0] - 4 * dx / L, b[1] - 4 * dy / L]; };
    if (zincir) for (let i = 0; i < oklar.length - 1; i++) { const a = pts[oklar[i]], b = kisalt(a, pts[oklar[i + 1]]); o += f.arrow(a[0], a[1], b[0], b[1], "acc", 8); }
    else oklar.forEach((j) => { const a = pts[0], b = kisalt(a, pts[j]); o += f.arrow(a[0], a[1], b[0], b[1], "acc", 8); });
    return o;
  }
  const altigen = (cx, cy, R) => [180, 240, 300, 0, 60, 120].map((d) => [cx + R * Math.cos(d * Math.PI / 180), cy - R * Math.sin(d * Math.PI / 180)]);

  // ---------- Aile "vektor-cokgen-toplam" (9 | vektor | zor): düzgün çokgenler üzerinde vektör toplamı ----------
  QB.add({
    id: "fiz9-vektor-cokgen-toplam-zor", subject: "fizik", topic: "vektor", grade: 9, level: 3,
    aile: "vektor-cokgen-toplam",
    unit: "cm",
    scenarios: [
      { // k1 düzgün altıgende A'dan tüm köşelere
        vars: { a: { values: [2, 3, 4, 5] } },
        answer: "6 * a",
        distractors: ["5 * a", "4 * a", "3 * a", "2 * a"],
        figure: (v, f) => {
          const s = f.svg(340, 200), P = altigen(170, 100, 80);
          s.add(cokgen(f, P, ["A", "B", "C", "D", "E", "F"], [1, 2, 3, 4, 5]), f.text(20, 22, FC(f, "kenar = ", "side = ", "Seite = ") + f.n(v.a) + " cm", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir kenarı {a} cm olan düzgün ABCDEF altıgeninin A köşesinden diğer beş köşeye vektörler çiziliyor. AB + AC + AD + AE + AF vektörlerinin toplamının büyüklüğü kaç cm'dir?",
          "Vectors are drawn from vertex A of a regular hexagon ABCDEF with side {a} cm to the other five vertices. What is the magnitude of AB + AC + AD + AE + AF, in cm?",
          "Vom Eckpunkt A eines regelmäßigen Sechsecks ABCDEF mit {a} cm Seitenlänge werden Vektoren zu den anderen fünf Ecken gezeichnet. Wie groß ist der Betrag von AB + AC + AD + AE + AF, in cm?")),
        steps: X((w) => [
          w("Simetriden AB + AF = AO ve AC + AE = 2·AD − AO olur (O merkez); bu ikisinin toplamı 2·AD'dir.", "By symmetry AB + AF = AO and AC + AE = 2·AD − AO (O the centre); together they give 2·AD.", "Aus Symmetrie AB + AF = AO und AC + AE = 2·AD − AO (O Mittelpunkt); zusammen 2·AD."),
          w("Toplam = 3·AD; AD = 2·{a} = {=2*a} cm olduğundan sonuç 3·{=2*a} = {=6*a} cm.", "Sum = 3·AD; AD = 2·{a} = {=2*a} cm, so the result is 3·{=2*a} = {=6*a} cm.", "Summe = 3·AD; AD = 2·{a} = {=2*a} cm, also 3·{=2*a} = {=6*a} cm.")]),
      },
      { // k2 karede AB + AC + AD (√2 = 1,4)
        vars: { a: { values: [5, 10, 15, 20] } },
        answer: "2.8 * a",
        distractors: ["3 * a", "1.4 * a", "2 * a", "4.2 * a"],
        figure: (v, f) => {
          const s = f.svg(340, 200), P = [[110, 170], [250, 170], [250, 30], [110, 30]];
          s.add(cokgen(f, P, ["A", "B", "C", "D"], [1, 2, 3]), f.text(180, 192, f.n(v.a) + " cm", { halo: true }));
          return s;
        },
        text: X((w) => w("Bir kenarı {a} cm olan ABCD karesinde AB, AC ve AD vektörleri çiziliyor. Bu üç vektörün toplamının büyüklüğü kaç cm'dir? (√2 = 1,4)",
          "In a square ABCD with side {a} cm, the vectors AB, AC and AD are drawn. What is the magnitude of their sum, in cm? (√2 = 1.4)",
          "In einem Quadrat ABCD mit {a} cm Seitenlänge werden die Vektoren AB, AC und AD gezeichnet. Wie groß ist der Betrag ihrer Summe, in cm? (√2 = 1,4)")),
        steps: X((w) => [
          w("AB + AD, paralelkenar kuralına göre köşegen AC'ye eşittir; toplam 2·AC olur.", "By the parallelogram rule AB + AD equals the diagonal AC; the sum is 2·AC.", "Nach der Parallelogrammregel ist AB + AD = AC; die Summe ist 2·AC."),
          w("AC = {a}·√2 = {=1.4*a} cm ⇒ 2·AC = {=2.8*a} cm.", "AC = {a}·√2 = {=1.4*a} cm ⇒ 2·AC = {=2.8*a} cm.", "AC = {a}·√2 = {=1.4*a} cm ⇒ 2·AC = {=2.8*a} cm.")]),
      },
      { // k3 eşkenar üçgende AB + AC (√3 = 1,7)
        vars: { a: { values: [10, 20, 30, 40] } },
        answer: "1.7 * a",
        distractors: ["2 * a", "a", "1.4 * a", "1.5 * a"],
        figure: (v, f) => {
          const s = f.svg(340, 200), P = [[90, 170], [250, 170], [170, 31]];
          s.add(cokgen(f, P, ["A", "B", "C"], [1, 2]), f.text(170, 192, f.n(v.a) + " cm", { halo: true }));
          return s;
        },
        text: X((w) => w("Bir kenarı {a} cm olan ABC eşkenar üçgeninde AB ve AC vektörleri çiziliyor. AB + AC vektörünün büyüklüğü kaç cm'dir? (√3 = 1,7)",
          "In an equilateral triangle ABC with side {a} cm, the vectors AB and AC are drawn. What is the magnitude of AB + AC, in cm? (√3 = 1.7)",
          "In einem gleichseitigen Dreieck ABC mit {a} cm Seitenlänge werden AB und AC gezeichnet. Wie groß ist der Betrag von AB + AC, in cm? (√3 = 1,7)")),
        steps: X((w) => [
          w("AB + AC, BC kenarının orta noktası M olmak üzere 2·AM'dir; AM üçgenin yüksekliğidir.", "AB + AC = 2·AM, where M is the midpoint of BC; AM is the triangle's height.", "AB + AC = 2·AM mit M Mittelpunkt von BC; AM ist die Höhe."),
          w("AM = {a}·√3/2 ⇒ |AB + AC| = {a}·√3 = {=1.7*a} cm.", "AM = {a}·√3/2 ⇒ |AB + AC| = {a}·√3 = {=1.7*a} cm.", "AM = {a}·√3/2 ⇒ |AB + AC| = {a}·√3 = {=1.7*a} cm.")]),
      },
      { // k4 dikdörtgende AB + AC + AD
        vars: { k: { values: [1, 2, 3, 4] }, b: "4 * k", c: "3 * k" },
        answer: "10 * k",
        distractors: ["5 * k", "12 * k", "7 * k", "15 * k"],
        figure: (v, f) => {
          const s = f.svg(340, 200), P = [[70, 160], [270, 160], [270, 40], [70, 40]];
          s.add(cokgen(f, P, ["A", "B", "C", "D"], [1, 2, 3]), f.text(170, 192, f.n(v.b) + " cm", { halo: true }), f.text(296, 100, f.n(v.c) + " cm", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Kenarları |AB| = {b} cm ve |BC| = {c} cm olan ABCD dikdörtgeninde AB, AC ve AD vektörleri çiziliyor. Bu üç vektörün toplamının büyüklüğü kaç cm'dir?",
          "In a rectangle ABCD with |AB| = {b} cm and |BC| = {c} cm, the vectors AB, AC and AD are drawn. What is the magnitude of their sum, in cm?",
          "In einem Rechteck ABCD mit |AB| = {b} cm und |BC| = {c} cm werden AB, AC und AD gezeichnet. Wie groß ist der Betrag ihrer Summe, in cm?")),
        steps: X((w) => [
          w("AB + AD = AC olduğundan toplam 2·AC'dir.", "Since AB + AD = AC, the sum is 2·AC.", "Da AB + AD = AC, ist die Summe 2·AC."),
          w("AC = √({b}² + {c}²) = {=5*k} cm ⇒ 2·AC = {=10*k} cm.", "AC = √({b}² + {c}²) = {=5*k} cm ⇒ 2·AC = {=10*k} cm.", "AC = √({b}² + {c}²) = {=5*k} cm ⇒ 2·AC = {=10*k} cm.")]),
      },
      { // k5 altıgende uç uca dört kenar vektörü (√3 = 1,7)
        vars: { a: { values: [10, 20, 30] } },
        answer: "1.7 * a",
        distractors: ["4 * a", "2 * a", "a", "1.4 * a"],
        figure: (v, f) => {
          const s = f.svg(340, 200), P = altigen(170, 100, 80);
          s.add(cokgen(f, P, ["A", "B", "C", "D", "E", "F"], [0, 1, 2, 3, 4], true), f.text(20, 22, FC(f, "kenar = ", "side = ", "Seite = ") + f.n(v.a) + " cm", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir kenarı {a} cm olan düzgün ABCDEF altıgeninde AB, BC, CD ve DE kenar vektörleri uç uca çiziliyor. AB + BC + CD + DE vektörünün büyüklüğü kaç cm'dir? (√3 = 1,7)",
          "In a regular hexagon ABCDEF with side {a} cm, the side vectors AB, BC, CD and DE are drawn head to tail. What is the magnitude of AB + BC + CD + DE, in cm? (√3 = 1.7)",
          "In einem regelmäßigen Sechseck ABCDEF mit {a} cm Seitenlänge werden AB, BC, CD und DE aneinandergereiht. Wie groß ist der Betrag von AB + BC + CD + DE, in cm? (√3 = 1,7)")),
        steps: X((w) => [
          w("Uç uca eklenen vektörlerin toplamı ilk vektörün başından son vektörün ucuna çizilen AE vektörüdür.", "Head-to-tail vectors add up to AE, from the first tail to the last head.", "Aneinandergereihte Vektoren ergeben AE, vom ersten Anfang zum letzten Ende."),
          w("AE, F köşesini atlayan köşegendir: |AE| = {a}·√3 = {=1.7*a} cm.", "AE is the short diagonal skipping F: |AE| = {a}·√3 = {=1.7*a} cm.", "AE ist die kurze Diagonale über F: |AE| = {a}·√3 = {=1.7*a} cm.")]),
      },
    ],
  });

  // ---------- Aile "vektor-dogrultu-sart" (9 | vektor | zor): bileşkenin istenen doğrultuda olması şartı ----------
  QB.add({
    id: "fiz9-vektor-dogrultu-sart-zor", subject: "fizik", topic: "vektor", grade: 9, level: 3,
    aile: "vektor-dogrultu-sart",
    unit: "N",
    scenarios: [
      { // k1 bileşke düşey
        vars: { F1: { values: [6, 9, 12, 15] } },
        answer: "4 * F1 / 3",
        distractors: ["5 * F1 / 3", "F1", "4 * F1 / 5", "3 * F1 / 4"],
        figure: (v, f) => {
          const s = f.svg(340, 190), ox = 170, oy = 140;
          s.add(f.dashed(ox, oy + 30, ox, 20), f.arrow(ox, oy, ox + 100, oy, "acc", 8), f.arrow(ox, oy, ox - 60, oy - 80, "acc", 8), f.dashed(ox - 60, oy, ox + 30, oy),
            f.text(ox + 104, oy - 10, "F₁ = " + f.n(v.F1) + " N", { a: "start", halo: true }), f.text(ox - 66, oy - 84, "F₂", { a: "end", cls: "b", halo: true }), f.text(ox - 30, oy - 8, "53°", { a: "end", cls: "mut" }),
            f.text(ox + 8, 26, FC(f, "bileşke bu doğrultuda", "resultant on this line", "Resultierende hier"), { a: "start", cls: "mut", halo: true }), f.dot(ox, oy, 4));
          return s;
        },
        text: X((w) => w("Bir cisme doğuya doğru {F1} N'luk F₁ kuvveti ve yatayla 53° açı yapacak biçimde kuzeybatıya doğru F₂ kuvveti etki ediyor. İki kuvvetin bileşkesi tam kuzeye yönelmiş olduğuna göre bileşkenin büyüklüğü kaç N'dur? (sin 53° = 0,8; cos 53° = 0,6)",
          "A force F₁ = {F1} N acts east on an object, and a force F₂ acts north-west at 53° to the horizontal. The resultant points due north. What is the magnitude of the resultant, in N? (sin 53° = 0.8; cos 53° = 0.6)",
          "Auf einen Körper wirken F₁ = {F1} N nach Osten und F₂ nach Nordwesten unter 53° zur Horizontalen. Die Resultierende zeigt genau nach Norden. Wie groß ist sie, in N? (sin 53° = 0,8; cos 53° = 0,6)")),
        steps: X((w) => [
          w("Bileşkenin yatay bileşeni sıfır olmalı: F₂·cos 53° = {F1} ⇒ F₂ = {F1}/0,6 = {=F1/0.6} N.", "The horizontal component must vanish: F₂·cos 53° = {F1} ⇒ F₂ = {F1}/0.6 = {=F1/0.6} N.", "Die Horizontalkomponente muss null sein: F₂·cos 53° = {F1} ⇒ F₂ = {F1}/0,6 = {=F1/0.6} N."),
          w("R = F₂·sin 53° = {=F1/0.6}·0,8 = {=4*F1/3} N.", "R = F₂·sin 53° = {=F1/0.6}·0.8 = {=4*F1/3} N.", "R = F₂·sin 53° = {=F1/0.6}·0,8 = {=4*F1/3} N.")]),
      },
      { // k2 iki kıyıdan halatla çekilen kayık, bileşke akış doğrultusunda
        vars: { F1: { values: [8, 16, 24, 32, 40] } },
        answer: "5 * F1 / 4",
        distractors: ["F1", "7 * F1 / 4", "3 * F1 / 4", "3 * F1 / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 200), ox = 90, oy = 100;
          s.add(f.rect(10, 20, 320, 160, "liq"), f.line(10, 20, 330, 20, "thick"), f.line(10, 180, 330, 180, "thick"), f.dashed(ox, oy, 320, oy),
            f.poly([[ox - 40, oy - 10], [ox, oy - 10], [ox + 14, oy], [ox, oy + 10], [ox - 40, oy + 10]], "obj"),
            f.arrow(ox + 14, oy, ox + 14 + 96, oy - 72, "acc", 8), f.arrow(ox + 14, oy, ox + 14 + 54, oy + 72, "acc", 8),
            f.text(ox + 116, oy - 74, "F₁ = " + f.n(v.F1) + " N", { a: "start", halo: true }), f.text(ox + 74, oy + 72, "F₂", { a: "start", cls: "b", halo: true }),
            f.text(ox + 56, oy - 8, "37°", { a: "start", cls: "mut", halo: true }), f.text(ox + 44, oy + 22, "53°", { a: "start", cls: "mut", halo: true }),
            f.text(320, oy - 8, FC(f, "bileşke", "resultant", "Resultierende"), { a: "end", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir kanalın ortasındaki kayık, iki kıyıdan halatlarla çekiliyor. F₁ = {F1} N'luk halat kanal doğrultusuyla 37°, F₂ halatı ise karşı tarafa doğru 53° açı yapıyor. Kayığa etki eden bileşke kuvvet kanal doğrultusunda olduğuna göre bileşkenin büyüklüğü kaç N'dur? (sin 37° = 0,6; cos 37° = 0,8)",
          "A boat in the middle of a canal is pulled by ropes from both banks. Rope F₁ = {F1} N makes 37° with the canal; rope F₂ makes 53° on the other side. The resultant force on the boat lies along the canal. What is its magnitude, in N? (sin 37° = 0.6; cos 37° = 0.8)",
          "Ein Boot in der Kanalmitte wird von beiden Ufern mit Seilen gezogen. Seil F₁ = {F1} N bildet 37° mit dem Kanal, Seil F₂ auf der anderen Seite 53°. Die Resultierende liegt in Kanalrichtung. Wie groß ist sie, in N? (sin 37° = 0,6; cos 37° = 0,8)")),
        steps: X((w) => [
          w("Kanala dik bileşenler birbirini götürmeli: {F1}·sin 37° = F₂·sin 53° ⇒ F₂ = {F1}·0,6/0,8 = {=0.75*F1} N.", "Components across the canal cancel: {F1}·sin 37° = F₂·sin 53° ⇒ F₂ = {F1}·0.6/0.8 = {=0.75*F1} N.", "Querkomponenten heben sich auf: {F1}·sin 37° = F₂·sin 53° ⇒ F₂ = {F1}·0,6/0,8 = {=0.75*F1} N."),
          w("R = {F1}·0,8 + {=0.75*F1}·0,6 = {=0.8*F1} + {=0.45*F1} = {=5*F1/4} N.", "R = {F1}·0.8 + {=0.75*F1}·0.6 = {=0.8*F1} + {=0.45*F1} = {=5*F1/4} N.", "R = {F1}·0,8 + {=0.75*F1}·0,6 = {=0.8*F1} + {=0.45*F1} = {=5*F1/4} N.")]),
      },
      { // k3 üç kuvvet, bileşke 45° (kuzeydoğu)
        vars: { a: { values: [20, 25, 30] }, F3: { values: [5, 10] }, F2: "a - 1.4 * F3" },
        answer: "a - 1.4 * F3",
        distractors: ["a - 0.6 * F3", "a - 0.8 * F3", "a + 0.8 * F3", "a - 2 * F3"],
        figure: (v, f) => {
          const s = f.svg(340, 190), ox = 160, oy = 130;
          s.add(f.dot(ox, oy, 4), f.arrow(ox, oy, ox + 110, oy, "acc", 8), f.arrow(ox, oy, ox, oy - 80, "acc", 8), f.arrow(ox, oy, ox - 48, oy - 64, "acc", 8), f.dashed(ox, oy, ox + 60, oy - 60),
            f.text(ox + 114, oy + 16, f.n(v.a) + " N", { a: "start", halo: true }), f.text(ox + 8, oy - 84, "F₂ = ?", { a: "start", cls: "b", halo: true }), f.text(ox - 52, oy - 68, f.n(v.F3) + " N", { a: "end", halo: true }),
            f.text(ox - 46, oy - 8, "53°", { a: "end", cls: "mut", halo: true }), f.text(ox + 64, oy - 64, "45°", { a: "start", cls: "mut", halo: true }), f.dashed(ox - 70, oy, ox, oy));
          return s;
        },
        text: X((w) => w("Bir halkaya doğuya {a} N'luk kuvvet, kuzeye F₂ kuvveti ve batı yönüyle 53° açı yapacak biçimde kuzeybatıya {F3} N'luk kuvvet etki ediyor. Üç kuvvetin bileşkesi tam kuzeydoğuya (doğuyla 45°) yöneldiğine göre F₂ kaç N'dur? (sin 53° = 0,8; cos 53° = 0,6)",
          "A ring is pulled by {a} N east, by F₂ north and by {F3} N north-west at 53° to the west direction. The resultant points exactly north-east (45° to east). What is F₂, in N? (sin 53° = 0.8; cos 53° = 0.6)",
          "Auf einen Ring wirken {a} N nach Osten, F₂ nach Norden und {F3} N nach Nordwesten unter 53° zur Westrichtung. Die Resultierende zeigt genau nach Nordosten (45° zu Osten). Wie groß ist F₂, in N? (sin 53° = 0,8; cos 53° = 0,6)")),
        steps: X((w) => [
          w("Bileşenler: Rx = {a} − {F3}·0,6 = {=a-0.6*F3} N; Ry = F₂ + {F3}·0,8.", "Components: Rx = {a} − {F3}·0.6 = {=a-0.6*F3} N; Ry = F₂ + {F3}·0.8.", "Komponenten: Rx = {a} − {F3}·0,6 = {=a-0.6*F3} N; Ry = F₂ + {F3}·0,8."),
          w("45° için Rx = Ry: F₂ = {=a-0.6*F3} − {=0.8*F3} = {=a-1.4*F3} N.", "For 45°, Rx = Ry: F₂ = {=a-0.6*F3} − {=0.8*F3} = {=a-1.4*F3} N.", "Für 45° gilt Rx = Ry: F₂ = {=a-0.6*F3} − {=0.8*F3} = {=a-1.4*F3} N.")]),
      },
      { // k4 bileşke F1'e dik (√3 = 1,7)
        vars: { F1: { values: [10, 20, 30, 40] } },
        answer: "1.7 * F1",
        distractors: ["2 * F1", "F1", "1.4 * F1", "0.85 * F1"],
        figure: (v, f) => {
          const s = f.svg(340, 190), ox = 200, oy = 150;
          s.add(f.dot(ox, oy, 4), f.arrow(ox, oy, ox + 60, oy, "acc", 8), f.arrow(ox, oy, ox - 60, oy - 104, "acc", 8), f.dashed(ox, oy, ox, oy - 110), f.dashed(ox - 60, oy, ox + 60, oy),
            f.text(ox + 64, oy + 16, "F₁ = " + f.n(v.F1) + " N", { a: "start", halo: true }), f.text(ox - 66, oy - 104, "F₂", { a: "end", cls: "b", halo: true }), f.text(ox + 6, oy - 116, "R ⊥ F₁", { a: "start", cls: "b", halo: true }),
            f.text(ox - 4, oy - 26, "120°", { a: "start", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Aralarındaki açı 120° olan F₁ = {F1} N ve F₂ kuvvetlerinin bileşkesi F₁ kuvvetine dik doğrultudadır. Bileşke kuvvetin büyüklüğü kaç N'dur? (sin 60° = √3/2; √3 = 1,7)",
          "Forces F₁ = {F1} N and F₂ make 120° with each other, and their resultant is perpendicular to F₁. What is the magnitude of the resultant, in N? (sin 60° = √3/2; √3 = 1.7)",
          "Die Kräfte F₁ = {F1} N und F₂ schließen 120° ein; ihre Resultierende steht senkrecht auf F₁. Wie groß ist die Resultierende, in N? (sin 60° = √3/2; √3 = 1,7)")),
        steps: X((w) => [
          w("F₂'nin F₁ doğrultusundaki bileşeni F₁'i götürmeli: F₂·cos 60° = {F1} ⇒ F₂ = {=2*F1} N.", "F₂'s component along F₁ must cancel F₁: F₂·cos 60° = {F1} ⇒ F₂ = {=2*F1} N.", "Die Komponente von F₂ längs F₁ hebt F₁ auf: F₂·cos 60° = {F1} ⇒ F₂ = {=2*F1} N."),
          w("R = F₂·sin 60° = {=2*F1}·√3/2 = {F1}·√3 = {=1.7*F1} N.", "R = F₂·sin 60° = {=2*F1}·√3/2 = {F1}·√3 = {=1.7*F1} N.", "R = F₂·sin 60° = {=2*F1}·√3/2 = {F1}·√3 = {=1.7*F1} N.")]),
      },
      { // k5 karşı kıyıya dik geçen motorlu tekne
        vars: { i: { values: [1, 2, 3, 4] }, v: "pick(i, 5, 10, 13, 15)", c: "pick(i, 3, 6, 5, 9)" },
        answer: "sqrt(v * v - c * c)", unit: "m/s",
        distractors: ["v - c", "v + c", "sqrt(v * v + c * c)", "v"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.rect(10, 30, 320, 140, "liq"), f.line(10, 30, 330, 30, "thick"), f.line(10, 170, 330, 170, "thick"), f.dashed(170, 170, 170, 30),
            f.arrow(170, 160, 110, 60, "acc", 8), f.arrow(250, 186, 310, 186, "ln", 7), f.dot(170, 160, 5), f.dot(170, 30, 4),
            f.text(104, 56, FC(f, "suya göre ", "rel. water ", "rel. Wasser ") + f.n(v.v) + " m/s", { a: "end", halo: true }), f.text(240, 186, FC(f, "akıntı ", "current ", "Strömung ") + f.n(v.c) + " m/s", { a: "end", cls: "mut", halo: true }),
            f.text(178, 20, FC(f, "hedef", "target", "Ziel"), { a: "start", cls: "mut" }));
          return s;
        },
        text: X((w) => w("Akıntı hızı {c} m/s olan bir nehirde suya göre {v} m/s hızla gidebilen bir motorlu tekne, karşı kıyıya akıntıya dik bir doğru boyunca geçmek için burnunu akıntıya karşı eğik tutuyor. Teknenin kıyıya göre hızının büyüklüğü kaç m/s olur?",
          "A motorboat that moves at {v} m/s relative to the water crosses a river with a current of {c} m/s, pointing its bow upstream at an angle so as to cross along a line perpendicular to the banks. What is the boat's speed relative to the bank, in m/s?",
          "Ein Motorboot mit {v} m/s relativ zum Wasser quert einen Fluss mit {c} m/s Strömung, den Bug schräg stromaufwärts gerichtet, um senkrecht zum Ufer hinüberzukommen. Wie groß ist seine Geschwindigkeit relativ zum Ufer, in m/s?")),
        steps: X((w) => [
          w("Kıyıya göre hız akıntıya dik olmalı; teknenin akıntıya karşı bileşeni {c} m/s'yi götürür.", "The velocity relative to the bank must be perpendicular to the current; the boat's upstream component cancels {c} m/s.", "Die Geschwindigkeit relativ zum Ufer steht senkrecht zur Strömung; die Gegenkomponente hebt {c} m/s auf."),
          w("v = √({v}² − {c}²) = √{=v*v-c*c} = {=sqrt(v*v-c*c)} m/s.", "v = √({v}² − {c}²) = √{=v*v-c*c} = {=sqrt(v*v-c*c)} m/s.", "v = √({v}² − {c}²) = √{=v*v-c*c} = {=sqrt(v*v-c*c)} m/s.")]),
      },
    ],
  });

  // ---------- Aile "vektor-hiz-degisim" (9 | vektor | zor): hız vektörünün değişimi |Δv| = |v₂ − v₁| ----------
  QB.add({
    id: "fiz9-vektor-hiz-degisim-zor", subject: "fizik", topic: "vektor", grade: 9, level: 3,
    aile: "vektor-hiz-degisim",
    unit: "m/s",
    scenarios: [
      { // k1 90° dönüş, sabit sürat
        vars: { v: { values: [10, 20, 30] } },
        answer: "1.4 * v",
        distractors: ["0", "2 * v", "v", "1.7 * v"],
        figure: (v, f) => {
          const s = f.svg(340, 190);
          s.add(f.rect(20, 110, 200, 50, "ghost"), f.rect(170, 20, 50, 140, "ghost"), f.arrow(40, 135, 120, 135, "acc", 8), f.arrow(195, 120, 195, 40, "acc", 8),
            f.text(80, 125, "v₁ = " + f.n(v.v) + " m/s", { halo: true }), f.text(228, 70, "v₂ = " + f.n(v.v) + " m/s", { a: "start", halo: true }), f.text(20, 182, FC(f, "üstten görünüş", "top view", "Draufsicht"), { a: "start", cls: "mut" }));
          return s;
        },
        text: X((w) => w("Doğuya {v} m/s hızla giden bir araba, süratini değiştirmeden bir kavşakta sola dönerek kuzeye {v} m/s hızla ilerlemeye başlıyor. Arabanın hız değişiminin büyüklüğü kaç m/s'dir? (√2 = 1,4)",
          "A car moving east at {v} m/s turns left at a junction without changing its speed and moves north at {v} m/s. What is the magnitude of its change in velocity, in m/s? (√2 = 1.4)",
          "Ein Auto fährt mit {v} m/s nach Osten, biegt ohne Tempoänderung links ab und fährt mit {v} m/s nach Norden. Wie groß ist der Betrag der Geschwindigkeitsänderung, in m/s? (√2 = 1,4)")),
        steps: X((w) => [
          w("Δv = v₂ − v₁ = v₂ + (−v₁); v₂ kuzeye, −v₁ batıya ve ikisi de {v} m/s.", "Δv = v₂ − v₁ = v₂ + (−v₁); v₂ points north, −v₁ west, both {v} m/s.", "Δv = v₂ − v₁ = v₂ + (−v₁); v₂ nach Norden, −v₁ nach Westen, beide {v} m/s."),
          w("|Δv| = {v}·√2 = {=1.4*v} m/s (sürat aynı kalsa da hız değişti).", "|Δv| = {v}·√2 = {=1.4*v} m/s (the speed stays, the velocity changes).", "|Δv| = {v}·√2 = {=1.4*v} m/s (Tempo gleich, Geschwindigkeit nicht).")]),
      },
      { // k2 duvara eğik çarpıp esnek sekme
        vars: { v: { values: [5, 10, 15, 20] } },
        answer: "1.2 * v",
        distractors: ["1.6 * v", "2 * v", "0", "0.6 * v"],
        figure: (v, f) => {
          const s = f.svg(340, 200), wx = 260, wy = 100;
          s.add(f.rect(wx, 20, 16, 170, "obj"), f.dashed(wx, wy, 140, wy), f.arrow(wx - 60, wy - 80, wx - 3, wy - 4, "acc", 8), f.arrow(wx - 3, wy + 4, wx - 60, wy + 80, "acc", 8),
            f.text(wx - 66, wy - 82, "v = " + f.n(v.v) + " m/s", { a: "end", halo: true }), f.text(wx - 66, wy + 90, "v = " + f.n(v.v) + " m/s", { a: "end", halo: true }),
            f.text(wx - 6, wy - 40, "37°", { a: "end", cls: "mut", halo: true }), f.text(wx - 6, wy + 46, "37°", { a: "end", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir top, duvar yüzeyiyle 37° açı yapacak biçimde {v} m/s hızla duvara çarpıyor ve aynı süratle, duvarla yine 37° açı yapacak biçimde sekiyor. Topun hız değişiminin büyüklüğü kaç m/s'dir? (sin 37° = 0,6; cos 37° = 0,8)",
          "A ball hits a wall at {v} m/s making 37° with the wall's surface and bounces off with the same speed, again at 37° to the wall. What is the magnitude of its change in velocity, in m/s? (sin 37° = 0.6; cos 37° = 0.8)",
          "Ein Ball trifft mit {v} m/s unter 37° zur Wandfläche auf und prallt mit gleichem Tempo wieder unter 37° ab. Wie groß ist der Betrag der Geschwindigkeitsänderung, in m/s? (sin 37° = 0,6; cos 37° = 0,8)")),
        steps: X((w) => [
          w("Duvara paralel bileşen ({v}·0,8) değişmez; duvara dik bileşen {v}·0,6 = {=0.6*v} m/s yön değiştirir.", "The component along the wall ({v}·0.8) is unchanged; the component into the wall, {v}·0.6 = {=0.6*v} m/s, reverses.", "Die Komponente längs der Wand ({v}·0,8) bleibt; die senkrechte, {v}·0,6 = {=0.6*v} m/s, kehrt sich um."),
          w("|Δv| = 2·{=0.6*v} = {=1.2*v} m/s.", "|Δv| = 2·{=0.6*v} = {=1.2*v} m/s.", "|Δv| = 2·{=0.6*v} = {=1.2*v} m/s.")]),
      },
      { // k3 çembersel harekette üçte bir tur (√3 = 1,7)
        vars: { v: { values: [10, 20, 30, 40] } },
        answer: "1.7 * v",
        distractors: ["v", "2 * v", "1.4 * v", "0"],
        figure: (v, f) => {
          const s = f.svg(340, 200), cx = 170, cy = 105, R = 75;
          const K = [cx + R, cy], L = [cx + R * Math.cos(2 * Math.PI / 3), cy - R * Math.sin(2 * Math.PI / 3)];
          s.add(f.circle(cx, cy, R, "ghost"), f.dot(cx, cy, 3), f.dot(K[0], K[1], 5), f.dot(L[0], L[1], 5), f.dashed(cx, cy, K[0], K[1]), f.dashed(cx, cy, L[0], L[1]),
            f.arrow(K[0], K[1], K[0], K[1] - 60, "acc", 8), f.arrow(L[0], L[1], L[0] - 52, L[1] + 30, "acc", 8),
            f.text(K[0] + 8, K[1] + 4, "K", { a: "start", cls: "b", halo: true }), f.text(L[0] + 4, L[1] - 10, "L", { a: "start", cls: "b", halo: true }),
            f.text(cx + 14, cy - 8, "120°", { a: "start", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Düzgün çembersel hareket yapan bir cisim {v} m/s süratle K noktasından geçip çemberin üçte birini dolaşarak L noktasına geliyor. K ile L arasında cismin hız değişiminin büyüklüğü kaç m/s'dir? (√3 = 1,7)",
          "An object in uniform circular motion passes point K at {v} m/s and travels one third of the circle to point L. What is the magnitude of its change in velocity between K and L, in m/s? (√3 = 1.7)",
          "Ein Körper in gleichförmiger Kreisbewegung passiert K mit {v} m/s und legt ein Drittel des Kreises bis L zurück. Wie groß ist der Betrag der Geschwindigkeitsänderung zwischen K und L, in m/s? (√3 = 1,7)")),
        steps: X((w) => [
          w("Hız vektörleri teğettir; üçte bir turda aralarındaki açı 120° olur.", "The velocities are tangent; after a third of a turn they are 120° apart.", "Die Geschwindigkeiten sind tangential; nach einem Drittel Umlauf 120° auseinander."),
          w("Eşit büyüklüklü iki vektörün farkı: |Δv| = 2·{v}·sin 60° = {v}·√3 = {=1.7*v} m/s.", "Difference of two equal vectors: |Δv| = 2·{v}·sin 60° = {v}·√3 = {=1.7*v} m/s.", "Differenz zweier gleich großer Vektoren: |Δv| = 2·{v}·sin 60° = {v}·√3 = {=1.7*v} m/s.")]),
      },
      { // k4 doğudan kuzeye, farklı süratler
        vars: { k: { values: [2, 3, 4, 5] }, v1: "3 * k", v2: "4 * k" },
        answer: "5 * k",
        distractors: ["v2 - v1", "v1 + v2", "4 * k", "7 * k"],
        figure: (v, f) => {
          const s = f.svg(340, 190), ox = 90, oy = 150;
          s.add(f.arrow(ox, oy, ox + 90, oy, "acc", 8), f.arrow(ox + 160, oy, ox + 160, oy - 120, "acc", 8), f.dot(ox, oy, 4), f.dot(ox + 160, oy, 4),
            f.text(ox + 45, oy + 18, FC(f, "önce ", "before ", "vorher ") + f.n(v.v1) + " m/s", { halo: true }), f.text(ox + 168, oy - 60, FC(f, "sonra ", "after ", "nachher ") + f.n(v.v2) + " m/s", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir buz hokeyi diski doğuya {v1} m/s hızla kayarken sopayla vurulunca kuzeye {v2} m/s hızla gitmeye başlıyor. Diskin hız değişiminin büyüklüğü kaç m/s'dir?",
          "An ice hockey puck slides east at {v1} m/s; after a hit with a stick it moves north at {v2} m/s. What is the magnitude of its change in velocity, in m/s?",
          "Ein Eishockeypuck gleitet mit {v1} m/s nach Osten; nach einem Schlag bewegt er sich mit {v2} m/s nach Norden. Wie groß ist der Betrag der Geschwindigkeitsänderung, in m/s?")),
        steps: X((w) => [
          w("Δv = v₂ + (−v₁): kuzeye {v2} m/s ile batıya {v1} m/s birbirine diktir.", "Δv = v₂ + (−v₁): {v2} m/s north and {v1} m/s west are perpendicular.", "Δv = v₂ + (−v₁): {v2} m/s nach Norden und {v1} m/s nach Westen stehen senkrecht."),
          w("|Δv| = √({v1}² + {v2}²) = {=5*k} m/s.", "|Δv| = √({v1}² + {v2}²) = {=5*k} m/s.", "|Δv| = √({v1}² + {v2}²) = {=5*k} m/s.")]),
      },
      { // k5 60° dönüşte ortalama ivme
        vars: { v: { values: [120, 150, 180, 240] }, t: { values: [10, 15, 20, 30] } },
        where: [E1("v / t")],
        answer: "v / t", unit: "m/s²", decimals: 1,
        distractors: ["2 * v / t", "1.7 * v / t", "v / (2 * t)", "0"],
        figure: (v, f) => {
          const s = f.svg(340, 190), ox = 110, oy = 150;
          s.add(f.arrow(ox, oy, ox + 110, oy, "acc", 8), f.arrow(ox, oy, ox + 55, oy - 95, "acc", 8), f.dot(ox, oy, 4), f.dashed(ox + 110, oy, ox + 55, oy - 95),
            f.text(ox + 114, oy + 16, "v₁ = " + f.n(v.v) + " m/s", { a: "start", halo: true }), f.text(ox + 60, oy - 100, "v₂ = " + f.n(v.v) + " m/s", { a: "start", halo: true }),
            f.text(ox + 26, oy - 10, "60°", { a: "start", cls: "mut", halo: true }), f.text(ox + 92, oy - 52, "Δv", { a: "start", cls: "b", halo: true }), f.text(20, 26, "Δt = " + f.n(v.t) + " s", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir uçak {v} m/s süratini koruyarak {t} s içinde yönünü 60° değiştiriyor. Bu sürede uçağın ortalama ivmesinin büyüklüğü kaç m/s²'dir?",
          "A plane keeps its speed of {v} m/s and changes direction by 60° in {t} s. What is the magnitude of its average acceleration during this time, in m/s²?",
          "Ein Flugzeug behält sein Tempo von {v} m/s und ändert in {t} s seine Richtung um 60°. Wie groß ist der Betrag seiner mittleren Beschleunigung in dieser Zeit, in m/s²?")),
        steps: X((w) => [
          w("Eşit büyüklüklü v₁, v₂ ve Δv eşkenar üçgen oluşturur: |Δv| = {v} m/s.", "Equal v₁, v₂ and Δv form an equilateral triangle: |Δv| = {v} m/s.", "Gleich große v₁, v₂ und Δv bilden ein gleichseitiges Dreieck: |Δv| = {v} m/s."),
          w("a (ort.) = |Δv| / Δt = {v} / {t} = {=v/t:1} m/s².", "a (avg) = |Δv| / Δt = {v} / {t} = {=v/t:1} m/s².", "a (mittel) = |Δv| / Δt = {v} / {t} = {=v/t:1} m/s².")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
