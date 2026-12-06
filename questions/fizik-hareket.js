// FİZİK · Hareket, kuvvet, enerji
// Tüm sorular ve şekiller bu proje için özgün olarak yazılmıştır.
// level: 1 = kolay, 2 = orta, 3 = zor.  g = 10 m/s².
(function () {
  "use strict";

  const T = {
    t: { tr: "t (s)", en: "t (s)", de: "t (s)" },
    x: { tr: "Konum (m)", en: "Position (m)", de: "Ort (m)" },
    v: { tr: "Hız (m/s)", en: "Velocity (m/s)", de: "Geschwindigkeit (m/s)" },
  };

  // Yol üzerinde iki araç ve aradaki uzaklık
  function twoCars(v, f, sameDir) {
    const s = f.svg(360, 132);
    s.add(f.line(10, 90, 350, 90, "thin"));
    s.add(f.car(30, 88, 46, "K"), f.arrow(80, 50, 120, 50, "acc"), f.text(100, 36, f.$("vK") + " m/s", { cls: "mut" }));
    if (sameDir) s.add(f.car(270, 88, 46, "L"), f.arrow(320, 50, 352, 50, "acc"), f.text(330, 36, f.$("vL") + " m/s", { cls: "mut" }));
    else s.add(f.car(280, 88, 46, "L"), f.arrow(276, 50, 236, 50, "acc"), f.text(256, 36, f.$("vL") + " m/s", { cls: "mut" }));
    s.add(f.dimH(53, sameDir ? 293 : 303, 108, f.$("d") + " m", true));
    return s;
  }

  const START = { tr: "Başlangıç", en: "Start", de: "Start" };
  const TRAIN = { tr: "Tren", en: "Train", de: "Zug" };
  const BUS = { tr: "Otobüs", en: "Bus", de: "Bus" };
  const T3 = (tr, en, de) => ({ tr, en, de });

  // --- Hareket -----------------------------------------------------------------

  QB.add({
    id: "fiz-hareket-xt-hiz",
    subject: "fizik",
    topic: "hareket",
    grade: 9,
    level: 1,
    vars: {
      x0: { values: [10, 20, 30] },
      v: { values: [1, 2, 3, 4, 5, 6, 8, 10] },
      t: { values: [2, 4, 5, 8, 10] },
      x1: "x0 + v * t",
    },
    where: ["v * t >= x0", "v * t != x0"],
    answer: "v",
    decimals: 1,
    unit: "m/s",
    distractors: ["x1 / t", "x0 / t", "(x1 - x0) / (2 * t)", "x1 - x0"],
    text: {
      tr: "Doğrusal bir yolda sabit hızla hareket eden bir aracın konum–zaman grafiği şekildeki gibidir. Aracın hızı kaç m/s'dir?",
      en: "The position–time graph of a car moving at constant velocity along a straight road is shown. What is the car's velocity in m/s?",
      de: "Das Ort-Zeit-Diagramm eines Autos, das sich mit konstanter Geschwindigkeit auf einer geraden Straße bewegt, ist abgebildet. Wie groß ist die Geschwindigkeit des Autos in m/s?",
    },
    figure: (v, f) => {
      const s = f.svg(f.dimHalo ? 345 : 320, 210);
      s.add(f.graph({
        x: 50, y: 30, w: 220, h: 140, xmax: v.t * 1.2, ymax: v.x1 * 1.15,
        xticks: [v.t], yticks: [v.x0, v.x1], fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: f.t(T.t), ...(f.dimHalo ? { xLabelDx: 28 } : {}), yLabel: f.t(T.x), pts: [[0, v.x0], [v.t, v.x1]],
      }));
      return s;
    },
    // Kurgular: sabit hız = yer değiştirme / süre; gösterim (grafik, tablo, cetvel, sayı doğrusu) ve yön değişir.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      where: "v * t >= x0",
      decimals: undefined,
    },
    scenarios: [
      {}, // 1: aracın konum–zaman grafiği (ana şablon)
      { // 2: inen asansör, yükseklik–zaman grafiği
        vars: {
          h0: { values: [24, 30, 36, 40, 48] },
          v: { values: [1, 2, 3, 4] },
          t: { values: [3, 4, 5, 6, 8] },
          h1: "h0 - v * t",
        },
        where: ["h1 > 0", "h1 != v * t"],
        answer: "v",
        distractors: ["h0 / t", "h1 / t", "(h0 + h1) / t", "h0 - h1", "(h0 - h1) / (2 * t)"],
        decimals: 1,
        text: {
          tr: "Sabit hızla aşağı inen bir asansörün yerden yüksekliğinin zamana göre grafiği şekildeki gibidir. Asansörün hızının büyüklüğü kaç m/s'dir?",
          en: "The graph shows the height above the ground of a lift moving down at constant velocity versus time. What is the magnitude of the lift's velocity in m/s?",
          de: "Das Diagramm zeigt die Höhe eines mit konstanter Geschwindigkeit abwärtsfahrenden Aufzugs über dem Boden in Abhängigkeit von der Zeit. Wie groß ist der Betrag seiner Geschwindigkeit in m/s?",
        },
        figure: (v, f) => {
          const s = f.svg(330, 210);
          s.add(f.graph({
            x: 50, y: 30, w: 220, h: 140, xmax: v.t * 1.2, ymax: v.h0 * 1.15,
            xticks: [v.t], yticks: [v.h0, v.h1], fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: "t (s)", yLabel: f.t({ tr: "Yükseklik (m)", en: "Height (m)", de: "Höhe (m)" }), pts: [[0, v.h0], [v.t, v.h1]],
          }));
          return s;
        },
        steps: {
          tr: ["Grafikten: t = 0'da {h0} m, t = {t} s'de {h1} m.", "Yer değiştirme: {h1} − {h0} = −{=h0-h1} m (aşağı).", "Hızın büyüklüğü: {=h0-h1} / {t} = {v} m/s."],
          en: ["From the graph: {h0} m at t = 0 and {h1} m at t = {t} s.", "Displacement: {h1} − {h0} = −{=h0-h1} m (downwards).", "Magnitude of the velocity: {=h0-h1} / {t} = {v} m/s."],
          de: ["Aus dem Diagramm: {h0} m bei t = 0 und {h1} m bei t = {t} s.", "Verschiebung: {h1} − {h0} = −{=h0-h1} m (nach unten).", "Betrag der Geschwindigkeit: {=h0-h1} / {t} = {v} m/s."],
        },
      },
      { // 3: havalimanı yürüyen bandı, konum tablosu
        vars: {
          x0: { values: [2, 4, 5, 6] },
          v: { values: [0.5, 1, 1.5, 2] },
          t: { values: [10, 12, 20, 30] },
          x1: "x0 + v * t",
          },
          where: "x0 != v * t",
          decimals: 2,
          distractors: ["x1 / t", "(x1 - x0) / (2 * t)", "x0 / t", "(x1 + x0) / t", "x1 - x0"],
        text: {
          tr: "Bir havalimanında yürüyen bant üzerinde kımıldamadan duran bir yolcunun, bandın başlangıcına göre konumu iki anda ölçülmüş ve tabloya yazılmıştır. Bant sabit hızla hareket ettiğine göre bandın hızı kaç m/s'dir?",
          en: "At an airport a passenger stands still on a moving walkway. The passenger's position measured from the start of the walkway at two instants is given in the table. The walkway moves at constant velocity. What is its velocity in m/s?",
          de: "Am Flughafen steht ein Fahrgast reglos auf einem Laufband. Seine Position, gemessen vom Anfang des Bandes, ist für zwei Zeitpunkte in der Tabelle angegeben. Das Band bewegt sich mit konstanter Geschwindigkeit. Wie groß ist sie in m/s?",
        },
        figure: (v, f) => {
          const s = f.svg(330, 82);
          s.add(f.table(10, 8, [120, 90, 90], 32, [
            [f.t({ tr: "Zaman (s)", en: "Time (s)", de: "Zeit (s)" }), "0", f.n(v.t)],
            [f.t({ tr: "Konum (m)", en: "Position (m)", de: "Ort (m)" }), f.n(v.x0), f.n(v.x1)],
          ]));
          return s;
        },
        steps: {
          tr: ["Yer değiştirme: {x1} − {x0} = {=x1-x0} m.", "Geçen süre: {t} s.", "v = {=x1-x0} / {t} = {v} m/s. ({x1} / {t} yanlıştır; yolcu bandın başında değil, {x0} m ilerisindeydi.)"],
          en: ["Displacement: {x1} − {x0} = {=x1-x0} m.", "Time: {t} s.", "v = {=x1-x0} / {t} = {v} m/s. ({x1} / {t} is wrong; the passenger started {x0} m along the walkway.)"],
          de: ["Verschiebung: {x1} − {x0} = {=x1-x0} m.", "Zeit: {t} s.", "v = {=x1-x0} / {t} = {v} m/s. ({x1} / {t} ist falsch; der Fahrgast stand anfangs {x0} m hinter dem Bandanfang.)"],
        },
      },
      { // 4: cetvel üzerinde salyangoz, cm/s
        vars: {
          x0: { values: [1, 2, 3, 4] },
          v: { values: [0.2, 0.25, 0.4, 0.5] },
          t: { values: [8, 10, 20, 24, 30] },
          x1: "x0 + v * t",
        },
        where: ["x1 <= 20", "x1 == round(x1)", "x0 != v * t", "2 * x0 != v * t"],
        unit: "cm/s",
        decimals: 2,
        distractors: ["x1 / t", "x0 / t", "(x1 - x0) / (2 * t)", "(x1 + x0) / t", "x1 - x0"],
        text: {
          tr: "Bir salyangoz, cetvel boyunca sabit hızla ilerliyor. Salyangozun başının t = 0 anında ve t = {t} s anındaki konumları cetvel üzerinde gösterilmiştir. Salyangozun hızı kaç cm/s'dir?",
          en: "A snail moves along a ruler at constant velocity. The positions of its head at t = 0 and t = {t} s are marked on the ruler. What is the snail's velocity in cm/s?",
          de: "Eine Schnecke kriecht mit konstanter Geschwindigkeit an einem Lineal entlang. Die Positionen ihres Kopfes bei t = 0 und t = {t} s sind am Lineal markiert. Wie groß ist ihre Geschwindigkeit in cm/s?",
        },
        figure: (v, f) => {
          const s = f.svg(340, 110);
          const X = (c) => 20 + c * 15;
          s.add(f.rect(14, 60, 312, 30, "obj", 2));
          for (let c = 0; c <= 20; c++) s.add(f.line(X(c), 60, X(c), c % 5 ? 68 : 74, "thin"), c % 5 ? "" : f.text(X(c), 82, f.n(c), { cls: "mut", size: 10 }));
          s.add(f.text(330, 98, "cm", { cls: "mut", size: 10, a: "end" }));
          for (const [c, lab] of [[v.x0, "t = 0"], [v.x1, "t = " + f.$("t") + " s"]]) s.add(f.line(X(c) - 26, 57, X(c), 57, "ln thick"), f.circle(X(c) - 14, 47, 8), f.line(X(c), 57, X(c) + 2, 46), f.dot(X(c) + 2, 46, 2), f.dashed(X(c), 34, X(c), 60), f.text(X(c), 22, lab, { cls: "mut", size: 11 }));
          return s;
        },
        steps: {
          tr: ["Cetvelden: t = 0'da {x0} cm, t = {t} s'de {x1} cm.", "Yer değiştirme: {x1} − {x0} = {=x1-x0} cm.", "v = {=x1-x0} / {t} = {=v:2} cm/s."],
          en: ["From the ruler: {x0} cm at t = 0 and {x1} cm at t = {t} s.", "Displacement: {x1} − {x0} = {=x1-x0} cm.", "v = {=x1-x0} / {t} = {=v:2} cm/s."],
          de: ["Vom Lineal: {x0} cm bei t = 0 und {x1} cm bei t = {t} s.", "Verschiebung: {x1} − {x0} = {=x1-x0} cm.", "v = {=x1-x0} / {t} = {=v:2} cm/s."],
        },
      },
      { // 5: sayı doğrusu üzerinde (−) yönde giden otobüs; hız işaretli
        vars: {
          x0: { values: [40, 60, 80, 100] },
          v: { values: [5, 10, 15, 20] },
          t: { values: [4, 6, 8, 10] },
          x1: "x0 - v * t",
        },
        where: ["x1 < 0", "x1 >= -100", "x1 != -x0", "x1 != -2 * x0"],
        answer: "-v",
        decimals: 1,
        distractors: ["v", "x1 / t", "-x0 / t", "(x0 + x1) / t", "x0 / t"],
        text: {
          tr: "Doğu yönü (+) alınan doğrusal bir yolda sabit hızla giden bir otobüsün t = 0 ve t = {t} s anlarındaki konumları sayı doğrusu üzerinde gösterilmiştir. Otobüsün hızı (işaretiyle) kaç m/s'dir?",
          en: "A bus moves at constant velocity on a straight road (east is +). Its positions at t = 0 and t = {t} s are shown on the number line. What is the bus's velocity (with sign) in m/s?",
          de: "Ein Bus fährt mit konstanter Geschwindigkeit auf einer geraden Straße (Osten +). Seine Orte bei t = 0 und t = {t} s sind auf dem Zahlenstrahl gezeigt. Wie groß ist seine Geschwindigkeit (mit Vorzeichen) in m/s?",
        },
        figure: (v, f) => {
          const s = f.svg(340, 110);
          const X = (m) => 170 + m * 1.4;
          s.add(f.arrow(16, 80, 330, 80), f.text(16, 66, "x (m)", { cls: "mut", size: 10, a: "start" }));
          for (const m of [-100, -50, 0, 50, 100]) s.add(f.line(X(m), 76, X(m), 84), f.text(X(m), 96, f.n(m), { cls: "mut", size: 10 }));
          for (const [m, lab, cls] of [[v.x0, "t = 0", "obj"], [v.x1, "t = " + f.$("t") + " s", "ghost"]]) s.add(f.rect(X(m) - 16, 54, 32, 18, cls, 3), f.dot(X(m), 80, 3), f.text(X(m), 40, lab + " (" + f.n(m) + " m)", { cls: "mut", size: 10 }));
          s.add(f.text(36, 18, f.t({ tr: "Doğu (+) →", en: "East (+) →", de: "Osten (+) →" }), { cls: "mut", size: 10, a: "start" }));
          return s;
        },
        steps: {
          tr: ["Yer değiştirme: Δx = x_son − x_ilk = {x1} − {x0} = {=x1-x0} m.", "Δx negatif: otobüs batıya (−) gidiyor.", "v = Δx / Δt = {=x1-x0} / {t} = {=-v} m/s."],
          en: ["Displacement: Δx = x_final − x_initial = {x1} − {x0} = {=x1-x0} m.", "Δx is negative: the bus moves west (−).", "v = Δx / Δt = {=x1-x0} / {t} = {=-v} m/s."],
          de: ["Verschiebung: Δx = x_Ende − x_Anfang = {x1} − {x0} = {=x1-x0} m.", "Δx ist negativ: Der Bus fährt nach Westen (−).", "v = Δx / Δt = {=x1-x0} / {t} = {=-v} m/s."],
        },
      },
    ],

  });

  QB.add({
    id: "fiz-hareket-vt-alan",
    subject: "fizik",
    topic: "hareket",
    grade: 9,
    level: 2,
    vars: {
      v0: { values: [0, 5, 10] },
      v1: { values: [10, 15, 20, 30] },
      t1: { values: [2, 4] },
      d2: { values: [2, 3, 4, 6] },
      d3: { values: [2, 4] },
      t2: "t1 + d2",
      t3: "t2 + d3",
      x: "(v0 + v1) / 2 * t1 + v1 * d2 + v1 * d3 / 2",
    },
    where: ["v1 > v0", "x == round(x)", "(v0 + v1) * t3 / 2 != x", "v1 * (d2 + d3) != x"],
    answer: "x",
    unit: "m",
    distractors: ["v1 * t3", "v1 * d2", "(v0 + v1) * t3 / 2", "v1 * t3 / 2", "(v0 + v1) / 2 * t1 + v1 * d2", "v1 * (d2 + d3)"],
    text: {
      tr: "Doğrusal bir yolda hareket eden bir aracın hız–zaman grafiği şekildeki gibidir. Araç 0–{t3} s aralığında kaç metre yer değiştirir?",
      en: "The velocity–time graph of a car moving along a straight road is shown. What is the car's displacement in metres between 0 and {t3} s?",
      de: "Das Geschwindigkeit-Zeit-Diagramm eines Autos auf einer geraden Straße ist abgebildet. Wie groß ist seine Verschiebung in Metern zwischen 0 und {t3} s?",
    },
    figure: (v, f) => {
      const s = f.svg(f.dimHalo ? 360 : 340, 210);
      s.add(f.graph({
        x: 50, y: 30, w: 240, h: 140, xmax: v.t3 + 1, ymax: v.v1 * 1.2,
        xticks: [v.t1, v.t2, v.t3], yticks: [v.v0, v.v1].filter((y) => y), fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: f.t(T.t), ...(f.dimHalo ? { xLabelDx: 28 } : {}), yLabel: f.t(T.v), pts: [[0, v.v0], [v.t1, v.v1], [v.t2, v.v1], [v.t3, 0]],
      }));
      return s;
    },
    // Kurgular: hız–zaman grafiğinin altındaki alan = yer değiştirme; bağlam, gösterim ve istenen parça değişir.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      where: ["v1 > v0", "x == round(x)"],
      distractors: ["v1 * t3", "v1 * d2", "(v0 + v1) * t3 / 2", "v1 * t3 / 2"],
    },
    scenarios: [
      {}, // 1: aracın hız–zaman grafiği (ana şablon)
      { // 2: asansör, zeminden üst kata (durgundan durgun)
        vars: {
          v0: 0,
          v1: { values: [2, 3, 4] },
          t1: { values: [2, 3, 4] },
          d2: { values: [4, 5, 6, 8, 10] },
          d3: { values: [2, 3, 4] },
          t2: "t1 + d2",
          t3: "t2 + d3",
          x: "v1 * t1 / 2 + v1 * d2 + v1 * d3 / 2",
        },
        where: "x == round(x)",
        distractors: ["v1 * t3", "v1 * d2", "v1 * t3 / 2", "v1 * (t1 + d3) / 2", "v1 * (d2 + t3) / 2 + v1"],
        text: {
          tr: "Zemin kattan durgun hâlden harekete başlayan bir asansör, üst katta yeniden duruyor. Asansörün düşey hız–zaman grafiği şekildeki gibidir. Asansör kaç metre yükselmiştir?",
          en: "A lift starts from rest at the ground floor and stops again at an upper floor. Its vertical velocity–time graph is shown. How many metres has the lift risen?",
          de: "Ein Aufzug fährt aus der Ruhe im Erdgeschoss los und hält in einem oberen Stockwerk wieder an. Sein vertikales Geschwindigkeit-Zeit-Diagramm ist abgebildet. Um wie viele Meter ist der Aufzug gestiegen?",
        },
        figure: (v, f) => {
          const s = f.svg(380, 210);
          s.add(f.rect(14, 24, 50, 160, "thin"), f.rect(22, 150, 34, 30, "obj", 2), f.dashed(14, 60, 64, 60), f.arrow(76, 150, 76, 70, "acc"));
          s.add(f.graph({
            x: 120, y: 30, w: 200, h: 140, xmax: v.t3 + 1, ymax: v.v1 * 1.3,
            xticks: [v.t1, v.t2, v.t3], yticks: [v.v1], fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: "t (s)", yLabel: f.t({ tr: "Hız (m/s)", en: "Velocity (m/s)", de: "Geschw. (m/s)" }),
            pts: [[0, 0], [v.t1, v.v1], [v.t2, v.v1], [v.t3, 0]],
          }));
          return s;
        },
        steps: {
          tr: ["Yükselme = grafiğin altındaki alan.", "0–{t1} s (üçgen): ½ · {v1} · {t1} = {=v1*t1/2} m; {t1}–{t2} s (dikdörtgen): {v1} · {d2} = {=v1*d2} m; {t2}–{t3} s (üçgen): ½ · {v1} · {d3} = {=v1*d3/2} m.", "Toplam: {x} m."],
          en: ["Rise = area under the graph.", "0–{t1} s (triangle): ½ · {v1} · {t1} = {=v1*t1/2} m; {t1}–{t2} s (rectangle): {v1} · {d2} = {=v1*d2} m; {t2}–{t3} s (triangle): ½ · {v1} · {d3} = {=v1*d3/2} m.", "Total: {x} m."],
          de: ["Steighöhe = Fläche unter dem Graphen.", "0–{t1} s (Dreieck): ½ · {v1} · {t1} = {=v1*t1/2} m; {t1}–{t2} s (Rechteck): {v1} · {d2} = {=v1*d2} m; {t2}–{t3} s (Dreieck): ½ · {v1} · {d3} = {=v1*d3/2} m.", "Summe: {x} m."],
        },
      },
      { // 3: kürek yarışı teknesi, hız tablosu (hız aralarda düzgün değişiyor)
        vars: {
          v0: { values: [1, 2] },
          v1: { values: [4, 5, 6] },
          t1: { values: [4, 6, 10] },
          d2: { values: [10, 20, 30] },
          d3: { values: [4, 6, 10] },
          t2: "t1 + d2",
          t3: "t2 + d3",
          x: "(v0 + v1) / 2 * t1 + v1 * d2 + v1 * d3 / 2",
        },
        where: ["x == round(x)", "(v0 + v1) * t3 / 2 != x"],
        distractors: ["v1 * t3", "v1 * d2", "(v0 + v1) * t3 / 2", "v1 * t3 / 2", "v1 * d2 + v1 * (t1 + d3)"],
        text: {
          tr: "Bir kürek teknesinin hızı çeşitli anlarda ölçülerek tabloya yazılmıştır. Ölçüm anları arasında hız düzgün değişmektedir. Tekne 0–{t3} s aralığında kaç metre yer değiştirir?",
          en: "The velocity of a rowing boat was measured at several instants and written in the table. Between the instants the velocity changes uniformly. What is the boat's displacement in metres between 0 and {t3} s?",
          de: "Die Geschwindigkeit eines Ruderboots wurde zu mehreren Zeitpunkten gemessen (Tabelle). Zwischen den Messzeitpunkten ändert sie sich gleichmäßig. Wie groß ist die Verschiebung des Boots zwischen 0 und {t3} s in Metern?",
        },
        figure: (v, f) => {
          const s = f.svg(340, 82);
          s.add(f.table(10, 8, [100, 55, 55, 55, 55], 32, [
            [f.t({ tr: "Zaman (s)", en: "Time (s)", de: "Zeit (s)" }), "0", f.n(v.t1), f.n(v.t2), f.n(v.t3)],
            [f.t({ tr: "Hız (m/s)", en: "Velocity (m/s)", de: "Geschw. (m/s)" }), f.n(v.v0), f.n(v.v1), f.n(v.v1), "0"],
          ]));
          return s;
        },
        steps: {
          tr: ["Hız düzgün değiştiği için her aralıkta yol = ortalama hız · süre.", "0–{t1} s: ({v0} + {v1}) / 2 · {t1} = {=(v0+v1)/2*t1} m; {t1}–{t2} s: {v1} · {d2} = {=v1*d2} m; {t2}–{t3} s: ({v1} + 0) / 2 · {d3} = {=v1*d3/2} m.", "Toplam: {x} m."],
          en: ["The velocity changes uniformly, so in each interval distance = mean velocity · time.", "0–{t1} s: ({v0} + {v1}) / 2 · {t1} = {=(v0+v1)/2*t1} m; {t1}–{t2} s: {v1} · {d2} = {=v1*d2} m; {t2}–{t3} s: ({v1} + 0) / 2 · {d3} = {=v1*d3/2} m.", "Total: {x} m."],
          de: ["Die Geschwindigkeit ändert sich gleichmäßig, also in jedem Intervall Weg = mittlere Geschwindigkeit · Zeit.", "0–{t1} s: ({v0} + {v1}) / 2 · {t1} = {=(v0+v1)/2*t1} m; {t1}–{t2} s: {v1} · {d2} = {=v1*d2} m; {t2}–{t3} s: ({v1} + 0) / 2 · {d3} = {=v1*d3/2} m.", "Summe: {x} m."],
        },
      },
      { // 4: test dronu, ortalama hız sorulur
        vars: {
          v0: 0,
          v1: { values: [4, 5, 6, 8, 10] },
          t1: { values: [2, 3, 4] },
          d2: { values: [4, 5, 6, 8, 10] },
          d3: { values: [2, 3, 4] },
          t2: "t1 + d2",
          t3: "t2 + d3",
          x: "v1 * t1 / 2 + v1 * d2 + v1 * d3 / 2",
        },
        where: ["(x * 10) % t3 == 0", "round(v1 / 2, 1) != round(x / t3, 1)", "t1 != d3", "d2 != t1 + d3"],
        answer: "x / t3",
        unit: "m/s",
        decimals: 1,
        distractors: ["v1 / 2", "v1", "x / d2", "v1 * d2 / t3", "x / (t3 - t1)", "x / t2"],
        text: {
          tr: "Yatay doğrultuda düz bir çizgide test uçuşu yapan bir dronun hız–zaman grafiği şekildeki gibidir. Dronun 0–{t3} s aralığındaki ortalama hızı kaç m/s'dir?",
          en: "The velocity–time graph of a drone on a horizontal straight-line test flight is shown. What is its average velocity between 0 and {t3} s in m/s?",
          de: "Das Geschwindigkeit-Zeit-Diagramm einer Drohne bei einem waagerechten, geradlinigen Testflug ist abgebildet. Wie groß ist ihre Durchschnittsgeschwindigkeit zwischen 0 und {t3} s in m/s?",
        },
        figure: (v, f) => {
          const s = f.svg(380, 210);
          s.add(f.dron(40, 40, ""), f.arrow(58, 40, 84, 40, "acc"));
          s.add(f.graph({
            x: 120, y: 30, w: 200, h: 140, xmax: v.t3 + 1, ymax: v.v1 * 1.3,
            xticks: [v.t1, v.t2, v.t3], yticks: [v.v1], fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: "t (s)", yLabel: f.t({ tr: "Hız (m/s)", en: "Velocity (m/s)", de: "Geschw. (m/s)" }),
            pts: [[0, 0], [v.t1, v.v1], [v.t2, v.v1], [v.t3, 0]],
          }));
          return s;
        },
        steps: {
          tr: ["Yer değiştirme = alan: ½ · {v1} · {t1} + {v1} · {d2} + ½ · {v1} · {d3} = {x} m.", "Ortalama hız = yer değiştirme / toplam süre = {x} / {t3}.", "= {=x/t3:1} m/s. (En büyük hızın yarısı ya da en büyük hız değildir.)"],
          en: ["Displacement = area: ½ · {v1} · {t1} + {v1} · {d2} + ½ · {v1} · {d3} = {x} m.", "Average velocity = displacement / total time = {x} / {t3}.", "= {=x/t3:1} m/s. (It is neither half of the top speed nor the top speed.)"],
          de: ["Verschiebung = Fläche: ½ · {v1} · {t1} + {v1} · {d2} + ½ · {v1} · {d3} = {x} m.", "Durchschnittsgeschwindigkeit = Verschiebung / Gesamtzeit = {x} / {t3}.", "= {=x/t3:1} m/s. (Weder die halbe noch die volle Höchstgeschwindigkeit.)"],
        },
      },
      { // 5: motosiklet kırmızı ışıkta fren; yalnız frenleme bölümündeki yol
        vars: {
          v0: { values: [0, 5] },
          v1: { values: [10, 12, 15, 20] },
          t1: { values: [2, 4] },
          d2: { values: [3, 4, 5] },
          d3: { values: [2, 3, 4, 5] },
          t2: "t1 + d2",
          t3: "t2 + d3",
          x: "v1 * d3 / 2",
        },
        where: "x == round(x)",
        distractors: ["v1 * d3", "v1 * d2", "(v0 + v1) / 2 * t1 + v1 * d2 + v1 * d3 / 2", "v1 * d3 / 4", "v1 * t3 / 2"],
        text: {
          tr: "Bir motosikletin hız–zaman grafiği şekildeki gibidir; sürücü t = {t2} s anında kırmızı ışığı görüp frene basıyor ve motosiklet t = {t3} s anında duruyor. Motosiklet fren yaptığı sürede kaç metre yol alır?",
          en: "The velocity–time graph of a motorbike is shown; at t = {t2} s the rider sees a red light and brakes, and the bike stops at t = {t3} s. How many metres does the bike travel while braking?",
          de: "Das Geschwindigkeit-Zeit-Diagramm eines Motorrads ist abgebildet; bei t = {t2} s sieht der Fahrer eine rote Ampel und bremst, bei t = {t3} s steht das Motorrad. Wie viele Meter legt es während des Bremsens zurück?",
        },
        figure: (v, f) => {
          const s = f.svg(350, 220);
          s.add(f.graph({
            x: 50, y: 40, w: 240, h: 140, xmax: v.t3 + 1, ymax: v.v1 * 1.25,
            xticks: [v.t1, v.t2, v.t3], yticks: [v.v0, v.v1].filter((y) => y), fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: "t (s)", yLabel: f.t({ tr: "Hız (m/s)", en: "Velocity (m/s)", de: "Geschw. (m/s)" }),
            pts: [[0, v.v0], [v.t1, v.v1], [v.t2, v.v1], [v.t3, 0]],
          }));
          const X = (t) => 50 + (t / (v.t3 + 1)) * 240;
          s.add(f.text((X(v.t2) + X(v.t3)) / 2, 22, f.t({ tr: "fren", en: "braking", de: "Bremsen" }), { cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Fren bölümü {t2}–{t3} s: hız {v1} m/s'den 0'a düzgün azalıyor.", "Bu bölümdeki yol, grafikteki üçgenin alanıdır: ½ · {v1} · {d3}.", "= {x} m."],
          en: ["Braking interval {t2}–{t3} s: the velocity drops uniformly from {v1} m/s to 0.", "The distance is the area of that triangle: ½ · {v1} · {d3}.", "= {x} m."],
          de: ["Bremsphase {t2}–{t3} s: Die Geschwindigkeit sinkt gleichmäßig von {v1} m/s auf 0.", "Der Weg ist die Fläche dieses Dreiecks: ½ · {v1} · {d3}.", "= {x} m."],
        },
      },
    ],

  });

  QB.add({
    id: "fiz-hareket-vt-ortalama",
    subject: "fizik",
    topic: "hareket",
    grade: 9,
    level: 3,
    vars: {
      v1: { values: [10, 15, 20, 25, 30] },
      v2: { values: [5, 10, 15, 20] },
      t1: { values: [2, 3, 4, 5, 6] },
      dt: { values: [1, 2, 3, 4] },
      t2: "t1 + dt",
      disp: "v1 * t1 - v2 * dt",
    },
    where: ["disp > 0", "disp % t2 == 0", "abs(v1 - v2) / 2 != disp / t2", "(v1 + v2) / 2 != disp / t2"],
    answer: "disp / t2",
    decimals: 1,
    unit: "m/s",
    distractors: ["(v1 * t1 + v2 * dt) / t2", "disp / t1", "(v1 + v2) / 2", "abs(v1 - v2) / 2", "disp / dt", "v1 * t1 / t2"],
    text: {
      tr: "Doğrusal bir yolda hareket eden bir aracın hız–zaman grafiği şekildeki gibidir. Aracın 0–{t2} s aralığındaki <b>ortalama hızının</b> büyüklüğü kaç m/s'dir?",
      en: "The velocity–time graph of a car moving along a straight road is shown. What is the magnitude of the car's <b>average velocity</b> between 0 and {t2} s in m/s?",
      de: "Das Geschwindigkeit-Zeit-Diagramm eines Autos auf einer geraden Straße ist abgebildet. Wie groß ist der Betrag seiner <b>Durchschnittsgeschwindigkeit</b> zwischen 0 und {t2} s in m/s?",
    },
    figure: (v, f) => {
      const s = f.svg(f.dimHalo ? 360 : 340, 230);
      s.add(f.graph({
        x: 50, y: 30, w: 240, h: 160, xmax: v.t2 + 1, ymin: -v.v2 * 1.4, ymax: v.v1 * 1.3,
        xticks: [v.t1, v.t2], yticks: [v.v1, -v.v2], fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: f.t(T.t), ...(f.dimHalo ? { xLabelDx: 28 } : {}), yLabel: f.t(T.v), pts: [[0, v.v1], [v.t1, v.v1], [v.t1, -v.v2], [v.t2, -v.v2]],
      }));
      return s;
    },    // Kurgular: net yer değiştirme / toplam süre; geri dönülen bir bölüm hep var.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      vars: {
        v1: { values: [10, 20, 30] },
        v2: { values: [10, 20] },
        t1: { values: [2, 4, 6] },
        dt: { values: [2, 4] },
        t2: "t1 + dt",
        disp: "v1 * t1 - v2 * dt",
      },
      where: ["disp > 0", "disp % t2 == 0"],
      distractors: ["(v1 * t1 + v2 * dt) / t2", "(v1 - v2) / 2", "(v1 + v2) / 2", "disp / t1"],
      decimals: undefined,
    },
    scenarios: [
      {}, // 1: araç, hız–zaman grafiği (ana şablon)
      { // 2: asansör, arada bekleme; düşey grafik + bina kesiti
        vars: {
          v1: { values: [1, 2, 3, 4] },
          v2: { values: [1, 2, 3] },
          t1: { values: [4, 5, 6, 8, 10] },
          p: { values: [2, 3, 4] },
          dt: { values: [2, 3, 4, 6] },
          t2: "t1 + p + dt",
          disp: "v1 * t1 - v2 * dt",
        },
        where: ["disp > 0", "(disp * 10) % t2 == 0", "round(disp / (t1 + dt), 1) != round(disp / t2, 1)", "round((v1 + v2) / 2, 1) != round(disp / t2, 1)"],
        distractors: ["(v1 * t1 + v2 * dt) / t2", "disp / (t1 + dt)", "(v1 + v2) / 2", "v1 * t1 / t2", "disp / t1"],
        decimals: 1,
        text: T3(
          "Bir binadaki asansörün düşey hız–zaman grafiği şekildeki gibidir (yukarı yön +). Asansörün 0–{t2} s aralığındaki <b>ortalama hızının</b> büyüklüğü kaç m/s'dir?",
          "The vertical velocity–time graph of a lift in a building is shown (upwards is +). What is the magnitude of the lift's <b>average velocity</b> between 0 and {t2} s in m/s?",
          "Das Diagramm zeigt die vertikale Geschwindigkeit eines Aufzugs in einem Gebäude über der Zeit (nach oben +). Wie groß ist der Betrag seiner <b>Durchschnittsgeschwindigkeit</b> zwischen 0 und {t2} s in m/s?",
        ),
        figure: (v, f) => {
          const s = f.svg(380, 230);
          s.add(f.rect(14, 30, 50, 170, "thin"), f.line(39, 30, 39, 200, "dash"), f.rect(22, 110, 34, 34, "obj", 2), f.line(39, 110, 39, 30));
          s.add(f.arrow(76, 120, 76, 80), f.text(76, 70, "+"), f.text(39, 214, f.t({ tr: "asansör", en: "lift", de: "Aufzug" }), { cls: "mut", size: 11 }));
          s.add(f.graph({
            x: 120, y: 30, w: 200, h: 160, xmax: v.t2 + 1, ymin: -v.v2 * 1.5, ymax: v.v1 * 1.3,
            xticks: [v.t1, v.t1 + v.p, v.t2], yticks: [v.v1, -v.v2], fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: f.t(T.t), yLabel: f.t(T.v),
            pts: [[0, v.v1], [v.t1, v.v1], [v.t1, 0], [v.t1 + v.p, 0], [v.t1 + v.p, -v.v2], [v.t2, -v.v2]],
          }));
          return s;
        },
        steps: {
          tr: ["0–{t1} s: +{v1} m/s → Δy₁ = {v1} · {t1} = +{=v1*t1} m (yukarı).", "{t1}–{=t1+p} s: hız 0, asansör bekliyor → Δy = 0.", "{=t1+p}–{t2} s: −{v2} m/s → Δy₂ = −{v2} · {dt} = −{=v2*dt} m (aşağı).", "Toplam yer değiştirme: {=v1*t1} − {=v2*dt} = {disp} m.", "Ortalama hız = {disp} / {t2} = {=disp/t2:2} m/s. Bekleme süresi de toplam süreye girer; yalnız hareketli süreye ({=t1+dt} s) bölmek yanlıştır."],
          en: ["0–{t1} s: +{v1} m/s → Δy₁ = {v1} · {t1} = +{=v1*t1} m (up).", "{t1}–{=t1+p} s: velocity 0, the lift waits → Δy = 0.", "{=t1+p}–{t2} s: −{v2} m/s → Δy₂ = −{v2} · {dt} = −{=v2*dt} m (down).", "Total displacement: {=v1*t1} − {=v2*dt} = {disp} m.", "Average velocity = {disp} / {t2} = {=disp/t2:2} m/s. The waiting time counts too; dividing only by the moving time ({=t1+dt} s) is wrong."],
          de: ["0–{t1} s: +{v1} m/s → Δy₁ = {v1} · {t1} = +{=v1*t1} m (nach oben).", "{t1}–{=t1+p} s: Geschwindigkeit 0, der Aufzug wartet → Δy = 0.", "{=t1+p}–{t2} s: −{v2} m/s → Δy₂ = −{v2} · {dt} = −{=v2*dt} m (nach unten).", "Gesamtverschiebung: {=v1*t1} − {=v2*dt} = {disp} m.", "Durchschnittsgeschwindigkeit = {disp} / {t2} = {=disp/t2:2} m/s. Die Wartezeit zählt mit; nur durch die Fahrzeit ({=t1+dt} s) zu teilen ist falsch."],
        },
      },
      { // 3: yüzücü, havuz kuşbakışı; uzunluk ve süreler verilir
        vars: {
          L: { values: [25, 50] },
          t1: { values: [20, 25, 30, 40, 50] },
          x2: { values: [5, 10, 15, 20] },
          dt: { values: [5, 10, 15, 20] },
          v1: "L / t1",
          v2: "x2 / dt",
          t2: "t1 + dt",
          disp: "L - x2",
        },
        where: ["x2 < L", "v1 >= 0.5", "v1 <= 2.5", "v2 <= 2", "(disp * 10) % t2 == 0", "round((v1 + v2) / 2, 2) != round(disp / t2, 2)"],
        distractors: ["(L + x2) / t2", "L / t2", "disp / t1", "L / t1", "(v1 + v2) / 2"],
        decimals: 2,
        text: T3(
          "{L} m uzunluğundaki bir havuzda yüzen bir yüzücü, A kenarından karşı kenara {t1} s'de varıyor. Duvara dokunup hemen geri dönüyor ve {dt} s içinde {x2} m geri yüzüyor (şekil). Yüzücünün bu {t2} s'lik hareketteki <b>ortalama hızının</b> büyüklüğü kaç m/s'dir?",
          "A swimmer in a {L} m pool swims from edge A to the opposite edge in {t1} s, touches the wall, turns at once and swims back {x2} m in {dt} s (see figure). What is the magnitude of the swimmer's <b>average velocity</b> over these {t2} s in m/s?",
          "Ein Schwimmer in einem {L} m langen Becken schwimmt in {t1} s vom Rand A zum gegenüberliegenden Rand, schlägt an, wendet sofort und schwimmt in {dt} s {x2} m zurück (siehe Abbildung). Wie groß ist der Betrag seiner <b>Durchschnittsgeschwindigkeit</b> für diese {t2} s in m/s?",
        ),
        figure: (v, f) => {
          const s = f.svg(360, 150);
          const X = (m) => 40 + (m / v.L) * 280;
          s.add(f.rect(40, 24, 280, 92, "liq"), f.rect(40, 24, 280, 92, "thin"), f.dashed(40, 70, 320, 70));
          s.add(f.line(40, 24, 40, 116, "ln thick"), f.line(320, 24, 320, 116, "ln thick"), f.text(28, 70, "A"));
          s.add(f.arrow(46, 48, 314, 48, "acc"), f.text(180, 38, f.$("t1") + " s", { cls: "mut" }));
          s.add(f.arrow(314, 92, X(v.L - v.x2), 92, "acc"), f.text(X(v.L - v.x2) - 8, 92, f.$("x2") + " m · " + f.$("dt") + " s", { a: "end", cls: "mut" }));
          s.add(f.dimH(40, 320, 132, f.$("L") + " m", true));
          return s;
        },
        steps: {
          tr: ["Ortalama hız, yer değiştirmenin toplam süreye oranıdır; yer değiştirme yalnız başlangıç ve bitiş noktalarına bağlıdır.", "Yüzücü A'dan {L} m uzaklaşıp {x2} m geri dönüyor: net yer değiştirme {L} − {x2} = {disp} m.", "Toplam süre: {t1} + {dt} = {t2} s.", "Ortalama hız = {disp} / {t2} = {=disp/t2:2} m/s.", "Not: Alınan yol {=L+x2} m'dir; {=L+x2} / {t2} ortalama sürati verir, ortalama hızı değil."],
          en: ["Average velocity is displacement divided by total time; displacement depends only on the start and end points.", "The swimmer goes {L} m away from A and comes back {x2} m: net displacement {L} − {x2} = {disp} m.", "Total time: {t1} + {dt} = {t2} s.", "Average velocity = {disp} / {t2} = {=disp/t2:2} m/s.", "Note: the distance swum is {=L+x2} m; {=L+x2} / {t2} is the average speed, not the average velocity."],
          de: ["Die Durchschnittsgeschwindigkeit ist Verschiebung durch Gesamtzeit; die Verschiebung hängt nur von Anfangs- und Endpunkt ab.", "Der Schwimmer entfernt sich {L} m von A und schwimmt {x2} m zurück: Verschiebung {L} − {x2} = {disp} m.", "Gesamtzeit: {t1} + {dt} = {t2} s.", "Durchschnittsgeschwindigkeit = {disp} / {t2} = {=disp/t2:2} m/s.", "Hinweis: Der Weg ist {=L+x2} m; {=L+x2} / {t2} ist die mittlere Bahngeschwindigkeit, nicht die Durchschnittsgeschwindigkeit."],
        },
      },
      { // 4: depo robotu, hız tablosu (zaman aralıkları)
        vars: {
          v1: { values: [0.5, 1, 1.5, 2, 2.5] },
          v2: { values: [0.5, 1, 1.5, 2] },
          t1: { values: [4, 5, 6, 8, 10, 12] },
          dt: { values: [2, 3, 4, 5, 6] },
          t2: "t1 + dt",
          disp: "v1 * t1 - v2 * dt",
        },
        where: ["disp > 0", "round(disp * 100) % t2 == 0", "round((v1 + v2) / 2, 2) != round(disp / t2, 2)"],
        distractors: ["(v1 * t1 + v2 * dt) / t2", "(v1 + v2) / 2", "disp / t1", "v1 * t1 / t2", "disp / dt", "(v1 * t1 + v2 * dt) / t1"],
        decimals: 2,
        text: T3(
          "Bir depoda ray üzerinde hareket eden bir taşıma robotunun hızı, zaman aralıklarına göre tabloda verilmiştir (doğu yönü +). Robotun 0–{t2} s aralığındaki <b>ortalama hızının</b> büyüklüğü kaç m/s'dir?",
          "The velocity of a transport robot moving on a rail in a warehouse is given in the table for each time interval (east is +). What is the magnitude of the robot's <b>average velocity</b> between 0 and {t2} s in m/s?",
          "Die Tabelle gibt die Geschwindigkeit eines Transportroboters auf einer Schiene in einem Lager für jedes Zeitintervall an (Osten +). Wie groß ist der Betrag seiner <b>Durchschnittsgeschwindigkeit</b> zwischen 0 und {t2} s in m/s?",
        ),
        figure: (v, f) => {
          const s = f.svg(330, 82);
          s.add(f.table(10, 8, [130, 90, 90], 32, [
            [f.t({ tr: "Zaman aralığı (s)", en: "Time interval (s)", de: "Zeitintervall (s)" }), "0 – " + f.n(v.t1), f.n(v.t1) + " – " + f.n(v.t2)],
            [f.t({ tr: "Hız (m/s)", en: "Velocity (m/s)", de: "Geschw. (m/s)" }), "+" + f.n(v.v1), f.n(-v.v2)],
          ]));
          return s;
        },
        steps: {
          tr: ["0–{t1} s: Δx₁ = {v1} · {t1} = +{=v1*t1} m (doğuya).", "{t1}–{t2} s: Δx₂ = −{v2} · {dt} = −{=v2*dt} m (batıya).", "Toplam yer değiştirme: {=v1*t1} − {=v2*dt} = {disp} m.", "Ortalama hız = {disp} / {t2} = {=disp/t2:2} m/s.", "Not: Süreler farklı olduğundan hızların ortalamasını almak ortalama hızı vermez."],
          en: ["0–{t1} s: Δx₁ = {v1} · {t1} = +{=v1*t1} m (east).", "{t1}–{t2} s: Δx₂ = −{v2} · {dt} = −{=v2*dt} m (west).", "Total displacement: {=v1*t1} − {=v2*dt} = {disp} m.", "Average velocity = {disp} / {t2} = {=disp/t2:2} m/s.", "Note: the intervals have different lengths, so averaging the two velocities does not give the average velocity."],
          de: ["0–{t1} s: Δx₁ = {v1} · {t1} = +{=v1*t1} m (nach Osten).", "{t1}–{t2} s: Δx₂ = −{v2} · {dt} = −{=v2*dt} m (nach Westen).", "Gesamtverschiebung: {=v1*t1} − {=v2*dt} = {disp} m.", "Durchschnittsgeschwindigkeit = {disp} / {t2} = {=disp/t2:2} m/s.", "Hinweis: Die Intervalle sind verschieden lang; der Mittelwert der beiden Geschwindigkeiten ist nicht die Durchschnittsgeschwindigkeit."],
        },
      },
      { // 5: duvara çarpıp geri dönen top
        vars: {
          v1: { values: [2, 3, 4, 5, 6] },
          v2: { values: [1, 2, 3, 4] },
          t1: { values: [2, 3, 4, 5] },
          dt: { values: [1, 2, 3, 4] },
          t2: "t1 + dt",
          disp: "v1 * t1 - v2 * dt",
        },
        where: ["v2 < v1", "disp > 0", "(disp * 10) % t2 == 0", "round((v1 - v2) / 2, 1) != round(disp / t2, 1)", "round((v1 + v2) / 2, 1) != round(disp / t2, 1)", "round(v1 * t1 / t2, 1) != round(disp / t2, 1)"],
        distractors: ["(v1 * t1 + v2 * dt) / t2", "(v1 + v2) / 2", "(v1 - v2) / 2", "disp / t1", "v1 * t1 / t2", "disp / dt"],
        decimals: 1,
        text: T3(
          "Düz bir koridorda yuvarlanan bir top, {v1} m/s sabit süratle {t1} s yuvarlanarak duvara çarpıyor ve {v2} m/s süratle geri dönerek {dt} s daha yuvarlanıyor. Çarpışma süresi önemsiz olduğuna göre topun 0–{t2} s aralığındaki <b>ortalama hızının</b> büyüklüğü kaç m/s'dir?",
          "A ball rolling along a straight corridor rolls for {t1} s at a constant {v1} m/s, hits a wall and rolls back at {v2} m/s for another {dt} s. The collision time is negligible. What is the magnitude of the ball's <b>average velocity</b> between 0 and {t2} s in m/s?",
          "Ein Ball rollt in einem geraden Flur {t1} s lang mit konstant {v1} m/s, prallt gegen eine Wand und rollt dann {dt} s lang mit {v2} m/s zurück. Die Stoßdauer ist vernachlässigbar. Wie groß ist der Betrag seiner <b>Durchschnittsgeschwindigkeit</b> zwischen 0 und {t2} s in m/s?",
        ),
        figure: (v, f) => {
          const s = f.svg(360, 140);
          const back = Math.max(22, 250 * (v.v2 * v.dt) / (v.v1 * v.t1));
          s.add(f.ground(10, 320, 122), f.rect(320, 20, 14, 102, "obj"));
          for (let y = 26; y < 120; y += 12) s.add(f.line(334, y, 342, y - 6, "thin"));
          s.add(f.circle(50, 110, 11), f.circle(310 - back, 110, 11, "ghost"));
          s.add(f.arrow(56, 46, 312, 46, "acc"), f.text(184, 34, f.$("v1") + " m/s · " + f.$("t1") + " s", { cls: "mut" }));
          s.add(f.arrow(312, 78, 312 - back, 78, "acc"), f.text(304 - back, 78, f.$("v2") + " m/s · " + f.$("dt") + " s", { a: "end", cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Duvara doğru yönü + alalım. Gidiş: Δx₁ = {v1} · {t1} = +{=v1*t1} m.", "Dönüş: Δx₂ = −{v2} · {dt} = −{=v2*dt} m.", "Net yer değiştirme: {=v1*t1} − {=v2*dt} = {disp} m.", "Ortalama hız = {disp} / {t2} = {=disp/t2:2} m/s.", "Not: {=v1*t1+v2*dt} m alınan yoldur; ortalama hız için geri dönüş çıkarılır."],
          en: ["Take the direction towards the wall as +. Out: Δx₁ = {v1} · {t1} = +{=v1*t1} m.", "Back: Δx₂ = −{v2} · {dt} = −{=v2*dt} m.", "Net displacement: {=v1*t1} − {=v2*dt} = {disp} m.", "Average velocity = {disp} / {t2} = {=disp/t2:2} m/s.", "Note: {=v1*t1+v2*dt} m is the distance travelled; for the average velocity the way back is subtracted."],
          de: ["Richtung zur Wand +. Hinweg: Δx₁ = {v1} · {t1} = +{=v1*t1} m.", "Rückweg: Δx₂ = −{v2} · {dt} = −{=v2*dt} m.", "Verschiebung: {=v1*t1} − {=v2*dt} = {disp} m.", "Durchschnittsgeschwindigkeit = {disp} / {t2} = {=disp/t2:2} m/s.", "Hinweis: {=v1*t1+v2*dt} m ist der Weg; für die Durchschnittsgeschwindigkeit wird der Rückweg abgezogen."],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-hareket-karsilasma",
    subject: "fizik",
    topic: "hareket",
    grade: 9,
    level: 2,
    vars: {
      vK: { values: [10, 15, 20, 25] },
      vL: { values: [5, 10, 15, 20] },
      t: { min: 2, max: 12 },
      d: "(vK + vL) * t",
    },
    where: "vK != vL",
    answer: "t",
    unit: "s",
    decimals: 1,
    distractors: ["d / vK", "d / vL", "2 * t", "d / (vK + vL) / 2", "d / abs(vK - vL)"],
    text: {
      tr: "Aralarında {d} m uzaklık bulunan K ve L araçları, aynı anda birbirlerine doğru sırasıyla {vK} m/s ve {vL} m/s sabit hızlarla harekete başlıyor. Araçlar kaç saniye sonra karşılaşır?",
      en: "Cars K and L, {d} m apart, start moving towards each other at the same moment with constant speeds of {vK} m/s and {vL} m/s. After how many seconds do they meet?",
      de: "Die Autos K und L sind {d} m voneinander entfernt und fahren gleichzeitig mit den konstanten Geschwindigkeiten {vK} m/s und {vL} m/s aufeinander zu. Nach wie vielen Sekunden treffen sie sich?",
    },
    figure: (v, f) => twoCars(v, f, false),
    // Kurgular: zıt yönde birbirine yaklaşma (yaklaşma hızı = hızların toplamı); bağlam, istenen ve şekil değişir.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      distractors: ["d / vK", "d / vL", "2 * t", "d / (vK + vL) / 2"],
      where: undefined,
      decimals: undefined,
    },
    scenarios: [
      {}, // 1: yolda iki araç, karşılaşma süresi (ana şablon)
      { // 2: tünelin iki ucundan giren trenler, karşılaşma noktası
        vars: {
          vK: { values: [15, 20, 25, 30] },
          vL: { values: [10, 15, 20] },
          t: { min: 10, max: 40, step: 5 },
          d: "(vK + vL) * t",
        },
        where: ["vK != vL", "d <= 2000", "vK != 2 * vL"],
        answer: "vK * t",
        unit: "m",
        distractors: ["vL * t", "d / 2", "d - vK * t / 2", "vK * d / vL", "(vK - vL) * t"],
        text: {
          tr: "Uzunluğu {d} m olan düz bir tünelin K ucundan {vK} m/s, L ucundan {vL} m/s sabit süratle iki tren aynı anda giriyor. Trenlerin boyları önemsiz olduğuna göre trenler tünelin K ucundan kaç metre uzakta karşılaşır?",
          en: "Two trains enter a straight tunnel of length {d} m at the same moment, one at end K at a constant {vK} m/s and one at end L at a constant {vL} m/s. Ignoring the trains' lengths, how many metres from end K do they meet?",
          de: "Zwei Züge fahren gleichzeitig in einen geraden, {d} m langen Tunnel ein, einer am Ende K mit konstant {vK} m/s, der andere am Ende L mit konstant {vL} m/s. Die Zuglängen sind vernachlässigbar. In welcher Entfernung (in Metern) vom Ende K begegnen sie sich?",
        },
        figure: (v, f) => {
          const s = f.svg(340, 110);
          s.add(f.path("M 40 80 L 40 40 Q 170 4 300 40 L 300 80", "ln"), f.line(10, 80, 330, 80));
          s.add(f.rect(44, 62, 40, 14, "obj", 3), f.arrow(90, 56, 120, 56, "acc"), f.text(105, 44, f.$("vK") + " m/s", { cls: "mut" }));
          s.add(f.rect(256, 62, 40, 14, "obj", 3), f.arrow(250, 56, 220, 56, "acc"), f.text(235, 44, f.$("vL") + " m/s", { cls: "mut" }));
          s.add(f.text(40, 94, "K"), f.text(300, 94, "L"), f.dimH(40, 300, 102, f.$("d") + " m", false));
          return s;
        },
        steps: {
          tr: ["Yaklaşma hızı: {vK} + {vL} = {=vK+vL} m/s.", "Karşılaşma süresi: t = {d} / {=vK+vL} = {t} s.", "K ucundan uzaklık = K'den giren trenin yolu: {vK} · {t} = {=vK*t} m."],
          en: ["Closing speed: {vK} + {vL} = {=vK+vL} m/s.", "Meeting time: t = {d} / {=vK+vL} = {t} s.", "Distance from K = distance of the train from K: {vK} · {t} = {=vK*t} m."],
          de: ["Annäherungsgeschwindigkeit: {vK} + {vL} = {=vK+vL} m/s.", "Begegnungszeit: t = {d} / {=vK+vL} = {t} s.", "Abstand von K = Weg des Zuges von K: {vK} · {t} = {=vK*t} m."],
        },
      },
      { // 3: göl üzerinde iki tekne, karşılaşmadan önceki uzaklık
        vars: {
          vK: { values: [3, 4, 5, 6] },
          vL: { values: [2, 3, 4, 5] },
          t: { values: [5, 8, 10, 12, 15, 20] },
        },
        where: "vK != vL",
        answer: "(vK + vL) * t",
        unit: "m",
        distractors: ["abs(vK - vL) * t", "vK * t", "(vK + vL) * t / 2", "vK * vL * t", "2 * (vK + vL) * t"],
        text: {
          tr: "Durgun bir gölde K ve L tekneleri aynı doğru üzerinde birbirlerine doğru {vK} m/s ve {vL} m/s sabit süratlerle ilerliyor ve bir süre sonra yan yana geliyor. Tekneler yan yana gelmeden {t} s önce aralarındaki uzaklık kaç metredir?",
          en: "On a calm lake boats K and L move towards each other along the same line at constant speeds of {vK} m/s and {vL} m/s, and after a while they pass side by side. How many metres apart were they {t} s before they came side by side?",
          de: "Auf einem ruhigen See fahren die Boote K und L auf derselben Linie mit konstant {vK} m/s und {vL} m/s aufeinander zu und treffen sich nach einiger Zeit. Wie viele Meter waren sie {t} s vor dem Treffen voneinander entfernt?",
        },
        figure: (v, f) => {
          const s = f.svg(340, 96);
          s.add(f.su(10, 330, 70), f.tekne(70, 66, "K"), f.tekne(270, 66, "L"));
          s.add(f.arrow(100, 40, 136, 40, "acc"), f.text(118, 26, f.$("vK") + " m/s", { cls: "mut" }), f.arrow(240, 40, 204, 40, "acc"), f.text(222, 26, f.$("vL") + " m/s", { cls: "mut" }));
          s.add(f.text(170, 88, f.t({ tr: "karşılaşmadan ", en: "", de: "" }) + f.$("t") + " s " + f.t({ tr: "önce", en: "before meeting", de: "vor dem Treffen" }), { cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Tekneler her saniye birbirine {vK} + {vL} = {=vK+vL} m yaklaşır.", "Son {t} s'de kapanan uzaklık, o anda aralarındaki uzaklıktır.", "{=vK+vL} · {t} = {=(vK+vL)*t} m."],
          en: ["Every second the boats get {vK} + {vL} = {=vK+vL} m closer.", "The gap closed in the last {t} s is exactly the gap at that moment.", "{=vK+vL} · {t} = {=(vK+vL)*t} m."],
          de: ["Jede Sekunde kommen sich die Boote um {vK} + {vL} = {=vK+vL} m näher.", "Der in den letzten {t} s geschlossene Abstand ist der Abstand zu diesem Zeitpunkt.", "{=vK+vL} · {t} = {=(vK+vL)*t} m."],
        },
      },
      { // 4: bina asansörleri, biri çıkıyor biri iniyor; karşılaşma yüksekliği
        vars: {
          vK: { values: [1, 2, 3] },
          vL: { values: [2, 3, 4] },
          t: { values: [4, 5, 6, 8, 10] },
          d: "(vK + vL) * t",
        },
        where: ["vK != vL", "d >= 20", "d <= 60", "vL != 2 * vK"],
        answer: "vK * t",
        unit: "m",
        distractors: ["vL * t", "d / 2", "d * vL / vK", "d - vK", "(vL - vK) * t"],
        text: {
          tr: "Yüksekliği {d} m olan bir binada yan yana iki asansör vardır. K asansörü zeminden {vK} m/s sabit hızla yukarı çıkmaya, L asansörü aynı anda çatı katından {vL} m/s sabit hızla aşağı inmeye başlıyor. İki asansör yerden kaç metre yükseklikte aynı hizaya gelir?",
          en: "A building {d} m high has two lifts side by side. Lift K starts upwards from the ground at a constant {vK} m/s and at the same moment lift L starts downwards from the top at a constant {vL} m/s. At what height above the ground (in metres) are the two lifts level?",
          de: "Ein {d} m hohes Gebäude hat zwei nebeneinanderliegende Aufzüge. Aufzug K fährt vom Boden mit konstant {vK} m/s nach oben, gleichzeitig fährt Aufzug L vom Dach mit konstant {vL} m/s nach unten. In welcher Höhe über dem Boden (in Metern) sind beide auf gleicher Höhe?",
        },
        figure: (v, f) => {
          const s = f.svg(260, 200);
          s.add(f.rect(60, 14, 120, 170, "thin"), f.line(120, 14, 120, 184, "dash"), f.ground(30, 220, 184));
          s.add(f.rect(72, 160, 36, 22, "obj", 2), f.text(90, 171, "K"), f.arrow(90, 154, 90, 120, "acc"), f.text(56, 136, f.$("vK") + " m/s", { cls: "mut", a: "end" }));
          s.add(f.rect(132, 16, 36, 22, "obj", 2), f.text(150, 27, "L"), f.arrow(150, 44, 150, 78, "acc"), f.text(150, 90, f.$("vL") + " m/s", { cls: "mut" }));
          s.add(f.dimV(206, 14, 184, f.$("d") + " m", false));
          return s;
        },
        steps: {
          tr: ["Asansörler arasındaki düşey uzaklık her saniye {vK} + {vL} = {=vK+vL} m azalır.", "Aynı hizaya gelme süresi: t = {d} / {=vK+vL} = {t} s.", "K'nin yüksekliği: {vK} · {t} = {=vK*t} m (kontrol: L {d} − {=vL*t} = {=d-vL*t} m)."],
          en: ["The vertical gap shrinks by {vK} + {vL} = {=vK+vL} m every second.", "Time until level: t = {d} / {=vK+vL} = {t} s.", "Height of K: {vK} · {t} = {=vK*t} m (check: L at {d} − {=vL*t} = {=d-vL*t} m)."],
          de: ["Der senkrechte Abstand nimmt pro Sekunde um {vK} + {vL} = {=vK+vL} m ab.", "Zeit bis gleiche Höhe: t = {d} / {=vK+vL} = {t} s.", "Höhe von K: {vK} · {t} = {=vK*t} m (Probe: L bei {d} − {=vL*t} = {=d-vL*t} m)."],
        },
      },
      { // 5: dairesel parkurda zıt yönde koşucular
        vars: {
          vK: { values: [3, 4, 5, 6] },
          vL: { values: [2, 3, 4] },
          d: { values: [200, 300, 400, 500, 600] },
        },
        where: ["vK != vL", "d % (vK + vL) == 0"],
        answer: "d / (vK + vL)",
        distractors: ["d / abs(vK - vL)", "d / vK", "d / (2 * (vK + vL))", "2 * d / (vK + vL)", "d / vL"],
        text: {
          tr: "Çevresi {d} m olan dairesel bir parkurda K ve L koşucuları aynı noktadan, aynı anda ve zıt yönlerde {vK} m/s ve {vL} m/s sabit süratlerle koşmaya başlıyor. Koşucular kaç saniye sonra ilk kez karşılaşır?",
          en: "On a circular track of circumference {d} m runners K and L start from the same point at the same moment in opposite directions with constant speeds of {vK} m/s and {vL} m/s. After how many seconds do they meet for the first time?",
          de: "Auf einer kreisförmigen Laufstrecke mit {d} m Umfang starten die Läufer K und L gleichzeitig am selben Punkt in entgegengesetzte Richtungen mit konstant {vK} m/s und {vL} m/s. Nach wie vielen Sekunden begegnen sie sich zum ersten Mal?",
        },
        figure: (v, f) => {
          const s = f.svg(320, 180);
          s.add(f.circle(110, 92, 66, "ln"), f.circle(110, 92, 48, "ln"), f.line(110, 18, 110, 50, "ln thick"));
          s.add(f.dot(104, 34, 4), f.text(98, 12, "K", { a: "end" }), f.dot(116, 34, 4), f.text(122, 12, "L", { a: "start" }));
          s.add(f.path("M 140 24 A 70 70 0 0 1 172 44", "acc"), f.arrow(168, 40, 175, 47, "acc", 8), f.path("M 80 24 A 70 70 0 0 0 48 44", "acc"), f.arrow(52, 40, 45, 47, "acc", 8));
          s.add(f.text(110, 171, f.t({ tr: "Çevre", en: "Circumference", de: "Umfang" }) + " = " + f.$("d") + " m", { size: 11 }));
          s.add(f.text(200, 70, "K: " + f.$("vK") + " m/s", { a: "start" }), f.text(200, 96, "L: " + f.$("vL") + " m/s", { a: "start" }));
          return s;
        },
        steps: {
          tr: ["Zıt yönde koşan iki koşucunun aldığı yolların toplamı bir tura ulaşınca karşılaşırlar: x_K + x_L = {d} m.", "Her saniye toplam {vK} + {vL} = {=vK+vL} m.", "t = {d} / {=vK+vL} = {=d/(vK+vL)} s."],
          en: ["Running in opposite directions they meet when their distances add up to one lap: x_K + x_L = {d} m.", "Together they cover {vK} + {vL} = {=vK+vL} m per second.", "t = {d} / {=vK+vL} = {=d/(vK+vL)} s."],
          de: ["In entgegengesetzter Richtung begegnen sie sich, wenn ihre Wege zusammen eine Runde ergeben: s_K + s_L = {d} m.", "Zusammen legen sie pro Sekunde {vK} + {vL} = {=vK+vL} m zurück.", "t = {d} / {=vK+vL} = {=d/(vK+vL)} s."],
        },
      },
    ],

  });

  QB.add({
    id: "fiz-hareket-yetisme",
    subject: "fizik",
    topic: "hareket",
    grade: 9,
    level: 3,
    vars: {
      vK: { values: [15, 20, 25, 30] },
      vL: { values: [5, 10, 15] },
      t: { min: 2, max: 10 },
      d: "(vK - vL) * t",
    },
    where: ["vK > vL", "vK != 2 * vL"],
    answer: "vK * t",
    unit: "m",
    distractors: ["d", "vL * t", "(vK + vL) * t", "vK * d / (vK + vL)", "2 * d"],
    text: {
      tr: "Doğrusal bir yolda aynı yönde sabit hızlarla giden K ve L araçlarının hızları sırasıyla {vK} m/s ve {vL} m/s'dir. Şekildeki anda K aracı, L aracının {d} m gerisindedir. K aracı L'ye yetişene kadar kaç metre yol alır?",
      en: "Cars K and L travel in the same direction along a straight road at constant speeds of {vK} m/s and {vL} m/s. At the moment shown, K is {d} m behind L. How many metres does K travel until it catches up with L?",
      de: "Die Autos K und L fahren auf einer geraden Straße in dieselbe Richtung mit den konstanten Geschwindigkeiten {vK} m/s und {vL} m/s. Im abgebildeten Moment ist K {d} m hinter L. Wie viele Meter legt K zurück, bis es L einholt?",
    },
    figure: (v, f) => twoCars(v, f, true),
    // Kurgular: aynı model (sabit hızla arkadan yetişme), farklı bağlam, bilinmeyen ve şekil.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      where: "vK > vL",
      distractors: ["d", "vL * t", "(vK + vL) * t", "d + vL * t * 2"],
    },
    scenarios: [
      {}, // 1: karayolunda iki araç (ana şablon)
      { // 2: koşucular, farklı kalkış anı
        vars: {
          vL: { values: [4, 5, 6] },
          vK: { values: [6, 7, 8, 9, 10] },
          t0: { values: [2, 3, 4, 5, 6, 8, 10] },
        },
        where: ["vK > vL", "vK != 2 * vL", "(vL * t0) % (vK - vL) == 0", "vK * vL * t0 / (vK - vL) <= 400"],
        answer: "vK * vL * t0 / (vK - vL)",
        distractors: ["vL * t0", "vK * t0", "vK * vL * t0 / (vK + vL)", "vL * vL * t0 / (vK - vL)", "(vK + vL) * t0"],
        text: T3(
          "Düz bir koşu pistinde L koşucusu başlangıç çizgisinden {vL} m/s sabit süratle koşmaya başlıyor. L'den {t0} s sonra K koşucusu aynı çizgiden, aynı yönde {vK} m/s sabit süratle koşmaya başlıyor. K, L'ye başlangıç çizgisinden kaç metre uzaklıkta yetişir?",
          "On a straight running track, runner L starts from the start line at a constant speed of {vL} m/s. {t0} s later, runner K starts from the same line in the same direction at a constant speed of {vK} m/s. How many metres from the start line does K catch up with L?",
          "Auf einer geraden Laufbahn startet Läufer L an der Startlinie mit der konstanten Geschwindigkeit {vL} m/s. {t0} s später startet Läufer K an derselben Linie in dieselbe Richtung mit konstant {vK} m/s. In welcher Entfernung (in Metern) von der Startlinie holt K den Läufer L ein?",
        ),
        figure: (v, f) => {
          const s = f.svg(360, 162);
          s.add(f.line(20, 50, 350, 50, "thin"), f.line(20, 102, 350, 102, "thin"), f.line(20, 154, 350, 154, "thin"));
          s.add(f.line(50, 46, 50, 158, "ln thick"), f.text(50, 36, f.t(START)));
          s.add(f.kosucu(200, 96, "L"), f.arrow(214, 74, 254, 74, "acc"), f.text(286, 74, f.$("vL") + " m/s", { cls: "mut" }));
          s.add(f.kosucu(76, 148, "K"), f.arrow(92, 126, 132, 126, "acc"), f.text(164, 126, f.$("vK") + " m/s", { cls: "mut" }));
          s.add(f.text(350, 20, f.t({ tr: "K'nin çıktığı an", en: "the moment K starts", de: "Moment, in dem K startet" }), { a: "end", cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["K çıktığında L {t0} s'dir koşmaktadır; aradaki uzaklık {vL} · {t0} = {=vL*t0} m'dir.", "K, L'ye {vK} − {vL} = {=vK-vL} m/s bağıl süratle yaklaşır; K çıktıktan sonra yetişme süresi {=vL*t0} / {=vK-vL} = {=vL*t0/(vK-vL)} s.", "Bu sürede K'nin aldığı yol {vK} · {=vL*t0/(vK-vL)} = {=vK*vL*t0/(vK-vL)} m; K çizgiden çıktığı için yetişme noktası çizgiden {=vK*vL*t0/(vK-vL)} m uzaktadır.", "Kontrol: L toplam {=t0+vL*t0/(vK-vL)} s koşar: {vL} · {=t0+vL*t0/(vK-vL)} = {=vK*vL*t0/(vK-vL)} m ✓"],
          en: ["When K starts, L has been running for {t0} s; the gap is {vL} · {t0} = {=vL*t0} m.", "K closes in at {vK} − {vL} = {=vK-vL} m/s; time to catch up after K starts: {=vL*t0} / {=vK-vL} = {=vL*t0/(vK-vL)} s.", "In this time K runs {vK} · {=vL*t0/(vK-vL)} = {=vK*vL*t0/(vK-vL)} m; K started at the line, so they meet {=vK*vL*t0/(vK-vL)} m from it.", "Check: L runs for {=t0+vL*t0/(vK-vL)} s in total: {vL} · {=t0+vL*t0/(vK-vL)} = {=vK*vL*t0/(vK-vL)} m ✓"],
          de: ["Beim Start von K läuft L schon {t0} s; der Abstand ist {vL} · {t0} = {=vL*t0} m.", "K holt mit {vK} − {vL} = {=vK-vL} m/s auf; Zeit bis zum Einholen nach dem Start von K: {=vL*t0} / {=vK-vL} = {=vL*t0/(vK-vL)} s.", "In dieser Zeit läuft K {vK} · {=vL*t0/(vK-vL)} = {=vK*vL*t0/(vK-vL)} m; K startete an der Linie, also treffen sie sich {=vK*vL*t0/(vK-vL)} m davon entfernt.", "Probe: L läuft insgesamt {=t0+vL*t0/(vK-vL)} s: {vL} · {=t0+vL*t0/(vK-vL)} = {=vK*vL*t0/(vK-vL)} m ✓"],
        },
      },
      { // 3: paralel ray ve yolda tren–otobüs, tren boyu hesaba katılır
        vars: {
          vK: { values: [20, 25, 30] },
          vL: { values: [10, 15] },
          d: { values: [20, 30, 40, 50, 60] },
          Lt: { values: [60, 80, 100, 120, 150] },
        },
        where: ["vK > vL", "vK != 2 * vL", "(d + Lt) % (vK - vL) == 0"],
        answer: "vK * (d + Lt) / (vK - vL)",
        distractors: ["vK * d / (vK - vL)", "vL * (d + Lt) / (vK - vL)", "d + Lt", "vK * (d + Lt) / (vK + vL)", "vK * Lt / (vK - vL)", "(d + Lt) * vK / vL"],
        text: T3(
          "Birbirine paralel demiryolu ve karayolunda bir tren {vK} m/s, bir otobüs {vL} m/s sabit hızla aynı yönde gidiyor. Trenin boyu {Lt} m, otobüsün boyu önemsizdir. Şekildeki anda trenin ön ucu otobüsün {d} m gerisindedir. Trenin arka ucu otobüsün hizasına gelene kadar tren kaç metre yol alır?",
          "On a railway running parallel to a road, a train moves at a constant {vK} m/s and a bus at a constant {vL} m/s in the same direction. The train is {Lt} m long; the bus's length is negligible. At the moment shown, the front of the train is {d} m behind the bus. How many metres does the train travel until its rear end is level with the bus?",
          "Auf einer Bahnstrecke parallel zu einer Straße fahren ein Zug mit konstant {vK} m/s und ein Bus mit konstant {vL} m/s in dieselbe Richtung. Der Zug ist {Lt} m lang, die Länge des Busses ist vernachlässigbar. Im abgebildeten Moment ist die Zugspitze {d} m hinter dem Bus. Wie viele Meter legt der Zug zurück, bis sein Ende auf gleicher Höhe mit dem Bus ist?",
        ),
        figure: (v, f) => {
          const s = f.svg(360, 168);
          s.add(f.line(10, 52, 350, 52), f.line(10, 58, 350, 58));
          for (let x = 16; x < 350; x += 14) s.add(f.line(x, 50, x, 60, "thin"));
          s.add(f.rect(30, 26, 110, 22, "obj", 4));
          for (let x = 38; x < 130; x += 18) s.add(f.rect(x, 31, 11, 8, "thin"));
          s.add(f.circle(45, 49, 3), f.circle(75, 49, 3), f.circle(105, 49, 3), f.circle(128, 49, 3));
          s.add(f.arrow(90, 16, 130, 16, "acc"), f.text(136, 16, f.$("vK") + " m/s", { cls: "mut", a: "start" }), f.text(30, 14, f.t(TRAIN), { a: "start", size: 11 }));
          s.add(f.dimH(30, 140, 70, f.$("Lt") + " m", true));
          s.add(f.line(10, 130, 350, 130));
          s.add(f.rect(230, 108, 44, 18, "obj", 3), f.rect(236, 112, 8, 6, "thin"), f.rect(248, 112, 8, 6, "thin"), f.rect(260, 112, 8, 6, "thin"), f.circle(240, 127, 3), f.circle(264, 127, 3));
          s.add(f.arrow(282, 104, 318, 104, "acc"), f.text(300, 92, f.$("vL") + " m/s", { cls: "mut" }), f.text(252, 100, f.t(BUS), { size: 11 }));
          s.add(f.dashed(140, 48, 140, 150), f.dimH(140, 230, 150, f.$("d") + " m", true));
          return s;
        },
        steps: {
          tr: ["Trenin arka ucu otobüse yetişmelidir. Arka uç başlangıçta otobüsün {d} + {Lt} = {=d+Lt} m gerisindedir.", "Bağıl hız: {vK} − {vL} = {=vK-vL} m/s → süre t = {=d+Lt} / {=vK-vL} = {=(d+Lt)/(vK-vL)} s.", "Trenin aldığı yol: {vK} · {=(d+Lt)/(vK-vL)} = {=vK*(d+Lt)/(vK-vL)} m.", "Dikkat: Yalnız {d} m kullanılırsa trenin ön ucunun otobüse yetiştiği an bulunur; tren boyu da kapanmalıdır."],
          en: ["The rear of the train must reach the bus. Initially the rear is {d} + {Lt} = {=d+Lt} m behind the bus.", "Relative speed: {vK} − {vL} = {=vK-vL} m/s → time t = {=d+Lt} / {=vK-vL} = {=(d+Lt)/(vK-vL)} s.", "Distance travelled by the train: {vK} · {=(d+Lt)/(vK-vL)} = {=vK*(d+Lt)/(vK-vL)} m.", "Careful: using only {d} m gives the moment the front reaches the bus; the train's length must be covered as well."],
          de: ["Das Zugende muss den Bus erreichen. Anfangs ist das Ende {d} + {Lt} = {=d+Lt} m hinter dem Bus.", "Relativgeschwindigkeit: {vK} − {vL} = {=vK-vL} m/s → Zeit t = {=d+Lt} / {=vK-vL} = {=(d+Lt)/(vK-vL)} s.", "Strecke des Zuges: {vK} · {=(d+Lt)/(vK-vL)} = {=vK*(d+Lt)/(vK-vL)} m.", "Achtung: Nur mit {d} m erhält man den Moment, in dem die Zugspitze den Bus erreicht; auch die Zuglänge muss aufgeholt werden."],
        },
      },
      { // 4: dairesel pistte tur bindirme (yetişme = bir tur fark)
        vars: {
          C: { values: [200, 250, 300, 400, 500] },
          vK: { values: [10, 12, 14, 15, 16] },
          vL: { values: [6, 8, 10] },
        },
        where: ["vK > vL", "vK != 2 * vL", "C % (vK - vL) == 0"],
        answer: "vK * C / (vK - vL)",
        distractors: ["C", "vL * C / (vK - vL)", "vK * C / (vK + vL)", "2 * C", "C * (vK + vL) / (vK - vL)", "C * vK / vL"],
        text: T3(
          "Çevresi {C} m olan dairesel bir bisiklet pistinde K ve L bisikletlileri aynı noktadan, aynı anda ve aynı yönde sırasıyla {vK} m/s ve {vL} m/s sabit süratlerle harekete başlıyor. K, L'ye ilk kez arkadan yetiştiğinde (bir tur fark attığında) K kaç metre yol almış olur?",
          "On a circular cycling track of circumference {C} m, cyclists K and L start from the same point at the same moment in the same direction with constant speeds of {vK} m/s and {vL} m/s respectively. When K first catches up with L from behind (one lap ahead), how many metres has K travelled?",
          "Auf einer kreisförmigen Radrennbahn mit {C} m Umfang starten die Radfahrer K und L gleichzeitig am selben Punkt in dieselbe Richtung mit den konstanten Geschwindigkeiten {vK} m/s bzw. {vL} m/s. Wie viele Meter hat K zurückgelegt, wenn er L zum ersten Mal von hinten einholt (eine Runde Vorsprung)?",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 196);
          s.add(f.circle(120, 102, 72, "ln"), f.circle(120, 102, 52, "ln"));
          s.add(f.line(120, 24, 120, 56, "ln thick"), f.text(132, 12, f.t(START), { size: 11, a: "start" }));
          s.add(f.dot(112, 37, 4), f.dot(112, 48, 4), f.text(104, 12, "K, L", { a: "end" }));
          s.add(f.path("M 150 32 A 74 74 0 0 1 188 58", "acc"), f.arrow(184, 53, 190, 61, "acc", 8));
          s.add(f.text(120, 182, f.t({ tr: "Çevre", en: "Circumference", de: "Umfang" }) + " = " + f.$("C") + " m", { size: 11 }));
          s.add(f.text(220, 82, "K: " + f.$("vK") + " m/s", { a: "start" }), f.text(220, 108, "L: " + f.$("vL") + " m/s", { a: "start" }));
          return s;
        },
        steps: {
          tr: ["K, L'ye ilk kez arkadan yetiştiğinde L'den tam bir tur, yani {C} m fazla yol almıştır: x<sub>K</sub> − x<sub>L</sub> = {C} m.", "Aradaki fark her saniye {vK} − {vL} = {=vK-vL} m artar → t = {C} / {=vK-vL} = {=C/(vK-vL)} s.", "K'nin aldığı yol: {vK} · {=C/(vK-vL)} = {=vK*C/(vK-vL)} m (L: {=vL*C/(vK-vL)} m; fark {C} m ✓)."],
          en: ["When K first catches L from behind, K has covered exactly one lap more: x<sub>K</sub> − x<sub>L</sub> = {C} m.", "The difference grows by {vK} − {vL} = {=vK-vL} m every second → t = {C} / {=vK-vL} = {=C/(vK-vL)} s.", "Distance of K: {vK} · {=C/(vK-vL)} = {=vK*C/(vK-vL)} m (L: {=vL*C/(vK-vL)} m; difference {C} m ✓)."],
          de: ["Wenn K den L zum ersten Mal von hinten einholt, hat K genau eine Runde mehr zurückgelegt: s<sub>K</sub> − s<sub>L</sub> = {C} m.", "Der Unterschied wächst pro Sekunde um {vK} − {vL} = {=vK-vL} m → t = {C} / {=vK-vL} = {=C/(vK-vL)} s.", "Strecke von K: {vK} · {=C/(vK-vL)} = {=vK*C/(vK-vL)} m (L: {=vL*C/(vK-vL)} m; Unterschied {C} m ✓)."],
        },
      },
      { // 5: dronlar, kule referans noktası; istenen: kuleden uzaklık
        vars: {
          vK: { values: [8, 10, 12, 15] },
          vL: { values: [3, 4, 5, 6] },
          t: { min: 2, max: 12 },
          d: "(vK - vL) * t",
        },
        where: ["vK > vL", "vK != 2 * vL", "d <= 120"],
        answer: "vL * t",
        distractors: ["vK * t", "d", "vK * t + d", "(vK + vL) * t", "d * vL / (vK + vL)"],
        text: T3(
          "L dronu bir gözlem kulesinin tam üstünden doğuya doğru {vL} m/s sabit hızla geçtiği anda, kulenin {d} m batısındaki K dronu da doğuya doğru {vK} m/s sabit hızla uçmaktadır. İki dron aynı yükseklikte ve aynı doğrultuda uçtuğuna göre, K dronu L'ye yetiştiği anda dronlar kuleden kaç metre uzaktadır?",
          "At the moment drone L passes directly above an observation tower flying east at a constant {vL} m/s, drone K is {d} m west of the tower, also flying east at a constant {vK} m/s. Both fly at the same height along the same line. How far from the tower (in metres) are the drones when K catches up with L?",
          "In dem Moment, in dem Drohne L mit konstant {vL} m/s ostwärts genau über einen Beobachtungsturm fliegt, ist Drohne K {d} m westlich des Turms und fliegt mit konstant {vK} m/s ebenfalls nach Osten. Beide fliegen in gleicher Höhe auf derselben Linie. Wie weit (in Metern) vom Turm entfernt sind die Drohnen, wenn K die Drohne L einholt?",
        ),
        figure: (v, f) => {
          const s = f.svg(360, 172);
          s.add(f.ground(10, 350, 150));
          s.add(f.rect(194, 86, 12, 64), f.rect(184, 76, 32, 10), f.text(228, 120, f.t({ tr: "kule", en: "tower", de: "Turm" }), { a: "start", cls: "mut" }));
          s.add(f.dron(200, 44, "L"), f.dron(70, 44, "K"));
          s.add(f.arrow(220, 44, 256, 44, "acc"), f.text(282, 44, f.$("vL") + " m/s", { cls: "mut" }));
          s.add(f.arrow(90, 44, 126, 44, "acc"), f.text(150, 30, f.$("vK") + " m/s", { cls: "mut" }));
          s.add(f.dimH(70, 200, 64, f.$("d") + " m", true));
          s.add(f.arrow(300, 164, 340, 164), f.text(290, 164, f.t({ tr: "Doğu", en: "East", de: "Osten" }), { a: "end", cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Kuleyi başlangıç noktası, doğuyu + alalım: x<sub>L</sub> = {vL} · t, x<sub>K</sub> = −{d} + {vK} · t.", "Yetişme anında konumlar eşittir: −{d} + {vK} · t = {vL} · t → t = {d} / {=vK-vL} = {t} s.", "Kuleden uzaklık: x<sub>L</sub> = {vL} · {t} = {=vL*t} m (K için de −{d} + {=vK*t} = {=vL*t} m ✓).", "Dikkat: {=vK*t} m, K'nin aldığı yoldur; kuleden uzaklık değildir."],
          en: ["Take the tower as the origin and east as +: x<sub>L</sub> = {vL} · t, x<sub>K</sub> = −{d} + {vK} · t.", "At the catch-up the positions are equal: −{d} + {vK} · t = {vL} · t → t = {d} / {=vK-vL} = {t} s.", "Distance from the tower: x<sub>L</sub> = {vL} · {t} = {=vL*t} m (for K: −{d} + {=vK*t} = {=vL*t} m ✓).", "Careful: {=vK*t} m is the distance K flies, not its distance from the tower."],
          de: ["Turm als Ursprung, Osten +: x<sub>L</sub> = {vL} · t, x<sub>K</sub> = −{d} + {vK} · t.", "Beim Einholen sind die Orte gleich: −{d} + {vK} · t = {vL} · t → t = {d} / {=vK-vL} = {t} s.", "Abstand vom Turm: x<sub>L</sub> = {vL} · {t} = {=vL*t} m (für K: −{d} + {=vK*t} = {=vL*t} m ✓).", "Achtung: {=vK*t} m ist die Flugstrecke von K, nicht sein Abstand vom Turm."],
        },
      },
    ],
  });

  // --- Kuvvet ve Newton yasaları --------------------------------------------------

  QB.add({
    id: "fiz-kuvvet-iki-blok",
    subject: "fizik",
    topic: "kuvvet",
    grade: 9,
    level: 3,
    vars: {
      m1: { min: 1, max: 6 },
      m2: { min: 1, max: 6 },
      a: { min: 1, max: 5 },
      F: "(m1 + m2) * a",
    },
    answer: "m2 * a",
    unit: "N",
    distractors: ["F", "m1 * a", "F / 2", "F - m1"],
    text: {
      tr: "Sürtünmesiz yatay düzlemdeki {m1} kg kütleli K ve {m2} kg kütleli L blokları, K'ye uygulanan {F} N'luk yatay kuvvetle şekildeki gibi birlikte itiliyor. K bloğunun L bloğuna uyguladığı kuvvet kaç N'dir?",
      en: "Blocks K ({m1} kg) and L ({m2} kg) on a frictionless horizontal surface are pushed together by a horizontal force of {F} N applied to K, as shown. What force does block K exert on block L in newtons?",
      de: "Die Klötze K ({m1} kg) und L ({m2} kg) auf einer reibungsfreien waagerechten Fläche werden wie abgebildet durch eine waagerechte Kraft von {F} N auf K gemeinsam geschoben. Welche Kraft in Newton übt K auf L aus?",
    },
    figure: (v, f) => {
      const s = f.svg(330, 120);
      const w1 = 40 + v.m1 * 8, w2 = 40 + v.m2 * 8, h = 50, y = 90, x1 = 110;
      s.add(
        f.ground(10, 320, y),
        f.box(x1, y - h, w1, h, "K"), f.box(x1 + w1, y - h, w2, h, "L"),
        f.text(x1 + w1 / 2, y - h - 12, f.$("m1") + " kg", { cls: "mut" }),
        f.text(x1 + w1 + w2 / 2, y - h - 12, f.$("m2") + " kg", { cls: "mut" }),
        f.arrow(30, y - h / 2, x1 - 2, y - h / 2, "acc"), f.text(60, y - h / 2 - 14, "F = " + f.$("F") + " N"),
      );
      return s;
    },
    // Kurgular: birlikte ivmelenen iki cisim (temas / bağlantı kuvveti); oyuncak tren, iple bağlı kızaklar (ip gerilmesi), ortak ivme, uzayda iki modül (Newton'un 3. yasası).
    scenarios: [
      {}, // 1: itilen iki blok, temas kuvveti (ana şablon)
      { // 2: lokomotif ve vagon; bağlantı çubuğundaki kuvvet
        text: {
          tr: "Sürtünmesiz düz bir rayda, {m1} kg kütleli oyuncak lokomotif K arkasına bağlı {m2} kg kütleli vagon L'yi çekiyor. Lokomotifin tekerleklerine raydan gelen yatay itme {F} N'dur. Lokomotif ile vagon arasındaki bağlantı çubuğunun vagona uyguladığı kuvvet kaç N'dir?",
          en: "On a straight frictionless track a toy locomotive K ({m1} kg) pulls wagon L ({m2} kg) coupled behind it. The horizontal push of the track on the locomotive's wheels is {F} N. What force does the coupling rod exert on the wagon, in newtons?",
          de: "Auf einem geraden, reibungsfreien Gleis zieht eine Spielzeuglok K ({m1} kg) den dahinter gekuppelten Wagen L ({m2} kg). Der waagerechte Schub der Schiene auf die Räder der Lok beträgt {F} N. Welche Kraft übt die Kupplungsstange auf den Wagen aus, in Newton?",
        },
        figure: (v, f) => {
          const s = f.svg(330, 120), y = 90, wL = 30 + v.m2 * 6, wK = 30 + v.m1 * 6, xL = 40, xK = xL + wL + 16;
          let ray = "";
          for (let x = 14; x < 320; x += 16) ray += f.rect(x, y + 3, 8, 4, "obj");
          s.add(f.line(8, y, 322, y, "ln thick"), ray,
            f.nesne("wagon", xL, y - 38, wL, 38, "L"), f.nesne("cart", xK, y - 44, wK, 44, "K"), f.rect(xK + wK - 8, y - 56, 10, 12, "obj"),
            f.line(xL + wL, y - 18, xK, y - 18, "ln thick"),
            f.text(xL + wL / 2, y - 52, f.$("m2") + " kg", { cls: "mut", halo: true }), f.text(xK + wK / 2 - 4, y - 62, f.$("m1") + " kg", { cls: "mut", halo: true }),
            f.arrow(xK + wK + 8, y - 24, xK + wK + 54, y - 24, "acc"), f.text(xK + wK + 31, y - 40, "F = " + f.$("F") + " N", { halo: true }));
          return s;
        },
        steps: {
          tr: ["Lokomotif ve vagon birlikte aynı ivmeyle hareket eder: a = F / (m<sub>K</sub> + m<sub>L</sub>) = {F} / {=m1+m2} = {a} m/s².", "Vagonu hızlandıran tek yatay kuvvet bağlantı çubuğunun kuvvetidir: F<sub>çubuk</sub> = m<sub>L</sub> · a.", "F<sub>çubuk</sub> = {m2} · {a} = {=m2*a} N."],
          en: ["Locomotive and wagon accelerate together: a = F / (m<sub>K</sub> + m<sub>L</sub>) = {F} / {=m1+m2} = {a} m/s².", "The only horizontal force accelerating the wagon is the coupling force: F<sub>rod</sub> = m<sub>L</sub> · a.", "F<sub>rod</sub> = {m2} · {a} = {=m2*a} N."],
          de: ["Lok und Wagen werden gemeinsam beschleunigt: a = F / (m<sub>K</sub> + m<sub>L</sub>) = {F} / {=m1+m2} = {a} m/s².", "Die einzige waagerechte Kraft auf den Wagen ist die Kupplungskraft: F<sub>K</sub> = m<sub>L</sub> · a.", "F<sub>K</sub> = {m2} · {a} = {=m2*a} N."],
        },
      },
      { // 3: iple bağlı iki kızak; öndekine uygulanan kuvvet, ip gerilmesi
        answer: "m1 * a", distractors: ["F", "m2 * a", "F / 2", "F - m2"],
        text: {
          tr: "Buz üzerinde (sürtünme önemsiz) {m1} kg kütleli K kızağı, önündeki {m2} kg kütleli L kızağına yatay bir iple bağlıdır. L kızağı yatay {F} N'luk kuvvetle çekilince iki kızak birlikte hızlanıyor. Kızakları bağlayan ipteki gerilme kuvveti kaç N'dir?",
          en: "On ice (negligible friction) sledge K ({m1} kg) is tied by a horizontal rope to sledge L ({m2} kg) in front of it. When L is pulled by a horizontal force of {F} N, the two sledges speed up together. What is the tension in the rope connecting them, in newtons?",
          de: "Auf Eis (Reibung vernachlässigbar) ist Schlitten K ({m1} kg) mit einem waagerechten Seil an den vorderen Schlitten L ({m2} kg) gebunden. Wird L mit einer waagerechten Kraft von {F} N gezogen, werden beide gemeinsam schneller. Wie groß ist die Seilkraft im Verbindungsseil in Newton?",
        },
        figure: (v, f) => {
          const s = f.svg(330, 110), y = 84, wK = 30 + v.m1 * 6, wL = 30 + v.m2 * 6, xK = 16, xL = xK + wK + 56;
          s.add(f.rect(8, y, 314, 8, "liq"), f.line(8, y, 322, y, "liq-edge"),
            f.nesne("sled", xK, y - 30, wK, 30, "K"), f.nesne("sled", xL, y - 30, wL, 30, "L"), f.line(xK + wK + 8, y - 18, xL, y - 18, "ln thick"),
            f.arrow(xL + wL + 10, y - 18, xL + wL + 56, y - 18, "acc"), f.text(xL + wL + 36, y - 34, "F = " + f.$("F") + " N", { halo: true }),
            f.text(xK + wK / 2, y - 42, f.$("m1") + " kg", { cls: "mut", halo: true }), f.text(xL + wL / 2, y - 42, f.$("m2") + " kg", { cls: "mut", halo: true }));
          return s;
        },
        steps: {
          tr: ["Ortak ivme: a = F / (m<sub>K</sub> + m<sub>L</sub>) = {F} / {=m1+m2} = {a} m/s².", "Arkadaki K kızağını yalnız ip çeker: T = m<sub>K</sub> · a.", "T = {m1} · {a} = {=m1*a} N."],
          en: ["Common acceleration: a = F / (m<sub>K</sub> + m<sub>L</sub>) = {F} / {=m1+m2} = {a} m/s².", "Only the rope pulls sledge K at the back: T = m<sub>K</sub> · a.", "T = {m1} · {a} = {=m1*a} N."],
          de: ["Gemeinsame Beschleunigung: a = F / (m<sub>K</sub> + m<sub>L</sub>) = {F} / {=m1+m2} = {a} m/s².", "Den hinteren Schlitten K zieht nur das Seil: F<sub>S</sub> = m<sub>K</sub> · a.", "F<sub>S</sub> = {m1} · {a} = {=m1*a} N."],
        },
      },
      { // 4: rafa itilen iki koli; ortak ivme
        figure: (v, f) => {
          const s = f.svg(330, 120), y = 80, h = 36, w1 = 30 + v.m1 * 6, w2 = 30 + v.m2 * 6, x1 = 100;
          let roll = "";
          for (let x = 16; x < 322; x += 18) roll += f.circle(x, y + 7, 6);
          s.add(f.line(8, y, 322, y, "ln thick"), roll, f.line(8, y + 14, 322, y + 14),
            f.rect(x1, y - h, w1, h, "obj", 2), f.line(x1 + w1 / 2, y - h, x1 + w1 / 2, y, "thin"), f.text(x1 + w1 / 4, y - h / 2, "K", { halo: true }),
            f.rect(x1 + w1, y - h, w2, h, "obj", 2), f.line(x1 + w1 + w2 / 2, y - h, x1 + w1 + w2 / 2, y, "thin"), f.text(x1 + w1 + w2 / 4, y - h / 2, "L", { halo: true }),
            f.text(x1 + w1 / 2, y - h - 12, f.$("m1") + " kg", { cls: "mut", halo: true }), f.text(x1 + w1 + w2 / 2, y - h - 12, f.$("m2") + " kg", { cls: "mut", halo: true }),
            f.arrow(30, y - h / 2, x1 - 2, y - h / 2, "acc"), f.text(56, y - h / 2 - 14, "F = " + f.$("F") + " N", { halo: true }));
          return s;
        },
        answer: "a", unit: "m/s²", distractors: ["F / m1", "F / m2", "F * (m1 + m2)", "a + 1"],
        text: {
          tr: "Bir depoda sürtünmesiz makaralı bir bant üzerinde yan yana duran {m1} kg ve {m2} kg kütleli iki koli, birinci koliye uygulanan {F} N'luk yatay kuvvetle birlikte itiliyor. Kolilerin ivmesi kaç m/s²'dir?",
          en: "In a warehouse two parcels of {m1} kg and {m2} kg stand side by side on a frictionless roller conveyor and are pushed together by a horizontal force of {F} N applied to the first parcel. What is the acceleration of the parcels, in m/s²?",
          de: "In einem Lager stehen zwei Pakete mit {m1} kg und {m2} kg nebeneinander auf einer reibungsfreien Rollenbahn und werden durch eine waagerechte Kraft von {F} N auf das erste Paket gemeinsam geschoben. Wie groß ist die Beschleunigung der Pakete in m/s²?",
        },
        steps: {
          tr: ["İki koli birlikte hareket ettiği için tek bir cisim gibi düşünülebilir: toplam kütle {=m1+m2} kg.", "Aradaki temas kuvvetleri iç kuvvettir, birbirini götürür: a = F / (m<sub>1</sub> + m<sub>2</sub>).", "a = {F} / {=m1+m2} = {a} m/s²."],
          en: ["The parcels move together, so treat them as one body of mass {=m1+m2} kg.", "The contact forces between them are internal and cancel: a = F / (m<sub>1</sub> + m<sub>2</sub>).", "a = {F} / {=m1+m2} = {a} m/s²."],
          de: ["Die Pakete bewegen sich gemeinsam, also wie ein Körper mit {=m1+m2} kg.", "Die Kontaktkräfte zwischen ihnen sind innere Kräfte und heben sich auf: a = F / (m<sub>1</sub> + m<sub>2</sub>).", "a = {F} / {=m1+m2} = {a} m/s²."],
        },
      },
      { // 5: uzayda itilen iki modül; L'nin K'ye uyguladığı kuvvet (3. yasa)
        figure: (v, f) => {
          const s = f.svg(330, 130), y = 88, h = 40, w1 = 30 + v.m1 * 7, w2 = 30 + v.m2 * 7, x1 = 110;
          let st = "";
          for (const [x, yy] of [[30, 112], [90, 120], [160, 114], [230, 122], [300, 112], [270, 22], [310, 40]]) st += f.dot(x, yy, 1.4);
          s.add(st,
            f.poly([[x1 - 16, y - 24], [x1, y - 28], [x1, y - 12], [x1 - 16, y - 16]]), f.poly([[x1 - 16, y - 22], [x1 - 36, y - 20], [x1 - 16, y - 18]], "liq2"),
            f.rect(x1, y - h, w1, h, "obj", 8), f.text(x1 + w1 / 2, y - h / 2, "K", { halo: true }),
            f.rect(x1 + w1, y - h, w2, h, "obj", 8), f.text(x1 + w1 + w2 / 2, y - h / 2, "L", { halo: true }),
            f.text(x1 + w1 / 2, y - h - 12, f.$("m1") + " kg", { cls: "mut", halo: true }), f.text(x1 + w1 + w2 / 2, y - h - 12, f.$("m2") + " kg", { cls: "mut", halo: true }),
            f.arrow(26, y - 20, x1 - 40, y - 20, "acc"), f.text(40, y - 38, "F = " + f.$("F") + " N", { halo: true }));
          return s;
        },
        text: {
          tr: "Uzayda, birbirine değen {m1} kg kütleli K modülü ile {m2} kg kütleli L modülü, K'nin arkasındaki bir iticinin uyguladığı {F} N'luk kuvvetle birlikte hızlanıyor. L modülünün K modülüne uyguladığı kuvvetin büyüklüğü kaç N'dir?",
          en: "In space module K ({m1} kg) and module L ({m2} kg), which touch each other, speed up together under a force of {F} N from a thruster behind K. What is the magnitude of the force that module L exerts on module K, in newtons?",
          de: "Im Weltraum werden das Modul K ({m1} kg) und das berührende Modul L ({m2} kg) durch die Kraft {F} N eines Triebwerks hinter K gemeinsam beschleunigt. Wie groß ist die Kraft, die L auf K ausübt, in Newton?",
        },
        steps: {
          tr: ["Ortak ivme: a = {F} / ({m1} + {m2}) = {a} m/s². L'yi hızlandıran kuvvet K'nin itmesidir: {m2} · {a} = {=m2*a} N.", "Newton'un 3. yasası: L de K'ye eşit büyüklükte, zıt yönlü kuvvet uygular.", "L'nin K'ye kuvveti {=m2*a} N'dur (K'yi yavaşlatan yönde)."],
          en: ["Common acceleration: a = {F} / ({m1} + {m2}) = {a} m/s². K's push accelerates L: {m2} · {a} = {=m2*a} N.", "Newton's third law: L pushes back on K with a force of equal magnitude in the opposite direction.", "The force of L on K is {=m2*a} N (opposing K's motion)."],
          de: ["Gemeinsame Beschleunigung: a = {F} / ({m1} + {m2}) = {a} m/s². Der Schub von K beschleunigt L: {m2} · {a} = {=m2*a} N.", "Drittes newtonsches Gesetz: L drückt mit gleich großer, entgegengesetzter Kraft auf K zurück.", "Die Kraft von L auf K beträgt {=m2*a} N (gegen die Bewegung von K)."],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-kuvvet-surtunme",
    subject: "fizik",
    topic: "kuvvet",
    grade: 9,
    level: 2,
    vars: {
      m: { values: [2, 4, 5, 10] },
      mu: { values: [0.1, 0.2, 0.25, 0.4, 0.5] },
      a: { min: 1, max: 6 },
      F: "m * a + mu * m * 10",
    },
    where: "F == round(F)",
    answer: "a",
    unit: "m/s²",
    distractors: ["F / m", "(F + mu * m * 10) / m", "mu * 10", "a + 2"],
    text: {
      tr: "Kütlesi {m} kg olan blok, yatay zeminde {F} N'luk yatay kuvvetle şekildeki gibi çekiliyor. Blok ile zemin arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre bloğun ivmesi kaç m/s²'dir? (g = 10 m/s²)",
      en: "A {m} kg block is pulled along a horizontal floor by a horizontal force of {F} N, as shown. The coefficient of kinetic friction between the block and the floor is {mu}. What is the block's acceleration in m/s²? (g = 10 m/s²)",
      de: "Ein Klotz der Masse {m} kg wird wie abgebildet mit einer waagerechten Kraft von {F} N über einen waagerechten Boden gezogen. Die Gleitreibungszahl zwischen Klotz und Boden beträgt {mu}. Wie groß ist die Beschleunigung des Klotzes in m/s²? (g = 10 m/s²)",
    },
    figure: (v, f) => {
      const s = f.svg(330, 130);
      const y = 95, x = 120, w = 70, h = 46;
      s.add(
        f.ground(10, 320, y),
        f.box(x, y - h, w, h, f.$("m") + " kg"),
        f.arrow(x + w, y - h / 2, x + w + 80, y - h / 2, "acc"), f.text(x + w + 50, y - h / 2 - 14, "F = " + f.$("F") + " N"),
        f.arrow(x, y - 6, x - 50, y - 6), f.text(x - 30, y - 20, f.t({ tr: "f_s", en: "f_k", de: "F_R" })),
        f.text(320, y + 22, f.t({ tr: "k = ", en: "μ = ", de: "μ = " }) + f.$("mu"), { cls: "mut", a: "end" }),
      );
      return s;
    },
    // Kurgular: kinetik sürtünmeli yatay hareket (F − k·m·g = m·a); sandıkta sürtünme kuvveti, kızak için gereken kuvvet, dolapta katsayı, bavulda sabit hız bilgisinden ivme.
    scenarios: [
      {}, // 1: çekilen blokta ivme (ana şablon)
      { // 2: halıda itilen sandık; sürtünme kuvveti
        answer: "mu * m * 10", unit: "N", distractors: ["F", "F / 2", "mu * m", "m * a"],
        text: {
          tr: "Kütlesi {m} kg olan bir sandık, halı kaplı yatay zeminde {F} N'luk yatay kuvvetle itilerek kaydırılıyor. Sandık ile halı arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre sandığa etki eden sürtünme kuvveti kaç N'dir? (g = 10 m/s²)",
          en: "A chest with a mass of {m} kg is pushed across a carpeted horizontal floor by a horizontal force of {F} N. The coefficient of kinetic friction between chest and carpet is {mu}. What is the friction force on the chest, in N? (g = 10 m/s²)",
          de: "Eine Truhe mit der Masse {m} kg wird mit einer waagerechten Kraft von {F} N über einen waagerechten Teppichboden geschoben. Die Gleitreibungszahl zwischen Truhe und Teppich beträgt {mu}. Wie groß ist die Reibungskraft auf die Truhe in N? (g = 10 m/s²)",
        },
        figure: (v, f) => {
          const s = f.svg(330, 140), y = 108;
          const x = 160, w = 64, h = 46, mk = f.$("m") + " kg";
          s.add(f.zemin("hali", 10, 320, y), f.nesne("crate", x, y - h, w, h, mk), f.kisi(x - 34, y, 50, 1),
            f.arrow(x, y - h - 14, x + 62, y - h - 14, "acc"), f.text(x + 30, y - h - 28, "F = " + f.$("F") + " N", { halo: true }),
            f.text(10, y + 24, f.t({ tr: "halı", en: "carpet", de: "Teppich" }), { cls: "mut", a: "start" }), f.text(320, y + 24, f.t({ tr: "k = ", en: "μ = ", de: "μ = " }) + f.$("mu"), { cls: "mut", a: "end" }));
          return s;
        },
        steps: {
          tr: ["Yatay zeminde tepki kuvveti ağırlığa eşittir: N = m · g = {=m*10} N.", "Kinetik sürtünme kuvveti itme kuvvetine değil, tepki kuvvetine bağlıdır: f<sub>s</sub> = k · N.", "f<sub>s</sub> = {mu} · {=m*10} = {=mu*m*10} N."],
          en: ["On a level floor the normal force equals the weight: N = m · g = {=m*10} N.", "Kinetic friction depends on the normal force, not on the push: f<sub>k</sub> = μ · N.", "f<sub>k</sub> = {mu} · {=m*10} = {=mu*m*10} N."],
          de: ["Auf waagerechtem Boden ist die Normalkraft gleich der Gewichtskraft: F<sub>N</sub> = m · g = {=m*10} N.", "Die Gleitreibung hängt von der Normalkraft ab, nicht von der Schubkraft: F<sub>R</sub> = μ · F<sub>N</sub>.", "F<sub>R</sub> = {mu} · {=m*10} = {=mu*m*10} N."],
        },
      },
      { // 3: kızağı istenen ivmeyle çekmek için gereken kuvvet
        answer: "F", unit: "N", distractors: ["m * a", "m * a + mu * m", "mu * m * 10", "F + mu * m * 10"],
        text: {
          tr: "Kar üzerindeki {m} kg kütleli bir kızak yatay bir iple çekilecektir. Kızak ile kar arasındaki kinetik sürtünme katsayısı {mu} olarak biliniyor. Kızağın {a} m/s² ivmeyle hızlanması için ipteki kuvvet kaç N olmalıdır? (g = 10 m/s²)",
          en: "A sledge of mass {m} kg on snow is to be pulled with a horizontal rope. The coefficient of kinetic friction between sledge and snow is {mu}. What must the force in the rope be, in N, for the sledge to speed up at {a} m/s²? (g = 10 m/s²)",
          de: "Ein Schlitten mit der Masse {m} kg auf Schnee soll mit einem waagerechten Seil gezogen werden. Die Gleitreibungszahl zwischen Schlitten und Schnee beträgt {mu}. Wie groß muss die Seilkraft in N sein, damit der Schlitten mit {a} m/s² beschleunigt? (g = 10 m/s²)",
        },
        figure: (v, f) => {
          const s = f.svg(330, 140), y = 108;
          const x = 70, w = 60 + 0, h = 36, mk = f.$("m") + " kg", px = 270;
          s.add(f.zemin("kar", 10, 320, y), f.nesne("sled", x, y - h, w, h, mk), f.kisi(px, y, 50, -1),
            f.line(x + w, y - 34, px - 17, y - 34, "ln"), f.arrow(x + w + 30, y - 46, x + w + 78, y - 46, "acc"), f.text(x + w + 54, y - 60, "F = ?", { halo: true }),
            f.arrow(x - 4, y - h - 14, x + 30, y - h - 14, "thin", 6), f.text(x + 14, y - h - 28, "a = " + f.$("a") + " m/s²", { cls: "mut", halo: true }),
            f.text(10, y + 28, f.t({ tr: "kar", en: "snow", de: "Schnee" }), { cls: "mut", a: "start" }), f.text(320, y + 28, f.t({ tr: "k = ", en: "μ = ", de: "μ = " }) + f.$("mu"), { cls: "mut", a: "end" }));
          return s;
        },
        steps: {
          tr: ["Sürtünme kuvveti: f<sub>s</sub> = k · m · g = {mu} · {m} · 10 = {=mu*m*10} N.", "Newton'un 2. yasası: F − f<sub>s</sub> = m · a → F = m · a + f<sub>s</sub>.", "F = {m} · {a} + {=mu*m*10} = {F} N."],
          en: ["Friction: f<sub>k</sub> = μ · m · g = {mu} · {m} · 10 = {=mu*m*10} N.", "Newton's second law: F − f<sub>k</sub> = m · a → F = m · a + f<sub>k</sub>.", "F = {m} · {a} + {=mu*m*10} = {F} N."],
          de: ["Reibung: F<sub>R</sub> = μ · m · g = {mu} · {m} · 10 = {=mu*m*10} N.", "Zweites newtonsches Gesetz: F − F<sub>R</sub> = m · a → F = m · a + F<sub>R</sub>.", "F = {m} · {a} + {=mu*m*10} = {F} N."],
        },
      },
      { // 4: ölçülen ivmeden sürtünme katsayısı
        answer: "mu", unit: "", decimals: 2, distractors: ["F / (m * 10)", "a / 10", "(F + m * a) / (m * 10)", "mu + 0.1"],
        text: {
          tr: "Kütlesi {m} kg olan bir dolap, yatay bir zeminde {F} N'luk yatay kuvvetle itildiğinde {a} m/s² ivmeyle hızlanıyor. Dolap ile zemin arasındaki kinetik sürtünme katsayısı kaçtır? (g = 10 m/s²)",
          en: "A cupboard with a mass of {m} kg speeds up at {a} m/s² when pushed across a horizontal floor by a horizontal force of {F} N. What is the coefficient of kinetic friction between cupboard and floor? (g = 10 m/s²)",
          de: "Ein Schrank mit der Masse {m} kg wird mit {a} m/s² beschleunigt, wenn er mit einer waagerechten Kraft von {F} N über einen waagerechten Boden geschoben wird. Wie groß ist die Gleitreibungszahl zwischen Schrank und Boden? (g = 10 m/s²)",
        },
        figure: (v, f) => {
          const s = f.svg(330, 140), y = 108;
          const x = 160, w = 46, h = 70;
          s.add(f.zemin("plain", 10, 320, y), f.nesne("wardrobe", x, y - h, w, h, ""), f.kisi(x - 34, y, 50, 1),
            f.text(x + w / 2, y - h - 12, f.$("m") + " kg", { cls: "mut", halo: true }),
            f.arrow(x - 62, y - 72, x - 24, y - 72, "acc", 8), f.text(x - 62, y - 86, "F = " + f.$("F") + " N", { halo: true, a: "start" }),
            f.arrow(x + w + 10, y - 30, x + w + 50, y - 30, "thin", 7), f.text(x + w + 30, y - 44, "a = " + f.$("a") + " m/s²", { cls: "mut", halo: true }),
            f.text(320, y + 22, "k = ?", { cls: "mut", a: "end" }));
          return s;
        },
        steps: {
          tr: ["F − f<sub>s</sub> = m · a → f<sub>s</sub> = {F} − {m} · {a} = {=F-m*a} N.", "f<sub>s</sub> = k · m · g → k = f<sub>s</sub> / (m · g).", "k = {=F-m*a} / {=m*10} = {mu}."],
          en: ["F − f<sub>k</sub> = m · a → f<sub>k</sub> = {F} − {m} · {a} = {=F-m*a} N.", "f<sub>k</sub> = μ · m · g → μ = f<sub>k</sub> / (m · g).", "μ = {=F-m*a} / {=m*10} = {mu}."],
          de: ["F − F<sub>R</sub> = m · a → F<sub>R</sub> = {F} − {m} · {a} = {=F-m*a} N.", "F<sub>R</sub> = μ · m · g → μ = F<sub>R</sub> / (m · g).", "μ = {=F-m*a} / {=m*10} = {mu}."],
        },
      },
      { // 5: sabit hızla çekme kuvveti biliniyor; daha büyük kuvvetle ivme
        vars: { m: { values: [2, 4, 5, 10] }, mu: { values: [0.1, 0.2, 0.25, 0.4, 0.5] }, a: { min: 1, max: 6 }, F: "m * a + mu * m * 10", f0: "mu * m * 10" },
        distractors: ["F / m", "(F + f0) / m", "f0 / m", "a + 2"],
        text: {
          tr: "Bir yolcu, {m} kg kütleli tekerlekli olmayan bavulunu havalimanının yatay zemininde sabit hızla sürüklemek için {f0} N'luk yatay kuvvet uygulamak zorunda kalıyor. Bavulu {F} N'luk yatay kuvvetle çekerse bavulun ivmesi kaç m/s² olur?",
          en: "A traveller has to apply a horizontal force of {f0} N to drag a {m} kg suitcase without wheels across the level airport floor at constant velocity. What is the suitcase's acceleration, in m/s², if it is pulled with a horizontal force of {F} N?",
          de: "Ein Reisender muss eine waagerechte Kraft von {f0} N aufbringen, um einen {m} kg schweren Koffer ohne Rollen mit konstanter Geschwindigkeit über den ebenen Flughafenboden zu ziehen. Wie groß ist die Beschleunigung des Koffers in m/s², wenn er mit {F} N waagerecht gezogen wird?",
        },
        figure: (v, f) => {
          const s = f.svg(330, 140), y = 108;
          const x = 80, w = 66, h = 40, px = 250;
          s.add(f.zemin("plain", 10, 320, y), f.nesne("suitcase", x, y - h, w, h, f.$("m") + " kg"), f.kisi(px, y, 56, -1),
            f.line(x + w + 6, y - h / 2 - 2, px - 20, y - 38, "ln"), f.arrow(px - 4, y - 70, px + 40, y - 70, "acc", 8), f.text(px + 22, y - 82, "F = " + f.$("F") + " N", { halo: true }),
            f.text(320, y + 22, f.t({ tr: "sabit hız: ", en: "constant speed: ", de: "konst. Geschw.: " }) + f.$("f0") + " N", { cls: "mut", a: "end" }));
          return s;
        },
        steps: {
          tr: ["Sabit hızda net kuvvet sıfırdır: sürtünme kuvveti f<sub>s</sub> = {f0} N (kayarken değişmez).", "{F} N ile çekilince: F − f<sub>s</sub> = m · a.", "a = ({F} − {f0}) / {m} = {a} m/s²."],
          en: ["At constant velocity the net force is zero: friction f<sub>k</sub> = {f0} N (it stays the same while sliding).", "Pulled with {F} N: F − f<sub>k</sub> = m · a.", "a = ({F} − {f0}) / {m} = {a} m/s²."],
          de: ["Bei konstanter Geschwindigkeit ist die resultierende Kraft null: Reibung F<sub>R</sub> = {f0} N (beim Gleiten unverändert).", "Mit {F} N gezogen: F − F<sub>R</sub> = m · a.", "a = ({F} − {f0}) / {m} = {a} m/s²."],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-kuvvet-yargi",
    subject: "fizik",
    topic: "kuvvet",
    grade: 9,
    level: 3,
    vars: {
      m: { values: [2, 4, 5] },
      F1: { min: 10, max: 40, step: 5 },
      F2: { min: 5, max: 40, step: 5 },
      s2: { values: [0, 1] },
      s3: { values: [0, 1] },
      a: "abs(F1 - F2) / m",
    },
    where: ["F1 != F2", "abs(F1 - F2) % m == 0", "F1 % m == 0"],
    statements: [
      {
        text: {
          tr: "Cisim sağa doğru hızlanır.",
          en: "The object speeds up to the right.",
          de: "Der Körper wird nach rechts beschleunigt.",
        },
        truth: "F1 > F2",
      },
      {
        text: {
          tr: "Cismin ivmesinin büyüklüğü {=if(s2, a, a + 1)} m/s²'dir.",
          en: "The magnitude of the object's acceleration is {=if(s2, a, a + 1)} m/s².",
          de: "Der Betrag der Beschleunigung beträgt {=if(s2, a, a + 1)} m/s².",
        },
        truth: "s2",
      },
      {
        text: {
          tr: "F<sub>2</sub> kuvveti kaldırılırsa cismin ivmesinin büyüklüğü {=if(s3, F1 / m, (F1 + F2) / m)} m/s² olur.",
          en: "If force F<sub>2</sub> is removed, the magnitude of the acceleration becomes {=if(s3, F1 / m, (F1 + F2) / m)} m/s².",
          de: "Wird die Kraft F<sub>2</sub> entfernt, beträgt der Betrag der Beschleunigung {=if(s3, F1 / m, (F1 + F2) / m)} m/s².",
        },
        truth: "s3",
      },
    ],
    text: {
      tr: "Sürtünmesiz yatay düzlemde durmakta olan {m} kg kütleli cisme, şekildeki gibi zıt yönlü F<sub>1</sub> = {F1} N ve F<sub>2</sub> = {F2} N büyüklüğünde iki yatay kuvvet aynı anda uygulanıyor. Buna göre,",
      en: "Two opposite horizontal forces, F<sub>1</sub> = {F1} N and F<sub>2</sub> = {F2} N, are applied at the same moment to a {m} kg object at rest on a frictionless horizontal surface, as shown.",
      de: "Auf einen ruhenden Körper der Masse {m} kg auf einer reibungsfreien waagerechten Fläche wirken wie abgebildet gleichzeitig zwei entgegengesetzte waagerechte Kräfte F<sub>1</sub> = {F1} N und F<sub>2</sub> = {F2} N.",
    },
    figure: (v, f) => {
      const s = f.svg(330, 110);
      const y = 80, x = 130, w = 70, h = 44;
      s.add(
        f.ground(10, 320, y),
        f.box(x, y - h, w, h, f.$("m") + " kg"),
        f.arrow(x + w, y - h / 2, x + w + 70, y - h / 2, "acc"), f.text(x + w + 40, y - h / 2 - 14, "F_1 = " + f.$("F1") + " N"),
        f.arrow(x, y - h / 2, x - 70, y - h / 2, "acc"), f.text(x - 40, y - h / 2 - 14, "F_2 = " + f.$("F2") + " N"),
      );
      return s;
    },
    // Kurgular: zıt yönlü iki kuvvet ve ivme; buzda kızağı çeken iki çocuk, uzayda iki itici motor, rayda mıknatıs ve ip, suda salı iten iki yüzücü.
    scenarios: [
      {}, // 1: sürtünmesiz düzlemde cisim (ana şablon)
      { // 2: buzda kızağı zıt yönde çeken iki çocuk
        text: {
          tr: "Sürtünmesi önemsiz buz üzerinde durmakta olan {m} kg kütleli bir kızağı, Ali doğuya doğru F<sub>1</sub> = {F1} N, Ece batıya doğru F<sub>2</sub> = {F2} N'luk yatay kuvvetlerle aynı anda çekmeye başlıyor. Buna göre,",
          en: "A sledge of mass {m} kg rests on ice with negligible friction. At the same moment Ali starts pulling it east with F<sub>1</sub> = {F1} N and Ece pulls it west with F<sub>2</sub> = {F2} N, both horizontally.",
          de: "Ein Schlitten mit der Masse {m} kg ruht auf Eis mit vernachlässigbarer Reibung. Gleichzeitig beginnen Ali mit F<sub>1</sub> = {F1} N nach Osten und Ece mit F<sub>2</sub> = {F2} N nach Westen waagerecht zu ziehen.",
        },
        figure: (v, f) => {
          const s = f.svg(330, 130), y = 92, w = 64, h = 40, x = 133;
          s.add(f.zemin("buz", 10, 320, y), f.nesne("sled", x, y - h, w, h, f.$("m") + " kg"),
            f.kisi(48, y, 50, 1), f.kisi(282, y, 50, -1), f.line(48 + 17.5, y - 34, x, y - 34), f.line(x + w, y - 34, 282 - 17.5, y - 34),
            f.arrow(x + w + 12, y - 48, x + w + 56, y - 48, "acc", 8), f.text(x + w + 34, y - 62, "F_1 = " + f.$("F1") + " N", { halo: true }),
            f.arrow(x - 12, y - 48, x - 56, y - 48, "acc", 8), f.text(x - 34, y - 62, "F_2 = " + f.$("F2") + " N", { halo: true }),
            f.text(48, y + 22, "Ece", { cls: "mut", halo: true }), f.text(282, y + 22, "Ali", { cls: "mut", halo: true }));
          return s;
        },
        statements: [
          { text: { tr: "Kızak doğuya doğru hızlanır.", en: "The sledge speeds up towards the east.", de: "Der Schlitten wird nach Osten schneller." } },
          { text: { tr: "Kızağın ivmesinin büyüklüğü {=if(s2, a, a + 1)} m/s²'dir.", en: "The magnitude of the sledge's acceleration is {=if(s2, a, a + 1)} m/s².", de: "Der Betrag der Beschleunigung des Schlittens beträgt {=if(s2, a, a + 1)} m/s²." } },
          { text: { tr: "Ece ipi bırakırsa kızağın ivmesinin büyüklüğü {=if(s3, F1 / m, (F1 + F2) / m)} m/s² olur.", en: "If Ece lets go of her rope, the magnitude of the acceleration becomes {=if(s3, F1 / m, (F1 + F2) / m)} m/s².", de: "Lässt Ece ihr Seil los, beträgt der Betrag der Beschleunigung {=if(s3, F1 / m, (F1 + F2) / m)} m/s²." } },
        ],
        steps: yargiSteps({ tr: "doğuya", en: "east", de: "nach Osten" }, { tr: "Ece ipi bırakınca yalnız F<sub>1</sub> kalır", en: "When Ece lets go only F<sub>1</sub> remains", de: "Lässt Ece los, bleibt nur F<sub>1</sub>" }),
      },
      { // 3: uzayda iki itici motor
        text: {
          tr: "Uzayda durgun hâldeki {m} kg kütleli küçük bir araştırma uydusunun iki itici motoru aynı anda çalıştırılıyor. Motorlardan biri uyduya ileri yönde F<sub>1</sub> = {F1} N, diğeri geri yönde F<sub>2</sub> = {F2} N'luk kuvvet uyguluyor. Buna göre,",
          en: "In space, the two thrusters of a small research satellite of mass {m} kg at rest are switched on at the same moment. One thruster exerts a forward force F<sub>1</sub> = {F1} N on the satellite, the other a backward force F<sub>2</sub> = {F2} N.",
          de: "Im Weltraum werden die zwei Triebwerke eines ruhenden kleinen Forschungssatelliten mit der Masse {m} kg gleichzeitig gezündet. Eines übt die Kraft F<sub>1</sub> = {F1} N nach vorn aus, das andere F<sub>2</sub> = {F2} N nach hinten.",
        },
        figure: (v, f) => {
          const s = f.svg(330, 140), cy = 70, x = 120, w = 90, h = 40;
          let st = "";
          for (const [sx, sy] of [[20, 20], [60, 118], [150, 124], [250, 118], [300, 24], [30, 70], [310, 80]]) st += f.dot(sx, sy, 1.4);
          s.add(st, f.rect(x + 20, cy - h / 2 - 22, 36, 20, "obj"), f.rect(x + 20, cy + h / 2 + 2, 36, 20, "obj"), f.line(x + 38, cy - h / 2 - 2, x + 38, cy - h / 2),
            f.rect(x, cy - h / 2, w, h, "obj", 8), f.text(x + w / 2, cy, f.$("m") + " kg", { halo: true }),
            f.poly([[x - 10, cy - 20], [x, cy - 16], [x, cy - 8], [x - 10, cy - 4]]), f.poly([[x + w, cy + 8], [x + w + 10, cy + 4], [x + w + 10, cy + 20], [x + w, cy + 16]]),
            f.arrow(x - 14, cy - 12, x - 50, cy - 12, "thin", 0.01), f.arrow(x - 54, cy - 12, x - 18, cy - 12, "acc", 8), f.text(x - 56, cy - 28, "F_1 = " + f.$("F1") + " N", { halo: true, a: "start" }),
            f.arrow(x + w + 70, cy + 12, x + w + 14, cy + 12, "acc", 8), f.text(x + w + 70, cy + 32, "F_2 = " + f.$("F2") + " N", { halo: true, a: "end" }));
          return s;
        },        statements: [
          { text: { tr: "Uydu ileri yönde hızlanır.", en: "The satellite speeds up in the forward direction.", de: "Der Satellit wird in Vorwärtsrichtung schneller." } },
          { text: { tr: "Uydunun ivmesinin büyüklüğü {=if(s2, a, a + 1)} m/s²'dir.", en: "The magnitude of the satellite's acceleration is {=if(s2, a, a + 1)} m/s².", de: "Der Betrag der Beschleunigung des Satelliten beträgt {=if(s2, a, a + 1)} m/s²." } },
          { text: { tr: "Geri yönde iten motor kapatılırsa uydunun ivmesinin büyüklüğü {=if(s3, F1 / m, (F1 + F2) / m)} m/s² olur.", en: "If the backward thruster is switched off, the magnitude of the acceleration becomes {=if(s3, F1 / m, (F1 + F2) / m)} m/s².", de: "Wird das nach hinten schiebende Triebwerk abgeschaltet, beträgt der Betrag der Beschleunigung {=if(s3, F1 / m, (F1 + F2) / m)} m/s²." } },
        ],
        steps: yargiSteps({ tr: "ileri", en: "forwards", de: "nach vorn" }, { tr: "Geri iten motor kapanınca yalnız F<sub>1</sub> kalır", en: "With the backward thruster off only F<sub>1</sub> remains", de: "Ohne das hintere Triebwerk bleibt nur F<sub>1</sub>" }),
      },
      { // 4: rayda oyuncak araba; mıknatıs ve ip
        text: {
          tr: "Sürtünmesiz yatay bir rayda durmakta olan {m} kg kütleli demir bir oyuncak arabayı, sağ taraftaki bir mıknatıs F<sub>1</sub> = {F1} N'luk kuvvetle sağa çekerken, arabaya bağlı yatay bir ip F<sub>2</sub> = {F2} N'luk kuvvetle sola çekiyor (kuvvetlerin kısa süre sabit kaldığı kabul ediliyor). Buna göre,",
          en: "A {m} kg iron toy car rests on a frictionless horizontal track. A magnet on the right pulls it to the right with F<sub>1</sub> = {F1} N while a horizontal string tied to the car pulls it to the left with F<sub>2</sub> = {F2} N (assume the forces stay constant for a short time).",
          de: "Ein eisernes Spielzeugauto mit {m} kg ruht auf einer reibungsfreien waagerechten Schiene. Ein Magnet rechts zieht es mit F<sub>1</sub> = {F1} N nach rechts, eine am Auto befestigte waagerechte Schnur zieht mit F<sub>2</sub> = {F2} N nach links (die Kräfte bleiben kurzzeitig konstant).",
        },
        figure: (v, f) => {
          const s = f.svg(330, 120), y = 90, x = 140;
          s.add(f.ground(10, 320, y), f.rect(20, y - 44, 10, 44, "obj"), f.line(30, y - 14, x, y - 14, "ln"), f.car(x, y, 56, ""),
            f.path("M 276 " + (y - 40) + " h 14 v 30 a 7 7 0 0 1 -14 0 z", "obj"), f.line(290, y - 14, x + 56, y - 14, "thin"),
            f.arrow(x + 62, y - 44, x + 108, y - 44, "acc", 8), f.text(x + 86, y - 58, "F_1 = " + f.$("F1") + " N", { halo: true }),
            f.arrow(x - 6, y - 44, x - 52, y - 44, "acc", 8), f.text(x - 30, y - 58, "F_2 = " + f.$("F2") + " N", { halo: true }),
            f.text(x + 28, y + 16, f.$("m") + " kg", { cls: "mut" }));
          return s;
        },
        statements: [
          {},
          { text: { tr: "Arabanın ivmesinin büyüklüğü {=if(s2, a, a + 1)} m/s²'dir.", en: "The magnitude of the car's acceleration is {=if(s2, a, a + 1)} m/s².", de: "Der Betrag der Beschleunigung des Autos beträgt {=if(s2, a, a + 1)} m/s²." } },
          { text: { tr: "İp kesilirse arabanın ivmesinin büyüklüğü {=if(s3, F1 / m, (F1 + F2) / m)} m/s² olur.", en: "If the string is cut, the magnitude of the car's acceleration becomes {=if(s3, F1 / m, (F1 + F2) / m)} m/s².", de: "Wird die Schnur durchtrennt, beträgt der Betrag der Beschleunigung {=if(s3, F1 / m, (F1 + F2) / m)} m/s²." } },
        ],
        steps: yargiSteps({ tr: "sağa", en: "to the right", de: "nach rechts" }, { tr: "İp kesilince yalnız mıknatısın F<sub>1</sub> kuvveti kalır", en: "Once the string is cut only the magnet's F<sub>1</sub> remains", de: "Nach dem Durchtrennen bleibt nur F<sub>1</sub> des Magneten" }),
      },
      { // 5: suda salı zıt yönde iten iki yüzücü
        vars: { m: { values: [20, 40, 50] }, F1: { min: 40, max: 200, step: 20 }, F2: { min: 20, max: 200, step: 20 }, s2: { values: [0, 1] }, s3: { values: [0, 1] }, a: "abs(F1 - F2) / m" },
        text: {
          tr: "Durgun suda (suyun direnci önemsiz) duran {m} kg kütleli bir salı, iki yüzücü aynı anda zıt yönlerde itmeye başlıyor: Deniz sala kuzeye doğru F<sub>1</sub> = {F1} N, Mert güneye doğru F<sub>2</sub> = {F2} N'luk yatay kuvvet uyguluyor. Buna göre,",
          en: "A raft of mass {m} kg rests on still water (water resistance negligible). Two swimmers start pushing it at the same moment in opposite directions: Deniz pushes north with F<sub>1</sub> = {F1} N and Mert south with F<sub>2</sub> = {F2} N, both horizontally.",
          de: "Ein Floß mit der Masse {m} kg liegt auf ruhigem Wasser (Wasserwiderstand vernachlässigbar). Zwei Schwimmer schieben es gleichzeitig in entgegengesetzte Richtungen: Deniz mit F<sub>1</sub> = {F1} N nach Norden, Mert mit F<sub>2</sub> = {F2} N nach Süden, beide waagerecht.",
        },
        figure: (v, f) => {
          const s = f.svg(330, 210), cx = 190, cy = 105, w = 90, h = 46;
          let wv = "";
          for (const [wx, wy] of [[40, 40], [100, 170], [280, 50], [270, 175], [60, 100]]) wv += f.path(`M${wx},${wy} q6,-5 12,0 t12,0`, "thin");
          const swim = (x, y, nm) => f.circle(x, y, 8) + f.path(`M${x - 16},${y + (y < cy ? 12 : -12)} Q${x},${y + (y < cy ? 22 : -22)} ${x + 16},${y + (y < cy ? 12 : -12)}`) + f.text(x + 30, y, nm, { cls: "mut", a: "start", halo: true });
          s.add(f.rect(40, 12, 280, 188, "liq", 10), wv,
            f.arrow(14, 70, 14, 28, "thin", 7), f.text(22, 24, f.t({ tr: "kuzey", en: "north", de: "Norden" }), { cls: "mut", a: "start" }),
            f.rect(cx - w / 2, cy - h / 2, w, h, "obj", 3), [1, 2, 3].map((i) => f.line(cx - w / 2 + i * w / 4, cy - h / 2, cx - w / 2 + i * w / 4, cy + h / 2, "thin")).join(""),
            f.text(cx, cy, f.$("m") + " kg", { halo: true }),
            swim(cx, 28, f.t({ tr: "Mert", en: "Mert", de: "Mert" })), swim(cx, 182, f.t({ tr: "Deniz", en: "Deniz", de: "Deniz" })),
            f.arrow(cx - 20, cy + h / 2 + 34, cx - 20, cy + h / 2 + 2, "acc", 8), f.text(cx - 28, cy + h / 2 + 22, "F_1 = " + f.$("F1") + " N", { halo: true, a: "end" }),
            f.arrow(cx + 20, cy - h / 2 - 34, cx + 20, cy - h / 2 - 2, "acc", 8), f.text(cx + 28, cy - h / 2 - 22, "F_2 = " + f.$("F2") + " N", { halo: true, a: "start" }));
          return s;
        },        statements: [
          { text: { tr: "Sal kuzeye doğru hızlanır.", en: "The raft speeds up towards the north.", de: "Das Floß wird nach Norden schneller." } },
          { text: { tr: "Salın ivmesinin büyüklüğü {=if(s2, a, a + 1)} m/s²'dir.", en: "The magnitude of the raft's acceleration is {=if(s2, a, a + 1)} m/s².", de: "Der Betrag der Beschleunigung des Floßes beträgt {=if(s2, a, a + 1)} m/s²." } },
          { text: { tr: "Mert itmeyi bırakırsa salın ivmesinin büyüklüğü {=if(s3, F1 / m, (F1 + F2) / m)} m/s² olur.", en: "If Mert stops pushing, the magnitude of the raft's acceleration becomes {=if(s3, F1 / m, (F1 + F2) / m)} m/s².", de: "Hört Mert auf zu schieben, beträgt der Betrag der Beschleunigung {=if(s3, F1 / m, (F1 + F2) / m)} m/s²." } },
        ],
        steps: yargiSteps({ tr: "kuzeye", en: "north", de: "nach Norden" }, { tr: "Mert bırakınca yalnız F<sub>1</sub> kalır", en: "When Mert stops only F<sub>1</sub> remains", de: "Hört Mert auf, bleibt nur F<sub>1</sub>" }),
      },
    ],
  });
  // kuvvet yargısı kurguları için adım adım çözüm (yön ve "kalan kuvvet" cümlesi kurguya göre)
  function yargiSteps(dir, rest) {
    return {
      tr: [`Net kuvvet: |{F1} − {F2}| = {=abs(F1-F2)} N, büyük kuvvet yönünde. {if:F1 > F2|F<sub>1</sub> büyük olduğundan cisim ${dir.tr} hızlanır → I doğru.|F<sub>2</sub> büyük olduğundan cisim ${dir.tr} değil, ters yöne hızlanır → I yanlış.}`, "a = F<sub>net</sub> / m = {=abs(F1-F2)} / {m} = {a} m/s² → II {if:s2|doğru|yanlış}.", `${rest.tr}: a' = {F1} / {m} = {=F1/m} m/s² → III {if:s3|doğru|yanlış}.`],
      en: [`Net force: |{F1} − {F2}| = {=abs(F1-F2)} N, towards the larger force. {if:F1 > F2|F<sub>1</sub> is larger, so the object speeds up ${dir.en} → I true.|F<sub>2</sub> is larger, so it speeds up the other way, not ${dir.en} → I false.}`, "a = F<sub>net</sub> / m = {=abs(F1-F2)} / {m} = {a} m/s² → II {if:s2|true|false}.", `${rest.en}: a' = {F1} / {m} = {=F1/m} m/s² → III {if:s3|true|false}.`],
      de: [`Resultierende Kraft: |{F1} − {F2}| = {=abs(F1-F2)} N, in Richtung der größeren Kraft. {if:F1 > F2|F<sub>1</sub> ist größer, also wird der Körper ${dir.de} schneller → I richtig.|F<sub>2</sub> ist größer, also nicht ${dir.de}, sondern in Gegenrichtung → I falsch.}`, "a = F<sub>res</sub> / m = {=abs(F1-F2)} / {m} = {a} m/s² → II {if:s2|richtig|falsch}.", `${rest.de}: a' = {F1} / {m} = {=F1/m} m/s² → III {if:s3|richtig|falsch}.`],
    };
  }

  // --- İş ve enerji ---------------------------------------------------------------

  QB.add({
    id: "fiz-enerji-serbest-dusme",
    subject: "fizik",
    topic: "enerji",
    grade: 9,
    level: 2,
    vars: {
      v: { values: [10, 20, 30, 40, 50, 60] },
      h: "v * v / 20",
    },
    answer: "v",
    unit: "m/s",
    distractors: ["2 * h", "h", "v / 2", "sqrt(10 * h)"],
    text: {
      tr: "Yerden {h} m yükseklikten serbest bırakılan bir cisim yere kaç m/s hızla çarpar? (Hava direnci önemsiz, g = 10 m/s²)",
      en: "An object is dropped from rest {h} m above the ground. At what speed in m/s does it hit the ground? (Air resistance is negligible, g = 10 m/s²)",
      de: "Ein Körper wird aus {h} m Höhe aus der Ruhe fallen gelassen. Mit welcher Geschwindigkeit in m/s trifft er auf den Boden? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
    },
    // Kurgular: aynı model (v = √(2gh), enerji korunumu); farklı nesne ve yer.
    scenarios: [
      {}, // 1: ana şablon
      { // 2: bina çatısı
        text: { tr: "Bir binanın {h} m yüksekliğindeki çatısından serbest bırakılan bir taş yere kaç m/s hızla çarpar? (Hava direnci önemsiz, g = 10 m/s²)", en: "A stone is released from the roof of a building {h} m above the ground. At what speed in m/s does it hit the ground? (Ignore air resistance, g = 10 m/s²)", de: "Ein Stein wird vom {h} m hohen Dach eines Gebäudes losgelassen. Mit welcher Geschwindigkeit in m/s trifft er auf dem Boden auf? (Luftwiderstand vernachlässigbar, g = 10 m/s²)" },
      },
      { // 3: köprü
        text: { tr: "Yerden {h} m yüksekteki bir köprüden serbest bırakılan bir top yere kaç m/s hızla çarpar? (Hava direnci önemsiz, g = 10 m/s²)", en: "A ball is released from a bridge {h} m above the ground. At what speed in m/s does it hit the ground? (Ignore air resistance, g = 10 m/s²)", de: "Ein Ball wird von einer {h} m hohen Brücke losgelassen. Mit welcher Geschwindigkeit in m/s trifft er auf dem Boden auf? (Luftwiderstand vernachlässigbar, g = 10 m/s²)" },
      },
      { // 4: ağaç/elma
        text: { tr: "Yerden {h} m yükseklikteki bir daldan kopan bir elma yere kaç m/s hızla çarpar? (Hava direnci önemsiz, g = 10 m/s²)", en: "An apple falls from a branch {h} m above the ground. At what speed in m/s does it hit the ground? (Ignore air resistance, g = 10 m/s²)", de: "Ein Apfel fällt von einem Ast in {h} m Höhe. Mit welcher Geschwindigkeit in m/s trifft er auf dem Boden auf? (Luftwiderstand vernachlässigbar, g = 10 m/s²)" },
      },
      { // 5: balon
        text: { tr: "Yerden {h} m yükseklikte duran bir sıcak hava balonundan serbest bırakılan bir kum torbası yere kaç m/s hızla çarpar? (Hava direnci önemsiz, g = 10 m/s²)", en: "A sandbag is released from a hot-air balloon hovering {h} m above the ground. At what speed in m/s does it hit the ground? (Ignore air resistance, g = 10 m/s²)", de: "Ein Sandsack wird von einem in {h} m Höhe schwebenden Heißluftballon losgelassen. Mit welcher Geschwindigkeit in m/s trifft er auf dem Boden auf? (Luftwiderstand vernachlässigbar, g = 10 m/s²)" },
      },
    ],
  });

  QB.add({
    id: "fiz-enerji-verim",
    subject: "fizik",
    topic: "enerji",
    grade: 9,
    level: 2,
    vars: {
      m: { values: [20, 40, 50, 100] },
      h: { values: [5, 10, 12, 20] },
      t: { values: [5, 10, 20] },
      eta: { values: [50, 75, 80] },
      Pin: "m * 10 * h / t * 100 / eta",
    },
    where: "Pin == round(Pin)",
    answer: "Pin",
    unit: "W",
    distractors: ["m * 10 * h / t", "m * 10 * h / t * eta / 100", "m * 10 * h", "Pin * 2"],
    text: {
      tr: "Verimi %{eta} olan bir motor, {m} kg kütleli bir yükü {t} saniyede sabit hızla {h} m yükseğe çıkarıyor. Motorun harcadığı güç kaç W'tır? (g = 10 m/s²)",
      en: "A motor with an efficiency of {eta}% lifts a {m} kg load at constant speed through a height of {h} m in {t} seconds. How much power in watts does the motor consume? (g = 10 m/s²)",
      de: "Ein Motor mit einem Wirkungsgrad von {eta} % hebt eine Last von {m} kg in {t} Sekunden mit konstanter Geschwindigkeit {h} m hoch. Welche Leistung in Watt nimmt der Motor auf? (g = 10 m/s²)",
    },
    // Kurgular: aynı model (P_giriş = m·g·h/(η·t)); farklı bilinen/istenen (yararlı güç, verim, kayıp güç, harcanan enerji).
    scenarios: [
      {}, // 1: motor, harcanan güç (ana şablon)
      { // 2: asansör motoru — yararlı güç
        answer: "m * 10 * h / t", decimals: 0, unit: "W",
        distractors: ["Pin", "m * 10 * h", "m * 10 * h / t * eta", "Pin * eta / 100"],
        text: { tr: "Bir asansör motoru %{eta} verimle çalışırken {m} kg kütleli kabini {t} saniyede sabit hızla {h} m yükseğe çıkarıyor. Motorun kabini kaldırmak için kullandığı yararlı güç kaç W'tır? (g = 10 m/s²)", en: "An elevator motor working with an efficiency of {eta}% raises a {m} kg cabin through {h} m at constant speed in {t} seconds. What useful power does the motor use to lift the cabin, in W? (g = 10 m/s²)", de: "Ein Aufzugmotor mit einem Wirkungsgrad von {eta} % hebt eine Kabine von {m} kg in {t} Sekunden mit konstanter Geschwindigkeit {h} m hoch. Welche Nutzleistung setzt der Motor zum Heben der Kabine ein, in W? (g = 10 m/s²)" },
        steps: {
          tr: ["Yararlı güç, yükün potansiyel enerji artışının süreye oranıdır; verim bu değeri değiştirmez.", "P<sub>y</sub> = m·g·h / t = {m} · 10 · {h} / {t} = {=m*10*h/t} W."],
          en: ["The useful power is the gain in potential energy divided by the time; the efficiency does not change it.", "P<sub>u</sub> = m·g·h / t = {m} · 10 · {h} / {t} = {=m*10*h/t} W."],
          de: ["Die Nutzleistung ist der Zuwachs der potenziellen Energie geteilt durch die Zeit; der Wirkungsgrad ändert sie nicht.", "P<sub>n</sub> = m·g·h / t = {m} · 10 · {h} / {t} = {=m*10*h/t} W."],
        },
      },
      { // 3: pompa — verim bilinmiyor
        answer: "eta", decimals: 0, unit: "%",
        distractors: ["100 - eta", "100 * Pin / (m * 10 * h / t)", "eta / 2", "m * 10 * h / t"],
        text: { tr: "Bir pompa motoru {m} kg kütleli suyu {t} saniyede sabit hızla {h} m yükseğe çıkarıyor ve bu sırada {Pin} W güç harcıyor. Motorun verimi yüzde kaçtır? (g = 10 m/s²)", en: "A pump motor raises {m} kg of water through {h} m at constant speed in {t} seconds while consuming {Pin} W. What is the efficiency of the motor, in percent? (g = 10 m/s²)", de: "Ein Pumpenmotor hebt {m} kg Wasser in {t} Sekunden mit konstanter Geschwindigkeit {h} m hoch und nimmt dabei {Pin} W auf. Wie groß ist der Wirkungsgrad des Motors in Prozent? (g = 10 m/s²)" },
        steps: {
          tr: ["Verim = yararlı güç / harcanan güç; yararlı güç P<sub>y</sub> = m·g·h / t = {=m*10*h/t} W.", "η = {=m*10*h/t} / {Pin} = %{eta}."],
          en: ["Efficiency = useful power / consumed power; the useful power is P<sub>u</sub> = m·g·h / t = {=m*10*h/t} W.", "η = {=m*10*h/t} / {Pin} = {eta} %."],
          de: ["Wirkungsgrad = Nutzleistung / aufgenommene Leistung; die Nutzleistung ist P<sub>n</sub> = m·g·h / t = {=m*10*h/t} W.", "η = {=m*10*h/t} / {Pin} = {eta} %."],
        },
      },
      { // 4: tuğla paleti — ısıya dönüşen güç
        answer: "Pin - m * 10 * h / t", decimals: 0, unit: "W",
        distractors: ["Pin", "m * 10 * h / t", "Pin * eta / 100", "Pin + m * 10 * h / t"],
        text: { tr: "Verimi %{eta} olan bir elektrik motoru {m} kg kütleli bir tuğla paletini {t} saniyede sabit hızla {h} m yükseğe çıkarıyor. Motorun harcadığı gücün ısı olarak ve başka biçimlerde kaybolan kısmı kaç W'tır? (g = 10 m/s²)", en: "An electric motor with an efficiency of {eta}% raises a {m} kg pallet of bricks through {h} m at constant speed in {t} seconds. How much of the power the motor consumes is lost as heat and other forms, in W? (g = 10 m/s²)", de: "Ein Elektromotor mit einem Wirkungsgrad von {eta} % hebt eine Palette Ziegel von {m} kg in {t} Sekunden mit konstanter Geschwindigkeit {h} m hoch. Wie viel der aufgenommenen Leistung geht als Wärme und in anderer Form verloren, in W? (g = 10 m/s²)" },
        steps: {
          tr: ["Harcanan güç P = m·g·h / (t·η) = {Pin} W; yararlı güç m·g·h / t = {=m*10*h/t} W.", "Kayıp güç = {Pin} − {=m*10*h/t} = {=Pin-m*10*h/t} W."],
          en: ["Consumed power P = m·g·h / (t·η) = {Pin} W; useful power m·g·h / t = {=m*10*h/t} W.", "Lost power = {Pin} − {=m*10*h/t} = {=Pin-m*10*h/t} W."],
          de: ["Aufgenommene Leistung P = m·g·h / (t·η) = {Pin} W; Nutzleistung m·g·h / t = {=m*10*h/t} W.", "Verlustleistung = {Pin} − {=m*10*h/t} = {=Pin-m*10*h/t} W."],
        },
      },
      { // 5: teleferik — motorun harcadığı enerji
        answer: "Pin * t / 1000", decimals: 1, unit: "kJ",
        distractors: ["m * 10 * h / 1000", "Pin * t", "Pin / (t * 1000)", "m * 10 * h * t / 1000"],
        text: { tr: "Bir teleferik motoru %{eta} verimle çalışıyor ve {m} kg kütleli kabini {t} saniyede sabit hızla {h} m yükseğe çıkarıyor. Bu sürede motorun harcadığı toplam enerji kaç kJ'dür? (g = 10 m/s²)", en: "A cable-car motor works with an efficiency of {eta}% and lifts a {m} kg cabin through {h} m at constant speed in {t} seconds. How much total energy does the motor consume in this time, in kJ? (g = 10 m/s²)", de: "Ein Seilbahnmotor arbeitet mit einem Wirkungsgrad von {eta} % und hebt eine Kabine von {m} kg in {t} Sekunden mit konstanter Geschwindigkeit {h} m hoch. Wie viel Energie nimmt der Motor in dieser Zeit insgesamt auf, in kJ? (g = 10 m/s²)" },
        steps: {
          tr: ["Yararlı iş m·g·h = {=m*10*h} J; harcanan enerji E = yararlı iş / η.", "E = {=m*10*h} / {=eta/100} = {=m*10*h*100/eta} J = {=Pin*t/1000:1} kJ."],
          en: ["Useful work m·g·h = {=m*10*h} J; consumed energy E = useful work / η.", "E = {=m*10*h} / {=eta/100} = {=m*10*h*100/eta} J = {=Pin*t/1000:1} kJ."],
          de: ["Nutzarbeit m·g·h = {=m*10*h} J; aufgenommene Energie E = Nutzarbeit / η.", "E = {=m*10*h} / {=eta/100} = {=m*10*h*100/eta} J = {=Pin*t/1000:1} kJ."],
        },
      },
    ],
  });

  // Ray şekli: K'dan bırakılan nesne; o = {kind (K'daki nesne), cls (ray çizgisi), groove, ice, ad}
  const raySekil = (o) => (v, f) => {
    const s = f.svg(360, 232), base = 197, u = 22;
    const P = [["K", 30, v.hK], ["L", 115, v.hL], ["M", 200, v.hM], ["N", 285, v.hN]].map(([n, x, h]) => [n, x, base - h * u]);
    const pts = [[10, base - v.hK * u - 6], ...P.map(([, x, y]) => [x, y]), [345, base - 2 * u]];
    s.add(f.grid(20, base - 6 * u, 15, 6, u));
    s.add(o.ice ? f.curve(pts.map(([a, b]) => [a, b + 4]), "liq-edge") : "", o.groove ? f.curve(pts.map(([a, b]) => [a, b - 4]), "track") : "", f.curve(pts, o.cls || "track"));
    for (const [n, x, y] of P) {
      if (n === "K" && o.kind) s.add(f.nesne(o.kind, x - 12, y - 19, 24, 16, ""), f.text(x, y - 30, n, { halo: true }));
      else s.add(f.dot(x, y, 4), f.text(x, y - 14, n, { halo: true }));
    }
    s.add(f.line(10, base, 350, base), f.text(350, base + 14, "1 m", { cls: "mut", a: "end" }), o.ad ? f.text(10, 12, f.t(o.ad), { cls: "mut", a: "start" }) : "");
    return s;
  };
  QB.add({
    id: "fiz-enerji-ray-siralama",
    subject: "fizik",
    topic: "enerji",
    grade: 9,
    level: 3,
    vars: {
      hK: { values: [5, 6] },
      hL: { min: 0, max: 4 },
      hM: { min: 0, max: 4 },
      hN: { min: 0, max: 4 },
    },
    where: "!(hL == hM and hM == hN)",
    items: { L: "hK - hL", M: "hK - hM", N: "hK - hN" },
    symbol: "E",
    text: {
      tr: "Sürtünmesi önemsenmeyen bir rayın K noktasından serbest bırakılan cisim, L, M ve N noktalarından geçiyor. K, L, M, N noktalarının yerden yükseklikleri sırasıyla {hK} m, {hL} m, {hM} m ve {hN} m'dir. Cismin L, M, N noktalarındaki kinetik enerjileri E<sub>L</sub>, E<sub>M</sub>, E<sub>N</sub> arasındaki ilişki nedir?",
      en: "An object is released from rest at point K of a frictionless track and passes points L, M and N. The heights of K, L, M and N above the ground are {hK} m, {hL} m, {hM} m and {hN} m. How do its kinetic energies at L, M and N, E<sub>L</sub>, E<sub>M</sub>, E<sub>N</sub>, compare?",
      de: "Ein Körper wird im Punkt K einer reibungsfreien Bahn aus der Ruhe losgelassen und durchläuft die Punkte L, M und N. Die Höhen von K, L, M und N über dem Boden betragen {hK} m, {hL} m, {hM} m und {hN} m. Wie verhalten sich seine kinetischen Energien E<sub>L</sub>, E<sub>M</sub>, E<sub>N</sub> in L, M und N zueinander?",
    },
    figure: raySekil({ kind: "", ad: null }),
    // Kurgular: aynı model (sürtünmesiz ray: E_k = m·g·Δh); farklı yapı. Şekil ortak.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(360, 200);
        const base = 165, u = 22;
        const P = [["K", 30, v.hK], ["L", 115, v.hL], ["M", 200, v.hM], ["N", 285, v.hN]].map(([n, x, h]) => [n, x, base - h * u]);
        s.add(f.grid(20, base - 6 * u, 15, 6, u));
        s.add(f.curve([[10, base - v.hK * u - 6], ...P.map(([, x, y]) => [x, y]), [345, base - 2 * u]], "track"));
        for (const [n, x, y] of P) s.add(f.dot(x, y, 4), f.text(x, y - 14, n));
        s.add(f.line(10, base, 350, base), f.text(350, base + 14, "1 m", { cls: "mut", a: "end" }));
        return s;
      },
    },
    scenarios: [
      {}, // 1: ana şablon
      { // 2: lunapark treni
        figure: raySekil({ kind: "wagon", cls: "ln thick", ad: { tr: "lunapark treni rayı", en: "roller-coaster track", de: "Achterbahnschiene" } }),
        items: { L: "sqrt(hK - hL)", M: "sqrt(hK - hM)", N: "sqrt(hK - hN)" },
        lures: [{ L: "hL", M: "hM", N: "hN" }],
        symbol: "v",
        text: { tr: "Sürtünmesi önemsenmeyen bir lunapark rayında vagon, K noktasında durgun hâlden harekete başlıyor. K, L, M ve N noktalarının yerden yükseklikleri sırasıyla {hK} m, {hL} m, {hM} m ve {hN} m'dir. Vagonun L, M ve N noktalarından geçerkenki süratleri v<sub>L</sub>, v<sub>M</sub> ve v<sub>N</sub> arasındaki ilişki nedir?", en: "On a frictionless amusement-park track a car starts from rest at point K. The heights of K, L, M and N above the ground are {hK} m, {hL} m, {hM} m and {hN} m. How are the speeds v<sub>L</sub>, v<sub>M</sub> and v<sub>N</sub> of the car as it passes L, M and N related?", de: "Auf einer reibungsfreien Fahrgeschäftbahn startet ein Wagen im Punkt K aus der Ruhe. Die Höhen von K, L, M und N über dem Boden betragen {hK} m, {hL} m, {hM} m und {hN} m. Wie verhalten sich die Geschwindigkeiten v<sub>L</sub>, v<sub>M</sub> und v<sub>N</sub> des Wagens beim Durchfahren von L, M und N?" },
        steps: {
          tr: ["Mekanik enerji korunur: ½·v² = g·(h<sub>K</sub> − h) → v = √(2·g·(h<sub>K</sub> − h)).", "v<sub>L</sub> ∝ √{=hK-hL}, v<sub>M</sub> ∝ √{=hK-hM}, v<sub>N</sub> ∝ √{=hK-hN}: yükseklik farkı büyük olan nokta daha büyük süratlidir."],
          en: ["Mechanical energy is conserved: ½·v² = g·(h<sub>K</sub> − h) → v = √(2·g·(h<sub>K</sub> − h)).", "v<sub>L</sub> ∝ √{=hK-hL}, v<sub>M</sub> ∝ √{=hK-hM}, v<sub>N</sub> ∝ √{=hK-hN}: the point with the larger drop has the greater speed."],
          de: ["Die mechanische Energie bleibt erhalten: ½·v² = g·(h<sub>K</sub> − h) → v = √(2·g·(h<sub>K</sub> − h)).", "v<sub>L</sub> ∝ √{=hK-hL}, v<sub>M</sub> ∝ √{=hK-hM}, v<sub>N</sub> ∝ √{=hK-hN}: der Punkt mit dem größeren Höhenunterschied hat die größere Geschwindigkeit."],
        },
      },
      { // 3: bilye oluğu
        figure: raySekil({ kind: "marble", groove: true, ad: { tr: "bilye oluğu", en: "marble run", de: "Kugelbahn" } }),
        items: { L: "hL", M: "hM", N: "hN" },
        lures: [{ L: "hK - hL", M: "hK - hM", N: "hK - hN" }],
        symbol: "E<sub>p</sub>",
        text: { tr: "Sürtünmesiz bir bilye oluğunda bilye, K noktasından serbest bırakılıyor ve L, M, N noktalarından geçiyor. K, L, M ve N'nin yerden yükseklikleri sırasıyla {hK} m, {hL} m, {hM} m ve {hN} m'dir. Bilyenin bu noktalardaki yerçekimi potansiyel enerjileri (yer seviyesine göre) E<sub>p,L</sub>, E<sub>p,M</sub> ve E<sub>p,N</sub> arasındaki ilişki nedir?", en: "A marble is released at point K of a frictionless marble run and passes L, M and N. The heights of K, L, M and N above the ground are {hK} m, {hL} m, {hM} m and {hN} m. How are the gravitational potential energies (relative to ground level) E<sub>p,L</sub>, E<sub>p,M</sub> and E<sub>p,N</sub> of the marble at these points related?", de: "Eine Murmel wird im Punkt K einer reibungsfreien Murmelbahn losgelassen und durchläuft L, M und N. Die Höhen von K, L, M und N über dem Boden betragen {hK} m, {hL} m, {hM} m und {hN} m. Wie verhalten sich die Gravitationspotenzialenergien (bezogen auf den Boden) E<sub>p,L</sub>, E<sub>p,M</sub> und E<sub>p,N</sub> der Murmel an diesen Punkten?" },
        steps: {
          tr: ["Yerçekimi potansiyel enerjisi E<sub>p</sub> = m·g·h yalnız yüksekliğe bağlıdır (yer seviyesi h = 0).", "Yükseklikler {hL} m, {hM} m, {hN} m; E<sub>p</sub> sıralaması yükseklik sıralamasıyla aynıdır (eşit yükseklik eşit enerji)."],
          en: ["The gravitational potential energy E<sub>p</sub> = m·g·h depends only on the height (ground level h = 0).", "Heights {hL} m, {hM} m, {hN} m; the order of E<sub>p</sub> is the order of the heights (equal heights, equal energies)."],
          de: ["Die Gravitationspotenzialenergie E<sub>p</sub> = m·g·h hängt nur von der Höhe ab (Bodenniveau h = 0).", "Höhen {hL} m, {hM} m, {hN} m; die Reihenfolge von E<sub>p</sub> entspricht der der Höhen (gleiche Höhen, gleiche Energien)."],
        },
      },
      { // 4: kaykay parkı
        figure: raySekil({ kind: "skate", ad: { tr: "kaykay parkı", en: "skate park", de: "Skatepark" } }),
        vars: { hK: { values: [5, 6] }, hL: { min: 1, max: 4 }, hM: { min: 1, max: 4 }, hN: { min: 1, max: 4 } },
        items: { L: "(hK - hL) / hL", M: "(hK - hM) / hM", N: "(hK - hN) / hN" },
        lures: [{ L: "hL", M: "hM", N: "hN" }],
        symbol: "E<sub>k</sub> / E<sub>p</sub>",
        text: { tr: "Sürtünmesiz bir kaykay parkı yolunda kaykayacı K noktasından ilk hızsız harekete başlıyor. K, L, M ve N noktalarının yerden yükseklikleri sırasıyla {hK} m, {hL} m, {hM} m ve {hN} m'dir. Kaykayacının L, M ve N noktalarından geçerken kinetik enerjisinin potansiyel enerjisine oranı E<sub>k</sub>/E<sub>p</sub> hangi sıralamayı izler? (Potansiyel enerji yer seviyesine göre alınır.)", en: "On a frictionless skate-park track a skater starts from rest at point K. The heights of K, L, M and N above the ground are {hK} m, {hL} m, {hM} m and {hN} m. In what order are the ratios E<sub>k</sub>/E<sub>p</sub> of the skater's kinetic to potential energy at L, M and N? (Potential energy is measured from ground level.)", de: "Auf einer reibungsfreien Skatepark-Bahn startet eine Skaterin im Punkt K aus der Ruhe. Die Höhen von K, L, M und N über dem Boden betragen {hK} m, {hL} m, {hM} m und {hN} m. In welcher Reihenfolge stehen die Verhältnisse E<sub>k</sub>/E<sub>p</sub> von kinetischer zu potenzieller Energie in L, M und N? (Die potenzielle Energie wird auf den Boden bezogen.)" },
        steps: {
          tr: ["E<sub>k</sub> = m·g·(h<sub>K</sub> − h) ve E<sub>p</sub> = m·g·h olduğundan E<sub>k</sub>/E<sub>p</sub> = (h<sub>K</sub> − h) / h.", "L: ({hK} − {hL}) / {hL} = {=(hK-hL)/hL:2}, M: ({hK} − {hM}) / {hM} = {=(hK-hM)/hM:2}, N: ({hK} − {hN}) / {hN} = {=(hK-hN)/hN:2}. Alçak noktada oran büyüktür."],
          en: ["E<sub>k</sub> = m·g·(h<sub>K</sub> − h) and E<sub>p</sub> = m·g·h, so E<sub>k</sub>/E<sub>p</sub> = (h<sub>K</sub> − h) / h.", "L: ({hK} − {hL}) / {hL} = {=(hK-hL)/hL:2}, M: ({hK} − {hM}) / {hM} = {=(hK-hM)/hM:2}, N: ({hK} − {hN}) / {hN} = {=(hK-hN)/hN:2}. The ratio is larger at lower points."],
          de: ["E<sub>k</sub> = m·g·(h<sub>K</sub> − h) und E<sub>p</sub> = m·g·h, also E<sub>k</sub>/E<sub>p</sub> = (h<sub>K</sub> − h) / h.", "L: ({hK} − {hL}) / {hL} = {=(hK-hL)/hL:2}, M: ({hK} − {hM}) / {hM} = {=(hK-hM)/hM:2}, N: ({hK} − {hN}) / {hN} = {=(hK-hN)/hN:2}. Je tiefer der Punkt, desto größer das Verhältnis."],
        },
      },
      { // 5: kızak pisti
        figure: raySekil({ kind: "sled", ice: true, ad: { tr: "bobsley pisti", en: "bobsled run", de: "Bobbahn" } }),
        vars: { hK: { values: [5, 6] }, hL: { min: 0, max: 4 }, hM: { min: 0, max: 4 }, hN: { min: 0, max: 4 }, u0: { values: [2, 4, 6] } },
        items: { L: "u0 * u0 + 20 * (hK - hL)", M: "u0 * u0 + 20 * (hK - hM)", N: "u0 * u0 + 20 * (hK - hN)" },
        lures: [{ L: "hL", M: "hM", N: "hN" }],
        symbol: "v²",
        text: { tr: "Sürtünmesiz bir bobsley pistinde kızak, K noktasından {u0} m/s ilk süratle geçiyor. K, L, M ve N noktalarının yerden yükseklikleri sırasıyla {hK} m, {hL} m, {hM} m ve {hN} m'dir. Kızağın L, M ve N noktalarından geçerken süratlerinin kareleri v<sub>L</sub>², v<sub>M</sub>² ve v<sub>N</sub>² arasındaki ilişki nedir? (g = 10 m/s²)", en: "On a frictionless bobsleigh track a sled passes point K with an initial speed of {u0} m/s. The heights of K, L, M and N above the ground are {hK} m, {hL} m, {hM} m and {hN} m. How are the squares of the sled's speeds v<sub>L</sub>², v<sub>M</sub>² and v<sub>N</sub>² at L, M and N related? (g = 10 m/s²)", de: "Auf einer reibungsfreien Bobbahn fährt ein Schlitten mit der Anfangsgeschwindigkeit {u0} m/s durch Punkt K. Die Höhen von K, L, M und N über dem Boden betragen {hK} m, {hL} m, {hM} m und {hN} m. Wie verhalten sich die Quadrate der Geschwindigkeiten v<sub>L</sub>², v<sub>M</sub>² und v<sub>N</sub>² des Schlittens in L, M und N? (g = 10 m/s²)" },
        steps: {
          tr: ["Enerji korunumu: ½·v² = ½·u₀² + g·(h<sub>K</sub> − h) → v² = u₀² + 2·g·(h<sub>K</sub> − h).", "v<sub>L</sub>² = {=u0*u0+20*(hK-hL)}, v<sub>M</sub>² = {=u0*u0+20*(hK-hM)}, v<sub>N</sub>² = {=u0*u0+20*(hK-hN)} (m²/s²): ilk sürat ortak terimdir, sıralamayı yükseklik farkı belirler."],
          en: ["Energy conservation: ½·v² = ½·u₀² + g·(h<sub>K</sub> − h) → v² = u₀² + 2·g·(h<sub>K</sub> − h).", "v<sub>L</sub>² = {=u0*u0+20*(hK-hL)}, v<sub>M</sub>² = {=u0*u0+20*(hK-hM)}, v<sub>N</sub>² = {=u0*u0+20*(hK-hN)} (m²/s²): the initial speed is a common term, the drop decides the order."],
          de: ["Energieerhaltung: ½·v² = ½·u₀² + g·(h<sub>K</sub> − h) → v² = u₀² + 2·g·(h<sub>K</sub> − h).", "v<sub>L</sub>² = {=u0*u0+20*(hK-hL)}, v<sub>M</sub>² = {=u0*u0+20*(hK-hM)}, v<sub>N</sub>² = {=u0*u0+20*(hK-hN)} (m²/s²): die Anfangsgeschwindigkeit ist ein gemeinsamer Term, der Höhenunterschied bestimmt die Reihenfolge."],
        },
      },
    ],
  });
})();
