// FİZİK · Basınç (10. sınıf bankası, kolay) — aile-98 (#105): U borusunda karışmayan iki sıvının dengesi
// ve sıvının düşey yan yüzeye (akvaryum camı, baraj kapağı) uyguladığı kuvvet (ortalama basınç × alan).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile98.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // U borusu: altta yoğun sıvı (cls1), sol kolda üstte ikinci sıvı (cls2). Ölçüler piksel: hy (üst sıvı), hs (sağ koldaki yükselme)
  const uFig = (f, o) => {
    const s = f.svg(340, 220), xl = 100, xr = 220, w = 26, yb = 196, yI = 150;
    const yR = yI - o.hs, yT = yI - o.hy;
    s.add(f.rect(xl - w / 2, yI, w, yb - yI, o.cls1), f.rect(xr - w / 2, yR, w, yb - yR, o.cls1), f.rect(xl - w / 2, yb - w, xr - xl + w, w, o.cls1), f.rect(xl - w / 2, yT, w, yI - yT, o.cls2));
    s.add(f.line(xl - w / 2, 30, xl - w / 2, yb, "ln"), f.line(xr + w / 2, 30, xr + w / 2, yb, "ln"), f.line(xl - w / 2, yb, xr + w / 2, yb, "ln"),
      f.line(xl + w / 2, 30, xl + w / 2, yb - w, "ln"), f.line(xr - w / 2, 30, xr - w / 2, yb - w, "ln"), f.line(xl + w / 2, yb - w, xr - w / 2, yb - w, "ln"));
    s.add(f.dashed(xl - w / 2 - 6, yI, xr + w / 2 + 6, yI));
    s.add(f.dimV(xl - w / 2 - 14, yT, yI, o.hyEt, true));
    if (o.hsEt) s.add(f.dimV(xr + w / 2 + 14, yR, yI, o.hsEt));
    if (o.farkEt) s.add(f.dashed(xl + w / 2, yT, xr + w / 2 + 50, yT), f.dashed(xr + w / 2, yR, xr + w / 2 + 50, yR), f.dimV(xr + w / 2 + 44, Math.min(yT, yR), Math.max(yT, yR), o.farkEt));
    s.add(f.text(xl, yT - 10, o.et2, { size: 12 }), f.text((xl + xr) / 2, yb - w / 2, o.et1, { size: 12 }));
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 22 + 20 * i, t, { a: "end" })));
    return s;
  };
  // Düşey yan yüzey: kesitte kap/baraj, sıvı derinliği, yüzey (kalın) ve ortalama basınç oku. o: {hEt, wEt, kapak, cls}
  const yanFig = (f, o) => {
    const s = f.svg(340, 210), yb = 180, x0 = 100, x1 = 250, hp = o.hp || 120;
    s.add(f.rect(x0, yb - hp, x1 - x0, hp, o.cls || "liq"), f.line(x0, yb - hp - 20, x0, yb, "ln"), f.line(x0, yb, x1, yb, "ln"));
    if (o.kapak) { const kb = o.kapak; s.add(f.line(x1, yb - hp - 20, x1, yb - kb, "ln thick"), f.rect(x1 - 4, yb - kb, 8, kb, "obj"), f.dimV(x1 + 22, yb - kb, yb, o.kapakEt)); }
    else s.add(f.line(x1, yb - hp - 20, x1, yb, "ln thick"));
    for (let i = 1; i <= 4; i++) { const y = yb - hp + (hp * i) / 4.5, L = (40 * i) / 4; s.add(f.arrow(x1 - 8 - L, y, x1 - 4, y, "acc")); }
    s.add(f.dimV(x0 - 14, yb - hp, yb, o.hEt, true));
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 22 + 20 * i, t, { a: "end" })));
    return s;
  };

  // ---------- Aile "basinc-u-boru-iki-sivi" (10 | basinc | kolay) ----------
  QB.add({
    id: "fiz10-basinc-u-boru-iki-sivi-kolay", subject: "fizik", topic: "basinc", grade: 10, level: 1,
    aile: "basinc-u-boru-iki-sivi",
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 yağ sütunu → suyun yükselmesi
        vars: { hy: { values: [10, 12, 15, 20, 25] }, dy: { values: [0.6, 0.8, 0.9] } },
        where: [tieYok("hy * dy", 10)],
        answer: "hy * dy",
        distractors: ["hy / dy", "hy", "hy * (1 - dy)", "hy * dy / 2"],
        figure: (v, f) => uFig(f, { cls1: "liq", cls2: "liq2", hy: 4 * v.hy, hs: 4 * v.hy * v.dy, hyEt: v.hy + " cm", hsEt: "h = ?", et1: FC(f, "su", "water", "Wasser"), et2: FC(f, "yağ", "oil", "Öl") }),
        text: X((w) => w("İçinde su bulunan U borusunun sol koluna, suyla karışmayan ve özkütlesi {dy} g/cm³ olan yağ dökülüyor. Denge kurulduğunda yağ sütununun boyu {hy} cm oluyor. Sağ koldaki su yüzeyi, yağ–su ayırma yüzeyinin hizasından kaç cm yüksektedir? (dsu = 1 g/cm³)",
          "Oil of density {dy} g/cm³, which does not mix with water, is poured into the left arm of a U-tube containing water. At equilibrium the oil column is {hy} cm tall. How many cm above the level of the oil–water boundary is the water surface in the right arm? (dwater = 1 g/cm³)",
          "In den linken Schenkel eines U-Rohrs mit Wasser wird Öl der Dichte {dy} g/cm³ gegossen, das sich nicht mit Wasser mischt. Im Gleichgewicht ist die Ölsäule {hy} cm hoch. Wie viele cm liegt die Wasseroberfläche im rechten Schenkel über der Höhe der Grenzfläche Öl–Wasser? (dWasser = 1 g/cm³)")),
        steps: X((w) => [
          w("Ayırma yüzeyi hizasında (kesikli çizgi) iki koldaki basınçlar eşittir: {dy}·g·{hy} = 1·g·h.", "At the level of the boundary (dashed line) the pressures in both arms are equal: {dy}·g·{hy} = 1·g·h.", "Auf Höhe der Grenzfläche (gestrichelt) sind die Drücke in beiden Schenkeln gleich: {dy}·g·{hy} = 1·g·h."),
          w("h = {dy}·{hy} = {=hy*dy:1} cm.", "h = {dy}·{hy} = {=hy*dy:1} cm.", "h = {dy}·{hy} = {=hy*dy:1} cm.")]),
      },
      { // k2 yüksekliklerden özkütle
        vars: { hy: { values: [10, 16, 20, 25] }, hs: { values: [6, 8, 9, 12, 15] } },
        where: ["hs < hy - 1", tieYok("hs / hy", 100)],
        answer: "hs / hy", unit: "g/cm³", decimals: 2,
        distractors: ["hy / hs", "(hy - hs) / hy", "hs / (hy + hs)", "1 - hs / hy / 2"],
        figure: (v, f) => uFig(f, { cls1: "liq", cls2: "liq2", hy: 4 * v.hy, hs: 4 * v.hs, hyEt: v.hy + " cm", hsEt: v.hs + " cm", et1: FC(f, "su", "water", "Wasser"), et2: "X", sag: ["d_X = ?"] }),
        text: X((w) => w("Suyla dolu bir U borusunun bir koluna suyla karışmayan X sıvısı dökülüyor. Dengede X sıvısının sütun boyu {hy} cm, diğer koldaki su yüzeyinin ayırma yüzeyi hizasından yüksekliği {hs} cm ölçülüyor. X sıvısının özkütlesi kaç g/cm³'tür? (dsu = 1 g/cm³)",
          "Liquid X, which does not mix with water, is poured into one arm of a U-tube full of water. At equilibrium the column of X is {hy} cm tall and the water surface in the other arm is {hs} cm above the level of the boundary. What is the density of X, in g/cm³? (dwater = 1 g/cm³)",
          "In einen Schenkel eines mit Wasser gefüllten U-Rohrs wird die nicht mit Wasser mischbare Flüssigkeit X gegossen. Im Gleichgewicht ist die X-Säule {hy} cm hoch, und die Wasseroberfläche im anderen Schenkel liegt {hs} cm über der Höhe der Grenzfläche. Wie groß ist die Dichte von X in g/cm³? (dWasser = 1 g/cm³)")),
        steps: X((w) => [
          w("Ayırma yüzeyi hizasında basınçlar eşit: d_X·{hy} = 1·{hs}.", "Equal pressures at the boundary level: d_X·{hy} = 1·{hs}.", "Gleiche Drücke auf Höhe der Grenzfläche: d_X·{hy} = 1·{hs}."),
          w("d_X = {hs}/{hy} = {=hs/hy:2} g/cm³.", "d_X = {hs}/{hy} = {=hs/hy:2} g/cm³.", "d_X = {hs}/{hy} = {=hs/hy:2} g/cm³.")]),
      },
      { // k3 su yüzeyinin ilk seviyeye göre yükselmesi (eşit kesitli kollar)
        vars: { hy: { values: [10, 12, 15, 20, 24] }, dy: { values: [0.6, 0.75, 0.8, 0.9] } },
        where: [tieYok("hy * dy / 2", 10)],
        answer: "hy * dy / 2",
        distractors: ["hy * dy", "hy / 2", "hy * (1 - dy) / 2", "hy * dy / 4"],
        figure: (v, f) => uFig(f, { cls1: "liq", cls2: "liq2", hy: 4 * v.hy, hs: 4 * v.hy * v.dy, hyEt: v.hy + " cm", hsEt: "", et1: FC(f, "su", "water", "Wasser"), et2: FC(f, "yağ", "oil", "Öl") }),
        text: X((w) => w("Kolları özdeş ve kesit alanları eşit olan bir U borusunda başlangıçta iki koldaki su yüzeyleri aynı hizadadır. Sol kola, suyla karışmayan ve özkütlesi {dy} g/cm³ olan yağ dökülüyor; dengede yağ sütununun boyu {hy} cm oluyor. Sağ koldaki su yüzeyi, başlangıçtaki hizasından kaç cm yükselmiştir? (dsu = 1 g/cm³)",
          "In a U-tube with identical arms of equal cross-section, the water surfaces in both arms are initially level. Oil of density {dy} g/cm³, which does not mix with water, is poured into the left arm; at equilibrium the oil column is {hy} cm tall. By how many cm has the water surface in the right arm risen from its initial level? (dwater = 1 g/cm³)",
          "In einem U-Rohr mit gleichen Schenkeln und gleichem Querschnitt stehen die Wasseroberflächen anfangs gleich hoch. In den linken Schenkel wird nicht mit Wasser mischbares Öl der Dichte {dy} g/cm³ gegossen; im Gleichgewicht ist die Ölsäule {hy} cm hoch. Um wie viele cm ist die Wasseroberfläche im rechten Schenkel gegenüber ihrer Anfangshöhe gestiegen? (dWasser = 1 g/cm³)")),
        steps: X((w) => [
          w("Dengede sağdaki su, ayırma yüzeyinden {dy}·{hy} = {=hy*dy:1} cm yüksektir.", "At equilibrium the water on the right stands {dy}·{hy} = {=hy*dy:1} cm above the boundary.", "Im Gleichgewicht steht das Wasser rechts {dy}·{hy} = {=hy*dy:1} cm über der Grenzfläche."),
          w("Kollar özdeş olduğundan sol su yüzeyi ne kadar inerse sağdaki o kadar çıkar; bu fark iki eşit parçadır: {=hy*dy:1}/2 = {=hy*dy/2:1} cm.", "The arms are identical, so the left water surface drops as much as the right one rises; the difference splits into two equal parts: {=hy*dy:1}/2 = {=hy*dy/2:1} cm.", "Die Schenkel sind gleich, also sinkt die linke Wasseroberfläche so weit, wie die rechte steigt; der Unterschied teilt sich in zwei gleiche Teile: {=hy*dy:1}/2 = {=hy*dy/2:1} cm.")]),
      },
      { // k4 serbest yüzeyler arası fark
        vars: { hy: { values: [10, 15, 20, 25, 30] }, dy: { values: [0.6, 0.7, 0.8, 0.9] } },
        where: [tieYok("hy * (1 - dy)", 10)],
        answer: "hy * (1 - dy)",
        distractors: ["hy * dy", "hy", "hy / dy - hy", "hy * (1 + dy)"],
        figure: (v, f) => uFig(f, { cls1: "liq", cls2: "liq2", hy: 4 * v.hy, hs: 4 * v.hy * v.dy, hyEt: v.hy + " cm", hsEt: "", farkEt: "Δh = ?", et1: FC(f, "su", "water", "Wasser"), et2: FC(f, "yağ", "oil", "Öl") }),
        text: X((w) => w("Su bulunan bir U borusunun sol koluna özkütlesi {dy} g/cm³ olan ve suyla karışmayan yağ dökülüyor; dengede yağ sütununun boyu {hy} cm'dir. Sol koldaki yağ yüzeyi ile sağ koldaki su yüzeyi arasındaki yükseklik farkı kaç cm'dir? (dsu = 1 g/cm³)",
          "Oil of density {dy} g/cm³, which does not mix with water, is poured into the left arm of a U-tube containing water; at equilibrium the oil column is {hy} cm tall. What is the height difference, in cm, between the oil surface in the left arm and the water surface in the right arm? (dwater = 1 g/cm³)",
          "In den linken Schenkel eines U-Rohrs mit Wasser wird nicht mischbares Öl der Dichte {dy} g/cm³ gegossen; im Gleichgewicht ist die Ölsäule {hy} cm hoch. Wie groß ist der Höhenunterschied in cm zwischen der Öloberfläche links und der Wasseroberfläche rechts? (dWasser = 1 g/cm³)")),
        steps: X((w) => [
          w("Sağ koldaki su, ayırma yüzeyinden {dy}·{hy} = {=hy*dy:1} cm yüksektir.", "The water on the right stands {dy}·{hy} = {=hy*dy:1} cm above the boundary level.", "Das Wasser rechts steht {dy}·{hy} = {=hy*dy:1} cm über der Grenzfläche."),
          w("Fark = {hy} − {=hy*dy:1} = {=hy*(1-dy):1} cm (yağ yüzeyi daha yukarıda).", "Difference = {hy} − {=hy*dy:1} = {=hy*(1-dy):1} cm (the oil surface is higher).", "Unterschied = {hy} − {=hy*dy:1} = {=hy*(1-dy):1} cm (die Öloberfläche liegt höher).")]),
      },
      { // k5 cıva üzerinde su
        vars: { hcv: { values: [1.5, 2, 2.5, 3, 4] }, hsu: "hcv * 13.6" },
        answer: "hsu / 13.6",
        distractors: ["hsu * 13.6", "hsu", "hsu / 1.36", "hsu / 13.6 / 2"],
        figure: (v, f) => uFig(f, { cls1: "liq3", cls2: "liq", hy: 3 * v.hsu, hs: (3 * v.hsu) / 13.6, hyEt: f.n(v.hsu) + " cm", hsEt: "h = ?", et1: FC(f, "cıva", "mercury", "Quecksilber"), et2: FC(f, "su", "water", "Wasser") }),
        text: X((w) => w("İçinde cıva bulunan U borusunun bir koluna su dökülüyor ve dengede su sütununun boyu {hsu} cm oluyor. Diğer koldaki cıva yüzeyi, su–cıva ayırma yüzeyinin hizasından kaç cm yüksektedir? (dsu = 1 g/cm³, dcıva = 13,6 g/cm³)",
          "Water is poured into one arm of a U-tube containing mercury, and at equilibrium the water column is {hsu} cm tall. How many cm above the level of the water–mercury boundary is the mercury surface in the other arm? (dwater = 1 g/cm³, dmercury = 13.6 g/cm³)",
          "In einen Schenkel eines U-Rohrs mit Quecksilber wird Wasser gegossen; im Gleichgewicht ist die Wassersäule {hsu} cm hoch. Wie viele cm liegt die Quecksilberoberfläche im anderen Schenkel über der Höhe der Grenzfläche Wasser–Quecksilber? (dWasser = 1 g/cm³, dQuecksilber = 13,6 g/cm³)")),
        steps: X((w) => [
          w("Ayırma yüzeyi hizasında: 1·{hsu} = 13,6·h.", "At the boundary level: 1·{hsu} = 13.6·h.", "Auf Höhe der Grenzfläche: 1·{hsu} = 13,6·h."),
          w("h = {hsu}/13,6 = {=hsu/13.6:1} cm.", "h = {hsu}/13.6 = {=hsu/13.6:1} cm.", "h = {hsu}/13,6 = {=hsu/13.6:1} cm.")]),
      },
    ],
  });

  // ---------- Aile "basinc-yan-yuzey-kuvvet" (10 | basinc | kolay) ----------
  QB.add({
    id: "fiz10-basinc-yan-yuzey-kuvvet-kolay", subject: "fizik", topic: "basinc", grade: 10, level: 1,
    aile: "basinc-yan-yuzey-kuvvet",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 akvaryum yan camı
        vars: { h: { values: [30, 40, 50, 60] }, L: { values: [50, 80, 100, 120] } },
        answer: "1000 * 10 * (h / 100) / 2 * (h / 100) * (L / 100)",
        distractors: ["1000 * 10 * (h / 100) * (h / 100) * (L / 100)", "1000 * 10 * (h / 100) / 2 * (L / 100)", "1000 * 10 * (h / 100) / 4 * (h / 100) * (L / 100)", "1000 * (h / 100) / 2 * (h / 100) * (L / 100)"],
        figure: (v, f) => yanFig(f, { hp: 2 * v.h, hEt: "h = " + v.h + " cm", sag: [FC(f, "duvar uzunluğu ", "wall length ", "Wandlänge ") + v.L + " cm"] }),
        text: X((w) => w("Bir bahçe süs havuzunun düşey kenar duvarlarından biri {L} cm uzunluğundadır; havuzdaki suyun derinliği {h} cm'dir. Su, bu kenar duvarın ıslak kısmını toplam kaç N'luk kuvvetle iter? (dsu = 1000 kg/m³, g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "One of the vertical edge walls of a garden pond is {L} cm long; the water in the pond is {h} cm deep. With what total force, in N, does the water push on the wet part of this wall? (dwater = 1000 kg/m³, g = 10 m/s²; ignore atmospheric pressure.)",
          "Eine der senkrechten Randwände eines Gartenteichs ist {L} cm lang; das Wasser im Teich ist {h} cm tief. Mit welcher Gesamtkraft in N drückt das Wasser auf den nassen Teil dieser Wand? (dWasser = 1000 kg/m³, g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("Basınç yüzeyde 0'dan tabandaki d·g·h değerine düzgün artar; yan yüzeydeki ortalama basınç d·g·h/2 = {=10000*h/100/2} Pa.", "The pressure rises uniformly from 0 at the surface to d·g·h at the bottom; the average pressure on the side is d·g·h/2 = {=10000*h/100/2} Pa.", "Der Druck steigt gleichmäßig von 0 an der Oberfläche bis d·g·h am Boden; der mittlere Druck auf die Seite ist d·g·h/2 = {=10000*h/100/2} Pa."),
          w("Islanan alan {=h/100}·{=L/100} = {=h*L/10000} m² → F = {=10000*h/100/2}·{=h*L/10000} = {=5000*h*h*L/1000000:0} N.", "Wetted area {=h/100}·{=L/100} = {=h*L/10000} m² → F = {=10000*h/100/2}·{=h*L/10000} = {=5000*h*h*L/1000000:0} N.", "Benetzte Fläche {=h/100}·{=L/100} = {=h*L/10000} m² → F = {=10000*h/100/2}·{=h*L/10000} = {=5000*h*h*L/1000000:0} N.")]),
      },
      { // k2 yan yüzeydeki ortalama basınç
        vars: { h: { values: [20, 30, 40, 50, 70, 80] } },
        answer: "1000 * 10 * (h / 100) / 2", unit: "Pa",
        distractors: ["1000 * 10 * (h / 100)", "1000 * 10 * (h / 100) / 4", "1000 * (h / 100) / 2", "1000 * 10 * h / 2"],
        figure: (v, f) => yanFig(f, { hp: 1.5 * v.h, hEt: "h = " + v.h + " cm", sag: [FC(f, "ortalama basınç = ?", "average pressure = ?", "mittlerer Druck = ?")] }),
        text: X((w) => w("Bir okul bahçesindeki yağmur suyu toplama tankının düşey duvarları vardır ve tankta {h} cm derinliğinde su birikmiştir. Duvarın ıslak kısmı boyunca basınç yüzeyden tabana doğru düzgün değiştiğine göre, suyun bu duvara uyguladığı ortalama basınç kaç Pa'dır? (dsu = 1000 kg/m³, g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "A rainwater collection tank in a school yard has vertical walls, and {h} cm of water has collected in it. Along the wet part of a wall the pressure changes uniformly from the surface to the bottom. What is the average pressure, in Pa, that the water exerts on this wall? (dwater = 1000 kg/m³, g = 10 m/s²; ignore atmospheric pressure.)",
          "In einem Regenwassertank mit senkrechten Wänden auf einem Schulhof haben sich {h} cm Wasser gesammelt. Entlang des nassen Teils einer Wand ändert sich der Druck gleichmäßig von der Oberfläche bis zum Boden. Wie groß ist der mittlere Druck in Pa, den das Wasser auf diese Wand ausübt? (dWasser = 1000 kg/m³, g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("Yüzeyde basınç 0, tabanda d·g·h = {=10000*h/100} Pa; basınç derinlikle düzgün arttığı için ortalaması ikisinin yarısıdır.", "The pressure is 0 at the surface and d·g·h = {=10000*h/100} Pa at the bottom; it rises uniformly with depth, so the average is half of that.", "Der Druck ist 0 an der Oberfläche und d·g·h = {=10000*h/100} Pa am Boden; er steigt gleichmäßig, der Mittelwert ist die Hälfte."),
          w("P_ort = {=10000*h/100}/2 = {=10000*h/200:0} Pa.", "P_avg = {=10000*h/100}/2 = {=10000*h/200:0} Pa.", "P_mittel = {=10000*h/100}/2 = {=10000*h/200:0} Pa.")]),
      },
      { // k3 derinlik k katına çıkınca
        vars: { F1: { values: [120, 200, 250, 360, 450] }, kk: { values: [2, 3] } },
        answer: "F1 * kk * kk",
        distractors: ["F1 * kk", "F1 * kk * kk * kk", "F1 * kk / 2", "F1 * (kk + 1)"],
        figure: (v, f) => yanFig(f, { hp: 40 * v.kk, hEt: v.kk + "h", sag: ["h → F₁ = " + v.F1 + " N", v.kk + "h → F = ?"] }),
        text: X((w) => w("Bir akvaryumda su yüksekliği h iken suyun düşey ön camına uyguladığı kuvvet {F1} N'dur. Akvaryuma su eklenerek su yüksekliği {kk}h yapılırsa aynı cama uygulanan kuvvet kaç N olur? (Cam, suyun üstünden de yüksektir.)",
          "When the water in an aquarium is h deep, the water exerts a force of {F1} N on the vertical front pane. If water is added until the depth is {kk}h, what force, in N, acts on the same pane? (The pane reaches above the water surface.)",
          "Bei der Wassertiefe h übt das Wasser in einem Aquarium eine Kraft von {F1} N auf die senkrechte Frontscheibe aus. Wie groß ist die Kraft in N auf dieselbe Scheibe, wenn Wasser bis zur Tiefe {kk}h nachgefüllt wird? (Die Scheibe ragt über die Wasseroberfläche.)")),
        steps: X((w) => [
          w("F = (d·g·h/2)·(h·genişlik): kuvvet h² ile orantılıdır.", "F = (d·g·h/2)·(h·width): the force is proportional to h².", "F = (d·g·h/2)·(h·Breite): die Kraft ist proportional zu h²."),
          w("F = {F1}·{kk}² = {=F1*kk*kk} N.", "F = {F1}·{kk}² = {=F1*kk*kk} N.", "F = {F1}·{kk}² = {=F1*kk*kk} N.")]),
      },
      { // k4 baraj kapağı
        vars: { H: { values: [3, 4, 5, 6] }, b: { values: [1, 2] }, wk: { values: [1, 2, 3] } },
        where: ["b < H"],
        answer: "1000 * 10 * (H - b / 2) * b * wk / 1000", unit: "kN", decimals: 0,
        distractors: ["1000 * 10 * H * b * wk / 1000", "1000 * 10 * (H / 2) * b * wk / 1000", "1000 * 10 * (H - b) * b * wk / 1000", "1000 * 10 * (H - b / 2) * wk / 1000"],
        figure: (v, f) => yanFig(f, { hp: 22 * v.H, kapak: 22 * v.b, kapakEt: "b = " + v.b + " m", hEt: "H = " + v.H + " m", sag: [FC(f, "kapak genişliği ", "gate width ", "Torbreite ") + v.wk + " m"] }),
        text: X((w) => w("Bir sulama göletinin düşey duvarının en altında, yüksekliği {b} m ve genişliği {wk} m olan dikdörtgen bir kapak vardır. Göletteki su derinliği {H} m'dir. Suyun kapağa uyguladığı kuvvet kaç kN'dur? (dsu = 1000 kg/m³, g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "At the very bottom of the vertical wall of an irrigation pond there is a rectangular gate {b} m high and {wk} m wide. The water in the pond is {H} m deep. What force, in kN, does the water exert on the gate? (dwater = 1000 kg/m³, g = 10 m/s²; ignore atmospheric pressure.)",
          "Ganz unten an der senkrechten Wand eines Bewässerungsteichs befindet sich ein rechteckiges Tor, {b} m hoch und {wk} m breit. Das Wasser im Teich ist {H} m tief. Welche Kraft in kN übt das Wasser auf das Tor aus? (dWasser = 1000 kg/m³, g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("Kapağın üst kenarı {=H-b} m, alt kenarı {H} m derinliktedir; ortalama basınç kapağın ortasındaki ({=H-b/2} m) basınçtır: {=10000*(H-b/2)} Pa.", "The top edge of the gate is {=H-b} m deep and the bottom {H} m; the average pressure is that at its middle ({=H-b/2} m): {=10000*(H-b/2)} Pa.", "Die Oberkante liegt {=H-b} m, die Unterkante {H} m tief; der mittlere Druck ist der in der Mitte ({=H-b/2} m): {=10000*(H-b/2)} Pa."),
          w("F = {=10000*(H-b/2)}·({b}·{wk}) = {=10000*(H-b/2)*b*wk} N = {=10*(H-b/2)*b*wk:0} kN.", "F = {=10000*(H-b/2)}·({b}·{wk}) = {=10000*(H-b/2)*b*wk} N = {=10*(H-b/2)*b*wk:0} kN.", "F = {=10000*(H-b/2)}·({b}·{wk}) = {=10000*(H-b/2)*b*wk} N = {=10*(H-b/2)*b*wk:0} kN.")]),
      },
      { // k5 yağ tankı yan duvarı
        vars: { h: { values: [1, 2, 3] }, L: { values: [2, 3, 4] }, dy: { values: [800, 900] } },
        answer: "dy * 10 * h / 2 * h * L / 1000", unit: "kN", decimals: 1,
        distractors: ["dy * 10 * h * h * L / 1000", "1000 * 10 * h / 2 * h * L / 1000", "dy * 10 * h / 2 * L / 1000", "dy * h / 2 * h * L / 1000"],
        figure: (v, f) => yanFig(f, { cls: "liq2", hp: 40 * v.h, hEt: "h = " + v.h + " m", sag: [FC(f, "duvar genişliği ", "wall width ", "Wandbreite ") + v.L + " m", "d = " + v.dy + " kg/m³"] }),
        text: X((w) => w("Bir fabrikadaki dikdörtgen kesitli açık tankta, özkütlesi {dy} kg/m³ olan zeytinyağı {h} m yüksekliğe kadar doludur. Yağın tankın {L} m genişliğindeki düşey yan duvarına uyguladığı kuvvet kaç kN'dur? (g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "An open rectangular tank in a factory is filled to a height of {h} m with olive oil of density {dy} kg/m³. What force, in kN, does the oil exert on a vertical side wall {L} m wide? (g = 10 m/s²; ignore atmospheric pressure.)",
          "Ein offener, rechteckiger Tank in einer Fabrik ist {h} m hoch mit Olivenöl der Dichte {dy} kg/m³ gefüllt. Welche Kraft in kN übt das Öl auf eine {L} m breite senkrechte Seitenwand aus? (g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("Ortalama basınç = d·g·h/2 = {dy}·10·{h}/2 = {=dy*10*h/2} Pa.", "Average pressure = d·g·h/2 = {dy}·10·{h}/2 = {=dy*10*h/2} Pa.", "Mittlerer Druck = d·g·h/2 = {dy}·10·{h}/2 = {=dy*10*h/2} Pa."),
          w("F = {=dy*10*h/2}·({h}·{L}) = {=dy*10*h/2*h*L} N = {=dy*10*h/2*h*L/1000:1} kN.", "F = {=dy*10*h/2}·({h}·{L}) = {=dy*10*h/2*h*L} N = {=dy*10*h/2*h*L/1000:1} kN.", "F = {=dy*10*h/2}·({h}·{L}) = {=dy*10*h/2*h*L} N = {=dy*10*h/2*h*L/1000:1} kN.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
