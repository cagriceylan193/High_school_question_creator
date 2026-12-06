// FİZİK · Madde ve özellikleri — kalıp çeşitlendirme (eski programda 9. sınıf; özkütle, dayanıklılık,
//   kılcallık ve yüzey gerilimi Maarif 2026 fizik programında yer almadığından _mufredat.js'te 0: yalnız TYT).
//   altın alaşımlı heykelcikte altın kütlesi (iki bilinmeyenli, çok adımlı), kap + sıvı kütle–hacim grafiğinden
//   sıvının özkütlesi (şekilli), dayanıklılık–kılcallık–yüzey gerilimi yargıları, karışım özkütlelerinin
//   sıralanması (yanılgı: X'ten çok koyulan karışım daha yoğundur), taşırma kabıyla özkütle ölçümü yazılısı.
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda hepsinin birbirinden ve doğru cevaptan
// farklı olmasını sağlar. Sıralama ve yargı sorularında hedeflenen yanılgı 'lures' ile her zaman şıklardadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "madde", grade: 9, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  const sgn = (x) => `((${x}) > 0) - ((${x}) < 0)`;
  const differs = (a, b) => [["K", "L"], ["L", "M"], ["K", "M"]]
    .map(([p, q]) => `${sgn(`${a(p)} - ${a(q)}`)} != ${sgn(`${b(p)} - ${b(q)}`)}`).join(" or ");
  const chain = (k, xs) => xs.length === 2 ? `{if:${k} == 1|${xs[0]}|${xs[1]}}` : `{if:${k} == 1|${xs[0]}|{if:${k} == 2|${xs[1]}|${xs[2]}}}`;
  const chainT = (k, tr, en, de) => T(chain(k, tr), chain(k, en), chain(k, de));
  const nest = (k, xs, i = 1) => (i === xs.length ? xs[i - 1] : `{if:${k} == ${i}|${xs[i - 1]}|${nest(k, xs, i + 1)}}`);
  // Dereceli silindir sahnesi (kurgu şekilleri): cyls = [{x, kat, cisim, okuma, M (terazi yazısı)}]; ortak ölçek 0..max cm³
  const silSahne = (f, W, max, cyls, w = 60) => {
    const s = f.svg(W, 238), h = 170, base = 22 + h;
    for (const c of cyls) s.add(f.olcuSilindiri(c.x, base, w, h, { max, adim: max <= 100 ? 20 : 50, ince: max <= 60 ? 5 : 10, kat: c.kat, cisim: c.cisim, okuma: c.okuma }), c.M !== undefined ? f.terazi(c.x, base, w, c.M) : "");
    return s;
  };

  // ---------- 1) Altın alaşımı heykelcik: altının kütlesi (iki bilinmeyen, çok adımlı) ----------
  add({
    id: "fiz9-madde-heykelcik-altin-kutlesi", level: 3,
    vars: {
      p: { values: [1, 2, 3] },               // 1 = bakır (9), 2 = gümüş (10,5), 3 = paladyum (12 g/cm³; beyaz altın)
      dP: "pick(p, 9, 10.5, 12)",
      VA: { min: 2, max: 12 },                // altının hacmi (cm³)
      VC: { min: 1, max: 10 },                // diğer metalin hacmi (cm³)
      mA: "19 * VA", mC: "dP * VC",
      m: "mA + mC", V: "VA + VC",
      d1: "mC",                               // bakırın kütlesi verildi
      d2: "m * (m / V - dP) / (19 - dP)",     // hacim oranı kütle oranı sanıldı
      d3: "m - dP * V",                       // denklemde 19 / (19 − d) çarpanı unutuldu
      d4: "m / 2",                            // yarı yarıya karışım sanıldı
    },
    where: [isInt("mC"), "m >= 50", "m <= 300", ...distinct(["mA", "d1", "d2", "d3", "d4"], 0)],
    answer: "mA", decimals: 0, unit: "g",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir kuyumcu, altın ve {if:p == 1|bakırdan|{if:p == 2|gümüşten|paladyumdan}} yapılmış küçük bir heykelciği inceliyor. Heykelciğin kütlesi {m} g'dır. Heykelcik ağzına kadar suyla dolu bir taşırma kabına bırakıldığında kaptan {V} cm³ su taşıyor. Buna göre heykelcikteki altının kütlesi kaç g'dır? (d<sub>altın</sub> = 19 g/cm³, d<sub>{if:p == 1|bakır|{if:p == 2|gümüş|paladyum}}</sub> = {dP} g/cm³; metaller birleşirken toplam hacim değişmez.)",
      "A jeweller examines a small figurine made of gold and {if:p == 1|copper|{if:p == 2|silver|palladium}}. The figurine has a mass of {m} g. When it is dropped into an overflow can filled to the brim with water, {V} cm³ of water overflows. What is the mass of gold in the figurine, in g? (ρ<sub>gold</sub> = 19 g/cm³, ρ<sub>{if:p == 1|copper|{if:p == 2|silver|palladium}}</sub> = {dP} g/cm³; the total volume does not change when the metals are combined.)",
      "Ein Juwelier untersucht eine kleine Figur aus Gold und {if:p == 1|Kupfer|{if:p == 2|Silber|Palladium}}. Die Figur hat die Masse {m} g. Wird sie in ein randvoll mit Wasser gefülltes Überlaufgefäß gelegt, laufen {V} cm³ Wasser über. Wie viel Gramm Gold enthält die Figur? (ρ<sub>Gold</sub> = 19 g/cm³, ρ<sub>{if:p == 1|Kupfer|{if:p == 2|Silber|Palladium}}</sub> = {dP} g/cm³; beim Verbinden der Metalle ändert sich das Gesamtvolumen nicht.)",
    ),
    scenarios: [
      {},
      { // 2: bronz madalya — taşırma kabı; kalay kütlesi
        vars: {
          V1: { values: [10, 15, 20, 25, 30] }, V2: { values: [2, 3, 4, 5, 6] },
          m: "8.9 * V1 + 7.3 * V2", V: "V1 + V2", mB: "7.3 * V2",
          e1: "8.9 * V2", e2: "m * V2 / V", e3: "8.9 * V - m", e4: "m / 2",
        },
        where: [isInt("m * 10"), ...distinct(["mB", "e1", "e2", "e3", "e4"], 1)],
        answer: "mB", decimals: 1, unit: "g", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir madalya bakır ve kalaydan yapılmış bronz bir alaşımdır. Madalyanın kütlesi {m:1} g'dır. Ağzına kadar suyla dolu bir taşırma kabına bırakıldığında kaptan {V} cm³ su taşıyor. Madalyadaki kalayın kütlesi kaç g'dır? (d<sub>bakır</sub> = 8,9 g/cm³, d<sub>kalay</sub> = 7,3 g/cm³; alaşımda toplam hacim değişmez.)",
          "A medal is a bronze alloy of copper and tin. Its mass is {m:1} g. When it is dropped into an overflow can filled to the brim with water, {V} cm³ of water overflows. What is the mass of tin in the medal, in g? (ρ<sub>copper</sub> = 8.9 g/cm³, ρ<sub>tin</sub> = 7.3 g/cm³; the total volume does not change in the alloy.)",
          "Eine Medaille ist eine Bronzelegierung aus Kupfer und Zinn. Ihre Masse beträgt {m:1} g. Wird sie in ein randvoll mit Wasser gefülltes Überlaufgefäß gelegt, laufen {V} cm³ Wasser über. Wie viel Gramm Zinn enthält die Medaille? (ρ<sub>Kupfer</sub> = 8,9 g/cm³, ρ<sub>Zinn</sub> = 7,3 g/cm³; in der Legierung ändert sich das Gesamtvolumen nicht.)",
        ),
        steps: {
          tr: ["Bakırın hacmi V<sub>1</sub>, kalayın hacmi V<sub>2</sub> olsun: V<sub>1</sub> + V<sub>2</sub> = {V} ve 8,9·V<sub>1</sub> + 7,3·V<sub>2</sub> = {m:1}.", "V<sub>1</sub> = {V} − V<sub>2</sub> yazılırsa 8,9·{V} − 1,6·V<sub>2</sub> = {m:1} → V<sub>2</sub> = ({=8.9*V:1} − {m:1}) / 1,6 = {V2} cm³.", "Kalayın kütlesi 7,3 · {V2} = {mB:1} g."],
          en: ["Let the copper volume be V<sub>1</sub> and the tin volume V<sub>2</sub>: V<sub>1</sub> + V<sub>2</sub> = {V} and 8.9·V<sub>1</sub> + 7.3·V<sub>2</sub> = {m:1}.", "Substituting V<sub>1</sub> = {V} − V<sub>2</sub>: 8.9·{V} − 1.6·V<sub>2</sub> = {m:1} → V<sub>2</sub> = ({=8.9*V:1} − {m:1}) / 1.6 = {V2} cm³.", "Mass of tin 7.3 · {V2} = {mB:1} g."],
          de: ["Kupfervolumen V<sub>1</sub>, Zinnvolumen V<sub>2</sub>: V<sub>1</sub> + V<sub>2</sub> = {V} und 8,9·V<sub>1</sub> + 7,3·V<sub>2</sub> = {m:1}.", "Mit V<sub>1</sub> = {V} − V<sub>2</sub>: 8,9·{V} − 1,6·V<sub>2</sub> = {m:1} → V<sub>2</sub> = ({=8.9*V:1} − {m:1}) / 1,6 = {V2} cm³.", "Masse des Zinns 7,3 · {V2} = {mB:1} g."],
        },
      },
      { // 3: pirinç anahtar — dereceli silindirde seviye artışı; çinkonun hacmi
        vars: {
          V1: { values: [10, 20, 30, 40] }, V2: { values: [5, 10, 15, 20] }, i: { values: [40, 50, 60] },
          m: "8.9 * V1 + 7.1 * V2", V: "V1 + V2", s: "i + V",
          e1: "V - m / 8.9", e2: "m / 7.1 - V", e3: "V1", e4: "V / 4",
        },
        where: [isInt("m * 10"), "s <= 100", ...distinct(["V2", "e1", "e2", "e3", "e4"], 1)],
        answer: "V2", decimals: 0, unit: "cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir pirinç anahtar bakır ve çinkodan oluşan bir alaşımdır. Anahtarın kütlesi {m:1} g'dır. İçinde {i} cm³ su bulunan dereceli silindire bırakıldığında anahtar tamamen batıyor ve su seviyesi {s} cm³'e çıkıyor. Anahtardaki çinkonun hacmi kaç cm³'tür? (d<sub>bakır</sub> = 8,9 g/cm³, d<sub>çinko</sub> = 7,1 g/cm³; alaşımda toplam hacim değişmez.)",
          "A brass key is an alloy of copper and zinc. Its mass is {m:1} g. When it is dropped into a measuring cylinder containing {i} cm³ of water it sinks completely and the water level rises to {s} cm³. What is the volume of zinc in the key, in cm³? (ρ<sub>copper</sub> = 8.9 g/cm³, ρ<sub>zinc</sub> = 7.1 g/cm³; the total volume does not change in the alloy.)",
          "Ein Messingschlüssel ist eine Legierung aus Kupfer und Zink. Seine Masse beträgt {m:1} g. Legt man ihn in einen Messzylinder mit {i} cm³ Wasser, sinkt er vollständig ein und der Wasserstand steigt auf {s} cm³. Wie groß ist das Volumen des Zinks im Schlüssel in cm³? (ρ<sub>Kupfer</sub> = 8,9 g/cm³, ρ<sub>Zink</sub> = 7,1 g/cm³; in der Legierung ändert sich das Gesamtvolumen nicht.)",
        ),
        figure: (v, f) => {
          const max = 100, ad = f.t({ tr: "su", en: "water", de: "Wasser" });
          return silSahne(f, 300, max, [{ x: 50, kat: [{ v: v.i, cls: "liq", et: ad }], okuma: [{ v: v.i, et: f.n(v.i) + " cm³" }] }, { x: 190, kat: [{ v: v.i, cls: "liq", et: ad }], cisim: { v: v.V, kind: "blok", et: "" }, okuma: [{ v: v.s, et: f.n(v.s) + " cm³" }] }], 50);
        },
        steps: {
          tr: ["Anahtarın hacmi seviye artışıdır: V = {s} − {i} = {V} cm³.", "8,9·V<sub>1</sub> + 7,1·V<sub>2</sub> = {m:1} ve V<sub>1</sub> + V<sub>2</sub> = {V}: 8,9·{V} − 1,8·V<sub>2</sub> = {m:1}.", "V<sub>2</sub> = ({=8.9*V:1} − {m:1}) / 1,8 = {V2} cm³."],
          en: ["The key's volume is the rise of the level: V = {s} − {i} = {V} cm³.", "8.9·V<sub>1</sub> + 7.1·V<sub>2</sub> = {m:1} and V<sub>1</sub> + V<sub>2</sub> = {V}: 8.9·{V} − 1.8·V<sub>2</sub> = {m:1}.", "V<sub>2</sub> = ({=8.9*V:1} − {m:1}) / 1.8 = {V2} cm³."],
          de: ["Das Volumen des Schlüssels ist der Anstieg des Wasserstands: V = {s} − {i} = {V} cm³.", "8,9·V<sub>1</sub> + 7,1·V<sub>2</sub> = {m:1} und V<sub>1</sub> + V<sub>2</sub> = {V}: 8,9·{V} − 1,8·V<sub>2</sub> = {m:1}.", "V<sub>2</sub> = ({=8.9*V:1} − {m:1}) / 1,8 = {V2} cm³."],
        },
      },
      { // 4: kurşun–kalay lehim külçesi — kurşunun kütle yüzdesi
        vars: {
          V1: { values: [5, 10, 15, 20] }, V2: { values: [10, 15, 20, 25, 30] },
          m: "11.3 * V1 + 7.3 * V2", V: "V1 + V2", pb: "100 * 11.3 * V1 / m",
          e1: "100 * V1 / V", e2: "100 * 11.3 / (11.3 + 7.3)", e3: "100 - pb", e4: "100 * (11.3 * V - m) / (11.3 * V)",
        },
        where: [isInt("m * 10"), ...distinct(["pb", "e1", "e2", "e3", "e4"], 1)],
        answer: "pb", decimals: 1, unit: "%", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir elektrik atölyesindeki lehim külçesi kurşun ve kalaydan oluşan bir alaşımdır. Külçenin kütlesi {m:1} g'dır; ağzına kadar suyla dolu bir taşırma kabına bırakıldığında {V} cm³ su taşıyor. Külçenin kütlece yüzde kaçı kurşundur? (d<sub>kurşun</sub> = 11,3 g/cm³, d<sub>kalay</sub> = 7,3 g/cm³; alaşımda toplam hacim değişmez.)",
          "A solder ingot in an electrical workshop is an alloy of lead and tin. The ingot has a mass of {m:1} g; dropped into an overflow can filled to the brim with water it makes {V} cm³ of water overflow. What percentage of the ingot's mass is lead? (ρ<sub>lead</sub> = 11.3 g/cm³, ρ<sub>tin</sub> = 7.3 g/cm³; the total volume does not change in the alloy.)",
          "Ein Lötbarren in einer Elektrowerkstatt ist eine Legierung aus Blei und Zinn. Der Barren hat die Masse {m:1} g; in ein randvoll mit Wasser gefülltes Überlaufgefäß gelegt, lässt er {V} cm³ Wasser überlaufen. Wie viel Prozent der Masse des Barrens ist Blei? (ρ<sub>Blei</sub> = 11,3 g/cm³, ρ<sub>Zinn</sub> = 7,3 g/cm³; in der Legierung ändert sich das Gesamtvolumen nicht.)",
        ),
        steps: {
          tr: ["V<sub>1</sub> + V<sub>2</sub> = {V} ve 11,3·V<sub>1</sub> + 7,3·V<sub>2</sub> = {m:1}: 7,3·{V} + 4·V<sub>1</sub> = {m:1} → V<sub>1</sub> = ({m:1} − {=7.3*V:1}) / 4 = {V1} cm³.", "Kurşunun kütlesi 11,3 · {V1} = {=11.3*V1:1} g.", "Kütlece yüzde = {=11.3*V1:1} / {m:1} · 100 = %{pb:1}. (Hacimce yüzde %{e1:1} olurdu; yoğunlukları farklı olduğundan kütlece yüzde farklıdır.)"],
          en: ["V<sub>1</sub> + V<sub>2</sub> = {V} and 11.3·V<sub>1</sub> + 7.3·V<sub>2</sub> = {m:1}: 7.3·{V} + 4·V<sub>1</sub> = {m:1} → V<sub>1</sub> = ({m:1} − {=7.3*V:1}) / 4 = {V1} cm³.", "Mass of lead 11.3 · {V1} = {=11.3*V1:1} g.", "Percentage by mass = {=11.3*V1:1} / {m:1} · 100 = {pb:1}%. (By volume it would be {e1:1}%; the densities differ, so the percentage by mass differs.)"],
          de: ["V<sub>1</sub> + V<sub>2</sub> = {V} und 11,3·V<sub>1</sub> + 7,3·V<sub>2</sub> = {m:1}: 7,3·{V} + 4·V<sub>1</sub> = {m:1} → V<sub>1</sub> = ({m:1} − {=7.3*V:1}) / 4 = {V1} cm³.", "Masse des Bleis 11,3 · {V1} = {=11.3*V1:1} g.", "Massenanteil = {=11.3*V1:1} / {m:1} · 100 = {pb:1} %. (Volumenanteil wäre {e1:1} %; die Dichten unterscheiden sich, daher auch die Anteile.)"],
        },
      },
      { // 5: Arşimet'in tacı — dinamometre, havada ve suda; altının kütlesi
        vars: {
          V1: { values: [10, 15, 20, 25, 30] }, V2: { values: [5, 10, 15, 20] },
          m: "19.3 * V1 + 10.5 * V2", V: "V1 + V2", mA: "19.3 * V1", G: "m / 100", Gs: "G - V / 100",
          e1: "V1", e2: "m * V1 / V", e3: "m - 10.5 * V", e4: "m / 2",
        },
        where: [isInt("m"), isInt("mA"), ...distinct(["mA", "e1", "e2", "e3", "e4"], 0)],
        answer: "mA", decimals: 0, unit: "g", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Eski bir kral tacının altın ve gümüş karışımı olduğundan şüphelenilmektedir. Dinamometreyle ölçüldüğünde taç havada {G:2} N, tamamen suya daldırıldığında {Gs:2} N çekiyor. Tacın içindeki altının kütlesi kaç g'dır? (g = 10 m/s², d<sub>su</sub> = 1 g/cm³, d<sub>altın</sub> = 19,3 g/cm³, d<sub>gümüş</sub> = 10,5 g/cm³; alaşımda toplam hacim değişmez.)",
          "An old royal crown is suspected of being a mixture of gold and silver. On a spring balance the crown reads {G:2} N in air and {Gs:2} N fully immersed in water. What is the mass of gold in the crown, in g? (g = 10 m/s², ρ<sub>water</sub> = 1 g/cm³, ρ<sub>gold</sub> = 19.3 g/cm³, ρ<sub>silver</sub> = 10.5 g/cm³; the total volume does not change in the alloy.)",
          "Eine alte Königskrone steht im Verdacht, eine Mischung aus Gold und Silber zu sein. Am Kraftmesser zeigt die Krone in Luft {G:2} N und ganz in Wasser getaucht {Gs:2} N. Wie viel Gramm Gold enthält die Krone? (g = 10 m/s², ρ<sub>Wasser</sub> = 1 g/cm³, ρ<sub>Gold</sub> = 19,3 g/cm³, ρ<sub>Silber</sub> = 10,5 g/cm³; in der Legierung ändert sich das Gesamtvolumen nicht.)",
        ),
        figure: (v, f) => {
          const s = f.svg(300, 196), taç = f.t({ tr: "taç", en: "crown", de: "Krone" });
          s.add(
            f.dinamometre(70, 10, f.n(v.G) + " N", { uz: 26 }), f.cisimSekli(70, 112, 36, 28, "blok", { et: taç }),
            f.text(70, 170, f.t({ tr: "havada", en: "in air", de: "in Luft" }), { cls: "mut" }),
            f.kapSivi(172, 74, 106, 110, 84, { kind: "beher" }), f.dinamometre(225, 10, f.n(v.Gs) + " N", { uz: 26 }), f.cisimSekli(225, 112, 36, 28, "blok", { et: taç }),
            f.text(225, 194, f.t({ tr: "suda", en: "in water", de: "in Wasser" }), { cls: "mut" }),
          );
          return s;
        },
        steps: {
          tr: ["Kütle m = G / g = {G:2} / 10 = {=G/10:3} kg = {m} g. Kaldırma kuvveti F = {G:2} − {Gs:2} = {=G-Gs:2} N = d<sub>su</sub> · V · g → V = {V} cm³.", "m<sub>A</sub> + m<sub>G</sub> = {m} ve m<sub>A</sub>/19,3 + m<sub>G</sub>/10,5 = {V}: V<sub>A</sub> + V<sub>G</sub> = {V}, 19,3·V<sub>A</sub> + 10,5·V<sub>G</sub> = {m}.", "8,8·V<sub>A</sub> = {m} − 10,5·{V} = {=m-10.5*V:1} → V<sub>A</sub> = {V1} cm³; m<sub>A</sub> = 19,3 · {V1} = {mA} g."],
          en: ["Mass m = G / g = {G:2} / 10 = {=G/10:3} kg = {m} g. Buoyant force F = {G:2} − {Gs:2} = {=G-Gs:2} N = ρ<sub>water</sub> · V · g → V = {V} cm³.", "V<sub>A</sub> + V<sub>S</sub> = {V} and 19.3·V<sub>A</sub> + 10.5·V<sub>S</sub> = {m}.", "8.8·V<sub>A</sub> = {m} − 10.5·{V} = {=m-10.5*V:1} → V<sub>A</sub> = {V1} cm³; m<sub>A</sub> = 19.3 · {V1} = {mA} g."],
          de: ["Masse m = G / g = {G:2} / 10 = {=G/10:3} kg = {m} g. Auftrieb F = {G:2} − {Gs:2} = {=G-Gs:2} N = ρ<sub>Wasser</sub> · V · g → V = {V} cm³.", "V<sub>G</sub> + V<sub>S</sub> = {V} und 19,3·V<sub>G</sub> + 10,5·V<sub>S</sub> = {m}.", "8,8·V<sub>G</sub> = {m} − 10,5·{V} = {=m-10.5*V:1} → V<sub>G</sub> = {V1} cm³; m<sub>G</sub> = 19,3 · {V1} = {mA} g."],
        },
      },
    ],
  });

  // ---------- 2) Kap + sıvı: toplam kütle–hacim grafiğinden özkütle (şekilli) ----------
  add({
    id: "fiz9-madde-kap-sivi-grafik-ozkutle", level: 2,
    vars: {
      m0: { values: [40, 50, 60, 80, 100, 120] },             // boş kap (g)
      d: { values: [0.6, 0.7, 0.8, 0.9, 1.2, 1.25, 1.4, 1.5] },
      V1: { values: [20, 40, 50] },
      V2: { values: [80, 100, 120, 150, 200] },
      m1: "m0 + d * V1", m2: "m0 + d * V2",
      d1: "m2 / V2",                          // kabın kütlesi de sıvıya katıldı
      d2: "m1 / V1",                          // ilk noktadan, kap dahil
      d3: "V2 / (m2 - m0)",                   // oran ters kuruldu (hacim / kütle)
      d4: "(m2 - m0) / (V2 - V1)",            // kütle ve hacim farkları farklı aralıklardan alındı
    },
    where: [isInt("m1"), isInt("m2"), "V2 >= 2 * V1", "m1 - m0 >= 0.1 * m2", "d4 <= 3", ...distinct(["d", "d1", "d2", "d3", "d4"], 2)],
    answer: "d", decimals: 2, unit: "g/cm³",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Terazinin üzerindeki boş bir ölçü kabına bir sıvı azar azar dökülüyor ve her seferinde kaptaki sıvının hacmi ile terazinin gösterdiği toplam kütle (kap + sıvı) kaydediliyor. Kaydedilen değerlerle çizilen toplam kütle–sıvı hacmi grafiği şekildeki gibidir. Buna göre sıvının özkütlesi kaç g/cm³'tür?",
      "A liquid is poured little by little into an empty measuring jug standing on a balance; each time, the volume of liquid in the jug and the total mass shown by the balance (jug + liquid) are recorded. The graph of total mass against liquid volume drawn from these data is shown. What is the density of the liquid, in g/cm³?",
      "In einen leeren Messbecher auf einer Waage wird nach und nach eine Flüssigkeit gegossen; jedes Mal werden das Flüssigkeitsvolumen im Becher und die von der Waage angezeigte Gesamtmasse (Becher + Flüssigkeit) notiert. Das Diagramm der Gesamtmasse über dem Flüssigkeitsvolumen ist abgebildet. Wie groß ist die Dichte der Flüssigkeit in g/cm³?",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 210);
      s.add(f.graph({
        x: 60, y: 28, w: 184, h: 140, xmax: v.V2 * 1.12, ymax: v.m2 * 1.15,
        xticks: [v.V1, v.V2], yticks: [v.m0, v.m1, v.m2], fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: "V (cm³)", yLabel: f.t({ tr: "m (g)", en: "m (g)", de: "m (g)" }),
        pts: [[0, v.m0], [v.V1, v.m1], [v.V2, v.m2]],
      }));
      return s;
    },
    scenarios: [
      {},
      { // 2: ters — kabın kütlesi (kesişim okunmuyor)
        vars: {
          m0: { values: [40, 50, 60, 80, 100, 120] }, d: { values: [0.6, 0.7, 0.8, 0.9, 1.2, 1.25, 1.4, 1.5] },
          V1: { values: [20, 40, 50] }, V2: { values: [80, 100, 120, 150, 200] }, m1: "m0 + d * V1", m2: "m0 + d * V2",
          e1: "m1", e2: "m2 - m1", e3: "m1 - V1", e4: "m2 - d * V1",
        },
        where: [isInt("m1"), isInt("m2"), "V2 >= 2 * V1", "m1 - m0 >= 0.1 * m2", "e3 > 0", ...distinct(["m0", "e1", "e2", "e3", "e4"], 0)],
        answer: "m0", decimals: 0, unit: "g", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Terazinin üzerindeki boş bir deney kabına bir sıvı azar azar dökülüyor; kaptaki sıvının hacmi ile terazinin gösterdiği toplam kütle (kap + sıvı) kaydediliyor. Çizilen toplam kütle–hacim grafiği şekildeki gibidir. Buna göre boş kabın kütlesi kaç g'dır?",
          "A liquid is poured little by little into an empty lab vessel standing on a balance; the volume of liquid in the vessel and the total mass shown (vessel + liquid) are recorded. The graph of total mass against volume is shown. What is the mass of the empty vessel, in g?",
          "In ein leeres Laborgefäß auf einer Waage wird nach und nach eine Flüssigkeit gegossen; Flüssigkeitsvolumen und angezeigte Gesamtmasse (Gefäß + Flüssigkeit) werden notiert. Das Diagramm der Gesamtmasse über dem Volumen ist abgebildet. Wie groß ist die Masse des leeren Gefäßes in g?",
        ),
        figure: (v, f) => {
          const s = f.svg(330, 210);
          s.add(f.graph({ x: 60, y: 28, w: 184, h: 140, xmax: v.V2 * 1.12, ymax: v.m2 * 1.15, xticks: [v.V1, v.V2], yticks: [v.m1, v.m2], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "V (cm³)", yLabel: "m (g)", pts: [[0, v.m0], [v.V1, v.m1], [v.V2, v.m2]] }));
          return s;
        },
        steps: {
          tr: ["Doğrunun eğimi sıvının özkütlesidir: d = ({m2} − {m1}) / ({V2} − {V1}) = {d:2} g/cm³.", "V = {V1} cm³ sıvının kütlesi {d:2} · {V1} = {=d*V1:1} g; toplam {m1} g olduğundan kap {m1} − {=d*V1:1} = {m0} g.", "(Grafiğin düşey eksenle kesiştiği nokta kabın kütlesidir.)"],
          en: ["The slope of the line is the density of the liquid: ρ = ({m2} − {m1}) / ({V2} − {V1}) = {d:2} g/cm³.", "The liquid at V = {V1} cm³ has a mass of {d:2} · {V1} = {=d*V1:1} g; the total is {m1} g, so the vessel has {m1} − {=d*V1:1} = {m0} g.", "(The point where the graph meets the vertical axis is the mass of the vessel.)"],
          de: ["Die Steigung der Geraden ist die Dichte der Flüssigkeit: ρ = ({m2} − {m1}) / ({V2} − {V1}) = {d:2} g/cm³.", "Die Flüssigkeit bei V = {V1} cm³ hat die Masse {d:2} · {V1} = {=d*V1:1} g; die Gesamtmasse ist {m1} g, das Gefäß hat also {m1} − {=d*V1:1} = {m0} g.", "(Der Schnittpunkt des Graphen mit der senkrechten Achse ist die Masse des Gefäßes.)"],
        },
      },
      { // 3: ekstrapolasyon — kap daha çok sıvıyla dolunca terazi
        vars: {
          m0: { values: [40, 50, 60, 80, 100, 120] }, d: { values: [0.6, 0.7, 0.8, 0.9, 1.2, 1.25, 1.4, 1.5] },
          V1: { values: [20, 40, 50] }, V2: { values: [80, 100, 120, 150, 200] }, V3: { values: [250, 300, 400, 500] },
          m1: "m0 + d * V1", m2: "m0 + d * V2", m3: "m0 + d * V3",
          e1: "d * V3", e2: "m2 * V3 / V2", e3: "m2 + V3 - V2", e4: "m0 + m2 - m1 + V3 - V2",
        },
        where: [isInt("m1"), isInt("m2"), isInt("m3 * 10"), "V2 >= 2 * V1", "V3 <= 2.5 * V2", "m3 <= 2.2 * m2", "m2 - m1 >= 0.08 * m3", "m1 - m0 >= 0.1 * m3", "m1 - m0 >= 0.1 * m2", ...distinct(["m3", "e1", "e2", "e3", "e4"], 1)],
        answer: "m3", decimals: 1, unit: "g", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Terazinin üzerindeki boş bir ölçü kabına bir sıvı azar azar dökülüyor ve toplam kütle (kap + sıvı) kaydediliyor; elde edilen kütle–hacim grafiği şekildeki gibidir. Kaptaki sıvı hacmi {V3} cm³'e çıkarılırsa terazi kaç g gösterir? (Kabın taşmadığı varsayılır.)",
          "A liquid is poured little by little into an empty measuring jug standing on a balance and the total mass (jug + liquid) is recorded; the mass–volume graph is shown. If the volume of liquid in the jug is increased to {V3} cm³, what does the balance read, in g? (Assume the jug does not overflow.)",
          "In einen leeren Messbecher auf einer Waage wird nach und nach Flüssigkeit gegossen und die Gesamtmasse (Becher + Flüssigkeit) notiert; das Masse-Volumen-Diagramm ist abgebildet. Was zeigt die Waage in g, wenn das Flüssigkeitsvolumen im Becher auf {V3} cm³ steigt? (Der Becher läuft nicht über.)",
        ),
        figure: (v, f) => {
          const s = f.svg(330, 210);
          s.add(f.graph({ x: 60, y: 28, w: 184, h: 140, xmax: v.V3 * 1.1, ymax: v.m3 * 1.1, xticks: [v.V1, v.V2, v.V3], yticks: [v.m0, v.m1, v.m2], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "V (cm³)", yLabel: "m (g)", pts: [[0, v.m0], [v.V1, v.m1], [v.V2, v.m2]] }));
          const X = (t) => 60 + (t / (v.V3 * 1.1)) * 184, Y = (m) => 168 - (m / (v.m3 * 1.1)) * 140;
          s.add(f.dashed(X(v.V2), Y(v.m2), X(v.V3), Y(v.m3)), f.dashed(X(v.V3), Y(v.m3), X(v.V3), 168), f.dot(X(v.V3), Y(v.m3)), f.text(X(v.V3) - 8, Y(v.m3) - 8, "?", { cls: "b", a: "end", halo: true }));
          return s;
        },
        steps: {
          tr: ["Eğim d = ({m2} − {m1}) / ({V2} − {V1}) = {d:2} g/cm³; kabın kütlesi grafikte {m0} g.", "{V3} cm³ sıvının kütlesi {d:2} · {V3} = {=d*V3:1} g.", "Terazi: {m0} + {=d*V3:1} = {m3:1} g. (Orantı kurmak, {e2:1} g, yanlıştır: grafik başlangıçtan geçmez.)"],
          en: ["Slope ρ = ({m2} − {m1}) / ({V2} − {V1}) = {d:2} g/cm³; the mass of the jug is {m0} g on the graph.", "{V3} cm³ of liquid has a mass of {d:2} · {V3} = {=d*V3:1} g.", "Balance: {m0} + {=d*V3:1} = {m3:1} g. (Using proportion, {e2:1} g, is wrong: the graph does not pass through the origin.)"],
          de: ["Steigung ρ = ({m2} − {m1}) / ({V2} − {V1}) = {d:2} g/cm³; die Masse des Bechers ist im Diagramm {m0} g.", "{V3} cm³ Flüssigkeit haben die Masse {d:2} · {V3} = {=d*V3:1} g.", "Waage: {m0} + {=d*V3:1} = {m3:1} g. (Ein Dreisatz, {e2:1} g, ist falsch: das Diagramm geht nicht durch den Ursprung.)"],
        },
      },
      { // 4: aynı kap, iki sıvı — iki doğru
        vars: {
          m0: { values: [40, 50, 60, 80, 100] }, dX: { values: [1.2, 1.25, 1.4, 1.5, 1.6] }, dY: { values: [0.6, 0.7, 0.75, 0.8, 0.9] },
          V0: { values: [40, 50, 80, 100] }, Vq: { values: [120, 150, 200, 250] },
          mX: "m0 + dX * V0", mY: "m0 + dY * V0", M: "m0 + dY * Vq",
          e1: "m0 + dX * Vq", e2: "dY * Vq", e3: "mY * Vq / V0", e4: "m0 + (mX - m0) * Vq / V0 - 0",
        },
        where: [isInt("mX"), isInt("mY"), isInt("M * 10"), "mX - mY >= 0.12 * mX", ...distinct(["M", "e1", "e2", "e3"], 1)],
        answer: "M", decimals: 1, unit: "g", distractors: ["e1", "e2", "e3"],
        text: T(
          "Aynı boş ölçü kabı, önce X sıvısı sonra Y sıvısıyla azar azar dolduruluyor ve her seferinde terazide toplam kütle (kap + sıvı) kaydediliyor. Her iki sıvı için çizilen kütle–hacim grafikleri şekildeki gibidir. Kap Y sıvısıyla {Vq} cm³'e kadar doldurulursa terazi kaç g gösterir?",
          "The same empty measuring jug is filled little by little first with liquid X and then with liquid Y, and the total mass (jug + liquid) on the balance is recorded each time. The mass–volume graphs for both liquids are shown. What does the balance read, in g, when the jug is filled with liquid Y up to {Vq} cm³?",
          "Derselbe leere Messbecher wird nacheinander mit der Flüssigkeit X und dann mit der Flüssigkeit Y nach und nach gefüllt, und jedes Mal wird die Gesamtmasse (Becher + Flüssigkeit) notiert. Die Masse-Volumen-Diagramme beider Flüssigkeiten sind abgebildet. Was zeigt die Waage in g, wenn der Becher mit Flüssigkeit Y bis {Vq} cm³ gefüllt ist?",
        ),
        figure: (v, f) => {
          const s = f.svg(330, 210), g = { x: 60, y: 28, w: 184, h: 140 }, xmax = v.V0 * 1.3, ymax = v.mX * 1.2;
          const X = (t) => g.x + (t / xmax) * g.w, Y = (m) => g.y + g.h - (m / ymax) * g.h;
          s.add(f.graph({ ...g, xmax, ymax, xticks: [v.V0], yticks: [v.m0, v.mY, v.mX], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "V (cm³)", yLabel: "m (g)", pts: [[0, v.m0], [v.V0 * 1.2, v.m0 + v.dX * v.V0 * 1.2]] }),
            f.polyline([[X(0), Y(v.m0)], [X(v.V0 * 1.2), Y(v.m0 + v.dY * v.V0 * 1.2)]], "plot"), f.dot(X(v.V0), Y(v.mX)), f.dot(X(v.V0), Y(v.mY)),
            f.text(X(v.V0 * 1.2) + 6, Y(v.m0 + v.dX * v.V0 * 1.2) - 2, "X", { a: "start", halo: true }), f.text(X(v.V0 * 1.2) + 6, Y(v.m0 + v.dY * v.V0 * 1.2) - 2, "Y", { a: "start", halo: true }));
          return s;
        },
        steps: {
          tr: ["Kap kütlesi grafikte {m0} g. Y için {V0} cm³'te toplam {mY} g → sıvı {=mY-m0} g; d<sub>Y</sub> = {=mY-m0} / {V0} = {dY:2} g/cm³.", "{Vq} cm³ Y sıvısının kütlesi {dY:2} · {Vq} = {=dY*Vq:1} g.", "Terazi: {m0} + {=dY*Vq:1} = {M:1} g."],
          en: ["The jug's mass is {m0} g on the graph. For Y the total at {V0} cm³ is {mY} g → liquid {=mY-m0} g; ρ<sub>Y</sub> = {=mY-m0} / {V0} = {dY:2} g/cm³.", "{Vq} cm³ of Y has a mass of {dY:2} · {Vq} = {=dY*Vq:1} g.", "Balance: {m0} + {=dY*Vq:1} = {M:1} g."],
          de: ["Die Masse des Bechers ist im Diagramm {m0} g. Für Y beträgt die Gesamtmasse bei {V0} cm³ {mY} g → Flüssigkeit {=mY-m0} g; ρ<sub>Y</sub> = {=mY-m0} / {V0} = {dY:2} g/cm³.", "{Vq} cm³ Y haben die Masse {dY:2} · {Vq} = {=dY*Vq:1} g.", "Waage: {m0} + {=dY*Vq:1} = {M:1} g."],
        },
      },
      { // 5: iki karışmayan sıvı art arda — eğim değişir
        vars: {
          m0: { values: [40, 50, 60, 80, 100] }, dX: { values: [0.6, 0.7, 0.8, 0.9, 1] }, dY: { values: [1.2, 1.25, 1.4, 1.5, 1.6] },
          V1: { values: [40, 50, 60, 80] }, V2: { values: [100, 120, 150, 160] },
          m1: "m0 + dX * V1", m2: "m1 + dY * (V2 - V1)",
          e1: "m2 / V2", e2: "(m2 - m0) / V2", e3: "(m2 - m1) / V2", e4: "dX",
        },
        where: [isInt("m1"), isInt("m2"), "V2 >= V1 + 40", ...distinct(["dY", "e1", "e2", "e3", "e4"], 2)],
        answer: "dY", decimals: 2, unit: "g/cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Terazinin üzerindeki boş bir ölçü kabına önce X sıvısı, ardından X ile karışmayan Y sıvısı azar azar ekleniyor; kaptaki toplam sıvı hacmi ile terazinin gösterdiği toplam kütle (kap + sıvılar) kaydediliyor. Grafik şekildeki gibidir. Buna göre Y sıvısının özkütlesi kaç g/cm³'tür?",
          "First liquid X and then an immiscible liquid Y are added little by little to an empty measuring jug on a balance; the total volume of liquid in the jug and the total mass shown (jug + liquids) are recorded. The graph is shown. What is the density of liquid Y, in g/cm³?",
          "In einen leeren Messbecher auf einer Waage werden zuerst die Flüssigkeit X und dann die nicht mischbare Flüssigkeit Y nach und nach gegeben; das gesamte Flüssigkeitsvolumen im Becher und die angezeigte Gesamtmasse (Becher + Flüssigkeiten) werden notiert. Das Diagramm ist abgebildet. Wie groß ist die Dichte der Flüssigkeit Y in g/cm³?",
        ),
        figure: (v, f) => {
          const s = f.svg(330, 210);
          s.add(f.graph({ x: 60, y: 28, w: 184, h: 140, xmax: v.V2 * 1.12, ymax: v.m2 * 1.15, xticks: [v.V1, v.V2], yticks: [v.m0, v.m1, v.m2], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "V (cm³)", yLabel: "m (g)", pts: [[0, v.m0], [v.V1, v.m1], [v.V2, v.m2]] }));
          s.add(f.text(60 + 184 * (v.V1 / (v.V2 * 1.12)) / 2, 158, "X", { cls: "b" }), f.text(60 + 184 * ((v.V1 + v.V2) / 2 / (v.V2 * 1.12)), 158, "Y", { cls: "b" }));
          return s;
        },
        steps: {
          tr: ["İlk bölümde yalnız X vardır ({V1} cm³ ve {=m1-m0} g); eğim kırıldıktan sonra Y eklenir.", "Y'nin hacmi {V2} − {V1} = {=V2-V1} cm³, kütlesi {m2} − {m1} = {=m2-m1} g.", "d<sub>Y</sub> = {=m2-m1} / {=V2-V1} = {dY:2} g/cm³. (Son noktadan tek başına {e1:2} bulmak yanlıştır: kap ve X de dahildir.)"],
          en: ["In the first part only X is present ({V1} cm³ and {=m1-m0} g); Y is added after the slope changes.", "Volume of Y {V2} − {V1} = {=V2-V1} cm³, mass {m2} − {m1} = {=m2-m1} g.", "ρ<sub>Y</sub> = {=m2-m1} / {=V2-V1} = {dY:2} g/cm³. (Using the last point alone gives {e1:2}, which is wrong: it includes the jug and X.)"],
          de: ["Im ersten Teil ist nur X vorhanden ({V1} cm³ und {=m1-m0} g); Y kommt nach dem Knick hinzu.", "Volumen von Y {V2} − {V1} = {=V2-V1} cm³, Masse {m2} − {m1} = {=m2-m1} g.", "ρ<sub>Y</sub> = {=m2-m1} / {=V2-V1} = {dY:2} g/cm³. (Der letzte Punkt allein ergibt {e1:2}, was falsch ist: er enthält Becher und X.)"],
        },
      },
    ],
  });

  // ---------- 3) Dayanıklılık, kılcallık, yüzey gerilimi (yargı) ----------
  // Yanılgılı öğrenci: büyük cismin daha dayanıklı olduğunu, kalın boruda sıvının daha çok yükseldiğini /
  // her sıvının kılcal boruda yükseldiğini ve deterjanın yüzey gerilimini artırdığını düşünür.
  add({
    id: "fiz9-madde-dayaniklilik-kilcallik-yargi", level: 2,
    vars: {
      k: { values: [2, 3, 4, 5] },
      a1: { min: 1, max: 2 }, a2: { min: 1, max: 3 }, a3: { min: 1, max: 3 },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      y3: "if(a3 == 2, 1 - s3, s3)",
    },
    statements: [
      {
        text: chainT("a1",
          ["Aynı maddeden yapılmış küp biçimli bir cismin kenar uzunluğu {k} katına çıkarılırsa dayanıklılığı {if:s1|1/{k} katına iner|{k} katına çıkar}.",
            "Aynı maddeden yapılmış iki küpten kenar uzunluğu küçük olanın dayanıklılığı {if:s1|daha büyüktür|daha küçüktür}."],
          ["If the edge length of a cube made of a given material is multiplied by {k}, its strength (durability) {if:s1|becomes 1/{k} of its former value|becomes {k} times as large}.",
            "Of two cubes made of the same material, the one with the shorter edge has the {if:s1|greater|smaller} strength (durability)."],
          ["Wird die Kantenlänge eines Würfels aus einem bestimmten Stoff ver-{k}-facht, {if:s1|sinkt seine Belastbarkeit auf 1/{k}|steigt seine Belastbarkeit auf das {k}-Fache}.",
            "Von zwei Würfeln aus demselben Stoff hat der mit der kürzeren Kante die {if:s1|größere|kleinere} Belastbarkeit."]),
        truth: "s1",
      },
      {
        text: chainT("a2",
          ["Suya daldırılan cam kılcal borulardan iç çapı küçük olanda su {if:s2|daha çok|daha az} yükselir.",
            "Cam kılcal boru cıvaya daldırılırsa borudaki cıva seviyesi kaptaki cıva seviyesine göre {if:s2|alçalır|yükselir}.",
            "Suya daldırılan cam kılcal borunun iç çapı yarıya indirilirse suyun boruda yükseldiği yükseklik {if:s2|artar|azalır}."],
          ["Of glass capillary tubes dipped into water, water rises {if:s2|higher|less high} in the one with the smaller inner diameter.",
            "If a glass capillary tube is dipped into mercury, the mercury level in the tube is {if:s2|lower|higher} than the level in the dish.",
            "If the inner diameter of a glass capillary tube dipped into water is halved, the height to which water rises in the tube {if:s2|increases|decreases}."],
          ["Von Glaskapillaren, die in Wasser getaucht werden, steigt das Wasser in der mit dem kleineren Innendurchmesser {if:s2|höher|weniger hoch}.",
            "Wird eine Glaskapillare in Quecksilber getaucht, steht das Quecksilber im Rohr {if:s2|tiefer|höher} als in der Schale.",
            "Wird der Innendurchmesser einer in Wasser getauchten Glaskapillare halbiert, {if:s2|steigt das Wasser im Rohr höher|steigt das Wasser im Rohr weniger hoch}."]),
        truth: "s2",
      },
      {
        text: chainT("a3",
          ["Suyun cam kılcal boruda yükselmesinin nedeni, su ile cam arasındaki yapışma (adezyon) kuvvetinin su molekülleri arasındaki birbirini tutma (kohezyon) kuvvetinden {if:s3|büyük|küçük} olmasıdır.",
            "Suya deterjan karıştırılırsa suyun yüzey gerilimi {if:s3|azalır|artar}.",
            "Suyun sıcaklığı artırılırsa yüzey gerilimi {if:s3|azalır|artar}."],
          ["Water rises in a glass capillary tube because the adhesive force between water and glass is {if:s3|greater|smaller} than the cohesive force between water molecules.",
            "If detergent is mixed into water, the surface tension of the water {if:s3|decreases|increases}.",
            "If the temperature of water is raised, its surface tension {if:s3|decreases|increases}."],
          ["Wasser steigt in einer Glaskapillare, weil die Adhäsionskraft zwischen Wasser und Glas {if:s3|größer|kleiner} ist als die Kohäsionskraft zwischen den Wassermolekülen.",
            "Wird dem Wasser Spülmittel beigemischt, {if:s3|nimmt seine Oberflächenspannung ab|nimmt seine Oberflächenspannung zu}.",
            "Wird die Temperatur des Wassers erhöht, {if:s3|nimmt seine Oberflächenspannung ab|nimmt seine Oberflächenspannung zu}."]),
        truth: "s3",
      },
    ],
    lures: [["1 - s1", "1 - s2", "y3"]],
    text: T("Maddenin özellikleriyle ilgili,", "Concerning the properties of matter, consider the following statements.", "Zu den Eigenschaften von Stoffen:"),
    scenarios: [
      {},
      { // 2: dayanıklılık = kesit alanı / hacim — prizma, silindir, küp (yapı elemanları)
        vars: { n: { values: [2, 3, 4] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        statements: [
          { text: T("Boyu sabit tutulup taban alanı {n} katına çıkarılan düz bir prizmanın dayanıklılığı {if:s1|değişmez|{n} katına çıkar}.",
            "If the base area of a straight prism is multiplied by {n} while its height stays constant, its strength (durability) {if:s1|does not change|is multiplied by {n}}.",
            "Wird die Grundfläche eines geraden Prismas bei gleicher Höhe ver-{n}-facht, {if:s1|ändert sich seine Belastbarkeit nicht|steigt seine Belastbarkeit auf das {n}-Fache}."), truth: "s1" },
          { text: T("Tabanları eş, aynı maddeden yapılmış iki betonarme kolondan boyu uzun olanın dayanıklılığı {if:s2|daha küçüktür|daha büyüktür}.",
            "Of two reinforced-concrete columns with equal bases made of the same material, the longer one has the {if:s2|smaller|greater} strength (durability).",
            "Von zwei gleich dicken Stahlbetonstützen aus demselben Stoff hat die längere die {if:s2|kleinere|größere} Belastbarkeit."), truth: "s2" },
          { text: T("Kenar uzunluğu yarıya indirilen bir tahta küpün dayanıklılığı {if:s3|2 katına çıkar|yarıya düşer}.",
            "If the edge length of a wooden cube is halved, its strength (durability) {if:s3|doubles|is halved}.",
            "Wird die Kantenlänge eines Holzwürfels halbiert, {if:s3|verdoppelt sich seine Belastbarkeit|halbiert sich seine Belastbarkeit}."), truth: "s3" },
        ],
        lures: [["if(s1 * s2 * s3 == 1, 1, 1 - s1)", "if(s1 * s2 * s3 == 1, 1, 1 - s2)", "1 - s3"]],
        text: T("Yapı elemanlarının dayanıklılığıyla (kesit alanı / hacim) ilgili,", "Concerning the strength (durability, cross-section / volume) of building elements, consider the following statements.", "Zur Belastbarkeit (Querschnitt / Volumen) von Bauteilen:"),
        steps: {
          tr: ["Dayanıklılık kesit alanının hacme oranıyla orantılıdır: A / V. Taban alanı A, boy h ise A / (A·h) = 1 / h; yalnız boya bağlıdır.", "I. Boy sabit → oran değişmez → I. yargı {if:s1|doğru|yanlış}. II. Boy uzayınca 1 / h küçülür → II. yargı {if:s2|doğru|yanlış}.", "III. Küpte A / V = 1 / a; kenar yarıya inince oran 2 katına çıkar → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Strength is proportional to cross-section over volume: A / V. For base area A and height h this is A / (A·h) = 1 / h; it depends only on the height.", "I. Constant height → ratio unchanged → statement I is {if:s1|true|false}. II. A longer column has a smaller 1 / h → statement II is {if:s2|true|false}.", "III. For a cube A / V = 1 / a; halving the edge doubles the ratio → statement III is {if:s3|true|false}."],
          de: ["Die Belastbarkeit ist proportional zu Querschnitt durch Volumen: A / V. Bei Grundfläche A und Höhe h ist das A / (A·h) = 1 / h; es hängt nur von der Höhe ab.", "I. Höhe konstant → Verhältnis unverändert → Aussage I ist {if:s1|richtig|falsch}. II. Eine längere Stütze hat kleineres 1 / h → Aussage II ist {if:s2|richtig|falsch}.", "III. Beim Würfel ist A / V = 1 / a; halbe Kante verdoppelt das Verhältnis → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 3: kılcallık — günlük hayat
        vars: { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        statements: [
          { text: T("Gazyağı lambasının fitilinde yağın yükselmesi {if:s1|kılcallıkla|sıvı basıncının artmasıyla} açıklanır.",
            "The rise of oil in the wick of a paraffin lamp is explained by {if:s1|capillarity|an increase in liquid pressure}.",
            "Das Aufsteigen des Öls im Docht einer Petroleumlampe erklärt man {if:s1|mit der Kapillarität|mit zunehmendem Flüssigkeitsdruck}."), truth: "s1" },
          { text: T("Kâğıt havlunun suyu emmesinde su ile lif arasındaki yapışma kuvveti, su molekülleri arasındaki birbirini tutma kuvvetinden {if:s2|büyüktür|küçüktür}.",
            "When a paper towel absorbs water, the adhesive force between the water and the fibres is {if:s2|greater|smaller} than the cohesive force between water molecules.",
            "Saugt ein Papiertuch Wasser auf, ist die Adhäsionskraft zwischen Wasser und Fasern {if:s2|größer|kleiner} als die Kohäsionskraft zwischen den Wassermolekülen."), truth: "s2" },
          { text: T("Ağaçlarda suyun kökten yapraklara taşınmasında kılcallık {if:s3|rol oynar|hiçbir rol oynamaz}.",
            "In trees, capillarity {if:s3|plays a role|plays no role} in the transport of water from the roots to the leaves.",
            "Beim Wassertransport von den Wurzeln zu den Blättern eines Baumes {if:s3|spielt die Kapillarität eine Rolle|spielt die Kapillarität keine Rolle}."), truth: "s3" },
        ],
        lures: [["if(s1 * s2 * s3 == 1, 1, 1 - s1)", "if(s1 * s2 * s3 == 1, 1, 1 - s2)", "1 - s3"]],
        text: T("Günlük hayatta kılcallıkla ilgili,", "Concerning capillarity in everyday life, consider the following statements.", "Zur Kapillarität im Alltag:"),
        steps: {
          tr: ["Kılcallık, sıvının dar borularda ya da gözeneklerde yapışma (adezyon) kuvveti sayesinde yükselmesidir.", "I. Fitilde yağ gözeneklerden kılcallıkla çıkar → I. yargı {if:s1|doğru|yanlış}. II. Havlu suyu ıslatılan lifler arasında emer; yapışma > tutma → II. yargı {if:s2|doğru|yanlış}.", "III. Ksilem borucuklarında kılcallık (kök basıncı ve terlemeyle birlikte) taşımaya katkı verir → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Capillarity is the rise of a liquid in narrow tubes or pores owing to the adhesive force.", "I. Oil climbs the wick through its pores by capillarity → statement I is {if:s1|true|false}. II. The towel draws water between wettable fibres; adhesion > cohesion → statement II is {if:s2|true|false}.", "III. In the xylem tubes capillarity (together with root pressure and transpiration) contributes to transport → statement III is {if:s3|true|false}."],
          de: ["Kapillarität ist das Aufsteigen einer Flüssigkeit in engen Röhren oder Poren aufgrund der Adhäsionskraft.", "I. Das Öl steigt durch die Poren des Dochts kapillar auf → Aussage I ist {if:s1|richtig|falsch}. II. Das Tuch saugt Wasser zwischen benetzbaren Fasern; Adhäsion > Kohäsion → Aussage II ist {if:s2|richtig|falsch}.", "III. In den Xylemröhren trägt die Kapillarität (zusammen mit Wurzeldruck und Transpiration) zum Transport bei → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 4: yüzey gerilimi
        vars: { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        statements: [
          { text: T("Su yüzeyine dikkatle bırakılan küçük bir çelik iğne, {if:s1|yüzey gerilimi sayesinde batmadan durabilir|özkütlesi sudan küçük olduğu için batmadan durur}.",
            "A small steel needle placed carefully on the water surface {if:s1|can float thanks to surface tension|floats because its density is smaller than that of water}.",
            "Eine kleine Stahlnadel, vorsichtig auf die Wasseroberfläche gelegt, {if:s1|kann dank der Oberflächenspannung schwimmen|schwimmt, weil ihre Dichte kleiner als die des Wassers ist}."), truth: "s1" },
          { text: T("Su yüzeyindeki iğnenin yanına sıvı sabun damlatılırsa suyun yüzey gerilimi {if:s2|azalır ve iğne batabilir|artar ve iğne daha rahat durur}.",
            "If liquid soap is dropped next to the needle on the water, the surface tension of the water {if:s2|decreases and the needle may sink|increases and the needle floats more easily}.",
            "Gibt man Flüssigseife neben die Nadel auf dem Wasser, {if:s2|nimmt die Oberflächenspannung ab und die Nadel kann sinken|nimmt die Oberflächenspannung zu und die Nadel schwimmt leichter}."), truth: "s2" },
          { text: T("Yağmur damlalarının küre biçiminde olmasının nedeni, yüzey geriliminin yüzey alanını {if:s3|küçültmeye çalışmasıdır|büyütmeye çalışmasıdır}.",
            "Raindrops are spherical because surface tension tries to {if:s3|reduce|increase} the surface area.",
            "Regentropfen sind kugelförmig, weil die Oberflächenspannung die Oberfläche {if:s3|zu verkleinern|zu vergrößern} sucht."), truth: "s3" },
        ],
        lures: [["if(s1 * s2 * s3 == 1, 1, 1 - s1)", "if(s1 * s2 * s3 == 1, 1, 1 - s2)", "1 - s3"]],
        text: T("Suyun yüzey gerilimiyle ilgili,", "Concerning the surface tension of water, consider the following statements.", "Zur Oberflächenspannung des Wassers:"),
        steps: {
          tr: ["Yüzey gerilimi, sıvı yüzeyini küçültmeye çalışan, yüzeyi gergin bir zar gibi tutan etkidir.", "I. Çeliğin özkütlesi (~7,8 g/cm³) suyunkinden büyüktür; iğneyi tutan yüzey gerilimidir → I. yargı {if:s1|doğru|yanlış}. II. Sabun yüzey gerilimini azaltır → II. yargı {if:s2|doğru|yanlış}.", "III. Yüzey enerjisi en küçük olsun diye damla küre olur → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Surface tension is the effect that makes a liquid surface try to shrink and behave like a stretched membrane.", "I. Steel (about 7.8 g/cm³) is denser than water; it is surface tension that holds the needle up → statement I is {if:s1|true|false}. II. Soap reduces surface tension → statement II is {if:s2|true|false}.", "III. A drop becomes a sphere to minimise its surface area → statement III is {if:s3|true|false}."],
          de: ["Oberflächenspannung ist die Wirkung, die eine Flüssigkeitsoberfläche zu verkleinern sucht und sie wie eine gespannte Haut verhalten lässt.", "I. Stahl (etwa 7,8 g/cm³) ist dichter als Wasser; es ist die Oberflächenspannung, die die Nadel trägt → Aussage I ist {if:s1|richtig|falsch}. II. Seife verringert die Oberflächenspannung → Aussage II ist {if:s2|richtig|falsch}.", "III. Ein Tropfen wird zur Kugel, um seine Oberfläche zu minimieren → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 5: adezyon–kohezyon — damla biçimleri
        vars: { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        statements: [
          { text: T("Temiz cam üzerine konan cıva damlası küre biçimini korur; bunun nedeni cıvanın kendi molekülleri arasındaki kohezyonun cama yapışmadan {if:s1|büyük|küçük} olmasıdır.",
            "A mercury drop on clean glass stays spherical because cohesion within the mercury is {if:s1|greater|smaller} than its adhesion to the glass.",
            "Ein Quecksilbertropfen auf sauberem Glas bleibt kugelig, weil die Kohäsion im Quecksilber {if:s1|größer|kleiner} ist als seine Adhäsion am Glas."), truth: "s1" },
          { text: T("Cam üzerine damlatılan su yayılarak ince bir tabaka oluşturabilir; bu, su–cam yapışmasının su kohezyonundan {if:s2|büyük|küçük} olduğunu gösterir.",
            "Water dropped on glass can spread into a thin film; this shows that water–glass adhesion is {if:s2|greater|smaller} than the cohesion of water.",
            "Auf Glas getropftes Wasser kann sich zu einem dünnen Film ausbreiten; das zeigt, dass die Adhäsion Wasser–Glas {if:s2|größer|kleiner} ist als die Kohäsion des Wassers."), truth: "s2" },
          { text: T("Yağlanmış bir yüzeyde su damlası {if:s3|küre biçimine yakın kalır|geniş bir film oluşturur}.",
            "On a greased surface a water drop {if:s3|stays nearly spherical|spreads into a wide film}.",
            "Auf einer eingefetteten Fläche {if:s3|bleibt ein Wassertropfen annähernd kugelig|breitet sich ein Wassertropfen zu einem breiten Film aus}."), truth: "s3" },
        ],
        lures: [["if(s1 * s2 * s3 == 1, 1, 1 - s1)", "if(s1 * s2 * s3 == 1, 1, 1 - s2)", "1 - s3"]],
        text: T("Adezyon ve kohezyon kuvvetleriyle ilgili,", "Concerning adhesive and cohesive forces, consider the following statements.", "Zu Adhäsions- und Kohäsionskräften:"),
        steps: {
          tr: ["Yapışma (adezyon) farklı maddelerin molekülleri arasında, birbirini tutma (kohezyon) aynı maddenin molekülleri arasındadır. Yapışma büyükse sıvı yüzeyi ıslatır; kohezyon büyükse damla toplanır.", "I. Cıvada kohezyon > adezyon → damla küre kalır → I. yargı {if:s1|doğru|yanlış}. II. Suda cama yapışma > kohezyon → su yayılır → II. yargı {if:s2|doğru|yanlış}.", "III. Yağ suyu ıslatmaz (yapışma < kohezyon) → damla küreye yakın kalır → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Adhesion acts between molecules of different substances, cohesion between molecules of the same substance. If adhesion is greater the liquid wets the surface; if cohesion is greater the drop stays together.", "I. In mercury cohesion > adhesion → the drop stays round → statement I is {if:s1|true|false}. II. For water on glass adhesion > cohesion → water spreads → statement II is {if:s2|true|false}.", "III. Grease is not wetted by water (adhesion < cohesion) → the drop stays nearly round → statement III is {if:s3|true|false}."],
          de: ["Adhäsion wirkt zwischen Molekülen verschiedener Stoffe, Kohäsion zwischen Molekülen desselben Stoffes. Ist die Adhäsion größer, benetzt die Flüssigkeit die Fläche; ist die Kohäsion größer, bleibt der Tropfen zusammen.", "I. Bei Quecksilber Kohäsion > Adhäsion → der Tropfen bleibt rund → Aussage I ist {if:s1|richtig|falsch}. II. Bei Wasser auf Glas Adhäsion > Kohäsion → das Wasser breitet sich aus → Aussage II ist {if:s2|richtig|falsch}.", "III. Fett wird von Wasser nicht benetzt (Adhäsion < Kohäsion) → der Tropfen bleibt annähernd rund → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
    ],
  });

  // ---------- 4) Karışımların özkütlelerinin sıralanması ----------
  // d_karışım = (d_X · V_X + d_Y · V_Y) / (V_X + V_Y): X'in hacim ORANI belirler.
  // Yanılgılar: X'ten daha çok koyulan karışım daha yoğundur (V_X), kütlesi büyük olan daha yoğundur, hacmi büyük olan daha yoğundur.
  add({
    id: "fiz9-madde-karisim-ozkutle-siralama", level: 3,
    vars: {
      dX: { values: [1.2, 1.4, 1.6] }, dY: { values: [0.6, 0.8] },
      xK: { values: [10, 20, 30, 40, 50, 60] }, xL: { values: [10, 20, 30, 40, 50, 60] }, xM: { values: [10, 20, 30, 40, 50, 60] },
      yK: { values: [10, 20, 30, 40, 50, 60] }, yL: { values: [10, 20, 30, 40, 50, 60] }, yM: { values: [10, 20, 30, 40, 50, 60] },
      mK: "dX * xK + dY * yK", mL: "dX * xL + dY * yL", mM: "dX * xM + dY * yM",
      vK: "xK + yK", vL: "xL + yL", vM: "xM + yM",
      DK: "mK / vK", DL: "mL / vL", DM: "mM / vM",
    },
    where: [
      differs((x) => `D${x}`, (x) => `x${x}`),
      differs((x) => `D${x}`, (x) => `m${x}`),
      differs((x) => `D${x}`, (x) => `v${x}`),
      differs((x) => `x${x}`, (x) => `m${x}`),
    ],
    items: { K: "DK", L: "DL", M: "DM" },
    lures: [{ K: "xK", L: "xL", M: "xM" }, { K: "mK", L: "mL", M: "mM" }, { K: "vK", L: "vL", M: "vM" }],
    symbol: "d",
    text: T(
      "Özkütlesi {dX} g/cm³ olan X sıvısı ile özkütlesi {dY} g/cm³ olan Y sıvısı karışabilen sıvılardır. Bu sıvılardan tablodaki hacimlerde alınarak K, L ve M türdeş karışımları hazırlanıyor. Karışımların özkütleleri d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir? (Sıvılar karışınca toplam hacim değişmez.)",
      "Liquid X, of density {dX} g/cm³, and liquid Y, of density {dY} g/cm³, mix with each other. Homogeneous mixtures K, L and M are prepared using the volumes given in the table. How are the densities d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> of the mixtures related? (The total volume does not change on mixing.)",
      "Die Flüssigkeit X (Dichte {dX} g/cm³) und die Flüssigkeit Y (Dichte {dY} g/cm³) sind mischbar. Aus den in der Tabelle angegebenen Volumina werden die homogenen Mischungen K, L und M hergestellt. Wie verhalten sich die Dichten d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub> der Mischungen? (Beim Mischen ändert sich das Gesamtvolumen nicht.)",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 92);
      s.add(f.table(10, 6, [130, 62, 62, 62], 26, [
        [f.t({ tr: "Karışım", en: "Mixture", de: "Mischung" }), "K", "L", "M"],
        [f.t({ tr: "X hacmi (cm³)", en: "Volume of X (cm³)", de: "Volumen X (cm³)" }), f.n(v.xK), f.n(v.xL), f.n(v.xM)],
        [f.t({ tr: "Y hacmi (cm³)", en: "Volume of Y (cm³)", de: "Volumen Y (cm³)" }), f.n(v.yK), f.n(v.yL), f.n(v.yM)],
      ]));
      return s;
    },
    scenarios: [
      {},
      { // 2: kütlece karışımlar
        vars: {
          dX: { values: [1.2, 1.4, 1.6, 2] }, dY: { values: [0.6, 0.8] },
          gK: { values: [30, 60, 90, 120] }, gL: { values: [30, 60, 90, 120] }, gM: { values: [30, 60, 90, 120] },
          hK: { values: [30, 60, 90, 120] }, hL: { values: [30, 60, 90, 120] }, hM: { values: [30, 60, 90, 120] },
          tK: "gK + hK", tL: "gL + hL", tM: "gM + hM",
          vK: "gK / dX + hK / dY", vL: "gL / dX + hL / dY", vM: "gM / dX + hM / dY",
          DK: "tK / vK", DL: "tL / vL", DM: "tM / vM",
        },
        where: [...distinct(["DK", "DL", "DM"], 3), differs((x) => `D${x}`, (x) => `g${x}`), differs((x) => `D${x}`, (x) => `t${x}`), differs((x) => `D${x}`, (x) => `v${x}`)],
        items: { K: "DK", L: "DL", M: "DM" },
        lures: [{ K: "gK", L: "gL", M: "gM" }, { K: "tK", L: "tL", M: "tM" }, { K: "vK", L: "vL", M: "vM" }],
        symbol: "d",
        text: T(
          "Bir laborant, özkütleleri {dX} g/cm³ (X) ve {dY} g/cm³ (Y) olan iki karışabilen sıvıyı terazide tartarak, tabloda yazılı kütlelerle K, L ve M karışımlarını hazırlıyor. Karışımların özkütleleri d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir? (Sıvılar karışınca toplam hacim değişmez.)",
          "A lab technician weighs two miscible liquids, X ({dX} g/cm³) and Y ({dY} g/cm³), on a balance and prepares mixtures K, L and M with the masses written in the table. How are the densities d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> of the mixtures related? (The total volume does not change on mixing.)",
          "Ein Laborant wiegt zwei mischbare Flüssigkeiten, X ({dX} g/cm³) und Y ({dY} g/cm³), auf der Waage und stellt mit den in der Tabelle angegebenen Massen die Mischungen K, L und M her. Wie verhalten sich die Dichten d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub> der Mischungen? (Beim Mischen ändert sich das Gesamtvolumen nicht.)",
        ),
        figure: (v, f) => {
          const s = f.svg(330, 92);
          s.add(f.table(10, 6, [130, 62, 62, 62], 26, [
            [f.t({ tr: "Karışım", en: "Mixture", de: "Mischung" }), "K", "L", "M"],
            [f.t({ tr: "X kütlesi (g)", en: "Mass of X (g)", de: "Masse X (g)" }), f.n(v.gK), f.n(v.gL), f.n(v.gM)],
            [f.t({ tr: "Y kütlesi (g)", en: "Mass of Y (g)", de: "Masse Y (g)" }), f.n(v.hK), f.n(v.hL), f.n(v.hM)],
          ]));
          return s;
        },
        steps: {
          tr: ["Her karışımda hacim V = m<sub>X</sub> / d<sub>X</sub> + m<sub>Y</sub> / d<sub>Y</sub>, kütle m = m<sub>X</sub> + m<sub>Y</sub>.", "d<sub>K</sub> = {tK} / {vK:2} = {DK:3}, d<sub>L</sub> = {tL} / {vL:2} = {DL:3}, d<sub>M</sub> = {tM} / {vM:2} = {DM:3} g/cm³.", "Sıralama bu üç değerin karşılaştırılmasıdır; kütlece daha çok karışan sıvı karışımın özkütlesini kendi özkütlesine yaklaştırmaz, hacmi belirler."],
          en: ["For each mixture V = m<sub>X</sub> / ρ<sub>X</sub> + m<sub>Y</sub> / ρ<sub>Y</sub> and m = m<sub>X</sub> + m<sub>Y</sub>.", "ρ<sub>K</sub> = {tK} / {vK:2} = {DK:3}, ρ<sub>L</sub> = {tL} / {vL:2} = {DL:3}, ρ<sub>M</sub> = {tM} / {vM:2} = {DM:3} g/cm³.", "The order follows from comparing these three values; the masses alone do not decide it, the volumes do."],
          de: ["Für jede Mischung gilt V = m<sub>X</sub> / ρ<sub>X</sub> + m<sub>Y</sub> / ρ<sub>Y</sub> und m = m<sub>X</sub> + m<sub>Y</sub>.", "ρ<sub>K</sub> = {tK} / {vK:2} = {DK:3}, ρ<sub>L</sub> = {tL} / {vL:2} = {DL:3}, ρ<sub>M</sub> = {tM} / {vM:2} = {DM:3} g/cm³.", "Die Reihenfolge ergibt sich aus dem Vergleich dieser drei Werte; nicht die Massen allein, sondern die Volumina entscheiden."],
        },
      },
      { // 3: ölçü silindirlerinde gerçek sıvı çiftleri
        vars: {
          p: { values: [1, 2, 3] }, dX: "pick(p, 1.26, 1.26, 1)", dY: "pick(p, 1, 0.8, 0.8)",
          xK: { values: [10, 20, 30, 40, 50] }, xL: { values: [10, 20, 30, 40, 50] }, xM: { values: [10, 20, 30, 40, 50] },
          yK: { values: [10, 20, 30, 40, 50] }, yL: { values: [10, 20, 30, 40, 50] }, yM: { values: [10, 20, 30, 40, 50] },
          mK: "dX * xK + dY * yK", mL: "dX * xL + dY * yL", mM: "dX * xM + dY * yM",
          vK: "xK + yK", vL: "xL + yL", vM: "xM + yM", DK: "mK / vK", DL: "mL / vL", DM: "mM / vM",
        },
        where: [...distinct(["DK", "DL", "DM"], 3), differs((x) => `D${x}`, (x) => `x${x}`), differs((x) => `D${x}`, (x) => `m${x}`), differs((x) => `D${x}`, (x) => `v${x}`)],
        items: { K: "DK", L: "DL", M: "DM" },
        lures: [{ K: "xK", L: "xL", M: "xM" }, { K: "mK", L: "mL", M: "mM" }, { K: "vK", L: "vL", M: "vM" }],
        symbol: "d",
        text: T(
          "Bir öğrenci, X ({if:p == 3|su, d = 1 g/cm³|gliserin, d = 1,26 g/cm³}) ve Y ({if:p == 1|su, d = 1 g/cm³|etil alkol, d = 0,8 g/cm³}) sıvılarını üç ayrı ölçü silindirine şekildeki hacimlerde döküp karıştırarak K, L ve M karışımlarını hazırlıyor. Karışımların özkütleleri d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir? (Toplam hacim değişmez kabul edilir.)",
          "A student pours liquids X ({if:p == 3|water, ρ = 1 g/cm³|glycerine, ρ = 1.26 g/cm³}) and Y ({if:p == 1|water, ρ = 1 g/cm³|ethyl alcohol, ρ = 0.8 g/cm³}) into three measuring cylinders in the volumes shown and mixes them to make mixtures K, L and M. How are the densities d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> of the mixtures related? (The total volume is taken as unchanged.)",
          "Eine Schülerin gießt die Flüssigkeiten X ({if:p == 3|Wasser, ρ = 1 g/cm³|Glycerin, ρ = 1,26 g/cm³}) und Y ({if:p == 1|Wasser, ρ = 1 g/cm³|Ethanol, ρ = 0,8 g/cm³}) in den abgebildeten Volumina in drei Messzylinder und mischt sie zu den Mischungen K, L und M. Wie verhalten sich die Dichten d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub> der Mischungen? (Das Gesamtvolumen gilt als unverändert.)",
        ),
        figure: (v, f) => {
          const s = silSahne(f, 340, 100, ["K", "L", "M"].map((n, i) => ({ x: 36 + i * 106, kat: [{ v: v["x" + n], cls: "liq", et: "X" }, { v: v["y" + n], cls: "liq2", et: "Y" }], okuma: [{ v: v["x" + n], et: f.n(v["x" + n]), dy: 8 }, { v: v["x" + n] + v["y" + n], et: f.n(v["x" + n] + v["y" + n]), dy: -8 }] })), 36);
          ["K", "L", "M"].forEach((n, i) => s.add(f.text(36 + i * 106 + 18, 214, n, { cls: "b" })));
          return s;
        },
        steps: {
          tr: ["Her silindirde X hacmi alt, Y hacmi üst katmandır; kütle m = d<sub>X</sub>·V<sub>X</sub> + d<sub>Y</sub>·V<sub>Y</sub>, hacim V = V<sub>X</sub> + V<sub>Y</sub>.", "d<sub>K</sub> = {mK:2} / {vK} = {DK:3}, d<sub>L</sub> = {mL:2} / {vL} = {DL:3}, d<sub>M</sub> = {mM:2} / {vM} = {DM:3} g/cm³.", "Sıralama bu değerlerin karşılaştırılmasıdır; en çok hacimli ya da en çok kütleli karışım en yoğun olmak zorunda değildir."],
          en: ["In each cylinder X is the lower layer and Y the upper one; mass m = ρ<sub>X</sub>·V<sub>X</sub> + ρ<sub>Y</sub>·V<sub>Y</sub>, volume V = V<sub>X</sub> + V<sub>Y</sub>.", "ρ<sub>K</sub> = {mK:2} / {vK} = {DK:3}, ρ<sub>L</sub> = {mL:2} / {vL} = {DL:3}, ρ<sub>M</sub> = {mM:2} / {vM} = {DM:3} g/cm³.", "The order follows from comparing these values; the largest or heaviest mixture is not necessarily the densest."],
          de: ["In jedem Zylinder ist X die untere und Y die obere Schicht; Masse m = ρ<sub>X</sub>·V<sub>X</sub> + ρ<sub>Y</sub>·V<sub>Y</sub>, Volumen V = V<sub>X</sub> + V<sub>Y</sub>.", "ρ<sub>K</sub> = {mK:2} / {vK} = {DK:3}, ρ<sub>L</sub> = {mL:2} / {vL} = {DL:3}, ρ<sub>M</sub> = {mM:2} / {vM} = {DM:3} g/cm³.", "Die Reihenfolge ergibt sich aus dem Vergleich dieser Werte; die größte oder schwerste Mischung ist nicht zwingend die dichteste."],
        },
      },
      { // 4: üç sıvıdan ikişerli eşit hacim karışımlar
        vars: {
          dX: { values: [0.6, 0.8, 1, 1.2, 1.5, 2] }, dY: { values: [0.6, 0.8, 1, 1.2, 1.5, 2] }, dZ: { values: [0.6, 0.8, 1, 1.2, 1.5, 2] }, V: { values: [50, 100, 200] },
          DK: "(dX + dY) / 2", DL: "(dX + dZ) / 2", DM: "(dY + dZ) / 2",
          uK: "max(dX, dY)", uL: "max(dX, dZ)", uM: "max(dY, dZ)", wK: "min(dX, dY)", wL: "min(dX, dZ)", wM: "min(dY, dZ)", qK: "abs(dX - dY)", qL: "abs(dX - dZ)", qM: "abs(dY - dZ)",
        },
        where: ["dX != dY", "dY != dZ", "dX != dZ", ...distinct(["DK", "DL", "DM"], 3), differs((x) => `D${x}`, (x) => `u${x}`), differs((x) => `D${x}`, (x) => `w${x}`), differs((x) => `D${x}`, (x) => `q${x}`)],
        items: { K: "DK", L: "DL", M: "DM" },
        lures: [{ K: "uK", L: "uL", M: "uM" }, { K: "wK", L: "wL", M: "wM" }, { K: "qK", L: "qL", M: "qM" }],
        symbol: "d",
        text: T(
          "Karışabilen X, Y ve Z sıvılarının özkütleleri sırasıyla {dX}, {dY} ve {dZ} g/cm³'tür. Bu sıvılardan ikişer tanesi eşit hacimlerde ({V} cm³'er) karıştırılarak tablodaki K, L ve M karışımları hazırlanıyor. Karışımların özkütleleri d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir? (Toplam hacim değişmez.)",
          "The miscible liquids X, Y and Z have densities {dX}, {dY} and {dZ} g/cm³ respectively. Two of them at a time are mixed in equal volumes ({V} cm³ each) to make mixtures K, L and M of the table. How are the densities d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> of the mixtures related? (The total volume does not change.)",
          "Die mischbaren Flüssigkeiten X, Y und Z haben die Dichten {dX}, {dY} bzw. {dZ} g/cm³. Je zwei davon werden zu gleichen Volumina ({V} cm³ je Flüssigkeit) gemischt und ergeben die Mischungen K, L und M der Tabelle. Wie verhalten sich die Dichten d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub> der Mischungen? (Das Gesamtvolumen ändert sich nicht.)",
        ),
        figure: (v, f) => {
          const s = f.svg(330, 92);
          s.add(f.table(10, 6, [130, 62, 62, 62], 26, [
            [f.t({ tr: "Karışım", en: "Mixture", de: "Mischung" }), "K", "L", "M"],
            [f.t({ tr: "Karışan sıvılar", en: "Liquids mixed", de: "Gemischte" }), "X + Y", "X + Z", "Y + Z"],
            [f.t({ tr: "Her birinden (cm³)", en: "Each (cm³)", de: "Je (cm³)" }), f.n(v.V), f.n(v.V), f.n(v.V)],
          ]));
          return s;
        },
        steps: {
          tr: ["Eşit hacimde karışımın özkütlesi iki özkütlenin aritmetik ortalamasıdır: d = (d<sub>1</sub> + d<sub>2</sub>) / 2.", "d<sub>K</sub> = ({dX} + {dY}) / 2 = {DK:3}, d<sub>L</sub> = ({dX} + {dZ}) / 2 = {DL:3}, d<sub>M</sub> = ({dY} + {dZ}) / 2 = {DM:3} g/cm³.", "Karışımın özkütlesi, en yoğun ya da en az yoğun bileşenle değil, ikisinin ortalamasıyla belirlenir."],
          en: ["For equal volumes the density of the mixture is the arithmetic mean of the two densities: ρ = (ρ<sub>1</sub> + ρ<sub>2</sub>) / 2.", "ρ<sub>K</sub> = ({dX} + {dY}) / 2 = {DK:3}, ρ<sub>L</sub> = ({dX} + {dZ}) / 2 = {DL:3}, ρ<sub>M</sub> = ({dY} + {dZ}) / 2 = {DM:3} g/cm³.", "The density of the mixture is set by the mean of both, not by the densest or the least dense component alone."],
          de: ["Bei gleichen Volumina ist die Dichte der Mischung das arithmetische Mittel der beiden Dichten: ρ = (ρ<sub>1</sub> + ρ<sub>2</sub>) / 2.", "ρ<sub>K</sub> = ({dX} + {dY}) / 2 = {DK:3}, ρ<sub>L</sub> = ({dX} + {dZ}) / 2 = {DL:3}, ρ<sub>M</sub> = ({dY} + {dZ}) / 2 = {DM:3} g/cm³.", "Die Dichte der Mischung bestimmt das Mittel beider, nicht allein die dichteste oder am wenigsten dichte Komponente."],
        },
      },
      { // 5: hacimce yüzde ve toplam hacim
        vars: {
          dX: { values: [1.2, 1.4, 1.6, 2] }, dY: { values: [0.6, 0.8, 0.9] },
          pK: { values: [20, 30, 40, 50, 60, 70, 80] }, pL: { values: [20, 30, 40, 50, 60, 70, 80] }, pM: { values: [20, 30, 40, 50, 60, 70, 80] },
          vK: { values: [100, 200, 300, 400] }, vL: { values: [100, 200, 300, 400] }, vM: { values: [100, 200, 300, 400] },
          DK: "dY + (dX - dY) * pK / 100", DL: "dY + (dX - dY) * pL / 100", DM: "dY + (dX - dY) * pM / 100",
          mK: "DK * vK", mL: "DL * vL", mM: "DM * vM", rK: "100 - pK", rL: "100 - pL", rM: "100 - pM",
        },
        where: ["pK != pL", "pL != pM", "pK != pM", differs((x) => `D${x}`, (x) => `v${x}`), differs((x) => `D${x}`, (x) => `m${x}`), differs((x) => `D${x}`, (x) => `r${x}`)],
        items: { K: "DK", L: "DL", M: "DM" },
        lures: [{ K: "vK", L: "vL", M: "vM" }, { K: "mK", L: "mL", M: "mM" }, { K: "rK", L: "rL", M: "rM" }],
        symbol: "d",
        text: T(
          "Özkütlesi {dX} g/cm³ olan X sıvısı ile özkütlesi {dY} g/cm³ olan Y sıvısı karışabilen sıvılardır. Bu sıvılardan K, L ve M karışımları, tabloda verilen toplam hacimlerde ve X'in hacimce yüzdeleriyle hazırlanıyor. Karışımların özkütleleri d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir? (Toplam hacim değişmez.)",
          "Liquid X, of density {dX} g/cm³, and liquid Y, of density {dY} g/cm³, mix with each other. Mixtures K, L and M are prepared with the total volumes and the volume percentages of X given in the table. How are the densities d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> of the mixtures related? (The total volume does not change.)",
          "Die Flüssigkeit X (Dichte {dX} g/cm³) und die Flüssigkeit Y (Dichte {dY} g/cm³) sind mischbar. Die Mischungen K, L und M werden mit den in der Tabelle angegebenen Gesamtvolumina und Volumenprozenten von X hergestellt. Wie verhalten sich die Dichten d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub> der Mischungen? (Das Gesamtvolumen ändert sich nicht.)",
        ),
        figure: (v, f) => {
          const s = f.svg(330, 92);
          s.add(f.table(10, 6, [130, 62, 62, 62], 26, [
            [f.t({ tr: "Karışım", en: "Mixture", de: "Mischung" }), "K", "L", "M"],
            [f.t({ tr: "Toplam hacim (cm³)", en: "Total volume (cm³)", de: "Volumen ges. (cm³)" }), f.n(v.vK), f.n(v.vL), f.n(v.vM)],
            [f.t({ tr: "X'in hacim yüzdesi", en: "Volume % of X", de: "Volumen-% von X" }), "%" + f.n(v.pK), "%" + f.n(v.pL), "%" + f.n(v.pM)],
          ]));
          return s;
        },
        steps: {
          tr: ["Karışımın özkütlesi d = d<sub>Y</sub> + (d<sub>X</sub> − d<sub>Y</sub>) · p / 100; toplam hacim sonucu etkilemez, yalnız X'in hacim oranı belirler.", "d<sub>K</sub> = {DK:3}, d<sub>L</sub> = {DL:3}, d<sub>M</sub> = {DM:3} g/cm³ (d<sub>X</sub> > d<sub>Y</sub> olduğundan X'in oranı büyük olan daha yoğundur).", "(Toplam hacmi ya da kütlesi büyük olan karışım daha yoğun olmak zorunda değildir.)"],
          en: ["The density of the mixture is ρ = ρ<sub>Y</sub> + (ρ<sub>X</sub> − ρ<sub>Y</sub>) · p / 100; the total volume does not matter, only the volume fraction of X does.", "ρ<sub>K</sub> = {DK:3}, ρ<sub>L</sub> = {DL:3}, ρ<sub>M</sub> = {DM:3} g/cm³ (since ρ<sub>X</sub> > ρ<sub>Y</sub>, the mixture with the larger fraction of X is denser).", "(A mixture with a larger total volume or mass is not necessarily denser.)"],
          de: ["Die Dichte der Mischung ist ρ = ρ<sub>Y</sub> + (ρ<sub>X</sub> − ρ<sub>Y</sub>) · p / 100; das Gesamtvolumen spielt keine Rolle, nur der Volumenanteil von X.", "ρ<sub>K</sub> = {DK:3}, ρ<sub>L</sub> = {DL:3}, ρ<sub>M</sub> = {DM:3} g/cm³ (da ρ<sub>X</sub> > ρ<sub>Y</sub>, ist die Mischung mit dem größeren Anteil von X dichter).", "(Eine Mischung mit größerem Gesamtvolumen oder größerer Masse ist nicht zwingend dichter.)"],
        },
      },
    ],
  });

  // ---------- 5) Yazılı: taşırma kabıyla özkütle ölçümü ve maddeyi tanıma (kısmi puanlı) ----------
  const MAT = [
    T("Alüminyum (2,7 g/cm³)", "Aluminium (2.7 g/cm³)", "Aluminium (2,7 g/cm³)"),
    T("Demir (7,9 g/cm³)", "Iron (7.9 g/cm³)", "Eisen (7,9 g/cm³)"),
    T("Bakır (8,9 g/cm³)", "Copper (8.9 g/cm³)", "Kupfer (8,9 g/cm³)"),
    T("Kurşun (11,3 g/cm³)", "Lead (11.3 g/cm³)", "Blei (11,3 g/cm³)"),
  ];
  QB.add({
    id: "yazili-madde-tasirma-ozkutle",
    subject: "fizik", topic: "madde", grade: 9, level: 2,
    skills: ["hesap", "gerekce"],
    vars: {
      t: { min: 1, max: 4 },
      dm: "pick(t, 2.7, 7.9, 8.9, 11.3)",
      V: { values: [10, 12, 15, 20, 25, 30, 40] },
      m: "dm * V",
      V2: { values: [20, 30, 40, 50, 60, 80] },     // ikinci parçanın hacmi (cm³)
      M: "dm * V2",                                 // ikinci parçanın kütlesi (g)
      ev: { values: [2, 3, 4, 5] },                 // eksik taşan su (cm³)
    },
    where: [isInt("m * 10"), isInt("M * 10"), "V2 != V", "ev < V / 2"],
    text: T(
      "Bir öğrenci, düzgün biçimi olmayan metal bir parçanın hangi maddeden yapıldığını bulmak istiyor. Parçanın kütlesini eşit kollu terazide {m} g ölçüyor. Sonra parçayı ağzına kadar suyla dolu bir taşırma kabına yavaşça bırakıyor ve taşan suyu dereceli silindirde topluyor; silindirde {V} cm³ su birikiyor. Bazı metallerin özkütleleri şöyledir: alüminyum 2,7 g/cm³, demir 7,9 g/cm³, bakır 8,9 g/cm³, kurşun 11,3 g/cm³. Buna göre aşağıdaki soruları cevaplayınız.",
      "A student wants to find out what an irregularly shaped piece of metal is made of. She measures its mass on an equal-arm balance as {m} g. Then she gently lowers the piece into an overflow can filled to the brim with water and collects the overflowing water in a measuring cylinder; {V} cm³ of water collects in the cylinder. The densities of some metals are as follows: aluminium 2.7 g/cm³, iron 7.9 g/cm³, copper 8.9 g/cm³, lead 11.3 g/cm³. Answer the following questions.",
      "Eine Schülerin möchte herausfinden, aus welchem Stoff ein unregelmäßig geformtes Metallstück besteht. Sie bestimmt seine Masse mit einer Balkenwaage zu {m} g. Dann lässt sie das Stück vorsichtig in ein randvoll mit Wasser gefülltes Überlaufgefäß gleiten und fängt das überlaufende Wasser in einem Messzylinder auf; im Zylinder sammeln sich {V} cm³ Wasser. Dichten einiger Metalle: Aluminium 2,7 g/cm³, Eisen 7,9 g/cm³, Kupfer 8,9 g/cm³, Blei 11,3 g/cm³. Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "g/cm³", answer: "dm", decimals: 1,
        text: T("Metal parçanın özkütlesi kaç g/cm³'tür?", "What is the density of the metal piece, in g/cm³?", "Wie groß ist die Dichte des Metallstücks in g/cm³?"),
        partial: [{ points: 1, text: T("Taşan suyun hacminin parçanın hacmine eşit olduğunu belirtir.",
          "States that the volume of overflowing water equals the volume of the piece.",
          "Gibt an, dass das Volumen des übergelaufenen Wassers gleich dem Volumen des Stücks ist.") }],
        solution: T("Parça tamamen battığı için taşan su hacmi parçanın hacmidir: V = {V} cm³. d = m / V = {m} / {V} = {dm:1} g/cm³.",
          "Since the piece is fully submerged, the overflowing volume is the volume of the piece: V = {V} cm³. ρ = m / V = {m} / {V} = {dm:1} g/cm³.",
          "Da das Stück vollständig eintaucht, ist das übergelaufene Volumen sein Volumen: V = {V} cm³. ρ = m / V = {m} / {V} = {dm:1} g/cm³."),
      },
      {
        kind: "select", points: 2,
        text: T("Parça hangi metalden yapılmış olabilir?", "Which metal could the piece be made of?", "Aus welchem Metall könnte das Stück bestehen?"),
        options: MAT, answer: "t",
        solution: T("Özkütle ayırt edici bir özelliktir; ölçülen {dm:1} g/cm³ değeri tablodaki metallerden yalnız birininkine eşittir.",
          "Density is a characteristic property; the measured {dm:1} g/cm³ matches only one of the metals in the table.",
          "Die Dichte ist eine Stoffeigenschaft; der gemessene Wert {dm:1} g/cm³ passt nur zu einem Metall der Tabelle."),
      },
      {
        kind: "number", points: 2, unit: "cm³", answer: "V2", decimals: 0,
        text: T("Aynı metalden yapılmış {M} g kütleli başka bir parça aynı yöntemle ölçülürse dereceli silindirde kaç cm³ su birikir?",
          "If another piece of the same metal with a mass of {M} g is measured in the same way, how many cm³ of water will collect in the cylinder?",
          "Wird ein anderes Stück aus demselben Metall mit der Masse {M} g auf dieselbe Weise gemessen, wie viele cm³ Wasser sammeln sich im Zylinder?"),
        partial: [{ points: 1, text: T("Aynı maddenin özkütlesinin değişmediğini kullanır (V = m / d).",
          "Uses the fact that the density of the same material does not change (V = m / ρ).",
          "Nutzt, dass die Dichte desselben Stoffes gleich bleibt (V = m / ρ).") }],
        solution: T("Aynı metalin özkütlesi aynıdır: V = m / d = {M} / {dm:1} = {V2} cm³.",
          "The same metal has the same density: V = m / ρ = {M} / {dm:1} = {V2} cm³.",
          "Dasselbe Metall hat dieselbe Dichte: V = m / ρ = {M} / {dm:1} = {V2} cm³."),
      },
      {
        kind: "select", points: 2,
        text: T("Başka bir öğrenci aynı deneyi yaparken taşırma kabını ağzına kadar doldurmayı unutuyor; su seviyesi taşırma oluğunun biraz altında kalıyor ve silindirde {=V-ev} cm³ su birikiyor. Bu öğrencinin bulduğu özkütle, gerçek değere göre nasıldır?",
          "Another student doing the same experiment forgets to fill the overflow can to the brim; the water level is slightly below the spout, and {=V-ev} cm³ of water collects in the cylinder. How does the density this student finds compare with the true value?",
          "Ein anderer Schüler vergisst beim selben Versuch, das Überlaufgefäß randvoll zu füllen; der Wasserspiegel liegt etwas unter dem Ausguss, und im Zylinder sammeln sich {=V-ev} cm³ Wasser. Wie ist die von ihm bestimmte Dichte im Vergleich zum wahren Wert?"),
        options: [T("Daha büyüktür", "Greater", "Größer"), T("Daha küçüktür", "Smaller", "Kleiner"), T("Aynıdır", "The same", "Gleich")],
        answer: "1",
        solution: T("Önce kaptaki boşluk dolar, sonra su taşar; ölçülen hacim gerçek hacimden küçük çıkar ({=V-ev} < {V}). Kütle doğru ölçüldüğü için d = m / V büyük bulunur: {m} / {=V-ev} ≈ {=m/(V-ev):1} g/cm³ > {dm:1} g/cm³.",
          "First the empty space in the can fills up, then water overflows; the measured volume is smaller than the true volume ({=V-ev} < {V}). The mass is measured correctly, so ρ = m / V comes out too large: {m} / {=V-ev} ≈ {=m/(V-ev):1} g/cm³ > {dm:1} g/cm³.",
          "Zuerst füllt sich der freie Raum im Gefäß, dann läuft Wasser über; das gemessene Volumen ist kleiner als das wahre ({=V-ev} < {V}). Die Masse stimmt, also wird ρ = m / V zu groß: {m} / {=V-ev} ≈ {=m/(V-ev):1} g/cm³ > {dm:1} g/cm³."),
      },
      {
        kind: "text", points: 3,
        text: T("Parçanın hangi maddeden yapıldığını bulmak için neden kütle ya da hacim tek başına yeterli değildir de özkütle kullanılır? Açıklayınız.",
          "To identify what the piece is made of, why is mass or volume alone not enough, whereas density can be used? Explain.",
          "Warum reichen Masse oder Volumen allein nicht aus, um den Stoff des Stücks zu bestimmen, die Dichte aber schon? Erkläre."),
        model: T("Kütle ve hacim maddenin miktarına bağlıdır: aynı metalden büyük bir parçanın kütlesi de hacmi de büyüktür, farklı metallerden parçaların kütleleri eşit olabilir. Bu yüzden ayırt edici değildir. Özkütle (kütle / hacim) ise belirli sıcaklık ve basınçta bir madde için sabittir, miktara bağlı değildir; örneğin {M} g'lık parça için de {M} / {V2} = {dm:1} g/cm³ bulunur. Farklı maddelerin özkütleleri genellikle farklı olduğu için özkütle maddeyi tanımada kullanılır.",
          "Mass and volume depend on the amount of material: a large piece of a metal has both a larger mass and a larger volume, and pieces of different metals can have equal masses. So they are not characteristic. Density (mass / volume), however, is constant for a given substance at a given temperature and pressure and does not depend on the amount; for the {M} g piece too, {M} / {V2} = {dm:1} g/cm³. Since different substances usually have different densities, density is used to identify a substance.",
          "Masse und Volumen hängen von der Stoffmenge ab: Ein großes Stück eines Metalls hat größere Masse und größeres Volumen, und Stücke aus verschiedenen Metallen können gleich schwer sein. Sie sind daher keine Stoffeigenschaften. Die Dichte (Masse / Volumen) ist dagegen für einen Stoff bei gegebener Temperatur und gegebenem Druck konstant und hängt nicht von der Menge ab; auch für das {M}-g-Stück gilt {M} / {V2} = {dm:1} g/cm³. Da verschiedene Stoffe meist verschiedene Dichten haben, dient die Dichte zur Stoffbestimmung."),
        rubric: [
          { points: 1, text: T("Kütle ve hacmin madde miktarına bağlı olduğunu belirtir.",
            "States that mass and volume depend on the amount of material.",
            "Gibt an, dass Masse und Volumen von der Stoffmenge abhängen.") },
          { points: 1, text: T("Özkütlenin miktardan bağımsız, maddeye özgü olduğunu belirtir.",
            "States that density does not depend on the amount and is characteristic of the substance.",
            "Gibt an, dass die Dichte mengenunabhängig und stofftypisch ist.") },
          { points: 1, text: T("Sıcaklık/basınç koşulunu ya da örnekle (aynı metalden iki parça) gerekçelendirir.",
            "Justifies with the temperature/pressure condition or with an example (two pieces of the same metal).",
            "Begründet mit der Bedingung Temperatur/Druck oder mit einem Beispiel (zwei Stücke desselben Metalls).") },
        ],
      },
    ],
    scenarios: [
      {},
      { // 2: içi boş demir küre — ortalama özkütle ve boşluk hacmi
        vars: { V: { values: [60, 80, 100, 120, 150, 200] }, fr: { values: [0.2, 0.25, 0.4, 0.5] }, mm: "7.9 * V * (1 - fr)", Vb: "V * fr", dm: "mm / V", m: "mm", M: "mm", V2: "V" },
        where: [isInt("mm * 10"), isInt("Vb")],
        text: T(
          "Bir öğrenci, içi boş olabilecek bir demir kürenin kütlesini terazide {mm:1} g ölçüyor. Küreyi ağzına kadar suyla dolu bir taşırma kabına bırakıyor; küre batıyor ve kaptan {V} cm³ su taşıyor. (d<sub>demir</sub> = 7,9 g/cm³, d<sub>su</sub> = 1 g/cm³) Aşağıdaki soruları cevaplayınız.",
          "A student measures the mass of an iron sphere that may be hollow as {mm:1} g on a balance. She lowers the sphere into an overflow can filled to the brim with water; the sphere sinks and {V} cm³ of water overflows. (ρ<sub>iron</sub> = 7.9 g/cm³, ρ<sub>water</sub> = 1 g/cm³) Answer the following questions.",
          "Ein Schüler bestimmt die Masse einer möglicherweise hohlen Eisenkugel auf der Waage zu {mm:1} g. Er lässt die Kugel in ein randvoll mit Wasser gefülltes Überlaufgefäß sinken; die Kugel geht unter und {V} cm³ Wasser laufen über. (ρ<sub>Eisen</sub> = 7,9 g/cm³, ρ<sub>Wasser</sub> = 1 g/cm³) Beantworte die folgenden Fragen.",
        ),
        parts: [
          { kind: "number", points: 2, unit: "g/cm³", answer: "dm", decimals: 2,
            text: T("Kürenin ortalama özkütlesi kaç g/cm³'tür?", "What is the average density of the sphere in g/cm³?", "Wie groß ist die mittlere Dichte der Kugel in g/cm³?"),
            solution: T("Küre tamamen battığı için V = {V} cm³. d = m / V = {mm:1} / {V} = {dm:2} g/cm³.", "The sphere is fully submerged, so V = {V} cm³. ρ = m / V = {mm:1} / {V} = {dm:2} g/cm³.", "Die Kugel ist ganz eingetaucht, also V = {V} cm³. ρ = m / V = {mm:1} / {V} = {dm:2} g/cm³.") },
          { kind: "select", points: 2,
            text: T("Küre içi dolu demirden yapılmış olsaydı kütlesi {=7.9*V:1} g olurdu. Buna göre küre için ne söylenebilir?", "If the sphere were made of solid iron its mass would be {=7.9*V:1} g. What can be said about the sphere?", "Wäre die Kugel aus massivem Eisen, hätte sie die Masse {=7.9*V:1} g. Was lässt sich über die Kugel sagen?"),
            options: [T("İçi boştur", "It is hollow", "Sie ist hohl"), T("İçi doludur", "It is solid", "Sie ist massiv"), T("Daha yoğun bir metaldendir", "It is made of a denser metal", "Sie besteht aus einem dichteren Metall")], answer: "1",
            solution: T("Ölçülen kütle ({mm:1} g) aynı hacimdeki dolu demirin kütlesinden ({=7.9*V:1} g) küçüktür; ortalama özkütle ({dm:2}) demirin özkütlesinden (7,9) küçüktür → içinde boşluk vardır.", "The measured mass ({mm:1} g) is less than that of solid iron of the same volume ({=7.9*V:1} g); the average density ({dm:2}) is below that of iron (7.9) → there is a cavity.", "Die gemessene Masse ({mm:1} g) ist kleiner als die von massivem Eisen gleichen Volumens ({=7.9*V:1} g); die mittlere Dichte ({dm:2}) liegt unter der von Eisen (7,9) → es gibt einen Hohlraum.") },
          { kind: "number", points: 3, unit: "cm³", answer: "Vb", decimals: 0,
            text: T("Kürenin içindeki boşluğun hacmi kaç cm³'tür?", "What is the volume of the cavity inside the sphere in cm³?", "Wie groß ist das Volumen des Hohlraums in der Kugel in cm³?"),
            solution: T("Demirin hacmi {mm:1} / 7,9 = {=mm/7.9:0} cm³. Boşluk = {V} − {=mm/7.9:0} = {Vb:0} cm³.", "Volume of the iron {mm:1} / 7.9 = {=mm/7.9:0} cm³. Cavity = {V} − {=mm/7.9:0} = {Vb:0} cm³.", "Eisenvolumen {mm:1} / 7,9 = {=mm/7.9:0} cm³. Hohlraum = {V} − {=mm/7.9:0} = {Vb:0} cm³.") },
          { kind: "text", points: 3,
            text: T("Demirin özkütlesi sudan çok büyük olduğu hâlde demirden yapılmış büyük gemilerin yüzmesini özkütle kavramıyla açıklayınız.", "Although iron is much denser than water, explain with the idea of density why large ships made of iron float.", "Obwohl Eisen viel dichter als Wasser ist, erkläre mit dem Begriff der Dichte, warum große Schiffe aus Eisen schwimmen."),
            model: T("Gemi, demir levhalardan yapılmış ve içi büyük ölçüde hava dolu bir kaptır; geminin toplam hacmi demirin gerçek hacminden çok büyüktür. Ortalama özkütle = toplam kütle / toplam hacim olduğundan geminin ortalama özkütlesi suyunkinden küçük olur ve gemi yüzer. Bu soruda da küredeki boşluk ({Vb:0} cm³) ortalama özkütleyi {dm:2} g/cm³'e düşürmüştür.", "A ship is a vessel built of iron plates and filled largely with air; its total volume is far greater than the actual volume of the iron. Since average density = total mass / total volume, the ship's average density is less than that of water and it floats. In this question too the cavity in the sphere ({Vb:0} cm³) has lowered the average density to {dm:2} g/cm³.", "Ein Schiff ist ein Gefäß aus Eisenplatten, das großteils mit Luft gefüllt ist; sein Gesamtvolumen ist viel größer als das tatsächliche Eisenvolumen. Da mittlere Dichte = Gesamtmasse / Gesamtvolumen, ist die mittlere Dichte des Schiffs kleiner als die des Wassers, und es schwimmt. Auch hier hat der Hohlraum der Kugel ({Vb:0} cm³) die mittlere Dichte auf {dm:2} g/cm³ gesenkt."),
            rubric: [{ points: 1, text: T("Geminin içinin hava dolu olduğunu, toplam hacmin demir hacminden büyük olduğunu belirtir.", "States that the ship is filled with air and its total volume exceeds the iron's volume.", "Gibt an, dass das Schiff mit Luft gefüllt ist und sein Gesamtvolumen das Eisenvolumen übersteigt.") }, { points: 1, text: T("Ortalama özkütle = toplam kütle / toplam hacim bağıntısını kullanır.", "Uses average density = total mass / total volume.", "Nutzt mittlere Dichte = Gesamtmasse / Gesamtvolumen.") }, { points: 1, text: T("Ortalama özkütlenin sudan küçük olduğu için yüzdüğünü söyler.", "Says it floats because the average density is less than that of water.", "Sagt, dass es schwimmt, weil die mittlere Dichte kleiner als die des Wassers ist.") }] },
        ],
      },
      { // 3: yüzen tahta blok
        vars: { a: { values: [4, 5, 6, 8, 10] }, b: { values: [4, 5, 6, 8, 10] }, c: { values: [3, 4, 5, 6] }, dm: { values: [0.5, 0.6, 0.7, 0.8, 0.9] }, V: "a * b * c", m: "dm * V", pct: "100 * dm" },
        where: [isInt("m * 10"), "a != b"],
        text: T(
          "Bir öğrenci, boyutları {a} cm × {b} cm × {c} cm olan düzgün bir tahta bloğun kütlesini {m:1} g ölçüyor. Bloğu ağzına kadar suyla dolu bir taşırma kabına yavaşça bırakıyor; blok yüzüyor ve taşan su dereceli silindirde toplanıyor. (d<sub>su</sub> = 1 g/cm³) Aşağıdaki soruları cevaplayınız.",
          "A student measures the mass of a regular wooden block with dimensions {a} cm × {b} cm × {c} cm as {m:1} g. She gently lowers the block into an overflow can filled to the brim with water; the block floats and the overflowing water is collected in a measuring cylinder. (ρ<sub>water</sub> = 1 g/cm³) Answer the following questions.",
          "Ein Schüler bestimmt die Masse eines quaderförmigen Holzblocks mit den Maßen {a} cm × {b} cm × {c} cm zu {m:1} g. Er lässt den Block vorsichtig in ein randvoll mit Wasser gefülltes Überlaufgefäß gleiten; der Block schwimmt und das überlaufende Wasser wird im Messzylinder aufgefangen. (ρ<sub>Wasser</sub> = 1 g/cm³) Beantworte die folgenden Fragen.",
        ),
        parts: [
          { kind: "number", points: 2, unit: "g/cm³", answer: "dm", decimals: 1,
            text: T("Tahtanın özkütlesi kaç g/cm³'tür?", "What is the density of the wood in g/cm³?", "Wie groß ist die Dichte des Holzes in g/cm³?"),
            solution: T("V = {a} · {b} · {c} = {V} cm³. d = m / V = {m:1} / {V} = {dm:1} g/cm³.", "V = {a} · {b} · {c} = {V} cm³. ρ = m / V = {m:1} / {V} = {dm:1} g/cm³.", "V = {a} · {b} · {c} = {V} cm³. ρ = m / V = {m:1} / {V} = {dm:1} g/cm³.") },
          { kind: "number", points: 2, unit: "cm³", answer: "m", decimals: 1,
            text: T("Dereceli silindirde kaç cm³ su birikir?", "How many cm³ of water collect in the measuring cylinder?", "Wie viele cm³ Wasser sammeln sich im Messzylinder?"),
            solution: T("Yüzen cisim ağırlığı kadar sıvı yer değiştirir: taşan suyun kütlesi {m:1} g, hacmi {m:1} cm³ (blok hacmi {V} cm³ değildir).", "A floating body displaces its own weight of liquid: the overflowing water has a mass of {m:1} g, i.e. a volume of {m:1} cm³ (not the block's {V} cm³).", "Ein schwimmender Körper verdrängt Flüssigkeit von seinem Gewicht: das übergelaufene Wasser hat die Masse {m:1} g, also das Volumen {m:1} cm³ (nicht die {V} cm³ des Blocks).") },
          { kind: "number", points: 3, unit: "%", answer: "pct", decimals: 0,
            text: T("Bloğun hacminin yüzde kaçı su altında kalır?", "What percentage of the block's volume is under water?", "Wie viel Prozent des Blockvolumens liegen unter Wasser?"),
            solution: T("Su altındaki hacim = taşan su = {m:1} cm³. Oran = {m:1} / {V} · 100 = %{pct:0} (= d<sub>blok</sub> / d<sub>su</sub>).", "Submerged volume = overflowed water = {m:1} cm³. Fraction = {m:1} / {V} · 100 = {pct:0}% (= ρ<sub>block</sub> / ρ<sub>water</sub>).", "Eingetauchtes Volumen = übergelaufenes Wasser = {m:1} cm³. Anteil = {m:1} / {V} · 100 = {pct:0} % (= ρ<sub>Block</sub> / ρ<sub>Wasser</sub>).") },
          { kind: "text", points: 3,
            text: T("Bu deneyde taşan suyun hacmi neden bloğun hacmine eşit değildir? Açıklayınız.", "Why is the volume of the overflowing water in this experiment not equal to the volume of the block? Explain.", "Warum ist das Volumen des übergelaufenen Wassers in diesem Versuch nicht gleich dem Volumen des Blocks? Erkläre."),
            model: T("Taşan su, cismin batan kısmının hacmine eşittir. Blok yüzdüğü için yalnız bir kısmı suyun içindedir; üst kısmı su yüzeyinin üstünde kalır. Yüzme koşulunda kaldırma kuvveti cismin ağırlığına eşittir: taşan suyun ağırlığı {m:1} g'lık bloğun ağırlığına eşit olur, yani taşan su {m:1} cm³'tür; bloğun hacmi {V} cm³ olduğundan taşan su hacmi daha küçüktür.", "The overflowing water equals the volume of the submerged part of the body. Since the block floats, only part of it is in the water; the top stays above the surface. When floating the buoyant force equals the weight of the body: the weight of the overflowing water equals that of the {m:1} g block, i.e. {m:1} cm³; the block's volume is {V} cm³, so the overflow is smaller.", "Das übergelaufene Wasser entspricht dem Volumen des eingetauchten Teils. Da der Block schwimmt, ist nur ein Teil im Wasser; der obere Teil ragt heraus. Beim Schwimmen ist die Auftriebskraft gleich dem Gewicht des Körpers: das Gewicht des übergelaufenen Wassers gleicht dem des {m:1}-g-Blocks, also {m:1} cm³; das Blockvolumen beträgt {V} cm³, der Überlauf ist also kleiner."),
            rubric: [{ points: 1, text: T("Taşan suyun batan hacme eşit olduğunu belirtir.", "States that the overflow equals the submerged volume.", "Gibt an, dass der Überlauf dem eingetauchten Volumen entspricht.") }, { points: 1, text: T("Blok yüzdüğü için yalnız bir kısmının battığını söyler.", "Says that only part of the block is submerged because it floats.", "Sagt, dass nur ein Teil des Blocks eintaucht, weil er schwimmt.") }, { points: 1, text: T("Kaldırma kuvvetinin ağırlığa eşit olduğunu kullanır.", "Uses the buoyant force equalling the weight.", "Nutzt, dass die Auftriebskraft gleich dem Gewicht ist.") }] },
        ],
      },
      { // 4: iki parça birlikte — bakır + bilinmeyen metal
        vars: { t: { min: 1, max: 4 }, dm: "pick(t, 2.7, 7.9, 11.3, 2.7)", VK: { values: [10, 15, 20, 25] }, VL: { values: [10, 20, 30, 40] }, mK: "8.9 * VK", mL: "dm * VL", Vt: "VK + VL" },
        where: [isInt("mK * 10"), isInt("mL * 10"), "t != 4"],
        text: T(
          "Bir öğrenci, kütlesi {mK:1} g olan bakır bir parça (d = 8,9 g/cm³) ile kütlesi {mL:1} g olan bilinmeyen metalden L parçasını birlikte ağzına kadar suyla dolu bir taşırma kabına bırakıyor; iki parça da batıyor ve {Vt} cm³ su taşıyor. Bazı metallerin özkütleleri: alüminyum 2,7 g/cm³, demir 7,9 g/cm³, kurşun 11,3 g/cm³. Aşağıdaki soruları cevaplayınız.",
          "A student drops a copper piece of mass {mK:1} g (ρ = 8.9 g/cm³) and a piece L of an unknown metal of mass {mL:1} g together into an overflow can filled to the brim with water; both pieces sink and {Vt} cm³ of water overflows. Densities of some metals: aluminium 2.7 g/cm³, iron 7.9 g/cm³, lead 11.3 g/cm³. Answer the following questions.",
          "Ein Schüler lässt ein Kupferstück der Masse {mK:1} g (ρ = 8,9 g/cm³) und ein Stück L aus einem unbekannten Metall der Masse {mL:1} g zusammen in ein randvoll mit Wasser gefülltes Überlaufgefäß fallen; beide gehen unter und {Vt} cm³ Wasser laufen über. Dichten einiger Metalle: Aluminium 2,7 g/cm³, Eisen 7,9 g/cm³, Blei 11,3 g/cm³. Beantworte die folgenden Fragen.",
        ),
        parts: [
          { kind: "number", points: 2, unit: "cm³", answer: "VK", decimals: 0,
            text: T("Bakır parçanın hacmi kaç cm³'tür?", "What is the volume of the copper piece in cm³?", "Wie groß ist das Volumen des Kupferstücks in cm³?"),
            solution: T("V<sub>K</sub> = m / d = {mK:1} / 8,9 = {VK} cm³.", "V<sub>K</sub> = m / ρ = {mK:1} / 8.9 = {VK} cm³.", "V<sub>K</sub> = m / ρ = {mK:1} / 8,9 = {VK} cm³.") },
          { kind: "number", points: 3, unit: "g/cm³", answer: "dm", decimals: 1,
            text: T("L parçasının özkütlesi kaç g/cm³'tür?", "What is the density of piece L in g/cm³?", "Wie groß ist die Dichte des Stücks L in g/cm³?"),
            solution: T("Taşan su iki parçanın toplam hacmidir: V<sub>L</sub> = {Vt} − {VK} = {VL} cm³. d = {mL:1} / {VL} = {dm:1} g/cm³.", "The overflow is the total volume of both pieces: V<sub>L</sub> = {Vt} − {VK} = {VL} cm³. ρ = {mL:1} / {VL} = {dm:1} g/cm³.", "Der Überlauf ist das Gesamtvolumen beider Stücke: V<sub>L</sub> = {Vt} − {VK} = {VL} cm³. ρ = {mL:1} / {VL} = {dm:1} g/cm³.") },
          { kind: "select", points: 2,
            text: T("L parçası hangi metalden yapılmıştır?", "Which metal is piece L made of?", "Aus welchem Metall besteht Stück L?"),
            options: [T("Alüminyum", "Aluminium", "Aluminium"), T("Demir", "Iron", "Eisen"), T("Kurşun", "Lead", "Blei")], answer: "t",
            solution: T("Hesaplanan {dm:1} g/cm³ değeri tablodaki metallerden yalnız birine uyar.", "The calculated {dm:1} g/cm³ matches only one of the metals listed.", "Der berechnete Wert {dm:1} g/cm³ passt nur zu einem der genannten Metalle.") },
          { kind: "text", points: 3,
            text: T("Parçaları birlikte ölçmek yerine ayrı ayrı ölçmenin bu hesapta ne gibi bir avantajı vardır? Açıklayınız.", "What advantage would measuring the pieces separately have in this calculation? Explain.", "Welchen Vorteil hätte es in dieser Rechnung, die Stücke getrennt zu messen? Erkläre."),
            model: T("Ayrı ölçümde her parçanın taşan su hacmi doğrudan kendi hacmini verir; özkütle d = m / V ile hemen bulunur ve bakırın özkütlesi bilinmeden de doğrulanabilir. Birlikte ölçümde yalnız toplam hacim bilindiği için bir parçanın özkütlesinin önceden bilinmesi gerekir ({VK} cm³ bakır buna dayanır); bilgi eksik olsaydı iki bilinmeyen kalırdı.", "Measured separately, each piece's overflow gives its own volume directly; ρ = m / V follows at once, and even the copper's density can be checked. Measured together, only the total volume is known, so the density of one piece must be known beforehand (the {VK} cm³ of copper relies on it); without that two unknowns would remain.", "Bei getrennter Messung liefert der Überlauf jedes Stücks direkt sein Volumen; ρ = m / V folgt sofort, und sogar die Dichte des Kupfers lässt sich prüfen. Bei gemeinsamer Messung kennt man nur das Gesamtvolumen, daher muss die Dichte eines Stücks vorher bekannt sein (die {VK} cm³ Kupfer beruhen darauf); sonst blieben zwei Unbekannte."),
            rubric: [{ points: 1, text: T("Ayrı ölçümde her parçanın hacminin doğrudan bulunduğunu belirtir.", "States that separate measurement gives each volume directly.", "Gibt an, dass die getrennte Messung jedes Volumen direkt liefert.") }, { points: 1, text: T("Birlikte ölçümde yalnız toplam hacmin bilindiğini söyler.", "Says that only the total volume is known when measured together.", "Sagt, dass bei gemeinsamer Messung nur das Gesamtvolumen bekannt ist.") }, { points: 1, text: T("Bu nedenle bir parçanın özkütlesinin önceden bilinmesi gerektiğini açıklar.", "Explains that therefore the density of one piece must be known beforehand.", "Erklärt, dass deshalb die Dichte eines Stücks vorher bekannt sein muss.") }] },
        ],
      },
      { // 5: suda çözünen kristal — zeytinyağı ile ölçüm
        vars: { t: { min: 1, max: 4 }, dm: "pick(t, 1.6, 2.2, 2.7, 3.5)", V: { values: [10, 15, 20, 25, 30, 40] }, m: "dm * V", mt: "0.92 * V", ev: { values: [10, 15, 20] } },
        where: [isInt("m * 10"), isInt("mt * 100")],
        text: T(
          "Bir öğrenci, suda çözünen bir kristalin kütlesini {m:1} g ölçüyor. Kristal suda çözüneceği için ağzına kadar zeytinyağı (d = 0,92 g/cm³) dolu bir taşırma kabına bırakıyor; kristal yağın dibine batıyor ve taşan yağın kütlesi {mt:2} g ölçülüyor. Bazı kristallerin özkütleleri: şeker 1,6 g/cm³, tuz 2,2 g/cm³, mermer tozu 2,7 g/cm³, elmas 3,5 g/cm³. Aşağıdaki soruları cevaplayınız.",
          "A student measures the mass of a crystal that dissolves in water as {m:1} g. Because it would dissolve in water, she lowers it into an overflow can filled to the brim with olive oil (ρ = 0.92 g/cm³); the crystal sinks to the bottom of the oil and the overflowing oil has a mass of {mt:2} g. Densities of some crystals: sugar 1.6 g/cm³, salt 2.2 g/cm³, marble dust 2.7 g/cm³, diamond 3.5 g/cm³. Answer the following questions.",
          "Eine Schülerin bestimmt die Masse eines wasserlöslichen Kristalls zu {m:1} g. Da er sich in Wasser lösen würde, lässt sie ihn in ein randvoll mit Olivenöl (ρ = 0,92 g/cm³) gefülltes Überlaufgefäß sinken; der Kristall sinkt auf den Boden und das übergelaufene Öl hat die Masse {mt:2} g. Dichten einiger Kristalle: Zucker 1,6 g/cm³, Salz 2,2 g/cm³, Marmorstaub 2,7 g/cm³, Diamant 3,5 g/cm³. Beantworte die folgenden Fragen.",
        ),
        parts: [
          { kind: "number", points: 2, unit: "cm³", answer: "V", decimals: 0,
            text: T("Kristalin hacmi kaç cm³'tür?", "What is the volume of the crystal in cm³?", "Wie groß ist das Volumen des Kristalls in cm³?"),
            solution: T("Taşan yağın hacmi kristalin hacmidir: V = m / d = {mt:2} / 0,92 = {V} cm³.", "The volume of the overflowing oil is the volume of the crystal: V = m / ρ = {mt:2} / 0.92 = {V} cm³.", "Das Volumen des übergelaufenen Öls ist das Kristallvolumen: V = m / ρ = {mt:2} / 0,92 = {V} cm³.") },
          { kind: "number", points: 3, unit: "g/cm³", answer: "dm", decimals: 1,
            text: T("Kristalin özkütlesi kaç g/cm³'tür?", "What is the density of the crystal in g/cm³?", "Wie groß ist die Dichte des Kristalls in g/cm³?"),
            solution: T("d = m / V = {m:1} / {V} = {dm:1} g/cm³.", "ρ = m / V = {m:1} / {V} = {dm:1} g/cm³.", "ρ = m / V = {m:1} / {V} = {dm:1} g/cm³.") },
          { kind: "select", points: 2,
            text: T("Kristal hangi maddedir?", "Which substance is the crystal?", "Welcher Stoff ist der Kristall?"),
            options: [T("Şeker", "Sugar", "Zucker"), T("Tuz", "Salt", "Salz"), T("Mermer tozu", "Marble dust", "Marmorstaub"), T("Elmas", "Diamond", "Diamant")], answer: "t",
            solution: T("Özkütle ayırt edicidir; {dm:1} g/cm³ değeri tablodaki maddelerden yalnız birine uyar.", "Density is characteristic; {dm:1} g/cm³ matches only one of the listed substances.", "Die Dichte ist stofftypisch; {dm:1} g/cm³ passt nur zu einem der genannten Stoffe.") },
          { kind: "text", points: 3,
            text: T("Bu deneyde taşırma kabını neden suyla değil zeytinyağıyla doldurmak gerekir? Açıklayınız.", "Why does this experiment require filling the overflow can with olive oil rather than water? Explain.", "Warum muss das Überlaufgefäß in diesem Versuch mit Olivenöl statt mit Wasser gefüllt werden? Erkläre."),
            model: T("Kristal suda çözünür; çözünürse hacmi ve kütlesi değişir, taşan su cismin hacmini vermez ve ölçüm yanlış olur. Zeytinyağında çözünmez, ayrıca yağın özkütlesi ({mt:2} / {V} = 0,92 g/cm³) kristalinkinden ({dm:1} g/cm³) küçük olduğu için kristal yağda batar ve tamamen daldırılmış olur; taşan yağın hacmi kristalin hacmine eşittir.", "The crystal dissolves in water; if it dissolves its volume and mass change, the overflow no longer gives its volume and the measurement is wrong. It does not dissolve in olive oil, and since the oil's density ({mt:2} / {V} = 0.92 g/cm³) is less than the crystal's ({dm:1} g/cm³) the crystal sinks and is fully immersed; the volume of the overflowing oil equals the volume of the crystal.", "Der Kristall löst sich in Wasser; löst er sich auf, ändern sich Volumen und Masse, der Überlauf gibt nicht mehr sein Volumen an und die Messung ist falsch. In Olivenöl löst er sich nicht, und da die Dichte des Öls ({mt:2} / {V} = 0,92 g/cm³) kleiner als die des Kristalls ({dm:1} g/cm³) ist, sinkt er und ist vollständig eingetaucht; das Volumen des übergelaufenen Öls entspricht dem Kristallvolumen."),
            rubric: [{ points: 1, text: T("Kristalin suda çözüneceğini belirtir.", "States that the crystal would dissolve in water.", "Gibt an, dass sich der Kristall in Wasser lösen würde.") }, { points: 1, text: T("Çözünmenin hacim ölçümünü bozacağını söyler.", "Says that dissolving would spoil the volume measurement.", "Sagt, dass das Lösen die Volumenmessung verfälscht.") }, { points: 1, text: T("Yağın özkütlesinin küçük olduğunu, kristalin battığını ekler.", "Adds that the oil is less dense and the crystal sinks.", "Ergänzt, dass das Öl weniger dicht ist und der Kristall sinkt.") }] },
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-madde-heykelcik-altin-kutlesi": {
      tr: [
        "Taşan su heykelciğin hacmidir: V = {V} cm³. Altının kütlesi m<sub>A</sub>, {if:p == 1|bakırınki|{if:p == 2|gümüşünki|paladyumunki}} m<sub>B</sub> olsun.",
        "Kütle denklemi: m<sub>A</sub> + m<sub>B</sub> = {m}. Hacim denklemi: m<sub>A</sub> / 19 + m<sub>B</sub> / {dP} = {V}.",
        "İkinci denklemi {dP} ile çarpıp birinciden çıkar: m<sub>A</sub> − ({dP}/19) · m<sub>A</sub> = {m} − {dP} · {V} → ({=19-dP}/19) · m<sub>A</sub> = {=m-dP*V}.",
        "m<sub>A</sub> = {=m-dP*V} · 19 / {=19-dP} = {mA} g ({if:p == 1|bakır|{if:p == 2|gümüş|paladyum}}: {mC} g).",
        "Sağlama: altının hacmi {mA} / 19 = {VA} cm³, diğer metalinki {mC} / {dP} = {VC} cm³; toplam {V} cm³ ✓. (Sık hatalar: hacim oranını kütle oranı sanmak; 19/{=19-dP} çarpanını unutmak; diğer metalin kütlesini vermek.)",
      ],
      en: [
        "The overflowing water is the volume of the figurine: V = {V} cm³. Let the mass of gold be m<sub>G</sub> and that of the {if:p == 1|copper|{if:p == 2|silver|palladium}} m<sub>X</sub>.",
        "Mass equation: m<sub>G</sub> + m<sub>X</sub> = {m}. Volume equation: m<sub>G</sub> / 19 + m<sub>X</sub> / {dP} = {V}.",
        "Multiply the second equation by {dP} and subtract it from the first: m<sub>G</sub> − ({dP}/19) · m<sub>G</sub> = {m} − {dP} · {V} → ({=19-dP}/19) · m<sub>G</sub> = {=m-dP*V}.",
        "m<sub>G</sub> = {=m-dP*V} · 19 / {=19-dP} = {mA} g ({if:p == 1|copper|{if:p == 2|silver|palladium}}: {mC} g).",
        "Check: volume of gold {mA} / 19 = {VA} cm³, of the other metal {mC} / {dP} = {VC} cm³; total {V} cm³ ✓. (Common mistakes: taking the volume fraction as the mass fraction; forgetting the factor 19/{=19-dP}; giving the mass of the other metal.)",
      ],
      de: [
        "Das übergelaufene Wasser ist das Volumen der Figur: V = {V} cm³. Die Masse des Goldes sei m<sub>G</sub>, die des {if:p == 1|Kupfers|{if:p == 2|Silbers|Palladiums}} m<sub>X</sub>.",
        "Massengleichung: m<sub>G</sub> + m<sub>X</sub> = {m}. Volumengleichung: m<sub>G</sub> / 19 + m<sub>X</sub> / {dP} = {V}.",
        "Zweite Gleichung mit {dP} multiplizieren und von der ersten abziehen: m<sub>G</sub> − ({dP}/19) · m<sub>G</sub> = {m} − {dP} · {V} → ({=19-dP}/19) · m<sub>G</sub> = {=m-dP*V}.",
        "m<sub>G</sub> = {=m-dP*V} · 19 / {=19-dP} = {mA} g ({if:p == 1|Kupfer|{if:p == 2|Silber|Palladium}}: {mC} g).",
        "Probe: Volumen des Goldes {mA} / 19 = {VA} cm³, des anderen Metalls {mC} / {dP} = {VC} cm³; zusammen {V} cm³ ✓. (Häufige Fehler: den Volumenanteil für den Massenanteil halten; den Faktor 19/{=19-dP} vergessen; die Masse des anderen Metalls angeben.)",
      ],
    },
    "fiz9-madde-kap-sivi-grafik-ozkutle": {
      tr: [
        "V = 0 iken terazi {m0} g gösteriyor: bu, boş kabın kütlesidir. Grafiğin eğimi, eklenen sıvının kütlesinin hacmine oranıdır.",
        "0 → {V2} cm³ aralığında sıvının kütlesi: {m2} − {m0} = {=m2-m0} g.",
        "d = Δm / ΔV = {=m2-m0} / {V2} = {d:2} g/cm³. (Sağlama: 0 → {V1} cm³ aralığında ({m1} − {m0}) / {V1} = {=(m1-m0)/V1:2} g/cm³.)",
        "(Sık hatalar: toplam kütleyi hacme bölmek — kabın kütlesi de katılır; kütle ve hacim farklarını farklı aralıklardan almak; oranı ters kurmak.)",
      ],
      en: [
        "At V = 0 the balance reads {m0} g: this is the mass of the empty jug. The slope of the graph is the mass of added liquid divided by its volume.",
        "From 0 to {V2} cm³ the mass of the liquid is {m2} − {m0} = {=m2-m0} g.",
        "ρ = Δm / ΔV = {=m2-m0} / {V2} = {d:2} g/cm³. (Check: from 0 to {V1} cm³, ({m1} − {m0}) / {V1} = {=(m1-m0)/V1:2} g/cm³.)",
        "(Common mistakes: dividing the total mass by the volume — which includes the jug; taking the mass and volume differences over different intervals; inverting the ratio.)",
      ],
      de: [
        "Bei V = 0 zeigt die Waage {m0} g: das ist die Masse des leeren Bechers. Die Steigung des Graphen ist die Masse der zugegebenen Flüssigkeit pro Volumen.",
        "Von 0 bis {V2} cm³ beträgt die Masse der Flüssigkeit {m2} − {m0} = {=m2-m0} g.",
        "ρ = Δm / ΔV = {=m2-m0} / {V2} = {d:2} g/cm³. (Probe: von 0 bis {V1} cm³: ({m1} − {m0}) / {V1} = {=(m1-m0)/V1:2} g/cm³.)",
        "(Häufige Fehler: die Gesamtmasse durch das Volumen teilen — darin steckt der Becher; Massen- und Volumendifferenz aus verschiedenen Intervallen nehmen; den Quotienten umkehren.)",
      ],
    },
    "fiz9-madde-dayaniklilik-kilcallik-yargi": {
      tr: [
        "Dayanıklılık, cismin kesit alanının hacmine oranıyla orantılıdır. Kenarı a olan küpte a² / a³ = 1 / a; kenar büyüdükçe dayanıklılık azalır.",
        "I. " + chain("a1", ["Kenar {k} katına çıkınca 1 / a oranı 1/{k} katına iner", "Kenarı küçük küpün 1 / a oranı büyüktür; küçük cisim daha dayanıklıdır"]) + " → I. yargı {if:s1|doğru|yanlış}.",
        "II. " + chain("a2", ["Su camı ıslatır (yapışma > birbirini tutma); kılcal boruda yükselme, boru inceldikçe artar", "Cıva camı ıslatmaz (birbirini tutma > yapışma); kılcal boruda cıva seviyesi kaptakinden aşağıda kalır", "Kılcal borudaki yükselme boru inceldikçe artar; çap yarıya inince su daha yükseğe çıkar"]) + " → II. yargı {if:s2|doğru|yanlış}.",
        "III. " + chain("a3", ["Yapışma kuvveti birbirini tutma kuvvetinden büyük olduğunda sıvı yüzeyi çukur olur ve sıvı kılcal boruda yükselir", "Deterjan, su molekülleri arasındaki çekimi zayıflatır; yüzey gerilimi azalır", "Sıcaklık artınca moleküller arası çekimin etkisi azalır; yüzey gerilimi azalır"]) + " → III. yargı {if:s3|doğru|yanlış}.",
      ],
      en: [
        "Strength (durability) is proportional to the ratio of cross-sectional area to volume. For a cube of edge a: a² / a³ = 1 / a; the larger the edge, the smaller the strength.",
        "I. " + chain("a1", ["When the edge is multiplied by {k}, the ratio 1 / a becomes 1/{k} of its value", "The smaller cube has the larger ratio 1 / a; the smaller object is stronger"]) + " → statement I is {if:s1|true|false}.",
        "II. " + chain("a2", ["Water wets glass (adhesion > cohesion); the capillary rise increases as the tube gets narrower", "Mercury does not wet glass (cohesion > adhesion); the mercury level in the capillary stays below that in the dish", "Capillary rise increases as the tube gets narrower; with half the diameter the water rises higher"]) + " → statement II is {if:s2|true|false}.",
        "III. " + chain("a3", ["When adhesion is greater than cohesion the liquid surface is concave and the liquid rises in the capillary", "Detergent weakens the attraction between water molecules; the surface tension decreases", "As temperature rises, the effect of the intermolecular attraction weakens; the surface tension decreases"]) + " → statement III is {if:s3|true|false}.",
      ],
      de: [
        "Die Belastbarkeit ist proportional zum Verhältnis von Querschnittsfläche zu Volumen. Für einen Würfel mit Kante a: a² / a³ = 1 / a; je größer die Kante, desto kleiner die Belastbarkeit.",
        "I. " + chain("a1", ["Bei {k}-facher Kante sinkt das Verhältnis 1 / a auf 1/{k}", "Der kleinere Würfel hat das größere Verhältnis 1 / a; der kleinere Körper ist belastbarer"]) + " → Aussage I ist {if:s1|richtig|falsch}.",
        "II. " + chain("a2", ["Wasser benetzt Glas (Adhäsion > Kohäsion); der Kapillaranstieg wird größer, je enger das Rohr ist", "Quecksilber benetzt Glas nicht (Kohäsion > Adhäsion); der Quecksilberspiegel in der Kapillare bleibt unter dem in der Schale", "Der Kapillaranstieg wird größer, je enger das Rohr ist; bei halbem Durchmesser steigt das Wasser höher"]) + " → Aussage II ist {if:s2|richtig|falsch}.",
        "III. " + chain("a3", ["Ist die Adhäsion größer als die Kohäsion, ist die Oberfläche nach innen gewölbt und die Flüssigkeit steigt in der Kapillare", "Spülmittel schwächt die Anziehung zwischen den Wassermolekülen; die Oberflächenspannung nimmt ab", "Mit steigender Temperatur wird die Wirkung der zwischenmolekularen Anziehung schwächer; die Oberflächenspannung nimmt ab"]) + " → Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz9-madde-karisim-ozkutle-siralama": {
      tr: [
        "Karışımın özkütlesi = toplam kütle / toplam hacim. Özkütleyi, X'in miktarı değil karışımdaki hacim oranı belirler.",
        "K: ({dX} · {xK} + {dY} · {yK}) / ({xK} + {yK}) = {mK} / {vK} ≈ {DK:3} g/cm³.",
        "L: ({dX} · {xL} + {dY} · {yL}) / ({xL} + {yL}) = {mL} / {vL} ≈ {DL:3} g/cm³.",
        "M: ({dX} · {xM} + {dY} · {yM}) / ({xM} + {yM}) = {mM} / {vM} ≈ {DM:3} g/cm³.",
        "(Sık hatalar: X'ten çok koyulan karışımı daha yoğun sanmak; toplam kütleye ya da toplam hacme göre sıralamak.)",
      ],
      en: [
        "Density of a mixture = total mass / total volume. It is set by the volume fraction of X in the mixture, not by the amount of X.",
        "K: ({dX} · {xK} + {dY} · {yK}) / ({xK} + {yK}) = {mK} / {vK} ≈ {DK:3} g/cm³.",
        "L: ({dX} · {xL} + {dY} · {yL}) / ({xL} + {yL}) = {mL} / {vL} ≈ {DL:3} g/cm³.",
        "M: ({dX} · {xM} + {dY} · {yM}) / ({xM} + {yM}) = {mM} / {vM} ≈ {DM:3} g/cm³.",
        "(Common mistakes: thinking the mixture with more X is denser; ordering by total mass or total volume.)",
      ],
      de: [
        "Dichte einer Mischung = Gesamtmasse / Gesamtvolumen. Sie hängt vom Volumenanteil von X ab, nicht von der Menge an X.",
        "K: ({dX} · {xK} + {dY} · {yK}) / ({xK} + {yK}) = {mK} / {vK} ≈ {DK:3} g/cm³.",
        "L: ({dX} · {xL} + {dY} · {yL}) / ({xL} + {yL}) = {mL} / {vL} ≈ {DL:3} g/cm³.",
        "M: ({dX} · {xM} + {dY} · {yM}) / ({xM} + {yM}) = {mM} / {vM} ≈ {DM:3} g/cm³.",
        "(Häufige Fehler: die Mischung mit mehr X für dichter halten; nach Gesamtmasse oder Gesamtvolumen ordnen.)",
      ],
    },
  });
})();
