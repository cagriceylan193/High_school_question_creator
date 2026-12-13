// FİZİK · Fizik bilimi ve ölçme — kalıp çeşitlendirme (Maarif 2026, 9. sınıf):
//   FİZ.9.2.1 SI'da temel ve türetilmiş nicelikler, birimler (çatıdan toplanan yağmur suyu — çok adımlı birim
//   dönüşümü; farklı birimlerle verilen değerlerin sıralanması), FİZ.9.2.1–9.2.2 temel/türetilmiş, skaler/vektörel
//   ve SI birimi yargıları, ölçme: dereceli silindirle taşın hacmi (şekilli), FİZ.9.1.2 fizik biliminin alt
//   dalları ve bilimsel araştırmada değişkenler (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda hepsinin birbirinden ve doğru cevaptan
// farklı olmasını sağlar. Sıralama ve yargı sorularında hedeflenen yanılgı 'lures' ile her zaman şıklardadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "bilim", grade: 9, ...t });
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
  // Düz (iç içe olmayan) seçim: k değişkeninin değerine göre listedeki metin (en fazla 4 düzey sınırına takılmaz)
  const flat = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");
  const flatT = (k, tr, en, de) => T(flat(k, tr), flat(k, en), flat(k, de));
  const num = (arr) => arr.join(", ");

  // ---------- 1) Çatıdan toplanan yağmur suyu (çok adımlı birim dönüşümü, FİZ.9.2.1) ----------
  add({
    id: "fiz9-bilim-yagmur-cati-litre", level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      a: { values: [6, 8, 10, 12, 15] },
      b: { values: [5, 6, 8, 10] },
      h: { values: [4, 6, 8, 12, 15, 18, 25] },        // yağış (mm)
      L: "a * b * h",                                  // 1 mm yağış, 1 m²'de 1 L su eder
      d1: "L * 10",                                    // mm → m çevirmesi 100 ile yapıldı
      d2: "L / 10",                                    // mm → m çevirmesi 10 000 ile yapıldı
      d3: "L / 1000",                                  // m³ değeri litre diye yazıldı
      d4: "2 * (a + b) * h",                           // alan yerine çevre kullanıldı
    },
    where: [...distinct(["L", "d1", "d2", "d3", "d4"], 1)],
    answer: "L", decimals: 0, unit: "L",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir köy evinin düz damının yatay izdüşümü {a} m × {b} m boyutlarındadır. Damdan akan yağmur suyu bir depoda toplanıyor. Meteoroloji, bir gecede {h} mm yağış düştüğünü bildiriyor (yağış miktarı, düz bir yüzeyde biriken su tabakasının kalınlığıdır). Damdaki suyun tamamı depoya aktığına göre depoda kaç litre su toplanır? (1 m³ = 1000 L)",
      "The flat roof of a village house has a horizontal projection of {a} m × {b} m. The rainwater running off the roof is collected in a tank. The weather service reports {h} mm of rainfall overnight (rainfall is the thickness of the layer of water that would collect on a flat surface). If all the water from the roof flows into the tank, how many litres of water are collected? (1 m³ = 1000 L)",
      "Das flache Dach eines Dorfhauses hat eine waagerechte Grundfläche von {a} m × {b} m. Das vom Dach ablaufende Regenwasser wird in einem Tank gesammelt. Der Wetterdienst meldet {h} mm Niederschlag in einer Nacht (die Niederschlagsmenge ist die Dicke der Wasserschicht, die sich auf einer ebenen Fläche sammeln würde). Wie viele Liter Wasser sammeln sich im Tank, wenn das ganze Wasser vom Dach hineinfließt? (1 m³ = 1000 L)",
    ),
    // Kurgular: çatıdan toplanan yağmur (özgün), havuzdan buharlaşan su, depodaki suya göre yağış (ters), iki çatıdan toplama, tarlaya düşen yağış (m³)
    scenarios: [
      {},
      { vars: { a: { values: [6, 8, 10, 12, 15] }, b: { values: [4, 5, 6, 8] }, h: { values: [3, 4, 5, 6, 8, 10] },
          L: "a * b * h", d1: "L * 10", d2: "L / 10", d3: "L / 1000", d4: "2 * (a + b) * h" },
        where: [...distinct(["L", "d1", "d2", "d3", "d4"], 1)],
        text: T(
          "Bir otelin açık havuzunun yüzeyi {a} m × {b} m boyutlarındadır. Sıcak bir hafta boyunca havuzun su seviyesi buharlaşma yüzünden toplam {h} mm düşüyor (havuza su eklenmiyor ve kimse havuzu kullanmıyor). Bu hafta havuzdan buharlaşan su kaç litredir? (1 m³ = 1000 L)",
          "The surface of an open-air hotel pool measures {a} m × {b} m. During a hot week the water level drops by a total of {h} mm because of evaporation (no water is added and nobody uses the pool). How many litres of water evaporate from the pool that week? (1 m³ = 1000 L)",
          "Die Oberfläche eines Freibadbeckens eines Hotels misst {a} m × {b} m. In einer heißen Woche sinkt der Wasserspiegel durch Verdunstung um insgesamt {h} mm (es wird kein Wasser nachgefüllt, und niemand benutzt das Becken). Wie viele Liter Wasser verdunsten in dieser Woche aus dem Becken? (1 m³ = 1000 L)"),
        steps: { tr: ["Havuz yüzeyi: A = {a} · {b} = {=a*b} m². Seviye düşüşü: h = {h} mm = {=h/1000} m.", "Buharlaşan hacim: V = A · h = {=a*b} · {=h/1000} = {=L/1000} m³.", "1 m³ = 1000 L olduğundan V = {L} L. (Kısa yol: 1 m²'de 1 mm'lik su tabakası 1 L eder → {=a*b} · {h} = {L} L.)"],
          en: ["Pool surface: A = {a} · {b} = {=a*b} m². Level drop: h = {h} mm = {=h/1000} m.", "Evaporated volume: V = A · h = {=a*b} · {=h/1000} = {=L/1000} m³.", "Since 1 m³ = 1000 L, V = {L} L. (Shortcut: a 1 mm layer on 1 m² is 1 L → {=a*b} · {h} = {L} L.)"],
          de: ["Beckenfläche: A = {a} · {b} = {=a*b} m². Absenkung: h = {h} mm = {=h/1000} m.", "Verdunstetes Volumen: V = A · h = {=a*b} · {=h/1000} = {=L/1000} m³.", "Wegen 1 m³ = 1000 L ist V = {L} L. (Kurzweg: eine 1 mm dicke Schicht auf 1 m² sind 1 L → {=a*b} · {h} = {L} L.)"] } },
      { vars: { a: { values: [6, 8, 10, 12, 15] }, b: { values: [5, 6, 8, 10] }, h: { values: [4, 6, 8, 12, 15, 18, 25] },
          V: "a * b * h", d1: "V / (a + b)", d2: "V / 1000", d3: "V / (a * b) / 10", d4: "V * 10 / (a * b)" },
        where: [...distinct(["h", "d1", "d2", "d3", "d4"], 1)],
        answer: "h", decimals: 0, unit: "mm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yatay izdüşümü {a} m × {b} m olan düz bir okul çatısından akan yağmur suyu bir depoda toplanıyor. Bir yağmurdan sonra depoda {V} L su birikmiş olduğuna göre bu yağmurda yağış kaç mm düşmüştür? (Çatıya düşen suyun tamamı depoya akıyor; 1 m³ = 1000 L)",
          "Rainwater running off a flat school roof with a horizontal projection of {a} m × {b} m is collected in a tank. After a rainfall the tank holds {V} L of water. How many mm of rain fell? (All the water falling on the roof flows into the tank; 1 m³ = 1000 L)",
          "Das von einem flachen Schuldach mit einer waagerechten Grundfläche von {a} m × {b} m ablaufende Regenwasser wird in einem Tank gesammelt. Nach einem Regen befinden sich {V} L Wasser im Tank. Wie viele mm Niederschlag sind gefallen? (Das ganze auf das Dach fallende Wasser fließt in den Tank; 1 m³ = 1000 L)"),
        steps: { tr: ["Çatı alanı: A = {a} · {b} = {=a*b} m². Depodaki su: {V} L = {=V/1000} m³ (1 m³ = 1000 L).", "Yağış (su tabakasının kalınlığı): h = V / A = {=V/1000} / {=a*b} = {=h/1000} m = {h} mm.", "(Kısa yol: 1 m²'ye düşen 1 mm yağış 1 L eder → h = {V} / {=a*b} = {h} mm.)"],
          en: ["Roof area: A = {a} · {b} = {=a*b} m². Water in the tank: {V} L = {=V/1000} m³ (1 m³ = 1000 L).", "Rainfall (thickness of the water layer): h = V / A = {=V/1000} / {=a*b} = {=h/1000} m = {h} mm.", "(Shortcut: 1 mm of rain on 1 m² is 1 L → h = {V} / {=a*b} = {h} mm.)"],
          de: ["Dachfläche: A = {a} · {b} = {=a*b} m². Wasser im Tank: {V} L = {=V/1000} m³ (1 m³ = 1000 L).", "Niederschlag (Dicke der Wasserschicht): h = V / A = {=V/1000} / {=a*b} = {=h/1000} m = {h} mm.", "(Kurzweg: 1 mm Regen auf 1 m² sind 1 L → h = {V} / {=a*b} = {h} mm.)"] } },
      { vars: { a: { values: [6, 8, 10, 12] }, b: { values: [5, 6, 8] }, c: { values: [3, 4, 5] }, d: { values: [4, 5, 6] }, h: { values: [4, 6, 8, 12, 15, 20] },
          L: "(a * b + c * d) * h", d1: "a * b * h", d2: "(a * b + c * d) * h / 10", d3: "(a + b + c + d) * h", d4: "(a * b + c * d) * h * 10" },
        where: [...distinct(["L", "d1", "d2", "d3", "d4"], 1)],
        text: T(
          "Bir çiftlikte düz damlı bir ahırın yatay izdüşümü {a} m × {b} m, düz damlı bir depo odasınınki ise {c} m × {d} m'dir. İki damdan akan yağmur suyu aynı kuyuda toplanıyor. Bir gecede {h} mm yağış düştüğüne göre kuyuya kaç litre su dolar? (Dam suyunun tamamı kuyuya akıyor; 1 m³ = 1000 L)",
          "On a farm, the flat roof of a barn has a horizontal projection of {a} m × {b} m and the flat roof of a storeroom {c} m × {d} m. The rainwater from both roofs is collected in the same well. If {h} mm of rain falls overnight, how many litres of water flow into the well? (All the roof water flows into the well; 1 m³ = 1000 L)",
          "Auf einem Bauernhof hat das flache Dach einer Scheune eine waagerechte Grundfläche von {a} m × {b} m, das flache Dach eines Lagerraums {c} m × {d} m. Das Regenwasser beider Dächer wird im selben Brunnen gesammelt. Wie viele Liter Wasser fließen in den Brunnen, wenn in einer Nacht {h} mm Regen fallen? (Das ganze Dachwasser fließt in den Brunnen; 1 m³ = 1000 L)"),
        steps: { tr: ["Toplam dam alanı: A = {a} · {b} + {c} · {d} = {=a*b} + {=c*d} = {=a*b+c*d} m². Yağış: h = {h} mm.", "1 m²'ye düşen 1 mm yağış 1 L su eder (1 mm = 0,001 m → 0,001 m³ = 1 L).", "V = {=a*b+c*d} · {h} = {L} L. (Sık hatalar: yalnız bir damı almak; alan yerine çevre; mm → m dönüşümünü yanlış yapmak.)"],
          en: ["Total roof area: A = {a} · {b} + {c} · {d} = {=a*b} + {=c*d} = {=a*b+c*d} m². Rainfall: h = {h} mm.", "1 mm of rain on 1 m² gives 1 L of water (1 mm = 0.001 m → 0.001 m³ = 1 L).", "V = {=a*b+c*d} · {h} = {L} L. (Common mistakes: counting only one roof; using the perimeter; converting mm to m wrongly.)"],
          de: ["Gesamte Dachfläche: A = {a} · {b} + {c} · {d} = {=a*b} + {=c*d} = {=a*b+c*d} m². Niederschlag: h = {h} mm.", "1 mm Regen auf 1 m² ergibt 1 L Wasser (1 mm = 0,001 m → 0,001 m³ = 1 L).", "V = {=a*b+c*d} · {h} = {L} L. (Häufige Fehler: nur ein Dach zählen; den Umfang nehmen; mm falsch in m umrechnen.)"] } },
      { vars: { a: { values: [40, 50, 60, 80, 100] }, b: { values: [30, 40, 50] }, h: { values: [5, 10, 20, 25] },
          L: "a * b * h / 1000", d1: "a * b * h", d2: "a * b * h / 100", d3: "a * b * h / 10000", d4: "2 * (a + b) * h / 1000" },
        where: [...distinct(["L", "d1", "d2", "d3", "d4"], 1)],
        answer: "L", decimals: 0, unit: "m³", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Dikdörtgen biçimli bir buğday tarlasının boyutları {a} m × {b} m'dir. Bir sağanakta tarlaya {h} mm yağış düşüyor (yağış miktarı, düz bir yüzeyde biriken su tabakasının kalınlığıdır). Tarlaya düşen yağmur suyunun hacmi kaç m³'tür?",
          "A rectangular wheat field measures {a} m × {b} m. A downpour drops {h} mm of rain on the field (rainfall is the thickness of the layer of water that would collect on a flat surface). What is the volume of the rainwater that fell on the field, in m³?",
          "Ein rechteckiges Weizenfeld misst {a} m × {b} m. Bei einem Schauer fallen {h} mm Regen auf das Feld (die Niederschlagsmenge ist die Dicke der Wasserschicht, die sich auf einer ebenen Fläche sammeln würde). Wie groß ist das Volumen des auf das Feld gefallenen Regenwassers in m³?"),
        steps: { tr: ["Tarlanın alanı: A = {a} · {b} = {=a*b} m². Yağış: h = {h} mm = {=h/1000} m.", "Su hacmi: V = A · h = {=a*b} · {=h/1000} = {L} m³.", "(Sık hatalar: mm'yi m'ye 100 ya da 10 000 ile çevirmek; alan yerine çevre kullanmak; sonucu litre sanmak.)"],
          en: ["Area of the field: A = {a} · {b} = {=a*b} m². Rainfall: h = {h} mm = {=h/1000} m.", "Volume of water: V = A · h = {=a*b} · {=h/1000} = {L} m³.", "(Common mistakes: converting mm to m with 100 or 10 000; using the perimeter instead of the area; taking the result as litres.)"],
          de: ["Fläche des Feldes: A = {a} · {b} = {=a*b} m². Niederschlag: h = {h} mm = {=h/1000} m.", "Wasservolumen: V = A · h = {=a*b} · {=h/1000} = {L} m³.", "(Häufige Fehler: mm mit 100 oder 10 000 in m umrechnen; den Umfang statt der Fläche nehmen; das Ergebnis für Liter halten.)"] } },
    ],
  });

  // ---------- 2) Dereceli silindirle taşın hacmi (şekilli, ölçme) ----------
  // Bölme değeri = iki numaralı çizgi arası / aradaki bölme sayısı. Yanılgılar: her küçük bölmeyi 1 mL saymak,
  // çizgi sayısına bölmek, son okumayı taşın hacmi sanmak, bir bölme kaydırarak okumak.
  // Dereceli silindir kurgu şekilleri (kurgu 2-5): mod 1 bilyeler, 2 su çekilir, 3 yağ katmanı, 4 metal blok
  const dsCiz = (v, f, mod) => {
    const s = f.svg(300, 236);
    const yb = 200, H = 160, N = 5 * v.n, dy = H / N, w = 56;
    const cyl = (x0, j, cap, extra) => {
      const yl = yb - j * dy;
      if (!(mod === 3 && extra === "yag")) s.add(f.rect(x0, yl, w, yb - yl, "liq"), f.line(x0, yl, x0 + w, yl, "liq-edge"));
      s.add(f.polyline([[x0, yb - H - 12], [x0, yb + 6], [x0 + w, yb + 6], [x0 + w, yb - H - 12]]));
      for (let i = 0; i <= N; i++) {
        const y = yb - i * dy, major = i % v.n === 0;
        s.add(f.line(x0, y, x0 + (major ? 16 : 8), y, "thin"));
        if (major) s.add(f.text(x0 - 5, y, f.n((i / v.n) * v.M), { a: "end", size: 10, cls: "mut" }));
      }
      s.add(f.text(x0 + w / 2, yb + 20, cap, { size: 11 }), f.text(x0 + w + 4, yb - H - 12, "mL", { a: "start", size: 10, cls: "mut" }));
    };
    const x1 = 58, x2 = 196;
    if (mod === 3) { // 1. durum: yalnız su; 2. durum: suyun üstünde yağ katmanı
      cyl(x1, v.j1, f.t({ tr: "yalnız su", en: "water only", de: "nur Wasser" }));
      const xx = x2, yw = yb - v.j1 * dy, yo = yb - v.j2 * dy;
      s.add(f.rect(xx, yw, w, yb - yw, "liq"), f.rect(xx, yo, w, yw - yo, "obj"), f.line(xx, yo, xx + w, yo, "liq-edge"), f.line(xx, yw, xx + w, yw, "dash"), f.text(xx + w + 4, (yw + yo) / 2, f.t({ tr: "yağ", en: "oil", de: "Öl" }), { a: "start", size: 10, cls: "mut", halo: true }));
      cyl(x2, 0, f.t({ tr: "su + yağ", en: "water + oil", de: "Wasser + Öl" }), "yag");
      return s;
    }
    cyl(x1, v.j1, f.t({ tr: "1. durum", en: "Case 1", de: "Fall 1" }));
    cyl(x2, v.j2, f.t({ tr: "2. durum", en: "Case 2", de: "Fall 2" }));
    const yl2 = yb - v.j2 * dy;
    if (mod === 1) { // bilyeler dipte
      for (let i = 0; i < v.nb; i++) s.add(f.circle(x2 + 12 + i * (v.nb > 3 ? 10 : 14) , yb - 5, 5, "obj"));
      s.add(f.text(x2 + w + 4, yb - 20, f.t({ tr: v.nb + " bilye", en: v.nb + " marbles", de: v.nb + " Murmeln" }), { a: "start", size: 10, cls: "mut", halo: true }));
    } else if (mod === 2) { // su çekildi: eski seviye kesikli, ok aşağı
      const yl1 = yb - v.j1 * dy;
      s.add(f.line(x2, yl1, x2 + w, yl1, "dash"), f.arrow(x2 + w / 2, yl1 + 2, x2 + w / 2, yl2 - 2, "ln", 6));
      s.add(f.text(x2 + w / 2, yl1 - 7, f.t({ tr: "çekilen su", en: "drawn off", de: "entnommen" }), { size: 10, cls: "mut", halo: true }));
    } else if (mod === 4) { // ipe asılı metal blok
      s.add(f.line(x2 + 28, yb - H - 24, x2 + 28, yb - 24, "thin"), f.rect(x2 + 16, yb - 24, 24, 22, "obj"));
      s.add(f.text(x2 + w + 4, yb - 14, f.t({ tr: "metal blok", en: "metal block", de: "Metallblock" }), { a: "start", size: 10, cls: "mut", halo: true }));
    }
    return s;
  };
  add({
    id: "fiz9-bilim-dereceli-silindir-tas", level: 2,
    vars: {
      c: { min: 1, max: 8 },
      M: "pick(c, 10, 10, 20, 20, 50, 50, 100, 100)",   // numaralı çizgiler arası (mL)
      n: "pick(c, 5, 2, 4, 5, 5, 2, 4, 5)",             // aradaki bölme sayısı
      u: "M / n",                                       // bölme değeri (mL)
      j1: { min: 3, max: 14 }, dj: { min: 2, max: 8 },
      j2: "j1 + dj",
      V1: "j1 * u", V2: "j2 * u", Vt: "V2 - V1",
      d1: "V2",                                         // son okuma taşın hacmi sanıldı
      d2: "dj",                                         // her bölme 1 mL sayıldı
      d3: "Vt + u",                                     // bir bölme fazla sayıldı
      d4: "dj * M / (n - 1)",                           // M, ara çizgi sayısına bölündü
    },
    where: ["j1 >= n", "j2 <= 5 * n - 1", ...distinct(["Vt", "d1", "d2", "d3", "d4"], 0)],
    answer: "Vt", decimals: 0, unit: "cm³",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir öğrenci, düzgün biçimi olmayan küçük bir taşın hacmini ölçmek için dereceli silindire bir miktar su koyuyor (1. durum), sonra taşı ipe bağlayıp suya tamamen batırıyor (2. durum). Silindirin ölçeği ve su seviyeleri şekildeki gibidir. Buna göre taşın hacmi kaç cm³'tür? (1 mL = 1 cm³)",
      "To measure the volume of a small irregular stone, a student puts some water into a measuring cylinder (case 1), then ties the stone to a thread and lowers it completely into the water (case 2). The scale of the cylinder and the water levels are shown in the figure. What is the volume of the stone, in cm³? (1 mL = 1 cm³)",
      "Um das Volumen eines kleinen, unregelmäßig geformten Steins zu messen, füllt eine Schülerin etwas Wasser in einen Messzylinder (Fall 1), bindet dann den Stein an einen Faden und taucht ihn vollständig ins Wasser (Fall 2). Die Skala des Zylinders und die Wasserstände sind abgebildet. Wie groß ist das Volumen des Steins in cm³? (1 mL = 1 cm³)",
    ),
    figure: (v, f) => {
      const s = f.svg(300, 236);
      const yb = 200, H = 160, N = 5 * v.n, dy = H / N;
      const cyl = (x0, j, stone, cap) => {
        const w = 56, yl = yb - j * dy;
        s.add(f.rect(x0, yl, w, yb - yl, "liq"), f.line(x0, yl, x0 + w, yl, "liq-edge"),
          f.polyline([[x0, yb - H - 12], [x0, yb + 6], [x0 + w, yb + 6], [x0 + w, yb - H - 12]]));
        for (let i = 0; i <= N; i++) {
          const y = yb - i * dy, major = i % v.n === 0;
          s.add(f.line(x0, y, x0 + (major ? 16 : 8), y, "thin"));
          if (major) s.add(f.text(x0 - 5, y, f.n((i / v.n) * v.M), { a: "end", size: 10, cls: "mut" }));
        }
        if (stone) s.add(f.line(x0 + 36, yb - H - 24, x0 + 36, yb - 12, "thin"), f.circle(x0 + 36, yb - 7, 7));
        s.add(f.text(x0 + w / 2, yb + 20, cap, { size: 11 }), f.text(x0 + w + 4, yb - H - 12, "mL", { a: "start", size: 10, cls: "mut" }));
      };
      cyl(58, v.j1, false, f.t({ tr: "1. durum", en: "Case 1", de: "Fall 1" }));
      cyl(196, v.j2, true, f.t({ tr: "2. durum", en: "Case 2", de: "Fall 2" }));
      return s;
    },
    // Kurgular: düzensiz taş (özgün), bilyelerden birinin hacmi, çekilen su hacmi, yağ katmanı hacmi, metal bloğun özkütlesi
    scenarios: [
      {},
      { figure: (v, f) => dsCiz(v, f, 1),
        vars: { c: { min: 1, max: 8 },
        M: "pick(c, 10, 10, 20, 20, 50, 50, 100, 100)", n: "pick(c, 5, 2, 4, 5, 5, 2, 4, 5)", u: "M / n",
          j1: { min: 3, max: 14 }, dj: { min: 2, max: 8 }, j2: "j1 + dj", nb: { values: [2, 3, 4, 5] },
          V1: "j1 * u", V2: "j2 * u", Vt: "V2 - V1", Vb: "Vt / nb",
          d1: "Vt", d2: "V2 / nb", d3: "Vb + u", d4: "dj / nb" },
        where: ["j1 >= n", "j2 <= 5 * n - 1", "round(Vt * 10) % round(nb * 10) == 0", ...distinct(["Vb", "d1", "d2", "d3", "d4"], 1)],
        answer: "Vb", decimals: 1, unit: "cm³", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci, birbirinin aynı {nb} küçük cam bilyenin hacmini bulmak istiyor. Dereceli silindire bir miktar su koyuyor (1. durum), sonra bilyelerin hepsini suya bırakıyor (2. durum). Silindirin ölçeği ve su seviyeleri şekildeki gibidir. Buna göre bilyelerden birinin hacmi kaç cm³'tür? (1 mL = 1 cm³)",
          "A student wants to find the volume of {nb} identical small glass marbles. She puts some water into a measuring cylinder (case 1), then drops all the marbles into the water (case 2). The scale of the cylinder and the water levels are shown in the figure. What is the volume of one marble, in cm³? (1 mL = 1 cm³)",
          "Eine Schülerin möchte das Volumen von {nb} gleichen kleinen Glasmurmeln bestimmen. Sie füllt etwas Wasser in einen Messzylinder (Fall 1) und lässt dann alle Murmeln ins Wasser fallen (Fall 2). Die Skala des Zylinders und die Wasserstände sind abgebildet. Wie groß ist das Volumen einer Murmel in cm³? (1 mL = 1 cm³)"),
        steps: { tr: ["Bölme değeri: iki numaralı çizgi arası {M} mL, arada {n} bölme var → her bölme {u} mL.", "V<sub>1</sub> = {j1} · {u} = {V1} mL; V<sub>2</sub> = {j2} · {u} = {V2} mL.", "Bilyelerin toplam hacmi V<sub>2</sub> − V<sub>1</sub> = {Vt} mL = {Vt} cm³; bir bilye: {Vt} / {nb} = {Vb:1} cm³."],
          en: ["Scale division: {M} mL between numbered lines with {n} divisions → each division is {u} mL.", "V<sub>1</sub> = {j1} · {u} = {V1} mL; V<sub>2</sub> = {j2} · {u} = {V2} mL.", "Total volume of the marbles V<sub>2</sub> − V<sub>1</sub> = {Vt} mL = {Vt} cm³; one marble: {Vt} / {nb} = {Vb:1} cm³."],
          de: ["Skalenteilung: {M} mL zwischen nummerierten Strichen mit {n} Teilen → ein Teil ist {u} mL.", "V<sub>1</sub> = {j1} · {u} = {V1} mL; V<sub>2</sub> = {j2} · {u} = {V2} mL.", "Gesamtvolumen der Murmeln V<sub>2</sub> − V<sub>1</sub> = {Vt} mL = {Vt} cm³; eine Murmel: {Vt} / {nb} = {Vb:1} cm³."] } },
      { figure: (v, f) => dsCiz(v, f, 2),
        vars: { c: { min: 1, max: 8 },
        M: "pick(c, 10, 10, 20, 20, 50, 50, 100, 100)", n: "pick(c, 5, 2, 4, 5, 5, 2, 4, 5)", u: "M / n",
          j1: { min: 8, max: 24 }, dj: { min: 2, max: 8 }, j2: "j1 - dj",
          V1: "j1 * u", V2: "j2 * u", Vt: "V1 - V2",
          d1: "V2", d2: "dj", d3: "Vt + u", d4: "V1" },
        where: ["j1 <= 5 * n - 1", "j2 >= n", ...distinct(["Vt", "d1", "d2", "d3", "d4"], 0)],
        answer: "Vt", decimals: 0, unit: "mL", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kimya laboratuvarında dereceli silindirdeki suyun bir kısmı pipetle çekiliyor. Çekilmeden önceki (1. durum) ve çekildikten sonraki (2. durum) su seviyeleri şekilde gösterilmiştir. Buna göre pipetle çekilen suyun hacmi kaç mL'dir?",
          "In a chemistry lab, some of the water in a measuring cylinder is drawn off with a pipette. The water levels before (case 1) and after (case 2) drawing are shown in the figure. What is the volume of water drawn off, in mL?",
          "In einem Chemielabor wird ein Teil des Wassers in einem Messzylinder mit einer Pipette entnommen. Die Wasserstände vor (Fall 1) und nach (Fall 2) der Entnahme sind abgebildet. Wie groß ist das Volumen des entnommenen Wassers in mL?"),
        steps: { tr: ["Bölme değeri: iki numaralı çizgi arası {M} mL, arada {n} bölme var → her bölme {u} mL.", "1. durum: {j1} bölme → {V1} mL. 2. durum: {j2} bölme → {V2} mL.", "Çekilen su: {V1} − {V2} = {Vt} mL. (Sık hatalar: son okumayı hacim sanmak; her bölmeyi 1 mL saymak.)"],
          en: ["Scale division: {M} mL between numbered lines with {n} divisions → each division is {u} mL.", "Case 1: {j1} divisions → {V1} mL. Case 2: {j2} divisions → {V2} mL.", "Water drawn off: {V1} − {V2} = {Vt} mL. (Common mistakes: taking the last reading as the volume; counting each division as 1 mL.)"],
          de: ["Skalenteilung: {M} mL zwischen nummerierten Strichen mit {n} Teilen → ein Teil ist {u} mL.", "Fall 1: {j1} Teile → {V1} mL. Fall 2: {j2} Teile → {V2} mL.", "Entnommenes Wasser: {V1} − {V2} = {Vt} mL. (Häufige Fehler: den letzten Wert als Volumen nehmen; jeden Teil als 1 mL zählen.)"] } },
      { figure: (v, f) => dsCiz(v, f, 3),
        vars: { c: { min: 1, max: 8 },
        M: "pick(c, 10, 10, 20, 20, 50, 50, 100, 100)", n: "pick(c, 5, 2, 4, 5, 5, 2, 4, 5)", u: "M / n",
          j1: { min: 3, max: 14 }, dj: { min: 2, max: 8 }, j2: "j1 + dj",
          V1: "j1 * u", V2: "j2 * u", Vt: "V2 - V1",
          d1: "V2", d2: "dj", d3: "Vt + u", d4: "V1" },
        where: ["j1 >= n", "j2 <= 5 * n - 1", ...distinct(["Vt", "d1", "d2", "d3", "d4"], 0)],
        answer: "Vt", decimals: 0, unit: "cm³", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci, dereceli silindirdeki suyun üzerine yağ ekliyor. Yağ suyla karışmadan su üzerinde bir katman oluşturuyor. Yağ eklenmeden önceki ve sonraki seviyeler şekilde gösterilmiştir. Buna göre eklenen yağın hacmi kaç cm³'tür? (1 mL = 1 cm³)",
          "A student adds oil onto the water in a measuring cylinder. The oil does not mix with the water but forms a layer on top of it. The levels before and after adding the oil are shown in the figure. What is the volume of the oil added, in cm³? (1 mL = 1 cm³)",
          "Eine Schülerin gibt Öl auf das Wasser in einem Messzylinder. Das Öl vermischt sich nicht mit dem Wasser, sondern bildet darüber eine Schicht. Die Stände vor und nach der Ölzugabe sind abgebildet. Wie groß ist das Volumen des zugegebenen Öls in cm³? (1 mL = 1 cm³)"),
        steps: { tr: ["Bölme değeri: iki numaralı çizgi arası {M} mL, arada {n} bölme var → her bölme {u} mL.", "Su: {j1} bölme → {V1} mL. Su + yağ: {j2} bölme → {V2} mL.", "Yağın hacmi: {V2} − {V1} = {Vt} mL = {Vt} cm³. (Sık hata: toplam okumayı yağın hacmi sanmak.)"],
          en: ["Scale division: {M} mL between numbered lines with {n} divisions → each division is {u} mL.", "Water: {j1} divisions → {V1} mL. Water + oil: {j2} divisions → {V2} mL.", "Volume of oil: {V2} − {V1} = {Vt} mL = {Vt} cm³. (Common mistake: taking the total reading as the oil volume.)"],
          de: ["Skalenteilung: {M} mL zwischen nummerierten Strichen mit {n} Teilen → ein Teil ist {u} mL.", "Wasser: {j1} Teile → {V1} mL. Wasser + Öl: {j2} Teile → {V2} mL.", "Ölvolumen: {V2} − {V1} = {Vt} mL = {Vt} cm³. (Häufiger Fehler: den Gesamtwert als Ölvolumen nehmen.)"] } },
      { figure: (v, f) => dsCiz(v, f, 4),
        vars: { c: { min: 1, max: 8 },
        M: "pick(c, 10, 10, 20, 20, 50, 50, 100, 100)", n: "pick(c, 5, 2, 4, 5, 5, 2, 4, 5)", u: "M / n",
          j1: { min: 3, max: 14 }, dj: { min: 2, max: 8 }, j2: "j1 + dj", r: { min: 1, max: 4 }, rho: "pick(r, 2.5, 2.7, 7.8, 8.9)",
          V1: "j1 * u", V2: "j2 * u", Vt: "V2 - V1", m: "Vt * rho",
          d1: "m / V2", d2: "Vt / m", d3: "m / (Vt + u)", d4: "m * Vt / 100" },
        where: ["j1 >= n", "j2 <= 5 * n - 1", ...distinct(["rho", "d1", "d2", "d3", "d4"], 1)],
        answer: "rho", decimals: 1, unit: "g/cm³", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci, kütlesi {m} g olan metal bir bloğun özkütlesini bulmak istiyor. Dereceli silindire su koyup (1. durum) bloğu ipe bağlayarak suya tamamen batırıyor (2. durum). Silindirin ölçeği ve su seviyeleri şekildeki gibidir. Buna göre bloğun özkütlesi kaç g/cm³'tür? (1 mL = 1 cm³)",
          "A student wants to find the density of a metal block of mass {m} g. She puts water into a measuring cylinder (case 1) and lowers the block, tied to a thread, completely into the water (case 2). The scale of the cylinder and the water levels are shown in the figure. What is the density of the block, in g/cm³? (1 mL = 1 cm³)",
          "Eine Schülerin möchte die Dichte eines Metallblocks der Masse {m} g bestimmen. Sie füllt Wasser in einen Messzylinder (Fall 1) und taucht den an einem Faden hängenden Block vollständig ein (Fall 2). Die Skala des Zylinders und die Wasserstände sind abgebildet. Wie groß ist die Dichte des Blocks in g/cm³? (1 mL = 1 cm³)"),
        steps: { tr: ["Bölme değeri: iki numaralı çizgi arası {M} mL, arada {n} bölme var → her bölme {u} mL.", "V<sub>1</sub> = {V1} mL, V<sub>2</sub> = {V2} mL → bloğun hacmi {Vt} mL = {Vt} cm³.", "Özkütle = kütle / hacim = {m} / {Vt} = {rho:1} g/cm³. (Sık hata: son okumayı bloğun hacmi sanmak: {m} / {V2}.)"],
          en: ["Scale division: {M} mL between numbered lines with {n} divisions → each division is {u} mL.", "V<sub>1</sub> = {V1} mL, V<sub>2</sub> = {V2} mL → the block's volume is {Vt} mL = {Vt} cm³.", "Density = mass / volume = {m} / {Vt} = {rho:1} g/cm³. (Common mistake: taking the last reading as the block's volume: {m} / {V2}.)"],
          de: ["Skalenteilung: {M} mL zwischen nummerierten Strichen mit {n} Teilen → ein Teil ist {u} mL.", "V<sub>1</sub> = {V1} mL, V<sub>2</sub> = {V2} mL → Volumen des Blocks {Vt} mL = {Vt} cm³.", "Dichte = Masse / Volumen = {m} / {Vt} = {rho:1} g/cm³. (Häufiger Fehler: den letzten Wert als Blockvolumen nehmen: {m} / {V2}.)"] } },
    ],
  });

  // ---------- 3) Temel/türetilmiş, skaler/vektörel, SI birimi (yargı, FİZ.9.2.1–9.2.2) ----------
  // Her yuva 8 büyüklükten birini seçer; tB/tV/... gerçek değer, lB/lV/... yanılgılı öğrencinin kararıdır
  // (ağırlığı temel, sıcaklığı/ışık şiddetini/madde miktarını türetilmiş, sürati/basıncı/akımı vektörel,
  // ağırlığı skaler sanmak; °C, g, atm, cal ve cm'yi SI birimi sanmak).
  const Q1 = {
    tr: ["Kütle", "Ağırlık", "Sıcaklık", "Işık şiddeti", "Elektrik yükü", "Hız", "Madde miktarı", "Hacim"],
    en: ["Mass", "Weight", "Temperature", "Luminous intensity", "Electric charge", "Velocity", "Amount of substance", "Volume"],
    de: ["Die Masse", "Die Gewichtskraft", "Die Temperatur", "Die Lichtstärke", "Die elektrische Ladung", "Die Geschwindigkeit", "Die Stoffmenge", "Das Volumen"],
  };
  const Q2 = {
    tr: ["Yer değiştirme", "Sürat", "Basınç", "Elektrik akımı", "İvme", "Enerji", "Ağırlık", "Alınan yol"],
    en: ["Displacement", "Speed", "Pressure", "Electric current", "Acceleration", "Energy", "Weight", "Distance travelled"],
    de: ["Die Verschiebung", "Der Geschwindigkeitsbetrag (Tempo)", "Der Druck", "Die elektrische Stromstärke", "Die Beschleunigung", "Die Energie", "Die Gewichtskraft", "Die zurückgelegte Strecke"],
  };
  const Q3 = {
    tr: ["Sıcaklık", "Kütle", "Kuvvet", "Basınç", "Enerji", "Güç", "Zaman", "Uzunluk"],
    en: ["temperature", "mass", "force", "pressure", "energy", "power", "time", "length"],
    de: ["die Temperatur", "die Masse", "die Kraft", "der Druck", "die Energie", "die Leistung", "die Zeit", "die Länge"],
  };
  const U3 = { ok: ["K", "kg", "N", "Pa", "J", "W", "s", "m"], bad: ["°C", "g", "kg", "atm", "cal", "J", "min", "cm"] };
  const U3tr = { ok: U3.ok, bad: ["°C", "g", "kg", "atm", "cal", "J", "dk", "cm"] };
  // Nicelik/birim yargısı kurguları (kurgu 2-5): mekanik, elektrik, ısı ve madde, ışık ve dalga büyüklükleri.
  // q1: [tr, en, de, temel mi (tB), yanılgılı karar (lB)]; q2: [tr, en, de, vektörel mi (tV), yanılgılı karar (lV)];
  // q3: [tr, en, de, SI birimi, yanlış birim (tr), yanlış birim (en/de), yanılgı yaygın mı (mU)]
  const nbTema = (th, tx) => {
    const col = (a, i) => a.map((r) => r[i]);
    const pk = (a, i) => `pick(%, ${a.map((r) => (r[i] ? 1 : 0)).join(", ")})`;
    const okU = col(th.q3, 3), badTr = col(th.q3, 4), badEn = col(th.q3, 5);
    const Q = (a, l) => col(a, l);
    return {
      vars: {
        q1: { min: 1, max: 8 }, q2: { min: 1, max: 8 }, q3: { min: 1, max: 8 },
        s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        tB: pk(th.q1, 3).replace("%", "q1"), lB: pk(th.q1, 4).replace("%", "q1"),
        tV: pk(th.q2, 3).replace("%", "q2"), lV: pk(th.q2, 4).replace("%", "q2"),
        mU: pk(th.q3, 6).replace("%", "q3"),
        t1: "s1 == tB", t2: "s2 == tV", t3: "s3",
        y1: "s1 == lB", y2: "s2 == lV", y3: "if(mU, 1 - s3, s3)",
      },
      statements: [
        { text: T(flat("q1", Q(th.q1, 0)) + " {if:s1|temel|türetilmiş} bir büyüklüktür.", flat("q1", Q(th.q1, 1)) + " is a {if:s1|base|derived} quantity.", flat("q1", Q(th.q1, 2)) + " ist eine {if:s1|Basisgröße|abgeleitete Größe}."), truth: "t1" },
        { text: T(flat("q2", Q(th.q2, 0)) + " {if:s2|vektörel|skaler} bir büyüklüktür.", flat("q2", Q(th.q2, 1)) + " is a {if:s2|vector|scalar} quantity.", flat("q2", Q(th.q2, 2)) + " ist eine {if:s2|vektorielle|skalare} Größe."), truth: "t2" },
        { text: T(flat("q3", Q(th.q3, 0)) + " büyüklüğü SI birim sisteminde " + flat("q3", okU.map((u, i) => `{if:s3|${u}|${badTr[i]}}`)) + " birimiyle ifade edilir.",
            "In the SI system, " + flat("q3", Q(th.q3, 1)) + " is expressed in the unit " + flat("q3", okU.map((u, i) => `{if:s3|${u}|${badEn[i]}}`)) + ".",
            "Im SI-Einheitensystem wird " + flat("q3", Q(th.q3, 2)) + " in der Einheit " + flat("q3", okU.map((u, i) => `{if:s3|${u}|${badEn[i]}}`)) + " angegeben."), truth: "t3" },
      ],
      text: tx,
      steps: {
        tr: ["SI'da 7 temel büyüklük vardır: uzunluk, kütle, zaman, elektrik akımı, sıcaklık, madde miktarı ve ışık şiddeti. Diğerleri bunlardan türetilir.",
          "I. " + flat("q1", Q(th.q1, 0)) + " {if:tB|temel|türetilmiş} bir büyüklüktür → I. yargı {if:t1|doğru|yanlış}.",
          "II. Yönü olan ve vektörlerle toplanan büyüklükler vektöreldir; yönü olmayanlar ya da vektör kuralıyla toplanmayanlar skalerdir. " + flat("q2", Q(th.q2, 0)) + " {if:tV|vektörel|skaler} bir büyüklüktür → II. yargı {if:t2|doğru|yanlış}.",
          "III. SI birim sisteminde " + flat("q3", Q(th.q3, 0).map((x) => x.toLocaleLowerCase("tr"))) + " birimi: " + flat("q3", okU) + "{if:s3||; yargıdaki " + flat("q3", badTr) + " SI birimi değildir}" + " → III. yargı {if:t3|doğru|yanlış}."],
        en: ["The SI has 7 base quantities: length, mass, time, electric current, temperature, amount of substance and luminous intensity. All others are derived from them.",
          "I. " + flat("q1", Q(th.q1, 1)) + " is a {if:tB|base|derived} quantity → statement I is {if:t1|true|false}.",
          "II. Quantities with a direction that add like vectors are vector quantities; those without a direction, or that do not add like vectors, are scalars. " + flat("q2", Q(th.q2, 1)) + " is a {if:tV|vector|scalar} quantity → statement II is {if:t2|true|false}.",
          "III. The SI unit of " + flat("q3", Q(th.q3, 1)) + " is " + flat("q3", okU) + "{if:s3||; the unit " + flat("q3", badEn) + " in the statement is not an SI unit}" + " → statement III is {if:t3|true|false}."],
        de: ["Das SI hat 7 Basisgrößen: Länge, Masse, Zeit, elektrische Stromstärke, Temperatur, Stoffmenge und Lichtstärke. Alle anderen sind daraus abgeleitet.",
          "I. " + flat("q1", Q(th.q1, 2)) + " ist eine {if:tB|Basisgröße|abgeleitete Größe} → Aussage I ist {if:t1|richtig|falsch}.",
          "II. Größen mit Richtung, die sich wie Vektoren addieren, sind vektoriell; Größen ohne Richtung oder ohne Vektoraddition sind skalar. " + flat("q2", Q(th.q2, 2)) + " ist {if:tV|vektoriell|skalar} → Aussage II ist {if:t2|richtig|falsch}.",
          "III. Die SI-Einheit von " + flat("q3", Q(th.q3, 2)) + " ist " + flat("q3", okU) + "{if:s3||; die Einheit " + flat("q3", badEn) + " in der Aussage ist keine SI-Einheit}" + " → Aussage III ist {if:t3|richtig|falsch}."],
      },
    };
  };
  const NB_MEK = { q1: [["Uzunluk", "Length", "Die Länge", 1, 1], ["Kuvvet", "Force", "Die Kraft", 0, 1], ["Zaman", "Time", "Die Zeit", 1, 1], ["Enerji", "Energy", "Die Energie", 0, 1], ["Hız", "Velocity", "Die Geschwindigkeit", 0, 1], ["Kütle", "Mass", "Die Masse", 1, 0], ["Basınç", "Pressure", "Der Druck", 0, 1], ["Güç", "Power", "Die Leistung", 0, 0]],
    q2: [["Kuvvet", "Force", "Die Kraft", 1, 1], ["Güç", "Power", "Die Leistung", 0, 1], ["Momentum", "Momentum", "Der Impuls", 1, 0], ["Sürat", "Speed", "Das Tempo", 0, 1], ["Yer değiştirme", "Displacement", "Die Verschiebung", 1, 1], ["Zaman", "Time", "Die Zeit", 0, 0], ["İvme", "Acceleration", "Die Beschleunigung", 1, 0], ["İş", "Work", "Die Arbeit", 0, 1]],
    q3: [["Kuvvet", "force", "die Kraft", "N", "kg", "kg", 0], ["Basınç", "pressure", "der Druck", "Pa", "atm", "atm", 1], ["Enerji", "energy", "die Energie", "J", "cal", "cal", 1], ["Güç", "power", "die Leistung", "W", "J", "J", 0], ["Kütle", "mass", "die Masse", "kg", "g", "g", 1], ["Hız", "velocity", "die Geschwindigkeit", "m/s", "km/sa", "km/h", 1], ["Uzunluk", "length", "die Länge", "m", "cm", "cm", 1], ["Zaman", "time", "die Zeit", "s", "dk", "min", 0]] };
  const NB_ELK = { q1: [["Elektrik akımı", "Electric current", "Die elektrische Stromstärke", 1, 0], ["Elektrik yükü", "Electric charge", "Die elektrische Ladung", 0, 1], ["Gerilim", "Voltage", "Die Spannung", 0, 1], ["Direnç", "Resistance", "Der Widerstand", 0, 1], ["Kütle", "Mass", "Die Masse", 1, 0], ["Güç", "Power", "Die Leistung", 0, 1], ["Sığa", "Capacitance", "Die Kapazität", 0, 1], ["Madde miktarı", "Amount of substance", "Die Stoffmenge", 1, 0]],
    q2: [["Elektrik alan şiddeti", "Electric field strength", "Die elektrische Feldstärke", 1, 0], ["Elektrik akımı", "Electric current", "Die elektrische Stromstärke", 0, 1], ["Gerilim", "Voltage", "Die Spannung", 0, 1], ["Manyetik alan şiddeti", "Magnetic field strength", "Die magnetische Flussdichte", 1, 0], ["Elektrik yükü", "Electric charge", "Die elektrische Ladung", 0, 1], ["Elektriksel güç", "Electric power", "Die elektrische Leistung", 0, 1], ["Elektriksel kuvvet", "Electric force", "Die elektrische Kraft", 1, 0], ["Direnç", "Resistance", "Der Widerstand", 0, 1]],
    q3: [["Elektrik akımı", "electric current", "die Stromstärke", "A", "mA", "mA", 1], ["Elektrik yükü", "electric charge", "die elektrische Ladung", "C", "mAh", "mAh", 1], ["Gerilim", "voltage", "die Spannung", "V", "mV", "mV", 0], ["Direnç", "resistance", "der Widerstand", "Ω", "kΩ", "kΩ", 0], ["Güç", "power", "die Leistung", "W", "kW", "kW", 1], ["Enerji", "energy", "die Energie", "J", "kWh", "kWh", 1], ["Sığa", "capacitance", "die Kapazität", "F", "μF", "μF", 0], ["Frekans", "frequency", "die Frequenz", "Hz", "kHz", "kHz", 0]] };
  const NB_ISI = { q1: [["Sıcaklık", "Temperature", "Die Temperatur", 1, 0], ["Isı", "Heat", "Die Wärme", 0, 1], ["Özısı", "Specific heat capacity", "Die spezifische Wärmekapazität", 0, 1], ["Madde miktarı", "Amount of substance", "Die Stoffmenge", 1, 0], ["Hacim", "Volume", "Das Volumen", 0, 1], ["Özkütle", "Density", "Die Dichte", 0, 1], ["Kütle", "Mass", "Die Masse", 1, 0], ["Basınç", "Pressure", "Der Druck", 0, 1]],
    q2: [["Isı", "Heat", "Die Wärme", 0, 1], ["Sıcaklık", "Temperature", "Die Temperatur", 0, 1], ["Özkütle", "Density", "Die Dichte", 0, 1], ["Hacim", "Volume", "Das Volumen", 0, 1], ["Basınç", "Pressure", "Der Druck", 0, 1], ["Ağırlık", "Weight", "Die Gewichtskraft", 1, 0], ["Kuvvet", "Force", "Die Kraft", 1, 0], ["Kütle", "Mass", "Die Masse", 0, 1]],
    q3: [["Sıcaklık", "temperature", "die Temperatur", "K", "°C", "°C", 1], ["Isı", "heat", "die Wärme", "J", "cal", "cal", 1], ["Madde miktarı", "amount of substance", "die Stoffmenge", "mol", "g", "g", 1], ["Kütle", "mass", "die Masse", "kg", "ton", "t", 1], ["Hacim", "volume", "das Volumen", "m³", "L", "L", 1], ["Özkütle", "density", "die Dichte", "kg/m³", "g/cm³", "g/cm³", 1], ["Basınç", "pressure", "der Druck", "Pa", "atm", "atm", 1], ["Isıl güç", "thermal power", "die Wärmeleistung", "W", "J", "J", 0]] };
  const NB_DALGA = { q1: [["Işık şiddeti", "Luminous intensity", "Die Lichtstärke", 1, 0], ["Frekans", "Frequency", "Die Frequenz", 0, 1], ["Hız", "Velocity", "Die Geschwindigkeit", 0, 1], ["Zaman", "Time", "Die Zeit", 1, 0], ["Uzunluk", "Length", "Die Länge", 1, 0], ["Güç", "Power", "Die Leistung", 0, 1], ["Aydınlanma şiddeti", "Illuminance", "Die Beleuchtungsstärke", 0, 1], ["Sıcaklık", "Temperature", "Die Temperatur", 1, 0]],
    q2: [["Hız", "Velocity", "Die Geschwindigkeit", 1, 0], ["Frekans", "Frequency", "Die Frequenz", 0, 1], ["Güç", "Power", "Die Leistung", 0, 1], ["Yer değiştirme", "Displacement", "Die Verschiebung", 1, 0], ["Zaman", "Time", "Die Zeit", 0, 0], ["Işık şiddeti", "Luminous intensity", "Die Lichtstärke", 0, 1], ["İvme", "Acceleration", "Die Beschleunigung", 1, 0], ["Enerji", "Energy", "Die Energie", 0, 1]],
    q3: [["Işık şiddeti", "luminous intensity", "die Lichtstärke", "cd", "lm", "lm", 1], ["Frekans", "frequency", "die Frequenz", "Hz", "dev/dk", "rpm", 1], ["Zaman", "time", "die Zeit", "s", "sa", "h", 1], ["Uzunluk", "length", "die Länge", "m", "inç", "inch", 1], ["Güç", "power", "die Leistung", "W", "beygir gücü", "hp", 1], ["Hız", "velocity", "die Geschwindigkeit", "m/s", "km/sa", "km/h", 1], ["Dalga boyu", "wavelength", "die Wellenlänge", "m", "nm", "nm", 0], ["Enerji", "energy", "die Energie", "J", "eV", "eV", 0]] };
  add({
    id: "fiz9-bilim-nicelik-birim-yargi", level: 3,
    vars: {
      q1: { min: 1, max: 8 }, q2: { min: 1, max: 8 }, q3: { min: 1, max: 8 },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      tB: "pick(q1, 1, 0, 1, 1, 0, 0, 1, 0)", lB: "pick(q1, 1, 1, 0, 0, 1, 0, 0, 1)",   // temel mi?
      tV: "pick(q2, 1, 0, 0, 0, 1, 0, 1, 0)", lV: "pick(q2, 1, 1, 1, 1, 1, 0, 0, 0)",   // vektörel mi?
      mU: "pick(q3, 1, 1, 0, 1, 1, 0, 0, 1)",                                          // yanlış birim yaygın bir yanılgı mı?
      t1: "s1 == tB", t2: "s2 == tV", t3: "s3",
      y1: "s1 == lB", y2: "s2 == lV", y3: "if(mU, 1 - s3, s3)",
    },
    statements: [
      { text: T(flat("q1", Q1.tr) + " {if:s1|temel|türetilmiş} bir büyüklüktür.", flat("q1", Q1.en) + " is a {if:s1|base|derived} quantity.", flat("q1", Q1.de) + " ist eine {if:s1|Basisgröße|abgeleitete Größe}."), truth: "t1" },
      { text: T(flat("q2", Q2.tr) + " {if:s2|vektörel|skaler} bir büyüklüktür.", flat("q2", Q2.en) + " is a {if:s2|vector|scalar} quantity.", flat("q2", Q2.de) + " ist eine {if:s2|vektorielle|skalare} Größe."), truth: "t2" },
      { text: T(flat("q3", Q3.tr) + " büyüklüğü SI birim sisteminde " + flat("q3", U3tr.ok.map((u, i) => `{if:s3|${u}|${U3tr.bad[i]}}`)) + " birimiyle ifade edilir.",
          "In the SI system, " + flat("q3", Q3.en) + " is expressed in the unit " + flat("q3", U3.ok.map((u, i) => `{if:s3|${u}|${U3.bad[i]}}`)) + ".",
          "Im SI-Einheitensystem wird " + flat("q3", Q3.de) + " in der Einheit " + flat("q3", U3.ok.map((u, i) => `{if:s3|${u}|${U3.bad[i]}}`)) + " angegeben."), truth: "t3" },
    ],
    lures: [["y1", "y2", "y3"]],
    text: T("SI birim sistemi ve fiziksel büyüklüklerle ilgili,", "Concerning the SI system and physical quantities, consider the following statements.", "Zum SI-Einheitensystem und zu physikalischen Größen:"),
    // Kurgular: genel büyüklükler (özgün), mekanik, elektrik, ısı ve madde, ışık ve dalga çalışma kâğıdı
    scenarios: [
      {},
      nbTema(NB_MEK, T("Bir fizik öğretmeninin mekanik büyüklüklerle ilgili hazırladığı çalışma kâğıdında şu yargılar yer alıyor:", "A physics teacher's worksheet on mechanical quantities contains the following statements:", "Auf dem Arbeitsblatt einer Physiklehrerin zu mechanischen Größen stehen die folgenden Aussagen:")),
      nbTema(NB_ELK, T("Elektrik büyüklükleri konusunu çalışan bir öğrencinin özet kartında şu yargılar yazıyor:", "The summary card of a student revising electrical quantities contains the following statements:", "Auf der Zusammenfassungskarte einer Schülerin, die elektrische Größen wiederholt, stehen die folgenden Aussagen:")),
      nbTema(NB_ISI, T("Isı ve madde konusuyla ilgili bir deney föyünün sonunda şu yargılar veriliyor:", "At the end of a worksheet on heat and matter, the following statements are given:", "Am Ende eines Versuchsblatts zu Wärme und Materie stehen die folgenden Aussagen:")),
      nbTema(NB_DALGA, T("Işık ve dalgalar ünitesi için hazırlanan bir tekrar testinde şu yargılar yer alıyor:", "A revision test for the unit on light and waves contains the following statements:", "In einem Wiederholungstest zur Einheit Licht und Wellen stehen die folgenden Aussagen:")),
    ],
  });

  // ---------- 4) Farklı birimlerle verilen değerlerin sıralanması (FİZ.9.2.1) ----------
  // Yanılgılar: yalnız sayılara bakmak; yalnız birimin büyüklüğüne bakmak.
  // Birim dönüşümü sıralaması kurguları (kd 4-7): hacim, enerji, basınç, güç; birim üçlüsü ve SI'ya çarpanlar
  const bdU = (key, u) => `{if:${key} == 1|${u[0]}|{if:${key} == 2|${u[1]}|${u[2]}}}`;
  const bdVars = (f) => ({
    p: { min: 1, max: 6 },
    uK: "pick(p, 1, 1, 2, 2, 3, 3)", uL: "pick(p, 2, 3, 1, 3, 1, 2)", uM: "pick(p, 3, 2, 3, 1, 2, 1)",
    fK: `pick(uK, ${f})`, fL: `pick(uL, ${f})`, fM: `pick(uM, ${f})`,
    vK: { values: [1200, 1500, 1800, 2400, 2700, 3000, 3600, 4500, 5400] },
    vL: { values: [1200, 1500, 1800, 2400, 2700, 3000, 3600, 4500, 5400] },
    vM: { values: [1200, 1500, 1800, 2400, 2700, 3000, 3600, 4500, 5400] },
    nK: "vK / fK", nL: "vL / fL", nM: "vM / fM", kd: { values: [4] },
  });
  const bdVals = (u) => `K = {nK} ${bdU("uK", u)}, L = {nL} ${bdU("uL", u)}, M = {nM} ${bdU("uM", u)}`;
  const bdSteps = (base, rel) => ({
    tr: [`Karşılaştırmak için hepsini aynı birime çevir (${base}: ${rel}).`, `K = {vK} ${base.split(" ")[0]}, L = {vL} ${base.split(" ")[0]}, M = {vM} ${base.split(" ")[0]}.`, "Sıralama bu değerlere göre yapılır. (Sık hatalar: yalnız yazılan sayılara ya da yalnız birimin büyüklüğüne bakmak.)"],
    en: [`To compare, convert all to the same unit (${base}: ${rel}).`, `K = {vK} ${base.split(" ")[0]}, L = {vL} ${base.split(" ")[0]}, M = {vM} ${base.split(" ")[0]}.`, "Order by these values. (Common mistakes: looking only at the written numbers or only at the size of the unit.)"],
    de: [`Zum Vergleich alles in dieselbe Einheit umrechnen (${base}: ${rel}).`, `K = {vK} ${base.split(" ")[0]}, L = {vL} ${base.split(" ")[0]}, M = {vM} ${base.split(" ")[0]}.`, "Nach diesen Werten ordnen. (Häufige Fehler: nur auf die geschriebenen Zahlen oder nur auf die Größe der Einheit achten.)"],
  });
  const bdSc = (kd, f, u, base, rel, tr, en, de) => ({
    vars: Object.assign(bdVars(f), { kd: { values: [kd] } }), steps: bdSteps(base, rel),
    text: T(tr.replace("%V", bdVals(u)), en.replace("%V", bdVals(u)), de.replace("%V", bdVals(u))),
  });
  add({
    id: "fiz9-bilim-birim-donusum-siralama", level: 1,
    vars: {
      kd: { min: 1, max: 3 },                                  // 1 uzunluk, 2 kütle, 3 süre
      p: { min: 1, max: 6 },                                   // birimlerin K, L, M'ye dağılımı
      uK: "pick(p, 1, 1, 2, 2, 3, 3)", uL: "pick(p, 2, 3, 1, 3, 1, 2)", uM: "pick(p, 3, 2, 3, 1, 2, 1)",
      // birim çarpanları (SI temel birimi cinsinden): uzunluk km, m, cm; kütle kg, g, mg (gram cinsinden); süre sa, dk, s
      fK: "pick(kd, pick(uK, 1000, 1, 0.01), pick(uK, 1000, 1, 0.001), pick(uK, 3600, 60, 1))",
      fL: "pick(kd, pick(uL, 1000, 1, 0.01), pick(uL, 1000, 1, 0.001), pick(uL, 3600, 60, 1))",
      fM: "pick(kd, pick(uM, 1000, 1, 0.01), pick(uM, 1000, 1, 0.001), pick(uM, 3600, 60, 1))",
      vK: { values: [1200, 1500, 1800, 2400, 2700, 3000, 3600, 4500, 5400] },
      vL: { values: [1200, 1500, 1800, 2400, 2700, 3000, 3600, 4500, 5400] },
      vM: { values: [1200, 1500, 1800, 2400, 2700, 3000, 3600, 4500, 5400] },
      nK: "vK / fK", nL: "vL / fL", nM: "vM / fM",            // ekranda yazan sayılar
    },
    where: [
      "vK != vL", "vL != vM", "vK != vM",
      isInt("nK * 100"), isInt("nL * 100"), isInt("nM * 100"),
      differs((x) => `v${x}`, (x) => `n${x}`),
      differs((x) => `v${x}`, (x) => `f${x}`),
    ],
    items: { K: "vK", L: "vL", M: "vM" },
    lures: [{ K: "nK", L: "nL", M: "nM" }, { K: "fK", L: "fL", M: "fM" }],
    text: (() => {
      const unit = (key, tr) => `{if:kd == 1|{if:${key} == 1|km|{if:${key} == 2|m|cm}}|}{if:kd == 2|{if:${key} == 1|kg|{if:${key} == 2|g|mg}}|}{if:kd == 3|{if:${key} == 1|${tr ? "sa" : "h"}|{if:${key} == 2|${tr ? "dk" : "min"}|s}}|}`;
      const vals = (tr) => `K = {nK} ${unit("uK", tr)}, L = {nL} ${unit("uL", tr)}, M = {nM} ${unit("uM", tr)}`;
      return T(
        "Bir öğrencinin defterine farklı birimlerle yazdığı {if:kd == 1|uzunluk|}{if:kd == 2|kütle|}{if:kd == 3|süre|} değerleri şunlardır: " + vals(true) + ". Bu değerler arasındaki büyüklük ilişkisi nedir?",
        "A student has written down the following {if:kd == 1|lengths|}{if:kd == 2|masses|}{if:kd == 3|time intervals|} in different units: " + vals(false) + ". How are these values related in size?",
        "Eine Schülerin hat folgende {if:kd == 1|Längen|}{if:kd == 2|Massen|}{if:kd == 3|Zeitspannen|} in verschiedenen Einheiten notiert: " + vals(false) + ". Wie verhalten sich diese Werte der Größe nach?",
      );
    })(),
    // Kurgular: uzunluk/kütle/süre (özgün), hacim (su deposu), enerji (pil), basınç (hava durumu), güç (cihazlar)
    scenarios: [
      {},
      bdSc(4, "1000, 1, 0.001", ["m³", "L", "mL"], "L", "1 m³ = 1000 L, 1 mL = 0,001 L",
        "Bir su dağıtım şirketinin kayıtlarında üç deponun hacimleri farklı birimlerle yazılmıştır: %V. Bu hacimler arasındaki büyüklük ilişkisi nedir?",
        "A water company's records list the volumes of three tanks in different units: %V. How are these volumes related in size?",
        "In den Unterlagen eines Wasserversorgers sind die Volumen dreier Tanks in verschiedenen Einheiten angegeben: %V. Wie verhalten sich diese Volumen der Größe nach?"),
      bdSc(5, "1000, 1, 0.001", ["kJ", "J", "mJ"], "J", "1 kJ = 1000 J, 1 mJ = 0,001 J",
        "Bir fizik laboratuvarında üç deneyde ölçülen enerjiler farklı birimlerle kaydedilmiştir: %V. Bu enerjiler arasındaki büyüklük ilişkisi nedir?",
        "In a physics laboratory the energies measured in three experiments were recorded in different units: %V. How are these energies related in size?",
        "In einem Physiklabor wurden die in drei Versuchen gemessenen Energien in verschiedenen Einheiten festgehalten: %V. Wie verhalten sich diese Energien der Größe nach?"),
      bdSc(6, "1000, 1, 100", ["kPa", "Pa", "hPa"], "Pa", "1 kPa = 1000 Pa, 1 hPa = 100 Pa",
        "Üç hava durumu istasyonu, aynı gün ölçtüğü basınçları farklı birimlerle yayımlamıştır: %V. Bu basınçlar arasındaki büyüklük ilişkisi nedir?",
        "Three weather stations published the pressures they measured on the same day in different units: %V. How are these pressures related in size?",
        "Drei Wetterstationen haben die am selben Tag gemessenen Drücke in verschiedenen Einheiten veröffentlicht: %V. Wie verhalten sich diese Drücke der Größe nach?"),
      bdSc(7, "1, 1000, 0.001", ["W", "kW", "mW"], "W", "1 kW = 1000 W, 1 mW = 0,001 W",
        "Bir elektronik mağazasında üç cihazın gücü etiketlerinde farklı birimlerle yazılıdır: %V. Bu güçler arasındaki büyüklük ilişkisi nedir?",
        "In an electronics shop the power of three devices is written on the labels in different units: %V. How are these powers related in size?",
        "In einem Elektronikgeschäft ist die Leistung dreier Geräte auf den Etiketten in verschiedenen Einheiten angegeben: %V. Wie verhalten sich diese Leistungen der Größe nach?"),
    ],
  });

  // ---------- 5) Yazılı: bilimsel araştırmada değişkenler ve fiziğin alt dalları (FİZ.9.1.2) ----------
  // sc: 1 termodinamik (çubuğun uzaması), 2 optik (mercekte görüntü uzaklığı), 3 elektromanyetizma (bobin), 4 mekanik (rampa)
  const SC = {
    ctx: {
      tr: ["Bir öğrenci grubu, metal bir çubuğun ısıtıldığında ne kadar uzadığını araştırıyor. Aynı boydaki çubukları farklı miktarlarda ısıtıp her birinin uzama miktarını ölçüyorlar.",
        "Bir öğrenci grubu, ince kenarlı bir mercekle bir mumun perdede net görüntüsünü elde ediyor. Mumun merceğe uzaklığını değiştirip her seferinde net görüntünün merceğe uzaklığını ölçüyorlar; hep aynı merceği kullanıyorlar.",
        "Bir öğrenci grubu, bir demir çivi üzerine sardıkları telden akım geçirerek elektromıknatıs yapıyor. Telin sarım sayısını değiştirip mıknatısın çekebildiği ataç sayısını sayıyorlar; devreden geçen akımı sabit tutuyorlar.",
        "Bir öğrenci grubu, bir oyuncak arabayı farklı yüksekliklerdeki bir rampadan bırakıyor ve arabanın rampadan sonra yatay zeminde aldığı yolu ölçüyor; hep aynı arabayı kullanıyorlar.",
        "Bir öğrenci grubu, Geiger–Müller sayacıyla bir radyoaktif kaynaktan gelen ışımayı ölçüyor. Kaynakla sayaç arasındaki uzaklığı değiştirip her seferinde dakikadaki sayım sayısını kaydediyorlar; hep aynı kaynağı kullanıyorlar.",
        "Bir öğrenci grubu, bir kaptaki aynı miktarda suyu ısıtıcıyla farklı sürelerde ısıtıyor ve her seferinde suyun sıcaklık artışını ölçüyor.",
        "Bir öğrenci grubu, ışık ışınını cam bir levhaya farklı açılarla gönderiyor ve her seferinde kırılan ışının normalle yaptığı açıyı ölçüyor; hep aynı levhayı kullanıyorlar.",
        "Bir öğrenci grubu, bir direncin uçlarına farklı gerilimler uyguluyor ve her seferinde devreden geçen akımı ölçüyor; hep aynı direnci kullanıyorlar."],
      en: ["A group of students investigates how much a metal rod expands when heated. They heat rods of the same length by different amounts and measure the expansion of each.",
        "A group of students uses a thin convex lens to form a sharp image of a candle on a screen. They change the distance of the candle from the lens and each time measure the distance of the sharp image from the lens; they always use the same lens.",
        "A group of students makes an electromagnet by passing a current through wire wound around an iron nail. They change the number of turns and count how many paper clips the magnet can pick up; they keep the current in the circuit constant.",
        "A group of students releases a toy car from a ramp at different heights and measures the distance the car travels on the level floor after the ramp; they always use the same car.",
        "A group of students measures the radiation from a radioactive source with a Geiger–Müller counter. They change the distance between the source and the counter and record the counts per minute each time; they always use the same source.",
        "A group of students heats the same amount of water in a container with a heater for different lengths of time and measures the temperature rise of the water each time.",
        "A group of students sends a light ray onto a glass slab at different angles and measures the angle the refracted ray makes with the normal each time; they always use the same slab.",
        "A group of students applies different voltages across a resistor and measures the current in the circuit each time; they always use the same resistor."],
      de: ["Eine Schülergruppe untersucht, wie stark sich ein Metallstab beim Erwärmen ausdehnt. Sie erwärmt gleich lange Stäbe unterschiedlich stark und misst jeweils die Verlängerung.",
        "Eine Schülergruppe erzeugt mit einer dünnen Sammellinse ein scharfes Bild einer Kerze auf einem Schirm. Sie ändert den Abstand der Kerze von der Linse und misst jedes Mal den Abstand des scharfen Bildes von der Linse; sie verwendet stets dieselbe Linse.",
        "Eine Schülergruppe baut einen Elektromagneten, indem sie Strom durch einen um einen Eisennagel gewickelten Draht schickt. Sie ändert die Windungszahl und zählt, wie viele Büroklammern der Magnet anhebt; die Stromstärke hält sie konstant.",
        "Eine Schülergruppe lässt ein Spielzeugauto von einer Rampe aus verschiedenen Höhen los und misst die Strecke, die das Auto danach auf dem waagerechten Boden zurücklegt; sie verwendet stets dasselbe Auto.",
        "Eine Schülergruppe misst mit einem Geiger-Müller-Zähler die Strahlung einer radioaktiven Quelle. Sie ändert den Abstand zwischen Quelle und Zähler und notiert jedes Mal die Impulse pro Minute; sie verwendet stets dieselbe Quelle.",
        "Eine Schülergruppe erhitzt dieselbe Wassermenge in einem Gefäß mit einem Heizgerät unterschiedlich lange und misst jedes Mal die Temperaturerhöhung des Wassers.",
        "Eine Schülergruppe schickt einen Lichtstrahl unter verschiedenen Winkeln auf eine Glasplatte und misst jedes Mal den Winkel des gebrochenen Strahls zum Lot; sie verwendet stets dieselbe Platte.",
        "Eine Schülergruppe legt verschiedene Spannungen an einen Widerstand an und misst jedes Mal die Stromstärke im Stromkreis; sie verwendet stets denselben Widerstand."],
    },
    // [bağımsız, bağımlı, kontrol] değişkenlerinin adları
    v: {
      tr: [["çubuğun sıcaklık artışı", "çubuğun uzama miktarı", "çubuğun ilk boyu"], ["mumun merceğe uzaklığı", "net görüntünün merceğe uzaklığı", "kullanılan mercek"],
        ["telin sarım sayısı", "çekilen ataç sayısı", "devreden geçen akım"], ["rampanın yüksekliği", "arabanın zeminde aldığı yol", "arabanın kütlesi"],
        ["kaynakla sayaç arasındaki uzaklık", "dakikadaki sayım sayısı", "kullanılan kaynak"], ["ısıtma süresi", "suyun sıcaklık artışı", "suyun miktarı"],
        ["gelme açısı", "kırılma açısı", "kullanılan cam levha"], ["direncin uçlarındaki gerilim", "devreden geçen akım", "kullanılan direnç"]],
      en: [["the temperature rise of the rod", "the expansion of the rod", "the initial length of the rod"], ["the distance of the candle from the lens", "the distance of the sharp image from the lens", "the lens used"],
        ["the number of turns", "the number of paper clips picked up", "the current in the circuit"], ["the height of the ramp", "the distance the car travels on the floor", "the mass of the car"],
        ["the distance between source and counter", "the counts per minute", "the source used"], ["the heating time", "the temperature rise of the water", "the amount of water"],
        ["the angle of incidence", "the angle of refraction", "the glass slab used"], ["the voltage across the resistor", "the current in the circuit", "the resistor used"]],
      de: [["die Temperaturerhöhung des Stabes", "die Verlängerung des Stabes", "die Anfangslänge des Stabes"], ["der Abstand der Kerze von der Linse", "der Abstand des scharfen Bildes von der Linse", "die verwendete Linse"],
        ["die Windungszahl", "die Anzahl der angehobenen Büroklammern", "die Stromstärke im Stromkreis"], ["die Höhe der Rampe", "die auf dem Boden zurückgelegte Strecke", "die Masse des Autos"],
        ["der Abstand zwischen Quelle und Zähler", "die Impulse pro Minute", "die verwendete Quelle"], ["die Heizdauer", "die Temperaturerhöhung des Wassers", "die Wassermenge"],
        ["der Einfallswinkel", "der Brechungswinkel", "die verwendete Glasplatte"], ["die Spannung am Widerstand", "die Stromstärke im Stromkreis", "der verwendete Widerstand"]],
    },
    unit: { tr: ["mm", "cm", "ataç", "cm", "sayım/dk", "°C", "°", "mA"], en: ["mm", "cm", "clips", "cm", "counts/min", "°C", "°", "mA"], de: ["mm", "cm", "Klammern", "cm", "Impulse/min", "°C", "°", "mA"] },
  };
  const vname = (lang, w) => SC.v[lang].map((row, i) => `{if:sc == ${i + 1}|{if:${w} == 1|${row[0]}|{if:${w} == 2|${row[1]}|${row[2]}}}|}`).join("");
  const scT = (key) => T(flat("sc", SC[key].tr), flat("sc", SC[key].en), flat("sc", SC[key].de));
  const KIND = [T("Bağımsız değişken", "Independent variable", "Unabhängige Variable"), T("Bağımlı değişken", "Dependent variable", "Abhängige Variable"), T("Kontrol değişkeni", "Control variable", "Kontrollvariable")];
  const BRANCH = [T("Mekanik", "Mechanics", "Mechanik"), T("Termodinamik", "Thermodynamics", "Thermodynamik"), T("Optik", "Optics", "Optik"), T("Elektromanyetizma", "Electromagnetism", "Elektromagnetismus"), T("Nükleer fizik", "Nuclear physics", "Kernphysik")];
  QB.add({
    id: "yazili-bilim-degisken-alt-dal",
    subject: "fizik", topic: "bilim", grade: 9, level: 3,
    outcome: "FİZ.9.1.2",
    skills: ["deney", "veri"],
    vars: {
      sc: { min: 1, max: 4 },
      w1: { min: 1, max: 3 }, w2: { min: 1, max: 3 },
      bi: { min: 1, max: 3 },
      b: "pick(sc, pick(bi, 0.36, 0.42, 0.48), pick(bi, 24, 30, 36), pick(bi, 9, 12, 15), pick(bi, 60, 72, 84))",
      st: "pick(sc, 0.01, 0.2, 1, 1)",
      e1: { min: -2, max: 2 }, e2: { min: -2, max: 2 }, e3: { min: -2, max: 2 },
      r1: "b + e1 * st", r2: "b + e2 * st", r3: "b + e3 * st",
      avg: "(r1 + r2 + r3) / 3",
      br: "pick(sc, 2, 3, 4, 1)",
    },
    where: ["w1 != w2", "e1 != e2 or e2 != e3"],
    text: T(flat("sc", SC.ctx.tr) + " Her ayar için ölçümü üç kez tekrarlıyorlar. Bir ayarda ölçtükleri değerler {r1}, {r2} ve {r3} " + flat("sc", SC.unit.tr) + " oluyor. Buna göre aşağıdaki soruları cevaplayınız.",
      flat("sc", SC.ctx.en) + " They repeat each measurement three times. At one setting their readings are {r1}, {r2} and {r3} " + flat("sc", SC.unit.en) + ". Answer the following questions.",
      flat("sc", SC.ctx.de) + " Jede Messung wird dreimal wiederholt. Bei einer Einstellung erhalten sie {r1}, {r2} und {r3} " + flat("sc", SC.unit.de) + ". Beantworte die folgenden Fragen."),
    parts: [
      {
        kind: "select", points: 2,
        text: T("Bu araştırmada " + vname("tr", "w1") + " hangi tür değişkendir?", "In this investigation, what kind of variable is " + vname("en", "w1") + "?", "Welche Art von Variable ist in dieser Untersuchung " + vname("de", "w1") + "?"),
        options: KIND, answer: "w1",
        solution: T("Araştırmacının bilerek değiştirdiği büyüklük bağımsız, buna bağlı olarak ölçülen büyüklük bağımlı, sabit tutulan büyüklük kontrol değişkenidir.",
          "The quantity the researchers deliberately change is the independent variable, the quantity measured in response is the dependent variable, and a quantity kept the same is a control variable.",
          "Die bewusst veränderte Größe ist die unabhängige, die daraufhin gemessene die abhängige Variable; eine konstant gehaltene Größe ist eine Kontrollvariable."),
      },
      {
        kind: "select", points: 2,
        text: T("Bu araştırmada " + vname("tr", "w2") + " hangi tür değişkendir?", "In this investigation, what kind of variable is " + vname("en", "w2") + "?", "Welche Art von Variable ist in dieser Untersuchung " + vname("de", "w2") + "?"),
        options: KIND, answer: "w2",
        solution: T("Bağımsız değişken: " + vname("tr", "1") + "; bağımlı değişken: " + vname("tr", "2") + "; kontrol değişkeni: " + vname("tr", "3") + ".",
          "Independent variable: " + vname("en", "1") + "; dependent variable: " + vname("en", "2") + "; control variable: " + vname("en", "3") + ".",
          "Unabhängige Variable: " + vname("de", "1") + "; abhängige Variable: " + vname("de", "2") + "; Kontrollvariable: " + vname("de", "3") + "."),
      },
      {
        kind: "number", points: 2, answer: "avg", decimals: 2, unit: "",
        text: T("Bu ayar için kaydedilmesi gereken ortalama değeri (" + flat("sc", SC.unit.tr) + " cinsinden) bulunuz.", "What mean value (in " + flat("sc", SC.unit.en) + ") should be recorded for this setting?", "Welcher Mittelwert (in " + flat("sc", SC.unit.de) + ") sollte für diese Einstellung notiert werden?"),
        partial: [{ points: 1, text: T("Üç ölçümü toplayıp üçe böler.", "Adds the three readings and divides by three.", "Addiert die drei Messwerte und teilt durch drei.") }],
        solution: T("Ortalama = ({r1} + {r2} + {r3}) / 3 = {=r1+r2+r3} / 3 ≈ {avg:2}.",
          "Mean = ({r1} + {r2} + {r3}) / 3 = {=r1+r2+r3} / 3 ≈ {avg:2}.",
          "Mittelwert = ({r1} + {r2} + {r3}) / 3 = {=r1+r2+r3} / 3 ≈ {avg:2}."),
      },
      {
        kind: "select", points: 2,
        text: T("Bu araştırmanın konusu fiziğin en çok hangi alt dalına girer?", "Which branch of physics does this investigation mainly belong to?", "Zu welchem Teilgebiet der Physik gehört diese Untersuchung vor allem?"),
        options: BRANCH, answer: "br",
        solution: T("{if:sc == 1|Isınan maddenin genleşmesi ısı ve sıcaklıkla ilgilidir: termodinamik.|}{if:sc == 2|Işığın mercekte kırılarak görüntü oluşturması optiğin konusudur.|}{if:sc == 3|Akımın oluşturduğu manyetik etki elektromanyetizmanın konusudur.|}{if:sc == 4|Arabanın hareketi ve enerjisi mekaniğin konusudur.|}",
          "{if:sc == 1|The expansion of a heated material concerns heat and temperature: thermodynamics.|}{if:sc == 2|Image formation by refraction of light in a lens is the subject of optics.|}{if:sc == 3|The magnetic effect of a current is the subject of electromagnetism.|}{if:sc == 4|The motion and energy of the car are the subject of mechanics.|}",
          "{if:sc == 1|Die Ausdehnung eines erwärmten Stoffes betrifft Wärme und Temperatur: Thermodynamik.|}{if:sc == 2|Die Bildentstehung durch Lichtbrechung in einer Linse ist Thema der Optik.|}{if:sc == 3|Die magnetische Wirkung eines Stromes ist Thema des Elektromagnetismus.|}{if:sc == 4|Bewegung und Energie des Autos sind Thema der Mechanik.|}"),
      },
      {
        kind: "text", points: 3,
        text: T("Öğrencilerin her ölçümü üç kez tekrarlamasının ve " + vname("tr", "3") + " değişkenini sabit tutmasının nedenlerini açıklayınız.",
          "Explain why the students repeat each measurement three times and why they keep " + vname("en", "3") + " the same.",
          "Erkläre, warum die Schüler jede Messung dreimal wiederholen und warum sie " + vname("de", "3") + " konstant halten."),
        model: T("Ölçümlerde rastgele hatalar vardır; aynı ayarda bile sonuçlar biraz farklı çıkar ({r1}, {r2}, {r3}). Ölçümü tekrarlayıp ortalamasını almak ({avg:2}) bu hataların etkisini azaltır ve sonucu daha güvenilir yapar. " + vname("tr", "3") + " sabit tutulur; çünkü o da değişirse " + vname("tr", "2") + " değerindeki değişimin " + vname("tr", "1") + " değişkeninden mi yoksa ondan mı kaynaklandığı ayırt edilemez.",
          "Measurements contain random errors; even at the same setting the results differ slightly ({r1}, {r2}, {r3}). Repeating the measurement and averaging ({avg:2}) reduces the effect of these errors and makes the result more reliable. " + vname("en", "3") + " is kept the same because, if it also changed, one could not tell whether a change in " + vname("en", "2") + " was caused by " + vname("en", "1") + " or by it.",
          "Messungen enthalten zufällige Fehler; selbst bei gleicher Einstellung weichen die Ergebnisse etwas ab ({r1}, {r2}, {r3}). Wiederholen und Mitteln ({avg:2}) verringert die Wirkung dieser Fehler und macht das Ergebnis zuverlässiger. " + vname("de", "3") + " wird konstant gehalten, weil man sonst nicht unterscheiden könnte, ob eine Änderung von " + vname("de", "2") + " durch " + vname("de", "1") + " oder durch diese Größe verursacht wurde."),
        rubric: [
          { points: 1, text: T("Tekrarlı ölçümün rastgele hataların etkisini azalttığını belirtir.", "States that repeated measurement reduces the effect of random errors.", "Gibt an, dass wiederholtes Messen den Einfluss zufälliger Fehler verringert.") },
          { points: 1, text: T("Ortalamanın daha güvenilir bir değer verdiğini belirtir.", "States that the mean gives a more reliable value.", "Gibt an, dass der Mittelwert zuverlässiger ist.") },
          { points: 1, text: T("Kontrol değişkeni sabit tutulmazsa sonucun nedeninin ayırt edilemeyeceğini açıklar.", "Explains that without a fixed control variable the cause of the result cannot be identified.", "Erklärt, dass ohne konstante Kontrollvariable die Ursache des Ergebnisses nicht zuzuordnen ist.") },
        ],
      },
    ],
    // Kurgular: 1 = ana (sc 1–4: çubuk, mercek, elektromıknatıs, rampa); 2–5 = Geiger sayacı, ısıtıcı, cam levha, direnç (sc 5–8)
    scenarios: [
      {},
      ...[[5, "240, 360, 480", 10, 5], [6, "12.4, 18.6, 24.2", 0.2, 2], [7, "19, 28, 35", 1, 3], [8, "120, 240, 360", 2, 4]].map(([k, bv, stv, brv]) => ({
        text: T(SC.ctx.tr[k - 1] + " Her ayar için ölçümü üç kez tekrarlıyorlar. Bir ayarda ölçtükleri değerler {r1}, {r2} ve {r3} " + SC.unit.tr[k - 1] + " oluyor. Buna göre aşağıdaki soruları cevaplayınız.",
          SC.ctx.en[k - 1] + " They repeat each measurement three times. At one setting their readings are {r1}, {r2} and {r3} " + SC.unit.en[k - 1] + ". Answer the following questions.",
          SC.ctx.de[k - 1] + " Jede Messung wird dreimal wiederholt. Bei einer Einstellung erhalten sie {r1}, {r2} und {r3} " + SC.unit.de[k - 1] + ". Beantworte die folgenden Fragen."),
        vars: {
          sc: { values: [k] }, w1: { min: 1, max: 3 }, w2: { min: 1, max: 3 }, bi: { min: 1, max: 3 },
          b: `pick(bi, ${bv})`, st: String(stv),
          e1: { min: -2, max: 2 }, e2: { min: -2, max: 2 }, e3: { min: -2, max: 2 },
          r1: "b + e1 * st", r2: "b + e2 * st", r3: "b + e3 * st", avg: "(r1 + r2 + r3) / 3", br: String(brv),
        },
        parts: [{}, {}, {}, {
          solution: [
            T("Gamma ışıması ve radyoaktif bozunma nükleer fiziğin konusudur.", "Gamma radiation and radioactive decay are the subject of nuclear physics.", "Gammastrahlung und radioaktiver Zerfall sind Thema der Kernphysik."),
            T("Suyun ısıtılması ve sıcaklığının artması ısı ve sıcaklıkla ilgilidir: termodinamik.", "Heating water and the rise of its temperature concern heat and temperature: thermodynamics.", "Das Erwärmen von Wasser und der Temperaturanstieg betreffen Wärme und Temperatur: Thermodynamik."),
            T("Işığın cam levhada kırılması optiğin konusudur.", "The refraction of light in a glass slab is the subject of optics.", "Die Brechung des Lichts in einer Glasplatte ist Thema der Optik."),
            T("Bir direnç üzerindeki gerilim ve akım ilişkisi elektromanyetizmanın (elektrik) konusudur.", "The relation between voltage and current for a resistor belongs to electromagnetism (electricity).", "Der Zusammenhang von Spannung und Stromstärke am Widerstand gehört zum Elektromagnetismus (Elektrizität)."),
          ][k - 5],
        }, {}],
      })),
    ],
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-bilim-yagmur-cati-litre": {
      tr: [
        "Dam alanı: A = {a} · {b} = {=a*b} m². Yağış: h = {h} mm = {=h/1000} m (1 m = 1000 mm).",
        "Su hacmi: V = A · h = {=a*b} · {=h/1000} = {=L/1000} m³.",
        "1 m³ = 1000 L olduğundan V = {=L/1000} · 1000 = {L} L. (Kısa yol: 1 m²'ye düşen 1 mm yağış 1 L su eder → {=a*b} · {h} = {L} L.)",
        "(Sık hatalar: mm'yi m'ye 100 ya da 10 000 ile çevirmek; m³ değerini litre diye yazmak; alan yerine çevre kullanmak.)",
      ],
      en: [
        "Roof area: A = {a} · {b} = {=a*b} m². Rainfall: h = {h} mm = {=h/1000} m (1 m = 1000 mm).",
        "Water volume: V = A · h = {=a*b} · {=h/1000} = {=L/1000} m³.",
        "Since 1 m³ = 1000 L, V = {=L/1000} · 1000 = {L} L. (Shortcut: 1 mm of rain on 1 m² gives 1 L of water → {=a*b} · {h} = {L} L.)",
        "(Common mistakes: converting mm to m with 100 or 10,000; writing the m³ value as litres; using the perimeter instead of the area.)",
      ],
      de: [
        "Dachfläche: A = {a} · {b} = {=a*b} m². Niederschlag: h = {h} mm = {=h/1000} m (1 m = 1000 mm).",
        "Wasservolumen: V = A · h = {=a*b} · {=h/1000} = {=L/1000} m³.",
        "Wegen 1 m³ = 1000 L ist V = {=L/1000} · 1000 = {L} L. (Kurzweg: 1 mm Regen auf 1 m² ergibt 1 L Wasser → {=a*b} · {h} = {L} L.)",
        "(Häufige Fehler: mm mit 100 oder 10 000 in m umrechnen; den m³-Wert als Liter angeben; den Umfang statt der Fläche nehmen.)",
      ],
    },
    "fiz9-bilim-dereceli-silindir-tas": {
      tr: [
        "Bölme değeri: iki numaralı çizgi arası {M} mL, arada {n} bölme var → her bölme {M} / {n} = {u} mL.",
        "1. durum: su seviyesi {j1} bölmede → V<sub>1</sub> = {j1} · {u} = {V1} mL. 2. durum: {j2} bölmede → V<sub>2</sub> = {j2} · {u} = {V2} mL.",
        "Taşın hacmi, suyun yükselme miktarıdır: V<sub>taş</sub> = V<sub>2</sub> − V<sub>1</sub> = {V2} − {V1} = {Vt} mL = {Vt} cm³.",
        "(Sık hatalar: her küçük bölmeyi 1 mL saymak; {M} mL'yi ara çizgi sayısına ({=n-1}) bölmek; son okumayı taşın hacmi sanmak.)",
      ],
      en: [
        "Value of one division: {M} mL between numbered lines, divided into {n} parts → each division is {M} / {n} = {u} mL.",
        "Case 1: the level is at division {j1} → V<sub>1</sub> = {j1} · {u} = {V1} mL. Case 2: division {j2} → V<sub>2</sub> = {j2} · {u} = {V2} mL.",
        "The stone's volume is the rise of the water: V<sub>stone</sub> = V<sub>2</sub> − V<sub>1</sub> = {V2} − {V1} = {Vt} mL = {Vt} cm³.",
        "(Common mistakes: counting each small division as 1 mL; dividing {M} mL by the number of inner lines ({=n-1}); taking the final reading as the stone's volume.)",
      ],
      de: [
        "Wert eines Teilstrichs: zwischen bezifferten Strichen {M} mL in {n} Teilen → je {M} / {n} = {u} mL.",
        "Fall 1: Wasserstand beim {j1}. Teilstrich → V<sub>1</sub> = {j1} · {u} = {V1} mL. Fall 2: beim {j2}. → V<sub>2</sub> = {j2} · {u} = {V2} mL.",
        "Das Steinvolumen ist der Anstieg des Wassers: V<sub>Stein</sub> = V<sub>2</sub> − V<sub>1</sub> = {V2} − {V1} = {Vt} mL = {Vt} cm³.",
        "(Häufige Fehler: jeden kleinen Teilstrich als 1 mL zählen; {M} mL durch die Zahl der Zwischenstriche ({=n-1}) teilen; den Endstand für das Steinvolumen halten.)",
      ],
    },
    "fiz9-bilim-nicelik-birim-yargi": {
      tr: [
        "SI'da 7 temel büyüklük vardır: uzunluk, kütle, zaman, elektrik akımı, sıcaklık, madde miktarı ve ışık şiddeti. Diğerleri (hız, hacim, ağırlık, elektrik yükü …) bunlardan türetilir.",
        "I. " + flat("q1", Q1.tr) + " {if:tB|temel|türetilmiş} bir büyüklüktür → I. yargı {if:t1|doğru|yanlış}.",
        "II. Yönü olan ve vektörlerle toplanan büyüklükler vektöreldir (yer değiştirme, hız, ivme, kuvvet, ağırlık); sürat, yol, enerji, basınç ve akım (yönü olsa da vektör kuralına göre toplanmaz) skalerdir. " + flat("q2", Q2.tr) + " {if:tV|vektörel|skaler} bir büyüklüktür → II. yargı {if:t2|doğru|yanlış}.",
        "III. SI birim sisteminde " + flat("q3", Q3.tr.map((x) => x.toLocaleLowerCase("tr"))) + " birimi: " + flat("q3", U3tr.ok) + "{if:s3||; yargıdaki " + flat("q3", U3tr.bad) + " SI birimi değildir}" + " → III. yargı {if:t3|doğru|yanlış}.",
      ],
      en: [
        "The SI has 7 base quantities: length, mass, time, electric current, temperature, amount of substance and luminous intensity. All others (velocity, volume, weight, electric charge …) are derived from them.",
        "I. " + flat("q1", Q1.en) + " is a {if:tB|base|derived} quantity → statement I is {if:t1|true|false}.",
        "II. Quantities with a direction that add like vectors are vector quantities (displacement, velocity, acceleration, force, weight); speed, distance, energy, pressure and current (which has a direction but does not add like a vector) are scalars. " + flat("q2", Q2.en) + " is a {if:tV|vector|scalar} quantity → statement II is {if:t2|true|false}.",
        "III. The SI unit of " + flat("q3", Q3.en) + " is " + flat("q3", U3.ok) + "{if:s3||; the unit " + flat("q3", U3.bad) + " in the statement is not an SI unit}" + " → statement III is {if:t3|true|false}.",
      ],
      de: [
        "Das SI hat 7 Basisgrößen: Länge, Masse, Zeit, elektrische Stromstärke, Temperatur, Stoffmenge und Lichtstärke. Alle anderen (Geschwindigkeit, Volumen, Gewichtskraft, elektrische Ladung …) sind daraus abgeleitet.",
        "I. " + flat("q1", Q1.de) + " ist eine {if:tB|Basisgröße|abgeleitete Größe} → Aussage I ist {if:t1|richtig|falsch}.",
        "II. Größen mit Richtung, die sich wie Vektoren addieren, sind vektoriell (Verschiebung, Geschwindigkeit, Beschleunigung, Kraft, Gewichtskraft); Tempo, Weg, Energie, Druck und Stromstärke (hat eine Richtung, addiert sich aber nicht wie ein Vektor) sind skalar. " + flat("q2", Q2.de) + " ist {if:tV|vektoriell|skalar} → Aussage II ist {if:t2|richtig|falsch}.",
        "III. Die SI-Einheit für " + flat("q3", Q3.de) + " ist " + flat("q3", U3.ok) + "{if:s3||; die Einheit " + flat("q3", U3.bad) + " in der Aussage ist keine SI-Einheit}" + " → Aussage III ist {if:t3|richtig|falsch}.",
      ],
    },
    "fiz9-bilim-birim-donusum-siralama": {
      tr: [
        "Karşılaştırmak için hepsini aynı birime çevir ({if:kd == 1|m: 1 km = 1000 m, 1 cm = 0,01 m|}{if:kd == 2|g: 1 kg = 1000 g, 1 mg = 0,001 g|}{if:kd == 3|s: 1 sa = 3600 s, 1 dk = 60 s|}).",
        "K = {vK} {if:kd == 1|m|}{if:kd == 2|g|}{if:kd == 3|s|}, L = {vL} {if:kd == 1|m|}{if:kd == 2|g|}{if:kd == 3|s|}, M = {vM} {if:kd == 1|m|}{if:kd == 2|g|}{if:kd == 3|s|}.",
        "Sıralama bu değerlere göre yapılır. (Sık hatalar: yalnız yazılan sayılara ya da yalnız birimin büyüklüğüne bakmak.)",
      ],
      en: [
        "To compare, convert all to the same unit ({if:kd == 1|m: 1 km = 1000 m, 1 cm = 0.01 m|}{if:kd == 2|g: 1 kg = 1000 g, 1 mg = 0.001 g|}{if:kd == 3|s: 1 h = 3600 s, 1 min = 60 s|}).",
        "K = {vK} {if:kd == 1|m|}{if:kd == 2|g|}{if:kd == 3|s|}, L = {vL} {if:kd == 1|m|}{if:kd == 2|g|}{if:kd == 3|s|}, M = {vM} {if:kd == 1|m|}{if:kd == 2|g|}{if:kd == 3|s|}.",
        "Order by these values. (Common mistakes: looking only at the written numbers or only at the size of the unit.)",
      ],
      de: [
        "Zum Vergleich alles in dieselbe Einheit umrechnen ({if:kd == 1|m: 1 km = 1000 m, 1 cm = 0,01 m|}{if:kd == 2|g: 1 kg = 1000 g, 1 mg = 0,001 g|}{if:kd == 3|s: 1 h = 3600 s, 1 min = 60 s|}).",
        "K = {vK} {if:kd == 1|m|}{if:kd == 2|g|}{if:kd == 3|s|}, L = {vL} {if:kd == 1|m|}{if:kd == 2|g|}{if:kd == 3|s|}, M = {vM} {if:kd == 1|m|}{if:kd == 2|g|}{if:kd == 3|s|}.",
        "Nach diesen Werten ordnen. (Häufige Fehler: nur auf die geschriebenen Zahlen oder nur auf die Größe der Einheit achten.)",
      ],
    },
  });
})();
