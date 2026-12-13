// FİZİK · hareket (Maarif 10, kolay) — aile-38 (#68): zamansız hız denklemiyle son hız, hız değişiminden ivme,
// sabit hızlı iki hareketlinin varış farkı.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile38.js, YAZAR B bölümü) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const S12 = { size: 12, halo: true };

  // ---------- 1) fiz10-hareket-zamansiz-son-hiz-kolay: v² = v₀² ± 2·a·x ile son hız ----------
  QB.add({
    id: "fiz10-hareket-zamansiz-son-hiz-kolay", subject: "fizik", topic: "hareket", grade: 10, level: 1,
    aile: "hareket-zamansiz", outcome: "FİZ.10.1.2", beceri: ["FBAB10"], unit: "m/s", decimals: 0,
    scenarios: [
      { // k1 drag yarışı: durgun hâlden hızlanma
        vars: { v: { values: [30, 36, 40, 42, 45, 48] }, a: { values: [4, 4.5, 5, 6, 8] }, x: "v * v / (2 * a)" },
        where: [isInt("x"), "x >= 80", "x <= 300"],
        answer: "sqrt(2 * a * x)", distractors: ["sqrt(a * x)", "sqrt(2 * a * x) / 2", "2 * sqrt(a * x) + 0.5", "a * x / 10"],
        figure: (v, f) => {
          const s = f.svg(340, 140), x0 = 66, xe = x0 + 250 * v.x / 300;
          s.add(f.zemin("beton", 10, 330, 100), f.car(20, 96, 46), f.line(x0, 64, x0, 100, "dash"), f.line(xe, 64, xe, 100, "dash"),
            f.text(43, 28, "v₀ = 0", S12), f.arrow(20, 48, 62, 48, "acc", 8), f.text(70, 48, "a = " + f.n(v.a) + " m/s²", { size: 12, a: "start", halo: true }),
            f.text(xe + 8, 80, "v = ?", { size: 12, a: "start", halo: true }), f.dimH(x0, xe, 118, "x = " + f.n(v.x) + " m", true, true));
          return s;
        },
        text: X((w) => w("Bir drag yarışında otomobil, başlangıç çizgisinde durgun hâldeyken {a} m/s² sabit ivmeyle hızlanmaya başlıyor. Otomobil {x} m yol aldığında hızı kaç m/s olur?",
          "In a drag race a car starts from rest at the start line and accelerates at a constant {a} m/s². What is its speed, in m/s, after it has covered {x} m?",
          "Bei einem Dragrennen startet ein Auto aus dem Stand an der Startlinie und beschleunigt gleichmäßig mit {a} m/s². Wie groß ist seine Geschwindigkeit in m/s, nachdem es {x} m zurückgelegt hat?")),
        steps: X((w) => [
          w("Süre verilmediği için zamansız hız denklemi kullanılır: v² = v₀² + 2·a·x; durgun başladığından v₀ = 0.", "No time is given, so use the time-independent equation v² = v₀² + 2·a·x; it starts from rest, so v₀ = 0.", "Da keine Zeit gegeben ist, gilt v² = v₀² + 2·a·x; Start aus dem Stand, also v₀ = 0."),
          w("v² = 2 · {a} · {x} = {=2*a*x:0} → v = {=sqrt(2*a*x):0} m/s.", "v² = 2 · {a} · {x} = {=2*a*x:0} → v = {=sqrt(2*a*x):0} m/s.", "v² = 2 · {a} · {x} = {=2*a*x:0} → v = {=sqrt(2*a*x):0} m/s.")]),
      },
      { // k2 otoyola katılan otomobil: ilk hızı var, hızlanma şeridinde hızlanıyor
        vars: { v0: { values: [10, 12, 14, 15, 16] }, v: { values: [20, 24, 25, 28, 30] }, a: { values: [1, 1.5, 2, 2.5, 3] }, x: "(v * v - v0 * v0) / (2 * a)" },
        where: [isInt("x"), "x >= 50", "x <= 250"],
        answer: "sqrt(v0 * v0 + 2 * a * x)", distractors: ["sqrt(2 * a * x)", "v0 + sqrt(2 * a * x)", "sqrt(v0 * v0 + a * x)", "(v0 + sqrt(v0 * v0 + 2 * a * x)) / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 150), x0 = 66, xe = x0 + 230 * v.x / 250;
          s.add(f.line(10, 34, 330, 34), f.dashed(10, 70, Math.min(xe, 300), 70), f.line(10, 104, xe, 104), f.line(xe, 104, Math.min(xe + 30, 330), 70),
            f.line(Math.min(xe + 30, 330), 70, 330, 70), f.text(296, 52, FC(f, "ana yol", "main road", "Hauptstraße"), { size: 11, cls: "mut", halo: true }),
            f.car(20, 96, 46), f.text(43, 52, "v₀ = " + f.n(v.v0) + " m/s", S12), f.arrow(x0 + 10, 88, x0 + 48, 88, "acc", 8),
            f.text(140, 52, "a = " + f.n(v.a) + " m/s²", { size: 12, a: "start", halo: true }), f.dimH(x0, xe, 122, "x = " + f.n(v.x) + " m", true, true));
          return s;
        },
        text: X((w) => w("Otoyola bağlanan bir yolda {v0} m/s hızla giden bir otomobil, ana yola katılmak için hızlanma şeridinde {a} m/s² sabit ivmeyle hızlanıyor. Otomobil hızlanma şeridinde {x} m yol aldığında hızı kaç m/s olur?",
          "A car travelling at {v0} m/s on a slip road accelerates at a constant {a} m/s² in the acceleration lane to join the motorway. What is its speed, in m/s, after it has covered {x} m in the lane?",
          "Ein Auto fährt auf einer Autobahnauffahrt mit {v0} m/s und beschleunigt auf dem Beschleunigungsstreifen gleichmäßig mit {a} m/s², um sich einzufädeln. Wie groß ist seine Geschwindigkeit in m/s, nachdem es auf dem Streifen {x} m zurückgelegt hat?")),
        steps: X((w) => [
          w("İlk hız sıfır değildir: v² = v₀² + 2·a·x = {v0}² + 2 · {a} · {x} = {=v0*v0:0} + {=2*a*x:0} = {=v0*v0+2*a*x:0}.", "The initial speed is not zero: v² = v₀² + 2·a·x = {v0}² + 2 · {a} · {x} = {=v0*v0:0} + {=2*a*x:0} = {=v0*v0+2*a*x:0}.", "Die Anfangsgeschwindigkeit ist nicht null: v² = v₀² + 2·a·x = {v0}² + 2 · {a} · {x} = {=v0*v0:0} + {=2*a*x:0} = {=v0*v0+2*a*x:0}."),
          w("v = √{=v0*v0+2*a*x:0} = {=sqrt(v0*v0+2*a*x):0} m/s.", "v = √{=v0*v0+2*a*x:0} = {=sqrt(v0*v0+2*a*x):0} m/s.", "v = √{=v0*v0+2*a*x:0} = {=sqrt(v0*v0+2*a*x):0} m/s.")]),
      },
      { // k3 istasyona yaklaşan tren: yavaşlama
        vars: { v0: { values: [20, 25, 30, 32, 36] }, v: { values: [8, 10, 12, 15, 16, 20] }, a: { values: [0.5, 0.8, 1, 1.2, 1.6] }, x: "(v0 * v0 - v * v) / (2 * a)" },
        where: ["v < v0", isInt("x"), "x >= 120", "x <= 900"],
        answer: "sqrt(v0 * v0 - 2 * a * x)", distractors: ["sqrt(v0 * v0 + 2 * a * x)", "v0 - sqrt(2 * a * x)", "sqrt(2 * a * x)", "(v0 + sqrt(v0 * v0 - 2 * a * x)) / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 150), x0 = 86, xe = x0 + 230 * v.x / 900;
          s.add(f.zemin("ray", 10, 330, 110), f.simgeBuyuk("train", 54, 110 - 13 * 1.6, 1.6),
            f.arrow(30, 58, 76, 58, "acc", 8), f.text(53, 44, "v₀ = " + f.n(v.v0) + " m/s", S12),
            f.arrow(xe + 4, 80, xe - 36, 80, "ln", 8), f.text(xe + 10, 80, "a = " + f.n(v.a) + " m/s²", { size: 12, a: "start", halo: true }),
            f.line(xe, 92, xe, 110, "dash"), f.dimH(x0, xe, 128, "x = " + f.n(v.x) + " m", true, true));
          return s;
        },
        text: X((w) => w("İstasyona yaklaşan bir yolcu treni {v0} m/s hızla giderken frene basılıyor ve tren {a} m/s² büyüklüğünde sabit ivmeyle yavaşlıyor. Frenleme başladıktan sonra tren {x} m yol aldığında hızı kaç m/s olur?",
          "A passenger train approaching a station is travelling at {v0} m/s when the brakes are applied, and it slows down with a constant deceleration of magnitude {a} m/s². What is its speed, in m/s, after it has covered {x} m from the start of braking?",
          "Ein Personenzug fährt beim Einfahren in einen Bahnhof mit {v0} m/s, als gebremst wird; er wird mit einer konstanten Verzögerung vom Betrag {a} m/s² langsamer. Wie groß ist seine Geschwindigkeit in m/s, nachdem er ab Bremsbeginn {x} m zurückgelegt hat?")),
        steps: X((w) => [
          w("İvme hıza zıt yöndedir; zamansız hız denkleminde 2·a·x çıkarılır: v² = v₀² − 2·a·x = {=v0*v0:0} − {=2*a*x:0} = {=v0*v0-2*a*x:0}.", "The acceleration is opposite to the velocity, so 2·a·x is subtracted: v² = v₀² − 2·a·x = {=v0*v0:0} − {=2*a*x:0} = {=v0*v0-2*a*x:0}.", "Die Beschleunigung ist der Geschwindigkeit entgegengerichtet, 2·a·x wird abgezogen: v² = v₀² − 2·a·x = {=v0*v0:0} − {=2*a*x:0} = {=v0*v0-2*a*x:0}."),
          w("v = √{=v0*v0-2*a*x:0} = {=sqrt(v0*v0-2*a*x):0} m/s.", "v = √{=v0*v0-2*a*x:0} = {=sqrt(v0*v0-2*a*x):0} m/s.", "v = √{=v0*v0-2*a*x:0} = {=sqrt(v0*v0-2*a*x):0} m/s.")]),
      },
      { // k4 tüfek namlusu: çok kısa yolda çok büyük ivme, uzunluk cm
        vars: { v: { values: [300, 320, 360, 400, 480] }, Lc: { values: [50, 60, 64, 75, 80, 90] }, a: "v * v / (2 * Lc / 100)" },
        where: [isInt("a / 1000")],
        answer: "sqrt(2 * a * Lc / 100)", distractors: ["sqrt(2 * a * Lc)", "sqrt(a * Lc / 100)", "sqrt(2 * a * Lc / 100) / 2", "2 * sqrt(a * Lc / 100) + 1"],
        figure: (v, f) => {
          const k = v.Lc / 20, cx = 74 + 20 * k, cy = 74, s = f.svg(340, 150), xb = cx - 20 * k, xr = cx + 10 * k, yb = cy + (10.5 - 13) * k;
          s.add(f.simgeBuyuk("rifle", cx, cy, k), f.dimH(xb, xr, cy - 5 * k - 12, FC(f, "namlu: ", "barrel: ", "Lauf: ") + f.n(v.Lc) + " cm", false, true),
            f.arrow(xb - 4, yb, xb - 50, yb, "acc", 8), f.text(xb - 28, yb + 16, "v = ?", S12));
          return s;
        },
        text: X((w) => w("Atıcılık sporunda kullanılan bir tüfeğin namlusu {Lc} cm uzunluğundadır. Merminin, namlunun dibinde durgun hâlden başlayıp namlu boyunca {a} m/s² sabit ivmeyle hızlandığı varsayılıyor. Merminin namludan çıkış hızı kaç m/s'dir?",
          "The barrel of a target-shooting rifle is {Lc} cm long. The bullet starts from rest at the back of the barrel and is assumed to accelerate at a constant {a} m/s² along the barrel. What is the muzzle speed of the bullet in m/s?",
          "Der Lauf eines Sportgewehrs ist {Lc} cm lang. Das Geschoss startet im Lauf aus der Ruhe und wird nach Annahme längs des Laufs gleichmäßig mit {a} m/s² beschleunigt. Mit welcher Geschwindigkeit in m/s verlässt es die Mündung?")),
        steps: X((w) => [
          w("Yol metreye çevrilir: x = {Lc} cm = {=Lc/100:2} m; mermi durgun başladığından v₀ = 0.", "Convert the length to metres: x = {Lc} cm = {=Lc/100:2} m; the bullet starts from rest, so v₀ = 0.", "Länge in Meter: x = {Lc} cm = {=Lc/100:2} m; Start aus der Ruhe, also v₀ = 0."),
          w("v² = 2·a·x = 2 · {a} · {=Lc/100:2} = {=2*a*Lc/100:0} → v = {=sqrt(2*a*Lc/100):0} m/s.", "v² = 2·a·x = 2 · {a} · {=Lc/100:2} = {=2*a*Lc/100:0} → v = {=sqrt(2*a*Lc/100):0} m/s.", "v² = 2·a·x = 2 · {a} · {=Lc/100:2} = {=2*a*Lc/100:0} → v = {=sqrt(2*a*Lc/100):0} m/s.")]),
      },
      { // k5 şehir otobüsü: hızlar km/h, ivme m/s², cevap km/h
        unit: "km/h",
        vars: { v0: { values: [18, 36, 54] }, v: { values: [54, 72, 90] }, a: { values: [0.5, 1, 1.25, 1.5, 2] }, x: "((v / 3.6) * (v / 3.6) - (v0 / 3.6) * (v0 / 3.6)) / (2 * a)" },
        where: ["v > v0", isInt("x"), "x >= 50", "x <= 300"],
        answer: "3.6 * sqrt((v0 / 3.6) * (v0 / 3.6) + 2 * a * x)", distractors: ["sqrt(v0 * v0 + 2 * a * x)", "3.6 * sqrt(2 * a * x)", "sqrt((v0 / 3.6) * (v0 / 3.6) + 2 * a * x)", "v0 + 3.6 * sqrt(2 * a * x)"],
        figure: (v, f) => {
          const s = f.svg(340, 160), x0 = 76, xe = x0 + 240 * v.x / 300;
          s.add(f.bagil({ x1: 10, x2: 330, y0: 50, araclar: [{ x: 16, serit: 1, tur: "bus", w: 60, v: "v₀ = " + f.n(v.v0) + " km/h", vSag: true, yon: 1 }], olcu: [{ xa: x0, xb: xe, serit: 1, et: "x = " + f.n(v.x) + " m" }] }),
            f.text(216, 107, "a = " + f.n(v.a) + " m/s²", { size: 12, a: "start", halo: true }), f.line(xe, 118, xe, 130, "dash"));
          return s;
        },
        text: X((w) => w("Bir şehir otobüsü {v0} km/h hızla giderken yeşil dalgaya yetişmek için {a} m/s² sabit ivmeyle hızlanıyor. Otobüs hızlanmaya başladıktan sonra {x} m yol aldığında hızı kaç km/h olur?",
          "A city bus travelling at {v0} km/h accelerates at a constant {a} m/s² to catch the green wave. What is its speed, in km/h, after it has covered {x} m from the start of accelerating?",
          "Ein Stadtbus fährt mit {v0} km/h und beschleunigt gleichmäßig mit {a} m/s², um die grüne Welle zu erreichen. Wie groß ist seine Geschwindigkeit in km/h, nachdem er ab Beschleunigungsbeginn {x} m zurückgelegt hat?")),
        steps: X((w) => [
          w("Birimleri eşitle: v₀ = {v0} km/h = {=v0/3.6:0} m/s; v² = v₀² + 2·a·x = {=(v0/3.6)*(v0/3.6):0} + 2 · {a} · {x} = {=(v0/3.6)*(v0/3.6)+2*a*x:0}.", "Match the units: v₀ = {v0} km/h = {=v0/3.6:0} m/s; v² = v₀² + 2·a·x = {=(v0/3.6)*(v0/3.6):0} + 2 · {a} · {x} = {=(v0/3.6)*(v0/3.6)+2*a*x:0}.", "Einheiten angleichen: v₀ = {v0} km/h = {=v0/3.6:0} m/s; v² = v₀² + 2·a·x = {=(v0/3.6)*(v0/3.6):0} + 2 · {a} · {x} = {=(v0/3.6)*(v0/3.6)+2*a*x:0}."),
          w("v = {=sqrt((v0/3.6)*(v0/3.6)+2*a*x):0} m/s = {=sqrt((v0/3.6)*(v0/3.6)+2*a*x):0} · 3,6 = {=3.6*sqrt((v0/3.6)*(v0/3.6)+2*a*x):0} km/h.", "v = {=sqrt((v0/3.6)*(v0/3.6)+2*a*x):0} m/s = {=sqrt((v0/3.6)*(v0/3.6)+2*a*x):0} · 3.6 = {=3.6*sqrt((v0/3.6)*(v0/3.6)+2*a*x):0} km/h.", "v = {=sqrt((v0/3.6)*(v0/3.6)+2*a*x):0} m/s = {=sqrt((v0/3.6)*(v0/3.6)+2*a*x):0} · 3,6 = {=3.6*sqrt((v0/3.6)*(v0/3.6)+2*a*x):0} km/h.")]),
      },
    ],
  });

  // ---------- 2) fiz10-hareket-ivme-hiz-degisimi-kolay: a = Δv / Δt (birim, yavaşlama, yön değişimi, tablo, çarpışma) ----------
  QB.add({
    id: "fiz10-hareket-ivme-hiz-degisimi-kolay", subject: "fizik", topic: "hareket", grade: 10, level: 1,
    aile: "hareket-ivme-dv", outcome: "FİZ.10.1.2", beceri: ["FBAB10"], unit: "m/s²", decimals: 1,
    scenarios: [
      { // k1 hızlanan otomobil, hız göstergesi km/h
        vars: { v1: { values: [18, 36, 54] }, v2: { values: [72, 90, 108] }, t: { values: [4, 5, 6, 8, 10] }, A: "(v2 - v1) / 3.6 / t" },
        where: [isInt("A", 1)],
        answer: "(v2 - v1) / 3.6 / t", distractors: ["(v2 - v1) / t", "v2 / 3.6 / t", "(v2 + v1) / 3.6 / t", "(v2 - v1) / 3.6 / t / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 130);
          s.add(f.zemin("beton", 10, 330, 96), f.car(40, 92, 46), f.car(230, 92, 46),
            f.text(63, 42, "t = 0", S12), f.text(63, 22, f.n(v.v1) + " km/h", S12), f.text(253, 42, "t = " + f.n(v.t) + " s", S12), f.text(253, 22, f.n(v.v2) + " km/h", S12),
            f.arrow(120, 76, 190, 76, "acc", 8));
          return s;
        },
        text: X((w) => w("Düz bir yolda hızlanan bir otomobilin hız göstergesi t = 0 anında {v1} km/h, {t} s sonra {v2} km/h gösteriyor. Otomobilin bu aralıktaki (sabit kabul edilen) ivmesi kaç m/s²'dir?",
          "On a straight road the speedometer of an accelerating car shows {v1} km/h at t = 0 and {v2} km/h {t} s later. What is the car's (assumed constant) acceleration in this interval, in m/s²?",
          "Auf einer geraden Straße zeigt der Tacho eines beschleunigenden Autos bei t = 0 {v1} km/h und {t} s später {v2} km/h. Wie groß ist die (als konstant angenommene) Beschleunigung in diesem Zeitraum in m/s²?")),
        steps: X((w) => [
          w("Hız değişimi m/s'ye çevrilir: Δv = ({v2} − {v1}) km/h = {=v2-v1:0} / 3,6 = {=(v2-v1)/3.6:1} m/s.", "Convert the change in speed to m/s: Δv = ({v2} − {v1}) km/h = {=v2-v1:0} / 3.6 = {=(v2-v1)/3.6:1} m/s.", "Geschwindigkeitsänderung in m/s: Δv = ({v2} − {v1}) km/h = {=v2-v1:0} / 3,6 = {=(v2-v1)/3.6:1} m/s."),
          w("a = Δv / Δt = {=(v2-v1)/3.6:1} / {t} = {=(v2-v1)/3.6/t:1} m/s².", "a = Δv / Δt = {=(v2-v1)/3.6:1} / {t} = {=(v2-v1)/3.6/t:1} m/s².", "a = Δv / Δt = {=(v2-v1)/3.6:1} / {t} = {=(v2-v1)/3.6/t:1} m/s².")]),
      },
      { // k2 yavaşlayan hızlı tren, ivmenin büyüklüğü
        vars: { v1: { values: [180, 216, 252, 288] }, v2: { values: [36, 72, 108] }, t: { values: [20, 25, 40, 50, 80] }, A: "(v1 - v2) / 3.6 / t" },
        where: [isInt("A", 1), "A >= 0.4", "A <= 2"],
        answer: "(v1 - v2) / 3.6 / t", distractors: ["(v1 - v2) / t", "v1 / 3.6 / t", "(v1 + v2) / 3.6 / t", "(v1 - v2) / 3.6 * t / 100"],
        figure: (v, f) => {
          const s = f.svg(340, 130);
          s.add(f.zemin("ray", 10, 330, 100), f.simgeBuyuk("train", 70, 100 - 13 * 1.5, 1.5), f.simgeBuyuk("train", 260, 100 - 13 * 1.5, 1.5),
            f.text(70, 44, "t = 0", S12), f.text(70, 24, f.n(v.v1) + " km/h", S12), f.text(260, 44, "t = " + f.n(v.t) + " s", S12), f.text(260, 24, f.n(v.v2) + " km/h", S12),
            f.arrow(130, 66, 196, 66, "ln", 8), f.text(163, 52, FC(f, "yavaşlıyor", "slowing down", "bremst"), { size: 11, cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir hızlı tren {v1} km/h hızla giderken frenleniyor ve {t} s sonra hızı {v2} km/h'ye iniyor. Trenin bu aralıktaki (sabit kabul edilen) ivmesinin büyüklüğü kaç m/s²'dir?",
          "A high-speed train travelling at {v1} km/h brakes, and {t} s later its speed has dropped to {v2} km/h. What is the magnitude of its (assumed constant) acceleration in this interval, in m/s²?",
          "Ein Hochgeschwindigkeitszug fährt mit {v1} km/h und bremst; {t} s später beträgt seine Geschwindigkeit {v2} km/h. Wie groß ist der Betrag seiner (als konstant angenommenen) Beschleunigung in diesem Zeitraum in m/s²?")),
        steps: X((w) => [
          w("Hızlar m/s'ye çevrilir: {v1} km/h = {=v1/3.6:0} m/s, {v2} km/h = {=v2/3.6:0} m/s; Δv = {=v2/3.6:0} − {=v1/3.6:0} = −{=(v1-v2)/3.6:0} m/s.", "Convert the speeds: {v1} km/h = {=v1/3.6:0} m/s, {v2} km/h = {=v2/3.6:0} m/s; Δv = {=v2/3.6:0} − {=v1/3.6:0} = −{=(v1-v2)/3.6:0} m/s.", "Umrechnen: {v1} km/h = {=v1/3.6:0} m/s, {v2} km/h = {=v2/3.6:0} m/s; Δv = {=v2/3.6:0} − {=v1/3.6:0} = −{=(v1-v2)/3.6:0} m/s."),
          w("İvmenin büyüklüğü |Δv| / Δt = {=(v1-v2)/3.6:0} / {t} = {=(v1-v2)/3.6/t:1} m/s² (yönü harekete zıt).", "The magnitude of the acceleration is |Δv| / Δt = {=(v1-v2)/3.6:0} / {t} = {=(v1-v2)/3.6/t:1} m/s² (opposite to the motion).", "Betrag der Beschleunigung: |Δv| / Δt = {=(v1-v2)/3.6:0} / {t} = {=(v1-v2)/3.6/t:1} m/s² (der Bewegung entgegen).")]),
      },
      { // k3 bilardo topu banda çarpıp geri dönüyor: yön değişimi, temas süresi ms
        decimals: 0,
        vars: { v1: { values: [2, 2.5, 3, 4] }, v2: { values: [1, 1.5, 2, 2.5] }, dt: { values: [5, 8, 10] }, A: "(v1 + v2) / (dt / 1000)" },
        where: ["v2 < v1", isInt("A")],
        answer: "(v1 + v2) / (dt / 1000)", distractors: ["(v1 - v2) / (dt / 1000)", "(v1 + v2) / dt", "v1 / (dt / 1000)", "(v1 + v2) / (dt / 100)"],
        figure: (v, f) => {
          const s = f.svg(340, 140);
          s.add(f.rect(20, 110, 280, 10, "liq2"), f.line(20, 110, 300, 110), f.duvar(300, 40, 120, 1), f.circle(200, 96, 14),
            f.arrow(90, 62, 160, 62, "acc", 8), f.text(125, 46, "v₁ = " + f.n(v.v1) + " m/s", S12),
            f.arrow(160, 84, 100, 84, "acc", 8), f.text(92, 84, "v₂ = " + f.n(v.v2) + " m/s", { size: 12, a: "end", halo: true }),
            f.text(260, 30, FC(f, "bant", "cushion", "Bande"), { size: 11, cls: "mut", halo: true }), f.text(160, 132, FC(f, "temas süresi: ", "contact time: ", "Kontaktzeit: ") + f.n(v.dt) + " ms", S12));
          return s;
        },
        text: X((w) => w("Bir bilardo topu masanın bandına dik doğrultuda {v1} m/s hızla çarpıyor ve bantla {dt} ms temas ettikten sonra aynı doğrultuda {v2} m/s hızla geri dönüyor. Temas süresince topun ortalama ivmesinin büyüklüğü kaç m/s²'dir?",
          "A billiard ball hits the cushion of the table head-on at {v1} m/s and, after {dt} ms of contact, rebounds along the same line at {v2} m/s. What is the magnitude of the ball's average acceleration during the contact, in m/s²?",
          "Eine Billardkugel trifft senkrecht mit {v1} m/s auf die Bande und prallt nach {dt} ms Kontakt auf derselben Linie mit {v2} m/s zurück. Wie groß ist der Betrag der mittleren Beschleunigung der Kugel während des Kontakts in m/s²?")),
        steps: X((w) => [
          w("Bandın yönü + alınırsa ilk hız +{v1} m/s, son hız −{v2} m/s'dir; Δv = −{v2} − {v1} = −{=v1+v2:1} m/s (hızlar toplanır).", "Taking the direction towards the cushion as +, the initial velocity is +{v1} m/s and the final −{v2} m/s; Δv = −{v2} − {v1} = −{=v1+v2:1} m/s (the speeds add).", "Richtung zur Bande als +: Anfangsgeschwindigkeit +{v1} m/s, Endgeschwindigkeit −{v2} m/s; Δv = −{v2} − {v1} = −{=v1+v2:1} m/s (die Beträge addieren sich)."),
          w("Δt = {dt} ms = {=dt/1000:3} s; |a| = {=v1+v2:1} / {=dt/1000:3} = {=(v1+v2)/(dt/1000):0} m/s².", "Δt = {dt} ms = {=dt/1000:3} s; |a| = {=v1+v2:1} / {=dt/1000:3} = {=(v1+v2)/(dt/1000):0} m/s².", "Δt = {dt} ms = {=dt/1000:3} s; |a| = {=v1+v2:1} / {=dt/1000:3} = {=(v1+v2)/(dt/1000):0} m/s².")]),
      },
      { // k4 deney arabası: hız ölçüm tablosu
        vars: { v0: { values: [0.4, 0.5, 0.6, 0.8] }, a: { values: [0.2, 0.3, 0.4, 0.5] }, T: { values: [2, 3] }, va: "v0 + a * T", vb: "v0 + 2 * a * T" },
        answer: "(vb - v0) / (2 * T)", distractors: ["vb / (2 * T)", "(vb - v0) / T", "vb / T", "(vb + v0) / (2 * T)"],
        figure: (v, f) => {
          const s = f.svg(340, 96);
          s.add(f.zemin("plain", 10, 136, 60), f.nesne("cart", 50, 36, 50, 24),
            f.table(148, 18, [66, 40, 40, 40], 26, [["t (s)", "0", f.n(v.T), f.n(2 * v.T)], ["v (m/s)", f.n(v.v0, 1), f.n(v.va, 1), f.n(v.vb, 1)]]),
            f.arrow(56, 22, 96, 22, "acc", 8));
          return s;
        },
        text: X((w) => w("Düz bir rayda sabit ivmeyle hızlanan bir deney arabasının hızı, eşit zaman aralıklarıyla ölçülüp şekildeki tabloya yazılıyor. Arabanın ivmesi kaç m/s²'dir?",
          "The speed of a lab cart speeding up with constant acceleration on a straight track is measured at equal time intervals and recorded in the table. What is the cart's acceleration in m/s²?",
          "Die Geschwindigkeit eines Versuchswagens, der auf einer geraden Schiene gleichmäßig beschleunigt, wird in gleichen Zeitabständen gemessen und in die Tabelle eingetragen. Wie groß ist die Beschleunigung des Wagens in m/s²?")),
        steps: X((w) => [
          w("Sabit ivmede hız her eşit aralıkta aynı miktar artar; ilk ve son satır alınır: Δv = {=vb:1} − {v0} = {=vb-v0:1} m/s, Δt = {=2*T:0} s.", "With constant acceleration the speed rises by the same amount in each equal interval; take the first and last columns: Δv = {=vb:1} − {v0} = {=vb-v0:1} m/s, Δt = {=2*T:0} s.", "Bei konstanter Beschleunigung nimmt v in gleichen Abständen gleich stark zu; erste und letzte Spalte: Δv = {=vb:1} − {v0} = {=vb-v0:1} m/s, Δt = {=2*T:0} s."),
          w("a = Δv / Δt = {=vb-v0:1} / {=2*T:0} = {=(vb-v0)/(2*T):1} m/s².", "a = Δv / Δt = {=vb-v0:1} / {=2*T:0} = {=(vb-v0)/(2*T):1} m/s².", "a = Δv / Δt = {=vb-v0:1} / {=2*T:0} = {=(vb-v0)/(2*T):1} m/s².")]),
      },
      { // k5 çarpışma testi: otomobil engele çarpıp çok kısa sürede duruyor
        decimals: 0,
        vars: { v: { values: [36, 54, 72] }, dt: { values: [0.08, 0.1, 0.12, 0.15, 0.2] }, A: "v / 3.6 / dt" },
        where: [isInt("A")],
        answer: "v / 3.6 / dt", distractors: ["v / dt", "v / 3.6 * dt * 100", "v / 3.6 / dt / 2", "v / 3.6 / (dt * 10)"],
        figure: (v, f) => {
          const s = f.svg(340, 130);
          s.add(f.zemin("beton", 10, 300, 100), f.rect(270, 46, 26, 54, "obj"), f.text(283, 34, FC(f, "beton engel", "concrete barrier", "Betonblock"), { size: 11, cls: "mut", halo: true }),
            f.car(200, 96, 66), f.arrow(110, 66, 170, 66, "acc", 8), f.text(140, 50, f.n(v.v) + " km/h", S12),
            f.text(16, 20, FC(f, "durma süresi: ", "stopping time: ", "Anhaltezeit: ") + f.n(v.dt) + " s", { size: 12, a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir çarpışma testinde {v} km/h hızla giden bir otomobil sabit bir beton engele çarpıyor ve {dt} s içinde duruyor. Çarpışma süresince otomobilin ortalama ivmesinin büyüklüğü kaç m/s²'dir?",
          "In a crash test a car travelling at {v} km/h hits a fixed concrete barrier and comes to rest within {dt} s. What is the magnitude of the car's average acceleration during the crash, in m/s²?",
          "Bei einem Crashtest prallt ein Auto mit {v} km/h auf einen festen Betonblock und kommt innerhalb von {dt} s zum Stehen. Wie groß ist der Betrag der mittleren Beschleunigung des Autos während des Aufpralls in m/s²?")),
        steps: X((w) => [
          w("İlk hız {v} km/h = {=v/3.6:0} m/s, son hız 0; |Δv| = {=v/3.6:0} m/s.", "Initial speed {v} km/h = {=v/3.6:0} m/s, final speed 0; |Δv| = {=v/3.6:0} m/s.", "Anfangsgeschwindigkeit {v} km/h = {=v/3.6:0} m/s, Endgeschwindigkeit 0; |Δv| = {=v/3.6:0} m/s."),
          w("|a| = |Δv| / Δt = {=v/3.6:0} / {dt} = {=v/3.6/dt:0} m/s².", "|a| = |Δv| / Δt = {=v/3.6:0} / {dt} = {=v/3.6/dt:0} m/s².", "|a| = |Δv| / Δt = {=v/3.6:0} / {dt} = {=v/3.6/dt:0} m/s².")]),
      },
    ],
  });

  // ---------- 3) fiz10-hareket-varis-farki-kolay: sabit hızlı iki hareketlinin varış farkı ----------
  // iki yolun ölçekli çizimi: A–B düz yol (kısa) ve tepeden geçen yol (uzun); uzunluklar d1 (uzun) ve d2 (kısa) ile orantılı
  const ikiYol = (f, s, d1, d2, et1, et2) => {
    const k = Math.min(240 / d2, 128 / Math.sqrt(d1 * d1 - d2 * d2)), D = k * d2, xa = 170 - D / 2, xb = xa + D, y = 104, h = (k / 2) * Math.sqrt(d1 * d1 - d2 * d2);
    s.add(f.line(xa, y, xb, y), f.polyline([[xa, y], [(xa + xb) / 2, y - h], [xb, y]]), f.dot(xa, y), f.dot(xb, y),
      f.text(xa - 14, y, "A", { a: "end", halo: true }), f.text(xb + 14, y, "B", { a: "start", halo: true }),
      f.text((xa + xb) / 2, y - h - 12, et1, S12), f.text((xa + xb) / 2, y + 16, et2, S12));
  };
  QB.add({
    id: "fiz10-hareket-varis-farki-kolay", subject: "fizik", topic: "hareket", grade: 10, level: 1,
    aile: "hareket-varis-farki", outcome: "FİZ.10.1.1", beceri: ["FBAB10"], unit: "s", decimals: 0,
    scenarios: [
      { // k1 iki bisikletli aynı parkurda aynı anda çıkıyor
        vars: { d: { values: [1200, 1800, 2400, 3600] }, v1: { values: [4, 5, 6, 8] }, v2: { values: [6, 8, 10, 12] } },
        where: ["v2 > v1", isInt("d / v1 - d / v2")],
        answer: "d / v1 - d / v2", distractors: ["d / (v2 - v1)", "d / v1", "d / v2", "d / (v1 + v2)"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(f.line(20, 70, 320, 70, "thin"), f.line(20, 116, 320, 116, "thin"), f.line(56, 52, 56, 120, "dash"), f.line(300, 52, 300, 120, "dash"),
            f.simge("bike", 36, 57), f.simge("bike", 36, 103), f.text(90, 48, "K: " + f.n(v.v1) + " m/s", { size: 12, a: "start", halo: true }), f.text(90, 94, "L: " + f.n(v.v2) + " m/s", { size: 12, a: "start", halo: true }),
            f.text(300, 40, FC(f, "bitiş", "finish", "Ziel"), { size: 11, cls: "mut", halo: true }), f.dimH(56, 300, 136, "d = " + f.n(v.d) + " m", true, true));
          return s;
        },
        text: X((w) => w("Bisikletliler K ve L, {d} m uzunluğundaki düz bir parkurun başlangıcından aynı anda yola çıkıyor ve sabit hızlarla gidiyor: K {v1} m/s, L {v2} m/s. L bitiş çizgisine vardıktan kaç s sonra K varır?",
          "Cyclists K and L leave the start of a straight {d} m course at the same moment and ride at constant speeds: K at {v1} m/s, L at {v2} m/s. How many seconds after L does K reach the finish line?",
          "Die Radfahrer K und L starten gleichzeitig am Anfang einer geraden {d} m langen Strecke und fahren mit konstanten Geschwindigkeiten: K mit {v1} m/s, L mit {v2} m/s. Wie viele Sekunden nach L erreicht K die Ziellinie?")),
        steps: X((w) => [
          w("Sabit hızda t = d / v: t<sub>K</sub> = {d} / {v1} = {=d/v1:0} s, t<sub>L</sub> = {d} / {v2} = {=d/v2:0} s.", "At constant speed t = d / v: t<sub>K</sub> = {d} / {v1} = {=d/v1:0} s, t<sub>L</sub> = {d} / {v2} = {=d/v2:0} s.", "Bei konstanter Geschwindigkeit t = d / v: t<sub>K</sub> = {d} / {v1} = {=d/v1:0} s, t<sub>L</sub> = {d} / {v2} = {=d/v2:0} s."),
          w("Fark: {=d/v1:0} − {=d/v2:0} = {=d/v1-d/v2:0} s.", "Difference: {=d/v1:0} − {=d/v2:0} = {=d/v1-d/v2:0} s.", "Differenz: {=d/v1:0} − {=d/v2:0} = {=d/v1-d/v2:0} s.")]),
      },
      { // k2 aynı anda varış için ekspresin gecikmeli kalkışı: km, km/h → dakika
        unit: { tr: "dk", en: "min", de: "min" },
        vars: { d: { values: [120, 180, 240, 300] }, v1: { values: [60, 80, 90, 100, 120] }, v2: { values: [150, 160, 180, 200, 240] } },
        where: [isInt("60 * d / v1"), isInt("60 * d / v2")],
        answer: "60 * (d / v1 - d / v2)", distractors: ["60 * d / (v2 - v1)", "d / v1 - d / v2", "60 * d / v1", "60 * d / (v1 + v2)"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(f.zemin("ray", 20, 320, 70), f.zemin("ray", 20, 320, 126), f.simge("train", 40, 57), f.simge("train", 40, 113),
            f.text(70, 40, FC(f, "yolcu treni: ", "local train: ", "Regionalzug: ") + f.n(v.v1) + " km/h", { size: 12, a: "start", halo: true }),
            f.text(70, 96, FC(f, "ekspres: ", "express: ", "Express: ") + f.n(v.v2) + " km/h", { size: 12, a: "start", halo: true }),
            f.line(20, 30, 20, 132, "dash"), f.line(320, 30, 320, 132, "dash"), f.dimH(20, 320, 144, "d = " + f.n(v.d) + " km", true, true));
          return s;
        },
        text: X((w) => w("Bir istasyondan, demiryoluyla {d} km uzaktaki başka bir istasyona önce bir yolcu treni kalkıyor; yolcu treni {v1} km/h sabit hızla ve durmadan gidiyor. Aynı hattı {v2} km/h sabit hızla durmadan giden bir ekspres tren, yolcu treninden kaç dakika sonra kalkarsa iki tren varış istasyonuna aynı anda varır?",
          "A local train leaves a station for another station {d} km away along the track and runs at a constant {v1} km/h without stopping. An express train runs on the same line at a constant {v2} km/h without stopping. How many minutes after the local train must the express leave so that both trains reach the destination at the same moment?",
          "Ein Regionalzug fährt von einem Bahnhof zu einem {d} km entfernten Bahnhof ab und fährt ohne Halt mit konstant {v1} km/h. Ein Expresszug fährt auf derselben Strecke ohne Halt mit konstant {v2} km/h. Wie viele Minuten nach dem Regionalzug muss der Express abfahren, damit beide gleichzeitig am Zielbahnhof ankommen?")),
        steps: X((w) => [
          w("Yolculuk süreleri: t₁ = {d} / {v1} sa = {=60*d/v1:0} dk, t₂ = {d} / {v2} sa = {=60*d/v2:0} dk (1 sa = 60 dk).", "Travel times: t₁ = {d} / {v1} h = {=60*d/v1:0} min, t₂ = {d} / {v2} h = {=60*d/v2:0} min (1 h = 60 min).", "Fahrzeiten: t₁ = {d} / {v1} h = {=60*d/v1:0} min, t₂ = {d} / {v2} h = {=60*d/v2:0} min (1 h = 60 min)."),
          w("Aynı anda varmaları için ekspres, yolculuk sürelerinin farkı kadar geç kalkmalıdır: {=60*d/v1:0} − {=60*d/v2:0} = {=60*(d/v1-d/v2):0} dakika.", "To arrive together, the express must leave later by the difference of the travel times: {=60*d/v1:0} − {=60*d/v2:0} = {=60*(d/v1-d/v2):0} minutes.", "Damit beide gleichzeitig ankommen, muss der Express um die Differenz der Fahrzeiten später abfahren: {=60*d/v1:0} − {=60*d/v2:0} = {=60*(d/v1-d/v2):0} Minuten.")]),
      },
      { // k3 yelkenli yarışı: hızlı tekne bitirdiğinde yavaş olan bitişe ne kadar uzakta (yol)
        unit: "m",
        vars: { d: { values: [1200, 1500, 1800, 2400] }, v1: { values: [3, 4, 5] }, v2: { values: [4, 5, 6] } },
        where: ["v2 > v1", isInt("d / v2"), isInt("d - v1 * d / v2")],
        answer: "d - v1 * d / v2", distractors: ["v1 * d / v2", "v2 * d / v1 - d", "d * (v2 - v1) / (v1 + v2)", "(v2 - v1) * d / v2 / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(f.su(20, 320, 72), f.su(20, 320, 120), f.simge("boat", 40, 60), f.simge("boat", 40, 108),
            f.text(70, 44, "K: " + f.n(v.v1) + " m/s", { size: 12, a: "start", halo: true }), f.text(70, 92, "L: " + f.n(v.v2) + " m/s", { size: 12, a: "start", halo: true }),
            f.line(300, 36, 300, 124, "dash"), f.text(300, 26, FC(f, "bitiş", "finish", "Ziel"), { size: 11, cls: "mut", halo: true }), f.dimH(40, 300, 138, "d = " + f.n(v.d) + " m", true, true));
          return s;
        },
        text: X((w) => w("Bir yelken yarışında K ve L tekneleri, {d} m uzunluğundaki düz bir parkurun başlangıç çizgisinden aynı anda çıkıyor ve sabit hızlarla gidiyor: K {v1} m/s, L {v2} m/s. L bitiş çizgisine vardığı anda K bitiş çizgisine kaç m uzaklıktadır?",
          "In a sailing race the boats K and L cross the start line of a straight {d} m course at the same moment and sail at constant speeds: K at {v1} m/s, L at {v2} m/s. At the moment L reaches the finish line, how far from the finish line, in m, is K?",
          "Bei einer Segelregatta überqueren die Boote K und L gleichzeitig die Startlinie einer geraden {d} m langen Strecke und segeln mit konstanten Geschwindigkeiten: K mit {v1} m/s, L mit {v2} m/s. Wie weit in m ist K von der Ziellinie entfernt, wenn L sie erreicht?")),
        steps: X((w) => [
          w("L'nin yarışı bitirme süresi t = {d} / {v2} = {=d/v2:0} s; bu sürede K, {v1} · {=d/v2:0} = {=v1*d/v2:0} m gider.", "L finishes after t = {d} / {v2} = {=d/v2:0} s; in this time K covers {v1} · {=d/v2:0} = {=v1*d/v2:0} m.", "L braucht t = {d} / {v2} = {=d/v2:0} s; in dieser Zeit legt K {v1} · {=d/v2:0} = {=v1*d/v2:0} m zurück."),
          w("K'nin bitişe uzaklığı: {d} − {=v1*d/v2:0} = {=d-v1*d/v2:0} m.", "K's distance from the finish: {d} − {=v1*d/v2:0} = {=d-v1*d/v2:0} m.", "Abstand von K zum Ziel: {d} − {=v1*d/v2:0} = {=d-v1*d/v2:0} m.")]),
      },
      { // k4 iki farklı yol: uzun ama hızlı otoyol, kısa ama yavaş şehir yolu
        unit: { tr: "dk", en: "min", de: "min" },
        vars: { d1: { values: [60, 72, 80, 90] }, v1: { values: [90, 100, 120] }, d2: { values: [40, 45, 48, 50] }, v2: { values: [40, 50, 60] } },
        where: ["d1 > d2 * 1.2", isInt("60 * d2 / v2"), isInt("60 * d1 / v1"), "d2 / v2 - d1 / v1 >= 0.1"],
        answer: "60 * (d2 / v2 - d1 / v1)", distractors: ["60 * (d1 - d2) / (v1 - v2)", "d2 / v2 - d1 / v1", "60 * d2 / v2", "60 * (d1 + d2) / (v1 + v2)"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          ikiYol(f, s, v.d1, v.d2, FC(f, "otoyol: ", "motorway: ", "Autobahn: ") + f.n(v.d1) + " km, " + f.n(v.v1) + " km/h",
            FC(f, "şehir yolu: ", "town road: ", "Landstraße: ") + f.n(v.d2) + " km, " + f.n(v.v2) + " km/h");
          return s;
        },
        text: X((w) => w("A kentinden B kentine iki yol vardır: {d1} km uzunluğundaki otoyolda {v1} km/h, {d2} km uzunluğundaki şehir yolunda {v2} km/h sabit hızla gidilebiliyor. Otoyolu seçen bir sürücü, şehir yolunu seçene göre B'ye kaç dakika önce varır? (İkisi aynı anda çıkıyor ve yolda durmuyor.)",
          "There are two roads from town A to town B: on the {d1} km motorway one can drive at a constant {v1} km/h, on the {d2} km town road at a constant {v2} km/h. How many minutes earlier does a driver who takes the motorway reach B than one who takes the town road? (Both leave at the same time and do not stop.)",
          "Von Stadt A nach Stadt B führen zwei Wege: Auf der {d1} km langen Autobahn fährt man konstant {v1} km/h, auf der {d2} km langen Landstraße konstant {v2} km/h. Wie viele Minuten früher erreicht ein Fahrer über die Autobahn B als einer über die Landstraße? (Beide fahren gleichzeitig los und halten nicht.)")),
        steps: X((w) => [
          w("Otoyol: t₁ = {d1} / {v1} sa = {=60*d1/v1:0} dk; şehir yolu: t₂ = {d2} / {v2} sa = {=60*d2/v2:0} dk.", "Motorway: t₁ = {d1} / {v1} h = {=60*d1/v1:0} min; town road: t₂ = {d2} / {v2} h = {=60*d2/v2:0} min.", "Autobahn: t₁ = {d1} / {v1} h = {=60*d1/v1:0} min; Landstraße: t₂ = {d2} / {v2} h = {=60*d2/v2:0} min."),
          w("Daha uzun olmasına karşın otoyol daha kısa sürer; fark {=60*d2/v2:0} − {=60*d1/v1:0} = {=60*(d2/v2-d1/v1):0} dakika.", "Although longer, the motorway takes less time; difference {=60*d2/v2:0} − {=60*d1/v1:0} = {=60*(d2/v2-d1/v1):0} minutes.", "Obwohl länger, dauert die Autobahn kürzer; Differenz {=60*d2/v2:0} − {=60*d1/v1:0} = {=60*(d2/v2-d1/v1):0} Minuten.")]),
      },
      { // k5 kuryeler: bisikletli önce çıkıyor, otomobilli sonra; kim kaç dakika önce varır
        unit: { tr: "dk", en: "min", de: "min" },
        vars: { d: { values: [6, 8, 9, 10, 12] }, v1: { values: [12, 15, 18] }, v2: { values: [36, 40, 45, 60] }, t0: { values: [5, 8, 10, 12] } },
        where: [isInt("60 * d / v1"), isInt("60 * d / v2"), "60 * d / v1 - 60 * d / v2 - t0 >= 3"],
        answer: "60 * d / v1 - 60 * d / v2 - t0", distractors: ["60 * d / v1 - 60 * d / v2", "60 * d / v1 - 60 * d / v2 + t0", "60 * d / (v2 - v1) - t0", "60 * d / v2 + t0"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(f.line(20, 72, 320, 72, "thin"), f.line(20, 118, 320, 118, "thin"), f.simge("bike", 46, 59), f.simge("car", 46, 104), f.line(26, 40, 26, 124, "dash"), f.line(310, 40, 310, 124, "dash"),
            f.text(76, 50, FC(f, "bisiklet: ", "bicycle: ", "Fahrrad: ") + f.n(v.v1) + " km/h", { size: 12, a: "start", halo: true }),
            f.text(76, 96, FC(f, "otomobil: ", "car: ", "Auto: ") + f.n(v.v2) + " km/h, " + FC(f, f.n(v.t0) + " dk sonra çıkar", "leaves " + f.n(v.t0) + " min later", f.n(v.t0) + " min später"), { size: 12, a: "start", halo: true }),
            f.text(310, 30, FC(f, "teslimat", "delivery", "Ziel"), { size: 11, cls: "mut", halo: true }), f.dimH(26, 310, 140, "d = " + f.n(v.d) + " km", true, true));
          return s;
        },
        text: X((w) => w("Bir paket servisi, {d} km uzaklıktaki aynı adrese iki kurye gönderiyor. Bisikletli kurye {v1} km/h sabit hızla hemen yola çıkıyor; otomobilli kurye ise {t0} dakika sonra aynı yerden {v2} km/h sabit hızla çıkıyor. Otomobilli kurye adrese, bisikletli kuryeden kaç dakika önce varır?",
          "A delivery service sends two couriers to the same address {d} km away. The cyclist leaves at once at a constant {v1} km/h; the courier by car leaves the same place {t0} minutes later at a constant {v2} km/h. How many minutes before the cyclist does the courier by car arrive?",
          "Ein Lieferdienst schickt zwei Kuriere zur selben, {d} km entfernten Adresse. Der Radkurier fährt sofort mit konstant {v1} km/h los; der Autokurier startet {t0} Minuten später am selben Ort mit konstant {v2} km/h. Wie viele Minuten vor dem Radkurier kommt der Autokurier an?")),
        steps: X((w) => [
          w("Yolculuk süreleri: bisiklet {d} / {v1} sa = {=60*d/v1:0} dk, otomobil {d} / {v2} sa = {=60*d/v2:0} dk.", "Travel times: bicycle {d} / {v1} h = {=60*d/v1:0} min, car {d} / {v2} h = {=60*d/v2:0} min.", "Fahrzeiten: Fahrrad {d} / {v1} h = {=60*d/v1:0} min, Auto {d} / {v2} h = {=60*d/v2:0} min."),
          w("Varış anları (bisikletlinin çıkışından): {=60*d/v1:0} dk ve {t0} + {=60*d/v2:0} = {=t0+60*d/v2:0} dk; fark {=60*d/v1-60*d/v2-t0:0} dakika.", "Arrival times (from the cyclist's start): {=60*d/v1:0} min and {t0} + {=60*d/v2:0} = {=t0+60*d/v2:0} min; difference {=60*d/v1-60*d/v2-t0:0} minutes.", "Ankunftszeiten (ab Start des Radkuriers): {=60*d/v1:0} min und {t0} + {=60*d/v2:0} = {=t0+60*d/v2:0} min; Differenz {=60*d/v1-60*d/v2-t0:0} Minuten.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
