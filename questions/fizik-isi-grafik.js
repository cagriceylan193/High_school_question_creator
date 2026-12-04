// FİZİK · Isı ve sıcaklık — grafik yorumlama şablonları (Maarif 2026, 9. sınıf Enerji ünitesi).
// Sıcaklık–zaman ve sıcaklık–ısı grafikleri: eğimden öz ısı / ısı sığası, düz bölgeden hâl değişim ısısı,
// iki maddenin grafiklerini karşılaştırma. Grafiklerdeki sayılar her soruda değişir.
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "isi", grade: 9, ...t });

  const tLabel = (f) => f.t({ tr: "t (dk)", en: "t (min)", de: "t (min)" });
  const TLabel = (f) => f.t({ tr: "Sıcaklık (°C)", en: "Temperature (°C)", de: "Temperatur (°C)" });

  // İki maddenin grafiği aynı eksende: K vurgu renginde (plot), L koyu kalın çizgi (track).
  function twoGraphs(f, o, ptsK, ptsL) {
    const ymin = o.ymin ?? 0;
    const X = (t) => o.x + (t / o.xmax) * o.w;
    const Y = (v) => o.y + o.h - ((v - ymin) / (o.ymax - ymin)) * o.h;
    // Gösterge (lejant) çizim alanının sağında: eğrilerle çakışmaz.
    const lx = o.x + o.w + 28, ly = o.y + 6;
    return f.graph({ ...o, pts: ptsK }) +
      f.polyline(ptsL.map(([t, v]) => [X(t), Y(v)]), "track") +
      f.line(lx, ly, lx + 20, ly, "plot") + f.text(lx + 26, ly, "K", { cls: "acc b", a: "start" }) +
      f.line(lx, ly + 20, lx + 20, ly + 20, "track") + f.text(lx + 26, ly + 20, "L", { cls: "b", a: "start" });
  }
  const uniq = (xs) => [...new Set(xs)];

  // ---------- 1) Eğimden öz ısı oranı (iki sıvı, özdeş ısıtıcılar) ----------
  add({
    id: "fiz9-isi-grafik-ozisi-oran", level: 2,
    vars: {
      mK: { values: [100, 200, 300] }, mL: { values: [100, 200, 300] },
      tK: { values: [2, 3, 4, 6] }, tL: { values: [2, 3, 4, 6] },
      dK: { values: [20, 30, 40, 60] }, dL: { values: [20, 30, 40, 60] },
      T0: { values: [10, 20] },
      r: "(tK * mL * dL) / (tL * mK * dK)",
    },
    // Kütleler ve sıcaklık artışları farklı: çeldiriciler (kütleyi unutma, kütleleri ters alma) ayrışsın,
    // eğriler aynı sıcaklıkta ya da aynı anda bitmesin.
    where: ["mK != mL", "dK != dL", "tK != tL", "r * 4 == round(r * 4)", "r >= 0.25", "r <= 4", "r != 1", "dK * tL != dL * tK"],
    answer: "r", decimals: 2, unit: "",
    distractors: [
      "(tL * mK * dK) / (tK * mL * dL)", // oranı ters kurmak
      "(mL * dL) / (mK * dK)",           // süreyi (verilen ısıyı) unutmak
      "(tK * dL) / (tL * dK)",           // kütleyi unutmak
      "(tK * mK * dL) / (tL * mL * dK)", // kütleleri ters koymak
      "(tK * mL * dK) / (tL * mK * dL)", // sıcaklık artışlarını ters koymak
      "(tL * mL * dL) / (tK * mK * dK)", // süreleri ters koymak
    ],
    text: T(
      "Kütleleri m<sub>K</sub> = {mK} g ve m<sub>L</sub> = {mL} g olan K ve L sıvıları, eşit güçteki özdeş iki ısıtıcıyla ayrı ayrı ısıtılıyor. Sıvıların sıcaklık–zaman grafikleri şekildeki gibidir. Buna göre öz ısıların oranı c<sub>K</sub> / c<sub>L</sub> kaçtır? (Isı kayıpları önemsizdir; sıvılar bu aralıkta hâl değiştirmiyor.)",
      "Liquids K and L, with masses m<sub>K</sub> = {mK} g and m<sub>L</sub> = {mL} g, are heated separately by two identical heaters of equal power. Their temperature–time graphs are shown. What is the ratio of their specific heats, c<sub>K</sub> / c<sub>L</sub>? (Heat losses are negligible; the liquids do not change state in this range.)",
      "Die Flüssigkeiten K und L mit den Massen m<sub>K</sub> = {mK} g und m<sub>L</sub> = {mL} g werden getrennt mit zwei baugleichen Heizungen gleicher Leistung erwärmt. Ihre Temperatur-Zeit-Diagramme sind abgebildet. Wie groß ist das Verhältnis der spezifischen Wärmekapazitäten c<sub>K</sub> / c<sub>L</sub>? (Wärmeverluste sind vernachlässigbar; die Flüssigkeiten ändern in diesem Bereich ihren Aggregatzustand nicht.)",
    ),
    figure: (v, f) => {
      const s = f.svg(350, 220);
      const TK = v.T0 + v.dK, TL = v.T0 + v.dL;
      s.add(twoGraphs(f, {
        x: 60, y: 28, w: 200, h: 150, xmax: Math.max(v.tK, v.tL) + 1, ymin: 0, ymax: Math.max(TK, TL) + 10,
        xticks: uniq([v.tK, v.tL]), yticks: uniq([v.T0, TK, TL]),
        fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: tLabel(f), yLabel: TLabel(f),
      }, [[0, v.T0], [v.tK, TK]], [[0, v.T0], [v.tL, TL]]));
      return s;
    },
    scenarios: (() => {
      const BW = ["mK != mL", "dK != dL", "tK != tL", "r * 4 == round(r * 4)", "r >= 0.25", "r <= 4", "r != 1", "dK * tL != dL * tK"];
      // Ortak çizim: solda iki kap (K ve L) + ısı kaynağı, sağda iki eğri (kurguya göre kap, kaynak ve başlık değişir)
      const fig = (kap, kaynak, clsK, clsL, etL) => (v, f) => {
        const s = f.svg(380, 230), TK = v.T0 + v.dK, TL = v.T0 + v.dL;
        const lamp = kaynak === "lamba", dal = kaynak === "daldirma";
        const ky = lamp ? 92 : 80, kw = 56;
        for (const [x, c, et] of [[8, clsK, "K"], [76, clsL, etL || "L"]]) {
          s.add(f.isiKap(x, ky, kw, 58, kap, { sivi: 0.6, cls: c, etiket: et, kapak: kap === "tencere" }));
          if (lamp) s.add(f.isitici(x + 8, 28, kw - 16, "lamba")); else if (dal) s.add(f.isitici(x + 8, ky + 8, 16, "daldirma")); else s.add(f.isitici(x, ky + 62, kw, kaynak));
        }
        const ymax = Math.max(TK, TL) + 10;
        s.add(f.isiEgri({
          x: 200, y: 40, w: 110, h: 150, xmax: Math.max(v.tK, v.tL) + 1, ymin: 0, ymax,
          xticks: [...new Set([v.tK, v.tL])], yticks: [...new Set([v.T0, TK, TL])], fx: (x) => f.n(x), fy: (y) => f.n(y),
          xLabel: f.t({ tr: "t (dk)", en: "t (min)", de: "t (min)" }), yLabel: f.t({ tr: "Sıcaklık (°C)", en: "Temperature (°C)", de: "Temperatur (°C)" }),
          curves: [{ pts: [[0, v.T0], [v.tK, TK]], label: "K", dy: -2 }, { pts: [[0, v.T0], [v.tL, TL]], cls: "track", label: "L", dx: -6, dy: -9, a: "end" }],
        }));
        return s;
      };
      return [
        {}, // 1: iki sıvı, özdeş ısıtıcılar (ana şekil)
        { // 2: mutfak, iki tencere + iki ocak
          figure: fig("tencere", "ocak", "liq3", "liq2"),
          text: {
            tr: "Bir mutfakta iki özdeş ocağın üstünde iki tencere aynı güçle ısıtılıyor: birinde m<sub>K</sub> = {mK} g K sıvısı, diğerinde m<sub>L</sub> = {mL} g L sıvısı vardır. Sıvıların sıcaklık–zaman grafikleri şekildeki gibidir. Buna göre öz ısıların oranı c<sub>K</sub> / c<sub>L</sub> kaçtır? (Isı kayıpları ve tencerelerin aldığı ısı önemsizdir; sıvılar hâl değiştirmiyor.)",
            en: "In a kitchen, two pots on two identical hobs are heated with the same power: one holds m<sub>K</sub> = {mK} g of liquid K, the other m<sub>L</sub> = {mL} g of liquid L. Their temperature–time graphs are shown. What is the ratio of the specific heats, c<sub>K</sub> / c<sub>L</sub>? (Heat losses and the heat absorbed by the pots are negligible; the liquids do not change state.)",
            de: "In einer Küche werden zwei Töpfe auf zwei baugleichen Herdplatten gleich stark erhitzt: Der eine enthält m<sub>K</sub> = {mK} g Flüssigkeit K, der andere m<sub>L</sub> = {mL} g Flüssigkeit L. Die Temperatur-Zeit-Diagramme sind abgebildet. Wie groß ist das Verhältnis der spezifischen Wärmekapazitäten c<sub>K</sub> / c<sub>L</sub>? (Wärmeverluste und die von den Töpfen aufgenommene Wärme sind vernachlässigbar; die Flüssigkeiten ändern ihren Aggregatzustand nicht.)",
          },
        },
        { // 3: L sıvısı su: K'nin öz ısısı sorulur (model değişir)
          answer: "r", unit: "cal/g·°C", decimals: 2,
          distractors: ["1 / r", "(mL * dL) / (mK * dK)", "(tK * dL) / (tL * dK)", "(tK * mK * dL) / (tL * mL * dK)"],
          figure: fig("beher", "plaka", "liq3", "liq", "L (su)"),
          text: {
            tr: "Bir kimya deneyinde iki özdeş ısıtıcı plaka, ayrı beherlerde m<sub>K</sub> = {mK} g K sıvısını ve m<sub>L</sub> = {mL} g suyu (L) aynı güçle ısıtıyor. Sıcaklık–zaman grafikleri şekildeki gibidir. K sıvısının öz ısısı kaç cal/g·°C'dır? (c<sub>su</sub> = 1 cal/g·°C; ısı kayıpları önemsizdir, sıvılar hâl değiştirmiyor.)",
            en: "In a chemistry experiment, two identical hot plates heat m<sub>K</sub> = {mK} g of liquid K and m<sub>L</sub> = {mL} g of water (L) in separate beakers with the same power. The temperature–time graphs are shown. What is the specific heat of liquid K in cal/g·°C? (c<sub>water</sub> = 1 cal/g·°C; heat losses are negligible, the liquids do not change state.)",
            de: "In einem Chemieversuch erwärmen zwei baugleiche Heizplatten in getrennten Bechergläsern m<sub>K</sub> = {mK} g Flüssigkeit K und m<sub>L</sub> = {mL} g Wasser (L) mit gleicher Leistung. Die Temperatur-Zeit-Diagramme sind abgebildet. Wie groß ist die spezifische Wärmekapazität der Flüssigkeit K in cal/g·°C? (c<sub>Wasser</sub> = 1 cal/g·°C; Wärmeverluste sind vernachlässigbar, die Flüssigkeiten ändern ihren Aggregatzustand nicht.)",
          },
          steps: {
            tr: ["L sıvısı sudur (c = 1 cal/g·°C). Grafikten L: {mL} g su {tL} dk sürede {dL} °C ısınıyor.", "Isıtıcı gücü: P = m · c · ΔT / t = {mL} · 1 · {dL} / {tL} = {=mL*dL/tL:2} cal/dk (iki ısıtıcı özdeş).", "K sıvısı: {tK} dk sürede {dK} °C ısınıyor. c<sub>K</sub> = P · t / (m · ΔT) = {=mL*dL/tL:2} · {tK} / ({mK} · {dK}) = {r:2} cal/g·°C."],
            en: ["Liquid L is water (c = 1 cal/g·°C). From the graph, {mL} g of water warms by {dL} °C in {tL} min.", "Heater power: P = m · c · ΔT / t = {mL} · 1 · {dL} / {tL} = {=mL*dL/tL:2} cal/min (the two heaters are identical).", "Liquid K warms by {dK} °C in {tK} min. c<sub>K</sub> = P · t / (m · ΔT) = {=mL*dL/tL:2} · {tK} / ({mK} · {dK}) = {r:2} cal/g·°C."],
            de: ["Flüssigkeit L ist Wasser (c = 1 cal/g·°C). Laut Diagramm erwärmen sich {mL} g Wasser in {tL} min um {dL} °C.", "Heizleistung: P = m · c · ΔT / t = {mL} · 1 · {dL} / {tL} = {=mL*dL/tL:2} cal/min (die beiden Heizungen sind baugleich).", "Flüssigkeit K erwärmt sich in {tK} min um {dK} °C. c<sub>K</sub> = P · t / (m · ΔT) = {=mL*dL/tL:2} · {tK} / ({mK} · {dK}) = {r:2} cal/g·°C."],
          },
        },
        { // 4: güneş deneyi, iki lamba (aynı model)
          figure: fig("fincan", "lamba", "liq2", "liq3"),
          text: {
            tr: "Bir güneş enerjisi deneyinde özdeş iki lambanın altına birer kap konuyor: birinde m<sub>K</sub> = {mK} g K, diğerinde m<sub>L</sub> = {mL} g L ısı taşıyıcı sıvısı vardır. Lambalar kaplara eşit güçte ısı aktarıyor. Sıvıların sıcaklık–zaman grafikleri şekildeki gibidir. Buna göre c<sub>K</sub> / c<sub>L</sub> oranı kaçtır? (Isı kayıpları önemsizdir; sıvılar hâl değiştirmiyor.)",
            en: "In a solar-energy experiment, a container is placed under each of two identical lamps: one holds m<sub>K</sub> = {mK} g of heat-transfer liquid K, the other m<sub>L</sub> = {mL} g of liquid L. The lamps pass the same power to the containers. The temperature–time graphs of the liquids are shown. What is the ratio c<sub>K</sub> / c<sub>L</sub>? (Heat losses are negligible; the liquids do not change state.)",
            de: "In einem Solarenergie-Versuch steht unter zwei baugleichen Lampen je ein Gefäß: das eine mit m<sub>K</sub> = {mK} g Wärmeträgerflüssigkeit K, das andere mit m<sub>L</sub> = {mL} g Flüssigkeit L. Die Lampen übertragen gleich viel Leistung auf die Gefäße. Die Temperatur-Zeit-Diagramme der Flüssigkeiten sind abgebildet. Wie groß ist das Verhältnis c<sub>K</sub> / c<sub>L</sub>? (Wärmeverluste sind vernachlässigbar; die Flüssigkeiten ändern ihren Aggregatzustand nicht.)",
          },
        },
        { // 5: K'nin ısıtıcısı n kat güçlü (model değişir)
          vars: { mK: { values: [100, 200, 300] }, mL: { values: [100, 200, 300] }, tK: { values: [2, 3, 4, 6] }, tL: { values: [2, 3, 4, 6] }, dK: { values: [20, 30, 40, 60] }, dL: { values: [20, 30, 40, 60] }, T0: { values: [10, 20] }, n: { values: [2, 3] }, r: "(tK * mL * dL) / (tL * mK * dK)" },
          where: [...BW, "n * r <= 8", "n * r != 1"],
          answer: "n * r", decimals: 2, unit: "",
          distractors: ["r", "r / n", "n * n * r", "n / r"],
          figure: fig("beher", "daldirma", "liq3", "liq2"),
          text: {
            tr: "Bir laboratuvarda ayrı iki beherde m<sub>K</sub> = {mK} g K sıvısı ve m<sub>L</sub> = {mL} g L sıvısı, birer daldırma ısıtıcıyla ısıtılıyor. K'yi ısıtan ısıtıcının gücü, L'yi ısıtanın {n} katıdır. Sıcaklık–zaman grafikleri şekildeki gibidir. Buna göre c<sub>K</sub> / c<sub>L</sub> oranı kaçtır? (Isıtıcıların verdiği ısının tamamı sıvılara geçer; sıvılar hâl değiştirmiyor.)",
            en: "In a laboratory, m<sub>K</sub> = {mK} g of liquid K and m<sub>L</sub> = {mL} g of liquid L in two separate beakers are heated by immersion heaters. The heater in K has {n} times the power of the heater in L. The temperature–time graphs are shown. What is the ratio c<sub>K</sub> / c<sub>L</sub>? (All the heat from the heaters goes into the liquids; the liquids do not change state.)",
            de: "In einem Labor werden in zwei getrennten Bechergläsern m<sub>K</sub> = {mK} g Flüssigkeit K und m<sub>L</sub> = {mL} g Flüssigkeit L mit Tauchsiedern erwärmt. Der Tauchsieder in K hat die {n}-fache Leistung des Tauchsieders in L. Die Temperatur-Zeit-Diagramme sind abgebildet. Wie groß ist das Verhältnis c<sub>K</sub> / c<sub>L</sub>? (Die gesamte Wärme der Tauchsieder geht in die Flüssigkeiten; die Flüssigkeiten ändern ihren Aggregatzustand nicht.)",
          },
          steps: {
            tr: ["Ayrı ısıtıcılar: P<sub>K</sub> = {n} · P<sub>L</sub>. Grafikten K: {tK} dk'da {dK} °C, L: {tL} dk'da {dL} °C.", "c = P · t / (m · ΔT) olduğundan c<sub>K</sub> = {n} · P<sub>L</sub> · {tK} / ({mK} · {dK}),  c<sub>L</sub> = P<sub>L</sub> · {tL} / ({mL} · {dL}).", "c<sub>K</sub> / c<sub>L</sub> = {n} · ({tK} · {mL} · {dL}) / ({tL} · {mK} · {dK}) = {n} · {r:2} = {=n*r:2}. (Sık hata: güç oranını katmamak.)"],
            en: ["The heaters differ: P<sub>K</sub> = {n} · P<sub>L</sub>. From the graph, K: {dK} °C in {tK} min, L: {dL} °C in {tL} min.", "Since c = P · t / (m · ΔT): c<sub>K</sub> = {n} · P<sub>L</sub> · {tK} / ({mK} · {dK}),  c<sub>L</sub> = P<sub>L</sub> · {tL} / ({mL} · {dL}).", "c<sub>K</sub> / c<sub>L</sub> = {n} · ({tK} · {mL} · {dL}) / ({tL} · {mK} · {dK}) = {n} · {r:2} = {=n*r:2}. (Common mistake: leaving out the power ratio.)"],
            de: ["Die Heizungen unterscheiden sich: P<sub>K</sub> = {n} · P<sub>L</sub>. Laut Diagramm K: {dK} °C in {tK} min, L: {dL} °C in {tL} min.", "Mit c = P · t / (m · ΔT): c<sub>K</sub> = {n} · P<sub>L</sub> · {tK} / ({mK} · {dK}),  c<sub>L</sub> = P<sub>L</sub> · {tL} / ({mL} · {dL}).", "c<sub>K</sub> / c<sub>L</sub> = {n} · ({tK} · {mL} · {dL}) / ({tL} · {mK} · {dK}) = {n} · {r:2} = {=n*r:2}. (Häufiger Fehler: das Leistungsverhältnis weglassen.)"],
          },
        },
      ];
    })(),
  });

  // ---------- 2) Sıcaklık–ısı grafiğinden başka kütle için gereken ısı ----------
  // ph = 0: hedef katı bölgede · ph = 1: erime sırasında (kütlenin bir kesri erir) · ph = 2: sıvı bölgede
  add({
    id: "fiz9-isi-grafik-tq-kutle", level: 3,
    vars: {
      m: { values: [200, 400] }, n: { values: [0.5, 1.5, 2, 3] }, M: "n * m",
      Q1: { values: [2, 3, 4] }, dQ2: { values: [4, 6, 8] }, dQ3: { values: [4, 8, 12] },
      Q2: "Q1 + dQ2", Q3: "Q2 + dQ3",
      T0: { values: [-30, -20, -10] }, Te: { values: [20, 30, 40, 50] }, dT3: { values: [40, 60, 80] },
      T3: "Te + dT3", ph: { values: [0, 1, 2] }, fr: { values: [0.25, 0.5, 0.75] },
      Tx: "if(ph == 0, T0 + fr * (Te - T0), if(ph == 1, Te, Te + fr * dT3))",
      Qm: "if(ph == 0, fr * Q1, if(ph == 1, Q1 + fr * dQ2, Q2 + fr * dQ3))",
      Qx: "n * Qm",
    },
    where: ["Tx == round(Tx)", "Qx * 10 == round(Qx * 10)"],
    answer: "Qx", decimals: 1, unit: "kJ",
    distractors: [
      "Qm",                                   // kütle oranını unutmak (grafikteki {m} g için cevap)
      "n * Q3 * (Tx - T0) / (T3 - T0)",       // düz bölgeyi ayrı düşünmeyip tüm grafiği tek doğru gibi okumak
      "if(ph == 1, n * fr * dQ2, n * (Qm + dQ2))", // ph 1: yalnız erime kısmı; ph 0/2: düz bölgeyi gereksiz/çift eklemek
      "if(ph == 0, n * fr * Q2, if(ph == 1, n * (Q1 + dQ2), n * (Q1 + fr * dQ3)))", // düz bölgeyi ΔT'ye katmak / tamamen eritmek / erime ısısını unutmak
      "if(ph == 2, n * Q3, n * Q1)",          // bölgenin tamamını almak
      "Qm / n",                               // kütle oranını ters kullanmak
    ],
    text: T(
      "Kütlesi {m} g olan saf bir katıya verilen ısıya bağlı sıcaklık grafiği şekildeki gibidir. Aynı maddeden alınan M = {M} g kütleli katı bir parça {T0} °C sıcaklıktan başlayarak {if:ph == 1|kütlesinin {if:fr == 0.5|yarısı|{if:fr == 0.25|dörtte biri|dörtte üçü}} eriyinceye kadar|{Tx} °C sıcaklığa kadar} ısıtılırsa kaç kJ ısı gerekir? (Isı kayıpları önemsizdir.)",
      "The graph shows the temperature of a {m} g sample of a pure solid against the heat supplied to it. A solid piece of the same substance with mass M = {M} g, initially at {T0} °C, is heated {if:ph == 1|until {if:fr == 0.5|half|{if:fr == 0.25|one quarter|three quarters}} of its mass has melted|to {Tx} °C}. How much heat, in kJ, is needed? (Heat losses are negligible.)",
      "Das Diagramm zeigt die Temperatur einer Probe von {m} g eines reinen Feststoffs in Abhängigkeit von der zugeführten Wärme. Ein festes Stück desselben Stoffes mit der Masse M = {M} g und der Anfangstemperatur {T0} °C wird erwärmt, {if:ph == 1|bis {if:fr == 0.5|die Hälfte|{if:fr == 0.25|ein Viertel|drei Viertel}} seiner Masse geschmolzen ist|bis es {Tx} °C erreicht}. Wie viel Wärme in kJ ist dafür nötig? (Wärmeverluste sind vernachlässigbar.)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 220);
      s.add(f.graph({
        x: 60, y: 28, w: 205, h: 150, xmax: v.Q3 + 1, ymin: v.T0 < 0 ? v.T0 - 10 : 0, ymax: v.T3 + 10,
        xticks: [v.Q1, v.Q2, v.Q3], yticks: [v.T0, v.Te, v.T3],
        fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: f.t({ tr: "Q (kJ)", en: "Q (kJ)", de: "Q (kJ)" }), yLabel: TLabel(f),
        pts: [[0, v.T0], [v.Q1, v.Te], [v.Q2, v.Te], [v.Q3, v.T3]],
      }));
      return s;
    },
    scenarios: (() => {
      const V = (o) => ({ m: { values: [200, 400] }, n: { values: [0.5, 1.5, 2, 3] }, M: "n * m", Q1: { values: [2, 3, 4] }, dQ2: { values: [4, 6, 8] }, dQ3: { values: [4, 8, 12] }, Q2: "Q1 + dQ2", Q3: "Q2 + dQ3", T0: { values: [-30, -20, -10] }, Te: { values: [20, 30, 40, 50] }, dT3: { values: [40, 60, 80] }, T3: "Te + dT3", ph: { values: [0, 1, 2] }, fr: { values: [0.25, 0.5, 0.75] }, Tx: "if(ph == 0, T0 + fr * (Te - T0), if(ph == 1, Te, Te + fr * dT3))", Qm: "if(ph == 0, fr * Q1, if(ph == 1, Q1 + fr * dQ2, Q2 + fr * dQ3))", Qx: "n * Qm", ...o });
      // hedefin nerede olduğu: erimenin kesri ya da hedef sıcaklık
      const H = {
        tr: "{if:ph == 1|kütlesinin {if:fr == 0.5|yarısı|{if:fr == 0.25|dörtte biri|dörtte üçü}} eriyinceye kadar|{Tx} °C sıcaklığa kadar}",
        en: "{if:ph == 1|until {if:fr == 0.5|half|{if:fr == 0.25|one quarter|three quarters}} of its mass has melted|to {Tx} °C}",
        de: "{if:ph == 1|bis {if:fr == 0.5|die Hälfte|{if:fr == 0.25|ein Viertel|drei Viertel}} seiner Masse geschmolzen ist|bis es {Tx} °C erreicht}",
      };
      // Çizim: solda numune + ısı kaynağı, sağda T–Q eğrisi (başlıkta madde ve kütle)
      const fig = (ad, kap, kapO, kaynak, kaynakEt) => (v, f) => f.isiSahne({
        kap, kapO: { ...kapO, etiket: f.n(v.m) + " g" }, kaynak, kaynakEt: kaynakEt && f.t(kaynakEt),
        baslik: f.t(ad), xmax: v.Q3 + 1, ymin: v.T0 < 0 ? v.T0 - 10 : 0, ymax: v.T3 + 10,
        xticks: [v.Q1, v.Q2, v.Q3], yticks: [v.T0, v.Te, v.T3].filter((x) => x !== 0), fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: "Q (kJ)", yLabel: f.t({ tr: "Sıcaklık (°C)", en: "Temperature (°C)", de: "Temperatur (°C)" }),
        curves: [{ pts: [[0, v.T0], [v.Q1, v.Te], [v.Q2, v.Te], [v.Q3, v.T3]] }],
      });
      return [
        {}, // 1: saf katı (ana şekil)
        { // 2: parafin, test tüpü + ısıtma plakası
          vars: V({ T0: { values: [15, 20, 25] }, Te: { values: [52, 55, 58] }, dT3: { values: [20, 40, 60] } }),
          figure: fig({ tr: "Parafin", en: "Paraffin", de: "Paraffin" }, "tup", { sivi: 0.55, cls: "liq3" }, "plaka", { tr: "ısıtma plakası", en: "hot plate", de: "Heizplatte" }),
          text: {
            tr: `Bir test tüpündeki {m} g saf parafinin, ısıtma plakasından aldığı ısıya göre sıcaklık değişimi şekilde verilmiştir. Aynı parafinden alınan M = {M} g kütleli katı bir parça {T0} °C'den başlayarak ${H.tr} ısıtılmak isteniyor. Gereken ısı kaç kJ'dür? (Isı kayıpları önemsizdir.)`,
            en: `The figure shows how the temperature of {m} g of pure paraffin in a test tube changes with the heat it takes from a hot plate. A solid piece of the same paraffin with mass M = {M} g, starting at {T0} °C, is to be heated ${H.en}. How much heat in kJ is required? (Heat losses are negligible.)`,
            de: `Die Abbildung zeigt, wie sich die Temperatur von {m} g reinem Paraffin in einem Reagenzglas mit der von einer Heizplatte aufgenommenen Wärme ändert. Ein festes Stück desselben Paraffins mit der Masse M = {M} g soll, von {T0} °C ausgehend, erwärmt werden, ${H.de}. Wie viel Wärme in kJ ist dafür nötig? (Wärmeverluste sind vernachlässigbar.)`,
          },
        },
        { // 3: kalay külçe, dökümhane ocağı
          vars: V({ T0: { values: [20, 24, 28] }, Te: { values: [232] }, dT3: { values: [40, 60, 80] } }),
          figure: fig({ tr: "Kalay", en: "Tin", de: "Zinn" }, "blok", { cls: "obj" }, "ocak", { tr: "döküm ocağı", en: "casting furnace", de: "Gießofen" }),
          text: {
            tr: `Bir dökümhanede kütlesi {m} g olan kalay külçesine verilen ısıya karşılık sıcaklığın nasıl değiştiği şekilde görülmektedir. Aynı kalaydan dökülmüş M = {M} g kütleli bir külçe {T0} °C'den başlayarak ${H.tr} ısıtılıyor. Külçeye verilmesi gereken ısı kaç kJ'dür? (Isı kayıpları önemsizdir.)`,
            en: `The figure shows how the temperature of a {m} g tin ingot in a foundry changes with the heat supplied to it. An ingot of the same tin with mass M = {M} g, starting at {T0} °C, is heated ${H.en}. How much heat in kJ must be supplied to the ingot? (Heat losses are negligible.)`,
            de: `Die Abbildung zeigt, wie sich die Temperatur eines {m} g schweren Zinnbarrens in einer Gießerei mit der zugeführten Wärme ändert. Ein Barren aus demselben Zinn mit der Masse M = {M} g wird, von {T0} °C ausgehend, erwärmt, ${H.de}. Wie viel Wärme in kJ muss dem Barren zugeführt werden? (Wärmeverluste sind vernachlässigbar.)`,
          },
        },
        { // 4: kakao yağı, benmari
          vars: V({ T0: { values: [10, 14, 18] }, Te: { values: [34] }, dT3: { values: [16, 24, 32] } }),
          figure: fig({ tr: "Kakao yağı", en: "Cocoa butter", de: "Kakaobutter" }, "fincan", { sivi: 0.5, cls: "liq2" }, "plaka", { tr: "benmari", en: "double boiler", de: "Wasserbad" }),
          text: {
            tr: `Bir çikolata atölyesinde benmaride bekleyen {m} g kakao yağının aldığı ısıya göre sıcaklık değişimi şekildeki gibidir. Aynı yağdan alınan M = {M} g kütleli katı bir parça {T0} °C'den başlayarak ${H.tr} ısıtılırsa benmarinin vermesi gereken ısı kaç kJ olur? (Isı kayıpları önemsizdir.)`,
            en: `In a chocolate workshop, {m} g of cocoa butter sits in a double boiler; its temperature against the heat it absorbs is shown. A solid piece of the same butter with mass M = {M} g, starting at {T0} °C, is heated ${H.en}. How many kJ must the double boiler supply? (Heat losses are negligible.)`,
            de: `In einer Schokoladenmanufaktur steht {m} g Kakaobutter im Wasserbad; ihre Temperatur in Abhängigkeit von der aufgenommenen Wärme ist abgebildet. Ein festes Stück derselben Butter mit der Masse M = {M} g wird, von {T0} °C ausgehend, erwärmt, ${H.de}. Wie viel kJ muss das Wasserbad dafür liefern? (Wärmeverluste sind vernachlässigbar.)`,
          },
        },
        { // 5: buz, yalıtılmış kap + daldırma ısıtıcı
          vars: V({ T0: { values: [-30, -20, -10] }, Te: { values: [0] }, dT3: { values: [40, 60, 80] } }),
          figure: fig({ tr: "Buz", en: "Ice", de: "Eis" }, "kalorimetre", { sivi: 0.12, buz: 4, termo: true, kapak: true }, "daldirma", { tr: "daldırma ısıtıcı", en: "immersion heater", de: "Tauchsieder" }),
          text: {
            tr: `Yalıtılmış bir kaba konan {m} g saf buzun, daldırma ısıtıcıdan aldığı ısıya bağlı sıcaklık grafiği şekilde verilmiştir. Aynı buzdan alınan M = {M} g kütleli bir parça {T0} °C'den başlayarak ${H.tr} ısıtılırsa kaç kJ ısı gerekir? (Isı kayıpları önemsizdir.)`,
            en: `The figure gives the temperature of {m} g of pure ice in an insulated container against the heat it receives from an immersion heater. A piece of the same ice with mass M = {M} g, starting at {T0} °C, is heated ${H.en}. How many kJ of heat are needed? (Heat losses are negligible.)`,
            de: `Die Abbildung zeigt die Temperatur von {m} g reinem Eis in einem isolierten Gefäß in Abhängigkeit von der Wärme, die es von einem Tauchsieder erhält. Ein Stück desselben Eises mit der Masse M = {M} g wird, von {T0} °C ausgehend, erwärmt, ${H.de}. Wie viel kJ Wärme sind dafür nötig? (Wärmeverluste sind vernachlässigbar.)`,
          },
        },
      ];
    })(),
  });

  // ---------- 3) İki katının grafiklerini karşılaştırma (yargı) ----------
  // Özdeş ısıtıcı → verilen ısı süreyle orantılı. Isı sığası C ∝ t / ΔT, öz ısı c = C / m, erime ısısı ∝ süre / m.
  // Sıvı bölge: 2 dk'da rK / rL °C artış → c(sıvı) ∝ 2 / (r · m). Karşılaştırmalar tam sayılarla (çapraz çarpım).
  add({
    id: "fiz9-isi-grafik-iki-madde-yargi", level: 3,
    vars: {
      mK: { values: [100, 200, 300] }, mL: { values: [100, 200, 300] },
      T0: { values: [10, 20] }, TeK: { values: [40, 60, 80] }, TeL: { values: [40, 60, 80] },
      tK1: { values: [2, 4, 6] }, tL1: { values: [2, 4, 6] }, dK: { values: [2, 4, 6] }, dL: { values: [2, 4, 6] },
      rK: { values: [20, 40] }, rL: { values: [20, 40] },
      tK2: "tK1 + dK", tL2: "tL1 + dL", TfK: "TeK + rK", TfL: "TeL + rL",
      q1: { values: [0, 1] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      cmpC: "tK1 * (TeL - T0) - tL1 * (TeK - T0)",                // > 0 → katı hâlde C_K > C_L
      cmpS: "tK1 * (TeL - T0) * mL - tL1 * (TeK - T0) * mK",      // > 0 → katı hâlde c_K > c_L
      cmpQ: "rL * mL - rK * mK",                                  // > 0 → sıvı hâlde c_K > c_L
      cmpE: "dK * mL - dL * mK",                                  // > 0 → erime ısısı K > L
      v1: "if(q1, if(s1, cmpQ > 0, cmpQ < 0), if(s1, cmpC > 0, cmpC < 0))",
      v2: "if(s2, cmpS > 0, cmpS < 0)",
      v3: "if(s3, cmpE > 0, cmpE < 0)",
    },
    where: [
      "TeK != TeL", "TfK != TfL or tK2 != tL2",
      // bir eğrinin ucu diğerinin düz bölgesine denk gelmesin (grafik karışmasın)
      "TfL != TeK or tL2 + 2 < tK1 or tL2 + 2 > tK2", "TfK != TeL or tK2 + 2 < tL1 or tK2 + 2 > tL2",
      "cmpC != 0", "cmpS != 0", "cmpQ != 0", "cmpE != 0", "v1 + v2 + v3 >= 1"],
    statements: [
      {
        text: T("{if:q1|Sıvı|Katı} hâldeyken {if:s1|K|L} maddesinin {if:q1|öz ısısı|ısı sığası} diğerininkinden büyüktür.", "In the {if:q1|liquid|solid} state, the {if:q1|specific heat|heat capacity} of {if:s1|K|L} is larger than that of the other substance.", "Im {if:q1|flüssigen|festen} Zustand ist die {if:q1|spezifische Wärmekapazität|Wärmekapazität} von {if:s1|K|L} größer als die des anderen Stoffes."),
        truth: "v1",
      },
      {
        text: T("Katı hâldeyken {if:s2|K|L} maddesinin öz ısısı diğerininkinden büyüktür.", "In the solid state, the specific heat of {if:s2|K|L} is larger than that of the other substance.", "Im festen Zustand ist die spezifische Wärmekapazität von {if:s2|K|L} größer als die des anderen Stoffes."),
        truth: "v2",
      },
      {
        text: T("{if:s3|K|L} maddesinin erime ısısı diğerininkinden büyüktür.", "The latent heat of fusion of {if:s3|K|L} is larger than that of the other substance.", "Die spezifische Schmelzwärme von {if:s3|K|L} ist größer als die des anderen Stoffes."),
        truth: "v3",
      },
    ],
    text: T(
      "Kütleleri m<sub>K</sub> = {mK} g ve m<sub>L</sub> = {mL} g olan saf katı K ve L maddeleri, özdeş iki ısıtıcıyla ayrı ayrı ısıtılıyor. Maddelerin sıcaklık–zaman grafikleri şekildeki gibidir. (Isı kayıpları önemsizdir.) Buna göre,",
      "Pure solids K and L, with masses m<sub>K</sub> = {mK} g and m<sub>L</sub> = {mL} g, are heated separately by two identical heaters. Their temperature–time graphs are shown. (Heat losses are negligible.)",
      "Die reinen Feststoffe K und L mit den Massen m<sub>K</sub> = {mK} g und m<sub>L</sub> = {mL} g werden getrennt mit zwei baugleichen Heizungen erwärmt. Ihre Temperatur-Zeit-Diagramme sind abgebildet. (Wärmeverluste sind vernachlässigbar.)",
    ),
    figure: (v, f) => {
      const s = f.svg(350, 220);
      const ptsK = [[0, v.T0], [v.tK1, v.TeK], [v.tK2, v.TeK], [v.tK2 + 2, v.TfK]];
      const ptsL = [[0, v.T0], [v.tL1, v.TeL], [v.tL2, v.TeL], [v.tL2 + 2, v.TfL]];
      s.add(twoGraphs(f, {
        x: 60, y: 28, w: 220, h: 150, xmax: Math.max(v.tK2, v.tL2) + 3, ymin: 0, ymax: Math.max(v.TfK, v.TfL) + 10,
        xticks: uniq([v.tK1, v.tK2, v.tK2 + 2, v.tL1, v.tL2, v.tL2 + 2]), yticks: uniq([v.T0, v.TeK, v.TeL, v.TfK, v.TfL]),
        fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: tLabel(f), yLabel: TLabel(f),
      }, ptsK, ptsL));
      return s;
    },
    scenarios: (() => {
      // Ortak çizim: solda K ve L numuneleri + ısı kaynakları, sağda iki eğri (kurguya göre kap/kaynak değişir)
      const fig = (kap, kaynak, clsK, clsL, ko) => (v, f) => f.isiIkili({
        kap, kaynak, clsK, clsL, kapOK: ko, kapOL: ko,
        xmax: Math.max(v.tK2, v.tL2) + 3, ymin: 0, ymax: Math.max(v.TfK, v.TfL) + 10,
        xticks: [...new Set([v.tK1, v.tK2, v.tK2 + 2, v.tL1, v.tL2, v.tL2 + 2])], yticks: [...new Set([v.T0, v.TeK, v.TeL, v.TfK, v.TfL])], fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: f.t({ tr: "t (dk)", en: "t (min)", de: "t (min)" }), yLabel: f.t({ tr: "Sıcaklık (°C)", en: "Temperature (°C)", de: "Temperatur (°C)" }),
        curves: [{ pts: [[0, v.T0], [v.tK1, v.TeK], [v.tK2, v.TeK], [v.tK2 + 2, v.TfK]], label: "K", dy: -3 }, { pts: [[0, v.T0], [v.tL1, v.TeL], [v.tL2, v.TeL], [v.tL2 + 2, v.TfL]], cls: "track", label: "L", dy: 3 }],
      });
      return [
        {}, // 1: saf katılar (ana şekil)
        { // 2: metal atölyesi, iki külçe + iki ocak
          figure: fig("blok", "ocak", "obj", "obj"),
          text: {
            tr: "Bir metal atölyesinde kütleleri m<sub>K</sub> = {mK} g ve m<sub>L</sub> = {mL} g olan saf katı K ve L alaşım külçeleri, özdeş iki ocakla ayrı ayrı ısıtılıyor. Külçelerin sıcaklık–zaman grafikleri şekildeki gibidir. (Isı kayıpları önemsizdir.) Buna göre,",
            en: "In a metal workshop, pure solid alloy ingots K and L, with masses m<sub>K</sub> = {mK} g and m<sub>L</sub> = {mL} g, are heated separately on two identical stoves. Their temperature–time graphs are shown. (Heat losses are negligible.)",
            de: "In einer Metallwerkstatt werden die reinen festen Legierungsbarren K und L mit den Massen m<sub>K</sub> = {mK} g und m<sub>L</sub> = {mL} g getrennt auf zwei baugleichen Öfen erwärmt. Ihre Temperatur-Zeit-Diagramme sind abgebildet. (Wärmeverluste sind vernachlässigbar.)",
          },
        },
        { // 3: mum atölyesi, test tüpleri + ısıtma plakaları
          figure: fig("tup", "plaka", "liq3", "liq2"),
          text: {
            tr: "Bir mum atölyesinde kütleleri m<sub>K</sub> = {mK} g ve m<sub>L</sub> = {mL} g olan saf katı K ve L mum türleri, ısıtma plakaları üstündeki tüplerde aynı güçle ısıtılıyor. Mumların sıcaklık–zaman grafikleri şekildeki gibidir. (Isı kayıpları önemsizdir.) Buna göre,",
            en: "In a candle workshop, pure solid wax types K and L, with masses m<sub>K</sub> = {mK} g and m<sub>L</sub> = {mL} g, are heated with the same power in tubes on two hot plates. Their temperature–time graphs are shown. (Heat losses are negligible.)",
            de: "In einer Kerzenwerkstatt werden die reinen festen Wachssorten K und L mit den Massen m<sub>K</sub> = {mK} g und m<sub>L</sub> = {mL} g in Reagenzgläsern auf zwei Heizplatten mit gleicher Leistung erwärmt. Ihre Temperatur-Zeit-Diagramme sind abgebildet. (Wärmeverluste sind vernachlässigbar.)",
          },
        },
        { // 4: laboratuvar, tüplerde daldırma ısıtıcılar
          figure: fig("tup", "daldirma", "liq", "liq3"),
          text: {
            tr: "Bir malzeme laboratuvarında kütleleri m<sub>K</sub> = {mK} g ve m<sub>L</sub> = {mL} g olan bilinmeyen saf katı K ve L numuneleri, birer tüpte özdeş daldırma ısıtıcılarla ısıtılıyor. Numunelerin sıcaklık–zaman grafikleri şekildeki gibidir. (Isı kayıpları önemsizdir.) Buna göre,",
            en: "In a materials lab, unknown pure solid samples K and L, with masses m<sub>K</sub> = {mK} g and m<sub>L</sub> = {mL} g, are each heated in a tube by identical immersion heaters. Their temperature–time graphs are shown. (Heat losses are negligible.)",
            de: "In einem Materiallabor werden unbekannte reine Feststoffproben K und L mit den Massen m<sub>K</sub> = {mK} g und m<sub>L</sub> = {mL} g jeweils in einem Röhrchen mit baugleichen Tauchsiedern erwärmt. Ihre Temperatur-Zeit-Diagramme sind abgebildet. (Wärmeverluste sind vernachlässigbar.)",
          },
        },
        { // 5: pastane, iki lamba altında yağ blokları
          figure: fig("fincan", "lamba", "liq2", "liq3"),
          text: {
            tr: "Bir pastanede kütleleri m<sub>K</sub> = {mK} g ve m<sub>L</sub> = {mL} g olan saf katı K ve L yağ blokları, özdeş iki kızılötesi lambanın altında ayrı kaplarda ısıtılıyor. Blokların sıcaklık–zaman grafikleri şekildeki gibidir. (Isı kayıpları önemsizdir.) Buna göre,",
            en: "In a pastry shop, pure solid fat blocks K and L, with masses m<sub>K</sub> = {mK} g and m<sub>L</sub> = {mL} g, are heated in separate containers under two identical infrared lamps. Their temperature–time graphs are shown. (Heat losses are negligible.)",
            de: "In einer Konditorei werden die reinen festen Fettblöcke K und L mit den Massen m<sub>K</sub> = {mK} g und m<sub>L</sub> = {mL} g in getrennten Schalen unter zwei baugleichen Infrarotlampen erwärmt. Ihre Temperatur-Zeit-Diagramme sind abgebildet. (Wärmeverluste sind vernachlässigbar.)",
          },
        },
      ];
    })(),
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-isi-grafik-ozisi-oran": {
      tr: [
        "Isıtıcılar özdeş olduğundan eşit sürede eşit ısı verir: Q = P · t.",
        "Grafikten: K sıvısı t<sub>K</sub> = {tK} dk sürede ΔT<sub>K</sub> = {dK} °C, L sıvısı t<sub>L</sub> = {tL} dk sürede ΔT<sub>L</sub> = {dL} °C ısınıyor.",
        "Q = m · c · ΔT → c = P · t / (m · ΔT). Grafiğin eğimi ΔT / t = P / (m · c) olduğundan eğim büyükse m · c küçüktür.",
        "c<sub>K</sub> = P · {tK} / ({mK} · {dK}),  c<sub>L</sub> = P · {tL} / ({mL} · {dL}). P sadeleşir.",
        "c<sub>K</sub> / c<sub>L</sub> = ({tK} · {mL} · {dL}) / ({tL} · {mK} · {dK}) = {=tK*mL*dL} / {=tL*mK*dK} = {r:2}.",
      ],
      en: [
        "The heaters are identical, so they supply equal heat in equal times: Q = P · t.",
        "From the graph: liquid K warms by ΔT<sub>K</sub> = {dK} °C in t<sub>K</sub> = {tK} min, liquid L warms by ΔT<sub>L</sub> = {dL} °C in t<sub>L</sub> = {tL} min.",
        "Q = m · c · ΔT → c = P · t / (m · ΔT). The slope ΔT / t = P / (m · c), so a steeper line means a smaller m · c.",
        "c<sub>K</sub> = P · {tK} / ({mK} · {dK}),  c<sub>L</sub> = P · {tL} / ({mL} · {dL}). P cancels.",
        "c<sub>K</sub> / c<sub>L</sub> = ({tK} · {mL} · {dL}) / ({tL} · {mK} · {dK}) = {=tK*mL*dL} / {=tL*mK*dK} = {r:2}.",
      ],
      de: [
        "Die Heizungen sind baugleich und geben in gleicher Zeit gleich viel Wärme ab: Q = P · t.",
        "Aus dem Diagramm: Flüssigkeit K erwärmt sich in t<sub>K</sub> = {tK} min um ΔT<sub>K</sub> = {dK} °C, Flüssigkeit L in t<sub>L</sub> = {tL} min um ΔT<sub>L</sub> = {dL} °C.",
        "Q = m · c · ΔT → c = P · t / (m · ΔT). Die Steigung ist ΔT / t = P / (m · c); eine steilere Gerade bedeutet ein kleineres m · c.",
        "c<sub>K</sub> = P · {tK} / ({mK} · {dK}),  c<sub>L</sub> = P · {tL} / ({mL} · {dL}). P kürzt sich.",
        "c<sub>K</sub> / c<sub>L</sub> = ({tK} · {mL} · {dL}) / ({tL} · {mK} · {dK}) = {=tK*mL*dL} / {=tL*mK*dK} = {r:2}.",
      ],
    },
    "fiz9-isi-grafik-tq-kutle": {
      tr: [
        "Grafiği bölgelere ayıralım ({m} g için): 0–{Q1} kJ katı {T0} °C → {Te} °C; {Q1}–{Q2} kJ erime ({Te} °C sabit); {Q2}–{Q3} kJ sıvı {Te} °C → {T3} °C.",
        "{if:ph == 0|Hedef {Tx} °C katı bölgede. Katı bölgede ısı sıcaklık artışıyla orantılıdır: {=Tx-T0} °C / {=Te-T0} °C = {fr} → Q = {fr} · {Q1} = {=Qm} kJ ({m} g için).|{if:ph == 1|{Te} °C sıcaklığa ısınma {Q1} kJ. Düz bölgenin tamamı ({dQ2} kJ) bütün kütleyi eritir; kütlenin {fr} kesri için {fr} · {dQ2} = {=fr*dQ2} kJ. Toplam ({m} g için): {Q1} + {=fr*dQ2} = {=Qm} kJ.|{Te} °C sıcaklığa ısınma ve tamamen erime {Q2} kJ. Sıvı bölgede ısı sıcaklık artışıyla orantılı: {=Tx-Te} °C / {dT3} °C = {fr} → {fr} · {dQ3} = {=fr*dQ3} kJ. Toplam ({m} g için): {Q2} + {=fr*dQ3} = {=Qm} kJ.}}",
        "Isı kütleyle orantılıdır (Q = m · c · ΔT ve Q = m · L): M / m = {M} / {m} = {n}. Q = {n} · {=Qm} = {Qx:1} kJ.",
        "Dikkat: düz bölgede sıcaklık değişmez; bu bölgedeki ısı ΔT'ye değil hâl değişimine (Q = m · L) harcanır. Grafiği tek bir doğru gibi okumak yanlış sonuç verir.",
      ],
      en: [
        "Split the graph into regions (for {m} g): 0–{Q1} kJ solid {T0} °C → {Te} °C; {Q1}–{Q2} kJ melting (constant {Te} °C); {Q2}–{Q3} kJ liquid {Te} °C → {T3} °C.",
        "{if:ph == 0|The target {Tx} °C lies in the solid region. There the heat is proportional to the temperature rise: {=Tx-T0} °C / {=Te-T0} °C = {fr} → Q = {fr} · {Q1} = {=Qm} kJ (for {m} g).|{if:ph == 1|Warming to {Te} °C takes {Q1} kJ. The whole flat part ({dQ2} kJ) melts the whole mass; for a fraction {fr} of the mass: {fr} · {dQ2} = {=fr*dQ2} kJ. Total (for {m} g): {Q1} + {=fr*dQ2} = {=Qm} kJ.|Warming to {Te} °C and melting completely takes {Q2} kJ. In the liquid region the heat is proportional to the temperature rise: {=Tx-Te} °C / {dT3} °C = {fr} → {fr} · {dQ3} = {=fr*dQ3} kJ. Total (for {m} g): {Q2} + {=fr*dQ3} = {=Qm} kJ.}}",
        "Heat is proportional to mass (Q = m · c · ΔT and Q = m · L): M / m = {M} / {m} = {n}. Q = {n} · {=Qm} = {Qx:1} kJ.",
        "Careful: the temperature does not change on the flat part; that heat goes into the change of state (Q = m · L), not into ΔT. Reading the graph as a single straight line gives a wrong result.",
      ],
      de: [
        "Das Diagramm in Abschnitte teilen (für {m} g): 0–{Q1} kJ fest {T0} °C → {Te} °C; {Q1}–{Q2} kJ Schmelzen (konstant {Te} °C); {Q2}–{Q3} kJ flüssig {Te} °C → {T3} °C.",
        "{if:ph == 0|Die Zieltemperatur {Tx} °C liegt im festen Bereich. Dort ist die Wärme proportional zum Temperaturanstieg: {=Tx-T0} °C / {=Te-T0} °C = {fr} → Q = {fr} · {Q1} = {=Qm} kJ (für {m} g).|{if:ph == 1|Erwärmen auf {Te} °C braucht {Q1} kJ. Der ganze waagerechte Abschnitt ({dQ2} kJ) schmilzt die ganze Masse; für den Anteil {fr} der Masse: {fr} · {dQ2} = {=fr*dQ2} kJ. Gesamt (für {m} g): {Q1} + {=fr*dQ2} = {=Qm} kJ.|Erwärmen auf {Te} °C und vollständiges Schmelzen brauchen {Q2} kJ. Im flüssigen Bereich ist die Wärme proportional zum Temperaturanstieg: {=Tx-Te} °C / {dT3} °C = {fr} → {fr} · {dQ3} = {=fr*dQ3} kJ. Gesamt (für {m} g): {Q2} + {=fr*dQ3} = {=Qm} kJ.}}",
        "Die Wärme ist proportional zur Masse (Q = m · c · ΔT und Q = m · L): M / m = {M} / {m} = {n}. Q = {n} · {=Qm} = {Qx:1} kJ.",
        "Achtung: Im waagerechten Abschnitt ändert sich die Temperatur nicht; diese Wärme dient der Zustandsänderung (Q = m · L), nicht dem ΔT. Wer das Diagramm als eine einzige Gerade liest, erhält ein falsches Ergebnis.",
      ],
    },
    "fiz9-isi-grafik-iki-madde-yargi": {
      tr: [
        "Isıtıcılar özdeş: verilen ısı süreyle orantılıdır (Q = P · t). Isı sığası C = Q / ΔT ∝ t / ΔT, öz ısı c = C / m.",
        "{if:q1|Sıvı bölge: ikisi de 2 dk sürede ısınıyor (K: {rK} °C, L: {rL} °C). c ∝ 2 / (m · ΔT): K için m · ΔT = {mK} · {rK} = {=mK*rK}, L için {mL} · {rL} = {=mL*rL}; çarpımı küçük olanın öz ısısı büyüktür.|Katı bölge: C<sub>K</sub> ∝ {tK1} / ({TeK} − {T0}) = {=tK1/(TeK-T0):3},  C<sub>L</sub> ∝ {tL1} / ({TeL} − {T0}) = {=tL1/(TeL-T0):3}.} → I. yargı {if:v1|doğru|yanlış}.",
        "Katı hâlde öz ısı c = C / m: c<sub>K</sub> ∝ {=tK1/(TeK-T0):3} / {mK} = {=1000*tK1/((TeK-T0)*mK):3}·10⁻³,  c<sub>L</sub> ∝ {=tL1/(TeL-T0):3} / {mL} = {=1000*tL1/((TeL-T0)*mL):3}·10⁻³ → II. yargı {if:v2|doğru|yanlış}.",
        "Düz bölgeler erimedir. Erime ısısı λ = Q / m ∝ süre / m: K için {dK} / {mK}, L için {dL} / {mL} → III. yargı {if:v3|doğru|yanlış}.",
        "Kısaca: aynı ısıtıcıyla ısıtılan maddelerde eğim büyükse ısı sığası (m · c) küçüktür; düz bölge uzunsa hâl değişimi için gereken ısı büyüktür.",
      ],
      en: [
        "The heaters are identical, so the heat supplied is proportional to time (Q = P · t). Heat capacity C = Q / ΔT ∝ t / ΔT, specific heat c = C / m.",
        "{if:q1|Liquid region: both warm for 2 min (K: {rK} °C, L: {rL} °C). c ∝ 2 / (m · ΔT): m · ΔT = {mK} · {rK} = {=mK*rK} for K and {mL} · {rL} = {=mL*rL} for L; the smaller product means the larger specific heat.|Solid region: C<sub>K</sub> ∝ {tK1} / ({TeK} − {T0}) = {=tK1/(TeK-T0):3},  C<sub>L</sub> ∝ {tL1} / ({TeL} − {T0}) = {=tL1/(TeL-T0):3}.} → statement I is {if:v1|true|false}.",
        "Specific heat in the solid state c = C / m: c<sub>K</sub> ∝ {=tK1/(TeK-T0):3} / {mK} = {=1000*tK1/((TeK-T0)*mK):3}·10⁻³,  c<sub>L</sub> ∝ {=tL1/(TeL-T0):3} / {mL} = {=1000*tL1/((TeL-T0)*mL):3}·10⁻³ → statement II is {if:v2|true|false}.",
        "The flat parts are melting. Latent heat λ = Q / m ∝ duration / m: {dK} / {mK} for K, {dL} / {mL} for L → statement III is {if:v3|true|false}.",
        "In short: with identical heaters, a steeper slope means a smaller heat capacity (m · c); a longer flat part means more heat for the change of state.",
      ],
      de: [
        "Die Heizungen sind baugleich, die zugeführte Wärme ist also proportional zur Zeit (Q = P · t). Wärmekapazität C = Q / ΔT ∝ t / ΔT, spezifische Wärmekapazität c = C / m.",
        "{if:q1|Flüssiger Bereich: Beide werden 2 min erwärmt (K: {rK} °C, L: {rL} °C). c ∝ 2 / (m · ΔT): m · ΔT = {mK} · {rK} = {=mK*rK} für K und {mL} · {rL} = {=mL*rL} für L; das kleinere Produkt bedeutet die größere spezifische Wärmekapazität.|Fester Bereich: C<sub>K</sub> ∝ {tK1} / ({TeK} − {T0}) = {=tK1/(TeK-T0):3},  C<sub>L</sub> ∝ {tL1} / ({TeL} − {T0}) = {=tL1/(TeL-T0):3}.} → Aussage I ist {if:v1|richtig|falsch}.",
        "Spezifische Wärmekapazität im festen Zustand c = C / m: c<sub>K</sub> ∝ {=tK1/(TeK-T0):3} / {mK} = {=1000*tK1/((TeK-T0)*mK):3}·10⁻³,  c<sub>L</sub> ∝ {=tL1/(TeL-T0):3} / {mL} = {=1000*tL1/((TeL-T0)*mL):3}·10⁻³ → Aussage II ist {if:v2|richtig|falsch}.",
        "Die waagerechten Abschnitte sind das Schmelzen. Schmelzwärme λ = Q / m ∝ Dauer / m: {dK} / {mK} für K, {dL} / {mL} für L → Aussage III ist {if:v3|richtig|falsch}.",
        "Kurz: Bei baugleichen Heizungen bedeutet eine steilere Steigung eine kleinere Wärmekapazität (m · c); ein längerer waagerechter Abschnitt bedeutet mehr Wärme für die Zustandsänderung.",
      ],
    },
  });
})();
