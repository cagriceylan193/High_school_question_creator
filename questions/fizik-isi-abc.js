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
    scenarios: [
      {}, // 1: yalıtılmış kap, su + buz
      { // 2: alüminyum kalorimetre kabı da ısınır
        vars: {
          mk: { values: [100, 150, 200, 250] }, mb: { values: [50, 100, 150] }, Tb: { values: [-20, -10] }, ms: { values: [200, 300, 400] }, Ts: { values: [40, 50, 60, 70] },
          Q1: "mb * 0.5 * (0 - Tb)", Q2: "mb * 80", Ck: "mk * 0.2", Qs: "(ms + Ck) * Ts", Teq: "(Qs - Q1 - Q2) / (ms + mb + Ck)",
          d1: "(ms * Ts - Q1 - Q2) / (ms + mb)", d2: "(Qs - Q1 - Q2) / (ms + mb)", d3: "(ms * Ts + mk * Ts - Q1 - Q2) / (ms + mb + mk)", d4: "(Qs - Q1) / (ms + mb + Ck)",
        },
        where: ["Qs > Q1 + Q2", "Teq == round(Teq)", "Teq >= 3", ...distinct(["Teq", "d1", "d2", "d3", "d4"], 0)],
        text: {
          tr: "Isı kaybı olmayan bir ortamda, kütlesi {mk} g olan alüminyum bir kalorimetre kabında {Ts} °C sıcaklıkta {ms} g su bulunuyor (kap ve su aynı sıcaklıkta). Kaba sıcaklığı {Tb} °C olan {mb} g buz atılıyor. Isıl denge sağlandığında kaptaki suyun sıcaklığı kaç °C olur? (c<sub>buz</sub> = 0,5 cal/g·°C, c<sub>su</sub> = 1 cal/g·°C, c<sub>Al</sub> = 0,2 cal/g·°C, buzun erime ısısı L<sub>e</sub> = 80 cal/g.)",
          en: "In a setting with no heat loss, an aluminium calorimeter cup of mass {mk} g contains {ms} g of water at {Ts} °C (cup and water at the same temperature). {mb} g of ice at {Tb} °C is dropped in. What is the temperature of the water in the cup at thermal equilibrium, in °C? (c<sub>ice</sub> = 0.5 cal/g·°C, c<sub>water</sub> = 1 cal/g·°C, c<sub>Al</sub> = 0.2 cal/g·°C, latent heat of fusion of ice L<sub>f</sub> = 80 cal/g.)",
          de: "Ohne Wärmeverlust enthält ein Aluminium-Kalorimeterbecher der Masse {mk} g {ms} g Wasser von {Ts} °C (Becher und Wasser gleich warm). Es werden {mb} g Eis von {Tb} °C hineingegeben. Welche Temperatur in °C hat das Wasser im Becher im thermischen Gleichgewicht? (c<sub>Eis</sub> = 0,5 cal/g·°C, c<sub>Wasser</sub> = 1 cal/g·°C, c<sub>Al</sub> = 0,2 cal/g·°C, Schmelzwärme von Eis L<sub>s</sub> = 80 cal/g.)",
        },
        steps: {
          tr: ["Buzun alacağı ısılar: 0 °C'ye ısınma Q<sub>1</sub> = {mb} · 0,5 · {=0-Tb} = {Q1} cal; erime Q<sub>2</sub> = {mb} · 80 = {Q2} cal.", "Kap da ısı verir: ısı sığası C = {mk} · 0,2 = {Ck} cal/°C. Isı dengesi: ({ms} + {Ck}) · ({Ts} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · (T − 0).", "T = ({Qs} − {=Q1+Q2}) / ({ms} + {mb} + {Ck}) = {=Qs-Q1-Q2} / {=ms+mb+Ck} = {Teq} °C. (Sık hatalar: kabın verdiği ısıyı unutmak; kap kütlesini doğrudan kütle gibi toplamak; erime ısısını atlamak.)"],
          en: ["Heat the ice needs: warming to 0 °C Q<sub>1</sub> = {mb} · 0.5 · {=0-Tb} = {Q1} cal; melting Q<sub>2</sub> = {mb} · 80 = {Q2} cal.", "The cup also gives up heat: heat capacity C = {mk} · 0.2 = {Ck} cal/°C. Heat balance: ({ms} + {Ck}) · ({Ts} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · (T − 0).", "T = ({Qs} − {=Q1+Q2}) / ({ms} + {mb} + {Ck}) = {=Qs-Q1-Q2} / {=ms+mb+Ck} = {Teq} °C. (Common mistakes: forgetting the heat given by the cup; adding the cup's mass as if it were water; skipping the latent heat.)"],
          de: ["Wärme, die das Eis braucht: Erwärmen auf 0 °C Q<sub>1</sub> = {mb} · 0,5 · {=0-Tb} = {Q1} cal; Schmelzen Q<sub>2</sub> = {mb} · 80 = {Q2} cal.", "Auch der Becher gibt Wärme ab: Wärmekapazität C = {mk} · 0,2 = {Ck} cal/°C. Wärmebilanz: ({ms} + {Ck}) · ({Ts} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · (T − 0).", "T = ({Qs} − {=Q1+Q2}) / ({ms} + {mb} + {Ck}) = {=Qs-Q1-Q2} / {=ms+mb+Ck} = {Teq} °C. (Häufige Fehler: die vom Becher abgegebene Wärme vergessen; die Becher-Masse wie Wasser addieren; die Schmelzwärme auslassen.)"],
        },
      },
      { // 3: kızgın bakır blok buzun içine bırakılıyor
        vars: {
          mc: { values: [200, 300, 400, 500, 600] }, Tc: { values: [150, 200, 250, 300] }, mb: { values: [50, 100, 150] }, Tb: { values: [-20, -10] },
          Q1: "mb * 0.5 * (0 - Tb)", Q2: "mb * 80", Cc: "mc * 0.1", Teq: "(Cc * Tc - Q1 - Q2) / (mb + Cc)",
          d1: "(Cc * Tc - Q1) / (mb + Cc)", d2: "(Cc * Tc - Q1 - Q2) / (mb + mc)", d3: "(Cc * Tc - Q2) / (mb + Cc)", d4: "(Cc * Tc - Q1 - Q2) / mb",
        },
        where: ["Cc * Tc > Q1 + Q2", "Teq == round(Teq)", "Teq >= 3", "Teq <= 80", ...distinct(["Teq", "d1", "d2", "d3", "d4"], 0)],
        text: {
          tr: "Bir çelik atölyesinde, {Tc} °C'ye kadar ısıtılmış {mc} g kütleli bakır bir blok, ısıca yalıtılmış bir kapta bulunan sıcaklığı {Tb} °C olan {mb} g buzun üzerine bırakılıyor. Isıl denge sağlandığında bloğun sıcaklığı kaç °C olur? (c<sub>buz</sub> = 0,5 cal/g·°C, c<sub>su</sub> = 1 cal/g·°C, c<sub>Cu</sub> = 0,1 cal/g·°C, buzun erime ısısı L<sub>e</sub> = 80 cal/g; kabın aldığı ısı önemsizdir.)",
          en: "In a metal workshop a copper block of mass {mc} g, heated to {Tc} °C, is placed on {mb} g of ice at {Tb} °C in a thermally insulated container. What is the temperature of the block at thermal equilibrium, in °C? (c<sub>ice</sub> = 0.5 cal/g·°C, c<sub>water</sub> = 1 cal/g·°C, c<sub>Cu</sub> = 0.1 cal/g·°C, latent heat of fusion of ice L<sub>f</sub> = 80 cal/g; the heat absorbed by the container is negligible.)",
          de: "In einer Metallwerkstatt wird ein auf {Tc} °C erhitzter Kupferblock der Masse {mc} g auf {mb} g Eis von {Tb} °C in einem wärmeisolierten Gefäß gelegt. Welche Temperatur in °C hat der Block im thermischen Gleichgewicht? (c<sub>Eis</sub> = 0,5 cal/g·°C, c<sub>Wasser</sub> = 1 cal/g·°C, c<sub>Cu</sub> = 0,1 cal/g·°C, Schmelzwärme von Eis L<sub>s</sub> = 80 cal/g; die vom Gefäß aufgenommene Wärme ist vernachlässigbar.)",
        },
        steps: {
          tr: ["Buzun alacağı ısılar: Q<sub>1</sub> = {mb} · 0,5 · {=0-Tb} = {Q1} cal (0 °C'ye ısınma), Q<sub>2</sub> = {mb} · 80 = {Q2} cal (erime). Bloğun ısı sığası C = {mc} · 0,1 = {Cc} cal/°C.", "Blok soğurken verdiği ısı buzun aldığına eşittir: {Cc} · ({Tc} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · (T − 0).", "T = ({=Cc*Tc} − {=Q1+Q2}) / ({mb} + {Cc}) = {=Cc*Tc-Q1-Q2} / {=mb+Cc} = {Teq} °C; blok ve buzdan oluşan su aynı sıcaklığa gelir. (Sık hatalar: erime ısısını unutmak; paydada bloğun ısı sığası yerine kütlesini almak.)"],
          en: ["Heat the ice takes: Q<sub>1</sub> = {mb} · 0.5 · {=0-Tb} = {Q1} cal (warming to 0 °C), Q<sub>2</sub> = {mb} · 80 = {Q2} cal (melting). Heat capacity of the block C = {mc} · 0.1 = {Cc} cal/°C.", "The heat the block gives up while cooling equals what the ice takes: {Cc} · ({Tc} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · (T − 0).", "T = ({=Cc*Tc} − {=Q1+Q2}) / ({mb} + {Cc}) = {=Cc*Tc-Q1-Q2} / {=mb+Cc} = {Teq} °C; the block and the melt water reach the same temperature. (Common mistakes: forgetting the latent heat; using the block's mass instead of its heat capacity in the denominator.)"],
          de: ["Wärme, die das Eis aufnimmt: Q<sub>1</sub> = {mb} · 0,5 · {=0-Tb} = {Q1} cal (Erwärmen auf 0 °C), Q<sub>2</sub> = {mb} · 80 = {Q2} cal (Schmelzen). Wärmekapazität des Blocks C = {mc} · 0,1 = {Cc} cal/°C.", "Die vom Block beim Abkühlen abgegebene Wärme gleicht der vom Eis aufgenommenen: {Cc} · ({Tc} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · (T − 0).", "T = ({=Cc*Tc} − {=Q1+Q2}) / ({mb} + {Cc}) = {=Cc*Tc-Q1-Q2} / {=mb+Cc} = {Teq} °C; Block und Schmelzwasser erreichen dieselbe Temperatur. (Häufige Fehler: die Schmelzwärme vergessen; im Nenner die Masse des Blocks statt seiner Wärmekapazität nehmen.)"],
        },
      },
      { // 4: buhar (100 °C) buzun içine
        vars: {
          mv: { values: [20, 30, 40, 50, 60] }, mb: { values: [100, 150, 200, 250, 300] }, Tb: { values: [-20, -10] },
          Q1: "mb * 0.5 * (0 - Tb)", Q2: "mb * 80", Teq: "(mv * 640 - Q1 - Q2) / (mb + mv)",
          d1: "(mv * 540 - Q1 - Q2) / (mb + mv)", d2: "(mv * 640 - Q1) / (mb + mv)", d3: "(mv * 640 - Q1 - Q2) / mb", d4: "(mv * 640 - Q2) / (mb + mv)",
        },
        where: ["Teq == round(Teq)", "Teq >= 5", "Teq <= 90", "d1 > 0", ...distinct(["Teq", "d1", "d2", "d3", "d4"], 0)],
        text: {
          tr: "Bir fabrikada ısıca yalıtılmış bir tankta sıcaklığı {Tb} °C olan {mb} g buz bulunuyor. Tanka, 100 °C'deki {mv} g su buharı gönderiliyor ve buhar tamamen yoğuşup su oluyor. Isıl denge sağlandığında tanktaki suyun sıcaklığı kaç °C olur? (c<sub>buz</sub> = 0,5 cal/g·°C, c<sub>su</sub> = 1 cal/g·°C, buzun erime ısısı L<sub>e</sub> = 80 cal/g, buharın yoğuşma ısısı L<sub>y</sub> = 540 cal/g; tankın aldığı ısı önemsizdir.)",
          en: "In a factory an insulated tank holds {mb} g of ice at {Tb} °C. {mv} g of steam at 100 °C is fed into the tank and condenses completely into water. What is the temperature of the water in the tank at thermal equilibrium, in °C? (c<sub>ice</sub> = 0.5 cal/g·°C, c<sub>water</sub> = 1 cal/g·°C, latent heat of fusion of ice L<sub>f</sub> = 80 cal/g, latent heat of condensation of steam L<sub>c</sub> = 540 cal/g; the heat absorbed by the tank is negligible.)",
          de: "In einer Fabrik liegen in einem wärmeisolierten Tank {mb} g Eis von {Tb} °C. In den Tank werden {mv} g Wasserdampf von 100 °C geleitet, der vollständig zu Wasser kondensiert. Welche Temperatur in °C hat das Wasser im Tank im thermischen Gleichgewicht? (c<sub>Eis</sub> = 0,5 cal/g·°C, c<sub>Wasser</sub> = 1 cal/g·°C, Schmelzwärme von Eis L<sub>s</sub> = 80 cal/g, Kondensationswärme von Dampf L<sub>k</sub> = 540 cal/g; die vom Tank aufgenommene Wärme ist vernachlässigbar.)",
        },
        steps: {
          tr: ["Buzun alacağı ısılar: Q<sub>1</sub> = {mb} · 0,5 · {=0-Tb} = {Q1} cal; Q<sub>2</sub> = {mb} · 80 = {Q2} cal. Buharın verdiği ısı iki kısımdır: yoğuşma {mv} · 540 = {=mv*540} cal ve oluşan suyun 100 °C'den T'ye soğuması {mv} · (100 − T).", "Isı dengesi: {=mv*540} + {mv} · (100 − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · (T − 0).", "T = ({=mv*640} − {=Q1+Q2}) / ({mb} + {mv}) = {=mv*640-Q1-Q2} / {=mb+mv} = {Teq} °C. (Sık hatalar: yoğuşan suyun soğurken verdiği ısıyı unutmak; erime ısısını atlamak; paydada buhar kütlesini almamak.)"],
          en: ["Heat the ice takes: Q<sub>1</sub> = {mb} · 0.5 · {=0-Tb} = {Q1} cal; Q<sub>2</sub> = {mb} · 80 = {Q2} cal. The steam gives heat in two parts: condensation {mv} · 540 = {=mv*540} cal and cooling of the condensed water from 100 °C to T, {mv} · (100 − T).", "Heat balance: {=mv*540} + {mv} · (100 − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · (T − 0).", "T = ({=mv*640} − {=Q1+Q2}) / ({mb} + {mv}) = {=mv*640-Q1-Q2} / {=mb+mv} = {Teq} °C. (Common mistakes: forgetting the heat the condensed water gives while cooling; skipping the latent heat of fusion; leaving the steam mass out of the denominator.)"],
          de: ["Wärme, die das Eis aufnimmt: Q<sub>1</sub> = {mb} · 0,5 · {=0-Tb} = {Q1} cal; Q<sub>2</sub> = {mb} · 80 = {Q2} cal. Der Dampf gibt Wärme in zwei Teilen ab: Kondensation {mv} · 540 = {=mv*540} cal und Abkühlen des Kondensats von 100 °C auf T, {mv} · (100 − T).", "Wärmebilanz: {=mv*540} + {mv} · (100 − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · (T − 0).", "T = ({=mv*640} − {=Q1+Q2}) / ({mb} + {mv}) = {=mv*640-Q1-Q2} / {=mb+mv} = {Teq} °C. (Häufige Fehler: die beim Abkühlen des Kondensats abgegebene Wärme vergessen; die Schmelzwärme auslassen; die Dampfmasse im Nenner weglassen.)"],
        },
      },
      { // 5: iki farklı sıcaklıkta su + buz (çay demliği)
        vars: {
          m1: { values: [100, 200, 300] }, T1: { values: [60, 80, 90] }, m2: { values: [100, 200, 300] }, T2: { values: [20, 30] }, mb: { values: [50, 100, 150] }, Tb: { values: [-20, -10] },
          Q1: "mb * 0.5 * (0 - Tb)", Q2: "mb * 80", Qs: "m1 * T1 + m2 * T2", Teq: "(Qs - Q1 - Q2) / (m1 + m2 + mb)",
          d1: "(Qs - Q1) / (m1 + m2 + mb)", d2: "(Qs - Q2) / (m1 + m2 + mb)", d3: "(Qs - Q1 - Q2) / (m1 + m2)", d4: "(Qs + mb * Tb) / (m1 + m2 + mb)",
        },
        where: ["Qs > Q1 + Q2", "Teq == round(Teq)", "Teq >= 3", ...distinct(["Teq", "d1", "d2", "d3", "d4"], 0)],
        text: {
          tr: "Bir şenlikte ısıca yalıtılmış büyük bir kovada {T1} °C sıcaklıkta {m1} g demlenmiş çay ve musluktan gelen {T2} °C sıcaklıkta {m2} g su karıştırılıyor; ardından karışıma sıcaklığı {Tb} °C olan {mb} g buz atılıyor. Isıl denge sağlandığında kovadaki sıvının sıcaklığı kaç °C olur? (Çayın özısısı sudakiyle aynıdır. c<sub>buz</sub> = 0,5 cal/g·°C, c<sub>su</sub> = 1 cal/g·°C, buzun erime ısısı L<sub>e</sub> = 80 cal/g; kovanın aldığı ısı önemsizdir.)",
          en: "At a festival, {m1} g of brewed tea at {T1} °C and {m2} g of tap water at {T2} °C are mixed in a large insulated bucket; then {mb} g of ice at {Tb} °C is dropped into the mixture. What is the temperature of the liquid in the bucket at thermal equilibrium, in °C? (The tea has the same specific heat as water. c<sub>ice</sub> = 0.5 cal/g·°C, c<sub>water</sub> = 1 cal/g·°C, latent heat of fusion of ice L<sub>f</sub> = 80 cal/g; the heat absorbed by the bucket is negligible.)",
          de: "Bei einem Fest werden in einem großen isolierten Eimer {m1} g aufgebrühter Tee von {T1} °C und {m2} g Leitungswasser von {T2} °C gemischt; dann werden {mb} g Eis von {Tb} °C in die Mischung gegeben. Welche Temperatur in °C hat die Flüssigkeit im Eimer im thermischen Gleichgewicht? (Der Tee hat dieselbe spezifische Wärme wie Wasser. c<sub>Eis</sub> = 0,5 cal/g·°C, c<sub>Wasser</sub> = 1 cal/g·°C, Schmelzwärme von Eis L<sub>s</sub> = 80 cal/g; die vom Eimer aufgenommene Wärme ist vernachlässigbar.)",
        },
        steps: {
          tr: ["Buzun alacağı ısılar: Q<sub>1</sub> = {mb} · 0,5 · {=0-Tb} = {Q1} cal; Q<sub>2</sub> = {mb} · 80 = {Q2} cal.", "İki sıvı soğuyarak ısı verir: {m1} · ({T1} − T) + {m2} · ({T2} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · (T − 0) → {=m1*T1+m2*T2} − {=m1+m2} · T = {=Q1+Q2} + {mb} · T.", "T = ({Qs} − {=Q1+Q2}) / ({m1} + {m2} + {mb}) = {=Qs-Q1-Q2} / {=m1+m2+mb} = {Teq} °C. (Sık hatalar: erime ısısını unutmak; paydada buzun kütlesini almamak; buzu sıvı gibi saymak.)"],
          en: ["Heat the ice takes: Q<sub>1</sub> = {mb} · 0.5 · {=0-Tb} = {Q1} cal; Q<sub>2</sub> = {mb} · 80 = {Q2} cal.", "The two liquids give heat as they cool: {m1} · ({T1} − T) + {m2} · ({T2} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · (T − 0) → {=m1*T1+m2*T2} − {=m1+m2} · T = {=Q1+Q2} + {mb} · T.", "T = ({Qs} − {=Q1+Q2}) / ({m1} + {m2} + {mb}) = {=Qs-Q1-Q2} / {=m1+m2+mb} = {Teq} °C. (Common mistakes: forgetting the latent heat; leaving the ice mass out of the denominator; treating the ice as a liquid.)"],
          de: ["Wärme, die das Eis aufnimmt: Q<sub>1</sub> = {mb} · 0,5 · {=0-Tb} = {Q1} cal; Q<sub>2</sub> = {mb} · 80 = {Q2} cal.", "Die beiden Flüssigkeiten geben beim Abkühlen Wärme ab: {m1} · ({T1} − T) + {m2} · ({T2} − T) = Q<sub>1</sub> + Q<sub>2</sub> + {mb} · (T − 0) → {=m1*T1+m2*T2} − {=m1+m2} · T = {=Q1+Q2} + {mb} · T.", "T = ({Qs} − {=Q1+Q2}) / ({m1} + {m2} + {mb}) = {=Qs-Q1-Q2} / {=m1+m2+mb} = {Teq} °C. (Häufige Fehler: die Schmelzwärme vergessen; die Eismasse im Nenner weglassen; das Eis wie eine Flüssigkeit behandeln.)"],
        },
      },
    ],
  });

  // ---------- buz + ılık su (yol B): buzun bir kısmı kalır, denge 0 °C ----------
  add({
    id: "fiz9-isi-buz-kismi-erime", topic: "isi", grade: 9, level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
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
    scenarios: [
      {}, // 1: yalıtılmış kapta su + buz
      { // 2: termosta sıcak çay, dondurucudan buz
        text: {
          tr: "Bir termosta {Ts} °C sıcaklıkta {ms} g çay vardır (çayın öz ısısını suyunkine eşit alın). Dondurucudan yeni çıkmış, sıcaklığı {Tb} °C olan {mb} g buz küpü çaya bırakılıyor ve termosun kapağı kapatılıyor. Isıl denge sağlandığında termosta erimemiş kaç g buz kalır? " + ICE_DATA.tr,
          en: "A thermos holds {ms} g of tea at {Ts} °C (take the specific heat of tea equal to that of water). {mb} g of ice cubes, fresh from the freezer at {Tb} °C, are dropped into the tea and the thermos is closed. At thermal equilibrium, how many g of unmelted ice remain in the thermos? " + ICE_DATA.en,
          de: "In einer Thermoskanne befinden sich {ms} g Tee mit {Ts} °C (die spezifische Wärmekapazität von Tee gleich der von Wasser setzen). {mb} g Eiswürfel, frisch aus dem Gefrierfach mit {Tb} °C, werden in den Tee gegeben und die Kanne wird verschlossen. Wie viele Gramm ungeschmolzenes Eis bleiben im thermischen Gleichgewicht in der Kanne? " + ICE_DATA.de,
        },
      },
      { // 3: kamp soğutucusu; eriyen buz kütlesi sorulur (model değişir)
        answer: "x", unit: "g",
        where: ["Qs >= 2 * Q1", "Qs < Q1 + Q2", "x == round(x)", "d1 > 0", ...distinct(["x", "Qs / 80", "(Qs - 2 * Q1) / 80", "x + ms", "mb"], 0)],
        distractors: ["Qs / 80", "(Qs - 2 * Q1) / 80", "x + ms", "mb"],
        text: {
          tr: "Bir kamp buzluğunda {Ts} °C sıcaklığında {ms} g su, üstüne konan {Tb} °C sıcaklığında {mb} g buzla soğutuluyor; kap yalıtılmıştır ve kapağı kapalıdır. Isıl denge sağlandığında kaç g buz erimiş olur? " + ICE_DATA.tr,
          en: "In a camping cooler, {ms} g of water at {Ts} °C is cooled by {mb} g of ice at {Tb} °C placed on top; the box is insulated and its lid is closed. At thermal equilibrium, how many g of ice have melted? " + ICE_DATA.en,
          de: "In einer Kühlbox beim Camping wird {ms} g Wasser von {Ts} °C durch aufgelegte {mb} g Eis von {Tb} °C gekühlt; die Box ist isoliert und der Deckel geschlossen. Wie viel Gramm Eis sind im thermischen Gleichgewicht geschmolzen? " + ICE_DATA.de,
        },
        steps: {
          tr: ["Denge sıcaklığı 0 °C'dir (buzun bir kısmı kalıyor). Su {Ts} °C'den 0 °C'ye soğurken verdiği ısı: {ms} · 1 · {Ts} = {Qs} cal.", "Buzu {Tb} °C'den 0 °C'ye ısıtmak için: {mb} · 0,5 · {=0-Tb} = {Q1} cal.", "Eritmeye kalan ısı: {Qs} − {Q1} = {=Qs-Q1} cal → m<sub>eriyen</sub> = {=Qs-Q1} / 80 = {x} g. (Sık hata: buzun ısınmasını katmamak ya da kalan buzu cevap sanmak.)"],
          en: ["The equilibrium temperature is 0 °C (some ice remains). Heat given by the water cooling from {Ts} °C to 0 °C: {ms} · 1 · {Ts} = {Qs} cal.", "Warming the ice from {Tb} °C to 0 °C needs: {mb} · 0.5 · {=0-Tb} = {Q1} cal.", "Heat left for melting: {Qs} − {Q1} = {=Qs-Q1} cal → m<sub>melted</sub> = {=Qs-Q1} / 80 = {x} g. (Common mistake: leaving out the warming of the ice, or giving the remaining ice.)"],
          de: ["Die Gleichgewichtstemperatur beträgt 0 °C (ein Teil des Eises bleibt). Vom Wasser beim Abkühlen von {Ts} °C auf 0 °C abgegebene Wärme: {ms} · 1 · {Ts} = {Qs} cal.", "Das Eis von {Tb} °C auf 0 °C zu erwärmen braucht: {mb} · 0,5 · {=0-Tb} = {Q1} cal.", "Für das Schmelzen bleiben: {Qs} − {Q1} = {=Qs-Q1} cal → m<sub>geschmolzen</sub> = {=Qs-Q1} / 80 = {x} g. (Häufiger Fehler: die Erwärmung des Eises weglassen oder das restliche Eis angeben.)"],
        },
      },
      { // 4: limonata sürahisi
        text: {
          tr: "Yalıtımlı bir sürahide {Ts} °C sıcaklıkta {ms} g limonata vardır (öz ısısı suyunkine eşit alınacak). Buzluktan çıkarılan ve sıcaklığı {Tb} °C olan {mb} g buz parçası sürahiye atılıyor. Isıl denge kurulduğunda sürahide eriyememiş kaç g buz bulunur? " + ICE_DATA.tr,
          en: "An insulated jug contains {ms} g of lemonade at {Ts} °C (take its specific heat equal to that of water). A {mb} g piece of ice taken from the freezer at {Tb} °C is dropped into the jug. At thermal equilibrium, how many g of unmelted ice are in the jug? " + ICE_DATA.en,
          de: "Eine isolierte Karaffe enthält {ms} g Limonade mit {Ts} °C (die spezifische Wärmekapazität gleich der von Wasser setzen). Ein {mb} g schweres Eisstück aus dem Gefrierfach mit {Tb} °C wird in die Karaffe gegeben. Wie viel Gramm ungeschmolzenes Eis befinden sich im thermischen Gleichgewicht in der Karaffe? " + ICE_DATA.de,
        },
      },
      { // 5: kalorimetre deneyi; kaptaki toplam su kütlesi sorulur (model değişir)
        answer: "ms + x", unit: "g",
        where: ["Qs >= 2 * Q1", "Qs < Q1 + Q2", "x == round(x)", "d1 > 0", ...distinct(["ms + x", "ms", "ms + mb", "ms + k", "x"], 0)],
        distractors: ["ms", "ms + mb", "ms + k", "x"],
        text: {
          tr: "Bir öğrenci, yalıtılmış bir kalorimetre kabındaki {Ts} °C sıcaklıktaki {ms} g suya sıcaklığı {Tb} °C olan {mb} g buz atıyor ve karıştırıyor. Isıl denge sağlandığında kapta hâlâ buz bulunduğu görülüyor. Bu durumda kapta (buz hariç) kaç g sıvı su vardır? " + ICE_DATA.tr,
          en: "A student drops {mb} g of ice at {Tb} °C into {ms} g of water at {Ts} °C in an insulated calorimeter cup and stirs. At thermal equilibrium some ice is still present. How many g of liquid water (not counting the ice) are then in the cup? " + ICE_DATA.en,
          de: "Eine Schülerin gibt {mb} g Eis von {Tb} °C in {ms} g Wasser von {Ts} °C in einem isolierten Kalorimetergefäß und rührt um. Im thermischen Gleichgewicht ist noch Eis vorhanden. Wie viel Gramm flüssiges Wasser (ohne das Eis) sind dann im Gefäß? " + ICE_DATA.de,
        },
        steps: {
          tr: ["Kapta buz kaldığından denge 0 °C'dedir. Su soğurken {ms} · 1 · {Ts} = {Qs} cal verir; buzu 0 °C'ye ısıtmak {mb} · 0,5 · {=0-Tb} = {Q1} cal gerektirir.", "Eritmeye kalan ısı {=Qs-Q1} cal → eriyen buz {=Qs-Q1} / 80 = {x} g.", "Sıvı su = ilk su + eriyen buz = {ms} + {x} = {=ms+x} g. (Sık hata: yalnız ilk suyu ya da toplam kütleyi vermek.)"],
          en: ["Since ice remains, equilibrium is at 0 °C. The water gives {ms} · 1 · {Ts} = {Qs} cal while cooling; warming the ice to 0 °C takes {mb} · 0.5 · {=0-Tb} = {Q1} cal.", "Heat left for melting: {=Qs-Q1} cal → melted ice {=Qs-Q1} / 80 = {x} g.", "Liquid water = initial water + melted ice = {ms} + {x} = {=ms+x} g. (Common mistake: giving only the initial water or the total mass.)"],
          de: ["Da Eis übrig bleibt, liegt das Gleichgewicht bei 0 °C. Das Wasser gibt beim Abkühlen {ms} · 1 · {Ts} = {Qs} cal ab; das Eis auf 0 °C zu erwärmen braucht {mb} · 0,5 · {=0-Tb} = {Q1} cal.", "Für das Schmelzen bleiben {=Qs-Q1} cal → geschmolzenes Eis {=Qs-Q1} / 80 = {x} g.", "Flüssiges Wasser = anfängliches Wasser + geschmolzenes Eis = {ms} + {x} = {=ms+x} g. (Häufiger Fehler: nur das anfängliche Wasser oder die Gesamtmasse angeben.)"],
        },
      },
    ],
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
    scenarios: (() => {
      const DATA = {
        tr: "(c<sub>su</sub> = 4200 J/kg·°C, suyun buharlaşma ısısı L<sub>b</sub> = 2,26·10<sup>6</sup> J/kg)",
        en: "(c<sub>water</sub> = 4200 J/kg·°C, latent heat of vaporisation of water L<sub>v</sub> = 2.26·10<sup>6</sup> J/kg)",
        de: "(c<sub>Wasser</sub> = 4200 J/kg·°C, Verdampfungswärme von Wasser L<sub>v</sub> = 2,26·10<sup>6</sup> J/kg)",
      };
      return [
        {}, // 1: elektrikli ocakta tencere
        { // 2: elektrikli su ısıtıcısı, kapanma bozuk
          text: {
            tr: `Elektrikli bir su ısıtıcısında {T0} °C sıcaklıkta {m} kg musluk suyu vardır. Isıtıcının gücü {P} W'tır ve enerjisinin yüzde {eta} kadarı suya geçer. Otomatik kapanma düzeneği bozuk olduğundan su kaynadıktan sonra ısıtıcı çalışmaya devam ediyor ve kapaktan {mb} g su buhar olarak çıkınca ısıtıcı elle kapatılıyor. Isıtıcı toplam kaç saniye çalışmıştır? ${DATA.tr}`,
            en: `An electric kettle contains {m} kg of tap water at {T0} °C. Its power is {P} W and {eta} percent of its energy goes into the water. Because the automatic switch-off is broken, the kettle keeps running after the water boils, and it is switched off by hand once {mb} g of water has left as steam. For how many seconds in total did the kettle run? ${DATA.en}`,
            de: `Ein Wasserkocher enthält {m} kg Leitungswasser mit {T0} °C. Seine Leistung beträgt {P} W, und {eta} Prozent seiner Energie gehen ins Wasser. Weil die Abschaltautomatik defekt ist, läuft er nach dem Sieden weiter und wird von Hand abgeschaltet, nachdem {mb} g Wasser als Dampf entwichen sind. Wie viele Sekunden lief der Wasserkocher insgesamt? ${DATA.de}`,
          },
        },
        { // 3: yalnız kaynama sonrası süre sorulur (model değişir)
          answer: "Qb / Pf", decimals: 0, unit: "s",
          where: distinct(["Qb / Pf", "Qs / Pf", "Qb / P", "(Qs + Qb) / Pf", "m * 1000 * 2260 / Pf"], 0),
          distractors: ["Qs / Pf", "Qb / P", "(Qs + Qb) / Pf", "m * 1000 * 2260 / Pf"],
          text: {
            tr: `Gücü {P} W olan bir indüksiyonlu ocaktaki tencerede {T0} °C sıcaklıkta {m} kg su vardır; ocak enerjisinin yüzde {eta} kadarını suya aktarır. Su kaynamaya başladıktan sonra kapak açık olarak kaynatılıyor ve {mb} g su buharlaşıyor. Suyun kaynamaya başlamasından bu duruma kadar geçen süre kaç saniyedir? ${DATA.tr}`,
            en: `A pot on a {P} W induction hob contains {m} kg of water at {T0} °C; the hob passes {eta} percent of its energy to the water. After the water starts boiling it is kept boiling with the lid off until {mb} g of water has evaporated. How many seconds pass from the moment the water starts boiling until then? ${DATA.en}`,
            de: `Ein Topf auf einem Induktionsherd mit {P} W enthält {m} kg Wasser mit {T0} °C; der Herd gibt {eta} Prozent seiner Energie an das Wasser ab. Nachdem das Wasser zu sieden beginnt, wird es ohne Deckel weitergekocht, bis {mb} g Wasser verdampft sind. Wie viele Sekunden vergehen vom Siedebeginn bis dahin? ${DATA.de}`,
          },
          steps: {
            tr: ["Kaynamaya başladıktan sonra sıcaklık 100 °C'de sabittir; ısı yalnız buharlaşmaya gider: Q<sub>b</sub> = m · L<sub>b</sub> = {=mb/1000} · 2,26·10⁶ = {Qb} J.", "Suya geçen güç: P<sub>f</sub> = {P} · {eta}/100 = {Pf} W.", "t = Q<sub>b</sub> / P<sub>f</sub> = {Qb} / {Pf} = {=Qb/Pf:0} s. (Sık hata: suyu 100 °C'ye ısıtma süresini de katmak ya da verimi unutmak.)"],
            en: ["Once boiling starts the temperature stays at 100 °C; the heat goes only into evaporation: Q<sub>v</sub> = m · L<sub>v</sub> = {=mb/1000} · 2.26·10⁶ = {Qb} J.", "Power reaching the water: P<sub>eff</sub> = {P} · {eta}/100 = {Pf} W.", "t = Q<sub>v</sub> / P<sub>eff</sub> = {Qb} / {Pf} = {=Qb/Pf:0} s. (Common mistake: adding the time to heat the water to 100 °C, or forgetting the efficiency.)"],
            de: ["Nach Siedebeginn bleibt die Temperatur bei 100 °C; die Wärme dient nur dem Verdampfen: Q<sub>v</sub> = m · L<sub>v</sub> = {=mb/1000} · 2,26·10⁶ = {Qb} J.", "Beim Wasser ankommende Leistung: P<sub>eff</sub> = {P} · {eta}/100 = {Pf} W.", "t = Q<sub>v</sub> / P<sub>eff</sub> = {Qb} / {Pf} = {=Qb/Pf:0} s. (Häufiger Fehler: die Aufheizzeit bis 100 °C mitzurechnen oder den Wirkungsgrad zu vergessen.)"],
          },
        },
        { // 4: pirinç haşlama tenceresi, gaz yerine elektrikli plaka
          text: {
            tr: `Bir yurt mutfağında, {T0} °C sıcaklıktaki {m} kg su elektrikli bir pişirme plakasının üstündeki büyük tencerede ısıtılıyor. Plakanın gücü {P} W'tır ve verdiği enerjinin yalnız yüzde {eta} kadarı suya geçer. Su kaynayınca kapak kaldırılıyor, makarna suyu {mb} g azalana kadar kaynatılıyor ve plaka kapatılıyor. Plaka baştan sona kaç saniye açık kalmıştır? ${DATA.tr}`,
            en: `In a dormitory kitchen, {m} kg of water at {T0} °C is heated in a large pot on an electric cooking plate. The plate's power is {P} W and only {eta} percent of its energy goes into the water. Once the water boils the lid is removed, the pasta water is boiled until it has lost {mb} g, and the plate is switched off. For how many seconds in total was the plate on? ${DATA.en}`,
            de: `In einer Wohnheimküche werden {m} kg Wasser von {T0} °C in einem großen Topf auf einer elektrischen Kochplatte erhitzt. Die Leistung der Platte beträgt {P} W, und nur {eta} Prozent ihrer Energie gehen ins Wasser. Sobald das Wasser kocht, wird der Deckel abgenommen, das Nudelwasser kocht, bis es {mb} g verloren hat, und die Platte wird abgeschaltet. Wie viele Sekunden war die Platte insgesamt eingeschaltet? ${DATA.de}`,
          },
        },
        { // 5: şebekeden çekilen enerji (kJ) sorulur (model değişir)
          answer: "(Qs + Qb) / (eta / 100) / 1000", decimals: 1, unit: "kJ",
          where: ["abs((Qs + Qb) / (eta / 100) / 100 - round((Qs + Qb) / (eta / 100) / 100)) < 0.000001", ...distinct(["(Qs + Qb) / (eta / 100) / 1000", "(Qs + Qb) / 1000", "(Qs + Qb) * eta / 100 / 1000", "Qs / (eta / 100) / 1000", "(Qs + Qb) / (eta / 100)"], 1)],
          distractors: ["(Qs + Qb) / 1000", "(Qs + Qb) * eta / 100 / 1000", "Qs / (eta / 100) / 1000", "(Qs + Qb) / (eta / 100)"],
          text: {
            tr: `Verimi yüzde {eta} olan elektrikli bir ocakta, tencerede {T0} °C sıcaklıkta {m} kg su vardır. Su 100 °C'de kaynamaya başladıktan sonra kapak açık olarak kaynatılıyor ve {mb} g su buharlaşınca ocak kapatılıyor. Ocağın bu süre boyunca şebekeden çektiği elektrik enerjisi kaç kJ'dür? ${DATA.tr}`,
            en: `An electric hob with an efficiency of {eta} percent heats a pot containing {m} kg of water at {T0} °C. After the water starts boiling at 100 °C it is boiled with the lid off, and the hob is switched off when {mb} g of water has evaporated. How many kJ of electrical energy did the hob draw from the mains in this time? ${DATA.en}`,
            de: `Eine elektrische Kochplatte mit einem Wirkungsgrad von {eta} Prozent erhitzt einen Topf mit {m} kg Wasser von {T0} °C. Nachdem das Wasser bei 100 °C zu sieden beginnt, wird es ohne Deckel weitergekocht, und die Platte wird abgeschaltet, sobald {mb} g Wasser verdampft sind. Wie viele kJ elektrische Energie hat die Platte in dieser Zeit aus dem Netz aufgenommen? ${DATA.de}`,
          },
          steps: {
            tr: ["Suyu {T0} °C'den 100 °C'ye ısıtmak: Q<sub>s</sub> = {m} · 4200 · {=100-T0} = {Qs} J.", "{mb} g suyu buharlaştırmak: Q<sub>b</sub> = {=mb/1000} · 2,26·10⁶ = {Qb} J. Suya geçen toplam ısı {=Qs+Qb} J.", "Verim %{eta} olduğundan şebekeden çekilen enerji: E = {=Qs+Qb} / ({eta}/100) = {=(Qs+Qb)/(eta/100)} J = {=(Qs+Qb)/(eta/100)/1000:1} kJ. (Sık hata: verimle çarpmak ya da suya geçen ısıyı cevap sanmak.)"],
            en: ["Heating the water from {T0} °C to 100 °C: Q<sub>w</sub> = {m} · 4200 · {=100-T0} = {Qs} J.", "Evaporating {mb} g of water: Q<sub>v</sub> = {=mb/1000} · 2.26·10⁶ = {Qb} J. Total heat reaching the water: {=Qs+Qb} J.", "With an efficiency of {eta}% the energy drawn from the mains is E = {=Qs+Qb} / ({eta}/100) = {=(Qs+Qb)/(eta/100)} J = {=(Qs+Qb)/(eta/100)/1000:1} kJ. (Common mistake: multiplying by the efficiency, or giving the heat reaching the water.)"],
            de: ["Das Wasser von {T0} °C auf 100 °C zu erhitzen: Q<sub>w</sub> = {m} · 4200 · {=100-T0} = {Qs} J.", "{mb} g Wasser zu verdampfen: Q<sub>v</sub> = {=mb/1000} · 2,26·10⁶ = {Qb} J. Gesamte beim Wasser ankommende Wärme: {=Qs+Qb} J.", "Bei einem Wirkungsgrad von {eta}% beträgt die aus dem Netz aufgenommene Energie E = {=Qs+Qb} / ({eta}/100) = {=(Qs+Qb)/(eta/100)} J = {=(Qs+Qb)/(eta/100)/1000:1} kJ. (Häufiger Fehler: mit dem Wirkungsgrad multiplizieren oder die beim Wasser ankommende Wärme angeben.)"],
          },
        },
      ];
    })(),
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
    scenarios: (() => {
      const W = ["Tf == round(Tf)", "Tf - Tw >= 3"];
      return [
        {}, // 1: metal silindir, kalorimetre
        { // 2: tarihi madalyon (öz ısı sorulur)
          text: {
            tr: "Bir müze laboratuvarında, kütlesi {m} g olan tarihî bir madalyon kaynayan suda 100 °C'ye ulaşana kadar bekletiliyor ve hemen bir kalorimetreye bırakılıyor. Kalorimetrede {Tw} °C sıcaklıkta {mw} g su vardır; kap ve karıştırıcının ısı sığası {C} cal/°C'dir. Isıl denge {Tf} °C'de kuruluyor. Madalyonun yapıldığı metalin öz ısısı kaç cal/g·°C'dır? (Isı kayıpları önemsizdir; c<sub>su</sub> = 1 cal/g·°C.)",
            en: "In a museum laboratory, a historic medallion of mass {m} g is kept in boiling water until it reaches 100 °C and is immediately dropped into a calorimeter. The calorimeter holds {mw} g of water at {Tw} °C; the vessel and stirrer have a heat capacity of {C} cal/°C. Thermal equilibrium is reached at {Tf} °C. What is the specific heat of the metal of the medallion in cal/g·°C? (Heat losses are negligible; c<sub>water</sub> = 1 cal/g·°C.)",
            de: "In einem Museumslabor wird eine historische Medaille der Masse {m} g in siedendem Wasser gehalten, bis sie 100 °C erreicht hat, und sofort in ein Kalorimeter gegeben. Das Kalorimeter enthält {mw} g Wasser mit {Tw} °C; Gefäß und Rührer haben eine Wärmekapazität von {C} cal/°C. Das Gleichgewicht stellt sich bei {Tf} °C ein. Wie groß ist die spezifische Wärmekapazität des Metalls der Medaille in cal/g·°C? (Wärmeverluste sind vernachlässigbar; c<sub>Wasser</sub> = 1 cal/g·°C.)",
          },
        },
        { // 3: öz ısı verilir, denge sıcaklığı sorulur (model değişir)
          answer: "Tf", decimals: 0, unit: "°C",
          where: [...W, ...distinct(["Tf", "(m * c * 100 + mw * Tw) / (m * c + mw)", "(100 + Tw) / 2", "(m * 100 + (mw + C) * Tw) / (m + mw + C)", "Tw + (100 - Tw) * m * c / (mw + C)"], 0)],
          distractors: ["(m * c * 100 + mw * Tw) / (m * c + mw)", "(100 + Tw) / 2", "(m * 100 + (mw + C) * Tw) / (m + mw + C)", "Tw + (100 - Tw) * m * c / (mw + C)"],
          text: {
            tr: "Öz ısısı {c} cal/g·°C olan {m} g kütleli bir metal parçası kaynayan suda 100 °C'ye getirilip bir kalorimetreye aktarılıyor. Kalorimetrede {Tw} °C sıcaklıkta {mw} g su vardır; kap ve karıştırıcının ısı sığası {C} cal/°C'dir. Isıl denge sıcaklığı kaç °C olur? (Isı kayıpları önemsizdir; c<sub>su</sub> = 1 cal/g·°C.)",
            en: "A {m} g piece of metal with a specific heat of {c} cal/g·°C is brought to 100 °C in boiling water and transferred into a calorimeter. The calorimeter holds {mw} g of water at {Tw} °C; the vessel and stirrer have a heat capacity of {C} cal/°C. What is the equilibrium temperature in °C? (Heat losses are negligible; c<sub>water</sub> = 1 cal/g·°C.)",
            de: "Ein {m} g schweres Metallstück mit einer spezifischen Wärmekapazität von {c} cal/g·°C wird in siedendem Wasser auf 100 °C gebracht und in ein Kalorimeter gegeben. Das Kalorimeter enthält {mw} g Wasser mit {Tw} °C; Gefäß und Rührer haben eine Wärmekapazität von {C} cal/°C. Welche Gleichgewichtstemperatur in °C stellt sich ein? (Wärmeverluste sind vernachlässigbar; c<sub>Wasser</sub> = 1 cal/g·°C.)",
          },
          steps: {
            tr: ["Metal verir, su ile kap alır: m·c·(100 − T) = (m<sub>w</sub> + C)·(T − T<sub>w</sub>).", "{m} · {c} · (100 − T) = ({mw} + {C}) · (T − {Tw}).", "T = (m·c·100 + (m<sub>w</sub> + C)·T<sub>w</sub>) / (m·c + m<sub>w</sub> + C) = {=m*c*100+(mw+C)*Tw:1} / {=m*c+mw+C:2} = {Tf} °C. (Sık hata: kabın ısı sığasını unutmak.)"],
            en: ["The metal gives heat, the water and the vessel take it: m·c·(100 − T) = (m<sub>w</sub> + C)·(T − T<sub>w</sub>).", "{m} · {c} · (100 − T) = ({mw} + {C}) · (T − {Tw}).", "T = (m·c·100 + (m<sub>w</sub> + C)·T<sub>w</sub>) / (m·c + m<sub>w</sub> + C) = {=m*c*100+(mw+C)*Tw:1} / {=m*c+mw+C:2} = {Tf} °C. (Common mistake: forgetting the heat capacity of the vessel.)"],
            de: ["Das Metall gibt Wärme ab, Wasser und Gefäß nehmen sie auf: m·c·(100 − T) = (m<sub>w</sub> + C)·(T − T<sub>w</sub>).", "{m} · {c} · (100 − T) = ({mw} + {C}) · (T − {Tw}).", "T = (m·c·100 + (m<sub>w</sub> + C)·T<sub>w</sub>) / (m·c + m<sub>w</sub> + C) = {=m*c*100+(mw+C)*Tw:1} / {=m*c+mw+C:2} = {Tf} °C. (Häufiger Fehler: die Wärmekapazität des Gefäßes vergessen.)"],
          },
        },
        { // 4: motor bloğundan alınan numune
          text: {
            tr: "Bir otomotiv laboratuvarında motor bloğundan kesilen {m} g kütleli bir metal numune, kaynayan suda 100 °C'ye ısıtıldıktan sonra bir kalorimetreye atılıyor. Kalorimetrede {Tw} °C sıcaklıkta {mw} g su bulunuyor; kabın (karıştırıcı dahil) ısı sığası {C} cal/°C'dir. Denge sıcaklığı {Tf} °C olarak okunuyor. Numunenin öz ısısı kaç cal/g·°C'dır? (Isı kayıpları önemsizdir; c<sub>su</sub> = 1 cal/g·°C.)",
            en: "In an automotive lab, a {m} g metal sample cut from an engine block is heated to 100 °C in boiling water and dropped into a calorimeter. The calorimeter contains {mw} g of water at {Tw} °C; the vessel (including the stirrer) has a heat capacity of {C} cal/°C. The equilibrium temperature reads {Tf} °C. What is the specific heat of the sample in cal/g·°C? (Heat losses are negligible; c<sub>water</sub> = 1 cal/g·°C.)",
            de: "In einem Kfz-Labor wird eine aus einem Motorblock geschnittene Metallprobe von {m} g in siedendem Wasser auf 100 °C erhitzt und in ein Kalorimeter geworfen. Das Kalorimeter enthält {mw} g Wasser mit {Tw} °C; das Gefäß (einschließlich Rührer) hat eine Wärmekapazität von {C} cal/°C. Die Gleichgewichtstemperatur beträgt {Tf} °C. Wie groß ist die spezifische Wärmekapazität der Probe in cal/g·°C? (Wärmeverluste sind vernachlässigbar; c<sub>Wasser</sub> = 1 cal/g·°C.)",
          },
        },
        { // 5: kalorimetre kabının ısı sığası sorulur (model değişir)
          answer: "C", decimals: 0, unit: "cal/°C",
          where: [...W, ...distinct(["C", "m * c * (100 - Tf) / (Tf - Tw)", "mw", "(m * c * (100 - Tf) - mw * (Tf - Tw)) / (100 - Tf)", "m * c * (100 - Tw) / (Tf - Tw) - mw"], 0), "(m * c * (100 - Tf) - mw * (Tf - Tw)) / (100 - Tf) > 0"],
          distractors: ["m * c * (100 - Tf) / (Tf - Tw)", "mw", "(m * c * (100 - Tf) - mw * (Tf - Tw)) / (100 - Tf)", "m * c * (100 - Tw) / (Tf - Tw) - mw"],
          text: {
            tr: "Öz ısısı {c} cal/g·°C olan {m} g kütleli metal bir silindir kaynayan suda 100 °C'ye getirilip bir kalorimetreye aktarılıyor. Kalorimetrede {Tw} °C sıcaklıkta {mw} g su vardır. Isıl denge sıcaklığı {Tf} °C ölçüldüğüne göre kalorimetre kabının (karıştırıcı dahil) ısı sığası kaç cal/°C'dir? (Isı kayıpları önemsizdir; c<sub>su</sub> = 1 cal/g·°C.)",
            en: "A {m} g metal cylinder with a specific heat of {c} cal/g·°C is brought to 100 °C in boiling water and transferred into a calorimeter containing {mw} g of water at {Tw} °C. If the equilibrium temperature is measured as {Tf} °C, what is the heat capacity of the calorimeter vessel (including the stirrer) in cal/°C? (Heat losses are negligible; c<sub>water</sub> = 1 cal/g·°C.)",
            de: "Ein Metallzylinder der Masse {m} g mit einer spezifischen Wärmekapazität von {c} cal/g·°C wird in siedendem Wasser auf 100 °C gebracht und in ein Kalorimeter mit {mw} g Wasser von {Tw} °C gegeben. Wird die Gleichgewichtstemperatur zu {Tf} °C gemessen, wie groß ist dann die Wärmekapazität des Kalorimetergefäßes (einschließlich Rührer) in cal/°C? (Wärmeverluste sind vernachlässigbar; c<sub>Wasser</sub> = 1 cal/g·°C.)",
          },
          steps: {
            tr: ["Metalin verdiği ısı: Q = m·c·(100 − T<sub>f</sub>) = {m} · {c} · {=100-Tf} = {=m*c*(100-Tf):2} cal.", "Bu ısıyı su ve kap alır: m<sub>w</sub>·1·(T<sub>f</sub> − T<sub>w</sub>) + C·(T<sub>f</sub> − T<sub>w</sub>) = {=m*c*(100-Tf):2}. Suyun aldığı ısı {mw} · {=Tf-Tw} = {=mw*(Tf-Tw)} cal.", "C = ({=m*c*(100-Tf):2} − {=mw*(Tf-Tw)}) / {=Tf-Tw} = {C} cal/°C. (Sık hata: toplam ısı sığasını (su + kap) cevap sanmak.)"],
            en: ["Heat given by the metal: Q = m·c·(100 − T<sub>f</sub>) = {m} · {c} · {=100-Tf} = {=m*c*(100-Tf):2} cal.", "Water and vessel take this heat: m<sub>w</sub>·1·(T<sub>f</sub> − T<sub>w</sub>) + C·(T<sub>f</sub> − T<sub>w</sub>) = {=m*c*(100-Tf):2}. The water takes {mw} · {=Tf-Tw} = {=mw*(Tf-Tw)} cal.", "C = ({=m*c*(100-Tf):2} − {=mw*(Tf-Tw)}) / {=Tf-Tw} = {C} cal/°C. (Common mistake: giving the total heat capacity of water plus vessel.)"],
            de: ["Vom Metall abgegebene Wärme: Q = m·c·(100 − T<sub>f</sub>) = {m} · {c} · {=100-Tf} = {=m*c*(100-Tf):2} cal.", "Wasser und Gefäß nehmen diese Wärme auf: m<sub>w</sub>·1·(T<sub>f</sub> − T<sub>w</sub>) + C·(T<sub>f</sub> − T<sub>w</sub>) = {=m*c*(100-Tf):2}. Das Wasser nimmt {mw} · {=Tf-Tw} = {=mw*(Tf-Tw)} cal auf.", "C = ({=m*c*(100-Tf):2} − {=mw*(Tf-Tw)}) / {=Tf-Tw} = {C} cal/°C. (Häufiger Fehler: die gesamte Wärmekapazität von Wasser plus Gefäß angeben.)"],
          },
        },
      ];
    })(),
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
