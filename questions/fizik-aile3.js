// FİZİK · hareket (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-06).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile3.js) yeniden hesaplar.
(function () {
  "use strict";

    // ---------- Aile "hareket-ivmeli-arac" (11 | hareket, kolay): sabit ivmeyle hız v = v₀ + a·t ----------
  { // blok kapsamı: yardımcılar bu bloğa özel
    const { X, FC } = QB.ORTAK;
    // yol sahnesi: nes(f, yz) nesneyi çizer; o: {zemin, v0 (etiket), a (etiket), t (etiket), yon (+1 sağa, -1 sola ivme oku)}
    const yol = (f, o) => {
      const s = f.svg(320, 130), yz = 100;
      s.add(f.zemin(o.zemin || "plain", 20, 300, yz), o.nes(f, yz));
      if (o.a) s.add(f.arrow(o.xa || 190, yz - 14, (o.xa || 190) + 56, yz - 14, "acc", 9), f.text((o.xa || 190) + 28, yz - 24, o.a, { halo: true }));
      if (o.v0) s.add(f.text(o.xv || 60, 24, o.v0, { cls: "mut", halo: true }));
      if (o.t) s.add(f.text(o.xt || 230, 24, o.t, { cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz11-hareket-ivmeli-hiz", subject: "fizik", topic: "hareket", grade: 11, level: 1,
      celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
      aile: "hareket-ivmeli-arac",
      unit: "m/s",
      scenarios: [
        { // k1 hızlanan araç: v = v0 + a t
          vars: { v0: { values: [10, 15, 20] }, a: { values: [1, 2, 3] }, t: { values: [3, 4, 5] } },
          answer: "v0 + a * t", decimals: 0, unit: "m/s",
          distractors: ["a * t", "v0 + a + t", "v0 + a * t / 2", "v0 * a * t"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.car(70, yz - 24, 70, "m"), v0: "v₀ = " + f.$("v0") + " m/s", a: "a = " + f.$("a") + " m/s²", t: "t = " + f.$("t") + " s" }),
          text: X((w) => w("Düz bir yolda {v0} m/s hızla giden bir araç, sabit {a} m/s² ivmeyle hızlanmaya başlıyor. Hızlanma başladıktan {t} s sonra aracın hızı kaç m/s olur?",
            "A car travelling at {v0} m/s on a straight road starts to speed up with a constant acceleration of {a} m/s². What is its speed {t} s after the acceleration begins, in m/s?",
            "Ein Auto fährt mit {v0} m/s auf gerader Strecke und beschleunigt mit konstanten {a} m/s². Wie groß ist seine Geschwindigkeit {t} s nach Beginn der Beschleunigung in m/s?")),
          steps: X((w) => [
            w("Sabit ivmeli harekette v = v₀ + a·t.", "For constant acceleration v = v₀ + a·t.", "Bei konstanter Beschleunigung gilt v = v₀ + a·t."),
            w("v = {v0} + {a} · {t} = {=v0+a*t:0} m/s.", "v = {v0} + {a} · {t} = {=v0+a*t:0} m/s.", "v = {v0} + {a} · {t} = {=v0+a*t:0} m/s."),
          ]),
        },
        { // k2 yavaşlayan bisikletçi: v = v0 − a t
          vars: { v0: { values: [14, 16, 18] }, a: { values: [1, 2, 3] }, t: { values: [2, 3, 4] } },
          answer: "v0 - a * t", decimals: 0, unit: "m/s",
          distractors: ["v0 + a * t", "a * t", "v0 - a", "v0 - a * t / 2"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.simgeBuyuk("bike", 90, yz - 20, 1.4), v0: "v₀ = " + f.$("v0") + " m/s", a: "a = " + f.$("a") + " m/s²", xa: 40, t: "t = " + f.$("t") + " s" }),
          text: X((w) => w("{v0} m/s hızla giden bir bisikletçi, pedal çevirmeyi bırakıp sürtünme ve hava direnci nedeniyle hareket yönüne zıt yönde {a} m/s² büyüklüğünde sabit bir ivmeyle yavaşlıyor. Pedalı bıraktıktan {t} s sonra hızı kaç m/s olur?",
            "A cyclist moving at {v0} m/s stops pedalling and, because of friction and air drag, slows down with a constant acceleration of magnitude {a} m/s² opposite to the motion. What is the speed {t} s after she stops pedalling, in m/s?",
            "Eine Radfahrerin mit {v0} m/s hört auf zu treten und wird durch Reibung und Luftwiderstand mit einer konstanten Verzögerung vom Betrag {a} m/s² entgegen der Bewegung langsamer. Wie groß ist ihre Geschwindigkeit {t} s nach dem Aufhören des Tretens in m/s?")),
          steps: X((w) => [
            w("İvme hareket yönüne zıttır: v = v₀ − a·t.", "The acceleration is opposite to the motion: v = v₀ − a·t.", "Die Beschleunigung ist der Bewegung entgegengerichtet: v = v₀ − a·t."),
            w("v = {v0} − {a} · {t} = {=v0-a*t:0} m/s.", "v = {v0} − {a} · {t} = {=v0-a*t:0} m/s.", "v = {v0} − {a} · {t} = {=v0-a*t:0} m/s."),
          ]),
        },
        { // k3 buzda durgun kızak: v = a t
          vars: { a: { values: [0.5, 1, 1.5, 2] }, t: { values: [2, 4, 6] } },
          where: "abs(a * t - round(a * t)) < 0.000001",
          answer: "a * t", decimals: 0, unit: "m/s",
          distractors: ["a * t * t", "a / t", "a + t", "2 * a * t"],
          figure: (v, f) => yol(f, { zemin: "buz", nes: (f, yz) => f.nesne("sled", 80, yz - 30, 64, 30, "m"), v0: "v₀ = 0", a: "a = " + f.$("a") + " m/s²", xa: 170, t: "t = " + f.$("t") + " s" }),
          text: X((w) => w("Buz yüzeyinde durmakta olan bir kızak, itilince sabit {a} m/s² ivmeyle hareket ediyor. İtmenin başlamasından {t} s sonra kızağın hızı kaç m/s olur?",
            "A sled at rest on ice moves with a constant acceleration of {a} m/s² once it is pushed. What is the speed of the sled {t} s after the push begins, in m/s?",
            "Ein Schlitten ruht auf dem Eis und bewegt sich nach dem Anschieben mit konstanten {a} m/s². Wie groß ist seine Geschwindigkeit {t} s nach Beginn des Anschiebens in m/s?")),
          steps: X((w) => [
            w("Başlangıç hızı sıfır olduğundan v = a·t.", "The initial speed is zero, so v = a·t.", "Die Anfangsgeschwindigkeit ist null, also v = a·t."),
            w("v = {a} · {t} = {=a*t:0} m/s.", "v = {a} · {t} = {=a*t:0} m/s.", "v = {a} · {t} = {=a*t:0} m/s."),
          ]),
        },
        { // k4 hızlanan tren, hız km/h değil m/s; çıkış hızı verilmiş
          vars: { v0: { values: [4, 6, 8, 10] }, a: { values: [0.2, 0.4, 0.5, 0.8] }, t: { values: [10, 20, 25, 30] } },
          where: "abs(a * t - round(a * t)) < 0.000001",
          answer: "v0 + a * t", decimals: 0, unit: "m/s",
          distractors: ["a * t", "v0 + a * t * t", "v0 + a / t", "v0 + 2 * a * t"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.simgeBuyuk("train", 90, yz - 20, 1.6), v0: "v₀ = " + f.$("v0") + " m/s", a: "a = " + f.$("a") + " m/s²", xa: 170, t: "t = " + f.$("t") + " s" }),
          text: X((w) => w("İstasyondan yeni ayrılan ve {v0} m/s hıza ulaşmış olan bir tren, rayların düz bölümünde sabit {a} m/s² ivmeyle hızlanıyor. {t} s sonra trenin hızı kaç m/s olur?",
            "A train that has just left a station and reached {v0} m/s accelerates at a constant {a} m/s² along a straight section of track. What is its speed after {t} s, in m/s?",
            "Ein Zug, der den Bahnhof gerade verlassen und {v0} m/s erreicht hat, beschleunigt auf einem geraden Gleisabschnitt mit konstanten {a} m/s². Wie groß ist seine Geschwindigkeit nach {t} s in m/s?")),
          steps: X((w) => [
            w("İvme sabit olduğundan v = v₀ + a·t.", "The acceleration is constant, so v = v₀ + a·t.", "Die Beschleunigung ist konstant, also v = v₀ + a·t."),
            w("v = {v0} + {a} · {t} = {=v0+a*t:0} m/s.", "v = {v0} + {a} · {t} = {=v0+a*t:0} m/s.", "v = {v0} + {a} · {t} = {=v0+a*t:0} m/s."),
          ]),
        },
        { // k5 düşey: yukarı hızlanan dron (net ivme verilmiş)
          vars: { v0: { values: [1, 2, 3] }, a: { values: [1, 2] }, t: { values: [2, 3] } },
          answer: "v0 + a * t", decimals: 0, unit: "m/s",
          distractors: ["a * t", "v0 + (a + 10) * t", "v0 + a", "v0 + a * t / 2"],
          figure: (v, f) => {
            const s = f.svg(320, 130);
            s.add(f.zemin("plain", 20, 300, 118), f.dron(160, 56, "m"), f.arrow(214, 80, 214, 30, "acc", 9), f.text(222, 56, "a = " + f.$("a") + " m/s²", { a: "start", halo: true }),
              f.text(40, 24, "v₀ = " + f.$("v0") + " m/s", { a: "start", cls: "mut", halo: true }), f.text(40, 44, "t = " + f.$("t") + " s", { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Havada yukarı doğru {v0} m/s hızla yükselen bir dron, motorlarının etkisiyle yukarı yönde sabit {a} m/s² net ivme kazanıyor. {t} s sonra dronun yukarı yöndeki hızı kaç m/s olur?",
            "A drone climbing at {v0} m/s gains a constant net upward acceleration of {a} m/s² from its motors. What is its upward speed {t} s later, in m/s?",
            "Eine Drohne steigt mit {v0} m/s und erfährt durch ihre Motoren eine konstante nach oben gerichtete Netto-Beschleunigung von {a} m/s². Wie groß ist ihre Aufwärtsgeschwindigkeit {t} s später in m/s?")),
          steps: X((w) => [
            w("Verilen ivme net ivmedir (yerçekimi dahil); v = v₀ + a·t.", "The given acceleration is the net acceleration (gravity included); v = v₀ + a·t.", "Die gegebene Beschleunigung ist die Netto-Beschleunigung (Schwerkraft eingeschlossen); v = v₀ + a·t."),
            w("v = {v0} + {a} · {t} = {=v0+a*t:0} m/s.", "v = {v0} + {a} · {t} = {=v0+a*t:0} m/s.", "v = {v0} + {a} · {t} = {=v0+a*t:0} m/s."),
          ]),
        },
      ],
    });
  }


    // ---------- Aile "hareket-ivmeli-arac" (11 | hareket, orta): ters soru — hız ve yoldan ivme / süre / ilk hız ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    // sahne: nes(f, yz) nesneyi çizer; o: {zemin, v0, v (etiket), x (etiket), xa}
    const yol = (f, o) => {
      const s = f.svg(320, 140), yz = 104;
      s.add(f.zemin(o.zemin || "plain", 20, 300, yz), o.nes(f, yz));
      s.add(f.dimH(o.x1 || 60, o.x2 || 270, 28, o.x, false, true));
      if (o.v0) s.add(f.text(o.x1v || 60, 56, o.v0, { a: "start", cls: "mut", halo: true }));
      if (o.v) s.add(f.text(o.x2v || 270, 56, o.v, { a: "end", cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz11-hareket-ivmeli-ters", subject: "fizik", topic: "hareket", grade: 11, level: 2,
      celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
      aile: "hareket-ivmeli-arac",
      unit: "m/s²",
      scenarios: [
        { // k1 hızlanan araç: v0, v, x → a
          vars: { v0: { values: [10, 15, 20] }, v: { values: [20, 25, 30, 35] }, x: { values: [100, 125, 150, 200, 250] } },
          where: "v > v0 and abs(2 * (v * v - v0 * v0) / (2 * x) - round(2 * (v * v - v0 * v0) / (2 * x))) < 0.000001",
          answer: "(v * v - v0 * v0) / (2 * x)", decimals: 1, unit: "m/s²",
          distractors: ["(v - v0) / x", "(v * v - v0 * v0) / x", "(v - v0) * (v - v0) / (2 * x)", "v * v / (2 * x)"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.car(70, yz - 24, 70, "m"), v0: "v₀ = " + f.$("v0") + " m/s", v: "v = " + f.$("v") + " m/s", x: "x = " + f.$("x") + " m" }),
          text: X((w) => w("Düz bir yolda {v0} m/s hızla giden bir araç, sabit ivmeyle hızlanarak {x} m yol aldıktan sonra {v} m/s hıza ulaşıyor. Aracın ivmesi kaç m/s²'dir?",
            "A car travelling at {v0} m/s on a straight road speeds up with constant acceleration and reaches {v} m/s after covering {x} m. What is the acceleration of the car, in m/s²?",
            "Ein Auto fährt mit {v0} m/s auf gerader Strecke, beschleunigt konstant und erreicht nach {x} m Fahrstrecke {v} m/s. Wie groß ist die Beschleunigung in m/s²?")),
          steps: X((w) => [
            w("Zamansız hız denklemi: v² = v₀² + 2·a·x, buradan a = (v² − v₀²) / (2·x).", "Time-independent equation: v² = v₀² + 2·a·x, so a = (v² − v₀²) / (2·x).", "Zeitfreie Gleichung: v² = v₀² + 2·a·x, also a = (v² − v₀²) / (2·x)."),
            w("a = ({v}² − {v0}²) / (2 · {x}) = {=(v*v-v0*v0)/(2*x):1} m/s².", "a = ({v}² − {v0}²) / (2 · {x}) = {=(v*v-v0*v0)/(2*x):1} m/s².", "a = ({v}² − {v0}²) / (2 · {x}) = {=(v*v-v0*v0)/(2*x):1} m/s²."),
          ]),
        },
        { // k2 frenleyen araç: v0 → v (yavaşlama büyüklüğü)
          vars: { v0: { values: [20, 25, 30] }, v: { values: [5, 10] }, x: { values: [50, 75, 100, 125, 150] } },
          where: "abs(2 * (v0 * v0 - v * v) / (2 * x) - round(2 * (v0 * v0 - v * v) / (2 * x))) < 0.000001",
          answer: "(v0 * v0 - v * v) / (2 * x)", decimals: 1, unit: "m/s²",
          distractors: ["(v0 - v) / x", "(v0 * v0 - v * v) / x", "v0 * v0 / (2 * x)", "(v0 + v) * (v0 + v) / (2 * x)"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.simgeBuyuk("bike", 90, yz - 20, 1.4), v0: "v₀ = " + f.$("v0") + " m/s", v: "v = " + f.$("v") + " m/s", x: "x = " + f.$("x") + " m" }),
          text: X((w) => w("Hızı {v0} m/s olan bir araç, sürücünün frene basmasıyla sabit bir ivmeyle yavaşlıyor ve {x} m yol alınca hızı {v} m/s'ye düşüyor. Aracın ivmesinin büyüklüğü kaç m/s²'dir?",
            "A vehicle moving at {v0} m/s slows down with constant acceleration when the driver brakes, and its speed has dropped to {v} m/s after {x} m. What is the magnitude of its acceleration, in m/s²?",
            "Ein Fahrzeug mit {v0} m/s wird durch Bremsen mit konstanter Beschleunigung langsamer; nach {x} m ist seine Geschwindigkeit auf {v} m/s gesunken. Wie groß ist der Betrag der Beschleunigung in m/s²?")),
          steps: X((w) => [
            w("v² = v₀² − 2·a·x (yavaşlama), buradan a = (v₀² − v²) / (2·x).", "v² = v₀² − 2·a·x (slowing down), so a = (v₀² − v²) / (2·x).", "v² = v₀² − 2·a·x (Verzögerung), also a = (v₀² − v²) / (2·x)."),
            w("a = ({v0}² − {v}²) / (2 · {x}) = {=(v0*v0-v*v)/(2*x):1} m/s².", "a = ({v0}² − {v}²) / (2 · {x}) = {=(v0*v0-v*v)/(2*x):1} m/s².", "a = ({v0}² − {v}²) / (2 · {x}) = {=(v0*v0-v*v)/(2*x):1} m/s²."),
          ]),
        },
        { // k3 durgun kızak: v0 = 0
          vars: { v: { values: [6, 8, 10, 12, 15] }, x: { values: [18, 20, 24, 30, 36, 45] } },
          where: "abs(2 * v * v / (2 * x) - round(2 * v * v / (2 * x))) < 0.000001",
          answer: "v * v / (2 * x)", decimals: 1, unit: "m/s²",
          distractors: ["v / x", "v * v / x", "v * v / (4 * x)", "2 * v * v / x"],
          figure: (v, f) => yol(f, { zemin: "buz", nes: (f, yz) => f.nesne("sled", 70, yz - 30, 64, 30, "m"), v0: "v₀ = 0", v: "v = " + f.$("v") + " m/s", x: "x = " + f.$("x") + " m" }),
          text: X((w) => w("Buz pistte durgun halden harekete geçen bir kızak, sabit ivmeyle {x} m yol aldığında {v} m/s hıza ulaşıyor. Kızağın ivmesi kaç m/s²'dir?",
            "A sled starting from rest on an ice track moves with constant acceleration and reaches {v} m/s after {x} m. What is the acceleration of the sled, in m/s²?",
            "Ein Schlitten startet aus der Ruhe auf einer Eisbahn, beschleunigt konstant und erreicht nach {x} m eine Geschwindigkeit von {v} m/s. Wie groß ist seine Beschleunigung in m/s²?")),
          steps: X((w) => [
            w("v₀ = 0 olduğundan v² = 2·a·x ve a = v² / (2·x).", "Since v₀ = 0, v² = 2·a·x and a = v² / (2·x).", "Wegen v₀ = 0 gilt v² = 2·a·x und a = v² / (2·x)."),
            w("a = {v}² / (2 · {x}) = {=v*v/(2*x):1} m/s².", "a = {v}² / (2 · {x}) = {=v*v/(2*x):1} m/s².", "a = {v}² / (2 · {x}) = {=v*v/(2*x):1} m/s²."),
          ]),
        },
        { // k4 tren: yol ve hızlardan süre
          vars: { v0: { values: [5, 10, 15] }, v: { values: [15, 20, 25, 35] }, x: { values: [100, 150, 200, 250, 300] } },
          where: "v > v0 and abs(4 * x / (v0 + v) - round(4 * x / (v0 + v))) < 0.000001",
          answer: "2 * x / (v0 + v)", decimals: 1, unit: "s",
          distractors: ["x / (v0 + v)", "2 * x / (v - v0)", "x / v", "x / v0"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.simgeBuyuk("train", 90, yz - 20, 1.6), v0: "v₀ = " + f.$("v0") + " m/s", v: "v = " + f.$("v") + " m/s", x: "x = " + f.$("x") + " m" }),
          text: X((w) => w("Düz rayda {v0} m/s hızla ilerleyen bir tren sabit ivmeyle hızlanıyor ve {x} m yol alınca hızı {v} m/s oluyor. Bu hızlanma kaç saniye sürmüştür?",
            "A train moving at {v0} m/s on a straight track accelerates uniformly, and after {x} m its speed is {v} m/s. How many seconds did this acceleration take?",
            "Ein Zug fährt mit {v0} m/s auf gerader Strecke und beschleunigt gleichmäßig; nach {x} m beträgt seine Geschwindigkeit {v} m/s. Wie viele Sekunden dauerte diese Beschleunigung?")),
          steps: X((w) => [
            w("Sabit ivmede ortalama hız (v₀ + v)/2 olduğundan x = (v₀ + v)/2 · t ve t = 2·x / (v₀ + v).", "With constant acceleration the average speed is (v₀ + v)/2, so x = (v₀ + v)/2 · t and t = 2·x / (v₀ + v).", "Bei konstanter Beschleunigung ist die mittlere Geschwindigkeit (v₀ + v)/2, also x = (v₀ + v)/2 · t und t = 2·x / (v₀ + v)."),
            w("t = 2 · {x} / ({v0} + {v}) = {=2*x/(v0+v):1} s.", "t = 2 · {x} / ({v0} + {v}) = {=2*x/(v0+v):1} s.", "t = 2 · {x} / ({v0} + {v}) = {=2*x/(v0+v):1} s."),
          ]),
        },
        { // k5 uçak pisti: ilk hız (ters-ters)
          vars: { v: { values: [20, 25, 30, 35] }, a: { values: [1, 2, 3, 4] }, x: { values: [40, 50, 60, 75, 80, 100, 120, 150] } },
          where: "v * v - 2 * a * x > 0 and abs(sqrt(v * v - 2 * a * x) - round(sqrt(v * v - 2 * a * x))) < 0.000001",
          answer: "sqrt(v * v - 2 * a * x)", decimals: 0, unit: "m/s",
          distractors: ["sqrt(v * v + 2 * a * x)", "v - a * x / v", "sqrt(v * v - a * x)", "v - 2 * a * x / v"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.car(70, yz - 24, 70, "m"), v0: "v₀ = ?", v: "v = " + f.$("v") + " m/s", x: "x = " + f.$("x") + " m" }),
          text: X((w) => w("Bir otomobil, otoyol giriş rampasında sabit {a} m/s² ivmeyle hızlanıyor ve {x} m sonra {v} m/s hıza ulaşıyor. Otomobilin rampanın başındaki hızı kaç m/s idi?",
            "A car accelerates at a constant {a} m/s² along a motorway slip road; after {x} m its speed is {v} m/s. What was its speed at the start of the slip road, in m/s?",
            "Ein Auto beschleunigt auf einer Autobahnauffahrt mit konstanten {a} m/s²; nach {x} m beträgt seine Geschwindigkeit {v} m/s. Wie groß war seine Geschwindigkeit am Anfang der Auffahrt in m/s?")),
          steps: X((w) => [
            w("v² = v₀² + 2·a·x olduğundan v₀ = √(v² − 2·a·x).", "From v² = v₀² + 2·a·x we get v₀ = √(v² − 2·a·x).", "Aus v² = v₀² + 2·a·x folgt v₀ = √(v² − 2·a·x)."),
            w("v₀ = √({v}² − 2 · {a} · {x}) = {=sqrt(v*v-2*a*x):0} m/s.", "v₀ = √({v}² − 2 · {a} · {x}) = {=sqrt(v*v-2*a*x):0} m/s.", "v₀ = √({v}² − 2 · {a} · {x}) = {=sqrt(v*v-2*a*x):0} m/s."),
          ]),
        },
      ],
    });
  }


    // ---------- Aile "hareket-ivmeli-arac" (11 | hareket, zor): iki/üç evreli hareket, toplam yol ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const yol = (f, o) => {
      const s = f.svg(320, 130), yz = 100;
      s.add(f.zemin(o.zemin || "plain", 20, 300, yz), o.nes(f, yz));
      o.et.forEach((e, i) => s.add(f.text(30, 18 + 15 * i, e, { cls: "mut", halo: true, a: "start" })));
      return s;
    };
    QB.add({
      id: "fiz11-hareket-ivmeli-iki-evre", subject: "fizik", topic: "hareket", grade: 11, level: 3,
      aile: "hareket-ivmeli-arac",
      unit: "m",
      scenarios: [
        { // k1 durgun araç: hızlan t1, sabit hız t2 → toplam yol
          vars: { a: { values: [1, 2, 3] }, t1: { values: [4, 5, 6, 8, 10] }, t2: { values: [3, 5, 10, 15] } },
          where: "abs(a * t1 * t1 / 2 - round(a * t1 * t1 / 2)) < 0.000001",
          answer: "a * t1 * t1 / 2 + a * t1 * t2", decimals: 0, unit: "m",
          distractors: ["a * (t1 + t2) * (t1 + t2) / 2", "a * t1 * t1 + a * t1 * t2", "a * t1 * t1 / 2 + a * t2", "a * t1 * t2"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.car(215, yz - 24, 70, "m"), et: ["v₀ = 0", "a = " + f.$("a") + " m/s², " + f.$("t1") + " s", FC(f, "sonra sabit hız: ", "then constant speed: ", "danach konstant: ") + f.$("t2") + " s"], xe: [30, 90, 90] }),
          text: X((w) => w("Durgun hâlden harekete geçen bir araç önce {t1} s boyunca sabit {a} m/s² ivmeyle hızlanıyor, ardından ulaştığı hızla {t2} s daha sabit hızla gidiyor. Araç toplam kaç m yol almıştır?",
            "A car starts from rest, accelerates at a constant {a} m/s² for {t1} s, then keeps going at the speed it has reached for another {t2} s. What is the total distance covered, in m?",
            "Ein Auto startet aus der Ruhe, beschleunigt {t1} s lang mit konstanten {a} m/s² und fährt dann weitere {t2} s mit der erreichten Geschwindigkeit. Welche Gesamtstrecke legt es zurück, in m?")),
          steps: X((w) => [
            w("1. evre: x₁ = ½·a·t₁² ve evre sonunda v = a·t₁.", "Phase 1: x₁ = ½·a·t₁² and at its end v = a·t₁.", "Phase 1: x₁ = ½·a·t₁² und am Ende v = a·t₁."),
            w("2. evre: x₂ = v·t₂ = a·t₁·t₂. x₁ = {=a*t1*t1/2:0} m, x₂ = {=a*t1*t2:0} m.", "Phase 2: x₂ = v·t₂ = a·t₁·t₂. x₁ = {=a*t1*t1/2:0} m, x₂ = {=a*t1*t2:0} m.", "Phase 2: x₂ = v·t₂ = a·t₁·t₂. x₁ = {=a*t1*t1/2:0} m, x₂ = {=a*t1*t2:0} m."),
            w("Toplam: x = x₁ + x₂ = {=a*t1*t1/2+a*t1*t2:0} m.", "Total: x = x₁ + x₂ = {=a*t1*t1/2+a*t1*t2:0} m.", "Gesamt: x = x₁ + x₂ = {=a*t1*t1/2+a*t1*t2:0} m."),
          ]),
        },
        { // k2 hızlan + frenle (durana dek)
          vars: { a1: { values: [1, 2] }, a2: { values: [2, 4] }, t1: { values: [4, 6, 8, 10] } },
          where: "abs(a1 * a1 * t1 * t1 / (2 * a1) + a1 * a1 * t1 * t1 / (2 * a2) - round(a1 * a1 * t1 * t1 / (2 * a1) + a1 * a1 * t1 * t1 / (2 * a2))) < 0.000001",
          answer: "a1 * t1 * t1 / 2 + a1 * a1 * t1 * t1 / (2 * a2)", decimals: 0, unit: "m",
          distractors: ["a1 * t1 * t1 / 2", "a1 * a1 * t1 * t1 / (2 * a2)", "a1 * t1 * t1 / 2 + a2 * t1 * t1 / 2", "a1 * t1 * t1 / 2 + a1 * t1 * t1 / (2 * a2)"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.simgeBuyuk("train", 100, yz - 20, 1.6), et: ["v₀ = 0", FC(f, "hızlanma: ", "speeding up: ", "Anfahren: ") + "a₁ = " + f.$("a1") + " m/s², " + f.$("t1") + " s", FC(f, "fren: ", "braking: ", "Bremsen: ") + "a₂ = " + f.$("a2") + " m/s²" + FC(f, " (durana dek)", " (to rest)", " (bis zum Halt)")], xe: [30, 40, 40] }),
          text: X((w) => w("Bir metro treni, istasyonda durgun hâlden kalkıp {t1} s boyunca {a1} m/s² ivmeyle hızlanıyor; sonra frene basılıyor ve tren hareket yönüne zıt, sabit {a2} m/s² ivmeyle yavaşlayarak bir sonraki istasyonda duruyor. İki istasyon arasındaki uzaklık kaç m'dir?",
            "A metro train leaves a station from rest and accelerates at {a1} m/s² for {t1} s; then the brakes are applied and it slows down at a constant {a2} m/s² opposite to its motion until it stops at the next station. What is the distance between the stations, in m?",
            "Eine U-Bahn fährt aus der Ruhe ab und beschleunigt {t1} s lang mit {a1} m/s²; dann wird gebremst und sie verzögert mit konstanten {a2} m/s² entgegen der Bewegung, bis sie am nächsten Bahnhof hält. Wie groß ist der Abstand der Bahnhöfe in m?")),
          steps: X((w) => [
            w("Hızlanma evresi: v = a₁·t₁ = {=a1*t1:0} m/s ve x₁ = ½·a₁·t₁² = {=a1*t1*t1/2:0} m.", "Acceleration phase: v = a₁·t₁ = {=a1*t1:0} m/s and x₁ = ½·a₁·t₁² = {=a1*t1*t1/2:0} m.", "Beschleunigungsphase: v = a₁·t₁ = {=a1*t1:0} m/s und x₁ = ½·a₁·t₁² = {=a1*t1*t1/2:0} m."),
            w("Fren evresi: 0 = v² − 2·a₂·x₂ olduğundan x₂ = v² / (2·a₂) = {=a1*a1*t1*t1/(2*a2):0} m.", "Braking phase: 0 = v² − 2·a₂·x₂, so x₂ = v² / (2·a₂) = {=a1*a1*t1*t1/(2*a2):0} m.", "Bremsphase: 0 = v² − 2·a₂·x₂, also x₂ = v² / (2·a₂) = {=a1*a1*t1*t1/(2*a2):0} m."),
            w("x = x₁ + x₂ = {=a1*t1*t1/2+a1*a1*t1*t1/(2*a2):0} m.", "x = x₁ + x₂ = {=a1*t1*t1/2+a1*a1*t1*t1/(2*a2):0} m.", "x = x₁ + x₂ = {=a1*t1*t1/2+a1*a1*t1*t1/(2*a2):0} m."),
          ]),
        },
        { // k3 hız–zaman grafiği (yamuk): alan = yol
          vars: { v: { values: [10, 20, 30] }, t1: { values: [2, 4, 6] }, t2: { values: [5, 10, 15] }, t3: { values: [4, 6, 8] } },
          where: "t1 != t3",
          answer: "v * (t2 + (t1 + t3) / 2)", decimals: 0, unit: "m",
          distractors: ["v * (t1 + t2 + t3)", "v * t2", "v * (t2 + t1 + t3) / 2", "v * (t2 + t1)"],
          figure: (v, f) => {
            const s = f.svg(320, 150);
            s.add(f.graph({ x: 50, y: 30, w: 200, h: 96, xmax: v.t1 + v.t2 + v.t3, ymax: v.v * 1.2, xticks: [v.t1, v.t1 + v.t2, v.t1 + v.t2 + v.t3], yticks: [v.v], yLabel: "v (m/s)", xLabel: "t (s)",
              pts: [[0, 0], [v.t1, v.v], [v.t1 + v.t2, v.v], [v.t1 + v.t2 + v.t3, 0]] }));
            return s;
          },
          text: X((w) => w("Düz bir yolda hareket eden bir aracın hız–zaman grafiği şekilde verilmiştir. Araç durgun hâlden kalkıp grafikteki üç evreyi izlediğine göre toplam kaç m yol almıştır?",
            "The figure shows the velocity–time graph of a vehicle on a straight road. The vehicle starts from rest and follows the three phases of the graph. What total distance does it cover, in m?",
            "Die Abbildung zeigt das Geschwindigkeit-Zeit-Diagramm eines Fahrzeugs auf gerader Strecke. Es startet aus der Ruhe und durchläuft die drei Phasen des Diagramms. Welche Gesamtstrecke legt es zurück, in m?")),
          steps: X((w) => [
            w("Yol, v–t grafiğinin altındaki alandır; şekil bir yamuktur: paralel kenarlar t₂ ve t₁ + t₂ + t₃, yükseklik v.", "The distance is the area under the v–t graph, a trapezoid with parallel sides t₂ and t₁ + t₂ + t₃ and height v.", "Die Strecke ist die Fläche unter dem v-t-Diagramm, ein Trapez mit den parallelen Seiten t₂ und t₁ + t₂ + t₃ und der Höhe v."),
            w("x = v·(t₂ + (t₁ + t₃)/2) = {v} · ({t2} + ({t1} + {t3})/2) = {=v*(t2+(t1+t3)/2):0} m.", "x = v·(t₂ + (t₁ + t₃)/2) = {v} · ({t2} + ({t1} + {t3})/2) = {=v*(t2+(t1+t3)/2):0} m.", "x = v·(t₂ + (t₁ + t₃)/2) = {v} · ({t2} + ({t1} + {t3})/2) = {=v*(t2+(t1+t3)/2):0} m."),
          ]),
        },
        { // k4 hızlanma sonra frenleme (durmadan): v0 → a1 t1 → a2 t2, toplam yol
          vars: { v0: { values: [10, 15, 20] }, a1: { values: [1, 2] }, t1: { values: [4, 5] }, a2: { values: [2, 3, 4] }, t2: { values: [4, 5, 6] } },
          where: "v0 + a1 * t1 - a2 * t2 > 0 and abs(a2 * t2 * t2 / 2 - round(a2 * t2 * t2 / 2)) < 0.000001",
          answer: "v0 * t1 + a1 * t1 * t1 / 2 + (v0 + a1 * t1) * t2 - a2 * t2 * t2 / 2", decimals: 0, unit: "m",
          distractors: ["v0 * t1 + a1 * t1 * t1 / 2 + (v0 + a1 * t1) * t2 + a2 * t2 * t2 / 2", "(v0 + a1 * t1 - a2 * t2) * (t1 + t2)", "v0 * (t1 + t2) + (a1 * t1 * t1 - a2 * t2 * t2) / 2", "v0 * t1 + a1 * t1 * t1 / 2 + (v0 + a1 * t1) * t2"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.car(215, yz - 24, 70, "m"), et: ["v₀ = " + f.$("v0") + " m/s", FC(f, "1. evre: ", "phase 1: ", "Phase 1: ") + "a₁ = " + f.$("a1") + " m/s², " + f.$("t1") + " s", FC(f, "2. evre: ", "phase 2: ", "Phase 2: ") + "a₂ = −" + f.$("a2") + " m/s², " + f.$("t2") + " s"], xe: [30, 90, 90] }),
          text: X((w) => w("Düz yolda {v0} m/s hızla giden bir araç önce {t1} s boyunca {a1} m/s² ivmeyle hızlanıyor, ardından {t2} s boyunca hareket yönüne zıt {a2} m/s² ivmeyle yavaşlıyor (araç bu sürede durmuyor). Araç bu iki evrede toplam kaç m yol alır?",
            "A car travelling at {v0} m/s on a straight road first accelerates at {a1} m/s² for {t1} s, then slows down at {a2} m/s² opposite to its motion for {t2} s (it does not stop in this time). What total distance does it cover in these two phases, in m?",
            "Ein Auto fährt mit {v0} m/s auf gerader Strecke, beschleunigt zuerst {t1} s lang mit {a1} m/s² und verzögert dann {t2} s lang mit {a2} m/s² entgegen der Bewegung (es hält in dieser Zeit nicht an). Welche Gesamtstrecke legt es in diesen beiden Phasen zurück, in m?")),
          steps: X((w) => [
            w("1. evre: x₁ = v₀·t₁ + ½·a₁·t₁² = {=v0*t1+a1*t1*t1/2:0} m; evre sonu hızı v₁ = v₀ + a₁·t₁ = {=v0+a1*t1:0} m/s.", "Phase 1: x₁ = v₀·t₁ + ½·a₁·t₁² = {=v0*t1+a1*t1*t1/2:0} m; speed at its end v₁ = v₀ + a₁·t₁ = {=v0+a1*t1:0} m/s.", "Phase 1: x₁ = v₀·t₁ + ½·a₁·t₁² = {=v0*t1+a1*t1*t1/2:0} m; Geschwindigkeit am Ende v₁ = v₀ + a₁·t₁ = {=v0+a1*t1:0} m/s."),
            w("2. evre: x₂ = v₁·t₂ − ½·a₂·t₂² = {=(v0+a1*t1)*t2-a2*t2*t2/2:0} m.", "Phase 2: x₂ = v₁·t₂ − ½·a₂·t₂² = {=(v0+a1*t1)*t2-a2*t2*t2/2:0} m.", "Phase 2: x₂ = v₁·t₂ − ½·a₂·t₂² = {=(v0+a1*t1)*t2-a2*t2*t2/2:0} m."),
            w("Toplam: x = x₁ + x₂ = {=v0*t1+a1*t1*t1/2+(v0+a1*t1)*t2-a2*t2*t2/2:0} m.", "Total: x = x₁ + x₂ = {=v0*t1+a1*t1*t1/2+(v0+a1*t1)*t2-a2*t2*t2/2:0} m.", "Gesamt: x = x₁ + x₂ = {=v0*t1+a1*t1*t1/2+(v0+a1*t1)*t2-a2*t2*t2/2:0} m."),
          ]),
        },
        { // k5 ters: toplam yol verilmiş, sabit hız süresi aranır
          vars: { a: { values: [2, 4, 5] }, t1: { values: [4, 5, 6, 10] }, t2: { values: [3, 4, 6, 8] } },
          where: "abs(a * t1 * t1 / 2 - round(a * t1 * t1 / 2)) < 0.000001",
          answer: "t2", decimals: 0, unit: "s",
          distractors: ["(a * t1 * t1 / 2 + a * t1 * t2) / (a * t1)", "(a * t1 * t1 / 2 + a * t1 * t2) / (a * t1) + t1", "(a * t1 * t1 + a * t1 * t2) / (a * t1) - t1", "t2 + t1"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.simgeBuyuk("crate", 100, yz - 20, 1.4), et: ["v₀ = 0", "a = " + f.$("a") + " m/s², " + f.$("t1") + " s", FC(f, "toplam yol: ", "total distance: ", "Gesamtweg: ") + (v.a * v.t1 * v.t1 / 2 + v.a * v.t1 * v.t2) + " m"], xe: [30, 90, 90] }),
          text: X((w) => w("Durgun hâlden kalkan bir yük arabası önce {t1} s boyunca sabit {a} m/s² ivmeyle hızlanıyor, sonra ulaştığı hızla sabit hızlı gidiyor. Toplam {=a*t1*t1/2+a*t1*t2:0} m yol aldığına göre sabit hızlı hareketi kaç s sürmüştür?",
            "A cart starts from rest, accelerates at a constant {a} m/s² for {t1} s, then continues at the speed it has reached. Given that it covers a total of {=a*t1*t1/2+a*t1*t2:0} m, how many seconds did the constant-speed part last?",
            "Ein Wagen startet aus der Ruhe, beschleunigt {t1} s lang mit konstanten {a} m/s² und fährt dann mit der erreichten Geschwindigkeit weiter. Er legt insgesamt {=a*t1*t1/2+a*t1*t2:0} m zurück. Wie lange dauerte der Teil mit konstanter Geschwindigkeit in s?")),
          steps: X((w) => [
            w("Hızlanma evresi: x₁ = ½·a·t₁² = {=a*t1*t1/2:0} m ve v = a·t₁ = {=a*t1:0} m/s.", "Acceleration phase: x₁ = ½·a·t₁² = {=a*t1*t1/2:0} m and v = a·t₁ = {=a*t1:0} m/s.", "Beschleunigungsphase: x₁ = ½·a·t₁² = {=a*t1*t1/2:0} m und v = a·t₁ = {=a*t1:0} m/s."),
            w("Kalan yol sabit hızla alınır: t₂ = (x − x₁) / v = ({=a*t1*t1/2+a*t1*t2:0} − {=a*t1*t1/2:0}) / {=a*t1:0} = {t2} s.", "The remaining distance is covered at constant speed: t₂ = (x − x₁) / v = ({=a*t1*t1/2+a*t1*t2:0} − {=a*t1*t1/2:0}) / {=a*t1:0} = {t2} s.", "Der Rest wird mit konstanter Geschwindigkeit zurückgelegt: t₂ = (x − x₁) / v = ({=a*t1*t1/2+a*t1*t2:0} − {=a*t1*t1/2:0}) / {=a*t1:0} = {t2} s."),
          ]),
        },
      ],
    });
  }


    // ---------- Aile "hareket-yukari-atis" (11 | hareket, kolay): düşey yukarı atışta doğrudan hesap (g = 10 m/s²) ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz11-hareket-yukari-atis-yukseklik", subject: "fizik", topic: "hareket", grade: 11, level: 1,
      aile: "hareket-yukari-atis",
      unit: "m",
      scenarios: [
        { // k1 en yüksek nokta
          vars: { v0: { values: [10, 20, 30] } },
          answer: "v0 * v0 / 20", decimals: 0, unit: "m",
          distractors: ["v0 * v0 / 10", "v0 / 10", "v0 * v0 / 40", "5 * v0"],
          figure: (v, f) => f.dusayAtis({ obj: "top", v0: "v₀ = " + f.$("v0") + " m/s", q: "h = ?" }),
          text: X((w) => w("Bir futbolcu, yerdeki topa vurarak topu düşey yukarı doğru {v0} m/s hızla yolluyor. Top en çok kaç m yüksekliğe çıkar? (Hava direnci önemsiz, g = 10 m/s²)",
            "A footballer kicks a ball on the ground so that it leaves vertically upward at {v0} m/s. What maximum height does the ball reach, in m? (Ignore air resistance, g = 10 m/s²)",
            "Ein Fußballer schießt einen Ball vom Boden so, dass er mit {v0} m/s senkrecht nach oben wegfliegt. Welche maximale Höhe in m erreicht der Ball? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("En yüksek noktada hız sıfırdır: 0 = v₀² − 2·g·h.", "At the highest point the speed is zero: 0 = v₀² − 2·g·h.", "Am höchsten Punkt ist die Geschwindigkeit null: 0 = v₀² − 2·g·h."),
            w("h = v₀² / (2·g) = {v0}² / 20 = {=v0*v0/20:0} m.", "h = v₀² / (2·g) = {v0}² / 20 = {=v0*v0/20:0} m.", "h = v₀² / (2·g) = {v0}² / 20 = {=v0*v0/20:0} m."),
          ]),
        },
        { // k2 çıkış süresi (ok)
          vars: { v0: { values: [10, 15, 20, 25, 30] } },
          answer: "v0 / 10", decimals: 1, unit: "s",
          distractors: ["v0 / 20", "v0 / 5", "v0 * v0 / 20", "10 * v0"],
          figure: (v, f) => f.dusayAtis({ obj: "stone", v0: "v₀ = " + f.$("v0") + " m/s", g: "g = 10 m/s²" }),
          text: X((w) => w("Bir çocuk, sapanıyla bir taşı yerden düşey yukarı doğru {v0} m/s hızla fırlatıyor. Taş, fırlatıldıktan kaç s sonra en yüksek noktaya ulaşır? (Hava direnci önemsiz, g = 10 m/s²)",
            "A child launches a stone vertically upward from the ground with a slingshot at {v0} m/s. How many seconds after the launch does the stone reach its highest point? (Ignore air resistance, g = 10 m/s²)",
            "Ein Kind schleudert mit einer Zwille einen Stein vom Boden mit {v0} m/s senkrecht nach oben. Wie viele Sekunden nach dem Abschuss erreicht der Stein seinen höchsten Punkt? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("Tepe noktasında v = 0: 0 = v₀ − g·t.", "At the top v = 0: 0 = v₀ − g·t.", "Am höchsten Punkt gilt v = 0: 0 = v₀ − g·t."),
            w("t = v₀ / g = {v0} / 10 = {=v0/10:0} s.", "t = v₀ / g = {v0} / 10 = {=v0/10:0} s.", "t = v₀ / g = {v0} / 10 = {=v0/10:0} s.")]),
        },
        { // k3 t anında hız
          vars: { v0: { values: [25, 30, 35] }, t: { values: [1, 2] } },
          answer: "v0 - 10 * t", decimals: 0, unit: "m/s",
          distractors: ["v0 + 10 * t", "v0 - 5 * t", "v0 - t", "(v0 - 10 * t) * 2"],
          figure: (v, f) => f.dusayAtis({ obj: "ball", v0: "v₀ = " + f.$("v0") + " m/s", g: "t = " + f.$("t") + " s" }),
          text: X((w) => w("Bir tenis oyuncusu, topu raketle yerden düşey yukarı doğru {v0} m/s hızla yolluyor. Vuruştan {t} s sonra topun hızının büyüklüğü kaç m/s'dir? (Top hâlâ yükseliyor; hava direnci önemsiz, g = 10 m/s²)",
            "A tennis player hits a ball vertically upward from the ground at {v0} m/s. What is the magnitude of the ball's velocity {t} s after the hit, in m/s? (The ball is still rising; ignore air resistance, g = 10 m/s²)",
            "Eine Tennisspielerin schlägt einen Ball vom Boden mit {v0} m/s senkrecht nach oben. Wie groß ist der Betrag der Ballgeschwindigkeit {t} s nach dem Schlag in m/s? (Der Ball steigt noch; Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("Yukarı yönü pozitif alırsak v = v₀ − g·t.", "Taking upward as positive, v = v₀ − g·t.", "Mit „oben“ als positiv gilt v = v₀ − g·t."),
            w("v = {v0} − 10 · {t} = {=v0-10*t:0} m/s.", "v = {v0} − 10 · {t} = {=v0-10*t:0} m/s.", "v = {v0} − 10 · {t} = {=v0-10*t:0} m/s.")]),
        },
        { // k4 Ay'da yükseklik (g = 1,6)
          vars: { v0: { values: [4, 8, 12, 16] } },
          answer: "v0 * v0 / 3.2", decimals: 0, unit: "m",
          distractors: ["v0 * v0 / 20", "v0 * v0 / 1.6", "v0 / 1.6", "v0 * v0 / 6.4"],
          figure: (v, f) => f.dusayAtis({ obj: "ball", v0: "v₀ = " + f.$("v0") + " m/s", q: "h = ?", g: "g = " + FC(f, "1,6", "1.6", "1,6") + " m/s²" }),
          text: X((w) => w("Ay yüzeyinde bir astronot topu düşey yukarı doğru {v0} m/s hızla atıyor. Top en çok kaç m yüksekliğe çıkar? (Ay'da hava yoktur; g<sub>Ay</sub> = 1,6 m/s²)",
            "On the Moon an astronaut throws a ball vertically upward at {v0} m/s. What maximum height does the ball reach, in m? (There is no air on the Moon; g<sub>Moon</sub> = 1.6 m/s²)",
            "Auf dem Mond wirft eine Astronautin einen Ball mit {v0} m/s senkrecht nach oben. Welche maximale Höhe in m erreicht der Ball? (Keine Luft; g<sub>Mond</sub> = 1,6 m/s²)")),
          steps: X((w) => [
            w("h = v₀² / (2·g<sub>Ay</sub>) = v₀² / 3,2.", "h = v₀² / (2·g<sub>Moon</sub>) = v₀² / 3.2.", "h = v₀² / (2·g<sub>Mond</sub>) = v₀² / 3,2."),
            w("h = {v0}² / 3,2 = {=v0*v0/3.2:0} m.", "h = {v0}² / 3.2 = {=v0*v0/3.2:0} m.", "h = {v0}² / 3,2 = {=v0*v0/3.2:0} m.")]),
        },
        { // k5 havada kalma süresi (çık + in)
          vars: { v0: { values: [10, 15, 20, 25, 30] } },
          answer: "v0 / 5", decimals: 0, unit: "s",
          distractors: ["v0 / 10", "v0 / 20", "v0 * v0 / 20", "v0 / 2.5"],
          figure: (v, f) => f.dusayAtis({ obj: "crate", v0: "v₀ = " + f.$("v0") + " m/s", g: "g = 10 m/s²" }),
          text: X((w) => w("Bir fırlatma düzeneği, düz zeminden bir koliyi düşey yukarı doğru {v0} m/s hızla yolluyor. Koli yere geri düşene kadar toplam kaç s havada kalır? (Hava direnci önemsiz, g = 10 m/s²)",
            "A launcher sends a parcel vertically upward from level ground at {v0} m/s. For how many seconds in total is the parcel in the air before it lands again? (Ignore air resistance, g = 10 m/s²)",
            "Eine Abschussvorrichtung schleudert ein Paket vom ebenen Boden mit {v0} m/s senkrecht nach oben. Wie viele Sekunden insgesamt ist das Paket in der Luft, bis es wieder landet? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("Çıkış ve iniş süreleri eşittir; çıkış süresi v₀/g = {=v0/10:1} s.", "Rise and fall take equal times; the rise time is v₀/g = {=v0/10:1} s.", "Aufstieg und Fall dauern gleich lang; die Steigzeit beträgt v₀/g = {=v0/10:1} s."),
            w("Toplam süre = 2·v₀/g = {=v0/5:0} s.", "Total time = 2·v₀/g = {=v0/5:0} s.", "Gesamtzeit = 2·v₀/g = {=v0/5:0} s.")]),
        },
      ],
    });
  }


    // ---------- Aile "hareket-yukari-atis" (11 | hareket, orta): düşey yukarı atış, ters soru (g = 10 m/s²) ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz11-hareket-yukari-atis-ters", subject: "fizik", topic: "hareket", grade: 11, level: 2,
      celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
      aile: "hareket-yukari-atis",
      unit: "m/s",
      scenarios: [
        { // k1 çıkılan yükseklik biliniyor → ilk hız
          vars: { h: { values: [5, 20, 45] } },
          answer: "sqrt(20 * h)", decimals: 0, unit: "m/s",
          distractors: ["sqrt(10 * h)", "10 * h", "h / 5", "sqrt(40 * h)"],
          figure: (v, f) => f.dusayAtis({ obj: "top", v0: "v₀ = ?", q: "h = " + f.$("h") + " m" }),
          text: X((w) => w("Yerden düşey yukarı doğru fırlatılan bir top en çok {h} m yüksekliğe çıkıyor. Topun fırlatılma hızı kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
            "A ball thrown vertically upward from the ground reaches a maximum height of {h} m. What was its launch speed, in m/s? (Ignore air resistance, g = 10 m/s²)",
            "Ein vom Boden senkrecht nach oben geworfener Ball erreicht höchstens {h} m Höhe. Wie groß war seine Abwurfgeschwindigkeit in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("Tepe noktasında v = 0: 0 = v₀² − 2·g·h, buradan v₀ = √(2·g·h).", "At the top v = 0: 0 = v₀² − 2·g·h, so v₀ = √(2·g·h).", "Am höchsten Punkt gilt v = 0: 0 = v₀² − 2·g·h, also v₀ = √(2·g·h)."),
            w("v₀ = √(20 · {h}) = {=sqrt(20*h):0} m/s.", "v₀ = √(20 · {h}) = {=sqrt(20*h):0} m/s.", "v₀ = √(20 · {h}) = {=sqrt(20*h):0} m/s.")]),
        },
        { // k2 havada kalma süresi → ilk hız
          vars: { T: { values: [2, 4, 6] } },
          answer: "5 * T", decimals: 0, unit: "m/s",
          distractors: ["10 * T", "2.5 * T", "T / 5", "5 * T * T"],
          figure: (v, f) => f.dusayAtis({ obj: "ball", v0: "v₀ = ?", g: "T = " + f.$("T") + " s" }),
          text: X((w) => w("Düz zeminden düşey yukarı fırlatılan bir cisim, yere geri düşene kadar toplam {T} s havada kalıyor. Cismin ilk hızı kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
            "An object thrown vertically upward from level ground stays in the air for a total of {T} s before it lands. What was its initial speed, in m/s? (Ignore air resistance, g = 10 m/s²)",
            "Ein vom ebenen Boden senkrecht nach oben geworfener Gegenstand ist insgesamt {T} s in der Luft, bis er landet. Wie groß war seine Anfangsgeschwindigkeit in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("Çıkış süresi T/2 ve tepe noktasında hız sıfırdır: 0 = v₀ − g·(T/2).", "The rise takes T/2 and the speed is zero at the top: 0 = v₀ − g·(T/2).", "Der Aufstieg dauert T/2 und am Gipfel ist die Geschwindigkeit null: 0 = v₀ − g·(T/2)."),
            w("v₀ = g·T/2 = 10 · {T} / 2 = {=5*T:0} m/s.", "v₀ = g·T/2 = 10 · {T} / 2 = {=5*T:0} m/s.", "v₀ = g·T/2 = 10 · {T} / 2 = {=5*T:0} m/s.")]),
        },
        { // k3 belirli yükseklikteki hız → ilk hız
          vars: { u: { values: [5, 10, 20, 30] }, y: { values: [10, 15, 25, 30, 35, 40, 60, 80] } },
          where: "u * u + 20 * y <= 1225 and abs(sqrt(u * u + 20 * y) - round(sqrt(u * u + 20 * y))) < 0.000001",
          answer: "sqrt(u * u + 20 * y)", decimals: 0, unit: "m/s",
          distractors: ["u + sqrt(20 * y)", "sqrt(u * u + 10 * y)", "u + 2 * y", "sqrt(u * u + 40 * y)"],
          figure: (v, f) => f.dusayAtis({ obj: "stone", v0: "v₀ = ?", q: "y = " + f.$("y") + " m", g: "u = " + f.$("u") + " m/s" }),
          text: X((w) => w("Yerden düşey yukarı fırlatılan bir taş, yerden {y} m yükseklikten yukarı doğru {u} m/s hızla geçiyor. Taşın fırlatılma hızı kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
            "A stone thrown vertically upward from the ground passes a point {y} m above the ground moving upward at {u} m/s. What was its launch speed, in m/s? (Ignore air resistance, g = 10 m/s²)",
            "Ein vom Boden senkrecht nach oben geworfener Stein passiert einen Punkt {y} m über dem Boden aufwärts mit {u} m/s. Wie groß war seine Abwurfgeschwindigkeit in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("Zamansız denklem: u² = v₀² − 2·g·y, buradan v₀ = √(u² + 2·g·y).", "Time-independent equation: u² = v₀² − 2·g·y, so v₀ = √(u² + 2·g·y).", "Zeitfreie Gleichung: u² = v₀² − 2·g·y, also v₀ = √(u² + 2·g·y)."),
            w("v₀ = √({u}² + 20 · {y}) = {=sqrt(u*u+20*y):0} m/s.", "v₀ = √({u}² + 20 · {y}) = {=sqrt(u*u+20*y):0} m/s.", "v₀ = √({u}² + 20 · {y}) = {=sqrt(u*u+20*y):0} m/s.")]),
        },
        { // k4 Ay'da yükseklikten ilk hız
          vars: { h: { values: [5, 20, 45, 80] } },
          answer: "sqrt(3.2 * h)", decimals: 0, unit: "m/s",
          distractors: ["sqrt(20 * h)", "sqrt(1.6 * h)", "sqrt(6.4 * h)", "3.2 * h"],
          figure: (v, f) => f.dusayAtis({ obj: "ball", v0: "v₀ = ?", q: "h = " + f.$("h") + " m", g: "g = " + FC(f, "1,6", "1.6", "1,6") + " m/s²" }),
          text: X((w) => w("Ay yüzeyinde bir astronot topu düşey yukarı fırlatıyor ve top en çok {h} m yüksekliğe çıkıyor. Topun fırlatılma hızı kaç m/s'dir? (g<sub>Ay</sub> = 1,6 m/s²; Ay'da hava yoktur)",
            "On the Moon an astronaut throws a ball vertically upward and it rises to a maximum height of {h} m. What was its launch speed, in m/s? (g<sub>Moon</sub> = 1.6 m/s²; there is no air)",
            "Auf dem Mond wirft eine Astronautin einen Ball senkrecht nach oben, er steigt höchstens {h} m hoch. Wie groß war seine Abwurfgeschwindigkeit in m/s? (g<sub>Mond</sub> = 1,6 m/s²; keine Luft)")),
          steps: X((w) => [
            w("v₀ = √(2·g<sub>Ay</sub>·h) = √(3,2 · h).", "v₀ = √(2·g<sub>Moon</sub>·h) = √(3.2 · h).", "v₀ = √(2·g<sub>Mond</sub>·h) = √(3,2 · h)."),
            w("v₀ = √(3,2 · {h}) = {=sqrt(3.2*h):0} m/s.", "v₀ = √(3.2 · {h}) = {=sqrt(3.2*h):0} m/s.", "v₀ = √(3,2 · {h}) = {=sqrt(3.2*h):0} m/s.")]),
        },
        { // k5 çıkış süresi → yükseklik
          vars: { t: { values: [1, 2, 3] } },
          answer: "5 * t * t", decimals: 0, unit: "m",
          distractors: ["10 * t * t", "5 * t", "10 * t", "2.5 * t * t"],
          figure: (v, f) => f.dusayAtis({ obj: "stone", v0: "v₀ = ?", q: "h = ?", g: "t = " + f.$("t") + " s" }),
          text: X((w) => w("Yerden düşey yukarı fırlatılan bir cisim, atıldıktan {t} s sonra en yüksek noktasına ulaşıyor. Cisim en çok kaç m yüksekliğe çıkar? (Hava direnci önemsiz, g = 10 m/s²)",
            "An object thrown vertically upward from the ground reaches its highest point {t} s after the throw. What maximum height does it reach, in m? (Ignore air resistance, g = 10 m/s²)",
            "Ein vom Boden senkrecht nach oben geworfener Gegenstand erreicht {t} s nach dem Wurf seinen höchsten Punkt. Welche maximale Höhe in m erreicht er? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("Çıkış sırasında ortalama hız v₀/2, ve v₀ = g·t olduğundan h = ½·g·t².", "On the way up the average speed is v₀/2 and v₀ = g·t, so h = ½·g·t².", "Beim Aufstieg ist die mittlere Geschwindigkeit v₀/2 und wegen v₀ = g·t gilt h = ½·g·t²."),
            w("h = 5 · {t}² = {=5*t*t:0} m.", "h = 5 · {t}² = {=5*t*t:0} m.", "h = 5 · {t}² = {=5*t*t:0} m.")]),
        },
      ],
    });
  }


    // ---------- Aile "hareket-yukari-atis" (11 | hareket, zor): yüksek noktadan atış, iki adım / iki cisim ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    // kule + tepede kişi; o: {v0 (etiket), H (etiket), alt (yerdeki cisim ikonu), ek (sağ üst etiket)}
    const kule = (f, o) => {
      const s = f.svg(320, 150), yz = 134;
      s.add(f.zemin("plain", 20, 300, yz), f.kule(110, 58, yz), f.insan(110, 58, ""));
      s.add(f.arrow(130, 54, 130, 30, "acc", 8), f.text(138, 40, o.v0, { a: "start", halo: true }),
        f.arrow(70, 96, 70, 60, "acc", 8), f.arrow(70, 98, 70, yz - 2, "acc", 8), f.text(62, 98, o.H, { a: "end", halo: true }));
      if (o.alt) s.add(o.alt);
      if (o.ek) s.add(f.text(300, 20, o.ek, { a: "end", cls: "mut", halo: true }));
      return s;
    };
    // iki cisim sahnesi (yerdeki A yukarı, yukarıdaki B): o: {vA, vB (etiket), H, ek, bAsagi (B aşağı atılıyor)}
    const cift = (f, o) => {
      const s = f.svg(320, 160), yz = 144;
      s.add(f.zemin("plain", 20, 300, yz), f.top(130, yz - 10, 8, "A"), f.arrow(150, yz - 10, 150, o.bAsagi ? 82 : 70, "acc", 9), f.text(116, yz - 10, o.vA, { a: "end", halo: true }),
        f.top(130, 36, 8, "B"), f.arrow(150, 38, 150, o.bAsagi ? 72 : 60, "acc", 8), f.text(116, 36, o.vB, { a: "end", halo: true }),
        f.arrow(240, 90, 240, 40, "acc", 7), f.arrow(240, 90, 240, yz - 4, "acc", 7), f.text(248, 94, o.H, { a: "start", halo: true }), f.dashed(140, 36, 240, 36));
      if (o.ek) s.add(f.text(300, 16, o.ek, { a: "end", cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz11-hareket-yukari-atis-iki-adim", subject: "fizik", topic: "hareket", grade: 11, level: 3,
      aile: "hareket-yukari-atis",
      unit: "s",
      scenarios: [
        { // k1 tepeden yukarı atış → yere düşme süresi
          vars: { v0: { values: [10, 20] }, t: { values: [3, 4, 5] } },
          where: "5 * t * t - v0 * t > 0",
          answer: "t", decimals: 0, unit: "s",
          distractors: ["v0 / 10", "t - v0 / 10", "t + v0 / 10", "sqrt((5 * t * t - v0 * t) / 5)"],
          figure: (v, f) => kule(f, { v0: "v₀ = " + f.$("v0") + " m/s", H: "H = " + (5 * v.t * v.t - v.v0 * v.t) + " m" }),
          text: X((w) => w("Yerden {=5*t*t-v0*t:0} m yüksekliğindeki bir kulenin tepesinden bir taş düşey yukarı doğru {v0} m/s hızla fırlatılıyor. Taş, kulenin dibindeki zemine fırlatıldıktan kaç s sonra çarpar? (Hava direnci önemsiz, g = 10 m/s²)",
            "A stone is thrown vertically upward at {v0} m/s from the top of a tower {=5*t*t-v0*t:0} m above the ground. How many seconds after the throw does it hit the ground at the foot of the tower? (Ignore air resistance, g = 10 m/s²)",
            "Von der Spitze eines {=5*t*t-v0*t:0} m hohen Turms wird ein Stein mit {v0} m/s senkrecht nach oben geworfen. Wie viele Sekunden nach dem Wurf schlägt er am Fuß des Turms auf dem Boden auf? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım, çıkış evresi: t<sub>çık</sub> = v₀/g = {=v0/10:0} s, çıkılan yükseklik v₀²/(2g) = {=v0*v0/20:0} m. Tepe noktasının yerden yüksekliği H + {=v0*v0/20:0} = {=5*t*t-v0*t+v0*v0/20:0} m.", "Step 1, rising phase: t<sub>up</sub> = v₀/g = {=v0/10:0} s, rise v₀²/(2g) = {=v0*v0/20:0} m. The peak is H + {=v0*v0/20:0} = {=5*t*t-v0*t+v0*v0/20:0} m above the ground.", "Schritt 1, Steigphase: t<sub>auf</sub> = v₀/g = {=v0/10:0} s, Steighöhe v₀²/(2g) = {=v0*v0/20:0} m. Der Gipfel liegt H + {=v0*v0/20:0} = {=5*t*t-v0*t+v0*v0/20:0} m über dem Boden."),
            w("2. adım, serbest düşme: t<sub>düş</sub> = √(2·{=5*t*t-v0*t+v0*v0/20:0}/10) = {=t-v0/10:0} s. Toplam t = {=v0/10:0} + {=t-v0/10:0} = {t} s.", "Step 2, free fall: t<sub>down</sub> = √(2·{=5*t*t-v0*t+v0*v0/20:0}/10) = {=t-v0/10:0} s. Total t = {=v0/10:0} + {=t-v0/10:0} = {t} s.", "Schritt 2, freier Fall: t<sub>ab</sub> = √(2·{=5*t*t-v0*t+v0*v0/20:0}/10) = {=t-v0/10:0} s. Gesamt t = {=v0/10:0} + {=t-v0/10:0} = {t} s.")]),
        },
        { // k2 yere çarpma hızı
          vars: { v0: { values: [10, 20] }, t: { values: [3, 4, 5] } },
          where: "5 * t * t - v0 * t > 0",
          answer: "10 * t - v0", decimals: 0, unit: "m/s",
          distractors: ["v0 + 10 * t", "10 * t", "sqrt(20 * (5 * t * t - v0 * t))", "v0"],
          figure: (v, f) => kule(f, { v0: "v₀ = " + f.$("v0") + " m/s", H: "H = " + (5 * v.t * v.t - v.v0 * v.t) + " m", ek: "v = ?" }),
          text: X((w) => w("{=5*t*t-v0*t:0} m yüksekliğindeki bir binanın çatısından bir top düşey yukarı doğru {v0} m/s hızla atılıyor. Top yere çarptığında hızının büyüklüğü kaç m/s olur? (Hava direnci önemsiz, g = 10 m/s²)",
            "A ball is thrown vertically upward at {v0} m/s from the roof of a building {=5*t*t-v0*t:0} m high. What is the magnitude of its velocity when it hits the ground, in m/s? (Ignore air resistance, g = 10 m/s²)",
            "Von einem {=5*t*t-v0*t:0} m hohen Gebäudedach wird ein Ball mit {v0} m/s senkrecht nach oben geworfen. Wie groß ist der Betrag seiner Geschwindigkeit beim Aufprall in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("Yükselip aynı seviyeye dönünce hız {v0} m/s aşağı yönlüdür; sonra H kadar daha düşer: v² = v₀² + 2·g·H.", "On returning to the roof level the speed is {v0} m/s downward; then it falls H further: v² = v₀² + 2·g·H.", "Zurück auf Dachhöhe ist die Geschwindigkeit {v0} m/s abwärts; dann fällt er noch H: v² = v₀² + 2·g·H."),
            w("v² = {v0}² + 20 · {=5*t*t-v0*t:0} = {=v0*v0+20*(5*t*t-v0*t):0}, v = {=10*t-v0:0} m/s.", "v² = {v0}² + 20 · {=5*t*t-v0*t:0} = {=v0*v0+20*(5*t*t-v0*t):0}, v = {=10*t-v0:0} m/s.", "v² = {v0}² + 20 · {=5*t*t-v0*t:0} = {=v0*v0+20*(5*t*t-v0*t):0}, v = {=10*t-v0:0} m/s.")]),
        },
        { // k3 toplam süre verilmiş → yükseklik
          vars: { v0: { values: [10, 20] }, t: { values: [3, 4, 5] } },
          where: "5 * t * t - v0 * t > 0",
          answer: "5 * t * t - v0 * t", decimals: 0, unit: "m",
          distractors: ["5 * t * t + v0 * t", "5 * t * t", "v0 * t", "5 * t * t - v0 * t / 2"],
          figure: (v, f) => kule(f, { v0: "v₀ = " + f.$("v0") + " m/s", H: "H = ?", ek: "t = " + f.$("t") + " s" }),
          text: X((w) => w("Bir kulenin tepesinden düşey yukarı doğru {v0} m/s hızla fırlatılan taş, fırlatıldıktan {t} s sonra kulenin dibindeki zemine çarpıyor. Kulenin yüksekliği kaç m'dir? (Hava direnci önemsiz, g = 10 m/s²)",
            "A stone thrown vertically upward at {v0} m/s from the top of a tower hits the ground at the tower's foot {t} s after being thrown. How tall is the tower, in m? (Ignore air resistance, g = 10 m/s²)",
            "Ein Stein, der von der Spitze eines Turms mit {v0} m/s senkrecht nach oben geworfen wird, schlägt {t} s nach dem Wurf am Fuß des Turms auf. Wie hoch ist der Turm in m? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım, çıkış: t<sub>çık</sub> = v₀/g = {=v0/10:0} s; tepe noktası, fırlatma noktasının v₀²/(2g) = {=v0*v0/20:0} m üstündedir. Düşme süresi t<sub>düş</sub> = t − t<sub>çık</sub> = {=t-v0/10:0} s.", "Step 1, rise: t<sub>up</sub> = v₀/g = {=v0/10:0} s; the peak is v₀²/(2g) = {=v0*v0/20:0} m above the launch point. Fall time t<sub>down</sub> = t − t<sub>up</sub> = {=t-v0/10:0} s.", "Schritt 1, Aufstieg: t<sub>auf</sub> = v₀/g = {=v0/10:0} s; der Gipfel liegt v₀²/(2g) = {=v0*v0/20:0} m über dem Abwurfpunkt. Fallzeit t<sub>ab</sub> = t − t<sub>auf</sub> = {=t-v0/10:0} s."),
            w("2. adım, düşüş: tepeden yere yükseklik ½·g·t<sub>düş</sub>² = 5 · {=t-v0/10:0}² = {=5*(t-v0/10)*(t-v0/10):0} m; kule yüksekliği H = {=5*(t-v0/10)*(t-v0/10):0} − {=v0*v0/20:0} = {=5*t*t-v0*t:0} m.", "Step 2, fall: the drop from the peak is ½·g·t<sub>down</sub>² = 5 · {=t-v0/10:0}² = {=5*(t-v0/10)*(t-v0/10):0} m; tower height H = {=5*(t-v0/10)*(t-v0/10):0} − {=v0*v0/20:0} = {=5*t*t-v0*t:0} m.", "Schritt 2, Fall: die Fallhöhe vom Gipfel ist ½·g·t<sub>ab</sub>² = 5 · {=t-v0/10:0}² = {=5*(t-v0/10)*(t-v0/10):0} m; Turmhöhe H = {=5*(t-v0/10)*(t-v0/10):0} − {=v0*v0/20:0} = {=5*t*t-v0*t:0} m.")]),
        },
        { // k4 iki cisim: yerden yukarı atılan A + yukarıdan serbest bırakılan B → karşılaşma süresi
          vars: { v0: { values: [20, 25, 30, 40] }, H: { values: [10, 20, 30, 40, 50, 60] } },
          where: "H < v0 * v0 / 5 and abs(10 * H / v0 - round(10 * H / v0)) < 0.000001",
          answer: "H / v0", decimals: 1, unit: "s",
          distractors: ["sqrt(H / 5)", "H / (2 * v0)", "H / 10", "v0 / 10"],
          figure: (v, f) => cift(f, { vA: "A: v₀ = " + f.$("v0") + " m/s", vB: "B: v₀ = 0", H: "H = " + v.H + " m", ek: "t = ?" }),
          text: X((w) => w("Aynı düşey doğru üzerinde, yerden {H} m yukarıdaki B cismi serbest bırakılırken, aynı anda yerdeki A cismi düşey yukarı doğru {v0} m/s hızla fırlatılıyor. İki cisim fırlatma anından kaç s sonra aynı yükseklikte olur? (Hava direnci önemsiz, g = 10 m/s²)",
            "On the same vertical line, body B is released from rest {H} m above the ground while, at the same instant, body A is thrown vertically upward from the ground at {v0} m/s. How many seconds after that instant are the two bodies at the same height? (Ignore air resistance, g = 10 m/s²)",
            "Auf derselben senkrechten Geraden wird Körper B aus {H} m Höhe losgelassen, während im selben Augenblick Körper A vom Boden mit {v0} m/s senkrecht nach oben geworfen wird. Wie viele Sekunden danach befinden sich beide in gleicher Höhe? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("Konumlar (yerden): y<sub>A</sub> = v₀·t − 5·t², y<sub>B</sub> = H − 5·t².", "Positions (above ground): y<sub>A</sub> = v₀·t − 5·t², y<sub>B</sub> = H − 5·t².", "Orte (über dem Boden): y<sub>A</sub> = v₀·t − 5·t², y<sub>B</sub> = H − 5·t²."),
            w("y<sub>A</sub> = y<sub>B</sub> yerçekimi terimlerini götürür: v₀·t = H ⇒ t = {H} / {v0} = {=H/v0:1} s.", "y<sub>A</sub> = y<sub>B</sub> cancels the gravity terms: v₀·t = H ⇒ t = {H} / {v0} = {=H/v0:1} s.", "y<sub>A</sub> = y<sub>B</sub> hebt die Schwerkraftterme auf: v₀·t = H ⇒ t = {H} / {v0} = {=H/v0:1} s.")]),
        },
        { // k5 iki cisim: B aşağı doğru u hızıyla atılıyor → karşılaşma yüksekliği
          vars: { v0: { values: [20, 30, 40] }, u: { values: [10, 20] }, H: { values: [40, 60, 80, 100] } },
          where: "5 * H < v0 * (v0 + u) and abs(10 * (v0 * H / (v0 + u) - 5 * H * H / ((v0 + u) * (v0 + u))) - round(10 * (v0 * H / (v0 + u) - 5 * H * H / ((v0 + u) * (v0 + u))))) < 0.000001",
          answer: "v0 * H / (v0 + u) - 5 * H * H / ((v0 + u) * (v0 + u))", decimals: 1, unit: "m",
          distractors: ["H / 2", "H - v0 * H / (v0 + u)", "v0 * H / (v0 + u)", "H * u / (v0 + u)"],
          figure: (v, f) => cift(f, { vA: "A: v₀ = " + f.$("v0") + " m/s", vB: "B: u = " + f.$("u") + " m/s", H: "H = " + v.H + " m", ek: "y = ?", bAsagi: true }),
          text: X((w) => w("Aynı düşey doğru üzerinde, yerden {H} m yukarıdan B cismi aşağı doğru {u} m/s hızla atılırken, aynı anda yerdeki A cismi yukarı doğru {v0} m/s hızla fırlatılıyor. Cisimler karşılaştıklarında yerden kaç m yüksekte olurlar? (Hava direnci önemsiz, g = 10 m/s²)",
            "On the same vertical line, body B is thrown downward at {u} m/s from {H} m above the ground while, at the same instant, body A is thrown upward from the ground at {v0} m/s. How high above the ground are the bodies when they meet, in m? (Ignore air resistance, g = 10 m/s²)",
            "Auf derselben senkrechten Geraden wird Körper B aus {H} m Höhe mit {u} m/s nach unten geworfen, während im selben Augenblick Körper A vom Boden mit {v0} m/s nach oben geworfen wird. In welcher Höhe über dem Boden treffen sich die Körper, in m? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım: y<sub>A</sub> = v₀·t − 5·t², y<sub>B</sub> = H − u·t − 5·t²; eşitlenince v₀·t = H − u·t ⇒ t = H / (v₀ + u) = {H} / ({v0} + {u}) = {=H/(v0+u):2} s.", "Step 1: y<sub>A</sub> = v₀·t − 5·t², y<sub>B</sub> = H − u·t − 5·t²; equating gives v₀·t = H − u·t ⇒ t = H / (v₀ + u) = {H} / ({v0} + {u}) = {=H/(v0+u):2} s.", "Schritt 1: y<sub>A</sub> = v₀·t − 5·t², y<sub>B</sub> = H − u·t − 5·t²; Gleichsetzen ergibt v₀·t = H − u·t ⇒ t = H / (v₀ + u) = {H} / ({v0} + {u}) = {=H/(v0+u):2} s."),
            w("2. adım: y = v₀·t − 5·t² = {v0} · {=H/(v0+u):2} − 5 · {=H/(v0+u):2}² = {=v0*H/(v0+u)-5*H*H/((v0+u)*(v0+u)):1} m.", "Step 2: y = v₀·t − 5·t² = {v0} · {=H/(v0+u):2} − 5 · {=H/(v0+u):2}² = {=v0*H/(v0+u)-5*H*H/((v0+u)*(v0+u)):1} m.", "Schritt 2: y = v₀·t − 5·t² = {v0} · {=H/(v0+u):2} − 5 · {=H/(v0+u):2}² = {=v0*H/(v0+u)-5*H*H/((v0+u)*(v0+u)):1} m.")]),
        },
      ],
    });
  }


    // ---------- Aile "hareket-serbest-dusme" (11 | hareket, kolay): serbest düşmede doğrudan hesap ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    // serbest düşme sahnesi: o: {obj ("top" | simge adı), H (etiket), q (soru etiketi), g (etiket)}
    const dus = (f, o) => {
      const s = f.svg(320, 150), yz = 134;
      s.add(f.zemin("plain", 20, 300, yz), f.kule(90, 30, yz), f.line(90, 30, 150, 30, "ln thick"),
        o.obj === "top" ? f.top(150, 20, 8, "") : f.simgeBuyuk(o.obj, 150, 16, 0.8),
        f.arrow(150, 40, 150, yz - 6, "acc", 9));
      if (o.H) s.add(f.text(158, 84, o.H, { a: "start", halo: true }));
      if (o.q) s.add(f.text(158, 104, o.q, { a: "start", halo: true }));
      if (o.g) s.add(f.text(300, 20, o.g, { a: "end", cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz11-hareket-serbest-dusme-temel", subject: "fizik", topic: "hareket", grade: 11, level: 1,
      aile: "hareket-serbest-dusme",
      unit: "m/s",
      scenarios: [
        { // k1 düşme hızı v = g t
          vars: { t: { values: [2, 3, 4, 5, 6] } },
          answer: "10 * t", decimals: 0, unit: "m/s",
          distractors: ["5 * t", "10 * t * t", "10 / t", "t * t"],
          figure: (v, f) => dus(f, { obj: "top", H: "t = " + f.$("t") + " s", q: "v = ?" }),
          text: X((w) => w("Bir kulenin tepesinden serbest bırakılan bir top, {t} s sonra henüz yere çarpmadan kaç m/s hıza ulaşır? (Hava direnci önemsiz, g = 10 m/s²)",
            "A ball is released from rest at the top of a tower. What speed, in m/s, does it have {t} s later, before reaching the ground? (Ignore air resistance, g = 10 m/s²)",
            "Ein Ball wird oben auf einem Turm losgelassen. Welche Geschwindigkeit in m/s hat er {t} s später, noch vor dem Aufprall? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("İlk hız sıfır olduğundan v = g·t.", "The initial speed is zero, so v = g·t.", "Die Anfangsgeschwindigkeit ist null, also v = g·t."),
            w("v = 10 · {t} = {=10*t:0} m/s.", "v = 10 · {t} = {=10*t:0} m/s.", "v = 10 · {t} = {=10*t:0} m/s.")]),
        },
        { // k2 düşme yolu h = 5 t²
          vars: { t: { values: [2, 3, 4, 5] } },
          answer: "5 * t * t", decimals: 0, unit: "m",
          distractors: ["10 * t * t", "5 * t", "t * t", "2.5 * t * t"],
          figure: (v, f) => dus(f, { obj: "stone", H: "t = " + f.$("t") + " s", q: "h = ?" }),
          text: X((w) => w("Bir köprü korkuluğundan serbest bırakılan taş, suya {t} s sonra çarpıyor. Köprü, su yüzeyinden kaç m yüksektedir? (Hava direnci önemsiz, g = 10 m/s²)",
            "A stone is dropped from a bridge railing and hits the water {t} s later. How high above the water surface is the bridge, in m? (Ignore air resistance, g = 10 m/s²)",
            "Ein Stein wird von einem Brückengeländer fallen gelassen und trifft nach {t} s auf das Wasser. Wie hoch über der Wasseroberfläche liegt die Brücke in m? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("İlk hız sıfır: h = ½·g·t².", "Initial speed zero: h = ½·g·t².", "Anfangsgeschwindigkeit null: h = ½·g·t²."),
            w("h = 5 · {t}² = {=5*t*t:0} m.", "h = 5 · {t}² = {=5*t*t:0} m.", "h = 5 · {t}² = {=5*t*t:0} m.")]),
        },
        { // k3 yere çarpma hızı
          vars: { h: { values: [5, 20, 45] } },
          answer: "sqrt(20 * h)", decimals: 0, unit: "m/s",
          distractors: ["sqrt(10 * h)", "10 * h", "h / 5", "sqrt(40 * h)"],
          figure: (v, f) => dus(f, { obj: "crate", H: "h = " + f.$("h") + " m", q: "v = ?" }),
          text: X((w) => w("{h} m yükseklikteki bir platformdan serbest bırakılan bir kasa yere çarptığı anda kaç m/s hızla düşüyordur? (Hava direnci önemsiz, g = 10 m/s²)",
            "A crate is released from rest on a platform {h} m above the ground. How fast, in m/s, is it moving when it hits the ground? (Ignore air resistance, g = 10 m/s²)",
            "Eine Kiste wird auf einer {h} m hohen Plattform losgelassen. Mit welcher Geschwindigkeit in m/s trifft sie auf den Boden? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("v² = 2·g·h olduğundan v = √(2·g·h).", "From v² = 2·g·h, v = √(2·g·h).", "Aus v² = 2·g·h folgt v = √(2·g·h)."),
            w("v = √(20 · {h}) = {=sqrt(20*h):0} m/s.", "v = √(20 · {h}) = {=sqrt(20*h):0} m/s.", "v = √(20 · {h}) = {=sqrt(20*h):0} m/s.")]),
        },
        { // k4 Ay'da düşme hızı (g = 1,6); t, 1,6·t tam sayı çıkacak biçimde
          vars: { t: { values: [2.5, 5, 7.5, 10] } },
          answer: "1.6 * t", decimals: 1, unit: "m/s",
          distractors: ["10 * t", "0.8 * t", "1.6 * t * t", "t / 1.6"],
          figure: (v, f) => dus(f, { obj: "ball", H: "t = " + f.$("t") + " s", q: "v = ?", g: "g = " + FC(f, "1,6", "1.6", "1,6") + " m/s²" }),
          text: X((w) => w("Ay yüzeyinde bir astronot elindeki çekici serbest bırakıyor. Çekiç, {t} s sonra kaç m/s hıza ulaşır? (Ay'da hava yoktur; g<sub>Ay</sub> = 1,6 m/s²)",
            "On the Moon an astronaut releases a hammer from rest. What speed does the hammer reach after {t} s, in m/s? (There is no air on the Moon; g<sub>Moon</sub> = 1.6 m/s²)",
            "Auf dem Mond lässt eine Astronautin einen Hammer los. Welche Geschwindigkeit in m/s erreicht er nach {t} s? (Keine Luft; g<sub>Mond</sub> = 1,6 m/s²)")),
          steps: X((w) => [
            w("Ay'daki çekim ivmesiyle v = g<sub>Ay</sub>·t.", "With the Moon's acceleration, v = g<sub>Moon</sub>·t.", "Mit der Mondbeschleunigung gilt v = g<sub>Mond</sub>·t."),
            w("v = 1,6 · {t} = {=1.6*t:0} m/s.", "v = 1.6 · {t} = {=1.6*t:0} m/s.", "v = 1,6 · {t} = {=1.6*t:0} m/s.")]),
        },
        { // k5 düşme süresi
          vars: { h: { values: [5, 20, 45] } },
          answer: "sqrt(h / 5)", decimals: 0, unit: "s",
          distractors: ["sqrt(h / 10)", "sqrt(h)", "h / 10", "sqrt(2 * h)"],
          figure: (v, f) => dus(f, { obj: "top", H: "h = " + f.$("h") + " m", q: "t = ?" }),
          text: X((w) => w("{h} m yükseklikteki bir pencereden serbest bırakılan bir top yere kaç s sonra çarpar? (Hava direnci önemsiz, g = 10 m/s²)",
            "A ball is dropped from a window {h} m above the ground. After how many seconds does it hit the ground? (Ignore air resistance, g = 10 m/s²)",
            "Ein Ball wird aus einem {h} m hohen Fenster fallen gelassen. Nach wie vielen Sekunden trifft er auf den Boden? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("h = ½·g·t² olduğundan t = √(2·h / g).", "From h = ½·g·t², t = √(2·h / g).", "Aus h = ½·g·t² folgt t = √(2·h / g)."),
            w("t = √(2 · {h} / 10) = {=sqrt(h/5):0} s.", "t = √(2 · {h} / 10) = {=sqrt(h/5):0} s.", "t = √(2 · {h} / 10) = {=sqrt(h/5):0} s.")]),
        },
      ],
    });
  }


    // ---------- Aile "elektrostatik-coulomb" (11 | elektrostatik, kolay): Coulomb kuvveti ve elektrik alan, doğrudan ----------
  // k = 9·10⁹ N·m²/C²; μC ve cm birimleriyle F = 90·q₁·q₂ / r² (N, q μC, r cm), E = 9000·q / r² (N/C, q μC, r m).
  { // blok kapsamı
    const { X } = QB.ORTAK;
    // iki yük: o: {s1, s2 (işaret), e1, e2 (etiket), r (uzaklık etiketi), F (kuvvet oku etiketi), y}
    const iki = (f, o) => {
      const s = f.svg(320, 120), y = 62;
      s.add(f.yuk(80, y, o.s1 || "+", { et: o.e1 }), f.yuk(240, y, o.s2 || "+", { et: o.e2 }), f.dimH(80, 240, 28, o.r, false, true));
      if (o.F) s.add(f.arrow(68, y - 22, 28, y - 22, "acc", 8), f.arrow(252, y - 22, 292, y - 22, "acc", 8), f.text(160, y - 4, o.F, { halo: true }));
      return s;
    };
    QB.add({
      id: "fiz11-elektrostatik-coulomb-temel", subject: "fizik", topic: "elektrostatik", grade: 11, level: 1,
      celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
      aile: "elektrostatik-coulomb",
      unit: "N",
      scenarios: [
        { // k1 iki yük arası kuvvet
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [2, 3, 4, 6] }, r: { values: [10, 20, 30, 40] } },
          where: "q1 != q2 and abs(90 * q1 * q2 / (r * r) * 10 - round(90 * q1 * q2 / (r * r) * 10)) < 0.000001",
          answer: "90 * q1 * q2 / (r * r)", decimals: 1, unit: "N",
          distractors: ["90 * (q1 + q2) / r", "90 * q1 * q2 / r", "90 * q1 * q2 / (r * r * r)", "9 * q1 * q2 / (r * r)"],
          figure: (v, f) => iki(f, { e1: f.$("q1") + " μC", e2: f.$("q2") + " μC", r: "r = " + f.$("r") + " cm", F: "F = ?" }),
          text: X((w) => w("Yükleri {q1} μC ve {q2} μC olan iki noktasal cisim, havada birbirinden {r} cm uzaklıkta sabit tutuluyor. Cisimlerin birbirine uyguladığı elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C²)",
            "Two point charges of {q1} μC and {q2} μC are held {r} cm apart in air. What is the magnitude of the electric force they exert on each other, in N? (k = 9·10⁹ N·m²/C²)",
            "Zwei Punktladungen von {q1} μC und {q2} μC werden in Luft {r} cm voneinander entfernt festgehalten. Wie groß ist der Betrag der elektrischen Kraft, die sie aufeinander ausüben, in N? (k = 9·10⁹ N·m²/C²)")),
          steps: X((w) => [
            w("Coulomb yasası: F = k·q₁·q₂ / r². Yükler {q1}·10⁻⁶ C ve {q2}·10⁻⁶ C, r = {r}·10⁻² m.", "Coulomb's law: F = k·q₁·q₂ / r². The charges are {q1}·10⁻⁶ C and {q2}·10⁻⁶ C, r = {r}·10⁻² m.", "Coulombsches Gesetz: F = k·q₁·q₂ / r². Die Ladungen sind {q1}·10⁻⁶ C und {q2}·10⁻⁶ C, r = {r}·10⁻² m."),
            w("F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = {=90*q1*q2/(r*r):1} N.", "F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = {=90*q1*q2/(r*r):1} N.", "F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = {=90*q1*q2/(r*r):1} N.")]),
        },
        { // k2 uzaklık n katına çıkınca kuvvet
          vars: { F0: { values: [36, 48, 72, 90, 144] }, n: { values: [2, 3, 4] } },
          where: "abs(F0 / (n * n) * 10 - round(F0 / (n * n) * 10)) < 0.000001",
          answer: "F0 / (n * n)", decimals: 1, unit: "N",
          distractors: ["F0 / n", "F0 * n * n", "F0 * n", "F0 / (2 * n)"],
          figure: (v, f) => iki(f, { s2: "−", e1: "q", e2: "−q", r: "r → " + f.$("n") + "·r", F: "F₀ = " + f.$("F0") + " N" }),
          text: X((w) => w("Birbirinden r uzaklığındaki iki noktasal yük, birbirine {F0} N büyüklüğünde kuvvet uyguluyor. Yükler değişmeden aradaki uzaklık {n} katına çıkarılırsa kuvvetin büyüklüğü kaç N olur?",
            "Two point charges a distance r apart exert a force of {F0} N on each other. If the charges are unchanged and the distance is made {n} times larger, what is the magnitude of the force, in N?",
            "Zwei Punktladungen im Abstand r üben aufeinander eine Kraft von {F0} N aus. Bleiben die Ladungen gleich und wird der Abstand auf das {n}-Fache vergrößert, wie groß ist dann der Betrag der Kraft in N?")),
          steps: X((w) => [
            w("F ∝ 1/r²: uzaklık {n} katına çıkınca kuvvet {=n*n:0} kat azalır.", "F ∝ 1/r²: when the distance becomes {n} times larger, the force becomes {=n*n:0} times smaller.", "F ∝ 1/r²: Wird der Abstand {n}-mal so groß, wird die Kraft {=n*n:0}-mal so klein."),
            w("F = {F0} / {n}² = {=F0/(n*n):1} N.", "F = {F0} / {n}² = {=F0/(n*n):1} N.", "F = {F0} / {n}² = {=F0/(n*n):1} N.")]),
        },
        { // k3 nokta yükün elektrik alanı
          vars: { q: { values: [2, 4, 5, 8] }, r: { values: [1, 2, 3, 6] } },
          where: "abs(9000 * q / (r * r) - round(9000 * q / (r * r))) < 0.000001",
          answer: "9000 * q / (r * r)", decimals: 0, unit: "N/C",
          distractors: ["9000 * q / r", "9000 * q * r", "9000 * q / (r * r * r)", "9000 * q * q / (r * r)"],
          figure: (v, f) => {
            const s = f.svg(320, 120), y = 62;
            s.add(f.yuk(80, y, "+", { et: f.$("q") + " μC" }), f.dot(240, y, 4), f.text(240, y + 20, "P", { halo: true }), f.dimH(80, 240, 28, "r = " + f.$("r") + " m", false, true), f.arrow(250, y, 296, y, "acc", 8), f.text(274, y - 10, "E = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Havada bulunan {q} μC'luk noktasal bir yükten {r} m uzaktaki P noktasında elektrik alanın büyüklüğü kaç N/C'dur? (k = 9·10⁹ N·m²/C²)",
            "What is the magnitude of the electric field, in N/C, at a point P that is {r} m from a point charge of {q} μC in air? (k = 9·10⁹ N·m²/C²)",
            "Wie groß ist der Betrag des elektrischen Feldes in N/C an einem Punkt P, der {r} m von einer Punktladung von {q} μC in Luft entfernt ist? (k = 9·10⁹ N·m²/C²)")),
          steps: X((w) => [
            w("Noktasal yükün alanı E = k·q / r².", "The field of a point charge is E = k·q / r².", "Das Feld einer Punktladung ist E = k·q / r²."),
            w("E = 9·10⁹ · {q}·10⁻⁶ / {r}² = {=9000*q/(r*r):0} N/C.", "E = 9·10⁹ · {q}·10⁻⁶ / {r}² = {=9000*q/(r*r):0} N/C.", "E = 9·10⁹ · {q}·10⁻⁶ / {r}² = {=9000*q/(r*r):0} N/C.")]),
        },
        { // k4 ters: kuvvetten yük
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [6, 8, 10, 12] }, r: { values: [10, 20, 30] } },
          where: "abs(90 * q1 * q2 / (r * r) * 10 - round(90 * q1 * q2 / (r * r) * 10)) < 0.000001",
          answer: "q2", decimals: 0, unit: "μC",
          distractors: ["2 * q2", "q2 / 2", "q2 * q2 / q1", "q1 * q2"],
          figure: (v, f) => iki(f, { e1: f.$("q1") + " μC", e2: "q₂ = ?", r: "r = " + f.$("r") + " cm", F: "F" }),
          text: X((w) => w("{q1} μC'luk bir noktasal yük ile yükü bilinmeyen ikinci bir noktasal yük, havada birbirinden {r} cm uzaklıkta sabitlenmiş ve birbirini {=90*q1*q2/(r*r):1} N büyüklüğünde bir kuvvetle itiyor. İkinci yükün büyüklüğü kaç μC'dur? (k = 9·10⁹ N·m²/C²)",
            "A {q1} μC point charge and a second point charge of unknown size are fixed {r} cm apart in air and repel each other with a force of {=90*q1*q2/(r*r):1} N. What is the magnitude of the second charge, in μC? (k = 9·10⁹ N·m²/C²)",
            "Eine Punktladung von {q1} μC und eine zweite Punktladung unbekannter Größe sind in Luft {r} cm voneinander entfernt festgehalten und stoßen sich mit einer Kraft von {=90*q1*q2/(r*r):1} N ab. Wie groß ist die zweite Ladung in μC? (k = 9·10⁹ N·m²/C²)")),
          steps: X((w) => [
            w("F = k·q₁·q₂ / r² ⇒ q₂ = F·r² / (k·q₁).", "F = k·q₁·q₂ / r² ⇒ q₂ = F·r² / (k·q₁).", "F = k·q₁·q₂ / r² ⇒ q₂ = F·r² / (k·q₁)."),
            w("q₂ = {=90*q1*q2/(r*r):1} · ({r}·10⁻²)² / (9·10⁹ · {q1}·10⁻⁶) = {q2}·10⁻⁶ C = {q2} μC.", "q₂ = {=90*q1*q2/(r*r):1} · ({r}·10⁻²)² / (9·10⁹ · {q1}·10⁻⁶) = {q2}·10⁻⁶ C = {q2} μC.", "q₂ = {=90*q1*q2/(r*r):1} · ({r}·10⁻²)² / (9·10⁹ · {q1}·10⁻⁶) = {q2}·10⁻⁶ C = {q2} μC.")]),
        },
        { // k5 alan içindeki yüke kuvvet F = qE
          vars: { q: { values: [2, 3, 5, 8] }, E: { values: [2, 4, 5, 10] } },
          answer: "q * E", decimals: 0, unit: "mN",
          distractors: ["q / E", "q * E * 1000", "E / q", "q + E"],
          figure: (v, f) => {
            const s = f.svg(320, 120);
            [24, 52, 80, 108].forEach((yy) => s.add(f.arrow(30, yy, 110, yy, "acc", 7)));
            s.add(f.text(70, 14, "E = " + f.$("E") + " kN/C", { halo: true }), f.yuk(200, 62, "+", { et: f.$("q") + " μC" }), f.arrow(216, 62, 270, 62, "acc", 8), f.text(262, 48, "F = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Büyüklüğü {E} kN/C olan düzgün bir elektrik alana yüklü bir cisim konuyor. Cismin yükü +{q} μC olduğuna göre cisme etki eden elektriksel kuvvetin büyüklüğü kaç mN'dur?",
            "A charged object is placed in a uniform electric field of magnitude {E} kN/C. The charge on the object is +{q} μC. What is the magnitude of the electric force on it, in mN?",
            "In ein homogenes elektrisches Feld vom Betrag {E} kN/C wird ein geladener Körper gebracht. Seine Ladung beträgt +{q} μC. Wie groß ist der Betrag der elektrischen Kraft auf ihn in mN?")),
          steps: X((w) => [
            w("F = q·E; q = {q}·10⁻⁶ C, E = {E}·10³ N/C.", "F = q·E; q = {q}·10⁻⁶ C, E = {E}·10³ N/C.", "F = q·E; q = {q}·10⁻⁶ C, E = {E}·10³ N/C."),
            w("F = {q}·10⁻⁶ · {E}·10³ = {=q*E:0}·10⁻³ N = {=q*E:0} mN.", "F = {q}·10⁻⁶ · {E}·10³ = {=q*E:0}·10⁻³ N = {=q*E:0} mN.", "F = {q}·10⁻⁶ · {E}·10³ = {=q*E:0}·10⁻³ N = {=q*E:0} mN.")]),
        },
      ],
    });
  }


    // ---------- Aile "enerji-is-temel" (11 | enerji, kolay): iş, kinetik/potansiyel/yay enerjisi, doğrudan ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    // yatay sahne: nes(f, yz) nesneyi çizer; o: {zemin, F (etiket), x (etiket), v (etiket), aci (çekme açısı etiketi)}
    const yatay = (f, o) => {
      const s = f.svg(320, 130), yz = 100;
      s.add(f.zemin(o.zemin || "plain", 20, 300, yz), o.nes(f, yz));
      if (o.F) s.add(f.arrow(o.xF || 150, o.yF || yz - 18, (o.xF || 150) + 56, o.yF || yz - 18, "acc", 9), f.text((o.xF || 150) + 28, (o.yF || yz - 18) - 12, o.F, { halo: true }));
      if (o.x) s.add(f.dimH(o.x1 || 80, o.x2 || 260, 34, o.x, false, true));
      if (o.v) s.add(f.text(40, 62, o.v, { a: "start", cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz11-enerji-is-enerji-temel", subject: "fizik", topic: "enerji", grade: 11, level: 1,
      aile: "enerji-is-temel",
      unit: "J",
      scenarios: [
        { // k1 net kuvvetin işi → hız (iş–enerji teoremi)
          vars: { m: { values: [2, 4, 5, 10] }, F: { values: [10, 20, 25, 50] }, x: { values: [5, 10, 20, 25, 40] } },
          where: "abs(sqrt(2 * F * x / m) - round(sqrt(2 * F * x / m))) < 0.000001",
          answer: "sqrt(2 * F * x / m)", decimals: 0, unit: "m/s",
          distractors: ["F * x / m", "sqrt(F * x / m)", "2 * F * x / m", "sqrt(F * x * m / 2)"],
          figure: (v, f) => yatay(f, { zemin: "buz", nes: (f, yz) => f.nesne("sled", 70, yz - 30, 64, 30, "m"), F: "F = " + f.$("F") + " N", xF: 140, x: "x = " + f.$("x") + " m", x1: 70, x2: 260, v: "v₀ = 0, m = " + f.$("m") + " kg" }),
          text: X((w) => w("Sürtünmesiz buz yüzeyinde durmakta olan {m} kg kütleli bir kızağa yatay doğrultuda sabit {F} N büyüklüğünde bir kuvvet uygulanıyor. Kızak kuvvetin etkisiyle {x} m yol aldığında hızı kaç m/s olur?",
            "A sled of mass {m} kg is at rest on frictionless ice. A constant horizontal force of {F} N acts on it. What is its speed after it has moved {x} m, in m/s?",
            "Ein Schlitten der Masse {m} kg ruht auf reibungsfreiem Eis. Eine konstante waagerechte Kraft von {F} N wirkt auf ihn. Wie groß ist seine Geschwindigkeit nach {x} m Weg in m/s?")),
          steps: X((w) => [
            w("İş–enerji teoremi: F·x = ½·m·v² (ilk kinetik enerji sıfır).", "Work–energy theorem: F·x = ½·m·v² (initial kinetic energy is zero).", "Arbeits-Energie-Satz: F·x = ½·m·v² (Anfangsenergie null)."),
            w("v = √(2·F·x / m) = √(2 · {F} · {x} / {m}) = {=sqrt(2*F*x/m):0} m/s.", "v = √(2·F·x / m) = √(2 · {F} · {x} / {m}) = {=sqrt(2*F*x/m):0} m/s.", "v = √(2·F·x / m) = √(2 · {F} · {x} / {m}) = {=sqrt(2*F*x/m):0} m/s.")]),
        },
        { // k2 yerçekimi potansiyel enerjisi
          vars: { m: { values: [2, 5, 10, 20] }, h: { values: [3, 5, 10, 20] } },
          answer: "10 * m * h", decimals: 0, unit: "J",
          distractors: ["m * h", "5 * m * h", "m * h / 10", "20 * m * h"],
          figure: (v, f) => {
            const s = f.svg(320, 130), yz = 108;
            s.add(f.zemin("plain", 20, 300, yz), f.line(150, 34, 150, yz, "ln"), f.dashed(60, 34, 150, 34), f.nesne("weight", 138, 34, 24, 18, ""), f.dimH(60, 60, 34, ""));
            s.add(f.arrow(80, 36, 80, yz - 2, "acc", 8), f.arrow(80, yz - 2, 80, 36, "acc", 8), f.text(74, 72, "h = " + f.$("h") + " m", { a: "end", halo: true }), f.text(176, 40, "m = " + f.$("m") + " kg", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir vinç, {m} kg kütleli bir yükü yerden {h} m yüksekliğe kaldırıp orada tutuyor. Yükün yere göre yerçekimi potansiyel enerjisi kaç J'dür? (g = 10 m/s²)",
            "A crane lifts a load of mass {m} kg to a height of {h} m above the ground and holds it there. What is the gravitational potential energy of the load relative to the ground, in J? (g = 10 m/s²)",
            "Ein Kran hebt eine Last der Masse {m} kg auf {h} m Höhe über dem Boden und hält sie dort. Wie groß ist die potentielle Energie der Last bezogen auf den Boden in J? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Yerçekimi potansiyel enerjisi E<sub>p</sub> = m·g·h.", "Gravitational potential energy E<sub>p</sub> = m·g·h.", "Potentielle Energie E<sub>p</sub> = m·g·h."),
            w("E<sub>p</sub> = {m} · 10 · {h} = {=10*m*h:0} J.", "E<sub>p</sub> = {m} · 10 · {h} = {=10*m*h:0} J.", "E<sub>p</sub> = {m} · 10 · {h} = {=10*m*h:0} J.")]),
        },
        { // k3 kinetik enerji
          vars: { m: { values: [2, 4, 10, 20] }, v: { values: [3, 4, 5, 6] } },
          answer: "m * v * v / 2", decimals: 0, unit: "J",
          distractors: ["m * v * v", "m * v / 2", "m * v", "m * v * v / 4"],
          figure: (v, f) => yatay(f, { nes: (f, yz) => f.nesne("crate", 130, yz - 34, 60, 34, "m"), F: "v = " + f.$("v") + " m/s", xF: 210, yF: 76, v: "m = " + f.$("m") + " kg" }),
          text: X((w) => w("Bir taşıma bandı üzerindeki {m} kg kütleli bir koli {v} m/s hızla ilerliyor. Kolinin kinetik enerjisi kaç J'dür?",
            "A parcel of mass {m} kg rides on a conveyor belt at {v} m/s. What is its kinetic energy, in J?",
            "Ein Paket der Masse {m} kg wird auf einem Förderband mit {v} m/s befördert. Wie groß ist seine kinetische Energie in J?")),
          steps: X((w) => [
            w("Kinetik enerji E<sub>k</sub> = ½·m·v².", "Kinetic energy E<sub>k</sub> = ½·m·v².", "Kinetische Energie E<sub>k</sub> = ½·m·v²."),
            w("E<sub>k</sub> = ½ · {m} · {v}² = {=m*v*v/2:0} J.", "E<sub>k</sub> = ½ · {m} · {v}² = {=m*v*v/2:0} J.", "E<sub>k</sub> = ½ · {m} · {v}² = {=m*v*v/2:0} J.")]),
        },
        { // k4 yay potansiyel enerjisi
          vars: { k: { values: [100, 200, 400, 500] }, x: { values: [10, 20, 30] } },
          answer: "k * x * x / 20000", decimals: 2, unit: "J",
          distractors: ["k * x / 100", "k * x * x / 2", "k * x * x / 10000", "k * x / 200"],
          figure: (v, f) => {
            const s = f.svg(320, 110);
            s.add(f.duvar(40, 20, 80, -1), f.yayCiz(40, 50, 190, 50, 9, 8), f.box(190, 35, 40, 30, "m"), f.dimH(190, 250, 22, "x = " + f.$("x") + " cm", false, true), f.zemin("plain", 20, 300, 80), f.text(110, 94, "k = " + f.$("k") + " N/m", { halo: true }));
            return s;
          },
          text: X((w) => w("Yay sabiti {k} N/m olan bir yay, sürtünmesiz yatay düzlemde denge konumundan {x} cm sıkıştırılıyor. Yayda depolanan potansiyel enerji kaç J'dür?",
            "A spring with spring constant {k} N/m on a frictionless horizontal surface is compressed {x} cm from its equilibrium position. How much potential energy, in J, is stored in the spring?",
            "Eine Feder mit der Federkonstante {k} N/m wird auf einer reibungsfreien waagerechten Fläche um {x} cm aus der Gleichgewichtslage gestaucht. Wie viel potentielle Energie in J ist in der Feder gespeichert?")),
          steps: X((w) => [
            w("Yay enerjisi E = ½·k·x²; x = {x} cm = {=x/100:2} m.", "Spring energy E = ½·k·x²; x = {x} cm = {=x/100:2} m.", "Federenergie E = ½·k·x²; x = {x} cm = {=x/100:2} m."),
            w("E = ½ · {k} · {=x/100:2}² = {=k*x*x/20000:2} J.", "E = ½ · {k} · {=x/100:2}² = {=k*x*x/20000:2} J.", "E = ½ · {k} · {=x/100:2}² = {=k*x*x/20000:2} J.")]),
        },
        { // k5 açılı kuvvetin işi
          vars: { F: { values: [20, 40, 50, 100] }, x: { values: [4, 5, 10, 20] } },
          answer: "F * x / 2", decimals: 0, unit: "J",
          distractors: ["F * x", "F * x / 4", "F * x * 2", "F * x / 3"],
          figure: (v, f) => {
            const s = f.svg(320, 130), yz = 100;
            s.add(f.zemin("plain", 20, 300, yz), f.nesne("crate", 110, yz - 34, 60, 34, "m"), f.arrow(170, yz - 20, 230, yz - 54, "acc", 9), f.text(238, yz - 56, "F = " + f.$("F") + " N", { a: "start", halo: true }),
              f.line(170, yz - 20, 240, yz - 20, "dash"), f.text(206, yz - 8, "60°", { cls: "mut", halo: true }), f.dimH(110, 250, 30, "x = " + f.$("x") + " m", false, true));
            return s;
          },
          text: X((w) => w("Bir kasa, yatayla 60° açı yapan ve büyüklüğü {F} N olan sabit bir kuvvetle çekilerek yatay zeminde {x} m yer değiştiriyor. Bu kuvvetin kasa üzerinde yaptığı iş kaç J'dür? (cos 60° = 0,5)",
            "A crate is pulled along a horizontal floor by a constant force of {F} N directed 60° above the horizontal, and is displaced {x} m. How much work does this force do on the crate, in J? (cos 60° = 0.5)",
            "Eine Kiste wird mit einer konstanten Kraft von {F} N, die 60° über der Waagerechten wirkt, über einen waagerechten Boden gezogen und um {x} m verschoben. Welche Arbeit verrichtet diese Kraft an der Kiste in J? (cos 60° = 0,5)")),
          steps: X((w) => [
            w("İş yer değiştirme doğrultusundaki bileşenle hesaplanır: W = F·x·cos 60°.", "Work uses the component along the displacement: W = F·x·cos 60°.", "Die Arbeit nutzt die Komponente in Verschiebungsrichtung: W = F·x·cos 60°."),
            w("W = {F} · {x} · 0,5 = {=F*x/2:0} J.", "W = {F} · {x} · 0.5 = {=F*x/2:0} J.", "W = {F} · {x} · 0,5 = {=F*x/2:0} J.")]),
        },
      ],
    });
  }


    // ---------- Aile "kuvvet-newton-temel" (11 | kuvvet, kolay): Newton'un ikinci yasası, doğrudan ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    // yatay sahne: nes(f, yz) nesneyi çizer; o: {zemin, F (etiket), f (sürtünme etiketi), ek (sol üst)}
    const yatay = (f, o) => {
      const s = f.svg(320, 130), yz = 100;
      s.add(f.zemin(o.zemin || "plain", 20, 300, yz), o.nes(f, yz));
      if (o.F) s.add(f.arrow(190, yz - 20, 250, yz - 20, "acc", 9), f.text(220, yz - 32, o.F, { halo: true }));
      if (o.f) s.add(f.arrow(110, yz - 14, 62, yz - 14, "acc", 8), f.text(86, yz - 26, o.f, { halo: true }));
      if (o.ek) s.add(f.text(30, 24, o.ek, { a: "start", cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz11-kuvvet-newton-temel", subject: "fizik", topic: "kuvvet", grade: 11, level: 1,
      celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
      aile: "kuvvet-newton-temel",
      unit: "m/s²",
      scenarios: [
        { // k1 sürtünmesiz: a = F/m
          vars: { m: { values: [2, 4, 5, 10] }, F: { values: [10, 20, 30, 50, 60] } },
          answer: "F / m", decimals: 1, unit: "m/s²",
          distractors: ["F * m", "m / F", "F - m", "F / (10 * m)"],
          figure: (v, f) => yatay(f, { zemin: "buz", nes: (f, yz) => f.nesne("sled", 110, yz - 30, 64, 30, "m"), F: "F = " + f.$("F") + " N", ek: "m = " + f.$("m") + " kg" }),
          text: X((w) => w("Sürtünmesiz buz yüzeyindeki {m} kg kütleli bir kızağa yatay doğrultuda sabit {F} N büyüklüğünde bir kuvvet uygulanıyor. Kızağın ivmesi kaç m/s²'dir?",
            "A constant horizontal force of {F} N acts on a sled of mass {m} kg on frictionless ice. What is the acceleration of the sled, in m/s²?",
            "Auf einen Schlitten der Masse {m} kg auf reibungsfreiem Eis wirkt eine konstante waagerechte Kraft von {F} N. Wie groß ist die Beschleunigung des Schlittens in m/s²?")),
          steps: X((w) => [
            w("Newton'un ikinci yasası: F<sub>net</sub> = m·a.", "Newton's second law: F<sub>net</sub> = m·a.", "Zweites Newtonsches Gesetz: F<sub>net</sub> = m·a."),
            w("a = F / m = {F} / {m} = {=F/m:1} m/s².", "a = F / m = {F} / {m} = {=F/m:1} m/s².", "a = F / m = {F} / {m} = {=F/m:1} m/s².")]),
        },
        { // k2 sürtünmeli: a = (F − f)/m
          vars: { m: { values: [2, 4, 5, 10] }, F: { values: [30, 40, 50, 60] }, f: { values: [10, 15, 20] } },
          answer: "(F - f) / m", decimals: 1, unit: "m/s²",
          distractors: ["F / m", "(F + f) / m", "F - f", "(F - f) * m"],
          figure: (v, f) => yatay(f, { nes: (f, yz) => f.nesne("crate", 110, yz - 34, 64, 34, "m"), F: "F = " + f.$("F") + " N", f: "f = " + f.$("f") + " N", ek: "m = " + f.$("m") + " kg" }),
          text: X((w) => w("Yatay zeminde duran {m} kg kütleli bir sandık yatay {F} N'luk kuvvetle itiliyor; zemin sandığa harekete zıt yönde {f} N sürtünme kuvveti uyguluyor. Sandığın ivmesi kaç m/s²'dir?",
            "A crate of mass {m} kg on a horizontal floor is pushed with a horizontal force of {F} N while the floor exerts a friction force of {f} N opposite to the motion. What is the acceleration of the crate, in m/s²?",
            "Eine Kiste der Masse {m} kg auf waagerechtem Boden wird mit einer waagerechten Kraft von {F} N geschoben, während der Boden eine Reibungskraft von {f} N entgegen der Bewegung ausübt. Wie groß ist die Beschleunigung der Kiste in m/s²?")),
          steps: X((w) => [
            w("Net kuvvet itme kuvveti ile sürtünme kuvvetinin farkıdır: F<sub>net</sub> = F − f = {=F-f:0} N.", "The net force is the push minus friction: F<sub>net</sub> = F − f = {=F-f:0} N.", "Die Nettokraft ist Schubkraft minus Reibung: F<sub>net</sub> = F − f = {=F-f:0} N."),
            w("a = F<sub>net</sub> / m = {=F-f:0} / {m} = {=(F-f)/m:1} m/s².", "a = F<sub>net</sub> / m = {=F-f:0} / {m} = {=(F-f)/m:1} m/s².", "a = F<sub>net</sub> / m = {=F-f:0} / {m} = {=(F-f)/m:1} m/s².")]),
        },
        { // k3 sürtünmesiz eğik düzlem: a = g·h/L
          vars: { h: { values: [1, 2, 3, 4] }, L: { values: [5, 10] } },
          where: "h < L / 2 + 0.5",
          answer: "10 * h / L", decimals: 1, unit: "m/s²",
          distractors: ["10 * L / h", "10", "10 * h", "5 * h / L"],
          figure: (v, f) => {
            const s = f.svg(320, 140), o = { x: 40, yb: 120, L: 230, aci: Math.asin(v.h / v.L) * 180 / Math.PI, aciEt: "", blok: { s: 0.5, et: "m" }, zemin: false };
            s.add(f.egikDuzlem(o), f.text(278, 70, "h = " + f.$("h") + " m", { a: "start", halo: true }), f.text(112, 74, "L = " + f.$("L") + " m", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Sürtünmesiz eğik bir düzlemin uzunluğu {L} m, yüksekliği {h} m'dir. Düzlemin üzerinde serbest bırakılan bir blok, düzlem boyunca kaç m/s² ivmeyle aşağı kayar? (g = 10 m/s²)",
            "A frictionless inclined plane is {L} m long and {h} m high. With what acceleration, in m/s², does a block released on it slide down along the plane? (g = 10 m/s²)",
            "Eine reibungsfreie schiefe Ebene ist {L} m lang und {h} m hoch. Mit welcher Beschleunigung in m/s² gleitet ein darauf losgelassener Block die Ebene hinab? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Düzlem boyunca net kuvvet m·g·sinα; sin α = h/L olduğundan a = g·h / L.", "The net force along the plane is m·g·sinα; since sin α = h/L, a = g·h / L.", "Die Nettokraft längs der Ebene ist m·g·sinα; mit sin α = h/L folgt a = g·h / L."),
            w("a = 10 · {h} / {L} = {=10*h/L:1} m/s².", "a = 10 · {h} / {L} = {=10*h/L:1} m/s².", "a = 10 · {h} / {L} = {=10*h/L:1} m/s².")]),
        },
        { // k4 asansörde tartı: N = m(g + a)
          vars: { m: { values: [50, 60, 70, 80] }, a: { values: [1, 2, 3] } },
          answer: "m * (10 + a)", decimals: 0, unit: "N",
          distractors: ["m * (10 - a)", "m * a", "10 * m", "m * (10 + a) / 2"],
          figure: (v, f) => {
            const s = f.svg(320, 140);
            s.add(f.rect(120, 30, 80, 90, "ln", 1), f.kisi(160, 118, 56, 1), f.arrow(220, 100, 220, 40, "acc", 9), f.text(230, 70, "a = " + f.$("a") + " m/s²", { a: "start", halo: true }), f.text(160, 18, "m = " + f.$("m") + " kg", { halo: true }), f.rect(140, 118, 40, 4, "obj", 1));
            return s;
          },
          text: X((w) => w("Kütlesi {m} kg olan bir kişi, yukarı yönde {a} m/s² ivmeyle hızlanan bir asansörde bulunan bir baskül üzerinde duruyor. Baskül kişiye kaç N'luk tepki kuvveti uygular? (g = 10 m/s²)",
            "A person of mass {m} kg stands on a scale in an elevator that accelerates upward at {a} m/s². How large is the normal force, in N, that the scale exerts on the person? (g = 10 m/s²)",
            "Eine Person der Masse {m} kg steht auf einer Waage in einem Aufzug, der mit {a} m/s² nach oben beschleunigt. Wie groß ist die Kraft in N, die die Waage auf die Person ausübt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Yukarıyı pozitif alırsak: N − m·g = m·a.", "Taking upward as positive: N − m·g = m·a.", "Mit „oben“ als positiv: N − m·g = m·a."),
            w("N = m·(g + a) = {m} · (10 + {a}) = {=m*(10+a):0} N.", "N = m·(g + a) = {m} · (10 + {a}) = {=m*(10+a):0} N.", "N = m·(g + a) = {m} · (10 + {a}) = {=m*(10+a):0} N.")]),
        },
        { // k5 bitişik iki kütle: ortak ivme
          vars: { m1: { values: [2, 3, 4] }, m2: { values: [6, 8] }, F: { values: [20, 30, 40, 50] } },
          where: "abs(10 * F / (m1 + m2) - round(10 * F / (m1 + m2))) < 0.000001",
          answer: "F / (m1 + m2)", decimals: 1, unit: "m/s²",
          distractors: ["F / m1", "F / m2", "F * (m1 + m2)", "F / (m1 * m2)"],
          figure: (v, f) => yatay(f, { zemin: "buz", nes: (f, yz) => f.nesne("block", 70, yz - 30, 56, 30, "m₁") + f.nesne("block", 126, yz - 30, 56, 30, "m₂"), F: "F = " + f.$("F") + " N", ek: "m₁ = " + f.$("m1") + " kg, m₂ = " + f.$("m2") + " kg" }),
          text: X((w) => w("Sürtünmesiz yatay düzlemde birbirine değen {m1} kg ve {m2} kg kütleli iki blok, {m1} kg'lık bloğa uygulanan yatay {F} N'luk kuvvetle birlikte hareket ediyor. Blokların ortak ivmesi kaç m/s²'dir?",
            "Two blocks of masses {m1} kg and {m2} kg touch each other on a frictionless horizontal surface and move together under a horizontal force of {F} N applied to the {m1} kg block. What is their common acceleration, in m/s²?",
            "Zwei sich berührende Blöcke der Massen {m1} kg und {m2} kg bewegen sich auf einer reibungsfreien waagerechten Fläche gemeinsam unter einer waagerechten Kraft von {F} N, die auf den {m1}-kg-Block wirkt. Wie groß ist ihre gemeinsame Beschleunigung in m/s²?")),
          steps: X((w) => [
            w("İki blok birlikte hareket eder: F = (m₁ + m₂)·a.", "The two blocks move together: F = (m₁ + m₂)·a.", "Beide Blöcke bewegen sich gemeinsam: F = (m₁ + m₂)·a."),
            w("a = {F} / ({m1} + {m2}) = {=F/(m1+m2):1} m/s².", "a = {F} / ({m1} + {m2}) = {=F/(m1+m2):1} m/s².", "a = {F} / ({m1} + {m2}) = {=F/(m1+m2):1} m/s².")]),
        },
      ],
    });
  }


    // ---------- Aile "tork-denge" (11 | tork, zor): ağırlıklı çubuk/tahta, her kurguda iki adım (tork dengesi + kuvvet dengesi ya da bileşen) ----------
  // g = 10 m/s². Türdeş çubuğun ağırlığı ortasında. 1. adım: uygun noktaya göre tork, 2. adım: kuvvet dengesi / bileşenden gerilme.
  { // blok kapsamı
    const { X } = QB.ORTAK;
    // çubuk sahnesi: o: {x0, x1, y, mesnet: [px], duvar, ip: [px] (tavana dikey ip), yukler: [{px, et, asili}], kisi: {px, et}, rope: [xa, ya] (eğik ip, serbest uçtan (xa, ya)'ya), et: [[x, y, metin, seçenek]], dim: [x1, x2, y, metin]}
    const cubuk = (f, o) => {
      const s = f.svg(320, 158), y = o.y || 78, x0 = o.x0 || 50, x1 = o.x1 || 270;
      if (!o.zeminYok) s.add(f.zemin("plain", 20, 300, 134));
      s.add(f.rect(x0, y, x1 - x0, 8, "obj", 1));
      (o.mesnet || []).forEach((px) => s.add(f.path(`M ${px} ${y + 8} L ${px - 9} 134 L ${px + 9} 134 Z`, "ln")));
      if (o.duvar) s.add(f.duvar(x0, 20, 134, -1));
      if (o.ip) { s.add(f.tavan(x0 - 10, x1 + 10, 24)); o.ip.forEach((px) => s.add(f.line(px, y, px, 24, "ln"))); }
      if (o.rope) s.add(f.line(x1, y, o.rope[0], o.rope[1], "ln"));
      (o.yukler || []).forEach((u) => {
        if (u.asili) s.add(f.line(u.px, y + 8, u.px, y + 26, "ln"), f.nesne("weight", u.px - 12, y + 26, 24, 20, ""), f.text(u.px + 16, y + 42, u.et, { a: "start", halo: true }));
        else s.add(f.box(u.px - 14, y - 26, 28, 26, "m"), f.text(u.px, y - 34, u.et, { halo: true }));
      });
      if (o.kisi) s.add(f.kisi(o.kisi.px, y, 44, 1), f.text(o.kisi.px + 30, y - 30, o.kisi.et, { a: "start", halo: true }));
      (o.et || []).forEach((e) => s.add(f.text(e[0], e[1], e[2], Object.assign({ halo: true }, e[3] || {}))));
      if (o.dim) s.add(f.dimH(o.dim[0], o.dim[1], o.dim[2], o.dim[3], false, true));
      return s;
    };
    const px = (L, d, x0 = 50, x1 = 270) => x0 + (x1 - x0) * d / L; // çubuk üzerinde konum (px)
    QB.add({
      id: "fiz11-tork-denge-iki-adim", subject: "fizik", topic: "tork", grade: 11, level: 3,
      aile: "tork-denge",
      unit: "N",
      scenarios: [
        { // k1 tahta köprü + sandık: A mesnedi tepkisi (önce B'ye göre ya da A'ya göre tork, sonra kuvvet dengesi)
          vars: { M: { values: [40, 60, 80] }, L: { values: [4, 5, 8] }, m: { values: [20, 30, 50] }, d: { values: [1, 2, 3] } },
          where: "abs(10 * (M / 2 + m * (L - d) / L) - round(10 * (M / 2 + m * (L - d) / L))) < 0.000001",
          answer: "10 * (M / 2 + m * (L - d) / L)", decimals: 0, unit: "N",
          distractors: ["10 * (M / 2 + m * d / L)", "10 * (M + m) / 2", "10 * (M + m * (L - d) / L)", "10 * (M / 2 + m)"],
          figure: (v, f) => cubuk(f, { mesnet: [50, 270], yukler: [{ px: px(v.L, v.d), et: "m = " + v.m + " kg" }], et: [[50, 148, "A", { a: "middle" }], [270, 148, "B", { a: "middle" }], [160, 102, "M = " + v.M + " kg", { cls: "mut" }]], dim: [50, px(v.L, v.d), 22, "d = " + v.d + " m"] }),
          text: X((w) => w("Kütlesi {M} kg olan türdeş, {L} m uzunluğundaki bir tahta köprü, iki ucundan A ve B mesnetleriyle desteklenmiştir. Köprünün üzerinde A ucundan {d} m uzaklıkta {m} kg kütleli bir sandık durmaktadır. A mesnedinin köprüye uyguladığı tepki kuvveti kaç N'dur? (g = 10 m/s²)",
            "A uniform plank bridge of mass {M} kg and length {L} m rests on supports A and B at its two ends. A crate of mass {m} kg sits on the bridge {d} m from end A. What is the reaction force of support A on the bridge, in N? (g = 10 m/s²)",
            "Eine homogene Brettbrücke der Masse {M} kg und Länge {L} m liegt an ihren Enden auf den Lagern A und B. Eine Kiste der Masse {m} kg steht {d} m vom Ende A entfernt auf der Brücke. Wie groß ist die Lagerkraft von A auf die Brücke in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım, A'ya göre tork dengesi: N<sub>B</sub>·L = M·g·L/2 + m·g·d ⇒ N<sub>B</sub> = {=10*(M/2+m*d/L):0} N.", "Step 1, torque about A: N<sub>B</sub>·L = M·g·L/2 + m·g·d ⇒ N<sub>B</sub> = {=10*(M/2+m*d/L):0} N.", "Schritt 1, Drehmoment um A: N<sub>B</sub>·L = M·g·L/2 + m·g·d ⇒ N<sub>B</sub> = {=10*(M/2+m*d/L):0} N."),
            w("2. adım, kuvvet dengesi: N<sub>A</sub> = (M + m)·g − N<sub>B</sub> = {=10*(M+m):0} − {=10*(M/2+m*d/L):0} = {=10*(M/2+m*(L-d)/L):0} N.", "Step 2, force balance: N<sub>A</sub> = (M + m)·g − N<sub>B</sub> = {=10*(M+m):0} − {=10*(M/2+m*d/L):0} = {=10*(M/2+m*(L-d)/L):0} N.", "Schritt 2, Kräftegleichgewicht: N<sub>A</sub> = (M + m)·g − N<sub>B</sub> = {=10*(M+m):0} − {=10*(M/2+m*d/L):0} = {=10*(M/2+m*(L-d)/L):0} N.")]),
        },
        { // k2 iki ipten asılı çubuk, iki yük: sol ipin gerilmesi
          vars: { M: { values: [20, 40, 60] }, L: { values: [4, 8] }, m1: { values: [10, 20, 30] }, m2: { values: [10, 20] }, d1: { values: [1, 2] }, d2: { values: [3, 5, 6] } },
          where: "d1 < d2 and d2 < L and 4 * (d2 - d1) >= L and abs(10 * (M + m1 + m2) - 10 * (M / 2 + (m1 * d1 + m2 * d2) / L) - round(10 * (M + m1 + m2) - 10 * (M / 2 + (m1 * d1 + m2 * d2) / L))) < 0.000001",
          answer: "10 * (M + m1 + m2) - 10 * (M / 2 + (m1 * d1 + m2 * d2) / L)", decimals: 0, unit: "N",
          distractors: ["10 * (M + m1 + m2) / 2", "10 * (M / 2 + (m1 * d1 + m2 * d2) / L)", "10 * (M / 2 + m1 + m2)", "10 * (M + m1 + m2) - 10 * (M / 2 + (m1 * (L - d1) + m2 * (L - d2)) / L)"],
          figure: (v, f) => cubuk(f, { y: 70, ip: [50, 270], yukler: [{ px: px(v.L, v.d1), et: v.m1 + " kg", asili: true }, { px: px(v.L, v.d2), et: v.m2 + " kg", asili: true }], et: [[50, 16, "T_A", { a: "middle" }], [270, 16, "T_B", { a: "middle" }], [160, 62, "M = " + v.M + " kg", { cls: "mut" }]], dim: [50, 270, 46, "L = " + v.L + " m"] }),
          text: X((w) => w("Kütlesi {M} kg olan türdeş, {L} m uzunluğundaki yatay bir çubuk, iki ucundan tavana bağlı düşey iplerle asılıdır. Çubuğa sol ucundan {d1} m ve {d2} m uzaklıklarda sırasıyla {m1} kg ve {m2} kg kütleli iki yük asılıyor. Sol uçtaki ipin gerilme kuvveti T<sub>A</sub> kaç N'dur? (g = 10 m/s²)",
            "A uniform horizontal rod of mass {M} kg and length {L} m hangs from the ceiling by two vertical ropes at its ends. Loads of {m1} kg and {m2} kg hang from the rod at {d1} m and {d2} m from its left end. What is the tension T<sub>A</sub> in the rope at the left end, in N? (g = 10 m/s²)",
            "Ein homogener waagerechter Stab der Masse {M} kg und Länge {L} m hängt an zwei senkrechten Seilen an seinen Enden von der Decke. Im Abstand {d1} m und {d2} m vom linken Ende hängen Lasten von {m1} kg und {m2} kg. Wie groß ist die Seilkraft T<sub>A</sub> am linken Ende in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım, sol uca göre tork: T<sub>B</sub>·L = M·g·L/2 + m₁·g·d₁ + m₂·g·d₂ ⇒ T<sub>B</sub> = {=10*(M/2+(m1*d1+m2*d2)/L):0} N.", "Step 1, torque about the left end: T<sub>B</sub>·L = M·g·L/2 + m₁·g·d₁ + m₂·g·d₂ ⇒ T<sub>B</sub> = {=10*(M/2+(m1*d1+m2*d2)/L):0} N.", "Schritt 1, Drehmoment um das linke Ende: T<sub>B</sub>·L = M·g·L/2 + m₁·g·d₁ + m₂·g·d₂ ⇒ T<sub>B</sub> = {=10*(M/2+(m1*d1+m2*d2)/L):0} N."),
            w("2. adım, kuvvet dengesi: T<sub>A</sub> = (M + m₁ + m₂)·g − T<sub>B</sub> = {=10*(M+m1+m2):0} − {=10*(M/2+(m1*d1+m2*d2)/L):0} = {=10*(M+m1+m2)-10*(M/2+(m1*d1+m2*d2)/L):0} N.", "Step 2, force balance: T<sub>A</sub> = (M + m₁ + m₂)·g − T<sub>B</sub> = {=10*(M+m1+m2):0} − {=10*(M/2+(m1*d1+m2*d2)/L):0} = {=10*(M+m1+m2)-10*(M/2+(m1*d1+m2*d2)/L):0} N.", "Schritt 2, Kräftegleichgewicht: T<sub>A</sub> = (M + m₁ + m₂)·g − T<sub>B</sub> = {=10*(M+m1+m2):0} − {=10*(M/2+(m1*d1+m2*d2)/L):0} = {=10*(M+m1+m2)-10*(M/2+(m1*d1+m2*d2)/L):0} N.")]),
        },
        { // k3 dalış tahtası: iki mesnet (A aşağı çeken bağlantı, B destek), uçta atlayıcı; B'nin kuvveti
          vars: { M: { values: [20, 30, 40] }, L: { values: [3, 4, 5] }, a: { values: [0.5, 1] }, m: { values: [50, 60, 70] } },
          where: "a < L / 2 and abs(10 * (M * (L / 2 - a) + m * (L - a)) / a - round(10 * (M * (L / 2 - a) + m * (L - a)) / a)) < 0.000001",
          answer: "10 * (M * (L / 2 - a) + m * (L - a)) / a + 10 * (M + m)", decimals: 0, unit: "N",
          distractors: ["10 * (M + m)", "10 * (M * (L / 2 - a) + m * (L - a)) / a", "10 * (M * (L / 2 - a) + m * (L - a)) / a - 10 * (M + m)", "10 * (M * L / 2 + m * L) / a + 10 * (M + m)"],
          figure: (v, f) => { const q = px(v.L, v.a); return cubuk(f, { mesnet: [q], kisi: { px: 262, et: "" }, et: [[200, 60, "m = " + v.m + " kg", { a: "end" }], [50, 112, "A", { a: "middle" }], [q, 148, "B", { a: "middle" }], [160, 102, "M = " + v.M + " kg", { cls: "mut" }]], dim: [50, q, 22, "a = " + v.a + " m"] }).add(f.arrow(50, 54, 50, 76, "acc", 7)); },
          text: X((w) => w("Kütlesi {M} kg olan türdeş, {L} m uzunluğundaki bir dalış tahtasının sol ucu (A) zemine sabit bir bağlantıyla bağlıdır ve tahta, A'dan {a} m uzaktaki B noktasında bir desteğe dayanır. Kütlesi {m} kg olan bir atlayıcı tahtanın serbest ucunda durduğunda, bağlantı tahtayı aşağı doğru çekmektedir. Destek (B) tahtaya kaç N'luk kuvvet uygular? (g = 10 m/s²)",
            "The left end (A) of a uniform diving board of mass {M} kg and length {L} m is fixed to the ground by a tie-down, and the board rests on a support at B, {a} m from A. A diver of mass {m} kg stands at the free end, and the tie-down pulls the board downward. What force does the support at B exert on the board, in N? (g = 10 m/s²)",
            "Das linke Ende (A) eines homogenen Sprungbretts der Masse {M} kg und Länge {L} m ist durch eine Verankerung am Boden befestigt, und das Brett liegt in B, {a} m von A entfernt, auf einer Stütze auf. Steht ein Springer der Masse {m} kg am freien Ende, zieht die Verankerung das Brett nach unten. Welche Kraft übt die Stütze in B auf das Brett aus, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım, B'ye göre tork dengesi: F<sub>A</sub>·a = M·g·(L/2 − a) + m·g·(L − a) ⇒ F<sub>A</sub> = {=10*(M*(L/2-a)+m*(L-a))/a:0} N (aşağı).", "Step 1, torque about B: F<sub>A</sub>·a = M·g·(L/2 − a) + m·g·(L − a) ⇒ F<sub>A</sub> = {=10*(M*(L/2-a)+m*(L-a))/a:0} N (downward).", "Schritt 1, Drehmoment um B: F<sub>A</sub>·a = M·g·(L/2 − a) + m·g·(L − a) ⇒ F<sub>A</sub> = {=10*(M*(L/2-a)+m*(L-a))/a:0} N (abwärts)."),
            w("2. adım, kuvvet dengesi: N<sub>B</sub> = F<sub>A</sub> + (M + m)·g = {=10*(M*(L/2-a)+m*(L-a))/a:0} + {=10*(M+m):0} = {=10*(M*(L/2-a)+m*(L-a))/a+10*(M+m):0} N.", "Step 2, force balance: N<sub>B</sub> = F<sub>A</sub> + (M + m)·g = {=10*(M*(L/2-a)+m*(L-a))/a:0} + {=10*(M+m):0} = {=10*(M*(L/2-a)+m*(L-a))/a+10*(M+m):0} N.", "Schritt 2, Kräftegleichgewicht: N<sub>B</sub> = F<sub>A</sub> + (M + m)·g = {=10*(M*(L/2-a)+m*(L-a))/a:0} + {=10*(M+m):0} = {=10*(M*(L/2-a)+m*(L-a))/a+10*(M+m):0} N.")]),
        },
        { // k4 tahterevalli: çocuğun kütlesi (tork) → destek kuvveti (kuvvet dengesi); çocuk 20–60 kg
          vars: { M: { values: [20, 30, 40, 45, 60] }, L: { values: [4, 5, 6, 8] }, p: { values: [0.8, 1, 1.2, 1.5, 2, 2.4] } },
          where: "p < L / 2 and abs(M * (L / 2 - p) / p - round(M * (L / 2 - p) / p)) < 0.000001 and M * (L / 2 - p) / p >= 20 and M * (L / 2 - p) / p <= 60 and M * (L / 2 - p) / p != M",
          answer: "5 * M * L / p", decimals: 0, unit: "N",
          distractors: ["10 * M", "10 * M * (L / 2 - p) / p", "5 * M * L / (L - p)", "10 * (M + L)"],
          figure: (v, f) => { const q = px(v.L, v.p); return cubuk(f, { mesnet: [q], kisi: { px: 62, et: "m = ?" }, et: [[q, 148, "O", { a: "middle" }], [200, 102, "M = " + v.M + " kg", { cls: "mut" }]], dim: [50, q, 22, "p = " + v.p + " m"] }); },
          text: X((w) => w("Kütlesi {M} kg olan türdeş, {L} m uzunluğundaki bir tahta, sol ucundan {p} m uzaktaki O destek noktası üzerinde yatay dengededir. Tahtanın sol ucuna oturmuş bir çocuk vardır ve tahtaya başka bir cisim konmamıştır. O desteğinin tahtaya uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)",
            "A uniform plank of mass {M} kg and length {L} m balances horizontally on a support O that lies {p} m from its left end. A child sits at the left end and nothing else is on the plank. What force does the support O exert on the plank, in N? (g = 10 m/s²)",
            "Ein homogenes Brett der Masse {M} kg und Länge {L} m ist waagerecht im Gleichgewicht auf einer Stütze O, die {p} m vom linken Ende entfernt liegt. Am linken Ende sitzt ein Kind, sonst liegt nichts auf dem Brett. Welche Kraft übt die Stütze O auf das Brett aus, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım, O'ya göre tork: m·g·p = M·g·(L/2 − p) ⇒ m = M·(L/2 − p)/p = {=M*(L/2-p)/p:0} kg (çocuğun kütlesi).", "Step 1, torque about O: m·g·p = M·g·(L/2 − p) ⇒ m = M·(L/2 − p)/p = {=M*(L/2-p)/p:0} kg (the child's mass).", "Schritt 1, Drehmoment um O: m·g·p = M·g·(L/2 − p) ⇒ m = M·(L/2 − p)/p = {=M*(L/2-p)/p:0} kg (Masse des Kindes)."),
            w("2. adım, kuvvet dengesi: N = (M + m)·g = ({M} + {=M*(L/2-p)/p:0}) · 10 = {=5*M*L/p:0} N.", "Step 2, force balance: N = (M + m)·g = ({M} + {=M*(L/2-p)/p:0}) · 10 = {=5*M*L/p:0} N.", "Schritt 2, Kräftegleichgewicht: N = (M + m)·g = ({M} + {=M*(L/2-p)/p:0}) · 10 = {=5*M*L/p:0} N.")]),
        },
        { // k5 duvara menteşeli çubuk, serbest uçtan yatayla 30° eğik ip: ipteki gerilme (bileşen → gerilme)
          vars: { M: { values: [20, 40, 60] }, L: { values: [4, 5, 6] }, m: { values: [10, 20, 30] }, d: { values: [1, 2, 3] } },
          where: "d < L and abs(20 * (M / 2 + m * d / L) - round(20 * (M / 2 + m * d / L))) < 0.000001",
          answer: "20 * (M / 2 + m * d / L)", decimals: 0, unit: "N",
          distractors: ["10 * (M / 2 + m * d / L)", "10 * (M + m)", "20 * (M + m * d / L)", "10 * (M / 2 + m * d / L) * 1.73"],
          figure: (v, f) => cubuk(f, { x1: 190, y: 93, zeminYok: true, duvar: true, rope: [50, 12], yukler: [{ px: px(v.L, v.d, 50, 190), et: "m = " + v.m + " kg", asili: true }], et: [[44, 88, "O", { a: "end" }], [150, 82, "30°", { cls: "mut" }], [150, 150, "M = " + v.M + " kg", { cls: "mut" }]] }),
          text: X((w) => w("Kütlesi {M} kg olan türdeş, {L} m uzunluğundaki yatay bir çubuğun bir ucu duvardaki O menteşesine bağlıdır; serbest ucu, çubukla 30° açı yapan ve duvara bağlı bir iple tutulmaktadır. Çubuğa menteşeden {d} m uzaklıkta {m} kg kütleli bir yük asılıyor. İpteki gerilme kuvveti kaç N'dur? (g = 10 m/s², sin 30° = 0,5)",
            "A uniform horizontal rod of mass {M} kg and length {L} m is attached to a hinge O on a wall at one end; its free end is held by a rope tied to the wall that makes 30° with the rod. A load of mass {m} kg hangs from the rod {d} m from the hinge. What is the tension in the rope, in N? (g = 10 m/s², sin 30° = 0.5)",
            "Ein homogener waagerechter Stab der Masse {M} kg und Länge {L} m ist an einem Ende an einem Scharnier O in der Wand befestigt; sein freies Ende wird von einem an der Wand befestigten Seil gehalten, das mit dem Stab 30° einschließt. Im Abstand {d} m vom Scharnier hängt eine Last der Masse {m} kg am Stab. Wie groß ist die Seilkraft in N? (g = 10 m/s², sin 30° = 0,5)")),
          steps: X((w) => [
            w("1. adım, O'ya göre tork: ipin düşey bileşeni T<sub>y</sub>·L = M·g·L/2 + m·g·d ⇒ T<sub>y</sub> = {=10*(M/2+m*d/L):0} N.", "Step 1, torque about O: the rope's vertical component T<sub>y</sub>·L = M·g·L/2 + m·g·d ⇒ T<sub>y</sub> = {=10*(M/2+m*d/L):0} N.", "Schritt 1, Drehmoment um O: vertikale Seilkomponente T<sub>y</sub>·L = M·g·L/2 + m·g·d ⇒ T<sub>y</sub> = {=10*(M/2+m*d/L):0} N."),
            w("2. adım: T<sub>y</sub> = T·sin 30° olduğundan T = T<sub>y</sub> / 0,5 = {=20*(M/2+m*d/L):0} N.", "Step 2: since T<sub>y</sub> = T·sin 30°, T = T<sub>y</sub> / 0.5 = {=20*(M/2+m*d/L):0} N.", "Schritt 2: wegen T<sub>y</sub> = T·sin 30° ist T = T<sub>y</sub> / 0,5 = {=20*(M/2+m*d/L):0} N.")]),
        },
      ],
    });
  }


    // ---------- Aile "manyetizma-iki-tel" (10 | manyetizma, zor): iki paralel dik telin bileşke alanı, B₀ birimiyle ----------
  // I akımlı telin d uzaklıktaki alanı B₀ (B ∝ I/r). n katı akım n·I, uzaklık oranı r/d: B = n·B₀·(d/r). Alan vektörleri tele dik, tel–nokta doğrusuna dik.
  { // blok kapsamı
    const { X } = QB.ORTAK;
    // iki tel sahnesi: o: {tel: [[x, y, dışarı(bool), etiket]…], P: [x, y], dim: [x1, x2, y, etiket], ek: [[x,y,metin]…]}
    const iki = (f, o) => {
      const s = f.svg(320, 150);
      o.tel.forEach((t) => s.add(f.dikTel(t[0], t[1], t[2]), f.text(t[0], t[1] - 22, t[3], { halo: true })));
      s.add(f.dot(o.P[0], o.P[1], 4), f.text(o.P[0] + 12, o.P[1] + 14, "P", { halo: true }));
      if (o.dim) s.add(f.dimH(o.dim[0], o.dim[1], o.dim[2], o.dim[3], false, true));
      (o.ek || []).forEach((e) => s.add(f.text(e[0], e[1], e[2], { a: e[3] || "middle", cls: "mut", halo: true })));
      if (o.dik) s.add(f.dashed(o.tel[0][0], o.tel[0][1], o.P[0], o.P[1]), f.dashed(o.tel[1][0], o.tel[1][1], o.P[0], o.P[1]));
      return s;
    };
    const taban = (f) => f.text(160, 146, f.t({ tr: "B₀: I akımlı telin d uzaklıktaki alanı", en: "B₀: field of current I at distance d", de: "B₀: Feld des Stroms I im Abstand d" }), { cls: "mut", halo: true });
    QB.add({
      id: "fiz10-manyetizma-iki-tel-oran", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
      celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
      aile: "manyetizma-iki-tel",
      unit: "B₀",
      scenarios: [
        { // k1 aynı yönlü akımlar, ortadaki nokta
          vars: { n1: { values: [2, 3, 4, 5] }, n2: { values: [1, 2, 3] } },
          where: "n1 != n2",
          answer: "abs(n1 - n2)", decimals: 0, unit: "B₀",
          distractors: ["n1 + n2", "n1 * n2", "abs(n1 - n2) / 2", "n1"],
          figure: (v, f) => iki(f, { tel: [[100, 84, true, v.n1 + "I"], [220, 84, true, v.n2 + "I"]], P: [160, 84], dim: [100, 220, 28, "2d"], ek: [] }).add(taban(f)),
          text: X((w) => w("I akımı taşıyan sonsuz uzun düz bir telin, kendisinden d uzaklıktaki noktada oluşturduğu manyetik alanın büyüklüğü B₀'dır. Sayfaya dik, birbirine paralel iki uzun telden biri {n1}·I, diğeri {n2}·I akımı taşımaktadır; akımların ikisi de sayfadan dışarı doğrudur. Teller arası uzaklık 2d olduğuna göre tellerin tam ortasındaki P noktasında bileşke manyetik alanın büyüklüğü kaç B₀ olur?",
            "The magnetic field of an infinitely long straight wire carrying current I has magnitude B₀ at a distance d from the wire. Two long parallel wires perpendicular to the page carry {n1}·I and {n2}·I, both currents pointing out of the page. The wires are 2d apart. What is the magnitude of the net magnetic field at the point P midway between them, in units of B₀?",
            "Das Magnetfeld eines unendlich langen geraden Drahtes mit Strom I hat im Abstand d vom Draht den Betrag B₀. Zwei lange parallele Drähte senkrecht zur Blattebene führen {n1}·I und {n2}·I, beide Ströme zeigen aus der Blattebene heraus. Die Drähte sind 2d voneinander entfernt. Wie groß ist der Betrag des Gesamtfeldes im Punkt P genau in der Mitte, in Einheiten von B₀?")),
          steps: X((w) => [
            w("Ortada her telin uzaklığı d; alan büyüklükleri B₁ = {n1}·B₀ ve B₂ = {n2}·B₀. Aynı yönlü akımların alanları P'de zıt yönlüdür.", "At the midpoint each wire is a distance d away: B₁ = {n1}·B₀ and B₂ = {n2}·B₀. Fields of parallel currents point in opposite directions at P.", "In der Mitte ist jeder Draht d entfernt: B₁ = {n1}·B₀ und B₂ = {n2}·B₀. Die Felder gleichgerichteter Ströme zeigen in P entgegengesetzt."),
            w("B = |B₁ − B₂| = |{n1} − {n2}|·B₀ = {=abs(n1-n2):0} B₀.", "B = |B₁ − B₂| = |{n1} − {n2}|·B₀ = {=abs(n1-n2):0} B₀.", "B = |B₁ − B₂| = |{n1} − {n2}|·B₀ = {=abs(n1-n2):0} B₀.")]),
        },
        { // k2 zıt yönlü akımlar, ortadaki nokta
          vars: { n1: { values: [2, 3, 4, 5] }, n2: { values: [1, 2, 3] } },
          answer: "n1 + n2", decimals: 0, unit: "B₀",
          distractors: ["abs(n1 - n2)", "n1 * n2", "(n1 + n2) / 2", "n1 + n2 + 1"],
          figure: (v, f) => iki(f, { tel: [[100, 84, true, v.n1 + "I"], [220, 84, false, v.n2 + "I"]], P: [160, 84], dim: [100, 220, 28, "2d"] }).add(taban(f)),
          text: X((w) => w("I akımı taşıyan sonsuz uzun düz bir telin, kendisinden d uzaklıktaki noktada oluşturduğu manyetik alanın büyüklüğü B₀'dır. Sayfaya dik iki paralel uzun telden birinde {n1}·I akımı sayfadan dışarı, ötekinde {n2}·I akımı sayfadan içeri doğrudur. Teller arası uzaklık 2d olduğuna göre tellerin tam ortasındaki P noktasında bileşke manyetik alanın büyüklüğü kaç B₀ olur?",
            "The magnetic field of a long straight wire carrying current I has magnitude B₀ at distance d. Two long parallel wires perpendicular to the page carry {n1}·I out of the page and {n2}·I into the page. The wires are 2d apart. What is the magnitude of the net magnetic field at the point P midway between them, in units of B₀?",
            "Das Magnetfeld eines langen geraden Drahtes mit Strom I hat im Abstand d den Betrag B₀. Zwei lange parallele Drähte senkrecht zur Blattebene führen {n1}·I aus der Ebene heraus und {n2}·I in die Ebene hinein. Die Drähte sind 2d voneinander entfernt. Wie groß ist das Gesamtfeld im Punkt P genau in der Mitte, in Einheiten von B₀?")),
          steps: X((w) => [
            w("Zıt yönlü akımların alanları, iki telin arasındaki noktada aynı yönlüdür; her telin uzaklığı d.", "Fields of opposite currents point the same way between the wires; each wire is a distance d away.", "Die Felder entgegengesetzter Ströme zeigen zwischen den Drähten in dieselbe Richtung; jeder Draht ist d entfernt."),
            w("B = B₁ + B₂ = ({n1} + {n2})·B₀ = {=n1+n2:0} B₀.", "B = B₁ + B₂ = ({n1} + {n2})·B₀ = {=n1+n2:0} B₀.", "B = B₁ + B₂ = ({n1} + {n2})·B₀ = {=n1+n2:0} B₀.")]),
        },
        { // k3 telin dışında nokta, zıt yönlü: uzaklıklar d ve 2d
          vars: { n1: { values: [2, 3, 4, 5] }, n2: { values: [2, 4, 6, 8] } },
          where: "2 * n1 != n2",
          answer: "abs(n1 - n2 / 2)", decimals: 1, unit: "B₀",
          distractors: ["n1 + n2 / 2", "abs(n1 - n2)", "abs(n1 - n2 / 4)", "abs(n1 - 2 * n2)"],
          figure: (v, f) => iki(f, { tel: [[150, 84, true, v.n1 + "I"], [250, 84, false, v.n2 + "I"]], P: [50, 84], dim: [50, 150, 120, "d"] }).add(f.dimH(150, 250, 120, "d", false, true)).add(taban(f)),
          text: X((w) => w("I akımlı sonsuz uzun düz telin d uzaklıktaki alanı B₀'dır. Sayfaya dik, paralel iki telden biri {n1}·I akımı sayfadan dışarı, diğeri {n2}·I akımı sayfadan içeri taşımaktadır. Teller arası uzaklık d'dir; P noktası, tellerin bulunduğu doğru üzerinde, {n1}·I akımlı telden d kadar dışarıdadır (diğer telden 2d uzaklıkta). P'deki bileşke alanın büyüklüğü kaç B₀'dır?",
            "The field of a long straight wire with current I is B₀ at distance d. Two parallel wires perpendicular to the page carry {n1}·I out of the page and {n2}·I into the page. The wires are d apart; the point P lies on the line through the wires, a distance d beyond the {n1}·I wire (so 2d from the other wire). What is the magnitude of the net field at P, in units of B₀?",
            "Das Feld eines langen geraden Drahtes mit Strom I ist im Abstand d gleich B₀. Zwei parallele Drähte senkrecht zur Blattebene führen {n1}·I aus der Ebene heraus und {n2}·I in die Ebene hinein. Die Drähte sind d voneinander entfernt; der Punkt P liegt auf der Verbindungsgeraden, d hinter dem {n1}·I-Draht (also 2d vom anderen Draht). Wie groß ist das Gesamtfeld in P in Einheiten von B₀?")),
          steps: X((w) => [
            w("P'de B₁ = {n1}·B₀ (uzaklık d) ve B₂ = {n2}·B₀/2 (uzaklık 2d). Zıt yönlü akımların alanları tellerin aynı tarafında zıt yönlüdür.", "At P, B₁ = {n1}·B₀ (distance d) and B₂ = {n2}·B₀/2 (distance 2d). Fields of opposite currents oppose each other on the same side of the wires.", "In P ist B₁ = {n1}·B₀ (Abstand d) und B₂ = {n2}·B₀/2 (Abstand 2d). Die Felder entgegengesetzter Ströme sind auf derselben Seite der Drähte entgegengesetzt."),
            w("B = |B₁ − B₂| = |{n1} − {n2}/2|·B₀ = {=abs(n1-n2/2):1} B₀.", "B = |B₁ − B₂| = |{n1} − {n2}/2|·B₀ = {=abs(n1-n2/2):1} B₀.", "B = |B₁ − B₂| = |{n1} − {n2}/2|·B₀ = {=abs(n1-n2/2):1} B₀.")]),
        },
        { // k4 dik üçgen: P her telden d uzaklıkta, alanlar birbirine dik
          vars: { s: { min: 1, max: 5 }, n1: "pick(s, 3, 6, 5, 8, 9)", n2: "pick(s, 4, 8, 12, 15, 12)" },
          answer: "sqrt(n1 * n1 + n2 * n2)", decimals: 0, unit: "B₀",
          distractors: ["n1 + n2", "abs(n1 - n2)", "sqrt(n1 * n1 + n2 * n2) / 2", "n1 * n2 / 2"],
          figure: (v, f) => iki(f, { tel: [[100, 62, true, v.n1 + "I"], [220, 62, true, v.n2 + "I"]], P: [160, 124], dik: true, ek: [[116, 100, "d", "middle"], [206, 100, "d", "middle"]] }).add(f.dimH(100, 220, 26, "√2·d", false, true)),
          text: X((w) => w("I akımlı sonsuz uzun düz telin d uzaklıktaki alanı B₀'dır. Sayfaya dik iki paralel telden biri {n1}·I, diğeri {n2}·I akımı taşıyor (ikisi de sayfadan dışarı). P noktası her iki telden de d uzaklıktadır ve tellerle P bir ikizkenar dik üçgenin köşeleridir (dik açı P'de). P'deki bileşke manyetik alanın büyüklüğü kaç B₀'dır?",
            "The field of a long straight wire with current I is B₀ at distance d. Two parallel wires perpendicular to the page carry {n1}·I and {n2}·I, both out of the page. The point P is a distance d from each wire, and the two wires and P form an isosceles right triangle (right angle at P). What is the magnitude of the net magnetic field at P, in units of B₀?",
            "Das Feld eines langen geraden Drahtes mit Strom I ist im Abstand d gleich B₀. Zwei parallele Drähte senkrecht zur Blattebene führen {n1}·I und {n2}·I, beide aus der Ebene heraus. Der Punkt P ist von jedem Draht d entfernt; die beiden Drähte und P bilden ein gleichschenkliges rechtwinkliges Dreieck (rechter Winkel bei P). Wie groß ist das Gesamtfeld in P in Einheiten von B₀?")),
          steps: X((w) => [
            w("B₁ = {n1}·B₀ ve B₂ = {n2}·B₀. Her alan, telden P'ye çizilen doğruya diktir; doğrular birbirine dik olduğundan alanlar da birbirine diktir.", "B₁ = {n1}·B₀ and B₂ = {n2}·B₀. Each field is perpendicular to the line from its wire to P; since these lines are perpendicular, the fields are too.", "B₁ = {n1}·B₀ und B₂ = {n2}·B₀. Jedes Feld steht senkrecht auf der Linie vom Draht zu P; da diese Linien senkrecht zueinander stehen, sind es auch die Felder."),
            w("B = √(B₁² + B₂²) = √({n1}² + {n2}²)·B₀ = {=sqrt(n1*n1+n2*n2):0} B₀.", "B = √(B₁² + B₂²) = √({n1}² + {n2}²)·B₀ = {=sqrt(n1*n1+n2*n2):0} B₀.", "B = √(B₁² + B₂²) = √({n1}² + {n2}²)·B₀ = {=sqrt(n1*n1+n2*n2):0} B₀.")]),
        },
        { // k5 ters: aynı yönlü akımlar, alanın sıfır olduğu nokta
          vars: { n1: { values: [1, 2, 3] }, n2: { values: [2, 4, 5] }, D: { values: [30, 40, 60, 90] } },
          where: "n1 != n2 and abs(D * n1 / (n1 + n2) - round(D * n1 / (n1 + n2))) < 0.000001",
          answer: "D * n1 / (n1 + n2)", decimals: 0, unit: "cm",
          distractors: ["D * n2 / (n1 + n2)", "D / 2", "D * n1 / n2", "D * sqrt(n1) / (sqrt(n1) + sqrt(n2))"],
          figure: (v, f) => iki(f, { tel: [[80, 84, true, v.n1 + "I"], [240, 84, true, v.n2 + "I"]], P: [160, 84], dim: [80, 240, 28, "D = " + v.D + " cm"], ek: [[120, 120, "x = ?", "middle"]] }).add(f.dimH(80, 160, 108, "", true, true)),
          text: X((w) => w("Sayfaya dik, aralarında {D} cm bulunan iki uzun paralel telden birinde {n1}·I, ötekinde {n2}·I akımı vardır; akımların ikisi de sayfadan dışarı doğrudur. İki tel arasında bileşke manyetik alanın sıfır olduğu P noktası, {n1}·I akımlı telden kaç cm uzaktadır?",
            "Two long parallel wires perpendicular to the page are {D} cm apart and carry {n1}·I and {n2}·I, both out of the page. How far from the {n1}·I wire, in cm, is the point P between the wires where the net magnetic field is zero?",
            "Zwei lange parallele Drähte senkrecht zur Blattebene sind {D} cm voneinander entfernt und führen {n1}·I und {n2}·I, beide aus der Ebene heraus. Wie weit vom {n1}·I-Draht entfernt, in cm, liegt der Punkt P zwischen den Drähten, an dem das Gesamtfeld null ist?")),
          steps: X((w) => [
            w("Arada alanlar zıt yönlüdür; B ∝ I/r: {n1}/x = {n2}/(D − x).", "Between the wires the fields oppose; B ∝ I/r: {n1}/x = {n2}/(D − x).", "Zwischen den Drähten sind die Felder entgegengesetzt; B ∝ I/r: {n1}/x = {n2}/(D − x)."),
            w("{n1}·(D − x) = {n2}·x ⇒ x = D·{n1} / ({n1} + {n2}) = {=D*n1/(n1+n2):0} cm.", "{n1}·(D − x) = {n2}·x ⇒ x = D·{n1} / ({n1} + {n2}) = {=D*n1/(n1+n2):0} cm.", "{n1}·(D − x) = {n2}·x ⇒ x = D·{n1} / ({n1} + {n2}) = {=D*n1/(n1+n2):0} cm.")]),
        },
      ],
    });
  }
})();
