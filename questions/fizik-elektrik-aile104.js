// FİZİK · elektrik (Maarif 10) — aile104 açık uçlu kalıpları (K14, issue #166, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır; üreteçlerin iç direnci önemsenmez, ölçü aletleri idealdir,
// dirençler (ve etiketli lambalar) sabit dirençlidir. Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız
// çözümlerle (tools/solvers-aile104.js) yeniden hesaplar.
//   olcer-bilinmeyen-direnc : ölçü aleti okumalarından bilinmeyen direnç, eşdeğer direnç ve güç (ters soru, orta)
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));

  // ======================= olcer-bilinmeyen-direnc =======================
  {
    const om = (f, ad, k) => ad + " = " + f.$(k) + " Ω";
    // dikey direnç + iki satırlı etiket (ad üstte, değer altta)
    const dikR = (f, x, y1, y2, ad, deger, sol) => f.resistor(x, y1, x, y2) +
      f.text(sol ? x - 14 : x + 14, (y1 + y2) / 2 - 9, ad, { a: sol ? "end" : "start", halo: true }) +
      (deger ? f.text(sol ? x - 14 : x + 14, (y1 + y2) / 2 + 9, deger, { a: sol ? "end" : "start", halo: true }) : "");
    // yatay elemanın üstünde voltmetre köprüsü (x1–x2 arası, y telinden yv yüksekliğine)
    const vKopru = (f, x1, x2, y, yv, okuma) => {
      const m = (x1 + x2) / 2;
      return f.dot(x1, y) + f.dot(x2, y) + f.devreTel([[x1, y], [x1, yv], [m - 12, yv]]) + f.devreTel([[m + 12, yv], [x2, yv], [x2, y]]) +
        f.voltmetre(m, yv) + f.text(m + 18, yv - 14, okuma, { a: "start", halo: true });
    };
    function olcFig(f, v, k) {
      const s = f.svg(340, 206), T = 74, B = 174;
      if (k === 1) { // R1 + Rx seri; A ana kolda, V Rx uçlarında
        s.add(f.devreTel([[140, B], [40, B], [40, 122]]), f.devreTel([[40, 98], [40, T], [300, T], [300, B], [200, B]]), f.battery(140, B, 200, B),
          f.ampermetre(40, 110), f.text(58, 110, f.$("I") + " A", { a: "start", halo: true }),
          f.resistor(70, T, 150, T), f.text(110, T - 26, om(f, "R_1", "R1"), { halo: true }),
          f.resistor(195, T, 265, T), f.text(230, T + 24, "R_x", { halo: true }), vKopru(f, 185, 275, T, 34, f.$("Vx") + " V"));
      } else if (k === 2) { // R1 ∥ Rx; A ana kolda, A1 R1 kolunda
        s.add(f.devreTel([[60, B], [40, B], [40, 122]]), f.devreTel([[40, 98], [40, T], [290, T], [290, B], [120, B]]), f.battery(60, B, 120, B),
          f.ampermetre(40, 110), f.text(58, 110, f.$("I") + " A", { a: "start", halo: true }),
          f.dot(170, T), f.dot(170, B), f.line(170, T, 170, 88), f.ampermetre(170, 100, { et: "A_1" }), f.line(170, 112, 170, 120),
          f.text(186, 100, f.$("I1") + " A", { a: "start", halo: true }), dikR(f, 170, 120, B, "R_1", f.$("R1") + " Ω", true),
          dikR(f, 290, T, B, "R_x", "", true));
      } else if (k === 3) { // R1 + Rx seri; V R1 uçlarında, ε biliniyor
        s.add(f.devreTel([[140, B], [40, B], [40, T], [300, T], [300, B], [200, B]]), f.battery(140, B, 200, B, "ε = " + f.$("E") + " V"),
          f.resistor(75, T, 145, T), f.text(110, T + 24, om(f, "R_1", "R1"), { halo: true }), vKopru(f, 65, 155, T, 34, f.$("V1") + " V"),
          f.resistor(200, T, 280, T), f.text(240, T - 26, "R_x", { halo: true }));
      } else { // Rx (ya da R1) üstte seri, paralel ikili sağda
        const k4 = k === 4;
        s.add(f.devreTel([[60, B], [40, B], [40, 122]]), f.devreTel([[40, 98], [40, T], [300, T], [300, B], [120, B]]),
          f.battery(60, B, 120, B, k4 ? "" : "ε = " + f.$("E") + " V"), f.dot(215, T), f.dot(215, B));
        if (k4) s.add(f.line(40, 98, 40, 122), f.resistor(75, T, 165, T), f.text(120, T + 24, "R_x", { halo: true }), vKopru(f, 65, 175, T, 34, f.$("Vx") + " V"),
          f.line(215, T, 215, 88), f.ampermetre(215, 100, { et: "A_1" }), f.line(215, 112, 215, 120), f.text(231, 100, f.$("I1") + " A", { a: "start", halo: true }),
          dikR(f, 215, 120, B, "R_1", f.$("R1") + " Ω", true), dikR(f, 300, T, B, "R_2", f.$("R2") + " Ω", false));
        else s.add(f.ampermetre(40, 110), f.text(58, 110, f.$("I") + " A", { a: "start", halo: true }),
          f.resistor(80, T, 170, T), f.text(125, T - 26, om(f, "R_1", "R1"), { halo: true }),
          dikR(f, 215, T, B, "R_x", "", true), dikR(f, 300, T, B, "R_2", f.$("R2") + " Ω", false));
      }
      return s;
    }
    QB.add({
      id: "yazili-elektrik-olcer-okumasi-bilinmeyen-direnc", subject: "fizik", topic: "elektrik", grade: 10, level: 2,
      aile: "elektrik-olcer-bilinmeyen-direnc", type: "yazili", outcome: "FİZ.10.3.3",
      parts: [
        { kind: "number", points: 3, unit: U("Ω"), answer: "Rx", decimals: 2,
          partial: [{ points: 1, text: L3("R<sub>x</sub>'in uçları arasındaki gerilimi ya da içinden geçen akımı ölçü aletlerinden bulur.", "Obtains the voltage across R<sub>x</sub> or the current through it from the meter readings.", "Bestimmt aus den Messwerten die Spannung an R<sub>x</sub> oder den Strom durch R<sub>x</sub>.") },
            { points: 1, text: L3("Ohm yasasını R<sub>x</sub> = V<sub>x</sub> / I<sub>x</sub> biçiminde uygular.", "Applies Ohm's law as R<sub>x</sub> = V<sub>x</sub> / I<sub>x</sub>.", "Wendet das Ohmsche Gesetz als R<sub>x</sub> = V<sub>x</sub> / I<sub>x</sub> an.") }],
          text: L3("R<sub>x</sub> direnci kaç Ω'dur?", "What is the resistance R<sub>x</sub>, in Ω?", "Wie groß ist der Widerstand R<sub>x</sub>, in Ω?"),
          solution: K5(["R<sub>1</sub> ve R<sub>x</sub> seri olduğundan R<sub>x</sub>'ten de I = {I} A geçer. Voltmetre R<sub>x</sub>'in gerilimini gösterir: R<sub>x</sub> = V<sub>x</sub> / I = {Vx} / {I} = {=Rx:2} Ω.",
            "Paralel kolların gerilimi eşittir: V = I<sub>1</sub> · R<sub>1</sub> = {I1} · {R1} = {=I1*R1:2} V. R<sub>x</sub> kolunun akımı I<sub>x</sub> = I − I<sub>1</sub> = {I} − {I1} = {=I-I1:2} A. R<sub>x</sub> = V / I<sub>x</sub> = {=I1*R1:2} / {=I-I1:2} = {=Rx:2} Ω.",
            "Devre akımı R<sub>1</sub> üzerinden: I = V<sub>1</sub> / R<sub>1</sub> = {V1} / {R1} = {=V1/R1:4} A. R<sub>x</sub>'in gerilimi V<sub>x</sub> = ε − V<sub>1</sub> = {E} − {V1} = {=E-V1:1} V. R<sub>x</sub> = V<sub>x</sub> / I = {=E-V1:1} / {=V1/R1:4} = {=Rx:2} Ω.",
            "Paralel ikilinin gerilimi V<sub>p</sub> = I<sub>1</sub> · R<sub>1</sub> = {I1} · {R1} = {=I1*R1:2} V; R<sub>2</sub>'den I<sub>2</sub> = {=I1*R1:2} / {R2} = {=I1*R1/R2:2} A geçer. Ana kol (R<sub>x</sub>) akımı I = {I1} + {=I1*R1/R2:2} = {=I:2} A. R<sub>x</sub> = V<sub>x</sub> / I = {Vx} / {=I:2} = {=Rx:2} Ω.",
            "Eşdeğer direnç R<sub>eş</sub> = ε / I = {E} / {I} = {=Re:2} Ω. Paralel kısım R<sub>p</sub> = R<sub>eş</sub> − R<sub>1</sub> = {=Re-R1:2} Ω. 1/R<sub>x</sub> = 1/R<sub>p</sub> − 1/R<sub>2</sub> = 1/{=Re-R1:2} − 1/{R2} ⇒ R<sub>x</sub> = {=Rx:2} Ω."],
          ["R<sub>1</sub> and R<sub>x</sub> are in series, so I = {I} A also flows through R<sub>x</sub>. The voltmeter shows the voltage across R<sub>x</sub>: R<sub>x</sub> = V<sub>x</sub> / I = {Vx} / {I} = {=Rx:2} Ω.",
            "Parallel branches have equal voltage: V = I<sub>1</sub> · R<sub>1</sub> = {I1} · {R1} = {=I1*R1:2} V. Current in the R<sub>x</sub> branch I<sub>x</sub> = I − I<sub>1</sub> = {I} − {I1} = {=I-I1:2} A. R<sub>x</sub> = V / I<sub>x</sub> = {=I1*R1:2} / {=I-I1:2} = {=Rx:2} Ω.",
            "Circuit current from R<sub>1</sub>: I = V<sub>1</sub> / R<sub>1</sub> = {V1} / {R1} = {=V1/R1:4} A. Voltage across R<sub>x</sub>: V<sub>x</sub> = ε − V<sub>1</sub> = {E} − {V1} = {=E-V1:1} V. R<sub>x</sub> = V<sub>x</sub> / I = {=E-V1:1} / {=V1/R1:4} = {=Rx:2} Ω.",
            "Voltage across the parallel pair V<sub>p</sub> = I<sub>1</sub> · R<sub>1</sub> = {I1} · {R1} = {=I1*R1:2} V; R<sub>2</sub> carries I<sub>2</sub> = {=I1*R1:2} / {R2} = {=I1*R1/R2:2} A. Main-line (R<sub>x</sub>) current I = {I1} + {=I1*R1/R2:2} = {=I:2} A. R<sub>x</sub> = V<sub>x</sub> / I = {Vx} / {=I:2} = {=Rx:2} Ω.",
            "Equivalent resistance R<sub>eq</sub> = ε / I = {E} / {I} = {=Re:2} Ω. Parallel part R<sub>p</sub> = R<sub>eq</sub> − R<sub>1</sub> = {=Re-R1:2} Ω. 1/R<sub>x</sub> = 1/R<sub>p</sub> − 1/R<sub>2</sub> = 1/{=Re-R1:2} − 1/{R2} ⇒ R<sub>x</sub> = {=Rx:2} Ω."],
          ["R<sub>1</sub> und R<sub>x</sub> liegen in Reihe, also fließt I = {I} A auch durch R<sub>x</sub>. Das Voltmeter zeigt die Spannung an R<sub>x</sub>: R<sub>x</sub> = U<sub>x</sub> / I = {Vx} / {I} = {=Rx:2} Ω.",
            "Parallele Zweige haben gleiche Spannung: U = I<sub>1</sub> · R<sub>1</sub> = {I1} · {R1} = {=I1*R1:2} V. Strom im Zweig von R<sub>x</sub>: I<sub>x</sub> = I − I<sub>1</sub> = {I} − {I1} = {=I-I1:2} A. R<sub>x</sub> = U / I<sub>x</sub> = {=I1*R1:2} / {=I-I1:2} = {=Rx:2} Ω.",
            "Strom über R<sub>1</sub>: I = U<sub>1</sub> / R<sub>1</sub> = {V1} / {R1} = {=V1/R1:4} A. Spannung an R<sub>x</sub>: U<sub>x</sub> = ε − U<sub>1</sub> = {E} − {V1} = {=E-V1:1} V. R<sub>x</sub> = U<sub>x</sub> / I = {=E-V1:1} / {=V1/R1:4} = {=Rx:2} Ω.",
            "Spannung am Parallelpaar U<sub>p</sub> = I<sub>1</sub> · R<sub>1</sub> = {I1} · {R1} = {=I1*R1:2} V; durch R<sub>2</sub> fließt I<sub>2</sub> = {=I1*R1:2} / {R2} = {=I1*R1/R2:2} A. Hauptstrom (durch R<sub>x</sub>) I = {I1} + {=I1*R1/R2:2} = {=I:2} A. R<sub>x</sub> = U<sub>x</sub> / I = {Vx} / {=I:2} = {=Rx:2} Ω.",
            "Ersatzwiderstand R<sub>ers</sub> = ε / I = {E} / {I} = {=Re:2} Ω. Parallelteil R<sub>p</sub> = R<sub>ers</sub> − R<sub>1</sub> = {=Re-R1:2} Ω. 1/R<sub>x</sub> = 1/R<sub>p</sub> − 1/R<sub>2</sub> = 1/{=Re-R1:2} − 1/{R2} ⇒ R<sub>x</sub> = {=Rx:2} Ω."]) },
        { kind: "number", points: 2, unit: U("Ω"), answer: "Re", decimals: 2,
          partial: [{ points: 1, text: L3("Seri kısımları toplar, paralel kısımlar için 1/R<sub>eş</sub> = Σ 1/R yazar (ya da R<sub>eş</sub> = V / I kullanır).", "Adds series parts and writes 1/R<sub>eq</sub> = Σ 1/R for parallel parts (or uses R<sub>eq</sub> = V / I).", "Addiert Reihenteile und schreibt 1/R<sub>ers</sub> = Σ 1/R für Parallelteile (oder nutzt R<sub>ers</sub> = U / I).") }],
          text: L3("Üretecin uçları arasındaki eşdeğer direnç kaç Ω'dur?", "What is the equivalent resistance across the source terminals, in Ω?", "Wie groß ist der Ersatzwiderstand zwischen den Polen der Quelle, in Ω?"),
          solution: K5(["Seri: R<sub>eş</sub> = R<sub>1</sub> + R<sub>x</sub> = {R1} + {=Rx:2} = {=Re:2} Ω.", "Paralel: R<sub>eş</sub> = V / I = {=I1*R1:2} / {I} = {=Re:2} Ω (ya da 1/R<sub>eş</sub> = 1/{R1} + 1/{=Rx:2}).", "Seri: R<sub>eş</sub> = R<sub>1</sub> + R<sub>x</sub> = {R1} + {=Rx:2} = {=Re:2} Ω.", "R<sub>1</sub> ∥ R<sub>2</sub> = {=R1*R2/(R1+R2):2} Ω; R<sub>x</sub> ile seri: R<sub>eş</sub> = {=Rx:2} + {=R1*R2/(R1+R2):2} = {=Re:2} Ω.", "R<sub>eş</sub> = ε / I = {E} / {I} = {=Re:2} Ω."],
            ["Series: R<sub>eq</sub> = R<sub>1</sub> + R<sub>x</sub> = {R1} + {=Rx:2} = {=Re:2} Ω.", "Parallel: R<sub>eq</sub> = V / I = {=I1*R1:2} / {I} = {=Re:2} Ω (or 1/R<sub>eq</sub> = 1/{R1} + 1/{=Rx:2}).", "Series: R<sub>eq</sub> = R<sub>1</sub> + R<sub>x</sub> = {R1} + {=Rx:2} = {=Re:2} Ω.", "R<sub>1</sub> ∥ R<sub>2</sub> = {=R1*R2/(R1+R2):2} Ω; in series with R<sub>x</sub>: R<sub>eq</sub> = {=Rx:2} + {=R1*R2/(R1+R2):2} = {=Re:2} Ω.", "R<sub>eq</sub> = ε / I = {E} / {I} = {=Re:2} Ω."],
            ["Reihe: R<sub>ers</sub> = R<sub>1</sub> + R<sub>x</sub> = {R1} + {=Rx:2} = {=Re:2} Ω.", "Parallel: R<sub>ers</sub> = U / I = {=I1*R1:2} / {I} = {=Re:2} Ω (oder 1/R<sub>ers</sub> = 1/{R1} + 1/{=Rx:2}).", "Reihe: R<sub>ers</sub> = R<sub>1</sub> + R<sub>x</sub> = {R1} + {=Rx:2} = {=Re:2} Ω.", "R<sub>1</sub> ∥ R<sub>2</sub> = {=R1*R2/(R1+R2):2} Ω; in Reihe mit R<sub>x</sub>: R<sub>ers</sub> = {=Rx:2} + {=R1*R2/(R1+R2):2} = {=Re:2} Ω.", "R<sub>ers</sub> = ε / I = {E} / {I} = {=Re:2} Ω."]) },
        { kind: "number", points: 2, unit: U("W"), answer: "Px", decimals: 2,
          partial: [{ points: 1, text: L3("Gücü P = V · I, P = I² · R ya da P = V² / R ile yazar.", "Writes the power as P = V · I, P = I² · R or P = V² / R.", "Schreibt die Leistung als P = U · I, P = I² · R oder P = U² / R.") }],
          text: L3("R<sub>x</sub> direncinin harcadığı elektrik gücü kaç W'tır?", "What electric power does R<sub>x</sub> dissipate, in W?", "Welche elektrische Leistung setzt R<sub>x</sub> um, in W?"),
          solution: K5(["P<sub>x</sub> = V<sub>x</sub> · I = {Vx} · {I} = {=Px:2} W.", "P<sub>x</sub> = V · I<sub>x</sub> = {=I1*R1:2} · {=I-I1:2} = {=Px:2} W.", "P<sub>x</sub> = V<sub>x</sub> · I = {=E-V1:1} · {=V1/R1:4} = {=Px:2} W.", "P<sub>x</sub> = V<sub>x</sub> · I = {Vx} · {=I:2} = {=Px:2} W.", "Paralel kısmın gerilimi V<sub>p</sub> = I · R<sub>p</sub> = {I} · {=Re-R1:2} = {=I*(Re-R1):2} V. P<sub>x</sub> = V<sub>p</sub>² / R<sub>x</sub> = {=Px:2} W."],
            ["P<sub>x</sub> = V<sub>x</sub> · I = {Vx} · {I} = {=Px:2} W.", "P<sub>x</sub> = V · I<sub>x</sub> = {=I1*R1:2} · {=I-I1:2} = {=Px:2} W.", "P<sub>x</sub> = V<sub>x</sub> · I = {=E-V1:1} · {=V1/R1:4} = {=Px:2} W.", "P<sub>x</sub> = V<sub>x</sub> · I = {Vx} · {=I:2} = {=Px:2} W.", "Voltage across the parallel part V<sub>p</sub> = I · R<sub>p</sub> = {I} · {=Re-R1:2} = {=I*(Re-R1):2} V. P<sub>x</sub> = V<sub>p</sub>² / R<sub>x</sub> = {=Px:2} W."],
            ["P<sub>x</sub> = U<sub>x</sub> · I = {Vx} · {I} = {=Px:2} W.", "P<sub>x</sub> = U · I<sub>x</sub> = {=I1*R1:2} · {=I-I1:2} = {=Px:2} W.", "P<sub>x</sub> = U<sub>x</sub> · I = {=E-V1:1} · {=V1/R1:4} = {=Px:2} W.", "P<sub>x</sub> = U<sub>x</sub> · I = {Vx} · {=I:2} = {=Px:2} W.", "Spannung am Parallelteil U<sub>p</sub> = I · R<sub>p</sub> = {I} · {=Re-R1:2} = {=I*(Re-R1):2} V. P<sub>x</sub> = U<sub>p</sub>² / R<sub>x</sub> = {=Px:2} W."]) },
        { kind: "text", points: 2,
          text: L3("Bu ölçümde ampermetrenin ölçtüğü elemana seri, voltmetrenin ise paralel bağlanmasının nedenini açıklayınız. İdeal ampermetre ve ideal voltmetrenin iç dirençleri nasıl olmalıdır?", "Explain why the ammeter is connected in series and the voltmeter in parallel with the element measured. What should the internal resistances of an ideal ammeter and an ideal voltmeter be?", "Erklären Sie, warum das Amperemeter in Reihe und das Voltmeter parallel zum gemessenen Bauteil geschaltet wird. Wie groß sollten die Innenwiderstände eines idealen Amperemeters und eines idealen Voltmeters sein?"),
          model: L3("Ampermetre, elemandan geçen akımın tamamı kendi içinden de geçsin diye seri bağlanır; devrenin akımını değiştirmemesi için iç direnci sıfır (çok küçük) olmalıdır. Voltmetre, elemanın iki ucu arasındaki gerilimi ölçtüğü için ona paralel bağlanır; üzerinden akım çekip devreyi bozmaması için iç direnci sonsuz (çok büyük) olmalıdır.", "The ammeter is connected in series so that the whole current through the element also passes through it; its internal resistance should be zero (very small) so that it does not change the current. The voltmeter measures the voltage between the two ends of the element, so it is connected in parallel; its internal resistance should be infinite (very large) so that it draws no current and does not disturb the circuit.", "Das Amperemeter wird in Reihe geschaltet, damit der gesamte Strom durch das Bauteil auch durch das Messgerät fließt; sein Innenwiderstand sollte null (sehr klein) sein, damit es den Strom nicht verändert. Das Voltmeter misst die Spannung zwischen den beiden Enden des Bauteils und wird daher parallel geschaltet; sein Innenwiderstand sollte unendlich (sehr groß) sein, damit es keinen Strom zieht und die Schaltung nicht stört."),
          rubric: [
            { points: 1, text: L3("Ampermetrenin seri, voltmetrenin paralel bağlanma nedenini (aynı akım / aynı gerilim) yazar.", "Gives the reason for series ammeter and parallel voltmeter (same current / same voltage).", "Nennt den Grund für Amperemeter in Reihe und Voltmeter parallel (gleicher Strom / gleiche Spannung).") },
            { points: 1, text: L3("İdeal ampermetrenin iç direncinin sıfır, ideal voltmetrenin iç direncinin sonsuz olması gerektiğini yazar.", "States that an ideal ammeter has zero and an ideal voltmeter infinite internal resistance.", "Gibt an, dass ein ideales Amperemeter den Innenwiderstand null und ein ideales Voltmeter einen unendlichen Innenwiderstand hat.") },
          ] },
      ],
      scenarios: [
        { // k1 seri, voltmetre R_x'te (nikel-krom tel)
          vars: { R1: { values: [4, 6, 8] }, I: { values: [0.5, 1, 1.5] }, Vx: { values: [3, 6, 9] }, I1: 0, R2: 0, V1: 0, E: 0, Rx: "Vx / I", Re: "R1 + Vx / I", Px: "Vx * I" },
          figure: (v, f) => olcFig(f, v, 1),
          text: X((w) => w("Bir öğrenci, nikel-krom bir tel parçasının direncini (R<sub>x</sub>) bulmak için teli R<sub>1</sub> = {R1} Ω'luk bir dirençle seri bağlayıp bir üretece bağlıyor. Ana koldaki ideal ampermetre {I} A, telin uçlarına bağlı ideal voltmetre {Vx} V gösteriyor.",
            "To find the resistance (R<sub>x</sub>) of a piece of nichrome wire, a student connects it in series with an R<sub>1</sub> = {R1} Ω resistor across a source. The ideal ammeter in the main line reads {I} A and the ideal voltmeter across the wire reads {Vx} V.",
            "Um den Widerstand (R<sub>x</sub>) eines Stücks Chromnickeldraht zu bestimmen, schaltet eine Schülerin den Draht in Reihe mit einem Widerstand R<sub>1</sub> = {R1} Ω an eine Quelle. Das ideale Amperemeter in der Hauptleitung zeigt {I} A, das ideale Voltmeter am Draht {Vx} V.")),
        },
        { // k2 paralel, iki ampermetre (ısıtıcı rezistansı)
          vars: { R1: { values: [6, 12, 18] }, I1: { values: [0.5, 1] }, I: { values: [1.5, 2, 2.5] }, Vx: 0, R2: 0, V1: 0, E: 0, Rx: "I1 * R1 / (I - I1)", Re: "I1 * R1 / I", Px: "I1 * R1 * (I - I1)" },
          figure: (v, f) => olcFig(f, v, 2),
          text: X((w) => w("Bir ısıtıcı rezistansının direnci (R<sub>x</sub>) ölçülmek isteniyor. Rezistans, R<sub>1</sub> = {R1} Ω'luk bir dirençle paralel bağlanıp bir üretece bağlanıyor. Ana koldaki ideal ampermetre (A) {I} A, R<sub>1</sub> kolundaki ideal ampermetre (A<sub>1</sub>) {I1} A gösteriyor.",
            "The resistance (R<sub>x</sub>) of a heating element is to be measured. The element is connected in parallel with an R<sub>1</sub> = {R1} Ω resistor across a source. The ideal ammeter in the main line (A) reads {I} A and the ideal ammeter in the R<sub>1</sub> branch (A<sub>1</sub>) reads {I1} A.",
            "Der Widerstand (R<sub>x</sub>) eines Heizelements soll gemessen werden. Das Heizelement wird parallel zu einem Widerstand R<sub>1</sub> = {R1} Ω an eine Quelle geschaltet. Das ideale Amperemeter in der Hauptleitung (A) zeigt {I} A, das ideale Amperemeter im Zweig von R<sub>1</sub> (A<sub>1</sub>) {I1} A.")),
        },
        { // k3 seri, yalnız voltmetre R_1'de, emk biliniyor (termistör)
          vars: { E: { values: [9, 12] }, R1: { values: [20, 40, 50] }, V1: { values: [2, 3, 4] }, I: 0, I1: 0, Vx: 0, R2: 0, Rx: "R1 * (E - V1) / V1", Re: "E * R1 / V1", Px: "(E - V1) * V1 / R1" },
          where: [isInt("100 * (E - V1) * V1 / R1")],
          figure: (v, f) => olcFig(f, v, 3),
          text: X((w) => w("Ampermetresi olmayan bir öğrenci, bir sıcaklık sensörünün (termistör, R<sub>x</sub>) o anki direncini bulmak istiyor. Sensörü R<sub>1</sub> = {R1} Ω'luk bir dirençle seri bağlayıp emk'sı ε = {E} V olan bir pile bağlıyor; R<sub>1</sub>'in uçlarına bağlı ideal voltmetre {V1} V gösteriyor.",
            "A student without an ammeter wants to find the present resistance of a temperature sensor (thermistor, R<sub>x</sub>). The sensor is connected in series with an R<sub>1</sub> = {R1} Ω resistor to a battery of emf ε = {E} V; the ideal voltmeter across R<sub>1</sub> reads {V1} V.",
            "Ein Schüler ohne Amperemeter möchte den momentanen Widerstand eines Temperatursensors (Thermistor, R<sub>x</sub>) bestimmen. Er schaltet den Sensor in Reihe mit einem Widerstand R<sub>1</sub> = {R1} Ω an eine Batterie mit der EMK ε = {E} V; das ideale Voltmeter an R<sub>1</sub> zeigt {V1} V.")),
        },
        { // k4 R_x seri + (R1 ∥ R2), A1 R1 kolunda, V R_x'te (makaradaki uzun tel)
          vars: { R1: { values: [6, 12] }, R2: { values: [6, 12] }, I1: { values: [0.5, 1] }, Vx: { values: [2, 3, 4] }, V1: 0, E: 0, I: "I1 + I1 * R1 / R2", Rx: "Vx / (I1 + I1 * R1 / R2)", Re: "Vx / (I1 + I1 * R1 / R2) + R1 * R2 / (R1 + R2)", Px: "Vx * (I1 + I1 * R1 / R2)" },
          figure: (v, f) => olcFig(f, v, 4),
          text: X((w) => w("Bir kablo makarasındaki uzun bakır telin direnci (R<sub>x</sub>) ölçülüyor. Tel, birbirine paralel bağlı R<sub>1</sub> = {R1} Ω ve R<sub>2</sub> = {R2} Ω'luk dirençlerle seri bağlanıp bir üretece bağlanıyor. R<sub>1</sub> kolundaki ideal ampermetre (A<sub>1</sub>) {I1} A, telin uçlarına bağlı ideal voltmetre {Vx} V gösteriyor.",
            "The resistance (R<sub>x</sub>) of the long copper wire on a cable reel is measured. The wire is connected in series with the parallel pair R<sub>1</sub> = {R1} Ω and R<sub>2</sub> = {R2} Ω across a source. The ideal ammeter in the R<sub>1</sub> branch (A<sub>1</sub>) reads {I1} A and the ideal voltmeter across the wire reads {Vx} V.",
            "Der Widerstand (R<sub>x</sub>) des langen Kupferdrahts auf einer Kabeltrommel wird gemessen. Der Draht wird in Reihe mit den parallel geschalteten Widerständen R<sub>1</sub> = {R1} Ω und R<sub>2</sub> = {R2} Ω an eine Quelle geschaltet. Das ideale Amperemeter im Zweig von R<sub>1</sub> (A<sub>1</sub>) zeigt {I1} A, das ideale Voltmeter am Draht {Vx} V.")),
        },
        { // k5 R1 seri + (R_x ∥ R2), yalnız ana kol ampermetresi, emk biliniyor (renk kodu silinmiş direnç)
          vars: { E: { values: [12, 24] }, R1: { values: [2, 4] }, R2: { values: [6, 12] }, Rx: { values: [3, 6, 12] }, I1: 0, Vx: 0, V1: 0, Re: "R1 + Rx * R2 / (Rx + R2)", I: "E / (R1 + Rx * R2 / (Rx + R2))", Px: "(E / (R1 + Rx * R2 / (Rx + R2))) * (E / (R1 + Rx * R2 / (Rx + R2))) * (Rx * R2 / (Rx + R2)) * (Rx * R2 / (Rx + R2)) / Rx" },
          where: [isInt("10 * E / (R1 + Rx * R2 / (Rx + R2))"), "E / (R1 + Rx * R2 / (Rx + R2)) <= 4"],
          figure: (v, f) => olcFig(f, v, 5),
          text: X((w) => w("Renk halkaları silinmiş bir direncin değeri (R<sub>x</sub>) bulunmak isteniyor. R<sub>x</sub>, R<sub>2</sub> = {R2} Ω'luk dirençle paralel, bu ikili de R<sub>1</sub> = {R1} Ω'luk dirençle seri bağlanarak emk'sı ε = {E} V olan bir aküye bağlanıyor; ana koldaki ideal ampermetre {I} A gösteriyor.",
            "The value (R<sub>x</sub>) of a resistor whose colour bands have worn off is to be found. R<sub>x</sub> is connected in parallel with an R<sub>2</sub> = {R2} Ω resistor, and this pair in series with an R<sub>1</sub> = {R1} Ω resistor, across a battery of emf ε = {E} V; the ideal ammeter in the main line reads {I} A.",
            "Der Wert (R<sub>x</sub>) eines Widerstands mit abgenutzten Farbringen soll bestimmt werden. R<sub>x</sub> wird parallel zu einem Widerstand R<sub>2</sub> = {R2} Ω und dieses Paar in Reihe mit einem Widerstand R<sub>1</sub> = {R1} Ω an einen Akku mit der EMK ε = {E} V geschaltet; das ideale Amperemeter in der Hauptleitung zeigt {I} A.")),
        },
      ],
    });
  }
})();
