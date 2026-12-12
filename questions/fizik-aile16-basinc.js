// FİZİK · basınç (10) — aile-16 kalıpları (K14 parti 13, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile16-basinc.js) yeniden hesaplar.
//   Aile "atmosfer-kuvvet" (yüzeyin iki yanındaki basınç farkı, net kuvvet): kolay + açık uçlu
//   Aile "piston-gaz" (pistonla kapatılmış gazın basıncı): kolay + açık uçlu
//   Aile "derinlik-grafik" (basınç–derinlik grafiği): kolay + açık uçlu
// g = 10 m/s², açık hava basıncı 100 kPa (10^5 Pa), π = 3 (kavanoz kapağı kurgularında).
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));
  const SEC3 = [L3("Artar.", "It increases.", "Sie nimmt zu."), L3("Azalır.", "It decreases.", "Sie nimmt ab."), L3("Değişmez.", "It does not change.", "Sie bleibt gleich.")];

  // ---- şekiller ----
  // vantuz: yüzey alanına göre boyutlu; etiketler yanda
  function vanFig(f, o) {
    const s = f.svg(340, 150), w = 24 + 0.7 * o.A;
    s.add(f.vantuz(60, 76, w, { kuvvet: o.F ? { et: o.F, L: 56 } : undefined }));
    (o.not || []).forEach(([t, x, y]) => s.add(f.text(x, y, t, { a: "start", halo: true })));
    return s;
  }
  // kapaklı kap (üst kapak): kapak genişliği alanla orantılı; oklar basınçla orantılı
  function kapFig(f, o) {
    const s = f.svg(340, 170), w = o.w ?? 110;
    s.add(f.kapakliKap(60, 60, w, 80, { kapak: "ust", kavanoz: o.kavanoz, dis: { et: o.dEt, L: o.dL }, ic: { et: o.iEt, L: o.iL }, ad: o.ad }));
    return s;
  }
  // oda/kabin (yan pencere ya da kapı)
  function yanFig(f, o) {
    const s = f.svg(340, 160);
    s.add(f.kapakliKap(40, 30, 150, 100, { kapak: "sag", pencere: true, dis: { et: o.dEt, L: o.dL }, ic: { et: o.iEt, L: o.iL }, ad: o.ad }));
    return s;
  }

  // ======================= AİLE A: atmosfer-kuvvet =======================
  const AILE_A = "atmosfer-kuvvet";

  // ---------- A1) KOLAY ----------
  {
    QB.add({
      id: "fiz10-basinc-atmosfer-kuvvet", subject: "fizik", topic: "basinc", grade: 10, level: 1,
      aile: AILE_A, unit: U("N"), decimals: 0,
      scenarios: [
        { // k1 tam vakumlu vantuz
          vars: { A: { values: [20, 30, 40, 50] } },
          answer: "10 * A",
          distractors: ["100 * A", "A", "A / 10", "5 * A", "20 * A"],
          figure: (v, f) => vanFig(f, { A: v.A, F: "F", not: [["A = " + f.$("A") + " cm²", 200, 40], [FC(f, "içi vakum", "vacuum inside", "innen Vakuum"), 200, 112]] }),
          text: X((w) => w("Yüzey alanı {A} cm² olan, içindeki hava tamamen boşaltılmış bir vantuz düzgün bir duvara yapıştırılıyor. Vantuzu duvardan ayırmak için duvara dik doğrultuda uygulanması gereken en küçük kuvvet kaç N'dur? (Açık hava basıncı 100 kPa; vantuzun kütlesi ve esnekliği önemsizdir.)",
            "A suction cup with a surface area of {A} cm², from which all the air has been removed, is pressed onto a smooth wall. What is the smallest force, perpendicular to the wall, needed to pull the cup off the wall, in N? (Atmospheric pressure 100 kPa; ignore the mass and elasticity of the cup.)",
            "Ein Saugnapf mit {A} cm² Fläche, aus dem die Luft vollständig entfernt wurde, haftet an einer glatten Wand. Welche kleinste Kraft senkrecht zur Wand ist nötig, um den Saugnapf von der Wand zu lösen, in N? (Luftdruck 100 kPa; Masse und Elastizität des Napfes vernachlässigen.)")),
          steps: X((w) => [
            w("Vantuzun içinde basınç yok; dıştan 100 kPa = 10⁵ Pa basınç vantuzu duvara bastırır. A = {A} cm² = {=A/10000:4} m².", "There is no pressure inside; the outside air at 100 kPa = 10⁵ Pa presses the cup against the wall. A = {A} cm² = {=A/10000:4} m².", "Innen herrscht kein Druck; die Außenluft mit 100 kPa = 10⁵ Pa drückt den Napf an die Wand. A = {A} cm² = {=A/10000:4} m²."),
            w("F = P · A = 10⁵ · {=A/10000:4} = {=10*A:0} N.", "F = P · A = 10⁵ · {=A/10000:4} = {=10*A:0} N.", "F = P · A = 10⁵ · {=A/10000:4} = {=10*A:0} N."),
          ]),
        },
        { // k2 kısmi vakumlu kutunun kapağı
          vars: { Pi: { values: [20, 40, 50, 60] }, A: { values: [50, 100, 150, 200] } },
          answer: "(100 - Pi) * A / 10",
          distractors: ["Pi * A / 10", "100 * A / 10", "(100 + Pi) * A / 10", "(100 - Pi) * A", "(100 - Pi) * A / 100"],
          figure: (v, f) => kapFig(f, { w: 40 + 0.5 * v.A, dEt: "100 kPa", dL: 36, iEt: f.$("Pi") + " kPa", iL: 36 * v.Pi / 100, ad: "A = " + f.$("A") + " cm²" }),
          text: X((w) => w("İçindeki hava kısmen boşaltılan kapalı bir kutunun içindeki basınç {Pi} kPa'a düşürülmüştür. Kutunun alanı {A} cm² olan kapağını kaldırmak için gereken en küçük kuvvet kaç N'dur? (Dış basınç 100 kPa; kapağın ağırlığı önemsizdir.)",
            "The pressure inside a closed box from which some air has been removed is reduced to {Pi} kPa. What is the smallest force needed to lift its lid, which has an area of {A} cm², in N? (Outside pressure 100 kPa; ignore the weight of the lid.)",
            "In einer verschlossenen Kiste, aus der teilweise Luft entfernt wurde, beträgt der Druck nur noch {Pi} kPa. Welche kleinste Kraft ist nötig, um den Deckel mit {A} cm² Fläche anzuheben, in N? (Außendruck 100 kPa; Gewicht des Deckels vernachlässigen.)")),
          steps: X((w) => [
            w("Kapağı dıştan aşağı 100 kPa, içten yukarı {Pi} kPa basınç iter; basınç farkı {=100-Pi:0} kPa = {=(100-Pi)*1000:0} Pa.", "The outside pushes the lid down at 100 kPa and the inside pushes it up at {Pi} kPa; the pressure difference is {=100-Pi:0} kPa = {=(100-Pi)*1000:0} Pa.", "Außen drückt der Deckel nach unten mit 100 kPa, innen nach oben mit {Pi} kPa; der Druckunterschied beträgt {=100-Pi:0} kPa = {=(100-Pi)*1000:0} Pa."),
            w("F = ΔP · A = {=(100-Pi)*1000:0} · {=A/10000:4} = {=(100-Pi)*A/10:0} N.", "F = ΔP · A = {=(100-Pi)*1000:0} · {=A/10000:4} = {=(100-Pi)*A/10:0} N.", "F = ΔP · A = {=(100-Pi)*1000:0} · {=A/10000:4} = {=(100-Pi)*A/10:0} N."),
          ]),
        },
        { // k3 ters: tutma kuvvetinden vantuz alanı
          vars: { F: { values: [100, 150, 200, 300, 400] } },
          unit: U("cm²"),
          answer: "F / 10",
          distractors: ["F / 100", "F / 20", "F / 5", "F / 8", "F / 12"],
          figure: (v, f) => vanFig(f, { A: v.F / 10, F: f.$("F") + " N", not: [["A = ?", 200, 40], [FC(f, "içi vakum", "vacuum inside", "innen Vakuum"), 200, 112]] }),
          text: X((w) => w("İçindeki havası tamamen boşaltılmış bir vantuzu duvardan koparmak için duvara dik doğrultuda en az {F} N'luk kuvvet gerekiyor. Vantuzun duvara yapıştığı yüzeyin alanı kaç cm²'dir? (Açık hava basıncı 100 kPa.)",
            "At least {F} N, perpendicular to the wall, is needed to tear off a suction cup from which all the air has been removed. What is the area of the surface with which the cup sticks to the wall, in cm²? (Atmospheric pressure 100 kPa.)",
            "Um einen Saugnapf, aus dem die Luft vollständig entfernt wurde, von der Wand zu reißen, sind mindestens {F} N senkrecht zur Wand nötig. Wie groß ist die Fläche, mit der der Napf an der Wand haftet, in cm²? (Luftdruck 100 kPa.)")),
          steps: X((w) => [
            w("F = P · A bağıntısından A = F / P = {F} / 100 000 = {=F/100000:5} m².", "From F = P · A: A = F / P = {F} / 100 000 = {=F/100000:5} m².", "Aus F = P · A: A = F / P = {F} / 100 000 = {=F/100000:5} m²."),
            w("1 m² = 10 000 cm² olduğundan A = {=F/10:0} cm².", "Since 1 m² = 10 000 cm², A = {=F/10:0} cm².", "Wegen 1 m² = 10 000 cm² ist A = {=F/10:0} cm²."),
          ]),
        },
        { // k4 fırtınada pencere
          vars: { Pd: { values: [94, 95, 96, 97, 98] }, A: { values: [0.5, 1, 1.5, 2] } },
          answer: "(100 - Pd) * A * 1000",
          distractors: ["(100 - Pd) * A", "Pd * A * 1000", "(100 - Pd) * 1000", "(100 - Pd) * A * 100", "100 * A * 1000"],
          figure: (v, f) => yanFig(f, { dEt: f.$("Pd") + " kPa", dL: 36 * v.Pd / 100, iEt: "100 kPa", iL: 36, ad: "A = " + f.$("A") + " m²" }),
          text: X((w) => w("Bir fırtına sırasında dışarıdaki hava basıncı {Pd} kPa'a düşüyor; kapalı bir odanın içindeki basınç ise 100 kPa'da kalıyor. Odanın alanı {A} m² olan penceresine etki eden net basınç kuvveti kaç N'dur?",
            "During a storm the air pressure outside drops to {Pd} kPa, while the pressure inside a closed room stays at 100 kPa. How large is the net pressure force on the room's window, whose area is {A} m², in N?",
            "Bei einem Sturm sinkt der Luftdruck draußen auf {Pd} kPa, während der Druck in einem geschlossenen Raum bei 100 kPa bleibt. Wie groß ist die resultierende Druckkraft auf das Fenster des Raums mit {A} m² Fläche, in N?")),
          steps: X((w) => [
            w("Basınç farkı ΔP = 100 − {Pd} = {=100-Pd:0} kPa = {=(100-Pd)*1000:0} Pa; kuvvet içten dışarıya doğrudur.", "Pressure difference ΔP = 100 − {Pd} = {=100-Pd:0} kPa = {=(100-Pd)*1000:0} Pa; the force points from the inside to the outside.", "Druckunterschied ΔP = 100 − {Pd} = {=100-Pd:0} kPa = {=(100-Pd)*1000:0} Pa; die Kraft zeigt von innen nach außen."),
            w("F = ΔP · A = {=(100-Pd)*1000:0} · {A} = {=(100-Pd)*A*1000:0} N.", "F = ΔP · A = {=(100-Pd)*1000:0} · {A} = {=(100-Pd)*A*1000:0} N.", "F = ΔP · A = {=(100-Pd)*1000:0} · {A} = {=(100-Pd)*A*1000:0} N."),
          ]),
        },
        { // k5 kavanoz kapağı (dairesel, π = 3)
          vars: { r: { values: [3, 4, 5] }, Pi: { values: [60, 70, 80] } },
          answer: "(100 - Pi) * 3 * r * r / 10",
          distractors: ["(100 - Pi) * r * r / 10", "(100 - Pi) * 6 * r / 10", "100 * 3 * r * r / 10", "(100 - Pi) * 3 * r * r", "Pi * 3 * r * r / 10"],
          figure: (v, f) => kapFig(f, { kavanoz: true, w: 24 + 12 * v.r, dEt: "100 kPa", dL: 36, iEt: f.$("Pi") + " kPa", iL: 36 * v.Pi / 100, ad: "r = " + f.$("r") + " cm" }),
          text: X((w) => w("İçindeki hava soğutma sırasında seyrelen bir reçel kavanozunun içindeki basınç {Pi} kPa'dır; dışarıdaki basınç 100 kPa'dır. Kavanozun yarıçapı {r} cm olan dairesel kapağını açmak için kapağa dik doğrultuda en az kaç N'luk kuvvet gerekir? (π = 3 alınız; kapağın ağırlığı önemsizdir.)",
            "While cooling, the air inside a jam jar has become thinner and the pressure inside is {Pi} kPa; outside it is 100 kPa. What is the smallest force perpendicular to the lid needed to open the circular lid of the jar, of radius {r} cm, in N? (Take π = 3; ignore the weight of the lid.)",
            "Beim Abkühlen ist die Luft in einem Marmeladenglas dünner geworden, der Druck innen beträgt {Pi} kPa; außen sind es 100 kPa. Welche kleinste Kraft senkrecht zum kreisförmigen Deckel mit dem Radius {r} cm ist nötig, um ihn zu öffnen, in N? (π = 3 setzen; Gewicht des Deckels vernachlässigen.)")),
          steps: X((w) => [
            w("Kapağın alanı A = π r² = 3 · {r}² = {=3*r*r:0} cm² = {=3*r*r/10000:4} m². Basınç farkı {=100-Pi:0} kPa.", "Area of the lid A = π r² = 3 · {r}² = {=3*r*r:0} cm² = {=3*r*r/10000:4} m². Pressure difference {=100-Pi:0} kPa.", "Fläche des Deckels A = π r² = 3 · {r}² = {=3*r*r:0} cm² = {=3*r*r/10000:4} m². Druckunterschied {=100-Pi:0} kPa."),
            w("F = ΔP · A = {=(100-Pi)*1000:0} · {=3*r*r/10000:4} = {=(100-Pi)*3*r*r/10:0} N.", "F = ΔP · A = {=(100-Pi)*1000:0} · {=3*r*r/10000:4} = {=(100-Pi)*3*r*r/10:0} N.", "F = ΔP · A = {=(100-Pi)*1000:0} · {=3*r*r/10000:4} = {=(100-Pi)*3*r*r/10:0} N."),
          ]),
        },
      ],
    });
  }

  // ---------- A2) AÇIK UÇLU ----------
  {
    QB.add({
      id: "yazili-basinc-atmosfer-net-kuvvet", subject: "fizik", topic: "basinc", grade: 10, level: 2,
      aile: AILE_A, type: "yazili", outcome: "FİZ.9.3.4",
      parts: [
        { kind: "number", points: 2, unit: U("N"), answer: "Fd", decimals: 0,
          text: L3("Yüzeyin dış tarafına etki eden basınç kuvveti kaç N'dur?", "How large is the pressure force acting on the outer side of the surface, in N?", "Wie groß ist die Druckkraft auf die Außenseite der Fläche, in N?"),
          solution: L3("F_dış = P_dış · A = {=Pd*1000:0} Pa · {=A/10000:4} m² = {Fd} N.", "F_out = P_out · A = {=Pd*1000:0} Pa · {=A/10000:4} m² = {Fd} N.", "F_außen = P_außen · A = {=Pd*1000:0} Pa · {=A/10000:4} m² = {Fd} N.") },
        { kind: "number", points: 2, unit: U("N"), answer: "Fi", decimals: 0,
          text: L3("Yüzeyin iç tarafına etki eden basınç kuvveti kaç N'dur?", "How large is the pressure force acting on the inner side of the surface, in N?", "Wie groß ist die Druckkraft auf die Innenseite der Fläche, in N?"),
          solution: L3("F_iç = P_iç · A = {=Pi*1000:0} Pa · {=A/10000:4} m² = {Fi} N.", "F_in = P_in · A = {=Pi*1000:0} Pa · {=A/10000:4} m² = {Fi} N.", "F_innen = P_innen · A = {=Pi*1000:0} Pa · {=A/10000:4} m² = {Fi} N.") },
        { kind: "number", points: 2, unit: U("N"), answer: "Fn", decimals: 0,
          text: L3("Yüzeye etki eden net kuvvetin büyüklüğü kaç N'dur?", "How large is the net force on the surface, in N?", "Wie groß ist der Betrag der resultierenden Kraft auf die Fläche, in N?"),
          solution: L3("Net kuvvet, iki kuvvetin farkıdır: |{Fi} − {Fd}| = {Fn} N.", "The net force is the difference of the two forces: |{Fi} − {Fd}| = {Fn} N.", "Die resultierende Kraft ist die Differenz beider Kräfte: |{Fi} − {Fd}| = {Fn} N.") },
        { kind: "select", points: 1,
          text: K5(
            ["Vantuzun içine biraz hava girerse vantuzu duvardan ayırmak için gereken kuvvet nasıl değişir?", "Hazneden biraz daha hava boşaltılırsa kapağı açmak için gereken kuvvet nasıl değişir?", "Aynı pencere alanında camın kalınlığı iki katına çıkarılırsa cama etki eden net basınç kuvveti nasıl değişir?", "Kavanoz ters çevrilip kapak aşağı gelirse (kapağın ağırlığı önemsiz) kapağa etki eden net basınç kuvveti nasıl değişir?", "Uçak alçalırken dış basınç artarsa kapıya etki eden net basınç kuvveti nasıl değişir? (Kabin basıncı aynı kalıyor.)"],
            ["If a little air gets into the suction cup, how does the force needed to pull it off the wall change?", "If a little more air is removed from the chamber, how does the force needed to open the lid change?", "If the glass is made twice as thick with the same window area, how does the net pressure force on the glass change?", "If the jar is turned upside down so the lid is at the bottom (ignore the lid's weight), how does the net pressure force on the lid change?", "If the outside pressure increases as the aircraft descends, how does the net pressure force on the door change? (The cabin pressure stays the same.)"],
            ["Wie ändert sich die Kraft, die zum Lösen des Saugnapfs nötig ist, wenn etwas Luft in den Napf gelangt?", "Wie ändert sich die Kraft zum Öffnen des Deckels, wenn der Kammer noch etwas mehr Luft entzogen wird?", "Wie ändert sich die resultierende Druckkraft auf die Scheibe, wenn bei gleicher Fensterfläche die Scheibe doppelt so dick wird?", "Wie ändert sich die resultierende Druckkraft auf den Deckel, wenn das Glas auf den Kopf gestellt wird (Gewicht des Deckels vernachlässigen)?", "Wie ändert sich die resultierende Druckkraft auf die Tür, wenn der Außendruck beim Sinkflug zunimmt? (Der Kabinendruck bleibt gleich.)"]),
          options: SEC3, answer: "dd",
          solution: K5(
            ["İçerideki basınç artar, basınç farkı küçülür; net kuvvet ΔP · A azalır.", "İçerideki basınç azalır, basınç farkı büyür; net kuvvet ΔP · A artar.", "Net kuvvet yalnızca basınç farkına ve yüzey alanına bağlıdır; camın kalınlığı değiştirmez.", "Basınç kuvveti P · A, basınç her yönde aynı olduğundan yüzeyin yönüne bağlı değildir; net kuvvet değişmez.", "Dış basınç artınca iç ile dış basınç arasındaki fark küçülür; net kuvvet azalır."],
            ["The pressure inside rises and the pressure difference gets smaller; the net force ΔP · A decreases.", "The pressure inside falls and the pressure difference grows; the net force ΔP · A increases.", "The net force depends only on the pressure difference and the surface area; the thickness of the glass does not change it.", "The pressure force P · A does not depend on the orientation of the surface, since pressure acts equally in all directions; the net force does not change.", "As the outside pressure rises the difference between inside and outside pressure gets smaller; the net force decreases."],
            ["Der Innendruck steigt und der Druckunterschied wird kleiner; die resultierende Kraft ΔP · A nimmt ab.", "Der Innendruck sinkt und der Druckunterschied wächst; die resultierende Kraft ΔP · A nimmt zu.", "Die resultierende Kraft hängt nur vom Druckunterschied und der Fläche ab; die Dicke der Scheibe ändert nichts.", "Die Druckkraft P · A hängt nicht von der Lage der Fläche ab, da der Druck in alle Richtungen gleich wirkt; die resultierende Kraft bleibt gleich.", "Steigt der Außendruck, wird der Unterschied zwischen Innen- und Außendruck kleiner; die resultierende Kraft nimmt ab."]) },
        { kind: "text", points: 3,
          text: L3("Yüzeyin iki tarafındaki basınçlar farklı olduğunda yüzeyin neden hareket etmeye çalıştığını, basınç kuvvetlerini kullanarak açıklayınız. Kuvvetin yönünü de belirtiniz.", "Explain, using pressure forces, why a surface tends to move when the pressures on its two sides differ. Also state the direction of the force.", "Erklären Sie mithilfe der Druckkräfte, warum eine Fläche sich zu bewegen versucht, wenn die Drücke auf ihren beiden Seiten verschieden sind. Geben Sie auch die Richtung der Kraft an."),
          model: L3("Her iki taraftaki gaz, yüzeye basınç ile alanın çarpımı kadar (F = P · A) ve yüzeye dik bir kuvvet uygular. Basınçlar eşit değilse bu iki kuvvet birbirini dengelemez; net kuvvet F = (P₁ − P₂) · A olur ve basıncı büyük olan taraftan küçük olan tarafa doğrudur. Yüzey bu net kuvvetin yönünde hareket etmeye çalışır; onu yerinde tutan bir tutucu ya da bağlantı bu kuvveti dengelemelidir.", "The gas on each side exerts a force on the surface equal to pressure times area (F = P · A), perpendicular to the surface. If the pressures are unequal the two forces do not cancel; the net force is F = (P₁ − P₂) · A, directed from the side of higher pressure to the side of lower pressure. The surface tends to move in the direction of this net force; a support or fastening has to balance it to hold the surface in place.", "Das Gas auf jeder Seite übt auf die Fläche eine Kraft aus, die dem Produkt aus Druck und Fläche entspricht (F = P · A), senkrecht zur Fläche. Sind die Drücke ungleich, heben sich die Kräfte nicht auf; die resultierende Kraft ist F = (P₁ − P₂) · A und zeigt von der Seite des höheren zur Seite des niedrigeren Drucks. Die Fläche versucht, sich in Richtung dieser Kraft zu bewegen; eine Halterung muss sie ausgleichen."),
          rubric: [
            { points: 1, text: L3("Her iki taraftaki basınç kuvvetini F = P · A olarak yazar.", "Writes the pressure force on each side as F = P · A.", "Schreibt die Druckkraft auf jeder Seite als F = P · A.") },
            { points: 1, text: L3("Basınçlar farklıysa kuvvetlerin dengelenmediğini ve net kuvvetin (P₁ − P₂) · A olduğunu belirtir.", "States that unequal pressures give unbalanced forces and a net force (P₁ − P₂) · A.", "Gibt an, dass ungleiche Drücke unausgeglichene Kräfte und eine resultierende Kraft (P₁ − P₂) · A ergeben.") },
            { points: 1, text: L3("Kuvvetin yönünü yüksek basınçlı taraftan alçak basınçlı tarafa doğru olarak belirtir.", "Gives the force direction as from the high-pressure side to the low-pressure side.", "Gibt die Kraftrichtung von der Seite höheren zur Seite niedrigeren Drucks an.") },
          ] },
      ],
      scenarios: [
        { // k1 kısmi vakumlu vantuz
          vars: { Pd: 100, Pi: { values: [30, 40, 50] }, A: { values: [20, 30, 40] }, Fd: "Pd * A / 10", Fi: "Pi * A / 10", Fn: "abs(Fd - Fi)", dd: 2 },
          figure: (v, f) => vanFig(f, { A: v.A, F: "F", not: [["A = " + f.$("A") + " cm²", 200, 40], [FC(f, "içi: ", "inside: ", "innen: ") + f.$("Pi") + " kPa", 200, 112], [FC(f, "dış: ", "outside: ", "außen: ") + f.$("Pd") + " kPa", 200, 130]] }),
          text: X((w) => w("Bir tamirci, yüzey alanı {A} cm² olan bir vantuzu bir cam levhaya bastırıyor; vantuzun içindeki hava kısmen boşalıyor ve içerideki basınç {Pi} kPa oluyor. Dışarıdaki basınç {Pd} kPa'dır.",
            "A repairer presses a suction cup of surface area {A} cm² onto a glass pane; some of the air inside is pushed out and the pressure inside becomes {Pi} kPa. The pressure outside is {Pd} kPa.",
            "Ein Handwerker drückt einen Saugnapf mit {A} cm² Fläche auf eine Glasscheibe; ein Teil der Luft im Napf entweicht und der Innendruck beträgt {Pi} kPa. Der Außendruck beträgt {Pd} kPa.")),
        },
        { // k2 vakum haznesi kapağı
          vars: { Pd: 100, Pi: { values: [10, 20, 30] }, A: { values: [100, 150, 200] }, Fd: "Pd * A / 10", Fi: "Pi * A / 10", Fn: "abs(Fd - Fi)", dd: 1 },
          figure: (v, f) => kapFig(f, { w: 40 + 0.5 * v.A, dEt: f.$("Pd") + " kPa", dL: 36, iEt: f.$("Pi") + " kPa", iL: 36 * v.Pi / 100, ad: "A = " + f.$("A") + " cm²" }),
          text: X((w) => w("Bir laboratuvardaki vakum haznesinin kapağı alanı {A} cm² olan dikdörtgen bir plakadır. Pompa çalışınca hazne içindeki basınç {Pi} kPa'a iniyor; laboratuvardaki hava basıncı {Pd} kPa'dır.",
            "The lid of a vacuum chamber in a laboratory is a rectangular plate of area {A} cm². When the pump runs, the pressure inside the chamber falls to {Pi} kPa; the air pressure in the laboratory is {Pd} kPa.",
            "Der Deckel einer Vakuumkammer in einem Labor ist eine rechteckige Platte mit {A} cm² Fläche. Läuft die Pumpe, sinkt der Druck in der Kammer auf {Pi} kPa; der Luftdruck im Labor beträgt {Pd} kPa.")),
        },
        { // k3 pencere, fırtına
          vars: { Pd: { values: [94, 95, 96, 97] }, Pi: 100, Am: { values: [0.5, 1, 1.5, 2] }, A: "Am * 10000", Fd: "Pd * A / 10", Fi: "Pi * A / 10", Fn: "abs(Fd - Fi)", dd: 3 },
          figure: (v, f) => yanFig(f, { dEt: f.$("Pd") + " kPa", dL: 36 * v.Pd / 100, iEt: f.$("Pi") + " kPa", iL: 36, ad: "A = " + f.$("Am") + " m²" }),
          text: X((w) => w("Bir kasırgada dışarıdaki hava basıncı {Pd} kPa'a düşüyor. Kapalı bir evin içindeki basınç {Pi} kPa'da kalıyor. Evin alanı {Am} m² olan penceresini inceliyoruz.",
            "In a hurricane the air pressure outside drops to {Pd} kPa. The pressure inside a closed house stays at {Pi} kPa. We examine the house's window, whose area is {Am} m².",
            "In einem Orkan sinkt der Luftdruck draußen auf {Pd} kPa. Der Druck in einem geschlossenen Haus bleibt bei {Pi} kPa. Wir betrachten das Fenster des Hauses mit {Am} m² Fläche.")),
        },
        { // k4 kavanoz kapağı
          vars: { Pd: 100, Pi: { values: [60, 70, 80] }, r: { values: [3, 4, 5] }, A: "3 * r * r", Fd: "Pd * A / 10", Fi: "Pi * A / 10", Fn: "abs(Fd - Fi)", dd: 3 },
          figure: (v, f) => kapFig(f, { kavanoz: true, w: 24 + 12 * v.r, dEt: f.$("Pd") + " kPa", dL: 36, iEt: f.$("Pi") + " kPa", iL: 36 * v.Pi / 100, ad: "r = " + f.$("r") + " cm" }),
          text: X((w) => w("Sıcak reçelle doldurulup kapatılan bir kavanoz soğuyunca içindeki basınç {Pi} kPa'a düşüyor; dışarıdaki basınç {Pd} kPa'dır. Kavanozun kapağı yarıçapı {r} cm olan bir dairedir (π = 3 alınız, kapağın alanı A = 3 r² cm²).",
            "When a jar filled with hot jam and sealed cools down, the pressure inside drops to {Pi} kPa; the pressure outside is {Pd} kPa. The lid of the jar is a circle of radius {r} cm (take π = 3, lid area A = 3 r² cm²).",
            "Wenn ein mit heißer Marmelade gefülltes, verschlossenes Glas abkühlt, sinkt der Druck darin auf {Pi} kPa; der Außendruck beträgt {Pd} kPa. Der Deckel des Glases ist ein Kreis mit dem Radius {r} cm (π = 3, Deckelfläche A = 3 r² cm²).")),
        },
        { // k5 uçak kapısı
          vars: { Pd: { values: [25, 30, 35] }, Pi: { values: [75, 80, 85] }, A: { values: [5000, 6000, 8000] }, Fd: "Pd * A / 10", Fi: "Pi * A / 10", Fn: "abs(Fd - Fi)", dd: 2 },
          figure: (v, f) => yanFig(f, { dEt: f.$("Pd") + " kPa", dL: 36 * v.Pd / 100, iEt: f.$("Pi") + " kPa", iL: 36 * v.Pi / 100, ad: FC(f, "kapı: ", "door: ", "Tür: ") + f.$("A") + " cm²" }),
          text: X((w) => w("Seyir irtifasındaki bir yolcu uçağında dış hava basıncı {Pd} kPa, basınçlandırılmış kabinin içindeki basınç {Pi} kPa'dır. Uçağın alanı {A} cm² olan acil çıkış kapısına etki eden kuvvetleri inceliyoruz.",
            "In a passenger aircraft at cruising altitude the outside air pressure is {Pd} kPa and the pressure inside the pressurised cabin is {Pi} kPa. We examine the forces on the emergency exit door, whose area is {A} cm².",
            "In einem Passagierflugzeug in Reiseflughöhe beträgt der Außenluftdruck {Pd} kPa und der Druck in der Druckkabine {Pi} kPa. Wir betrachten die Kräfte auf die Notausgangstür mit {A} cm² Fläche.")),
        },
      ],
    });
  }

  // ======================= AİLE B: piston-gaz =======================
  const AILE_B = "piston-gaz";
  // pistonlu silindir şekli: o = {yon, A (alan; genişlik), yuk: {et, h}, su, yay, kuvvet, et, not: [[yazı, x, y]]}
  function pisFig(f, o) {
    const s = f.svg(340, 200), w = 36 + 1.0 * o.A;
    if (o.yon === "yatay") s.add(f.pistonKap(30, 70, 150, 40 + 0.5 * o.A, { yon: "yatay", gaz: 0.42, yay: o.yay, kuvvet: o.kuvvet, et: o.et }));
    else s.add(f.pistonKap(70, o.yon === "ters" ? 24 : 54, w, 120, { yon: o.yon, gaz: o.gaz ?? 0.5, yuk: o.yuk, su: o.su, et: o.et }));
    if (o.su && o.suEt) { const py = 54 + 120 - (o.gaz ?? 0.5) * 120 - 8; s.add(f.dimV(70 + w + 14, py - o.su, py, o.suEt, false, true)); }
    (o.not || []).forEach(([t, x, y]) => s.add(f.text(x, y, t, { a: "start", halo: true })));
    return s;
  }

  // ---------- B1) KOLAY ----------
  {
    QB.add({
      id: "fiz10-basinc-piston-gaz", subject: "fizik", topic: "basinc", grade: 10, level: 1,
      aile: AILE_B, unit: U("kPa"), decimals: 1,
      scenarios: [
        { // k1 düşey silindir, piston üstünde kütle
          vars: { m: { values: [2, 3, 4, 5] }, A: { values: [20, 25, 40, 50] } },
          answer: "100 + 100 * m / A",
          distractors: ["100 * m / A", "100 - 100 * m / A", "100 + 10 * m / A", "100 + m / A", "100 + 1000 * m / A"],
          figure: (v, f) => pisFig(f, { yon: "dik", A: v.A, yuk: { et: f.$("m") + " kg", h: 14 + 3 * v.m }, et: "P = ?", not: [["A = " + f.$("A") + " cm²", 230, 90], [FC(f, "açık hava: 100 kPa", "open air: 100 kPa", "Luft: 100 kPa"), 230, 130]] }),
          text: X((w) => w("Düşey bir silindirde, kesit alanı {A} cm² olan hafif ve sürtünmesiz bir piston bir miktar gazı kapatıyor; pistonun üstünde kütlesi {m} kg olan bir cisim duruyor (pistonun kendi ağırlığı önemsizdir). Dış hava basıncı 100 kPa ise kapalı gazın basıncı kaç kPa'dır? (g = 10 m/s²)",
            "In a vertical cylinder a light, frictionless piston of cross-section {A} cm² traps some gas; a body of mass {m} kg rests on the piston (the weight of the piston is negligible). If the outside air pressure is 100 kPa, what is the pressure of the trapped gas, in kPa? (g = 10 m/s²)",
            "In einem senkrechten Zylinder schließt ein leichter, reibungsfreier Kolben mit {A} cm² Querschnitt etwas Gas ein; auf dem Kolben liegt ein Körper der Masse {m} kg (das Gewicht des Kolbens ist vernachlässigbar). Wenn der Außenluftdruck 100 kPa beträgt, wie groß ist der Druck des eingeschlossenen Gases, in kPa? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Cismin pistona ek basıncı = m g / A = {=m*10:0} / {=A/10000:4} = {=100*m/A:1} kPa (Pa'dan kPa'a çevrilmiş).", "The extra pressure of the body on the piston = m g / A = {=m*10:0} / {=A/10000:4} = {=100*m/A:1} kPa (converted from Pa).", "Der zusätzliche Druck des Körpers auf den Kolben = m g / A = {=m*10:0} / {=A/10000:4} = {=100*m/A:1} kPa (von Pa umgerechnet)."),
            w("Gaz basıncı = dış basınç + ek basınç = 100 + {=100*m/A:1} = {=100+100*m/A:1} kPa.", "Gas pressure = outside pressure + extra pressure = 100 + {=100*m/A:1} = {=100+100*m/A:1} kPa.", "Gasdruck = Außendruck + Zusatzdruck = 100 + {=100*m/A:1} = {=100+100*m/A:1} kPa."),
          ]),
        },
        { // k2 piston üstünde su sütunu (dış basınç + sıvı basıncı)
          vars: { h: { values: [1, 1.5, 2, 2.5, 3] } },
          answer: "100 + 10 * h",
          distractors: ["10 * h", "100 + h", "100 + 100 * h", "100 - 10 * h", "100 + 1000 * h"],
          figure: (v, f) => pisFig(f, { yon: "dik", A: 30, gaz: 0.4, su: 20 * v.h, suEt: "h = " + f.$("h") + " m", et: "P = ?", not: [[FC(f, "açık hava: 100 kPa", "open air: 100 kPa", "Luft: 100 kPa"), 200, 150]] }),
          text: X((w) => w("Üstü açık, düşey bir silindirde hafif ve sürtünmesiz bir piston bir miktar gazı kapatıyor. Pistonun üstünde {h} m yüksekliğinde su (d = 1000 kg/m³) bulunuyor; pistonun ağırlığı önemsizdir. Dış hava basıncı 100 kPa ise kapalı gazın basıncı kaç kPa'dır? (g = 10 m/s²)",
            "A light, frictionless piston in a vertical cylinder that is open at the top traps some gas. There is a column of water (d = 1000 kg/m³) {h} m high above the piston; the weight of the piston is negligible. If the outside air pressure is 100 kPa, what is the pressure of the trapped gas, in kPa? (g = 10 m/s²)",
            "Ein leichter, reibungsfreier Kolben in einem oben offenen, senkrechten Zylinder schließt etwas Gas ein. Über dem Kolben steht eine {h} m hohe Wassersäule (d = 1000 kg/m³); das Gewicht des Kolbens ist vernachlässigbar. Wenn der Außenluftdruck 100 kPa beträgt, wie groß ist der Druck des eingeschlossenen Gases, in kPa? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Su sütununun piston üzerindeki basıncı d g h = 1000 · 10 · {h} = {=10000*h:0} Pa = {=10*h:1} kPa. (Kesit alanı sonucu etkilemez.)", "The pressure of the water column on the piston is d g h = 1000 · 10 · {h} = {=10000*h:0} Pa = {=10*h:1} kPa. (The cross-section does not affect the result.)", "Der Druck der Wassersäule auf den Kolben beträgt d g h = 1000 · 10 · {h} = {=10000*h:0} Pa = {=10*h:1} kPa. (Der Querschnitt beeinflusst das Ergebnis nicht.)"),
            w("Gaz basıncı = dış basınç + su basıncı = 100 + {=10*h:1} = {=100+10*h:1} kPa.", "Gas pressure = outside pressure + water pressure = 100 + {=10*h:1} = {=100+10*h:1} kPa.", "Gasdruck = Außendruck + Wasserdruck = 100 + {=10*h:1} = {=100+10*h:1} kPa."),
          ]),
        },
        { // k3 ters: yatay şırınga, gaz basıncından el kuvveti
          vars: { P: { values: [110, 120, 130, 140] }, A: { values: [20, 25, 40, 50] } },
          unit: U("N"), decimals: 0,
          answer: "(P - 100) * A / 10",
          distractors: ["(P - 100) * A", "(P - 100) * A / 100", "P * A / 10", "(P + 100) * A / 10", "(P - 100) / A"],
          figure: (v, f) => pisFig(f, { yon: "yatay", A: v.A, kuvvet: { et: "F = ?", sap: true, L: 44 }, et: f.$("P") + " kPa", not: [["A = " + f.$("A") + " cm²", 40, 160], [FC(f, "açık hava: 100 kPa", "open air: 100 kPa", "Luft: 100 kPa"), 40, 180]] }),
          text: X((w) => w("Yatay tutulan bir şırıngada sürtünmesiz piston gazı kapatıyor; kesit alanı {A} cm²'dir. Şırınganın sapı elle sağdan sola doğru itiliyor ve piston dengede kalırken gazın basıncı {P} kPa oluyor. Dış hava basıncı 100 kPa olduğuna göre el kuvveti kaç N'dur?",
            "A frictionless piston in a horizontally held syringe traps a gas; its cross-section is {A} cm². The plunger rod is pushed by hand from right to left and, while the piston is at rest, the gas pressure becomes {P} kPa. If the outside air pressure is 100 kPa, how large is the force of the hand, in N?",
            "Ein reibungsfreier Kolben in einer waagerecht gehaltenen Spritze schließt ein Gas ein; der Querschnitt beträgt {A} cm². Die Kolbenstange wird von Hand von rechts nach links gedrückt und bei ruhendem Kolben beträgt der Gasdruck {P} kPa. Wenn der Außenluftdruck 100 kPa beträgt, wie groß ist die Handkraft, in N?")),
          steps: X((w) => [
            w("Piston dengede: gazın dışarı itmesi = dış hava + el kuvveti. Ek basınç = {P} − 100 = {=P-100:0} kPa = {=(P-100)*1000:0} Pa.", "The piston is in equilibrium: the push of the gas outward = outside air + hand force. Extra pressure = {P} − 100 = {=P-100:0} kPa = {=(P-100)*1000:0} Pa.", "Der Kolben ist im Gleichgewicht: Druck des Gases nach außen = Außenluft + Handkraft. Zusatzdruck = {P} − 100 = {=P-100:0} kPa = {=(P-100)*1000:0} Pa."),
            w("F = ek basınç · alan = {=(P-100)*1000:0} · {=A/10000:4} = {=(P-100)*A/10:0} N.", "F = extra pressure · area = {=(P-100)*1000:0} · {=A/10000:4} = {=(P-100)*A/10:0} N.", "F = Zusatzdruck · Fläche = {=(P-100)*1000:0} · {=A/10000:4} = {=(P-100)*A/10:0} N."),
          ]),
        },
        { // k4 ters çevrilmiş silindir, asılı piston
          vars: { m: { values: [1, 2, 3] }, A: { values: [40, 50, 100] } },
          answer: "100 - 100 * m / A",
          distractors: ["100 + 100 * m / A", "100 * m / A", "100 - 10 * m / A", "100 - 100 * m / (2 * A)", "100 - 1000 * m / A"],
          figure: (v, f) => pisFig(f, { yon: "ters", A: v.A, gaz: 0.4, yuk: { et: f.$("m") + " kg", h: 14 + 3 * v.m }, et: "P = ?", not: [["A = " + f.$("A") + " cm²", 230, 70], [FC(f, "açık hava: 100 kPa", "open air: 100 kPa", "Luft: 100 kPa"), 230, 110]] }),
          text: X((w) => w("Ağzı aşağıya bakan düşey bir silindirin kapalı üst kısmında bir miktar gaz vardır; gazı alttan, kesit alanı {A} cm² olan hafif ve sürtünmesiz bir piston kapatıyor ve pistona kütlesi {m} kg olan bir cisim asılıdır (şekil). Sistem dengede; dış hava basıncı 100 kPa ise gazın basıncı kaç kPa'dır? (g = 10 m/s²)",
            "A vertical cylinder with its open end facing down holds some gas in its closed upper part; a light, frictionless piston of cross-section {A} cm² closes the gas from below and a body of mass {m} kg hangs from the piston (figure). The system is at rest; if the outside air pressure is 100 kPa, what is the gas pressure, in kPa? (g = 10 m/s²)",
            "Ein senkrechter Zylinder mit nach unten gerichteter Öffnung enthält im geschlossenen oberen Teil etwas Gas; ein leichter, reibungsfreier Kolben mit {A} cm² Querschnitt schließt das Gas von unten ab, und am Kolben hängt ein Körper der Masse {m} kg (Abbildung). Das System ruht; wenn der Außenluftdruck 100 kPa beträgt, wie groß ist der Gasdruck, in kPa? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Gaz pistonu yukarıdan aşağı iter; dış hava pistonu aşağıdan yukarı iter ve cismin ağırlığı aşağı çeker. Denge: P · A + m g = P₀ · A, yani P = P₀ − m g / A.", "The gas pushes the piston down from above; the outside air pushes it up from below and the weight of the body pulls it down. Equilibrium: P · A + m g = P₀ · A, so P = P₀ − m g / A.", "Das Gas drückt den Kolben von oben nach unten; die Außenluft drückt ihn von unten nach oben und das Gewicht des Körpers zieht ihn nach unten. Gleichgewicht: P · A + m g = P₀ · A, also P = P₀ − m g / A."),
            w("m g / A = {=m*10:0} / {=A/10000:4} Pa = {=100*m/A:1} kPa; P = 100 − {=100*m/A:1} = {=100-100*m/A:1} kPa.", "m g / A = {=m*10:0} / {=A/10000:4} Pa = {=100*m/A:1} kPa; P = 100 − {=100*m/A:1} = {=100-100*m/A:1} kPa.", "m g / A = {=m*10:0} / {=A/10000:4} Pa = {=100*m/A:1} kPa; P = 100 − {=100*m/A:1} = {=100-100*m/A:1} kPa."),
          ]),
        },
        { // k5 yatay silindir, yay
          vars: { F: { values: [50, 100, 150, 200] }, A: { values: [20, 25, 40, 50] } },
          answer: "100 + 10 * F / A",
          distractors: ["100 + F / A", "100 + 100 * F / A", "10 * F / A", "100 - 10 * F / A", "100 + 10 * F / (2 * A)"],
          figure: (v, f) => pisFig(f, { yon: "yatay", A: v.A, yay: { et: "F = " + f.$("F") + " N" }, et: "P = ?", not: [["A = " + f.$("A") + " cm²", 40, 160], [FC(f, "açık hava: 100 kPa", "open air: 100 kPa", "Luft: 100 kPa"), 40, 180]] }),
          text: X((w) => w("Yatay bir silindirde, kesit alanı {A} cm² olan sürtünmesiz bir piston gazı kapatıyor. Pistonla silindirin dışındaki sabit bir duvar arasına yerleştirilen sıkışmış bir yay pistona gaza doğru {F} N'luk kuvvet uyguluyor; sistem dengededir. Dış hava basıncı 100 kPa ise gazın basıncı kaç kPa'dır?",
            "In a horizontal cylinder a frictionless piston of cross-section {A} cm² traps a gas. A compressed spring between the piston and a fixed wall outside the cylinder pushes the piston toward the gas with a force of {F} N; the system is at rest. If the outside air pressure is 100 kPa, what is the gas pressure, in kPa?",
            "In einem waagerechten Zylinder schließt ein reibungsfreier Kolben mit {A} cm² Querschnitt ein Gas ein. Eine zusammengedrückte Feder zwischen dem Kolben und einer festen Wand außerhalb des Zylinders drückt den Kolben mit {F} N zum Gas hin; das System ruht. Wenn der Außenluftdruck 100 kPa beträgt, wie groß ist der Gasdruck, in kPa?")),
          steps: X((w) => [
            w("Gaz, pistonu dış hava ve yayın toplam kuvvetine karşı dengeler: P · A = 100 000 · A + F.", "The gas balances the total force of the outside air and the spring on the piston: P · A = 100 000 · A + F.", "Das Gas hält der Gesamtkraft von Außenluft und Feder auf den Kolben das Gleichgewicht: P · A = 100 000 · A + F."),
            w("Yayın ek basıncı = {F} / {=A/10000:4} Pa = {=10*F/A:1} kPa; P = 100 + {=10*F/A:1} = {=100+10*F/A:1} kPa.", "Extra pressure from the spring = {F} / {=A/10000:4} Pa = {=10*F/A:1} kPa; P = 100 + {=10*F/A:1} = {=100+10*F/A:1} kPa.", "Zusatzdruck der Feder = {F} / {=A/10000:4} Pa = {=10*F/A:1} kPa; P = 100 + {=10*F/A:1} = {=100+10*F/A:1} kPa."),
          ]),
        },
      ],
    });
  }

  // ---------- B2) AÇIK UÇLU ----------
  {
    QB.add({
      id: "yazili-basinc-piston-gaz-denge", subject: "fizik", topic: "basinc", grade: 10, level: 2,
      aile: AILE_B, type: "yazili", outcome: "FİZ.9.3.4",
      parts: [
        { kind: "number", points: 2, unit: U("kPa"), answer: "Pe", decimals: 1,
          text: L3("Gaz basıncı ile dış hava basıncı arasındaki fark kaç kPa'dır?", "How large is the difference between the gas pressure and the outside air pressure, in kPa?", "Wie groß ist der Unterschied zwischen Gasdruck und Außenluftdruck, in kPa?"),
          solution: L3("{if:kurgu == 3|Yayın ek basıncı = F / A = {F} N / {=A/10000:4} m² = {Pe} kPa.|{if:kurgu == 4|Pistonun ve üzerindeki suyun ağırlığından: m g / A + d g h = {=100*m/A:1} + {=h/10:1} = {Pe} kPa.|Pistonun ve yükün ağırlığından: m g / A = {=m*10:0} / {=A/10000:4} = {Pe} kPa.}}", "{if:kurgu == 3|Extra pressure of the spring = F / A = {F} N / {=A/10000:4} m² = {Pe} kPa.|{if:kurgu == 4|From the weight of the piston and of the water above it: m g / A + d g h = {=100*m/A:1} + {=h/10:1} = {Pe} kPa.|From the weight of the piston and load: m g / A = {=m*10:0} / {=A/10000:4} = {Pe} kPa.}}", "{if:kurgu == 3|Zusatzdruck der Feder = F / A = {F} N / {=A/10000:4} m² = {Pe} kPa.|{if:kurgu == 4|Aus dem Gewicht von Kolben und Wasser darüber: m g / A + d g h = {=100*m/A:1} + {=h/10:1} = {Pe} kPa.|Aus dem Gewicht von Kolben und Last: m g / A = {=m*10:0} / {=A/10000:4} = {Pe} kPa.}}") },
        { kind: "number", points: 2, unit: U("kPa"), answer: "P", decimals: 1,
          text: L3("Kapalı gazın basıncı kaç kPa'dır?", "What is the pressure of the trapped gas, in kPa?", "Wie groß ist der Druck des eingeschlossenen Gases, in kPa?"),
          solution: L3("{if:kurgu == 2|Gaz pistonu aşağı iter; dış hava yukarı iter, ağırlık aşağı çeker: P = P₀ − m g / A = {P0} − {Pe} = {P} kPa.|Gaz basıncı = dış basınç + ek basınç = {P0} + {Pe} = {P} kPa.}", "{if:kurgu == 2|The gas pushes the piston down; the outside air pushes it up and the weight pulls it down: P = P₀ − m g / A = {P0} − {Pe} = {P} kPa.|Gas pressure = outside pressure + extra pressure = {P0} + {Pe} = {P} kPa.}", "{if:kurgu == 2|Das Gas drückt den Kolben nach unten; die Außenluft drückt ihn nach oben, das Gewicht zieht ihn nach unten: P = P₀ − m g / A = {P0} − {Pe} = {P} kPa.|Gasdruck = Außendruck + Zusatzdruck = {P0} + {Pe} = {P} kPa.}") },
        { kind: "number", points: 2, unit: U("N"), answer: "Fg", decimals: 1,
          text: L3("Gazın pistona uyguladığı kuvvet kaç N'dur?", "How large is the force the gas exerts on the piston, in N?", "Wie groß ist die Kraft, die das Gas auf den Kolben ausübt, in N?"),
          solution: L3("F = P · A = {=P*1000:0} Pa · {=A/10000:4} m² = {Fg} N.", "F = P · A = {=P*1000:0} Pa · {=A/10000:4} m² = {Fg} N.", "F = P · A = {=P*1000:0} Pa · {=A/10000:4} m² = {Fg} N.") },
        { kind: "select", points: 1,
          text: K5(
            ["Pistonun üzerine biraz daha ağırlık konup yeni dengeye gelinirse gaz basıncı nasıl değişir?", "Pistona asılı cisme biraz daha kütle eklenip yeni dengeye gelinirse gaz basıncı nasıl değişir?", "Düzenek düşey duruma getirilirse (gaz altta kalacak, pistonun ağırlığı önemsiz, yay düşeyde aynı kuvveti uyguluyor) gaz basıncı nasıl değişir?", "Pistonun üzerindeki suya biraz daha su eklenirse gaz basıncı nasıl değişir?", "Dış hava basıncı biraz azalırsa (yük aynı) gaz basıncı yeni dengede nasıl değişir?"],
            ["If a little more weight is placed on the piston and a new equilibrium is reached, how does the gas pressure change?", "If a little more mass is added to the body hanging from the piston and a new equilibrium is reached, how does the gas pressure change?", "If the set-up is turned to the vertical (gas at the bottom, piston weight negligible, the spring exerts the same force), how does the gas pressure change?", "If a little more water is added to the water on the piston, how does the gas pressure change?", "If the outside air pressure falls a little (same load), how does the gas pressure change at the new equilibrium?"],
            ["Wie ändert sich der Gasdruck, wenn noch etwas Gewicht auf den Kolben gelegt wird und sich ein neues Gleichgewicht einstellt?", "Wie ändert sich der Gasdruck, wenn der am Kolben hängenden Last etwas Masse hinzugefügt wird und ein neues Gleichgewicht erreicht ist?", "Wie ändert sich der Gasdruck, wenn die Anordnung senkrecht gestellt wird (Gas unten, Kolbengewicht vernachlässigbar, die Feder übt dieselbe Kraft aus)?", "Wie ändert sich der Gasdruck, wenn dem Wasser auf dem Kolben noch etwas Wasser hinzugefügt wird?", "Wie ändert sich der Gasdruck im neuen Gleichgewicht, wenn der Außenluftdruck etwas sinkt (gleiche Last)?"]),
          options: SEC3, answer: "dd",
          solution: K5(
            ["Pistonu aşağı iten kuvvet artar; dengede gaz basıncı da artar.", "Asılı kütle arttıkça pistonu aşağı çeken kuvvet artar; gaz basıncı P = P₀ − m g / A olduğundan azalır.", "Pistonun ağırlığı önemsiz ve yay aynı kuvveti uyguladığı için denge koşulu P · A = P₀ · A + F değişmez; gaz basıncı aynı kalır.", "Su sütununun ağırlığı arttığı için pistonu aşağı iten kuvvet artar; gaz basıncı artar.", "P = P₀ + m g / A olduğundan P₀ azalınca gaz basıncı da azalır."],
            ["The force pushing the piston down increases; at equilibrium the gas pressure increases too.", "As the hanging mass grows, the force pulling the piston down increases; since P = P₀ − m g / A, the gas pressure decreases.", "With the piston weight negligible and the spring exerting the same force, the condition P · A = P₀ · A + F does not change; the gas pressure stays the same.", "The weight of the water column grows, so the force pushing the piston down increases; the gas pressure increases.", "Since P = P₀ + m g / A, when P₀ falls the gas pressure falls too."],
            ["Die nach unten drückende Kraft auf den Kolben nimmt zu; im Gleichgewicht steigt auch der Gasdruck.", "Mit wachsender hängender Masse nimmt die Kraft nach unten zu; wegen P = P₀ − m g / A sinkt der Gasdruck.", "Da das Kolbengewicht vernachlässigbar ist und die Feder dieselbe Kraft ausübt, bleibt die Bedingung P · A = P₀ · A + F gleich; der Gasdruck bleibt gleich.", "Das Gewicht der Wassersäule wächst, die Kraft nach unten nimmt zu; der Gasdruck steigt.", "Wegen P = P₀ + m g / A sinkt der Gasdruck, wenn P₀ sinkt."]) },
        { kind: "text", points: 3,
          text: L3("Pistonun durgun kalmasını kuvvet dengesiyle açıklayınız; hangi kuvvetlerin birbirini dengelediğini ve gaz basıncının nasıl bulunduğunu yazınız.", "Explain, using a force balance, why the piston stays at rest; state which forces balance each other and how the gas pressure is found.", "Erklären Sie mit dem Kräftegleichgewicht, warum der Kolben in Ruhe bleibt; geben Sie an, welche Kräfte sich ausgleichen und wie der Gasdruck bestimmt wird."),
          model: L3("Piston durgun olduğundan üzerine etki eden kuvvetlerin bileşkesi sıfırdır. Gazın pistona uyguladığı kuvvet P · A, dış hava basıncının uyguladığı kuvvet P₀ · A ve pistonun (ile yükün, suyun ya da yayın) ağırlığı ya da kuvveti birbirini dengeler. Bu eşitlik gaz basıncını verir: P = P₀ ± (ek kuvvet) / A; ek kuvvet gazı sıkıştırıyorsa artı, gazı genişletmeye çalışıyorsa eksi işaretle.", "Since the piston is at rest the resultant of the forces on it is zero. The force of the gas on the piston, P · A, the force of the outside air, P₀ · A, and the weight (of the piston and load, or the water or spring force) balance each other. This equality gives the gas pressure: P = P₀ ± (extra force) / A; plus when the extra force compresses the gas, minus when it tends to expand it.", "Da der Kolben in Ruhe ist, ist die Resultierende der Kräfte auf ihn null. Die Kraft des Gases auf den Kolben, P · A, die Kraft der Außenluft, P₀ · A, und das Gewicht (von Kolben und Last, Wasser oder Federkraft) halten sich das Gleichgewicht. Daraus folgt der Gasdruck: P = P₀ ± (Zusatzkraft) / A; Plus, wenn die Zusatzkraft das Gas zusammendrückt, Minus, wenn sie es auszudehnen versucht."),
          rubric: [
            { points: 1, text: L3("Pistona etki eden kuvvetlerin bileşkesinin sıfır olduğunu belirtir.", "States that the resultant force on the piston is zero.", "Gibt an, dass die Resultierende der Kräfte auf den Kolben null ist.") },
            { points: 1, text: L3("Gaz, dış hava ve ağırlık/yay kuvvetlerini (P · A, P₀ · A, ek kuvvet) doğru yazar.", "Writes the gas, outside-air and weight/spring forces (P · A, P₀ · A, extra force) correctly.", "Schreibt die Kräfte von Gas, Außenluft und Gewicht/Feder (P · A, P₀ · A, Zusatzkraft) richtig.") },
            { points: 1, text: L3("P = P₀ ± ek kuvvet / A bağıntısını ve işaretin gerekçesini verir.", "Gives P = P₀ ± extra force / A and the reason for the sign.", "Gibt P = P₀ ± Zusatzkraft / A und die Begründung des Vorzeichens an.") },
          ] },
      ],
      scenarios: [
        { // k1 düşey, piston + yük
          vars: { P0: 100, m: { values: [2, 3, 4, 5] }, A: { values: [20, 25, 40, 50] }, Pe: "100 * m / A", P: "P0 + Pe", Fg: "P * A / 10", dd: 1 },
          figure: (v, f) => pisFig(f, { yon: "dik", A: v.A, yuk: { et: f.$("m") + " kg", h: 14 + 3 * v.m }, et: "P", not: [["A = " + f.$("A") + " cm²", 230, 90], ["P₀ = " + f.$("P0") + " kPa", 230, 130]] }),
          text: X((w) => w("Bir fizik laboratuvarında düşey bir silindirdeki gaz, kesit alanı {A} cm² olan sürtünmesiz bir pistonla kapatılmıştır. Pistonun ve üzerindeki yükün toplam kütlesi {m} kg'dır. Dış hava basıncı P₀ = {P0} kPa'dır; g = 10 m/s².",
            "In a physics lab the gas in a vertical cylinder is closed by a frictionless piston of cross-section {A} cm². The total mass of the piston and the load on it is {m} kg. The outside air pressure is P₀ = {P0} kPa; g = 10 m/s².",
            "In einem Physiklabor ist das Gas in einem senkrechten Zylinder durch einen reibungsfreien Kolben mit {A} cm² Querschnitt abgeschlossen. Die Gesamtmasse von Kolben und Last beträgt {m} kg. Der Außenluftdruck ist P₀ = {P0} kPa; g = 10 m/s².")),
        },
        { // k2 ters, asılı piston
          vars: { P0: 100, m: { values: [1, 2, 3] }, A: { values: [40, 50, 100] }, Pe: "100 * m / A", P: "P0 - Pe", Fg: "P * A / 10", dd: 2 },
          figure: (v, f) => pisFig(f, { yon: "ters", A: v.A, gaz: 0.4, yuk: { et: f.$("m") + " kg", h: 14 + 3 * v.m }, et: "P", not: [["A = " + f.$("A") + " cm²", 230, 70], ["P₀ = " + f.$("P0") + " kPa", 230, 110]] }),
          text: X((w) => w("Ağzı aşağıya bakan düşey bir silindirin kapalı üst kısmındaki gaz, kesit alanı {A} cm² olan sürtünmesiz bir pistonla alttan kapatılmıştır; pistona (pistonun kendi ağırlığı dahil) toplam kütlesi {m} kg olan bir cisim asılıdır. Dış hava basıncı P₀ = {P0} kPa'dır; g = 10 m/s².",
            "The gas in the closed upper part of a vertical cylinder with its open end facing down is closed from below by a frictionless piston of cross-section {A} cm²; a body with a total mass (including the piston itself) of {m} kg hangs from the piston. The outside air pressure is P₀ = {P0} kPa; g = 10 m/s².",
            "Das Gas im geschlossenen oberen Teil eines senkrechten Zylinders mit nach unten gerichteter Öffnung ist von unten durch einen reibungsfreien Kolben mit {A} cm² Querschnitt abgeschlossen; am Kolben hängt ein Körper mit einer Gesamtmasse (einschließlich Kolben) von {m} kg. Der Außenluftdruck ist P₀ = {P0} kPa; g = 10 m/s².")),
        },
        { // k3 yatay, yay
          vars: { P0: 100, F: { values: [50, 100, 150, 200] }, A: { values: [20, 25, 40, 50] }, Pe: "10 * F / A", P: "P0 + Pe", Fg: "P * A / 10", dd: 3 },
          figure: (v, f) => pisFig(f, { yon: "yatay", A: v.A, yay: { et: "F = " + f.$("F") + " N" }, et: "P", not: [["A = " + f.$("A") + " cm²", 40, 160], ["P₀ = " + f.$("P0") + " kPa", 40, 180]] }),
          text: X((w) => w("Yatay bir silindirde, kesit alanı {A} cm² olan sürtünmesiz bir piston gazı kapatıyor. Pistonla silindirin dışındaki sabit bir duvar arasındaki sıkışmış yay, pistona gaza doğru {F} N'luk kuvvet uyguluyor. Dış hava basıncı P₀ = {P0} kPa'dır.",
            "In a horizontal cylinder a frictionless piston of cross-section {A} cm² traps a gas. A compressed spring between the piston and a fixed wall outside the cylinder pushes the piston toward the gas with a force of {F} N. The outside air pressure is P₀ = {P0} kPa.",
            "In einem waagerechten Zylinder schließt ein reibungsfreier Kolben mit {A} cm² Querschnitt ein Gas ein. Eine zusammengedrückte Feder zwischen dem Kolben und einer festen Wand außerhalb des Zylinders drückt den Kolben mit {F} N zum Gas hin. Der Außenluftdruck ist P₀ = {P0} kPa.")),
        },
        { // k4 su sütunu + piston
          vars: { P0: 100, m: { values: [1, 2] }, A: { values: [20, 25, 40, 50] }, h: { values: [20, 30, 40, 50] }, Pe: "100 * m / A + 0.1 * h", P: "P0 + Pe", Fg: "P * A / 10", dd: 1 },
          figure: (v, f) => pisFig(f, { yon: "dik", A: v.A, su: v.h * 0.6, et: "P", not: [["A = " + f.$("A") + " cm²", 230, 70], [FC(f, "piston: ", "piston: ", "Kolben: ") + f.$("m") + " kg", 230, 90], ["h = " + f.$("h") + " cm", 230, 110], ["P₀ = " + f.$("P0") + " kPa", 230, 130]] }),
          text: X((w) => w("Düşey bir silindirde, kesit alanı {A} cm² olan ve kütlesi {m} kg olan sürtünmesiz bir piston gazı kapatıyor. Pistonun üstünde {h} cm yüksekliğinde su vardır (d = 1000 kg/m³; silindir üstten açıktır). Dış hava basıncı P₀ = {P0} kPa'dır; g = 10 m/s².",
            "In a vertical cylinder a frictionless piston of mass {m} kg and cross-section {A} cm² traps a gas. There is a layer of water {h} cm high above the piston (d = 1000 kg/m³; the cylinder is open at the top). The outside air pressure is P₀ = {P0} kPa; g = 10 m/s².",
            "In einem senkrechten Zylinder schließt ein reibungsfreier Kolben der Masse {m} kg und {A} cm² Querschnitt ein Gas ein. Über dem Kolben steht eine {h} cm hohe Wasserschicht (d = 1000 kg/m³; der Zylinder ist oben offen). Der Außenluftdruck ist P₀ = {P0} kPa; g = 10 m/s².")),
        },
        { // k5 dağ gölü yakını, düşük dış basınç
          vars: { P0: { values: [80, 85, 90] }, m: { values: [2, 3, 4, 5] }, A: { values: [20, 25, 40, 50] }, Pe: "100 * m / A", P: "P0 + Pe", Fg: "P * A / 10", dd: 2 },
          figure: (v, f) => pisFig(f, { yon: "dik", A: v.A, gaz: 0.6, yuk: { et: f.$("m") + " kg", h: 14 + 3 * v.m }, et: "P", not: [["A = " + f.$("A") + " cm²", 230, 90], [FC(f, "yüksek yer:", "high altitude:", "Hochgebirge:"), 230, 120], ["P₀ = " + f.$("P0") + " kPa", 230, 140]] }),
          text: X((w) => w("Yüksek bir rakımdaki gözlemevinde, dış hava basıncının P₀ = {P0} kPa olduğu bir günde, düşey bir silindirdeki gaz sürtünmesiz bir pistonla kapatılıyor. Piston ve üstündeki yük birlikte {m} kg, silindirin kesit alanı {A} cm²; g = 10 m/s².",
            "At an observatory at high altitude, on a day when the outside air pressure is P₀ = {P0} kPa, the gas in a vertical cylinder is sealed by a frictionless piston. Piston and load together have {m} kg, the cylinder cross-section is {A} cm²; g = 10 m/s².",
            "In einem Observatorium in großer Höhe wird an einem Tag, an dem der Außenluftdruck P₀ = {P0} kPa beträgt, das Gas in einem senkrechten Zylinder durch einen reibungsfreien Kolben abgeschlossen. Kolben und Last wiegen zusammen {m} kg, der Zylinderquerschnitt beträgt {A} cm²; g = 10 m/s².")),
        },
      ],
    });
  }

  // ======================= AİLE C: derinlik-grafik =======================
  const AILE_C = "derinlik-grafik";
  // basınç–derinlik grafiği: tek doğru (o.rho, o.pb) + işaretli nokta; ikiGrafik için o.K / o.L
  function grafFig(f, o) {
    const s = f.svg(340, 190), G = { x: 56, y: 22, w: 190, h: 130, xmax: o.xmax, ymax: o.ymax, xLabel: "h (m)", yLabel: "P (kPa)", fx: f.n, fy: f.n };
    const line = (pb, rho) => [[0, pb], [o.xmax, pb + rho * o.xmax / 100]];
    if (o.L) s.add(f.ikiGrafik({ ...G, xticks: o.xt || [], yticks: o.yt || [], pts: [] }, line(o.K.pb, o.K.rho), line(o.L.pb, o.L.rho)));
    else s.add(f.graph({ ...G, xticks: o.xt || [], yticks: o.yt || [], pts: line(o.pb, o.rho) }));
    (o.dots || []).forEach(([h, P]) => s.add(f.dot(G.x + h / G.xmax * G.w, G.y + G.h - P / o.ymax * G.h, 3.5)));
    // sag: [h, P, yazı, üst]: nokta etiketi çizgiye binmesin diye üst doğru için sol-üste, alt doğru için sağ-alta konur
    (o.sag || []).forEach(([h, P, t, ust]) => s.add(ust ? f.text(G.x + h / G.xmax * G.w - 8, G.y + G.h - P / o.ymax * G.h - 10, t, { a: "end", cls: "mut", halo: true }) : f.text(G.x + h / G.xmax * G.w + 8, G.y + G.h - P / o.ymax * G.h + 11, t, { a: "start", cls: "mut", halo: true })));
    (o.not || []).forEach(([t, x, y]) => s.add(f.text(x, y, t, { a: "start", halo: true })));
    return s;
  }


  // göl/deniz kesiti: yüzeyden h derinlikte dalgıç; derinlik ölçekli (3 px/m)
  function golFig(f, o) {
    const s = f.svg(340, 190), X0 = 50, W = 230, BY = 22, BH = 140, lh = 126, yTop = BY + BH - lh, yd = yTop + 3 * o.h;
    s.add(f.kapSivi(X0, BY, W, BH, lh, { kind: "akvaryum" }));
    s.add(f.dimV(X0 + 150, yTop, yd, "h = " + o.hEt, false, true), f.circle(X0 + 100, yd, 6, "obj"), f.text(X0 + 100, yd + 15, FC(f, "dalgıç", "diver", "Taucher"), { halo: true }));
    s.add(f.text(X0 + 10, yTop + 18, "d = " + o.dEt + " kg/m³", { a: "start", halo: true }));
    return s;
  }
  // iki ayrı kapta K ve L sıvıları; aynı h derinliğinde manometre okumaları (ok. etiketleri kaptan taşmaz)
  // o: {h (m), PK, PL (okuma), pb (yüzey basıncı; verilirse yüzey yazısı)}
  function ikiKapFig(f, o) {
    const s = f.svg(340, 190), W = 130, BY = 30, BH = 130, lh = 104, yTop = BY + BH - lh, yd = yTop + 16 * o.h;
    [[15, "K", o.PK, 0], [195, "L", o.PL, 1]].forEach(([x, ad, P, i]) => {
      s.add(f.kapSivi(x, BY, W, BH, lh, { kind: (o.kinds || ["beher", "beher"])[i] }), f.text(x + W / 2, 16, ad, { cls: "b", size: 14 }));
      s.add(f.dimV(x + 14, yTop, yd, "h = " + f.$("h") + " m", false, true), f.circle(x + 90, yd, 5, "obj"), f.text(x + 90, yd + 15, f.n(P) + " kPa", { halo: true }));
      if (o.pb) s.add(f.text(x + 6, yTop - 11, "P₀ = " + f.n(o.pb) + " kPa", { a: "start", cls: "mut", halo: true }));
    });
    return s;
  }
  // sütun grafiği: yüzeyde ve h1 derinliğinde toplam basınç; sütun boyu basınçla orantılı
  function barFig(f, o) {
    const s = f.svg(340, 190), x0 = 56, y0 = 156, hh = 124, bw = 52;
    s.add(f.arrow(x0, y0 + 4, x0, y0 - hh - 14), f.arrow(x0 - 4, y0, x0 + 190, y0), f.text(x0 + 6, y0 - hh - 14, "P (kPa)", { a: "start" }));
    [[0, o.P0, 20], [o.h1, o.P1, 100]].forEach(([h, P, dx]) => {
      const bh = P / o.ymax * hh;
      s.add(f.rect(x0 + dx, y0 - bh, bw, bh, "obj"), f.text(x0 + dx + bw / 2, y0 - bh - 10, f.n(P), { halo: true }), f.text(x0 + dx + bw / 2, y0 + 14, h === 0 ? FC(f, "yüzey", "surface", "Oberfläche") : "h = " + f.$("h1") + " m", { cls: "mut" }));
    });
    return s;
  }
  // derinliğin aşağı doğru arttığı grafik: yatay P, düşey h (aşağı); doğru orijinden
  function ingFig(f, o) {
    const s = f.svg(340, 190), x0 = 56, y0 = 22, w = 190, hh = 130, xe = o.rho * o.hmax / 100;  // h = hmax'ta P
    const X = (P) => x0 + P / o.pmax * w, Y = (h) => y0 + h / o.hmax * hh;
    s.add(f.arrow(x0 - 4, y0, x0 + w + 18, y0), f.arrow(x0, y0 - 4, x0, y0 + hh + 18), f.text(x0 + w + 22, y0, "P (kPa)", { a: "start" }), f.text(x0 + 8, y0 + hh + 18, "h (m)", { a: "start" }));
    s.add(f.polyline([[X(0), Y(0)], [X(xe), Y(o.hmax)]], "plot"));
    const hx = o.Px * 100 / o.rho;
    s.add(f.dashed(X(o.Px), y0, X(o.Px), Y(hx)), f.dashed(x0, Y(hx), X(o.Px), Y(hx)), f.dot(X(o.Px), Y(hx), 3.5), f.text(X(o.Px), y0 - 10, f.$("Px"), { cls: "mut" }), f.text(x0 - 6, Y(hx), "?", { a: "end", cls: "b" }), f.text(x0 - 6, y0 + 10, "0", { a: "end", cls: "mut" }));
    s.add(f.text(X(o.Px) + 10, y0 + 40, "d = " + f.$("rho") + " kg/m³", { a: "start", halo: true }));
    return s;
  }

  // ---------- C1) KOLAY ----------
  {
    QB.add({
      id: "fiz10-basinc-derinlik-grafik", subject: "fizik", topic: "basinc", grade: 10, level: 1,
      aile: AILE_C, unit: U("kg/m³"), decimals: 0,
      scenarios: [
        { // k1 grafikten özkütle
          vars: { rho: { values: [800, 900, 1000, 1200] }, h1: { values: [2, 4, 5] }, P1: "rho * h1 / 100" },
          answer: "rho",
          distractors: ["10 * P1 / h1", "P1 / h1", "1000 * P1 / h1", "100 * P1 * h1", "P1 * h1 / 10"],
          figure: (v, f) => grafFig(f, { xmax: 6, ymax: 80, rho: v.rho, pb: 0, xt: [v.h1], yt: [v.P1], dots: [[v.h1, v.P1]] }),
          text: X((w) => w("Şekildeki grafik, bir göldeki sıvının yüzeyinden itibaren derinliğe göre ölçülen sıvı basıncını gösteriyor (grafik, orijinden geçen bir doğrudur). Sıvının özkütlesi kaç kg/m³'tür? (g = 10 m/s²)",
            "The graph shows the liquid pressure measured in a lake against the depth below the surface (the graph is a straight line through the origin). What is the density of the liquid, in kg/m³? (g = 10 m/s²)",
            "Das Diagramm zeigt den in einem See gemessenen Flüssigkeitsdruck in Abhängigkeit von der Tiefe unter der Oberfläche (das Diagramm ist eine Gerade durch den Ursprung). Wie groß ist die Dichte der Flüssigkeit, in kg/m³? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Grafikten h = {h1} m derinlikte P = {P1} kPa = {=P1*1000:0} Pa okunuyor.", "From the graph, at depth h = {h1} m the pressure is P = {P1} kPa = {=P1*1000:0} Pa.", "Aus dem Diagramm: in h = {h1} m Tiefe beträgt der Druck P = {P1} kPa = {=P1*1000:0} Pa."),
            w("P = d g h → d = {=P1*1000:0} / (10 · {h1}) = {rho} kg/m³.", "P = d g h → d = {=P1*1000:0} / (10 · {h1}) = {rho} kg/m³.", "P = d g h → d = {=P1*1000:0} / (10 · {h1}) = {rho} kg/m³."),
          ]),
        },
        { // k2 göl/deniz kesiti: dalgıcın bulunduğu derinlikte sıvı basıncı
          vars: { rho: { values: [1000, 1030, 1100] }, h: { values: [5, 8, 10, 15, 20, 25, 30] } },
          unit: U("kPa"), decimals: 1,
          answer: "rho * h / 100",
          distractors: ["rho * h / 10", "rho * h / 1000", "rho * h / 100 + 100", "rho / h", "rho * h"],
          figure: (v, f) => golFig(f, { h: v.h, hEt: f.$("h") + " m", dEt: f.$("rho") }),
          text: X((w) => w("Bir dalgıç, özkütlesi {rho} kg/m³ olan bir deniz suyunda yüzeyden {h} m derinliğe iniyor (şekil). Dalgıcın bulunduğu noktada yalnız sıvının oluşturduğu basınç kaç kPa'dır? (g = 10 m/s²)",
            "A diver descends to a depth of {h} m below the surface in sea water of density {rho} kg/m³ (figure). What is the pressure caused by the liquid alone at the diver's position, in kPa? (g = 10 m/s²)",
            "Ein Taucher taucht in Meerwasser der Dichte {rho} kg/m³ bis in {h} m Tiefe unter der Oberfläche (Abbildung). Wie groß ist der allein durch die Flüssigkeit verursachte Druck an der Position des Tauchers, in kPa? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Sıvı basıncı P = d g h bağıntısıyla bulunur: d = {rho} kg/m³, g = 10 m/s², h = {h} m.", "Liquid pressure is found from P = d g h: d = {rho} kg/m³, g = 10 m/s², h = {h} m.", "Der Flüssigkeitsdruck ergibt sich aus P = d g h: d = {rho} kg/m³, g = 10 m/s², h = {h} m."),
            w("P = {rho} · 10 · {h} = {=rho*10*h:0} Pa = {=rho*h/100:1} kPa.", "P = {rho} · 10 · {h} = {=rho*10*h:0} Pa = {=rho*h/100:1} kPa.", "P = {rho} · 10 · {h} = {=rho*10*h:0} Pa = {=rho*h/100:1} kPa."),
          ]),
        },
        { // k3 iki sıvı: ρL, ρK ve basınç oranı
          vars: { rhoK: { values: [800, 1000, 1200] }, rhoL: { values: [700, 900, 1100, 1300] }, h: { values: [4, 5] }, PK: "rhoK * h / 100", PL: "rhoL * h / 100" },
          where: ["abs(rhoL - rhoK) >= 300"],
          answer: "rhoL",
          distractors: ["rhoK * PK / PL", "100 * PL * h", "PL / h", "rhoK + PL", "10 * PL / h"],
          figure: (v, f) => grafFig(f, { xmax: 6, ymax: 80, K: { pb: 0, rho: v.rhoK }, L: { pb: 0, rho: v.rhoL }, xt: [v.h], yt: [v.PK], sag: [[v.h, v.PL, f.$("PL"), v.PL > v.PK]], dots: [[v.h, v.PK], [v.h, v.PL]] }),
          text: X((w) => w("Şekildeki grafikte K ve L sıvılarının içinde derinliğe göre ölçülen basınçlar verilmiştir. K sıvısının özkütlesi {rhoK} kg/m³ olduğuna göre L sıvısının özkütlesi kaç kg/m³'tür? (g = 10 m/s²)",
            "The graph shows the pressures measured in liquids K and L against depth. If the density of liquid K is {rhoK} kg/m³, what is the density of liquid L, in kg/m³? (g = 10 m/s²)",
            "Das Diagramm zeigt die in den Flüssigkeiten K und L gemessenen Drücke in Abhängigkeit von der Tiefe. Wenn die Dichte der Flüssigkeit K {rhoK} kg/m³ beträgt, wie groß ist die Dichte der Flüssigkeit L, in kg/m³? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Aynı derinlikte basınçlar özkütleyle orantılıdır: P_L / P_K = d_L / d_K. Grafikten h = {h} m'de P_K = {PK} kPa, P_L = {PL} kPa.", "At the same depth the pressures are proportional to the densities: P_L / P_K = d_L / d_K. From the graph at h = {h} m: P_K = {PK} kPa, P_L = {PL} kPa.", "In gleicher Tiefe sind die Drücke proportional zu den Dichten: P_L / P_K = d_L / d_K. Aus dem Diagramm bei h = {h} m: P_K = {PK} kPa, P_L = {PL} kPa."),
            w("d_L = {rhoK} · {PL} / {PK} = {rhoL} kg/m³.", "d_L = {rhoK} · {PL} / {PK} = {rhoL} kg/m³.", "d_L = {rhoK} · {PL} / {PK} = {rhoL} kg/m³."),
          ]),
        },
        { // k4 açık havuz: toplam basınç, sütun grafiği
          vars: { rho: { values: [800, 1000, 1200] }, h1: { values: [5, 10, 15, 20] }, P1: "100 + rho * h1 / 100" },
          answer: "rho",
          distractors: ["100 * P1 / h1", "(P1 - 100) / h1", "10 * (P1 - 100) / h1", "1000 * (P1 - 100) / h1", "P1 - 100"],
          figure: (v, f) => barFig(f, { P0: 100, P1: v.P1, h1: v.h1, ymax: 400 }),
          text: X((w) => w("Şekildeki sütun grafiği, üstü açık bir havuzda sıvının yüzeyinde ve {h1} m derinlikte ölçülen toplam basıncı (sıvı basıncı + açık hava basıncı) gösteriyor. Sıvının özkütlesi kaç kg/m³'tür? (g = 10 m/s²)",
            "The bar chart shows the total pressure (liquid pressure + atmospheric pressure) measured in an open pool at the liquid surface and at a depth of {h1} m. What is the density of the liquid, in kg/m³? (g = 10 m/s²)",
            "Das Säulendiagramm zeigt den in einem offenen Becken an der Flüssigkeitsoberfläche und in {h1} m Tiefe gemessenen Gesamtdruck (Flüssigkeitsdruck + Luftdruck). Wie groß ist die Dichte der Flüssigkeit, in kg/m³? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Toplam basınç P = P₀ + d g h; yalnız sıvının oluşturduğu basınç: {P1} − 100 = {=P1-100:0} kPa = {=(P1-100)*1000:0} Pa (h = {h1} m).", "Total pressure P = P₀ + d g h; the pressure due to the liquid alone: {P1} − 100 = {=P1-100:0} kPa = {=(P1-100)*1000:0} Pa (h = {h1} m).", "Gesamtdruck P = P₀ + d g h; der Druck allein durch die Flüssigkeit: {P1} − 100 = {=P1-100:0} kPa = {=(P1-100)*1000:0} Pa (h = {h1} m)."),
            w("d = {=(P1-100)*1000:0} / (10 · {h1}) = {rho} kg/m³.", "d = {=(P1-100)*1000:0} / (10 · {h1}) = {rho} kg/m³.", "d = {=(P1-100)*1000:0} / (10 · {h1}) = {rho} kg/m³."),
          ]),
        },
        { // k5 ters: basınçtan derinlik
          vars: { rho: { values: [800, 1000, 1200] }, Px: { values: [24, 36, 40, 48, 60, 72, 96] }, hx: "100 * Px / rho" },
          where: [isInt("10 * hx")],
          unit: U("m"), decimals: 1,
          answer: "hx",
          distractors: ["Px / rho", "10 * Px / rho", "1000 * Px / rho", "Px * rho / 100", "Px / 10"],
          figure: (v, f) => ingFig(f, { rho: v.rho, Px: v.Px, pmax: 150, hmax: 12 }),
          text: X((w) => w("Şekildeki grafikte derinlik düşey eksende aşağı doğru artıyor; grafik, özkütlesi {rho} kg/m³ olan bir sıvının içinde sıvı basıncının derinlikle değişimini gösteriyor (orijinden geçen doğru). Basıncın {Px} kPa olduğu noktanın sıvı yüzeyinden derinliği kaç m'dir? (g = 10 m/s²)",
            "In the graph the depth increases downward on the vertical axis; it shows how the liquid pressure varies with depth in a liquid of density {rho} kg/m³ (a straight line through the origin). What is the depth below the surface of the point where the pressure is {Px} kPa, in m? (g = 10 m/s²)",
            "Im Diagramm nimmt die Tiefe auf der senkrechten Achse nach unten zu; es zeigt, wie der Flüssigkeitsdruck in einer Flüssigkeit der Dichte {rho} kg/m³ mit der Tiefe zunimmt (Gerade durch den Ursprung). In welcher Tiefe unter der Oberfläche herrscht ein Druck von {Px} kPa, in m? (g = 10 m/s²)")),
          steps: X((w) => [
            w("P = d g h → h = P / (d g) = {=Px*1000:0} / ({rho} · 10).", "P = d g h → h = P / (d g) = {=Px*1000:0} / ({rho} · 10).", "P = d g h → h = P / (d g) = {=Px*1000:0} / ({rho} · 10)."),
            w("h = {hx} m.", "h = {hx} m.", "h = {hx} m."),
          ]),
        },
      ],
    });
  }

  // ---------- C2) AÇIK UÇLU ----------
  {
    QB.add({
      id: "yazili-basinc-derinlik-grafik-sivilar", subject: "fizik", topic: "basinc", grade: 10, level: 2,
      aile: AILE_C, type: "yazili", outcome: "FİZ.9.3.2",
      parts: [
        { kind: "number", points: 2, unit: U("kg/m³"), answer: "rhoK", decimals: 0,
          text: L3("K sıvısının özkütlesi kaç kg/m³'tür? (g = 10 m/s²)", "What is the density of liquid K, in kg/m³? (g = 10 m/s²)", "Wie groß ist die Dichte der Flüssigkeit K, in kg/m³? (g = 10 m/s²)"),
          solution: L3("Sıvının oluşturduğu basınç: ({PK} − {PbK}) kPa = {=(PK-PbK)*1000:0} Pa. d = P / (g h) = {=(PK-PbK)*1000:0} / (10 · {h}) = {rhoK} kg/m³.", "Pressure due to the liquid alone: ({PK} − {PbK}) kPa = {=(PK-PbK)*1000:0} Pa. d = P / (g h) = {=(PK-PbK)*1000:0} / (10 · {h}) = {rhoK} kg/m³.", "Druck allein durch die Flüssigkeit: ({PK} − {PbK}) kPa = {=(PK-PbK)*1000:0} Pa. d = P / (g h) = {=(PK-PbK)*1000:0} / (10 · {h}) = {rhoK} kg/m³.") },
        { kind: "number", points: 2, unit: U("kg/m³"), answer: "rhoL", decimals: 0,
          text: L3("L sıvısının özkütlesi kaç kg/m³'tür?", "What is the density of liquid L, in kg/m³?", "Wie groß ist die Dichte der Flüssigkeit L, in kg/m³?"),
          solution: L3("d = ({PL} − {PbL}) · 1000 / (10 · {h}) = {rhoL} kg/m³.", "d = ({PL} − {PbL}) · 1000 / (10 · {h}) = {rhoL} kg/m³.", "d = ({PL} − {PbL}) · 1000 / (10 · {h}) = {rhoL} kg/m³.") },
        { kind: "number", points: 2, unit: U("kPa"), answer: "PK2", decimals: 0,
          text: L3("K sıvısında {h2} m derinlikteki toplam basınç kaç kPa'dır?", "What is the total pressure at a depth of {h2} m in liquid K, in kPa?", "Wie groß ist der Gesamtdruck in {h2} m Tiefe in der Flüssigkeit K, in kPa?"),
          solution: L3("P = P_yüzey + d g h = {PbK} + {rhoK} · 10 · {h2} / 1000 = {PK2} kPa.", "P = P_surface + d g h = {PbK} + {rhoK} · 10 · {h2} / 1000 = {PK2} kPa.", "P = P_Oberfläche + d g h = {PbK} + {rhoK} · 10 · {h2} / 1000 = {PK2} kPa.") },
        { kind: "select", points: 1,
          text: L3("Hangi sıvının özkütlesi daha büyüktür?", "Which liquid has the greater density?", "Welche Flüssigkeit hat die größere Dichte?"),
          options: [L3("K sıvısınınki", "That of liquid K", "Die der Flüssigkeit K"), L3("L sıvısınınki", "That of liquid L", "Die der Flüssigkeit L"), L3("İkisinin özkütlesi eşittir", "Both densities are equal", "Beide Dichten sind gleich")], answer: "dd",
          solution: L3("Basıncın derinlikle artış hızı (eğim) d g'ye eşittir; aynı derinlikte yüzeyden fazla artan sıvı daha yoğundur: {if:dd == 1|K'de artış daha büyük, K'nin özkütlesi büyük.|{if:dd == 2|L'de artış daha büyük, L'nin özkütlesi büyük.|İki sıvıda artış eşit (paralel doğrular); özkütleler eşit, fark yalnız yüzey basıncındadır.}}", "The rate at which pressure increases with depth (the slope) equals d g; the liquid whose pressure rises more at the same depth is denser: {if:dd == 1|the rise in K is larger, so K is denser.|{if:dd == 2|the rise in L is larger, so L is denser.|The rise is the same in both (parallel lines); the densities are equal and only the surface pressure differs.}}", "Die Zunahme des Drucks mit der Tiefe (die Steigung) ist gleich d g; die Flüssigkeit, deren Druck in gleicher Tiefe stärker zunimmt, ist dichter: {if:dd == 1|In K ist die Zunahme größer, also ist K dichter.|{if:dd == 2|In L ist die Zunahme größer, also ist L dichter.|Die Zunahme ist in beiden gleich (parallele Geraden); die Dichten sind gleich, nur der Oberflächendruck unterscheidet sich.}}") },
        { kind: "text", points: 3,
          text: L3("Basınç–derinlik grafiğinde doğrunun eğimi neyi gösterir? Eğimi, sıvı basıncı bağıntısıyla ilişkilendirerek açıklayınız; doğrunun düşey eksenle kesiştiği değerin anlamını da yazınız.", "What does the slope of the line in a pressure–depth graph represent? Explain it using the liquid pressure formula, and state what the value where the line meets the vertical axis means.", "Was gibt die Steigung der Geraden im Druck-Tiefe-Diagramm an? Erklären Sie sie mit der Formel für den Flüssigkeitsdruck und geben Sie an, was der Wert beim Schnitt der Geraden mit der senkrechten Achse bedeutet."),
          model: L3("Sıvı basıncı P = P₀ + d g h bağıntısıyla verilir; h derinliğe göre grafik bir doğrudur. Doğrunun eğimi ΔP / Δh = d g'dir; yani eğim sıvının özkütlesiyle (g sabitken) doğru orantılıdır, eğimi büyük olan sıvı daha yoğundur. Doğrunun düşey eksenle kesiştiği değer h = 0 (sıvı yüzeyi) için basınçtır; açık bir kapta bu değer açık hava basıncı P₀'dır, yalnız sıvı basıncı çizilmişse sıfırdır.", "Liquid pressure is given by P = P₀ + d g h; against depth h the graph is a straight line. The slope of the line is ΔP / Δh = d g, so the slope is proportional to the liquid's density (with g constant); the liquid with the steeper line is denser. The value where the line meets the vertical axis is the pressure at h = 0 (the liquid surface); in an open container this is the atmospheric pressure P₀, and it is zero if only the liquid pressure is plotted.", "Der Flüssigkeitsdruck ist P = P₀ + d g h; über der Tiefe h ist das Diagramm eine Gerade. Die Steigung der Geraden ist ΔP / Δh = d g, also proportional zur Dichte der Flüssigkeit (bei konstantem g); die Flüssigkeit mit der steileren Geraden ist dichter. Der Wert beim Schnitt mit der senkrechten Achse ist der Druck bei h = 0 (Flüssigkeitsoberfläche); in einem offenen Gefäß ist das der Luftdruck P₀, null, wenn nur der Flüssigkeitsdruck aufgetragen ist."),
          rubric: [
            { points: 1, text: L3("Eğimin d g olduğunu (ΔP / Δh) yazar.", "Writes that the slope is d g (ΔP / Δh).", "Schreibt, dass die Steigung d g (ΔP / Δh) ist.") },
            { points: 1, text: L3("Eğimi büyük olan sıvının özkütlesinin büyük olduğunu belirtir.", "States that the liquid with the larger slope has the larger density.", "Gibt an, dass die Flüssigkeit mit der größeren Steigung die größere Dichte hat.") },
            { points: 1, text: L3("Düşey eksenle kesişimin yüzeydeki basınç (açık hava basıncı) olduğunu belirtir.", "States that the intercept on the vertical axis is the surface pressure (atmospheric pressure).", "Gibt an, dass der Achsenabschnitt der Druck an der Oberfläche (Luftdruck) ist.") },
          ] },
      ],
      scenarios: [
        { // k1 yalnız sıvı basıncı, L daha yoğun
          vars: { h: { values: [3, 4] }, rhoK: { values: [700, 800] }, rhoL: { values: [1100, 1200] }, PbK: 0, PbL: 0, PK: "PbK + rhoK * h / 100", PL: "PbL + rhoL * h / 100", h2: { values: [6, 8] }, PK2: "PbK + rhoK * h2 / 100", dd: 2 },
          where: ["h2 == 2 * h"],
          figure: (v, f) => grafFig(f, { xmax: 8, ymax: 100, K: { pb: v.PbK, rho: v.rhoK }, L: { pb: v.PbL, rho: v.rhoL }, xt: [v.h], yt: [v.PK], sag: [[v.h, v.PL, f.$("PL"), v.PL > v.PK]], dots: [[v.h, v.PK], [v.h, v.PL]] }),
          text: X((w) => w("Bir kimya deneyinde K ve L sıvıları ayrı ayrı yüksek kaplara doldurulup sıvı yüzeyinden itibaren derinliğe göre yalnız sıvının oluşturduğu basınç ölçülüyor; sonuçlar şekildeki grafikte verilmiştir (g = 10 m/s²).",
            "In a chemistry experiment liquids K and L are poured into separate tall containers and the pressure due to the liquid alone is measured against depth below its surface; the results are shown in the graph (g = 10 m/s²).",
            "Bei einem Chemieversuch werden die Flüssigkeiten K und L in getrennte hohe Gefäße gefüllt und der allein durch die Flüssigkeit verursachte Druck wird in Abhängigkeit von der Tiefe unter der Oberfläche gemessen; die Ergebnisse zeigt das Diagramm (g = 10 m/s²).")),
        },
        { // k2 yalnız sıvı basıncı, K daha yoğun
          vars: { h: { values: [3, 4] }, rhoK: { values: [1100, 1200] }, rhoL: { values: [700, 800] }, PbK: 0, PbL: 0, PK: "PbK + rhoK * h / 100", PL: "PbL + rhoL * h / 100", h2: { values: [6, 8] }, PK2: "PbK + rhoK * h2 / 100", dd: 1 },
          where: ["h2 == 2 * h"],
          figure: (v, f) => ikiKapFig(f, { h: v.h, PK: v.PK, PL: v.PL }),
          text: X((w) => w("Bir araştırma gemisinin laboratuvarında deniz suyu (K) ve bir yağ numunesi (L) ayrı ayrı derin kaplara konuyor; her kapta yüzeyden {h} m derinlikteki bir noktada bir manometre yalnız sıvının oluşturduğu basıncı ölçüyor. Okumalar şekilde verilmiştir (g = 10 m/s²).",
            "In the laboratory of a research ship sea water (K) and an oil sample (L) are put into separate deep containers; in each container a pressure gauge at a depth of {h} m below the surface measures the pressure due to the liquid alone. The readings are shown in the figure (g = 10 m/s²).",
            "Im Labor eines Forschungsschiffs werden Meerwasser (K) und eine Ölprobe (L) in getrennte tiefe Gefäße gefüllt; in jedem Gefäß misst ein Manometer in {h} m Tiefe unter der Oberfläche den allein durch die Flüssigkeit verursachten Druck. Die Messwerte zeigt die Abbildung (g = 10 m/s²).")),
        },
        { // k3 açık kap, toplam basınç; K daha yoğun
          vars: { h: { values: [4, 5] }, rhoK: { values: [1200, 1300] }, rhoL: { values: [700, 800] }, PbK: 100, PbL: 100, PK: "PbK + rhoK * h / 100", PL: "PbL + rhoL * h / 100", h2: { values: [8, 10] }, PK2: "PbK + rhoK * h2 / 100", dd: 1 },
          where: ["h2 == 2 * h"],
          figure: (v, f) => grafFig(f, { xmax: 6, ymax: 190, K: { pb: v.PbK, rho: v.rhoK }, L: { pb: v.PbL, rho: v.rhoL }, xt: [v.h], yt: [v.PbK, v.PK], sag: [[v.h, v.PL, f.$("PL"), v.PL > v.PK]], dots: [[v.h, v.PK], [v.h, v.PL]] }),
          text: X((w) => w("Üstü açık iki havuzda K ve L sıvıları vardır. Her havuzda sıvı yüzeyinden itibaren derinliğe göre toplam basınç (sıvı basıncı + açık hava basıncı) ölçülüyor ve şekildeki grafik elde ediliyor. Yüzeydeki toplam basınç her ikisinde de {PbK} kPa'dır (g = 10 m/s²).",
            "Two open pools contain liquids K and L. In each pool the total pressure (liquid pressure + atmospheric pressure) is measured against depth below the surface and the graph in the figure is obtained. At the surface the total pressure is {PbK} kPa in both (g = 10 m/s²).",
            "Zwei offene Becken enthalten die Flüssigkeiten K und L. In jedem Becken wird der Gesamtdruck (Flüssigkeitsdruck + Luftdruck) in Abhängigkeit von der Tiefe unter der Oberfläche gemessen, und es entsteht das Diagramm in der Abbildung. An der Oberfläche beträgt der Gesamtdruck in beiden {PbK} kPa (g = 10 m/s²).")),
        },
        { // k4 açık kap, toplam basınç; L daha yoğun
          vars: { h: { values: [3, 4] }, rhoK: { values: [800, 900] }, rhoL: { values: [1200, 1300] }, PbK: 100, PbL: 100, PK: "PbK + rhoK * h / 100", PL: "PbL + rhoL * h / 100", h2: { values: [6, 8] }, PK2: "PbK + rhoK * h2 / 100", dd: 2 },
          where: ["h2 == 2 * h"],
          figure: (v, f) => ikiKapFig(f, { h: v.h, PK: v.PK, PL: v.PL, pb: v.PbK, kinds: ["kova", "havuz"] }),
          text: X((w) => w("Bir mühendis, üstü açık bir depolama tankındaki K sıvısı ile bir atık havuzundaki L sıvısı için yüzeyden {h} m derinlikte toplam basıncı (sıvı + açık hava) ölçüyor; iki yüzeyde de basınç {PbK} kPa'dır. Okumalar şekilde verilmiştir (g = 10 m/s²).",
            "An engineer measures the total pressure (liquid + atmosphere) at a depth of {h} m below the surface for liquid K in an open storage tank and for liquid L in a waste pool; at both surfaces the pressure is {PbK} kPa. The readings are shown in the figure (g = 10 m/s²).",
            "Ein Ingenieur misst für die Flüssigkeit K in einem offenen Lagertank und die Flüssigkeit L in einem Klärbecken den Gesamtdruck (Flüssigkeit + Atmosphäre) in {h} m Tiefe unter der Oberfläche; an beiden Oberflächen beträgt der Druck {PbK} kPa. Die Messwerte zeigt die Abbildung (g = 10 m/s²).")),
        },
        { // k5 aynı sıvı, farklı yüzey basıncı (deniz kenarı ve dağ gölü)
          vars: { h: { values: [2, 3] }, rhoK: 1000, rhoL: 1000, PbK: 100, PbL: { values: [75, 80, 85] }, PK: "PbK + rhoK * h / 100", PL: "PbL + rhoL * h / 100", h2: { values: [4, 6] }, PK2: "PbK + rhoK * h2 / 100", dd: 3 },
          where: ["h2 == 2 * h"],
          figure: (v, f) => grafFig(f, { xmax: 6, ymax: 170, K: { pb: v.PbK, rho: v.rhoK }, L: { pb: v.PbL, rho: v.rhoL }, xt: [v.h], yt: [v.PbL, v.PbK, v.PK], sag: [[v.h, v.PL, f.$("PL"), false]], dots: [[v.h, v.PK], [v.h, v.PL]] }),
          text: X((w) => w("Aynı cins tatlı su, deniz kıyısındaki bir göl (K) ve yüksek bir dağdaki bir göl (L) için ayrı ayrı ölçülüyor: her gölde yüzeyden itibaren derinliğe göre toplam basınç ölçülüyor ve şekildeki grafik çiziliyor. Dağ gölünün yüzeyindeki basınç deniz kıyısındakinden farklıdır (g = 10 m/s²).",
            "The same kind of fresh water is measured in a lake at the coast (K) and in a lake on a high mountain (L): in each lake the total pressure is measured against depth below the surface and the graph in the figure is drawn. The pressure at the surface of the mountain lake differs from that at the coast (g = 10 m/s²).",
            "Dieselbe Art Süßwasser wird in einem See an der Küste (K) und in einem See auf einem hohen Berg (L) gemessen: in jedem See wird der Gesamtdruck in Abhängigkeit von der Tiefe unter der Oberfläche gemessen, und das Diagramm in der Abbildung wird gezeichnet. Der Druck an der Oberfläche des Bergsees unterscheidet sich von dem an der Küste (g = 10 m/s²).")),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
