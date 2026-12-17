// FİZİK · manyetizma (sınıf alanı 10; Maarif 11 · FİZ.11.2.x) — K14 aile-106 (#182): açık uçlu kalıp.
//   yazili-manyetizma-paralel-tel-kuvvet (10, orta): paralel iki uzun telin birbirine uyguladığı manyetik kuvvet.
//     B = 2·10⁻⁷·I₁ / d, F = B·I₂·L; aynı yönlü akımlar çeker, zıt yönlüler iter; F ∝ 1/d (1/d² değil).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile106.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- yazili-manyetizma-paralel-tel-kuvvet (10, orta) ----------
  {
    const { FC, L3 } = QB.ORTAK;
    const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
    // İki yatay paralel tel (üstte 1, altta 2). yon: 1 aynı yönlü, −1 zıt yönlü. Uzaklık ölçekli değildir; değer etikette.
    function teller(f, s, v, o) {
      const x1 = o.x1 || 50, x2 = o.x2 || 290, y1 = o.y1 || 70, y2 = o.y2 || 120;
      s.add(f.akimTeli(x1, y1, x2, y1, { et: o.et1 || "I₁ = " + f.n(o.I1 != null ? o.I1 : v.I1) + " A", off: -14 }));
      s.add(o.yon === 1 ? f.akimTeli(x1, y2, x2, y2, { et: o.et2 || "I₂ = " + f.n(o.I2 != null ? o.I2 : v.I2) + " A", off: 16 })
        : f.akimTeli(x2, y2, x1, y2, { et: o.et2 || "I₂ = " + f.n(o.I2 != null ? o.I2 : v.I2) + " A", off: -16 }));
      s.add(f.dimV(o.dx || x2 + 18, y1, y2, "d = " + f.n(v.d) + " cm", false, true));
      return { x1, x2, y1, y2 };
    }
    const Lolcu = (f, s, xa, xb, y, v) => s.add(f.dimH(xa, xb, y, "L = " + f.n(v.L) + " m", true, true));

    // k1 laboratuvar: iki ayak arasında gerilmiş iki paralel tel, akımlar aynı yönlü
    function labFig(f, v) {
      const s = f.svg(400, 210);
      s.add(f.rect(36, 52, 10, 128, "obj"), f.rect(294, 52, 10, 128, "obj"), f.line(20, 180, 320, 180, "ln"));
      const g = teller(f, s, v, { yon: 1, x1: 46, x2: 294, y1: 76, y2: 124, dx: 318 });
      Lolcu(f, s, 110, 230, g.y2 + 36, v);
      s.add(et(f, 170, 202, FC(f, "akımlar aynı yönlü", "currents in the same direction", "Ströme gleichsinnig"), { cls: "mut" }));
      return s;
    }
    // k2 uzatma kablosu: kılıf içinde gidiş-dönüş iletkenleri (zıt yönlü, aynı akım)
    function kabloFig(f, v) {
      const s = f.svg(400, 200);
      s.add(f.rect(40, 50, 260, 98, "ghost"), f.rect(6, 70, 34, 58, "obj"), et(f, 26, 162, FC(f, "fiş", "plug", "Stecker"), { cls: "mut" }));
      const g = teller(f, s, v, { yon: -1, dx: 322, x1: 50, x2: 290, y1: 80, y2: 118, et1: "I = " + f.n(v.I) + " A", et2: "I = " + f.n(v.I) + " A" });
      Lolcu(f, s, 100, 240, g.y2 + 40, v);
      s.add(et(f, 170, 32, FC(f, "uzatma kablosu (iki iletken)", "extension cable (two conductors)", "Verlängerungskabel (zwei Leiter)"), { cls: "mut" }));
      return s;
    }
    // k3 takviye kabloları: iki akü arasında yan yana iki kablo (zıt yönlü, aynı akım)
    function takviyeFig(f, v) {
      const s = f.svg(420, 200);
      s.add(f.rect(8, 64, 40, 70, "obj"), f.rect(292, 64, 40, 70, "obj"));
      s.add(et(f, 28, 150, FC(f, "akü 1", "battery 1", "Batterie 1"), { cls: "mut" }), et(f, 312, 150, FC(f, "akü 2", "battery 2", "Batterie 2"), { cls: "mut" }));
      const g = teller(f, s, v, { yon: -1, dx: 350, x1: 48, x2: 292, y1: 80, y2: 118, et1: "I = " + f.n(v.I) + " A", et2: "I = " + f.n(v.I) + " A" });
      Lolcu(f, s, 110, 230, g.y2 + 40, v);
      return s;
    }
    // k4 akım terazisi: alttaki sabit telin üstünde, kütlesi m olan hafif tel parçası (zıt yönlü akım)
    function teraziFig(f, v) {
      const s = f.svg(360, 210);
      s.add(f.rect(40, 150, 260, 10, "obj"), f.line(110, 130, 110, 150, "ln"), f.line(230, 130, 230, 150, "ln"));
      const g = teller(f, s, v, { yon: -1, x1: 110, x2: 230, y1: 82, y2: 130, et1: "I₂ = " + f.n(v.I2) + " A", et2: "I₁ = " + f.n(v.I1) + " A" });
      s.add(f.arrow(218, 74, 218, 40, "acc", 8), et(f, 226, 44, "F", { a: "start", cls: "b" }), et(f, 102, 86, "m = " + f.n(v.m) + " g", { a: "end" }));
      s.add(f.dimH(110, 230, 186, "L = " + f.n(v.L) + " m", true, true));
      return s;
    }
    // k5 doğru akım (HVDC) hattı: iki direk arasındaki açıklıkta gidiş-dönüş iletkenleri
    function hatFig(f, v) {
      const s = f.svg(420, 210);
      for (const x of [40, 300]) s.add(f.line(x, 50, x, 180, "ln thick"), f.line(x - 16, 60, x + 16, 60, "ln"), f.line(x - 16, 108, x + 16, 108, "ln"));
      s.add(f.line(20, 180, 320, 180, "ln"));
      const g = teller(f, s, v, { yon: -1, dx: 334, x1: 40, x2: 300, y1: 60, y2: 108, et1: "I = " + f.n(v.I) + " A", et2: "I = " + f.n(v.I) + " A" });
      Lolcu(f, s, 40, 300, 150, v);
      return s;
    }

    const yorum = {
      text: L3("Bir arkadaşınız “Teller arasındaki uzaklık iki katına çıkarılırsa aralarındaki manyetik kuvvet dörtte birine iner, çünkü bu kuvvet de elektrik kuvveti gibi uzaklığın karesiyle azalır. Üstelik teller her zaman birbirini çeker.” diyor. Bu görüşü 1. ve 2. maddelerdeki sonuçlarınızı kullanarak değerlendiriniz.",
        "A classmate says: “If the distance between the wires is doubled, the magnetic force between them drops to a quarter, because like the electric force it decreases with the square of the distance. Besides, the wires always attract each other.” Evaluate this view using your results from items 1 and 2.",
        "Ein Mitschüler sagt: „Verdoppelt man den Abstand der Drähte, sinkt die magnetische Kraft zwischen ihnen auf ein Viertel, denn wie die elektrische Kraft nimmt sie mit dem Quadrat des Abstands ab. Außerdem ziehen sich die Drähte immer an.“ Beurteile diese Aussage mit deinen Ergebnissen aus den Punkten 1 und 2."),
      model: L3("Katılmam. Uzun düz telin manyetik alanı B = 2·10⁻⁷·I / d'dir, uzaklıkla ters orantılıdır (karesiyle değil). Öbür tele etki eden kuvvet F = B·I·L olduğundan F de 1/d ile azalır: uzaklık iki katına çıkınca alan {A1:1} μT'dan {=A1/2:1} μT'ya, kuvvet de {A2:2} değerinden {=A2/2:2} değerine, yani yarıya iner, dörtte birine değil. Teller her zaman çekmez: akımlar aynı yönlüyse birbirini çeker, zıt yönlüyse iter. Kuvvetler eşit büyüklükte ve zıt yönlüdür (etki-tepki).",
        "I disagree. The magnetic field of a long straight wire is B = 2·10⁻⁷·I / d, inversely proportional to the distance (not to its square). The force on the other wire is F = B·I·L, so F also falls as 1/d: doubling the distance takes the field from {A1:1} μT to {=A1/2:1} μT and the force from {A2:2} to {=A2/2:2}, i.e. to one half, not one quarter. The wires do not always attract: with currents in the same direction they attract, with opposite currents they repel. The two forces are equal in size and opposite in direction (action and reaction).",
        "Ich stimme nicht zu. Das Magnetfeld eines langen geraden Drahtes ist B = 2·10⁻⁷·I / d, also umgekehrt proportional zum Abstand (nicht zu seinem Quadrat). Die Kraft auf den anderen Draht ist F = B·I·L, also nimmt auch F mit 1/d ab: bei doppeltem Abstand sinkt das Feld von {A1:1} μT auf {=A1/2:1} μT und die Kraft von {A2:2} auf {=A2/2:2}, also auf die Hälfte, nicht auf ein Viertel. Die Drähte ziehen sich nicht immer an: gleichsinnige Ströme ziehen sich an, gegensinnige stoßen sich ab. Beide Kräfte sind gleich groß und entgegengesetzt (Actio und Reactio)."),
      rubric: [
        { points: 2, text: L3("Kuvvetin 1/d ile azaldığını kendi sayılarıyla gösterir (yarıya iner).", "Shows with the numbers obtained that the force falls as 1/d (to one half).", "Zeigt mit den eigenen Zahlen, dass die Kraft mit 1/d abnimmt (auf die Hälfte).") },
        { points: 1, text: L3("Aynı yönlü akımların çektiğini, zıt yönlülerin ittiğini söyler.", "States that parallel currents in the same direction attract and opposite ones repel.", "Sagt, dass gleichsinnige Ströme sich anziehen und gegensinnige sich abstoßen.") },
        { points: 1, text: L3("İki tele etki eden kuvvetlerin eşit büyüklükte olduğunu belirtir.", "States that the forces on the two wires are equal in size.", "Gibt an, dass die Kräfte auf beide Drähte gleich groß sind.") },
      ],
    };

    QB.add({
      id: "yazili-manyetizma-paralel-tel-kuvvet", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
      aile: "manyetizma-paralel-tel-kuvvet", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.11.2.8",
      parts: [
        { kind: "number", points: 2, unit: "μT", answer: "A1", decimals: 1,
          text: L3("1. telin akımının 2. telin bulunduğu yerde oluşturduğu manyetik alan kaç μT'dır?", "What is the magnetic field produced by the current in wire 1 at the position of wire 2, in μT?", "Wie groß ist das Magnetfeld des Stroms in Draht 1 am Ort von Draht 2, in μT?"),
          partial: [{ points: 1, text: L3("Uzun düz telin alanı için B = 2·10⁻⁷·I / d bağıntısını yazar.", "Writes B = 2·10⁻⁷·I / d for the field of a long straight wire.", "Schreibt B = 2·10⁻⁷·I / d für das Feld eines langen geraden Drahtes.") }],
          solution: L3("B = 2·10⁻⁷·I₁ / d = 2·10⁻⁷·{I1} / {=d/100:3} = {A1:1} μT", "B = 2·10⁻⁷·I₁ / d = 2·10⁻⁷·{I1} / {=d/100:3} = {A1:1} μT", "B = 2·10⁻⁷·I₁ / d = 2·10⁻⁷·{I1} / {=d/100:3} = {A1:1} μT") },
        { kind: "number", points: 2, unit: "mN", answer: "A2", decimals: 2,
          text: L3("2. telin L uzunluğundaki parçasına etki eden manyetik kuvvet kaç mN'dur?", "What is the magnetic force on the length L of wire 2, in mN?", "Wie groß ist die magnetische Kraft auf das Stück der Länge L von Draht 2, in mN?"),
          partial: [{ points: 1, text: L3("F = B·I·L bağıntısını doğru birimlerle kurar.", "Sets up F = B·I·L with correct units.", "Stellt F = B·I·L mit richtigen Einheiten auf.") }],
          solution: L3("F = B·I₂·L = {=A1/1000000:6} T · {I2} A · {L} m = {=A2/1000:5} N = {A2:2} mN", "F = B·I₂·L = {=A1/1000000:6} T · {I2} A · {L} m = {=A2/1000:5} N = {A2:2} mN", "F = B·I₂·L = {=A1/1000000:6} T · {I2} A · {L} m = {=A2/1000:5} N = {A2:2} mN") },
        { kind: "number", points: 2, unit: "mN", answer: "A3", decimals: 2,
          text: L3("1. telin akımı 3 katına, teller arasındaki uzaklık 2 katına çıkarılırsa 2. telin aynı parçasına etki eden kuvvet kaç mN olur?", "If the current in wire 1 is tripled and the distance between the wires is doubled, what is the force on the same length of wire 2, in mN?", "Wenn der Strom in Draht 1 verdreifacht und der Abstand der Drähte verdoppelt wird, wie groß ist dann die Kraft auf dasselbe Stück von Draht 2, in mN?"),
          partial: [{ points: 1, text: L3("Kuvvetin I₁ ile doğru, d ile ters orantılı olduğunu yazar.", "Writes that the force is proportional to I₁ and inversely proportional to d.", "Schreibt, dass die Kraft proportional zu I₁ und umgekehrt proportional zu d ist.") }],
          solution: L3("F ∝ I₁ / d → F' = F·3 / 2 = {A2:2}·1,5 = {A3:2} mN", "F ∝ I₁ / d → F' = F·3 / 2 = {A2:2}·1.5 = {A3:2} mN", "F ∝ I₁ / d → F' = F·3 / 2 = {A2:2}·1,5 = {A3:2} mN") },
        Object.assign({ kind: "text", points: 4 }, yorum),
      ],
      scenarios: [
        { // k1 laboratuvar: aynı yönlü akımlar
          vars: { I1: { values: [10, 15, 20] }, I2: { values: [5, 8, 10] }, d: { values: [1, 2, 4] }, L: { values: [0.5, 1] },
            A1: "20 * I1 / d", A2: "0.02 * I1 * I2 * L / d", A3: "0.03 * I1 * I2 * L / d" },
          where: ["0.02 * I1 * I2 * L / d >= 0.2"],
          figure: (v, f) => labFig(f, v),
          text: L3("Bir laboratuvarda iki ayak arasına, aralarında d = {d} cm uzaklık olan iki uzun düz tel paralel olarak gerilmiştir. 1. telden I₁ = {I1} A, 2. telden aynı yönde I₂ = {I2} A akım geçmektedir. 2. telin L = {L} m uzunluğundaki orta parçası incelenmektedir. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a laboratory two long straight wires are stretched parallel between two stands, a distance d = {d} cm apart. Wire 1 carries a current I₁ = {I1} A and wire 2 carries I₂ = {I2} A in the same direction. The middle section of wire 2 of length L = {L} m is studied. Answer the following questions.",
            "In einem Labor sind zwischen zwei Stativen zwei lange gerade Drähte im Abstand d = {d} cm parallel gespannt. Draht 1 führt den Strom I₁ = {I1} A, Draht 2 in gleicher Richtung I₂ = {I2} A. Untersucht wird das mittlere Stück von Draht 2 mit der Länge L = {L} m. Beantworte die folgenden Fragen."),
        },
        { // k2 uzatma kablosu: gidiş-dönüş iletkenleri, kılıf inceltilince uzaklık değişir
          vars: { I: { values: [8, 10, 12] }, d: { values: [0.4, 0.5] }, L: { values: [2, 3] }, dp: { values: [0.2, 0.25] },
            I1: "I", I2: "I", A1: "20 * I / d", A2: "0.02 * I * I * L / d", A3: "0.02 * I * I * L / dp" },
          figure: (v, f) => kabloFig(f, v),
          text: L3("Bir ısıtıcı, uzatma kablosuyla prize bağlanmıştır. Kablonun içindeki iki iletken, merkezleri arasında d = {d} cm uzaklık olacak biçimde yan yana uzanır; akım birinden ısıtıcıya gider, öbüründen geri döner. Her iki iletkenden I = {I} A akım geçmektedir. Kablonun L = {L} m uzunluğundaki düz kısmı incelenmektedir. Buna göre aşağıdaki soruları cevaplayınız.",
            "A heater is connected to a socket with an extension cable. The two conductors inside the cable run side by side with d = {d} cm between their centres; the current goes to the heater along one and comes back along the other. Each conductor carries a current I = {I} A. The straight section of the cable of length L = {L} m is studied. Answer the following questions.",
            "Ein Heizgerät ist mit einem Verlängerungskabel an die Steckdose angeschlossen. Die beiden Leiter im Kabel verlaufen nebeneinander, ihre Mitten d = {d} cm voneinander entfernt; der Strom fließt in einem zum Heizgerät und im anderen zurück. Jeder Leiter führt den Strom I = {I} A. Untersucht wird das gerade Kabelstück der Länge L = {L} m. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Bir iletkenin akımının öbür iletkenin bulunduğu yerde oluşturduğu manyetik alan kaç μT'dır?", "What is the magnetic field produced by the current in one conductor at the position of the other, in μT?", "Wie groß ist das Magnetfeld des Stroms in einem Leiter am Ort des anderen, in μT?"),
              solution: L3("B = 2·10⁻⁷·I / d = 2·10⁻⁷·{I} / {=d/100:3} = {A1:1} μT", "B = 2·10⁻⁷·I / d = 2·10⁻⁷·{I} / {=d/100:3} = {A1:1} μT", "B = 2·10⁻⁷·I / d = 2·10⁻⁷·{I} / {=d/100:3} = {A1:1} μT") },
            { text: L3("İletkenlerden birinin L uzunluğundaki parçasına etki eden manyetik kuvvet kaç mN'dur?", "What is the magnetic force on the length L of one conductor, in mN?", "Wie groß ist die magnetische Kraft auf das Stück der Länge L eines Leiters, in mN?"),
              solution: L3("F = B·I·L = {=A1/1000000:6} T · {I} A · {L} m = {=A2/1000:5} N = {A2:2} mN", "F = B·I·L = {=A1/1000000:6} T · {I} A · {L} m = {=A2/1000:5} N = {A2:2} mN", "F = B·I·L = {=A1/1000000:6} T · {I} A · {L} m = {=A2/1000:5} N = {A2:2} mN") },
            { text: L3("Daha ince yalıtkanlı bir kabloda iletkenlerin merkezleri arası uzaklık d' = {dp} cm'dir. Aynı akım ve aynı uzunluk için kuvvet kaç mN olur?", "In a cable with thinner insulation the distance between the conductors' centres is d' = {dp} cm. What is the force for the same current and length, in mN?", "In einem Kabel mit dünnerer Isolierung beträgt der Abstand der Leitermitten d' = {dp} cm. Wie groß ist die Kraft bei gleichem Strom und gleicher Länge, in mN?"),
              partial: [{ points: 1, text: L3("Kuvvetin uzaklıkla ters orantılı olduğunu yazar.", "Writes that the force is inversely proportional to the distance.", "Schreibt, dass die Kraft umgekehrt proportional zum Abstand ist.") }],
              solution: L3("F ∝ 1 / d → F' = F·d / d' = {A2:2}·{d} / {dp} = {A3:2} mN", "F ∝ 1 / d → F' = F·d / d' = {A2:2}·{d} / {dp} = {A3:2} mN", "F ∝ 1 / d → F' = F·d / d' = {A2:2}·{d} / {dp} = {A3:2} mN") },
            {},
          ],
        },
        { // k3 akü takviye kabloları: büyük akım, kuvveti dörtte birine indirecek uzaklık
          vars: { I: { values: [80, 100, 150] }, d: { values: [2, 3, 4] }, L: { values: [1.5, 2] },
            I1: "I", I2: "I", A1: "20 * I / d", A2: "0.02 * I * I * L / d", A3: "4 * d" },
          figure: (v, f) => takviyeFig(f, v),
          text: L3("Aküsü biten bir araç, takviye kablolarıyla başka bir aracın aküsüne bağlanmıştır. Marş sırasında iki kablodan zıt yönlerde I = {I} A akım geçer. Kablolar, merkezleri arasında d = {d} cm uzaklıkla yan yana uzanan L = {L} m'lik düz bir bölüm oluşturuyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A car with a flat battery is connected to another car's battery with jump leads. During starting, a current I = {I} A flows in opposite directions in the two leads. The leads form a straight section of length L = {L} m, running side by side with d = {d} cm between their centres. Answer the following questions.",
            "Ein Auto mit leerer Batterie ist mit Starthilfekabeln an die Batterie eines anderen Autos angeschlossen. Beim Anlassen fließt in den beiden Kabeln der Strom I = {I} A in entgegengesetzter Richtung. Die Kabel bilden ein gerades Stück der Länge L = {L} m, ihre Mitten d = {d} cm voneinander entfernt. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Bir kablonun akımının öbür kablonun bulunduğu yerde oluşturduğu manyetik alan kaç μT'dır?", "What is the magnetic field produced by the current in one lead at the position of the other, in μT?", "Wie groß ist das Magnetfeld des Stroms in einem Kabel am Ort des anderen, in μT?"),
              solution: L3("B = 2·10⁻⁷·I / d = 2·10⁻⁷·{I} / {=d/100:3} = {A1:1} μT", "B = 2·10⁻⁷·I / d = 2·10⁻⁷·{I} / {=d/100:3} = {A1:1} μT", "B = 2·10⁻⁷·I / d = 2·10⁻⁷·{I} / {=d/100:3} = {A1:1} μT") },
            { text: L3("Kablolardan birinin L uzunluğundaki bölümüne etki eden manyetik kuvvet kaç mN'dur?", "What is the magnetic force on the length L of one lead, in mN?", "Wie groß ist die magnetische Kraft auf das Stück der Länge L eines Kabels, in mN?"),
              solution: L3("F = B·I·L = {=A1/1000000:6} T · {I} A · {L} m = {=A2/1000:4} N = {A2:1} mN", "F = B·I·L = {=A1/1000000:6} T · {I} A · {L} m = {=A2/1000:4} N = {A2:1} mN", "F = B·I·L = {=A1/1000000:6} T · {I} A · {L} m = {=A2/1000:4} N = {A2:1} mN"), decimals: 1 },
            { unit: "cm", decimals: 0,
              text: L3("Kuvveti dörtte birine indirmek için kablolar arasındaki uzaklık kaç cm yapılmalıdır?", "What must the distance between the leads be, in cm, to reduce the force to a quarter?", "Auf welchen Abstand in cm müssen die Kabel gebracht werden, damit die Kraft auf ein Viertel sinkt?"),
              partial: [{ points: 1, text: L3("Kuvvetin uzaklıkla ters orantılı olduğunu yazar.", "Writes that the force is inversely proportional to the distance.", "Schreibt, dass die Kraft umgekehrt proportional zum Abstand ist.") }],
              solution: L3("F ∝ 1 / d → F' = F / 4 için d' = 4·d = 4·{d} = {A3:0} cm", "F ∝ 1 / d → for F' = F / 4, d' = 4·d = 4·{d} = {A3:0} cm", "F ∝ 1 / d → für F' = F / 4 ist d' = 4·d = 4·{d} = {A3:0} cm") },
            {},
          ],
        },
        { // k4 akım terazisi: üstteki telin ağırlığını dengeleyecek akım
          vars: { I1: { values: [20, 25, 30] }, I2: { values: [4, 5] }, d: { values: [0.5, 1] }, L: { values: [0.2, 0.25] }, m: { values: [0.2, 0.25, 0.3] },
            A1: "20 * I1 / d", A2: "0.02 * I1 * I2 * L / d", A3: "500 * m * d / (I1 * L)" },
          where: ["500 * m * d / (I1 * L) > I2"],
          figure: (v, f) => teraziFig(f, v),
          text: L3("Bir akım terazisinde masaya sabitlenmiş uzun düz bir telden I₁ = {I1} A akım geçmektedir. Bu telin d = {d} cm üstünde, ona paralel duran, L = {L} m uzunluğunda ve m = {m} g kütleli hafif bir tel parçasından ters yönde I₂ = {I2} A akım geçirilmektedir (g = 10 m/s²). Buna göre aşağıdaki soruları cevaplayınız.",
            "In a current balance a long straight wire fixed to a table carries a current I₁ = {I1} A. A light piece of wire of length L = {L} m and mass m = {m} g lies parallel to it, d = {d} cm above, and carries a current I₂ = {I2} A in the opposite direction (g = 10 m/s²). Answer the following questions.",
            "Bei einer Stromwaage führt ein auf dem Tisch befestigter langer gerader Draht den Strom I₁ = {I1} A. d = {d} cm darüber liegt parallel ein leichtes Drahtstück der Länge L = {L} m und der Masse m = {m} g, durch das der Strom I₂ = {I2} A in entgegengesetzter Richtung fließt (g = 10 m/s²). Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Alttaki telin akımının üstteki tel parçasının bulunduğu yerde oluşturduğu manyetik alan kaç μT'dır?", "What is the magnetic field produced by the current in the lower wire at the position of the upper piece, in μT?", "Wie groß ist das Magnetfeld des Stroms im unteren Draht am Ort des oberen Stücks, in μT?") },
            { text: L3("Üstteki tel parçasına etki eden manyetik kuvvet kaç mN'dur?", "What is the magnetic force on the upper piece of wire, in mN?", "Wie groß ist die magnetische Kraft auf das obere Drahtstück, in mN?") },
            { unit: "A", decimals: 1,
              text: L3("Üstteki tel parçasının ağırlığını tam dengelemek için I₂ akımı kaç A olmalıdır?", "What must the current I₂ be, in A, to balance the weight of the upper piece exactly?", "Wie groß muss der Strom I₂ in A sein, damit das Gewicht des oberen Stücks genau ausgeglichen wird?"),
              partial: [{ points: 1, text: L3("Dengede manyetik kuvvetin ağırlığa eşit olduğunu yazar (F = m·g).", "Writes that at balance the magnetic force equals the weight (F = m·g).", "Schreibt, dass im Gleichgewicht die magnetische Kraft gleich dem Gewicht ist (F = m·g).") }],
              solution: L3("Zıt yönlü akımlar iter; F = m·g = {=m/1000:5}·10 = {=m/100:4} N. I₂ = m·g / (B·L) = {=m/100:4} / ({=A1/1000000:6}·{L}) = {A3:1} A", "Opposite currents repel; F = m·g = {=m/1000:5}·10 = {=m/100:4} N. I₂ = m·g / (B·L) = {=m/100:4} / ({=A1/1000000:6}·{L}) = {A3:1} A", "Gegensinnige Ströme stoßen sich ab; F = m·g = {=m/1000:5}·10 = {=m/100:4} N. I₂ = m·g / (B·L) = {=m/100:4} / ({=A1/1000000:6}·{L}) = {A3:1} A") },
            {},
          ],
        },
        { // k5 doğru akım iletim hattı: bir direk açıklığında iletkene etkiyen kuvvet (N), kısa devrede akım 10 katı
          vars: { I: { values: [600, 800, 1000] }, d: { values: [100, 150, 200] }, L: { values: [200, 300] },
            I1: "I", I2: "I", A1: "20 * I / d", A2: "0.00002 * I * I * L / d", A3: "0.002 * I * I * L / d" },
          figure: (v, f) => hatFig(f, v),
          text: L3("Bir doğru akım (DA) enerji iletim hattında gidiş ve dönüş iletkenleri, iki direk arasındaki L = {L} m'lik açıklık boyunca d = {d} cm aralıkla paralel uzanmaktadır. İletkenlerden zıt yönlerde I = {I} A akım geçmektedir. Buna göre aşağıdaki soruları cevaplayınız.",
            "On a direct current (DC) power line the outgoing and return conductors run parallel, d = {d} cm apart, along the span of length L = {L} m between two pylons. The conductors carry a current I = {I} A in opposite directions. Answer the following questions.",
            "Bei einer Gleichstrom-Übertragungsleitung verlaufen Hin- und Rückleiter über die Spannweite L = {L} m zwischen zwei Masten parallel im Abstand d = {d} cm. Die Leiter führen den Strom I = {I} A in entgegengesetzter Richtung. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Bir iletkenin akımının öbür iletkenin bulunduğu yerde oluşturduğu manyetik alan kaç μT'dır?", "What is the magnetic field produced by the current in one conductor at the position of the other, in μT?", "Wie groß ist das Magnetfeld des Stroms in einem Leiter am Ort des anderen, in μT?"),
              solution: L3("B = 2·10⁻⁷·I / d = 2·10⁻⁷·{I} / {=d/100:2} = {A1:1} μT", "B = 2·10⁻⁷·I / d = 2·10⁻⁷·{I} / {=d/100:2} = {A1:1} μT", "B = 2·10⁻⁷·I / d = 2·10⁻⁷·{I} / {=d/100:2} = {A1:1} μT") },
            { unit: "N", decimals: 1,
              text: L3("Bir iletkenin iki direk arasındaki bölümüne etki eden manyetik kuvvet kaç N'dur?", "What is the magnetic force on the section of one conductor between the two pylons, in N?", "Wie groß ist die magnetische Kraft auf das Stück eines Leiters zwischen den beiden Masten, in N?"),
              solution: L3("F = B·I·L = {=A1/1000000:6} T · {I} A · {L} m = {A2:1} N", "F = B·I·L = {=A1/1000000:6} T · {I} A · {L} m = {A2:1} N", "F = B·I·L = {=A1/1000000:6} T · {I} A · {L} m = {A2:1} N") },
            { unit: "N", decimals: 0,
              text: L3("Bir kısa devre anında akım kısa süreliğine 10 katına çıkıyor. Bu sırada aynı bölüme etki eden kuvvet kaç N olur?", "During a short circuit the current briefly rises to 10 times its value. What is the force on the same section then, in N?", "Bei einem Kurzschluss steigt der Strom kurzzeitig auf das Zehnfache. Wie groß ist dann die Kraft auf dasselbe Stück, in N?"),
              partial: [{ points: 1, text: L3("Kuvvetin iki akımın çarpımıyla, yani I² ile orantılı olduğunu yazar.", "Writes that the force is proportional to the product of the two currents, i.e. to I².", "Schreibt, dass die Kraft zum Produkt der beiden Ströme, also zu I², proportional ist.") }],
              solution: L3("İki iletkenin akımı da 10 katına çıkar: F ∝ I₁·I₂ → F' = 100·F = 100·{A2:1} = {A3:0} N", "Both currents become 10 times larger: F ∝ I₁·I₂ → F' = 100·F = 100·{A2:1} = {A3:0} N", "Beide Ströme werden zehnmal so groß: F ∝ I₁·I₂ → F' = 100·F = 100·{A2:1} = {A3:0} N") },
            {},
          ],
        },
      ],
    });
  }
})();
