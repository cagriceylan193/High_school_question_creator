// FİZİK · basınç (9) — aile44 açık uçlu kalıpları (K14 parti 41, issue #87, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır; g = 10 m/s², P₀ = 100 kPa.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile44.js) yeniden hesaplar.
//   kap-taban-kuvvet : farklı biçimli kaplarda taban basıncı, taban kuvveti ve sıvının ağırlığı
//   acik-manometre   : açık uçlu U manometresi ile gaz basıncı (P₀ ± ρgΔh)
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const OLC = (V, max, a, b) => a + (b - a) * Math.min(1, V / max);
  const OLCSIZ = (f) => f.text(170, 182, FC(f, "Şekil ölçekli değildir", "Figure not to scale", "Abbildung nicht maßstäblich"), { cls: "mut" });

  // ---- şekil: kap (sekil) + sağda bilgi listesi ----
  // o: {sekil, cls, not: [...], hEt}
  function kapFig(f, o) {
    const s = f.svg(340, 190);
    s.add(f.kapSekilleri({ x: 95, yb: 150, h: 112, sv: 0.8, cls: o.cls || "liq", kaplar: [{ sekil: o.sekil, w: 74 }], derinlik: { et: o.hEt } }));
    o.not.forEach((t, i) => s.add(f.text(200, 52 + 20 * i, t, { a: "start", halo: true })));
    s.add(OLCSIZ(f));
    return s;
  }

  // ======================= kap-taban-kuvvet =======================
  {
    const SEC = [L3("Taban kuvveti sıvının ağırlığından büyüktür.", "The force on the base is greater than the weight of the liquid.", "Die Kraft auf den Boden ist größer als das Gewicht der Flüssigkeit."),
      L3("Taban kuvveti sıvının ağırlığına eşittir.", "The force on the base equals the weight of the liquid.", "Die Kraft auf den Boden ist gleich dem Gewicht der Flüssigkeit."),
      L3("Taban kuvveti sıvının ağırlığından küçüktür.", "The force on the base is less than the weight of the liquid.", "Die Kraft auf den Boden ist kleiner als das Gewicht der Flüssigkeit.")];
    QB.add({
      id: "yazili-basinc-kap-taban-kuvvet-agirlik", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "basinc-kap-taban", type: "yazili", outcome: "FİZ.9.3.2",
      parts: [
        { kind: "number", points: 2, unit: U("Pa"), answer: "P", decimals: 0,
          partial: [{ points: 1, text: L3("Sıvı basıncı bağıntısını P = d · g · h olarak yazar.", "Writes the liquid-pressure relation P = d · g · h.", "Schreibt den Flüssigkeitsdruck P = d · g · h.") }],
          text: L3("Sıvının kabın tabanına yaptığı basınç kaç Pa'dır? (g = 10 m/s²)", "What pressure does the liquid exert on the base of the vessel, in Pa? (g = 10 m/s²)", "Welchen Druck übt die Flüssigkeit auf den Boden des Gefäßes aus, in Pa? (g = 10 m/s²)"),
          solution: L3("P = d · g · h = {=d*1000:0} kg/m³ · 10 m/s² · {=h/100:3} m = {P} Pa.", "P = d · g · h = {=d*1000:0} kg/m³ · 10 m/s² · {=h/100:3} m = {P} Pa.", "P = d · g · h = {=d*1000:0} kg/m³ · 10 m/s² · {=h/100:3} m = {P} Pa.") },
        { kind: "number", points: 2, unit: U("N"), answer: "F", decimals: 2,
          partial: [{ points: 1, text: L3("Kuvveti F = P · A ile kurar.", "Sets up the force as F = P · A.", "Setzt die Kraft als F = P · A an.") }],
          text: L3("Sıvının tabana uyguladığı kuvvet kaç N'dur? (Taban alanını m²'ye çevirmeyi unutmayınız.)", "How large is the force the liquid exerts on the base, in N? (Remember to convert the base area to m².)", "Wie groß ist die Kraft der Flüssigkeit auf den Boden, in N? (Rechnen Sie die Grundfläche in m² um.)"),
          solution: L3("A = {A} cm² = {=A/10000:4} m². F = P · A = {P} · {=A/10000:4} = {F} N.", "A = {A} cm² = {=A/10000:4} m². F = P · A = {P} · {=A/10000:4} = {F} N.", "A = {A} cm² = {=A/10000:4} m². F = P · A = {P} · {=A/10000:4} = {F} N.") },
        { kind: "number", points: 1, unit: U("N"), answer: "G", decimals: 2,
          text: L3("Kaptaki sıvının ağırlığı kaç N'dur?", "How large is the weight of the liquid in the vessel, in N?", "Wie groß ist das Gewicht der Flüssigkeit im Gefäß, in N?"),
          solution: L3("G = m · g = {=m/1000:3} kg · 10 m/s² = {G} N.", "G = m · g = {=m/1000:3} kg · 10 m/s² = {G} N.", "G = m · g = {=m/1000:3} kg · 10 m/s² = {G} N.") },
        { kind: "select", points: 1,
          text: L3("Taban kuvveti ile sıvının ağırlığı arasındaki ilişki nedir?", "What is the relation between the force on the base and the weight of the liquid?", "Wie verhalten sich die Kraft auf den Boden und das Gewicht der Flüssigkeit zueinander?"),
          options: SEC, answer: "cmp",
          solution: L3("F = {F} N, G = {G} N. {if:cmp == 1|F > G: kap yukarı doğru daraldığı için duvarlar sıvıya aşağı yönlü kuvvet uygular; sıvının bir kısmı duvarlar tarafından taşınır.|{if:cmp == 2|F = G: kabın duvarları dik olduğundan duvarlar sıvının ağırlığını taşımaz.|F < G: kap yukarı doğru genişlediği için sıvının ağırlığının bir kısmını duvarlar taşır.}}",
            "F = {F} N, G = {G} N. {if:cmp == 1|F > G: the vessel narrows upward, so the walls push down on the liquid; part of the liquid's weight is carried by the walls.|{if:cmp == 2|F = G: the walls are vertical, so they carry none of the liquid's weight.|F < G: the vessel widens upward, so the walls carry part of the liquid's weight.}}",
            "F = {F} N, G = {G} N. {if:cmp == 1|F > G: das Gefäß verengt sich nach oben, die Wände drücken nach unten auf die Flüssigkeit; ein Teil des Gewichts wird von den Wänden getragen.|{if:cmp == 2|F = G: die Wände sind senkrecht und tragen nichts vom Gewicht der Flüssigkeit.|F < G: das Gefäß weitet sich nach oben, die Wände tragen einen Teil des Gewichts der Flüssigkeit.}}") },
        { kind: "text", points: 2,
          text: L3("Taban basıncının neden kabın biçimine değil yalnız sıvının özkütlesine ve derinliğine bağlı olduğunu açıklayınız.", "Explain why the pressure on the base depends only on the density and depth of the liquid, not on the shape of the vessel.", "Erklären Sie, warum der Druck auf den Boden nur von Dichte und Tiefe der Flüssigkeit abhängt und nicht von der Form des Gefäßes."),
          model: L3("Sıvı basıncı, o noktanın üstündeki sıvı sütununun ağırlığından gelir: P = d · g · h. Aynı derinlikte ve aynı sıvıda sütunun yüksekliği aynıdır; kabın genişliği ya da biçimi basıncı değiştirmez, yalnızca sıvının toplam ağırlığını değiştirir.", "Liquid pressure comes from the weight of the liquid column above the point: P = d · g · h. At the same depth in the same liquid the column height is the same; the width or shape of the vessel changes only the total weight of the liquid, not the pressure.", "Der Flüssigkeitsdruck stammt vom Gewicht der Flüssigkeitssäule über dem Punkt: P = d · g · h. Bei gleicher Tiefe in derselben Flüssigkeit ist die Säulenhöhe gleich; Breite oder Form des Gefäßes ändern nur das Gesamtgewicht, nicht den Druck."),
          rubric: [
            { points: 1, text: L3("P = d · g · h bağıntısını ya da sıvı sütununun ağırlığını kullanır.", "Uses P = d · g · h or the weight of the liquid column.", "Verwendet P = d · g · h oder das Gewicht der Flüssigkeitssäule.") },
            { points: 1, text: L3("Kap biçiminin yalnız toplam sıvı ağırlığını değiştirdiğini, basıncı değiştirmediğini belirtir.", "States that the shape changes only the total weight, not the pressure.", "Gibt an, dass die Form nur das Gesamtgewicht ändert, nicht den Druck.") },
          ] },
      ],
      scenarios: [
        { // k1 silindir, su
          vars: { h: { values: [10, 12, 15, 20] }, A: { values: [20, 25, 30, 40] }, d: 1, P: "100 * d * h", F: "P * A / 10000", m: "round(d * A * h)", G: "m / 100", cmp: 2 },
          figure: (v, f) => kapFig(f, { sekil: "silindir", hEt: "h = " + f.$("h") + " cm", not: [FC(f, "su", "water", "Wasser"), "d = " + f.n(1) + " g/cm³", "A = " + f.$("A") + " cm²", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Dik duvarlı silindirik bir kapta {h} cm yüksekliğinde su var. Kabın taban alanı {A} cm², içindeki suyun kütlesi {m} g'dır. Suyun özkütlesi 1 g/cm³'tür.", "A cylindrical vessel with vertical walls contains water {h} cm deep. The base area is {A} cm² and the mass of the water is {m} g. The density of water is 1 g/cm³.", "Ein zylindrisches Gefäß mit senkrechten Wänden enthält Wasser {h} cm hoch. Die Grundfläche beträgt {A} cm², die Masse des Wassers {m} g. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k2 koni (üst dar), zeytinyağı
          vars: { h: { values: [10, 15, 20] }, A: { values: [25, 30, 40, 50] }, d: 0.8, P: "100 * d * h", F: "P * A / 10000", m: "round(0.6 * d * A * h)", G: "m / 100", cmp: 1 },
          figure: (v, f) => kapFig(f, { sekil: "koni", cls: "liq2", hEt: "h = " + f.$("h") + " cm", not: [FC(f, "zeytinyağı", "olive oil", "Olivenöl"), "d = " + f.n(0.8) + " g/cm³", "A = " + f.$("A") + " cm²", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Yukarı doğru daralan huni biçimli bir kapta {h} cm yüksekliğinde zeytinyağı (özkütlesi 0,8 g/cm³) var. Kabın taban alanı {A} cm², içindeki yağın kütlesi {m} g'dır.", "A funnel-shaped vessel narrowing upward contains olive oil (density 0.8 g/cm³) {h} cm deep. The base area is {A} cm² and the mass of the oil is {m} g.", "Ein nach oben verengtes, trichterförmiges Gefäß enthält Olivenöl (Dichte 0,8 g/cm³) {h} cm hoch. Die Grundfläche beträgt {A} cm², die Masse des Öls {m} g.")),
        },
        { // k3 ters (üst geniş), tuzlu su
          vars: { h: { values: [10, 15, 20] }, A: { values: [8, 10, 12] }, d: 1.2, P: "100 * d * h", F: "P * A / 10000", m: "round(2.5 * d * A * h)", G: "m / 100", cmp: 3 },
          figure: (v, f) => kapFig(f, { sekil: "ters", hEt: "h = " + f.$("h") + " cm", not: [FC(f, "tuzlu su", "salt water", "Salzwasser"), "d = " + f.n(1.2) + " g/cm³", "A = " + f.$("A") + " cm²", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Yukarı doğru genişleyen bir deney kabında {h} cm yüksekliğinde tuzlu su (özkütlesi 1,2 g/cm³) var. Kabın taban alanı {A} cm², içindeki tuzlu suyun kütlesi {m} g'dır.", "A laboratory vessel widening upward contains salt water (density 1.2 g/cm³) {h} cm deep. The base area is {A} cm² and the mass of the salt water is {m} g.", "Ein sich nach oben weitendes Laborgefäß enthält Salzwasser (Dichte 1,2 g/cm³) {h} cm hoch. Die Grundfläche beträgt {A} cm², die Masse des Salzwassers {m} g.")),
        },
        { // k4 boyun, benzin
          vars: { h: { values: [10, 15, 20] }, A: { values: [20, 30, 40] }, d: 0.7, P: "100 * d * h", F: "P * A / 10000", m: "round(0.7 * d * A * h)", G: "m / 100", cmp: 1 },
          figure: (v, f) => kapFig(f, { sekil: "boyun", cls: "liq2", hEt: "h = " + f.$("h") + " cm", not: [FC(f, "benzin", "petrol", "Benzin"), "d = " + f.n(0.7) + " g/cm³", "A = " + f.$("A") + " cm²", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Dar boyunlu bir şişede, tabandan ölçülen {h} cm yüksekliğe kadar benzin (özkütlesi 0,7 g/cm³) var. Şişenin taban alanı {A} cm², içindeki benzinin kütlesi {m} g'dır.", "A narrow-necked bottle contains petrol (density 0.7 g/cm³) up to a height of {h} cm measured from the base. The base area is {A} cm² and the mass of the petrol is {m} g.", "Eine Flasche mit engem Hals enthält Benzin (Dichte 0,7 g/cm³) bis zu einer Höhe von {h} cm über dem Boden. Die Grundfläche beträgt {A} cm², die Masse des Benzins {m} g.")),
        },
        { // k5 iki sıvılı dikdörtgen akvaryum
          vars: { h1: { values: [6, 8, 10] }, h2: { values: [4, 5, 6] }, A: { values: [100, 150, 200] }, h: "h1 + h2", r1: 1, r2: 0.8, P: "100 * (r1 * h1 + r2 * h2)", F: "P * A / 10000", m: "round(A * (r1 * h1 + r2 * h2))", G: "m / 100", d: "(r1 * h1 + r2 * h2) / h", cmp: 2 },
          figure: (v, f) => { const s = f.svg(340, 190); s.add(f.kapSivi(100, 36, 100, 112, OLC(v.h1, 10, 52, 68), { kind: "akvaryum", cls: "liq", cls2: "liq2", lh2: OLC(v.h2, 6, 26, 36) }), f.dimV(92, 36 + 112 - OLC(v.h1, 10, 52, 68) - OLC(v.h2, 6, 26, 36), 148, "h = " + f.$("h") + " cm", true, true));
            ["A = " + f.$("A") + " cm²", "m = " + f.$("m") + " g", FC(f, "alt: su, " + f.$("h1") + " cm", "lower: water, " + f.$("h1") + " cm", "unten: Wasser, " + f.$("h1") + " cm"), FC(f, "üst: yağ, " + f.$("h2") + " cm", "upper: oil, " + f.$("h2") + " cm", "oben: Öl, " + f.$("h2") + " cm")].forEach((t, i) => s.add(f.text(212, 56 + 20 * i, t, { a: "start", halo: true })));
            return s.add(OLCSIZ(f)); },
          text: X((w) => w("Dik duvarlı dikdörtgen prizma biçimli bir akvaryumda {h1} cm yüksekliğinde su (1 g/cm³) ve onun üstünde {h2} cm yüksekliğinde yağ (0,8 g/cm³) tabakası var; sıvılar karışmıyor. Taban alanı {A} cm², iki sıvının toplam kütlesi {m} g'dır. Basıncı iki tabakanın toplamı olarak hesaplayınız.", "A rectangular aquarium with vertical walls holds a layer of water (1 g/cm³) {h1} cm deep with a layer of oil (0.8 g/cm³) {h2} cm deep on top; the liquids do not mix. The base area is {A} cm² and the total mass of the two liquids is {m} g. Calculate the pressure as the sum of both layers.", "Ein quaderförmiges Aquarium mit senkrechten Wänden enthält eine {h1} cm hohe Wasserschicht (1 g/cm³) und darüber eine {h2} cm hohe Ölschicht (0,8 g/cm³); die Flüssigkeiten mischen sich nicht. Die Grundfläche beträgt {A} cm², die Gesamtmasse beider Flüssigkeiten {m} g. Berechnen Sie den Druck als Summe beider Schichten.")),
        },
      ],
    });
  }

  // ---- şekil: açık uçlu U manometresi; gaz kabı solda, sağ kol açık ----
  // o: {cls (manometre sıvısı: liq | liq2 | liq3), sg (+1: gaz tarafında seviye düşük; −1: yüksek), dpx (seviye farkı px), dEt, kap: {tur, et}, not}
  function manFig(f, o) {
    const s = f.svg(340, 230), x1 = 83, x2 = 183, mid = 112, yL = mid + o.sg * o.dpx / 2, yR = mid - o.sg * o.dpx / 2, st = { liq: "liq-stroke", liq2: "liq2-stroke", liq3: "liq3-stroke" }[o.cls];
    s.add(f.uTube({ x1, x2, yb: 160, top: 44, yLA: yL, yRA: yR, A: st }));
    const k = o.kap;
    if (k.tur === "kure") s.add(f.circle(x1, 22, 18, "obj"), f.text(x1, 22, k.et, { size: 11 }));
    else s.add(f.rect(x1 - 36, 8, 72, 28, "obj", k.tur === "tup" ? 12 : 3), f.text(x1, 22, k.et, { size: 11 }));
    s.add(f.line(x1 - 13, k.tur === "kure" ? 36 : 36, x1 - 13, 44), f.line(x1 + 13, 36, x1 + 13, 44), f.text(x2, 30, "P₀", { cls: "mut" }));
    const yH = Math.min(yL, yR), yD = Math.max(yL, yR);
    s.add(f.dashed(x1 + 13, yD, 238, yD), f.dashed(x2 + 13, yH, 238, yH), f.dimV(232, yH, yD, o.dEt, false, true));
    o.not.forEach((t, i) => s.add(f.text(236, 20 + 18 * i, t, { a: "start", halo: true, size: 12 })));
    return s;
  }

  // ======================= acik-manometre =======================
  {
    const SEC = [L3("Gaz basıncı açık hava basıncından büyüktür.", "The gas pressure is greater than atmospheric pressure.", "Der Gasdruck ist größer als der Luftdruck."),
      L3("Gaz basıncı açık hava basıncına eşittir.", "The gas pressure equals atmospheric pressure.", "Der Gasdruck ist gleich dem Luftdruck."),
      L3("Gaz basıncı açık hava basıncından küçüktür.", "The gas pressure is less than atmospheric pressure.", "Der Gasdruck ist kleiner als der Luftdruck.")];
    QB.add({
      id: "yazili-basinc-acik-manometre-gaz-basinci", subject: "fizik", topic: "basinc", grade: 9, level: 3,
      aile: "basinc-acik-manometre", type: "yazili", outcome: "FİZ.9.3.4",
      parts: [
        { kind: "number", points: 2, unit: U("kPa"), answer: "dp", decimals: 2,
          partial: [{ points: 1, text: L3("Seviye farkından kaynaklanan basıncı ΔP = d · g · Δh ile yazar.", "Writes the pressure due to the level difference as ΔP = d · g · Δh.", "Schreibt den Druck durch den Höhenunterschied als ΔP = d · g · Δh.") }],
          text: L3("Kollardaki sıvı seviyeleri arasındaki fark kaç kPa'lık basınç farkına karşılık gelir? (g = 10 m/s²)", "What pressure difference, in kPa, corresponds to the level difference between the arms? (g = 10 m/s²)", "Welchem Druckunterschied in kPa entspricht der Höhenunterschied zwischen den Schenkeln? (g = 10 m/s²)"),
          solution: L3("ΔP = d · g · Δh = {=d*1000:0} kg/m³ · 10 m/s² · {=dh/100:3} m = {=dp*1000:0} Pa = {dp} kPa.", "ΔP = d · g · Δh = {=d*1000:0} kg/m³ · 10 m/s² · {=dh/100:3} m = {=dp*1000:0} Pa = {dp} kPa.", "ΔP = d · g · Δh = {=d*1000:0} kg/m³ · 10 m/s² · {=dh/100:3} m = {=dp*1000:0} Pa = {dp} kPa.") },
        { kind: "number", points: 3, unit: U("kPa"), answer: "Pg", decimals: 2,
          partial: [{ points: 1, text: L3("Gaz tarafındaki seviyenin düşük/yüksek olmasından basıncın P₀'dan büyük/küçük olduğunu belirler.", "Decides from the lower/higher level on the gas side whether the pressure is above/below P₀.", "Entscheidet aus dem niedrigeren/höheren Stand auf der Gasseite, ob der Druck über/unter P₀ liegt.") }, { points: 1, text: L3("Gaz basıncını P₀ ± ΔP olarak yazar.", "Writes the gas pressure as P₀ ± ΔP.", "Schreibt den Gasdruck als P₀ ± ΔP.") }],
          text: L3("Kaptaki gazın basıncı kaç kPa'dır? (Açık hava basıncı P₀ = 100 kPa)", "What is the pressure of the gas in the container, in kPa? (Atmospheric pressure P₀ = 100 kPa)", "Wie groß ist der Druck des Gases im Behälter, in kPa? (Luftdruck P₀ = 100 kPa)"),
          solution: L3("{if:sg == 1|Gaz tarafındaki sıvı yüzeyi daha aşağıda, yani gaz sıvıyı aşağı itiyor: P_gaz = P₀ + ΔP = 100 + {dp} = {Pg} kPa.|Gaz tarafındaki sıvı yüzeyi daha yukarıda, yani dış hava sıvıyı daha çok itiyor: P_gaz = P₀ − ΔP = 100 − {dp} = {Pg} kPa.}", "{if:sg == 1|The liquid surface on the gas side is lower, so the gas pushes the liquid down: P_gas = P₀ + ΔP = 100 + {dp} = {Pg} kPa.|The liquid surface on the gas side is higher, so the outside air pushes harder: P_gas = P₀ − ΔP = 100 − {dp} = {Pg} kPa.}", "{if:sg == 1|Der Flüssigkeitsspiegel auf der Gasseite ist tiefer, das Gas drückt also die Flüssigkeit nach unten: P_Gas = P₀ + ΔP = 100 + {dp} = {Pg} kPa.|Der Spiegel auf der Gasseite ist höher, die Außenluft drückt also stärker: P_Gas = P₀ − ΔP = 100 − {dp} = {Pg} kPa.}") },
        { kind: "select", points: 1,
          text: L3("Gazın basıncı ile açık hava basıncı arasındaki ilişki nedir?", "What is the relation between the gas pressure and atmospheric pressure?", "Wie verhalten sich Gasdruck und Luftdruck zueinander?"),
          options: SEC, answer: "cmp",
          solution: L3("Gaz tarafındaki seviye {if:sg == 1|daha aşağıda|daha yukarıda} olduğundan gaz basıncı açık hava basıncından {if:sg == 1|büyüktür|küçüktür}.", "The level on the gas side is {if:sg == 1|lower|higher}, so the gas pressure is {if:sg == 1|greater|less} than atmospheric pressure.", "Der Stand auf der Gasseite ist {if:sg == 1|tiefer|höher}, daher ist der Gasdruck {if:sg == 1|größer|kleiner} als der Luftdruck.") },
        { kind: "text", points: 2,
          text: L3("Kaptaki gaz ısıtılırsa (hacmi değişmeden) kollardaki seviye farkı nasıl değişir? Nedenini açıklayınız.", "How does the level difference between the arms change if the gas in the container is heated (at constant volume)? Explain why.", "Wie ändert sich der Höhenunterschied zwischen den Schenkeln, wenn das Gas im Behälter (bei konstantem Volumen) erhitzt wird? Begründen Sie."),
          model: L3("Isıtılınca gazın basıncı artar. Basınç farkı ΔP = d · g · Δh büyüyeceğinden, gaz tarafındaki sıvı daha çok aşağı itilir; seviye farkı artar (başlangıçta gaz basıncı P₀'dan küçükse önce azalıp sonra ters yönde artabilir).", "Heating raises the gas pressure. Since ΔP = d · g · Δh grows, the liquid on the gas side is pushed down further and the level difference increases (if the gas started below P₀, it first decreases and may then grow in the opposite direction).", "Beim Erhitzen steigt der Gasdruck. Da ΔP = d · g · Δh wächst, wird die Flüssigkeit auf der Gasseite weiter nach unten gedrückt, der Höhenunterschied nimmt zu (lag das Gas zunächst unter P₀, nimmt er erst ab und kann dann in Gegenrichtung wachsen)."),
          rubric: [
            { points: 1, text: L3("Isıtılan gazın basıncının arttığını belirtir.", "States that the heated gas's pressure rises.", "Gibt an, dass der Druck des erhitzten Gases steigt.") },
            { points: 1, text: L3("Basınç farkının seviye farkıyla (d · g · Δh) orantılı olduğunu kullanarak seviye farkının arttığı sonucuna varır.", "Uses that the pressure difference is proportional to the level difference (d · g · Δh) and concludes that it increases.", "Nutzt die Proportionalität von Druck- und Höhenunterschied (d · g · Δh) und folgert, dass der Höhenunterschied zunimmt.") },
          ] },
      ],
      scenarios: [
        { // k1 su manometresi, basketbol topu (gaz basıncı büyük)
          vars: { dh: { values: [15, 20, 25, 30] }, d: 1, sg: 1, dp: "d * dh / 10", Pg: "100 + dp", cmp: 1 },
          figure: (v, f) => manFig(f, { cls: "liq", sg: 1, dpx: OLC(v.dh, 30, 26, 52), dEt: f.$("dh") + " cm", kap: { tur: "kure", et: FC(f, "top", "ball", "Ball") }, not: [FC(f, "su", "water", "Wasser"), "d = " + f.n(1) + " g/cm³"] }),
          text: X((w) => w("Bir basketbol topunun iç basıncı, ucu açık U biçimli su manometresiyle ölçülüyor. Topa bağlı koldaki su yüzeyi, açık koldakinden {dh} cm aşağıdadır. Suyun özkütlesi 1 g/cm³'tür.", "The inner pressure of a basketball is measured with an open-ended U water manometer. The water surface in the arm connected to the ball is {dh} cm below that in the open arm. The density of water is 1 g/cm³.", "Der Innendruck eines Basketballs wird mit einem einseitig offenen U-Wassermanometer gemessen. Der Wasserspiegel im Schenkel am Ball liegt {dh} cm unter dem im offenen Schenkel. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k2 cıva manometresi, kapalı gaz tüpü (büyük)
          vars: { dh: { values: [5, 8, 10, 15] }, d: 13.6, sg: 1, dp: "d * dh / 10", Pg: "100 + dp", cmp: 1 },
          figure: (v, f) => manFig(f, { cls: "liq3", sg: 1, dpx: OLC(v.dh, 15, 20, 50), dEt: f.$("dh") + " cm", kap: { tur: "tup", et: FC(f, "gaz tüpü", "gas tank", "Gasflasche") }, not: [FC(f, "cıva", "mercury", "Quecksilber"), "d = " + f.n(13.6) + " g/cm³"] }),
          text: X((w) => w("Kapalı bir gaz tüpünün basıncı, ucu açık cıvalı bir U manometresiyle ölçülüyor. Tüpe bağlı koldaki cıva, açık koldakinden {dh} cm daha aşağıda. Cıvanın özkütlesi 13,6 g/cm³'tür.", "The pressure of a closed gas tank is measured with an open-ended mercury U manometer. The mercury in the arm connected to the tank is {dh} cm lower than in the open arm. The density of mercury is 13.6 g/cm³.", "Der Druck einer geschlossenen Gasflasche wird mit einem einseitig offenen Quecksilber-U-Manometer gemessen. Das Quecksilber im Schenkel an der Flasche steht {dh} cm tiefer als im offenen Schenkel. Die Dichte von Quecksilber beträgt 13,6 g/cm³.")),
        },
        { // k3 su manometresi, vakumlanan kap (gaz basıncı küçük)
          vars: { dh: { values: [20, 30, 40, 50] }, d: 1, sg: -1, dp: "d * dh / 10", Pg: "100 - dp", cmp: 3 },
          figure: (v, f) => manFig(f, { cls: "liq", sg: -1, dpx: OLC(v.dh, 50, 24, 52), dEt: f.$("dh") + " cm", kap: { tur: "kutu", et: FC(f, "kavanoz", "jar", "Glas") }, not: [FC(f, "su", "water", "Wasser"), "d = " + f.n(1) + " g/cm³"] }),
          text: X((w) => w("Havası kısmen boşaltılmış bir cam kavanozun basıncı, ucu açık U biçimli bir su manometresiyle ölçülüyor. Kavanoza bağlı koldaki su yüzeyi, açık koldakinden {dh} cm yukarıdadır. Suyun özkütlesi 1 g/cm³'tür.", "The pressure of a glass jar from which some air has been removed is measured with an open-ended U water manometer. The water surface in the arm connected to the jar is {dh} cm above that in the open arm. The density of water is 1 g/cm³.", "Der Druck in einem teilweise leergepumpten Glas wird mit einem einseitig offenen U-Wassermanometer gemessen. Der Wasserspiegel im Schenkel am Glas liegt {dh} cm über dem im offenen Schenkel. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k4 yağ manometresi, gaz sobası borusu (büyük, küçük fark)
          vars: { dh: { values: [10, 15, 20, 25] }, d: 0.8, sg: 1, dp: "d * dh / 10", Pg: "100 + dp", cmp: 1 },
          figure: (v, f) => manFig(f, { cls: "liq2", sg: 1, dpx: OLC(v.dh, 25, 26, 52), dEt: f.$("dh") + " cm", kap: { tur: "tup", et: FC(f, "gaz hattı", "gas line", "Gasleitung") }, not: [FC(f, "yağ", "oil", "Öl"), "d = " + f.n(0.8) + " g/cm³"] }),
          text: X((w) => w("Bir doğalgaz hattının basıncı, ucu açık U biçimli ve içinde yağ (özkütlesi 0,8 g/cm³) bulunan hassas bir manometreyle ölçülüyor. Hatta bağlı koldaki yağ yüzeyi, açık koldakinden {dh} cm aşağıdadır.", "The pressure of a natural-gas line is measured with a sensitive open-ended U manometer containing oil (density 0.8 g/cm³). The oil surface in the arm connected to the line is {dh} cm below that in the open arm.", "Der Druck einer Erdgasleitung wird mit einem empfindlichen einseitig offenen U-Manometer mit Öl (Dichte 0,8 g/cm³) gemessen. Der Ölspiegel im Schenkel an der Leitung liegt {dh} cm unter dem im offenen Schenkel.")),
        },
        { // k5 cıva manometresi, emilmiş şişe (küçük)
          vars: { dh: { values: [10, 15, 20, 25] }, d: 13.6, sg: -1, dp: "d * dh / 10", Pg: "100 - dp", cmp: 3 },
          figure: (v, f) => manFig(f, { cls: "liq3", sg: -1, dpx: OLC(v.dh, 25, 22, 50), dEt: f.$("dh") + " cm", kap: { tur: "kutu", et: FC(f, "şişe", "flask", "Kolben") }, not: [FC(f, "cıva", "mercury", "Quecksilber"), "d = " + f.n(13.6) + " g/cm³"] }),
          text: X((w) => w("İçindeki hava bir pompayla emilmiş bir şişenin basıncı, ucu açık cıvalı bir U manometresiyle ölçülüyor. Şişeye bağlı koldaki cıva, açık koldakinden {dh} cm daha yukarıda. Cıvanın özkütlesi 13,6 g/cm³'tür.", "The pressure of a flask whose air has been pumped out is measured with an open-ended mercury U manometer. The mercury in the arm connected to the flask is {dh} cm higher than in the open arm. The density of mercury is 13.6 g/cm³.", "Der Druck eines Kolbens, dessen Luft abgepumpt wurde, wird mit einem einseitig offenen Quecksilber-U-Manometer gemessen. Das Quecksilber im Schenkel am Kolben steht {dh} cm höher als im offenen Schenkel. Die Dichte von Quecksilber beträgt 13,6 g/cm³.")),
        },
      ],
    });
  }
})();
