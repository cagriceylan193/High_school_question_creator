// FİZİK · Manyetizma ve indüksiyon — çeşitlendirme şablonları
// Maarif 2026, 11. sınıf Elektrik ve Manyetizma: FİZ.11.2.5 düz telin alanı, FİZ.11.2.6 akım makarası,
// FİZ.11.2.8 manyetik kuvvet, FİZ.11.2.11 indüksiyon, FİZ.11.2.13 transformatör.
//   akım makarasının içindeki tele etki eden kuvvet (çok adımlı, zor), iki paralel telin bir noktadaki
//   bileşke alanı (şekilli), Faraday–Lenz yargıları (yanılgılı, zor), tellere etki eden kuvvetlerin
//   sıralaması (yanılgılı), enerji iletim hattında transformatör ve kayıp güç (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "manyetizma", grade: 11, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
  const SN = (a) => `if(${a} == 0, 0, if(${a} == 30, 0.5, if(${a} == 37, 0.6, if(${a} == 53, 0.8, 1))))`;

  // ---------- 1) Akım makarasının içindeki tele etki eden kuvvet (çok adımlı, zor) ----------
  // B = μ0·N·I1/ℓ (μ0 = 4π·10⁻⁷, π = 3 → 12·10⁻⁷) ; F = B·I2·L (tel alana dik).
  add({
    id: "fiz11-manyetizma-makara-icinde-tel-kuvvet", level: 3,
    vars: {
      N: { values: [200, 300, 400, 500, 600, 1000, 1200] },
      l: { values: [20, 30, 40, 50, 60] },          // cm
      I1: { values: [2, 3, 4, 5, 6, 10] },
      Lw: { values: [2, 3, 4, 5, 6, 8, 10] },         // cm
      I2: { values: [2, 3, 4, 5, 6, 8, 10] },
      B: "12e-7 * N * I1 / (l / 100)",                 // T
      F: "B * I2 * (Lw / 100) * 1000",                 // mN
      d1: "F * l / 100",            // makara boyuna bölmemek (ℓ = 1 m sanmak)
      d2: "F / 3",                  // μ0'daki π'yi unutmak
      d3: "F * 100",                // telin boyunu metreye çevirmemek
      d4: "F / 2",
      d5: "F * 2",
    },
    where: [exact("F", 2), "F >= 0.5", "F <= 200", ...distinct(["F", "d1", "d2", "d3", "d4"], 2)],
    answer: "F", decimals: 2, unit: "mN",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Boyu {l} cm, sarım sayısı {N} olan çekirdeksiz bir akım makarasından (bobinden) {I1} A akım geçiyor. Makaranın içindeki düzgün manyetik alana, makaranın eksenine dik olacak biçimde düz bir tel yerleştiriliyor; telin alan içindeki kısmının uzunluğu {Lw} cm'dir ve telden {I2} A akım geçmektedir. Tele etki eden manyetik kuvvetin büyüklüğü kaç mN'dir? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3)",
      "A current of {I1} A flows through an air-core solenoid {l} cm long with {N} turns. A straight wire is placed in the uniform magnetic field inside the solenoid, perpendicular to its axis; the part of the wire inside the field is {Lw} cm long and carries {I2} A. What is the magnitude of the magnetic force on the wire, in mN? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3)",
      "Durch eine {l} cm lange Spule ohne Kern mit {N} Windungen fließt ein Strom von {I1} A. In das homogene Magnetfeld im Inneren wird senkrecht zur Spulenachse ein gerader Draht gebracht; das Drahtstück im Feld ist {Lw} cm lang und führt {I2} A. Wie groß ist die magnetische Kraft auf den Draht in mN? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3)",
    ),
    // Kurgular: kuvvet (ana), telin akımı istenir (akım terazisi), makara akımı istenir, tel eksenle 30° (sin 30° = 0,5), sarım yoğunluğu (sarım/cm) verilir.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: akım terazisi: telin akımı istenir
        vars: { N: { values: [200, 300, 400, 500, 600, 1000, 1200] }, l: { values: [20, 30, 40, 50, 60] }, I1: { values: [2, 3, 4, 5, 6, 10] }, Lw: { values: [2, 3, 4, 5, 6, 8, 10] }, I2: { values: [2, 3, 4, 5, 6, 8, 10] }, B: "12e-7 * N * I1 / (l / 100)", F: "B * I2 * (Lw / 100) * 1000" },
        where: [exact("F", 2), "F >= 0.5", "F <= 200", ...distinct(["I2", "I2 * 3", "I2 / 2", "I2 * 100", "I2 * 2"], 0)],
        answer: "I2", decimals: 0, unit: "A",
        distractors: ["I2 * 3", "I2 / 2", "I2 * 100", "I2 * 2"],
        text: T(
          "Bir akım terazisinde boyu {l} cm, sarım sayısı {N} olan çekirdeksiz makaradan {I1} A akım geçiriliyor. Makaranın içindeki düzgün alana eksenine dik yerleştirilen, alan içindeki kısmı {Lw} cm olan bir telin üzerinde {F} mN'luk manyetik kuvvet ölçülüyor. Telden geçen akım kaç A'dir? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3)",
          "In a current balance an air-core solenoid {l} cm long with {N} turns carries {I1} A. A wire placed perpendicular to the axis in the uniform field inside, with {Lw} cm of it in the field, experiences a magnetic force of {F} mN. What current flows through the wire, in A? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3)",
          "In einer Stromwaage führt eine {l} cm lange Spule ohne Kern mit {N} Windungen {I1} A. Auf einen Draht, der senkrecht zur Achse im homogenen Feld im Inneren liegt und mit {Lw} cm im Feld ist, wirkt eine magnetische Kraft von {F} mN. Welcher Strom fließt durch den Draht, in A? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3)"),
        steps: {
          tr: ["Makaranın içindeki alan: B = μ<sub>0</sub>·N·I<sub>1</sub> / ℓ = 4 · 3 · 10<sup>−7</sup> · {N} · {I1} / {=l/100} = {=B:5} T.", "Tel alana dik olduğundan F = B·I<sub>2</sub>·L → I<sub>2</sub> = F / (B·L); F = {F:2} mN = {=F/1000:5} N, L = {=Lw/100} m.", "I<sub>2</sub> = {=F/1000:5} / ({=B:5} · {=Lw/100}) = {I2} A. (Sık hata: mN'yi N'ye çevirmemek.)"],
          en: ["Field inside the solenoid: B = μ<sub>0</sub>·N·I<sub>1</sub> / ℓ = 4 · 3 · 10<sup>−7</sup> · {N} · {I1} / {=l/100} = {=B:5} T.", "The wire is perpendicular to the field, so F = B·I<sub>2</sub>·L → I<sub>2</sub> = F / (B·L); F = {F:2} mN = {=F/1000:5} N, L = {=Lw/100} m.", "I<sub>2</sub> = {=F/1000:5} / ({=B:5} · {=Lw/100}) = {I2} A. (Common mistake: not converting mN to N.)"],
          de: ["Feld in der Spule: B = μ<sub>0</sub>·N·I<sub>1</sub> / ℓ = 4 · 3 · 10<sup>−7</sup> · {N} · {I1} / {=l/100} = {=B:5} T.", "Der Draht steht senkrecht zum Feld: F = B·I<sub>2</sub>·L → I<sub>2</sub> = F / (B·L); F = {F:2} mN = {=F/1000:5} N, L = {=Lw/100} m.", "I<sub>2</sub> = {=F/1000:5} / ({=B:5} · {=Lw/100}) = {I2} A. (Häufiger Fehler: mN nicht in N umrechnen.)"],
        },
      },
      { // 3: makara akımı istenir
        vars: { N: { values: [200, 300, 400, 500, 600, 1000, 1200] }, l: { values: [20, 30, 40, 50, 60] }, I1: { values: [2, 3, 4, 5, 6, 10] }, Lw: { values: [2, 3, 4, 5, 6, 8, 10] }, I2: { values: [2, 3, 4, 5, 6, 8, 10] }, B: "12e-7 * N * I1 / (l / 100)", F: "B * I2 * (Lw / 100) * 1000" },
        where: [exact("F", 2), "F >= 0.5", "F <= 200", ...distinct(["I1", "I1 * 3", "I1 / 2", "I1 * 2", "I1 * l / 10"], 0)],
        answer: "I1", decimals: 0, unit: "A",
        distractors: ["I1 * 3", "I1 / 2", "I1 * 2", "I1 * l / 10"],
        text: T(
          "Boyu {l} cm ve sarım sayısı {N} olan çekirdeksiz bir makaranın içinde, eksenine dik duran ve alan içindeki kısmı {Lw} cm olan bir telden {I2} A akım geçmektedir. Tele {F} mN'luk manyetik kuvvet etki ettiğine göre makaradan geçen akım kaç A'dir? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3)",
          "Inside an air-core solenoid {l} cm long with {N} turns, a wire perpendicular to the axis, with {Lw} cm of it in the field, carries {I2} A. The magnetic force on the wire is {F} mN. What current flows through the solenoid, in A? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3)",
          "In einer Spule ohne Kern, {l} cm lang mit {N} Windungen, führt ein senkrecht zur Achse liegender Draht, von dem {Lw} cm im Feld sind, {I2} A. Die magnetische Kraft auf den Draht beträgt {F} mN. Welcher Strom fließt durch die Spule, in A? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3)"),
        steps: {
          tr: ["Tel alana dik: F = B·I<sub>2</sub>·L → B = F / (I<sub>2</sub>·L) = {=F/1000:5} / ({I2} · {=Lw/100}) = {=B:5} T.", "Makara içinde B = μ<sub>0</sub>·N·I<sub>1</sub> / ℓ → I<sub>1</sub> = B·ℓ / (μ<sub>0</sub>·N).", "I<sub>1</sub> = {=B:5} · {=l/100} / (4 · 3 · 10<sup>−7</sup> · {N}) = {I1} A. (Sık hata: ℓ'yi cm olarak bırakmak.)"],
          en: ["The wire is perpendicular to the field: F = B·I<sub>2</sub>·L → B = F / (I<sub>2</sub>·L) = {=F/1000:5} / ({I2} · {=Lw/100}) = {=B:5} T.", "Inside the solenoid B = μ<sub>0</sub>·N·I<sub>1</sub> / ℓ → I<sub>1</sub> = B·ℓ / (μ<sub>0</sub>·N).", "I<sub>1</sub> = {=B:5} · {=l/100} / (4 · 3 · 10<sup>−7</sup> · {N}) = {I1} A. (Common mistake: leaving ℓ in cm.)"],
          de: ["Der Draht steht senkrecht zum Feld: F = B·I<sub>2</sub>·L → B = F / (I<sub>2</sub>·L) = {=F/1000:5} / ({I2} · {=Lw/100}) = {=B:5} T.", "In der Spule gilt B = μ<sub>0</sub>·N·I<sub>1</sub> / ℓ → I<sub>1</sub> = B·ℓ / (μ<sub>0</sub>·N).", "I<sub>1</sub> = {=B:5} · {=l/100} / (4 · 3 · 10<sup>−7</sup> · {N}) = {I1} A. (Häufiger Fehler: ℓ in cm lassen.)"],
        },
      },
      { // 4: tel eksenle 30° açı yapar
        vars: { N: { values: [200, 300, 400, 500, 600, 1000, 1200] }, l: { values: [20, 30, 40, 50, 60] }, I1: { values: [2, 3, 4, 5, 6, 10] }, Lw: { values: [2, 3, 4, 5, 6, 8, 10] }, I2: { values: [2, 3, 4, 5, 6, 8, 10] }, B: "12e-7 * N * I1 / (l / 100)", F: "B * I2 * (Lw / 100) * 1000", Fa: "F / 2" },
        where: [exact("Fa", 2), "Fa >= 0.5", "Fa <= 200", ...distinct(["Fa", "F", "F * 0.87", "F / 4", "F * 2"], 2)],
        answer: "Fa", decimals: 2, unit: "mN",
        distractors: ["F", "F * 0.87", "F / 4", "F * 2"],
        text: T(
          "Bir deneyde, {N} sarımlı ve {l} cm boyundaki çekirdeksiz makara {I1} A ile besleniyor. Eğik tutulan {Lw} cm'lik iletken tel makaranın içindeki alanla 30° açı yapıyor ve {I2} A taşıyor. Telin üzerindeki manyetik kuvvet kaç mN'dir? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3, sin 30° = 0,5)",
          "A current of {I1} A flows through an air-core solenoid {l} cm long with {N} turns. A straight wire is placed inside it at 30° to the axis; the part of the wire in the field is {Lw} cm long and carries {I2} A. What is the magnitude of the magnetic force on the wire, in mN? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3, sin 30° = 0.5)",
          "Durch eine {l} cm lange Spule ohne Kern mit {N} Windungen fließt ein Strom von {I1} A. Ein gerader Draht liegt im Inneren unter 30° zur Achse; das Drahtstück im Feld ist {Lw} cm lang und führt {I2} A. Wie groß ist die magnetische Kraft auf den Draht in mN? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3, sin 30° = 0,5)"),
        steps: {
          tr: ["Makaranın içindeki alan eksen boyuncadır: B = μ<sub>0</sub>·N·I<sub>1</sub> / ℓ = 4 · 3 · 10<sup>−7</sup> · {N} · {I1} / {=l/100} = {=B:5} T.", "Tel alanla 30° yaptığından F = B·I<sub>2</sub>·L·sin 30° = {=B:5} · {I2} · {=Lw/100} · 0,5.", "F = {Fa:2} mN. (Sık hata: sinθ'yı katmamak: {F:2} mN; ya da cos 30° kullanmak.)"],
          en: ["The field inside the solenoid is along its axis: B = μ<sub>0</sub>·N·I<sub>1</sub> / ℓ = 4 · 3 · 10<sup>−7</sup> · {N} · {I1} / {=l/100} = {=B:5} T.", "The wire makes 30° with the field, so F = B·I<sub>2</sub>·L·sin 30° = {=B:5} · {I2} · {=Lw/100} · 0.5.", "F = {Fa:2} mN. (Common mistake: leaving out sinθ: {F:2} mN; or using cos 30°.)"],
          de: ["Das Feld in der Spule liegt längs der Achse: B = μ<sub>0</sub>·N·I<sub>1</sub> / ℓ = 4 · 3 · 10<sup>−7</sup> · {N} · {I1} / {=l/100} = {=B:5} T.", "Der Draht bildet 30° mit dem Feld: F = B·I<sub>2</sub>·L·sin 30° = {=B:5} · {I2} · {=Lw/100} · 0,5.", "F = {Fa:2} mN. (Häufiger Fehler: sinθ weglassen: {F:2} mN; oder cos 30° nehmen.)"],
        },
      },
      { // 5: sarım yoğunluğu (sarım/cm) verilir
        vars: { n: { values: [5, 8, 10, 12, 15, 20] }, I1: { values: [2, 3, 4, 5, 6, 10] }, Lw: { values: [2, 3, 4, 5, 6, 8, 10] }, I2: { values: [2, 3, 4, 5, 6, 8, 10] }, B: "12e-7 * 100 * n * I1", F: "B * I2 * (Lw / 100) * 1000" },
        where: [exact("F", 2), "F >= 0.5", "F <= 200", ...distinct(["F", "F * 100", "F / 100", "F / 3", "F * 3"], 2)],
        answer: "F", decimals: 2, unit: "mN",
        distractors: ["F * 100", "F / 100", "F / 3", "F * 3"],
        text: T(
          "Çekirdeksiz uzun bir makaranın her santimetresinde {n} sarım vardır ve makaradan {I1} A akım geçmektedir. Makaranın içine, eksenine dik biçimde yerleştirilen ve alan içindeki kısmı {Lw} cm olan bir telden {I2} A akım geçiyor. Tele etki eden manyetik kuvvet kaç mN'dir? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3)",
          "A long air-core solenoid has {n} turns in every centimetre and carries {I1} A. A wire placed inside it perpendicular to the axis, with {Lw} cm of it in the field, carries {I2} A. What is the magnetic force on the wire, in mN? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3)",
          "Eine lange Spule ohne Kern hat {n} Windungen pro Zentimeter und führt {I1} A. Ein senkrecht zur Achse im Inneren liegender Draht, von dem {Lw} cm im Feld sind, führt {I2} A. Wie groß ist die magnetische Kraft auf den Draht in mN? (μ<sub>0</sub> = 4π·10<sup>−7</sup> T·m/A, π = 3)"),
        steps: {
          tr: ["Sarım yoğunluğu {n} sarım/cm = {=100*n} sarım/m. Makaranın içinde B = μ<sub>0</sub>·n·I<sub>1</sub> = 4 · 3 · 10<sup>−7</sup> · {=100*n} · {I1} = {=B:5} T.", "Tel alana dik olduğundan F = B·I<sub>2</sub>·L = {=B:5} · {I2} · {=Lw/100} = {=F/1000:5} N.", "F = {F:2} mN. (Sık hata: n'yi sarım/cm bırakmak: kuvvet 100 kat küçük çıkar.)"],
          en: ["Turn density {n} turns/cm = {=100*n} turns/m. Inside the solenoid B = μ<sub>0</sub>·n·I<sub>1</sub> = 4 · 3 · 10<sup>−7</sup> · {=100*n} · {I1} = {=B:5} T.", "The wire is perpendicular to the field, so F = B·I<sub>2</sub>·L = {=B:5} · {I2} · {=Lw/100} = {=F/1000:5} N.", "F = {F:2} mN. (Common mistake: leaving n in turns/cm: the force comes out 100 times too small.)"],
          de: ["Windungsdichte {n} Windungen/cm = {=100*n} Windungen/m. In der Spule gilt B = μ<sub>0</sub>·n·I<sub>1</sub> = 4 · 3 · 10<sup>−7</sup> · {=100*n} · {I1} = {=B:5} T.", "Der Draht steht senkrecht zum Feld: F = B·I<sub>2</sub>·L = {=B:5} · {I2} · {=Lw/100} = {=F/1000:5} N.", "F = {F:2} mN. (Häufiger Fehler: n in Windungen/cm lassen: die Kraft wird 100-mal zu klein.)"],
        },
      },
    ],
  });

  // ---------- 2) İki paralel telin bir noktadaki bileşke manyetik alanı (şekilli) ----------
  // B = 2·10⁻⁷·I/r ; aynı yönlü akımlarda teller arasında alanlar zıt, dışarıda aynı yönlüdür (zıt akımlarda tersi).
  add({
    id: "fiz11-manyetizma-iki-tel-bileske-alan", level: 2,
    vars: {
      d: { values: [10, 12, 15, 20, 30] },             // cm
      I1: { values: [2, 3, 4, 5, 6, 8, 10, 12, 15, 20] },
      I2: { values: [2, 3, 4, 5, 6, 8, 10, 12, 15, 20] },
      sm: { values: [0, 1] },                          // 1: akımlar aynı yönde
      q: { values: [0, 1] },                           // 0: P teller arasında, 1: P, L telinin dışında
      x: { values: [2, 4, 5, 6, 8, 10] },              // q=0: K'ye uzaklık; q=1: L'ye uzaklık (cm)
      r1: "if(q, d + x, x)", r2: "if(q, x, d - x)",
      B1: "20 * I1 / r1", B2: "20 * I2 / r2",          // μT (r cm)
      add: "if(q, sm, 1 - sm)",                        // alanlar aynı yönde mi?
      Bn: "if(add, B1 + B2, abs(B1 - B2))",
      d1: "if(add, abs(B1 - B2), B1 + B2)",            // yönleri karıştırmak
      d2: "B1", d3: "B2",                              // yalnız bir teli hesaba katmak
      d4: "20 * (I1 + I2) / x",                        // iki akımı aynı uzaklıktaymış gibi toplamak
    },
    where: ["q == 1 or x < d", exact("Bn", 1), "Bn >= 1", ...distinct(["Bn", "d1", "d2", "d3", "d4"], 1)],
    answer: "Bn", decimals: 1, unit: "μT",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Kâğıt düzlemine dik, çok uzun ve birbirine paralel K ve L tellerinden şekildeki yönlerde {I1} A ve {I2} A akımlar geçiyor (⊙: kâğıttan dışarı, ⊗: kâğıttan içeri). Teller arası uzaklık {d} cm'dir. P noktası tellerden geçen doğru üzerinde, {if:q|L telinin dışında ve L telinden {x} cm|teller arasında ve K telinden {x} cm} uzaklıktadır. P noktasındaki bileşke manyetik alanın büyüklüğü kaç μT'dır? (Düz telin alanı B = 2·10<sup>−7</sup>·I / d)",
      "Very long parallel wires K and L, perpendicular to the page, carry currents of {I1} A and {I2} A in the directions shown (⊙: out of the page, ⊗: into the page). The wires are {d} cm apart. Point P lies on the line through the wires, {if:q|outside the wires, {x} cm beyond wire L|between the wires, {x} cm from wire K}. What is the magnitude of the resultant magnetic field at P, in μT? (Field of a straight wire B = 2·10<sup>−7</sup>·I / d)",
      "Zwei sehr lange, parallele Drähte K und L stehen senkrecht zur Papierebene und führen Ströme von {I1} A und {I2} A in den gezeigten Richtungen (⊙: aus dem Papier heraus, ⊗: in das Papier hinein). Der Abstand der Drähte beträgt {d} cm. Der Punkt P liegt auf der Verbindungsgeraden, {if:q|außerhalb, {x} cm hinter dem Draht L|zwischen den Drähten, {x} cm von K entfernt}. Wie groß ist die resultierende magnetische Flussdichte in P in μT? (Feld eines geraden Drahtes B = 2·10<sup>−7</sup>·I / d)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 140);
      const span = v.q ? v.d + v.x : v.d, sc = 240 / span, xK = 40, xL = xK + v.d * sc, xP = v.q ? xL + v.x * sc : xK + v.x * sc, y = 54;
      const wire = (cx, out) => f.dikTel(cx, y, out);
      s.add(
        f.dashed(xK - 20, y, Math.max(xL, xP) + 20, y),
        wire(xK, true), wire(xL, !!v.sm),
        f.text(xK, y - 22, "K: " + f.$("I1") + " A", { cls: "b" }), f.text(xL, y - 22, "L: " + f.$("I2") + " A", { cls: "b" }),
        f.dot(xP, y, 4), f.text(xP, y + 16, "P", { cls: "b" }),
        f.dimH(xK, xL, y + 58, f.$("d") + " cm", true),
        v.q ? f.dimH(xL, xP, y + 28, f.$("x") + " cm", true) : f.dimH(xK, xP, y + 28, f.$("x") + " cm", true),
      );
      return s;
    },
    // Kurgular: bileşke alan (ana), sıfır nokta dışarıda (zıt akımlar), dik üçgen köşesi, ters soru (akım), sıfır nokta arada (aynı yönlü akımlar).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: zıt akımlı iki telin dışında alanın sıfır olduğu nokta
        vars: { d: { values: [12, 15, 20, 24, 30] }, I2: { values: [2, 3, 4, 5] }, w: { values: [1, 2, 3, 4] }, I1: "I2 * (1 + w)", x: "d / w" },
        where: [exact("x", 0), "x >= 3", ...distinct(["x", "d / (w + 2)", "d / (w + 1)", "d + x", "d * w"], 0)],
        answer: "x", decimals: 0, unit: "cm",
        distractors: ["d / (w + 2)", "d / (w + 1)", "d + x", "d * w"],
        text: T(
          "Kâğıt düzlemine dik, çok uzun ve birbirine paralel K ve L tellerinden zıt yönlerde sırasıyla {I1} A ve {I2} A akımlar geçiyor (⊙: kâğıttan dışarı, ⊗: kâğıttan içeri). Teller arası uzaklık {d} cm'dir. Tellerden geçen doğru üzerinde, L telinin K'ye zıt tarafındaki bir P noktasında bileşke manyetik alan sıfırdır. P noktası L telinden kaç cm uzaktadır?",
          "Very long parallel wires K and L, perpendicular to the page, carry currents of {I1} A and {I2} A in opposite directions (⊙: out of the page, ⊗: into the page). The wires are {d} cm apart. On the line through the wires, at a point P on the far side of L from K, the resultant magnetic field is zero. How far is P from wire L, in cm?",
          "Zwei sehr lange, parallele Drähte K und L stehen senkrecht zur Papierebene und führen entgegengesetzte Ströme von {I1} A und {I2} A (⊙: aus dem Papier heraus, ⊗: in das Papier hinein). Der Abstand der Drähte beträgt {d} cm. Auf der Verbindungsgeraden, auf der von K abgewandten Seite von L, ist die resultierende magnetische Flussdichte im Punkt P null. Wie weit ist P vom Draht L entfernt, in cm?"),
        figure: (v, f) => {
          const s = f.svg(340, 140);
          const span = v.d + v.x, sc = 240 / span, xK = 40, xL = xK + v.d * sc, xP = xL + v.x * sc, y = 54;
          s.add(
            f.dashed(xK - 20, y, xP + 20, y), f.dikTel(xK, y, true), f.dikTel(xL, y, false),
            f.text(xK, y - 22, "K: " + f.$("I1") + " A", { cls: "b" }), f.text(xL, y - 22, "L: " + f.$("I2") + " A", { cls: "b" }),
            f.dot(xP, y, 4), f.text(xP, y + 16, "P", { cls: "b" }),
            f.dimH(xK, xL, y + 58, f.$("d") + " cm", true), f.dimH(xL, xP, y + 28, "x = ?", true),
          );
          return s;
        },
        steps: {
          tr: ["Zıt akımlarda alanlar yalnız tellerin dışında zıt yönlüdür; alan sıfırsa nokta küçük akımlı L telinin dış yanındadır (L'den x, K'den d + x uzaklıkta).", "B<sub>K</sub> = B<sub>L</sub> → I<sub>1</sub> / (d + x) = I<sub>2</sub> / x → {I1} · x = {I2} · ({d} + x).", "x = {I2} · {d} / ({I1} − {I2}) = {x} cm. (Sık hata: telleri arasında aramak; orada alanlar toplanır.)"],
          en: ["With opposite currents the fields oppose only outside the wires; the zero lies just beyond the wire with the smaller current, L (x from L, d + x from K).", "B<sub>K</sub> = B<sub>L</sub> → I<sub>1</sub> / (d + x) = I<sub>2</sub> / x → {I1} · x = {I2} · ({d} + x).", "x = {I2} · {d} / ({I1} − {I2}) = {x} cm. (Common mistake: looking between the wires, where the fields add.)"],
          de: ["Bei entgegengesetzten Strömen sind die Felder nur außerhalb der Drähte entgegengesetzt; die Nullstelle liegt hinter dem Draht mit dem kleineren Strom, L (x von L, d + x von K).", "B<sub>K</sub> = B<sub>L</sub> → I<sub>1</sub> / (d + x) = I<sub>2</sub> / x → {I1} · x = {I2} · ({d} + x).", "x = {I2} · {d} / ({I1} − {I2}) = {x} cm. (Häufiger Fehler: zwischen den Drähten suchen, dort addieren sich die Felder.)"],
        },
      },
      { // 3: P'de dik açılı üçgen: bileşke alan Pisagor'la
        vars: { k: { values: [1, 2, 3] }, t: { values: [1, 2, 3, 4, 5, 6] }, m1: "pick(t, 3, 4, 6, 8, 5, 12)", m2: "pick(t, 4, 3, 8, 6, 12, 5)", r1: "3 * k", r2: "4 * k", d: "5 * k", I1: "r1 * m1", I2: "r2 * m2", B1: "20 * m1", B2: "20 * m2", Bn: "20 * sqrt(m1 * m1 + m2 * m2)" },
        where: ["I1 <= 40", "I2 <= 40", ...distinct(["Bn", "B1 + B2", "abs(B1 - B2)", "B1", "B2"], 0)],
        answer: "Bn", decimals: 0, unit: "μT",
        distractors: ["B1 + B2", "abs(B1 - B2)", "B1", "B2"],
        text: T(
          "Kâğıt düzlemine dik, çok uzun ve birbirine paralel K ve L tellerinden {I1} A ve {I2} A akımlar geçiyor. P noktası K'den {r1} cm, L'den {r2} cm uzaktadır ve teller arası uzaklık {d} cm'dir (şekil). P noktasındaki bileşke manyetik alanın büyüklüğü kaç μT'dır? (Düz telin alanı B = 2·10<sup>−7</sup>·I / d)",
          "Very long parallel wires K and L, perpendicular to the page, carry currents of {I1} A and {I2} A. Point P is {r1} cm from K and {r2} cm from L, and the wires are {d} cm apart (figure). What is the magnitude of the resultant magnetic field at P, in μT? (Field of a straight wire B = 2·10<sup>−7</sup>·I / d)",
          "Zwei sehr lange, parallele Drähte K und L stehen senkrecht zur Papierebene und führen Ströme von {I1} A und {I2} A. Der Punkt P ist {r1} cm von K und {r2} cm von L entfernt, der Drahtabstand beträgt {d} cm (Abbildung). Wie groß ist die resultierende magnetische Flussdichte in P in μT? (Feld eines geraden Drahtes B = 2·10<sup>−7</sup>·I / d)"),
        figure: (v, f) => {
          const s = f.svg(340, 150);
          const sc = 100 / v.r2, xP = 90, yP = 125, xK = xP + v.r1 * sc, yL = yP - v.r2 * sc;
          s.add(
            f.line(xP, yP, xK, yP, "thin"), f.line(xP, yP, xP, yL, "thin"), f.dashed(xK, yP, xP, yL),
            f.rect(xP, yP - 10, 10, 10, "ghost"),
            f.dikTel(xK, yP, true), f.dikTel(xP, yL, false),
            f.dot(xP, yP, 4), f.text(xP - 14, yP + 4, "P", { cls: "b" }),
            f.text(xK + 22, yP - 4, "K: " + f.$("I1") + " A", { cls: "b", a: "start" }), f.text(xP + 22, yL, "L: " + f.$("I2") + " A", { cls: "b", a: "start" }),
            f.text((xP + xK) / 2, yP + 16, f.$("r1") + " cm", { cls: "mut" }), f.text(xP - 8, (yP + yL) / 2, f.$("r2") + " cm", { cls: "mut", a: "end" }),
            f.text((xP + xK) / 2 + 28, (yP + yL) / 2 - 4, f.$("d") + " cm", { cls: "mut", halo: true }),
          );
          return s;
        },
        steps: {
          tr: ["P'nin K'ye uzaklığı {r1} cm, L'ye {r2} cm; teller arası {d} cm. {r1}² + {r2}² = {=r1*r1+r2*r2} = {d}² olduğundan KP ⟂ LP.", "Düz telin alanı yarıçapa diktir; bu yüzden B<sub>K</sub> ⟂ B<sub>L</sub>. B<sub>K</sub> = 2·10<sup>−7</sup> · {I1} / {=r1/100} = {B1} μT, B<sub>L</sub> = 2·10<sup>−7</sup> · {I2} / {=r2/100} = {B2} μT.", "B = √({B1}² + {B2}²) = {Bn} μT. (Sık hata: dik alanları cebirsel toplamak: {=B1+B2} μT.)"],
          en: ["P is {r1} cm from K and {r2} cm from L; the wires are {d} cm apart. {r1}² + {r2}² = {=r1*r1+r2*r2} = {d}², so KP ⟂ LP.", "A straight wire's field is perpendicular to the radius, so B<sub>K</sub> ⟂ B<sub>L</sub>. B<sub>K</sub> = 2·10<sup>−7</sup> · {I1} / {=r1/100} = {B1} μT, B<sub>L</sub> = 2·10<sup>−7</sup> · {I2} / {=r2/100} = {B2} μT.", "B = √({B1}² + {B2}²) = {Bn} μT. (Common mistake: adding perpendicular fields algebraically: {=B1+B2} μT.)"],
          de: ["P ist {r1} cm von K und {r2} cm von L entfernt; der Drahtabstand ist {d} cm. {r1}² + {r2}² = {=r1*r1+r2*r2} = {d}², also KP ⟂ LP.", "Das Feld eines geraden Drahtes steht senkrecht zum Radius, also B<sub>K</sub> ⟂ B<sub>L</sub>. B<sub>K</sub> = 2·10<sup>−7</sup> · {I1} / {=r1/100} = {B1} μT, B<sub>L</sub> = 2·10<sup>−7</sup> · {I2} / {=r2/100} = {B2} μT.", "B = √({B1}² + {B2}²) = {Bn} μT. (Häufiger Fehler: senkrechte Felder algebraisch addieren: {=B1+B2} μT.)"],
        },
      },
      { // 4: ters soru: L telinin akımı (zıt akımlar, P arada → alanlar toplanır)
        vars: { d: { values: [10, 12, 15, 20, 30] }, I1: { values: [2, 3, 4, 5, 6, 8, 10] }, I2: { values: [2, 3, 4, 5, 6, 8, 10] }, x: { values: [2, 4, 5, 6, 8, 10] }, B1: "20 * I1 / x", B2: "20 * I2 / (d - x)", Bn: "B1 + B2" },
        where: ["x < d", exact("Bn", 1), "Bn >= 1", ...distinct(["I2", "Bn * (d - x) / 20", "(Bn + B1) * (d - x) / 20", "(Bn - B1) * x / 20", "(Bn - B1) * d / 20"], 0)],
        answer: "I2", decimals: 0, unit: "A",
        distractors: ["Bn * (d - x) / 20", "(Bn + B1) * (d - x) / 20", "(Bn - B1) * x / 20", "(Bn - B1) * d / 20"],
        text: T(
          "Kâğıt düzlemine dik, çok uzun ve birbirine paralel K ve L tellerinden zıt yönlerde akımlar geçiyor; K telinden {I1} A akım geçmektedir (⊙: kâğıttan dışarı, ⊗: kâğıttan içeri). Teller arası uzaklık {d} cm'dir. Teller arasında, K telinden {x} cm uzaktaki P noktasında bileşke manyetik alan {Bn} μT olduğuna göre L telinden geçen akım kaç A'dir? (Düz telin alanı B = 2·10<sup>−7</sup>·I / d)",
          "Very long parallel wires K and L, perpendicular to the page, carry currents in opposite directions; wire K carries {I1} A (⊙: out of the page, ⊗: into the page). The wires are {d} cm apart. At point P between the wires, {x} cm from K, the resultant magnetic field is {Bn} μT. What current flows in wire L, in A? (Field of a straight wire B = 2·10<sup>−7</sup>·I / d)",
          "Zwei sehr lange, parallele Drähte K und L stehen senkrecht zur Papierebene und führen entgegengesetzte Ströme; durch K fließen {I1} A (⊙: aus dem Papier heraus, ⊗: in das Papier hinein). Der Drahtabstand beträgt {d} cm. Im Punkt P zwischen den Drähten, {x} cm von K entfernt, beträgt die resultierende Flussdichte {Bn} μT. Welcher Strom fließt durch L, in A? (Feld eines geraden Drahtes B = 2·10<sup>−7</sup>·I / d)"),
        figure: (v, f) => {
          const s = f.svg(340, 140);
          const sc = 240 / v.d, xK = 40, xL = xK + v.d * sc, xP = xK + v.x * sc, y = 54;
          s.add(
            f.dashed(xK - 20, y, xL + 20, y), f.dikTel(xK, y, true), f.dikTel(xL, y, false),
            f.text(xK, y - 22, "K: " + f.$("I1") + " A", { cls: "b" }), f.text(xL, y - 22, "L: ?", { cls: "b" }),
            f.dot(xP, y, 4), f.text(xP, y + 16, "P", { cls: "b" }), f.text(xP, y - 42, "B = " + f.$("Bn") + " μT", { cls: "mut" }),
            f.dimH(xK, xL, y + 58, f.$("d") + " cm", true), f.dimH(xK, xP, y + 28, f.$("x") + " cm", true),
          );
          return s;
        },
        steps: {
          tr: ["Akımlar zıt yönlü ve P teller arasında: sağ el kuralına göre iki alan P'de aynı yönlüdür, B = B<sub>K</sub> + B<sub>L</sub>.", "B<sub>K</sub> = 2·10<sup>−7</sup> · {I1} / {=x/100} = {B1:2} μT → B<sub>L</sub> = {Bn} − {B1:2} = {B2:2} μT; L'ye uzaklık {=d-x} cm.", "I<sub>2</sub> = B<sub>L</sub> · r / (2·10<sup>−7</sup>) = {B2:2} · {=(d-x)/100} / 0,2 = {I2} A. (Sık hata: bileşkeyi tek tele ait saymak ya da K'nin uzaklığını kullanmak.)"],
          en: ["The currents are opposite and P lies between the wires: by the right-hand rule the two fields at P point the same way, B = B<sub>K</sub> + B<sub>L</sub>.", "B<sub>K</sub> = 2·10<sup>−7</sup> · {I1} / {=x/100} = {B1:2} μT → B<sub>L</sub> = {Bn} − {B1:2} = {B2:2} μT; distance from L: {=d-x} cm.", "I<sub>2</sub> = B<sub>L</sub> · r / (2·10<sup>−7</sup>) = {B2:2} · {=(d-x)/100} / 0.2 = {I2} A. (Common mistake: attributing the whole field to one wire or using K's distance.)"],
          de: ["Die Ströme sind entgegengesetzt und P liegt zwischen den Drähten: Nach der Rechte-Hand-Regel zeigen beide Felder in P in dieselbe Richtung, B = B<sub>K</sub> + B<sub>L</sub>.", "B<sub>K</sub> = 2·10<sup>−7</sup> · {I1} / {=x/100} = {B1:2} μT → B<sub>L</sub> = {Bn} − {B1:2} = {B2:2} μT; Abstand von L: {=d-x} cm.", "I<sub>2</sub> = B<sub>L</sub> · r / (2·10<sup>−7</sup>) = {B2:2} · {=(d-x)/100} / 0,2 = {I2} A. (Häufiger Fehler: das ganze Feld einem Draht zuschreiben oder den Abstand von K nehmen.)"],
        },
      },
      { // 5: aynı yönlü akımlar, teller arasında alanın sıfır olduğu nokta
        vars: { d: { values: [10, 12, 15, 20, 24, 30] }, I2: { values: [2, 3, 4, 5] }, w: { values: [2, 3, 4, 5] }, I1: "I2 * w", x: "d * I1 / (I1 + I2)" },
        where: [exact("x", 0), "x >= 2", ...distinct(["x", "d / 2", "d - x", "d * I1 / (I1 - I2)", "d * I2 / I1"], 0)],
        answer: "x", decimals: 0, unit: "cm",
        distractors: ["d / 2", "d - x", "d * I1 / (I1 - I2)", "d * I2 / I1"],
        text: T(
          "Kâğıt düzlemine dik, çok uzun ve birbirine paralel K ve L tellerinden aynı yönde sırasıyla {I1} A ve {I2} A akımlar geçiyor (⊙: kâğıttan dışarı). Teller arası uzaklık {d} cm'dir. Teller arasında, tellerden geçen doğru üzerindeki bir P noktasında bileşke manyetik alan sıfırdır. P noktası K telinden kaç cm uzaktadır?",
          "Very long parallel wires K and L, perpendicular to the page, carry currents of {I1} A and {I2} A in the same direction (⊙: out of the page). The wires are {d} cm apart. At a point P between the wires on the line through them, the resultant magnetic field is zero. How far is P from wire K, in cm?",
          "Zwei sehr lange, parallele Drähte K und L stehen senkrecht zur Papierebene und führen gleichgerichtete Ströme von {I1} A und {I2} A (⊙: aus dem Papier heraus). Der Drahtabstand beträgt {d} cm. Im Punkt P zwischen den Drähten auf der Verbindungsgeraden ist die resultierende Flussdichte null. Wie weit ist P vom Draht K entfernt, in cm?"),
        figure: (v, f) => {
          const s = f.svg(340, 140);
          const sc = 240 / v.d, xK = 40, xL = xK + v.d * sc, xP = xK + v.x * sc, y = 54;
          s.add(
            f.dashed(xK - 20, y, xL + 20, y), f.dikTel(xK, y, true), f.dikTel(xL, y, true),
            f.text(xK, y - 22, "K: " + f.$("I1") + " A", { cls: "b" }), f.text(xL, y - 22, "L: " + f.$("I2") + " A", { cls: "b" }),
            f.dot(xP, y, 4), f.text(xP, y + 16, "P", { cls: "b" }), f.text(xP, y - 14, "B = 0", { cls: "mut", halo: true }),
            f.dimH(xK, xL, y + 58, f.$("d") + " cm", true), f.dimH(xK, xP, y + 28, "x = ?", true),
          );
          return s;
        },
        steps: {
          tr: ["Aynı yönlü akımlarda alanlar yalnız teller arasında zıt yönlüdür; alan sıfırsa nokta aradadır ve küçük akımlı L telinin daha yakınındadır (K'den x, L'den d − x).", "B<sub>K</sub> = B<sub>L</sub> → I<sub>1</sub> / x = I<sub>2</sub> / (d − x) → {I1} · ({d} − x) = {I2} · x.", "x = {I1} · {d} / ({I1} + {I2}) = {x} cm. (Sık hata: noktayı büyük akımlı tele yakın seçmek.)"],
          en: ["With currents in the same direction the fields oppose only between the wires; the zero lies between them, closer to the wire with the smaller current L (x from K, d − x from L).", "B<sub>K</sub> = B<sub>L</sub> → I<sub>1</sub> / x = I<sub>2</sub> / (d − x) → {I1} · ({d} − x) = {I2} · x.", "x = {I1} · {d} / ({I1} + {I2}) = {x} cm. (Common mistake: placing the point closer to the larger current.)"],
          de: ["Bei gleichgerichteten Strömen sind die Felder nur zwischen den Drähten entgegengesetzt; die Nullstelle liegt dazwischen, näher am Draht mit dem kleineren Strom L (x von K, d − x von L).", "B<sub>K</sub> = B<sub>L</sub> → I<sub>1</sub> / x = I<sub>2</sub> / (d − x) → {I1} · ({d} − x) = {I2} · x.", "x = {I1} · {d} / ({I1} + {I2}) = {x} cm. (Häufiger Fehler: den Punkt näher am größeren Strom wählen.)"],
        },
      },
    ],
  });

  // ---------- 3) Faraday–Lenz yargıları (yanılgılı, zor) ----------
  // ε = N·A·|ΔB|/Δt ; alan artıyorsa indüksiyon akımının alanı dış alana zıt, azalıyorsa aynı yönde ; sabit alan → akım yok.
  add({
    id: "fiz11-manyetizma-faraday-lenz-yargi", level: 3,
    vars: {
      N: { values: [50, 100, 200, 250, 400, 500] },
      A: { values: [20, 40, 50, 80, 100] },            // cm²
      B1: { values: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8] },
      B2: { values: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8] },
      dt: { values: [0.02, 0.05, 0.1, 0.2, 0.4] },
      up: "B2 > B1",
      emf: "N * A / 10000 * abs(B2 - B1) / dt",
      ew: "A / 10000 * abs(B2 - B1) / dt",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
    },
    where: ["B1 != B2", exact("emf", 2), exact("ew", 3), "ew >= 0.001", "emf <= 100"],
    statements: [
      { text: T("Bobinde oluşan indüksiyon emk'sının büyüklüğü {if:s1|{emf}|{ew}} V'tur.", "The magnitude of the induced emf in the coil is {if:s1|{emf}|{ew}} V.", "Die induzierte Spannung in der Spule beträgt {if:s1|{emf}|{ew}} V."),
        truth: "s1" },
      { text: T("İndüksiyon akımının bobinin içinde oluşturduğu manyetik alan, dış manyetik alanla {if:s2|zıt|aynı} yöndedir.", "Inside the coil, the magnetic field of the induced current points {if:s2|opposite to|in the same direction as} the external field.", "Das Magnetfeld des Induktionsstroms ist im Inneren der Spule {if:s2|entgegengesetzt zum|gleich gerichtet wie das} äußere Feld."),
        truth: "if(up, s2, 1 - s2)" },
      { text: T("Manyetik alan {B2} T değerinde sabit kalsaydı bobinde {if:s3|indüksiyon akımı oluşmazdı|yine indüksiyon akımı oluşurdu}.", "If the field stayed constant at {B2} T, {if:s3|no current would be induced in the coil|a current would still be induced in the coil}.", "Bliebe das Feld konstant bei {B2} T, {if:s3|würde in der Spule kein Strom induziert|würde in der Spule weiterhin ein Strom induziert}."),
        truth: "s3" },
    ],
    // L1: sarım sayısını unutan öğrenci; L2: "indüklenen alan, alanın kendisine karşı koyar" diyen öğrenci
    //     (değişime değil alana tepki: her zaman zıt yön, sabit alanda da akım)
    lures: [["1 - s1", "if(s1 == 1 and (if(up, s2, 1 - s2)) == 0 and s3 == 0, 1, if(up, s2, 1 - s2))", "s3"], ["s1", "s2", "1 - s3"]],
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["1 - s1", "if(up, s2, 1 - s2)", "s3"], ["s1", "s2", "1 - s3"]],
    },
    text: T(
      "Her sarımının alanı {A} cm² olan {N} sarımlı bir bobin, yüzeyi düzgün bir manyetik alanın çizgilerine dik olacak biçimde duruyor. Manyetik alanın büyüklüğü {dt} s içinde düzgün olarak {B1} T'dan {B2} T'ya {if:up|artırılıyor|azaltılıyor}. Buna göre,",
      "A coil of {N} turns, each of area {A} cm², lies with its plane perpendicular to the lines of a uniform magnetic field. In {dt} s the field is {if:up|increased|decreased} uniformly from {B1} T to {B2} T. Therefore,",
      "Eine Spule mit {N} Windungen und je {A} cm² Fläche steht senkrecht zu den Feldlinien eines homogenen Magnetfelds. Das Feld wird in {dt} s gleichmäßig von {B1} T auf {B2} T {if:up|erhöht|verringert}. Damit gilt:",
    ),
    // Kurgular: Faraday–Lenz yargıları; bobin ve alan (ana), mıknatıs yaklaşıp uzaklaşır, rayda çubuk, esnek halka, üç evreli B–t.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: çubuk mıknatıs bobine yaklaşır / uzaklaşır
        vars: { ap: { values: [0, 1] }, pole: { values: [0, 1] }, nb: "if(ap, pole, 1 - pole)", s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: ["if(s1 == nb, 1, 0) + s2 + s3 >= 1"],
        statements: [
          { text: T(
          "Bobinin mıknatısa bakan ucu {if:s1|N|S} kutbu gibi davranır.",
          "The end of the coil facing the magnet behaves like an {if:s1|N|S} pole.",
          "Das dem Magneten zugewandte Ende der Spule verhält sich wie ein {if:s1|Nord|Süd}pol."), truth: "s1 == nb" },
          { text: T(
          "Mıknatıs bobinin içinde hareketsiz tutulursa bobinde indüksiyon akımı {if:s2|oluşmaz|oluşur}.",
          "If the magnet is held at rest inside the coil, {if:s2|no induced current flows|an induced current flows} in the coil.",
          "Hält man den Magneten in der Spule fest, {if:s2|fließt kein Induktionsstrom|fließt ein Induktionsstrom} in der Spule."), truth: "s2" },
          { text: T(
          "Mıknatıs aynı doğrultuda {if:s3|daha hızlı|daha yavaş} hareket ettirilirse bobinde oluşan emk büyür.",
          "If the magnet is moved along the same line {if:s3|faster|more slowly}, the induced emf in the coil becomes larger.",
          "Bewegt man den Magneten auf derselben Linie {if:s3|schneller|langsamer}, wird die induzierte Spannung in der Spule größer."), truth: "s3" },
        ],
        lures: [["if(s1 == nb, 0, 1)", "s2", "s3"], ["if(s1 == nb, 1, 0)", "1 - s2", "1 - s3"]],
        text: T(
          "Bir çubuk mıknatıs, {if:pole|N|S} kutbu bobine dönük olacak biçimde ekseni boyunca bobine {if:ap|yaklaştırılıyor|uzaklaştırılıyor}. Buna göre,",
          "A bar magnet is {if:ap|moved towards|moved away from} a coil along the coil's axis with its {if:pole|N|S} pole facing the coil. Therefore,",
          "Ein Stabmagnet wird mit dem {if:pole|Nord|Süd}pol zur Spule zeigend entlang der Spulenachse {if:ap|auf die Spule zu|von der Spule weg} bewegt. Damit gilt:"),
        steps: {
          tr: ["Mıknatısın {if:pole|N|S} kutbu bobine dönük ve mıknatıs {if:ap|yaklaşıyor|uzaklaşıyor} → bobinden geçen akı {if:ap|artar|azalır}. Lenz yasasına göre indüklenen alan bu değişime karşı koyar; bobinin mıknatısa bakan ucu {if:nb|N|S} kutbu gibi davranır → I. yargı {if:s1 == nb|doğru|yanlış}.", "Akı değişmezse emk oluşmaz: mıknatıs bobinde hareketsizse akım yoktur → II. yargı {if:s2|doğru|yanlış}.", "Emk akının değişim hızıyla orantılıdır; daha hızlı hareket daha büyük emk verir → III. yargı {if:s3|doğru|yanlış}."],
          en: ["The magnet's {if:pole|N|S} pole faces the coil and the magnet is {if:ap|approaching|receding} → the flux through the coil {if:ap|increases|decreases}. By Lenz's law the induced field opposes this change; the end of the coil facing the magnet behaves like an {if:nb|N|S} pole → statement I is {if:s1 == nb|true|false}.", "If the flux does not change there is no emf: with the magnet at rest there is no current → statement II is {if:s2|true|false}.", "The emf is proportional to the rate of change of flux; faster motion gives a larger emf → statement III is {if:s3|true|false}."],
          de: ["Der {if:pole|Nord|Süd}pol des Magneten zeigt zur Spule und der Magnet {if:ap|nähert sich|entfernt sich} → der Fluss durch die Spule {if:ap|nimmt zu|nimmt ab}. Nach der Lenzschen Regel wirkt das Induktionsfeld dieser Änderung entgegen; das dem Magneten zugewandte Spulenende verhält sich wie ein {if:nb|Nord|Süd}pol → Aussage I ist {if:s1 == nb|richtig|falsch}.", "Ändert sich der Fluss nicht, entsteht keine Spannung: bei ruhendem Magneten fließt kein Strom → Aussage II ist {if:s2|richtig|falsch}.", "Die Spannung ist proportional zur Änderungsrate des Flusses; schnellere Bewegung ergibt eine größere Spannung → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 3: manyetik alanda rayda kayan çubuk
        vars: { B: { values: [0.2, 0.5, 1] }, L: { values: [0.5, 1, 2] }, v: { values: [2, 4, 5] }, R: { values: [2, 4, 5] }, em: "B * L * v", I: "B * L * v / R", Fm: "B * B * L * L * v / R", s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: [exact("em", 2), exact("I", 2), "abs(Fm * 1000 - round(Fm * 1000)) < 0.000001", "Fm >= 0.001", "round(100 * I) != round(100 * em)"],
        statements: [
          { text: T(
          "Çubuğun uçları arasında oluşan emk {if:s1|{=B*L*v:2}|{=B*L*v/R:2}} V'tur.",
          "The emf induced between the ends of the rod is {if:s1|{=B*L*v:2}|{=B*L*v/R:2}} V.",
          "Die zwischen den Stabenden induzierte Spannung beträgt {if:s1|{=B*L*v:2}|{=B*L*v/R:2}} V."), truth: "s1" },
          { text: T(
          "Çubuğu sabit hızla çekmek için uygulanması gereken kuvvet {if:s2|{=B*B*L*L*v/R:3}|{=B*L*v:2}} N'dur.",
          "The force needed to pull the rod at constant speed is {if:s2|{=B*B*L*L*v/R:3}|{=B*L*v:2}} N.",
          "Die Kraft, die nötig ist, um den Stab mit konstanter Geschwindigkeit zu ziehen, beträgt {if:s2|{=B*B*L*L*v/R:3}|{=B*L*v:2}} N."), truth: "s2" },
          { text: T(
          "Çubuğun sürati iki katına çıkarılırsa devreden geçen akım {if:s3|iki katına|dört katına} çıkar.",
          "If the speed of the rod is doubled, the current in the circuit becomes {if:s3|twice|four times} as large.",
          "Verdoppelt man die Geschwindigkeit des Stabes, wird der Strom im Kreis {if:s3|doppelt|viermal} so groß."), truth: "s3" },
        ],
        lures: [["1 - s1", "s2", "s3"], ["s1", "1 - s2", "1 - s3"]],
        text: T(
          "Büyüklüğü {B} T olan düzgün manyetik alana dik konumdaki iki ray arasına {R} Ω'luk bir direnç bağlanmıştır. Raylar üzerinde, rayları dik kesen {L} m uzunluğundaki iletken bir çubuk {v} m/s sabit süratle kaydırılıyor. (Çubuğun ve rayların direnci ile sürtünme önemsiz.) Buna göre,",
          "A {R} Ω resistor joins two rails lying in a uniform magnetic field of {B} T perpendicular to the rails' plane. A conducting rod {L} m long, perpendicular to the rails, is slid along them at a constant {v} m/s. (Resistance of rod and rails and friction are negligible.) Therefore,",
          "Zwischen zwei Schienen, die senkrecht zu einem homogenen Magnetfeld von {B} T liegen, ist ein Widerstand von {R} Ω geschaltet. Ein {L} m langer, die Schienen senkrecht verbindender Leiterstab wird mit konstant {v} m/s darauf gleiten gelassen. (Widerstand von Stab und Schienen sowie Reibung vernachlässigbar.) Damit gilt:"),
        steps: {
          tr: ["Hareket emk'sı ε = B·L·v = {B} · {L} · {v} = {=B*L*v:2} V (I = ε / R = {I:2} A bu değer değildir) → I. yargı {if:s1|doğru|yanlış}.", "Sabit hızda çubuğa etki eden manyetik kuvvet F = B·I·L = {B} · {I:2} · {L} = {=B*I*L:3} N dengelenmelidir → II. yargı {if:s2|doğru|yanlış}.", "ε ∝ v ve I = ε / R: sürat iki katına çıkarsa akım da iki katına çıkar (dört katı değil) → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Motional emf ε = B·L·v = {B} · {L} · {v} = {=B*L*v:2} V (I = ε / R = {I:2} A is not this value) → statement I is {if:s1|true|false}.", "At constant speed the magnetic force on the rod F = B·I·L = {B} · {I:2} · {L} = {=B*I*L:3} N must be balanced → statement II is {if:s2|true|false}.", "ε ∝ v and I = ε / R: doubling the speed doubles the current (not four times) → statement III is {if:s3|true|false}."],
          de: ["Bewegungsspannung ε = B·L·v = {B} · {L} · {v} = {=B*L*v:2} V (I = ε / R = {I:2} A ist nicht dieser Wert) → Aussage I ist {if:s1|richtig|falsch}.", "Bei konstanter Geschwindigkeit muss die magnetische Kraft F = B·I·L = {B} · {I:2} · {L} = {=B*I*L:3} N ausgeglichen werden → Aussage II ist {if:s2|richtig|falsch}.", "ε ∝ v und I = ε / R: doppelte Geschwindigkeit verdoppelt den Strom (nicht vervierfacht) → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 4: esnek halkanın alanı değişir: Lenz yönü (saat yönü)
        vars: { Bdir: { values: [0, 1] }, shr: { values: [0, 1] }, ind: "if(shr, Bdir, 1 - Bdir)", B: { values: [0.2, 0.4, 0.5, 0.8] }, Ahi: { values: [200, 300, 400, 500] }, Alo: { values: [50, 100, 150] }, dt: { values: [0.1, 0.2, 0.5] }, A1: "if(shr, Ahi, Alo)", A2: "if(shr, Alo, Ahi)", emf: "B * (Ahi - Alo) / (10 * dt)", wr: "B * Ahi / (10 * dt)", s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: [exact("emf", 1), exact("wr", 1), "if(s1 == ind, 1, 0) + s2 + s3 >= 1"],
        statements: [
          { text: T(
          "Halkada oluşan indüksiyon akımı {if:s1|saat yönündedir|saatin tersi yöndedir}.",
          "The induced current in the loop flows {if:s1|clockwise|anticlockwise}.",
          "Der Induktionsstrom in der Schleife fließt {if:s1|im Uhrzeigersinn|gegen den Uhrzeigersinn}."), truth: "s1 == ind" },
          { text: T(
          "Halkada oluşan ortalama emk {if:s2|{=emf:1}|{=wr:1}} mV'tur.",
          "The average emf induced in the loop is {if:s2|{=emf:1}|{=wr:1}} mV.",
          "Die mittlere induzierte Spannung in der Schleife beträgt {if:s2|{=emf:1}|{=wr:1}} mV."), truth: "s2" },
          { text: T(
          "Halka düzlemi alan çizgilerine paralel tutulup aynı biçimde {if:shr|küçültülseydi|büyütülseydi} halkada indüksiyon emk'sı {if:s3|oluşmazdı|yine oluşurdu}.",
          "If the loop were held with its plane parallel to the field lines and {if:shr|shrunk|enlarged} in the same way, {if:s3|no emf would be induced|an emf would still be induced} in it.",
          "Hielte man die Schleife mit ihrer Ebene parallel zu den Feldlinien und {if:shr|verkleinerte|vergrößerte} sie auf dieselbe Weise, {if:s3|würde keine Spannung induziert|würde dennoch eine Spannung induziert}."), truth: "s3" },
        ],
        lures: [["if(s1 == ind, 0, 1)", "s2", "s3"], ["if(s1 == ind, 1, 0)", "1 - s2", "1 - s3"]],
        text: T(
          "Esnek bir tel halka, düzlemine dik ve sayfa düzleminden {if:Bdir|içeriye|dışarıya} doğru olan {B} T büyüklüğünde düzgün bir manyetik alanda duruyor. Halkanın alanı {dt} s içinde düzgün olarak {A1} cm²'den {A2} cm²'ye {if:shr|küçültülüyor|büyütülüyor}. Buna göre,",
          "A flexible wire loop lies perpendicular to a uniform magnetic field of {B} T directed {if:Bdir|into|out of} the page. In {dt} s the area of the loop is {if:shr|reduced|increased} uniformly from {A1} cm² to {A2} cm². Therefore,",
          "Eine flexible Drahtschleife liegt senkrecht zu einem homogenen Magnetfeld von {B} T, das {if:Bdir|in die Zeichenebene hinein|aus der Zeichenebene heraus} zeigt. Ihre Fläche wird in {dt} s gleichmäßig von {A1} cm² auf {A2} cm² {if:shr|verkleinert|vergrößert}. Damit gilt:"),
        steps: {
          tr: ["Alan çizgileri {if:Bdir|içeri|dışarı} doğru ve halkanın alanı {if:shr|azalıyor → akı azalır → indüklenen alan dış alanla aynı yönlü|artıyor → akı artar → indüklenen alan dış alana zıt yönlü}; indüklenen alan {if:ind|içeri|dışarı} doğrudur. Sağ el kuralıyla akım {if:ind|saat yönünde|saatin tersi yönünde} olur → I. yargı {if:s1 == ind|doğru|yanlış}.", "ε = B·ΔA / Δt = {B} · {=(Ahi-Alo)/10000} / {dt} = {=emf/1000:5} V = {=emf:1} mV (başlangıç alanıyla hesaplamak yanlıştır: {=wr:1} mV) → II. yargı {if:s2|doğru|yanlış}.", "Düzlem alan çizgilerine paralelse akı sıfırdır ve değişmez → emk oluşmaz → III. yargı {if:s3|doğru|yanlış}."],
          en: ["The field points {if:Bdir|into|out of} the page and the loop's area is {if:shr|decreasing → flux decreases → the induced field points the same way as the external field|increasing → flux increases → the induced field opposes the external field}; the induced field points {if:ind|into|out of} the page. By the right-hand rule the current is {if:ind|clockwise|anticlockwise} → statement I is {if:s1 == ind|true|false}.", "ε = B·ΔA / Δt = {B} · {=(Ahi-Alo)/10000} / {dt} = {=emf/1000:5} V = {=emf:1} mV (using the initial area would be wrong: {=wr:1} mV) → statement II is {if:s2|true|false}.", "If the plane is parallel to the field lines the flux is zero and stays zero → no emf → statement III is {if:s3|true|false}."],
          de: ["Das Feld zeigt {if:Bdir|in die Zeichenebene hinein|aus der Zeichenebene heraus} und die Fläche der Schleife {if:shr|nimmt ab → der Fluss nimmt ab → das Induktionsfeld ist dem äußeren Feld gleichgerichtet|nimmt zu → der Fluss nimmt zu → das Induktionsfeld wirkt dem äußeren Feld entgegen}; das Induktionsfeld zeigt {if:ind|in die Zeichenebene hinein|aus der Zeichenebene heraus}. Nach der Rechte-Hand-Regel fließt der Strom {if:ind|im Uhrzeigersinn|gegen den Uhrzeigersinn} → Aussage I ist {if:s1 == ind|richtig|falsch}.", "ε = B·ΔA / Δt = {B} · {=(Ahi-Alo)/10000} / {dt} = {=emf/1000:5} V = {=emf:1} mV (mit der Anfangsfläche zu rechnen wäre falsch: {=wr:1} mV) → Aussage II ist {if:s2|richtig|falsch}.", "Liegt die Ebene parallel zu den Feldlinien, ist der Fluss null und bleibt null → keine Spannung → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 5: üç evreli B–t: artış, sabit, azalış
        vars: { N: { values: [100, 200, 250, 400, 500] }, A: { values: [20, 40, 50, 80, 100] }, B1: { values: [0.1, 0.2, 0.3] }, B2: { values: [0.4, 0.5, 0.6, 0.8] }, t1: { values: [0.02, 0.05, 0.1, 0.2] }, tc: { values: [0.1, 0.2, 0.5] }, t3: { values: [0.02, 0.05, 0.1, 0.2, 0.4] }, emf: "N * A / 10000 * (B2 - B1) / t1", ew: "A / 10000 * (B2 - B1) / t1", g2: "t3 < t1", s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: ["t1 != t3", exact("emf", 2), exact("ew", 3), "ew >= 0.001", "emf <= 100"],
        statements: [
          { text: T(
          "İlk {t1} s içinde bobinde oluşan emk {if:s1|{emf}|{ew}} V'tur.",
          "The emf induced in the coil during the first {t1} s is {if:s1|{emf}|{ew}} V.",
          "Die in den ersten {t1} s in der Spule induzierte Spannung beträgt {if:s1|{emf}|{ew}} V."), truth: "s1" },
          { text: T(
          "Son {t3} s içinde oluşan emk'nın büyüklüğü ilk evredekinden {if:s2|büyüktür|küçüktür}.",
          "The magnitude of the emf during the last {t3} s is {if:s2|greater|smaller} than during the first stage.",
          "Der Betrag der Spannung in den letzten {t3} s ist {if:s2|größer|kleiner} als in der ersten Phase."), truth: "if(g2, s2, 1 - s2)" },
          { text: T(
          "Son evredeki indüksiyon akımı, ilk evredekine göre {if:s3|zıt|aynı} yöndedir.",
          "The induced current in the last stage flows {if:s3|opposite to|in the same direction as} that in the first stage.",
          "Der Induktionsstrom in der letzten Phase fließt {if:s3|entgegengesetzt zu dem|in dieselbe Richtung wie der} in der ersten Phase."), truth: "s3" },
        ],
        lures: [["1 - s1", "if(g2, s2, 1 - s2)", "s3"], ["s1", "1 - if(g2, s2, 1 - s2)", "1 - s3"]],
        text: T(
          "Her sarımının alanı {A} cm² olan {N} sarımlı bir bobin, düzlemi düzgün bir manyetik alana dik olacak biçimde duruyor. Alanın büyüklüğü ilk {t1} s'de {B1} T'dan {B2} T'ya düzgün artıyor, sonraki {tc} s'de {B2} T'da sabit kalıyor, son {t3} s'de {B2} T'dan {B1} T'ya düzgün azalıyor. Buna göre,",
          "A coil of {N} turns, each of area {A} cm², lies with its plane perpendicular to a uniform magnetic field. The field rises uniformly from {B1} T to {B2} T in the first {t1} s, stays at {B2} T for the next {tc} s and then falls uniformly from {B2} T to {B1} T in the last {t3} s. Therefore,",
          "Eine Spule mit {N} Windungen und je {A} cm² Fläche steht mit ihrer Ebene senkrecht zu einem homogenen Magnetfeld. Das Feld steigt in den ersten {t1} s gleichmäßig von {B1} T auf {B2} T, bleibt in den nächsten {tc} s bei {B2} T und fällt in den letzten {t3} s gleichmäßig von {B2} T auf {B1} T. Damit gilt:"),
        steps: {
          tr: ["İlk evrede ε = N·A·ΔB / Δt = {N} · {=A/10000} · {=B2-B1} / {t1} = {emf} V (sarım sayısı katılmazsa {ew} V çıkar) → I. yargı {if:s1|doğru|yanlış}.", "Her iki evrede ΔB aynıdır, emk süreyle ters orantılıdır: son evre {if:g2|daha kısa → emk daha büyük|daha uzun → emk daha küçük} → II. yargı {if:g2|{if:s2|doğru|yanlış}|{if:s2|yanlış|doğru}}.", "İlk evrede akı artar, son evrede azalır; indüklenen alanlar zıt olur, akımlar zıt yönlüdür → III. yargı {if:s3|doğru|yanlış}."],
          en: ["In the first stage ε = N·A·ΔB / Δt = {N} · {=A/10000} · {=B2-B1} / {t1} = {emf} V (leaving out N gives {ew} V) → statement I is {if:s1|true|false}.", "ΔB is the same in both stages and the emf is inversely proportional to the time: the last stage is {if:g2|shorter → larger emf|longer → smaller emf} → statement II is {if:g2|{if:s2|true|false}|{if:s2|false|true}}.", "In the first stage the flux rises and in the last it falls; the induced fields are opposite, so the currents flow in opposite directions → statement III is {if:s3|true|false}."],
          de: ["In der ersten Phase gilt ε = N·A·ΔB / Δt = {N} · {=A/10000} · {=B2-B1} / {t1} = {emf} V (ohne N ergäben sich {ew} V) → Aussage I ist {if:s1|richtig|falsch}.", "ΔB ist in beiden Phasen gleich und die Spannung ist umgekehrt proportional zur Zeit: die letzte Phase ist {if:g2|kürzer → größere Spannung|länger → kleinere Spannung} → Aussage II ist {if:g2|{if:s2|richtig|falsch}|{if:s2|falsch|richtig}}.", "In der ersten Phase steigt der Fluss, in der letzten sinkt er; die Induktionsfelder sind entgegengesetzt, die Ströme fließen also in entgegengesetzter Richtung → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
    ],
  });

  // ---------- 4) Düzgün alandaki tellere etki eden kuvvetlerin sıralaması (yanılgılı) ----------
  // F = B·I·L·sinθ (θ: tel ile alan çizgileri arasındaki açı).
  add({
    id: "fiz11-manyetizma-tel-kuvvet-siralama", level: 2,
    vars: {
      IK: { values: [2, 3, 4, 5, 6, 8, 10] }, IL: { values: [2, 3, 4, 5, 6, 8, 10] }, IM: { values: [2, 3, 4, 5, 6, 8, 10] },
      LK: { values: [10, 20, 30, 40, 50] }, LL: { values: [10, 20, 30, 40, 50] }, LM: { values: [10, 20, 30, 40, 50] },
      aK: { values: [0, 30, 37, 53, 90, 90] }, aL: { values: [0, 30, 37, 53, 90, 90] }, aM: { values: [0, 30, 37, 53, 90, 90] },
      sK: SN("aK"), sL: SN("aL"), sM: SN("aM"),
    },
    where: ["aK != aL or aK != aM", "(aK == 0) + (aL == 0) + (aM == 0) <= 1", "IK != IL or IK != IM"],
    items: { K: "IK * LK * sK", L: "IL * LL * sL", M: "IM * LM * sM" },
    // yanılgılar: açıyı hesaba katmamak (F = B·I·L), yalnız akıma bakmak
    lures: [{ K: "IK * LK", L: "IL * LL", M: "IM * LM" }, { K: "IK", L: "IL", M: "IM" }],
    symbol: "F",
    text: T(
      "Düzgün bir manyetik alanın içine K, L ve M düz telleri yerleştiriliyor. K telinin alan içindeki uzunluğu {LK} cm, akımı {IK} A ve alan çizgileriyle yaptığı açı {aK}°; L telinin uzunluğu {LL} cm, akımı {IL} A, açısı {aL}°; M telinin uzunluğu {LM} cm, akımı {IM} A, açısı {aM}°'dir. Tellere etki eden manyetik kuvvetlerin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
      "Straight wires K, L and M are placed in a uniform magnetic field. Wire K has {LK} cm inside the field, carries {IK} A and makes an angle of {aK}° with the field lines; wire L: {LL} cm, {IL} A, {aL}°; wire M: {LM} cm, {IM} A, {aM}°. How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the magnetic forces on the wires related? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8)",
      "Die geraden Drähte K, L und M liegen in einem homogenen Magnetfeld. Draht K: {LK} cm im Feld, {IK} A, Winkel zu den Feldlinien {aK}°; Draht L: {LL} cm, {IL} A, {aL}°; Draht M: {LM} cm, {IM} A, {aM}°. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der magnetischen Kräfte zueinander? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
    ),
    // Kurgular: sıralama (ana); farklı bölgelerde B; bükülmüş teller; farklı makaralar; paralel tel çiftleri. Hepsi F ∝ ilgili çarpım.
    scenarios: [
      {}, // 1: ana kalıp (akım, uzunluk, açı)
      { // 2: özdeş teller, üç bölgede farklı B ve açı
        vars: {
          I: { values: [2, 3, 4, 5, 6, 8] }, L: { values: [20, 30, 40, 50] },
          BK: { values: [0.1, 0.2, 0.3, 0.4, 0.5] }, BL: { values: [0.1, 0.2, 0.3, 0.4, 0.5] }, BM: { values: [0.1, 0.2, 0.3, 0.4, 0.5] },
          aK: { values: [0, 30, 37, 53, 90, 90] }, aL: { values: [0, 30, 37, 53, 90, 90] }, aM: { values: [0, 30, 37, 53, 90, 90] },
          sK: SN("aK"), sL: SN("aL"), sM: SN("aM"),
        },
        where: ["(aK == 0) + (aL == 0) + (aM == 0) <= 1", "BK * sK != BL * sL or BK * sK != BM * sM", "BK != BL or BK != BM"],
        items: { K: "BK * sK", L: "BL * sL", M: "BM * sM" },
        lures: [{ K: "BK", L: "BL", M: "BM" }, { K: "sK", L: "sL", M: "sM" }],
        symbol: "F",
        text: T(
          "Akımı {I} A ve alan içindeki uzunluğu {L} cm olan üç özdeş düz tel K, L ve M, üç farklı manyetik alan bölgesine yerleştiriliyor. K'deki alanın büyüklüğü {BK} T ve telle alan çizgileri arasındaki açı {aK}°; L'de {BL} T ve {aL}°; M'de {BM} T ve {aM}°'dir. Tellere etki eden manyetik kuvvetlerin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
          "Three identical straight wires K, L and M, each carrying {I} A with {L} cm in the field, are placed in three different magnetic-field regions. In K the field is {BK} T and the angle between the wire and the field lines is {aK}°; in L {BL} T and {aL}°; in M {BM} T and {aM}°. How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the magnetic forces on the wires related? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8)",
          "Drei gleiche gerade Drähte K, L und M mit je {I} A und {L} cm im Feld liegen in drei verschiedenen Magnetfeldbereichen. In K beträgt das Feld {BK} T und der Winkel zwischen Draht und Feldlinien {aK}°; in L {BL} T und {aL}°; in M {BM} T und {aM}°. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der magnetischen Kräfte zueinander? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)"),
        steps: {
          tr: ["Teller özdeş (I·L ortak); F = B·I·L·sinθ olduğundan karşılaştırma için B·sinθ yeterlidir.", "K: {BK} · {sK} = {=BK*sK:2}, L: {BL} · {sL} = {=BL*sL:2}, M: {BM} · {sM} = {=BM*sM:2} (T).", "Kuvvetler bu değerlere göre sıralanır. (Sık yanılgılar: açıyı hesaba katmamak; yalnız alanın büyüklüğüne bakmak.)"],
          en: ["The wires are identical (same I·L); since F = B·I·L·sinθ, comparing B·sinθ is enough.", "K: {BK} · {sK} = {=BK*sK:2}, L: {BL} · {sL} = {=BL*sL:2}, M: {BM} · {sM} = {=BM*sM:2} (T).", "The forces are ordered by these values. (Common misconceptions: ignoring the angle; looking only at the field strength.)"],
          de: ["Die Drähte sind gleich (gleiches I·L); wegen F = B·I·L·sinθ genügt der Vergleich von B·sinθ.", "K: {BK} · {sK} = {=BK*sK:2}, L: {BL} · {sL} = {=BL*sL:2}, M: {BM} · {sM} = {=BM*sM:2} (T).", "Die Kräfte sind nach diesen Werten geordnet. (Häufige Irrtümer: den Winkel nicht beachten; nur auf die Feldstärke schauen.)"],
        },
      },
      { // 3: dik kollu bükülmüş teller: etkin uzunluk = uç noktaları birleştiren doğru
        vars: {
          IK: { values: [2, 3, 4, 5, 6] }, IL: { values: [2, 3, 4, 5, 6] }, IM: { values: [2, 3, 4, 5, 6] },
          aK: { values: [3, 4, 6, 8, 12] }, aL: { values: [3, 4, 6, 8, 12] }, aM: { values: [3, 4, 6, 8, 12] },
          bK: { values: [3, 4, 5, 6, 8] }, bL: { values: [3, 4, 5, 6, 8] }, bM: { values: [3, 4, 5, 6, 8] },
        },
        where: ["IK * (aK * aK + bK * bK) != IL * (aL * aL + bL * bL) or IK * (aK * aK + bK * bK) != IM * (aM * aM + bM * bM)"],
        items: { K: "IK * sqrt(aK * aK + bK * bK)", L: "IL * sqrt(aL * aL + bL * bL)", M: "IM * sqrt(aM * aM + bM * bM)" },
        lures: [{ K: "IK * (aK + bK)", L: "IL * (aL + bL)", M: "IM * (aM + bM)" }, { K: "IK", L: "IL", M: "IM" }],
        symbol: "F",
        text: T(
          "Düzgün bir manyetik alana dik tutulan düzlemde, dik açıyla bükülmüş K, L ve M telleri bulunuyor. K telinin kolları {aK} cm ve {bK} cm, akımı {IK} A; L telinin kolları {aL} cm ve {bL} cm, akımı {IL} A; M telinin kolları {aM} cm ve {bM} cm, akımı {IM} A'dir. Tellere etki eden manyetik kuvvetlerin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir?",
          "Right-angle bent wires K, L and M lie in a plane perpendicular to a uniform magnetic field. The arms of K are {aK} cm and {bK} cm and its current is {IK} A; L: arms {aL} cm and {bL} cm, {IL} A; M: arms {aM} cm and {bM} cm, {IM} A. How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the magnetic forces on the wires related?",
          "Rechtwinklig gebogene Drähte K, L und M liegen in einer Ebene senkrecht zu einem homogenen Magnetfeld. Die Schenkel von K sind {aK} cm und {bK} cm lang, der Strom beträgt {IK} A; L: Schenkel {aL} cm und {bL} cm, {IL} A; M: Schenkel {aM} cm und {bM} cm, {IM} A. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der magnetischen Kräfte zueinander?"),
        steps: {
          tr: ["Bükülmüş telin kuvveti, uç noktalarını birleştiren düz telin kuvvetine eşittir: F = B·I·ℓ<sub>etkin</sub>, ℓ<sub>etkin</sub> = √(a² + b²).", "K: {IK} · √({aK}² + {bK}²) = {=IK*sqrt(aK*aK+bK*bK):2}, L: {IL} · √({aL}² + {bL}²) = {=IL*sqrt(aL*aL+bL*bL):2}, M: {IM} · √({aM}² + {bM}²) = {=IM*sqrt(aM*aM+bM*bM):2} (A·cm).", "Kuvvetler bu değerlere göre sıralanır. (Sık yanılgılar: kolları toplamak; yalnız akıma bakmak.)"],
          en: ["The force on a bent wire equals that on the straight wire joining its ends: F = B·I·ℓ<sub>eff</sub>, ℓ<sub>eff</sub> = √(a² + b²).", "K: {IK} · √({aK}² + {bK}²) = {=IK*sqrt(aK*aK+bK*bK):2}, L: {IL} · √({aL}² + {bL}²) = {=IL*sqrt(aL*aL+bL*bL):2}, M: {IM} · √({aM}² + {bM}²) = {=IM*sqrt(aM*aM+bM*bM):2} (A·cm).", "The forces are ordered by these values. (Common misconceptions: adding the arms; looking only at the current.)"],
          de: ["Die Kraft auf einen gebogenen Draht ist gleich der auf den geraden Draht zwischen seinen Enden: F = B·I·ℓ<sub>eff</sub>, ℓ<sub>eff</sub> = √(a² + b²).", "K: {IK} · √({aK}² + {bK}²) = {=IK*sqrt(aK*aK+bK*bK):2}, L: {IL} · √({aL}² + {bL}²) = {=IL*sqrt(aL*aL+bL*bL):2}, M: {IM} · √({aM}² + {bM}²) = {=IM*sqrt(aM*aM+bM*bM):2} (A·cm).", "Die Kräfte sind nach diesen Werten geordnet. (Häufige Irrtümer: die Schenkel addieren; nur auf den Strom schauen.)"],
        },
      },
      { // 4: aynı tel üç farklı makaranın içinde
        vars: {
          I2: { values: [2, 3, 4, 5, 6] }, Lw: { values: [2, 3, 4, 5, 6] },
          NK: { values: [200, 300, 400, 600, 800, 1000] }, NL: { values: [200, 300, 400, 600, 800, 1000] }, NM: { values: [200, 300, 400, 600, 800, 1000] },
          IK: { values: [1, 2, 3, 4, 5] }, IL: { values: [1, 2, 3, 4, 5] }, IM: { values: [1, 2, 3, 4, 5] },
          lK: { values: [20, 30, 40, 50, 60] }, lL: { values: [20, 30, 40, 50, 60] }, lM: { values: [20, 30, 40, 50, 60] },
        },
        where: ["NK * IK / lK != NL * IL / lL or NK * IK / lK != NM * IM / lM"],
        items: { K: "NK * IK / lK", L: "NL * IL / lL", M: "NM * IM / lM" },
        lures: [{ K: "NK", L: "NL", M: "NM" }, { K: "IK", L: "IL", M: "IM" }],
        symbol: "F",
        text: T(
          "Aynı düz tel ({Lw} cm'lik kısmı alanda, akımı {I2} A) sırayla eksenine dik olacak biçimde K, L ve M çekirdeksiz makaralarının içine yerleştiriliyor. K makarasının boyu {lK} cm, sarım sayısı {NK}, akımı {IK} A; L makarasının boyu {lL} cm, sarım sayısı {NL}, akımı {IL} A; M makarasının boyu {lM} cm, sarım sayısı {NM}, akımı {IM} A'dir. Tele etki eden manyetik kuvvetlerin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir?",
          "The same straight wire ({Lw} cm of it in the field, carrying {I2} A) is placed in turn, perpendicular to the axis, inside air-core solenoids K, L and M. Solenoid K is {lK} cm long with {NK} turns and carries {IK} A; L is {lL} cm long with {NL} turns and carries {IL} A; M is {lM} cm long with {NM} turns and carries {IM} A. How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the magnetic forces on the wire related?",
          "Derselbe gerade Draht ({Lw} cm davon im Feld, {I2} A) wird nacheinander senkrecht zur Achse in die Spulen ohne Kern K, L und M gebracht. Spule K ist {lK} cm lang, hat {NK} Windungen und führt {IK} A; L: {lL} cm, {NL} Windungen, {IL} A; M: {lM} cm, {NM} Windungen, {IM} A. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der magnetischen Kräfte auf den Draht zueinander?"),
        steps: {
          tr: ["Makaranın içinde B = μ<sub>0</sub>·N·I / ℓ; tel hep aynı (I<sub>2</sub>·L ortak) ve alana dik: F = B·I<sub>2</sub>·L. Karşılaştırmak için N·I / ℓ yeterlidir.", "K: {NK} · {IK} / {lK} = {=NK*IK/lK:2}, L: {NL} · {IL} / {lL} = {=NL*IL/lL:2}, M: {NM} · {IM} / {lM} = {=NM*IM/lM:2} (sarım·A/cm).", "Kuvvetler bu değerlere göre sıralanır. (Sık yanılgılar: yalnız sarım sayısına ya da yalnız akıma bakmak.)"],
          en: ["Inside a solenoid B = μ<sub>0</sub>·N·I / ℓ; the wire is always the same (common I<sub>2</sub>·L) and perpendicular to the field: F = B·I<sub>2</sub>·L. Comparing N·I / ℓ is enough.", "K: {NK} · {IK} / {lK} = {=NK*IK/lK:2}, L: {NL} · {IL} / {lL} = {=NL*IL/lL:2}, M: {NM} · {IM} / {lM} = {=NM*IM/lM:2} (turns·A/cm).", "The forces are ordered by these values. (Common misconceptions: looking only at the number of turns or only at the current.)"],
          de: ["In einer Spule gilt B = μ<sub>0</sub>·N·I / ℓ; der Draht ist immer derselbe (gemeinsames I<sub>2</sub>·L) und steht senkrecht zum Feld: F = B·I<sub>2</sub>·L. Der Vergleich von N·I / ℓ genügt.", "K: {NK} · {IK} / {lK} = {=NK*IK/lK:2}, L: {NL} · {IL} / {lL} = {=NL*IL/lL:2}, M: {NM} · {IM} / {lM} = {=NM*IM/lM:2} (Windungen·A/cm).", "Die Kräfte sind nach diesen Werten geordnet. (Häufige Irrtümer: nur auf die Windungszahl oder nur auf den Strom schauen.)"],
        },
      },
      { // 5: paralel tel çiftleri: birim boydaki karşılıklı kuvvet F/ℓ ∝ I·I' / d
        vars: {
          pK: { values: [2, 3, 4, 5, 6, 8] }, pL: { values: [2, 3, 4, 5, 6, 8] }, pM: { values: [2, 3, 4, 5, 6, 8] },
          qK: { values: [2, 3, 4, 5, 6, 8] }, qL: { values: [2, 3, 4, 5, 6, 8] }, qM: { values: [2, 3, 4, 5, 6, 8] },
          dK: { values: [2, 4, 5, 8, 10, 20] }, dL: { values: [2, 4, 5, 8, 10, 20] }, dM: { values: [2, 4, 5, 8, 10, 20] },
        },
        where: ["pK * qK / dK != pL * qL / dL or pK * qK / dK != pM * qM / dM"],
        items: { K: "pK * qK / dK", L: "pL * qL / dL", M: "pM * qM / dM" },
        lures: [{ K: "pK * qK", L: "pL * qL", M: "pM * qM" }, { K: "pK * qK * dK", L: "pL * qL * dL", M: "pM * qM * dM" }],
        symbol: "F",
        text: T(
          "Çok uzun, paralel iki telden oluşan üç düzenekte tellerden geçen akımlar ve teller arası uzaklıklar şöyledir: K'de {pK} A ve {qK} A, uzaklık {dK} cm; L'de {pL} A ve {qL} A, uzaklık {dL} cm; M'de {pM} A ve {qM} A, uzaklık {dM} cm. Her düzenekte tellerin birbirine uyguladığı karşılıklı kuvvetin, tellerin eşit uzunluktaki bölümlerinde büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir?",
          "Three set-ups each consist of two very long parallel wires, with currents and separations as follows: K, {pK} A and {qK} A, {dK} cm apart; L, {pL} A and {qL} A, {dL} cm apart; M, {pM} A and {qM} A, {dM} cm apart. How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the mutual forces between the wires, on equal lengths of wire, related?",
          "Drei Anordnungen bestehen jeweils aus zwei sehr langen parallelen Drähten mit folgenden Strömen und Abständen: K, {pK} A und {qK} A, {dK} cm Abstand; L, {pL} A und {qL} A, {dL} cm; M, {pM} A und {qM} A, {dM} cm. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der gegenseitigen Kräfte zwischen den Drähten, auf gleich lange Drahtstücke bezogen, zueinander?"),
        steps: {
          tr: ["Paralel iki telin birim uzunluğundaki karşılıklı kuvveti F / ℓ = 2·10<sup>−7</sup> · I<sub>1</sub>·I<sub>2</sub> / d; karşılaştırmak için I<sub>1</sub>·I<sub>2</sub> / d yeterlidir.", "K: {pK} · {qK} / {dK} = {=pK*qK/dK:2}, L: {pL} · {qL} / {dL} = {=pL*qL/dL:2}, M: {pM} · {qM} / {dM} = {=pM*qM/dM:2} (A²/cm).", "Kuvvetler bu değerlere göre sıralanır. (Sık yanılgılar: uzaklığı hesaba katmamak; kuvvetin uzaklıkla arttığını sanmak.)"],
          en: ["The mutual force per unit length of two parallel wires is F / ℓ = 2·10<sup>−7</sup> · I<sub>1</sub>·I<sub>2</sub> / d; comparing I<sub>1</sub>·I<sub>2</sub> / d is enough.", "K: {pK} · {qK} / {dK} = {=pK*qK/dK:2}, L: {pL} · {qL} / {dL} = {=pL*qL/dL:2}, M: {pM} · {qM} / {dM} = {=pM*qM/dM:2} (A²/cm).", "The forces are ordered by these values. (Common misconceptions: ignoring the separation; thinking the force grows with distance.)"],
          de: ["Die gegenseitige Kraft pro Länge zweier paralleler Drähte ist F / ℓ = 2·10<sup>−7</sup> · I<sub>1</sub>·I<sub>2</sub> / d; der Vergleich von I<sub>1</sub>·I<sub>2</sub> / d genügt.", "K: {pK} · {qK} / {dK} = {=pK*qK/dK:2}, L: {pL} · {qL} / {dL} = {=pL*qL/dL:2}, M: {pM} · {qM} / {dM} = {=pM*qM/dM:2} (A²/cm).", "Die Kräfte sind nach diesen Werten geordnet. (Häufige Irrtümer: den Abstand nicht beachten; glauben, die Kraft wachse mit dem Abstand.)"],
        },
      },
    ],
  });

  // ---------- 5) Yazılı: enerji iletim hattı, yükseltici transformatör ve kayıp güç (MEB yazılı biçimi) ----------
  QB.add({
    id: "yazili-manyetizma-iletim-hatti-transformator",
    subject: "fizik", topic: "manyetizma", grade: 11, level: 3,
    outcome: "FİZ.11.2.13",
    vars: {
      P: { values: [20, 50, 100, 200, 400, 500] },     // kW
      V1: { values: [400, 500, 1000, 2000] },          // V
      n: { values: [10, 20, 25, 50] },                 // Ns/Np
      R: { values: [1, 2, 4, 5, 8, 10] },              // Ω
      V2: "n * V1",
      I: "P * 1000 / V2",
      Pk: "I * I * R",
      I0: "P * 1000 / V1",
      Pk0: "I0 * I0 * R",
      q: { values: [0, 1] },
    },
    where: ["Pk0 <= 0.5 * P * 1000", "Pk >= 1", exact("I", 2), exact("Pk", 1)],
    text: T(
      "Bir santral {P} kW gücü {V1} V gerilimle üretiyor. Bu güç, toplam direnci {R} Ω olan bir iletim hattıyla uzaktaki bir köye aktarılacaktır. Santralin çıkışına, primer sarım sayısının sekonder sarım sayısına oranı 1 : {n} olan ideal bir yükseltici transformatör bağlanıyor. Buna göre aşağıdaki soruları cevaplayınız.",
      "A power station produces {P} kW at a voltage of {V1} V. The power is to be sent to a distant village through a transmission line of total resistance {R} Ω. An ideal step-up transformer with a primary-to-secondary turns ratio of 1 : {n} is connected to the output of the station. Answer the following questions.",
      "Ein Kraftwerk erzeugt {P} kW bei einer Spannung von {V1} V. Die Leistung soll über eine Fernleitung mit dem Gesamtwiderstand {R} Ω in ein entferntes Dorf übertragen werden. Am Ausgang des Kraftwerks ist ein idealer Aufwärtstransformator mit dem Windungsverhältnis Primär : Sekundär = 1 : {n} angeschlossen. Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 2, unit: "V", answer: "V2", decimals: 0,
        text: T("Transformatörün çıkış (sekonder) gerilimi kaç V'tur?", "What is the output (secondary) voltage of the transformer, in V?", "Wie groß ist die Ausgangsspannung (Sekundärspannung) in V?"),
        solution: T("V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> → V<sub>s</sub> = {n} · {V1} = {V2} V", "V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> → V<sub>s</sub> = {n} · {V1} = {V2} V", "U<sub>s</sub> / U<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> → U<sub>s</sub> = {n} · {V1} = {V2} V"),
      },
      {
        kind: "number", points: 2, unit: "A", answer: "I", decimals: 2,
        text: T("İletim hattından geçen akım kaç A'dir?", "What is the current in the transmission line, in A?", "Wie groß ist der Strom in der Fernleitung in A?"),
        partial: [{ points: 1, text: T("İdeal transformatörde gücün korunduğunu yazar: P = V·I.", "States that the power is conserved in an ideal transformer: P = V·I.", "Gibt an, dass die Leistung im idealen Transformator erhalten bleibt: P = U·I.") }],
        solution: T("P = V<sub>s</sub>·I → I = {=P*1000} / {V2} = {I} A", "P = V<sub>s</sub>·I → I = {=P*1000} / {V2} = {I} A", "P = U<sub>s</sub>·I → I = {=P*1000} / {V2} = {I} A"),
      },
      {
        kind: "number", points: 2, unit: "W", answer: "Pk", decimals: 1,
        text: T("Hatta ısıya dönüşen (kaybolan) güç kaç W'tır?", "How much power is lost as heat in the line, in W?", "Wie viel Leistung in W geht in der Leitung als Wärme verloren?"),
        partial: [{ points: 1, text: T("Kayıp gücü P = I²·R ile yazar.", "Writes the loss as P = I²·R.", "Schreibt die Verlustleistung als P = I²·R.") }],
        solution: T("P<sub>kayıp</sub> = I²·R = {I}² · {R} = {Pk} W", "P<sub>loss</sub> = I²·R = {I}² · {R} = {Pk} W", "P<sub>Verlust</sub> = I²·R = {I}² · {R} = {Pk} W"),
      },
      {
        kind: "number", points: 2, unit: "W", answer: "Pk0", decimals: 0,
        text: T("Transformatör kullanılmadan güç {V1} V ile gönderilseydi hatta kaybolan güç kaç W olurdu?", "If the power were sent at {V1} V without the transformer, how much power would be lost in the line, in W?", "Wie viel Leistung in W ginge in der Leitung verloren, wenn ohne Transformator mit {V1} V übertragen würde?"),
        solution: T("I<sub>0</sub> = {=P*1000} / {V1} = {I0} A → P<sub>kayıp</sub> = {I0}² · {R} = {Pk0} W (gerilim {n} kat küçük → akım {n} kat büyük → kayıp {=n*n} kat büyük)", "I<sub>0</sub> = {=P*1000} / {V1} = {I0} A → P<sub>loss</sub> = {I0}² · {R} = {Pk0} W (voltage {n} times smaller → current {n} times larger → loss {=n*n} times larger)", "I<sub>0</sub> = {=P*1000} / {V1} = {I0} A → P<sub>Verlust</sub> = {I0}² · {R} = {Pk0} W (Spannung {n}-mal kleiner → Strom {n}-mal größer → Verlust {=n*n}-mal größer)"),
      },
      {
        kind: "select", points: 1,
        text: T(
          "{if:q|Hattın direnci daha büyük olsaydı (aynı transformatör)|Sekonder sarım sayısı daha fazla olan bir transformatör kullanılsaydı}, hatta kaybolan güç nasıl değişirdi?",
          "How would the power lost in the line change {if:q|if the line had a larger resistance (same transformer)|if a transformer with more secondary turns were used}?",
          "Wie würde sich die Verlustleistung in der Leitung ändern, {if:q|wenn die Leitung einen größeren Widerstand hätte (gleicher Transformator)|wenn ein Transformator mit mehr Sekundärwindungen verwendet würde}?",
        ),
        change: { before: "Pk", after: "if(q, I * I * (R + 1), (P * 1000 / ((n + 5) * V1)) ^ 2 * R)" },
        solution: T(
          "P<sub>kayıp</sub> = I²·R: {if:q|R büyürse kayıp artar.|sekonder gerilim büyür, akım küçülür; kayıp azalır.}",
          "P<sub>loss</sub> = I²·R: {if:q|a larger R gives a larger loss.|the secondary voltage rises and the current falls, so the loss decreases.}",
          "P<sub>Verlust</sub> = I²·R: {if:q|größeres R ergibt größeren Verlust.|die Sekundärspannung steigt, der Strom sinkt; der Verlust nimmt ab.}",
        ),
      },
      {
        kind: "text",
        text: T(
          "Elektrik enerjisinin uzak mesafelere neden yüksek gerilimle iletildiğini, bulduğunuz sonuçları kullanarak açıklayınız. Köyde bu yüksek gerilim doğrudan kullanılabilir mi?",
          "Using your results, explain why electrical energy is transmitted over long distances at high voltage. Can this high voltage be used directly in the village?",
          "Erkläre mit deinen Ergebnissen, warum elektrische Energie über weite Strecken mit Hochspannung übertragen wird. Kann diese Hochspannung im Dorf direkt genutzt werden?",
        ),
        model: T(
          "Aynı güç P = V·I ile aktarıldığı için gerilim {n} katına çıkınca akım {n} kat küçülür. Hattaki kayıp I²·R olduğundan kayıp {=n*n} kat azalır: {Pk0} W yerine {Pk} W. Bu yüzden hat gerilimi yükseltilir. Köyde bu gerilim tehlikelidir ve cihazlara uygun değildir; bir alçaltıcı transformatörle kullanım gerilimine düşürülür.",
          "The same power P = V·I is transmitted, so raising the voltage {n} times makes the current {n} times smaller. The loss in the line is I²·R, so it drops {=n*n}-fold: {Pk} W instead of {Pk0} W. That is why the line voltage is stepped up. In the village this voltage is dangerous and unsuitable for appliances; a step-down transformer lowers it to the supply voltage.",
          "Es wird dieselbe Leistung P = U·I übertragen; erhöht man die Spannung {n}-fach, wird der Strom {n}-mal kleiner. Der Verlust in der Leitung ist I²·R und sinkt daher auf ein {=n*n}-tel: {Pk} W statt {Pk0} W. Deshalb wird hochgespannt. Im Dorf ist diese Spannung gefährlich und für Geräte ungeeignet; ein Abwärtstransformator senkt sie auf die Netzspannung.",
        ),
        rubric: [
          { points: 1, text: T("Aynı güçte gerilim artınca akımın azaldığını belirtir.", "States that at the same power a higher voltage means a smaller current.", "Gibt an, dass bei gleicher Leistung höhere Spannung kleineren Strom bedeutet.") },
          { points: 2, text: T("Kaybın I²·R ile akımın karesine bağlı olduğunu ve {=n*n} kat azaldığını sonuçlarla gösterir.", "Shows with the results that the loss I²·R depends on the square of the current and falls {=n*n}-fold.", "Zeigt mit den Ergebnissen, dass der Verlust I²·R vom Quadrat des Stroms abhängt und auf ein {=n*n}-tel sinkt.") },
          { points: 1, text: T("Köyde alçaltıcı transformatör gerektiğini belirtir.", "States that a step-down transformer is needed in the village.", "Gibt an, dass im Dorf ein Abwärtstransformator nötig ist.") },
        ],
      },
    ],
    // Kurgular: iletim hattı (ana); ters tasarım (kayıp sınırı), köy transformatörü ve verim, gerilim düşümü ve hat verimi, hat direnci ve kesit.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: ters tasarım: kayıp oranı sınırı verilir, gerekli gerilim ve dönüştürme oranı bulunur
        vars: { Im: { values: [10, 20, 25, 40] }, R: { values: [1, 2, 4, 5, 8, 10] }, yz: { values: [1, 2, 4, 5] }, V1: { values: [500, 1000, 2000] }, P: "Im * Im * R / (10 * yz)", V2: "P * 1000 / Im", n: "V2 / V1", Pk: "Im * Im * R" },
        where: [exact("P", 1), exact("V2", 0), exact("n", 1), "n >= 2", "P <= 1000", "P >= 20"],
        text: T(
          "Bir santral {P} kW gücü {V1} V gerilimle üretiyor. Bu güç, toplam direnci {R} Ω olan bir iletim hattıyla aktarılacak ve hatta ısıya dönüşen güç, aktarılan gücün yüzde {yz} değerini aşmayacaktır. Santralin çıkışına ideal bir yükseltici transformatör bağlanacaktır. Buna göre aşağıdaki soruları cevaplayınız.",
          "A power station produces {P} kW at {V1} V. The power is to be sent through a transmission line of total resistance {R} Ω, and the power turned into heat in the line must not exceed {yz} % of the transmitted power. An ideal step-up transformer will be connected to the output of the station. Answer the following questions.",
          "Ein Kraftwerk erzeugt {P} kW bei {V1} V. Die Leistung soll über eine Fernleitung mit dem Gesamtwiderstand {R} Ω übertragen werden; die in der Leitung in Wärme umgesetzte Leistung darf {yz} % der übertragenen Leistung nicht übersteigen. Am Ausgang des Kraftwerks wird ein idealer Aufwärtstransformator angeschlossen. Beantworte die folgenden Fragen."),
        parts: [
          { kind: "number", points: 2, unit: "A", answer: "Im", decimals: 1,
            text: T("Hattan geçebilecek en büyük akım kaç A'dir?", "What is the largest current the line may carry, in A?", "Wie groß darf der Strom in der Leitung höchstens sein, in A?"),
            partial: [{ points: 1, text: T("Kayıp gücü I²·R ile yazıp sınır değere eşitler.", "Writes the loss as I²·R and sets it equal to the limit.", "Schreibt den Verlust als I²·R und setzt ihn dem Grenzwert gleich.") }],
            solution: T("P<sub>kayıp</sub> = I²·R ≤ {yz}/100 · {=P*1000} W → I² ≤ {=yz/100*P*1000} / {R} → I<sub>en çok</sub> = {Im:1} A", "P<sub>loss</sub> = I²·R ≤ {yz}/100 · {=P*1000} W → I² ≤ {=yz/100*P*1000} / {R} → I<sub>max</sub> = {Im:1} A", "P<sub>Verlust</sub> = I²·R ≤ {yz}/100 · {=P*1000} W → I² ≤ {=yz/100*P*1000} / {R} → I<sub>max</sub> = {Im:1} A") },
          { kind: "number", points: 2, unit: "V", answer: "V2", decimals: 0,
            text: T("Bu koşulu sağlayan en küçük hat gerilimi (transformatörün çıkış gerilimi) kaç V'tur?", "What is the smallest line voltage (output voltage of the transformer) that meets this condition, in V?", "Wie groß ist die kleinste Leitungsspannung (Ausgangsspannung des Transformators), die diese Bedingung erfüllt, in V?"),
            partial: [{ points: 1, text: T("İdeal transformatörde gücün korunduğunu (P = V·I) yazar.", "Writes that power is conserved in an ideal transformer (P = V·I).", "Schreibt, dass die Leistung im idealen Transformator erhalten bleibt (P = U·I).") }],
            solution: T("İdeal transformatörde P = V·I korunur: V<sub>s</sub> = P / I = {=P*1000} / {Im:1} = {V2} V", "In an ideal transformer P = V·I is conserved: V<sub>s</sub> = P / I = {=P*1000} / {Im:1} = {V2} V", "Im idealen Transformator bleibt P = U·I erhalten: U<sub>s</sub> = P / I = {=P*1000} / {Im:1} = {V2} V") },
          { kind: "number", points: 2, unit: "", answer: "n", decimals: 1,
            text: T("Transformatörün sekonder sarım sayısının primer sarım sayısına oranı (N<sub>s</sub> / N<sub>p</sub>) en az kaç olmalıdır?", "What must the ratio of secondary to primary turns (N<sub>s</sub> / N<sub>p</sub>) be at least?", "Wie groß muss das Verhältnis Sekundär- zu Primärwindungen (N<sub>s</sub> / N<sub>p</sub>) mindestens sein?"),
            solution: T("N<sub>s</sub> / N<sub>p</sub> = V<sub>s</sub> / V<sub>p</sub> = {V2} / {V1} = {n:1}", "N<sub>s</sub> / N<sub>p</sub> = V<sub>s</sub> / V<sub>p</sub> = {V2} / {V1} = {n:1}", "N<sub>s</sub> / N<sub>p</sub> = V<sub>s</sub> / V<sub>p</sub> = {V2} / {V1} = {n:1}") },
          { kind: "number", points: 1, unit: "W", answer: "Pk", decimals: 0,
            text: T("Bu durumda hatta ısıya dönüşen güç kaç W olur?", "How much power is then lost as heat in the line, in W?", "Wie viel Leistung in W geht dann in der Leitung als Wärme verloren?"),
            solution: T("P<sub>kayıp</sub> = I²·R = {Im:1}² · {R} = {Pk} W (aktarılan gücün yüzde {yz} kadarı)", "P<sub>kayıp</sub> = I²·R = {Im:1}² · {R} = {Pk} W (aktarılan gücün yüzde {yz} kadarı)", "P<sub>kayıp</sub> = I²·R = {Im:1}² · {R} = {Pk} W (aktarılan gücün yüzde {yz} kadarı)") },
          { kind: "text",
            text: T("Hattaki kayıp oranını daha da düşürmek için gerilimi sınırsızca artırmak neden uygun olmaz? Açıklayınız.", "Why would it not be sensible to raise the voltage without limit to reduce the loss even further? Explain.", "Warum ist es nicht sinnvoll, die Spannung unbegrenzt zu erhöhen, um den Verlust noch weiter zu senken? Erkläre."),
            model: T("Kayıp I²·R olduğundan gerilim arttıkça kayıp azalır, ancak çok yüksek gerilim yalıtımı, hat direklerini ve transformatörleri çok pahalı ve tehlikeli yapar; havada kıvılcım ve korona kayıpları da artar. Bu yüzden gerilim, kayıp ile maliyet ve güvenlik arasında bir denge olacak biçimde seçilir.", "The loss I²·R falls as the voltage rises, but very high voltage makes insulation, pylons and transformers very expensive and dangerous, and spark and corona losses in the air grow. The voltage is therefore chosen as a compromise between loss, cost and safety.", "Der Verlust I²·R sinkt mit steigender Spannung, doch sehr hohe Spannung macht Isolierung, Masten und Transformatoren sehr teuer und gefährlich, und Funken- und Koronaverluste in der Luft nehmen zu. Die Spannung wird daher als Kompromiss zwischen Verlust, Kosten und Sicherheit gewählt."),
            rubric: [
              { points: 1, text: T("Gerilim arttıkça kaybın azaldığını belirtir.", "States that the loss falls as the voltage rises.", "Gibt an, dass der Verlust mit steigender Spannung sinkt.") },
              { points: 1, text: T("Yalıtım, maliyet ya da güvenlik sınırını gerekçe gösterir.", "Gives insulation, cost or safety as the limiting reason.", "Nennt Isolierung, Kosten oder Sicherheit als begrenzenden Grund.") },
            ] },
        ],
      },
      { // 3: köy trafosu (alçaltıcı) ve verim
        vars: { Vp: { values: [2000, 4000, 5000, 10000] }, Vs: { values: [100, 200, 250, 400] }, Pout: { values: [5, 10, 20, 50] }, eta: { values: [0.8, 0.9, 0.95, 0.96] }, I2: "Pout * 1000 / Vs", Pin: "Pout * 1000 / eta", I1: "Pin / Vp", Pl: "Pin - Pout * 1000" },
        where: [exact("Pin", 0), exact("I1", 2), exact("Pl", 0), exact("Vp / Vs", 1), "I1 >= 0.5"],
        text: T(
          "Bir köyün şebeke hattındaki {Vp} V'luk gerilim, çekirdeği demir olan bir alçaltıcı transformatörle {Vs} V'a düşürülüyor. Transformatörün sekonderine toplam {Pout} kW'lık bir yük bağlıdır. Transformatörün verimi %{=eta*100} olarak ölçülmüştür (kayıplar yalnız çekirdek ve sargılarda ısıya dönüşür). Buna göre aşağıdaki soruları cevaplayınız.",
          "In a village the {Vp} V of the distribution line is reduced to {Vs} V by a step-down transformer with an iron core. A total load of {Pout} kW is connected to the secondary. The efficiency of the transformer is {=eta*100} % (the losses are turned into heat only in the core and windings). Answer the following questions.",
          "In einem Dorf wird die Spannung von {Vp} V der Verteilerleitung durch einen Abwärtstransformator mit Eisenkern auf {Vs} V verringert. An der Sekundärseite hängt eine Last von insgesamt {Pout} kW. Der Wirkungsgrad des Transformators beträgt {=eta*100} % (die Verluste werden nur in Kern und Wicklungen in Wärme umgesetzt). Beantworte die folgenden Fragen."),
        parts: [
          { kind: "number", points: 1, unit: "A", answer: "I2", decimals: 1,
            text: T("Sekonder devresinden geçen akım kaç A'dir?", "What is the current in the secondary circuit, in A?", "Wie groß ist der Strom im Sekundärkreis in A?"),
            solution: T("P<sub>çıkış</sub> = V<sub>s</sub>·I<sub>s</sub> → I<sub>s</sub> = {=Pout*1000} / {Vs} = {I2:1} A", "P<sub>çıkış</sub> = V<sub>s</sub>·I<sub>s</sub> → I<sub>s</sub> = {=Pout*1000} / {Vs} = {I2:1} A", "P<sub>çıkış</sub> = V<sub>s</sub>·I<sub>s</sub> → I<sub>s</sub> = {=Pout*1000} / {Vs} = {I2:1} A") },
          { kind: "number", points: 2, unit: "W", answer: "Pin", decimals: 0,
            text: T("Transformatörün primerden çektiği güç kaç W'tır?", "What power does the transformer draw at its primary, in W?", "Welche Leistung nimmt der Transformator primärseitig auf, in W?"),
            partial: [{ points: 1, text: T("Verimi çıkış gücünün giriş gücüne oranı olarak yazar.", "Writes the efficiency as output power over input power.", "Schreibt den Wirkungsgrad als Verhältnis von Ausgangs- zu Eingangsleistung.") }],
            solution: T("Verim = P<sub>çıkış</sub> / P<sub>giriş</sub> → P<sub>giriş</sub> = {=Pout*1000} / {eta} = {Pin} W", "Efficiency = P<sub>out</sub> / P<sub>in</sub> → P<sub>in</sub> = {=Pout*1000} / {eta} = {Pin} W", "Wirkungsgrad = P<sub>aus</sub> / P<sub>ein</sub> → P<sub>ein</sub> = {=Pout*1000} / {eta} = {Pin} W") },
          { kind: "number", points: 2, unit: "A", answer: "I1", decimals: 2,
            text: T("Primer sargısından geçen akım kaç A'dir?", "What is the current in the primary winding, in A?", "Wie groß ist der Strom in der Primärwicklung in A?"),
            partial: [{ points: 1, text: T("Primer gücü giriş gücünden (P = V·I) bulur.", "Finds the primary current from the input power (P = V·I).", "Bestimmt den Primärstrom aus der Eingangsleistung (P = U·I).") }],
            solution: T("P<sub>giriş</sub> = V<sub>p</sub>·I<sub>p</sub> → I<sub>p</sub> = {Pin} / {Vp} = {I1:2} A (ideal olsaydı {=Pout*1000/Vp:2} A olurdu)", "P<sub>in</sub> = V<sub>p</sub>·I<sub>p</sub> → I<sub>p</sub> = {Pin} / {Vp} = {I1:2} A (an ideal transformer would draw {=Pout*1000/Vp:2} A)", "P<sub>ein</sub> = U<sub>p</sub>·I<sub>p</sub> → I<sub>p</sub> = {Pin} / {Vp} = {I1:2} A (ein idealer Transformator würde {=Pout*1000/Vp:2} A aufnehmen)") },
          { kind: "number", points: 1, unit: "W", answer: "Pl", decimals: 0,
            text: T("Transformatörde ısıya dönüşen güç kaç W'tır?", "How much power is turned into heat in the transformer, in W?", "Wie viel Leistung wird im Transformator in Wärme umgesetzt, in W?"),
            solution: T("P<sub>kayıp</sub> = P<sub>giriş</sub> − P<sub>çıkış</sub> = {Pin} − {=Pout*1000} = {Pl} W", "P<sub>kayıp</sub> = P<sub>giriş</sub> − P<sub>çıkış</sub> = {Pin} − {=Pout*1000} = {Pl} W", "P<sub>kayıp</sub> = P<sub>giriş</sub> − P<sub>çıkış</sub> = {Pin} − {=Pout*1000} = {Pl} W") },
          { kind: "text",
            text: T("Gerçek transformatörlerin demir çekirdeği neden tek parça yerine birbirinden yalıtılmış ince levhalardan yapılır? Açıklayınız.", "Why is the iron core of real transformers made of thin insulated sheets instead of one solid piece? Explain.", "Warum besteht der Eisenkern echter Transformatoren aus dünnen, voneinander isolierten Blechen statt aus einem Stück? Erkläre."),
            model: T("Çekirdekteki değişen manyetik akı, çekirdeğin kendisinde de indüksiyon (girdap) akımları oluşturur ve bu akımlar çekirdeği ısıtır; kayıp güç böyle artar. Çekirdek yalıtılmış ince levhalardan yapılınca girdap akımlarının dolanabileceği yollar kısalır, akım ve ısı azalır, verim yükselir.", "The changing flux also induces eddy currents in the core itself, which heat the core and add to the loss. With a core of thin insulated sheets the paths open to eddy currents are short, so the currents and the heating are smaller and the efficiency is higher.", "Der sich ändernde Fluss induziert auch im Kern selbst Wirbelströme, die den Kern erwärmen und den Verlust erhöhen. Bei einem Kern aus dünnen isolierten Blechen sind die Bahnen für Wirbelströme kurz, sodass Ströme und Erwärmung kleiner sind und der Wirkungsgrad höher ist."),
            rubric: [
              { points: 1, text: T("Çekirdekte girdap (Foucault) akımlarının oluştuğunu belirtir.", "States that eddy currents form in the core.", "Gibt an, dass im Kern Wirbelströme entstehen.") },
              { points: 1, text: T("Yalıtılmış levhaların girdap akımlarını ve ısı kaybını azalttığını söyler.", "Says that insulated sheets reduce the eddy currents and the heat loss.", "Sagt, dass isolierte Bleche die Wirbelströme und den Wärmeverlust verringern.") },
            ] },
        ],
      },
      { // 4: gerilim düşümü ve hat verimi
        vars: { P: { values: [20, 50, 100, 200, 400, 500] }, V1: { values: [400, 500, 1000, 2000] }, n: { values: [10, 20, 25, 50] }, R: { values: [1, 2, 4, 5, 8, 10] }, V2: "n * V1", I: "P * 1000 / V2", Pk: "I * I * R", dV: "I * R", Ve: "V2 - dV", eff: "100 * (1 - Pk / (P * 1000))" },
        where: [exact("I", 2), exact("Pk", 1), exact("dV", 1), exact("eff", 1), "Pk >= 1", "Pk <= 0.2 * P * 1000"],
        text: T(
          "Bir santral {P} kW gücü {V1} V gerilimle üretiyor. Santralin çıkışına, sarım sayıları oranı N<sub>s</sub> / N<sub>p</sub> = {n} olan ideal bir yükseltici transformatör bağlanıyor ve güç, toplam direnci {R} Ω olan bir iletim hattıyla şehre aktarılıyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "A power station produces {P} kW at {V1} V. An ideal step-up transformer with a turns ratio N<sub>s</sub> / N<sub>p</sub> = {n} is connected to its output, and the power is sent to a city through a transmission line of total resistance {R} Ω. Answer the following questions.",
          "Ein Kraftwerk erzeugt {P} kW bei {V1} V. An seinem Ausgang ist ein idealer Aufwärtstransformator mit dem Windungsverhältnis N<sub>s</sub> / N<sub>p</sub> = {n} angeschlossen, und die Leistung wird über eine Fernleitung mit dem Gesamtwiderstand {R} Ω in eine Stadt übertragen. Beantworte die folgenden Fragen."),
        parts: [
          { kind: "number", points: 1, unit: "A", answer: "I", decimals: 2,
            text: T("Hattan geçen akım kaç A'dir?", "What is the current in the line, in A?", "Wie groß ist der Strom in der Leitung in A?"),
            solution: T("V<sub>s</sub> = {n} · {V1} = {V2} V; I = P / V<sub>s</sub> = {=P*1000} / {V2} = {I:2} A", "V<sub>s</sub> = {n} · {V1} = {V2} V; I = P / V<sub>s</sub> = {=P*1000} / {V2} = {I:2} A", "V<sub>s</sub> = {n} · {V1} = {V2} V; I = P / V<sub>s</sub> = {=P*1000} / {V2} = {I:2} A") },
          { kind: "number", points: 2, unit: "V", answer: "dV", decimals: 1,
            text: T("Hat boyunca gerilim düşümü kaç V'tur?", "What is the voltage drop along the line, in V?", "Wie groß ist der Spannungsabfall entlang der Leitung in V?"),
            partial: [{ points: 1, text: T("Gerilim düşümünü ΔV = I·R ile yazar.", "Writes the voltage drop as ΔV = I·R.", "Schreibt den Spannungsabfall als ΔU = I·R.") }],
            solution: T("ΔV = I·R = {I:2} · {R} = {dV:1} V", "ΔV = I·R = {I:2} · {R} = {dV:1} V", "ΔU = I·R = {I:2} · {R} = {dV:1} V") },
          { kind: "number", points: 2, unit: "V", answer: "Ve", decimals: 1,
            text: T("Hattın şehre varan ucunda gerilim kaç V'tur?", "What is the voltage at the city end of the line, in V?", "Wie groß ist die Spannung am Stadtende der Leitung in V?"),
            solution: T("V<sub>şehir</sub> = V<sub>s</sub> − ΔV = {V2} − {dV:1} = {Ve:1} V", "V<sub>şehir</sub> = V<sub>s</sub> − ΔV = {V2} − {dV:1} = {Ve:1} V", "V<sub>şehir</sub> = V<sub>s</sub> − ΔV = {V2} − {dV:1} = {Ve:1} V") },
          { kind: "number", points: 1, unit: "%", answer: "eff", decimals: 1,
            text: T("Aktarım verimi (şehre varan gücün santralin gücüne oranı) yüzde kaçtır?", "What is the transmission efficiency (power arriving at the city as a percentage of the station's power)?", "Wie groß ist der Übertragungswirkungsgrad (in der Stadt ankommende Leistung in Prozent der Leistung des Kraftwerks)?"),
            solution: T("Kayıp = I²·R = {I:2}² · {R} = {Pk:1} W; verim = (P − kayıp) / P = (1 − {Pk:1} / {=P*1000}) · 100 = % {eff:1}", "Loss = I²·R = {I:2}² · {R} = {Pk:1} W; efficiency = (P − loss) / P = (1 − {Pk:1} / {=P*1000}) · 100 = {eff:1} %", "Verlust = I²·R = {I:2}² · {R} = {Pk:1} W; Wirkungsgrad = (P − Verlust) / P = (1 − {Pk:1} / {=P*1000}) · 100 = {eff:1} %") },
          { kind: "text",
            text: T("Şehirdeki kullanıcıların cihazlarına bu gerilimi doğrudan bağlamak yerine neden bir alçaltıcı transformatör kullanılır? Açıklayınız.", "Why is a step-down transformer used instead of connecting the users' appliances directly to this voltage? Explain.", "Warum wird ein Abwärtstransformator verwendet, statt die Geräte der Nutzer direkt an diese Spannung anzuschließen? Erkläre."),
            model: T("Hattaki yüksek gerilim ({Ve:1} V civarı) can ve mal güvenliği açısından tehlikelidir ve cihazlar bu gerilim için tasarlanmamıştır. Bu yüzden şehirde, ideal bir alçaltıcı transformatörle gerilim kullanım değerine düşürülür; güç korunduğundan akım aynı oranda artar.", "The high line voltage (about {Ve:1} V) is dangerous to people and property and appliances are not designed for it. In the city an ideal step-down transformer therefore lowers the voltage to the usage value; as power is conserved the current rises by the same factor.", "Die hohe Leitungsspannung (etwa {Ve:1} V) ist für Menschen und Sachwerte gefährlich, und Geräte sind dafür nicht ausgelegt. In der Stadt senkt daher ein idealer Abwärtstransformator die Spannung auf den Gebrauchswert; da die Leistung erhalten bleibt, steigt der Strom um denselben Faktor."),
            rubric: [
              { points: 1, text: T("Yüksek gerilimin güvenlik ve cihaz uyumu açısından uygun olmadığını belirtir.", "States that high voltage is unsuitable for safety and for the appliances.", "Gibt an, dass die Hochspannung wegen Sicherheit und Geräten ungeeignet ist.") },
              { points: 1, text: T("Alçaltıcı transformatörde güç korunurken akımın arttığını söyler.", "Says that in the step-down transformer power is conserved while the current rises.", "Sagt, dass im Abwärtstransformator die Leistung erhalten bleibt und der Strom steigt.") },
            ] },
        ],
      },
      { // 5: hat direnci tel boyundan ve kesitinden bulunur; kesit iki katına çıkarılırsa kayıp
        vars: { P: { values: [50, 100, 200, 400] }, V1: { values: [500, 1000, 2000] }, n: { values: [10, 20, 25, 50] }, l: { values: [20, 25, 50, 100] }, A: { values: [50, 100, 200] }, R: "20 * l / A", V2: "n * V1", I: "P * 1000 / V2", Pk: "I * I * R", Pk2: "I * I * R / 2" },
        where: [exact("R", 1), exact("I", 2), exact("Pk", 1), exact("Pk2", 2), "Pk >= 1", "Pk <= 0.3 * P * 1000"],
        text: T(
          "Bir santral {P} kW gücü {V1} V gerilimle üretiyor ve çıkışındaki ideal yükseltici transformatörün sarım sayıları oranı N<sub>s</sub> / N<sub>p</sub> = {n} olarak verilmiştir. Güç, toplam uzunluğu {l} km ve kesit alanı {A} mm² olan bakır iletim hattıyla aktarılıyor (bakırın özdirenci ρ = 20 nΩ·m alınız). Buna göre aşağıdaki soruları cevaplayınız.",
          "A power station produces {P} kW at {V1} V and the ideal step-up transformer at its output has a turns ratio N<sub>s</sub> / N<sub>p</sub> = {n}. The power is sent through a copper transmission line of total length {l} km and cross-section {A} mm² (take the resistivity of copper as ρ = 20 nΩ·m). Answer the following questions.",
          "Ein Kraftwerk erzeugt {P} kW bei {V1} V; der ideale Aufwärtstransformator an seinem Ausgang hat das Windungsverhältnis N<sub>s</sub> / N<sub>p</sub> = {n}. Die Leistung wird über eine Kupferleitung mit der Gesamtlänge {l} km und dem Querschnitt {A} mm² übertragen (spezifischer Widerstand von Kupfer ρ = 20 nΩ·m). Beantworte die folgenden Fragen."),
        parts: [
          { kind: "number", points: 2, unit: "Ω", answer: "R", decimals: 1,
            text: T("Hattın toplam direnci kaç Ω'dur?", "What is the total resistance of the line, in Ω?", "Wie groß ist der Gesamtwiderstand der Leitung in Ω?"),
            partial: [{ points: 1, text: T("R = ρ·ℓ / A bağıntısını yazar ve birimleri SI'ya çevirir.", "Writes R = ρ·ℓ / A and converts units to SI.", "Schreibt R = ρ·ℓ / A und rechnet in SI-Einheiten um.") }],
            solution: T("R = ρ·ℓ / A = 2·10⁻⁸ · {=l*1000} / ({A}·10⁻⁶) = {R:1} Ω", "R = ρ·ℓ / A = 2·10⁻⁸ · {=l*1000} / ({A}·10⁻⁶) = {R:1} Ω", "R = ρ·ℓ / A = 2·10⁻⁸ · {=l*1000} / ({A}·10⁻⁶) = {R:1} Ω") },
          { kind: "number", points: 2, unit: "A", answer: "I", decimals: 2,
            text: T("Hattan geçen akım kaç A'dir?", "What is the current in the line, in A?", "Wie groß ist der Strom in der Leitung in A?"),
            solution: T("V<sub>s</sub> = {n} · {V1} = {V2} V; I = P / V<sub>s</sub> = {=P*1000} / {V2} = {I:2} A", "V<sub>s</sub> = {n} · {V1} = {V2} V; I = P / V<sub>s</sub> = {=P*1000} / {V2} = {I:2} A", "V<sub>s</sub> = {n} · {V1} = {V2} V; I = P / V<sub>s</sub> = {=P*1000} / {V2} = {I:2} A") },
          { kind: "number", points: 2, unit: "W", answer: "Pk", decimals: 1,
            text: T("Hatta ısıya dönüşen güç kaç W'tır?", "How much power is turned into heat in the line, in W?", "Wie viel Leistung wird in der Leitung in Wärme umgesetzt, in W?"),
            solution: T("P<sub>kayıp</sub> = I²·R = {I:2}² · {R:1} = {Pk:1} W", "P<sub>kayıp</sub> = I²·R = {I:2}² · {R:1} = {Pk:1} W", "P<sub>kayıp</sub> = I²·R = {I:2}² · {R:1} = {Pk:1} W") },
          { kind: "number", points: 2, unit: "W", answer: "Pk2", decimals: 2,
            text: T("Hattın kesit alanı iki katına çıkarılırsa (uzunluk ve diğer koşullar aynı) hatta ısıya dönüşen güç kaç W olur?", "If the cross-section of the line is doubled (length and all other conditions unchanged), how much power is lost as heat in the line, in W?", "Wie viel Leistung in W geht in der Leitung als Wärme verloren, wenn der Querschnitt verdoppelt wird (Länge und alles andere gleich)?"),
            partial: [{ points: 1, text: T("Kesit artınca direncin yarıya indiğini yazar.", "Writes that the resistance halves when the cross-section doubles.", "Schreibt, dass sich der Widerstand bei doppeltem Querschnitt halbiert.") }],
            solution: T("Kesit 2 katına çıkınca R yarıya iner, akım aynı kalır: P<sub>kayıp</sub> = I²·R/2 = {=Pk/2:2} W", "With twice the cross-section R halves and the current stays the same: P<sub>loss</sub> = I²·R/2 = {=Pk/2:2} W", "Bei doppeltem Querschnitt halbiert sich R, der Strom bleibt gleich: P<sub>Verlust</sub> = I²·R/2 = {=Pk/2:2} W") },
          { kind: "text",
            text: T("Kaybı azaltmak için hattın kesitini artırmak yerine gerilimi yükseltmek neden daha yaygın tercih edilir? Bulduğunuz sonuçlarla karşılaştırarak açıklayınız.", "Why is raising the voltage generally preferred to increasing the cross-section of the line for cutting the loss? Compare using your results.", "Warum wird zur Verlustsenkung meist die Spannung erhöht, statt den Querschnitt der Leitung zu vergrößern? Vergleiche mit deinen Ergebnissen."),
            model: T("Kesit 2 katına çıkınca kayıp yalnız yarıya iner ({Pk:1} W → {=Pk/2:2} W) ve iletken (bakır) miktarı, ağırlığı ve maliyeti 2 katına çıkar. Gerilim 2 katına çıkarılırsa akım yarıya iner ve kayıp I²·R ile dörtte birine düşer; üstelik tel miktarı değişmez. Bu yüzden gerilimi yükseltmek daha verimli bir çözümdür.", "Doubling the cross-section only halves the loss ({Pk:1} W → {=Pk/2:2} W) while the amount, weight and cost of the copper double. Doubling the voltage halves the current and, since the loss is I²·R, cuts it to a quarter, with no extra wire. Raising the voltage is therefore the more efficient solution.", "Eine Verdopplung des Querschnitts halbiert den Verlust nur ({Pk:1} W → {=Pk/2:2} W), während Menge, Gewicht und Kosten des Kupfers sich verdoppeln. Eine Verdopplung der Spannung halbiert den Strom und senkt den Verlust wegen I²·R auf ein Viertel, ohne zusätzlichen Draht. Die Erhöhung der Spannung ist daher die wirksamere Lösung."),
            rubric: [
              { points: 1, text: T("Kesit artırmanın kaybı yalnız yarıya indirdiğini, bakır maliyetini artırdığını belirtir.", "States that a larger cross-section only halves the loss and increases the cost of copper.", "Gibt an, dass ein größerer Querschnitt den Verlust nur halbiert und die Kupferkosten erhöht.") },
              { points: 1, text: T("Gerilim iki katına çıkınca akımın yarıya, kaybın dörde birine indiğini belirtir.", "States that doubling the voltage halves the current and cuts the loss to a quarter.", "Gibt an, dass doppelte Spannung den Strom halbiert und den Verlust auf ein Viertel senkt.") },
            ] },
        ],
      },
    ],
  });

  QB.solve({
    "fiz11-manyetizma-makara-icinde-tel-kuvvet": {
      tr: [
        "Makaranın içindeki alan: B = μ<sub>0</sub>·N·I<sub>1</sub> / ℓ = 4 · 3 · 10<sup>−7</sup> · {N} · {I1} / {=l/100} = {=B*1000:3} mT = {=B:5} T.",
        "Tel alana dik olduğundan F = B·I<sub>2</sub>·L = {=B:5} · {I2} · {=Lw/100} = {=F/1000:5} N.",
        "F = {F:2} mN. (Sık hatalar: makaranın boyuna bölmemek; telin boyunu metreye çevirmemek; μ<sub>0</sub>'daki π'yi unutmak.)",
      ],
      en: [
        "Field inside the solenoid: B = μ<sub>0</sub>·N·I<sub>1</sub> / ℓ = 4 · 3 · 10<sup>−7</sup> · {N} · {I1} / {=l/100} = {=B*1000:3} mT = {=B:5} T.",
        "The wire is perpendicular to the field, so F = B·I<sub>2</sub>·L = {=B:5} · {I2} · {=Lw/100} = {=F/1000:5} N.",
        "F = {F:2} mN. (Common mistakes: not dividing by the length of the solenoid; not converting the wire length to metres; forgetting the π in μ<sub>0</sub>.)",
      ],
      de: [
        "Feld in der Spule: B = μ<sub>0</sub>·N·I<sub>1</sub> / ℓ = 4 · 3 · 10<sup>−7</sup> · {N} · {I1} / {=l/100} = {=B*1000:3} mT = {=B:5} T.",
        "Der Draht steht senkrecht zum Feld: F = B·I<sub>2</sub>·L = {=B:5} · {I2} · {=Lw/100} = {=F/1000:5} N.",
        "F = {F:2} mN. (Häufige Fehler: nicht durch die Spulenlänge teilen; die Drahtlänge nicht in Meter umrechnen; das π in μ<sub>0</sub> vergessen.)",
      ],
    },
    "fiz11-manyetizma-iki-tel-bileske-alan": {
      tr: [
        "P'nin tellere uzaklıkları: K'ye {r1} cm, L'ye {r2} cm. B<sub>K</sub> = 2·10<sup>−7</sup> · {I1} / {=r1/100} = {B1:2} μT, B<sub>L</sub> = 2·10<sup>−7</sup> · {I2} / {=r2/100} = {B2:2} μT.",
        "Sağ el kuralı: akımlar {if:sm|aynı|zıt} yönde ve P {if:q|tellerin dışında|teller arasında}; bu durumda P'de iki alan {if:add|aynı yöndedir|zıt yöndedir}.",
        "B = {if:add|{B1:2} + {B2:2}|{=max(B1,B2):2} − {=min(B1,B2):2}} = {Bn:1} μT.",
      ],
      en: [
        "Distances of P: {r1} cm from K, {r2} cm from L. B<sub>K</sub> = 2·10<sup>−7</sup> · {I1} / {=r1/100} = {B1:2} μT, B<sub>L</sub> = 2·10<sup>−7</sup> · {I2} / {=r2/100} = {B2:2} μT.",
        "Right-hand rule: the currents are {if:sm|in the same direction|in opposite directions} and P is {if:q|outside the wires|between the wires}; so the two fields at P point {if:add|the same way|in opposite directions}.",
        "B = {if:add|{B1:2} + {B2:2}|{=max(B1,B2):2} − {=min(B1,B2):2}} = {Bn:1} μT.",
      ],
      de: [
        "Abstände von P: {r1} cm von K, {r2} cm von L. B<sub>K</sub> = 2·10<sup>−7</sup> · {I1} / {=r1/100} = {B1:2} μT, B<sub>L</sub> = 2·10<sup>−7</sup> · {I2} / {=r2/100} = {B2:2} μT.",
        "Rechte-Hand-Regel: Die Ströme sind {if:sm|gleich gerichtet|entgegengesetzt} und P liegt {if:q|außerhalb der Drähte|zwischen den Drähten}; die beiden Felder in P sind daher {if:add|gleich gerichtet|entgegengesetzt}.",
        "B = {if:add|{B1:2} + {B2:2}|{=max(B1,B2):2} − {=min(B1,B2):2}} = {Bn:1} μT.",
      ],
    },
    "fiz11-manyetizma-faraday-lenz-yargi": {
      tr: [
        "I. ε = N·A·|ΔB| / Δt = {N} · {=A/10000} · {=abs(B2-B1)} / {dt} = {emf} V → I {if:s1|doğru|yanlış} (sarım sayısı unutulursa {ew} V bulunur).",
        "II. Lenz: indüksiyon akımı akı değişimine karşı koyar. Alan {if:up|arttığı için akımın alanı dış alana zıt yöndedir|azaldığı için akımın alanı dış alanla aynı yöndedir (azalmayı telafi eder)} → II {if:up == s2|doğru|yanlış}.",
        "III. Akı değişmezse emk oluşmaz; alanın büyüklüğü değil değişimi önemlidir → III {if:s3|doğru|yanlış}.",
      ],
      en: [
        "I. ε = N·A·|ΔB| / Δt = {N} · {=A/10000} · {=abs(B2-B1)} / {dt} = {emf} V → I is {if:s1|true|false} (forgetting the number of turns gives {ew} V).",
        "II. Lenz: the induced current opposes the change of flux. The field {if:up|increases, so the induced field points opposite to the external field|decreases, so the induced field points the same way as the external field (making up for the decrease)} → II is {if:up == s2|true|false}.",
        "III. If the flux does not change there is no emf; what matters is the change, not the size of the field → III is {if:s3|true|false}.",
      ],
      de: [
        "I. U = N·A·|ΔB| / Δt = {N} · {=A/10000} · {=abs(B2-B1)} / {dt} = {emf} V → I ist {if:s1|richtig|falsch} (ohne Windungszahl erhält man {ew} V).",
        "II. Lenz: Der Induktionsstrom wirkt der Flussänderung entgegen. Das Feld {if:up|nimmt zu, also ist das induzierte Feld dem äußeren Feld entgegengesetzt|nimmt ab, also ist das induzierte Feld gleich gerichtet (es gleicht die Abnahme aus)} → II ist {if:up == s2|richtig|falsch}.",
        "III. Ändert sich der Fluss nicht, entsteht keine Spannung; entscheidend ist die Änderung, nicht die Stärke des Feldes → III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz11-manyetizma-tel-kuvvet-siralama": {
      tr: [
        "F = B·I·L·sinθ; B tüm teller için aynıdır, karşılaştırmada I·L·sinθ yeterlidir. Alan çizgilerine paralel (0°) telde kuvvet sıfırdır.",
        "K: {IK} · {LK} · {sK} = {=IK*LK*sK}, L: {IL} · {LL} · {sL} = {=IL*LL*sL}, M: {IM} · {LM} · {sM} = {=IM*LM*sM} (A·cm).",
        "Kuvvetler bu değerlere göre sıralanır. (Sık yanılgılar: açıyı hesaba katmamak; yalnız akıma bakmak.)",
      ],
      en: [
        "F = B·I·L·sinθ; B is the same for all wires, so compare I·L·sinθ. A wire parallel to the field lines (0°) feels no force.",
        "K: {IK} · {LK} · {sK} = {=IK*LK*sK}, L: {IL} · {LL} · {sL} = {=IL*LL*sL}, M: {IM} · {LM} · {sM} = {=IM*LM*sM} (A·cm).",
        "The forces are ordered by these values. (Common misconceptions: ignoring the angle; looking only at the current.)",
      ],
      de: [
        "F = B·I·L·sinθ; B ist für alle Drähte gleich, verglichen wird I·L·sinθ. Ein Draht parallel zu den Feldlinien (0°) erfährt keine Kraft.",
        "K: {IK} · {LK} · {sK} = {=IK*LK*sK}, L: {IL} · {LL} · {sL} = {=IL*LL*sL}, M: {IM} · {LM} · {sM} = {=IM*LM*sM} (A·cm).",
        "Die Kräfte sind nach diesen Werten geordnet. (Häufige Irrtümer: den Winkel nicht beachten; nur auf den Strom schauen.)",
      ],
    },
  });
  // ---------- aile-20 (#23): 11. sınıf manyetizma — 3 kolay kalıp (akı, hareketli iletken emk, ortalama emk) ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    const T0 = QB.templates.length;
    const D2R = Math.PI / 180;
    const cerceve = (f, x0, y0, x1, y1, cls) => f.polyline([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], cls || "ln");
    // (x, y) noktasından, yatayla ang° (0 = sağ, 90 = yukarı) doğrultusunda L px'lik alan okları
    const bOk = (f, pts, ang, L) => pts.map(([x, y]) => f.arrow(x, y, x + L * Math.cos(ang * D2R), y - L * Math.sin(ang * D2R))).join("");
    // alanDik'in süzgeçli sürümü: bad(x, y) doğruysa simge konmaz (çizgi ve etiketlere binmesin)
    const alanS = (f, x1, x2, y1, y2, adim, sym, bad) => { let g = ""; for (let x = x1; x < x2; x += adim) for (let y = y1; y < y2; y += adim) if (!(bad && bad(x, y))) g += f.text(x, y, sym || "×", { cls: "mut" }); return g; };
    const kenar = (x0, y0, x1, y1, m = 10) => (x, y) => ((Math.abs(x - x0) < m || Math.abs(x - x1) < m) && y > y0 - m && y < y1 + m) || ((Math.abs(y - y0) < m || Math.abs(y - y1) < m) && x > x0 - m && x < x1 + m);
    const kutu = (cx, cy, w, h) => (x, y) => Math.abs(x - cx) < w / 2 + 6 && Math.abs(y - cy) < h / 2 + 6;
    const veya = (...fs) => (x, y) => fs.some((g) => g(x, y));
    const pol = (f, cx, cy, h, ang) => f.line(cx - h * Math.sin(ang * D2R), cy - h * Math.cos(ang * D2R), cx + h * Math.sin(ang * D2R), cy + h * Math.cos(ang * D2R), "ln"); // normali ang° olan düzlem (yandan görünüş)

    // ---------- 1) fiz11-manyetizma-manyetik-aki (kolay): Φ = B·A·cosα ----------
    QB.add({
      id: "fiz11-manyetizma-manyetik-aki", subject: "fizik", topic: "manyetizma", grade: 11, level: 1,
      aile: "manyetizma-aki", outcome: "FİZ.11.2.10", beceri: ["KB2.4"], // manyetik akıya etki eden etmenler
      unit: "mWb", decimals: 1,
      scenarios: [
        { // k1 kare çerçeve alana dik
          vars: { a: { values: [10, 20, 30, 40] }, B: { values: [0.2, 0.4, 0.5, 0.8] } },
          answer: "B * a * a / 10", distractors: ["B * a / 10", "B * a * a", "B * a * a / 100", "2 * B * a * a / 10"], unit: "mWb",
          figure: (v, f) => {
            const s = f.svg(340, 190), L = v.a * 2.6, x0 = 170 - L / 2, y0 = 92 - L / 2;
            s.add(f.rect(15, 12, 310, 166, "ghost"), alanS(f, 35, 315, 34, 176, 28, "×", veya(kenar(x0, y0, x0 + L, y0 + L), kutu(68, 24, 90, 14), kutu(170, y0 + L + 18, 80, 14))), cerceve(f, x0, y0, x0 + L, y0 + L), f.dimH(x0, x0 + L, y0 + L + 6, "a = " + f.n(v.a) + " cm", true, true), f.text(68, 24, "B = " + f.n(v.B) + " T", { halo: true }));
            return s;
          },
          text: X((w) => w("Kenar uzunluğu {a} cm olan kare biçimli bir tel çerçeve, düzlemi alan çizgilerine dik olacak biçimde büyüklüğü {B} T olan düzgün bir manyetik alanın içine yerleştiriliyor (şekil). Çerçeveden geçen manyetik akı kaç mWb'dir?",
            "A square wire frame of side {a} cm is placed in a uniform magnetic field of magnitude {B} T with its plane perpendicular to the field lines (figure). What is the magnetic flux through the frame, in mWb?",
            "Ein quadratischer Drahtrahmen mit der Seitenlänge {a} cm liegt in einem homogenen Magnetfeld der Stärke {B} T, wobei seine Ebene senkrecht zu den Feldlinien steht (Abbildung). Wie groß ist der magnetische Fluss durch den Rahmen, in mWb?")),
          steps: X((w) => [
            w("Alan çizgileri düzleme dik olduğundan akı Φ = B · A olur. Çerçevenin alanı A = a² = {a}² = {=a*a} cm² = {=a*a/10000:4} m².",
              "The field lines are perpendicular to the plane, so Φ = B · A. The frame's area is A = a² = {a}² = {=a*a} cm² = {=a*a/10000:4} m².",
              "Die Feldlinien stehen senkrecht zur Ebene, also Φ = B · A. Die Fläche des Rahmens ist A = a² = {a}² = {=a*a} cm² = {=a*a/10000:4} m²."),
            w("Φ = {B} · {=a*a/10000:4} = {=B*a*a/10000:5} Wb = {=B*a*a/10:2} mWb.", "Φ = {B} · {=a*a/10000:4} = {=B*a*a/10000:5} Wb = {=B*a*a/10:2} mWb.", "Φ = {B} · {=a*a/10000:4} = {=B*a*a/10000:5} Wb = {=B*a*a/10:2} mWb."),
          ]),
        },
        { // k2 dikdörtgen çerçeve, normal α kadar eğik
          vars: { p: { values: [1, 2] }, a: { values: [20, 30, 40] }, b: { values: [10, 20, 30] }, B: { values: [0.2, 0.4, 0.5, 0.8] }, al: "pick(p, 37, 53)", c: "pick(p, 0.8, 0.6)" },
          answer: "B * a * b * c / 10", distractors: ["B * a * b / 10", "B * a * b * pick(p, 0.6, 0.8) / 10", "B * a * b * c", "B * a * b * c / 100"], unit: "mWb",
          figure: (v, f) => {
            const s = f.svg(340, 190), cx = 190, cy = 95, h = 52;
            s.add(bOk(f, [[18, 30], [18, 66], [18, 124], [18, 160]], 0, 70), bOk(f, [[262, 30], [262, 66], [262, 124], [262, 160]], 0, 60), pol(f, cx, cy, h, v.al),
              f.dashed(cx, cy, cx + 62, cy), f.arrow(cx, cy, cx + 52 * Math.cos(v.al * D2R), cy - 52 * Math.sin(v.al * D2R), "acc"), f.text(cx + 66 * Math.cos(v.al * D2R) + 6, cy - 66 * Math.sin(v.al * D2R), "n", { cls: "b", halo: true }),
              f.text(cx + 70, cy - 14, "α = " + f.n(v.al) + "°", { halo: true, a: "start" }), f.text(60, 12, "B = " + f.n(v.B) + " T", { halo: true }), f.text(170, 180, "a = " + f.n(v.a) + " cm,  b = " + f.n(v.b) + " cm", { halo: true }));
            return s;
          },
          text: X((w) => w("Kenarları {a} cm ve {b} cm olan dikdörtgen biçimli bir tel çerçeve, büyüklüğü {B} T olan düzgün bir manyetik alana yerleştiriliyor. Çerçeve düzleminin normali (n), alan çizgileriyle {al}° açı yapıyor (cos {al}° = {c}; yandan görünüş). Çerçeveden geçen manyetik akı kaç mWb'dir?",
            "A rectangular wire frame with sides {a} cm and {b} cm is placed in a uniform magnetic field of magnitude {B} T. The normal (n) of the frame's plane makes an angle of {al}° with the field lines (cos {al}° = {c}; side view). What is the magnetic flux through the frame, in mWb?",
            "Ein rechteckiger Drahtrahmen mit den Seiten {a} cm und {b} cm liegt in einem homogenen Magnetfeld der Stärke {B} T. Die Normale (n) der Rahmenebene schließt mit den Feldlinien einen Winkel von {al}° ein (cos {al}° = {c}; Seitenansicht). Wie groß ist der magnetische Fluss durch den Rahmen, in mWb?")),
          steps: X((w) => [
            w("Akı, alana dik bileşenle bulunur: Φ = B · A · cosα. A = {a} · {b} = {=a*b} cm² = {=a*b/10000:4} m².",
              "Flux uses the component of the field along the normal: Φ = B · A · cosα. A = {a} · {b} = {=a*b} cm² = {=a*b/10000:4} m².",
              "Der Fluss ergibt sich aus der Feldkomponente entlang der Normalen: Φ = B · A · cosα. A = {a} · {b} = {=a*b} cm² = {=a*b/10000:4} m²."),
            w("Φ = {B} · {=a*b/10000:4} · {c} = {=B*a*b*c/10000:5} Wb = {=B*a*b*c/10:2} mWb.", "Φ = {B} · {=a*b/10000:4} · {c} = {=B*a*b*c/10000:5} Wb = {=B*a*b*c/10:2} mWb.", "Φ = {B} · {=a*b/10000:4} · {c} = {=B*a*b*c/10000:5} Wb = {=B*a*b*c/10:2} mWb."),
          ]),
        },
        { // k3 çerçeve döndürülüyor: akı değişimi
          vars: { p: { values: [1, 2, 3, 4, 5] }, a: { values: [20, 30, 40] }, b: { values: [10, 20, 30] }, B: { values: [0.2, 0.4, 0.5, 0.8] },
            a1: "pick(p, 0, 0, 37, 53, 60)", a2: "pick(p, 60, 53, 90, 90, 90)", c1: "pick(p, 1, 1, 0.8, 0.6, 0.5)", c2: "pick(p, 0.5, 0.6, 0, 0, 0)" },
          answer: "B * a * b * (c1 - c2) / 10", distractors: ["B * a * b / 10", "B * a * b * (c1 - c2) / 20", "2 * B * a * b * (c1 - c2) / 10", "B * a * b * (c1 - c2)"], unit: "mWb",
          figure: (v, f) => {
            const s = f.svg(340, 190), cx = 190, cy = 100, h = 50;
            s.add(bOk(f, [[18, 34], [18, 70], [18, 130], [18, 166]], 0, 70), bOk(f, [[270, 34], [270, 70], [270, 130], [270, 166]], 0, 56), f.dashed(cx - h * Math.sin(v.a1 * D2R), cy - h * Math.cos(v.a1 * D2R), cx + h * Math.sin(v.a1 * D2R), cy + h * Math.cos(v.a1 * D2R)),
              pol(f, cx, cy, h, v.a2),
              f.arrow(cx, cy, cx + 44 * Math.cos(v.a1 * D2R), cy - 44 * Math.sin(v.a1 * D2R), "acc"), f.text(cx + 56 * Math.cos(v.a1 * D2R) + 8, cy - 56 * Math.sin(v.a1 * D2R) - (v.a1 === 0 ? 10 : 0), "α₁ = " + f.n(v.a1) + "°", { halo: true, a: "start" }),
              f.text(cx + 48 * Math.cos(v.a2 * D2R) - 4, cy - 66 * Math.sin(v.a2 * D2R) - 6, "α₂ = " + f.n(v.a2) + "°", { halo: true, a: v.a2 === 90 ? "middle" : "start" }), f.text(60, 18, "B = " + f.n(v.B) + " T", { halo: true }), f.text(170, 182, "a = " + f.n(v.a) + " cm,  b = " + f.n(v.b) + " cm", { halo: true }));
            return s;
          },
          text: X((w) => w("Kenarları {a} cm ve {b} cm olan dikdörtgen bir tel çerçeve, büyüklüğü {B} T olan düzgün bir manyetik alanda bulunuyor. Çerçeve düzleminin normali başlangıçta alan çizgileriyle α₁ = {a1}° açı yapıyor (kesikli çizgi); çerçeve döndürülünce bu açı α₂ = {a2}° oluyor (düz çizgi; cos {a1}° = {c1}, cos {a2}° = {c2}; yandan görünüş). Çerçeveden geçen akı kaç mWb değişmiştir?",
            "A rectangular wire frame with sides {a} cm and {b} cm lies in a uniform magnetic field of magnitude {B} T. At first the normal of its plane makes an angle α₁ = {a1}° with the field lines (dashed line); after rotating the frame the angle is α₂ = {a2}° (solid line; cos {a1}° = {c1}, cos {a2}° = {c2}; side view). By how many mWb does the flux through the frame change?",
            "Ein rechteckiger Drahtrahmen mit den Seiten {a} cm und {b} cm befindet sich in einem homogenen Magnetfeld der Stärke {B} T. Zunächst schließt die Normale seiner Ebene mit den Feldlinien den Winkel α₁ = {a1}° ein (gestrichelt); nach dem Drehen beträgt der Winkel α₂ = {a2}° (durchgezogen; cos {a1}° = {c1}, cos {a2}° = {c2}; Seitenansicht). Um wie viel mWb ändert sich der Fluss durch den Rahmen?")),
          steps: X((w) => [
            w("A = {a} · {b} = {=a*b} cm² = {=a*b/10000:4} m². İlk akı Φ₁ = B·A·cosα₁ = {B} · {=a*b/10000:4} · {c1} = {=B*a*b*c1/10:2} mWb.",
              "A = {a} · {b} = {=a*b} cm² = {=a*b/10000:4} m². Initial flux Φ₁ = B·A·cosα₁ = {B} · {=a*b/10000:4} · {c1} = {=B*a*b*c1/10:2} mWb.",
              "A = {a} · {b} = {=a*b} cm² = {=a*b/10000:4} m². Anfangsfluss Φ₁ = B·A·cosα₁ = {B} · {=a*b/10000:4} · {c1} = {=B*a*b*c1/10:2} mWb."),
            w("Son akı Φ₂ = B·A·cosα₂ = {B} · {=a*b/10000:4} · {c2} = {=B*a*b*c2/10:2} mWb. Değişim ΔΦ = Φ₁ − Φ₂ = {=B*a*b*c1/10:2} − {=B*a*b*c2/10:2} = {=B*a*b*(c1-c2)/10:2} mWb (azalma).",
              "Final flux Φ₂ = B·A·cosα₂ = {B} · {=a*b/10000:4} · {c2} = {=B*a*b*c2/10:2} mWb. Change ΔΦ = Φ₁ − Φ₂ = {=B*a*b*c1/10:2} − {=B*a*b*c2/10:2} = {=B*a*b*(c1-c2)/10:2} mWb (a decrease).",
              "Endfluss Φ₂ = B·A·cosα₂ = {B} · {=a*b/10000:4} · {c2} = {=B*a*b*c2/10:2} mWb. Änderung ΔΦ = Φ₁ − Φ₂ = {=B*a*b*c1/10:2} − {=B*a*b*c2/10:2} = {=B*a*b*(c1-c2)/10:2} mWb (Abnahme)."),
          ]),
        },
        { // k4 uzun makarın içindeki halka
          vars: { B: { values: [20, 40, 50, 80] }, A: { values: [10, 20, 40, 50] } },
          answer: "B * A / 10", distractors: ["B * A", "B * A / 100", "B * A * 10", "B * A / 1000"], unit: "µWb", decimals: 1,
          figure: (v, f) => {
            const s = f.svg(340, 190);
            s.add(f.bobin(30, 55, 270, 90, 9, { akim: 1 }), f.line(165, 62, 165, 138, "ln"), f.text(165, 16, "A = " + f.n(v.A) + " cm²", { halo: true }), f.arrow(60, 172, 140, 172, "acc"), f.text(150, 172, "B = " + f.n(v.B) + " mT", { halo: true, a: "start" }));
            return s;
          },
          text: X((w) => w("Uzun bir akım makarasının içinde, ekseni boyunca düzgün ve büyüklüğü {B} mT olan bir manyetik alan oluşuyor. Alanı {A} cm² olan küçük bir halka, düzlemi makaranın eksenine dik olacak biçimde makaranın ortasına yerleştiriliyor (şekil). Halkadan geçen manyetik akı kaç µWb'dir?",
            "A uniform magnetic field of magnitude {B} mT forms along the axis inside a long current-carrying coil. A small ring of area {A} cm² is placed at the middle of the coil with its plane perpendicular to the coil's axis (figure). What is the magnetic flux through the ring, in µWb?",
            "Im Inneren einer langen stromdurchflossenen Spule entsteht entlang der Achse ein homogenes Magnetfeld der Stärke {B} mT. Ein kleiner Ring mit der Fläche {A} cm² wird so in die Mitte der Spule gelegt, dass seine Ebene senkrecht zur Spulenachse steht (Abbildung). Wie groß ist der magnetische Fluss durch den Ring, in µWb?")),
          steps: X((w) => [
            w("Halkanın düzlemi alana dik olduğundan Φ = B · A. Birimleri SI'ya çevirelim: B = {B} mT = {=B/1000:3} T, A = {A} cm² = {=A/10000:4} m².",
              "The ring's plane is perpendicular to the field, so Φ = B · A. Convert to SI: B = {B} mT = {=B/1000:3} T, A = {A} cm² = {=A/10000:4} m².",
              "Die Ringebene steht senkrecht zum Feld, also Φ = B · A. Umrechnung in SI: B = {B} mT = {=B/1000:3} T, A = {A} cm² = {=A/10000:4} m²."),
            w("Φ = {=B/1000:3} · {=A/10000:4} = {=B*A/10000000:7} Wb = {=B*A/10:2} µWb.", "Φ = {=B/1000:3} · {=A/10000:4} = {=B*A/10000000:7} Wb = {=B*A/10:2} µWb.", "Φ = {=B/1000:3} · {=A/10000:4} = {=B*A/10000000:7} Wb = {=B*A/10:2} µWb."),
          ]),
        },
        { // k5 çerçeve alanın yalnız bir kısmında
          vars: { B: { values: [0.2, 0.4, 0.5, 0.8] }, a: { values: [20, 30, 40] }, b: { values: [40, 50, 60] }, x: { values: [10, 20, 30] } },
          where: ["b != 2 * x"], answer: "B * a * x / 10", distractors: ["B * a * b / 10", "B * a * (b - x) / 10", "B * a * x / 100", "B * a * x"], unit: "mWb",
          figure: (v, f) => {
            const s = f.svg(340, 190), k = 2.2, xr = 150, W = v.b * k, H = v.a * k, x0 = xr - v.x * k, y0 = 95 - H / 2;
            s.add(f.rect(15, 22, xr - 15, 156, "ghost"), alanS(f, 32, xr - 4, 40, 176, 28, "×", veya(kenar(x0, y0, x0 + W, y0 + H), kutu(64, 12, 90, 14), kutu(x0 + W / 2, y0 + H + 20, 80, 14), kutu(xr - v.x * k / 2, y0 - 18, 70, 14), kenar(x0 + W + 8, y0, x0 + W + 8, y0 + H), kenar(xr - v.x * k, y0 - 8, xr, y0 - 8))), cerceve(f, x0, y0, x0 + W, y0 + H), f.dimH(x0, x0 + W, y0 + H + 8, "b = " + f.n(v.b) + " cm", true, true), f.dimV(x0 + W + 8, y0, y0 + H, "a = " + f.n(v.a) + " cm", false, true), f.dimH(xr - v.x * k, xr, y0 - 8, "x = " + f.n(v.x) + " cm", false, true), f.text(64, 12, "B = " + f.n(v.B) + " T", { halo: true }));
            return s;
          },
          text: X((w) => w("Şekildeki dikdörtgen tel çerçevenin boyutları a = {a} cm ve b = {b} cm'dir. Çerçevenin yalnızca x = {x} cm'lik kısmı, düzlemine dik ve büyüklüğü {B} T olan düzgün manyetik alan bölgesinin (kesikli çizgiyle sınırlı) içindedir; geri kalan kısım alanın dışındadır. Çerçeveden geçen manyetik akı kaç mWb'dir?",
            "The rectangular wire frame in the figure has dimensions a = {a} cm and b = {b} cm. Only a part of it, x = {x} cm wide, lies inside the uniform magnetic-field region (bounded by the dashed line) of magnitude {B} T perpendicular to its plane; the rest is outside the field. What is the magnetic flux through the frame, in mWb?",
            "Der rechteckige Drahtrahmen in der Abbildung hat die Maße a = {a} cm und b = {b} cm. Nur ein x = {x} cm breiter Teil liegt im homogenen Magnetfeldbereich (gestrichelt begrenzt) der Stärke {B} T senkrecht zur Rahmenebene; der Rest liegt außerhalb des Feldes. Wie groß ist der magnetische Fluss durch den Rahmen, in mWb?")),
          steps: X((w) => [
            w("Akıya yalnızca alan içindeki yüzey katkı yapar: A<sub>içi</sub> = a · x = {a} · {x} = {=a*x} cm² = {=a*x/10000:4} m².",
              "Only the part of the surface inside the field contributes to the flux: A<sub>in</sub> = a · x = {a} · {x} = {=a*x} cm² = {=a*x/10000:4} m².",
              "Nur der Flächenteil im Feld trägt zum Fluss bei: A<sub>innen</sub> = a · x = {a} · {x} = {=a*x} cm² = {=a*x/10000:4} m²."),
            w("Φ = B · A<sub>içi</sub> = {B} · {=a*x/10000:4} = {=B*a*x/10000:5} Wb = {=B*a*x/10:2} mWb.", "Φ = B · A<sub>in</sub> = {B} · {=a*x/10000:4} = {=B*a*x/10000:5} Wb = {=B*a*x/10:2} mWb.", "Φ = B · A<sub>innen</sub> = {B} · {=a*x/10000:4} = {=B*a*x/10000:5} Wb = {=B*a*x/10:2} mWb."),
          ]),
        },
      ],
    });

    // ---------- 2) fiz11-manyetizma-hareketli-iletken-emk (kolay): ε = B·L·v ----------
    const aciYaz = (f, x, y, s2) => f.text(x, y, s2, { halo: true });
    QB.add({
      id: "fiz11-manyetizma-hareketli-iletken-emk", subject: "fizik", topic: "manyetizma", grade: 11, level: 1,
      aile: "manyetizma-emk", outcome: "FİZ.11.2.11", beceri: ["FBAB10"], // indüksiyon gerilimi
      unit: "mV", decimals: 0,
      scenarios: [
        { // k1 raylar üzerinde çubuk, alan içeri
          vars: { B: { values: [0.2, 0.4, 0.5] }, L: { values: [20, 40, 50, 60] }, v: { values: [2, 4, 5, 10] } },
          answer: "B * L * v * 10", distractors: ["B * L * v", "B * L * v * 100", "B * L * v / 10", "B * L * v * 1000"], unit: "mV",
          figure: (v, f) => {
            const s = f.svg(340, 190), h = v.L * 1.8, y1 = 95 - h / 2, y2 = 95 + h / 2;
            s.add(f.rect(15, 12, 310, 166, "ghost"), alanS(f, 40, 315, 34, 176, 30, "×", veya(kenar(40, y1, 300, y2), kenar(150, y1, 150, y2), kenar(120, y1, 120, y2), kutu(205, 90, 110, 34), kutu(80, 95, 70, 14), kutu(68, 24, 90, 14))), f.line(40, y1, 300, y1, "ln"), f.line(40, y2, 300, y2, "ln"), f.line(150, y1 - 4, 150, y2 + 4, "obj"), f.arrow(158, 95, 218, 95, "acc"), aciYaz(f, 200, 82, "v = " + f.n(v.v) + " m/s"), f.dimV(120, y1, y2, "L = " + f.n(v.L) + " cm", true, true), f.text(64, 24, "B = " + f.n(v.B) + " T", { halo: true }));
            return s;
          },
          text: X((w) => w("Sürtünmesiz iki iletken ray üzerinde, raylara dik duran ve ray aralığı kadar uzunluğu {L} cm olan bir metal çubuk, düzlemlerine dik ve içe doğru olan {B} T büyüklüğündeki düzgün bir manyetik alan içinde {v} m/s sabit süratle çekiliyor (üstten görünüş). Çubuğun uçları arasında indüklenen emk kaç mV'tur?",
            "A metal rod of length {L} cm, equal to the spacing of two frictionless conducting rails and standing perpendicular to them, is pulled at a constant speed of {v} m/s through a uniform magnetic field of {B} T directed into the plane (top view). What emf is induced between the ends of the rod, in mV?",
            "Ein Metallstab der Länge {L} cm, der dem Abstand zweier reibungsfreier Leiterschienen entspricht und senkrecht auf ihnen steht, wird mit konstanter Geschwindigkeit {v} m/s durch ein homogenes Magnetfeld von {B} T gezogen, das in die Ebene hineinzeigt (Draufsicht). Welche EMK wird zwischen den Stabenden induziert, in mV?")),
          steps: X((w) => [
            w("Çubuk, alana ve hıza dik olduğundan ε = B · L · v. Uzunluk SI'da L = {L} cm = {=L/100:2} m.", "The rod is perpendicular to both field and velocity, so ε = B · L · v. In SI, L = {L} cm = {=L/100:2} m.", "Der Stab steht senkrecht zu Feld und Geschwindigkeit, also ε = B · L · v. In SI: L = {L} cm = {=L/100:2} m."),
            w("ε = {B} · {=L/100:2} · {v} = {=B*L/100*v:3} V = {=B*L*v*10:1} mV.", "ε = {B} · {=L/100:2} · {v} = {=B*L/100*v:3} V = {=B*L*v*10:1} mV.", "ε = {B} · {=L/100:2} · {v} = {=B*L/100*v:3} V = {=B*L*v*10:1} mV."),
          ]),
        },
        { // k2 çerçeve alandan dışarı çekiliyor
          vars: { B: { values: [0.2, 0.4, 0.5, 0.8] }, a: { values: [10, 20, 30, 40] }, v: { values: [2, 4, 5, 10] } },
          answer: "B * a * v * 10", distractors: ["B * a * v", "B * a * a * v * 10", "B * a * v * 100", "B * a * v / 10"], unit: "mV",
          figure: (v, f) => {
            const s = f.svg(340, 190), k = 2.4, W = v.a * k, xr = 190, x0 = xr - W * 0.45;
            s.add(f.rect(15, 12, xr - 15, 166, "ghost"), alanS(f, 32, xr - 4, 34, 176, 28, "×", veya(kenar(x0, 95 - W / 2, x0 + W, 95 + W / 2), kenar(x0 - 12, 95 - W / 2, x0 - 12, 95 + W / 2), kutu(x0 - 50, 95, 70, 14), kutu(64, 24, 90, 14))), cerceve(f, x0, 95 - W / 2, x0 + W, 95 + W / 2), f.arrow(x0 + W + 8, 95, x0 + W + 62, 95, "acc"), f.text(x0 + W + 36, 80, "v = " + f.n(v.v) + " m/s", { halo: true }), f.dimV(x0 - 12, 95 - W / 2, 95 + W / 2, "a = " + f.n(v.a) + " cm", true, true), f.text(64, 24, "B = " + f.n(v.B) + " T", { halo: true }));
            return s;
          },
          text: X((w) => w("Kenarı {a} cm olan kare bir tel çerçeve, düzlemine dik ve içe doğru {B} T büyüklüğündeki düzgün bir manyetik alan bölgesinden (kesikli çizgiyle sınırlı) {v} m/s sabit süratle sağa doğru çekilerek çıkarılıyor (şekil). Çerçevenin bir kenarı alanın sınırını geçtiği ve diğeri hâlâ alanda kaldığı sürece çerçevede indüklenen emk kaç mV'tur?",
            "A square wire frame of side {a} cm is pulled to the right at a constant speed of {v} m/s out of a uniform magnetic-field region (bounded by the dashed line) of {B} T directed into the plane of the frame (figure). While one side has crossed the boundary and the other is still in the field, what emf is induced in the frame, in mV?",
            "Ein quadratischer Drahtrahmen der Seitenlänge {a} cm wird mit konstanter Geschwindigkeit {v} m/s nach rechts aus einem homogenen Magnetfeldbereich (gestrichelt begrenzt) von {B} T herausgezogen, das senkrecht in die Rahmenebene zeigt (Abbildung). Solange eine Seite die Grenze überschritten hat und die andere noch im Feld ist: Welche EMK wird im Rahmen induziert, in mV?")),
          steps: X((w) => [
            w("Yalnızca alanda kalan, harekete dik kenar kesilen alan çizgilerini değiştirir; ε = B · a · v. a = {a} cm = {=a/100:2} m.", "Only the remaining side inside the field, perpendicular to the motion, cuts field lines: ε = B · a · v. a = {a} cm = {=a/100:2} m.", "Nur die im Feld verbleibende, zur Bewegung senkrechte Seite schneidet Feldlinien: ε = B · a · v. a = {a} cm = {=a/100:2} m."),
            w("ε = {B} · {=a/100:2} · {v} = {=B*a/100*v:3} V = {=B*a*v*10:1} mV.", "ε = {B} · {=a/100:2} · {v} = {=B*a/100*v:3} V = {=B*a*v*10:1} mV.", "ε = {B} · {=a/100:2} · {v} = {=B*a/100*v:3} V = {=B*a*v*10:1} mV."),
          ]),
        },
        { // k3 alan, hızla açı yapıyor (yandan görünüş): ε = B L v sinθ
          vars: { p: { values: [1, 2, 3] }, B: { values: [0.2, 0.4, 0.5, 0.8] }, L: { values: [20, 40, 50] }, v: { values: [2, 4, 5, 10] }, al: "pick(p, 30, 37, 53)", sn: "pick(p, 0.5, 0.6, 0.8)" },
          answer: "B * L * v * sn * 10", distractors: ["B * L * v * 10", "B * L * v * sn", "B * L * v * sn * 100", "B * L * v * sn * 1000"], unit: "mV",
          figure: (v, f) => {
            const s = f.svg(340, 190), ox = 52, oy = 95;
            s.add(f.circle(ox, oy, 14, "obj"), f.dot(ox, oy, 2.2), f.text(ox, oy + 30, "L = " + f.n(v.L) + " cm", { halo: true }), f.arrow(ox + 18, oy, ox + 100, oy, "acc"), f.text(ox + 62, oy - 12, "v = " + f.n(v.v) + " m/s", { halo: true }),
              bOk(f, [[180, 40], [180, 95], [180, 150]], v.al, 64), f.dashed(180, 95, 262, 95), f.text(268, 95, "θ = " + f.n(v.al) + "°", { halo: true, a: "start" }), f.text(326, 176, "B = " + f.n(v.B) + " T", { halo: true, a: "end" }));
            return s;
          },
          text: X((w) => w("Uzunluğu {L} cm olan bir metal çubuk, sayfa düzlemine dik duracak biçimde (şekilde noktayla gösterilmiştir) {v} m/s sabit süratle sağa doğru hareket ettiriliyor. Çubuğun bulunduğu bölgede {B} T büyüklüğündeki düzgün manyetik alan, hız doğrultusuyla θ = {al}° açı yapıyor ve sayfa düzlemindedir (sin {al}° = {sn}). Çubuğun uçları arasındaki emk kaç mV'tur?",
            "A metal rod of length {L} cm, standing perpendicular to the page (shown as a dot), is moved to the right at a constant speed of {v} m/s. In the region of the rod a uniform magnetic field of {B} T lies in the plane of the page and makes an angle θ = {al}° with the direction of the velocity (sin {al}° = {sn}). What emf appears between the ends of the rod, in mV?",
            "Ein Metallstab der Länge {L} cm, der senkrecht zur Zeichenebene steht (als Punkt dargestellt), wird mit konstanter Geschwindigkeit {v} m/s nach rechts bewegt. Im Bereich des Stabes liegt ein homogenes Magnetfeld von {B} T in der Zeichenebene und schließt mit der Geschwindigkeitsrichtung den Winkel θ = {al}° ein (sin {al}° = {sn}). Welche EMK liegt zwischen den Stabenden an, in mV?")),
          steps: X((w) => [
            w("Emk'ye yalnızca alanın hıza ve çubuğa dik bileşeni katkı yapar: ε = B · L · v · sinθ. L = {L} cm = {=L/100:2} m.", "Only the component of the field perpendicular to both velocity and rod contributes: ε = B · L · v · sinθ. L = {L} cm = {=L/100:2} m.", "Nur die zu Geschwindigkeit und Stab senkrechte Feldkomponente trägt bei: ε = B · L · v · sinθ. L = {L} cm = {=L/100:2} m."),
            w("ε = {B} · {=L/100:2} · {v} · {sn} = {=B*L/100*v*sn:4} V = {=B*L*v*sn*10:1} mV.", "ε = {B} · {=L/100:2} · {v} · {sn} = {=B*L/100*v*sn:4} V = {=B*L*v*sn*10:1} mV.", "ε = {B} · {=L/100:2} · {v} · {sn} = {=B*L/100*v*sn:4} V = {=B*L*v*sn*10:1} mV."),
          ]),
        },
        { // k4 düşey raylarda serbest düşen çubuk
          vars: { B: { values: [0.2, 0.4, 0.5] }, L: { values: [20, 40, 50] }, t: { values: [0.5, 1, 2] }, vv: "10 * t" },
          answer: "B * L * vv * 10", distractors: ["B * L * 10 * 10", "B * L * vv", "B * L * vv * 100", "B * L * vv * 1000"], unit: "mV",
          figure: (v, f) => {
            const s = f.svg(340, 190), h = v.L * 1.8;
            s.add(f.rect(15, 12, 310, 166, "ghost"), alanS(f, 40, 315, 34, 176, 30, "×", veya(kenar(110, 14, 250, 176), kenar(110, 60, 250, 60), kenar(110, 52, 250, 52), kutu(180, 98, 20, 64), kutu(235, 98, 100, 14), kutu(180, 42, 80, 14), kutu(68, 24, 90, 14))), f.line(110, 14, 110, 176, "ln"), f.line(250, 14, 250, 176, "ln"), f.line(110, 60, 250, 60, "obj"), f.arrow(180, 70, 180, 125, "acc"), f.text(192, 98, "g = 10 m/s²", { halo: true, a: "start" }), f.dimH(110, 250, 52, "L = " + f.n(v.L) + " cm", false, true), f.text(64, 24, "B = " + f.n(v.B) + " T", { halo: true }));
            return s;
          },
          text: X((w) => w("Düşey ve sürtünmesiz iki iletken ray arasına, raylara dik ve yatay olarak {L} cm uzunluğunda bir metal çubuk yerleştirilmiştir. Rayların bulunduğu bölgede düzlemine dik ve içe doğru {B} T büyüklüğünde düzgün bir manyetik alan vardır. Çubuk serbest bırakıldığında rayları terk etmeden aşağı kayıyor; hava direnci ve sürtünme ihmal edilirse t = {t} s sonra çubuğun uçları arasındaki emk kaç mV olur? (g = 10 m/s², raylar yeterince uzundur; çubuğun uçları rayla temas hâlindedir.)",
            "A metal rod {L} cm long is placed horizontally between two vertical frictionless conducting rails, perpendicular to them. In the region of the rails there is a uniform magnetic field of {B} T pointing into the plane. When released the rod slides down without leaving the rails; neglecting air resistance and friction, what is the emf between the ends of the rod after t = {t} s, in mV? (g = 10 m/s², the rails are long enough; the rod stays in contact with them.)",
            "Zwischen zwei senkrechten, reibungsfreien Leiterschienen liegt waagerecht und senkrecht zu ihnen ein {L} cm langer Metallstab. Im Bereich der Schienen herrscht ein homogenes Magnetfeld von {B} T, das in die Ebene hineinzeigt. Wird der Stab losgelassen, rutscht er nach unten, ohne die Schienen zu verlassen; bei Vernachlässigung von Luftwiderstand und Reibung: Wie groß ist die EMK zwischen den Stabenden nach t = {t} s, in mV? (g = 10 m/s², die Schienen sind lang genug; der Stab bleibt in Kontakt.)")),
          steps: X((w) => [
            w("Çubuk serbest düşme yapar: v = g · t = 10 · {t} = {vv} m/s.", "The rod falls freely: v = g · t = 10 · {t} = {vv} m/s.", "Der Stab fällt frei: v = g · t = 10 · {t} = {vv} m/s."),
            w("ε = B · L · v = {B} · {=L/100:2} · {vv} = {=B*L/100*vv:3} V = {=B*L*vv*10:1} mV.", "ε = B · L · v = {B} · {=L/100:2} · {vv} = {=B*L/100*vv:3} V = {=B*L*vv*10:1} mV.", "ε = B · L · v = {B} · {=L/100:2} · {vv} = {=B*L/100*vv:3} V = {=B*L*vv*10:1} mV."),
          ]),
        },
        { // k5 uçak kanat uçları
          vars: { B: { values: [40, 50, 60] }, L: { values: [30, 40, 50] }, v: { values: [200, 250] } },
          answer: "B * L * v / 1000", distractors: ["B * L * v", "B * L * v / 100", "B * L * v / 10", "B * L * v / 1000000"], unit: "mV",
          figure: (v, f) => {
            const s = f.svg(340, 190), sp = v.L * 2.6, cx = 150, cy = 95;
            s.add(alanS(f, 30, 315, 24, 172, 34, "•", veya(kutu(cx + 6, cy, 110, sp + 14), kutu(cx + 88, cy - 4, 90, 30), kutu(cx - 92, cy, 80, 14), kenar(cx - 52, cy - sp / 2, cx - 52, cy + sp / 2), kutu(70, 14, 80, 14))), f.poly([[cx - 40, cy - 7], [cx + 30, cy - 7], [cx + 52, cy], [cx + 30, cy + 7], [cx - 40, cy + 7]]), f.poly([[cx - 12, cy - 7], [cx - 28, cy - sp / 2], [cx - 18, cy - sp / 2], [cx + 8, cy - 7]], "obj"), f.poly([[cx - 12, cy + 7], [cx - 28, cy + sp / 2], [cx - 18, cy + sp / 2], [cx + 8, cy + 7]], "obj"),
              f.arrow(cx + 58, cy, cx + 118, cy, "acc"), f.text(cx + 88, cy - 12, "v = " + f.n(v.v) + " m/s", { halo: true }), f.dimV(cx - 52, cy - sp / 2, cy + sp / 2, "L = " + f.n(v.L) + " m", true, true), f.text(36, 14, "B = " + f.n(v.B) + " µT", { halo: true, a: "start" }));
            return s;
          },
          text: X((w) => w("Kanat uçları arası uzaklığı {L} m olan bir yolcu uçağı, yere göre yatay doğrultuda {v} m/s sabit süratle uçuyor. Bulunduğu yerde Dünya'nın manyetik alanının düşey bileşeni {B} µT'dır (şekilde noktalarla gösterilmiştir). Kanat uçları arasında indüklenen gerilim kaç mV'tur?",
            "A passenger aircraft whose wing tips are {L} m apart flies horizontally at a constant speed of {v} m/s relative to the ground. At its location the vertical component of Earth's magnetic field is {B} µT (shown by dots). What voltage is induced between the wing tips, in mV?",
            "Ein Passagierflugzeug, dessen Flügelspitzen {L} m voneinander entfernt sind, fliegt mit konstanter Geschwindigkeit {v} m/s waagerecht über dem Boden. An seinem Ort beträgt die vertikale Komponente des Erdmagnetfeldes {B} µT (durch Punkte dargestellt). Welche Spannung wird zwischen den Flügelspitzen induziert, in mV?")),
          steps: X((w) => [
            w("Kanatlar hıza ve alanın düşey bileşenine dik: ε = B · L · v. B = {B} µT = {=B/1000000:6} T.", "The wings are perpendicular to both the velocity and the vertical field component: ε = B · L · v. B = {B} µT = {=B/1000000:6} T.", "Die Flügel stehen senkrecht zu Geschwindigkeit und vertikaler Feldkomponente: ε = B · L · v. B = {B} µT = {=B/1000000:6} T."),
            w("ε = {=B/1000000:6} · {L} · {v} = {=B*L*v/1000000:4} V = {=B*L*v/1000:1} mV.", "ε = {=B/1000000:6} · {L} · {v} = {=B*L*v/1000000:4} V = {=B*L*v/1000:1} mV.", "ε = {=B/1000000:6} · {L} · {v} = {=B*L*v/1000000:4} V = {=B*L*v/1000:1} mV."),
          ]),
        },
      ],
    });

    // ---------- 3) fiz11-manyetizma-faraday-ortalama-emk (kolay): ε = −N·ΔΦ/Δt ----------
    QB.add({
      id: "fiz11-manyetizma-faraday-ortalama-emk", subject: "fizik", topic: "manyetizma", grade: 11, level: 1,
      aile: "manyetizma-emk", outcome: "FİZ.11.2.11", beceri: ["FBAB10"], // indüksiyon gerilimi
      unit: "V", decimals: 3,
      scenarios: [
        { // k1 bobinde alan artıyor
          vars: { N: { values: [50, 100, 200] }, A: { values: [20, 50, 100] }, B2: { values: [0.2, 0.4, 0.5] }, dt: { values: [0.1, 0.2, 0.5] } },
          answer: "N * A * B2 / (10000 * dt)", distractors: ["N * A * B2 / (100 * dt)", "A * B2 / (10000 * dt)", "N * A * B2 * dt / 10000", "N * A * B2 / dt"], unit: "V",
          figure: (v, f) => {
            const s = f.svg(340, 190);
            s.add(f.rect(40, 30, 120, 110, "ghost"), f.text(100, 22, "B = 0", { halo: true }), f.arrow(172, 85, 196, 85, "acc"), f.rect(210, 30, 120, 110, "ghost"), alanS(f, 228, 328, 50, 138, 30, "×", kenar(258, 62, 282, 108)), f.text(270, 22, "B = " + f.n(v.B2) + " T", { halo: true }),
              cerceve(f, 88, 62, 112, 108), cerceve(f, 258, 62, 282, 108), f.text(100, 160, "N = " + f.n(v.N), { halo: true }), f.text(270, 160, "A = " + f.n(v.A) + " cm²", { halo: true }), f.text(170, 182, "Δt = " + f.n(v.dt) + " s", { halo: true }));
            return s;
          },
          text: X((w) => w("Alanı {A} cm² olan {N} sarımlı bir bobinin düzlemi, düzgün bir manyetik alana diktir. Alanın büyüklüğü {dt} s içinde düzgün olarak 0'dan {B2} T'ya çıkıyor (şekil). Bobinde indüklenen ortalama emk'nın büyüklüğü kaç V'tur?",
            "The plane of a {N}-turn coil of area {A} cm² is perpendicular to a uniform magnetic field. The field increases uniformly from 0 to {B2} T in {dt} s (figure). What is the magnitude of the average emf induced in the coil, in V?",
            "Die Ebene einer Spule mit {N} Windungen und der Fläche {A} cm² steht senkrecht zu einem homogenen Magnetfeld. Das Feld steigt innerhalb von {dt} s gleichmäßig von 0 auf {B2} T (Abbildung). Wie groß ist der Betrag der mittleren induzierten EMK in der Spule, in V?")),
          steps: X((w) => [
            w("Akı değişimi: ΔΦ = A · ΔB = {=A/10000:4} · {B2} = {=A*B2/10000:5} Wb (A = {A} cm² = {=A/10000:4} m²).", "Flux change: ΔΦ = A · ΔB = {=A/10000:4} · {B2} = {=A*B2/10000:5} Wb (A = {A} cm² = {=A/10000:4} m²).", "Flussänderung: ΔΦ = A · ΔB = {=A/10000:4} · {B2} = {=A*B2/10000:5} Wb (A = {A} cm² = {=A/10000:4} m²)."),
            w("Faraday yasası: |ε| = N · ΔΦ / Δt = {N} · {=A*B2/10000:5} / {dt} = {=N*A*B2/(10000*dt):3} V.", "Faraday's law: |ε| = N · ΔΦ / Δt = {N} · {=A*B2/10000:5} / {dt} = {=N*A*B2/(10000*dt):3} V.", "Faradaysches Gesetz: |ε| = N · ΔΦ / Δt = {N} · {=A*B2/10000:5} / {dt} = {=N*A*B2/(10000*dt):3} V."),
          ]),
        },
        { // k2 çerçeve 90° döndürülüyor
          vars: { N: { values: [10, 20, 50] }, A: { values: [100, 200, 400] }, B: { values: [0.2, 0.5] }, dt: { values: [0.1, 0.2, 0.5] } },
          answer: "N * B * A / (10000 * dt)", distractors: ["N * B * A / (100 * dt)", "B * A / (10000 * dt)", "N * B * A * dt / 10000", "2 * N * B * A / (10000 * dt)"], unit: "V",
          figure: (v, f) => {
            const s = f.svg(340, 190), cx = 120, cy = 90;
            s.add(bOk(f, [[18, 40], [18, 90], [18, 140]], 0, 60), f.line(cx, cy - 46, cx, cy + 46, "ln"), f.text(cx, cy - 58, "t = 0", { halo: true }), f.arrow(cx, cy, cx + 40, cy, "acc"), f.text(cx + 50, cy - 10, "n", { cls: "b", halo: true }),
              f.line(250 - 46, cy, 250 + 46, cy, "ln"), f.arrow(250, cy, 250, cy - 38, "acc"), f.text(250, cy - 58, "t = " + f.n(v.dt) + " s", { halo: true }), f.text(266, cy - 38, "n", { cls: "b", halo: true }),
              f.text(60, 18, "B = " + f.n(v.B) + " T", { halo: true }), f.text(170, 176, "N = " + f.n(v.N) + ",  A = " + f.n(v.A) + " cm²", { halo: true }));
            return s;
          },
          text: X((w) => w("Alanı {A} cm² olan {N} sarımlı bir bobin, büyüklüğü {B} T olan düzgün bir manyetik alanda ilk anda normali alana paralel olacak biçimde duruyor. Bobin {dt} s içinde düzgün biçimde döndürülerek düzlemi alana paralel hâle getiriliyor (yandan görünüş). Bu sürede bobinde indüklenen ortalama emk kaç V'tur?",
            "A {N}-turn coil of area {A} cm² initially has its normal parallel to a uniform magnetic field of {B} T. In {dt} s it is turned steadily until its plane is parallel to the field (side view). What is the average emf induced in the coil during this time, in V?",
            "Eine Spule mit {N} Windungen und der Fläche {A} cm² steht zunächst so in einem homogenen Magnetfeld von {B} T, dass ihre Normale parallel zum Feld ist. Innerhalb von {dt} s wird sie gleichmäßig gedreht, bis ihre Ebene parallel zum Feld liegt (Seitenansicht). Wie groß ist die mittlere induzierte EMK in dieser Zeit, in V?")),
          steps: X((w) => [
            w("Başta akı Φ₁ = B · A · cos0° = {B} · {=A/10000:4} = {=B*A/10000:5} Wb; sonda düzlem alana paralel olduğundan Φ₂ = 0. ΔΦ = {=B*A/10000:5} Wb.", "At first Φ₁ = B · A · cos0° = {B} · {=A/10000:4} = {=B*A/10000:5} Wb; at the end the plane is parallel to the field, so Φ₂ = 0. ΔΦ = {=B*A/10000:5} Wb.", "Zu Beginn ist Φ₁ = B · A · cos0° = {B} · {=A/10000:4} = {=B*A/10000:5} Wb; am Ende liegt die Ebene parallel zum Feld, also Φ₂ = 0. ΔΦ = {=B*A/10000:5} Wb."),
            w("|ε| = N · ΔΦ / Δt = {N} · {=B*A/10000:5} / {dt} = {=N*B*A/(10000*dt):3} V.", "|ε| = N · ΔΦ / Δt = {N} · {=B*A/10000:5} / {dt} = {=N*B*A/(10000*dt):3} V.", "|ε| = N · ΔΦ / Δt = {N} · {=B*A/10000:5} / {dt} = {=N*B*A/(10000*dt):3} V."),
          ]),
        },
        { // k3 alan yön değiştiriyor
          vars: { N: { values: [50, 100, 200] }, A: { values: [20, 50, 100] }, B1: { values: [0.1, 0.2, 0.3] }, B2: { values: [0.1, 0.2, 0.3] }, dt: { values: [0.1, 0.2, 0.5] } },
          answer: "N * A * (B1 + B2) / (10000 * dt)", distractors: ["N * A * abs(B1 - B2) / (10000 * dt)", "N * A * B1 / (10000 * dt)", "N * A * (B1 + B2) / (100 * dt)", "A * (B1 + B2) / (10000 * dt)"], unit: "V", where: ["B1 != B2"],
          figure: (v, f) => {
            const s = f.svg(340, 190);
            s.add(f.rect(40, 30, 120, 110, "ghost"), alanS(f, 58, 158, 50, 138, 30, "×", kenar(88, 62, 112, 108)), f.text(100, 22, "B₁ = " + f.n(v.B1) + " T", { halo: true }), f.arrow(172, 85, 196, 85, "acc"), f.rect(210, 30, 120, 110, "ghost"), alanS(f, 228, 328, 50, 138, 30, "•", kenar(258, 62, 282, 108)), f.text(270, 22, "B₂ = " + f.n(v.B2) + " T", { halo: true }),
              cerceve(f, 88, 62, 112, 108), cerceve(f, 258, 62, 282, 108), f.text(100, 160, "N = " + f.n(v.N), { halo: true }), f.text(270, 160, "A = " + f.n(v.A) + " cm²", { halo: true }), f.text(170, 182, "Δt = " + f.n(v.dt) + " s", { halo: true }));
            return s;
          },
          text: X((w) => w("Alanı {A} cm² olan {N} sarımlı bir bobin, düzlemi alana dik biçimde durmaktadır. Başlangıçta alan sayfa düzlemine içe doğrudur ve büyüklüğü {B1} T'dır. {dt} s içinde alanın yönü tersine dönüyor ve alan sayfadan dışa doğru {B2} T oluyor (şekil). Bobinde indüklenen ortalama emk'nın büyüklüğü kaç V'tur?",
            "A {N}-turn coil of area {A} cm² has its plane perpendicular to the field. At first the field points into the page and has magnitude {B1} T. Within {dt} s the field reverses and becomes {B2} T pointing out of the page (figure). What is the magnitude of the average emf induced in the coil, in V?",
            "Eine Spule mit {N} Windungen und der Fläche {A} cm² steht mit ihrer Ebene senkrecht zum Feld. Anfangs zeigt das Feld in die Zeichenebene hinein und hat den Betrag {B1} T. Innerhalb von {dt} s kehrt sich das Feld um und beträgt {B2} T aus der Zeichenebene heraus (Abbildung). Wie groß ist der Betrag der mittleren induzierten EMK in der Spule, in V?")),
          steps: X((w) => [
            w("İçe doğru alanı +, dışa doğru alanı − alırsak B₁ = +{B1} T, B₂ = −{B2} T; ΔB = B₂ − B₁ = −{=B1+B2:2} T. Değişim, iki büyüklüğün toplamıdır: |ΔΦ| = A · {=B1+B2:2} = {=A*(B1+B2)/10000:5} Wb.", "Taking into-the-page as + and out-of-the-page as −, B₁ = +{B1} T, B₂ = −{B2} T; ΔB = B₂ − B₁ = −{=B1+B2:2} T. The change is the sum of the two magnitudes: |ΔΦ| = A · {=B1+B2:2} = {=A*(B1+B2)/10000:5} Wb.", "Mit „hinein“ als + und „heraus“ als −: B₁ = +{B1} T, B₂ = −{B2} T; ΔB = B₂ − B₁ = −{=B1+B2:2} T. Die Änderung ist die Summe der Beträge: |ΔΦ| = A · {=B1+B2:2} = {=A*(B1+B2)/10000:5} Wb."),
            w("|ε| = N · |ΔΦ| / Δt = {N} · {=A*(B1+B2)/10000:5} / {dt} = {=N*A*(B1+B2)/(10000*dt):3} V.", "|ε| = N · |ΔΦ| / Δt = {N} · {=A*(B1+B2)/10000:5} / {dt} = {=N*A*(B1+B2)/(10000*dt):3} V.", "|ε| = N · |ΔΦ| / Δt = {N} · {=A*(B1+B2)/10000:5} / {dt} = {=N*A*(B1+B2)/(10000*dt):3} V."),
          ]),
        },
        { // k4 mıknatıs bobine sokuluyor, akı değerleri veriliyor
          vars: { N: { values: [100, 200, 500] }, F1: { values: [2, 4] }, F2: { values: [10, 14] }, dt: { values: [0.2, 0.5, 1] } },
          answer: "N * (F2 - F1) / (1000 * dt)", distractors: ["N * (F2 - F1) / dt", "(F2 - F1) / (1000 * dt)", "N * (F2 + F1) / (1000 * dt)", "N * (F2 - F1) * dt / 1000"], unit: "V",
          figure: (v, f) => {
            const s = f.svg(340, 190);
            s.add(f.bobin(150, 60, 150, 70, 7, { akim: 0 }), f.miknatis(30, 82, 90, 26, { et: "" }), f.arrow(124, 95, 148, 95, "acc"), f.text(170, 38, "N = " + f.n(v.N), { halo: true }), f.text(90, 150, "Φ₁ = " + f.n(v.F1) + " mWb", { halo: true }), f.text(240, 150, "Φ₂ = " + f.n(v.F2) + " mWb", { halo: true }), f.text(170, 176, "Δt = " + f.n(v.dt) + " s", { halo: true }));
            return s;
          },
          text: X((w) => w("{N} sarımlı bir bobine bir çubuk mıknatıs yaklaştırılıyor. Mıknatıs bobine girerken bobinin bir sarımından geçen manyetik akı {dt} s içinde düzgün olarak {F1} mWb'den {F2} mWb'ye çıkıyor (şekil). Bobinde indüklenen ortalama emk kaç V'tur?",
            "A bar magnet is pushed towards a coil of {N} turns. As the magnet enters, the magnetic flux through one turn of the coil rises uniformly from {F1} mWb to {F2} mWb in {dt} s (figure). What is the average emf induced in the coil, in V?",
            "Ein Stabmagnet wird auf eine Spule mit {N} Windungen zubewegt. Beim Eintauchen steigt der magnetische Fluss durch eine Windung innerhalb von {dt} s gleichmäßig von {F1} mWb auf {F2} mWb (Abbildung). Wie groß ist die mittlere induzierte EMK in der Spule, in V?")),
          steps: X((w) => [
            w("Bir sarımdaki akı değişimi ΔΦ = {F2} − {F1} = {=F2-F1} mWb = {=(F2-F1)/1000:4} Wb.", "Flux change through one turn: ΔΦ = {F2} − {F1} = {=F2-F1} mWb = {=(F2-F1)/1000:4} Wb.", "Flussänderung durch eine Windung: ΔΦ = {F2} − {F1} = {=F2-F1} mWb = {=(F2-F1)/1000:4} Wb."),
            w("|ε| = N · ΔΦ / Δt = {N} · {=(F2-F1)/1000:4} / {dt} = {=N*(F2-F1)/(1000*dt):3} V.", "|ε| = N · ΔΦ / Δt = {N} · {=(F2-F1)/1000:4} / {dt} = {=N*(F2-F1)/(1000*dt):3} V.", "|ε| = N · ΔΦ / Δt = {N} · {=(F2-F1)/1000:4} / {dt} = {=N*(F2-F1)/(1000*dt):3} V."),
          ]),
        },
        { // k5 akı–zaman grafiği
          vars: { N: { values: [50, 100, 200] }, F1: { values: [1, 2, 4] }, dF: { values: [4, 6, 8] }, T: { values: [2, 4, 5] }, F2: "F1 + dF" },
          answer: "N * dF / (1000 * T)", distractors: ["N * dF / T", "N * F2 / (1000 * T)", "dF / (1000 * T)", "N * dF * T / 1000"], unit: "V",
          figure: (v, f) => {
            const s = f.svg(340, 190), ym = 12;
            s.add(f.graph({ x: 70, y: 32, w: 200, h: 120, xmax: v.T, ymax: ym, xticks: [v.T], yticks: [v.F1, v.F2], pts: [[0, v.F1], [v.T, v.F2]], fx: f.n, fy: f.n, xLabel: "t (s)", yLabel: "Φ (mWb)" }), f.text(300, 40, "N = " + f.n(v.N), { halo: true }));
            return s;
          },
          text: X((w) => w("{N} sarımlı bir bobinden geçen manyetik akının zamanla değişimi şekildeki grafikte verilmiştir. Bobinde 0–{T} s aralığında indüklenen ortalama emk kaç V'tur?",
            "The graph shows how the magnetic flux through a coil of {N} turns changes with time. What is the average emf induced in the coil in the interval 0–{T} s, in V?",
            "Der Graph zeigt, wie sich der magnetische Fluss durch eine Spule mit {N} Windungen mit der Zeit ändert. Wie groß ist die mittlere induzierte EMK in der Spule im Intervall 0–{T} s, in V?")),
          steps: X((w) => [
            w("Grafikten Φ, {T} s'de {F1} mWb'den {F2} mWb'ye çıkıyor: ΔΦ = {=F2-F1} mWb = {=(F2-F1)/1000:4} Wb.", "From the graph, Φ rises from {F1} mWb to {F2} mWb in {T} s: ΔΦ = {=F2-F1} mWb = {=(F2-F1)/1000:4} Wb.", "Aus dem Graphen: Φ steigt in {T} s von {F1} mWb auf {F2} mWb: ΔΦ = {=F2-F1} mWb = {=(F2-F1)/1000:4} Wb."),
            w("|ε| = N · ΔΦ / Δt = {N} · {=(F2-F1)/1000:4} / {T} = {=N*(F2-F1)/(1000*T):3} V.", "|ε| = N · ΔΦ / Δt = {N} · {=(F2-F1)/1000:4} / {T} = {=N*(F2-F1)/(1000*T):3} V.", "|ε| = N · ΔΦ / Δt = {N} · {=(F2-F1)/1000:4} / {T} = {=N*(F2-F1)/(1000*T):3} V."),
          ]),
        },
      ],
    });

    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

})();
