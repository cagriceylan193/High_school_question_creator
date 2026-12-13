// FİZİK · elektrik (10. sınıf, zor) — aile-27 (#38): üreteçten dış dirence aktarılan en büyük güç,
// kısa devre ve köprü dengesi (Wheatstone köprüsü, tel köprü).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile27.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";
  const met = (f, x, y, n) => f.olcuAleti(x, y, n, { r: 11, size: 12 });

  // Üreteç (E, r) ve üstte dış direnç(ler)den oluşan tek halkalı devre. o.ust: [[etiket, tür]] (tür: "R" | "reo" | "lamba")
  const halka = (f, v, o) => {
    const s = f.svg(330, 212), L = 50, Rt = 280, yt = 50, yb = 160;
    s.add(f.line(L, yt, L, yb), f.line(Rt, yt, Rt, yb), f.line(L, yb, 130, yb), f.battery(130, yb, 200, yb, ""), f.line(200, yb, Rt, yb),
      f.rect(90, yb + 22, 150, 22, "thin", 4), f.text(165, yb + 34, o.ur || "E, r", { size: 12 }));
    if (o.reo) s.add(f.resistor(L, yt, Rt, yt, ""), f.arrow(140, yt + 18, 190, yt - 18, "ln", 7), f.text(165, yt - 22, o.reo, { halo: true }));
    else s.add(f.resistor(L, yt, Rt, yt, o.R || "R"));
    if (o.not) o.not.forEach((t, i) => s.add(f.text(165, 92 + 20 * i, t, { halo: true })));
    return s;
  };

  // ---------- Aile "elektrik-en-buyuk-guc" (10 | elektrik | zor) ----------
  QB.add({
    id: "fiz10-elektrik-en-buyuk-guc-zor", subject: "fizik", topic: "elektrik", grade: 10, level: 3,
    aile: "elektrik-en-buyuk-guc",
    unit: "W", decimals: 1,
    scenarios: [
      { // k1 en büyük güç
        vars: { E: { values: [6, 12, 18, 24] }, r: { values: [1, 2, 3] } },
        answer: "E * E / (4 * r)",
        distractors: ["E * E / r", "E * E / (2 * r)", "E * E / (8 * r)", "E * E / (4 * r) * 2"],
        figure: (v, f) => halka(f, v, { ur: "E = " + f.n(v.E) + " V, r = " + f.n(v.r) + " Ω", reo: "R", not: ["P_R = ?"] }),
        text: X((w) => w("Emk'sı {E} V ve iç direnci {r} Ω olan bir üretecin uçlarına bir reosta (ayarlı direnç) bağlanıyor. Reostanın direnci, reostada harcanan güç en büyük olacak biçimde ayarlanıyor. Bu durumda reostada harcanan güç kaç W olur?",
          "A rheostat (variable resistor) is connected across a source of emf {E} V and internal resistance {r} Ω. The rheostat is set so that the power dissipated in it is as large as possible. What is this power, in W?",
          "An eine Quelle mit der Urspannung {E} V und dem Innenwiderstand {r} Ω wird ein Schiebewiderstand angeschlossen. Er wird so eingestellt, dass die in ihm umgesetzte Leistung möglichst groß ist. Wie groß ist diese Leistung in W?")),
        steps: X((w) => [
          w("P = E²·R/(R + r)² en büyük değerini R = r iken alır: R = {r} Ω.", "P = E²·R/(R + r)² is largest when R = r: R = {r} Ω.", "P = E²·R/(R + r)² ist für R = r am größten: R = {r} Ω."),
          w("I = {E}/(2·{r}) = {=E/(2*r):2} A, P = I²·R = {=E*E/(4*r):1} W.", "I = {E}/(2·{r}) = {=E/(2*r):2} A, P = I²·R = {=E*E/(4*r):1} W.", "I = {E}/(2·{r}) = {=E/(2*r):2} A, P = I²·R = {=E*E/(4*r):1} W.")]),
      },
      { // k2 eşit güç veren iki dirençten iç direnç
        vars: { R1: { values: [1, 2, 4] }, R2: { values: [4, 8, 9, 16, 18] } },
        where: ["R2 > R1", "abs(sqrt(R1 * R2) - round(sqrt(R1 * R2))) < 0.000001"],
        answer: "sqrt(R1 * R2)", unit: "Ω", decimals: 0,
        distractors: ["(R1 + R2) / 2", "R2 - R1", "R1 * R2 / (R1 + R2)", "R2 / R1"],
        figure: (v, f) => halka(f, v, { R: "R_1 / R_2", not: [FC(f, "P(R₁) = P(R₂)", "P(R₁) = P(R₂)", "P(R₁) = P(R₂)"), "r = ?"] }),
        text: X((w) => w("Bir üretecin uçlarına önce {R1} Ω'luk bir direnç, sonra onun yerine {R2} Ω'luk bir direnç bağlanıyor. İki durumda da dış dirençte harcanan güç aynı çıkıyor. Üretecin iç direnci kaç Ω'dur? (Üretecin emk'sı değişmiyor.)",
          "First a {R1} Ω resistor, then instead a {R2} Ω resistor is connected across a source. In both cases the power dissipated in the external resistor is the same. What is the internal resistance of the source, in Ω? (The emf does not change.)",
          "An eine Quelle wird zuerst ein {R1}-Ω-Widerstand und dann stattdessen ein {R2}-Ω-Widerstand angeschlossen. In beiden Fällen ist die im äußeren Widerstand umgesetzte Leistung gleich. Wie groß ist der Innenwiderstand der Quelle in Ω? (Die Urspannung ändert sich nicht.)")),
        steps: X((w) => [
          w("E²·R₁/(R₁ + r)² = E²·R₂/(R₂ + r)² → R₁·(R₂ + r)² = R₂·(R₁ + r)².", "E²·R₁/(R₁ + r)² = E²·R₂/(R₂ + r)² → R₁·(R₂ + r)² = R₂·(R₁ + r)².", "E²·R₁/(R₁ + r)² = E²·R₂/(R₂ + r)² → R₁·(R₂ + r)² = R₂·(R₁ + r)²."),
          w("Açılıp sadeleşince r² = R₁·R₂ = {=R1*R2} → r = {=sqrt(R1*R2)} Ω.", "Expanding and simplifying gives r² = R₁·R₂ = {=R1*R2} → r = {=sqrt(R1*R2)} Ω.", "Ausmultipliziert folgt r² = R₁·R₂ = {=R1*R2} → r = {=sqrt(R1*R2)} Ω.")]),
      },
      { // k3 R = k·r iken gücün en büyük güce oranı (yüzde)
        vars: { k: { values: [2, 3, 4, 9] }, r: { values: [1, 2] } },
        where: [tieYok("400 * k / ((1 + k) * (1 + k))", 1)],
        answer: "400 * k / ((1 + k) * (1 + k))", unit: "%", decimals: 0,
        distractors: ["100 / k", "100 * k / (1 + k)", "200 * k / ((1 + k) * (1 + k))", "100 * k / ((1 + k) * (1 + k))"],
        figure: (v, f) => halka(f, v, { ur: "r = " + f.n(v.r) + " Ω", R: "R = " + f.n(v.k * v.r) + " Ω", not: ["P / P_{max} = ?"] }),
        text: X((w) => w("İç direnci {r} Ω olan bir üretece bağlı dış direnç {=k*r} Ω'dur. Bu dirençte harcanan güç, aynı üreteçten dış dirence aktarılabilecek en büyük gücün yüzde kaçıdır?",
          "A source with internal resistance {r} Ω is connected to an external resistor of {=k*r} Ω. The power dissipated in this resistor is what percentage of the largest power the same source can deliver to an external resistor?",
          "Eine Quelle mit dem Innenwiderstand {r} Ω ist an einen äußeren Widerstand von {=k*r} Ω angeschlossen. Wie viel Prozent der größten Leistung, die dieselbe Quelle an einen äußeren Widerstand abgeben kann, wird in diesem Widerstand umgesetzt?")),
        steps: X((w) => [
          w("P = E²·R/(R + r)², P_max = E²/(4r). R = {k}·r için P/P_max = 4·{k}/(1 + {k})².", "P = E²·R/(R + r)², P_max = E²/(4r). For R = {k}·r, P/P_max = 4·{k}/(1 + {k})².", "P = E²·R/(R + r)², P_max = E²/(4r). Für R = {k}·r gilt P/P_max = 4·{k}/(1 + {k})²."),
          w("Oran = {=4*k}/{=(1+k)*(1+k)} ≈ %{=400*k/((1+k)*(1+k)):0}.", "Ratio = {=4*k}/{=(1+k)*(1+k)} ≈ {=400*k/((1+k)*(1+k)):0}%.", "Verhältnis = {=4*k}/{=(1+k)*(1+k)} ≈ {=400*k/((1+k)*(1+k)):0} %.")]),
      },
      { // k4 verimden dış direnç
        vars: { eta: { values: [60, 75, 80] }, r: { values: [1, 2, 3] } },
        answer: "eta * r / (100 - eta)", unit: "Ω", decimals: 1,
        distractors: ["r", "eta * r / 100", "(100 - eta) * r / eta", "2 * r"],
        figure: (v, f) => halka(f, v, { ur: "E, r = " + f.n(v.r) + " Ω", reo: "R = ?", not: [FC(f, "verim: %", "efficiency: ", "Wirkungsgrad: ") + v.eta + FC(f, "", "%", " %")] }),
        text: X((w) => w("İç direnci {r} Ω olan bir akü, bir reostayı besliyor. Akünün ürettiği gücün yüzde {eta} kadarının reostada harcanması isteniyor (kalan kısım akünün iç direncinde ısıya dönüşüyor). Reostanın direnci kaç Ω'a ayarlanmalıdır?",
          "A battery with internal resistance {r} Ω supplies a rheostat. It is required that {eta}% of the power produced by the battery be used in the rheostat (the rest turns into heat in the internal resistance). To how many ohms must the rheostat be set?",
          "Ein Akku mit dem Innenwiderstand {r} Ω versorgt einen Schiebewiderstand. {eta} % der vom Akku erzeugten Leistung sollen im Schiebewiderstand umgesetzt werden (der Rest wird im Innenwiderstand zu Wärme). Auf wie viel Ω muss er eingestellt werden?")),
        steps: X((w) => [
          w("Aynı akım geçtiğinden güçler dirençlerle orantılıdır: R/(R + r) = {eta}/100.", "The same current flows, so powers are proportional to resistances: R/(R + r) = {eta}/100.", "Es fließt derselbe Strom, die Leistungen verhalten sich wie die Widerstände: R/(R + r) = {eta}/100."),
          w("R = {eta}·{r}/(100 − {eta}) = {=eta*r/(100-eta):1} Ω.", "R = {eta}·{r}/(100 − {eta}) = {=eta*r/(100-eta):1} Ω.", "R = {eta}·{r}/(100 − {eta}) = {=eta*r/(100-eta):1} Ω.")]),
      },
      { // k5 en büyük güç ve iç dirençten emk
        vars: { P: { values: [9, 16, 25, 36] }, r: { values: [1, 4] } },
        answer: "2 * sqrt(P * r)", unit: "V", decimals: 0,
        distractors: ["sqrt(P * r)", "sqrt(4 * P / r)", "4 * sqrt(P * r)", "P * r / 2"],
        figure: (v, f) => halka(f, v, { ur: "E = ?, r = " + f.n(v.r) + " Ω", reo: "R", not: ["P_{max} = " + f.n(v.P) + " W"] }),
        text: X((w) => w("İç direnci {r} Ω olan bir güneş paneli modülüne bağlı ayarlı bir yük direnci değiştirilerek yükte harcanan güç ölçülüyor. Ölçülen en büyük güç {P} W olduğuna göre modülün emk'sı kaç V'tur? (Modülü emk'sı sabit bir üreteç gibi düşününüz.)",
          "A variable load resistor is connected to a solar panel module with internal resistance {r} Ω, and the power in the load is measured while the load is changed. If the largest measured power is {P} W, what is the emf of the module, in V? (Treat the module as a source of constant emf.)",
          "An ein Solarmodul mit dem Innenwiderstand {r} Ω ist ein einstellbarer Lastwiderstand angeschlossen; beim Verändern der Last wird die Leistung gemessen. Die größte gemessene Leistung beträgt {P} W. Wie groß ist die Urspannung des Moduls in V? (Das Modul als Quelle mit fester Urspannung betrachten.)")),
        steps: X((w) => [
          w("En büyük güç R = r iken olur ve P_max = E²/(4r).", "The largest power occurs at R = r and P_max = E²/(4r).", "Die größte Leistung tritt bei R = r auf: P_max = E²/(4r)."),
          w("E² = 4·{r}·{P} = {=4*r*P} → E = {=2*sqrt(P*r)} V.", "E² = 4·{r}·{P} = {=4*r*P} → E = {=2*sqrt(P*r)} V.", "E² = 4·{r}·{P} = {=4*r*P} → E = {=2*sqrt(P*r)} V.")]),
      },
    ],
  });

  // Seri iki eleman + birinin uçlarına anahtarlı tel. o: {e1, e2, lamba, ur, kapali}
  const kisaFig = (f, v, o) => {
    const s = f.svg(340, 220), L = 40, Rt = 300, yt = 70, yb = 180;
    s.add(f.line(L, yt, L, yb), f.line(Rt, yt, Rt, yb), f.line(L, yb, 135, yb), f.battery(135, yb, 205, yb, ""), f.line(205, yb, Rt, yb), f.text(170, yb + 30, o.ur, { size: 12 }));
    if (o.lamba) s.add(f.line(L, yt, 87, yt), f.ampul(100, yt, 13), f.line(113, yt, 170, yt), f.ampul(220, yt, 13), f.line(170, yt, 207, yt), f.line(233, yt, Rt, yt), f.text(100, yt + 32, o.e1), f.text(220, yt + 32, o.e2));
    else s.add(f.resistor(L, yt, 170, yt, o.e1), f.resistor(170, yt, Rt, yt, o.e2));
    s.add(f.line(170, yt, 170, 24), f.line(Rt, yt, Rt, 24), f.line(170, 24, 200, 24), (o.kapali ? f.switchClosed(200, 24, 260, "") : f.switchOpen(200, 24, 260, "")), f.line(260, 24, Rt, 24), f.text(220, 8, "S", { cls: "b" }));
    if (o.not) s.add(f.text(170, 128, o.not, { halo: true }));
    return s;
  };

  // ---------- Aile "elektrik-kisa-devre" (10 | elektrik | zor) ----------
  QB.add({
    id: "fiz10-elektrik-kisa-devre-zor", subject: "fizik", topic: "elektrik", grade: 10, level: 3,
    aile: "elektrik-kisa-devre",
    unit: "", decimals: 2,
    scenarios: [
      { // k1 R1'deki güç oranı
        vars: { R1: { values: [2, 4, 6] }, R2: { values: [3, 6, 8, 10] }, r: { values: [1, 2] } },
        where: [tieYok("((R1 + R2 + r) / (R1 + r)) * ((R1 + R2 + r) / (R1 + r))", 100)],
        answer: "((R1 + R2 + r) / (R1 + r)) * ((R1 + R2 + r) / (R1 + r))",
        distractors: ["(R1 + R2 + r) / (R1 + r)", "(R1 + R2) / R1", "((R1 + R2) / R1) * ((R1 + R2) / R1)", "((R1 + r) / (R1 + R2 + r)) * ((R1 + r) / (R1 + R2 + r))"],
        figure: (v, f) => kisaFig(f, v, { e1: "R_1 = " + f.n(v.R1) + " Ω", e2: "R_2 = " + f.n(v.R2) + " Ω", ur: "E, r = " + f.n(v.r) + " Ω", not: "P₁' / P₁ = ?" }),
        text: X((w) => w("İç direnci {r} Ω olan bir üretece {R1} Ω ve {R2} Ω'luk iki direnç seri bağlanmıştır. R₂ direncinin uçları arasına, başta açık olan S anahtarlı bir tel bağlıdır. S kapatılınca R₁ direncinde harcanan güç kaç katına çıkar?",
          "Two resistors of {R1} Ω and {R2} Ω are connected in series to a source with internal resistance {r} Ω. A wire with switch S, initially open, is connected across R₂. When S is closed, by what factor does the power dissipated in R₁ increase?",
          "Zwei Widerstände von {R1} Ω und {R2} Ω sind in Reihe an eine Quelle mit dem Innenwiderstand {r} Ω angeschlossen. Parallel zu R₂ liegt ein Draht mit dem anfangs offenen Schalter S. Um welchen Faktor steigt die Leistung in R₁, wenn S geschlossen wird?")),
        steps: X((w) => [
          w("S açıkken I = E/({R1} + {R2} + {r}); kapalıyken R₂ kısa devre olur: I' = E/({R1} + {r}).", "With S open I = E/({R1} + {R2} + {r}); closed, R₂ is short-circuited: I' = E/({R1} + {r}).", "Offen: I = E/({R1} + {R2} + {r}); geschlossen ist R₂ kurzgeschlossen: I' = E/({R1} + {r})."),
          w("P₁'/P₁ = (I'/I)² = ({=R1+R2+r}/{=R1+r})² ≈ {=((R1+R2+r)/(R1+r))*((R1+R2+r)/(R1+r)):2}.", "P₁'/P₁ = (I'/I)² = ({=R1+R2+r}/{=R1+r})² ≈ {=((R1+R2+r)/(R1+r))*((R1+R2+r)/(R1+r)):2}.", "P₁'/P₁ = (I'/I)² = ({=R1+R2+r}/{=R1+r})² ≈ {=((R1+R2+r)/(R1+r))*((R1+R2+r)/(R1+r)):2}.")]),
      },
      { // k2 paralel iki lambanın biri kısa devre: ana kol akımındaki artış
        vars: { E: { values: [6, 9, 12, 18] }, R: { values: [2, 3, 4, 6] } },
        where: [tieYok("E / (3 * R)", 100)],
        answer: "E / (3 * R)", unit: "A",
        distractors: ["E / R", "2 * E / (3 * R)", "E / (2 * R)", "E / (6 * R)"],
        figure: (v, f) => {
          const s = f.svg(340, 230), L = 40, Rt = 300, yt = 60, yb = 190;
          s.add(f.line(L, yt, L, yb), f.line(Rt, yt, Rt, yb), f.line(L, yb, 59, yb), f.line(81, yb, 135, yb), f.battery(135, yb, 205, yb, ""), f.line(205, yb, Rt, yb), f.text(170, yb + 30, "E = " + f.n(v.E) + " V", { size: 12 }),
            f.line(L, yt, 85, yt), f.ampul(100, yt, 13), f.text(100, yt - 22, "L_1"), f.line(113, yt, 170, yt),
            f.line(170, yt, 170, 120), f.line(170, yt, 240, yt), f.ampul(255, yt, 13), f.text(255, yt - 22, "L_2"), f.line(268, yt, Rt, yt),
            f.line(170, 120, 240, 120), f.ampul(255, 120, 13), f.text(255, 96, "L_3"), f.line(268, 120, Rt, 120),
            f.line(170, 120, 170, 150), f.line(170, 150, 200, 150), f.switchOpen(200, 150, 260, ""), f.line(260, 150, Rt, 150), f.text(230, 170, "S", { cls: "b" }), met(f, 70, yb, "A"));
          return s;
        },
        text: X((w) => w("Gerilimi {E} V olan, iç direnci önemsiz bir üretece özdeş L₁, L₂ ve L₃ lambaları şekildeki gibi bağlanmıştır; L₂ ile L₃ birbirine paraleldir ve bu ikili L₁'e seri bağlıdır. Her lambanın direnci {R} Ω'dur. L₃'ün uçları arasına bağlı S anahtarı kapatılınca ana koldaki ideal ampermetrenin gösterdiği akım kaç A artar? (Lamba dirençleri sabittir.)",
          "Identical lamps L₁, L₂ and L₃ are connected to a source of {E} V with negligible internal resistance as shown; L₂ and L₃ are in parallel, and this pair is in series with L₁. Each lamp has a resistance of {R} Ω. When switch S, connected across L₃, is closed, by how many amperes does the reading of the ideal ammeter in the main line increase? (Lamp resistances are constant.)",
          "Gleiche Lampen L₁, L₂ und L₃ sind wie abgebildet an eine Quelle mit {E} V ohne Innenwiderstand angeschlossen; L₂ und L₃ sind parallel, dieses Paar liegt in Reihe mit L₁. Jede Lampe hat {R} Ω. Um wie viel Ampere steigt die Anzeige des idealen Strommessers in der Hauptleitung, wenn der Schalter S parallel zu L₃ geschlossen wird? (Lampenwiderstände konstant.)")),
        steps: X((w) => [
          w("S açıkken: R_eş = {R} + {R}/2 = {=1.5*R} Ω, I = {E}/{=1.5*R} = {=E/(1.5*R):2} A.", "With S open: R_eq = {R} + {R}/2 = {=1.5*R} Ω, I = {E}/{=1.5*R} = {=E/(1.5*R):2} A.", "Offen: R_ers = {R} + {R}/2 = {=1.5*R} Ω, I = {E}/{=1.5*R} = {=E/(1.5*R):2} A."),
          w("S kapalıyken L₃ ve ona paralel L₂ kısa devre olur: I' = {E}/{R} = {=E/R:2} A. Artış: {=E/(3*R):2} A.", "With S closed, L₃ and L₂ in parallel with it are short-circuited: I' = {E}/{R} = {=E/R:2} A. Increase: {=E/(3*R):2} A.", "Geschlossen sind L₃ und das parallele L₂ kurzgeschlossen: I' = {E}/{R} = {=E/R:2} A. Zunahme: {=E/(3*R):2} A.")]),
      },
      { // k3 uç gerilimi ve akımdan kısa devre akımı
        vars: { E: { values: [6, 9, 12] }, r: { values: [0.5, 1, 1.5] }, I: { values: [1, 2, 3] }, V: "E - I * r" },
        where: ["V > E / 2"],
        answer: "E / r", unit: "A", decimals: 1,
        distractors: ["E / (E - V)", "V / r", "I * E / V", "(E - V) / r"],
        figure: (v, f) => {
          const s = halka(f, v, { ur: "E = " + f.n(v.E) + " V", R: FC(f, "lamba", "lamp", "Lampe"), not: ["I = " + f.n(v.I) + " A", "V = " + f.n(v.V) + " V"] });
          return s;
        },
        text: X((w) => w("Emk'sı {E} V olan bir üretece bir lamba bağlandığında devreden {I} A akım geçiyor ve üretecin uçları arasındaki gerilim {V} V ölçülüyor. Üretecin uçları kalın, direnci önemsiz bir telle birbirine değerse (kısa devre) üreteçten kaç A akım çekilir?",
          "When a lamp is connected to a source of emf {E} V, a current of {I} A flows and the voltage across the source's terminals is measured as {V} V. If the terminals are touched together by a thick wire of negligible resistance (short circuit), what current is drawn from the source, in A?",
          "Wird an eine Quelle mit der Urspannung {E} V eine Lampe angeschlossen, fließt ein Strom von {I} A, und die Klemmenspannung beträgt {V} V. Welcher Strom in A fließt, wenn die Klemmen durch einen dicken Draht ohne nennenswerten Widerstand verbunden werden (Kurzschluss)?")),
        steps: X((w) => [
          w("İç dirençteki gerilim düşmesi {E} − {V} = {=E-V} V → r = {=E-V}/{I} = {r} Ω.", "The voltage drop across the internal resistance is {E} − {V} = {=E-V} V → r = {=E-V}/{I} = {r} Ω.", "Spannungsabfall am Innenwiderstand {E} − {V} = {=E-V} V → r = {=E-V}/{I} = {r} Ω."),
          w("Kısa devrede dış direnç sıfırdır: I_k = {E}/{r} = {=E/r:1} A.", "In a short circuit the external resistance is zero: I_sc = {E}/{r} = {=E/r:1} A.", "Beim Kurzschluss ist der Außenwiderstand null: I_K = {E}/{r} = {=E/r:1} A.")]),
      },
      { // k4 lambalardan biri kısa devre: diğerinin gücü
        vars: { E: { values: [6, 12] }, r: { values: [1, 2] }, R1: { values: [2, 4, 6] }, R2: { values: [3, 4, 8] } },
        where: [tieYok("E * E * R2 / ((R2 + r) * (R2 + r))", 100)],
        answer: "E * E * R2 / ((R2 + r) * (R2 + r))", unit: "W",
        distractors: ["E * E / R2", "E * E * R2 / ((R1 + R2 + r) * (R1 + R2 + r))", "E * E * R2 / ((R1 + R2) * (R1 + R2))", "E * E / (R2 + r)"],
        figure: (v, f) => kisaFig(f, v, { lamba: true, kapali: true, e1: "L_2: " + f.n(v.R2) + " Ω", e2: "L_1: " + f.n(v.R1) + " Ω", ur: "E = " + f.n(v.E) + " V, r = " + f.n(v.r) + " Ω", not: FC(f, "S kapalı: P(L₂) = ?", "S closed: P(L₂) = ?", "S zu: P(L₂) = ?") }),
        text: X((w) => w("Emk'sı {E} V, iç direnci {r} Ω olan bir üretece dirençleri {R2} Ω ve {R1} Ω olan L₂ ve L₁ lambaları seri bağlanmıştır. L₁'in uçları arasına bağlı S anahtarı kapatılıyor. Bu durumda L₂ lambasında harcanan güç kaç W olur? (Lamba dirençleri sabittir.)",
          "Lamps L₂ and L₁ with resistances {R2} Ω and {R1} Ω are connected in series to a source of emf {E} V and internal resistance {r} Ω. Switch S, connected across L₁, is closed. What is the power dissipated in lamp L₂ now, in W? (Lamp resistances are constant.)",
          "Die Lampen L₂ und L₁ mit {R2} Ω und {R1} Ω liegen in Reihe an einer Quelle mit der Urspannung {E} V und dem Innenwiderstand {r} Ω. Der Schalter S parallel zu L₁ wird geschlossen. Welche Leistung in W wird jetzt in L₂ umgesetzt? (Lampenwiderstände konstant.)")),
        steps: X((w) => [
          w("S kapalıyken L₁ kısa devre olur; devrede yalnız L₂ ve iç direnç kalır: I = {E}/({R2} + {r}) = {=E/(R2+r):2} A.", "With S closed, L₁ is short-circuited; only L₂ and the internal resistance remain: I = {E}/({R2} + {r}) = {=E/(R2+r):2} A.", "Bei geschlossenem S ist L₁ kurzgeschlossen; es bleiben L₂ und der Innenwiderstand: I = {E}/({R2} + {r}) = {=E/(R2+r):2} A."),
          w("P₂ = I²·{R2} ≈ {=E*E*R2/((R2+r)*(R2+r)):2} W.", "P₂ = I²·{R2} ≈ {=E*E*R2/((R2+r)*(R2+r)):2} W.", "P₂ = I²·{R2} ≈ {=E*E*R2/((R2+r)*(R2+r)):2} W.")]),
      },
      { // k5 akü kutuplarına değen anahtar
        vars: { r: { values: [0.02, 0.05] }, Rk: { values: [0.01, 0.03, 0.04] } },
        answer: "144 * Rk / ((r + Rk) * (r + Rk))", unit: "W", decimals: 0,
        distractors: ["144 / Rk", "144 / (r + Rk)", "144 * r / ((r + Rk) * (r + Rk))", "12 / (r + Rk)"],
        figure: (v, f) => {
          const s = f.svg(330, 190);
          s.add(f.rect(80, 90, 170, 80, "obj", 6), f.rect(110, 74, 24, 16, "obj", 2), f.rect(196, 74, 24, 16, "obj", 2), f.text(122, 104, "+", { cls: "b" }), f.text(208, 104, "−", { cls: "b" }),
            f.rect(104, 56, 122, 10, "thick", 3), f.text(165, 40, FC(f, "anahtar: ", "spanner: ", "Schlüssel: ") + f.n(v.Rk) + " Ω", { halo: true }),
            f.text(165, 128, "E = 12 V", { cls: "b" }), f.text(165, 150, "r = " + f.n(v.r) + " Ω", {}), f.text(300, 130, "P = ?", { a: "end", halo: true }));
          return s;
        },
        text: X((w) => w("Emk'sı 12 V, iç direnci {r} Ω olan bir otomobil aküsünün kutup başlarına, bakım sırasında yanlışlıkla direnci {Rk} Ω olan metal bir anahtar aynı anda değiyor. Bu kısa devrede anahtarda ısıya dönüşen güç kaç W olur? (Bu tür kısa devreler yanık ve yangına yol açabilir.)",
          "During maintenance, a metal spanner of resistance {Rk} Ω accidentally touches both terminals of a car battery of emf 12 V and internal resistance {r} Ω. In this short circuit, how much power, in W, turns into heat in the spanner? (Short circuits like this can cause burns and fires.)",
          "Bei Wartungsarbeiten berührt ein Metallschlüssel mit dem Widerstand {Rk} Ω versehentlich beide Pole einer Autobatterie mit 12 V Urspannung und dem Innenwiderstand {r} Ω. Welche Leistung in W wird bei diesem Kurzschluss im Schlüssel in Wärme umgewandelt? (Solche Kurzschlüsse können Verbrennungen und Brände verursachen.)")),
        steps: X((w) => [
          w("I = 12/({r} + {Rk}) = {=12/(r+Rk):0} A.", "I = 12/({r} + {Rk}) = {=12/(r+Rk):0} A.", "I = 12/({r} + {Rk}) = {=12/(r+Rk):0} A."),
          w("P = I²·{Rk} = {=144*Rk/((r+Rk)*(r+Rk)):0} W.", "P = I²·{Rk} = {=144*Rk/((r+Rk)*(r+Rk)):0} W.", "P = I²·{Rk} = {=144*Rk/((r+Rk)*(r+Rk)):0} W.")]),
      },
    ],
  });

  // Wheatstone köprüsü: sol kol R1 (üst) R2 (alt), sağ kol R3 (üst) R4 (alt), ortada ölçer
  const kopru = (f, v, o) => {
    const s = f.svg(360, 272), xl = 80, xr = 260, yt = 56, ym = 146, yb = 236;
    s.add(f.line(xl, yt, xr, yt), f.line(xl, yb, xr, yb), f.resistor(xl, yt, xl, ym, o.r1), f.resistor(xl, ym, xl, yb, o.r2), f.resistor(xr, yt, xr, ym, o.r3), f.resistor(xr, ym, xr, yb, o.r4),
      f.line(170, yt, 170, 20), f.line(170, 20, 130, 20), f.battery(60, 20, 130, 20, ""), f.line(60, 20, 16, 20), f.line(16, 20, 16, 260), f.line(16, 260, 170, 260), f.line(170, 260, 170, yb),
      f.text(95, 46, o.ur || "E", { size: 12, halo: true }), f.dot(xl, ym, 3), f.dot(xr, ym, 3), f.text(xl - 16, ym, "C", { a: "end", cls: "b" }), f.text(xr + 16, ym, "D", { a: "start", cls: "b" }));
    if (o.orta === "R") s.add(f.resistor(xl, ym, xr, ym, o.r5));
    else s.add(f.line(xl, ym, 158, ym), met(f, 170, ym, o.orta || "A"), f.line(182, ym, xr, ym), f.text(170, ym + 26, o.okuma || "0", { halo: true }));
    return s;
  };
  // Tel köprü: üstte R ve Rx, altta 100 cm'lik düzgün tel ve kayan uç
  const telKopru = (f, v, o) => {
    const s = f.svg(340, 220), x1 = 40, x2 = 300, yw = 150, yu = 60, x = x1 + (x2 - x1) * o.x / 100;
    s.add(f.line(x1, yw, x2, yw, "thick"), f.line(x1, yu, x1, yw), f.line(x2, yu, x2, yw), f.resistor(x1, yu, 170, yu, o.rs), f.resistor(170, yu, x2, yu, o.rx),
      f.line(170, yu, 170, 86), met(f, 170, 98, "G"), f.line(170, 110, x, yw - 10), f.poly([[x, yw - 2], [x - 5, yw - 12], [x + 5, yw - 12]], "obj"),
      f.line(x1, yw, x1, 196), f.line(x1, 196, 135, 196), f.battery(135, 196, 205, 196, ""), f.line(205, 196, x2, 196), f.line(x2, 196, x2, yw));
    for (let k = 0; k <= 10; k++) { const xx = x1 + (x2 - x1) * k / 10; s.add(f.line(xx, yw + 4, xx, yw + 10, "thin")); }
    s.add(f.text(x1 + 12, yw + 24, "0", { cls: "mut" }), f.text(x2 - 28, yw + 24, "100 cm", { cls: "mut" }), f.text(x, yw - 24 > 120 ? yw - 24 : 128, o.xet, { halo: true }));
    return s;
  };

  // ---------- Aile "elektrik-kopru-dengesi" (10 | elektrik | zor) ----------
  QB.add({
    id: "fiz10-elektrik-kopru-dengesi-zor", subject: "fizik", topic: "elektrik", grade: 10, level: 3,
    aile: "elektrik-kopru-dengesi",
    unit: "Ω", decimals: 0,
    scenarios: [
      { // k1 dengedeki köprüden bilinmeyen direnç
        vars: { R1: { values: [2, 4, 5] }, R2: { values: [6, 8, 10, 15] }, R3: { values: [3, 6, 10, 12] } },
        where: ["abs(R2 * R3 / R1 - round(R2 * R3 / R1)) < 0.000001", "R2 * R3 / R1 <= 60"],
        answer: "R2 * R3 / R1",
        distractors: ["R1 * R3 / R2", "R1 * R2 / R3", "R1 + R2 - R3", "R2 + R3 - R1"],
        figure: (v, f) => kopru(f, v, { r1: "R_1 = " + f.n(v.R1) + " Ω", r2: "R_2 = " + f.n(v.R2) + " Ω", r3: "R_3 = " + f.n(v.R3) + " Ω", r4: "R_x = ?", okuma: "0" }),
        text: X((w) => w("Şekildeki köprü devresinde R₁ = {R1} Ω, R₂ = {R2} Ω ve R₃ = {R3} Ω'dur. C ve D noktaları arasına bağlı ideal ampermetre sıfırı gösteriyor. Rₓ direnci kaç Ω'dur?",
          "In the bridge circuit shown, R₁ = {R1} Ω, R₂ = {R2} Ω and R₃ = {R3} Ω. The ideal ammeter connected between points C and D reads zero. What is the resistance Rₓ, in Ω?",
          "In der abgebildeten Brückenschaltung ist R₁ = {R1} Ω, R₂ = {R2} Ω und R₃ = {R3} Ω. Der ideale Strommesser zwischen C und D zeigt null. Wie groß ist Rₓ in Ω?")),
        steps: X((w) => [
          w("Ampermetreden akım geçmiyorsa C ve D'nin potansiyelleri eşittir; bu yüzden R₁/R₂ = R₃/Rₓ.", "If no current flows through the ammeter, C and D are at the same potential, so R₁/R₂ = R₃/Rₓ.", "Fließt kein Strom durch den Messer, haben C und D dasselbe Potential: R₁/R₂ = R₃/Rₓ."),
          w("Rₓ = R₂·R₃/R₁ = {R2}·{R3}/{R1} = {=R2*R3/R1} Ω.", "Rₓ = R₂·R₃/R₁ = {R2}·{R3}/{R1} = {=R2*R3/R1} Ω.", "Rₓ = R₂·R₃/R₁ = {R2}·{R3}/{R1} = {=R2*R3/R1} Ω.")]),
      },
      { // k2 dengedeki köprüde ortadaki direnç: üreteçten çekilen akım
        vars: { a: { values: [2, 3, 4] }, k: { values: [2, 3] }, b: { values: [3, 6, 9] }, R5: { values: [5, 10] }, E: { values: [12, 24, 36] } },
        where: ["b != a"],
        answer: "E * (a + k * a + b + k * b) / ((a + k * a) * (b + k * b))", unit: "A", decimals: 2,
        distractors: ["E / (a + k * a + b + k * b)", "E / R5", "E * (a + k * a + b + k * b + R5) / ((a + k * a) * (b + k * b))", "E / (a + b)"],
        figure: (v, f) => kopru(f, v, { orta: "R", r1: "R_1 = " + f.n(v.a) + " Ω", r2: "R_2 = " + f.n(v.k * v.a) + " Ω", r3: "R_3 = " + f.n(v.b) + " Ω", r4: "R_4 = " + f.n(v.k * v.b) + " Ω", r5: "R_5 = " + f.n(v.R5) + " Ω", ur: "E = " + f.n(v.E) + " V" }),
        text: X((w) => w("Şekildeki devrede R₁ = {a} Ω, R₂ = {=k*a} Ω, R₃ = {b} Ω, R₄ = {=k*b} Ω ve C ile D noktaları arasındaki direnç R₅ = {R5} Ω'dur. Gerilimi {E} V olan, iç direnci önemsiz üreteçten çekilen akım kaç A'dir?",
          "In the circuit shown, R₁ = {a} Ω, R₂ = {=k*a} Ω, R₃ = {b} Ω, R₄ = {=k*b} Ω, and the resistor between points C and D is R₅ = {R5} Ω. What current, in A, is drawn from the source of {E} V with negligible internal resistance?",
          "In der abgebildeten Schaltung ist R₁ = {a} Ω, R₂ = {=k*a} Ω, R₃ = {b} Ω, R₄ = {=k*b} Ω, und zwischen C und D liegt R₅ = {R5} Ω. Welcher Strom in A wird der Quelle mit {E} V ohne Innenwiderstand entnommen?")),
        steps: X((w) => [
          w("R₁/R₂ = R₃/R₄ = 1/{k} olduğundan köprü dengededir; C ve D aynı potansiyelde, R₅'ten akım geçmez.", "Since R₁/R₂ = R₃/R₄ = 1/{k}, the bridge is balanced; C and D are at the same potential and no current flows in R₅.", "Da R₁/R₂ = R₃/R₄ = 1/{k}, ist die Brücke abgeglichen; C und D haben dasselbe Potential, durch R₅ fließt kein Strom."),
          w("R_eş = ({=a+k*a}·{=b+k*b})/({=a+k*a} + {=b+k*b}) = {=(a+k*a)*(b+k*b)/(a+k*a+b+k*b):2} Ω → I = {E}/R_eş ≈ {=E*(a+k*a+b+k*b)/((a+k*a)*(b+k*b)):2} A.", "R_eq = ({=a+k*a}·{=b+k*b})/({=a+k*a} + {=b+k*b}) = {=(a+k*a)*(b+k*b)/(a+k*a+b+k*b):2} Ω → I = {E}/R_eq ≈ {=E*(a+k*a+b+k*b)/((a+k*a)*(b+k*b)):2} A.", "R_ers = ({=a+k*a}·{=b+k*b})/({=a+k*a} + {=b+k*b}) = {=(a+k*a)*(b+k*b)/(a+k*a+b+k*b):2} Ω → I = {E}/R_ers ≈ {=E*(a+k*a+b+k*b)/((a+k*a)*(b+k*b)):2} A.")]),
      },
      { // k3 tel köprüde denge noktasından bilinmeyen direnç
        vars: { R: { values: [4, 6, 10, 12, 15] }, x: { values: [20, 25, 40, 60, 75] } },
        where: ["abs(R * (100 - x) / x - round(R * (100 - x) / x)) < 0.000001"],
        answer: "R * (100 - x) / x",
        distractors: ["R * x / (100 - x)", "R * x / 100", "R * (100 - x) / 100", "R + x / 10"],
        figure: (v, f) => telKopru(f, v, { x: v.x, xet: "x = " + f.n(v.x) + " cm", rs: "R = " + f.n(v.R) + " Ω", rx: "R_x = ?" }),
        text: X((w) => w("Bir tel köprü düzeneğinde, 100 cm uzunluğundaki düzgün dirençli tel üzerinde kayan uç, telin sol ucundan {x} cm uzaklığa getirildiğinde galvanometre sıfırı gösteriyor. Sol aralıkta {R} Ω'luk bilinen direnç, sağ aralıkta Rₓ direnci bulunduğuna göre Rₓ kaç Ω'dur?",
          "In a slide-wire bridge, the galvanometer reads zero when the sliding contact on the 100 cm uniform wire is placed {x} cm from the left end. The left gap holds a known {R} Ω resistor and the right gap holds the resistor Rₓ. What is Rₓ, in Ω?",
          "Bei einer Schleifdrahtbrücke zeigt das Galvanometer null, wenn der Schleifkontakt auf dem 100 cm langen gleichmäßigen Draht {x} cm vom linken Ende steht. In der linken Lücke liegt ein bekannter Widerstand von {R} Ω, in der rechten Rₓ. Wie groß ist Rₓ in Ω?")),
        steps: X((w) => [
          w("Telin parçalarının dirençleri uzunluklarıyla orantılıdır; denge koşulu R/Rₓ = {x}/{=100-x}.", "The resistances of the wire segments are proportional to their lengths; balance requires R/Rₓ = {x}/{=100-x}.", "Die Widerstände der Drahtstücke sind proportional zu ihren Längen; Abgleich: R/Rₓ = {x}/{=100-x}."),
          w("Rₓ = {R}·{=100-x}/{x} = {=R*(100-x)/x} Ω.", "Rₓ = {R}·{=100-x}/{x} = {=R*(100-x)/x} Ω.", "Rₓ = {R}·{=100-x}/{x} = {=R*(100-x)/x} Ω.")]),
      },
      { // k4 sıcaklık algılayıcı köprüsü: dengeyi sağlayan ayar direnci
        vars: { Rs: { values: [100, 110, 120, 130] }, R1: { values: [50, 100, 200] }, R2: { values: [100, 200, 300] } },
        where: ["R2 != R1", "abs(Rs * R1 / R2 - round(Rs * R1 / R2)) < 0.000001"],
        answer: "Rs * R1 / R2",
        distractors: ["Rs * R2 / R1", "Rs", "Rs + R1 - R2", "R1 * R2 / Rs"],
        figure: (v, f) => kopru(f, v, { orta: "G", r1: "R_1 = " + f.n(v.R1) + " Ω", r2: "R_2 = " + f.n(v.R2) + " Ω", r3: "R_a = ?", r4: "R_s = " + f.n(v.Rs) + " Ω", okuma: "0" }),
        text: X((w) => w("Bir seranın sıcaklık ölçüm devresi köprü biçiminde kurulmuştur: sol kolda üstte R₁ = {R1} Ω, altta R₂ = {R2} Ω; sağ kolda üstte ayarlı bir direnç (Rₐ), altta direnci o anki sıcaklıkta Rₛ = {Rs} Ω olan bir sıcaklık algılayıcısı vardır. Galvanometrenin sıfırı göstermesi için ayarlı direnç (Rₐ) kaç Ω yapılmalıdır?",
          "A greenhouse temperature circuit is built as a bridge: the left arm has R₁ = {R1} Ω on top and R₂ = {R2} Ω below; the right arm has a variable resistor (Rₐ) on top and, below, a temperature sensor whose resistance at the present temperature is Rₛ = {Rs} Ω. To what value, in Ω, must the variable resistor be set for the galvanometer to read zero?",
          "Die Temperaturmessung eines Gewächshauses ist als Brücke aufgebaut: links oben R₁ = {R1} Ω, unten R₂ = {R2} Ω; rechts oben ein einstellbarer Widerstand (Rₐ), unten ein Temperatursensor mit gerade Rₛ = {Rs} Ω. Auf wie viel Ω muss der einstellbare Widerstand gestellt werden, damit das Galvanometer null zeigt?")),
        steps: X((w) => [
          w("Denge koşulu: R₁/R₂ = Rₐ/Rₛ.", "Balance condition: R₁/R₂ = Rₐ/Rₛ.", "Abgleichbedingung: R₁/R₂ = Rₐ/Rₛ."),
          w("Rₐ = {Rs}·{R1}/{R2} = {=Rs*R1/R2} Ω.", "Rₐ = {Rs}·{R1}/{R2} = {=Rs*R1/R2} Ω.", "Rₐ = {Rs}·{R1}/{R2} = {=Rs*R1/R2} Ω.")]),
      },
      { // k5 tel köprüde denge noktasının yeri
        vars: { R: { values: [2, 3, 4, 6] }, Rx: { values: [2, 3, 6, 8] } },
        where: ["R != Rx"],
        answer: "100 * R / (R + Rx)", unit: "cm", decimals: 1,
        distractors: ["100 * Rx / (R + Rx)", "50", "100 * R / Rx", "100 - 100 * R / Rx"],
        figure: (v, f) => telKopru(f, v, { x: 100 * v.R / (v.R + v.Rx), xet: "x = ?", rs: "R_1 = " + f.n(v.R) + " Ω", rx: "R_2 = " + f.n(v.Rx) + " Ω" }),
        text: X((w) => w("Bir öğrenci tel köprü deneyinde sol aralığa {R} Ω'luk, sağ aralığa {Rx} Ω'luk direnci bağlıyor. 100 cm'lik düzgün tel üzerindeki kayan uç telin sol ucundan kaç cm uzağa getirildiğinde galvanometre sıfırı gösterir?",
          "In a slide-wire bridge experiment, a student connects a {R} Ω resistor in the left gap and a {Rx} Ω resistor in the right gap. How many centimetres from the left end of the 100 cm uniform wire must the sliding contact be placed for the galvanometer to read zero?",
          "Bei einem Schleifdrahtversuch setzt ein Schüler in die linke Lücke einen {R}-Ω- und in die rechte einen {Rx}-Ω-Widerstand. Wie viele Zentimeter vom linken Ende des 100 cm langen gleichmäßigen Drahts muss der Schleifkontakt stehen, damit das Galvanometer null zeigt?")),
        steps: X((w) => [
          w("Denge: {R}/{Rx} = x/(100 − x).", "Balance: {R}/{Rx} = x/(100 − x).", "Abgleich: {R}/{Rx} = x/(100 − x)."),
          w("x = 100·{R}/({R} + {Rx}) = {=100*R/(R+Rx):1} cm.", "x = 100·{R}/({R} + {Rx}) = {=100*R/(R+Rx):1} cm.", "x = 100·{R}/({R} + {Rx}) = {=100*R/(R+Rx):1} cm.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
