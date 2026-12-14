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
      const W = 340, H = 220, sc = 6, yk = 40, yl = yk + 2 * v.a * sc, yb = 186, xm = 196, ym = (yk + yl) / 2;
      const s = f.svg(W, H);
      s.add(f.devreTel([[30, yk], [60, yk]], [[30, yk]]), f.resistor(60, yk, 110, yk), f.akimTeli(110, yk, 316, yk, { et: "K", off: -14 }));
      s.add(f.devreTel([[30, yl], [60, yl]], [[30, yl]]), f.resistor(60, yl, 110, yl), f.akimTeli(110, yl, 316, yl, { et: "L", off: 14 }));
      s.add(et(f, 85, yk - 18, "R_1 = " + f.n(v.R1) + " Ω"), et(f, 85, yl + 20, "R_2 = " + f.n(v.R2) + " Ω"));
      s.add(f.devreTel([[30, yk], [30, yb], [140, yb]]), f.battery(140, yb, 200, yb), et(f, 170, yb - 22, "V = " + f.n(v.V) + " V"), f.devreTel([[200, yb], [316, yb], [316, yk]], [[316, yl]]));
      s.add(f.dot(xm, ym, 3), et(f, xm - 10, ym, "M", { cls: "b", a: "end" }), f.dimV(296, yk, yl, "d = " + f.n(2 * v.a) + " cm", true, true));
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

  // >> yazili-manyetizma-indukleme-aki
  // ---------- yazili-manyetizma-indukleme-aki (11, orta) ----------
  // Akı değişimi → ortalama indüksiyon emk'sı (ε = N·ΔΦ / Δt) → indüksiyon akımı (I = ε / R); son madde Lenz yasası.
  {
    const { FC, L3 } = QB.ORTAK;
    const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
    const elips = (f, cx, cy, rx, ry, cls = "ln") => f.path(`M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy}`, cls);
    // sayfaya dik alan işaretleri; engel(x, y) doğruysa o noktaya işaret konmaz (çizgi ve yazıların üstüne binmesin)
    const carpilar = (f, x1, x2, y1, y2, adim, engel) => {
      let g = "";
      for (let x = x1; x <= x2; x += adim) for (let y = y1; y <= y2; y += adim) if (!engel(x, y)) g += f.text(x, y, "×", { cls: "mut" });
      return g;
    };
    const yakin = (x, y, x1, y1, x2, y2, p) => x >= Math.min(x1, x2) - p && x <= Math.max(x1, x2) + p && y >= Math.min(y1, y2) - p && y <= Math.max(y1, y2) + p;

    // k1: kare bobin, elektromıknatısın büyüyen alanında; uçları alan dışındaki dirence bağlı
    function kareFig(f, v) {
      const s0 = 8 * v.a, cx = 120, cy = 125, xl = cx - s0 / 2, xr = cx + s0 / 2, yt = cy - s0 / 2, yb = cy + s0 / 2, g = 26, xR = 300;
      const s = f.svg(370, 250);
      const engel = (x, y) => yakin(x, y, xl - 4, yt - 4, xr + 4, yb + 4, 9) && !yakin(x, y, xl + 10, yt + 10, xr - 10, yb - 10, 0) ||
        yakin(x, y, cx - 40, cy - 10, cx + 40, cy + 10, 4) || yakin(x, y, xl - 8, yb + 8, xr + 8, yb + 46, 6) || yakin(x, y, xr, cy - g, xR, cy + g, 8);
      s.add(carpilar(f, 24, 236, 24, 236, 26, engel));
      s.add(f.polyline([[xr, cy - g], [xr, yt], [xl, yt], [xl, yb], [xr, yb], [xr, cy + g]]), f.rect(xl + 4, yt + 4, s0 - 8, s0 - 8, "ghost"));
      s.add(f.polyline([[xr, cy - g], [xR, cy - g]]), f.polyline([[xr, cy + g], [xR, cy + g]]), f.resistor(xR, cy - g, xR, cy + g, ""), et(f, xR + 16, cy, "R = " + f.n(v.R) + " Ω", { a: "start" }));
      s.add(et(f, cx, cy, "N = " + f.n(v.N)), f.dimH(xl, xr, yb + 20, "a = " + f.n(v.a) + " cm", true, true), et(f, 14, 14, "B", { a: "start", cls: "b" }));
      return s;
    }
    // k2: çok sarımlı dikdörtgen çerçeve, sağ kenarı alanın sınırında; v ile alandan çekiliyor
    function cerceveFig(f, v) {
      const k = 4, bw = v.b * k, ah = v.a * k, xR = 270, xL = xR - bw, x0 = xL - 96, cy = 120, yt = cy - ah / 2, yb = cy + ah / 2, y0 = yt - 40, y1 = yb + 50;
      const s = f.svg(380, 240);
      const engel = (x, y) => yakin(x, y, xL, yt, xR, yb, 9) && !yakin(x, y, xL + 12, yt + 12, xR - 12, yb - 12, 0) || yakin(x, y, xL, yb + 8, xR, yb + 30, 4) ||
        yakin(x, y, xL - 80, yt - 4, xL - 4, yb + 8, 6) || yakin(x, y, (xL + xR) / 2 - 30, cy - 9, (xL + xR) / 2 + 30, cy + 9, 2) || x > xR - 6;
      s.add(f.dashed(x0, y0, xR, y0), f.dashed(xR, y0, xR, y1), f.dashed(x0, y1, xR, y1), f.dashed(x0, y0, x0, y1));
      s.add(carpilar(f, x0 + 12, xR - 4, y0 + 14, y1 - 6, 24, engel), et(f, x0 + 4, y0 - 10, "B", { a: "start", cls: "b" }));
      s.add(f.rect(xL, yt, bw, ah, "ghost"), f.polyline([[xL, yt], [xR, yt], [xR, yb], [xL, yb], [xL, yt]]), f.rect(xL + 3, yt + 3, bw - 6, ah - 6, "ghost"));
      s.add(et(f, (xL + xR) / 2, cy, "N = " + f.n(v.N)), f.arrow(xR + 14, cy, xR + 58, cy, "ln", 8), et(f, xR + 40, cy - 16, "v = " + f.n(v.v) + " m/s"));
      s.add(f.dimH(xL, xR, yb + 16, "b = " + f.n(v.b) + " cm", true, true), f.dimV(xL - 14, yt, yb, "a = " + f.n(v.a) + " cm", true, true));
      return s;
    }
    // k3: dairesel bobin, yatay düzgün alanda; düşey eksen çevresinde 90° döndürülüyor (yandan bakış)
    function donenFig(f, v) {
      const cx = 160, cy = 130, ry = 12 * v.r, rx = 14;
      const s = f.svg(340, 250);
      for (const k of [-0.85, -0.2, 0.4, 0.95]) s.add(f.arrow(24, cy + k * ry, 300, cy + k * ry, "thin", 7));
      s.add(et(f, 312, cy - 0.85 * ry, "B", { a: "start", cls: "b" }));
      s.add(f.dashed(cx, cy - ry - 34, cx, cy + ry + 18), elips(f, cx, cy, rx, ry));
      const ya = cy - ry - 16;
      s.add(f.path(`M${cx - 26},${ya} A26,8 0 0 0 ${cx + 26},${ya}`, "thin"), f.poly([[cx + 27, ya], [cx + 19, ya - 5], [cx + 20, ya + 4]], "head"), et(f, cx + 34, ya - 4, "90°", { a: "start" }));
      s.add(f.dimV(cx + 48, cy - ry, cy, "r = " + f.n(v.r) + " cm", false, true), et(f, cx - 26, cy + 0.68 * ry, "N = " + f.n(v.N), { a: "end" }));
      return s;
    }
    // k4: uzun bobin (üreteç + anahtar) ve üzerine sarılmış ikinci bobin (dirence bağlı)
    function trafoFig(f, v) {
      const x = 50, y = 90, w = 240, h = 64, cy = y + h / 2, xs = [150, 166, 182], ryS = 46;
      const s = f.svg(340, 270);
      s.add(f.bobin(x, y, w, h, 15, { uclar: 18 }));
      const yA = y + h + 18, yD = 236;
      s.add(f.polyline([[x - 6, yA], [x - 6, yD], [110, yD]]), f.battery(110, yD, 150, yD, ""), f.polyline([[150, yD], [196, yD]]), f.switchClosed(196, yD, 236, ""), f.polyline([[236, yD], [w + x + 6, yD], [w + x + 6, yA]]));
      s.add(et(f, 130, yD + 30, "I = " + f.n(v.I) + " A"), et(f, 216, yD + 20, "K"));
      for (const xe of xs) s.add(elips(f, xe, cy, 7, ryS, "ln thick"));
      const yT = cy - ryS, yR = 34;
      s.add(f.polyline([[xs[0], yT], [xs[0], yR], [216, yR]]), f.resistor(216, yR, 216, yR + 48, ""), f.polyline([[216, yR + 48], [216, yT + 6], [xs[2], yT + 6], [xs[2], yT]]));
      s.add(et(f, 228, yR + 24, "R = " + f.n(v.R) + " Ω", { a: "start" }), et(f, xs[0] - 10, yR + 8, "N_2 = " + f.n(v.N2), { a: "end" }), et(f, 72, y - 12, "N_1 = " + f.n(v.N1), { a: "start" }));
      return s;
    }
    // k5: güçlü çubuk mıknatıs bobinin önünden çekiliyor; bobin ampermetre üzerinden kapalı
    function miknatisFig(f, v) {
      const s = f.svg(340, 230);
      s.add(f.miknatis(30, 92, 110, 36, { yon: 1 }), f.arrow(110, 74, 46, 74, "ln", 8));
      const bx = 170, by = 78, bw = 120, bh = 64;
      s.add(f.bobin(bx, by, bw, bh, 8, { uclar: 18 }));
      const yA = by + bh + 18, yD = 200;
      s.add(f.polyline([[bx - 6, yA], [bx - 6, yD], [218, yD]]), f.ampermetre(230, yD), f.polyline([[242, yD], [bx + bw + 6, yD], [bx + bw + 6, yA]]));
      s.add(et(f, bx + bw / 2, by - 14, "N = " + f.n(v.N)));
      return s;
    }

    const lenzAzalan = L3("Katılmam. Lenz yasasına göre indüksiyon akımı, kendisini oluşturan akı DEĞİŞİMİNE karşı koyacak yönde bir manyetik alan oluşturur; dış alana her zaman zıt olması gerekmez. Bu düzenekte bobinden geçen akı azalmaktadır (yaklaşık {A1:2} mWb). Bobin bu azalmayı karşılamak için dış alanla AYNI yönde bir manyetik alan oluşturur. Arkadaşınızın söylediği yalnız akı artarken doğrudur; o durumda indüksiyon akımının alanı dış alana zıt olur.",
      "I disagree. By Lenz's law the induced current produces a magnetic field that opposes the CHANGE in flux; it need not always be opposite to the external field. In this setup the flux through the coil decreases (by about {A1:2} mWb). To make up for this decrease, the coil produces a field in the SAME direction as the external field. My classmate's statement holds only while the flux increases; then the induced field is opposite to the external field.",
      "Ich stimme nicht zu. Nach der lenzschen Regel erzeugt der Induktionsstrom ein Magnetfeld, das der ÄNDERUNG des Flusses entgegenwirkt; es muss nicht immer dem äußeren Feld entgegengesetzt sein. In dieser Anordnung nimmt der Fluss durch die Spule ab (um etwa {A1:2} mWb). Um diese Abnahme auszugleichen, erzeugt die Spule ein Feld in GLEICHER Richtung wie das äußere Feld. Die Aussage stimmt nur, solange der Fluss zunimmt; dann ist das induzierte Feld dem äußeren entgegengesetzt.");
    const rubrikAzalan = [
      { points: 1, text: L3("Lenz yasasını “akı değişimine karşı koyar” biçiminde doğru söyler.", "States Lenz's law correctly as “opposes the change in flux”.", "Formuliert die lenzsche Regel richtig als „wirkt der Flussänderung entgegen“.") },
      { points: 2, text: L3("Bu düzenekte akının azaldığını ve indüksiyon alanının dış alanla aynı yönde olduğunu gösterir.", "Shows that the flux decreases in this setup and the induced field is in the same direction as the external field.", "Zeigt, dass der Fluss hier abnimmt und das induzierte Feld die Richtung des äußeren Feldes hat.") },
      { points: 1, text: L3("İddianın yalnız akı artarken doğru olduğunu belirtir.", "Notes that the claim is true only while the flux increases.", "Gibt an, dass die Aussage nur bei zunehmendem Fluss stimmt.") },
    ];

    QB.add({
      id: "yazili-manyetizma-indukleme-aki", subject: "fizik", topic: "manyetizma", grade: 11, level: 2,
      aile: "manyetizma-indukleme-aki", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.11.2.11",
      parts: [
        { kind: "number", points: 2, unit: "mWb", answer: "A1", decimals: 2,
          text: L3("Bobinin bir sarımından geçen manyetik akının değişiminin büyüklüğü kaç mWb'dir?", "What is the magnitude of the change in magnetic flux through one turn of the coil, in mWb?", "Wie groß ist der Betrag der Änderung des magnetischen Flusses durch eine Windung der Spule, in mWb?"),
          partial: [{ points: 1, text: L3("Φ = B·A·cos θ bağıntısını doğru kullanır.", "Uses Φ = B·A·cos θ correctly.", "Verwendet Φ = B·A·cos θ richtig.") }],
          solution: L3("ΔΦ = {A1:2} mWb", "ΔΦ = {A1:2} mWb", "ΔΦ = {A1:2} mWb") },
        { kind: "number", points: 2, unit: "V", answer: "A2", decimals: 2,
          text: L3("Bobinde oluşan ortalama indüksiyon emk'sı kaç V'tur?", "What is the average induced emf in the coil, in V?", "Wie groß ist die mittlere Induktionsspannung in der Spule, in V?"),
          partial: [{ points: 1, text: L3("ε = N·ΔΦ / Δt bağıntısını yazar.", "Writes ε = N·ΔΦ / Δt.", "Schreibt U = N·ΔΦ / Δt.") }],
          solution: L3("ε = N·ΔΦ / Δt = {N}·{A1:2}·10⁻³ / {dt} = {A2:2} V", "ε = N·ΔΦ / Δt = {N}·{A1:2}·10⁻³ / {dt} = {A2:2} V", "U = N·ΔΦ / Δt = {N}·{A1:2}·10⁻³ / {dt} = {A2:2} V") },
        { kind: "number", points: 2, unit: "mA", answer: "A3", decimals: 0,
          text: L3("Devreden geçen ortalama indüksiyon akımı kaç mA'dir?", "What is the average induced current in the circuit, in mA?", "Wie groß ist der mittlere Induktionsstrom im Stromkreis, in mA?"),
          partial: [{ points: 1, text: L3("I = ε / R bağıntısını yazar.", "Writes I = ε / R.", "Schreibt I = U / R.") }],
          solution: L3("I = ε / R = {A2:2} / {R} = {A3:0} mA", "I = ε / R = {A2:2} / {R} = {A3:0} mA", "I = U / R = {A2:2} / {R} = {A3:0} mA") },
        { kind: "text", points: 4,
          text: L3("Bir arkadaşınız “Bobinde oluşan indüksiyon akımının manyetik alanı, dış manyetik alanla her zaman zıt yöndedir.” diyor. Bu görüşü bu düzenekteki akı değişimine göre değerlendiriniz.",
            "A classmate says: “The magnetic field of the induced current in the coil is always opposite to the external magnetic field.” Evaluate this view based on the change in flux in this setup.",
            "Ein Mitschüler sagt: „Das Magnetfeld des Induktionsstroms in der Spule ist immer dem äußeren Magnetfeld entgegengesetzt.“ Beurteile diese Aussage anhand der Flussänderung in dieser Anordnung."),
          model: lenzAzalan, rubric: rubrikAzalan },
      ],
      scenarios: [
        { // k1 kare bobin, elektromıknatısın alanı artıyor
          vars: { a: { values: [10, 15, 20] }, N: { values: [100, 200, 250] }, B1: { values: [0.1, 0.2] }, B2: { values: [0.4, 0.5, 0.6] }, dt: { values: [0.1, 0.2, 0.5] }, R: { values: [10, 20, 40] },
            A1: "(B2 - B1) * a * a / 10", A2: "N * (B2 - B1) * a * a / 10000 / dt", A3: "N * (B2 - B1) * a * a / 10 / dt / R" },
          where: ["A2 <= 15", "A3 >= 20", "A3 <= 1000"],
          figure: (v, f) => kareFig(f, v),
          text: L3("Kenar uzunluğu a = {a} cm olan, N = {N} sarımlı kare bir bobin, bir elektromıknatısın düzgün manyetik alanına alan çizgileri bobin düzlemine dik olacak biçimde yerleştirilmiştir. Bobinin uçları alan dışındaki R = {R} Ω'luk dirence bağlıdır (bobinin direnci önemsizdir). Elektromıknatısın akımı artırılınca alan Δt = {dt} s içinde B<sub>1</sub> = {B1} T'dan B<sub>2</sub> = {B2} T'ya düzgün biçimde çıkıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A square coil with side a = {a} cm and N = {N} turns is placed in the uniform magnetic field of an electromagnet with the field lines perpendicular to the plane of the coil. The ends of the coil are connected to a resistor R = {R} Ω outside the field (the coil's resistance is negligible). When the electromagnet's current is increased, the field rises uniformly from B<sub>1</sub> = {B1} T to B<sub>2</sub> = {B2} T in Δt = {dt} s. Answer the following questions.",
            "Eine quadratische Spule mit der Seitenlänge a = {a} cm und N = {N} Windungen befindet sich im homogenen Magnetfeld eines Elektromagneten; die Feldlinien stehen senkrecht auf der Spulenebene. Die Spulenenden sind mit einem Widerstand R = {R} Ω außerhalb des Feldes verbunden (der Spulenwiderstand ist vernachlässigbar). Wird der Strom des Elektromagneten erhöht, steigt das Feld in Δt = {dt} s gleichmäßig von B<sub>1</sub> = {B1} T auf B<sub>2</sub> = {B2} T. Beantworte die folgenden Fragen."),
          parts: [{ solution: L3("A = a² = {=a*a} cm² = {=a*a/10000:4} m². ΔΦ = ΔB·A = ({B2} − {B1})·{=a*a/10000:4} = {A1:2} mWb (akı artıyor)", "A = a² = {=a*a} cm² = {=a*a/10000:4} m². ΔΦ = ΔB·A = ({B2} − {B1})·{=a*a/10000:4} = {A1:2} mWb (the flux increases)", "A = a² = {=a*a} cm² = {=a*a/10000:4} m². ΔΦ = ΔB·A = ({B2} − {B1})·{=a*a/10000:4} = {A1:2} mWb (der Fluss nimmt zu)") },
            {}, {},
            { model: L3("Bu düzenekte arkadaşınız haklıdır, ancak “her zaman” sözü yanlıştır. Lenz yasasına göre indüksiyon akımı akı DEĞİŞİMİNE karşı koyar. Burada alan büyüdüğü için akı {A1:2} mWb artar; bobin bu artışa karşı koymak için dış alana ZIT yönde alan oluşturur. Alan azaltılsaydı akı azalır ve indüksiyon akımının alanı dış alanla AYNI yönde olurdu.",
                "In this setup my classmate is right, but the word “always” is wrong. By Lenz's law the induced current opposes the CHANGE in flux. Here the field grows, so the flux increases by {A1:2} mWb; to oppose this increase the coil produces a field OPPOSITE to the external field. If the field were reduced, the flux would decrease and the induced field would be in the SAME direction as the external field.",
                "In dieser Anordnung hat der Mitschüler recht, aber das Wort „immer“ ist falsch. Nach der lenzschen Regel wirkt der Induktionsstrom der ÄNDERUNG des Flusses entgegen. Hier wächst das Feld, der Fluss nimmt um {A1:2} mWb zu; um dieser Zunahme entgegenzuwirken, erzeugt die Spule ein dem äußeren Feld ENTGEGENGESETZTES Feld. Würde das Feld verringert, nähme der Fluss ab und das induzierte Feld hätte die GLEICHE Richtung wie das äußere."),
              rubric: [
                { points: 1, text: L3("Lenz yasasını “akı değişimine karşı koyar” biçiminde doğru söyler.", "States Lenz's law correctly as “opposes the change in flux”.", "Formuliert die lenzsche Regel richtig als „wirkt der Flussänderung entgegen“.") },
                { points: 2, text: L3("Bu düzenekte akının arttığını ve indüksiyon alanının dış alana zıt olduğunu gösterir.", "Shows that the flux increases here and the induced field is opposite to the external field.", "Zeigt, dass der Fluss hier zunimmt und das induzierte Feld dem äußeren entgegengesetzt ist.") },
                { points: 1, text: L3("Akı azalırken alanın aynı yönde olacağını, bu yüzden “her zaman” sözünün yanlış olduğunu belirtir.", "Notes that with decreasing flux the field would be in the same direction, so “always” is wrong.", "Gibt an, dass bei abnehmendem Fluss das Feld gleichgerichtet wäre, „immer“ also falsch ist.") },
              ] }],
        },
        { // k2 çerçeve alandan sabit süratle çekiliyor
          vars: { a: { values: [10, 15, 20] }, b: { values: [20, 30, 40] }, N: { values: [20, 50] }, B: { values: [0.2, 0.4, 0.5] }, v: { values: [1, 2] }, R: { values: [2, 5, 10] },
            dt: "b / 100 / v", A1: "B * a * b / 10", A2: "N * B * a * v / 100", A3: "1000 * N * B * a * v / 100 / R" },
          where: ["A2 <= 15", "A3 >= 50", "A3 <= 3000"],
          figure: (v, f) => cerceveFig(f, v),
          text: L3("Kenarları a = {a} cm ve b = {b} cm olan, N = {N} sarımlı dikdörtgen bir çerçeve, B = {B} T büyüklüğündeki düzgün manyetik alanın içinde, sağ kenarı alanın sınırında olacak biçimde durmaktadır; alan çerçeve düzlemine diktir. Çerçeve v = {v} m/s sabit süratle sağa çekilerek alanın tamamen dışına çıkarılıyor. Çerçevenin toplam direnci R = {R} Ω'dur. Buna göre aşağıdaki soruları cevaplayınız.",
            "A rectangular frame with sides a = {a} cm and b = {b} cm and N = {N} turns lies in a uniform magnetic field of magnitude B = {B} T with its right side on the boundary of the field; the field is perpendicular to the plane of the frame. The frame is pulled to the right at a constant speed v = {v} m/s until it is completely out of the field. The total resistance of the frame is R = {R} Ω. Answer the following questions.",
            "Ein rechteckiger Rahmen mit den Seiten a = {a} cm und b = {b} cm und N = {N} Windungen liegt in einem homogenen Magnetfeld B = {B} T; seine rechte Seite liegt auf der Feldgrenze, das Feld steht senkrecht auf der Rahmenebene. Der Rahmen wird mit der konstanten Geschwindigkeit v = {v} m/s nach rechts gezogen, bis er das Feld ganz verlassen hat. Der Gesamtwiderstand des Rahmens ist R = {R} Ω. Beantworte die folgenden Fragen."),
          parts: [{ solution: L3("Başta akı Φ₁ = B·a·b = {B}·{=a/100:2}·{=b/100:2}, sonda Φ₂ = 0. ΔΦ = {A1:2} mWb (akı azalıyor)", "Initially Φ₁ = B·a·b = {B}·{=a/100:2}·{=b/100:2}, finally Φ₂ = 0. ΔΦ = {A1:2} mWb (the flux decreases)", "Anfangs Φ₁ = B·a·b = {B}·{=a/100:2}·{=b/100:2}, am Ende Φ₂ = 0. ΔΦ = {A1:2} mWb (der Fluss nimmt ab)") },
            { partial: [{ points: 1, text: L3("Çıkış süresini Δt = b / v olarak bulur.", "Finds the exit time as Δt = b / v.", "Bestimmt die Austrittszeit als Δt = b / v.") }],
              solution: L3("Çerçeve b kadar yol alınca alandan çıkar: Δt = b / v = {=b/100:2} / {v} = {=dt:2} s. ε = N·ΔΦ / Δt = {N}·{A1:2}·10⁻³ / {=dt:2} = {A2:2} V", "The frame leaves the field after moving b: Δt = b / v = {=b/100:2} / {v} = {=dt:2} s. ε = N·ΔΦ / Δt = {N}·{A1:2}·10⁻³ / {=dt:2} = {A2:2} V", "Der Rahmen hat das Feld nach der Strecke b verlassen: Δt = b / v = {=b/100:2} / {v} = {=dt:2} s. U = N·ΔΦ / Δt = {N}·{A1:2}·10⁻³ / {=dt:2} = {A2:2} V") },
            {}, {}],
        },
        { // k3 dairesel bobin 90° döndürülüyor
          vars: { r: { values: [4, 5, 6] }, N: { values: [100, 200, 300] }, B: { values: [0.2, 0.3, 0.5] }, dt: { values: [0.05, 0.1, 0.2] }, R: { values: [5, 10, 15] },
            A1: "B * 3 * r * r / 10", A2: "N * B * 3 * r * r / 10000 / dt", A3: "N * B * 3 * r * r / 10 / dt / R" },
          where: ["A2 <= 15", "A3 >= 20", "A3 <= 1500"],
          figure: (v, f) => donenFig(f, v),
          text: L3("Yarıçapı r = {r} cm olan, N = {N} sarımlı dairesel bir bobin, büyüklüğü B = {B} T olan yatay düzgün manyetik alanda, düzlemi alana dik olacak biçimde durmaktadır. Bobin, düşey bir eksen çevresinde Δt = {dt} s içinde 90° döndürülerek düzlemi alana paralel duruma getiriliyor. Bobinin uçları bir dirence bağlıdır ve devrenin toplam direnci R = {R} Ω'dur. Buna göre aşağıdaki soruları cevaplayınız (π = 3).",
            "A circular coil of radius r = {r} cm with N = {N} turns stands in a horizontal uniform magnetic field of magnitude B = {B} T with its plane perpendicular to the field. The coil is turned through 90° about a vertical axis in Δt = {dt} s so that its plane becomes parallel to the field. The ends of the coil are connected to a resistor; the total resistance of the circuit is R = {R} Ω. Answer the following questions (π = 3).",
            "Eine kreisförmige Spule mit dem Radius r = {r} cm und N = {N} Windungen steht in einem waagerechten homogenen Magnetfeld B = {B} T; ihre Ebene steht senkrecht zum Feld. Die Spule wird in Δt = {dt} s um eine senkrechte Achse um 90° gedreht, sodass ihre Ebene parallel zum Feld liegt. Die Spulenenden sind mit einem Widerstand verbunden; der Gesamtwiderstand ist R = {R} Ω. Beantworte die folgenden Fragen (π = 3)."),
          parts: [{ solution: L3("A = π·r² = 3·{=r/100:2}² = {=3*r*r/10000:4} m². Başta Φ₁ = B·A (cos 0° = 1), sonda Φ₂ = B·A·cos 90° = 0. ΔΦ = {A1:2} mWb (akı azalıyor)", "A = π·r² = 3·{=r/100:2}² = {=3*r*r/10000:4} m². Initially Φ₁ = B·A (cos 0° = 1), finally Φ₂ = B·A·cos 90° = 0. ΔΦ = {A1:2} mWb (the flux decreases)", "A = π·r² = 3·{=r/100:2}² = {=3*r*r/10000:4} m². Anfangs Φ₁ = B·A (cos 0° = 1), am Ende Φ₂ = B·A·cos 90° = 0. ΔΦ = {A1:2} mWb (der Fluss nimmt ab)") },
            {}, {}, {}],
        },
        { // k4 uzun bobinin akımı kesiliyor, üzerine sarılı ikinci bobin
          vars: { L: { values: [20, 30, 40] }, N1: { values: [600, 1200, 1800] }, I: { values: [2, 3, 5] }, A: { values: [10, 20] }, N2: { values: [200, 500] }, dt: { values: [0.01, 0.02] }, R: { values: [20, 50] },
            B: "12e-7 * N1 * I / (L / 100)", A1: "1000 * 12e-7 * N1 * I / (L / 100)", A2: "N2 * 12e-7 * N1 * I / (L / 100) * A / 10000 / dt", A3: "1000 * N2 * 12e-7 * N1 * I / (L / 100) * A / 10000 / dt / R" },
          where: ["A2 >= 0.2", "A2 <= 12", "A3 >= 5"],
          figure: (v, f) => trafoFig(f, v),
          text: L3("Uzunluğu L = {L} cm, sarım sayısı N<sub>1</sub> = {N1} olan uzun bir bobin, kapalı K anahtarı üzerinden I = {I} A akım geçiren bir üretece bağlıdır. Bu bobinin orta kısmına, kesit alanı bobininkiyle aynı (A = {A} cm²) olan N<sub>2</sub> = {N2} sarımlı ikinci bir bobin sarılmış ve uçları R = {R} Ω'luk dirence bağlanmıştır. K anahtarı açılınca birinci bobinin akımı Δt = {dt} s içinde sıfıra iniyor. Buna göre aşağıdaki soruları cevaplayınız (μ<sub>0</sub> = 4π·10⁻⁷ T·m/A, π = 3; ikinci bobinin direnci önemsizdir).",
            "A long coil of length L = {L} cm with N<sub>1</sub> = {N1} turns is connected through a closed switch K to a source driving a current I = {I} A. Around its middle a second coil with N<sub>2</sub> = {N2} turns and the same cross-sectional area (A = {A} cm²) is wound; its ends are connected to a resistor R = {R} Ω. When switch K is opened, the current in the first coil falls to zero in Δt = {dt} s. Answer the following questions (μ<sub>0</sub> = 4π·10⁻⁷ T·m/A, π = 3; the resistance of the second coil is negligible).",
            "Eine lange Spule der Länge L = {L} cm mit N<sub>1</sub> = {N1} Windungen ist über den geschlossenen Schalter K an eine Quelle angeschlossen, die den Strom I = {I} A liefert. Um ihre Mitte ist eine zweite Spule mit N<sub>2</sub> = {N2} Windungen und gleicher Querschnittsfläche (A = {A} cm²) gewickelt; ihre Enden sind mit einem Widerstand R = {R} Ω verbunden. Wird K geöffnet, sinkt der Strom der ersten Spule in Δt = {dt} s auf null. Beantworte die folgenden Fragen (μ<sub>0</sub> = 4π·10⁻⁷ T·m/A, π = 3; der Widerstand der zweiten Spule ist vernachlässigbar)."),
          parts: [
            { unit: "mT", decimals: 1, text: L3("Anahtar açılmadan önce uzun bobinin içindeki manyetik alan kaç mT'dır?", "What is the magnetic field inside the long coil before the switch is opened, in mT?", "Wie groß ist das Magnetfeld in der langen Spule vor dem Öffnen des Schalters, in mT?"),
              partial: [{ points: 1, text: L3("B = μ₀·N₁·I / L bağıntısını yazar.", "Writes B = μ₀·N₁·I / L.", "Schreibt B = μ₀·N₁·I / L.") }],
              solution: L3("B = μ₀·N₁·I / L = 12·10⁻⁷·{N1}·{I} / {=L/100:2} = {A1:1} mT", "B = μ₀·N₁·I / L = 12·10⁻⁷·{N1}·{I} / {=L/100:2} = {A1:1} mT", "B = μ₀·N₁·I / L = 12·10⁻⁷·{N1}·{I} / {=L/100:2} = {A1:1} mT") },
            { text: L3("İkinci bobinde oluşan ortalama indüksiyon emk'sı kaç V'tur?", "What is the average induced emf in the second coil, in V?", "Wie groß ist die mittlere Induktionsspannung in der zweiten Spule, in V?"),
              partial: [{ points: 1, text: L3("Bir sarımdaki akı değişimini ΔΦ = B·A olarak bulur.", "Finds the change in flux per turn as ΔΦ = B·A.", "Bestimmt die Flussänderung pro Windung als ΔΦ = B·A.") }],
              solution: L3("Akı B·A'dan sıfıra iner: ΔΦ = {A1:1}·10⁻³·{=A/10000:4} = {=A1*A/10000:4} mWb (bir sarım). ε = N₂·ΔΦ / Δt = {N2}·{=A1*A/10000:4}·10⁻³ / {dt} = {A2:2} V", "The flux drops from B·A to zero: ΔΦ = {A1:1}·10⁻³·{=A/10000:4} = {=A1*A/10000:4} mWb (one turn). ε = N₂·ΔΦ / Δt = {N2}·{=A1*A/10000:4}·10⁻³ / {dt} = {A2:2} V", "Der Fluss sinkt von B·A auf null: ΔΦ = {A1:1}·10⁻³·{=A/10000:4} = {=A1*A/10000:4} mWb (eine Windung). U = N₂·ΔΦ / Δt = {N2}·{=A1*A/10000:4}·10⁻³ / {dt} = {A2:2} V") },
            { decimals: 1, solution: L3("I = ε / R = {A2:2} / {R} = {A3:1} mA", "I = ε / R = {A2:2} / {R} = {A3:1} mA", "I = U / R = {A2:2} / {R} = {A3:1} mA") },
            { model: L3("Katılmam. Lenz yasasına göre indüksiyon akımı, akı DEĞİŞİMİNE karşı koyacak yönde alan oluşturur; dış alana her zaman zıt olması gerekmez. Anahtar açılınca uzun bobinin içindeki {A1:1} mT'lık alan, dolayısıyla ikinci bobinden geçen akı azalır. İkinci bobin bu azalmayı karşılamak için uzun bobinin alanıyla AYNI yönde alan oluşturur. Arkadaşınızın söylediği yalnız akı artarken (örneğin anahtar kapatılırken) doğrudur.",
                "I disagree. By Lenz's law the induced current produces a field that opposes the CHANGE in flux; it need not always be opposite to the external field. When the switch is opened, the {A1:1} mT field inside the long coil, and so the flux through the second coil, decreases. To make up for this decrease, the second coil produces a field in the SAME direction as the long coil's field. The statement holds only while the flux increases (for example when the switch is closed).",
                "Ich stimme nicht zu. Nach der lenzschen Regel erzeugt der Induktionsstrom ein Feld, das der ÄNDERUNG des Flusses entgegenwirkt; es muss nicht immer dem äußeren Feld entgegengesetzt sein. Beim Öffnen des Schalters nimmt das Feld von {A1:1} mT in der langen Spule und damit der Fluss durch die zweite Spule ab. Um diese Abnahme auszugleichen, erzeugt die zweite Spule ein Feld in GLEICHER Richtung wie das der langen Spule. Die Aussage stimmt nur bei zunehmendem Fluss (z. B. beim Schließen des Schalters).") }],
        },
        { // k5 ters: ölçülen akımdan mıknatısın bobin yerindeki alanı
          vars: { N: { values: [200, 400] }, dt: { values: [0.1, 0.2, 0.3] }, A: { values: [20, 25, 40] }, I: { values: [10, 20, 30] }, R: { values: [50, 100] },
            A1: "I * R / 1000", A2: "I * R / 1000 * dt / N * 1000", A3: "10000 * (I * R / 1000 * dt / N * 1000) / A" },
          where: ["A3 >= 50", "A3 <= 400", "abs(A3 - round(A3)) < 0.001"],
          figure: (v, f) => miknatisFig(f, v),
          text: L3("Kesit alanı A = {A} cm² olan N = {N} sarımlı bir bobin, ampermetre üzerinden kapalı bir devre oluşturmaktadır; devrenin toplam direnci R = {R} Ω'dur. Güçlü bir çubuk mıknatısın N kutbu bobinin hemen önünde dururken mıknatıs Δt = {dt} s içinde hızla uzaklaştırılıyor; bu sürede ampermetre ortalama I = {I} mA akım gösteriyor. Mıknatıs uzaklaşınca bobindeki alan sıfıra yakın hâle geliyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A coil with N = {N} turns and cross-sectional area A = {A} cm² forms a closed circuit with an ammeter; the total resistance of the circuit is R = {R} Ω. With the N pole of a strong bar magnet right in front of the coil, the magnet is quickly pulled away in Δt = {dt} s; during this time the ammeter shows an average current I = {I} mA. Once the magnet is far away, the field at the coil is nearly zero. Answer the following questions.",
            "Eine Spule mit N = {N} Windungen und der Querschnittsfläche A = {A} cm² bildet mit einem Strommesser einen geschlossenen Stromkreis; der Gesamtwiderstand ist R = {R} Ω. Der Nordpol eines starken Stabmagneten befindet sich direkt vor der Spule; der Magnet wird in Δt = {dt} s schnell entfernt, und der Strommesser zeigt dabei im Mittel I = {I} mA. Ist der Magnet weit weg, ist das Feld an der Spule nahezu null. Beantworte die folgenden Fragen."),
          parts: [
            { unit: "V", decimals: 2, text: L3("Bobinde oluşan ortalama indüksiyon emk'sı kaç V'tur?", "What is the average induced emf in the coil, in V?", "Wie groß ist die mittlere Induktionsspannung in der Spule, in V?"),
              partial: [{ points: 1, text: L3("ε = I·R bağıntısını kullanır.", "Uses ε = I·R.", "Verwendet U = I·R.") }],
              solution: L3("ε = I·R = {I}·10⁻³·{R} = {A1:2} V", "ε = I·R = {I}·10⁻³·{R} = {A1:2} V", "U = I·R = {I}·10⁻³·{R} = {A1:2} V") },
            { unit: "mWb", decimals: 3, text: L3("Bobinin bir sarımından geçen akının değişimi kaç mWb'dir?", "What is the change in flux through one turn of the coil, in mWb?", "Wie groß ist die Flussänderung durch eine Windung der Spule, in mWb?"),
              partial: [{ points: 1, text: L3("ε = N·ΔΦ / Δt bağıntısını ΔΦ için düzenler.", "Rearranges ε = N·ΔΦ / Δt for ΔΦ.", "Stellt U = N·ΔΦ / Δt nach ΔΦ um.") }],
              solution: L3("ΔΦ = ε·Δt / N = {A1:2}·{dt} / {N} = {A2:3} mWb", "ΔΦ = ε·Δt / N = {A1:2}·{dt} / {N} = {A2:3} mWb", "ΔΦ = U·Δt / N = {A1:2}·{dt} / {N} = {A2:3} mWb") },
            { unit: "mT", decimals: 0, text: L3("Mıknatıs bobinin önündeyken bobinin bulunduğu yerdeki ortalama manyetik alan kaç mT'dır?", "What was the average magnetic field at the coil while the magnet was in front of it, in mT?", "Wie groß war das mittlere Magnetfeld an der Spule, solange der Magnet davor war, in mT?"),
              partial: [{ points: 1, text: L3("Son akının sıfır olduğunu kullanarak B = ΔΦ / A yazar.", "Uses that the final flux is zero to write B = ΔΦ / A.", "Nutzt, dass der Endfluss null ist, und schreibt B = ΔΦ / A.") }],
              solution: L3("Son akı sıfır olduğundan ΔΦ = B·A → B = {A2:3}·10⁻³ / {=A/10000:4} = {A3:0} mT", "Since the final flux is zero, ΔΦ = B·A → B = {A2:3}·10⁻³ / {=A/10000:4} = {A3:0} mT", "Da der Endfluss null ist, gilt ΔΦ = B·A → B = {A2:3}·10⁻³ / {=A/10000:4} = {A3:0} mT") },
            { model: L3("Katılmam. Lenz yasasına göre indüksiyon akımı akı DEĞİŞİMİNE karşı koyar; dış alana her zaman zıt alan oluşturmaz. Mıknatıs uzaklaşırken bobinden geçen akı {A2:3} mWb azalır. Bobin bu azalmayı karşılamak için mıknatısın alanıyla AYNI yönde alan oluşturur; bobinin mıknatısa bakan ucu S kutbu gibi davranır ve uzaklaşan mıknatısı çeker. Mıknatıs bobine yaklaştırılsaydı akı artar, bobinin alanı mıknatısın alanına zıt olur ve mıknatısı iterdi.",
                "I disagree. By Lenz's law the induced current opposes the CHANGE in flux; it does not always produce a field opposite to the external one. As the magnet moves away, the flux through the coil decreases by {A2:3} mWb. To make up for this decrease the coil produces a field in the SAME direction as the magnet's field; the end of the coil facing the magnet acts like an S pole and attracts the receding magnet. If the magnet were brought closer, the flux would increase, the coil's field would be opposite to the magnet's field and it would repel the magnet.",
                "Ich stimme nicht zu. Nach der lenzschen Regel wirkt der Induktionsstrom der ÄNDERUNG des Flusses entgegen; er erzeugt nicht immer ein dem äußeren Feld entgegengesetztes Feld. Beim Entfernen des Magneten nimmt der Fluss durch die Spule um {A2:3} mWb ab. Um diese Abnahme auszugleichen, erzeugt die Spule ein Feld in GLEICHER Richtung wie das des Magneten; das dem Magneten zugewandte Spulenende wirkt wie ein Südpol und zieht den sich entfernenden Magneten an. Würde der Magnet genähert, nähme der Fluss zu, das Spulenfeld wäre dem Magnetfeld entgegengesetzt und würde den Magneten abstoßen.") }],
        },
      ],
    });
  }
  // << yazili-manyetizma-indukleme-aki

  // >> yazili-manyetizma-kayan-cubuk
  // ---------- yazili-manyetizma-kayan-cubuk (11, zor) ----------
  // Raylar üzerinde hareket eden iletken çubuk: (1) ε = B·L·v, (2) I = ε / R (ya da tersi), (3) F = B·I·L ile kuvvet dengesi / limit hız.
  // Son madde enerji korunumu: dış etkenin gücü = devrede harcanan elektriksel güç.
  {
    const { FC, L3 } = QB.ORTAK;
    const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
    const yakin = (x, y, x1, y1, x2, y2, p) => x >= Math.min(x1, x2) - p && x <= Math.max(x1, x2) + p && y >= Math.min(y1, y2) - p && y <= Math.max(y1, y2) + p;
    const carpilar = (f, x1, x2, y1, y2, adim, engel) => {
      let g = "";
      for (let x = x1; x <= x2; x += adim) for (let y = y1; y <= y2; y += adim) if (!engel(x, y)) g += f.text(x, y, "×", { cls: "mut" });
      return g;
    };
    // üstten görünüş: raylar, çubuk, v oku, × alanı; eleman(s, xe, y1, y2) sol uçtaki devre elemanını çizer
    function rayFig(f, v, o) {
      const W = 450, xe = o.xe, Lp = 3 * v.L, y1 = 46, y2 = y1 + Lp, xr = o.xr, xs = 360;
      const s = f.svg(W, y2 + 56);
      const engel = (x, y) => Math.abs(y - y1) < 9 || Math.abs(y - y2) < 9 || Math.abs(x - xr) < 10 || x < xe + 16 ||
        (!o.vYok && yakin(x, y, xr + 4, (y1 + y2) / 2 - 30, xr + 76, (y1 + y2) / 2 + 10, 6)) || (o.bos && o.bos(x, y));
      s.add(carpilar(f, xe + 30, xs - 14, y1 + 16, y2 - 14, 24, engel), et(f, xs - 4, y1 - 14, "B", { a: "start", cls: "b" }));
      s.add(f.line(xe, y1, xs, y1), f.line(xe, y2, xs, y2), f.line(xr, y1 - 10, xr, y2 + 10, "ln thick"));
      if (!o.vYok) s.add(f.arrow(xr + 12, (y1 + y2) / 2, xr + 58, (y1 + y2) / 2, "ln", 8), et(f, xr + 36, (y1 + y2) / 2 - 15, "v" + (o.vEt ? " = " + f.n(v.v) + " m/s" : "")));
      if (!o.dimYok) s.add(f.dimV(xs + 16, y1, y2, "L = " + f.n(v.L) + " cm", false, true));
      s.add(o.eleman(s, xe, y1, y2));
      if (o.ek) s.add(o.ek(xr, y1, y2));
      return s;
    }
    // k2: yandan görünüş, eğik raylar; alan rayların düzlemine dik
    function egikFig(f, v) {
      const a = (v.al * Math.PI) / 180, x0 = 40, y0 = 210, Lx = 280, H = Lx * Math.tan(a), ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a);
      const s = f.svg(360, 240);
      s.add(f.poly([[x0, y0], [x0 + Lx, y0], [x0 + Lx, y0 - H]], "ghost"), f.line(x0, y0, x0 + Lx, y0 - H, "ln thick"));
      for (const t of [0.18, 0.38, 0.8]) { const bx = x0 + Lx * t * 1 / 1, by = y0 - H * t; s.add(f.arrow(bx + nx * 4, by + ny * 4, bx + nx * 46, by + ny * 46, "thin", 7)); }
      const bx = x0 + Lx * 0.8, by = y0 - H * 0.8;
      s.add(et(f, bx + nx * 46 + 8, by + ny * 46 - 4, "B", { a: "start", cls: "b" }));
      const t = 0.58, cx = x0 + Lx * t + nx * 7, cy = y0 - H * t + ny * 7;
      s.add(f.circle(cx, cy, 6, "obj"), et(f, cx + nx * 34, cy + ny * 34, "m = " + f.n(v.m) + " g"));
      s.add(f.path(`M${x0 + 36},${y0} A36,36 0 0 0 ${x0 + 36 * ux},${y0 + 36 * uy}`, "thin"), et(f, x0 + 44, y0 - 9, "α = " + f.n(v.al) + "°", { a: "start" }));
      return s;
    }

    QB.add({
      id: "yazili-manyetizma-kayan-cubuk", subject: "fizik", topic: "manyetizma", grade: 11, level: 3,
      aile: "manyetizma-kayan-cubuk", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.11.2.11",
      parts: [
        { kind: "number", points: 2, unit: "V", answer: "A1", decimals: 2,
          text: L3("Çubukta oluşan indüksiyon emk'sı kaç V'tur?", "What is the induced emf in the rod, in V?", "Wie groß ist die im Stab induzierte Spannung, in V?"),
          partial: [{ points: 1, text: L3("ε = B·L·v bağıntısını SI birimleriyle yazar.", "Writes ε = B·L·v in SI units.", "Schreibt U = B·L·v in SI-Einheiten.") }],
          solution: L3("1. adım: ε = B·L·v = {B}·{=L/100:2}·{v} = {A1:2} V", "Step 1: ε = B·L·v = {B}·{=L/100:2}·{v} = {A1:2} V", "1. Schritt: U = B·L·v = {B}·{=L/100:2}·{v} = {A1:2} V") },
        { kind: "number", points: 2, unit: "A", answer: "A2", decimals: 2,
          text: L3("Devreden geçen akım kaç A'dir?", "What is the current in the circuit, in A?", "Wie groß ist der Strom im Stromkreis, in A?"),
          partial: [{ points: 1, text: L3("I = ε / R bağıntısını yazar.", "Writes I = ε / R.", "Schreibt I = U / R.") }],
          solution: L3("2. adım: I = ε / R = {A1:2} / {R} = {A2:2} A", "Step 2: I = ε / R = {A1:2} / {R} = {A2:2} A", "2. Schritt: I = U / R = {A1:2} / {R} = {A2:2} A") },
        { kind: "number", points: 2, unit: "mN", answer: "A3", decimals: 0,
          text: L3("Çubuğu sabit süratle hareket ettirmek için uygulanması gereken dış kuvvet kaç mN'dir?", "What external force must be applied to keep the rod moving at constant speed, in mN?", "Welche äußere Kraft ist nötig, damit sich der Stab mit konstanter Geschwindigkeit bewegt, in mN?"),
          partial: [{ points: 1, text: L3("Çubuğa etki eden manyetik kuvveti F = B·I·L ile bulur.", "Finds the magnetic force on the rod with F = B·I·L.", "Bestimmt die magnetische Kraft auf den Stab mit F = B·I·L.") }],
          solution: L3("3. adım: hız sabit → dış kuvvet manyetik kuvvete eşit: F = B·I·L = {B}·{A2:2}·{=L/100:2} = {A3:0} mN", "Step 3: constant speed → the external force equals the magnetic force: F = B·I·L = {B}·{A2:2}·{=L/100:2} = {A3:0} mN", "3. Schritt: konstante Geschwindigkeit → äußere Kraft = magnetische Kraft: F = B·I·L = {B}·{A2:2}·{=L/100:2} = {A3:0} mN") },
        { kind: "text", points: 4,
          text: L3("Bir arkadaşınız “Çubuk sabit süratle hareket ettiğine göre ona etki eden net kuvvet sıfırdır; o hâlde devrede harcanan elektrik enerjisi hiçbir şeyin işinden gelmez.” diyor. Bu görüşü bulduğunuz değerlerle güç hesabı yaparak değerlendiriniz.",
            "A classmate says: “Since the rod moves at constant speed, the net force on it is zero; so the electrical energy used in the circuit does not come from any work.” Evaluate this view with a power calculation using your values.",
            "Ein Mitschüler sagt: „Da sich der Stab mit konstanter Geschwindigkeit bewegt, ist die Gesamtkraft null; die im Stromkreis umgesetzte elektrische Energie stammt also aus keiner Arbeit.“ Beurteile diese Aussage mit einer Leistungsrechnung aus deinen Werten."),
          model: L3("Katılmam. Net kuvvetin sıfır olması çubuğun kinetik enerjisinin değişmediğini gösterir, hiçbir kuvvetin iş yapmadığını değil. Çubuğu hareket ettiren dış etken, manyetik kuvvete eşit büyüklükte bir kuvvetle hareket yönünde iş yapar; manyetik kuvvet ise eşit büyüklükte negatif iş yapar. Dış etkenin gücü F·v = ε·I = {=P:2} W'tır ve bu güç devrede ısıya (ya da ışığa) dönüşen elektriksel güce eşittir. Enerji, dış etkenden elektrik enerjisine aktarılmaktadır.",
            "I disagree. A zero net force only means that the rod's kinetic energy does not change, not that no force does work. The external agent moving the rod does positive work with a force equal in size to the magnetic force, while the magnetic force does an equal amount of negative work. The power of the external agent is F·v = ε·I = {=P:2} W, and it equals the electrical power turned into heat (or light) in the circuit. Energy is transferred from the external agent to electrical energy.",
            "Ich stimme nicht zu. Eine Gesamtkraft null bedeutet nur, dass sich die kinetische Energie des Stabs nicht ändert, nicht dass keine Kraft Arbeit verrichtet. Die äußere Ursache verrichtet mit einer Kraft vom Betrag der magnetischen Kraft positive Arbeit, die magnetische Kraft verrichtet gleich viel negative Arbeit. Die Leistung der äußeren Ursache ist F·v = U·I = {=P:2} W und gleich der im Stromkreis in Wärme (oder Licht) umgewandelten elektrischen Leistung. Energie wird von der äußeren Ursache in elektrische Energie umgewandelt."),
          rubric: [
            { points: 1, text: L3("Net kuvvetin sıfır olmasının yalnız kinetik enerjinin sabit kaldığını gösterdiğini söyler.", "States that zero net force only means the kinetic energy stays constant.", "Sagt, dass Gesamtkraft null nur konstante kinetische Energie bedeutet.") },
            { points: 2, text: L3("Dış etkenin gücünü ve elektriksel gücü kendi sayılarıyla hesaplayıp eşit olduğunu gösterir.", "Calculates the power of the external agent and the electrical power with own numbers and shows they are equal.", "Berechnet die Leistung der äußeren Ursache und die elektrische Leistung mit eigenen Zahlen und zeigt ihre Gleichheit.") },
            { points: 1, text: L3("Enerjinin dış etkenden elektrik enerjisine aktarıldığını belirtir.", "States that energy is transferred from the external agent to electrical energy.", "Gibt an, dass Energie von der äußeren Ursache in elektrische Energie übergeht.") },
          ] },
      ],
      scenarios: [
        { // k1 yatay raylar + direnç, çubuk sabit süratle çekiliyor
          vars: { B: { values: [0.2, 0.4, 0.5] }, L: { values: [20, 40, 50] }, v: { values: [2, 4, 5] }, R: { values: [0.5, 1, 2] },
            A1: "B * L / 100 * v", A2: "B * L / 100 * v / R", A3: "1000 * B * (B * L / 100 * v / R) * L / 100", P: "(B * L / 100 * v)^2 / R" },
          where: ["A3 >= 10", "A3 <= 500"],
          figure: (v, f) => rayFig(f, v, { xe: 100, xr: 250, vEt: true,
            eleman: (s, xe, y1, y2) => f.resistor(xe, y1, xe, y2, "") + et(f, xe - 14, (y1 + y2) / 2, "R = " + f.n(v.R) + " Ω", { a: "end" }) }),
          text: L3("Aralarındaki uzaklık L = {L} cm olan yatay, sürtünmesiz iki metal ray, bir ucundan R = {R} Ω'luk bir dirençle birleştirilmiştir. Raylar, büyüklüğü B = {B} T olan düşey düzgün manyetik alandadır. Raylar üzerindeki iletken çubuk, raylara dik kalarak v = {v} m/s sabit süratle çekiliyor (çubuğun ve rayların direnci önemsizdir). Buna göre aşağıdaki soruları cevaplayınız.",
            "Two horizontal frictionless metal rails L = {L} cm apart are joined at one end by a resistor R = {R} Ω. The rails are in a vertical uniform magnetic field of magnitude B = {B} T. A conducting rod on the rails is pulled perpendicular to them at a constant speed v = {v} m/s (the resistance of the rod and rails is negligible). Answer the following questions.",
            "Zwei waagerechte reibungsfreie Metallschienen im Abstand L = {L} cm sind an einem Ende über einen Widerstand R = {R} Ω verbunden. Die Schienen befinden sich in einem senkrechten homogenen Magnetfeld B = {B} T. Ein leitender Stab auf den Schienen wird senkrecht zu ihnen mit der konstanten Geschwindigkeit v = {v} m/s gezogen (Stab- und Schienenwiderstand vernachlässigbar). Beantworte die folgenden Fragen."),
        },
        { // k2 ters: eğik raylarda kayan çubuğun limit hızı
          vars: { m: { values: [10, 20, 40] }, T: { values: [1, 2] }, B: { values: [0.5, 1] }, L: { values: [20, 40] }, R: { values: [0.1, 0.2, 0.5] },
            al: "pick(T, 30, 37)", sn: "pick(T, 0.5, 0.6)",
            A1: "m / 1000 * 10 * pick(T, 0.5, 0.6) / (B * L / 100)", A2: "m / 1000 * 10 * pick(T, 0.5, 0.6) / (B * L / 100) * R", A3: "m / 1000 * 10 * pick(T, 0.5, 0.6) / (B * L / 100) * R / (B * L / 100)",
            P: "m / 1000 * 10 * pick(T, 0.5, 0.6) * (m / 1000 * 10 * pick(T, 0.5, 0.6) / (B * L / 100) * R / (B * L / 100))" },
          where: ["A3 >= 0.5", "A3 <= 8"],
          figure: (v, f) => egikFig(f, v),
          text: L3("Eğim açısı α = {al}° olan, aralarındaki uzaklık L = {L} cm olan iki sürtünmesiz metal ray üst uçlarından R = {R} Ω'luk bir dirençle birleştirilmiştir. Rayların düzlemine dik, büyüklüğü B = {B} T olan düzgün bir manyetik alan vardır. Kütlesi m = {m} g olan iletken bir çubuk, raylara dik kalarak serbest bırakılıyor; bir süre sonra sabit süratle (limit süratle) kaymaya başlıyor. Buna göre aşağıdaki soruları cevaplayınız (g = 10 m/s², sin {al}° = {sn}; çubuğun ve rayların direnci önemsizdir).",
            "Two frictionless metal rails inclined at α = {al}° and L = {L} cm apart are joined at their upper ends by a resistor R = {R} Ω. A uniform magnetic field of magnitude B = {B} T is perpendicular to the plane of the rails. A conducting rod of mass m = {m} g is released perpendicular to the rails; after a while it slides at a constant (terminal) speed. Answer the following questions (g = 10 m/s², sin {al}° = {sn}; the resistance of the rod and rails is negligible).",
            "Zwei reibungsfreie, um α = {al}° geneigte Metallschienen im Abstand L = {L} cm sind oben über einen Widerstand R = {R} Ω verbunden. Senkrecht zur Schienenebene herrscht ein homogenes Magnetfeld B = {B} T. Ein leitender Stab der Masse m = {m} g wird senkrecht zu den Schienen losgelassen; nach einiger Zeit gleitet er mit konstanter Geschwindigkeit (Grenzgeschwindigkeit). Beantworte die folgenden Fragen (g = 10 m/s², sin {al}° = {sn}; Stab- und Schienenwiderstand vernachlässigbar)."),
          parts: [
            { unit: "A", text: L3("Çubuk limit süratle kayarken devreden geçen akım kaç A'dir?", "What is the current in the circuit while the rod slides at terminal speed, in A?", "Wie groß ist der Strom, während der Stab mit Grenzgeschwindigkeit gleitet, in A?"),
              partial: [{ points: 1, text: L3("Limit süratte m·g·sin α = B·I·L yazar.", "Writes m·g·sin α = B·I·L at terminal speed.", "Schreibt bei Grenzgeschwindigkeit m·g·sin α = B·I·L.") }],
              solution: L3("1. adım: sürat sabit → ağırlığın eğim bileşeni manyetik kuvveti dengeler: m·g·sin α = B·I·L → I = {=m/1000:3}·10·{sn} / ({B}·{=L/100:2}) = {A1:2} A", "Step 1: constant speed → the component of the weight along the incline balances the magnetic force: m·g·sin α = B·I·L → I = {=m/1000:3}·10·{sn} / ({B}·{=L/100:2}) = {A1:2} A", "1. Schritt: konstante Geschwindigkeit → die Hangabtriebskraft hält der magnetischen Kraft das Gleichgewicht: m·g·sin α = B·I·L → I = {=m/1000:3}·10·{sn} / ({B}·{=L/100:2}) = {A1:2} A") },
            { unit: "V", text: L3("Bu durumda çubukta oluşan indüksiyon emk'sı kaç V'tur?", "What is the induced emf in the rod in this state, in V?", "Wie groß ist die induzierte Spannung im Stab in diesem Zustand, in V?"),
              partial: [{ points: 1, text: L3("ε = I·R bağıntısını kullanır.", "Uses ε = I·R.", "Verwendet U = I·R.") }],
              solution: L3("2. adım: ε = I·R = {A1:2}·{R} = {A2:2} V", "Step 2: ε = I·R = {A1:2}·{R} = {A2:2} V", "2. Schritt: U = I·R = {A1:2}·{R} = {A2:2} V") },
            { unit: "m/s", decimals: 2, text: L3("Çubuğun limit sürati kaç m/s'dir?", "What is the terminal speed of the rod, in m/s?", "Wie groß ist die Grenzgeschwindigkeit des Stabs, in m/s?"),
              partial: [{ points: 1, text: L3("ε = B·L·v bağıntısını v için düzenler.", "Rearranges ε = B·L·v for v.", "Stellt U = B·L·v nach v um.") }],
              solution: L3("3. adım: v = ε / (B·L) = {A2:2} / ({B}·{=L/100:2}) = {A3:2} m/s", "Step 3: v = ε / (B·L) = {A2:2} / ({B}·{=L/100:2}) = {A3:2} m/s", "3. Schritt: v = U / (B·L) = {A2:2} / ({B}·{=L/100:2}) = {A3:2} m/s") },
            {}],
        },
        { // k3 ters: lambanın normal yanması için gereken sürat
          vars: { U: { values: [1.5, 2.5] }, Pl: { values: [0.3, 0.75, 1.25] }, B: { values: [0.8, 1] }, L: { values: [30, 50] },
            A1: "Pl / U", A2: "U / (B * L / 100)", A3: "1000 * B * Pl / U * L / 100", P: "Pl", v: "U / (B * L / 100)" },
          where: ["A2 <= 8"],
          figure: (v, f) => rayFig(f, v, { xe: 120, xr: 260, vEt: false,
            eleman: (s, xe, y1, y2) => { const m = (y1 + y2) / 2; return f.line(xe, y1, xe, m - 12) + f.line(xe, m + 12, xe, y2) + f.ampul(xe, m, 12) + et(f, xe - 20, m - 8, f.n(v.U) + " V", { a: "end" }) + et(f, xe - 20, m + 8, f.n(v.Pl) + " W", { a: "end" }); } }),
          text: L3("Aralarındaki uzaklık L = {L} cm olan yatay iki metal ray, bir ucundan üzerinde “{U} V – {Pl} W” yazan küçük bir lambayla birleştirilmiştir. Raylar, büyüklüğü B = {B} T olan düşey düzgün manyetik alandadır. Raylar üzerindeki iletken çubuk sabit süratle çekilerek lambanın normal parlaklıkta yanması sağlanmak isteniyor (çubuğun ve rayların direnci ile sürtünme önemsizdir). Buna göre aşağıdaki soruları cevaplayınız.",
            "Two horizontal metal rails L = {L} cm apart are joined at one end by a small lamp marked “{U} V – {Pl} W”. The rails are in a vertical uniform magnetic field of magnitude B = {B} T. A conducting rod on the rails is to be pulled at constant speed so that the lamp shines at its normal brightness (the resistance of the rod and rails and friction are negligible). Answer the following questions.",
            "Zwei waagerechte Metallschienen im Abstand L = {L} cm sind an einem Ende über ein kleines Lämpchen mit der Aufschrift „{U} V – {Pl} W“ verbunden. Die Schienen befinden sich in einem senkrechten homogenen Magnetfeld B = {B} T. Ein leitender Stab auf den Schienen soll mit konstanter Geschwindigkeit gezogen werden, sodass das Lämpchen normal leuchtet (Stab- und Schienenwiderstand sowie Reibung vernachlässigbar). Beantworte die folgenden Fragen."),
          parts: [
            { unit: "A", text: L3("Lamba normal yanarken devreden geçen akım kaç A'dir?", "What is the current in the circuit when the lamp shines normally, in A?", "Wie groß ist der Strom, wenn das Lämpchen normal leuchtet, in A?"),
              partial: [{ points: 1, text: L3("P = U·I bağıntısını kullanır.", "Uses P = U·I.", "Verwendet P = U·I.") }],
              solution: L3("1. adım: I = P / U = {Pl} / {U} = {A1:2} A", "Step 1: I = P / U = {Pl} / {U} = {A1:2} A", "1. Schritt: I = P / U = {Pl} / {U} = {A1:2} A") },
            { unit: "m/s", decimals: 2, text: L3("Çubuk kaç m/s süratle çekilmelidir?", "At what speed must the rod be pulled, in m/s?", "Mit welcher Geschwindigkeit muss der Stab gezogen werden, in m/s?"),
              partial: [{ points: 1, text: L3("Lambanın gerilimini indüksiyon emk'sına eşitler.", "Sets the lamp voltage equal to the induced emf.", "Setzt die Lampenspannung gleich der induzierten Spannung.") }],
              solution: L3("2. adım: ε = U olmalı: B·L·v = {U} → v = {U} / ({B}·{=L/100:2}) = {A2:2} m/s", "Step 2: ε must equal U: B·L·v = {U} → v = {U} / ({B}·{=L/100:2}) = {A2:2} m/s", "2. Schritt: U_ind muss gleich U sein: B·L·v = {U} → v = {U} / ({B}·{=L/100:2}) = {A2:2} m/s") },
            { solution: L3("3. adım: F = B·I·L = {B}·{A1:2}·{=L/100:2} = {A3:0} mN", "Step 3: F = B·I·L = {B}·{A1:2}·{=L/100:2} = {A3:0} mN", "3. Schritt: F = B·I·L = {B}·{A1:2}·{=L/100:2} = {A3:0} mN") },
            {}],
        },
        { // k4 çubuğun kendi direnci var, direncin uçlarına voltmetre bağlı
          vars: { B: { values: [0.5, 0.8] }, L: { values: [40, 50] }, v: { values: [3, 4, 6] }, r: { values: [0.5, 1] }, R: { values: [2, 4, 5] },
            A1: "B * L / 100 * v", A2: "B * L / 100 * v / (R + r)", A3: "B * L / 100 * v / (R + r) * R", P: "(B * L / 100 * v)^2 / (R + r)" },
          figure: (v, f) => rayFig(f, v, { xe: 130, xr: 270, vEt: true,
            eleman: (s, xe, y1, y2) => { const m = (y1 + y2) / 2, xv = 62; return f.resistor(xe, y1, xe, y2, "") + et(f, xe + 12, m, "R", { a: "start" }) +
              f.polyline([[xe, y1], [xv, y1], [xv, m - 12]]) + f.polyline([[xv, m + 12], [xv, y2], [xe, y2]]) + f.voltmetre(xv, m) + f.dot(xe, y1, 2.5) + f.dot(xe, y2, 2.5) +
              et(f, (xe + 400) / 2, y2 + 30, "R = " + f.n(v.R) + " Ω,  r = " + f.n(v.r) + " Ω"); },
            ek: (xr, y1, y2) => et(f, xr, y1 - 18, "r") }),
          text: L3("Aralarındaki uzaklık L = {L} cm olan yatay iki metal ray bir ucundan R = {R} Ω'luk bir dirençle birleştirilmiş, direncin uçlarına ideal bir voltmetre bağlanmıştır. Raylar, büyüklüğü B = {B} T olan düşey düzgün manyetik alandadır. Direnci r = {r} Ω olan iletken çubuk raylar üzerinde v = {v} m/s sabit süratle çekiliyor (rayların direnci önemsizdir). Buna göre aşağıdaki soruları cevaplayınız.",
            "Two horizontal metal rails L = {L} cm apart are joined at one end by a resistor R = {R} Ω, across which an ideal voltmeter is connected. The rails are in a vertical uniform magnetic field of magnitude B = {B} T. A conducting rod of resistance r = {r} Ω is pulled along the rails at a constant speed v = {v} m/s (the resistance of the rails is negligible). Answer the following questions.",
            "Zwei waagerechte Metallschienen im Abstand L = {L} cm sind an einem Ende über einen Widerstand R = {R} Ω verbunden; an den Widerstand ist ein idealer Spannungsmesser angeschlossen. Die Schienen befinden sich in einem senkrechten homogenen Magnetfeld B = {B} T. Ein leitender Stab mit dem Widerstand r = {r} Ω wird mit der konstanten Geschwindigkeit v = {v} m/s über die Schienen gezogen (Schienenwiderstand vernachlässigbar). Beantworte die folgenden Fragen."),
          parts: [{},
            { partial: [{ points: 1, text: L3("Çubuğun direncini devreye seri olarak katar.", "Includes the rod's resistance in series.", "Berücksichtigt den Stabwiderstand in Reihe.") }],
              solution: L3("2. adım: çubuk iç direnci r olan bir üreteç gibidir: I = ε / (R + r) = {A1:2} / ({R} + {r}) = {A2:2} A", "Step 2: the rod acts like a source with internal resistance r: I = ε / (R + r) = {A1:2} / ({R} + {r}) = {A2:2} A", "2. Schritt: Der Stab wirkt wie eine Quelle mit Innenwiderstand r: I = U / (R + r) = {A1:2} / ({R} + {r}) = {A2:2} A") },
            { unit: "V", decimals: 2, text: L3("Voltmetre kaç V gösterir?", "What does the voltmeter read, in V?", "Was zeigt der Spannungsmesser an, in V?"),
              partial: [{ points: 1, text: L3("Voltmetrenin yalnız R'nin uçlarındaki gerilimi ölçtüğünü kullanır.", "Uses that the voltmeter measures only the voltage across R.", "Nutzt, dass der Spannungsmesser nur die Spannung an R misst.") }],
              solution: L3("3. adım: U = I·R = {A2:2}·{R} = {A3:2} V (ε'dan I·r = {=A2*r:2} V kadar küçük)", "Step 3: U = I·R = {A2:2}·{R} = {A3:2} V (smaller than ε by I·r = {=A2*r:2} V)", "3. Schritt: U = I·R = {A2:2}·{R} = {A3:2} V (um I·r = {=A2*r:2} V kleiner als die induzierte Spannung)") },
            {}],
        },
        { // k5 ters: makaradan sarkan ağırlığın çektiği çubuğun limit sürati
          vars: { M: { values: [10, 20, 50] }, mc: { values: [20, 30] }, B: { values: [0.5, 1] }, L: { values: [20, 50] }, R: { values: [0.2, 0.5, 1] },
            A1: "M / 1000 * 10 / (B * L / 100)", A2: "M / 1000 * 10 / (B * L / 100) * R", A3: "M / 1000 * 10 / (B * L / 100) * R / (B * L / 100)", P: "M / 1000 * 10 * (M / 1000 * 10 / (B * L / 100) * R / (B * L / 100))" },
          where: ["A3 >= 0.5", "A3 <= 8"],
          figure: (v, f) => rayFig(f, v, { xe: 100, xr: 230, vYok: true, dimYok: true, bos: (x, y) => x > 230 && Math.abs(y - (46 + 1.5 * v.L)) < 10,
            eleman: (s, xe, y1, y2) => f.resistor(xe, y1, xe, y2, "") + et(f, xe - 14, (y1 + y2) / 2, "R = " + f.n(v.R) + " Ω", { a: "end" }),
            ek: (xr, y1, y2) => { const m = (y1 + y2) / 2, xp = 404; return f.line(xr, m, xp, m, "thin") + f.circle(xp, m, 8, "obj") + f.dot(xp, m, 2) + f.rect(xp - 10, y2 + 18, 20, 16, "obj") + f.line(xp + 8, m, xp + 8, y2 + 18, "thin") + et(f, xp - 14, y2 + 26, "M", { a: "end" }); } }),
          text: L3("Aralarındaki uzaklık L = {L} cm olan yatay, sürtünmesiz iki metal ray bir ucundan R = {R} Ω'luk bir dirençle birleştirilmiştir ve B = {B} T büyüklüğündeki düşey düzgün manyetik alandadır. Kütlesi {mc} g olan iletken çubuğun ortasına bağlı hafif bir ip, masanın kenarındaki sürtünmesiz makaradan geçirilmiş ve ucuna kütlesi M = {M} g olan bir cisim asılmıştır. Sistem serbest bırakılıyor; bir süre sonra çubuk sabit süratle (limit süratle) hareket ediyor. Buna göre aşağıdaki soruları cevaplayınız (g = 10 m/s²; çubuğun ve rayların direnci önemsizdir).",
            "Two horizontal frictionless metal rails L = {L} cm apart are joined at one end by a resistor R = {R} Ω and lie in a vertical uniform magnetic field of magnitude B = {B} T. A light string tied to the middle of a conducting rod of mass {mc} g passes over a frictionless pulley at the edge of the table, and a body of mass M = {M} g hangs from its end. The system is released; after a while the rod moves at a constant (terminal) speed. Answer the following questions (g = 10 m/s²; the resistance of the rod and rails is negligible).",
            "Zwei waagerechte reibungsfreie Metallschienen im Abstand L = {L} cm sind an einem Ende über einen Widerstand R = {R} Ω verbunden und liegen in einem senkrechten homogenen Magnetfeld B = {B} T. Ein leichter Faden ist an der Mitte eines leitenden Stabs der Masse {mc} g befestigt, läuft über eine reibungsfreie Rolle an der Tischkante und trägt am Ende einen Körper der Masse M = {M} g. Das System wird losgelassen; nach einiger Zeit bewegt sich der Stab mit konstanter Geschwindigkeit (Grenzgeschwindigkeit). Beantworte die folgenden Fragen (g = 10 m/s²; Stab- und Schienenwiderstand vernachlässigbar)."),
          parts: [
            { unit: "A", text: L3("Çubuk limit süratle hareket ederken devreden geçen akım kaç A'dir?", "What is the current in the circuit while the rod moves at terminal speed, in A?", "Wie groß ist der Strom, während sich der Stab mit Grenzgeschwindigkeit bewegt, in A?"),
              partial: [{ points: 1, text: L3("Sabit süratte ipteki gerilmenin M·g olduğunu ve B·I·L'ye eşit olduğunu yazar.", "Writes that at constant speed the string tension is M·g and equals B·I·L.", "Schreibt, dass die Fadenkraft bei konstanter Geschwindigkeit M·g ist und gleich B·I·L.") }],
              solution: L3("1. adım: sürat sabit → asılı cisim için T = M·g, çubuk için T = B·I·L. I = M·g / (B·L) = {=M/1000:3}·10 / ({B}·{=L/100:2}) = {A1:2} A (çubuğun kütlesi limit süratte rol oynamaz)", "Step 1: constant speed → for the hanging body T = M·g, for the rod T = B·I·L. I = M·g / (B·L) = {=M/1000:3}·10 / ({B}·{=L/100:2}) = {A1:2} A (the rod's mass plays no role at terminal speed)", "1. Schritt: konstante Geschwindigkeit → für den hängenden Körper T = M·g, für den Stab T = B·I·L. I = M·g / (B·L) = {=M/1000:3}·10 / ({B}·{=L/100:2}) = {A1:2} A (die Stabmasse spielt bei Grenzgeschwindigkeit keine Rolle)") },
            { unit: "V", text: L3("Bu durumda çubukta oluşan indüksiyon emk'sı kaç V'tur?", "What is the induced emf in the rod in this state, in V?", "Wie groß ist die induzierte Spannung im Stab in diesem Zustand, in V?"),
              partial: [{ points: 1, text: L3("ε = I·R bağıntısını kullanır.", "Uses ε = I·R.", "Verwendet U = I·R.") }],
              solution: L3("2. adım: ε = I·R = {A1:2}·{R} = {A2:2} V", "Step 2: ε = I·R = {A1:2}·{R} = {A2:2} V", "2. Schritt: U = I·R = {A1:2}·{R} = {A2:2} V") },
            { unit: "m/s", decimals: 2, text: L3("Çubuğun limit sürati kaç m/s'dir?", "What is the terminal speed of the rod, in m/s?", "Wie groß ist die Grenzgeschwindigkeit des Stabs, in m/s?"),
              partial: [{ points: 1, text: L3("ε = B·L·v bağıntısını v için düzenler.", "Rearranges ε = B·L·v for v.", "Stellt U = B·L·v nach v um.") }],
              solution: L3("3. adım: v = ε / (B·L) = {A2:2} / ({B}·{=L/100:2}) = {A3:2} m/s", "Step 3: v = ε / (B·L) = {A2:2} / ({B}·{=L/100:2}) = {A3:2} m/s", "3. Schritt: v = U / (B·L) = {A2:2} / ({B}·{=L/100:2}) = {A3:2} m/s") },
            {}],
        },
      ],
    });
  }
  // << yazili-manyetizma-kayan-cubuk
})();
