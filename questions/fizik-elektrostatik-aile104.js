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

  // ======================= yuzey-yuk-yogunlugu =======================
  // σ = q / (4πr²); birim çevirisi kurguya göre: μC & cm → ·10⁴, pC & mm → ·1, fC & μm → ·10³ (sonuç μC/m²).
  {
    // kapalı içi boş küre: kalın kabuk (dış ve iç çember, arası dolu), işaretler dış yüzeyin hemen dışında
    const kabuk = (f, cx, cy, R, ri, sg) => {
      const d = `M${cx - R},${cy} a${R},${R} 0 1,0 ${2 * R},0 a${R},${R} 0 1,0 ${-2 * R},0 Z M${cx - ri},${cy} a${ri},${ri} 0 1,1 ${2 * ri},0 a${ri},${ri} 0 1,1 ${-2 * ri},0 Z`;
      let g = f.path(d, "obj");
      for (let i = 0; i < 8; i++) { const a = (2 * Math.PI * (i + 0.5)) / 8; g += f.text(cx + (R + 9) * Math.cos(a), cy - (R + 9) * Math.sin(a), sg, { size: 11 }); }
      return g;
    };
    const ayak = (f, x, yb, h) => f.line(x, yb, x, yb + h, "ln thick") + f.line(x - 14, yb + h, x + 14, yb + h);
    function sigFig(f, v, k) {
      const s = f.svg(340, 210), Yb = 160; // ayakların tabanı / etiket satırları Yb + 20, Yb + 38
      const etiket = (x, q, r) => f.text(x, Yb + 22, q, { halo: true }) + f.text(x, Yb + 40, r, { cls: "mut", halo: true });
      if (k === 1) { // iki ayrı dolu küre
        const sc = 2.2, RK = sc * v.rK, RL = sc * v.rL, yK = Yb - 18 - RK, yL = Yb - 18 - RL;
        s.add(f.yukluKure(95, yK, RK, "+", { n: 6 }), ayak(f, 95, yK + RK, 18), f.text(95, yK - RK - 12, "K", { cls: "b" }),
          f.yukluKure(240, yL, RL, "+", { n: 8 }), ayak(f, 240, yL + RL, 18), f.text(240, yL - RL - 12, "L", { cls: "b" }),
          etiket(95, "+" + f.$("qK") + " μC", "r = " + f.$("rK") + " cm"), etiket(240, "+" + f.$("qL") + " μC", "r = " + f.$("rL") + " cm"));
      } else if (k === 3) { // aynı balon: şişirilmeden önce (K) ve sonra (L); düğüm + masaya bağlı yalıtkan ip
        const sc = 2.6, RK = sc * v.rK, RL = sc * v.rL, yK = Yb - 30 - RK, yL = Yb - 30 - RL;
        const balon = (x, y, R, n) => f.yukluKure(x, y, R, "+", { n }) + f.path(`M${x},${y + R} l-5,8 h10 Z`, "obj") + f.line(x, y + R + 8, x, Yb, "thin") + f.line(x - 16, Yb, x + 16, Yb);
        s.add(balon(95, yK, RK, 4), f.text(95, yK - RK - 12, "K", { cls: "b" }), balon(240, yL, RL, 8), f.text(240, yL - RL - 12, "L", { cls: "b" }),
          etiket(95, "+" + f.$("qK") + " μC", "r = " + f.$("rK") + " cm"), etiket(240, "+" + f.$("qL") + " μC", "r = " + f.$("rL") + " cm"));
      } else if (k === 2) { // içi boş kapalı K, dolu L (aynı dış yarıçap)
        const sc = 4.5, R = sc * v.rK, ri = sc * v.ri, y = Yb - 18 - R;
        s.add(kabuk(f, 95, y, R, ri, "+"), ayak(f, 95, y + R, 18), f.text(95, y - R - 20, "K", { cls: "b" }),
          f.yukluKure(240, y, R, "+", { n: 8 }), ayak(f, 240, y + R, 18), f.text(240, y - R - 20, "L", { cls: "b" }),
          etiket(95, "+" + f.$("qK") + " μC", "R = " + f.$("rK") + " cm, r = " + f.$("ri") + " cm"), etiket(240, "+" + f.$("qL") + " μC", "R = " + f.$("rL") + " cm"));
      } else if (k === 4) { // küçük damla ve 8 damlanın birleşmesiyle oluşan büyük damla
        const sc = 14, RK = sc * v.rK, RL = sc * v.rL, y = 92;
        s.add(f.yukluKure(95, y, RK, "+", { n: 4 }), f.text(95, y - RK - 12, "K", { cls: "b" }),
          f.yukluKure(240, y, RL, "+", { n: 8 }), f.text(240, y - RL - 12, "L", { cls: "b" }),
          etiket(95, "+" + f.$("qK") + " pC", "r = " + f.$("rK") + " mm"), etiket(240, "+" + f.$("qL") + " pC", "r = " + f.$("rL") + " mm"));
      } else { // boya damlası ve toner tanesi (ölçekli: 1 μm = 0,8 px)
        const RK = 0.8 * v.rK, RL = 0.8 * v.rL, y = 92;
        s.add(f.yukluKure(95, y, RK, "−", { n: 6 }), f.text(95, y - RK - 12, "K", { cls: "b" }),
          f.circle(240, y, RL), f.text(240, y - RL - 14, "L", { cls: "b" }), f.text(240 + RL + 8, y, "−", { a: "start", size: 11 }),
          etiket(95, "−" + f.$("qK") + " fC", "r = " + f.$("rK") + " μm"), etiket(240, "−" + f.$("qL") + " fC", "r = " + f.$("rL") + " μm"));
      }
      return s;
    }
    const KAR = [L3("σ<sub>K</sub> > σ<sub>L</sub>", "σ<sub>K</sub> > σ<sub>L</sub>", "σ<sub>K</sub> > σ<sub>L</sub>"), L3("σ<sub>K</sub> < σ<sub>L</sub>", "σ<sub>K</sub> < σ<sub>L</sub>", "σ<sub>K</sub> < σ<sub>L</sub>"), L3("σ<sub>K</sub> = σ<sub>L</sub>", "σ<sub>K</sub> = σ<sub>L</sub>", "σ<sub>K</sub> = σ<sub>L</sub>")];
    const sig = (q, r) => `${q} * u / (4 * pi * ${r} * ${r})`;
    const ortak = { sK: sig("qK", "rK"), sL: sig("qL", "rL"), kr: `if(abs(${sig("qK", "rK")} - ${sig("qL", "rL")}) < 0.001, 3, if(${sig("qK", "rK")} > ${sig("qL", "rL")}, 1, 2))` };
    const [cevT, cevE, cevD] = [["q = {qK}·10⁻⁶ C, r = {rK}·10⁻² m", "yük dış yüzeyde: q = {qK}·10⁻⁶ C, R = {rK}·10⁻² m (iç yarıçap kullanılmaz)", "q = {qK}·10⁻⁶ C, r = {rK}·10⁻² m", "q = {qK}·10⁻¹² C, r = {rK}·10⁻³ m", "q = −{qK}·10⁻¹⁵ C (büyüklüğü alınır), r = {rK}·10⁻⁶ m"],
      ["q = {qK}·10⁻⁶ C, r = {rK}·10⁻² m", "the charge is on the outer surface: q = {qK}·10⁻⁶ C, R = {rK}·10⁻² m (the inner radius is not used)", "q = {qK}·10⁻⁶ C, r = {rK}·10⁻² m", "q = {qK}·10⁻¹² C, r = {rK}·10⁻³ m", "q = −{qK}·10⁻¹⁵ C (magnitude is used), r = {rK}·10⁻⁶ m"],
      ["q = {qK}·10⁻⁶ C, r = {rK}·10⁻² m", "die Ladung sitzt auf der Außenfläche: q = {qK}·10⁻⁶ C, R = {rK}·10⁻² m (der Innenradius wird nicht verwendet)", "q = {qK}·10⁻⁶ C, r = {rK}·10⁻² m", "q = {qK}·10⁻¹² C, r = {rK}·10⁻³ m", "q = −{qK}·10⁻¹⁵ C (Betrag wird verwendet), r = {rK}·10⁻⁶ m"]];
    const [cevLT, cevLE, cevLD] = [["q = {qL}·10⁻⁶ C, r = {rL}·10⁻² m", "q = {qL}·10⁻⁶ C, R = {rL}·10⁻² m", "aynı yük q = {qL}·10⁻⁶ C, yeni yarıçap r = {rL}·10⁻² m", "8 damlanın toplam yükü q = {qL}·10⁻¹² C; hacim 8 katı, yarıçap 2 katı: r = {rL}·10⁻³ m", "q = −{qL}·10⁻¹⁵ C (büyüklüğü alınır), r = {rL}·10⁻⁶ m"],
      ["q = {qL}·10⁻⁶ C, r = {rL}·10⁻² m", "q = {qL}·10⁻⁶ C, R = {rL}·10⁻² m", "same charge q = {qL}·10⁻⁶ C, new radius r = {rL}·10⁻² m", "total charge of the 8 drops q = {qL}·10⁻¹² C; 8 times the volume, twice the radius: r = {rL}·10⁻³ m", "q = −{qL}·10⁻¹⁵ C (magnitude is used), r = {rL}·10⁻⁶ m"],
      ["q = {qL}·10⁻⁶ C, r = {rL}·10⁻² m", "q = {qL}·10⁻⁶ C, R = {rL}·10⁻² m", "gleiche Ladung q = {qL}·10⁻⁶ C, neuer Radius r = {rL}·10⁻² m", "Gesamtladung der 8 Tropfen q = {qL}·10⁻¹² C; 8-faches Volumen, doppelter Radius: r = {rL}·10⁻³ m", "q = −{qL}·10⁻¹⁵ C (Betrag wird verwendet), r = {rL}·10⁻⁶ m"]];
    QB.add({
      id: "yazili-elektrostatik-yuzey-yuk-yogunlugu-karsilastirma", subject: "fizik", topic: "elektrostatik", grade: 10, level: 2,
      aile: "elektrostatik-yuzey-yuk-yogunlugu", type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: U("μC/m²"), answer: "sK", decimals: 2,
          partial: [{ points: 1, text: L3("Yüzey yük yoğunluğunu σ = q / (4πr²) olarak yazar ve birimleri SI'ya çevirir.", "Writes σ = q / (4πr²) and converts the units to SI.", "Schreibt σ = q / (4πr²) und rechnet die Einheiten in SI um.") }],
          text: L3("K'nin dış yüzeyindeki yüzey yük yoğunluğunun büyüklüğü kaç μC/m²'dir? (π = 3,14 alınabilir.)", "What is the magnitude of the surface charge density on the outer surface of K, in μC/m²? (π = 3.14 may be used.)", "Wie groß ist der Betrag der Flächenladungsdichte auf der Außenfläche von K, in μC/m²? (π = 3,14 darf verwendet werden.)"),
          solution: K5(cevT.map((c) => "σ<sub>K</sub> = q / (4πr²); " + c + " ⇒ σ<sub>K</sub> = {=sK:2}·10⁻⁶ C/m² = {=sK:2} μC/m²."), cevE.map((c) => "σ<sub>K</sub> = q / (4πr²); " + c + " ⇒ σ<sub>K</sub> = {=sK:2}·10⁻⁶ C/m² = {=sK:2} μC/m²."), cevD.map((c) => "σ<sub>K</sub> = q / (4πr²); " + c + " ⇒ σ<sub>K</sub> = {=sK:2}·10⁻⁶ C/m² = {=sK:2} μC/m².")) },
        { kind: "number", points: 2, unit: U("μC/m²"), answer: "sL", decimals: 2,
          text: L3("L'nin yüzey yük yoğunluğunun büyüklüğü kaç μC/m²'dir?", "What is the magnitude of the surface charge density of L, in μC/m²?", "Wie groß ist der Betrag der Flächenladungsdichte von L, in μC/m²?"),
          solution: K5(cevLT.map((c) => c + " ⇒ σ<sub>L</sub> = q / (4πr²) = {=sL:2} μC/m²."), cevLE.map((c) => c + " ⇒ σ<sub>L</sub> = q / (4πr²) = {=sL:2} μC/m²."), cevLD.map((c) => c + " ⇒ σ<sub>L</sub> = q / (4πr²) = {=sL:2} μC/m².")) },
        { kind: "select", points: 1,
          text: L3("K ve L'nin yüzey yük yoğunluklarının büyüklükleri arasındaki ilişki hangisidir?", "Which relation holds between the magnitudes of the surface charge densities of K and L?", "Welche Beziehung gilt zwischen den Beträgen der Flächenladungsdichten von K und L?"),
          options: KAR, answer: "kr",
          solution: L3("σ<sub>K</sub> = {=sK:2} μC/m², σ<sub>L</sub> = {=sL:2} μC/m² ⇒ {if:kr == 3|eşittir.|{if:kr == 1|σ<sub>K</sub> büyüktür.|σ<sub>L</sub> büyüktür.}}", "σ<sub>K</sub> = {=sK:2} μC/m², σ<sub>L</sub> = {=sL:2} μC/m² ⇒ {if:kr == 3|they are equal.|{if:kr == 1|σ<sub>K</sub> is larger.|σ<sub>L</sub> is larger.}}", "σ<sub>K</sub> = {=sK:2} μC/m², σ<sub>L</sub> = {=sL:2} μC/m² ⇒ {if:kr == 3|sie sind gleich.|{if:kr == 1|σ<sub>K</sub> ist größer.|σ<sub>L</sub> ist größer.}}") },
        { kind: "text", points: 2,
          text: L3("Yalıtılmış iletken bir cisme verilen yükün neden cismin dış yüzeyinde toplandığını açıklayınız.", "Explain why the charge given to an isolated conductor collects on its outer surface.", "Erklären Sie, warum sich die einem isolierten Leiter zugeführte Ladung auf seiner Außenfläche sammelt."),
          model: L3("İletkendeki yükler serbestçe hareket edebilir. Aynı işaretli fazla yükler birbirini iter ve birbirinden olabildiğince uzaklaşır; bu yüzden iletkenin dış yüzeyine yayılırlar. Denge kurulduğunda iletkenin içinde net yük kalmaz; içi boş bir iletkende de yük iç yüzeyde değil dış yüzeyde bulunur.", "Charges in a conductor can move freely. Excess charges of the same sign repel each other and move as far apart as possible, so they spread over the outer surface. In equilibrium no net charge remains inside the conductor; in a hollow conductor the charge is also on the outer, not the inner, surface.", "Ladungen in einem Leiter sind frei beweglich. Gleichnamige Überschussladungen stoßen sich ab und entfernen sich so weit wie möglich voneinander; daher verteilen sie sich auf der Außenfläche. Im Gleichgewicht bleibt im Inneren keine Nettoladung; auch bei einem Hohlleiter sitzt die Ladung außen, nicht innen."),
          rubric: [
            { points: 1, text: L3("Aynı işaretli yüklerin birbirini itip en uzak konumlara gittiğini yazar.", "States that like charges repel and move as far apart as possible.", "Gibt an, dass gleichnamige Ladungen sich abstoßen und sich möglichst weit voneinander entfernen.") },
            { points: 1, text: L3("Dengede iletkenin içinde (içi boş iletkende iç yüzeyde) net yük kalmadığını belirtir.", "States that in equilibrium no net charge remains inside the conductor (or on the inner surface of a hollow one).", "Gibt an, dass im Gleichgewicht keine Nettoladung im Inneren (bzw. auf der Innenfläche eines Hohlleiters) bleibt.") },
          ] },
      ],
      scenarios: [
        { // k1 iki ayrı dolu metal küre
          vars: { u: 10000, qK: { values: [2, 3, 4] }, rK: { values: [10, 15] }, qL: { values: [4, 6, 8] }, rL: 20, ri: 0, ...ortak },
          figure: (v, f) => sigFig(f, v, 1),
          text: X((w) => w("Yalıtkan ayaklar üzerindeki iki ayrı metal küreden K'nin yarıçapı {rK} cm, yükü +{qK} μC; L'nin yarıçapı {rL} cm, yükü +{qL} μC'dir. Küreler birbirinden çok uzaktadır.",
            "Of two separate metal spheres on insulating stands, K has radius {rK} cm and charge +{qK} μC; L has radius {rL} cm and charge +{qL} μC. The spheres are far apart.",
            "Von zwei getrennten Metallkugeln auf isolierenden Ständern hat K den Radius {rK} cm und die Ladung +{qK} μC, L den Radius {rL} cm und die Ladung +{qL} μC. Die Kugeln sind weit voneinander entfernt.")),
        },
        { // k2 içi boş kapalı küre ile aynı dış yarıçaplı dolu küre
          vars: { u: 10000, rK: { values: [10, 12] }, ri: { values: [6, 8] }, qK: { values: [3, 5] }, m: { values: [1, 2] }, rL: "rK", qL: "qK * m", ...ortak },
          figure: (v, f) => sigFig(f, v, 2),
          text: X((w) => w("K, iç yarıçapı {ri} cm, dış yarıçapı {rK} cm olan kapalı, içi boş bir metal küredir ve +{qK} μC yüklüdür. L ise yarıçapı {rL} cm olan dolu bir metal küredir ve +{qL} μC yüklüdür. İkisi de yalıtkan ayaklıdır.",
            "K is a closed hollow metal sphere with inner radius {ri} cm and outer radius {rK} cm, carrying +{qK} μC. L is a solid metal sphere of radius {rL} cm carrying +{qL} μC. Both stand on insulating stands.",
            "K ist eine geschlossene, hohle Metallkugel mit Innenradius {ri} cm und Außenradius {rK} cm und trägt +{qK} μC. L ist eine massive Metallkugel mit Radius {rL} cm und trägt +{qL} μC. Beide stehen auf isolierenden Ständern.")),
        },
        { // k3 metal kaplı balon: şişirilmeden önce (K) ve sonra (L), yük aynı
          vars: { u: 10000, rK: { values: [5, 6] }, rL: { values: [10, 12, 15] }, qK: { values: [0.5, 1, 1.5] }, qL: "qK", ri: 0, ...ortak },
          figure: (v, f) => sigFig(f, v, 3),
          text: X((w) => w("Yüzeyi ince metal boyayla kaplanmış küresel bir balon, yalıtkan bir iple masaya bağlıdır ve +{qK} μC yüklüdür. Balonun yarıçapı önce {rK} cm'dir (K durumu); balon yükü değişmeden şişirilince yarıçapı {rL} cm olur (L durumu).",
            "A spherical balloon coated with thin metallic paint is tied to the table with an insulating thread and carries +{qK} μC. Its radius is first {rK} cm (state K); when it is inflated without changing its charge, the radius becomes {rL} cm (state L).",
            "Ein kugelförmiger Ballon mit dünner Metallfarbbeschichtung ist mit einem isolierenden Faden am Tisch befestigt und trägt +{qK} μC. Sein Radius ist zuerst {rK} cm (Zustand K); beim Aufblasen ohne Ladungsänderung wird er {rL} cm (Zustand L).")),
        },
        { // k4 8 özdeş yüklü su damlası birleşir
          vars: { u: 1, rK: { values: [1, 1.5] }, qK: { values: [10, 15, 20] }, rL: "2 * rK", qL: "8 * qK", ri: 0, ...ortak },
          figure: (v, f) => sigFig(f, v, 4),
          text: X((w) => w("Bir bulut odası deneyinde her biri +{qK} pC yüklü, yarıçapı {rK} mm olan 8 özdeş küresel su damlası (K) birleşerek tek bir küresel damla (L) oluşturuyor. Yük ve toplam hacim korunuyor.",
            "In a cloud experiment, 8 identical spherical water drops (K), each of radius {rK} mm carrying +{qK} pC, merge into a single spherical drop (L). Charge and total volume are conserved.",
            "In einem Wolkenexperiment verschmelzen 8 identische kugelförmige Wassertropfen (K) mit je {rK} mm Radius und +{qK} pC zu einem einzigen kugelförmigen Tropfen (L). Ladung und Gesamtvolumen bleiben erhalten.")),
        },
        { // k5 elektrostatik boya damlası ve lazer yazıcı toner tanesi
          vars: { u: 1000, rK: { values: [40, 50] }, qK: { values: [300, 400, 500] }, rL: { values: [4, 5] }, qL: { values: [8, 10, 12] }, ri: 0, ...ortak },
          figure: (v, f) => sigFig(f, v, 5),
          text: X((w) => w("Elektrostatik boya tabancasından çıkan küresel bir boya damlası (K) yarıçapı {rK} μm, yükü −{qK} fC; lazer yazıcıdaki küresel bir toner tanesi (L) ise yarıçapı {rL} μm, yükü −{qL} fC olarak ölçülüyor.",
            "A spherical paint drop leaving an electrostatic spray gun (K) has radius {rK} μm and charge −{qK} fC; a spherical toner particle in a laser printer (L) has radius {rL} μm and charge −{qL} fC.",
            "Ein kugelförmiger Farbtropfen aus einer elektrostatischen Lackierpistole (K) hat den Radius {rK} μm und die Ladung −{qK} fC; ein kugelförmiges Tonerteilchen im Laserdrucker (L) hat den Radius {rL} μm und die Ladung −{qL} fC.")),
        },
      ],
    });
  }
})();
