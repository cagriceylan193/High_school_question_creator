// FİZİK · manyetizma (sınıf alanı 10 ve 11; Maarif 11 · FİZ.11.2.x) — K14 aile-47 (#99): açık uçlu kalıplar.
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
  // >> yazili-manyetizma-devre-akim-alan
  // ---------- yazili-manyetizma-devre-akim-alan (10, zor) ----------
  // İki adım: (1) devreden geçen akım Ohm yasasıyla (iç direnç, reosta, paralel kol), (2) bu akımın manyetik alanı ya da tele kuvveti.
  {
    const { FC, L3 } = QB.ORTAK;
    const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
    // k1 uzun düz tel + pil (iç dirençli) + reosta; P teli d altında
    function duzTelFig(f, v) {
      const W = 340, H = 214, yt = 52, yb = 172, sc = 8, yp = yt + v.d * sc;
      const s = f.svg(W, H);
      s.add(f.akimTeli(24, yt, 316, yt, { et: "I", off: -14 }), f.devreTel([[24, yt], [24, yb], [60, yb]]), f.devreTel([[120, yb], [196, yb]]), f.devreTel([[256, yb], [316, yb], [316, yt]]));
      s.add(f.battery(60, yb, 120, yb), et(f, 90, yb + 26, "ε = " + f.n(v.e) + " V, r = " + f.n(v.r) + " Ω"), f.reosta(196, 256, yb), et(f, 226, yb - 26, "R = " + f.n(v.R) + " Ω"));
      s.add(f.dot(236, yp, 3), et(f, 224, yp, "P", { cls: "b", a: "end" }), f.dimV(250, yt, yp, "d = " + f.n(v.d) + " cm", false, true));
      return s;
    }
    // k2 akım makarası + reosta + güç kaynağı
    function makaraFig(f, v) {
      const W = 340, H = 214, x0 = 90, w = 160, y = 46, h = 54, yb = 172;
      const s = f.svg(W, H);
      s.add(f.bobin(x0, y, w, h, 10, { akim: 1, uclar: 0 }), f.dimH(x0, x0 + w, y - 16, "ℓ = " + f.n(v.l) + " cm", false, true));
      s.add(f.devreTel([[x0, y + h], [x0 - 40, y + h], [x0 - 40, yb], [x0 - 10, yb]]), f.devreTel([[x0 + 50, yb], [x0 + 110, yb]]), f.devreTel([[x0 + 170, yb], [x0 + w + 40, yb], [x0 + w + 40, y + h], [x0 + w, y + h]]));
      s.add(f.battery(x0 - 10, yb, x0 + 50, yb), et(f, x0 + 20, yb + 26, "V = " + f.n(v.V) + " V"), f.reosta(x0 + 110, x0 + 170, yb), et(f, x0 + 140, yb - 26, "R = " + f.n(v.R) + " Ω"));
      s.add(et(f, x0 + w / 2, y + h + 18, "N = " + f.n(v.N) + FC(f, " sarım, R", " turns, R", " Windungen, R") + "_b = " + f.n(v.Rb) + " Ω"));
      return s;
    }
    // k3 çembersel bobin bir kolda, R2 paralel kolda, R0 ve üreteç ana kolda
    function halkaFig(f, v) {
      const W = 360, y1 = v.r * 10 + 40, y2 = y1 + 50, y3 = y1 + 100, H = y1 + 140, xa = 140, xb = 330, rp = v.r * 5, cx = 245, cy = y1 - 6 - rp;
      const s = f.svg(W, H);
      const yay = `M${cx - 5},${cy + rp - 0.1} A${rp},${rp} 0 1 1 ${cx + 5},${cy + rp - 0.1}`;
      s.add(f.path(yay, "ln thick"), f.line(cx - 5, cy + rp, cx - 5, y1), f.line(cx + 5, cy + rp, cx + 5, y1));
      s.add(f.devreTel([[xa, y1], [cx - 5, y1]], [[xa, y1]]), f.devreTel([[cx + 5, y1], [xb, y1]], [[xb, y1]]));
      s.add(f.devreTel([[xa, y1], [xa, y2], [210, y2]]), f.resistor(210, y2, 270, y2), f.devreTel([[270, y2], [xb, y2], [xb, y1]]), et(f, 240, y2 + 18, "R_2 = " + f.n(v.R2) + " Ω"));
      s.add(f.devreTel([[xb, y2], [xb, y3], [210, y3]]), f.battery(150, y3, 210, y3), et(f, 180, y3 + 26, "V = " + f.n(v.V) + " V"), f.devreTel([[150, y3], [20, y3], [20, y1], [40, y1]]));
      s.add(f.resistor(40, y1, 110, y1), et(f, 75, y1 - 20, "R_0 = " + f.n(v.R0) + " Ω"), f.line(110, y1, xa, y1));
      s.add(f.dot(cx, cy, 2.5), f.line(cx, cy, cx + rp, cy, "thin"), et(f, cx + rp / 2, cy - 10, "r", { cls: "mut" }));
      s.add(et(f, cx - rp - 8, cy - rp * 0.4, "N = " + f.n(v.N), { a: "end" }), et(f, cx - rp - 8, cy - rp * 0.4 + 16, "r = " + f.n(v.r) + " cm", { a: "end" }), et(f, 300, y1 - 14, "R_1 = " + f.n(v.R1) + " Ω"));
      return s;
    }
    // k4 iki paralel uzun tel aynı üretece paralel bağlı; M aralarında ortada
    function ikiTelFig(f, v) {
      const W = 340, H = 220, sc = 6, yk = 40, yl = yk + 2 * v.a * sc, yb = 186, xm = 220, ym = (yk + yl) / 2;
      const s = f.svg(W, H);
      s.add(f.devreTel([[30, yk], [60, yk]], [[30, yk]]), f.resistor(60, yk, 110, yk), f.akimTeli(110, yk, 316, yk, { et: "K", off: -14 }));
      s.add(f.devreTel([[30, yl], [60, yl]], [[30, yl]]), f.resistor(60, yl, 110, yl), f.akimTeli(110, yl, 316, yl, { et: "L", off: 14 }));
      s.add(et(f, 85, yk - 18, "R_1 = " + f.n(v.R1) + " Ω"), et(f, 85, yl + 20, "R_2 = " + f.n(v.R2) + " Ω"));
      s.add(f.devreTel([[30, yk], [30, yb], [140, yb]]), f.battery(140, yb, 200, yb), et(f, 170, yb - 22, "V = " + f.n(v.V) + " V"), f.devreTel([[200, yb], [316, yb], [316, yk]], [[316, yl]]));
      s.add(f.dot(xm, ym, 3), et(f, xm - 10, ym, "M", { cls: "b", a: "end" }), f.dimV(262, yk, yl, "d = " + f.n(2 * v.a) + " cm", false, true));
      return s;
    }
    // k5 tel salıncağı: iki iletken askı telinin ucundaki yatay çubuk, sayfaya dik düzgün alanda (önden)
    function salincakFig(f, v) {
      const W = 340, H = 214, Lp = v.L * 12, x1 = 170 - Lp / 2, x2 = 170 + Lp / 2, yt = 44, yr = 121;
      const s = f.svg(W, H);
      s.add(f.rect(60, yt - 8, 220, 8, "obj"), f.line(x1, yt, x1, yr), f.line(x2, yt, x2, yr), f.line(x1 - 4, yr, x2 + 4, yr, "ln thick"));
      s.add(f.rect(40, 96, 260, 50, "ghost"));
      for (let x = 52; x < 300; x += 24) if (Math.abs(x - x1) > 9 && Math.abs(x - x2) > 9) s.add(f.text(x, 107, "×", { cls: "mut" }), f.text(x, 135, "×", { cls: "mut" }));
      s.add(et(f, 300, 84, "B = " + f.n(v.B) + " T", { a: "end" }), et(f, x1 - 16, 164, "m = " + f.n(v.m) + " g", { a: "end" }));
      s.add(f.dimH(x1, x2, 164, "L = " + f.n(v.L) + " cm", true, true));
      s.add(f.devreTel([[x1, yt - 8], [x1, 16], [150, 16]]), f.battery(150, 16, 190, 16), f.devreTel([[190, 16], [x2, 16], [x2, yt - 8]]));
      s.add(et(f, 170, 202, "V = " + f.n(v.V) + " V, R = " + f.n(v.R) + " Ω"));
      return s;
    }

    QB.add({
      id: "yazili-manyetizma-devre-akim-alan", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
      aile: "manyetizma-devre-akim-alan", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.11.2.5",
      parts: [
        { kind: "number", points: 2, unit: "A", answer: "A1", decimals: 2,
          text: L3("Telden geçen akım kaç A'dir?", "What is the current through the wire, in A?", "Wie groß ist der Strom im Draht, in A?"),
          partial: [{ points: 1, text: L3("Devrenin eşdeğer direncini doğru bulur.", "Finds the equivalent resistance of the circuit correctly.", "Bestimmt den Ersatzwiderstand des Stromkreises richtig.") }],
          solution: L3("1. adım (Ohm yasası): iç direnç de seridir, R<sub>eş</sub> = R + r = {=R+r} Ω. I = ε / R<sub>eş</sub> = {e} / {=R+r} = {A1:2} A",
            "Step 1 (Ohm's law): the internal resistance is in series, R<sub>eq</sub> = R + r = {=R+r} Ω. I = ε / R<sub>eq</sub> = {e} / {=R+r} = {A1:2} A",
            "1. Schritt (ohmsches Gesetz): der Innenwiderstand liegt in Reihe, R<sub>ers</sub> = R + r = {=R+r} Ω. I = ε / R<sub>ers</sub> = {e} / {=R+r} = {A1:2} A") },
        { kind: "number", points: 2, unit: "μT", answer: "A2", decimals: 1,
          text: L3("Akımın P noktasında oluşturduğu manyetik alan kaç μT'dır?", "What is the magnetic field produced by the current at point P, in μT?", "Wie groß ist das Magnetfeld des Stroms im Punkt P, in μT?"),
          partial: [{ points: 1, text: L3("Düz telin manyetik alan bağıntısını yazar.", "Writes the formula for the magnetic field of a straight wire.", "Schreibt die Formel für das Magnetfeld eines geraden Drahtes.") }],
          solution: L3("2. adım (düz telin alanı): B = 2·10⁻⁷·I / d = 2·10⁻⁷·{A1:2} / {=d/100:2} = {A2:1} μT",
            "Step 2 (field of a straight wire): B = 2·10⁻⁷·I / d = 2·10⁻⁷·{A1:2} / {=d/100:2} = {A2:1} μT",
            "2. Schritt (Feld eines geraden Drahtes): B = 2·10⁻⁷·I / d = 2·10⁻⁷·{A1:2} / {=d/100:2} = {A2:1} μT") },
        { kind: "number", points: 2, unit: "Ω", answer: "A3", decimals: 2,
          text: L3("P noktasındaki alanın iki katına çıkması için reostanın direnci kaç Ω yapılmalıdır?", "To what resistance, in Ω, must the rheostat be set so that the field at P doubles?", "Auf welchen Widerstand, in Ω, muss der Schiebewiderstand eingestellt werden, damit sich das Feld in P verdoppelt?"),
          partial: [{ points: 1, text: L3("Alanın iki katı olması için akımın iki katı olması gerektiğini söyler.", "States that the current must double for the field to double.", "Gibt an, dass sich dafür der Strom verdoppeln muss.") }],
          solution: L3("B ∝ I olduğundan I' = 2I = {=2*A1:2} A olmalı. R' + r = ε / I' = {=e/(2*A1):2} Ω → R' = {A3:2} Ω",
            "Since B ∝ I, we need I' = 2I = {=2*A1:2} A. R' + r = ε / I' = {=e/(2*A1):2} Ω → R' = {A3:2} Ω",
            "Wegen B ∝ I muss I' = 2I = {=2*A1:2} A sein. R' + r = ε / I' = {=e/(2*A1):2} Ω → R' = {A3:2} Ω") },
        { kind: "text", points: 4,
          text: L3("Bir arkadaşınız “Manyetik etkiyi artırmak için devreye seri bir direnç daha eklemeliyiz; direnç arttıkça devredeki enerji de artar.” diyor. Bu görüşü 1. ve 2. maddelerdeki sonuçlarınızı kullanarak değerlendiriniz.",
            "A classmate says: “To increase the magnetic effect we should add another resistor in series; the larger the resistance, the more energy there is in the circuit.” Evaluate this view using your results from parts 1 and 2.",
            "Ein Mitschüler sagt: „Um die magnetische Wirkung zu vergrößern, sollten wir einen weiteren Widerstand in Reihe schalten; je größer der Widerstand, desto mehr Energie steckt im Stromkreis.“ Beurteile diese Aussage mit deinen Ergebnissen aus den Teilen 1 und 2."),
          model: L3("Katılmam. Seri eklenen direnç eşdeğer direnci büyütür; üretecin gerilimi aynı kaldığından Ohm yasasına göre akım azalır (bu soruda akım {A1:2} A'dir, direnç eklenince bundan küçük olur). Akımın oluşturduğu manyetik alan da tele etkiyen manyetik kuvvet de akımla doğru orantılıdır; akım azalınca 2. maddede bulduğunuz değer de aynı oranda küçülür. Manyetik etkiyi artırmak için gerilimi artırmak ya da devredeki direnci azaltmak gerekir.",
            "I disagree. A resistor added in series increases the equivalent resistance; since the source voltage stays the same, Ohm's law says the current decreases (here the current is {A1:2} A and becomes smaller with the extra resistor). Both the magnetic field of the current and the magnetic force on a wire are proportional to the current, so the value found in part 2 decreases by the same factor. To increase the magnetic effect, the voltage must be increased or the resistance in the circuit decreased.",
            "Ich stimme nicht zu. Ein zusätzlicher Reihenwiderstand vergrößert den Ersatzwiderstand; da die Spannung der Quelle gleich bleibt, nimmt der Strom nach dem ohmschen Gesetz ab (hier beträgt der Strom {A1:2} A und wird mit dem Zusatzwiderstand kleiner). Sowohl das Magnetfeld des Stroms als auch die magnetische Kraft auf einen Draht sind proportional zum Strom; der Wert aus Teil 2 sinkt also im gleichen Verhältnis. Um die magnetische Wirkung zu vergrößern, muss man die Spannung erhöhen oder den Widerstand im Stromkreis verkleinern."),
          rubric: [
            { points: 1, text: L3("Seri direncin eşdeğer direnci artırıp akımı azalttığını söyler.", "States that a series resistor increases the equivalent resistance and decreases the current.", "Sagt, dass ein Reihenwiderstand den Ersatzwiderstand erhöht und den Strom verringert.") },
            { points: 2, text: L3("Manyetik etkinin akımla doğru orantılı olduğunu kendi sonuçlarıyla açıklar.", "Explains with the results obtained that the magnetic effect is proportional to the current.", "Erklärt mit den eigenen Ergebnissen, dass die magnetische Wirkung proportional zum Strom ist.") },
            { points: 1, text: L3("Etkiyi artırmanın doğru yolunu (gerilimi artırmak ya da direnci azaltmak) belirtir.", "States the correct way to increase the effect (raise the voltage or lower the resistance).", "Nennt den richtigen Weg zur Verstärkung (Spannung erhöhen oder Widerstand verkleinern).") },
          ] },
      ],
      scenarios: [
        { // k1 uzun düz tel, pilin iç direnci ve reosta; P teli d altında
          vars: { e: { values: [6, 9, 12] }, r: { values: [0.5, 1] }, R: { values: [2, 3, 5] }, d: { values: [2, 4, 5] },
            A1: "e / (R + r)", A2: "20 * e / (R + r) / d", A3: "(R - r) / 2" },
          figure: (v, f) => duzTelFig(f, v),
          text: L3("Elektromotor kuvveti ε = {e} V, iç direnci r = {r} Ω olan bir pil, direnci R = {R} Ω'a ayarlı bir reosta ve uzun düz bir telden oluşan devre şekildeki gibidir. P noktası düz telin d = {d} cm altındadır; devrenin diğer kısımları P'den çok uzaktadır ve telin direnci önemsizdir. Buna göre aşağıdaki soruları cevaplayınız.",
            "A circuit consists of a cell with emf ε = {e} V and internal resistance r = {r} Ω, a rheostat set to R = {R} Ω and a long straight wire, as shown. Point P is d = {d} cm below the straight wire; the other parts of the circuit are far from P and the resistance of the wire is negligible. Answer the following questions.",
            "Ein Stromkreis besteht aus einer Batterie mit der Quellenspannung ε = {e} V und dem Innenwiderstand r = {r} Ω, einem auf R = {R} Ω eingestellten Schiebewiderstand und einem langen geraden Draht (siehe Abbildung). Punkt P liegt d = {d} cm unter dem geraden Draht; die übrigen Teile des Stromkreises sind weit von P entfernt, der Widerstand des Drahtes ist vernachlässigbar. Beantworte die folgenden Fragen."),
        },
        { // k2 akım makarası + reosta; reosta devreden çıkarılınca alan
          vars: { V: { values: [6, 12] }, Rb: { values: [4, 6] }, R: { values: [2, 4, 6] }, N: { values: [200, 300, 400] }, l: { values: [20, 30, 40] },
            A1: "V / (Rb + R)", A2: "0.12 * N * V / (Rb + R) / l", A3: "0.12 * N * V / Rb / l" },
          figure: (v, f) => makaraFig(f, v),
          text: L3("Uzunluğu ℓ = {l} cm, sarım sayısı N = {N} ve telinin direnci R<sub>b</sub> = {Rb} Ω olan bir akım makarası, R = {R} Ω'a ayarlı bir reosta üzerinden V = {V} V'luk bir güç kaynağına bağlanmıştır (kaynağın iç direnci önemsiz). Buna göre aşağıdaki soruları cevaplayınız (π = 3 alınız).",
            "A solenoid of length ℓ = {l} cm with N = {N} turns, whose wire has resistance R<sub>b</sub> = {Rb} Ω, is connected to a V = {V} V power supply through a rheostat set to R = {R} Ω (internal resistance of the supply negligible). Answer the following questions (take π = 3).",
            "Eine Spule der Länge ℓ = {l} cm mit N = {N} Windungen, deren Draht den Widerstand R<sub>b</sub> = {Rb} Ω hat, ist über einen auf R = {R} Ω eingestellten Schiebewiderstand an ein Netzgerät mit V = {V} V angeschlossen (Innenwiderstand vernachlässigbar). Beantworte die folgenden Fragen (nimm π = 3)."),
          parts: [
            { text: L3("Makaradan geçen akım kaç A'dir?", "What is the current through the solenoid, in A?", "Wie groß ist der Strom durch die Spule, in A?"),
              solution: L3("1. adım: makara ile reosta seri, R<sub>eş</sub> = {Rb} + {R} = {=Rb+R} Ω. I = V / R<sub>eş</sub> = {V} / {=Rb+R} = {A1:2} A", "Step 1: solenoid and rheostat in series, R<sub>eq</sub> = {Rb} + {R} = {=Rb+R} Ω. I = V / R<sub>eq</sub> = {V} / {=Rb+R} = {A1:2} A", "1. Schritt: Spule und Schiebewiderstand in Reihe, R<sub>ers</sub> = {Rb} + {R} = {=Rb+R} Ω. I = V / R<sub>ers</sub> = {V} / {=Rb+R} = {A1:2} A") },
            { unit: "mT", decimals: 2, text: L3("Makaranın içinde, ekseni üzerinde oluşan manyetik alan kaç mT'dır?", "What is the magnetic field inside the solenoid on its axis, in mT?", "Wie groß ist das Magnetfeld im Inneren der Spule auf ihrer Achse, in mT?"),
              partial: [{ points: 1, text: L3("Akım makarasının alan bağıntısını yazar.", "Writes the formula for the field of a solenoid.", "Schreibt die Formel für das Feld einer Spule.") }],
              solution: L3("2. adım: B = 4π·10⁻⁷·N·I / ℓ = 12·10⁻⁷·{N}·{A1:2} / {=l/100:2} = {A2:2} mT", "Step 2: B = 4π·10⁻⁷·N·I / ℓ = 12·10⁻⁷·{N}·{A1:2} / {=l/100:2} = {A2:2} mT", "2. Schritt: B = 4π·10⁻⁷·N·I / ℓ = 12·10⁻⁷·{N}·{A1:2} / {=l/100:2} = {A2:2} mT") },
            { unit: "mT", decimals: 2, text: L3("Reosta devreden çıkarılıp makara doğrudan kaynağa bağlanırsa makaranın içindeki alan kaç mT olur?", "If the rheostat is removed and the solenoid is connected directly to the supply, what is the field inside the solenoid, in mT?", "Wird der Schiebewiderstand entfernt und die Spule direkt an das Netzgerät angeschlossen, wie groß ist dann das Feld in der Spule, in mT?"),
              partial: [{ points: 1, text: L3("Yeni akımı I' = V / R<sub>b</sub> olarak bulur.", "Finds the new current as I' = V / R<sub>b</sub>.", "Bestimmt den neuen Strom als I' = V / R<sub>b</sub>.") }],
              solution: L3("I' = V / R<sub>b</sub> = {V} / {Rb} = {=V/Rb:2} A; B ∝ I: B' = 12·10⁻⁷·{N}·{=V/Rb:2} / {=l/100:2} = {A3:2} mT", "I' = V / R<sub>b</sub> = {V} / {Rb} = {=V/Rb:2} A; B ∝ I: B' = 12·10⁻⁷·{N}·{=V/Rb:2} / {=l/100:2} = {A3:2} mT", "I' = V / R<sub>b</sub> = {V} / {Rb} = {=V/Rb:2} A; B ∝ I: B' = 12·10⁻⁷·{N}·{=V/Rb:2} / {=l/100:2} = {A3:2} mT") },
            {}],
        },
        { // k3 çembersel bobin paralel kolda; R2 kolu açılınca merkezdeki alan
          vars: { V: { values: [12, 18] }, R0: { values: [2, 4] }, R1: { values: [3, 6] }, R2: { values: [6, 12] }, N: { values: [10, 20] }, r: { values: [5, 10] },
            Rp: "R1 * R2 / (R1 + R2)", A1: "V / (R0 + R1 * R2 / (R1 + R2)) * R2 / (R1 + R2)", A2: "60 * N * A1 / r", A3: "60 * N * V / (R0 + R1) / r" },
          figure: (v, f) => halkaFig(f, v),
          text: L3("Yarıçapı r = {r} cm, sarım sayısı N = {N} ve direnci R<sub>1</sub> = {R1} Ω olan çembersel bir bobin, R<sub>2</sub> = {R2} Ω'luk bir dirençle paralel bağlanmıştır. Bu paralel kısım, R<sub>0</sub> = {R0} Ω'luk bir dirençle seri olarak V = {V} V'luk bir üretece bağlıdır (üretecin iç direnci önemsiz). Bağlantı tellerinin bobinin merkezindeki etkisi önemsizdir. Buna göre aşağıdaki soruları cevaplayınız (π = 3 alınız).",
            "A circular coil of radius r = {r} cm with N = {N} turns and resistance R<sub>1</sub> = {R1} Ω is connected in parallel with a resistor R<sub>2</sub> = {R2} Ω. This parallel part is connected in series with a resistor R<sub>0</sub> = {R0} Ω to a V = {V} V source (internal resistance negligible). The connecting wires have no noticeable effect at the centre of the coil. Answer the following questions (take π = 3).",
            "Eine kreisförmige Spule mit dem Radius r = {r} cm, N = {N} Windungen und dem Widerstand R<sub>1</sub> = {R1} Ω ist zu einem Widerstand R<sub>2</sub> = {R2} Ω parallel geschaltet. Dieser Parallelteil liegt zusammen mit einem Widerstand R<sub>0</sub> = {R0} Ω in Reihe an einer Quelle mit V = {V} V (Innenwiderstand vernachlässigbar). Die Zuleitungen haben im Mittelpunkt der Spule keine merkliche Wirkung. Beantworte die folgenden Fragen (nimm π = 3)."),
          parts: [
            { text: L3("Çembersel bobinden geçen akım kaç A'dir?", "What is the current through the circular coil, in A?", "Wie groß ist der Strom durch die kreisförmige Spule, in A?"),
              partial: [{ points: 1, text: L3("Paralel kısmın eşdeğer direncini ve ana kol akımını bulur.", "Finds the equivalent resistance of the parallel part and the main current.", "Bestimmt den Ersatzwiderstand des Parallelteils und den Gesamtstrom.") }],
              solution: L3("1. adım: R<sub>p</sub> = R<sub>1</sub>·R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>) = {=Rp:2} Ω, ana kol akımı I = {V} / ({R0} + {=Rp:2}) = {=V/(R0+Rp):2} A. Paralel kollarda akım dirençle ters orantılı paylaşılır: I<sub>1</sub> = I·R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>) = {A1:2} A",
                "Step 1: R<sub>p</sub> = R<sub>1</sub>·R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>) = {=Rp:2} Ω, main current I = {V} / ({R0} + {=Rp:2}) = {=V/(R0+Rp):2} A. In parallel branches the current divides in inverse ratio to resistance: I<sub>1</sub> = I·R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>) = {A1:2} A",
                "1. Schritt: R<sub>p</sub> = R<sub>1</sub>·R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>) = {=Rp:2} Ω, Gesamtstrom I = {V} / ({R0} + {=Rp:2}) = {=V/(R0+Rp):2} A. In parallelen Zweigen teilt sich der Strom umgekehrt zu den Widerständen auf: I<sub>1</sub> = I·R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>) = {A1:2} A") },
            { decimals: 0, text: L3("Bobinin merkezindeki manyetik alan kaç μT'dır?", "What is the magnetic field at the centre of the coil, in μT?", "Wie groß ist das Magnetfeld im Mittelpunkt der Spule, in μT?"),
              partial: [{ points: 1, text: L3("Çembersel bobinin merkezindeki alan bağıntısını yazar.", "Writes the formula for the field at the centre of a circular coil.", "Schreibt die Formel für das Feld im Mittelpunkt einer Kreisspule.") }],
              solution: L3("2. adım: B = 2π·10⁻⁷·N·I<sub>1</sub> / r = 6·10⁻⁷·{N}·{A1:2} / {=r/100:2} = {A2:0} μT", "Step 2: B = 2π·10⁻⁷·N·I<sub>1</sub> / r = 6·10⁻⁷·{N}·{A1:2} / {=r/100:2} = {A2:0} μT", "2. Schritt: B = 2π·10⁻⁷·N·I<sub>1</sub> / r = 6·10⁻⁷·{N}·{A1:2} / {=r/100:2} = {A2:0} μT") },
            { unit: "μT", decimals: 0, text: L3("R<sub>2</sub> direncinin bağlantısı kopup bu kol açık kalırsa bobinin merkezindeki alan kaç μT olur?", "If the connection of R<sub>2</sub> breaks and that branch is left open, what is the field at the centre of the coil, in μT?", "Wenn die Verbindung von R<sub>2</sub> abreißt und dieser Zweig offen bleibt, wie groß ist dann das Feld im Mittelpunkt der Spule, in μT?"),
              partial: [{ points: 1, text: L3("Bobin akımını I<sub>1</sub>' = V / (R<sub>0</sub> + R<sub>1</sub>) olarak bulur.", "Finds the coil current as I<sub>1</sub>' = V / (R<sub>0</sub> + R<sub>1</sub>).", "Bestimmt den Spulenstrom als I<sub>1</sub>' = V / (R<sub>0</sub> + R<sub>1</sub>).") }],
              solution: L3("Tüm akım bobinden geçer: I<sub>1</sub>' = {V} / ({R0} + {R1}) = {=V/(R0+R1):2} A; B' = 6·10⁻⁷·{N}·{=V/(R0+R1):2} / {=r/100:2} = {A3:0} μT (toplam akım azalsa da bobinin payı artar)", "All the current goes through the coil: I<sub>1</sub>' = {V} / ({R0} + {R1}) = {=V/(R0+R1):2} A; B' = 6·10⁻⁷·{N}·{=V/(R0+R1):2} / {=r/100:2} = {A3:0} μT (the total current falls, but the coil's share rises)", "Der ganze Strom fließt durch die Spule: I<sub>1</sub>' = {V} / ({R0} + {R1}) = {=V/(R0+R1):2} A; B' = 6·10⁻⁷·{N}·{=V/(R0+R1):2} / {=r/100:2} = {A3:0} μT (der Gesamtstrom sinkt, der Anteil der Spule steigt)") },
            {}],
        },
        { // k4 iki paralel uzun tel aynı üretece paralel bağlı; ortadaki M noktasında alan
          vars: { V: { values: [6, 12] }, R1: { values: [2, 3] }, R2: { values: [4, 6] }, a: { values: [2, 3, 5] },
            A1: "V / R1 + V / R2", A2: "20 * (V / R1 - V / R2) / a", A3: "20 * (V / R1 + V / R2) / a" },
          figure: (v, f) => ikiTelFig(f, v),
          text: L3("Birbirine paralel, aralarında d = {=2*a} cm uzaklık bulunan uzun K ve L telleri, şekildeki gibi V = {V} V'luk bir üretece paralel bağlanmıştır. K telinin kolunda R<sub>1</sub> = {R1} Ω'luk, L telinin kolunda R<sub>2</sub> = {R2} Ω'luk direnç vardır; iki telde de akım aynı yöndedir. M noktası iki telin tam ortasındadır; devrenin diğer kısımları M'den çok uzaktadır, üretecin iç direnci ve tellerin direnci önemsizdir. Buna göre aşağıdaki soruları cevaplayınız.",
            "Two long parallel wires K and L, d = {=2*a} cm apart, are connected in parallel to a V = {V} V source as shown. The branch of wire K contains a resistor R<sub>1</sub> = {R1} Ω and the branch of wire L a resistor R<sub>2</sub> = {R2} Ω; the currents in both wires are in the same direction. Point M is exactly midway between the wires; the other parts of the circuit are far from M, and the internal resistance of the source and the resistance of the wires are negligible. Answer the following questions.",
            "Zwei lange parallele Drähte K und L im Abstand d = {=2*a} cm sind wie abgebildet parallel an eine Quelle mit V = {V} V angeschlossen. Im Zweig von K liegt ein Widerstand R<sub>1</sub> = {R1} Ω, im Zweig von L ein Widerstand R<sub>2</sub> = {R2} Ω; in beiden Drähten fließt der Strom in dieselbe Richtung. Punkt M liegt genau in der Mitte zwischen den Drähten; die übrigen Teile des Stromkreises sind weit von M entfernt, Innenwiderstand der Quelle und Drahtwiderstände sind vernachlässigbar. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Üreteçten çekilen toplam akım kaç A'dir?", "What is the total current drawn from the source, in A?", "Wie groß ist der Gesamtstrom aus der Quelle, in A?"),
              partial: [{ points: 1, text: L3("Her kolun akımını ayrı ayrı bulur.", "Finds the current in each branch separately.", "Bestimmt den Strom in jedem Zweig einzeln.") }],
              solution: L3("1. adım: iki kolun da gerilimi V'dir. I<sub>K</sub> = {V} / {R1} = {=V/R1:2} A, I<sub>L</sub> = {V} / {R2} = {=V/R2:2} A; toplam I = {A1:2} A", "Step 1: both branches have voltage V. I<sub>K</sub> = {V} / {R1} = {=V/R1:2} A, I<sub>L</sub> = {V} / {R2} = {=V/R2:2} A; total I = {A1:2} A", "1. Schritt: an beiden Zweigen liegt V. I<sub>K</sub> = {V} / {R1} = {=V/R1:2} A, I<sub>L</sub> = {V} / {R2} = {=V/R2:2} A; gesamt I = {A1:2} A") },
            { text: L3("M noktasındaki bileşke manyetik alan kaç μT'dır?", "What is the resultant magnetic field at point M, in μT?", "Wie groß ist das resultierende Magnetfeld im Punkt M, in μT?"),
              partial: [{ points: 1, text: L3("Aynı yönlü akımların M'de zıt yönlü alan oluşturduğunu söyler.", "States that currents in the same direction produce opposite fields at M.", "Gibt an, dass gleichgerichtete Ströme in M entgegengesetzte Felder erzeugen.") }],
              solution: L3("2. adım: her telin M'ye uzaklığı {a} cm. B<sub>K</sub> = 2·10⁻⁷·{=V/R1:2} / {=a/100:2} = {=20*V/R1/a:1} μT, B<sub>L</sub> = {=20*V/R2/a:1} μT; akımlar aynı yönlü olduğundan alanlar M'de zıt yönlüdür: B = {=20*V/R1/a:1} − {=20*V/R2/a:1} = {A2:1} μT",
                "Step 2: each wire is {a} cm from M. B<sub>K</sub> = 2·10⁻⁷·{=V/R1:2} / {=a/100:2} = {=20*V/R1/a:1} μT, B<sub>L</sub> = {=20*V/R2/a:1} μT; the currents are in the same direction, so the fields at M are opposite: B = {=20*V/R1/a:1} − {=20*V/R2/a:1} = {A2:1} μT",
                "2. Schritt: jeder Draht ist {a} cm von M entfernt. B<sub>K</sub> = 2·10⁻⁷·{=V/R1:2} / {=a/100:2} = {=20*V/R1/a:1} μT, B<sub>L</sub> = {=20*V/R2/a:1} μT; die Ströme sind gleichgerichtet, die Felder in M also entgegengesetzt: B = {=20*V/R1/a:1} − {=20*V/R2/a:1} = {A2:1} μT") },
            { unit: "μT", decimals: 1, text: L3("L telinin uçları ters bağlanıp L'deki akımın yönü değiştirilirse M noktasındaki alan kaç μT olur?", "If the ends of wire L are swapped so that its current reverses, what is the field at M, in μT?", "Werden die Enden von L vertauscht, sodass sich die Stromrichtung in L umkehrt, wie groß ist dann das Feld in M, in μT?"),
              partial: [{ points: 1, text: L3("Zıt yönlü akımlarda alanların M'de aynı yönlü olduğunu söyler.", "States that for opposite currents the fields at M point the same way.", "Gibt an, dass bei entgegengesetzten Strömen die Felder in M gleichgerichtet sind.") }],
              solution: L3("Akım büyüklükleri değişmez; zıt yönlü akımların alanları M'de toplanır: B' = {=20*V/R1/a:1} + {=20*V/R2/a:1} = {A3:1} μT", "The current magnitudes do not change; for opposite currents the fields at M add: B' = {=20*V/R1/a:1} + {=20*V/R2/a:1} = {A3:1} μT", "Die Stromstärken ändern sich nicht; bei entgegengesetzten Strömen addieren sich die Felder in M: B' = {=20*V/R1/a:1} + {=20*V/R2/a:1} = {A3:1} μT") },
            {}],
        },
        { // k5 tel salıncağı: akım (Ohm) → manyetik kuvvet → salıncağın sapma açısı
          vars: { V: { values: [3, 4.5, 6] }, R: { values: [1.5, 3] }, B: { values: [0.05, 0.1] }, L: { values: [5, 8, 10] }, m: { values: [5, 10, 20] },
            A1: "V / R", A2: "10 * B * V / R * L", A3: "B * V / R * L / m" },
          where: ["B * V / R * L / m >= 0.1", "B * V / R * L / m <= 1.2"],
          figure: (v, f) => salincakFig(f, v),
          text: L3("Kütlesi m = {m} g, boyu L = {L} cm olan yatay bakır bir çubuk, iki hafif iletken askı teliyle asılmıştır; çubuk, sayfa düzlemine dik ve büyüklüğü B = {B} T olan düzgün manyetik alanın içindedir. Askı telleri, toplam direnci R = {R} Ω olan devre üzerinden V = {V} V'luk bir üretece bağlıdır (iç direnç önemsiz). Anahtar kapatılınca çubuk alana dik doğrultuda itilir ve askı telleri düşeyle θ açısı yaparak dengede kalır. Buna göre aşağıdaki soruları cevaplayınız (g = 10 m/s²).",
            "A horizontal copper rod of mass m = {m} g and length L = {L} cm hangs from two light conducting wires; the rod lies in a uniform magnetic field of magnitude B = {B} T perpendicular to the page. The wires are connected to a V = {V} V source through a circuit of total resistance R = {R} Ω (internal resistance negligible). When the switch is closed the rod is pushed sideways and the wires come to rest at an angle θ to the vertical. Answer the following questions (g = 10 m/s²).",
            "Ein waagerechter Kupferstab mit der Masse m = {m} g und der Länge L = {L} cm hängt an zwei leichten leitenden Drähten; der Stab befindet sich in einem homogenen Magnetfeld B = {B} T senkrecht zur Zeichenebene. Die Drähte sind über einen Stromkreis mit dem Gesamtwiderstand R = {R} Ω an eine Quelle mit V = {V} V angeschlossen (Innenwiderstand vernachlässigbar). Nach dem Schließen des Schalters wird der Stab seitlich weggedrückt, und die Drähte bleiben unter dem Winkel θ zur Senkrechten im Gleichgewicht. Beantworte die folgenden Fragen (g = 10 m/s²)."),
          parts: [
            { text: L3("Çubuktan geçen akım kaç A'dir?", "What is the current through the rod, in A?", "Wie groß ist der Strom durch den Stab, in A?"), partial: [],
              solution: L3("1. adım (Ohm yasası): I = V / R = {V} / {R} = {A1:2} A", "Step 1 (Ohm's law): I = V / R = {V} / {R} = {A1:2} A", "1. Schritt (ohmsches Gesetz): I = V / R = {V} / {R} = {A1:2} A") },
            { unit: "mN", decimals: 1, text: L3("Çubuğa etki eden manyetik kuvvet kaç mN'dir?", "What is the magnetic force on the rod, in mN?", "Wie groß ist die magnetische Kraft auf den Stab, in mN?"),
              partial: [{ points: 1, text: L3("Akım ile alanın dik olduğunu görüp F = B·I·L yazar.", "Notes that current and field are perpendicular and writes F = B·I·L.", "Erkennt, dass Strom und Feld senkrecht sind, und schreibt F = B·I·L.") }],
              solution: L3("2. adım: akım alana dik, F = B·I·L = {B}·{A1:2}·{=L/100:2} = {A2:1} mN", "Step 2: the current is perpendicular to the field, F = B·I·L = {B}·{A1:2}·{=L/100:2} = {A2:1} mN", "2. Schritt: der Strom steht senkrecht zum Feld, F = B·I·L = {B}·{A1:2}·{=L/100:2} = {A2:1} mN") },
            { unit: "", decimals: 2, text: L3("Dengede tan θ kaçtır?", "What is tan θ in equilibrium?", "Wie groß ist tan θ im Gleichgewicht?"),
              partial: [{ points: 1, text: L3("Ağırlığı mN cinsinden doğru bulur.", "Finds the weight in mN correctly.", "Bestimmt das Gewicht in mN richtig.") }],
              solution: L3("Çubuğa ağırlık (düşey), manyetik kuvvet (yatay) ve ip gerilmeleri etki eder: G = m·g = {=10*m} mN. tan θ = F / G = {A2:1} / {=10*m} = {A3:2}", "The rod is acted on by its weight (vertical), the magnetic force (horizontal) and the tensions: W = m·g = {=10*m} mN. tan θ = F / W = {A2:1} / {=10*m} = {A3:2}", "Auf den Stab wirken Gewichtskraft (senkrecht), magnetische Kraft (waagerecht) und Seilkräfte: G = m·g = {=10*m} mN. tan θ = F / G = {A2:1} / {=10*m} = {A3:2}") },
            {}],
        },
      ],
    });
  }
  // << yazili-manyetizma-devre-akim-alan
})();
