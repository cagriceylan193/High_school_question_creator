// FİZİK · Isı ve sıcaklık — hesaplamalı, çok adımlı problemler (karışım ve hal değişimi,
//   verimli ısıtıcı ve buharlaşma, kalorimetre ile öz ısı).
// Tüm sorular ve metinler bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından
// alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
// Sabitler: c_su = 1 cal/g·°C = 4200 J/kg·°C, c_buz = 0,5 cal/g·°C, L_erime = 80 cal/g,
//   L_buharlaşma = 2260 J/g (2,26·10⁶ J/kg).

(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", ...t });

  // ---------- buz + sıcak su: ısınma, erime, sonra ısınma ----------
  add({
    id: "fiz9-isi-buz-su-denge", topic: "isi", grade: 9, level: 3,
    vars: {
      mb: { values: [50, 100, 150, 200] },
      Tb: { values: [-30, -20, -10] },
      ms: { min: 300, max: 800, step: 100 },
      Ts: { values: [50, 60, 70, 80, 90] },
      Q1: "mb * 0.5 * (0 - Tb)",
      Q2: "mb * 80",
      Teq: "(ms * Ts - Q1 - Q2) / (ms + mb)",
    },
    where: [
      "Teq > 0", "Teq == round(Teq)",
      "(ms * Ts - Q1) / (ms + mb) > 0", "(ms * Ts + mb * Tb) / (ms + mb) > 0",
    ],
    answer: "Teq", unit: "°C",
    distractors: [
      "(ms * Ts - Q1) / (ms + mb)",          // erime ısısı unutuldu
      "(ms * Ts - Q2) / (ms + mb)",          // buzun 0 °C'ye ısınması unutuldu
      "(ms * Ts + mb * Tb) / (ms + mb)",     // buz su gibi düşünüldü (yalnız ağırlıklı ortalama)
      "(ms * Ts - Q1 - Q2) / ms",            // eriyen buzun suyunun ısınması unutuldu
    ],
    text: T(
      "Isıca yalıtılmış bir kapta {Ts} °C sıcaklıkta {ms} g su vardır. Kaba sıcaklığı {Tb} °C olan {mb} g buz atılıyor. Isıl denge sağlandığında kaptaki suyun sıcaklığı kaç °C olur? (c<sub>buz</sub> = 0,5 cal/g·°C, c<sub>su</sub> = 1 cal/g·°C, buzun erime ısısı L<sub>e</sub> = 80 cal/g; kabın aldığı ısı önemsizdir.)",
      "A thermally insulated container holds {ms} g of water at {Ts} °C. {mb} g of ice at {Tb} °C is dropped into it. What is the temperature of the water in the container at thermal equilibrium, in °C? (c<sub>ice</sub> = 0.5 cal/g·°C, c<sub>water</sub> = 1 cal/g·°C, latent heat of fusion of ice L<sub>f</sub> = 80 cal/g; the heat absorbed by the container is negligible.)",
      "In einem wärmeisolierten Gefäß befinden sich {ms} g Wasser mit {Ts} °C. Es werden {mb} g Eis mit {Tb} °C hineingegeben. Welche Temperatur in °C hat das Wasser im thermischen Gleichgewicht? (c<sub>Eis</sub> = 0,5 cal/g·°C, c<sub>Wasser</sub> = 1 cal/g·°C, Schmelzwärme von Eis L<sub>s</sub> = 80 cal/g; die vom Gefäß aufgenommene Wärme ist vernachlässigbar.)",
    ),
  });

  // ---------- verimli su ısıtıcısı: ısınma + kısmi buharlaşma ----------
  add({
    id: "fiz10-isi-isitici-verim-buhar", topic: "isi", grade: 10, level: 3,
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
    },
    answer: "t", decimals: 0, unit: "s",
    distractors: [
      "(Qs + Qb) / P",                       // verim unutuldu
      "Qs / Pf",                             // buharlaşma ısısı unutuldu
      "(Qs + m * 1000 * 2260) / Pf",         // suyun tamamı buharlaşıyor sanıldı (kütleler karıştı)
      "(Qs + Qb) * eta / 100 / P",           // verim ters kullanıldı
    ],
    text: T(
      "Gücü {P} W, verimi %{eta} olan elektrikli bir su ısıtıcısına {T0} °C sıcaklıkta {m} kg su konuyor. Isıtıcı çalıştırılıyor; su deniz seviyesinde kaynamaya başladıktan sonra {mb} g su buharlaştığında ısıtıcı otomatik olarak kapanıyor. Isıtıcı toplam kaç saniye çalışmıştır? (c<sub>su</sub> = 4200 J/kg·°C, suyun buharlaşma ısısı L<sub>b</sub> = 2,26·10<sup>6</sup> J/kg; tüm ısı kayıpları verimin içinde hesaba katılmıştır.)",
      "{m} kg of water at {T0} °C is poured into an electric kettle with a power of {P} W and an efficiency of {eta}%. The kettle is switched on; at sea level, after the water starts boiling, the kettle switches off automatically when {mb} g of water has evaporated. For how many seconds in total did the kettle run? (c<sub>water</sub> = 4200 J/kg·°C, latent heat of vaporisation of water L<sub>v</sub> = 2.26·10<sup>6</sup> J/kg; all heat losses are already included in the efficiency.)",
      "In einen elektrischen Wasserkocher mit der Leistung {P} W und dem Wirkungsgrad {eta} % werden {m} kg Wasser mit {T0} °C gefüllt. Der Kocher wird eingeschaltet; auf Meereshöhe schaltet er sich nach Beginn des Siedens automatisch ab, sobald {mb} g Wasser verdampft sind. Wie viele Sekunden lief der Kocher insgesamt? (c<sub>Wasser</sub> = 4200 J/kg·°C, Verdampfungswärme von Wasser L<sub>v</sub> = 2,26·10<sup>6</sup> J/kg; alle Wärmeverluste sind im Wirkungsgrad bereits berücksichtigt.)",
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
    },
    where: [
      "Tf == round(Tf)", "Tf - Tw >= 3",
      "round(100 * mw * (Tf - Tw) / (m * (100 - Tf))) != round(100 * c)",
      "round(100 * (mw + C) * (Tf - Tw) / (m * (100 - Tw))) != round(100 * c)",
      "round(100 * (mw + C) * (Tf - Tw) / (m * 100)) != round(100 * c)",
      "round(100 * (mw + C) * (Tf - Tw) / (m * 100)) != round(100 * (mw + C) * (Tf - Tw) / (m * (100 - Tw)))",
    ],
    answer: "c", decimals: 2, unit: "cal/g·°C",
    distractors: [
      "mw * (Tf - Tw) / (m * (100 - Tf))",          // kalorimetrenin ısı sığası unutuldu
      "(mw + C) * (Tf - Tw) / (m * (100 - Tw))",    // metalin sıcaklık değişimi yanlış (100 − Tw)
      "m * (100 - Tf) / ((mw + C) * (Tf - Tw))",    // kütleler/taraflar yer değiştirdi (ters oran)
      "(mw + C) * (Tf - Tw) / (m * 100)",           // ΔT yerine ilk sıcaklık kullanıldı
    ],
    text: T(
      "Kütlesi {m} g olan metal bir silindir, bir süre kaynayan suda (100 °C) bekletildikten sonra hızla bir kalorimetreye aktarılıyor. Kalorimetrede {Tw} °C sıcaklıkta {mw} g su bulunuyor; kalorimetre kabının (karıştırıcı dahil) ısı sığası {C} cal/°C'dir. Isıl denge sıcaklığı {Tf} °C olarak ölçüldüğüne göre metalin öz ısısı kaç cal/g·°C'dir? (c<sub>su</sub> = 1 cal/g·°C; dışarıya ısı kaybı önemsizdir.)",
      "A metal cylinder of mass {m} g is kept in boiling water (100 °C) for a while and then quickly transferred into a calorimeter. The calorimeter contains {mw} g of water at {Tw} °C; the heat capacity of the calorimeter vessel (including the stirrer) is {C} cal/°C. The equilibrium temperature is measured as {Tf} °C. What is the specific heat of the metal in cal/g·°C? (c<sub>water</sub> = 1 cal/g·°C; heat loss to the surroundings is negligible.)",
      "Ein Metallzylinder der Masse {m} g wird eine Zeit lang in siedendem Wasser (100 °C) gehalten und dann schnell in ein Kalorimeter gebracht. Im Kalorimeter befinden sich {mw} g Wasser mit {Tw} °C; die Wärmekapazität des Kalorimetergefäßes (einschließlich Rührer) beträgt {C} cal/°C. Die Gleichgewichtstemperatur wird zu {Tf} °C gemessen. Wie groß ist die spezifische Wärmekapazität des Metalls in cal/g·°C? (c<sub>Wasser</sub> = 1 cal/g·°C; Wärmeverluste an die Umgebung sind vernachlässigbar.)",
    ),
  });

  QB.solve({
    "fiz9-isi-buz-su-denge": {
      tr: [
        "Buzu 0 °C'ye ısıtmak için gereken ısı: Q<sub>1</sub> = m<sub>buz</sub> · c<sub>buz</sub> · ΔT = {mb} · 0,5 · {=0-Tb} = {Q1} cal.",
        "0 °C'deki buzu eritmek için gereken ısı: Q<sub>2</sub> = m<sub>buz</sub> · L<sub>e</sub> = {mb} · 80 = {Q2} cal.",
        "Kontrol: Sıcak su 0 °C'ye kadar soğusa {ms} · 1 · {Ts} = {=ms*Ts} cal verebilir. Bu değer Q<sub>1</sub> + Q<sub>2</sub> = {=Q1+Q2} cal'den büyük olduğundan buzun tamamı erir ve denge sıcaklığı 0 °C'nin üstündedir.",
        "Isıl denge (verilen ısı = alınan ısı): {ms} · 1 · ({Ts} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · 1 · (T − 0). Eriyen buzdan oluşan {mb} g su da T'ye kadar ısınır.",
        "T = ({=ms*Ts} − {=Q1+Q2}) / ({ms} + {mb}) = {=ms*Ts-Q1-Q2} / {=ms+mb} = {Teq} °C. (Sık hatalar: erime ısısını ya da buzun önce 0 °C'ye ısınmasını unutmak; paydada yalnız sıcak suyun kütlesini almak.)",
      ],
      en: [
        "Heat needed to warm the ice to 0 °C: Q<sub>1</sub> = m<sub>ice</sub> · c<sub>ice</sub> · ΔT = {mb} · 0.5 · {=0-Tb} = {Q1} cal.",
        "Heat needed to melt the ice at 0 °C: Q<sub>2</sub> = m<sub>ice</sub> · L<sub>f</sub> = {mb} · 80 = {Q2} cal.",
        "Check: cooling the warm water down to 0 °C would release {ms} · 1 · {Ts} = {=ms*Ts} cal. This is more than Q<sub>1</sub> + Q<sub>2</sub> = {=Q1+Q2} cal, so all the ice melts and the equilibrium temperature is above 0 °C.",
        "Thermal equilibrium (heat given = heat taken): {ms} · 1 · ({Ts} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · 1 · (T − 0). The {mb} g of water from the melted ice also warms up to T.",
        "T = ({=ms*Ts} − {=Q1+Q2}) / ({ms} + {mb}) = {=ms*Ts-Q1-Q2} / {=ms+mb} = {Teq} °C. (Common mistakes: forgetting the latent heat or the warming of the ice to 0 °C; using only the warm water's mass in the denominator.)",
      ],
      de: [
        "Wärme, um das Eis auf 0 °C zu erwärmen: Q<sub>1</sub> = m<sub>Eis</sub> · c<sub>Eis</sub> · ΔT = {mb} · 0,5 · {=0-Tb} = {Q1} cal.",
        "Wärme, um das Eis bei 0 °C zu schmelzen: Q<sub>2</sub> = m<sub>Eis</sub> · L<sub>s</sub> = {mb} · 80 = {Q2} cal.",
        "Kontrolle: Kühlt das warme Wasser bis 0 °C ab, gibt es {ms} · 1 · {Ts} = {=ms*Ts} cal ab. Das ist mehr als Q<sub>1</sub> + Q<sub>2</sub> = {=Q1+Q2} cal, also schmilzt das ganze Eis und die Gleichgewichtstemperatur liegt über 0 °C.",
        "Thermisches Gleichgewicht (abgegebene = aufgenommene Wärme): {ms} · 1 · ({Ts} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · 1 · (T − 0). Auch die {mb} g Schmelzwasser erwärmen sich auf T.",
        "T = ({=ms*Ts} − {=Q1+Q2}) / ({ms} + {mb}) = {=ms*Ts-Q1-Q2} / {=ms+mb} = {Teq} °C. (Häufige Fehler: die Schmelzwärme oder das Erwärmen des Eises auf 0 °C vergessen; im Nenner nur die Masse des warmen Wassers nehmen.)",
      ],
    },
    "fiz10-isi-isitici-verim-buhar": {
      tr: [
        "Suyu {T0} °C'den kaynama noktasına (100 °C) ısıtmak: Q<sub>1</sub> = m · c · ΔT = {m} · 4200 · {=100-T0} = {Qs} J.",
        "{mb} g = {=mb/1000} kg suyu buharlaştırmak: Q<sub>2</sub> = m<sub>b</sub> · L<sub>b</sub> = {=mb/1000} · 2,26·10<sup>6</sup> = {Qb} J. (Buharlaşan yalnız {mb} g'dır, suyun tamamı değil.)",
        "Suya aktarılması gereken toplam ısı: Q = Q<sub>1</sub> + Q<sub>2</sub> = {=Qs+Qb} J.",
        "Verim %{eta} olduğundan suya aktarılan güç: P<sub>yararlı</sub> = {P} · {=eta/100} = {Pf} W.",
        "Süre: t = Q / P<sub>yararlı</sub> = {=Qs+Qb} / {Pf} ≈ {t:0} s. (Sık hatalar: verimi unutup {P} W'a bölmek; verimle bölmek yerine çarpmak; buharlaşma ısısını unutmak.)",
      ],
      en: [
        "Heating the water from {T0} °C to the boiling point (100 °C): Q<sub>1</sub> = m · c · ΔT = {m} · 4200 · {=100-T0} = {Qs} J.",
        "Evaporating {mb} g = {=mb/1000} kg of water: Q<sub>2</sub> = m<sub>v</sub> · L<sub>v</sub> = {=mb/1000} · 2.26·10<sup>6</sup> = {Qb} J. (Only {mb} g evaporates, not all the water.)",
        "Total heat to be delivered to the water: Q = Q<sub>1</sub> + Q<sub>2</sub> = {=Qs+Qb} J.",
        "With an efficiency of {eta}%, the power delivered to the water is P<sub>useful</sub> = {P} · {=eta/100} = {Pf} W.",
        "Time: t = Q / P<sub>useful</sub> = {=Qs+Qb} / {Pf} ≈ {t:0} s. (Common mistakes: forgetting the efficiency and dividing by {P} W; multiplying by the efficiency instead of dividing; forgetting the latent heat.)",
      ],
      de: [
        "Erwärmen des Wassers von {T0} °C auf den Siedepunkt (100 °C): Q<sub>1</sub> = m · c · ΔT = {m} · 4200 · {=100-T0} = {Qs} J.",
        "Verdampfen von {mb} g = {=mb/1000} kg Wasser: Q<sub>2</sub> = m<sub>v</sub> · L<sub>v</sub> = {=mb/1000} · 2,26·10<sup>6</sup> = {Qb} J. (Es verdampfen nur {mb} g, nicht das ganze Wasser.)",
        "Insgesamt an das Wasser abzugebende Wärme: Q = Q<sub>1</sub> + Q<sub>2</sub> = {=Qs+Qb} J.",
        "Bei {eta} % Wirkungsgrad erhält das Wasser die Leistung P<sub>Nutz</sub> = {P} · {=eta/100} = {Pf} W.",
        "Zeit: t = Q / P<sub>Nutz</sub> = {=Qs+Qb} / {Pf} ≈ {t:0} s. (Häufige Fehler: den Wirkungsgrad vergessen und durch {P} W teilen; mit dem Wirkungsgrad multiplizieren statt teilen; die Verdampfungswärme vergessen.)",
      ],
    },
    "fiz9-isi-kalorimetre-ozisi": {
      tr: [
        "Isıyı alanlar: kalorimetredeki su ve kalorimetre kabı. İkisi de {Tw} °C'den {Tf} °C'ye ısınır (ΔT = {=Tf-Tw} °C).",
        "Alınan ısı: Q<sub>al</sub> = m<sub>su</sub> · c<sub>su</sub> · ΔT + C · ΔT = ({mw} · 1 + {C}) · {=Tf-Tw} = {=(mw+C)*(Tf-Tw)} cal.",
        "Isıyı veren metal 100 °C'den {Tf} °C'ye soğur: Q<sub>ver</sub> = m · c<sub>metal</sub> · (100 − {Tf}) = {m} · c<sub>metal</sub> · {=100-Tf}.",
        "Isıl denge: Q<sub>ver</sub> = Q<sub>al</sub> → c<sub>metal</sub> = {=(mw+C)*(Tf-Tw)} / ({m} · {=100-Tf}) = {=(mw+C)*(Tf-Tw)} / {=m*(100-Tf)} = {c:2} cal/g·°C.",
        "Sağlama: Bulunan değer metaller için gerçekçi aralıktadır (0,03–0,25 cal/g·°C; sudan çok küçük). (Sık hatalar: kabın ısı sığasını unutmak; metalin sıcaklık değişimini 100 − {Tw} almak.)",
      ],
      en: [
        "Heat is taken by the water in the calorimeter and by the calorimeter vessel. Both warm from {Tw} °C to {Tf} °C (ΔT = {=Tf-Tw} °C).",
        "Heat taken: Q<sub>in</sub> = m<sub>water</sub> · c<sub>water</sub> · ΔT + C · ΔT = ({mw} · 1 + {C}) · {=Tf-Tw} = {=(mw+C)*(Tf-Tw)} cal.",
        "The metal gives off heat while cooling from 100 °C to {Tf} °C: Q<sub>out</sub> = m · c<sub>metal</sub> · (100 − {Tf}) = {m} · c<sub>metal</sub> · {=100-Tf}.",
        "Thermal equilibrium: Q<sub>out</sub> = Q<sub>in</sub> → c<sub>metal</sub> = {=(mw+C)*(Tf-Tw)} / ({m} · {=100-Tf}) = {=(mw+C)*(Tf-Tw)} / {=m*(100-Tf)} = {c:2} cal/g·°C.",
        "Check: the value lies in the realistic range for metals (0.03–0.25 cal/g·°C; much smaller than water). (Common mistakes: forgetting the heat capacity of the vessel; taking the metal's temperature change as 100 − {Tw}.)",
      ],
      de: [
        "Wärme nehmen das Wasser im Kalorimeter und das Kalorimetergefäß auf. Beide erwärmen sich von {Tw} °C auf {Tf} °C (ΔT = {=Tf-Tw} °C).",
        "Aufgenommene Wärme: Q<sub>auf</sub> = m<sub>Wasser</sub> · c<sub>Wasser</sub> · ΔT + C · ΔT = ({mw} · 1 + {C}) · {=Tf-Tw} = {=(mw+C)*(Tf-Tw)} cal.",
        "Das Metall gibt beim Abkühlen von 100 °C auf {Tf} °C Wärme ab: Q<sub>ab</sub> = m · c<sub>Metall</sub> · (100 − {Tf}) = {m} · c<sub>Metall</sub> · {=100-Tf}.",
        "Thermisches Gleichgewicht: Q<sub>ab</sub> = Q<sub>auf</sub> → c<sub>Metall</sub> = {=(mw+C)*(Tf-Tw)} / ({m} · {=100-Tf}) = {=(mw+C)*(Tf-Tw)} / {=m*(100-Tf)} = {c:2} cal/g·°C.",
        "Probe: Der Wert liegt im realistischen Bereich für Metalle (0,03–0,25 cal/g·°C; viel kleiner als bei Wasser). (Häufige Fehler: die Wärmekapazität des Gefäßes vergessen; als Temperaturänderung des Metalls 100 − {Tw} nehmen.)",
      ],
    },
  });
})();
