// FİZİK · elektrostatik (10; Maarif programında yok, 0) — aile104 açık uçlu kalıpları (K14, issue #166, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır; e = 1,6·10⁻¹⁹ C (1 nC ↔ 6,25·10⁹ elektron).
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile104.js) yeniden hesaplar.
//   elektroskop-dokunma : yüklü elektroskop–küre (ya da iki elektroskop) dokunmasında yük korunumu, aktarılan elektron, yaprak hareketi (orta)
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));

  // ======================= elektroskop-dokunma =======================
  {
    const nC = (f, isaret, k) => isaret + f.$(k) + " nC";
    function eskFigur(f, v, k) {
      const s = f.svg(340, 210), y = 52;
      const notr = FC(f, "nötr", "neutral", "neutral");
      if (k === 4) { // iki elektroskop
        s.add(f.elektroskop(95, y, { yuk: "+", aci: 28, et: "X" }), f.text(95, y + 144, nC(f, "+", "a"), { halo: true }),
          f.elektroskop(245, y, { et: "Y" }), f.text(245, y + 144, notr, { halo: true }));
        return s;
      }
      const eY = k === 3 ? "" : (k === 5 ? "−" : "+"), kY = k === 1 ? "+" : "−", kq = k === 5 ? "+" : kY;
      s.add(f.elektroskop(95, y, eY ? { yuk: eY, aci: 28, et: FC(f, "elektroskop", "electroscope", "Elektroskop") } : { et: FC(f, "elektroskop", "electroscope", "Elektroskop") }),
        f.text(95, y + 144, eY ? nC(f, eY, "a") : notr, { halo: true }),
        f.yukluKure(245, 104 - Math.round(20 + 16 * (1 - v.w)), Math.round(20 + 16 * (1 - v.w)), kq, { et: "K", ayak: 62, n: 6 }), f.text(245, y + 144, nC(f, kq, "b"), { halo: true }));
      return s;
    }
    const YAP = [L3("Yaprakların açıklığı artar.", "The leaves open wider.", "Die Blättchen spreizen sich weiter."),
      L3("Yaprakların açıklığı azalır (kapanmaz).", "The leaves close partly (but not completely).", "Die Blättchen nähern sich an (schließen sich aber nicht)."),
      L3("Yapraklar önce kapanır, sonra yeniden açılır.", "The leaves first close, then open again.", "Die Blättchen schließen sich zuerst und spreizen sich dann wieder."),
      L3("Kapalı yapraklar açılır.", "The closed leaves open.", "Die geschlossenen Blättchen spreizen sich.")];
    const ad = (tr, en, de, k4tr, k4en, k4de) => [k4tr, k4en, k4de].map((x, i) => `{if:kurgu == 4|${x}|${[tr, en, de][i]}}`);
    QB.add({
      id: "yazili-elektrostatik-elektroskop-dokunma-yuk-korunumu", subject: "fizik", topic: "elektrostatik", grade: 10, level: 2,
      aile: "elektrostatik-elektroskop-dokunma", type: "yazili",
      parts: [
        { kind: "number", points: 3, unit: U("nC"), answer: "qK", decimals: 1,
          partial: [{ points: 1, text: L3("Dokunma öncesi toplam yükü işaretleriyle yazar.", "Writes the total charge before contact with signs.", "Schreibt die Gesamtladung vor der Berührung mit Vorzeichen.") }, { points: 1, text: L3("Yük korunumundan diğer cismin son yükünü bulur.", "Finds the final charge of the other body from conservation of charge.", "Bestimmt die Endladung des anderen Körpers aus der Ladungserhaltung.") }],
          text: L3(...ad("Ayrıldıktan sonra K küresinin yükü kaç nC'dir? (İşaretini de yazınız.)", "After separation, what is the charge of sphere K, in nC? (Include the sign.)", "Wie groß ist die Ladung der Kugel K nach dem Trennen, in nC? (Vorzeichen angeben.)",
            "Tel çekildikten sonra X elektroskobunun yükü kaç nC'dir? (İşaretini de yazınız.)", "After the wire is removed, what is the charge of electroscope X, in nC? (Include the sign.)", "Wie groß ist die Ladung des Elektroskops X nach dem Entfernen des Drahts, in nC? (Vorzeichen angeben.)")),
          solution: K5(["Toplam yük Q = (+{a}) + (+{b}) = {=a+b:1} nC korunur. q<sub>K</sub> = Q − q<sub>elektroskop</sub> = {=a+b:1} − ({=c:1}) = {=qK:1} nC.",
            "Toplam yük Q = (+{a}) + (−{b}) = {=a-b:1} nC korunur. q<sub>K</sub> = Q − q<sub>elektroskop</sub> = {=a-b:1} − ({=c:1}) = {=qK:1} nC.",
            "Toplam yük Q = 0 + (−{b}) = {=-b:1} nC korunur. q<sub>K</sub> = Q − q<sub>elektroskop</sub> = {=-b:1} − ({=c:1}) = {=qK:1} nC.",
            "Toplam yük Q = (+{a}) + 0 = {a} nC korunur. q<sub>X</sub> = Q − q<sub>Y</sub> = {a} − ({=c:1}) = {=qK:1} nC.",
            "Toplam yük Q = (−{a}) + (+{b}) = {=b-a:1} nC korunur. q<sub>K</sub> = Q − q<sub>elektroskop</sub> = {=b-a:1} − ({=c:1}) = {=qK:1} nC."],
          ["The total charge Q = (+{a}) + (+{b}) = {=a+b:1} nC is conserved. q<sub>K</sub> = Q − q<sub>electroscope</sub> = {=a+b:1} − ({=c:1}) = {=qK:1} nC.",
            "The total charge Q = (+{a}) + (−{b}) = {=a-b:1} nC is conserved. q<sub>K</sub> = Q − q<sub>electroscope</sub> = {=a-b:1} − ({=c:1}) = {=qK:1} nC.",
            "The total charge Q = 0 + (−{b}) = {=-b:1} nC is conserved. q<sub>K</sub> = Q − q<sub>electroscope</sub> = {=-b:1} − ({=c:1}) = {=qK:1} nC.",
            "The total charge Q = (+{a}) + 0 = {a} nC is conserved. q<sub>X</sub> = Q − q<sub>Y</sub> = {a} − ({=c:1}) = {=qK:1} nC.",
            "The total charge Q = (−{a}) + (+{b}) = {=b-a:1} nC is conserved. q<sub>K</sub> = Q − q<sub>electroscope</sub> = {=b-a:1} − ({=c:1}) = {=qK:1} nC."],
          ["Die Gesamtladung Q = (+{a}) + (+{b}) = {=a+b:1} nC bleibt erhalten. q<sub>K</sub> = Q − q<sub>Elektroskop</sub> = {=a+b:1} − ({=c:1}) = {=qK:1} nC.",
            "Die Gesamtladung Q = (+{a}) + (−{b}) = {=a-b:1} nC bleibt erhalten. q<sub>K</sub> = Q − q<sub>Elektroskop</sub> = {=a-b:1} − ({=c:1}) = {=qK:1} nC.",
            "Die Gesamtladung Q = 0 + (−{b}) = {=-b:1} nC bleibt erhalten. q<sub>K</sub> = Q − q<sub>Elektroskop</sub> = {=-b:1} − ({=c:1}) = {=qK:1} nC.",
            "Die Gesamtladung Q = (+{a}) + 0 = {a} nC bleibt erhalten. q<sub>X</sub> = Q − q<sub>Y</sub> = {a} − ({=c:1}) = {=qK:1} nC.",
            "Die Gesamtladung Q = (−{a}) + (+{b}) = {=b-a:1} nC bleibt erhalten. q<sub>K</sub> = Q − q<sub>Elektroskop</sub> = {=b-a:1} − ({=c:1}) = {=qK:1} nC."]) },
        { kind: "number", points: 2, unit: U("×10⁹ adet"), answer: "Ne", decimals: 2,
          partial: [{ points: 1, text: L3("Elektroskobun yük değişimini (Δq) bulur.", "Finds the change of the electroscope's charge (Δq).", "Bestimmt die Ladungsänderung des Elektroskops (Δq).") }],
          text: L3(...ad("Dokunma sırasında elektroskop ile K küresi arasında kaç elektron (×10⁹ adet) geçmiştir? (e = 1,6·10⁻¹⁹ C)", "How many electrons (in units of 10⁹) passed between the electroscope and sphere K during contact? (e = 1.6·10⁻¹⁹ C)", "Wie viele Elektronen (in Einheiten von 10⁹) sind bei der Berührung zwischen Elektroskop und Kugel K übergegangen? (e = 1,6·10⁻¹⁹ C)",
            "Tel üzerinden kaç elektron (×10⁹ adet) geçmiştir? (e = 1,6·10⁻¹⁹ C)", "How many electrons (in units of 10⁹) passed through the wire? (e = 1.6·10⁻¹⁹ C)", "Wie viele Elektronen (in Einheiten von 10⁹) sind durch den Draht geflossen? (e = 1,6·10⁻¹⁹ C)")),
          solution: L3("{if:kurgu == 4|Y'nin|Elektroskobun} yük değişimi |Δq| = {=dq:1} nC = {=dq:1}·10⁻⁹ C. n = |Δq| / e = {=dq:1}·10⁻⁹ / 1,6·10⁻¹⁹ = {=Ne:2}·10⁹ elektron.",
            "Change of the charge of {if:kurgu == 4|Y|the electroscope}: |Δq| = {=dq:1} nC = {=dq:1}·10⁻⁹ C. n = |Δq| / e = {=dq:1}·10⁻⁹ / 1.6·10⁻¹⁹ = {=Ne:2}·10⁹ electrons.",
            "Ladungsänderung {if:kurgu == 4|von Y|des Elektroskops}: |Δq| = {=dq:1} nC = {=dq:1}·10⁻⁹ C. n = |Δq| / e = {=dq:1}·10⁻⁹ / 1,6·10⁻¹⁹ = {=Ne:2}·10⁹ Elektronen.") },
        { kind: "select", points: 1,
          text: L3(...ad("Dokunma sırasında elektroskobun yapraklarında ne gözlenir?", "What is observed in the electroscope's leaves during the contact?", "Was beobachtet man bei der Berührung an den Blättchen des Elektroskops?",
            "Tel bağlanınca X elektroskobunun yapraklarında ne gözlenir?", "What is observed in the leaves of electroscope X when the wire is connected?", "Was beobachtet man an den Blättchen des Elektroskops X, wenn der Draht angeschlossen wird?")),
          options: YAP, answer: "yp",
          solution: K5(["Elektroskobun yükü +{a} nC'den +{=c:1} nC'ye çıkar (aynı işaret, daha büyük): açıklık artar.", "Yük +{a} nC'den önce sıfıra iner (yapraklar kapanır), sonra {=c:1} nC'ye ulaşır (yeniden açılır).", "Nötr elektroskop {=c:1} nC yük alır: kapalı yapraklar açılır.", "X'in yükü +{a} nC'den +{=qK:1} nC'ye iner (işaret aynı, büyüklük azalır): açıklık azalır.", "Elektroskobun yükü −{a} nC'den {=c:1} nC'ye iner (işaret aynı, büyüklük azalır): açıklık azalır."],
            ["The electroscope's charge rises from +{a} nC to +{=c:1} nC (same sign, larger): the leaves open wider.", "The charge first falls from +{a} nC to zero (leaves close), then reaches {=c:1} nC (they open again).", "The neutral electroscope gains {=c:1} nC: the closed leaves open.", "X's charge falls from +{a} nC to +{=qK:1} nC (same sign, smaller): the leaves close partly.", "The electroscope's charge goes from −{a} nC to {=c:1} nC (same sign, smaller magnitude): the leaves close partly."],
            ["Die Ladung des Elektroskops steigt von +{a} nC auf +{=c:1} nC (gleiches Vorzeichen, größer): die Blättchen spreizen sich weiter.", "Die Ladung sinkt von +{a} nC zuerst auf null (Blättchen schließen sich) und erreicht dann {=c:1} nC (sie spreizen sich wieder).", "Das neutrale Elektroskop erhält {=c:1} nC: die geschlossenen Blättchen spreizen sich.", "Die Ladung von X sinkt von +{a} nC auf +{=qK:1} nC (gleiches Vorzeichen, kleiner): die Blättchen nähern sich an.", "Die Ladung des Elektroskops geht von −{a} nC auf {=c:1} nC (gleiches Vorzeichen, kleinerer Betrag): die Blättchen nähern sich an."]) },
        { kind: "text", points: 2,
          text: L3("Yüklü bir elektroskobun yapraklarının neden birbirinden ayrıldığını ve açıklığın neye bağlı olduğunu açıklayınız.", "Explain why the leaves of a charged electroscope move apart and what the size of the opening depends on.", "Erklären Sie, warum sich die Blättchen eines geladenen Elektroskops spreizen und wovon der Ausschlag abhängt."),
          model: L3("Elektroskobun topuzu, metal çubuğu ve yaprakları iletkendir; verilen yük bu iletken üzerine yayılır ve iki yaprak aynı işaretli yük taşır. Aynı işaretli yükler birbirini ittiğinden yapraklar açılır. Yaprak üzerindeki yükün büyüklüğü arttıkça itme kuvveti ve açıklık artar; yük sıfırlanınca yapraklar kapanır.", "The knob, rod and leaves of the electroscope are conductors; the charge spreads over them and both leaves carry charge of the same sign. Like charges repel, so the leaves move apart. The larger the charge on the leaves, the larger the repulsion and the opening; with zero charge the leaves close.", "Knopf, Stab und Blättchen des Elektroskops sind Leiter; die Ladung verteilt sich darauf, und beide Blättchen tragen gleichnamige Ladung. Gleichnamige Ladungen stoßen sich ab, daher spreizen sich die Blättchen. Je größer die Ladung auf den Blättchen, desto größer Abstoßung und Ausschlag; ohne Ladung schließen sie sich."),
          rubric: [
            { points: 1, text: L3("Yaprakların aynı işaretli yüklendiğini ve birbirini ittiğini yazar.", "States that the leaves carry like charges and repel each other.", "Gibt an, dass die Blättchen gleichnamig geladen sind und sich abstoßen.") },
            { points: 1, text: L3("Açıklığın yük büyüklüğüyle arttığını (işarete bağlı olmadığını) belirtir.", "States that the opening grows with the magnitude of the charge (not with its sign).", "Gibt an, dass der Ausschlag mit dem Betrag der Ladung wächst (nicht vom Vorzeichen abhängt).") },
          ] },
      ],
      scenarios: [
        { // k1 + elektroskop, daha çok + yüklü küre: açıklık artar
          vars: { a: { values: [4, 6, 8] }, b: { values: [12, 16, 20] }, w: { values: [0.25, 0.4, 0.5] }, c: "(a + b) * w", qK: "(a + b) * (1 - w)", dq: "(a + b) * w - a", Ne: "((a + b) * w - a) * 6.25", yp: 1 },
          where: ["(a + b) * w - a >= 1"],
          figure: (v, f) => eskFigur(f, v, 1),
          text: X((w) => w("+{a} nC yüklü bir elektroskobun topuzuna, yalıtkan ayaklı +{b} nC yüklü iletken K küresi dokunduruluyor ve ayrılıyor. Bir elektrometreyle ölçülen elektroskop yükü +{c} nC oluyor.",
            "Conducting sphere K on an insulating stand, carrying +{b} nC, is touched to the knob of an electroscope carrying +{a} nC and then separated. The electroscope's charge measured with an electrometer becomes +{c} nC.",
            "Die leitende Kugel K auf isolierendem Ständer mit +{b} nC wird mit dem Knopf eines Elektroskops mit +{a} nC in Berührung gebracht und wieder getrennt. Die mit einem Elektrometer gemessene Ladung des Elektroskops beträgt danach +{c} nC.")),
        },
        { // k2 + elektroskop, daha büyük − küre: önce kapanır sonra açılır
          vars: { a: { values: [4, 6] }, b: { values: [16, 20, 24] }, w: { values: [0.25, 0.4, 0.5] }, c: "(a - b) * w", cm: "(b - a) * w", qK: "(a - b) * (1 - w)", dq: "a + (b - a) * w", Ne: "(a + (b - a) * w) * 6.25", yp: 3 },
          figure: (v, f) => eskFigur(f, v, 2),
          text: X((w) => w("+{a} nC yüklü, yaprakları açık bir elektroskobun topuzuna −{b} nC yüklü, yalıtkan ayaklı iletken K küresi dokunduruluyor ve ayrılıyor. Elektroskobun yükü −{cm} nC ölçülüyor.",
            "Conducting sphere K on an insulating stand, carrying −{b} nC, is touched to the knob of an electroscope with open leaves carrying +{a} nC and then separated. The electroscope's charge is measured as −{cm} nC.",
            "Die leitende Kugel K auf isolierendem Ständer mit −{b} nC wird mit dem Knopf eines Elektroskops mit gespreizten Blättchen und +{a} nC in Berührung gebracht und wieder getrennt. Die Ladung des Elektroskops wird zu −{cm} nC gemessen.")),
        },
        { // k3 nötr elektroskop, − küre: kapalı yapraklar açılır
          vars: { a: 0, b: { values: [10, 15, 20] }, w: { values: [0.2, 0.4, 0.6] }, c: "-b * w", cm: "b * w", qK: "-b * (1 - w)", dq: "b * w", Ne: "b * w * 6.25", yp: 4 },
          figure: (v, f) => eskFigur(f, v, 3),
          text: X((w) => w("Yaprakları kapalı, nötr bir elektroskobun topuzuna, yalıtkan ayaklı ve −{b} nC yüklü iletken K küresi dokunduruluyor ve ayrılıyor. Elektroskobun yükü −{cm} nC ölçülüyor.",
            "A conducting sphere K on an insulating stand, carrying −{b} nC, is touched to the knob of a neutral electroscope with closed leaves and then separated. The electroscope's charge is measured as −{cm} nC.",
            "Eine leitende Kugel K auf isolierendem Ständer mit −{b} nC wird mit dem Knopf eines neutralen Elektroskops mit geschlossenen Blättchen in Berührung gebracht und wieder getrennt. Die Ladung des Elektroskops wird zu −{cm} nC gemessen.")),
        },
        { // k4 iki elektroskop telle birleştiriliyor
          vars: { a: { values: [12, 18, 24] }, b: 0, w: { values: [0.25, 0.4, 0.5] }, c: "a * w", qK: "a * (1 - w)", dq: "a * w", Ne: "a * w * 6.25", yp: 2 },
          figure: (v, f) => eskFigur(f, v, 4),
          text: X((w) => w("+{a} nC yüklü X elektroskobu ile nötr Y elektroskobunun topuzları, yalıtkan saplı ince bir metal telle bir süre birleştiriliyor, sonra tel çekiliyor. Y elektroskobunun yükü +{c} nC ölçülüyor.",
            "The knobs of electroscope X, carrying +{a} nC, and neutral electroscope Y are joined for a while by a thin metal wire with an insulating handle, then the wire is removed. The charge of electroscope Y is measured as +{c} nC.",
            "Die Knöpfe des Elektroskops X mit +{a} nC und des neutralen Elektroskops Y werden eine Zeit lang mit einem dünnen Metalldraht mit isoliertem Griff verbunden, dann wird der Draht entfernt. Die Ladung von Y wird zu +{c} nC gemessen.")),
        },
        { // k5 − elektroskop, daha az + küre: açıklık azalır
          vars: { a: { values: [12, 16, 20] }, b: { values: [4, 6, 8] }, w: { values: [0.5, 0.6, 0.75] }, c: "(b - a) * w", cm: "(a - b) * w", qK: "(b - a) * (1 - w)", dq: "a - (a - b) * w", Ne: "(a - (a - b) * w) * 6.25", yp: 2 },
          figure: (v, f) => eskFigur(f, v, 5),
          text: X((w) => w("Bir öğrenci önce elektroskobu −{a} nC ile negatif yüklüyor; yapraklar açılıyor. Ardından önceden +{b} nC ile yüklediği iletken K küresini (yalıtkan ayaklı) topuza değdirip geri çekiyor. Elektrometre, elektroskobun yükünü artık −{cm} nC olarak gösteriyor.",
            "A student first charges the electroscope negatively with −{a} nC; its leaves open. Then the student brings conducting sphere K (on an insulating stand), charged earlier with +{b} nC, into contact with the knob and pulls it back. The electrometer now shows the electroscope's charge as −{cm} nC.",
            "Eine Schülerin lädt das Elektroskop zuerst mit −{a} nC negativ auf; die Blättchen spreizen sich. Danach bringt sie die zuvor mit +{b} nC geladene leitende Kugel K (auf isolierendem Ständer) an den Knopf und zieht sie wieder zurück. Das Elektrometer zeigt die Ladung des Elektroskops nun mit −{cm} nC an.")),
        },
      ],
    });
  }
})();
