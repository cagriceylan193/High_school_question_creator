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
  const { kureFig, KURE_R, KURE_Y } = QB.ORTAK;

  // şekil etiketi: işaret + değişken + birim; sg: +1, −1, 0 (nötr)
  const lab = (f, ad, sg) => (sg === 0 ? FC(f, "nötr", "neutral", "neutral") : (sg > 0 ? "+" : "−") + f.$(ad) + " μC");
  const baslik = (f, s, tr, en, de) => s.add(f.text(170, 14, FC(f, tr, en, de), { cls: "mut" }));
  const BASL = (f, s) => baslik(f, s, "başlangıç durumu", "initial state", "Anfangszustand");

  // ======================= AİLE A: dokunma + topraklama (iletken küreler) =======================
  const AILE_A = "dokunma-topraklama";

  // ---------- A1) KOLAY: dokunma ile topraklama sırası ----------
  {
    QB.add({
      id: "fiz10-kure-dokunma-sonra-topraklama", subject: "fizik", topic: "elektrostatik", grade: 10, level: 1,
      aile: AILE_A, unit: "μC",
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
  // __SON__
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
