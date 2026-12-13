// FİZİK · Enerji (9. sınıf bankası, zor) — aile-99 (#109): baraj/hidroelektrik santralde debi, düşü ve
// verimden elde edilen güç; ardışık enerji dönüşümlerinde toplam verim (aşama verimlerinin çarpımı).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile99.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // Baraj kesiti: solda göl, ortada beton gövde, içinden cebri boru, altta türbin; düşü h
  const barajFig = (f, o) => {
    const s = f.svg(340, 220), yg = 50, yt = 180;
    s.add(f.rect(14, yg, 110, yt - yg, "liq"), f.line(14, yg, 124, yg, "ln"));
    s.add(f.poly([[124, 30], [150, 30], [200, yt], [124, yt]], "obj"));
    s.add(f.line(130, yg + 30, 200, yt - 20, "ln thick"), f.line(138, yg + 30, 208, yt - 20, "ln thick"));
    s.add(f.circle(220, yt - 18, 14, "obj"), f.text(220, yt - 18, "T", { size: 12 }), f.rect(240, yt - 30, 40, 24, "obj"), f.text(260, yt - 18, "G", { size: 12 }));
    s.add(f.rect(200, yt - 4, 126, 4, "liq"), f.ground(8, 332, yt));
    s.add(f.dashed(14, yt - 18, 240, yt - 18), f.dimV(28, yg, yt - 18, o.hEt, false));
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 22 + 20 * i, t, { a: "end" })));
    return s;
  };
  // Enerji dönüşüm zinciri: soldan sağa kutular, aralarında oklar; her kutunun altında verimi
  // o.kut: [{ad, alt}] (ad: kutu adı, alt: kutu altındaki yazı), o.sol: girişteki yazı, o.sag: sağ üst yazılar
  const zincirFig = (f, o) => {
    const n = o.kut.length, W = 340, bw = n === 4 ? 66 : 80, gap = (W - 20 - n * bw) / (n - 1 || 1), y = 86, bh = 44;
    const s = f.svg(W, 190);
    o.kut.forEach((k, i) => {
      const x = 10 + i * (bw + gap);
      s.add(f.rect(x, y, bw, bh, i === 0 && o.ilkAcc ? "liq" : "obj", 6), f.text(x + bw / 2, y + bh / 2, k.ad, { size: 11 }));
      if (k.alt) s.add(f.text(x + bw / 2, y + bh + 18, k.alt, { size: 12 }));
      if (i < n - 1) s.add(f.arrow(x + bw + 2, y + bh / 2, x + bw + gap - 2, y + bh / 2, "acc", 6));
    });
    if (o.ust) s.add(f.text(10, y - 18, o.ust, { a: "start" }));
    (o.sag || []).forEach((t, i) => s.add(f.text(W - 8, 22 + 18 * i, t, { a: "end" })));
    return s;
  };

  // ---------- Aile "enerji-baraj-santral" (9 | enerji | zor) ----------
  QB.add({
    id: "fiz10-enerji-baraj-santral-guc-zor", subject: "fizik", topic: "enerji", grade: 9, level: 3,
    aile: "enerji-baraj-santral",
    unit: "MW", decimals: 1,
    scenarios: [
      { // k1 debi, düşü, verim → elektrik gücü
        vars: { Q: { values: [20, 40, 50, 80, 120] }, h: { values: [40, 60, 75, 100] }, e: { values: [80, 85, 90] } },
        where: [tieYok("e / 100 * 1000 * Q * 10 * h / 1000000", 10)],
        answer: "e / 100 * 1000 * Q * 10 * h / 1000000",
        distractors: ["1000 * Q * 10 * h / 1000000", "e / 100 * Q * 10 * h / 1000000 * 100", "e / 100 * 1000 * Q * h / 1000000", "1000 * Q * 10 * h / 1000000 / (e / 100)"],
        figure: (v, f) => barajFig(f, { hEt: "h = " + v.h + " m", sag: [FC(f, "debi: ", "flow: ", "Durchfluss: ") + v.Q + " m³/s", FC(f, "verim: %" + v.e, "efficiency: " + v.e + " %", "Wirkungsgrad: " + v.e + " %"), "P = ?"] }),
        text: X((w) => w("Bir hidroelektrik santralde türbinlerden saniyede {Q} m³ su geçmektedir. Göl yüzeyi ile türbinler arasındaki düşü {h} m'dir. Suyun potansiyel enerjisinin elektriğe dönüşme verimi yüzde {e} olduğuna göre santralin elektrik gücü kaç MW'tır? (dsu = 1000 kg/m³, g = 10 m/s²)",
          "In a hydroelectric power station {Q} m³ of water pass through the turbines each second. The head between the lake surface and the turbines is {h} m. If the potential energy of the water is converted into electricity with an efficiency of {e}%, what is the electrical power of the station, in MW? (dwater = 1000 kg/m³, g = 10 m/s²)",
          "In einem Wasserkraftwerk fließen pro Sekunde {Q} m³ Wasser durch die Turbinen. Die Fallhöhe zwischen Seeoberfläche und Turbinen beträgt {h} m. Wie groß ist die elektrische Leistung des Kraftwerks in MW, wenn die Lageenergie des Wassers mit einem Wirkungsgrad von {e} % in Elektrizität umgewandelt wird? (dWasser = 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Saniyede düşen su kütlesi {Q}·1000 = {=Q*1000} kg; saniyedeki potansiyel enerji {=Q*1000}·10·{h} = {=Q*10000*h} J → {=Q*10000*h/1000000} MW.", "Mass of water falling per second {Q}·1000 = {=Q*1000} kg; potential energy per second {=Q*1000}·10·{h} = {=Q*10000*h} J → {=Q*10000*h/1000000} MW.", "Pro Sekunde fallende Wassermasse {Q}·1000 = {=Q*1000} kg; Lageenergie pro Sekunde {=Q*1000}·10·{h} = {=Q*10000*h} J → {=Q*10000*h/1000000} MW."),
          w("Elektrik gücü = {=e/100}·{=Q*10000*h/1000000} = {=e/100*Q*10000*h/1000000:1} MW.", "Electrical power = {=e/100}·{=Q*10000*h/1000000} = {=e/100*Q*10000*h/1000000:1} MW.", "Elektrische Leistung = {=e/100}·{=Q*10000*h/1000000} = {=e/100*Q*10000*h/1000000:1} MW.")]),
      },
      { // k2 istenen güç için debi
        vars: { P: { values: [12, 18, 24, 36, 45] }, h: { values: [50, 60, 80, 90] }, e: { values: [75, 80, 90] } },
        where: [tieYok("P * 1000000 / (e / 100 * 1000 * 10 * h)", 10)],
        answer: "P * 1000000 / (e / 100 * 1000 * 10 * h)", unit: "m³/s",
        distractors: ["P * 1000000 / (1000 * 10 * h)", "P * 1000000 * (e / 100) / (1000 * 10 * h)", "P * 1000 / (e / 100 * 10 * h)", "P * 1000000 / (e / 100 * 1000 * h)"],
        figure: (v, f) => barajFig(f, { hEt: "h = " + v.h + " m", sag: ["P = " + v.P + " MW", FC(f, "verim: %" + v.e, "efficiency: " + v.e + " %", "Wirkungsgrad: " + v.e + " %"), FC(f, "debi = ?", "flow = ?", "Durchfluss = ?")] }),
        text: X((w) => w("Düşüsü {h} m olan bir barajda kurulacak santralin {P} MW elektrik gücü üretmesi isteniyor. Santralin verimi yüzde {e} olacağına göre türbinlerden saniyede kaç m³ su geçmelidir? (dsu = 1000 kg/m³, g = 10 m/s²)",
          "A power station to be built at a dam with a head of {h} m is to produce {P} MW of electrical power. If the station's efficiency will be {e}%, how many m³ of water must pass through the turbines each second? (dwater = 1000 kg/m³, g = 10 m/s²)",
          "Ein Kraftwerk an einem Damm mit {h} m Fallhöhe soll {P} MW elektrische Leistung liefern. Wie viele m³ Wasser müssen pro Sekunde durch die Turbinen fließen, wenn der Wirkungsgrad {e} % betragen wird? (dWasser = 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Suyun saniyede vermesi gereken enerji: {P}/{=e/100} = {=P/(e/100):2} MW = {=P/(e/100)*1000000:0} J/s.", "Energy the water must give per second: {P}/{=e/100} = {=P/(e/100):2} MW = {=P/(e/100)*1000000:0} J/s.", "Pro Sekunde vom Wasser abzugebende Energie: {P}/{=e/100} = {=P/(e/100):2} MW = {=P/(e/100)*1000000:0} J/s."),
          w("Q = {=P/(e/100)*1000000:0}/(1000·10·{h}) = {=P*1000000/(e/100*10000*h):1} m³/s.", "Q = {=P/(e/100)*1000000:0}/(1000·10·{h}) = {=P*1000000/(e/100*10000*h):1} m³/s.", "Q = {=P/(e/100)*1000000:0}/(1000·10·{h}) = {=P*1000000/(e/100*10000*h):1} m³/s.")]),
      },
      { // k3 verim
        vars: { Q: { values: [10, 20, 25, 40] }, h: { values: [50, 80, 100] }, P: { values: [3, 6, 8, 12, 15, 18, 30] } },
        where: ["P / (Q * 10000 * h / 1000000) * 100 >= 60", "P / (Q * 10000 * h / 1000000) * 100 <= 95"],
        answer: "P / (Q * 10000 * h / 1000000) * 100", unit: "%",
        distractors: ["Q * 10000 * h / 1000000 / P * 100", "100 - P / (Q * 10000 * h / 1000000) * 100", "P / (Q * 1000 * h / 1000000) * 100", "P / (Q * 10000 * h / 1000000)"],
        figure: (v, f) => barajFig(f, { hEt: "h = " + v.h + " m", sag: [FC(f, "debi: ", "flow: ", "Durchfluss: ") + v.Q + " m³/s", "P = " + v.P + " MW", FC(f, "verim = ?", "efficiency = ?", "Wirkungsgrad = ?")] }),
        text: X((w) => w("Bir santralde düşüsü {h} m olan sudan saniyede {Q} m³ türbinlere gelmekte ve santral {P} MW elektrik gücü üretmektedir. Santralin verimi yüzde kaçtır? (dsu = 1000 kg/m³, g = 10 m/s²)",
          "In a power station {Q} m³ of water per second reach the turbines from a head of {h} m, and the station produces {P} MW of electrical power. What is the station's efficiency, in percent? (dwater = 1000 kg/m³, g = 10 m/s²)",
          "In einem Kraftwerk gelangen pro Sekunde {Q} m³ Wasser aus {h} m Fallhöhe zu den Turbinen, und es liefert {P} MW elektrische Leistung. Wie groß ist der Wirkungsgrad in Prozent? (dWasser = 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Suyun saniyede kaybettiği potansiyel enerji: {Q}·1000·10·{h} = {=Q*10000*h} J → {=Q*10000*h/1000000} MW.", "Potential energy lost by the water per second: {Q}·1000·10·{h} = {=Q*10000*h} J → {=Q*10000*h/1000000} MW.", "Pro Sekunde vom Wasser abgegebene Lageenergie: {Q}·1000·10·{h} = {=Q*10000*h} J → {=Q*10000*h/1000000} MW."),
          w("Verim = {P}/{=Q*10000*h/1000000}·100 = %{=P/(Q*10000*h/1000000)*100:1}.", "Efficiency = {P}/{=Q*10000*h/1000000}·100 = {=P/(Q*10000*h/1000000)*100:1}%.", "Wirkungsgrad = {P}/{=Q*10000*h/1000000}·100 = {=P/(Q*10000*h/1000000)*100:1} %.")]),
      },
      { // k4 günlük üretim MWh
        vars: { Q: { values: [10, 15, 20, 30] }, h: { values: [40, 50, 60] }, e: { values: [80, 90] } },
        answer: "e / 100 * Q * 10000 * h / 1000000 * 24", unit: "MWh", decimals: 0,
        distractors: ["e / 100 * Q * 10000 * h / 1000000", "Q * 10000 * h / 1000000 * 24", "e / 100 * Q * 10000 * h / 1000000 * 24 * 60", "e / 100 * Q * 10000 * h / 1000000 * 12"],
        figure: (v, f) => barajFig(f, { hEt: "h = " + v.h + " m", sag: [FC(f, "debi: ", "flow: ", "Durchfluss: ") + v.Q + " m³/s", FC(f, "verim: %" + v.e, "efficiency: " + v.e + " %", "Wirkungsgrad: " + v.e + " %"), FC(f, "1 günde: ? MWh", "in 1 day: ? MWh", "an 1 Tag: ? MWh")] }),
        text: X((w) => w("Düşüsü {h} m olan bir santralin türbinlerinden saniyede {Q} m³ su geçmektedir ve santral, suyun potansiyel enerjisinin yüzde {e} kadarını elektriğe dönüştürüyor. Santral bir gün boyunca kesintisiz çalışırsa kaç MWh elektrik enerjisi üretir? (dsu = 1000 kg/m³, g = 10 m/s²)",
          "{Q} m³ of water per second pass through the turbines of a station with a head of {h} m, and its efficiency is {e}%. How many MWh of electrical energy does it produce if it runs without a break for one day? (dwater = 1000 kg/m³, g = 10 m/s²)",
          "Durch die Turbinen eines Kraftwerks mit {h} m Fallhöhe fließen pro Sekunde {Q} m³ Wasser; der Wirkungsgrad beträgt {e} %. Wie viele MWh elektrische Energie liefert es, wenn es einen Tag ohne Unterbrechung läuft? (dWasser = 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Elektrik gücü: {=e/100}·{Q}·1000·10·{h} = {=e/100*Q*10000*h/1000000} MW.", "Electrical power: {=e/100}·{Q}·1000·10·{h} = {=e/100*Q*10000*h/1000000} MW.", "Elektrische Leistung: {=e/100}·{Q}·1000·10·{h} = {=e/100*Q*10000*h/1000000} MW."),
          w("Bir gün 24 saat: E = {=e/100*Q*10000*h/1000000}·24 = {=e/100*Q*10000*h/1000000*24:0} MWh.", "One day is 24 hours: E = {=e/100*Q*10000*h/1000000}·24 = {=e/100*Q*10000*h/1000000*24:0} MWh.", "Ein Tag hat 24 Stunden: E = {=e/100*Q*10000*h/1000000}·24 = {=e/100*Q*10000*h/1000000*24:0} MWh.")]),
      },
      { // k5 türbine giren suyun sürati (kayıpsız)
        vars: { h: { values: [20, 45, 80, 125, 180] }, k: { values: [0, 10, 20] } },
        where: [tieYok("sqrt(2 * 10 * h * (100 - k) / 100)", 10)],
        answer: "sqrt(2 * 10 * h * (100 - k) / 100)", unit: "m/s",
        distractors: ["sqrt(2 * 10 * h)", "sqrt(10 * h * (100 - k) / 100)", "2 * 10 * h * (100 - k) / 100 / 10", "sqrt(2 * h * (100 - k) / 100)"],
        figure: (v, f) => barajFig(f, { hEt: "h = " + v.h + " m", sag: [FC(f, "boru kaybı: %" + v.k, "pipe loss: " + v.k + " %", "Rohrverlust: " + v.k + " %"), "v = ?"] }),
        text: X((w) => w("Bir barajda göl yüzeyindeki su, cebri borudan {h} m aşağıdaki türbine iniyor. Suyun potansiyel enerjisinin yüzde {k} kadarı boru çeperlerindeki sürtünmeyle ısıya dönüşüyor, kalanı kinetik enerjiye dönüşüyor. Su türbine kaç m/s süratle ulaşır? (Göl yüzeyindeki suyun sürati önemsizdir; g = 10 m/s²)",
          "At a dam, water from the lake surface runs down a penstock to a turbine {h} m below. {k}% of the water's potential energy turns into heat through friction with the pipe walls; the rest becomes kinetic energy. At what speed, in m/s, does the water reach the turbine? (The speed of the water at the lake surface is negligible; g = 10 m/s²)",
          "An einem Damm fließt Wasser von der Seeoberfläche durch eine Druckleitung zu einer {h} m tiefer gelegenen Turbine. {k} % der Lageenergie werden durch Reibung an der Rohrwand zu Wärme, der Rest wird Bewegungsenergie. Mit welcher Geschwindigkeit in m/s erreicht das Wasser die Turbine? (Geschwindigkeit an der Seeoberfläche vernachlässigbar; g = 10 m/s²)")),
        steps: X((w) => [
          w("Kütlesi m olan su için: ½·m·v² = ({=100-k}/100)·m·10·{h}.", "For water of mass m: ½·m·v² = ({=100-k}/100)·m·10·{h}.", "Für Wasser der Masse m: ½·m·v² = ({=100-k}/100)·m·10·{h}."),
          w("v² = 2·10·{h}·{=(100-k)/100} = {=2*10*h*(100-k)/100:1} → v = {=sqrt(2*10*h*(100-k)/100):1} m/s.", "v² = 2·10·{h}·{=(100-k)/100} = {=2*10*h*(100-k)/100:1} → v = {=sqrt(2*10*h*(100-k)/100):1} m/s.", "v² = 2·10·{h}·{=(100-k)/100} = {=2*10*h*(100-k)/100:1} → v = {=sqrt(2*10*h*(100-k)/100):1} m/s.")]),
      },
    ],
  });

  // ---------- Aile "enerji-verim-zinciri" (9 | enerji | zor) ----------
  // Ardışık dönüşümlerde toplam verim, aşamaların verimlerinin çarpımıdır.
  const yz = (f, e) => FC(f, "%" + e, e + " %", e + " %");
  QB.add({
    id: "fiz10-enerji-verim-zinciri-zor", subject: "fizik", topic: "enerji", grade: 9, level: 3,
    aile: "enerji-verim-zinciri",
    unit: "MW", decimals: 1,
    scenarios: [
      { // k1 termik santral: yakıt → kazan → türbin → jeneratör
        vars: { E: { values: [500, 600, 800, 1000] }, e1: { values: [85, 90] }, e2: { values: [40, 45, 50] }, e3: { values: [95, 98] } },
        where: [tieYok("E * e1 / 100 * e2 / 100 * e3 / 100", 10)],
        answer: "E * e1 / 100 * e2 / 100 * e3 / 100",
        distractors: ["E * (e1 + e2 + e3) / 300", "E * e2 / 100", "E * e1 / 100 * e2 / 100", "E * (1 - e1 / 100) * (1 - e2 / 100) * (1 - e3 / 100)"],
        figure: (v, f) => zincirFig(f, { kut: [{ ad: FC(f, "Yakıt", "Fuel", "Brennstoff"), alt: v.E + " MJ/s" }, { ad: FC(f, "Kazan", "Boiler", "Kessel"), alt: yz(f, v.e1) }, { ad: FC(f, "Türbin", "Turbine", "Turbine"), alt: yz(f, v.e2) }, { ad: FC(f, "Jeneratör", "Generator", "Generator"), alt: yz(f, v.e3) }], sag: [FC(f, "elektrik gücü = ?", "electric power = ?", "elektr. Leistung = ?")] }),
        text: X((w) => w("Bir termik santralde yakıt saniyede {E} MJ kimyasal enerji açığa çıkarıyor. Kazan bu enerjinin yüzde {e1} kadarını buhara aktarıyor; türbin buharın enerjisinin yüzde {e2} kadarını dönme enerjisine, jeneratör de dönme enerjisinin yüzde {e3} kadarını elektrik enerjisine dönüştürüyor. Santralin elektrik gücü kaç MW'tır?",
          "In a thermal power station the fuel releases {E} MJ of chemical energy each second. The boiler passes {e1}% of this energy to the steam; the turbine turns {e2}% of the steam's energy into rotational energy, and the generator turns {e3}% of the rotational energy into electrical energy. What is the electrical power of the station, in MW?",
          "In einem Wärmekraftwerk setzt der Brennstoff pro Sekunde {E} MJ chemische Energie frei. Der Kessel gibt {e1} % davon an den Dampf ab; die Turbine wandelt {e2} % der Dampfenergie in Rotationsenergie um und der Generator {e3} % der Rotationsenergie in elektrische Energie. Wie groß ist die elektrische Leistung des Kraftwerks in MW?")),
        steps: X((w) => [
          w("Her aşama bir öncekinin çıkışını giriş olarak alır; toplam verim = {=e1/100}·{=e2/100}·{=e3/100} = {=e1*e2*e3/1000000:3}.", "Each stage takes the previous stage's output as its input; overall efficiency = {=e1/100}·{=e2/100}·{=e3/100} = {=e1*e2*e3/1000000:3}.", "Jede Stufe erhält die Ausgabe der vorigen; Gesamtwirkungsgrad = {=e1/100}·{=e2/100}·{=e3/100} = {=e1*e2*e3/1000000:3}."),
          w("P = {E}·{=e1*e2*e3/1000000:3} = {=E*e1*e2*e3/1000000:1} MW.", "P = {E}·{=e1*e2*e3/1000000:3} = {=E*e1*e2*e3/1000000:1} MW.", "P = {E}·{=e1*e2*e3/1000000:3} = {=E*e1*e2*e3/1000000:1} MW.")]),
      },
      { // k2 vinç: şebeke → motor → makara düzeneği → yük; çekilen enerji
        vars: { m: { values: [400, 500, 800, 1000] }, h: { values: [12, 15, 20, 24] }, e1: { values: [80, 90] }, e2: { values: [50, 60, 75] } },
        where: [tieYok("m * 10 * h / (e1 / 100 * e2 / 100) / 1000", 10)],
        answer: "m * 10 * h / (e1 / 100 * e2 / 100) / 1000", unit: "kJ",
        distractors: ["m * 10 * h / 1000", "m * 10 * h * e1 / 100 * e2 / 100 / 1000", "m * 10 * h / (e1 / 100) / 1000", "m * 10 * h / ((e1 + e2) / 200) / 1000"],
        figure: (v, f) => zincirFig(f, { kut: [{ ad: FC(f, "Şebeke", "Grid", "Netz"), alt: "E = ?" }, { ad: "Motor", alt: yz(f, v.e1) }, { ad: FC(f, "Makara", "Pulley", "Seilzug"), alt: yz(f, v.e2) }, { ad: FC(f, "Yük", "Load", "Last"), alt: v.m + " kg" }], sag: ["h = " + v.h + " m"] }),
        text: X((w) => w("Bir şantiye vinci {m} kg kütleli bir yükü {h} m yukarı çıkarıyor. Vincin elektrik motoru şebekeden aldığı enerjinin yüzde {e1} kadarını mekanik enerjiye çeviriyor; motor ile yük arasındaki makara düzeneği de kendisine gelen enerjinin yüzde {e2} kadarını yüke aktarıyor. Bu iş için vinç şebekeden kaç kJ elektrik enerjisi çeker? (g = 10 m/s²)",
          "A building-site crane raises a load of {m} kg by {h} m. The crane's electric motor turns {e1}% of the energy it takes from the grid into mechanical energy, and the pulley system between the motor and the load passes {e2}% of the energy it receives to the load. How many kJ of electrical energy does the crane take from the grid for this? (g = 10 m/s²)",
          "Ein Baukran hebt eine Last von {m} kg um {h} m an. Sein Elektromotor wandelt {e1} % der aus dem Netz bezogenen Energie in mechanische Energie um, und der Seilzug zwischen Motor und Last gibt {e2} % der erhaltenen Energie an die Last weiter. Wie viele kJ elektrische Energie bezieht der Kran dafür aus dem Netz? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Yükün kazandığı potansiyel enerji: {m}·10·{h} = {=m*10*h} J. Toplam verim: {=e1/100}·{=e2/100} = {=e1*e2/10000}.", "Potential energy gained by the load: {m}·10·{h} = {=m*10*h} J. Overall efficiency: {=e1/100}·{=e2/100} = {=e1*e2/10000}.", "Von der Last gewonnene Lageenergie: {m}·10·{h} = {=m*10*h} J. Gesamtwirkungsgrad: {=e1/100}·{=e2/100} = {=e1*e2/10000}."),
          w("E = {=m*10*h}/{=e1*e2/10000} = {=m*10*h/(e1*e2/10000):0} J ≈ {=m*10*h/(e1*e2/10000)/1000:1} kJ.", "E = {=m*10*h}/{=e1*e2/10000} = {=m*10*h/(e1*e2/10000):0} J ≈ {=m*10*h/(e1*e2/10000)/1000:1} kJ.", "E = {=m*10*h}/{=e1*e2/10000} = {=m*10*h/(e1*e2/10000):0} J ≈ {=m*10*h/(e1*e2/10000)/1000:1} kJ.")]),
      },
      { // k3 elektrikli bisiklet: bilinmeyen aşamanın verimi
        vars: { E: { values: [30, 40, 50, 60] }, e1: { values: [80, 85, 90] }, m: { values: [80, 90, 100] }, h: { values: [20, 25, 30, 40] } },
        where: ["m * 10 * h / (E * 1000 * e1 / 100) * 100 >= 50", "m * 10 * h / (E * 1000 * e1 / 100) * 100 <= 95", tieYok("m * 10 * h / (E * 1000 * e1 / 100) * 100", 10)],
        answer: "m * 10 * h / (E * 1000 * e1 / 100) * 100", unit: "%",
        distractors: ["m * 10 * h / (E * 1000) * 100", "m * 10 * h / (E * 1000) * 100 * e1 / 100", "100 - m * 10 * h / (E * 1000 * e1 / 100) * 100", "m * h / (E * 1000 * e1 / 100) * 100"],
        figure: (v, f) => zincirFig(f, { kut: [{ ad: FC(f, "Batarya", "Battery", "Akku"), alt: v.E + " kJ" }, { ad: "Motor", alt: yz(f, v.e1) }, { ad: FC(f, "Zincir", "Chain", "Kette"), alt: FC(f, "% ?", "? %", "? %") }, { ad: FC(f, "Bisiklet", "Bicycle", "Fahrrad"), alt: "Δh = " + v.h + " m" }], sag: ["m = " + v.m + " kg"] }),
        text: X((w) => w("Elektrikli bir bisikletin bataryası, sürücüsüyle birlikte kütlesi {m} kg olan bisikleti sabit süratle {h} m yükseğe çıkarırken {E} kJ enerji veriyor. Motor bataryadan aldığı enerjinin yüzde {e1} kadarını mekanik enerjiye çeviriyor. Sürtünmeler yalnız zincir ve dişlilerde olduğuna göre zincir ve dişli düzeneğinin verimi yüzde kaçtır? (g = 10 m/s²; sürücü pedal çevirmiyor.)",
          "While raising the bicycle, whose mass with the rider is {m} kg, at constant speed by {h} m, the battery of an electric bicycle gives out {E} kJ of energy. The motor turns {e1}% of the energy it takes from the battery into mechanical energy. If friction occurs only in the chain and gears, what is the efficiency of the chain-and-gear system, in percent? (g = 10 m/s²; the rider does not pedal.)",
          "Während das E-Bike, das mit Fahrer {m} kg wiegt, mit konstanter Geschwindigkeit {h} m höher fährt, gibt sein Akku {E} kJ Energie ab. Der Motor wandelt {e1} % der aus dem Akku bezogenen Energie in mechanische Energie um. Wie groß ist der Wirkungsgrad von Kette und Zahnrädern in Prozent, wenn Reibung nur dort auftritt? (g = 10 m/s²; der Fahrer tritt nicht in die Pedale.)")),
        steps: X((w) => [
          w("Motorun verdiği mekanik enerji: {E}·{=e1/100} = {=E*e1/100} kJ. Bisikletin kazandığı potansiyel enerji: {m}·10·{h} = {=m*10*h} J = {=m*10*h/1000} kJ.", "Mechanical energy from the motor: {E}·{=e1/100} = {=E*e1/100} kJ. Potential energy gained by the bicycle: {m}·10·{h} = {=m*10*h} J = {=m*10*h/1000} kJ.", "Mechanische Energie des Motors: {E}·{=e1/100} = {=E*e1/100} kJ. Gewonnene Lageenergie: {m}·10·{h} = {=m*10*h} J = {=m*10*h/1000} kJ."),
          w("Verim = {=m*10*h/1000}/{=E*e1/100}·100 = %{=m*10*h/(E*1000*e1/100)*100:1}.", "Efficiency = {=m*10*h/1000}/{=E*e1/100}·100 = {=m*10*h/(E*1000*e1/100)*100:1}%.", "Wirkungsgrad = {=m*10*h/1000}/{=E*e1/100}·100 = {=m*10*h/(E*1000*e1/100)*100:1} %.")]),
      },
      { // k4 otomobil: aktarma organlarında ısıya dönüşen enerji (ara aşamanın kaybı)
        vars: { E: { values: [400, 500, 600, 800] }, e1: { values: [25, 30, 35] }, e2: { values: [80, 85, 90] } },
        where: [tieYok("E * e1 / 100 * (1 - e2 / 100)", 10)],
        answer: "E * e1 / 100 * (1 - e2 / 100)", unit: "kJ",
        distractors: ["E * (1 - e2 / 100)", "E * (1 - e1 / 100)", "E * e1 / 100 * e2 / 100", "E * (1 - e1 / 100 * e2 / 100)"],
        figure: (v, f) => zincirFig(f, { kut: [{ ad: FC(f, "Yakıt", "Fuel", "Kraftstoff"), alt: v.E + " kJ" }, { ad: "Motor", alt: yz(f, v.e1) }, { ad: FC(f, "Aktarma", "Drivetrain", "Antrieb"), alt: yz(f, v.e2) }, { ad: FC(f, "Tekerlek", "Wheels", "Räder") }], sag: [FC(f, "aktarmada ısı = ?", "heat in drivetrain = ?", "Wärme im Antrieb = ?")] }),
        text: X((w) => w("Bir otomobilde belli bir sürede yanan yakıt {E} kJ kimyasal enerji veriyor. Motor bu enerjinin yüzde {e1} kadarını mekanik enerjiye çeviriyor; vites kutusu ve diğer aktarma organları da motordan aldıkları enerjinin yüzde {e2} kadarını tekerleklere iletiyor. Bu sürede yalnız aktarma organlarında kaç kJ enerji ısıya dönüşür?",
          "In a car the fuel burned during a certain time gives {E} kJ of chemical energy. The engine turns {e1}% of this energy into mechanical energy, and the gearbox and the other drivetrain parts pass {e2}% of the energy they receive from the engine to the wheels. How many kJ of energy turn into heat in the drivetrain alone during this time?",
          "In einem Auto liefert der in einer bestimmten Zeit verbrannte Kraftstoff {E} kJ chemische Energie. Der Motor wandelt {e1} % davon in mechanische Energie um, und Getriebe und übriger Antrieb geben {e2} % der vom Motor erhaltenen Energie an die Räder weiter. Wie viele kJ Energie werden in dieser Zeit allein im Antrieb zu Wärme?")),
        steps: X((w) => [
          w("Aktarma organlarına giren enerji, motorun çıkışıdır: {E}·{=e1/100} = {=E*e1/100} kJ.", "The energy entering the drivetrain is the engine's output: {E}·{=e1/100} = {=E*e1/100} kJ.", "Die in den Antrieb gelangende Energie ist die Ausgabe des Motors: {E}·{=e1/100} = {=E*e1/100} kJ."),
          w("Bunun yüzde {=100-e2} kadarı ısıya dönüşür: {=E*e1/100}·{=(100-e2)/100} = {=E*e1/100*(1-e2/100):1} kJ.", "{=100-e2}% of it turns into heat: {=E*e1/100}·{=(100-e2)/100} = {=E*e1/100*(1-e2/100):1} kJ.", "{=100-e2} % davon werden zu Wärme: {=E*e1/100}·{=(100-e2)/100} = {=E*e1/100*(1-e2/100):1} kJ.")]),
      },
      { // k5 pompaj depolamalı santral: pompalanan enerjinin geri kazanılan kısmı
        vars: { E: { values: [200, 300, 400, 500] }, e1: { values: [80, 85, 90] }, e2: { values: [85, 90] } },
        where: [tieYok("E * e1 / 100 * e2 / 100", 10)],
        answer: "E * e1 / 100 * e2 / 100", unit: "MWh",
        distractors: ["E * e1 / 100", "E * (e1 + e2) / 200", "E * (1 - e1 / 100 * e2 / 100)", "E / (e1 / 100 * e2 / 100)"],
        figure: (v, f) => zincirFig(f, { kut: [{ ad: FC(f, "Şebeke", "Grid", "Netz"), alt: v.E + " MWh" }, { ad: FC(f, "Pompa", "Pump", "Pumpe"), alt: yz(f, v.e1) }, { ad: FC(f, "Üst göl", "Upper lake", "Oberbecken") }, { ad: FC(f, "Türbin", "Turbine", "Turbine"), alt: yz(f, v.e2) }], sag: [FC(f, "geri alınan = ?", "returned = ?", "zurück = ?")] }),
        text: X((w) => w("Pompaj depolamalı bir santral, elektriğin ucuz olduğu gece saatlerinde şebekeden {E} MWh enerji çekerek alttaki gölden üstteki göle su pompalıyor. Pompalar çektikleri enerjinin yüzde {e1} kadarını suyun potansiyel enerjisine çeviriyor. Gündüz bu su türbinlerden geri akıtılıyor ve türbin-jeneratör grubu suyun potansiyel enerjisinin yüzde {e2} kadarını elektriğe dönüştürüyor. Gündüz şebekeye kaç MWh enerji geri verilir?",
          "A pumped-storage station draws {E} MWh from the grid at night, when electricity is cheap, to pump water from a lower lake to an upper lake. The pumps turn {e1}% of the energy they draw into potential energy of the water. During the day the water flows back through the turbines, and the turbine-generator set turns {e2}% of the water's potential energy into electricity. How many MWh are returned to the grid during the day?",
          "Ein Pumpspeicherkraftwerk bezieht nachts, wenn Strom billig ist, {E} MWh aus dem Netz und pumpt Wasser vom Unter- ins Oberbecken. Die Pumpen wandeln {e1} % der bezogenen Energie in Lageenergie des Wassers um. Tagsüber fließt das Wasser durch die Turbinen zurück, und der Turbinen-Generator-Satz wandelt {e2} % dieser Lageenergie in Elektrizität um. Wie viele MWh werden tagsüber ins Netz zurückgegeben?")),
        steps: X((w) => [
          w("Üst göldeki suyun kazandığı potansiyel enerji: {E}·{=e1/100} = {=E*e1/100} MWh.", "Potential energy gained by the water in the upper lake: {E}·{=e1/100} = {=E*e1/100} MWh.", "Lageenergie des Wassers im Oberbecken: {E}·{=e1/100} = {=E*e1/100} MWh."),
          w("Geri verilen = {=E*e1/100}·{=e2/100} = {=E*e1/100*e2/100:1} MWh.", "Returned = {=E*e1/100}·{=e2/100} = {=E*e1/100*e2/100:1} MWh.", "Zurückgegeben = {=E*e1/100}·{=e2/100} = {=E*e1/100*e2/100:1} MWh.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
