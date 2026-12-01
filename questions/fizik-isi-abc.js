// FİZİK · Isı ve sıcaklık — hesaplamalı, çok adımlı problemler (buz-su karışımı: tam ve kısmi
//   erime, ocakta ısıtma ve buharlaşma, kalorimetre ile öz ısı).
// Tüm sorular ve metinler bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından
// alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
// Sabitler: c_su = 1 cal/g·°C = 4200 J/kg·°C, c_buz = 0,5 cal/g·°C, L_erime = 80 cal/g,
//   L_buharlaşma = 2260 J/g (2,26·10⁶ J/kg).
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda (yuvarlanmış hâlde)
// hepsinin birbirinden ve doğru cevaptan farklı, fiziksel olarak akla yatkın olmasını sağlar.

(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", ...t });
  // a, b, c… ifadelerinin k ondalıkla yuvarlanınca hepsi farklı olsun (ikili koşullar)
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };

  // Ortak karar adımı (iki buz şablonu): sıcak su 0 °C'ye inerken verebileceği ısı, buzun
  // tamamını eritmeye yeter mi? Yol A: yeter → denge 0 °C'nin üstünde. Yol B: yetmez → denge 0 °C.
  const ICE_DATA = T(
    "(c<sub>buz</sub> = 0,5 cal/g·°C, c<sub>su</sub> = 1 cal/g·°C, buzun erime ısısı L<sub>e</sub> = 80 cal/g; kabın aldığı ısı önemsizdir.)",
    "(c<sub>ice</sub> = 0.5 cal/g·°C, c<sub>water</sub> = 1 cal/g·°C, latent heat of fusion of ice L<sub>f</sub> = 80 cal/g; the heat absorbed by the container is negligible.)",
    "(c<sub>Eis</sub> = 0,5 cal/g·°C, c<sub>Wasser</sub> = 1 cal/g·°C, Schmelzwärme von Eis L<sub>s</sub> = 80 cal/g; die vom Gefäß aufgenommene Wärme ist vernachlässigbar.)",
  );

  // ---------- buz + sıcak su (yol A): buzun tamamı erir ----------
  add({
    id: "fiz9-isi-buz-su-denge", topic: "isi", grade: 9, level: 3,
    vars: {
      mb: { values: [50, 100, 150, 200] },
      Tb: { values: [-30, -20, -10] },
      ms: { min: 300, max: 800, step: 100 },
      Ts: { values: [50, 60, 70, 80, 90] },
      Q1: "mb * 0.5 * (0 - Tb)",
      Q2: "mb * 80",
      Qs: "ms * Ts",
      Teq: "(Qs - Q1 - Q2) / (ms + mb)",
      d1: "(Qs - Q1) / (ms + mb)",          // erime ısısı unutuldu
      d2: "(Qs - Q2) / (ms + mb)",          // buzun 0 °C'ye ısınması unutuldu
      d3: "(Qs + mb * Tb) / (ms + mb)",     // buz, su gibi düşünüldü (yalnız ağırlıklı ortalama)
      d4: "(Qs - Q1 - Q2) / ms",            // eriyen buzun suyunun ısınması unutuldu
    },
    where: ["Qs > Q1 + Q2", "Teq == round(Teq)", "d3 > 0", ...distinct(["Teq", "d1", "d2", "d3", "d4"], 0)],
    answer: "Teq", unit: "°C",
    distractors: ["d1", "d2", "d3", "d4"],
    text: {
      tr: "Isıca yalıtılmış bir kapta {Ts} °C sıcaklıkta {ms} g su vardır. Kaba sıcaklığı {Tb} °C olan {mb} g buz atılıyor. Isıl denge sağlandığında kaptaki suyun sıcaklığı kaç °C olur? " + ICE_DATA.tr,
      en: "A thermally insulated container holds {ms} g of water at {Ts} °C. {mb} g of ice at {Tb} °C is dropped into it. What is the temperature of the water in the container at thermal equilibrium, in °C? " + ICE_DATA.en,
      de: "In einem wärmeisolierten Gefäß befinden sich {ms} g Wasser mit {Ts} °C. Es werden {mb} g Eis mit {Tb} °C hineingegeben. Welche Temperatur in °C hat das Wasser im thermischen Gleichgewicht? " + ICE_DATA.de,
    },
  });

  // ---------- buz + ılık su (yol B): buzun bir kısmı kalır, denge 0 °C ----------
  add({
    id: "fiz9-isi-buz-kismi-erime", topic: "isi", grade: 9, level: 3,
    vars: {
      mb: { values: [200, 250, 300, 400, 500] },
      Tb: { values: [-20, -10] },
      ms: { min: 100, max: 400, step: 50 },
      Ts: { values: [20, 30, 40, 50, 60] },
      Q1: "mb * 0.5 * (0 - Tb)",
      Q2: "mb * 80",
      Qs: "ms * Ts",
      x: "(Qs - Q1) / 80",                  // eriyen buz kütlesi
      k: "mb - x",                          // kalan buz
      d1: "mb - Qs / 80",                   // buzun 0 °C'ye ısınması unutuldu
      d2: "x",                              // kalan yerine eriyen kütle verildi
      d3: "mb - (Qs - 2 * Q1) / 80",        // c_buz = 1 alındı (buz, su gibi)
      d4: "ms + x",                         // kaptaki su kütlesi verildi (kütleler karıştı)
    },
    where: ["Qs >= 2 * Q1", "Qs < Q1 + Q2", "x == round(x)", "d1 > 0", ...distinct(["k", "d1", "d2", "d3", "d4"], 0)],
    answer: "k", unit: "g",
    distractors: ["d1", "d2", "d3", "d4"],
    text: {
      tr: "Isıca yalıtılmış bir kapta {Ts} °C sıcaklıkta {ms} g su vardır. Kaba sıcaklığı {Tb} °C olan {mb} g buz atılıyor. Isıl denge sağlandığında kapta erimeden kalan buzun kütlesi kaç g olur? " + ICE_DATA.tr,
      en: "A thermally insulated container holds {ms} g of water at {Ts} °C. {mb} g of ice at {Tb} °C is dropped into it. At thermal equilibrium, what mass of ice in g remains unmelted in the container? " + ICE_DATA.en,
      de: "In einem wärmeisolierten Gefäß befinden sich {ms} g Wasser mit {Ts} °C. Es werden {mb} g Eis mit {Tb} °C hineingegeben. Wie viel Gramm Eis bleiben im thermischen Gleichgewicht ungeschmolzen im Gefäß? " + ICE_DATA.de,
    },
  });

  // ---------- ocaktaki tencere: ısınma + kısmi buharlaşma ----------
  add({
    id: "fiz9-isi-ocak-tencere-buhar", topic: "isi", grade: 9, level: 3,
    vars: {
      P: { values: [1500, 1800, 2000, 2400] },
      eta: { values: [60, 70, 75, 80, 90] },
      m: { values: [0.5, 1, 1.5, 2] },
      T0: { values: [10, 15, 20, 25, 30] },
      mb: { values: [50, 100, 200, 250] },
      Qs: "m * 4200 * (100 - T0)",
      Qb: "mb * 2260",
      Pf: "P * eta / 100",
      t: "(Qs + Qb) / Pf",
      d1: "(Qs + Qb) / P",                  // suya geçen pay unutuldu (ocağın tüm gücü alındı)
      d2: "Qs / Pf",                        // buharlaşma ısısı unutuldu
      d3: "(Qs + m * 1000 * 2260) / Pf",    // suyun tamamı buharlaşıyor sanıldı (kütleler karıştı)
      d4: "(Qs + Qb) * eta / 100 / P",      // yüzde ters kullanıldı (bölmek yerine çarpmak)
    },
    where: distinct(["t", "d1", "d2", "d3", "d4"], 0),
    answer: "t", decimals: 0, unit: "s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Elektrikli bir ocağın üzerindeki tencerede {T0} °C sıcaklıkta {m} kg su vardır. Ocağın gücü {P} W'tır ve verdiği enerjinin yalnız yüzde {eta} kadarı suya geçer (gerisi tencereyi ve çevreyi ısıtır). Ocak açılıyor; su 100 °C'de kaynamaya başladıktan sonra kapak açık olarak kaynatılmaya devam ediliyor ve {mb} g su buharlaşınca ocak kapatılıyor. Ocak toplam kaç saniye açık kalmıştır? (c<sub>su</sub> = 4200 J/kg·°C, suyun buharlaşma ısısı L<sub>b</sub> = 2,26·10<sup>6</sup> J/kg)",
      "A pot on an electric hob contains {m} kg of water at {T0} °C. The hob has a power of {P} W, and only {eta} percent of the energy it supplies goes into the water (the rest heats the pot and the surroundings). The hob is switched on; the water starts boiling at 100 °C, is kept boiling with the lid off, and the hob is switched off when {mb} g of water has evaporated. For how many seconds in total was the hob on? (c<sub>water</sub> = 4200 J/kg·°C, latent heat of vaporisation of water L<sub>v</sub> = 2.26·10<sup>6</sup> J/kg)",
      "In einem Topf auf einer elektrischen Kochplatte befinden sich {m} kg Wasser mit {T0} °C. Die Kochplatte hat die Leistung {P} W, und nur {eta} Prozent der abgegebenen Energie gehen in das Wasser (der Rest erwärmt Topf und Umgebung). Die Platte wird eingeschaltet; das Wasser beginnt bei 100 °C zu sieden, wird ohne Deckel weiter gekocht, und die Platte wird abgeschaltet, sobald {mb} g Wasser verdampft sind. Wie viele Sekunden war die Platte insgesamt eingeschaltet? (c<sub>Wasser</sub> = 4200 J/kg·°C, Verdampfungswärme von Wasser L<sub>v</sub> = 2,26·10<sup>6</sup> J/kg)",
    ),
  });

  // ---------- kalorimetre: ısı sığası verilen kapta öz ısı bulma ----------
  add({
    id: "fiz9-isi-kalorimetre-ozisi", topic: "isi", grade: 9, level: 2,
    vars: {
      c: { values: [0.08, 0.1, 0.11, 0.12, 0.15, 0.2, 0.22, 0.25] },
      m: { values: [100, 200, 250, 300, 400, 500] },
      Tw: { values: [10, 15, 20, 25] },
      mw: { min: 100, max: 500, step: 50 },
      C: { values: [10, 20, 25, 40, 50] },
      Tf: "(m * c * 100 + (mw + C) * Tw) / (m * c + mw + C)",
      d1: "mw * (Tf - Tw) / (m * (100 - Tf))",         // kalorimetrenin ısı sığası unutuldu
      d2: "(mw + C) * (Tf - Tw) / (m * (100 - Tw))",   // metalin sıcaklık değişimi 100 − Tw alındı
      d3: "(mw + C) / m",                              // iki tarafa da aynı ΔT = Tf − Tw yazıldı
      d4: "(mw + C) * (Tf - Tw) / (m * 100)",          // metal için ΔT yerine ilk sıcaklık (100) alındı
    },
    where: [
      "Tf == round(Tf)", "Tf - Tw >= 3",
      "d1 >= 0.03", "d2 >= 0.03", "d4 >= 0.03", "d1 <= 0.6", "d3 <= 0.6",
      ...distinct(["c", "d1", "d2", "d3", "d4"], 2),
    ],
    answer: "c", decimals: 2, unit: "cal/g·°C",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Kütlesi {m} g olan metal bir silindir, kaynayan suyun içinde sıcaklığı 100 °C olana kadar bekletiliyor; sonra hızla bir kalorimetreye aktarılıyor. Kalorimetrede {Tw} °C sıcaklıkta {mw} g su bulunuyor; kalorimetre kabının (karıştırıcı dahil) ısı sığası {C} cal/°C'dir, yani kabın sıcaklığını 1 °C artırmak için {C} cal gerekir. Isıl denge sıcaklığı {Tf} °C olarak ölçüldüğüne göre metalin öz ısısı kaç cal/g·°C'dir? (c<sub>su</sub> = 1 cal/g·°C; dışarıya ısı kaybı önemsizdir.)",
      "A metal cylinder of mass {m} g is kept in boiling water until its temperature reaches 100 °C and is then quickly transferred into a calorimeter. The calorimeter contains {mw} g of water at {Tw} °C; the heat capacity of the calorimeter vessel (including the stirrer) is {C} cal/°C, i.e. {C} cal raise the vessel's temperature by 1 °C. The equilibrium temperature is measured as {Tf} °C. What is the specific heat of the metal in cal/g·°C? (c<sub>water</sub> = 1 cal/g·°C; heat loss to the surroundings is negligible.)",
      "Ein Metallzylinder der Masse {m} g wird in siedendem Wasser gehalten, bis er 100 °C erreicht hat, und dann schnell in ein Kalorimeter gebracht. Im Kalorimeter befinden sich {mw} g Wasser mit {Tw} °C; die Wärmekapazität des Kalorimetergefäßes (einschließlich Rührer) beträgt {C} cal/°C, d. h. {C} cal erwärmen das Gefäß um 1 °C. Die Gleichgewichtstemperatur wird zu {Tf} °C gemessen. Wie groß ist die spezifische Wärmekapazität des Metalls in cal/g·°C? (c<sub>Wasser</sub> = 1 cal/g·°C; Wärmeverluste an die Umgebung sind vernachlässigbar.)",
    ),
  });

  // Buz şablonlarının ortak ilk üç adımı (Q1, Q2 ve karar)
  const iceSteps = {
    tr: [
      "Buzu 0 °C'ye ısıtmak için gereken ısı: Q<sub>1</sub> = m<sub>buz</sub> · c<sub>buz</sub> · ΔT = {mb} · 0,5 · {=0-Tb} = {Q1} cal.",
      "0 °C'deki buzun tamamını eritmek için gereken ısı: Q<sub>2</sub> = m<sub>buz</sub> · L<sub>e</sub> = {mb} · 80 = {Q2} cal.",
      "Karar: Su 0 °C'ye kadar soğurken en çok Q<sub>su</sub> = {ms} · 1 · {Ts} = {Qs} cal verebilir. Bunu Q<sub>1</sub> + Q<sub>2</sub> = {=Q1+Q2} cal ile karşılaştır. Q<sub>su</sub> büyükse buzun tamamı erir ve denge 0 °C'nin üstünde olur (yol A); Q<sub>su</sub> küçükse denge 0 °C'de kurulur ve buzun bir kısmı erimeden kalır (yol B). Burada {Qs} {if:Qs > Q1 + Q2|&gt;|&lt;} {=Q1+Q2} → yol {if:Qs > Q1 + Q2|A|B}.",
    ],
    en: [
      "Heat needed to warm the ice to 0 °C: Q<sub>1</sub> = m<sub>ice</sub> · c<sub>ice</sub> · ΔT = {mb} · 0.5 · {=0-Tb} = {Q1} cal.",
      "Heat needed to melt all the ice at 0 °C: Q<sub>2</sub> = m<sub>ice</sub> · L<sub>f</sub> = {mb} · 80 = {Q2} cal.",
      "Decision: cooling to 0 °C, the water can give at most Q<sub>water</sub> = {ms} · 1 · {Ts} = {Qs} cal. Compare it with Q<sub>1</sub> + Q<sub>2</sub> = {=Q1+Q2} cal. If Q<sub>water</sub> is larger, all the ice melts and the equilibrium is above 0 °C (path A); if it is smaller, the equilibrium is at 0 °C and part of the ice stays unmelted (path B). Here {Qs} {if:Qs > Q1 + Q2|&gt;|&lt;} {=Q1+Q2} → path {if:Qs > Q1 + Q2|A|B}.",
    ],
    de: [
      "Wärme, um das Eis auf 0 °C zu erwärmen: Q<sub>1</sub> = m<sub>Eis</sub> · c<sub>Eis</sub> · ΔT = {mb} · 0,5 · {=0-Tb} = {Q1} cal.",
      "Wärme, um das ganze Eis bei 0 °C zu schmelzen: Q<sub>2</sub> = m<sub>Eis</sub> · L<sub>s</sub> = {mb} · 80 = {Q2} cal.",
      "Entscheidung: Beim Abkühlen auf 0 °C kann das Wasser höchstens Q<sub>Wasser</sub> = {ms} · 1 · {Ts} = {Qs} cal abgeben. Vergleiche mit Q<sub>1</sub> + Q<sub>2</sub> = {=Q1+Q2} cal. Ist Q<sub>Wasser</sub> größer, schmilzt das ganze Eis und das Gleichgewicht liegt über 0 °C (Weg A); ist es kleiner, stellt sich das Gleichgewicht bei 0 °C ein und ein Teil des Eises bleibt (Weg B). Hier {Qs} {if:Qs > Q1 + Q2|&gt;|&lt;} {=Q1+Q2} → Weg {if:Qs > Q1 + Q2|A|B}.",
    ],
  };

  QB.solve({
    "fiz9-isi-buz-su-denge": {
      tr: [...iceSteps.tr,
        "Yol A — ısıl denge (verilen ısı = alınan ısı): {ms} · 1 · ({Ts} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · 1 · (T − 0). Eriyen buzdan oluşan {mb} g su da T'ye kadar ısınır.",
        "T = ({Qs} − {=Q1+Q2}) / ({ms} + {mb}) = {=Qs-Q1-Q2} / {=ms+mb} = {Teq} °C. (Sık hatalar: erime ısısını ya da buzun önce 0 °C'ye ısınmasını unutmak; paydada yalnız sıcak suyun kütlesini almak.)",
      ],
      en: [...iceSteps.en,
        "Path A — thermal equilibrium (heat given = heat taken): {ms} · 1 · ({Ts} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · 1 · (T − 0). The {mb} g of water from the melted ice also warms up to T.",
        "T = ({Qs} − {=Q1+Q2}) / ({ms} + {mb}) = {=Qs-Q1-Q2} / {=ms+mb} = {Teq} °C. (Common mistakes: forgetting the latent heat or the warming of the ice to 0 °C; using only the warm water's mass in the denominator.)",
      ],
      de: [...iceSteps.de,
        "Weg A — thermisches Gleichgewicht (abgegebene = aufgenommene Wärme): {ms} · 1 · ({Ts} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · 1 · (T − 0). Auch die {mb} g Schmelzwasser erwärmen sich auf T.",
        "T = ({Qs} − {=Q1+Q2}) / ({ms} + {mb}) = {=Qs-Q1-Q2} / {=ms+mb} = {Teq} °C. (Häufige Fehler: die Schmelzwärme oder das Erwärmen des Eises auf 0 °C vergessen; im Nenner nur die Masse des warmen Wassers nehmen.)",
      ],
    },
    "fiz9-isi-buz-kismi-erime": {
      tr: [...iceSteps.tr,
        "Yol B — denge sıcaklığı 0 °C'dir; su {Ts} °C'den 0 °C'ye soğurken {Qs} cal verir. Bunun Q<sub>1</sub> = {Q1} cal kadarı buzu 0 °C'ye ısıtır ({Qs} ≥ {Q1} olduğundan su donmaz).",
        "Kalan {=Qs-Q1} cal buzun bir kısmını eritir: m<sub>eriyen</sub> = {=Qs-Q1} / 80 = {x} g.",
        "Erimeden kalan buz: {mb} − {x} = {k} g. (Sık hatalar: buzun 0 °C'ye ısınmasını unutmak; eriyen kütleyi kalan kütle sanmak; c<sub>buz</sub> yerine 1 cal/g·°C almak.)",
      ],
      en: [...iceSteps.en,
        "Path B — the equilibrium temperature is 0 °C; cooling from {Ts} °C to 0 °C, the water gives {Qs} cal. Q<sub>1</sub> = {Q1} cal of this warms the ice to 0 °C ({Qs} ≥ {Q1}, so no water freezes).",
        "The remaining {=Qs-Q1} cal melts part of the ice: m<sub>melted</sub> = {=Qs-Q1} / 80 = {x} g.",
        "Ice left unmelted: {mb} − {x} = {k} g. (Common mistakes: forgetting to warm the ice to 0 °C; giving the melted mass instead of the remaining mass; using 1 cal/g·°C instead of c<sub>ice</sub>.)",
      ],
      de: [...iceSteps.de,
        "Weg B — die Gleichgewichtstemperatur ist 0 °C; beim Abkühlen von {Ts} °C auf 0 °C gibt das Wasser {Qs} cal ab. Davon erwärmen Q<sub>1</sub> = {Q1} cal das Eis auf 0 °C ({Qs} ≥ {Q1}, also gefriert kein Wasser).",
        "Die restlichen {=Qs-Q1} cal schmelzen einen Teil des Eises: m<sub>geschmolzen</sub> = {=Qs-Q1} / 80 = {x} g.",
        "Ungeschmolzenes Eis: {mb} − {x} = {k} g. (Häufige Fehler: das Erwärmen des Eises auf 0 °C vergessen; die geschmolzene statt der übrigen Masse angeben; 1 cal/g·°C statt c<sub>Eis</sub> verwenden.)",
      ],
    },
    "fiz9-isi-ocak-tencere-buhar": {
      tr: [
        "Suyu {T0} °C'den kaynama noktasına (100 °C) ısıtmak: Q<sub>1</sub> = m · c · ΔT = {m} · 4200 · {=100-T0} = {Qs} J.",
        "{mb} g = {=mb/1000} kg suyu buharlaştırmak: Q<sub>2</sub> = m<sub>b</sub> · L<sub>b</sub> = {=mb/1000} · 2,26·10<sup>6</sup> = {Qb} J. (Gramı kilograma çevir; buharlaşan yalnız {mb} g'dır, suyun tamamı değil.)",
        "Suya geçmesi gereken toplam ısı: Q = Q<sub>1</sub> + Q<sub>2</sub> = {=Qs+Qb} J.",
        "Ocağın her saniye verdiği {P} J enerjinin yüzde {eta} kadarı suya geçer: suya geçen güç = {P} · {=eta/100} = {Pf} W.",
        "Süre: t = Q / (suya geçen güç) = {=Qs+Qb} / {Pf} ≈ {t:0} s. (Sık hatalar: ocağın tüm gücüyle, {P} W ile bölmek; yüzdeyle bölmek yerine çarpmak; buharlaşma ısısını unutmak.)",
      ],
      en: [
        "Heating the water from {T0} °C to the boiling point (100 °C): Q<sub>1</sub> = m · c · ΔT = {m} · 4200 · {=100-T0} = {Qs} J.",
        "Evaporating {mb} g = {=mb/1000} kg of water: Q<sub>2</sub> = m<sub>v</sub> · L<sub>v</sub> = {=mb/1000} · 2.26·10<sup>6</sup> = {Qb} J. (Convert grams to kilograms; only {mb} g evaporates, not all the water.)",
        "Total heat that must go into the water: Q = Q<sub>1</sub> + Q<sub>2</sub> = {=Qs+Qb} J.",
        "Of the {P} J the hob supplies each second, {eta} percent goes into the water: power into the water = {P} · {=eta/100} = {Pf} W.",
        "Time: t = Q / (power into the water) = {=Qs+Qb} / {Pf} ≈ {t:0} s. (Common mistakes: dividing by the full {P} W; multiplying by the percentage instead of dividing; forgetting the latent heat.)",
      ],
      de: [
        "Erwärmen des Wassers von {T0} °C auf den Siedepunkt (100 °C): Q<sub>1</sub> = m · c · ΔT = {m} · 4200 · {=100-T0} = {Qs} J.",
        "Verdampfen von {mb} g = {=mb/1000} kg Wasser: Q<sub>2</sub> = m<sub>v</sub> · L<sub>v</sub> = {=mb/1000} · 2,26·10<sup>6</sup> = {Qb} J. (Gramm in Kilogramm umrechnen; es verdampfen nur {mb} g, nicht das ganze Wasser.)",
        "Insgesamt in das Wasser gehende Wärme: Q = Q<sub>1</sub> + Q<sub>2</sub> = {=Qs+Qb} J.",
        "Von den {P} J, die die Platte pro Sekunde abgibt, gehen {eta} Prozent in das Wasser: Leistung ins Wasser = {P} · {=eta/100} = {Pf} W.",
        "Zeit: t = Q / (Leistung ins Wasser) = {=Qs+Qb} / {Pf} ≈ {t:0} s. (Häufige Fehler: durch die volle Leistung {P} W teilen; mit dem Prozentsatz multiplizieren statt teilen; die Verdampfungswärme vergessen.)",
      ],
    },
    "fiz9-isi-kalorimetre-ozisi": {
      tr: [
        "Isıyı alanlar: kalorimetredeki su ve kalorimetre kabı. İkisi de {Tw} °C'den {Tf} °C'ye ısınır (ΔT<sub>su</sub> = {=Tf-Tw} °C).",
        "Alınan ısı: Q<sub>al</sub> = m<sub>su</sub> · c<sub>su</sub> · ΔT<sub>su</sub> + C · ΔT<sub>su</sub> = ({mw} · 1 + {C}) · {=Tf-Tw} = {=(mw+C)*(Tf-Tw)} cal.",
        "Isıyı veren metal 100 °C'den {Tf} °C'ye soğur; onun sıcaklık değişimi farklıdır: ΔT<sub>metal</sub> = 100 − {Tf} = {=100-Tf} °C. Q<sub>ver</sub> = {m} · c<sub>metal</sub> · {=100-Tf}.",
        "Isıl denge: Q<sub>ver</sub> = Q<sub>al</sub> → c<sub>metal</sub> = {=(mw+C)*(Tf-Tw)} / ({m} · {=100-Tf}) = {=(mw+C)*(Tf-Tw)} / {=m*(100-Tf)} = {c:2} cal/g·°C.",
        "Sağlama: Bulunan değer metaller için gerçekçi aralıktadır (0,03–0,25 cal/g·°C; sudan çok küçük). (Sık hatalar: kabın ısı sığasını unutmak; iki tarafa da aynı ΔT'yi yazmak; metalin sıcaklık değişimini 100 − {Tw} almak.)",
      ],
      en: [
        "Heat is taken by the water in the calorimeter and by the calorimeter vessel. Both warm from {Tw} °C to {Tf} °C (ΔT<sub>water</sub> = {=Tf-Tw} °C).",
        "Heat taken: Q<sub>in</sub> = m<sub>water</sub> · c<sub>water</sub> · ΔT<sub>water</sub> + C · ΔT<sub>water</sub> = ({mw} · 1 + {C}) · {=Tf-Tw} = {=(mw+C)*(Tf-Tw)} cal.",
        "The metal gives off heat while cooling from 100 °C to {Tf} °C; its temperature change is different: ΔT<sub>metal</sub> = 100 − {Tf} = {=100-Tf} °C. Q<sub>out</sub> = {m} · c<sub>metal</sub> · {=100-Tf}.",
        "Thermal equilibrium: Q<sub>out</sub> = Q<sub>in</sub> → c<sub>metal</sub> = {=(mw+C)*(Tf-Tw)} / ({m} · {=100-Tf}) = {=(mw+C)*(Tf-Tw)} / {=m*(100-Tf)} = {c:2} cal/g·°C.",
        "Check: the value lies in the realistic range for metals (0.03–0.25 cal/g·°C; much smaller than water). (Common mistakes: forgetting the heat capacity of the vessel; using the same ΔT on both sides; taking the metal's temperature change as 100 − {Tw}.)",
      ],
      de: [
        "Wärme nehmen das Wasser im Kalorimeter und das Kalorimetergefäß auf. Beide erwärmen sich von {Tw} °C auf {Tf} °C (ΔT<sub>Wasser</sub> = {=Tf-Tw} °C).",
        "Aufgenommene Wärme: Q<sub>auf</sub> = m<sub>Wasser</sub> · c<sub>Wasser</sub> · ΔT<sub>Wasser</sub> + C · ΔT<sub>Wasser</sub> = ({mw} · 1 + {C}) · {=Tf-Tw} = {=(mw+C)*(Tf-Tw)} cal.",
        "Das Metall gibt beim Abkühlen von 100 °C auf {Tf} °C Wärme ab; seine Temperaturänderung ist eine andere: ΔT<sub>Metall</sub> = 100 − {Tf} = {=100-Tf} °C. Q<sub>ab</sub> = {m} · c<sub>Metall</sub> · {=100-Tf}.",
        "Thermisches Gleichgewicht: Q<sub>ab</sub> = Q<sub>auf</sub> → c<sub>Metall</sub> = {=(mw+C)*(Tf-Tw)} / ({m} · {=100-Tf}) = {=(mw+C)*(Tf-Tw)} / {=m*(100-Tf)} = {c:2} cal/g·°C.",
        "Probe: Der Wert liegt im realistischen Bereich für Metalle (0,03–0,25 cal/g·°C; viel kleiner als bei Wasser). (Häufige Fehler: die Wärmekapazität des Gefäßes vergessen; auf beiden Seiten dasselbe ΔT verwenden; als Temperaturänderung des Metalls 100 − {Tw} nehmen.)",
      ],
    },
  });
})();
