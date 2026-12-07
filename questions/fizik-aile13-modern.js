// FİZİK · modern (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile13-modern.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- ISKELET fiz12-modern-iki-metal-acik (tools/iskelet.js, 2026-12-07): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X, L3 } = QB.ORTAK;
    QB.add({
      id: "fiz12-modern-iki-metal-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
      aile: "modern-iki-metal",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "TODO", answer: "a * b + 1", decimals: 0, // TODO
          text: L3("TODO madde 1 (tr)", "TODO madde 1 (en)", "TODO madde 1 (de)"),
          solution: L3("TODO madde 1 çözümü (tr)", "TODO madde 1 çözümü (en)", "TODO madde 1 çözümü (de)") },
        { kind: "number", points: 2, unit: "TODO", answer: "a + b", decimals: 0, // TODO
          text: L3("TODO madde 2 (tr)", "TODO madde 2 (en)", "TODO madde 2 (de)"),
          solution: L3("TODO madde 2 çözümü (tr)", "TODO madde 2 çözümü (en)", "TODO madde 2 çözümü (de)") },
      ],
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
        },
      ],
    });
  }

  // ---------- ISKELET fiz12-modern-foton-akim-acik (tools/iskelet.js, 2026-12-07): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X, L3 } = QB.ORTAK;
    QB.add({
      id: "fiz12-modern-foton-akim-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
      aile: "modern-foton-akim",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "TODO", answer: "a * b + 1", decimals: 0, // TODO
          text: L3("TODO madde 1 (tr)", "TODO madde 1 (en)", "TODO madde 1 (de)"),
          solution: L3("TODO madde 1 çözümü (tr)", "TODO madde 1 çözümü (en)", "TODO madde 1 çözümü (de)") },
        { kind: "number", points: 2, unit: "TODO", answer: "a + b", decimals: 0, // TODO
          text: L3("TODO madde 2 (tr)", "TODO madde 2 (en)", "TODO madde 2 (de)"),
          solution: L3("TODO madde 2 çözümü (tr)", "TODO madde 2 çözümü (en)", "TODO madde 2 çözümü (de)") },
      ],
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
        },
      ],
    });
  }

  // ---------- ISKELET fiz12-modern-kara-cisim-wien-acik (tools/iskelet.js, 2026-12-07): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X, L3 } = QB.ORTAK;
    QB.add({
      id: "fiz12-modern-kara-cisim-wien-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
      aile: "modern-wien",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "TODO", answer: "a * b + 1", decimals: 0, // TODO
          text: L3("TODO madde 1 (tr)", "TODO madde 1 (en)", "TODO madde 1 (de)"),
          solution: L3("TODO madde 1 çözümü (tr)", "TODO madde 1 çözümü (en)", "TODO madde 1 çözümü (de)") },
        { kind: "number", points: 2, unit: "TODO", answer: "a + b", decimals: 0, // TODO
          text: L3("TODO madde 2 (tr)", "TODO madde 2 (en)", "TODO madde 2 (de)"),
          solution: L3("TODO madde 2 çözümü (tr)", "TODO madde 2 çözümü (en)", "TODO madde 2 çözümü (de)") },
      ],
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
        },
      ],
    });
  }
})();
