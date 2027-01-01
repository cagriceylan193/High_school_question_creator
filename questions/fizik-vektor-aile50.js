// FİZİK · vektörler (11. sınıf) — K14 aile-50 (#108).
//   olcekli-cizim (kolay) : vektörlerin ölçekli çizimi; bileşke vektörün çizimdeki boyu (cm) ya da çizimden gerçek büyüklük
//   yonlu-bileske (zor)   : bileşkenin/varış noktasının doğrultusu verili; dik bileşen dengesinden bilinmeyen, sonra bileşke (ya da ortalama hız)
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

  // ================= fiz11-vektor-yonlu-bileske-zor =================
  // Bileşkenin (ya da varılan noktanın) doğrultusu verilmiştir. 1. adım: dik bileşenlerin dengesinden bilinmeyen vektör;
  // 2. adım: kalan bileşenlerin toplamı (gerekirse Pisagor) ya da süreye bölme. sin37 = cos53 = 0,6; cos37 = sin53 = 0,8.
  {
    const { X, FC } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const lg = (f, x, y, s, a = "start", cls = "mut") => f.text(x, y, s, { a, cls, halo: true });
    const kuzey = (f, x, y) => f.arrow(x, y + 18, x, y - 6, "ln", 7) + lg(f, x, y - 16, FC(f, "K", "N", "N"), "middle", "b");
    const aci = (f, cx, cy, R, a1, a2) => { // küçük açı yayı (derece; 0 doğu, saat yönünün tersi)
      const p = (a) => [cx + R * Math.cos(a * Math.PI / 180), cy - R * Math.sin(a * Math.PI / 180)], [x1, y1] = p(a1), [x2, y2] = p(a2);
      return f.path(`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 ${a2 > a1 ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}`, "thin");
    };
    const yon = (x, y, L, deg) => [x + L * Math.cos(deg * Math.PI / 180), y - L * Math.sin(deg * Math.PI / 180)];
    const fig = (kind) => (v, f) => {
      if (kind === "kanal") { // üstten görünüş: kanal, mavna, iki kıyıdan iki halat
        const s = f.svg(340, 196), yu = 40, ya = 156, xm = 150, ym = 98, x0 = xm + 30;
        const [x1, y1] = [x0 + (ym - yu) / Math.tan(37 * Math.PI / 180), yu], [x2, y2] = [x0 + (ya - ym) / Math.tan(53 * Math.PI / 180), ya];
        s.add(f.line(14, yu, 326, yu), f.line(14, ya, 326, ya), lg(f, 18, yu - 12, FC(f, "kıyı", "bank", "Ufer")), lg(f, 18, ya + 14, FC(f, "kıyı", "bank", "Ufer")));
        s.add(f.rect(xm - 30, ym - 12, 60, 24, "obj", 6), f.dashed(x0, ym, 320, ym), f.line(x0, ym, x1, y1), f.line(x0, ym, x2, y2), f.dot(x1, y1, 4), f.dot(x2, y2, 4));
        s.add(aci(f, x0, ym, 34, 0, 37), aci(f, x0, ym, 26, 0, -53), lg(f, x0 + 42, ym - 13, "37°"), lg(f, x0 + 30, ym + 20, "53°"));
        s.add(lg(f, x1 + 8, y1 + 14, "T₁ = " + f.$("T") + " N", "start", "b"), lg(f, x2 + 10, y2 - 12, "T₂", "start", "b"), lg(f, 320, ym - 12, FC(f, "bileşke ?", "resultant ?", "Resultierende ?"), "end", "b"));
        return s;
      }
      if (kind === "yuruyus") { // A'dan 37° kuzeydoğu a, sonra kuzey b, sonra batıya A'nın tam kuzeyine
        const k = 150 / (0.8 * v.a + v.b), xA = 100, yA = 182, [x1, y1] = yon(xA, yA, k * v.a, 53), y2 = y1 - k * v.b, s = f.svg(340, 204);
        s.add(f.dot(xA, yA, 3.5), f.arrow(xA, yA, x1, y1, "acc", 8), f.arrow(x1, y1, x1, y2, "acc", 8), f.arrow(x1, y2, xA + 3, y2, "acc", 8), f.dot(xA, y2, 3.5));
        s.add(f.dashed(xA, yA, xA, y2 + 4), aci(f, xA, yA, 30, 90, 53), yA - y1 < 52 ? lg(f, xA + 5, y1 - 12, "37°") : lg(f, xA + 10, yA - 40, "37°"), lg(f, xA - 8, yA + 4, "A", "end", "b"), lg(f, xA - 8, y2, "B", "end", "b"));
        s.add(lg(f, (xA + x1) / 2 + 10, (yA + y1) / 2 + 8, f.$("a") + " m", "start", "b"), lg(f, x1 + 10, (y1 + y2) / 2, f.$("b") + " m", "start", "b"));
        s.add(lg(f, xA - 10, (yA + y2) / 2, "AB = ?", "end", "b"), kuzey(f, 310, 40));
        return s;
      }
      if (kind === "rulo") { // üstten görünüş: çim rulosu, üç ip
        const s = f.svg(340, 196), xc = 170, yc = 92, L = 74, [x2, y2] = yon(xc, yc, L + 14, 127);
        s.add(f.rect(xc - 14, yc - 14, 28, 28, "obj", 8), f.arrow(xc + 14, yc, xc + 14 + L, yc, "acc", 8), f.arrow(xc - 8, yc - 11, x2, y2, "acc", 8), f.arrow(xc, yc + 14, xc, yc + 14 + 0.8 * L * 0.8, "acc", 8));
        s.add(f.dashed(xc - 16, yc, xc - 90, yc), aci(f, xc, yc, 40, 180, 127), lg(f, xc - 50, yc - 18, "53°", "end"));
        s.add(lg(f, xc + 14 + L / 2, yc - 14, "F₁ = " + f.$("F1") + " N", "middle", "b"), lg(f, x2 + 6, y2 - 6, "F₂ = " + f.$("F2") + " N", "start", "b"), lg(f, xc + 10, yc + 50, "F₃", "start", "b"));
        s.add(kuzey(f, 310, 40), lg(f, 14, 182, FC(f, "bileşke: doğu–batı doğrultusunda", "resultant: along east–west", "Resultierende: in Ost-West-Richtung")));
        return s;
      }
      if (kind === "yelken") { // iki kol: 37° kuzeydoğu, sonra 37° kuzeybatı (eşit uzunluk)
        const k = 120 / (1.6 * v.a), xA = 170, yA = 176, [x1, y1] = yon(xA, yA, k * v.a, 53), [x2, y2] = yon(x1, y1, k * v.a, 127), s = f.svg(340, 196);
        s.add(f.dot(xA, yA, 3.5), f.arrow(xA, yA, x1, y1, "acc", 8), f.arrow(x1, y1, x2, y2, "acc", 8), f.dot(x2, y2, 3.5), f.dashed(xA, yA, xA, y2 + 4), f.dashed(x1, y1, x1, y1 - 58));
        s.add(aci(f, xA, yA, 30, 90, 53), lg(f, xA + 10, yA - 42, "37°"), aci(f, x1, y1, 30, 90, 127), lg(f, x1 - 16, y1 - 48, "37°", "middle"));
        s.add(lg(f, (xA + x1) / 2 + 10, (yA + y1) / 2 + 6, "a = " + f.$("a") + " km", "start", "b"), lg(f, x1 + 10, (y1 + y2) / 2 + 4, "a = " + f.$("a") + " km", "start", "b"));
        s.add(lg(f, xA - 8, yA + 4, FC(f, "liman", "harbour", "Hafen"), "end", "b"), lg(f, xA - 8, y2, FC(f, "şamandıra", "buoy", "Boje"), "end", "b"), kuzey(f, 310, 40));
        s.add(lg(f, 14, 16, FC(f, "toplam süre: ", "total time: ", "Gesamtdauer: ") + f.$("t") + " h"));
        return s;
      }
      // çim biçme makinesi (yandan): sapı yatayla 37°, itme kuvveti sap boyunca aşağı; ağırlık düşey.
      // Oklar aynı ölçekte: G gövdenin içinden başlar, zeminin hemen üstünde biter (52 px); F = 52·F/G px (en az 24 px).
      const s = f.svg(340, 196), yg = 160, xm = 210, ym = yg - 30, [xs, ys] = yon(xm - 30, ym - 8, 130, 143);
      const Lg = 52, Lf = Math.max(24, Lg * v.F / v.W), xG = xm + 30, b0 = [xm - 30 + 7.2, ym - 8 - 9.6], kuy = yon(...b0, 40 + Lf, 143);
      s.add(f.zemin("plain", 14, 326, yg), f.rect(xm - 40, yg - 60, 80, 46, "obj", 5), f.circle(xm - 26, yg - 8, 8, "obj"), f.circle(xm + 10, yg - 8, 8, "obj"));
      s.add(f.line(xm - 30, ym - 8, xs, ys, "ln thick"), f.arrow(...kuy, ...yon(...b0, 40, 143), "acc", 8), f.dashed(xm - 30, ym - 8, xm - 120, ym - 8));
      s.add(aci(f, xm - 30, ym - 8, 46, 180, 143), lg(f, xm - 84, ym - 20, "37°", "end"), lg(f, kuy[0] + 10, kuy[1] - 10, "F = " + f.$("F") + " N", "start", "b"));
      s.add(f.arrow(xG, yg - 4 - Lg, xG, yg - 4, "acc", 8), lg(f, xG + 16, yg - 10, "G = " + f.$("W") + " N", "start", "b"), lg(f, 326, 18, FC(f, "bileşke = ?", "resultant = ?", "Resultierende = ?"), "end", "b"));
      return s;
    };
    QB.add({
      id: "fiz11-vektor-yonlu-bileske-zor", subject: "fizik", topic: "vektor", grade: 11, level: 3,
      aile: "vektor-yonlu-bileske", outcome: "FİZ.9.2.4", celdiriciIsaret: true,
      unit: "N",
      scenarios: [
        { // k1 kanal mavnası: iki kıyıdan halat; kanala dik bileşenler birbirini götürür → T₂, sonra kanal boyunca bileşke
          vars: { T: { values: [400, 480, 600, 800, 1000, 1200] }, T2: "0.75 * T", R: "0.8 * T + 0.6 * T2" },
          answer: "R", decimals: 0, unit: "N",
          distractors: ["T + T2", "0.8 * (T + T2)", "0.8 * T", "0.6 * T + 0.8 * T2"],
          figure: fig("kanal"),
          text: X((w) => w("Düz bir kanaldaki yük mavnası, iki kıyıda yürüyen iki atın çektiği yatay halatlarla çekiliyor. Birinci halat kanal doğrultusuyla 37°, ikinci halat ise karşı kıyıya doğru kanal doğrultusuyla 53° açı yapıyor; birinci halattaki kuvvet T<sub>1</sub> = {T} N'dir (şekil). İki halatın mavnaya uyguladığı kuvvetlerin bileşkesi tam kanal doğrultusunda olduğuna göre bu bileşke kaç N'dir? (sin37° = 0,6; cos37° = 0,8)",
            "A cargo barge on a straight canal is towed by horizontal ropes pulled by two horses walking on the two banks. The first rope makes 37° with the canal; the second, towards the opposite bank, makes 53° with the canal. The force in the first rope is T<sub>1</sub> = {T} N (figure). If the resultant of the two rope forces on the barge points exactly along the canal, what is this resultant, in N? (sin 37° = 0.6; cos 37° = 0.8)",
            "Ein Lastkahn auf einem geraden Kanal wird an waagerechten Seilen von zwei Pferden gezogen, die auf den beiden Ufern gehen. Das erste Seil bildet mit dem Kanal 37°, das zweite zum gegenüberliegenden Ufer hin 53°; die Kraft im ersten Seil beträgt T<sub>1</sub> = {T} N (Abbildung). Die Resultierende der beiden Seilkräfte zeigt genau in Kanalrichtung. Wie groß ist sie, in N? (sin 37° = 0,6; cos 37° = 0,8)")),
          steps: X((w) => [
            w("1. adım (kanala dik bileşenler): bileşke kanal boyunca olduğundan dik bileşenler eşittir: T<sub>1</sub>·sin37° = T<sub>2</sub>·sin53° → {T}·0,6 = T<sub>2</sub>·0,8 → T<sub>2</sub> = {=T2} N.",
              "Step 1 (components across the canal): the resultant is along the canal, so these components are equal: T<sub>1</sub>·sin 37° = T<sub>2</sub>·sin 53° → {T}·0.6 = T<sub>2</sub>·0.8 → T<sub>2</sub> = {=T2} N.",
              "1. Schritt (Komponenten quer zum Kanal): Die Resultierende liegt in Kanalrichtung, also sind sie gleich: T<sub>1</sub>·sin 37° = T<sub>2</sub>·sin 53° → {T}·0,6 = T<sub>2</sub>·0,8 → T<sub>2</sub> = {=T2} N."),
            w("2. adım (kanal boyunca): R = T<sub>1</sub>·cos37° + T<sub>2</sub>·cos53° = {T}·0,8 + {=T2}·0,6 = {=0.8*T} + {=0.6*T2} = {=R} N.",
              "Step 2 (along the canal): R = T<sub>1</sub>·cos 37° + T<sub>2</sub>·cos 53° = {T}·0.8 + {=T2}·0.6 = {=0.8*T} + {=0.6*T2} = {=R} N.",
              "2. Schritt (in Kanalrichtung): R = T<sub>1</sub>·cos 37° + T<sub>2</sub>·cos 53° = {T}·0,8 + {=T2}·0,6 = {=0.8*T} + {=0.6*T2} = {=R} N.")]),
        },
        { // k2 yürüyüş: A'nın tam kuzeyinde bitmek için batıya yürünen yol; sonra yer değiştirmenin büyüklüğü
          vars: { a: { values: [500, 1000, 1500, 2000] }, b: { values: [300, 400, 600, 800, 1200] }, wb: "0.6 * a", D: "0.8 * a + b" },
          answer: "D", decimals: 0, unit: "m",
          distractors: ["a + b", "0.6 * a + b", "1.6 * a + b", "sqrt(a^2 + b^2)"],
          figure: fig("yuruyus"),
          text: X((w) => w("Bir izci A noktasından yola çıkıp önce kuzey doğrultusuyla 37° açı yapacak biçimde kuzeydoğuya doğru {a} m, ardından tam kuzeye doğru {b} m yürüyor. Son olarak tam batıya doğru, A noktasının tam kuzeyine gelinceye kadar yürüyüp B noktasında duruyor (şekil). İzcinin A'dan B'ye yer değiştirmesinin büyüklüğü kaç m'dir? (sin37° = 0,6; cos37° = 0,8)",
            "A scout leaves point A and first walks {a} m north-east, at 37° to north, then {b} m due north. Finally the scout walks due west until directly north of A and stops at point B (figure). What is the magnitude of the scout's displacement from A to B, in m? (sin 37° = 0.6; cos 37° = 0.8)",
            "Eine Pfadfinderin geht von Punkt A zuerst {a} m nach Nordosten, unter 37° zur Nordrichtung, dann {b} m genau nach Norden. Zuletzt geht sie genau nach Westen, bis sie genau nördlich von A ist, und bleibt im Punkt B stehen (Abbildung). Wie groß ist ihre Verschiebung von A nach B, in m? (sin 37° = 0,6; cos 37° = 0,8)")),
          steps: X((w) => [
            w("1. adım (doğu–batı bileşenleri): B, A'nın tam kuzeyinde olduğundan batıya yürünen yol, ilk yürüyüşün doğu bileşenine eşittir: {a}·sin37° = {a}·0,6 = {=wb} m.",
              "Step 1 (east–west components): B is directly north of A, so the westward walk equals the east component of the first walk: {a}·sin 37° = {a}·0.6 = {=wb} m.",
              "1. Schritt (Ost-West-Komponenten): B liegt genau nördlich von A, also ist der Weg nach Westen gleich der Ostkomponente des ersten Wegs: {a}·sin 37° = {a}·0,6 = {=wb} m."),
            w("2. adım (kuzey bileşenleri): doğu–batı bileşenleri birbirini götürür; AB = {a}·cos37° + {b} = {=0.8*a} + {b} = {=D} m.",
              "Step 2 (north components): the east–west parts cancel; AB = {a}·cos 37° + {b} = {=0.8*a} + {b} = {=D} m.",
              "2. Schritt (Nordkomponenten): Die Ost-West-Anteile heben sich auf; AB = {a}·cos 37° + {b} = {=0.8*a} + {b} = {=D} m.")]),
        },
        { // k3 çim rulosu, üç ip: bileşke doğu–batı doğrultusunda olsun diye F₃, sonra bileşkenin büyüklüğü
          vars: { F1: { values: [50, 60, 80, 100] }, F2: { values: [25, 40, 50, 60, 75] }, F3: "0.8 * F2", R: "F1 - 0.6 * F2" },
          where: ["F1 - 0.8 * F2 >= 5", "R >= 10"],
          answer: "R", decimals: 0, unit: "N",
          distractors: ["F1 - 0.8 * F2", "F1 + 0.6 * F2", "sqrt(R^2 + F3^2)", "F3"],
          figure: fig("rulo"),
          text: X((w) => w("Bir futbol sahasında yatay zemindeki ağır bir çim rulosuna üç işçi iplerle yatay kuvvet uyguluyor: F<sub>1</sub> = {F1} N doğuya, F<sub>2</sub> = {F2} N batı doğrultusuyla 53° açı yapacak biçimde kuzeybatıya, üçüncü işçi ise F<sub>3</sub> kuvvetiyle tam güneye çekiyor (şekil, üstten görünüş). Üç kuvvetin bileşkesi doğu–batı doğrultusunda olduğuna göre bu bileşkenin büyüklüğü kaç N'dir? (sin53° = 0,8; cos53° = 0,6)",
            "On a football pitch, three workers pull a heavy turf roller on level ground with horizontal ropes: F<sub>1</sub> = {F1} N east, F<sub>2</sub> = {F2} N north-west at 53° to west, and the third worker pulls due south with force F<sub>3</sub> (figure, top view). If the resultant of the three forces lies along the east–west line, what is its magnitude, in N? (sin 53° = 0.8; cos 53° = 0.6)",
            "Auf einem Fußballplatz ziehen drei Arbeiter mit waagerechten Seilen an einer schweren Rasenwalze auf ebenem Boden: F<sub>1</sub> = {F1} N nach Osten, F<sub>2</sub> = {F2} N nach Nordwesten unter 53° zur Westrichtung, und der dritte Arbeiter zieht mit F<sub>3</sub> genau nach Süden (Abbildung, Draufsicht). Die Resultierende der drei Kräfte liegt in Ost-West-Richtung. Wie groß ist sie, in N? (sin 53° = 0,8; cos 53° = 0,6)")),
          steps: X((w) => [
            w("1. adım (kuzey–güney bileşenleri): bileşkenin kuzey–güney bileşeni sıfırdır: F<sub>3</sub> = F<sub>2</sub>·sin53° = {F2}·0,8 = {=F3} N.",
              "Step 1 (north–south components): the resultant has no north–south part: F<sub>3</sub> = F<sub>2</sub>·sin 53° = {F2}·0.8 = {=F3} N.",
              "1. Schritt (Nord-Süd-Komponenten): Die Resultierende hat keinen Nord-Süd-Anteil: F<sub>3</sub> = F<sub>2</sub>·sin 53° = {F2}·0,8 = {=F3} N."),
            w("2. adım (doğu–batı bileşenleri): F<sub>2</sub>'nin batı bileşeni {F2}·0,6 = {=0.6*F2} N; R = {F1} − {=0.6*F2} = {=R} N (doğuya).",
              "Step 2 (east–west components): the west component of F<sub>2</sub> is {F2}·0.6 = {=0.6*F2} N; R = {F1} − {=0.6*F2} = {=R} N (east).",
              "2. Schritt (Ost-West-Komponenten): Westkomponente von F<sub>2</sub>: {F2}·0,6 = {=0.6*F2} N; R = {F1} − {=0.6*F2} = {=R} N (nach Osten).")]),
        },
        { // k4 yelkenli: iki eşit kol (37° kuzeydoğu, 37° kuzeybatı); yer değiştirme, sonra ortalama hızın büyüklüğü
          vars: { a: { values: [6, 8, 10, 12, 15] }, t: { values: [2, 3, 4, 5] }, D: "1.6 * a", v: "D / t" },
          where: [ex("v", 1)],
          answer: "v", decimals: 1, unit: "km/h",
          distractors: ["2 * a / t", "0.8 * a / t", "1.2 * a / t", "a / t"],
          figure: fig("yelken"),
          text: X((w) => w("Bir yelkenli, rüzgâra karşı ilerlemek için limandan çıkıp önce kuzey doğrultusuyla 37° açı yapacak biçimde kuzeydoğuya doğru a = {a} km, sonra kuzey doğrultusuyla yine 37° açı yapacak biçimde kuzeybatıya doğru {a} km düz gidip limanın tam kuzeyindeki şamandıraya ulaşıyor. Yolculuğun tamamı {t} saat sürdüğüne göre yelkenlinin ortalama hızının büyüklüğü kaç km/h'tir? (sin37° = 0,6; cos37° = 0,8)",
            "To make headway against the wind, a sailing boat leaves the harbour and sails a = {a} km north-east at 37° to north, then {a} km north-west, again at 37° to north, reaching the buoy directly north of the harbour. The whole trip takes {t} hours. What is the magnitude of the boat's average velocity, in km/h? (sin 37° = 0.6; cos 37° = 0.8)",
            "Um gegen den Wind voranzukommen, fährt ein Segelboot vom Hafen zuerst a = {a} km nach Nordosten unter 37° zur Nordrichtung, dann {a} km nach Nordwesten, wieder unter 37° zur Nordrichtung, und erreicht die Boje genau nördlich des Hafens. Die ganze Fahrt dauert {t} Stunden. Wie groß ist die Durchschnittsgeschwindigkeit des Boots, in km/h? (sin 37° = 0,6; cos 37° = 0,8)")),
          steps: X((w) => [
            w("1. adım (yer değiştirme): doğu ve batı bileşenleri ({a}·0,6 km) birbirini götürür; kuzey bileşenleri toplanır: Δx = 2·{a}·cos37° = 2·{a}·0,8 = {=D:1} km.",
              "Step 1 (displacement): the east and west components ({a}·0.6 km) cancel; the north components add: Δx = 2·{a}·cos 37° = 2·{a}·0.8 = {=D:1} km.",
              "1. Schritt (Verschiebung): Ost- und Westkomponenten ({a}·0,6 km) heben sich auf; die Nordkomponenten addieren sich: Δx = 2·{a}·cos 37° = 2·{a}·0,8 = {=D:1} km."),
            w("2. adım (ortalama hız): v<sub>ort</sub> = Δx / t = {=D:1} / {t} = {=v:1} km/h (yolun süreye oranı olan ortalama sürat değil).",
              "Step 2 (average velocity): v<sub>avg</sub> = Δx / t = {=D:1} / {t} = {=v:1} km/h (not the average speed, path / time).",
              "2. Schritt (Durchschnittsgeschwindigkeit): v<sub>m</sub> = Δx / t = {=D:1} / {t} = {=v:1} km/h (nicht die Durchschnittsschnelligkeit Weg / Zeit).")]),
        },
        { // k5 çim biçme makinesi: sap boyunca itme kuvvetinin bileşenleri + ağırlık; bileşkenin büyüklüğü
          vars: { c: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, F: "pick(c, 70, 105, 120, 140, 180, 200, 250, 60)", W: "pick(c, 150, 225, 175, 300, 200, 180, 225, 250)",
            Fx: "0.8 * F", Fy: "W + 0.6 * F", R: "sqrt(Fx^2 + Fy^2)" },
          answer: "R", decimals: 0, unit: "N",
          distractors: ["F + W", "sqrt(F^2 + W^2)", "sqrt((0.6 * F)^2 + (W + 0.8 * F)^2)", "W + 0.6 * F"],
          figure: fig("cim"),
          text: X((w) => w("Bir bahçıvan, ağırlığı G = {W} N olan çim biçme makinesini, yatayla 37° açı yapan sapı boyunca aşağı doğru F = {F} N'luk kuvvetle itiyor (şekil). Makineye etkiyen ağırlık ile itme kuvvetinin bileşkesi kaç N'dir? (sin37° = 0,6; cos37° = 0,8)",
            "A gardener pushes a lawnmower of weight G = {W} N with a force F = {F} N directed down along its handle, which makes 37° with the horizontal (figure). What is the magnitude of the resultant of the weight and the pushing force on the mower, in N? (sin 37° = 0.6; cos 37° = 0.8)",
            "Ein Gärtner schiebt einen Rasenmäher mit der Gewichtskraft G = {W} N mit der Kraft F = {F} N schräg nach unten entlang des Griffs, der mit der Waagerechten 37° bildet (Abbildung). Wie groß ist die Resultierende aus Gewichtskraft und Schubkraft auf den Mäher, in N? (sin 37° = 0,6; cos 37° = 0,8)")),
          steps: X((w) => [
            w("1. adım (bileşenler): F'nin yatay bileşeni {F}·0,8 = {=Fx} N; düşey bileşeni aşağı doğru {F}·0,6 = {=0.6*F} N; düşey toplam {W} + {=0.6*F} = {=Fy} N.",
              "Step 1 (components): horizontal component of F is {F}·0.8 = {=Fx} N; its vertical component points down, {F}·0.6 = {=0.6*F} N; vertical total {W} + {=0.6*F} = {=Fy} N.",
              "1. Schritt (Komponenten): Waagerechte Komponente von F: {F}·0,8 = {=Fx} N; senkrechte Komponente nach unten: {F}·0,6 = {=0.6*F} N; senkrecht insgesamt {W} + {=0.6*F} = {=Fy} N."),
            w("2. adım (Pisagor): R = √({=Fx}² + {=Fy}²) = {=R} N.",
              "Step 2 (Pythagoras): R = √({=Fx}² + {=Fy}²) = {=R} N.",
              "2. Schritt (Pythagoras): R = √({=Fx}² + {=Fy}²) = {=R} N.")]),
        },
      ],
    });
  }
})();
