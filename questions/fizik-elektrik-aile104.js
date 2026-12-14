// FİZİK · elektrik (Maarif 10) — aile104 açık uçlu kalıpları (K14, issue #166, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır; üreteçlerin iç direnci önemsenmez, ölçü aletleri idealdir,
// dirençler (ve etiketli lambalar) sabit dirençlidir. Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız
// çözümlerle (tools/solvers-aile104.js) yeniden hesaplar.
//   olcer-bilinmeyen-direnc : ölçü aleti okumalarından bilinmeyen direnç, eşdeğer direnç ve güç (ters soru, orta)
//   etiketli-lamba-on-direnc: etiket değerlerinden normal yanma akımı, gereken seri/paralel R ve R’nin gücü (orta)
//   etiketli-ampul-gercek-guc: etiketten direnç, etiket dışı devrede gerçek güç ve parlaklık karşılaştırması (zor)
//   anahtar-iki-durum-olcer : anahtar açıkken ve kapalıyken ampermetre, kapalıyken voltmetre (beş farklı devre, zor)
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

  // ======================= etiketli-lamba-on-direnc =======================
  // Etiket (V, P) lambanın normal çalışma değerleridir; R, lambaların normal parlaklıkta yanması için gereken direnç.
  {
    const et = (f, V, P) => f.$(V) + " V, " + f.$(P) + " W";
    function lambaFig(f, v, k) {
      const s = f.svg(340, 206), T = 74, B = 174, E = "ε = " + f.$("E") + " V";
      s.add(f.battery(140, B, 200, B, E));
      if (k === 1) { // tek lamba + seri R
        s.add(f.devreTel([[140, B], [40, B], [40, T], [97, T]]), f.devreTel([[123, T], [300, T], [300, B], [200, B]]),
          f.ampul(110, T, 13), f.text(110, T - 28, "K", { halo: true }), f.text(110, T + 28, et(f, "V0", "P0"), { halo: true }),
          f.resistor(190, T, 270, T), f.text(230, T - 22, "R", { halo: true }));
      } else if (k === 2) { // iki özdeş lamba seri + R
        s.add(f.devreTel([[140, B], [40, B], [40, T], [77, T]]), f.line(103, T, 147, T), f.devreTel([[173, T], [300, T], [300, B], [200, B]]),
          f.ampul(90, T, 13), f.ampul(160, T, 13), f.text(90, T - 28, "K", { halo: true }), f.text(160, T - 28, "L", { halo: true }),
          f.text(125, T + 30, FC(f, "K ve L: ", "K and L: ", "K und L: ") + et(f, "V0", "P0"), { halo: true }),
          f.resistor(210, T, 280, T), f.text(245, T - 22, "R", { halo: true }));
      } else if (k === 3) { // iki özdeş lamba paralel + seri R
        s.add(f.devreTel([[140, B], [40, B], [40, T], [290, T], [290, B], [200, B]]), f.dot(210, T), f.dot(210, B),
          f.resistor(65, T, 145, T), f.text(105, T - 22, "R", { halo: true }),
          f.line(210, T, 210, 111), f.line(210, 137, 210, B), f.ampul(210, 124, 13), f.line(290, T, 290, 111), f.line(290, 137, 290, B), f.ampul(290, 124, 13),
          f.text(194, 124, "K", { a: "end", halo: true }), f.text(274, 124, "L", { a: "end", halo: true }),
          f.text(250, T - 24, FC(f, "K ve L: ", "K and L: ", "K und L: ") + et(f, "V0", "P0"), { halo: true }));
      } else if (k === 4) { // K ve L seri; L'ye paralel R (şönt)
        s.add(f.devreTel([[140, B], [40, B], [40, T], [87, T]]), f.line(113, T, 207, T), f.devreTel([[233, T], [300, T], [300, B], [200, B]]),
          f.ampul(100, T, 13), f.ampul(220, T, 13), f.text(100, T - 28, "K", { halo: true }), f.text(220, T - 26, "L", { halo: true }),
          f.text(100, T + 28, et(f, "V0", "PK"), { halo: true }), f.text(220, T + 28, et(f, "V0", "PL"), { halo: true }),
          f.dot(175, T), f.dot(265, T), f.devreTel([[175, T], [175, 30], [190, 30]]), f.resistor(190, 30, 250, 30), f.devreTel([[250, 30], [265, 30], [265, T]]),
          f.text(220, 12, "R", { halo: true }));
      } else { // K seri, (L ∥ M) özdeş, seri R
        s.add(f.devreTel([[140, B], [40, B], [40, T], [62, T]]), f.devreTel([[88, T], [300, T], [300, B], [200, B]]), f.dot(220, T), f.dot(220, B),
          f.ampul(75, T, 13), f.text(75, T - 28, "K", { halo: true }), f.text(75, T + 28, et(f, "V0", "P1"), { halo: true }),
          f.resistor(115, T, 185, T), f.text(150, T - 22, "R", { halo: true }),
          f.line(220, T, 220, 111), f.line(220, 137, 220, B), f.ampul(220, 124, 13), f.line(300, 111, 300, 137), f.ampul(300, 124, 13),
          f.text(204, 124, "L", { a: "end", halo: true }), f.text(284, 124, "M", { a: "end", halo: true }),
          f.text(260, T - 24, FC(f, "L ve M: ", "L and M: ", "L und M: ") + et(f, "V0", "P2"), { halo: true }));
      }
      return s;
    }
    QB.add({
      id: "yazili-elektrik-etiketli-lamba-on-direnc", subject: "fizik", topic: "elektrik", grade: 10, level: 2,
      aile: "elektrik-etiketli-lamba-on-direnc", type: "yazili", outcome: "FİZ.10.3.4",
      parts: [
        { kind: "number", points: 2, unit: U("A"), answer: "I", decimals: 2,
          partial: [{ points: 1, text: L3("Normal çalışan lambanın akımını etiketten I = P / V ile bulur.", "Finds the current of a normally working lamp from its label as I = P / V.", "Bestimmt den Strom einer normal leuchtenden Lampe aus dem Etikett als I = P / U.") }],
          text: L3("Lambalar normal parlaklıkta yanarken üretecin devreye verdiği akım kaç A'dır?", "While the lamps work at normal brightness, what current does the source deliver, in A?", "Welchen Strom liefert die Quelle, während die Lampen normal hell leuchten, in A?"),
          solution: K5(["K normal yanıyor: I = P / V = {P0} / {V0} = {=I:2} A; seri devrede üreteç de bu akımı verir.", "K ve L seri ve normal yanıyor: I = P / V = {P0} / {V0} = {=I:2} A.", "Her lambadan I<sub>1</sub> = {P0} / {V0} = {=P0/V0:2} A geçer; paralel kolların akımları toplanır: I = 2 · {=P0/V0:2} = {=I:2} A.", "K ana koldadır ve normal yanar: I = P<sub>K</sub> / V = {PK} / {V0} = {=I:2} A.", "K ana koldadır: I = {P1} / {V0} = {=I:2} A (L ve M'nin her birinden {=P2/V0:2} A geçer, toplam yine {=I:2} A)."],
            ["K works normally: I = P / V = {P0} / {V0} = {=I:2} A; in the series circuit the source delivers this current.", "K and L are in series and work normally: I = P / V = {P0} / {V0} = {=I:2} A.", "Each lamp carries I<sub>1</sub> = {P0} / {V0} = {=P0/V0:2} A; parallel branch currents add: I = 2 · {=P0/V0:2} = {=I:2} A.", "K is in the main line and works normally: I = P<sub>K</sub> / V = {PK} / {V0} = {=I:2} A.", "K is in the main line: I = {P1} / {V0} = {=I:2} A (L and M each carry {=P2/V0:2} A, again {=I:2} A in total)."],
            ["K leuchtet normal: I = P / U = {P0} / {V0} = {=I:2} A; im Reihenkreis liefert die Quelle diesen Strom.", "K und L liegen in Reihe und leuchten normal: I = P / U = {P0} / {V0} = {=I:2} A.", "Jede Lampe führt I<sub>1</sub> = {P0} / {V0} = {=P0/V0:2} A; die Zweigströme addieren sich: I = 2 · {=P0/V0:2} = {=I:2} A.", "K liegt in der Hauptleitung und leuchtet normal: I = P<sub>K</sub> / U = {PK} / {V0} = {=I:2} A.", "K liegt in der Hauptleitung: I = {P1} / {V0} = {=I:2} A (L und M führen je {=P2/V0:2} A, zusammen wieder {=I:2} A)."]) },
        { kind: "number", points: 3, unit: U("Ω"), answer: "R", decimals: 2,
          partial: [{ points: 1, text: L3("R'nin uçları arasındaki gerilimi (ve içinden geçen akımı) bulur.", "Finds the voltage across R (and the current through it).", "Bestimmt die Spannung an R (und den Strom durch R).") }, { points: 1, text: L3("R = V<sub>R</sub> / I<sub>R</sub> ile direnci hesaplar.", "Calculates the resistance with R = V<sub>R</sub> / I<sub>R</sub>.", "Berechnet den Widerstand mit R = U<sub>R</sub> / I<sub>R</sub>.") }],
          text: L3("Lambaların normal parlaklıkta yanması için R direnci kaç Ω olmalıdır?", "What must the resistance R be for the lamps to work at normal brightness, in Ω?", "Wie groß muss der Widerstand R sein, damit die Lampen normal hell leuchten, in Ω?"),
          solution: K5(["R'ye kalan gerilim V<sub>R</sub> = {E} − {V0} = {=E-V0:1} V; R = V<sub>R</sub> / I = {=E-V0:1} / {=I:2} = {=R:2} Ω.", "İki lamba {=2*V0:1} V alır; V<sub>R</sub> = {E} − {=2*V0:1} = {=E-2*V0:1} V; R = {=E-2*V0:1} / {=I:2} = {=R:2} Ω.", "Paralel lambaların gerilimi {V0} V; V<sub>R</sub> = {E} − {V0} = {=E-V0:1} V; R = {=E-V0:1} / {=I:2} = {=R:2} Ω.", "R, L ile paraleldir: V<sub>R</sub> = {V0} V. L {=PL/V0:2} A çeker; R'den I<sub>R</sub> = {=I:2} − {=PL/V0:2} = {=I-PL/V0:2} A geçmeli. R = {V0} / {=I-PL/V0:2} = {=R:2} Ω.", "K ve paralel L–M ikilisi {=2*V0:1} V alır; V<sub>R</sub> = {E} − {=2*V0:1} = {=E-2*V0:1} V; R = {=E-2*V0:1} / {=I:2} = {=R:2} Ω."],
            ["Voltage left for R: V<sub>R</sub> = {E} − {V0} = {=E-V0:1} V; R = V<sub>R</sub> / I = {=E-V0:1} / {=I:2} = {=R:2} Ω.", "The two lamps take {=2*V0:1} V; V<sub>R</sub> = {E} − {=2*V0:1} = {=E-2*V0:1} V; R = {=E-2*V0:1} / {=I:2} = {=R:2} Ω.", "The parallel lamps take {V0} V; V<sub>R</sub> = {E} − {V0} = {=E-V0:1} V; R = {=E-V0:1} / {=I:2} = {=R:2} Ω.", "R is in parallel with L: V<sub>R</sub> = {V0} V. L draws {=PL/V0:2} A, so R must carry I<sub>R</sub> = {=I:2} − {=PL/V0:2} = {=I-PL/V0:2} A. R = {V0} / {=I-PL/V0:2} = {=R:2} Ω.", "K and the parallel pair L–M take {=2*V0:1} V; V<sub>R</sub> = {E} − {=2*V0:1} = {=E-2*V0:1} V; R = {=E-2*V0:1} / {=I:2} = {=R:2} Ω."],
            ["Für R bleibt U<sub>R</sub> = {E} − {V0} = {=E-V0:1} V; R = U<sub>R</sub> / I = {=E-V0:1} / {=I:2} = {=R:2} Ω.", "Die zwei Lampen erhalten {=2*V0:1} V; U<sub>R</sub> = {E} − {=2*V0:1} = {=E-2*V0:1} V; R = {=E-2*V0:1} / {=I:2} = {=R:2} Ω.", "Die parallelen Lampen erhalten {V0} V; U<sub>R</sub> = {E} − {V0} = {=E-V0:1} V; R = {=E-V0:1} / {=I:2} = {=R:2} Ω.", "R liegt parallel zu L: U<sub>R</sub> = {V0} V. L zieht {=PL/V0:2} A, durch R müssen I<sub>R</sub> = {=I:2} − {=PL/V0:2} = {=I-PL/V0:2} A fließen. R = {V0} / {=I-PL/V0:2} = {=R:2} Ω.", "K und das Parallelpaar L–M erhalten {=2*V0:1} V; U<sub>R</sub> = {E} − {=2*V0:1} = {=E-2*V0:1} V; R = {=E-2*V0:1} / {=I:2} = {=R:2} Ω."]) },
        { kind: "number", points: 2, unit: U("W"), answer: "PR", decimals: 2,
          partial: [{ points: 1, text: L3("Gücü P = V<sub>R</sub> · I<sub>R</sub> ya da P = I<sub>R</sub>² · R ile yazar.", "Writes the power as P = V<sub>R</sub> · I<sub>R</sub> or P = I<sub>R</sub>² · R.", "Schreibt die Leistung als P = U<sub>R</sub> · I<sub>R</sub> oder P = I<sub>R</sub>² · R.") }],
          text: L3("Bu durumda R direncinin harcadığı güç kaç W'tır?", "What power does the resistor R dissipate in this case, in W?", "Welche Leistung setzt der Widerstand R dabei um, in W?"),
          solution: K5(["P<sub>R</sub> = V<sub>R</sub> · I = {=E-V0:1} · {=I:2} = {=PR:2} W.", "P<sub>R</sub> = V<sub>R</sub> · I = {=E-2*V0:1} · {=I:2} = {=PR:2} W.", "P<sub>R</sub> = V<sub>R</sub> · I = {=E-V0:1} · {=I:2} = {=PR:2} W.", "P<sub>R</sub> = V<sub>R</sub> · I<sub>R</sub> = {V0} · {=I-PL/V0:2} = {=PR:2} W.", "P<sub>R</sub> = V<sub>R</sub> · I = {=E-2*V0:1} · {=I:2} = {=PR:2} W."],
            ["P<sub>R</sub> = V<sub>R</sub> · I = {=E-V0:1} · {=I:2} = {=PR:2} W.", "P<sub>R</sub> = V<sub>R</sub> · I = {=E-2*V0:1} · {=I:2} = {=PR:2} W.", "P<sub>R</sub> = V<sub>R</sub> · I = {=E-V0:1} · {=I:2} = {=PR:2} W.", "P<sub>R</sub> = V<sub>R</sub> · I<sub>R</sub> = {V0} · {=I-PL/V0:2} = {=PR:2} W.", "P<sub>R</sub> = V<sub>R</sub> · I = {=E-2*V0:1} · {=I:2} = {=PR:2} W."],
            ["P<sub>R</sub> = U<sub>R</sub> · I = {=E-V0:1} · {=I:2} = {=PR:2} W.", "P<sub>R</sub> = U<sub>R</sub> · I = {=E-2*V0:1} · {=I:2} = {=PR:2} W.", "P<sub>R</sub> = U<sub>R</sub> · I = {=E-V0:1} · {=I:2} = {=PR:2} W.", "P<sub>R</sub> = U<sub>R</sub> · I<sub>R</sub> = {V0} · {=I-PL/V0:2} = {=PR:2} W.", "P<sub>R</sub> = U<sub>R</sub> · I = {=E-2*V0:1} · {=I:2} = {=PR:2} W."]) },
        { kind: "text", points: 2,
          text: L3("R direnci devrede olmasaydı (yalnız lambalar üretece bağlansaydı) lambalardan en az biri için ne olurdu? Etiket değerlerini kullanarak açıklayınız.", "What would happen to at least one of the lamps if R were not in the circuit (only the lamps connected to the source)? Explain using the label values.", "Was würde mit mindestens einer der Lampen geschehen, wenn R fehlte (nur die Lampen an der Quelle)? Erklären Sie mit den Etikettwerten."),
          model: L3("R olmadan, lambalardan en az birinin uçlarına etiketinde yazan gerilimden büyük bir gerilim düşer; içinden etiket akımından büyük akım geçer ve harcadığı güç etiket gücünü aşar. Lamba normalden parlak yanar, filaman aşırı ısınıp kopabilir (lamba yanar). R, fazla gerilimi (ya da fazla akımı) üzerine alarak lambaların etiket değerlerinde çalışmasını sağlar.", "Without R, at least one lamp gets a voltage larger than the one on its label; the current through it exceeds the label current and its power exceeds the label power. The lamp glows brighter than normal and the filament may overheat and break (the lamp burns out). R takes up the extra voltage (or the extra current) so that the lamps work at their label values.", "Ohne R liegt an mindestens einer Lampe eine größere Spannung als auf ihrem Etikett; der Strom und die Leistung übersteigen die Etikettwerte. Die Lampe leuchtet heller als normal, der Glühfaden kann überhitzen und durchbrennen. R übernimmt die überschüssige Spannung (bzw. den überschüssigen Strom), sodass die Lampen bei ihren Etikettwerten arbeiten."),
          rubric: [
            { points: 1, text: L3("Lambaya etiket geriliminden büyük gerilim düşeceğini (ya da etiket akımını aşan akım geçeceğini) belirtir.", "States that a lamp would get more than its label voltage (or more than its label current).", "Gibt an, dass an einer Lampe mehr als die Etikettspannung (bzw. mehr als der Etikettstrom) läge.") },
            { points: 1, text: L3("Gücün etiket değerini aşacağını, lambanın aşırı parlak yanıp bozulabileceğini sonuca bağlar.", "Concludes that the power would exceed the label value and the lamp would glow too brightly and could burn out.", "Folgert, dass die Leistung den Etikettwert überschritte und die Lampe zu hell leuchten und durchbrennen könnte.") },
          ] },
      ],
      scenarios: [
        { // k1 tek araç lambası, 24 V kamyon aküsü, seri R
          vars: { V0: 12, P0: { values: [18, 24, 36] }, E: { values: [18, 24] }, PK: 0, PL: 0, P1: 0, P2: 0, I: "P0 / V0", R: "(E - V0) * V0 / P0", PR: "(E - V0) * P0 / V0" },
          figure: (v, f) => lambaFig(f, v, 1),
          text: X((w) => w("Bir kamyoncu, etiketi \"12 V, {P0} W\" olan K araç lambasını iç direnci önemsenmeyen ε = {E} V'luk bir aküye bağlamak istiyor. Lambanın yanmaması (normal parlaklıkta çalışması) için şekildeki gibi lambaya seri bir R direnci bağlanıyor.",
            "A truck driver wants to connect car lamp K, labelled \"12 V, {P0} W\", to a battery of emf ε = {E} V with negligible internal resistance. So that the lamp works at normal brightness without burning out, a resistor R is connected in series with it as shown.",
            "Ein Lkw-Fahrer möchte die Autolampe K mit dem Etikett \"12 V, {P0} W\" an eine Batterie mit ε = {E} V (Innenwiderstand vernachlässigbar) anschließen. Damit die Lampe normal hell leuchtet und nicht durchbrennt, wird wie gezeigt ein Widerstand R in Reihe geschaltet.")),
        },
        { // k2 iki özdeş oyuncak lambası seri + R
          vars: { V0: 6, P0: { values: [1.5, 3, 4.5] }, E: { values: [15, 18] }, PK: 0, PL: 0, P1: 0, P2: 0, I: "P0 / V0", R: "(E - 2 * V0) * V0 / P0", PR: "(E - 2 * V0) * P0 / V0" },
          figure: (v, f) => lambaFig(f, v, 2),
          text: X((w) => w("Bir maket tren istasyonunun aydınlatmasında etiketleri \"6 V, {P0} W\" olan özdeş K ve L lambaları birbirine seri bağlanmıştır. Bu ikili, bir R direnciyle seri olarak iç direnci önemsenmeyen ε = {E} V'luk bir güç kaynağına bağlanıyor.",
            "In the lighting of a model railway station, identical lamps K and L labelled \"6 V, {P0} W\" are connected in series. This pair is connected in series with a resistor R to a power supply of emf ε = {E} V with negligible internal resistance.",
            "In der Beleuchtung eines Modellbahnhofs sind die identischen Lampen K und L mit dem Etikett \"6 V, {P0} W\" in Reihe geschaltet. Dieses Paar wird zusammen mit einem Widerstand R in Reihe an ein Netzgerät mit ε = {E} V (Innenwiderstand vernachlässigbar) angeschlossen.")),
        },
        { // k3 iki özdeş lamba paralel + seri R (maket ev)
          vars: { V0: 6, P0: { values: [1.2, 1.8, 3] }, E: { values: [9, 12] }, PK: 0, PL: 0, P1: 0, P2: 0, I: "2 * P0 / V0", R: "(E - V0) * V0 / (2 * P0)", PR: "(E - V0) * 2 * P0 / V0" },
          figure: (v, f) => lambaFig(f, v, 3),
          text: X((w) => w("Bir maket evin iki odasını aydınlatan, etiketleri \"6 V, {P0} W\" olan özdeş K ve L lambaları birbirine paralel bağlanmıştır. Paralel ikili, bir R direnciyle seri olarak iç direnci önemsenmeyen ε = {E} V'luk bir pil grubuna bağlanıyor.",
            "Identical lamps K and L labelled \"6 V, {P0} W\", lighting two rooms of a model house, are connected in parallel. The parallel pair is connected in series with a resistor R to a battery pack of emf ε = {E} V with negligible internal resistance.",
            "Die identischen Lampen K und L mit dem Etikett \"6 V, {P0} W\", die zwei Zimmer eines Modellhauses beleuchten, sind parallel geschaltet. Das Parallelpaar wird zusammen mit einem Widerstand R in Reihe an einen Batteriesatz mit ε = {E} V (Innenwiderstand vernachlässigbar) angeschlossen.")),
        },
        { // k4 farklı güçlü K ve L seri, L'ye paralel R (şönt)
          vars: { V0: { values: [6, 12] }, PK: { values: [6, 9, 12, 15] }, PL: { values: [3, 4] }, E: "2 * V0", P0: 0, P1: 0, P2: 0, I: "PK / V0", R: "V0 * V0 / (PK - PL)", PR: "PK - PL" },
          where: [isInt("100 * V0 * V0 / (PK - PL)"), "PK - PL >= 3"],
          figure: (v, f) => lambaFig(f, v, 4),
          text: X((w) => w("Etiketi \"{V0} V, {PK} W\" olan K lambası ile etiketi \"{V0} V, {PL} W\" olan L lambası seri bağlanıp iç direnci önemsenmeyen ε = {E} V'luk bir üretece bağlanacaktır. İki lambanın da normal parlaklıkta yanması için L lambasına şekildeki gibi paralel bir R direnci bağlanıyor.",
            "Lamp K labelled \"{V0} V, {PK} W\" and lamp L labelled \"{V0} V, {PL} W\" are to be connected in series to a source of emf ε = {E} V with negligible internal resistance. So that both work at normal brightness, a resistor R is connected in parallel with lamp L as shown.",
            "Lampe K mit dem Etikett \"{V0} V, {PK} W\" und Lampe L mit dem Etikett \"{V0} V, {PL} W\" sollen in Reihe an eine Quelle mit ε = {E} V (Innenwiderstand vernachlässigbar) geschaltet werden. Damit beide normal hell leuchten, wird wie gezeigt ein Widerstand R parallel zu Lampe L geschaltet.")),
        },
        { // k5 K seri + (L ∥ M) özdeş, seri R
          vars: { V0: 6, P1: { values: [6, 12] }, E: { values: [15, 18, 24] }, P0: 0, PK: 0, PL: 0, P2: "P1 / 2", I: "P1 / V0", R: "(E - 2 * V0) * V0 / P1", PR: "(E - 2 * V0) * P1 / V0" },
          figure: (v, f) => lambaFig(f, v, 5),
          text: X((w) => w("Bir sahne dekorunda etiketi \"6 V, {P1} W\" olan K lambası, etiketleri \"6 V, {P2} W\" olan ve birbirine paralel bağlı özdeş L ve M lambalarıyla seri bağlanmıştır. Bu düzenek, bir R direnciyle seri olarak iç direnci önemsenmeyen ε = {E} V'luk bir üretece bağlanıyor.",
            "In a stage set, lamp K labelled \"6 V, {P1} W\" is connected in series with identical lamps L and M labelled \"6 V, {P2} W\", which are connected in parallel with each other. This arrangement is connected in series with a resistor R to a source of emf ε = {E} V with negligible internal resistance.",
            "In einer Bühnendekoration ist Lampe K mit dem Etikett \"6 V, {P1} W\" in Reihe mit den untereinander parallel geschalteten identischen Lampen L und M mit dem Etikett \"6 V, {P2} W\" geschaltet. Diese Anordnung wird zusammen mit einem Widerstand R in Reihe an eine Quelle mit ε = {E} V (Innenwiderstand vernachlässigbar) angeschlossen.")),
        },
      ],
    });
  }

  // ======================= etiketli-ampul-gercek-guc =======================
  // İki adım: (1) etiketten ampul direnci R = V² / P; (2) etiket değerinde çalışmayan devrede gerçek güç ve parlaklık karşılaştırması.
  {
    const et = (f, ad, V, P) => (ad ? ad + ": " : "") + f.$(V) + " V, " + f.$(P) + " W";
    const kaynak = (f, x, y, V, ac) => ac ? f.olcuAleti(x, y, "~", { r: 13 }) + f.text(x, y + 26, f.$(V) + " V") : f.battery(x - 30, y, x + 30, y, "ε = " + f.$(V) + " V");
    function gucFig(f, v, k) {
      const s = f.svg(340, 206), T = 74, B = 174;
      if (k === 1 || k === 3) { // K ve L seri
        const ac = k === 1;
        s.add(f.devreTel([[ac ? 157 : 140, B], [40, B], [40, T], [97, T]]), f.line(123, T, 217, T), f.devreTel([[243, T], [300, T], [300, B], [ac ? 183 : 200, B]]), kaynak(f, 170, B, "E", ac),
          f.ampul(110, T, 13), f.ampul(230, T, 13), f.text(110, T - 28, "K", { halo: true }), f.text(230, T - 28, "L", { halo: true }),
          f.text(110, T + 28, et(f, "", "V0", "PK"), { halo: true }), f.text(230, T + 28, et(f, "", "VL", "PL"), { halo: true }));
      } else if (k === 2) { // K ∥ L, 110 V
        s.add(f.devreTel([[77, B], [40, B], [40, T], [290, T], [290, B], [103, B]]), kaynak(f, 90, B, "E", true), f.dot(190, T), f.dot(190, B),
          f.line(190, T, 190, 111), f.line(190, 137, 190, B), f.ampul(190, 124, 13), f.line(290, 111, 290, 137), f.ampul(290, 124, 13),
          f.text(174, 124, "K", { a: "end", halo: true }), f.text(274, 124, "L", { a: "end", halo: true }),
          f.text(140, T - 24, et(f, "K", "V0", "PK"), { halo: true }), f.text(262, T - 24, et(f, "L", "VL", "PL"), { halo: true }));
      } else if (k === 4) { // R0 seri + (K ∥ L)
        s.add(f.devreTel([[80, B], [40, B], [40, T], [300, T], [300, B], [140, B]]), kaynak(f, 110, B, "E", false), f.dot(200, T), f.dot(200, B),
          f.resistor(65, T, 145, T), f.text(105, T - 22, "R_0 = " + f.$("R0") + " Ω", { halo: true }),
          f.line(200, T, 200, 111), f.line(200, 137, 200, B), f.ampul(200, 124, 13), f.line(300, 111, 300, 137), f.ampul(300, 124, 13),
          f.text(180, 112, "K", { a: "end", halo: true }), f.text(180, 136, et(f, "", "V0", "PK"), { a: "end", halo: true }),
          f.text(280, 112, "L", { a: "end", halo: true }), f.text(280, 136, et(f, "", "VL", "PL"), { a: "end", halo: true }));
      } else { // K seri + (L ∥ M) özdeş, 220 V
        s.add(f.devreTel([[157, B], [40, B], [40, T], [97, T]]), f.devreTel([[123, T], [300, T], [300, B], [183, B]]), kaynak(f, 170, B, "E", true), f.dot(220, T), f.dot(220, B),
          f.ampul(110, T, 13), f.text(110, T - 28, "K", { halo: true }), f.text(110, T + 28, et(f, "", "V0", "PK"), { halo: true }),
          f.line(220, T, 220, 111), f.line(220, 137, 220, B), f.ampul(220, 124, 13), f.line(300, 111, 300, 137), f.ampul(300, 124, 13),
          f.text(204, 124, "L", { a: "end", halo: true }), f.text(284, 124, "M", { a: "end", halo: true }),
          f.text(250, T - 24, FC(f, "L ve M: ", "L and M: ", "L und M: ") + et(f, "", "VL", "PL"), { halo: true }));
      }
      return s;
    }
    const PAR = [L3("K daha parlak yanar.", "K glows more brightly.", "K leuchtet heller."), L3("L daha parlak yanar.", "L glows more brightly.", "L leuchtet heller."), L3("K ve L eşit parlaklıkta yanar.", "K and L glow equally brightly.", "K und L leuchten gleich hell.")];
    const parIf = "if(abs(PKa - PLa) < 0.001, 3, if(PKa > PLa, 1, 2))";
    QB.add({
      id: "yazili-elektrik-etiketli-ampul-gercek-guc", subject: "fizik", topic: "elektrik", grade: 10, level: 3,
      aile: "elektrik-etiketli-ampul-gercek-guc", type: "yazili", outcome: "FİZ.10.3.4",
      parts: [
        { kind: "number", points: 2, unit: U("Ω"), answer: "RK", decimals: 2,
          partial: [{ points: 1, text: L3("Etiketteki gerilim ve güçten P = V² / R bağıntısını yazar.", "Writes P = V² / R from the voltage and power on the label.", "Schreibt P = U² / R aus Spannung und Leistung auf dem Etikett.") }],
          text: L3("1. adım: K ampulünün direnci kaç Ω'dur? (Ampullerin dirençleri sıcaklıkla değişmez kabul edilir.)", "Step 1: What is the resistance of lamp K, in Ω? (The lamp resistances are taken as constant.)", "Schritt 1: Wie groß ist der Widerstand der Lampe K, in Ω? (Die Lampenwiderstände gelten als konstant.)"),
          solution: L3("Etiket değerlerinden R<sub>K</sub> = V² / P = {V0}² / {PK} = {=RK:2} Ω.", "From the label values R<sub>K</sub> = V² / P = {V0}² / {PK} = {=RK:2} Ω.", "Aus den Etikettwerten R<sub>K</sub> = U² / P = {V0}² / {PK} = {=RK:2} Ω.") },
        { kind: "number", points: 3, unit: U("W"), answer: "PKa", decimals: 2,
          partial: [{ points: 1, text: L3("L'nin direncini bulup devrenin akımını ya da K'nin gerilimini hesaplar.", "Finds the resistance of L and calculates the circuit current or the voltage across K.", "Bestimmt den Widerstand von L und berechnet den Strom oder die Spannung an K.") }, { points: 1, text: L3("K'nin gerçek gücünü P = I² · R ya da P = V² / R ile hesaplar.", "Calculates the actual power of K with P = I² · R or P = V² / R.", "Berechnet die tatsächliche Leistung von K mit P = I² · R oder P = U² / R.") }],
          text: L3("2. adım: K ampulünün bu devrede harcadığı gerçek güç kaç W'tır?", "Step 2: What is the actual power of lamp K in this circuit, in W?", "Schritt 2: Wie groß ist die tatsächliche Leistung der Lampe K in dieser Schaltung, in W?"),
          solution: K5(["R<sub>L</sub> = {VL}² / {PL} = {=RL:2} Ω. Seri: I = {E} / ({=RK:2} + {=RL:2}) = {=E/(RK+RL):4} A. P<sub>K</sub> = I² · R<sub>K</sub> = {=PKa:2} W.",
            "Paralel kollar {E} V alır: P<sub>K</sub> = V² / R<sub>K</sub> = {E}² / {=RK:2} = {=PKa:2} W (etiket gücünün dörtte biri).",
            "R<sub>L</sub> = {VL}² / {PL} = {=RL:2} Ω. Seri: I = {E} / ({=RK:2} + {=RL:2}) = {=E/(RK+RL):4} A. P<sub>K</sub> = I² · R<sub>K</sub> = {=PKa:2} W.",
            "R<sub>L</sub> = {VL}² / {PL} = {=RL:2} Ω; K ∥ L: R<sub>p</sub> = {=RK*RL/(RK+RL):3} Ω. I = {E} / ({R0} + {=RK*RL/(RK+RL):3}) = {=E/(R0+RK*RL/(RK+RL)):4} A; V<sub>p</sub> = I · R<sub>p</sub> = {=Vp:3} V. P<sub>K</sub> = V<sub>p</sub>² / R<sub>K</sub> = {=PKa:2} W.",
            "R<sub>L</sub> = R<sub>M</sub> = {VL}² / {PL} = {=RL:2} Ω; L ∥ M: {=RL/2:2} Ω. I = {E} / ({=RK:2} + {=RL/2:2}) = {=E/(RK+RL/2):4} A. K ana koldadır: P<sub>K</sub> = I² · R<sub>K</sub> = {=PKa:2} W."],
          ["R<sub>L</sub> = {VL}² / {PL} = {=RL:2} Ω. Series: I = {E} / ({=RK:2} + {=RL:2}) = {=E/(RK+RL):4} A. P<sub>K</sub> = I² · R<sub>K</sub> = {=PKa:2} W.",
            "The parallel branches get {E} V: P<sub>K</sub> = V² / R<sub>K</sub> = {E}² / {=RK:2} = {=PKa:2} W (a quarter of the label power).",
            "R<sub>L</sub> = {VL}² / {PL} = {=RL:2} Ω. Series: I = {E} / ({=RK:2} + {=RL:2}) = {=E/(RK+RL):4} A. P<sub>K</sub> = I² · R<sub>K</sub> = {=PKa:2} W.",
            "R<sub>L</sub> = {VL}² / {PL} = {=RL:2} Ω; K ∥ L: R<sub>p</sub> = {=RK*RL/(RK+RL):3} Ω. I = {E} / ({R0} + {=RK*RL/(RK+RL):3}) = {=E/(R0+RK*RL/(RK+RL)):4} A; V<sub>p</sub> = I · R<sub>p</sub> = {=Vp:3} V. P<sub>K</sub> = V<sub>p</sub>² / R<sub>K</sub> = {=PKa:2} W.",
            "R<sub>L</sub> = R<sub>M</sub> = {VL}² / {PL} = {=RL:2} Ω; L ∥ M: {=RL/2:2} Ω. I = {E} / ({=RK:2} + {=RL/2:2}) = {=E/(RK+RL/2):4} A. K is in the main line: P<sub>K</sub> = I² · R<sub>K</sub> = {=PKa:2} W."],
          ["R<sub>L</sub> = {VL}² / {PL} = {=RL:2} Ω. Reihe: I = {E} / ({=RK:2} + {=RL:2}) = {=E/(RK+RL):4} A. P<sub>K</sub> = I² · R<sub>K</sub> = {=PKa:2} W.",
            "Die Parallelzweige erhalten {E} V: P<sub>K</sub> = U² / R<sub>K</sub> = {E}² / {=RK:2} = {=PKa:2} W (ein Viertel der Etikettleistung).",
            "R<sub>L</sub> = {VL}² / {PL} = {=RL:2} Ω. Reihe: I = {E} / ({=RK:2} + {=RL:2}) = {=E/(RK+RL):4} A. P<sub>K</sub> = I² · R<sub>K</sub> = {=PKa:2} W.",
            "R<sub>L</sub> = {VL}² / {PL} = {=RL:2} Ω; K ∥ L: R<sub>p</sub> = {=RK*RL/(RK+RL):3} Ω. I = {E} / ({R0} + {=RK*RL/(RK+RL):3}) = {=E/(R0+RK*RL/(RK+RL)):4} A; U<sub>p</sub> = I · R<sub>p</sub> = {=Vp:3} V. P<sub>K</sub> = U<sub>p</sub>² / R<sub>K</sub> = {=PKa:2} W.",
            "R<sub>L</sub> = R<sub>M</sub> = {VL}² / {PL} = {=RL:2} Ω; L ∥ M: {=RL/2:2} Ω. I = {E} / ({=RK:2} + {=RL/2:2}) = {=E/(RK+RL/2):4} A. K liegt in der Hauptleitung: P<sub>K</sub> = I² · R<sub>K</sub> = {=PKa:2} W."]) },
        { kind: "select", points: 1,
          text: L3("Bu devrede K ve L ampullerinden hangisi daha parlak yanar?", "In this circuit, which of lamps K and L glows more brightly?", "Welche der Lampen K und L leuchtet in dieser Schaltung heller?"),
          options: PAR, answer: "par",
          solution: L3("Parlaklığı devrede harcanan güç belirler: P<sub>K</sub> = {=PKa:2} W, P<sub>L</sub> = {=PLa:2} W. {if:par == 3|Güçler eşittir.|{if:par == 1|K'nin gücü büyüktür.|L'nin gücü büyüktür.}}", "Brightness is set by the power dissipated in the circuit: P<sub>K</sub> = {=PKa:2} W, P<sub>L</sub> = {=PLa:2} W. {if:par == 3|The powers are equal.|{if:par == 1|K's power is greater.|L's power is greater.}}", "Die Helligkeit hängt von der umgesetzten Leistung ab: P<sub>K</sub> = {=PKa:2} W, P<sub>L</sub> = {=PLa:2} W. {if:par == 3|Die Leistungen sind gleich.|{if:par == 1|K's Leistung ist größer.|L's Leistung ist größer.}}") },
        { kind: "text", points: 2,
          text: L3("Bir ampulün parlaklığını etiketindeki güç mü, yoksa devrede harcadığı güç mü belirler? Bu devrede ampullerin etiket güçleriyle yanmamasının nedenini açıklayınız.", "Is a lamp's brightness determined by the power on its label or by the power it dissipates in the circuit? Explain why the lamps in this circuit do not glow at their label powers.", "Bestimmt die Leistung auf dem Etikett oder die in der Schaltung umgesetzte Leistung die Helligkeit einer Lampe? Erklären Sie, warum die Lampen hier nicht mit ihrer Etikettleistung leuchten."),
          model: L3("Parlaklığı, ampulün devrede gerçekten harcadığı güç belirler. Etiket gücü yalnız etiket gerilimi uygulandığında harcanır. Bu devrede ampullerin uçlarındaki gerilim etiket geriliminden farklı olduğu (seri bağlamada gerilim paylaşılır, düşük şebeke geriliminde ya da seri direnç varken gerilim azalır) için akım ve güç etiket değerinden farklıdır; dirençler sabit kaldığından P = V² / R = I² · R ile hesaplanan güç belirleyicidir.", "Brightness is determined by the power the lamp actually dissipates in the circuit. The label power is only reached at the label voltage. Here the voltage across each lamp differs from its label voltage (in series the voltage is shared; with a lower supply voltage or a series resistor it is reduced), so current and power differ from the label; with constant resistances the power P = V² / R = I² · R decides.", "Die Helligkeit hängt von der tatsächlich umgesetzten Leistung ab. Die Etikettleistung gilt nur bei der Etikettspannung. Hier weicht die Spannung an den Lampen von der Etikettspannung ab (in Reihe teilt sich die Spannung, bei kleinerer Netzspannung oder mit Vorwiderstand sinkt sie), daher weichen Strom und Leistung vom Etikett ab; bei konstantem Widerstand entscheidet P = U² / R = I² · R."),
          rubric: [
            { points: 1, text: L3("Parlaklığın devrede harcanan güce bağlı olduğunu yazar.", "States that brightness depends on the power dissipated in the circuit.", "Gibt an, dass die Helligkeit von der umgesetzten Leistung abhängt.") },
            { points: 1, text: L3("Ampul geriliminin etiket geriliminden farklı olduğunu, bu yüzden gücün de farklı olduğunu açıklar.", "Explains that the lamp voltage differs from the label voltage, so the power differs too.", "Erklärt, dass die Lampenspannung von der Etikettspannung abweicht und daher auch die Leistung.") },
          ] },
      ],
      scenarios: [
        { // k1 iki ev ampulü seri, 220 V şebeke
          vars: { V0: 220, VL: 220, E: 220, R0: 0, PK: { values: [40, 60, 100] }, PL: { values: [25, 40, 60, 100] }, RK: "V0 * V0 / PK", RL: "VL * VL / PL", Vp: 0,
            PKa: "E * E * RK / ((RK + RL) * (RK + RL))", PLa: "E * E * RL / ((RK + RL) * (RK + RL))", par: parIf },
          where: ["PK != PL"],
          figure: (v, f) => gucFig(f, v, 1),
          text: X((w) => w("Bir öğrenci, etiketi \"220 V, {PK} W\" olan K ampulü ile etiketi \"220 V, {PL} W\" olan L ampulünü art arda (seri) bağlayıp düzeneği 220 V'luk şebeke prizine takıyor.",
            "A student connects lamp K, labelled \"220 V, {PK} W\", and lamp L, labelled \"220 V, {PL} W\", one after the other (in series) and plugs the arrangement into a 220 V mains socket.",
            "Eine Schülerin schaltet die Lampe K mit dem Etikett \"220 V, {PK} W\" und die Lampe L mit dem Etikett \"220 V, {PL} W\" hintereinander (in Reihe) und steckt die Anordnung in eine 220-V-Netzsteckdose.")),
        },
        { // k2 iki 220 V ampul paralel, 110 V şebekede
          vars: { V0: 220, VL: 220, E: 110, R0: 0, PK: { values: [40, 60, 75, 100] }, PL: { values: [25, 40, 60, 100] }, RK: "V0 * V0 / PK", RL: "VL * VL / PL", Vp: 0,
            PKa: "E * E / RK", PLa: "E * E / RL", par: parIf },
          where: ["PK != PL"],
          figure: (v, f) => gucFig(f, v, 2),
          text: X((w) => w("Şebeke geriliminin 110 V olduğu bir ülkeye taşınan bir aile, Türkiye'den getirdiği \"220 V, {PK} W\" etiketli K ve \"220 V, {PL} W\" etiketli L abajur ampullerini oradaki prizlere ayrı ayrı (paralel) bağlıyor.",
            "A family moving to a country with 110 V mains connects their lamp K labelled \"220 V, {PK} W\" and lamp L labelled \"220 V, {PL} W\", brought from Türkiye, separately (in parallel) to the sockets there.",
            "Eine Familie zieht in ein Land mit 110 V Netzspannung und schließt ihre mitgebrachten Lampen K (\"220 V, {PK} W\") und L (\"220 V, {PL} W\") dort getrennt (parallel) an die Steckdosen an.")),
        },
        { // k3 12 V ve 6 V farklı gerilimli ampuller seri, 18 V
          vars: { V0: 12, VL: 6, E: 18, R0: 0, PK: { values: [12, 24, 36] }, PL: { values: [3, 6, 9] }, RK: "V0 * V0 / PK", RL: "VL * VL / PL", Vp: 0,
            PKa: "E * E * RK / ((RK + RL) * (RK + RL))", PLa: "E * E * RL / ((RK + RL) * (RK + RL))", par: parIf },
          figure: (v, f) => gucFig(f, v, 3),
          text: X((w) => w("Bir öğrenci, etiket gerilimleri toplamının 18 V ettiğini görünce etiketi \"12 V, {PK} W\" olan K ampulü ile etiketi \"6 V, {PL} W\" olan L ampulünü seri bağlayıp iç direnci önemsenmeyen ε = 18 V'luk bir üretece bağlıyor.",
            "Noticing that the label voltages add up to 18 V, a student connects lamp K labelled \"12 V, {PK} W\" and lamp L labelled \"6 V, {PL} W\" in series to a source of emf ε = 18 V with negligible internal resistance.",
            "Weil die Etikettspannungen zusammen 18 V ergeben, schaltet ein Schüler die Lampe K (\"12 V, {PK} W\") und die Lampe L (\"6 V, {PL} W\") in Reihe an eine Quelle mit ε = 18 V (Innenwiderstand vernachlässigbar).")),
        },
        { // k4 6 V ampuller paralel, seri R0 ile 9–12 V aküde
          vars: { V0: 6, VL: 6, E: { values: [9, 12] }, R0: { values: [1, 2, 3] }, PK: { values: [6, 12] }, PL: { values: [3, 6, 9] }, RK: "V0 * V0 / PK", RL: "VL * VL / PL",
            Vp: "E * (RK * RL / (RK + RL)) / (R0 + RK * RL / (RK + RL))", PKa: "Vp * Vp / RK", PLa: "Vp * Vp / RL", par: parIf },
          where: ["PK != PL"],
          figure: (v, f) => gucFig(f, v, 4),
          text: X((w) => w("Bir kamp çadırının aydınlatmasında etiketi \"6 V, {PK} W\" olan K ve \"6 V, {PL} W\" olan L ampulleri birbirine paralel bağlanmış; bu ikili, R<sub>0</sub> = {R0} Ω'luk bir dirençle seri olarak iç direnci önemsenmeyen ε = {E} V'luk bir aküye bağlanmıştır.",
            "In the lighting of a camping tent, lamp K labelled \"6 V, {PK} W\" and lamp L labelled \"6 V, {PL} W\" are connected in parallel; this pair is connected in series with an R<sub>0</sub> = {R0} Ω resistor to a battery of emf ε = {E} V with negligible internal resistance.",
            "In der Beleuchtung eines Campingzelts sind die Lampen K (\"6 V, {PK} W\") und L (\"6 V, {PL} W\") parallel geschaltet; dieses Paar liegt in Reihe mit einem Widerstand R<sub>0</sub> = {R0} Ω an einer Batterie mit ε = {E} V (Innenwiderstand vernachlässigbar).")),
        },
        { // k5 K seri + özdeş (L ∥ M), 220 V
          vars: { V0: 220, VL: 220, E: 220, R0: 0, PK: { values: [40, 60, 100] }, PL: { values: [25, 40, 60, 100] }, RK: "V0 * V0 / PK", RL: "VL * VL / PL", Vp: 0,
            PKa: "(E / (RK + RL / 2)) * (E / (RK + RL / 2)) * RK", PLa: "(E / (RK + RL / 2)) * (E / (RK + RL / 2)) * RL / 4", par: parIf },
          figure: (v, f) => gucFig(f, v, 5),
          text: X((w) => w("Bir koridor aydınlatmasında etiketi \"220 V, {PK} W\" olan K ampulü, etiketleri \"220 V, {PL} W\" olan ve birbirine paralel bağlı özdeş L ve M ampulleriyle seri bağlanmış; düzenek 220 V'luk şebekeye takılmıştır.",
            "In a corridor light, lamp K labelled \"220 V, {PK} W\" is connected in series with identical lamps L and M labelled \"220 V, {PL} W\", which are in parallel with each other; the arrangement is plugged into the 220 V mains.",
            "In einer Flurbeleuchtung ist die Lampe K (\"220 V, {PK} W\") in Reihe mit den untereinander parallel geschalteten identischen Lampen L und M (\"220 V, {PL} W\") geschaltet; die Anordnung hängt am 220-V-Netz.")),
        },
      ],
    });
  }

  // ======================= anahtar-iki-durum-olcer =======================
  // İki adım: (1) anahtar açıkken devre ve ampermetre; (2) anahtar kapanınca yeni eşdeğer direnç, ampermetre ve voltmetre.
  {
    const dikR = (f, x, y1, y2, ad, deger, sol) => f.resistor(x, y1, x, y2) +
      f.text(sol ? x - 14 : x + 14, (y1 + y2) / 2 - 9, ad, { a: sol ? "end" : "start", halo: true }) +
      f.text(sol ? x - 14 : x + 14, (y1 + y2) / 2 + 9, deger, { a: sol ? "end" : "start", halo: true });
    const om = (f, k) => f.$(k) + " Ω";
    const vKopru = (f, x1, x2, y, yv) => {
      const m = (x1 + x2) / 2;
      return f.dot(x1, y) + f.dot(x2, y) + f.devreTel([[x1, y], [x1, yv], [m - 12, yv]]) + f.devreTel([[m + 12, yv], [x2, yv], [x2, y]]) + f.voltmetre(m, yv);
    };
    function anFig(f, v, k) {
      const s = f.svg(340, 206), T = 74, B = 174, M = 124, E = "ε = " + f.$("E") + " V";
      const amp = f.line(40, T, 40, 112) + f.ampermetre(40, M) + f.line(40, 136, 40, B);
      if (k === 1) { // R1 seri, R2 dikey, S ile R3 dikey kolu eklenir; V R2'de
        s.add(f.devreTel([[60, B], [40, B]]), amp, f.devreTel([[40, T], [195, T]]), f.devreTel([[120, B], [300, B], [300, T], [275, T]]), f.battery(60, B, 120, B, E),
          f.resistor(65, T, 135, T), f.text(100, T - 22, "R_1 = " + om(f, "R1"), { halo: true }), f.switchOpen(215, T, 275, "S"), f.line(195, T, 215, T),
          f.dot(195, T), f.dot(195, B), dikR(f, 195, T, B, "R_2", om(f, "R2"), false), dikR(f, 300, T, B, "R_3", om(f, "R3"), true),
          f.dot(150, T), f.dot(150, B), f.line(150, T, 150, 112), f.voltmetre(150, M), f.line(150, 136, 150, B));
      } else if (k === 2) { // R1, R2, R3 seri; S, R2'yi kısa devre eder; V R3'te
        s.add(f.devreTel([[140, B], [40, B]]), amp, f.devreTel([[200, B], [300, B], [300, T], [40, T]]), f.battery(140, B, 200, B, E),
          f.resistor(55, T, 115, T), f.text(85, T + 24, "R_1 = " + om(f, "R1"), { halo: true }),
          f.resistor(135, T, 195, T), f.text(165, T + 24, "R_2 = " + om(f, "R2"), { halo: true }),
          f.dot(125, T), f.dot(205, T), f.devreTel([[125, T], [125, 34], [135, 34]]), f.switchOpen(135, 34, 195, ""), f.devreTel([[195, 34], [205, 34], [205, T]]), f.text(165, 16, "S", { halo: true }),
          f.resistor(225, T, 285, T), f.text(255, T + 24, "R_3 = " + om(f, "R3"), { halo: true }), vKopru(f, 218, 292, T, 34));
      } else if (k === 3) { // S ile R3 doğrudan üretece paralel; R1, R2 seri; V R2'de
        s.add(f.devreTel([[60, B], [40, B]]), amp, f.devreTel([[40, T], [300, T], [300, B], [120, B]]), f.battery(60, B, 120, B, E),
          f.dot(125, T), f.dot(185, B), dikR(f, 125, T, M, "R_3", om(f, "R3"), true), f.switchOpen(125, M, 185, "S"), f.line(185, M, 185, B),
          f.resistor(150, T, 210, T), f.text(180, T - 22, "R_1 = " + om(f, "R1"), { halo: true }),
          f.resistor(228, T, 288, T), f.text(258, T + 24, "R_2 = " + om(f, "R2"), { halo: true }), vKopru(f, 220, 296, T, 34));
      } else if (k === 4) { // köprü: (R1–R2) ve (R3–R4) kolları, S orta noktaları bağlar; V R2'de
        s.add(f.devreTel([[50, B], [40, B]]), amp, f.devreTel([[40, T], [260, T], [260, B], [100, B]]), f.battery(50, B, 100, B, E),
          f.dot(150, T), f.dot(150, B), dikR(f, 150, T, M, "R_1", om(f, "R1"), false), dikR(f, 150, M, B, "R_2", om(f, "R2"), false),
          dikR(f, 260, T, M, "R_3", om(f, "R3"), false), dikR(f, 260, M, B, "R_4", om(f, "R4"), false),
          f.dot(150, M), f.dot(260, M), f.line(150, M, 185, M), f.switchOpen(185, M, 235, ""), f.line(235, M, 260, M), f.text(212, 98, "S", { halo: true }),
          f.dot(125, B), f.devreTel([[150, M], [125, M], [125, 137]]), f.voltmetre(125, 149), f.line(125, 161, 125, B));
      } else { // merdiven: R1 seri, R2 basamak, R3 + S + R4 basamak; V R4'te
        s.add(f.devreTel([[60, B], [40, B]]), amp, f.devreTel([[40, T], [150, T]]), f.devreTel([[120, B], [290, B]]), f.battery(60, B, 120, B, E),
          f.resistor(60, T, 130, T), f.text(95, T - 22, "R_1 = " + om(f, "R1"), { halo: true }), f.line(130, T, 150, T),
          f.dot(150, T), f.dot(150, B), dikR(f, 150, T, B, "R_2", om(f, "R2"), false),
          f.resistor(160, T, 220, T), f.text(190, T - 22, "R_3 = " + om(f, "R3"), { halo: true }), f.switchOpen(220, T, 270, "S"), f.line(270, T, 290, T),
          dikR(f, 290, T, B, "R_4", om(f, "R4"), true), f.dot(290, T), f.dot(290, B), f.devreTel([[290, T], [320, T], [320, 112]]), f.voltmetre(320, M), f.devreTel([[320, 136], [320, B], [290, B]]));
      }
      return s;
    }
    QB.add({
      id: "yazili-elektrik-anahtar-iki-durum-olcer", subject: "fizik", topic: "elektrik", grade: 10, level: 3,
      aile: "elektrik-anahtar-iki-durum-olcer", type: "yazili", outcome: "FİZ.10.3.4",
      parts: [
        { kind: "number", points: 2, unit: U("A"), answer: "I1", decimals: 2,
          partial: [{ points: 1, text: L3("Anahtar açıkken akım geçen elemanları belirleyip eşdeğer direnci bulur.", "Identifies the elements that carry current with the switch open and finds the equivalent resistance.", "Bestimmt bei offenem Schalter die stromführenden Bauteile und den Ersatzwiderstand.") }],
          text: L3("1. adım: S anahtarı açıkken ampermetre kaç A gösterir?", "Step 1: What does the ammeter read with switch S open, in A?", "Schritt 1: Was zeigt das Amperemeter bei offenem Schalter S an, in A?"),
          solution: K5(["S açıkken R<sub>3</sub>'ten akım geçmez: R<sub>eş</sub> = {R1} + {R2} = {=R1+R2:1} Ω, I = {E} / {=R1+R2:1} = {=I1:2} A.",
            "S açıkken üç direnç seridir: R<sub>eş</sub> = {R1} + {R2} + {R3} = {=R1+R2+R3:1} Ω, I = {E} / {=R1+R2+R3:1} = {=I1:2} A.",
            "S açıkken R<sub>3</sub> kolu kopuktur: R<sub>eş</sub> = {R1} + {R2} = {=R1+R2:1} Ω, I = {E} / {=R1+R2:1} = {=I1:2} A.",
            "S açıkken iki kol paraleldir: I = {E} / {=R1+R2:1} + {E} / {=R3+R4:1} = {=E/(R1+R2):3} + {=E/(R3+R4):3} = {=I1:2} A.",
            "S açıkken R<sub>3</sub> ve R<sub>4</sub>'ten akım geçmez: I = {E} / ({R1} + {R2}) = {=I1:2} A."],
          ["With S open no current flows through R<sub>3</sub>: R<sub>eq</sub> = {R1} + {R2} = {=R1+R2:1} Ω, I = {E} / {=R1+R2:1} = {=I1:2} A.",
            "With S open the three resistors are in series: R<sub>eq</sub> = {R1} + {R2} + {R3} = {=R1+R2+R3:1} Ω, I = {E} / {=R1+R2+R3:1} = {=I1:2} A.",
            "With S open the R<sub>3</sub> branch is broken: R<sub>eq</sub> = {R1} + {R2} = {=R1+R2:1} Ω, I = {E} / {=R1+R2:1} = {=I1:2} A.",
            "With S open the two branches are in parallel: I = {E} / {=R1+R2:1} + {E} / {=R3+R4:1} = {=E/(R1+R2):3} + {=E/(R3+R4):3} = {=I1:2} A.",
            "With S open no current flows through R<sub>3</sub> and R<sub>4</sub>: I = {E} / ({R1} + {R2}) = {=I1:2} A."],
          ["Bei offenem S fließt kein Strom durch R<sub>3</sub>: R<sub>ers</sub> = {R1} + {R2} = {=R1+R2:1} Ω, I = {E} / {=R1+R2:1} = {=I1:2} A.",
            "Bei offenem S liegen die drei Widerstände in Reihe: R<sub>ers</sub> = {R1} + {R2} + {R3} = {=R1+R2+R3:1} Ω, I = {E} / {=R1+R2+R3:1} = {=I1:2} A.",
            "Bei offenem S ist der Zweig von R<sub>3</sub> unterbrochen: R<sub>ers</sub> = {R1} + {R2} = {=R1+R2:1} Ω, I = {E} / {=R1+R2:1} = {=I1:2} A.",
            "Bei offenem S liegen die zwei Zweige parallel: I = {E} / {=R1+R2:1} + {E} / {=R3+R4:1} = {=E/(R1+R2):3} + {=E/(R3+R4):3} = {=I1:2} A.",
            "Bei offenem S fließt kein Strom durch R<sub>3</sub> und R<sub>4</sub>: I = {E} / ({R1} + {R2}) = {=I1:2} A."]) },
        { kind: "number", points: 3, unit: U("A"), answer: "I2", decimals: 2,
          partial: [{ points: 1, text: L3("Anahtar kapanınca devrenin yeni bağlanma biçimini (paralel/kısa devre) doğru belirler.", "Correctly identifies the new connection after the switch is closed (parallel / short circuit).", "Erkennt nach dem Schließen des Schalters die neue Schaltungsart (parallel / Kurzschluss) richtig.") }, { points: 1, text: L3("Yeni eşdeğer dirençle ana kol akımını hesaplar.", "Calculates the main current with the new equivalent resistance.", "Berechnet den Hauptstrom mit dem neuen Ersatzwiderstand.") }],
          text: L3("2. adım: S anahtarı kapatıldığında ampermetre kaç A gösterir?", "Step 2: What does the ammeter read after switch S is closed, in A?", "Schritt 2: Was zeigt das Amperemeter nach dem Schließen von S an, in A?"),
          solution: K5(["S kapanınca R<sub>3</sub>, R<sub>2</sub>'ye paralel olur: R<sub>p</sub> = {=R2*R3/(R2+R3):2} Ω; R<sub>eş</sub> = {R1} + {=R2*R3/(R2+R3):2} = {=R1+R2*R3/(R2+R3):2} Ω; I = {E} / {=R1+R2*R3/(R2+R3):2} = {=I2:2} A.",
            "S kapanınca R<sub>2</sub> kısa devre olur (akım anahtardan geçer): R<sub>eş</sub> = {R1} + {R3} = {=R1+R3:1} Ω; I = {E} / {=R1+R3:1} = {=I2:2} A.",
            "S kapanınca R<sub>3</sub> doğrudan üretecin uçlarına bağlanır ve {E} / {R3} = {=E/R3:2} A çeker; R<sub>1</sub>–R<sub>2</sub> kolunun akımı değişmez. I = {=I1:2} + {=E/R3:2} = {=I2:2} A.",
            "S kapanınca orta noktalar birleşir: üstte R<sub>1</sub> ∥ R<sub>3</sub> = {=R1*R3/(R1+R3):2} Ω, altta R<sub>2</sub> ∥ R<sub>4</sub> = {=R2*R4/(R2+R4):2} Ω, seri: R<sub>eş</sub> = {=R1*R3/(R1+R3)+R2*R4/(R2+R4):2} Ω; I = {=I2:2} A.",
            "S kapanınca R<sub>3</sub> + R<sub>4</sub> = {=R3+R4:1} Ω kolu R<sub>2</sub>'ye paralel olur: R<sub>p</sub> = {=Rp:2} Ω; R<sub>eş</sub> = {R1} + {=Rp:2} = {=R1+Rp:2} Ω; I = {E} / {=R1+Rp:2} = {=I2:2} A."],
          ["After closing S, R<sub>3</sub> is in parallel with R<sub>2</sub>: R<sub>p</sub> = {=R2*R3/(R2+R3):2} Ω; R<sub>eq</sub> = {R1} + {=R2*R3/(R2+R3):2} = {=R1+R2*R3/(R2+R3):2} Ω; I = {E} / {=R1+R2*R3/(R2+R3):2} = {=I2:2} A.",
            "After closing S, R<sub>2</sub> is short-circuited (the current goes through the switch): R<sub>eq</sub> = {R1} + {R3} = {=R1+R3:1} Ω; I = {E} / {=R1+R3:1} = {=I2:2} A.",
            "After closing S, R<sub>3</sub> is connected straight across the source and draws {E} / {R3} = {=E/R3:2} A; the current in the R<sub>1</sub>–R<sub>2</sub> branch does not change. I = {=I1:2} + {=E/R3:2} = {=I2:2} A.",
            "After closing S the midpoints are joined: top R<sub>1</sub> ∥ R<sub>3</sub> = {=R1*R3/(R1+R3):2} Ω, bottom R<sub>2</sub> ∥ R<sub>4</sub> = {=R2*R4/(R2+R4):2} Ω, in series: R<sub>eq</sub> = {=R1*R3/(R1+R3)+R2*R4/(R2+R4):2} Ω; I = {=I2:2} A.",
            "After closing S the branch R<sub>3</sub> + R<sub>4</sub> = {=R3+R4:1} Ω is in parallel with R<sub>2</sub>: R<sub>p</sub> = {=Rp:2} Ω; R<sub>eq</sub> = {R1} + {=Rp:2} = {=R1+Rp:2} Ω; I = {E} / {=R1+Rp:2} = {=I2:2} A."],
          ["Nach dem Schließen von S liegt R<sub>3</sub> parallel zu R<sub>2</sub>: R<sub>p</sub> = {=R2*R3/(R2+R3):2} Ω; R<sub>ers</sub> = {R1} + {=R2*R3/(R2+R3):2} = {=R1+R2*R3/(R2+R3):2} Ω; I = {E} / {=R1+R2*R3/(R2+R3):2} = {=I2:2} A.",
            "Nach dem Schließen von S ist R<sub>2</sub> kurzgeschlossen (der Strom fließt über den Schalter): R<sub>ers</sub> = {R1} + {R3} = {=R1+R3:1} Ω; I = {E} / {=R1+R3:1} = {=I2:2} A.",
            "Nach dem Schließen von S liegt R<sub>3</sub> direkt an der Quelle und zieht {E} / {R3} = {=E/R3:2} A; der Strom im Zweig R<sub>1</sub>–R<sub>2</sub> ändert sich nicht. I = {=I1:2} + {=E/R3:2} = {=I2:2} A.",
            "Nach dem Schließen von S sind die Mittelpunkte verbunden: oben R<sub>1</sub> ∥ R<sub>3</sub> = {=R1*R3/(R1+R3):2} Ω, unten R<sub>2</sub> ∥ R<sub>4</sub> = {=R2*R4/(R2+R4):2} Ω, in Reihe: R<sub>ers</sub> = {=R1*R3/(R1+R3)+R2*R4/(R2+R4):2} Ω; I = {=I2:2} A.",
            "Nach dem Schließen von S liegt der Zweig R<sub>3</sub> + R<sub>4</sub> = {=R3+R4:1} Ω parallel zu R<sub>2</sub>: R<sub>p</sub> = {=Rp:2} Ω; R<sub>ers</sub> = {R1} + {=Rp:2} = {=R1+Rp:2} Ω; I = {E} / {=R1+Rp:2} = {=I2:2} A."]) },
        { kind: "number", points: 2, unit: U("V"), answer: "V2", decimals: 2,
          partial: [{ points: 1, text: L3("Voltmetrenin bağlı olduğu elemanın akımını ya da kolun gerilimini kullanır (V = I · R).", "Uses the current of the element across which the voltmeter is connected, or the branch voltage (V = I · R).", "Nutzt den Strom des Bauteils, an dem das Voltmeter liegt, oder die Zweigspannung (U = I · R).") }],
          text: L3("S anahtarı kapalıyken voltmetre kaç V gösterir?", "What does the voltmeter read with switch S closed, in V?", "Was zeigt das Voltmeter bei geschlossenem Schalter S an, in V?"),
          solution: K5(["Voltmetre paralel kısmın gerilimini gösterir: V = I · R<sub>p</sub> = {=I2:2} · {=R2*R3/(R2+R3):2} = {=V2:2} V.",
            "V = I · R<sub>3</sub> = {=I2:2} · {R3} = {=V2:2} V.",
            "R<sub>1</sub>–R<sub>2</sub> kolu yine {E} V alır: V = {E} · {R2} / ({R1} + {R2}) = {=V2:2} V (anahtar kapanınca değişmez).",
            "Voltmetre alt paralel kısmın gerilimini gösterir: V = I · (R<sub>2</sub> ∥ R<sub>4</sub>) = {=I2:2} · {=R2*R4/(R2+R4):2} = {=V2:2} V.",
            "Paralel kısmın gerilimi V<sub>p</sub> = {=I2:2} · {=Rp:2} = {=I2*Rp:2} V; R<sub>3</sub>–R<sub>4</sub> kolunun akımı {=I2*Rp/(R3+R4):3} A; V = {=I2*Rp/(R3+R4):3} · {R4} = {=V2:2} V."],
          ["The voltmeter shows the voltage of the parallel part: V = I · R<sub>p</sub> = {=I2:2} · {=R2*R3/(R2+R3):2} = {=V2:2} V.",
            "V = I · R<sub>3</sub> = {=I2:2} · {R3} = {=V2:2} V.",
            "The R<sub>1</sub>–R<sub>2</sub> branch still gets {E} V: V = {E} · {R2} / ({R1} + {R2}) = {=V2:2} V (unchanged by closing the switch).",
            "The voltmeter shows the voltage of the lower parallel part: V = I · (R<sub>2</sub> ∥ R<sub>4</sub>) = {=I2:2} · {=R2*R4/(R2+R4):2} = {=V2:2} V.",
            "Voltage of the parallel part V<sub>p</sub> = {=I2:2} · {=Rp:2} = {=I2*Rp:2} V; current in the R<sub>3</sub>–R<sub>4</sub> branch {=I2*Rp/(R3+R4):3} A; V = {=I2*Rp/(R3+R4):3} · {R4} = {=V2:2} V."],
          ["Das Voltmeter zeigt die Spannung am Parallelteil: U = I · R<sub>p</sub> = {=I2:2} · {=R2*R3/(R2+R3):2} = {=V2:2} V.",
            "U = I · R<sub>3</sub> = {=I2:2} · {R3} = {=V2:2} V.",
            "Der Zweig R<sub>1</sub>–R<sub>2</sub> erhält weiterhin {E} V: U = {E} · {R2} / ({R1} + {R2}) = {=V2:2} V (ändert sich beim Schließen nicht).",
            "Das Voltmeter zeigt die Spannung am unteren Parallelteil: U = I · (R<sub>2</sub> ∥ R<sub>4</sub>) = {=I2:2} · {=R2*R4/(R2+R4):2} = {=V2:2} V.",
            "Spannung am Parallelteil U<sub>p</sub> = {=I2:2} · {=Rp:2} = {=I2*Rp:2} V; Strom im Zweig R<sub>3</sub>–R<sub>4</sub> {=I2*Rp/(R3+R4):3} A; U = {=I2*Rp/(R3+R4):3} · {R4} = {=V2:2} V."]) },
        { kind: "text", points: 2,
          text: L3("Anahtar kapatılınca ampermetrenin gösterdiği değerin neden değiştiğini eşdeğer direnç kavramıyla açıklayınız.", "Using the idea of equivalent resistance, explain why the ammeter reading changes when the switch is closed.", "Erklären Sie mit dem Begriff des Ersatzwiderstands, warum sich die Anzeige des Amperemeters beim Schließen des Schalters ändert."),
          model: L3("Anahtar kapanınca ya devreye yeni bir paralel kol eklenir ya da bir direnç kısa devre olur; her iki durumda üretecin uçları arasındaki eşdeğer direnç azalır. Üretecin gerilimi aynı kaldığından I = ε / R<sub>eş</sub> bağıntısına göre ana kol akımı artar, ampermetre daha büyük değer gösterir.", "Closing the switch either adds a new parallel branch or short-circuits a resistor; in both cases the equivalent resistance across the source decreases. Since the source voltage stays the same, by I = ε / R<sub>eq</sub> the main current increases and the ammeter reads more.", "Das Schließen des Schalters fügt entweder einen neuen Parallelzweig hinzu oder schließt einen Widerstand kurz; in beiden Fällen sinkt der Ersatzwiderstand an der Quelle. Da die Quellenspannung gleich bleibt, steigt nach I = ε / R<sub>ers</sub> der Hauptstrom, und das Amperemeter zeigt mehr an."),
          rubric: [
            { points: 1, text: L3("Anahtar kapanınca eşdeğer direncin azaldığını (paralel kol / kısa devre) belirtir.", "States that the equivalent resistance decreases when the switch is closed (parallel branch / short circuit).", "Gibt an, dass der Ersatzwiderstand beim Schließen sinkt (Parallelzweig / Kurzschluss).") },
            { points: 1, text: L3("Sabit gerilimde I = ε / R<sub>eş</sub> ile akımın arttığı sonucuna varır.", "Concludes with I = ε / R<sub>eq</sub> at constant voltage that the current increases.", "Folgert mit I = ε / R<sub>ers</sub> bei konstanter Spannung, dass der Strom steigt.") },
          ] },
      ],
      scenarios: [
        { // k1 S, R2'ye paralel R3 kolunu ekler (ısıtıcı kademe anahtarı)
          vars: { E: { values: [12, 24] }, R1: { values: [2, 4, 6] }, R2: { values: [6, 12] }, R3: { values: [3, 6, 12] }, R4: 0, Rp: 0,
            I1: "E / (R1 + R2)", I2: "E / (R1 + R2 * R3 / (R2 + R3))", V2: "E / (R1 + R2 * R3 / (R2 + R3)) * R2 * R3 / (R2 + R3)" },
          figure: (v, f) => anFig(f, v, 1),
          text: X((w) => w("Bir oto koltuk ısıtıcısının modelinde R<sub>2</sub> ısıtıcı teli, R<sub>1</sub> ile seri bağlıdır; ikinci kademe için S anahtarı kapatılınca R<sub>3</sub> teli R<sub>2</sub>'ye paralel bağlanır. Üretecin emk'sı ε = {E} V, iç direnci önemsizdir; R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω, R<sub>3</sub> = {R3} Ω. Ampermetre ana kolda, voltmetre R<sub>2</sub>'nin uçlarındadır.",
            "In a model of a car seat heater, heating wire R<sub>2</sub> is in series with R<sub>1</sub>; for the second level, closing switch S connects wire R<sub>3</sub> in parallel with R<sub>2</sub>. The source has emf ε = {E} V and negligible internal resistance; R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω, R<sub>3</sub> = {R3} Ω. The ammeter is in the main line and the voltmeter across R<sub>2</sub>.",
            "In einem Modell einer Autositzheizung liegt der Heizdraht R<sub>2</sub> in Reihe mit R<sub>1</sub>; für die zweite Stufe schaltet der Schalter S den Draht R<sub>3</sub> parallel zu R<sub>2</sub>. Die Quelle hat ε = {E} V, ihr Innenwiderstand ist vernachlässigbar; R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω, R<sub>3</sub> = {R3} Ω. Das Amperemeter liegt in der Hauptleitung, das Voltmeter an R<sub>2</sub>.")),
        },
        { // k2 S, R2'yi kısa devre eder (saç kurutma makinesi hız kademesi)
          vars: { E: { values: [12, 18, 24] }, R1: { values: [2, 3] }, R2: { values: [3, 6] }, R3: { values: [1, 3] }, R4: 0, Rp: 0,
            I1: "E / (R1 + R2 + R3)", I2: "E / (R1 + R3)", V2: "E * R3 / (R1 + R3)" },
          figure: (v, f) => anFig(f, v, 2),
          text: X((w) => w("Bir saç kurutma makinesinin modelinde R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω ve R<sub>3</sub> = {R3} Ω'luk dirençler seri bağlıdır; S anahtarı R<sub>2</sub>'nin uçlarına bağlıdır. Üretecin emk'sı ε = {E} V, iç direnci önemsizdir. Ampermetre ana kolda, voltmetre R<sub>3</sub>'ün uçlarındadır.",
            "In a model of a hair dryer, resistors R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω and R<sub>3</sub> = {R3} Ω are in series; switch S is connected across the ends of R<sub>2</sub>. The source has emf ε = {E} V and negligible internal resistance. The ammeter is in the main line and the voltmeter across R<sub>3</sub>.",
            "In einem Modell eines Haartrockners liegen die Widerstände R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω und R<sub>3</sub> = {R3} Ω in Reihe; der Schalter S ist an die Enden von R<sub>2</sub> angeschlossen. Die Quelle hat ε = {E} V, ihr Innenwiderstand ist vernachlässigbar. Das Amperemeter liegt in der Hauptleitung, das Voltmeter an R<sub>3</sub>.")),
        },
        { // k3 S, R3'ü doğrudan üretecin uçlarına bağlar (ikinci cihaz prizi)
          vars: { E: { values: [6, 12] }, R1: { values: [1, 2, 4] }, R2: { values: [2, 4, 8] }, R3: { values: [3, 4, 6] }, R4: 0, Rp: 0,
            I1: "E / (R1 + R2)", I2: "E / (R1 + R2) + E / R3", V2: "E * R2 / (R1 + R2)" },
          where: ["R1 != R2"],
          figure: (v, f) => anFig(f, v, 3),
          text: X((w) => w("Bir akünün (ε = {E} V, iç direnci önemsiz) uçlarına seri bağlı R<sub>1</sub> = {R1} Ω ve R<sub>2</sub> = {R2} Ω'luk dirençlerden oluşan bir lamba devresi bağlıdır. S anahtarı kapatılınca R<sub>3</sub> = {R3} Ω'luk bir ısıtıcı da doğrudan akünün uçlarına bağlanır. Ampermetre ana kolda, voltmetre R<sub>2</sub>'nin uçlarındadır.",
            "A lamp circuit made of resistors R<sub>1</sub> = {R1} Ω and R<sub>2</sub> = {R2} Ω in series is connected across a battery (ε = {E} V, negligible internal resistance). When switch S is closed, an R<sub>3</sub> = {R3} Ω heater is also connected directly across the battery. The ammeter is in the main line and the voltmeter across R<sub>2</sub>.",
            "An einer Batterie (ε = {E} V, Innenwiderstand vernachlässigbar) liegt ein Lampenkreis aus den Reihenwiderständen R<sub>1</sub> = {R1} Ω und R<sub>2</sub> = {R2} Ω. Beim Schließen des Schalters S wird zusätzlich eine Heizung R<sub>3</sub> = {R3} Ω direkt an die Batterie angeschlossen. Das Amperemeter liegt in der Hauptleitung, das Voltmeter an R<sub>2</sub>.")),
        },
        { // k4 köprü devresi: S iki kolun orta noktalarını birleştirir
          vars: { E: { values: [12, 24] }, R1: { values: [2, 6] }, R2: { values: [4, 6] }, R3: { values: [3, 6] }, R4: { values: [3, 12] }, Rp: 0,
            I1: "E / (R1 + R2) + E / (R3 + R4)", I2: "E / (R1 * R3 / (R1 + R3) + R2 * R4 / (R2 + R4))", V2: "E * (R2 * R4 / (R2 + R4)) / (R1 * R3 / (R1 + R3) + R2 * R4 / (R2 + R4))" },
          where: ["abs(R1 * R4 - R2 * R3) > 0.5"],
          figure: (v, f) => anFig(f, v, 4),
          text: X((w) => w("Şekildeki köprü devresinde R<sub>1</sub> = {R1} Ω ile R<sub>2</sub> = {R2} Ω'luk dirençler bir kolda, R<sub>3</sub> = {R3} Ω ile R<sub>4</sub> = {R4} Ω'luk dirençler diğer kolda seridir; iki kol iç direnci önemsiz ε = {E} V'luk üretece paralel bağlıdır. S anahtarı iki kolun orta noktalarını birleştirir. Ampermetre ana kolda, voltmetre R<sub>2</sub>'nin uçlarındadır.",
            "In the bridge circuit shown, R<sub>1</sub> = {R1} Ω and R<sub>2</sub> = {R2} Ω are in series in one branch, R<sub>3</sub> = {R3} Ω and R<sub>4</sub> = {R4} Ω in the other; both branches are in parallel across a source of emf ε = {E} V with negligible internal resistance. Switch S joins the midpoints of the two branches. The ammeter is in the main line and the voltmeter across R<sub>2</sub>.",
            "In der gezeigten Brückenschaltung liegen R<sub>1</sub> = {R1} Ω und R<sub>2</sub> = {R2} Ω in einem Zweig, R<sub>3</sub> = {R3} Ω und R<sub>4</sub> = {R4} Ω im anderen in Reihe; beide Zweige liegen parallel an einer Quelle mit ε = {E} V (Innenwiderstand vernachlässigbar). Der Schalter S verbindet die Mittelpunkte der beiden Zweige. Das Amperemeter liegt in der Hauptleitung, das Voltmeter an R<sub>2</sub>.")),
        },
        { // k5 merdiven devresi: S ikinci basamağı (R3 + R4) devreye katar
          vars: { E: { values: [12, 24] }, R1: { values: [2, 4] }, R2: { values: [6, 12] }, R3: { values: [2, 4] }, R4: { values: [4, 8] }, Rp: "R2 * (R3 + R4) / (R2 + R3 + R4)",
            I1: "E / (R1 + R2)", I2: "E / (R1 + R2 * (R3 + R4) / (R2 + R3 + R4))", V2: "E / (R1 + R2 * (R3 + R4) / (R2 + R3 + R4)) * (R2 * (R3 + R4) / (R2 + R3 + R4)) / (R3 + R4) * R4" },
          figure: (v, f) => anFig(f, v, 5),
          text: X((w) => w("Bir sahne ışığı modelinde merdiven biçimli devre kurulmuştur: R<sub>1</sub> = {R1} Ω ana kolda, R<sub>2</sub> = {R2} Ω birinci basamakta; R<sub>3</sub> = {R3} Ω ve R<sub>4</sub> = {R4} Ω'luk dirençler, S anahtarı kapanınca ikinci basamak olarak R<sub>2</sub>'ye paralel hâle gelir. Üretecin emk'sı ε = {E} V, iç direnci önemsizdir. Ampermetre ana kolda, voltmetre R<sub>4</sub>'ün uçlarındadır.",
            "A ladder-shaped circuit is built in a model of stage lighting: R<sub>1</sub> = {R1} Ω is in the main line and R<sub>2</sub> = {R2} Ω forms the first rung; resistors R<sub>3</sub> = {R3} Ω and R<sub>4</sub> = {R4} Ω become a second rung in parallel with R<sub>2</sub> when switch S is closed. The source has emf ε = {E} V and negligible internal resistance. The ammeter is in the main line and the voltmeter across R<sub>4</sub>.",
            "In einem Modell einer Bühnenbeleuchtung ist eine leiterförmige Schaltung aufgebaut: R<sub>1</sub> = {R1} Ω liegt in der Hauptleitung, R<sub>2</sub> = {R2} Ω bildet die erste Sprosse; die Widerstände R<sub>3</sub> = {R3} Ω und R<sub>4</sub> = {R4} Ω werden beim Schließen von S als zweite Sprosse parallel zu R<sub>2</sub>. Die Quelle hat ε = {E} V, ihr Innenwiderstand ist vernachlässigbar. Das Amperemeter liegt in der Hauptleitung, das Voltmeter an R<sub>4</sub>.")),
        },
      ],
    });
  }
})();
