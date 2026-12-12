// FİZİK · elektrostatik (10) ve ısı (9) — aile-14 kalıpları (K14 parti 11, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız benzetimle (tools/solvers-aile14.js: küre dokunma/topraklama durum makinesi) yeniden hesaplar.
//   Aile "dokunma-topraklama" (iletken küreler + toprak): kolay, zor, açık uçlu
//   Aile "etki-ayirma-kure" (etkiyle ayrılan küre çifti): kolay, zor, açık uçlu
//   Aile "elektron-gecisi" (dokunma/topraklamada geçen elektron sayısı): kolay, zor, açık uçlu
//   Isı (9, açık uçlu): ısıl denge, kaynama-buharlaşma, ısı-sıcaklık-iç enerji
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC, L3 } = QB.ORTAK;
  const { kureFig } = QB.ORTAK;
  const U = (b) => L3(b, b, b);   // birim: {tr, en, de} nesnesi

  // şekil etiketi: işaret + değişken + birim; sg: +1, −1, 0 (nötr)
  const lab = (f, ad, sg) => (sg === 0 ? FC(f, "nötr", "neutral", "neutral") : (sg > 0 ? "+" : "−") + f.$(ad) + " μC");

  // etki şekli: K–L birbirine değen yüksüz iletken çift + yüklü çubuk (rod: +1/−1; sol: çubuk soldaki küreye yakın);
  // extras: çiftin yanındaki ek küreler [{q, lab, et}] (çubuğun karşı tarafında dizilir)
  function etkiFig(f, o) {
    const R = 24, Y = 52, s = f.svg(340, 132);
    const kx = o.sol ? 92 : 190, lx = kx + 2 * R;
    const rodx = o.sol ? 6 : lx + R + 8;
    const yakin = o.rod > 0 ? "−" : "+", uzak = o.rod > 0 ? "+" : "−";  // çubuğa yakın küre çubuğun zıt işaretini alır
    const kq = o.sol ? yakin : uzak, lq = o.sol ? uzak : yakin;
    s.add(f.yukluKure(kx, Y, R, kq, { et: "K", ayak: 24 }), f.yukluKure(lx, Y, R, lq, { et: "L", ayak: 24 }));
    s.add(f.yukluCubuk(rodx, Y, 56, o.rod > 0 ? "+" : "−", { sap: 14 }));
    (o.extras || []).forEach((e, i) => {
      const x = o.sol ? 214 + 64 * i : 62 + 64 * i;
      s.add(f.yukluKure(x, Y, R, e.q, { et: e.et, ayak: 24 }), f.text(x, 118, e.lab));
    });
    return s;
  }

  // ======================= AİLE A: dokunma + topraklama (iletken küreler) =======================
  const AILE_A = "dokunma-topraklama";

  // ---------- A1) KOLAY: dokunma ile topraklama sırası ----------
  {
    QB.add({
      id: "fiz10-kure-dokunma-sonra-topraklama", subject: "fizik", topic: "elektrostatik", grade: 10, level: 1,
      aile: AILE_A, unit: U("μC"),
      scenarios: [
        { // k1 iki küre (+,+); dokunma, sonra K topraklanır; L sorulur
          vars: { a: { values: [8, 12, 16, 20, 24] }, b: { values: [4, 8, 12, 16] } },
          where: "a != b",
          answer: "(a + b) / 2",
          distractors: ["a + b", "a", "b", "abs(a - b) / 2", "(a + b) / 4"],
          figure: (v, f) => kureFig(f, [{ x: 90, q: "+", et: "K", lab: lab(f, "a", 1) }, { x: 250, q: "+", et: "L", lab: lab(f, "b", 1) }], { zemin: 0 }),
          text: X((w) => w("Yalıtkan ayaklar üzerindeki özdeş iletken K ve L kürelerinin yükleri +{a} μC ve +{b} μC'tur. Küreler birbirine dokundurulup ayrılıyor; ardından K küresi iletken bir telle topraklanıyor (şekilde tel, topraklama bağlantısını gösterir). Buna göre L küresinin son yükü kaç μC'tur?",
            "The identical conducting spheres K and L on insulating stands carry +{a} μC and +{b} μC. They are touched together and separated; then sphere K is earthed with a conducting wire (the wire in the figure shows the earth connection). What is the final charge of sphere L, in μC?",
            "Die gleichen leitenden Kugeln K und L auf isolierenden Ständern tragen +{a} μC und +{b} μC. Sie werden in Kontakt gebracht und getrennt; danach wird die Kugel K mit einem leitenden Draht geerdet (der Draht in der Abbildung zeigt die Erdverbindung). Wie groß ist die Endladung der Kugel L in μC?")),
          steps: X((w) => [
            w("Önce dokunma: toplam yük {=a+b} μC, özdeş küreler arasında eşit paylaşılır; her biri {=(a+b)/2} μC olur.", "First the touch: the total charge {=a+b} μC is shared equally between the identical spheres; each gets {=(a+b)/2} μC.", "Zuerst der Kontakt: Die Gesamtladung {=a+b} μC wird auf die gleichen Kugeln gleichmäßig verteilt; jede erhält {=(a+b)/2} μC."),
            w("Sonra yalnız K topraklanıyor: K'nin yükü toprağa boşalır (0 olur), L ayrı olduğu için etkilenmez.", "Then only K is earthed: its charge flows to the earth (becomes 0); L is separate and unaffected.", "Dann wird nur K geerdet: Ihre Ladung fließt zur Erde ab (wird 0); L ist getrennt und bleibt unverändert."),
            w("L'nin son yükü = {=(a+b)/2} μC.", "Final charge of L = {=(a+b)/2} μC.", "Endladung von L = {=(a+b)/2} μC."),
          ]),
        },
        { // k2 iki küre (−,−); L topraklanır (parmakla), K sorulur
          vars: { a: { values: [8, 12, 16, 20] }, b: { values: [4, 8, 12, 16, 24] } },
          where: "a != b",
          answer: "-(a + b) / 2",
          distractors: ["-(a + b)", "-a", "-b", "-(a + b) / 4", "-abs(a - b) / 2"],
          figure: (v, f) => kureFig(f, [{ x: 90, q: "−", et: "K", lab: lab(f, "a", -1) }, { x: 250, q: "−", et: "L", lab: lab(f, "b", -1) }], { zemin: 1 }),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinin yükleri −{a} μC ve −{b} μC'tur. Küreler dokundurulup ayrılıyor; sonra L küresine, eli topraklı bir öğrenci parmağıyla dokunuyor (L topraklanır) ve çekiliyor. Buna göre K küresinin son yükü kaç μC'tur?",
            "The identical conducting spheres K and L on insulating stands carry −{a} μC and −{b} μC. They are touched and separated; then a student whose hand is earthed touches sphere L with a finger (L is earthed) and withdraws. What is the final charge of sphere K, in μC?",
            "Die gleichen leitenden Kugeln K und L auf isolierenden Ständern tragen −{a} μC und −{b} μC. Sie werden in Kontakt gebracht und getrennt; danach berührt eine Schülerin mit geerdeter Hand die Kugel L mit dem Finger (L wird geerdet) und zieht ihn zurück. Wie groß ist die Endladung der Kugel K in μC?")),
          steps: X((w) => [
            w("Dokunma: toplam yük −{=a+b} μC eşit paylaşılır; her küre −{=(a+b)/2} μC olur.", "Touch: the total charge −{=a+b} μC is shared equally; each sphere gets −{=(a+b)/2} μC.", "Kontakt: Die Gesamtladung −{=a+b} μC wird gleichmäßig verteilt; jede Kugel erhält −{=(a+b)/2} μC."),
            w("Parmakla L topraklanınca yalnız L'nin yükü boşalır; K ayrı olduğu için yükünü korur.", "When L is earthed with a finger only L's charge is discharged; K is separate and keeps its charge.", "Beim Erden von L mit dem Finger entlädt sich nur L; K ist getrennt und behält ihre Ladung."),
            w("K'nin son yükü = −{=(a+b)/2} μC.", "Final charge of K = −{=(a+b)/2} μC.", "Endladung von K = −{=(a+b)/2} μC."),
          ]),
        },
        { // k3 zıt işaretli (+K, −L), K topraklanır, L sorulur
          vars: { a: { values: [16, 20, 24, 28, 32] }, b: { values: [4, 8, 12] } },
          where: "a > b",
          answer: "(a - b) / 2",
          distractors: ["(a + b) / 2", "a - b", "a / 2", "b / 2", "(a - b) / 4"],
          figure: (v, f) => kureFig(f, [{ x: 90, q: "+", et: "K", lab: lab(f, "a", 1) }, { x: 250, q: "−", et: "L", lab: lab(f, "b", -1) }], { zemin: 0 }),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinin yükleri +{a} μC ve −{b} μC'tur. Küreler birbirine dokundurulup ayrılıyor, ardından K küresi topraklanıyor (şekil). Buna göre L küresinin son yükü kaç μC'tur?",
            "The identical conducting spheres K and L on insulating stands carry +{a} μC and −{b} μC. They are touched together and separated, then sphere K is earthed (figure). What is the final charge of sphere L, in μC?",
            "Die gleichen leitenden Kugeln K und L auf isolierenden Ständern tragen +{a} μC und −{b} μC. Sie werden in Kontakt gebracht und getrennt, danach wird die Kugel K geerdet (Abbildung). Wie groß ist die Endladung der Kugel L in μC?")),
          steps: X((w) => [
            w("Zıt işaretli yükler dokunmada kısmen birbirini yok eder: toplam = {a} + (−{b}) = {=a-b} μC; eşit paylaşılınca her küre {=(a-b)/2} μC olur.", "Opposite charges partly cancel on touching: total = {a} + (−{b}) = {=a-b} μC; shared equally, each sphere gets {=(a-b)/2} μC.", "Entgegengesetzte Ladungen heben sich beim Kontakt teilweise auf: Summe = {a} + (−{b}) = {=a-b} μC; gleichmäßig verteilt erhält jede Kugel {=(a-b)/2} μC."),
            w("Topraklanan yalnız K'dir; L'nin yükü değişmez: {=(a-b)/2} μC.", "Only K is earthed; L's charge does not change: {=(a-b)/2} μC.", "Nur K wird geerdet; die Ladung von L ändert sich nicht: {=(a-b)/2} μC."),
          ]),
        },
        { // k4 üç küre; K–L dokunur, M topraklanır (dokunmamış); L sorulur
          vars: { a: { values: [8, 12, 16, 20, 24] }, b: { values: [4, 8, 12, 16] }, c: { values: [4, 8, 12, 16] } },
          where: "a != b",
          answer: "(a + b) / 2",
          distractors: ["(a + b - c) / 2", "(a + b - c) / 3", "a + b", "(a + b) / 4", "b / 2"],
          figure: (v, f) => kureFig(f, [{ x: 60, q: "+", et: "K", lab: lab(f, "a", 1) }, { x: 170, q: "+", et: "L", lab: lab(f, "b", 1) }, { x: 280, q: "−", et: "M", lab: lab(f, "c", -1) }], { zemin: 2 }),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K, L ve M kürelerinin yükleri sırasıyla +{a} μC, +{b} μC ve −{c} μC'tur. Yalnız K ile L dokundurulup ayrılıyor; sonra M küresi topraklanıyor (şekil). Buna göre L küresinin son yükü kaç μC'tur?",
            "The identical conducting spheres K, L and M on insulating stands carry +{a} μC, +{b} μC and −{c} μC respectively. Only K and L are touched together and separated; then sphere M is earthed (figure). What is the final charge of sphere L, in μC?",
            "Die gleichen leitenden Kugeln K, L und M auf isolierenden Ständern tragen +{a} μC, +{b} μC bzw. −{c} μC. Nur K und L werden in Kontakt gebracht und getrennt; danach wird die Kugel M geerdet (Abbildung). Wie groß ist die Endladung der Kugel L in μC?")),
          steps: X((w) => [
            w("M, K ve L ile hiç dokunmadı; topraklanması K ve L'nin yüklerini etkilemez.", "M never touched K or L; earthing it does not affect the charges of K and L.", "M hat K und L nie berührt; ihre Erdung beeinflusst die Ladungen von K und L nicht."),
            w("K–L dokunması: toplam {=a+b} μC eşit paylaşılır; L'nin yükü {=(a+b)/2} μC olur.", "K–L touch: the total {=a+b} μC is shared equally; L gets {=(a+b)/2} μC.", "K–L-Kontakt: Die Summe {=a+b} μC wird gleichmäßig verteilt; L erhält {=(a+b)/2} μC."),
          ]),
        },
        { // k5 üç küre, sıra ters: önce ortadaki L topraklanır, sonra K ile dokunur; K sorulur
          vars: { a: { values: [12, 16, 20, 24, 28] }, b: { values: [8, 12, 16, 20] }, c: { values: [4, 8, 12, 16] } },
          where: "a != b",
          answer: "a / 2",
          distractors: ["(a + b) / 2", "a", "(a + b) / 4", "(a + b + c) / 3", "b / 2"],
          figure: (v, f) => kureFig(f, [{ x: 60, q: "+", et: "K", lab: lab(f, "a", 1) }, { x: 170, q: "+", et: "L", lab: lab(f, "b", 1) }, { x: 280, q: "+", et: "M", lab: lab(f, "c", 1) }], { zemin: 1 }),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K, L ve M kürelerinin yükleri sırasıyla +{a} μC, +{b} μC ve +{c} μC'tur. Önce L küresi topraklanıp toprak bağlantısı kesiliyor; ardından yalnız K ile L dokundurulup ayrılıyor (şekil başlangıç durumunu ve topraklanacak küreyi gösterir). Buna göre K küresinin son yükü kaç μC'tur?",
            "The identical conducting spheres K, L and M on insulating stands carry +{a} μC, +{b} μC and +{c} μC respectively. First sphere L is earthed and the earth connection is removed; then only K and L are touched together and separated (the figure shows the initial state and the sphere to be earthed). What is the final charge of sphere K, in μC?",
            "Die gleichen leitenden Kugeln K, L und M auf isolierenden Ständern tragen +{a} μC, +{b} μC bzw. +{c} μC. Zuerst wird die Kugel L geerdet und die Erdverbindung entfernt; danach werden nur K und L in Kontakt gebracht und getrennt (die Abbildung zeigt den Anfangszustand und die zu erdende Kugel). Wie groß ist die Endladung der Kugel K in μC?")),
          steps: X((w) => [
            w("L topraklanınca yükü toprağa boşalır: L = 0 olur.", "Earthing discharges L: L = 0.", "Durch die Erdung entlädt sich L: L = 0."),
            w("K ({a} μC) ile 0 yüklü L dokunuyor: toplam {a} μC eşit paylaşılır, K = {a} / 2 = {=a/2} μC. M'nin yükü sonucu etkilemez.", "K ({a} μC) touches the uncharged L: the total {a} μC is shared equally, K = {a} / 2 = {=a/2} μC. The charge of M does not matter.", "K ({a} μC) berührt die ungeladene L: Die Summe {a} μC wird gleichmäßig verteilt, K = {a} / 2 = {=a/2} μC. Die Ladung von M spielt keine Rolle."),
          ]),
        },
      ],
    });
  }

  // ---------- A2) ZOR: üç küre, dokunma ve topraklama dizisi ----------
  {
    const ucFig = (f, a, b, c) => kureFig(f, [{ x: 60, q: a[0], et: "K", lab: a[1] }, { x: 170, q: b[0], et: "L", lab: b[1] }, { x: 280, q: c[0], et: "M", lab: c[1] }]);
    QB.add({
      id: "fiz10-kure-topraklama-uc-adim", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
      aile: AILE_A, unit: U("μC"),
      scenarios: [
        { // k1 (+,+,+): T(K,L), G(K), T(L,M) → M
          vars: { a: { values: [8, 12, 16, 20] }, b: { values: [4, 8, 12, 16] }, c: { values: [4, 8, 12, 16, 20] } },
          answer: "(a + b + 2 * c) / 4",
          distractors: ["(a + b + c) / 3", "(a + b) / 4", "(a + b + c) / 2", "c / 2", "(a + b + c) / 4"],
          figure: (v, f) => ucFig(f, ["+", lab(f, "a", 1)], ["+", lab(f, "b", 1)], ["+", lab(f, "c", 1)]),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K, L ve M kürelerinin başlangıç yükleri şekilde verilmiştir. Sırasıyla şu işlemler yapılıyor: (1) K ile L dokundurulup ayrılıyor, (2) K küresi topraklanıp toprak bağlantısı kesiliyor, (3) L ile M dokundurulup ayrılıyor. Buna göre M küresinin son yükü kaç μC'tur?",
            "The initial charges of the identical conducting spheres K, L and M on insulating stands are given in the figure. The following steps are carried out in order: (1) K and L are touched and separated, (2) sphere K is earthed and the earth connection is removed, (3) L and M are touched and separated. What is the final charge of sphere M, in μC?",
            "Die Anfangsladungen der gleichen leitenden Kugeln K, L und M auf isolierenden Ständern sind in der Abbildung angegeben. Nacheinander geschieht: (1) K und L werden in Kontakt gebracht und getrennt, (2) die Kugel K wird geerdet und die Erdverbindung entfernt, (3) L und M werden in Kontakt gebracht und getrennt. Wie groß ist die Endladung der Kugel M in μC?")),
          steps: X((w) => [
            w("(1) K–L: toplam {=a+b} μC eşit paylaşılır; K = L = {=(a+b)/2} μC.", "(1) K–L: the total {=a+b} μC is shared equally; K = L = {=(a+b)/2} μC.", "(1) K–L: Die Summe {=a+b} μC wird gleichmäßig verteilt; K = L = {=(a+b)/2} μC."),
            w("(2) K topraklanınca yükü boşalır (K = 0); L yine {=(a+b)/2} μC.", "(2) Earthing empties K (K = 0); L still has {=(a+b)/2} μC.", "(2) Die Erdung entlädt K (K = 0); L hat weiterhin {=(a+b)/2} μC."),
            w("(3) L–M: toplam {=(a+b)/2} + {c} = {=(a+b)/2+c} μC eşit paylaşılır; M = {=((a+b)/2+c)/2} μC.", "(3) L–M: the total {=(a+b)/2} + {c} = {=(a+b)/2+c} μC is shared equally; M = {=((a+b)/2+c)/2} μC.", "(3) L–M: Die Summe {=(a+b)/2} + {c} = {=(a+b)/2+c} μC wird gleichmäßig verteilt; M = {=((a+b)/2+c)/2} μC."),
          ]),
        },
        { // k2 (−,+,−): T(K,L), G(L), T(K,M) → K
          vars: { a: { values: [4, 8, 12] }, b: { values: [16, 20, 24, 28] }, c: { values: [4, 8] } },
          where: "b - a - 2 * c > 0",
          answer: "(b - a - 2 * c) / 4",
          distractors: ["(b - a) / 4", "(b - a - c) / 2", "(b - a - c) / 4", "(b - a) / 2", "(b + a - 2 * c) / 4"],
          figure: (v, f) => ucFig(f, ["−", lab(f, "a", -1)], ["+", lab(f, "b", 1)], ["−", lab(f, "c", -1)]),
          text: X((w) => w("Bir deneyde, yalıtkan ayaklar üzerindeki üç özdeş iletken kürenin yükleri şekildeki gibidir. Önce K ve L küreleri değdirilip birbirinden uzaklaştırılıyor. Daha sonra L küresine topraklanmış bir tel değdirilip tel geri çekiliyor. En son K küresi M küresiyle temas ettirilip ayrılıyor. K küresinin yükü sonunda kaç μC olur?",
            "In an experiment, three identical conducting spheres on insulating stands carry the charges shown in the figure. First K and L are brought into contact and moved apart. Then an earthed wire touches sphere L and is withdrawn. Finally sphere K is put in contact with sphere M and separated. How many μC does sphere K carry at the end?",
            "Bei einem Versuch tragen drei gleiche leitende Kugeln auf isolierenden Ständern die Ladungen aus der Abbildung. Zuerst werden K und L in Kontakt gebracht und wieder getrennt. Dann berührt ein geerdeter Draht die Kugel L und wird zurückgezogen. Zuletzt wird die Kugel K mit der Kugel M in Kontakt gebracht und getrennt. Wie viele μC trägt die Kugel K am Ende?")),
          steps: X((w) => [
            w("(1) K–L: toplam −{a} + {b} = {=b-a} μC eşit paylaşılır; K = L = {=(b-a)/2} μC.", "(1) K–L: the total −{a} + {b} = {=b-a} μC is shared equally; K = L = {=(b-a)/2} μC.", "(1) K–L: Die Summe −{a} + {b} = {=b-a} μC wird gleichmäßig verteilt; K = L = {=(b-a)/2} μC."),
            w("(2) L topraklanınca L = 0 olur; K yine {=(b-a)/2} μC.", "(2) Earthing L makes L = 0; K still has {=(b-a)/2} μC.", "(2) Durch die Erdung wird L = 0; K hat weiterhin {=(b-a)/2} μC."),
            w("(3) K–M: toplam {=(b-a)/2} + (−{c}) = {=(b-a)/2-c} μC eşit paylaşılır; K = {=((b-a)/2-c)/2} μC.", "(3) K–M: the total {=(b-a)/2} + (−{c}) = {=(b-a)/2-c} μC is shared equally; K = {=((b-a)/2-c)/2} μC.", "(3) K–M: Die Summe {=(b-a)/2} + (−{c}) = {=(b-a)/2-c} μC wird gleichmäßig verteilt; K = {=((b-a)/2-c)/2} μC."),
          ]),
        },
        { // k3 (+,−,+): G(L), T(L,K), T(L,M) → M
          vars: { a: { values: [8, 12, 16, 20, 24] }, b: { values: [4, 8, 12] }, c: { values: [4, 8, 12, 16] } },
          answer: "(a + 2 * c) / 4",
          distractors: ["(a + c) / 2", "(a + c) / 4", "(a - b + c) / 3", "(a + 2 * c - b) / 4", "(a + b + c) / 3"],
          figure: (v, f) => ucFig(f, ["+", lab(f, "a", 1)], ["−", lab(f, "b", -1)], ["+", lab(f, "c", 1)]),
          text: X((w) => w("Şekildeki özdeş iletken K, L ve M küreleri yalıtkan ayaklıdır. L küresi bir kez topraklanıp toprak bağlantısı kaldırılıyor. Bundan sonra L küresi önce K'ye, ardından M'ye dokundurulup her seferinde ayrılıyor. Yük hesabında M küresinin son yükü kaç μC bulunur?",
            "The identical conducting spheres K, L and M in the figure stand on insulating supports. Sphere L is earthed once and the earth connection is then removed. After that, L is touched first to K and then to M, and separated each time. What final charge does sphere M carry, in μC?",
            "Die gleichen leitenden Kugeln K, L und M in der Abbildung stehen auf isolierenden Stützen. Die Kugel L wird einmal geerdet und die Erdverbindung danach entfernt. Anschließend wird L zuerst mit K und dann mit M in Kontakt gebracht und jedes Mal getrennt. Welche Endladung trägt die Kugel M in μC?")),
          steps: X((w) => [
            w("(1) L topraklanınca L = 0 olur; başlangıçtaki −{b} μC sonucu etkilemez.", "(1) Earthing makes L = 0; the initial −{b} μC does not matter.", "(1) Durch die Erdung wird L = 0; die anfänglichen −{b} μC spielen keine Rolle."),
            w("(2) L–K: toplam {a} μC eşit paylaşılır; K = L = {=a/2} μC.", "(2) L–K: the total {a} μC is shared equally; K = L = {=a/2} μC.", "(2) L–K: Die Summe {a} μC wird gleichmäßig verteilt; K = L = {=a/2} μC."),
            w("(3) L–M: toplam {=a/2} + {c} = {=a/2+c} μC eşit paylaşılır; M = {=(a/2+c)/2} μC.", "(3) L–M: the total {=a/2} + {c} = {=a/2+c} μC is shared equally; M = {=(a/2+c)/2} μC.", "(3) L–M: Die Summe {=a/2} + {c} = {=a/2+c} μC wird gleichmäßig verteilt; M = {=(a/2+c)/2} μC."),
          ]),
        },
        { // k4 (+,+,nötr): T(K,L), T(L,M), G(L), T(L,K) → L
          vars: { a: { values: [8, 12, 16, 20, 24] }, b: { values: [4, 8, 12, 16] } },
          answer: "(a + b) / 4",
          distractors: ["(a + b) / 2", "(a + b) / 3", "(a + b) / 8", "a / 4", "(a + b) / 6"],
          figure: (v, f) => ucFig(f, ["+", lab(f, "a", 1)], ["+", lab(f, "b", 1)], ["", lab(f, "", 0)]),
          text: X((w) => w("M küresi yüksüz olan şekildeki özdeş iletken küreler yalıtkan ayaklıdır. Sırayla: K–L temas ettirilip ayrılıyor; L–M temas ettirilip ayrılıyor; L küresi topraklanıp bağlantı kesiliyor; son olarak L, bir kez daha K ile temas ettirilip ayrılıyor. Bu işlemlerin sonunda L küresinde kaç μC yük kalır?",
            "The identical conducting spheres in the figure stand on insulating supports; sphere M is uncharged. In order: K and L touch and separate; L and M touch and separate; sphere L is earthed and the connection removed; finally L touches K once more and they separate. How many μC remain on sphere L at the end?",
            "Die gleichen leitenden Kugeln in der Abbildung stehen auf isolierenden Stützen; die Kugel M ist ungeladen. Der Reihe nach: K und L berühren sich und werden getrennt; L und M berühren sich und werden getrennt; die Kugel L wird geerdet und die Verbindung entfernt; zuletzt berührt L die Kugel K noch einmal und beide werden getrennt. Wie viele μC bleiben am Ende auf der Kugel L?")),
          steps: X((w) => [
            w("(1) K–L: toplam {=a+b} μC eşit paylaşılır; K = L = {=(a+b)/2} μC.", "(1) K–L: the total {=a+b} μC is shared equally; K = L = {=(a+b)/2} μC.", "(1) K–L: Die Summe {=a+b} μC wird gleichmäßig verteilt; K = L = {=(a+b)/2} μC."),
            w("(2) L–M: {=(a+b)/2} μC ile yüksüz M paylaşır; L = M = {=(a+b)/4} μC.", "(2) L–M: {=(a+b)/2} μC is shared with the uncharged M; L = M = {=(a+b)/4} μC.", "(2) L–M: {=(a+b)/2} μC werden mit der ungeladenen M geteilt; L = M = {=(a+b)/4} μC."),
            w("(3) L topraklanınca L = 0; K hâlâ {=(a+b)/2} μC.", "(3) Earthing makes L = 0; K still has {=(a+b)/2} μC.", "(3) Durch die Erdung wird L = 0; K hat weiterhin {=(a+b)/2} μC."),
            w("(4) L–K: toplam {=(a+b)/2} μC eşit paylaşılır; L = {=(a+b)/4} μC.", "(4) L–K: the total {=(a+b)/2} μC is shared equally; L = {=(a+b)/4} μC.", "(4) L–K: Die Summe {=(a+b)/2} μC wird gleichmäßig verteilt; L = {=(a+b)/4} μC."),
          ]),
        },
        { // k5 (+,nötr,+): T(K,L), G(L), T(L,M), T(K,M) → K
          vars: { a: { values: [8, 12, 16, 20, 24] }, c: { values: [4, 8, 12, 16, 20] } },
          answer: "(a + c) / 4",
          distractors: ["(a + c) / 2", "(a + c) / 3", "(a + c) / 8", "a / 4", "c / 4"],
          figure: (v, f) => ucFig(f, ["+", lab(f, "a", 1)], ["", lab(f, "", 0)], ["+", lab(f, "c", 1)]),
          text: X((w) => w("Yüksüz L küresi ile yüklü K ve M küreleri (özdeş, iletken, yalıtkan ayaklı) şekilde görülüyor. Yük aktarımı şöyle yapılıyor: K, L'ye değdirilip çekiliyor; L topraklanıp tekrar yalıtılıyor; L, M'ye değdirilip çekiliyor; en sonunda K ile M değdirilip ayrılıyor. K küresinin son yükü kaç μC'tur?",
            "The figure shows an uncharged sphere L and charged spheres K and M (identical, conducting, on insulating stands). Charge is moved as follows: K touches L and is withdrawn; L is earthed and insulated again; L touches M and is withdrawn; finally K and M touch and separate. What is the final charge of sphere K, in μC?",
            "Die Abbildung zeigt die ungeladene Kugel L und die geladenen Kugeln K und M (gleich, leitend, auf isolierenden Ständern). Die Ladung wird so verschoben: K berührt L und wird zurückgezogen; L wird geerdet und wieder isoliert; L berührt M und wird zurückgezogen; zuletzt berühren sich K und M und werden getrennt. Wie groß ist die Endladung der Kugel K in μC?")),
          steps: X((w) => [
            w("(1) K–L: {a} μC yüksüz L ile paylaşılır; K = L = {=a/2} μC.", "(1) K–L: {a} μC is shared with the uncharged L; K = L = {=a/2} μC.", "(1) K–L: {a} μC werden mit der ungeladenen L geteilt; K = L = {=a/2} μC."),
            w("(2) L topraklanınca L = 0; K hâlâ {=a/2} μC.", "(2) Earthing makes L = 0; K still has {=a/2} μC.", "(2) Durch die Erdung wird L = 0; K hat weiterhin {=a/2} μC."),
            w("(3) L–M: {c} μC ile 0 paylaşılır; L = M = {=c/2} μC.", "(3) L–M: {c} μC is shared with 0; L = M = {=c/2} μC.", "(3) L–M: {c} μC werden mit 0 geteilt; L = M = {=c/2} μC."),
            w("(4) K–M: toplam {=a/2} + {=c/2} = {=(a+c)/2} μC eşit paylaşılır; K = {=(a+c)/4} μC.", "(4) K–M: the total {=a/2} + {=c/2} = {=(a+c)/2} μC is shared equally; K = {=(a+c)/4} μC.", "(4) K–M: Die Summe {=a/2} + {=c/2} = {=(a+c)/2} μC wird gleichmäßig verteilt; K = {=(a+c)/4} μC."),
          ]),
        },
      ],
    });
  }


  // ---------- A3) AÇIK UÇLU: dokunma, topraklama, elektron yönü ----------
  {
    const ucFig = (f, a, b, c) => kureFig(f, [{ x: 60, q: a[0], et: "K", lab: a[1] }, { x: 170, q: b[0], et: "L", lab: b[1] }, { x: 280, q: c[0], et: "M", lab: c[1] }]);
    const SIRA = X((w) => w("(1) K ile L dokundurulup ayrılıyor; (2) L küresi topraklanıp toprak bağlantısı kesiliyor; (3) L ile M dokundurulup ayrılıyor.",
      "(1) K and L are touched and separated; (2) sphere L is earthed and the earth connection is removed; (3) L and M are touched and separated.",
      "(1) K und L werden in Kontakt gebracht und getrennt; (2) die Kugel L wird geerdet und die Erdverbindung entfernt; (3) L und M werden in Kontakt gebracht und getrennt."));
    const sec = (tr, en, de) => L3(tr, en, de);
    QB.add({
      id: "yazili-kure-topraklama-dokunma-dizisi", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
      aile: AILE_A, type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: U("μC"), answer: "h", decimals: 0,
          text: L3("(1) işleminden sonra K ve L kürelerinin her birinin yükü kaç μC'tur? (İşaretiyle yazınız.)", "After step (1), what is the charge of each of the spheres K and L, in μC? (Give the sign.)", "Wie groß ist nach Schritt (1) die Ladung jeder der Kugeln K und L in μC? (Mit Vorzeichen angeben.)"),
          solution: L3("Dokunmada toplam yük korunur ve özdeş kürelerde eşit paylaşılır: her biri {h} μC olur.", "On touching, the total charge is conserved and shared equally between identical spheres: each gets {h} μC.", "Beim Kontakt bleibt die Gesamtladung erhalten und wird auf gleiche Kugeln gleichmäßig verteilt: jede erhält {h} μC.") },
        { kind: "select", points: 1,
          text: L3("(2) işleminde L küresi topraklandığı anda elektronların hareketi için hangisi doğrudur?", "Which statement about the motion of electrons is correct at the moment L is earthed in step (2)?", "Welche Aussage über die Bewegung der Elektronen ist richtig, wenn L in Schritt (2) geerdet wird?"),
          options: [sec("Elektronlar L'den toprağa geçer.", "Electrons flow from L to the earth.", "Elektronen fließen von L zur Erde."), sec("Elektronlar topraktan L'ye geçer.", "Electrons flow from the earth to L.", "Elektronen fließen von der Erde zu L."), sec("Elektron akışı olmaz.", "No electrons flow.", "Es fließen keine Elektronen.")],
          answer: "d",
          solution: L3("L, (1) sonunda {if:d == 1|negatif yüklüdür (elektron fazlası var); fazla elektronlar toprağa geçer|pozitif yüklüdür (elektron eksiği var); toprak L'ye elektron verir}.", "After (1), L is {if:d == 1|negatively charged (excess electrons); the excess electrons flow to the earth|positively charged (electron deficit); the earth supplies electrons to L}.", "Nach (1) ist L {if:d == 1|negativ geladen (Elektronenüberschuss); die überschüssigen Elektronen fließen zur Erde ab|positiv geladen (Elektronenmangel); die Erde liefert Elektronen an L}.") },
        { kind: "number", points: 2, unit: U("μC"), answer: "mf", decimals: 0,
          text: L3("(3) işleminden sonra M küresinin yükü kaç μC'tur? (İşaretiyle yazınız.)", "After step (3), what is the charge of sphere M, in μC? (Give the sign.)", "Wie groß ist nach Schritt (3) die Ladung der Kugel M in μC? (Mit Vorzeichen angeben.)"),
          solution: L3("(2)'de topraklanan L'nin yükü 0 olmuştur. M, {mq} μC'luk yükünü 0 yüklü L ile eşit paylaşır: M = {mq} / 2 = {mf} μC.", "Earthed in (2), L has charge 0. M shares its {mq} μC equally with the uncharged L: M = {mq} / 2 = {mf} μC.", "Die in (2) geerdete L hat die Ladung 0. M teilt ihre {mq} μC gleichmäßig mit der ungeladenen L: M = {mq} / 2 = {mf} μC.") },
        { kind: "text", points: 3,
          text: L3("L küresinin topraklanması K küresinin yükünü değiştirir mi? Yük korunumu ve K'nin durumunu dikkate alarak açıklayınız; ayrıca K'nin son yükünü yazınız.", "Does earthing L change the charge of K? Explain, using conservation of charge and K's situation, and state K's final charge.", "Ändert die Erdung von L die Ladung von K? Erkläre mit Ladungserhaltung und der Lage von K und gib die Endladung von K an."),
          model: L3("K, (1)'den sonra L'den ayrılmıştır ve toprakla ya da L ile bir bağlantısı yoktur; bu yüzden L'den toprağa ya da topraktan L'ye geçen elektronlar K'nin yükünü etkilemez. K'nin yükü (1)'deki değerinde, {h} μC olarak kalır. Yük korunumu yalnız birbiriyle iletken bağlantısı kuran cisimler için geçerlidir: L, toprakla bir sistem oluşturur.", "After (1), K is separated from L and has no connection to the earth or to L, so electrons flowing between L and the earth do not affect K's charge. K keeps its value from (1), {h} μC. Conservation of charge applies to bodies that are connected by a conductor: L and the earth form one system.", "Nach (1) ist K von L getrennt und weder mit der Erde noch mit L verbunden; Elektronen, die zwischen L und der Erde fließen, ändern die Ladung von K also nicht. K behält den Wert aus (1), {h} μC. Die Ladungserhaltung gilt für Körper, die leitend verbunden sind: L bildet mit der Erde ein System."),
          rubric: [
            { points: 1, text: L3("K'nin yükünün değişmediğini belirtir.", "States that K's charge does not change.", "Gibt an, dass sich die Ladung von K nicht ändert.") },
            { points: 1, text: L3("Nedenini K'nin L'den ayrılmış, topraklanmamış olmasıyla açıklar.", "Explains the reason: K is separated from L and not earthed.", "Begründet: K ist von L getrennt und nicht geerdet.") },
            { points: 1, text: L3("K'nin son yükünü (1)'deki değer olarak doğru yazar.", "Gives K's final charge correctly as the value from (1).", "Gibt die Endladung von K richtig als den Wert aus (1) an.") },
          ] },
      ],
      scenarios: [
        { // k1 (+,+,+)
          vars: { a: { values: [8, 12, 16, 20] }, b: { values: [4, 8, 12, 16] }, c: { values: [8, 12, 16, 20] }, h: "(a + b) / 2", d: 2, mq: "c", mf: "c / 2" },
          figure: (v, f) => ucFig(f, ["+", lab(f, "a", 1)], ["+", lab(f, "b", 1)], ["+", lab(f, "c", 1)]),
          text: X((w) => w("Bir lisans laboratuvarında yalıtkan ayaklı özdeş iletken K, L ve M kürelerinin başlangıç yükleri şekilde verilmiştir. Öğrenci şu işlemleri sırayla yapıyor: ", "In an undergraduate lab, the initial charges of three identical conducting spheres K, L and M on insulating stands are given in the figure. A student carries out these steps in order: ", "In einem Praktikum sind die Anfangsladungen dreier gleicher leitender Kugeln K, L und M auf isolierenden Ständern in der Abbildung angegeben. Eine Studentin führt der Reihe nach aus: ") + SIRA[w("tr", "en", "de")]),
        },
        { // k2 (−,−,−)
          vars: { a: { values: [8, 12, 16, 20] }, b: { values: [4, 8, 12, 16] }, c: { values: [8, 12, 16, 20] }, h: "-(a + b) / 2", d: 1, mq: "-c", mf: "-c / 2" },
          figure: (v, f) => ucFig(f, ["−", lab(f, "a", -1)], ["−", lab(f, "b", -1)], ["−", lab(f, "c", -1)]),
          text: X((w) => w("Plastik bir tarakla elektriklenen üç özdeş iletken küre (K, L, M) yalıtkan ayaklar üzerinde duruyor; yükleri şekilde verilmiştir. Şu işlemler sırayla uygulanıyor: ", "Three identical conducting spheres (K, L, M) charged by rubbing with a plastic comb stand on insulating supports; their charges are given in the figure. These steps are applied in order: ", "Drei gleiche leitende Kugeln (K, L, M), die mit einem Plastikkamm aufgeladen wurden, stehen auf isolierenden Stützen; ihre Ladungen sind in der Abbildung angegeben. Der Reihe nach werden folgende Schritte ausgeführt: ") + SIRA[w("tr", "en", "de")]),
        },
        { // k3 (+,−,+), a > b
          vars: { a: { values: [16, 20, 24, 28] }, b: { values: [4, 8, 12] }, c: { values: [8, 12, 16, 20] }, h: "(a - b) / 2", d: 2, mq: "c", mf: "c / 2" },
          figure: (v, f) => ucFig(f, ["+", lab(f, "a", 1)], ["−", lab(f, "b", -1)], ["+", lab(f, "c", 1)]),
          text: X((w) => w("Şekildeki özdeş iletken K, L ve M küreleri yalıtkan ayaklar üzerindedir; L küresi, K'ye göre daha az yüklü ve zıt işaretlidir. İşlem sırası: ", "The identical conducting spheres K, L and M in the figure stand on insulating supports; L is less strongly charged than K and of opposite sign. The sequence is: ", "Die gleichen leitenden Kugeln K, L und M in der Abbildung stehen auf isolierenden Stützen; L ist schwächer geladen als K und hat das entgegengesetzte Vorzeichen. Die Reihenfolge ist: ") + SIRA[w("tr", "en", "de")]),
        },
        { // k4 (+,−,−), b > a
          vars: { a: { values: [4, 8, 12] }, b: { values: [16, 20, 24, 28] }, c: { values: [8, 12, 16, 20] }, h: "(a - b) / 2", d: 1, mq: "-c", mf: "-c / 2" },
          figure: (v, f) => ucFig(f, ["+", lab(f, "a", 1)], ["−", lab(f, "b", -1)], ["−", lab(f, "c", -1)]),
          text: X((w) => w("Bir fizik öğretmeni, yalıtkan ayaklı özdeş iletken üç küreyi (K, L, M) şekildeki yüklerle hazırlıyor. L küresinin yükü, K'ninkinden büyük ve zıt işaretlidir. Öğretmen şu işlemleri yapıyor: ", "A physics teacher prepares three identical conducting spheres (K, L, M) on insulating stands with the charges shown. The charge on L is larger than on K and of opposite sign. The teacher does the following: ", "Ein Physiklehrer bereitet drei gleiche leitende Kugeln (K, L, M) auf isolierenden Ständern mit den gezeigten Ladungen vor. Die Ladung von L ist größer als die von K und hat das entgegengesetzte Vorzeichen. Der Lehrer führt aus: ") + SIRA[w("tr", "en", "de")]),
        },
        { // k5 (−,+,+), b > a
          vars: { a: { values: [4, 8, 12] }, b: { values: [16, 20, 24, 28] }, c: { values: [8, 12, 16, 20] }, h: "(b - a) / 2", d: 2, mq: "c", mf: "c / 2" },
          figure: (v, f) => ucFig(f, ["−", lab(f, "a", -1)], ["+", lab(f, "b", 1)], ["+", lab(f, "c", 1)]),
          text: X((w) => w("Bir elektrostatik deneyinde K küresi negatif, L ve M küreleri pozitif yüklenmiştir (özdeş iletken küreler, yalıtkan ayaklar; yükler şekilde). Deney şu sırayla yürütülüyor: ", "In an electrostatics experiment sphere K is charged negatively and spheres L and M positively (identical conducting spheres on insulating stands; charges in the figure). The experiment proceeds as follows: ", "Bei einem Elektrostatikversuch ist die Kugel K negativ und sind die Kugeln L und M positiv geladen (gleiche leitende Kugeln auf isolierenden Ständern; Ladungen in der Abbildung). Der Versuch verläuft so: ") + SIRA[w("tr", "en", "de")]),
        },
      ],
    });
  }


  // ======================= AİLE B: etkiyle ayrılan K–L çifti =======================
  const AILE_B = "etki-ayirma-kure";
  // ---------- B1) KOLAY: ayrılan kürenin yükü + dokunma ----------
  {
    QB.add({
      id: "fiz10-etki-ayrilan-kure-dokunma", subject: "fizik", topic: "elektrostatik", grade: 10, level: 1,
      aile: AILE_B, unit: U("μC"),
      scenarios: [
        { // k1 (+) çubuk K'ye yakın; K = −c ölçülür; L nötr M ile dokunur
          vars: { c: { values: [8, 12, 16, 20, 24] } },
          answer: "c / 2",
          distractors: ["c", "c / 4", "2 * c", "c / 3", "3 * c / 4"],
          figure: (v, f) => etkiFig(f, { rod: 1, sol: true, extras: [{ q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "M" }] }),
          text: X((w) => w("Yalıtkan ayaklar üzerinde, birbirine değen yüksüz özdeş iletken K ve L küreleri vardır. Pozitif (+) yüklü bir çubuk, değdirilmeden K küresine yaklaştırılıyor ve çubuk yerinde dururken küreler birbirinden ayrılıyor; sonra çubuk uzaklaştırılıyor. K küresinin yükü −{c} μC olarak ölçülüyor. Ardından L küresi, yüksüz ve özdeş M küresiyle dokundurulup ayrılıyor. Buna göre M küresinin son yükü kaç μC'tur?",
            "The uncharged identical conducting spheres K and L on insulating stands touch each other. A positively (+) charged rod is brought near sphere K without touching it, and while the rod stays in place the spheres are separated; then the rod is removed. The charge of K is measured as −{c} μC. Then L is touched to the uncharged identical sphere M and separated. What is the final charge of sphere M, in μC?",
            "Die ungeladenen gleichen leitenden Kugeln K und L auf isolierenden Ständern berühren sich. Ein positiv (+) geladener Stab wird der Kugel K genähert, ohne sie zu berühren; bei ruhendem Stab werden die Kugeln getrennt, danach wird der Stab entfernt. Die Ladung von K wird zu −{c} μC gemessen. Dann wird L mit der ungeladenen gleichen Kugel M in Kontakt gebracht und getrennt. Wie groß ist die Endladung der Kugel M in μC?")),
          steps: X((w) => [
            w("Etki ile elektriklenmede sistemin toplam yükü sıfırdır: K = −{c} μC ise L = +{c} μC olur.", "In charging by induction the total charge of the system stays zero: if K = −{c} μC then L = +{c} μC.", "Bei der Influenz bleibt die Gesamtladung des Systems null: Ist K = −{c} μC, so ist L = +{c} μC."),
            w("L, yüksüz M ile dokunur: +{c} μC eşit paylaşılır; M = {=c/2} μC.", "L touches the uncharged M: the +{c} μC is shared equally; M = {=c/2} μC.", "L berührt die ungeladene M: Die +{c} μC werden gleichmäßig verteilt; M = {=c/2} μC."),
          ]),
        },
        { // k2 (−) çubuk K'ye yakın; K = +c; L nötr M ile dokunur → −c/2
          vars: { c: { values: [8, 12, 16, 20, 24] } },
          answer: "-c / 2",
          distractors: ["-c", "-c / 4", "-2 * c", "-c / 3", "-3 * c / 4"],
          figure: (v, f) => etkiFig(f, { rod: -1, sol: true, extras: [{ q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "M" }] }),
          text: X((w) => w("Birbirine değen yüksüz özdeş iletken K ve L küreleri yalıtkan ayaklar üzerindedir. Negatif (−) yüklü bir plastik çubuk K küresine değdirilmeden yaklaştırılıyor; çubuk yerindeyken küreler ayrılıyor ve çubuk uzaklaştırılıyor. K küresinin yükü +{c} μC ölçülüyor. Sonra L küresi, yüksüz özdeş M küresine dokundurulup ayrılıyor. M küresinin son yükü kaç μC'tur? (İşaretiyle yazınız.)",
            "The uncharged identical conducting spheres K and L touch each other on insulating stands. A negatively (−) charged plastic rod is brought near K without touching; with the rod in place the spheres are separated and the rod is removed. The charge of K is measured as +{c} μC. Then L is touched to the uncharged identical sphere M and separated. What is the final charge of sphere M, in μC? (Give the sign.)",
            "Die sich berührenden ungeladenen gleichen leitenden Kugeln K und L stehen auf isolierenden Ständern. Ein negativ (−) geladener Plastikstab wird K genähert, ohne sie zu berühren; bei ruhendem Stab werden die Kugeln getrennt, dann wird der Stab entfernt. Die Ladung von K wird zu +{c} μC gemessen. Danach wird L mit der ungeladenen gleichen Kugel M in Kontakt gebracht und getrennt. Wie groß ist die Endladung der Kugel M in μC? (Mit Vorzeichen angeben.)")),
          steps: X((w) => [
            w("Toplam yük sıfır kalır: K = +{c} μC ise L = −{c} μC.", "The total charge stays zero: if K = +{c} μC then L = −{c} μC.", "Die Gesamtladung bleibt null: Ist K = +{c} μC, so ist L = −{c} μC."),
            w("L, yüksüz M ile dokunur: −{c} μC eşit paylaşılır; M = −{=c/2} μC.", "L touches the uncharged M: the −{c} μC is shared equally; M = −{=c/2} μC.", "L berührt die ungeladene M: Die −{c} μC werden gleichmäßig verteilt; M = −{=c/2} μC."),
          ]),
        },
        { // k3 (+) çubuk L'ye yakın (sağ); L = −c ölçülür; K nötr M ile (solda) dokunur → +c/2
          vars: { c: { values: [8, 12, 16, 20, 24] } },
          answer: "c / 2",
          distractors: ["c", "c / 4", "2 * c", "c / 3", "3 * c / 4"],
          figure: (v, f) => etkiFig(f, { rod: 1, sol: false, extras: [{ q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "M" }] }),
          text: X((w) => w("Yalıtkan ayaklı, birbirine değen özdeş ve yüksüz K ve L iletken kürelerine sağ taraftan, L'ye değmeden pozitif (+) yüklü bir cam çubuk yaklaştırılıyor. Çubuk yerindeyken küreler ayrılıyor, ardından çubuk uzaklaştırılıyor; elektrometre L'nin yükünü −{c} μC gösteriyor. K küresi daha sonra yüksüz ve özdeş M küresine dokundurulup ayrılıyor. M küresinin son yükü kaç μC olur?",
            "A positively (+) charged glass rod is brought near the touching, uncharged identical conducting spheres K and L from the right side, close to L but not touching it. With the rod in place the spheres are separated and then the rod is removed; an electrometer reads the charge of L as −{c} μC. Sphere K is then touched to the uncharged identical sphere M and separated. What is the final charge of sphere M, in μC?",
            "Ein positiv (+) geladener Glasstab wird den sich berührenden, ungeladenen gleichen leitenden Kugeln K und L von rechts genähert, nahe an L, ohne sie zu berühren. Bei ruhendem Stab werden die Kugeln getrennt, dann wird der Stab entfernt; ein Elektrometer zeigt die Ladung von L als −{c} μC an. Die Kugel K wird danach mit der ungeladenen gleichen Kugel M in Kontakt gebracht und getrennt. Wie groß ist die Endladung der Kugel M in μC?")),
          steps: X((w) => [
            w("Toplam yük sıfır: L = −{c} μC ise K = +{c} μC olur (çubuk, yakın uçta zıt işaretli yük toplar).", "The total charge is zero: if L = −{c} μC then K = +{c} μC (the rod gathers opposite charge on the near end).", "Die Gesamtladung ist null: Ist L = −{c} μC, so ist K = +{c} μC (der Stab sammelt am nahen Ende die entgegengesetzte Ladung)."),
            w("K, yüksüz M ile dokunur: +{c} μC eşit paylaşılır; M = {=c/2} μC.", "K touches the uncharged M: the +{c} μC is shared equally; M = {=c/2} μC.", "K berührt die ungeladene M: Die +{c} μC werden gleichmäßig verteilt; M = {=c/2} μC."),
          ]),
        },
        { // k4 (+) çubuk K'ye yakın; K = −c; L, +m yüklü M ile dokunur → (c+m)/2
          vars: { c: { values: [4, 8, 12] }, m: { values: [8, 12, 16, 20] } },
          where: "m != c",
          answer: "(c + m) / 2",
          distractors: ["m / 2", "c / 2", "c + m", "abs(m - c) / 2", "(c + m) / 4"],
          figure: (v, f) => etkiFig(f, { rod: 1, sol: true, extras: [{ q: "+", lab: lab(f, "m", 1), et: "M" }] }),
          text: X((w) => w("Yalıtkan ayaklar üzerinde birbirine değen, yüksüz özdeş iletken K ve L küreleri ve bir yanda +{m} μC yüklü özdeş M küresi bulunuyor. Pozitif (+) yüklü bir çubuk K'ye değmeden yaklaştırılıp çubuk yerindeyken K ile L ayrılıyor, sonra çubuk uzaklaştırılıyor. K'nin yükü −{c} μC ölçülüyor. Bundan sonra L ile M dokundurulup ayrılıyor. L küresinin son yükü kaç μC'tur?",
            "On insulating stands there are the uncharged identical conducting spheres K and L touching each other, and next to them an identical sphere M with +{m} μC. A positively (+) charged rod is brought near K without touching; with the rod in place K and L are separated, then the rod is removed. The charge of K is measured as −{c} μC. Then L and M are touched and separated. What is the final charge of sphere L, in μC?",
            "Auf isolierenden Ständern stehen die sich berührenden, ungeladenen gleichen leitenden Kugeln K und L und daneben eine gleiche Kugel M mit +{m} μC. Ein positiv (+) geladener Stab wird K genähert, ohne sie zu berühren; bei ruhendem Stab werden K und L getrennt, dann wird der Stab entfernt. Die Ladung von K wird zu −{c} μC gemessen. Danach werden L und M in Kontakt gebracht und getrennt. Wie groß ist die Endladung der Kugel L in μC?")),
          steps: X((w) => [
            w("Toplam yük sıfır: K = −{c} μC ise L = +{c} μC.", "The total charge is zero: if K = −{c} μC then L = +{c} μC.", "Die Gesamtladung ist null: Ist K = −{c} μC, so ist L = +{c} μC."),
            w("L ile M dokunur: toplam {c} + {m} = {=c+m} μC eşit paylaşılır; L = {=(c+m)/2} μC.", "L and M touch: the total {c} + {m} = {=c+m} μC is shared equally; L = {=(c+m)/2} μC.", "L und M berühren sich: Die Summe {c} + {m} = {=c+m} μC wird gleichmäßig verteilt; L = {=(c+m)/2} μC."),
          ]),
        },
        { // k5 (−) çubuk L'ye yakın (sağ); L = +c; K, +m yüklü M ile dokunur → (m−c)/2
          vars: { c: { values: [4, 8, 12] }, m: { values: [16, 20, 24, 28] } },
          answer: "(m - c) / 2",
          distractors: ["(m + c) / 2", "m / 2", "c / 2", "m - c", "(m - c) / 4"],
          figure: (v, f) => etkiFig(f, { rod: -1, sol: false, extras: [{ q: "+", lab: lab(f, "m", 1), et: "M" }] }),
          text: X((w) => w("Birbirine değen yüksüz özdeş iletken K ve L küreleri yalıtkan ayaklar üzerindedir; yakınlarında +{m} μC yüklü özdeş bir M küresi vardır. Negatif (−) yüklü bir çubuk sağ taraftan L'ye değmeden yaklaştırılıp çubuk yerindeyken küreler ayrılıyor ve çubuk uzaklaştırılıyor. L'nin yükü +{c} μC ölçülüyor. Sonra K ile M dokundurulup ayrılıyor. K küresinin son yükü kaç μC'tur?",
            "The uncharged identical conducting spheres K and L touch each other on insulating stands; nearby there is an identical sphere M carrying +{m} μC. A negatively (−) charged rod is brought near L from the right without touching; with the rod in place the spheres are separated and the rod is removed. The charge of L is measured as +{c} μC. Then K and M are touched and separated. What is the final charge of sphere K, in μC?",
            "Die sich berührenden ungeladenen gleichen leitenden Kugeln K und L stehen auf isolierenden Ständern; in der Nähe steht eine gleiche Kugel M mit +{m} μC. Ein negativ (−) geladener Stab wird L von rechts genähert, ohne sie zu berühren; bei ruhendem Stab werden die Kugeln getrennt, dann wird der Stab entfernt. Die Ladung von L wird zu +{c} μC gemessen. Danach werden K und M in Kontakt gebracht und getrennt. Wie groß ist die Endladung der Kugel K in μC?")),
          steps: X((w) => [
            w("Toplam yük sıfır: L = +{c} μC ise K = −{c} μC.", "The total charge is zero: if L = +{c} μC then K = −{c} μC.", "Die Gesamtladung ist null: Ist L = +{c} μC, so ist K = −{c} μC."),
            w("K ile M dokunur: toplam −{c} + {m} = {=m-c} μC eşit paylaşılır; K = {=(m-c)/2} μC.", "K and M touch: the total −{c} + {m} = {=m-c} μC is shared equally; K = {=(m-c)/2} μC.", "K und M berühren sich: Die Summe −{c} + {m} = {=m-c} μC wird gleichmäßig verteilt; K = {=(m-c)/2} μC."),
          ]),
        },
      ],
    });
  }


  // ---------- B2) ZOR: etkiyle ayırma + dokunma/topraklama dizisi ----------
  {
    const NOTR = (f) => FC(f, "nötr", "neutral", "neutral");
    QB.add({
      id: "fiz10-etki-ayirma-iki-asamali", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
      aile: AILE_B, unit: U("μC"),
      scenarios: [
        { // k1 (+) çubuk K'ye yakın; K = −c; K–M dokunma (M = +m), sonra K–L → L
          vars: { c: { values: [4, 8, 12] }, m: { values: [8, 12, 16, 20] } },
          answer: "(m + c) / 4",
          distractors: ["(m + c) / 2", "(m - c) / 4", "(m + c) / 8", "m / 4", "(m + 2 * c) / 4"],
          figure: (v, f) => etkiFig(f, { rod: 1, sol: true, extras: [{ q: "+", lab: lab(f, "m", 1), et: "M" }] }),
          text: X((w) => w("Birbirine değen yüksüz özdeş iletken K ve L küreleri (yalıtkan ayaklı) ile +{m} μC yüklü özdeş M küresi şekildeki gibi duruyor. Pozitif (+) bir çubuk K'ye değmeden yaklaştırılıyor, çubuk yerindeyken K ile L ayrılıp çubuk uzaklaştırılıyor; K'nin yükü −{c} μC ölçülüyor. Sonra önce K ile M, ardından K ile L dokundurulup her seferinde ayrılıyor. L küresinin son yükü kaç μC'tur?",
            "The uncharged identical conducting spheres K and L (on insulating stands) touching each other and an identical sphere M carrying +{m} μC are arranged as in the figure. A positive (+) rod is brought near K without touching; with the rod in place K and L are separated and the rod is removed; the charge of K is measured as −{c} μC. Then K is touched first to M and afterwards to L, separating each time. What is the final charge of sphere L, in μC?",
            "Die sich berührenden ungeladenen gleichen leitenden Kugeln K und L (auf isolierenden Ständern) und eine gleiche Kugel M mit +{m} μC stehen wie in der Abbildung. Ein positiver (+) Stab wird K genähert, ohne sie zu berühren; bei ruhendem Stab werden K und L getrennt und der Stab entfernt; die Ladung von K wird zu −{c} μC gemessen. Dann wird K zuerst mit M und danach mit L in Kontakt gebracht und jedes Mal getrennt. Wie groß ist die Endladung der Kugel L in μC?")),
          steps: X((w) => [
            w("Etkiyle ayrılmada toplam yük sıfırdır: K = −{c} μC, L = +{c} μC.", "In induction the total charge is zero: K = −{c} μC, L = +{c} μC.", "Bei der Influenz ist die Gesamtladung null: K = −{c} μC, L = +{c} μC."),
            w("K–M dokunması: toplam −{c} + {m} = {=m-c} μC eşit paylaşılır; K = M = {=(m-c)/2} μC.", "K–M touch: the total −{c} + {m} = {=m-c} μC is shared equally; K = M = {=(m-c)/2} μC.", "K–M-Kontakt: Die Summe −{c} + {m} = {=m-c} μC wird gleichmäßig verteilt; K = M = {=(m-c)/2} μC."),
            w("K–L dokunması: toplam {=(m-c)/2} + {c} = {=(m+c)/2} μC eşit paylaşılır; L = {=(m+c)/4} μC.", "K–L touch: the total {=(m-c)/2} + {c} = {=(m+c)/2} μC is shared equally; L = {=(m+c)/4} μC.", "K–L-Kontakt: Die Summe {=(m-c)/2} + {c} = {=(m+c)/2} μC wird gleichmäßig verteilt; L = {=(m+c)/4} μC."),
          ]),
        },
        { // k2 (−) çubuk K'ye yakın; K = +c, L = −c; M nötr: L–M, sonra M–K → M
          vars: { c: { values: [8, 12, 16, 20, 24] } },
          answer: "c / 4",
          distractors: ["c / 2", "c / 8", "3 * c / 4", "c / 3", "c"],
          figure: (v, f) => etkiFig(f, { rod: -1, sol: true, extras: [{ q: "", lab: NOTR(f), et: "M" }] }),
          text: X((w) => w("Bir deneyde negatif (−) yüklü bir çubuk, yüksüz özdeş iletken K ve L kürelerinden K'ye değmeden yaklaştırılıyor (küreler birbirine değiyor). Çubuk yerindeyken küreler ayrılıyor ve çubuk çekiliyor; K'de +{c} μC ölçülüyor. L küresi yüksüz özdeş M küresine dokundurulup ayrılıyor, daha sonra M küresi K ile dokundurulup ayrılıyor. M küresinin son yükü kaç μC'tur?",
            "In an experiment a negatively (−) charged rod is brought near K of the uncharged identical conducting spheres K and L (touching each other) without touching it. With the rod in place the spheres are separated and the rod is withdrawn; +{c} μC is measured on K. Sphere L is touched to the uncharged identical sphere M and separated; later M is touched to K and separated. What is the final charge of sphere M, in μC?",
            "Bei einem Versuch wird ein negativ (−) geladener Stab der Kugel K der ungeladenen gleichen leitenden Kugeln K und L (sie berühren sich) genähert, ohne sie zu berühren. Bei ruhendem Stab werden die Kugeln getrennt und der Stab zurückgezogen; an K werden +{c} μC gemessen. Die Kugel L wird mit der ungeladenen gleichen Kugel M in Kontakt gebracht und getrennt, später wird M mit K in Kontakt gebracht und getrennt. Wie groß ist die Endladung der Kugel M in μC?")),
          steps: X((w) => [
            w("Toplam yük sıfır: K = +{c} μC ise L = −{c} μC.", "The total charge is zero: if K = +{c} μC then L = −{c} μC.", "Die Gesamtladung ist null: Ist K = +{c} μC, so ist L = −{c} μC."),
            w("L–M: −{c} μC yüksüz M ile paylaşılır; L = M = −{=c/2} μC.", "L–M: −{c} μC is shared with the uncharged M; L = M = −{=c/2} μC.", "L–M: −{c} μC werden mit der ungeladenen M geteilt; L = M = −{=c/2} μC."),
            w("M–K: toplam −{=c/2} + {c} = {=c/2} μC eşit paylaşılır; M = {=c/4} μC.", "M–K: the total −{=c/2} + {c} = {=c/2} μC is shared equally; M = {=c/4} μC.", "M–K: Die Summe −{=c/2} + {c} = {=c/2} μC wird gleichmäßig verteilt; M = {=c/4} μC."),
          ]),
        },
        { // k3 (+) çubuk L'ye yakın (sağ); L = −c, K = +c; M = −m (solda): K–M, L–M → L
          vars: { c: { values: [8, 12, 16, 20] }, m: { values: [4, 8, 12, 16] } },
          answer: "-(c + m) / 4",
          distractors: ["-(c + m) / 2", "-(c - m) / 4", "-(c + m) / 8", "-c / 2", "-(2 * c + m) / 4"],
          figure: (v, f) => etkiFig(f, { rod: 1, sol: false, extras: [{ q: "−", lab: lab(f, "m", -1), et: "M" }] }),
          text: X((w) => w("Şekilde, yüksüz özdeş iletken K ve L küreleri birbirine değerken sağ taraftan pozitif (+) yüklü bir çubuk L'ye yaklaştırılmıştır (değmiyor). Çubuk yerinde dururken küreler ayrılıp çubuk uzaklaştırılıyor; L'nin yükü −{c} μC ölçülüyor. Sol yanda −{m} μC yüklü özdeş bir M küresi vardır. K, M ile; ardından L, M ile birer kez dokundurulup ayrılıyor. L küresinin son yükü kaç μC'tur? (İşaretiyle yazınız.)",
            "In the figure, a positively (+) charged rod has been brought near L (not touching) from the right while the uncharged identical conducting spheres K and L touch. With the rod in place the spheres are separated and the rod is removed; the charge of L is measured as −{c} μC. On the left there is an identical sphere M carrying −{m} μC. K is touched to M and then L is touched to M, once each, separating each time. What is the final charge of sphere L, in μC? (Give the sign.)",
            "In der Abbildung wurde ein positiv (+) geladener Stab von rechts an L genähert (ohne Berührung), während sich die ungeladenen gleichen leitenden Kugeln K und L berühren. Bei ruhendem Stab werden die Kugeln getrennt und der Stab entfernt; die Ladung von L wird zu −{c} μC gemessen. Links steht eine gleiche Kugel M mit −{m} μC. K wird mit M, danach L mit M je einmal in Kontakt gebracht und jedes Mal getrennt. Wie groß ist die Endladung der Kugel L in μC? (Mit Vorzeichen angeben.)")),
          steps: X((w) => [
            w("Toplam yük sıfır: L = −{c} μC ise K = +{c} μC.", "The total charge is zero: if L = −{c} μC then K = +{c} μC.", "Die Gesamtladung ist null: Ist L = −{c} μC, so ist K = +{c} μC."),
            w("K–M: toplam {c} + (−{m}) = {=c-m} μC eşit paylaşılır; M = {=(c-m)/2} μC.", "K–M: the total {c} + (−{m}) = {=c-m} μC is shared equally; M = {=(c-m)/2} μC.", "K–M: Die Summe {c} + (−{m}) = {=c-m} μC wird gleichmäßig verteilt; M = {=(c-m)/2} μC."),
            w("L–M: toplam −{c} + {=(c-m)/2} = {=-(c+m)/2} μC eşit paylaşılır; L = {=-(c+m)/4} μC.", "L–M: the total −{c} + {=(c-m)/2} = {=-(c+m)/2} μC is shared equally; L = {=-(c+m)/4} μC.", "L–M: Die Summe −{c} + {=(c-m)/2} = {=-(c+m)/2} μC wird gleichmäßig verteilt; L = {=-(c+m)/4} μC."),
          ]),
        },
        { // k4 (−) çubuk K'ye yakın; K = +c, L = −c; K topraklanır, K–L dokunur, L–M dokunur (M = +m) → M
          vars: { c: { values: [4, 8, 12] }, m: { values: [8, 12, 16, 20] } },
          answer: "(2 * m - c) / 4",
          distractors: ["(m - c) / 2", "(2 * m + c) / 4", "(2 * m - c) / 8", "(m - c) / 4", "m / 2"],
          figure: (v, f) => etkiFig(f, { rod: -1, sol: true, extras: [{ q: "+", lab: lab(f, "m", 1), et: "M" }] }),
          text: X((w) => w("Birbirine değen, yüksüz ve özdeş iletken K ve L küreleri yalıtkan ayaklar üzerindedir; yakında +{m} μC yüklü özdeş bir M küresi bulunur. K'ye değmeden negatif (−) yüklü bir çubuk yaklaştırılıyor; çubuk yerindeyken küreler ayrılıp çubuk uzaklaştırılıyor (K'de +{c} μC ölçülüyor). Sırasıyla: K topraklanıp bağlantı kesiliyor; K ile L; sonra L ile M dokundurulup ayrılıyor. M küresinin son yükü kaç μC'tur?",
            "The uncharged identical conducting spheres K and L touching each other stand on insulating stands; nearby is an identical sphere M carrying +{m} μC. A negative (−) rod is brought near K without touching; with the rod in place the spheres are separated and the rod is removed (+{c} μC is measured on K). In order: K is earthed and the connection removed; K and L touch and separate; then L and M touch and separate. What is the final charge of sphere M, in μC?",
            "Die sich berührenden ungeladenen gleichen leitenden Kugeln K und L stehen auf isolierenden Ständern; in der Nähe steht eine gleiche Kugel M mit +{m} μC. Ein negativer (−) Stab wird K genähert, ohne sie zu berühren; bei ruhendem Stab werden die Kugeln getrennt und der Stab entfernt (an K werden +{c} μC gemessen). Der Reihe nach: K wird geerdet und die Verbindung entfernt; K und L berühren sich und werden getrennt; dann L und M. Wie groß ist die Endladung der Kugel M in μC?")),
          steps: X((w) => [
            w("Etkiyle ayrılma: K = +{c} μC, L = −{c} μC. K topraklanınca K = 0 olur.", "Induction: K = +{c} μC, L = −{c} μC. Earthing K makes K = 0.", "Influenz: K = +{c} μC, L = −{c} μC. Durch Erden wird K = 0."),
            w("K–L: −{c} μC eşit paylaşılır; K = L = −{=c/2} μC.", "K–L: the −{c} μC is shared equally; K = L = −{=c/2} μC.", "K–L: Die −{c} μC werden gleichmäßig verteilt; K = L = −{=c/2} μC."),
            w("L–M: toplam −{=c/2} + {m} = {=m-c/2} μC eşit paylaşılır; M = {=(2*m-c)/4} μC.", "L–M: the total −{=c/2} + {m} = {=m-c/2} μC is shared equally; M = {=(2*m-c)/4} μC.", "L–M: Die Summe −{=c/2} + {m} = {=m-c/2} μC wird gleichmäßig verteilt; M = {=(2*m-c)/4} μC."),
          ]),
        },
        { // k5 (+) çubuk K'ye yakın; K = −c, L = +c; M = +m, N nötr: K–M, L–N, M–N → M
          vars: { c: { values: [4, 8, 12] }, m: { values: [8, 12, 16, 20, 24] } },
          answer: "m / 4",
          distractors: ["m / 2", "m / 8", "(m + c) / 4", "(m - c) / 4", "m / 3"],
          figure: (v, f) => etkiFig(f, { rod: 1, sol: true, extras: [{ q: "+", lab: lab(f, "m", 1), et: "M" }, { q: "", lab: NOTR(f), et: "N" }] }),
          text: X((w) => w("Şekilde yüksüz özdeş iletken K ve L küreleri değişirken pozitif (+) bir çubuk K'ye değmeden yaklaştırılıyor; çubuk yerindeyken K ile L ayrılıyor, çubuk çekiliyor ve K'de −{c} μC ölçülüyor. Sağdaki özdeş M küresi +{m} μC yüklü, N küresi yüksüzdür. Önce K ile M, sonra L ile N, en son M ile N dokundurulup her seferinde ayrılıyor. M küresinin son yükü kaç μC'tur?",
            "In the figure a positive (+) rod is brought near K without touching while the uncharged identical conducting spheres K and L touch; with the rod in place K and L are separated, the rod is withdrawn and −{c} μC is measured on K. The identical sphere M on the right carries +{m} μC, sphere N is uncharged. First K touches M, then L touches N, finally M touches N, separating each time. What is the final charge of sphere M, in μC?",
            "In der Abbildung wird ein positiver (+) Stab K genähert, ohne sie zu berühren, während sich die ungeladenen gleichen leitenden Kugeln K und L berühren; bei ruhendem Stab werden K und L getrennt, der Stab wird zurückgezogen und an K werden −{c} μC gemessen. Die gleiche Kugel M rechts trägt +{m} μC, die Kugel N ist ungeladen. Zuerst berührt K die Kugel M, dann L die Kugel N, zuletzt M die Kugel N, jedes Mal mit anschließender Trennung. Wie groß ist die Endladung der Kugel M in μC?")),
          steps: X((w) => [
            w("Etkiyle ayrılma: K = −{c} μC, L = +{c} μC.", "Induction: K = −{c} μC, L = +{c} μC.", "Influenz: K = −{c} μC, L = +{c} μC."),
            w("K–M: toplam {m} − {c} = {=m-c} μC paylaşılır; M = {=(m-c)/2} μC. L–N: {c} μC yüksüz N ile paylaşılır; N = {=c/2} μC.", "K–M: the total {m} − {c} = {=m-c} μC is shared; M = {=(m-c)/2} μC. L–N: {c} μC is shared with the uncharged N; N = {=c/2} μC.", "K–M: Die Summe {m} − {c} = {=m-c} μC wird geteilt; M = {=(m-c)/2} μC. L–N: {c} μC werden mit der ungeladenen N geteilt; N = {=c/2} μC."),
            w("M–N: toplam {=(m-c)/2} + {=c/2} = {=m/2} μC eşit paylaşılır; M = {=m/4} μC.", "M–N: the total {=(m-c)/2} + {=c/2} = {=m/2} μC is shared equally; M = {=m/4} μC.", "M–N: Die Summe {=(m-c)/2} + {=c/2} = {=m/2} μC wird gleichmäßig verteilt; M = {=m/4} μC."),
          ]),
        },
      ],
    });
  }


  // ---------- B3) AÇIK UÇLU: etkiyle ayırma, elektron yönü, dokunma ----------
  {
    const NOTR = (f) => FC(f, "nötr", "neutral", "neutral");
    QB.add({
      id: "yazili-etki-ayirma-yuk-dagilimi", subject: "fizik", topic: "elektrostatik", grade: 10, level: 2,
      aile: AILE_B, type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: U("μC"), answer: "uq", decimals: 0,
          text: L3("Yükü ölçülmeyen kürenin, çubuk uzaklaştırıldıktan sonraki yükü kaç μC'tur? (İşaretiyle yazınız.)", "After the rod has been removed, what is the charge of the sphere that was not measured, in μC? (Give the sign.)", "Wie groß ist die Ladung der nicht gemessenen Kugel nach dem Entfernen des Stabes in μC? (Mit Vorzeichen angeben.)"),
          solution: L3("Çubuk yakınken K ve L birlikte yüksüz sistemdi; ayrılınca toplam yük hâlâ sıfırdır. Ölçülen küre {meas} μC ise ötekinin yükü {uq} μC'tur.", "While the rod was near, K and L together formed an uncharged system; after separation the total charge is still zero. If the measured sphere has {meas} μC, the other has {uq} μC.", "Solange der Stab nahe war, bildeten K und L ein ungeladenes System; nach dem Trennen ist die Gesamtladung weiterhin null. Hat die gemessene Kugel {meas} μC, so hat die andere {uq} μC.") },
        { kind: "select", points: 1,
          text: L3("Çubuk yaklaştırıldığında, küreler henüz birbirine değerken elektronlar nasıl hareket eder?", "When the rod is brought near, while the spheres still touch, how do the electrons move?", "Wie bewegen sich die Elektronen, wenn der Stab genähert wird und sich die Kugeln noch berühren?"),
          options: [L3("K'dan L'ye doğru", "From K towards L", "Von K zu L"), L3("L'den K'ye doğru", "From L towards K", "Von L zu K"), L3("Elektronlar hareket etmez", "The electrons do not move", "Die Elektronen bewegen sich nicht")],
          answer: "d",
          solution: L3("Çubuk {if:rp|pozitif|negatif} yüklü ve {if:yn|L'ye|K'ye} yakın: elektronları {if:rp|kendine çeker|iter}. Bu yüzden elektronlar {if:d == 1|K'dan L'ye|L'den K'ye} geçer; çubuğa yakın uç {if:rp|negatif|pozitif} olur.", "The rod is {if:rp|positively|negatively} charged and near {if:yn|L|K}: it {if:rp|attracts|repels} electrons. So electrons move {if:d == 1|from K to L|from L to K}; the end near the rod becomes {if:rp|negative|positive}.", "Der Stab ist {if:rp|positiv|negativ} geladen und nahe bei {if:yn|L|K}: Er {if:rp|zieht Elektronen an|stößt Elektronen ab}. Daher wandern Elektronen {if:d == 1|von K zu L|von L zu K}; das Ende nahe dem Stab wird {if:rp|negativ|positiv}.") },
        { kind: "number", points: 2, unit: U("μC"), answer: "fin", decimals: 0,
          text: L3("Ölçülen küre, şekildeki M küresiyle dokundurulup ayrılırsa M küresinin son yükü kaç μC olur? (İşaretiyle yazınız.)", "If the measured sphere is touched to sphere M in the figure and separated, what is the final charge of M, in μC? (Give the sign.)", "Wird die gemessene Kugel mit der Kugel M der Abbildung in Kontakt gebracht und getrennt, wie groß ist dann die Endladung von M in μC? (Mit Vorzeichen angeben.)"),
          solution: L3("Dokunmada toplam yük eşit paylaşılır: M = ({meas} + {mq}) / 2 = {fin} μC.", "On touching, the total charge is shared equally: M = ({meas} + {mq}) / 2 = {fin} μC.", "Beim Kontakt wird die Gesamtladung gleichmäßig verteilt: M = ({meas} + {mq}) / 2 = {fin} μC.") },
        { kind: "text", points: 3,
          text: L3("Küreler, çubuk yerindeyken ayrılmasaydı ve çubuk uzaklaştırılsaydı K ve L'nin yükleri ne olurdu? Nedenini açıklayınız.", "What would the charges of K and L have been if the spheres had not been separated and the rod had simply been removed? Explain why.", "Wie groß wären die Ladungen von K und L gewesen, wenn die Kugeln nicht getrennt und der Stab einfach entfernt worden wäre? Begründe."),
          model: L3("Küreler birbirine değdiği sürece tek bir iletken gibi davranır. Çubuk uzaklaştırılınca elektronlar karşılıklı itme ve çekme kuvvetleriyle yeniden dağılır, yük ayrışması ortadan kalkar; K ve L yeniden yüksüz olur. Yük ancak çubuk yerindeyken küreler ayrılırsa ayrı ayrı kalır: ayrılan kürelerde kalan fazla ya da eksik elektronlar çubuk gitse de geri dönemez.", "As long as the spheres touch they behave as one conductor. When the rod is removed the electrons redistribute themselves through mutual repulsion and attraction, the charge separation disappears and K and L are uncharged again. The charges stay only if the spheres are separated while the rod is in place: the excess or missing electrons on the separated spheres cannot return even after the rod has gone.", "Solange sich die Kugeln berühren, verhalten sie sich wie ein einziger Leiter. Wird der Stab entfernt, verteilen sich die Elektronen durch gegenseitige Abstoßung und Anziehung neu, die Ladungstrennung verschwindet und K und L sind wieder ungeladen. Die Ladungen bleiben nur, wenn die Kugeln bei anwesendem Stab getrennt werden: Der Elektronenüberschuss bzw. -mangel auf den getrennten Kugeln kann auch nach Entfernen des Stabes nicht zurück."),
          rubric: [
            { points: 1, text: L3("K ve L'nin yeniden yüksüz (0) olacağını belirtir.", "States that K and L would be uncharged (0) again.", "Gibt an, dass K und L wieder ungeladen (0) wären.") },
            { points: 1, text: L3("Dokunan kürelerin tek bir iletken gibi davrandığını ve elektronların yeniden dağıldığını söyler.", "Says that touching spheres act as one conductor and the electrons redistribute.", "Sagt, dass sich berührende Kugeln wie ein Leiter wirken und sich die Elektronen neu verteilen.") },
            { points: 1, text: L3("Yükün kalıcı olması için kürelerin çubuk yerindeyken ayrılması gerektiğini açıklar.", "Explains that the spheres must be separated while the rod is in place for the charge to stay.", "Erklärt, dass die Kugeln bei anwesendem Stab getrennt werden müssen, damit die Ladung bleibt.") },
          ] },
      ],
      scenarios: [
        { // k1 (+) çubuk K'ye yakın; ölçülen K = −c; M = +m
          vars: { c: { values: [4, 8, 12] }, m: { values: [16, 20, 24, 28] }, meas: "-c", uq: "c", mq: "m", fin: "(m - c) / 2", d: 2, rp: 1, yn: 0 },
          figure: (v, f) => etkiFig(f, { rod: 1, sol: true, extras: [{ q: "+", lab: lab(f, "m", 1), et: "M" }] }),
          text: X((w) => w("Bir laboratuvarda, birbirine değen yüksüz özdeş iletken K ve L küreleri yalıtkan ayaklar üzerinde duruyor. Pozitif (+) yüklü bir çubuk, değdirilmeden K'ye yaklaştırılıyor. Çubuk yerindeyken küreler ayrılıyor ve çubuk uzaklaştırılıyor. K küresinin yükü −{c} μC ölçülüyor. Yanda +{m} μC yüklü özdeş M küresi vardır.",
            "In a laboratory, the uncharged identical conducting spheres K and L touch each other on insulating stands. A positively (+) charged rod is brought near K without touching. With the rod in place the spheres are separated and the rod is removed. The charge of K is measured as −{c} μC. Next to them is an identical sphere M carrying +{m} μC.",
            "In einem Labor stehen die sich berührenden ungeladenen gleichen leitenden Kugeln K und L auf isolierenden Ständern. Ein positiv (+) geladener Stab wird K genähert, ohne sie zu berühren. Bei ruhendem Stab werden die Kugeln getrennt und der Stab wird entfernt. Die Ladung von K wird zu −{c} μC gemessen. Daneben steht eine gleiche Kugel M mit +{m} μC.")),
        },
        { // k2 (−) çubuk K'ye yakın; ölçülen K = +c; M = −m
          vars: { c: { values: [4, 8, 12] }, m: { values: [16, 20, 24, 28] }, meas: "c", uq: "-c", mq: "-m", fin: "(c - m) / 2", d: 1, rp: 0, yn: 0 },
          figure: (v, f) => etkiFig(f, { rod: -1, sol: true, extras: [{ q: "−", lab: lab(f, "m", -1), et: "M" }] }),
          text: X((w) => w("Plastik bir tarakla sürtülerek negatif (−) yüklenen bir çubuk, yüksüz özdeş iletken K ve L kürelerinden K'ye değmeden yaklaştırılıyor (K ve L birbirine değiyor, ayakları yalıtkan). Çubuk yerindeyken K ile L ayrılıyor, sonra çubuk uzaklaştırılıyor. K'nin yükü +{c} μC ölçülüyor. Yakındaki özdeş M küresinin yükü −{m} μC'tur.",
            "A rod charged negatively (−) by rubbing with a plastic comb is brought near K of the uncharged identical conducting spheres K and L without touching (K and L touch, insulating feet). With the rod in place K and L are separated, then the rod is removed. The charge of K is measured as +{c} μC. The identical sphere M nearby carries −{m} μC.",
            "Ein durch Reiben mit einem Plastikkamm negativ (−) geladener Stab wird der Kugel K der ungeladenen gleichen leitenden Kugeln K und L genähert, ohne sie zu berühren (K und L berühren sich, isolierende Füße). Bei ruhendem Stab werden K und L getrennt, dann wird der Stab entfernt. Die Ladung von K wird zu +{c} μC gemessen. Die gleiche Kugel M in der Nähe trägt −{m} μC.")),
        },
        { // k3 (+) çubuk L'ye yakın (sağ); ölçülen L = −c; M nötr
          vars: { c: { values: [8, 12, 16, 20, 24] }, meas: "-c", uq: "c", mq: 0, fin: "-c / 2", d: 1, rp: 1, yn: 1 },
          figure: (v, f) => etkiFig(f, { rod: 1, sol: false, extras: [{ q: "", lab: NOTR(f), et: "M" }] }),
          text: X((w) => w("İpek kumaşa sürtülerek pozitif (+) yüklenmiş bir cam çubuk, birbirine değen yüksüz özdeş iletken K ve L kürelerine sağ taraftan, L'ye değmeden yaklaştırılıyor. Çubuk yerindeyken küreler ayrılıyor ve çubuk uzaklaştırılıyor. Bir elektrometre L'nin yükünü −{c} μC gösteriyor. Sol taraftaki özdeş M küresi yüksüzdür.",
            "A glass rod charged positively (+) by rubbing with silk is brought near the touching, uncharged identical conducting spheres K and L from the right, near L but not touching. With the rod in place the spheres are separated and the rod is removed. An electrometer shows the charge of L as −{c} μC. The identical sphere M on the left is uncharged.",
            "Ein mit Seide positiv (+) geriebener Glasstab wird den sich berührenden ungeladenen gleichen leitenden Kugeln K und L von rechts genähert, nahe an L, ohne sie zu berühren. Bei ruhendem Stab werden die Kugeln getrennt und der Stab wird entfernt. Ein Elektrometer zeigt die Ladung von L als −{c} μC. Die gleiche Kugel M links ist ungeladen.")),
        },
        { // k4 (−) çubuk L'ye yakın (sağ); ölçülen L = +c; M = +m
          vars: { c: { values: [4, 8, 12] }, m: { values: [8, 12, 16, 20] }, meas: "c", uq: "-c", mq: "m", fin: "(c + m) / 2", d: 2, rp: 0, yn: 1 },
          figure: (v, f) => etkiFig(f, { rod: -1, sol: false, extras: [{ q: "+", lab: lab(f, "m", 1), et: "M" }] }),
          text: X((w) => w("Şekildeki yüksüz özdeş iletken K ve L küreleri yalıtkan ayaklar üzerinde birbirine değmektedir. Negatif (−) yüklü bir ebonit çubuk sağ taraftan L'ye değmeden yaklaştırılıyor; çubuk yerindeyken küreler ayrılıyor, çubuk çekiliyor. L'nin yükü +{c} μC ölçülüyor. Sol yanda +{m} μC yüklü özdeş bir M küresi bulunuyor.",
            "The uncharged identical conducting spheres K and L in the figure touch each other on insulating stands. A negatively (−) charged ebonite rod is brought near L from the right without touching; with the rod in place the spheres are separated and the rod is withdrawn. The charge of L is measured as +{c} μC. On the left there is an identical sphere M with +{m} μC.",
            "Die ungeladenen gleichen leitenden Kugeln K und L der Abbildung berühren sich auf isolierenden Ständern. Ein negativ (−) geladener Hartgummistab wird L von rechts genähert, ohne sie zu berühren; bei ruhendem Stab werden die Kugeln getrennt und der Stab wird zurückgezogen. Die Ladung von L wird zu +{c} μC gemessen. Links steht eine gleiche Kugel M mit +{m} μC.")),
        },
        { // k5 (+) çubuk K'ye yakın; ölçülen K = −c; M = −m
          vars: { c: { values: [4, 8, 12] }, m: { values: [8, 12, 16, 20] }, meas: "-c", uq: "c", mq: "-m", fin: "-(c + m) / 2", d: 2, rp: 1, yn: 0 },
          figure: (v, f) => etkiFig(f, { rod: 1, sol: true, extras: [{ q: "−", lab: lab(f, "m", -1), et: "M" }] }),
          text: X((w) => w("Bir öğrenci, yalıtkan ayaklı yüksüz özdeş iletken K ve L kürelerini birbirine değdiriyor ve kâğıt havluya sürtülmüş pozitif (+) bir çubuğu K'ye değdirmeden yaklaştırıyor. Çubuk yerindeyken K ile L ayrılıp çubuk uzaklaştırılıyor; K'de −{c} μC ölçülüyor. Masada, −{m} μC yüklü özdeş bir M küresi de durmaktadır.",
            "A student brings the uncharged identical conducting spheres K and L (insulating feet) into contact and holds a positive (+) rod rubbed with a paper towel near K without touching. With the rod in place K and L are separated and the rod is removed; −{c} μC is measured on K. On the table there is also an identical sphere M with −{m} μC.",
            "Eine Schülerin bringt die ungeladenen gleichen leitenden Kugeln K und L (isolierende Füße) in Kontakt und hält einen mit einem Papiertuch geriebenen positiven (+) Stab nahe an K, ohne sie zu berühren. Bei ruhendem Stab werden K und L getrennt und der Stab wird entfernt; an K werden −{c} μC gemessen. Auf dem Tisch steht außerdem eine gleiche Kugel M mit −{m} μC.")),
        },
      ],
    });
  }


  // ======================= AİLE C: dokunma/topraklamada geçen elektron sayısı =======================
  const AILE_C = "elektron-gecisi";
  const labn = (f, ad, sg) => (sg === 0 ? FC(f, "nötr", "neutral", "neutral") : (sg > 0 ? "+" : "−") + f.$(ad) + " nC");
  const BIRIM_E = L3("×10<sup>10</sup> elektron", "×10<sup>10</sup> electrons", "×10<sup>10</sup> Elektronen");
  const E_NOT = X((w) => w("(Temel yük e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C.)", "(Elementary charge e = 1.6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C.)", "(Elementarladung e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C.)"));
  // ---------- C1) KOLAY: bir dokunma / topraklama ile geçen elektron sayısı ----------
  {
    QB.add({
      id: "fiz10-kure-dokunma-elektron-gecisi", subject: "fizik", topic: "elektrostatik", grade: 10, level: 1,
      aile: AILE_C, unit: BIRIM_E,
      scenarios: [
        { // k1 K (−), L nötr: dokunma
          vars: { a: { values: [4, 8, 12, 16, 20] }, qa: "round(16 * a) / 10" },
          answer: "a / 2",
          distractors: ["a", "a / 4", "2 * a", "3 * a / 2", "a / 2 + 1"],
          figure: (v, f) => kureFig(f, [{ x: 90, q: "−", et: "K", lab: labn(f, "qa", -1) }, { x: 250, q: "", et: "L", lab: labn(f, "", 0) }]),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinden K, −{qa} nC yüklüdür; L yüksüzdür. Küreler dokundurulup ayrılıyor. Buna göre dokunma sırasında K'dan L'ye geçen elektron sayısı kaç ×10<sup>10</sup>'dur? (e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)",
            "Of the identical conducting spheres K and L on insulating stands, K carries −{qa} nC and L is uncharged. The spheres are touched and separated. How many electrons, in units of 10<sup>10</sup>, pass from K to L during the contact? (e = 1.6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)",
            "Von den gleichen leitenden Kugeln K und L auf isolierenden Ständern trägt K −{qa} nC, L ist ungeladen. Die Kugeln werden in Kontakt gebracht und getrennt. Wie viele Elektronen, in Einheiten von 10<sup>10</sup>, gehen beim Kontakt von K auf L über? (e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)")),
          steps: X((w) => [
            w("Dokunmada yük eşit paylaşılır: K'nin yükü −{qa} nC'tan −{=qa/2:1} nC'a iner; L'ye −{=qa/2:1} nC'luk yük, yani elektron geçer.", "Charge is shared equally on contact: K goes from −{qa} nC to −{=qa/2:1} nC; a charge of −{=qa/2:1} nC, i.e. electrons, passes to L.", "Beim Kontakt wird die Ladung gleichmäßig verteilt: K geht von −{qa} nC auf −{=qa/2:1} nC; eine Ladung von −{=qa/2:1} nC, also Elektronen, geht auf L über."),
            w("N = Q / e = {=qa/2:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=a/2}·10<sup>10</sup> elektron.", "N = Q / e = {=qa/2:1}·10<sup>−9</sup> / (1.6·10<sup>−19</sup>) = {=a/2}·10<sup>10</sup> electrons.", "N = Q / e = {=qa/2:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=a/2}·10<sup>10</sup> Elektronen."),
          ]),
        },
        { // k2 K (−), L (+)
          vars: { a: { values: [4, 6, 8, 10, 12] }, b: { values: [2, 4, 6, 8] }, qa: "round(16 * a) / 10", qb: "round(16 * b) / 10" },
          answer: "(a + b) / 2",
          distractors: ["a + b", "abs(a - b) / 2", "(a + b) / 4", "a / 2", "b / 2"],
          figure: (v, f) => kureFig(f, [{ x: 90, q: "−", et: "K", lab: labn(f, "qa", -1) }, { x: 250, q: "+", et: "L", lab: labn(f, "qb", 1) }]),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinin yükleri −{qa} nC ve +{qb} nC'tur. Küreler birbirine dokundurulup ayrılıyor. Buna göre dokunma sırasında K'dan L'ye geçen elektron sayısı kaç ×10<sup>10</sup>'dur? (e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)",
            "The identical conducting spheres K and L on insulating stands carry −{qa} nC and +{qb} nC. They are touched together and separated. How many electrons, in units of 10<sup>10</sup>, pass from K to L during the contact? (e = 1.6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)",
            "Die gleichen leitenden Kugeln K und L auf isolierenden Ständern tragen −{qa} nC und +{qb} nC. Sie werden in Kontakt gebracht und getrennt. Wie viele Elektronen, in Einheiten von 10<sup>10</sup>, gehen beim Kontakt von K auf L über? (e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)")),
          steps: X((w) => [
            w("Son yük: (−{qa} + {qb}) / 2 = {=(qb-qa)/2:1} nC. L, +{qb} nC'tan {=(qb-qa)/2:1} nC'a gelir: yükü {=(qa+qb)/2:1} nC azalır; bu kadar negatif yük (elektron) L'ye geçmiştir.", "Final charge: (−{qa} + {qb}) / 2 = {=(qb-qa)/2:1} nC. L goes from +{qb} nC to {=(qb-qa)/2:1} nC: it loses {=(qa+qb)/2:1} nC, i.e. that much negative charge (electrons) has moved onto L.", "Endladung: (−{qa} + {qb}) / 2 = {=(qb-qa)/2:1} nC. L geht von +{qb} nC auf {=(qb-qa)/2:1} nC: Sie verliert {=(qa+qb)/2:1} nC, also ist so viel negative Ladung (Elektronen) auf L übergegangen."),
            w("N = {=(qa+qb)/2:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=(a+b)/2}·10<sup>10</sup> elektron.", "N = {=(qa+qb)/2:1}·10<sup>−9</sup> / (1.6·10<sup>−19</sup>) = {=(a+b)/2}·10<sup>10</sup> electrons.", "N = {=(qa+qb)/2:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=(a+b)/2}·10<sup>10</sup> Elektronen."),
          ]),
        },
        { // k3 K (+), L nötr: elektronlar L'den K'ye
          vars: { a: { values: [4, 8, 12, 16, 20] }, qa: "round(16 * a) / 10" },
          answer: "a / 2",
          distractors: ["a", "a / 4", "2 * a", "3 * a / 2", "a / 2 + 1"],
          figure: (v, f) => kureFig(f, [{ x: 90, q: "+", et: "K", lab: labn(f, "qa", 1) }, { x: 250, q: "", et: "L", lab: labn(f, "", 0) }]),
          text: X((w) => w("Şekildeki özdeş iletken ve yalıtkan ayaklı K küresi +{qa} nC yüklü, L küresi yüksüzdür. Küreler birbirine dokundurulup ayrılınca elektronlar bir küreden ötekine geçiyor. Buna göre L'den K'ye geçen elektron sayısı kaç ×10<sup>10</sup>'dur? (e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)",
            "In the figure, the identical conducting sphere K on an insulating stand carries +{qa} nC and sphere L is uncharged. When the spheres are touched and separated, electrons move from one to the other. How many electrons, in units of 10<sup>10</sup>, pass from L to K? (e = 1.6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)",
            "In der Abbildung trägt die gleiche leitende Kugel K auf einem isolierenden Ständer +{qa} nC, die Kugel L ist ungeladen. Beim Kontakt und anschließenden Trennen wandern Elektronen von einer Kugel zur anderen. Wie viele Elektronen, in Einheiten von 10<sup>10</sup>, gehen von L auf K über? (e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)")),
          steps: X((w) => [
            w("K'nin yükü pozitif (elektron eksiği var); yük eşit paylaşılınca K'nin yükü +{qa} nC'tan +{=qa/2:1} nC'a iner, yani K'ye {=qa/2:1} nC'luk negatif yük (elektron) gelir.", "K is positive (electron deficit); when the charge is shared equally K goes from +{qa} nC to +{=qa/2:1} nC, so {=qa/2:1} nC of negative charge (electrons) arrives on K.", "K ist positiv (Elektronenmangel); bei gleichmäßiger Verteilung geht K von +{qa} nC auf +{=qa/2:1} nC, also kommt {=qa/2:1} nC negative Ladung (Elektronen) auf K an."),
            w("N = {=qa/2:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=a/2}·10<sup>10</sup> elektron (L'den K'ye).", "N = {=qa/2:1}·10<sup>−9</sup> / (1.6·10<sup>−19</sup>) = {=a/2}·10<sup>10</sup> electrons (from L to K).", "N = {=qa/2:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=a/2}·10<sup>10</sup> Elektronen (von L zu K)."),
          ]),
        },
        { // k4 K (−) topraklanır
          vars: { a: { values: [3, 4, 5, 6, 8, 10] }, qa: "round(16 * a) / 10" },
          answer: "a",
          distractors: ["a / 2", "2 * a", "a + 1", "a - 1", "a / 4"],
          figure: (v, f) => kureFig(f, [{ x: 170, q: "−", et: "K", lab: labn(f, "qa", -1) }], { zemin: 0 }),
          text: X((w) => w("Yalıtkan ayaklı iletken K küresi −{qa} nC yüklüdür. K küresi iletken bir telle topraklanıyor ve tamamen boşalıyor. Buna göre K'dan toprağa geçen elektron sayısı kaç ×10<sup>10</sup>'dur? (e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)",
            "The conducting sphere K on an insulating stand carries −{qa} nC. K is earthed with a conducting wire and discharges completely. How many electrons, in units of 10<sup>10</sup>, pass from K to the earth? (e = 1.6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)",
            "Die leitende Kugel K auf einem isolierenden Ständer trägt −{qa} nC. K wird mit einem leitenden Draht geerdet und entlädt sich vollständig. Wie viele Elektronen, in Einheiten von 10<sup>10</sup>, fließen von K zur Erde? (e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)")),
          steps: X((w) => [
            w("K negatif yüklü: fazla elektronları toprağa geçer ve yükü 0 olur; geçen yük {qa} nC'tur.", "K is negative: its excess electrons flow to the earth and its charge becomes 0; the charge that passes is {qa} nC.", "K ist negativ: Ihre überschüssigen Elektronen fließen zur Erde und ihre Ladung wird 0; die abgeflossene Ladung beträgt {qa} nC."),
            w("N = {qa}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=a}·10<sup>10</sup> elektron.", "N = {qa}·10<sup>−9</sup> / (1.6·10<sup>−19</sup>) = {=a}·10<sup>10</sup> electrons.", "N = {qa}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=a}·10<sup>10</sup> Elektronen."),
          ]),
        },
        { // k5 K (−) iki yüksüz küre ile aynı anda
          vars: { a: { values: [3, 6, 9, 12, 15] }, qa: "round(16 * a) / 10" },
          answer: "2 * a / 3",
          distractors: ["a / 3", "a / 2", "a", "3 * a / 2", "a / 4"],
          figure: (v, f) => kureFig(f, [{ x: 60, q: "−", et: "K", lab: labn(f, "qa", -1) }, { x: 170, q: "", et: "L", lab: labn(f, "", 0) }, { x: 280, q: "", et: "M", lab: labn(f, "", 0) }], { birlikte: true }),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K, L ve M kürelerinden K, −{qa} nC yüklüdür; L ve M yüksüzdür. Üç küre aynı anda birbirine dokunacak biçimde bir araya getirilip ayrılıyor. Buna göre K'dan L ve M'ye toplam kaç ×10<sup>10</sup> elektron geçer? (e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)",
            "Of the identical conducting spheres K, L and M on insulating stands, K carries −{qa} nC; L and M are uncharged. The three spheres are brought together so that they all touch at the same time and then separated. How many electrons in total, in units of 10<sup>10</sup>, pass from K to L and M? (e = 1.6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)",
            "Von den gleichen leitenden Kugeln K, L und M auf isolierenden Ständern trägt K −{qa} nC; L und M sind ungeladen. Die drei Kugeln werden so zusammengebracht, dass sie sich gleichzeitig berühren, und dann getrennt. Wie viele Elektronen, in Einheiten von 10<sup>10</sup>, gehen insgesamt von K auf L und M über? (e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)")),
          steps: X((w) => [
            w("Üç özdeş küre arasında yük eşit paylaşılır: her biri −{qa} / 3 = −{=qa/3:1} nC olur.", "The charge is shared equally among the three identical spheres: each gets −{qa} / 3 = −{=qa/3:1} nC.", "Die Ladung verteilt sich gleichmäßig auf die drei gleichen Kugeln: Jede erhält −{qa} / 3 = −{=qa/3:1} nC."),
            w("K'dan çıkan yük {qa} − {=qa/3:1} = {=2*qa/3:1} nC; N = {=2*qa/3:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=2*a/3}·10<sup>10</sup> elektron.", "The charge leaving K is {qa} − {=qa/3:1} = {=2*qa/3:1} nC; N = {=2*qa/3:1}·10<sup>−9</sup> / (1.6·10<sup>−19</sup>) = {=2*a/3}·10<sup>10</sup> electrons.", "Die von K abgeflossene Ladung beträgt {qa} − {=qa/3:1} = {=2*qa/3:1} nC; N = {=2*qa/3:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=2*a/3}·10<sup>10</sup> Elektronen."),
          ]),
        },
      ],
    });
  }


  // ---------- C2) ZOR: iki adımda geçen elektron sayısı ----------
  {
    const E = (w) => w("(e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)", "(e = 1.6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)", "(e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)");
    QB.add({
      id: "fiz10-kure-elektron-gecisi-iki-adim", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
      aile: AILE_C, unit: BIRIM_E,
      scenarios: [
        { // k1 K (−a), L (+b), M nötr: K–L, sonra L–M; L'den M'ye geçen elektron
          vars: { a: { values: [8, 12, 16, 20] }, b: { values: [4, 8, 12] }, qa: "round(16 * a) / 10", qb: "round(16 * b) / 10" },
          where: "a > b",
          answer: "(a - b) / 4",
          distractors: ["(a - b) / 2", "(a + b) / 4", "(a - b) / 8", "a / 4", "b / 4"],
          figure: (v, f) => kureFig(f, [{ x: 60, q: "−", et: "K", lab: labn(f, "qa", -1) }, { x: 170, q: "+", et: "L", lab: labn(f, "qb", 1) }, { x: 280, q: "", et: "M", lab: labn(f, "", 0) }]),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K, L ve M kürelerinin yükleri şekilde verilmiştir. Önce K ile L dokundurulup ayrılıyor, ardından L ile M dokundurulup ayrılıyor. Buna göre ikinci dokunmada L'den M'ye geçen elektron sayısı kaç ×10<sup>10</sup>'dur? " + E(w),
            "The charges of the identical conducting spheres K, L and M on insulating stands are given in the figure. First K and L are touched and separated, then L and M are touched and separated. How many electrons, in units of 10<sup>10</sup>, pass from L to M in the second contact? " + E(w),
            "Die Ladungen der gleichen leitenden Kugeln K, L und M auf isolierenden Ständern sind in der Abbildung angegeben. Zuerst werden K und L in Kontakt gebracht und getrennt, dann L und M. Wie viele Elektronen, in Einheiten von 10<sup>10</sup>, gehen im zweiten Kontakt von L auf M über? " + E(w))),
          steps: X((w) => [
            w("K–L: toplam −{qa} + {qb} = −{=(qa-qb):1} nC eşit paylaşılır; K = L = −{=(qa-qb)/2:1} nC.", "K–L: the total −{qa} + {qb} = −{=(qa-qb):1} nC is shared equally; K = L = −{=(qa-qb)/2:1} nC.", "K–L: Die Summe −{qa} + {qb} = −{=(qa-qb):1} nC wird gleichmäßig verteilt; K = L = −{=(qa-qb)/2:1} nC."),
            w("L–M: −{=(qa-qb)/2:1} nC yüksüz M ile paylaşılır; M = −{=(qa-qb)/4:1} nC. L'den M'ye geçen yük {=(qa-qb)/4:1} nC'tur.", "L–M: the −{=(qa-qb)/2:1} nC is shared with the uncharged M; M = −{=(qa-qb)/4:1} nC. The charge passing from L to M is {=(qa-qb)/4:1} nC.", "L–M: Die −{=(qa-qb)/2:1} nC werden mit der ungeladenen M geteilt; M = −{=(qa-qb)/4:1} nC. Von L nach M fließt eine Ladung von {=(qa-qb)/4:1} nC."),
            w("N = {=(qa-qb)/4:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=(a-b)/4}·10<sup>10</sup> elektron.", "N = {=(qa-qb)/4:1}·10<sup>−9</sup> / (1.6·10<sup>−19</sup>) = {=(a-b)/4}·10<sup>10</sup> electrons.", "N = {=(qa-qb)/4:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=(a-b)/4}·10<sup>10</sup> Elektronen."),
          ]),
        },
        { // k2 K (+a), L (−b): dokunma, sonra K topraklanır; topraktan K'ye geçen elektron
          vars: { a: { values: [8, 12, 16, 20, 24] }, b: { values: [2, 4, 6, 8] }, qa: "round(16 * a) / 10", qb: "round(16 * b) / 10" },
          where: "a > b",
          answer: "(a - b) / 2",
          distractors: ["(a + b) / 2", "a - b", "(a - b) / 4", "a / 2", "b / 2"],
          figure: (v, f) => kureFig(f, [{ x: 90, q: "+", et: "K", lab: labn(f, "qa", 1) }, { x: 250, q: "−", et: "L", lab: labn(f, "qb", -1) }], { zemin: 0 }),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinin yükleri +{qa} nC ve −{qb} nC'tur. Küreler dokundurulup ayrılıyor; ardından K küresi, şekildeki gibi topraklanıp tamamen boşalıyor. Buna göre topraktan K'ye geçen elektron sayısı kaç ×10<sup>10</sup>'dur? " + E(w),
            "The identical conducting spheres K and L on insulating stands carry +{qa} nC and −{qb} nC. They are touched and separated; then K is earthed as shown and discharges completely. How many electrons, in units of 10<sup>10</sup>, pass from the earth to K? " + E(w),
            "Die gleichen leitenden Kugeln K und L auf isolierenden Ständern tragen +{qa} nC und −{qb} nC. Sie werden in Kontakt gebracht und getrennt; danach wird K wie gezeigt geerdet und entlädt sich vollständig. Wie viele Elektronen, in Einheiten von 10<sup>10</sup>, gehen von der Erde auf K über? " + E(w))),
          steps: X((w) => [
            w("K–L: toplam {qa} − {qb} = {=qa-qb:1} nC eşit paylaşılır; K = L = +{=(qa-qb)/2:1} nC.", "K–L: the total {qa} − {qb} = {=qa-qb:1} nC is shared equally; K = L = +{=(qa-qb)/2:1} nC.", "K–L: Die Summe {qa} − {qb} = {=qa-qb:1} nC wird gleichmäßig verteilt; K = L = +{=(qa-qb)/2:1} nC."),
            w("K pozitif (elektron eksiği): topraklanınca topraktan K'ye {=(qa-qb)/2:1} nC'luk negatif yük (elektron) gelir.", "K is positive (electron deficit): when earthed, {=(qa-qb)/2:1} nC of negative charge (electrons) flows from the earth to K.", "K ist positiv (Elektronenmangel): Beim Erden fließt eine negative Ladung von {=(qa-qb)/2:1} nC (Elektronen) von der Erde auf K."),
            w("N = {=(qa-qb)/2:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=(a-b)/2}·10<sup>10</sup> elektron.", "N = {=(qa-qb)/2:1}·10<sup>−9</sup> / (1.6·10<sup>−19</sup>) = {=(a-b)/2}·10<sup>10</sup> electrons.", "N = {=(qa-qb)/2:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=(a-b)/2}·10<sup>10</sup> Elektronen."),
          ]),
        },
        { // k3 K (−a), L (−b), M (+c): K–L, sonra L–M; M'ye gelen elektron
          vars: { a: { values: [4, 8, 12] }, b: { values: [4, 8, 12] }, c: { values: [4, 8, 12, 16] }, qa: "round(16 * a) / 10", qb: "round(16 * b) / 10", qc: "round(16 * c) / 10" },
          answer: "(2 * c + a + b) / 4",
          distractors: ["(c + a + b) / 4", "(2 * c + a + b) / 2", "(2 * c + a + b) / 8", "(c + a) / 2", "(a + b) / 4"],
          figure: (v, f) => kureFig(f, [{ x: 60, q: "−", et: "K", lab: labn(f, "qa", -1) }, { x: 170, q: "−", et: "L", lab: labn(f, "qb", -1) }, { x: 280, q: "+", et: "M", lab: labn(f, "qc", 1) }]),
          text: X((w) => w("Şekilde yükleri verilen özdeş iletken ve yalıtkan ayaklı K, L, M kürelerinden önce K ile L, sonra L ile M birer kez dokundurulup ayrılıyor. Buna göre ikinci dokunmada M'ye geçen toplam elektron sayısı kaç ×10<sup>10</sup>'dur? " + E(w),
            "Of the identical conducting spheres K, L and M on insulating stands with the charges shown, first K and L and then L and M are touched once each and separated. How many electrons in total, in units of 10<sup>10</sup>, pass onto M in the second contact? " + E(w),
            "Von den gleichen leitenden Kugeln K, L und M auf isolierenden Ständern mit den gezeigten Ladungen werden zuerst K und L, dann L und M je einmal in Kontakt gebracht und getrennt. Wie viele Elektronen, in Einheiten von 10<sup>10</sup>, gehen im zweiten Kontakt insgesamt auf M über? " + E(w))),
          steps: X((w) => [
            w("K–L: toplam −{qa} − {qb} = −{=qa+qb:1} nC eşit paylaşılır; L = −{=(qa+qb)/2:1} nC.", "K–L: the total −{qa} − {qb} = −{=qa+qb:1} nC is shared equally; L = −{=(qa+qb)/2:1} nC.", "K–L: Die Summe −{qa} − {qb} = −{=qa+qb:1} nC wird gleichmäßig verteilt; L = −{=(qa+qb)/2:1} nC."),
            w("L–M: toplam −{=(qa+qb)/2:1} + {qc} = {=qc-(qa+qb)/2:1} nC eşit paylaşılır; M'nin son yükü {=(qc-(qa+qb)/2)/2:1} nC olur.", "L–M: the total −{=(qa+qb)/2:1} + {qc} = {=qc-(qa+qb)/2:1} nC is shared equally; the final charge of M is {=(qc-(qa+qb)/2)/2:1} nC.", "L–M: Die Summe −{=(qa+qb)/2:1} + {qc} = {=qc-(qa+qb)/2:1} nC wird gleichmäßig verteilt; die Endladung von M beträgt {=(qc-(qa+qb)/2)/2:1} nC."),
            w("M'nin yükü +{qc} nC'tan {=(qc-(qa+qb)/2)/2:1} nC'a iner: M'ye {=qc-(qc-(qa+qb)/2)/2:1} nC'luk negatif yük (elektron) geçer. N = {=qc-(qc-(qa+qb)/2)/2:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=(2*c+a+b)/4}·10<sup>10</sup> elektron.", "M goes from +{qc} nC to {=(qc-(qa+qb)/2)/2:1} nC: {=qc-(qc-(qa+qb)/2)/2:1} nC of negative charge (electrons) moves onto M. N = {=qc-(qc-(qa+qb)/2)/2:1}·10<sup>−9</sup> / (1.6·10<sup>−19</sup>) = {=(2*c+a+b)/4}·10<sup>10</sup> electrons.", "M geht von +{qc} nC auf {=(qc-(qa+qb)/2)/2:1} nC: Es gehen {=qc-(qc-(qa+qb)/2)/2:1} nC negative Ladung (Elektronen) auf M über. N = {=qc-(qc-(qa+qb)/2)/2:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=(2*c+a+b)/4}·10<sup>10</sup> Elektronen."),
          ]),
        },
        { // k4 K (−a), L (+b): K topraklanır, sonra K–L; K'dan çıkan toplam elektron
          vars: { a: { values: [4, 6, 8, 10, 12] }, b: { values: [4, 8, 12] }, qa: "round(16 * a) / 10", qb: "round(16 * b) / 10" },
          answer: "a + b / 2",
          distractors: ["a", "a + b", "a - b / 2", "a / 2 + b / 2", "b / 2"],
          figure: (v, f) => kureFig(f, [{ x: 90, q: "−", et: "K", lab: labn(f, "qa", -1) }, { x: 250, q: "+", et: "L", lab: labn(f, "qb", 1) }], { zemin: 0 }),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinin yükleri −{qa} nC ve +{qb} nC'tur. Önce K küresi şekildeki gibi topraklanıp bağlantı kesiliyor, sonra K ile L dokundurulup ayrılıyor. Buna göre bu iki işlemde K'dan çıkan toplam elektron sayısı kaç ×10<sup>10</sup>'dur? " + E(w),
            "The identical conducting spheres K and L on insulating stands carry −{qa} nC and +{qb} nC. First K is earthed as shown and the connection is removed, then K and L are touched and separated. How many electrons in total, in units of 10<sup>10</sup>, leave K in these two steps? " + E(w),
            "Die gleichen leitenden Kugeln K und L auf isolierenden Ständern tragen −{qa} nC und +{qb} nC. Zuerst wird K wie gezeigt geerdet und die Verbindung entfernt, dann werden K und L in Kontakt gebracht und getrennt. Wie viele Elektronen, in Einheiten von 10<sup>10</sup>, verlassen K in diesen beiden Schritten insgesamt? " + E(w))),
          steps: X((w) => [
            w("Topraklanınca K'nin −{qa} nC'luk fazlası toprağa gider: K = 0; ilk adımda K'dan {qa} nC'luk yük çıkar.", "When earthed, K's −{qa} nC surplus flows to the earth: K = 0; in the first step a charge of {qa} nC leaves K.", "Beim Erden fließt der Überschuss von −{qa} nC von K zur Erde: K = 0; im ersten Schritt verlässt eine Ladung von {qa} nC die Kugel K."),
            w("K (0) ile L (+{qb} nC) dokunur: her biri +{=qb/2:1} nC olur; K'nin yükü 0'dan +{=qb/2:1} nC'a çıktığı için K'dan {=qb/2:1} nC'luk negatif yük (elektron) L'ye geçer.", "K (0) touches L (+{qb} nC): each gets +{=qb/2:1} nC; since K's charge rises from 0 to +{=qb/2:1} nC, {=qb/2:1} nC of negative charge (electrons) moves from K to L.", "K (0) berührt L (+{qb} nC): Jede erhält +{=qb/2:1} nC; da die Ladung von K von 0 auf +{=qb/2:1} nC steigt, wandern {=qb/2:1} nC negative Ladung (Elektronen) von K zu L."),
            w("Toplam yük {=qa+qb/2:1} nC; N = {=qa+qb/2:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=a+b/2}·10<sup>10</sup> elektron.", "Total charge {=qa+qb/2:1} nC; N = {=qa+qb/2:1}·10<sup>−9</sup> / (1.6·10<sup>−19</sup>) = {=a+b/2}·10<sup>10</sup> electrons.", "Gesamtladung {=qa+qb/2:1} nC; N = {=qa+qb/2:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=a+b/2}·10<sup>10</sup> Elektronen."),
          ]),
        },
        { // k5 K (−a), L, M nötr: K–L, sonra K–M; M'nin son elektron fazlası
          vars: { a: { values: [8, 12, 16, 20, 24] }, qa: "round(16 * a) / 10" },
          answer: "a / 4",
          distractors: ["a / 2", "a / 8", "a / 4 + 1", "3 * a / 4", "a"],
          figure: (v, f) => kureFig(f, [{ x: 60, q: "−", et: "K", lab: labn(f, "qa", -1) }, { x: 170, q: "", et: "L", lab: labn(f, "", 0) }, { x: 280, q: "", et: "M", lab: labn(f, "", 0) }]),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K, L ve M kürelerinden yalnız K, −{qa} nC yüklüdür. K önce L ile, sonra M ile dokundurulup her seferinde ayrılıyor. Buna göre M küresinde son durumda kaç ×10<sup>10</sup> fazla elektron bulunur? " + E(w),
            "Of the identical conducting spheres K, L and M on insulating stands only K is charged, with −{qa} nC. K is touched first to L and then to M, separating each time. How many surplus electrons, in units of 10<sup>10</sup>, are on sphere M in the end? " + E(w),
            "Von den gleichen leitenden Kugeln K, L und M auf isolierenden Ständern ist nur K geladen, mit −{qa} nC. K wird zuerst mit L und dann mit M in Kontakt gebracht und jedes Mal getrennt. Wie viele überschüssige Elektronen, in Einheiten von 10<sup>10</sup>, befinden sich am Ende auf der Kugel M? " + E(w))),
          steps: X((w) => [
            w("K–L: −{qa} nC eşit paylaşılır; K = L = −{=qa/2:1} nC.", "K–L: the −{qa} nC is shared equally; K = L = −{=qa/2:1} nC.", "K–L: Die −{qa} nC werden gleichmäßig verteilt; K = L = −{=qa/2:1} nC."),
            w("K–M: K'nin −{=qa/2:1} nC'ı yüksüz M ile paylaşılır; M = −{=qa/4:1} nC.", "K–M: K's −{=qa/2:1} nC is shared with the uncharged M; M = −{=qa/4:1} nC.", "K–M: Die −{=qa/2:1} nC von K werden mit der ungeladenen M geteilt; M = −{=qa/4:1} nC."),
            w("Fazla elektron sayısı N = {=qa/4:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=a/4}·10<sup>10</sup>.", "Surplus electrons N = {=qa/4:1}·10<sup>−9</sup> / (1.6·10<sup>−19</sup>) = {=a/4}·10<sup>10</sup>.", "Überschüssige Elektronen N = {=qa/4:1}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {=a/4}·10<sup>10</sup>."),
          ]),
        },
      ],
    });
  }


  // ---------- C3) AÇIK UÇLU: dokunma + topraklama, elektron sayısı ve yönü ----------
  {
    const E = (w) => w("(e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)", "(e = 1.6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)", "(e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)");
    const iki = (f, a, b) => kureFig(f, [{ x: 90, q: a[0], et: "K", lab: a[1] }, { x: 250, q: b[0], et: "L", lab: b[1] }], { zemin: 0 });
    QB.add({
      id: "yazili-kure-elektron-sayisi-dokunma-topraklama", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
      aile: AILE_C, type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: BIRIM_E, answer: "n1", decimals: 0,
          text: L3("(1) işleminde K ile L arasında geçen elektron sayısı kaç ×10<sup>10</sup>'dur? (e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)", "In step (1), how many electrons, in units of 10<sup>10</sup>, pass between K and L? (e = 1.6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)", "Wie viele Elektronen, in Einheiten von 10<sup>10</sup>, gehen in Schritt (1) zwischen K und L über? (e = 1,6·10<sup>−19</sup> C; 1 nC = 10<sup>−9</sup> C)"),
          solution: L3("Dokunmadan sonra her küre toplam yükün yarısını alır: son yük {ff} nC. K'nin yükü {qk} nC'tan {ff} nC'a değiştiği için geçen yük {gq} nC; N = {gq}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {n1}·10<sup>10</sup>.", "After the touch each sphere gets half of the total: the final charge is {ff} nC. K's charge changes from {qk} nC to {ff} nC, so the charge that passes is {gq} nC; N = {gq}·10<sup>−9</sup> / (1.6·10<sup>−19</sup>) = {n1}·10<sup>10</sup>.", "Nach dem Kontakt erhält jede Kugel die Hälfte der Summe: Die Endladung beträgt {ff} nC. Die Ladung von K ändert sich von {qk} nC auf {ff} nC, die übergegangene Ladung beträgt also {gq} nC; N = {gq}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {n1}·10<sup>10</sup>.") },
        { kind: "select", points: 1,
          text: L3("(1) işleminde elektronlar hangi yönde geçer?", "In step (1), in which direction do the electrons pass?", "In welche Richtung gehen die Elektronen in Schritt (1) über?"),
          options: [L3("K'dan L'ye", "From K to L", "Von K zu L"), L3("L'den K'ye", "From L to K", "Von L zu K"), L3("Elektron geçişi olmaz", "No electrons pass", "Es gehen keine Elektronen über")],
          answer: "d",
          solution: L3("Elektronlar, elektron fazlası olan (daha negatif) küreden elektron eksiği olan (daha pozitif) küreye geçer: {if:d == 1|K'dan L'ye|L'den K'ye}.", "Electrons pass from the sphere with more electrons (more negative) to the sphere with fewer electrons (more positive): {if:d == 1|from K to L|from L to K}.", "Elektronen gehen von der Kugel mit mehr Elektronen (negativer) zur Kugel mit weniger Elektronen (positiver) über: {if:d == 1|von K zu L|von L zu K}.") },
        { kind: "number", points: 2, unit: BIRIM_E, answer: "n2", decimals: 0,
          text: L3("(2) işleminde K topraklandığında K ile toprak arasında geçen elektron sayısı kaç ×10<sup>10</sup>'dur?", "When K is earthed in step (2), how many electrons, in units of 10<sup>10</sup>, pass between K and the earth?", "Wie viele Elektronen, in Einheiten von 10<sup>10</sup>, gehen beim Erden von K in Schritt (2) zwischen K und der Erde über?"),
          solution: L3("K'nin yükü {ff} nC'tan 0'a gider; geçen yük {gf} nC, N = {gf}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {n2}·10<sup>10</sup>.", "K's charge goes from {ff} nC to 0; the charge that passes is {gf} nC, N = {gf}·10<sup>−9</sup> / (1.6·10<sup>−19</sup>) = {n2}·10<sup>10</sup>.", "Die Ladung von K geht von {ff} nC auf 0; die übergegangene Ladung beträgt {gf} nC, N = {gf}·10<sup>−9</sup> / (1,6·10<sup>−19</sup>) = {n2}·10<sup>10</sup>.") },
        { kind: "text", points: 3,
          text: L3("(2) işleminde elektronların K ile toprak arasında hangi yönde geçtiğini ve neden geçtiğini açıklayınız. İşlemden sonra L küresinin yükü değişir mi?", "Explain in which direction the electrons pass between K and the earth in step (2) and why. Does the charge of sphere L change afterwards?", "Erkläre, in welche Richtung die Elektronen in Schritt (2) zwischen K und der Erde fließen und warum. Ändert sich danach die Ladung der Kugel L?"),
          model: L3("K, (1)'den sonra {if:sg|elektron fazlası olan, yani negatif yüklü bir küredir; fazla elektronlar birbirini ittiği için toprağa geçer ve K'nin yükü sıfırlanır|elektron eksiği olan, yani pozitif yüklü bir küredir; toprak elektron verir, K'nin elektron eksiği kapanır ve yükü sıfırlanır}. Toprak çok büyük bir iletken gibi davranarak yük alıp verebilir. L küresi K'dan ayrı olduğu için topraklama onun yükünü değiştirmez; L, (1)'deki yükünü korur.", "After (1), K is {if:sg|a sphere with surplus electrons, i.e. negative; the surplus electrons repel one another and flow to the earth, and K's charge becomes zero|a sphere with an electron deficit, i.e. positive; the earth supplies electrons, K's deficit is filled and its charge becomes zero}. The earth acts like a very large conductor that can take or give charge. L is separate from K, so earthing does not change its charge; L keeps its charge from (1).", "Nach (1) ist K {if:sg|eine Kugel mit Elektronenüberschuss, also negativ; die überschüssigen Elektronen stoßen sich ab und fließen zur Erde, K wird ungeladen|eine Kugel mit Elektronenmangel, also positiv; die Erde liefert Elektronen, der Mangel von K wird aufgefüllt und K wird ungeladen}. Die Erde wirkt wie ein sehr großer Leiter, der Ladung aufnehmen und abgeben kann. L ist von K getrennt, die Erdung ändert ihre Ladung also nicht; L behält die Ladung aus (1)."),
          rubric: [
            { points: 1, text: L3("Elektron yönünü K'nin yük işaretine göre doğru belirler (negatifse toprağa, pozitifse topraktan).", "Gives the electron direction correctly from the sign of K's charge (to the earth if negative, from the earth if positive).", "Bestimmt die Elektronenrichtung richtig aus dem Vorzeichen der Ladung von K (negativ: zur Erde, positiv: von der Erde).") },
            { points: 1, text: L3("Geçişin nedenini (fazla elektronların itmesi / eksik elektronların çekmesi, K'nin yüksüz hâle gelmesi) açıklar.", "Explains the reason (surplus electrons repel / deficit attracts, K becomes uncharged).", "Erklärt den Grund (Überschuss stößt ab / Mangel zieht an, K wird ungeladen).") },
            { points: 1, text: L3("L'nin yükünün değişmediğini belirtir.", "States that L's charge does not change.", "Gibt an, dass sich die Ladung von L nicht ändert.") },
          ] },
      ],
      scenarios: [
        { // k1 K −a, L +b (a > b)
          vars: { a: { values: [8, 12, 16, 20] }, b: { values: [2, 4, 6] }, qa: "round(16 * a) / 10", qb: "round(16 * b) / 10", qk: "-qa", ff: "-(qa - qb) / 2", gq: "(qa + qb) / 2", gf: "(qa - qb) / 2", n1: "(a + b) / 2", n2: "(a - b) / 2", d: 1, sg: 1 },
          where: "a > b",
          figure: (v, f) => iki(f, ["−", labn(f, "qa", -1)], ["+", labn(f, "qb", 1)]),
          text: X((w) => w("Bir deneyde yalıtkan ayaklı özdeş iletken K ve L kürelerinin yükleri şekilde verilmiştir. (1) K ile L dokundurulup ayrılıyor; (2) K küresi şekildeki gibi topraklanıp toprak bağlantısı kesiliyor. ", "In an experiment the charges of the identical conducting spheres K and L on insulating stands are given in the figure. (1) K and L are touched and separated; (2) sphere K is earthed as shown and the earth connection is removed. ", "Bei einem Versuch sind die Ladungen der gleichen leitenden Kugeln K und L auf isolierenden Ständern in der Abbildung angegeben. (1) K und L werden in Kontakt gebracht und getrennt; (2) die Kugel K wird wie gezeigt geerdet und die Erdverbindung entfernt. ") + E(w)),
        },
        { // k2 K +a, L −b (a > b)
          vars: { a: { values: [8, 12, 16, 20] }, b: { values: [2, 4, 6] }, qa: "round(16 * a) / 10", qb: "round(16 * b) / 10", qk: "qa", ff: "(qa - qb) / 2", gq: "(qa + qb) / 2", gf: "(qa - qb) / 2", n1: "(a + b) / 2", n2: "(a - b) / 2", d: 2, sg: 0 },
          where: "a > b",
          figure: (v, f) => iki(f, ["+", labn(f, "qa", 1)], ["−", labn(f, "qb", -1)]),
          text: X((w) => w("Pozitif yüklü K küresi ile negatif yüklü L küresi (özdeş, iletken, yalıtkan ayaklı) şekilde görülüyor. Sırasıyla: (1) K ile L dokundurulup ayrılıyor; (2) K küresi topraklanıp bağlantı kesiliyor. ", "The positively charged sphere K and the negatively charged sphere L (identical, conducting, on insulating stands) are shown in the figure. In order: (1) K and L are touched and separated; (2) sphere K is earthed and the connection is removed. ", "Die positiv geladene Kugel K und die negativ geladene Kugel L (gleich, leitend, auf isolierenden Ständern) sind in der Abbildung zu sehen. Der Reihe nach: (1) K und L werden in Kontakt gebracht und getrennt; (2) die Kugel K wird geerdet und die Verbindung entfernt. ") + E(w)),
        },
        { // k3 K −a, L −b (a > b)
          vars: { a: { values: [8, 12, 16, 20] }, b: { values: [2, 4, 6] }, qa: "round(16 * a) / 10", qb: "round(16 * b) / 10", qk: "-qa", ff: "-(qa + qb) / 2", gq: "(qa - qb) / 2", gf: "(qa + qb) / 2", n1: "(a - b) / 2", n2: "(a + b) / 2", d: 1, sg: 1 },
          where: "a > b",
          figure: (v, f) => iki(f, ["−", labn(f, "qa", -1)], ["−", labn(f, "qb", -1)]),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinin ikisi de negatif yüklüdür (şekil). Bir öğrenci önce K ile L'yi dokundurup ayırıyor, sonra K küresini topraklayıp toprak bağlantısını kesiyor. ", "Both of the identical conducting spheres K and L on insulating stands are negatively charged (figure). A student first touches K and L and separates them, then earths sphere K and removes the earth connection. ", "Die gleichen leitenden Kugeln K und L auf isolierenden Ständern sind beide negativ geladen (Abbildung). Eine Schülerin berührt zuerst K mit L und trennt sie, dann erdet sie die Kugel K und entfernt die Erdverbindung. ") + E(w)),
        },
        { // k4 K +a, L +b (b > a)
          vars: { a: { values: [4, 6, 8, 10] }, b: { values: [12, 16, 20, 24] }, qa: "round(16 * a) / 10", qb: "round(16 * b) / 10", qk: "qa", ff: "(qa + qb) / 2", gq: "(qb - qa) / 2", gf: "(qa + qb) / 2", n1: "(b - a) / 2", n2: "(a + b) / 2", d: 1, sg: 0 },
          figure: (v, f) => iki(f, ["+", labn(f, "qa", 1)], ["+", labn(f, "qb", 1)]),
          text: X((w) => w("Şekildeki özdeş iletken K ve L küreleri yalıtkan ayaklıdır ve ikisi de pozitif yüklüdür; L, K'dan daha fazla yüklüdür. İşlemler: (1) K ile L dokundurulup ayrılıyor; (2) K küresi topraklanıp bağlantı kesiliyor. ", "The identical conducting spheres K and L in the figure stand on insulating stands and are both positively charged; L carries more charge than K. Steps: (1) K and L are touched and separated; (2) sphere K is earthed and the connection is removed. ", "Die gleichen leitenden Kugeln K und L in der Abbildung stehen auf isolierenden Ständern und sind beide positiv geladen; L trägt mehr Ladung als K. Schritte: (1) K und L werden in Kontakt gebracht und getrennt; (2) die Kugel K wird geerdet und die Verbindung entfernt. ") + E(w)),
        },
        { // k5 K nötr, L −b
          vars: { b: { values: [8, 12, 16, 20, 24] }, qb: "round(16 * b) / 10", qk: "0", ff: "-qb / 2", gq: "qb / 2", gf: "qb / 2", n1: "b / 2", n2: "b / 2", d: 2, sg: 1 },
          figure: (v, f) => iki(f, ["", labn(f, "", 0)], ["−", labn(f, "qb", -1)]),
          text: X((w) => w("Yüksüz K küresi ile −{qb} nC yüklü L küresi (özdeş, iletken, yalıtkan ayaklı) şekilde görülüyor. Önce K ile L dokundurulup ayrılıyor (1); sonra K küresi topraklanıp toprak bağlantısı kesiliyor (2). ", "The uncharged sphere K and the sphere L with −{qb} nC (identical, conducting, on insulating stands) are shown in the figure. First K and L are touched and separated (1); then sphere K is earthed and the earth connection is removed (2). ", "Die ungeladene Kugel K und die Kugel L mit −{qb} nC (gleich, leitend, auf isolierenden Ständern) sind in der Abbildung zu sehen. Zuerst werden K und L in Kontakt gebracht und getrennt (1); dann wird die Kugel K geerdet und die Erdverbindung entfernt (2). ") + E(w)),
        },
      ],
    });
  }


  // ======================= ISI (9. sınıf, açık uçlu) =======================
  // ---------- I1) Elektrikli ısıtıcı: kaynama süresi ve buharlaşan su ----------
  {
    const T = (tr, en, de) => L3(tr, en, de);
    const D1 = X((w) => w("(c<sub>su</sub> = 4,2 kJ/kg·°C; suyun buharlaşma ısısı L<sub>b</sub> = 2250 kJ/kg; normal basınç, ısı kaybı yoktur.) Buna göre aşağıdaki soruları cevaplayınız.",
      "(c<sub>water</sub> = 4.2 kJ/kg·°C; latent heat of vaporization of water L<sub>v</sub> = 2250 kJ/kg; normal pressure, no heat loss.) Answer the following questions.",
      "(c<sub>Wasser</sub> = 4,2 kJ/kg·°C; Verdampfungswärme von Wasser L<sub>v</sub> = 2250 kJ/kg; Normaldruck, keine Wärmeverluste.) Beantworte die folgenden Fragen."));
    // Seçenek sırası kurguya göre döner (rot): doğru seçeneğin yeri kurgudan kurguya değişir.
    const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });
    QB.add({
      id: "yazili-isi-isitici-su-kaynama-buharlasma", subject: "fizik", topic: "isi", grade: 9, level: 2,
      outcome: "FİZ.9.4.3", type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: U("kJ"), answer: "Q1", decimals: 1,
          text: T("Su {T0} °C'den kaynama sıcaklığı olan 100 °C'ye çıkarken kaç kJ ısı alır?", "How much heat, in kJ, does the water absorb while warming from {T0} °C to its boiling point of 100 °C?", "Wie viel Wärme in kJ nimmt das Wasser beim Erwärmen von {T0} °C auf den Siedepunkt von 100 °C auf?"),
          partial: [{ points: 1, text: T("Q = m·c·ΔT bağıntısını doğru yazar.", "Writes Q = m·c·ΔT correctly.", "Schreibt Q = m·c·ΔT richtig auf.") }],
          solution: T("Q<sub>1</sub> = m·c·ΔT = {m} · 4,2 · (100 − {T0}) = {Q1:1} kJ.", "Q<sub>1</sub> = m·c·ΔT = {m} · 4.2 · (100 − {T0}) = {Q1:1} kJ.", "Q<sub>1</sub> = m·c·ΔT = {m} · 4,2 · (100 − {T0}) = {Q1:1} kJ.") },
        { kind: "number", points: 2, unit: T("s", "s", "s"), answer: "ts", decimals: 0,
          text: T("Isıtıcı {P} W gücünde çalıştığına göre su kaç saniyede kaynamaya başlar?", "The heater works at a power of {P} W. After how many seconds does the water start to boil?", "Die Heizung arbeitet mit einer Leistung von {P} W. Nach wie vielen Sekunden beginnt das Wasser zu sieden?"),
          solution: T("t = Q / P = {Q1:1} · 1000 / {P} = {ts:0} s.", "t = Q / P = {Q1:1} · 1000 / {P} = {ts:0} s.", "t = Q / P = {Q1:1} · 1000 / {P} = {ts:0} s.") },
        { kind: "number", points: 3, unit: U("g"), answer: "mb", decimals: 0,
          text: T("Su kaynamaya başladıktan sonra ısıtıcı {t2} dakika daha aynı güçle çalışıyor. Bu sürede kaç gram su buharlaşır?", "After the water has started to boil the heater runs for another {t2} minutes at the same power. How many grams of water evaporate in this time?", "Nachdem das Wasser zu sieden begonnen hat, läuft die Heizung noch {t2} Minuten mit derselben Leistung. Wie viel Gramm Wasser verdampfen in dieser Zeit?"),
          partial: [{ points: 1, text: T("Bu sürede verilen ısıyı P·t ile hesaplar.", "Calculates the heat supplied in this time as P·t.", "Berechnet die in dieser Zeit zugeführte Wärme als P·t.") }, { points: 1, text: T("Hâl değişiminde Q = m·L bağıntısını kullanır.", "Uses Q = m·L for the change of state.", "Verwendet Q = m·L für den Phasenübergang.") }],
          solution: T("Q = P·t = {P} · {t2} · 60 = {=P*t2*60:0} J = {=P*t2*60/1000:1} kJ. m = Q / L<sub>b</sub> = {=P*t2*60/1000:1} / 2250 = {=P*t2*60/1000/2250:3} kg = {mb:0} g.", "Q = P·t = {P} · {t2} · 60 = {=P*t2*60:0} J = {=P*t2*60/1000:1} kJ. m = Q / L<sub>v</sub> = {=P*t2*60/1000:1} / 2250 = {=P*t2*60/1000/2250:3} kg = {mb:0} g.", "Q = P·t = {P} · {t2} · 60 = {=P*t2*60:0} J = {=P*t2*60/1000:1} kJ. m = Q / L<sub>v</sub> = {=P*t2*60/1000:1} / 2250 = {=P*t2*60/1000/2250:3} kg = {mb:0} g.") },
        { kind: "select", points: 1,
          text: T("Su kaynarken (buharlaşırken) ısıtıcı çalışmaya devam ediyorsa kalan suyun sıcaklığı nasıl değişir?", "While the water is boiling (evaporating) and the heater keeps running, how does the temperature of the remaining water change?", "Wie ändert sich die Temperatur des restlichen Wassers, während es siedet (verdampft) und die Heizung weiterläuft?"),
          options: ROT(T("100 °C'nin üzerine çıkar", "Rises above 100 °C", "Steigt über 100 °C"), T("100 °C'de sabit kalır", "Stays constant at 100 °C", "Bleibt konstant bei 100 °C"), T("100 °C'nin altına düşer", "Falls below 100 °C", "Fällt unter 100 °C")),
          answer: "ans",
          solution: T("Saf madde hâl değiştirirken sıcaklığı sabit kalır; verilen ısı sıcaklığı değil, hâli (potansiyel enerjiyi) değiştirir.", "A pure substance keeps a constant temperature while it changes state; the supplied heat changes the state (potential energy), not the temperature.", "Ein reiner Stoff behält beim Phasenübergang seine Temperatur; die zugeführte Wärme ändert den Zustand (potentielle Energie), nicht die Temperatur.") },
        { kind: "text", points: 3,
          text: T("Kaynama sırasında ısıtıcı ısı vermeye devam ettiği hâlde suyun sıcaklığının neden artmadığını, bu ısının ne için kullanıldığını açıklayınız.", "Explain why the temperature of the water does not rise while boiling even though the heater keeps supplying heat, and what this heat is used for.", "Erkläre, warum die Temperatur des Wassers beim Sieden nicht steigt, obwohl die Heizung weiter Wärme liefert, und wofür diese Wärme verwendet wird."),
          model: T("Kaynama sırasında verilen ısı, su taneciklerinin ortalama kinetik enerjisini (sıcaklığı) artırmaz; tanecikler arasındaki bağları koparıp sıvı tanecikleri gaz hâline geçirmek için kullanılır, yani taneciklerin potansiyel enerjisini artırır. Bu yüzden sıcaklık 100 °C'de sabit kalır, iç enerji ise artar.", "During boiling the heat supplied does not raise the average kinetic energy (temperature) of the water particles; it is used to break the bonds between the particles and turn the liquid into gas, i.e. it raises their potential energy. So the temperature stays at 100 °C while the internal energy increases.", "Beim Sieden erhöht die zugeführte Wärme nicht die mittlere kinetische Energie (Temperatur) der Wasserteilchen; sie wird verwendet, um die Bindungen zwischen den Teilchen zu lösen und die Flüssigkeit in Gas zu verwandeln, erhöht also ihre potentielle Energie. Die Temperatur bleibt deshalb bei 100 °C, die innere Energie nimmt zu."),
          rubric: [
            { points: 1, text: T("Sıcaklığın taneciklerin ortalama kinetik enerjisiyle ilgili olduğunu ve kaynamada değişmediğini belirtir.", "States that temperature relates to the average kinetic energy of the particles and does not change during boiling.", "Gibt an, dass die Temperatur mit der mittleren kinetischen Energie der Teilchen zusammenhängt und sich beim Sieden nicht ändert.") },
            { points: 1, text: T("Isının tanecikler arası bağları koparmak (hâl değiştirmek) için harcandığını söyler.", "Says that the heat is used to break the bonds between particles (to change state).", "Sagt, dass die Wärme zum Lösen der Bindungen zwischen den Teilchen (zum Phasenübergang) verwendet wird.") },
            { points: 1, text: T("İç enerjinin (potansiyel enerjinin) arttığını belirtir.", "States that the internal energy (potential energy) increases.", "Gibt an, dass die innere Energie (potentielle Energie) zunimmt.") },
          ] },
      ],
      scenarios: [
        { // k1 ev çaydanlığı
          vars: { rot: "0", ans: "2", m: { values: [1, 1.5, 2] }, T0: { values: [15, 20, 25] }, P: { values: [1500, 1800, 2250] }, t2: { values: [2, 3, 4, 5] }, Q1: "m * 4.2 * (100 - T0)", ts: "Q1 * 1000 / P", mb: "P * t2 * 60 / 2250" },
          where: ["abs(ts - round(ts)) < 0.000001", "mb < m * 1000 * 0.4"],
          text: X((w) => w("Bir ev çaydanlığına {T0} °C sıcaklıkta {m} kg musluk suyu konuyor ve çaydanlık içindeki elektrikli ısıtıcı açılıyor; çaydanlığın kapağı açıktır. ", "{m} kg of tap water at {T0} °C is poured into a kettle and its built-in electric heater is switched on; the lid is open. ", "In einen Wasserkocher werden {m} kg Leitungswasser von {T0} °C gefüllt und die eingebaute elektrische Heizung eingeschaltet; der Deckel ist offen. ") + D1[w("tr", "en", "de")]),
        },
        { // k2 laboratuvar beheri
          vars: { rot: "1", ans: "1", m: { values: [0.2, 0.3, 0.4, 0.5] }, T0: { values: [20, 25] }, P: { values: [300, 450, 600] }, t2: { values: [5, 10, 15] }, Q1: "m * 4.2 * (100 - T0)", ts: "Q1 * 1000 / P", mb: "P * t2 * 60 / 2250" },
          where: ["abs(ts - round(ts)) < 0.000001", "mb < m * 1000 * 0.5"],
          text: X((w) => w("Fizik laboratuvarında bir öğrenci, içinde {T0} °C sıcaklıkta {m} kg saf su bulunan açık bir beheri, daldırma tipi bir elektrikli ısıtıcıyla ısıtıyor. ", "In the physics lab a student heats an open beaker containing {m} kg of pure water at {T0} °C with an immersion electric heater. ", "Im Physiklabor erhitzt ein Schüler ein offenes Becherglas mit {m} kg reinem Wasser von {T0} °C mit einem elektrischen Tauchsieder. ") + D1[w("tr", "en", "de")]),
        },
        { // k3 hastane sterilizatör kazanı
          vars: { rot: "2", ans: "3", m: { values: [3, 4, 5] }, T0: { values: [20, 25] }, P: { values: [2250, 3000] }, t2: { values: [4, 6, 8] }, Q1: "m * 4.2 * (100 - T0)", ts: "Q1 * 1000 / P", mb: "P * t2 * 60 / 2250" },
          where: ["abs(ts - round(ts)) < 0.000001", "mb < m * 1000 * 0.4"],
          text: X((w) => w("Bir sağlık merkezinde alet sterilizasyonu için kullanılan açık su kazanına {T0} °C sıcaklıkta {m} kg su doldurulup elektrikli ısıtıcı çalıştırılıyor. ", "At a health centre, {m} kg of water at {T0} °C is poured into an open water tank used for sterilising instruments and the electric heater is switched on. ", "In einem Gesundheitszentrum werden {m} kg Wasser von {T0} °C in einen offenen Wasserkessel zur Sterilisation von Instrumenten gefüllt und die elektrische Heizung eingeschaltet. ") + D1[w("tr", "en", "de")]),
        },
        { // k4 kamp: küçük seyyar su ısıtıcısı
          vars: { rot: "0", ans: "2", m: { values: [0.5, 0.75, 1] }, T0: { values: [10, 15, 20] }, P: { values: [600, 900, 1200] }, t2: { values: [3, 5, 6] }, Q1: "m * 4.2 * (100 - T0)", ts: "Q1 * 1000 / P", mb: "P * t2 * 60 / 2250" },
          where: ["abs(ts - round(ts)) < 0.000001", "mb < m * 1000 * 0.5"],
          text: X((w) => w("Bir karavan seyahatinde, akarsudan alınan {T0} °C sıcaklıkta {m} kg su küçük bir seyyar elektrikli su ısıtıcısına konuyor; ısıtıcı açık kapla çalışıyor. ", "On a caravan trip, {m} kg of stream water at {T0} °C is put into a small portable electric water heater that works with an open lid. ", "Auf einer Wohnwagenreise werden {m} kg Bachwasser von {T0} °C in einen kleinen tragbaren elektrischen Wassererhitzer gefüllt, der mit offenem Deckel arbeitet. ") + D1[w("tr", "en", "de")]),
        },
        { // k5 kafe buhar makinesi kazanı
          vars: { rot: "1", ans: "1", m: { values: [1, 2, 3] }, T0: { values: [10, 15, 20] }, P: { values: [1500, 2250, 3000] }, t2: { values: [2, 3, 4] }, Q1: "m * 4.2 * (100 - T0)", ts: "Q1 * 1000 / P", mb: "P * t2 * 60 / 2250" },
          where: ["abs(ts - round(ts)) < 0.000001", "mb < m * 1000 * 0.4"],
          text: X((w) => w("Bir kafenin köpük ve buhar makinesinin açık kazanına {T0} °C sıcaklıkta {m} kg su konuyor; kazandaki elektrikli ısıtıcı çalıştırılıyor. ", "{m} kg of water at {T0} °C is put into the open boiler of a café's steam-and-froth machine and the electric heater in the boiler is switched on. ", "In den offenen Kessel der Dampf- und Schaummaschine eines Cafés werden {m} kg Wasser von {T0} °C gefüllt und die elektrische Heizung im Kessel eingeschaltet. ") + D1[w("tr", "en", "de")]),
        },
      ],
    });
  }


  // ---------- I2) Sıcak metal parça + soğuk su: ısıl denge ve öz ısı ----------
  {
    const T = (tr, en, de) => L3(tr, en, de);
    const D2 = X((w) => w("(c<sub>su</sub> = 4,2 kJ/kg·°C; ısı kaybı ve kabın ısı alışverişi önemsizdir.) Buna göre aşağıdaki soruları cevaplayınız.",
      "(c<sub>water</sub> = 4.2 kJ/kg·°C; heat loss and heat exchange of the container are negligible.) Answer the following questions.",
      "(c<sub>Wasser</sub> = 4,2 kJ/kg·°C; Wärmeverluste und der Wärmeaustausch des Gefäßes sind vernachlässigbar.) Beantworte die folgenden Fragen."));
    const SAR = (a) => ({ values: a });
    const ortak = { mm: SAR([0.1, 0.2, 0.25, 0.4, 0.5]), ms: SAR([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), Ts: SAR([15, 20, 25]), Td: SAR([22, 24, 26, 28, 30, 32, 35, 40]),
      Qs: "ms * 4.2 * (Td - Ts)", c: "Qs / (mm * (Tm - Td))", CJ: "Qs * 1000 / (Tm - Td)" };
    const NEREDE = ["abs(c * 100 - round(c * 100)) < 0.000001", "c >= 0.12", "c <= 0.95", "Td - Ts >= 2", "Td < Tm - 20"];
    // Seçenek sırası kurguya göre döner (rot): doğru seçeneğin yeri kurgudan kurguya değişir.
    const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });
    QB.add({
      id: "yazili-isi-sicak-metal-soguk-su-denge", subject: "fizik", topic: "isi", grade: 9, level: 2,
      outcome: "FİZ.9.4.4", type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: U("kJ"), answer: "Qs", decimals: 2,
          text: T("Su, ilk sıcaklığından denge sıcaklığına çıkarken kaç kJ ısı alır?", "How much heat, in kJ, does the water absorb while its temperature rises from its initial value to the equilibrium temperature?", "Wie viel Wärme in kJ nimmt das Wasser auf, während seine Temperatur vom Anfangswert auf die Gleichgewichtstemperatur steigt?"),
          partial: [{ points: 1, text: T("Q = m·c·ΔT bağıntısını suya doğru uygular.", "Applies Q = m·c·ΔT to the water correctly.", "Wendet Q = m·c·ΔT richtig auf das Wasser an.") }],
          solution: T("Q<sub>su</sub> = m·c·ΔT = {ms} · 4,2 · ({Td} − {Ts}) = {Qs:2} kJ.", "Q<sub>water</sub> = m·c·ΔT = {ms} · 4.2 · ({Td} − {Ts}) = {Qs:2} kJ.", "Q<sub>Wasser</sub> = m·c·ΔT = {ms} · 4,2 · ({Td} − {Ts}) = {Qs:2} kJ.") },
        { kind: "number", points: 3, unit: U("kJ/kg·°C"), answer: "c", decimals: 2,
          text: T("Metal parçanın öz ısısı kaç kJ/kg·°C'dir?", "What is the specific heat of the metal piece, in kJ/kg·°C?", "Wie groß ist die spezifische Wärmekapazität des Metallstücks in kJ/kg·°C?"),
          partial: [{ points: 1, text: T("Metalin verdiği ısının suyun aldığı ısıya eşit olduğunu yazar.", "Writes that the heat given off by the metal equals the heat absorbed by the water.", "Schreibt, dass die vom Metall abgegebene Wärme gleich der vom Wasser aufgenommenen ist.") }],
          solution: T("Isı kaybı yok: Q<sub>metal</sub> = Q<sub>su</sub> = {Qs:2} kJ. c = Q / (m·ΔT) = {Qs:2} / ({mm} · ({Tm} − {Td})) = {c:2} kJ/kg·°C.", "No heat loss: Q<sub>metal</sub> = Q<sub>water</sub> = {Qs:2} kJ. c = Q / (m·ΔT) = {Qs:2} / ({mm} · ({Tm} − {Td})) = {c:2} kJ/kg·°C.", "Keine Wärmeverluste: Q<sub>Metall</sub> = Q<sub>Wasser</sub> = {Qs:2} kJ. c = Q / (m·ΔT) = {Qs:2} / ({mm} · ({Tm} − {Td})) = {c:2} kJ/kg·°C.") },
        { kind: "number", points: 2, unit: U("J/°C"), answer: "CJ", decimals: 1,
          text: T("Metal parçanın ısı sığası kaç J/°C'dir?", "What is the heat capacity of the metal piece, in J/°C?", "Wie groß ist die Wärmekapazität des Metallstücks in J/°C?"),
          solution: T("C = m·c = {mm} · {c:2} = {=mm*c:3} kJ/°C = {CJ:1} J/°C.", "C = m·c = {mm} · {c:2} = {=mm*c:3} kJ/°C = {CJ:1} J/°C.", "C = m·c = {mm} · {c:2} = {=mm*c:3} kJ/°C = {CJ:1} J/°C.") },
        { kind: "select", points: 1,
          text: T("Isıl denge kurulduğunda metal parçanın ve suyun sıcaklıkları için hangisi doğrudur?", "When thermal equilibrium has been reached, which statement about the temperatures of the metal piece and the water is correct?", "Welche Aussage über die Temperaturen von Metallstück und Wasser ist richtig, wenn das thermische Gleichgewicht erreicht ist?"),
          options: ROT(T("Metalin sıcaklığı suyunkinden yüksektir.", "The metal is hotter than the water.", "Das Metall ist wärmer als das Wasser."), T("İkisinin sıcaklığı eşittir.", "Both have the same temperature.", "Beide haben dieselbe Temperatur."), T("Suyun sıcaklığı metalinkinden yüksektir.", "The water is hotter than the metal.", "Das Wasser ist wärmer als das Metall.")),
          answer: "ans",
          solution: T("Isı, sıcak cisimden soğuk cisme geçer ve sıcaklıklar eşitlenince akış durur: ısıl denge.", "Heat flows from the hot body to the cold body until the temperatures are equal, then the flow stops: thermal equilibrium.", "Wärme fließt vom heißen zum kalten Körper, bis die Temperaturen gleich sind; dann endet der Fluss: thermisches Gleichgewicht.") },
        { kind: "text", points: 3,
          text: T("Gerçek bir deneyde ölçülen öz ısı değeri, hesaplananın neden genellikle gerçek değerden farklı çıkar? İki nedeni, ısı alışverişi yönüyle ilişkilendirerek açıklayınız.", "Why does the specific heat measured in a real experiment usually differ from the true value? Explain two reasons, linking them to the direction of heat exchange.", "Warum weicht die in einem realen Versuch gemessene spezifische Wärmekapazität meist vom wahren Wert ab? Erkläre zwei Gründe und verbinde sie mit der Richtung des Wärmeaustauschs."),
          model: T("Hesapta yalnızca metal ile su arasında ısı alışverişi olduğu varsayılır. Gerçekte metal parça suya aktarılırken ortama ısı kaybedilir (sıcak metal ve su çevreye ısı verir), kap ve termometre de bir miktar ısı alır. Bu yüzden suyun aldığı ısı, metalin verdiğinden küçük ölçülür ve bulunan öz ısı gerçek değerden farklı çıkar. Kayıpları azaltmak için yalıtımlı kalorimetre kabı kullanılır.", "The calculation assumes that heat is exchanged only between the metal and the water. In reality heat is lost to the surroundings while the metal is transferred (the hot metal and the water give heat to the environment), and the container and thermometer also absorb some heat. So the heat absorbed by the water is measured smaller than that given off by the metal and the specific heat found differs from the true value. An insulated calorimeter reduces the losses.", "Die Rechnung nimmt an, dass nur zwischen Metall und Wasser Wärme ausgetauscht wird. In Wirklichkeit geht beim Umsetzen des Metalls Wärme an die Umgebung verloren (das heiße Metall und das Wasser geben Wärme an die Umgebung ab), und Gefäß und Thermometer nehmen ebenfalls etwas Wärme auf. Die vom Wasser aufgenommene Wärme wird daher kleiner gemessen als die vom Metall abgegebene, und die ermittelte spezifische Wärmekapazität weicht vom wahren Wert ab. Ein isoliertes Kalorimeter verringert die Verluste."),
          rubric: [
            { points: 1, text: T("Ortama ısı kaybını bir neden olarak belirtir.", "Gives heat loss to the surroundings as one reason.", "Nennt den Wärmeverlust an die Umgebung als einen Grund.") },
            { points: 1, text: T("Kabın/termometrenin ısı almasını ikinci neden olarak belirtir.", "Gives heat absorbed by the container/thermometer as a second reason.", "Nennt die Wärmeaufnahme von Gefäß/Thermometer als zweiten Grund.") },
            { points: 1, text: T("Suyun aldığı ısının metalin verdiğinden küçük ölçüldüğünü (ısının sıcaktan soğuğa aktığını) ilişkilendirir.", "Links this to the water absorbing less heat than the metal gives off (heat flows from hot to cold).", "Verbindet dies damit, dass das Wasser weniger Wärme aufnimmt, als das Metall abgibt (Wärme fließt von warm nach kalt).") },
          ] },
      ],
      scenarios: [
        { // k1 kalorimetre deneyi (kaynar suda ısıtılmış metal, 100 °C)
          vars: { rot: "0", ans: "2", Tm: SAR([100]), ...ortak },
          where: NEREDE,
          text: X((w) => w("Bir öğrenci, kaynar suda ısıtılarak {Tm} °C'ye getirilmiş {mm} kg'lık bilinmeyen bir metal parçayı, {Ts} °C sıcaklıkta {ms} kg su dolu yalıtımlı bir kalorimetre kabına bırakıyor. Karıştırınca denge sıcaklığı {Td} °C ölçülüyor. ", "A student drops an unknown metal piece of {mm} kg, heated in boiling water to {Tm} °C, into an insulated calorimeter containing {ms} kg of water at {Ts} °C. After stirring, the equilibrium temperature is measured as {Td} °C. ", "Eine Schülerin gibt ein unbekanntes Metallstück von {mm} kg, das in kochendem Wasser auf {Tm} °C erhitzt wurde, in ein isoliertes Kalorimeter mit {ms} kg Wasser von {Ts} °C. Nach dem Rühren wird die Gleichgewichtstemperatur zu {Td} °C gemessen. ") + D2[w("tr", "en", "de")]),
        },
        { // k2 sahte mücevher denetimi (fırında ısıtılmış)
          vars: { rot: "1", ans: "1", Tm: SAR([80, 90]), ...ortak },
          where: NEREDE,
          text: X((w) => w("Bir kuyumcu, değerini sınamak istediği {mm} kg'lık küçük bir metal heykeli sıcak hava kabininde {Tm} °C'ye kadar ısıtıp {Ts} °C sıcaklıkta {ms} kg su içeren bir kaba atıyor; birkaç dakika sonra su ve heykel {Td} °C'de dengeye geliyor. ", "A jeweller who wants to test the value of a small metal statuette of {mm} kg heats it in a hot-air cabinet to {Tm} °C and drops it into a vessel with {ms} kg of water at {Ts} °C; after a few minutes the water and the statuette reach equilibrium at {Td} °C. ", "Ein Juwelier, der den Wert einer kleinen Metallfigur von {mm} kg prüfen will, erhitzt sie im Heißluftschrank auf {Tm} °C und wirft sie in ein Gefäß mit {ms} kg Wasser von {Ts} °C; nach wenigen Minuten haben Wasser und Figur bei {Td} °C Gleichgewicht erreicht. ") + D2[w("tr", "en", "de")]),
        },
        { // k3 demirci kovası
          vars: { rot: "2", ans: "3", Tm: SAR([90, 100]), ...ortak, mm: SAR([0.25, 0.4, 0.5]) },
          where: NEREDE,
          text: X((w) => w("Bir demirci çırağı, ocaktan çıkardığı ve {Tm} °C'ye kadar soğuduğunu ölçtüğü {mm} kg'lık bir metal parçayı, {Ts} °C sıcaklıkta {ms} kg su dolu bir kovaya daldırıyor. Su ve parça {Td} °C'de dengeye ulaşıyor. ", "A blacksmith's apprentice takes a metal piece of {mm} kg out of the forge, measures that it has cooled to {Tm} °C, and dips it into a bucket with {ms} kg of water at {Ts} °C. The water and the piece reach equilibrium at {Td} °C. ", "Ein Schmiedelehrling nimmt ein Metallstück von {mm} kg aus der Esse, misst, dass es auf {Tm} °C abgekühlt ist, und taucht es in einen Eimer mit {ms} kg Wasser von {Ts} °C. Wasser und Stück erreichen bei {Td} °C Gleichgewicht. ") + D2[w("tr", "en", "de")]),
        },
        { // k4 mutfak: sıcak metal kaşık/tencere kapağı
          vars: { rot: "0", ans: "2", Tm: SAR([80, 90, 100]), ...ortak, mm: SAR([0.1, 0.2, 0.25]), ms: SAR([0.2, 0.25, 0.3, 0.4, 0.5]) },
          where: NEREDE,
          text: X((w) => w("Bir aşçı, kaynayan çorbadan çıkardığı {mm} kg'lık metal bir kepçenin sıcaklığını {Tm} °C olarak ölçüyor ve kepçeyi {Ts} °C sıcaklıkta {ms} kg su dolu bir kâseye bırakıyor. Su ve kepçe {Td} °C'de dengeye geliyor. ", "A cook measures the temperature of a {mm} kg metal ladle taken out of boiling soup as {Tm} °C and puts the ladle into a bowl with {ms} kg of water at {Ts} °C. The water and the ladle reach equilibrium at {Td} °C. ", "Ein Koch misst die Temperatur einer aus kochender Suppe genommenen Metallkelle von {mm} kg zu {Tm} °C und legt die Kelle in eine Schüssel mit {ms} kg Wasser von {Ts} °C. Wasser und Kelle erreichen bei {Td} °C Gleichgewicht. ") + D2[w("tr", "en", "de")]),
        },
        { // k5 soğuk su dolu akvaryum: sıcak metal çubuk
          vars: { rot: "1", ans: "1", Tm: SAR([90, 100]), ...ortak, ms: SAR([0.3, 0.4, 0.5]), mm: SAR([0.2, 0.25, 0.4, 0.5]) },
          where: NEREDE,
          text: X((w) => w("Bir deney setinde, {Tm} °C'ye ısıtılmış {mm} kg'lık metal bir silindir, {Ts} °C sıcaklıkta {ms} kg su içeren küçük bir yalıtımlı kaba bırakılıyor ve sistem {Td} °C'de dengeye geliyor. ", "In an experiment kit, a {mm} kg metal cylinder heated to {Tm} °C is placed in a small insulated container holding {ms} kg of water at {Ts} °C, and the system reaches equilibrium at {Td} °C. ", "In einem Experimentierset wird ein auf {Tm} °C erhitzter Metallzylinder von {mm} kg in einen kleinen isolierten Behälter mit {ms} kg Wasser von {Ts} °C gegeben und das System erreicht bei {Td} °C Gleichgewicht. ") + D2[w("tr", "en", "de")]),
        },
      ],
    });
  }


  // ---------- I3) Aynı ısıtıcıdan ısı alan iki cisim: ısı, sıcaklık, iç enerji ----------
  {
    const T = (tr, en, de) => L3(tr, en, de);
    const sec = (a) => ({ values: a });
    const SAYI = ["abs(dA - round(dA)) < 0.000001", "abs(dB - round(dB)) < 0.000001", "dA >= 4", "dA <= 60", "dB >= 4", "dB <= 60"];
    const turet = { QA: "P * tA / 1000", QB: "P * tB / 1000", dA: "QA / (mA * cA)", dB: "QB / (mB * cB)", d: "if(QA == QB, 3, if(QA > QB, 1, 2))" };
    QB.add({
      id: "yazili-isi-ayni-isi-iki-cisim-ic-enerji", subject: "fizik", topic: "isi", grade: 9, level: 2,
      outcome: "FİZ.9.4.1", type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: U("kJ"), answer: "QA", decimals: 1,
          text: T("Isıtıcı A cismine toplam kaç kJ ısı verir?", "How much heat, in kJ, does the heater give body A in total?", "Wie viel Wärme in kJ gibt die Heizung dem Körper A insgesamt ab?"),
          solution: T("Q<sub>A</sub> = P·t = {P} · {tA} = {=P*tA:0} J = {QA:1} kJ.", "Q<sub>A</sub> = P·t = {P} · {tA} = {=P*tA:0} J = {QA:1} kJ.", "Q<sub>A</sub> = P·t = {P} · {tA} = {=P*tA:0} J = {QA:1} kJ.") },
        { kind: "number", points: 2, unit: U("°C"), answer: "dA", decimals: 0,
          text: T("A cisminin sıcaklığı kaç °C artar?", "By how many °C does the temperature of body A rise?", "Um wie viel °C steigt die Temperatur des Körpers A?"),
          solution: T("ΔT<sub>A</sub> = Q<sub>A</sub> / (m·c) = {QA:1} / ({mA} · {cA}) = {dA:0} °C.", "ΔT<sub>A</sub> = Q<sub>A</sub> / (m·c) = {QA:1} / ({mA} · {cA}) = {dA:0} °C.", "ΔT<sub>A</sub> = Q<sub>A</sub> / (m·c) = {QA:1} / ({mA} · {cA}) = {dA:0} °C.") },
        { kind: "number", points: 2, unit: U("°C"), answer: "dB", decimals: 0,
          text: T("B cisminin sıcaklığı kaç °C artar?", "By how many °C does the temperature of body B rise?", "Um wie viel °C steigt die Temperatur des Körpers B?"),
          solution: T("Q<sub>B</sub> = {P} · {tB} / 1000 = {QB:1} kJ; ΔT<sub>B</sub> = Q<sub>B</sub> / (m·c) = {QB:1} / ({mB} · {cB}) = {dB:0} °C.", "Q<sub>B</sub> = {P} · {tB} / 1000 = {QB:1} kJ; ΔT<sub>B</sub> = Q<sub>B</sub> / (m·c) = {QB:1} / ({mB} · {cB}) = {dB:0} °C.", "Q<sub>B</sub> = {P} · {tB} / 1000 = {QB:1} kJ; ΔT<sub>B</sub> = Q<sub>B</sub> / (m·c) = {QB:1} / ({mB} · {cB}) = {dB:0} °C.") },
        { kind: "select", points: 1,
          text: T("Isıtma sonunda hangi cismin iç enerjisi daha çok artmıştır?", "At the end of the heating, which body has gained more internal energy?", "Welcher Körper hat am Ende des Erwärmens mehr innere Energie gewonnen?"),
          options: [T("A cisminin", "Body A", "Körper A"), T("B cisminin", "Body B", "Körper B"), T("İkisinin iç enerjisi eşit miktarda artmıştır", "Both have gained the same amount", "Beide haben gleich viel gewonnen")],
          answer: "d",
          solution: T("Isı kaybı yok: her cismin iç enerji artışı, aldığı ısıya eşittir (Q<sub>A</sub> = {QA:1} kJ, Q<sub>B</sub> = {QB:1} kJ). {if:d == 3|İkisi de aynı ısıyı aldığı için artışlar eşittir.|Daha fazla ısı alanın iç enerjisi daha çok artar.}", "No heat is lost: the gain in internal energy of each body equals the heat it receives (Q<sub>A</sub> = {QA:1} kJ, Q<sub>B</sub> = {QB:1} kJ). {if:d == 3|Both receive the same heat, so the gains are equal.|The body that receives more heat gains more internal energy.}", "Es geht keine Wärme verloren: Der Zuwachs an innerer Energie jedes Körpers ist gleich der aufgenommenen Wärme (Q<sub>A</sub> = {QA:1} kJ, Q<sub>B</sub> = {QB:1} kJ). {if:d == 3|Beide nehmen dieselbe Wärme auf, die Zuwächse sind also gleich.|Der Körper, der mehr Wärme aufnimmt, gewinnt mehr innere Energie.}") },
        { kind: "text", points: 3,
          text: T("Bu deneye göre ısı, sıcaklık ve iç enerji kavramlarının farkını açıklayınız: cisimlerin sıcaklık artışları neden farklı çıkıyor?", "Using this experiment, explain the difference between heat, temperature and internal energy: why do the temperature rises of the bodies differ?", "Erkläre anhand dieses Versuchs den Unterschied zwischen Wärme, Temperatur und innerer Energie: Warum fallen die Temperaturerhöhungen der Körper unterschiedlich aus?"),
          model: T("Isı, ısıtıcıdan cisimlere aktarılan enerjidir ve joule ile ölçülür; cismin iç enerjisini ısı kadar artırır. Sıcaklık ise taneciklerin ortalama kinetik enerjisinin ölçüsüdür. Sıcaklık artışı ΔT = Q / (m·c) bağıntısına göre alınan ısıya, kütleye ve maddenin öz ısısına bağlıdır. Kütleleri ya da öz ısıları farklı cisimlerin ısı sığaları (m·c) farklı olduğundan, aynı ısıyı alsalar bile sıcaklıkları farklı miktarda artar; iç enerji artışı ise alınan ısıya eşittir.", "Heat is the energy transferred from the heater to the bodies, measured in joules; it raises the internal energy of a body by that amount. Temperature measures the average kinetic energy of the particles. The temperature rise follows ΔT = Q / (m·c) and depends on the heat received, the mass and the specific heat of the material. Bodies with different masses or specific heats have different heat capacities (m·c), so even if they receive the same heat their temperatures rise by different amounts; the gain in internal energy equals the heat received.", "Wärme ist die vom Heizgerät auf die Körper übertragene Energie, gemessen in Joule; sie erhöht die innere Energie eines Körpers um diesen Betrag. Die Temperatur misst die mittlere kinetische Energie der Teilchen. Die Temperaturerhöhung folgt ΔT = Q / (m·c) und hängt von der aufgenommenen Wärme, der Masse und der spezifischen Wärmekapazität des Stoffes ab. Körper mit verschiedenen Massen oder spezifischen Wärmekapazitäten haben verschiedene Wärmekapazitäten (m·c); selbst bei gleicher aufgenommener Wärme steigen ihre Temperaturen daher unterschiedlich; der Zuwachs an innerer Energie ist gleich der aufgenommenen Wärme."),
          rubric: [
            { points: 1, text: T("Isının aktarılan enerji, sıcaklığın ortalama kinetik enerjinin ölçüsü olduğunu ayırt eder.", "Distinguishes heat as transferred energy and temperature as a measure of average kinetic energy.", "Unterscheidet Wärme als übertragene Energie und Temperatur als Maß der mittleren kinetischen Energie.") },
            { points: 1, text: T("ΔT = Q / (m·c) bağıntısıyla sıcaklık artışının kütle ve öz ısıya bağlı olduğunu söyler.", "Says with ΔT = Q / (m·c) that the temperature rise depends on mass and specific heat.", "Sagt mit ΔT = Q / (m·c), dass die Temperaturerhöhung von Masse und spezifischer Wärmekapazität abhängt.") },
            { points: 1, text: T("İç enerji artışının alınan ısıya eşit olduğunu belirtir.", "States that the gain in internal energy equals the heat received.", "Gibt an, dass der Zuwachs an innerer Energie gleich der aufgenommenen Wärme ist.") },
          ] },
      ],
      scenarios: [
        { // k1 su – zeytinyağı, aynı süre
          vars: { P: sec([350, 700, 1050, 1400, 2100]), tA: sec([60, 120, 180, 240, 300]), tB: "tA", mA: sec([0.5, 1, 2]), mB: sec([0.5, 1, 2]), cA: 4.2, cB: 2, ...turet },
          where: SAYI,
          text: X((w) => w("Özdeş iki kaptan A'da {mA} kg su, B'de {mB} kg zeytinyağı bulunuyor (c<sub>su</sub> = 4,2 kJ/kg·°C, c<sub>yağ</sub> = 2,0 kJ/kg·°C). Her kaba, aynı güçte ({P} W) birer daldırma ısıtıcısı konuyor ve ikisi de {tA} saniye çalıştırılıyor. Isı kaybı ve kapların ısı alışverişi önemsizdir.",
            "In two identical containers, A holds {mA} kg of water and B holds {mB} kg of olive oil (c<sub>water</sub> = 4.2 kJ/kg·°C, c<sub>oil</sub> = 2.0 kJ/kg·°C). An immersion heater of the same power ({P} W) is put in each, and both run for {tA} seconds. Heat loss and heat exchange of the containers are negligible.",
            "In zwei gleichen Gefäßen enthält A {mA} kg Wasser und B {mB} kg Olivenöl (c<sub>Wasser</sub> = 4,2 kJ/kg·°C, c<sub>Öl</sub> = 2,0 kJ/kg·°C). In jedes kommt ein Tauchsieder gleicher Leistung ({P} W), und beide laufen {tA} Sekunden. Wärmeverluste und der Wärmeaustausch der Gefäße sind vernachlässigbar.")),
        },
        { // k2 su – su, kütleler farklı
          vars: { P: sec([350, 700, 1050, 1400, 2100]), tA: sec([60, 120, 180, 240, 300]), tB: sec([60, 120, 180, 240, 300]), mA: sec([0.5, 1, 2, 3]), mB: sec([0.5, 1, 2, 3]), cA: 4.2, cB: 4.2, ...turet },
          where: [...SAYI, "tA != tB"],
          text: X((w) => w("Bir okulun kantininde iki ayrı termos çaydanlıkta A'da {mA} kg, B'de {mB} kg su bulunuyor; ikisinde de başlangıç sıcaklığı aynıdır (c<sub>su</sub> = 4,2 kJ/kg·°C). Her çaydanlığın ısıtıcısı {P} W gücündedir ve A'nınki {tA}, B'ninki {tB} saniye çalıştırılıyor. Isı kaybı önemsizdir.",
            "In a school canteen two separate thermal kettles hold {mA} kg (A) and {mB} kg (B) of water at the same initial temperature (c<sub>water</sub> = 4.2 kJ/kg·°C). The heater of each kettle has a power of {P} W and A's runs for {tA} seconds and B's for {tB} seconds. Heat loss is negligible.",
            "In einer Schulkantine enthalten zwei getrennte Thermo-Wasserkocher {mA} kg (A) bzw. {mB} kg (B) Wasser mit gleicher Anfangstemperatur (c<sub>Wasser</sub> = 4,2 kJ/kg·°C). Die Heizung jedes Kochers hat {P} W Leistung und bei A läuft sie {tA} Sekunden, bei B {tB} Sekunden. Wärmeverluste sind vernachlässigbar.")),
        },
        { // k3 alüminyum – demir blok
          vars: { P: sec([90, 180, 270, 360, 450, 900]), tA: sec([60, 120, 180, 240, 300]), tB: "tA", mA: sec([0.25, 0.5, 1]), mB: sec([0.25, 0.5, 1]), cA: 0.9, cB: 0.45, ...turet },
          where: SAYI,
          text: X((w) => w("Bir metal atölyesinde A bloğu {mA} kg alüminyumdan (c = 0,9 kJ/kg·°C), B bloğu {mB} kg demirden (c = 0,45 kJ/kg·°C) yapılmıştır. Her bloğa {P} W gücünde birer elektrikli ısıtma plakası bağlanıp ikisi de {tA} saniye çalıştırılıyor. Plakaların verdiği ısı tamamen bloklara geçer.",
            "In a metal workshop block A is made of {mA} kg of aluminium (c = 0.9 kJ/kg·°C) and block B of {mB} kg of iron (c = 0.45 kJ/kg·°C). An electric heating plate of {P} W is attached to each block and both run for {tA} seconds. All the heat from the plates goes into the blocks.",
            "In einer Metallwerkstatt besteht Block A aus {mA} kg Aluminium (c = 0,9 kJ/kg·°C) und Block B aus {mB} kg Eisen (c = 0,45 kJ/kg·°C). An jedem Block ist eine elektrische Heizplatte von {P} W befestigt, und beide laufen {tA} Sekunden. Die gesamte Wärme der Platten geht in die Blöcke.")),
        },
        { // k4 etil alkol – su (eczane / laboratuvar)
          vars: { P: sec([350, 700, 1050, 1400, 2100]), tA: sec([60, 120, 180, 240, 300]), tB: sec([60, 120, 180, 240, 300]), mA: sec([0.5, 1, 2]), mB: sec([0.5, 1, 2]), cA: 2.4, cB: 4.2, ...turet },
          where: [...SAYI, "tA != tB"],
          text: X((w) => w("Bir kimya laboratuvarında A kabında {mA} kg etil alkol (c = 2,4 kJ/kg·°C), B kabında {mB} kg su (c = 4,2 kJ/kg·°C) bulunuyor; ikisi de oda sıcaklığındadır. {P} W'lık bir ısıtıcı A kabını {tA}, B kabını {tB} saniye boyunca ısıtıyor. Kapların ısı alışverişi ve ısı kaybı önemsizdir.",
            "In a chemistry lab, container A holds {mA} kg of ethyl alcohol (c = 2.4 kJ/kg·°C) and container B holds {mB} kg of water (c = 4.2 kJ/kg·°C), both at room temperature. A heater of {P} W heats container A for {tA} seconds and container B for {tB} seconds. Heat exchange of the containers and heat loss are negligible.",
            "In einem Chemielabor enthält Gefäß A {mA} kg Ethanol (c = 2,4 kJ/kg·°C) und Gefäß B {mB} kg Wasser (c = 4,2 kJ/kg·°C), beide bei Raumtemperatur. Eine Heizung von {P} W erhitzt Gefäß A {tA} Sekunden und Gefäß B {tB} Sekunden lang. Der Wärmeaustausch der Gefäße und Wärmeverluste sind vernachlässigbar.")),
        },
        { // k5 demir blok – su, ısıtma süreleri farklı
          vars: { P: sec([210, 420, 630, 840, 1050, 1470]), tA: sec([60, 120, 180, 240, 300]), tB: sec([60, 120, 180, 240, 300]), mA: sec([0.5, 1, 2]), mB: sec([0.5, 1, 2]), cA: 0.45, cB: 4.2, ...turet },
          where: [...SAYI, "tA != tB"],
          text: X((w) => w("Bir deney masasında A cismi {mA} kg demir (c = 0,45 kJ/kg·°C), B cismi {mB} kg sudur (c = 4,2 kJ/kg·°C). İkisi de {P} W gücündeki aynı tür ısıtıcılarla ısıtılıyor: A cismi {tA} saniye, B cismi {tB} saniye. Isı kaybı önemsizdir.",
            "On a lab bench, body A is {mA} kg of iron (c = 0.45 kJ/kg·°C) and body B is {mB} kg of water (c = 4.2 kJ/kg·°C). Both are heated by heaters of the same type with a power of {P} W: body A for {tA} seconds and body B for {tB} seconds. Heat loss is negligible.",
            "Auf einem Labortisch ist Körper A {mA} kg Eisen (c = 0,45 kJ/kg·°C) und Körper B {mB} kg Wasser (c = 4,2 kJ/kg·°C). Beide werden mit gleichartigen Heizungen von {P} W erhitzt: Körper A {tA} Sekunden, Körper B {tB} Sekunden. Wärmeverluste sind vernachlässigbar.")),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
