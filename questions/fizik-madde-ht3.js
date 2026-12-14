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
  // ======================= 9 · madde · grafik =======================
  // m–V grafiği: K ve L doğruları; yalnız birer ölçüm noktası eksenlere kesikli çizgiyle gösterilir. Sağda iki örnek parça.
  function grFig(f, o) {
    const s = f.svg(340, 160), gx = 36, gy = 24, gw = 150, gh = 108;
    const X = (t) => gx + (t / o.xmax) * gw, Y = (m) => gy + gh - (m / o.ymax) * gh;
    const hat = (d, cls) => { const t = Math.min(o.xmax, o.ymax / d); return f.polyline([[X(0), Y(0)], [X(t), Y(d * t)]], cls); };
    s.add(f.graph({ x: gx, y: gy, w: gw, h: gh, xmax: o.xmax, ymax: o.ymax, xticks: [], yticks: [], xLabel: "V (cm³)", yLabel: "m (g)", pts: [[0, 0], [0, 0]] }));
    s.add(hat(o.dK, "plot"), hat(o.dL, "ln thick"));
    [[o.VK, o.mK, "K"], [o.VL, o.mL, "L"]].forEach(([V, m, ad]) => {
      s.add(f.dashed(X(V), Y(m), X(V), Y(0)), f.dashed(X(0), Y(m), X(V), Y(m)), f.dot(X(V), Y(m)),
        f.text(X(V), Y(0) + 11, f.n(V, 0), { cls: "mut" }), f.text(gx - 5, Y(m), f.n(m, o.mdec || 0), { cls: "mut", a: "end" }));
    });
    // etiketler çizgilerin uç noktalarında
    const uc = (d) => { const t = Math.min(o.xmax, o.ymax / d); return [X(t), Y(d * t)]; };
    const [kx, ky] = uc(o.dK), [lx, ly] = uc(o.dL);
    s.add(f.text(kx + 7, ky, "K", { halo: true, a: "start" }), f.text(lx + 7, ly, "L", { halo: true, a: "start" }));
    [[o.VK, o.k1, "K", 40], [o.VL, o.k2, "L", 114]].forEach(([V, ob, ad, cy]) => {
      const z = 20 + 20 * Math.cbrt(V / o.xmax), cx = 292;
      if (ob.kap) s.add(f.kapSivi(cx - 22, cy - 28, 44, 56, 8 + 40 * V / o.xmax, { kind: "beher", cls: ob.cls }));
      else s.add(f.cisimSekli(cx, cy, z, z, ob.kind, { et: ad }));
      s.add(f.text(cx, cy + 36, (ob.kap ? ad + " – " : "") + FC(f, ...ob.ad), { halo: true }));
    });
    return s;
  }
  const grVars = (dK, dL, vk, vl, v0, xmax, ymax) => ({
    VK: { values: vk }, VL: { values: vl }, V0: { values: v0 }, dK, dL, mK: "dK * VK", mL: "dL * VL", m0: "dL * V0",
    xm: xmax, ym: ymax,
  });
  const grWhere = (xmax, ymax) => ["abs(VK - VL) >= " + 0.14 * xmax, "abs(mK - mL) >= " + 0.14 * ymax];
  {
    QB.add({
      id: "yazili-madde-kutle-hacim-grafigi-iki-madde", subject: "fizik", topic: "madde", grade: 9, level: 1,
      aile: "ht3-grafik", type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: U("g/cm³"), answer: "dK", decimals: 2,
          partial: [{ points: 1, text: L3("Grafikten K için bir (V, m) çifti okur.", "Reads a (V, m) pair for K from the graph.", "Liest ein (V, m)-Paar für K aus dem Diagramm ab.") }],
          text: L3("K maddesinin özkütlesi kaç g/cm³'tür?", "What is the density of material K, in g/cm³?", "Wie groß ist die Dichte des Stoffs K, in g/cm³?"),
          solution: L3("Grafikten K için V = {VK} cm³ iken m = {mK:1} g okunur. d<sub>K</sub> = m / V = {mK:1} / {VK} = {dK:2} g/cm³.", "From the graph, K has m = {mK:1} g at V = {VK} cm³. d<sub>K</sub> = m / V = {mK:1} / {VK} = {dK:2} g/cm³.", "Aus dem Diagramm: K hat bei V = {VK} cm³ eine Masse von m = {mK:1} g. d<sub>K</sub> = m / V = {mK:1} / {VK} = {dK:2} g/cm³.") },
        { kind: "number", points: 2, unit: U("g/cm³"), answer: "dL", decimals: 2,
          partial: [{ points: 1, text: L3("Grafikten L için bir (V, m) çifti okur.", "Reads a (V, m) pair for L from the graph.", "Liest ein (V, m)-Paar für L aus dem Diagramm ab.") }],
          text: L3("L maddesinin özkütlesi kaç g/cm³'tür?", "What is the density of material L, in g/cm³?", "Wie groß ist die Dichte des Stoffs L, in g/cm³?"),
          solution: L3("L için V = {VL} cm³ iken m = {mL:1} g okunur. d<sub>L</sub> = {mL:1} / {VL} = {dL:2} g/cm³.", "For L, m = {mL:1} g at V = {VL} cm³. d<sub>L</sub> = {mL:1} / {VL} = {dL:2} g/cm³.", "Für L gilt m = {mL:1} g bei V = {VL} cm³. d<sub>L</sub> = {mL:1} / {VL} = {dL:2} g/cm³.") },
        { kind: "number", points: 2, unit: U("g"), answer: "m0", decimals: 1,
          partial: [{ points: 1, text: L3("Doğrunun orijinden geçtiğini, m = d · V bağıntısının geçerli olduğunu belirtir.", "States that the line passes through the origin, so m = d · V holds.", "Stellt fest, dass die Gerade durch den Ursprung geht und m = d · V gilt.") }],
          text: L3("L maddesinden yapılmış, hacmi {V0} cm³ olan bir parçanın kütlesi kaç g'dır? (Bu hacim grafiğin dışındadır.)", "What is the mass of a piece made of material L with a volume of {V0} cm³? (This volume is beyond the graph.)", "Wie groß ist die Masse eines Stücks aus Stoff L mit {V0} cm³ Volumen? (Dieses Volumen liegt außerhalb des Diagramms.)"),
          solution: L3("Özkütle maddeye özgüdür, doğru orijinden geçer: m = d<sub>L</sub> · V = {dL:2} · {V0} = {m0:1} g.", "Density is a property of the material and the line passes through the origin: m = d<sub>L</sub> · V = {dL:2} · {V0} = {m0:1} g.", "Dichte ist eine Stoffeigenschaft, die Gerade geht durch den Ursprung: m = d<sub>L</sub> · V = {dL:2} · {V0} = {m0:1} g.") },
        { kind: "text", points: 3,
          text: L3("Hesap yapmadan yalnız grafiğe bakarak hangi maddenin özkütlesinin daha büyük olduğunu nasıl anlarsınız? K ve L'den eşit kütlede parçalar alınırsa hangisinin hacmi daha büyük olur? Gerekçelendiriniz.", "Without calculating, how can you tell from the graph alone which material has the larger density? If pieces of equal mass are taken from K and L, which has the larger volume? Give reasons.", "Woran erkennen Sie ohne Rechnung allein am Diagramm, welcher Stoff die größere Dichte hat? Wenn von K und L Stücke gleicher Masse genommen werden, welches hat das größere Volumen? Begründen Sie."),
          model: L3("m–V grafiğinde doğrunun eğimi m / V = d özkütleyi verir; eğimi (dikliği) büyük olan doğru özkütlesi büyük olan maddenindir, çünkü aynı hacimde daha fazla kütle taşır. Eşit kütlede parça alınırsa özkütlesi küçük olan madde aynı kütleyi daha büyük hacimde barındırır (V = m / d); yani özkütlesi küçük olan maddenin parçasının hacmi büyüktür.", "In an m–V graph, the slope m / V equals the density d; the steeper line belongs to the material with the larger density, since it has more mass in the same volume. For equal masses, the material with the smaller density occupies the larger volume (V = m / d); so the piece of the less dense material has the larger volume.", "Im m–V-Diagramm ist die Steigung m / V gleich der Dichte d; die steilere Gerade gehört zum Stoff mit größerer Dichte, da er bei gleichem Volumen mehr Masse hat. Bei gleicher Masse nimmt der Stoff mit kleinerer Dichte das größere Volumen ein (V = m / d); das Stück des weniger dichten Stoffs hat also das größere Volumen."),
          rubric: [
            { points: 1, text: L3("Eğimin m / V = özkütle olduğunu söyler.", "Says the slope is m / V = density.", "Sagt, dass die Steigung m / V = Dichte ist.") },
            { points: 1, text: L3("Eğimi (dikliği) büyük doğruyu özkütlesi büyük madde olarak seçer.", "Chooses the steeper line as the denser material.", "Wählt die steilere Gerade als den dichteren Stoff.") },
            { points: 1, text: L3("Eşit kütlede özkütlesi küçük olanın hacminin büyük olduğunu V = m / d ile gerekçelendirir.", "Justifies with V = m / d that at equal mass the less dense material has the larger volume.", "Begründet mit V = m / d, dass bei gleicher Masse der weniger dichte Stoff das größere Volumen hat.") },
          ] },
      ],
      scenarios: [
        { // k1 alüminyum ve demir küp
          vars: grVars(2.7, 7.8, [10, 20, 30], [10, 20, 30, 40], [60, 70, 80, 90], 50, 330), where: grWhere(50, 330),
          figure: (v, f) => grFig(f, { xmax: 50, ymax: 330, VK: v.VK, VL: v.VL, mK: v.mK, mL: v.mL, dK: 2.7, dL: 7.8, k1: { kind: "blok", ad: ["alüminyum", "aluminium", "Aluminium"] }, k2: { kind: "blok", ad: ["demir", "iron", "Eisen"] } }),
          text: X((w) => w("Bir atölyede aynı biçimde iki küp, alüminyum (K) ve demirden (L) kesiliyor. Şekilde iki maddenin kütle–hacim grafiği ve her maddeden birer ölçüm noktası gösterilmiştir.",
            "In a workshop two cubes are cut from aluminium (K) and from iron (L). The figure shows the mass–volume graph of the two materials with one measured point for each.",
            "In einer Werkstatt werden zwei Würfel aus Aluminium (K) und aus Eisen (L) geschnitten. Die Abbildung zeigt das Masse-Volumen-Diagramm beider Stoffe mit je einem Messpunkt.")),
        },
        { // k2 iki sıvı: alkol ve gliserin
          vars: grVars(0.8, 1.25, [20, 40, 60, 80], [20, 40, 60, 80], [150, 200, 250, 300], 100, 125), where: grWhere(100, 125),
          figure: (v, f) => grFig(f, { xmax: 100, ymax: 125, VK: v.VK, VL: v.VL, mK: v.mK, mL: v.mL, dK: 0.8, dL: 1.25, k1: { kap: true, cls: "liq2", ad: ["alkol", "alcohol", "Alkohol"] }, k2: { kap: true, cls: "liq3", ad: ["gliserin", "glycerine", "Glycerin"] } }),
          text: X((w) => w("Bir kimya laboratuvarında alkol (K) ve gliserinin (L) farklı hacimli örnekleri ölçü silindirleriyle ölçülüp tartılıyor. Şekilde iki sıvının kütle–hacim grafiği ve her sıvıdan birer ölçüm noktası gösterilmiştir.",
            "In a chemistry lab, samples of different volumes of alcohol (K) and glycerine (L) are measured in cylinders and weighed. The figure shows the mass–volume graph of the two liquids with one measured point for each.",
            "In einem Chemielabor werden Proben von Alkohol (K) und Glycerin (L) mit unterschiedlichem Volumen im Messzylinder gemessen und gewogen. Die Abbildung zeigt das Masse-Volumen-Diagramm beider Flüssigkeiten mit je einem Messpunkt.")),
        },
        { // k3 odun ve buz
          vars: grVars(0.6, 0.9, [50, 100, 150, 200], [50, 100, 150, 200], [300, 400, 500, 600], 250, 225), where: grWhere(250, 225),
          figure: (v, f) => grFig(f, { xmax: 250, ymax: 225, VK: v.VK, VL: v.VL, mK: v.mK, mL: v.mL, dK: 0.6, dL: 0.9, k1: { kind: "blok", ad: ["çam odunu", "pine wood", "Kiefernholz"] }, k2: { kind: "blok", ad: ["buz", "ice", "Eis"] } }),
          text: X((w) => w("Bir öğrenci çam odunundan (K) ve buzdan (L) farklı boyutlarda küp parçalar hazırlayıp kütlelerini ölçüyor. Şekilde iki maddenin kütle–hacim grafiği ve her maddeden birer ölçüm noktası gösterilmiştir.",
            "A student prepares cube pieces of different sizes from pine wood (K) and from ice (L) and measures their masses. The figure shows the mass–volume graph of the two materials with one measured point for each.",
            "Eine Schülerin stellt aus Kiefernholz (K) und aus Eis (L) Würfel unterschiedlicher Größe her und misst ihre Massen. Die Abbildung zeigt das Masse-Volumen-Diagramm beider Stoffe mit je einem Messpunkt.")),
        },
        { // k4 bakır ve kurşun
          vars: grVars(8.9, 11.3, [10, 20, 30, 40], [10, 20, 30, 40], [50, 60, 70, 80], 50, 600), where: grWhere(50, 600).concat(["abs(mK - mL) >= 80"]),
          figure: (v, f) => grFig(f, { xmax: 50, ymax: 600, VK: v.VK, VL: v.VL, mK: v.mK, mL: v.mL, dK: 8.9, dL: 11.3, k1: { kind: "kure", ad: ["bakır", "copper", "Kupfer"] }, k2: { kind: "kure", ad: ["kurşun", "lead", "Blei"] } }),
          text: X((w) => w("Bir balıkçı, oltası için bakır (K) ve kurşun (L) bilyelerden iğne ağırlığı yapacak. Şekilde iki metalin kütle–hacim grafiği ve her metalden birer ölçüm noktası gösterilmiştir.",
            "An angler wants to make sinkers for a fishing line from copper (K) and lead (L) balls. The figure shows the mass–volume graph of the two metals with one measured point for each.",
            "Ein Angler will Senkblei für seine Angelschnur aus Kupfer- (K) und Bleikugeln (L) herstellen. Die Abbildung zeigt das Masse-Volumen-Diagramm beider Metalle mit je einem Messpunkt.")),
        },
        { // k5 PVC ve polietilen
          vars: grVars(1.4, 0.95, [20, 40, 60, 80], [20, 40, 60, 80], [150, 200, 250, 300], 100, 140), where: grWhere(100, 140),
          figure: (v, f) => grFig(f, { xmax: 100, ymax: 140, mdec: 1, VK: v.VK, VL: v.VL, mK: v.mK, mL: v.mL, dK: 1.4, dL: 0.95, k1: { kind: "silindir", ad: ["PVC boru", "PVC pipe", "PVC-Rohr"] }, k2: { kind: "silindir", ad: ["PE boru", "PE pipe", "PE-Rohr"] } }),
          text: X((w) => w("Bir tesisatçı iki plastik boru çeşidini, PVC (K) ve polietilen (L), karşılaştırıyor. Şekilde iki plastiğin kütle–hacim grafiği ve her plastikten birer ölçüm noktası gösterilmiştir.",
            "A plumber compares two types of plastic pipe, PVC (K) and polyethylene (L). The figure shows the mass–volume graph of the two plastics with one measured point for each.",
            "Ein Installateur vergleicht zwei Kunststoffrohre, PVC (K) und Polyethylen (L). Die Abbildung zeigt das Masse-Volumen-Diagramm beider Kunststoffe mit je einem Messpunkt.")),
        },
      ],
    });
  }
})();
