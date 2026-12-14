// FİZİK · AYT elektrik — alternatif akım, sığaçlar ve elektriksel potansiyel (3. tur kalıplar).
//   Alternatif akımın etkin değeri ve ortalama güç (Maarif 2026, 11. sınıf FİZ.11.2.12; akım–zaman grafikli);
//   RLC devresinde frekans değişince reaktanslar ve etkin akım (artar/azalır/değişmez); seri–paralel sığaçta
//   yük (devre şekilli); levha aralığı/yalıtkan/alan değişince yük, gerilim ve alan (artar/azalır/değişmez);
//   kareli düzlemde iki yükün potansiyel sıralaması (şekilli); iki yük arasında yük taşıma işi (şekilli).
//   Reaktans, sığaç ve potansiyel Maarif programında yok: yalnız AYT (_mufredat.js → 0).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar
// (sayısal ortalama, karmaşık empedans, yük korunumu, SI birimleriyle Coulomb potansiyeli ve yol integrali).
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const flat = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  // ---------- 1) Alternatif akım: akım–zaman grafiğinden ortalama güç ----------
  QB.add({
    id: "fiz11-ac-akim-grafik-ortalama-guc",
    subject: "fizik", topic: "manyetizma", grade: 11, level: 2,
    outcome: "FİZ.11.2.12", beceri: ["FBAB8"],
    vars: {
      Im: { values: [2, 3, 4, 5, 6, 8, 10] },
      R: { values: [10, 15, 20, 25, 30, 40, 50] },
      Tm: { values: [10, 20, 40] },
      P: "Im * Im * R / 2",
      d1: "Im * Im * R",          // tepe değeri etkin değer sanıldı
      d2: "Im * Im * R / 4",      // tepe değeri ikiye bölündü (Ie = Im / 2)
      d3: "2 * Im * Im * R",      // Ie = Im · √2 alındı
      d4: "Im * Im * R / sqrt(2)", // güç yerine akımda bir kez √2'ye bölündü
    },
    where: ["P <= 2500", ...distinct(["P", "d1", "d2", "d3", "d4"], 0)],
    answer: "P", decimals: 0, unit: "W",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Direnci {R} Ω olan bir su ısıtıcısı, alternatif akım kaynağına bağlanıyor. Isıtıcıdan geçen akımın zamana bağlı grafiği şekildeki gibidir. Buna göre ısıtıcının ortalama gücü kaç W'tır?",
      "A water heater with a resistance of {R} Ω is connected to an alternating-current source. The graph shows the current through the heater as a function of time. What is the average power of the heater, in W?",
      "Ein Wasserkocher mit dem Widerstand {R} Ω ist an eine Wechselstromquelle angeschlossen. Das Diagramm zeigt den Strom durch den Kocher in Abhängigkeit von der Zeit. Wie groß ist die mittlere Leistung des Kochers in W?",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 200);
      const pts = [];
      for (let i = 0; i <= 120; i++) { const t = (2 * v.Tm * i) / 120; pts.push([t, v.Im * Math.sin((2 * Math.PI * t) / v.Tm)]); }
      s.add(f.graph({
        x: 58, y: 24, w: 205, h: 150, xmax: 2.15 * v.Tm, ymin: -v.Im * 1.3, ymax: v.Im * 1.3,
        xticks: [v.Tm / 2, v.Tm, 1.5 * v.Tm, 2 * v.Tm], yticks: [v.Im, -v.Im], fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: "t (ms)", yLabel: "i (A)", pts,
      }));
      return s;
    },
    // Kurgular: ortalama güç (ana), R istenir (kosinüs grafik), gerilim grafiğinden güç, ısıtıcıda ısı enerjisi, tepe akım istenir (sembolik grafik).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: ters soru: direnç (grafikten Im, verilen ortalama güç)
        vars: {
          Im: { values: [2, 4, 5, 6, 8, 10] }, R: { values: [10, 15, 20, 25, 30, 40, 50] }, Tm: { values: [10, 20, 40] },
          P: "Im * Im * R / 2",
        },
        where: ["abs(P - round(P)) < 0.000001", "P <= 2500", ...distinct(["R", "R / 2", "2 * R", "P / Im", "2 * P / Im"], 0)],
        answer: "R", decimals: 0, unit: "Ω",
        distractors: ["R / 2", "2 * R", "P / Im", "2 * P / Im"],
        text: T(
          "Bir saç kurutma makinesinin ısıtıcı teli alternatif akım kaynağına bağlanıyor. Telden geçen akımın zamana bağlı grafiği şekildeki gibidir ve telde harcanan ortalama güç {P} W'tır. Buna göre ısıtıcı telin direnci kaç Ω'dur?",
          "The heating wire of a hair dryer is connected to an alternating-current source. The graph shows the current through the wire against time, and the average power dissipated in the wire is {P} W. What is the resistance of the wire, in Ω?",
          "Der Heizdraht eines Haartrockners ist an eine Wechselstromquelle angeschlossen. Das Diagramm zeigt den Strom durch den Draht über der Zeit; die mittlere Leistung im Draht beträgt {P} W. Wie groß ist der Widerstand des Drahtes in Ω?"),
        figure: (v, f) => {
          const s = f.svg(340, 200);
          const pts = [];
          for (let i = 0; i <= 120; i++) { const t = (2 * v.Tm * i) / 120; pts.push([t, v.Im * Math.cos((2 * Math.PI * t) / v.Tm)]); }
          s.add(f.graph({
            x: 58, y: 24, w: 205, h: 150, xmax: 2.15 * v.Tm, ymin: -v.Im * 1.3, ymax: v.Im * 1.3,
            xticks: [v.Tm / 2, v.Tm, 1.5 * v.Tm, 2 * v.Tm], yticks: [v.Im, 0, -v.Im], fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: "t (ms)", yLabel: "I (A)", pts,
          }));
          return s;
        },
        steps: {
          tr: ["Grafikten akımın tepe değeri I<sub>m</sub> = {Im} A'dir; etkin değer I<sub>e</sub>² = I<sub>m</sub>² / 2 = {=Im*Im/2} A².", "Ortalama güç P = I<sub>e</sub>² · R olduğundan R = P / I<sub>e</sub>² = {P} / {=Im*Im/2}.", "R = {R} Ω. (Sık hata: etkin değer yerine tepe değeriyle bölmek; bu R'yi iki katı gösterir: {=2*R} Ω.)"],
          en: ["From the graph the peak current is I<sub>m</sub> = {Im} A; so I<sub>e</sub>² = I<sub>m</sub>² / 2 = {=Im*Im/2} A².", "Average power P = I<sub>e</sub>² · R, so R = P / I<sub>e</sub>² = {P} / {=Im*Im/2}.", "R = {R} Ω. (Common mistake: dividing by the peak value squared instead; that gives half of R: {=R/2} Ω.)"],
          de: ["Aus dem Diagramm: Scheitelwert I<sub>m</sub> = {Im} A; also I<sub>e</sub>² = I<sub>m</sub>² / 2 = {=Im*Im/2} A².", "Mittlere Leistung P = I<sub>e</sub>² · R, also R = P / I<sub>e</sub>² = {P} / {=Im*Im/2}.", "R = {R} Ω. (Häufiger Fehler: durch den quadrierten Scheitelwert teilen; das ergibt die Hälfte von R: {=R/2} Ω.)"],
        },
      },
      { // 3: gerilim grafiği, ısıtıcı gücü
        vars: { Vm: { values: [40, 60, 80, 100, 120, 160, 200] }, R: { values: [10, 20, 25, 40, 50, 80] }, Tm: { values: [10, 20, 40] }, P: "Vm * Vm / (2 * R)" },
        where: ["abs(P - round(P)) < 0.000001", "P <= 2500", ...distinct(["P", "Vm * Vm / R", "Vm * Vm / (4 * R)", "2 * Vm * Vm / R", "Vm * Vm / (sqrt(2) * R)"], 0)],
        answer: "P", decimals: 0, unit: "W",
        distractors: ["Vm * Vm / R", "Vm * Vm / (4 * R)", "2 * Vm * Vm / R", "Vm * Vm / (sqrt(2) * R)"],
        text: T(
          "Direnci {R} Ω olan bir elektrik sobası alternatif gerilim kaynağına bağlanıyor. Soba uçları arasındaki gerilimin zamana bağlı grafiği şekildeki gibidir. Buna göre sobanın ortalama gücü kaç W'tır?",
          "An electric heater of resistance {R} Ω is connected to an alternating-voltage source. The graph shows the voltage across the heater against time. What is the average power of the heater, in W?",
          "Ein Heizofen mit dem Widerstand {R} Ω ist an eine Wechselspannungsquelle angeschlossen. Das Diagramm zeigt die Spannung am Ofen über der Zeit. Wie groß ist die mittlere Leistung des Ofens in W?"),
        figure: (v, f) => {
          const s = f.svg(340, 200);
          const pts = [];
          for (let i = 0; i <= 120; i++) { const t = (2 * v.Tm * i) / 120; pts.push([t, v.Vm * Math.sin((2 * Math.PI * t) / v.Tm)]); }
          s.add(f.graph({
            x: 58, y: 24, w: 205, h: 150, xmax: 2.15 * v.Tm, ymin: -v.Vm * 1.3, ymax: v.Vm * 1.3,
            xticks: [v.Tm / 2, v.Tm, 1.5 * v.Tm, 2 * v.Tm], yticks: [v.Vm, -v.Vm], fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: "t (ms)", yLabel: "V (V)", pts,
          }));
          return s;
        },
        steps: {
          tr: ["Grafikten gerilimin tepe değeri V<sub>m</sub> = {Vm} V'tur. Sinüs biçimli gerilimin etkin değeri V<sub>e</sub> = V<sub>m</sub> / √2'dir.", "Ortalama güç: P = V<sub>e</sub>² / R = (V<sub>m</sub>² / 2) / R = ({=Vm*Vm} / 2) / {R}.", "P = {P} W. (Sık hata: tepe değerini doğrudan kullanmak — {=Vm*Vm/R} W.)"],
          en: ["From the graph the peak voltage is V<sub>m</sub> = {Vm} V. The effective (rms) value of a sinusoidal voltage is V<sub>e</sub> = V<sub>m</sub> / √2.", "Average power: P = V<sub>e</sub>² / R = (V<sub>m</sub>² / 2) / R = ({=Vm*Vm} / 2) / {R}.", "P = {P} W. (Common mistake: using the peak value directly — {=Vm*Vm/R} W.)"],
          de: ["Aus dem Diagramm: Scheitelspannung V<sub>m</sub> = {Vm} V. Der Effektivwert einer sinusförmigen Spannung ist V<sub>e</sub> = V<sub>m</sub> / √2.", "Mittlere Leistung: P = V<sub>e</sub>² / R = (V<sub>m</sub>² / 2) / R = ({=Vm*Vm} / 2) / {R}.", "P = {P} W. (Häufiger Fehler: den Scheitelwert direkt verwenden — {=Vm*Vm/R} W.)"],
        },
      },
      { // 4: ısıtıcıda t süresince açığa çıkan ısı
        vars: { Im: { values: [2, 4, 5, 6, 8, 10] }, R: { values: [10, 20, 25, 30, 40, 50] }, Tm: { values: [10, 20, 40] }, t: { values: [10, 20, 30, 60] }, Q: "Im * Im * R * t / 2", P: "Im * Im * R / 2" },
        where: ["abs(Q - round(Q)) < 0.000001", "Q <= 120000", ...distinct(["Q", "2 * Q", "Q / 2", "P", "Q / sqrt(2)"], 0)],
        answer: "Q", decimals: 0, unit: "J",
        distractors: ["2 * Q", "Q / 2", "P", "Q / sqrt(2)"],
        text: T(
          "Direnci {R} Ω olan bir daldırma ısıtıcı, alternatif akım kaynağına bağlanarak {t} s boyunca çalıştırılıyor. Isıtıcıdan geçen akımın zamana bağlı grafiği şekildeki gibidir. Buna göre ısıtıcıda bu sürede açığa çıkan ısı enerjisi kaç J'dür?",
          "An immersion heater of resistance {R} Ω is run for {t} s on an alternating-current source. The graph shows the current through the heater against time. How much heat energy is released in the heater during this time, in J?",
          "Ein Tauchsieder mit dem Widerstand {R} Ω wird {t} s lang an einer Wechselstromquelle betrieben. Das Diagramm zeigt den Strom durch den Tauchsieder über der Zeit. Wie viel Wärmeenergie in J wird in dieser Zeit im Tauchsieder frei?"),
        figure: (v, f) => {
          const s = f.svg(340, 200);
          const pts = [];
          for (let i = 0; i <= 120; i++) { const t = (3 * v.Tm * i) / 120; pts.push([t, v.Im * Math.sin((2 * Math.PI * t) / v.Tm)]); }
          s.add(f.graph({
            x: 58, y: 24, w: 215, h: 150, xmax: 3.2 * v.Tm, ymin: -v.Im * 1.3, ymax: v.Im * 1.3,
            xticks: [v.Tm, 2 * v.Tm, 3 * v.Tm], yticks: [v.Im, -v.Im], fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: "t (ms)", yLabel: "i (A)", pts,
          }));
          return s;
        },
        steps: {
          tr: ["Grafikten I<sub>m</sub> = {Im} A. Ortalama güç P = (I<sub>m</sub>² / 2) · R = ({=Im*Im} / 2) · {R} = {P} W.", "Isı enerjisi Q = P · t; grafikteki periyot ({Tm} ms) ortalama gücü değiştirmez.", "Q = {P} · {t} = {Q} J. (Sık hata: gücü süreyle çarpmayı unutmak ya da tepe değeriyle hesaplamak.)"],
          en: ["From the graph I<sub>m</sub> = {Im} A. Average power P = (I<sub>m</sub>² / 2) · R = ({=Im*Im} / 2) · {R} = {P} W.", "Heat energy Q = P · t; the period on the graph ({Tm} ms) does not change the average power.", "Q = {P} · {t} = {Q} J. (Common mistake: forgetting to multiply by the time or using the peak value.)"],
          de: ["Aus dem Diagramm I<sub>m</sub> = {Im} A. Mittlere Leistung P = (I<sub>m</sub>² / 2) · R = ({=Im*Im} / 2) · {R} = {P} W.", "Wärmeenergie Q = P · t; die Periode im Diagramm ({Tm} ms) ändert die mittlere Leistung nicht.", "Q = {P} · {t} = {Q} J. (Häufiger Fehler: die Zeit vergessen oder mit dem Scheitelwert rechnen.)"],
        },
      },
      { // 5: ters soru: tepe akım (grafikte sembolik), P ve R verilir
        vars: { Im: { values: [2, 3, 4, 5, 6, 8, 10] }, R: { values: [10, 20, 25, 40, 50] }, Tm: { values: [10, 20, 40] }, P: "Im * Im * R / 2" },
        where: ["abs(P - round(P)) < 0.000001", "P <= 2500", ...distinct(["Im", "Im * sqrt(2)", "Im / sqrt(2)", "Im * Im", "2 * Im"], 1)],
        answer: "Im", decimals: 0, unit: "A",
        distractors: ["Im * sqrt(2)", "Im / sqrt(2)", "Im * Im", "2 * Im"],
        text: T(
          "Direnci {R} Ω olan bir ütünün ısıtıcı teli alternatif akım kaynağına bağlanıyor. Telden geçen akımın zamana bağlı grafiği şekildeki gibidir (tepe değeri I<sub>m</sub>) ve telin ortalama gücü {P} W'tır. Buna göre akımın tepe değeri I<sub>m</sub> kaç A'dir?",
          "The heating wire of an iron, with a resistance of {R} Ω, is connected to an alternating-current source. The graph shows the current through the wire against time (peak value I<sub>m</sub>) and the average power of the wire is {P} W. What is the peak current I<sub>m</sub>, in A?",
          "Der Heizdraht eines Bügeleisens mit dem Widerstand {R} Ω ist an eine Wechselstromquelle angeschlossen. Das Diagramm zeigt den Strom durch den Draht über der Zeit (Scheitelwert I<sub>m</sub>); die mittlere Leistung des Drahtes beträgt {P} W. Wie groß ist der Scheitelwert I<sub>m</sub> in A?"),
        figure: (v, f) => {
          const s = f.svg(340, 200);
          const pts = [];
          for (let i = 0; i <= 120; i++) { const t = (2 * v.Tm * i) / 120; pts.push([t, 1 * Math.sin((2 * Math.PI * t) / v.Tm)]); }
          s.add(f.graph({
            x: 58, y: 24, w: 205, h: 150, xmax: 2.15 * v.Tm, ymin: -1.3, ymax: 1.3,
            xticks: [v.Tm / 2, v.Tm, 1.5 * v.Tm, 2 * v.Tm], yticks: [1, -1], fx: (x) => f.n(x), fy: (y) => (y > 0 ? "Iₘ" : "−Iₘ"),
            xLabel: "t (ms)", yLabel: "i (A)", pts,
          }));
          return s;
        },
        steps: {
          tr: ["Ortalama güç P = I<sub>e</sub>² · R ve I<sub>e</sub> = I<sub>m</sub> / √2 olduğundan I<sub>m</sub>² = 2P / R.", "I<sub>m</sub>² = 2 · {P} / {R} = {=Im*Im}.", "I<sub>m</sub> = √{=Im*Im} = {Im} A. (Sık hata: bulunan I<sub>e</sub>'yi tepe değeri sanmak; I<sub>e</sub> = {=Im/sqrt(2):2} A'dir.)"],
          en: ["Average power P = I<sub>e</sub>² · R and I<sub>e</sub> = I<sub>m</sub> / √2, so I<sub>m</sub>² = 2P / R.", "I<sub>m</sub>² = 2 · {P} / {R} = {=Im*Im}.", "I<sub>m</sub> = √{=Im*Im} = {Im} A. (Common mistake: taking the effective value for the peak value; I<sub>e</sub> = {=Im/sqrt(2):2} A.)"],
          de: ["Mittlere Leistung P = I<sub>e</sub>² · R und I<sub>e</sub> = I<sub>m</sub> / √2, also I<sub>m</sub>² = 2P / R.", "I<sub>m</sub>² = 2 · {P} / {R} = {=Im*Im}.", "I<sub>m</sub> = √{=Im*Im} = {Im} A. (Häufiger Fehler: den Effektivwert für den Scheitelwert halten; I<sub>e</sub> = {=Im/sqrt(2):2} A.)"],
        },
      },
    ],
  });

  // ---------- 2) Seri RLC: frekans değişince reaktanslar ve etkin akım ----------
  QB.add({
    id: "fiz11-ac-rlc-frekans-reaktans-degisim",
    subject: "fizik", topic: "manyetizma", grade: 11, level: 3,
    vars: {
      R: { values: [10, 20, 30, 40] },
      XL: { values: [10, 20, 30, 40, 60, 80] },
      XC: { values: [10, 20, 30, 40, 60, 80, 120] },
      j: { min: 1, max: 3 },
      k: "pick(j, 2, 3, 0.5)",
      XL2: "k * XL", XC2: "XC / k",
      Z1: "sqrt(R * R + (XL - XC) * (XL - XC))", Z2: "sqrt(R * R + (XL2 - XC2) * (XL2 - XC2))",
    },
    where: ["abs(XL - XC) != abs(XL2 - XC2)"],
    changes: [
      { label: T("Bobinin reaktansı", "Reactance of the coil", "Blindwiderstand der Spule"), before: "XL", after: "XL2" },
      { label: T("Sığacın reaktansı", "Reactance of the capacitor", "Blindwiderstand des Kondensators"), before: "XC", after: "XC2" },
      { label: T("Devreden geçen etkin akım", "Effective current in the circuit", "Effektivstrom im Stromkreis"), before: "1 / Z1", after: "1 / Z2" },
    ],
    text: T(
      "Etkin gerilimi sabit, frekansı ayarlanabilen bir alternatif akım kaynağına {R} Ω'luk bir direnç, bir bobin ve bir sığaç seri bağlanıyor. Başlangıçtaki frekansta bobinin indüktif reaktansı {XL} Ω, sığacın kapasitif reaktansı {XC} Ω'dur. Kaynağın frekansı {if:j == 1|2 katına çıkarılırsa|}{if:j == 2|3 katına çıkarılırsa|}{if:j == 3|yarıya indirilirse|} bobinin reaktansı, sığacın reaktansı ve devreden geçen etkin akım nasıl değişir?",
      "A {R} Ω resistor, a coil and a capacitor are connected in series to an alternating-current source with constant effective voltage and adjustable frequency. At the initial frequency the inductive reactance of the coil is {XL} Ω and the capacitive reactance of the capacitor is {XC} Ω. If the source frequency is {if:j == 1|doubled|}{if:j == 2|tripled|}{if:j == 3|halved|}, how do the reactance of the coil, the reactance of the capacitor and the effective current in the circuit change?",
      "Ein Widerstand von {R} Ω, eine Spule und ein Kondensator sind in Reihe an eine Wechselspannungsquelle mit konstanter Effektivspannung und einstellbarer Frequenz angeschlossen. Bei der Anfangsfrequenz beträgt der induktive Blindwiderstand der Spule {XL} Ω und der kapazitive Blindwiderstand des Kondensators {XC} Ω. Wie ändern sich der Blindwiderstand der Spule, der des Kondensators und der Effektivstrom, wenn die Frequenz {if:j == 1|verdoppelt|}{if:j == 2|verdreifacht|}{if:j == 3|halbiert|} wird?",
    ),
    // Kurgular: frekans değişimi (ana); eleman değişimi (levha aralığı, çekirdek, dielektrik, sarım); RL devre; RC devre; rezonans frekansı.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: sabit frekansta eleman değişimi: sığaç ve bobin
        vars: {
          R: { values: [10, 20, 30, 40] }, XL: { values: [10, 20, 30, 40, 60, 80] }, XC: { values: [10, 20, 30, 40, 60, 80, 120] },
          j: { min: 1, max: 4 },
          XL2: "XL * pick(j, 1, 3, 1, 0.25)", XC2: "XC * pick(j, 2, 1, 0.5, 1)",
          Z1: "sqrt(R * R + (XL - XC) * (XL - XC))", Z2: "sqrt(R * R + (XL2 - XC2) * (XL2 - XC2))",
        },
        where: ["abs(XL - XC) != abs(XL2 - XC2)"],
        changes: [
          { label: T("Bobinin reaktansı", "Reactance of the coil", "Blindwiderstand der Spule"), before: "XL", after: "XL2" },
          { label: T("Sığacın reaktansı", "Reactance of the capacitor", "Blindwiderstand des Kondensators"), before: "XC", after: "XC2" },
          { label: T("Devreden geçen etkin akım", "Effective current in the circuit", "Effektivstrom im Stromkreis"), before: "1 / Z1", after: "1 / Z2" },
        ],
        text: T(
          "Etkin gerilimi ve frekansı sabit bir alternatif akım kaynağına {R} Ω'luk bir direnç, paralel levhalı bir sığaç ve bir bobin seri bağlanıyor. Başlangıçta bobinin indüktif reaktansı {XL} Ω, sığacın kapasitif reaktansı {XC} Ω'dur. {if:j == 1|Sığacın levhaları arasındaki uzaklık 2 katına çıkarılırsa|}{if:j == 2|Bobinin içine, indüktansını 3 katına çıkaran bir demir çekirdek sokulursa|}{if:j == 3|Sığacın levhaları arasına, sığayı 2 katına çıkaran bir yalıtkan konulursa|}{if:j == 4|Bobinin sarım sayısı yarıya indirilirse (boyu ve kesiti aynı kalıyor)|} bobinin reaktansı, sığacın reaktansı ve devreden geçen etkin akım nasıl değişir?",
          "A {R} Ω resistor, a parallel-plate capacitor and a coil are connected in series to an alternating-current source of constant effective voltage and frequency. Initially the inductive reactance of the coil is {XL} Ω and the capacitive reactance of the capacitor is {XC} Ω. {if:j == 1|If the distance between the capacitor plates is doubled|}{if:j == 2|If an iron core that triples the inductance is inserted into the coil|}{if:j == 3|If an insulator that doubles the capacitance is placed between the plates|}{if:j == 4|If the number of turns of the coil is halved (length and cross-section unchanged)|}, how do the reactance of the coil, the reactance of the capacitor and the effective current in the circuit change?",
          "Ein Widerstand von {R} Ω, ein Plattenkondensator und eine Spule sind in Reihe an eine Wechselspannungsquelle mit konstanter Effektivspannung und Frequenz angeschlossen. Anfangs beträgt der induktive Blindwiderstand der Spule {XL} Ω und der kapazitive Blindwiderstand des Kondensators {XC} Ω. Wie ändern sich der Blindwiderstand der Spule, der des Kondensators und der Effektivstrom, wenn {if:j == 1|der Plattenabstand des Kondensators verdoppelt wird|}{if:j == 2|ein Eisenkern, der die Induktivität verdreifacht, in die Spule geschoben wird|}{if:j == 3|zwischen die Platten ein Isolator gebracht wird, der die Kapazität verdoppelt|}{if:j == 4|die Windungszahl der Spule halbiert wird (Länge und Querschnitt bleiben gleich)|}?"),
        steps: {
          tr: ["Frekans sabit; X<sub>L</sub> = 2π·f·L, X<sub>C</sub> = 1 / (2π·f·C). {if:j == 1|d 2 kat → C yarıya iner → X<sub>C</sub> 2 kat artar.|}{if:j == 2|L 3 kat → X<sub>L</sub> 3 kat artar.|}{if:j == 3|C 2 kat → X<sub>C</sub> yarıya iner.|}{if:j == 4|L ∝ N² → L dörtte birine iner → X<sub>L</sub> dörtte birine iner.|}", "X<sub>L</sub> = {XL} → {XL2:1} Ω, X<sub>C</sub> = {XC} → {XC2:1} Ω; Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²): önce ≈ {Z1:1} Ω, sonra ≈ {Z2:1} Ω.", "Etkin gerilim sabit olduğundan I<sub>e</sub> = V<sub>e</sub> / Z: empedans {if:Z2 > Z1|arttığı için akım azalır|azaldığı için akım artar}."],
          en: ["The frequency is fixed; X<sub>L</sub> = 2π·f·L, X<sub>C</sub> = 1 / (2π·f·C). {if:j == 1|d doubles → C halves → X<sub>C</sub> doubles.|}{if:j == 2|L triples → X<sub>L</sub> triples.|}{if:j == 3|C doubles → X<sub>C</sub> halves.|}{if:j == 4|L ∝ N² → L falls to a quarter → X<sub>L</sub> falls to a quarter.|}", "X<sub>L</sub> = {XL} → {XL2:1} Ω, X<sub>C</sub> = {XC} → {XC2:1} Ω; Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²): first ≈ {Z1:1} Ω, then ≈ {Z2:1} Ω.", "With constant effective voltage I<sub>e</sub> = V<sub>e</sub> / Z: the impedance {if:Z2 > Z1|increases, so the current decreases|decreases, so the current increases}."],
          de: ["Die Frequenz ist fest; X<sub>L</sub> = 2π·f·L, X<sub>C</sub> = 1 / (2π·f·C). {if:j == 1|d verdoppelt → C halbiert → X<sub>C</sub> verdoppelt.|}{if:j == 2|L verdreifacht → X<sub>L</sub> verdreifacht.|}{if:j == 3|C verdoppelt → X<sub>C</sub> halbiert.|}{if:j == 4|L ∝ N² → L sinkt auf ein Viertel → X<sub>L</sub> sinkt auf ein Viertel.|}", "X<sub>L</sub> = {XL} → {XL2:1} Ω, X<sub>C</sub> = {XC} → {XC2:1} Ω; Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²): zuerst ≈ {Z1:1} Ω, dann ≈ {Z2:1} Ω.", "Bei konstanter Effektivspannung gilt I<sub>e</sub> = V<sub>e</sub> / Z: Die Impedanz {if:Z2 > Z1|steigt, also sinkt der Strom|sinkt, also steigt der Strom}."],
        },
      },
      { // 3: seri RL devresi
        vars: {
          R: { values: [10, 20, 30, 40] }, XL: { values: [10, 20, 30, 40, 60] },
          j: { min: 1, max: 4 },
          kX: "pick(j, 2, 1, 2, 0.5)", kR: "pick(j, 1, 2, 2, 0.5)",
          Z1: "sqrt(R * R + XL * XL)", Z2: "sqrt((kR * R) * (kR * R) + (kX * XL) * (kX * XL))",
        },
        where: [],
        changes: [
          { label: T("Bobinin reaktansı", "Reactance of the coil", "Blindwiderstand der Spule"), before: "XL", after: "kX * XL" },
          { label: T("Devrenin empedansı", "Impedance of the circuit", "Impedanz des Stromkreises"), before: "Z1", after: "Z2" },
          { label: T("Gerilim ile akım arasındaki faz farkı", "Phase difference between voltage and current", "Phasenverschiebung zwischen Spannung und Strom"), before: "atan(XL / R)", after: "atan(kX * XL / (kR * R))" },
        ],
        text: T(
          "Etkin gerilimi sabit, frekansı ayarlanabilen bir alternatif akım kaynağına {R} Ω'luk bir direnç ile bir bobin seri bağlanıyor. Başlangıçtaki frekansta bobinin indüktif reaktansı {XL} Ω'dur. {if:j == 1|Kaynağın frekansı 2 katına çıkarılırsa|}{if:j == 2|Direnç, aynı cinsten bir dirençle seri bağlanarak 2 katına çıkarılırsa|}{if:j == 3|Bobinin indüktansı ve direncin değeri 2 katına çıkarılırsa|}{if:j == 4|Kaynağın frekansı ve direncin değeri yarıya indirilirse|} bobinin reaktansı, devrenin empedansı ve gerilim ile akım arasındaki faz farkı nasıl değişir?",
          "A {R} Ω resistor and a coil are connected in series to an alternating-current source of constant effective voltage and adjustable frequency. At the initial frequency the inductive reactance of the coil is {XL} Ω. {if:j == 1|If the source frequency is doubled|}{if:j == 2|If the resistance is doubled by adding an identical resistor in series|}{if:j == 3|If the inductance of the coil and the value of the resistor are both doubled|}{if:j == 4|If the source frequency and the value of the resistor are both halved|}, how do the reactance of the coil, the impedance of the circuit and the phase difference between voltage and current change?",
          "Ein Widerstand von {R} Ω und eine Spule sind in Reihe an eine Wechselspannungsquelle mit konstanter Effektivspannung und einstellbarer Frequenz angeschlossen. Bei der Anfangsfrequenz beträgt der induktive Blindwiderstand der Spule {XL} Ω. Wie ändern sich der Blindwiderstand der Spule, die Impedanz des Kreises und die Phasenverschiebung zwischen Spannung und Strom, wenn {if:j == 1|die Frequenz der Quelle verdoppelt wird|}{if:j == 2|der Widerstand durch einen gleichen in Reihe verdoppelt wird|}{if:j == 3|die Induktivität der Spule und der Widerstandswert verdoppelt werden|}{if:j == 4|die Frequenz der Quelle und der Widerstandswert halbiert werden|}?"),
        steps: {
          tr: ["X<sub>L</sub> = 2π·f·L; Z = √(R² + X<sub>L</sub>²); tan φ = X<sub>L</sub> / R (akım gerilimden φ kadar geridedir).", "{if:j == 1|f 2 kat → X<sub>L</sub> 2 kat; R aynı → Z ve φ artar.|}{if:j == 2|X<sub>L</sub> aynı; R 2 kat → Z artar; X<sub>L</sub> / R azalır → φ azalır.|}{if:j == 3|X<sub>L</sub> ve R 2 kat → Z 2 kat artar; X<sub>L</sub> / R aynı → φ aynı.|}{if:j == 4|X<sub>L</sub> ve R yarıya iner → Z yarıya iner; X<sub>L</sub> / R aynı → φ aynı.|}", "Önce Z ≈ {Z1:1} Ω, sonra Z ≈ {Z2:1} Ω."],
          en: ["X<sub>L</sub> = 2π·f·L; Z = √(R² + X<sub>L</sub>²); tan φ = X<sub>L</sub> / R (the current lags the voltage by φ).", "{if:j == 1|f doubles → X<sub>L</sub> doubles; R unchanged → Z and φ increase.|}{if:j == 2|X<sub>L</sub> unchanged; R doubles → Z increases; X<sub>L</sub> / R decreases → φ decreases.|}{if:j == 3|X<sub>L</sub> and R double → Z doubles; X<sub>L</sub> / R unchanged → φ unchanged.|}{if:j == 4|X<sub>L</sub> and R halve → Z halves; X<sub>L</sub> / R unchanged → φ unchanged.|}", "First Z ≈ {Z1:1} Ω, then Z ≈ {Z2:1} Ω."],
          de: ["X<sub>L</sub> = 2π·f·L; Z = √(R² + X<sub>L</sub>²); tan φ = X<sub>L</sub> / R (der Strom eilt der Spannung um φ nach).", "{if:j == 1|f verdoppelt → X<sub>L</sub> verdoppelt; R gleich → Z und φ steigen.|}{if:j == 2|X<sub>L</sub> gleich; R verdoppelt → Z steigt; X<sub>L</sub> / R sinkt → φ sinkt.|}{if:j == 3|X<sub>L</sub> und R verdoppeln sich → Z verdoppelt; X<sub>L</sub> / R gleich → φ gleich.|}{if:j == 4|X<sub>L</sub> und R halbieren sich → Z halbiert; X<sub>L</sub> / R gleich → φ gleich.|}", "Zuerst Z ≈ {Z1:1} Ω, dann Z ≈ {Z2:1} Ω."],
        },
      },
      { // 4: seri RC devresi
        vars: {
          R: { values: [10, 20, 30, 40] }, XC: { values: [10, 20, 30, 40, 60] },
          j: { min: 1, max: 4 },
          kX: "pick(j, 0.5, 1, 0.5, 0.25)", kR: "pick(j, 1, 2, 2, 3)",
          Z1: "sqrt(R * R + XC * XC)", Z2: "sqrt((kR * R) * (kR * R) + (kX * XC) * (kX * XC))",
        },
        where: ["abs(Z1 - Z2) > 0.5"],
        changes: [
          { label: T("Sığacın reaktansı", "Reactance of the capacitor", "Blindwiderstand des Kondensators"), before: "XC", after: "kX * XC" },
          { label: T("Devrenin empedansı", "Impedance of the circuit", "Impedanz des Stromkreises"), before: "Z1", after: "Z2" },
          { label: T("Gerilim ile akım arasındaki faz farkı", "Phase difference between voltage and current", "Phasenverschiebung zwischen Spannung und Strom"), before: "atan(XC / R)", after: "atan(kX * XC / (kR * R))" },
        ],
        text: T(
          "Bir ses filtresinde, {R} Ω'luk bir direnç ve bir sığaç seri bağlanmış olup devre, etkin gerilimi değişmeyen ve frekansı ayarlanabilen bir kaynaktan beslenmektedir. Başlangıçtaki frekansta sığacın kapasitif reaktansı {XC} Ω'dur. {if:j == 1|Kaynağın frekansı 2 katına çıkarılırsa|}{if:j == 2|Direnç, aynı cinsten bir dirençle seri bağlanarak 2 katına çıkarılırsa|}{if:j == 3|Sığanın değeri ve direncin değeri 2 katına çıkarılırsa|}{if:j == 4|Kaynağın frekansı 4 katına, direncin değeri 3 katına çıkarılırsa|} sırasıyla sığacın reaktansı, devrenin empedansı ve gerilim ile akım arasındaki faz farkı nasıl değişir?",
          "A {R} Ω resistor and a capacitor are connected in series to an alternating-current source of constant effective voltage and adjustable frequency. At the initial frequency the capacitive reactance of the capacitor is {XC} Ω. {if:j == 1|If the source frequency is doubled|}{if:j == 2|If the resistance is doubled by adding an identical resistor in series|}{if:j == 3|If the capacitance and the value of the resistor are both doubled|}{if:j == 4|If the source frequency is quadrupled and the value of the resistor is tripled|}, how do the reactance of the capacitor, the impedance of the circuit and the phase difference between voltage and current change?",
          "Ein Widerstand von {R} Ω und ein Kondensator sind in Reihe an eine Wechselspannungsquelle mit konstanter Effektivspannung und einstellbarer Frequenz angeschlossen. Bei der Anfangsfrequenz beträgt der kapazitive Blindwiderstand des Kondensators {XC} Ω. Wie ändern sich der Blindwiderstand des Kondensators, die Impedanz des Kreises und die Phasenverschiebung zwischen Spannung und Strom, wenn {if:j == 1|die Frequenz der Quelle verdoppelt wird|}{if:j == 2|der Widerstand durch einen gleichen in Reihe verdoppelt wird|}{if:j == 3|die Kapazität und der Widerstandswert verdoppelt werden|}{if:j == 4|die Frequenz der Quelle vervierfacht und der Widerstandswert verdreifacht wird|}?"),
        steps: {
          tr: ["X<sub>C</sub> = 1 / (2π·f·C); Z = √(R² + X<sub>C</sub>²); tan φ = X<sub>C</sub> / R (akım gerilimden φ kadar ileridedir).", "{if:j == 1|f 2 kat → X<sub>C</sub> yarıya iner; R aynı → Z ve φ azalır.|}{if:j == 2|X<sub>C</sub> aynı; R 2 kat → Z artar; X<sub>C</sub> / R azalır → φ azalır.|}{if:j == 3|C 2 kat → X<sub>C</sub> yarıya iner; R 2 kat → X<sub>C</sub> / R dörtte birine iner → φ azalır; Z hesapla karşılaştırılır.|}{if:j == 4|f 4 kat → X<sub>C</sub> dörtte birine iner; R 3 kat → X<sub>C</sub> / R on ikide bire iner → φ azalır; Z hesapla karşılaştırılır.|}", "Z önce ≈ {Z1:1} Ω, sonra ≈ {Z2:1} Ω → empedans {if:Z2 > Z1|artar|azalır}."],
          en: ["X<sub>C</sub> = 1 / (2π·f·C); Z = √(R² + X<sub>C</sub>²); tan φ = X<sub>C</sub> / R (the current leads the voltage by φ).", "{if:j == 1|f doubles → X<sub>C</sub> halves; R unchanged → Z and φ decrease.|}{if:j == 2|X<sub>C</sub> unchanged; R doubles → Z increases; X<sub>C</sub> / R decreases → φ decreases.|}{if:j == 3|C doubles → X<sub>C</sub> halves; R doubles → X<sub>C</sub> / R falls to a quarter → φ decreases; Z is found by calculation.|}{if:j == 4|f quadruples → X<sub>C</sub> falls to a quarter; R triples → X<sub>C</sub> / R falls to 1/12 → φ decreases; Z is found by calculation.|}", "Z first ≈ {Z1:1} Ω, then ≈ {Z2:1} Ω → the impedance {if:Z2 > Z1|increases|decreases}."],
          de: ["X<sub>C</sub> = 1 / (2π·f·C); Z = √(R² + X<sub>C</sub>²); tan φ = X<sub>C</sub> / R (der Strom eilt der Spannung um φ voraus).", "{if:j == 1|f verdoppelt → X<sub>C</sub> halbiert; R gleich → Z und φ sinken.|}{if:j == 2|X<sub>C</sub> gleich; R verdoppelt → Z steigt; X<sub>C</sub> / R sinkt → φ sinkt.|}{if:j == 3|C verdoppelt → X<sub>C</sub> halbiert; R verdoppelt → X<sub>C</sub> / R sinkt auf ein Viertel → φ sinkt; Z wird berechnet.|}{if:j == 4|f vervierfacht → X<sub>C</sub> sinkt auf ein Viertel; R verdreifacht → X<sub>C</sub> / R sinkt auf 1/12 → φ sinkt; Z wird berechnet.|}", "Z zuerst ≈ {Z1:1} Ω, dann ≈ {Z2:1} Ω → die Impedanz {if:Z2 > Z1|steigt|sinkt}."],
        },
      },
      { // 5: rezonans: frekans, rezonanstaki akım, karakteristik reaktans
        vars: {
          R: { values: [10, 20, 50] }, Lm: { values: [50, 100, 200] }, Cu: { values: [5, 10, 20] }, V: { values: [12, 24, 60] },
          j: { min: 1, max: 5 },
          kL: "pick(j, 1, 1, 4, 4, 2)", kC: "pick(j, 4, 1, 1, 4, 1)", kR: "pick(j, 1, 2, 1, 1, 0.5)",
          f0a: "1 / (sqrt(kL * Lm * kC * Cu) / sqrt(Lm * Cu))", X0a: "sqrt(Lm / Cu)", X0b: "sqrt(kL * Lm / (kC * Cu))",
        },
        where: [],
        changes: [
          { label: T("Rezonans frekansı", "Resonance frequency", "Resonanzfrequenz"), before: "1", after: "f0a" },
          { label: T("Rezonanstaki etkin akım", "Effective current at resonance", "Effektivstrom bei Resonanz"), before: "1 / R", after: "1 / (kR * R)" },
          { label: T("Rezonansta bobinin reaktansı", "Reactance of the coil at resonance", "Blindwiderstand der Spule bei Resonanz"), before: "X0a", after: "X0b" },
        ],
        text: T(
          "Etkin gerilimi {V} V olan, frekansı ayarlanabilen bir alternatif akım kaynağına {R} Ω'luk bir direnç, {Lm} mH'lik bir bobin ve {Cu} μF'lık bir sığaç seri bağlanıyor ve frekans, devre rezonansa gelecek biçimde ayarlanıyor. {if:j == 1|Sığaç, kapasitesi 4 katı olan başka bir sığaçla değiştirilirse|}{if:j == 2|Direnç, aynı cinsten bir dirençle seri bağlanarak 2 katına çıkarılırsa|}{if:j == 3|Bobin, indüktansı 4 katı olan başka bir bobinle değiştirilirse|}{if:j == 4|Bobinin indüktansı ve sığacın kapasitesi 4 katına çıkarılırsa|}{if:j == 5|Bobinin indüktansı 2 katına, direncin değeri yarıya çıkarılırsa|} ve frekans yine yeni rezonans değerine ayarlanırsa rezonans frekansı, rezonanstaki etkin akım ve rezonansta bobinin reaktansı nasıl değişir?",
          "A {R} Ω resistor, a {Lm} mH coil and a {Cu} μF capacitor are connected in series to an alternating-current source of {V} V effective voltage and adjustable frequency, and the frequency is set so that the circuit is at resonance. {if:j == 1|If the capacitor is replaced by one of four times the capacitance|}{if:j == 2|If the resistance is doubled by adding an identical resistor in series|}{if:j == 3|If the coil is replaced by one of four times the inductance|}{if:j == 4|If the inductance of the coil and the capacitance of the capacitor are both quadrupled|}{if:j == 5|If the inductance of the coil is doubled and the value of the resistor is halved|} and the frequency is again set to the new resonance value, how do the resonance frequency, the effective current at resonance and the reactance of the coil at resonance change?",
          "Ein Widerstand von {R} Ω, eine Spule von {Lm} mH und ein Kondensator von {Cu} μF sind in Reihe an eine Wechselspannungsquelle mit {V} V Effektivspannung und einstellbarer Frequenz angeschlossen; die Frequenz ist auf Resonanz eingestellt. Wie ändern sich Resonanzfrequenz, Effektivstrom bei Resonanz und Blindwiderstand der Spule bei Resonanz, wenn {if:j == 1|der Kondensator durch einen mit vierfacher Kapazität ersetzt wird|}{if:j == 2|der Widerstand durch einen gleichen in Reihe verdoppelt wird|}{if:j == 3|die Spule durch eine mit vierfacher Induktivität ersetzt wird|}{if:j == 4|die Induktivität der Spule und die Kapazität des Kondensators vervierfacht werden|}{if:j == 5|die Induktivität der Spule verdoppelt und der Widerstandswert halbiert wird|} und die Frequenz wieder auf den neuen Resonanzwert eingestellt wird?"),
        steps: {
          tr: ["Rezonansta X<sub>L</sub> = X<sub>C</sub>: f<sub>0</sub> = 1 / (2π·√(L·C)), Z = R → I<sub>e</sub> = V<sub>e</sub> / R; bobinin reaktansı X<sub>L</sub> = 2π·f<sub>0</sub>·L = √(L / C).", "{if:j == 1|C 4 kat → f<sub>0</sub> yarıya iner; R aynı → akım aynı; √(L / C) yarıya iner.|}{if:j == 2|L, C aynı → f<sub>0</sub> aynı; R 2 kat → akım yarıya iner; √(L / C) aynı.|}{if:j == 3|L 4 kat → f<sub>0</sub> yarıya iner; akım aynı; √(L / C) 2 kat artar.|}{if:j == 4|L·C 16 kat → f<sub>0</sub> dörtte birine iner; akım aynı; L / C aynı → reaktans aynı.|}{if:j == 5|L 2 kat → f<sub>0</sub> azalır; R yarıya → akım 2 kat artar; √(L / C) artar.|}"],
          en: ["At resonance X<sub>L</sub> = X<sub>C</sub>: f<sub>0</sub> = 1 / (2π·√(L·C)), Z = R → I<sub>e</sub> = V<sub>e</sub> / R; the coil's reactance X<sub>L</sub> = 2π·f<sub>0</sub>·L = √(L / C).", "{if:j == 1|C ×4 → f<sub>0</sub> halves; R unchanged → current unchanged; √(L / C) halves.|}{if:j == 2|L, C unchanged → f<sub>0</sub> unchanged; R doubles → current halves; √(L / C) unchanged.|}{if:j == 3|L ×4 → f<sub>0</sub> halves; current unchanged; √(L / C) doubles.|}{if:j == 4|L·C ×16 → f<sub>0</sub> falls to a quarter; current unchanged; L / C unchanged → reactance unchanged.|}{if:j == 5|L ×2 → f<sub>0</sub> decreases; R halves → current doubles; √(L / C) increases.|}"],
          de: ["Bei Resonanz gilt X<sub>L</sub> = X<sub>C</sub>: f<sub>0</sub> = 1 / (2π·√(L·C)), Z = R → I<sub>e</sub> = V<sub>e</sub> / R; der Blindwiderstand der Spule ist X<sub>L</sub> = 2π·f<sub>0</sub>·L = √(L / C).", "{if:j == 1|C ×4 → f<sub>0</sub> halbiert; R gleich → Strom gleich; √(L / C) halbiert.|}{if:j == 2|L, C gleich → f<sub>0</sub> gleich; R verdoppelt → Strom halbiert; √(L / C) gleich.|}{if:j == 3|L ×4 → f<sub>0</sub> halbiert; Strom gleich; √(L / C) verdoppelt.|}{if:j == 4|L·C ×16 → f<sub>0</sub> sinkt auf ein Viertel; Strom gleich; L / C gleich → Blindwiderstand gleich.|}{if:j == 5|L ×2 → f<sub>0</sub> sinkt; R halbiert → Strom verdoppelt; √(L / C) steigt.|}"],
        },
      },
    ],
  });

  // ---------- 3) Seri–paralel sığaçlar: bir sığacın yükü (devre şekilli) ----------
  // Sığaç devresi şekilleri (seri–paralel yük): C1, C2 ∥ C3 ile seri; pil yeri, anahtar ve kart çerçevesi kurguya göre değişir.
  const SIGAC_SP = (o) => (v, f) => {
    const s = f.svg(320, 222);
    const L = 40, Rt = 280, xn = 160;
    const yU = o.pilUst ? 38 : 172, y1 = o.pilUst ? 98 : 50, y3 = o.pilUst ? 160 : 115;
    if (o.kutu) s.add(f.rect(L - 18, 18, Rt - L + 36, 200, "ghost", 8), f.text(Rt + 18, 8, o.kutu, { cls: "mut", a: "end" }));
    const bx1 = o.anahtar ? 150 : 120, bx2 = o.anahtar ? 230 : 200;
    const bat = () => { s.add(f.line(L, yU, o.anahtar ? L + 20 : bx1, yU), f.battery(bx1, yU, bx2, yU, f.n(v.V) + " V"), f.line(bx2, yU, Rt, yU));
      if (o.anahtar) s.add(f.switchClosed(L + 20, yU, L + 70, "S"), f.line(L + 70, yU, bx1, yU));
      if (o.hat) s.add(f.text(Rt - 8, yU - 14, o.hat, { cls: "mut", a: "end" })); };
    s.add(f.line(L, y1, L, yU), f.line(Rt, Math.min(y1, yU), Rt, Math.max(y3, yU)));
    if (o.pilUst) bat();
    s.add(f.kondansator(L, xn, y1, "C_1"), f.kondansator(xn, Rt, y1, "C_2"),
      f.line(xn, y1, xn, y3), f.kondansator(xn, Rt, y3, "C_3"));
    if (!o.pilUst) bat();
    return s;
  };
  QB.add({
    id: "fiz-sigac-seri-paralel-yuk",
    subject: "fizik", topic: "elektrikalan", grade: 11, level: 2,
    vars: {
      C1: { values: [2, 3, 4, 6, 8, 12] },
      C2: { values: [1, 2, 3, 4, 6] }, C3: { values: [1, 2, 3, 4, 6] },
      V: { values: [6, 12, 18, 24, 30, 36] },
      C23: "C2 + C3",
      Q: "V * C1 * C23 / (C1 + C23)",
      Q2: "Q * C2 / C23",
      d1: "Q",                                         // toplam yük C2'ye yazıldı
      d2: "C2 * V",                                    // C2 doğrudan üretece bağlı sanıldı
      d3: "Q / 2",                                     // paralel sığaçlar yükü eşit paylaşır sanıldı
      d4: "V / (1 / C1 + 1 / C2 + 1 / C3)",            // üç sığaç seri sanıldı
    },
    where: ["C2 != C3", "abs(Q2 - round(Q2)) < 0.000001", ...distinct(["Q2", "d1", "d2", "d3", "d4"], 0)],
    answer: "Q2", decimals: 0, unit: "μC",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Sığaları C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF ve C<sub>3</sub> = {C3} μF olan başlangıçta yüksüz üç sığaç, gerilimi {V} V olan bir üretece şekildeki gibi bağlanıyor. Sığaçlar tamamen dolduğunda C<sub>2</sub> sığacının yükü kaç μC olur?",
      "Three initially uncharged capacitors with capacitances C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF and C<sub>3</sub> = {C3} μF are connected to a {V} V battery as shown. When the capacitors are fully charged, what is the charge on C<sub>2</sub>, in μC?",
      "Drei anfangs ungeladene Kondensatoren mit den Kapazitäten C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF und C<sub>3</sub> = {C3} μF werden wie abgebildet an eine Spannungsquelle mit {V} V angeschlossen. Welche Ladung in μC trägt C<sub>2</sub>, wenn die Kondensatoren vollständig geladen sind?",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 210);
      const L = 40, Rt = 280, yt = 50, yb = 170, xn = 160;
      s.add(
        f.line(L, yt, L, yb), f.line(Rt, yt, Rt, yb),
        f.kondansator(L, xn, yt, "C_1"),
        f.kondansator(xn, Rt, yt, "C_2"),
        f.line(xn, yt, xn, 115), f.kondansator(xn, Rt, 115, "C_3"), f.line(Rt, yt, Rt, 115),
        f.line(L, yb, 120, yb), f.battery(120, yb, 200, yb, f.n(v.V) + " V"), f.line(200, yb, Rt, yb),
      );
      return s;
    },
    // Kurgular: sığaçlar + üreteç, flaş sığaç bankası (pil üstte), laboratuvar anahtarlı devre, breadboard robot devresi, ses yükselticisi besleme filtresi
    scenarios: [
      { figure: SIGAC_SP({}) },
      { figure: SIGAC_SP({ pilUst: true, hat: "Vcc" }), text: T(
        "Bir fotoğraf makinesinin flaş devresinde, başlangıçta yüksüz C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF ve C<sub>3</sub> = {C3} μF sığaçları, {V} V'luk bir kaynağa şekildeki gibi bağlanıyor. Sığaçlar tamamen dolduğunda C<sub>2</sub> sığacının yükü kaç μC olur?",
        "In the flash circuit of a camera, initially uncharged capacitors C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF and C<sub>3</sub> = {C3} μF are connected to a {V} V source as shown. When the capacitors are fully charged, what is the charge on C<sub>2</sub>, in μC?",
        "In der Blitzschaltung einer Kamera werden die anfangs ungeladenen Kondensatoren C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF und C<sub>3</sub> = {C3} μF wie abgebildet an eine {V}-V-Quelle angeschlossen. Welche Ladung in μC trägt C<sub>2</sub>, wenn die Kondensatoren vollständig geladen sind?") },
      { figure: SIGAC_SP({ anahtar: true }), text: T(
        "Okul laboratuvarında bir öğrenci, başlangıçta yüksüz C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF ve C<sub>3</sub> = {C3} μF sığaçlarını {V} V'luk bir üretece şekildeki gibi bağlıyor ve S anahtarını kapatarak sığaçların dolmasını bekliyor. Sığaçlar tamamen dolduğunda C<sub>2</sub> sığacının yükü kaç μC olur?",
        "In the school lab, a student connects initially uncharged capacitors C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF and C<sub>3</sub> = {C3} μF to a {V} V supply as shown, closes switch S and waits for the capacitors to charge. When the capacitors are fully charged, what is the charge on C<sub>2</sub>, in μC?",
        "Im Schullabor schließt ein Schüler die anfangs ungeladenen Kondensatoren C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF und C<sub>3</sub> = {C3} μF wie abgebildet an eine {V}-V-Quelle an, schließt den Schalter S und wartet, bis die Kondensatoren geladen sind. Welche Ladung in μC trägt C<sub>2</sub>, wenn die Kondensatoren vollständig geladen sind?") },
      { figure: SIGAC_SP({ pilUst: true, anahtar: true, kutu: "breadboard" }), text: T(
        "Bir robot kolunun denetim devresini lehimsiz devre tahtası (breadboard) üzerinde kuran takım, başlangıçta yüksüz C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF ve C<sub>3</sub> = {C3} μF sığaçlarını {V} V'luk bataryaya şekildeki gibi bağlıyor ve S anahtarını kapatıyor. Sığaçlar tamamen dolduğunda C<sub>2</sub> sığacının yükü kaç μC olur?",
        "A team building a robot arm's control circuit on a solderless breadboard connects initially uncharged capacitors C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF and C<sub>3</sub> = {C3} μF to a {V} V battery as shown and closes switch S. When the capacitors are fully charged, what is the charge on C<sub>2</sub>, in μC?",
        "Ein Team, das die Steuerschaltung eines Roboterarms auf einem Steckbrett aufbaut, schließt die anfangs ungeladenen Kondensatoren C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF und C<sub>3</sub> = {C3} μF wie abgebildet an eine {V}-V-Batterie an und schließt den Schalter S. Welche Ladung in μC trägt C<sub>2</sub>, wenn die Kondensatoren vollständig geladen sind?") },
      { figure: SIGAC_SP({ kutu: "PCB", hat: "Vcc" }), text: T(
        "Bir ses yükseltecinin devre kartında besleme filtresi olarak kullanılan, başlangıçta yüksüz C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF ve C<sub>3</sub> = {C3} μF sığaçları, {V} V'luk besleme hattına şekildeki gibi bağlanıyor. Sığaçlar tamamen dolduğunda C<sub>2</sub> sığacının yükü kaç μC olur?",
        "On the circuit board of an audio amplifier, initially uncharged capacitors C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF and C<sub>3</sub> = {C3} μF used as a supply filter are connected to the {V} V supply line as shown. When the capacitors are fully charged, what is the charge on C<sub>2</sub>, in μC?",
        "Auf der Platine eines Audioverstärkers werden die anfangs ungeladenen Kondensatoren C<sub>1</sub> = {C1} μF, C<sub>2</sub> = {C2} μF und C<sub>3</sub> = {C3} μF, die als Siebglied der Versorgung dienen, wie abgebildet an die {V}-V-Versorgungsleitung angeschlossen. Welche Ladung in μC trägt C<sub>2</sub>, wenn die Kondensatoren vollständig geladen sind?") },
    ],
  });

  // ---------- 4) Levhalı sığaç: bağlı / ayrılmış iken aralık, yalıtkan, alan değişimi ----------
  // b = 1 üretece bağlı (V sabit), 2 dolduktan sonra ayrılmış (Q sabit).
  // a = 1 aralık 2 katı, 2 aralık yarı, 3 aralık tamamen yalıtkanla dolduruluyor (κ), 4 karşılıklı alan yarıya iniyor.
  // Levha bağlantı değişimi: kurgular yalnız belirli bir işlemi (aralık, yalıtkan, alan) sorar; a kümesini kurgu belirler.
  const LBV = (a) => ({
    b: { values: [1, 2] }, a,
    kap: { values: [2, 3, 4, 5] },
    dmm: { values: [2, 3, 4, 5, 6] },
    Cr: "pick(a, 0.5, 2, kap, 0.5)",            // yeni sığa / eski sığa
    dr: "pick(a, 2, 0.5, 1, 1)",                // yeni aralık / eski aralık
    Q2: "if(b == 1, Cr, 1)", V2: "if(b == 1, 1, 1 / Cr)", E2: "V2 / dr",
  });
  const LBT = (tr, en, de, ftr, fen, fde) => ({ text: T(
    tr + " {if:b == 1|Sığaç üretece bağlı kalırken|Sığaç üreteçten ayrıldıktan sonra} " + ftr + " Buna göre sığacın levhalarındaki yük, levhalar arasındaki potansiyel farkı ve elektrik alan nasıl değişir?",
    en + " {if:b == 1|While the capacitor stays connected to the battery,|After the capacitor is disconnected from the battery,} " + fen + " How do the charge on the plates, the potential difference between the plates and the electric field between them change?",
    de + " {if:b == 1|Während der Kondensator mit der Quelle verbunden bleibt,|Nachdem der Kondensator von der Quelle getrennt wurde,} " + fde + " Wie ändern sich die Ladung auf den Platten, die Spannung zwischen den Platten und das elektrische Feld zwischen ihnen?") });
  QB.add({
    id: "fiz-sigac-levha-baglanti-degisim",
    subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    vars: LBV({ min: 1, max: 4 }),
    changes: [
      { label: T("Levhalardaki yük", "Charge on the plates", "Ladung auf den Platten"), before: "1", after: "Q2" },
      { label: T("Levhalar arasındaki potansiyel farkı", "Potential difference between the plates", "Spannung zwischen den Platten"), before: "1", after: "V2" },
      { label: T("Levhalar arasındaki elektrik alan", "Electric field between the plates", "Elektrisches Feld zwischen den Platten"), before: "1", after: "E2" },
    ],
    text: T(
      "Levhaları arasında hava bulunan ve levhaları arasındaki uzaklık {dmm} mm olan düzlem levhalı bir sığaç, bir üretece bağlanarak tamamen dolduruluyor. {if:b == 1|Sığaç üretece bağlı kalırken|Sığaç üreteçten ayrıldıktan sonra} " +
        flat("a", ["levhalar arasındaki uzaklık {=2*dmm} mm'ye çıkarılıyor.", "levhalar arasındaki uzaklık {=dmm/2} mm'ye indiriliyor.", "levhaların arası, dielektrik sabiti {kap} olan bir yalıtkanla tamamen dolduruluyor.", "levhalardan biri kendi düzleminde kaydırılarak levhaların karşılıklı alanı yarıya indiriliyor."]) +
        " Buna göre sığacın levhalarındaki yük, levhalar arasındaki potansiyel farkı ve elektrik alan nasıl değişir?",
      "A parallel-plate capacitor with air between its plates and a plate separation of {dmm} mm is fully charged by a battery. {if:b == 1|While the capacitor stays connected to the battery,|After the capacitor is disconnected from the battery,} " +
        flat("a", ["the plate separation is increased to {=2*dmm} mm.", "the plate separation is reduced to {=dmm/2} mm.", "the space between the plates is completely filled with an insulator of dielectric constant {kap}.", "one plate is slid in its own plane so that the overlapping area of the plates is halved."]) +
        " How do the charge on the plates, the potential difference between the plates and the electric field between them change?",
      "Ein Plattenkondensator mit Luft zwischen den Platten und dem Plattenabstand {dmm} mm wird an einer Spannungsquelle vollständig geladen. {if:b == 1|Während der Kondensator mit der Quelle verbunden bleibt,|Nachdem der Kondensator von der Quelle getrennt wurde,} " +
        flat("a", ["wird der Plattenabstand auf {=2*dmm} mm vergrößert.", "wird der Plattenabstand auf {=dmm/2} mm verkleinert.", "wird der Raum zwischen den Platten vollständig mit einem Isolator der Dielektrizitätszahl {kap} gefüllt.", "wird eine Platte in ihrer Ebene verschoben, sodass die sich gegenüberliegende Fläche halbiert wird."]) +
        " Wie ändern sich die Ladung auf den Platten, die Spannung zwischen den Platten und das elektrische Feld zwischen ihnen?",
    ),
    // Kurgular: sığaç + üreteç, kondansatör mikrofon (aralık), nem sensörü (yalıtkan), radyo ayar sığacı (kesişim alanı), yağ seviyesi sensörü / yakınlık tuşu
    scenarios: [
      {},
      { vars: LBV({ values: [1, 2] }), ...LBT(
        "Bir kondansatör mikrofonun levhaları arasında hava vardır ve levhalar arasındaki uzaklık {dmm} mm'dir; mikrofonun düzlem levhalı sığacı bir üretece bağlanarak tamamen dolduruluyor.",
        "The plates of a condenser microphone have air between them and are {dmm} mm apart; its parallel-plate capacitor is fully charged by a battery.",
        "Zwischen den Platten eines Kondensatormikrofons ist Luft, der Plattenabstand beträgt {dmm} mm; der Plattenkondensator wird an einer Quelle vollständig geladen.",
        flat("a", ["gelen ses basıncı hareketli levhayı geriye iterek levhalar arasındaki uzaklığı {=2*dmm} mm'ye çıkarıyor.", "gelen ses basıncı hareketli levhayı ileri iterek levhalar arasındaki uzaklığı {=dmm/2} mm'ye indiriyor."]),
        flat("a", ["the sound pressure pushes the moving plate back so that the separation grows to {=2*dmm} mm.", "the sound pressure pushes the moving plate forward so that the separation shrinks to {=dmm/2} mm."]),
        flat("a", ["drückt der Schalldruck die bewegliche Platte zurück, sodass der Abstand auf {=2*dmm} mm wächst.", "drückt der Schalldruck die bewegliche Platte vor, sodass der Abstand auf {=dmm/2} mm schrumpft."])) },
      { vars: LBV({ values: [3] }), ...LBT(
        "Bir tahıl ambarındaki nem sensörünün levhaları arasında hava vardır ve levhalar arasındaki uzaklık {dmm} mm'dir; sensörün düzlem levhalı sığacı bir üretece bağlanarak tamamen dolduruluyor.",
        "The plates of a moisture sensor in a grain store have air between them and are {dmm} mm apart; the sensor's parallel-plate capacitor is fully charged by a battery.",
        "Zwischen den Platten eines Feuchtesensors in einem Getreidelager ist Luft, der Plattenabstand beträgt {dmm} mm; der Plattenkondensator des Sensors wird an einer Quelle vollständig geladen.",
        "levhaların arası, nemli tahılın dielektrik sabiti {kap} olan bir malzeme gibi davranmasıyla tamamen doluyor.",
        "the space between the plates is completely filled by damp grain that acts like a material of dielectric constant {kap}.",
        "wird der Raum zwischen den Platten vollständig mit feuchtem Getreide gefüllt, das wie ein Stoff mit der Dielektrizitätszahl {kap} wirkt.") },
      { vars: LBV({ values: [4] }), ...LBT(
        "Bir radyonun ayar sığacında levhalar arasında hava vardır ve levhalar arasındaki uzaklık {dmm} mm'dir; bu düzlem levhalı sığaç bir üretece bağlanarak tamamen dolduruluyor.",
        "In a radio's tuning capacitor there is air between the plates, which are {dmm} mm apart; this parallel-plate capacitor is fully charged by a battery.",
        "Im Abstimmkondensator eines Radios ist zwischen den Platten Luft, der Plattenabstand beträgt {dmm} mm; dieser Plattenkondensator wird an einer Quelle vollständig geladen.",
        "ayar düğmesi çevrilerek levhalardan biri kendi düzleminde kaydırılıyor ve levhaların karşılıklı alanı yarıya iniyor.",
        "the tuning knob is turned so that one plate slides in its own plane and the overlapping area of the plates is halved.",
        "wird am Abstimmknopf gedreht, sodass eine Platte in ihrer Ebene verschoben und die gegenüberliegende Fläche halbiert wird.") },
      { vars: LBV({ values: [1, 3] }), ...LBT(
        "Bir yakıt deposundaki seviye sensörünün düzlem levhalı sığacında levhalar arasında hava vardır ve levhalar arasındaki uzaklık {dmm} mm'dir; sığaç bir üretece bağlanarak tamamen dolduruluyor.",
        "In the parallel-plate capacitor of a level sensor in a fuel tank there is air between the plates, which are {dmm} mm apart; the capacitor is fully charged by a battery.",
        "Im Plattenkondensator eines Füllstandssensors in einem Kraftstofftank ist zwischen den Platten Luft, der Plattenabstand beträgt {dmm} mm; der Kondensator wird an einer Quelle vollständig geladen.",
        flat("a", ["bir bakım sırasında levhalar gevşeyip aralarındaki uzaklık {=2*dmm} mm'ye çıkıyor.", "", "yakıt yükselerek levhaların arasını, dielektrik sabiti {kap} olan sıvıyla tamamen dolduruyor."]),
        flat("a", ["during maintenance the plates come loose and the separation grows to {=2*dmm} mm.", "", "the fuel rises and completely fills the space between the plates with a liquid of dielectric constant {kap}."]),
        flat("a", ["lösen sich bei Wartungsarbeiten die Platten, und der Abstand wächst auf {=2*dmm} mm.", "", "steigt der Kraftstoff und füllt den Raum zwischen den Platten vollständig mit einer Flüssigkeit der Dielektrizitätszahl {kap}."])) },
    ],
  });

  // ---------- 5) Kareli düzlemde iki noktasal yük: üç noktanın potansiyel sıralaması (şekilli) ----------
  // Yükler A(1, 2) ve B(5, 2) kare köşelerinde; noktalar aday listeden. V ∝ q / r.
  const PX = [0, 1, 2, 3, 3, 4, 6, 6, 2, 4, 0, 5];
  const PY = [0, 0, 1, 0, 4, 3, 2, 4, 3, 1, 3, 4];
  const pk = (p, arr) => `pick(${p}, ${arr.join(", ")})`;
  const Vx = (X) => `qA / sqrt((x${X} - 1) ^ 2 + (y${X} - 2) ^ 2) + qB / sqrt((x${X} - 5) ^ 2 + (y${X} - 2) ^ 2)`;
  const Wx = (X) => `abs(qA) / sqrt((x${X} - 1) ^ 2 + (y${X} - 2) ^ 2) + abs(qB) / sqrt((x${X} - 5) ^ 2 + (y${X} - 2) ^ 2)`;
  const Nx = (X) => `if((x${X} - 1) ^ 2 + (y${X} - 2) ^ 2 < (x${X} - 5) ^ 2 + (y${X} - 2) ^ 2, qA / sqrt((x${X} - 1) ^ 2 + (y${X} - 2) ^ 2), qB / sqrt((x${X} - 5) ^ 2 + (y${X} - 2) ^ 2))`;
  const sep = (a, b) => `(abs(${a} - ${b}) < 0.000001 or abs(${a} - ${b}) > 0.08 * max(abs(${a}), abs(${b})))`;
  // Kare bölmeli düzlemde iki yük + K, L, M noktaları: çerçeve, kare işaretler, ölçek yazısı, A–B ölçü çizgisi, ayaklar kurguya göre değişir.
  const KIS_SEKIL = (o) => (v, f) => {
    const c = 40, x0 = 30, y0 = o.dim ? 50 : o.kutu ? 36 : 20, X = (x) => x0 + x * c, Y = (y) => y0 + (4 - y) * c;
    const s = f.svg(300, y0 + 160 + (o.olcek ? 34 : 22));
    if (o.kutu) s.add(f.rect(x0 - 20, y0 - 24, 6 * c + 40, 4 * c + 44, "ghost", 6));
    s.add(f.grid(x0, y0, 6, 4, c));
    const sg = (q) => (q > 0 ? "+" : "−") + (Math.abs(q) === 1 ? "" : Math.abs(q)) + "q";
    const kutular = [];   // yazı kutuları [x1, y1, x2, y2]; çakışmayan konum seçilir
    const cak = (b) => kutular.some((k) => b[0] < k[2] && b[2] > k[0] && b[1] < k[3] && b[3] > k[1]);
    const nok = ["K", "L", "M"].map((n) => [n, X(v["x" + n]), Y(v["y" + n])]);
    for (const [, px, py] of nok) kutular.push([px - 5, py - 5, px + 5, py + 5]);
    for (const [n, x, y, q] of [["A", 1, 2, v.qA], ["B", 5, 2, v.qB]]) {
      const cx = X(x), cy = Y(y), t = n + " (" + sg(q) + ")", w = 7 * t.length + 10;
      kutular.push([cx - 10, cy - 10, cx + 10, cy + 10]);
      if (o.ayak) s.add(f.line(cx, cy + 9, cx, cy + 17, "ln thick"), f.line(cx - 8, cy + 17, cx + 8, cy + 17));
      s.add(f.circle(cx, cy, 9), f.text(cx, cy, q > 0 ? "+" : "−", { cls: "b" }));
      const ay = o.ayak ? 30 : 22;
      const aday = [[ay], [-20], [ay + 12]].map(([d]) => [cx - w / 2, cy + d - 7, cx + w / 2, cy + d + 7, d]);
      const sec = aday.find((b) => !cak(b)) || aday[0];
      kutular.push(sec.slice(0, 4));
      s.add(f.text(cx, cy + sec[4], t, { size: 11, halo: true }));
    }
    for (const [n, px, py] of nok) {
      const aday = [[8, -10, "start"], [8, 12, "start"], [-8, -10, "end"], [-8, 12, "end"]].map(([dx, dy, a]) => [dx > 0 ? px + dx : px + dx - 14, py + dy - 8, dx > 0 ? px + dx + 14 : px + dx, py + dy + 8, dx, dy, a]);
      const sec = aday.find((b) => !cak(b)) || aday[0];
      kutular.push(sec.slice(0, 4));
      s.add(o.kutu ? f.rect(px - 3.5, py - 3.5, 7, 7, "dot") : f.dot(px, py, 4), f.text(px + sec[4], py + sec[5], n, { cls: "b", a: sec[6], halo: true }));
    }
    if (o.dim) s.add(f.dimH(X(1), X(5), y0 - 26, "AB = 4a"));
    if (o.olcek) s.add(f.text(x0 + 3 * c, y0 + 4 * c + 22, f.t(o.olcek), { cls: "mut" }));
    return s;
  };

  QB.add({
    id: "fiz-potansiyel-kareli-iki-yuk-siralama",
    subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    vars: {
      a: { values: [1, 2, 3, 4] }, bb: { values: [1, 2, 3, 4] },
      sA: { values: [1, -1] }, sB: { values: [1, -1] },
      qA: "sA * a", qB: "sB * bb",
      pK: { min: 1, max: 12 }, pL: { min: 1, max: 12 }, pM: { min: 1, max: 12 },
      xK: pk("pK", PX), yK: pk("pK", PY), xL: pk("pL", PX), yL: pk("pL", PY), xM: pk("pM", PX), yM: pk("pM", PY),
      VK: Vx("K"), VL: Vx("L"), VM: Vx("M"),
      WK: Wx("K"), WL: Wx("L"), WM: Wx("M"),
      NK: Nx("K"), NL: Nx("L"), NM: Nx("M"),
    },
    where: ["pK < pL", "pL < pM", "sA != sB or a != bb", sep("VK", "VL"), sep("VL", "VM"), sep("VK", "VM")],
    items: { K: "VK", L: "VL", M: "VM" },
    // yanılgılar: yüklerin işaretini yok saymak; yalnız en yakın yükü hesaba katmak
    lures: [{ K: "WK", L: "WL", M: "WM" }, { K: "NK", L: "NL", M: "NM" }],
    symbol: "V",
    text: T(
      "Kare bölmeli bir düzlemde A noktasına {if:sA == 1|+|−}{if:a == 1||{a}}q, B noktasına {if:sB == 1|+|−}{if:bb == 1||{bb}}q büyüklüğünde noktasal elektrik yükleri sabitlenmiştir. Buna göre şekildeki K, L ve M noktalarındaki elektriksel potansiyeller V<sub>K</sub>, V<sub>L</sub> ve V<sub>M</sub> arasındaki ilişki nedir? (Potansiyel sonsuzda sıfır kabul ediliyor.)",
      "Point charges {if:sA == 1|+|−}{if:a == 1||{a}}q at A and {if:sB == 1|+|−}{if:bb == 1||{bb}}q at B are fixed on a square grid. How are the electric potentials V<sub>K</sub>, V<sub>L</sub> and V<sub>M</sub> at points K, L and M related? (The potential is taken as zero at infinity.)",
      "Auf einem Karoraster sind im Punkt A die Punktladung {if:sA == 1|+|−}{if:a == 1||{a}}q und im Punkt B die Punktladung {if:sB == 1|+|−}{if:bb == 1||{bb}}q fest angebracht. Wie verhalten sich die elektrischen Potentiale V<sub>K</sub>, V<sub>L</sub> und V<sub>M</sub> in den Punkten K, L und M? (Das Potential im Unendlichen ist null.)",
    ),
    figure: (v, f) => {
      const s = f.svg(300, 200);
      const c = 40, x0 = 30, y0 = 20, X = (x) => x0 + x * c, Y = (y) => y0 + (4 - y) * c;
      s.add(f.grid(x0, y0, 6, 4, c));
      const sg = (q) => (q > 0 ? "+" : "−") + (Math.abs(q) === 1 ? "" : Math.abs(q)) + "q";
      for (const [n, x, y, q] of [["A", 1, 2, v.qA], ["B", 5, 2, v.qB]]) s.add(f.circle(X(x), Y(y), 9), f.text(X(x), Y(y), q > 0 ? "+" : "−", { cls: "b" }), f.text(X(x), Y(y) + 22, n + " (" + sg(q) + ")", { size: 11 }));
      for (const n of ["K", "L", "M"]) s.add(f.dot(X(v["x" + n]), Y(v["y" + n]), 4), f.text(X(v["x" + n]) + 8, Y(v["y" + n]) - 10, n, { cls: "b", a: "start" }));
      return s;
    },
    // Kurgular: kareli düzlem; deney tahtası (çerçeve), kareli kâğıt (ölçekli), simülasyon ekranı (ölçü çizgisi), yalıtkan ayaklı küreler
    scenarios: [
      { figure: KIS_SEKIL({}) },
      { figure: KIS_SEKIL({ kutu: true }), text: T(
        "Çerçeveli bir deney tahtasının kare bölmeli yüzeyine, A noktasına {if:sA == 1|+|−}{if:a == 1||{a}}q, B noktasına {if:sB == 1|+|−}{if:bb == 1||{bb}}q büyüklüğünde noktasal yükler iğnelerle sabitlenmiştir; K, L ve M noktaları, potansiyeli ölçülecek yerleri gösteren kare işaretlerdir. Buna göre K, L ve M noktalarındaki elektriksel potansiyeller V<sub>K</sub>, V<sub>L</sub> ve V<sub>M</sub> arasındaki ilişki nedir? (Potansiyel sonsuzda sıfır kabul ediliyor.)",
        "Point charges {if:sA == 1|+|−}{if:a == 1||{a}}q at A and {if:sB == 1|+|−}{if:bb == 1||{bb}}q at B are pinned to the square-ruled surface of a framed experiment board; K, L and M are square markers showing where the potential is to be measured. How are the electric potentials V<sub>K</sub>, V<sub>L</sub> and V<sub>M</sub> at points K, L and M related? (The potential is taken as zero at infinity.)",
        "Auf der karierten Fläche einer gerahmten Experimentiertafel sind im Punkt A die Punktladung {if:sA == 1|+|−}{if:a == 1||{a}}q und im Punkt B die Punktladung {if:sB == 1|+|−}{if:bb == 1||{bb}}q mit Nadeln befestigt; K, L und M sind quadratische Markierungen für die Messstellen des Potentials. Wie verhalten sich die elektrischen Potentiale V<sub>K</sub>, V<sub>L</sub> und V<sub>M</sub> in den Punkten K, L und M? (Das Potential im Unendlichen ist null.)") },
      { figure: KIS_SEKIL({ olcek: { tr: "1 kare = 5 cm", en: "1 square = 5 cm", de: "1 Kästchen = 5 cm" } }), text: T(
        "Bir öğrenci, kenarı 5 cm olan karelere bölünmüş büyük bir kâğıdın A noktasına {if:sA == 1|+|−}{if:a == 1||{a}}q, B noktasına {if:sB == 1|+|−}{if:bb == 1||{bb}}q büyüklüğünde yüklü iki küçük top yerleştiriyor; K, L ve M noktaları kâğıt üzerinde işaretlenmiştir. Buna göre K, L ve M noktalarındaki elektriksel potansiyeller V<sub>K</sub>, V<sub>L</sub> ve V<sub>M</sub> arasındaki ilişki nedir? (Potansiyel sonsuzda sıfır kabul ediliyor.)",
        "A student places two small charged balls, {if:sA == 1|+|−}{if:a == 1||{a}}q at A and {if:sB == 1|+|−}{if:bb == 1||{bb}}q at B, on a large sheet of paper divided into 5 cm squares; points K, L and M are marked on the sheet. How are the electric potentials V<sub>K</sub>, V<sub>L</sub> and V<sub>M</sub> at points K, L and M related? (The potential is taken as zero at infinity.)",
        "Ein Schüler legt auf ein großes, in 5-cm-Quadrate unterteiltes Blatt zwei kleine geladene Kugeln, {if:sA == 1|+|−}{if:a == 1||{a}}q in A und {if:sB == 1|+|−}{if:bb == 1||{bb}}q in B; die Punkte K, L und M sind auf dem Blatt markiert. Wie verhalten sich die elektrischen Potentiale V<sub>K</sub>, V<sub>L</sub> und V<sub>M</sub> in den Punkten K, L und M? (Das Potential im Unendlichen ist null.)") },
      { figure: KIS_SEKIL({ dim: true }), text: T(
        "Bir fizik simülasyonunda ekrandaki kare bölmeli ızgaranın A noktasına {if:sA == 1|+|−}{if:a == 1||{a}}q, B noktasına {if:sB == 1|+|−}{if:bb == 1||{bb}}q büyüklüğünde noktasal yükler yerleştirilmiş; yükler arasındaki uzaklık 4a'dır ve K, L ve M noktaları ızgara üzerinde işaretlenmiştir. Buna göre K, L ve M noktalarındaki elektriksel potansiyeller V<sub>K</sub>, V<sub>L</sub> ve V<sub>M</sub> arasındaki ilişki nedir? (Potansiyel sonsuzda sıfır kabul ediliyor.)",
        "In a physics simulation, point charges {if:sA == 1|+|−}{if:a == 1||{a}}q at A and {if:sB == 1|+|−}{if:bb == 1||{bb}}q at B are placed on the square grid on the screen; the distance between the charges is 4a and points K, L and M are marked on the grid. How are the electric potentials V<sub>K</sub>, V<sub>L</sub> and V<sub>M</sub> at points K, L and M related? (The potential is taken as zero at infinity.)",
        "In einer Physiksimulation sind auf dem Kästchenraster des Bildschirms im Punkt A die Punktladung {if:sA == 1|+|−}{if:a == 1||{a}}q und im Punkt B die Punktladung {if:sB == 1|+|−}{if:bb == 1||{bb}}q platziert; der Abstand der Ladungen beträgt 4a, und die Punkte K, L und M sind im Raster markiert. Wie verhalten sich die elektrischen Potentiale V<sub>K</sub>, V<sub>L</sub> und V<sub>M</sub> in den Punkten K, L und M? (Das Potential im Unendlichen ist null.)") },
      { figure: KIS_SEKIL({ ayak: true, olcek: { tr: "1 kare = 2 cm", en: "1 square = 2 cm", de: "1 Kästchen = 2 cm" } }), text: T(
        "Kareli bir masa örtüsünün A ve B noktalarına, yalıtkan ayaklar üzerinde duran iki küçük küre yerleştirilmiş; yükleri A'da {if:sA == 1|+|−}{if:a == 1||{a}}q, B'de {if:sB == 1|+|−}{if:bb == 1||{bb}}q'dır. Bir öğrenci elektrik potansiyelini, örtüde işaretli K, L ve M noktalarında bir sondayla ölçecektir. Buna göre K, L ve M noktalarındaki elektriksel potansiyeller V<sub>K</sub>, V<sub>L</sub> ve V<sub>M</sub> arasındaki ilişki nedir? (Potansiyel sonsuzda sıfır kabul ediliyor.)",
        "Two small spheres on insulating stands are placed at points A and B of a gridded tablecloth; their charges are {if:sA == 1|+|−}{if:a == 1||{a}}q at A and {if:sB == 1|+|−}{if:bb == 1||{bb}}q at B. A student will measure the electric potential with a probe at the points K, L and M marked on the cloth. How are the electric potentials V<sub>K</sub>, V<sub>L</sub> and V<sub>M</sub> at points K, L and M related? (The potential is taken as zero at infinity.)",
        "Auf einer karierten Tischdecke stehen in den Punkten A und B zwei kleine Kugeln auf Isolierfüßen mit den Ladungen {if:sA == 1|+|−}{if:a == 1||{a}}q in A und {if:sB == 1|+|−}{if:bb == 1||{bb}}q in B. Ein Schüler will das elektrische Potential mit einer Sonde an den auf der Decke markierten Punkten K, L und M messen. Wie verhalten sich die elektrischen Potentiale V<sub>K</sub>, V<sub>L</sub> und V<sub>M</sub> in den Punkten K, L und M? (Das Potential im Unendlichen ist null.)") },
    ],
  });

  // ---------- 6) Doğru üzerinde iki yük: A'dan B'ye yük taşıma işi (şekilli) ----------
  // Yükler x = 0 ve x = 30 cm'de. V (volt) = 9 · 10⁹ · Q(μC) · 10⁻⁶ / (r / 100) = 9 · 10⁵ · Q / r(cm).
  // W_dış = q · (V_B − V_A), q μC → W (mJ) = 900 · q · Δ(Q / r).
  const XS = [-20, -10, 10, 15, 20, 40, 50, 60];
  const VA = (x, Q1, Q2) => `(${Q1} / abs(${x}) + ${Q2} / abs(${x} - 30))`;
  // Doğru üzerinde iki sabit yük + A→B taşıma şekli: ray, ayaklı küre, taşıma yolu ve bayrak işaretleri kurguya göre değişir.
  const IYT_SEKIL = (o) => (v, f) => {
    const s = f.svg(340, o.yol ? 128 : 112), y = o.yol ? 78 : 58;
    const X = (x) => 50 + (x + 20) * 3.2;
    if (o.ray) s.add(f.rect(14, y - 6, 312, 12, "ghost", 3));
    const rr = o.kure ? 11 : 9;   // eksen çizgisi yüklerin içinden geçmez (işaret çizgiye binmesin)
    let x0 = 10;
    for (const c of [X(0), X(30)]) { s.add(f.line(x0, y, c - rr, y, "thin")); x0 = c + rr; }
    s.add(f.line(x0, y, 330, y, "thin"));
    for (const x of [-20, -10, 0, 10, 20, 30, 40, 50, 60]) s.add(x === 0 || x === 30 ? "" : f.line(X(x), y - 4, X(x), y + 4, "thin"), f.text(X(x), y + 30, String(x).replace("-", "−"), { cls: "mut", size: 11 }));
    s.add(f.text(330, y + 30, "cm", { cls: "mut", size: 11, a: "end" }));
    const isa2 = v.s2 > 0 ? "+" : "−";
    if (o.kure) for (const [x, q] of [[X(0), "+"], [X(30), isa2]]) s.add(f.line(x, y + 11, x, y + 22, "ln thick"), f.line(x - 9, y + 22, x + 9, y + 22), f.yuk(x, y, q, { r: 11, yaziCls: "b" }));
    else s.add(f.yuk(X(0), y, "+", { r: 9, yaziCls: "b" }), f.yuk(X(30), y, isa2, { r: 9, yaziCls: "b" }));
    s.add(f.text(X(0), y - 22, "+" + f.n(v.Q1) + " μC", { size: 11 }), f.text(X(30), y - 22, isa2 + f.n(v.b2) + " μC", { size: 11 }));
    if (o.yol) {
      const xa = X(v.xa), xb = X(v.xb), yy = y - 52;
      s.add(f.polyline([[xa, y - 8], [xa, yy], [xb, yy], [xb, y - 8]], "ln"), f.arrow(xb, yy + 14, xb, y - 8, "ln", 7));
    }
    s.add(f.dot(X(v.xa), y, 4), f.dot(X(v.xb), y, 4));
    if (o.bayrak) s.add(f.line(X(v.xa), y, X(v.xa), y + 14), f.line(X(v.xb), y, X(v.xb), y + 14));
    s.add(f.text(X(v.xa), y - 16 - (o.yol ? 4 : 0), "A", { cls: "b", halo: true }), f.text(X(v.xb), y - 16 - (o.yol ? 4 : 0), "B", { cls: "b", halo: true }));
    return s;
  };
  QB.add({
    id: "fiz-potansiyel-iki-yuk-tasima-is",
    subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    vars: {
      Q1: { values: [1, 2, 3, 4, 6] }, b2: { values: [1, 2, 3, 4, 6] }, s2: { values: [1, -1] },
      Q2: "s2 * b2",
      q: { values: [1, 2, 4, 5] },
      ia: { min: 1, max: 8 }, ib: { min: 1, max: 8 },
      xa: pk("ia", XS), xb: pk("ib", XS),
      W: `900 * q * (${VA("xb", "Q1", "Q2")} - ${VA("xa", "Q1", "Q2")})`,
      d1: "-W",                                                       // işaret hatası (alanın işi)
      d2: "900 * q * (Q1 / abs(xb) - Q1 / abs(xa))",                  // ikinci yük unutuldu
      d3: `900 * q * (${VA("xb", "Q1", "b2")} - ${VA("xa", "Q1", "b2")})`,   // ikinci yükün işareti yok sayıldı
      d4: "900 * q * (Q2 / abs(xb - 30) - Q2 / abs(xa - 30))",     // birinci yük unutuldu
    },
    where: ["ia != ib", "abs(W) >= 5", ...distinct(["W", "d1", "d2", "d3", "d4"], 1)],
    answer: "W", decimals: 1, unit: "mJ",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir doğru üzerinde x = 0 noktasına +{Q1} μC, x = 30 cm noktasına {if:s2 == 1|+|−}{b2} μC'luk noktasal yükler sabitlenmiştir. +{q} μC'luk bir yük, aynı doğru üzerindeki x = {xa} cm noktasından (A) x = {xb} cm noktasına (B) sabit süratle taşınıyor. Bu iş için dış kuvvetin yapması gereken iş kaç mJ'dür? (k = 9 × 10⁹ N·m²/C²; yük, yolu boyunca diğer yüklere değmeyecek biçimde taşınıyor.)",
      "Point charges of +{Q1} μC at x = 0 and {if:s2 == 1|+|−}{b2} μC at x = 30 cm are fixed on a straight line. A +{q} μC charge is moved at constant speed from x = {xa} cm (A) to x = {xb} cm (B) on the same line. How much work, in mJ, must an external force do? (k = 9 × 10⁹ N·m²/C²; the charge is carried along a path that does not touch the other charges.)",
      "Auf einer Geraden sind bei x = 0 die Punktladung +{Q1} μC und bei x = 30 cm die Punktladung {if:s2 == 1|+|−}{b2} μC fest angebracht. Eine Ladung von +{q} μC wird mit konstanter Geschwindigkeit von x = {xa} cm (A) nach x = {xb} cm (B) auf derselben Geraden gebracht. Wie viel Arbeit in mJ muss eine äußere Kraft verrichten? (k = 9 · 10⁹ N·m²/C²; die Ladung wird auf einem Weg bewegt, der die anderen Ladungen nicht berührt.)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 110);
      const X = (x) => 50 + (x + 20) * 3.2, y = 55;
      s.add(f.line(10, y, 330, y, "thin"));
      for (const x of [-20, -10, 0, 10, 20, 30, 40, 50, 60]) s.add(f.line(X(x), y - 4, X(x), y + 4, "thin"), f.text(X(x), y + 30, String(x).replace("-", "−"), { cls: "mut", size: 11 }));
      s.add(f.text(330, y + 30, "cm", { cls: "mut", size: 11, a: "end" }));
      s.add(f.circle(X(0), y, 9), f.text(X(0), y, "+", { cls: "b" }), f.text(X(0), y - 20, "+" + f.n(v.Q1) + " μC", { size: 11 }));
      s.add(f.circle(X(30), y, 9), f.text(X(30), y, v.s2 > 0 ? "+" : "−", { cls: "b" }), f.text(X(30), y - 20, (v.s2 > 0 ? "+" : "−") + f.n(v.b2) + " μC", { size: 11 }));
      s.add(f.dot(X(v.xa), y, 4), f.text(X(v.xa), y - 16, "A", { cls: "b" }), f.dot(X(v.xb), y, 4), f.text(X(v.xb), y - 16, "B", { cls: "b" }));
      return s;
    },
    // Kurgular: doğru üzerinde yükler; yalıtkan ray, ayaklı küreler + yalıtkan çubukla taşıma, cetvelli tahta, yüklü iki boncuk
    scenarios: [
      { figure: IYT_SEKIL({}) },
      { figure: IYT_SEKIL({ ray: true, bayrak: true }), text: T(
        "Yatay, yalıtkan bir rayın üzerinde x = 0 noktasına +{Q1} μC, x = 30 cm noktasına {if:s2 == 1|+|−}{b2} μC'luk iki küçük yük sabitlenmiştir. Bir öğrenci +{q} μC'luk üçüncü bir yükü rayın üzerinde x = {xa} cm noktasından (A) x = {xb} cm noktasına (B) sabit süratle taşıyor. Dış kuvvetin yapması gereken iş kaç mJ'dür? (k = 9 × 10⁹ N·m²/C²; taşınan yük diğer yüklere değmez.)",
        "Two small charges, +{Q1} μC at x = 0 and {if:s2 == 1|+|−}{b2} μC at x = 30 cm, are fixed on a horizontal insulating rail. A student moves a third charge of +{q} μC along the rail at constant speed from x = {xa} cm (A) to x = {xb} cm (B). How much work, in mJ, must the external force do? (k = 9 × 10⁹ N·m²/C²; the carried charge does not touch the others.)",
        "Auf einer waagerechten Isolierschiene sind bei x = 0 die kleine Ladung +{Q1} μC und bei x = 30 cm die kleine Ladung {if:s2 == 1|+|−}{b2} μC befestigt. Ein Schüler bewegt eine dritte Ladung von +{q} μC auf der Schiene mit konstanter Geschwindigkeit von x = {xa} cm (A) nach x = {xb} cm (B). Wie viel Arbeit in mJ muss die äußere Kraft verrichten? (k = 9 · 10⁹ N·m²/C²; die bewegte Ladung berührt die anderen nicht.)") },
      { figure: IYT_SEKIL({ kure: true, yol: true }), text: T(
        "Yalıtkan ayaklar üzerindeki iki küçük iletken küre, bir doğru boyunca x = 0 noktasında +{Q1} μC ve x = 30 cm noktasında {if:s2 == 1|+|−}{b2} μC yüklüdür. Bir öğrenci, +{q} μC yüklü ufak bir bilyeyi yalıtkan bir çubukla yüklerin üzerinden kaldırarak x = {xa} cm noktasından (A) x = {xb} cm noktasına (B) sabit süratle taşıyor. Dış kuvvetin yaptığı iş kaç mJ'dür? (k = 9 × 10⁹ N·m²/C²; yük kürelere değmez.)",
        "Two small conducting spheres on insulating stands carry +{Q1} μC at x = 0 and {if:s2 == 1|+|−}{b2} μC at x = 30 cm along a line. A student lifts a tiny +{q} μC bead with an insulating rod over the spheres and moves it at constant speed from x = {xa} cm (A) to x = {xb} cm (B). How much work, in mJ, does the external force do? (k = 9 × 10⁹ N·m²/C²; the bead does not touch the spheres.)",
        "Zwei kleine leitende Kugeln auf Isolierfüßen tragen entlang einer Geraden bei x = 0 die Ladung +{Q1} μC und bei x = 30 cm die Ladung {if:s2 == 1|+|−}{b2} μC. Ein Schüler hebt eine winzige Kugel mit +{q} μC an einem Isolierstab über die Kugeln hinweg und bewegt sie mit konstanter Geschwindigkeit von x = {xa} cm (A) nach x = {xb} cm (B). Welche Arbeit in mJ verrichtet die äußere Kraft? (k = 9 × 10⁹ N·m²/C²; die Kugel berührt die Kugeln nicht.)") },
      { figure: IYT_SEKIL({ bayrak: true }), text: T(
        "Bir elektrostatik deney tahtasında cetvelin x = 0 noktasına +{Q1} μC, x = 30 cm noktasına {if:s2 == 1|+|−}{b2} μC'luk iki yük yapıştırılmıştır. Cetvelin yanındaki bayraklarla işaretlenmiş x = {xa} cm (A) ve x = {xb} cm (B) noktaları arasında, +{q} μC'luk küçük bir yük doğru boyunca sabit süratle taşınıyor. Dış kuvvetin yapması gereken iş kaç mJ'dür? (k = 9 × 10⁹ N·m²/C²; taşınan yük diğer yüklere değmez.)",
        "On an electrostatics demonstration board, charges of +{Q1} μC at x = 0 and {if:s2 == 1|+|−}{b2} μC at x = 30 cm of the ruler are fixed. A small +{q} μC charge is moved at constant speed along the line between the points marked with flags at x = {xa} cm (A) and x = {xb} cm (B). How much work, in mJ, must the external force do? (k = 9 × 10⁹ N·m²/C²; the carried charge does not touch the others.)",
        "Auf einer Elektrostatik-Demonstrationstafel sind am Lineal bei x = 0 die Ladung +{Q1} μC und bei x = 30 cm die Ladung {if:s2 == 1|+|−}{b2} μC befestigt. Eine kleine Ladung von +{q} μC wird mit konstanter Geschwindigkeit entlang der Geraden zwischen den mit Fähnchen markierten Punkten bei x = {xa} cm (A) und x = {xb} cm (B) bewegt. Wie viel Arbeit in mJ muss die äußere Kraft verrichten? (k = 9 · 10⁹ N·m²/C²; die bewegte Ladung berührt die anderen nicht.)") },
      { figure: IYT_SEKIL({ ray: true, kure: true, yol: true }), text: T(
        "Plastik bir kılavuz çubuğa dizilmiş iki küçük metal boncuktan biri x = 0 noktasında +{Q1} μC, öteki x = 30 cm noktasında {if:s2 == 1|+|−}{b2} μC yüklüdür ve boncuklar yapıştırılmıştır. Bir deneyci, +{q} μC yüklü üçüncü bir boncuğu çubuktan kaldırıp yalıtkan bir cımbızla x = {xa} cm noktasından (A) x = {xb} cm noktasına (B) sabit süratle taşıyor. Dış kuvvetin yaptığı iş kaç mJ'dür? (k = 9 × 10⁹ N·m²/C²; boncuk diğerlerine değmez.)",
        "Of two small metal beads on a plastic guide rod, one at x = 0 carries +{Q1} μC and the other at x = 30 cm carries {if:s2 == 1|+|−}{b2} μC, and both are glued in place. An experimenter lifts a third bead of +{q} μC off the rod and, with insulating tweezers, moves it at constant speed from x = {xa} cm (A) to x = {xb} cm (B). How much work, in mJ, does the external force do? (k = 9 × 10⁹ N·m²/C²; the bead does not touch the others.)",
        "Von zwei kleinen Metallperlen an einem Kunststoff-Führungsstab trägt die eine bei x = 0 die Ladung +{Q1} μC und die andere bei x = 30 cm die Ladung {if:s2 == 1|+|−}{b2} μC; beide sind festgeklebt. Ein Experimentator hebt eine dritte Perle mit +{q} μC vom Stab und bewegt sie mit einer isolierenden Pinzette mit konstanter Geschwindigkeit von x = {xa} cm (A) nach x = {xb} cm (B). Welche Arbeit in mJ verrichtet die äußere Kraft? (k = 9 × 10⁹ N·m²/C²; die Perle berührt die anderen nicht.)") },
    ],
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz11-ac-akim-grafik-ortalama-guc": {
      tr: [
        "Grafikten akımın tepe değeri I<sub>m</sub> = {Im} A'dir. Sinüs biçimli akımın etkin değeri I<sub>e</sub> = I<sub>m</sub> / √2'dir.",
        "Dirençte ortalama güç: P = I<sub>e</sub>² · R = (I<sub>m</sub>² / 2) · R = ({=Im*Im} / 2) · {R} = {P} W.",
        "Periyot ({Tm} ms) ortalama gücü değiştirmez; yalnız akımın ne kadar hızlı yön değiştirdiğini gösterir.",
        "(Sık hatalar: tepe değerini doğrudan kullanmak — P = {d1} W; etkin değeri I<sub>m</sub> / 2 ya da I<sub>m</sub> · √2 almak.)",
      ],
      en: [
        "From the graph the peak current is I<sub>m</sub> = {Im} A. The effective (rms) value of a sinusoidal current is I<sub>e</sub> = I<sub>m</sub> / √2.",
        "Average power in the resistor: P = I<sub>e</sub>² · R = (I<sub>m</sub>² / 2) · R = ({=Im*Im} / 2) · {R} = {P} W.",
        "The period ({Tm} ms) does not change the average power; it only shows how quickly the current reverses.",
        "(Common mistakes: using the peak value directly — P = {d1} W; taking the effective value as I<sub>m</sub> / 2 or I<sub>m</sub> · √2.)",
      ],
      de: [
        "Aus dem Diagramm: Scheitelwert des Stroms I<sub>m</sub> = {Im} A. Der Effektivwert eines sinusförmigen Stroms ist I<sub>e</sub> = I<sub>m</sub> / √2.",
        "Mittlere Leistung im Widerstand: P = I<sub>e</sub>² · R = (I<sub>m</sub>² / 2) · R = ({=Im*Im} / 2) · {R} = {P} W.",
        "Die Periode ({Tm} ms) ändert die mittlere Leistung nicht; sie zeigt nur, wie schnell der Strom die Richtung wechselt.",
        "(Häufige Fehler: den Scheitelwert direkt verwenden — P = {d1} W; den Effektivwert als I<sub>m</sub> / 2 oder I<sub>m</sub> · √2 nehmen.)",
      ],
    },
    "fiz11-ac-rlc-frekans-reaktans-degisim": {
      tr: [
        "İndüktif reaktans frekansla doğru orantılıdır (X<sub>L</sub> = 2π · f · L), kapasitif reaktans ters orantılıdır (X<sub>C</sub> = 1 / (2π · f · C)).",
        "Frekans {k} katına değişince: X<sub>L</sub> = {XL} → {XL2} Ω, X<sub>C</sub> = {XC} → {XC2:1} Ω.",
        "Empedans Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²): önce √({R}² + {=XL-XC}²) ≈ {Z1:1} Ω, sonra √({R}² + {=XL2-XC2:1}²) ≈ {Z2:1} Ω.",
        "Etkin gerilim sabit olduğundan I<sub>e</sub> = V<sub>e</sub> / Z: empedans {if:Z2 > Z1|arttığı için akım azalır|azaldığı için akım artar}. (Akım, X<sub>L</sub> = X<sub>C</sub> olan rezonans frekansına yaklaşınca artar, uzaklaşınca azalır.)",
      ],
      en: [
        "Inductive reactance is proportional to frequency (X<sub>L</sub> = 2π · f · L); capacitive reactance is inversely proportional (X<sub>C</sub> = 1 / (2π · f · C)).",
        "With the frequency multiplied by {k}: X<sub>L</sub> = {XL} → {XL2} Ω, X<sub>C</sub> = {XC} → {XC2:1} Ω.",
        "Impedance Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²): before √({R}² + {=XL-XC}²) ≈ {Z1:1} Ω, after √({R}² + {=XL2-XC2:1}²) ≈ {Z2:1} Ω.",
        "The effective voltage is constant, so I<sub>e</sub> = V<sub>e</sub> / Z: the impedance {if:Z2 > Z1|increases, so the current decreases|decreases, so the current increases}. (The current grows as the frequency approaches resonance, X<sub>L</sub> = X<sub>C</sub>, and drops as it moves away.)",
      ],
      de: [
        "Der induktive Blindwiderstand ist proportional zur Frequenz (X<sub>L</sub> = 2π · f · L), der kapazitive umgekehrt proportional (X<sub>C</sub> = 1 / (2π · f · C)).",
        "Bei {k}-facher Frequenz: X<sub>L</sub> = {XL} → {XL2} Ω, X<sub>C</sub> = {XC} → {XC2:1} Ω.",
        "Scheinwiderstand Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²): vorher √({R}² + {=XL-XC}²) ≈ {Z1:1} Ω, nachher √({R}² + {=XL2-XC2:1}²) ≈ {Z2:1} Ω.",
        "Die Effektivspannung ist konstant, also I<sub>e</sub> = U<sub>e</sub> / Z: Der Scheinwiderstand {if:Z2 > Z1|wird größer, der Strom kleiner|wird kleiner, der Strom größer}. (Der Strom wächst, wenn sich die Frequenz der Resonanz X<sub>L</sub> = X<sub>C</sub> nähert, und sinkt, wenn sie sich entfernt.)",
      ],
    },
    "fiz-sigac-seri-paralel-yuk": {
      tr: [
        "C<sub>2</sub> ile C<sub>3</sub> paraleldir: C<sub>23</sub> = {C2} + {C3} = {C23} μF. Bu grup C<sub>1</sub> ile seridir: C<sub>eş</sub> = {C1} · {C23} / ({C1} + {C23}) ≈ {=C1*C23/(C1+C23):2} μF.",
        "Seri bağlı sığaçların yükü eşittir ve toplam yüke eşittir: Q = C<sub>eş</sub> · V = {Q:2} μC.",
        "Paralel grubun gerilimi: V<sub>23</sub> = Q / C<sub>23</sub> = {=Q/C23:2} V. C<sub>2</sub>'nin yükü: Q<sub>2</sub> = C<sub>2</sub> · V<sub>23</sub> = {C2} · {=Q/C23:2} = {Q2} μC.",
        "(Sık hatalar: toplam yükü C<sub>2</sub>'ye yazmak; C<sub>2</sub>'yi doğrudan üretece bağlı sanmak; paralel sığaçların yükü eşit paylaştığını sanmak.)",
      ],
      en: [
        "C<sub>2</sub> and C<sub>3</sub> are in parallel: C<sub>23</sub> = {C2} + {C3} = {C23} μF. This group is in series with C<sub>1</sub>: C<sub>eq</sub> = {C1} · {C23} / ({C1} + {C23}) ≈ {=C1*C23/(C1+C23):2} μF.",
        "Capacitors in series carry equal charge, equal to the total charge: Q = C<sub>eq</sub> · V = {Q:2} μC.",
        "Voltage across the parallel group: V<sub>23</sub> = Q / C<sub>23</sub> = {=Q/C23:2} V. Charge on C<sub>2</sub>: Q<sub>2</sub> = C<sub>2</sub> · V<sub>23</sub> = {C2} · {=Q/C23:2} = {Q2} μC.",
        "(Common mistakes: giving C<sub>2</sub> the total charge; treating C<sub>2</sub> as connected directly to the battery; assuming parallel capacitors share the charge equally.)",
      ],
      de: [
        "C<sub>2</sub> und C<sub>3</sub> sind parallel: C<sub>23</sub> = {C2} + {C3} = {C23} μF. Diese Gruppe liegt in Reihe mit C<sub>1</sub>: C<sub>ges</sub> = {C1} · {C23} / ({C1} + {C23}) ≈ {=C1*C23/(C1+C23):2} μF.",
        "In Reihe geschaltete Kondensatoren tragen gleiche Ladung, gleich der Gesamtladung: Q = C<sub>ges</sub> · U = {Q:2} μC.",
        "Spannung an der Parallelgruppe: U<sub>23</sub> = Q / C<sub>23</sub> = {=Q/C23:2} V. Ladung von C<sub>2</sub>: Q<sub>2</sub> = C<sub>2</sub> · U<sub>23</sub> = {C2} · {=Q/C23:2} = {Q2} μC.",
        "(Häufige Fehler: C<sub>2</sub> die Gesamtladung zuschreiben; C<sub>2</sub> als direkt an der Quelle angeschlossen ansehen; annehmen, parallele Kondensatoren teilten die Ladung gleichmäßig.)",
      ],
    },
    "fiz-sigac-levha-baglanti-degisim": {
      tr: [
        "Düzlem levhalı sığaç: C = κ · ε<sub>0</sub> · A / d; Q = C · V; levhalar arasındaki alan E = V / d.",
        "{if:b == 1|Sığaç üretece bağlı olduğundan V sabittir; Q = C · V sığayla aynı yönde değişir.|Sığaç ayrılmış olduğundan yükün gidecek yeri yoktur, Q sabittir; V = Q / C sığayla ters yönde değişir.}",
        flat("a", ["d iki katına çıkar → C yarıya iner.", "d yarıya iner → C iki katına çıkar.", "Yalıtkan konunca C, κ = {kap} katına çıkar; d değişmez.", "Karşılıklı alan yarıya inince C yarıya iner; d değişmez."]),
        "Sonuç (eski değerin katı olarak): Q → {Q2:2}, V → {V2:2}, E = V / d → {E2:2}.",
      ],
      en: [
        "Parallel-plate capacitor: C = κ · ε<sub>0</sub> · A / d; Q = C · V; the field between the plates is E = V / d.",
        "{if:b == 1|The capacitor stays connected to the battery, so V is constant; Q = C · V changes in the same way as C.|The capacitor is disconnected, so the charge has nowhere to go and Q is constant; V = Q / C changes opposite to C.}",
        flat("a", ["d doubles → C halves.", "d halves → C doubles.", "With the insulator C becomes κ = {kap} times larger; d does not change.", "With half the overlapping area C halves; d does not change."]),
        "Result (as a multiple of the old value): Q → {Q2:2}, V → {V2:2}, E = V / d → {E2:2}.",
      ],
      de: [
        "Plattenkondensator: C = ε<sub>r</sub> · ε<sub>0</sub> · A / d; Q = C · U; das Feld zwischen den Platten ist E = U / d.",
        "{if:b == 1|Der Kondensator bleibt an der Quelle, also ist U konstant; Q = C · U ändert sich wie C.|Der Kondensator ist getrennt, die Ladung kann nicht abfließen, Q ist konstant; U = Q / C ändert sich entgegengesetzt zu C.}",
        flat("a", ["d verdoppelt sich → C halbiert sich.", "d halbiert sich → C verdoppelt sich.", "Mit dem Isolator wird C {kap}-mal so groß; d ändert sich nicht.", "Bei halber gegenüberliegender Fläche halbiert sich C; d ändert sich nicht."]),
        "Ergebnis (als Vielfaches des alten Wertes): Q → {Q2:2}, U → {V2:2}, E = U / d → {E2:2}.",
      ],
    },
    "fiz-potansiyel-kareli-iki-yuk-siralama": {
      tr: [
        "Noktasal yükün potansiyeli V = k · q / r'dir ve skalerdir: iki yükün potansiyelleri işaretleriyle toplanır. Kare kenarını birim alalım (k · q / birim = 1).",
        "K: r<sub>A</sub> = √{=(xK-1)^2+(yK-2)^2}, r<sub>B</sub> = √{=(xK-5)^2+(yK-2)^2} → V<sub>K</sub> ≈ {VK:2}.",
        "L: r<sub>A</sub> = √{=(xL-1)^2+(yL-2)^2}, r<sub>B</sub> = √{=(xL-5)^2+(yL-2)^2} → V<sub>L</sub> ≈ {VL:2}.",
        "M: r<sub>A</sub> = √{=(xM-1)^2+(yM-2)^2}, r<sub>B</sub> = √{=(xM-5)^2+(yM-2)^2} → V<sub>M</sub> ≈ {VM:2}.",
        "(Sık hatalar: negatif yükün potansiyelini pozitif almak; yalnız en yakın yüke bakmak; potansiyeli elektrik alan gibi vektörel toplamak.)",
      ],
      en: [
        "The potential of a point charge is V = k · q / r and is a scalar: the potentials of the two charges add with their signs. Take the side of a square as one unit (k · q / unit = 1).",
        "K: r<sub>A</sub> = √{=(xK-1)^2+(yK-2)^2}, r<sub>B</sub> = √{=(xK-5)^2+(yK-2)^2} → V<sub>K</sub> ≈ {VK:2}.",
        "L: r<sub>A</sub> = √{=(xL-1)^2+(yL-2)^2}, r<sub>B</sub> = √{=(xL-5)^2+(yL-2)^2} → V<sub>L</sub> ≈ {VL:2}.",
        "M: r<sub>A</sub> = √{=(xM-1)^2+(yM-2)^2}, r<sub>B</sub> = √{=(xM-5)^2+(yM-2)^2} → V<sub>M</sub> ≈ {VM:2}.",
        "(Common mistakes: taking the potential of a negative charge as positive; looking only at the nearest charge; adding potentials as vectors like the field.)",
      ],
      de: [
        "Das Potential einer Punktladung ist V = k · q / r und ein Skalar: Die Potentiale beider Ladungen werden mit Vorzeichen addiert. Die Kästchenseite sei eine Einheit (k · q / Einheit = 1).",
        "K: r<sub>A</sub> = √{=(xK-1)^2+(yK-2)^2}, r<sub>B</sub> = √{=(xK-5)^2+(yK-2)^2} → V<sub>K</sub> ≈ {VK:2}.",
        "L: r<sub>A</sub> = √{=(xL-1)^2+(yL-2)^2}, r<sub>B</sub> = √{=(xL-5)^2+(yL-2)^2} → V<sub>L</sub> ≈ {VL:2}.",
        "M: r<sub>A</sub> = √{=(xM-1)^2+(yM-2)^2}, r<sub>B</sub> = √{=(xM-5)^2+(yM-2)^2} → V<sub>M</sub> ≈ {VM:2}.",
        "(Häufige Fehler: das Potential einer negativen Ladung positiv nehmen; nur die nächste Ladung betrachten; Potentiale wie Feldstärken vektoriell addieren.)",
      ],
    },
    "fiz-potansiyel-iki-yuk-tasima-is": {
      tr: [
        "Elektriksel kuvvet korunumludur; dış kuvvetin işi yoldan bağımsızdır: W<sub>dış</sub> = q · (V<sub>B</sub> − V<sub>A</sub>). Potansiyel V = k · Q / r (işaretiyle).",
        "k · Q / r ifadesinde Q μC, r cm alınırsa V = 9 × 10⁵ · Q / r volt olur.",
        "V<sub>A</sub> = 9 × 10⁵ · ({Q1} / {=abs(xa)} + ({Q2}) / {=abs(xa-30)}) ≈ {=900000*(Q1/abs(xa)+Q2/abs(xa-30)):0} V; V<sub>B</sub> = 9 × 10⁵ · ({Q1} / {=abs(xb)} + ({Q2}) / {=abs(xb-30)}) ≈ {=900000*(Q1/abs(xb)+Q2/abs(xb-30)):0} V.",
        "W<sub>dış</sub> = {q} × 10⁻⁶ · (V<sub>B</sub> − V<sub>A</sub>) = {=W/1000:4} J = {W:1} mJ. {if:W < 0|(Negatif: yük kendiliğinden bu yönde gitmeye isteklidir, dış kuvvet onu frenler.)|(Pozitif: dış kuvvet elektriksel kuvvete karşı iş yapar.)}",
      ],
      en: [
        "The electric force is conservative; the work of the external force does not depend on the path: W<sub>ext</sub> = q · (V<sub>B</sub> − V<sub>A</sub>). Potential V = k · Q / r (with sign).",
        "With Q in μC and r in cm, k · Q / r gives V = 9 × 10⁵ · Q / r volts.",
        "V<sub>A</sub> = 9 × 10⁵ · ({Q1} / {=abs(xa)} + ({Q2}) / {=abs(xa-30)}) ≈ {=900000*(Q1/abs(xa)+Q2/abs(xa-30)):0} V; V<sub>B</sub> = 9 × 10⁵ · ({Q1} / {=abs(xb)} + ({Q2}) / {=abs(xb-30)}) ≈ {=900000*(Q1/abs(xb)+Q2/abs(xb-30)):0} V.",
        "W<sub>ext</sub> = {q} × 10⁻⁶ · (V<sub>B</sub> − V<sub>A</sub>) = {=W/1000:4} J = {W:1} mJ. {if:W < 0|(Negative: the charge tends to move this way by itself; the external force holds it back.)|(Positive: the external force does work against the electric force.)}",
      ],
      de: [
        "Die elektrische Kraft ist konservativ; die Arbeit der äußeren Kraft ist wegunabhängig: W<sub>außen</sub> = q · (V<sub>B</sub> − V<sub>A</sub>). Potential V = k · Q / r (mit Vorzeichen).",
        "Mit Q in μC und r in cm ergibt k · Q / r das Potential V = 9 · 10⁵ · Q / r Volt.",
        "V<sub>A</sub> = 9 · 10⁵ · ({Q1} / {=abs(xa)} + ({Q2}) / {=abs(xa-30)}) ≈ {=900000*(Q1/abs(xa)+Q2/abs(xa-30)):0} V; V<sub>B</sub> = 9 · 10⁵ · ({Q1} / {=abs(xb)} + ({Q2}) / {=abs(xb-30)}) ≈ {=900000*(Q1/abs(xb)+Q2/abs(xb-30)):0} V.",
        "W<sub>außen</sub> = {q} · 10⁻⁶ · (V<sub>B</sub> − V<sub>A</sub>) = {=W/1000:4} J = {W:1} mJ. {if:W < 0|(Negativ: Die Ladung bewegt sich von selbst in diese Richtung; die äußere Kraft bremst sie.)|(Positiv: Die äußere Kraft verrichtet Arbeit gegen die elektrische Kraft.)}",
      ],
    },
  });
})();
