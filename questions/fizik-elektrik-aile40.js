// FİZİK · elektrik (10. sınıf) — aile40 (#70): 3 kolay test kalıbı (üreteçlerin bağlanması, gerilimlerin toplamı, düğümde akım).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile40.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  // çeldiricilerin birbirinden ve cevaptan ayrı çıkması için where koşulları (gösterilen ondalığa göre)
  const AYRI = (d, ...e) => {
    const w = [], u = Math.pow(10, -d) * 0.9;
    for (let i = 0; i < e.length; i++) for (let j = i + 1; j < e.length; j++) w.push(`abs((${e[i]}) - (${e[j]})) > ${u}`);
    return w;
  };

  // ---- ortak devre parçaları (figures.js nesneleriyle) ----
  // pil: (x, y) merkezli yatay pil; uzun ince levha (+), kısa kalın levha (−). ters: + sağda. Telin uçları x ± 22.
  const pil = (f, x, y, ters) => {
    const a = ters ? x + 4 : x - 4, b = ters ? x - 4 : x + 4;
    return f.line(x - 22, y, x - 4, y) + f.line(x + 4, y, x + 22, y) + f.line(a, y - 13, a, y + 13) + f.line(b, y - 7, b, y + 7, "ln thick") +
      f.text(a + (ters ? 7 : -7), y - 17, "+", { size: 11, cls: "mut" });
  };
  // pilDik: düşey telde pil, merkez (x, y); uzun levha (+) üstte. Telin uçları y ± 22.
  const pilDik = (f, x, y) => f.line(x, y - 22, x, y - 4) + f.line(x, y + 4, x, y + 22) + f.line(x - 13, y - 4, x + 13, y - 4) + f.line(x - 7, y + 4, x + 7, y + 4, "ln thick") +
    f.text(x - 18, y - 9, "+", { size: 11, cls: "mut" });
  // eleman: (x, y) merkezli yatay eleman, telin uçları x ± 24
  const eleman = (f, tip, x, y) => {
    if (tip === "lamba") return f.line(x - 24, y, x - 13, y) + f.line(x + 13, y, x + 24, y) + f.ampul(x, y, 13);
    if (tip === "motor") return f.line(x - 24, y, x - 13, y) + f.line(x + 13, y, x + 24, y) + f.olcuAleti(x, y, "M", { r: 13, cls: "b" });
    return f.resistor(x - 24, y, x + 24, y, "");
  };
  // voltmetre köprüsü: (xa, y)–(xb, y) arasına, h px yukarıda (h < 0: aşağıda) voltmetre; et yanında
  const voltKopru = (f, xa, xb, y, h, et) => {
    const xm = (xa + xb) / 2, yv = y - h;
    return f.devreTel([[xa, y], [xa, yv], [xm - 12, yv]], [[xa, y]]) + f.devreTel([[xm + 12, yv], [xb, yv], [xb, y]], [[xb, y]]) +
      f.voltmetre(xm, yv, { cls: "b" }) + (et ? f.text(xm + 17, yv - (h > 0 ? 14 : -14), et, { a: "start", halo: true }) : "");
  };

  // ---------- Aile "elektrik-pil-baglama" (10 | elektrik, kolay): pil grubunun uçları arasındaki potansiyel fark ----------
  {
    // pilGrup: K–L uçları arasında pil grubu. o: {siralar: [[{ters, et}, …], …] (paralel sıralar; her sırada seri piller), sonra: [{ters, et}] (grubun ardından seri), ust}
    const pilGrup = (o) => (v, f) => {
      const sir = o.siralar(v, f), son = o.sonra ? o.sonra(v, f) : [], cw = 62, ara = 64;
      const enUzun = Math.max(...sir.map((r) => r.length)), coklu = sir.length > 1;
      const grupW = enUzun * cw + (coklu ? 40 : 0), topW = 30 + grupW + son.length * cw + 30;
      const W = 340, H = Math.max(120, 70 + (sir.length - 1) * ara + 44), ym = 56 + ((sir.length - 1) * ara) / 2;
      const s = f.svg(W, H);
      let x = (W - topW) / 2;
      s.add(f.dot(x, ym, 3.5), f.text(x, ym - 16, "K", { cls: "b" }), f.line(x, ym, x + 30, ym)); x += 30;
      const x0 = x, x1 = x0 + grupW, y0 = ym - ((sir.length - 1) * ara) / 2;
      if (coklu) s.add(f.line(x0, y0, x0, y0 + (sir.length - 1) * ara), f.line(x1, y0, x1, y0 + (sir.length - 1) * ara), f.dot(x0, ym, 2.5), f.dot(x1, ym, 2.5));
      sir.forEach((r, i) => {
        const y = y0 + i * ara, bas = x0 + (coklu ? 20 : 0) + ((enUzun - r.length) * cw) / 2;
        s.add(f.line(x0, y, bas + 9, y), f.line(bas + r.length * cw - 9, y, x1, y));
        r.forEach((p, j) => {
          const cx = bas + j * cw + cw / 2;
          s.add(pil(f, cx, y, p.ters), f.line(cx - 31, y, cx - 22, y), f.line(cx + 22, y, cx + 31, y));
          if (p.et) s.add(f.text(cx, y + 24, p.et, { cls: "mut", halo: true }));
        });
      });
      x = x1;
      for (const p of son) {
        const cx = x + cw / 2;
        s.add(pil(f, cx, ym, p.ters), f.line(x, ym, cx - 22, ym), f.line(cx + 22, ym, x + cw, ym));
        if (p.et) s.add(f.text(cx, ym + 24, p.et, { cls: "mut", halo: true }));
        x += cw;
      }
      s.add(f.line(x, ym, x + 30, ym), f.dot(x + 30, ym, 3.5), f.text(x + 30, ym - 16, "L", { cls: "b" }));
      if (o.ust) s.add(f.text(W / 2, H - 12, o.ust(v, f), { cls: "mut", halo: true }));
      return s;
    };
    const V = (f, e) => f.n(e) + " V";
    QB.add({
      id: "fiz10-elektrik-pil-baglama-kolay", subject: "fizik", topic: "elektrik", grade: 10, level: 1,
      aile: "elektrik-pil-baglama",
      unit: "V",
      scenarios: [
        { // k1 oyuncak: n özdeş pil aynı yönde seri
          vars: { n: { values: [3, 4] }, e: { values: [1.2, 1.5] } },
          where: AYRI(1, "n * e", "e", "e / n", "n * e / 2", "(n + 1) * e"),
          answer: "n * e", decimals: 1,
          distractors: ["e", "e / n", "n * e / 2", "(n + 1) * e"],
          figure: pilGrup({ siralar: (v) => [Array.from({ length: v.n }, () => ({ et: "" }))], ust: (v, f) => FC(f, "her pil ", "each cell ", "jede Zelle ") + V(f, v.e) }),
          text: X((w) => w("Uzaktan kumandalı bir oyuncak arabanın pil yuvasına, her birinin gerilimi {e} V olan {n} özdeş pil şekildeki gibi aynı yönde art arda (seri) takılmıştır. Pil grubunun K ve L uçları arasındaki potansiyel fark kaç V'tur? (Pillerin iç dirençleri önemsizdir.)",
            "{n} identical cells, each of {e} V, are placed one after another (in series), all facing the same way, in the battery holder of a remote-controlled toy car as shown. What is the potential difference between terminals K and L of the battery pack, in V? (Internal resistances are negligible.)",
            "In das Batteriefach eines ferngesteuerten Spielzeugautos sind {n} gleiche Zellen zu je {e} V wie gezeigt gleich gepolt hintereinander (in Reihe) eingesetzt. Wie groß ist die Spannung zwischen den Anschlüssen K und L des Batteriepakets, in V? (Innenwiderstände vernachlässigbar.)")),
          steps: X((w) => [
            w("Aynı yönde seri bağlı pillerin gerilimleri toplanır.", "The voltages of cells in series facing the same way add up.", "Bei gleich gepolter Reihenschaltung addieren sich die Spannungen."),
            w("V<sub>KL</sub> = {n} · {e} = {=n*e:1} V.", "V<sub>KL</sub> = {n} · {e} = {=n*e:1} V.", "U<sub>KL</sub> = {n} · {e} = {=n*e:1} V.")]),
        },
        { // k2 farklı piller seri, biri ters takılmış
          vars: { e1: { values: [6, 9, 12] }, e2: { values: [1.5, 3, 4.5] }, e3: { values: [1.5, 3] } },
          where: ["e2 != e3", ...AYRI(1, "e1 + e2 - e3", "e1 + e2 + e3", "e1 + e2", "e1 + e3 - e2", "(e1 + e2 + e3) / 3")],
          answer: "e1 + e2 - e3", decimals: 1,
          distractors: ["e1 + e2 + e3", "e1 + e2", "e1 + e3 - e2", "(e1 + e2 + e3) / 3"],
          figure: pilGrup({ siralar: (v, f) => [[{ et: V(f, v.e1) }, { et: V(f, v.e2) }, { ters: true, et: V(f, v.e3) }]] }),
          text: X((w) => w("Bir öğrenci {e1} V, {e2} V ve {e3} V'luk üç pili şekildeki sırayla seri bağlıyor; ancak {e3} V'luk pili ters takıyor. Pil grubunun K ve L uçları arasındaki potansiyel fark kaç V olur? (Pillerin iç dirençleri önemsizdir.)",
            "A student connects three cells of {e1} V, {e2} V and {e3} V in series in the order shown, but inserts the {e3} V cell the wrong way round. What is the potential difference between terminals K and L of the group, in V? (Internal resistances are negligible.)",
            "Ein Schüler schaltet drei Zellen von {e1} V, {e2} V und {e3} V in der gezeigten Reihenfolge in Reihe, setzt die {e3}-V-Zelle aber verkehrt herum ein. Wie groß ist die Spannung zwischen K und L, in V? (Innenwiderstände vernachlässigbar.)")),
          steps: X((w) => [
            w("Ters takılan pilin gerilimi diğerlerine karşı koyar, çıkarılır.", "A reversed cell opposes the others, so its voltage is subtracted.", "Eine verkehrt eingesetzte Zelle wirkt entgegen, ihre Spannung wird abgezogen."),
            w("V<sub>KL</sub> = {e1} + {e2} − {e3} = {=e1+e2-e3:1} V.", "V<sub>KL</sub> = {e1} + {e2} − {e3} = {=e1+e2-e3:1} V.", "U<sub>KL</sub> = {e1} + {e2} − {e3} = {=e1+e2-e3:1} V.")]),
        },
        { // k3 acil durum lambası: n özdeş pil paralel
          vars: { n: { values: [3, 4] }, e: { values: [1.2, 1.5] } },
          where: AYRI(1, "e", "n * e", "e / n", "n * e / 2", "e / 2"),
          answer: "e", decimals: 1,
          distractors: ["n * e", "e / n", "n * e / 2", "e / 2"],
          figure: pilGrup({ siralar: (v) => Array.from({ length: v.n }, () => [{ et: "" }]), ust: (v, f) => FC(f, "her pil ", "each cell ", "jede Zelle ") + V(f, v.e) }),
          text: X((w) => w("Bir acil durum lambasının daha uzun süre çalışması için, her birinin gerilimi {e} V olan {n} özdeş pil şekildeki gibi paralel bağlanmıştır. Pil grubunun K ve L uçları arasındaki potansiyel fark kaç V'tur? (Pillerin iç dirençleri önemsizdir.)",
            "To make an emergency lamp run longer, {n} identical cells, each of {e} V, are connected in parallel as shown. What is the potential difference between terminals K and L of the group, in V? (Internal resistances are negligible.)",
            "Damit eine Notleuchte länger leuchtet, sind {n} gleiche Zellen zu je {e} V wie gezeigt parallel geschaltet. Wie groß ist die Spannung zwischen K und L, in V? (Innenwiderstände vernachlässigbar.)")),
          steps: X((w) => [
            w("Özdeş piller paralel bağlanınca grubun gerilimi tek bir pilinkine eşit olur; yalnız pillerin ömrü uzar.", "Identical cells in parallel give the voltage of a single cell; only the lifetime increases.", "Gleiche Zellen parallel liefern die Spannung einer Zelle; nur die Laufzeit steigt."),
            w("V<sub>KL</sub> = {e} V.", "V<sub>KL</sub> = {e} V.", "U<sub>KL</sub> = {e} V.")]),
        },
        { // k4 dron bataryası: m paralel sıra, her sırada k hücre seri
          vars: { k: { values: [2, 3, 4] }, m: { values: [2, 3] }, e: { values: [3.6, 3.7] } },
          where: ["k != m", ...AYRI(1, "k * e", "k * m * e", "m * e", "k * e / m", "e")],
          answer: "k * e", decimals: 1,
          distractors: ["k * m * e", "m * e", "k * e / m", "e"],
          figure: pilGrup({ siralar: (v) => Array.from({ length: v.m }, () => Array.from({ length: v.k }, () => ({ et: "" }))), ust: (v, f) => FC(f, "her hücre ", "each cell ", "jede Zelle ") + V(f, v.e) }),
          text: X((w) => w("Bir dron bataryasında, her birinin gerilimi {e} V olan özdeş hücrelerden {k} tanesi seri bağlanarak bir sıra oluşturulmuş; bu sıralardan {m} tanesi şekildeki gibi paralel bağlanmıştır. Bataryanın K ve L uçları arasındaki potansiyel fark kaç V'tur? (Hücrelerin iç dirençleri önemsizdir.)",
            "In a drone battery, {k} identical cells of {e} V each are connected in series to form a row, and {m} such rows are connected in parallel as shown. What is the potential difference between terminals K and L of the battery, in V? (Internal resistances are negligible.)",
            "In einem Drohnenakku bilden je {k} gleiche Zellen zu {e} V in Reihe einen Strang; {m} solche Stränge sind wie gezeigt parallel geschaltet. Wie groß ist die Spannung zwischen K und L, in V? (Innenwiderstände vernachlässigbar.)")),
          steps: X((w) => [
            w("Bir sıranın gerilimi: {k} · {e} = {=k*e:1} V.", "Voltage of one row: {k} · {e} = {=k*e:1} V.", "Spannung eines Strangs: {k} · {e} = {=k*e:1} V."),
            w("Özdeş sıralar paralel olduğundan gerilim değişmez: V<sub>KL</sub> = {=k*e:1} V.", "Identical rows in parallel do not change the voltage: V<sub>KL</sub> = {=k*e:1} V.", "Gleiche parallele Stränge ändern die Spannung nicht: U<sub>KL</sub> = {=k*e:1} V.")]),
        },
        { // k5 paralel iki özdeş pilden oluşan grup + seri bağlı farklı bir pil
          vars: { e1: { values: [1.2, 1.5] }, e2: { values: [3, 4.5, 9] } },
          where: AYRI(1, "e1 + e2", "2 * e1 + e2", "e2 - e1", "e1 / 2 + e2", "e2"),
          answer: "e1 + e2", decimals: 1,
          distractors: ["2 * e1 + e2", "e2 - e1", "e1 / 2 + e2", "e2"],
          figure: pilGrup({ siralar: (v, f) => [[{ et: "" }], [{ et: "" }]], sonra: (v, f) => [{ et: "" }], ust: (v, f) => FC(f, "paralel iki pil: her biri ", "parallel pair: each ", "Parallelpaar: je ") + V(f, v.e1) + ";  " + FC(f, "tek pil ", "single cell ", "Einzelzelle ") + V(f, v.e2) }),
          text: X((w) => w("Her birinin gerilimi {e1} V olan iki özdeş pil paralel bağlanarak bir grup oluşturuluyor. Bu grup, şekildeki gibi {e2} V'luk bir pille aynı yönde seri bağlanıyor. K ve L uçları arasındaki potansiyel fark kaç V'tur? (Pillerin iç dirençleri önemsizdir.)",
            "Two identical cells of {e1} V each are connected in parallel to form a group. As shown, this group is connected in series, facing the same way, with a {e2} V cell. What is the potential difference between K and L, in V? (Internal resistances are negligible.)",
            "Zwei gleiche Zellen zu je {e1} V werden parallel zu einer Gruppe geschaltet. Diese Gruppe liegt wie gezeigt gleich gepolt in Reihe mit einer {e2}-V-Zelle. Wie groß ist die Spannung zwischen K und L, in V? (Innenwiderstände vernachlässigbar.)")),
          steps: X((w) => [
            w("Paralel iki özdeş pilin gerilimi tek pilinki kadardır: {e1} V.", "The parallel pair gives the voltage of one cell: {e1} V.", "Das Parallelpaar liefert die Spannung einer Zelle: {e1} V."),
            w("Seri bağlı tek pil eklenir: V<sub>KL</sub> = {e1} + {e2} = {=e1+e2:1} V.", "Add the single cell in series: V<sub>KL</sub> = {e1} + {e2} = {=e1+e2:1} V.", "Die Einzelzelle in Reihe kommt hinzu: U<sub>KL</sub> = {e1} + {e2} = {=e1+e2:1} V.")]),
        },
      ],
    });
  }

  // ---------- Aile "elektrik-gerilim-toplam" (10 | elektrik, kolay): seri devrede gerilimler toplanır, paralel kollarda eşittir ----------
  {
    // seriDevre: üstte seri elemanlar, altta pil; voltmetreler elemanların üstünde. o: {el: [tip], et: [ad], vm: [{i, et}], pil}
    const seriDevre = (o) => (v, f) => {
      const W = 340, H = 228, xL = 36, xR = 304, yu = 128, ya = 196, el = o.el, slot = (xR - xL) / el.length;
      const s = f.svg(W, H);
      s.add(f.line(xL, yu, xL, ya), f.line(xR, yu, xR, ya), f.line(xL, ya, 148, ya), f.line(192, ya, xR, ya), pil(f, 170, ya, false), f.line(xL, yu, xL + slot / 2 - 24, yu));
      if (o.pil) s.add(f.text(170, ya + 22, o.pil(v, f), { halo: true }));
      el.forEach((tip, i) => {
        const cx = xL + slot * (i + 0.5);
        s.add(eleman(f, tip, cx, yu), f.line(cx + 24, yu, Math.min(xR, cx + slot - 24), yu));
        s.add(f.text(cx, yu + 26, o.et(f)[i], { cls: "b", halo: true }));
      });
      (o.vm(v, f) || []).forEach((m) => {
        const cx = xL + slot * (m.i + 0.5);
        s.add(voltKopru(f, cx - slot / 2 + 8, cx + slot / 2 - 8, yu, 50, ""), f.text(cx, yu - 72, m.et, { halo: true }));
      });
      return s;
    };
    QB.add({
      id: "fiz10-elektrik-gerilim-toplam-kolay", subject: "fizik", topic: "elektrik", grade: 10, level: 1,
      aile: "elektrik-gerilim-toplam",
      unit: "V",
      scenarios: [
        { // k1 üç lamba seri; iki voltmetre okuması verilmiş, üçüncü lambanın gerilimi
          vars: { V: { values: [12, 18, 24] }, V1: { values: [2, 3, 4, 5] }, V2: { values: [3, 4.5, 6] } },
          where: ["V - V1 - V2 >= 2", ...AYRI(1, "V - V1 - V2", "V1 + V2", "V - V1", "V / 3", "V - V2")],
          answer: "V - V1 - V2", decimals: 1,
          distractors: ["V1 + V2", "V - V1", "V / 3", "V - V2"],
          figure: seriDevre({ el: ["lamba", "lamba", "lamba"], et: () => ["L_1", "L_2", "L_3"], pil: (v, f) => f.n(v.V) + " V", vm: (v, f) => [{ i: 0, et: "V_1 = " + f.n(v.V1) + " V" }, { i: 1, et: "V_2 = " + f.n(v.V2) + " V" }] }),
          text: X((w) => w("Gerilimi {V} V olan bir üretece L<sub>1</sub>, L<sub>2</sub> ve L<sub>3</sub> lambaları şekildeki gibi seri bağlanmıştır. L<sub>1</sub>'in uçlarına bağlı voltmetre {V1} V, L<sub>2</sub>'nin uçlarına bağlı voltmetre {V2} V gösteriyor. L<sub>3</sub> lambasının uçları arasındaki potansiyel fark kaç V'tur? (Üretecin iç direnci önemsiz, voltmetreler idealdir.)",
            "Lamps L<sub>1</sub>, L<sub>2</sub> and L<sub>3</sub> are connected in series to a {V} V source as shown. The voltmeter across L<sub>1</sub> reads {V1} V and the one across L<sub>2</sub> reads {V2} V. What is the potential difference across lamp L<sub>3</sub>, in V? (Internal resistance negligible, ideal voltmeters.)",
            "Die Lampen L<sub>1</sub>, L<sub>2</sub> und L<sub>3</sub> sind wie gezeigt in Reihe an eine {V}-V-Quelle angeschlossen. Der Spannungsmesser an L<sub>1</sub> zeigt {V1} V, der an L<sub>2</sub> zeigt {V2} V. Wie groß ist die Spannung an L<sub>3</sub>, in V? (Innenwiderstand vernachlässigbar, ideale Messgeräte.)")),
          steps: X((w) => [
            w("Seri devrede elemanların gerilimlerinin toplamı üretecin gerilimine eşittir: V = V<sub>1</sub> + V<sub>2</sub> + V<sub>3</sub>.", "In a series circuit the element voltages add up to the source voltage: V = V<sub>1</sub> + V<sub>2</sub> + V<sub>3</sub>.", "In Reihe ergeben die Teilspannungen zusammen die Quellenspannung: U = U<sub>1</sub> + U<sub>2</sub> + U<sub>3</sub>."),
            w("V<sub>3</sub> = {V} − {V1} − {V2} = {=V-V1-V2:1} V.", "V<sub>3</sub> = {V} − {V1} − {V2} = {=V-V1-V2:1} V.", "U<sub>3</sub> = {V} − {V1} − {V2} = {=V-V1-V2:1} V.")]),
        },
        { // k2 paralel kollar: tek lambalı kolun gerilimi = iki lambalı kolun toplam gerilimi
          vars: { V1: { values: [6, 9, 12] }, V2: { values: [2, 2.5, 4, 5] } },
          where: AYRI(1, "V1 - V2", "V1 + V2", "V2", "V1 / 2", "V1"),
          answer: "V1 - V2", decimals: 1,
          distractors: ["V1 + V2", "V2", "V1 / 2", "V1"],
          figure: (v, f) => {
            const s = f.svg(340, 272), xa = 70, xb = 270, y1 = 78, y2 = 140, ya = 236;
            s.add(f.devreTel([[xa, y1], [xa, ya], [150, ya]]), f.devreTel([[190, ya], [xb, ya], [xb, y1]]), pil(f, 170, ya, false));
            s.add(f.line(xa, y1, 146, y1), eleman(f, "lamba", 170, y1), f.line(194, y1, xb, y1), f.dot(xa, y2, 2.5), f.dot(xb, y2, 2.5));
            s.add(f.line(xa, y2, 106, y2), eleman(f, "lamba", 130, y2), f.line(154, y2, 186, y2), eleman(f, "lamba", 210, y2), f.line(234, y2, xb, y2));
            s.add(f.text(170, y1 + 24, "L_1", { cls: "b", halo: true }), f.text(130, y2 - 24, "L_2", { cls: "b", halo: true }), f.text(210, y2 - 24, "L_3", { cls: "b", halo: true }));
            s.add(voltKopru(f, 146, 194, y1, 46, "V_1 = " + f.n(v.V1) + " V"), voltKopru(f, 106, 154, y2, -34, "V_2 = " + f.n(v.V2) + " V"));
            return s;
          },
          text: X((w) => w("Şekildeki devrede L<sub>1</sub> lambası bir kolda tek başına, L<sub>2</sub> ve L<sub>3</sub> lambaları ise diğer kolda seri bağlıdır; iki kol birbirine paraleldir. L<sub>1</sub>'in uçlarındaki voltmetre {V1} V, L<sub>2</sub>'nin uçlarındaki voltmetre {V2} V gösteriyor. L<sub>3</sub>'ün uçları arasındaki potansiyel fark kaç V'tur? (Voltmetreler idealdir.)",
            "In the circuit shown, lamp L<sub>1</sub> is alone in one branch, while L<sub>2</sub> and L<sub>3</sub> are in series in the other branch; the two branches are in parallel. The voltmeter across L<sub>1</sub> reads {V1} V and the one across L<sub>2</sub> reads {V2} V. What is the potential difference across L<sub>3</sub>, in V? (Ideal voltmeters.)",
            "In der gezeigten Schaltung liegt L<sub>1</sub> allein in einem Zweig, L<sub>2</sub> und L<sub>3</sub> in Reihe im anderen; beide Zweige sind parallel. Der Spannungsmesser an L<sub>1</sub> zeigt {V1} V, der an L<sub>2</sub> zeigt {V2} V. Wie groß ist die Spannung an L<sub>3</sub>, in V? (Ideale Messgeräte.)")),
          steps: X((w) => [
            w("Paralel kolların uçları arasındaki gerilim aynıdır: alt kolun toplam gerilimi {V1} V.", "Parallel branches have the same voltage: the lower branch has {V1} V in total.", "Parallele Zweige haben dieselbe Spannung: der untere Zweig hat insgesamt {V1} V."),
            w("Alt kolda L<sub>2</sub> ve L<sub>3</sub> seri: V<sub>3</sub> = {V1} − {V2} = {=V1-V2:1} V.", "In the lower branch L<sub>2</sub> and L<sub>3</sub> are in series: V<sub>3</sub> = {V1} − {V2} = {=V1-V2:1} V.", "Im unteren Zweig sind L<sub>2</sub> und L<sub>3</sub> in Reihe: U<sub>3</sub> = {V1} − {V2} = {=V1-V2:1} V.")]),
        },
        { // k3 üretecin gerilimi bilinmiyor: ısıtıcı, motor, lamba seri; üç voltmetre
          vars: { V1: { values: [4, 5, 6, 8] }, V2: { values: [2, 3, 3.5] }, V3: { values: [1.5, 2.5] } },
          where: AYRI(1, "V1 + V2 + V3", "max(V1, max(V2, V3))", "(V1 + V2 + V3) / 3", "V1 + V2", "V2 + V3"),
          answer: "V1 + V2 + V3", decimals: 1,
          distractors: ["max(V1, max(V2, V3))", "(V1 + V2 + V3) / 3", "V1 + V2", "V2 + V3"],
          figure: seriDevre({ el: ["direnc", "motor", "lamba"], et: (f) => [FC(f, "ısıtıcı", "heater", "Heizer"), FC(f, "motor", "motor", "Motor"), FC(f, "lamba", "lamp", "Lampe")], pil: (v, f) => "ε = ?", vm: (v, f) => [{ i: 0, et: f.n(v.V1) + " V" }, { i: 1, et: f.n(v.V2) + " V" }, { i: 2, et: f.n(v.V3) + " V" }] }),
          text: X((w) => w("Bir model atölyesinde küçük bir ısıtıcı, bir oyuncak motoru (M) ve bir lamba (L) şekildeki gibi bir üretece seri bağlanmıştır. Elemanların uçlarına bağlı voltmetreler sırasıyla {V1} V, {V2} V ve {V3} V gösteriyor. Üretecin uçları arasındaki potansiyel fark (ε) kaç V'tur? (Üretecin iç direnci önemsiz, voltmetreler idealdir.)",
            "In a model workshop, a small heater, a toy motor (M) and a lamp (L) are connected in series to a source as shown. The voltmeters across the elements read {V1} V, {V2} V and {V3} V respectively. What is the potential difference across the source (ε), in V? (Internal resistance negligible, ideal voltmeters.)",
            "In einer Modellbauwerkstatt sind ein kleiner Heizer, ein Spielzeugmotor (M) und eine Lampe (L) wie gezeigt in Reihe an eine Quelle angeschlossen. Die Spannungsmesser an den Bauteilen zeigen {V1} V, {V2} V und {V3} V. Wie groß ist die Spannung der Quelle (ε), in V? (Innenwiderstand vernachlässigbar, ideale Messgeräte.)")),
          steps: X((w) => [
            w("Seri devrede üretecin gerilimi, elemanların gerilimlerinin toplamıdır.", "In series, the source voltage equals the sum of the element voltages.", "In Reihe ist die Quellenspannung die Summe der Teilspannungen."),
            w("ε = {V1} + {V2} + {V3} = {=V1+V2+V3:1} V.", "ε = {V1} + {V2} + {V3} = {=V1+V2+V3:1} V.", "ε = {V1} + {V2} + {V3} = {=V1+V2+V3:1} V.")]),
        },
        { // k4 paralel üç farklı lamba: her kolun gerilimi aynı
          vars: { V1: { values: [4.5, 6, 9, 12] } },
          answer: "V1", decimals: 1,
          distractors: ["V1 / 3", "3 * V1", "V1 / 2", "2 * V1"],
          figure: (v, f) => {
            const s = f.svg(340, 278), xa = 90, xb = 250, ys = [80, 134, 188], ya = 246;
            s.add(f.devreTel([[xa, ys[0]], [xa, ya], [150, ya]]), f.devreTel([[190, ya], [xb, ya], [xb, ys[0]]]), pil(f, 170, ya, false));
            ys.forEach((y, i) => {
              s.add(f.line(xa, y, 146, y), eleman(f, "lamba", 170, y), f.line(194, y, xb, y), f.text(170, y + 24, "L_" + (i + 1), { cls: "b", halo: true }));
              if (i) s.add(f.dot(xa, y, 2.5), f.dot(xb, y, 2.5));
            });
            s.add(voltKopru(f, 146, 194, ys[0], 44, "V_1 = " + f.n(v.V1) + " V"));
            return s;
          },
          text: X((w) => w("Bir vitrin aydınlatmasında güçleri farklı L<sub>1</sub>, L<sub>2</sub> ve L<sub>3</sub> lambaları şekildeki gibi bir üretece paralel bağlanmıştır. L<sub>1</sub>'in uçlarına bağlı voltmetre {V1} V gösteriyor. L<sub>3</sub> lambasının uçları arasındaki potansiyel fark kaç V'tur? (Bağlantı tellerinin dirençleri önemsiz, voltmetre idealdir.)",
            "In a shop-window lighting, lamps L<sub>1</sub>, L<sub>2</sub> and L<sub>3</sub> of different power are connected in parallel to a source as shown. The voltmeter across L<sub>1</sub> reads {V1} V. What is the potential difference across lamp L<sub>3</sub>, in V? (Wire resistances negligible, ideal voltmeter.)",
            "In einer Schaufensterbeleuchtung sind die Lampen L<sub>1</sub>, L<sub>2</sub> und L<sub>3</sub> unterschiedlicher Leistung wie gezeigt parallel an eine Quelle angeschlossen. Der Spannungsmesser an L<sub>1</sub> zeigt {V1} V. Wie groß ist die Spannung an L<sub>3</sub>, in V? (Leitungswiderstände vernachlässigbar, idealer Spannungsmesser.)")),
          steps: X((w) => [
            w("Paralel bağlı elemanların uçları aynı iki noktaya bağlıdır; gerilimleri eşittir (lambaların güçleri farklı olsa da).", "Parallel elements share the same two end points, so their voltages are equal (even with different powers).", "Parallele Bauteile liegen an denselben zwei Punkten, ihre Spannungen sind gleich (auch bei verschiedener Leistung)."),
            w("V<sub>3</sub> = V<sub>1</sub> = {V1} V.", "V<sub>3</sub> = V<sub>1</sub> = {V1} V.", "U<sub>3</sub> = U<sub>1</sub> = {V1} V.")]),
        },
        { // k5 toprağa göre potansiyeller verilmiş; R2'nin uçları arasındaki potansiyel fark
          vars: { a: { values: [9, 12, 15] }, d1: { values: [2, 3, 4] }, d2: { values: [2, 3, 5] }, VL: "a - d1", VM: "a - d1 - d2" },
          where: ["VM >= 2", ...AYRI(0, "VL - VM", "VL + VM", "VL", "VM", "a - VM")],
          answer: "VL - VM", decimals: 0,
          distractors: ["VL + VM", "VL", "VM", "a - VM"],
          figure: (v, f) => {
            const s = f.svg(340, 200), xs = [56, 136, 216, 296], yu = 86, ya = 168, P = ["K", "L", "M", "N"], Vp = [v.a, v.VL, v.VM, 0];
            s.add(f.devreTel([[xs[0], yu], [xs[0], ya], [150, ya]]), f.devreTel([[190, ya], [xs[3], ya], [xs[3], yu]]), pil(f, 170, ya, false));
            for (let i = 0; i < 3; i++) s.add(f.resistor(xs[i], yu, xs[i + 1], yu, ""), f.text((xs[i] + xs[i + 1]) / 2, yu + 22, "R_" + (i + 1), { cls: "b", halo: true }));
            xs.forEach((x, i) => s.add(f.dot(x, yu, 3), f.text(x, yu - 18, P[i], { cls: "b", halo: true }), f.text(x, yu - 40, f.n(Vp[i]) + " V", { halo: true })));
            s.add(f.text(16, 16, FC(f, "toprağa göre potansiyeller", "potentials relative to ground", "Potentiale gegen Erde"), { a: "start", cls: "mut" }));
            return s;
          },
          text: X((w) => w("Şekildeki devrede R<sub>1</sub>, R<sub>2</sub> ve R<sub>3</sub> dirençleri bir üretece seri bağlıdır ve N noktası topraklanmıştır (0 V). Bir multimetreyle toprağa göre ölçülen potansiyeller K'de {a} V, L'de {VL} V, M'de {VM} V'tur. R<sub>2</sub> direncinin uçları (L ile M) arasındaki potansiyel fark kaç V'tur?",
            "In the circuit shown, resistors R<sub>1</sub>, R<sub>2</sub> and R<sub>3</sub> are in series with a source and point N is grounded (0 V). The potentials measured with a multimeter relative to ground are {a} V at K, {VL} V at L and {VM} V at M. What is the potential difference across R<sub>2</sub> (between L and M), in V?",
            "In der gezeigten Schaltung liegen R<sub>1</sub>, R<sub>2</sub> und R<sub>3</sub> in Reihe an einer Quelle; Punkt N ist geerdet (0 V). Mit einem Multimeter gegen Erde gemessen beträgt das Potential bei K {a} V, bei L {VL} V und bei M {VM} V. Wie groß ist die Spannung an R<sub>2</sub> (zwischen L und M), in V?")),
          steps: X((w) => [
            w("Potansiyel fark, iki noktanın potansiyelleri arasındaki farktır (yükseklik farkı gibi).", "A potential difference is the difference between the potentials of two points (like a height difference).", "Die Spannung ist die Differenz der Potentiale zweier Punkte (wie ein Höhenunterschied)."),
            w("V<sub>LM</sub> = {VL} − {VM} = {=VL-VM} V.", "V<sub>LM</sub> = {VL} − {VM} = {=VL-VM} V.", "U<sub>LM</sub> = {VL} − {VM} = {=VL-VM} V.")]),
        },
      ],
    });
  }

  // ---------- Aile "elektrik-dugum-akim" (10 | elektrik, kolay): düğüme giren akım = çıkan akım; seride akım her yerde aynı ----------
  {
    const A = (f, x) => f.n(x) + " A";
    QB.add({
      id: "fiz10-elektrik-dugum-akim-kolay", subject: "fizik", topic: "elektrik", grade: 10, level: 1,
      aile: "elektrik-dugum-akim",
      unit: "A",
      scenarios: [
        { // k1 üç paralel lamba; ana kol ve iki kol ampermetresi verilmiş
          vars: { I: { values: [1.8, 2, 2.4] }, I1: { values: [0.4, 0.5, 0.6, 0.8] }, I2: { values: [0.3, 0.5, 0.7] } },
          where: ["I - I1 - I2 >= 0.2", ...AYRI(1, "I - I1 - I2", "I1 + I2", "I - I1", "I / 3", "I - I2")],
          answer: "I - I1 - I2", decimals: 1,
          distractors: ["I1 + I2", "I - I1", "I / 3", "I - I2"],
          figure: (v, f) => {
            const s = f.svg(340, 262), xa = 124, xb = 300, ys = [64, 124, 184], ya = 236, x0 = 36;
            s.add(f.line(xa, ys[0], xa, ys[2]), f.devreTel([[xb, ys[0]], [xb, ya], [192, ya]]), pil(f, 170, ya, false), f.devreTel([[148, ya], [x0, ya], [x0, ys[1]], [64, ys[1]]]));
            s.add(f.ampermetre(76, ys[1], { cls: "b" }), f.line(88, ys[1], xa, ys[1]), f.dot(xa, ys[1], 3), f.dot(xb, ys[1], 2.5), f.dot(xb, ys[2], 2.5), f.text(76, ys[1] - 24, A(f, v.I), { halo: true }));
            ys.forEach((y, i) => {
              s.add(eleman(f, "lamba", 246, y), f.line(270, y, xb, y), f.text(246, y + 24, "L_" + (i + 1), { cls: "b", halo: true }));
              if (i < 2) s.add(f.line(xa, y, 164, y), f.ampermetre(176, y, { cls: "b", et: "A_" + (i + 1) }), f.line(188, y, 222, y), f.text(176, y - 24, A(f, i ? v.I2 : v.I1), { halo: true }));
              else s.add(f.line(xa, y, 222, y));
            });
            return s;
          },
          text: X((w) => w("Şekildeki devrede L<sub>1</sub>, L<sub>2</sub> ve L<sub>3</sub> lambaları üretece paralel bağlıdır. Ana koldaki A ampermetresi {I} A, L<sub>1</sub>'in kolundaki A<sub>1</sub> ampermetresi {I1} A, L<sub>2</sub>'nin kolundaki A<sub>2</sub> ampermetresi {I2} A gösteriyor. L<sub>3</sub> lambasından geçen akım kaç A'dir? (Ampermetreler idealdir.)",
            "In the circuit shown, lamps L<sub>1</sub>, L<sub>2</sub> and L<sub>3</sub> are connected in parallel to the source. Ammeter A in the main line reads {I} A, ammeter A<sub>1</sub> in the branch of L<sub>1</sub> reads {I1} A and A<sub>2</sub> in the branch of L<sub>2</sub> reads {I2} A. What is the current through lamp L<sub>3</sub>, in A? (Ideal ammeters.)",
            "In der gezeigten Schaltung sind die Lampen L<sub>1</sub>, L<sub>2</sub> und L<sub>3</sub> parallel an die Quelle angeschlossen. Der Strommesser A in der Hauptleitung zeigt {I} A, A<sub>1</sub> im Zweig von L<sub>1</sub> zeigt {I1} A und A<sub>2</sub> im Zweig von L<sub>2</sub> zeigt {I2} A. Wie groß ist der Strom durch L<sub>3</sub>, in A? (Ideale Strommesser.)")),
          steps: X((w) => [
            w("Düğüme giren akım, kollara dağılan akımların toplamına eşittir: I = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>.", "The current entering the junction equals the sum of the branch currents: I = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>.", "Der Strom in den Knoten ist gleich der Summe der Zweigströme: I = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>."),
            w("I<sub>3</sub> = {I} − {I1} − {I2} = {=I-I1-I2:1} A.", "I<sub>3</sub> = {I} − {I1} − {I2} = {=I-I1-I2:1} A.", "I<sub>3</sub> = {I} − {I1} − {I2} = {=I-I1-I2:1} A.")]),
        },
        { // k2 seri devre: lambalardan sonra akım azalmaz
          vars: { I: { values: [0.6, 1.2, 1.8, 2.4] } },
          answer: "I", decimals: 1,
          distractors: ["I / 2", "I / 3", "2 * I", "3 * I"],
          figure: (v, f) => {
            const s = f.svg(340, 210), xL = 50, xR = 290, yu = 70, ya = 178;
            s.add(f.devreTel([[xL, yu + 34], [xL, ya], [150, ya]]), f.devreTel([[190, ya], [xR, ya], [xR, yu + 34]]), pil(f, 170, ya, false));
            s.add(f.devreTel([[xL, yu + 10], [xL, yu], [96, yu]]), eleman(f, "lamba", 120, yu), f.line(144, yu, 158, yu), f.ampermetre(170, yu, { cls: "b", et: "A_2" }), f.line(182, yu, 196, yu), eleman(f, "lamba", 220, yu), f.devreTel([[244, yu], [xR, yu], [xR, yu + 10]]));
            s.add(f.ampermetre(xL, yu + 22, { cls: "b", et: "A_1" }), f.ampermetre(xR, yu + 22, { cls: "b", et: "A_3" }));
            s.add(f.text(120, yu - 24, "L_1", { cls: "b", halo: true }), f.text(220, yu - 24, "L_2", { cls: "b", halo: true }));
            s.add(f.text(xL + 18, yu + 22, A(f, v.I), { a: "start", halo: true }), f.text(xR - 18, yu + 22, "?", { a: "end", cls: "b", halo: true }));
            return s;
          },
          text: X((w) => w("Bir öğrenci L<sub>1</sub> ve L<sub>2</sub> lambalarını bir üretece seri bağlıyor ve devreye şekildeki gibi üç ampermetre yerleştiriyor. A<sub>1</sub> ampermetresi {I} A gösteriyor. Akım iki lambadan da geçtikten sonra A<sub>3</sub> ampermetresi kaç A gösterir? (Ampermetreler idealdir.)",
            "A student connects lamps L<sub>1</sub> and L<sub>2</sub> in series with a source and places three ammeters in the circuit as shown. Ammeter A<sub>1</sub> reads {I} A. After the current has passed through both lamps, what does ammeter A<sub>3</sub> read, in A? (Ideal ammeters.)",
            "Ein Schüler schaltet die Lampen L<sub>1</sub> und L<sub>2</sub> in Reihe an eine Quelle und setzt wie gezeigt drei Strommesser ein. A<sub>1</sub> zeigt {I} A. Was zeigt A<sub>3</sub>, nachdem der Strom durch beide Lampen geflossen ist, in A? (Ideale Strommesser.)")),
          steps: X((w) => [
            w("Seri devrede yüklerin izleyebileceği tek yol vardır; lambalar yükü tüketmez, akım her noktada aynıdır.", "In a series circuit charges have only one path; lamps do not use up charge, so the current is the same everywhere.", "In Reihe gibt es nur einen Weg; Lampen verbrauchen keine Ladung, der Strom ist überall gleich."),
            w("A<sub>3</sub> = A<sub>2</sub> = A<sub>1</sub> = {I} A.", "A<sub>3</sub> = A<sub>2</sub> = A<sub>1</sub> = {I} A.", "A<sub>3</sub> = A<sub>2</sub> = A<sub>1</sub> = {I} A.")]),
        },
        { // k3 ev tesisatı: paralel cihazlar, sigortadan geçen toplam akım
          vars: { I1: { values: [0.8, 1.2, 1.5] }, I2: { values: [4, 5, 8] }, I3: { values: [0.4, 0.5, 0.6] } },
          where: AYRI(1, "I1 + I2 + I3", "I2", "I1 + I2", "(I1 + I2 + I3) / 3", "I2 - I1 - I3"),
          answer: "I1 + I2 + I3", decimals: 1,
          distractors: ["I2", "I1 + I2", "(I1 + I2 + I3) / 3", "I2 - I1 - I3"],
          figure: (v, f) => {
            const s = f.svg(340, 214), yf = 50, yn = 190, xs = [110, 200, 290], ad = [["buzdolabı", "fridge", "Kühlschrank"], ["çamaşır|makinesi", "washing|machine", "Waschmaschine"], ["televizyon", "TV", "Fernseher"]], I = [v.I1, v.I2, v.I3];
            s.add(f.line(20, yf, 34, yf), f.rect(34, yf - 8, 36, 16, "obj", 3), f.line(70, yf, xs[2], yf), f.line(20, yn, xs[2], yn));
            s.add(f.text(52, yf - 20, FC(f, "sigorta", "fuse", "Sicherung"), { cls: "mut", halo: true }), f.text(20, yn + 14, "220 V", { a: "start", cls: "mut", halo: true }));
            xs.forEach((x, i) => {
              const sat = FC(f, ad[i][0], ad[i][1], ad[i][2]).split("|");
              s.add(f.line(x, yf, x, 92), f.rect(x - 42, 92, 84, 58, "obj", 4), f.line(x, 150, x, yn), f.dot(x, yf, 2.5), f.dot(x, yn, 2.5));
              sat.forEach((t, j) => s.add(f.text(x, 106 + j * 13 + (sat.length === 1 ? 6 : 0), t, { size: 11 })));
              s.add(f.text(x, 138, A(f, I[i]), { cls: "b" }));
            });
            return s;
          },
          text: X((w) => w("Bir evin 220 V'luk tesisatında buzdolabı, çamaşır makinesi ve televizyon şekildeki gibi paralel bağlıdır ve aynı anda çalışmaktadır. Cihazlardan sırasıyla {I1} A, {I2} A ve {I3} A akım geçiyor. Bu hattın sigortasından geçen akım kaç A'dir?",
            "In the 220 V wiring of a house, a fridge, a washing machine and a TV are connected in parallel as shown and are running at the same time. The currents through them are {I1} A, {I2} A and {I3} A respectively. What is the current through the fuse of this line, in A?",
            "In der 220-V-Hausinstallation sind Kühlschrank, Waschmaschine und Fernseher wie gezeigt parallel geschaltet und laufen gleichzeitig. Durch sie fließen {I1} A, {I2} A und {I3} A. Wie groß ist der Strom durch die Sicherung dieser Leitung, in A?")),
          steps: X((w) => [
            w("Cihazlar paralel; sigorta ana hatta olduğundan bütün kol akımları ondan geçer.", "The appliances are in parallel; the fuse is in the main line, so all branch currents pass through it.", "Die Geräte sind parallel; die Sicherung liegt in der Hauptleitung, alle Zweigströme fließen durch sie."),
            w("I = {I1} + {I2} + {I3} = {=I1+I2+I3:1} A.", "I = {I1} + {I2} + {I3} = {=I1+I2+I3:1} A.", "I = {I1} + {I2} + {I3} = {=I1+I2+I3:1} A.")]),
        },
        { // k4 devre kartında bir düğüm: iki giriş, üç çıkış (mA)
          vars: { a: { values: [300, 400, 500] }, b: { values: [150, 200, 250] }, c: { values: [120, 180, 240] }, d: { values: [100, 150, 210] } },
          where: ["a + b - c - d >= 60", ...AYRI(0, "a + b - c - d", "a + b", "a + b + c + d", "c + d", "a - c - d")],
          answer: "a + b - c - d", decimals: 0, unit: "mA",
          distractors: ["a + b", "a + b + c + d", "c + d", "a - c - d"],
          figure: (v, f) => {
            const s = f.svg(340, 220), cx = 170, cy = 110;
            const kol = (ang, gir, et) => {
              const t = (ang * Math.PI) / 180, ux = Math.cos(t), uy = -Math.sin(t), L = 92, xe = cx + L * ux, ye = cy + L * uy;
              const p1 = gir ? [cx + 66 * ux, cy + 66 * uy] : [cx + 34 * ux, cy + 34 * uy], p2 = gir ? [cx + 34 * ux, cy + 34 * uy] : [cx + 66 * ux, cy + 66 * uy];
              return f.line(cx, cy, xe, ye) + f.arrow(p1[0], p1[1], p2[0], p2[1]) + f.text(cx + (L + 2) * ux + (ux >= 0 ? 6 : -6), cy + (L + 2) * uy + (uy > 0.3 ? 12 : uy < -0.3 ? -12 : 0), et, { a: ux > 0.3 ? "start" : ux < -0.3 ? "end" : "middle", halo: true });
            };
            s.add(kol(180, true, v.a + " mA"), kol(120, true, v.b + " mA"), kol(0, false, v.c + " mA"), kol(-60, false, v.d + " mA"), kol(-130, false, "I = ?"));
            s.add(f.dot(cx, cy, 4.5), f.text(cx + 12, cy - 14, "O", { cls: "b", a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir devre kartındaki O düğüm noktasına şekildeki gibi iki iletkenden {a} mA ve {b} mA akım geliyor. Düğümden çıkan üç iletkenin ikisinden {c} mA ve {d} mA akım geçiyor. Üçüncü iletkenden geçen I akımı kaç mA'dir?",
            "At junction O on a circuit board, currents of {a} mA and {b} mA arrive through two wires as shown. Two of the three wires leaving the junction carry {c} mA and {d} mA. What is the current I in the third wire, in mA?",
            "Am Knotenpunkt O einer Platine kommen wie gezeigt über zwei Leiter {a} mA und {b} mA an. Zwei der drei abgehenden Leiter führen {c} mA und {d} mA. Wie groß ist der Strom I im dritten Leiter, in mA?")),
          steps: X((w) => [
            w("Yük düğümde birikmez: giren akımların toplamı çıkan akımların toplamına eşittir.", "Charge does not pile up at a junction: total current in equals total current out.", "Im Knoten sammelt sich keine Ladung: zufließender Strom = abfließender Strom."),
            w("{a} + {b} = {c} + {d} + I → I = {=a+b-c-d} mA.", "{a} + {b} = {c} + {d} + I → I = {=a+b-c-d} mA.", "{a} + {b} = {c} + {d} + I → I = {=a+b-c-d} mA.")]),
        },
        { // k5 n özdeş LED panel paralel; ana koldaki akım eşit paylaşılır
          vars: { n: { values: [3, 4, 5, 6] }, i1: { values: [0.2, 0.3, 0.4, 0.5] }, I: "n * i1" },
          where: AYRI(2, "I / n", "I * n", "I", "I / (n - 1)", "I / 2"),
          answer: "I / n", decimals: 2,
          distractors: ["I * n", "I", "I / (n - 1)", "I / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 200), yu = 60, ya = 160, x0 = 40, xb = 120, xe = 316, n = v.n, ad = (xe - xb) / (n - 1);
            s.add(f.devreTel([[x0, 88], [x0, yu], [58, yu]]), f.ampermetre(70, yu, { cls: "b" }), f.line(82, yu, xe, yu), f.devreTel([[x0, 132], [x0, ya], [xe, ya]]));
            s.add(pilDik(f, x0, 110), f.text(70, yu - 24, A(f, v.I), { halo: true }));
            for (let i = 0; i < n; i++) {
              const x = xb + i * ad;
              s.add(f.line(x, yu, x, 97), f.ampul(x, 110, 12), f.line(x, 123, x, ya));
              if (i < n - 1) s.add(f.dot(x, yu, 2.5), f.dot(x, ya, 2.5));
            }
            s.add(f.text((xb + xe) / 2, ya + 22, FC(f, "özdeş paneller", "identical panels", "gleiche Paneele"), { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Bir sınıfın tavanındaki {n} özdeş LED panel şekildeki gibi üretece paralel bağlanmıştır. Ana koldaki ampermetre {I} A gösteriyor. Panellerden birinden geçen akım kaç A'dir? (Ampermetre idealdir.)",
            "{n} identical LED panels in a classroom ceiling are connected in parallel to the source as shown. The ammeter in the main line reads {I} A. What is the current through one of the panels, in A? (Ideal ammeter.)",
            "{n} gleiche LED-Paneele an der Decke eines Klassenzimmers sind wie gezeigt parallel an die Quelle angeschlossen. Der Strommesser in der Hauptleitung zeigt {I} A. Wie groß ist der Strom durch eines der Paneele, in A? (Idealer Strommesser.)")),
          steps: X((w) => [
            w("Paralel özdeş kolların gerilimleri ve dirençleri aynı olduğundan ana koldaki akım kollara eşit bölünür.", "Identical parallel branches have the same voltage and resistance, so the main current splits equally.", "Gleiche parallele Zweige haben gleiche Spannung und gleichen Widerstand; der Hauptstrom teilt sich gleichmäßig."),
            w("I<sub>1</sub> = {I} / {n} = {=I/n:2} A.", "I<sub>1</sub> = {I} / {n} = {=I/n:2} A.", "I<sub>1</sub> = {I} / {n} = {=I/n:2} A.")]),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
