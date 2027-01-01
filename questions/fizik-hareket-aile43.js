// FİZİK · hareket (Maarif 10, orta) — aile-43 (#86): km/sa → m/s dönüşümlü sabit ivmeli hareket, ivmeli cismin sabit hızlıyı yakalaması,
// tepki süresi + fren (iki evreli durma mesafesi). Her kalıp ters soru ya da durum değişimi içerir; g = 10 m/s² gerekmez.
// Tüm sorular, metinler ve şekiller bu proje için özgündür. Cevaplar kodla hesaplanır; tools/dogruluk.js
// bağımsız çözümle (tools/solvers-aile43.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  const ex = (e, d = 2) => `abs(${Math.pow(10, d)} * (${e}) - round(${Math.pow(10, d)} * (${e}))) < 0.000001`;
  const yol = (f, y, x1 = 14, x2 = 326) => f.ground(x1, x2, y);
  const isaret = (f, x, y, h = 50) => f.line(x, y, x, y - h) + f.rect(x - 5, y - h - 14, 10, 14, "obj", 1); // dikme + levha
  const tekerlek = (f, x, y, r = 5) => f.circle(x, y, r, "obj");

  // ---------- 1) fiz10-hareket-kmh-ivmeli-yol-orta: sabit ivmeli hareket, hızlar km/sa ----------
  {
    QB.add({
      id: "fiz10-hareket-kmh-ivmeli-yol-orta", subject: "fizik", topic: "hareket", grade: 10, level: 2,
      aile: "h43-kmh", outcome: "FİZ.10.1.2", beceri: ["FBAB10"], celdiriciIsaret: true,
      unit: "m", decimals: 1,
      scenarios: [
        { // k1 otomobil durgun halden hızlanıyor: alınan yol
          vars: { v: { values: [36, 72, 90, 108] }, t: { values: [5, 6, 8, 10, 12] }, x: "v * t / 7.2" },
          where: [ex("x", 1)],
          answer: "x", distractors: ["2 * x", "x / 2", "v * t / 2", "x / 3.6"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 100;
            s.add(yol(f, y), f.car(30, y - 4, 50, ""), f.text(55, y - 46, "v = 0", { halo: true }), f.car(230, y - 4, 50, ""), f.text(255, y - 46, "v = " + f.$("v") + " km/h", { halo: true }),
              f.dimH(55, 255, y + 24, "x = ?", true, true), f.text(170, 24, "t = " + f.$("t") + " s", { halo: true }));
            return s;
          },
          text: X((w) => w("Düz bir yolda durmakta olan bir otomobil sabit ivmeyle hızlanarak {t} s sonra {v} km/sa hıza ulaşıyor. Otomobil bu süre içinde kaç m yol almıştır?",
            "A car at rest on a straight road accelerates uniformly and reaches {v} km/h after {t} s. How far does the car travel in this time, in m?",
            "Ein ruhendes Auto auf einer geraden Straße beschleunigt gleichmäßig und erreicht nach {t} s {v} km/h. Wie weit fährt das Auto in dieser Zeit, in m?")),
          steps: X((w) => [
            w("Önce m/s: v = {v} / 3,6 = {=v/3.6:1} m/s. Ortalama hız (başlangıç 0) = {=v/7.2:2} m/s.", "First in m/s: v = {v} / 3.6 = {=v/3.6:1} m/s. Average speed (starting from rest) = {=v/7.2:2} m/s.", "Zuerst in m/s: v = {v} / 3,6 = {=v/3.6:1} m/s. Mittlere Geschwindigkeit (aus der Ruhe) = {=v/7.2:2} m/s."),
            w("x = ortalama hız · t = {=v/7.2:2} · {t} = {x:1} m.", "x = average speed · t = {=v/7.2:2} · {t} = {x:1} m.", "x = mittlere Geschwindigkeit · t = {=v/7.2:2} · {t} = {x:1} m."),
          ]),
        },
        { // k2 tren frenleme: ivme büyüklüğü soruluyor
          unit: "m/s²", decimals: 2,
          vars: { v: { values: [36, 54, 72, 90] }, x: { values: [50, 100, 125, 200, 225, 250] }, a: "(v / 3.6) * (v / 3.6) / (2 * x)" },
          where: [ex("a", 2)],
          answer: "a", distractors: ["2 * a", "a / 2", "v * v / (2 * x)", "3.6 * a"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 100;
            s.add(yol(f, y), f.rect(30, y - 28, 34, 22, "obj", 3), f.rect(66, y - 28, 34, 22, "obj", 3), f.rect(102, y - 28, 34, 22, "obj", 3), tekerlek(f, 42, y - 3), tekerlek(f, 88, y - 3), tekerlek(f, 112, y - 3), tekerlek(f, 126, y - 3),
              f.text(83, y - 46, "v₀ = " + f.$("v") + " km/h", { halo: true }), isaret(f, 292, y), f.dashed(136, y - 12, 292, y - 12), f.dimH(136, 292, y + 24, "x = " + f.$("x") + " m", true, true), f.text(292, 16, FC(f, "durak", "stop", "Halt"), { halo: true }));
            return s;
          },
          text: X((w) => w("{v} km/sa hızla giden bir tren, sabit ivmeyle yavaşlayarak istasyonda tam {x} m ileride durmuştur. Trenin ivmesinin büyüklüğü kaç m/s²'dir?",
            "A train travelling at {v} km/h decelerates uniformly and comes to rest exactly {x} m ahead, at the station. What is the magnitude of the train's acceleration, in m/s²?",
            "Ein Zug mit {v} km/h bremst gleichmäßig ab und kommt genau {x} m weiter im Bahnhof zum Stehen. Wie groß ist der Betrag der Beschleunigung des Zuges, in m/s²?")),
          steps: X((w) => [
            w("v₀ = {v} / 3,6 = {=v/3.6:1} m/s. Son hız 0 olduğundan v² = 2·a·x (büyüklükler).", "v₀ = {v} / 3.6 = {=v/3.6:1} m/s. The final speed is 0, so v² = 2·a·x (magnitudes).", "v₀ = {v} / 3,6 = {=v/3.6:1} m/s. Die Endgeschwindigkeit ist 0, also v² = 2·a·x (Beträge)."),
            w("a = v₀² / (2x) = {=(v/3.6)*(v/3.6):2} / (2 · {x}) = {a:2} m/s².", "a = v₀² / (2x) = {=(v/3.6)*(v/3.6):2} / (2 · {x}) = {a:2} m/s².", "a = v₀² / (2x) = {=(v/3.6)*(v/3.6):2} / (2 · {x}) = {a:2} m/s²."),
          ]),
        },
        { // k3 motosiklet start çizgisinden bitişe: süre soruluyor
          unit: "s", decimals: 1,
          vars: { v: { values: [36, 72, 108] }, x: { values: [50, 100, 150, 200, 250, 300] }, t: "7.2 * x / v" },
          where: [ex("t", 1)],
          answer: "t", distractors: ["t / 2", "2 * t", "t / 3.6", "3.6 * t"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 104;
            s.add(yol(f, y), f.line(40, y, 40, y - 40, "thin"), f.text(40, y - 50, "START", { halo: true, size: 12 }), f.line(300, y, 300, y - 40, "thin"), f.text(300, y - 50, FC(f, "BİTİŞ", "FINISH", "ZIEL"), { halo: true, size: 12 }),
              tekerlek(f, 62, y - 8, 8), tekerlek(f, 94, y - 8, 8), f.line(62, y - 8, 76, y - 24), f.line(76, y - 24, 94, y - 8), f.line(76, y - 24, 70, y - 34), f.line(70, y - 34, 78, y - 34),
              f.dimH(40, 300, y + 24, "x = " + f.$("x") + " m", true, true), f.text(170, 24, FC(f, "v: 0 → ", "v: 0 → ", "v: 0 → ") + f.$("v") + " km/h", { halo: true }), f.text(170, 46, "t = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Durgun hâlden harekete geçen bir motosiklet, sabit ivmeyle hızlanarak start çizgisinden x = {x} m ötedeki bitiş çizgisini geçtiği anda {v} km/sa hıza ulaşıyor. Motosiklet bu mesafeyi kaç s'de almıştır?",
            "A motorcycle starts from rest and accelerates uniformly. At the moment it crosses the finish line x = {x} m beyond the start line its speed is {v} km/h. How long did it take to cover this distance, in s?",
            "Ein Motorrad startet aus der Ruhe und beschleunigt gleichmäßig. Beim Überqueren der x = {x} m entfernten Ziellinie hat es {v} km/h. Wie lange brauchte es für diese Strecke, in s?")),
          steps: X((w) => [
            w("v = {v} / 3,6 = {=v/3.6:1} m/s. Ortalama hız = v / 2 = {=v/7.2:2} m/s (sabit ivme, v₀ = 0).", "v = {v} / 3.6 = {=v/3.6:1} m/s. Average speed = v / 2 = {=v/7.2:2} m/s (uniform acceleration, v₀ = 0).", "v = {v} / 3,6 = {=v/3.6:1} m/s. Mittlere Geschwindigkeit = v / 2 = {=v/7.2:2} m/s (gleichmäßige Beschleunigung, v₀ = 0)."),
            w("t = x / ortalama hız = {x} / {=v/7.2:2} = {t:1} s.", "t = x / average speed = {x} / {=v/7.2:2} = {t:1} s.", "t = x / mittlere Geschwindigkeit = {x} / {=v/7.2:2} = {t:1} s."),
          ]),
        },
        { // k4 durum: zaten hareketli araç hızlanıyor (v₁ ≠ 0), alınan yol
          vars: { v1: { values: [18, 36, 54] }, v2: { values: [72, 90, 108] }, t: { values: [4, 5, 6, 8, 10] }, x: "(v1 + v2) * t / 7.2" },
          where: [ex("x", 1)],
          answer: "x", distractors: ["2 * x", "x / 2", "(v2 - v1) * t / 7.2", "v2 * t / 3.6"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 100;
            s.add(yol(f, y), f.car(24, y - 4, 50, ""), f.text(49, y - 46, f.$("v1") + " km/h", { halo: true }), f.car(240, y - 4, 50, ""), f.text(265, y - 46, f.$("v2") + " km/h", { halo: true }),
              f.arrow(86, y - 20, 126, y - 20, "acc", 8), f.dimH(49, 265, y + 24, "x = ?", true, true), f.text(170, 24, "t = " + f.$("t") + " s", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir otomobil {v1} km/sa hızla giderken gaza basarak sabit ivmeyle hızlanıyor ve {t} s sonra hızı {v2} km/sa oluyor. Otomobil bu {t} s içinde kaç m yol almıştır?",
            "A car travelling at {v1} km/h speeds up with constant acceleration and its speed becomes {v2} km/h after {t} s. How far does the car travel during these {t} s, in m?",
            "Ein Auto fährt mit {v1} km/h und beschleunigt gleichmäßig; nach {t} s beträgt seine Geschwindigkeit {v2} km/h. Welche Strecke legt das Auto in diesen {t} s zurück, in m?")),
          steps: X((w) => [
            w("Ortalama hız = (v₁ + v₂) / 2 = ({v1} + {v2}) / 2 = {=(v1+v2)/2:1} km/sa = {=(v1+v2)/7.2:2} m/s.", "Average speed = (v₁ + v₂) / 2 = ({v1} + {v2}) / 2 = {=(v1+v2)/2:1} km/h = {=(v1+v2)/7.2:2} m/s.", "Mittlere Geschwindigkeit = (v₁ + v₂) / 2 = ({v1} + {v2}) / 2 = {=(v1+v2)/2:1} km/h = {=(v1+v2)/7.2:2} m/s."),
            w("x = {=(v1+v2)/7.2:2} · {t} = {x:1} m.", "x = {=(v1+v2)/7.2:2} · {t} = {x:1} m.", "x = {=(v1+v2)/7.2:2} · {t} = {x:1} m."),
          ]),
        },
        { // k5 ters: fren izi ve ivmeden başlangıç hızı (km/sa)
          unit: "km/sa", decimals: 1,
          vars: { vm: { values: [10, 15, 20, 25, 30] }, a: { values: [2, 2.5, 4, 5] }, x: "vm * vm / (2 * a)", v: "3.6 * vm" },
          where: [ex("x", 1)],
          answer: "v", distractors: ["vm", "7.2 * vm", "1.8 * vm", "12.96 * vm"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 100, xe = 290, xs = xe - Math.min(220, 4 + v.x * 1.1);
            s.add(yol(f, y), f.line(xs, y - 3, xe, y - 3, "ln thick"), f.car(xs - 54, y - 4, 50, ""), f.text(xs - 29, y - 46, "v₀ = ?", { halo: true }), f.dimH(xs, xe, y + 24, "x = " + f.$("x") + " m", true, true),
              f.text(170, 24, FC(f, "fren izi, sabit yavaşlama a = ", "skid mark, constant deceleration a = ", "Bremsspur, konstante Verzögerung a = ") + f.$("a") + " m/s²", { halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir otomobil sürücüsü frene basıp tekerlekleri kilitlediğinde yolda x = {x} m uzunlukta bir fren izi bırakarak duruyor. Yavaşlamanın sabit ve {a} m/s² büyüklüğünde olduğu biliniyorsa otomobil frene basılmadan önce kaç km/sa hızla gidiyordu?",
            "A driver brakes hard and locks the wheels; the car leaves a skid mark of length x = {x} m and stops. The deceleration is constant with magnitude {a} m/s². At what speed was the car travelling before braking, in km/h?",
            "Eine Fahrerin bremst mit blockierenden Rädern; das Auto hinterlässt eine Bremsspur der Länge x = {x} m und kommt zum Stehen. Die Verzögerung ist konstant mit dem Betrag {a} m/s². Mit welcher Geschwindigkeit fuhr das Auto vor dem Bremsen, in km/h?")),
          steps: X((w) => [
            w("v² = 2·a·x → v₀ = √(2 · {a} · {x:1}) = {vm:1} m/s.", "v² = 2·a·x → v₀ = √(2 · {a} · {x:1}) = {vm:1} m/s.", "v² = 2·a·x → v₀ = √(2 · {a} · {x:1}) = {vm:1} m/s."),
            w("km/sa'e çevir: {vm:1} · 3,6 = {v:1} km/sa.", "Convert to km/h: {vm:1} · 3.6 = {v:1} km/h.", "In km/h umrechnen: {vm:1} · 3,6 = {v:1} km/h."),
          ]),
        },
      ],
    });
  }

  // ---------- 2) fiz10-hareket-ivmeli-yakalama-orta: durgun başlayan cisim sabit hızlıyı yakalıyor ----------
  {
    QB.add({
      id: "fiz10-hareket-ivmeli-yakalama-orta", subject: "fizik", topic: "hareket", grade: 10, level: 2,
      aile: "h43-yakalama", outcome: "FİZ.10.1.2", beceri: ["FBAB10"], celdiriciIsaret: true,
      unit: "s", decimals: 1,
      scenarios: [
        { // k1 polis aracı, hırsız aracı yan yana geçerken kalkıyor: yakalama süresi
          vars: { v: { values: [10, 15, 20, 25] }, a: { values: [2, 2.5, 4, 5] }, t: "2 * v / a" },
          where: [ex("t", 1)],
          answer: "t", distractors: ["v / a", "4 * v / a", "2 * v * a", "v / (2 * a)"],
          figure: (v, f) => {
            const s = f.svg(340, 160), y1 = 68, y2 = 128;
            s.add(f.line(14, y1 + 1, 326, y1 + 1, "thin"), f.line(14, y2 + 1, 326, y2 + 1, "thin"), f.car(30, y1, 50, ""), f.arrow(92, y1 - 14, 132, y1 - 14, "ln", 7), f.text(210, y1 - 18, FC(f, "hırsız: v = ", "thief: v = ", "Dieb: v = ") + f.$("v") + " m/s", { halo: true }),
              f.car(30, y2, 50, ""), f.text(210, y2 - 18, FC(f, "polis: v₀ = 0, a = ", "police: v₀ = 0, a = ", "Polizei: v₀ = 0, a = ") + f.$("a") + " m/s²", { halo: true, size: 12 }),
              f.text(170, 14, FC(f, "aynı anda yan yana", "side by side at the same instant", "gleichzeitig nebeneinander"), { halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Yolda durmakta olan bir polis aracının yanından {v} m/s sabit hızla bir hırsız aracı geçiyor. Geçtiği anda polis aracı {a} m/s² sabit ivmeyle harekete geçip aynı doğrultuda hırsızı kovalıyor. Polis aracı hırsız aracını kaç s sonra yakalar?",
            "A thief's car passes a stationary police car at a constant {v} m/s. At that moment the police car starts with a constant acceleration of {a} m/s² and chases the thief along the same line. After how many seconds does the police car catch up?",
            "Ein Fluchtauto fährt mit konstant {v} m/s an einem stehenden Polizeiauto vorbei. In diesem Moment fährt das Polizeiauto mit konstant {a} m/s² los und verfolgt es auf derselben Linie. Nach wie vielen Sekunden holt es das Fluchtauto ein?")),
          steps: X((w) => [
            w("Yakalama anında iki aracın konumu aynı: ½·a·t² = v·t.", "At the moment of catching up both cars are at the same position: ½·a·t² = v·t.", "Beim Einholen sind beide Autos am selben Ort: ½·a·t² = v·t."),
            w("t = 2v / a = 2 · {v} / {a} = {t:1} s.", "t = 2v / a = 2 · {v} / {a} = {t:1} s.", "t = 2v / a = 2 · {v} / {a} = {t:1} s."),
          ]),
        },
        { // k2 koşucuyu bisikletli yakalıyor: bisikletlinin ivmesi soruluyor
          unit: "m/s²", decimals: 2,
          vars: { v: { values: [4, 5, 6, 8] }, t: { values: [8, 10, 12, 16, 20] }, a: "2 * v / t" },
          where: [ex("a", 2)],
          answer: "a", distractors: ["v / t", "4 * v / t", "v / (2 * t)", "v * t / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 104;
            s.add(yol(f, y), f.kisi(40, y, 46, 1), f.text(66, y - 58, FC(f, "bisikletli", "cyclist", "Radfahrer"), { halo: true, size: 12 }), tekerlek(f, 66, y - 8, 8), tekerlek(f, 92, y - 8, 8), f.line(66, y - 8, 79, y - 22), f.line(79, y - 22, 92, y - 8),
              f.kisi(210, y, 46, 1), f.text(210, y - 58, "v = " + f.$("v") + " m/s", { halo: true }), f.arrow(228, y - 24, 268, y - 24, "ln", 7), f.text(170, 24, FC(f, "yakalama süresi t = ", "time to catch up t = ", "Einholzeit t = ") + f.$("t") + " s", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir bisikletli, yanından {v} m/s sabit hızla geçen koşucuyu yakalamak için durgun hâlden sabit ivmeyle harekete geçiyor ve koşucuyu tam {t} s sonra yakalıyor. Bisikletlinin ivmesi kaç m/s²'dir?",
            "A cyclist starts from rest with constant acceleration to catch a runner who passes at a constant {v} m/s, and catches the runner exactly {t} s later. What is the cyclist's acceleration, in m/s²?",
            "Ein Radfahrer startet aus der Ruhe mit konstanter Beschleunigung, um einen Läufer einzuholen, der mit konstant {v} m/s vorbeiläuft, und holt ihn genau {t} s später ein. Wie groß ist die Beschleunigung des Radfahrers, in m/s²?")),
          steps: X((w) => [
            w("Aynı anda aynı konum: ½·a·t² = v·t → a = 2v / t.", "Same position at the same time: ½·a·t² = v·t → a = 2v / t.", "Gleicher Ort zur gleichen Zeit: ½·a·t² = v·t → a = 2v / t."),
            w("a = 2 · {v} / {t} = {a:2} m/s².", "a = 2 · {v} / {t} = {a:2} m/s².", "a = 2 · {v} / {t} = {a:2} m/s²."),
          ]),
        },
        { // k3 kamyon–motosiklet: yakalama noktasının uzaklığı
          unit: "m", decimals: 1,
          vars: { v: { values: [10, 15, 20] }, a: { values: [2, 2.5, 4, 5] }, x: "2 * v * v / a" },
          where: [ex("x", 1)],
          answer: "x", distractors: ["v * v / a", "4 * v * v / a", "v * v / (2 * a)", "2 * v / a"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 100;
            s.add(yol(f, y), f.line(34, y, 34, y - 36, "thin"), f.text(20, y - 44, FC(f, "geçiş noktası", "crossing point", "Kreuzung"), { a: "start", halo: true, size: 11 }),
              f.rect(40, y - 30, 40, 22, "obj", 2), f.rect(80, y - 24, 16, 16, "obj", 2), tekerlek(f, 52, y - 4), tekerlek(f, 86, y - 4), f.text(110, y - 66, "v = " + f.$("v") + " m/s", { halo: true }),
              tekerlek(f, 126, y - 4, 6), tekerlek(f, 144, y - 4, 6), f.line(126, y - 4, 135, y - 20), f.line(135, y - 20, 144, y - 4), f.text(240, y - 66, "a = " + f.$("a") + " m/s²", { halo: true }),
              f.dashed(300, y - 36, 300, y), f.dimH(34, 300, y + 24, "x = ?", true, true));
            return s;
          },
          text: X((w) => w("Bir kavşakta kırmızı ışıkta bekleyen bir motosiklet, yeşil yanınca {a} m/s² sabit ivmeyle kalkıyor; tam o anda yanından {v} m/s sabit hızla bir kamyon geçiyor. Motosiklet kamyonu kavşaktan kaç m ötede yakalar?",
            "A motorcycle waiting at a red light starts with a constant acceleration of {a} m/s² when the light turns green; at that very moment a truck passes it at a constant {v} m/s. How far beyond the junction does the motorcycle catch the truck, in m?",
            "Ein an einer roten Ampel wartendes Motorrad fährt bei Grün mit konstant {a} m/s² los; genau in diesem Moment fährt ein Lastwagen mit konstant {v} m/s vorbei. Wie weit hinter der Kreuzung holt das Motorrad den Lastwagen ein, in m?")),
          steps: X((w) => [
            w("½·a·t² = v·t → t = 2v / a = 2 · {v} / {a} = {=2*v/a:1} s.", "½·a·t² = v·t → t = 2v / a = 2 · {v} / {a} = {=2*v/a:1} s.", "½·a·t² = v·t → t = 2v / a = 2 · {v} / {a} = {=2*v/a:1} s."),
            w("Kamyonun yolu: x = v·t = {v} · {=2*v/a:1} = {x:1} m (motosikletin ½·a·t²'si de aynı).", "The truck's path: x = v·t = {v} · {=2*v/a:1} = {x:1} m (½·a·t² of the motorcycle gives the same).", "Weg des Lastwagens: x = v·t = {v} · {=2*v/a:1} = {x:1} m (½·a·t² des Motorrads ergibt dasselbe)."),
          ]),
        },
        { // k4 durum: hırsız önde d m ile başlıyor, yakalama süresi (ikinci dereceden denklem)
          vars: { a: { values: [2, 4, 5] }, t: { values: [6, 8, 10, 12] }, v: { values: [5, 8, 10] }, d: "a * t * t / 2 - v * t" },
          where: ["d > 0", ex("d", 1)],
          answer: "t", distractors: ["2 * v / a", "d / v", "t + 2", "t / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 104;
            s.add(yol(f, y), f.car(24, y - 4, 50, ""), f.text(49, y - 46, "a = " + f.$("a") + " m/s²", { halo: true }), f.text(49, y - 62, FC(f, "durgun", "at rest", "in Ruhe"), { cls: "mut", halo: true }),
              f.car(180, y - 4, 50, ""), f.text(205, y - 46, "v = " + f.$("v") + " m/s", { halo: true }), f.arrow(238, y - 20, 278, y - 20, "ln", 7), f.dimH(74, 180, y + 24, "d = " + f.$("d") + " m", true, true));
            return s;
          },
          text: X((w) => w("Otoyol girişinde durmakta olan bir kamyonet, {d} m ilerisinden {v} m/s sabit hızla geçen bir traktöre yetişmek için o anda {a} m/s² sabit ivmeyle kalkıyor. Kamyonet traktöre kaç s sonra yetişir?",
            "A pick-up truck waiting at a motorway entrance starts with a constant acceleration of {a} m/s² at the instant a tractor passes {d} m ahead of it at a constant {v} m/s, in order to catch the tractor. After how many seconds does the pick-up catch the tractor?",
            "Ein an einer Autobahnauffahrt wartender Kleintransporter fährt mit konstant {a} m/s² los, genau als ein Traktor mit konstant {v} m/s {d} m vor ihm vorbeifährt, um ihn einzuholen. Nach wie vielen Sekunden holt der Transporter den Traktor ein?")),
          steps: X((w) => [
            w("Yakalama anında polisin yolu = hırsızın yolu + başlangıç farkı: ½·a·t² = v·t + d → ½ · {a} · t² = {v}·t + {d:1}.", "At the catch-up the police car's path = the thief's path + the initial gap: ½·a·t² = v·t + d → ½ · {a} · t² = {v}·t + {d:1}.", "Beim Einholen gilt Weg der Polizei = Weg des Diebs + Anfangsabstand: ½·a·t² = v·t + d → ½ · {a} · t² = {v}·t + {d:1}."),
            w("{=a/2:2}·t² − {v}·t − {d:1} = 0 denkleminin pozitif kökü: t = {t:0} s (kontrol: {=a*t*t/2:1} m = {=v*t:0} + {d:1}).", "The positive root of {=a/2:2}·t² − {v}·t − {d:1} = 0 is t = {t:0} s (check: {=a*t*t/2:1} m = {=v*t:0} + {d:1}).", "Die positive Lösung von {=a/2:2}·t² − {v}·t − {d:1} = 0 ist t = {t:0} s (Kontrolle: {=a*t*t/2:1} m = {=v*t:0} + {d:1})."),
          ]),
        },
        { // k5 v–t grafiği: yakalama anında ivmeli cismin hızı (2v)
          unit: "m/s", decimals: 1,
          vars: { v: { values: [10, 15, 20] }, a: { values: [2, 2.5, 4] }, t1: { values: [4, 5, 8] }, v1: "a * t1", vp: "2 * v" },
          where: ["v1 != 2 * v", "v1 <= 40", ex("v1", 1)],
          answer: "vp", distractors: ["v", "3 * v", "v1", "4 * v"],
          figure: (v, f) => {
            const s = f.svg(340, 206), tm = 2 * v.v / v.a * 1.1;
            s.add(f.graph({ x: 50, y: 20, w: 190, h: 120, xmax: tm, ymax: 2.3 * v.v, xticks: [v.t1], yticks: Math.abs(v.v1 - v.v) < 0.3 * v.v ? [v.v] : [v.v, v.v1], xLabel: "t (s)", yLabel: "v (m/s)", pts: [[0, v.v], [tm, v.v]] }),
              f.line(50, 140, 50 + 190 * (tm / tm), 140 - 120 * (v.a * tm / (2.3 * v.v)), "plot"), f.text(50, 172, FC(f, "sabit hızlı araç: v = ", "constant-speed car: v = ", "Auto, konstant: v = ") + f.$("v") + " m/s", { a: "start", halo: true, size: 12 }),
              f.text(50, 192, FC(f, "ivmeli araç: t = ", "accelerating car: t = ", "Auto, beschleunigt: t = ") + f.$("t1") + " s, v = " + f.$("v1") + " m/s", { a: "start", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir yolda iki araç aynı noktadan aynı anda geçiyor: biri {v} m/s sabit hızla gidiyor, diğeri durgun hâlden sabit ivmeyle hızlanıyor; ikinci aracın hızı t = {t1} s'de {v1} m/s'dir (v–t grafiği). İkinci araç birinciyi yakaladığı anda hızı kaç m/s'dir?",
            "Two cars pass the same point at the same instant on a road: one moves at a constant {v} m/s, the other starts from rest and accelerates uniformly; the second car's speed is {v1} m/s at t = {t1} s (v–t graph). What is the second car's speed at the moment it catches up with the first, in m/s?",
            "Zwei Autos passieren denselben Punkt zur gleichen Zeit: eines fährt mit konstant {v} m/s, das andere startet aus der Ruhe und beschleunigt gleichmäßig; seine Geschwindigkeit beträgt bei t = {t1} s {v1} m/s (v–t-Diagramm). Wie groß ist die Geschwindigkeit des zweiten Autos in dem Moment, in dem es das erste einholt, in m/s?")),
          steps: X((w) => [
            w("Grafikten ivme: a = {v1} / {t1} = {a:2} m/s². Yakalama anı yollar eşit olunca: ½·a·t² = v·t → t = 2v / a = {=2*v/a:1} s.", "From the graph a = {v1} / {t1} = {a:2} m/s². They meet when the distances are equal: ½·a·t² = v·t → t = 2v / a = {=2*v/a:1} s.", "Aus dem Diagramm a = {v1} / {t1} = {a:2} m/s². Sie treffen sich bei gleichen Wegen: ½·a·t² = v·t → t = 2v / a = {=2*v/a:1} s."),
            w("İkinci aracın hızı v₂ = a·t = {a:2} · {=2*v/a:1} = {vp:1} m/s (= 2v: yakalama anında hızı sabit hızlı aracın iki katıdır).", "The second car's speed is v₂ = a·t = {a:2} · {=2*v/a:1} = {vp:1} m/s (= 2v: at the catch-up it moves twice as fast as the constant-speed car).", "Die Geschwindigkeit des zweiten Autos ist v₂ = a·t = {a:2} · {=2*v/a:1} = {vp:1} m/s (= 2v: beim Einholen ist es doppelt so schnell)."),
          ]),
        },
      ],
    });
  }

  // ---------- 3) fiz10-hareket-tepki-fren-orta: tepki süresinde sabit hız + frenle yavaşlama ----------
  {
    QB.add({
      id: "fiz10-hareket-tepki-fren-orta", subject: "fizik", topic: "hareket", grade: 10, level: 2,
      aile: "h43-tepki", outcome: "FİZ.10.1.2", beceri: ["FBAB10"], celdiriciIsaret: true,
      unit: "m", decimals: 1,
      scenarios: [
        { // k1 toplam durma mesafesi
          vars: { v: { values: [10, 15, 20, 25, 30] }, tr: { values: [0.5, 0.8, 1] }, a: { values: [4, 5, 8] }, x: "v * tr + v * v / (2 * a)" },
          where: [ex("x", 1)],
          answer: "x", distractors: ["v * v / (2 * a)", "v * tr", "v * tr + v * v / a", "2 * v * tr + v * v / (2 * a)"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 100;
            s.add(yol(f, y), f.car(24, y - 4, 50, ""), f.text(49, y - 46, "v = " + f.$("v") + " m/s", { halo: true }), f.rect(300, y - 26, 20, 26, "obj", 2), f.text(310, y - 38, FC(f, "engel", "obstacle", "Hindernis"), { halo: true, size: 11 }),
              f.text(170, 24, FC(f, "tepki süresi t = ", "reaction time t = ", "Reaktionszeit t = ") + f.$("tr") + " s", { halo: true }), f.text(170, 46, FC(f, "fren: a = ", "braking: a = ", "Bremsen: a = ") + f.$("a") + " m/s²", { halo: true }), f.dimH(74, 300, y + 24, "x = ?", true, true));
            return s;
          },
          text: X((w) => w("Bir sürücü, yolda beliren bir engeli görünce {tr} s sonra frene basabiliyor (tepki süresi). Bu sürede araç {v} m/s sabit hızla ilerliyor; frene basıldıktan sonra {a} m/s² sabit ivmeyle yavaşlayarak duruyor. Sürücünün engeli görmesinden aracın durmasına kadar araç kaç m yol alır?",
            "A driver can only brake {tr} s after seeing an obstacle appear on the road (reaction time). During this time the car keeps moving at a constant {v} m/s; once the brakes are applied it slows down with a constant deceleration of {a} m/s² until it stops. How far does the car travel from the moment the driver sees the obstacle until it stops, in m?",
            "Eine Fahrerin kann erst {tr} s nach dem Erkennen eines Hindernisses bremsen (Reaktionszeit). In dieser Zeit fährt das Auto mit konstant {v} m/s weiter; nach dem Bremsen verzögert es mit konstant {a} m/s² bis zum Stillstand. Welche Strecke legt das Auto vom Erkennen des Hindernisses bis zum Stillstand zurück, in m?")),
          steps: X((w) => [
            w("Tepki süresinde sabit hız: x₁ = v·t = {v} · {tr} = {=v*tr:1} m.", "During the reaction time the speed is constant: x₁ = v·t = {v} · {tr} = {=v*tr:1} m.", "In der Reaktionszeit ist die Geschwindigkeit konstant: x₁ = v·t = {v} · {tr} = {=v*tr:1} m."),
            w("Frenleme: x₂ = v² / (2a) = {=v*v:0} / (2 · {a}) = {=v*v/(2*a):1} m. Toplam x = x₁ + x₂ = {x:1} m.", "Braking: x₂ = v² / (2a) = {=v*v:0} / (2 · {a}) = {=v*v/(2*a):1} m. Total x = x₁ + x₂ = {x:1} m.", "Bremsen: x₂ = v² / (2a) = {=v*v:0} / (2 · {a}) = {=v*v/(2*a):1} m. Gesamt x = x₁ + x₂ = {x:1} m."),
          ]),
        },
        { // k2 ters: tepki süresi soruluyor
          unit: "s", decimals: 2,
          vars: { v: { values: [10, 15, 20, 25, 30] }, tr: { values: [0.5, 0.8, 1, 1.2] }, a: { values: [4, 5, 8] }, x: "v * tr + v * v / (2 * a)" },
          where: [ex("x", 1)],
          answer: "tr", distractors: ["x / v", "(x - v * v / a) / v", "2 * tr", "tr / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 100;
            s.add(yol(f, y), f.rect(30, y - 28, 70, 22, "obj", 3), f.rect(104, y - 22, 26, 16, "obj", 2), tekerlek(f, 48, y - 3), tekerlek(f, 112, y - 3), f.text(80, y - 46, "v = " + f.$("v") + " m/s", { halo: true }),
              f.rect(280, y - 54, 12, 40, "obj", 2), f.circle(286, y - 46, 3, "dot"), f.circle(286, y - 34, 3, "obj"), f.circle(286, y - 22, 3, "obj"), f.line(286, y - 14, 286, y, "ln"), f.dimH(130, 286, y + 24, "x = " + f.$("x") + " m", true, true),
              f.text(170, 24, FC(f, "kırmızı ışık görüldüğü an → duruş", "red light seen → stop", "Rotlicht erkannt → Stillstand"), { halo: true, size: 12 }), f.text(170, 44, FC(f, "fren: a = ", "braking: a = ", "Bremsen: a = ") + f.$("a") + " m/s²", { halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("{v} m/s hızla giden bir kamyonun sürücüsü kırmızı ışığı görüyor, bir süre sonra frene basıyor ve {a} m/s² sabit ivmeyle yavaşlayarak ışığı gördüğü yerden tam {x} m sonra duruyor. Sürücünün tepki süresi kaç s'dir?",
            "The driver of a truck travelling at {v} m/s sees a red light, brakes a short time later and decelerates at a constant {a} m/s², stopping exactly {x} m from where the light was first seen. What is the driver's reaction time, in s?",
            "Der Fahrer eines Lastwagens mit {v} m/s sieht ein rotes Licht, bremst nach kurzer Zeit und verzögert mit konstant {a} m/s²; er kommt genau {x} m von der Stelle entfernt zum Stehen, an der er das Licht erkannt hat. Wie groß ist seine Reaktionszeit, in s?")),
          steps: X((w) => [
            w("Frenleme yolu: x₂ = v² / (2a) = {=v*v:0} / (2 · {a}) = {=v*v/(2*a):1} m.", "Braking distance: x₂ = v² / (2a) = {=v*v:0} / (2 · {a}) = {=v*v/(2*a):1} m.", "Bremsweg: x₂ = v² / (2a) = {=v*v:0} / (2 · {a}) = {=v*v/(2*a):1} m."),
            w("Tepki yolu x₁ = {x:1} − {=v*v/(2*a):1} = {=v*tr:1} m; t = x₁ / v = {=v*tr:1} / {v} = {tr:2} s.", "Reaction distance x₁ = {x:1} − {=v*v/(2*a):1} = {=v*tr:1} m; t = x₁ / v = {=v*tr:1} / {v} = {tr:2} s.", "Reaktionsweg x₁ = {x:1} − {=v*v/(2*a):1} = {=v*tr:1} m; t = x₁ / v = {=v*tr:1} / {v} = {tr:2} s."),
          ]),
        },
        { // k3 ters: en büyük güvenli hız
          unit: "m/s", decimals: 1,
          vars: { v: { values: [10, 15, 20, 25] }, tr: { values: [0.5, 1] }, a: { values: [4, 5, 8] }, d: "v * tr + v * v / (2 * a)" },
          where: [ex("d", 1)],
          answer: "v", distractors: ["sqrt(2 * a * d)", "d / tr", "2 * v", "v / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 100;
            s.add(yol(f, y), f.car(24, y - 4, 50, ""), f.text(49, y - 46, "v = ?", { halo: true }), f.rect(280, y - 30, 26, 30, "ghost", 2), f.text(293, y - 42, FC(f, "çukur", "pothole", "Schlagloch"), { halo: true, size: 11 }),
              f.dimH(74, 280, y + 24, "d = " + f.$("d") + " m", true, true), f.text(170, 24, FC(f, "tepki süresi t = ", "reaction time t = ", "Reaktionszeit t = ") + f.$("tr") + " s,  a = " + f.$("a") + " m/s²", { halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir sürücü, kendisinden d = {d} m ileride yolda bir çukur fark ediyor. Tepki süresi {tr} s'dir ve frene basınca {a} m/s² sabit ivmeyle yavaşlıyor. Aracın çukurun hemen önünde durabilmesi için çukuru fark ettiği andaki hızı kaç m/s olmalıdır?",
            "A driver notices a pothole d = {d} m ahead on the road. The reaction time is {tr} s and, once braking, the car decelerates at a constant {a} m/s². What must the speed of the car be at the moment the pothole is noticed so that it just stops in front of the pothole, in m/s?",
            "Eine Fahrerin bemerkt d = {d} m voraus ein Schlagloch. Die Reaktionszeit beträgt {tr} s, beim Bremsen verzögert das Auto mit konstant {a} m/s². Welche Geschwindigkeit muss das Auto beim Erkennen haben, um gerade noch vor dem Schlagloch zu stehen, in m/s?")),
          steps: X((w) => [
            w("d = v·t + v² / (2a) → {=1/(2*a):3}·v² + {tr}·v − {d:1} = 0.", "d = v·t + v² / (2a) → {=1/(2*a):3}·v² + {tr}·v − {d:1} = 0.", "d = v·t + v² / (2a) → {=1/(2*a):3}·v² + {tr}·v − {d:1} = 0."),
            w("Pozitif kök: v = {v:1} m/s (kontrol: {=v*tr:2} + {=v*v/(2*a):2} = {d:1} m).", "The positive root is v = {v:1} m/s (check: {=v*tr:2} + {=v*v/(2*a):2} = {d:1} m).", "Die positive Lösung ist v = {v:1} m/s (Kontrolle: {=v*tr:2} + {=v*v/(2*a):2} = {d:1} m)."),
          ]),
        },
        { // k4 durum: yol ıslanınca yavaşlama azalıyor, ek frenleme mesafesi
          vars: { v: { values: [15, 20, 25, 30] }, a1: { values: [6, 8] }, a2: { values: [3, 4] }, dx: "v * v / (2 * a2) - v * v / (2 * a1)" },
          where: ["a2 < a1", ex("dx", 1)],
          answer: "dx", distractors: ["v * v / (2 * a2)", "v * v / (2 * a1)", "v * v / (2 * (a1 - a2))", "v * v * (a1 + a2) / (2 * a1 * a2)"],
          figure: (v, f) => {
            const s = f.svg(340, 190);
            s.add(yol(f, 70, 14, 326), f.car(24, 66, 46, ""), f.text(47, 24, FC(f, "kuru yol: a = ", "dry road: a = ", "trocken: a = ") + f.$("a1") + " m/s²", { halo: true, size: 12 }), f.dashed(150, 40, 150, 70),
              yol(f, 150, 14, 326), f.car(24, 146, 46, ""), f.text(47, 104, FC(f, "ıslak yol: a = ", "wet road: a = ", "nass: a = ") + f.$("a2") + " m/s²", { halo: true, size: 12 }), f.dashed(290, 120, 290, 150), f.text(170, 6, "v = " + f.$("v") + " m/s", { halo: true, size: 12 }),
              f.dimH(150, 290, 166, "Δx = ?", true, true));
            return s;
          },
          text: X((w) => w("Bir otomobil {v} m/s hızla giderken frene basıyor. Kuru yolda {a1} m/s², ıslak yolda ise {a2} m/s² sabit ivmeyle yavaşlayabiliyor (tepki süresi ihmal edilir). Islak yolda duruş mesafesi kuru yola göre kaç m daha uzundur?",
            "A car travelling at {v} m/s brakes. On a dry road it can decelerate at a constant {a1} m/s², on a wet road at {a2} m/s² (reaction time neglected). By how many metres is the stopping distance on the wet road longer than on the dry road?",
            "Ein Auto mit {v} m/s bremst. Auf trockener Straße kann es mit konstant {a1} m/s² verzögern, auf nasser mit {a2} m/s² (Reaktionszeit vernachlässigt). Um wie viele Meter ist der Anhalteweg auf nasser Straße länger als auf trockener?")),
          steps: X((w) => [
            w("Kuru yol: x₁ = v² / (2a₁) = {=v*v:0} / (2 · {a1}) = {=v*v/(2*a1):1} m; ıslak yol: x₂ = {=v*v:0} / (2 · {a2}) = {=v*v/(2*a2):1} m.", "Dry road: x₁ = v² / (2a₁) = {=v*v:0} / (2 · {a1}) = {=v*v/(2*a1):1} m; wet road: x₂ = {=v*v:0} / (2 · {a2}) = {=v*v/(2*a2):1} m.", "Trocken: x₁ = v² / (2a₁) = {=v*v:0} / (2 · {a1}) = {=v*v/(2*a1):1} m; nass: x₂ = {=v*v:0} / (2 · {a2}) = {=v*v/(2*a2):1} m."),
            w("Fark: Δx = x₂ − x₁ = {=v*v/(2*a2):1} − {=v*v/(2*a1):1} = {dx:1} m.", "Difference: Δx = x₂ − x₁ = {=v*v/(2*a2):1} − {=v*v/(2*a1):1} = {dx:1} m.", "Differenz: Δx = x₂ − x₁ = {=v*v/(2*a2):1} − {=v*v/(2*a1):1} = {dx:1} m."),
          ]),
        },
        { // k5 durum: engele yetişemeden duramıyor — çarpma hızı soruluyor
          unit: "m/s", decimals: 1,
          vars: { v: { values: [20, 25, 30] }, tr: { values: [0.8, 1] }, a: { values: [5, 6, 8] }, vf: { values: [5, 10, 15] }, d: "v * tr + (v * v - vf * vf) / (2 * a)" },
          where: [ex("d", 1)],
          answer: "vf", distractors: ["v - vf", "vf + 4", "vf / 2", "v + vf"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 100;
            s.add(yol(f, y), f.car(24, y - 4, 50, ""), f.text(49, y - 46, "v = " + f.$("v") + " m/s", { halo: true }), f.rect(292, y - 30, 20, 30, "obj", 2), f.text(302, y - 42, FC(f, "engel", "obstacle", "Hindernis"), { halo: true, size: 11 }),
              f.dimH(74, 292, y + 24, "d = " + f.$("d") + " m", true, true), f.text(170, 24, FC(f, "tepki süresi ", "reaction time ", "Reaktionszeit ") + f.$("tr") + " s,  a = " + f.$("a") + " m/s²", { halo: true, size: 12 }), f.text(170, 46, FC(f, "çarpma hızı = ?", "impact speed = ?", "Aufprallgeschwindigkeit = ?"), { halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("{v} m/s hızla giden bir otomobilin sürücüsü, d = {d} m ileride duran bir engeli görüyor. Tepki süresi {tr} s'dir (bu sürede hız sabit); frene basınca otomobil {a} m/s² sabit ivmeyle yavaşlıyor ancak engele çarpmadan duramıyor. Otomobil engele kaç m/s hızla çarpar?",
            "The driver of a car travelling at {v} m/s sees a stationary obstacle d = {d} m ahead. The reaction time is {tr} s (the speed stays constant during it); after braking the car decelerates at a constant {a} m/s² but cannot stop before the obstacle. At what speed does the car hit the obstacle, in m/s?",
            "Die Fahrerin eines Autos mit {v} m/s sieht d = {d} m voraus ein stehendes Hindernis. Die Reaktionszeit beträgt {tr} s (dabei bleibt die Geschwindigkeit konstant); nach dem Bremsen verzögert das Auto mit konstant {a} m/s², kann aber nicht mehr rechtzeitig anhalten. Mit welcher Geschwindigkeit prallt es auf das Hindernis, in m/s?")),
          steps: X((w) => [
            w("Tepki yolu: {v} · {tr} = {=v*tr:1} m. Geriye frenleme için {d:1} − {=v*tr:1} = {=d-v*tr:1} m kalıyor.", "Reaction distance: {v} · {tr} = {=v*tr:1} m. That leaves {d:1} − {=v*tr:1} = {=d-v*tr:1} m for braking.", "Reaktionsweg: {v} · {tr} = {=v*tr:1} m. Für das Bremsen bleiben {d:1} − {=v*tr:1} = {=d-v*tr:1} m."),
            w("v_s² = v² − 2·a·x = {=v*v:0} − 2 · {a} · {=d-v*tr:1} = {=vf*vf:0} → v_s = {vf:1} m/s.", "v_f² = v² − 2·a·x = {=v*v:0} − 2 · {a} · {=d-v*tr:1} = {=vf*vf:0} → v_f = {vf:1} m/s.", "v_e² = v² − 2·a·x = {=v*v:0} − 2 · {a} · {=d-v*tr:1} = {=vf*vf:0} → v_e = {vf:1} m/s."),
          ]),
        },
      ],
    });
  }
})();
