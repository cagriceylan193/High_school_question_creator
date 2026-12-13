// FİZİK · cembersel (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile43-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- ISKELET fiz12-cembersel-yatay-ip-gerilme-kolay (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz12-cembersel-yatay-ip-gerilme-kolay", subject: "fizik", topic: "cembersel", grade: 12, level: 1,
      aile: "cembersel-yatay-ip",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }

  // ---------- ISKELET fiz12-cembersel-duz-viraj-surtunme-kolay (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz12-cembersel-duz-viraj-surtunme-kolay", subject: "fizik", topic: "cembersel", grade: 12, level: 1,
      aile: "cembersel-duz-viraj",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }

  // ---------- ISKELET fiz12-cembersel-rotor-duvar-orta (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz12-cembersel-rotor-duvar-orta", subject: "fizik", topic: "cembersel", grade: 12, level: 2,
      aile: "cembersel-rotor",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }

  // ---------- ISKELET fiz12-cembersel-delikten-asili-kutle-orta (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz12-cembersel-delikten-asili-kutle-orta", subject: "fizik", topic: "cembersel", grade: 12, level: 2,
      aile: "cembersel-delik-asili",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }

  // ---------- ISKELET fiz12-cembersel-enerji-dusey-cember-zor (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz12-cembersel-enerji-dusey-cember-zor", subject: "fizik", topic: "cembersel", grade: 12, level: 3,
      aile: "cembersel-enerji-dusey",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }

  // ---------- ISKELET fiz12-cembersel-ip-kopma-atis-zor (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz12-cembersel-ip-kopma-atis-zor", subject: "fizik", topic: "cembersel", grade: 12, level: 3,
      aile: "cembersel-ip-kopma",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }
})();
