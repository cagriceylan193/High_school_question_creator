// FİZİK · Madde ve özellikleri — 3. çeşitlendirme turu (eski programda 9. sınıf; özkütle, karışımlar, dayanıklılık,
//   adezyon–kohezyon, kılcallık Maarif 2026 fizik programında yer almadığından _mufredat.js'te 0: yalnız TYT).
//   1) salamuraya eklenecek su (çok adımlı), 2) alkol–su karışımında hacim azalması ile özkütle (çok adımlı),
//   3) dereceli silindirde ıslak kumdan tanecik özkütlesi (çok adımlı), 4) iki sıvının kütle–hacim grafiğinden
//   karışım özkütlesi (grafikli, çok adımlı), 5) dereceli silindirde üst üste iki sıvı ve terazi (şekilli),
//   6) kılcal borularda seviye ve yüzey biçimi — adezyon/kohezyon yargıları (şekilli), 7) suyun donması ve
//   hal değişimi yargıları, 8) dereceli silindir okumalarından özkütle sıralaması, 9) karışıma sıvı ekleme /
//   karışımdan dökme: kütle–özkütle–hacim oranı (artar/azalır), 10) beton küp numunelerde dayanıklılık yazılısı.
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// Çeldiriciler e1…e4 değişkenlerinde tutulur; 'where' koşulları ekranda hepsinin birbirinden ve doğru cevaptan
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
  // Kütle–hacim grafiği (kurgu şekilleri): lines = [{d, V, m, et}] ortak ölçek; her doğru (0,0)'dan (V, m) noktasından geçer; ucunda ad etiketi
  const grafikSahne = (f, lines, ek) => {
    const s = f.svg(330, 210), g = { x: 60, y: 28, w: 190, h: 140 };
    const xmax = Math.max(...lines.map((l) => l.V)) * 1.3, ymax = Math.max(...lines.map((l) => l.m)) * 1.25;
    const X = (t) => g.x + (t / xmax) * g.w, Y = (m) => g.y + g.h - (m / ymax) * g.h;
    s.add(f.graph({ ...g, xmax, ymax, xticks: [...new Set(lines.map((l) => l.V))], yticks: [...new Set(lines.map((l) => l.m))], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "V (cm³)", yLabel: "m (g)", pts: [[0, 0], [0, 0]] }));
    for (const l of lines) {
      const t = Math.min(xmax * 0.95, (ymax * 0.95) / l.d);
      s.add(f.polyline([[X(0), Y(0)], [X(t), Y(l.d * t)]], "plot"), f.dot(X(l.V), Y(l.m)), f.text(X(t) + 6, Y(l.d * t) - 4, l.et, { a: "start", halo: true }));
    }
    if (ek) s.add(f.text(165, 202, ek, { cls: "mut" }));
    return s;
  };
  const WHITE = (x, y, w, h) => `<rect x="${Math.round(x * 10) / 10}" y="${Math.round(y * 10) / 10}" width="${Math.round(w * 10) / 10}" height="${Math.round(h * 10) / 10}" fill="#ffffff" stroke="none"/>`;
  // Kılcal boru sahnesi (kurgu şekilleri): items = [{r (1 çukur/yükselir, 0 tümsek/alçalır), rise (px, + yukarı / − aşağı), tw (boru kalınlığı px), cls, name}]
  const kilcalSahne = (f, items) => {
    const s = f.svg(340, 180), n = items.length, dw = n === 3 ? 100 : 130, gap = n === 3 ? 6 : 40, yTop = 96, H = 62, lv = 116;
    items.forEach((it, i) => {
      const x0 = 8 + i * (dw + gap), cx = x0 + dw / 2, tw = it.tw || 10, bot = lv + 26, top = lv - it.rise, r = it.r, a = tw / 2;
      s.add(f.vessel(x0, yTop, dw, H, yTop + H - lv, it.cls || "liq"), WHITE(cx - a, 18, tw, bot - 18),
        f.rect(cx - a, r ? top + 5 : top, tw, bot - (r ? top + 5 : top), it.cls || "liq"),
        r ? f.path(`M${cx - a},${top} L${cx - a},${top + 5} L${cx + a},${top + 5} L${cx + a},${top} Q${cx},${top + 10} ${cx - a},${top} Z`, it.cls || "liq") : f.path(`M${cx - a},${top} Q${cx},${top - 10} ${cx + a},${top} Z`, it.cls || "liq"),
        f.path(r ? `M${cx - a},${top} Q${cx},${top + 10} ${cx + a},${top}` : `M${cx - a},${top} Q${cx},${top - 10} ${cx + a},${top}`, "ln"),
        f.line(cx - a, 18, cx - a, bot), f.line(cx + a, 18, cx + a, bot), f.dashed(x0 + 8, lv, cx - a - 6, lv), f.text(cx, yTop + H + 12, it.name));
    });
    return s;
  };

  // ---------- 1) Salamuraya eklenecek su (çok adımlı) ----------
  // Kütle korunumu: dT·V1 + 1·Vw = dH·(V1 + Vw) → Vw = V1·(dT − dH) / (dH − 1)
  add({
    id: "fiz9-madde-salamura-su-ekleme", level: 3,
    vars: {
      k: { values: [1, 2, 3] },
      V1: { values: [200, 250, 300, 400, 500, 600, 750, 800, 1000] },
      dT: { values: [1.1, 1.12, 1.15, 1.16, 1.18, 1.2, 1.24] },
      dH: { values: [1.02, 1.04, 1.05, 1.06, 1.08, 1.1, 1.12] },
      Vw: "V1 * (dT - dH) / (dH - 1)",
      e1: "V1 * (dT - dH) / dH",              // eklenen suyun kütlesi unutuldu (kütle sabit sanıldı)
      e2: "V1 + Vw",                          // son hacim verildi
      e3: "V1 * (dH - 1) / (dT - dH)",        // oran ters kuruldu
      e4: "V1 * (dT - dH)",                   // (dH − 1) paydası unutuldu
    },
    where: ["dH < dT", isInt("Vw"), isInt("e4"), "Vw >= 40", "Vw <= 2500", "e3 >= 10", ...distinct(["Vw", "e1", "e2", "e3", "e4"], 0)],
    answer: "Vw", decimals: 0, unit: "cm³",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "{if:k == 1|Bir aşçı, turşu için hazırladığı salamuranın (tuzlu su) fazla tuzlu olduğunu fark ediyor.|{if:k == 2|Bir öğrenci, yumurta yüzdürme deneyi için hazırladığı tuzlu suyun çok yoğun olduğunu fark ediyor.|Bir balıkçı, balıkları saklamak için hazırladığı tuzlu suyu seyreltmek istiyor.}} Kapta özkütlesi {dT} g/cm³ olan {V1} cm³ tuzlu su var. Tuzlu suyun özkütlesini {dH} g/cm³ değerine düşürmek için kaba saf su (d<sub>su</sub> = 1 g/cm³) ekleniyor. Kaba kaç cm³ su eklenmelidir? (Karışınca toplam hacim değişmez; karışım türdeştir.)",
      "{if:k == 1|A cook notices that the brine (salt water) prepared for pickles is too salty.|{if:k == 2|A student notices that the salt water prepared for a floating-egg experiment is too dense.|A fisherman wants to dilute the salt water prepared for storing fish.}} The container holds {V1} cm³ of salt water of density {dT} g/cm³. To lower its density to {dH} g/cm³, pure water (ρ<sub>water</sub> = 1 g/cm³) is added. How many cm³ of water must be added? (The total volume does not change on mixing; the mixture is uniform.)",
      "{if:k == 1|Ein Koch bemerkt, dass die Salzlake für eingelegtes Gemüse zu salzig ist.|{if:k == 2|Eine Schülerin bemerkt, dass das Salzwasser für einen Versuch mit einem schwimmenden Ei zu dicht ist.|Ein Fischer möchte das Salzwasser verdünnen, in dem er Fische aufbewahrt.}} Im Gefäß sind {V1} cm³ Salzwasser der Dichte {dT} g/cm³. Um die Dichte auf {dH} g/cm³ zu senken, wird reines Wasser (ρ<sub>Wasser</sub> = 1 g/cm³) zugegeben. Wie viele cm³ Wasser müssen zugegeben werden? (Beim Mischen ändert sich das Gesamtvolumen nicht; die Mischung ist homogen.)",
    ),
    scenarios: [
      {},
      { // 2: yumurta deneyi — eklenen sudan sonra özkütle
        vars: {
          V1: { values: [200, 250, 300, 400, 500, 600, 800, 1000] }, Vw: { values: [100, 150, 200, 250, 300, 400, 500] }, dT: { values: [1.1, 1.12, 1.15, 1.18, 1.2, 1.24] },
          dH: "(dT * V1 + Vw) / (V1 + Vw)",
          e1: "(dT + 1) / 2", e2: "(dT * V1 + Vw) / V1", e3: "(dT * V1 + Vw) / Vw", e4: "dT * V1 / (V1 + Vw)",
        },
        where: [isInt("dH * 1000"), "dH > 1.0", ...distinct(["dH", "e1", "e2", "e3", "e4"], 3)],
        answer: "dH", decimals: 3, unit: "g/cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir öğrenci, yumurtanın yüzmesini incelemek için özkütlesi {dT} g/cm³ olan {V1} cm³ tuzlu suya {Vw} cm³ saf su (d = 1 g/cm³) ekleyip karıştırıyor. Karışımın özkütlesi kaç g/cm³ olur? (Sıvılar karışınca toplam hacim değişmez.)",
          "To study how an egg floats, a student adds {Vw} cm³ of pure water (ρ = 1 g/cm³) to {V1} cm³ of salt water of density {dT} g/cm³ and stirs. What is the density of the mixture in g/cm³? (The total volume does not change on mixing.)",
          "Um das Schwimmen eines Eies zu untersuchen, gibt eine Schülerin {Vw} cm³ reines Wasser (ρ = 1 g/cm³) zu {V1} cm³ Salzwasser der Dichte {dT} g/cm³ und rührt um. Wie groß ist die Dichte der Mischung in g/cm³? (Beim Mischen ändert sich das Gesamtvolumen nicht.)",
        ),
        steps: {
          tr: ["Tuzlu suyun kütlesi {dT} · {V1} = {=dT*V1:1} g; eklenen suyun kütlesi {Vw} g.", "Toplam kütle {=dT*V1+Vw:1} g, toplam hacim {=V1+Vw} cm³.", "d = {=dT*V1+Vw:1} / {=V1+Vw} = {dH:3} g/cm³. (Özkütleleri ortalamak, {e1:3}, yanlıştır; hacimler eşit değildir.)"],
          en: ["Mass of the salt water {dT} · {V1} = {=dT*V1:1} g; mass of the added water {Vw} g.", "Total mass {=dT*V1+Vw:1} g, total volume {=V1+Vw} cm³.", "ρ = {=dT*V1+Vw:1} / {=V1+Vw} = {dH:3} g/cm³. (Averaging the densities, {e1:3}, is wrong; the volumes are not equal.)"],
          de: ["Masse des Salzwassers {dT} · {V1} = {=dT*V1:1} g; Masse des zugegebenen Wassers {Vw} g.", "Gesamtmasse {=dT*V1+Vw:1} g, Gesamtvolumen {=V1+Vw} cm³.", "ρ = {=dT*V1+Vw:1} / {=V1+Vw} = {dH:3} g/cm³. (Die Dichten zu mitteln, {e1:3}, ist falsch; die Volumina sind nicht gleich.)"],
        },
      },
      { // 3: tuz ekleme — çözünürken hacim değişmez
        vars: {
          V1: { values: [500, 800, 1000, 1500, 2000] }, dT: { values: [1.02, 1.04, 1.05, 1.06, 1.08] }, dH: { values: [1.1, 1.12, 1.14, 1.15, 1.18, 1.2] },
          ms: "V1 * (dH - dT)",
          e1: "V1 * (dH - dT) / dH", e2: "V1 * (dH - 1)", e3: "V1 * (dH - dT) / (dH - 1)", e4: "V1 * (dH - dT) * dT",
        },
        where: ["dH > dT + 0.03", isInt("ms"), ...distinct(["ms", "e1", "e2", "e3", "e4"], 0)],
        answer: "ms", decimals: 0, unit: "g", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir öğrenci, yumurtayı yüzdürmek için özkütlesi {dT} g/cm³ olan {V1} cm³ tuzlu suyun özkütlesini {dH} g/cm³'e çıkarmak istiyor. Bunun için kaba kaç g tuz eklemelidir? (Tuz çözünürken toplam hacim değişmez kabul edilir.)",
          "To make an egg float, a student wants to raise the density of {V1} cm³ of salt water of density {dT} g/cm³ to {dH} g/cm³. How many grams of salt must be added? (The total volume is taken as unchanged when the salt dissolves.)",
          "Damit ein Ei schwimmt, will eine Schülerin die Dichte von {V1} cm³ Salzwasser der Dichte {dT} g/cm³ auf {dH} g/cm³ erhöhen. Wie viel Gramm Salz müssen zugegeben werden? (Beim Lösen des Salzes bleibt das Gesamtvolumen unverändert.)",
        ),
        steps: {
          tr: ["Hacim değişmez: V = {V1} cm³. Hedef kütle d<sub>H</sub> · V = {dH} · {V1} = {=dH*V1:1} g.", "Başlangıç kütlesi {dT} · {V1} = {=dT*V1:1} g.", "Eklenecek tuz = {=dH*V1:1} − {=dT*V1:1} = {ms:0} g."],
          en: ["The volume does not change: V = {V1} cm³. Target mass ρ<sub>H</sub> · V = {dH} · {V1} = {=dH*V1:1} g.", "Initial mass {dT} · {V1} = {=dT*V1:1} g.", "Salt to add = {=dH*V1:1} − {=dT*V1:1} = {ms:0} g."],
          de: ["Das Volumen bleibt gleich: V = {V1} cm³. Zielmasse ρ<sub>H</sub> · V = {dH} · {V1} = {=dH*V1:1} g.", "Anfangsmasse {dT} · {V1} = {=dT*V1:1} g.", "Zuzugebendes Salz = {=dH*V1:1} − {=dT*V1:1} = {ms:0} g."],
        },
      },
      { // 4: buharlaştırma ile yoğunlaştırma
        vars: {
          V1: { values: [500, 800, 1000, 1500, 2000] }, dT: { values: [1.02, 1.04, 1.05, 1.06, 1.08] }, dH: { values: [1.1, 1.12, 1.15, 1.2, 1.25] },
          Ve: "V1 * (dH - dT) / (dH - 1)", Vf: "V1 - Ve",
          e1: "V1 * (dH - dT)", e2: "V1 * (dH - dT) / dH", e3: "Vf", e4: "V1 * (dH - dT) / dT",
        },
        where: ["dH > dT + 0.03", isInt("Ve"), "Ve >= 50", ...distinct(["Ve", "e1", "e2", "e3", "e4"], 0)],
        answer: "Ve", decimals: 0, unit: "cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir tuzlada özkütlesi {dT} g/cm³ olan {V1} cm³ deniz suyu güneşte bekletilerek özkütlesi {dH} g/cm³ olana kadar buharlaştırılıyor (tuz buharlaşmaz, d<sub>su</sub> = 1 g/cm³; çözünmüş tuzun hacmi ihmal edilir). Kaç cm³ su buharlaşmıştır?",
          "In a saltern, {V1} cm³ of sea water of density {dT} g/cm³ is left in the sun until its density reaches {dH} g/cm³ (the salt does not evaporate, ρ<sub>water</sub> = 1 g/cm³; the volume of the dissolved salt is neglected). How many cm³ of water have evaporated?",
          "In einer Saline wird {V1} cm³ Meerwasser der Dichte {dT} g/cm³ in der Sonne gelassen, bis seine Dichte {dH} g/cm³ erreicht (das Salz verdunstet nicht, ρ<sub>Wasser</sub> = 1 g/cm³; das Volumen des gelösten Salzes wird vernachlässigt). Wie viel cm³ Wasser sind verdunstet?",
        ),
        steps: {
          tr: ["Tuz kütlesi değişmez: tuz = {dT}·{V1} − {V1} = {=(dT-1)*V1:1} g (sudan arta kalan).", "Son hacim V<sub>f</sub> için {dH}·V<sub>f</sub> − V<sub>f</sub> = {=(dT-1)*V1:1} → V<sub>f</sub> = {=(dT-1)*V1:1} / {=dH-1:2} = {Vf:0} cm³.", "Buharlaşan su = {V1} − {Vf:0} = {Ve:0} cm³."],
          en: ["The mass of salt does not change: salt = {dT}·{V1} − {V1} = {=(dT-1)*V1:1} g (what exceeds the water).", "For the final volume V<sub>f</sub>: {dH}·V<sub>f</sub> − V<sub>f</sub> = {=(dT-1)*V1:1} → V<sub>f</sub> = {=(dT-1)*V1:1} / {=dH-1:2} = {Vf:0} cm³.", "Evaporated water = {V1} − {Vf:0} = {Ve:0} cm³."],
          de: ["Die Salzmasse bleibt gleich: Salz = {dT}·{V1} − {V1} = {=(dT-1)*V1:1} g (der Überschuss gegenüber Wasser).", "Für das Endvolumen V<sub>f</sub>: {dH}·V<sub>f</sub> − V<sub>f</sub> = {=(dT-1)*V1:1} → V<sub>f</sub> = {=(dT-1)*V1:1} / {=dH-1:2} = {Vf:0} cm³.", "Verdunstetes Wasser = {V1} − {Vf:0} = {Ve:0} cm³."],
        },
      },
      { // 5: iki tuzlu suyu karıştırma
        vars: {
          V1: { values: [200, 300, 400, 500, 600, 800] }, dT: { values: [1.12, 1.16, 1.2, 1.24] }, dB: { values: [1, 1.02, 1.04, 1.06] }, dH: { values: [1.06, 1.08, 1.1, 1.12, 1.14] },
          Vb: "V1 * (dT - dH) / (dH - dB)",
          e1: "V1 * (dH - dB) / (dT - dH)", e2: "V1 * (dT - dH)", e3: "V1 * (dT - dH) / dH", e4: "V1 * (dT - dB) / (dH - dB)",
        },
        where: ["dB < dH - 0.01", "dH < dT - 0.01", isInt("Vb"), "Vb >= 50", "Vb <= 2000", ...distinct(["Vb", "e1", "e2", "e3", "e4"], 0)],
        answer: "Vb", decimals: 0, unit: "cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir turşucu, özkütlesi {dT} g/cm³ olan {V1} cm³ salamurayı, özkütlesi {dB} g/cm³ olan daha seyrek tuzlu suyla karıştırarak özkütlesi {dH} g/cm³ olan salamura elde etmek istiyor. Seyrek tuzlu sudan kaç cm³ kullanmalıdır? (Toplam hacim değişmez.)",
          "A pickle maker wants to mix {V1} cm³ of brine of density {dT} g/cm³ with weaker salt water of density {dB} g/cm³ to obtain brine of density {dH} g/cm³. How many cm³ of the weaker salt water must be used? (The total volume does not change.)",
          "Ein Gemüsekonservierer will {V1} cm³ Salzlake der Dichte {dT} g/cm³ mit schwächerem Salzwasser der Dichte {dB} g/cm³ mischen, um Lake der Dichte {dH} g/cm³ zu erhalten. Wie viel cm³ des schwächeren Salzwassers muss er verwenden? (Das Gesamtvolumen ändert sich nicht.)",
        ),
        steps: {
          tr: ["Kütle korunur: {dT}·{V1} + {dB}·V = {dH}·({V1} + V).", "{=dT*V1:1} − {=dH*V1:1} = V·({dH} − {dB}) → {=V1*(dT-dH):1} = V · {=dH-dB:2}.", "V = {=V1*(dT-dH):1} / {=dH-dB:2} = {Vb:0} cm³."],
          en: ["Mass is conserved: {dT}·{V1} + {dB}·V = {dH}·({V1} + V).", "{=dT*V1:1} − {=dH*V1:1} = V·({dH} − {dB}) → {=V1*(dT-dH):1} = V · {=dH-dB:2}.", "V = {=V1*(dT-dH):1} / {=dH-dB:2} = {Vb:0} cm³."],
          de: ["Die Masse bleibt erhalten: {dT}·{V1} + {dB}·V = {dH}·({V1} + V).", "{=dT*V1:1} − {=dH*V1:1} = V·({dH} − {dB}) → {=V1*(dT-dH):1} = V · {=dH-dB:2}.", "V = {=V1*(dT-dH):1} / {=dH-dB:2} = {Vb:0} cm³."],
        },
      },
    ],
  });

  // ---------- 2) Alkol–su karışımında hacim azalması (çok adımlı) ----------
  // V_alkol = m_a / 0,8; V_karışım = (V_alkol + V_su)·(1 − c/100); d = (m_a + V_su) / V_karışım
  add({
    id: "fiz9-madde-alkol-su-hacim-azalmasi", level: 3,
    vars: {
      ma: { values: [40, 60, 80, 100, 120, 160, 200, 240] },
      Vs: { values: [50, 60, 80, 100, 120, 150, 200, 250] },
      c: { values: [2, 2.5, 3, 3.5, 4] },
      Va: "ma / 0.8", V0: "Va + Vs", Vk: "V0 * (1 - c / 100)", M: "ma + Vs",
      dk: "M / Vk",
      e1: "M / V0",                                   // hacim azalması ihmal edildi
      e2: "M / (V0 * (1 + c / 100))",                 // hacim artıyor sanıldı
      e3: "M / ((ma + Vs) * (1 - c / 100))",          // alkolün kütlesi hacim sanıldı
      e4: "(0.8 * ma + Vs) / (ma + Vs)",              // özkütleler kütleyle ağırlıklandırıldı
    },
    where: [...distinct(["dk", "e1", "e2", "e3", "e4"], 3)],
    answer: "dk", decimals: 3, unit: "g/cm³",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Etil alkol ile su karıştırıldığında küçük su molekülleri alkol moleküllerinin arasındaki boşluklara yerleştiği için karışımın hacmi, karıştırılan sıvıların hacimleri toplamından biraz küçük olur. Bir öğrenci {ma} g etil alkol ile {Vs} cm³ suyu karıştırıyor ve karışımın hacminin, alkol ile suyun ayrı ayrı hacimleri toplamından %{c} daha az olduğunu ölçüyor. Buna göre karışımın özkütlesi yaklaşık kaç g/cm³'tür? (d<sub>alkol</sub> = 0,8 g/cm³, d<sub>su</sub> = 1 g/cm³)",
      "When ethyl alcohol and water are mixed, the small water molecules fit into the gaps between the alcohol molecules, so the volume of the mixture is slightly less than the sum of the volumes mixed. A student mixes {ma} g of ethyl alcohol with {Vs} cm³ of water and measures that the volume of the mixture is {c}% less than the sum of the separate volumes of alcohol and water. What, approximately, is the density of the mixture in g/cm³? (ρ<sub>alcohol</sub> = 0.8 g/cm³, ρ<sub>water</sub> = 1 g/cm³)",
      "Mischt man Ethanol und Wasser, lagern sich die kleinen Wassermoleküle in die Lücken zwischen den Alkoholmolekülen ein; das Volumen der Mischung ist daher etwas kleiner als die Summe der gemischten Volumina. Eine Schülerin mischt {ma} g Ethanol mit {Vs} cm³ Wasser und misst, dass das Volumen der Mischung um {c} % kleiner ist als die Summe der Einzelvolumina von Alkohol und Wasser. Wie groß ist die Dichte der Mischung ungefähr in g/cm³? (ρ<sub>Alkohol</sub> = 0,8 g/cm³, ρ<sub>Wasser</sub> = 1 g/cm³)",
    ),
    scenarios: [
      {},
      { // 2: ters — ölçülen karışım hacminden yüzde azalma
        vars: {
          ma: { values: [40, 60, 80, 100, 120, 160, 200, 240] }, Vs: { values: [50, 60, 80, 100, 120, 150, 200, 250] },
          c: { values: [2, 2.5, 3, 3.5, 4] },
          Va: "ma / 0.8", V0: "Va + Vs", Vk: "V0 * (1 - c / 100)",
          e1: "100 * (V0 - Vk) / Vk", e2: "V0 - Vk", e3: "100 * (V0 - Vk) / Vs", e4: "100 * Vk / V0",
        },
        where: [isInt("Vk * 10"), ...distinct(["c", "e1", "e2", "e3", "e4"], 1)],
        answer: "c", decimals: 1, unit: "%", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir laboratuvarda {ma} g etil alkol (d = 0,8 g/cm³) ile {Vs} cm³ su aynı beherde karıştırılıyor. Karışım dereceli silindire aktarıldığında hacmi {Vk:1} cm³ okunuyor. Buna göre karışımın hacmi, alkol ve suyun ayrı hacimleri toplamından yüzde kaç azalmıştır? (d<sub>su</sub> = 1 g/cm³)",
          "In a laboratory, {ma} g of ethyl alcohol (ρ = 0.8 g/cm³) is mixed with {Vs} cm³ of water in a beaker. Poured into a graduated cylinder, the mixture reads {Vk:1} cm³. By what percentage is the volume of the mixture smaller than the sum of the separate volumes of alcohol and water? (ρ<sub>water</sub> = 1 g/cm³)",
          "In einem Labor werden {ma} g Ethanol (ρ = 0,8 g/cm³) und {Vs} cm³ Wasser in einem Becherglas gemischt. Im Messzylinder liest man für die Mischung {Vk:1} cm³ ab. Um wie viel Prozent ist das Volumen der Mischung kleiner als die Summe der Einzelvolumina von Alkohol und Wasser? (ρ<sub>Wasser</sub> = 1 g/cm³)",
        ),
        steps: {
          tr: ["Alkolün hacmi {ma} / 0,8 = {Va:0} cm³; hacimler toplamı {Va:0} + {Vs} = {V0:0} cm³.", "Azalma {V0:0} − {Vk:1} = {e2:1} cm³.", "Yüzde azalma = {e2:1} / {V0:0} · 100 = %{c:1}. (Payda ayrı hacimler toplamıdır; {Vk:1} değil.)"],
          en: ["Alcohol volume {ma} / 0.8 = {Va:0} cm³; sum of volumes {Va:0} + {Vs} = {V0:0} cm³.", "Decrease {V0:0} − {Vk:1} = {e2:1} cm³.", "Percentage decrease = {e2:1} / {V0:0} · 100 = {c:1}%. (The denominator is the sum of the separate volumes, not {Vk:1}.)"],
          de: ["Alkoholvolumen {ma} / 0,8 = {Va:0} cm³; Summe der Volumina {Va:0} + {Vs} = {V0:0} cm³.", "Abnahme {V0:0} − {Vk:1} = {e2:1} cm³.", "Prozentuale Abnahme = {e2:1} / {V0:0} · 100 = {c:1} %. (Bezugsgröße ist die Summe der Einzelvolumina, nicht {Vk:1}.)"],
        },
      },
      { // 3: dezenfektan — hacimler ve ölçülen son hacimden özkütle
        vars: {
          Va: { values: [100, 150, 200, 250, 300, 400] }, Vw: { values: [100, 150, 200, 250, 300] }, c: { values: [2, 2.5, 3, 3.5, 4] },
          V0: "Va + Vw", Vk: "V0 * (1 - c / 100)", M: "0.8 * Va + Vw", dk: "M / Vk",
          e1: "M / V0", e2: "(0.8 + 1) / 2", e3: "(Va + Vw) / Vk", e4: "(Va + 0.8 * Vw) / Vk",
        },
        where: [isInt("Vk * 10"), "Va != Vw", ...distinct(["dk", "e1", "e2", "e3", "e4"], 3)],
        answer: "dk", decimals: 3, unit: "g/cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir eczacı el dezenfektanı hazırlamak için {Va} cm³ etil alkol (d = 0,8 g/cm³) ile {Vw} cm³ saf su (d = 1 g/cm³) karıştırıyor. Dereceli kapta karışımın hacmini {Vk:1} cm³ okuyor. Karışımın özkütlesi yaklaşık kaç g/cm³'tür?",
          "A pharmacist prepares a hand sanitiser by mixing {Va} cm³ of ethyl alcohol (ρ = 0.8 g/cm³) with {Vw} cm³ of pure water (ρ = 1 g/cm³). In a graduated vessel the mixture reads {Vk:1} cm³. What, approximately, is the density of the mixture in g/cm³?",
          "Eine Apothekerin stellt ein Händedesinfektionsmittel her und mischt {Va} cm³ Ethanol (ρ = 0,8 g/cm³) mit {Vw} cm³ reinem Wasser (ρ = 1 g/cm³). Im Messgefäß liest sie für die Mischung {Vk:1} cm³ ab. Wie groß ist die Dichte der Mischung ungefähr in g/cm³?",
        ),
        steps: {
          tr: ["Alkolün kütlesi 0,8 · {Va} = {=0.8*Va} g; suyun kütlesi {Vw} g; toplam kütle {M:1} g.", "Hacim toplamı {V0} cm³ değil, ölçülen {Vk:1} cm³ alınır (karışınca hacim azalır).", "d = {M:1} / {Vk:1} ≈ {dk:3} g/cm³. ({V0} cm³ kullanılsaydı {e1:3} bulunurdu.)"],
          en: ["Mass of alcohol 0.8 · {Va} = {=0.8*Va} g; mass of water {Vw} g; total mass {M:1} g.", "Use the measured {Vk:1} cm³, not the sum {V0} cm³ (the volume shrinks on mixing).", "ρ = {M:1} / {Vk:1} ≈ {dk:3} g/cm³. (Using {V0} cm³ would give {e1:3}.)"],
          de: ["Masse des Alkohols 0,8 · {Va} = {=0.8*Va} g; Masse des Wassers {Vw} g; Gesamtmasse {M:1} g.", "Man nimmt das gemessene Volumen {Vk:1} cm³, nicht die Summe {V0} cm³ (das Volumen schrumpft beim Mischen).", "ρ = {M:1} / {Vk:1} ≈ {dk:3} g/cm³. (Mit {V0} cm³ ergäbe sich {e1:3}.)"],
        },
      },
      { // 4: areometre ile ölçülen özkütleden hacim kaybı
        vars: {
          ma: { values: [40, 80, 120, 160, 200, 240] }, Vs: { values: [50, 100, 150, 200, 250] }, c: { values: [2, 2.5, 3, 3.5, 4] },
          // gerçekçi büzülme %2–4: areometre okuması 3 basamak (ölçülen özkütle büzülme oranından türer)
          V0: "ma / 0.8 + Vs", M: "ma + Vs", dk: "round(1000 * M / (V0 * (1 - c / 100))) / 1000", Vk: "M / dk", dV: "V0 - Vk",
          e1: "V0 - M", e2: "Vk - ma / 0.8", e3: "V0 - ma / dk", e4: "Vk - V0 + 2 * dV + 1",
        },
        where: ["dV > 0", ...distinct(["dV", "e1", "e2", "e3", "e4"], 1)],
        answer: "dV", decimals: 1, unit: "cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir öğrenci {ma} g etil alkolü (d = 0,8 g/cm³) {Vs} cm³ suyla (d = 1 g/cm³) karıştırıyor ve karışımın özkütlesini areometreyle {dk} g/cm³ ölçüyor. Karışımın hacmi, alkol ve suyun ayrı hacimleri toplamından kaç cm³ azalmıştır?",
          "A student mixes {ma} g of ethyl alcohol (ρ = 0.8 g/cm³) with {Vs} cm³ of water (ρ = 1 g/cm³) and measures the density of the mixture with a hydrometer as {dk} g/cm³. By how many cm³ is the volume of the mixture smaller than the sum of the separate volumes of alcohol and water?",
          "Eine Schülerin mischt {ma} g Ethanol (ρ = 0,8 g/cm³) mit {Vs} cm³ Wasser (ρ = 1 g/cm³) und misst die Dichte der Mischung mit einem Aräometer: {dk} g/cm³. Um wie viel cm³ ist das Volumen der Mischung kleiner als die Summe der Einzelvolumina von Alkohol und Wasser?",
        ),
        steps: {
          tr: ["Ayrı hacimler: {ma} / 0,8 + {Vs} = {V0:0} cm³. Toplam kütle {M} g.", "Karışımın gerçek hacmi V = m / d = {M} / {dk} = {Vk:1} cm³.", "Azalma = {V0:0} − {Vk:1} = {dV:1} cm³."],
          en: ["Separate volumes: {ma} / 0.8 + {Vs} = {V0:0} cm³. Total mass {M} g.", "Actual volume of the mixture V = m / ρ = {M} / {dk} = {Vk:1} cm³.", "Decrease = {V0:0} − {Vk:1} = {dV:1} cm³."],
          de: ["Einzelvolumina: {ma} / 0,8 + {Vs} = {V0:0} cm³. Gesamtmasse {M} g.", "Tatsächliches Volumen der Mischung V = m / ρ = {M} / {dk} = {Vk:1} cm³.", "Abnahme = {V0:0} − {Vk:1} = {dV:1} cm³."],
        },
      },
      { // 5: silecek suyu — katılması gereken su hacmi
        vars: {
          Va: { values: [100, 150, 200, 250, 300] }, Vs: { values: [50, 100, 150, 200, 250, 300] }, c: { values: [2, 2.5, 4, 5] },
          V0: "Va + Vs", Vk: "V0 * (1 - c / 100)", e1: "Vk - Va", e2: "V0 / (1 - c / 100) - Va", e3: "Vk", e4: "Vs * (1 - c / 100)",
        },
        where: [isInt("Vk * 10"), "Va != Vs", "Vk > Va", ...distinct(["Vs", "e1", "e2", "e3", "e4"], 1)],
        answer: "Vs", decimals: 0, unit: "cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir sürücü, {Va} cm³ etil alkole su katarak cam suyu hazırlıyor. Karışım ölçü kabında {Vk:1} cm³ okunuyor ve karışımın hacminin, alkol ile eklenen suyun ayrı hacimleri toplamından %{c} daha az olduğu biliniyor. Alkole kaç cm³ su katılmıştır?",
          "A driver prepares windscreen-washer fluid by adding water to {Va} cm³ of ethyl alcohol. The mixture reads {Vk:1} cm³ in a measuring jug, and its volume is known to be {c}% less than the sum of the separate volumes of the alcohol and the added water. How many cm³ of water were added?",
          "Ein Fahrer stellt Scheibenwischwasser her, indem er {Va} cm³ Ethanol Wasser zusetzt. Die Mischung zeigt im Messbecher {Vk:1} cm³; ihr Volumen ist bekanntlich um {c} % kleiner als die Summe der Einzelvolumina von Alkohol und zugegebenem Wasser. Wie viel cm³ Wasser wurden zugegeben?",
        ),
        steps: {
          tr: ["Ayrı hacimler toplamı V<sub>0</sub>: V<sub>0</sub> · (1 − {=c/100}) = {Vk:1} → V<sub>0</sub> = {=Vk/(1-c/100)} cm³.", "Su hacmi = V<sub>0</sub> − alkol = {=Vk/(1-c/100)} − {Va} = {Vs} cm³.", "(Ölçülen {Vk:1} cm³'ten alkol çıkarılsaydı yanlış {e1:1} bulunurdu.)"],
          en: ["Sum of separate volumes V<sub>0</sub>: V<sub>0</sub> · (1 − {=c/100}) = {Vk:1} → V<sub>0</sub> = {=Vk/(1-c/100)} cm³.", "Water volume = V<sub>0</sub> − alcohol = {=Vk/(1-c/100)} − {Va} = {Vs} cm³.", "(Subtracting the alcohol from the measured {Vk:1} cm³ would wrongly give {e1:1}.)"],
          de: ["Summe der Einzelvolumina V<sub>0</sub>: V<sub>0</sub> · (1 − {=c/100}) = {Vk:1} → V<sub>0</sub> = {=Vk/(1-c/100)} cm³.", "Wasservolumen = V<sub>0</sub> − Alkohol = {=Vk/(1-c/100)} − {Va} = {Vs} cm³.", "(Zöge man den Alkohol vom gemessenen Wert {Vk:1} cm³ ab, erhielte man fälschlich {e1:1}.)"],
        },
      },
    ],
  });

  // ---------- 3) Dereceli silindirde ıslak kum: tanecik özkütlesi (çok adımlı) ----------
  // Taneciklerin hacmi = V_t − V_s (dökülen su, taneciklerin dışındaki her yeri doldurur)
  add({
    id: "fiz9-madde-kum-tanecik-ozkutle", level: 3,
    vars: {
      Vk: { values: [60, 80, 100, 120, 140, 160] },
      p: { values: [0.3, 0.35, 0.4, 0.45] },       // gözeneklilik (boşluk oranı)
      dg: { values: [2.5, 2.6, 2.65, 2.7, 2.8] },
      Vg: "Vk * (1 - p)", m: "dg * Vg",
      Vs: { values: [40, 50, 60, 70, 80, 90, 100, 120] },
      Vt: "Vg + Vs",
      e1: "m / Vk",                 // yığın (dökme) özkütlesi
      e2: "m / (Vt - Vk)",          // kumun üstüne çıkan su yüksekliği taneciklerin hacmi sanıldı
      e3: "(m + Vs) / Vt",          // ıslak kum + suyun ortalama özkütlesi
      e4: "m / Vt",                 // son okuma taneciklerin hacmi sanıldı
    },
    where: [isInt("Vg"), isInt("m * 10"), "Vs >= p * Vk + 10", "e2 <= 30", ...distinct(["dg", "e1", "e2", "e3", "e4"], 2)],
    answer: "dg", decimals: 2, unit: "g/cm³",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Bir öğrenci, kum tanelerinin özkütlesini ölçmek için kütlesi {m} g olan kuru kumu boş bir dereceli silindire döküyor; kumun üst yüzeyi {Vk} cm³ çizgisine geliyor. Ardından silindire yavaşça {Vs} cm³ su döküyor. Su, kum taneleri arasındaki boşlukların tamamını doldurup kumun üstüne çıkıyor ve su seviyesi {Vt} cm³ çizgisine ulaşıyor (içeride hava kabarcığı kalmıyor, kum suyu emmiyor). Buna göre kum tanelerinin özkütlesi kaç g/cm³'tür?",
      "To measure the density of sand grains, a student pours {m} g of dry sand into an empty measuring cylinder; the top of the sand reaches the {Vk} cm³ mark. She then slowly pours {Vs} cm³ of water into the cylinder. The water fills all the gaps between the grains and rises above the sand, and the water level reaches the {Vt} cm³ mark (no air bubbles remain, and the grains do not absorb water). What is the density of the sand grains in g/cm³?",
      "Um die Dichte von Sandkörnern zu messen, schüttet eine Schülerin {m} g trockenen Sand in einen leeren Messzylinder; die Oberfläche des Sandes erreicht die Marke {Vk} cm³. Dann gießt sie langsam {Vs} cm³ Wasser hinein. Das Wasser füllt alle Lücken zwischen den Körnern, steigt über den Sand, und der Wasserspiegel erreicht die Marke {Vt} cm³ (es bleiben keine Luftblasen, die Körner saugen kein Wasser auf). Wie groß ist die Dichte der Sandkörner in g/cm³?",
    ),
    scenarios: [
      {},
      { // 2: toprak örneği — gözeneklilik yüzdesi
        vars: {
          Vk: { values: [60, 80, 100, 120, 140, 160] }, p: { values: [0.3, 0.35, 0.4, 0.45] }, Vs: { values: [40, 50, 60, 70, 80, 90, 100, 120] },
          Vg: "Vk * (1 - p)", Vt: "Vg + Vs", pc: "100 * p",
          e1: "100 * Vs / Vk", e2: "100 * (Vt - Vk) / Vk", e3: "100 * Vs / Vt", e4: "100 * Vg / Vk",
        },
        where: [isInt("Vg"), "Vs >= p * Vk + 10", ...distinct(["pc", "e1", "e2", "e3", "e4"], 0)],
        answer: "pc", decimals: 0, unit: "%", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir ziraat laboratuvarında kuru toprak örneği boş bir dereceli silindire dökülüyor; toprağın üst yüzeyi {Vk} cm³ çizgisine geliyor. Üzerine yavaşça {Vs} cm³ su dökülüyor; su toprak taneleri arasındaki boşlukların tamamını doldurup toprağın üstüne çıkıyor ve su seviyesi {Vt} cm³ oluyor (tanelerde hava kabarcığı kalmıyor, taneler su emmiyor değil). Toprak örneğinin hacminin yüzde kaçı boşluktur?",
          "In an agricultural laboratory a dry soil sample is poured into an empty measuring cylinder; the top of the soil reaches the {Vk} cm³ mark. Then {Vs} cm³ of water is poured in slowly; the water fills all the gaps between the grains and rises above the soil, and the water level reaches {Vt} cm³ (no air bubbles remain, and the grains do not absorb water). What percentage of the volume of the soil sample is void space?",
          "In einem Agrarlabor wird trockene Bodenprobe in einen leeren Messzylinder geschüttet; die Oberfläche erreicht die Marke {Vk} cm³. Dann werden langsam {Vs} cm³ Wasser zugegeben; das Wasser füllt alle Lücken zwischen den Körnern und steigt über den Boden, der Wasserspiegel erreicht {Vt} cm³ (keine Luftblasen, die Körner saugen kein Wasser auf). Wie viel Prozent des Volumens der Bodenprobe sind Hohlraum?",
        ),
        steps: {
          tr: ["Boşluklara giren su = dökülen su − toprağın üstüne çıkan su: {Vs} − ({Vt} − {Vk}) = {=Vs-(Vt-Vk):0} cm³.", "Bu hacim boşluk hacmidir; toprak örneğinin hacmi {Vk} cm³.", "Boşluk oranı = {=Vs-(Vt-Vk):0} / {Vk} · 100 = %{pc:0}."],
          en: ["Water that entered the gaps = water poured − water that stands above the soil: {Vs} − ({Vt} − {Vk}) = {=Vs-(Vt-Vk):0} cm³.", "This is the void volume; the soil sample occupies {Vk} cm³.", "Void fraction = {=Vs-(Vt-Vk):0} / {Vk} · 100 = {pc:0}%."],
          de: ["In die Lücken gelangtes Wasser = zugegossenes Wasser − Wasser über dem Boden: {Vs} − ({Vt} − {Vk}) = {=Vs-(Vt-Vk):0} cm³.", "Das ist das Hohlraumvolumen; die Bodenprobe nimmt {Vk} cm³ ein.", "Hohlraumanteil = {=Vs-(Vt-Vk):0} / {Vk} · 100 = {pc:0} %."],
        },
      },
      { // 3: nemli çakıl — kütle farkından boşluk
        vars: {
          Vk: { values: [60, 80, 100, 120, 140, 160] }, p: { values: [0.3, 0.35, 0.4, 0.45] }, dg: { values: [2.5, 2.6, 2.65, 2.7, 2.8] },
          Vg: "Vk * (1 - p)", m: "dg * Vg", w: "Vk * p", M: "m + w",
          e1: "m / Vk", e2: "M / Vk", e3: "M / (Vk - w)", e4: "m / w",
        },
        where: [isInt("Vg"), isInt("m * 10"), ...distinct(["dg", "e1", "e2", "e3", "e4"], 2)],
        answer: "dg", decimals: 2, unit: "g/cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir inşaat laboratuvarında dereceli bir kaba kuru çakıl dökülüyor; çakılın üst yüzeyi {Vk} cm³ çizgisine geliyor ve çakılın kütlesi {m:1} g ölçülüyor. Çakıl tanelerinin arasındaki boşluklar suyla tamamen doldurulup fazla su alındığında (taneler su emmiyor) çakılın kütlesi {M:1} g oluyor. Çakıl tanelerinin özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³)",
          "In a construction laboratory dry gravel is poured into a graduated container; its top reaches the {Vk} cm³ mark and the gravel's mass is measured as {m:1} g. When the gaps between the pebbles are completely filled with water and the excess water is removed (the pebbles do not absorb water), the mass becomes {M:1} g. What is the density of the pebbles in g/cm³? (ρ<sub>water</sub> = 1 g/cm³)",
          "In einem Baulabor wird trockener Kies in ein Messgefäß geschüttet; die Oberfläche erreicht die Marke {Vk} cm³ und die Masse des Kieses beträgt {m:1} g. Werden die Lücken zwischen den Kieseln vollständig mit Wasser gefüllt und überschüssiges Wasser entfernt (die Kiesel saugen kein Wasser auf), beträgt die Masse {M:1} g. Wie groß ist die Dichte der Kiesel in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³)",
        ),
        steps: {
          tr: ["Boşluklardaki suyun kütlesi {M:1} − {m:1} = {w:0} g; d<sub>su</sub> = 1 g/cm³ olduğundan boşluk hacmi {w:0} cm³.", "Tanelerin hacmi {Vk} − {w:0} = {Vg:0} cm³.", "d = {m:1} / {Vg:0} = {dg:2} g/cm³. (Dökme özkütle {m:1} / {Vk} = {e1:2} g/cm³ taneciklerin özkütlesi değildir.)"],
          en: ["Mass of water in the gaps {M:1} − {m:1} = {w:0} g; with ρ<sub>water</sub> = 1 g/cm³ the void volume is {w:0} cm³.", "Volume of the pebbles {Vk} − {w:0} = {Vg:0} cm³.", "ρ = {m:1} / {Vg:0} = {dg:2} g/cm³. (The bulk density {m:1} / {Vk} = {e1:2} g/cm³ is not the density of the pebbles.)"],
          de: ["Masse des Wassers in den Lücken {M:1} − {m:1} = {w:0} g; mit ρ<sub>Wasser</sub> = 1 g/cm³ ist das Hohlraumvolumen {w:0} cm³.", "Volumen der Kiesel {Vk} − {w:0} = {Vg:0} cm³.", "ρ = {m:1} / {Vg:0} = {dg:2} g/cm³. (Die Schüttdichte {m:1} / {Vk} = {e1:2} g/cm³ ist nicht die Dichte der Kiesel.)"],
        },
      },
      { // 4: cam bilyeler — su eklenince seviye
        vars: {
          Vk: { values: [100, 150, 200, 250] }, p: { values: [0.35, 0.4] }, dg: { values: [2.5] }, Vs: { values: [80, 100, 120, 150, 200] },
          Vg: "Vk * (1 - p)", m: "dg * Vg", Vt: "Vs + Vg",
          e1: "Vk + Vs", e2: "Vs + m", e3: "Vk + Vs - Vg", e4: "Vs",
        },
        where: [isInt("Vg"), isInt("m * 10"), "Vs >= p * Vk + 10", ...distinct(["Vt", "e1", "e2", "e3", "e4"], 0)],
        answer: "Vt", decimals: 0, unit: "cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir kavanozdaki kuru cam bilyeler (d = {dg} g/cm³) dereceli bir silindire dökülüyor; bilyelerin üst yüzeyi {Vk} cm³ çizgisine geliyor ve toplam kütleleri {m:0} g oluyor. Silindire yavaşça {Vs} cm³ su dökülüyor; su bilyeler arasındaki boşlukları doldurup bilyelerin üstüne çıkıyor. Su seviyesi kaç cm³ çizgisinde olur?",
          "Dry glass marbles (ρ = {dg} g/cm³) from a jar are poured into a measuring cylinder; their top surface reaches the {Vk} cm³ mark and their total mass is {m:0} g. {Vs} cm³ of water is poured in slowly; it fills the gaps between the marbles and rises above them. At which mark does the water level stand, in cm³?",
          "Trockene Glasmurmeln (ρ = {dg} g/cm³) aus einem Glas werden in einen Messzylinder geschüttet; ihre Oberfläche erreicht die Marke {Vk} cm³, ihre Gesamtmasse beträgt {m:0} g. Dann werden langsam {Vs} cm³ Wasser zugegeben; es füllt die Lücken zwischen den Murmeln und steigt darüber. Bei welcher Marke steht der Wasserspiegel in cm³?",
        ),
        steps: {
          tr: ["Bilyelerin gerçek hacmi {m:0} / {dg} = {Vg:0} cm³; aralarındaki boşluk {Vk} − {Vg:0} = {=Vk-Vg:0} cm³.", "Su önce boşlukları doldurur, geri kalanı bilyelerin üstünde durur.", "Son seviye = bilye hacmi + su hacmi = {Vg:0} + {Vs} = {Vt:0} cm³. ({Vk} + {Vs} = {e1:0} cm³ olamaz: boşluklar hacim eklemez.)"],
          en: ["True volume of the marbles {m:0} / {dg} = {Vg:0} cm³; the gaps between them {Vk} − {Vg:0} = {=Vk-Vg:0} cm³.", "The water fills the gaps first; the rest stands above the marbles.", "Final level = marbles + water = {Vg:0} + {Vs} = {Vt:0} cm³. ({Vk} + {Vs} = {e1:0} cm³ is impossible: the gaps add no volume.)"],
          de: ["Wahres Volumen der Murmeln {m:0} / {dg} = {Vg:0} cm³; die Lücken dazwischen {Vk} − {Vg:0} = {=Vk-Vg:0} cm³.", "Das Wasser füllt zuerst die Lücken; der Rest steht über den Murmeln.", "Endstand = Murmeln + Wasser = {Vg:0} + {Vs} = {Vt:0} cm³. ({Vk} + {Vs} = {e1:0} cm³ ist unmöglich: die Lücken fügen kein Volumen hinzu.)"],
        },
      },
      { // 5: deniz kumu — boşlukları doldurmak için gereken su
        vars: {
          Vk: { values: [100, 150, 200, 250, 300, 400] }, dg: { values: [2.5, 2.6, 2.65, 2.7, 2.8] }, p: { values: [0.3, 0.35, 0.4, 0.45] },
          Vg: "Vk * (1 - p)", m: "dg * Vg", W: "Vk - m / dg",
          e1: "m / dg", e2: "Vk - m / 2", e3: "Vk * (1 - 1 / dg)", e4: "Vk - m / (dg + 1)",
        },
        where: [isInt("Vg"), isInt("m * 10"), ...distinct(["W", "e1", "e2", "e3", "e4"], 0)],
        answer: "W", decimals: 0, unit: "cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Bir kum havuzundaki kuru deniz kumundan alınan örnek bir kaba doldurulduğunda {Vk} cm³ hacim kaplıyor ve kütlesi {m:1} g oluyor. Kum tanelerinin özkütlesi {dg} g/cm³ ise örneğin tane araları boşluklarını tamamen doldurmak için kaç cm³ su gerekir?",
          "A sample of dry sea sand from a sandpit fills a container to a volume of {Vk} cm³ and has a mass of {m:1} g. If the density of the sand grains is {dg} g/cm³, how many cm³ of water are needed to fill the gaps between the grains completely?",
          "Eine Probe trockenen Meeressandes aus einer Sandgrube füllt ein Gefäß auf {Vk} cm³ und hat die Masse {m:1} g. Wie viel cm³ Wasser sind nötig, um die Lücken zwischen den Körnern vollständig zu füllen, wenn die Dichte der Sandkörner {dg} g/cm³ beträgt?",
        ),
        steps: {
          tr: ["Tanelerin gerçek hacmi V<sub>g</sub> = m / d = {m:1} / {dg} = {Vg:0} cm³.", "Boşluk hacmi = örneğin hacmi − tanelerin hacmi = {Vk} − {Vg:0} = {W:0} cm³.", "Gereken su {W:0} cm³'tür. (Kütlenin yarısını hacimden çıkarmak, {e2:0}, anlamsızdır.)"],
          en: ["True volume of the grains V<sub>g</sub> = m / ρ = {m:1} / {dg} = {Vg:0} cm³.", "Void volume = volume of the sample − volume of the grains = {Vk} − {Vg:0} = {W:0} cm³.", "The water needed is {W:0} cm³. (Subtracting half the mass from the volume, {e2:0}, is meaningless.)"],
          de: ["Wahres Volumen der Körner V<sub>g</sub> = m / ρ = {m:1} / {dg} = {Vg:0} cm³.", "Hohlraumvolumen = Probenvolumen − Kornvolumen = {Vk} − {Vg:0} = {W:0} cm³.", "Nötig sind {W:0} cm³ Wasser. (Die halbe Masse vom Volumen abzuziehen, {e2:0}, ist sinnlos.)"],
        },
      },
    ],
  });

  // ---------- 4) İki sıvının kütle–hacim grafiği: karışımın özkütlesi (grafikli, çok adımlı) ----------
  add({
    id: "fiz9-madde-iki-sivi-grafik-karisim", level: 3,
    vars: {
      dX: { values: [1.2, 1.25, 1.5, 1.6, 1.8, 2] },
      dY: { values: [0.6, 0.7, 0.75, 0.8, 0.9] },
      Vx: { values: [10, 20, 30, 40] }, Vy: { values: [10, 20, 30, 40] },
      mx: "dX * Vx", my: "dY * Vy",
      mA: { values: [24, 30, 36, 40, 48, 60, 72, 80, 90, 120] },
      VB: { values: [20, 30, 40, 50, 60, 80, 100] },
      VA: "mA / dX", mB: "dY * VB",
      D: "(mA + mB) / (VA + VB)",
      e1: "(dX + dY) / 2",                         // özkütlelerin ortalaması
      e2: "(dX * mA + dY * VB) / (mA + VB)",       // X'in kütlesi hacim sanıldı
      e3: "(mA + VB) / (mA / dX + VB / dY)",       // Y'nin hacmi kütle sanıldı
      e4: "(mA + mB) / (mA + VB)",                 // X'in hacmi yerine kütlesi kullanıldı
    },
    where: [isInt("mx"), isInt("my"), "abs(mx - my) >= 0.15 * max(mx, my)", "Vx == Vy or abs(Vx - Vy) >= 10",
      isInt("VA * 10"), isInt("mB"), isInt("D * 100"), ...distinct(["D", "e1", "e2", "e3", "e4"], 2)],
    answer: "D", decimals: 2, unit: "g/cm³",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Karışabilen X ve Y sıvılarının kütle–hacim grafiği şekildeki gibidir. X sıvısından {mA} g ile Y sıvısından {VB} cm³ alınarak türdeş bir karışım hazırlanıyor. Karışımın özkütlesi kaç g/cm³'tür? (Sıvılar karışınca toplam hacim değişmez.)",
      "The mass–volume graph of the miscible liquids X and Y is shown. A uniform mixture is made from {mA} g of liquid X and {VB} cm³ of liquid Y. What is the density of the mixture in g/cm³? (The total volume does not change on mixing.)",
      "Das Masse-Volumen-Diagramm der mischbaren Flüssigkeiten X und Y ist abgebildet. Aus {mA} g der Flüssigkeit X und {VB} cm³ der Flüssigkeit Y wird eine homogene Mischung hergestellt. Wie groß ist die Dichte der Mischung in g/cm³? (Beim Mischen ändert sich das Gesamtvolumen nicht.)",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 210);
      const xmax = Math.max(v.Vx, v.Vy) * 1.3, ymax = Math.max(v.mx, v.my) * 1.25;
      const o = { x: 60, y: 28, w: 190, h: 140 };
      const X = (t) => o.x + (t / xmax) * o.w, Y = (m) => o.y + o.h - (m / ymax) * o.h;
      const tX = Math.min(xmax * 0.95, (ymax * 0.95) / v.dX), tY = Math.min(xmax * 0.95, (ymax * 0.95) / v.dY);
      const xt = v.Vx === v.Vy ? [v.Vx] : [v.Vx, v.Vy];
      s.add(f.graph({
        ...o, xmax, ymax, xticks: xt, yticks: [v.mx, v.my], fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: "V (cm³)", yLabel: "m (g)", pts: [[0, 0], [tX, v.dX * tX]],
      }));
      const gx = [X(v.Vx), X(v.Vy)], gy = [Y(v.mx), Y(v.my)];   // kılavuz çizgilerine çarpmayan ilk konum seçilir
      const segs = [[[X(0), Y(0)], [X(tX), Y(v.dX * tX)]], [[X(0), Y(0)], [X(tY), Y(v.dY * tY)]]];
      const dseg = (p, [a, b]) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
      const place = (px, py, ch) => {
        const C = [];
        for (const r of [11, 15, 19]) for (let k = 0; k < 16; k++) { const th = (-30 + k * 22.5) * Math.PI / 180; C.push([r * Math.cos(th), -r * Math.sin(th), Math.cos(th) >= -0.2 ? "start" : "end"]); }
        const ok = ([dx, dy, a]) => { const cx = px + dx + (a === "start" ? 4 : -4), cy = py + dy - 4; return cx > 12 && cx < 322 && cy > 8 && gx.every((g) => Math.abs(cx - g) > 9) && gy.every((g) => Math.abs(cy - g) > 9) && segs.every((sg) => dseg([cx, cy], sg) > 10); };
        const [dx, dy, a] = C.find(ok) || C[0];
        return f.text(px + dx, py + dy, ch, { a });
      };

      s.add(
        f.polyline([[X(0), Y(0)], [X(tY), Y(v.dY * tY)]], "plot"),
        f.dot(X(v.Vx), Y(v.mx)), f.dot(X(v.Vy), Y(v.my)),
        f.dimHalo ? place(X(tX), Y(v.dX * tX), "X") : f.text(X(tX) + 10, Y(v.dX * tX) - 2, "X", { a: "start" }),
        f.dimHalo ? place(X(tY), Y(v.dY * tY), "Y") : f.text(X(tY) + 8, Y(v.dY * tY) - 8, "Y", { a: "start" }),
      );
      return s;
    },
    scenarios: [
      {},
      { // 2: eşit kütlelerde karışım — harmonik ortalama
        vars: {
          p: { values: [1, 2, 3, 4, 5, 6, 7, 8] },
          dX: "pick(p, 1.2, 1.2, 1.4, 1.5, 1.5, 1.8, 1.8, 2.4)", dY: "pick(p, 0.6, 0.8, 0.6, 0.5, 0.75, 0.6, 0.9, 0.8)",
          Vx: { values: [10, 20, 30, 40] }, Vy: { values: [10, 20, 30, 40] },
          mx: "dX * Vx", my: "dY * Vy", mE: { values: [60, 90, 120, 180, 240] },
          D: "2 * dX * dY / (dX + dY)",
          e1: "(dX + dY) / 2", e2: "(dX * mE + dY * mE) / (mE + mE)", e3: "dX * dY", e4: "(mE / dX + mE / dY) / 2",
        },
        where: [isInt("mx"), isInt("my"), "abs(mx - my) >= 0.15 * max(mx, my)", "Vx == Vy or abs(Vx - Vy) >= 10", isInt("mE / dX * 10"), isInt("mE / dY * 10"), isInt("D * 100"), ...distinct(["D", "e1", "e3", "e4"], 2)],
        answer: "D", decimals: 2, unit: "g/cm³", distractors: ["e1", "e3", "e4"],
        text: T(
          "Karışabilen X ve Y sıvılarının kütle–hacim grafiği şekildeki gibidir. X ve Y sıvılarının her birinden {mE} g alınarak türdeş bir karışım hazırlanıyor. Karışımın özkütlesi kaç g/cm³'tür? (Sıvılar karışınca toplam hacim değişmez.)",
          "The mass–volume graph of the miscible liquids X and Y is shown. A uniform mixture is made from {mE} g of each of the liquids X and Y. What is the density of the mixture in g/cm³? (The total volume does not change on mixing.)",
          "Das Masse-Volumen-Diagramm der mischbaren Flüssigkeiten X und Y ist abgebildet. Aus je {mE} g der Flüssigkeiten X und Y wird eine homogene Mischung hergestellt. Wie groß ist die Dichte der Mischung in g/cm³? (Beim Mischen ändert sich das Gesamtvolumen nicht.)",
        ),
        figure: (v, f) => grafikSahne(f, [{ d: v.dX, V: v.Vx, m: v.mx, et: "X" }, { d: v.dY, V: v.Vy, m: v.my, et: "Y" }], "m(X) = m(Y) = " + f.n(v.mE) + " g"),
        steps: {
          tr: ["Doğruların eğimi özkütledir: d<sub>X</sub> = {mx} / {Vx} = {dX} g/cm³, d<sub>Y</sub> = {my} / {Vy} = {dY} g/cm³.", "Hacimler V<sub>X</sub> = {mE} / {dX} = {=mE/dX:1} cm³ ve V<sub>Y</sub> = {mE} / {dY} = {=mE/dY:1} cm³; toplam kütle 2·{mE} = {=2*mE} g.", "d = {=2*mE} / {=mE/dX+mE/dY:1} = {D:2} g/cm³. (Eşit kütlede özkütlelerin aritmetik ortalaması {e1:2} alınamaz.)"],
          en: ["The slope of each line is its density: ρ<sub>X</sub> = {mx} / {Vx} = {dX} g/cm³, ρ<sub>Y</sub> = {my} / {Vy} = {dY} g/cm³.", "Volumes V<sub>X</sub> = {mE} / {dX} = {=mE/dX:1} cm³ and V<sub>Y</sub> = {mE} / {dY} = {=mE/dY:1} cm³; total mass 2·{mE} = {=2*mE} g.", "ρ = {=2*mE} / {=mE/dX+mE/dY:1} = {D:2} g/cm³. (For equal masses the arithmetic mean {e1:2} of the densities cannot be used.)"],
          de: ["Die Steigung jeder Geraden ist ihre Dichte: ρ<sub>X</sub> = {mx} / {Vx} = {dX} g/cm³, ρ<sub>Y</sub> = {my} / {Vy} = {dY} g/cm³.", "Volumina V<sub>X</sub> = {mE} / {dX} = {=mE/dX:1} cm³ und V<sub>Y</sub> = {mE} / {dY} = {=mE/dY:1} cm³; Gesamtmasse 2·{mE} = {=2*mE} g.", "ρ = {=2*mE} / {=mE/dX+mE/dY:1} = {D:2} g/cm³. (Bei gleichen Massen darf man nicht das arithmetische Mittel {e1:2} der Dichten nehmen.)"],
        },
      },
      { // 3: ters — karışımın özkütlesi verilmiş, Y'nin hacmi isteniyor
        vars: {
          dX: { values: [1.2, 1.25, 1.5, 1.6, 1.8, 2] }, dY: { values: [0.6, 0.7, 0.75, 0.8, 0.9] },
          Vx: { values: [10, 20, 30, 40] }, Vy: { values: [10, 20, 30, 40] }, mx: "dX * Vx", my: "dY * Vy",
          VA: { values: [20, 30, 40, 50, 60, 80] }, VB: { values: [10, 20, 30, 40, 50, 60, 80] },
          D: "(dX * VA + dY * VB) / (VA + VB)",
          e1: "VA", e2: "VA * (D - dY) / (dX - D)", e3: "VA * (dX - D) / dX", e4: "VA * dX / dY",
        },
        where: [isInt("mx"), isInt("my"), "abs(mx - my) >= 0.15 * max(mx, my)", "Vx == Vy or abs(Vx - Vy) >= 10", "VA != VB", isInt("D * 100"), ...distinct(["VB", "e1", "e2", "e3", "e4"], 1)],
        answer: "VB", decimals: 0, unit: "cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Karışabilen X ve Y sıvılarının kütle–hacim grafiği şekildeki gibidir. X sıvısından {VA} cm³ ile Y sıvısından bir miktar karıştırılarak özkütlesi {D:2} g/cm³ olan türdeş bir karışım elde ediliyor. Karışıma kaç cm³ Y sıvısı katılmıştır? (Sıvılar karışınca toplam hacim değişmez.)",
          "The mass–volume graph of the miscible liquids X and Y is shown. {VA} cm³ of liquid X is mixed with some liquid Y to give a uniform mixture of density {D:2} g/cm³. How many cm³ of liquid Y were added? (The total volume does not change on mixing.)",
          "Das Masse-Volumen-Diagramm der mischbaren Flüssigkeiten X und Y ist abgebildet. {VA} cm³ der Flüssigkeit X werden mit etwas Flüssigkeit Y zu einer homogenen Mischung der Dichte {D:2} g/cm³ gemischt. Wie viel cm³ der Flüssigkeit Y wurden zugegeben? (Beim Mischen ändert sich das Gesamtvolumen nicht.)",
        ),
        figure: (v, f) => grafikSahne(f, [{ d: v.dX, V: v.Vx, m: v.mx, et: "X" }, { d: v.dY, V: v.Vy, m: v.my, et: "Y" }], "d = " + f.n(v.D) + " g/cm³ · V(X) = " + f.n(v.VA) + " cm³"),
        steps: {
          tr: ["Eğimlerden d<sub>X</sub> = {mx} / {Vx} = {dX} g/cm³, d<sub>Y</sub> = {my} / {Vy} = {dY} g/cm³.", "Karışımın kütlesi: {dX}·{VA} + {dY}·V = {D:2}·({VA} + V) → {=dX*VA:1} + {dY}·V = {=D*VA:2} + {D:2}·V.", "V · ({D:2} − {dY}) = {=dX*VA:1} − {=D*VA:2} → V = {=dX*VA-D*VA:2} / {=D-dY:2} = {VB} cm³."],
          en: ["From the slopes ρ<sub>X</sub> = {mx} / {Vx} = {dX} g/cm³, ρ<sub>Y</sub> = {my} / {Vy} = {dY} g/cm³.", "Mass of the mixture: {dX}·{VA} + {dY}·V = {D:2}·({VA} + V) → {=dX*VA:1} + {dY}·V = {=D*VA:2} + {D:2}·V.", "V · ({D:2} − {dY}) = {=dX*VA:1} − {=D*VA:2} → V = {=dX*VA-D*VA:2} / {=D-dY:2} = {VB} cm³."],
          de: ["Aus den Steigungen ρ<sub>X</sub> = {mx} / {Vx} = {dX} g/cm³, ρ<sub>Y</sub> = {my} / {Vy} = {dY} g/cm³.", "Masse der Mischung: {dX}·{VA} + {dY}·V = {D:2}·({VA} + V) → {=dX*VA:1} + {dY}·V = {=D*VA:2} + {D:2}·V.", "V · ({D:2} − {dY}) = {=dX*VA:1} − {=D*VA:2} → V = {=dX*VA-D*VA:2} / {=D-dY:2} = {VB} cm³."],
        },
      },
      { // 4: üç sıvı, kütleler verilmiş
        vars: {
          V0: { values: [10, 20, 30, 40] },
          a: { values: [1, 2] }, dX: "pick(a, 2, 2.5)", dY: { values: [1.25, 1.5, 1.2] }, dZ: { values: [0.6, 0.8, 0.75, 0.9] },
          mx: "dX * V0", my: "dY * V0", mz: "dZ * V0",
          mA: { values: [30, 60, 90, 120] }, mB: { values: [30, 60, 90, 120] }, mC: { values: [30, 60, 90, 120] },
          D: "(mA + mB + mC) / (mA / dX + mB / dY + mC / dZ)",
          e1: "(dX + dY + dZ) / 3", e2: "(mA * dX + mB * dY + mC * dZ) / (mA + mB + mC)", e3: "(mA + mB + mC) / (mA * dX + mB * dY + mC * dZ) * 1", e4: "3 / (1 / dX + 1 / dY + 1 / dZ)",
        },
        where: ["dX - dY >= 0.3", "dY - dZ >= 0.3", "mA + mB + mC <= 270", "mA != mB or mB != mC", ...distinct(["D", "e1", "e2", "e4"], 2)],
        answer: "D", decimals: 2, unit: "g/cm³", distractors: ["e1", "e2", "e4"],
        text: T(
          "Karışabilen X, Y ve Z sıvılarının kütle–hacim grafiği şekildeki gibidir. X sıvısından {mA} g, Y sıvısından {mB} g ve Z sıvısından {mC} g alınarak türdeş bir karışım hazırlanıyor. Karışımın özkütlesi yaklaşık kaç g/cm³'tür? (Toplam hacim değişmez.)",
          "The mass–volume graph of the miscible liquids X, Y and Z is shown. A uniform mixture is made from {mA} g of X, {mB} g of Y and {mC} g of Z. What, approximately, is the density of the mixture in g/cm³? (The total volume does not change.)",
          "Das Masse-Volumen-Diagramm der mischbaren Flüssigkeiten X, Y und Z ist abgebildet. Aus {mA} g X, {mB} g Y und {mC} g Z wird eine homogene Mischung hergestellt. Wie groß ist die Dichte der Mischung ungefähr in g/cm³? (Das Gesamtvolumen ändert sich nicht.)",
        ),
        figure: (v, f) => grafikSahne(f, [{ d: v.dX, V: v.V0, m: v.mx, et: "X" }, { d: v.dY, V: v.V0, m: v.my, et: "Y" }, { d: v.dZ, V: v.V0, m: v.mz, et: "Z" }], f.n(v.mA) + " g + " + f.n(v.mB) + " g + " + f.n(v.mC) + " g"),
        steps: {
          tr: ["Eğimler: d<sub>X</sub> = {mx} / {V0} = {dX}, d<sub>Y</sub> = {my} / {V0} = {dY}, d<sub>Z</sub> = {mz} / {V0} = {dZ} g/cm³.", "Hacimler: {mA} / {dX} + {mB} / {dY} + {mC} / {dZ} = {=mA/dX+mB/dY+mC/dZ:2} cm³; toplam kütle {=mA+mB+mC} g.", "d = {=mA+mB+mC} / {=mA/dX+mB/dY+mC/dZ:2} ≈ {D:2} g/cm³."],
          en: ["Slopes: ρ<sub>X</sub> = {mx} / {V0} = {dX}, ρ<sub>Y</sub> = {my} / {V0} = {dY}, ρ<sub>Z</sub> = {mz} / {V0} = {dZ} g/cm³.", "Volumes: {mA} / {dX} + {mB} / {dY} + {mC} / {dZ} = {=mA/dX+mB/dY+mC/dZ:2} cm³; total mass {=mA+mB+mC} g.", "ρ = {=mA+mB+mC} / {=mA/dX+mB/dY+mC/dZ:2} ≈ {D:2} g/cm³."],
          de: ["Steigungen: ρ<sub>X</sub> = {mx} / {V0} = {dX}, ρ<sub>Y</sub> = {my} / {V0} = {dY}, ρ<sub>Z</sub> = {mz} / {V0} = {dZ} g/cm³.", "Volumina: {mA} / {dX} + {mB} / {dY} + {mC} / {dZ} = {=mA/dX+mB/dY+mC/dZ:2} cm³; Gesamtmasse {=mA+mB+mC} g.", "ρ = {=mA+mB+mC} / {=mA/dX+mB/dY+mC/dZ:2} ≈ {D:2} g/cm³."],
        },
      },
      { // 5: üç sıvı, hacim oranları
        vars: {
          V0: { values: [10, 20, 30, 40] },
          a: { values: [1, 2] }, dX: "pick(a, 2, 2.5)", dY: { values: [1.25, 1.5, 1.2] }, dZ: { values: [0.6, 0.8, 0.75, 0.9] },
          mx: "dX * V0", my: "dY * V0", mz: "dZ * V0",
          nX: { values: [1, 2, 3] }, nY: { values: [1, 2, 3] }, nZ: { values: [1, 2, 3] },
          D: "(nX * dX + nY * dY + nZ * dZ) / (nX + nY + nZ)",
          e1: "(dX + dY + dZ) / 3", e2: "(nX + nY + nZ) / (nX / dX + nY / dY + nZ / dZ)", e3: "(nZ * dX + nY * dY + nX * dZ) / (nX + nY + nZ)",
        },
        where: ["dX - dY >= 0.3", "dY - dZ >= 0.3", "nX != nZ", isInt("D * 100"), ...distinct(["D", "e1", "e2", "e3"], 2)],
        answer: "D", decimals: 2, unit: "g/cm³", distractors: ["e1", "e2", "e3"],
        text: T(
          "Karışabilen X, Y ve Z sıvılarının kütle–hacim grafiği şekildeki gibidir. Bu sıvılar hacimce X : Y : Z = {nX} : {nY} : {nZ} oranında karıştırılarak türdeş bir karışım hazırlanıyor. Karışımın özkütlesi kaç g/cm³'tür? (Toplam hacim değişmez.)",
          "The mass–volume graph of the miscible liquids X, Y and Z is shown. They are mixed in the volume ratio X : Y : Z = {nX} : {nY} : {nZ} to give a uniform mixture. What is the density of the mixture in g/cm³? (The total volume does not change.)",
          "Das Masse-Volumen-Diagramm der mischbaren Flüssigkeiten X, Y und Z ist abgebildet. Sie werden im Volumenverhältnis X : Y : Z = {nX} : {nY} : {nZ} zu einer homogenen Mischung gemischt. Wie groß ist die Dichte der Mischung in g/cm³? (Das Gesamtvolumen ändert sich nicht.)",
        ),
        figure: (v, f) => grafikSahne(f, [{ d: v.dX, V: v.V0, m: v.mx, et: "X" }, { d: v.dY, V: v.V0, m: v.my, et: "Y" }, { d: v.dZ, V: v.V0, m: v.mz, et: "Z" }], "V(X) : V(Y) : V(Z) = " + f.n(v.nX) + " : " + f.n(v.nY) + " : " + f.n(v.nZ)),
        steps: {
          tr: ["Eğimler: d<sub>X</sub> = {dX}, d<sub>Y</sub> = {dY}, d<sub>Z</sub> = {dZ} g/cm³.", "Hacimleri {nX}k, {nY}k, {nZ}k alalım: kütle k·({nX}·{dX} + {nY}·{dY} + {nZ}·{dZ}).", "d = ({nX}·{dX} + {nY}·{dY} + {nZ}·{dZ}) / ({nX} + {nY} + {nZ}) = {D:2} g/cm³."],
          en: ["Slopes: ρ<sub>X</sub> = {dX}, ρ<sub>Y</sub> = {dY}, ρ<sub>Z</sub> = {dZ} g/cm³.", "Take the volumes as {nX}k, {nY}k, {nZ}k: mass k·({nX}·{dX} + {nY}·{dY} + {nZ}·{dZ}).", "ρ = ({nX}·{dX} + {nY}·{dY} + {nZ}·{dZ}) / ({nX} + {nY} + {nZ}) = {D:2} g/cm³."],
          de: ["Steigungen: ρ<sub>X</sub> = {dX}, ρ<sub>Y</sub> = {dY}, ρ<sub>Z</sub> = {dZ} g/cm³.", "Volumina {nX}k, {nY}k, {nZ}k: Masse k·({nX}·{dX} + {nY}·{dY} + {nZ}·{dZ}).", "ρ = ({nX}·{dX} + {nY}·{dY} + {nZ}·{dZ}) / ({nX} + {nY} + {nZ}) = {D:2} g/cm³."],
        },
      },
    ],
  });

  // ---------- 5) Dereceli silindirde üst üste iki sıvı ve terazi (şekilli) ----------
  add({
    id: "fiz9-madde-dereceli-silindir-iki-sivi", level: 2,
    vars: {
      b: { values: [1, 2] },                    // 1 = su, 2 = gliserin (alttaki sıvı)
      dB: "pick(b, 1, 1.26)",
      m0: { values: [50, 60, 75, 80, 90, 100, 120] },
      V1: { values: [20, 30, 40, 50, 60, 70, 80] },
      Vo: { values: [20, 25, 30, 40, 50, 60] },
      d: { values: [0.7, 0.75, 0.8, 0.85, 0.9, 0.92] },
      V2: "V1 + Vo", M: "m0 + dB * V1 + d * Vo",
      e1: "(M - m0) / V2",                       // iki sıvının ortalama özkütlesi
      e2: "(M - m0 - dB * V1) / V2",             // üst sıvının kütlesi toplam hacme bölündü
      e3: "(M - dB * V1) / Vo",                  // silindirin kütlesi çıkarılmadı
      e4: "Vo / (M - m0 - dB * V1)",             // oran ters kuruldu
    },
    where: [isInt("M * 10"), "e3 <= 8", ...distinct(["d", "e1", "e2", "e3", "e4"], 2)],
    answer: "d", decimals: 2, unit: "g/cm³",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Kütlesi {m0} g olan boş bir dereceli silindire önce {if:b == 1|su (d = 1 g/cm³)|gliserin (d = 1,26 g/cm³)}, sonra bu sıvıyla karışmayan Y sıvısı dökülüyor. Sıvılar şekildeki gibi iki katman oluşturuyor; terazi {M} g gösteriyor. Buna göre Y sıvısının özkütlesi kaç g/cm³'tür?",
      "First {if:b == 1|water (ρ = 1 g/cm³)|glycerine (ρ = 1.26 g/cm³)} and then liquid Y, which does not mix with it, are poured into an empty measuring cylinder of mass {m0} g. The liquids form two layers as shown, and the balance reads {M} g. What is the density of liquid Y in g/cm³?",
      "In einen leeren Messzylinder der Masse {m0} g wird zuerst {if:b == 1|Wasser (ρ = 1 g/cm³)|Glycerin (ρ = 1,26 g/cm³)} und dann die damit nicht mischbare Flüssigkeit Y gegossen. Die Flüssigkeiten bilden wie abgebildet zwei Schichten; die Waage zeigt {M} g. Wie groß ist die Dichte der Flüssigkeit Y in g/cm³?",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 250);
      const C = Math.ceil((v.V2 + 10) / 50) * 50;
      const x = 80, y = 22, w = f.dimHalo ? 68 : 56, h = 180, k = h / C, base = y + h;
      const lo = f.t({ tr: v.b === 1 ? "su" : "gliserin", en: v.b === 1 ? "water" : "glycerine", de: v.b === 1 ? "Wasser" : "Glycerin" });
      s.add(f.rect(x, base - v.V1 * k, w, v.V1 * k, "liq"), f.rect(x, base - v.V2 * k, w, v.Vo * k, "liq2"));
      for (let q = 10; q <= C; q += 10) s.add(f.line(x, base - q * k, x + (q % 50 ? 8 : 14), base - q * k, "thin"));
      for (let q = 50; q <= C; q += 50) s.add(f.text(x - 6, base - q * k, f.n(q), { cls: "mut", a: "end", size: 11 }));
      s.add(
        f.polyline([[x, y - 6], [x, base], [x + w, base], [x + w, y - 6]], "ln"),
        f.text(x + w / 2 + (f.dimHalo && lo.length > 7 ? 4 : 0), base - (v.V1 * k) / 2, lo, { size: f.dimHalo && lo.length > 7 ? 10 : 12 }),
        f.text(x + w / 2, base - v.V1 * k - (v.Vo * k) / 2, "Y", { size: 12 }),
        f.line(x + w, base - v.V1 * k, x + w + 22, base - v.V1 * k, "thin"),
        f.text(x + w + 26, base - v.V1 * k, f.$("V1") + " cm³", { a: "start", cls: "mut" }),
        f.line(x + w, base - v.V2 * k, x + w + 22, base - v.V2 * k, "thin"),
        f.text(x + w + 26, base - v.V2 * k, f.$("V2") + " cm³", { a: "start", cls: "mut" }),
        f.rect(x - 30, base, w + 60, 10, "obj", 2),
        f.rect(x - 20, base + 10, w + 40, 22, "obj", 3),
        f.text(x + w / 2, base + 21, f.$("M") + " g", { size: 12 }),
      );
      return s;
    },
    scenarios: [
      {},
      { // 2: toplam kütle (ters yön) — alt: su/gliserin, üst: zeytinyağı/gazyağı
        vars: {
          b: { values: [1, 2] }, dB: "pick(b, 1, 1.26)", y: { values: [1, 2] }, dY: "pick(y, 0.92, 0.8)",
          m0: { values: [50, 60, 75, 80, 90, 100, 120] }, V1: { values: [30, 40, 50, 60, 70, 80] }, Vo: { values: [20, 25, 30, 40, 50, 60] },
          V2: "V1 + Vo", M: "m0 + dB * V1 + dY * Vo",
          e1: "m0 + V2", e2: "dB * V1 + dY * Vo", e3: "m0 + dB * V1", e4: "m0 + dY * V1 + dB * Vo",
        },
        where: [isInt("M * 10"), ...distinct(["M", "e1", "e2", "e3", "e4"], 1)],
        answer: "M", decimals: 1, unit: "g", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Kütlesi {m0} g olan boş bir dereceli silindire önce {if:b == 1|su (d = 1 g/cm³)|gliserin (d = 1,26 g/cm³)}, sonra bu sıvıyla karışmayan {if:y == 1|zeytinyağı (d = 0,92 g/cm³)|gazyağı (d = 0,8 g/cm³)} dökülüyor. Sıvılar şekildeki gibi iki katman oluşturuyor. Silindir teraziye konulursa terazi kaç g gösterir?",
          "First {if:b == 1|water (ρ = 1 g/cm³)|glycerine (ρ = 1.26 g/cm³)} and then {if:y == 1|olive oil (ρ = 0.92 g/cm³)|paraffin (ρ = 0.8 g/cm³)}, which does not mix with it, are poured into an empty measuring cylinder of mass {m0} g. The liquids form two layers as shown. What does the balance read when the cylinder is placed on it, in g?",
          "In einen leeren Messzylinder der Masse {m0} g werden zuerst {if:b == 1|Wasser (ρ = 1 g/cm³)|Glycerin (ρ = 1,26 g/cm³)} und dann das damit nicht mischbare {if:y == 1|Olivenöl (ρ = 0,92 g/cm³)|Petroleum (ρ = 0,8 g/cm³)} gegossen. Die Flüssigkeiten bilden wie abgebildet zwei Schichten. Was zeigt die Waage in g, wenn der Zylinder daraufsteht?",
        ),
        figure: (v, f) => {
          const C = Math.ceil((v.V2 + 10) / 50) * 50;
          return silSahne(f, 300, C, [{ x: 100, M: "? g", kat: [{ v: v.V1, cls: "liq", et: f.t({ tr: v.b === 1 ? "su" : "gliserin", en: v.b === 1 ? "water" : "glycerine", de: v.b === 1 ? "Wasser" : "Glycerin" }) }, { v: v.Vo, cls: "liq2", et: f.t({ tr: v.y === 1 ? "zeytinyağı" : "gazyağı", en: v.y === 1 ? "olive oil" : "paraffin", de: v.y === 1 ? "Olivenöl" : "Petroleum" }) }], okuma: [{ v: v.V1, et: f.$("V1") + " cm³" }, { v: v.V2, et: f.$("V2") + " cm³" }] }], 86);
        },
        steps: {
          tr: ["Alttaki sıvının kütlesi {dB} · {V1} = {=dB*V1} g; üstteki sıvının hacmi {V2} − {V1} = {Vo} cm³, kütlesi {dY} · {Vo} = {=dY*Vo} g.", "Terazi silindirin de kütlesini ölçer: M = {m0} + {=dB*V1} + {=dY*Vo} = {M:1} g.", "(Yalnız sıvıların kütlesi {=dB*V1+dY*Vo:1} g'dır; silindir {m0} g ayrıca eklenir.)"],
          en: ["Mass of the bottom liquid {dB} · {V1} = {=dB*V1} g; volume of the top liquid {V2} − {V1} = {Vo} cm³, mass {dY} · {Vo} = {=dY*Vo} g.", "The balance also measures the cylinder: M = {m0} + {=dB*V1} + {=dY*Vo} = {M:1} g.", "(The liquids alone have a mass of {=dB*V1+dY*Vo:1} g; the cylinder's {m0} g is added.)"],
          de: ["Masse der unteren Flüssigkeit {dB} · {V1} = {=dB*V1} g; Volumen der oberen Flüssigkeit {V2} − {V1} = {Vo} cm³, Masse {dY} · {Vo} = {=dY*Vo} g.", "Die Waage misst auch den Zylinder: M = {m0} + {=dB*V1} + {=dY*Vo} = {M:1} g.", "(Die Flüssigkeiten allein haben {=dB*V1+dY*Vo:1} g; die {m0} g des Zylinders kommen hinzu.)"],
        },
      },
      { // 3: üç katman — cıva, su, bilinmeyen üst sıvı
        vars: {
          m0: { values: [60, 75, 90, 100, 120] }, VH: { values: [5, 10, 15, 20] }, Vw: { values: [20, 30, 40, 50] }, Vy: { values: [20, 25, 30, 40] },
          d: { values: [0.7, 0.75, 0.8, 0.85, 0.9, 0.92] },
          V2: "VH + Vw", V3: "VH + Vw + Vy", M: "m0 + 13.6 * VH + Vw + d * Vy",
          e1: "(M - m0) / V3", e2: "(M - m0 - 13.6 * VH) / V3", e3: "(M - 13.6 * VH - Vw) / Vy", e4: "(M - m0 - VH - Vw) / Vy",
        },
        where: [isInt("M * 10"), "VH + Vw + Vy <= 110", "e1 <= 8", ...distinct(["d", "e1", "e2", "e3", "e4"], 2)],
        answer: "d", decimals: 2, unit: "g/cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Kütlesi {m0} g olan boş bir dereceli silindire sırasıyla cıva (d = 13,6 g/cm³), su (d = 1 g/cm³) ve bunlarla karışmayan Y sıvısı dökülüyor. Sıvılar şekildeki gibi üç katman oluşturuyor; terazi {M} g gösteriyor. Y sıvısının özkütlesi kaç g/cm³'tür?",
          "Mercury (ρ = 13.6 g/cm³), water (ρ = 1 g/cm³) and an immiscible liquid Y are poured in this order into an empty measuring cylinder of mass {m0} g. The liquids form three layers as shown, and the balance reads {M} g. What is the density of liquid Y in g/cm³?",
          "In einen leeren Messzylinder der Masse {m0} g werden nacheinander Quecksilber (ρ = 13,6 g/cm³), Wasser (ρ = 1 g/cm³) und die nicht mischbare Flüssigkeit Y gegossen. Die Flüssigkeiten bilden wie abgebildet drei Schichten; die Waage zeigt {M} g. Wie groß ist die Dichte der Flüssigkeit Y in g/cm³?",
        ),
        figure: (v, f) => {
          const C = Math.ceil((v.V3 + 10) / 50) * 50;
          return silSahne(f, 300, C, [{ x: 100, M: f.$("M") + " g", kat: [{ v: v.VH, cls: "liq3", et: f.t({ tr: "cıva", en: "mercury", de: "Quecksilber" }) }, { v: v.Vw, cls: "liq", et: f.t({ tr: "su", en: "water", de: "Wasser" }) }, { v: v.Vy, cls: "liq2", et: "Y" }], okuma: [{ v: v.VH, et: f.$("VH") + " cm³" }, { v: v.V2, et: f.$("V2") + " cm³" }, { v: v.V3, et: f.$("V3") + " cm³" }] }]);
        },
        steps: {
          tr: ["Katman hacimleri: cıva {VH} cm³, su {V2} − {VH} = {Vw} cm³, Y {V3} − {V2} = {Vy} cm³.", "Kütleler: cıva 13,6 · {VH} = {=13.6*VH} g, su {Vw} g. Sıvıların kütlesi {M} − {m0} = {=M-m0} g olduğundan m<sub>Y</sub> = {=M-m0} − {=13.6*VH} − {Vw} = {=M-m0-13.6*VH-Vw} g.", "d<sub>Y</sub> = {=M-m0-13.6*VH-Vw} / {Vy} = {d:2} g/cm³."],
          en: ["Layer volumes: mercury {VH} cm³, water {V2} − {VH} = {Vw} cm³, Y {V3} − {V2} = {Vy} cm³.", "Masses: mercury 13.6 · {VH} = {=13.6*VH} g, water {Vw} g. The liquids weigh {M} − {m0} = {=M-m0} g, so m<sub>Y</sub> = {=M-m0} − {=13.6*VH} − {Vw} = {=M-m0-13.6*VH-Vw} g.", "ρ<sub>Y</sub> = {=M-m0-13.6*VH-Vw} / {Vy} = {d:2} g/cm³."],
          de: ["Schichtvolumina: Quecksilber {VH} cm³, Wasser {V2} − {VH} = {Vw} cm³, Y {V3} − {V2} = {Vy} cm³.", "Massen: Quecksilber 13,6 · {VH} = {=13.6*VH} g, Wasser {Vw} g. Die Flüssigkeiten wiegen {M} − {m0} = {=M-m0} g, also m<sub>Y</sub> = {=M-m0} − {=13.6*VH} − {Vw} = {=M-m0-13.6*VH-Vw} g.", "ρ<sub>Y</sub> = {=M-m0-13.6*VH-Vw} / {Vy} = {d:2} g/cm³."],
        },
      },
      { // 4: bilye — iki katmanlı sıvıya batırılınca seviye yükselir; bilyenin özkütlesi
        vars: {
          t: { values: [1, 2, 3, 4, 5] }, db: "pick(t, 2.5, 2.7, 7.8, 8.9, 11.3)",
          V1: { values: [30, 40, 50, 60] }, Vy: { values: [20, 30, 40] }, Vb: { values: [5, 8, 10, 12, 15, 20] },
          V2: "V1 + Vy", V3: "V2 + Vb", mb: "db * Vb",
          e1: "mb / V3", e2: "mb / V2", e3: "mb / (V3 - V1)", e4: "mb / (V3 - Vy)",
        },
        where: [isInt("mb * 10"), "V3 <= 110", ...distinct(["db", "e1", "e2", "e3", "e4"], 2)],
        answer: "db", decimals: 1, unit: "g/cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Dereceli silindirde {V1} cm³ su ve üstünde karışmayan {Vy} cm³ zeytinyağı vardır; toplam seviye {V2} cm³'tür. Kütlesi {mb} g olan " + nest("t", ["cam", "alüminyum", "çelik", "bakır", "kurşun"]) + " bilye silindire bırakılınca bilye dibe batıyor ve seviye {V3} cm³ oluyor. Bilyenin özkütlesi kaç g/cm³'tür?",
          "A measuring cylinder holds {V1} cm³ of water with {Vy} cm³ of immiscible olive oil on top; the total level is {V2} cm³. A " + nest("t", ["glass", "aluminium", "steel", "copper", "lead"]) + " ball of mass {mb} g is dropped in, sinks to the bottom, and the level rises to {V3} cm³. What is the density of the ball in g/cm³?",
          "Ein Messzylinder enthält {V1} cm³ Wasser, darüber {Vy} cm³ nicht mischbares Olivenöl; der Gesamtspiegel steht bei {V2} cm³. Eine " + nest("t", ["Glas", "Aluminium", "Stahl", "Kupfer", "Blei"]) + "kugel der Masse {mb} g wird hineingelegt, sinkt auf den Boden, und der Spiegel steigt auf {V3} cm³. Wie groß ist die Dichte der Kugel in g/cm³?",
        ),
        figure: (v, f) => {
          const C = Math.ceil((v.V3 + 10) / 50) * 50, ad = f.t({ tr: "su", en: "water", de: "Wasser" }), yg = f.t({ tr: "yağ", en: "oil", de: "Öl" });
          return silSahne(f, 340, C, [
            { x: 44, kat: [{ v: v.V1, cls: "liq", et: ad }, { v: v.Vy, cls: "liq2", et: yg }], okuma: [{ v: v.V2, et: f.$("V2") + " cm³" }] },
            { x: 220, kat: [{ v: v.V1, cls: "liq", et: ad }, { v: v.Vy, cls: "liq2", et: yg }], cisim: { v: v.Vb, kind: "kure" }, okuma: [{ v: v.V3, et: f.$("V3") + " cm³" }] },
          ]);
        },
        steps: {
          tr: ["Bilye tamamen batıyor; seviyedeki artış bilyenin hacmidir: V<sub>b</sub> = {V3} − {V2} = {Vb} cm³.", "d = m / V = {mb} / {Vb} = {db:1} g/cm³.", "(Başlangıç seviyesi {V2} cm³ ya da son seviye {V3} cm³ bilyenin hacmi değildir.)"],
          en: ["The ball sinks completely; the rise of the level is the volume of the ball: V<sub>b</sub> = {V3} − {V2} = {Vb} cm³.", "ρ = m / V = {mb} / {Vb} = {db:1} g/cm³.", "(Neither the initial level {V2} cm³ nor the final level {V3} cm³ is the volume of the ball.)"],
          de: ["Die Kugel sinkt vollständig; der Anstieg des Spiegels ist ihr Volumen: V<sub>K</sub> = {V3} − {V2} = {Vb} cm³.", "ρ = m / V = {mb} / {Vb} = {db:1} g/cm³.", "(Weder der Anfangsstand {V2} cm³ noch der Endstand {V3} cm³ ist das Kugelvolumen.)"],
        },
      },
      { // 5: iki tartım — kütle farkı / hacim farkı (silindirin kütlesi bilinmiyor)
        vars: {
          m0: { values: [50, 60, 75, 80, 90, 100, 120] }, V1: { values: [30, 40, 50, 60, 70, 80] }, Vo: { values: [20, 25, 30, 40, 50, 60] },
          d: { values: [0.7, 0.75, 0.8, 0.85, 0.9, 0.92] },
          V2: "V1 + Vo", M1: "m0 + V1", M2: "M1 + d * Vo",
          e1: "M2 / V2", e2: "(M2 - M1) / V2", e3: "M2 / Vo", e4: "(M2 - M1) / V1",
        },
        where: [isInt("M2 * 10"), "e3 <= 8", ...distinct(["d", "e1", "e2", "e3", "e4"], 2)],
        answer: "d", decimals: 2, unit: "g/cm³", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Boş kütlesi bilinmeyen bir dereceli silindire {V1} cm³ su dökülünce terazi {M1} g gösteriyor. Bunun üzerine suyla karışmayan Y sıvısı ekleniyor; sıvı seviyesi {V2} cm³, terazi {M2} g oluyor. Y sıvısının özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³)",
          "With {V1} cm³ of water in a measuring cylinder of unknown mass the balance reads {M1} g. An immiscible liquid Y is then added; the level rises to {V2} cm³ and the balance reads {M2} g. What is the density of liquid Y in g/cm³? (ρ<sub>water</sub> = 1 g/cm³)",
          "Gießt man {V1} cm³ Wasser in einen Messzylinder unbekannter Masse, zeigt die Waage {M1} g. Dann wird die nicht mischbare Flüssigkeit Y zugegeben; der Spiegel steigt auf {V2} cm³ und die Waage zeigt {M2} g. Wie groß ist die Dichte der Flüssigkeit Y in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³)",
        ),
        figure: (v, f) => {
          const C = Math.ceil((v.V2 + 10) / 50) * 50;
          return silSahne(f, 340, C, [
            { x: 44, M: f.$("M1") + " g", kat: [{ v: v.V1, cls: "liq", et: f.t({ tr: "su", en: "water", de: "Wasser" }) }], okuma: [{ v: v.V1, et: f.$("V1") + " cm³" }] },
            { x: 220, M: f.$("M2") + " g", kat: [{ v: v.V1, cls: "liq", et: f.t({ tr: "su", en: "water", de: "Wasser" }) }, { v: v.Vo, cls: "liq2", et: "Y" }], okuma: [{ v: v.V2, et: f.$("V2") + " cm³" }] },
          ]);
        },
        steps: {
          tr: ["Eklenen Y sıvısının kütlesi, tartı farkıdır: {M2} − {M1} = {=M2-M1} g (silindirin kütlesi iki tartıda da vardır, çıkar).", "Hacmi seviye farkıdır: {V2} − {V1} = {Vo} cm³.", "d<sub>Y</sub> = {=M2-M1} / {Vo} = {d:2} g/cm³."],
          en: ["The mass of the added liquid Y is the difference of the readings: {M2} − {M1} = {=M2-M1} g (the cylinder's mass is in both readings and cancels).", "Its volume is the level difference: {V2} − {V1} = {Vo} cm³.", "ρ<sub>Y</sub> = {=M2-M1} / {Vo} = {d:2} g/cm³."],
          de: ["Die Masse der zugegebenen Flüssigkeit Y ist die Differenz der Anzeigen: {M2} − {M1} = {=M2-M1} g (die Zylindermasse steckt in beiden Anzeigen und fällt weg).", "Ihr Volumen ist die Spiegeldifferenz: {V2} − {V1} = {Vo} cm³.", "ρ<sub>Y</sub> = {=M2-M1} / {Vo} = {d:2} g/cm³."],
        },
      },
    ],
  });

  // ---------- 6) Kılcal borular: seviye ve yüzey biçimi — adezyon/kohezyon yargıları (şekilli) ----------
  // rK, rL: 1 → sıvı camı ıslatır (adezyon > kohezyon), boruda yükselir, yüzey çukur; 0 → alçalır, yüzey tümsek.
  // Yanılgı 1: adezyon ile kohezyon karıştırılır (I ve II ters). Yanılgı 2: boru inceldikçe / sıvı eklendikçe fark azalır.
  add({
    id: "fiz9-madde-kilcal-menisk-yargi", level: 2,
    vars: {
      rK: { values: [0, 1] }, rL: { values: [0, 1] },
      a1: { min: 1, max: 3 }, a2: { min: 1, max: 3 }, a3: { min: 1, max: 3 },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      t1: "if(s1 == rK, 1, 0)", t2: "if(s2 == rL, 1, 0)",
    },
    where: ["rK + rL >= 1"],
    statements: [
      {
        text: chainT("a1",
          ["K sıvısında sıvı ile cam arasındaki adezyon kuvveti, K'nin tanecikleri arasındaki kohezyon kuvvetinden {if:s1|büyüktür|küçüktür}.",
            "K sıvısı camı {if:s1|ıslatır|ıslatmaz}.",
            "K sıvısının borudaki serbest yüzeyi {if:s1|çukurdur (iç bükey)|tümsektir (dış bükey)}."],
          ["For liquid K, the adhesive force between the liquid and glass is {if:s1|greater|smaller} than the cohesive force between the particles of K.",
            "Liquid K {if:s1|wets|does not wet} glass.",
            "The free surface of liquid K in the tube is {if:s1|concave (curved downwards)|convex (curved upwards)}."],
          ["Bei Flüssigkeit K ist die Adhäsionskraft zwischen Flüssigkeit und Glas {if:s1|größer|kleiner} als die Kohäsionskraft zwischen den Teilchen von K.",
            "Flüssigkeit K {if:s1|benetzt|benetzt nicht} das Glas.",
            "Die Oberfläche von K im Rohr ist {if:s1|nach innen gewölbt (konkav)|nach außen gewölbt (konvex)}."]),
        truth: "t1",
      },
      {
        text: chainT("a2",
          ["L sıvısında kohezyon kuvveti, L ile cam arasındaki adezyon kuvvetinden {if:s2|küçüktür|büyüktür}.",
            "L sıvısı camı {if:s2|ıslatır|ıslatmaz}.",
            "L sıvısının borudaki serbest yüzeyi {if:s2|çukurdur (iç bükey)|tümsektir (dış bükey)}."],
          ["For liquid L, the cohesive force is {if:s2|smaller|greater} than the adhesive force between L and glass.",
            "Liquid L {if:s2|wets|does not wet} glass.",
            "The free surface of liquid L in the tube is {if:s2|concave (curved downwards)|convex (curved upwards)}."],
          ["Bei Flüssigkeit L ist die Kohäsionskraft {if:s2|kleiner|größer} als die Adhäsionskraft zwischen L und Glas.",
            "Flüssigkeit L {if:s2|benetzt|benetzt nicht} das Glas.",
            "Die Oberfläche von L im Rohr ist {if:s2|nach innen gewölbt (konkav)|nach außen gewölbt (konvex)}."]),
        truth: "t2",
      },
      {
        text: chainT("a3",
          ["K kabına daha ince bir cam boru daldırılsaydı borudaki seviye ile kaptaki seviye arasındaki fark {if:s3|daha büyük|daha küçük} olurdu.",
            "L kabına aynı sıcaklıkta biraz daha L sıvısı eklenseydi borudaki seviye ile kaptaki seviye arasındaki fark {if:s3|değişmezdi|artardı}.",
            "L kabına daha geniş bir cam boru daldırılsaydı borudaki seviye ile kaptaki seviye arasındaki fark {if:s3|daha küçük|daha büyük} olurdu."],
          ["If a narrower glass tube were dipped into dish K, the difference between the level in the tube and the level in the dish would be {if:s3|larger|smaller}.",
            "If some more liquid L at the same temperature were added to dish L, the difference between the level in the tube and the level in the dish would {if:s3|not change|increase}.",
            "If a wider glass tube were dipped into dish L, the difference between the level in the tube and the level in the dish would be {if:s3|smaller|larger}."],
          ["Würde ein engeres Glasrohr in Schale K getaucht, wäre der Unterschied zwischen dem Stand im Rohr und dem Stand in der Schale {if:s3|größer|kleiner}.",
            "Würde man in Schale L etwas mehr Flüssigkeit L gleicher Temperatur geben, würde sich der Unterschied zwischen dem Stand im Rohr und in der Schale {if:s3|nicht ändern|vergrößern}.",
            "Würde ein weiteres Glasrohr in Schale L getaucht, wäre der Unterschied zwischen dem Stand im Rohr und dem Stand in der Schale {if:s3|kleiner|größer}."]),
        truth: "s3",
      },
    ],
    lures: [["if(t1 == 1 and t2 == 1 and s3 == 0, 1, 1 - t1)", "1 - t2", "s3"], ["if(t1 == 0 and t2 == 0 and s3 == 1, 1, t1)", "t2", "1 - s3"]],
    text: T(
      "Aynı sıcaklıktaki K ve L sıvılarının bulunduğu kaplara aynı çaplı ince cam borular daldırılıyor. Borulardaki sıvı seviyeleri ve sıvı yüzeylerinin biçimi şekildeki gibidir. Buna göre,",
      "Narrow glass tubes of the same diameter are dipped into dishes containing liquids K and L at the same temperature. The liquid levels in the tubes and the shapes of the liquid surfaces are as shown. Consider the following statements.",
      "In Schalen mit den Flüssigkeiten K und L gleicher Temperatur werden gleich dünne Glasrohre getaucht. Die Flüssigkeitsstände in den Rohren und die Form der Oberflächen sind abgebildet. Betrachte die folgenden Aussagen.",
    ),
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["1 - t1", "1 - t2", "s3"], ["t1", "t2", "1 - s3"]],
    },
    figure: (v, f) => {
      const s = f.svg(340, 180);
      const yTop = 96, H = 62, lv = 116;                 // kap üstü, kap yüksekliği, kaptaki sıvı yüzeyi
      const dish = (x0, r, cls, name) => {
        const cx = x0 + 65, bot = lv + 26, top = r ? lv - 42 : lv + 14;
        s.add(f.vessel(x0, yTop, 130, H, yTop + H - lv, cls));
        // borunun içi: sıvı yüzeyinin üstü boş, sıvı sütunu "top"a kadar
        s.add(WHITE(cx - 5, 18, 10, bot - 18));
        s.add(f.rect(cx - 5, r ? top + 5 : top, 10, bot - (r ? top + 5 : top), cls));
        s.add(r ? f.path(`M${cx - 5},${top} L${cx - 5},${top + 5} L${cx + 5},${top + 5} L${cx + 5},${top} Q${cx},${top + 10} ${cx - 5},${top} Z`, cls)
          : f.path(`M${cx - 5},${top} Q${cx},${top - 10} ${cx + 5},${top} Z`, cls));
        s.add(f.path(r ? `M${cx - 5},${top} Q${cx},${top + 10} ${cx + 5},${top}` : `M${cx - 5},${top} Q${cx},${top - 10} ${cx + 5},${top}`, "ln"));
        s.add(f.line(cx - 5, 18, cx - 5, bot), f.line(cx + 5, 18, cx + 5, bot));
        s.add(f.dashed(x0 + 8, lv, cx - 12, lv), f.text(x0 + 65, yTop + H + 12, name));
      };
      dish(20, v.rK, "liq", f.t({ tr: "K sıvısı", en: "liquid K", de: "Flüssigkeit K" }));
      dish(190, v.rL, "liq2", f.t({ tr: "L sıvısı", en: "liquid L", de: "Flüssigkeit L" }));
      return s;
    },
    scenarios: [
      {},
      { // 2: üç farklı çaplı cam boru (Jurin: h ∝ 1/çap)
        vars: {
          dK: { values: [1, 2, 3] }, dL: { values: [1, 2, 3] }, dM: { values: [1, 2, 3] }, q: { values: [1, 2, 3] }, thin: "if(dK < dL and dK < dM, 1, if(dL < dM, 2, 3))",
          s1: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        where: ["dK != dL", "dL != dM", "dK != dM"],
        statements: [
          { text: T("Bir kılcal borunun iç çapı yarıya indirilirse içinde yükselen suyun yüksekliği {if:s1|2 katına çıkar|yarıya iner}.",
            "If the inner diameter of a capillary tube is halved, the height to which water rises in it {if:s1|doubles|is halved}.",
            "Wird der Innendurchmesser einer Kapillare halbiert, {if:s1|verdoppelt sich die Steighöhe des Wassers darin|halbiert sich die Steighöhe des Wassers darin}."), truth: "s1" },
          { text: T("Suyun en çok yükseldiği boru {if:q == 1|K|{if:q == 2|L|M}} borusudur.",
            "The tube in which the water rises highest is tube {if:q == 1|K|{if:q == 2|L|M}}.",
            "Die Röhre, in der das Wasser am höchsten steigt, ist Röhre {if:q == 1|K|{if:q == 2|L|M}}."), truth: "q == thin" },
          { text: T("Suyun yüzey gerilimi azalırsa aynı borudaki yükselme {if:s3|azalır|artar}.",
            "If the surface tension of the water decreases, the rise in the same tube {if:s3|decreases|increases}.",
            "Nimmt die Oberflächenspannung des Wassers ab, {if:s3|nimmt die Steighöhe in derselben Röhre ab|nimmt die Steighöhe in derselben Röhre zu}."), truth: "s3" },
        ],
        lures: [["if(s1 * (q == thin) * s3 == 1, 1, 1 - s1)", "if(s1 * (q == thin) * s3 == 1, 1, 1 - (q == thin))", "1 - s3"]],
        text: T("Aynı suya daldırılmış, iç çapları farklı K, L ve M cam kılcal boruları şekildeki gibidir. Buna göre,", "Glass capillary tubes K, L and M of different inner diameters are dipped into the same water as shown. Consider the following statements.", "Die Glaskapillaren K, L und M mit verschiedenen Innendurchmessern tauchen wie abgebildet in dasselbe Wasser. Betrachte die folgenden Aussagen."),
        figure: (v, f) => kilcalSahne(f, ["K", "L", "M"].map((n) => ({ r: 1, tw: 5 + 3 * v["d" + n], rise: 72 / v["d" + n] - 4, name: f.t({ tr: n + " borusu", en: "tube " + n, de: "Röhre " + n }) }))),
        steps: {
          tr: ["Kılcal yükselme h ∝ 1 / çap'tır: çap yarıya inince yükselme 2 katına çıkar → I. yargı {if:s1|doğru|yanlış}.", "Şekilde en ince boru {if:thin == 1|K|{if:thin == 2|L|M}}'dir ve su orada en çok yükselir → II. yargı {if:q == thin|doğru|yanlış}.", "h ∝ γ: yüzey gerilimi azalırsa yükselme azalır → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Capillary rise h ∝ 1 / diameter: halving the diameter doubles the rise → statement I is {if:s1|true|false}.", "In the figure the narrowest tube is {if:thin == 1|K|{if:thin == 2|L|M}} and the water rises highest there → statement II is {if:q == thin|true|false}.", "h ∝ γ: if the surface tension decreases the rise decreases → statement III is {if:s3|true|false}."],
          de: ["Kapillare Steighöhe h ∝ 1 / Durchmesser: halber Durchmesser verdoppelt die Steighöhe → Aussage I ist {if:s1|richtig|falsch}.", "In der Abbildung ist die engste Röhre {if:thin == 1|K|{if:thin == 2|L|M}}, dort steigt das Wasser am höchsten → Aussage II ist {if:q == thin|richtig|falsch}.", "h ∝ γ: sinkt die Oberflächenspannung, sinkt die Steighöhe → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 3: üç sıvı — su, cıva, benzeri; yüzey biçimi
        vars: {
          rK: { values: [0, 1] }, rL: { values: [0, 1] }, rM: { values: [0, 1] }, cnt: "rK + rL + rM",
          q1: { values: [1, 2, 3] }, s1: { values: [0, 1] }, q2: { values: [1, 2, 3] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
          r1: "pick(q1, rK, rL, rM)", r2: "pick(q2, rK, rL, rM)", t1: "if(s1 == r1, 1, 0)", t2: "if(s2 == r2, 1, 0)", t3: "if(cnt == 2, s3, 1 - s3)",
        },
        where: ["cnt >= 1", "cnt <= 2", "q1 != q2"],
        statements: [
          { text: T("{if:q1 == 1|K|{if:q1 == 2|L|M}} sıvısı camı {if:s1|ıslatır|ıslatmaz}.", "Liquid {if:q1 == 1|K|{if:q1 == 2|L|M}} {if:s1|wets|does not wet} glass.", "Flüssigkeit {if:q1 == 1|K|{if:q1 == 2|L|M}} {if:s1|benetzt|benetzt nicht} das Glas."), truth: "t1" },
          { text: T("{if:q2 == 1|K|{if:q2 == 2|L|M}} sıvısında kohezyon, sıvı–cam adezyonundan {if:s2|küçüktür|büyüktür}.", "In liquid {if:q2 == 1|K|{if:q2 == 2|L|M}} the cohesion is {if:s2|smaller|greater} than the liquid–glass adhesion.", "In Flüssigkeit {if:q2 == 1|K|{if:q2 == 2|L|M}} ist die Kohäsion {if:s2|kleiner|größer} als die Adhäsion Flüssigkeit–Glas."), truth: "t2" },
          { text: T("Üç sıvıdan {if:s3|ikisinin|yalnız birinin} serbest yüzeyi çukurdur (iç bükey).", "Of the three liquids, {if:s3|two have|only one has} a concave free surface.", "Von den drei Flüssigkeiten hat {if:s3|zwei|nur eine} eine nach innen gewölbte (konkave) Oberfläche."), truth: "t3" },
        ],
        lures: [["if(t1 * t2 * t3 == 1, 1, 1 - t1)", "if(t1 * t2 * t3 == 1, 1, 1 - t2)", "1 - t3"]],
        text: T("Aynı sıcaklıktaki K, L ve M sıvılarının kaplarına aynı çaplı ince cam borular daldırılıyor. Sıvı seviyeleri ve yüzey biçimleri şekildeki gibidir. Buna göre,", "Narrow glass tubes of the same diameter are dipped into dishes of liquids K, L and M at the same temperature. The levels and surface shapes are as shown. Consider the following statements.", "In Schalen der Flüssigkeiten K, L und M gleicher Temperatur werden gleich dünne Glasrohre getaucht. Stände und Oberflächenformen sind abgebildet. Betrachte die folgenden Aussagen."),
        figure: (v, f) => kilcalSahne(f, [["K", v.rK, "liq"], ["L", v.rL, "liq2"], ["M", v.rM, "liq3"]].map(([n, r, cls]) => ({ r, cls, tw: 8, rise: r ? 42 : -14, name: f.t({ tr: n + " sıvısı", en: "liquid " + n, de: "Flüssigkeit " + n }) }))),
        steps: {
          tr: ["Borudaki seviye kaptakinden yüksek, yüzey çukursa sıvı camı ıslatır (adezyon > kohezyon); seviye düşük, yüzey tümsekse ıslatmaz (kohezyon > adezyon).", "Şekilde çukur yüzeyli sıvı sayısı: {cnt}. I. yargı {if:t1|doğru|yanlış}; II. yargı {if:t2|doğru|yanlış}.", "III. yargı {if:t3|doğru|yanlış}."],
          en: ["If the level in the tube is higher than in the dish and the surface is concave, the liquid wets the glass (adhesion > cohesion); if it is lower and the surface convex, it does not (cohesion > adhesion).", "Number of liquids with a concave surface in the figure: {cnt}. Statement I is {if:t1|true|false}; statement II is {if:t2|true|false}.", "Statement III is {if:t3|true|false}."],
          de: ["Steht der Spiegel im Rohr höher als in der Schale und ist die Oberfläche konkav, benetzt die Flüssigkeit das Glas (Adhäsion > Kohäsion); steht er tiefer und ist sie konvex, nicht (Kohäsion > Adhäsion).", "Anzahl der Flüssigkeiten mit konkaver Oberfläche in der Abbildung: {cnt}. Aussage I ist {if:t1|richtig|falsch}; Aussage II ist {if:t2|richtig|falsch}.", "Aussage III ist {if:t3|richtig|falsch}."],
        },
      },
      { // 4: su ve sabunlu su — yüzey gerilimi karşılaştırması
        where: [],
        vars: { hi: { values: [1, 2] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] }, t1: "if(hi == 1, s1, 1 - s1)" },
        statements: [
          { text: T("K sıvısının yüzey gerilimi L sıvısınınkinden {if:s1|büyüktür|küçüktür}.", "The surface tension of liquid K is {if:s1|greater|smaller} than that of liquid L.", "Die Oberflächenspannung der Flüssigkeit K ist {if:s1|größer|kleiner} als die der Flüssigkeit L."), truth: "t1" },
          { text: T("L'ye deterjan eklenirse L borusundaki seviye {if:s2|düşer|yükselir}.", "If detergent is added to L, the level in tube L {if:s2|falls|rises}.", "Gibt man Spülmittel zu L, {if:s2|sinkt|steigt} der Stand in Röhre L."), truth: "s2" },
          { text: T("Sıvı sütununun ağırlığı, yüzey gerilimi kuvvetinin düşey bileşeniyle {if:s3|dengelenir|dengelenmez}.", "The weight of the liquid column {if:s3|is balanced by|is not balanced by} the vertical component of the surface-tension force.", "Das Gewicht der Flüssigkeitssäule {if:s3|wird durch die senkrechte Komponente der Oberflächenspannungskraft ausgeglichen|wird nicht durch die senkrechte Komponente der Oberflächenspannungskraft ausgeglichen}."), truth: "s3" },
        ],
        lures: [["if(t1 * s2 * s3 == 1, 1, 1 - t1)", "if(t1 * s2 * s3 == 1, 1, 1 - s2)", "1 - s3"]],
        text: T("Aynı sıcaklıkta, aynı çaplı cam kılcal borular K ve L sıvılarına daldırılıyor; sıvı seviyeleri şekildeki gibidir (iki sıvının özkütlesi ve adezyonu aynı kabul edilir). Buna göre,", "Glass capillary tubes of the same diameter are dipped into liquids K and L at the same temperature; the levels are as shown (the two liquids are taken to have the same density and adhesion). Consider the following statements.", "Gleich dicke Glaskapillaren tauchen bei gleicher Temperatur in die Flüssigkeiten K und L; die Stände sind abgebildet (beide Flüssigkeiten gelten als gleich dicht und gleich adhäsiv). Betrachte die folgenden Aussagen."),
        figure: (v, f) => kilcalSahne(f, [{ r: 1, tw: 9, rise: v.hi === 1 ? 58 : 30, name: f.t({ tr: "K sıvısı", en: "liquid K", de: "Flüssigkeit K" }) }, { r: 1, tw: 9, rise: v.hi === 1 ? 30 : 58, cls: "liq2", name: f.t({ tr: "L sıvısı", en: "liquid L", de: "Flüssigkeit L" }) }]),
        steps: {
          tr: ["Aynı çap ve özkütlede yükselme h ∝ γ'dır: seviyesi yüksek olan sıvının yüzey gerilimi büyüktür. Şekilde {if:hi == 1|K|L} daha yüksek → I. yargı {if:t1|doğru|yanlış}.", "Deterjan yüzey gerilimini azaltır, seviye düşer → II. yargı {if:s2|doğru|yanlış}.", "Denge: ağırlık = γ · çevre · cos θ → III. yargı {if:s3|doğru|yanlış}."],
          en: ["For the same diameter and density the rise h ∝ γ: the liquid with the higher level has the greater surface tension. In the figure {if:hi == 1|K|L} is higher → statement I is {if:t1|true|false}.", "Detergent lowers the surface tension, the level falls → statement II is {if:s2|true|false}.", "Equilibrium: weight = γ · circumference · cos θ → statement III is {if:s3|true|false}."],
          de: ["Bei gleichem Durchmesser und gleicher Dichte gilt h ∝ γ: die Flüssigkeit mit dem höheren Stand hat die größere Oberflächenspannung. In der Abbildung ist {if:hi == 1|K|L} höher → Aussage I ist {if:t1|richtig|falsch}.", "Spülmittel senkt die Oberflächenspannung, der Stand sinkt → Aussage II ist {if:s2|richtig|falsch}.", "Gleichgewicht: Gewicht = γ · Umfang · cos θ → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 5: cam ve parafin kaplı boru — aynı su
        where: [],
        vars: { m: { values: [1, 2] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] }, t1: "if(m == 1, s1, 1 - s1)" },
        statements: [
          { text: T("Parafin kaplı boru, {if:s1|K|L} borusudur.", "The paraffin-coated tube is tube {if:s1|K|L}.", "Die paraffinbeschichtete Röhre ist Röhre {if:s1|K|L}."), truth: "t1" },
          { text: T("Parafin kaplı borudaki su seviyesi, kaptaki seviyeden {if:s2|düşüktür|yüksektir}.", "The water level in the paraffin-coated tube is {if:s2|lower|higher} than the level in the dish.", "Der Wasserstand in der paraffinbeschichteten Röhre liegt {if:s2|tiefer|höher} als der in der Schale."), truth: "s2" },
          { text: T("Parafin kaplı boruda su ile boru arasındaki adezyon, su kohezyonundan {if:s3|küçüktür|büyüktür}.", "In the paraffin-coated tube the adhesion between water and tube is {if:s3|smaller|greater} than the cohesion of water.", "In der paraffinbeschichteten Röhre ist die Adhäsion zwischen Wasser und Röhre {if:s3|kleiner|größer} als die Kohäsion des Wassers."), truth: "s3" },
        ],
        lures: [["if(t1 * s2 * s3 == 1, 1, 1 - t1)", "if(t1 * s2 * s3 == 1, 1, 1 - s2)", "1 - s3"]],
        text: T("Bir laborant, iç yüzeylerinden biri parafinle kaplanmış iki özdeş cam kılcal boruyu aynı su kabına daldırıyor. Su seviyeleri ve su yüzeylerinin biçimi şekilde gösterilmiştir. Bu durumda,", "A lab technician dips two identical glass capillary tubes, one of them coated inside with paraffin, into the same dish of water. The water levels and the shapes of the water surfaces are shown. Under these conditions, consider the statements.", "Eine Laborantin taucht zwei gleiche Glaskapillaren, von denen eine innen mit Paraffin beschichtet ist, in dieselbe Wasserschale. Wasserstände und Oberflächenformen sind dargestellt. Beurteile unter diesen Bedingungen die Aussagen."),
        figure: (v, f) => kilcalSahne(f, [{ r: v.m === 1 ? 0 : 1, tw: 9, rise: v.m === 1 ? -14 : 46, name: "K" }, { r: v.m === 1 ? 1 : 0, tw: 9, rise: v.m === 1 ? 46 : -14, name: "L" }]),
        steps: {
          tr: ["Temiz camda su yükselir, yüzey çukurdur; parafin suyu ıslatmaz: seviye alçalır, yüzey tümsektir. Şekilde {if:m == 1|K|L} alçalıyor → parafin kaplı olan {if:m == 1|K|L}. I. yargı {if:t1|doğru|yanlış}.", "Parafin kaplı boruda seviye kaptakinden düşüktür → II. yargı {if:s2|doğru|yanlış}.", "Parafinde adezyon < kohezyon → III. yargı {if:s3|doğru|yanlış}."],
          en: ["On clean glass the water rises and the surface is concave; paraffin is not wetted: the level falls and the surface is convex. In the figure {if:m == 1|K|L} falls → the coated tube is {if:m == 1|K|L}. Statement I is {if:t1|true|false}.", "In the coated tube the level is lower than in the dish → statement II is {if:s2|true|false}.", "On paraffin adhesion < cohesion → statement III is {if:s3|true|false}."],
          de: ["Auf sauberem Glas steigt das Wasser, die Oberfläche ist konkav; Paraffin wird nicht benetzt: der Stand sinkt, die Oberfläche ist konvex. In der Abbildung sinkt {if:m == 1|K|L} → die beschichtete Röhre ist {if:m == 1|K|L}. Aussage I ist {if:t1|richtig|falsch}.", "In der beschichteten Röhre liegt der Stand tiefer als in der Schale → Aussage II ist {if:s2|richtig|falsch}.", "Bei Paraffin gilt Adhäsion < Kohäsion → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
    ],
  });

  // ---------- 7) Suyun donması ve hal değişimi (yargı) ----------
  // d_buz = 0,9 g/cm³: m gram su donunca V_buz = m / 0,9, hacim m / 9 kadar artar; kütle değişmez.
  // Yanılgı: su da çoğu madde gibi donarken büzülür (hacim azalır, buz daha yoğun olur).
  add({
    id: "fiz9-madde-donma-hacim-yargi", level: 2,
    vars: {
      m: { values: [90, 180, 270, 360, 450, 540, 720, 900] },
      Vb: "m / 0.9", dV: "m / 9",
      w: { values: [1, 2] }, Vsh: "m + pick(w, m / 18, m / 6)",
      a1: { min: 1, max: 3 }, a2: { min: 1, max: 3 }, a3: { min: 1, max: 3 },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      t1: "if(a1 == 3, if(s1 == if(w == 1, 1, 0), 1, 0), s1)",
      y2: "if(a2 == 1, s2, 1 - s2)",
      y3: "if(a3 == 3, 1 - s3, s3)",
    },
    statements: [
      {
        text: chainT("a1",
          ["Su tamamen donduğunda buzun hacmi {if:s1|{Vb:0}|{=m*0.9:0}} cm³ olur.",
            "Su tamamen donduğunda hacmi {dV:0} cm³ {if:s1|artar|azalır}.",
            "Şişenin iç hacmi {Vsh:0} cm³ olduğuna göre su tamamen donduğunda şişe {if:s1|çatlar|çatlamaz}."],
          ["When the water has frozen completely, the volume of the ice is {if:s1|{Vb:0}|{=m*0.9:0}} cm³.",
            "When the water freezes completely, its volume {if:s1|increases|decreases} by {dV:0} cm³.",
            "Since the inner volume of the bottle is {Vsh:0} cm³, the bottle {if:s1|cracks|does not crack} when the water freezes completely."],
          ["Wenn das Wasser vollständig gefroren ist, beträgt das Volumen des Eises {if:s1|{Vb:0}|{=m*0.9:0}} cm³.",
            "Beim vollständigen Gefrieren {if:s1|nimmt das Volumen um {dV:0} cm³ zu|nimmt das Volumen um {dV:0} cm³ ab}.",
            "Da das Innenvolumen der Flasche {Vsh:0} cm³ beträgt, {if:s1|platzt die Flasche|platzt die Flasche nicht}, wenn das Wasser vollständig gefriert."]),
        truth: "t1",
      },
      {
        text: chainT("a2",
          ["Donma sırasında suyun kütlesi {if:s2|değişmez|azalır}.",
            "Oluşan buzun özkütlesi suyun özkütlesinden {if:s2|küçüktür|büyüktür}.",
            "Şişe kırılıp buz parçası bir bardak suya atılırsa buz {if:s2|yüzer|batar}."],
          ["During freezing, the mass of the water {if:s2|does not change|decreases}.",
            "The density of the ice formed is {if:s2|less|greater} than the density of water.",
            "If the bottle breaks and a piece of the ice is dropped into a glass of water, the ice {if:s2|floats|sinks}."],
          ["Beim Gefrieren {if:s2|ändert sich die Masse des Wassers nicht|nimmt die Masse des Wassers ab}.",
            "Die Dichte des entstandenen Eises ist {if:s2|kleiner|größer} als die Dichte von Wasser.",
            "Zerbricht die Flasche und wird ein Stück Eis in ein Glas Wasser gegeben, {if:s2|schwimmt|sinkt} das Eis."]),
        truth: "s2",
      },
      {
        text: chainT("a3",
          ["Parafin (mum) gibi maddelerin çoğunun hacmi katılaşırken {if:s3|azalır|artar}.",
            "Saf bir maddenin aynı basınçtaki donma sıcaklığı, erime sıcaklığına {if:s3|eşittir|eşit değildir}.",
            "Kışın açıkta kalan su borularının patlamasının nedeni, donan suyun hacminin {if:s3|artmasıdır|azalmasıdır}."],
          ["Most substances such as paraffin (candle wax) {if:s3|decrease|increase} in volume when they solidify.",
            "At the same pressure, the freezing point of a pure substance is {if:s3|equal|not equal} to its melting point.",
            "Water pipes left outdoors in winter burst because the volume of the freezing water {if:s3|increases|decreases}."],
          ["Die meisten Stoffe wie Paraffin (Kerzenwachs) {if:s3|verringern|vergrößern} beim Erstarren ihr Volumen.",
            "Bei gleichem Druck ist die Erstarrungstemperatur eines reinen Stoffes {if:s3|gleich|nicht gleich} seiner Schmelztemperatur.",
            "Wasserleitungen im Freien platzen im Winter, weil das Volumen des gefrierenden Wassers {if:s3|zunimmt|abnimmt}."]),
        truth: "s3",
      },
    ],
    lures: [["1 - s1", "y2", "y3"]],
    text: T(
      "Kapalı bir cam şişede {m} g su vardır. Şişe, suyun tamamı donana kadar dondurucuda bekletiliyor. (d<sub>su</sub> = 1 g/cm³, d<sub>buz</sub> = 0,9 g/cm³) Buna göre,",
      "A closed glass bottle contains {m} g of water. The bottle is left in a freezer until all the water has frozen. (ρ<sub>water</sub> = 1 g/cm³, ρ<sub>ice</sub> = 0.9 g/cm³) Consider the following statements.",
      "Eine verschlossene Glasflasche enthält {m} g Wasser. Die Flasche bleibt im Gefrierschrank, bis das gesamte Wasser gefroren ist. (ρ<sub>Wasser</sub> = 1 g/cm³, ρ<sub>Eis</sub> = 0,9 g/cm³) Betrachte die folgenden Aussagen.",
    ),
    scenarios: [
      {},
      { // 2: yüzen buz — batan hacim, erime ve kütle
        vars: { m: { values: [90, 180, 270, 360, 450, 540, 720] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        statements: [
          { text: T("Bir bardaktaki suda yüzen {m} g'lık buz bloğunun su altında kalan kısmının hacmi {if:s1|{m:0}|{=m*0.9:0}} cm³'tür.",
            "The part under water of a {m} g ice block floating in a glass of water has a volume of {if:s1|{m:0}|{=m*0.9:0}} cm³.",
            "Der unter Wasser liegende Teil eines in einem Glas Wasser schwimmenden Eisblocks von {m} g hat ein Volumen von {if:s1|{m:0}|{=m*0.9:0}} cm³."), truth: "s1" },
          { text: T("Bardağın ağzına kadar dolu olmadığı varsayılırsa, yüzen buz tamamen erirse bardaktaki su seviyesi {if:s2|değişmez|yükselir}.",
            "If the glass is not full to the brim, the water level in the glass {if:s2|does not change|rises} when the floating ice melts completely.",
            "Ist das Glas nicht randvoll, {if:s2|ändert sich der Wasserstand nicht|steigt der Wasserstand}, wenn das schwimmende Eis vollständig schmilzt."), truth: "s2" },
          { text: T("Buz erirken kütlesi {if:s3|değişmez|azalır}.",
            "While ice melts, its mass {if:s3|does not change|decreases}.",
            "Beim Schmelzen {if:s3|ändert sich die Masse des Eises nicht|nimmt die Masse des Eises ab}."), truth: "s3" },
        ],
        lures: [["if(s1 * s2 * s3 == 1, 1, 1 - s1)", "if(s1 * s2 * s3 == 1, 1, 1 - s2)", "1 - s3"]],
        text: T("Suda yüzen buzla ilgili,", "Concerning ice floating in water, consider the following statements.", "Zu im Wasser schwimmendem Eis:"),
        steps: {
          tr: ["Yüzen cisim kendi ağırlığı kadar sıvı yer değiştirir: buzun kütlesi {m} g ise taşan su {m} g, yani {m} cm³. Su altındaki hacim {m} cm³; buzun tamamı {=m/0.9:0} cm³ → I. yargı {if:s1|doğru|yanlış}.", "Erirken buz, kendi kütlesi kadar su olur ve tam o hacmi doldurur (yer değiştirdiği hacim kadar): seviye değişmez → II. yargı {if:s2|doğru|yanlış}.", "Erime hal değişimidir, kütle korunur → III. yargı {if:s3|doğru|yanlış}."],
          en: ["A floating body displaces its own weight of liquid: an ice mass of {m} g displaces {m} g of water, i.e. {m} cm³. The submerged volume is {m} cm³ (the whole block is {=m/0.9:0} cm³) → statement I is {if:s1|true|false}.", "On melting, the ice becomes water of the same mass, which fills exactly the volume it displaced: the level does not change → statement II is {if:s2|true|false}.", "Melting is a phase change; mass is conserved → statement III is {if:s3|true|false}."],
          de: ["Ein schwimmender Körper verdrängt Flüssigkeit von seinem Gewicht: {m} g Eis verdrängen {m} g Wasser, also {m} cm³. Das eingetauchte Volumen ist {m} cm³ (der ganze Block hat {=m/0.9:0} cm³) → Aussage I ist {if:s1|richtig|falsch}.", "Beim Schmelzen wird das Eis zu Wasser gleicher Masse, das genau das verdrängte Volumen füllt: der Wasserstand ändert sich nicht → Aussage II ist {if:s2|richtig|falsch}.", "Schmelzen ist ein Phasenübergang; die Masse bleibt erhalten → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 3: ağzı kapalı kavanoz — çatlama ve parafin karşılaştırması
        vars: {
          m: { values: [90, 180, 270, 360, 450, 540] }, w: { values: [1, 2] }, Vsh: "m + pick(w, m / 18, m / 6)",
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        statements: [
          { text: T("İç hacmi {Vsh:0} cm³ olan kapalı bir cam kavanoz {m} g suyla tamamen dolduruluyor ve dondurucuya konuluyor; kavanoz {if:s1|çatlar|çatlamaz}.",
            "A closed glass jar of inner volume {Vsh:0} cm³ is filled completely with {m} g of water and put in the freezer; the jar {if:s1|cracks|does not crack}.",
            "Ein verschlossenes Glas mit {Vsh:0} cm³ Innenvolumen wird mit {m} g Wasser ganz gefüllt und in das Gefrierfach gestellt; das Glas {if:s1|platzt|platzt nicht}."), truth: "if(w == 1, s1, 1 - s1)" },
          { text: T("Kavanozdaki suyun donmasıyla oluşan buzun özkütlesi {if:s2|0,9|1,1} g/cm³ civarındadır.",
            "The density of the ice formed in the jar is about {if:s2|0.9|1.1} g/cm³.",
            "Die Dichte des im Glas entstandenen Eises beträgt etwa {if:s2|0,9|1,1} g/cm³."), truth: "s2" },
          { text: T("Aynı kavanoz sıvı parafinle doldurulup katılaşana kadar soğutulsaydı kavanoz {if:s3|çatlamazdı|çatlardı}.",
            "If the same jar were filled with liquid paraffin and cooled until it solidified, the jar {if:s3|would not crack|would crack}.",
            "Würde dasselbe Glas mit flüssigem Paraffin gefüllt und bis zum Erstarren gekühlt, {if:s3|platzte das Glas nicht|platzte das Glas}."), truth: "s3" },
        ],
        lures: [["if(s1 * s2 * s3 == 1, 1, 1 - s1)", "if(s1 * s2 * s3 == 1, 1, 1 - s2)", "1 - s3"]],
        text: T("Kapalı bir kavanozda donan suyla ilgili,", "Concerning water freezing in a closed jar, consider the following statements.", "Zu Wasser, das in einem verschlossenen Glas gefriert:"),
        steps: {
          tr: ["{m} g su donunca buz hacmi {=m/0.9:0} cm³ olur (d<sub>buz</sub> = 0,9 g/cm³). Kavanozun iç hacmi {Vsh:0} cm³ olduğundan buz {if:w == 1|kavanoza sığmaz, kavanoz çatlar|kavanoza sığar, kavanoz çatlamaz} → I. yargı {if:s1|doğru|yanlış} (iddia: {if:s1|çatlar|çatlamaz}).", "Buzun özkütlesi 0,9 g/cm³ → II. yargı {if:s2|doğru|yanlış}.", "Parafin katılaşırken büzülür; kavanoza zarar vermez → III. yargı {if:s3|doğru|yanlış}."],
          en: ["When {m} g of water freezes the ice occupies {=m/0.9:0} cm³ (ρ<sub>ice</sub> = 0.9 g/cm³). The jar's inner volume is {Vsh:0} cm³, so the ice {if:w == 1|does not fit and the jar cracks|fits and the jar does not crack} → statement I is {if:s1|true|false} (claim: {if:s1|cracks|does not crack}).", "Ice has a density of 0.9 g/cm³ → statement II is {if:s2|true|false}.", "Paraffin shrinks on solidifying and does not harm the jar → statement III is {if:s3|true|false}."],
          de: ["Gefrieren {m} g Wasser, nimmt das Eis {=m/0.9:0} cm³ ein (ρ<sub>Eis</sub> = 0,9 g/cm³). Das Innenvolumen beträgt {Vsh:0} cm³, also {if:w == 1|passt das Eis nicht hinein und das Glas platzt|passt das Eis hinein und das Glas platzt nicht} → Aussage I ist {if:s1|richtig|falsch} (Behauptung: {if:s1|platzt|platzt nicht}).", "Eis hat eine Dichte von 0,9 g/cm³ → Aussage II ist {if:s2|richtig|falsch}.", "Paraffin schrumpft beim Erstarren und schadet dem Glas nicht → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 4: parafin — çoğu madde donarken büzülür
        vars: { V: { values: [200, 400, 500, 800, 1000] }, c: { values: [5, 10, 15] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        statements: [
          { text: T("Hacmi {V} cm³ olan sıvı parafin donarken hacmi %{c} azalıyorsa katı parafinin hacmi {if:s1|{=V*(1-c/100):0}|{=V*(1+c/100):0}} cm³ olur.",
            "If {V} cm³ of liquid paraffin shrinks by {c}% in volume while freezing, the solid paraffin has a volume of {if:s1|{=V*(1-c/100):0}|{=V*(1+c/100):0}} cm³.",
            "Schrumpft flüssiges Paraffin von {V} cm³ beim Erstarren um {c} % im Volumen, hat das feste Paraffin ein Volumen von {if:s1|{=V*(1-c/100):0}|{=V*(1+c/100):0}} cm³."), truth: "s1" },
          { text: T("Katı parafinin özkütlesi sıvı hâlindekinden {if:s2|büyüktür|küçüktür}.",
            "The density of solid paraffin is {if:s2|greater|smaller} than that of liquid paraffin.",
            "Die Dichte von festem Paraffin ist {if:s2|größer|kleiner} als die von flüssigem Paraffin."), truth: "s2" },
          { text: T("Katı bir parafin parçası kendi eriyiğine bırakılırsa {if:s3|batar|yüzer}.",
            "A piece of solid paraffin dropped into its own melt {if:s3|sinks|floats}.",
            "Ein Stück festes Paraffin, in seine eigene Schmelze gelegt, {if:s3|sinkt|schwimmt}."), truth: "s3" },
        ],
        lures: [["if(s1 * s2 * s3 == 1, 1, 1 - s1)", "if(s1 * s2 * s3 == 1, 1, 1 - s2)", "1 - s3"]],
        text: T("Mum yapımında kullanılan parafinin donmasıyla ilgili,", "Concerning the freezing of the paraffin used in candle making, consider the following statements.", "Zum Erstarren von Paraffin, das für Kerzen verwendet wird:"),
        steps: {
          tr: ["Kütle sabit, hacim %{c} azalıyor: V' = {V} · (1 − {=c/100}) = {=V*(1-c/100):0} cm³ → I. yargı {if:s1|doğru|yanlış}.", "d = m / V; hacim küçülünce özkütle artar → katı parafin daha yoğundur → II. yargı {if:s2|doğru|yanlış}.", "Özkütlesi eriyikten büyük olan katı parça eriyikte batar → III. yargı {if:s3|doğru|yanlış}."],
          en: ["The mass is constant and the volume drops by {c}%: V' = {V} · (1 − {=c/100}) = {=V*(1-c/100):0} cm³ → statement I is {if:s1|true|false}.", "ρ = m / V; as the volume shrinks the density rises → solid paraffin is denser → statement II is {if:s2|true|false}.", "A solid piece denser than its melt sinks in it → statement III is {if:s3|true|false}."],
          de: ["Die Masse bleibt gleich, das Volumen nimmt um {c} % ab: V' = {V} · (1 − {=c/100}) = {=V*(1-c/100):0} cm³ → Aussage I ist {if:s1|richtig|falsch}.", "ρ = m / V; bei kleinerem Volumen steigt die Dichte → festes Paraffin ist dichter → Aussage II ist {if:s2|richtig|falsch}.", "Ein festes Stück, das dichter als seine Schmelze ist, sinkt darin → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
      { // 5: göl — kışın buz tabakası ve suyun 4 °C davranışı
        vars: { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        statements: [
          { text: T("Kışın göl yüzeyi donarken göl tabanındaki suyun sıcaklığı yaklaşık {if:s1|4 °C|0 °C} civarında kalır.",
            "In winter, while the surface of a lake freezes, the water at the bottom stays at about {if:s1|4 °C|0 °C}.",
            "Im Winter, wenn die Seeoberfläche gefriert, bleibt das Wasser am Grund bei etwa {if:s1|4 °C|0 °C}."), truth: "s1" },
          { text: T("Yüzeydeki buz tabakası, altındaki suyun daha fazla donmasını {if:s2|yavaşlatır|hızlandırır}.",
            "The ice layer at the surface {if:s2|slows down|speeds up} further freezing of the water below.",
            "Die Eisschicht an der Oberfläche {if:s2|verlangsamt|beschleunigt} das weitere Gefrieren des Wassers darunter."), truth: "s2" },
          { text: T("Buz, suyun üstünde yüzer; çünkü buzun özkütlesi suyunkinden {if:s3|küçüktür|büyüktür}.",
            "Ice floats on water because the density of ice is {if:s3|less|greater} than that of water.",
            "Eis schwimmt auf Wasser, weil die Dichte des Eises {if:s3|kleiner|größer} als die des Wassers ist."), truth: "s3" },
        ],
        lures: [["if(s1 * s2 * s3 == 1, 1, 1 - s1)", "if(s1 * s2 * s3 == 1, 1, 1 - s2)", "1 - s3"]],
        text: T("Kışın donan göllerle ilgili,", "Concerning lakes that freeze in winter, consider the following statements.", "Zu Seen, die im Winter zufrieren:"),
        steps: {
          tr: ["Suyun özkütlesi 4 °C'de en büyüktür; bu yüzden en soğuk değil, 4 °C'lik su dibe çöker → I. yargı {if:s1|doğru|yanlış}.", "Buz zayıf ısı iletkenidir; üstteki tabaka altını yalıtır, donma yavaşlar → II. yargı {if:s2|doğru|yanlış}.", "Buzun özkütlesi (0,9 g/cm³) suyunkinden (1 g/cm³) küçüktür, bu yüzden yüzer → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Water is densest at 4 °C, so it is the 4 °C water, not the coldest, that sinks to the bottom → statement I is {if:s1|true|false}.", "Ice is a poor conductor of heat; the layer insulates the water below and freezing slows down → statement II is {if:s2|true|false}.", "The density of ice (0.9 g/cm³) is less than that of water (1 g/cm³), so it floats → statement III is {if:s3|true|false}."],
          de: ["Wasser hat bei 4 °C seine größte Dichte; deshalb sinkt das 4 °C warme, nicht das kälteste Wasser zum Grund → Aussage I ist {if:s1|richtig|falsch}.", "Eis leitet Wärme schlecht; die Schicht isoliert das Wasser darunter und das Gefrieren verlangsamt sich → Aussage II ist {if:s2|richtig|falsch}.", "Die Dichte von Eis (0,9 g/cm³) ist kleiner als die von Wasser (1 g/cm³), also schwimmt es → Aussage III ist {if:s3|richtig|falsch}."],
        },
      },
    ],
  });

  // ---------- 8) Dereceli silindir okumalarından özkütle sıralaması ----------
  // d = m / (son − ilk). Yanılgılar: kütlesi büyük olan daha yoğun; son okuması büyük olan daha yoğun; hacmi büyük olan daha yoğun.
  add({
    id: "fiz9-madde-dereceli-silindir-siralama", level: 2,
    vars: {
      iK: { values: [30, 40, 50, 60] }, iL: { values: [30, 40, 50, 60] }, iM: { values: [30, 40, 50, 60] },
      vK: { values: [4, 5, 6, 8, 10, 12, 15, 20] }, vL: { values: [4, 5, 6, 8, 10, 12, 15, 20] }, vM: { values: [4, 5, 6, 8, 10, 12, 15, 20] },
      dK: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, dL: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, dM: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] },
      mK: "dK * vK", mL: "dL * vL", mM: "dM * vM",
      sK: "iK + vK", sL: "iL + vL", sM: "iM + vM",
    },
    where: [isInt("mK * 10"), isInt("mL * 10"), isInt("mM * 10"),
      differs((x) => `d${x}`, (x) => `m${x}`), differs((x) => `d${x}`, (x) => `s${x}`), differs((x) => `d${x}`, (x) => `v${x}`)],
    items: { K: "dK", L: "dL", M: "dM" },
    lures: [{ K: "mK", L: "mL", M: "mM" }, { K: "sK", L: "sL", M: "sM" }, { K: "vK", L: "vL", M: "vM" }],
    symbol: "d",
    text: T(
      "Bir öğrenci, içinde su bulunan üç dereceli silindire sırasıyla K, L ve M katı parçalarını bırakıyor; parçalar tamamen batıyor ve su emmiyor. Parçaların kütleleri ile silindirlerdeki ilk ve son su seviyesi okumaları tablodaki gibidir. Buna göre parçaların özkütleleri d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir?",
      "A student drops solid pieces K, L and M into three measuring cylinders containing water; each piece sinks completely and absorbs no water. The masses of the pieces and the initial and final water-level readings are given in the table. How are the densities d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> of the pieces related?",
      "Ein Schüler lässt die festen Stücke K, L und M in drei Messzylinder mit Wasser fallen; jedes Stück sinkt vollständig ein und saugt kein Wasser auf. Die Massen der Stücke sowie die Anfangs- und Endablesungen des Wasserstands stehen in der Tabelle. Wie verhalten sich die Dichten d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub> der Stücke?",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 118);
      s.add(f.table(6, 6, f.dimHalo ? [158, 58, 58, 58] : [136, 64, 64, 64], 26, [
        [f.t({ tr: "Parça", en: "Piece", de: "Stück" }), "K", "L", "M"],
        [f.t({ tr: "Kütle (g)", en: "Mass (g)", de: "Masse (g)" }), f.n(v.mK), f.n(v.mL), f.n(v.mM)],
        [f.t({ tr: "İlk okuma (cm³)", en: "Initial reading (cm³)", de: "Anfangswert (cm³)" }), f.n(v.iK), f.n(v.iL), f.n(v.iM)],
        [f.t({ tr: "Son okuma (cm³)", en: "Final reading (cm³)", de: "Endwert (cm³)" }), f.n(v.sK), f.n(v.sL), f.n(v.sM)],
      ]));
      return s;
    },
    scenarios: [
      {},
      { // 2: taşırma kabı — taşan su hacmi = cismin hacmi
        vars: {
          vK: { values: [4, 5, 6, 8, 10, 12, 15, 20] }, vL: { values: [4, 5, 6, 8, 10, 12, 15, 20] }, vM: { values: [4, 5, 6, 8, 10, 12, 15, 20] },
          dK: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, dL: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, dM: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, mK: "dK * vK", mL: "dL * vL", mM: "dM * vM",
        },
        where: [isInt("mK * 10"), isInt("mL * 10"), isInt("mM * 10"), differs((x) => `d${x}`, (x) => `m${x}`), differs((x) => `d${x}`, (x) => `v${x}`), differs((x) => `d${x}`, (x) => `m${x} - v${x}`)],
        items: { K: "dK", L: "dL", M: "dM" },
        lures: [{ K: "mK", L: "mL", M: "mM" }, { K: "vK", L: "vL", M: "vM" }, { K: "mK - vK", L: "mL - vL", M: "mM - vM" }],
        symbol: "d",
        text: T(
          "Bir öğretmen, tamamen suyla dolu taşırma kabına sırasıyla K, L ve M taş örneklerini ayrı ayrı bırakıyor; örnekler tamamen batıyor ve su emmiyor. Tartıda ölçülen kütleler ile her seferinde taşan suyun hacmi tablodaki gibidir. Buna göre örneklerin özkütleleri d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir?",
          "A teacher drops stone samples K, L and M one at a time into an overflow can filled to the brim with water; each sample sinks completely and absorbs no water. The masses on the balance and the volume of water that overflows each time are given in the table. How are the densities d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> of the samples related?",
          "Eine Lehrerin lässt die Gesteinsproben K, L und M nacheinander in ein randvoll mit Wasser gefülltes Überlaufgefäß fallen; jede Probe sinkt vollständig ein und saugt kein Wasser auf. Die Massen auf der Waage und das jeweils überlaufende Wasservolumen stehen in der Tabelle. Wie verhalten sich die Dichten d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub> der Proben?",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 92);
          s.add(f.table(6, 6, f.dimHalo ? [168, 58, 58, 58] : [146, 64, 64, 64], 26, [
            [f.t({ tr: "Örnek", en: "Sample", de: "Probe" }), "K", "L", "M"],
            [f.t({ tr: "Kütle (g)", en: "Mass (g)", de: "Masse (g)" }), f.n(v.mK), f.n(v.mL), f.n(v.mM)],
            [f.t({ tr: "Taşan su (cm³)", en: "Overflow (cm³)", de: "Überlauf (cm³)" }), f.n(v.vK), f.n(v.vL), f.n(v.vM)],
          ]));
          return s;
        },
        steps: {
          tr: ["Taşan suyun hacmi örneğin hacmine eşittir: V<sub>K</sub> = {vK}, V<sub>L</sub> = {vL}, V<sub>M</sub> = {vM} cm³.", "d = m / V: d<sub>K</sub> = {mK} / {vK} = {dK}, d<sub>L</sub> = {mL} / {vL} = {dL}, d<sub>M</sub> = {mM} / {vM} = {dM} g/cm³.", "Sıralama bu üç değerin karşılaştırılmasıdır. (Yalnız kütleye ya da yalnız hacme bakmak yanıltır.)"],
          en: ["The volume of the overflowed water equals the volume of the sample: V<sub>K</sub> = {vK}, V<sub>L</sub> = {vL}, V<sub>M</sub> = {vM} cm³.", "ρ = m / V: ρ<sub>K</sub> = {mK} / {vK} = {dK}, ρ<sub>L</sub> = {mL} / {vL} = {dL}, ρ<sub>M</sub> = {mM} / {vM} = {dM} g/cm³.", "The order follows from comparing these three values. (Looking only at mass or only at volume misleads.)"],
          de: ["Das Volumen des übergelaufenen Wassers ist gleich dem Probenvolumen: V<sub>K</sub> = {vK}, V<sub>L</sub> = {vL}, V<sub>M</sub> = {vM} cm³.", "ρ = m / V: ρ<sub>K</sub> = {mK} / {vK} = {dK}, ρ<sub>L</sub> = {mL} / {vL} = {dL}, ρ<sub>M</sub> = {mM} / {vM} = {dM} g/cm³.", "Die Reihenfolge ergibt sich aus dem Vergleich dieser drei Werte. (Nur Masse oder nur Volumen zu betrachten täuscht.)"],
        },
      },
      { // 3: dinamometre — havada ve suda ağırlık; kaldırma kuvveti hacmi verir
        vars: {
          vK: { values: [20, 25, 30, 40, 50, 60] }, vL: { values: [20, 25, 30, 40, 50, 60] }, vM: { values: [20, 25, 30, 40, 50, 60] },
          dK: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, dL: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, dM: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, aK: "dK * vK / 100", aL: "dL * vL / 100", aM: "dM * vM / 100",
          bK: "(dK - 1) * vK / 100", bL: "(dL - 1) * vL / 100", bM: "(dM - 1) * vM / 100",
          fK: "aK - bK", fL: "aL - bL", fM: "aM - bM",
        },
        where: [isInt("dK * vK"), isInt("dL * vL"), isInt("dM * vM"), differs((x) => `d${x}`, (x) => `a${x}`), differs((x) => `d${x}`, (x) => `b${x}`), differs((x) => `d${x}`, (x) => `f${x}`)],
        items: { K: "dK", L: "dL", M: "dM" },
        lures: [{ K: "aK", L: "aL", M: "aM" }, { K: "bK", L: "bL", M: "bM" }, { K: "fK", L: "fL", M: "fM" }],
        symbol: "d",
        text: T(
          "Bir öğrenci, K, L ve M metal parçalarını dinamometreye asıp önce havada, sonra tamamen suya daldırarak ağırlıklarını okuyor; sonuçlar tablodaki gibidir. Buna göre parçaların özkütleleri d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s², d<sub>su</sub> = 1 g/cm³)",
          "A student hangs metal pieces K, L and M from a spring balance and reads their weights first in air and then fully immersed in water; the results are in the table. How are the densities d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> of the pieces related? (g = 10 m/s², ρ<sub>water</sub> = 1 g/cm³)",
          "Ein Schüler hängt die Metallstücke K, L und M an einen Kraftmesser und liest ihr Gewicht zuerst in Luft und dann ganz in Wasser getaucht ab; die Ergebnisse stehen in der Tabelle. Wie verhalten sich die Dichten d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub> der Stücke? (g = 10 m/s², ρ<sub>Wasser</sub> = 1 g/cm³)",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 92);
          s.add(f.table(6, 6, f.dimHalo ? [168, 58, 58, 58] : [146, 64, 64, 64], 26, [
            [f.t({ tr: "Parça", en: "Piece", de: "Stück" }), "K", "L", "M"],
            [f.t({ tr: "Havada (N)", en: "In air (N)", de: "In Luft (N)" }), f.n(v.aK), f.n(v.aL), f.n(v.aM)],
            [f.t({ tr: "Suda (N)", en: "In water (N)", de: "In Wasser (N)" }), f.n(v.bK), f.n(v.bL), f.n(v.bM)],
          ]));
          return s;
        },
        steps: {
          tr: ["Kaldırma kuvveti F = havadaki − sudaki ağırlık: F<sub>K</sub> = {=aK-bK} N, F<sub>L</sub> = {=aL-bL} N, F<sub>M</sub> = {=aM-bM} N. F = d<sub>su</sub> · V · g olduğundan F, hacimle orantılıdır.", "Özkütle d = G / (g·V) ve F = d<sub>su</sub>·g·V olduğundan d / d<sub>su</sub> = G<sub>hava</sub> / F: d<sub>K</sub> = {aK} / {=aK-bK} = {dK}, d<sub>L</sub> = {aL} / {=aL-bL} = {dL}, d<sub>M</sub> = {aM} / {=aM-bM} = {dM} g/cm³.", "Sıralama bu değerlerin karşılaştırılmasıdır; yalnız ağırlığa ya da yalnız kaldırma kuvvetine bakmak yanıltır."],
          en: ["Buoyant force F = weight in air − weight in water: F<sub>K</sub> = {=aK-bK} N, F<sub>L</sub> = {=aL-bL} N, F<sub>M</sub> = {=aM-bM} N. Since F = ρ<sub>water</sub> · V · g, F is proportional to the volume.", "Because ρ = G / (g·V) and F = ρ<sub>water</sub>·g·V, ρ / ρ<sub>water</sub> = G<sub>air</sub> / F: ρ<sub>K</sub> = {aK} / {=aK-bK} = {dK}, ρ<sub>L</sub> = {aL} / {=aL-bL} = {dL}, ρ<sub>M</sub> = {aM} / {=aM-bM} = {dM} g/cm³.", "The order follows from these values; looking only at the weight or only at the buoyant force misleads."],
          de: ["Auftriebskraft F = Gewicht in Luft − Gewicht in Wasser: F<sub>K</sub> = {=aK-bK} N, F<sub>L</sub> = {=aL-bL} N, F<sub>M</sub> = {=aM-bM} N. Da F = ρ<sub>Wasser</sub> · V · g, ist F dem Volumen proportional.", "Wegen ρ = G / (g·V) und F = ρ<sub>Wasser</sub>·g·V gilt ρ / ρ<sub>Wasser</sub> = G<sub>Luft</sub> / F: ρ<sub>K</sub> = {aK} / {=aK-bK} = {dK}, ρ<sub>L</sub> = {aL} / {=aL-bL} = {dL}, ρ<sub>M</sub> = {aM} / {=aM-bM} = {dM} g/cm³.", "Die Reihenfolge ergibt sich aus diesen Werten; nur auf das Gewicht oder nur auf die Auftriebskraft zu achten täuscht."],
        },
      },
      { // 4: kuyumcu — üç silindirde batırılan parça; kütle terazi altında
        vars: {
          iK: { values: [30, 40, 50, 60] }, iL: { values: [30, 40, 50, 60] }, iM: { values: [30, 40, 50, 60] },
          vK: { values: [4, 5, 6, 8, 10, 12, 15, 20] }, vL: { values: [4, 5, 6, 8, 10, 12, 15, 20] }, vM: { values: [4, 5, 6, 8, 10, 12, 15, 20] },
          dK: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, dL: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, dM: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, mK: "dK * vK", mL: "dL * vL", mM: "dM * vM", sK: "iK + vK", sL: "iL + vL", sM: "iM + vM",
        },
        where: [isInt("mK * 10"), isInt("mL * 10"), isInt("mM * 10"), differs((x) => `d${x}`, (x) => `m${x}`), differs((x) => `d${x}`, (x) => `s${x}`), differs((x) => `d${x}`, (x) => `v${x}`)],
        items: { K: "dK", L: "dL", M: "dM" },
        lures: [{ K: "mK", L: "mL", M: "mM" }, { K: "sK", L: "sL", M: "sM" }, { K: "vK", L: "vL", M: "vM" }],
        symbol: "d",
        text: T(
          "Bir mineral koleksiyoncusu, kütleleri şekilde yazılı K, L ve M kristallerini içinde su bulunan üç dereceli silindire ayrı ayrı bırakıyor; kristaller tamamen batıyor ve su emmiyor. Silindirlerdeki su seviyesinin kristal bırakılmadan önceki ve sonraki hâli şekilde gösterilmiştir. Buna göre kristallerin özkütleleri d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir?",
          "A mineral collector drops crystals K, L and M, whose masses are written in the figure, one into each of three measuring cylinders containing water; the crystals sink completely and absorb no water. The water levels before and after the crystal is added are shown. How are the densities d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> of the crystals related?",
          "Ein Mineraliensammler legt die Kristalle K, L und M, deren Massen in der Abbildung stehen, je in einen von drei Messzylindern mit Wasser; die Kristalle sinken vollständig ein und saugen kein Wasser auf. Die Wasserstände vor und nach dem Hineinlegen sind abgebildet. Wie verhalten sich die Dichten d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub> der Kristalle?",
        ),
        figure: (v, f) => {
          const max = 100, ad = f.t({ tr: "su", en: "water", de: "Wasser" });
          const s = silSahne(f, 340, max, ["K", "L", "M"].map((n, i) => ({ x: 36 + i * 106, kat: [{ v: v["i" + n], cls: "liq", et: ad }], cisim: { v: v["v" + n], kind: "tas" }, okuma: [{ v: v["i" + n], et: f.n(v["i" + n]), dy: 8 }, { v: v["s" + n], et: f.n(v["s" + n]), dy: -8 }] })), 36);
          ["K", "L", "M"].forEach((n, i) => s.add(f.text(36 + i * 106 + 18, 214, n + ": " + f.n(v["m" + n]) + " g", { cls: "b" })));
          return s;
        },
        steps: {
          tr: ["Kristal tamamen battığı için hacmi seviye artışıdır: V<sub>K</sub> = {sK} − {iK} = {vK}, V<sub>L</sub> = {sL} − {iL} = {vL}, V<sub>M</sub> = {sM} − {iM} = {vM} cm³.", "d = m / V: d<sub>K</sub> = {mK} / {vK} = {dK}, d<sub>L</sub> = {mL} / {vL} = {dL}, d<sub>M</sub> = {mM} / {vM} = {dM} g/cm³.", "(Son okuma ya da kütle tek başına özkütleyi belirlemez.)"],
          en: ["The crystals sink completely, so each volume is the rise of the level: V<sub>K</sub> = {sK} − {iK} = {vK}, V<sub>L</sub> = {sL} − {iL} = {vL}, V<sub>M</sub> = {sM} − {iM} = {vM} cm³.", "ρ = m / V: ρ<sub>K</sub> = {mK} / {vK} = {dK}, ρ<sub>L</sub> = {mL} / {vL} = {dL}, ρ<sub>M</sub> = {mM} / {vM} = {dM} g/cm³.", "(Neither the final reading nor the mass alone determines the density.)"],
          de: ["Die Kristalle sinken vollständig, also ist jedes Volumen der Anstieg des Spiegels: V<sub>K</sub> = {sK} − {iK} = {vK}, V<sub>L</sub> = {sL} − {iL} = {vL}, V<sub>M</sub> = {sM} − {iM} = {vM} cm³.", "ρ = m / V: ρ<sub>K</sub> = {mK} / {vK} = {dK}, ρ<sub>L</sub> = {mL} / {vL} = {dL}, ρ<sub>M</sub> = {mM} / {vM} = {dM} g/cm³.", "(Weder der Endstand noch die Masse allein bestimmt die Dichte.)"],
        },
      },
      { // 5: dikdörtgen prizmalar — kenar uzunluklarından hacim
        vars: {
          aK: { values: [2, 3, 4, 5] }, bK: { values: [2, 3, 4] }, cK: { values: [2, 3, 5] },
          aL: { values: [2, 3, 4, 5] }, bL: { values: [2, 3, 4] }, cL: { values: [2, 3, 5] },
          aM: { values: [2, 3, 4, 5] }, bM: { values: [2, 3, 4] }, cM: { values: [2, 3, 5] },
          dK: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, dL: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, dM: { values: [2.5, 2.7, 4, 5, 7.5, 8, 9, 11] }, vK: "aK * bK * cK", vL: "aL * bL * cL", vM: "aM * bM * cM", mK: "dK * vK", mL: "dL * vL", mM: "dM * vM",
        },
        where: [isInt("mK * 10"), isInt("mL * 10"), isInt("mM * 10"), "vK != vL", "vL != vM", "vK != vM", differs((x) => `d${x}`, (x) => `m${x}`), differs((x) => `d${x}`, (x) => `v${x}`)],
        items: { K: "dK", L: "dL", M: "dM" },
        lures: [{ K: "mK", L: "mL", M: "mM" }, { K: "vK", L: "vL", M: "vM" }, { K: "mK + vK", L: "mL + vL", M: "mM + vM" }],
        symbol: "d",
        text: T(
          "Bir atölyede düzgün dikdörtgen prizma biçimli K, L ve M metal blokları işleniyor. Blokların kenar uzunlukları ve kütleleri şekilde verilmiştir. Buna göre blokların özkütleleri d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir?",
          "In a workshop, metal blocks K, L and M shaped like rectangular prisms are machined. Their edge lengths and masses are given in the figure. How are the densities d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> of the blocks related?",
          "In einer Werkstatt werden die quaderförmigen Metallblöcke K, L und M gefertigt. Ihre Kantenlängen und Massen stehen in der Abbildung. Wie verhalten sich die Dichten d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub> der Blöcke?",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 150), u = 11;
          ["K", "L", "M"].forEach((n, i) => {
            const a = v["a" + n], b = v["b" + n], c = v["c" + n], x = 14 + i * 112;
            s.add(f.prizma(x, 96, a * u, b * u, { dz: c * u * 0.55, et: n }),
              f.text(x + Math.max((a * u) / 2, 32), 112, f.n(a) + " × " + f.n(b) + " × " + f.n(c) + " cm", { cls: "mut", size: 11 }),
              f.text(x + Math.max((a * u) / 2, 32), 128, "m = " + f.n(v["m" + n]) + " g", { cls: "b" }));
          });
          return s;
        },
        steps: {
          tr: ["Hacimler V = a · b · c: V<sub>K</sub> = {vK}, V<sub>L</sub> = {vL}, V<sub>M</sub> = {vM} cm³.", "d = m / V: d<sub>K</sub> = {mK} / {vK} = {dK}, d<sub>L</sub> = {mL} / {vL} = {dL}, d<sub>M</sub> = {mM} / {vM} = {dM} g/cm³.", "(Büyük blok daha yoğun olmak zorunda değildir.)"],
          en: ["Volumes V = a · b · c: V<sub>K</sub> = {vK}, V<sub>L</sub> = {vL}, V<sub>M</sub> = {vM} cm³.", "ρ = m / V: ρ<sub>K</sub> = {mK} / {vK} = {dK}, ρ<sub>L</sub> = {mL} / {vL} = {dL}, ρ<sub>M</sub> = {mM} / {vM} = {dM} g/cm³.", "(A larger block is not necessarily denser.)"],
          de: ["Volumina V = a · b · c: V<sub>K</sub> = {vK}, V<sub>L</sub> = {vL}, V<sub>M</sub> = {vM} cm³.", "ρ = m / V: ρ<sub>K</sub> = {mK} / {vK} = {dK}, ρ<sub>L</sub> = {mL} / {vL} = {dL}, ρ<sub>M</sub> = {mM} / {vM} = {dM} g/cm³.", "(Ein größerer Block ist nicht zwingend dichter.)"],
        },
      },
    ],
  });

  // ---------- 9) Karışıma sıvı ekleme / karışımdan dökme (artar / azalır / değişmez) ----------
  // c = 1: X ekle, 2: Y ekle, 3: X ve Y birlikte ekle, 4: karışımın bir kısmını dök.
  add({
    id: "fiz9-madde-karisim-ekleme-degisim", level: 2,
    vars: {
      dX: { values: [0.8, 1, 1.2, 1.5] }, dY: { values: [0.8, 1, 1.2, 1.5] },
      VX: { values: [100, 200, 300, 400] }, VY: { values: [100, 200, 300, 400] },
      c: { values: [1, 2, 3, 3, 4] },
      a: { values: [50, 100, 150, 200] },
      aX: { values: [50, 100, 150, 200, 300] }, aY: { values: [50, 100, 150, 200, 300] },
      f0: "a / (VX + VY)",
      VX1: "if(c == 1, VX + a, if(c == 3, VX + aX, if(c == 4, VX * (1 - f0), VX)))",
      VY1: "if(c == 2, VY + a, if(c == 3, VY + aY, if(c == 4, VY * (1 - f0), VY)))",
      M0: "dX * VX + dY * VY", M1: "dX * VX1 + dY * VY1",
    },
    where: ["dX != dY", "c != 4 or a < VX + VY"],
    changes: [
      { label: T("Karışımın kütlesi", "Mass of the mixture", "Masse der Mischung"), before: "M0", after: "M1" },
      { label: T("Karışımın özkütlesi", "Density of the mixture", "Dichte der Mischung"), before: "M0 / (VX + VY)", after: "M1 / (VX1 + VY1)" },
      { label: T("X'in karışımdaki hacim oranı", "Volume fraction of X in the mixture", "Volumenanteil von X in der Mischung"), before: "VX / (VX + VY)", after: "VX1 / (VX1 + VY1)" },
    ],
    text: T(
      "Bir kapta, özkütlesi {dX} g/cm³ olan X sıvısından {VX} cm³ ile özkütlesi {dY} g/cm³ olan Y sıvısından {VY} cm³ karıştırılarak hazırlanmış türdeş bir karışım vardır. {if:c == 1|Kaba {a} cm³ daha X sıvısı ekleniyor.|{if:c == 2|Kaba {a} cm³ Y sıvısı ekleniyor.|{if:c == 3|Kaba {aX} cm³ X sıvısı ile {aY} cm³ Y sıvısı birlikte ekleniyor.|Kaptaki karışımdan {a} cm³ başka bir kaba dökülüyor.}}} Karışım yeniden türdeş hâle geldiğinde kaptaki karışımın kütlesi, özkütlesi ve X'in karışımdaki hacim oranı ilk duruma göre nasıl değişir? (Sıvılar karışınca toplam hacim değişmez.)",
      "A container holds a uniform mixture made from {VX} cm³ of liquid X (density {dX} g/cm³) and {VY} cm³ of liquid Y (density {dY} g/cm³). {if:c == 1|Another {a} cm³ of liquid X is added.|{if:c == 2|{a} cm³ of liquid Y is added.|{if:c == 3|{aX} cm³ of liquid X and {aY} cm³ of liquid Y are added together.|{a} cm³ of the mixture is poured into another container.}}} Once the mixture in the container is uniform again, how have its mass, its density and the volume fraction of X changed compared with the start? (The total volume does not change on mixing.)",
      "Ein Gefäß enthält eine homogene Mischung aus {VX} cm³ der Flüssigkeit X (Dichte {dX} g/cm³) und {VY} cm³ der Flüssigkeit Y (Dichte {dY} g/cm³). {if:c == 1|Es werden weitere {a} cm³ der Flüssigkeit X hinzugefügt.|{if:c == 2|Es werden {a} cm³ der Flüssigkeit Y hinzugefügt.|{if:c == 3|Es werden {aX} cm³ der Flüssigkeit X und {aY} cm³ der Flüssigkeit Y zusammen hinzugefügt.|Von der Mischung werden {a} cm³ in ein anderes Gefäß gegossen.}}} Wie haben sich Masse, Dichte und Volumenanteil von X der Mischung im Gefäß gegenüber dem Anfang geändert, sobald sie wieder homogen ist? (Beim Mischen ändert sich das Gesamtvolumen nicht.)",
    ),
    scenarios: [
      {},
      { // 2: tuzlu su buharlaşır
        vars: { mT: { values: [50, 100, 150, 200] }, Vs: { values: [400, 500, 600, 800] }, ev: { values: [100, 150, 200, 250] }, M0: "mT + Vs", V1: "Vs - ev", M1: "mT + V1" },
        where: ["ev <= Vs - 200"],
        changes: [
          { label: T("Tuzun kütlesi", "Mass of the salt", "Masse des Salzes"), before: "mT", after: "mT" },
          { label: T("Tuzlu suyun özkütlesi", "Density of the salt water", "Dichte des Salzwassers"), before: "M0 / Vs", after: "M1 / V1" },
          { label: T("Tuzun kütlece oranı", "Mass fraction of the salt", "Massenanteil des Salzes"), before: "mT / M0", after: "mT / M1" },
        ],
        text: T(
          "Bir tuzlada, {mT} g tuzun {Vs} cm³ suda çözünmesiyle oluşan tuzlu su ({Vs} cm³ kabul edilir) güneşte bekletiliyor ve {ev} cm³ su buharlaşıyor (tuz buharlaşmıyor, d<sub>su</sub> = 1 g/cm³). Buna göre başlangıca göre tuzun kütlesi, tuzlu suyun özkütlesi ve tuzun kütlece oranı nasıl değişir?",
          "In a saltern, salt water formed by dissolving {mT} g of salt in {Vs} cm³ of water (taken as {Vs} cm³) is left in the sun and {ev} cm³ of water evaporates (the salt does not evaporate, ρ<sub>water</sub> = 1 g/cm³). How do the mass of the salt, the density of the salt water and the mass fraction of the salt change compared with the start?",
          "In einer Saline wird Salzwasser, das durch Lösen von {mT} g Salz in {Vs} cm³ Wasser entstand (als {Vs} cm³ angenommen), in der Sonne gelassen und {ev} cm³ Wasser verdunsten (das Salz verdunstet nicht, ρ<sub>Wasser</sub> = 1 g/cm³). Wie ändern sich Salzmasse, Dichte des Salzwassers und Massenanteil des Salzes gegenüber dem Anfang?",
        ),
        steps: {
          tr: ["Tuz buharlaşmaz: kütlesi {mT} g kalır (değişmez).", "Kütle {M0} g → {M1} g, hacim {Vs} → {V1} cm³; özkütle {=M0/Vs:3} → {=M1/V1:3} g/cm³ (artar).", "Tuzun kütlece oranı {=mT/M0:3} → {=mT/M1:3} (artar)."],
          en: ["Salt does not evaporate: its mass stays {mT} g (unchanged).", "Mass {M0} g → {M1} g, volume {Vs} → {V1} cm³; density {=M0/Vs:3} → {=M1/V1:3} g/cm³ (increases).", "Mass fraction of salt {=mT/M0:3} → {=mT/M1:3} (increases)."],
          de: ["Salz verdunstet nicht: seine Masse bleibt {mT} g (unverändert).", "Masse {M0} g → {M1} g, Volumen {Vs} → {V1} cm³; Dichte {=M0/Vs:3} → {=M1/V1:3} g/cm³ (nimmt zu).", "Massenanteil des Salzes {=mT/M0:3} → {=mT/M1:3} (nimmt zu)."],
        },
      },
      { // 3: alaşıma bileşen eklenir / parça kesilir
        vars: {
          p: { values: [1, 2, 3] }, dA: "pick(p, 8.9, 8.9, 11.3)", dB: "pick(p, 7.1, 7.3, 7.3)",
          c: { values: [1, 2, 3] }, VA: { values: [20, 30, 40, 50] }, VB: { values: [20, 30, 40, 50] }, a: { values: [10, 20, 30] },
          VA1: "if(c == 1, VA + a, if(c == 3, VA * (1 - a / (VA + VB)), VA))", VB1: "if(c == 2, VB + a, if(c == 3, VB * (1 - a / (VA + VB)), VB))",
          M0: "dA * VA + dB * VB", M1: "dA * VA1 + dB * VB1",
        },
        where: ["a < VA + VB"],
        changes: [
          { label: T("Alaşımın kütlesi", "Mass of the alloy", "Masse der Legierung"), before: "M0", after: "M1" },
          { label: T("Alaşımın özkütlesi", "Density of the alloy", "Dichte der Legierung"), before: "M0 / (VA + VB)", after: "M1 / (VA1 + VB1)" },
          { label: T("Yoğun metalin hacim oranı", "Volume fraction of the denser metal", "Volumenanteil des dichteren Metalls"), before: "VA / (VA + VB)", after: "VA1 / (VA1 + VB1)" },
        ],
        text: T(
          "Bir dökümhanede {VA} cm³ {if:p == 3|kurşun (d = 11,3 g/cm³)|bakır (d = 8,9 g/cm³)} ile {VB} cm³ {if:p == 1|çinko (d = 7,1 g/cm³)|kalay (d = 7,3 g/cm³)} eritilerek alaşım hazırlanmıştır (toplam hacim değişmez). {if:c == 1|Eriyiğe {a} cm³ daha yoğun metal ekleniyor.|{if:c == 2|Eriyiğe {a} cm³ daha az yoğun metal ekleniyor.|Eriyikten {a} cm³ alaşım kalıba dökülüp ayrılıyor.}} Buna göre alaşımın kütlesi, özkütlesi ve yoğun metalin hacim oranı başlangıca göre nasıl değişir?",
          "In a foundry an alloy is made by melting {VA} cm³ of {if:p == 3|lead (ρ = 11.3 g/cm³)|copper (ρ = 8.9 g/cm³)} with {VB} cm³ of {if:p == 1|zinc (ρ = 7.1 g/cm³)|tin (ρ = 7.3 g/cm³)} (the total volume does not change). {if:c == 1|Another {a} cm³ of the denser metal is added to the melt.|{if:c == 2|Another {a} cm³ of the less dense metal is added to the melt.|{a} cm³ of the alloy is poured into a mould and set aside.}} How do the mass of the alloy, its density and the volume fraction of the denser metal change compared with the start?",
          "In einer Gießerei wird eine Legierung aus {VA} cm³ {if:p == 3|Blei (ρ = 11,3 g/cm³)|Kupfer (ρ = 8,9 g/cm³)} und {VB} cm³ {if:p == 1|Zink (ρ = 7,1 g/cm³)|Zinn (ρ = 7,3 g/cm³)} erschmolzen (das Gesamtvolumen ändert sich nicht). {if:c == 1|Der Schmelze werden weitere {a} cm³ des dichteren Metalls zugegeben.|{if:c == 2|Der Schmelze werden weitere {a} cm³ des weniger dichten Metalls zugegeben.|{a} cm³ der Legierung werden in eine Form gegossen und entnommen.}} Wie ändern sich Masse, Dichte und Volumenanteil des dichteren Metalls gegenüber dem Anfang?",
        ),
        steps: {
          tr: ["Başta: kütle {=dA*VA:1} + {=dB*VB:1} = {M0:1} g, hacim {=VA+VB} cm³, özkütle {=M0/(VA+VB):3} g/cm³.", "Sonra: yoğun metal {VA1:1} cm³, diğeri {VB1:1} cm³ → kütle {M1:1} g, özkütle {=M1/(VA1+VB1):3} g/cm³.", "Yoğun metalin hacim oranı {=VA/(VA+VB):3} → {=VA1/(VA1+VB1):3}. {if:c == 3|Ayrılan parça aynı bileşimdedir: kütle azalır, özkütle ve oran değişmez.|Özkütle, yoğun metalin oranıyla birlikte değişir.}"],
          en: ["At the start: mass {=dA*VA:1} + {=dB*VB:1} = {M0:1} g, volume {=VA+VB} cm³, density {=M0/(VA+VB):3} g/cm³.", "Afterwards: denser metal {VA1:1} cm³, the other {VB1:1} cm³ → mass {M1:1} g, density {=M1/(VA1+VB1):3} g/cm³.", "Volume fraction of the denser metal {=VA/(VA+VB):3} → {=VA1/(VA1+VB1):3}. {if:c == 3|The part taken away has the same composition: the mass decreases, density and fraction do not change.|The density changes together with the fraction of the denser metal.}"],
          de: ["Am Anfang: Masse {=dA*VA:1} + {=dB*VB:1} = {M0:1} g, Volumen {=VA+VB} cm³, Dichte {=M0/(VA+VB):3} g/cm³.", "Danach: dichteres Metall {VA1:1} cm³, das andere {VB1:1} cm³ → Masse {M1:1} g, Dichte {=M1/(VA1+VB1):3} g/cm³.", "Volumenanteil des dichteren Metalls {=VA/(VA+VB):3} → {=VA1/(VA1+VB1):3}. {if:c == 3|Das entnommene Stück hat dieselbe Zusammensetzung: die Masse nimmt ab, Dichte und Anteil bleiben gleich.|Die Dichte ändert sich mit dem Anteil des dichteren Metalls.}"],
        },
      },
      { // 4: şerbet — şeker ya da su eklenir
        vars: { Vw: { values: [200, 300, 400, 500] }, ms: { values: [100, 150, 200, 250] }, a: { values: [50, 100, 150] }, c: { values: [1, 2] },
          ms1: "if(c == 1, ms + a, ms)", Vw1: "if(c == 2, Vw + a, Vw)", M0: "ms + Vw", M1: "ms1 + Vw1" },
        where: [],
        changes: [
          { label: T("Şerbetin kütlesi", "Mass of the syrup", "Masse des Sirups"), before: "M0", after: "M1" },
          { label: T("Şerbetin özkütlesi", "Density of the syrup", "Dichte des Sirups"), before: "M0 / Vw", after: "M1 / Vw1" },
          { label: T("Suyun kütlece oranı", "Mass fraction of water", "Massenanteil des Wassers"), before: "Vw / M0", after: "Vw1 / M1" },
        ],
        text: T(
          "Bir pastanede {Vw} cm³ suya {ms} g şeker katılarak şerbet hazırlanıyor (şeker tamamen çözünür ve hacim su hacmine eşit kabul edilir; d<sub>su</sub> = 1 g/cm³). {if:c == 1|Şerbete {a} g daha şeker ekleniyor ve karıştırılıyor.|Şerbete {a} cm³ su ekleniyor ve karıştırılıyor.} Buna göre şerbetin kütlesi, özkütlesi ve suyun kütlece oranı başlangıca göre nasıl değişir?",
          "In a pastry shop a syrup is made by adding {ms} g of sugar to {Vw} cm³ of water (the sugar dissolves completely and the volume is taken as the volume of the water; ρ<sub>water</sub> = 1 g/cm³). {if:c == 1|Another {a} g of sugar is added and stirred in.|Another {a} cm³ of water is added and stirred in.} How do the mass of the syrup, its density and the mass fraction of water change compared with the start?",
          "In einer Konditorei wird ein Sirup hergestellt, indem {ms} g Zucker zu {Vw} cm³ Wasser gegeben werden (der Zucker löst sich vollständig, das Volumen wird gleich dem Wasservolumen gesetzt; ρ<sub>Wasser</sub> = 1 g/cm³). {if:c == 1|Weitere {a} g Zucker werden zugegeben und eingerührt.|Weitere {a} cm³ Wasser werden zugegeben und eingerührt.} Wie ändern sich Masse, Dichte und Massenanteil des Wassers des Sirups gegenüber dem Anfang?",
        ),
        steps: {
          tr: ["Başta: kütle {ms} + {Vw} = {M0} g, hacim {Vw} cm³, özkütle {=M0/Vw:3} g/cm³.", "Sonra: kütle {M1} g, hacim {Vw1} cm³, özkütle {=M1/Vw1:3} g/cm³.", "Suyun kütlece oranı {=Vw/M0:3} → {=Vw1/M1:3}. {if:c == 1|Şeker eklenince kütle ve özkütle artar, suyun oranı azalır.|Su eklenince kütle artar, özkütle ve şekerin oranı azalır; suyun oranı artar.}"],
          en: ["At the start: mass {ms} + {Vw} = {M0} g, volume {Vw} cm³, density {=M0/Vw:3} g/cm³.", "Afterwards: mass {M1} g, volume {Vw1} cm³, density {=M1/Vw1:3} g/cm³.", "Mass fraction of water {=Vw/M0:3} → {=Vw1/M1:3}. {if:c == 1|Adding sugar increases the mass and the density and decreases the fraction of water.|Adding water increases the mass, lowers the density and raises the fraction of water.}"],
          de: ["Am Anfang: Masse {ms} + {Vw} = {M0} g, Volumen {Vw} cm³, Dichte {=M0/Vw:3} g/cm³.", "Danach: Masse {M1} g, Volumen {Vw1} cm³, Dichte {=M1/Vw1:3} g/cm³.", "Massenanteil des Wassers {=Vw/M0:3} → {=Vw1/M1:3}. {if:c == 1|Zucker erhöht Masse und Dichte und senkt den Wasseranteil.|Wasser erhöht die Masse, senkt die Dichte und erhöht den Wasseranteil.}"],
        },
      },
      { // 5: karışım ısıtılır — hacim genleşir, kütle sabit
        vars: { dX: { values: [0.8, 1, 1.2, 1.5] }, dY: { values: [0.8, 1, 1.2, 1.5] }, VX: { values: [100, 200, 300] }, VY: { values: [100, 200, 300] }, e: { values: [1, 2, 3] },
          M0: "dX * VX + dY * VY", V0: "VX + VY", V1: "V0 * (1 + e / 100)" },
        where: ["dX != dY"],
        changes: [
          { label: T("Karışımın kütlesi", "Mass of the mixture", "Masse der Mischung"), before: "M0", after: "M0" },
          { label: T("Karışımın özkütlesi", "Density of the mixture", "Dichte der Mischung"), before: "M0 / V0", after: "M0 / V1" },
          { label: T("X'in kütlece oranı", "Mass fraction of X", "Massenanteil von X"), before: "dX * VX / M0", after: "dX * VX / M0" },
        ],
        text: T(
          "Bir laboratuvarda özkütlesi {dX} g/cm³ olan X sıvısından {VX} cm³ ile özkütlesi {dY} g/cm³ olan Y sıvısından {VY} cm³ karıştırılarak türdeş bir karışım hazırlanıyor ve sıcaklığı yükseltilince karışımın hacmi %{e} artıyor (sıvı buharlaşmıyor ve kaptan taşmıyor). Buna göre karışımın kütlesi, özkütlesi ve X'in kütlece oranı başlangıca göre nasıl değişir?",
          "In a laboratory a uniform mixture is made from {VX} cm³ of liquid X (density {dX} g/cm³) and {VY} cm³ of liquid Y (density {dY} g/cm³); when its temperature is raised, the volume of the mixture grows by {e}% (nothing evaporates or overflows). How do the mass of the mixture, its density and the mass fraction of X change compared with the start?",
          "In einem Labor wird aus {VX} cm³ der Flüssigkeit X (Dichte {dX} g/cm³) und {VY} cm³ der Flüssigkeit Y (Dichte {dY} g/cm³) eine homogene Mischung hergestellt; beim Erwärmen nimmt ihr Volumen um {e} % zu (nichts verdampft oder läuft über). Wie ändern sich Masse, Dichte und Massenanteil von X der Mischung gegenüber dem Anfang?",
        ),
        steps: {
          tr: ["Kütle korunur: {M0:1} g (değişmez).", "Hacim {V0} → {V1:2} cm³ arttığı için özkütle {=M0/V0:3} → {=M0/V1:3} g/cm³ (azalır).", "X'in kütlesi de toplam kütle de değişmediğinden X'in kütlece oranı {=dX*VX/M0:3} olarak kalır (değişmez)."],
          en: ["Mass is conserved: {M0:1} g (unchanged).", "The volume rises {V0} → {V1:2} cm³, so the density falls {=M0/V0:3} → {=M0/V1:3} g/cm³ (decreases).", "Neither the mass of X nor the total mass changes, so the mass fraction of X stays {=dX*VX/M0:3} (unchanged)."],
          de: ["Die Masse bleibt erhalten: {M0:1} g (unverändert).", "Das Volumen steigt {V0} → {V1:2} cm³, die Dichte sinkt {=M0/V0:3} → {=M0/V1:3} g/cm³ (nimmt ab).", "Weder die Masse von X noch die Gesamtmasse ändert sich, der Massenanteil von X bleibt {=dX*VX/M0:3} (unverändert)."],
        },
      },
    ],
  });

  // ---------- 10) Yazılı: beton küp numunelerde özkütle, kütle ve dayanıklılık (kısmi puanlı) ----------
  // Dayanıklılık ∝ kesit alanı / hacim = a² / a³ = 1 / a
  QB.add({
    id: "yazili-madde-beton-kup-dayaniklilik",
    subject: "fizik", topic: "madde", grade: 9, level: 3,
    skills: ["hesap", "gerekce"],
    vars: {
      a: { values: [3, 4, 5, 6, 7, 8, 10, 12, 15] },
      k: { values: [1.5, 2, 2.5, 3, 4] },
      d: { values: [2.2, 2.25, 2.3, 2.35, 2.4, 2.45, 2.5] },
      mK: "d * a^3", b: "k * a", mL: "d * b^3",
      q: { min: 1, max: 3 },
    },
    where: [isInt("b"), isInt("mK"), isInt("mL"), "b <= 30"],
    text: T(
      "Bir inşaat mühendisliği öğrencisi aynı beton karışımından küp biçimli iki numune döküyor. K küpünün kenar uzunluğu {a} cm, L küpünün kenar uzunluğu {b} cm'dir. Kuruduktan sonra K küpünün kütlesi {mK} g ölçülüyor. Numunelerin türdeş olduğunu ve dayanıklılığın, cismin kesit alanının hacmine oranıyla orantılı olduğunu kabul ederek aşağıdaki soruları cevaplayınız.",
      "A civil-engineering student casts two cube-shaped samples from the same concrete mix. Cube K has an edge length of {a} cm and cube L an edge length of {b} cm. After drying, the mass of cube K is measured as {mK} g. Assume the samples are uniform and that strength (durability) is proportional to the ratio of the cross-sectional area of an object to its volume, and answer the following questions.",
      "Ein Bauingenieurstudent gießt aus derselben Betonmischung zwei würfelförmige Proben. Würfel K hat die Kantenlänge {a} cm, Würfel L die Kantenlänge {b} cm. Nach dem Trocknen wird die Masse von Würfel K zu {mK} g bestimmt. Nimm an, dass die Proben homogen sind und die Belastbarkeit proportional zum Verhältnis von Querschnittsfläche zu Volumen ist, und beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "g/cm³", answer: "d", decimals: 1,
        text: T("Betonun özkütlesi kaç g/cm³'tür?", "What is the density of the concrete in g/cm³?", "Wie groß ist die Dichte des Betons in g/cm³?"),
        partial: [{ points: 1, text: T("K küpünün hacmini kenarın küpü olarak doğru hesaplar.",
          "Correctly calculates the volume of cube K as the cube of its edge.",
          "Berechnet das Volumen von Würfel K richtig als dritte Potenz der Kante.") }],
        solution: T("V<sub>K</sub> = {a}³ = {=a^3} cm³. d = m / V = {mK} / {=a^3} = {d:1} g/cm³.",
          "V<sub>K</sub> = {a}³ = {=a^3} cm³. ρ = m / V = {mK} / {=a^3} = {d:1} g/cm³.",
          "V<sub>K</sub> = {a}³ = {=a^3} cm³. ρ = m / V = {mK} / {=a^3} = {d:1} g/cm³."),
      },
      {
        kind: "number", points: 2, unit: "g", answer: "mL", decimals: 0,
        text: T("L küpünün kütlesi kaç g'dır?", "What is the mass of cube L in g?", "Wie groß ist die Masse von Würfel L in g?"),
        partial: [{ points: 1, text: T("Aynı betondan yapıldığı için özkütlenin aynı olduğunu kullanır.",
          "Uses the fact that the density is the same because both are made of the same concrete.",
          "Nutzt, dass die Dichte gleich ist, weil beide aus demselben Beton bestehen.") }],
        solution: T("Kenar {k} katı olduğundan hacim {k}³ = {=k^3} katıdır: V<sub>L</sub> = {b}³ = {=b^3} cm³. m<sub>L</sub> = d · V<sub>L</sub> = {d:1} · {=b^3} = {mL} g.",
          "The edge is {k} times as long, so the volume is {k}³ = {=k^3} times as large: V<sub>L</sub> = {b}³ = {=b^3} cm³. m<sub>L</sub> = ρ · V<sub>L</sub> = {d:1} · {=b^3} = {mL} g.",
          "Die Kante ist {k}-mal so lang, also ist das Volumen {k}³ = {=k^3}-mal so groß: V<sub>L</sub> = {b}³ = {=b^3} cm³. m<sub>L</sub> = ρ · V<sub>L</sub> = {d:1} · {=b^3} = {mL} g."),
      },
      {
        kind: "number", points: 2, answer: "k", decimals: 1,
        text: T("K küpünün dayanıklılığı L küpünün dayanıklılığının kaç katıdır?", "How many times the strength of cube L is the strength of cube K?", "Wie viele Male so groß wie die Belastbarkeit von Würfel L ist die Belastbarkeit von Würfel K?"),
        partial: [{ points: 1, text: T("Küp için dayanıklılığı a² / a³ = 1 / a biçiminde yazar.",
          "Writes the strength of a cube as a² / a³ = 1 / a.",
          "Schreibt die Belastbarkeit eines Würfels als a² / a³ = 1 / a.") }],
        solution: T("Dayanıklılık ∝ kesit alanı / hacim = a² / a³ = 1 / a. D<sub>K</sub> / D<sub>L</sub> = (1/{a}) / (1/{b}) = {b} / {a} = {k}.",
          "Strength ∝ cross-sectional area / volume = a² / a³ = 1 / a. S<sub>K</sub> / S<sub>L</sub> = (1/{a}) / (1/{b}) = {b} / {a} = {k}.",
          "Belastbarkeit ∝ Querschnitt / Volumen = a² / a³ = 1 / a. B<sub>K</sub> / B<sub>L</sub> = (1/{a}) / (1/{b}) = {b} / {a} = {k}."),
      },
      {
        kind: "select", points: 2,
        text: T("L küpünün {if:q == 1|kendi ağırlığından dolayı zemine uyguladığı basınç|{if:q == 2|özkütlesi|dayanıklılığı}}, K küpününkine göre nasıldır?",
          "Compared with cube K, how is {if:q == 1|the pressure cube L exerts on the ground due to its own weight|{if:q == 2|the density of cube L|the strength of cube L}}?",
          "Wie ist {if:q == 1|der Druck, den Würfel L durch sein eigenes Gewicht auf den Boden ausübt|{if:q == 2|die Dichte von Würfel L|die Belastbarkeit von Würfel L}}, verglichen mit Würfel K?"),
        change: { before: "if(q == 1, d * a, if(q == 2, d, 1 / a))", after: "if(q == 1, d * b, if(q == 2, d, 1 / b))" },
        solution: T("{if:q == 1|P = G / A = d · a³ · g / a² = d · g · a; kenar {k} katına çıktığı için basınç {k} katına çıkar: artar.|{if:q == 2|Özkütle maddeye özgüdür; ikisi de aynı betondan yapıldığı için değişmez.|Dayanıklılık 1 / a ile orantılıdır; kenar büyüdüğü için azalır (1/{k} katına iner).}}",
          "{if:q == 1|P = W / A = ρ · a³ · g / a² = ρ · g · a; the edge is {k} times as long, so the pressure is {k} times as large: it increases.|{if:q == 2|Density is characteristic of the material; both are made of the same concrete, so it does not change.|Strength is proportional to 1 / a; the edge is larger, so the strength decreases (to 1/{k}).}}",
          "{if:q == 1|p = G / A = ρ · a³ · g / a² = ρ · g · a; die Kante ist {k}-mal so lang, also ist der Druck {k}-mal so groß: er nimmt zu.|{if:q == 2|Die Dichte ist eine Stoffeigenschaft; beide bestehen aus demselben Beton, sie ändert sich nicht.|Die Belastbarkeit ist proportional zu 1 / a; die Kante ist größer, also nimmt sie ab (auf 1/{k}).}}"),
      },
      {
        kind: "text", points: 3,
        text: T("Bir karınca kendi ağırlığının katlarca fazlasını taşıyabilirken bir filin bacaklarının vücuduna göre çok kalın olmasını dayanıklılık kavramıyla açıklayınız.",
          "Using the idea of strength (durability), explain why an ant can carry many times its own weight while an elephant has legs that are very thick compared with its body.",
          "Erkläre mit dem Begriff der Belastbarkeit, warum eine Ameise ein Vielfaches ihres Gewichts tragen kann, während ein Elefant im Verhältnis zum Körper sehr dicke Beine hat."),
        model: T("Bir cismin boyutları büyüdükçe ağırlığı hacimle (kenarın küpüyle), taşıyıcı kesit alanı ise kenarın karesiyle artar; dayanıklılık (kesit alanı / hacim) bu yüzden boyutla ters orantılı azalır. Bu soruda L küpünün kenarı {k} katı olduğundan ağırlığı {=k^3} katına, kesit alanı {=k^2} katına çıkar ve dayanıklılığı 1/{k} katına iner. Karınca çok küçük olduğu için kesit alanının hacmine oranı büyüktür; kaslarının ve iskeletinin taşıyabileceği yük kendi ağırlığına göre çok fazladır. Fil çok büyük olduğundan bu oran küçüktür; ağırlığını taşıyabilmek için bacaklarının kesit alanı orantısız biçimde büyük, yani bacakları kalın olmalıdır.",
          "As an object gets larger, its weight grows with its volume (the cube of its size) while the supporting cross-section grows only with the square; strength (area / volume) therefore decreases in inverse proportion to size. Here the edge of cube L is {k} times as long, so its weight is {=k^3} times, its cross-section {=k^2} times as large, and its strength drops to 1/{k}. An ant is tiny, so its area-to-volume ratio is large and the load its muscles and skeleton can carry is large compared with its own weight. An elephant is huge, so the ratio is small; to carry its weight, its legs need a disproportionately large cross-section — they must be thick.",
          "Wird ein Körper größer, wächst sein Gewicht mit dem Volumen (dritte Potenz der Größe), der tragende Querschnitt nur mit dem Quadrat; die Belastbarkeit (Querschnitt / Volumen) sinkt daher umgekehrt proportional zur Größe. Hier ist die Kante von Würfel L {k}-mal so lang: das Gewicht wird {=k^3}-mal, der Querschnitt {=k^2}-mal so groß, die Belastbarkeit sinkt auf 1/{k}. Eine Ameise ist winzig, ihr Verhältnis Fläche / Volumen ist groß; Muskeln und Skelett tragen im Verhältnis zum Eigengewicht sehr viel. Ein Elefant ist riesig, das Verhältnis klein; um sein Gewicht zu tragen, brauchen seine Beine einen unverhältnismäßig großen Querschnitt — sie müssen dick sein."),
        rubric: [
          { points: 1, text: T("Ağırlığın hacimle (boyutun küpüyle), kesit alanının boyutun karesiyle arttığını belirtir.",
            "States that weight grows with volume (cube of size) and cross-section with the square of size.",
            "Gibt an, dass das Gewicht mit dem Volumen (dritte Potenz) und der Querschnitt mit dem Quadrat der Größe wächst.") },
          { points: 1, text: T("Küçük canlının (karınca) dayanıklılığının büyük olduğunu gerekçelendirir.",
            "Justifies why the small animal (ant) has a large strength.",
            "Begründet, warum das kleine Tier (Ameise) eine große Belastbarkeit hat.") },
          { points: 1, text: T("Büyük canlının (fil) ağırlığını taşımak için kalın bacaklara (büyük kesit alanına) ihtiyaç duyduğunu açıklar.",
            "Explains that the large animal (elephant) needs thick legs (a large cross-section) to carry its weight.",
            "Erklärt, dass das große Tier (Elefant) dicke Beine (großen Querschnitt) braucht, um sein Gewicht zu tragen.") },
        ],
      },
    ],
    scenarios: [
      {},
      { // 2: kare kesitli beton kolonlar — boy farklı, kesit aynı
        vars: {
          a: { values: [20, 25, 30, 40] }, h: { values: [100, 150, 200] }, k: { values: [1.5, 2, 2.5, 3] }, d: { values: [2.3, 2.4, 2.5] },
          hL: "k * h", mK: "d * a * a * h / 1000", mL: "d * a * a * hL / 1000", q: { min: 1, max: 3 },
        },
        where: [isInt("hL"), isInt("mK * 10"), isInt("mL * 10")],
        text: T(
          "Bir şantiyede aynı betondan, kare kesitli (kenarı {a} cm) iki kolon dökülüyor. K kolonunun boyu {h} cm, L kolonunun boyu {hL} cm'dir. Kuruduktan sonra K kolonunun kütlesi {mK:1} kg ölçülüyor. Dayanıklılığın, cismin kesit alanının hacmine oranıyla orantılı olduğunu kabul ederek aşağıdaki soruları cevaplayınız.",
          "On a building site two columns with a square cross-section (side {a} cm) are cast from the same concrete. Column K is {h} cm long and column L {hL} cm. After drying, the mass of column K is measured as {mK:1} kg. Assuming that strength (durability) is proportional to the ratio of the cross-sectional area to the volume, answer the following questions.",
          "Auf einer Baustelle werden aus demselben Beton zwei Stützen mit quadratischem Querschnitt (Seite {a} cm) gegossen. Stütze K ist {h} cm lang, Stütze L {hL} cm. Nach dem Trocknen beträgt die Masse von Stütze K {mK:1} kg. Nimm an, dass die Belastbarkeit proportional zum Verhältnis von Querschnittsfläche zu Volumen ist, und beantworte die folgenden Fragen.",
        ),
        parts: [
          { kind: "number", points: 3, unit: "g/cm³", answer: "d", decimals: 1,
            text: T("Betonun özkütlesi kaç g/cm³'tür?", "What is the density of the concrete in g/cm³?", "Wie groß ist die Dichte des Betons in g/cm³?"),
            solution: T("V<sub>K</sub> = {a} · {a} · {h} = {=a*a*h} cm³; m = {=mK*1000:0} g. d = m / V = {=mK*1000:0} / {=a*a*h} = {d:1} g/cm³.", "V<sub>K</sub> = {a} · {a} · {h} = {=a*a*h} cm³; m = {=mK*1000:0} g. ρ = m / V = {=mK*1000:0} / {=a*a*h} = {d:1} g/cm³.", "V<sub>K</sub> = {a} · {a} · {h} = {=a*a*h} cm³; m = {=mK*1000:0} g. ρ = m / V = {=mK*1000:0} / {=a*a*h} = {d:1} g/cm³.") },
          { kind: "number", points: 2, unit: "kg", answer: "mL", decimals: 1,
            text: T("L kolonunun kütlesi kaç kg'dır?", "What is the mass of column L in kg?", "Wie groß ist die Masse von Stütze L in kg?"),
            solution: T("Kesit aynı, boy {k} katı olduğundan hacim ve kütle {k} katıdır: m<sub>L</sub> = {k} · {mK:1} = {mL:1} kg.", "The cross-section is the same and the length {k} times as large, so volume and mass are {k} times as large: m<sub>L</sub> = {k} · {mK:1} = {mL:1} kg.", "Der Querschnitt ist gleich und die Länge {k}-mal so groß, also sind Volumen und Masse {k}-mal so groß: m<sub>L</sub> = {k} · {mK:1} = {mL:1} kg.") },
          { kind: "number", points: 2, answer: "k", decimals: 1,
            text: T("K kolonunun dayanıklılığı L kolonunun dayanıklılığının kaç katıdır?", "How many times the strength of column L is the strength of column K?", "Wie viele Male so groß wie die Belastbarkeit von Stütze L ist die von Stütze K?"),
            solution: T("Dayanıklılık ∝ A / V = A / (A · boy) = 1 / boy. D<sub>K</sub> / D<sub>L</sub> = (1/{h}) / (1/{hL}) = {hL} / {h} = {k}.", "Strength ∝ A / V = A / (A · length) = 1 / length. S<sub>K</sub> / S<sub>L</sub> = (1/{h}) / (1/{hL}) = {hL} / {h} = {k}.", "Belastbarkeit ∝ A / V = A / (A · Länge) = 1 / Länge. B<sub>K</sub> / B<sub>L</sub> = (1/{h}) / (1/{hL}) = {hL} / {h} = {k}.") },
          { kind: "select", points: 2,
            text: T("L kolonunun {if:q == 1|kendi ağırlığından dolayı zemine yaptığı basınç|{if:q == 2|özkütlesi|dayanıklılığı}}, K kolonununkine göre nasıldır?", "Compared with column K, how is {if:q == 1|the pressure column L exerts on the ground due to its own weight|{if:q == 2|the density of column L|the strength of column L}}?", "Wie ist {if:q == 1|der Druck, den Stütze L durch ihr Gewicht auf den Boden ausübt|{if:q == 2|die Dichte von Stütze L|die Belastbarkeit von Stütze L}}, verglichen mit Stütze K?"),
            change: { before: "if(q == 1, d * h, if(q == 2, d, 1 / h))", after: "if(q == 1, d * hL, if(q == 2, d, 1 / hL))" },
            solution: T("{if:q == 1|P = G / A = d · A · boy · g / A = d · g · boy; boy {k} katına çıktığı için basınç artar.|{if:q == 2|Özkütle maddeye özgüdür; aynı beton, değişmez.|Dayanıklılık 1 / boy ile orantılıdır; boy arttığı için azalır.}}", "{if:q == 1|P = W / A = ρ · A · length · g / A = ρ · g · length; the length is {k} times as large, so the pressure increases.|{if:q == 2|Density is a property of the material; same concrete, no change.|Strength is proportional to 1 / length; the column is longer, so it decreases.}}", "{if:q == 1|p = G / A = ρ · A · Länge · g / A = ρ · g · Länge; die Länge ist {k}-mal so groß, der Druck nimmt zu.|{if:q == 2|Die Dichte ist eine Stoffeigenschaft; gleicher Beton, keine Änderung.|Die Belastbarkeit ist proportional zu 1 / Länge; die Stütze ist länger, sie nimmt ab.}}") },
          { kind: "text", points: 3,
            text: T("Çok katlı yapılarda alt katlardaki kolonların neden üst katlardakinden daha kalın yapıldığını dayanıklılık ve basınç kavramlarıyla açıklayınız.", "Using the ideas of strength and pressure, explain why the columns on the lower floors of tall buildings are made thicker than those on the upper floors.", "Erkläre mit den Begriffen Belastbarkeit und Druck, warum die Stützen in den unteren Geschossen hoher Gebäude dicker gebaut werden als in den oberen."),
            model: T("Alt kolonlar üstteki tüm katların ağırlığını taşır; ağırlık arttıkça kesit alanı aynı kalırsa basınç (G / A) artar ve malzeme ezilebilir. Basıncı sınır değerin altında tutmak için kesit alanı büyütülür. Ayrıca boy arttıkça kesit alanının hacme oranı (dayanıklılık) azaldığından uzun kolonlar daha kalın yapılır. Bu soruda L kolonunun boyu {k} katı olduğundan dayanıklılığı 1/{k} katına iner.", "The lower columns carry the weight of all the floors above; if the cross-section stays the same, the pressure (G / A) rises and the material can be crushed. To keep the pressure below the limit, the cross-section is enlarged. Also, as the length grows the ratio of cross-section to volume (strength) falls, so long columns are made thicker. Here column L is {k} times as long, so its strength drops to 1/{k}.", "Die unteren Stützen tragen das Gewicht aller darüberliegenden Geschosse; bleibt der Querschnitt gleich, steigt der Druck (G / A) und das Material kann zerdrückt werden. Um den Druck unter dem Grenzwert zu halten, wird der Querschnitt vergrößert. Außerdem sinkt mit der Länge das Verhältnis Querschnitt zu Volumen (Belastbarkeit), daher werden lange Stützen dicker gebaut. Hier ist Stütze L {k}-mal so lang, ihre Belastbarkeit sinkt auf 1/{k}."),
            rubric: [{ points: 1, text: T("Alt kolonun üstteki katların ağırlığını taşıdığını belirtir.", "States that the lower column carries the weight of the floors above.", "Gibt an, dass die untere Stütze das Gewicht der oberen Geschosse trägt.") }, { points: 1, text: T("Basıncın G / A olduğunu, kesit alanı büyüdükçe basıncın azaldığını söyler.", "Says that pressure is G / A and decreases as the cross-section grows.", "Nennt Druck als G / A, der mit größerem Querschnitt sinkt.") }, { points: 1, text: T("Boy arttıkça dayanıklılığın (A / V) azaldığını ekler.", "Adds that strength (A / V) decreases as the length grows.", "Ergänzt, dass die Belastbarkeit (A / V) mit der Länge abnimmt.") }] },
        ],
      },
      { // 3: ters — dayanıklılık oranı verilmiş; L küpünün kenarı ve kütlesi
        vars: {
          a: { values: [2, 3, 4, 5, 6] }, k: { values: [2, 3, 4] }, d: { values: [0.6, 0.7, 0.8, 2.4, 2.5, 7.8] },
          b: "k * a", mK: "d * a^3", mL: "d * b^3",
        },
        where: [isInt("mK * 10"), isInt("mL * 10"), "mL <= 60000"],
        text: T(
          "Aynı maddeden yapılmış K ve L küplerinden K'nin kenarı {a} cm ve kütlesi {mK:1} g'dır. Küplerin dayanıklılıkları oranı D<sub>K</sub> / D<sub>L</sub> = {k} olarak belirleniyor. Dayanıklılığın, cismin kesit alanının hacmine oranıyla orantılı olduğunu kabul ederek aşağıdaki soruları cevaplayınız.",
          "Of two cubes K and L made of the same material, K has an edge of {a} cm and a mass of {mK:1} g. The ratio of their strengths is found to be S<sub>K</sub> / S<sub>L</sub> = {k}. Assuming that strength (durability) is proportional to the ratio of cross-sectional area to volume, answer the following questions.",
          "Von zwei Würfeln K und L aus demselben Stoff hat K die Kantenlänge {a} cm und die Masse {mK:1} g. Das Verhältnis ihrer Belastbarkeiten wird zu B<sub>K</sub> / B<sub>L</sub> = {k} bestimmt. Nimm an, dass die Belastbarkeit proportional zum Verhältnis von Querschnittsfläche zu Volumen ist, und beantworte die folgenden Fragen.",
        ),
        parts: [
          { kind: "number", points: 3, unit: "cm", answer: "b", decimals: 0,
            text: T("L küpünün kenar uzunluğu kaç cm'dir?", "What is the edge length of cube L in cm?", "Wie lang ist die Kante von Würfel L in cm?"),
            solution: T("Küpte dayanıklılık ∝ a² / a³ = 1 / a. D<sub>K</sub> / D<sub>L</sub> = b / a = {k} → b = {k} · {a} = {b} cm.", "For a cube strength ∝ a² / a³ = 1 / a. S<sub>K</sub> / S<sub>L</sub> = b / a = {k} → b = {k} · {a} = {b} cm.", "Beim Würfel ist die Belastbarkeit ∝ a² / a³ = 1 / a. B<sub>K</sub> / B<sub>L</sub> = b / a = {k} → b = {k} · {a} = {b} cm.") },
          { kind: "number", points: 2, answer: "k^3", decimals: 0,
            text: T("L küpünün hacmi K küpünün hacminin kaç katıdır?", "How many times the volume of cube K is the volume of cube L?", "Wie viele Male so groß wie das Volumen von Würfel K ist das Volumen von Würfel L?"),
            solution: T("Hacim kenarın küpüyle orantılıdır: V<sub>L</sub> / V<sub>K</sub> = ({b} / {a})³ = {k}³ = {=k^3}.", "Volume is proportional to the cube of the edge: V<sub>L</sub> / V<sub>K</sub> = ({b} / {a})³ = {k}³ = {=k^3}.", "Das Volumen ist proportional zur dritten Potenz der Kante: V<sub>L</sub> / V<sub>K</sub> = ({b} / {a})³ = {k}³ = {=k^3}.") },
          { kind: "number", points: 2, unit: "g", answer: "mL", decimals: 1,
            text: T("L küpünün kütlesi kaç g'dır?", "What is the mass of cube L in g?", "Wie groß ist die Masse von Würfel L in g?"),
            solution: T("Aynı maddeden yapıldıkları için özkütle aynıdır; kütle hacimle orantılıdır: m<sub>L</sub> = {=k^3} · {mK:1} = {mL:1} g.", "The material is the same, so the density is the same and mass is proportional to volume: m<sub>L</sub> = {=k^3} · {mK:1} = {mL:1} g.", "Der Stoff ist derselbe, also ist die Dichte gleich und die Masse proportional zum Volumen: m<sub>L</sub> = {=k^3} · {mK:1} = {mL:1} g.") },
          { kind: "text", points: 3,
            text: T("Küçük bir böcek yüksek bir yerden düştüğünde zarar görmezken büyük bir hayvanın aynı yükseklikten düşünce yaralanmasını kesit alanı ve hacim oranıyla açıklayınız.", "Using the ratio of cross-sectional area to volume, explain why a small insect is unharmed when it falls from a height while a large animal falling from the same height is injured.", "Erkläre mit dem Verhältnis von Querschnitt zu Volumen, warum ein kleines Insekt beim Sturz aus einer Höhe unverletzt bleibt, während sich ein großes Tier beim Sturz aus derselben Höhe verletzt."),
            model: T("Boyut büyüdükçe ağırlık hacimle (boyutun küpüyle), çarpmayı karşılayan kesit alanı ise boyutun karesiyle artar; A / V oranı küçülür, yani dayanıklılık azalır. Böcek çok küçük olduğundan oranı büyüktür: çarpma kuvveti kendi ağırlığına göre kolayca karşılanır (ayrıca havanın direnci ağırlığına göre büyüktür). Büyük hayvanın A / V oranı küçüktür; çarpma kuvveti kemiklerinin taşıyabileceğini aşabilir. Bu soruda L küpü K'nin {k} katı büyüklüğünde olduğundan dayanıklılığı 1/{k} katına iner.", "As size grows, weight rises with volume (the cube of size) while the cross-section that takes the impact rises with the square; the ratio A / V falls, i.e. strength decreases. A tiny insect has a large ratio: the impact force is easily borne relative to its weight (and air drag is large compared with its weight). A large animal has a small A / V ratio; the impact force can exceed what its bones can bear. Here cube L is {k} times the size of K, so its strength drops to 1/{k}.", "Mit der Größe wächst das Gewicht mit dem Volumen (dritte Potenz), der den Aufprall aufnehmende Querschnitt aber nur mit dem Quadrat; das Verhältnis A / V sinkt, die Belastbarkeit nimmt ab. Ein winziges Insekt hat ein großes Verhältnis: die Aufprallkraft wird im Verhältnis zu seinem Gewicht leicht getragen (und der Luftwiderstand ist im Vergleich zum Gewicht groß). Ein großes Tier hat ein kleines Verhältnis A / V; die Aufprallkraft kann das übersteigen, was seine Knochen tragen. Hier ist Würfel L {k}-mal so groß wie K, seine Belastbarkeit sinkt auf 1/{k}."),
            rubric: [{ points: 1, text: T("Ağırlığın hacimle, kesit alanının karesiyle arttığını belirtir.", "States that weight grows with volume and cross-section with the square.", "Gibt an, dass das Gewicht mit dem Volumen und der Querschnitt mit dem Quadrat wächst.") }, { points: 1, text: T("Küçük canlıda A / V oranının büyük olduğunu söyler.", "Says that the A / V ratio is large for the small animal.", "Nennt das große Verhältnis A / V beim kleinen Tier.") }, { points: 1, text: T("Büyük canlıda çarpma kuvvetinin taşınabilir sınırı aşabileceğini açıklar.", "Explains that in the large animal the impact force can exceed the bearable limit.", "Erklärt, dass beim großen Tier die Aufprallkraft die tragbare Grenze übersteigen kann.") }] },
        ],
      },
      { // 4: bilyeler (küre, π = 3)
        vars: {
          r: { values: [1, 2, 3, 4, 5] }, k: { values: [2, 3, 4] }, d: { values: [2.5, 2.7, 7.8, 8.9, 11.3] },
          rL: "k * r", m: "d * 4 * r^3", mL: "d * 4 * rL^3",
        },
        where: [isInt("m * 10"), isInt("mL * 10"), "mL <= 40000"],
        text: T(
          "Bir bilye atölyesinde aynı maddeden yapılmış iki küre üretiliyor; K küresinin yarıçapı {r} cm, L küresinin yarıçapı {rL} cm'dir. K küresinin kütlesi {m:1} g ölçülüyor. (π = 3 alınız; kürenin hacmi 4πr³/3, en büyük kesit alanı πr²'dir.) Dayanıklılığın, kesit alanının hacme oranıyla orantılı olduğunu kabul ederek aşağıdaki soruları cevaplayınız.",
          "In a marble workshop two spheres are made of the same material; sphere K has a radius of {r} cm and sphere L a radius of {rL} cm. The mass of sphere K is measured as {m:1} g. (Take π = 3; the volume of a sphere is 4πr³/3 and its largest cross-section is πr².) Assuming that strength is proportional to the ratio of cross-section to volume, answer the following questions.",
          "In einer Kugelwerkstatt werden zwei Kugeln aus demselben Stoff gefertigt; Kugel K hat den Radius {r} cm, Kugel L den Radius {rL} cm. Die Masse von Kugel K beträgt {m:1} g. (Nimm π = 3; das Kugelvolumen ist 4πr³/3, der größte Querschnitt πr².) Nimm an, dass die Belastbarkeit proportional zum Verhältnis von Querschnitt zu Volumen ist, und beantworte die folgenden Fragen.",
        ),
        parts: [
          { kind: "number", points: 3, unit: "g/cm³", answer: "d", decimals: 1,
            text: T("Kürenin yapıldığı maddenin özkütlesi kaç g/cm³'tür?", "What is the density of the material of the sphere in g/cm³?", "Wie groß ist die Dichte des Kugelstoffs in g/cm³?"),
            solution: T("V = 4πr³/3 = 4 · 3 · {r}³ / 3 = {=4*r^3} cm³. d = m / V = {m:1} / {=4*r^3} = {d:1} g/cm³.", "V = 4πr³/3 = 4 · 3 · {r}³ / 3 = {=4*r^3} cm³. ρ = m / V = {m:1} / {=4*r^3} = {d:1} g/cm³.", "V = 4πr³/3 = 4 · 3 · {r}³ / 3 = {=4*r^3} cm³. ρ = m / V = {m:1} / {=4*r^3} = {d:1} g/cm³.") },
          { kind: "number", points: 2, unit: "g", answer: "mL", decimals: 1,
            text: T("L küresinin kütlesi kaç g'dır?", "What is the mass of sphere L in g?", "Wie groß ist die Masse von Kugel L in g?"),
            solution: T("Yarıçap {k} katı olduğundan hacim {k}³ = {=k^3} katıdır: m<sub>L</sub> = {=k^3} · {m:1} = {mL:1} g.", "The radius is {k} times as large, so the volume is {k}³ = {=k^3} times as large: m<sub>L</sub> = {=k^3} · {m:1} = {mL:1} g.", "Der Radius ist {k}-mal so groß, das Volumen also {k}³ = {=k^3}-mal so groß: m<sub>L</sub> = {=k^3} · {m:1} = {mL:1} g.") },
          { kind: "number", points: 2, answer: "k", decimals: 0,
            text: T("K küresinin dayanıklılığı L küresinin dayanıklılığının kaç katıdır?", "How many times the strength of sphere L is the strength of sphere K?", "Wie viele Male so groß wie die Belastbarkeit von Kugel L ist die von Kugel K?"),
            solution: T("Dayanıklılık ∝ πr² / (4πr³/3) = 3 / (4r) ∝ 1 / r. D<sub>K</sub> / D<sub>L</sub> = {rL} / {r} = {k}.", "Strength ∝ πr² / (4πr³/3) = 3 / (4r) ∝ 1 / r. S<sub>K</sub> / S<sub>L</sub> = {rL} / {r} = {k}.", "Belastbarkeit ∝ πr² / (4πr³/3) = 3 / (4r) ∝ 1 / r. B<sub>K</sub> / B<sub>L</sub> = {rL} / {r} = {k}.") },
          { kind: "text", points: 3,
            text: T("Toz hâlindeki küçük kum tanelerinin çok zor, iri kaya parçalarının ise kolay kırıldığını dayanıklılık kavramıyla açıklayınız.", "Using the idea of strength, explain why tiny grains of sand are very hard to break while large pieces of rock break easily.", "Erkläre mit dem Begriff der Belastbarkeit, warum winzige Sandkörner sehr schwer zu zerbrechen sind, große Gesteinsbrocken aber leicht."),
            model: T("Dayanıklılık kesit alanı / hacim oranıyla orantılıdır ve bu oran boyutla (1 / r) ters orantılı olarak azalır. Küçük taneciğin oranı büyüktür: kuvvete karşı koyan kesit, kendi hacmine (ve ağırlığına, iç gerilmelere) göre büyüktür; kırmak için gereken kuvvet kendi büyüklüğüne göre yüksektir. İri kayanın oranı küçüktür; kesiti hacmine göre küçük kalır, kusurlar ve kendi ağırlığı kırılmayı kolaylaştırır. Bu soruda L küresi K'nin {k} katı büyüklüğünde olduğundan dayanıklılığı 1/{k} katına iner.", "Strength is proportional to the ratio of cross-section to volume, which falls in inverse proportion to size (1 / r). A tiny grain has a large ratio: the cross-section that resists a force is large relative to its volume (and weight, internal stresses), so the force needed to break it is high compared with its size. A large rock has a small ratio; its cross-section is small relative to its volume, and flaws and its own weight make breaking easy. Here sphere L is {k} times the size of K, so its strength drops to 1/{k}.", "Die Belastbarkeit ist proportional zum Verhältnis Querschnitt zu Volumen, das umgekehrt proportional zur Größe (1 / r) sinkt. Ein winziges Korn hat ein großes Verhältnis: der widerstehende Querschnitt ist im Verhältnis zu Volumen (und Gewicht, inneren Spannungen) groß, die zum Zerbrechen nötige Kraft ist im Vergleich zur Größe hoch. Ein großer Fels hat ein kleines Verhältnis; sein Querschnitt ist im Verhältnis zum Volumen klein, Fehlstellen und sein Eigengewicht erleichtern das Brechen. Hier ist Kugel L {k}-mal so groß wie K, ihre Belastbarkeit sinkt auf 1/{k}."),
            rubric: [{ points: 1, text: T("Dayanıklılığın kesit alanı / hacim oranıyla orantılı olduğunu belirtir.", "States that strength is proportional to cross-section / volume.", "Gibt an, dass die Belastbarkeit proportional zu Querschnitt / Volumen ist.") }, { points: 1, text: T("Oranın boyutla ters orantılı azaldığını söyler.", "Says that the ratio decreases in inverse proportion to size.", "Nennt die umgekehrt proportionale Abnahme des Verhältnisses mit der Größe.") }, { points: 1, text: T("Küçük tanenin oranının büyük, iri kayanın oranının küçük olduğunu sonuca bağlar.", "Concludes that the small grain has a large ratio and the large rock a small one.", "Folgert, dass das kleine Korn ein großes und der große Fels ein kleines Verhältnis hat.") }] },
        ],
      },
      { // 5: tahta küpler — kütlelerden kenar oranı
        vars: {
          a: { values: [2, 3, 4, 5] }, k: { values: [2, 3, 4] }, d: { values: [0.5, 0.6, 0.7, 0.8] },
          mK: "d * a^3", mL: "d * (k * a)^3", b: "k * a",
        },
        where: [isInt("mK * 10"), isInt("mL * 10")],
        text: T(
          "Bir marangoz aynı ağaçtan K ve L küp bloklarını kesiyor. Kütleleri m<sub>K</sub> = {mK:1} g ve m<sub>L</sub> = {mL:1} g ölçülüyor; K bloğunun kenarı {a} cm'dir. Dayanıklılığın, cismin kesit alanının hacmine oranıyla orantılı olduğunu kabul ederek aşağıdaki soruları cevaplayınız.",
          "A carpenter cuts cube blocks K and L from the same wood. Their masses are measured as m<sub>K</sub> = {mK:1} g and m<sub>L</sub> = {mL:1} g; block K has an edge of {a} cm. Assuming that strength (durability) is proportional to the ratio of the cross-sectional area to the volume, answer the following questions.",
          "Ein Tischler schneidet aus demselben Holz die Würfel K und L. Ihre Massen betragen m<sub>K</sub> = {mK:1} g und m<sub>L</sub> = {mL:1} g; Block K hat die Kantenlänge {a} cm. Nimm an, dass die Belastbarkeit proportional zum Verhältnis von Querschnittsfläche zu Volumen ist, und beantworte die folgenden Fragen.",
        ),
        parts: [
          { kind: "number", points: 3, unit: "g/cm³", answer: "d", decimals: 1,
            text: T("Ağacın özkütlesi kaç g/cm³'tür?", "What is the density of the wood in g/cm³?", "Wie groß ist die Dichte des Holzes in g/cm³?"),
            solution: T("V<sub>K</sub> = {a}³ = {=a^3} cm³. d = m / V = {mK:1} / {=a^3} = {d:1} g/cm³.", "V<sub>K</sub> = {a}³ = {=a^3} cm³. ρ = m / V = {mK:1} / {=a^3} = {d:1} g/cm³.", "V<sub>K</sub> = {a}³ = {=a^3} cm³. ρ = m / V = {mK:1} / {=a^3} = {d:1} g/cm³.") },
          { kind: "number", points: 2, unit: "cm", answer: "b", decimals: 0,
            text: T("L bloğunun kenarı kaç cm'dir?", "What is the edge of block L in cm?", "Wie lang ist die Kante von Block L in cm?"),
            solution: T("Hacim oranı = kütle oranı = {mL:1} / {mK:1} = {=k^3}; kenar oranı bunun küp köküdür: {k}. b = {k} · {a} = {b} cm.", "The volume ratio equals the mass ratio = {mL:1} / {mK:1} = {=k^3}; the edge ratio is its cube root: {k}. b = {k} · {a} = {b} cm.", "Volumenverhältnis = Massenverhältnis = {mL:1} / {mK:1} = {=k^3}; das Kantenverhältnis ist die dritte Wurzel: {k}. b = {k} · {a} = {b} cm.") },
          { kind: "number", points: 2, answer: "k", decimals: 0,
            text: T("K bloğunun dayanıklılığı L bloğunun dayanıklılığının kaç katıdır?", "How many times the strength of block L is the strength of block K?", "Wie viele Male so groß wie die Belastbarkeit von Block L ist die von Block K?"),
            solution: T("Dayanıklılık ∝ 1 / kenar: D<sub>K</sub> / D<sub>L</sub> = {b} / {a} = {k}.", "Strength ∝ 1 / edge: S<sub>K</sub> / S<sub>L</sub> = {b} / {a} = {k}.", "Belastbarkeit ∝ 1 / Kante: B<sub>K</sub> / B<sub>L</sub> = {b} / {a} = {k}.") },
          { kind: "text", points: 3,
            text: T("Ağaçların belirli bir boydan fazla uzamamasını ve gövdelerinin boyla birlikte kalınlaşmasını dayanıklılık kavramıyla açıklayınız.", "Using the idea of strength, explain why trees cannot grow beyond a certain height and why their trunks get thicker as they grow taller.", "Erkläre mit dem Begriff der Belastbarkeit, warum Bäume nicht über eine bestimmte Höhe hinauswachsen und warum ihre Stämme mit der Höhe dicker werden."),
            model: T("Ağacın ağırlığı hacmiyle, gövdenin taşıyıcı kesit alanı ise boyutun karesiyle artar; A / V oranı, yani dayanıklılık boyut büyüdükçe azalır. Gövde aynı oranda kalınlaşmazsa kendi ağırlığını taşıyamaz. Bu yüzden uzun ağaçların gövdesi daha kalındır; ama kalınlaşma kütleyi de artırdığından ağacın uzayabileceği bir sınır vardır. Bu soruda L bloğu K'nin {k} katı büyüklüğünde olduğundan dayanıklılığı 1/{k} katına iner.", "The weight of a tree grows with its volume, while the load-bearing cross-section of the trunk grows with the square of size; the ratio A / V, i.e. strength, decreases as size increases. If the trunk did not thicken accordingly it could not carry its own weight. Hence tall trees have thicker trunks; but thickening also raises the mass, so there is a limit to how tall a tree can grow. Here block L is {k} times the size of K, so its strength drops to 1/{k}.", "Das Gewicht eines Baumes wächst mit dem Volumen, der tragende Querschnitt des Stammes mit dem Quadrat der Größe; das Verhältnis A / V, also die Belastbarkeit, sinkt mit der Größe. Würde der Stamm nicht entsprechend dicker, könnte er sein Gewicht nicht tragen. Hohe Bäume haben daher dickere Stämme; doch das Verdicken erhöht auch die Masse, so dass es eine Grenze der Wuchshöhe gibt. Hier ist Block L {k}-mal so groß wie K, seine Belastbarkeit sinkt auf 1/{k}."),
            rubric: [{ points: 1, text: T("Ağırlığın hacimle, kesit alanının karesiyle arttığını belirtir.", "States that weight grows with volume and cross-section with the square.", "Gibt an, dass das Gewicht mit dem Volumen und der Querschnitt mit dem Quadrat wächst.") }, { points: 1, text: T("Gövdenin kalınlaşma gerekçesini dayanıklılık azalmasına bağlar.", "Links the thickening of the trunk to the loss of strength.", "Verknüpft das Verdicken des Stammes mit dem Rückgang der Belastbarkeit.") }, { points: 1, text: T("Büyüme için bir sınır olduğunu (artan kütle) belirtir.", "Notes that there is a limit to growth (increasing mass).", "Nennt eine Wachstumsgrenze (zunehmende Masse).") }] },
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-madde-salamura-su-ekleme": {
      tr: [
        "Eklenecek suyun hacmi V olsun. Kütle korunur: tuzlu suyun kütlesi + eklenen suyun kütlesi = karışımın kütlesi.",
        "{dT} · {V1} + 1 · V = {dH} · ({V1} + V) → {=dT*V1} + V = {=dH*V1} + {dH} · V.",
        "V · ({dH} − 1) = {=dT*V1} − {=dH*V1} = {=V1*(dT-dH)} → V = {=V1*(dT-dH)} / {=dH-1} = {Vw} cm³.",
        "Sağlama: ({=dT*V1} + {Vw}) / ({V1} + {Vw}) = {=dT*V1+Vw} / {=V1+Vw} = {dH} g/cm³ ✓. (Sık hatalar: eklenen suyun kütlesini unutmak → {e1:0}; son hacmi vermek → {e2:0}.)",
      ],
      en: [
        "Let the volume of water to add be V. Mass is conserved: mass of salt water + mass of added water = mass of the mixture.",
        "{dT} · {V1} + 1 · V = {dH} · ({V1} + V) → {=dT*V1} + V = {=dH*V1} + {dH} · V.",
        "V · ({dH} − 1) = {=dT*V1} − {=dH*V1} = {=V1*(dT-dH)} → V = {=V1*(dT-dH)} / {=dH-1} = {Vw} cm³.",
        "Check: ({=dT*V1} + {Vw}) / ({V1} + {Vw}) = {=dT*V1+Vw} / {=V1+Vw} = {dH} g/cm³ ✓. (Common mistakes: forgetting the mass of the added water → {e1:0}; giving the final volume → {e2:0}.)",
      ],
      de: [
        "Das zuzugebende Wasservolumen sei V. Die Masse bleibt erhalten: Masse des Salzwassers + Masse des zugegebenen Wassers = Masse der Mischung.",
        "{dT} · {V1} + 1 · V = {dH} · ({V1} + V) → {=dT*V1} + V = {=dH*V1} + {dH} · V.",
        "V · ({dH} − 1) = {=dT*V1} − {=dH*V1} = {=V1*(dT-dH)} → V = {=V1*(dT-dH)} / {=dH-1} = {Vw} cm³.",
        "Probe: ({=dT*V1} + {Vw}) / ({V1} + {Vw}) = {=dT*V1+Vw} / {=V1+Vw} = {dH} g/cm³ ✓. (Häufige Fehler: die Masse des zugegebenen Wassers vergessen → {e1:0}; das Endvolumen angeben → {e2:0}.)",
      ],
    },
    "fiz9-madde-alkol-su-hacim-azalmasi": {
      tr: [
        "Alkolün hacmi: V<sub>alkol</sub> = m / d = {ma} / 0,8 = {Va:0} cm³. Suyun kütlesi: {Vs} g.",
        "Hacimler toplamı {Va:0} + {Vs} = {V0:0} cm³; karışımın hacmi %{c} daha az: {V0:0} · (1 − {=c/100}) = {Vk:2} cm³.",
        "Toplam kütle değişmez: {ma} + {Vs} = {M} g.",
        "d<sub>karışım</sub> = {M} / {Vk:2} ≈ {dk:3} g/cm³. (Hacim azalması ihmal edilseydi {M} / {V0:0} ≈ {e1:3} g/cm³ bulunurdu; kütle korunur, hacim azalır, bu yüzden özkütle artar.)",
      ],
      en: [
        "Volume of alcohol: V<sub>alcohol</sub> = m / ρ = {ma} / 0.8 = {Va:0} cm³. Mass of water: {Vs} g.",
        "Sum of volumes {Va:0} + {Vs} = {V0:0} cm³; the mixture is {c}% smaller: {V0:0} · (1 − {=c/100}) = {Vk:2} cm³.",
        "The total mass does not change: {ma} + {Vs} = {M} g.",
        "ρ<sub>mixture</sub> = {M} / {Vk:2} ≈ {dk:3} g/cm³. (Ignoring the shrinkage would give {M} / {V0:0} ≈ {e1:3} g/cm³; the mass is conserved but the volume shrinks, so the density increases.)",
      ],
      de: [
        "Volumen des Alkohols: V<sub>Alkohol</sub> = m / ρ = {ma} / 0,8 = {Va:0} cm³. Masse des Wassers: {Vs} g.",
        "Summe der Volumina {Va:0} + {Vs} = {V0:0} cm³; die Mischung ist um {c} % kleiner: {V0:0} · (1 − {=c/100}) = {Vk:2} cm³.",
        "Die Gesamtmasse ändert sich nicht: {ma} + {Vs} = {M} g.",
        "ρ<sub>Mischung</sub> = {M} / {Vk:2} ≈ {dk:3} g/cm³. (Ohne Volumenverringerung ergäbe sich {M} / {V0:0} ≈ {e1:3} g/cm³; die Masse bleibt, das Volumen schrumpft, also steigt die Dichte.)",
      ],
    },
    "fiz9-madde-kum-tanecik-ozkutle": {
      tr: [
        "{Vk} cm³ çizgisi kum tanelerinin hacmi değildir; taneler arasındaki havayla dolu boşlukları da içerir.",
        "Dökülen {Vs} cm³ su, taneciklerin dışındaki her yeri (boşluklar + kumun üstü) doldurur. Son okuma {Vt} cm³ = taneciklerin hacmi + suyun hacmi.",
        "Taneciklerin hacmi = {Vt} − {Vs} = {Vg} cm³ (boşlukların hacmi {Vk} − {Vg} = {=Vk-Vg} cm³).",
        "d<sub>tanecik</sub> = {m} / {Vg} = {dg:2} g/cm³. (Sık hatalar: {m} / {Vk} = {e1:2} g/cm³ kumun yığın özkütlesidir; kumun üstüne çıkan suyu tanecik hacmi sanmak {e2:2} g/cm³ verir.)",
      ],
      en: [
        "The {Vk} cm³ mark is not the volume of the grains; it also includes the air-filled gaps between them.",
        "The {Vs} cm³ of water fills everything outside the grains (gaps + above the sand). Final reading {Vt} cm³ = volume of grains + volume of water.",
        "Volume of grains = {Vt} − {Vs} = {Vg} cm³ (volume of the gaps {Vk} − {Vg} = {=Vk-Vg} cm³).",
        "ρ<sub>grain</sub> = {m} / {Vg} = {dg:2} g/cm³. (Common mistakes: {m} / {Vk} = {e1:2} g/cm³ is the bulk density of the sand; taking the water above the sand as the grain volume gives {e2:2} g/cm³.)",
      ],
      de: [
        "Die Marke {Vk} cm³ ist nicht das Volumen der Körner; sie enthält auch die luftgefüllten Lücken dazwischen.",
        "Die {Vs} cm³ Wasser füllen alles außerhalb der Körner (Lücken + über dem Sand). Endablesung {Vt} cm³ = Volumen der Körner + Volumen des Wassers.",
        "Volumen der Körner = {Vt} − {Vs} = {Vg} cm³ (Volumen der Lücken {Vk} − {Vg} = {=Vk-Vg} cm³).",
        "ρ<sub>Korn</sub> = {m} / {Vg} = {dg:2} g/cm³. (Häufige Fehler: {m} / {Vk} = {e1:2} g/cm³ ist die Schüttdichte; das Wasser über dem Sand als Kornvolumen zu nehmen ergibt {e2:2} g/cm³.)",
      ],
    },
    "fiz9-madde-iki-sivi-grafik-karisim": {
      tr: [
        "Grafikten özkütleler: d<sub>X</sub> = {mx} / {Vx} = {dX} g/cm³, d<sub>Y</sub> = {my} / {Vy} = {dY} g/cm³.",
        "X'in hacmi: V<sub>X</sub> = {mA} / {dX} = {VA} cm³. Y'nin kütlesi: m<sub>Y</sub> = {dY} · {VB} = {mB} g.",
        "Toplam kütle {mA} + {mB} = {=mA+mB} g; toplam hacim {VA} + {VB} = {=VA+VB} cm³.",
        "d<sub>karışım</sub> = {=mA+mB} / {=VA+VB} = {D:2} g/cm³. (Sık hatalar: özkütlelerin ortalamasını almak → {e1:2}; X'in kütlesini hacmi yerine koymak → {e4:2}.)",
      ],
      en: [
        "Densities from the graph: ρ<sub>X</sub> = {mx} / {Vx} = {dX} g/cm³, ρ<sub>Y</sub> = {my} / {Vy} = {dY} g/cm³.",
        "Volume of X: V<sub>X</sub> = {mA} / {dX} = {VA} cm³. Mass of Y: m<sub>Y</sub> = {dY} · {VB} = {mB} g.",
        "Total mass {mA} + {mB} = {=mA+mB} g; total volume {VA} + {VB} = {=VA+VB} cm³.",
        "ρ<sub>mixture</sub> = {=mA+mB} / {=VA+VB} = {D:2} g/cm³. (Common mistakes: averaging the densities → {e1:2}; using the mass of X in place of its volume → {e4:2}.)",
      ],
      de: [
        "Dichten aus dem Diagramm: ρ<sub>X</sub> = {mx} / {Vx} = {dX} g/cm³, ρ<sub>Y</sub> = {my} / {Vy} = {dY} g/cm³.",
        "Volumen von X: V<sub>X</sub> = {mA} / {dX} = {VA} cm³. Masse von Y: m<sub>Y</sub> = {dY} · {VB} = {mB} g.",
        "Gesamtmasse {mA} + {mB} = {=mA+mB} g; Gesamtvolumen {VA} + {VB} = {=VA+VB} cm³.",
        "ρ<sub>Mischung</sub> = {=mA+mB} / {=VA+VB} = {D:2} g/cm³. (Häufige Fehler: Mittelwert der Dichten → {e1:2}; die Masse von X statt seines Volumens einsetzen → {e4:2}.)",
      ],
    },
    "fiz9-madde-dereceli-silindir-iki-sivi": {
      tr: [
        "Sıvıların toplam kütlesi: {M} − {m0} = {=M-m0} g.",
        "Alttaki {if:b == 1|suyun|gliserinin} hacmi {V1} cm³, kütlesi {dB} · {V1} = {=dB*V1} g.",
        "Y'nin kütlesi {=M-m0} − {=dB*V1} = {=M-m0-dB*V1} g; hacmi {V2} − {V1} = {Vo} cm³.",
        "d<sub>Y</sub> = {=M-m0-dB*V1} / {Vo} = {d:2} g/cm³. (Y üstte kaldığı için özkütlesi alttaki sıvınınkinden küçük olmalıdır ✓.)",
      ],
      en: [
        "Total mass of the liquids: {M} − {m0} = {=M-m0} g.",
        "The {if:b == 1|water|glycerine} at the bottom has volume {V1} cm³ and mass {dB} · {V1} = {=dB*V1} g.",
        "Mass of Y: {=M-m0} − {=dB*V1} = {=M-m0-dB*V1} g; volume {V2} − {V1} = {Vo} cm³.",
        "ρ<sub>Y</sub> = {=M-m0-dB*V1} / {Vo} = {d:2} g/cm³. (Y stays on top, so its density must be less than that of the bottom liquid ✓.)",
      ],
      de: [
        "Gesamtmasse der Flüssigkeiten: {M} − {m0} = {=M-m0} g.",
        "{if:b == 1|Das Wasser|Das Glycerin} unten hat das Volumen {V1} cm³ und die Masse {dB} · {V1} = {=dB*V1} g.",
        "Masse von Y: {=M-m0} − {=dB*V1} = {=M-m0-dB*V1} g; Volumen {V2} − {V1} = {Vo} cm³.",
        "ρ<sub>Y</sub> = {=M-m0-dB*V1} / {Vo} = {d:2} g/cm³. (Y bleibt oben, also muss seine Dichte kleiner sein als die der unteren Flüssigkeit ✓.)",
      ],
    },
    "fiz9-madde-kilcal-menisk-yargi": {
      tr: [
        "Sıvı camı ıslatıyorsa (adezyon > kohezyon) yüzeyi çukur olur ve boruda yükselir; ıslatmıyorsa (kohezyon > adezyon) yüzeyi tümsek olur ve boruda alçalır.",
        "Şekilde K sıvısı boruda {if:rK|yükselmiş, yüzeyi çukur: K camı ıslatır|alçalmış, yüzeyi tümsek: K camı ıslatmaz}; L sıvısı boruda {if:rL|yükselmiş, yüzeyi çukur: L camı ıslatır|alçalmış, yüzeyi tümsek: L camı ıslatmaz}.",
        "I. yargı {if:t1|doğru|yanlış}; II. yargı {if:t2|doğru|yanlış}.",
        "III. Seviye farkı boru inceldikçe artar, genişledikçe azalır; kaptaki sıvının miktarına bağlı değildir → III. yargı {if:s3|doğru|yanlış}.",
      ],
      en: [
        "If a liquid wets glass (adhesion > cohesion), its surface is concave and it rises in the tube; if not (cohesion > adhesion), its surface is convex and it falls in the tube.",
        "In the figure liquid K has {if:rK|risen with a concave surface: K wets glass|fallen with a convex surface: K does not wet glass}; liquid L has {if:rL|risen with a concave surface: L wets glass|fallen with a convex surface: L does not wet glass}.",
        "Statement I is {if:t1|true|false}; statement II is {if:t2|true|false}.",
        "III. The level difference grows as the tube gets narrower, shrinks as it gets wider, and does not depend on the amount of liquid in the dish → statement III is {if:s3|true|false}.",
      ],
      de: [
        "Benetzt eine Flüssigkeit Glas (Adhäsion > Kohäsion), ist ihre Oberfläche konkav und sie steigt im Rohr; sonst (Kohäsion > Adhäsion) ist sie konvex und sinkt im Rohr.",
        "In der Abbildung ist K {if:rK|gestiegen, Oberfläche konkav: K benetzt Glas|gesunken, Oberfläche konvex: K benetzt Glas nicht}; L ist {if:rL|gestiegen, Oberfläche konkav: L benetzt Glas|gesunken, Oberfläche konvex: L benetzt Glas nicht}.",
        "Aussage I ist {if:t1|richtig|falsch}; Aussage II ist {if:t2|richtig|falsch}.",
        "III. Der Höhenunterschied wird größer, je enger das Rohr ist, kleiner, je weiter es ist, und hängt nicht von der Flüssigkeitsmenge in der Schale ab → Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz9-madde-donma-hacim-yargi": {
      tr: [
        "Donmada kütle korunur: m<sub>buz</sub> = {m} g. Buzun hacmi V = m / d = {m} / 0,9 = {Vb:0} cm³; hacim {Vb:0} − {m} = {dV:0} cm³ artar.",
        "I. " + chain("a1", ["Buzun hacmi {Vb:0} cm³'tür", "Hacim {dV:0} cm³ artar", "Buz {Vb:0} cm³ yer kaplar; şişe {Vsh:0} cm³ olduğundan {if:w == 1|sığmaz, şişe çatlar|sığar, şişe çatlamaz}"]) + " → I. yargı {if:t1|doğru|yanlış}.",
        "II. Kütle değişmez; buzun özkütlesi (0,9) suyunkinden (1) küçüktür, bu yüzden buz suda yüzer → II. yargı {if:s2|doğru|yanlış}.",
        "III. " + chain("a3", ["Su bu bakımdan istisnadır; parafin gibi maddelerin çoğunun hacmi katılaşırken azalır", "Saf maddenin aynı basınçta donma ve erime sıcaklıkları eşittir", "Donan suyun hacmi arttığı için borular patlar"]) + " → III. yargı {if:s3|doğru|yanlış}.",
      ],
      en: [
        "Mass is conserved on freezing: m<sub>ice</sub> = {m} g. Volume of ice V = m / ρ = {m} / 0.9 = {Vb:0} cm³; the volume increases by {Vb:0} − {m} = {dV:0} cm³.",
        "I. " + chain("a1", ["The ice has a volume of {Vb:0} cm³", "The volume increases by {dV:0} cm³", "The ice needs {Vb:0} cm³; the bottle holds {Vsh:0} cm³, so the ice {if:w == 1|does not fit and the bottle cracks|fits and the bottle does not crack}"]) + " → statement I is {if:t1|true|false}.",
        "II. Mass does not change; the density of ice (0.9) is less than that of water (1), so ice floats → statement II is {if:s2|true|false}.",
        "III. " + chain("a3", ["Water is an exception; most substances like paraffin shrink on solidifying", "For a pure substance at the same pressure the freezing and melting points are equal", "Pipes burst because the volume of the freezing water increases"]) + " → statement III is {if:s3|true|false}.",
      ],
      de: [
        "Beim Gefrieren bleibt die Masse erhalten: m<sub>Eis</sub> = {m} g. Volumen des Eises V = m / ρ = {m} / 0,9 = {Vb:0} cm³; das Volumen nimmt um {Vb:0} − {m} = {dV:0} cm³ zu.",
        "I. " + chain("a1", ["Das Eis hat ein Volumen von {Vb:0} cm³", "Das Volumen nimmt um {dV:0} cm³ zu", "Das Eis braucht {Vb:0} cm³; die Flasche fasst {Vsh:0} cm³, also {if:w == 1|passt das Eis nicht hinein und die Flasche platzt|passt das Eis hinein und die Flasche platzt nicht}"]) + " → Aussage I ist {if:t1|richtig|falsch}.",
        "II. Die Masse ändert sich nicht; die Dichte von Eis (0,9) ist kleiner als die von Wasser (1), daher schwimmt Eis → Aussage II ist {if:s2|richtig|falsch}.",
        "III. " + chain("a3", ["Wasser ist eine Ausnahme; die meisten Stoffe wie Paraffin schrumpfen beim Erstarren", "Bei einem reinen Stoff sind Erstarrungs- und Schmelztemperatur bei gleichem Druck gleich", "Die Leitungen platzen, weil das Volumen des gefrierenden Wassers zunimmt"]) + " → Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz9-madde-dereceli-silindir-siralama": {
      tr: [
        "Batan parçanın hacmi, su seviyesindeki artıştır: V = son − ilk. Özkütle d = m / V.",
        "K: V = {sK} − {iK} = {vK} cm³, d<sub>K</sub> = {mK} / {vK} = {dK} g/cm³.",
        "L: V = {sL} − {iL} = {vL} cm³, d<sub>L</sub> = {mL} / {vL} = {dL} g/cm³.",
        "M: V = {sM} − {iM} = {vM} cm³, d<sub>M</sub> = {mM} / {vM} = {dM} g/cm³.",
        "(Sık hatalar: kütleye, son okumaya ya da hacme göre sıralamak; özkütle kütlenin hacme oranıdır.)",
      ],
      en: [
        "The volume of a submerged piece is the rise of the water level: V = final − initial. Density ρ = m / V.",
        "K: V = {sK} − {iK} = {vK} cm³, ρ<sub>K</sub> = {mK} / {vK} = {dK} g/cm³.",
        "L: V = {sL} − {iL} = {vL} cm³, ρ<sub>L</sub> = {mL} / {vL} = {dL} g/cm³.",
        "M: V = {sM} − {iM} = {vM} cm³, ρ<sub>M</sub> = {mM} / {vM} = {dM} g/cm³.",
        "(Common mistakes: ordering by mass, by the final reading or by volume; density is the ratio of mass to volume.)",
      ],
      de: [
        "Das Volumen eines eingetauchten Stücks ist der Anstieg des Wasserstands: V = End − Anfang. Dichte ρ = m / V.",
        "K: V = {sK} − {iK} = {vK} cm³, ρ<sub>K</sub> = {mK} / {vK} = {dK} g/cm³.",
        "L: V = {sL} − {iL} = {vL} cm³, ρ<sub>L</sub> = {mL} / {vL} = {dL} g/cm³.",
        "M: V = {sM} − {iM} = {vM} cm³, ρ<sub>M</sub> = {mM} / {vM} = {dM} g/cm³.",
        "(Häufige Fehler: nach Masse, Endablesung oder Volumen ordnen; die Dichte ist das Verhältnis von Masse zu Volumen.)",
      ],
    },
    "fiz9-madde-karisim-ekleme-degisim": {
      tr: [
        "Başta: kütle {dX} · {VX} + {dY} · {VY} = {M0:1} g, hacim {=VX+VY} cm³, özkütle {=M0/(VX+VY):3} g/cm³, X'in hacim oranı {=VX/(VX+VY):3}.",
        "Sonra: X {VX1:1} cm³, Y {VY1:1} cm³ → kütle {M1:1} g, hacim {=VX1+VY1:1} cm³.",
        "Özkütle {=M1/(VX1+VY1):3} g/cm³; X'in hacim oranı {=VX1/(VX1+VY1):3}.",
        "{if:c == 4|Dökülen kısım karışımla aynı bileşimdedir: kütle azalır, özkütle ve oran değişmez.|Karışımın özkütlesi, X'in hacim oranına bağlıdır; eklenen sıvının oranı başlangıçtakinden farklıysa özkütle o yöne kayar.}",
      ],
      en: [
        "At the start: mass {dX} · {VX} + {dY} · {VY} = {M0:1} g, volume {=VX+VY} cm³, density {=M0/(VX+VY):3} g/cm³, volume fraction of X {=VX/(VX+VY):3}.",
        "Afterwards: X {VX1:1} cm³, Y {VY1:1} cm³ → mass {M1:1} g, volume {=VX1+VY1:1} cm³.",
        "Density {=M1/(VX1+VY1):3} g/cm³; volume fraction of X {=VX1/(VX1+VY1):3}.",
        "{if:c == 4|The poured-off part has the same composition as the mixture: the mass decreases, the density and the fraction do not change.|The density of the mixture depends on the volume fraction of X; if the added liquid has a different composition from the start, the density shifts towards it.}",
      ],
      de: [
        "Am Anfang: Masse {dX} · {VX} + {dY} · {VY} = {M0:1} g, Volumen {=VX+VY} cm³, Dichte {=M0/(VX+VY):3} g/cm³, Volumenanteil von X {=VX/(VX+VY):3}.",
        "Danach: X {VX1:1} cm³, Y {VY1:1} cm³ → Masse {M1:1} g, Volumen {=VX1+VY1:1} cm³.",
        "Dichte {=M1/(VX1+VY1):3} g/cm³; Volumenanteil von X {=VX1/(VX1+VY1):3}.",
        "{if:c == 4|Der abgegossene Teil hat dieselbe Zusammensetzung: die Masse nimmt ab, Dichte und Anteil bleiben gleich.|Die Dichte der Mischung hängt vom Volumenanteil von X ab; hat die zugegebene Flüssigkeit eine andere Zusammensetzung als am Anfang, verschiebt sich die Dichte in diese Richtung.}",
      ],
    },
  });
})();
