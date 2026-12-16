// FİZİK · Madde ve özellikleri (9. sınıf bankası, kolay) — aile-97 (#103): kılcal borularda sıvının
// yükselmesi (ya da cıvada alçalması) ile boru yarıçapı arasındaki ters orantı (h ∝ 1/r) ve kapalı
// bir kaptaki gazın özkütlesinin sıkıştırma, genişletme, ekleme ve boşaltma ile değişimi.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile97.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // Kap + iki kılcal boru. o: {w1, w2 (piksel boru iç genişlikleri), h1, h2 (piksel; + yükselme, − alçalma), et1, et2, hEt1, hEt2, sivi}
  const kilcalFig = (f, o) => {
    const s = f.svg(340, 220), y0 = 138, xa = 30, xb = 250, cls = o.sivi || "liq";
    const k1 = 100 - o.w1 / 2 - 2, k2 = 100 + o.w1 / 2 + 2, k3 = 196 - o.w2 / 2 - 2, k4 = 196 + o.w2 / 2 + 2;
    s.add(f.rect(xa, y0, k1 - xa, 62, cls), f.rect(k2, y0, k3 - k2, 62, cls), f.rect(k4, y0, xb - k4, 62, cls), f.rect(xa, 190, xb - xa, 10, cls));
    s.add(f.line(xa, 200, xb, 200, "ln"), f.line(xa, 80, xa, 200, "ln"), f.line(xb, 80, xb, 200, "ln"));
    [[100, o.w1, o.h1, o.et1, o.hEt1], [196, o.w2, o.h2, o.et2, o.hEt2]].forEach(([cx, w, h, et, hEt]) => {
      const top = 36, bot = 190, yl = y0 - h;
      s.add(f.rect(cx - w / 2, yl, w, bot - yl, cls), f.line(cx - w / 2 - 2, top, cx - w / 2 - 2, bot, "ln"), f.line(cx + w / 2 + 2, top, cx + w / 2 + 2, bot, "ln"));
      if (hEt) s.add(f.dashed(cx + w / 2 + 2, yl, cx + w / 2 + 26, yl), f.dimV(cx + w / 2 + 20, Math.min(y0, yl), Math.max(y0, yl), hEt));
      s.add(f.text(cx, top - 12, et, { size: 12 }));
    });
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 22 + 20 * i, t, { a: "end" })));
    return s;
  };

  // Şırınga (yandan): gövde, gaz bölgesi, piston kolu. o: {L1 (gaz boyu, piksel), L2 (yeni boy, kesikli), et, sag}
  const siringaFig = (f, o) => {
    const s = f.svg(340, 170), y = 60, h = 44, x0 = 40;
    s.add(f.rect(x0, y, 220, h, "ln"), f.rect(x0, y, o.L1, h, "liq"), f.rect(x0 - 10, y + h / 2 - 4, 10, 8, "obj"));
    s.add(f.rect(x0 + o.L1, y + 2, 8, h - 4, "obj"), f.line(x0 + o.L1 + 8, y + h / 2, x0 + o.L1 + 80, y + h / 2, "ln thick"), f.rect(x0 + o.L1 + 80, y + 8, 8, h - 16, "obj"));
    s.add(f.text(x0 + o.L1 / 2, y + h / 2, o.gazEt || FC(f, "hava", "air", "Luft"), { size: 12 }));
    if (o.L2) s.add(f.dashed(x0 + o.L2, y - 10, x0 + o.L2, y + h + 10), f.arrow(x0 + o.L1 + 40, y + h + 22, x0 + o.L2 + 40, y + h + 22, "acc"));
    s.add(f.dimH(x0, x0 + o.L1, y - 16, o.et));
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 136 + 18 * i - 18 * ((o.sag || []).length - 1), t, { a: "end" })));
    return s;
  };
  // Kapalı kap (top, tüp): o: {et, sag, pompa, vana}
  const kapFig = (f, o) => {
    const s = f.svg(340, 170), cx = 120, cy = 92;
    if (o.tup) s.add(f.rect(cx - 70, cy - 34, 140, 68, "liq"), f.rect(cx - 70, cy - 34, 140, 68, "ln"), f.rect(cx + 70, cy - 8, 18, 16, "obj"));
    else s.add(f.circle(cx, cy, 52, "liq"), f.circle(cx, cy, 52, "ln"));
    s.add(f.text(cx, cy, o.et, { size: 13 }));
    if (o.pompa) s.add(f.line(cx + 52, cy, cx + 100, cy, "ln thick"), f.rect(cx + 100, cy - 14, 54, 28, "obj"), f.arrow(cx + 92, cy - 20, cx + 60, cy - 20, "acc"), f.text(cx + 127, cy + 30, FC(f, "pompa", "pump", "Pumpe"), { size: 12, cls: "mut" }));
    if (o.vana) s.add(f.arrow(cx + 92, cy, cx + 130, cy - 22, "acc"), f.text(cx + 134, cy - 30, FC(f, "gaz çıkışı", "gas out", "Gas strömt aus"), { a: "start", size: 12, cls: "mut" }));
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 22 + 20 * i, t, { a: "end" })));
    return s;
  };

  QB.add({
    id: "fiz9-madde-kilcal-yukselme-kolay", subject: "fizik", topic: "madde", grade: 9, level: 1,
    aile: "madde-kilcal-yukselme",
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 ince borudaki yükselme
        vars: { r1: { values: [0.4, 0.5, 0.6, 0.8] }, h1: { values: [2, 3, 4, 5] }, r2: { values: [0.2, 0.25, 0.3, 1, 1.2] } },
        where: ["abs(r1 - r2) > 0.05", tieYok("h1 * r1 / r2", 10)],
        answer: "h1 * r1 / r2",
        distractors: ["h1 * r2 / r1", "h1 * r1 * r1 / (r2 * r2)", "h1", "h1 * (r1 + r2) / r1"],
        figure: (v, f) => kilcalFig(f, { w1: 8 * v.r1 / 0.4, w2: 8 * v.r2 / 0.4, h1: 50, h2: Math.min(96, Math.max(10, 50 * v.r1 / v.r2)), et1: "r₁ = " + f.n(v.r1) + " mm", et2: "r₂ = " + f.n(v.r2) + " mm", hEt1: f.n(v.h1) + " cm", hEt2: "h = ?" }),
        text: X((w) => w("İç yarıçapı {r1} mm olan cam bir kılcal boru suya daldırıldığında su boruda kaptaki su yüzeyinden {h1} cm yükseliyor. Aynı camdan yapılmış, iç yarıçapı {r2} mm olan bir boruda su kaç cm yükselir? (Yükselme, yarıçapla ters orantılıdır.)",
          "When a glass capillary tube with an inner radius of {r1} mm is dipped in water, the water rises {h1} cm above the water surface in the dish. How many cm does water rise in a tube of the same glass with an inner radius of {r2} mm? (The rise is inversely proportional to the radius.)",
          "Taucht man eine Glaskapillare mit {r1} mm Innenradius in Wasser, steigt das Wasser {h1} cm über die Wasseroberfläche im Gefäß. Wie viele cm steigt Wasser in einem Rohr aus demselben Glas mit {r2} mm Innenradius? (Die Steighöhe ist umgekehrt proportional zum Radius.)")),
        steps: X((w) => [
          w("h·r sabittir: {h1}·{r1} = h·{r2}.", "h·r is constant: {h1}·{r1} = h·{r2}.", "h·r ist konstant: {h1}·{r1} = h·{r2}."),
          w("h = {h1}·{r1}/{r2} = {=h1*r1/r2:1} cm.", "h = {h1}·{r1}/{r2} = {=h1*r1/r2:1} cm.", "h = {h1}·{r1}/{r2} = {=h1*r1/r2:1} cm.")]),
      },
      { // k2 istenen yükselme için çap
        vars: { d1: { values: [0.6, 0.8, 1, 1.2] }, h1: { values: [3, 4, 5, 6] }, h2: { values: [2, 8, 10, 12, 15] } },
        where: ["abs(h1 - h2) > 0.5", tieYok("d1 * h1 / h2", 100)],
        answer: "d1 * h1 / h2", unit: "mm", decimals: 2,
        distractors: ["d1 * h2 / h1", "d1 * sqrt(h1 / h2)", "d1 * h1 / h2 / 2", "d1 * (h1 / h2) * (h1 / h2)"],
        figure: (v, f) => kilcalFig(f, { w1: 10 * v.d1, w2: Math.max(3, Math.min(20, 10 * v.d1 * v.h1 / v.h2)), h1: 40, h2: Math.min(96, 40 * v.h2 / v.h1), et1: "d₁ = " + f.n(v.d1) + " mm", et2: "d = ?", hEt1: f.n(v.h1) + " cm", hEt2: f.n(v.h2) + " cm" }),
        text: X((w) => w("Bir öğrenci iç çapı {d1} mm olan kılcal boruda renkli suyun {h1} cm yükseldiğini görüyor. Aynı camdan yapılmış bir boruda suyun {h2} cm yükselmesini istiyor. Bu borunun iç çapı kaç mm olmalıdır?",
          "A student sees coloured water rise {h1} cm in a capillary tube with an inner diameter of {d1} mm. They want the water to rise {h2} cm in a tube of the same glass. What inner diameter, in mm, should that tube have?",
          "Eine Schülerin sieht gefärbtes Wasser in einer Kapillare mit {d1} mm Innendurchmesser {h1} cm hoch steigen. In einem Rohr aus demselben Glas soll das Wasser {h2} cm steigen. Welchen Innendurchmesser in mm muss dieses Rohr haben?")),
        steps: X((w) => [
          w("Yükselme çapla ters orantılıdır: h·d sabittir.", "The rise is inversely proportional to the diameter: h·d is constant.", "Die Steighöhe ist umgekehrt proportional zum Durchmesser: h·d ist konstant."),
          w("d = {d1}·{h1}/{h2} = {=d1*h1/h2:2} mm.", "d = {d1}·{h1}/{h2} = {=d1*h1/h2:2} mm.", "d = {d1}·{h1}/{h2} = {=d1*h1/h2:2} mm.")]),
      },
      { // k3 yükselmelerden yarıçap oranı
        vars: { hK: { values: [3, 4, 6, 8] }, hL: { values: [2, 5, 9, 10, 12] } },
        where: ["abs(hK - hL) > 0.5", tieYok("hL / hK", 100)],
        answer: "hL / hK", unit: "", decimals: 2,
        distractors: ["hK / hL", "hK * hK / (hL * hL)", "sqrt(hL / hK)", "(hL - hK) / hK"],
        figure: (v, f) => kilcalFig(f, { w1: 8 * Math.sqrt(v.hL / v.hK) * 1.2, w2: 8 / Math.sqrt(v.hL / v.hK) * 1.2, h1: 36 * Math.sqrt(v.hK / v.hL) * 1.3, h2: Math.min(96, 36 * Math.sqrt(v.hL / v.hK) * 1.3), et1: "K", et2: "L", hEt1: v.hK + " cm", hEt2: v.hL + " cm", sag: ["r_K / r_L = ?"] }),
        text: X((w) => w("Aynı camdan yapılmış K ve L kılcal boruları aynı kaptaki suya daldırılıyor. Su K borusunda {hK} cm, L borusunda {hL} cm yükseliyor. K borusunun iç yarıçapının L borusununkine oranı (r<sub>K</sub>/r<sub>L</sub>) kaçtır?",
          "Capillary tubes K and L, made of the same glass, are dipped into water in the same dish. The water rises {hK} cm in K and {hL} cm in L. What is the ratio of the inner radius of K to that of L (r<sub>K</sub>/r<sub>L</sub>)?",
          "Die Kapillaren K und L aus demselben Glas werden ins Wasser desselben Gefäßes getaucht. Das Wasser steigt in K {hK} cm und in L {hL} cm. Wie groß ist das Verhältnis der Innenradien r<sub>K</sub>/r<sub>L</sub>?")),
        steps: X((w) => [
          w("h ∝ 1/r olduğundan r<sub>K</sub>/r<sub>L</sub> = h<sub>L</sub>/h<sub>K</sub>.", "Since h ∝ 1/r, r<sub>K</sub>/r<sub>L</sub> = h<sub>L</sub>/h<sub>K</sub>.", "Wegen h ∝ 1/r gilt r<sub>K</sub>/r<sub>L</sub> = h<sub>L</sub>/h<sub>K</sub>."),
          w("r<sub>K</sub>/r<sub>L</sub> = {hL}/{hK} = {=hL/hK:2}.", "r<sub>K</sub>/r<sub>L</sub> = {hL}/{hK} = {=hL/hK:2}.", "r<sub>K</sub>/r<sub>L</sub> = {hL}/{hK} = {=hL/hK:2}.")]),
      },
      { // k4 kesit alanı k katı boru
        vars: { h1: { values: [3, 4, 6, 8, 9] }, k: { values: [4, 9, 16] } },
        where: [tieYok("h1 / sqrt(k)", 10)],
        answer: "h1 / sqrt(k)",
        distractors: ["h1 / k", "h1 * sqrt(k)", "h1 * k", "h1 / (2 * k)"],
        figure: (v, f) => kilcalFig(f, { w1: 6, w2: 6 * Math.sqrt(v.k), h1: 72, h2: 72 / Math.sqrt(v.k), et1: "A", et2: v.k + "A", hEt1: v.h1 + " cm", hEt2: "h = ?" }),
        text: X((w) => w("Aynı camdan yapılmış iki kılcal borudan ikincisinin iç kesit alanı birincininkinin {k} katıdır. Suya daldırıldıklarında birinci boruda su {h1} cm yükseliyor. İkinci boruda su kaç cm yükselir?",
          "Of two capillary tubes made of the same glass, the inner cross-sectional area of the second is {k} times that of the first. When they are dipped in water, the water rises {h1} cm in the first tube. How many cm does it rise in the second tube?",
          "Von zwei Kapillaren aus demselben Glas hat die zweite die {k}-fache innere Querschnittsfläche der ersten. In Wasser getaucht steigt das Wasser in der ersten {h1} cm. Wie viele cm steigt es in der zweiten?")),
        steps: X((w) => [
          w("Kesit alanı A = π·r²: alan {k} katı ise yarıçap √{k} = {=sqrt(k)} katıdır.", "Area A = π·r²: {k} times the area means √{k} = {=sqrt(k)} times the radius.", "Fläche A = π·r²: die {k}-fache Fläche bedeutet den √{k} = {=sqrt(k)}-fachen Radius."),
          w("h ∝ 1/r → h = {h1}/{=sqrt(k)} = {=h1/sqrt(k):1} cm.", "h ∝ 1/r → h = {h1}/{=sqrt(k)} = {=h1/sqrt(k):1} cm.", "h ∝ 1/r → h = {h1}/{=sqrt(k)} = {=h1/sqrt(k):1} cm.")]),
      },
      { // k5 cıvada alçalma
        vars: { r1: { values: [0.5, 0.8, 1] }, c1: { values: [6, 8, 9, 12] }, r2: { values: [0.4, 1.2, 1.5, 2] } },
        where: ["abs(r1 - r2) > 0.05", tieYok("c1 * r1 / r2", 10)],
        answer: "c1 * r1 / r2", unit: "mm",
        distractors: ["c1 * r2 / r1", "c1", "c1 * r1 * r1 / (r2 * r2)", "c1 * (r2 - r1)"],
        figure: (v, f) => kilcalFig(f, { sivi: "liq3", w1: 8 * v.r1 / 0.5, w2: Math.min(24, 8 * v.r2 / 0.5), h1: -40, h2: -Math.max(8, Math.min(50, 40 * v.r1 / v.r2)), et1: "r₁ = " + f.n(v.r1) + " mm", et2: "r₂ = " + f.n(v.r2) + " mm", hEt1: f.n(v.c1) + " mm", hEt2: "?" }),
        text: X((w) => w("Cıvaya daldırılan, iç yarıçapı {r1} mm olan cam bir boruda cıva yüzeyi kaptaki cıva yüzeyinden {c1} mm aşağıda kalıyor. İç yarıçapı {r2} mm olan aynı cinsten bir boruda cıva yüzeyi kaptakinden kaç mm aşağıda kalır? (Alçalma, yarıçapla ters orantılıdır.)",
          "In a glass tube with an inner radius of {r1} mm dipped in mercury, the mercury surface stays {c1} mm below the mercury surface in the dish. How many mm below the dish level does the mercury stay in a similar tube with an inner radius of {r2} mm? (The depression is inversely proportional to the radius.)",
          "In einem in Quecksilber getauchten Glasrohr mit {r1} mm Innenradius bleibt die Quecksilberoberfläche {c1} mm unter der im Gefäß. Wie viele mm darunter bleibt sie in einem gleichartigen Rohr mit {r2} mm Innenradius? (Die Absenkung ist umgekehrt proportional zum Radius.)")),
        steps: X((w) => [
          w("Cıva camı ıslatmaz, bu yüzden boruda alçalır; alçalma da 1/r ile orantılıdır: c·r sabit.", "Mercury does not wet glass, so it is depressed in the tube; the depression is also proportional to 1/r: c·r is constant.", "Quecksilber benetzt Glas nicht und wird im Rohr abgesenkt; auch die Absenkung ist proportional zu 1/r: c·r ist konstant."),
          w("c = {c1}·{r1}/{r2} = {=c1*r1/r2:1} mm.", "c = {c1}·{r1}/{r2} = {=c1*r1/r2:1} mm.", "c = {c1}·{r1}/{r2} = {=c1*r1/r2:1} mm.")]),
      },
    ],
  });

  // ---------- Aile "madde-gaz-ozkutle" (9 | madde | kolay) ----------
  QB.add({
    id: "fiz9-madde-gaz-ozkutle-degisim-kolay", subject: "fizik", topic: "madde", grade: 9, level: 1,
    aile: "madde-gaz-ozkutle",
    unit: "kg/m³", decimals: 1,
    scenarios: [
      { // k1 şırıngada sıkıştırma
        vars: { d1: { values: [1.2, 1.3] }, V1: { values: [40, 50, 60] }, V2: { values: [10, 15, 20, 25, 30] } },
        where: ["V2 < V1", tieYok("d1 * V1 / V2", 10)],
        answer: "d1 * V1 / V2",
        distractors: ["d1 * V2 / V1", "d1", "d1 * (V1 - V2) / V2", "d1 + V1 / V2"],
        figure: (v, f) => siringaFig(f, { L1: 150, L2: (150 * v.V2) / v.V1, et: "V₁ = " + v.V1 + " mL", sag: ["d₁ = " + f.n(v.d1) + " kg/m³", "V₂ = " + v.V2 + " mL"] }),
        text: X((w) => w("Ucu parmakla sıkıca kapatılmış bir şırıngada {V1} mL hava vardır ve havanın özkütlesi {d1} kg/m³'tür. Piston itilerek havanın hacmi {V2} mL'ye indiriliyor; hava dışarı kaçmıyor. Şırıngadaki havanın yeni özkütlesi kaç kg/m³'tür?",
          "A syringe sealed with a finger holds {V1} mL of air with a density of {d1} kg/m³. The piston is pushed in until the air occupies {V2} mL; no air escapes. What is the new density of the air in the syringe, in kg/m³?",
          "Eine mit dem Finger fest verschlossene Spritze enthält {V1} mL Luft mit der Dichte {d1} kg/m³. Der Kolben wird hineingedrückt, bis die Luft {V2} mL einnimmt; es entweicht keine Luft. Wie groß ist die neue Dichte der Luft in kg/m³?")),
        steps: X((w) => [
          w("Hava kaçmadığı için kütlesi değişmez: d₁·V₁ = d₂·V₂.", "No air escapes, so its mass is unchanged: d₁·V₁ = d₂·V₂.", "Es entweicht keine Luft, die Masse bleibt gleich: d₁·V₁ = d₂·V₂."),
          w("d₂ = {d1}·{V1}/{V2} = {=d1*V1/V2:1} kg/m³.", "d₂ = {d1}·{V1}/{V2} = {=d1*V1/V2:1} kg/m³.", "d₂ = {d1}·{V1}/{V2} = {=d1*V1/V2:1} kg/m³.")]),
      },
      { // k2 sabit hacimli topa hava ekleme
        vars: { V: { values: [4, 5, 6, 8] }, d1: { values: [1.2, 1.5, 2] }, dm: { values: [2, 3, 4, 6] } },
        where: [tieYok("d1 + dm / V", 10)],
        answer: "d1 + dm / V",
        distractors: ["dm / V", "d1 * dm / V", "(d1 + dm) / V", "d1 + dm * V"],
        figure: (v, f) => kapFig(f, { et: "V = " + v.V + " L", pompa: true, sag: ["d₁ = " + f.n(v.d1) + " kg/m³", "+" + v.dm + " g"] }),
        text: X((w) => w("Hacmi {V} L olan bir basketbol topunun içindeki havanın özkütlesi {d1} kg/m³'tür. Pompayla topa {dm} g daha hava basılıyor; topun hacmi değişmiyor. Toptaki havanın yeni özkütlesi kaç kg/m³'tür? (1 g/L = 1 kg/m³)",
          "The air inside a basketball of volume {V} L has a density of {d1} kg/m³. A pump forces {dm} g more air into the ball; the ball's volume does not change. What is the new density of the air in the ball, in kg/m³? (1 g/L = 1 kg/m³)",
          "Die Luft in einem Basketball mit {V} L Volumen hat die Dichte {d1} kg/m³. Mit einer Pumpe werden weitere {dm} g Luft hineingepumpt; das Volumen des Balls ändert sich nicht. Wie groß ist die neue Dichte der Luft im Ball in kg/m³? (1 g/L = 1 kg/m³)")),
        steps: X((w) => [
          w("Toptaki hava kütlesi önce {d1}·{V} = {=d1*V:1} g, pompadan sonra {=d1*V+dm:1} g olur.", "The air mass is first {d1}·{V} = {=d1*V:1} g, and {=d1*V+dm:1} g after pumping.", "Die Luftmasse ist zuerst {d1}·{V} = {=d1*V:1} g, nach dem Pumpen {=d1*V+dm:1} g."),
          w("d₂ = {=d1*V+dm:1} g / {V} L = {=d1+dm/V:1} kg/m³.", "d₂ = {=d1*V+dm:1} g / {V} L = {=d1+dm/V:1} kg/m³.", "d₂ = {=d1*V+dm:1} g / {V} L = {=d1+dm/V:1} kg/m³.")]),
      },
      { // k3 genişletme: istenen özkütle için hacim
        vars: { d1: { values: [1.2, 1.5, 1.8] }, V1: { values: [20, 30, 40] }, kk: { values: [2, 3, 4] }, d2: "d1 / kk" },
        answer: "V1 * d1 / d2", unit: "mL", decimals: 0,
        distractors: ["V1 * d2 / d1", "V1 + d1 / d2", "V1 * kk * kk", "V1 / kk"],
        figure: (v, f) => siringaFig(f, { L1: 150 / v.kk, L2: 150, et: "V₁ = " + v.V1 + " mL", sag: ["d₁ = " + f.n(v.d1) + " kg/m³", "d₂ = " + f.n(v.d2, 2) + " kg/m³"] }),
        text: X((w) => w("Ucu kapalı bir şırıngada {V1} mL gaz vardır ve gazın özkütlesi {d1} kg/m³'tür. Piston dışarı çekilerek gazın özkütlesi {d2} kg/m³'e düşürülüyor; gaz kaçmıyor. Gazın yeni hacmi kaç mL'dir?",
          "A sealed syringe contains {V1} mL of gas with a density of {d1} kg/m³. The piston is pulled out until the gas density falls to {d2} kg/m³; no gas escapes. What is the new volume of the gas, in mL?",
          "Eine verschlossene Spritze enthält {V1} mL Gas mit der Dichte {d1} kg/m³. Der Kolben wird herausgezogen, bis die Dichte auf {d2} kg/m³ sinkt; es entweicht kein Gas. Wie groß ist das neue Volumen des Gases in mL?")),
        steps: X((w) => [
          w("Kütle sabit: {d1}·{V1} = {d2}·V₂.", "The mass is constant: {d1}·{V1} = {d2}·V₂.", "Die Masse bleibt gleich: {d1}·{V1} = {d2}·V₂."),
          w("V₂ = {V1}·{d1}/{d2} = {=V1*d1/d2:0} mL.", "V₂ = {V1}·{d1}/{d2} = {=V1*d1/d2:0} mL.", "V₂ = {V1}·{d1}/{d2} = {=V1*d1/d2:0} mL.")]),
      },
      { // k4 eşit kütleli iki şırınga
        vars: { VK: { values: [20, 25, 30, 40] }, VL: { values: [35, 50, 60, 80] } },
        where: [tieYok("VL / VK", 100)],
        answer: "VL / VK", unit: "", decimals: 2,
        distractors: ["VK / VL", "VL * VL / (VK * VK)", "(VL - VK) / VK", "sqrt(VL / VK)"],
        figure: (v, f) => siringaFig(f, { L1: (150 * v.VK) / v.VL, et: "K: " + v.VK + " mL", gazEt: "K", sag: ["L: " + v.VL + " mL", "m_K = m_L"] }),
        text: X((w) => w("Ucu kapalı K ve L şırıngalarına eşit kütlede aynı gaz konuluyor. K'deki gazın hacmi {VK} mL, L'deki gazın hacmi {VL} mL'dir. K'deki gazın özkütlesinin L'dekine oranı (d<sub>K</sub>/d<sub>L</sub>) kaçtır?",
          "Equal masses of the same gas are put into sealed syringes K and L. The gas occupies {VK} mL in K and {VL} mL in L. What is the ratio of the gas density in K to that in L (d<sub>K</sub>/d<sub>L</sub>)?",
          "In die verschlossenen Spritzen K und L wird dieselbe Gasmasse desselben Gases gefüllt. Das Gas nimmt in K {VK} mL und in L {VL} mL ein. Wie groß ist das Verhältnis der Dichten d<sub>K</sub>/d<sub>L</sub>?")),
        steps: X((w) => [
          w("Kütleler eşit olduğunda özkütle hacimle ters orantılıdır: d<sub>K</sub>/d<sub>L</sub> = V<sub>L</sub>/V<sub>K</sub>.", "With equal masses, density is inversely proportional to volume: d<sub>K</sub>/d<sub>L</sub> = V<sub>L</sub>/V<sub>K</sub>.", "Bei gleicher Masse ist die Dichte umgekehrt proportional zum Volumen: d<sub>K</sub>/d<sub>L</sub> = V<sub>L</sub>/V<sub>K</sub>."),
          w("Oran = {VL}/{VK} = {=VL/VK:2}.", "Ratio = {VL}/{VK} = {=VL/VK:2}.", "Verhältnis = {VL}/{VK} = {=VL/VK:2}.")]),
      },
      { // k5 sabit hacimli tüpten gaz boşaltma
        vars: { d1: { values: [12, 18, 24, 30] }, p: { values: [20, 25, 40, 50, 60] } },
        where: [tieYok("d1 * (100 - p) / 100", 10)],
        answer: "d1 * (100 - p) / 100",
        distractors: ["d1 * p / 100", "d1", "d1 / (1 - p / 100)", "d1 - p / 10"],
        figure: (v, f) => kapFig(f, { tup: true, et: "d₁ = " + v.d1 + " kg/m³", vana: true, sag: ["%" + v.p + FC(f, " çıkıyor", " leaves", " strömt aus")] }),
        text: X((w) => w("Kapalı, sağlam bir çelik tüpteki gazın özkütlesi {d1} kg/m³'tür. Vana açılarak tüpteki gazın kütlesinin yüzde {p} kadarı dışarı bırakılıyor; tüpün hacmi değişmiyor. Tüpte kalan gazın özkütlesi kaç kg/m³'tür?",
          "The gas in a closed, rigid steel cylinder has a density of {d1} kg/m³. The valve is opened and {p}% of the gas, by mass, is let out; the cylinder's volume does not change. What is the density of the gas left in the cylinder, in kg/m³?",
          "Das Gas in einer geschlossenen, starren Stahlflasche hat die Dichte {d1} kg/m³. Durch das Ventil werden {p} % der Gasmasse abgelassen; das Volumen der Flasche bleibt gleich. Wie groß ist die Dichte des restlichen Gases in kg/m³?")),
        steps: X((w) => [
          w("Gaz tüpün tamamını doldurur, hacim aynı kalır; kütlenin yüzde {=100-p} kadarı kalır.", "The gas still fills the whole cylinder, so the volume is the same; {=100-p}% of the mass remains.", "Das Gas füllt weiter die ganze Flasche, das Volumen bleibt gleich; {=100-p} % der Masse bleiben."),
          w("d₂ = {d1}·{=(100-p)/100:2} = {=d1*(100-p)/100:1} kg/m³.", "d₂ = {d1}·{=(100-p)/100:2} = {=d1*(100-p)/100:1} kg/m³.", "d₂ = {d1}·{=(100-p)/100:2} = {=d1*(100-p)/100:1} kg/m³.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
