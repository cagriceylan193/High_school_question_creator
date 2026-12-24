// FİZİK · hareket (11. sınıf, açık uçlu ×2) — K14 parti 43 (#92), aile46.
//   yazili-hareket-dusey-ortalama-surat : kuyu, köprü, Ay, havuz kulesi, Mars; aşağı doğru düşey hareket (çarpma hızı, süre, ortalama sürat, (v₀+v)/2 gerekçesi)
//   yazili-hareket-durma-mesafesi       : tepki + fren; düz yol (kuru/ıslak), tren, yokuş aşağı ve yukarı (eğimle etkin yavaşlama)
// Şekiller ölçekli (px/m). Cevaplar kodla hesaplanır; tools/solvers-aile46.js adım adım benzetimle bağımsız doğrular.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const D = Math.PI / 180;
  const nf = (f, x) => f.n(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : 2);

  // ================= 1) düşey ortalama sürat =================
  const VF = "sqrt(vd ^ 2 + 2 * g * h)";
  function dikFig(f, v, tur) {
    const s = f.svg(340, 206), y0 = 26, yb = 172, k = (yb - y0) / v.h, xo = 190;
    const ox = tur === "havuz" ? xo - 34 : xo - 10, ax = tur === "havuz" ? xo - 4 : xo + 40;
    s.add(f.top(ox, y0, 8));
    if (v.vd > 0) s.add(f.arrow(ax, y0 - 4, ax, y0 + 28, "acc", 8), f.text(ax + 8, y0 + 12, "v₀ = " + nf(f, v.vd) + " m/s", { a: "start", cls: "b", halo: true }));
    s.add(f.dimV(80, y0, yb, "h = " + nf(f, v.h) + " m", true, true));
    if (tur === "kuyu") s.add(f.line(xo - 34, y0 + 10, xo - 34, yb, "ln thick"), f.line(xo + 34, y0 + 10, xo + 34, yb, "ln thick"), f.zemin("beton", xo - 54, xo + 54, yb), f.text(xo + 44, yb - 40, f.et("kuyu", "well", "Brunnen"), { a: "start", cls: "mut", halo: true }));
    if (tur === "kopru") s.add(f.line(xo - 60, y0 + 10, xo + 30, y0 + 10, "ln thick"), f.line(xo + 20, y0 + 10, xo + 20, yb, "ln thick"), f.line(xo - 50, y0 + 10, xo - 50, yb, "ln thick"), f.su(xo - 100, xo + 120, yb), f.zemin("plain", xo - 100, xo + 120, yb + 6));
    if (tur === "ay") s.add(f.zemin("plain", xo - 90, xo + 100, yb), f.bayrak(xo + 70, yb, ""), f.text(xo + 100, yb - 56, "g = " + f.n(v.g, 1) + " m/s²", { a: "end", cls: "mut", halo: true }));
    if (tur === "havuz") s.add(f.rect(xo - 90, y0 + 10, 70, yb - y0 - 10, "obj"), f.line(xo - 90, y0 + 10, xo - 14, y0 + 10, "ln thick"), f.rect(xo - 20, yb - 22, 130, 22, "liq"), f.su(xo - 20, xo + 110, yb - 22), f.zemin("plain", xo - 100, xo + 112, yb));
    if (tur === "mars") s.add(f.zemin("plain", xo - 90, xo + 100, yb), f.rect(xo + 30, yb - 12, 30, 12, "obj", 2), f.text(xo + 100, yb - 56, "g = " + f.n(v.g, 1) + " m/s²", { a: "end", cls: "mut", halo: true }));
    return s;
  }
  QB.add({
    id: "yazili-hareket-dusey-ortalama-surat", subject: "fizik", topic: "hareket", grade: 11, level: 2,
    aile: "aile46-hareket-dusey", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "m/s", answer: VF, decimals: 2,
        text: L3("Cismin hedefe (zemine/suya) çarptığı andaki hızının büyüklüğünü bulunuz.", "Find the magnitude of the object's velocity at the moment it reaches the target (ground/water).", "Bestimme den Betrag der Geschwindigkeit des Körpers beim Erreichen des Ziels (Boden/Wasser)."),
        partial: [{ points: 1, text: L3("Zamansız hız bağıntısını yazar: v² = v₀² + 2·g·h.", "Writes the time-independent relation: v² = v₀² + 2·g·h.", "Schreibt die zeitfreie Beziehung: v² = v₀² + 2·g·h.") }],
        solution: L3("v² = v₀² + 2·g·h = {vd}² + 2·{g}·{h} → v = {=" + VF + ":2} m/s", "v² = v₀² + 2·g·h = {vd}² + 2·{g}·{h} → v = {=" + VF + ":2} m/s", "v² = v₀² + 2·g·h = {vd}² + 2·{g}·{h} → v = {=" + VF + ":2} m/s") },
      { kind: "number", points: 3, unit: "s", answer: "(" + VF + " - vd) / g", decimals: 2,
        text: L3("Cismin harekete başladığı andan çarptığı ana kadar geçen süreyi bulunuz.", "Find the time from the start of the motion until the object arrives.", "Bestimme die Zeit vom Beginn der Bewegung bis zum Ankommen des Körpers."),
        partial: [{ points: 1, text: L3("v = v₀ + g·t bağıntısını kurar.", "Sets up v = v₀ + g·t.", "Stellt v = v₀ + g·t auf.") }, { points: 1, text: L3("Önceki maddedeki çarpma hızını kullanır.", "Uses the impact speed from the previous part.", "Verwendet die Aufprallgeschwindigkeit aus dem vorherigen Teil.") }],
        solution: L3("t = (v − v₀) / g = ({=" + VF + ":2} − {vd}) / {g} = {=(" + VF + "-vd)/g:2} s", "t = (v − v₀) / g = ({=" + VF + ":2} − {vd}) / {g} = {=(" + VF + "-vd)/g:2} s", "t = (v − v₀) / g = ({=" + VF + ":2} − {vd}) / {g} = {=(" + VF + "-vd)/g:2} s") },
      { kind: "number", points: 3, unit: "m/s", answer: "h / ((" + VF + " - vd) / g)", decimals: 2,
        text: L3("Cismin bu hareket boyunca ortalama süratini (toplam yol / toplam süre) bulunuz.", "Find the object's average speed during this motion (total distance / total time).", "Bestimme die mittlere Geschwindigkeit des Körpers bei dieser Bewegung (Gesamtweg / Gesamtzeit)."),
        partial: [{ points: 1, text: L3("Ortalama sürat = yol / süre tanımını kullanır.", "Uses the definition average speed = distance / time.", "Verwendet die Definition mittlere Geschwindigkeit = Weg / Zeit.") }, { points: 1, text: L3("Yol olarak h, süre olarak önceki maddedeki t değerini koyar.", "Puts h as the distance and t from the previous part as the time.", "Setzt h als Weg und t aus dem vorherigen Teil als Zeit ein.") }],
        solution: L3("v_ort = h / t = {h} / {=(" + VF + "-vd)/g:2} = {=h/((" + VF + "-vd)/g):2} m/s", "v_avg = h / t = {h} / {=(" + VF + "-vd)/g:2} = {=h/((" + VF + "-vd)/g):2} m/s", "v_mittel = h / t = {h} / {=(" + VF + "-vd)/g:2} = {=h/((" + VF + "-vd)/g):2} m/s") },
      { kind: "text",
        text: L3("Sabit ivmeli harekette ortalama sürat için v_ort = (v₀ + v) / 2 yazılabilir. Bunun nedenini hız–zaman grafiğindeki alanla açıklayınız ve bu soruda 3. maddedeki sonucunuzla sayısal olarak doğrulayınız.", "For motion with constant acceleration, the average speed can be written as v_avg = (v₀ + v) / 2. Explain why using the area under the velocity–time graph and verify it numerically with your result of part 3.", "Bei konstanter Beschleunigung gilt für die mittlere Geschwindigkeit v_mittel = (v₀ + v) / 2. Erkläre dies mit der Fläche unter dem Geschwindigkeit-Zeit-Diagramm und überprüfe es mit deinem Ergebnis aus Teil 3 numerisch."),
        model: L3("Sabit ivmede hız zamanla doğrusal artar; hız–zaman grafiğinin altındaki alan yoldur ve bu alan (yamuk/üçgen) taban × (başlangıç + son yükseklik) / 2 ile bulunur: h = (v₀ + v)/2 · t. Dolayısıyla h / t = (v₀ + v) / 2. Burada (v₀ + v) / 2 = ({vd} + {=" + VF + ":2}) / 2 = {=(vd+" + VF + ")/2:2} m/s ve h / t = {=h/((" + VF + "-vd)/g):2} m/s; iki değer aynıdır.", "With constant acceleration the velocity increases linearly with time; the area under the v–t graph is the distance, and this trapezoid (or triangle) has area = base × (initial + final height) / 2: h = (v₀ + v)/2 · t. Hence h / t = (v₀ + v) / 2. Here (v₀ + v) / 2 = ({vd} + {=" + VF + ":2}) / 2 = {=(vd+" + VF + ")/2:2} m/s and h / t = {=h/((" + VF + "-vd)/g):2} m/s; the two values agree.", "Bei konstanter Beschleunigung nimmt die Geschwindigkeit linear mit der Zeit zu; die Fläche unter dem v-t-Diagramm ist der Weg, und dieses Trapez (bzw. Dreieck) hat die Fläche Grundseite × (Anfangs- + Endhöhe) / 2: h = (v₀ + v)/2 · t. Also h / t = (v₀ + v) / 2. Hier ist (v₀ + v) / 2 = ({vd} + {=" + VF + ":2}) / 2 = {=(vd+" + VF + ")/2:2} m/s und h / t = {=h/((" + VF + "-vd)/g):2} m/s; beide Werte stimmen überein."),
        rubric: [
          { points: 1, text: L3("Hızın zamanla doğrusal değiştiğini ve grafiğin altındaki alanın yol olduğunu söyler.", "States that the velocity changes linearly and the area under the graph is the distance.", "Nennt, dass sich die Geschwindigkeit linear ändert und die Fläche unter dem Graphen der Weg ist.") },
          { points: 1, text: L3("Yamuk (üçgen) alanından h = (v₀ + v)/2 · t bağıntısını çıkarır.", "Derives h = (v₀ + v)/2 · t from the trapezoid (triangle) area.", "Leitet aus der Trapez- (Dreiecks-)Fläche h = (v₀ + v)/2 · t her.") },
          { points: 1, text: L3("Kendi sayılarıyla (v₀ + v)/2 ile h/t'nin eşit olduğunu gösterir.", "Shows with his/her own numbers that (v₀ + v)/2 equals h/t.", "Zeigt mit den eigenen Zahlen, dass (v₀ + v)/2 gleich h/t ist.") },
        ] },
    ],
    scenarios: [
      { // k1 kuyuya bırakılan taş
        vars: { vd: 0, g: { values: [10] }, tt: { values: [2, 3, 4] }, h: "g * tt ^ 2 / 2" },
        figure: (v, f) => dikFig(f, v, "kuyu"),
        text: X((w) => w("Derinliği {h} m olan kuru bir kuyunun ağzından bir taş serbest bırakılıyor (ilk hız sıfır) ve kuyunun dibine çarpıyor. Hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "A stone is released from rest at the mouth of a dry well {h} m deep and hits the bottom. Ignoring air resistance and taking g = {g} m/s², answer the following questions.", "Ein Stein wird am Rand eines trockenen, {h} m tiefen Brunnens aus der Ruhe losgelassen und schlägt auf dem Boden auf. Beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
      { // k2 köprüden aşağı atış
        vars: { vd: { values: [5, 10] }, g: { values: [10] }, tt: { values: [2, 3] }, h: "vd * tt + g * tt ^ 2 / 2" },
        figure: (v, f) => dikFig(f, v, "kopru"),
        text: X((w) => w("Nehir yüzeyinden {h} m yükseklikteki bir köprüden bir çocuk, bir taşı düşey aşağı doğru {vd} m/s hızla atıyor ve taş suya çarpıyor. Hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "From a bridge {h} m above a river a child throws a stone vertically downwards at {vd} m/s and it hits the water. Ignoring air resistance and taking g = {g} m/s², answer the following questions.", "Von einer Brücke in {h} m Höhe über einem Fluss wirft ein Kind einen Stein mit {vd} m/s senkrecht nach unten, und er trifft das Wasser. Beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
      { // k3 Ay'da bırakılan çekiç
        vars: { vd: 0, g: { values: [1.6] }, tt: { values: [1, 1.5, 2] }, h: "g * tt ^ 2 / 2" },
        figure: (v, f) => dikFig(f, v, "ay"),
        text: X((w) => w("Ay yüzeyinde bir astronot, bir çekici yerden {h} m yükseklikten serbest bırakıyor (ilk hız sıfır). Ay'da hava yoktur; çekim ivmesi g = {g} m/s²'dir. Aşağıdaki soruları cevaplayınız.", "On the Moon an astronaut releases a hammer from rest at a height of {h} m above the ground. There is no air on the Moon; the gravitational acceleration is g = {g} m/s². Answer the following questions.", "Auf dem Mond lässt ein Astronaut einen Hammer aus {h} m Höhe über dem Boden aus der Ruhe los. Auf dem Mond gibt es keine Luft; die Fallbeschleunigung beträgt g = {g} m/s². Beantworte die folgenden Fragen."))
      },
      { // k4 havuz kulesinden atlayan yüzücü (hafif aşağı itme)
        vars: { vd: { values: [1, 2] }, g: { values: [10] }, tt: { values: [1, 1.2] }, h: "vd * tt + g * tt ^ 2 / 2" },
        figure: (v, f) => dikFig(f, v, "havuz"),
        text: X((w) => w("Bir yüzücü, su seviyesinden {h} m yükseklikteki atlama kulesinden kendini düşey aşağı doğru {vd} m/s'lik hızla iterek atlıyor ve suya çarpıyor. Yüzücüyü nokta cisim sayıp hava direncini önemsemeyerek g = {g} m/s² ile aşağıdaki soruları cevaplayınız.", "A swimmer pushes off vertically downwards at {vd} m/s from a diving tower {h} m above the water and hits the water. Treating the swimmer as a point object, ignoring air resistance and taking g = {g} m/s², answer the following questions.", "Ein Schwimmer springt von einem {h} m über dem Wasser liegenden Sprungturm, indem er sich mit {vd} m/s senkrecht nach unten abstößt, und trifft auf das Wasser. Betrachte den Schwimmer als Massenpunkt, vernachlässige den Luftwiderstand und beantworte die folgenden Fragen mit g = {g} m/s²."))
      },
      { // k5 Mars'ta bırakılan örnek kabı
        vars: { vd: { values: [2, 3] }, g: { values: [3.7] }, tt: { values: [2, 4] }, h: "vd * tt + g * tt ^ 2 / 2" },
        figure: (v, f) => dikFig(f, v, "mars"),
        text: X((w) => w("Mars yüzeyindeki bir gezici robot, yerden {h} m yükseklikteki kolundaki yayla bir örnek kabını düşey aşağı doğru {vd} m/s hızla fırlatıyor. Mars'ta çekim ivmesi g = {g} m/s²'dir; ince atmosferin direnci önemsenmeyecektir. Aşağıdaki soruları cevaplayınız.", "A rover on Mars launches a sample container vertically downwards at {vd} m/s with a spring on its arm {h} m above the ground. The gravitational acceleration on Mars is g = {g} m/s²; ignore the drag of the thin atmosphere. Answer the following questions.", "Ein Rover auf dem Mars schleudert mit einer Feder an seinem Arm in {h} m Höhe über dem Boden einen Probenbehälter mit {vd} m/s senkrecht nach unten. Die Fallbeschleunigung auf dem Mars beträgt g = {g} m/s²; der Widerstand der dünnen Atmosphäre wird vernachlässigt. Beantworte die folgenden Fragen."))
      },
    ],
  });

  // ================= 2) durma mesafesi =================
  const AE = "(a - 10 * sl)";
  function yolFig(f, v, tur) {
    const s = f.svg(340, 150), th = Math.asin(v.sl) / D, x0 = 24, x1 = 316, ya = (x) => 96 + (x - 170) * Math.tan(th * D);
    s.add(f.line(x0, ya(x0), x1, ya(x1), "ln thick"));
    const cx = 110, cy = ya(cx), ar = tur === "tren" ? "train" : v.tir ? "wagon" : "car";
    if (tur === "islak") { // yağmur: hız oku ve "v = …" yazısının çevresi boş bırakılır
      const bx0 = cx - 46, bx1 = cx + 12 + 7.5 * ("v = " + nf(f, v.vk) + " km/h").length + 8, by0 = cy - 76, by1 = cy - 48;
      const damla = (x, y) => (x + 2 < bx0 || x - 8 > bx1 || y + 18 < by0 || y - 2 > by1) && s.add(f.line(x, y, x - 6, y + 16, "thin"));
      for (let x = 50; x < 310; x += 26) { damla(x, 14); damla(x + 12, 40); if (x > cx + 50 || x + 4 < cx - 38) damla(x + 4, 66); }
    }
    s.add(f.simgeBuyuk(ar, cx, cy - 19, 1.3, th), f.arrow(cx - 36, cy - 62, cx + 6, cy - 62, "acc", 8), f.text(cx + 12, cy - 62, "v = " + nf(f, v.vk) + " km/h", { a: "start", cls: "b", halo: true }));
    if (v.sl !== 0) s.add(f.text(x0, 138, f.t({ tr: "eğim %" + f.n(Math.abs(v.sl) * 100, 0) + (v.sl > 0 ? " (iniş)" : " (çıkış)"), en: "slope " + f.n(Math.abs(v.sl) * 100, 0) + " %" + (v.sl > 0 ? " (down)" : " (up)"), de: (v.sl > 0 ? "Gefälle " : "Steigung ") + f.n(Math.abs(v.sl) * 100, 0) + " %" + (v.sl > 0 ? " (abwärts)" : " (aufwärts)") }), { a: "start", cls: "mut", halo: true }));
    s.add(f.text(x1 - 4, 138, tur === "tren" ? "" : f.t({ tr: "tepki süresi t_r = " + f.n(v.tr, 1) + " s", en: "reaction time t_r = " + f.n(v.tr, 1) + " s", de: "Reaktionszeit t_r = " + f.n(v.tr, 1) + " s" }), { a: "end", cls: "mut", halo: true }));
    return s;
  }
  QB.add({
    id: "yazili-hareket-durma-mesafesi", subject: "fizik", topic: "hareket", grade: 11, level: 2,
    aile: "aile46-hareket-fren", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "m", answer: "vk / 3.6 * tr", decimals: 2,
        text: L3("Sürücü tehlikeyi gördükten sonra frene basana kadar (tepki süresince) araç hızını koruyarak kaç m yol alır?", "How many metres does the vehicle travel at constant speed from the moment the driver sees the danger until the brakes are applied (during the reaction time)?", "Wie viele Meter legt das Fahrzeug mit konstanter Geschwindigkeit zurück, vom Erkennen der Gefahr bis zum Bremsen (während der Reaktionszeit)?"),
        partial: [{ points: 1, text: L3("km/sa → m/s dönüşümünü yapar (÷ 3,6).", "Converts km/h → m/s (÷ 3.6).", "Rechnet km/h → m/s um (÷ 3,6).") }],
        solution: L3("v = {vk} km/sa = {=vk/3.6:2} m/s; x₁ = v·t_r = {=vk/3.6:2} · {tr} = {=vk/3.6*tr:2} m", "v = {vk} km/h = {=vk/3.6:2} m/s; x₁ = v·t_r = {=vk/3.6:2} · {tr} = {=vk/3.6*tr:2} m", "v = {vk} km/h = {=vk/3.6:2} m/s; x₁ = v·t_r = {=vk/3.6:2} · {tr} = {=vk/3.6*tr:2} m") },
      { kind: "number", points: 3, unit: "m", answer: "(vk / 3.6) ^ 2 / (2 * " + AE + ")", decimals: 2,
        text: L3("Fren yapıldıktan sonra (belirtilen yavaşlamayla) araç durana kadar kaç m yol alır?", "How many metres does the vehicle travel after the brakes are applied (with the stated deceleration) until it stops?", "Wie viele Meter legt das Fahrzeug nach dem Bremsen (mit der angegebenen Verzögerung) bis zum Stillstand zurück?"),
        partial: [{ points: 1, text: L3("Etkin yavaşlamayı belirler (eğim varsa yerçekimi bileşenini hesaba katar).", "Determines the effective deceleration (including the gravity component if there is a slope).", "Bestimmt die effektive Verzögerung (bei Gefälle/Steigung mit Hangabtriebskomponente).") }, { points: 1, text: L3("0 = v² − 2·a·x bağıntısını kullanır.", "Uses 0 = v² − 2·a·x.", "Verwendet 0 = v² − 2·a·x.") }],
        solution: L3("Etkin yavaşlama: a_etkin = a − g·sinθ = {a} − 10·({sl}) = {=" + AE + ":2} m/s² (eğim yoksa a_etkin = a). x₂ = v² / (2·a_etkin) = {=vk/3.6:2}² / (2 · {=" + AE + ":2}) = {=(vk/3.6)^2/(2*" + AE + "):2} m", "Effective deceleration: a_eff = a − g·sinθ = {a} − 10·({sl}) = {=" + AE + ":2} m/s² (with no slope a_eff = a). x₂ = v² / (2·a_eff) = {=vk/3.6:2}² / (2 · {=" + AE + ":2}) = {=(vk/3.6)^2/(2*" + AE + "):2} m", "Effektive Verzögerung: a_eff = a − g·sinθ = {a} − 10·({sl}) = {=" + AE + ":2} m/s² (ohne Neigung a_eff = a). x₂ = v² / (2·a_eff) = {=vk/3.6:2}² / (2 · {=" + AE + ":2}) = {=(vk/3.6)^2/(2*" + AE + "):2} m") },
      { kind: "number", points: 3, unit: "m", answer: "vk / 3.6 * tr + (vk / 3.6) ^ 2 / (2 * " + AE + ")", decimals: 2,
        text: L3("Tehlikenin görüldüğü andan aracın durduğu ana kadar toplam durma mesafesini bulunuz.", "Find the total stopping distance from the moment the danger is seen until the vehicle stops.", "Bestimme den gesamten Anhalteweg vom Erkennen der Gefahr bis zum Stillstand des Fahrzeugs."),
        partial: [{ points: 1, text: L3("Tepki mesafesi ile fren mesafesini toplar.", "Adds the reaction distance and the braking distance.", "Addiert Reaktionsweg und Bremsweg.") }],
        solution: L3("x = x₁ + x₂ = {=vk/3.6*tr:2} + {=(vk/3.6)^2/(2*" + AE + "):2} = {=vk/3.6*tr+(vk/3.6)^2/(2*" + AE + "):2} m", "x = x₁ + x₂ = {=vk/3.6*tr:2} + {=(vk/3.6)^2/(2*" + AE + "):2} = {=vk/3.6*tr+(vk/3.6)^2/(2*" + AE + "):2} m", "x = x₁ + x₂ = {=vk/3.6*tr:2} + {=(vk/3.6)^2/(2*" + AE + "):2} = {=vk/3.6*tr+(vk/3.6)^2/(2*" + AE + "):2} m") },
      { kind: "text",
        text: L3("Araç aynı koşullarda iki kat hızla gelseydi tepki mesafesi, fren mesafesi ve toplam durma mesafesi nasıl değişirdi? Her biri için nedenini bağıntıyla açıklayınız.", "If the vehicle had been approaching at twice the speed under the same conditions, how would the reaction distance, braking distance and total stopping distance change? Explain each with the relation.", "Wie änderten sich Reaktionsweg, Bremsweg und gesamter Anhalteweg, wenn das Fahrzeug unter gleichen Bedingungen mit doppelter Geschwindigkeit ankäme? Begründe jeweils mit der Beziehung."),
        model: L3("Tepki süresince hız sabit olduğundan x₁ = v·t_r, hızla orantılıdır: 2 katına çıkar ({=vk/3.6*tr:2} m → {=2*vk/3.6*tr:2} m). Fren mesafesi x₂ = v² / (2·a_etkin) hızın karesiyle orantılıdır: 4 katına çıkar ({=(vk/3.6)^2/(2*" + AE + "):2} m → {=4*(vk/3.6)^2/(2*" + AE + "):2} m). Toplam mesafe ikisinin toplamıdır ({=2*vk/3.6*tr+4*(vk/3.6)^2/(2*" + AE + "):2} m); fren mesafesi baskın olduğundan toplam 2 katından fazla, 4 katından az artar.", "During the reaction time the speed is constant, so x₁ = v·t_r is proportional to the speed: it doubles ({=vk/3.6*tr:2} m → {=2*vk/3.6*tr:2} m). The braking distance x₂ = v² / (2·a_eff) is proportional to the square of the speed: it quadruples ({=(vk/3.6)^2/(2*" + AE + "):2} m → {=4*(vk/3.6)^2/(2*" + AE + "):2} m). The total is their sum ({=2*vk/3.6*tr+4*(vk/3.6)^2/(2*" + AE + "):2} m); since the braking distance dominates, the total increases by more than a factor of 2 but less than 4.", "Während der Reaktionszeit ist die Geschwindigkeit konstant, also ist x₁ = v·t_r proportional zur Geschwindigkeit: er verdoppelt sich ({=vk/3.6*tr:2} m → {=2*vk/3.6*tr:2} m). Der Bremsweg x₂ = v² / (2·a_eff) ist proportional zum Quadrat der Geschwindigkeit: er vervierfacht sich ({=(vk/3.6)^2/(2*" + AE + "):2} m → {=4*(vk/3.6)^2/(2*" + AE + "):2} m). Der gesamte Weg ist die Summe ({=2*vk/3.6*tr+4*(vk/3.6)^2/(2*" + AE + "):2} m); da der Bremsweg überwiegt, wächst er um mehr als das 2-fache, aber um weniger als das 4-fache."),
        rubric: [
          { points: 1, text: L3("Tepki mesafesinin hızla doğru orantılı (2 kat) olduğunu belirtir.", "States that the reaction distance is proportional to the speed (doubles).", "Nennt, dass der Reaktionsweg proportional zur Geschwindigkeit ist (verdoppelt sich).") },
          { points: 1, text: L3("Fren mesafesinin hızın karesiyle orantılı (4 kat) olduğunu belirtir.", "States that the braking distance is proportional to the square of the speed (quadruples).", "Nennt, dass der Bremsweg proportional zum Quadrat der Geschwindigkeit ist (vervierfacht sich).") },
          { points: 1, text: L3("Toplamın 2 ile 4 kat arasında arttığını kendi sayılarıyla gösterir.", "Shows with his/her own numbers that the total increases by a factor between 2 and 4.", "Zeigt mit den eigenen Zahlen, dass die Summe um einen Faktor zwischen 2 und 4 wächst.") },
        ] },
    ],
    scenarios: [
      { // k1 kuru yolda otomobil
        vars: { vk: { values: [54, 72, 90] }, tr: { values: [0.6, 0.8, 1] }, a: { values: [6, 7, 8] }, sl: 0, tir: 0 },
        figure: (v, f) => yolFig(f, v, "oto"),
        text: X((w) => w("Düz ve yatay kuru bir yolda {vk} km/sa hızla giden bir otomobilin sürücüsü, önünde tehlike görüp {tr} s sonra frene basıyor; fren sırasında otomobil sabit {a} m/s² büyüklüğünde yavaşlıyor. Aşağıdaki soruları cevaplayınız.", "The driver of a car travelling at {vk} km/h on a straight, level, dry road sees a danger ahead and brakes {tr} s later; during braking the car decelerates at a constant {a} m/s². Answer the following questions.", "Die Fahrerin eines Autos, das auf einer geraden, ebenen, trockenen Straße mit {vk} km/h fährt, sieht vor sich eine Gefahr und bremst {tr} s später; beim Bremsen verzögert das Auto mit konstant {a} m/s². Beantworte die folgenden Fragen."))
      },
      { // k2 ıslak yol, daha küçük yavaşlama
        vars: { vk: { values: [54, 72, 90] }, tr: { values: [0.8, 1, 1.2] }, a: { values: [3, 4] }, sl: 0, tir: 0 },
        figure: (v, f) => yolFig(f, v, "islak"),
        text: X((w) => w("Yağmurlu havada ıslak ve yatay bir yolda {vk} km/sa ile ilerleyen bir otomobil, sürücünün {tr} s'lik tepki süresinden sonra frenlenir. Islak zeminde fren yavaşlaması yalnızca {a} m/s²'dir. Aşağıdaki soruları cevaplayınız.", "A car moving at {vk} km/h on a wet, level road in the rain brakes after the driver's reaction time of {tr} s. On the wet surface the braking deceleration is only {a} m/s². Answer the following questions.", "Ein Auto, das bei Regen auf nasser, ebener Straße mit {vk} km/h fährt, bremst nach der Reaktionszeit der Fahrerin von {tr} s. Auf nasser Fahrbahn beträgt die Bremsverzögerung nur {a} m/s². Beantworte die folgenden Fragen."))
      },
      { // k3 yük treni
        vars: { vk: { values: [72, 90, 108] }, tr: { values: [2, 3] }, a: { values: [0.5, 0.6] }, sl: 0, tir: 0 },
        figure: (v, f) => yolFig(f, v, "tren"),
        text: X((w) => w("Yatay bir hatta {vk} km/sa hızla giden bir yük treninin makinisti, hat üzerinde engel görüp fren sisteminin devreye girmesine kadar geçen {tr} s boyunca hızı koruyor; sonra tren sabit {a} m/s² yavaşlamayla duruyor. Aşağıdaki soruları cevaplayınız.", "The driver of a freight train running at {vk} km/h on a level track sees an obstacle and keeps the speed for {tr} s until the braking system acts; then the train stops with a constant deceleration of {a} m/s². Answer the following questions.", "Der Lokführer eines Güterzugs, der auf ebener Strecke mit {vk} km/h fährt, sieht ein Hindernis; bis die Bremsanlage wirkt, bleibt die Geschwindigkeit {tr} s lang erhalten, dann hält der Zug mit konstanter Verzögerung von {a} m/s² an. Beantworte die folgenden Fragen."))
      },
      { // k4 yokuş aşağı kamyon
        vars: { vk: { values: [54, 72] }, tr: { values: [1, 1.2] }, a: { values: [5, 6] }, sl: { values: [0.06, 0.08] }, tir: 1 },
        figure: (v, f) => yolFig(f, v, "kamyon"),
        text: X((w) => w("Eğimi (sin θ) {sl} olan yokuş aşağı yolda {vk} km/sa hızla inen bir kamyonun sürücüsü, {tr} s'lik tepki süresinden sonra frenlere basıyor. Aynı fren, düz yolda {a} m/s²'lik yavaşlama sağlar; yokuşta yerçekiminin yol doğrultusundaki bileşeni (g·sinθ, g = 10 m/s²) yavaşlamayı azaltır. Aşağıdaki soruları cevaplayınız.", "A lorry descending a road of slope (sin θ) {sl} at {vk} km/h has its driver brake after a reaction time of {tr} s. On level ground this brake gives a deceleration of {a} m/s²; on the slope the component of gravity along the road (g·sinθ, g = 10 m/s²) reduces the deceleration. Answer the following questions.", "Der Fahrer eines Lastwagens, der auf einer Straße mit dem Gefälle (sin θ) {sl} mit {vk} km/h bergab fährt, bremst nach einer Reaktionszeit von {tr} s. Auf ebener Straße liefert diese Bremse eine Verzögerung von {a} m/s²; am Gefälle verringert die Hangabtriebskomponente (g·sinθ, g = 10 m/s²) die Verzögerung. Beantworte die folgenden Fragen."))
      },
      { // k5 yokuş yukarı
        vars: { vk: { values: [54, 72] }, tr: { values: [0.8, 1] }, a: { values: [5, 6] }, sl: { values: [-0.06, -0.08] }, tir: 0 },
        figure: (v, f) => yolFig(f, v, "oto"),
        text: X((w) => w("Eğimi (sin θ) {=abs(sl):2} olan yokuş yukarı yolda {vk} km/sa hızla çıkan bir otomobilin sürücüsü, {tr} s'lik tepki süresinden sonra frenlere basıyor. Aynı fren düz yolda {a} m/s²'lik yavaşlama sağlar; yokuş yukarı ise yerçekiminin yol doğrultusundaki bileşeni (g·sinθ, g = 10 m/s²) yavaşlamaya katkı yapar. Aşağıdaki soruları cevaplayınız.", "A car climbing a road of slope (sin θ) {=abs(sl):2} at {vk} km/h has its driver brake after a reaction time of {tr} s. On level ground the same brake gives a deceleration of {a} m/s²; uphill, the component of gravity along the road (g·sinθ, g = 10 m/s²) adds to the deceleration. Answer the following questions.", "Die Fahrerin eines Autos, das eine Steigung (sin θ) {=abs(sl):2} mit {vk} km/h hinauffährt, bremst nach einer Reaktionszeit von {tr} s. Auf ebener Straße liefert dieselbe Bremse eine Verzögerung von {a} m/s²; bergauf trägt die Hangabtriebskomponente (g·sinθ, g = 10 m/s²) zur Verzögerung bei. Beantworte die folgenden Fragen."))
      },
    ],
  });
})();
