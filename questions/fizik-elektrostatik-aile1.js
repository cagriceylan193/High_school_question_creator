// FİZİK · Elektrostatik (10. sınıf) — SORU AİLELERİ, 1. deneme (K6).
// Bir aile = aynı düzenek, üç zorluk: kolay (doğrudan), orta (ters soru), zor (iki adım / durum değişimi).
// Üç kalıp aynı `aile` alanını taşır; motor (v2) aynı aileden iki kalıbı aynı teste koymaz.
//   Aile "dokunma-yuk-paylasimi" (iletken küreler, sayısal):
//     fiz10-kure-dokunma-yuk-paylasimi (kolay), fiz10-kure-dokunma-ters-baslangic-yuk (orta),
//     fiz10-kure-dokunma-uc-kure-ardisik (zor)
//   Aile "etkiyle-elektriklenme-elektroskop" (elektroskop, yargı):
//     fiz10-elektroskop-cubuk-yaklastirma-yargi (kolay), fiz10-elektroskop-etki-baslangic-yuk-yargi (orta),
//     fiz10-elektroskop-iki-adim-yargi (zor)
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız benzetimle (yük paylaşımı / elektroskop durum makinesi) yeniden hesaplar.
// Modeller: özdeş iletken kürelerde dokunma → toplam yük eşit paylaşılır; elektroskopta yaprak açıklığı
// ∝ |yaprak yükü| = |Q + s·c| (Q: elektroskop yükü, s: çubuk işareti, c: etkinin büyüklüğü).

(function () {
  "use strict";
  const tr3 = (a) => a, en3 = (a, b) => b, de3 = (a, b, c) => c;
  // X(w => ...): w(tr, en, de) ile üç dilli metin (ya da dizi) üretir
  const X = (fn) => ({ tr: fn(tr3, "tr"), en: fn(en3, "en"), de: fn(de3, "de") });
  const add = (t) => QB.add({ subject: "fizik", topic: "elektrostatik", grade: 10, ...t });
  const F = (f, tr, en, de) => f.t({ tr, en, de });

  // ======================= AİLE 1: dokunma ile yük paylaşımı (iletken küreler) =======================
  const AILE1 = "dokunma-yuk-paylasimi";
  const R = 28, Y = 55;
  // Yalıtkan ayaklı iletken küreler: [{x, q ("+"/"−"/""/"?"), lab (alt yazı), et (ad)}], o: {tel, dokun, zemin (kürenin dizini)}
  function kureFig(f, items, o = {}) {
    const s = f.svg(340, o.birlikte ? 176 : 140);
    items.forEach((k) => s.add(f.yukluKure(k.x, Y, R, k.q, { et: k.et, ayak: 22 }), f.text(k.x, 128, k.lab)));
    if (o.birlikte) s.add(f.dimH(items[0].x - R, items[items.length - 1].x + R, 160, F(f, "aynı anda", "at the same time", "gleichzeitig")));
    if (o.tel) s.add(f.line(items[0].x + R, Y, items[1].x - R, Y), f.text((items[0].x + items[1].x) / 2, Y - 8, F(f, "tel", "wire", "Draht"), { cls: "mut" }));
    if (o.zemin !== undefined) {
      const k = items[o.zemin], gx = k.x + R + 22;
      s.add(f.polyline([[k.x + R, Y], [gx, Y], [gx, 100]]), f.ground(gx - 14, gx + 14, 100));
    }
    return s;
  }
  const q$ = (f, x, sg = "+") => sg + f.$(x) + " μC";
  const nötr = (f) => F(f, "nötr", "neutral", "neutral");

  // ---------- 1) KOLAY: son yük ----------
  add({
    id: "fiz10-kure-dokunma-yuk-paylasimi", aile: AILE1, level: 1,
    unit: "μC",
    scenarios: [
      { // k1 iki yüklü küre
        vars: { q1: { values: [4, 6, 8, 10, 12, 14, 16, 18] }, q2: { values: [4, 6, 8, 10, 12, 14, 16, 18] } },
        where: "q1 != q2",
        answer: "(q1 + q2) / 2",
        distractors: ["q1 + q2", "q1", "q2", "abs(q1 - q2) / 2", "q1 * q2 / (q1 + q2)"],
        figure: (v, f) => kureFig(f, [{ x: 90, q: "+", et: "K", lab: q$(f, "q1") }, { x: 250, q: "+", et: "L", lab: q$(f, "q2") }]),
        text: X((w) => w("Yalıtkan ayaklar üzerindeki özdeş iletken K ve L kürelerinin yükleri sırasıyla +{q1} μC ve +{q2} μC'tur. Küreler birbirine dokundurulup yeniden ayrılıyor. Buna göre K küresinin son yükü kaç μC'tur?",
          "The identical conducting spheres K and L on insulating stands carry +{q1} μC and +{q2} μC respectively. They are touched together and then separated again. What is the final charge of sphere K, in μC?",
          "Die gleichen leitenden Kugeln K und L auf isolierenden Ständern tragen +{q1} μC bzw. +{q2} μC. Sie werden in Kontakt gebracht und wieder getrennt. Wie groß ist die Endladung der Kugel K in μC?")),
        steps: X((w) => [
          w("Özdeş iletken küreler dokununca toplam yük korunur ve yük eşit paylaşılır.", "When identical conducting spheres touch, the total charge is conserved and shared equally.", "Beim Berühren gleicher leitender Kugeln bleibt die Gesamtladung erhalten und wird gleichmäßig verteilt."),
          w("Toplam yük = {q1} + {q2} = {=q1+q2} μC.", "Total charge = {q1} + {q2} = {=q1+q2} μC.", "Gesamtladung = {q1} + {q2} = {=q1+q2} μC."),
          w("K'nin son yükü = {=q1+q2} / 2 = {=(q1+q2)/2} μC.", "Final charge of K = {=q1+q2} / 2 = {=(q1+q2)/2} μC.", "Endladung von K = {=q1+q2} / 2 = {=(q1+q2)/2} μC."),
        ]),
      },
      { // k2 yüklü + nötr
        vars: { q: { values: [4, 6, 8, 10, 12, 14, 16, 18, 20, 24] } },
        answer: "q / 2",
        distractors: ["q", "q / 4", "q / 3", "2 * q"],
        figure: (v, f) => kureFig(f, [{ x: 90, q: "+", et: "K", lab: q$(f, "q") }, { x: 250, q: "", et: "L", lab: nötr(f) }]),
        text: X((w) => w("Yalıtkan bir ayak üzerindeki K küresinin yükü +{q} μC'tur. K küresi, yüksüz ve özdeş L küresine dokundurulup ayrılıyor. Buna göre L küresinin son yükü kaç μC olur?",
          "Sphere K on an insulating stand carries +{q} μC. It is touched to an uncharged identical sphere L and then separated. What is the final charge of L, in μC?",
          "Die Kugel K auf einem isolierenden Ständer trägt +{q} μC. Sie berührt die ungeladene gleiche Kugel L und wird wieder getrennt. Wie groß ist die Endladung von L in μC?")),
        steps: X((w) => [
          w("Yüksüz özdeş küreyle dokunma: toplam yük {q} μC iki küreye eşit paylaşılır.", "Touching an uncharged identical sphere: the total charge of {q} μC is shared equally.", "Berührung mit einer ungeladenen gleichen Kugel: die Gesamtladung {q} μC wird gleichmäßig verteilt."),
          w("L'nin son yükü = {q} / 2 = {=q/2} μC.", "Final charge of L = {q} / 2 = {=q/2} μC.", "Endladung von L = {q} / 2 = {=q/2} μC."),
        ]),
      },
      { // k3 zıt işaretli
        vars: { q1: { values: [6, 8, 10, 12, 14, 16, 18, 20] }, q2: { values: [2, 4, 6, 8, 10, 12, 14] } },
        where: "q1 != q2",
        answer: "(q1 - q2) / 2",
        distractors: ["(q1 + q2) / 2", "(q2 - q1) / 2", "q1 - q2", "q1 / 2"],
        figure: (v, f) => kureFig(f, [{ x: 90, q: "+", et: "K", lab: q$(f, "q1") }, { x: 250, q: "−", et: "L", lab: q$(f, "q2", "−") }]),
        text: X((w) => w("Biri pozitif, diğeri negatif yüklü özdeş iletken K (+{q1} μC) ve L (−{q2} μC) küreleri yalıtkan ayaklar üzerinde duruyor. Küreler temas ettirilip tekrar uzaklaştırılıyor. K küresinde kalan yük kaç μC'tur? (İşareti de yazın.)",
          "Two identical conducting spheres stand on insulating stands, one positive (K, +{q1} μC) and one negative (L, −{q2} μC). They are brought into contact and moved apart again. What charge is left on K, in μC? (Give the sign too.)",
          "Zwei gleiche leitende Kugeln stehen auf isolierenden Ständern, eine positiv (K, +{q1} μC) und eine negativ (L, −{q2} μC). Sie werden in Kontakt gebracht und wieder auseinandergenommen. Welche Ladung bleibt auf K, in μC? (Mit Vorzeichen.)")),
        steps: X((w) => [
          w("Zıt işaretli yükler toplanırken işaret hesaba katılır: toplam = +{q1} + (−{q2}) = {=q1-q2} μC.", "Opposite charges add with their signs: total = +{q1} + (−{q2}) = {=q1-q2} μC.", "Entgegengesetzte Ladungen werden mit Vorzeichen addiert: Summe = +{q1} + (−{q2}) = {=q1-q2} μC."),
          w("Özdeş küreler yükü eşit paylaşır: K'nin son yükü = {=q1-q2} / 2 = {=(q1-q2)/2} μC.", "Identical spheres share equally: final charge of K = {=q1-q2} / 2 = {=(q1-q2)/2} μC.", "Gleiche Kugeln teilen gleichmäßig: Endladung von K = {=q1-q2} / 2 = {=(q1-q2)/2} μC."),
        ]),
      },
      { // k4 telle bağlama: aktarılan yük
        vars: { q1: { values: [10, 12, 14, 16, 18, 20, 24] }, q2: { values: [2, 4, 6, 8] } },
        answer: "(q1 - q2) / 2",
        distractors: ["q1 - q2", "(q1 + q2) / 2", "q1 / 2", "q2 / 2"],
        figure: (v, f) => kureFig(f, [{ x: 90, q: "+", et: "K", lab: q$(f, "q1") }, { x: 250, q: "+", et: "L", lab: q$(f, "q2") }], { tel: true }),
        text: X((w) => w("Yalıtkan ayaklar üzerindeki özdeş iletken K ve L kürelerinin yükleri +{q1} μC ve +{q2} μC'tur. Küreler ince bir iletken telle birleştiriliyor, yük akışı bitince tel kaldırılıyor. Buna göre K küresinin yükü kaç μC azalmıştır?",
          "The identical conducting spheres K and L on insulating stands carry +{q1} μC and +{q2} μC. They are joined by a thin conducting wire, and the wire is removed once the charge flow has stopped. By how many μC has the charge of K decreased?",
          "Die gleichen leitenden Kugeln K und L auf isolierenden Ständern tragen +{q1} μC und +{q2} μC. Sie werden mit einem dünnen leitenden Draht verbunden; nach dem Ladungsausgleich wird der Draht entfernt. Um wie viele μC hat die Ladung von K abgenommen?")),
        steps: X((w) => [
          w("Tel bağlıyken yük, iki küre eşit yüklenene kadar akar: her birinin yükü ({q1} + {q2}) / 2 = {=(q1+q2)/2} μC olur.", "With the wire connected, charge flows until the spheres are equally charged: each ends with ({q1} + {q2}) / 2 = {=(q1+q2)/2} μC.", "Bei verbundenem Draht fließt Ladung, bis beide Kugeln gleich geladen sind: jede hat ({q1} + {q2}) / 2 = {=(q1+q2)/2} μC."),
          w("K'nin yükündeki azalma = {q1} − {=(q1+q2)/2} = {=(q1-q2)/2} μC.", "Decrease of K's charge = {q1} − {=(q1+q2)/2} = {=(q1-q2)/2} μC.", "Abnahme der Ladung von K = {q1} − {=(q1+q2)/2} = {=(q1-q2)/2} μC."),
        ]),
      },
      { // k5 elektron sayısı
        vars: { q: { values: [4, 8, 12, 16, 20, 24, 32] } },
        answer: "q * 3.125",
        unit: { tr: "trilyon elektron (10¹² tane)", en: "trillion electrons (10¹²)", de: "Billionen Elektronen (10¹²)" },
        distractors: ["q * 6.25", "q * 1.5625", "q * 0.8", "q * 12.5"],
        figure: (v, f) => { const s = kureFig(f, [{ x: 144, q: "−", et: "K", lab: q$(f, "q", "−") }, { x: 200, q: "", et: "L", lab: nötr(f) }]); return s; },
        text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinden K'nin yükü −{q} μC, L yüksüzdür. Küreler birbirine dokundurulup ayrılıyor. Elektronun yükünün büyüklüğü 1,6·10⁻¹⁹ C alınırsa K'dan L'ye kaç trilyon (10¹²) elektron geçmiştir?",
          "Of the identical conducting spheres K and L on insulating stands, K carries −{q} μC and L is uncharged. They are touched together and separated. Taking the electron charge as 1.6·10⁻¹⁹ C, how many trillion (10¹²) electrons moved from K to L?",
          "Von den gleichen leitenden Kugeln K und L auf isolierenden Ständern trägt K −{q} μC, L ist ungeladen. Sie werden in Kontakt gebracht und getrennt. Mit der Elektronenladung 1,6·10⁻¹⁹ C: Wie viele Billionen (10¹²) Elektronen sind von K nach L übergegangen?")),
        steps: X((w) => [
          w("Dokunmadan sonra yük eşit paylaşılır: K'dan L'ye geçen yük {q} / 2 = {=q/2} μC (negatif yük = elektron).", "After touching the charge is shared equally: the charge moving from K to L is {q} / 2 = {=q/2} μC (negative charge = electrons).", "Nach der Berührung wird die Ladung gleich verteilt: von K nach L fließen {q} / 2 = {=q/2} μC (negative Ladung = Elektronen)."),
          w("Elektron sayısı n = Q / e = {=q/2} · 10⁻⁶ / (1,6 · 10⁻¹⁹) = {=q*3.125} · 10¹² tane.", "Number of electrons n = Q / e = {=q/2} · 10⁻⁶ / (1.6 · 10⁻¹⁹) = {=q*3.125} · 10¹².", "Elektronenzahl n = Q / e = {=q/2} · 10⁻⁶ / (1,6 · 10⁻¹⁹) = {=q*3.125} · 10¹²."),
        ]),
      },
    ],
  });

  // ---------- 2) ORTA: ters soru (son durumdan ilk yük) ----------
  add({
    id: "fiz10-kure-dokunma-ters-baslangic-yuk", aile: AILE1, level: 2,
    unit: "μC",
    scenarios: [
      { // k1
        vars: { q2: { values: [2, 4, 6, 8] }, qf: { values: [3, 4, 5, 6, 7, 8, 10] } },
        where: ["2 * qf > q2", "qf != q2"],
        answer: "2 * qf - q2",
        distractors: ["qf", "2 * qf", "qf + q2", "2 * qf + q2", "abs(qf - q2)"],
        figure: (v, f) => kureFig(f, [{ x: 90, q: "?", et: "K", lab: "?" }, { x: 250, q: "+", et: "L", lab: q$(f, "q2") }]),
        text: X((w) => w("Yalıtkan ayaklar üzerindeki özdeş iletken K ve L kürelerinden L'nin yükü +{q2} μC'tur, K'nin yükü bilinmiyor. Küreler birbirine dokundurulup ayrıldığında her ikisinin de yükü +{qf} μC oluyor. Buna göre K küresinin ilk yükü kaç μC'tur?",
          "Of the identical conducting spheres K and L on insulating stands, L carries +{q2} μC and the charge of K is unknown. When the spheres are touched and separated, each ends up with +{qf} μC. What was the initial charge of K, in μC?",
          "Von den gleichen leitenden Kugeln K und L auf isolierenden Ständern trägt L +{q2} μC, die Ladung von K ist unbekannt. Nach Berührung und Trennung tragen beide +{qf} μC. Wie groß war die Anfangsladung von K in μC?")),
        steps: X((w) => [
          w("Toplam yük korunur: q<sub>K</sub> + {q2} = 2 · {qf}.", "Total charge is conserved: q<sub>K</sub> + {q2} = 2 · {qf}.", "Die Gesamtladung bleibt erhalten: q<sub>K</sub> + {q2} = 2 · {qf}."),
          w("q<sub>K</sub> = {=2*qf} − {q2} = {=2*qf-q2} μC.", "q<sub>K</sub> = {=2*qf} − {q2} = {=2*qf-q2} μC.", "q<sub>K</sub> = {=2*qf} − {q2} = {=2*qf-q2} μC."),
        ]),
      },
      { // k2 L yüksüz
        vars: { qf: { values: [2, 3, 4, 5, 6, 7, 8, 9] } },
        answer: "2 * qf",
        distractors: ["qf", "qf / 2", "4 * qf", "3 * qf"],
        figure: (v, f) => kureFig(f, [{ x: 90, q: "?", et: "K", lab: "?" }, { x: 250, q: "", et: "L", lab: nötr(f) }]),
        text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinden L yüksüzdür, K küresi ise yüklüdür. K ile L dokundurulup ayrıldığında L küresinin yükü +{qf} μC olarak ölçülüyor. Buna göre K küresinin ilk yükü kaç μC'tur?",
          "Of the identical conducting spheres K and L on insulating stands, L is uncharged and K is charged. After K and L are touched and separated, the charge of L is measured as +{qf} μC. What was the initial charge of K, in μC?",
          "Von den gleichen leitenden Kugeln K und L auf isolierenden Ständern ist L ungeladen und K geladen. Nach Berührung und Trennung misst man an L +{qf} μC. Wie groß war die Anfangsladung von K in μC?")),
        steps: X((w) => [
          w("Yüksüz L ile dokunma: yük iki küre arasında eşit paylaşılır, yani K'nin ilk yükü L'nin son yükünün 2 katıdır.", "Touching uncharged L: the charge is shared equally, so K's initial charge is twice the final charge of L.", "Berührung mit ungeladener L: die Ladung wird gleichmäßig verteilt, also war K's Anfangsladung doppelt so groß wie die Endladung von L."),
          w("q<sub>K</sub> = 2 · {qf} = {=2*qf} μC.", "q<sub>K</sub> = 2 · {qf} = {=2*qf} μC.", "q<sub>K</sub> = 2 · {qf} = {=2*qf} μC."),
        ]),
      },
      { // k3 zıt işaretli L
        vars: { q2: { values: [2, 4, 6, 8, 10] }, qf: { values: [1, 2, 3, 4, 5, 6] } },
        answer: "2 * qf + q2",
        distractors: ["abs(2 * qf - q2)", "2 * qf", "qf + q2", "abs(qf - q2)"],
        figure: (v, f) => kureFig(f, [{ x: 90, q: "?", et: "K", lab: "?" }, { x: 250, q: "−", et: "L", lab: q$(f, "q2", "−") }]),
        text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinden L'nin yükü −{q2} μC'tur. K ile L dokundurulup ayrıldığında K küresinin yükü +{qf} μC oluyor. Buna göre K küresinin ilk yükü kaç μC'tur?",
          "Of the identical conducting spheres K and L on insulating stands, L carries −{q2} μC. After K and L are touched and separated, the charge of K is +{qf} μC. What was the initial charge of K, in μC?",
          "Von den gleichen leitenden Kugeln K und L auf isolierenden Ständern trägt L −{q2} μC. Nach Berührung und Trennung hat K +{qf} μC. Wie groß war die Anfangsladung von K in μC?")),
        steps: X((w) => [
          w("Toplam yük işaretiyle korunur: q<sub>K</sub> + (−{q2}) = 2 · (+{qf}).", "The total charge is conserved with its sign: q<sub>K</sub> + (−{q2}) = 2 · (+{qf}).", "Die Gesamtladung bleibt mit Vorzeichen erhalten: q<sub>K</sub> + (−{q2}) = 2 · (+{qf})."),
          w("q<sub>K</sub> = {=2*qf} + {q2} = {=2*qf+q2} μC.", "q<sub>K</sub> = {=2*qf} + {q2} = {=2*qf+q2} μC.", "q<sub>K</sub> = {=2*qf} + {q2} = {=2*qf+q2} μC."),
        ]),
      },
      { // k4 yük azalması verilmiş
        vars: { d: { values: [2, 3, 4, 5, 6, 8] }, q2: { values: [2, 4, 6, 8] } },
        answer: "2 * d + q2",
        distractors: ["d + q2", "2 * d", "abs(2 * d - q2)", "d"],
        figure: (v, f) => kureFig(f, [{ x: 90, q: "?", et: "K", lab: "?" }, { x: 250, q: "+", et: "L", lab: q$(f, "q2") }], { tel: true }),
        text: X((w) => w("Yalıtkan ayaklar üzerindeki özdeş iletken K ve L kürelerinden L'nin yükü +{q2} μC'tur. Küreler iletken telle birleştirilince K küresinin yükü {d} μC azalıyor. Buna göre K küresinin ilk yükü kaç μC'tur?",
          "Of the identical conducting spheres K and L on insulating stands, L carries +{q2} μC. When the spheres are joined by a conducting wire, the charge of K decreases by {d} μC. What was the initial charge of K, in μC?",
          "Von den gleichen leitenden Kugeln K und L auf isolierenden Ständern trägt L +{q2} μC. Werden die Kugeln mit einem leitenden Draht verbunden, nimmt die Ladung von K um {d} μC ab. Wie groß war die Anfangsladung von K in μC?")),
        steps: X((w) => [
          w("Son yük ortaktır: q<sub>son</sub> = (q<sub>K</sub> + {q2}) / 2 ve K'nin kaybı q<sub>K</sub> − q<sub>son</sub> = {d}.", "The final charge is common: q<sub>f</sub> = (q<sub>K</sub> + {q2}) / 2 and the loss of K is q<sub>K</sub> − q<sub>f</sub> = {d}.", "Die Endladung ist gleich: q<sub>E</sub> = (q<sub>K</sub> + {q2}) / 2 und der Verlust von K ist q<sub>K</sub> − q<sub>E</sub> = {d}."),
          w("(q<sub>K</sub> − {q2}) / 2 = {d} → q<sub>K</sub> = 2 · {d} + {q2} = {=2*d+q2} μC.", "(q<sub>K</sub> − {q2}) / 2 = {d} → q<sub>K</sub> = 2 · {d} + {q2} = {=2*d+q2} μC.", "(q<sub>K</sub> − {q2}) / 2 = {d} → q<sub>K</sub> = 2 · {d} + {q2} = {=2*d+q2} μC."),
        ]),
      },
      { // k5 elektron sayısı verilmiş
        vars: { n: { values: [25, 50, 75, 100, 125, 150] } },
        answer: "0.32 * n",
        distractors: ["0.16 * n", "0.64 * n", "1.6 * n", "3.2 * n"],
        figure: (v, f) => kureFig(f, [{ x: 144, q: "−", et: "K", lab: "?" }, { x: 200, q: "", et: "L", lab: nötr(f) }]),
        text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinden K negatif yüklüdür, L yüksüzdür. Küreler dokundurulup ayrılırken K'dan L'ye {n}·10¹² tane elektron geçiyor. Elektronun yükünün büyüklüğü 1,6·10⁻¹⁹ C alınırsa K küresinin ilk yükünün büyüklüğü kaç μC'tur?",
          "Of the identical conducting spheres K and L on insulating stands, K is negatively charged and L is uncharged. While they are touched and separated, {n}·10¹² electrons move from K to L. Taking the electron charge as 1.6·10⁻¹⁹ C, what was the magnitude of K's initial charge, in μC?",
          "Von den gleichen leitenden Kugeln K und L auf isolierenden Ständern ist K negativ geladen, L ungeladen. Beim Berühren und Trennen gehen {n}·10¹² Elektronen von K nach L über. Mit der Elektronenladung 1,6·10⁻¹⁹ C: Wie groß war der Betrag der Anfangsladung von K in μC?")),
        steps: X((w) => [
          w("Geçen yük: Q = n · e = {n}·10¹² · 1,6·10⁻¹⁹ = {=n*0.16} μC.", "Charge moved: Q = n · e = {n}·10¹² · 1.6·10⁻¹⁹ = {=n*0.16} μC.", "Übergegangene Ladung: Q = n · e = {n}·10¹² · 1,6·10⁻¹⁹ = {=n*0.16} μC."),
          w("Yüksüz özdeş küreye dokunmada yarısı geçer: K'nin ilk yükü = 2 · {=n*0.16} = {=n*0.32} μC.", "Touching an uncharged identical sphere, half the charge moves: K's initial charge = 2 · {=n*0.16} = {=n*0.32} μC.", "Bei Berührung einer ungeladenen gleichen Kugel geht die Hälfte über: Anfangsladung von K = 2 · {=n*0.16} = {=n*0.32} μC."),
        ]),
      },
    ],
  });

  // ---------- 3) ZOR: üç küre, ardışık dokunma / topraklama ----------
  const k3 = (f, xs, qs, labs, o) => kureFig(f, xs.map((x, i) => ({ x, q: qs[i], et: "KLM"[i], lab: labs[i] })), o);
  add({
    id: "fiz10-kure-dokunma-uc-kure-ardisik", aile: AILE1, level: 3,
    unit: "μC",
    scenarios: [
      { // k1 K–L, sonra L–M
        vars: { q1: { values: [4, 8, 12, 16, 20, 24] }, q2: { values: [4, 8, 12, 16, 20, 24] } },
        where: "q1 != q2",
        answer: "(q1 + q2) / 4",
        distractors: ["(q1 + q2) / 3", "(q1 + q2) / 2", "(q1 + q2) / 8", "q2 / 4"],
        figure: (v, f) => k3(f, [60, 170, 280], ["+", "+", ""], [q$(f, "q1"), q$(f, "q2"), nötr(f)]),
        text: X((w) => w("Yalıtkan ayaklar üzerindeki özdeş iletken K, L ve M kürelerinin yükleri sırasıyla +{q1} μC, +{q2} μC ve 0'dır. Önce K ile L dokundurulup ayrılıyor, ardından L ile M dokundurulup ayrılıyor. Buna göre M küresinin son yükü kaç μC'tur?",
          "The identical conducting spheres K, L and M on insulating stands carry +{q1} μC, +{q2} μC and 0 respectively. First K and L are touched and separated, then L and M are touched and separated. What is the final charge of M, in μC?",
          "Die gleichen leitenden Kugeln K, L und M auf isolierenden Ständern tragen +{q1} μC, +{q2} μC bzw. 0. Zuerst werden K und L berührt und getrennt, dann L und M. Wie groß ist die Endladung von M in μC?")),
        steps: X((w) => [
          w("K ile L: her biri ({q1} + {q2}) / 2 = {=(q1+q2)/2} μC olur.", "K and L: each gets ({q1} + {q2}) / 2 = {=(q1+q2)/2} μC.", "K und L: jede hat ({q1} + {q2}) / 2 = {=(q1+q2)/2} μC."),
          w("L ile M (M yüksüz): L'nin yükü M ile paylaşılır: {=(q1+q2)/2} / 2 = {=(q1+q2)/4} μC.", "L and M (M uncharged): L's charge is shared with M: {=(q1+q2)/2} / 2 = {=(q1+q2)/4} μC.", "L und M (M ungeladen): L's Ladung wird mit M geteilt: {=(q1+q2)/2} / 2 = {=(q1+q2)/4} μC."),
          w("M'nin son yükü {=(q1+q2)/4} μC'tur (üç küre eşit paylaşmaz; K'nin yükü ikinci adıma girmez).", "The final charge of M is {=(q1+q2)/4} μC (the three spheres do not share equally; K's charge does not take part in step two).", "Die Endladung von M beträgt {=(q1+q2)/4} μC (die drei Kugeln teilen nicht gleich; K nimmt am zweiten Schritt nicht teil)."),
        ]),
      },
      { // k2 üçü birden
        vars: { q1: { values: [6, 9, 12, 15, 18] }, q2: { values: [3, 6, 9] }, q3: { values: [3, 6, 9, 12] } },
        where: "q1 - q2 + q3 != 0",
        answer: "(q1 - q2 + q3) / 3",
        distractors: ["((q1 - q2) / 2 + q3) / 2", "(q1 - q2 + q3) / 2", "(q1 + q2 + q3) / 3", "(q1 - q2 + q3) / 4"],
        figure: (v, f) => k3(f, [114, 170, 226], ["+", "−", "+"], [q$(f, "q1"), q$(f, "q2", "−"), q$(f, "q3")], { birlikte: true }),
        text: X((w) => w("Yalıtkan ayaklı özdeş iletken K, L ve M kürelerinin yükleri sırasıyla +{q1} μC, −{q2} μC ve +{q3} μC'tur. Üç küre aynı anda birbirine dokundurulup ayrılıyor. Buna göre L küresinin son yükü kaç μC'tur? (İşareti de belirtin.)",
          "The identical conducting spheres K, L and M on insulating stands carry +{q1} μC, −{q2} μC and +{q3} μC. All three are touched together at the same time and then separated. What is the final charge of L, in μC? (Include the sign.)",
          "Die gleichen leitenden Kugeln K, L und M auf isolierenden Ständern tragen +{q1} μC, −{q2} μC bzw. +{q3} μC. Alle drei werden gleichzeitig in Kontakt gebracht und getrennt. Wie groß ist die Endladung von L in μC? (Mit Vorzeichen.)")),
        steps: X((w) => [
          w("Toplam yük (işaretli) = {q1} − {q2} + {q3} = {=q1-q2+q3} μC.", "Total charge (signed) = {q1} − {q2} + {q3} = {=q1-q2+q3} μC.", "Gesamtladung (mit Vorzeichen) = {q1} − {q2} + {q3} = {=q1-q2+q3} μC."),
          w("Üç özdeş küre aynı anda dokununca yük üçe eşit bölünür: {=q1-q2+q3} / 3 = {=(q1-q2+q3)/3} μC.", "Three identical spheres touching at once share the charge in three equal parts: {=q1-q2+q3} / 3 = {=(q1-q2+q3)/3} μC.", "Drei gleiche Kugeln, die gleichzeitig in Kontakt sind, teilen die Ladung in drei gleiche Teile: {=q1-q2+q3} / 3 = {=(q1-q2+q3)/3} μC."),
        ]),
      },
      { // k3 topraklama
        vars: { q1: { values: [4, 8, 12, 16, 20, 24] }, q2: { values: [4, 8, 12, 16, 20, 24] } },
        answer: "(q1 + q2) / 4",
        distractors: ["(q1 + q2) / 2", "0", "q1 / 4", "(q1 + q2) / 3"],
        figure: (v, f) => k3(f, [60, 170], ["+", "+"], [q$(f, "q1"), q$(f, "q2")], { zemin: 1 }),
        text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinin yükleri +{q1} μC ve +{q2} μC'tur. K ile L dokundurulup ayrılıyor. Sonra L küresi iletken telle toprağa bağlanıp tel kaldırılıyor ve son olarak K ile L yeniden dokundurulup ayrılıyor. Buna göre K küresinin son yükü kaç μC'tur?",
          "The identical conducting spheres K and L on insulating stands carry +{q1} μC and +{q2} μC. K and L are touched and separated. Then L is connected to the ground with a conducting wire and the wire is removed, and finally K and L are touched and separated again. What is the final charge of K, in μC?",
          "Die gleichen leitenden Kugeln K und L auf isolierenden Ständern tragen +{q1} μC und +{q2} μC. K und L werden berührt und getrennt. Dann wird L mit einem leitenden Draht geerdet und der Draht entfernt; zuletzt werden K und L erneut berührt und getrennt. Wie groß ist die Endladung von K in μC?")),
        steps: X((w) => [
          w("İlk dokunma: her biri ({q1} + {q2}) / 2 = {=(q1+q2)/2} μC.", "First contact: each has ({q1} + {q2}) / 2 = {=(q1+q2)/2} μC.", "Erster Kontakt: jede hat ({q1} + {q2}) / 2 = {=(q1+q2)/2} μC."),
          w("L topraklanınca yükü sıfırlanır (K'nin yükü {=(q1+q2)/2} μC kalır).", "Earthing L removes its charge (K keeps {=(q1+q2)/2} μC).", "Beim Erden verliert L seine Ladung (K behält {=(q1+q2)/2} μC)."),
          w("Son dokunma: K'nin yükü yüksüz L ile paylaşılır: {=(q1+q2)/2} / 2 = {=(q1+q2)/4} μC.", "Last contact: K's charge is shared with the uncharged L: {=(q1+q2)/2} / 2 = {=(q1+q2)/4} μC.", "Letzter Kontakt: K's Ladung wird mit der ungeladenen L geteilt: {=(q1+q2)/2} / 2 = {=(q1+q2)/4} μC."),
        ]),
      },
      { // k4 zıt yük, sonra L–M
        vars: { q1: { values: [8, 12, 16, 20] }, q2: { values: [4, 8] }, q3: { values: [4, 8, 12] } },
        where: "q1 - q2 + 2 * q3 != 0",
        answer: "(q1 - q2 + 2 * q3) / 4",
        distractors: ["(q1 - q2) / 2 + q3", "(q1 + q2 + 2 * q3) / 4", "(q1 - q2 + q3) / 3", "(q1 - q2 + 2 * q3) / 2"],
        figure: (v, f) => k3(f, [60, 170, 280], ["+", "−", "+"], [q$(f, "q1"), q$(f, "q2", "−"), q$(f, "q3")]),
        text: X((w) => w("Yalıtkan ayaklı özdeş iletken K, L ve M kürelerinin yükleri sırasıyla +{q1} μC, −{q2} μC ve +{q3} μC'tur. K küresi L ile temas ettirilip ayrılıyor; ardından L, M ile temas ettirilip ayrılıyor. L küresinde en son kalan yük kaç μC'tur? (İşareti de yazın.)",
          "The identical conducting spheres K, L and M on insulating stands carry +{q1} μC, −{q2} μC and +{q3} μC. K is put in contact with L and they are moved apart; then L is put in contact with M and they are moved apart. How much charge is left on L at the end, in μC? (Give the sign too.)",
          "Die gleichen leitenden Kugeln K, L und M auf isolierenden Ständern tragen +{q1} μC, −{q2} μC bzw. +{q3} μC. K wird mit L in Kontakt gebracht und beide werden getrennt; danach kommt L mit M in Kontakt und beide werden getrennt. Wie viel Ladung bleibt zuletzt auf L, in μC? (Mit Vorzeichen.)")),
        steps: X((w) => [
          w("K ile L: her biri ({q1} − {q2}) / 2 = {=(q1-q2)/2} μC olur.", "K and L: each gets ({q1} − {q2}) / 2 = {=(q1-q2)/2} μC.", "K und L: jede hat ({q1} − {q2}) / 2 = {=(q1-q2)/2} μC."),
          w("L ile M: ({=(q1-q2)/2} + {q3}) / 2 = {=(q1-q2+2*q3)/4} μC her ikisinde.", "L and M: ({=(q1-q2)/2} + {q3}) / 2 = {=(q1-q2+2*q3)/4} μC on each.", "L und M: ({=(q1-q2)/2} + {q3}) / 2 = {=(q1-q2+2*q3)/4} μC auf jeder."),
          w("L'nin son yükü {=(q1-q2+2*q3)/4} μC'tur.", "The final charge of L is {=(q1-q2+2*q3)/4} μC.", "Die Endladung von L beträgt {=(q1-q2+2*q3)/4} μC."),
        ]),
      },
      { // k5 üç dokunma
        vars: { q: { values: [16, 24, 32, 40, 48, 56] } },
        answer: "3 * q / 8",
        distractors: ["q / 3", "q / 4", "q / 2", "q / 8"],
        figure: (v, f) => k3(f, [60, 170, 280], ["+", "", ""], [q$(f, "q"), nötr(f), nötr(f)]),
        text: X((w) => w("Yalıtkan ayaklı özdeş iletken K, L ve M kürelerinden yalnız K yüklüdür (+{q} μC). Sırasıyla K ile L, ardından K ile M, en son L ile M dokundurulup her seferinde ayrılıyor. Buna göre M küresinin son yükü kaç μC'tur?",
          "Of the identical conducting spheres K, L and M on insulating stands only K is charged (+{q} μC). In order, K and L, then K and M, and finally L and M are touched and separated each time. What is the final charge of M, in μC?",
          "Von den gleichen leitenden Kugeln K, L und M auf isolierenden Ständern ist nur K geladen (+{q} μC). Der Reihe nach werden K und L, dann K und M, zuletzt L und M berührt und jeweils getrennt. Wie groß ist die Endladung von M in μC?")),
        steps: X((w) => [
          w("K–L: K = L = {=q/2} μC.", "K–L: K = L = {=q/2} μC.", "K–L: K = L = {=q/2} μC."),
          w("K–M: K = M = {=q/4} μC (L {=q/2} μC kalır).", "K–M: K = M = {=q/4} μC (L keeps {=q/2} μC).", "K–M: K = M = {=q/4} μC (L behält {=q/2} μC)."),
          w("L–M: ({=q/2} + {=q/4}) / 2 = {=3*q/8} μC; M'nin son yükü {=3*q/8} μC.", "L–M: ({=q/2} + {=q/4}) / 2 = {=3*q/8} μC; the final charge of M is {=3*q/8} μC.", "L–M: ({=q/2} + {=q/4}) / 2 = {=3*q/8} μC; die Endladung von M beträgt {=3*q/8} μC."),
        ]),
      },
    ],
  });

  // ======================= AİLE 2: etkiyle elektriklenme — elektroskop (yargı) =======================
  const AILE2 = "etkiyle-elektriklenme-elektroskop";
  const flags = (...n) => Object.fromEntries(n.map((k) => [k, { values: [0, 1] }]));
  // a == 0 → "pozitif (+)" iddiası; S (±1) gerçek işaret → iddia doğru mu (1/0)
  const sgn = (a, S) => `if(${a} == if(${S} == 1, 0, 1), 1, 0)`;
  // Yanılgı: tek yargıyı ters değerlendirmek (boş küme çıkarsa yanındaki yargıyı doğru saymak).
  const flipLures = () => [1, 2, 3].map((k) => [1, 2, 3].map((j) => {
    if (j === k) return `1 - tr${j}`;
    const o = 6 - k - j;
    return j === (k % 3) + 1 ? `if(tr${k} == 1 and tr${j} + tr${o} == 0, 1, tr${j})` : `tr${j}`;
  }));
  const L3 = (tr, en, de) => ({ tr, en, de });
  const st = (text, truth) => ({ text, truth });
  // çubuk tanımı: r == 0 → cam/pozitif; up: cümle başı büyük harf
  const rod = (r, up, l) => {
    const t = {
      tr: [["pozitif (+) yüklü bir cam çubuk", "negatif (−) yüklü bir plastik çubuk"], ["Pozitif (+) yüklü bir cam çubuk", "Negatif (−) yüklü bir plastik çubuk"]],
      en: [["a positively (+) charged glass rod", "a negatively (−) charged plastic rod"], ["A positively (+) charged glass rod", "A negatively (−) charged plastic rod"]],
      de: [["ein positiv (+) geladener Glasstab", "ein negativ (−) geladener Kunststoffstab"], ["Ein positiv (+) geladener Glasstab", "Ein negativ (−) geladener Kunststoffstab"]],
    }[l][up ? 1 : 0];
    return `{if:${r} == 0|${t[0]}|${t[1]}}`;
  };
  const adj = (r, same, l) => {
    const p = { tr: "pozitif (+)", en: "positively (+)", de: "positiv (+)" }[l], n = { tr: "negatif (−)", en: "negatively (−)", de: "negativ (−)" }[l];
    return `{if:${r} == 0|${same ? p : n}|${same ? n : p}}`;
  };
  const Adj = (r, same, l) => { const a = adj(r, same, l); return l === "tr" ? a.replace("pozitif", "Pozitif").replace("negatif", "Negatif") : a; };

  // şekil yardımcıları (elektroskop: topuz merkezi (x, 30); çubuk: yukluCubuk)
  const ESY = 30, ESX = 250;
  const sg$ = (x) => (x > 0 ? "+" : "−");
  const rs = (v) => (v.r === 0 ? 1 : -1);
  function eskFig(f, o) {
    const s = f.svg(340, 190);
    (o.esk || []).forEach((e) => s.add(f.elektroskop(e.x, ESY, e.o || {})));
    (o.rods || []).forEach((r) => s.add(f.yukluCubuk(r.x, r.y || ESY, r.L, r.q, { sap: r.sap === undefined ? 30 : r.sap, et: r.et })));
    if (o.zemin) s.add(f.polyline([[o.zemin + 9, ESY], [o.zemin + 60, ESY], [o.zemin + 60, 64]]), f.ground(o.zemin + 46, o.zemin + 74, 64));
    if (o.tel) s.add(f.line(o.tel[0], ESY, o.tel[1], ESY));
    if (o.cap) s.add(f.text(170, 182, o.cap, { cls: "mut" }));
    return s;
  }
  const FC = (f, tr, en, de) => f.t({ tr, en, de });

  // ---------- 4) KOLAY: çubuk yaklaştırma (doğrudan) ----------
  const b1vars = (Q, pre = {}, post = {}) => ({
    r: { values: [0, 1] }, ...flags("a1", "a2", "a3", "v3"), ...pre,
    sr: "if(r == 0, 1, -1)", Q, c: "1", L: "Q + sr * c", up: "if(abs(L) > abs(Q), 1, 0)",
    tr1: "if(a1 == up, 1, 0)", tr2: sgn("a2", "-sr"),
    tr3: "if(v3 == 0, if(a3 == 1, 1, 0), if(a3 == if(L * sr > 0, 1, 0), 1, 0))",
    ...post,
  });
  const S1 = L3("Yaprakların açıklığı {if:a1 == 1|artar|azalır}.", "The leaf separation {if:a1 == 1|increases|decreases}.", "Der Blättchenausschlag {if:a1 == 1|nimmt zu|nimmt ab}.");
  const S2 = L3("Etki ile topuzda {if:a2 == 0|pozitif (+)|negatif (−)} yük oluşur.", "Induction produces {if:a2 == 0|positive (+)|negative (−)} charge on the knob.", "Durch Influenz entsteht am Knopf {if:a2 == 0|positive (+)|negative (−)} Ladung.");
  const S3 = L3(
    "{if:v3 == 0|Elektroskobun toplam yükü {if:a3 == 1|değişmez|değişir}.|Yapraklardaki yük, çubuğun yüküyle {if:a3 == 1|aynı|zıt} işaretlidir.}",
    "{if:v3 == 0|The total charge of the electroscope {if:a3 == 1|stays the same|changes}.|The charge on the leaves has the {if:a3 == 1|same|opposite} sign as the charge of the rod.}",
    "{if:v3 == 0|Die Gesamtladung des Elektroskops {if:a3 == 1|bleibt gleich|ändert sich}.|Die Ladung der Blättchen hat {if:a3 == 1|das gleiche|das entgegengesetzte} Vorzeichen wie die Ladung des Stabes.}");
  const zGen = (l) => ({
    tr: "{if:z == 0|yüksüz bir elektroskobun|{if:z == 1|çubukla aynı işaretli yüklü bir elektroskobun|çubukla zıt işaretli yüklü bir elektroskobun}}",
    en: "{if:z == 0|an uncharged electroscope|{if:z == 1|an electroscope charged with the same sign as the rod|an electroscope charged with the opposite sign to the rod}}",
    de: "{if:z == 0|eines ungeladenen Elektroskops|{if:z == 1|eines zum Stab gleichnamig geladenen Elektroskops|eines zum Stab ungleichnamig geladenen Elektroskops}}",
  }[l]);
  const zQ = (v) => (v.z === 0 ? 0 : v.z === 1 ? 3 * rs(v) : -3 * rs(v));
  const zEsk = (v, x) => { const q = zQ(v); return { x, o: q === 0 ? {} : { yuk: sg$(q), aci: 25 } }; };
  const rodNear = (v, o = {}) => ({ x: 38, L: 140, q: sg$(rs(v)), ...o });
  const RULE = L3(
    "Çubuk yaklaşınca etki ile elektriklenme olur: topuzda çubuğa zıt, yapraklarda çubukla aynı yönde (çubuk işaretli) yük artışı olur. Yaprak açıklığı yapraklardaki yükün büyüklüğüyle (|Q + s·c|) artar.",
    "As the rod comes near, induction occurs: the knob gains charge opposite to the rod, the leaves charge of the rod's sign. The leaf separation grows with the magnitude of the leaf charge (|Q + s·c|).",
    "Nähert sich der Stab, tritt Influenz auf: der Knopf erhält die zum Stab entgegengesetzte, die Blättchen die gleichnamige Ladung. Der Ausschlag wächst mit dem Betrag der Blättchenladung (|Q + s·c|).");

  add({
    id: "fiz10-elektroskop-cubuk-yaklastirma-yargi", aile: AILE2, level: 1, type: "statements", unit: "",
    lures: flipLures(),
    scenarios: [
      { // k1 yüksüz
        vars: b1vars("0"),
        statements: [st(S1, "tr1"), st(S2, "tr2"), st(S3, "tr3")],
        figure: (v, f) => eskFig(f, { esk: [{ x: ESX }], rods: [rodNear(v)] }),
        text: X((w, l) => ({ tr: () => `Yaprakları kapalı, yüksüz bir elektroskobun topuzuna ${rod("r", 0, "tr")} temas ettirilmeden yaklaştırılıyor. Buna göre,`, en: () => `${rod("r", 1, "en")} is moved close to the knob of an uncharged electroscope with closed leaves, without contact. Accordingly,`, de: () => `Dem Knopf eines ungeladenen Elektroskops mit geschlossenen Blättchen wird ${rod("r", 0, "de")} ohne Berührung genähert. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w(RULE.tr, RULE.en, RULE.de),
          w("Yüksüz elektroskopta yapraklar {if:r == 0|(+)|(−)} yüklenir ve birbirini iter: açıklık artar. Topuzda {if:r == 0|(−)|(+)} yük oluşur.", "On the uncharged electroscope the leaves become {if:r == 0|(+)|(−)} and repel each other: the separation increases. The knob becomes {if:r == 0|(−)|(+)}.", "Am ungeladenen Elektroskop werden die Blättchen {if:r == 0|(+)|(−)} und stoßen sich ab: der Ausschlag nimmt zu. Der Knopf wird {if:r == 0|(−)|(+)}."),
          w("Elektroskoba dışarıdan yük girmediği için toplam yük sıfır kalır; yapraklardaki yük çubukla aynı işaretlidir.", "No charge enters from outside, so the total charge stays zero; the leaf charge has the sign of the rod.", "Es gelangt keine Ladung von außen hinein, die Gesamtladung bleibt null; die Blättchenladung hat das Vorzeichen des Stabes."),
        ]),
      },
      { // k2 aynı işaretli yüklü
        vars: b1vars("3 * sr"),
        statements: [st(S1, "tr1"), st(S2, "tr2"), st(S3, "tr3")],
        figure: (v, f) => eskFig(f, { esk: [{ x: ESX, o: { yuk: sg$(rs(v)), aci: 25 } }], rods: [rodNear(v)] }),
        text: X((w, l) => ({ tr: () => `Bir elektroskobun yaprakları, üzerindeki ${adj("r", 1, "tr")} yük yüzünden açıktır. Topuza ${rod("r", 0, "tr")} değdirilmeden yakın tutuluyor. Buna göre,`, en: () => `The leaves of an electroscope are apart because of the ${adj("r", 1, "en")} charge on it. ${rod("r", 1, "en")} is held near the knob without touching. Accordingly,`, de: () => `Die Blättchen eines Elektroskops stehen wegen seiner ${adj("r", 1, "de")} Ladung auseinander. ${rod("r", 1, "de")} wird nahe an den Knopf gehalten, ohne ihn zu berühren. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w(RULE.tr, RULE.en, RULE.de),
          w("Elektroskop çubukla aynı işaretli yüklü: yapraklardaki yük daha da büyür, yapraklar daha çok açılır. Topuzda {if:r == 0|(−)|(+)} yük oluşur.", "The electroscope has the same sign as the rod: the leaf charge grows and the leaves spread more. The knob becomes {if:r == 0|(−)|(+)}.", "Das Elektroskop ist gleichnamig geladen: die Blättchenladung wächst, die Blättchen spreizen sich weiter. Der Knopf wird {if:r == 0|(−)|(+)}."),
          w("Toplam yük değişmez; yapraklardaki yük çubukla aynı işaretlidir.", "The total charge does not change; the leaf charge has the sign of the rod.", "Die Gesamtladung ändert sich nicht; die Blättchenladung hat das Vorzeichen des Stabes."),
        ]),
      },
      { // k3 zıt işaretli yüklü
        vars: b1vars("-3 * sr"),
        statements: [st(S1, "tr1"), st(S2, "tr2"), st(S3, "tr3")],
        figure: (v, f) => eskFig(f, { esk: [{ x: ESX, o: { yuk: sg$(-rs(v)), aci: 25 } }], rods: [rodNear(v)] }),
        text: X((w, l) => ({ tr: () => `${Adj("r", 0, "tr")} yüklü olan bir elektroskobun topuzuna doğru ${rod("r", 0, "tr")} götürülüyor, topuza hiç değmiyor. Buna göre,`, en: () => `Towards the knob of an electroscope carrying ${adj("r", 0, "en")} charge, ${rod("r", 0, "en")} is carried, never touching the knob. Accordingly,`, de: () => `Zum Knopf eines ${adj("r", 0, "de")} geladenen Elektroskops wird ${rod("r", 0, "de")} geführt, ohne dass er den Knopf berührt. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w(RULE.tr, RULE.en, RULE.de),
          w("Elektroskop çubuğa zıt yüklü: yapraklardaki yük çubuğun etkisiyle kısmen nötrlenir, açıklık azalır (çubuk çok yakın olmadığı için yapraklar tamamen kapanmaz).", "The electroscope has the opposite sign: the leaf charge is partly neutralised, so the separation decreases (the rod is not close enough to close the leaves completely).", "Das Elektroskop ist ungleichnamig geladen: die Blättchenladung wird teilweise neutralisiert, der Ausschlag nimmt ab (der Stab ist nicht nah genug, um die Blättchen ganz zu schließen)."),
          w("Topuzda {if:r == 0|(−)|(+)} yük oluşur; yapraklarda kalan yük elektroskobun kendi işaretindedir, yani çubuğa zıttır. Toplam yük değişmez.", "The knob becomes {if:r == 0|(−)|(+)}; the remaining leaf charge has the electroscope's own sign, opposite to the rod. The total charge does not change.", "Der Knopf wird {if:r == 0|(−)|(+)}; die restliche Blättchenladung hat das Vorzeichen des Elektroskops, also entgegengesetzt zum Stab. Die Gesamtladung ändert sich nicht."),
        ]),
      },
      { // k4 yaklaştırıp uzaklaştırma
        vars: b1vars("if(z == 0, 0, if(z == 1, 3 * sr, -3 * sr))", { z: { values: [0, 1, 2] } }, { tr2: "if(a2 == 1, 1, 0)", tr3: "if(a3 == if(z == 0, 1, 0), 1, 0)" }),
        statements: [
          st(L3("Çubuk yaklaşırken yaprakların açıklığı {if:a1 == 1|artar|azalır}.", "While the rod approaches, the leaf separation {if:a1 == 1|increases|decreases}.", "Während sich der Stab nähert, {if:a1 == 1|nimmt der Blättchenausschlag zu|nimmt der Blättchenausschlag ab}."), "tr1"),
          st(L3("Çubuk uzaklaştırıldıktan sonra yaprak açıklığı ilk durumuna {if:a2 == 1|döner|dönmez}.", "After the rod is taken away, the leaf separation {if:a2 == 1|returns to its original value|does not return to its original value}.", "Nach dem Entfernen des Stabes {if:a2 == 1|kehrt der Blättchenausschlag auf seinen Anfangswert zurück|bleibt der Blättchenausschlag verändert}."), "tr2"),
          st(L3("Çubuk uzaklaştırıldıktan sonra elektroskop {if:a3 == 1|yüksüzdür|yüklüdür}.", "After the rod is taken away, the electroscope is {if:a3 == 1|uncharged|charged}.", "Nach dem Entfernen des Stabes ist das Elektroskop {if:a3 == 1|ungeladen|geladen}."), "tr3"),
        ],
        figure: (v, f) => {
          const s = eskFig(f, { esk: [zEsk(v, ESX)], rods: [rodNear(v)] });
          s.add(f.arrow(70, 78, 150, 78, "ln", 7), f.arrow(150, 98, 70, 98, "ln", 7), f.text(110, 116, FC(f, "yaklaş / uzaklaş", "approach / leave", "nähern / entfernen"), { cls: "mut" }));
          return s;
        },
        text: X((w, l) => ({ tr: () => `${rod("r", 1, "tr")}, ${zGen("tr")} topuzuna dokundurulmadan yaklaştırılıyor, ardından yine dokundurulmadan uzaklaştırılıyor. Buna göre,`, en: () => `${rod("r", 1, "en")} is brought near the knob of ${zGen("en")} without touching it and then taken away again, still without touching. Accordingly,`, de: () => `${rod("r", 1, "de")} wird dem Knopf ${zGen("de")} genähert, ohne ihn zu berühren, und danach wieder entfernt. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w(RULE.tr, RULE.en, RULE.de),
          w("Çubuk yaklaşırken yaprak açıklığı {if:up == 1|artar|azalır}. Dokunma olmadığı için elektroskoba yük girmez ya da çıkmaz.", "While the rod approaches, the leaf separation {if:up == 1|increases|decreases}. There is no contact, so no charge enters or leaves the electroscope.", "Während sich der Stab nähert, {if:up == 1|nimmt der Blättchenausschlag zu|nimmt der Blättchenausschlag ab}. Es gibt keine Berührung, also fließt keine Ladung hinein oder heraus."),
          w("Çubuk uzaklaşınca etki ortadan kalkar, yükler eski dağılıma döner: yaprak açıklığı ilk değerine döner.", "When the rod leaves, the induction vanishes and the charge returns to its old distribution: the leaf separation returns to its first value.", "Entfernt sich der Stab, verschwindet die Influenz und die Ladung kehrt in die alte Verteilung zurück: der Ausschlag kehrt zum ersten Wert zurück."),
          w("Elektroskobun yükü çubuk yokken de başlangıçtaki yüktür ({if:z == 0|yüksüz|yüklü}).", "Without the rod the electroscope has its initial charge ({if:z == 0|uncharged|charged}).", "Ohne Stab hat das Elektroskop seine Anfangsladung ({if:z == 0|ungeladen|geladen})."),
        ]),
      },
      { // k5 iki konum
        vars: { r: { values: [0, 1] }, z: { values: [0, 1, 2] }, ...flags("a1", "a2", "a3"), sr: "if(r == 0, 1, -1)", Q: "if(z == 0, 0, if(z == 1, 3 * sr, -3 * sr))", L1: "Q + sr * 1", L2: "Q + sr * 2", big: "if(abs(L2) > abs(L1), 1, 0)", tr1: "if(a1 == big, 1, 0)", tr2: "if(a2 == 1, 1, 0)", tr3: "if(a3 == 1, 1, 0)" },
        statements: [
          st(L3("Çubuk yakın konumdayken yaprak açıklığı, uzak konumdakinden {if:a1 == 1|büyüktür|küçüktür}.", "With the rod at the near position the leaf separation is {if:a1 == 1|greater|smaller} than at the far position.", "Bei der nahen Stabposition ist der Blättchenausschlag {if:a1 == 1|größer|kleiner} als bei der fernen Position."), "tr1"),
          st(L3("Topuzda etki ile oluşan yük miktarı, çubuk yaklaştıkça {if:a2 == 1|artar|azalır}.", "The charge induced on the knob {if:a2 == 1|increases|decreases} as the rod comes closer.", "Die am Knopf durch Influenz entstehende Ladung {if:a2 == 1|nimmt zu|nimmt ab}, je näher der Stab kommt."), "tr2"),
          st(L3("Elektroskobun toplam yükü iki konumda {if:a3 == 1|aynıdır|farklıdır}.", "The total charge of the electroscope is {if:a3 == 1|the same|different} at the two positions.", "Die Gesamtladung des Elektroskops ist an beiden Positionen {if:a3 == 1|gleich|verschieden}."), "tr3"),
        ],
        figure: (v, f) => eskFig(f, { esk: [zEsk(v, ESX)], rods: [rodNear(v, { x: 100, L: 110, et: FC(f, "yakın konum", "near position", "nahe Position") }), { x: 20, y: 80, L: 80, q: sg$(rs(v)), sap: 25, et: FC(f, "uzak konum", "far position", "ferne Position") }] }),
        text: X((w, l) => ({ tr: () => `${rod("r", 1, "tr")}, ${zGen("tr")} topuzuna dokundurulmadan önce uzak, sonra daha yakın bir konumda tutuluyor. Buna göre,`, en: () => `${rod("r", 1, "en")} is held first at a far position and then at a nearer position from the knob of ${zGen("en")}, without touching it. Accordingly,`, de: () => `${rod("r", 1, "de")} wird dem Knopf ${zGen("de")} zuerst in einer fernen, dann in einer näheren Position gehalten, ohne ihn zu berühren. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w(RULE.tr, RULE.en, RULE.de),
          w("Çubuk yaklaştıkça etki büyür: yapraklardaki yük |Q + s·c| uzak konumda {=abs(L1)}, yakın konumda {=abs(L2)} birim; açıklık yakın konumda {if:big == 1|daha büyüktür|daha küçüktür}.", "The nearer the rod, the stronger the induction: the leaf charge |Q + s·c| is {=abs(L1)} units at the far and {=abs(L2)} units at the near position; the separation at the near position is {if:big == 1|greater|smaller}.", "Je näher der Stab, desto stärker die Influenz: die Blättchenladung |Q + s·c| beträgt {=abs(L1)} Einheiten bei der fernen und {=abs(L2)} bei der nahen Position; der Ausschlag ist bei der nahen Position {if:big == 1|größer|kleiner}."),
          w("Topuzdaki zıt işaretli yük miktarı yaklaştıkça artar; elektroskoba yük girmediği için toplam yük iki konumda da aynıdır.", "The opposite charge on the knob increases as the rod approaches; no charge enters, so the total charge is the same at both positions.", "Die entgegengesetzte Ladung am Knopf nimmt beim Annähern zu; es gelangt keine Ladung hinein, die Gesamtladung ist an beiden Positionen gleich."),
        ]),
      },
    ],
  });

  // ---------- 5) ORTA: ters soru (gözlemden başlangıç durumu) ----------
  const b2vars = (Q, c) => ({
    r: { values: [0, 1] }, ...flags("a1", "a2", "a3"), sr: "if(r == 0, 1, -1)", Q, c,
    tr1: "if(a1 == if(Q == 0, 1, 0), 1, 0)",
    tr2: "if(Q == 0, 0, if(a2 == if(Q * sr < 0, 1, 0), 1, 0))",
    tr3: "if(Q == 0, 0, if(a3 == if(Q < 0, 1, 0), 1, 0))",
  });
  const G1 = L3("Elektroskop başlangıçta {if:a1 == 1|yüksüzdür|yüklüdür}.", "Initially the electroscope is {if:a1 == 1|uncharged|charged}.", "Anfangs ist das Elektroskop {if:a1 == 1|ungeladen|geladen}.");
  const G2 = L3("Elektroskobun başlangıç yükü, çubuğun yüküyle {if:a2 == 1|zıt|aynı} işaretlidir.", "The initial charge of the electroscope has the {if:a2 == 1|opposite|same} sign as the rod's charge.", "Die Anfangsladung des Elektroskops hat {if:a2 == 1|das entgegengesetzte|das gleiche} Vorzeichen wie die Ladung des Stabes.");
  add({
    id: "fiz10-elektroskop-etki-baslangic-yuk-yargi", aile: AILE2, level: 2, type: "statements", unit: "",
    lures: flipLures(),
    scenarios: [
      { // k1 açıklık azalıyor
        vars: b2vars("-3 * sr", "1"),
        statements: [st(G1, "tr1"), st(G2, "tr2"), st(L3("Elektroskobun başlangıç yükünün işareti {if:a3 == 1|negatiftir (−)|pozitiftir (+)}.", "The sign of the initial charge of the electroscope is {if:a3 == 1|negative (−)|positive (+)}.", "Das Vorzeichen der Anfangsladung des Elektroskops ist {if:a3 == 1|negativ (−)|positiv (+)}."), "tr3")],
        figure: (v, f) => eskFig(f, { esk: [{ x: ESX, o: { aci: 25 } }], rods: [rodNear(v)], cap: FC(f, "çubuk yaklaşınca açıklık azalıyor", "separation decreases as the rod approaches", "Ausschlag nimmt beim Annähern ab") }),
        text: X((w, l) => ({ tr: () => `Yaprakları açık olan, yükü ve işareti bilinmeyen bir elektroskobun topuzuna ${rod("r", 0, "tr")} dokundurulmadan yaklaştırılıyor ve yaprakların açıklığının azaldığı gözleniyor. Buna göre,`, en: () => `${rod("r", 1, "en")} is brought near the knob of an electroscope whose leaves are apart and whose charge is unknown, without touching it, and the leaf separation is observed to decrease. Accordingly,`, de: () => `${rod("r", 1, "de")} wird dem Knopf eines Elektroskops mit gespreizten Blättchen und unbekannter Ladung genähert, ohne ihn zu berühren; der Blättchenausschlag nimmt ab. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w("Çubuk yaklaşınca yapraklarda çubukla aynı işaretli yük artar. Açıklığın azalması için yapraklardaki yük çubuğa zıt işaretli olmalı (kısmen nötrlenir).", "As the rod approaches, charge of the rod's sign is added to the leaves. For the separation to decrease, the leaf charge must have the opposite sign (it is partly neutralised).", "Nähert sich der Stab, kommt an den Blättchen Ladung vom Vorzeichen des Stabes hinzu. Damit der Ausschlag abnimmt, muss die Blättchenladung entgegengesetzt sein (teilweise neutralisiert)."),
          w("Demek ki elektroskop başlangıçta yüklü ve çubuğa zıt işaretlidir: {if:r == 0|negatif (−)|pozitif (+)}.", "So the electroscope was initially charged with the sign opposite to the rod: {if:r == 0|negative (−)|positive (+)}.", "Das Elektroskop war also anfangs ungleichnamig zum Stab geladen: {if:r == 0|negativ (−)|positiv (+)}."),
        ]),
      },
      { // k2 başlangıçta kapalı, açılıyor
        vars: { r: { values: [0, 1] }, ...flags("a1", "a2", "a3"), sr: "if(r == 0, 1, -1)", tr1: "if(a1 == 1, 1, 0)", tr2: "if(a2 == 1, 1, 0)", tr3: "if(a3 == 1, 1, 0)" },
        statements: [
          st(G1, "tr1"),
          st(L3("Yapraklarda toplanan yük, çubuğun yüküyle {if:a2 == 1|aynı|zıt} işaretlidir.", "The charge collected on the leaves has the {if:a2 == 1|same|opposite} sign as the rod's charge.", "Die an den Blättchen gesammelte Ladung hat {if:a2 == 1|das gleiche|das entgegengesetzte} Vorzeichen wie die Ladung des Stabes."), "tr2"),
          st(L3("Topuzda toplanan yük, çubuğun yüküyle {if:a3 == 1|zıt|aynı} işaretlidir.", "The charge collected on the knob has the {if:a3 == 1|opposite|same} sign as the rod's charge.", "Die am Knopf gesammelte Ladung hat {if:a3 == 1|das entgegengesetzte|das gleiche} Vorzeichen wie die Ladung des Stabes."), "tr3"),
        ],
        figure: (v, f) => eskFig(f, { esk: [{ x: ESX, o: {} }], rods: [rodNear(v)], cap: FC(f, "yapraklar başlangıçta kapalı", "leaves initially closed", "Blättchen anfangs geschlossen") }),
        text: X((w, l) => ({ tr: () => `Yaprakları kapalı olan bir elektroskobun topuzuna ${rod("r", 0, "tr")} dokundurulmadan yaklaştırılıyor ve yaprakların açıldığı gözleniyor. Buna göre,`, en: () => `${rod("r", 1, "en")} is brought near the knob of an electroscope whose leaves are closed, without touching it, and the leaves are observed to spread apart. Accordingly,`, de: () => `${rod("r", 1, "de")} wird dem Knopf eines Elektroskops mit geschlossenen Blättchen genähert, ohne ihn zu berühren; die Blättchen spreizen sich. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w("Yapraklar başlangıçta kapalıysa elektroskopta net yük yoktur: yüksüzdür.", "If the leaves are closed at first, the electroscope has no net charge: it is uncharged.", "Sind die Blättchen anfangs geschlossen, hat das Elektroskop keine Nettoladung: es ist ungeladen."),
          w("Etki ile yapraklarda çubukla aynı işaretli, topuzda çubuğa zıt işaretli yük toplanır.", "By induction the leaves gather charge of the rod's sign and the knob charge opposite to the rod.", "Durch Influenz sammelt sich an den Blättchen Ladung vom Vorzeichen des Stabes, am Knopf die entgegengesetzte."),
        ]),
      },
      { // k3 kapanıp tekrar açılıyor
        vars: b2vars("-1 * sr", "2"),
        statements: [st(G1, "tr1"), st(G2, "tr2"), st(L3("Elektroskobun başlangıç yükünün işareti {if:a3 == 1|negatiftir (−)|pozitiftir (+)}.", "The sign of the initial charge of the electroscope is {if:a3 == 1|negative (−)|positive (+)}.", "Das Vorzeichen der Anfangsladung des Elektroskops ist {if:a3 == 1|negativ (−)|positiv (+)}."), "tr3")],
        figure: (v, f) => eskFig(f, { esk: [{ x: 70, o: { aci: 25 } }, { x: ESX, o: {} }], rods: [{ x: 140, L: 60, q: sg$(rs(v)), sap: 20 }], cap: FC(f, "sol: çubuk yok, sağ: çubuk yakın", "left: no rod, right: rod near", "links: kein Stab, rechts: Stab nah") }),
        text: X((w, l) => ({ tr: () => `Yaprakları açık olan, yükü bilinmeyen bir elektroskobun topuzuna ${rod("r", 0, "tr")} dokundurulmadan giderek yaklaştırılıyor. Yaprakların önce tamamen kapandığı, çubuk daha da yaklaşınca yeniden açıldığı gözleniyor. Buna göre,`, en: () => `${rod("r", 1, "en")} is brought gradually closer to the knob of an electroscope whose leaves are apart and whose charge is unknown, without touching it. The leaves are observed to close completely first and to open again as the rod comes still closer. Accordingly,`, de: () => `${rod("r", 1, "de")} wird dem Knopf eines Elektroskops mit gespreizten Blättchen und unbekannter Ladung allmählich genähert, ohne ihn zu berühren. Die Blättchen schließen sich zuerst ganz und spreizen sich bei weiterer Annäherung erneut. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w("Yapraklardaki yük |Q + s·c| önce sıfıra iner, sonra yeniden büyür: yük işareti değişmiştir.", "The leaf charge |Q + s·c| first falls to zero and then grows again: its sign has changed.", "Die Blättchenladung |Q + s·c| sinkt zuerst auf null und wächst dann wieder: ihr Vorzeichen hat sich geändert."),
          w("Bu ancak başlangıç yükü çubuğa zıt işaretliyse olur; çubuk yeterince yaklaşınca etkiyle gelen yük başlangıçtakinden büyük olur. Elektroskop başlangıçta {if:r == 0|negatif (−)|pozitif (+)} yüklüdür.", "This happens only if the initial charge is opposite to the rod; once the rod is close enough the induced charge exceeds the initial one. The electroscope was initially {if:r == 0|negative (−)|positive (+)}.", "Das geschieht nur, wenn die Anfangsladung dem Stab entgegengesetzt ist; ist der Stab nah genug, übersteigt die Influenzladung die Anfangsladung. Das Elektroskop war anfangs {if:r == 0|negativ (−)|positiv (+)}."),
        ]),
      },
      { // k4 topuzdaki yük işareti → çubuğun işareti
        vars: { m: { values: [0, 1] }, ...flags("a1", "a2", "a3"), sr: "if(m == 0, -1, 1)", tr1: sgn("a1", "sr"), tr2: sgn("a2", "sr"), tr3: "if(a3 == 1, 1, 0)" },
        statements: [
          st(L3("Çubuk {if:a1 == 0|pozitif (+)|negatif (−)} yüklüdür.", "The rod is {if:a1 == 0|positively (+)|negatively (−)} charged.", "Der Stab ist {if:a1 == 0|positiv (+)|negativ (−)} geladen."), "tr1"),
          st(L3("Yapraklarda {if:a2 == 0|pozitif (+)|negatif (−)} yük birikir.", "{if:a2 == 0|Positive (+)|Negative (−)} charge accumulates on the leaves.", "An den Blättchen sammelt sich {if:a2 == 0|positive (+)|negative (−)} Ladung."), "tr2"),
          st(L3("Yaprakların açıklığı {if:a3 == 1|artar|azalır}.", "The leaf separation {if:a3 == 1|increases|decreases}.", "Der Blättchenausschlag {if:a3 == 1|nimmt zu|nimmt ab}."), "tr3"),
        ],
        figure: (v, f) => eskFig(f, { esk: [{ x: ESX, o: { topuz: v.m === 0 ? "+" : "−" } }], rods: [{ x: 38, L: 140, q: "?", sap: 30 }], cap: FC(f, "topuzda ölçülen yük işareti", "sign of the charge measured on the knob", "gemessenes Ladungsvorzeichen am Knopf") }),
        text: X((w, l) => ({ tr: () => `Yüksüz bir elektroskobun topuzuna, yükünün işareti bilinmeyen bir çubuk dokundurulmadan yaklaştırılıyor. Topuzda {if:m == 0|pozitif (+)|negatif (−)} yük oluştuğu belirleniyor. Buna göre,`, en: () => `A rod of unknown charge sign is brought near the knob of an uncharged electroscope without touching it. It is determined that {if:m == 0|positive (+)|negative (−)} charge appears on the knob. Accordingly,`, de: () => `Ein Stab mit unbekanntem Ladungsvorzeichen wird dem Knopf eines ungeladenen Elektroskops genähert, ohne ihn zu berühren. Am Knopf wird {if:m == 0|positive (+)|negative (−)} Ladung festgestellt. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w("Topuzda toplanan yük çubuğa zıt işaretlidir. Topuz {if:m == 0|(+)|(−)} olduğuna göre çubuk {if:m == 0|negatif (−)|pozitif (+)} yüklüdür.", "The charge on the knob is opposite to the rod. The knob is {if:m == 0|(+)|(−)}, so the rod is {if:m == 0|negative (−)|positive (+)}.", "Die Ladung am Knopf ist dem Stab entgegengesetzt. Der Knopf ist {if:m == 0|(+)|(−)}, also ist der Stab {if:m == 0|negativ (−)|positiv (+)} geladen."),
          w("Yapraklarda çubukla aynı işaretli yük birikir, yaprakların açıklığı artar.", "The leaves gather charge of the rod's sign and the separation increases.", "An den Blättchen sammelt sich Ladung vom Vorzeichen des Stabes, der Ausschlag nimmt zu."),
        ]),
      },
      { // k5 iki elektroskop
        vars: { r: { values: [0, 1] }, sw: { values: [0, 1] }, ...flags("a1", "a2", "a3"), tr1: "if(a1 == if(sw == 0, 1, 0), 1, 0)", tr2: "if(sw == 0, if(a2 == 1, 1, 0), 0)", tr3: "if(a3 == if(sw == 0, 0, 1), 1, 0)" },
        statements: [
          st(L3("K elektroskobu başlangıçta {if:a1 == 1|yüksüzdür|yüklüdür}.", "Electroscope K is initially {if:a1 == 1|uncharged|charged}.", "Das Elektroskop K ist anfangs {if:a1 == 1|ungeladen|geladen}."), "tr1"),
          st(L3("L elektroskobu, çubukla {if:a2 == 1|zıt|aynı} işaretli yüklüdür.", "Electroscope L is charged with the {if:a2 == 1|opposite|same} sign as the rod.", "Das Elektroskop L ist {if:a2 == 1|entgegengesetzt|gleichnamig} zum Stab geladen."), "tr2"),
          st(L3("Başlangıçta yüklü olan elektroskop {if:a3 == 0|L elektroskobudur|K elektroskobudur}.", "The electroscope that was charged initially is {if:a3 == 0|L|K}.", "Das anfangs geladene Elektroskop ist {if:a3 == 0|L|K}."), "tr3"),
        ],
        figure: (v, f) => eskFig(f, { esk: [{ x: 70, o: { aci: v.sw === 0 ? 0 : 25, et: "K" } }, { x: 200, o: { aci: v.sw === 0 ? 25 : 0, et: "L" } }], rods: [{ x: 250, L: 80, q: sg$(rs(v)), sap: 0 }] }),
        text: X((w, l) => ({ tr: () => `Özdeş K ve L elektroskoplarından biri yüklü, diğeri yüksüzdür. ${rod("r", 1, "tr")} önce K'nin, sonra L'nin topuzuna dokundurulmadan yaklaştırılıyor. {if:sw == 0|K'nin (başlangıçta kapalı olan) yaprakları açılıyor, L'nin yapraklarının açıklığı ise azalıyor|L'nin (başlangıçta kapalı olan) yaprakları açılıyor, K'nin yapraklarının açıklığı ise azalıyor}. Buna göre,`, en: () => `One of the identical electroscopes K and L is charged and the other is uncharged. ${rod("r", 1, "en")} is brought near the knob of K and then of L without touching. {if:sw == 0|The leaves of K (closed at first) spread apart while the separation of L decreases|The leaves of L (closed at first) spread apart while the separation of K decreases}. Accordingly,`, de: () => `Von den gleichen Elektroskopen K und L ist eines geladen, das andere ungeladen. ${rod("r", 1, "de")} wird zuerst dem Knopf von K, dann dem von L genähert, ohne ihn zu berühren. {if:sw == 0|Die Blättchen von K (anfangs geschlossen) spreizen sich, der Ausschlag von L nimmt ab|Die Blättchen von L (anfangs geschlossen) spreizen sich, der Ausschlag von K nimmt ab}. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w("Kapalı yapraklı elektroskop yüksüzdür ve etkiyle açılır: {if:sw == 0|K|L} yüksüzdür.", "The electroscope with closed leaves is uncharged and opens by induction: {if:sw == 0|K|L} is uncharged.", "Das Elektroskop mit geschlossenen Blättchen ist ungeladen und spreizt sich durch Influenz: {if:sw == 0|K|L} ist ungeladen."),
          w("Açıklığı azalan elektroskop çubuğa zıt işaretli yüklüdür: {if:sw == 0|L|K} yüklüdür.", "The electroscope whose separation decreases is charged opposite to the rod: {if:sw == 0|L|K} is charged.", "Das Elektroskop, dessen Ausschlag abnimmt, ist entgegengesetzt zum Stab geladen: {if:sw == 0|L|K} ist geladen."),
        ]),
      },
    ],
  });

  // ---------- 6) ZOR: iki adım / durum değişimi ----------
  add({
    id: "fiz10-elektroskop-iki-adim-yargi", aile: AILE2, level: 3, type: "statements", unit: "",
    lures: flipLures(),
    scenarios: [
      { // k1 iletimle yükleme, sonra ikinci çubuk
        vars: { r: { values: [0, 1] }, g: { values: [0, 1] }, ...flags("a1", "a2", "a3"), s1: "if(r == 0, 1, -1)", s2: "if(g == 0, s1, -s1)", Q1: "3 * s1", L: "Q1 + s2", up: "if(abs(L) > abs(Q1), 1, 0)", tr1: sgn("a1", "s1"), tr2: "if(a2 == up, 1, 0)", tr3: sgn("a3", "-s2") },
        statements: [
          st(L3("İlk işlemden sonra elektroskop {if:a1 == 0|pozitif (+)|negatif (−)} yüklüdür.", "After the first step the electroscope is {if:a1 == 0|positively (+)|negatively (−)} charged.", "Nach dem ersten Schritt ist das Elektroskop {if:a1 == 0|positiv (+)|negativ (−)} geladen."), "tr1"),
          st(L3("İkinci çubuk yaklaştırılırken yaprakların açıklığı {if:a2 == 1|artar|azalır}.", "While the second rod approaches, the leaf separation {if:a2 == 1|increases|decreases}.", "Während sich der zweite Stab nähert, {if:a2 == 1|nimmt der Blättchenausschlag zu|nimmt der Blättchenausschlag ab}."), "tr2"),
          st(L3("İkinci çubuk yaklaşırken topuzda etki ile {if:a3 == 0|pozitif (+)|negatif (−)} yük oluşur.", "While the second rod approaches, {if:a3 == 0|positive (+)|negative (−)} charge is induced on the knob.", "Während sich der zweite Stab nähert, wird am Knopf {if:a3 == 0|positive (+)|negative (−)} Ladung influenziert."), "tr3"),
        ],
        figure: (v, f) => eskFig(f, { esk: [{ x: ESX, o: {} }], rods: [{ x: 38, L: 203, q: sg$(rs(v)), sap: 40, et: FC(f, "1. çubuk (dokunuyor)", "rod 1 (touching)", "Stab 1 (berührt)") }] }),
        text: X((w, l) => ({ tr: () => `Yüksüz bir elektroskobun topuzuna ${rod("r", 0, "tr")} dokundurulup çekiliyor. Daha sonra {if:g == 0|birinci çubukla aynı|birinci çubuğa zıt} işaretli yüklü ikinci bir çubuk, topuza dokundurulmadan yaklaştırılıyor. Buna göre,`, en: () => `${rod("r", 1, "en")} touches the knob of an uncharged electroscope and is withdrawn. Then a second rod charged with the {if:g == 0|same sign as the first rod|opposite sign to the first rod} is brought near the knob without touching it. Accordingly,`, de: () => `${rod("r", 1, "de")} berührt den Knopf eines ungeladenen Elektroskops und wird weggenommen. Danach wird dem Knopf ein zweiter Stab genähert, dessen Ladung {if:g == 0|gleichnamig|ungleichnamig} zu der des ersten Stabes ist, ohne ihn zu berühren. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w("Dokunmayla (iletim) elektroskop çubukla aynı işaretli yüklenir: {if:r == 0|(+)|(−)}.", "By contact (conduction) the electroscope takes the sign of the rod: {if:r == 0|(+)|(−)}.", "Durch Berührung (Leitung) nimmt das Elektroskop das Vorzeichen des Stabes an: {if:r == 0|(+)|(−)}."),
          w("İkinci çubuk {if:g == 0|elektroskopla aynı|elektroskoba zıt} işaretli: yapraklardaki yük {if:up == 1|büyür, açıklık artar|küçülür, açıklık azalır}.", "The second rod has the {if:g == 0|same sign as the electroscope|opposite sign to the electroscope}: the leaf charge {if:up == 1|grows and the separation increases|shrinks and the separation decreases}.", "Der zweite Stab hat {if:g == 0|das gleiche Vorzeichen wie das Elektroskop|das entgegengesetzte Vorzeichen}: die Blättchenladung {if:up == 1|wächst, der Ausschlag nimmt zu|schrumpft, der Ausschlag nimmt ab}."),
          w("Topuzda ikinci çubuğa zıt işaretli yük oluşur: {if:g == 0|{if:r == 0|(−)|(+)}|{if:r == 0|(+)|(−)}}.", "The knob gets charge opposite to the second rod: {if:g == 0|{if:r == 0|(−)|(+)}|{if:r == 0|(+)|(−)}}.", "Am Knopf entsteht die zum zweiten Stab entgegengesetzte Ladung: {if:g == 0|{if:r == 0|(−)|(+)}|{if:r == 0|(+)|(−)}}."),
        ]),
      },
      { // k2 etkiyle yükleme (topraklama), sonra ikinci çubuk
        vars: { r: { values: [0, 1] }, g: { values: [0, 1] }, ...flags("a1", "a2", "a3"), s1: "if(r == 0, 1, -1)", s2: "if(g == 0, s1, -s1)", Q1: "-2 * s1", L: "Q1 + s2", up: "if(abs(L) > abs(Q1), 1, 0)", tr1: sgn("a1", "-s1"), tr2: "if(a2 == up, 1, 0)", tr3: "if(a3 == 1, 1, 0)" },
        statements: [
          st(L3("İlk işlemler sonunda elektroskop {if:a1 == 0|pozitif (+)|negatif (−)} yüklüdür.", "After the first steps the electroscope is {if:a1 == 0|positively (+)|negatively (−)} charged.", "Nach den ersten Schritten ist das Elektroskop {if:a1 == 0|positiv (+)|negativ (−)} geladen."), "tr1"),
          st(L3("İkinci çubuk yaklaştırılırken yaprakların açıklığı {if:a2 == 1|artar|azalır}.", "While the second rod approaches, the leaf separation {if:a2 == 1|increases|decreases}.", "Während sich der zweite Stab nähert, {if:a2 == 1|nimmt der Blättchenausschlag zu|nimmt der Blättchenausschlag ab}."), "tr2"),
          st(L3("Topuza parmakla dokunulduğu anda yapraklar {if:a3 == 1|kapanır|açık kalır}.", "At the moment the knob is touched with a finger, the leaves {if:a3 == 1|close|stay apart}.", "Im Moment der Berührung des Knopfes mit dem Finger {if:a3 == 1|schließen sich die Blättchen|bleiben die Blättchen gespreizt}."), "tr3"),
        ],
        figure: (v, f) => eskFig(f, { esk: [{ x: ESX, o: {} }], rods: [rodNear(v)], zemin: ESX }),
        text: X((w, l) => ({ tr: () => `Yüksüz bir elektroskobun topuzuna ${rod("r", 0, "tr")} yaklaştırılıyor; çubuk yerindeyken topuza parmakla dokunulup parmak çekiliyor, sonra çubuk uzaklaştırılıyor. Daha sonra {if:g == 0|birinci çubukla aynı|birinci çubuğa zıt} işaretli yüklü ikinci bir çubuk, topuza dokundurulmadan yaklaştırılıyor. Buna göre,`, en: () => `${rod("r", 1, "en")} is brought near the knob of an uncharged electroscope; with the rod in place the knob is touched with a finger and the finger is withdrawn, then the rod is taken away. Afterwards a second rod charged with the {if:g == 0|same sign as the first rod|opposite sign to the first rod} is brought near the knob without touching it. Accordingly,`, de: () => `${rod("r", 1, "de")} wird dem Knopf eines ungeladenen Elektroskops genähert; bei ruhendem Stab wird der Knopf mit dem Finger berührt und der Finger weggenommen, dann wird der Stab entfernt. Danach wird dem Knopf ein zweiter Stab genähert, dessen Ladung {if:g == 0|gleichnamig|ungleichnamig} zu der des ersten Stabes ist, ohne ihn zu berühren. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w("Çubuk yakınken topraklama: elektronlar toprakla alışveriş eder, yapraklar kapanır. Parmak çekilip çubuk gidince elektroskop çubuğa zıt işaretli kalır: {if:r == 0|(−)|(+)}.", "Earthing with the rod near: electrons flow to or from the earth and the leaves close. After the finger and the rod are removed the electroscope keeps the sign opposite to the rod: {if:r == 0|(−)|(+)}.", "Erdung bei nahem Stab: Elektronen fließen zur oder von der Erde, die Blättchen schließen sich. Nach Entfernen von Finger und Stab bleibt das Elektroskop entgegengesetzt zum Stab geladen: {if:r == 0|(−)|(+)}."),
          w("İkinci çubuk {if:g == 0|birinciyle aynı|birinciye zıt} işaretli: yapraklardaki yük {if:up == 1|büyür, açıklık artar|küçülür, açıklık azalır}.", "The second rod has the {if:g == 0|same sign as the first|opposite sign to the first}: the leaf charge {if:up == 1|grows and the separation increases|shrinks and the separation decreases}.", "Der zweite Stab hat {if:g == 0|das gleiche Vorzeichen wie der erste|das entgegengesetzte Vorzeichen}: die Blättchenladung {if:up == 1|wächst, der Ausschlag nimmt zu|schrumpft, der Ausschlag nimmt ab}."),
          w("Parmak dokunurken (çubuk yakındayken) elektroskop topraklıdır; yapraklarda yük kalmaz ve kapanır.", "While the finger touches (rod near) the electroscope is earthed; no charge stays on the leaves and they close.", "Solange der Finger berührt (Stab nah), ist das Elektroskop geerdet; an den Blättchen bleibt keine Ladung, sie schließen sich."),
        ]),
      },
      { // k3 iki elektroskop, tel
        vars: { r: { values: [0, 1] }, g: { values: [0, 1] }, ...flags("a1", "a2", "a3"), s1: "if(r == 0, 1, -1)", s2: "if(g == 0, s1, -s1)", QK: "2 * s1", L: "QK + s2", up: "if(abs(L) > abs(QK), 1, 0)", tr1: "if(a1 == 1, 1, 0)", tr2: "if(a2 == up, 1, 0)", tr3: "if(a3 == 1, 1, 0)" },
        statements: [
          st(L3("Tel kaldırıldıktan sonra K'nin yaprak açıklığı, başlangıçtakinden {if:a1 == 1|küçüktür|büyüktür}.", "After the wire is removed, the leaf separation of K is {if:a1 == 1|smaller|greater} than at the start.", "Nach dem Entfernen des Drahtes ist der Blättchenausschlag von K {if:a1 == 1|kleiner|größer} als am Anfang."), "tr1"),
          st(L3("Çubuk yaklaştırılırken K'nin yaprak açıklığı {if:a2 == 1|artar|azalır}.", "While the rod approaches, the leaf separation of K {if:a2 == 1|increases|decreases}.", "Während sich der Stab nähert, {if:a2 == 1|nimmt der Blättchenausschlag von K zu|nimmt der Blättchenausschlag von K ab}."), "tr2"),
          st(L3("Çubuk yaklaştırılırken L'nin yaprak açıklığı {if:a3 == 1|değişmez|değişir}.", "While the rod approaches, the leaf separation of L {if:a3 == 1|does not change|changes}.", "Während sich der Stab nähert, {if:a3 == 1|ändert sich der Blättchenausschlag von L nicht|ändert sich der Blättchenausschlag von L}."), "tr3"),
        ],
        figure: (v, f) => eskFig(f, { esk: [{ x: 60, o: { et: "L" } }, { x: 170, o: { yuk: sg$(rs(v)), aci: 30, et: "K" } }], tel: [69, 161], rods: [{ x: 232, L: 90, q: sg$(v.g === 0 ? rs(v) : -rs(v)), sap: 0 }] }),
        text: X((w, l) => ({ tr: () => `Özdeş K ve L elektroskoplarından K {if:r == 0|pozitif (+)|negatif (−)} yüklü, L yüksüzdür. Topuzları iletken telle birleştirilip tel kaldırılıyor. Sonra K'ye {if:g == 0|aynı|zıt} işaretli yüklü bir çubuk, K'nin topuzuna dokundurulmadan yaklaştırılıyor. Buna göre,`, en: () => `Of the identical electroscopes K and L, K is {if:r == 0|positively (+)|negatively (−)} charged and L is uncharged. Their knobs are joined by a conducting wire and the wire is removed. Then a rod charged with the {if:g == 0|same sign as K|opposite sign to K} is brought near the knob of K without touching it. Accordingly,`, de: () => `Von den gleichen Elektroskopen K und L ist K {if:r == 0|positiv (+)|negativ (−)} geladen, L ungeladen. Ihre Knöpfe werden durch einen leitenden Draht verbunden, dann wird der Draht entfernt. Danach wird dem Knopf von K ein Stab genähert, dessen Ladung {if:g == 0|gleichnamig|ungleichnamig} zu K ist, ohne ihn zu berühren. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w("Tel bağlıyken yük özdeş elektroskoplar arasında eşit paylaşılır: K'nin yükü yarıya iner, yaprak açıklığı azalır; L de aynı işaretle yüklenir.", "With the wire connected the charge is shared equally between identical electroscopes: K's charge halves, its leaf separation decreases and L takes the same sign.", "Bei verbundenem Draht wird die Ladung gleichmäßig verteilt: K's Ladung halbiert sich, der Ausschlag nimmt ab und L erhält das gleiche Vorzeichen."),
          w("Çubuk K'ya {if:g == 0|K ile aynı|K'ye zıt} işaretli: K'nin yapraklarındaki yük {if:up == 1|büyür, açıklık artar|küçülür, açıklık azalır}.", "The rod has the {if:g == 0|same sign as K|opposite sign to K}: the charge on K's leaves {if:up == 1|grows and the separation increases|shrinks and the separation decreases}.", "Der Stab hat {if:g == 0|das gleiche Vorzeichen wie K|das entgegengesetzte Vorzeichen}: die Ladung auf K's Blättchen {if:up == 1|wächst, der Ausschlag nimmt zu|schrumpft, der Ausschlag nimmt ab}."),
          w("Tel kaldırılmış olduğu için L ile K arasında yük alışverişi yoktur; L'nin açıklığı değişmez.", "The wire has been removed, so no charge is exchanged between K and L; L's separation does not change.", "Der Draht ist entfernt, es wird keine Ladung zwischen K und L ausgetauscht; der Ausschlag von L ändert sich nicht."),
        ]),
      },
      { // k4 büyük zıt yüklü çubukla dokunma
        vars: { r: { values: [0, 1] }, g: { values: [0, 1] }, ...flags("a1", "a2", "a3"), s1: "if(r == 0, 1, -1)", s2: "if(g == 0, -s1, s1)", Q1: "-2 * s1", L: "Q1 + s2", up: "if(abs(L) > abs(Q1), 1, 0)", tr1: "if(a1 == 1, 1, 0)", tr2: sgn("a2", "-s1"), tr3: "if(a3 == up, 1, 0)" },
        statements: [
          st(L3("Dokunma sırasında yaprakların açıklığı {if:a1 == 1|önce azalıp sonra yeniden artar|yalnızca azalır}.", "During the contact the leaf separation {if:a1 == 1|first decreases and then increases again|only decreases}.", "Bei der Berührung {if:a1 == 1|nimmt der Ausschlag erst ab und dann wieder zu|nimmt der Ausschlag nur ab}."), "tr1"),
          st(L3("İşlem sonunda elektroskop {if:a2 == 0|pozitif (+)|negatif (−)} yüklüdür.", "At the end the electroscope is {if:a2 == 0|positively (+)|negatively (−)} charged.", "Am Ende ist das Elektroskop {if:a2 == 0|positiv (+)|negativ (−)} geladen."), "tr2"),
          st(L3("İkinci çubuk yaklaştırılırken yaprakların açıklığı {if:a3 == 1|artar|azalır}.", "While the second rod approaches, the leaf separation {if:a3 == 1|increases|decreases}.", "Während sich der zweite Stab nähert, {if:a3 == 1|nimmt der Blättchenausschlag zu|nimmt der Blättchenausschlag ab}."), "tr3"),
        ],
        figure: (v, f) => eskFig(f, { esk: [{ x: ESX, o: { yuk: sg$(rs(v)), aci: 25 } }], rods: [{ x: 38, L: 203, q: sg$(-rs(v)), sap: 40, et: FC(f, "büyük yüklü çubuk (dokunuyor)", "strongly charged rod (touching)", "stark geladener Stab (berührt)") }] }),
        text: X((w, l) => ({ tr: () => `${Adj("r", 1, "tr")} yüklü bir elektroskobun topuzuna, yükü elektroskobunkinden çok büyük ve ${adj("r", 0, "tr")} yüklü bir çubuk dokundurulup çekiliyor. Daha sonra {if:g == 0|aynı çubuk|ters işaretli yüklü başka bir çubuk} topuza dokundurulmadan yaklaştırılıyor. Buna göre,`, en: () => `A rod much more strongly charged than the electroscope and ${adj("r", 0, "en")} charged is touched to the knob of a ${adj("r", 1, "en")} charged electroscope and withdrawn. Afterwards {if:g == 0|the same rod|another rod with the opposite sign of charge} is brought near the knob without touching it. Accordingly,`, de: () => `Ein Stab, dessen Ladung viel größer als die des Elektroskops und ${adj("r", 0, "de")} ist, berührt den Knopf eines ${adj("r", 1, "de")} geladenen Elektroskops und wird weggenommen. Danach wird {if:g == 0|derselbe Stab|ein anderer, entgegengesetzt geladener Stab} dem Knopf genähert, ohne ihn zu berühren. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w("Zıt yüklü büyük çubuk önce elektroskobun yükünü nötrler (yapraklar kapanır), fazlası elektroskobu çubuğun işaretiyle yükler (yapraklar yeniden açılır).", "The strongly charged opposite rod first neutralises the electroscope (leaves close), the excess then charges it with the rod's sign (leaves open again).", "Der stark geladene Gegenstab neutralisiert zuerst das Elektroskop (Blättchen schließen sich), der Überschuss lädt es dann mit seinem Vorzeichen (Blättchen spreizen sich erneut)."),
          w("Çubuk çekilince elektroskop {if:r == 0|negatif (−)|pozitif (+)} yüklü kalır (çubuğun işareti).", "After the rod is withdrawn the electroscope stays {if:r == 0|negative (−)|positive (+)} (the sign of the rod).", "Nach dem Wegnehmen des Stabes bleibt das Elektroskop {if:r == 0|negativ (−)|positiv (+)} (Vorzeichen des Stabes)."),
          w("İkinci çubuk {if:g == 0|elektroskopla aynı|elektroskoba zıt} işaretli: yapraklardaki yük {if:up == 1|büyür, açıklık artar|küçülür, açıklık azalır}.", "The second rod has the {if:g == 0|same sign as the electroscope|opposite sign to the electroscope}: the leaf charge {if:up == 1|grows and the separation increases|shrinks and the separation decreases}.", "Der zweite Stab hat {if:g == 0|das gleiche Vorzeichen wie das Elektroskop|das entgegengesetzte Vorzeichen}: die Blättchenladung {if:up == 1|wächst, der Ausschlag nimmt zu|schrumpft, der Ausschlag nimmt ab}."),
        ]),
      },
      { // k5 parmakla boşaltma, sonra çubuk
        vars: { r: { values: [0, 1] }, g: { values: [0, 1] }, ...flags("a1", "a2", "a3"), s1: "if(r == 0, 1, -1)", s2: "if(g == 0, s1, -s1)", tr1: "if(a1 == 1, 1, 0)", tr2: sgn("a2", "s2"), tr3: "if(a3 == 1, 1, 0)" },
        statements: [
          st(L3("Parmak topuza dokunduğu anda yapraklar {if:a1 == 1|kapanır|açık kalır}.", "At the moment the finger touches the knob, the leaves {if:a1 == 1|close|stay apart}.", "Im Moment der Berührung des Knopfes mit dem Finger {if:a1 == 1|schließen sich die Blättchen|bleiben die Blättchen gespreizt}."), "tr1"),
          st(L3("Çubuk yaklaşırken yapraklarda {if:a2 == 0|pozitif (+)|negatif (−)} yük bulunur.", "While the rod approaches, the leaves carry {if:a2 == 0|positive (+)|negative (−)} charge.", "Während sich der Stab nähert, tragen die Blättchen {if:a2 == 0|positive (+)|negative (−)} Ladung."), "tr2"),
          st(L3("Çubuk uzaklaştırılınca yapraklar {if:a3 == 1|kapanır|açık kalır}.", "When the rod is taken away, the leaves {if:a3 == 1|close|stay apart}.", "Beim Entfernen des Stabes {if:a3 == 1|schließen sich die Blättchen|bleiben die Blättchen gespreizt}."), "tr3"),
        ],
        figure: (v, f) => eskFig(f, { esk: [{ x: ESX, o: { yuk: sg$(rs(v)), aci: 25 } }], rods: [{ x: 20, L: 90, q: sg$(v.g === 0 ? rs(v) : -rs(v)), sap: 25, et: FC(f, "ikinci çubuk (uzakta)", "second rod (far away)", "zweiter Stab (fern)") }], zemin: ESX }),
        text: X((w, l) => ({ tr: () => `${Adj("r", 1, "tr")} yüklü bir elektroskobun topuzuna parmakla dokunulup parmak çekiliyor. Sonra {if:g == 0|elektroskobun ilk yüküyle aynı|elektroskobun ilk yüküne zıt} işaretli yüklü bir çubuk, topuza dokundurulmadan yaklaştırılıyor ve ardından uzaklaştırılıyor. Buna göre,`, en: () => `The knob of a ${adj("r", 1, "en")} charged electroscope is touched with a finger and the finger is withdrawn. Then a rod charged with the {if:g == 0|same sign as the initial charge of the electroscope|opposite sign to the initial charge of the electroscope} is brought near the knob without touching it and then taken away. Accordingly,`, de: () => `Der Knopf eines ${adj("r", 1, "de")} geladenen Elektroskops wird mit dem Finger berührt, dann wird der Finger weggenommen. Danach wird dem Knopf ein Stab genähert, dessen Ladung {if:g == 0|gleichnamig|ungleichnamig} zur Anfangsladung des Elektroskops ist, ohne ihn zu berühren; anschließend wird er entfernt. Demnach gilt:` }[l]())),
        steps: X((w) => [
          w("Parmak topuza dokununca elektroskop topraklanır, yük toprağa gider, yapraklar kapanır; parmak çekilince elektroskop yüksüz kalır.", "When the finger touches the knob the electroscope is earthed, its charge goes to the earth and the leaves close; after the finger is withdrawn it stays uncharged.", "Berührt der Finger den Knopf, wird das Elektroskop geerdet, die Ladung fließt ab und die Blättchen schließen sich; nach dem Wegnehmen bleibt es ungeladen."),
          w("Yüksüz elektroskopa çubuk yaklaşınca yapraklar çubukla aynı işaretli yüklenir: {if:g == 0|{if:r == 0|(+)|(−)}|{if:r == 0|(−)|(+)}}.", "When the rod approaches the uncharged electroscope the leaves take the rod's sign: {if:g == 0|{if:r == 0|(+)|(−)}|{if:r == 0|(−)|(+)}}.", "Nähert sich der Stab dem ungeladenen Elektroskop, nehmen die Blättchen sein Vorzeichen an: {if:g == 0|{if:r == 0|(+)|(−)}|{if:r == 0|(−)|(+)}}."),
          w("Çubuk uzaklaşınca etki biter; elektroskopta net yük olmadığı için yapraklar kapanır.", "When the rod leaves the induction ends; the electroscope has no net charge, so the leaves close.", "Entfernt sich der Stab, endet die Influenz; das Elektroskop hat keine Nettoladung, die Blättchen schließen sich."),
        ]),
      },
    ],
  });

})();
