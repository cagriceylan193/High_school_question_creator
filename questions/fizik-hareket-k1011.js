// FİZİK · Serbest düşme ve düşey atış (11. sınıf, Maarif FİZ.11.1.1–11.1.2, 11.1.8) — k1011 (10–11. sınıf eksik hücreler):
// düşey hareketin hız–zaman grafiği (alan ve eğim), cetvel yakalama ile tepki süresi, limit hız, düşey aşağı atış,
// stroboskop fotoğrafında eşit zaman aralıkları ve gök cisimlerinde düşme süresi oranı.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k1011.js) yeniden hesaplar. Yukarı yön + alınır; g = 10 m/s².
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;

  // Düşey hareketin hız–zaman grafiği. o: {pts [[t, v]], tmax, vmin, vmax, xt, yt, ad {değer: yazı}, not}
  const vtFig = (f, o) => {
    const s = f.svg(340, 220), ad = o.ad || {};
    s.add(f.graph({ x: 74, y: 34, w: 196, h: 140, xmax: o.tmax, ymin: o.vmin || 0, ymax: o.vmax, xticks: o.xt, yticks: o.yt,
      fx: (t) => (ad["t" + t] !== undefined ? ad["t" + t] : f.n(t)), fy: (v) => (ad["v" + v] !== undefined ? ad["v" + v] : f.n(v)),
      xLabel: "t (s)", yLabel: "v (m/s)", pts: o.pts }));
    if (o.not) s.add(f.text(334, 16, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  const yukari = (f) => FC(f, "yukarı yön +", "upward +", "aufwärts +");

  // ---------- Aile "k1011-dusey-vt" (11 | hareket | kolay): grafiğin altındaki alan ----------
  QB.add({
    id: "fiz11-hareket-vt-alan-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "k1011-dusey-vt", outcome: "FİZ.11.1.1", celdiriciIsaret: true,
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 köprüden serbest bırakılan taş
        vars: { T: { values: [2, 3, 4] }, V: "10 * T" },
        answer: "V * T / 2",
        distractors: ["V * T", "V / T", "V * T / 4", "2 * V * T"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.T, v.V]], tmax: v.T * 1.3, vmax: v.V * 1.2, xt: [v.T], yt: [v.V], not: FC(f, "taş (aşağı yön +)", "stone (downward +)", "Stein (abwärts +)") }),
        text: X((w) => w("Bir köprünün korkuluğundan serbest bırakılan bir taşın, suya çarpana kadarki hız–zaman grafiği şekildeki gibidir (aşağı yön + alınmıştır). Köprünün korkuluğu su yüzeyinden kaç m yüksektedir?",
          "The velocity–time graph of a stone released from rest from a bridge railing until it hits the water is shown (downward is taken as +). How many metres above the water surface is the railing?",
          "Das Geschwindigkeit-Zeit-Diagramm eines Steins, der vom Geländer einer Brücke losgelassen wird, bis er ins Wasser fällt, ist abgebildet (abwärts positiv). Wie viele Meter liegt das Geländer über der Wasseroberfläche?")),
        steps: X((w) => [
          w("Hız–zaman grafiğinin altındaki alan, yer değiştirmeyi verir.", "The area under a velocity–time graph gives the displacement.", "Die Fläche unter dem Geschwindigkeit-Zeit-Diagramm ist die Verschiebung."),
          w("Alan bir üçgendir: h = ½·{V}·{T} = {=V*T/2:1} m.", "The area is a triangle: h = ½·{V}·{T} = {=V*T/2:1} m.", "Die Fläche ist ein Dreieck: h = ½·{V}·{T} = {=V*T/2:1} m.")]),
      },
      { // k2 çatıdan düşey aşağı atılan anahtarlık
        vars: { v0: { values: [4, 5, 6] }, T: { values: [1, 1.5, 2] }, V: "v0 + 10 * T" },
        answer: "(v0 + V) * T / 2", decimals: 2,
        distractors: ["V * T / 2", "(V - v0) * T / 2", "V * T", "v0 * T"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.v0], [v.T, v.V]], tmax: v.T * 1.3, vmax: v.V * 1.2, xt: [v.T], yt: [v.v0, v.V], not: FC(f, "anahtarlık (aşağı yön +)", "key ring (downward +)", "Schlüsselbund (abwärts +)") }),
        text: X((w) => w("Bir apartmanın çatısındaki kişi, anahtarlığı aşağıdaki arkadaşına düşey aşağı doğru atıyor. Anahtarlığın, atıldığı andan yere ulaşana kadarki hız–zaman grafiği şekilde verilmiştir (aşağı yön +). Anahtarlık atıldığı noktadan kaç m aşağı inmiştir?",
          "A person on the roof of a block of flats throws a key ring straight down to a friend below. The velocity–time graph of the key ring from the moment it is thrown until it reaches the ground is shown (downward +). How many metres has the key ring descended from the point where it was thrown?",
          "Eine Person auf dem Dach eines Wohnhauses wirft einem Freund unten einen Schlüsselbund senkrecht nach unten zu. Das Geschwindigkeit-Zeit-Diagramm des Schlüsselbunds vom Wurf bis zum Boden ist abgebildet (abwärts positiv). Wie viele Meter ist der Schlüsselbund vom Abwurfpunkt aus gefallen?")),
        steps: X((w) => [
          w("Grafiğin altındaki alan bir yamuktur; yer değiştirmeyi verir.", "The area under the graph is a trapezium; it gives the displacement.", "Die Fläche unter dem Diagramm ist ein Trapez; sie ist die Verschiebung."),
          w("h = ({v0} + {V})·{T}/2 = {=(v0+V)*T/2:1} m.", "h = ({v0} + {V})·{T}/2 = {=(v0+V)*T/2:1} m.", "h = ({v0} + {V})·{T}/2 = {=(v0+V)*T/2:1} m.")]),
      },
      { // k3 fıskiyeden yukarı çıkan su damlası (yalnız çıkış)
        vars: { v0: { values: [6, 8, 10, 12] }, T: "v0 / 10" },
        answer: "v0 * T / 2",
        distractors: ["v0 * T", "v0 / T", "v0 * T / 4", "v0 * v0 / 10"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.v0], [v.T, 0]], tmax: v.T * 1.3, vmax: v.v0 * 1.2, xt: [v.T], yt: [v.v0], not: yukari(f) }),
        text: X((w) => w("Bir süs havuzundaki fıskiyenin ağzından düşey yukarı fışkıran bir su damlasının, ağızdan çıktığı andan en yüksek noktaya varana kadarki hız–zaman grafiği şekilde verilmiştir. Damla, fıskiyenin ağzından en çok kaç m yukarı çıkar? (Hava direnci önemsiz)",
          "The velocity–time graph of a water drop spurting straight up from a fountain nozzle, from the moment it leaves the nozzle until it reaches its highest point, is shown. What is the greatest height, in m, that the drop reaches above the nozzle? (Air resistance negligible)",
          "Das Geschwindigkeit-Zeit-Diagramm eines Wassertropfens, der aus einer Springbrunnendüse senkrecht nach oben spritzt, vom Austritt bis zum höchsten Punkt, ist abgebildet. Wie viele Meter steigt der Tropfen höchstens über die Düse? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Çıkış süresince hız {v0} m/s'den 0'a doğrusal azalır; alan bir üçgendir.", "While rising, the velocity drops linearly from {v0} m/s to 0; the area is a triangle.", "Beim Steigen fällt die Geschwindigkeit linear von {v0} m/s auf 0; die Fläche ist ein Dreieck."),
          w("h = ½·{v0}·{T} = {=v0*T/2:1} m.", "h = ½·{v0}·{T} = {=v0*T/2:1} m.", "h = ½·{v0}·{T} = {=v0*T/2:1} m.")]),
      },
      { // k4 limit hızla inen paraşütçü (sabit hız)
        vars: { u: { values: [5, 6, 8] }, t1: { values: [10, 20] }, t2: { values: [30, 40, 50] } },
        where: ["t2 > t1 + 5"],
        answer: "u * (t2 - t1)",
        distractors: ["u * t2", "u * (t2 - t1) / 2", "u * t1", "u * (t2 + t1)"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.u], [v.t2 * 1.1, v.u]], tmax: v.t2 * 1.2, vmax: v.u * 1.5, xt: [v.t1, v.t2], yt: [v.u], not: FC(f, "paraşütçü (aşağı yön +)", "parachutist (downward +)", "Fallschirmspringer (abwärts +)") }),
        text: X((w) => w("Paraşütü açılmış bir paraşütçü, hava direnci ağırlığını dengelediği için sabit (limit) hızla iniyor; hız–zaman grafiği şekildeki gibidir (aşağı yön +). Paraşütçü t = {t1} s ile t = {t2} s arasında kaç m alçalır?",
          "A parachutist with an open parachute descends at a constant (terminal) speed because air resistance balances the weight; the velocity–time graph is shown (downward +). How many metres does the parachutist descend between t = {t1} s and t = {t2} s?",
          "Ein Fallschirmspringer mit geöffnetem Schirm sinkt mit konstanter (Grenz-)Geschwindigkeit, weil der Luftwiderstand das Gewicht ausgleicht; das Geschwindigkeit-Zeit-Diagramm ist abgebildet (abwärts positiv). Wie viele Meter sinkt er zwischen t = {t1} s und t = {t2} s?")),
        steps: X((w) => [
          w("Hız sabit olduğundan alan bir dikdörtgendir.", "The velocity is constant, so the area is a rectangle.", "Die Geschwindigkeit ist konstant, die Fläche ist also ein Rechteck."),
          w("h = {u}·({t2} − {t1}) = {=u*(t2-t1):0} m.", "h = {u}·({t2} − {t1}) = {=u*(t2-t1):0} m.", "h = {u}·({t2} − {t1}) = {=u*(t2-t1):0} m.")]),
      },
      { // k5 Ay'da serbest bırakılan çekiç
        vars: { T: { values: [2.5, 5, 7.5] }, V: "1.6 * T" },
        answer: "V * T / 2",
        distractors: ["V * T", "V / T", "V * T / 4", "10 * T * T / 2"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.T, v.V]], tmax: v.T * 1.3, vmax: v.V * 1.2, xt: [v.T], yt: [v.V], not: FC(f, "Ay'da çekiç (aşağı yön +)", "hammer on the Moon (downward +)", "Hammer auf dem Mond (abwärts +)") }),
        text: X((w) => w("Ay yüzeyinde bir astronot, elindeki çekici serbest bırakıyor. Çekicin yüzeye çarpana kadarki hız–zaman grafiği şekilde verilmiştir (aşağı yön +). Çekiç yüzeyden kaç m yükseklikten bırakılmıştır? (Ay'da hava yoktur.)",
          "On the surface of the Moon an astronaut lets go of a hammer. The velocity–time graph of the hammer until it hits the surface is shown (downward +). From what height, in m, above the surface was the hammer released? (The Moon has no air.)",
          "Auf der Mondoberfläche lässt ein Astronaut einen Hammer los. Das Geschwindigkeit-Zeit-Diagramm des Hammers bis zum Aufprall ist abgebildet (abwärts positiv). Aus welcher Höhe in m über der Oberfläche wurde er losgelassen? (Der Mond hat keine Luft.)")),
        steps: X((w) => [
          w("Yer değiştirme, grafiğin altındaki üçgenin alanıdır (g'yi bilmek gerekmez).", "The displacement is the area of the triangle under the graph (g need not be known).", "Die Verschiebung ist die Dreiecksfläche unter dem Diagramm (g muss nicht bekannt sein)."),
          w("h = ½·{V}·{T} = {=V*T/2:1} m.", "h = ½·{V}·{T} = {=V*T/2:1} m.", "h = ½·{V}·{T} = {=V*T/2:1} m.")]),
      },
    ],
  });
  // ---------- Aile "k1011-dusey-vt" (11 | hareket | orta): alandan grafikteki eksik değer ----------
  QB.add({
    id: "fiz11-hareket-vt-eksik-deger-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
    aile: "k1011-dusey-vt", outcome: "FİZ.11.1.2", celdiriciIsaret: true,
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 kuyuya bırakılan taş: çarpma hızı
        vars: { T: { values: [1.5, 2, 2.5, 3] }, h: "5 * T * T" },
        answer: "2 * h / T",
        distractors: ["h / T", "h / (2 * T)", "4 * h / T", "2 * h / (T * T)"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.T, 2 * v.h / v.T]], tmax: v.T * 1.3, vmax: 2.4 * v.h / v.T, xt: [v.T], yt: [2 * v.h / v.T], ad: { ["v" + 2 * v.h / v.T]: "v = ?" }, not: FC(f, "taş (aşağı yön +)", "stone (downward +)", "Stein (abwärts +)") }),
        text: X((w) => w("Kuru bir kuyunun ağzından serbest bırakılan bir taş, {T} s sonra {h} m aşağıdaki kuyu tabanına çarpıyor. Taşın hız–zaman grafiği şekildeki gibidir (aşağı yön +). Grafikteki v değeri, yani taşın tabana çarpma hızı kaç m/s'dir?",
          "A stone released from rest at the top of a dry well hits the bottom, {h} m below, after {T} s. Its velocity–time graph is shown (downward +). What is the value v in the graph, that is, the speed with which the stone hits the bottom, in m/s?",
          "Ein Stein wird am Rand eines trockenen Brunnens losgelassen und trifft nach {T} s auf den {h} m tiefer liegenden Boden. Sein Geschwindigkeit-Zeit-Diagramm ist abgebildet (abwärts positiv). Wie groß ist der Wert v im Diagramm, also die Aufprallgeschwindigkeit in m/s?")),
        steps: X((w) => [
          w("Grafiğin altındaki üçgenin alanı düşme yüksekliğidir: ½·v·{T} = {h}.", "The area of the triangle under the graph is the height fallen: ½·v·{T} = {h}.", "Die Dreiecksfläche unter dem Diagramm ist die Fallhöhe: ½·v·{T} = {h}."),
          w("v = 2·{h}/{T} = {=2*h/T:1} m/s.", "v = 2·{h}/{T} = {=2*h/T:1} m/s.", "v = 2·{h}/{T} = {=2*h/T:1} m/s.")]),
      },
      { // k2 Mars'ta yukarı atılan taş: atılma hızı
        vars: { T: { values: [2, 3, 4] }, H: "1.85 * T * T" },
        answer: "2 * H / T",
        distractors: ["H / T", "10 * T", "4 * H / T", "2 * H / (T * T)"],
        figure: (v, f) => vtFig(f, { pts: [[0, 2 * v.H / v.T], [v.T, 0]], tmax: v.T * 1.3, vmax: 2.4 * v.H / v.T, xt: [v.T], yt: [2 * v.H / v.T], ad: { ["v" + 2 * v.H / v.T]: "v₀ = ?" }, not: FC(f, "Mars, yukarı yön +", "Mars, upward +", "Mars, aufwärts +") }),
        text: X((w) => w("Mars yüzeyindeki bir keşif robotu, kolundaki atıcıyla bir taşı düşey yukarı fırlatıyor. Taş {T} s sonra en yüksek noktasına varıyor ve atıldığı noktanın {H} m yukarısına çıkmış oluyor. Çıkış süresinin hız–zaman grafiği şekilde verilmiştir. Taşın atılma hızı v₀ kaç m/s'dir? (Mars'taki çekim ivmesi verilmemiştir.)",
          "A rover on the surface of Mars launches a stone straight up with the launcher on its arm. The stone reaches its highest point after {T} s, {H} m above the launch point. The velocity–time graph of the rise is shown. What is the launch speed v₀ of the stone, in m/s? (The gravitational acceleration on Mars is not given.)",
          "Ein Rover auf der Marsoberfläche schießt mit dem Werfer an seinem Arm einen Stein senkrecht nach oben. Der Stein erreicht nach {T} s seinen höchsten Punkt, {H} m über dem Abwurfpunkt. Das Geschwindigkeit-Zeit-Diagramm des Aufstiegs ist abgebildet. Wie groß ist die Abwurfgeschwindigkeit v₀ in m/s? (Die Fallbeschleunigung auf dem Mars ist nicht gegeben.)")),
        steps: X((w) => [
          w("Çıkış boyunca hız v₀'dan 0'a doğrusal azalır; üçgenin alanı çıkış yüksekliğidir: ½·v₀·{T} = {H}.", "During the rise the velocity drops linearly from v₀ to 0; the triangle's area is the rise: ½·v₀·{T} = {H}.", "Beim Steigen fällt die Geschwindigkeit linear von v₀ auf 0; die Dreiecksfläche ist die Steighöhe: ½·v₀·{T} = {H}."),
          w("v₀ = 2·{H}/{T} = {=2*H/T:1} m/s (buradan Mars'ta g = {=2*H/(T*T):2} m/s² de bulunur).", "v₀ = 2·{H}/{T} = {=2*H/T:1} m/s (which also gives g = {=2*H/(T*T):2} m/s² on Mars).", "v₀ = 2·{H}/{T} = {=2*H/T:1} m/s (daraus folgt auch g = {=2*H/(T*T):2} m/s² auf dem Mars).")]),
      },
      { // k3 kuleden aşağı atılan top: atılma hızı
        vars: { v0: { values: [2, 3, 4, 5] }, T: { values: [1, 2] }, V: "v0 + 10 * T", h: "(v0 + V) * T / 2" },
        answer: "2 * h / T - V",
        distractors: ["h / T", "V - 10 * T / 2", "2 * h / T", "V - h / T + 1"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.v0], [v.T, v.V]], tmax: v.T * 1.3, vmax: v.V * 1.2, xt: [v.T], yt: [v.v0, v.V], ad: { ["v" + v.v0]: "v₀ = ?" }, not: FC(f, "top (aşağı yön +)", "ball (downward +)", "Ball (abwärts +)") }),
        text: X((w) => w("Bir gözlem kulesinin terasından düşey aşağı doğru atılan bir top, {T} s sonra {h} m aşağıdaki zemine {V} m/s hızla çarpıyor. Topun hız–zaman grafiği şekildeki gibidir (aşağı yön +). Topun atılma hızı v₀ kaç m/s'dir?",
          "A ball thrown straight down from the terrace of an observation tower hits the ground {h} m below after {T} s with a speed of {V} m/s. Its velocity–time graph is shown (downward +). What is the ball's throwing speed v₀, in m/s?",
          "Ein Ball wird von der Terrasse eines Aussichtsturms senkrecht nach unten geworfen und trifft nach {T} s mit {V} m/s auf den {h} m tiefer liegenden Boden. Sein Geschwindigkeit-Zeit-Diagramm ist abgebildet (abwärts positiv). Wie groß ist die Abwurfgeschwindigkeit v₀ in m/s?")),
        steps: X((w) => [
          w("Alan bir yamuktur: (v₀ + {V})·{T}/2 = {h}.", "The area is a trapezium: (v₀ + {V})·{T}/2 = {h}.", "Die Fläche ist ein Trapez: (v₀ + {V})·{T}/2 = {h}."),
          w("v₀ = 2·{h}/{T} − {V} = {=2*h/T:1} − {V} = {=2*h/T-V:1} m/s.", "v₀ = 2·{h}/{T} − {V} = {=2*h/T:1} − {V} = {=2*h/T-V:1} m/s.", "v₀ = 2·{h}/{T} − {V} = {=2*h/T:1} − {V} = {=2*h/T-V:1} m/s.")]),
      },
      { // k4 bilinmeyen gök cismi: çekim ivmesi
        vars: { gp: { values: [1.6, 3.7, 8.8, 24.8] }, T: { values: [2, 3] }, h: "gp * T * T / 2" },
        answer: "2 * h / (T * T)", unit: "m/s²", decimals: 1,
        distractors: ["h / (T * T)", "2 * h / T", "h / T", "4 * h / (T * T)"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.T, v.gp * v.T]], tmax: v.T * 1.3, vmax: v.gp * v.T * 1.2, xt: [v.T], yt: [v.gp * v.T], ad: { ["v" + v.gp * v.T]: "v = ?" }, not: FC(f, "sonda (aşağı yön +)", "probe (downward +)", "Sonde (abwärts +)") }),
        text: X((w) => w("Atmosferi olmayan bir gök cismine inen bir uzay aracı, {h} m yükseklikten küçük bir sondayı serbest bırakıyor; sonda {T} s sonra yüzeye değiyor. Sondanın hız–zaman grafiği şekildeki gibidir (aşağı yön +). Bu gök cisminin yüzeyindeki çekim ivmesi kaç m/s²'dir?",
          "A spacecraft landing on a celestial body with no atmosphere releases a small probe from a height of {h} m; the probe touches the surface after {T} s. The probe's velocity–time graph is shown (downward +). What is the gravitational acceleration at the surface of this body, in m/s²?",
          "Ein Raumfahrzeug, das auf einem Himmelskörper ohne Atmosphäre landet, lässt aus {h} m Höhe eine kleine Sonde los; sie berührt die Oberfläche nach {T} s. Ihr Geschwindigkeit-Zeit-Diagramm ist abgebildet (abwärts positiv). Wie groß ist die Fallbeschleunigung an der Oberfläche dieses Himmelskörpers in m/s²?")),
        steps: X((w) => [
          w("Alandan son hız: ½·v·{T} = {h} → v = {=2*h/T:2} m/s.", "From the area, the final speed: ½·v·{T} = {h} → v = {=2*h/T:2} m/s.", "Aus der Fläche die Endgeschwindigkeit: ½·v·{T} = {h} → v = {=2*h/T:2} m/s."),
          w("Eğim ivmedir: g = v/{T} = {=2*h/(T*T):1} m/s².", "The slope is the acceleration: g = v/{T} = {=2*h/(T*T):1} m/s².", "Die Steigung ist die Beschleunigung: g = v/{T} = {=2*h/(T*T):1} m/s².")]),
      },
      { // k5 limit hızda inen paraşütçü: sabit hız
        vars: { u: { values: [4, 5, 6, 7] }, t1: { values: [10, 20] }, t2: { values: [40, 50, 60] }, d: "u * (t2 - t1)" },
        answer: "d / (t2 - t1)", decimals: 0,
        distractors: ["d / t2", "2 * d / (t2 - t1)", "d / t1", "d / (t2 + t1)"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.u], [v.t2 * 1.1, v.u]], tmax: v.t2 * 1.2, vmax: v.u * 1.5, xt: [v.t1, v.t2], yt: [v.u], ad: { ["v" + v.u]: "v = ?" }, not: FC(f, "paraşütçü (aşağı yön +)", "parachutist (downward +)", "Fallschirmspringer (abwärts +)") }),
        text: X((w) => w("Paraşütü açık bir paraşütçü sabit (limit) hızla iniyor; hız–zaman grafiği şekildeki gibidir (aşağı yön +). Yerdeki bir gözlemci, paraşütçünün t = {t1} s ile t = {t2} s arasında {d} m alçaldığını ölçüyor. Paraşütçünün limit hızı kaç m/s'dir?",
          "A parachutist with an open parachute descends at a constant (terminal) speed; the velocity–time graph is shown (downward +). An observer on the ground measures that the parachutist descends {d} m between t = {t1} s and t = {t2} s. What is the parachutist's terminal speed, in m/s?",
          "Ein Fallschirmspringer mit geöffnetem Schirm sinkt mit konstanter (Grenz-)Geschwindigkeit; das Geschwindigkeit-Zeit-Diagramm ist abgebildet (abwärts positiv). Ein Beobachter am Boden misst, dass er zwischen t = {t1} s und t = {t2} s um {d} m sinkt. Wie groß ist seine Grenzgeschwindigkeit in m/s?")),
        steps: X((w) => [
          w("Sabit hızda alan bir dikdörtgendir: v·({t2} − {t1}) = {d}.", "At constant velocity the area is a rectangle: v·({t2} − {t1}) = {d}.", "Bei konstanter Geschwindigkeit ist die Fläche ein Rechteck: v·({t2} − {t1}) = {d}."),
          w("v = {d}/{=t2-t1} = {=d/(t2-t1):0} m/s.", "v = {d}/{=t2-t1} = {=d/(t2-t1):0} m/s.", "v = {d}/{=t2-t1} = {=d/(t2-t1):0} m/s.")]),
      },
    ],
  });

  // ---------- Aile "k1011-dusey-vt" (11 | hareket | zor): iki evreli grafik ----------
  QB.add({
    id: "fiz11-hareket-vt-iki-evre-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
    aile: "k1011-dusey-vt", outcome: "FİZ.11.1.1", celdiriciIsaret: true,
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 uçurumdan yukarı atılan taş: uçurumun yüksekliği
        vars: { v0: { values: [10, 20] }, V: { values: [20, 30, 40] }, T1: "v0 / 10", T: "(v0 + V) / 10" },
        where: ["V > v0"],
        answer: "(V * V - v0 * v0) / 20",
        distractors: ["V * V / 20", "(V * V + v0 * v0) / 20", "(V - v0) * T / 2", "V * T / 2"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.v0], [v.T, -v.V]], tmax: v.T * 1.25, vmin: -v.V * 1.2, vmax: v.v0 * 1.5, xt: [v.T1, v.T], yt: [v.v0, -v.V], not: yukari(f) }),
        text: X((w) => w("Bir uçurumun kenarındaki kişi, bir taşı düşey yukarı fırlatıyor; taş yükselip geri iniyor ve uçurumun dibindeki zemine çarpıyor. Taşın atıldığı andan zemine çarpana kadarki hız–zaman grafiği şekildeki gibidir (yukarı yön +). Uçurumun kenarı zeminden kaç m yüksektedir? (Hava direnci önemsiz)",
          "A person at the edge of a cliff throws a stone straight up; it rises, comes back down and hits the ground at the foot of the cliff. The stone's velocity–time graph from the throw until it hits the ground is shown (upward +). How many metres above the ground is the edge of the cliff? (Air resistance negligible)",
          "Eine Person am Rand einer Klippe wirft einen Stein senkrecht nach oben; er steigt, fällt zurück und trifft den Boden am Fuß der Klippe. Sein Geschwindigkeit-Zeit-Diagramm vom Wurf bis zum Aufprall ist abgebildet (aufwärts positiv). Wie viele Meter liegt die Klippenkante über dem Boden? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Eksenin üstündeki üçgen çıkışı verir: ½·{v0}·{T1} = {=v0*T1/2:1} m yukarı. Altındaki üçgen inişi verir: ½·{V}·{=T-T1} = {=V*(T-T1)/2:1} m aşağı.", "The triangle above the axis is the rise: ½·{v0}·{T1} = {=v0*T1/2:1} m up. The triangle below is the descent: ½·{V}·{=T-T1} = {=V*(T-T1)/2:1} m down.", "Das Dreieck über der Achse ist der Aufstieg: ½·{v0}·{T1} = {=v0*T1/2:1} m nach oben. Das Dreieck darunter ist der Abstieg: ½·{V}·{=T-T1} = {=V*(T-T1)/2:1} m nach unten."),
          w("Net yer değiştirme {=V*(T-T1)/2:1} − {=v0*T1/2:1} = {=(V*V-v0*v0)/20:1} m aşağıdır; bu uçurumun yüksekliğidir.", "The net displacement is {=V*(T-T1)/2:1} − {=v0*T1/2:1} = {=(V*V-v0*v0)/20:1} m downward; this is the height of the cliff.", "Die Gesamtverschiebung ist {=V*(T-T1)/2:1} − {=v0*T1/2:1} = {=(V*V-v0*v0)/20:1} m nach unten; das ist die Klippenhöhe.")]),
      },
      { // k2 model roket: motorlu evre + serbest yükselme, en büyük yükseklik
        vars: { a: { values: [20, 30, 40] }, t1: { values: [2, 3] }, v1: "a * t1", t2: "t1 + a * t1 / 10" },
        answer: "v1 * t1 / 2 + v1 * v1 / 20", decimals: 0,
        distractors: ["v1 * t1 / 2", "v1 * t2 / 2 + v1 * t1", "v1 * v1 / 20", "v1 * t2"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.t1, v.v1], [v.t2, 0]], tmax: v.t2 * 1.2, vmax: v.v1 * 1.2, xt: [v.t1, v.t2], yt: [v.v1], not: FC(f, "model roket, yukarı yön +", "model rocket, upward +", "Modellrakete, aufwärts +") }),
        text: X((w) => w("Yerde durgun duran bir model roketin motoru ateşleniyor. Motor {t1} s çalışıp yakıt bitince roket yalnız yer çekimi etkisinde yükselmeyi sürdürüyor ve en yüksek noktada anlık olarak duruyor. Bu sürenin hız–zaman grafiği şekildeki gibidir (yukarı yön +). Roket yerden en çok kaç m yükseğe çıkar? (Hava direnci önemsiz)",
          "The motor of a model rocket at rest on the ground is ignited. The motor burns for {t1} s; when the fuel runs out the rocket keeps rising under gravity alone and stops for an instant at its highest point. The velocity–time graph of this time is shown (upward +). What is the greatest height, in m, that the rocket reaches above the ground? (Air resistance negligible)",
          "Der Motor einer am Boden ruhenden Modellrakete wird gezündet. Er brennt {t1} s; danach steigt die Rakete nur unter der Schwerkraft weiter und steht im höchsten Punkt kurz still. Das Geschwindigkeit-Zeit-Diagramm dieser Zeit ist abgebildet (aufwärts positiv). Wie viele Meter steigt die Rakete höchstens über den Boden? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Motorlu evre (0–{t1} s): alan ½·{v1}·{t1} = {=v1*t1/2:0} m.", "Powered stage (0–{t1} s): area ½·{v1}·{t1} = {=v1*t1/2:0} m.", "Antriebsphase (0–{t1} s): Fläche ½·{v1}·{t1} = {=v1*t1/2:0} m."),
          w("Serbest yükselme ({t1}–{t2} s): alan ½·{v1}·{=t2-t1} = {=v1*v1/20:0} m. Toplam yükseklik {=v1*t1/2+v1*v1/20:0} m.", "Free rise ({t1}–{t2} s): area ½·{v1}·{=t2-t1} = {=v1*v1/20:0} m. Greatest height {=v1*t1/2+v1*v1/20:0} m.", "Freier Aufstieg ({t1}–{t2} s): Fläche ½·{v1}·{=t2-t1} = {=v1*v1/20:0} m. Größte Höhe {=v1*t1/2+v1*v1/20:0} m.")]),
      },
      { // k3 aşağı inen yük asansöründen düşen anahtar: asansörün yüksekliği
        vars: { u: { values: [2, 4] }, V: { values: [12, 14, 16, 18] } },
        answer: "(V * V - u * u) / 20",
        distractors: ["V * V / 20", "(V - u) * (V - u) / 20", "(V + u) / 2", "(V * V + u * u) / 20"],
        figure: (v, f) => vtFig(f, { pts: [[0, v.u], [(v.V - v.u) / 10, v.V]], tmax: (v.V - v.u) / 10 * 1.3, vmax: v.V * 1.2, xt: [], yt: [v.u, v.V], ad: {}, not: FC(f, "anahtar (aşağı yön +)", "spanner (downward +)", "Schraubenschlüssel (abwärts +)") }),
        text: X((w) => w("Bir inşaatta, üstü açık bir yük asansörü sabit {u} m/s hızla aşağı inerken asansörün kenarındaki bir anahtar düşüyor. Anahtarın asansörden ayrıldığı andan zemine çarpana kadarki hız–zaman grafiği şekildeki gibidir (aşağı yön +; zaman ekseninde değer verilmemiştir). Anahtar düştüğü anda asansörün tabanı zeminden kaç m yüksekteydi? (Hava direnci önemsiz, g = 10 m/s²)",
          "On a building site an open goods lift is going down at a steady {u} m/s when a spanner falls off its edge. The spanner's velocity–time graph from leaving the lift until it hits the ground is shown (downward +; no values are given on the time axis). How high above the ground was the floor of the lift when the spanner fell? (Air resistance negligible, g = 10 m/s²)",
          "Auf einer Baustelle fährt ein offener Lastenaufzug mit konstant {u} m/s abwärts, als ein Schraubenschlüssel von seinem Rand fällt. Das Geschwindigkeit-Zeit-Diagramm des Schlüssels vom Verlassen des Aufzugs bis zum Aufprall ist abgebildet (abwärts positiv; auf der Zeitachse stehen keine Werte). Wie hoch über dem Boden war der Aufzugsboden, als der Schlüssel fiel? (Luftwiderstand vernachlässigbar, g = 10 m/s²)")),
        steps: X((w) => [
          w("Eğim g'dir: düşme süresi t = ({V} − {u})/10 = {=(V-u)/10:1} s.", "The slope is g: the fall time is t = ({V} − {u})/10 = {=(V-u)/10:1} s.", "Die Steigung ist g: Fallzeit t = ({V} − {u})/10 = {=(V-u)/10:1} s."),
          w("Yamuğun alanı: h = ({u} + {V})·{=(V-u)/10:1}/2 = {=(V*V-u*u)/20:1} m.", "Area of the trapezium: h = ({u} + {V})·{=(V-u)/10:1}/2 = {=(V*V-u*u)/20:1} m.", "Trapezfläche: h = ({u} + {V})·{=(V-u)/10:1}/2 = {=(V*V-u*u)/20:1} m.")]),
      },
      { // k4 paraşütçü: serbest düşüş + paraşüt açılınca yavaşlama
        vars: { t1: { values: [3, 4, 5] }, V1: "10 * t1", t2: { values: [2, 4] }, u: { values: [5, 6] } },
        answer: "V1 * t1 / 2 + (V1 + u) * t2 / 2", decimals: 0,
        distractors: ["V1 * t1 / 2", "V1 * (t1 + t2) / 2", "V1 * t1 / 2 + u * t2", "V1 * (t1 + t2)"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.t1, v.V1], [v.t1 + v.t2, v.u], [(v.t1 + v.t2) * 1.15, v.u]], tmax: (v.t1 + v.t2) * 1.25, vmax: v.V1 * 1.2, xt: [v.t1, v.t1 + v.t2], yt: [v.u, v.V1], not: FC(f, "paraşütçü (aşağı yön +)", "parachutist (downward +)", "Fallschirmspringer (abwärts +)") }),
        text: X((w) => w("Havada asılı duran bir helikopterden atlayan bir paraşütçü, ilk {t1} s serbest düşüyor (hava direnci önemsiz); sonra paraşütünü açıyor ve {t2} s içinde düzgün yavaşlayarak {u} m/s'lik limit hızına iniyor. Hız–zaman grafiği şekildeki gibidir (aşağı yön +). Paraşütçü atladığı andan t = {=t1+t2} s anına kadar kaç m alçalır?",
          "A parachutist jumps from a hovering helicopter and falls freely for the first {t1} s (air resistance negligible); then she opens the parachute and in {t2} s slows down evenly to her terminal speed of {u} m/s. The velocity–time graph is shown (downward +). How many metres does she descend from the jump until t = {=t1+t2} s?",
          "Eine Fallschirmspringerin springt aus einem schwebenden Hubschrauber und fällt die ersten {t1} s frei (Luftwiderstand vernachlässigbar); dann öffnet sie den Schirm und wird in {t2} s gleichmäßig auf ihre Grenzgeschwindigkeit von {u} m/s abgebremst. Das Geschwindigkeit-Zeit-Diagramm ist abgebildet (abwärts positiv). Wie viele Meter sinkt sie vom Absprung bis t = {=t1+t2} s?")),
        steps: X((w) => [
          w("Serbest düşüş (0–{t1} s): üçgen alanı ½·{V1}·{t1} = {=V1*t1/2:0} m.", "Free fall (0–{t1} s): triangle area ½·{V1}·{t1} = {=V1*t1/2:0} m.", "Freier Fall (0–{t1} s): Dreiecksfläche ½·{V1}·{t1} = {=V1*t1/2:0} m."),
          w("Yavaşlama ({t1}–{=t1+t2} s): yamuk alanı ({V1} + {u})·{t2}/2 = {=(V1+u)*t2/2:0} m. Toplam {=V1*t1/2+(V1+u)*t2/2:0} m.", "Slowing down ({t1}–{=t1+t2} s): trapezium area ({V1} + {u})·{t2}/2 = {=(V1+u)*t2/2:0} m. Total {=V1*t1/2+(V1+u)*t2/2:0} m.", "Abbremsen ({t1}–{=t1+t2} s): Trapezfläche ({V1} + {u})·{t2}/2 = {=(V1+u)*t2/2:0} m. Insgesamt {=V1*t1/2+(V1+u)*t2/2:0} m.")]),
      },
      { // k5 yere çarpıp sıçrayan basketbol topu: bırakma ve sıçrama yükseklikleri farkı
        vars: { V: { values: [6, 8, 10] }, V2: { values: [4, 5] }, T1: "V / 10", T2: "V / 10 + V2 / 10" },
        where: ["V2 < V"],
        answer: "(V * V - V2 * V2) / 20", decimals: 2,
        distractors: ["V * V / 20", "V2 * V2 / 20", "(V - V2) * (V - V2) / 20", "(V * V + V2 * V2) / 20"],
        figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.T1, -v.V], [v.T1, v.V2], [v.T2, 0]], tmax: v.T2 * 1.25, vmin: -v.V * 1.25, vmax: v.V2 * 1.6, xt: [v.T1, v.T2], yt: [v.V2, -v.V], not: yukari(f) }),
        text: X((w) => w("Durgun hâlden bırakılan bir basketbol topu zemine çarpıp düşey olarak geri sıçrıyor ve sıçradıktan sonra en yüksek noktasında anlık duruyor. Topun bırakıldığı andan bu ana kadarki hız–zaman grafiği şekildeki gibidir (yukarı yön +; çarpışma çok kısa sürer). Topun bırakıldığı yükseklik, sıçradıktan sonra çıktığı en büyük yükseklikten kaç m fazladır? (Hava direnci önemsiz)",
          "A basketball released from rest hits the floor, bounces straight back up and stops for an instant at the top of its bounce. The ball's velocity–time graph from release until that moment is shown (upward +; the impact is very short). By how many metres does the release height exceed the greatest height reached after the bounce? (Air resistance negligible)",
          "Ein aus der Ruhe losgelassener Basketball prallt auf den Boden, springt senkrecht zurück und steht im höchsten Punkt nach dem Sprung kurz still. Das Geschwindigkeit-Zeit-Diagramm vom Loslassen bis zu diesem Moment ist abgebildet (aufwärts positiv; der Aufprall ist sehr kurz). Um wie viele Meter ist die Loslasshöhe größer als die größte Höhe nach dem Abprall? (Luftwiderstand vernachlässigbar)")),
        steps: X((w) => [
          w("Düşüş: eksenin altındaki üçgen ½·{V}·{T1} = {=V*T1/2:2} m (bırakma yüksekliği).", "Fall: the triangle below the axis ½·{V}·{T1} = {=V*T1/2:2} m (release height).", "Fall: das Dreieck unter der Achse ½·{V}·{T1} = {=V*T1/2:2} m (Loslasshöhe)."),
          w("Sıçrama: üstteki üçgen ½·{V2}·{=T2-T1:1} = {=V2*V2/20:2} m. Fark {=V*V/20:2} − {=V2*V2/20:2} = {=(V*V-V2*V2)/20:2} m.", "Bounce: the triangle above ½·{V2}·{=T2-T1:1} = {=V2*V2/20:2} m. Difference {=V*V/20:2} − {=V2*V2/20:2} = {=(V*V-V2*V2)/20:2} m.", "Abprall: das Dreieck darüber ½·{V2}·{=T2-T1:1} = {=V2*V2/20:2} m. Unterschied {=V*V/20:2} − {=V2*V2/20:2} = {=(V*V-V2*V2)/20:2} m.")]),
      },
    ],
  });
})();
