// FİZİK · Doğadaki temel kuvvetler — Maarif 2026, 9. sınıf (FİZ.9.2.5 temel kuvvetleri karşılaştırma):
//   1) olay–kuvvet eşleştirme, menzil ve göreli şiddet yargıları (statements),
//   2) üç temel kuvveti göreli şiddet ya da menzile göre sıralama (order).
// Tüm sorular ve metinler bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
// Cevaplar kodla hesaplanır; tools/dogruluk.js kendi tablolarıyla bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
// Kuvvet numaraları: 1 güçlü nükleer, 2 elektromanyetik, 3 zayıf nükleer, 4 kütle çekim.
// Göreli şiddet sırası: güçlü > elektromanyetik > zayıf > kütle çekim.
// Menzil: kütle çekim = elektromanyetik (sonsuz) > güçlü (~10⁻¹⁵ m) > zayıf (~10⁻¹⁸ m).
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "kuvvet", grade: 9, ...t });
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  const NAME_TR = ["güçlü nükleer kuvvet", "elektromanyetik kuvvet", "zayıf nükleer kuvvet", "kütle çekim kuvveti"];
  const NAME_EN = ["the strong nuclear force", "the electromagnetic force", "the weak nuclear force", "the gravitational force"];
  const NAME_DE = ["die starke Kernkraft", "die elektromagnetische Kraft", "die schwache Kernkraft", "die Gravitationskraft"];
  const PRED_TR = ["güçlü nükleer kuvvettir", "elektromanyetik kuvvettir", "zayıf nükleer kuvvettir", "kütle çekim kuvvetidir"];

  // ---------- 1) Temel kuvvetler: olay, menzil ve göreli şiddet yargıları (FİZ.9.2.5) ----------
  // Yanılgılı öğrenci olay–kuvvet ve menzil yargılarında doğru karar verir, ama kütle çekimini (gündelik
  // deneyimden) en güçlü kuvvet sanır ya da "zayıf" adlı kuvveti en zayıf sanır: III. yargıda ters karar.
  const EV_TR = [
    "Atom çekirdeğindeki protonları, aralarındaki elektriksel itmeye rağmen bir arada tutan kuvvet",
    "Bazı radyoaktif çekirdeklerde bir nötronun protona dönüştüğü beta bozunmasından sorumlu kuvvet",
    "Ay'ı Dünya çevresindeki yörüngesinde tutan kuvvet",
    "Kuru saça sürtülen plastik bir tarağın küçük kâğıt parçalarını çekmesini sağlayan kuvvet",
  ];
  const EV_EN = [
    "The force that holds the protons in an atomic nucleus together despite their electric repulsion",
    "The force responsible for beta decay, in which a neutron in certain radioactive nuclei turns into a proton,",
    "The force that keeps the Moon in its orbit around the Earth",
    "The force that lets a plastic comb rubbed on dry hair pick up small bits of paper",
  ];
  const EV_DE = [
    "Die Kraft, die die Protonen im Atomkern trotz ihrer elektrischen Abstoßung zusammenhält,",
    "Die Kraft, die für den Betazerfall verantwortlich ist, bei dem sich in manchen radioaktiven Kernen ein Neutron in ein Proton umwandelt,",
    "Die Kraft, die den Mond auf seiner Bahn um die Erde hält,",
    "Die Kraft, mit der ein an trockenem Haar geriebener Plastikkamm kleine Papierschnipsel anzieht,",
  ];
  add({
    id: "fiz9-kuvvet-temel-kuvvetler-yargi", level: 1,
    outcome: "FİZ.9.2.5", beceri: ["KB2.7"],
    vars: {
      a1: { min: 1, max: 4 }, a2: { min: 1, max: 3 }, a3: { min: 1, max: 2 },
      s1: { values: [0, 1] }, c2: { values: [1, 2] }, c3: { values: [1, 2] },
      f1: "if(s1, pick(a1, 1, 3, 4, 2), pick(a1, 2, 1, 2, 4))",
      t2: "c2 == pick(a2, 1, 2, 1)",
      t3: "c3 == pick(a3, 1, 2)",
    },
    statements: [
      {
        text: T(`${sel("a1", EV_TR)} ${sel("f1", PRED_TR)}.`,
          `${sel("a1", EV_EN)} is ${sel("f1", NAME_EN)}.`,
          `${sel("a1", EV_DE)} ist ${sel("f1", NAME_DE)}.`),
        truth: "s1",
      },
      {
        text: T(sel("a2", [
          "Kütle çekim kuvvetinin etki menzili {if:c2 == 1|sonsuzdur; uzaklık arttıkça azalır ama hiçbir uzaklıkta tamamen sıfır olmaz|atom çekirdeğinin boyutu kadardır; bu uzaklığın ötesinde etkisi yoktur}.",
          "Güçlü nükleer kuvvetin etki menzili {if:c2 == 1|sonsuzdur; gezegenler arasında bile etkilidir|yaklaşık bir atom çekirdeğinin boyutu kadardır}.",
          "Elektromanyetik kuvvet, yüklerin işaretine göre {if:c2 == 1|hem çekme hem de itme biçiminde|yalnızca çekme biçiminde} etki edebilir.",
        ]), sel("a2", [
          "The range of the gravitational force is {if:c2 == 1|infinite; it weakens with distance but never becomes exactly zero|about the size of an atomic nucleus; beyond that it has no effect}.",
          "The range of the strong nuclear force is {if:c2 == 1|infinite; it acts even between planets|about the size of an atomic nucleus}.",
          "Depending on the signs of the charges, the electromagnetic force can act {if:c2 == 1|both as an attraction and as a repulsion|only as an attraction}.",
        ]), sel("a2", [
          "Die Reichweite der Gravitationskraft ist {if:c2 == 1|unendlich; sie wird mit der Entfernung schwächer, aber nie ganz null|etwa so groß wie ein Atomkern; darüber hinaus wirkt sie nicht}.",
          "Die Reichweite der starken Kernkraft ist {if:c2 == 1|unendlich; sie wirkt sogar zwischen Planeten|etwa so groß wie ein Atomkern}.",
          "Je nach Vorzeichen der Ladungen kann die elektromagnetische Kraft {if:c2 == 1|sowohl anziehend als auch abstoßend|nur anziehend} wirken.",
        ])),
        truth: "t2",
      },
      {
        text: T(sel("a3", [
          "Aynı uzaklıktaki iki proton arasındaki elektriksel itme kuvveti, aralarındaki kütle çekim kuvvetinden {if:c3 == 1|çok büyüktür|çok küçüktür}.",
          "Dört temel kuvvetin en zayıfı {if:c3 == 1|zayıf nükleer kuvvettir|kütle çekim kuvvetidir}.",
        ]), sel("a3", [
          "For two protons at the same distance apart, the electric repulsion between them is {if:c3 == 1|far greater|far smaller} than the gravitational attraction between them.",
          "The weakest of the four fundamental forces is {if:c3 == 1|the weak nuclear force|the gravitational force}.",
        ]), sel("a3", [
          "Zwischen zwei Protonen im selben Abstand ist die elektrische Abstoßung {if:c3 == 1|viel größer|viel kleiner} als die Gravitationsanziehung.",
          "Die schwächste der vier Grundkräfte ist {if:c3 == 1|die schwache Kernkraft|die Gravitationskraft}.",
        ])),
        truth: "t3",
      },
    ],
    lures: [["if(s1 + t2 + (1 - t3) == 0, 1, s1)", "t2", "1 - t3"]],   // yalnız III doğruyken yanılgı boş kalmasın
    text: T(
      "Doğadaki dört temel kuvvet; güçlü nükleer, zayıf nükleer, elektromanyetik ve kütle çekim kuvvetleridir. Buna göre,",
      "The four fundamental forces of nature are the strong nuclear, weak nuclear, electromagnetic and gravitational forces.",
      "Die vier Grundkräfte der Natur sind die starke Kernkraft, die schwache Kernkraft, die elektromagnetische Kraft und die Gravitationskraft.",
    ),
  });

  // ---------- 2) Üç temel kuvveti göreli şiddet ya da menzile göre sıralama (FİZ.9.2.5) ----------
  // 24 sıralı üçlü (4 kuvvetten 3'ü). Yanılgı: "güçlü olan uzağa da etki eder" (menzil sorusunda şiddet
  // sırası) ya da tersi (şiddet sorusunda menzil sırası).
  const PERM = [];
  for (let a = 1; a <= 4; a++) for (let b = 1; b <= 4; b++) for (let c = 1; c <= 4; c++) if (a !== b && b !== c && a !== c) PERM.push([a, b, c]);
  const pk = (i) => `pick(p, ${PERM.map((x) => x[i]).join(", ")})`;
  const STR = (x) => `pick(${x}, 4, 3, 2, 1)`, RNG = (x) => `pick(${x}, 2, 3, 1, 3)`;
  add({
    id: "fiz9-kuvvet-temel-kuvvet-siddet-menzil-siralama", level: 2,
    outcome: "FİZ.9.2.5", beceri: ["KB2.7"],
    vars: { p: { min: 1, max: PERM.length }, q: { values: [1, 2] }, fK: pk(0), fL: pk(1), fM: pk(2) },
    items: {
      K: `if(q == 1, ${STR("fK")}, ${RNG("fK")})`,
      L: `if(q == 1, ${STR("fL")}, ${RNG("fL")})`,
      M: `if(q == 1, ${STR("fM")}, ${RNG("fM")})`,
    },
    lures: [{ K: `if(q == 1, ${RNG("fK")}, ${STR("fK")})`, L: `if(q == 1, ${RNG("fL")}, ${STR("fL")})`, M: `if(q == 1, ${RNG("fM")}, ${STR("fM")})` }],
    text: T(
      `Doğadaki dört temel kuvvetten üçü K, L ve M harfleriyle gösterilmiştir: K, ${sel("fK", NAME_TR)}; L, ${sel("fL", NAME_TR)}; M, ${sel("fM", NAME_TR)}. Bu kuvvetlerin {if:q == 1|göreli şiddetleri (atom çekirdeği boyutundaki bir uzaklıkta karşılaştırıldığında)|etki menzilleri (etkili olabildikleri en büyük uzaklık)} arasındaki ilişki aşağıdakilerden hangisidir?`,
      `Three of the four fundamental forces of nature are labelled K, L and M: K is ${sel("fK", NAME_EN)}, L is ${sel("fL", NAME_EN)} and M is ${sel("fM", NAME_EN)}. Which of the following gives the relationship between their {if:q == 1|relative strengths (compared at a distance the size of an atomic nucleus)|ranges (the greatest distance over which they act)}?`,
      `Drei der vier Grundkräfte der Natur sind mit K, L und M bezeichnet: K ist ${sel("fK", NAME_DE)}, L ist ${sel("fL", NAME_DE)} und M ist ${sel("fM", NAME_DE)}. Welche Beziehung besteht zwischen ihren {if:q == 1|relativen Stärken (verglichen bei einem Abstand von der Größe eines Atomkerns)|Reichweiten (größte Entfernung, über die sie wirken)}?`,
    ),
  });

  // ---------- adım adım çözümler ----------
  const tagTR = ["güçlü nükleer", "elektromanyetik", "zayıf nükleer", "kütle çekim"];
  const tagEN = ["strong nuclear", "electromagnetic", "weak nuclear", "gravitational"];
  const tagDE = ["stark", "elektromagnetisch", "schwach", "Gravitation"];
  QB.solve({
    "fiz9-kuvvet-temel-kuvvetler-yargi": {
      tr: [
        "I. " + sel("a1", ["Çekirdekteki protonları bir arada tutan, kısa menzilli güçlü nükleer kuvvettir", "Beta bozunmasından zayıf nükleer kuvvet sorumludur", "Ay'ın yörüngesini kütle çekim kuvveti belirler", "Sürtünmeyle yüklenen tarağın kâğıdı çekmesi elektriksel (elektromanyetik) bir etkidir"]) + " → I. yargı {if:s1|doğru|yanlış}.",
        "II. Kütle çekim ve elektromanyetik kuvvetin menzili sonsuzdur; nükleer kuvvetler çekirdek boyutunda etkilidir. Elektromanyetik kuvvet zıt yükler arasında çekme, aynı yükler arasında itmedir → II. yargı {if:t2|doğru|yanlış}.",
        "III. Göreli şiddet sırası: güçlü nükleer > elektromanyetik > zayıf nükleer > kütle çekim. İki proton arasında elektriksel itme kütle çekiminden yaklaşık 10<sup>36</sup> kat büyüktür; en zayıf kuvvet kütle çekimidir (\"zayıf\" adı yanıltıcıdır) → III. yargı {if:t3|doğru|yanlış}.",
      ],
      en: [
        "I. " + sel("a1", ["The short-range strong nuclear force holds the protons of the nucleus together", "The weak nuclear force is responsible for beta decay", "The gravitational force determines the Moon's orbit", "A comb charged by rubbing attracts paper through an electric (electromagnetic) effect"]) + " → statement I is {if:s1|true|false}.",
        "II. Gravity and electromagnetism have infinite range; the nuclear forces act only over nuclear distances. The electromagnetic force attracts unlike charges and repels like charges → statement II is {if:t2|true|false}.",
        "III. Order of relative strength: strong nuclear > electromagnetic > weak nuclear > gravitational. Between two protons the electric repulsion is about 10<sup>36</sup> times the gravitational attraction; the weakest force is gravity (the name \"weak\" is misleading) → statement III is {if:t3|true|false}.",
      ],
      de: [
        "I. " + sel("a1", ["Die kurzreichweitige starke Kernkraft hält die Protonen im Kern zusammen", "Für den Betazerfall ist die schwache Kernkraft verantwortlich", "Die Mondbahn wird durch die Gravitationskraft bestimmt", "Der durch Reiben geladene Kamm zieht das Papier elektrisch (elektromagnetisch) an"]) + " → Aussage I ist {if:s1|richtig|falsch}.",
        "II. Gravitation und Elektromagnetismus haben unendliche Reichweite; die Kernkräfte wirken nur über Kernabstände. Die elektromagnetische Kraft zieht ungleiche Ladungen an und stößt gleiche ab → Aussage II ist {if:t2|richtig|falsch}.",
        "III. Reihenfolge der relativen Stärke: stark > elektromagnetisch > schwach > Gravitation. Zwischen zwei Protonen ist die elektrische Abstoßung etwa 10<sup>36</sup>-mal so groß wie die Gravitationsanziehung; die schwächste Kraft ist die Gravitation (der Name \"schwach\" täuscht) → Aussage III ist {if:t3|richtig|falsch}.",
      ],
    },
    "fiz9-kuvvet-temel-kuvvet-siddet-menzil-siralama": {
      tr: [
        `K: ${sel("fK", tagTR)}, L: ${sel("fL", tagTR)}, M: ${sel("fM", tagTR)}.`,
        "Göreli şiddet sırası: güçlü nükleer > elektromanyetik > zayıf nükleer > kütle çekim.",
        "Menzil: kütle çekim ve elektromanyetik kuvvetin menzili sonsuzdur (birbirine eşit); güçlü nükleer kuvvet yaklaşık 10<sup>−15</sup> m, zayıf nükleer kuvvet yaklaşık 10<sup>−18</sup> m uzaklığa kadar etkilidir.",
        "{if:q == 1|Soru göreli şiddeti soruyor; menzil sırasıyla karıştırılmamalıdır (en zayıf kuvvet olan kütle çekimin menzili sonsuzdur).|Soru menzili soruyor; şiddet sırasıyla karıştırılmamalıdır (en güçlü kuvvetin menzili çok kısadır).}",
      ],
      en: [
        `K: ${sel("fK", tagEN)}, L: ${sel("fL", tagEN)}, M: ${sel("fM", tagEN)}.`,
        "Order of relative strength: strong nuclear > electromagnetic > weak nuclear > gravitational.",
        "Range: gravity and electromagnetism have infinite (equal) range; the strong nuclear force acts up to about 10<sup>−15</sup> m and the weak nuclear force up to about 10<sup>−18</sup> m.",
        "{if:q == 1|The question asks about strength; do not confuse it with range (gravity, the weakest force, has infinite range).|The question asks about range; do not confuse it with strength (the strongest force has a very short range).}",
      ],
      de: [
        `K: ${sel("fK", tagDE)}, L: ${sel("fL", tagDE)}, M: ${sel("fM", tagDE)}.`,
        "Reihenfolge der relativen Stärke: stark > elektromagnetisch > schwach > Gravitation.",
        "Reichweite: Gravitation und Elektromagnetismus haben unendliche (gleiche) Reichweite; die starke Kernkraft wirkt bis etwa 10<sup>−15</sup> m, die schwache bis etwa 10<sup>−18</sup> m.",
        "{if:q == 1|Gefragt ist die Stärke; nicht mit der Reichweite verwechseln (die schwächste Kraft, die Gravitation, hat unendliche Reichweite).|Gefragt ist die Reichweite; nicht mit der Stärke verwechseln (die stärkste Kraft hat eine sehr kurze Reichweite).}",
      ],
    },
  });
})();
