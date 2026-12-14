// FİZİK · doğrusal hareket (11. sınıf, kolay) — aile-25 (#34): düzgün yavaşlayan hareket, serbest düşme süresi ve yüksekliği,
// ivme–zaman grafiğinden hız ve yol.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile25.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;

  // yol: araç simgesi, hız oku ve ivme oku (ivme hızın tersine)
  function yol(f, arac, satir1, satir2, olcu) {
    const s = f.svg(340, 170);
    s.add(arac === "boat" ? f.rect(10, 104, 320, 30, "liq") : f.ground(10, 330, 120), f.simgeBuyuk(arac, 70, 100, 1.5), f.arrow(104, 76, 164, 76, "acc", 8), f.text(168, 76, satir1, { a: "start", halo: true }),
      f.text(168, 50, satir2, { a: "start", halo: true }));
    if (!/^t /.test(satir2)) s.add(f.arrow(164, 50, 114, 50, "ln", 7));
    if (olcu) s.add(f.dimH(70, 300, 150, olcu, true, true), f.line(300, 112, 300, 128, "thick"));
    return s;
  }
  // dusme: yükseklikten bırakılan cisim
  function dusme(f, cisim, hYazi, ust) {
    const s = f.svg(320, 200);
    s.add(f.ground(10, 310, 180), f.circle(150, 40, 9, "obj"), f.dashed(150, 52, 150, 176),
      f.arrow(170, 60, 170, 110, "acc", 8), f.text(178, 86, "v₀ = 0", { a: "start", halo: true }), f.dimV(240, 40, 180, hYazi, false, true),
      f.text(164, 26, cisim, { a: "start", cls: "mut", halo: true }));
    if (ust) s.add(f.rect(40, 30, 60, 150, "ghost"), f.line(100, 30, 140, 30, "thick"), f.text(70, 20, ust, { cls: "mut", halo: true }));
    else s.add(f.text(20, 170, FC(f, "Ay yüzeyi", "Moon's surface", "Mondoberfläche"), { a: "start", cls: "mut", halo: true }));
    return s;
  }
  // ivme–zaman grafiği
  function atGrafik(f, o) {
    const s = f.svg(320, 200);
    s.add(f.graph({ x: 60, y: 30, w: 200, h: 130, xmax: o.xmax, ymax: o.ymax, ymin: o.ymin || 0, xticks: o.xticks, yticks: o.yticks,
      fx: (t) => f.n(t), fy: (v) => f.n(v), xLabel: "t (s)", yLabel: "a (m/s²)", pts: o.pts }));
    if (o.not) s.add(f.text(310, 22, o.not, { a: "end", cls: "b", halo: true }));
    return s;
  }

  // ---------- Aile "hareket-yavaslama" (11 | hareket | kolay): düzgün yavaşlayan hareketle durma ----------
  QB.add({
    id: "fiz11-hareket-yavaslama-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "hareket-yavaslama",
    unit: "m",
    scenarios: [
      { // k1 hız katlanınca fren mesafesi
        vars: { v1: { values: [10, 15, 20] }, n: { values: [2, 3] }, x1: { values: [8, 10, 12, 15] }, v2: "n * v1" },
        answer: "x1 * n * n",
        distractors: ["x1 * n", "x1 * n * n * n", "x1 + n", "2 * x1 * n"],
        figure: (v, f) => yol(f, "car", "v₀ = " + f.n(v.v2) + " m/s", FC(f, "aynı a", "same a", "gleiches a"), "x = ?"),
        text: X((w) => w("Bir otomobil {v1} m/s hızla giderken frene basıldığında {x1} m'de duruyor. Aynı otomobil aynı yolda {v2} m/s hızla giderken aynı büyüklükte sabit ivmeyle frenlenirse kaç m'de durur?",
          "A car moving at {v1} m/s stops within {x1} m when it brakes. If the same car moving at {v2} m/s on the same road brakes with the same constant deceleration, within how many metres does it stop?",
          "Ein Auto mit {v1} m/s kommt beim Bremsen nach {x1} m zum Stehen. In wie vielen Metern hält dasselbe Auto mit {v2} m/s, wenn es auf derselben Straße gleich stark bremst?")),
        steps: X((w) => [
          w("Durma mesafesi x = v₀²/(2a); a aynıysa x, hızın karesiyle orantılıdır.", "Stopping distance x = v₀²/(2a); with the same a, x grows with the square of the speed.", "Bremsweg x = v₀²/(2a); bei gleichem a wächst x mit dem Quadrat der Geschwindigkeit."),
          w("Hız {n} katına çıktı: x = {x1}·{n}² = {=x1*n*n} m.", "The speed is {n} times as large: x = {x1}·{n}² = {=x1*n*n} m.", "Die Geschwindigkeit ist {n}-mal so groß: x = {x1}·{n}² = {=x1*n*n} m.")]),
      },
      { // k2 durma süresi
        vars: { v0: { values: [6, 8, 10, 12] }, a: { values: [1, 2] } },
        answer: "v0 / a", unit: "s",
        distractors: ["v0 * a", "v0 / (2 * a)", "2 * v0 / a", "v0"],
        figure: (v, f) => yol(f, "bike", "v₀ = " + f.n(v.v0) + " m/s", "a = " + f.n(v.a) + " m/s²", null),
        text: X((w) => w("{v0} m/s hızla giden bir bisikletli pedal çevirmeyi bırakıp fren yapıyor ve sabit {a} m/s² ivmeyle yavaşlıyor. Bisiklet kaç s sonra durur?",
          "A cyclist riding at {v0} m/s stops pedalling and brakes, slowing down at a constant {a} m/s². After how many seconds does the bike stop?",
          "Eine Radfahrerin fährt mit {v0} m/s, hört auf zu treten und bremst mit konstant {a} m/s². Nach wie vielen Sekunden steht das Rad?")),
        steps: X((w) => [
          w("Hız her saniye {a} m/s azalır: v = v₀ − a·t.", "The speed drops by {a} m/s each second: v = v₀ − a·t.", "Die Geschwindigkeit sinkt pro Sekunde um {a} m/s: v = v₀ − a·t."),
          w("v = 0 için t = {v0} / {a} = {=v0/a} s.", "For v = 0: t = {v0} / {a} = {=v0/a} s.", "Für v = 0: t = {v0} / {a} = {=v0/a} s.")]),
      },
      { // k3 motoru kapatılan tekne: hız ve süre verilir
        vars: { v0: { values: [8, 10, 12] }, t: { values: [10, 20, 30] } },
        answer: "v0 * t / 2",
        distractors: ["v0 * t", "v0 * t / 4", "v0 / t", "2 * v0 * t"],
        figure: (v, f) => yol(f, "boat", "v₀ = " + f.n(v.v0) + " m/s", "t = " + f.n(v.t) + " s", "x = ?"),
        text: X((w) => w("Durgun bir gölde {v0} m/s hızla giden bir teknenin motoru kapatılıyor ve tekne düzgün yavaşlayarak {t} s'de duruyor. Tekne motor kapatıldıktan sonra durana kadar kaç m yol alır?",
          "A boat moving at {v0} m/s on a calm lake switches off its engine and slows down uniformly, stopping in {t} s. How far does it travel after the engine is switched off, in m?",
          "Ein Boot fährt mit {v0} m/s auf einem ruhigen See; der Motor wird abgestellt und es wird gleichmäßig langsamer, bis es nach {t} s steht. Welchen Weg legt es danach zurück, in m?")),
        steps: X((w) => [
          w("Düzgün yavaşlamada ortalama hız (ilk + son)/2 = ({v0} + 0)/2 = {=v0/2} m/s.", "With uniform deceleration the average speed is (initial + final)/2 = ({v0} + 0)/2 = {=v0/2} m/s.", "Bei gleichmäßigem Bremsen ist die Durchschnittsgeschwindigkeit ({v0} + 0)/2 = {=v0/2} m/s."),
          w("x = {=v0/2}·{t} = {=v0*t/2} m.", "x = {=v0/2}·{t} = {=v0*t/2} m.", "x = {=v0/2}·{t} = {=v0*t/2} m.")]),
      },
      { // k4 trenin yavaşlama ivmesi
        vars: { v0: { values: [20, 30, 40] }, x: { values: [100, 200, 400] } },
        where: [E2("v0 * v0 / (2 * x)")],
        answer: "v0 * v0 / (2 * x)", unit: "m/s²", decimals: 2,
        distractors: ["v0 * v0 / x", "v0 / x", "2 * v0 / x", "v0 * v0 / (4 * x)"],
        figure: (v, f) => yol(f, "train", "v₀ = " + f.n(v.v0) + " m/s", "a = ?", "x = " + f.n(v.x) + " m"),
        text: X((w) => w("{v0} m/s hızla giden bir tren, istasyona yaklaşırken düzgün yavaşlayarak {x} m'de duruyor. Trenin yavaşlama ivmesinin büyüklüğü kaç m/s²'dir?",
          "A train moving at {v0} m/s slows down uniformly as it approaches a station and stops within {x} m. What is the magnitude of its deceleration, in m/s²?",
          "Ein Zug mit {v0} m/s bremst vor dem Bahnhof gleichmäßig und hält nach {x} m. Wie groß ist der Betrag seiner Verzögerung, in m/s²?")),
        steps: X((w) => [
          w("0 = v₀² − 2·a·x ⇒ a = v₀² / (2x).", "0 = v₀² − 2·a·x ⇒ a = v₀² / (2x).", "0 = v₀² − 2·a·x ⇒ a = v₀² / (2x)."),
          w("a = {=v0*v0} / {=2*x} = {=v0*v0/(2*x):2} m/s².", "a = {=v0*v0} / {=2*x} = {=v0*v0/(2*x):2} m/s².", "a = {=v0*v0} / {=2*x} = {=v0*v0/(2*x):2} m/s².")]),
      },
      { // k5 bir süre fren yaptıktan sonraki hız
        vars: { i: { values: [1, 2, 3, 4] }, v0: "pick(i, 20, 30, 25, 15)", a: "pick(i, 2, 3, 2, 1.5)", d: "pick(i, 64, 96, 84, 48)" },
        answer: "sqrt(v0 * v0 - 2 * a * d)", unit: "m/s",
        distractors: ["v0 - a * d / 10", "v0 / 2", "sqrt(v0 * v0 - a * d)", "v0 - 2 * a"],
        figure: (v, f) => yol(f, "car", "v₀ = " + f.n(v.v0) + " m/s", "a = " + f.n(v.a) + " m/s²", f.n(v.d) + " m"),
        text: X((w) => w("{v0} m/s hızla giden bir otomobil, yolda bir engel görünce sabit {a} m/s² ivmeyle yavaşlamaya başlıyor. Otomobil {d} m yol aldığında hızı kaç m/s olur?",
          "A car moving at {v0} m/s sees an obstacle and starts slowing down at a constant {a} m/s². What is its speed after it has travelled {d} m, in m/s?",
          "Ein Auto mit {v0} m/s sieht ein Hindernis und bremst mit konstant {a} m/s². Wie groß ist seine Geschwindigkeit nach {d} m, in m/s?")),
        steps: X((w) => [
          w("Zamansız hız denklemi: v² = v₀² − 2·a·x = {=v0*v0} − {=2*a*d} = {=v0*v0-2*a*d}.", "Timeless equation: v² = v₀² − 2·a·x = {=v0*v0} − {=2*a*d} = {=v0*v0-2*a*d}.", "Zeitfreie Gleichung: v² = v₀² − 2·a·x = {=v0*v0} − {=2*a*d} = {=v0*v0-2*a*d}."),
          w("v = √{=v0*v0-2*a*d} = {=sqrt(v0*v0-2*a*d)} m/s.", "v = √{=v0*v0-2*a*d} = {=sqrt(v0*v0-2*a*d)} m/s.", "v = √{=v0*v0-2*a*d} = {=sqrt(v0*v0-2*a*d)} m/s.")]),
      },
    ],
  });

  // ---------- Aile "hareket-serbest-dusme-sure" (11 | hareket | kolay): serbest düşmede süre, yükseklik, çarpma hızı ----------
  QB.add({
    id: "fiz11-hareket-serbest-dusme-sure-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "hareket-serbest-dusme-sure",
    unit: "s",
    scenarios: [
      { // k1 çarpma hızından bırakılma yüksekliği
        vars: { v: { values: [10, 20, 30, 40] } },
        answer: "v * v / 20", unit: "m",
        distractors: ["v * v / 10", "v / 2", "v * v / 40", "2 * v"],
        figure: (v, f) => dusme(f, FC(f, "top", "ball", "Ball"), "h = ?", FC(f, "çatı", "roof", "Dach")),
        text: X((w) => w("Bir çatının kenarından serbest bırakılan top yere {v} m/s hızla çarpıyor. Top yerden kaç m yükseklikten bırakılmıştır? (Hava direnci önemsiz, g = 10 m/s²)",
          "A ball released from the edge of a roof hits the ground at {v} m/s. From what height above the ground was it released, in m? (Ignore air resistance, g = 10 m/s²)",
          "Ein Ball wird an einer Dachkante losgelassen und trifft mit {v} m/s auf dem Boden auf. Aus welcher Höhe wurde er losgelassen, in m? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("v² = 2·g·h ⇒ h = v²/(2g).", "v² = 2·g·h ⇒ h = v²/(2g).", "v² = 2·g·h ⇒ h = v²/(2g)."),
          w("h = {=v*v} / 20 = {=v*v/20} m.", "h = {=v*v} / 20 = {=v*v/20} m.", "h = {=v*v} / 20 = {=v*v/20} m.")]),
      },
      { // k2 kuyunun derinliği
        vars: { t: { values: [1, 2, 3] } },
        answer: "5 * t * t", unit: "m",
        distractors: ["10 * t * t", "10 * t", "5 * t", "20 * t"],
        figure: (v, f) => {
          const s = f.svg(300, 200);
          s.add(f.ground(10, 290, 40), f.rect(110, 40, 80, 150, "ghost"), f.rect(112, 170, 76, 18, "liq"), f.circle(150, 52, 7, "obj"), f.dashed(150, 62, 150, 168),
            f.dimV(220, 52, 170, "h = ?", false, true), f.text(40, 26, "t = " + f.n(v.t) + " s", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir kuyunun ağzından serbest bırakılan taş {t} s sonra kuyunun dibindeki suya çarpıyor. Taşın düştüğü yükseklik kaç m'dir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A stone released from the mouth of a well hits the water at the bottom after {t} s. From what height does it fall, in m? (Ignore air resistance, g = 10 m/s²)",
          "Ein Stein, der an der Brunnenöffnung losgelassen wird, trifft nach {t} s auf das Wasser am Grund. Aus welcher Höhe fällt er, in m? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("h = ½·g·t² = ½·10·{t}².", "h = ½·g·t² = ½·10·{t}².", "h = ½·g·t² = ½·10·{t}²."),
          w("h = 5·{=t*t} = {=5*t*t} m.", "h = 5·{=t*t} = {=5*t*t} m.", "h = 5·{=t*t} = {=5*t*t} m.")]),
      },
      { // k3 yere çarpma hızı
        vars: { h: { values: [5, 20, 45, 80] } },
        answer: "sqrt(20 * h)", unit: "m/s",
        distractors: ["10 * h", "sqrt(10 * h)", "h / 2", "2 * sqrt(20 * h)"],
        figure: (v, f) => dusme(f, FC(f, "çekiç", "hammer", "Hammer"), "h = " + f.n(v.h) + " m", FC(f, "iskele", "scaffold", "Gerüst")),
        text: X((w) => w("Bir inşaatta, yerden {h} m yüksekteki iskelede çalışan ustanın elinden bir çekiç kayıp serbestçe düşüyor. Çekiç zemine kaç m/s süratle çarpar? (Hava direnci önemsiz, g = 10 m/s²)",
          "On a building site, a hammer slips from the hand of a worker on scaffolding {h} m above the ground and falls freely. At what speed does the hammer hit the ground, in m/s? (Ignore air resistance, g = 10 m/s²)",
          "Auf einer Baustelle rutscht einem Arbeiter auf einem Gerüst {h} m über dem Boden ein Hammer aus der Hand und fällt frei. Mit welcher Geschwindigkeit trifft der Hammer auf den Boden, in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("v² = 2·g·h = 2·10·{h} = {=20*h}.", "v² = 2·g·h = 2·10·{h} = {=20*h}.", "v² = 2·g·h = 2·10·{h} = {=20*h}."),
          w("v = √{=20*h} = {=sqrt(20*h)} m/s.", "v = √{=20*h} = {=sqrt(20*h)} m/s.", "v = √{=20*h} = {=sqrt(20*h)} m/s.")]),
      },
      { // k4 düşüş boyunca ortalama sürat
        vars: { n: { values: [2, 3, 4, 5] }, h: "5 * n * n" },
        answer: "5 * n", unit: "m/s",
        distractors: ["10 * n", "h / 10", "n * n", "20 * n"],
        figure: (v, f) => dusme(f, FC(f, "anahtar", "key", "Schlüssel"), "h = " + f.n(v.h) + " m", FC(f, "vinç", "crane", "Kran")),
        text: X((w) => w("Bir vinç operatörünün elinden kayan anahtarlık {h} m aşağıdaki zemine düşüyor. Düşüş boyunca anahtarlığın ortalama sürati kaç m/s'dir? (Hava direnci önemsiz, g = 10 m/s²)",
          "A crane operator drops a keyring, which falls {h} m to the ground. What is its average speed during the fall, in m/s? (Ignore air resistance, g = 10 m/s²)",
          "Einem Kranführer rutscht ein Schlüsselbund aus der Hand und fällt {h} m tief zu Boden. Wie groß ist seine Durchschnittsgeschwindigkeit beim Fallen, in m/s? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Düşme süresi: 5t² = {h} ⇒ t = {n} s.", "Fall time: 5t² = {h} ⇒ t = {n} s.", "Fallzeit: 5t² = {h} ⇒ t = {n} s."),
          w("Ortalama sürat = {h} / {n} = {=5*n} m/s.", "Average speed = {h} / {n} = {=5*n} m/s.", "Durchschnitt = {h} / {n} = {=5*n} m/s.")]),
      },
      { // k5 Ay'da serbest düşme süresi
        vars: { t: { values: [2, 3, 5] }, h: "0.8 * t * t" },
        answer: "t",
        distractors: ["t / 2", "2 * t", "sqrt(h / 5)", "t + 1"],
        figure: (v, f) => dusme(f, FC(f, "çekiç", "hammer", "Hammer"), "h = " + f.n(v.h) + " m", ""),
        text: X((w) => w("Ay'da bir astronot elindeki çekici yüzeyden {h} m yükseklikten serbest bırakıyor. Çekiç kaç s sonra Ay yüzeyine çarpar? (Ay'da g = 1,6 m/s²; hava yoktur.)",
          "On the Moon an astronaut releases a hammer {h} m above the surface. After how many seconds does it hit the surface? (On the Moon g = 1.6 m/s²; there is no air.)",
          "Auf dem Mond lässt eine Astronautin einen Hammer {h} m über der Oberfläche los. Nach wie vielen Sekunden trifft er auf? (Auf dem Mond g = 1,6 m/s²; keine Luft.)")),
        steps: X((w) => [
          w("h = ½·g·t² = 0,8·t².", "h = ½·g·t² = 0.8·t².", "h = ½·g·t² = 0,8·t²."),
          w("t² = {h} / 0,8 = {=t*t} ⇒ t = {t} s.", "t² = {h} / 0.8 = {=t*t} ⇒ t = {t} s.", "t² = {h} / 0,8 = {=t*t} ⇒ t = {t} s.")]),
      },
    ],
  });

  // ---------- Aile "hareket-at-grafik" (11 | hareket | kolay): ivme–zaman grafiğinden hız, yol ve süre ----------
  QB.add({
    id: "fiz11-hareket-at-grafik-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "hareket-at-grafik",
    unit: "m/s",
    scenarios: [
      { // k1 durgun başlayıp sabit ivme
        vars: { a: { values: [2, 3, 4] }, t: { values: [4, 5, 6] } },
        answer: "a * t",
        distractors: ["a * t / 2", "a + t", "a * t * t / 2", "2 * a * t"],
        figure: (v, f) => atGrafik(f, { xmax: 8, ymax: 5, xticks: [v.t], yticks: [v.a], pts: [[0, v.a], [v.t, v.a]], not: "v₀ = 0 → v = ?" }),
        text: X((w) => w("Durgun hâldeyken harekete geçen bir yarış arabasının ivme–zaman grafiği şekildeki gibidir. Arabanın {t}. saniyenin sonundaki hızı kaç m/s'dir?",
          "A racing car starts from rest; its acceleration–time graph is shown. What is its speed at the end of second {t}, in m/s?",
          "Ein Rennwagen startet aus der Ruhe; sein Beschleunigungs-Zeit-Diagramm ist abgebildet. Wie groß ist seine Geschwindigkeit am Ende der {t}. Sekunde, in m/s?")),
        steps: X((w) => [
          w("a–t grafiğinin altındaki alan hız değişimini verir: Δv = {a}·{t} = {=a*t} m/s.", "The area under an a–t graph is the change in velocity: Δv = {a}·{t} = {=a*t} m/s.", "Die Fläche unter dem a-t-Diagramm ist die Geschwindigkeitsänderung: Δv = {a}·{t} = {=a*t} m/s."),
          w("İlk hız sıfır olduğundan v = {=a*t} m/s.", "The initial speed is zero, so v = {=a*t} m/s.", "Die Anfangsgeschwindigkeit ist null, also v = {=a*t} m/s.")]),
      },
      { // k2 iki evreli ivme
        vars: { a1: { values: [2, 4] }, t1: { values: [2, 3] }, a2: { values: [1, 3] }, t2: { values: [2, 3] } },
        answer: "a1 * t1 + a2 * t2",
        distractors: ["a1 * t1", "(a1 + a2) * (t1 + t2)", "a1 * t1 - a2 * t2", "a2 * t2"],
        figure: (v, f) => atGrafik(f, { xmax: 7, ymax: 5, xticks: [v.t1, v.t1 + v.t2], yticks: [v.a1, v.a2], pts: [[0, v.a1], [v.t1, v.a1], [v.t1, v.a2], [v.t1 + v.t2, v.a2]] }),
        text: X((w) => w("İskeleden durgun hâlden harekete geçen bir sürat teknesinin ivme–zaman grafiği şekildeki gibidir. Teknenin {=t1+t2}. saniyenin sonundaki hızı kaç m/s'dir?",
          "A speedboat starts from rest at a pier; its acceleration–time graph is shown. What is its speed at the end of second {=t1+t2}, in m/s?",
          "Ein Schnellboot startet am Steg aus der Ruhe; sein Beschleunigungs-Zeit-Diagramm ist abgebildet. Wie groß ist seine Geschwindigkeit am Ende der {=t1+t2}. Sekunde, in m/s?")),
        steps: X((w) => [
          w("Alanlar toplanır: {a1}·{t1} = {=a1*t1} m/s ve {a2}·{t2} = {=a2*t2} m/s.", "Add the areas: {a1}·{t1} = {=a1*t1} m/s and {a2}·{t2} = {=a2*t2} m/s.", "Flächen addieren: {a1}·{t1} = {=a1*t1} m/s und {a2}·{t2} = {=a2*t2} m/s."),
          w("v = {=a1*t1} + {=a2*t2} = {=a1*t1+a2*t2} m/s.", "v = {=a1*t1} + {=a2*t2} = {=a1*t1+a2*t2} m/s.", "v = {=a1*t1} + {=a2*t2} = {=a1*t1+a2*t2} m/s.")]),
      },
      { // k3 negatif ivme, ilk hız verili
        vars: { v0: { values: [20, 24, 30] }, a: { values: [2, 3] }, t: { values: [4, 5] } },
        answer: "v0 - a * t",
        distractors: ["v0 + a * t", "a * t", "v0 - a * t / 2", "v0"],
        figure: (v, f) => atGrafik(f, { xmax: 7, ymax: 1, ymin: -4, xticks: [v.t], yticks: [-v.a], pts: [[0, -v.a], [v.t, -v.a]], not: "v₀ = " + f.n(v.v0) + " m/s" }),
        text: X((w) => w("{v0} m/s hızla giden bir motosikletin, sürücü gazı bıraktıktan sonraki ivme–zaman grafiği şekildeki gibidir. Motosikletin {t}. saniyenin sonundaki hızı kaç m/s'dir?",
          "A motorbike moving at {v0} m/s; after the rider releases the throttle its acceleration–time graph is as shown. What is its speed at the end of second {t}, in m/s?",
          "Ein Motorrad fährt mit {v0} m/s; nachdem das Gas weggenommen wird, gilt das abgebildete Beschleunigungs-Zeit-Diagramm. Wie groß ist seine Geschwindigkeit am Ende der {t}. Sekunde, in m/s?")),
        steps: X((w) => [
          w("Alan eksenin altında: Δv = −{a}·{t} = −{=a*t} m/s.", "The area lies below the axis: Δv = −{a}·{t} = −{=a*t} m/s.", "Die Fläche liegt unter der Achse: Δv = −{a}·{t} = −{=a*t} m/s."),
          w("v = {v0} − {=a*t} = {=v0-a*t} m/s.", "v = {v0} − {=a*t} = {=v0-a*t} m/s.", "v = {v0} − {=a*t} = {=v0-a*t} m/s.")]),
      },
      { // k4 grafikten alınan yol
        vars: { a: { values: [2, 4] }, t: { values: [3, 4, 5] } },
        answer: "a * t * t / 2", unit: "m",
        distractors: ["a * t * t", "a * t", "a * t / 2", "a * t * t / 4"],
        figure: (v, f) => atGrafik(f, { xmax: 7, ymax: 5, xticks: [v.t], yticks: [v.a], pts: [[0, v.a], [v.t, v.a]], not: "v₀ = 0 → x = ?" }),
        text: X((w) => w("Durgun hâlden harekete geçen bir kızağın ivme–zaman grafiği şekildeki gibidir. Kızak ilk {t} s'de kaç m yol alır?",
          "A sled starts from rest; its acceleration–time graph is shown. How far does it travel in the first {t} s, in m?",
          "Ein Schlitten startet aus der Ruhe; sein Beschleunigungs-Zeit-Diagramm ist abgebildet. Welchen Weg legt er in den ersten {t} s zurück, in m?")),
        steps: X((w) => [
          w("{t}. saniyede hız {a}·{t} = {=a*t} m/s olur; hız düzgün arttığından ortalama hız {=a*t/2} m/s'dir.", "At {t} s the speed is {a}·{t} = {=a*t} m/s; it grows uniformly, so the average is {=a*t/2} m/s.", "Bei {t} s ist v = {a}·{t} = {=a*t} m/s; gleichmäßig wachsend, also Mittel {=a*t/2} m/s."),
          w("x = {=a*t/2}·{t} = {=a*t*t/2} m.", "x = {=a*t/2}·{t} = {=a*t*t/2} m.", "x = {=a*t/2}·{t} = {=a*t*t/2} m.")]),
      },
      { // k5 belirli hıza ulaşma süresi
        vars: { a: { values: [2, 4, 5] }, V: { values: [20, 40] } },
        answer: "V / a", unit: "s",
        distractors: ["V * a", "2 * V / a", "V / (2 * a)", "V - a"],
        figure: (v, f) => atGrafik(f, { xmax: 24, ymax: 6, xticks: [20], yticks: [v.a], pts: [[0, v.a], [20, v.a]], not: "v = " + f.n(v.V) + " m/s → t = ?" }),
        text: X((w) => w("Durgun hâlden harekete geçen bir yarış motosikletinin ivme–zaman grafiği şekildeki gibidir. Motosiklet kaç s sonra {V} m/s hıza ulaşır?",
          "A racing motorbike starts from rest; its acceleration–time graph is shown. After how many seconds does it reach a speed of {V} m/s?",
          "Ein Rennmotorrad startet aus der Ruhe; sein Beschleunigungs-Zeit-Diagramm ist abgebildet. Nach wie vielen Sekunden erreicht er {V} m/s?")),
        steps: X((w) => [
          w("Hız her saniye {a} m/s artar: v = {a}·t.", "The speed grows by {a} m/s each second: v = {a}·t.", "Die Geschwindigkeit wächst pro Sekunde um {a} m/s: v = {a}·t."),
          w("{a}·t = {V} ⇒ t = {=V/a} s.", "{a}·t = {V} ⇒ t = {=V/a} s.", "{a}·t = {V} ⇒ t = {=V/a} s.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
