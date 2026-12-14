// FİZİK · Manyetizma (11. sınıf, açık uçlu) — k11p3 (#174): birbirine paralel iki akımlı tel (orta noktadaki alan, birim
// boydaki kuvvet, çekme/itme, sıfır alan noktası) ve düzgün alanda dönen çerçeveli jeneratör (tepe ve etkin gerilim,
// etkin akım, ortalama güç).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k11p3.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;

  // ---------- şekil: iki düşey tel, akım okları, aralık, orta nokta M ----------
  const telFig = (f, v, o) => {
    const s = f.svg(340, 232), x1 = 120, x2 = 230, yt = 24, ya = 180;
    s.add(f.line(x1, yt, x1, ya, "ln thick"), f.line(x2, yt, x2, ya, "ln thick"),
      f.arrow(x1 - 14, 118, x1 - 14, 78, "acc", 9), f.text(x1 - 24, 100, "I₁", { a: "end", cls: "b", halo: true }));
    if (v.ayni == 1) s.add(f.arrow(x2 + 14, 118, x2 + 14, 78, "acc", 9));
    else s.add(f.arrow(x2 + 14, 78, x2 + 14, 118, "acc", 9));
    s.add(f.text(x2 + 24, 100, "I₂", { a: "start", cls: "b", halo: true }),
      f.text(x1, yt - 8, FC(f, "1", "1", "1"), { cls: "b" }), f.text(x2, yt - 8, FC(f, "2", "2", "2"), { cls: "b" }),
      f.dot((x1 + x2) / 2, 140, 3), f.text((x1 + x2) / 2, 128, "M", { cls: "b", halo: true }),
      f.dimH(x1, x2, ya + 8, "d", true, true), f.text(334, 222, o.alt, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  const Bm = "40 * abs(I1 + (1 - 2 * ayni) * I2) / d";
  const x0 = "if(ayni == 1, d * I1 / (I1 + I2), d * I1 / (I2 - I1))";

  QB.add({
    id: "fiz11-manyetizma-iki-paralel-tel-acik", subject: "fizik", topic: "manyetizma", grade: 11, level: 2,
    aile: "k11p3-paralel-tel", outcome: "FİZ.11.2.5",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "μT", answer: Bm, decimals: 1,
        text: L3("İki telin tam ortasındaki M noktasında bileşke manyetik alanın büyüklüğü nedir? (μ₀ / 2π = 2·10⁻⁷ T·m/A)", "What is the magnitude of the resultant magnetic field at point M, exactly halfway between the wires? (μ₀ / 2π = 2·10⁻⁷ T·m/A)", "Wie groß ist das resultierende Magnetfeld im Punkt M genau in der Mitte zwischen den Leitern? (μ₀ / 2π = 2·10⁻⁷ T·m/A)"),
        partial: [{ points: 1, text: L3("Sağ el kuralıyla M'deki iki alanın {if:ayni == 1|zıt|aynı} yönlü olduğunu belirtir.", "Uses the right-hand rule to state that the two fields at M point in {if:ayni == 1|opposite directions|the same direction}.", "Erkennt mit der Rechte-Hand-Regel, dass die beiden Felder in M {if:ayni == 1|entgegengesetzt|gleich} gerichtet sind.") }],
        solution: L3("Her telin M'ye uzaklığı d/2 = {=d/2:1} cm. B₁ = 2·10⁻⁷·{I1} / {=d/200:3} = {=40*I1/d:2} μT, B₂ = {=40*I2/d:2} μT. Akımlar {if:ayni == 1|aynı yönlü olduğundan alanlar M'de zıttır: B = B₂ − B₁|zıt yönlü olduğundan alanlar M'de aynı yönlüdür: B = B₁ + B₂} = {=" + Bm + ":2} μT.", "Each wire is d/2 = {=d/2:1} cm from M. B₁ = 2·10⁻⁷·{I1} / {=d/200:3} = {=40*I1/d:2} μT, B₂ = {=40*I2/d:2} μT. The currents are {if:ayni == 1|in the same direction, so the fields at M are opposite: B = B₂ − B₁|opposite, so the fields at M point the same way: B = B₁ + B₂} = {=" + Bm + ":2} μT.", "Jeder Leiter ist d/2 = {=d/2:1} cm von M entfernt. B₁ = 2·10⁻⁷·{I1} / {=d/200:3} = {=40*I1/d:2} μT, B₂ = {=40*I2/d:2} μT. Die Ströme sind {if:ayni == 1|gleich gerichtet, also sind die Felder in M entgegengesetzt: B = B₂ − B₁|entgegengesetzt, also zeigen die Felder in M in dieselbe Richtung: B = B₁ + B₂} = {=" + Bm + ":2} μT.") },
      { kind: "number", points: 2, unit: "μN/m", answer: "20 * I1 * I2 / d", decimals: 0,
        text: L3("Tellerin birinin 1 metrelik parçasına diğer telin uyguladığı kuvvetin büyüklüğü nedir?", "What is the magnitude of the force that one wire exerts on each metre of the other?", "Wie groß ist die Kraft, die ein Leiter auf jeden Meter des anderen ausübt?"),
        solution: L3("F / ℓ = 2·10⁻⁷ · I₁·I₂ / d = 2·10⁻⁷ · {I1} · {I2} / {=d/100:2} = {=20*I1*I2/d:1} μN/m.", "F / ℓ = 2·10⁻⁷ · I₁·I₂ / d = 2·10⁻⁷ · {I1} · {I2} / {=d/100:2} = {=20*I1*I2/d:1} μN/m.", "F / ℓ = 2·10⁻⁷ · I₁·I₂ / d = 2·10⁻⁷ · {I1} · {I2} / {=d/100:2} = {=20*I1*I2/d:1} μN/m.") },
      { kind: "select", points: 1, answer: "ans",
        options: [L3("Birbirini çeker", "They attract each other", "Sie ziehen sich an"), L3("Birbirini iter", "They repel each other", "Sie stoßen sich ab"), L3("Birbirine kuvvet uygulamaz", "They exert no force on each other", "Sie üben keine Kraft aufeinander aus")],
        text: L3("Teller birbirine nasıl bir etki yapar?", "How do the wires act on each other?", "Wie wirken die Leiter aufeinander?"),
        solution: L3("Akımları {if:ayni == 1|aynı yönlü olan paralel teller birbirini çeker|zıt yönlü olan paralel teller birbirini iter}.", "Parallel wires with currents {if:ayni == 1|in the same direction attract each other|in opposite directions repel each other}.", "Parallele Leiter mit {if:ayni == 1|gleich gerichteten Strömen ziehen sich an|entgegengesetzten Strömen stoßen sich ab}.") },
      { kind: "number", points: 3, unit: "cm", answer: x0, decimals: 1,
        text: L3("Tellerin oluşturduğu düzlemde bileşke manyetik alanın sıfır olduğu nokta 1 numaralı telden kaç cm uzaktadır?", "In the plane of the wires, how many centimetres from wire 1 is the point where the resultant magnetic field is zero?", "Wie viele Zentimeter von Leiter 1 entfernt liegt in der Ebene der Leiter der Punkt, an dem das resultierende Magnetfeld null ist?"),
        partial: [{ points: 1, text: L3("Noktanın {if:ayni == 1|teller arasında|tellerin dışında, küçük akımlı telin yanında} olduğunu gerekçesiyle belirtir.", "States with a reason that the point lies {if:ayni == 1|between the wires|outside the wires, next to the wire with the smaller current}.", "Begründet, dass der Punkt {if:ayni == 1|zwischen den Leitern|außerhalb, neben dem Leiter mit dem kleineren Strom} liegt.") }],
        solution: L3("{if:ayni == 1|Alanlar teller arasında zıt yönlüdür. Tel 1'den x uzakta: {I1} / x = {I2} / ({d} − x) → x = d·I₁ / (I₁ + I₂)|Alanlar dışarıda zıt yönlüdür ve nokta küçük akımlı tel 1'in dış yanındadır. Tel 1'den x uzakta: {I1} / x = {I2} / (x + {d}) → x = d·I₁ / (I₂ − I₁)} = {=" + x0 + ":2} cm.", "{if:ayni == 1|Between the wires the fields are opposite. At distance x from wire 1: {I1} / x = {I2} / ({d} − x) → x = d·I₁ / (I₁ + I₂)|Outside the wires the fields are opposite, and the point lies on the outer side of wire 1, which carries the smaller current. At distance x from wire 1: {I1} / x = {I2} / (x + {d}) → x = d·I₁ / (I₂ − I₁)} = {=" + x0 + ":2} cm.", "{if:ayni == 1|Zwischen den Leitern sind die Felder entgegengesetzt. Im Abstand x von Leiter 1: {I1} / x = {I2} / ({d} − x) → x = d·I₁ / (I₁ + I₂)|Außerhalb sind die Felder entgegengesetzt; der Punkt liegt an der Außenseite von Leiter 1 mit dem kleineren Strom. Im Abstand x von Leiter 1: {I1} / x = {I2} / (x + {d}) → x = d·I₁ / (I₂ − I₁)} = {=" + x0 + ":2} cm.") },
    ],
    scenarios: [
      { // k1 laboratuvar, aynı yön
        vars: { ayni: "1", ans: "1", I1: { values: [4, 6] }, I2: { values: [8, 10, 12] }, d: { values: [10, 12, 15] } },
        figure: (v, f) => telFig(f, v, { alt: FC(f, "laboratuvar düzeneği", "laboratory set-up", "Laboraufbau") }),
        text: X((w) => w("Bir fizik laboratuvarında, aralarında d = {d} cm uzaklık bulunan iki uzun düz tel düşey ve birbirine paralel olarak gerilmiştir. 1 numaralı telden I₁ = {I1} A, 2 numaralı telden I₂ = {I2} A akım aynı yönde geçmektedir. Yerin manyetik alanını önemsemeyiniz. Aşağıdaki soruları cevaplayınız.",
          "In a physics laboratory, two long straight wires d = {d} cm apart are stretched vertically and parallel to each other. Wire 1 carries I₁ = {I1} A and wire 2 carries I₂ = {I2} A, both in the same direction. Ignore the Earth's magnetic field. Answer the questions below.",
          "In einem Physiklabor sind zwei lange gerade Drähte im Abstand d = {d} cm senkrecht und parallel zueinander gespannt. Durch Leiter 1 fließt I₁ = {I1} A, durch Leiter 2 I₂ = {I2} A, beide in dieselbe Richtung. Vernachlässige das Erdmagnetfeld. Beantworte die folgenden Fragen.")),
      },
      { // k2 tramvay hattı besleme kabloları, aynı yön, büyük akım
        vars: { ayni: "1", ans: "1", I1: { values: [200, 300] }, I2: { values: [400, 500] }, d: { values: [40, 50] } },
        figure: (v, f) => telFig(f, v, { alt: FC(f, "besleme kabloları", "feeder cables", "Speisekabel") }),
        text: X((w) => w("Bir tramvay hattının yanındaki direklerde, aralarında d = {d} cm uzaklık bulunan iki paralel besleme kablosu vardır. Kablolardan aynı yönde I₁ = {I1} A ve I₂ = {I2} A akım geçmektedir. Kabloları uzun ve düz kabul ediniz; yerin manyetik alanını önemsemeyiniz. Aşağıdaki soruları cevaplayınız.",
          "On poles beside a tram line there are two parallel feeder cables d = {d} cm apart. They carry currents I₁ = {I1} A and I₂ = {I2} A in the same direction. Treat the cables as long and straight and ignore the Earth's magnetic field. Answer the questions below.",
          "An Masten neben einer Straßenbahnlinie hängen zwei parallele Speisekabel im Abstand d = {d} cm. Sie führen die Ströme I₁ = {I1} A und I₂ = {I2} A in derselben Richtung. Betrachte die Kabel als lang und gerade und vernachlässige das Erdmagnetfeld. Beantworte die folgenden Fragen.")),
      },
      { // k3 laboratuvar, zıt yön
        vars: { ayni: "0", ans: "2", I1: { values: [3, 4, 5] }, I2: { values: [9, 12, 15] }, d: { values: [6, 8] } },
        figure: (v, f) => telFig(f, v, { alt: FC(f, "zıt yönlü akımlar", "opposite currents", "Gegenströme") }),
        text: X((w) => w("Bir öğrenci, d = {d} cm aralıklı iki uzun paralel tele bir güç kaynağı bağlayarak 1 numaralı telden I₁ = {I1} A, 2 numaralı telden ise zıt yönde I₂ = {I2} A akım geçiriyor. Yerin manyetik alanını önemsemeyiniz. Aşağıdaki soruları cevaplayınız.",
          "A student connects a power supply to two long parallel wires d = {d} cm apart so that wire 1 carries I₁ = {I1} A and wire 2 carries I₂ = {I2} A in the opposite direction. Ignore the Earth's magnetic field. Answer the questions below.",
          "Eine Schülerin schließt ein Netzgerät so an zwei lange parallele Drähte im Abstand d = {d} cm an, dass durch Leiter 1 I₁ = {I1} A und durch Leiter 2 I₂ = {I2} A in entgegengesetzter Richtung fließen. Vernachlässige das Erdmagnetfeld. Beantworte die folgenden Fragen.")),
      },
      { // k4 güneş paneli tesisatında gidiş-dönüş iletkenleri, zıt yön
        vars: { ayni: "0", ans: "2", I1: { values: [10, 15] }, I2: { values: [25, 30, 40] }, d: { values: [4, 5] } },
        figure: (v, f) => telFig(f, v, { alt: FC(f, "çatıdaki iki iletken", "two conductors on a roof", "zwei Leiter auf dem Dach") }),
        text: X((w) => w("Bir binanın çatısındaki güneş paneli tesisatında, aralarında d = {d} cm uzaklık bulunan iki düz ve uzun iletken yan yana döşenmiştir. Panelden gelen 1 numaralı iletkende I₁ = {I1} A, aküden dönen 2 numaralı iletkende zıt yönde I₂ = {I2} A akım vardır. Yerin manyetik alanını önemsemeyiniz. Aşağıdaki soruları cevaplayınız.",
          "In the solar panel installation on a roof, two long straight conductors are laid side by side d = {d} cm apart. Conductor 1, coming from the panel, carries I₁ = {I1} A, and conductor 2, returning from the battery, carries I₂ = {I2} A in the opposite direction. Ignore the Earth's magnetic field. Answer the questions below.",
          "In der Solaranlage auf einem Dach liegen zwei lange gerade Leiter im Abstand d = {d} cm nebeneinander. Leiter 1 vom Modul führt I₁ = {I1} A, Leiter 2 von der Batterie zurück führt I₂ = {I2} A in entgegengesetzter Richtung. Vernachlässige das Erdmagnetfeld. Beantworte die folgenden Fragen.")),
      },
      { // k5 alüminyum fabrikasında bara iletkenleri, aynı yön, çok büyük akım
        vars: { ayni: "1", ans: "1", I1: { values: [2000, 3000] }, I2: { values: [5000, 6000] }, d: { values: [20, 25] } },
        figure: (v, f) => telFig(f, v, { alt: FC(f, "elektroliz baraları", "electrolysis busbars", "Elektrolyse-Stromschienen") }),
        text: X((w) => w("Bir alüminyum fabrikasında elektroliz hücrelerini besleyen iki uzun ve düz bakır bara, aralarında d = {d} cm uzaklık olacak biçimde paralel döşenmiştir. Baralardan aynı yönde I₁ = {I1} A ve I₂ = {I2} A akım geçmektedir. Baralar arasındaki kuvvet, montaj parçalarının dayanıklı seçilmesini gerektirir. Yerin manyetik alanını önemsemeyiniz. Aşağıdaki soruları cevaplayınız.",
          "In an aluminium plant, two long straight copper busbars feeding the electrolysis cells are laid parallel, d = {d} cm apart. They carry currents I₁ = {I1} A and I₂ = {I2} A in the same direction. The force between the bars means the mountings have to be sturdy. Ignore the Earth's magnetic field. Answer the questions below.",
          "In einer Aluminiumhütte liegen zwei lange gerade Kupferstromschienen, die die Elektrolysezellen versorgen, parallel im Abstand d = {d} cm. Sie führen die Ströme I₁ = {I1} A und I₂ = {I2} A in derselben Richtung. Wegen der Kraft zwischen den Schienen müssen die Halterungen stabil sein. Vernachlässige das Erdmagnetfeld. Beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ---------- şekil: kutuplar arasında dönen çerçeve, bilezikler, dış direnç R ----------
  const jenFig = (f, v, o) => {
    const s = f.svg(340, 220), cy = 86;
    s.add(f.rect(14, cy - 44, 44, 88, "obj", 3), f.text(36, cy, "N", { cls: "b" }), f.rect(232, cy - 44, 44, 88, "obj", 3), f.text(254, cy, "S", { cls: "b" }));
    for (const y of [cy - 26, cy, cy + 26]) s.add(f.line(62, y, 226, y, "dash"));
    s.add(f.polyline([[110, cy - 34], [180, cy - 22], [180, cy + 38], [110, cy + 26], [110, cy - 34]], "ln thick"),
      f.line(145, cy - 52, 145, cy - 28, "ln"), f.line(145, cy + 32, 145, cy + 70, "ln"),
      f.path("M 132 " + (cy - 58) + " A 14 6 0 1 1 158 " + (cy - 58), "acc"), f.text(166, cy - 62, "f", { a: "start", cls: "b", halo: true }),
      f.rect(135, cy + 70, 20, 8, "obj", 2), f.rect(135, cy + 82, 20, 8, "obj", 2),
      f.line(155, cy + 74, 300, cy + 74), f.line(155, cy + 86, 300, cy + 86), f.line(300, cy + 74, 300, cy + 86),
      f.rect(292, cy + 66, 16, 28, "obj", 2), f.text(316, cy + 80, "R", { a: "start", cls: "b", halo: true }),
      f.text(330, 212, o.alt, { a: "end", cls: "mut", halo: true }),
      f.text(66, 206, "B", { a: "start", cls: "b", halo: true }), f.arrow(80, 202, 112, 202, "thin", 6));
    return s;
  };
  const em = "N * B * A * 1e-4 * 6 * fr";
  const ee = "(" + em + ") / 1.4";

  QB.add({
    id: "fiz11-manyetizma-jenerator-etkin-guc-acik", subject: "fizik", topic: "manyetizma", grade: 11, level: 2,
    aile: "k11p3-jenerator-etkin", outcome: "FİZ.11.2.12",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "V", answer: em, decimals: 1,
        text: L3("Jeneratörün ürettiği gerilimin en büyük (tepe) değeri kaç volttur? (π = 3)", "What is the maximum (peak) value of the voltage the generator produces? (π = 3)", "Wie groß ist der Höchstwert (Scheitelwert) der erzeugten Spannung? (π = 3)"),
        partial: [{ points: 1, text: L3("ω = 2πf açısal hızını doğru hesaplar.", "Calculates the angular speed ω = 2πf correctly.", "Berechnet die Winkelgeschwindigkeit ω = 2πf richtig.") }],
        solution: L3("ω = 2πf = 2 · 3 · {fr} = {=6*fr:0} rad/s. ε<sub>max</sub> = N·B·A·ω = {N} · {B} · {=A*1e-4:5} · {=6*fr:0} = {=" + em + ":2} V.", "ω = 2πf = 2 · 3 · {fr} = {=6*fr:0} rad/s. ε<sub>max</sub> = N·B·A·ω = {N} · {B} · {=A*1e-4:5} · {=6*fr:0} = {=" + em + ":2} V.", "ω = 2πf = 2 · 3 · {fr} = {=6*fr:0} rad/s. ε<sub>max</sub> = N·B·A·ω = {N} · {B} · {=A*1e-4:5} · {=6*fr:0} = {=" + em + ":2} V.") },
      { kind: "number", points: 2, unit: "V", answer: ee, decimals: 1,
        text: L3("Gerilimin etkin değeri kaç volttur? (√2 = 1,4)", "What is the effective (rms) value of the voltage? (√2 = 1.4)", "Wie groß ist der Effektivwert der Spannung? (√2 = 1,4)"),
        solution: L3("ε<sub>etkin</sub> = ε<sub>max</sub> / √2 = {=" + em + ":2} / 1,4 = {=" + ee + ":2} V.", "ε<sub>rms</sub> = ε<sub>max</sub> / √2 = {=" + em + ":2} / 1.4 = {=" + ee + ":2} V.", "ε<sub>eff</sub> = ε<sub>max</sub> / √2 = {=" + em + ":2} / 1,4 = {=" + ee + ":2} V.") },
      { kind: "number", points: 2, unit: "A", answer: ee + " / R", decimals: 2,
        text: L3("Jeneratör R = {R} Ω'luk dirence bağlandığında devreden geçen akımın etkin değeri kaç amperdir? (Jeneratörün iç direncini önemsemeyiniz.)", "When the generator is connected to a resistance R = {R} Ω, what is the effective (rms) current in the circuit? (Ignore the generator's internal resistance.)", "Welcher Effektivstrom fließt, wenn der Generator an einen Widerstand R = {R} Ω angeschlossen wird? (Vernachlässige den Innenwiderstand.)"),
        solution: L3("I<sub>etkin</sub> = ε<sub>etkin</sub> / R = {=" + ee + ":2} / {R} = {=" + ee + " / R:3} A.", "I<sub>rms</sub> = ε<sub>rms</sub> / R = {=" + ee + ":2} / {R} = {=" + ee + " / R:3} A.", "I<sub>eff</sub> = ε<sub>eff</sub> / R = {=" + ee + ":2} / {R} = {=" + ee + " / R:3} A.") },
      { kind: "number", points: 3, unit: "W", answer: "(" + ee + ")^2 / R", decimals: 2,
        text: L3("Dirençte harcanan ortalama güç kaç vattır?", "What is the average power dissipated in the resistance?", "Wie groß ist die mittlere Leistung im Widerstand?"),
        partial: [{ points: 1, text: L3("Ortalama güç için etkin değerlerin kullanılması gerektiğini belirtir.", "States that the effective (rms) values must be used for the average power.", "Erkennt, dass für die mittlere Leistung Effektivwerte zu verwenden sind.") }],
        solution: L3("P = ε<sub>etkin</sub>² / R = {=" + ee + ":2}² / {R} = {=(" + ee + ")^2 / R:3} W (tepe değerlerle hesaplanan güç bunun iki katı olur ve yanlıştır).", "P = ε<sub>rms</sub>² / R = {=" + ee + ":2}² / {R} = {=(" + ee + ")^2 / R:3} W (using the peak values would give twice this, which is wrong).", "P = ε<sub>eff</sub>² / R = {=" + ee + ":2}² / {R} = {=(" + ee + ")^2 / R:3} W (mit Scheitelwerten erhielte man fälschlich das Doppelte).") },
    ],
    scenarios: [
      { // k1 spor salonunda egzersiz bisikleti jeneratörü
        vars: { N: { values: [200, 250] }, B: { values: [0.2, 0.25] }, A: { values: [40, 50] }, fr: { values: [10, 15] }, R: { values: [5, 8, 10] } },
        figure: (v, f) => jenFig(f, v, { alt: FC(f, "egzersiz bisikleti jeneratörü", "exercise-bike generator", "Generator am Heimtrainer") }),
        text: X((w) => w("Bir spor salonundaki egzersiz bisikletlerinin pedalları küçük bir jeneratörü döndürüyor. Jeneratörde {N} sarımlı, alanı A = {A} cm² olan bir çerçeve, B = {B} T büyüklüğündeki düzgün manyetik alanda saniyede f = {fr} tur atacak biçimde dönmektedir. Aşağıdaki soruları cevaplayınız.",
          "In a gym, the pedals of the exercise bikes turn a small generator. In it, a coil of {N} turns and area A = {A} cm² rotates in a uniform magnetic field of B = {B} T at f = {fr} revolutions per second. Answer the questions below.",
          "In einem Fitnessstudio treiben die Pedale der Heimtrainer einen kleinen Generator an. Darin dreht sich eine Spule mit {N} Windungen und der Fläche A = {A} cm² in einem homogenen Magnetfeld B = {B} T mit f = {fr} Umdrehungen pro Sekunde. Beantworte die folgenden Fragen.")),
      },
      { // k2 eski su değirmeninin jeneratöre dönüştürülmesi
        vars: { N: { values: [400, 500] }, B: { values: [0.3, 0.4] }, A: { values: [100, 150] }, fr: { values: [5, 8] }, R: { values: [20, 40, 50] } },
        figure: (v, f) => jenFig(f, v, { alt: FC(f, "değirmen jeneratörü", "mill generator", "Mühlengenerator") }),
        text: X((w) => w("Bir köydeki eski su değirmeninin mili, dişlilerle bir jeneratöre bağlanmıştır. Jeneratörün {N} sarımlı ve A = {A} cm² alanlı çerçevesi, B = {B} T'lık düzgün alanda saniyede f = {fr} tur dönmektedir. Değirmendeki aydınlatma, jeneratöre bağlanan bir yük gibi düşünülecektir. Aşağıdaki soruları cevaplayınız.",
          "The shaft of an old village water mill has been connected to a generator through gears. The generator's coil of {N} turns and area A = {A} cm² turns in a uniform field of B = {B} T at f = {fr} revolutions per second. The mill's lighting is treated as a load connected to the generator. Answer the questions below.",
          "Die Welle einer alten Wassermühle in einem Dorf wurde über Zahnräder mit einem Generator verbunden. Dessen Spule mit {N} Windungen und der Fläche A = {A} cm² dreht sich in einem homogenen Feld B = {B} T mit f = {fr} Umdrehungen pro Sekunde. Die Beleuchtung der Mühle wird als Last am Generator betrachtet. Beantworte die folgenden Fragen.")),
      },
      { // k3 bilim fuarında buhar türbini modeli
        vars: { N: { values: [100, 150] }, B: { values: [0.1, 0.2] }, A: { values: [20, 30] }, fr: { values: [20, 25] }, R: { values: [2, 4] } },
        figure: (v, f) => jenFig(f, v, { alt: FC(f, "buhar türbini modeli", "steam turbine model", "Dampfturbinenmodell") }),
        text: X((w) => w("Bir bilim fuarında, çaydanlıktan çıkan buharla dönen küçük bir türbin modeli jeneratör çerçevesini döndürüyor. Çerçevenin sarım sayısı {N}, alanı A = {A} cm²'dir; çerçeve B = {B} T'lık düzgün alanda saniyede f = {fr} tur atıyor. Aşağıdaki soruları cevaplayınız.",
          "At a science fair, a small turbine model driven by steam from a kettle turns a generator coil. The coil has {N} turns and area A = {A} cm²; it rotates in a uniform field of B = {B} T at f = {fr} revolutions per second. Answer the questions below.",
          "Auf einer Wissenschaftsmesse treibt ein kleines Turbinenmodell, das vom Dampf eines Wasserkessels gedreht wird, eine Generatorspule an. Die Spule hat {N} Windungen und die Fläche A = {A} cm²; sie dreht sich in einem homogenen Feld B = {B} T mit f = {fr} Umdrehungen pro Sekunde. Beantworte die folgenden Fragen.")),
      },
      { // k4 yelkenli teknede rüzgâr jeneratörü
        vars: { N: { values: [300, 350] }, B: { values: [0.15, 0.2] }, A: { values: [60, 80] }, fr: { values: [8, 12] }, R: { values: [10, 12] } },
        figure: (v, f) => jenFig(f, v, { alt: FC(f, "teknedeki rüzgâr jeneratörü", "boat wind generator", "Windgenerator am Boot") }),
        text: X((w) => w("Bir yelkenli teknenin direğindeki küçük rüzgâr jeneratöründe, pervaneye bağlı {N} sarımlı ve A = {A} cm² alanlı çerçeve, B = {B} T'lık düzgün alanda saniyede f = {fr} tur dönüyor. Teknedeki ısıtıcı jeneratöre doğrudan bağlanmıştır. Aşağıdaki soruları cevaplayınız.",
          "In the small wind generator on a sailing boat's mast, a coil of {N} turns and area A = {A} cm² attached to the propeller turns in a uniform field of B = {B} T at f = {fr} revolutions per second. The boat's heater is connected directly to the generator. Answer the questions below.",
          "Im kleinen Windgenerator am Mast eines Segelboots dreht sich eine mit dem Propeller verbundene Spule mit {N} Windungen und der Fläche A = {A} cm² in einem homogenen Feld B = {B} T mit f = {fr} Umdrehungen pro Sekunde. Die Heizung des Boots ist direkt an den Generator angeschlossen. Beantworte die folgenden Fragen.")),
      },
      { // k5 kolla çevrilen acil durum radyosu
        vars: { N: { values: [500, 600] }, B: { values: [0.1, 0.12] }, A: { values: [5, 6] }, fr: { values: [4, 5] }, R: { values: [2, 3] } },
        parts: [{ decimals: 2 }, { decimals: 2 }, { decimals: 3 }, { decimals: 3 }],
        figure: (v, f) => jenFig(f, v, { alt: FC(f, "acil durum radyosu", "emergency radio", "Notfallradio") }),
        text: X((w) => w("Deprem çantasına konan bir acil durum radyosunun kolu çevrildiğinde, dişlilerle hızlanan küçük bir jeneratör çalışıyor. Jeneratörde {N} sarımlı, A = {A} cm² alanlı çerçeve B = {B} T'lık düzgün alanda saniyede f = {fr} tur atıyor. Radyo devresini jeneratöre bağlı bir direnç gibi düşününüz. Aşağıdaki soruları cevaplayınız.",
          "When the handle of an emergency radio from an earthquake kit is turned, a small generator geared up to run faster starts working. Its coil of {N} turns and area A = {A} cm² rotates in a uniform field of B = {B} T at f = {fr} revolutions per second. Treat the radio circuit as a resistance connected to the generator. Answer the questions below.",
          "Wird die Kurbel eines Notfallradios aus einem Erdbeben-Notfallset gedreht, läuft ein kleiner, über Zahnräder beschleunigter Generator. Seine Spule mit {N} Windungen und der Fläche A = {A} cm² dreht sich in einem homogenen Feld B = {B} T mit f = {fr} Umdrehungen pro Sekunde. Betrachte die Radioschaltung als Widerstand am Generator. Beantworte die folgenden Fragen.")),
      },
    ],
  });
})();
