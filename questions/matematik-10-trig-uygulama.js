// MATEMATİK · 10. sınıf (Maarif MAT.10 Dik üçgende trigonometrik oranlar): yükseklik ve uzaklık ölçme problemleri
// (şekilli) (#251). Kalıplar TYT'de ve Maarif 10. sınıfta (_mufredat-matematik.js: 10) çıkar. Açının trigonometrik
// oranı metinde kesir olarak verilir (3-4-5, 5-12-13, 8-15-17 üçgenleri), böylece cevaplar tam sayı çıkar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-trig-uygulama.js açıyı orandan (atan2) bulup üçgeni koordinatla
// kurarak ve kenarları uzaklıkla ölçerek yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // (karşı, komşu, hipotenüs) üçlüsü × k
  const UC = { i: { min: 1, max: 5 }, k: { min: 1, max: 4 }, a: "pick(i, 3, 4, 5, 12, 8)", b: "pick(i, 4, 3, 12, 5, 15)", c: "pick(i, 5, 5, 13, 13, 17)" };
  // dik üçgen şeması: A (taban sol), B (dik köşe), C (tepe)
  const ucgen = (f, v, o) => {
    const N = { A: [0, 0], B: [v.b * 1, 0], C: [v.b * 1, v.a * 1], ...(o.noktalar || {}) };
    return f.geoSahne({ noktalar: N, kenarlar: [["A", "B"], ["B", "C"], ...(o.hip === false ? [] : [{ s: ["A", "C"], kesik: !!o.kesikHip }]), ...(o.kenarlar || [])], dolgu: o.dolgu || [],
      acilar: [{ k: ["B", "A", "C"], et: "α", r: 20 }, { k: ["A", "B", "C"], dik: true, r: 8 }], etiket: o.etiket || [], yazi: o.yazi || [], w: 300, h: 210 });
  };

  const SEKIL = {
    "mat-10-trig-uygulama": [
      (v, f) => ucgen(f, v, { kesikHip: true, etiket: [{ s: ["A", "B"], et: f.n(v.k * v.b) + " m" }, { s: ["B", "C"], et: "?" }] }),
      (v, f) => ucgen(f, v, { etiket: [{ s: ["A", "C"], et: "?" }, { s: ["B", "C"], et: f.n(v.k * v.a) + " m" }] }),
      (v, f) => ucgen(f, v, { etiket: [{ s: ["A", "C"], et: f.n(v.k * v.c) + " m" }, { s: ["A", "B"], et: "?" }] }),
      (v, f) => { const E = [v.b, v.a]; const C = [v.b, Math.max(v.a - v.e0 / v.k, v.a * 0.55)];
        return f.geoSahne({ noktalar: { A: [0, 0], B: [v.b, 0], C, E }, kenarlar: [["A", "B"], ["B", "C"], { s: ["C", "E"] }, { s: ["A", "E"], kesik: true }], acilar: [{ k: ["B", "A", "E"], et: "α", r: 20 }, { k: ["A", "B", "C"], dik: true, r: 8 }],
          etiket: [{ s: ["A", "B"], et: f.n(v.k * v.b) + " m" }, { s: ["B", "C"], et: "?" }, { s: ["C", "E"], et: f.n(v.e0) + " m" }], konum: { C: [-12, 2], E: [-12, -4] }, w: 300, h: 210 }); },
      (v, f) => ucgen(f, v, { etiket: [{ s: ["A", "C"], et: f.n(v.k * v.c) + " m" }, { s: ["B", "C"], et: "?" }], yazi: [{ p: [v.b * 1.2 + 1.2, v.a * 1.15 + 0.4], et: f.t({ tr: "uçurtma", en: "kite", de: "Drachen" }) }] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-trigonometri", grade: 10, ...t }));

  add({
    id: "mat-10-trig-uygulama", level: 2,
    ...K({ ...UC, x: "k * a", d1: "k * b", d2: "k * c", d3: "k * a + k", d4: "k * (c - b)" },
      ["d4 != x", "d3 != d2"],
      T("Bir ağacın dibinden {=k*b} m uzaktaki A noktasından ağacın tepesi α açısıyla görülüyor ve tan α = {a}/{b} olarak veriliyor. Ağacın boyu kaç metredir? (Göz yüksekliğini önemsemeyiniz.)",
        "From point A, {=k*b} m from the foot of a tree, the top of the tree is seen at an angle α with tan α = {a}/{b}. How tall is the tree in metres? (Ignore eye height.)",
        "Von Punkt A, {=k*b} m vom Fuß eines Baumes entfernt, sieht man die Baumspitze unter dem Winkel α mit tan α = {a}/{b}. Wie hoch ist der Baum in Metern? (Augenhöhe vernachlässigen.)"),
      S(["tan α = karşı dik kenar / komşu dik kenar = boy / {=k*b}.", "boy = {=k*b} · {a}/{b} = {x} m."],
        ["tan α = opposite / adjacent = height / {=k*b}.", "height = {=k*b} · {a}/{b} = {x} m."],
        ["tan α = Gegenkathete / Ankathete = Höhe / {=k*b}.", "Höhe = {=k*b} · {a}/{b} = {x} m."])),
    // Kurgular: ağaç boyu (tan), merdiven uzunluğu (sin), rampanın yatay uzunluğu (cos), bina üstündeki anten, uçurtma ipi
    scenarios: [
      {},
      K({ ...UC, x: "k * c", d1: "k * b", d2: "k * a + k * b", d3: "k * c + k", d4: "k * a" },
        ["d2 != x"],
        T("Bir duvara dayanan merdivenin üst ucu yerden {=k*a} m yüksekliktedir. Merdivenin yerle yaptığı α açısı için sin α = {a}/{c} olduğuna göre merdivenin boyu kaç metredir?",
          "The top of a ladder leaning on a wall is {=k*a} m above the ground. For the angle α between the ladder and the ground, sin α = {a}/{c}. How long is the ladder in metres?",
          "Das obere Ende einer an eine Wand gelehnten Leiter ist {=k*a} m über dem Boden. Für den Winkel α zwischen Leiter und Boden gilt sin α = {a}/{c}. Wie lang ist die Leiter in Metern?"),
        S(["sin α = karşı dik kenar / hipotenüs = {=k*a} / merdiven.", "merdiven = {=k*a} · {c}/{a} = {x} m."],
          ["sin α = opposite / hypotenuse = {=k*a} / ladder.", "ladder = {=k*a} · {c}/{a} = {x} m."],
          ["sin α = Gegenkathete / Hypotenuse = {=k*a} / Leiter.", "Leiter = {=k*a} · {c}/{a} = {x} m."])),
      K({ ...UC, x: "k * b", d1: "k * a", d2: "k * c - k * a", d3: "k * b + k", d4: "k * c / 2" },
        ["d2 != x", "d4 != x", "d4 == round(d4)"],
        T("Uzunluğu {=k*c} m olan bir tekerlekli sandalye rampası yerle α açısı yapıyor ve cos α = {b}/{c} olarak veriliyor. Rampanın yerde kapladığı yatay uzunluk kaç metredir?",
          "A wheelchair ramp {=k*c} m long makes an angle α with the ground, where cos α = {b}/{c}. How long is the horizontal distance the ramp covers on the ground, in metres?",
          "Eine {=k*c} m lange Rollstuhlrampe bildet mit dem Boden den Winkel α mit cos α = {b}/{c}. Wie lang ist die waagerechte Strecke, die die Rampe am Boden einnimmt, in Metern?"),
        S(["cos α = komşu dik kenar / hipotenüs = yatay / {=k*c}.", "yatay = {=k*c} · {b}/{c} = {x} m."],
          ["cos α = adjacent / hypotenuse = horizontal / {=k*c}.", "horizontal = {=k*c} · {b}/{c} = {x} m."],
          ["cos α = Ankathete / Hypotenuse = waagerecht / {=k*c}.", "waagerecht = {=k*c} · {b}/{c} = {x} m."])),
      K({ ...UC, e0: { min: 2, max: 9 }, x: "k * a - e0", d1: "k * a", d2: "k * a + e0", d3: "k * b - e0", d4: "e0" },
        ["k * a > e0 + 1", "d3 > 0", "d3 != x"],
        T("Bir binanın dibinden {=k*b} m uzaktaki bir noktadan, binanın tepesindeki antenin ucu α açısıyla görülüyor ve tan α = {a}/{b} olarak veriliyor. Antenin boyu {e0} m olduğuna göre binanın yüksekliği kaç metredir?",
          "From a point {=k*b} m from the foot of a building, the tip of the antenna on top is seen at an angle α with tan α = {a}/{b}. The antenna is {e0} m tall. How tall is the building in metres?",
          "Von einem Punkt {=k*b} m vom Fuß eines Gebäudes entfernt sieht man die Spitze der Antenne auf dem Dach unter dem Winkel α mit tan α = {a}/{b}. Die Antenne ist {e0} m hoch. Wie hoch ist das Gebäude in Metern?"),
        S(["Antenin ucunun yerden yüksekliği: {=k*b} · {a}/{b} = {=k*a} m.", "Bina: {=k*a} − {e0} = {x} m."],
          ["Height of the antenna tip: {=k*b} · {a}/{b} = {=k*a} m.", "Building: {=k*a} − {e0} = {x} m."],
          ["Höhe der Antennenspitze: {=k*b} · {a}/{b} = {=k*a} m.", "Gebäude: {=k*a} − {e0} = {x} m."])),
      K({ ...UC, x: "k * a", d1: "k * b", d2: "k * c - k * b", d3: "k * a + k", d4: "k * c" },
        ["d2 != x"],
        T("Bir uçurtmanın ipi tamamen gergin ve {=k*c} m uzunluğundadır. İpin yerle yaptığı α açısı için sin α = {a}/{c} olduğuna göre uçurtma yerden kaç metre yüksektedir? (İpin tutulduğu yüksekliği önemsemeyiniz.)",
          "A kite string is fully taut and {=k*c} m long. For the angle α between the string and the ground, sin α = {a}/{c}. How high above the ground is the kite, in metres? (Ignore the height at which the string is held.)",
          "Eine Drachenschnur ist straff gespannt und {=k*c} m lang. Für den Winkel α zwischen Schnur und Boden gilt sin α = {a}/{c}. Wie hoch über dem Boden ist der Drachen in Metern? (Haltehöhe vernachlässigen.)"),
        S(["sin α = yükseklik / ip.", "yükseklik = {=k*c} · {a}/{c} = {x} m."],
          ["sin α = height / string.", "height = {=k*c} · {a}/{c} = {x} m."],
          ["sin α = Höhe / Schnur.", "Höhe = {=k*c} · {a}/{c} = {x} m."])),
    ],
  });
})();
