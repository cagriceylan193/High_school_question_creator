// FİZİK · manyetizma (sınıf alanı 10 ve 11; Maarif 11 · FİZ.11.2.x) — K14 aile-47 (#99): 4 açık uçlu kalıp.
//   yazili-manyetizma-pusula-sapma (10, orta): akımın manyetik alanı + Dünya'nın yatay alanı → pusula sapması (tan θ = B / B_D).
//   yazili-manyetizma-devre-akim-alan (10, zor): devreden akım (Ohm), sonra bu akımın manyetik alanı ya da tele kuvveti.
//   yazili-manyetizma-indukleme-aki (11, orta): akı değişimi → ortalama indüksiyon emk'sı → akım.
//   yazili-manyetizma-kayan-cubuk (11, zor): hareket eden iletkende emk, akım ve manyetik kuvvet / güç.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile47.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- yazili-manyetizma-pusula-sapma (10, orta) ----------
  {
    const { FC, L3 } = QB.ORTAK;
    const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
    const kuzey = (f, x, y) => f.arrow(x, y + 22, x, y, "ln", 7) + f.text(x, y - 9, FC(f, "K", "N", "N"), { cls: "b" });
    const kuzeySag = (f, x, y) => f.arrow(x, y, x + 24, y, "ln", 7) + f.text(x + 32, y, FC(f, "K", "N", "N"), { cls: "b", a: "start" });
    // k1 yandan: masa üstünde pusula, d yukarıda kuzey-güney doğrultusunda yatay tel (kuzey sağda)
    function telUstFig(f, v) {
      const W = 340, ym = 150, sc = 70 / 4, yt = ym - 8 - v.d * sc;
      const s = f.svg(W, 200);
      s.add(f.zemin("parke", 20, W - 20, ym), f.rect(150, ym - 8, 40, 8, "obj"), f.line(156, ym - 8, 184, ym - 8, "ln thick"));
      s.add(f.akimTeli(30, yt, W - 30, yt, { et: "I = " + f.n(v.I) + " A", off: -16 }), f.dimV(214, yt, ym - 8, "d = " + f.n(v.d) + " cm", false, true));
      s.add(et(f, 170, ym + 32, FC(f, "pusula (akım yokken iğne kuzeyi gösterir)", "compass (needle points north with no current)", "Kompass (ohne Strom zeigt die Nadel nach Norden)"), { cls: "mut" }), kuzeySag(f, 262, 24));
      s.add(et(f, 20, 24, "B_D = " + f.n(v.BD) + " μT", { a: "start" }));
      return s;
    }
    // k2 üstten: masadaki delikten geçen düşey tel (akım yukarı, ⊙), pusula r kadar kuzeyde
    function dusTelFig(f, v) {
      const W = 340, xc = 150, yw = 150, sc = 14, yp = yw - v.r * sc;
      const s = f.svg(W, 196);
      s.add(f.rect(30, 30, 226, 140, "ghost"), f.dikTel(xc, yw, true), f.pusula(xc, yp, 12, { aci: 90 }));
      s.add(f.dimV(xc + 26, yp, yw, "r = " + f.n(v.r) + " cm", false, true), et(f, xc - 18, yw + 2, "I = " + f.n(v.I) + " A", { a: "end" }));
      s.add(kuzey(f, 296, 40), et(f, 296, 96, "B_D = " + f.n(v.BD) + " μT"), et(f, 150, 190, FC(f, "üstten görünüş (akım yukarı doğru)", "top view (current upwards)", "Draufsicht (Strom nach oben)"), { cls: "mut" }));
      return s;
    }
    // k3 üstten: doğu-batı eksenli akım makarası, pusula makaranın ortasında
    function makaraFig(f, v) {
      const W = 340, x0 = 70, w = Math.min(200, v.l * 7), y = 70, h = 60, xc = x0 + w / 2;
      const s = f.svg(W, 190);
      s.add(f.bobin(x0, y, w, h, 9, { akim: 1, uclar: 18 }), f.pusula(xc, y + h / 2, 11, { aci: 90 }));
      s.add(f.dimH(x0, x0 + w, y - 18, "ℓ = " + f.n(v.l) + " cm", false, true), et(f, xc, y + h + 34, "N = " + f.n(v.N) + FC(f, " sarım, I = ", " turns, I = ", " Windungen, I = ") + f.n(v.I) + " A"));
      s.add(kuzey(f, 300, 40), et(f, 300, 96, "B_D = " + f.n(v.BD) + " μT"), et(f, 14, 14, FC(f, "üstten görünüş", "top view", "Draufsicht"), { cls: "mut", a: "start" }));
      return s;
    }
    // k4 doğudan bakış: düşey düzlemde (kuzey-güney) çembersel bobin, merkezinde pusula
    function halkaFig(f, v) {
      const W = 340, xc = 150, yc = 92, R = v.r * 5;
      const s = f.svg(W, 196);
      s.add(f.circle(xc, yc, R, "ln thick"), f.circle(xc, yc, R - 4, "ln"), f.rect(xc - 30, yc + R, 60, 10, "obj"), f.line(xc, yc + 12, xc, yc + R, "thin"));
      s.add(f.rect(xc - 16, yc + 10, 32, 4, "obj"), f.pusula(xc, yc, 10, {}));
      s.add(f.dimH(xc, xc + R, yc - 20, "", false, true), et(f, xc + R + 10, yc - 20, "r = " + f.n(v.r) + " cm", { a: "start", cls: "mut" }), f.arrow(xc - R * 0.72, yc - R * 0.72 - 1, xc - R * 0.6, yc - R * 0.82, "acc", 8));
      s.add(et(f, xc, yc + R + 26, "N = " + f.n(v.N) + FC(f, " sarım, I = ", " turns, I = ", " Windungen, I = ") + f.n(v.I) + " A"), kuzeySag(f, 270, 30), et(f, 330, 170, "B_D = " + f.n(v.BD) + " μT", { a: "end" }));
      return s;
    }
    // k5 tekne (yandan): gösterge panelindeki pusula, d altında akü kablosu
    function tekneFig(f, v) {
      const W = 340, yw = 150, yk = 118, yp = yk - 10 - Math.min(v.d, 40) * 1.4;
      const s = f.svg(W, 190);
      s.add(f.rect(14, yw, W - 28, 36, "liq"), f.poly([[30, yw - 36], [310, yw - 36], [290, yw + 14], [50, yw + 14]], "obj"));
      s.add(f.rect(120, yp, 70, yk - yp - 20, "obj"), f.pusula(155, yp - 10, 10, { aci: 90 }));
      s.add(f.rect(232, yk - 18, 36, 22, "obj"), et(f, 250, yk - 30, FC(f, "akü", "battery", "Batterie"), { cls: "mut" }));
      s.add(f.akimTeli(60, yk, 232, yk, { et: "I = " + f.n(v.I) + " A", off: 14 }), f.dimV(104, yp - 10, yk, "d = " + f.n(v.d) + " cm", true, true));
      s.add(kuzeySag(f, 260, 22), et(f, 20, 22, "B_D = " + f.n(v.BD) + " μT", { a: "start" }));
      return s;
    }

    QB.add({
      id: "yazili-manyetizma-pusula-sapma", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
      aile: "manyetizma-pusula-sapma", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.11.2.5",
      parts: [
        { kind: "number", points: 2, unit: "μT", answer: "A1", decimals: 1,
          text: L3("Akımın pusulanın bulunduğu yerde oluşturduğu manyetik alan kaç μT'dır?", "What is the magnetic field produced by the current at the position of the compass, in μT?", "Wie groß ist das Magnetfeld des Stroms am Ort des Kompasses, in μT?"),
          partial: [{ points: 1, text: L3("Düzeneğe uygun manyetik alan bağıntısını yazar.", "Writes the magnetic field formula suitable for the arrangement.", "Schreibt die zur Anordnung passende Formel für das Magnetfeld.") }],
          solution: L3("B = 2·10⁻⁷·I / d = 2·10⁻⁷·{I} / {=d/100:2} = {A1:1} μT", "B = 2·10⁻⁷·I / d = 2·10⁻⁷·{I} / {=d/100:2} = {A1:1} μT", "B = 2·10⁻⁷·I / d = 2·10⁻⁷·{I} / {=d/100:2} = {A1:1} μT") },
        { kind: "number", points: 2, unit: "", answer: "A1 / BD", decimals: 2,
          text: L3("Pusula iğnesi kuzey doğrultusundan θ açısı kadar sapıyor. tan θ kaçtır?", "The compass needle is deflected from north by an angle θ. What is tan θ?", "Die Kompassnadel wird um den Winkel θ aus der Nordrichtung abgelenkt. Wie groß ist tan θ?"),
          partial: [{ points: 1, text: L3("İki alanın dik olduğunu görüp tan θ = B / B<sub>D</sub> yazar.", "Notes that the two fields are perpendicular and writes tan θ = B / B<sub>D</sub>.", "Erkennt, dass die beiden Felder senkrecht sind, und schreibt tan θ = B / B<sub>D</sub>.") }],
          solution: L3("Akımın alanı B<sub>D</sub>'ye diktir; iğne bileşke doğrultusunda durur: tan θ = B / B<sub>D</sub> = {A1:1} / {BD} = {=A1/BD:2} (θ ≈ {A2:0}°)", "The field of the current is perpendicular to B<sub>D</sub>; the needle lines up with the resultant: tan θ = B / B<sub>D</sub> = {A1:1} / {BD} = {=A1/BD:2} (θ ≈ {A2:0}°)", "Das Feld des Stroms steht senkrecht zu B<sub>D</sub>; die Nadel zeigt in Richtung der Resultierenden: tan θ = B / B<sub>D</sub> = {A1:1} / {BD} = {=A1/BD:2} (θ ≈ {A2:0}°)") },
        { kind: "number", points: 2, unit: "A", answer: "A3", decimals: 2,
          text: L3("İğnenin 45° sapması için akım kaç A olmalıdır?", "What must the current be for the needle to be deflected by 45°, in A?", "Wie groß muss der Strom sein, damit die Nadel um 45° abgelenkt wird, in A?"),
          partial: [{ points: 1, text: L3("45° için B = B<sub>D</sub> olması gerektiğini söyler.", "States that B = B<sub>D</sub> is needed for 45°.", "Gibt an, dass für 45° B = B<sub>D</sub> sein muss.") }],
          solution: L3("tan 45° = 1 → B' = B<sub>D</sub> = {BD} μT. B akımla doğru orantılı: I' = I·B<sub>D</sub> / B = {I}·{BD} / {A1:1} = {A3:2} A", "tan 45° = 1 → B' = B<sub>D</sub> = {BD} μT. B is proportional to the current: I' = I·B<sub>D</sub> / B = {I}·{BD} / {A1:1} = {A3:2} A", "tan 45° = 1 → B' = B<sub>D</sub> = {BD} μT. B ist proportional zum Strom: I' = I·B<sub>D</sub> / B = {I}·{BD} / {A1:1} = {A3:2} A") },
        { kind: "text", points: 4,
          text: L3("Bir arkadaşınız “Akımı iki katına çıkarırsak iğnenin sapma açısı da iki katına çıkar; akımı yeterince artırırsak iğne 90° döner.” diyor. Bu görüşü 1. ve 2. maddelerdeki sonuçlarınızı kullanarak değerlendiriniz.", "A classmate says: “If we double the current, the deflection angle of the needle doubles too; with a large enough current the needle turns through 90°.” Evaluate this view using your results from parts 1 and 2.", "Ein Mitschüler sagt: „Verdoppeln wir den Strom, verdoppelt sich auch der Ablenkwinkel der Nadel; bei genügend großem Strom dreht sich die Nadel um 90°.“ Beurteile diese Aussage mit deinen Ergebnissen aus den Teilen 1 und 2."),
          model: L3("Katılmam. İğne, Dünya'nın yatay alanı B<sub>D</sub> ile akımın alanı B'nin bileşkesi doğrultusunda durur; iki alan dik olduğundan tan θ = B / B<sub>D</sub>'dir. Akımla doğru orantılı olan B'dir (dolayısıyla tan θ), açının kendisi değil. Bu soruda B = {A1:1} μT için θ ≈ {A2:0}°; akım iki katına çıkınca tan θ' = {=2*A1/BD:2} ve θ' ≈ {=atan(2*A1/BD):0}° olur, {=2*A2:0}° değil. B<sub>D</sub> sıfır olmadığından bileşke hiçbir zaman tam olarak telin alanı doğrultusunda olmaz; sapma 90°'ye yaklaşır ama ulaşmaz.",
            "I disagree. The needle lines up with the resultant of Earth's horizontal field B<sub>D</sub> and the field B of the current; the two are perpendicular, so tan θ = B / B<sub>D</sub>. What is proportional to the current is B (and so tan θ), not the angle itself. Here B = {A1:1} μT gives θ ≈ {A2:0}°; doubling the current gives tan θ' = {=2*A1/BD:2} and θ' ≈ {=atan(2*A1/BD):0}°, not {=2*A2:0}°. Since B<sub>D</sub> is not zero, the resultant never points exactly along the field of the current; the deflection approaches 90° but never reaches it.",
            "Ich stimme nicht zu. Die Nadel stellt sich in Richtung der Resultierenden aus dem horizontalen Erdfeld B<sub>D</sub> und dem Feld B des Stroms ein; beide stehen senkrecht, also tan θ = B / B<sub>D</sub>. Proportional zum Strom ist B (und damit tan θ), nicht der Winkel selbst. Hier ergibt B = {A1:1} μT den Winkel θ ≈ {A2:0}°; bei doppeltem Strom ist tan θ' = {=2*A1/BD:2} und θ' ≈ {=atan(2*A1/BD):0}°, nicht {=2*A2:0}°. Da B<sub>D</sub> nicht null ist, zeigt die Resultierende nie genau in Richtung des Stromfelds; die Ablenkung nähert sich 90°, erreicht sie aber nicht."),
          rubric: [
            { points: 1, text: L3("İğnenin iki alanın bileşkesi doğrultusunda durduğunu söyler.", "States that the needle lines up with the resultant of the two fields.", "Sagt, dass sich die Nadel in Richtung der Resultierenden beider Felder einstellt.") },
            { points: 2, text: L3("Akımla orantılı olanın tan θ olduğunu kendi sayılarıyla gösterir.", "Shows with the numbers obtained that tan θ, not θ, is proportional to the current.", "Zeigt mit den eigenen Zahlen, dass tan θ und nicht θ proportional zum Strom ist.") },
            { points: 1, text: L3("Sapmanın 90°'ye ulaşamayacağını gerekçesiyle belirtir.", "States with a reason that the deflection cannot reach 90°.", "Gibt mit Begründung an, dass die Ablenkung 90° nicht erreichen kann.") },
          ] },
      ],
      scenarios: [
        { // k1 kuzey-güney doğrultusundaki yatay telin altında pusula
          vars: { I: { values: [2, 3, 4, 5] }, d: { values: [2, 3, 4] }, BD: { values: [20, 25] },
            A1: "20 * I / d", A2: "atan(20 * I / d / BD)", A3: "I * BD / (20 * I / d)" },
          where: ["20 * I / d >= 8", "20 * I / d <= 60"],
          figure: (v, f) => telUstFig(f, v),
          text: L3("Yatay bir masaya konan pusulanın iğnesi akım yokken kuzeyi gösteriyor. Pusulanın d = {d} cm üstünden, kuzey-güney doğrultusunda uzun düz bir tel geçiriliyor ve telden I = {I} A akım geçiriliyor. Dünya'nın manyetik alanının yatay bileşeni B<sub>D</sub> = {BD} μT'dır. Buna göre aşağıdaki soruları cevaplayınız.",
            "The needle of a compass placed on a horizontal table points north when there is no current. A long straight wire is placed d = {d} cm above the compass in the north–south direction, and a current I = {I} A is passed through it. The horizontal component of Earth's magnetic field is B<sub>D</sub> = {BD} μT. Answer the following questions.",
            "Die Nadel eines Kompasses auf einem waagerechten Tisch zeigt ohne Strom nach Norden. d = {d} cm über dem Kompass wird ein langer gerader Draht in Nord-Süd-Richtung gespannt, durch den der Strom I = {I} A fließt. Die Horizontalkomponente des Erdmagnetfelds beträgt B<sub>D</sub> = {BD} μT. Beantworte die folgenden Fragen."),
        },
        { // k2 düşey tel, pusula r kadar kuzeyde (üstten)
          vars: { I: { values: [5, 6, 8] }, r: { values: [4, 5, 6] }, BD: { values: [20, 25] },
            d: "r", A1: "20 * I / r", A2: "atan(20 * I / r / BD)", A3: "I * BD / (20 * I / r)" },
          where: ["20 * I / r >= 8"],
          figure: (v, f) => dusTelFig(f, v),
          text: L3("Bir masanın ortasındaki delikten düşey, uzun düz bir tel geçiyor ve telden yukarı doğru I = {I} A akım geçiyor. Masanın üstünde, telin r = {r} cm kuzeyinde bir pusula duruyor; akım yokken iğne kuzeyi gösteriyordu. Dünya'nın manyetik alanının yatay bileşeni B<sub>D</sub> = {BD} μT'dır. Buna göre aşağıdaki soruları cevaplayınız.",
            "A long straight vertical wire passes through a hole in the middle of a table and carries a current I = {I} A upwards. A compass stands on the table r = {r} cm north of the wire; with no current its needle pointed north. The horizontal component of Earth's magnetic field is B<sub>D</sub> = {BD} μT. Answer the following questions.",
            "Ein langer gerader senkrechter Draht führt durch ein Loch in der Mitte eines Tisches; durch ihn fließt der Strom I = {I} A nach oben. Auf dem Tisch steht r = {r} cm nördlich des Drahtes ein Kompass; ohne Strom zeigte die Nadel nach Norden. Die Horizontalkomponente des Erdmagnetfelds beträgt B<sub>D</sub> = {BD} μT. Beantworte die folgenden Fragen."),
          parts: [{ solution: L3("B = 2·10⁻⁷·I / r = 2·10⁻⁷·{I} / {=r/100:2} = {A1:1} μT (doğu-batı doğrultusunda)", "B = 2·10⁻⁷·I / r = 2·10⁻⁷·{I} / {=r/100:2} = {A1:1} μT (along east–west)", "B = 2·10⁻⁷·I / r = 2·10⁻⁷·{I} / {=r/100:2} = {A1:1} μT (in Ost-West-Richtung)") }, {}, {}, {}],
        },
        { // k3 doğu-batı eksenli akım makarası, pusula içinde
          vars: { N: { values: [40, 50, 60] }, l: { values: [20, 25, 30] }, I: { values: [0.05, 0.08, 0.1] }, BD: { values: [20, 25] },
            A1: "1.2 * N * I / (l / 100)", A2: "atan(1.2 * N * I / (l / 100) / BD)", A3: "1000 * I * BD / (1.2 * N * I / (l / 100))" },
          where: ["1.2 * N * I / (l / 100) >= 8", "1.2 * N * I / (l / 100) <= 60"],
          figure: (v, f) => makaraFig(f, v),
          text: L3("Uzunluğu ℓ = {l} cm, sarım sayısı N = {N} olan bir akım makarası, ekseni doğu-batı doğrultusunda olacak biçimde yatay masaya konmuştur. Makaranın tam ortasına küçük bir pusula yerleştirilmiş; akım yokken iğne kuzeyi gösteriyor. Makaradan I = {I} A akım geçiriliyor. Dünya'nın manyetik alanının yatay bileşeni B<sub>D</sub> = {BD} μT'dır (π = 3 alınız). Buna göre aşağıdaki soruları cevaplayınız.",
            "A solenoid of length ℓ = {l} cm with N = {N} turns lies on a horizontal table with its axis in the east–west direction. A small compass is placed exactly in the middle of the solenoid; with no current the needle points north. A current I = {I} A is passed through the solenoid. The horizontal component of Earth's magnetic field is B<sub>D</sub> = {BD} μT (take π = 3). Answer the following questions.",
            "Eine Spule der Länge ℓ = {l} cm mit N = {N} Windungen liegt so auf einem waagerechten Tisch, dass ihre Achse in Ost-West-Richtung zeigt. Genau in der Mitte der Spule steht ein kleiner Kompass; ohne Strom zeigt die Nadel nach Norden. Durch die Spule fließt der Strom I = {I} A. Die Horizontalkomponente des Erdmagnetfelds beträgt B<sub>D</sub> = {BD} μT (nimm π = 3). Beantworte die folgenden Fragen."),
          parts: [{ solution: L3("B = 4π·10⁻⁷·N·I / ℓ = 12·10⁻⁷·{N}·{I} / {=l/100:2} = {A1:1} μT (makara ekseni boyunca, doğu-batı)", "B = 4π·10⁻⁷·N·I / ℓ = 12·10⁻⁷·{N}·{I} / {=l/100:2} = {A1:1} μT (along the axis, east–west)", "B = 4π·10⁻⁷·N·I / ℓ = 12·10⁻⁷·{N}·{I} / {=l/100:2} = {A1:1} μT (entlang der Achse, Ost-West)") }, {},
            { unit: "mA", decimals: 1, text: L3("İğnenin 45° sapması için akım kaç mA olmalıdır?", "What must the current be for the needle to be deflected by 45°, in mA?", "Wie groß muss der Strom sein, damit die Nadel um 45° abgelenkt wird, in mA?"),
              solution: L3("tan 45° = 1 → B' = B<sub>D</sub> = {BD} μT. B akımla doğru orantılı: I' = I·B<sub>D</sub> / B = {I}·{BD} / {A1:1} A = {A3:1} mA", "tan 45° = 1 → B' = B<sub>D</sub> = {BD} μT. B is proportional to the current: I' = I·B<sub>D</sub> / B = {I}·{BD} / {A1:1} A = {A3:1} mA", "tan 45° = 1 → B' = B<sub>D</sub> = {BD} μT. B ist proportional zum Strom: I' = I·B<sub>D</sub> / B = {I}·{BD} / {A1:1} A = {A3:1} mA") }, {}],
        },
        { // k4 tanjant pusulası: kuzey-güney düzlemindeki çembersel bobinin merkezinde pusula
          vars: { N: { values: [5, 10] }, r: { values: [10, 12, 15] }, I: { values: [0.5, 0.8, 1] }, BD: { values: [20, 25] },
            A1: "0.6 * N * I / (r / 100)", A2: "atan(0.6 * N * I / (r / 100) / BD)", A3: "I * BD / (0.6 * N * I / (r / 100))" },
          where: ["0.6 * N * I / (r / 100) >= 8", "0.6 * N * I / (r / 100) <= 60"],
          figure: (v, f) => halkaFig(f, v),
          text: L3("Yarıçapı r = {r} cm, sarım sayısı N = {N} olan çembersel bir bobin, düzlemi düşey ve kuzey-güney doğrultusunda olacak biçimde yerleştirilmiştir (tanjant pusulası). Bobinin merkezinde, iğnesi akım yokken kuzeyi gösteren bir pusula vardır. Bobinden I = {I} A akım geçiriliyor. Dünya'nın manyetik alanının yatay bileşeni B<sub>D</sub> = {BD} μT'dır (π = 3 alınız). Buna göre aşağıdaki soruları cevaplayınız.",
            "A circular coil of radius r = {r} cm with N = {N} turns is set up with its plane vertical and in the north–south direction (a tangent compass). At the centre of the coil is a compass whose needle points north with no current. A current I = {I} A is passed through the coil. The horizontal component of Earth's magnetic field is B<sub>D</sub> = {BD} μT (take π = 3). Answer the following questions.",
            "Eine kreisförmige Spule mit dem Radius r = {r} cm und N = {N} Windungen steht senkrecht, ihre Ebene in Nord-Süd-Richtung (Tangentenbussole). Im Mittelpunkt der Spule steht ein Kompass, dessen Nadel ohne Strom nach Norden zeigt. Durch die Spule fließt der Strom I = {I} A. Die Horizontalkomponente des Erdmagnetfelds beträgt B<sub>D</sub> = {BD} μT (nimm π = 3). Beantworte die folgenden Fragen."),
          parts: [{ solution: L3("B = 2π·10⁻⁷·N·I / r = 6·10⁻⁷·{N}·{I} / {=r/100:2} = {A1:1} μT (bobin düzlemine dik, doğu-batı)", "B = 2π·10⁻⁷·N·I / r = 6·10⁻⁷·{N}·{I} / {=r/100:2} = {A1:1} μT (perpendicular to the coil, east–west)", "B = 2π·10⁻⁷·N·I / r = 6·10⁻⁷·{N}·{I} / {=r/100:2} = {A1:1} μT (senkrecht zur Spulenebene, Ost-West)") }, {}, {}, {}],
        },
        { // k5 teknede akü kablosu, pusula d yukarıda; bu kez en az uzaklık istenir
          vars: { I: { values: [20, 30, 40] }, d: { values: [20, 25, 30] }, BD: { values: [20, 25] },
            A1: "20 * I / d", A2: "atan(20 * I / d / BD)", A3: "20 * I / (BD * 0.18)" },
          where: ["20 * I / d >= 12", "20 * I / d <= 50"],
          figure: (v, f) => tekneFig(f, v),
          text: L3("Bir teknenin gösterge panelindeki pusulanın d = {d} cm altından, kuzey-güney doğrultusunda uzanan düz bir akü kablosu geçiyor. Motor çalıştırılırken kablodan I = {I} A doğru akım geçiyor; akım yokken iğne kuzeyi gösteriyordu. Dünya'nın manyetik alanının yatay bileşeni B<sub>D</sub> = {BD} μT'dır (tan 10° ≈ 0,18). Buna göre aşağıdaki soruları cevaplayınız.",
            "A straight battery cable running in the north–south direction passes d = {d} cm below the compass on the dashboard of a boat. While the engine is started, a direct current I = {I} A flows through the cable; with no current the needle pointed north. The horizontal component of Earth's magnetic field is B<sub>D</sub> = {BD} μT (tan 10° ≈ 0.18). Answer the following questions.",
            "d = {d} cm unter dem Kompass am Armaturenbrett eines Bootes verläuft ein gerades Batteriekabel in Nord-Süd-Richtung. Beim Anlassen des Motors fließt durch das Kabel der Gleichstrom I = {I} A; ohne Strom zeigte die Nadel nach Norden. Die Horizontalkomponente des Erdmagnetfelds beträgt B<sub>D</sub> = {BD} μT (tan 10° ≈ 0,18). Beantworte die folgenden Fragen."),
          parts: [{}, {},
            { unit: "cm", decimals: 0, text: L3("Sapmanın 10°'yi geçmemesi için pusula kablodan en az kaç cm uzakta olmalıdır?", "At least how many centimetres from the cable must the compass be so that the deflection does not exceed 10°?", "Wie viele Zentimeter muss der Kompass mindestens vom Kabel entfernt sein, damit die Ablenkung 10° nicht übersteigt?"),
              partial: [{ points: 1, text: L3("En büyük alanı B = B<sub>D</sub>·tan 10° olarak bulur.", "Finds the largest field as B = B<sub>D</sub>·tan 10°.", "Bestimmt das größte zulässige Feld als B = B<sub>D</sub>·tan 10°.") }],
              solution: L3("B en çok B<sub>D</sub>·tan 10° = {=BD*0.18:2} μT olabilir. B ∝ 1/d: d = 2·10⁻⁷·I / B = {A3:0} cm", "B may be at most B<sub>D</sub>·tan 10° = {=BD*0.18:2} μT. B ∝ 1/d: d = 2·10⁻⁷·I / B = {A3:0} cm", "B darf höchstens B<sub>D</sub>·tan 10° = {=BD*0.18:2} μT sein. B ∝ 1/d: d = 2·10⁻⁷·I / B = {A3:0} cm") }, {}],
        },
      ],
    });
  }
})();
