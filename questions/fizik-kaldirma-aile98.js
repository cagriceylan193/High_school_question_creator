// FİZİK · Kaldırma Kuvveti (10. sınıf bankası, kolay) — aile-98 (#105): dik kenarlı bir dubanın (salın)
// yük alınca suya daha fazla batması ve kaldırma kuvveti–batan hacim grafiğinin okunması.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile98.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // Duba: su yüzeyi yw, dikdörtgen gövde (yükseklik hp piksel) suya hb piksel batık; üstünde isteğe bağlı yük
  const dubaFig = (f, o) => {
    const s = f.svg(340, 210), yw = 110, x0 = 80, wb = 150, hp = o.hp || 60, hb = o.hb, yTop = yw + hb - hp;
    s.add(f.rect(20, yw, 300, 180 - yw, "liq"), f.line(20, yw, 320, yw, "ln"));
    s.add(f.rect(x0, yTop, wb, hp, "obj"));
    if (o.yuk) s.add(f.rect(x0 + wb / 2 - 26, yTop - 30, 52, 30, "obj"), f.text(x0 + wb / 2, yTop - 15, o.yuk, { size: 12 }));
    s.add(f.dashed(x0, yw, x0 + wb, yw));
    if (o.hbEt) s.add(f.dimV(x0 - 14, yw, yw + hb, o.hbEt, true));
    if (o.hpEt) s.add(f.dimV(x0 + wb + 14, yTop, yTop + hp, o.hpEt));
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 22 + 20 * i, t, { a: "end" })));
    (o.alt || []).forEach((t, i) => s.add(f.text(332, 196 - 18 * (o.alt.length - 1 - i), t, { a: "end", halo: true })));
    return s;
  };
  // F–V grafiği: çizgiler [{e, egim, Vson?}] ; Vson verilirse çizgi o hacimde yataylaşır
  const fvFig = (f, o) => {
    const s = f.svg(340, 220), g = { x: 52, y: 34, w: 210, h: 140, xmax: o.xmax, ymax: o.ymax, xticks: o.xticks, yticks: o.yticks, xLabel: "V (L)", yLabel: "F (N)" };
    o.cizgiler.forEach((c, i) => {
      const xe = Math.min(o.xmax, o.ymax / c.egim);
      const pts = c.Vson ? [[0, 0], [c.Vson, c.egim * c.Vson], [o.xmax, c.egim * c.Vson]] : [[0, 0], [xe, c.egim * xe]];
      const gr = f.graph({ ...g, xticks: i ? [] : g.xticks, yticks: i ? [] : g.yticks, xLabel: i ? "" : g.xLabel, yLabel: i ? "" : g.yLabel, pts });
      s.add(gr);
      if (c.e) { const p = pts[1]; s.add(f.text(g.x + (p[0] / o.xmax) * g.w + 4, g.y + g.h - (p[1] / o.ymax) * g.h - 8, c.e, { a: "start" })); }
    });
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 22 + 20 * i, t, { a: "end" })));
    return s;
  };

  // ---------- Aile "kaldirma-duba-yuk-batma" (10 | kaldirma | kolay) ----------
  QB.add({
    id: "fiz10-kaldirma-duba-yuk-batma-kolay", subject: "fizik", topic: "kaldirma", grade: 10, level: 1,
    aile: "kaldirma-duba-yuk-batma",
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 batma derinlikleri oranından yük kütlesi
        vars: { M: { values: [200, 300, 400, 600] }, h0: { values: [10, 12, 15, 20] }, kat: { values: [1.25, 1.5, 2] }, h1: "h0 * kat" },
        answer: "M * (h1 - h0) / h0", unit: "kg", decimals: 0,
        distractors: ["M * h1 / h0", "M * h0 / h1", "M * (h1 - h0) / h1", "M * (kat + 1)"],
        figure: (v, f) => dubaFig(f, { hb: 50, hp: 66, yuk: "m = ?", hbEt: f.n(v.h1) + " cm", sag: [FC(f, "boşken: ", "empty: ", "leer: ") + v.h0 + " cm", FC(f, "duba: ", "pontoon: ", "Ponton: ") + v.M + " kg"] }),
        text: X((w) => w("Kütlesi {M} kg olan dik kenarlı bir duba boşken suya {h0} cm batmış olarak yüzüyor. Üstüne bir yük konulduğunda batma derinliği {h1} cm oluyor. Yükün kütlesi kaç kg'dır?",
          "A straight-sided pontoon of mass {M} kg floats empty, submerged {h0} cm. When a load is placed on it, the submerged depth becomes {h1} cm. What is the mass of the load, in kg?",
          "Ein Ponton mit senkrechten Wänden und der Masse {M} kg schwimmt leer {h0} cm tief eingetaucht. Mit einer Last darauf beträgt die Eintauchtiefe {h1} cm. Wie groß ist die Masse der Last in kg?")),
        steps: X((w) => [
          w("Dik kenarlı dubada batan hacim, dolayısıyla taşınan toplam kütle, batma derinliğiyle doğru orantılıdır: (M + m)/M = {h1}/{h0}.", "For a straight-sided pontoon the submerged volume, and so the total mass carried, is proportional to the depth: (M + m)/M = {h1}/{h0}.", "Beim Ponton mit senkrechten Wänden ist das eingetauchte Volumen und damit die getragene Gesamtmasse proportional zur Tiefe: (M + m)/M = {h1}/{h0}."),
          w("M + m = {M}·{h1}/{h0} = {=M*h1/h0:0} kg → m = {=M*(h1-h0)/h0:0} kg.", "M + m = {M}·{h1}/{h0} = {=M*h1/h0:0} kg → m = {=M*(h1-h0)/h0:0} kg.", "M + m = {M}·{h1}/{h0} = {=M*h1/h0:0} kg → m = {=M*(h1-h0)/h0:0} kg.")]),
      },
      { // k2 batma derinliği ve kütleden taban alanı
        vars: { M: { values: [400, 600, 900, 1200, 1500] }, h: { values: [10, 15, 20, 25] } },
        where: [tieYok("M / (10 * h)", 100)],
        answer: "M / (1000 * h / 100)", unit: "m²", decimals: 2,
        distractors: ["M / (1000 * h)", "1000 * h / 100 / M", "M / h", "M / (1000 * h / 100) / 2"],
        figure: (v, f) => dubaFig(f, { hb: 36, hp: 60, hbEt: v.h + " cm", sag: ["m = " + v.M + " kg", "A = ?"] }),
        text: X((w) => w("Toplam kütlesi {M} kg olan dik kenarlı bir iskele dubası durgun suda {h} cm batmış olarak yüzmektedir. Dubanın taban alanı kaç m²'dir? (dsu = 1000 kg/m³)",
          "A straight-sided pier pontoon with a total mass of {M} kg floats in still water, submerged {h} cm. What is the base area of the pontoon, in m²? (dwater = 1000 kg/m³)",
          "Ein Anlegeponton mit senkrechten Wänden und der Gesamtmasse {M} kg schwimmt in ruhigem Wasser {h} cm tief eingetaucht. Wie groß ist seine Grundfläche in m²? (dWasser = 1000 kg/m³)")),
        steps: X((w) => [
          w("Yüzme koşulu: batan hacimdeki suyun kütlesi dubanın kütlesine eşittir: V = {M}/1000 = {=M/1000} m³.", "Floating condition: the mass of water in the submerged volume equals the pontoon's mass: V = {M}/1000 = {=M/1000} m³.", "Schwimmbedingung: Die Wassermasse im eingetauchten Volumen ist gleich der Pontonmasse: V = {M}/1000 = {=M/1000} m³."),
          w("A = V/h = {=M/1000}/{=h/100} = {=M/(10*h):2} m².", "A = V/h = {=M/1000}/{=h/100} = {=M/(10*h):2} m².", "A = V/h = {=M/1000}/{=h/100} = {=M/(10*h):2} m².")]),
      },
      { // k3 toplam batma derinliği
        vars: { A: { values: [2, 4, 5] }, M: { values: [300, 400, 500] }, m: { values: [100, 200, 300] } },
        where: [tieYok("(M + m) / (10 * A)", 10)],
        answer: "(M + m) / (1000 * A) * 100",
        distractors: ["M / (1000 * A) * 100", "m / (1000 * A) * 100", "(M + m) / A", "(M + m) / (1000 * A) * 1000"],
        figure: (v, f) => dubaFig(f, { hb: 40, hp: 56, yuk: v.m + " kg", hbEt: "h = ?", sag: ["A = " + v.A + " m²", FC(f, "duba: ", "pontoon: ", "Ponton: ") + v.M + " kg"] }),
        text: X((w) => w("Kütlesi {M} kg, taban alanı {A} m² olan dik kenarlı bir dubanın üstünde {m} kg kütleli bir yük vardır. Duba suda yüzdüğüne göre suya kaç cm batmıştır? (dsu = 1000 kg/m³)",
          "A straight-sided pontoon of mass {M} kg and base area {A} m² carries a load of mass {m} kg. Since the pontoon floats, how many cm deep is it submerged? (dwater = 1000 kg/m³)",
          "Ein Ponton mit senkrechten Wänden, Masse {M} kg und Grundfläche {A} m² trägt eine Last der Masse {m} kg. Wie viele cm tief taucht der schwimmende Ponton ein? (dWasser = 1000 kg/m³)")),
        steps: X((w) => [
          w("Kaldırma kuvveti toplam ağırlığı dengeler: 1000·{A}·h = {M} + {m} = {=M+m} kg.", "The buoyant force balances the total weight: 1000·{A}·h = {M} + {m} = {=M+m} kg.", "Der Auftrieb gleicht das Gesamtgewicht aus: 1000·{A}·h = {M} + {m} = {=M+m} kg."),
          w("h = {=M+m}/(1000·{A}) = {=(M+m)/(1000*A)} m = {=(M+m)/(10*A):1} cm.", "h = {=M+m}/(1000·{A}) = {=(M+m)/(1000*A)} m = {=(M+m)/(10*A):1} cm.", "h = {=M+m}/(1000·{A}) = {=(M+m)/(1000*A)} m = {=(M+m)/(10*A):1} cm.")]),
      },
      { // k4 nehirden denize
        vars: { h1: { values: [20, 25, 30, 40, 50] }, dd: { values: [1020, 1025, 1030] } },
        where: [tieYok("h1 * 1000 / dd", 10)],
        answer: "h1 * 1000 / dd",
        distractors: ["h1 * dd / 1000", "h1", "h1 - (dd - 1000) / 10", "h1 * 1000 / dd / 2"],
        figure: (v, f) => dubaFig(f, { hb: 44, hp: 60, hbEt: v.h1 + " cm", sag: [FC(f, "nehir: ", "river: ", "Fluss: ") + "1000 kg/m³", FC(f, "deniz: ", "sea: ", "Meer: ") + v.dd + " kg/m³"] }),
        text: X((w) => w("Dik kenarlı bir yük salı nehir suyunda (1000 kg/m³) {h1} cm batmış olarak yüzmektedir. Sal, yükü değişmeden özkütlesi {dd} kg/m³ olan deniz suyuna geçince kaç cm batmış olarak yüzer?",
          "A straight-sided cargo raft floats in river water (1000 kg/m³) submerged {h1} cm. With the same load it moves into sea water of density {dd} kg/m³. How many cm deep is it submerged now?",
          "Ein Lastfloß mit senkrechten Wänden schwimmt im Flusswasser (1000 kg/m³) {h1} cm tief eingetaucht. Mit unveränderter Ladung fährt es in Meerwasser der Dichte {dd} kg/m³. Wie viele cm tief taucht es nun ein?")),
        steps: X((w) => [
          w("Ağırlık değişmediği için kaldırma kuvveti de aynı kalır: 1000·A·{h1} = {dd}·A·h.", "The weight is unchanged, so the buoyant force is the same: 1000·A·{h1} = {dd}·A·h.", "Das Gewicht ändert sich nicht, also bleibt der Auftrieb gleich: 1000·A·{h1} = {dd}·A·h."),
          w("h = {h1}·1000/{dd} = {=h1*1000/dd:1} cm.", "h = {h1}·1000/{dd} = {=h1*1000/dd:1} cm.", "h = {h1}·1000/{dd} = {=h1*1000/dd:1} cm.")]),
      },
      { // k5 güvenli en çok yük
        vars: { A: { values: [3, 4, 6] }, H: { values: [50, 60, 80] }, h0: { values: [10, 15, 20, 25] } },
        where: ["h0 < H - 20"],
        answer: "1000 * A * (H - h0) / 100", unit: "kg", decimals: 0,
        distractors: ["1000 * A * H / 100", "1000 * A * h0 / 100", "1000 * A * (H + h0) / 100", "100 * A * (H - h0)"],
        figure: (v, f) => dubaFig(f, { hb: 22, hp: 64, hbEt: v.h0 + " cm", hpEt: v.H + " cm", sag: ["A = " + v.A + " m²", FC(f, "en çok yük = ?", "largest load = ?", "größte Last = ?")] }),
        text: X((w) => w("Yüksekliği {H} cm, taban alanı {A} m² olan dik kenarlı boş bir duba suya {h0} cm batmış olarak yüzmektedir. Dubanın üst kenarı tam su hizasına gelinceye kadar üstüne en çok kaç kg yük konulabilir? (dsu = 1000 kg/m³)",
          "An empty straight-sided pontoon {H} cm tall with a base area of {A} m² floats submerged {h0} cm. What is the largest load, in kg, that can be placed on it before its top edge reaches the water line? (dwater = 1000 kg/m³)",
          "Ein leerer Ponton mit senkrechten Wänden, {H} cm hoch und mit {A} m² Grundfläche, schwimmt {h0} cm tief eingetaucht. Welche Last in kg kann man höchstens auflegen, bis seine Oberkante die Wasserlinie erreicht? (dWasser = 1000 kg/m³)")),
        steps: X((w) => [
          w("Duba en çok {H} − {h0} = {=H-h0} cm daha batabilir; bu ek hacim {A}·{=(H-h0)/100} = {=A*(H-h0)/100} m³.", "The pontoon can sink at most {H} − {h0} = {=H-h0} cm further; that extra volume is {A}·{=(H-h0)/100} = {=A*(H-h0)/100} m³.", "Der Ponton kann höchstens {H} − {h0} = {=H-h0} cm tiefer sinken; dieses Zusatzvolumen ist {A}·{=(H-h0)/100} = {=A*(H-h0)/100} m³."),
          w("m = 1000·{=A*(H-h0)/100} = {=10*A*(H-h0):0} kg.", "m = 1000·{=A*(H-h0)/100} = {=10*A*(H-h0):0} kg.", "m = 1000·{=A*(H-h0)/100} = {=10*A*(H-h0):0} kg.")]),
      },
    ],
  });

  // ---------- Aile "kaldirma-kuvvet-hacim-grafik" (10 | kaldirma | kolay) ----------
  QB.add({
    id: "fiz10-kaldirma-kuvvet-hacim-grafik-kolay", subject: "fizik", topic: "kaldirma", grade: 10, level: 1,
    aile: "kaldirma-kuvvet-hacim-grafik",
    unit: "g/cm³", decimals: 2,
    scenarios: [
      { // k1 eğimden özkütle
        vars: { V1: { values: [2, 4, 5] }, F1: { values: [16, 20, 24, 30, 36, 40, 50] } },
        where: ["F1 / (10 * V1) >= 0.6", "F1 / (10 * V1) <= 1.4", tieYok("F1 / (10 * V1)", 100)],
        answer: "F1 / (10 * V1)",
        distractors: ["F1 / V1", "10 * V1 / F1", "F1 / (10 * V1) / 2", "F1 * V1 / 100"],
        figure: (v, f) => fvFig(f, { xmax: 6, ymax: 60, xticks: [v.V1], yticks: [v.F1], cizgiler: [{ egim: v.F1 / v.V1 }], sag: ["d = ?"] }),
        text: X((w) => w("Bir cisim bir sıvıya yavaşça daldırılırken cisme etki eden kaldırma kuvvetinin (F) cismin sıvıya batan hacmine (V) bağlı grafiği şekildeki gibidir. Sıvının özkütlesi kaç g/cm³'tür? (g = 10 m/s²; 1 L = 1000 cm³)",
          "As a body is slowly lowered into a liquid, the graph of the buoyant force (F) on it against its submerged volume (V) is as shown. What is the density of the liquid, in g/cm³? (g = 10 m/s²; 1 L = 1000 cm³)",
          "Ein Körper wird langsam in eine Flüssigkeit getaucht; das Diagramm zeigt die Auftriebskraft (F) in Abhängigkeit vom eingetauchten Volumen (V). Wie groß ist die Dichte der Flüssigkeit in g/cm³? (g = 10 m/s²; 1 L = 1000 cm³)")),
        steps: X((w) => [
          w("F = d·V·g olduğundan doğrunun eğimi d·g'dir: eğim = {F1}/{V1} = {=F1/V1} N/L.", "Since F = d·V·g, the slope of the line is d·g: slope = {F1}/{V1} = {=F1/V1} N/L.", "Da F = d·V·g, ist die Steigung der Geraden d·g: Steigung = {F1}/{V1} = {=F1/V1} N/L."),
          w("d = {=F1/V1}/10 = {=F1/(10*V1):2} kg/L = {=F1/(10*V1):2} g/cm³.", "d = {=F1/V1}/10 = {=F1/(10*V1):2} kg/L = {=F1/(10*V1):2} g/cm³.", "d = {=F1/V1}/10 = {=F1/(10*V1):2} kg/L = {=F1/(10*V1):2} g/cm³.")]),
      },
      { // k2 grafikten başka hacimdeki kuvvet
        vars: { V1: { values: [2, 4] }, F1: { values: [16, 18, 20, 24] }, V2: { values: [3, 5, 6] } },
        where: ["V2 != V1"],
        answer: "F1 / V1 * V2", unit: "N", decimals: 0,
        distractors: ["F1 * V1 / V2", "F1 + V2", "F1 / V1 * V2 / 2", "F1 * V2"],
        figure: (v, f) => fvFig(f, { xmax: 7, ymax: 70, xticks: [v.V1, v.V2], yticks: [v.F1], cizgiler: [{ egim: v.F1 / v.V1 }], sag: ["V = " + v.V2 + " L → F = ?"] }),
        text: X((w) => w("Bir cisim bir sıvıya daldırılırken kaldırma kuvvetinin batan hacme bağlı grafiği şekildeki gibidir. Cismin {V2} L'lik kısmı sıvıya battığında kaldırma kuvveti kaç N olur?",
          "As a body is lowered into a liquid, the graph of the buoyant force against the submerged volume is as shown. What is the buoyant force, in N, when {V2} L of the body is submerged?",
          "Beim Eintauchen eines Körpers in eine Flüssigkeit zeigt das Diagramm die Auftriebskraft in Abhängigkeit vom eingetauchten Volumen. Wie groß ist die Auftriebskraft in N, wenn {V2} L des Körpers eingetaucht sind?")),
        steps: X((w) => [
          w("Kaldırma kuvveti batan hacimle doğru orantılıdır: her litre için {=F1/V1} N.", "The buoyant force is proportional to the submerged volume: {=F1/V1} N per litre.", "Die Auftriebskraft ist proportional zum eingetauchten Volumen: {=F1/V1} N pro Liter."),
          w("F = {=F1/V1}·{V2} = {=F1/V1*V2:0} N.", "F = {=F1/V1}·{V2} = {=F1/V1*V2:0} N.", "F = {=F1/V1}·{V2} = {=F1/V1*V2:0} N.")]),
      },
      { // k3 iki sıvının özkütle oranı
        vars: { V1: { values: [2, 3, 4] }, FK: { values: [24, 30, 36] }, FL: { values: [12, 16, 18, 20] } },
        where: ["FL < FK", tieYok("FK / FL", 100)],
        answer: "FK / FL", unit: "",
        distractors: ["FL / FK", "FK - FL", "FK / FL / 2", "(FK + FL) / FL"],
        figure: (v, f) => fvFig(f, { xmax: 5, ymax: 50, xticks: [v.V1], yticks: [v.FL, v.FK], cizgiler: [{ e: "K", egim: v.FK / v.V1 }, { e: "L", egim: v.FL / v.V1 }], sag: ["d_K / d_L = ?"] }),
        text: X((w) => w("Özdeş iki cisim K ve L sıvılarına ayrı ayrı daldırılıyor. Cisimlere etki eden kaldırma kuvvetlerinin batan hacme bağlı grafikleri şekildeki gibidir. K sıvısının özkütlesinin L sıvısınınkine oranı (d<sub>K</sub>/d<sub>L</sub>) kaçtır?",
          "Two identical bodies are lowered separately into liquids K and L. The graphs of the buoyant forces against submerged volume are as shown. What is the ratio of the density of K to that of L (d<sub>K</sub>/d<sub>L</sub>)?",
          "Zwei gleiche Körper werden getrennt in die Flüssigkeiten K und L getaucht. Die Diagramme zeigen die Auftriebskräfte in Abhängigkeit vom eingetauchten Volumen. Wie groß ist das Verhältnis der Dichte von K zu der von L (d<sub>K</sub>/d<sub>L</sub>)?")),
        steps: X((w) => [
          w("Aynı batan hacimde ({V1} L) kuvvetler {FK} N ve {FL} N; F = d·V·g olduğundan kuvvet oranı özkütle oranıdır.", "At the same submerged volume ({V1} L) the forces are {FK} N and {FL} N; since F = d·V·g, the force ratio is the density ratio.", "Beim gleichen eingetauchten Volumen ({V1} L) sind die Kräfte {FK} N und {FL} N; wegen F = d·V·g ist das Kraftverhältnis das Dichteverhältnis."),
          w("d<sub>K</sub>/d<sub>L</sub> = {FK}/{FL} = {=FK/FL:2}.", "d<sub>K</sub>/d<sub>L</sub> = {FK}/{FL} = {=FK/FL:2}.", "d<sub>K</sub>/d<sub>L</sub> = {FK}/{FL} = {=FK/FL:2}.")]),
      },
      { // k4 yüzme dengesindeki batan hacim
        vars: { V1: { values: [2, 4] }, F1: { values: [20, 24] }, G: { values: [15, 18, 21, 27, 30] } },
        where: ["G / (F1 / V1) < 6", tieYok("G * V1 / F1", 100)],
        answer: "G / (F1 / V1)", unit: "L", decimals: 2,
        distractors: ["G * F1 / V1", "F1 / G", "G / F1", "G / (F1 / V1) / 2"],
        figure: (v, f) => fvFig(f, { xmax: 7, ymax: 50, xticks: [v.V1], yticks: [v.F1], cizgiler: [{ egim: v.F1 / v.V1 }], sag: ["G = " + v.G + " N"] }),
        text: X((w) => w("Ağırlığı {G} N olan bir tahta blok bir sıvıya bırakıldığında yüzüyor. Bu sıvıda kaldırma kuvvetinin batan hacme bağlı grafiği şekildeki gibidir. Blok dengedeyken hacminin kaç L'si sıvının içindedir?",
          "A wooden block weighing {G} N is placed in a liquid and floats. The graph of the buoyant force in this liquid against the submerged volume is as shown. When the block is in equilibrium, how many litres of its volume are inside the liquid?",
          "Ein Holzblock mit dem Gewicht {G} N wird in eine Flüssigkeit gelegt und schwimmt. Das Diagramm zeigt für diese Flüssigkeit die Auftriebskraft in Abhängigkeit vom eingetauchten Volumen. Wie viele Liter seines Volumens befinden sich im Gleichgewicht in der Flüssigkeit?")),
        steps: X((w) => [
          w("Yüzen blokta kaldırma kuvveti ağırlığa eşittir: F = {G} N.", "For the floating block the buoyant force equals the weight: F = {G} N.", "Beim schwimmenden Block ist die Auftriebskraft gleich dem Gewicht: F = {G} N."),
          w("Grafikte her litre {=F1/V1} N verir: V = {G}/{=F1/V1} = {=G*V1/F1:2} L.", "Each litre gives {=F1/V1} N on the graph: V = {G}/{=F1/V1} = {=G*V1/F1:2} L.", "Jeder Liter ergibt im Diagramm {=F1/V1} N: V = {G}/{=F1/V1} = {=G*V1/F1:2} L.")]),
      },
      { // k5 yataylaşan grafikten cisim hacmi
        vars: { d: { values: [0.8, 1, 1.2, 1.25] }, Vc: { values: [2, 3, 4] } },
        answer: "d * 10 * Vc / (10 * d)", unit: "L", decimals: 1,
        distractors: ["d * 10 * Vc", "Vc * d", "Vc / 2", "d * 10 * Vc / 100"],
        figure: (v, f) => fvFig(f, { xmax: 6, ymax: 60, xticks: [], yticks: [v.d * 10 * v.Vc], cizgiler: [{ egim: 10 * v.d, Vson: v.Vc }], sag: ["d = " + f.n(v.d) + " g/cm³", FC(f, "cismin hacmi = ?", "volume of body = ?", "Volumen des Körpers = ?")] }),
        text: X((w) => w("Bir metal küp, özkütlesi {d} g/cm³ olan sıvıya yavaşça indiriliyor. Kaldırma kuvvetinin batan hacme bağlı grafiği bir değerden sonra yatay hâle geliyor. Küpün hacmi kaç L'dir? (g = 10 m/s²; 1 L = 1000 cm³)",
          "A metal cube is slowly lowered into a liquid of density {d} g/cm³. The graph of the buoyant force against the submerged volume becomes flat beyond a certain value. What is the volume of the cube, in L? (g = 10 m/s²; 1 L = 1000 cm³)",
          "Ein Metallwürfel wird langsam in eine Flüssigkeit der Dichte {d} g/cm³ abgesenkt. Das Diagramm der Auftriebskraft über dem eingetauchten Volumen wird ab einem Wert waagerecht. Wie groß ist das Volumen des Würfels in L? (g = 10 m/s²; 1 L = 1000 cm³)")),
        steps: X((w) => [
          w("Grafik, küp tamamen batınca yataylaşır; en büyük kaldırma kuvveti {=d*10*Vc} N'dur.", "The graph levels off once the cube is fully submerged; the largest buoyant force is {=d*10*Vc} N.", "Das Diagramm wird waagerecht, sobald der Würfel ganz eingetaucht ist; die größte Auftriebskraft ist {=d*10*Vc} N."),
          w("V = F/(d·g) = {=d*10*Vc}/({d}·10) = {=Vc:1} L.", "V = F/(d·g) = {=d*10*Vc}/({d}·10) = {=Vc:1} L.", "V = F/(d·g) = {=d*10*Vc}/({d}·10) = {=Vc:1} L.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
