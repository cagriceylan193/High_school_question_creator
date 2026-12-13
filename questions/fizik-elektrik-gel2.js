// FİZİK · Elektrik akımı ve devreler — çeşitlendirme şablonları (2. tur)
// Maarif 2026, 10. sınıf Elektrik: FİZ.10.3.3 Ohm yasası, FİZ.10.3.4 eşdeğer direnç, FİZ.10.3.5 üreteçlerin
// bağlanması, FİZ.10.3.6 elektrik akımının tehlikelerine karşı önlemler, FİZ.10.3.7 topraklama.
//   paralel koldaki ampermetreden üretecin gerilimine geri gitme (çok adımlı, zor, şekilli), iki iletkenin
//   akım–gerilim grafiğinden seri/paralel bağlamada ana akım (grafikli), seri ve paralel pil düzenekleri
//   yargıları (yanılgılı), üç devrede üreteçten çekilen akımların sıralaması (yanılgılı), mutfak hattında
//   sigorta ve topraklama (yazılı, zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "elektrik", grade: 10, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;

  // ---------- 1) Paralel koldaki ampermetreden üretecin gerilimi (çok adımlı, zor, şekilli) ----------
  // V₂₃ = I₃·R₃ ; I₂ = V₂₃/R₂ ; I = I₂ + I₃ ; V = I·R₁ + V₂₃
  add({
    id: "fiz10-elektrik-ampermetre-uretec-gerilimi", level: 3,
    vars: {
      R1: { values: [2, 3, 4, 5, 6, 8, 10] },
      R2: { values: [2, 3, 4, 6, 8, 12] },
      R3: { values: [2, 3, 4, 6, 8, 12] },
      I3: { values: [0.5, 1, 1.5, 2, 2.5, 3] },
      V23: "I3 * R3", I2: "V23 / R2", I: "I2 + I3",
      V: "I * R1 + V23",
      d1: "I3 * (R1 + R3)",            // R₂ kolunu unutmak (ana akımı I₃ sanmak)
      d2: "I3 * (R1 + R2 + R3)",       // tüm dirençleri seri sanmak
      d3: "V23",                       // yalnız paralel kısmın gerilimi
      d4: "I * (R1 + R2 + R3)",        // ana akımla dirençlerin toplamını çarpmak
      d5: "I * R1",
    },
    where: ["R2 != R3", exact("I2", 2), exact("V", 1), "V <= 60", ...distinct(["V", "d1", "d2", "d3", "d4"], 1)],
    answer: "V", decimals: 1, unit: "V",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Şekildeki devrede R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω ve R<sub>3</sub> = {R3} Ω'dur. R<sub>3</sub> direncinin bulunduğu kola bağlı ideal ampermetre {I3} A gösteriyor. Üretecin iç direnci önemsiz olduğuna göre üretecin gerilimi kaç V'tur?",
      "In the circuit shown, R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω and R<sub>3</sub> = {R3} Ω. The ideal ammeter in the branch containing R<sub>3</sub> reads {I3} A. The internal resistance of the source is negligible. What is the voltage of the source, in V?",
      "In der gezeigten Schaltung ist R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω und R<sub>3</sub> = {R3} Ω. Das ideale Amperemeter im Zweig mit R<sub>3</sub> zeigt {I3} A an. Der Innenwiderstand der Quelle ist vernachlässigbar. Wie groß ist die Spannung der Quelle in V?",
    ),
    figure: (v, f) => {
      const s = f.svg(400, 215);
      const xl = 40, xm = 200, xr = 300, yt = 40, yb = 175;
      s.add(
        f.line(xl, yt, 60, yt), f.resistor(60, yt, 170, yt, "R_1 = " + f.$("R1") + " Ω"), f.line(170, yt, xr, yt), f.dot(xm, yt, 3),
        f.line(xm, yt, xm, 65), f.resistor(xm, 65, xm, 150, "R_2 = " + f.$("R2") + " Ω"), f.line(xm, 150, xm, yb), f.dot(xm, yb, 3),
        f.line(xr, yt, xr, 58), f.ampermetre(xr, 72, { r: 13, cls: "b" }), f.line(xr, 85, xr, 95),
        f.resistor(xr, 95, xr, 160, "R_3 = " + f.$("R3") + " Ω"), f.line(xr, 160, xr, yb),
        f.line(xr, yb, xm, yb), f.line(xm, yb, 150, yb), f.battery(150, yb, 70, yb, ""), f.line(70, yb, xl, yb), f.line(xl, yb, xl, yt),
        f.text(110, yb + 24, "V = ?"),
      );
      return s;
    },
    // Kurgular: ölçü aletinin okumasından geriye giderek üretecin gerilimi; farklı bağlantı ve alet.
    scenarios: [
      {}, // 1: R3 kolundaki ampermetre (ana şablon)
      { // 2: paralel gruba bağlı voltmetre
        vars: { R1: { values: [2, 3, 4, 5, 6] }, R2: { values: [3, 4, 6, 12] }, R3: { values: [2, 4, 6, 12] }, Vp: { values: [4, 6, 8, 12] },
          I: "Vp / R2 + Vp / R3", V: "I * R1 + Vp", d1: "Vp * (R1 + R2) / R2", d2: "Vp + Vp * R1 / (R2 + R3)", d3: "Vp", d4: "I * (R1 + R2 + R3)" },
        where: ["R2 != R3", exact("I", 2), exact("V", 1), "V <= 80", ...distinct(["V", "d1", "d2", "d3", "d4"], 1)],
        answer: "V", decimals: 1, unit: "V",
        distractors: ["d1", "d2", "d3", "d4", "I * R1"],
        text: T(
          "Şekildeki devrede R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω ve R<sub>3</sub> = {R3} Ω'dur. Paralel bağlı R<sub>2</sub> ve R<sub>3</sub>'ün uçlarına bağlı ideal voltmetre {Vp} V gösteriyor. Üretecin iç direnci önemsiz olduğuna göre üretecin gerilimi kaç V'tur?",
          "In the circuit shown, R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω and R<sub>3</sub> = {R3} Ω. An ideal voltmeter across the parallel pair R<sub>2</sub>, R<sub>3</sub> reads {Vp} V. The internal resistance of the source is negligible. What is the voltage of the source, in V?",
          "In der gezeigten Schaltung ist R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω und R<sub>3</sub> = {R3} Ω. Ein ideales Voltmeter an der Parallelschaltung aus R<sub>2</sub> und R<sub>3</sub> zeigt {Vp} V an. Der Innenwiderstand der Quelle ist vernachlässigbar. Wie groß ist die Spannung der Quelle in V?"),
        figure: (v, f) => {
          const s = f.svg(420, 210);
          s.add(f.resistor(30, 40, 150, 40, "R_1 = " + f.$("R1") + " Ω"), f.line(150, 40, 290, 40), f.dot(190, 40), f.dot(290, 40));
          s.add(f.line(190, 40, 190, 60), f.resistor(190, 60, 190, 140, "R_2 = " + f.$("R2") + " Ω"), f.line(190, 140, 190, 170), f.line(290, 40, 290, 60), f.resistor(290, 60, 290, 140, "R_3 = " + f.$("R3") + " Ω"), f.line(290, 140, 290, 170));
          s.add(f.line(290, 170, 30, 170), f.dot(190, 170), f.dot(290, 170), f.line(30, 170, 30, 40), f.battery(150, 170, 70, 170, "V = ?"));
          s.add(f.line(290, 40, 390, 40), f.line(290, 170, 390, 170), f.line(390, 40, 390, 93), f.voltmetre(390, 105), f.line(390, 117, 390, 170), f.text(380, 135, f.$("Vp") + " V", { cls: "mut", a: "end" }));
          return s;
        },
        steps: {
          tr: ["Voltmetre paralel grubun gerilimini gösterir: V<sub>23</sub> = {Vp} V (R<sub>2</sub> ve R<sub>3</sub>'ün gerilimi aynıdır).", "Kol akımları: I₂ = {Vp} / {R2} = {=Vp/R2:2} A, I₃ = {Vp} / {R3} = {=Vp/R3:2} A; ana akım I = {I:2} A (R<sub>1</sub>'den geçer).", "V = I · R₁ + V<sub>23</sub> = {I:2} · {R1} + {Vp} = {V:1} V."],
          en: ["The voltmeter shows the voltage of the parallel group: V<sub>23</sub> = {Vp} V (R<sub>2</sub> and R<sub>3</sub> have the same voltage).", "Branch currents: I₂ = {Vp} / {R2} = {=Vp/R2:2} A, I₃ = {Vp} / {R3} = {=Vp/R3:2} A; main current I = {I:2} A (through R<sub>1</sub>).", "V = I · R₁ + V<sub>23</sub> = {I:2} · {R1} + {Vp} = {V:1} V."],
          de: ["Das Voltmeter zeigt die Spannung der Parallelgruppe: U<sub>23</sub> = {Vp} V (an R<sub>2</sub> und R<sub>3</sub> gleich).", "Zweigströme: I₂ = {Vp} / {R2} = {=Vp/R2:2} A, I₃ = {Vp} / {R3} = {=Vp/R3:2} A; Gesamtstrom I = {I:2} A (durch R<sub>1</sub>).", "U = I · R₁ + U<sub>23</sub> = {I:2} · {R1} + {Vp} = {V:1} V."],
        },
      },
      { // 3: (R1 ∥ R2) seri R3, ana koldaki ampermetre
        vars: { R1: { values: [3, 4, 6, 12] }, R2: { values: [4, 6, 12] }, R3: { values: [1, 2, 3, 5] }, I: { values: [0.5, 1, 1.5, 2, 3] },
          Rp: "R1 * R2 / (R1 + R2)", V: "I * (Rp + R3)", d1: "I * (R1 + R2 + R3)", d2: "I * R3", d3: "I * Rp", d4: "I * (R1 + R3)" },
        where: ["R1 != R2", exact("Rp", 2), exact("V", 1), ...distinct(["V", "d1", "d2", "d3", "d4"], 1)],
        answer: "V", decimals: 1, unit: "V",
        distractors: ["d1", "d2", "d3", "d4", "I * (R2 + R3)"],
        text: T(
          "Şekildeki devrede paralel bağlı R<sub>1</sub> = {R1} Ω ve R<sub>2</sub> = {R2} Ω'luk dirençler, R<sub>3</sub> = {R3} Ω'luk dirence seri bağlıdır. Ana kola bağlı ideal ampermetre {I} A gösterdiğine göre iç direnci önemsiz üretecin gerilimi kaç V'tur?",
          "In the circuit shown, R<sub>1</sub> = {R1} Ω and R<sub>2</sub> = {R2} Ω are in parallel, and this pair is in series with R<sub>3</sub> = {R3} Ω. An ideal ammeter in the main line reads {I} A. What is the voltage of the source (negligible internal resistance), in V?",
          "In der gezeigten Schaltung sind R<sub>1</sub> = {R1} Ω und R<sub>2</sub> = {R2} Ω parallel geschaltet und liegen in Reihe mit R<sub>3</sub> = {R3} Ω. Ein ideales Amperemeter in der Hauptleitung zeigt {I} A. Wie groß ist die Spannung der Quelle (Innenwiderstand vernachlässigbar) in V?"),
        figure: (v, f) => {
          const s = f.svg(360, 210);
          s.add(f.resistor(60, 40, 180, 40, "R_1 = " + f.$("R1") + " Ω"), f.resistor(60, 110, 180, 110, "R_2 = " + f.$("R2") + " Ω"), f.line(60, 40, 60, 110), f.line(180, 40, 180, 110), f.dot(60, 75), f.dot(180, 75));
          s.add(f.line(180, 75, 210, 75), f.resistor(210, 75, 320, 75, "R_3 = " + f.$("R3") + " Ω"), f.line(320, 75, 320, 170), f.line(60, 75, 30, 75), f.line(30, 75, 30, 170));
          s.add(f.line(30, 170, 90, 170), f.ampermetre(102, 170), f.text(102, 194, f.$("I") + " A", { cls: "mut" }), f.line(114, 170, 160, 170), f.battery(160, 170, 320, 170, "V = ?"));
          return s;
        },
        steps: {
          tr: ["R<sub>1</sub> ∥ R<sub>2</sub>: R<sub>p</sub> = {R1} · {R2} / ({R1} + {R2}) = {Rp:2} Ω.", "R<sub>3</sub> bu gruba seri: R<sub>eş</sub> = {Rp:2} + {R3} = {=Rp+R3:2} Ω.", "Ampermetre ana akımı gösterir: V = I · R<sub>eş</sub> = {I} · {=Rp+R3:2} = {V:1} V."],
          en: ["R<sub>1</sub> ∥ R<sub>2</sub>: R<sub>p</sub> = {R1} · {R2} / ({R1} + {R2}) = {Rp:2} Ω.", "R<sub>3</sub> is in series with the group: R<sub>eq</sub> = {Rp:2} + {R3} = {=Rp+R3:2} Ω.", "The ammeter shows the main current: V = I · R<sub>eq</sub> = {I} · {=Rp+R3:2} = {V:1} V."],
          de: ["R<sub>1</sub> ∥ R<sub>2</sub>: R<sub>p</sub> = {R1} · {R2} / ({R1} + {R2}) = {Rp:2} Ω.", "R<sub>3</sub> liegt in Reihe: R<sub>ges</sub> = {Rp:2} + {R3} = {=Rp+R3:2} Ω.", "Das Amperemeter zeigt den Gesamtstrom: U = I · R<sub>ges</sub> = {I} · {=Rp+R3:2} = {V:1} V."],
        },
      },
      { // 4: R1 seri [R2 ∥ (R3 + R4)], ampermetre R3–R4 kolunda
        vars: { R1: { values: [1, 2, 3, 4] }, R2: { values: [2, 3, 4, 6, 12] }, R3: { values: [1, 2, 3] }, R4: { values: [1, 3, 5] }, Ia: { values: [0.5, 1, 1.5, 2] },
          Vp: "Ia * (R3 + R4)", I: "Ia + Vp / R2", V: "I * R1 + Vp", d1: "Ia * (R1 + R3 + R4)", d2: "Vp", d3: "I * (R1 + R2)", d4: "Ia * (R1 + R2 + R3 + R4)" },
        where: [exact("I", 2), exact("V", 1), "V <= 80", ...distinct(["V", "d1", "d2", "d3", "d4"], 1)],
        answer: "V", decimals: 1, unit: "V",
        distractors: ["d1", "d2", "d3", "d4", "I * R1"],
        text: T(
          "Şekildeki devrede R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω, R<sub>3</sub> = {R3} Ω ve R<sub>4</sub> = {R4} Ω'dur. Seri bağlı R<sub>3</sub> ile R<sub>4</sub>'ün bulunduğu kola bağlı ideal ampermetre {Ia} A gösteriyor. İç direnci önemsiz üretecin gerilimi kaç V'tur?",
          "In the circuit shown, R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω, R<sub>3</sub> = {R3} Ω and R<sub>4</sub> = {R4} Ω. The ideal ammeter in the branch with R<sub>3</sub> and R<sub>4</sub> in series reads {Ia} A. What is the voltage of the source (negligible internal resistance), in V?",
          "In der gezeigten Schaltung ist R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω, R<sub>3</sub> = {R3} Ω und R<sub>4</sub> = {R4} Ω. Das ideale Amperemeter im Zweig mit R<sub>3</sub> und R<sub>4</sub> in Reihe zeigt {Ia} A. Wie groß ist die Spannung der Quelle (Innenwiderstand vernachlässigbar) in V?"),
        figure: (v, f) => {
          const s = f.svg(380, 230);
          s.add(f.resistor(30, 40, 140, 40, "R_1 = " + f.$("R1") + " Ω"), f.line(140, 40, 330, 40), f.dot(180, 40), f.line(180, 40, 180, 60), f.resistor(180, 60, 180, 170, "R_2 = " + f.$("R2") + " Ω"), f.line(180, 170, 180, 190), f.dot(180, 190));
          s.add(f.line(330, 40, 330, 50), f.ampermetre(330, 62), f.line(330, 74, 330, 85), f.resistor(330, 85, 330, 130, ""), f.resistor(330, 135, 330, 180, ""), f.line(330, 130, 330, 135), f.line(330, 180, 330, 190));
          s.add(f.text(318, 107, "R_3", { a: "end" }), f.text(318, 157, "R_4", { a: "end" }), f.text(345, 30, f.$("Ia") + " A", { cls: "mut", a: "start" }));
          s.add(f.line(330, 190, 30, 190), f.line(30, 190, 30, 40), f.battery(130, 190, 60, 190, "V = ?"));
          return s;
        },
        steps: {
          tr: ["Ampermetrenin kolu: R₃ + R₄ = {=R3+R4} Ω seri; kolun gerilimi V<sub>p</sub> = {Ia} · {=R3+R4} = {Vp:1} V.", "R<sub>2</sub> bu kola paraleldir, onun da gerilimi {Vp:1} V: I₂ = {Vp:1} / {R2} = {=Vp/R2:2} A.", "Ana akım: I = {Ia} + {=Vp/R2:2} = {I:2} A (R<sub>1</sub>'den geçer).", "V = I · R₁ + V<sub>p</sub> = {I:2} · {R1} + {Vp:1} = {V:1} V."],
          en: ["Ammeter branch: R₃ + R₄ = {=R3+R4} Ω in series; branch voltage V<sub>p</sub> = {Ia} · {=R3+R4} = {Vp:1} V.", "R<sub>2</sub> is in parallel with this branch, so it also has {Vp:1} V: I₂ = {Vp:1} / {R2} = {=Vp/R2:2} A.", "Main current: I = {Ia} + {=Vp/R2:2} = {I:2} A (through R<sub>1</sub>).", "V = I · R₁ + V<sub>p</sub> = {I:2} · {R1} + {Vp:1} = {V:1} V."],
          de: ["Zweig des Amperemeters: R₃ + R₄ = {=R3+R4} Ω in Reihe; Zweigspannung U<sub>p</sub> = {Ia} · {=R3+R4} = {Vp:1} V.", "R<sub>2</sub> liegt parallel dazu, hat also auch {Vp:1} V: I₂ = {Vp:1} / {R2} = {=Vp/R2:2} A.", "Gesamtstrom: I = {Ia} + {=Vp/R2:2} = {I:2} A (durch R<sub>1</sub>).", "U = I · R₁ + U<sub>p</sub> = {I:2} · {R1} + {Vp:1} = {V:1} V."],
        },
      },
      { // 5: otomobil: kablo direnci, iki far ve radyo paralel; radyonun ampermetresi
        vars: { rk: { values: [0.1, 0.2, 0.25] }, RF: { values: [2, 3, 4] }, Rr: { values: [6, 8, 12] }, Ir: { values: [1, 1.5, 2] },
          Vp: "Ir * Rr", I: "Ir + 2 * Vp / RF", V: "Vp + I * rk", d1: "Vp", d2: "Vp + 2 * I * rk", d3: "Vp + Ir * rk", d4: "I * (rk + Rr)" },
        where: [exact("I", 2), exact("V", 2), ...distinct(["V", "d1", "d2", "d3", "d4"], 2)],
        answer: "V", decimals: 2, unit: "V",
        distractors: ["d1", "d2", "d3", "d4", "Vp + I * rk / 2"],
        text: T(
          "Bir otomobilde dirençleri {RF} Ω olan iki far ve direnci {Rr} Ω olan radyo birbirine paralel bağlıdır; bu grup aküye toplam direnci {rk} Ω olan kablolarla bağlanmıştır. Radyonun koluna bağlı ideal ampermetre {Ir} A gösteriyor. Akünün iç direnci önemsiz olduğuna göre akünün gerilimi kaç V'tur?",
          "In a car, two headlights of {RF} Ω each and a radio of {Rr} Ω are connected in parallel; this group is connected to the battery through cables with a total resistance of {rk} Ω. The ideal ammeter in the radio's branch reads {Ir} A. The battery's internal resistance is negligible. What is the battery voltage, in V?",
          "In einem Auto sind zwei Scheinwerfer mit je {RF} Ω und ein Radio mit {Rr} Ω parallel geschaltet; diese Gruppe ist über Kabel mit insgesamt {rk} Ω an die Batterie angeschlossen. Das ideale Amperemeter im Zweig des Radios zeigt {Ir} A. Der Innenwiderstand der Batterie ist vernachlässigbar. Wie groß ist die Batteriespannung in V?"),
        figure: (v, f) => {
          const s = f.svg(400, 210);
          const lamp = (x, y, n) => f.ampul(x, y, 12) + f.text(x + 18, y, n, { a: "start", cls: "mut" });
          s.add(f.box(20, 80, 50, 40, f.t({ tr: "akü", en: "battery", de: "Batterie" })), f.line(45, 80, 45, 40), f.resistor(45, 40, 160, 40, f.t({ tr: "kablo", en: "cable", de: "Kabel" }) + " " + f.$("rk") + " Ω"), f.line(160, 40, 330, 40), f.line(45, 120, 45, 180), f.line(45, 180, 330, 180));
          [[180, f.t({ tr: "far", en: "lamp", de: "Lampe" })], [250, f.t({ tr: "far", en: "lamp", de: "Lampe" })]].forEach(([x, n]) => s.add(f.dot(x, 40), f.dot(x, 180), f.line(x, 40, x, 98), lamp(x, 110, n), f.line(x, 122, x, 180)));
          s.add(f.line(330, 40, 330, 62), f.ampermetre(330, 74), f.line(330, 86, 330, 110), f.box(312, 110, 36, 30, ""), f.text(352, 125, f.t({ tr: "radyo", en: "radio", de: "Radio" }), { cls: "mut", a: "start" }), f.line(330, 140, 330, 180));
          return s;
        },
        steps: {
          tr: ["Radyonun gerilimi: V<sub>p</sub> = {Ir} · {Rr} = {Vp} V. Paralel bağlı farların da gerilimi {Vp} V'tur.", "Bir farın akımı {Vp} / {RF} = {=Vp/RF:2} A; ana akım I = {Ir} + 2 · {=Vp/RF:2} = {I:2} A.", "Kablolarda kaybolan gerilim: I · r = {I:2} · {rk} = {=I*rk:2} V.", "Akü gerilimi: V = {Vp} + {=I*rk:2} = {V:2} V."],
          en: ["Radio voltage: V<sub>p</sub> = {Ir} · {Rr} = {Vp} V. The headlights in parallel also have {Vp} V.", "Current in one headlight {Vp} / {RF} = {=Vp/RF:2} A; main current I = {Ir} + 2 · {=Vp/RF:2} = {I:2} A.", "Voltage lost in the cables: I · r = {I:2} · {rk} = {=I*rk:2} V.", "Battery voltage: V = {Vp} + {=I*rk:2} = {V:2} V."],
          de: ["Spannung am Radio: U<sub>p</sub> = {Ir} · {Rr} = {Vp} V. Die parallelen Scheinwerfer haben ebenfalls {Vp} V.", "Strom in einem Scheinwerfer {Vp} / {RF} = {=Vp/RF:2} A; Gesamtstrom I = {Ir} + 2 · {=Vp/RF:2} = {I:2} A.", "Spannungsverlust in den Kabeln: I · r = {I:2} · {rk} = {=I*rk:2} V.", "Batteriespannung: U = {Vp} + {=I*rk:2} = {V:2} V."],
        },
      },
    ],
  });

  // iv-grafik: etiketler dikey kesikli/yatay kılavuz çizgilerin dışında (v2); mini devre (k2/k4)
  const ivEtiket = (f, g, X, Y, v, k, v2) => v2
    ? [f.text(g.x + g.w + 8, Y(v.IY * k), "Y", { cls: "b", a: "start" }), f.text(g.x + g.w + 8, Y(v.IX * k), "X", { cls: "b", a: "start" })]
    : [f.text(X(v.V0 * k) + 10, Y(v.IY * k), "Y", { cls: "b", a: "start" }), f.text(X(v.V0 * k) + 10, Y(v.IX * k), "X", { cls: "b", a: "start" })];
  function ivMini(f, v, mod) { // mod: "seri-U" | "ana-akim"; y0 = 236'dan aşağı
    const s = [], par = !!v.p && mod === "ana-akim";
    if (!par) {
      s.push(f.line(50, 258, 80, 258), f.resistor(80, 258, 150, 258, "X"), f.line(150, 258, 190, 258), f.resistor(190, 258, 260, 258, "Y"), f.line(260, 258, 290, 258),
        f.line(290, 258, 290, 312));
      if (mod === "seri-U") s.push(f.line(50, 258, 50, 312), f.text(v.q ? 225 : 115, 284, v.q ? "U_Y = ?" : "U_X = ?", { cls: "b" }));
      else s.push(f.line(50, 258, 50, 273), f.ampermetre(50, 285), f.line(50, 297, 50, 312), f.text(72, 285, "I", { a: "start" }));
    } else {
      s.push(f.line(50, 246, 80, 246), f.resistor(80, 246, 250, 246, "X"), f.line(250, 246, 290, 246), f.line(80, 246, 80, 284), f.line(80, 284, 110, 284), f.resistor(110, 284, 220, 284, "Y"), f.line(220, 284, 250, 284), f.line(250, 284, 250, 246),
        f.dot(80, 246, 2.5), f.dot(250, 246, 2.5), f.line(50, 246, 50, 268), f.ampermetre(50, 280, { r: 12 }), f.line(50, 292, 50, 312), f.line(290, 246, 290, 312), f.text(72, 280, "I", { a: "start" }));
    }
    s.push(f.battery(50, 312, 290, 312, mod === "seri-U" ? f.$("Vb") + " V" : "V = ?"));
    return s;
  }
  // ---------- 2) Akım–gerilim grafiği: iki iletken seri ya da paralel bağlanınca ana akım (grafikli) ----------
  // R = V/I (grafiğin eğiminin tersi) ; seri: I = V/(R_X + R_Y) ; paralel: I = V/R_X + V/R_Y
  add({
    id: "fiz10-elektrik-iv-grafik-seri-paralel", level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      V0: { values: [6, 12] },
      IX: { values: [0.5, 1, 1.5, 2, 3, 4] },
      IY: { values: [0.5, 1, 1.5, 2, 3, 4] },
      Vb: { values: [6, 9, 12, 18, 24, 36] },
      p: { values: [0, 1] },                      // 1: paralel
      RX: "V0 / IX", RY: "V0 / IY",
      Is: "Vb / (RX + RY)", Ip: "Vb / RX + Vb / RY",
      I: "if(p, Ip, Is)",
      d1: "if(p, Is, Ip)",                        // seri ile paraleli karıştırmak
      d2: "IX + IY",                              // grafikteki akımları doğrudan toplamak
      d3: "Vb / RX",                              // yalnız X'i hesaba katmak
      d4: "Vb / RY",                              // yalnız Y'yi hesaba katmak
    },
    where: ["IX < IY", exact("RX", 2), exact("RY", 2), exact("I", 2), "Vb != V0", "I <= 20", ...distinct(["I", "d1", "d2", "d3", "d4"], 2)],
    answer: "I", decimals: 2, unit: "A",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "X ve Y iletkenlerinin uçları arasındaki potansiyel farkına bağlı olarak üzerlerinden geçen akımın değişimi grafikteki gibidir. İletkenler birbirine {if:p|paralel|seri} bağlanıp gerilimi {Vb} V olan, iç direnci önemsiz bir üretece bağlanıyor. Üreteçten çekilen akım kaç A olur? (İletkenlerin dirençleri sabittir.)",
      "The graph shows how the current through conductors X and Y depends on the potential difference across them. The conductors are connected in {if:p|parallel|series} to a source of {Vb} V with negligible internal resistance. What current, in A, is drawn from the source? (The resistances are constant.)",
      "Das Diagramm zeigt, wie der Strom durch die Leiter X und Y von der anliegenden Spannung abhängt. Die Leiter werden {if:p|parallel|in Reihe} an eine Quelle mit {Vb} V und vernachlässigbarem Innenwiderstand angeschlossen. Welcher Strom in A fließt aus der Quelle? (Die Widerstände sind konstant.)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 230);
      const g = { x: 60, y: 30, w: 210, h: 160, xmax: v.V0 * 1.35, ymin: 0, ymax: v.IY * 1.3 };
      const X = (t) => g.x + (t / g.xmax) * g.w, Y = (i) => g.y + g.h - (i / g.ymax) * g.h;
      const k = 1.2;
      s.add(
        f.graph({ ...g, xticks: [v.V0], yticks: [v.IX, v.IY], fx: (x) => f.n(x), fy: (y) => f.n(y),
          xLabel: "V (V)", yLabel: "I (A)", pts: [[0, 0], [v.V0 * k, v.IY * k]] }),
        f.polyline([[X(0), Y(0)], [X(v.V0 * k), Y(v.IX * k)]], "plot"),
        ...ivEtiket(f, g, X, Y, v, k, !!f.dimHalo),
      );
      return s;
    },
    // Kurgular: akım–gerilim verisinden direnç; seri/paralel bağlamada farklı istenen büyüklük ve veri biçimi.
    scenarios: [
      {}, // 1: grafik, ana akım (ana şablon)
      { // 2: grafik, seri bağlamada bir iletkenin gerilimi
        vars: { V0: { values: [6, 12] }, IX: { values: [0.5, 1, 1.5, 2, 3] }, IY: { values: [1, 1.5, 2, 3, 4] }, Vb: { values: [6, 9, 12, 18, 24] }, q: { values: [0, 1] },
          RX: "V0 / IX", RY: "V0 / IY", U: "if(q, Vb * RY / (RX + RY), Vb * RX / (RX + RY))", d1: "if(q, Vb * RX / (RX + RY), Vb * RY / (RX + RY))", d2: "Vb / 2", d3: "Vb", d4: "V0" },
        where: ["IX < IY", exact("RX", 2), exact("RY", 2), exact("U", 2), "Vb != V0", ...distinct(["U", "d1", "d2", "d3", "d4"], 2)],
        answer: "U", decimals: 2, unit: "V",
        distractors: ["d1", "d2", "d3", "d4", "Vb * IX / (IX + IY)"],
        text: T(
          "X ve Y iletkenlerinin akım–gerilim grafiği şekildeki gibidir. İletkenler birbirine seri bağlanıp gerilimi {Vb} V olan, iç direnci önemsiz bir üretece bağlanıyor. {if:q|Y|X} iletkeninin uçları arasındaki gerilim kaç V olur? (Dirençler sabittir.)",
          "The current–voltage graph of conductors X and Y is shown. The conductors are connected in series to a {Vb} V source with negligible internal resistance. What is the voltage across conductor {if:q|Y|X}, in V? (The resistances are constant.)",
          "Das Strom-Spannungs-Diagramm der Leiter X und Y ist abgebildet. Die Leiter werden in Reihe an eine Quelle mit {Vb} V und vernachlässigbarem Innenwiderstand angeschlossen. Welche Spannung in V liegt am Leiter {if:q|Y|X}? (Die Widerstände sind konstant.)"),
        figure: (v, f) => {
          const s = f.svg(340, 350);
          const g = { x: 60, y: 30, w: 210, h: 160, xmax: v.V0 * 1.35, ymin: 0, ymax: v.IY * 1.3 };
          const X = (t) => g.x + (t / g.xmax) * g.w, Y = (i) => g.y + g.h - (i / g.ymax) * g.h, k = 1.2;
          s.add(f.graph({ ...g, xticks: [v.V0], yticks: [v.IX, v.IY], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "V (V)", yLabel: "I (A)", pts: [[0, 0], [v.V0 * k, v.IY * k]] }),
            f.polyline([[X(0), Y(0)], [X(v.V0 * k), Y(v.IX * k)]], "plot"), ...ivEtiket(f, g, X, Y, v, k, true), ...ivMini(f, v, "seri-U"));
          return s;
        },
        steps: {
          tr: ["Grafikten R = V / I: R<sub>X</sub> = {V0} / {IX} = {RX} Ω, R<sub>Y</sub> = {V0} / {IY} = {RY} Ω.", "Seride akım ortaktır: I = {Vb} / ({RX} + {RY}) = {=Vb/(RX+RY):3} A.", "{if:q|V<sub>Y</sub> = I · R<sub>Y</sub>|V<sub>X</sub> = I · R<sub>X</sub>} = {U:2} V. Seride gerilim dirençle orantılı paylaşılır; direnci büyük olan (grafikte eğimi küçük olan) daha çok gerilim alır."],
          en: ["From the graph R = V / I: R<sub>X</sub> = {V0} / {IX} = {RX} Ω, R<sub>Y</sub> = {V0} / {IY} = {RY} Ω.", "In series the current is shared: I = {Vb} / ({RX} + {RY}) = {=Vb/(RX+RY):3} A.", "{if:q|V<sub>Y</sub> = I · R<sub>Y</sub>|V<sub>X</sub> = I · R<sub>X</sub>} = {U:2} V. In series the voltage divides in proportion to resistance; the larger resistance (smaller slope) gets more."],
          de: ["Aus dem Diagramm R = U / I: R<sub>X</sub> = {V0} / {IX} = {RX} Ω, R<sub>Y</sub> = {V0} / {IY} = {RY} Ω.", "In Reihe ist der Strom gleich: I = {Vb} / ({RX} + {RY}) = {=Vb/(RX+RY):3} A.", "{if:q|U<sub>Y</sub> = I · R<sub>Y</sub>|U<sub>X</sub> = I · R<sub>X</sub>} = {U:2} V. In Reihe teilt sich die Spannung im Verhältnis der Widerstände; der größere (kleinere Steigung) erhält mehr."],
        },
      },
      { // 3: ölçüm tablosu, toplam güç
        vars: { VX: { values: [2, 4, 6] }, IX: { values: [0.5, 1, 2] }, VY: { values: [3, 6, 9] }, IY: { values: [1, 1.5, 3] }, Vb: { values: [6, 12, 18] }, p: { values: [0, 1] },
          RX: "VX / IX", RY: "VY / IY", P: "if(p, Vb * Vb / RX + Vb * Vb / RY, Vb * Vb / (RX + RY))", d1: "if(p, Vb * Vb / (RX + RY), Vb * Vb / RX + Vb * Vb / RY)", d2: "Vb * (IX + IY)", d3: "Vb * Vb / RX", d4: "VX * IX + VY * IY" },
        where: ["RX != RY", exact("P", 1), ...distinct(["P", "d1", "d2", "d3", "d4"], 1)],
        answer: "P", decimals: 1, unit: "W",
        distractors: ["d1", "d2", "d3", "d4", "P / 2"],
        text: T(
          "X ve Y dirençleri için yapılan ölçümler tabloda verilmiştir. Dirençler birbirine {if:p|paralel|seri} bağlanıp {Vb} V'luk, iç direnci önemsiz bir üretece bağlanırsa devrede harcanan toplam güç kaç W olur? (Dirençler sabittir.)",
          "The table shows measurements made on resistors X and Y. If the resistors are connected in {if:p|parallel|series} to a {Vb} V source with negligible internal resistance, what total power in W is used in the circuit? (The resistances are constant.)",
          "Die Tabelle zeigt Messungen an den Widerständen X und Y. Wie groß ist die im Kreis umgesetzte Gesamtleistung in W, wenn sie {if:p|parallel|in Reihe} an eine Quelle mit {Vb} V (Innenwiderstand vernachlässigbar) angeschlossen werden? (Die Widerstände sind konstant.)"),
        figure: (v, f) => {
          const s = f.svg(320, 118);
          s.add(f.table(10, 8, [80, 110, 100], 32, [["", f.t({ tr: "Gerilim (V)", en: "Voltage (V)", de: "Spannung (V)" }), f.t({ tr: "Akım (A)", en: "Current (A)", de: "Strom (A)" })], ["X", f.n(v.VX), f.n(v.IX)], ["Y", f.n(v.VY), f.n(v.IY)]]));
          return s;
        },
        steps: {
          tr: ["Ölçümlerden R = V / I: R<sub>X</sub> = {VX} / {IX} = {RX:2} Ω, R<sub>Y</sub> = {VY} / {IY} = {RY:2} Ω.", "{if:p|Paralelde her direncin gerilimi {Vb} V: P = {Vb}² / {RX:2} + {Vb}² / {RY:2}|Seride R<sub>eş</sub> = {=RX+RY:2} Ω: P = {Vb}² / {=RX+RY:2}} = {P:1} W.", "Dikkat: Tablodaki güçler ({=VX*IX:1} W ve {=VY*IY:1} W) ölçüm gerilimlerine aittir; yeni devrede gerilimler farklıdır."],
          en: ["From the measurements R = V / I: R<sub>X</sub> = {VX} / {IX} = {RX:2} Ω, R<sub>Y</sub> = {VY} / {IY} = {RY:2} Ω.", "{if:p|In parallel each resistor has {Vb} V: P = {Vb}² / {RX:2} + {Vb}² / {RY:2}|In series R<sub>eq</sub> = {=RX+RY:2} Ω: P = {Vb}² / {=RX+RY:2}} = {P:1} W.", "Careful: the powers in the table ({=VX*IX:1} W and {=VY*IY:1} W) belong to the test voltages; in the new circuit the voltages differ."],
          de: ["Aus den Messungen R = U / I: R<sub>X</sub> = {VX} / {IX} = {RX:2} Ω, R<sub>Y</sub> = {VY} / {IY} = {RY:2} Ω.", "{if:p|Parallel liegt an jedem Widerstand {Vb} V: P = {Vb}² / {RX:2} + {Vb}² / {RY:2}|In Reihe R<sub>ges</sub> = {=RX+RY:2} Ω: P = {Vb}² / {=RX+RY:2}} = {P:1} W.", "Achtung: Die Leistungen aus der Tabelle ({=VX*IX:1} W und {=VY*IY:1} W) gehören zu den Messspannungen; im neuen Kreis sind die Spannungen anders."],
        },
      },
      { // 4: grafik, ana ampermetre okumasından üretecin gerilimi
        vars: { V0: { values: [6, 12] }, IX: { values: [0.5, 1, 1.5, 2] }, IY: { values: [1, 2, 3, 4] }, Im: { values: [0.5, 1, 1.5, 2, 3, 4] }, p: { values: [0, 1] },
          RX: "V0 / IX", RY: "V0 / IY", V: "if(p, Im / (1 / RX + 1 / RY), Im * (RX + RY))", d1: "if(p, Im * (RX + RY), Im / (1 / RX + 1 / RY))", d2: "Im * RX", d3: "Im * RY", d4: "V0" },
        where: ["IX < IY", exact("RX", 2), exact("RY", 2), exact("V", 2), "V <= 80", ...distinct(["V", "d1", "d2", "d3", "d4"], 2)],
        answer: "V", decimals: 2, unit: "V",
        distractors: ["d1", "d2", "d3", "d4", "2 * V"],
        text: T(
          "X ve Y iletkenlerinin akım–gerilim grafiği şekildeki gibidir. İletkenler birbirine {if:p|paralel|seri} bağlanıp iç direnci önemsiz bir üretece bağlandığında ana koldaki ideal ampermetre {Im} A gösteriyor. Üretecin gerilimi kaç V'tur? (Dirençler sabittir.)",
          "The current–voltage graph of conductors X and Y is shown. When they are connected in {if:p|parallel|series} to a source with negligible internal resistance, an ideal ammeter in the main line reads {Im} A. What is the source voltage, in V? (The resistances are constant.)",
          "Das Strom-Spannungs-Diagramm der Leiter X und Y ist abgebildet. Werden sie {if:p|parallel|in Reihe} an eine Quelle mit vernachlässigbarem Innenwiderstand angeschlossen, zeigt ein ideales Amperemeter in der Hauptleitung {Im} A. Wie groß ist die Quellenspannung in V? (Die Widerstände sind konstant.)"),
        figure: (v, f) => {
          const s = f.svg(340, 350);
          const g = { x: 60, y: 30, w: 210, h: 160, xmax: v.V0 * 1.35, ymin: 0, ymax: v.IY * 1.3 };
          const X = (t) => g.x + (t / g.xmax) * g.w, Y = (i) => g.y + g.h - (i / g.ymax) * g.h, k = 1.2;
          s.add(f.graph({ ...g, xticks: [v.V0], yticks: [v.IX, v.IY], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "V (V)", yLabel: "I (A)", pts: [[0, 0], [v.V0 * k, v.IY * k]] }),
            f.polyline([[X(0), Y(0)], [X(v.V0 * k), Y(v.IX * k)]], "plot"), ...ivEtiket(f, g, X, Y, v, k, true), ...ivMini(f, v, "ana-akim"));
          return s;
        },
        steps: {
          tr: ["Grafikten R<sub>X</sub> = {V0} / {IX} = {RX} Ω, R<sub>Y</sub> = {V0} / {IY} = {RY} Ω.", "{if:p|Paralel: R<sub>eş</sub> = {RX} · {RY} / ({RX} + {RY}) = {=RX*RY/(RX+RY):2} Ω|Seri: R<sub>eş</sub> = {RX} + {RY} = {=RX+RY} Ω}.", "V = I · R<sub>eş</sub> = {Im} · {=if(p, RX*RY/(RX+RY), RX+RY):2} = {V:2} V."],
          en: ["From the graph R<sub>X</sub> = {V0} / {IX} = {RX} Ω, R<sub>Y</sub> = {V0} / {IY} = {RY} Ω.", "{if:p|Parallel: R<sub>eq</sub> = {RX} · {RY} / ({RX} + {RY}) = {=RX*RY/(RX+RY):2} Ω|Series: R<sub>eq</sub> = {RX} + {RY} = {=RX+RY} Ω}.", "V = I · R<sub>eq</sub> = {Im} · {=if(p, RX*RY/(RX+RY), RX+RY):2} = {V:2} V."],
          de: ["Aus dem Diagramm R<sub>X</sub> = {V0} / {IX} = {RX} Ω, R<sub>Y</sub> = {V0} / {IY} = {RY} Ω.", "{if:p|Parallel: R<sub>ges</sub> = {RX} · {RY} / ({RX} + {RY}) = {=RX*RY/(RX+RY):2} Ω|Reihe: R<sub>ges</sub> = {RX} + {RY} = {=RX+RY} Ω}.", "U = I · R<sub>ges</sub> = {Im} · {=if(p, RX*RY/(RX+RY), RX+RY):2} = {V:2} V."],
        },
      },
      { // 5: grafikte yalnız X; seri bağlı bilinmeyen Y
        vars: { V0: { values: [4, 6, 12] }, IX: { values: [0.5, 1, 2, 3] }, Vb: { values: [12, 18, 24] }, Ib: { values: [0.5, 1, 1.5, 2] },
          RX: "V0 / IX", RY: "Vb / Ib - RX", d1: "Vb / Ib", d2: "RX", d3: "Vb / Ib + RX", d4: "(Vb - V0) / Ib" },
        where: ["RY > 0", exact("RX", 2), exact("RY", 2), "RY != RX", ...distinct(["RY", "d1", "d2", "d3", "d4"], 2)],
        answer: "RY", decimals: 2, unit: "Ω",
        distractors: ["d1", "d2", "d3", "d4", "RY / 2"],
        text: T(
          "X iletkeninin akım–gerilim grafiği şekildeki gibidir. X, direnci bilinmeyen Y iletkeniyle seri bağlanıp {Vb} V'luk, iç direnci önemsiz bir üretece bağlandığında devreden {Ib} A akım geçiyor. Y'nin direnci kaç Ω'dur? (Dirençler sabittir.)",
          "The current–voltage graph of conductor X is shown. X is connected in series with an unknown conductor Y to a {Vb} V source with negligible internal resistance, and {Ib} A flows. What is the resistance of Y, in Ω? (The resistances are constant.)",
          "Das Strom-Spannungs-Diagramm des Leiters X ist abgebildet. X wird mit einem unbekannten Leiter Y in Reihe an eine Quelle mit {Vb} V (Innenwiderstand vernachlässigbar) angeschlossen; es fließen {Ib} A. Wie groß ist der Widerstand von Y in Ω? (Die Widerstände sind konstant.)"),
        figure: (v, f) => {
          const s = f.svg(320, 230);
          s.add(f.graph({ x: 60, y: 30, w: 200, h: 160, xmax: v.V0 * 1.4, ymin: 0, ymax: v.IX * 1.4, xticks: [v.V0], yticks: [v.IX], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "V (V)", yLabel: "I (A)", pts: [[0, 0], [v.V0 * 1.25, v.IX * 1.25]] }), f.text(v.V0 * 1.25 / (v.V0 * 1.4) * 200 + 72, 190 - 160 / 1.4 * 1.25, "X", { cls: "b", a: "start" }));
          return s;
        },
        steps: {
          tr: ["Grafikten R<sub>X</sub> = {V0} / {IX} = {RX} Ω.", "Devrenin eşdeğer direnci: R<sub>eş</sub> = V / I = {Vb} / {Ib} = {=Vb/Ib:2} Ω.", "Seride dirençler toplanır: R<sub>Y</sub> = {=Vb/Ib:2} − {RX} = {RY:2} Ω."],
          en: ["From the graph R<sub>X</sub> = {V0} / {IX} = {RX} Ω.", "Equivalent resistance: R<sub>eq</sub> = V / I = {Vb} / {Ib} = {=Vb/Ib:2} Ω.", "In series the resistances add: R<sub>Y</sub> = {=Vb/Ib:2} − {RX} = {RY:2} Ω."],
          de: ["Aus dem Diagramm R<sub>X</sub> = {V0} / {IX} = {RX} Ω.", "Ersatzwiderstand: R<sub>ges</sub> = U / I = {Vb} / {Ib} = {=Vb/Ib:2} Ω.", "In Reihe addieren sich die Widerstände: R<sub>Y</sub> = {=Vb/Ib:2} − {RX} = {RY:2} Ω."],
        },
      },
    ],
  });

  // ---------- 3) Seri ve paralel bağlı pil düzenekleri: yargılar (yanılgılı) ----------
  // n özdeş pil, iç direnç önemsiz: seri → V = n·ε ; paralel → V = ε, her pilden I/n geçer.
  add({
    id: "fiz10-elektrik-pil-seri-paralel-yargi", level: 2,
    vars: {
      n: { values: [2, 3, 4, 5, 6] },
      R: { values: [1.5, 2, 2.5, 3, 5, 6, 7.5, 10, 12, 15, 25, 30] },
      IK: "n * 1.5 / R", IL: "1.5 / R",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
    },
    where: [exact("IK", 2), exact("IL", 2), "n * 1.5 <= 9", "IK <= 3"],
    statements: [
      { text: T("K düzeneğindeki lambadan {if:s1|{IK}|{IL}} A akım geçer.", "The current through the lamp in arrangement K is {if:s1|{IK}|{IL}} A.", "Durch die Lampe in Anordnung K fließt ein Strom von {if:s1|{IK}|{IL}} A."),
        truth: "s1" },
      { text: T("L düzeneğindeki lambanın akımı, K'dekinin {if:s2|1/{n} katıdır|aynısıdır}.", "The current in the lamp of arrangement L is {if:s2|1/{n} of|the same as} that in K.", "Der Strom in der Lampe von L ist {if:s2|1/{n} des Stroms|genauso groß wie der Strom} in K."),
        truth: "s2" },
      { text: T("L düzeneğinde her bir pilden geçen akım, K düzeneğinde her bir pilden geçen akımdan {if:s3|küçüktür|büyüktür}; bu yüzden L'deki piller daha {if:s3|uzun|kısa} süre dayanır.", "The current through each cell in L is {if:s3|smaller|larger} than that through each cell in K, so the cells in L last {if:s3|longer|shorter}.", "Durch jede Zelle in L fließt ein {if:s3|kleinerer|größerer} Strom als durch jede Zelle in K; daher halten die Zellen in L {if:s3|länger|kürzer}."),
        truth: "s3" },
    ],
    // L1: "Pil sayısı arttıkça bağlama biçimi ne olursa olsun gerilim artar" (L'de de lamba akımı K'deki kadar)
    // L2: "Seri bağlamada gerilim artmaz, akım pillere bölünür; seri piller daha uzun dayanır" (her yargıda ters karar)
    lures: [["if(s1 == 0 and s2 == 1 and s3 == 0, 1, s1)", "1 - s2", "s3"], ["if(s1 + s2 + s3 == 3, 1, 1 - s1)", "1 - s2", "1 - s3"]],
    text: T(
      "Her birinin gerilimi 1,5 V olan, iç dirençleri önemsiz {n} özdeş pil ve direnci {R} Ω olan iki özdeş lamba ile iki düzenek kuruluyor. K düzeneğinde pillerin hepsi birbirine seri, L düzeneğinde ise hepsi birbirine paralel bağlanıp birer lambaya bağlanıyor. Lambaların dirençleri sabittir. Buna göre,",
      "Two arrangements are built with {n} identical cells of 1.5 V each (negligible internal resistance) and two identical lamps of {R} Ω. In arrangement K all cells are connected in series, in arrangement L all are connected in parallel; each arrangement lights one lamp. The resistances of the lamps are constant. Therefore,",
      "Mit {n} gleichen Zellen zu je 1,5 V (vernachlässigbarer Innenwiderstand) und zwei gleichen Lampen mit {R} Ω werden zwei Anordnungen gebaut. In Anordnung K sind alle Zellen in Reihe, in Anordnung L alle parallel geschaltet; jede Anordnung betreibt eine Lampe. Die Widerstände der Lampen sind konstant. Damit gilt:",
    ),
    // Kurgular: üreteç bağlama ve iç dirence ilişkin yargılar; farklı düzenek.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["s1", "1 - s2", "s3"], ["1 - s1", "1 - s2", "1 - s3"]],
      text: T(
        "Her birinin gerilimi 1,5 V olan, iç dirençleri önemsiz {n} özdeş pil ve direnci {R} Ω olan iki özdeş lamba ile iki düzenek kuruluyor. K düzeneğinde pillerin hepsi birbirine seri, L düzeneğinde ise hepsi birbirine paralel bağlanıp birer lambaya bağlanıyor. Lambaların dirençleri sabit olduğuna göre,",
        "Two arrangements are built with {n} identical cells of 1.5 V each (negligible internal resistance) and two identical lamps of {R} Ω. In arrangement K all cells are connected in series, in arrangement L all are connected in parallel; each arrangement lights one lamp. The resistances of the lamps are constant. Therefore,",
        "Mit {n} gleichen Zellen zu je 1,5 V (vernachlässigbarer Innenwiderstand) und zwei gleichen Lampen mit {R} Ω werden zwei Anordnungen gebaut. In Anordnung K sind alle Zellen in Reihe, in Anordnung L alle parallel geschaltet; jede Anordnung betreibt eine Lampe. Die Widerstände der Lampen sind konstant. Damit gilt:",
      ),
    },
    scenarios: [
      {}, // 1: seri ve paralel pil düzenekleri (ana şablon)
      { // 2: iç dirençli üreteç
        vars: { E: { values: [6, 9, 12] }, r: { values: [0.5, 1, 2] }, R: { values: [2, 4, 5, 10] }, I: "E / (R + r)", s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: [exact("I", 2)],
        lures: undefined,
        statements: [
          { text: T("Devreden geçen akım {=if(s1, I, E / R):2} A'dir.", "The current in the circuit is {=if(s1, I, E / R):2} A.", "Der Strom im Stromkreis beträgt {=if(s1, I, E / R):2} A."), truth: "s1" },
          { text: T("Üretecin uçları arasındaki gerilim {=if(s2, E - I * r, E):2} V'tur.", "The voltage across the source terminals is {=if(s2, E - I * r, E):2} V.", "Die Klemmenspannung der Quelle beträgt {=if(s2, E - I * r, E):2} V."), truth: "s2" },
          { text: T("Üretecin iç direnci olmasaydı devreden geçen akım daha {if:s3|büyük|küçük} olurdu.", "Without the internal resistance the current would be {if:s3|larger|smaller}.", "Ohne Innenwiderstand wäre der Strom {if:s3|größer|kleiner}."), truth: "s3" },
        ],
        text: T(
          "Emk'sı {E} V, iç direnci {r} Ω olan bir üretece {R} Ω'luk bir direnç bağlanmıştır. Buna göre,",
          "A {R} Ω resistor is connected to a source with emf {E} V and internal resistance {r} Ω.",
          "An eine Quelle mit der Quellenspannung {E} V und dem Innenwiderstand {r} Ω ist ein Widerstand von {R} Ω angeschlossen."),
        steps: {
          tr: ["I = E / (R + r) = {E} / ({R} + {r}) = {I:2} A. I. yargı {if:s1|doğrudur|yanlıştır} (E / R iç direnci unutmaktır).", "Uç gerilimi V = E − I · r = {E} − {I:2} · {r} = {=E-I*r:2} V; akım varken V, E'den küçüktür. II. yargı {if:s2|doğrudur|yanlıştır}.", "r = 0 olsaydı I = {E} / {R} = {=E/R:2} A, yani daha büyük olurdu. III. yargı {if:s3|doğrudur|yanlıştır}."],
          en: ["I = E / (R + r) = {E} / ({R} + {r}) = {I:2} A. Statement I is {if:s1|true|false} (E / R ignores the internal resistance).", "Terminal voltage V = E − I · r = {E} − {I:2} · {r} = {=E-I*r:2} V; with current flowing V is less than E. Statement II is {if:s2|true|false}.", "With r = 0, I = {E} / {R} = {=E/R:2} A, i.e. larger. Statement III is {if:s3|true|false}."],
          de: ["I = E / (R + r) = {E} / ({R} + {r}) = {I:2} A. Aussage I ist {if:s1|richtig|falsch} (E / R vergisst den Innenwiderstand).", "Klemmenspannung U = E − I · r = {E} − {I:2} · {r} = {=E-I*r:2} V; bei Stromfluss ist U kleiner als E. Aussage II ist {if:s2|richtig|falsch}.", "Mit r = 0 wäre I = {E} / {R} = {=E/R:2} A, also größer. Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 3: iki paralel sıra, her sırada seri piller
        vars: { m: { values: [2, 3, 4] }, R: { values: [1.5, 3, 4.5, 6, 9] }, I: "1.5 * m / R", s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: [exact("I", 2), "I <= 4"],
        lures: undefined,
        statements: [
          { text: T("Lambanın uçları arasındaki gerilim {=if(s1, 1.5 * m, 3 * m):1} V'tur.", "The voltage across the lamp is {=if(s1, 1.5 * m, 3 * m):1} V.", "An der Lampe liegen {=if(s1, 1.5 * m, 3 * m):1} V."), truth: "s1" },
          { text: T("Her bir pilden geçen akım {=if(s2, I / 2, I):2} A'dir.", "The current through each cell is {=if(s2, I / 2, I):2} A.", "Durch jede Zelle fließen {=if(s2, I / 2, I):2} A."), truth: "s2" },
          { text: T("Pillerin hepsi tek sıra hâlinde seri bağlansaydı lambadan geçen akım {if:s3|2 katına çıkardı|değişmezdi}.", "If all the cells were connected in one series row, the lamp current would {if:s3|double|stay the same}.", "Wären alle Zellen in einer Reihe geschaltet, würde der Lampenstrom {if:s3|sich verdoppeln|gleich bleiben}."), truth: "s3" },
        ],
        text: T(
          "Her biri 1,5 V olan, iç dirençleri önemsiz {=2*m} özdeş pil, her sırada {m} pil seri olacak şekilde iki sıra hâlinde dizilmiş; bu iki sıra birbirine paralel bağlanarak direnci {R} Ω olan bir lambaya bağlanmıştır. Buna göre,",
          "{=2*m} identical 1.5 V cells (negligible internal resistance) are arranged in two rows of {m} cells in series; the two rows are connected in parallel to a lamp of {R} Ω.",
          "{=2*m} gleiche 1,5-V-Zellen (Innenwiderstand vernachlässigbar) sind in zwei Reihen zu je {m} in Reihe geschalteten Zellen angeordnet; die beiden Reihen sind parallel an eine Lampe mit {R} Ω angeschlossen."),
        figure: (v, f) => {
          const s = f.svg(340, 190);
          const w = 200 / v.m;
          [40, 90].forEach((y) => { for (let i = 0; i < v.m; i++) s.add(f.battery(70 + i * w, y, 70 + (i + 1) * w, y, "")); s.add(f.dot(70, y), f.dot(270, y)); });
          s.add(f.line(70, 40, 70, 90), f.line(270, 40, 270, 90), f.line(70, 90, 70, 160), f.line(270, 90, 270, 160), f.line(70, 160, 157, 160), f.ampul(170, 160, 13), f.line(183, 160, 270, 160), f.text(170, 182, f.$("R") + " Ω", { cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Her sırada {m} pil seri: sıranın gerilimi {m} · 1,5 = {=1.5*m} V. Özdeş sıralar paralel olunca gerilim değişmez: lambada {=1.5*m} V. I. yargı {if:s1|doğrudur|yanlıştır}.", "Lamba akımı I = {=1.5*m} / {R} = {I:2} A; bu akım iki sıraya eşit bölünür, her sıradaki (seri) pillerden {=I/2:2} A geçer. II. yargı {if:s2|doğrudur|yanlıştır}.", "Hepsi seri olsaydı gerilim {=3*m} V, akım {=2*I:2} A olurdu (2 katı). III. yargı {if:s3|doğrudur|yanlıştır}."],
          en: ["Each row has {m} cells in series: {m} · 1.5 = {=1.5*m} V. Identical rows in parallel keep this voltage: the lamp has {=1.5*m} V. Statement I is {if:s1|true|false}.", "Lamp current I = {=1.5*m} / {R} = {I:2} A; it splits equally between the two rows, so each cell carries {=I/2:2} A. Statement II is {if:s2|true|false}.", "All in series would give {=3*m} V and {=2*I:2} A (double). Statement III is {if:s3|true|false}."],
          de: ["Jede Reihe hat {m} Zellen in Reihe: {m} · 1,5 = {=1.5*m} V. Gleiche Reihen parallel behalten diese Spannung: an der Lampe {=1.5*m} V. Aussage I ist {if:s1|richtig|falsch}.", "Lampenstrom I = {=1.5*m} / {R} = {I:2} A; er teilt sich gleich auf beide Reihen, jede Zelle führt {=I/2:2} A. Aussage II ist {if:s2|richtig|falsch}.", "Alle in Reihe ergäben {=3*m} V und {=2*I:2} A (doppelt). Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 4: seri dizide bir pil ters takılmış
        vars: { n: { values: [3, 4, 5, 6] }, R: { values: [1.5, 3, 4.5, 6] }, I: "1.5 * (n - 2) / R", s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: [exact("I", 2)],
        lures: undefined,
        statements: [
          { text: T("Lambadan geçen akım {=if(s1, I, 1.5 * (n - 1) / R):2} A'dir.", "The lamp current is {=if(s1, I, 1.5 * (n - 1) / R):2} A.", "Der Lampenstrom beträgt {=if(s1, I, 1.5 * (n - 1) / R):2} A."), truth: "s1" },
          { text: T("Ters takılan pil düzeltilirse lambadan geçen akım {=if(s2, n / (n - 2), (n - 1) / (n - 2)):2} katına çıkar.", "If the reversed cell is turned round, the lamp current becomes {=if(s2, n / (n - 2), (n - 1) / (n - 2)):2} times as large.", "Wird die verkehrte Zelle umgedreht, wird der Lampenstrom {=if(s2, n / (n - 2), (n - 1) / (n - 2)):2}-mal so groß."), truth: "s2" },
          { text: T("Ters takılan pilden {if:s3|diğer pillerle aynı akım geçer|akım geçmez}.", "The reversed cell {if:s3|carries the same current as the other cells|carries no current}.", "Durch die verkehrte Zelle {if:s3|fließt derselbe Strom wie durch die anderen|fließt kein Strom}."), truth: "s3" },
        ],
        text: T(
          "Her biri 1,5 V olan, iç dirençleri önemsiz {n} özdeş pil bir lambaya seri bağlanacakken pillerden biri ters takılmıştır. Lambanın direnci {R} Ω'dur. Buna göre,",
          "{n} identical 1.5 V cells (negligible internal resistance) are meant to be in series with a lamp, but one cell has been put in the wrong way round. The lamp's resistance is {R} Ω.",
          "{n} gleiche 1,5-V-Zellen (Innenwiderstand vernachlässigbar) sollen in Reihe an eine Lampe, aber eine Zelle ist verkehrt herum eingesetzt. Der Widerstand der Lampe beträgt {R} Ω."),
        figure: (v, f) => {
          const s = f.svg(340, 160);
          const w = 240 / v.n;
          for (let i = 0; i < v.n; i++) { const a = 50 + i * w, b = 50 + (i + 1) * w; s.add(i === 1 ? f.battery(b, 40, a, 40, "") : f.battery(a, 40, b, 40, "")); }
          s.add(f.text(50 + 1.5 * w, 70, f.t({ tr: "ters", en: "reversed", de: "verkehrt" }), { cls: "mut" }), f.line(50, 40, 50, 120), f.line(290, 40, 290, 120), f.line(50, 120, 157, 120), f.ampul(170, 120, 13), f.line(183, 120, 290, 120));
          return s;
        },
        steps: {
          tr: ["Ters pil, düz pillerden birinin gerilimini yok eder: V = ({n} − 2) · 1,5 = {=1.5*(n-2)} V.", "I = {=1.5*(n-2)} / {R} = {I:2} A. I. yargı {if:s1|doğrudur|yanlıştır} (({n} − 1) · 1,5 V almak ters pili yalnızca 'saymamak' olurdu).", "Düzeltilince V = {=1.5*n} V; akım {n} / ({n} − 2) = {=n/(n-2):2} katına çıkar. II. yargı {if:s2|doğrudur|yanlıştır}.", "Seri devrede akımın tek yolu vardır; ters pilden de aynı akım geçer. III. yargı {if:s3|doğrudur|yanlıştır}."],
          en: ["A reversed cell cancels one of the others: V = ({n} − 2) · 1.5 = {=1.5*(n-2)} V.", "I = {=1.5*(n-2)} / {R} = {I:2} A. Statement I is {if:s1|true|false} (using ({n} − 1) · 1.5 V would just ignore the reversed cell).", "Turned round, V = {=1.5*n} V; the current becomes {n} / ({n} − 2) = {=n/(n-2):2} times as large. Statement II is {if:s2|true|false}.", "A series circuit has one path; the reversed cell carries the same current. Statement III is {if:s3|true|false}."],
          de: ["Eine verkehrte Zelle hebt eine andere auf: U = ({n} − 2) · 1,5 = {=1.5*(n-2)} V.", "I = {=1.5*(n-2)} / {R} = {I:2} A. Aussage I ist {if:s1|richtig|falsch} (({n} − 1) · 1,5 V hieße, die verkehrte Zelle nur wegzulassen).", "Umgedreht ist U = {=1.5*n} V; der Strom wird {n} / ({n} − 2) = {=n/(n-2):2}-mal so groß. Aussage II ist {if:s2|richtig|falsch}.", "Eine Reihenschaltung hat nur einen Weg; durch die verkehrte Zelle fließt derselbe Strom. Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 5: aynı pile tek lamba, iki seri lamba, iki paralel lamba
        vars: { V: { values: [3, 4.5, 6] }, R: { values: [3, 6, 9] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: [],
        lures: undefined,
        statements: [
          { text: T("K düzeneğindeki bir lambanın parlaklığı, A'daki lambanınkinin {if:s1|dörtte biri|yarısı} kadardır.", "Each lamp in K is {if:s1|1/4|1/2} as bright as the lamp in A.", "Jede Lampe in K leuchtet {if:s1|1/4|1/2} so hell wie die Lampe in A."), truth: "s1" },
          { text: T("L düzeneğindeki her lamba, A'daki lamba {if:s2|kadar|yarısı kadar} parlak yanar.", "Each lamp in L is {if:s2|as bright as|half as bright as} the lamp in A.", "Jede Lampe in L leuchtet {if:s2|genauso hell wie|halb so hell wie} die Lampe in A."), truth: "s2" },
          { text: T("Özdeş piller en uzun süre {if:s3|K|L} düzeneğinde dayanır.", "The identical batteries last longest in arrangement {if:s3|K|L}.", "Die gleichen Batterien halten in Anordnung {if:s3|K|L} am längsten."), truth: "s3" },
        ],
        text: T(
          "Gerilimi {V} V, iç direnci önemsiz özdeş pillerle ve direnci {R} Ω olan özdeş lambalarla üç düzenek kuruluyor: A'da pile tek lamba, K'de birbirine seri iki lamba, L'de birbirine paralel iki lamba bağlanıyor. Buna göre,",
          "Three arrangements are built with identical {V} V batteries (negligible internal resistance) and identical {R} Ω lamps: in A one lamp is connected, in K two lamps in series, in L two lamps in parallel.",
          "Mit gleichen {V}-V-Batterien (Innenwiderstand vernachlässigbar) und gleichen Lampen mit {R} Ω werden drei Anordnungen gebaut: In A eine Lampe, in K zwei Lampen in Reihe, in L zwei Lampen parallel."),
        figure: (v, f) => {
          const s = f.svg(380, 130);
          const lamp = (x, y) => f.ampul(x, y, 10);
          const frame = (x0, lbl) => f.line(x0, 30, x0, 100) + f.line(x0 + 100, 30, x0 + 100, 100) + f.battery(x0, 100, x0 + 100, 100, "") + f.text(x0 + 50, 122, lbl, { cls: "b" });
          s.add(frame(10, "A"), f.line(10, 30, 50, 30), lamp(60, 30), f.line(70, 30, 110, 30));
          s.add(frame(140, "K"), f.line(140, 30, 160, 30), lamp(170, 30), f.line(180, 30, 200, 30), lamp(210, 30), f.line(220, 30, 240, 30));
          s.add(frame(270, "L"), f.line(270, 30, 310, 30), lamp(320, 30), f.line(330, 30, 370, 30), f.line(270, 62, 310, 62), lamp(320, 62), f.line(330, 62, 370, 62), f.dot(270, 62), f.dot(370, 62));
          return s;
        },
        steps: {
          tr: ["A: P = V² / R = {V}² / {R} = {=V*V/R:2} W; pilden {=V/R:2} A çekilir.", "K: her lambaya {=V/2:2} V düşer; P = ({=V/2:2})² / {R} = {=V*V/(4*R):2} W, yani A'nınkinin 1/4'ü. I. yargı {if:s1|doğrudur|yanlıştır}.", "L: her lambanın gerilimi {V} V'tur; her lamba A'daki kadar parlak yanar. II. yargı {if:s2|doğrudur|yanlıştır}.", "Pilden çekilen akım: A'da {=V/R:2} A, K'de {=V/(2*R):2} A, L'de {=2*V/R:2} A. En az akım K'de; pil en uzun K'de dayanır. III. yargı {if:s3|doğrudur|yanlıştır}."],
          en: ["A: P = V² / R = {V}² / {R} = {=V*V/R:2} W; the battery supplies {=V/R:2} A.", "K: each lamp gets {=V/2:2} V; P = ({=V/2:2})² / {R} = {=V*V/(4*R):2} W, i.e. 1/4 of A. Statement I is {if:s1|true|false}.", "L: each lamp has {V} V and is as bright as the lamp in A. Statement II is {if:s2|true|false}.", "Battery current: A {=V/R:2} A, K {=V/(2*R):2} A, L {=2*V/R:2} A. K draws least, so its battery lasts longest. Statement III is {if:s3|true|false}."],
          de: ["A: P = U² / R = {V}² / {R} = {=V*V/R:2} W; die Batterie liefert {=V/R:2} A.", "K: an jeder Lampe {=V/2:2} V; P = ({=V/2:2})² / {R} = {=V*V/(4*R):2} W, also 1/4 von A. Aussage I ist {if:s1|richtig|falsch}.", "L: an jeder Lampe {V} V; jede leuchtet so hell wie die in A. Aussage II ist {if:s2|richtig|falsch}.", "Batteriestrom: A {=V/R:2} A, K {=V/(2*R):2} A, L {=2*V/R:2} A. K zieht am wenigsten; dort hält die Batterie am längsten. Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
    ],
  });

  // ---------- 4) Üç devrede üreteçten çekilen akımların sıralaması (yanılgılı) ----------
  // Aynı V: I = V / R_eş ; K: seri, L: paralel, M: R_M + R_P/2
  add({
    id: "fiz10-elektrik-uc-devre-akim-siralama", level: 2,
    vars: {
      a: { values: [2, 3, 4, 6, 8, 12] }, b: { values: [2, 3, 4, 6, 8, 12] },
      c: { values: [3, 4, 6, 8, 12, 16] }, d: { values: [3, 4, 6, 8, 12, 16] },
      e: { values: [1, 2, 3, 4, 6] }, g: { values: [2, 4, 6, 8, 12] },
      RK: "a + b", RL: "c * d / (c + d)", RM: "e + g / 2",
    },
    where: ["RK != RL or RK != RM"],
    items: { K: "1 / RK", L: "1 / RL", M: "1 / RM" },
    // yanılgılar: paralel bağlamayı da seri gibi toplamak; "direnç sayısı çok olan az akım çeker"
    lures: [{ K: "1 / (a + b)", L: "1 / (c + d)", M: "1 / (e + 2 * g)" }, { K: "1 / 2", L: "1 / 2", M: "1 / 3" }],
    symbol: "I",
    text: T(
      "Gerilimleri eşit ve iç dirençleri önemsiz üç özdeş üreteçle üç devre kuruluyor. K devresinde {a} Ω ve {b} Ω'luk dirençler birbirine seri; L devresinde {c} Ω ve {d} Ω'luk dirençler birbirine paralel bağlıdır. M devresinde ise {e} Ω'luk bir dirence, birbirine paralel bağlı iki tane {g} Ω'luk direnç seri bağlanmıştır. Üreteçlerden çekilen akımlar I<sub>K</sub>, I<sub>L</sub> ve I<sub>M</sub> arasındaki ilişki nedir?",
      "Three circuits are built with three identical sources of equal voltage and negligible internal resistance. In circuit K, resistors of {a} Ω and {b} Ω are in series; in circuit L, resistors of {c} Ω and {d} Ω are in parallel. In circuit M, a {e} Ω resistor is in series with two {g} Ω resistors that are connected in parallel with each other. How are the currents I<sub>K</sub>, I<sub>L</sub> and I<sub>M</sub> drawn from the sources related?",
      "Mit drei gleichen Quellen gleicher Spannung und vernachlässigbarem Innenwiderstand werden drei Schaltungen gebaut. In K sind Widerstände von {a} Ω und {b} Ω in Reihe, in L Widerstände von {c} Ω und {d} Ω parallel geschaltet. In M liegt ein {e}-Ω-Widerstand in Reihe mit zwei parallel geschalteten {g}-Ω-Widerständen. Wie verhalten sich die Ströme I<sub>K</sub>, I<sub>L</sub> und I<sub>M</sub> aus den Quellen zueinander?",
    ),
    // Kurgular: akımların sıralanması; farklı üreteç, iç direnç, ölçü aleti konumu ve cihaz etiketi.
    scenarios: [
      {}, // 1: seri / paralel / karışık devre (ana şablon)
      { // 2: farklı sayıda pil ve farklı dirençler
        vars: { nK: { values: [1, 2, 3, 4] }, nL: { values: [1, 2, 3, 4] }, nM: { values: [1, 2, 3, 4] }, RK: { values: [2, 3, 4, 6] }, RL: { values: [2, 3, 4, 6] }, RM: { values: [2, 3, 4, 6] } },
        where: ["!(nK * RL == nL * RK and nL * RM == nM * RL)", "!(nK == nL and nL == nM)"],
        lures: [{ K: "nK", L: "nL", M: "nM" }],
        items: { K: "1.5 * nK / RK", L: "1.5 * nL / RL", M: "1.5 * nM / RM" },
        symbol: "I",
        text: T(
          "Her biri 1,5 V olan, iç dirençleri önemsiz özdeş pillerle üç devre kuruluyor. K devresinde {nK} pil seri bağlanıp {RK} Ω'luk dirence, L devresinde {nL} pil seri bağlanıp {RL} Ω'luk dirence, M devresinde {nM} pil seri bağlanıp {RM} Ω'luk dirence bağlanıyor. Dirençlerden geçen akımlar I<sub>K</sub>, I<sub>L</sub>, I<sub>M</sub> arasındaki ilişki nedir?",
          "Three circuits are built with identical 1.5 V cells (negligible internal resistance). In K, {nK} cells in series feed a {RK} Ω resistor; in L, {nL} cells in series feed a {RL} Ω resistor; in M, {nM} cells in series feed a {RM} Ω resistor. How are the currents I<sub>K</sub>, I<sub>L</sub>, I<sub>M</sub> through the resistors related?",
          "Mit gleichen 1,5-V-Zellen (Innenwiderstand vernachlässigbar) werden drei Kreise gebaut. In K speisen {nK} Zellen in Reihe einen Widerstand von {RK} Ω, in L {nL} Zellen in Reihe einen von {RL} Ω, in M {nM} Zellen in Reihe einen von {RM} Ω. Wie verhalten sich die Ströme I<sub>K</sub>, I<sub>L</sub>, I<sub>M</sub> zueinander?"),
        steps: {
          tr: ["Seri pillerin gerilimi n · 1,5 V; akım I = n · 1,5 / R.", "I<sub>K</sub> = {=1.5*nK} / {RK} = {=1.5*nK/RK:2} A, I<sub>L</sub> = {=1.5*nL} / {RL} = {=1.5*nL/RL:2} A, I<sub>M</sub> = {=1.5*nM} / {RM} = {=1.5*nM/RM:2} A.", "Yalnız pil sayısına bakmak yanıltır; akım hem gerilime hem dirence bağlıdır."],
          en: ["Cells in series give n · 1.5 V; the current is I = n · 1.5 / R.", "I<sub>K</sub> = {=1.5*nK} / {RK} = {=1.5*nK/RK:2} A, I<sub>L</sub> = {=1.5*nL} / {RL} = {=1.5*nL/RL:2} A, I<sub>M</sub> = {=1.5*nM} / {RM} = {=1.5*nM/RM:2} A.", "Looking only at the number of cells is misleading; the current depends on both voltage and resistance."],
          de: ["Zellen in Reihe liefern n · 1,5 V; der Strom ist I = n · 1,5 / R.", "I<sub>K</sub> = {=1.5*nK} / {RK} = {=1.5*nK/RK:2} A, I<sub>L</sub> = {=1.5*nL} / {RL} = {=1.5*nL/RL:2} A, I<sub>M</sub> = {=1.5*nM} / {RM} = {=1.5*nM/RM:2} A.", "Nur auf die Zellenzahl zu schauen täuscht; der Strom hängt von Spannung und Widerstand ab."],
        },
      },
      { // 3: aynı dirence bağlanan farklı (E, r) üreteçleri
        vars: { R: { values: [2, 4, 6] }, EK: { values: [6, 9, 12] }, EL: { values: [6, 9, 12] }, EM: { values: [6, 9, 12] }, rK: { values: [0, 1, 2, 4] }, rL: { values: [0, 1, 2, 4] }, rM: { values: [0, 1, 2, 4] } },
        where: ["!(EK == EL and EL == EM)", "!(rK == rL and rL == rM)", "!(EK / (R + rK) == EL / (R + rL) and EL / (R + rL) == EM / (R + rM))"],
        lures: [{ K: "EK", L: "EL", M: "EM" }],
        items: { K: "EK / (R + rK)", L: "EL / (R + rL)", M: "EM / (R + rM)" },
        symbol: "I",
        text: T(
          "Emk'ları ve iç dirençleri tabloda verilen K, L, M üreteçleri ayrı ayrı aynı {R} Ω'luk dirence bağlanıyor. Dirençten geçen akımlar I<sub>K</sub>, I<sub>L</sub>, I<sub>M</sub> arasındaki ilişki nedir?",
          "Sources K, L and M, with the emfs and internal resistances in the table, are each connected in turn to the same {R} Ω resistor. How are the currents I<sub>K</sub>, I<sub>L</sub>, I<sub>M</sub> through the resistor related?",
          "Die Quellen K, L und M mit den Quellenspannungen und Innenwiderständen aus der Tabelle werden nacheinander an denselben Widerstand von {R} Ω angeschlossen. Wie verhalten sich die Ströme I<sub>K</sub>, I<sub>L</sub>, I<sub>M</sub> zueinander?"),
        figure: (v, f) => {
          const s = f.svg(300, 150);
          s.add(f.table(10, 8, [80, 100, 100], 32, [[f.t({ tr: "Üreteç", en: "Source", de: "Quelle" }), "E (V)", "r (Ω)"], ["K", f.n(v.EK), f.n(v.rK)], ["L", f.n(v.EL), f.n(v.rL)], ["M", f.n(v.EM), f.n(v.rM)]]));
          return s;
        },
        steps: {
          tr: ["İç direnç dış dirençle seri gibidir: I = E / (R + r).", "I<sub>K</sub> = {EK} / ({R} + {rK}) = {=EK/(R+rK):2} A, I<sub>L</sub> = {EL} / ({R} + {rL}) = {=EL/(R+rL):2} A, I<sub>M</sub> = {EM} / ({R} + {rM}) = {=EM/(R+rM):2} A.", "Emk'sı büyük üreteç, iç direnci de büyükse daha az akım verebilir."],
          en: ["The internal resistance acts in series with the external one: I = E / (R + r).", "I<sub>K</sub> = {EK} / ({R} + {rK}) = {=EK/(R+rK):2} A, I<sub>L</sub> = {EL} / ({R} + {rL}) = {=EL/(R+rL):2} A, I<sub>M</sub> = {EM} / ({R} + {rM}) = {=EM/(R+rM):2} A.", "A source with a larger emf can give less current if its internal resistance is also larger."],
          de: ["Der Innenwiderstand liegt wie in Reihe zum äußeren: I = E / (R + r).", "I<sub>K</sub> = {EK} / ({R} + {rK}) = {=EK/(R+rK):2} A, I<sub>L</sub> = {EL} / ({R} + {rL}) = {=EL/(R+rL):2} A, I<sub>M</sub> = {EM} / ({R} + {rM}) = {=EM/(R+rM):2} A.", "Eine Quelle mit größerer Quellenspannung kann weniger Strom liefern, wenn ihr Innenwiderstand größer ist."],
        },
      },
      { // 4: aynı devrede üç ampermetrenin okuması
        vars: { R1: { values: [1, 2, 3] }, R2: { values: [2, 3, 4, 6, 12] }, R3: { values: [2, 3, 4, 6, 12] }, V: { values: [12, 24] },
          Rp: "R2 * R3 / (R2 + R3)", I: "V / (R1 + Rp)", Vp: "I * Rp" },
        where: [],
        lures: [{ K: "1", L: "1 / 2", M: "1 / 2" }],
        items: { K: "I", L: "Vp / R2", M: "Vp / R3" },
        symbol: "I",
        text: T(
          "Şekildeki devrede R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω, R<sub>3</sub> = {R3} Ω ve üretecin gerilimi {V} V'tur. K ampermetresi ana kolda, L ampermetresi R<sub>2</sub>'nin kolunda, M ampermetresi R<sub>3</sub>'ün kolundadır. İdeal ampermetrelerin gösterdiği değerler I<sub>K</sub>, I<sub>L</sub>, I<sub>M</sub> arasındaki ilişki nedir?",
          "In the circuit shown, R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω, R<sub>3</sub> = {R3} Ω and the source voltage is {V} V. Ammeter K is in the main line, L in the branch of R<sub>2</sub>, M in the branch of R<sub>3</sub>. How are the readings I<sub>K</sub>, I<sub>L</sub>, I<sub>M</sub> of the ideal ammeters related?",
          "In der Schaltung ist R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω, R<sub>3</sub> = {R3} Ω und die Quellenspannung {V} V. Amperemeter K liegt in der Hauptleitung, L im Zweig von R<sub>2</sub>, M im Zweig von R<sub>3</sub>. Wie verhalten sich die Anzeigen I<sub>K</sub>, I<sub>L</sub>, I<sub>M</sub> der idealen Amperemeter zueinander?"),
        figure: (v, f) => {
          const s = f.svg(380, 218);
          const am = (x, y, n) => f.olcuAleti(x, y, n);
          s.add(f.line(30, 40, 50, 40), am(62, 40, "K"), f.line(74, 40, 90, 40), f.resistor(90, 40, 190, 40, "R_1 = " + f.$("R1") + " Ω"), f.line(190, 40, 330, 40), f.dot(230, 40), f.dot(330, 40));
          s.add(f.line(230, 40, 230, 58), am(230, 70, "L"), f.line(230, 82, 230, 95), f.resistor(230, 95, 230, 160, "R_2"), f.line(230, 160, 230, 180));
          s.add(f.line(330, 40, 330, 58), am(330, 70, "M"), f.line(330, 82, 330, 95), f.resistor(330, 95, 330, 160, "R_3"), f.line(330, 160, 330, 180));
          s.add(f.line(330, 180, 30, 180), f.dot(230, 180), f.line(30, 180, 30, 40), f.battery(150, 180, 70, 180, f.$("V") + " V"));
          return s;
        },
        steps: {
          tr: ["R<sub>2</sub> ∥ R<sub>3</sub> = {Rp:2} Ω; ana akım I<sub>K</sub> = {V} / ({R1} + {Rp:2}) = {I:2} A.", "Paralel grubun gerilimi V<sub>p</sub> = {I:2} · {Rp:2} = {Vp:2} V.", "I<sub>L</sub> = {Vp:2} / {R2} = {=Vp/R2:2} A, I<sub>M</sub> = {Vp:2} / {R3} = {=Vp/R3:2} A. Ana akım kol akımlarının toplamı olduğu için her birinden büyüktür; kollarda direnci küçük olan daha çok akım alır."],
          en: ["R<sub>2</sub> ∥ R<sub>3</sub> = {Rp:2} Ω; main current I<sub>K</sub> = {V} / ({R1} + {Rp:2}) = {I:2} A.", "Voltage of the parallel group V<sub>p</sub> = {I:2} · {Rp:2} = {Vp:2} V.", "I<sub>L</sub> = {Vp:2} / {R2} = {=Vp/R2:2} A, I<sub>M</sub> = {Vp:2} / {R3} = {=Vp/R3:2} A. The main current is the sum of the branch currents, so it is larger than each; the smaller resistance takes more current."],
          de: ["R<sub>2</sub> ∥ R<sub>3</sub> = {Rp:2} Ω; Gesamtstrom I<sub>K</sub> = {V} / ({R1} + {Rp:2}) = {I:2} A.", "Spannung der Parallelgruppe U<sub>p</sub> = {I:2} · {Rp:2} = {Vp:2} V.", "I<sub>L</sub> = {Vp:2} / {R2} = {=Vp/R2:2} A, I<sub>M</sub> = {Vp:2} / {R3} = {=Vp/R3:2} A. Der Gesamtstrom ist die Summe der Zweigströme und damit größer als jeder; der kleinere Widerstand nimmt mehr Strom auf."],
        },
      },
      { // 5: etiketlerinden cihaz akımları
        vars: { PK: { values: [6, 12, 24, 60] }, VK: { values: [6, 12] }, PL: { values: [60, 100, 220] }, VL: { values: [110, 220] }, PM: { values: [5, 10, 18] }, VM: { values: [5, 9] } },
        where: ["!(PK / VK == PL / VL and PL / VL == PM / VM)"],
        lures: [{ K: "PK", L: "PL", M: "PM" }],
        items: { K: "PK / VK", L: "PL / VL", M: "PM / VM" },
        symbol: "I",
        text: T(
          "Bir karavanda kullanılan K, L, M cihazlarının etiketlerinde sırasıyla \"{VK} V – {PK} W\", \"{VL} V – {PL} W\" ve \"{VM} V – {PM} W\" yazmaktadır. Cihazlar etiketlerindeki değerlerle çalışırken üzerlerinden geçen akımlar I<sub>K</sub>, I<sub>L</sub>, I<sub>M</sub> arasındaki ilişki nedir?",
          "Devices K, L and M used in a caravan are labelled \"{VK} V – {PK} W\", \"{VL} V – {PL} W\" and \"{VM} V – {PM} W\". When they run at their ratings, how are the currents I<sub>K</sub>, I<sub>L</sub>, I<sub>M</sub> through them related?",
          "Die Geräte K, L und M in einem Wohnwagen tragen die Aufdrucke \"{VK} V – {PK} W\", \"{VL} V – {PL} W\" und \"{VM} V – {PM} W\". Wie verhalten sich die Ströme I<sub>K</sub>, I<sub>L</sub>, I<sub>M</sub> zueinander, wenn sie mit ihren Nennwerten laufen?"),
        steps: {
          tr: ["P = V · I ⇒ I = P / V.", "I<sub>K</sub> = {PK} / {VK} = {=PK/VK:2} A, I<sub>L</sub> = {PL} / {VL} = {=PL/VL:2} A, I<sub>M</sub> = {PM} / {VM} = {=PM/VM:2} A.", "Gücü büyük cihaz her zaman büyük akım çekmez; düşük gerilimle çalışan cihaz aynı güç için daha büyük akım çeker."],
          en: ["P = V · I ⇒ I = P / V.", "I<sub>K</sub> = {PK} / {VK} = {=PK/VK:2} A, I<sub>L</sub> = {PL} / {VL} = {=PL/VL:2} A, I<sub>M</sub> = {PM} / {VM} = {=PM/VM:2} A.", "A more powerful device does not always draw more current; a low-voltage device needs a larger current for the same power."],
          de: ["P = U · I ⇒ I = P / U.", "I<sub>K</sub> = {PK} / {VK} = {=PK/VK:2} A, I<sub>L</sub> = {PL} / {VL} = {=PL/VL:2} A, I<sub>M</sub> = {PM} / {VM} = {=PM/VM:2} A.", "Ein leistungsstärkeres Gerät zieht nicht immer mehr Strom; bei niedriger Spannung braucht man für dieselbe Leistung mehr Strom."],
        },
      },
    ],
  });

  // ---------- 5) Yazılı: mutfak hattında sigorta ve topraklama (MEB yazılı biçimi, zor) ----------
  QB.add({
    id: "yazili-elektrik-mutfak-sigorta-topraklama",
    subject: "fizik", topic: "elektrik", grade: 10, level: 3,
    outcome: "FİZ.10.3.6",
    skills: ["hesap", "gerekce"],
    vars: {
      P1: { values: [1210, 1936, 2200, 2420] },        // su ısıtıcısı (W)
      P2: { values: [770, 880, 990, 1100, 1320] },      // mikrodalga fırın (W)
      P3: { values: [110, 220, 330] },                  // buzdolabı (W)
      Is: { values: [10, 16, 20] },                     // sigorta (A)
      I1: "P1 / 220", R1: "220 * 220 / P1",
      It: "(P1 + P2 + P3) / 220",
      at: "It > Is",
    },
    where: ["abs(It - Is) >= 1", "P1 / 220 < Is"],
    text: T(
      "Bir evin 220 V'luk mutfak hattı {Is} A'lik bir sigortayla korunmaktadır. Hattaki prizler birbirine paralel bağlıdır. Prizlere gücü {P1} W olan bir su ısıtıcısı (kettle), {P2} W'lık bir mikrodalga fırın ve {P3} W'lık bir buzdolabı takılıdır. Cihazlar 220 V'ta etiketlerindeki güçle çalışmaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
      "The 220 V kitchen circuit of a house is protected by a {Is} A fuse. The sockets of the circuit are connected in parallel. A kettle of {P1} W, a microwave oven of {P2} W and a refrigerator of {P3} W are plugged in. At 220 V the devices work at their rated power. Answer the following questions.",
      "Der 220-V-Küchenstromkreis eines Hauses ist mit einer {Is}-A-Sicherung abgesichert. Die Steckdosen sind parallel geschaltet. Angeschlossen sind ein Wasserkocher mit {P1} W, eine Mikrowelle mit {P2} W und ein Kühlschrank mit {P3} W. Bei 220 V arbeiten die Geräte mit ihrer Nennleistung. Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 2, unit: "A", answer: "I1", decimals: 1,
        text: T("Su ısıtıcısından geçen akım kaç A'dir?", "What is the current through the kettle, in A?", "Wie groß ist der Strom durch den Wasserkocher in A?"),
        solution: T("P = V·I → I = {P1} / 220 = {I1} A", "P = V·I → I = {P1} / 220 = {I1} A", "P = U·I → I = {P1} / 220 = {I1} A"),
      },
      {
        kind: "number", points: 2, unit: "Ω", answer: "R1", decimals: 0,
        text: T("Su ısıtıcısının çalışırken direnci kaç Ω'dur?", "What is the resistance of the kettle while operating, in Ω?", "Wie groß ist der Widerstand des Wasserkochers im Betrieb in Ω?"),
        partial: [{ points: 1, text: T("R = V / I ya da R = V² / P bağıntısını yazar.", "Writes R = V / I or R = V² / P.", "Schreibt R = U / I oder R = U² / P.") }],
        solution: T("R = V / I = 220 / {I1} = {R1} Ω", "R = V / I = 220 / {I1} = {R1} Ω", "R = U / I = 220 / {I1} = {R1} Ω"),
      },
      {
        kind: "number", points: 2, unit: "A", answer: "It", decimals: 1,
        text: T("Üç cihaz aynı anda çalışırken hattan geçen toplam akım kaç A'dir?", "What is the total current in the circuit when all three devices run at the same time, in A?", "Wie groß ist der Gesamtstrom im Stromkreis, wenn alle drei Geräte gleichzeitig laufen, in A?"),
        partial: [{ points: 1, text: T("Paralel bağlı cihazların akımlarının toplandığını belirtir.", "States that the currents of parallel devices add up.", "Gibt an, dass sich die Ströme parallel geschalteter Geräte addieren.") }],
        solution: T("I = ({P1} + {P2} + {P3}) / 220 = {=P1+P2+P3} / 220 = {It} A", "I = ({P1} + {P2} + {P3}) / 220 = {=P1+P2+P3} / 220 = {It} A", "I = ({P1} + {P2} + {P3}) / 220 = {=P1+P2+P3} / 220 = {It} A"),
      },
      {
        kind: "select", points: 1,
        text: T("Üç cihaz aynı anda çalıştırılırsa sigorta atar mı?", "Does the fuse blow if all three devices run at the same time?", "Löst die Sicherung aus, wenn alle drei Geräte gleichzeitig laufen?"),
        options: [T("Evet, atar.", "Yes, it blows.", "Ja, sie löst aus."), T("Hayır, atmaz.", "No, it does not.", "Nein, sie löst nicht aus.")],
        answer: "if(at, 1, 2)",
        solution: T("{It} A {if:at|>|<} {Is} A → sigorta {if:at|atar|atmaz}.", "{It} A {if:at|>|<} {Is} A → the fuse {if:at|blows|does not blow}.", "{It} A {if:at|>|<} {Is} A → die Sicherung {if:at|löst aus|löst nicht aus}."),
      },
      {
        kind: "select", points: 1,
        text: T("Buzdolabı prizden çekilirse su ısıtıcısından geçen akım nasıl değişir?", "If the refrigerator is unplugged, how does the current through the kettle change?", "Wie ändert sich der Strom durch den Wasserkocher, wenn der Kühlschrank ausgesteckt wird?"),
        change: { before: "I1", after: "P1 / 220" },
        solution: T("Paralel kollarda her cihazın gerilimi yine 220 V'tur; su ısıtıcısının akımı değişmez (yalnız toplam akım azalır).", "In parallel branches each device still has 220 V; the kettle current does not change (only the total current decreases).", "In parallelen Zweigen liegt an jedem Gerät weiterhin 220 V; der Strom durch den Wasserkocher ändert sich nicht (nur der Gesamtstrom sinkt)."),
      },
      {
        kind: "text",
        text: T(
          "Sigorta hatta nasıl bağlanır ve neden? Su ısıtıcısının metal gövdesi neden topraklama hattına bağlanır? Açıklayınız.",
          "How is the fuse connected in the circuit and why? Why is the metal body of the kettle connected to the earth wire? Explain.",
          "Wie ist die Sicherung im Stromkreis geschaltet und warum? Warum ist das Metallgehäuse des Wasserkochers mit dem Schutzleiter verbunden? Erkläre.",
        ),
        model: T(
          "Sigorta hatta seri bağlanır; böylece hattın toplam akımı ({It} A gibi) sigortadan geçer ve {Is} A'i aşınca devreyi keser, kabloların aşırı ısınıp yangın çıkarmasını önler. Gövde topraklanır: bir arızada faz teli gövdeye değerse akım, direnci çok küçük olan topraklama hattından toprağa akar; dokunan kişinin üzerinden geçmez ve sigorta/kaçak akım rölesi devreyi keser.",
          "The fuse is connected in series so that the whole current of the circuit (e.g. {It} A) passes through it; above {Is} A it breaks the circuit and prevents the cables from overheating and causing a fire. The body is earthed: if a live wire touches the body in a fault, the current flows to the ground through the low-resistance earth wire instead of through a person, and the fuse/RCD switches off the circuit.",
          "Die Sicherung ist in Reihe geschaltet, damit der gesamte Strom (z. B. {It} A) durch sie fließt; über {Is} A unterbricht sie den Stromkreis und verhindert, dass sich die Kabel überhitzen und ein Brand entsteht. Das Gehäuse ist geerdet: Berührt bei einem Fehler der Außenleiter das Gehäuse, fließt der Strom über den niederohmigen Schutzleiter zur Erde statt durch einen Menschen, und Sicherung/FI-Schalter schalten ab.",
        ),
        rubric: [
          { points: 1, text: T("Sigortanın seri bağlandığını ve toplam akımı sınırladığını belirtir.", "States that the fuse is in series and limits the total current.", "Gibt an, dass die Sicherung in Reihe liegt und den Gesamtstrom begrenzt.") },
          { points: 1, text: T("Aşırı akımın kabloları ısıtıp yangın riski oluşturduğunu belirtir.", "States that excess current heats the cables and causes a fire risk.", "Gibt an, dass zu großer Strom die Kabel erhitzt und Brandgefahr entsteht.") },
          { points: 2, text: T("Topraklamada kaçak akımın düşük dirençli yoldan toprağa aktığını ve insanı koruduğunu açıklar.", "Explains that with earthing the fault current flows to the ground through a low-resistance path and protects people.", "Erklärt, dass der Fehlerstrom bei Erdung über einen niederohmigen Weg zur Erde fließt und Menschen schützt.") },
        ],
      },
    ],
    // Kurgular: farklı mekânda paralel hat, sigorta ve güvenlik (aynı ölçme yapısı, farklı cihaz ve açıklama sorusu).
    scenarios: (() => {
      const mk = (o) => ({
        vars: { P1: { values: o.p1 }, P2: { values: o.p2 }, P3: { values: o.p3 }, Is: { values: o.is }, I1: "P1 / 220", R1: "220 * 220 / P1", It: "(P1 + P2 + P3) / 220", at: "It > Is" },
        where: ["abs(It - Is) >= 1", "P1 / 220 < Is"],
        text: o.text,
        parts: [
          { text: T(o.d1[0] + " geçen akım kaç A'dir?", "What is the current through the " + o.d1[1] + ", in A?", "Wie groß ist der Strom durch " + o.d1[2] + " in A?") },
          { text: T(o.d1[3] + " çalışırken direnci kaç Ω'dur?", "What is the resistance of the " + o.d1[1] + " while operating, in Ω?", "Welchen Widerstand in Ω hat " + o.d1[2].replace(/^den /, "der ") + " im Betrieb?") },
          { text: T("Üç cihaz aynı anda çalışırken hattan geçen toplam akım kaç A'dir?", "What is the total current in the line when all three devices run at the same time, in A?", "Wie groß ist der Gesamtstrom in der Leitung, wenn alle drei Geräte gleichzeitig laufen, in A?") },
          {},
          {
            text: T(o.d3[0] + " fişi çekilirse " + o.d1[4] + " geçen akım nasıl değişir?", "If the " + o.d3[1] + " is unplugged, how does the current through the " + o.d1[1] + " change?", "Wie ändert sich der Strom durch " + o.d1[2] + ", wenn " + o.d3[2] + " ausgesteckt wird?"),
            solution: T("Paralel kollarda her cihazın gerilimi yine 220 V'tur; " + o.d1[5] + " akımı değişmez (yalnız toplam akım azalır).", "In parallel branches each device still has 220 V; the current through the " + o.d1[1] + " does not change (only the total current decreases).", "In parallelen Zweigen liegt an jedem Gerät weiterhin 220 V; der Strom durch " + o.d1[2] + " ändert sich nicht (nur der Gesamtstrom sinkt)."),
          },
          { text: o.q, model: o.model, rubric: o.rubric },
        ],
      });
      return [
        {}, // 1: mutfak (ana şablon)
        mk({ // 2: banyo hattı
          p1: [968, 1210, 1936], p2: [1100, 1320, 1540], p3: [110, 220], is: [10, 16],
          d1: ["Saç kurutma makinesinden", "hair dryer", "den Haartrockner", "Saç kurutma makinesinin", "saç kurutma makinesinden", "saç kurutma makinesinin"],
          d3: ["Aydınlatma lambasının", "light", "die Leuchte"],
          text: T(
            "Bir evin 220 V'luk banyo hattı {Is} A'lik bir sigortayla korunmaktadır; hattaki prizler birbirine paraleldir. Hatta gücü {P1} W olan bir saç kurutma makinesi, {P2} W'lık bir çamaşır makinesi ve toplam {P3} W'lık aydınlatma bağlıdır. Cihazlar 220 V'ta etiket güçleriyle çalışmaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
            "The 220 V bathroom circuit of a house is protected by a {Is} A fuse; its sockets are in parallel. A hair dryer of {P1} W, a washing machine of {P2} W and lighting totalling {P3} W are connected. At 220 V the devices work at their rated power. Answer the following questions.",
            "Der 220-V-Badstromkreis eines Hauses ist mit einer {Is}-A-Sicherung abgesichert; die Steckdosen sind parallel. Angeschlossen sind ein Haartrockner mit {P1} W, eine Waschmaschine mit {P2} W und Beleuchtung mit zusammen {P3} W. Bei 220 V arbeiten die Geräte mit ihrer Nennleistung. Beantworte die folgenden Fragen."),
          q: T("Banyodaki prizlerde topraklama ve kaçak akım rölesi neden özellikle önemlidir? Islak elle saç kurutma makinesine dokunmak neden tehlikelidir? Açıklayınız.", "Why are earthing and a residual-current device especially important for bathroom sockets? Why is it dangerous to touch a hair dryer with wet hands? Explain.", "Warum sind Erdung und FI-Schutzschalter bei Badsteckdosen besonders wichtig? Warum ist es gefährlich, einen Haartrockner mit nassen Händen anzufassen? Erkläre."),
          model: T("Islak deri ve su, vücudun direncini çok düşürür; aynı gerilimde vücuttan geçebilecek akım büyür ve küçük bir kaçak bile tehlikeli olur. Topraklama, arızada gövdeye gelen akımı direnci küçük topraklama hattından toprağa iletir; kaçak akım rölesi giden ve dönen akım arasındaki farkı ({It} A'lik hatta birkaç mA bile) algılayıp devreyi çok kısa sürede keser.", "Wet skin and water greatly lower the body's resistance; at the same voltage a larger current could flow through the body, so even a small leak is dangerous. Earthing carries a fault current from the casing to the ground through the low-resistance earth wire; the RCD detects the difference between outgoing and returning current (even a few mA on a line carrying {It} A) and switches off very quickly.", "Nasse Haut und Wasser senken den Körperwiderstand stark; bei gleicher Spannung könnte ein größerer Strom durch den Körper fließen, schon ein kleiner Fehlerstrom ist gefährlich. Die Erdung leitet einen Fehlerstrom vom Gehäuse über den niederohmigen Schutzleiter zur Erde; der FI-Schalter erkennt den Unterschied zwischen hin- und rückfließendem Strom (schon wenige mA bei {It} A) und schaltet sehr schnell ab."),
          rubric: [
            { points: 1, text: T("Islaklığın vücut direncini düşürüp akımı artırdığını belirtir.", "States that wetness lowers body resistance and raises the current.", "Gibt an, dass Nässe den Körperwiderstand senkt und den Strom erhöht.") },
            { points: 1, text: T("Topraklamanın kaçak akımı düşük dirençli yoldan toprağa ilettiğini açıklar.", "Explains that earthing carries the fault current to the ground through a low-resistance path.", "Erklärt, dass die Erdung den Fehlerstrom über einen niederohmigen Weg zur Erde leitet.") },
            { points: 2, text: T("Kaçak akım rölesinin giden-dönen akım farkını algılayıp devreyi kestiğini açıklar.", "Explains that the RCD senses the difference between outgoing and returning current and cuts the circuit.", "Erklärt, dass der FI-Schalter die Differenz von Hin- und Rückstrom erkennt und abschaltet.") },
          ],
        }),
        mk({ // 3: oturma odası, çoklu priz
          p1: [1936, 2200, 2420], p2: [880, 1100, 1210], p3: [110, 220, 330], is: [10, 16],
          d1: ["Elektrikli sobadan", "electric heater", "den Heizlüfter", "Elektrikli sobanın", "elektrikli sobadan", "elektrikli sobanın"],
          d3: ["Televizyonun", "television", "der Fernseher"],
          text: T(
            "Bir oturma odasında 220 V'luk tek bir prize çoklu priz (uzatma) takılmış; bu hat {Is} A'lik sigortayla korunmaktadır. Çoklu prize gücü {P1} W olan bir elektrikli soba, {P2} W'lık bir ütü ve {P3} W'lık bir televizyon takılıdır; cihazlar birbirine paraleldir ve 220 V'ta etiket güçleriyle çalışmaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a living room a multi-socket extension is plugged into a single 220 V socket; this line is protected by a {Is} A fuse. An electric heater of {P1} W, an iron of {P2} W and a television of {P3} W are plugged into it; the devices are in parallel and work at their rated power at 220 V. Answer the following questions.",
            "In einem Wohnzimmer steckt eine Mehrfachsteckdose in einer einzigen 220-V-Steckdose; die Leitung ist mit {Is} A abgesichert. Daran hängen ein Heizlüfter mit {P1} W, ein Bügeleisen mit {P2} W und ein Fernseher mit {P3} W; die Geräte sind parallel und arbeiten bei 220 V mit Nennleistung. Beantworte die folgenden Fragen."),
          q: T("Yüksek güçlü cihazları aynı çoklu prize takmak neden yangın riski oluşturur? Atan sigortanın yerine kalın bir tel bağlamak neden tehlikelidir? Açıklayınız.", "Why does plugging high-power devices into the same multi-socket create a fire risk? Why is it dangerous to replace a blown fuse with a thick wire? Explain.", "Warum entsteht Brandgefahr, wenn leistungsstarke Geräte an derselben Mehrfachsteckdose hängen? Warum ist es gefährlich, eine ausgelöste Sicherung durch einen dicken Draht zu ersetzen? Erkläre."),
          model: T("Paralel cihazların akımları toplanır; çoklu prizin ve duvardaki prizin tellerinden {It} A gibi büyük bir akım geçer. Tellerde açığa çıkan ısı I² · R ile arttığı için kablo ve priz aşırı ısınıp eriyebilir, yangın çıkabilir. Sigorta bu akım sınırı aşılınca devreyi keser; yerine kalın tel konursa devre kesilmez, aşırı akım sürer ve kablolar yanabilir.", "The currents of parallel devices add, so a large current such as {It} A flows through the wires of the multi-socket and the wall socket. The heat in the wires grows as I² · R, so cables and sockets can overheat, melt and start a fire. The fuse breaks the circuit above its limit; a thick wire in its place never breaks, the overcurrent continues and the cables can burn.", "Die Ströme paralleler Geräte addieren sich; durch die Adern der Mehrfachsteckdose und der Wandsteckdose fließt ein großer Strom wie {It} A. Die Wärme in den Adern wächst mit I² · R, Kabel und Steckdosen können überhitzen, schmelzen und einen Brand auslösen. Die Sicherung unterbricht über ihrem Grenzwert; ein dicker Draht unterbricht nie, der Überstrom bleibt und die Kabel können brennen."),
          rubric: [
            { points: 1, text: T("Paralel cihaz akımlarının toplandığını belirtir.", "States that the currents of parallel devices add up.", "Gibt an, dass sich die Ströme paralleler Geräte addieren.") },
            { points: 1, text: T("Büyük akımın kabloları ısıtıp yangın riski oluşturduğunu açıklar.", "Explains that a large current heats the cables and causes a fire risk.", "Erklärt, dass großer Strom die Kabel erhitzt und Brandgefahr erzeugt.") },
            { points: 2, text: T("Kalın telin devreyi kesmediğini, korumanın ortadan kalktığını açıklar.", "Explains that a thick wire never breaks the circuit, so the protection is lost.", "Erklärt, dass ein dicker Draht nie unterbricht und der Schutz verloren geht.") },
          ],
        }),
        mk({ // 4: okul laboratuvarı
          p1: [968, 1100, 1210], p2: [1320, 1540, 1760], p3: [220, 330, 440], is: [16, 20],
          d1: ["Su banyosu ısıtıcısından", "water-bath heater", "den Wasserbad-Erhitzer", "Su banyosu ısıtıcısının", "su banyosu ısıtıcısından", "su banyosu ısıtıcısının"],
          d3: ["Projeksiyon cihazının", "projector", "der Projektor"],
          text: T(
            "Bir okul laboratuvarının 220 V'luk hattı {Is} A'lik bir sigortayla korunmaktadır; hattaki prizler birbirine paraleldir. Hatta gücü {P1} W olan bir su banyosu ısıtıcısı, {P2} W'lık bir kurutma fırını (etüv) ve {P3} W'lık bir projeksiyon cihazı bağlıdır. Cihazlar 220 V'ta etiket güçleriyle çalışmaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
            "The 220 V line of a school laboratory is protected by a {Is} A fuse; its sockets are in parallel. A water-bath heater of {P1} W, a drying oven of {P2} W and a projector of {P3} W are connected. At 220 V the devices work at their rated power. Answer the following questions.",
            "Die 220-V-Leitung eines Schullabors ist mit einer {Is}-A-Sicherung abgesichert; die Steckdosen sind parallel. Angeschlossen sind ein Wasserbad-Erhitzer mit {P1} W, ein Trockenschrank mit {P2} W und ein Projektor mit {P3} W. Bei 220 V arbeiten die Geräte mit ihrer Nennleistung. Beantworte die folgenden Fragen."),
          q: T("Sigorta neden hatta seri bağlanır? Sık sık atan bir sigortanın yerine daha büyük akım değerli bir sigorta takmak neden doğru bir çözüm değildir? Açıklayınız.", "Why is the fuse connected in series in the line? Why is replacing a fuse that often blows with one of a higher current rating not a proper solution? Explain.", "Warum ist die Sicherung in Reihe geschaltet? Warum ist es keine richtige Lösung, eine häufig auslösende Sicherung durch eine mit höherem Nennstrom zu ersetzen? Erkläre."),
          model: T("Sigorta seri bağlanır ki hattın toplam akımının tamamı ({It} A gibi) ondan geçsin ve sınır aşılınca hattın tümünü kessin. Kablolar belirli bir akıma göre seçilmiştir; daha büyük değerli sigorta, kabloların taşıyabileceğinden büyük akıma izin verir, kablolar ısınıp yangın çıkarabilir. Doğru çözüm yükü azaltmak ya da cihazları ayrı sigortalı hatlara dağıtmaktır.", "The fuse is in series so that the whole current of the line (e.g. {It} A) passes through it and the whole line is cut when the limit is exceeded. The cables are chosen for a certain current; a higher-rated fuse lets through more current than the cables can carry, so they may overheat and start a fire. The right fix is to reduce the load or spread the devices over separately fused lines.", "Die Sicherung liegt in Reihe, damit der gesamte Strom der Leitung (z. B. {It} A) durch sie fließt und bei Überschreitung die ganze Leitung abgeschaltet wird. Die Kabel sind für einen bestimmten Strom ausgelegt; eine größere Sicherung lässt mehr Strom zu, als die Kabel tragen können, sie können überhitzen und brennen. Richtig ist, die Last zu verringern oder die Geräte auf getrennt abgesicherte Leitungen zu verteilen."),
          rubric: [
            { points: 1, text: T("Sigortanın seri bağlandığını ve toplam akımın ondan geçtiğini belirtir.", "States that the fuse is in series and carries the total current.", "Gibt an, dass die Sicherung in Reihe liegt und den Gesamtstrom führt.") },
            { points: 2, text: T("Büyük değerli sigortanın kablo kapasitesini aşan akıma izin verip yangın riski yarattığını açıklar.", "Explains that a higher-rated fuse allows more current than the cable can carry and creates a fire risk.", "Erklärt, dass eine größere Sicherung mehr Strom zulässt, als das Kabel verträgt, und Brandgefahr entsteht.") },
            { points: 1, text: T("Yükü azaltma ya da hatları ayırma gibi doğru bir çözüm önerir.", "Suggests a proper fix such as reducing the load or splitting the lines.", "Schlägt eine richtige Lösung vor, etwa Last verringern oder Leitungen aufteilen.") },
          ],
        }),
        mk({ // 5: kafe tezgâhı
          p1: [1936, 2200, 2420], p2: [968, 1210, 1320], p3: [110, 220], is: [16, 20],
          d1: ["Semaverden", "tea urn", "den Teekessel", "Semaverin", "semaverden", "semaverin"],
          d3: ["Kasa bilgisayarının", "till computer", "der Kassencomputer"],
          text: T(
            "Bir kafenin tezgâhındaki 220 V'luk hat {Is} A'lik bir sigortayla korunmaktadır; prizler birbirine paraleldir. Hatta gücü {P1} W olan bir semaver, {P2} W'lık bir tost makinesi ve {P3} W'lık bir kasa bilgisayarı bağlıdır. Cihazlar 220 V'ta etiket güçleriyle çalışmaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
            "The 220 V line at a café counter is protected by a {Is} A fuse; the sockets are in parallel. A tea urn of {P1} W, a toaster of {P2} W and a till computer of {P3} W are connected. At 220 V the devices work at their rated power. Answer the following questions.",
            "Die 220-V-Leitung an der Theke eines Cafés ist mit einer {Is}-A-Sicherung abgesichert; die Steckdosen sind parallel. Angeschlossen sind ein Teekessel mit {P1} W, ein Sandwichtoaster mit {P2} W und ein Kassencomputer mit {P3} W. Bei 220 V arbeiten die Geräte mit ihrer Nennleistung. Beantworte die folgenden Fragen."),
          q: T("Semaverin metal gövdesi neden topraklanır? Topraklama kablosu kopmuşken faz teli gövdeye değerse gövdeye dokunan kişi için ne olur? Açıklayınız.", "Why is the metal body of the tea urn earthed? If the earth wire is broken and the live wire touches the body, what happens to a person who touches it? Explain.", "Warum ist das Metallgehäuse des Teekessels geerdet? Was passiert einer Person, die das Gehäuse berührt, wenn der Schutzleiter unterbrochen ist und der Außenleiter das Gehäuse berührt? Erkläre."),
          model: T("Topraklama, gövdeyi direnci çok küçük bir yolla toprağa bağlar; arızada faz teli gövdeye değerse büyük akım bu yoldan toprağa akar, sigorta ya da kaçak akım rölesi devreyi keser ve gövde tehlikeli gerilimde kalmaz. Topraklama kopuksa gövde 220 V'a yakın bir gerilimde kalır; dokunan kişinin vücudu akımın toprağa giden yolu olur ve elektrik çarpması yaşanır.", "Earthing connects the body to the ground through a very low-resistance path; if the live wire touches the body in a fault, a large current flows to the ground this way, the fuse or RCD cuts the circuit and the body does not stay at a dangerous voltage. If the earth wire is broken, the body stays near 220 V; a person touching it becomes the path to the ground and gets an electric shock.", "Die Erdung verbindet das Gehäuse über einen sehr niederohmigen Weg mit der Erde; berührt bei einem Fehler der Außenleiter das Gehäuse, fließt ein großer Strom dorthin ab, Sicherung oder FI-Schalter schalten ab und das Gehäuse bleibt nicht unter gefährlicher Spannung. Ist der Schutzleiter unterbrochen, liegt das Gehäuse bei fast 220 V; wer es berührt, wird zum Weg zur Erde und erhält einen Stromschlag."),
          rubric: [
            { points: 1, text: T("Topraklamanın gövdeyi düşük dirençli yolla toprağa bağladığını belirtir.", "States that earthing connects the body to the ground through a low-resistance path.", "Gibt an, dass die Erdung das Gehäuse niederohmig mit der Erde verbindet.") },
            { points: 1, text: T("Arızada sigortanın/rölenin devreyi kestiğini belirtir.", "States that the fuse/RCD cuts the circuit in a fault.", "Gibt an, dass Sicherung/FI bei einem Fehler abschalten.") },
            { points: 2, text: T("Topraklama kopukken akımın dokunan kişinin üzerinden toprağa geçtiğini açıklar.", "Explains that with a broken earth wire the current passes to the ground through the person.", "Erklärt, dass bei unterbrochenem Schutzleiter der Strom über die Person zur Erde fließt.") },
          ],
        }),
      ];
    })(),
  });

  QB.solve({
    "fiz10-elektrik-ampermetre-uretec-gerilimi": {
      tr: [
        "R<sub>2</sub> ile R<sub>3</sub> paraleldir, gerilimleri eşittir: V<sub>23</sub> = I<sub>3</sub>·R<sub>3</sub> = {I3} · {R3} = {V23} V.",
        "I<sub>2</sub> = V<sub>23</sub> / R<sub>2</sub> = {V23} / {R2} = {I2} A; ana kol akımı I = I<sub>2</sub> + I<sub>3</sub> = {I2} + {I3} = {I} A (bu akım R<sub>1</sub>'den geçer).",
        "V = I·R<sub>1</sub> + V<sub>23</sub> = {I} · {R1} + {V23} = {V:1} V. (Sık hata: ana akımı ampermetrenin gösterdiği {I3} A sanmak.)",
      ],
      en: [
        "R<sub>2</sub> and R<sub>3</sub> are in parallel and have the same voltage: V<sub>23</sub> = I<sub>3</sub>·R<sub>3</sub> = {I3} · {R3} = {V23} V.",
        "I<sub>2</sub> = V<sub>23</sub> / R<sub>2</sub> = {V23} / {R2} = {I2} A; main current I = I<sub>2</sub> + I<sub>3</sub> = {I2} + {I3} = {I} A (it flows through R<sub>1</sub>).",
        "V = I·R<sub>1</sub> + V<sub>23</sub> = {I} · {R1} + {V23} = {V:1} V. (Common mistake: taking the ammeter reading {I3} A as the main current.)",
      ],
      de: [
        "R<sub>2</sub> und R<sub>3</sub> sind parallel und haben dieselbe Spannung: U<sub>23</sub> = I<sub>3</sub>·R<sub>3</sub> = {I3} · {R3} = {V23} V.",
        "I<sub>2</sub> = U<sub>23</sub> / R<sub>2</sub> = {V23} / {R2} = {I2} A; Gesamtstrom I = I<sub>2</sub> + I<sub>3</sub> = {I2} + {I3} = {I} A (er fließt durch R<sub>1</sub>).",
        "U = I·R<sub>1</sub> + U<sub>23</sub> = {I} · {R1} + {V23} = {V:1} V. (Häufiger Fehler: die Anzeige {I3} A für den Gesamtstrom halten.)",
      ],
    },
    "fiz10-elektrik-iv-grafik-seri-paralel": {
      tr: [
        "Grafikten R = V / I: R<sub>X</sub> = {V0} / {IX} = {RX} Ω, R<sub>Y</sub> = {V0} / {IY} = {RY} Ω (eğimi küçük olanın direnci büyüktür).",
        "{if:p|Paralelde her iletkenin gerilimi {Vb} V'tur: I = {Vb} / {RX} + {Vb} / {RY} = {=Vb/RX:2} + {=Vb/RY:2}|Seride R<sub>eş</sub> = {RX} + {RY} = {=RX+RY} Ω: I = {Vb} / {=RX+RY}} = {I:2} A.",
      ],
      en: [
        "From the graph R = V / I: R<sub>X</sub> = {V0} / {IX} = {RX} Ω, R<sub>Y</sub> = {V0} / {IY} = {RY} Ω (the smaller slope means the larger resistance).",
        "{if:p|In parallel each conductor has {Vb} V: I = {Vb} / {RX} + {Vb} / {RY} = {=Vb/RX:2} + {=Vb/RY:2}|In series R<sub>eq</sub> = {RX} + {RY} = {=RX+RY} Ω: I = {Vb} / {=RX+RY}} = {I:2} A.",
      ],
      de: [
        "Aus dem Diagramm R = U / I: R<sub>X</sub> = {V0} / {IX} = {RX} Ω, R<sub>Y</sub> = {V0} / {IY} = {RY} Ω (kleinere Steigung bedeutet größeren Widerstand).",
        "{if:p|Parallel liegt an jedem Leiter {Vb} V: I = {Vb} / {RX} + {Vb} / {RY} = {=Vb/RX:2} + {=Vb/RY:2}|In Reihe R<sub>ges</sub> = {RX} + {RY} = {=RX+RY} Ω: I = {Vb} / {=RX+RY}} = {I:2} A.",
      ],
    },
    "fiz10-elektrik-pil-seri-paralel-yargi": {
      tr: [
        "I. Seri bağlı pillerin gerilimleri toplanır: V<sub>K</sub> = {n} · 1,5 = {=n*1.5} V → I<sub>K</sub> = {=n*1.5} / {R} = {IK} A → I {if:s1|doğru|yanlış}.",
        "II. Paralel bağlı özdeş pillerin toplam gerilimi bir pilinki kadardır: V<sub>L</sub> = 1,5 V → I<sub>L</sub> = {IL} A = I<sub>K</sub> / {n} → II {if:s2|doğru|yanlış}.",
        "III. K'de her pilden {IK} A, L'de her pilden {IL} / {n} = {=IL/n:3} A geçer; L'deki piller daha uzun dayanır → III {if:s3|doğru|yanlış}.",
      ],
      en: [
        "I. The voltages of cells in series add up: V<sub>K</sub> = {n} · 1.5 = {=n*1.5} V → I<sub>K</sub> = {=n*1.5} / {R} = {IK} A → I is {if:s1|true|false}.",
        "II. Identical cells in parallel give the voltage of one cell: V<sub>L</sub> = 1.5 V → I<sub>L</sub> = {IL} A = I<sub>K</sub> / {n} → II is {if:s2|true|false}.",
        "III. In K each cell carries {IK} A, in L each cell carries {IL} / {n} = {=IL/n:3} A; the cells in L last longer → III is {if:s3|true|false}.",
      ],
      de: [
        "I. Die Spannungen in Reihe geschalteter Zellen addieren sich: U<sub>K</sub> = {n} · 1,5 = {=n*1.5} V → I<sub>K</sub> = {=n*1.5} / {R} = {IK} A → I ist {if:s1|richtig|falsch}.",
        "II. Gleiche Zellen parallel liefern die Spannung einer Zelle: U<sub>L</sub> = 1,5 V → I<sub>L</sub> = {IL} A = I<sub>K</sub> / {n} → II ist {if:s2|richtig|falsch}.",
        "III. In K fließt durch jede Zelle {IK} A, in L durch jede Zelle {IL} / {n} = {=IL/n:3} A; die Zellen in L halten länger → III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz10-elektrik-uc-devre-akim-siralama": {
      tr: [
        "Gerilimler eşit olduğundan I = V / R<sub>eş</sub>: eşdeğer direnci küçük olan devre büyük akım çeker.",
        "K (seri): {a} + {b} = {RK} Ω; L (paralel): {c} · {d} / ({c} + {d}) = {RL:2} Ω; M: {e} + {g} / 2 = {RM:2} Ω.",
        "Akımlar eşdeğer dirençlerle ters orantılı sıralanır. (Sık yanılgılar: paralel dirençleri toplamak; yalnız direnç sayısına bakmak.)",
      ],
      en: [
        "The voltages are equal, so I = V / R<sub>eq</sub>: the circuit with the smaller equivalent resistance draws the larger current.",
        "K (series): {a} + {b} = {RK} Ω; L (parallel): {c} · {d} / ({c} + {d}) = {RL:2} Ω; M: {e} + {g} / 2 = {RM:2} Ω.",
        "The currents are in the reverse order of the equivalent resistances. (Common misconceptions: adding parallel resistances; looking only at the number of resistors.)",
      ],
      de: [
        "Die Spannungen sind gleich, also I = U / R<sub>ges</sub>: Die Schaltung mit dem kleineren Ersatzwiderstand zieht den größeren Strom.",
        "K (Reihe): {a} + {b} = {RK} Ω; L (parallel): {c} · {d} / ({c} + {d}) = {RL:2} Ω; M: {e} + {g} / 2 = {RM:2} Ω.",
        "Die Ströme sind umgekehrt zu den Ersatzwiderständen geordnet. (Häufige Irrtümer: Parallelwiderstände addieren; nur die Anzahl der Widerstände betrachten.)",
      ],
    },
  });
})();
