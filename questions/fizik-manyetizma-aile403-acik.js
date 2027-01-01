// FİZİK · manyetizma (eski programda 10. sınıf, Maarif 11; açık uçlu) — #403: 10'un altındaki hücreyi tamamlama.
//   yazili-manyetizma-yayli-cubuk-denge (FİZ.11.2.8): yaylara asılı çubukta manyetik kuvvetin ağırlığı dengelemesi
//   yazili-manyetizma-motor-cerceve-kuvvet (FİZ.11.2.9): alan içindeki akım çerçevesinde kuvvet çifti (motor ilkesi)
//   yazili-manyetizma-iki-makara-alan (FİZ.11.2.6): iki akım makarasının içindeki manyetik alanları karşılaştırma
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s²; cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile403.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const rk = (e, k) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const add = (t) => QB.add({ subject: "fizik", topic: "manyetizma", grade: 10, type: "yazili", ...t });

  // ======================= 1) yaylara asılı çubuk: manyetik kuvvet = ağırlık =======================
  {
    // o: {w çubuk px, tek, cerceve, alan [x1,x2,y1,y2], isaret, adB, olcu: [x1, x2, etiket] (alanın altında ölçü)}
    const fig = (f, v, o) => {
      const s = f.svg(340, 230), cx = 160, yc = 120;
      s.add(f.yayliCubuk({ cx, yT: 18, yc, w: o.w, tek: o.tek, cerceve: o.cerceve, alan: o.alan, isaret: o.isaret, adB: o.adB }));
      const xk = o.tek ? cx : cx - o.w / 2 + 16; // yay etiketi alanın üstünde, sol yayın solunda
      s.add(f.text(xk - 12, o.cerceve ? 32 : 40, "k", { a: "end", halo: true }));
      if (o.olcu) s.add(f.dimH(o.olcu[0], o.olcu[1], o.alan[3] + 12, o.olcu[2], true, true));
      (o.not || []).forEach((t, i) => s.add(f.text(336, 200 + 18 * i, t, { a: "end", size: 12, halo: true })));
      return s;
    };
    const YON = [L3("Sağa doğru", "To the right", "Nach rechts"), L3("Sola doğru", "To the left", "Nach links")];
    add({
      id: "yazili-manyetizma-yayli-cubuk-denge", level: 2, aile: "manyetizma-yayli-cubuk-yazili", outcome: "FİZ.11.2.8",
      parts: [
        { kind: "select", points: 1, options: YON, answer: "yonI",
          text: L3("Yayların uzamasının sıfır olması için teldeki akım hangi yönde olmalıdır?", "In which direction must the current in the wire flow for the springs to have zero extension?", "In welche Richtung muss der Strom im Leiter fließen, damit die Federn nicht gedehnt sind?"),
          solution: L3("Manyetik kuvvet yukarı olmalı. Sağ el kuralına göre alan {if:yonI == 1|sayfa düzleminden içeri olduğundan akım sağa|sayfa düzleminden dışarı olduğundan akım sola} doğru olmalıdır.",
            "The magnetic force must point up. By the right-hand rule, since the field points {if:yonI == 1|into the page the current must flow to the right|out of the page the current must flow to the left}.",
            "Die magnetische Kraft muss nach oben zeigen. Nach der Rechte-Hand-Regel muss der Strom, da das Feld {if:yonI == 1|in die Zeichenebene zeigt, nach rechts|aus der Zeichenebene zeigt, nach links} fließen.") },
        { kind: "number", points: 3, unit: U("A"), answer: "I", decimals: 1,
          partial: [{ points: 1, text: L3("Manyetik kuvveti ağırlığa eşitler: B · I · L = m · g.", "Sets the magnetic force equal to the weight: B · I · L = m · g.", "Setzt die magnetische Kraft gleich dem Gewicht: B · I · L = m · g.") }],
          text: L3("Yayların uzamasının sıfır olması için teldeki akım kaç A olmalıdır? (g = 10 m/s²)", "What current, in A, must flow in the wire for the springs to have zero extension? (g = 10 m/s²)", "Welche Stromstärke in A muss im Leiter fließen, damit die Federn nicht gedehnt sind? (g = 10 m/s²)"),
          solution: L3("Alan içindeki tel boyu L = {=Le*100:0} cm, kütle m = {=mk*1000:0} g. B · I · L = m · g → I = {=mk:3} · 10 / ({=B:2} · {=Le:2}) = {I} A.",
            "Length of wire inside the field L = {=Le*100:0} cm, mass m = {=mk*1000:0} g. B · I · L = m · g → I = {=mk:3} · 10 / ({=B:2} · {=Le:2}) = {I} A.",
            "Leiterlänge im Feld L = {=Le*100:0} cm, Masse m = {=mk*1000:0} g. B · I · L = m · g → I = {=mk:3} · 10 / ({=B:2} · {=Le:2}) = {I} A.") },
        { kind: "number", points: 2, unit: U("cm"), answer: "x", decimals: 1,
          partial: [{ points: 1, text: L3("Akım ters çevrilince yayların taşıdığı yükün 2 · m · g olduğunu belirtir.", "States that with the current reversed the springs carry 2 · m · g.", "Gibt an, dass die Federn bei umgekehrtem Strom 2 · m · g tragen.") }],
          text: L3("Akımın büyüklüğü aynı kalıp yönü ters çevrilirse {if:n == 1|yayın|her bir yayın} uzaması kaç cm olur?", "If the current keeps its size but is reversed, what is the extension of {if:n == 1|the spring|each spring}, in cm?", "Wenn der Strom gleich stark bleibt, aber umgekehrt wird, wie groß ist die Dehnung {if:n == 1|der Feder|jeder Feder} in cm?"),
          solution: L3("Manyetik kuvvet aşağı döner: yaylar m · g + m · g = {=2*mk*10:2} N taşır. {if:n == 1|Tek yay: x = {=2*mk*10:2} / {k}|Her yay yarısını taşır: x = {=mk*10:2} / {k}} = {=x/100:3} m = {x} cm.",
            "The magnetic force now points down: the springs carry m · g + m · g = {=2*mk*10:2} N. {if:n == 1|One spring: x = {=2*mk*10:2} / {k}|Each spring carries half: x = {=mk*10:2} / {k}} = {=x/100:3} m = {x} cm.",
            "Die magnetische Kraft zeigt nun nach unten: Die Federn tragen m · g + m · g = {=2*mk*10:2} N. {if:n == 1|Eine Feder: x = {=2*mk*10:2} / {k}|Jede Feder trägt die Hälfte: x = {=mk*10:2} / {k}} = {=x/100:3} m = {x} cm.") },
        { kind: "text", points: 2,
          text: L3("Manyetik kuvvetin yönünü nasıl belirlediğinizi açıklayınız. Akım iki katına çıkarılırsa çubuğa ne olur?", "Explain how you found the direction of the magnetic force. What happens to the rod if the current is doubled?", "Erklären Sie, wie Sie die Richtung der magnetischen Kraft bestimmt haben. Was geschieht mit dem Stab, wenn der Strom verdoppelt wird?"),
          model: L3("Sağ elin dört parmağı akım yönünü, avuç içinden çıkan yön alanı gösterecek biçimde tutulunca baş parmak kuvvetin yönünü verir; kuvvet hem akıma hem alana diktir. F = B · I · L olduğundan akım iki katına çıkınca kuvvet ağırlığın iki katı olur, net kuvvet yukarı döner ve çubuk yayları sıkıştırarak yukarı çıkar.",
            "Holding the right hand so that the fingers show the current and the field comes out of the palm, the thumb gives the force; the force is perpendicular to both the current and the field. Since F = B · I · L, doubling the current makes the force twice the weight, the net force points up and the rod rises, compressing the springs.",
            "Hält man die rechte Hand so, dass die Finger in Stromrichtung zeigen und das Feld aus der Handfläche tritt, gibt der Daumen die Kraft an; sie steht senkrecht auf Strom und Feld. Wegen F = B · I · L wird die Kraft bei doppeltem Strom doppelt so groß wie das Gewicht, die Nettokraft zeigt nach oben und der Stab steigt und staucht die Federn."),
          rubric: [{ points: 1, text: L3("Sağ el kuralını (ya da kuvvetin akıma ve alana dik olduğunu) doğru kullanır.", "Uses the right-hand rule correctly (or that the force is perpendicular to current and field).", "Wendet die Rechte-Hand-Regel richtig an (oder dass die Kraft senkrecht auf Strom und Feld steht).") },
            { points: 1, text: L3("Kuvvetin akımla doğru orantılı arttığını ve çubuğun yukarı hareket edeceğini belirtir.", "States that the force grows in proportion to the current and the rod moves up.", "Gibt an, dass die Kraft proportional zum Strom wächst und der Stab sich nach oben bewegt.") }] },
      ],
      scenarios: [
        { // k1 laboratuvar: iki yaylı çubuk, tamamı içeri alanda
          vars: { n: 2, yonI: 1, B: 0.5, L: { values: [20, 40] }, m: { values: [40, 60, 80] }, k: 20, Le: "L / 100", mk: "m / 1000", I: "mk * 10 / (B * Le)", x: "2 * mk * 10 / (n * k) * 100" },
          where: [rk("I", 1), rk("x", 1)],
          figure: (v, f) => fig(f, v, { w: 160, alan: [60, 260, 66, 160], isaret: "×", adB: "B = " + f.n(v.B, 1) + " T", olcu: [80, 240, "L = " + f.$("L") + " cm"], not: ["m = " + f.$("m") + " g"] }),
          text: X((w) => w("Laboratuvarda kütlesi {m} g, boyu {L} cm olan yatay iletken çubuk, yay sabiti {k} N/m olan özdeş iki yayla tavana asılmıştır. Çubuğun tamamı, şekildeki gibi sayfa düzleminden içeri doğru olan B = {B} T büyüklüğünde düzgün bir manyetik alanın içindedir.",
            "In a lab, a horizontal conducting rod of mass {m} g and length {L} cm hangs from the ceiling on two identical springs with spring constant {k} N/m. The whole rod lies in a uniform magnetic field of B = {B} T pointing into the page, as shown.",
            "Im Labor hängt ein waagerechter leitender Stab (Masse {m} g, Länge {L} cm) an zwei gleichen Federn mit der Federkonstante {k} N/m an der Decke. Der ganze Stab liegt in einem homogenen Magnetfeld B = {B} T, das in die Zeichenebene zeigt.")),
        },
        { // k2 tek yay, alan dışarı
          vars: { n: 1, yonI: 2, B: 0.2, L: 50, m: { values: [50, 100] }, k: { values: [25, 50] }, Le: "L / 100", mk: "m / 1000", I: "mk * 10 / (B * Le)", x: "2 * mk * 10 / (n * k) * 100" },
          where: [rk("I", 1), rk("x", 1)],
          figure: (v, f) => fig(f, v, { w: 200, tek: true, alan: [50, 270, 66, 160], isaret: "•", adB: "B = " + f.n(v.B, 1) + " T", olcu: [60, 260, "L = " + f.$("L") + " cm"], not: ["m = " + f.$("m") + " g"] }),
          text: X((w) => w("Boyu {L} cm, kütlesi {m} g olan düz bir bakır tel, ortasından yay sabiti {k} N/m olan tek bir yayla asılmıştır. Tel, sayfa düzleminden dışarı doğru olan B = {B} T büyüklüğünde düzgün manyetik alanın içinde yatay durmaktadır.",
            "A straight copper wire of length {L} cm and mass {m} g hangs by its middle from a single spring with spring constant {k} N/m. The wire is horizontal inside a uniform magnetic field of B = {B} T pointing out of the page.",
            "Ein gerader Kupferdraht (Länge {L} cm, Masse {m} g) hängt in der Mitte an einer einzigen Feder mit der Federkonstante {k} N/m. Der Draht liegt waagerecht in einem homogenen Magnetfeld B = {B} T, das aus der Zeichenebene zeigt.")),
        },
        { // k3 dikdörtgen çerçeve: yalnız alt kenar alanda
          vars: { n: 2, yonI: 1, B: 0.4, L: 25, m: { values: [30, 50, 70] }, k: 10, Le: "L / 100", mk: "m / 1000", I: "mk * 10 / (B * Le)", x: "2 * mk * 10 / (n * k) * 100" },
          where: [rk("I", 1), rk("x", 1)],
          figure: (v, f) => fig(f, v, { w: 150, cerceve: 50, alan: [40, 280, 96, 164], isaret: "×", adB: "B = " + f.n(v.B, 1) + " T", olcu: [85, 235, FC(f, "alt kenar", "bottom side", "untere Seite") + " " + f.$("L") + " cm"], not: [FC(f, "çerçeve", "frame", "Rahmen") + ": " + f.$("m") + " g"] }),
          text: X((w) => w("Kütlesi {m} g olan dikdörtgen biçimli iletken bir çerçeve, yay sabiti {k} N/m olan özdeş iki yayla asılmıştır. Çerçevenin yalnızca {L} cm uzunluğundaki yatay alt kenarı, sayfa düzleminden içeri doğru B = {B} T büyüklüğündeki düzgün manyetik alanın içindedir; üst kenarı alanın dışında kalır. Çerçevenin düşey kenarlarındaki kuvvetler birbirini götürmektedir.",
            "A rectangular conducting frame of mass {m} g hangs on two identical springs with spring constant {k} N/m. Only its horizontal bottom side, {L} cm long, lies in the uniform magnetic field of B = {B} T pointing into the page; the top side is outside the field. The forces on the vertical sides cancel.",
            "Ein rechteckiger leitender Rahmen (Masse {m} g) hängt an zwei gleichen Federn mit der Federkonstante {k} N/m. Nur seine waagerechte untere Seite ({L} cm) liegt im homogenen Magnetfeld B = {B} T, das in die Zeichenebene zeigt; die obere Seite liegt außerhalb. Die Kräfte auf die senkrechten Seiten heben sich auf.")),
        },
        { // k4 çubuk alandan uzun: etkin uzunluk = alan bölgesinin genişliği
          vars: { n: 2, yonI: 1, B: 0.6, d: { values: [20, 30] }, m: { values: [36, 72] }, k: 36, Le: "d / 100", mk: "m / 1000", I: "mk * 10 / (B * Le)", x: "2 * mk * 10 / (n * k) * 100" },
          where: [rk("I", 1), rk("x", 1)],
          figure: (v, f) => fig(f, v, { w: 240, alan: [160 - v.d * 3, 160 + v.d * 3, 66, 160], isaret: "×", adB: "B = " + f.n(v.B, 1) + " T", olcu: [160 - v.d * 3, 160 + v.d * 3, "d = " + f.$("d") + " cm"], not: [FC(f, "çubuk", "rod", "Stab") + ": 60 cm, " + f.$("m") + " g"] }),
          text: X((w) => w("Boyu 60 cm, kütlesi {m} g olan iletken çubuk, yay sabiti {k} N/m olan özdeş iki yayla asılıdır. Sayfa düzleminden içeri doğru olan B = {B} T büyüklüğündeki düzgün manyetik alan, şekildeki gibi yalnızca d = {d} cm genişliğindeki bir bölgede vardır; çubuğun kalan kısmı alanın dışındadır.",
            "A conducting rod 60 cm long with mass {m} g hangs on two identical springs with spring constant {k} N/m. The uniform magnetic field of B = {B} T, pointing into the page, exists only in a region d = {d} cm wide, as shown; the rest of the rod is outside the field.",
            "Ein 60 cm langer leitender Stab (Masse {m} g) hängt an zwei gleichen Federn mit der Federkonstante {k} N/m. Das homogene Magnetfeld B = {B} T, das in die Zeichenebene zeigt, gibt es nur in einem d = {d} cm breiten Bereich; der Rest des Stabes liegt außerhalb.")),
        },
        { // k5 kütle boyca yoğunluktan; alan mT ve dışarı
          vars: { n: 2, yonI: 2, BmT: 250, B: "BmT / 1000", lam: { values: [2, 3] }, L: { values: [20, 25] }, k: 50, Le: "L / 100", m: "lam * L", mk: "m / 1000", I: "mk * 10 / (B * Le)", x: "2 * mk * 10 / (n * k) * 100" },
          where: [rk("I", 1), rk("x", 1)],
          figure: (v, f) => fig(f, v, { w: 170, alan: [55, 265, 66, 160], isaret: "•", adB: "B = " + f.$("BmT") + " mT", olcu: [75, 245, "L = " + f.$("L") + " cm"], not: ["λ = " + f.$("lam") + " g/cm"] }),
          text: X((w) => w("Bir öğrenci, birim uzunluğunun kütlesi {lam} g/cm olan kalın bir telden {L} cm boyunda bir parça keserek yay sabiti {k} N/m olan özdeş iki yayla yatay olarak asıyor. Tel parçasının tamamı, sayfa düzleminden dışarı doğru olan {BmT} mT büyüklüğündeki düzgün manyetik alanın içindedir.",
            "A student cuts a {L} cm piece from a thick wire whose mass per unit length is {lam} g/cm and hangs it horizontally on two identical springs with spring constant {k} N/m. The whole piece lies in a uniform magnetic field of {BmT} mT pointing out of the page.",
            "Ein Schüler schneidet von einem dicken Draht mit {lam} g/cm Masse pro Länge ein {L} cm langes Stück ab und hängt es waagerecht an zwei gleiche Federn mit der Federkonstante {k} N/m. Das ganze Stück liegt in einem homogenen Magnetfeld von {BmT} mT, das aus der Zeichenebene zeigt.")),
        },
      ],
    });
  }

  // ======================= 2) motor ilkesi: alan içinde akım çerçevesi =======================
  {
    // N–S kutupları arasında yatay alan; çerçeve sayfa düzleminde (düzlemi alana paralel). Köşeler K (sol üst), L (sol alt), M (sağ alt), P (sağ üst).
    const fig = (f, v, o) => {
      const s = f.svg(340, 252), w = o.w, h = o.h, x1 = 170 - w / 2, x2 = 170 + w / 2, y1 = 128 - h / 2, y2 = 128 + h / 2;
      s.add(f.rect(14, 48, 34, 160, "thead", 2), f.rect(292, 48, 34, 160, "thead", 2), f.text(31, 128, "N", { cls: "b" }), f.text(309, 128, "S", { cls: "b" }));
      s.add(f.arrow(58, 20, 282, 20, "ln"), f.arrow(58, 34, 282, 34, "ln"), f.text(294, 27, "B", { a: "start", cls: "b", halo: true }));
      s.add(f.polyline([[x1, y1], [x1, y2], [x2, y2], [x2, y1], [x1, y1]], "ln thick"));
      s.add(f.arrow(x1, 128 - 8, x1, 128 + 8, "acc"), f.arrow(170 - 8, y2, 170 + 8, y2, "acc"), f.arrow(x2, 128 + 8, x2, 128 - 8, "acc"), f.arrow(170 + 8, y1, 170 - 8, y1, "acc"));
      s.add(f.text(x1 - 8, y1 - 9, "K", { cls: "b" }), f.text(x1 - 8, y2 + 9, "L", { cls: "b" }), f.text(x2 + 8, y2 + 9, "M", { cls: "b" }), f.text(x2 + 8, y1 - 9, "P", { cls: "b" }));
      s.add(f.text(x1 + 12, 128, "I", { a: "start", cls: "b" }), f.dimV(x1 - 22, y1, y2, "a", true, true), f.dimH(x1, x2, y2 + 14, "b", true, true));
      s.add(f.text(170, 242, o.not, { size: 12, halo: true }));
      return s;
    };
    const KEN = [L3("KL ve MP", "KL and MP", "KL und MP"), L3("LM ve PK", "LM and PK", "LM und PK"), L3("Dört kenarın hepsine kuvvet etki eder", "A force acts on all four sides", "Auf alle vier Seiten wirkt eine Kraft")];
    add({
      id: "yazili-manyetizma-motor-cerceve-kuvvet", level: 3, aile: "manyetizma-motor-cerceve-yazili", outcome: "FİZ.11.2.9",
      parts: [
        { kind: "select", points: 1, options: KEN, answer: "2",
          text: L3("Çerçevenin hangi kenarlarına manyetik kuvvet etki etmez?", "On which sides of the frame does no magnetic force act?", "Auf welche Seiten des Rahmens wirkt keine magnetische Kraft?"),
          solution: L3("LM ve PK kenarlarındaki akım alana paraleldir; akım alana paralel olunca manyetik kuvvet sıfırdır.", "The current in sides LM and PK is parallel to the field; a current parallel to the field feels no magnetic force.", "Der Strom in den Seiten LM und PK ist parallel zum Feld; dann ist die magnetische Kraft null.") },
        { kind: "number", points: 2, unit: U("N"), answer: "F", decimals: 2,
          partial: [{ points: 1, text: L3("F = N · B · I · a bağıntısını yazar.", "Writes F = N · B · I · a.", "Schreibt F = N · B · I · a auf.") }],
          text: L3("KL kenarına etki eden manyetik kuvvet kaç N'dur?", "What is the magnetic force on side KL, in N?", "Wie groß ist die magnetische Kraft auf die Seite KL, in N?"),
          solution: L3("F = N · B · I · a = {Ns} · {=BT:2} · {=I:1} · {=a/100:2} = {F} N.", "F = N · B · I · a = {Ns} · {=BT:2} · {=I:1} · {=a/100:2} = {F} N.", "F = N · B · I · a = {Ns} · {=BT:2} · {=I:1} · {=a/100:2} = {F} N.") },
        { kind: "number", points: 2, unit: U("N·cm"), answer: "tau", decimals: 1,
          partial: [{ points: 1, text: L3("KL ve MP'deki kuvvetlerin zıt yönlü, eşit büyüklükte (kuvvet çifti) olduğunu belirtir.", "States that the forces on KL and MP are equal and opposite (a couple).", "Gibt an, dass die Kräfte auf KL und MP gleich groß und entgegengesetzt sind (Kräftepaar).") }],
          text: L3("KL ve MP kenarlarındaki kuvvetlerin oluşturduğu kuvvet çiftinin çerçeveyi döndürme etkisi (momenti) kaç N·cm'dir?", "What is the turning effect (moment) of the couple formed by the forces on KL and MP, in N·cm?", "Wie groß ist die Drehwirkung (das Moment) des Kräftepaars aus den Kräften auf KL und MP, in N·cm?"),
          solution: L3("Kuvvetler zıt yönlü ve aralarındaki uzaklık b = {b} cm: M = F · b = {F} · {b} = {tau} N·cm.", "The forces are opposite and {b} cm apart: M = F · b = {F} · {b} = {tau} N·cm.", "Die Kräfte sind entgegengesetzt und {b} cm voneinander entfernt: M = F · b = {F} · {b} = {tau} N·cm.") },
        { kind: "text", points: 2,
          text: L3("Bir doğru akım motorunda çerçevenin hep aynı yönde dönmesi için akımın yönü her yarım turda neden değiştirilir? Açıklayınız.", "In a DC motor, why is the current reversed every half turn so that the frame keeps turning the same way? Explain.", "Warum wird in einem Gleichstrommotor der Strom nach jeder halben Umdrehung umgepolt, damit der Rahmen in derselben Richtung weiterdreht? Erklären Sie."),
          model: L3("Çerçeve düzlemi alana dik olunca kuvvetler aynı doğrultuya gelir ve döndürme etkisi sıfırlanır. Çerçeve eylemsizlikle bu konumu geçtiğinde akım aynı yönde kalsaydı kuvvetler onu geri döndürürdü. Komütatör (fırçalar) her yarım turda akımın yönünü değiştirir; böylece kuvvet çifti hep aynı yönde döndürür ve motor sürekli döner.",
            "When the frame's plane is perpendicular to the field, the forces line up and the turning effect is zero. Once the frame passes this position by inertia, a current in the same direction would turn it back. The commutator (brushes) reverses the current every half turn, so the couple always turns the frame the same way and the motor keeps spinning.",
            "Steht die Rahmenebene senkrecht zum Feld, liegen die Kräfte auf einer Geraden und die Drehwirkung ist null. Läuft der Rahmen durch Trägheit weiter, würde ihn ein gleichgerichteter Strom zurückdrehen. Der Kommutator (Bürsten) polt den Strom jede halbe Umdrehung um, sodass das Kräftepaar immer in dieselbe Richtung dreht."),
          rubric: [{ points: 1, text: L3("Akım yönü değişmezse kuvvet çiftinin yarım turdan sonra ters yönde döndüreceğini belirtir.", "States that without reversal the couple would turn the frame back after half a turn.", "Gibt an, dass das Kräftepaar ohne Umpolung den Rahmen nach einer halben Umdrehung zurückdrehen würde.") },
            { points: 1, text: L3("Komütatörün (fırçaların) her yarım turda akımı ters çevirdiğini belirtir.", "States that the commutator (brushes) reverses the current every half turn.", "Gibt an, dass der Kommutator (Bürsten) den Strom jede halbe Umdrehung umpolt.") }] },
      ],
      scenarios: [
        { // k1 laboratuvar: tek sarımlı çerçeve
          vars: { Ns: 1, BT: 0.5, I: { values: [4, 6, 8] }, a: 20, b: 10, F: "Ns * BT * I * a / 100", tau: "F * b" },
          where: [rk("F", 2), rk("tau", 1)],
          figure: (v, f) => fig(f, v, { w: 100, h: 130, not: "a = 20 cm, b = 10 cm, I = " + f.$("I") + " A, B = " + f.n(0.5, 1) + " T" }),
          text: X((w) => w("Bir laboratuvar düzeneğinde kenarları a = {a} cm ve b = {b} cm olan tek sarımlı dikdörtgen bir tel çerçeve, N ve S kutupları arasındaki B = {BT} T büyüklüğündeki düzgün yatay manyetik alana, düzlemi alana paralel olacak biçimde yerleştirilmiştir. Çerçeveden şekilde gösterilen yönde {I} A akım geçmektedir.",
            "In a lab set-up, a single-turn rectangular wire frame with sides a = {a} cm and b = {b} cm is placed in the uniform horizontal magnetic field of B = {BT} T between N and S poles, with its plane parallel to the field. A current of {I} A flows in the direction shown.",
            "In einem Laboraufbau liegt ein rechteckiger Drahtrahmen mit einer Windung (Seiten a = {a} cm, b = {b} cm) im homogenen waagerechten Magnetfeld B = {BT} T zwischen N- und S-Pol, die Rahmenebene parallel zum Feld. Es fließt ein Strom von {I} A in der gezeigten Richtung.")),
        },
        { // k2 oyuncak motor: çok sarımlı bobin
          vars: { Ns: { values: [50, 100] }, BT: 0.2, I: 0.5, a: 4, b: 3, F: "Ns * BT * I * a / 100", tau: "F * b" },
          where: [rk("F", 2), rk("tau", 1)],
          figure: (v, f) => fig(f, v, { w: 120, h: 140, not: f.$("Ns") + " " + FC(f, "sarım", "turns", "Windungen") + ", a = 4 cm, b = 3 cm, I = " + f.n(0.5, 1) + " A" }),
          text: X((w) => w("Bir oyuncak motorun dönen bobini, kenarları a = {a} cm ve b = {b} cm olan dikdörtgen bir çerçeveye sarılmış {Ns} sarımdan oluşuyor. Bobin, mıknatısların oluşturduğu B = {BT} T büyüklüğündeki düzgün alanda düzlemi alana paralel durmaktadır ve sarımlardan {I} A akım geçmektedir.",
            "The rotating coil of a toy motor has {Ns} turns wound on a rectangular frame with sides a = {a} cm and b = {b} cm. The coil sits with its plane parallel to the uniform field of B = {BT} T made by the magnets, and a current of {I} A flows in the turns.",
            "Die drehende Spule eines Spielzeugmotors besteht aus {Ns} Windungen auf einem rechteckigen Rahmen (a = {a} cm, b = {b} cm). Die Spule liegt mit ihrer Ebene parallel zum homogenen Feld B = {BT} T der Magnete, und durch die Windungen fließt {I} A.")),
        },
        { // k3 kare bobin, alan mT
          vars: { Ns: 10, BmT: 250, BT: "BmT / 1000", I: { values: [2, 4] }, a: 20, b: 20, F: "Ns * BT * I * a / 100", tau: "F * b" },
          where: [rk("F", 2), rk("tau", 1)],
          figure: (v, f) => fig(f, v, { w: 130, h: 130, not: "10 " + FC(f, "sarım", "turns", "Windungen") + ", a = b = 20 cm, I = " + f.$("I") + " A, B = 250 mT" }),
          text: X((w) => w("Kenar uzunluğu 20 cm olan kare biçimli, {Ns} sarımlı bir bobin, {BmT} mT büyüklüğündeki düzgün yatay manyetik alanda düzlemi alana paralel olacak biçimde tutuluyor. Bobinden şekildeki yönde {I} A akım geçmektedir.",
            "A square coil with {Ns} turns and sides of 20 cm is held with its plane parallel to a uniform horizontal magnetic field of {BmT} mT. A current of {I} A flows in the direction shown.",
            "Eine quadratische Spule mit {Ns} Windungen und 20 cm Seitenlänge wird mit ihrer Ebene parallel zu einem homogenen waagerechten Magnetfeld von {BmT} mT gehalten. Es fließt {I} A in der gezeigten Richtung.")),
        },
        { // k4 akım üreteçten: I = ε / R
          vars: { Ns: 5, BT: 0.4, e: { values: [6, 12] }, R: 3, I: "e / R", a: 15, b: 10, F: "Ns * BT * I * a / 100", tau: "F * b" },
          where: [rk("F", 2), rk("tau", 1)],
          figure: (v, f) => fig(f, v, { w: 100, h: 140, not: "5 " + FC(f, "sarım", "turns", "Windungen") + ", a = 15 cm, b = 10 cm, ε = " + f.$("e") + " V, R = 3 Ω" }),
          text: X((w) => w("Kenarları a = {a} cm ve b = {b} cm olan {Ns} sarımlı dikdörtgen bir bobin, iç direnci önemsiz {e} V'luk bir üretece bağlanmıştır; devrenin toplam direnci {R} Ω'dur. Bobin, B = {BT} T büyüklüğündeki düzgün yatay manyetik alanda düzlemi alana paralel durmaktadır.",
            "A rectangular coil of {Ns} turns with sides a = {a} cm and b = {b} cm is connected to a {e} V battery with negligible internal resistance; the total resistance of the circuit is {R} Ω. The coil lies with its plane parallel to a uniform horizontal magnetic field of B = {BT} T.",
            "Eine rechteckige Spule mit {Ns} Windungen (a = {a} cm, b = {b} cm) ist an eine {e}-V-Batterie mit vernachlässigbarem Innenwiderstand angeschlossen; der Gesamtwiderstand des Kreises beträgt {R} Ω. Die Spule liegt mit ihrer Ebene parallel zu einem homogenen waagerechten Magnetfeld B = {BT} T.")),
        },
        { // k5 kare çerçeve çevresinden
          vars: { Ns: 1, BT: 0.3, I: { values: [5, 10] }, Pc: { values: [60, 80] }, a: "Pc / 4", b: "Pc / 4", F: "Ns * BT * I * a / 100", tau: "F * b" },
          where: [rk("F", 2), rk("tau", 1)],
          figure: (v, f) => fig(f, v, { w: 120, h: 120, not: FC(f, "çevre", "perimeter", "Umfang") + " " + f.$("Pc") + " cm, I = " + f.$("I") + " A, B = " + f.n(0.3, 1) + " T" }),
          text: X((w) => w("{Pc} cm uzunluğundaki bir tel bükülerek tek sarımlı kare bir çerçeve yapılıyor. Çerçeve, B = {BT} T büyüklüğündeki düzgün yatay manyetik alanda düzlemi alana paralel olacak biçimde yerleştiriliyor ve çerçeveden {I} A akım geçiriliyor.",
            "A wire {Pc} cm long is bent into a single-turn square frame. The frame is placed with its plane parallel to a uniform horizontal magnetic field of B = {BT} T, and a current of {I} A is passed through it.",
            "Ein {Pc} cm langer Draht wird zu einem quadratischen Rahmen mit einer Windung gebogen. Der Rahmen wird mit seiner Ebene parallel zu einem homogenen waagerechten Magnetfeld B = {BT} T gelegt, und es fließt ein Strom von {I} A.")),
        },
      ],
    });
  }

  // ======================= 3) iki akım makarası: içteki alanları karşılaştırma =======================
  {
    // makaralar yan yana; genişlik boyla orantılı (k px/cm). o.notK, o.notL: her makaranın altındaki satırlar
    const fig = (f, v, o) => {
      const s = f.svg(340, 210), k = o.k, wK = v.lK * k, wL = v.lL * k, gap = 60, x0 = (340 - wK - wL - gap) / 2, xL = x0 + wK + gap, y = 54, h = 50;
      s.add(f.bobin(x0, y, wK, h, 8, { akim: 1 }), f.bobin(xL, y, wL, h, 8, { akim: 1 }));
      s.add(f.text(x0 + wK / 2, 30, "K", { cls: "b" }), f.text(xL + wL / 2, 30, "L", { cls: "b" }));
      s.add(f.dimH(x0, x0 + wK, y + h + 30, "ℓ_K = " + f.$("lK") + " cm", true, true), f.dimH(xL, xL + wL, y + h + 30, "ℓ_L = " + f.$("lL") + " cm", true, true));
      o.notK.forEach((t, i) => s.add(f.text(x0 + wK / 2, 170 + 18 * i, t, { size: 12, halo: true })));
      o.notL.forEach((t, i) => s.add(f.text(xL + wL / 2, 170 + 18 * i, t, { size: 12, halo: true })));
      return s;
    };
    const B = (N, I, l) => `12 * N * I / l`.replace("N", N).replace("I", I).replace("l", l) + " / 100"; // mT: 12·10⁻⁷ · N · I / (ℓ/100) · 1000
    add({
      id: "yazili-manyetizma-iki-makara-alan", level: 2, aile: "manyetizma-iki-makara-yazili", outcome: "FİZ.11.2.6",
      parts: [
        { kind: "number", points: 2, unit: U("mT"), answer: "BK", decimals: 2,
          partial: [{ points: 1, text: L3("B = μ₀ · N · I / ℓ bağıntısını yazar.", "Writes B = μ₀ · N · I / ℓ.", "Schreibt B = μ₀ · N · I / ℓ auf.") }],
          text: L3("K makarasının içindeki manyetik alan kaç mT'dir? (μ₀ = 4π · 10⁻⁷ T·m/A, π = 3)", "What is the magnetic field inside coil K, in mT? (μ₀ = 4π · 10⁻⁷ T·m/A, π = 3)", "Wie groß ist das Magnetfeld in der Spule K, in mT? (μ₀ = 4π · 10⁻⁷ T·m/A, π = 3)"),
          solution: L3("B_K = μ₀ · N_K · I_K / ℓ_K = 12 · 10⁻⁷ · {NK} · {=IK:1} / {=lK/100:2} = {BK} mT.", "B_K = μ₀ · N_K · I_K / ℓ_K = 12 · 10⁻⁷ · {NK} · {=IK:1} / {=lK/100:2} = {BK} mT.", "B_K = μ₀ · N_K · I_K / ℓ_K = 12 · 10⁻⁷ · {NK} · {=IK:1} / {=lK/100:2} = {BK} mT.") },
        { kind: "number", points: 2, unit: U(""), answer: "oran", decimals: 2,
          partial: [{ points: 1, text: L3("Oranda μ₀'ın sadeleştiğini kullanır.", "Uses that μ₀ cancels in the ratio.", "Nutzt, dass sich μ₀ im Verhältnis kürzt.") }],
          text: L3("B_K / B_L oranı kaçtır?", "What is the ratio B_K / B_L?", "Wie groß ist das Verhältnis B_K / B_L?"),
          solution: L3("B_K / B_L = (N_K · I_K / ℓ_K) / (N_L · I_L / ℓ_L) = ({NK} · {=IK:1} / {lK}) / ({NL} · {=IL:1} / {lL}) = {oran}.", "B_K / B_L = (N_K · I_K / ℓ_K) / (N_L · I_L / ℓ_L) = ({NK} · {=IK:1} / {lK}) / ({NL} · {=IL:1} / {lL}) = {oran}.", "B_K / B_L = (N_K · I_K / ℓ_K) / (N_L · I_L / ℓ_L) = ({NK} · {=IK:1} / {lK}) / ({NL} · {=IL:1} / {lL}) = {oran}.") },
        { kind: "number", points: 2, unit: U("A"), answer: "Ies", decimals: 1,
          text: L3("L makarasının içindeki alanı K'ninkine eşitlemek için L'den geçen akım kaç A olmalıdır?", "What current, in A, must flow through L to make the field inside L equal to that inside K?", "Welcher Strom in A muss durch L fließen, damit das Feld in L so groß ist wie in K?"),
          solution: L3("N_L · I / ℓ_L = N_K · I_K / ℓ_K → I = {=IK:1} · {NK} · {lL} / ({NL} · {lK}) = {Ies} A.", "N_L · I / ℓ_L = N_K · I_K / ℓ_K → I = {=IK:1} · {NK} · {lL} / ({NL} · {lK}) = {Ies} A.", "N_L · I / ℓ_L = N_K · I_K / ℓ_K → I = {=IK:1} · {NK} · {lL} / ({NL} · {lK}) = {Ies} A.") },
        { kind: "text", points: 2,
          text: L3("Makaraların içine yumuşak demir çekirdek konulursa içlerindeki manyetik alan nasıl değişir? Bu özelliğin kullanıldığı bir araç örneği veriniz.", "How does the field inside the coils change if a soft iron core is put in them? Give an example of a device that uses this.", "Wie ändert sich das Feld in den Spulen, wenn ein Weicheisenkern eingesetzt wird? Nennen Sie ein Gerät, das dies nutzt."),
          model: L3("Demir çekirdek makaranın alanıyla mıknatıslanır ve kendi alanını ekler; içteki manyetik alan çok büyür. Akım kesilince yumuşak demir mıknatıslığını kaybeder. Bu nedenle elektromıknatıslarda kullanılır: hurda kaldıran vinçler, zil, röle, kapı kilitleri, MR cihazları gibi.",
            "The iron core is magnetised by the coil's field and adds its own field, so the field inside becomes much stronger. Soft iron loses its magnetism when the current stops. That is why it is used in electromagnets: scrap-lifting cranes, bells, relays, door locks, MRI machines.",
            "Der Eisenkern wird vom Spulenfeld magnetisiert und fügt sein eigenes Feld hinzu; das Feld im Inneren wird viel stärker. Weicheisen verliert seinen Magnetismus, wenn der Strom abgeschaltet wird. Deshalb nutzt man es in Elektromagneten: Schrottkräne, Klingeln, Relais, Türschlösser, MRT-Geräte."),
          rubric: [{ points: 1, text: L3("Alanın (büyük ölçüde) arttığını, demirin mıknatıslandığını belirtir.", "States that the field grows (greatly) because the iron is magnetised.", "Gibt an, dass das Feld (stark) zunimmt, weil das Eisen magnetisiert wird.") },
            { points: 1, text: L3("Elektromıknatısla çalışan uygun bir araç örneği verir.", "Gives a suitable example of a device working with an electromagnet.", "Nennt ein passendes Gerät mit Elektromagnet.") }] },
      ],
      scenarios: [
        { // k1 aynı akım, farklı sarım ve boy
          vars: { NK: 400, IK: 3, lK: 20, NL: { values: [200, 250] }, IL: 3, lL: 25, BK: B("NK", "IK", "lK"), BL: B("NL", "IL", "lL"), oran: "BK / BL", Ies: "IK * NK * lL / (NL * lK)" },
          where: [rk("BK", 2), rk("oran", 2), rk("Ies", 1)],
          figure: (v, f) => fig(f, v, { k: 4, notK: ["N_K = " + f.$("NK"), "I_K = " + f.$("IK") + " A"], notL: ["N_L = " + f.$("NL"), "I_L = " + f.$("IL") + " A"] }),
          text: X((w) => w("Bir öğrenci iki akım makarası hazırlıyor: K makarası {lK} cm boyunda ve {NK} sarımlı, L makarası {lL} cm boyunda ve {NL} sarımlı. İki makaradan da {IK} A akım geçiriyor.",
            "A student prepares two coils: coil K is {lK} cm long with {NK} turns, coil L is {lL} cm long with {NL} turns. A current of {IK} A flows through both.",
            "Ein Schüler baut zwei Spulen: K ist {lK} cm lang mit {NK} Windungen, L ist {lL} cm lang mit {NL} Windungen. Durch beide fließen {IK} A.")),
        },
        { // k2 aynı sarım, farklı akım ve boy
          vars: { NK: 500, IK: { values: [2, 4] }, lK: 25, NL: 500, IL: 1, lL: 50, BK: B("NK", "IK", "lK"), BL: B("NL", "IL", "lL"), oran: "BK / BL", Ies: "IK * NK * lL / (NL * lK)" },
          where: [rk("BK", 2), rk("oran", 2), rk("Ies", 1)],
          figure: (v, f) => fig(f, v, { k: 2.6, notK: ["N = 500", "I_K = " + f.$("IK") + " A"], notL: ["N = 500", "I_L = 1 A"] }),
          text: X((w) => w("Her biri {NK} sarımlı iki makaradan K'nin boyu {lK} cm, L'nin boyu {lL} cm'dir. K makarasından {IK} A, L makarasından {IL} A akım geçmektedir.",
            "Two coils each have {NK} turns; K is {lK} cm long and L is {lL} cm long. A current of {IK} A flows through K and {IL} A through L.",
            "Zwei Spulen haben je {NK} Windungen; K ist {lK} cm, L {lL} cm lang. Durch K fließen {IK} A, durch L {IL} A.")),
        },
        { // k3 aynı makara gerilerek uzatılıyor (K ilk durum, L son durum)
          vars: { NK: 300, IK: { values: [1.5, 3] }, lK: 15, NL: 300, IL: "IK", lL: 30, BK: B("NK", "IK", "lK"), BL: B("NL", "IL", "lL"), oran: "BK / BL", Ies: "IK * NK * lL / (NL * lK)" },
          where: [rk("BK", 2), rk("oran", 2), rk("Ies", 1)],
          figure: (v, f) => fig(f, v, { k: 4.5, notK: [FC(f, "ilk durum", "before", "vorher"), "I = " + f.$("IK") + " A"], notL: [FC(f, "gerildikten sonra", "after stretching", "nach dem Dehnen"), "I = " + f.$("IK") + " A"] }),
          text: X((w) => w("{NK} sarımlı, esnek bir akım makarasının boyu {lK} cm iken içinden {IK} A akım geçiyor (K durumu). Makara, sarım sayısı değişmeden gerilerek boyu {lL} cm'ye çıkarılıyor ve akım aynı tutuluyor (L durumu).",
            "A flexible coil with {NK} turns is {lK} cm long and carries {IK} A (state K). Without changing the number of turns, the coil is stretched to {lL} cm and the current is kept the same (state L).",
            "Eine dehnbare Spule mit {NK} Windungen ist {lK} cm lang und führt {IK} A (Zustand K). Ohne die Windungszahl zu ändern, wird sie auf {lL} cm gedehnt, der Strom bleibt gleich (Zustand L).")),
        },
        { // k4 akımlar üreteçlerden: I = ε / R
          vars: { NK: 1000, eK: 12, RK: 4, IK: "eK / RK", lK: 40, NL: 600, eL: 6, RL: { values: [3, 6] }, IL: "eL / RL", lL: 20, BK: B("NK", "IK", "lK"), BL: B("NL", "IL", "lL"), oran: "BK / BL", Ies: "IK * NK * lL / (NL * lK)" },
          where: [rk("BK", 2), rk("oran", 2), rk("Ies", 1)],
          figure: (v, f) => fig(f, v, { k: 3, notK: ["N_K = 1000", "ε = 12 V, R = 4 Ω"], notL: ["N_L = 600", "ε = 6 V, R = " + f.$("RL") + " Ω"] }),
          text: X((w) => w("Bir hurda vincinin modelinde iki elektromıknatıs makarası kullanılıyor. K makarası {lK} cm boyunda, {NK} sarımlıdır ve toplam direnci {RK} Ω olan devrede {eK} V'luk üretece bağlıdır. L makarası {lL} cm boyunda, {NL} sarımlıdır ve toplam direnci {RL} Ω olan devrede {eL} V'luk üretece bağlıdır. (Üreteçlerin iç dirençleri önemsizdir.)",
            "A model scrap crane uses two electromagnet coils. Coil K is {lK} cm long with {NK} turns and is connected to a {eK} V battery in a circuit of total resistance {RK} Ω. Coil L is {lL} cm long with {NL} turns and is connected to a {eL} V battery in a circuit of total resistance {RL} Ω. (The batteries' internal resistances are negligible.)",
            "Ein Modell-Schrottkran nutzt zwei Elektromagnetspulen. K ist {lK} cm lang, hat {NK} Windungen und hängt an einer {eK}-V-Batterie in einem Kreis mit {RK} Ω Gesamtwiderstand. L ist {lL} cm lang, hat {NL} Windungen und hängt an einer {eL}-V-Batterie in einem Kreis mit {RL} Ω. (Innenwiderstände vernachlässigbar.)")),
        },
        { // k5 aynı uzunlukta telden farklı yarıçaplı makaralar: N = tel / (2πr)
          vars: { tel: 36, rK: 2, rL: { values: [1.5, 3] }, NK: "tel * 100 / (6 * rK)", NL: "tel * 100 / (6 * rL)", IK: 2, IL: 2, lK: 20, lL: 20, BK: B("NK", "IK", "lK"), BL: B("NL", "IL", "lL"), oran: "BK / BL", Ies: "IK * NK * lL / (NL * lK)" },
          where: [rk("BK", 2), rk("oran", 2), rk("Ies", 1)],
          figure: (v, f) => fig(f, v, { k: 5, notK: ["r_K = 2 cm", "I = 2 A"], notL: ["r_L = " + f.$("rL") + " cm", "I = 2 A"] }),
          text: X((w) => w("Her biri {tel} m uzunluğunda olan iki özdeş yalıtılmış telden biri yarıçapı {rK} cm olan silindire sarılarak K makarası, öbürü yarıçapı {rL} cm olan silindire sarılarak L makarası yapılıyor. Sarımlar sık ve tek kat olup iki makaranın boyu da {lK} cm'dir. İki makaradan da {IK} A akım geçmektedir. (π = 3)",
            "Two identical insulated wires, each {tel} m long, are wound into coils: one on a cylinder of radius {rK} cm (coil K), the other on a cylinder of radius {rL} cm (coil L). The turns are close and in a single layer, and both coils are {lK} cm long. A current of {IK} A flows through each. (π = 3)",
            "Zwei gleiche isolierte Drähte von je {tel} m Länge werden zu Spulen gewickelt: einer auf einen Zylinder mit {rK} cm Radius (K), der andere auf einen mit {rL} cm Radius (L). Die Windungen liegen dicht in einer Lage, beide Spulen sind {lK} cm lang. Durch beide fließen {IK} A. (π = 3)")),
        },
      ],
    });
  }
})();
