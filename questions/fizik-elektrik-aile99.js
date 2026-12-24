// FİZİK · Elektrik (10. sınıf, zor) — aile-99 (#109): aynı suyu ısıtan iki ısıtıcının tek tek, seri ve
// paralel bağlanınca geçen süreleri; eşit parçalara kesilip yan yana bağlanan telin direnci ve gücü.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile99.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // Devre: altta üreteç, üstte bağlantı biçimi o.tip: "tek" | "seri" | "paralel" | "demet" (n tel yan yana) | "karma"
  const devreFig = (f, o) => {
    const s = f.svg(480, 220), L = 40, Rt = 300, yt = 70, yb = 186;
    s.add(f.line(L, yt, L, yb), f.line(Rt, yt, Rt, yb), f.line(L, yb, 135, yb), f.battery(135, yb, 205, yb, ""), f.line(205, yb, Rt, yb), f.text(170, yb + 26, o.ur || "V", { size: 12 }));
    if (o.tip === "tek") s.add(f.line(L, yt, 110, yt), f.resistor(110, yt, 230, yt, o.e[0]), f.line(230, yt, Rt, yt));
    else if (o.tip === "seri") s.add(f.resistor(L, yt, 170, yt, o.e[0]), f.resistor(170, yt, Rt, yt, o.e[1]));
    else if (o.tip === "paralel") {
      const y1 = yt - 26, y2 = yt + 26;
      s.add(f.line(L, yt, 100, yt), f.line(240, yt, Rt, yt), f.line(100, y1, 100, y2), f.line(240, y1, 240, y2), f.dot(100, yt), f.dot(240, yt),
        f.resistor(100, y1, 240, y1, o.e[0]), f.resistor(100, y2, 240, y2, ""), f.text(170, y2 + 22, o.e[1]));
    } else if (o.tip === "demet") {
      const n = Math.min(o.n, 5), h = 16 * (n - 1);
      s.add(f.line(L, yt, 100, yt), f.line(240, yt, Rt, yt), f.line(100, yt - h / 2, 100, yt + h / 2, "ln thick"), f.line(240, yt - h / 2, 240, yt + h / 2, "ln thick"));
      for (let i = 0; i < n; i++) s.add(f.line(100, yt - h / 2 + 16 * i, 240, yt - h / 2 + 16 * i));
      s.add(f.text(170, yt - h / 2 - 14, o.e[0], { size: 12 }));
    } else if (o.tip === "karma") {
      const y1 = yt - 14, y2 = yt + 14;
      s.add(f.resistor(L, yt, 150, yt, o.e[0]), f.line(150, y1, 150, y2), f.line(Rt - 40, y1, Rt - 40, y2), f.line(150, y1, Rt - 40, y1), f.line(150, y2, Rt - 40, y2), f.line(Rt - 40, yt, Rt, yt), f.text(205, y2 + 18, o.e[1], { size: 12 }));
    }
    (o.sag || []).forEach((t, i) => s.add(f.text(318, 110 + 20 * i, t, { a: "start" })));
    return s;
  };

  // ---------- Aile "elektrik-isitici-sure" (10 | elektrik | zor) ----------
  QB.add({
    id: "fiz10-elektrik-isitici-seri-paralel-sure-zor", subject: "fizik", topic: "elektrik", grade: 10, level: 3,
    aile: "elektrik-isitici-sure",
    unit: "dk", decimals: 1,
    scenarios: [
      { // k1 seri
        vars: { t1: { values: [6, 8, 10, 12, 15] }, t2: { values: [9, 10, 18, 20, 24] } },
        where: ["t1 != t2"],
        answer: "t1 + t2",
        distractors: ["t1 * t2 / (t1 + t2)", "(t1 + t2) / 2", "max(t1, t2)", "2 * (t1 + t2)"],
        figure: (v, f) => devreFig(f, { tip: "seri", e: ["K", "L"], sag: ["K: " + v.t1 + " dk", "L: " + v.t2 + " dk", FC(f, "seri: ? dk", "series: ? min", "Reihe: ? min")] }),
        text: X((w) => w("Aynı üretece tek başına bağlanan K ısıtıcısı bir kaptaki suyu {t1} dakikada, L ısıtıcısı aynı suyu {t2} dakikada kaynatıyor. K ve L seri bağlanıp aynı üretece bağlanırsa aynı su kaç dakikada kaynar? (Üretecin iç direnci ve ısı kayıpları önemsizdir; dirençler değişmez.)",
          "Connected alone to the same source, heater K boils the water in a pot in {t1} minutes and heater L boils the same water in {t2} minutes. If K and L are connected in series to the same source, in how many minutes does the same water boil? (The source's internal resistance and heat losses are negligible; resistances do not change.)",
          "Allein an dieselbe Quelle angeschlossen, bringt Heizer K das Wasser in einem Topf in {t1} Minuten zum Sieden, Heizer L dasselbe Wasser in {t2} Minuten. In wie vielen Minuten siedet dasselbe Wasser, wenn K und L in Reihe an dieselbe Quelle geschaltet werden? (Innenwiderstand und Wärmeverluste vernachlässigbar; Widerstände unverändert.)")),
        steps: X((w) => [
          w("Gereken enerji E = (V²/R)·t aynıdır, yani R ile t doğru orantılıdır: R<sub>K</sub> ∝ {t1}, R<sub>L</sub> ∝ {t2}.", "The required energy E = (V²/R)·t is the same, so R is proportional to t: R<sub>K</sub> ∝ {t1}, R<sub>L</sub> ∝ {t2}.", "Die nötige Energie E = (V²/R)·t ist gleich, also ist R proportional zu t: R<sub>K</sub> ∝ {t1}, R<sub>L</sub> ∝ {t2}."),
          w("Seride R = R<sub>K</sub> + R<sub>L</sub> → t = {t1} + {t2} = {=t1+t2:1} dk.", "In series R = R<sub>K</sub> + R<sub>L</sub> → t = {t1} + {t2} = {=t1+t2:1} min.", "In Reihe R = R<sub>K</sub> + R<sub>L</sub> → t = {t1} + {t2} = {=t1+t2:1} min.")]),
      },
      { // k2 paralel
        vars: { t1: { values: [6, 10, 12, 15, 20] }, t2: { values: [12, 15, 30, 60] } },
        where: ["t1 != t2", tieYok("t1 * t2 / (t1 + t2)", 10)],
        answer: "t1 * t2 / (t1 + t2)",
        distractors: ["t1 + t2", "(t1 + t2) / 2", "min(t1, t2) / 2", "t1 * t2 / (t1 + t2) * 2"],
        figure: (v, f) => devreFig(f, { tip: "paralel", e: ["K", "L"], sag: ["K: " + v.t1 + " dk", "L: " + v.t2 + " dk", FC(f, "paralel: ? dk", "parallel: ? min", "parallel: ? min")] }),
        text: X((w) => w("Aynı üretece tek başına bağlanan K ısıtıcısı bir demlikteki suyu {t1} dakikada, L ısıtıcısı aynı suyu {t2} dakikada kaynatıyor. K ve L paralel bağlanıp aynı üretece bağlanırsa su kaç dakikada kaynar? (Üretecin iç direnci ve ısı kayıpları önemsizdir.)",
          "Connected alone to the same source, heater K boils the water in a kettle in {t1} minutes and heater L in {t2} minutes. If K and L are connected in parallel to the same source, in how many minutes does the water boil? (The source's internal resistance and heat losses are negligible.)",
          "Allein an dieselbe Quelle angeschlossen, bringt Heizer K das Wasser in einem Kessel in {t1} Minuten zum Sieden, Heizer L in {t2} Minuten. In wie vielen Minuten siedet das Wasser, wenn K und L parallel an dieselbe Quelle geschaltet werden? (Innenwiderstand und Wärmeverluste vernachlässigbar.)")),
        steps: X((w) => [
          w("Paralelde her ısıtıcı yine V gerilimindedir; birim zamanda verilen enerji payları toplanır: 1/t = 1/{t1} + 1/{t2}.", "In parallel each heater still has voltage V; the fractions of the job done per minute add: 1/t = 1/{t1} + 1/{t2}.", "Parallel liegt an jedem Heizer weiter V; die pro Minute erledigten Anteile addieren sich: 1/t = 1/{t1} + 1/{t2}."),
          w("t = {t1}·{t2}/({t1} + {t2}) = {=t1*t2/(t1+t2):1} dk.", "t = {t1}·{t2}/({t1} + {t2}) = {=t1*t2/(t1+t2):1} min.", "t = {t1}·{t2}/({t1} + {t2}) = {=t1*t2/(t1+t2):1} min.")]),
      },
      { // k3 paralel süreden L'nin tek başına süresi
        vars: { t1: { values: [10, 12, 15, 20] }, tp: { values: [4, 6, 8, 9] } },
        where: ["tp < t1 - 1", tieYok("t1 * tp / (t1 - tp)", 10)],
        answer: "t1 * tp / (t1 - tp)",
        distractors: ["t1 - tp", "t1 * tp / (t1 + tp)", "t1 + tp", "2 * tp"],
        figure: (v, f) => devreFig(f, { tip: "paralel", e: ["K", "L"], sag: ["K: " + v.t1 + " dk", FC(f, "paralel: ", "parallel: ", "parallel: ") + v.tp + " dk", FC(f, "L tek başına: ?", "L alone: ?", "L allein: ?")] }),
        text: X((w) => w("K ısıtıcısı bir üretece tek başına bağlandığında bir kaptaki suyu {t1} dakikada kaynatıyor. K ile L ısıtıcıları paralel bağlanıp aynı üretece bağlandığında aynı su {tp} dakikada kaynıyor. L ısıtıcısı aynı üretece tek başına bağlansaydı su kaç dakikada kaynardı? (Üretecin iç direnci ve ısı kayıpları önemsizdir.)",
          "Connected alone to a source, heater K boils the water in a pot in {t1} minutes. With heaters K and L in parallel on the same source, the same water boils in {tp} minutes. In how many minutes would the water boil if L alone were connected to the source? (The source's internal resistance and heat losses are negligible.)",
          "Allein an eine Quelle angeschlossen, bringt Heizer K das Wasser in einem Topf in {t1} Minuten zum Sieden. Mit K und L parallel an derselben Quelle siedet dasselbe Wasser in {tp} Minuten. In wie vielen Minuten würde es mit L allein sieden? (Innenwiderstand und Wärmeverluste vernachlässigbar.)")),
        steps: X((w) => [
          w("Paralelde 1/{tp} = 1/{t1} + 1/t<sub>L</sub>.", "In parallel 1/{tp} = 1/{t1} + 1/t<sub>L</sub>.", "Parallel gilt 1/{tp} = 1/{t1} + 1/t<sub>L</sub>."),
          w("t<sub>L</sub> = {t1}·{tp}/({t1} − {tp}) = {=t1*tp/(t1-tp):1} dk.", "t<sub>L</sub> = {t1}·{tp}/({t1} − {tp}) = {=t1*tp/(t1-tp):1} min.", "t<sub>L</sub> = {t1}·{tp}/({t1} − {tp}) = {=t1*tp/(t1-tp):1} min.")]),
      },
      { // k4 direnç değerlerinden seri süre
        vars: { R1: { values: [20, 30, 40, 50] }, R2: { values: [10, 20, 60, 80] }, t: { values: [5, 6, 8, 10] } },
        where: ["R1 != R2", tieYok("t * (R1 + R2) / R1", 10)],
        answer: "t * (R1 + R2) / R1",
        distractors: ["t * R1 / (R1 + R2)", "t * R2 / R1", "t * (R1 + R2) / R2", "t * R1 * R2 / (R1 + R2) / R1"],
        figure: (v, f) => devreFig(f, { tip: "seri", e: ["R₁ = " + v.R1 + " Ω", "R₂ = " + v.R2 + " Ω"], sag: [FC(f, "R₁ tek başına: ", "R₁ alone: ", "R₁ allein: ") + v.t + " dk"] }),
        text: X((w) => w("Direnci {R1} Ω olan bir ısıtıcı bir üretece tek başına bağlandığında bir miktar suyu {t} dakikada istenen sıcaklığa getiriyor. Bu ısıtıcıya {R2} Ω'luk ikinci bir ısıtıcı seri bağlanıp aynı üretece bağlanırsa aynı su, aynı sıcaklığa kaç dakikada gelir? (Üretecin iç direnci ve ısı kayıpları önemsizdir; ikisi de aynı kabın içindedir.)",
          "A heater of resistance {R1} Ω, connected alone to a source, brings some water to the desired temperature in {t} minutes. If a second heater of {R2} Ω is connected in series with it on the same source, in how many minutes does the same water reach the same temperature? (The source's internal resistance and heat losses are negligible; both heaters are in the same pot.)",
          "Ein Heizer mit {R1} Ω bringt, allein an eine Quelle angeschlossen, eine Wassermenge in {t} Minuten auf die gewünschte Temperatur. In wie vielen Minuten erreicht dasselbe Wasser diese Temperatur, wenn ein zweiter Heizer mit {R2} Ω in Reihe an dieselbe Quelle geschaltet wird? (Innenwiderstand und Wärmeverluste vernachlässigbar; beide Heizer sind im selben Topf.)")),
        steps: X((w) => [
          w("Toplam güç P = V²/R<sub>eş</sub>; seride R<sub>eş</sub> = {R1} + {R2} = {=R1+R2} Ω.", "Total power P = V²/R<sub>eq</sub>; in series R<sub>eq</sub> = {R1} + {R2} = {=R1+R2} Ω.", "Gesamtleistung P = V²/R<sub>ers</sub>; in Reihe R<sub>ers</sub> = {R1} + {R2} = {=R1+R2} Ω."),
          w("Aynı enerji için süre R<sub>eş</sub> ile orantılı: t' = {t}·{=R1+R2}/{R1} = {=t*(R1+R2)/R1:1} dk.", "For the same energy the time is proportional to R<sub>eq</sub>: t' = {t}·{=R1+R2}/{R1} = {=t*(R1+R2)/R1:1} min.", "Für dieselbe Energie ist die Zeit proportional zu R<sub>ers</sub>: t' = {t}·{=R1+R2}/{R1} = {=t*(R1+R2)/R1:1} min.")]),
      },
      { // k5 paralel çalışırken biri bozuluyor
        vars: { t1: { values: [10, 12, 15, 20] }, t2: { values: [15, 20, 30] }, ta: { values: [2, 3, 4] } },
        where: ["t1 != t2", "ta * (1 / t1 + 1 / t2) < 0.8", tieYok("ta + (1 - ta * (1 / t1 + 1 / t2)) * t1", 10)],
        answer: "ta + (1 - ta * (1 / t1 + 1 / t2)) * t1",
        distractors: ["ta + t1", "t1 * t2 / (t1 + t2)", "t1 - ta", "ta + (1 - ta / t1) * t1"],
        figure: (v, f) => devreFig(f, { tip: "paralel", e: ["K", "L"], sag: ["K: " + v.t1 + " dk", "L: " + v.t2 + " dk", FC(f, "L, ", "L fails after ", "L fällt nach ") + v.ta + FC(f, ". dk bozuluyor", " min", " min aus")] }),
        text: X((w) => w("Tek başına bağlandıklarında bir kaptaki suyu K ısıtıcısı {t1} dakikada, L ısıtıcısı {t2} dakikada kaynatmaktadır. İkisi paralel bağlanıp aynı üretece bağlanıyor; {ta} dakika sonra L ısıtıcısı bozuluyor ve yalnız K çalışmaya devam ediyor. Su, ısıtma başladıktan kaç dakika sonra kaynar? (Üretecin iç direnci ve ısı kayıpları önemsizdir.)",
          "Connected alone, heater K boils the water in a pot in {t1} minutes and heater L in {t2} minutes. They are connected in parallel to the same source; after {ta} minutes heater L breaks down and only K keeps working. How many minutes after heating began does the water boil? (The source's internal resistance and heat losses are negligible.)",
          "Allein angeschlossen bringt Heizer K das Wasser in einem Topf in {t1} Minuten zum Sieden, Heizer L in {t2} Minuten. Beide werden parallel an dieselbe Quelle geschaltet; nach {ta} Minuten fällt L aus, und nur K arbeitet weiter. Wie viele Minuten nach Beginn siedet das Wasser? (Innenwiderstand und Wärmeverluste vernachlässigbar.)")),
        steps: X((w) => [
          w("İlk {ta} dakikada yapılan iş payı: {ta}·(1/{t1} + 1/{t2}) = {=ta*(1/t1+1/t2):3}.", "Fraction done in the first {ta} minutes: {ta}·(1/{t1} + 1/{t2}) = {=ta*(1/t1+1/t2):3}.", "In den ersten {ta} Minuten erledigter Anteil: {ta}·(1/{t1} + 1/{t2}) = {=ta*(1/t1+1/t2):3}."),
          w("Kalan pay {=1-ta*(1/t1+1/t2):3}; K bunu {=1-ta*(1/t1+1/t2):3}·{t1} = {=(1-ta*(1/t1+1/t2))*t1:2} dakikada bitirir. Toplam {=ta+(1-ta*(1/t1+1/t2))*t1:1} dk.", "Remaining fraction {=1-ta*(1/t1+1/t2):3}; K finishes it in {=1-ta*(1/t1+1/t2):3}·{t1} = {=(1-ta*(1/t1+1/t2))*t1:2} minutes. Total {=ta+(1-ta*(1/t1+1/t2))*t1:1} min.", "Restanteil {=1-ta*(1/t1+1/t2):3}; K schafft ihn in {=1-ta*(1/t1+1/t2):3}·{t1} = {=(1-ta*(1/t1+1/t2))*t1:2} Minuten. Insgesamt {=ta+(1-ta*(1/t1+1/t2))*t1:1} min.")]),
      },
    ],
  });

  // ---------- Aile "elektrik-tel-kesme-demet" (10 | elektrik | zor) ----------
  QB.add({
    id: "fiz10-elektrik-tel-kesme-demet-zor", subject: "fizik", topic: "elektrik", grade: 10, level: 3,
    aile: "elektrik-tel-kesme-demet",
    unit: "Ω", decimals: 2,
    scenarios: [
      { // k1 demetin direnci
        vars: { R: { values: [36, 48, 64, 72, 90, 100] }, n: { values: [2, 3, 4] } },
        where: [tieYok("R / (n * n)", 100)],
        answer: "R / (n * n)",
        distractors: ["R / n", "R * n", "R", "R / (2 * n)"],
        figure: (v, f) => devreFig(f, { tip: "demet", n: v.n, e: [v.n + FC(f, " parça yan yana", " pieces side by side", " Stücke nebeneinander")], sag: ["R = " + v.R + " Ω", f.t({ tr: "R_{eş} = ?", en: "R_{eq} = ?", de: "R_{ers} = ?" })] }),
        text: X((w) => w("Direnci {R} Ω olan düzgün bir tel {n} eşit parçaya kesiliyor ve parçalar yan yana getirilip uçlarından birleştirilerek (paralel) tek bir demet yapılıyor. Demetin uçları arasındaki direnç kaç Ω'dur?",
          "A uniform wire of resistance {R} Ω is cut into {n} equal pieces, and the pieces are laid side by side and joined at their ends (in parallel) to form a single bundle. What is the resistance between the ends of the bundle, in Ω?",
          "Ein gleichmäßiger Draht mit {R} Ω wird in {n} gleiche Stücke geschnitten; die Stücke werden nebeneinandergelegt und an den Enden verbunden (parallel) zu einem Bündel. Wie groß ist der Widerstand zwischen den Enden des Bündels in Ω?")),
        steps: X((w) => [
          w("Her parçanın boyu L/{n} olduğundan direnci {R}/{n} = {=R/n} Ω.", "Each piece is 1/{n} of the wire: its resistance is {R}/{n} = {=R/n} Ω.", "Jedes Stück ist 1/{n} des Drahtes: Widerstand {R}/{n} = {=R/n} Ω."),
          w("{n} özdeş parça paralel: {=R/n}/{n} = {=R/(n*n):2} Ω.", "{n} identical pieces in parallel: {=R/n}/{n} = {=R/(n*n):2} Ω.", "{n} gleiche Stücke parallel: {=R/n}/{n} = {=R/(n*n):2} Ω.")]),
      },
      { // k2 aynı gerilimde güç oranı
        vars: { n: { values: [2, 3, 4, 5] } },
        answer: "n * n", unit: "", decimals: 0,
        distractors: ["n", "1 / (n * n)", "2 * n", "n * n * n"],
        figure: (v, f) => devreFig(f, { tip: "demet", n: v.n, e: [v.n + FC(f, " parça yan yana", " pieces side by side", " Stücke nebeneinander")], sag: ["P' / P = ?"] }),
        text: X((w) => w("Bir ısıtıcının teli sabit gerilimli bir prize bağlıyken P gücü harcıyor. Tel {n} eşit parçaya kesilip parçalar yan yana birleştirilerek (paralel) aynı prize bağlanırsa harcanan güç P'nin kaç katı olur? (Telin özdirenci sıcaklıkla değişmiyor kabul ediliyor.)",
          "The wire of a heater uses power P when connected to an outlet of constant voltage. If the wire is cut into {n} equal pieces that are joined side by side (in parallel) and connected to the same outlet, how many times P is the power used? (Assume the wire's resistivity does not change with temperature.)",
          "Der Draht eines Heizers nimmt an einer Steckdose mit konstanter Spannung die Leistung P auf. Wie viel Mal P beträgt die Leistung, wenn der Draht in {n} gleiche Stücke geschnitten wird, die nebeneinander (parallel) verbunden an dieselbe Steckdose kommen? (Der spezifische Widerstand ändert sich nicht mit der Temperatur.)")),
        steps: X((w) => [
          w("Yeni direnç R/{n}² = R/{=n*n} olur.", "The new resistance is R/{n}² = R/{=n*n}.", "Der neue Widerstand ist R/{n}² = R/{=n*n}."),
          w("P = V²/R olduğundan güç {=n*n} katına çıkar.", "Since P = V²/R, the power becomes {=n*n} times as large.", "Wegen P = V²/R wird die Leistung {=n*n}-mal so groß.")]),
      },
      { // k3 iki parça paralel, kalanlar seri
        vars: { R: { values: [40, 60, 80, 100, 120] }, n: { values: [3, 4, 5] } },
        where: [tieYok("R * (2 * n - 3) / (2 * n)", 100)],
        answer: "R * (2 * n - 3) / (2 * n)",
        distractors: ["R / (n * n)", "R * (n - 2) / n", "R * (n - 1) / n", "R / (2 * n)"],
        figure: (v, f) => devreFig(f, { tip: "karma", e: [(v.n - 2) + FC(f, " parça seri", " pieces in series", " Stücke in Reihe"), FC(f, "2 parça yan yana", "2 pieces side by side", "2 Stücke nebeneinander")], sag: ["R = " + v.R + " Ω", f.t({ tr: "R_{eş} = ?", en: "R_{eq} = ?", de: "R_{ers} = ?" })] }),
        text: X((w) => w("Direnci {R} Ω olan düzgün bir tel {n} eşit parçaya kesiliyor. Parçalardan ikisi yan yana birleştirilerek (paralel) bir çift yapılıyor; kalan {=n-2} parça uç uca eklenip (seri) bu çifte seri bağlanıyor. Oluşan düzeneğin uçları arasındaki direnç kaç Ω'dur?",
          "A uniform wire of resistance {R} Ω is cut into {n} equal pieces. Two of the pieces are joined side by side (in parallel) to form a pair; the remaining {=n-2} pieces are joined end to end (in series) and connected in series with this pair. What is the resistance between the ends of the arrangement, in Ω?",
          "Ein gleichmäßiger Draht mit {R} Ω wird in {n} gleiche Stücke geschnitten. Zwei Stücke werden nebeneinander (parallel) zu einem Paar verbunden; die übrigen {=n-2} Stücke werden hintereinander (in Reihe) mit diesem Paar verbunden. Wie groß ist der Widerstand zwischen den Enden der Anordnung in Ω?")),
        steps: X((w) => [
          w("Her parça {R}/{n} = {=R/n:2} Ω; paralel çift {=R/n:2}/2 = {=R/(2*n):2} Ω.", "Each piece is {R}/{n} = {=R/n:2} Ω; the parallel pair is {=R/n:2}/2 = {=R/(2*n):2} Ω.", "Jedes Stück hat {R}/{n} = {=R/n:2} Ω; das parallele Paar {=R/n:2}/2 = {=R/(2*n):2} Ω."),
          w("Seri parçalar {=n-2}·{=R/n:2} = {=(n-2)*R/n:2} Ω → toplam {=R*(2*n-3)/(2*n):2} Ω.", "The series pieces give {=n-2}·{=R/n:2} = {=(n-2)*R/n:2} Ω → total {=R*(2*n-3)/(2*n):2} Ω.", "Die Reihenstücke ergeben {=n-2}·{=R/n:2} = {=(n-2)*R/n:2} Ω → insgesamt {=R*(2*n-3)/(2*n):2} Ω.")]),
      },
      { // k4 demetin direncinden telin ilk direnci
        vars: { Rd: { values: [1.5, 2, 2.5, 4, 5] }, n: { values: [2, 3, 4] } },
        answer: "Rd * n * n", decimals: 1,
        distractors: ["Rd * n", "Rd / (n * n)", "Rd * n * n * n", "Rd + n"],
        figure: (v, f) => devreFig(f, { tip: "demet", n: v.n, e: [v.n + FC(f, " parça yan yana", " pieces side by side", " Stücke nebeneinander")], sag: [f.t({ tr: "R_{demet}", en: "R_{bundle}", de: "R_{Bündel}" }) + " = " + f.n(v.Rd) + " Ω", FC(f, "ilk R = ?", "original R = ?", "ursprüngliches R = ?")] }),
        text: X((w) => w("Düzgün bir tel {n} eşit parçaya kesilip parçalar yan yana birleştirilerek (paralel) bir demet yapılıyor. Demetin uçları arasındaki direnç {Rd} Ω ölçüldüğüne göre telin kesilmeden önceki direnci kaç Ω'dur?",
          "A uniform wire is cut into {n} equal pieces that are joined side by side (in parallel) to form a bundle. The resistance between the ends of the bundle is measured as {Rd} Ω. What was the resistance of the wire before it was cut, in Ω?",
          "Ein gleichmäßiger Draht wird in {n} gleiche Stücke geschnitten, die nebeneinander (parallel) zu einem Bündel verbunden werden. Zwischen den Enden des Bündels misst man {Rd} Ω. Wie groß war der Widerstand des Drahtes vor dem Schneiden in Ω?")),
        steps: X((w) => [
          w("Paralel {n} özdeş parça: her birinin direnci {n}·{Rd} = {=n*Rd} Ω.", "{n} identical pieces in parallel: each has {n}·{Rd} = {=n*Rd} Ω.", "{n} gleiche Stücke parallel: jedes hat {n}·{Rd} = {=n*Rd} Ω."),
          w("Tel {n} parçanın uç uca toplamıdır: R = {n}·{=n*Rd} = {=n*n*Rd:1} Ω.", "The wire is the {n} pieces end to end: R = {n}·{=n*Rd} = {=n*n*Rd:1} Ω.", "Der Draht besteht aus {n} Stücken hintereinander: R = {n}·{=n*Rd} = {=n*n*Rd:1} Ω.")]),
      },
      { // k5 demetle kaynatma süresi
        vars: { t: { values: [16, 18, 24, 32, 36] }, n: { values: [2, 3] } },
        answer: "t / (n * n)", unit: "dk", decimals: 1,
        distractors: ["t / n", "t * n * n", "t * n", "t / (2 * n)"],
        figure: (v, f) => devreFig(f, { tip: "demet", n: v.n, e: [v.n + FC(f, " parça yan yana", " pieces side by side", " Stücke nebeneinander")], sag: [FC(f, "tek tel: ", "single wire: ", "ein Draht: ") + v.t + " dk", FC(f, "demet: ? dk", "bundle: ? min", "Bündel: ? min")] }),
        text: X((w) => w("Bir su ısıtıcısının teli, iç direnci önemsiz bir üretece bağlandığında bir kaptaki suyu {t} dakikada kaynatıyor. Tel {n} eşit parçaya kesilip parçalar yan yana birleştirilerek (paralel) aynı üretece bağlanırsa aynı su kaç dakikada kaynar? (Isı kayıpları önemsizdir; özdirenç değişmiyor kabul ediliyor.)",
          "The wire of a water heater, connected to a source of negligible internal resistance, boils the water in a pot in {t} minutes. If the wire is cut into {n} equal pieces that are joined side by side (in parallel) and connected to the same source, in how many minutes does the same water boil? (Heat losses are negligible; assume the resistivity does not change.)",
          "Der Draht eines Wasserkochers bringt, an eine Quelle mit vernachlässigbarem Innenwiderstand angeschlossen, das Wasser in einem Topf in {t} Minuten zum Sieden. In wie vielen Minuten siedet dasselbe Wasser, wenn der Draht in {n} gleiche Stücke geschnitten und diese nebeneinander (parallel) an dieselbe Quelle angeschlossen werden? (Wärmeverluste vernachlässigbar; spezifischer Widerstand unverändert.)")),
        steps: X((w) => [
          w("Demetin direnci R/{=n*n}, gücü {=n*n} katıdır.", "The bundle's resistance is R/{=n*n}, its power {=n*n} times as large.", "Das Bündel hat R/{=n*n}, seine Leistung ist {=n*n}-mal so groß."),
          w("Aynı enerji için süre de aynı oranda kısalır: {t}/{=n*n} = {=t/(n*n):1} dk.", "For the same energy the time drops to 1/{=n*n}: {t}/{=n*n} = {=t/(n*n):1} min.", "Für dieselbe Energie sinkt die Zeit auf 1/{=n*n}: {t}/{=n*n} = {=t/(n*n):1} min.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
