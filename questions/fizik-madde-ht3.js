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
  // ======================= 9 · madde · kovuk =======================
  // kesit çizimi: dışı ölçekli, kovuk kesikli (boyutu sabit oranda: gerçek boşluk hacmi şekilde gösterilmez); sağda malzeme bilgisi
  function kovFig(f, o) {
    const s = f.svg(340, 150), yT = 112;
    const bilgi = [FC(f, ...o.ad), "m = " + f.$("m") + " g", "d = " + f.n(o.d, 1) + " g/cm³"];
    bilgi.forEach((t, i) => s.add(f.text(262, 44 + 22 * i, t, i === 0 ? { halo: true } : {})));
    if (o.sekil === "kup" || o.sekil === "prizma") {
      const w = o.sekil === "kup" ? 24 + 5 * o.a : 14 + 2.6 * o.a, h = o.sekil === "kup" ? w : 14 + 4.5 * o.c, x = 70;
      s.add(f.prizma(x, yT, w, h, { bos: Math.min(w, h) * 0.5 }), f.dimH(x, x + w, yT + 12, "a = " + f.$("a") + " cm", true));
      if (o.sekil === "prizma") s.add(f.dimV(x - 8, yT - h, yT, "", true), f.text(x - 14, yT - h / 2, "c = " + f.$("c") + " cm", { cls: "mut", a: "end" }), f.text(x + w * 1.15 + 4, yT - h - w * 0.3 - 8, "b = " + f.$("b") + " cm", { cls: "mut", a: "start" }));
    } else if (o.sekil === "kure") {
      const R = 12 + 6 * o.R, cx = 120, cy = 62;
      s.add(f.cisimSekli(cx, cy, 2 * R, 2 * R, "kure"), f.circle(cx, cy, R * 0.5, "ghost"), f.line(cx, cy, cx + R, cy, "thin"), f.dot(cx, cy, 2), f.text(cx, cy + R + 12, "R = " + f.$("R") + " cm", { cls: "mut" }));
    } else {
      const w = 20 + 6 * o.D, h = 20 + 3 * o.h, x = 150 - w / 2;
      s.add(f.cisimSekli(150, yT - h / 2, w, h, "silindir"), f.rect(x + w * 0.25, yT - h * 0.8, w * 0.5, h * 0.55, "ghost"), f.dimH(x, x + w, yT + 12, "D = " + f.$("D") + " cm", true), f.dimV(x - 8, yT - h, yT, "", true), f.text(x - 14, yT - h / 2, "h = " + f.$("h") + " cm", { cls: "mut", a: "end" }));
    }
    s.add(f.text(262, 112, FC(f, "içi boş (kesikli)", "hollow (dashed)", "hohl (gestrichelt)"), { cls: "mut" }));
    return s;
  }
  const kovParts = [
    { kind: "number", points: 2, unit: U("cm³"), answer: "Vd", decimals: 0,
      partial: [{ points: 1, text: L3("Cismin biçimine uygun hacim formülünü yazar.", "Writes the volume formula for the shape of the body.", "Schreibt die Volumenformel für die Form des Körpers.") }],
      text: L3("Cismin dış hacmi (boşluk dahil) kaç cm³'tür?", "What is the outer volume of the body (cavity included), in cm³?", "Wie groß ist das äußere Volumen des Körpers (Hohlraum eingeschlossen), in cm³?"),
      solution: L3("V = {Vd} cm³.", "V = {Vd} cm³.", "V = {Vd} cm³.") },
    { kind: "number", points: 3, unit: U("cm³"), answer: "vb", decimals: 0,
      partial: [{ points: 1, text: L3("Malzemenin hacmini V = m / d ile bulur.", "Finds the volume of the material from V = m / d.", "Bestimmt das Materialvolumen mit V = m / d.") }, { points: 1, text: L3("Boşluk hacmini dış hacimden malzeme hacmini çıkararak bulur.", "Finds the cavity by subtracting the material volume from the outer volume.", "Bestimmt den Hohlraum als Differenz von Außen- und Materialvolumen.") }],
      text: L3("Cismin içindeki boşluğun hacmi kaç cm³'tür?", "What is the volume of the cavity inside the body, in cm³?", "Wie groß ist das Volumen des Hohlraums im Körper, in cm³?"),
      solution: L3("Malzemenin hacmi V<sub>m</sub> = m / d = {m:1} / {d:1} = {=m/d:0} cm³. Boşluk: V<sub>b</sub> = V<sub>dış</sub> − V<sub>m</sub> = {Vd} − {=m/d:0} = {vb} cm³.", "Material volume V<sub>m</sub> = m / d = {m:1} / {d:1} = {=m/d:0} cm³. Cavity: V<sub>c</sub> = V<sub>outer</sub> − V<sub>m</sub> = {Vd} − {=m/d:0} = {vb} cm³.", "Materialvolumen V<sub>M</sub> = m / d = {m:1} / {d:1} = {=m/d:0} cm³. Hohlraum: V<sub>H</sub> = V<sub>außen</sub> − V<sub>M</sub> = {Vd} − {=m/d:0} = {vb} cm³.") },
    { kind: "number", points: 2, unit: U("g/cm³"), answer: "dort", decimals: 2,
      partial: [{ points: 1, text: L3("Ortalama özkütleyi toplam kütle / dış hacim ile hesaplar.", "Calculates the mean density as total mass / outer volume.", "Berechnet die mittlere Dichte als Gesamtmasse / Außenvolumen.") }],
      text: L3("Cismin ortalama özkütlesi (kütle / dış hacim) kaç g/cm³'tür?", "What is the mean density of the body (mass / outer volume), in g/cm³?", "Wie groß ist die mittlere Dichte des Körpers (Masse / Außenvolumen), in g/cm³?"),
      solution: L3("d<sub>ort</sub> = m / V<sub>dış</sub> = {m:1} / {Vd} = {dort:2} g/cm³; bu, malzemenin özkütlesi {d:1} g/cm³'ten küçüktür.", "d<sub>mean</sub> = m / V<sub>outer</sub> = {m:1} / {Vd} = {dort:2} g/cm³; this is smaller than the material's density of {d:1} g/cm³.", "d<sub>mittel</sub> = m / V<sub>außen</sub> = {m:1} / {Vd} = {dort:2} g/cm³; das ist kleiner als die Materialdichte von {d:1} g/cm³.") },
    { kind: "text", points: 3,
      text: L3("Çelikten yapılmış gemiler çeliğin özkütlesi sudan çok büyük olduğu hâlde neden batmaz? Ortalama özkütle ve boşluk kavramlarıyla açıklayınız.", "Why do ships made of steel not sink although steel is much denser than water? Explain with the ideas of mean density and cavity.", "Warum gehen Schiffe aus Stahl nicht unter, obwohl Stahl viel dichter als Wasser ist? Erklären Sie mit den Begriffen mittlere Dichte und Hohlraum."),
      model: L3("Geminin batıp batmayacağını malzemenin özkütlesi değil, tüm geminin (içindeki hava boşluklarıyla birlikte) ortalama özkütlesi belirler. Gövde içi boş yapıldığı için dış hacim, yani yer değiştiren su hacmi büyür; kütle aynı kalırken ortalama özkütle (m / V<sub>dış</sub>) suyunkinden küçük olur. Kaldırma kuvveti ağırlığa eşit olunca gemi yüzer. Çeliğin kendi özkütlesi değişmez.", "Whether a ship sinks depends not on the density of the material but on the mean density of the whole ship (including its air-filled cavities). Because the hull is hollow, the outer volume, and so the volume of displaced water, becomes large; with the same mass, the mean density (m / V<sub>outer</sub>) falls below that of water. The ship floats when the buoyant force equals its weight. The steel's own density does not change.", "Ob ein Schiff sinkt, hängt nicht von der Dichte des Materials ab, sondern von der mittleren Dichte des ganzen Schiffs (mit den luftgefüllten Hohlräumen). Da der Rumpf hohl ist, wird das Außenvolumen und damit das verdrängte Wasservolumen groß; bei gleicher Masse sinkt die mittlere Dichte (m / V<sub>außen</sub>) unter die des Wassers. Das Schiff schwimmt, wenn der Auftrieb gleich dem Gewicht ist. Die Dichte des Stahls selbst ändert sich nicht."),
      rubric: [
        { points: 1, text: L3("Batma/yüzmeyi ortalama özkütle (toplam kütle / dış hacim) ile ilişkilendirir.", "Links sinking/floating to the mean density (total mass / outer volume).", "Verknüpft Sinken/Schwimmen mit der mittleren Dichte (Gesamtmasse / Außenvolumen).") },
        { points: 1, text: L3("İçi boş gövdenin dış hacmi ve yer değiştiren su hacmini artırdığını belirtir.", "States that the hollow hull increases the outer volume and the displaced water.", "Gibt an, dass der hohle Rumpf das Außenvolumen und das verdrängte Wasser vergrößert.") },
        { points: 1, text: L3("Ortalama özkütle sudan küçükse (kaldırma = ağırlık) gemi yüzer sonucuna varır.", "Concludes that the ship floats if the mean density is below water's (buoyancy = weight).", "Schließt, dass das Schiff schwimmt, wenn die mittlere Dichte unter der des Wassers liegt (Auftrieb = Gewicht).") },
      ] },
  ];
  // Vd ifadesi çözümde kurguya özel; parts kopyalanıp ilk maddenin çözümü yazılır
  const kovP = (vd3) => kovParts.map((p, i) => i === 0 ? { ...p, solution: vd3 } : p);
  const kovVars = (d, dims, Vd, pcs) => ({ ...dims, d, Vd, pc: { values: pcs }, vb: "Vd * pc / 100", m: "d * (Vd - vb)", dort: "m / Vd" });
  {
    QB.add({
      id: "yazili-madde-kovuklu-cisim-bosluk-hacmi", subject: "fizik", topic: "madde", grade: 9, level: 3,
      aile: "ht3-kovuk", type: "yazili",
      parts: kovParts,
      scenarios: [
        { // k1 dökme demir küp
          vars: kovVars(7.8, { a: { values: [4, 5, 6, 8, 10] } }, "a^3", [25, 40, 50, 60]), where: [isInt("vb")],
          parts: kovP(L3("Küpün hacmi V = a³ = {a}³ = {Vd} cm³.", "The cube's volume is V = a³ = {a}³ = {Vd} cm³.", "Das Volumen des Würfels beträgt V = a³ = {a}³ = {Vd} cm³.")),
          figure: (v, f) => kovFig(f, { sekil: "kup", a: v.a, d: 7.8, ad: ["dökme demir", "cast iron", "Gusseisen"] }),
          text: X((w) => w("Bir dökümhanede, kenar uzunluğu {a} cm olan küp biçimli bir dökme demir ağırlık içi boş olarak dökülüyor. Ağırlığın kütlesi {m:1} g ölçülüyor; demirin özkütlesi şekilde verilmiştir.",
            "In a foundry, a cube-shaped cast-iron weight with an edge of {a} cm is cast with a hollow inside. Its mass is measured as {m:1} g; the density of the iron is given in the figure.",
            "In einer Gießerei wird ein würfelförmiges Gusseisengewicht mit {a} cm Kantenlänge hohl gegossen. Seine Masse beträgt {m:1} g; die Dichte des Eisens ist in der Abbildung angegeben.")),
        },
        { // k2 bakır küre
          vars: kovVars(8.9, { R: { values: [3, 4, 5, 6] } }, "4 * R^3", [20, 25, 40, 50]), where: [isInt("vb")],
          parts: kovP(L3("Kürenin hacmi V = 4πR³/3 = 4 · 3 · {R}³ / 3 = {Vd} cm³ (π = 3).", "The sphere's volume is V = 4πR³/3 = 4 · 3 · {R}³ / 3 = {Vd} cm³ (π = 3).", "Das Kugelvolumen beträgt V = 4πR³/3 = 4 · 3 · {R}³ / 3 = {Vd} cm³ (π = 3).")),
          figure: (v, f) => kovFig(f, { sekil: "kure", R: v.R, d: 8.9, ad: ["bakır", "copper", "Kupfer"] }),
          text: X((w) => w("Bir sanatçı, yarıçapı {R} cm olan küre biçimli içi boş bir bakır çan topu döküyor. Topun kütlesi {m:1} g ölçülüyor; bakırın özkütlesi şekilde verilmiştir. (π = 3)",
            "An artist casts a hollow sphere-shaped copper bell ball of radius {R} cm. Its mass is measured as {m:1} g; the density of copper is given in the figure. (π = 3)",
            "Ein Künstler gießt eine hohle kugelförmige Kupferglocke mit {R} cm Radius. Ihre Masse beträgt {m:1} g; die Dichte von Kupfer ist in der Abbildung angegeben. (π = 3)")),
        },
        { // k3 alüminyum silindir kutu
          vars: kovVars(2.7, { D: { values: [6, 8, 10, 12] }, h: { values: [10, 15, 20] } }, "3 * (D / 2)^2 * h", [40, 50, 60, 75]), where: [isInt("vb")],
          parts: kovP(L3("Silindirin hacmi V = πr²h = 3 · ({=D/2})² · {h} = {Vd} cm³ (r = D / 2 = {=D/2} cm, π = 3).", "The cylinder's volume is V = πr²h = 3 · ({=D/2})² · {h} = {Vd} cm³ (r = D / 2 = {=D/2} cm, π = 3).", "Das Zylindervolumen beträgt V = πr²h = 3 · ({=D/2})² · {h} = {Vd} cm³ (r = D / 2 = {=D/2} cm, π = 3).")),
          figure: (v, f) => kovFig(f, { sekil: "silindir", D: v.D, h: v.h, d: 2.7, ad: ["alüminyum", "aluminium", "Aluminium"] }),
          text: X((w) => w("Kapalı silindir biçimli içi boş bir alüminyum kutunun taban çapı {D} cm, yüksekliği {h} cm'dir. Kutunun kütlesi {m:1} g ölçülüyor; alüminyumun özkütlesi şekilde verilmiştir. (π = 3)",
            "A closed, hollow, cylinder-shaped aluminium box has a base diameter of {D} cm and a height of {h} cm. Its mass is measured as {m:1} g; the density of aluminium is given in the figure. (π = 3)",
            "Eine geschlossene, hohle, zylinderförmige Aluminiumdose hat einen Grunddurchmesser von {D} cm und eine Höhe von {h} cm. Ihre Masse beträgt {m:1} g; die Dichte von Aluminium ist in der Abbildung angegeben. (π = 3)")),
        },
        { // k4 delikli tuğla
          vars: kovVars(1.8, { a: { values: [20, 24, 25] }, b: { values: [10, 12] }, c: { values: [6, 8] } }, "a * b * c", [20, 25, 30, 40]), where: [isInt("vb")],
          parts: kovP(L3("Tuğlanın hacmi V = a · b · c = {a} · {b} · {c} = {Vd} cm³.", "The brick's volume is V = a · b · c = {a} · {b} · {c} = {Vd} cm³.", "Das Ziegelvolumen beträgt V = a · b · c = {a} · {b} · {c} = {Vd} cm³.")),
          figure: (v, f) => kovFig(f, { sekil: "prizma", a: v.a, b: v.b, c: v.c, d: 1.8, ad: ["pişmiş kil", "fired clay", "gebrannter Ton"] }),
          text: X((w) => w("Bir tuğla fabrikasında hafif yapı için içinde boşluklar bulunan dikdörtgen prizma biçimli bir tuğla üretiliyor; boyutları {a} cm × {b} cm × {c} cm'dir. Tuğlanın kütlesi {m:1} g ölçülüyor; pişmiş kilin özkütlesi şekilde verilmiştir.",
            "A brick factory produces a rectangular-prism brick with voids inside for lightweight construction; its dimensions are {a} cm × {b} cm × {c} cm. Its mass is measured as {m:1} g; the density of fired clay is given in the figure.",
            "Eine Ziegelei stellt für leichtes Bauen einen quaderförmigen Ziegel mit Hohlräumen her; seine Maße betragen {a} cm × {b} cm × {c} cm. Seine Masse beträgt {m:1} g; die Dichte des gebrannten Tons ist in der Abbildung angegeben.")),
        },
        { // k5 çelik şamandıra
          vars: kovVars(7.8, { R: { values: [5, 6, 8] } }, "4 * R^3", [80, 85, 90]), where: [isInt("vb")],
          parts: kovP(L3("Kürenin hacmi V = 4πR³/3 = 4 · 3 · {R}³ / 3 = {Vd} cm³ (π = 3).", "The sphere's volume is V = 4πR³/3 = 4 · 3 · {R}³ / 3 = {Vd} cm³ (π = 3).", "Das Kugelvolumen beträgt V = 4πR³/3 = 4 · 3 · {R}³ / 3 = {Vd} cm³ (π = 3).")),
          figure: (v, f) => kovFig(f, { sekil: "kure", R: v.R, d: 7.8, ad: ["çelik", "steel", "Stahl"] }),
          text: X((w) => w("Limanda kullanılan, yarıçapı {R} cm olan küre biçimli içi boş bir çelik şamandıranın kütlesi {m:1} g ölçülüyor; çeliğin özkütlesi şekilde verilmiştir. (π = 3)",
            "A hollow sphere-shaped steel buoy of radius {R} cm used in a harbour has a measured mass of {m:1} g; the density of steel is given in the figure. (π = 3)",
            "Eine hohle kugelförmige Stahlboje mit {R} cm Radius aus einem Hafen hat eine gemessene Masse von {m:1} g; die Dichte von Stahl ist in der Abbildung angegeben. (π = 3)")),
        },
      ],
    });
  }
  // ======================= 9 · madde · olcek =======================
  // aynı biçimli iki cisim: küçük (1×) ve büyük (k×); boyutlar her doğrultuda k katı ölçekli çizilir, ground üstünde.
  const OLC_KIND = { kutuk: [3, 36], kiris: [3.5, 30], govde: [0.4, 90], kisi: [0, 90], kule: [0.5, 90] };
  function olcFig(f, o) {
    const s = f.svg(340, 150), yb = 118, [asp, HL] = OLC_KIND[o.sekil];
    const ciz = (cx, h) => {
      if (o.sekil === "kisi") return f.kisi(cx, yb, h, 1);
      const w = asp * h;
      return f.cisimSekli(cx, yb - h / 2, w, h, o.sekil === "kutuk" ? "kutuk" : o.sekil === "govde" ? "silindir" : "blok");
    };
    s.add(f.ground(10, 215, yb), ciz(46, HL / o.k), ciz(150, HL));
    s.add(f.text(46, yb + 20, "1×", { halo: true }), f.text(150, yb + 20, o.k + "×", { halo: true }));
    [FC(f, ...o.ad), "m = " + f.$("m0") + " kg", "A = " + f.$("A0") + " cm²"].forEach((t, i) => s.add(f.text(280, 40 + 24 * i, t, i === 0 ? { halo: true } : {})));
    s.add(f.text(280, 112, FC(f, "(küçük cisim)", "(small body)", "(kleiner Körper)"), { cls: "mut" }));
    return s;
  }
  const olcVars = (m0, A0, ks) => ({ m0: { values: m0 }, A0: { values: A0 }, k: { values: ks }, m1: "m0 * k^3", A1: "A0 * k^2", p0: "m0 * 100 / A0", p1: "p0 * k" });
  {
    QB.add({
      id: "yazili-madde-boyut-olcekleme-taban-basinci", subject: "fizik", topic: "madde", grade: 9, level: 2,
      aile: "ht3-olcek", type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: U("kg"), answer: "m1", decimals: 1,
          partial: [{ points: 1, text: L3("Hacmin (dolayısıyla aynı maddede kütlenin) boyutun küpüyle arttığını yazar.", "States that volume (and so mass for the same material) grows with the cube of the size.", "Schreibt, dass das Volumen (und damit die Masse bei gleichem Stoff) mit der dritten Potenz der Größe wächst.") }],
          text: L3("Büyük cismin kütlesi kaç kg'dır? (Aynı maddeden yapılmıştır, her boyutu {k} katıdır.)", "What is the mass of the large body, in kg? (Same material, every dimension {k} times as large.)", "Wie groß ist die Masse des großen Körpers, in kg? (Gleicher Stoff, jede Abmessung {k}-fach.)"),
          solution: L3("Her boyut {k} katı olunca hacim {k}³ = {=k^3} katı, aynı maddede kütle de {=k^3} katıdır: m = {=k^3} · {m0} = {m1:1} kg.", "With every dimension {k} times as large the volume is {k}³ = {=k^3} times as large, and for the same material so is the mass: m = {=k^3} · {m0} = {m1:1} kg.", "Wird jede Abmessung {k}-fach, ist das Volumen {k}³ = {=k^3}-fach und bei gleichem Stoff auch die Masse: m = {=k^3} · {m0} = {m1:1} kg.") },
        { kind: "number", points: 2, unit: U("cm²"), answer: "A1", decimals: 1,
          partial: [{ points: 1, text: L3("Kesit alanının boyutun karesiyle arttığını yazar.", "States that cross-section area grows with the square of the size.", "Schreibt, dass die Querschnittsfläche mit dem Quadrat der Größe wächst.") }],
          text: L3("Büyük cismin taşıyıcı kesit alanı kaç cm²'dir?", "What is the load-bearing cross-section area of the large body, in cm²?", "Wie groß ist die tragende Querschnittsfläche des großen Körpers, in cm²?"),
          solution: L3("Alan iki boyutun çarpımı olduğundan {k}² = {=k^2} katıdır: A = {=k^2} · {A0} = {A1:1} cm².", "Area is a product of two lengths, so it is {k}² = {=k^2} times as large: A = {=k^2} · {A0} = {A1:1} cm².", "Eine Fläche ist ein Produkt zweier Längen, also {k}² = {=k^2}-fach: A = {=k^2} · {A0} = {A1:1} cm².") },
        { kind: "number", points: 3, unit: U("kPa"), answer: "p1", decimals: 1,
          partial: [{ points: 1, text: L3("Ağırlığı G = m · g ile bulur (g = 10 m/s²).", "Finds the weight from G = m · g (g = 10 m/s²).", "Bestimmt das Gewicht mit G = m · g (g = 10 m/s²).") }, { points: 1, text: L3("Basıncı P = G / A ile hesaplar ve cm²'yi m²'ye çevirir.", "Calculates pressure from P = G / A and converts cm² to m².", "Berechnet den Druck mit P = G / A und rechnet cm² in m² um.") }],
          text: L3("Büyük cismin taşıyıcı kesitine düşen basınç (ağırlık / kesit alanı) kaç kPa'dır? (g = 10 m/s²)", "What is the pressure on the load-bearing cross-section of the large body (weight / area), in kPa? (g = 10 m/s²)", "Wie groß ist der Druck auf die tragende Querschnittsfläche des großen Körpers (Gewicht / Fläche), in kPa? (g = 10 m/s²)"),
          solution: L3("G = {m1:1} · 10 = {=m1*10:1} N; A = {A1:1} cm² = {=A1/10000:5} m². P = G / A = {=m1*10:1} / {=A1/10000:5} = {=m1*10/(A1/10000):0} Pa = {p1:1} kPa. (Küçük cisimde {p0:1} kPa idi; basınç {k} katına çıktı.)", "G = {m1:1} · 10 = {=m1*10:1} N; A = {A1:1} cm² = {=A1/10000:5} m². P = G / A = {=m1*10:1} / {=A1/10000:5} = {=m1*10/(A1/10000):0} Pa = {p1:1} kPa. (It was {p0:1} kPa for the small body; the pressure rose {k}-fold.)", "G = {m1:1} · 10 = {=m1*10:1} N; A = {A1:1} cm² = {=A1/10000:5} m². P = G / A = {=m1*10:1} / {=A1/10000:5} = {=m1*10/(A1/10000):0} Pa = {p1:1} kPa. (Beim kleinen Körper waren es {p0:1} kPa; der Druck stieg auf das {k}-Fache.)") },
        { kind: "text", points: 3,
          text: L3("Bir cisim aynı biçimde büyütülürse kesitine düşen basıncın neden arttığını açıklayınız. Fil gibi büyük kara hayvanlarının bacaklarının, fare gibi küçük hayvanlara göre orantısız biçimde kalın olmasını bununla ilişkilendiriniz.", "Explain why the pressure on the cross-section increases when a body is enlarged without changing its shape. Relate this to why large land animals such as elephants have disproportionately thick legs compared with small ones such as mice.", "Erklären Sie, warum der Druck auf den Querschnitt steigt, wenn ein Körper formgleich vergrößert wird. Bringen Sie das damit in Zusammenhang, dass große Landtiere wie Elefanten im Vergleich zu kleinen wie Mäusen unverhältnismäßig dicke Beine haben."),
          model: L3("Boyut k katına çıkınca ağırlık (hacim) k³ katına, taşıyıcı kesit alanı ise yalnız k² katına çıkar. Basınç ağırlık / alan olduğundan k³ / k² = k kat artar. Kemik ya da kolon maddesi belirli bir basınca kadar dayanabildiğinden, büyük hayvanlar aynı biçimle büyüyemez; bacak kesitini boyuta oranla daha çok artırmak, yani orantısız kalın bacaklara sahip olmak zorundadır.", "When the size grows by a factor k, the weight (volume) grows by k³ but the load-bearing cross-section only by k². Since pressure is weight / area, it grows by k³ / k² = k. As bone or column material can withstand only a certain pressure, large animals cannot simply scale up in the same shape; they must increase leg cross-section more than in proportion, i.e. have disproportionately thick legs.", "Wächst die Größe um den Faktor k, wächst das Gewicht (Volumen) um k³, die tragende Querschnittsfläche aber nur um k². Da Druck Gewicht / Fläche ist, steigt er um k³ / k² = k. Da Knochen oder Säulenmaterial nur einen bestimmten Druck aushält, können große Tiere nicht einfach formgleich wachsen; sie müssen den Beinquerschnitt überproportional vergrößern, also unverhältnismäßig dicke Beine haben."),
          rubric: [
            { points: 1, text: L3("Ağırlığın k³, kesit alanının k² ile arttığını belirtir.", "States that weight grows with k³ and area with k².", "Gibt an, dass das Gewicht mit k³ und die Fläche mit k² wächst.") },
            { points: 1, text: L3("Basıncın P = G / A olduğundan k kat arttığı sonucuna varır.", "Concludes that pressure P = G / A grows k-fold.", "Schließt, dass der Druck P = G / A auf das k-Fache steigt.") },
            { points: 1, text: L3("Malzemenin dayanabileceği basıncın sınırlı olduğunu, büyük hayvanların orantısız kalın bacaklara gereksinim duyduğunu yazar.", "Writes that the material can withstand only a limited pressure, so large animals need disproportionately thick legs.", "Schreibt, dass das Material nur begrenzten Druck aushält und große Tiere unverhältnismäßig dicke Beine brauchen.") },
          ] },
      ],
      scenarios: [
        { // k1 yavru köpek bacak kemiği
          vars: olcVars([2, 3, 4, 5], [0.8, 1, 1.2, 1.5], [2, 3, 4]),
          figure: (v, f) => olcFig(f, { sekil: "kutuk", k: v.k, ad: ["bacak kemiği", "leg bone", "Beinknochen"] }),
          text: X((w) => w("Kütlesi {m0} kg olan bir yavru köpeğin dört bacağındaki kemiklerin toplam taşıyıcı kesit alanı {A0} cm²'dir. Aynı biçimli ve aynı dokudan oluşmuş, her boyutu {k} katı olan bir köpek canlandırılıyor.",
            "The leg bones of a puppy of mass {m0} kg have a total load-bearing cross-section of {A0} cm². Imagine a dog of the same shape and tissue with every dimension {k} times as large.",
            "Die Beinknochen eines Welpen von {m0} kg Masse haben zusammen eine tragende Querschnittsfläche von {A0} cm². Stellen Sie sich einen Hund gleicher Form und gleichen Gewebes vor, dessen Abmessungen alle {k}-fach sind.")),
        },
        { // k2 köprü kirişi maketi
          vars: olcVars([1, 2, 3], [1, 2, 4], [2, 3, 4]),
          figure: (v, f) => olcFig(f, { sekil: "kiris", k: v.k, ad: ["çelik kiriş", "steel beam", "Stahlträger"] }),
          text: X((w) => w("Bir köprü maketinde kullanılan çelik kirişin kütlesi {m0} kg, ucundaki taşıyıcı kesit alanı {A0} cm²'dir. Gerçek köprüde aynı çelikten, aynı biçimli, her boyutu {k} katı bir kiriş kullanılacaktır.",
            "A steel beam used in a bridge model has a mass of {m0} kg and a load-bearing cross-section of {A0} cm² at its end. The real bridge will use a beam of the same steel and shape with every dimension {k} times as large.",
            "Ein Stahlträger in einem Brückenmodell hat eine Masse von {m0} kg und an seinem Ende eine tragende Querschnittsfläche von {A0} cm². Die echte Brücke erhält einen Träger aus demselben Stahl und gleicher Form, dessen Abmessungen alle {k}-fach sind.")),
        },
        { // k3 fidan gövdesi
          vars: olcVars([5, 8, 10], [20, 25, 40], [2, 3, 4]),
          figure: (v, f) => olcFig(f, { sekil: "govde", k: v.k, ad: ["ağaç gövdesi", "tree trunk", "Baumstamm"] }),
          text: X((w) => w("Kütlesi {m0} kg olan bir fidanın gövdesinin yere yakın kesit alanı {A0} cm²'dir. Aynı türden, aynı biçimli, her boyutu {k} katına ulaşmış bir ağaç düşünülüyor.",
            "A sapling of mass {m0} kg has a trunk cross-section of {A0} cm² near the ground. Consider a tree of the same species and shape with every dimension grown {k} times as large.",
            "Ein Setzling von {m0} kg Masse hat nahe am Boden eine Stammquerschnittsfläche von {A0} cm². Betrachten Sie einen Baum gleicher Art und Form, dessen Abmessungen alle auf das {k}-Fache gewachsen sind.")),
        },
        { // k4 kil heykelcik → dev heykel
          vars: olcVars([2, 3, 5], [10, 15, 20], [2, 3, 4]),
          figure: (v, f) => olcFig(f, { sekil: "kisi", k: v.k, ad: ["heykel", "statue", "Statue"] }),
          text: X((w) => w("Bir heykeltıraş kütlesi {m0} kg olan bir taş heykelciğin ayak bileği kesitlerinin toplamını {A0} cm² ölçüyor. Aynı taştan, aynı biçimli, her boyutu {k} katı bir anıt heykel yapılacak.",
            "A sculptor measures the combined ankle cross-sections of a stone statuette of mass {m0} kg as {A0} cm². A monument statue of the same stone and shape with every dimension {k} times as large will be made.",
            "Ein Bildhauer misst die Knöchelquerschnitte einer Steinstatuette von {m0} kg Masse zusammen mit {A0} cm². Eine Denkmalstatue aus demselben Stein und gleicher Form mit {k}-fachen Abmessungen soll entstehen.")),
        },
        { // k5 beton kule maketi
          vars: olcVars([10, 20, 30], [50, 100, 200], [2, 3, 4]),
          figure: (v, f) => olcFig(f, { sekil: "kule", k: v.k, ad: ["beton kule", "concrete tower", "Betonturm"] }),
          text: X((w) => w("Bir mimarlık öğrencisinin beton kule maketinin kütlesi {m0} kg, taban kesit alanı {A0} cm²'dir. Aynı betondan, aynı biçimli, her boyutu {k} katı bir kule inşa edilecektir.",
            "An architecture student's concrete tower model has a mass of {m0} kg and a base cross-section of {A0} cm². A tower of the same concrete and shape with every dimension {k} times as large will be built.",
            "Das Betonturmmodell einer Architekturstudentin hat eine Masse von {m0} kg und eine Grundquerschnittsfläche von {A0} cm². Ein Turm aus demselben Beton und gleicher Form mit {k}-fachen Abmessungen soll gebaut werden.")),
        },
      ],
    });
  }
})();
