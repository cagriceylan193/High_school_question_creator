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
        f.line(xr, yt, xr, 58), f.circle(xr, 72, 13), f.text(xr, 72, "A", { cls: "b" }), f.line(xr, 85, xr, 95),
        f.resistor(xr, 95, xr, 160, "R_3 = " + f.$("R3") + " Ω"), f.line(xr, 160, xr, yb),
        f.line(xr, yb, xm, yb), f.line(xm, yb, 150, yb), f.battery(150, yb, 70, yb, ""), f.line(70, yb, xl, yb), f.line(xl, yb, xl, yt),
        f.text(110, yb + 24, "V = ?"),
      );
      return s;
    },
  });

  // ---------- 2) Akım–gerilim grafiği: iki iletken seri ya da paralel bağlanınca ana akım (grafikli) ----------
  // R = V/I (grafiğin eğiminin tersi) ; seri: I = V/(R_X + R_Y) ; paralel: I = V/R_X + V/R_Y
  add({
    id: "fiz10-elektrik-iv-grafik-seri-paralel", level: 2,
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
        f.text(X(v.V0 * k) + 10, Y(v.IY * k), "Y", { cls: "b", a: "start" }),
        f.text(X(v.V0 * k) + 10, Y(v.IX * k), "X", { cls: "b", a: "start" }),
      );
      return s;
    },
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
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["s1", "1 - s2", "s3"], ["1 - s1", "1 - s2", "1 - s3"]],
    },
    text: T(
      "Her birinin gerilimi 1,5 V olan, iç dirençleri önemsiz {n} özdeş pil ve direnci {R} Ω olan iki özdeş lamba ile iki düzenek kuruluyor. K düzeneğinde pillerin hepsi birbirine seri, L düzeneğinde ise hepsi birbirine paralel bağlanıp birer lambaya bağlanıyor. Lambaların dirençleri sabit olduğuna göre,",
      "Two arrangements are built with {n} identical cells of 1.5 V each (negligible internal resistance) and two identical lamps of {R} Ω. In arrangement K all cells are connected in series, in arrangement L all are connected in parallel; each arrangement lights one lamp. The resistances of the lamps are constant. Therefore,",
      "Mit {n} gleichen Zellen zu je 1,5 V (vernachlässigbarer Innenwiderstand) und zwei gleichen Lampen mit {R} Ω werden zwei Anordnungen gebaut. In Anordnung K sind alle Zellen in Reihe, in Anordnung L alle parallel geschaltet; jede Anordnung betreibt eine Lampe. Die Widerstände der Lampen sind konstant. Damit gilt:",
    ),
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
