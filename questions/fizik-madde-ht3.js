// FİZİK · madde ve özellikleri — ht3 açık uçlu kalıpları (issue #167, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s²; cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-ht3.js) yeniden hesaplar.
//   9. sınıf: karisim (iki sıvının hacimce karıştırılması: karışımın özkütlesi, kütlece oran),
//             grafik (kütle–hacim grafiğinden iki maddenin özkütlesi ve eşit kütle/eşit hacim karşılaştırması),
//             kovuk (içi boş cisim: dış hacim ve kütleden boşluk hacmi),
//             olcek (boyut k katına çıkınca kütle, kesit ve kemiğe/kirişe düşen basınç)
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;

  // ======================= 9 · madde · karisim =======================
  // iki kaptaki sıvı (V1, V2) üçüncü kapta karışır; sıvı yüksekliği hacimle orantılı (kap genişliği 80, 80, 96)
  function karFig(f, o) {
    const s = f.svg(340, 160), H = 96, Y0 = 52, w = 80, w3 = 96, pp = 52 / o.vmax;
    const lh1 = pp * o.V1, lh2 = pp * o.V2, lh3 = (lh1 + lh2) * w / w3;
    const kap = (x, wd, lh, cls, kind) => f.kapSivi(x, Y0, wd, H, lh, { kind, cls });
    const bas = (cx, ad, V, d) => f.text(cx, 14, FC(f, ...ad), { halo: true }) + f.text(cx, 28, "V = " + V + " cm³") + (d ? f.text(cx, 42, "d = " + d + " g/cm³") : "");
    s.add(kap(10, w, lh1, o.c1, o.kind), kap(122, w, lh2, o.c2, o.kind), kap(232, w3, lh3, "liq3", o.kind),
      bas(50, o.a1, f.$("V1"), f.n(o.d1, o.dd1)), bas(162, o.a2, f.$("V2"), f.n(o.d2, o.dd2)),
      f.text(280, 14, FC(f, "karışım", "mixture", "Gemisch"), { halo: true }), f.text(280, 28, "V = " + f.n(o.V1 + o.V2, 0) + " cm³"),
      f.text(106, 100, "+", { size: 22 }), f.text(216, 100, "→", { size: 22 }));
    return s;
  }
  const karVars = (d1, d2, v1, v2) => ({
    V1: { values: v1 }, V2: { values: v2 }, d1, d2,
    m1: "d1 * V1", m2: "d2 * V2", m: "m1 + m2", dk: "m / (V1 + V2)", y2: "m2 / m * 100",
  });
  {
    QB.add({
      id: "yazili-madde-karisim-iki-sivi-ozkutle", subject: "fizik", topic: "madde", grade: 9, level: 2,
      aile: "ht3-karisim", type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: U("g"), answer: "m", decimals: 1,
          partial: [{ points: 1, text: L3("Her sıvının kütlesini m = d · V ile bulur.", "Finds each liquid's mass from m = d · V.", "Bestimmt die Masse jeder Flüssigkeit mit m = d · V.") }],
          text: L3("Karışımın toplam kütlesi kaç g'dır?", "What is the total mass of the mixture, in g?", "Wie groß ist die Gesamtmasse des Gemischs, in g?"),
          solution: L3("m<sub>1</sub> = d<sub>1</sub> · V<sub>1</sub> = {d1} · {V1} = {m1:1} g; m<sub>2</sub> = d<sub>2</sub> · V<sub>2</sub> = {d2} · {V2} = {m2:1} g. Toplam: {m1:1} + {m2:1} = {m:1} g.", "m<sub>1</sub> = d<sub>1</sub> · V<sub>1</sub> = {d1} · {V1} = {m1:1} g; m<sub>2</sub> = d<sub>2</sub> · V<sub>2</sub> = {d2} · {V2} = {m2:1} g. Total: {m1:1} + {m2:1} = {m:1} g.", "m<sub>1</sub> = d<sub>1</sub> · V<sub>1</sub> = {d1} · {V1} = {m1:1} g; m<sub>2</sub> = d<sub>2</sub> · V<sub>2</sub> = {d2} · {V2} = {m2:1} g. Summe: {m1:1} + {m2:1} = {m:1} g.") },
        { kind: "number", points: 3, unit: U("g/cm³"), answer: "dk", decimals: 2,
          partial: [{ points: 1, text: L3("Toplam hacmi V<sub>1</sub> + V<sub>2</sub> olarak alır.", "Takes the total volume as V<sub>1</sub> + V<sub>2</sub>.", "Nimmt das Gesamtvolumen als V<sub>1</sub> + V<sub>2</sub>.") }, { points: 1, text: L3("Özkütleyi toplam kütle / toplam hacim ile hesaplar (özkütlelerin ortalamasını almaz).", "Calculates density as total mass / total volume (not the average of the densities).", "Berechnet die Dichte als Gesamtmasse / Gesamtvolumen (nicht als Mittelwert der Dichten).") }],
          text: L3("Karışımın özkütlesi kaç g/cm³'tür?", "What is the density of the mixture, in g/cm³?", "Wie groß ist die Dichte des Gemischs, in g/cm³?"),
          solution: L3("V = {V1} + {V2} = {=V1+V2} cm³. d<sub>k</sub> = m / V = {m:1} / {=V1+V2} = {dk:2} g/cm³.", "V = {V1} + {V2} = {=V1+V2} cm³. d<sub>mix</sub> = m / V = {m:1} / {=V1+V2} = {dk:2} g/cm³.", "V = {V1} + {V2} = {=V1+V2} cm³. d<sub>Gem</sub> = m / V = {m:1} / {=V1+V2} = {dk:2} g/cm³.") },
        { kind: "number", points: 2, unit: U("%"), answer: "y2", decimals: 1,
          partial: [{ points: 1, text: L3("İkinci sıvının kütlesini toplam kütleye böler.", "Divides the second liquid's mass by the total mass.", "Teilt die Masse der zweiten Flüssigkeit durch die Gesamtmasse.") }],
          text: L3("Karışımın kütlece yüzde kaçı 2. sıvıdır?", "What percentage of the mixture's mass is the second liquid?", "Wie viel Prozent der Masse des Gemischs macht die zweite Flüssigkeit aus?"),
          solution: L3("m<sub>2</sub> / m = {m2:1} / {m:1} = {=m2/m:3}, yani %{y2:1}. (Hacimce oran {V2} / {=V1+V2} = {=V2/(V1+V2)*100:1} % ile aynı değildir.)", "m<sub>2</sub> / m = {m2:1} / {m:1} = {=m2/m:3}, i.e. {y2:1} %. (This differs from the volume fraction {V2} / {=V1+V2} = {=V2/(V1+V2)*100:1} %.)", "m<sub>2</sub> / m = {m2:1} / {m:1} = {=m2/m:3}, also {y2:1} %. (Das unterscheidet sich vom Volumenanteil {V2} / {=V1+V2} = {=V2/(V1+V2)*100:1} %.)") },
        { kind: "text", points: 3,
          text: L3("Karışımın özkütlesi neden iki sıvının özkütlesinin aritmetik ortalaması değildir? Karışımın özkütlesinin hangi sıvınınkine daha yakın çıktığını gerekçesiyle açıklayınız.", "Why is the density of the mixture not the arithmetic mean of the two densities? Explain, with reasons, which liquid's density it comes out closer to.", "Warum ist die Dichte des Gemischs nicht das arithmetische Mittel der beiden Dichten? Begründen Sie, welcher Flüssigkeit sie näher kommt."),
          model: L3("Özkütle toplam kütlenin toplam hacme oranıdır; her sıvı karışıma kendi hacmi kadar katkı yapar. Hacmi büyük olan sıvının özkütlesi sonucu daha çok belirler. Hacimler eşit olmadıkça aritmetik ortalama doğru değildir; karışımın özkütlesi her zaman iki sıvının özkütlesi arasındadır ve hacmi fazla olan sıvıya daha yakındır.", "Density is total mass divided by total volume, and each liquid contributes in proportion to its own volume. The liquid with the larger volume influences the result more. Unless the volumes are equal, the arithmetic mean is wrong; the mixture's density always lies between the two densities and is closer to that of the liquid with the larger volume.", "Dichte ist Gesamtmasse geteilt durch Gesamtvolumen, und jede Flüssigkeit trägt entsprechend ihrem Volumen bei. Die Flüssigkeit mit dem größeren Volumen bestimmt das Ergebnis stärker. Nur bei gleichen Volumina stimmt das arithmetische Mittel; die Dichte des Gemischs liegt immer zwischen den beiden Dichten und näher an der der Flüssigkeit mit dem größeren Volumen."),
          rubric: [
            { points: 1, text: L3("Özkütlenin toplam kütle / toplam hacim olduğunu belirtir.", "States that density is total mass / total volume.", "Gibt an, dass Dichte Gesamtmasse / Gesamtvolumen ist.") },
            { points: 1, text: L3("Hacmi büyük olan sıvının etkisinin daha fazla olduğunu söyler.", "Says the liquid with the larger volume has more influence.", "Sagt, dass die Flüssigkeit mit größerem Volumen mehr Einfluss hat.") },
            { points: 1, text: L3("Sonucun iki özkütle arasında, hacmi fazla olan sıvıya yakın olduğunu yazar.", "Writes that the result lies between the two densities, nearer the liquid with more volume.", "Schreibt, dass das Ergebnis zwischen den Dichten liegt, näher an der Flüssigkeit mit mehr Volumen.") },
          ] },
      ],
      scenarios: [
        { // k1 beher: etil alkol + su
          vars: karVars(0.8, 1, [100, 150, 200, 250, 300], [100, 150, 200, 250, 300]),
          where: [isInt("dk * 100")],
          figure: (v, f) => karFig(f, { kind: "beher", vmax: 300, V1: v.V1, V2: v.V2, c1: "liq2", c2: "liq", d1: 0.8, dd1: 1, d2: 1, dd2: 1,
            a1: ["etil alkol", "ethyl alcohol", "Ethanol"], a2: ["su", "water", "Wasser"] }),
          text: X((w) => w("Bir laboratuvarda {V1} cm³ etil alkol (0,8 g/cm³) ile {V2} cm³ su (1 g/cm³) bir behere dökülüp karıştırılıyor. Karışırken toplam hacmin değişmediği varsayılacaktır.",
            "In a lab, {V1} cm³ of ethyl alcohol (0.8 g/cm³) and {V2} cm³ of water (1 g/cm³) are poured into one beaker and mixed. Assume the total volume does not change on mixing.",
            "In einem Labor werden {V1} cm³ Ethanol (0,8 g/cm³) und {V2} cm³ Wasser (1 g/cm³) in ein Becherglas gegossen und gemischt. Nimm an, dass sich das Gesamtvolumen beim Mischen nicht ändert.")),
        },
        { // k2 kova: su + tuzlu su
          vars: karVars(1, 1.2, [1000, 1500, 2000, 2500, 3000], [1000, 1500, 2000, 2500, 3000]),
          where: [isInt("dk * 100")],
          figure: (v, f) => karFig(f, { kind: "kova", vmax: 3000, V1: v.V1, V2: v.V2, c1: "liq", c2: "liq3", d1: 1, dd1: 1, d2: 1.2, dd2: 1,
            a1: ["su", "water", "Wasser"], a2: ["tuzlu su", "brine", "Salzlake"] }),
          text: X((w) => w("Bir turşu kurma atölyesinde kovaya önce {V1} cm³ su (1 g/cm³), sonra {V2} cm³ tuzlu su (1,2 g/cm³) boşaltılıp karıştırılıyor. Toplam hacmin değişmediği varsayılacaktır.",
            "In a pickling workshop, {V1} cm³ of water (1 g/cm³) and then {V2} cm³ of brine (1.2 g/cm³) are emptied into a bucket and stirred. Assume the total volume does not change.",
            "In einer Einlegerei werden erst {V1} cm³ Wasser (1 g/cm³), dann {V2} cm³ Salzlake (1,2 g/cm³) in einen Eimer gegossen und verrührt. Nimm an, dass sich das Gesamtvolumen nicht ändert.")),
        },
        { // k3 tüp: gliserin + su
          vars: karVars(1.25, 1, [20, 30, 40, 50, 60], [20, 30, 40, 50, 60]),
          where: [isInt("dk * 100")],
          figure: (v, f) => karFig(f, { kind: "akvaryum", vmax: 60, V1: v.V1, V2: v.V2, c1: "liq3", c2: "liq", d1: 1.25, dd1: 2, d2: 1, dd2: 1,
            a1: ["gliserin", "glycerine", "Glycerin"], a2: ["su", "water", "Wasser"] }),
          text: X((w) => w("Bir eczacı el losyonu hazırlarken {V1} cm³ gliserini (1,25 g/cm³) {V2} cm³ saf suyla (1 g/cm³) bir cam kapta karıştırıyor. Karışımın hacminin, hacimlerin toplamına eşit olduğu varsayılacaktır.",
            "A pharmacist preparing a hand lotion mixes {V1} cm³ of glycerine (1.25 g/cm³) with {V2} cm³ of pure water (1 g/cm³) in a glass jar. Assume the mixture's volume equals the sum of the volumes.",
            "Beim Herstellen einer Handlotion mischt eine Apothekerin {V1} cm³ Glycerin (1,25 g/cm³) mit {V2} cm³ reinem Wasser (1 g/cm³) in einem Glasbehälter. Nimm an, dass das Volumen des Gemischs gleich der Summe der Volumina ist.")),
        },
        { // k4 kova: meyve nektarı + su
          vars: karVars(1.05, 1, [100, 200, 300, 400], [100, 200, 300, 400]),
          where: [isInt("dk * 100")],
          figure: (v, f) => karFig(f, { kind: "kova", vmax: 400, V1: v.V1, V2: v.V2, c1: "liq3", c2: "liq", d1: 1.05, dd1: 2, d2: 1, dd2: 1,
            a1: ["nektar", "nectar", "Nektar"], a2: ["su", "water", "Wasser"] }),
          text: X((w) => w("Bir kafede {V1} cm³ meyve nektarı (1,05 g/cm³) ile {V2} cm³ su (1 g/cm³) sürahide karıştırılıyor. Toplam hacmin değişmediği varsayılacaktır.",
            "In a café, {V1} cm³ of fruit nectar (1.05 g/cm³) and {V2} cm³ of water (1 g/cm³) are mixed in a pitcher. Assume the total volume does not change.",
            "In einem Café werden {V1} cm³ Fruchtnektar (1,05 g/cm³) und {V2} cm³ Wasser (1 g/cm³) in einer Karaffe gemischt. Nimm an, dass sich das Gesamtvolumen nicht ändert.")),
        },
        { // k5 beher: alkol + gliserin
          vars: karVars(0.8, 1.25, [100, 150, 200, 250, 300], [100, 150, 200, 250, 300]),
          where: [isInt("dk * 100")],
          figure: (v, f) => karFig(f, { kind: "beher", vmax: 300, V1: v.V1, V2: v.V2, c1: "liq2", c2: "liq3", d1: 0.8, dd1: 1, d2: 1.25, dd2: 2,
            a1: ["alkol", "alcohol", "Alkohol"], a2: ["gliserin", "glycerine", "Glycerin"] }),
          text: X((w) => w("Bir kozmetik laboratuvarında {V1} cm³ alkol (0,8 g/cm³) ile {V2} cm³ gliserin (1,25 g/cm³) bir behere konup karıştırılıyor. Toplam hacmin değişmediği varsayılacaktır.",
            "In a cosmetics lab, {V1} cm³ of alcohol (0.8 g/cm³) and {V2} cm³ of glycerine (1.25 g/cm³) are put in a beaker and mixed. Assume the total volume does not change.",
            "In einem Kosmetiklabor werden {V1} cm³ Alkohol (0,8 g/cm³) und {V2} cm³ Glycerin (1,25 g/cm³) in ein Becherglas gegeben und gemischt. Nimm an, dass sich das Gesamtvolumen nicht ändert.")),
        },
      ],
    });
  }
})();
