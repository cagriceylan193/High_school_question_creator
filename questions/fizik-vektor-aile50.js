// FİZİK · vektörler (11. sınıf) — K14 aile-50 (#108).
//   olcekli-cizim (kolay) : vektörlerin ölçekli çizimi; bileşke vektörün çizimdeki boyu (cm) ya da çizimden gerçek büyüklük
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile50.js) yeniden hesaplar.
(function () {
  "use strict";

  // ================= fiz11-vektor-olcekli-cizim-kolay =================
  // Şekillerde oklar ölçeklidir (P px / cm); bileşke ok ya çizilmez ya da "?" ile kesikli gösterilir.
  {
    const { X, FC } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const lg = (f, x, y, s, a = "start", cls = "mut") => f.text(x, y, s, { a, cls, halo: true });
    const olcek = (f, s, x, y, birim, a = "start") => s.add(lg(f, x, y, FC(f, "ölçek: 1 cm = ", "scale: 1 cm = ", "Maßstab: 1 cm = ") + f.$("s") + " " + birim, a));
    const kuzey = (f, x, y) => f.arrow(x, y + 18, x, y - 6, "ln", 7) + lg(f, x, y - 16, FC(f, "K", "N", "N"), "middle", "b"); // kuzey yönü
    const fig = (kind) => (v, f) => {
      if (kind === "sandik") { // sandığa dik iki kuvvet: F₁ doğu, F₂ kuzey
        const P = Math.min(20, 170 * v.s / Math.max(v.F1, v.F2)), a = P * v.F1 / v.s, b = P * v.F2 / v.s, x0 = 110, y0 = 30 + b + 14, s = f.svg(340, y0 + 34);
        s.add(f.box(x0 - 14, y0 - 14, 28, 28, ""), f.arrow(x0 + 14, y0, x0 + 14 + a, y0, "acc", 8), f.arrow(x0, y0 - 14, x0, y0 - 14 - b, "acc", 8));
        s.add(lg(f, x0 + 14 + a / 2, y0 + 16, "F₁ = " + f.$("F1") + " N", "middle", "b"), lg(f, x0 - 10, y0 - 14 - b / 2, "F₂ = " + f.$("F2") + " N", "end", "b"));
        s.add(kuzey(f, 310, 40)); olcek(f, s, 14, 16, "N");
        return s;
      }
      if (kind === "harita") { // yürüyüş: önce doğu a km, sonra güney b km (uç uca)
        const P = Math.min(18, 200 * v.s / Math.max(v.a, v.b)), a = P * v.a / v.s, b = P * v.b / v.s, x0 = 40, y0 = 34, s = f.svg(340, y0 + b + 40);
        s.add(f.dot(x0, y0, 3.5), f.arrow(x0, y0, x0 + a, y0, "acc", 8), f.arrow(x0 + a, y0, x0 + a, y0 + b, "acc", 8), lg(f, x0 + a / 2, y0 - 12, f.$("a") + " km", "middle", "b"), lg(f, x0 + a + 10, y0 + b / 2, f.$("b") + " km", "start", "b"));
        s.add(f.dashed(x0, y0, x0 + a, y0 + b), f.dot(x0 + a, y0 + b, 3.5), lg(f, x0 - 6, y0 - 12, "A", "end", "b"), lg(f, x0 + a + 10, y0 + b + 8, "B", "start", "b"));
        s.add(lg(f, x0 + a / 2 - 10, y0 + b / 2 + 10, "?", "end", "b"), kuzey(f, 316, 40)); olcek(f, s, 326, y0 + b + 26, "km", "end");
        return s;
      }
      if (kind === "halat") { // halat çekme: düğüm noktasına zıt yönlü iki kuvvet
        const P = Math.min(20, 270 * v.s / (v.F1 + v.F2)), a = P * v.F1 / v.s, b = P * v.F2 / v.s, x0 = 30 + a, y0 = 60, s = f.svg(340, 116);
        s.add(f.line(x0 - a - 14, y0, x0 + b + 14, y0, "thin"), f.dot(x0, y0, 5), lg(f, x0, y0 + 16, FC(f, "düğüm", "knot", "Knoten"), "middle"));
        s.add(f.arrow(x0, y0 - 14, x0 - a, y0 - 14, "acc", 8), f.arrow(x0, y0 - 14, x0 + b, y0 - 14, "acc", 8));
        s.add(lg(f, x0 - a / 2, y0 - 28, "F₁ = " + f.$("F1") + " N", "middle", "b"), lg(f, x0 + b / 2, y0 - 28, "F₂ = " + f.$("F2") + " N", "middle", "b"));
        olcek(f, s, 14, 104, "N");
        return s;
      }
      if (kind === "halka") { // halkaya aralarında 120° olan eşit iki kuvvet
        const P = Math.min(20, 110 * v.s / v.F), L = P * v.F / v.s, x0 = 170, y0 = 34 + L * 0.5 + 6, s = f.svg(340, y0 + 40), c = Math.cos(Math.PI / 6), sn = 0.5;
        s.add(f.circle(x0, y0, 6, "obj"), f.arrow(x0 - 6 * c, y0 - 6 * sn, x0 - (6 + L) * c, y0 - (6 + L) * sn, "acc", 8), f.arrow(x0 + 6 * c, y0 - 6 * sn, x0 + (6 + L) * c, y0 - (6 + L) * sn, "acc", 8));
        s.add(f.path(`M ${(x0 - 26 * c).toFixed(1)} ${(y0 - 26 * sn).toFixed(1)} A 26 26 0 0 1 ${(x0 + 26 * c).toFixed(1)} ${(y0 - 26 * sn).toFixed(1)}`, "thin"), lg(f, x0, y0 - 38, "120°", "middle"));
        s.add(lg(f, x0 - (6 + L) * c - 4, y0 - (6 + L) * sn + 14, "F = " + f.$("F") + " N", "end", "b"), lg(f, x0 + (6 + L) * c + 4, y0 - (6 + L) * sn + 14, "F = " + f.$("F") + " N", "start", "b"));
        olcek(f, s, 14, y0 + 26, "N");
        return s;
      }
      // ucak: havaya göre hız kuzey (v₁), bileşke (yere göre) çizimde L cm; rüzgâr hızı (doğu) bilinmiyor
      const P = Math.min(30, 150 * v.s / v.v1), h = P * v.v1 / v.s, w = P * v.v2 / v.s, x0 = 120, y0 = 30 + h + 10, s = f.svg(340, y0 + 34);
      s.add(f.dot(x0, y0, 3.5), f.arrow(x0, y0, x0, y0 - h, "acc", 8), lg(f, x0 - 10, y0 - h / 2, "v₁ = " + f.$("v1") + " km/h", "end", "b"), f.arrow(x0, y0, x0 + w, y0 - h, "acc", 8));
      s.add(f.dashed(x0, y0 - h, x0 + w, y0 - h), lg(f, x0 + w / 2, y0 - h - 14, FC(f, "rüzgâr: ?", "wind: ?", "Wind: ?"), "middle", "b"));
      s.add(lg(f, x0 + w / 2 + 14, y0 - h / 2 + 8, FC(f, "çizimde ", "drawn ", "gezeichnet ") + f.$("L") + " cm", "start", "b"), kuzey(f, 316, 40)); olcek(f, s, 326, y0 + 22, "km/h", "end");
      return s;
    };
    QB.add({
      id: "fiz11-vektor-olcekli-cizim-kolay", subject: "fizik", topic: "vektor", grade: 11, level: 1,
      aile: "vektor-olcekli-cizim", outcome: "FİZ.9.2.4", celdiriciIsaret: true,
      unit: "cm",
      scenarios: [
        { // k1 sandığa dik iki kuvvet: bileşke okun boyu
          vars: { c: { values: [1, 2, 3, 4, 5] }, F1: "pick(c, 60, 90, 120, 50, 80)", F2: "pick(c, 80, 120, 90, 120, 60)", s: { values: [10, 20] }, R: "sqrt(F1^2 + F2^2)", L: "R / s" },
          where: [ex("L", 1)],
          answer: "L", decimals: 1, unit: "cm",
          distractors: ["(F1 + F2) / s", "R", "abs(F2 - F1) / s", "2 * R / s"],
          figure: fig("sandik"),
          text: X((w) => w("Düz zemindeki bir sandığa yatay düzlemde doğu yönünde F₁ = {F1} N, kuzey yönünde F₂ = {F2} N büyüklüğünde iki kuvvet uygulanıyor. Bir öğrenci bu kuvvetleri 1 cm = {s} N ölçeğiyle defterine çiziyor. Bileşke kuvveti gösteren ok kaç cm uzunlukta çizilmelidir?",
            "Two horizontal forces act on a crate on level ground: F₁ = {F1} N towards the east and F₂ = {F2} N towards the north. A student draws these forces in a notebook using the scale 1 cm = {s} N. How long, in cm, must the arrow representing the resultant force be drawn?",
            "Auf eine Kiste auf ebenem Boden wirken in der Waagerechten zwei Kräfte: F₁ = {F1} N nach Osten und F₂ = {F2} N nach Norden. Eine Schülerin zeichnet die Kräfte im Maßstab 1 cm = {s} N in ihr Heft. Wie lang, in cm, muss der Pfeil der resultierenden Kraft gezeichnet werden?")),
          steps: X((w) => [
            w("Kuvvetler birbirine dik: R = √(F₁² + F₂²) = √({F1}² + {F2}²) = {=R} N.",
              "The forces are perpendicular: R = √(F₁² + F₂²) = √({F1}² + {F2}²) = {=R} N.",
              "Die Kräfte stehen senkrecht: R = √(F₁² + F₂²) = √({F1}² + {F2}²) = {=R} N."),
            w("Çizimdeki boy: {=R} N ÷ {s} N/cm = {=L:1} cm.",
              "Length in the drawing: {=R} N ÷ {s} N/cm = {=L:1} cm.",
              "Länge in der Zeichnung: {=R} N ÷ {s} N/cm = {=L:1} cm.")]),
        },
        { // k2 harita: uç uca iki yer değiştirme, sonuç vektörünün haritadaki boyu
          vars: { c: { values: [1, 2, 3, 4, 5] }, a: "pick(c, 3, 6, 5, 9, 8)", b: "pick(c, 4, 8, 12, 12, 15)", s: { values: [0.5, 1, 2] }, D: "sqrt(a^2 + b^2)", L: "D / s" },
          where: [ex("L", 1), "L <= 18", "L >= 2.5"],
          answer: "L", decimals: 1, unit: "cm",
          distractors: ["(a + b) / s", "D", "abs(b - a) / s", "D * s"],
          figure: fig("harita"),
          text: X((w) => w("Bir doğa yürüyüşçüsü A noktasından önce doğuya doğru {a} km, sonra güneye doğru {b} km yürüyerek B noktasına varıyor. Rotası 1 cm = {s} km ölçekli bir haritaya çiziliyor. Yürüyüşçünün A'dan B'ye yer değiştirme vektörü haritada kaç cm uzunluğunda olur?",
            "A hiker walks from point A first {a} km towards the east and then {b} km towards the south, arriving at point B. The route is drawn on a map with the scale 1 cm = {s} km. How long, in cm, is the hiker's displacement vector from A to B on the map?",
            "Eine Wanderin geht vom Punkt A zuerst {a} km nach Osten und dann {b} km nach Süden und erreicht den Punkt B. Ihre Route wird auf einer Karte im Maßstab 1 cm = {s} km eingezeichnet. Wie lang, in cm, ist ihr Verschiebungsvektor von A nach B auf der Karte?")),
          steps: X((w) => [
            w("Doğu ve güney yer değiştirmeleri birbirine dik; uç uca eklenince AB = √({a}² + {b}²) = {=D} km.",
              "The east and south displacements are perpendicular; placed head to tail, AB = √({a}² + {b}²) = {=D} km.",
              "Die Verschiebungen nach Osten und Süden stehen senkrecht; aneinandergehängt gilt AB = √({a}² + {b}²) = {=D} km."),
            w("Haritada: {=D} km ÷ {s} km/cm = {=L:1} cm.",
              "On the map: {=D} km ÷ {s} km/cm = {=L:1} cm.",
              "Auf der Karte: {=D} km ÷ {s} km/cm = {=L:1} cm.")]),
        },
        { // k3 halat çekme: zıt yönlü kuvvetlerin bileşkesi
          vars: { F1: { values: [300, 350, 400, 450] }, F2: { values: [500, 550, 600, 650] }, s: { values: [50, 100] }, L: "(F2 - F1) / s" },
          where: [ex("L", 1), "L >= 1", "abs(F2 / s - L) > 0.2"],
          answer: "L", decimals: 1, unit: "cm",
          distractors: ["(F1 + F2) / s", "F2 - F1", "F2 / s", "(F2 - F1) / (2 * s)"],
          figure: fig("halat"),
          text: X((w) => w("Halat çekme yarışında halatın ortasındaki düğüme batıdaki takım F₁ = {F1} N, doğudaki takım F₂ = {F2} N büyüklüğünde yatay kuvvet uyguluyor. Düğüme etki eden bileşke kuvvet 1 cm = {s} N ölçeğiyle çizilirse ok kaç cm uzunlukta olur?",
            "In a tug-of-war, the team on the west pulls the knot at the middle of the rope with a horizontal force F₁ = {F1} N and the team on the east with F₂ = {F2} N. If the resultant force on the knot is drawn with the scale 1 cm = {s} N, how long, in cm, is the arrow?",
            "Beim Tauziehen zieht die westliche Mannschaft am Knoten in der Seilmitte mit der waagerechten Kraft F₁ = {F1} N, die östliche mit F₂ = {F2} N. Wie lang, in cm, ist der Pfeil der resultierenden Kraft auf den Knoten im Maßstab 1 cm = {s} N?")),
          steps: X((w) => [
            w("Kuvvetler aynı doğrultuda, zıt yönde: R = F₂ − F₁ = {F2} − {F1} = {=F2-F1} N (doğuya).",
              "The forces are along the same line in opposite directions: R = F₂ − F₁ = {F2} − {F1} = {=F2-F1} N (east).",
              "Die Kräfte liegen auf einer Geraden und sind entgegengesetzt: R = F₂ − F₁ = {F2} − {F1} = {=F2-F1} N (nach Osten)."),
            w("Çizimdeki boy: {=F2-F1} ÷ {s} = {=L:1} cm.",
              "Length in the drawing: {=F2-F1} ÷ {s} = {=L:1} cm.",
              "Länge in der Zeichnung: {=F2-F1} ÷ {s} = {=L:1} cm.")]),
        },
        { // k4 halkaya aralarında 120° olan eşit iki kuvvet
          vars: { F: { values: [40, 60, 80, 100, 120] }, s: { values: [10, 20] }, L: "F / s" },
          where: [ex("L", 1), "L >= 2"],
          answer: "L", decimals: 1, unit: "cm",
          distractors: ["2 * F / s", "1.73 * F / s", "F / (2 * s)", "F"],
          figure: fig("halka"),
          text: X((w) => w("Bir duvar halkasına bağlı iki ip, halkayı aralarındaki açı 120° olacak biçimde eşit büyüklükte F = {F} N'luk kuvvetlerle çekiyor. Halkaya etki eden bileşke kuvvet 1 cm = {s} N ölçeğiyle çizilirse ok kaç cm uzunlukta olur?",
            "Two ropes tied to a ring pull on it with forces of equal magnitude F = {F} N, the angle between them being 120°. If the resultant force on the ring is drawn with the scale 1 cm = {s} N, how long, in cm, is the arrow?",
            "Zwei an einem Ring befestigte Seile ziehen mit gleich großen Kräften F = {F} N, die einen Winkel von 120° einschließen. Wie lang, in cm, ist der Pfeil der resultierenden Kraft auf den Ring im Maßstab 1 cm = {s} N?")),
          steps: X((w) => [
            w("Eşit iki vektörün bileşkesi açıortay doğrultusundadır; 120° için paralelkenar iki eşkenar üçgene ayrılır: R = F = {F} N.",
              "The resultant of two equal vectors lies along the angle bisector; for 120° the parallelogram splits into two equilateral triangles: R = F = {F} N.",
              "Die Resultierende zweier gleicher Vektoren liegt auf der Winkelhalbierenden; bei 120° zerfällt das Parallelogramm in zwei gleichseitige Dreiecke: R = F = {F} N."),
            w("Çizimdeki boy: {F} ÷ {s} = {=L:1} cm.",
              "Length in the drawing: {F} ÷ {s} = {=L:1} cm.",
              "Länge in der Zeichnung: {F} ÷ {s} = {=L:1} cm.")]),
        },
        { // k5 ters: uçağın yere göre hızı çizimde L cm; havaya göre hız kuzey → rüzgâr hızı (doğu)
          vars: { c: { values: [1, 2, 3, 4] }, v1: "pick(c, 240, 120, 144, 180)", v2: "pick(c, 70, 35, 60, 75)", s: "pick(c, 50, 25, 12, 15)", L: "sqrt(v1^2 + v2^2) / s" },
          where: [ex("L", 1)],
          answer: "v2", decimals: 0, unit: "km/h",
          distractors: ["L * s - v1", "L * s", "sqrt(L^2 - (v1 / s)^2)", "L * s + v1"],
          figure: fig("ucak"),
          text: X((w) => w("Küçük bir uçağın havaya göre hızı kuzey yönünde v₁ = {v1} km/h'tir; doğuya doğru esen rüzgâr uçağı sürüklüyor. Bir öğrenci uçağın yere göre hız vektörünü 1 cm = {s} km/h ölçeğiyle çiziyor ve okun boyunu {L} cm ölçüyor. Rüzgârın yere göre hızı kaç km/h'tir?",
            "The velocity of a small aircraft relative to the air is v₁ = {v1} km/h towards the north; a wind blowing towards the east carries it sideways. A student draws the aircraft's velocity relative to the ground with the scale 1 cm = {s} km/h and measures the arrow as {L} cm long. What is the speed of the wind relative to the ground, in km/h?",
            "Die Geschwindigkeit eines Kleinflugzeugs relativ zur Luft beträgt v₁ = {v1} km/h nach Norden; ein nach Osten wehender Wind treibt es seitlich ab. Ein Schüler zeichnet die Geschwindigkeit des Flugzeugs relativ zum Boden im Maßstab 1 cm = {s} km/h und misst die Pfeillänge {L} cm. Wie groß ist die Windgeschwindigkeit relativ zum Boden, in km/h?")),
          steps: X((w) => [
            w("Yere göre hızın gerçek büyüklüğü: v = {L} cm · {s} km/h/cm = {=L*s} km/h. Bu hız, v₁ (kuzey) ile rüzgâr hızının (doğu) bileşkesidir.",
              "Actual magnitude of the velocity relative to the ground: v = {L} cm · {s} km/h per cm = {=L*s} km/h. It is the resultant of v₁ (north) and the wind velocity (east).",
              "Tatsächlicher Betrag der Geschwindigkeit relativ zum Boden: v = {L} cm · {s} km/h pro cm = {=L*s} km/h. Sie ist die Resultierende aus v₁ (Norden) und der Windgeschwindigkeit (Osten)."),
            w("Dik bileşenler: v<sub>r</sub> = √(v² − v₁²) = √({=L*s}² − {v1}²) = {=v2} km/h.",
              "Perpendicular components: v<sub>w</sub> = √(v² − v₁²) = √({=L*s}² − {v1}²) = {=v2} km/h.",
              "Senkrechte Komponenten: v<sub>W</sub> = √(v² − v₁²) = √({=L*s}² − {v1}²) = {=v2} km/h.")]),
        },
      ],
    });
  }
})();
