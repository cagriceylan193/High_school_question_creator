// FİZİK · elektrostatik (10; Maarif programında yok, 0) — aile104 açık uçlu kalıpları (K14, issue #166, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır; e = 1,6·10⁻¹⁹ C (1 nC ↔ 6,25·10⁹ elektron).
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile104.js) yeniden hesaplar.
//   elektroskop-dokunma : yüklü elektroskop–küre (ya da iki elektroskop) dokunmasında yük korunumu, aktarılan elektron, yaprak hareketi (orta)
//   yuzey-yuk-yogunlugu : σ = q / (4πr²); iki küre / içi boş küre / balon / birleşen damlalar / boya–toner karşılaştırması (orta)
//   ici-bos-kure-iki-islem : içten dokunmada yükün tamamı, dıştan dokunma ve telle bağlamada yarıçapla paylaşım; iki ardışık işlem (zor)
//   anahtarli-ardisik-paylasim : anahtar + telle bağlı uzak kürelerde ardışık paylaşım, anahtardan geçen elektron sayısı (zor)
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;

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
        { kind: "number", points: 2, unit: L3("×10⁹ adet", "×10⁹", "×10⁹"), answer: "Ne", decimals: 2,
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

  // ======================= ici-bos-kure-iki-islem =======================
  // 1. adım: içten dokunan cisim tüm yükünü içi boş küreye verir (yük dış yüzeye geçer).
  // 2. adım: dıştan dokunma / iletkenle bağlamada yük yarıçaplarla orantılı paylaşılır (q = Q·r / Σr).
  {
    // üstü açık içi boş küre (kesit): açıklık yarı açısı 24°, kalınlık 6 px; işaretler dış yüzeyin dışında
    const kova = (f, cx, cy, R, sg) => {
      const t = 6, ri = R - t, p = (rr, th) => [cx + rr * Math.sin(th), cy - rr * Math.cos(th)], ph = (24 * Math.PI) / 180;
      const [a1, a2, b1, b2] = [p(R, ph), p(R, -ph), p(ri, -ph), p(ri, ph)].map((q) => q.map((z) => Math.round(z * 10) / 10));
      let g = f.path(`M${a1[0]},${a1[1]} A${R},${R} 0 1,1 ${a2[0]},${a2[1]} L${b1[0]},${b1[1]} A${ri},${ri} 0 1,0 ${b2[0]},${b2[1]} Z`, "obj");
      if (sg) for (let i = 0; i < 6; i++) { const q = p(R + 9, ph + 0.35 + (i * (2 * Math.PI - 2 * ph - 0.7)) / 5); g += f.text(q[0], q[1], sg, { size: 11 }); }
      return g;
    };
    const ayak = (f, x, y1, y2) => f.line(x, y1, x, y2, "ln thick") + f.line(x - 14, y2, x + 14, y2);
    const bilye = (f, x, y, sg, ad, alt = []) => f.line(x, 8, x, y - 9, "ln thick") + f.yukluKure(x, y, 9, "", {}) + (sg ? f.text(x, y, sg, { size: 11 }) : "") + f.text(x + 16, y - 8, ad, { cls: "b", a: "start" }) +
      alt.map((t, i) => f.text(x + 16, y + 10 + 16 * i, t, { a: "start", size: 12, halo: true })).join("");
    const Y = 172; // ayak tabanı
    const isr = (v, k) => (v[k] > 0 ? "+" : v[k] < 0 ? "−" : "");
    function kovaFig(f, v, k) {
      const s = f.svg(340, 216), et = (x, a, b) => f.text(x, Y + 20, a, { halo: true }) + (b ? f.text(x, Y + 38, b, { cls: "mut", halo: true }) : "");
      const notr = FC(f, "nötr", "neutral", "neutral"), nc = (key) => (v[key] > 0 ? "+" : "") + f.$(key) + " nC";
      const ad = (x, cy, R, a) => f.text(x - 0.72 * (R + 24), cy - 0.72 * (R + 24), a, { cls: "b" });
      if (k === 1 || k === 2 || k === 3) {
        const sc = Math.min(2.4, 46 / v.RK), R = sc * v.RK, cy = Y - 14 - R;
        s.add(kova(f, 95, cy, R, k === 2 ? "−" : ""), ayak(f, 95, cy + R, Y), ad(95, cy, R, "K"),
          bilye(f, 95, cy - R - (k === 2 ? 48 : 22), "+", k === 3 ? "L₁" : "L", k === 1 ? [nc("qL")] : k === 2 ? [nc("qL"), "r = " + f.$("rL") + " cm"] : [nc("a")]),
          et(95, k === 2 ? nc("q0") : notr, "R = " + f.$("RK") + " cm"));
        if (k === 1) { const r = sc * v.rM, c2 = Y - 14 - r; s.add(f.yukluKure(250, c2, r, "", {}), ayak(f, 250, c2 + r, Y), f.text(250, c2 - r - 12, "M", { cls: "b" }), et(250, notr, "r = " + f.$("rM") + " cm")); }
        if (k === 3) s.add(bilye(f, 240, 70, "−", "L₂", [nc("b")]));
      } else if (k === 4) {
        const sc = Math.min(2.4, 40 / v.RK), R = sc * v.RK, cy = Y - 14 - R;
        s.add(f.yukluKure(70, cy, R, isr(v, "q0"), { n: 6 }), ayak(f, 70, cy + R, Y), f.text(70, cy - R - 12, "K", { cls: "b" }), et(70, nc("q0"), "R = " + f.$("RK") + " cm"),
          bilye(f, 165, 110, "", "L"), et(165, notr, "r = " + f.$("rL") + " cm"),
          kova(f, 265, Y - 54, 40, isr(v, "m0")), ayak(f, 265, Y - 14, Y), ad(265, Y - 54, 40, "M"), et(265, nc("m0")));
      } else {
        const sc = Math.min(2.4, 40 / Math.max(v.RK, v.RM)), R = sc * v.RK, Rm = sc * v.RM, cy = Y - 14 - R, cm = Y - 14 - Rm;
        s.add(kova(f, 70, cy, R, ""), ayak(f, 70, cy + R, Y), ad(70, cy, R, "K"), bilye(f, 70, cy - R - 22, "+", "L", [nc("qL")]),
          f.line(70 + R, cy, 190 - Rm, cm, "thin"),
          f.yukluKure(190, cm, Rm, "", {}), ayak(f, 190, cm + Rm, Y), f.text(190, cm - Rm - 12, "M", { cls: "b" }),
          f.yukluKure(292, cm, Rm, "", {}), ayak(f, 292, cm + Rm, Y), f.text(292, cm - Rm - 12, "N", { cls: "b" }),
          et(70, notr, "R = " + f.$("RK") + " cm"), et(190, notr, "r = " + f.$("RM") + " cm"), et(292, notr, "r = " + f.$("RM") + " cm"));
      }
      return s;
    }
    const DEG = [L3("Artar.", "It increases.", "Er nimmt zu."), L3("Azalır.", "It decreases.", "Er nimmt ab."), L3("Değişmez.", "It does not change.", "Er bleibt gleich.")];
    const selOf = (k1, k2) => `if(abs(abs(${k2}) - abs(${k1})) < 0.001, 3, if(abs(${k2}) > abs(${k1}), 1, 2))`;
    const X1 = ["K'nin", "K'nin", "K'nin", "L'nin", "K'nin"], X1e = ["K", "K", "K", "L", "K"];
    const X2 = ["M'nin", "L'nin", "K'nin", "M'nin", "M'nin"], X2e = ["M", "L", "K", "M", "M"];
    QB.add({
      id: "yazili-elektrostatik-ici-bos-kure-iki-islem", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
      aile: "elektrostatik-ici-bos-kure-iki-islem", type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: U("nC"), answer: "q1", decimals: 1,
          partial: [{ points: 1, text: L3("1. işlemde yükün nasıl dağıldığını (içten dokunmada tamamının, dıştan dokunmada yarıçapla orantılı) doğru belirler.", "Correctly states how the charge is distributed in step 1 (all of it for inner contact, in proportion to radius for outer contact).", "Gibt richtig an, wie sich die Ladung in Schritt 1 verteilt (bei innerer Berührung vollständig, bei äußerer proportional zum Radius).") }],
          text: K5(X1.map((x) => `1. adım: 1. işlemden sonra ${x} yükü kaç nC'dir? (İşaretini de yazınız.)`), X1e.map((x) => `Step 1: after the first operation, what is the charge of ${x}, in nC? (Include the sign.)`), X1e.map((x) => `1. Schritt: Wie groß ist die Ladung von ${x} nach dem ersten Vorgang, in nC? (Vorzeichen angeben.)`)),
          solution: K5(["L, K'ye içten dokununca tüm yükünü verir: q<sub>K</sub> = {qL} nC.", "L içten dokununca tüm yükünü verir: q<sub>K</sub> = ({q0}) + ({qL}) = {=q1:1} nC.", "L₁ içten dokununca tüm yükünü verir: q<sub>K</sub> = {a} nC.", "Dıştan dokunmada yük yarıçapla orantılı paylaşılır: q<sub>L</sub> = q<sub>K</sub>·r / (R + r) = ({q0})·{rL} / ({RK} + {rL}) = {=q1:1} nC.", "K ve M iletken telle bağlı olduğundan L'nin yükü ikisine yarıçaplarla orantılı dağılır: q<sub>K</sub> = {qL}·{RK} / ({RK} + {RM}) = {=q1:1} nC."],
            ["Touching the inside, L gives all its charge: q<sub>K</sub> = {qL} nC.", "Touching the inside, L gives all its charge: q<sub>K</sub> = ({q0}) + ({qL}) = {=q1:1} nC.", "Touching the inside, L₁ gives all its charge: q<sub>K</sub> = {a} nC.", "For outer contact the charge is shared in proportion to radius: q<sub>L</sub> = q<sub>K</sub>·r / (R + r) = ({q0})·{rL} / ({RK} + {rL}) = {=q1:1} nC.", "K and M are joined by a wire, so L's charge is shared in proportion to radius: q<sub>K</sub> = {qL}·{RK} / ({RK} + {RM}) = {=q1:1} nC."],
            ["Bei innerer Berührung gibt L seine ganze Ladung ab: q<sub>K</sub> = {qL} nC.", "Bei innerer Berührung gibt L seine ganze Ladung ab: q<sub>K</sub> = ({q0}) + ({qL}) = {=q1:1} nC.", "Bei innerer Berührung gibt L₁ seine ganze Ladung ab: q<sub>K</sub> = {a} nC.", "Bei äußerer Berührung verteilt sich die Ladung proportional zum Radius: q<sub>L</sub> = q<sub>K</sub>·r / (R + r) = ({q0})·{rL} / ({RK} + {rL}) = {=q1:1} nC.", "K und M sind durch einen Draht verbunden, daher verteilt sich die Ladung von L proportional zu den Radien: q<sub>K</sub> = {qL}·{RK} / ({RK} + {RM}) = {=q1:1} nC."]) },
        { kind: "number", points: 2, unit: U("nC"), answer: "q2", decimals: 1,
          partial: [{ points: 1, text: L3("2. işlemde paylaşılan toplam yükü doğru alır.", "Uses the correct total charge shared in step 2.", "Verwendet in Schritt 2 die richtige Gesamtladung.") }],
          text: K5(X2.map((x) => `2. adım: 2. işlemden sonra ${x} yükü kaç nC'dir? (İşaretini de yazınız.)`), X2e.map((x) => `Step 2: after the second operation, what is the charge of ${x}, in nC? (Include the sign.)`), X2e.map((x) => `2. Schritt: Wie groß ist die Ladung von ${x} nach dem zweiten Vorgang, in nC? (Vorzeichen angeben.)`)),
          solution: K5(["K ile M dıştan dokunur: q<sub>M</sub> = {qL}·{rM} / ({RK} + {rM}) = {=q2:1} nC.", "Yüksüz L, K'ye dıştan dokunur: q<sub>L</sub> = ({=q1:1})·{rL} / ({RK} + {rL}) = {=q2:1} nC.", "L₂ içten dokununca tüm yükünü verir: q<sub>K</sub> = ({a}) + ({b}) = {=q2:1} nC.", "L, M'ye içten dokununca tüm yükünü verir: q<sub>M</sub> = ({m0}) + ({=q1:1}) = {=q2:1} nC.", "Tel kesilince M'de {=qL - q1:1} nC kalır; özdeş N ile dokununca yük eşit paylaşılır: q<sub>M</sub> = {=qL - q1:1} / 2 = {=q2:1} nC."],
            ["K and M touch from outside: q<sub>M</sub> = {qL}·{rM} / ({RK} + {rM}) = {=q2:1} nC.", "The uncharged L touches K from outside: q<sub>L</sub> = ({=q1:1})·{rL} / ({RK} + {rL}) = {=q2:1} nC.", "Touching the inside, L₂ gives all its charge: q<sub>K</sub> = ({a}) + ({b}) = {=q2:1} nC.", "Touching the inside of M, L gives all its charge: q<sub>M</sub> = ({m0}) + ({=q1:1}) = {=q2:1} nC.", "After the wire is cut, M keeps {=qL - q1:1} nC; touching the identical N, the charge is shared equally: q<sub>M</sub> = {=qL - q1:1} / 2 = {=q2:1} nC."],
            ["K und M berühren sich außen: q<sub>M</sub> = {qL}·{rM} / ({RK} + {rM}) = {=q2:1} nC.", "Das ungeladene L berührt K außen: q<sub>L</sub> = ({=q1:1})·{rL} / ({RK} + {rL}) = {=q2:1} nC.", "Bei innerer Berührung gibt L₂ seine ganze Ladung ab: q<sub>K</sub> = ({a}) + ({b}) = {=q2:1} nC.", "Bei innerer Berührung von M gibt L seine ganze Ladung ab: q<sub>M</sub> = ({m0}) + ({=q1:1}) = {=q2:1} nC.", "Nach dem Durchtrennen des Drahts behält M {=qL - q1:1} nC; bei Berührung mit der identischen N wird die Ladung halbiert: q<sub>M</sub> = {=qL - q1:1} / 2 = {=q2:1} nC."]) },
        { kind: "select", points: 1,
          text: L3("2. işlem sırasında K'nin yükünün büyüklüğü nasıl değişir?", "How does the magnitude of K's charge change during the second operation?", "Wie ändert sich der Betrag der Ladung von K beim zweiten Vorgang?"),
          options: DEG, answer: "sel",
          solution: L3("2. işlemden önce |q<sub>K</sub>| = {=abs(k1):1} nC, sonra |q<sub>K</sub>| = {=abs(k2):1} nC.", "Before the second operation |q<sub>K</sub>| = {=abs(k1):1} nC, afterwards |q<sub>K</sub>| = {=abs(k2):1} nC.", "Vor dem zweiten Vorgang |q<sub>K</sub>| = {=abs(k1):1} nC, danach |q<sub>K</sub>| = {=abs(k2):1} nC.") },
        { kind: "text", points: 2,
          text: L3("İçi boş iletken bir küreye içten dokunan yüklü cismin neden yükünün tamamını verdiğini açıklayınız.", "Explain why a charged body touching a hollow conducting sphere on the inside gives up all of its charge.", "Erklären Sie, warum ein geladener Körper, der eine hohle leitende Kugel innen berührt, seine gesamte Ladung abgibt."),
          model: L3("Dokunma anında küçük cisim ile içi boş küre tek bir iletken olur ve küçük cisim bu iletkenin iç bölgesinde kalır. İletkendeki fazla yükler birbirini iterek dış yüzeye yerleşir; iç yüzeyde ve içerideki cisimde net yük kalmaz. Bu yüzden cisim, kürenin büyüklüğünden bağımsız olarak yükünün tamamını küreye aktarır. Dıştan dokunmada ise iki cisim de dış yüzeyin parçası olduğundan yük yarıçaplarla orantılı paylaşılır.", "At the moment of contact the small body and the hollow sphere form one conductor, with the small body inside it. Excess charges repel each other and settle on the outer surface; no net charge remains on the inner surface or on the body inside. So the body transfers all of its charge, whatever the sizes. For outer contact both bodies are part of the outer surface, so the charge is shared in proportion to radius.", "Bei der Berührung bilden der kleine Körper und die Hohlkugel einen Leiter, wobei der kleine Körper innen liegt. Überschussladungen stoßen sich ab und sammeln sich auf der Außenfläche; auf der Innenfläche und dem Körper innen bleibt keine Nettoladung. Daher gibt der Körper unabhängig von den Größen seine ganze Ladung ab. Bei äußerer Berührung gehören beide Körper zur Außenfläche, und die Ladung wird proportional zum Radius geteilt."),
          rubric: [
            { points: 1, text: L3("Fazla yükün iletkenin dış yüzeyinde toplandığını yazar.", "States that excess charge collects on the outer surface of the conductor.", "Gibt an, dass sich die Überschussladung auf der Außenfläche des Leiters sammelt.") },
            { points: 1, text: L3("İçteki cismin dış yüzeyin parçası olmadığı için yük tutamadığını belirtir.", "States that the body inside is not part of the outer surface and so keeps no charge.", "Gibt an, dass der innere Körper nicht zur Außenfläche gehört und daher keine Ladung behält.") },
          ] },
      ],
      scenarios: [
        { // k1 içten dokunma, sonra dış yüzeye nötr küre dokunur
          vars: { qL: { values: [12, 18, 24, 30, 36] }, RK: { values: [10, 15, 20] }, rM: { values: [5, 10] },
            q1: "qL", q2: "qL * rM / (RK + rM)", k1: "qL", k2: "qL * RK / (RK + rM)", sel: selOf("k1", "k2") },
          where: [isInt("10 * qL * rM / (RK + rM)")],
          figure: (v, f) => kovaFig(f, v, 1),
          text: X((w) => w("Yalıtkan ayaklı, nötr, üstü açık içi boş K küresinin yarıçapı {RK} cm'dir. 1. işlem: +{qL} nC yüklü küçük L bilyesi yalıtkan sapından tutularak açıklıktan sokuluyor ve K'nin iç yüzeyine dokundurulup çıkarılıyor. 2. işlem: Yarıçapı {rM} cm olan nötr M küresi K'nin dış yüzeyine dokundurulup ayrılıyor.",
            "The neutral hollow sphere K with an opening at the top stands on an insulating stand; its radius is {RK} cm. Operation 1: the small ball L carrying +{qL} nC is held by its insulating handle, lowered through the opening, touched to the inner surface of K and taken out. Operation 2: the neutral sphere M of radius {rM} cm is touched to the outer surface of K and separated.",
            "Die neutrale, oben offene Hohlkugel K steht auf einem isolierenden Ständer; ihr Radius ist {RK} cm. Vorgang 1: Die kleine Kugel L mit +{qL} nC wird am isolierenden Griff durch die Öffnung eingeführt, berührt die Innenfläche von K und wird herausgenommen. Vorgang 2: Die neutrale Kugel M mit Radius {rM} cm berührt die Außenfläche von K und wird getrennt.")),
        },
        { // k2 yüklü kovaya içten dokunma, sonra boşalan bilye dıştan dokunur
          vars: { q0: { values: [-6, -8, -10] }, qL: { values: [20, 30, 36] }, RK: { values: [10, 15] }, rL: { values: [2, 3, 5] },
            q1: "q0 + qL", q2: "(q0 + qL) * rL / (RK + rL)", k1: "q0 + qL", k2: "(q0 + qL) * RK / (RK + rL)", sel: selOf("k1", "k2") },
          where: [isInt("10 * (q0 + qL) * rL / (RK + rL)")],
          figure: (v, f) => kovaFig(f, v, 2),
          text: X((w) => w("Yalıtkan ayaklı, üstü açık içi boş K küresinin yarıçapı {RK} cm, yükü {q0} nC'dir. Yarıçapı {rL} cm olan L bilyesi +{qL} nC yüklüdür. 1. işlem: L, yalıtkan sapından tutularak K'nin iç yüzeyine dokunduruluyor ve dışarı çıkarılıyor. 2. işlem: Aynı L bilyesi bu kez K'nin dış yüzeyine dokundurulup ayrılıyor.",
            "The hollow sphere K with an opening at the top stands on an insulating stand; its radius is {RK} cm and its charge {q0} nC. The ball L of radius {rL} cm carries +{qL} nC. Operation 1: held by its insulating handle, L is touched to the inner surface of K and taken out. Operation 2: the same ball L is now touched to the outer surface of K and separated.",
            "Die oben offene Hohlkugel K steht auf einem isolierenden Ständer; Radius {RK} cm, Ladung {q0} nC. Die Kugel L mit Radius {rL} cm trägt +{qL} nC. Vorgang 1: L wird am isolierenden Griff an die Innenfläche von K gebracht und herausgenommen. Vorgang 2: Dieselbe Kugel L berührt nun die Außenfläche von K und wird getrennt.")),
        },
        { // k3 iki bilye sırayla içten dokunur
          vars: { RK: { values: [12, 15, 18] }, a: { values: [20, 25, 30] }, b: { values: [-8, -12, -45] },
            q1: "a", q2: "a + b", k1: "a", k2: "a + b", sel: selOf("k1", "k2") },
          where: ["abs(abs(a + b) - a) > 0.5"],
          figure: (v, f) => kovaFig(f, v, 3),
          text: X((w) => w("Bir Faraday kovası olarak kullanılan, yalıtkan ayaklı, nötr ve üstü açık içi boş K küresinin yarıçapı {RK} cm'dir. Yalıtkan saplı L₁ bilyesinin yükü +{a} nC, L₂ bilyesinin yükü {b} nC'dir. 1. işlem: L₁ açıklıktan sokulup K'nin iç yüzeyine dokunduruluyor ve çıkarılıyor. 2. işlem: Aynı şey L₂ ile yapılıyor.",
            "The neutral hollow sphere K with an opening at the top, used as a Faraday pail, stands on an insulating stand; its radius is {RK} cm. The ball L₁ on an insulating handle carries +{a} nC, the ball L₂ carries {b} nC. Operation 1: L₁ is lowered through the opening, touched to the inner surface of K and taken out. Operation 2: the same is done with L₂.",
            "Die neutrale, oben offene Hohlkugel K dient als Faraday-Becher und steht auf einem isolierenden Ständer; ihr Radius ist {RK} cm. Die Kugel L₁ am isolierenden Griff trägt +{a} nC, die Kugel L₂ trägt {b} nC. Vorgang 1: L₁ wird durch die Öffnung eingeführt, berührt die Innenfläche von K und wird herausgenommen. Vorgang 2: Dasselbe geschieht mit L₂.")),
        },
        { // k4 L önce dolu K'ye dıştan dokunur, sonra içi boş M'ye içten dokunur
          vars: { q0: { values: [24, 30, 36, -24, -30] }, RK: { values: [10, 15, 20] }, rL: { values: [2, 5] }, m0: { values: [-8, -6, 4] },
            q1: "q0 * rL / (RK + rL)", q2: "m0 + q0 * rL / (RK + rL)", k1: "q0 * RK / (RK + rL)", k2: "q0 * RK / (RK + rL)", sel: selOf("k1", "k2") },
          where: [isInt("10 * q0 * rL / (RK + rL)"), "abs(m0 + q0 * rL / (RK + rL)) > 0.5"],
          figure: (v, f) => kovaFig(f, v, 4),
          text: X((w) => w("Yarıçapı {RK} cm olan dolu metal K küresinin yükü {if:q0 > 0|+|}{q0} nC'dir. Yarıçapı {rL} cm olan yalıtkan saplı L bilyesi nötrdür. Üstü açık içi boş M küresinin yükü {if:m0 > 0|+|}{m0} nC'dir; hepsi birbirinden uzaktadır. 1. işlem: L, K'nin dış yüzeyine dokundurulup ayrılıyor. 2. işlem: L, M'nin açıklığından sokulup iç yüzeyine dokunduruluyor ve çıkarılıyor.",
            "The solid metal sphere K of radius {RK} cm carries {if:q0 > 0|+|}{q0} nC. The ball L of radius {rL} cm on an insulating handle is neutral. The hollow sphere M with an opening at the top carries {if:m0 > 0|+|}{m0} nC; all are far apart. Operation 1: L is touched to the outer surface of K and separated. Operation 2: L is lowered through the opening of M, touched to its inner surface and taken out.",
            "Die massive Metallkugel K mit Radius {RK} cm trägt {if:q0 > 0|+|}{q0} nC. Die Kugel L mit Radius {rL} cm am isolierenden Griff ist neutral. Die oben offene Hohlkugel M trägt {if:m0 > 0|+|}{m0} nC; alle sind weit voneinander entfernt. Vorgang 1: L berührt die Außenfläche von K und wird getrennt. Vorgang 2: L wird durch die Öffnung von M eingeführt, berührt deren Innenfläche und wird herausgenommen.")),
        },
        { // k5 telle bağlı kova ve küre; tel kesilir, M özdeş N'ye dokunur
          vars: { qL: { values: [30, 40, 60] }, RK: { values: [10, 20] }, RM: { values: [5, 10, 30] },
            q1: "qL * RK / (RK + RM)", q2: "qL * RM / (RK + RM) / 2", k1: "qL * RK / (RK + RM)", k2: "qL * RK / (RK + RM)", sel: selOf("k1", "k2") },
          where: [isInt("10 * qL * RK / (RK + RM)"), isInt("10 * qL * RM / (RK + RM) / 2")],
          figure: (v, f) => kovaFig(f, v, 5),
          text: X((w) => w("Nötr, üstü açık içi boş K küresi (yarıçap {RK} cm) uzun bir iletken telle uzaktaki nötr M küresine (yarıçap {RM} cm) bağlıdır; M ile özdeş nötr N küresi de yakındadır. Hepsi yalıtkan ayaklıdır. 1. işlem: +{qL} nC yüklü L bilyesi K'nin iç yüzeyine dokundurulup çıkarılıyor. 2. işlem: Tel kesiliyor, sonra M ile N birbirine dokundurulup ayrılıyor.",
            "The neutral hollow sphere K with an opening at the top (radius {RK} cm) is joined by a long conducting wire to the distant neutral sphere M (radius {RM} cm); a neutral sphere N identical to M is nearby. All stand on insulating stands. Operation 1: the ball L carrying +{qL} nC is touched to the inner surface of K and taken out. Operation 2: the wire is cut, then M and N are touched together and separated.",
            "Die neutrale, oben offene Hohlkugel K (Radius {RK} cm) ist über einen langen leitenden Draht mit der entfernten neutralen Kugel M (Radius {RM} cm) verbunden; eine zu M identische neutrale Kugel N steht in der Nähe. Alle stehen auf isolierenden Ständern. Vorgang 1: Die Kugel L mit +{qL} nC berührt die Innenfläche von K und wird herausgenommen. Vorgang 2: Der Draht wird durchtrennt, dann berühren sich M und N und werden getrennt.")),
        },
      ],
    });
  }

  // ======================= anahtarli-ardisik-paylasim =======================
  // Birbirinden uzak küreler iletken tel + anahtarla bağlanır; bağlı küreler aynı potansiyele gelir: q ∝ r.
  {
    const Y = 176; // ayak tabanı
    const kure = (f, v, x, k, ad, sc) => {
      const R = sc * v["r" + ad], cy = Y - 14 - R, q = v["q" + ad] || 0, sg = q > 0 ? "+" : q < 0 ? "−" : "";
      const top = R < 14 ? f.circle(x, cy, R) + (sg ? f.text(x, cy, sg, { size: 11 }) : "") : f.yukluKure(x, cy, R, sg, { n: R < 24 ? 4 : 8 });
      return { g: top + f.line(x, cy + R, x, Y, "ln thick") + f.line(x - 14, Y, x + 14, Y) + f.line(x, cy - R, x, 34) +
        f.text(x - R * 0.72 - 10, cy - R * 0.72 - 8, ad, { cls: "b" }) +
        f.text(x, Y + 20, q ? (q > 0 ? "+" : "") + f.$("q" + ad) + " nC" : FC(f, "nötr", "neutral", "neutral"), { halo: true }) + f.text(x, Y + 38, "r = " + f.$("r" + ad) + " cm", { cls: "mut", halo: true }) };
    };
    const bag = (f, x1, x2, ad) => { const m = (x1 + x2) / 2; return f.line(x1, 34, m - 20, 34) + f.switchOpen(m - 20, 34, m + 20, ad) + f.line(m + 20, 34, x2, 34); };
    function apFig(f, v, k) {
      const s = f.svg(340, 220);
      const ads = k === 3 ? ["N", "K", "L", "M"] : k === 2 ? ["L", "K", "M"] : k === 4 ? ["M", "L", "K"] : ["K", "L", "M"];
      const xs = ads.length === 4 ? [42, 128, 214, 300] : [60, 170, 280];
      const sc = (ads.length === 4 ? 26 : 32) / Math.max(...ads.map((a) => v["r" + a]));
      ads.forEach((a, i) => s.add(kure(f, v, xs[i], k, a, sc).g));
      const sw = k === 3 ? ["S₃", "S₁", "S₂"] : k === 2 || k === 4 ? ["S₁", "S₂"] : ["S₁", "S₂"];
      for (let i = 0; i < xs.length - 1; i++) s.add(bag(f, xs[i], xs[i + 1], sw[i]));
      return s;
    }
    const e9 = (d) => `abs(${d}) * 6.25`; // 1 nC = 6,25·10⁹ elektron
    const A1 = ["L'nin", "K'nin", "M'nin", "L'nin", "L'nin"], A1e = ["L", "K", "M", "L", "L"];
    const A2 = ["M'nin", "K'nin", "K'nin", "L'nin", "M'nin"], A2e = ["M", "K", "K", "L", "M"];
    const SW = ["S₂", "S₂", "S₃", "S₂", "S₂"];
    QB.add({
      id: "yazili-elektrostatik-anahtarli-ardisik-paylasim", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
      aile: "elektrostatik-anahtarli-ardisik-paylasim", type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: U("nC"), answer: "p1", decimals: 1,
          partial: [{ points: 1, text: L3("1. işlemde bağlı kürelerin toplam yükünü ve paylaşımın yarıçapla orantılı olduğunu yazar.", "Writes the total charge of the connected spheres in step 1 and that it is shared in proportion to radius.", "Schreibt die Gesamtladung der verbundenen Kugeln in Schritt 1 und dass sie proportional zum Radius geteilt wird.") }],
          text: K5(A1.map((x) => `1. adım: 1. işlem bittiğinde ${x} yükü kaç nC'dir? (İşaretini de yazınız.)`), A1e.map((x) => `Step 1: when the first operation is over, what is the charge of ${x}, in nC? (Include the sign.)`), A1e.map((x) => `1. Schritt: Wie groß ist die Ladung von ${x} nach dem ersten Vorgang, in nC? (Vorzeichen angeben.)`)),
          solution: K5(["q<sub>L</sub> = q<sub>K</sub>·r<sub>L</sub> / (r<sub>K</sub> + r<sub>L</sub>) = {qK}·{rL} / ({rK} + {rL}) = {=p1:1} nC.", "Toplam: ({qK}) + ({qL}) = {=qK + qL:1} nC; q<sub>K</sub> = {=qK + qL:1}·{rK} / ({rK} + {rL}) = {=p1:1} nC.", "Üç küre birlikte bağlı: q<sub>M</sub> = {qK}·{rM} / ({rK} + {rL} + {rM}) = {=p1:1} nC.", "Toplam: ({qK}) + ({qL}) = {=qK + qL:1} nC; q<sub>L</sub> = {=qK + qL:1}·{rL} / ({rK} + {rL}) = {=p1:1} nC.", "q<sub>L</sub> = q<sub>K</sub>·r<sub>L</sub> / (r<sub>K</sub> + r<sub>L</sub>) = {qK}·{rL} / ({rK} + {rL}) = {=p1:1} nC."],
            ["q<sub>L</sub> = q<sub>K</sub>·r<sub>L</sub> / (r<sub>K</sub> + r<sub>L</sub>) = {qK}·{rL} / ({rK} + {rL}) = {=p1:1} nC.", "Total: ({qK}) + ({qL}) = {=qK + qL:1} nC; q<sub>K</sub> = {=qK + qL:1}·{rK} / ({rK} + {rL}) = {=p1:1} nC.", "All three spheres are connected: q<sub>M</sub> = {qK}·{rM} / ({rK} + {rL} + {rM}) = {=p1:1} nC.", "Total: ({qK}) + ({qL}) = {=qK + qL:1} nC; q<sub>L</sub> = {=qK + qL:1}·{rL} / ({rK} + {rL}) = {=p1:1} nC.", "q<sub>L</sub> = q<sub>K</sub>·r<sub>L</sub> / (r<sub>K</sub> + r<sub>L</sub>) = {qK}·{rL} / ({rK} + {rL}) = {=p1:1} nC."],
            ["q<sub>L</sub> = q<sub>K</sub>·r<sub>L</sub> / (r<sub>K</sub> + r<sub>L</sub>) = {qK}·{rL} / ({rK} + {rL}) = {=p1:1} nC.", "Gesamt: ({qK}) + ({qL}) = {=qK + qL:1} nC; q<sub>K</sub> = {=qK + qL:1}·{rK} / ({rK} + {rL}) = {=p1:1} nC.", "Alle drei Kugeln sind verbunden: q<sub>M</sub> = {qK}·{rM} / ({rK} + {rL} + {rM}) = {=p1:1} nC.", "Gesamt: ({qK}) + ({qL}) = {=qK + qL:1} nC; q<sub>L</sub> = {=qK + qL:1}·{rL} / ({rK} + {rL}) = {=p1:1} nC.", "q<sub>L</sub> = q<sub>K</sub>·r<sub>L</sub> / (r<sub>K</sub> + r<sub>L</sub>) = {qK}·{rL} / ({rK} + {rL}) = {=p1:1} nC."]) },
        { kind: "number", points: 2, unit: U("nC"), answer: "p2", decimals: 1,
          partial: [{ points: 1, text: L3("2. işlemde bağlanan kürelerin o andaki toplam yükünü doğru alır.", "Uses the correct total charge of the spheres connected in step 2.", "Verwendet die richtige Gesamtladung der in Schritt 2 verbundenen Kugeln.") }],
          text: K5(A2.map((x) => `2. adım: 2. işlem bittiğinde ${x} yükü kaç nC'dir? (İşaretini de yazınız.)`), A2e.map((x) => `Step 2: when the second operation is over, what is the charge of ${x}, in nC? (Include the sign.)`), A2e.map((x) => `2. Schritt: Wie groß ist die Ladung von ${x} nach dem zweiten Vorgang, in nC? (Vorzeichen angeben.)`)),
          solution: K5(["L ile M: q<sub>M</sub> = {=p1:1}·{rM} / ({rL} + {rM}) = {=p2:1} nC.", "K'de {=p1:1} nC kalır; K ile M: q<sub>K</sub> = {=p1:1}·{rK} / ({rK} + {rM}) = {=p2:1} nC.", "K'de {=k1:1} nC kalır; K ile N: q<sub>K</sub> = {=k1:1}·{rK} / ({rK} + {rN}) = {=p2:1} nC.", "L ile M: toplam ({=p1:1}) + ({qM}) = {=p1 + qM:1} nC; q<sub>L</sub> = {=p1 + qM:1}·{rL} / ({rL} + {rM}) = {=p2:1} nC.", "S₁ kapalı kaldığından {qK} nC üç küreye paylaşılır: q<sub>M</sub> = {qK}·{rM} / ({rK} + {rL} + {rM}) = {=p2:1} nC."],
            ["L and M: q<sub>M</sub> = {=p1:1}·{rM} / ({rL} + {rM}) = {=p2:1} nC.", "K keeps {=p1:1} nC; K and M: q<sub>K</sub> = {=p1:1}·{rK} / ({rK} + {rM}) = {=p2:1} nC.", "K keeps {=k1:1} nC; K and N: q<sub>K</sub> = {=k1:1}·{rK} / ({rK} + {rN}) = {=p2:1} nC.", "L and M: total ({=p1:1}) + ({qM}) = {=p1 + qM:1} nC; q<sub>L</sub> = {=p1 + qM:1}·{rL} / ({rL} + {rM}) = {=p2:1} nC.", "Since S₁ stays closed, {qK} nC is shared by three spheres: q<sub>M</sub> = {qK}·{rM} / ({rK} + {rL} + {rM}) = {=p2:1} nC."],
            ["L und M: q<sub>M</sub> = {=p1:1}·{rM} / ({rL} + {rM}) = {=p2:1} nC.", "K behält {=p1:1} nC; K und M: q<sub>K</sub> = {=p1:1}·{rK} / ({rK} + {rM}) = {=p2:1} nC.", "K behält {=k1:1} nC; K und N: q<sub>K</sub> = {=k1:1}·{rK} / ({rK} + {rN}) = {=p2:1} nC.", "L und M: gesamt ({=p1:1}) + ({qM}) = {=p1 + qM:1} nC; q<sub>L</sub> = {=p1 + qM:1}·{rL} / ({rL} + {rM}) = {=p2:1} nC.", "Da S₁ geschlossen bleibt, verteilt sich {qK} nC auf drei Kugeln: q<sub>M</sub> = {qK}·{rM} / ({rK} + {rL} + {rM}) = {=p2:1} nC."]) },
        { kind: "number", points: 1, unit: L3("×10⁹ adet", "×10⁹", "×10⁹"), answer: "ne", decimals: 2,
          text: K5(SW.map((s) => `2. işlem sırasında ${s} anahtarından kaç elektron (×10⁹ adet) geçer? (e = 1,6·10⁻¹⁹ C)`), SW.map((s) => `How many electrons (in units of 10⁹) pass through switch ${s} during the second operation? (e = 1.6·10⁻¹⁹ C)`), SW.map((s) => `Wie viele Elektronen (in Einheiten von 10⁹) fließen beim zweiten Vorgang durch den Schalter ${s}? (e = 1,6·10⁻¹⁹ C)`)),
          solution: L3("Anahtardan geçen yük |Δq| = {=dq:1} nC; n = {=dq:1}·10⁻⁹ / 1,6·10⁻¹⁹ = {=ne:2}·10⁹.", "Charge through the switch |Δq| = {=dq:1} nC; n = {=dq:1}·10⁻⁹ / 1.6·10⁻¹⁹ = {=ne:2}·10⁹.", "Ladung durch den Schalter |Δq| = {=dq:1} nC; n = {=dq:1}·10⁻⁹ / 1,6·10⁻¹⁹ = {=ne:2}·10⁹.") },
        { kind: "text", points: 2,
          text: L3("İletken telle bağlanan uzak iki kürede yük akışının ne zaman durduğunu ve yükün neden yarıçaplarla orantılı paylaşıldığını açıklayınız.", "Explain when the flow of charge between two distant spheres joined by a wire stops, and why the charge is shared in proportion to the radii.", "Erklären Sie, wann der Ladungsfluss zwischen zwei entfernten, durch einen Draht verbundenen Kugeln aufhört und warum die Ladung proportional zu den Radien geteilt wird."),
          model: L3("Tel bağlanınca elektronlar, küreler aynı elektriksel potansiyele gelene kadar akar; potansiyeller eşitlenince akış durur. Bir kürenin potansiyeli V = kq / r olduğundan kq₁ / r₁ = kq₂ / r₂ olur, yani q₁ / q₂ = r₁ / r₂: büyük küre daha çok yük alır. Toplam yük korunur.", "When the wire is connected, electrons flow until the spheres reach the same electric potential; then the flow stops. The potential of a sphere is V = kq / r, so kq₁ / r₁ = kq₂ / r₂, i.e. q₁ / q₂ = r₁ / r₂: the larger sphere gets more charge. The total charge is conserved.", "Nach dem Verbinden fließen Elektronen, bis beide Kugeln dasselbe elektrische Potential haben; dann hört der Fluss auf. Das Potential einer Kugel ist V = kq / r, also kq₁ / r₁ = kq₂ / r₂, d. h. q₁ / q₂ = r₁ / r₂: Die größere Kugel erhält mehr Ladung. Die Gesamtladung bleibt erhalten."),
          rubric: [
            { points: 1, text: L3("Akışın potansiyeller eşitlenince durduğunu yazar.", "States that the flow stops when the potentials are equal.", "Gibt an, dass der Fluss bei gleichem Potential aufhört.") },
            { points: 1, text: L3("V = kq / r'den q'nun r ile orantılı olduğunu çıkarır (ya da büyük kürenin çok yük aldığını gerekçelendirir).", "Uses V = kq / r to show that q is proportional to r (or justifies that the larger sphere takes more charge).", "Folgert aus V = kq / r, dass q proportional zu r ist (oder begründet, dass die größere Kugel mehr Ladung erhält).") },
          ] },
      ],
      scenarios: [
        { // k1 zincir: K–L, sonra L–M
          vars: { qK: { values: [24, 30, 36, 40, 48] }, rK: { values: [5, 10, 15] }, rL: { values: [10, 15, 20] }, rM: { values: [5, 10, 15, 20] },
            p1: "qK * rL / (rK + rL)", p2: "qK * rL / (rK + rL) * rM / (rL + rM)", dq: "abs(p2)", ne: e9("p2"), k1: 0 },
          where: [isInt("10 * qK * rL / (rK + rL)"), isInt("10 * p2"), isInt("625 * p2")],
          figure: (v, f) => apFig(f, v, 1),
          text: X((w) => w("Yalıtkan ayaklı, birbirinden uzak K, L, M metal kürelerinin yarıçapları sırasıyla {rK} cm, {rL} cm ve {rM} cm'dir. K'nin yükü +{qK} nC'dir; L ve M nötrdür. Küreler arasındaki ince tellerde S₁ (K–L) ve S₂ (L–M) anahtarları açıktır. 1. işlem: S₁ kapatılıp açılıyor. 2. işlem: S₂ kapatılıp açılıyor.",
            "The distant metal spheres K, L, M on insulating stands have radii {rK} cm, {rL} cm and {rM} cm. K carries +{qK} nC; L and M are neutral. The switches S₁ (K–L) and S₂ (L–M) in the thin wires between them are open. Operation 1: S₁ is closed and opened again. Operation 2: S₂ is closed and opened again.",
            "Die weit entfernten Metallkugeln K, L, M auf isolierenden Ständern haben die Radien {rK} cm, {rL} cm und {rM} cm. K trägt +{qK} nC; L und M sind neutral. Die Schalter S₁ (K–L) und S₂ (L–M) in den dünnen Drähten sind offen. Vorgang 1: S₁ wird geschlossen und wieder geöffnet. Vorgang 2: S₂ wird geschlossen und wieder geöffnet.")),
        },
        { // k2 zıt yüklü K ve L; sonra K–M
          vars: { qK: { values: [30, 40, 50] }, qL: { values: [-10, -12, -20] }, rK: { values: [10, 15, 20] }, rL: { values: [5, 10, 30] }, rM: { values: [5, 10, 20] },
            p1: "(qK + qL) * rK / (rK + rL)", p2: "(qK + qL) * rK / (rK + rL) * rK / (rK + rM)", dq: "abs(p1 - p2)", ne: e9("p1 - p2"), k1: 0 },
          where: [isInt("10 * p1"), isInt("10 * p2"), isInt("625 * (p1 - p2)")],
          figure: (v, f) => apFig(f, v, 2),
          text: X((w) => w("Bir gösteri düzeneğinde yalıtkan ayaklı uzak kürelerden K'nin yarıçapı {rK} cm, yükü +{qK} nC; L'nin yarıçapı {rL} cm, yükü {qL} nC; M'nin yarıçapı {rM} cm'dir ve nötrdür. K, S₁ ile L'ye, S₂ ile M'ye bağlanabiliyor. 1. işlem: S₁ kapatılıp açılıyor. 2. işlem: S₂ kapatılıp açılıyor.",
            "In a demonstration set-up, among the distant spheres on insulating stands K has radius {rK} cm and charge +{qK} nC, L has radius {rL} cm and charge {qL} nC, and M has radius {rM} cm and is neutral. K can be connected to L through S₁ and to M through S₂. Operation 1: S₁ is closed and opened. Operation 2: S₂ is closed and opened.",
            "In einem Demonstrationsaufbau hat von den entfernten Kugeln auf isolierenden Ständern K den Radius {rK} cm und die Ladung +{qK} nC, L den Radius {rL} cm und die Ladung {qL} nC, M den Radius {rM} cm und ist neutral. K kann über S₁ mit L und über S₂ mit M verbunden werden. Vorgang 1: S₁ wird geschlossen und geöffnet. Vorgang 2: S₂ wird geschlossen und geöffnet.")),
        },
        { // k3 üç küre birlikte, sonra K–N
          vars: { qK: { values: [30, 40, 60, 90] }, rK: { values: [5, 10, 15] }, rL: { values: [5, 10, 20] }, rM: { values: [10, 15, 30] }, rN: { values: [5, 10, 20] },
            k1: "qK * rK / (rK + rL + rM)", p1: "qK * rM / (rK + rL + rM)", p2: "qK * rK / (rK + rL + rM) * rK / (rK + rN)", dq: "abs(k1 - p2)", ne: e9("k1 - p2") },
          where: ["rL != rM", isInt("10 * k1"), isInt("10 * p1"), isInt("10 * p2"), isInt("625 * (k1 - p2)")],
          figure: (v, f) => apFig(f, v, 3),
          text: X((w) => w("Yalıtkan ayaklı uzak dört metal küreden K +{qK} nC yüklü, L, M ve N nötrdür; yarıçaplar r<sub>K</sub> = {rK} cm, r<sub>L</sub> = {rL} cm, r<sub>M</sub> = {rM} cm, r<sub>N</sub> = {rN} cm'dir. S₁ K ile L'yi, S₂ L ile M'yi, S₃ K ile N'yi bağlar. 1. işlem: S₁ ve S₂ birlikte kapatılıp ikisi birlikte açılıyor. 2. işlem: S₃ kapatılıp açılıyor.",
            "Of four distant metal spheres on insulating stands, K carries +{qK} nC and L, M, N are neutral; the radii are r<sub>K</sub> = {rK} cm, r<sub>L</sub> = {rL} cm, r<sub>M</sub> = {rM} cm, r<sub>N</sub> = {rN} cm. S₁ connects K and L, S₂ connects L and M, S₃ connects K and N. Operation 1: S₁ and S₂ are closed together and opened together. Operation 2: S₃ is closed and opened.",
            "Von vier entfernten Metallkugeln auf isolierenden Ständern trägt K +{qK} nC, L, M und N sind neutral; die Radien sind r<sub>K</sub> = {rK} cm, r<sub>L</sub> = {rL} cm, r<sub>M</sub> = {rM} cm, r<sub>N</sub> = {rN} cm. S₁ verbindet K und L, S₂ verbindet L und M, S₃ verbindet K und N. Vorgang 1: S₁ und S₂ werden zusammen geschlossen und zusammen geöffnet. Vorgang 2: S₃ wird geschlossen und geöffnet.")),
        },
        { // k4 K(−) ile L(+), sonra L ile yüklü M
          vars: { qK: { values: [-10, -20, -30] }, qL: { values: [40, 50, 60] }, qM: { values: [-12, -8, 6] }, rK: { values: [5, 10, 15] }, rL: { values: [10, 15, 20] }, rM: { values: [5, 10, 30] },
            p1: "(qK + qL) * rL / (rK + rL)", p2: "((qK + qL) * rL / (rK + rL) + qM) * rL / (rL + rM)", dq: "abs(p1 - p2)", ne: e9("p1 - p2"), k1: 0 },
          where: [isInt("10 * p1"), isInt("10 * p2"), isInt("625 * (p1 - p2)"), "abs(p2) > 0.05"],
          figure: (v, f) => apFig(f, v, 4),
          text: X((w) => w("Laboratuvarda yalıtkan ayaklı uzak üç küreden K'nin yarıçapı {rK} cm, yükü {qK} nC; L'nin yarıçapı {rL} cm, yükü +{qL} nC; M'nin yarıçapı {rM} cm, yükü {if:qM > 0|+|}{qM} nC'dir. S₁ L ile K'yi, S₂ L ile M'yi bağlar. 1. işlem: S₁ kapatılıp açılıyor. 2. işlem: S₂ kapatılıp açılıyor.",
            "In a laboratory, of three distant spheres on insulating stands K has radius {rK} cm and charge {qK} nC, L has radius {rL} cm and charge +{qL} nC, M has radius {rM} cm and charge {if:qM > 0|+|}{qM} nC. S₁ connects L and K, S₂ connects L and M. Operation 1: S₁ is closed and opened. Operation 2: S₂ is closed and opened.",
            "Im Labor hat von drei entfernten Kugeln auf isolierenden Ständern K den Radius {rK} cm und die Ladung {qK} nC, L den Radius {rL} cm und die Ladung +{qL} nC, M den Radius {rM} cm und die Ladung {if:qM > 0|+|}{qM} nC. S₁ verbindet L und K, S₂ verbindet L und M. Vorgang 1: S₁ wird geschlossen und geöffnet. Vorgang 2: S₂ wird geschlossen und geöffnet.")),
        },
        { // k5 S₁ kapalı kalırken S₂ de kapatılır
          vars: { qK: { values: [24, 30, 36, 40, 48, 60] }, rK: { values: [10, 15, 20] }, rL: { values: [5, 10] }, rM: { values: [15, 20, 30] },
            p1: "qK * rL / (rK + rL)", p2: "qK * rM / (rK + rL + rM)", dq: "abs(p2)", ne: e9("p2"), k1: 0 },
          where: [isInt("10 * p1"), isInt("10 * p2"), isInt("625 * p2")],
          figure: (v, f) => apFig(f, v, 5),
          text: X((w) => w("Yalıtkan ayaklı uzak K, L, M kürelerinin yarıçapları {rK} cm, {rL} cm ve {rM} cm; K'nin yükü +{qK} nC, L ve M nötrdür. S₁ K ile L'yi, S₂ L ile M'yi bağlar. 1. işlem: S₁ kapatılıyor ve denge kuruluyor. 2. işlem: S₁ kapalı tutulurken S₂ de kapatılıyor; denge kurulunca iki anahtar birlikte açılıyor.",
            "The distant spheres K, L, M on insulating stands have radii {rK} cm, {rL} cm and {rM} cm; K carries +{qK} nC, L and M are neutral. S₁ connects K and L, S₂ connects L and M. Operation 1: S₁ is closed and equilibrium is reached. Operation 2: with S₁ kept closed, S₂ is also closed; after equilibrium both switches are opened together.",
            "Die entfernten Kugeln K, L, M auf isolierenden Ständern haben die Radien {rK} cm, {rL} cm und {rM} cm; K trägt +{qK} nC, L und M sind neutral. S₁ verbindet K und L, S₂ verbindet L und M. Vorgang 1: S₁ wird geschlossen, und das Gleichgewicht stellt sich ein. Vorgang 2: Bei geschlossenem S₁ wird auch S₂ geschlossen; nach dem Gleichgewicht werden beide Schalter zusammen geöffnet.")),
        },
      ],
    });
  }
})();
