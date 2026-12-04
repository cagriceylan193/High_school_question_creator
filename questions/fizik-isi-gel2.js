// FİZİK · Isı ve sıcaklık — kalıp çeşitlendirme 2 (Maarif 2026, 9. sınıf Enerji ünitesi, FİZ.9.4):
//   su buharıyla ısıtmada yoğuşma ve denge sıcaklığı (çok adımlı, zor), ısıl denge grafiğinden öz ısı
//   oranı (grafikli), aynı sıvının iki örneği temas edince ısı akışı / denge sıcaklığı / sıcaklık değişimi
//   (yargı), kaynar sudan alınan metallerin bardaklardaki denge sıcaklıklarının sıralanması (sıralama),
//   dondurucuda buz kalıbı (yazılı, zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda hepsinin birbirinden ve doğru cevaptan
// farklı olmasını sağlar. Sıralama ve yargı sorularında hedeflenen yanılgı 'lures' ile her zaman şıklardadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "isi", grade: 9, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;

  // ---------- 1) Buhar çubuğuyla su ısıtma: yoğuşma + soğuma (çok adımlı, zor) ----------
  // Buhar: yoğuşur (m·L_b) ve oluşan su 100 °C'den T_d'ye soğur; soğuk su T0'dan T_d'ye ısınır.
  //   m_b·540 + m_b·(100 − T_d) = M·(T_d − T0)  →  T_d = (m_b·640 + M·T0) / (M + m_b)
  add({
    id: "fiz9-isi-buhar-yogusma-denge", level: 3,
    vars: {
      mb: { values: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60] },
      M: { min: 200, max: 1000, step: 10 },
      T0: { values: [0, 5, 10, 15, 20, 25, 30] },
      Td: "(mb * 640 + M * T0) / (M + mb)",
      d1: "(mb * 100 + M * T0) / (M + mb)",       // yoğuşma ısısı unutuldu (buhar 100 °C'lik su gibi)
      d2: "(mb * 540 + M * T0) / (M + mb)",       // yoğuşan suyun 100 °C'den soğuması unutuldu
      d3: "T0 + mb * 540 / M",                    // yalnız yoğuşma ısısı, yoğuşan su hesaba katılmadı
      d4: "(mb * 640 + M * T0) / M",              // toplam kütle yerine yalnız soğuk suyun kütlesi
    },
    where: ["M * (100 - T0) > mb * 540", "Td == round(Td)", "Td <= 90", "d4 < 100", ...distinct(["Td", "d1", "d2", "d3", "d4"], 0)],
    answer: "Td", decimals: 0, unit: "°C",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir kafede, ısıca yalıtılmış bir sürahideki {T0} °C sıcaklıkta {M} g su, kahve makinesinin buhar çubuğuyla ısıtılıyor. Suya 100 °C sıcaklıkta {mb} g su buharı gönderiliyor ve buharın tamamı suyun içinde yoğuşuyor. Isıl denge sağlandığında sürahideki suyun sıcaklığı kaç °C olur? (c<sub>su</sub> = 1 cal/g·°C, suyun buharlaşma (yoğuşma) ısısı L<sub>b</sub> = 540 cal/g; sürahinin aldığı ısı ve dışarıya ısı kaybı önemsizdir.)",
      "In a café, {M} g of water at {T0} °C in a thermally insulated jug is heated with the steam wand of the coffee machine. {mb} g of steam at 100 °C is sent into the water and all of it condenses in the water. What is the temperature of the water in the jug at thermal equilibrium, in °C? (c<sub>water</sub> = 1 cal/g·°C, latent heat of vaporisation (condensation) of water L<sub>v</sub> = 540 cal/g; the heat taken by the jug and heat loss to the surroundings are negligible.)",
      "In einem Café werden {M} g Wasser mit {T0} °C in einer wärmeisolierten Kanne mit der Dampfdüse der Kaffeemaschine erhitzt. Es werden {mb} g Wasserdampf mit 100 °C in das Wasser geleitet, und der gesamte Dampf kondensiert im Wasser. Welche Temperatur in °C hat das Wasser in der Kanne im thermischen Gleichgewicht? (c<sub>Wasser</sub> = 1 cal/g·°C, Verdampfungs- (Kondensations-)wärme von Wasser L<sub>v</sub> = 540 cal/g; die von der Kanne aufgenommene Wärme und Wärmeverluste sind vernachlässigbar.)",
    ),
    scenarios: (() => {
      const D = {
        tr: "(c<sub>su</sub> = 1 cal/g·°C, suyun buharlaşma (yoğuşma) ısısı L<sub>b</sub> = 540 cal/g; kabın aldığı ısı ve dışarıya ısı kaybı önemsizdir.)",
        en: "(c<sub>water</sub> = 1 cal/g·°C, latent heat of vaporisation (condensation) of water L<sub>v</sub> = 540 cal/g; the heat taken by the container and heat losses are negligible.)",
        de: "(c<sub>Wasser</sub> = 1 cal/g·°C, Verdampfungs- (Kondensations-)wärme von Wasser L<sub>v</sub> = 540 cal/g; die vom Gefäß aufgenommene Wärme und Wärmeverluste sind vernachlässigbar.)",
      };
      const W = ["M * (100 - T0) > mb * 540", "Td == round(Td)", "Td <= 90", "d4 < 100"];
      return [
        {}, // 1: kafe, buhar çubuğu
        { // 2: laboratuvar, kaynama balonu + kalorimetre
          text: {
            tr: `Bir fizik laboratuvarında, kaynayan su dolu bir balondan çıkan 100 °C'deki {mb} g buhar, bir hortumla yalıtılmış kalorimetre kabındaki {T0} °C sıcaklıkta {M} g suya yönlendiriliyor ve buharın tamamı suda yoğuşuyor. Isıl denge sağlandığında kaptaki suyun sıcaklığı kaç °C olur? ${D.tr}`,
            en: `In a physics lab, {mb} g of steam at 100 °C from a flask of boiling water is led through a hose into {M} g of water at {T0} °C in an insulated calorimeter, and all of the steam condenses in the water. What is the temperature of the water in the vessel at thermal equilibrium, in °C? ${D.en}`,
            de: `In einem Physiklabor werden {mb} g Dampf von 100 °C aus einem Kolben mit siedendem Wasser über einen Schlauch in {M} g Wasser von {T0} °C in einem isolierten Kalorimeter geleitet, und der gesamte Dampf kondensiert im Wasser. Welche Temperatur in °C hat das Wasser im Gefäß im thermischen Gleichgewicht? ${D.de}`,
          },
        },
        { // 3: süt ısıtma, buhar kütlesi sorulur (model değişir)
          answer: "mb", decimals: 0, unit: "g",
          where: [...W, ...distinct(["mb", "M * (Td - T0) / 540", "M * (Td - T0) / 640", "M * (Td - T0) / (100 - Td)", "M * (Td - T0) / (540 + Td)"], 0)],
          distractors: ["M * (Td - T0) / 540", "M * (Td - T0) / 640", "M * (Td - T0) / (100 - Td)", "M * (Td - T0) / (540 + Td)"],
          text: {
            tr: `Bir kafede, ısıca yalıtılmış bir sürahide {T0} °C sıcaklıkta {M} g süt bulunuyor (sütün öz ısısı suyunkine eşit alınacak). Makinenin 100 °C'deki buharı sütün içinde yoğuşturularak süt {Td} °C'ye getiriliyor. Sütün içine kaç g buhar gönderilmiştir? ${D.tr}`,
            en: `In a café, an insulated jug holds {M} g of milk at {T0} °C (take the specific heat of milk equal to that of water). Steam at 100 °C from the machine is condensed in the milk until the milk reaches {Td} °C. How many g of steam were sent into the milk? ${D.en}`,
            de: `In einem Café enthält eine isolierte Kanne {M} g Milch mit {T0} °C (die spezifische Wärmekapazität von Milch gleich der von Wasser setzen). Dampf von 100 °C aus der Maschine wird in der Milch kondensiert, bis die Milch {Td} °C erreicht. Wie viel Gramm Dampf wurden in die Milch geleitet? ${D.de}`,
          },
          steps: {
            tr: ["Buhar yoğuşurken m<sub>b</sub>·540 cal verir; oluşan su 100 °C'den {Td} °C'ye soğurken m<sub>b</sub>·1·(100 − {Td}) cal daha verir: toplam m<sub>b</sub>·(540 + {=100-Td}) = m<sub>b</sub>·{=640-Td}.", "Süt {T0} °C'den {Td} °C'ye ısınırken {M}·1·{=Td-T0} = {=M*(Td-T0)} cal alır.", "m<sub>b</sub> = {=M*(Td-T0)} / {=640-Td} = {mb} g. (Sık hata: yalnız 540'ı ya da 640'ı kullanmak, yoğuşan suyun soğumasını unutmak.)"],
            en: ["While condensing, the steam gives m<sub>s</sub>·540 cal; the resulting water cooling from 100 °C to {Td} °C gives m<sub>s</sub>·1·(100 − {Td}) more: in total m<sub>s</sub>·(540 + {=100-Td}) = m<sub>s</sub>·{=640-Td}.", "The milk warming from {T0} °C to {Td} °C takes {M}·1·{=Td-T0} = {=M*(Td-T0)} cal.", "m<sub>s</sub> = {=M*(Td-T0)} / {=640-Td} = {mb} g. (Common mistake: using only 540 or 640, forgetting the cooling of the condensed water.)"],
            de: ["Beim Kondensieren gibt der Dampf m<sub>D</sub>·540 cal ab; das entstehende Wasser gibt beim Abkühlen von 100 °C auf {Td} °C noch m<sub>D</sub>·1·(100 − {Td}) ab: insgesamt m<sub>D</sub>·(540 + {=100-Td}) = m<sub>D</sub>·{=640-Td}.", "Die Milch nimmt beim Erwärmen von {T0} °C auf {Td} °C {M}·1·{=Td-T0} = {=M*(Td-T0)} cal auf.", "m<sub>D</sub> = {=M*(Td-T0)} / {=640-Td} = {mb} g. (Häufiger Fehler: nur 540 oder 640 verwenden, das Abkühlen des kondensierten Wassers vergessen.)"],
          },
        },
        { // 4: ders modeli, küçük tank
          text: {
            tr: `Bir mühendislik öğrencisi, ısıca yalıtılmış küçük bir model tankta {T0} °C sıcaklıkta {M} g su bulunduruyor. Tanka bir buhar kazanından 100 °C'de {mb} g buhar enjekte ediliyor ve buharın tamamı yoğuşuyor. Tanktaki suyun son sıcaklığı kaç °C olur? ${D.tr}`,
            en: `An engineering student keeps {M} g of water at {T0} °C in a small insulated model tank. {mb} g of steam at 100 °C from a boiler is injected into the tank, and all of the steam condenses. What is the final temperature of the water in the tank, in °C? ${D.en}`,
            de: `Eine Ingenieurstudentin hat in einem kleinen isolierten Modelltank {M} g Wasser mit {T0} °C. Aus einem Dampfkessel werden {mb} g Dampf von 100 °C in den Tank eingespritzt, und der gesamte Dampf kondensiert. Welche Endtemperatur in °C hat das Wasser im Tank? ${D.de}`,
          },
        },
        { // 5: suyun kütlesi sorulur (model değişir)
          answer: "M", decimals: 0, unit: "g",
          where: [...W, ...distinct(["M", "mb * 540 / (Td - T0)", "mb * 640 / (Td - T0)", "mb * (640 - Td) / (Td - T0) + mb", "mb * (100 - Td) / (Td - T0)"], 0)],
          distractors: ["mb * 540 / (Td - T0)", "mb * 640 / (Td - T0)", "mb * (640 - Td) / (Td - T0) + mb", "mb * (100 - Td) / (Td - T0)"],
          text: {
            tr: `Isıca yalıtılmış bir kapta {T0} °C sıcaklıkta bir miktar su vardır. Suya 100 °C'de {mb} g su buharı gönderiliyor; buharın tamamı yoğuşuyor ve ısıl denge {Td} °C'de kuruluyor. Kaptaki ilk su kaç g'dır? ${D.tr}`,
            en: `An insulated container holds some water at {T0} °C. {mb} g of steam at 100 °C is sent into it; all of the steam condenses and thermal equilibrium is reached at {Td} °C. How many g of water were in the container at first? ${D.en}`,
            de: `Ein isoliertes Gefäß enthält etwas Wasser von {T0} °C. Es werden {mb} g Dampf von 100 °C hineingeleitet; der gesamte Dampf kondensiert, und das thermische Gleichgewicht stellt sich bei {Td} °C ein. Wie viel Gramm Wasser waren zu Beginn im Gefäß? ${D.de}`,
          },
          steps: {
            tr: ["Buharın verdiği ısı: yoğuşma {mb}·540 = {=mb*540} cal, oluşan suyun {Td} °C'ye soğuması {mb}·1·{=100-Td} = {=mb*(100-Td)} cal; toplam {=mb*(640-Td)} cal.", "Soğuk su {T0} °C'den {Td} °C'ye ısınırken M·1·{=Td-T0} cal alır.", "M = {=mb*(640-Td)} / {=Td-T0} = {M} g. (Sık hata: yoğuşan suyun soğumasını unutmak.)"],
            en: ["Heat given by the steam: condensation {mb}·540 = {=mb*540} cal, the resulting water cooling to {Td} °C {mb}·1·{=100-Td} = {=mb*(100-Td)} cal; in total {=mb*(640-Td)} cal.", "The cold water warming from {T0} °C to {Td} °C takes M·1·{=Td-T0} cal.", "M = {=mb*(640-Td)} / {=Td-T0} = {M} g. (Common mistake: forgetting the cooling of the condensed water.)"],
            de: ["Vom Dampf abgegebene Wärme: Kondensation {mb}·540 = {=mb*540} cal, Abkühlen des entstandenen Wassers auf {Td} °C {mb}·1·{=100-Td} = {=mb*(100-Td)} cal; insgesamt {=mb*(640-Td)} cal.", "Das kalte Wasser nimmt beim Erwärmen von {T0} °C auf {Td} °C M·1·{=Td-T0} cal auf.", "M = {=mb*(640-Td)} / {=Td-T0} = {M} g. (Häufiger Fehler: das Abkühlen des kondensierten Wassers vergessen.)"],
          },
        },
      ];
    })(),
  });

  // ---------- 2) Isıl denge grafiğinden öz ısı oranı (grafikli) ----------
  // Bölmeli kapta K ve L ısı alışverişi yapar: Q_K = Q_L → m_K·c_K·(T_K − T_d) = m_L·c_L·(T_d − T_L)
  //   → c_K / c_L = m_L·(T_d − T_L) / (m_K·(T_K − T_d))
  add({
    id: "fiz9-isi-denge-grafik-ozisi-orani", level: 2,
    vars: {
      mK: { values: [100, 200, 300, 400, 500] },
      mL: { values: [100, 200, 300, 400, 500] },
      TL: { values: [10, 20, 30] },
      b: { values: [10, 20, 30, 40] },                // T_d − T_L
      a: { values: [10, 20, 30, 40, 50] },            // T_K − T_d
      Td: "TL + b", TK: "Td + a",
      te: { values: [4, 5, 6, 8] },
      R: "mL * b / (mK * a)",
      d1: "b / a",                                    // kütleler unutuldu (ısı sığası oranı)
      d2: "mK * a / (mL * b)",                        // oran ters kuruldu
      d3: "mL * a / (mK * b)",                        // sıcaklık değişimleri yer değiştirdi
      d4: "mL / mK",                                  // sıcaklık değişimleri eşit sanıldı
    },
    where: ["TK <= 95", "mK != mL", "a != b", isInt("R", 2), "R >= 0.1", "R <= 5", ...distinct(["R", "d1", "d2", "d3", "d4"], 2)],
    answer: "R", decimals: 2, unit: "",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Isıca yalıtılmış bir kap, ısıyı iyi ileten ince bir metal levhayla iki bölmeye ayrılmıştır. Bölmelerden birinde {mK} g K sıvısı, ötekinde {mL} g L sıvısı vardır. Sıvıların sıcaklık–zaman grafikleri şekildeki gibidir; ısı alışverişi yalnız K ile L arasında olmaktadır. Buna göre K ve L sıvılarının öz ısıları oranı c<sub>K</sub> / c<sub>L</sub> kaçtır? (Levhanın ve kabın aldığı ısı önemsizdir.)",
      "A thermally insulated container is divided into two compartments by a thin metal sheet that conducts heat well. One compartment holds {mK} g of liquid K, the other {mL} g of liquid L. The temperature–time graphs of the liquids are shown; heat is exchanged only between K and L. What is the ratio c<sub>K</sub> / c<sub>L</sub> of the specific heats of K and L? (The heat taken by the sheet and the container is negligible.)",
      "Ein wärmeisoliertes Gefäß ist durch ein dünnes, gut wärmeleitendes Metallblech in zwei Kammern geteilt. In der einen Kammer befinden sich {mK} g der Flüssigkeit K, in der anderen {mL} g der Flüssigkeit L. Die Temperatur-Zeit-Diagramme der Flüssigkeiten sind abgebildet; Wärme wird nur zwischen K und L ausgetauscht. Wie groß ist das Verhältnis c<sub>K</sub> / c<sub>L</sub> der spezifischen Wärmekapazitäten von K und L? (Die von Blech und Gefäß aufgenommene Wärme ist vernachlässigbar.)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 220);
      const o = { x: 62, y: 30, w: 200, h: 150, xmax: v.te + 4, ymax: v.TK + 10 };
      const X = (t) => o.x + (t / o.xmax) * o.w, Y = (T) => o.y + o.h - (T / o.ymax) * o.h;
      s.add(
        f.graph({
          ...o, xticks: [v.te], yticks: [v.TL, v.Td, v.TK], fx: (x) => f.n(x), fy: (y) => f.n(y),
          xLabel: f.t({ tr: "t (dk)", en: "t (min)", de: "t (min)" }), yLabel: "T (°C)",
          pts: [[0, v.TK], [v.te, v.Td], [o.xmax, v.Td]],
        }),
        f.polyline([[X(0), Y(v.TL)], [X(v.te), Y(v.Td)]], "plot"),
        f.text(X(v.te * 0.45) + 8, Y(v.TK - 0.45 * (v.TK - v.Td)) - 10, "K", { cls: "b", a: "start" }),
        f.text(X(v.te * 0.45) + 8, Y(v.TL + 0.45 * (v.Td - v.TL)) + 14, "L", { cls: "b", a: "start" }),
      );
      return s;
    },
    scenarios: (() => {
      const lab = (f, x, y, s, a) => f.text(x, y, s, { size: 11, cls: "mut", halo: true, a });
      const kutu = (f, x, y, w, h) => f.polyline([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], "ln thick") + f.polyline([[x + 5, y + 4], [x + 5, y + h - 5], [x + w - 5, y + h - 5], [x + w - 5, y + 4]], "thin");
      // sağda ortak T–t eğrileri (K soğur, L ısınır, ikisi T_d'de buluşur); solda kurguya özel düzenek
      const fig = (sahne) => (v, f) => {
        const s = f.svg(380, 230), xmax = v.te + 4;
        s.add(sahne(v, f));
        s.add(f.isiEgri({
          x: 208, y: 40, w: 96, h: 150, xmax, ymin: 0, ymax: v.TK + 10, xticks: [v.te], yticks: [v.TL, v.Td, v.TK], fx: (x) => f.n(x), fy: (y) => f.n(y),
          xLabel: f.t({ tr: "t (dk)", en: "t (min)", de: "t (min)" }), yLabel: "T (°C)",
          curves: [{ pts: [[0, v.TK], [v.te, v.Td], [xmax, v.Td]], label: "K", at: [v.te * 0.35, v.TK - 0.35 * (v.TK - v.Td)], dx: 6, dy: -9 }, { pts: [[0, v.TL], [v.te, v.Td]], cls: "track", label: "L", at: [v.te * 0.35, v.TL + 0.35 * (v.Td - v.TL)], dx: 6, dy: 9 }],
        }));
        return s;
      };
      const m = (f, v, k) => k + ": " + f.n(k === "K" ? v.mK : v.mL) + " g";
      return [
        { // 1: metal levhayla bölünmüş kap
          figure: fig((v, f) => kutu(f, 10, 74, 160, 100) + f.rect(15, 100, 72, 70, "liq3") + f.rect(93, 100, 72, 70, "liq2") + f.rect(86, 80, 8, 90, "obj") + lab(f, 50, 60, m(f, v, "K")) + lab(f, 130, 60, m(f, v, "L"))),
        },
        { // 2: iki kollu ısı değiştirici (yatay borular)
          figure: fig((v, f) => kutu(f, 10, 80, 160, 90) + f.rect(15, 88, 150, 34, "liq3") + f.rect(15, 128, 150, 34, "liq2") + f.line(15, 125, 165, 125, "ln thick") +
            f.arrow(40, 105, 120, 105, "acc", 7) + f.arrow(140, 145, 60, 145, "acc", 7) + lab(f, 90, 66, m(f, v, "K")) + lab(f, 90, 184, m(f, v, "L"))),
          text: {
            tr: "Bir ısı değiştiricisinin yalıtılmış gövdesinde, ince bir bakır duvarla ayrılmış iki kanaldan birinde {mK} g K sıvısı, ötekinde {mL} g L sıvısı bulunuyor. Sıvıların sıcaklık–zaman grafikleri şekildeki gibidir; ısı alışverişi yalnız K ile L arasında olmaktadır. Buna göre c<sub>K</sub> / c<sub>L</sub> oranı kaçtır? (Duvarın ve gövdenin aldığı ısı önemsizdir.)",
            en: "Inside the insulated body of a heat exchanger, two channels are separated by a thin copper wall; one holds {mK} g of liquid K, the other {mL} g of liquid L. The temperature–time graphs of the liquids are shown; heat is exchanged only between K and L. What is the ratio c<sub>K</sub> / c<sub>L</sub>? (The heat taken by the wall and the body is negligible.)",
            de: "Im isolierten Gehäuse eines Wärmetauschers sind zwei Kanäle durch eine dünne Kupferwand getrennt; im einen befinden sich {mK} g Flüssigkeit K, im anderen {mL} g Flüssigkeit L. Die Temperatur-Zeit-Diagramme der Flüssigkeiten sind abgebildet; Wärme wird nur zwischen K und L ausgetauscht. Wie groß ist das Verhältnis c<sub>K</sub> / c<sub>L</sub>? (Die von Wand und Gehäuse aufgenommene Wärme ist vernachlässigbar.)",
          },
        },
        { // 3: kabın içinde ince cam tüp
          figure: fig((v, f) => kutu(f, 10, 80, 160, 100) + f.rect(15, 100, 150, 75, "liq2") + f.rect(72, 92, 36, 83, "liq3") + f.polyline([[72, 86], [72, 175], [108, 175], [108, 86]], "ln") +
            lab(f, 90, 66, m(f, v, "K")) + f.line(110, 74, 90, 96, "thin") + lab(f, 140, 194, m(f, v, "L"))),
          text: {
            tr: "Bir öğrenci, ısıca yalıtılmış bir kabın içine ince bir cam tüp yerleştiriyor. Tüpün içinde {mK} g K sıvısı, tüpün dışında {mL} g L sıvısı vardır; cam ısıyı yeterince iyi iletir. Sıvıların sıcaklık–zaman grafikleri şekildeki gibidir; ısı alışverişi yalnız K ile L arasında olmaktadır. Buna göre c<sub>K</sub> / c<sub>L</sub> oranı kaçtır? (Tüpün ve kabın aldığı ısı önemsizdir.)",
            en: "A student places a thin glass tube inside a thermally insulated container. The tube holds {mK} g of liquid K and the space outside the tube holds {mL} g of liquid L; the glass conducts heat well enough. The temperature–time graphs of the liquids are shown; heat is exchanged only between K and L. What is the ratio c<sub>K</sub> / c<sub>L</sub>? (The heat taken by the tube and the container is negligible.)",
            de: "Ein Schüler stellt ein dünnes Glasrohr in ein wärmeisoliertes Gefäß. Im Rohr befinden sich {mK} g Flüssigkeit K, außerhalb des Rohrs {mL} g Flüssigkeit L; das Glas leitet die Wärme ausreichend gut. Die Temperatur-Zeit-Diagramme der Flüssigkeiten sind abgebildet; Wärme wird nur zwischen K und L ausgetauscht. Wie groß ist das Verhältnis c<sub>K</sub> / c<sub>L</sub>? (Die vom Rohr und vom Gefäß aufgenommene Wärme ist vernachlässigbar.)",
          },
        },
        { // 4: alt alta iki bölme, yatay metal plaka
          figure: fig((v, f) => kutu(f, 30, 66, 120, 120) + f.rect(35, 72, 110, 50, "liq3") + f.rect(35, 130, 110, 50, "liq2") + f.rect(35, 122, 110, 8, "obj") +
            lab(f, 90, 56, m(f, v, "K")) + lab(f, 90, 198, m(f, v, "L")) + lab(f, 156, 126, "Al", "start") + f.arrow(176, 82, 176, 112, "acc", 6)),
          text: {
            tr: "Yalıtılmış silindirik bir depo, ısıyı iyi ileten yatay bir alüminyum plakayla alt alta iki bölmeye ayrılmıştır. Üst bölmede {mK} g K sıvısı, alt bölmede {mL} g L sıvısı vardır. Sıvıların sıcaklık–zaman grafikleri şekildeki gibidir; ısı alışverişi yalnız K ile L arasında olmaktadır. Buna göre c<sub>K</sub> / c<sub>L</sub> oranı kaçtır? (Plakanın ve deponun aldığı ısı önemsizdir.)",
            en: "An insulated cylindrical tank is divided into an upper and a lower compartment by a horizontal aluminium plate that conducts heat well. The upper compartment holds {mK} g of liquid K, the lower one {mL} g of liquid L. The temperature–time graphs of the liquids are shown; heat is exchanged only between K and L. What is the ratio c<sub>K</sub> / c<sub>L</sub>? (The heat taken by the plate and the tank is negligible.)",
            de: "Ein isolierter zylindrischer Tank ist durch eine gut wärmeleitende waagerechte Aluminiumplatte in eine obere und eine untere Kammer geteilt. Oben befinden sich {mK} g Flüssigkeit K, unten {mL} g Flüssigkeit L. Die Temperatur-Zeit-Diagramme der Flüssigkeiten sind abgebildet; Wärme wird nur zwischen K und L ausgetauscht. Wie groß ist das Verhältnis c<sub>K</sub> / c<sub>L</sub>? (Die von Platte und Tank aufgenommene Wärme ist vernachlässigbar.)",
          },
        },
        { // 5: K su; L'nin öz ısısı sorulur (model değişir): iki beher bakır plakayla temas
          vars: { mK: { values: [100, 200, 300, 400, 500] }, mL: { values: [100, 200, 300, 400, 500] }, TL: { values: [10, 20, 30] }, b: { values: [10, 20, 30, 40] }, a: { values: [10, 20, 30, 40, 50] }, Td: "TL + b", TK: "Td + a", te: { values: [4, 5, 6, 8] }, R: "mL * b / (mK * a)", Ri: "mK * a / (mL * b)", d1: "b / a", d2: "mL * b / (mK * a)", d3: "mL * a / (mK * b)", d4: "mK / mL" },
          where: ["TK <= 95", "mK != mL", "a != b", "abs(Ri * 100 - round(Ri * 100)) < 0.000001", "Ri >= 0.2", "Ri <= 5", "round(100 * Ri) != round(100 * d1)", "round(100 * Ri) != round(100 * d2)", "round(100 * Ri) != round(100 * d3)", "round(100 * Ri) != round(100 * d4)", "round(100 * d1) != round(100 * d2)", "round(100 * d1) != round(100 * d3)", "round(100 * d1) != round(100 * d4)", "round(100 * d2) != round(100 * d3)", "round(100 * d2) != round(100 * d4)", "round(100 * d3) != round(100 * d4)"],
          answer: "Ri", decimals: 2, unit: "cal/g·°C", distractors: ["d1", "d2", "d3", "d4"],
          figure: fig((v, f) => {
            const bw = 52;
            return f.rect(18, 90, bw, 70, "liq3") + f.rect(18 + bw + 4, 90, bw, 70, "liq2") + f.polyline([[18, 84], [18, 160], [18 + bw, 160], [18 + bw, 84]], "ln") + f.polyline([[22 + bw, 84], [22 + bw, 160], [22 + 2 * bw, 160], [22 + 2 * bw, 84]], "ln") +
              f.rect(18 + bw - 1, 96, 6, 56, "acc") + lab(f, 18 + bw / 2, 72, m(f, v, "K") + " (su)") + lab(f, 22 + bw * 1.5, 56, m(f, v, "L")) + f.line(22 + bw * 1.5, 62, 22 + bw * 1.5, 84, "thin") + f.line(8, 78, 8, 170, "dash") + f.line(8, 170, 140, 170, "dash") + f.line(140, 170, 140, 78, "dash") + f.line(8, 78, 140, 78, "dash");
          }),
          text: {
            tr: "Isıca yalıtılmış bir kutunun içinde, ince bir bakır plakayla birbirine değen iki beherden birinde {mK} g su (K), ötekinde {mL} g bilinmeyen bir sıvı (L) vardır. Sıvıların sıcaklık–zaman grafikleri şekildeki gibidir; ısı alışverişi yalnız K ile L arasında olmaktadır. L sıvısının öz ısısı kaç cal/g·°C'dır? (c<sub>su</sub> = 1 cal/g·°C; plakanın ve beherlerin aldığı ısı önemsizdir.)",
            en: "Inside a thermally insulated box, two beakers touch through a thin copper plate; one holds {mK} g of water (K), the other {mL} g of an unknown liquid (L). The temperature–time graphs of the liquids are shown; heat is exchanged only between K and L. What is the specific heat of liquid L in cal/g·°C? (c<sub>water</sub> = 1 cal/g·°C; the heat taken by the plate and the beakers is negligible.)",
            de: "In einer wärmeisolierten Box berühren sich zwei Bechergläser über eine dünne Kupferplatte; im einen befinden sich {mK} g Wasser (K), im anderen {mL} g einer unbekannten Flüssigkeit (L). Die Temperatur-Zeit-Diagramme der Flüssigkeiten sind abgebildet; Wärme wird nur zwischen K und L ausgetauscht. Wie groß ist die spezifische Wärmekapazität der Flüssigkeit L in cal/g·°C? (c<sub>Wasser</sub> = 1 cal/g·°C; die von Platte und Bechergläsern aufgenommene Wärme ist vernachlässigbar.)",
          },
          steps: {
            tr: ["Grafikten: K (su) {TK} °C'den, L {TL} °C'den başlıyor; ikisi {Td} °C'de dengeye geliyor. ΔT<sub>K</sub> = {a} °C, ΔT<sub>L</sub> = {b} °C.", "K'nin verdiği ısı L'nin aldığına eşittir: m<sub>K</sub>·c<sub>su</sub>·ΔT<sub>K</sub> = m<sub>L</sub>·c<sub>L</sub>·ΔT<sub>L</sub>.", "c<sub>L</sub> = (m<sub>K</sub> · 1 · ΔT<sub>K</sub>) / (m<sub>L</sub> · ΔT<sub>L</sub>) = ({mK} · {a}) / ({mL} · {b}) = {=mK*a} / {=mL*b} = {Ri:2} cal/g·°C."],
            en: ["From the graph: K (water) starts at {TK} °C and L at {TL} °C; both reach equilibrium at {Td} °C. ΔT<sub>K</sub> = {a} °C, ΔT<sub>L</sub> = {b} °C.", "Heat given by K equals heat taken by L: m<sub>K</sub>·c<sub>water</sub>·ΔT<sub>K</sub> = m<sub>L</sub>·c<sub>L</sub>·ΔT<sub>L</sub>.", "c<sub>L</sub> = (m<sub>K</sub> · 1 · ΔT<sub>K</sub>) / (m<sub>L</sub> · ΔT<sub>L</sub>) = ({mK} · {a}) / ({mL} · {b}) = {=mK*a} / {=mL*b} = {Ri:2} cal/g·°C."],
            de: ["Laut Diagramm: K (Wasser) startet bei {TK} °C, L bei {TL} °C; beide erreichen bei {Td} °C das Gleichgewicht. ΔT<sub>K</sub> = {a} °C, ΔT<sub>L</sub> = {b} °C.", "Die von K abgegebene Wärme ist gleich der von L aufgenommenen: m<sub>K</sub>·c<sub>Wasser</sub>·ΔT<sub>K</sub> = m<sub>L</sub>·c<sub>L</sub>·ΔT<sub>L</sub>.", "c<sub>L</sub> = (m<sub>K</sub> · 1 · ΔT<sub>K</sub>) / (m<sub>L</sub> · ΔT<sub>L</sub>) = ({mK} · {a}) / ({mL} · {b}) = {=mK*a} / {=mL*b} = {Ri:2} cal/g·°C."],
          },
        },
      ];
    })(),
  });

  // ---------- 3) Aynı sıvının iki örneği temasta: ısı akışı, denge sıcaklığı, sıcaklık değişimi (yargı) ----------
  // Isı yüksek sıcaklıktan düşüğe akar (kütleden bağımsız). T_d = (m_K·T_K + m_L·T_L) / (m_K + m_L).
  // Verilen ısı = alınan ısı → ΔT ∝ 1/m: kütlesi küçük olanın sıcaklığı daha çok değişir.
  add({
    id: "fiz9-isi-temas-akis-denge-yargi", level: 2,
    vars: {
      mK: { values: [100, 200, 300, 400, 500, 600] },
      mL: { values: [100, 200, 300, 400, 500, 600] },
      TK: { values: [10, 20, 30, 40, 50, 60, 70, 80] },
      TL: { values: [10, 20, 30, 40, 50, 60, 70, 80] },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      Te: "(mK * TK + mL * TL) / (mK + mL)",
      Tm: "(TK + TL) / 2",
    },
    where: ["TK != TL", "mK != mL", "Te == round(Te)", "abs(Te - Tm) >= 5"],
    statements: [
      { text: T("Isı {if:s1|K'den L'ye|L'den K'ye} doğru akar.", "Heat flows from {if:s1|K to L|L to K}.", "Wärme fließt von {if:s1|K nach L|L nach K}."),
        truth: "if(s1, TK > TL, TL > TK)" },
      { text: T("Isıl denge sıcaklığı {if:s2|{Te}|{Tm}} °C olur.", "The equilibrium temperature is {if:s2|{Te}|{Tm}} °C.", "Die Gleichgewichtstemperatur beträgt {if:s2|{Te}|{Tm}} °C."),
        truth: "s2" },
      { text: T("Sıcaklığı daha çok değişen, kütlesi {if:s3|küçük|büyük} olan sıvıdır.", "The liquid whose temperature changes more is the one with the {if:s3|smaller|larger} mass.", "Die Temperatur ändert sich stärker bei der Flüssigkeit mit der {if:s3|kleineren|größeren} Masse."),
        truth: "s3" },
    ],
    // yanılgı 1: kütlesi büyük olan "baskındır" — ısı m·T'si büyük olandan akar ve büyük kütlenin sıcaklığı daha çok değişir;
    // yanılgı 2: kütle önemsenmez — denge sıcaklığı basit ortalamadır ve kütlesi büyük olanın sıcaklığı da en az onun kadar değişir
    lures: [["if(s1, mK * TK > mL * TL, mL * TL > mK * TK)", "s2", "1 - s3"], ["if(s1, TK > TL, TL > TK)", "1 - s2", "1 - s3"]],
    text: T(
      "Isıca yalıtılmış bir kap, ısıyı iyi ileten ince bir levhayla iki bölmeye ayrılmıştır. Bölmelere aynı sıvıdan K ve L örnekleri konuyor: K'nin kütlesi {mK} g ve sıcaklığı {TK} °C, L'nin kütlesi {mL} g ve sıcaklığı {TL} °C'dir. Isı alışverişi yalnız K ile L arasında olduğuna göre,",
      "A thermally insulated container is divided into two compartments by a thin sheet that conducts heat well. Samples K and L of the same liquid are put into the compartments: K has mass {mK} g and temperature {TK} °C, L has mass {mL} g and temperature {TL} °C. Heat is exchanged only between K and L.",
      "Ein wärmeisoliertes Gefäß ist durch ein dünnes, gut wärmeleitendes Blech in zwei Kammern geteilt. In die Kammern kommen die Proben K und L derselben Flüssigkeit: K hat die Masse {mK} g und die Temperatur {TK} °C, L die Masse {mL} g und die Temperatur {TL} °C. Wärme wird nur zwischen K und L ausgetauscht.",
    ),
    scenarios: [
      {}, // 1: levhayla bölünmüş kap
      { // 2: iki hazneli termos
        text: T(
          "Isıca yalıtılmış iki hazneli bir termos, ısıyı iyi ileten ince bir bakır levhayla ayrılmıştır. Hazneler aynı sıvıdan K ve L örnekleriyle dolduruluyor: K'nin kütlesi {mK} g ve sıcaklığı {TK} °C, L'nin kütlesi {mL} g ve sıcaklığı {TL} °C'dir. Isı alışverişi yalnız K ile L arasında olduğuna göre,",
          "A thermally insulated two-chamber thermos is divided by a thin copper sheet that conducts heat well. The chambers are filled with samples K and L of the same liquid: K has mass {mK} g and temperature {TK} °C, L has mass {mL} g and temperature {TL} °C. Heat is exchanged only between K and L.",
          "Eine wärmeisolierte Zwei-Kammer-Thermoskanne ist durch ein dünnes, gut wärmeleitendes Kupferblech getrennt. Die Kammern werden mit den Proben K und L derselben Flüssigkeit gefüllt: K hat die Masse {mK} g und die Temperatur {TK} °C, L die Masse {mL} g und die Temperatur {TL} °C. Wärme wird nur zwischen K und L ausgetauscht."),
      },
      { // 3: iç içe kaplar
        text: T(
          "Bir öğrenci, ısıca yalıtılmış bir kabın içine ince metal bir silindir yerleştiriyor. Silindirin içine aynı sıvıdan K örneği, dışına L örneği konuyor: K'nin kütlesi {mK} g ve sıcaklığı {TK} °C, L'nin kütlesi {mL} g ve sıcaklığı {TL} °C'dir. Isı alışverişi yalnız K ile L arasında olduğuna göre,",
          "A student places a thin metal cylinder inside a thermally insulated container. Sample K of the same liquid goes inside the cylinder and sample L outside it: K has mass {mK} g and temperature {TK} °C, L has mass {mL} g and temperature {TL} °C. Heat is exchanged only between K and L.",
          "Ein Schüler stellt einen dünnen Metallzylinder in ein wärmeisoliertes Gefäß. Die Probe K derselben Flüssigkeit kommt in den Zylinder, die Probe L außerhalb: K hat die Masse {mK} g und die Temperatur {TK} °C, L die Masse {mL} g und die Temperatur {TL} °C. Wärme wird nur zwischen K und L ausgetauscht."),
      },
      { // 4: ısı değiştirici
        text: T(
          "Isıca yalıtılmış küçük bir ısı değiştiricinin iki kolu, ısıyı iyi ileten ince bir duvarla ayrılmıştır. Kollara aynı sıvıdan K ve L örnekleri konuyor ve akış durduruluyor: K'nin kütlesi {mK} g ve sıcaklığı {TK} °C, L'nin kütlesi {mL} g ve sıcaklığı {TL} °C'dir. Isı alışverişi yalnız K ile L arasında olduğuna göre,",
          "The two sections of a small thermally insulated heat exchanger are separated by a thin wall that conducts heat well. Samples K and L of the same liquid are put into the sections and the flow is stopped: K has mass {mK} g and temperature {TK} °C, L has mass {mL} g and temperature {TL} °C. Heat is exchanged only between K and L.",
          "Die beiden Abschnitte eines kleinen wärmeisolierten Wärmetauschers sind durch eine dünne, gut wärmeleitende Wand getrennt. In die Abschnitte kommen die Proben K und L derselben Flüssigkeit, und die Strömung wird gestoppt: K hat die Masse {mK} g und die Temperatur {TK} °C, L die Masse {mL} g und die Temperatur {TL} °C. Wärme wird nur zwischen K und L ausgetauscht."),
      },
      { // 5: akvaryum iki bölme
        text: T(
          "Bir akvaryum, ısıyı iyi ileten ince bir cam bölmeyle iki kısma ayrılmış ve çevreyle ısı alışverişi önemsizdir. Kısımlara aynı sudan K ve L örnekleri konuyor: K'nin kütlesi {mK} g ve sıcaklığı {TK} °C, L'nin kütlesi {mL} g ve sıcaklığı {TL} °C'dir. Isı alışverişi yalnız K ile L arasında olduğuna göre,",
          "An aquarium is divided into two parts by a thin glass partition that conducts heat well, and heat exchange with the surroundings is negligible. Samples K and L of the same water are put into the parts: K has mass {mK} g and temperature {TK} °C, L has mass {mL} g and temperature {TL} °C. Heat is exchanged only between K and L.",
          "Ein Aquarium ist durch eine dünne, gut wärmeleitende Glasscheibe in zwei Teile geteilt, und der Wärmeaustausch mit der Umgebung ist vernachlässigbar. In die Teile kommen die Proben K und L desselben Wassers: K hat die Masse {mK} g und die Temperatur {TK} °C, L die Masse {mL} g und die Temperatur {TL} °C. Wärme wird nur zwischen K und L ausgetauscht."),
      },
    ],
  });

  // ---------- 4) Kaynar sudan alınan metaller: denge sıcaklıklarının sıralanması ----------
  // Özdeş bardaklarda m_s g su (T_s). Metal 100 °C: T_d = (C·100 + m_s·T_s) / (C + m_s), C = m·c.
  // T_d, ısı sığası C = m·c ile artar. Yanılgılar: yalnız öz ısıya ya da yalnız kütleye bakmak.
  const CS = [0.03, 0.09, 0.11, 0.22];
  add({
    id: "fiz9-isi-metal-bardak-denge-siralama", level: 2,
    vars: {
      mK: { values: [50, 100, 150, 200, 300, 400] }, mL: { values: [50, 100, 150, 200, 300, 400] }, mM: { values: [50, 100, 150, 200, 300, 400] },
      cK: { values: CS }, cL: { values: CS }, cM: { values: CS },
      ms: { values: [100, 150, 200] }, Ts: { values: [10, 15, 20] },
      CK: "mK * cK", CL: "mL * cL", CM: "mM * cM",
    },
    where: ["cK != cL", "cK != cM", "cL != cM", "mK != mL || mL != mM"],
    items: { K: "(CK * 100 + ms * Ts) / (CK + ms)", L: "(CL * 100 + ms * Ts) / (CL + ms)", M: "(CM * 100 + ms * Ts) / (CM + ms)" },
    lures: [{ K: "cK", L: "cL", M: "cM" }, { K: "mK", L: "mL", M: "mM" }],
    symbol: "T",
    text: T(
      "Kütleleri ve öz ısıları m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C olan K, L ve M metal parçaları, kaynayan suda uzun süre bekletilerek 100 °C'ye getiriliyor. Sonra her biri, içinde {Ts} °C sıcaklıkta {ms} g su bulunan özdeş ve ısıca yalıtılmış üç bardaktan birine konuyor. Isıl denge sağlandığında bardaklardaki suyun sıcaklıkları T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir? (Bardakların aldığı ısı önemsizdir.)",
      "Metal pieces K, L and M with masses and specific heats m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C are kept in boiling water for a long time until they reach 100 °C. Each is then put into one of three identical, thermally insulated cups, each containing {ms} g of water at {Ts} °C. How are the water temperatures T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub> in the cups related at thermal equilibrium? (The heat taken by the cups is negligible.)",
      "Die Metallstücke K, L und M mit den Massen und spezifischen Wärmekapazitäten m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C werden lange in siedendem Wasser auf 100 °C gebracht. Danach kommt jedes in einen von drei gleichen, wärmeisolierten Bechern mit je {ms} g Wasser von {Ts} °C. Wie verhalten sich die Wassertemperaturen T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub> in den Bechern im thermischen Gleichgewicht? (Die von den Bechern aufgenommene Wärme ist vernachlässigbar.)",
    ),
    scenarios: [
      {}, // 1: metal parçaları ve bardaklar
      { // 2: sıcak taşlar / masaj
        text: T(
          "Kütleleri ve öz ısıları m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C olan K, L ve M madeni ağırlıkları, kaynayan suda uzun süre bekletilerek 100 °C'ye getiriliyor. Sonra her biri, içinde {Ts} °C sıcaklıkta {ms} g su bulunan özdeş ve ısıca yalıtılmış üç kaptan birine konuyor. Isıl denge sağlandığında kaplardaki suyun sıcaklıkları T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir? (Kapların aldığı ısı önemsizdir.)",
          "Metal weights K, L and M with masses and specific heats m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C are kept in boiling water for a long time until they reach 100 °C. Each is then put into one of three identical, thermally insulated containers, each holding {ms} g of water at {Ts} °C. How are the water temperatures T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub> in the containers related at thermal equilibrium? (The heat taken by the containers is negligible.)",
          "Die Metallgewichte K, L und M mit den Massen und spezifischen Wärmekapazitäten m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C werden lange in siedendem Wasser auf 100 °C gebracht. Danach kommt jedes in eines von drei gleichen, wärmeisolierten Gefäßen mit je {ms} g Wasser von {Ts} °C. Wie verhalten sich die Wassertemperaturen T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub> in den Gefäßen im thermischen Gleichgewicht? (Die von den Gefäßen aufgenommene Wärme ist vernachlässigbar.)"),
      },
      { // 3: ocak üstü metal çubuklar
        text: T(
          "Kütleleri ve öz ısıları m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C olan K, L ve M metal çubuklar, kaynayan suda uzun süre bekletilerek 100 °C'ye getiriliyor. Sonra her biri, içinde {Ts} °C sıcaklıkta {ms} g su bulunan özdeş ve ısıca yalıtılmış üç termos bardaktan birine daldırılıyor. Isıl denge sağlandığında bardaklardaki suyun sıcaklıkları T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir? (Bardakların aldığı ısı önemsizdir.)",
          "Metal rods K, L and M with masses and specific heats m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C are kept in boiling water for a long time until they reach 100 °C. Each is then dipped into one of three identical, thermally insulated thermos cups, each containing {ms} g of water at {Ts} °C. How are the water temperatures T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub> in the cups related at thermal equilibrium? (The heat taken by the cups is negligible.)",
          "Die Metallstäbe K, L und M mit den Massen und spezifischen Wärmekapazitäten m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C werden lange in siedendem Wasser auf 100 °C gebracht. Danach wird jeder in einen von drei gleichen, wärmeisolierten Thermosbechern mit je {ms} g Wasser von {Ts} °C getaucht. Wie verhalten sich die Wassertemperaturen T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub> in den Bechern im thermischen Gleichgewicht? (Die von den Bechern aufgenommene Wärme ist vernachlässigbar.)"),
      },
      { // 4: bilyalar
        text: T(
          "Kütleleri ve öz ısıları m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C olan K, L ve M bilya yığınları, kaynayan suda uzun süre bekletilerek 100 °C'ye getiriliyor. Sonra her biri, içinde {Ts} °C sıcaklıkta {ms} g su bulunan özdeş ve ısıca yalıtılmış üç behere boşaltılıyor. Isıl denge sağlandığında beherlerdeki suyun sıcaklıkları T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir? (Beherlerin aldığı ısı önemsizdir.)",
          "Piles of balls K, L and M with masses and specific heats m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C are kept in boiling water for a long time until they reach 100 °C. Each is then emptied into one of three identical, thermally insulated beakers, each containing {ms} g of water at {Ts} °C. How are the water temperatures T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub> in the beakers related at thermal equilibrium? (The heat taken by the beakers is negligible.)",
          "Die Kugelhaufen K, L und M mit den Massen und spezifischen Wärmekapazitäten m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C werden lange in siedendem Wasser auf 100 °C gebracht. Danach wird jeder in eines von drei gleichen, wärmeisolierten Bechergläsern mit je {ms} g Wasser von {Ts} °C geschüttet. Wie verhalten sich die Wassertemperaturen T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub> in den Bechergläsern im thermischen Gleichgewicht? (Die von den Bechergläsern aufgenommene Wärme ist vernachlässigbar.)"),
      },
      { // 5: sanat atölyesi / heykel parçaları
        text: T(
          "Bir heykel atölyesinde kütleleri ve öz ısıları m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C olan K, L ve M heykel parçaları, kaynayan suda uzun süre bekletilerek 100 °C'ye getiriliyor. Sonra her biri, içinde {Ts} °C sıcaklıkta {ms} g su bulunan özdeş ve ısıca yalıtılmış üç kovadan birine konuyor. Isıl denge sağlandığında kovalardaki suyun sıcaklıkları T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir? (Kovaların aldığı ısı önemsizdir.)",
          "In a sculpture studio, pieces K, L and M with masses and specific heats m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C are kept in boiling water for a long time until they reach 100 °C. Each is then put into one of three identical, thermally insulated buckets, each containing {ms} g of water at {Ts} °C. How are the water temperatures T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub> in the buckets related at thermal equilibrium? (The heat taken by the buckets is negligible.)",
          "In einem Bildhaueratelier werden die Stücke K, L und M mit den Massen und spezifischen Wärmekapazitäten m<sub>K</sub> = {mK} g, c<sub>K</sub> = {cK} cal/g·°C; m<sub>L</sub> = {mL} g, c<sub>L</sub> = {cL} cal/g·°C; m<sub>M</sub> = {mM} g, c<sub>M</sub> = {cM} cal/g·°C lange in siedendem Wasser auf 100 °C gebracht. Danach kommt jedes in einen von drei gleichen, wärmeisolierten Eimern mit je {ms} g Wasser von {Ts} °C. Wie verhalten sich die Wassertemperaturen T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub> in den Eimern im thermischen Gleichgewicht? (Die von den Eimern aufgenommene Wärme ist vernachlässigbar.)"),
      },
    ],
  });

  // ---------- 5) Yazılı: dondurucuda buz kalıbı (MEB yazılı biçimi, kısmi puanlı, FİZ.9.4.3) ----------
  QB.add({
    id: "yazili-isi-dondurucu-buz-kalibi",
    subject: "fizik", topic: "isi", grade: 9, level: 3,
    outcome: "FİZ.9.4.3",
    vars: {
      m: { values: [0.2, 0.25, 0.4, 0.5, 0.6, 0.8, 1] },
      T0: { values: [10, 15, 20, 25, 30] },
      Tb: { values: [5, 10, 15, 20] },
      P: { values: [40, 50, 60, 75, 80, 100, 120] },
      Q1: "m * 4.2 * T0",          // kJ
      Q2: "m * 336",               // kJ
      Q3: "m * 2.1 * Tb",          // kJ
      tdk: "(Q1 + Q2 + Q3) * 1000 / P / 60",
    },
    where: [isInt("Q1", 1), isInt("Q3", 1), "tdk >= 20", "tdk <= 240"],
    text: T(
      "Bir dondurucunun içine {T0} °C sıcaklıkta {m} kg su dolu bir buz kalıbı konuyor. Dondurucu sudan (ve oluşan buzdan) her saniye eşit miktarda, toplam {P} W güçle ısı çekiyor. Su önce 0 °C'ye soğuyor, sonra tamamen donuyor ve oluşan buz −{Tb} °C'ye kadar soğuyor. (c<sub>su</sub> = 4,2 kJ/kg·°C, c<sub>buz</sub> = 2,1 kJ/kg·°C, buzun erime (suyun donma) ısısı L<sub>e</sub> = 336 kJ/kg; kalıbın ısı alışverişi önemsizdir.) Buna göre aşağıdaki soruları cevaplayınız.",
      "An ice tray filled with {m} kg of water at {T0} °C is put into a freezer. The freezer removes heat from the water (and from the ice formed) at a steady rate of {P} W. The water first cools to 0 °C, then freezes completely, and the ice formed cools down to −{Tb} °C. (c<sub>water</sub> = 4.2 kJ/kg·°C, c<sub>ice</sub> = 2.1 kJ/kg·°C, latent heat of fusion of ice (freezing of water) L<sub>f</sub> = 336 kJ/kg; heat exchanged by the tray is negligible.) Answer the following questions.",
      "Eine mit {m} kg Wasser von {T0} °C gefüllte Eiswürfelschale wird in einen Gefrierschrank gestellt. Der Gefrierschrank entzieht dem Wasser (und dem entstehenden Eis) gleichmäßig Wärme mit der Leistung {P} W. Das Wasser kühlt zuerst auf 0 °C ab, gefriert dann vollständig, und das entstandene Eis kühlt sich auf −{Tb} °C ab. (c<sub>Wasser</sub> = 4,2 kJ/kg·°C, c<sub>Eis</sub> = 2,1 kJ/kg·°C, Schmelzwärme von Eis (Erstarrungswärme von Wasser) L<sub>s</sub> = 336 kJ/kg; der Wärmeaustausch der Schale ist vernachlässigbar.) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 2, unit: "kJ", answer: "Q1", decimals: 1,
        text: T("Su {T0} °C'den 0 °C'ye soğurken kaç kJ ısı verir?", "How much heat, in kJ, does the water give off while cooling from {T0} °C to 0 °C?", "Wie viel Wärme in kJ gibt das Wasser beim Abkühlen von {T0} °C auf 0 °C ab?"),
        solution: T("Q<sub>1</sub> = m·c<sub>su</sub>·ΔT = {m} · 4,2 · {T0} = {Q1:1} kJ", "Q<sub>1</sub> = m·c<sub>water</sub>·ΔT = {m} · 4.2 · {T0} = {Q1:1} kJ", "Q<sub>1</sub> = m·c<sub>Wasser</sub>·ΔT = {m} · 4,2 · {T0} = {Q1:1} kJ"),
      },
      {
        kind: "number", points: 2, unit: "kJ", answer: "Q2", decimals: 1,
        text: T("0 °C'deki suyun tamamı donarken kaç kJ ısı verir?", "How much heat, in kJ, is given off while all the water at 0 °C freezes?", "Wie viel Wärme in kJ wird abgegeben, während das gesamte Wasser bei 0 °C gefriert?"),
        partial: [{ points: 1, text: T("Hâl değişiminde ısının Q = m·L bağıntısıyla hesaplandığını yazar.", "Writes that the heat for a change of state is Q = m·L.", "Schreibt, dass die Wärme beim Phasenübergang Q = m·L ist.") }],
        solution: T("Q<sub>2</sub> = m·L<sub>e</sub> = {m} · 336 = {Q2:1} kJ (sıcaklık değişmez, ΔT kullanılmaz).", "Q<sub>2</sub> = m·L<sub>f</sub> = {m} · 336 = {Q2:1} kJ (the temperature does not change, no ΔT is used).", "Q<sub>2</sub> = m·L<sub>s</sub> = {m} · 336 = {Q2:1} kJ (die Temperatur ändert sich nicht, kein ΔT)."),
      },
      {
        kind: "number", points: 2, unit: "kJ", answer: "Q3", decimals: 1,
        text: T("Oluşan buz 0 °C'den −{Tb} °C'ye soğurken kaç kJ ısı verir?", "How much heat, in kJ, does the ice give off while cooling from 0 °C to −{Tb} °C?", "Wie viel Wärme in kJ gibt das Eis beim Abkühlen von 0 °C auf −{Tb} °C ab?"),
        solution: T("Q<sub>3</sub> = m·c<sub>buz</sub>·ΔT = {m} · 2,1 · {Tb} = {Q3:1} kJ (buzun öz ısısı suyunkinin yarısıdır).", "Q<sub>3</sub> = m·c<sub>ice</sub>·ΔT = {m} · 2.1 · {Tb} = {Q3:1} kJ (the specific heat of ice is half that of water).", "Q<sub>3</sub> = m·c<sub>Eis</sub>·ΔT = {m} · 2,1 · {Tb} = {Q3:1} kJ (die spezifische Wärmekapazität von Eis ist halb so groß wie die von Wasser)."),
      },
      {
        kind: "number", points: 3, unit: { tr: "dk", en: "min", de: "min" }, answer: "tdk", decimals: 1,
        text: T("Bu işlemlerin tamamı kaç dakika sürer?", "How many minutes does the whole process take?", "Wie viele Minuten dauert der gesamte Vorgang?"),
        partial: [{ points: 1, text: T("Toplam ısıyı Q = Q<sub>1</sub> + Q<sub>2</sub> + Q<sub>3</sub> olarak bulur.", "Finds the total heat Q = Q<sub>1</sub> + Q<sub>2</sub> + Q<sub>3</sub>.", "Bestimmt die Gesamtwärme Q = Q<sub>1</sub> + Q<sub>2</sub> + Q<sub>3</sub>.") }],
        solution: T(
          "Q = {Q1:1} + {Q2:1} + {Q3:1} = {=Q1+Q2+Q3:1} kJ = {=(Q1+Q2+Q3)*1000:0} J. t = Q / P = {=(Q1+Q2+Q3)*1000:0} / {P} = {=(Q1+Q2+Q3)*1000/P:0} s ≈ {tdk:1} dk",
          "Q = {Q1:1} + {Q2:1} + {Q3:1} = {=Q1+Q2+Q3:1} kJ = {=(Q1+Q2+Q3)*1000:0} J. t = Q / P = {=(Q1+Q2+Q3)*1000:0} / {P} = {=(Q1+Q2+Q3)*1000/P:0} s ≈ {tdk:1} min",
          "Q = {Q1:1} + {Q2:1} + {Q3:1} = {=Q1+Q2+Q3:1} kJ = {=(Q1+Q2+Q3)*1000:0} J. t = Q / P = {=(Q1+Q2+Q3)*1000:0} / {P} = {=(Q1+Q2+Q3)*1000/P:0} s ≈ {tdk:1} min",
        ),
      },
      {
        kind: "select", points: 1,
        text: T("Su donmaya başladıktan tamamen donana kadar geçen sürede kalıptaki maddenin sıcaklığı nasıl değişir?", "From the moment the water starts to freeze until it has frozen completely, how does the temperature of the substance in the tray change?", "Wie ändert sich die Temperatur des Stoffes in der Schale vom Beginn des Gefrierens bis zum vollständigen Gefrieren?"),
        change: { before: "0", after: "0" },
        solution: T("Saf madde hâl değiştirirken sıcaklığı sabit kalır: 0 °C'de değişmez.", "While a pure substance changes state, its temperature stays constant: it stays at 0 °C.", "Während ein reiner Stoff seinen Zustand ändert, bleibt die Temperatur konstant: Sie bleibt bei 0 °C."),
      },
      {
        kind: "text",
        text: T("Su donarken dışarıya ısı verdiği hâlde sıcaklığının neden değişmediğini, iç enerjisinin bu sırada nasıl değiştiğini açıklayarak yazınız.", "Explain why the temperature of the water does not change while it freezes even though it gives off heat, and how its internal energy changes meanwhile.", "Erkläre, warum sich die Temperatur des Wassers beim Gefrieren nicht ändert, obwohl es Wärme abgibt, und wie sich dabei seine innere Energie ändert."),
        model: T(
          "Donma sırasında verilen ısı, taneciklerin ortalama kinetik enerjisinin (sıcaklığın) azalmasından gelmez; tanecikler arasında bağlar oluşurken açığa çıkar: tanecikler düzenli katı yapıya geçerken potansiyel enerjileri azalır. Bu yüzden sıcaklık 0 °C'de sabit kalır. Su ısı verdiği için iç enerjisi azalır; azalan kısım taneciklerin potansiyel enerjisidir ({Q2:1} kJ).",
          "During freezing the heat given off does not lower the average kinetic energy of the particles (the temperature); it is released as bonds form between the particles: as the particles settle into the ordered solid structure their potential energy decreases. So the temperature stays at 0 °C. Since the water gives off heat, its internal energy decreases; the decrease is in the potential energy of the particles ({Q2:1} kJ).",
          "Beim Gefrieren verringert die abgegebene Wärme nicht die mittlere kinetische Energie der Teilchen (die Temperatur); sie wird frei, während sich Bindungen zwischen den Teilchen bilden: Beim Übergang in die geordnete feste Struktur nimmt ihre potentielle Energie ab. Deshalb bleibt die Temperatur bei 0 °C. Da das Wasser Wärme abgibt, nimmt seine innere Energie ab; abnehmend ist die potentielle Energie der Teilchen ({Q2:1} kJ).",
        ),
        rubric: [
          { points: 2, text: T("Sıcaklığın taneciklerin ortalama kinetik enerjisiyle ilgili olduğunu ve donmada bunun değişmediğini belirtir.", "States that temperature relates to the average kinetic energy of the particles and that this does not change during freezing.", "Gibt an, dass die Temperatur mit der mittleren kinetischen Energie der Teilchen zusammenhängt und diese sich beim Gefrieren nicht ändert.") },
          { points: 2, text: T("Verilen ısının tanecikler arası bağların oluşmasıyla (potansiyel enerjinin azalmasıyla) ilgili olduğunu ve iç enerjinin azaldığını açıklar.", "Explains that the heat given off is linked to bonds forming between the particles (decrease in potential energy) and that the internal energy decreases.", "Erklärt, dass die abgegebene Wärme mit der Bildung von Bindungen (Abnahme der potentiellen Energie) zusammenhängt und die innere Energie abnimmt.") },
        ],
      },
    ],
    scenarios: [
      {}, // 1: buz kalıbı
      { // 2: dondurma karışımı
        text: T(
          "Bir dondurucunun içine {T0} °C sıcaklıkta {m} kg su dolu bir kovalı kalıp konuyor (su, tatlı olarak katılan maddeler ihmal edilerek saf su sayılacak). Dondurucu sudan (ve oluşan buzdan) her saniye eşit miktarda, toplam {P} W güçle ısı çekiyor. Su önce 0 °C'ye soğuyor, sonra tamamen donuyor ve oluşan buz −{Tb} °C'ye kadar soğuyor. (c<sub>su</sub> = 4,2 kJ/kg·°C, c<sub>buz</sub> = 2,1 kJ/kg·°C, buzun erime (suyun donma) ısısı L<sub>e</sub> = 336 kJ/kg; kalıbın ısı alışverişi önemsizdir.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A mould holding {m} kg of water at {T0} °C is put into a freezer (treat the water as pure water, ignoring any added sweeteners). The freezer removes heat from the water (and the ice formed) at a constant rate, with a total power of {P} W. The water first cools to 0 °C, then freezes completely, and the ice formed cools down to −{Tb} °C. (c<sub>water</sub> = 4.2 kJ/kg·°C, c<sub>ice</sub> = 2.1 kJ/kg·°C, latent heat of fusion of ice (freezing of water) L<sub>f</sub> = 336 kJ/kg; heat exchange of the mould is negligible.) Answer the following questions.",
          "Eine Form mit {m} kg Wasser von {T0} °C wird in einen Gefrierschrank gestellt (das Wasser gilt als reines Wasser, Zusätze werden ignoriert). Der Gefrierschrank entzieht dem Wasser (und dem entstehenden Eis) mit einer Gesamtleistung von {P} W gleichmäßig Wärme. Das Wasser kühlt zuerst auf 0 °C ab, gefriert dann vollständig, und das entstandene Eis kühlt auf −{Tb} °C ab. (c<sub>Wasser</sub> = 4,2 kJ/kg·°C, c<sub>Eis</sub> = 2,1 kJ/kg·°C, Schmelzwärme von Eis (Gefrierwärme von Wasser) L<sub>s</sub> = 336 kJ/kg; der Wärmeaustausch der Form ist vernachlässigbar.) Beantworte die folgenden Fragen."),
      },
      { // 3: kutup / buz heykeli
        text: T(
          "Bir buz heykeli atölyesinde {T0} °C sıcaklıkta {m} kg su dolu bir kalıp soğutma odasına konuyor. Oda, sudan (ve oluşan buzdan) her saniye eşit miktarda, toplam {P} W güçle ısı çekiyor. Su önce 0 °C'ye soğuyor, sonra tamamen donuyor ve oluşan buz −{Tb} °C'ye kadar soğuyor. (c<sub>su</sub> = 4,2 kJ/kg·°C, c<sub>buz</sub> = 2,1 kJ/kg·°C, buzun erime (suyun donma) ısısı L<sub>e</sub> = 336 kJ/kg; kalıbın ısı alışverişi önemsizdir.) Buna göre aşağıdaki soruları cevaplayınız.",
          "In an ice-sculpture workshop, a mould holding {m} kg of water at {T0} °C is put into a cooling room. The room removes heat from the water (and the ice formed) at a constant rate, with a total power of {P} W. The water first cools to 0 °C, then freezes completely, and the ice formed cools down to −{Tb} °C. (c<sub>water</sub> = 4.2 kJ/kg·°C, c<sub>ice</sub> = 2.1 kJ/kg·°C, latent heat of fusion of ice (freezing of water) L<sub>f</sub> = 336 kJ/kg; heat exchange of the mould is negligible.) Answer the following questions.",
          "In einer Eisskulpturen-Werkstatt wird eine Form mit {m} kg Wasser von {T0} °C in einen Kühlraum gestellt. Der Raum entzieht dem Wasser (und dem entstehenden Eis) mit einer Gesamtleistung von {P} W gleichmäßig Wärme. Das Wasser kühlt zuerst auf 0 °C ab, gefriert dann vollständig, und das entstandene Eis kühlt auf −{Tb} °C ab. (c<sub>Wasser</sub> = 4,2 kJ/kg·°C, c<sub>Eis</sub> = 2,1 kJ/kg·°C, Schmelzwärme von Eis (Gefrierwärme von Wasser) L<sub>s</sub> = 336 kJ/kg; der Wärmeaustausch der Form ist vernachlässigbar.) Beantworte die folgenden Fragen."),
      },
      { // 4: balık hali/ soğuk hava deposu
        text: T(
          "Bir balıkçı hâlinde {T0} °C sıcaklıkta {m} kg su dolu bir tank, buz üretmek için soğutucu üniteye bağlanıyor. Ünite sudan (ve oluşan buzdan) her saniye eşit miktarda, toplam {P} W güçle ısı çekiyor. Su önce 0 °C'ye soğuyor, sonra tamamen donuyor ve oluşan buz −{Tb} °C'ye kadar soğuyor. (c<sub>su</sub> = 4,2 kJ/kg·°C, c<sub>buz</sub> = 2,1 kJ/kg·°C, buzun erime (suyun donma) ısısı L<sub>e</sub> = 336 kJ/kg; tankın ısı alışverişi önemsizdir.) Buna göre aşağıdaki soruları cevaplayınız.",
          "At a fish market, a tank holding {m} kg of water at {T0} °C is connected to a cooling unit to make ice. The unit removes heat from the water (and the ice formed) at a constant rate, with a total power of {P} W. The water first cools to 0 °C, then freezes completely, and the ice formed cools down to −{Tb} °C. (c<sub>water</sub> = 4.2 kJ/kg·°C, c<sub>ice</sub> = 2.1 kJ/kg·°C, latent heat of fusion of ice (freezing of water) L<sub>f</sub> = 336 kJ/kg; heat exchange of the tank is negligible.) Answer the following questions.",
          "In einer Fischhalle wird ein Tank mit {m} kg Wasser von {T0} °C zur Eisherstellung an eine Kühleinheit angeschlossen. Die Einheit entzieht dem Wasser (und dem entstehenden Eis) mit einer Gesamtleistung von {P} W gleichmäßig Wärme. Das Wasser kühlt zuerst auf 0 °C ab, gefriert dann vollständig, und das entstandene Eis kühlt auf −{Tb} °C ab. (c<sub>Wasser</sub> = 4,2 kJ/kg·°C, c<sub>Eis</sub> = 2,1 kJ/kg·°C, Schmelzwärme von Eis (Gefrierwärme von Wasser) L<sub>s</sub> = 336 kJ/kg; der Wärmeaustausch des Tanks ist vernachlässigbar.) Beantworte die folgenden Fragen."),
      },
      { // 5: kayak pisti
        text: T(
          "Bir kayak merkezinde kar yapımı için {T0} °C sıcaklıkta {m} kg su, küçük bir soğutma haznesinde dondurulmaya bırakılıyor. Hazne sudan (ve oluşan buzdan) her saniye eşit miktarda, toplam {P} W güçle ısı çekiyor. Su önce 0 °C'ye soğuyor, sonra tamamen donuyor ve oluşan buz −{Tb} °C'ye kadar soğuyor. (c<sub>su</sub> = 4,2 kJ/kg·°C, c<sub>buz</sub> = 2,1 kJ/kg·°C, buzun erime (suyun donma) ısısı L<sub>e</sub> = 336 kJ/kg; haznenin ısı alışverişi önemsizdir.) Buna göre aşağıdaki soruları cevaplayınız.",
          "At a ski resort, {m} kg of water at {T0} °C is left to freeze in a small cooling chamber to make snow. The chamber removes heat from the water (and the ice formed) at a constant rate, with a total power of {P} W. The water first cools to 0 °C, then freezes completely, and the ice formed cools down to −{Tb} °C. (c<sub>water</sub> = 4.2 kJ/kg·°C, c<sub>ice</sub> = 2.1 kJ/kg·°C, latent heat of fusion of ice (freezing of water) L<sub>f</sub> = 336 kJ/kg; heat exchange of the chamber is negligible.) Answer the following questions.",
          "In einem Skigebiet werden {m} kg Wasser von {T0} °C zur Schneeherstellung in einer kleinen Kühlkammer gefroren. Die Kammer entzieht dem Wasser (und dem entstehenden Eis) mit einer Gesamtleistung von {P} W gleichmäßig Wärme. Das Wasser kühlt zuerst auf 0 °C ab, gefriert dann vollständig, und das entstandene Eis kühlt auf −{Tb} °C ab. (c<sub>Wasser</sub> = 4,2 kJ/kg·°C, c<sub>Eis</sub> = 2,1 kJ/kg·°C, Schmelzwärme von Eis (Gefrierwärme von Wasser) L<sub>s</sub> = 336 kJ/kg; der Wärmeaustausch der Kammer ist vernachlässigbar.) Beantworte die folgenden Fragen."),
      },
    ],
  });

  QB.solve({
    "fiz9-isi-buhar-yogusma-denge": {
      tr: [
        "Buhar iki adımda ısı verir: önce 100 °C'de yoğuşur (Q = m·L<sub>b</sub>), sonra oluşan su 100 °C'den denge sıcaklığına (T) soğur. Soğuk su ise {T0} °C'den T'ye ısınır.",
        "Verilen ısı = alınan ısı: {mb} · 540 + {mb} · 1 · (100 − T) = {M} · 1 · (T − {T0}).",
        "{=mb*540} + {=mb*100} − {mb}·T = {M}·T − {=M*T0} → ({M} + {mb})·T = {=mb*640} + {=M*T0} = {=mb*640+M*T0}.",
        "T = {=mb*640+M*T0} / {=M+mb} = {Td} °C. Sağlama: {M} · ({Td} − {T0}) = {=M*(Td-T0)} cal; {mb} · (540 + 100 − {Td}) = {=mb*(640-Td)} cal ✓. (Sık hatalar: yoğuşma ısısını unutmak; yoğuşan suyun soğumasını ya da kütlesini hesaba katmamak.)",
      ],
      en: [
        "The steam gives off heat in two steps: first it condenses at 100 °C (Q = m·L<sub>v</sub>), then the water formed cools from 100 °C to the equilibrium temperature (T). The cold water warms from {T0} °C to T.",
        "Heat given = heat taken: {mb} · 540 + {mb} · 1 · (100 − T) = {M} · 1 · (T − {T0}).",
        "{=mb*540} + {=mb*100} − {mb}·T = {M}·T − {=M*T0} → ({M} + {mb})·T = {=mb*640} + {=M*T0} = {=mb*640+M*T0}.",
        "T = {=mb*640+M*T0} / {=M+mb} = {Td} °C. Check: {M} · ({Td} − {T0}) = {=M*(Td-T0)} cal; {mb} · (540 + 100 − {Td}) = {=mb*(640-Td)} cal ✓. (Common mistakes: forgetting the latent heat; ignoring the cooling or the mass of the condensed water.)",
      ],
      de: [
        "Der Dampf gibt in zwei Schritten Wärme ab: Zuerst kondensiert er bei 100 °C (Q = m·L<sub>v</sub>), dann kühlt das entstandene Wasser von 100 °C auf die Gleichgewichtstemperatur (T) ab. Das kalte Wasser erwärmt sich von {T0} °C auf T.",
        "Abgegebene Wärme = aufgenommene Wärme: {mb} · 540 + {mb} · 1 · (100 − T) = {M} · 1 · (T − {T0}).",
        "{=mb*540} + {=mb*100} − {mb}·T = {M}·T − {=M*T0} → ({M} + {mb})·T = {=mb*640} + {=M*T0} = {=mb*640+M*T0}.",
        "T = {=mb*640+M*T0} / {=M+mb} = {Td} °C. Probe: {M} · ({Td} − {T0}) = {=M*(Td-T0)} cal; {mb} · (540 + 100 − {Td}) = {=mb*(640-Td)} cal ✓. (Häufige Fehler: die Kondensationswärme vergessen; Abkühlung oder Masse des Kondenswassers nicht berücksichtigen.)",
      ],
    },
    "fiz9-isi-denge-grafik-ozisi-orani": {
      tr: [
        "Grafikten: K {TK} °C'den, L {TL} °C'den başlıyor; {te}. dakikada ikisi de {Td} °C'de dengeye geliyor. ΔT<sub>K</sub> = {TK} − {Td} = {a} °C, ΔT<sub>L</sub> = {Td} − {TL} = {b} °C.",
        "Isı yalnız K ile L arasında alınıp verildiğinden K'nin verdiği ısı L'nin aldığı ısıya eşittir: m<sub>K</sub>·c<sub>K</sub>·ΔT<sub>K</sub> = m<sub>L</sub>·c<sub>L</sub>·ΔT<sub>L</sub>.",
        "c<sub>K</sub> / c<sub>L</sub> = (m<sub>L</sub>·ΔT<sub>L</sub>) / (m<sub>K</sub>·ΔT<sub>K</sub>) = ({mL} · {b}) / ({mK} · {a}) = {=mL*b} / {=mK*a} = {R:2}.",
        "(Sık hatalar: kütleleri unutup yalnız ısı sığalarını oranlamak; oranı ters kurmak; sıcaklık değişimlerini karıştırmak.)",
      ],
      en: [
        "From the graph: K starts at {TK} °C and L at {TL} °C; at minute {te} both reach equilibrium at {Td} °C. ΔT<sub>K</sub> = {TK} − {Td} = {a} °C, ΔT<sub>L</sub> = {Td} − {TL} = {b} °C.",
        "Heat is exchanged only between K and L, so the heat given by K equals the heat taken by L: m<sub>K</sub>·c<sub>K</sub>·ΔT<sub>K</sub> = m<sub>L</sub>·c<sub>L</sub>·ΔT<sub>L</sub>.",
        "c<sub>K</sub> / c<sub>L</sub> = (m<sub>L</sub>·ΔT<sub>L</sub>) / (m<sub>K</sub>·ΔT<sub>K</sub>) = ({mL} · {b}) / ({mK} · {a}) = {=mL*b} / {=mK*a} = {R:2}.",
        "(Common mistakes: forgetting the masses and taking only the ratio of heat capacities; inverting the ratio; mixing up the temperature changes.)",
      ],
      de: [
        "Aus dem Diagramm: K startet bei {TK} °C, L bei {TL} °C; nach {te} Minuten erreichen beide das Gleichgewicht bei {Td} °C. ΔT<sub>K</sub> = {TK} − {Td} = {a} °C, ΔT<sub>L</sub> = {Td} − {TL} = {b} °C.",
        "Wärme wird nur zwischen K und L ausgetauscht; die von K abgegebene Wärme ist gleich der von L aufgenommenen: m<sub>K</sub>·c<sub>K</sub>·ΔT<sub>K</sub> = m<sub>L</sub>·c<sub>L</sub>·ΔT<sub>L</sub>.",
        "c<sub>K</sub> / c<sub>L</sub> = (m<sub>L</sub>·ΔT<sub>L</sub>) / (m<sub>K</sub>·ΔT<sub>K</sub>) = ({mL} · {b}) / ({mK} · {a}) = {=mL*b} / {=mK*a} = {R:2}.",
        "(Häufige Fehler: die Massen vergessen und nur die Wärmekapazitäten vergleichen; das Verhältnis umdrehen; die Temperaturänderungen vertauschen.)",
      ],
    },
    "fiz9-isi-temas-akis-denge-yargi": {
      tr: [
        "Isı, kütleye ya da toplam iç enerjiye bakılmaksızın sıcaklığı yüksek olandan düşük olana akar: {if:TK > TL|K'den L'ye|L'den K'ye} → I. yargı {if:if(s1, TK > TL, TL > TK)|doğru|yanlış}.",
        "Aynı sıvı olduğundan öz ısılar sadeleşir: {mK} · (T − {TK}) + {mL} · (T − {TL}) = 0 → T = ({=mK*TK} + {=mL*TL}) / {=mK+mL} = {Te} °C. (Basit ortalama ({Tm} °C) ancak kütleler eşitse doğrudur.) → II. yargı {if:s2|doğru|yanlış}.",
        "Verilen ısı = alınan ısı ve öz ısı aynı → m·ΔT eşittir; kütlesi küçük olanın sıcaklığı daha çok değişir: ΔT<sub>K</sub> = {=abs(Te-TK)} °C, ΔT<sub>L</sub> = {=abs(Te-TL)} °C → III. yargı {if:s3|doğru|yanlış}.",
      ],
      en: [
        "Heat flows from the higher temperature to the lower one, regardless of mass or total internal energy: {if:TK > TL|from K to L|from L to K} → statement I is {if:if(s1, TK > TL, TL > TK)|true|false}.",
        "Same liquid, so the specific heats cancel: {mK} · (T − {TK}) + {mL} · (T − {TL}) = 0 → T = ({=mK*TK} + {=mL*TL}) / {=mK+mL} = {Te} °C. (The simple average ({Tm} °C) is right only for equal masses.) → statement II is {if:s2|true|false}.",
        "Heat given = heat taken with the same specific heat → m·ΔT is equal; the smaller mass changes temperature more: ΔT<sub>K</sub> = {=abs(Te-TK)} °C, ΔT<sub>L</sub> = {=abs(Te-TL)} °C → statement III is {if:s3|true|false}.",
      ],
      de: [
        "Wärme fließt unabhängig von Masse oder gesamter innerer Energie vom Körper höherer Temperatur zum Körper niedrigerer Temperatur: {if:TK > TL|von K nach L|von L nach K} → Aussage I ist {if:if(s1, TK > TL, TL > TK)|richtig|falsch}.",
        "Dieselbe Flüssigkeit, die spezifischen Wärmekapazitäten kürzen sich: {mK} · (T − {TK}) + {mL} · (T − {TL}) = 0 → T = ({=mK*TK} + {=mL*TL}) / {=mK+mL} = {Te} °C. (Der einfache Mittelwert ({Tm} °C) stimmt nur bei gleichen Massen.) → Aussage II ist {if:s2|richtig|falsch}.",
        "Abgegebene = aufgenommene Wärme bei gleicher spezifischer Wärmekapazität → m·ΔT ist gleich; die kleinere Masse ändert ihre Temperatur stärker: ΔT<sub>K</sub> = {=abs(Te-TK)} °C, ΔT<sub>L</sub> = {=abs(Te-TL)} °C → Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz9-isi-metal-bardak-denge-siralama": {
      tr: [
        "Her bardakta metalin verdiği ısı suyun aldığı ısıya eşittir: m·c·(100 − T) = {ms} · 1 · (T − {Ts}) → T = (C·100 + {ms}·{Ts}) / (C + {ms}); burada C = m·c metalin ısı sığasıdır.",
        "Bu ifade C büyüdükçe artar (C çok büyükse T → 100 °C). Yani sıralama yalnız öz ısıya ya da yalnız kütleye göre değil, ısı sığasına (m·c) göre yapılır.",
        "C<sub>K</sub> = {mK} · {cK} = {=CK:2} cal/°C, C<sub>L</sub> = {mL} · {cL} = {=CL:2} cal/°C, C<sub>M</sub> = {mM} · {cM} = {=CM:2} cal/°C.",
        "Denge sıcaklıkları: T<sub>K</sub> ≈ {=(CK*100+ms*Ts)/(CK+ms):1} °C, T<sub>L</sub> ≈ {=(CL*100+ms*Ts)/(CL+ms):1} °C, T<sub>M</sub> ≈ {=(CM*100+ms*Ts)/(CM+ms):1} °C. (Sık yanılgı: öz ısısı ya da kütlesi büyük olanın suyu en çok ısıttığını sanmak.)",
      ],
      en: [
        "In each cup the heat given by the metal equals the heat taken by the water: m·c·(100 − T) = {ms} · 1 · (T − {Ts}) → T = (C·100 + {ms}·{Ts}) / (C + {ms}), where C = m·c is the heat capacity of the metal.",
        "This expression increases with C (for very large C, T → 100 °C). So the order is set by the heat capacity (m·c), not by the specific heat alone or the mass alone.",
        "C<sub>K</sub> = {mK} · {cK} = {=CK:2} cal/°C, C<sub>L</sub> = {mL} · {cL} = {=CL:2} cal/°C, C<sub>M</sub> = {mM} · {cM} = {=CM:2} cal/°C.",
        "Equilibrium temperatures: T<sub>K</sub> ≈ {=(CK*100+ms*Ts)/(CK+ms):1} °C, T<sub>L</sub> ≈ {=(CL*100+ms*Ts)/(CL+ms):1} °C, T<sub>M</sub> ≈ {=(CM*100+ms*Ts)/(CM+ms):1} °C. (Common misconception: the metal with the larger specific heat or the larger mass always heats the water most.)",
      ],
      de: [
        "In jedem Becher ist die vom Metall abgegebene Wärme gleich der vom Wasser aufgenommenen: m·c·(100 − T) = {ms} · 1 · (T − {Ts}) → T = (C·100 + {ms}·{Ts}) / (C + {ms}), mit der Wärmekapazität C = m·c des Metalls.",
        "Dieser Ausdruck wächst mit C (für sehr großes C gilt T → 100 °C). Die Reihenfolge wird also durch die Wärmekapazität (m·c) bestimmt, nicht allein durch die spezifische Wärmekapazität oder allein durch die Masse.",
        "C<sub>K</sub> = {mK} · {cK} = {=CK:2} cal/°C, C<sub>L</sub> = {mL} · {cL} = {=CL:2} cal/°C, C<sub>M</sub> = {mM} · {cM} = {=CM:2} cal/°C.",
        "Gleichgewichtstemperaturen: T<sub>K</sub> ≈ {=(CK*100+ms*Ts)/(CK+ms):1} °C, T<sub>L</sub> ≈ {=(CL*100+ms*Ts)/(CL+ms):1} °C, T<sub>M</sub> ≈ {=(CM*100+ms*Ts)/(CM+ms):1} °C. (Häufiger Irrtum: Das Metall mit der größeren spezifischen Wärmekapazität oder der größeren Masse erwärme das Wasser immer am stärksten.)",
      ],
    },
  });
})();
