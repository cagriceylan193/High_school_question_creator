// FİZİK · ısı (9) — ht2 açık uçlu kalıbı (#165). Soru, metin ve şekiller bu proje için özgündür;
// cevaplar kodla hesaplanır, tools/dogruluk.js bağımsız çözümlerle (tools/solvers-ht2.js) yeniden hesaplar.
//   ht2-genlesme: iki parçanın boyca uzaması ΔL = α·L<sub>0</sub>·ΔT; aralarındaki derzde (boşlukta) kalan boşluk (5 farklı düzenek)
//   ht2-hal-grafik: sabit güçle ısıtılan katının sıcaklık-zaman grafiğinden öz ısılar ve erime ısısı (5 farklı madde)
//   ht2-buz-karisim: sıcak suya atılan eksi sıcaklıktaki buzun ısıl dengede yalnız bir kısmının erimesi; kalan buz kütlesi (5 farklı kap)
//   ht2-yalitim-verim: aynı ısıtıcı ve aynı su için yalıtımsız/yalıtımlı kapta ısıtma süreleri; verim ve yalıtımın etkisi (5 farklı düzenek)
// Genleşme Maarif programında yoktur (müfredat 0); eski program 9. sınıf ısı konusudur.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const P5 = { values: [1, 2, 3, 4, 5] };
  const pk = (...a) => "pick(p, " + a.join(", ") + ")";

  // ---- şekil: iki parça (A solda, B sağda), uzak uçları sabit; aralarında g derzi ----
  // o: {ad: [A, B] (üç dilli çiftler), alt: (s, f, xa, xb, y) => void (zemin/destek çizimi), kalin}
  function genFig(f, v, o) {
    const s = f.svg(340, 190), y = 84, h = o.kalin || 14, GAP = 26, toplam = 300 - GAP;
    const wA = Math.round(toplam * v.LA / (v.LA + v.LB)), wB = toplam - wA, xa = 20, xg1 = xa + wA, xg2 = xg1 + GAP, xb2 = xg2 + wB;
    o.alt(s, f, xa, xb2, y + h);
    s.add(f.rect(xa, y, wA, h, "obj", 2), f.rect(xg2, y, wB, h, "obj", 2));
    s.add(f.rect(xa - 8, y - 12, 8, h + 24, "ln thick"), f.rect(xb2, y - 12, 8, h + 24, "ln thick"));
    const na = o.ad[0], nb = o.ad[1];
    s.add(f.text(xa + wA / 2, y - 46, "A: " + FC(f, na[0], na[1], na[2]), { cls: "b" }), f.text(xa + wA / 2, y - 32, "L = " + f.$("LA") + " m", { cls: "mut" }));
    s.add(f.text(xg2 + wB / 2, y - 46, "B: " + FC(f, nb[0], nb[1], nb[2]), { cls: "b" }), f.text(xg2 + wB / 2, y - 32, "L = " + f.$("LB") + " m", { cls: "mut" }));
    s.add(f.text(xa + wA / 2, y - 18, "α = " + f.$("aA") + " · 10⁻⁶ /°C", { cls: "mut", size: 11 }), f.text(xg2 + wB / 2, y - 18, "α = " + f.$("aB") + " · 10⁻⁶ /°C", { cls: "mut", size: 11 }));
    s.add(f.line(xg1, y - 4, xg1, y + h + 58, "thin"), f.line(xg2, y - 4, xg2, y + h + 58, "thin"), f.dimH(xg1, xg2, y + h + 58, ""), f.text(xg2 + 10, y + h + 58, "g = " + f.$("g") + " mm", { cls: "mut", a: "start", halo: true }));
    s.add(f.text(170, 10, FC(f, "sıcaklık artışı: ΔT = ", "temperature rise: ΔT = ", "Temperaturanstieg: ΔT = ") + f.$("dT") + " °C", { cls: "mut", halo: true }));
    return s;
  }
  const gv = (aA, aB, LA, LB, dT, g) => ({ p: P5, aA, aB, LA: pk(...LA), LB: pk(...LB), dT: pk(...dT), g: pk(...g),
    dA: "aA * LA * dT / 1000", dB: "aB * LB * dT / 1000", kal: "g - dA - dB" });
  QB.add({
    id: "yazili-isi-boyca-genlesme-derz-kalan-bosluk", subject: "fizik", topic: "isi", grade: 9, level: 3,
    aile: "ht2-genlesme", type: "yazili", outcome: "FİZ.9.4.2",
    parts: [
      { kind: "number", points: 2, unit: "mm", answer: "dA", decimals: 3,
        partial: [{ points: 1, text: L3("Boyca uzamayı ΔL = α · L<sub>0</sub> · ΔT bağıntısıyla yazar.", "Writes the linear expansion as ΔL = α · L<sub>0</sub> · ΔT.", "Schreibt die Längenausdehnung als ΔL = α · L<sub>0</sub> · ΔT.") }],
        text: L3("A parçasının boyca uzaması kaç mm olur?", "By how many mm does part A expand in length?", "Um wie viele mm dehnt sich Teil A in der Länge aus?"),
        solution: L3("ΔL = α · L<sub>0</sub> · ΔT = {aA} · 10⁻⁶ · {LA} · {dT} = {=aA*LA*dT/1e6:6} m = {dA} mm.", "ΔL = α · L<sub>0</sub> · ΔT = {aA} · 10⁻⁶ · {LA} · {dT} = {=aA*LA*dT/1e6:6} m = {dA} mm.", "ΔL = α · L<sub>0</sub> · ΔT = {aA} · 10⁻⁶ · {LA} · {dT} = {=aA*LA*dT/1e6:6} m = {dA} mm.") },
      { kind: "number", points: 2, unit: "mm", answer: "dB", decimals: 3,
        text: L3("B parçasının boyca uzaması kaç mm olur?", "By how many mm does part B expand in length?", "Um wie viele mm dehnt sich Teil B in der Länge aus?"),
        solution: L3("ΔL = {aB} · 10⁻⁶ · {LB} · {dT} = {=aB*LB*dT/1e6:6} m = {dB} mm.", "ΔL = {aB} · 10⁻⁶ · {LB} · {dT} = {=aB*LB*dT/1e6:6} m = {dB} mm.", "ΔL = {aB} · 10⁻⁶ · {LB} · {dT} = {=aB*LB*dT/1e6:6} m = {dB} mm.") },
      { kind: "number", points: 2, unit: "mm", answer: "kal", decimals: 3,
        partial: [{ points: 1, text: L3("İki parçanın uzamalarının toplamının boşluğu kapattığını belirtir.", "States that the sum of both expansions closes the gap.", "Nennt, dass die Summe beider Ausdehnungen die Lücke verkleinert.") }],
        text: L3("Isınmadan sonra iki parça arasında kaç mm boşluk kalır? (Parçaların uzak uçları sabittir.)", "How many mm of gap remain between the two parts after heating? (The far ends of the parts are fixed.)", "Wie viele mm Lücke bleiben nach dem Erwärmen zwischen den beiden Teilen? (Die äußeren Enden der Teile sind fest.)"),
        solution: L3("Her parça boşluğa doğru uzar: kalan boşluk = g − (ΔL<sub>A</sub> + ΔL<sub>B</sub>) = {g} − ({dA} + {dB}) = {kal} mm.", "Each part expands toward the gap: remaining gap = g − (ΔL<sub>A</sub> + ΔL<sub>B</sub>) = {g} − ({dA} + {dB}) = {kal} mm.", "Jedes Teil dehnt sich zur Lücke hin aus: verbleibende Lücke = g − (ΔL<sub>A</sub> + ΔL<sub>B</sub>) = {g} − ({dA} + {dB}) = {kal} mm.") },
      { kind: "text", points: 2,
        text: L3("Bu tür yapılarda parçalar arasında neden boşluk (derz) bırakılır? Boşluk bırakılmasaydı ya da çok dar olsaydı sıcak havada ne olurdu?", "Why is a gap (joint) left between parts in such structures? What would happen in hot weather if there were no gap or it were too narrow?", "Warum wird bei solchen Konstruktionen zwischen den Teilen eine Lücke (Fuge) gelassen? Was würde bei heißem Wetter passieren, wenn es keine oder eine zu schmale Lücke gäbe?"),
        model: L3("Katılar ısınınca boyca genleşir. Boşluk, uzayan parçalara yer açar. Boşluk bırakılmasaydı parçalar birbirini sıkıştırır, bükülür, çatlar ya da yerinden çıkardı.", "Solids expand in length when heated. The gap gives the expanding parts room. Without a gap the parts would press on each other, bend, crack or be pushed out of place.", "Feste Körper dehnen sich beim Erwärmen in der Länge aus. Die Lücke gibt den sich ausdehnenden Teilen Platz. Ohne Lücke würden sich die Teile gegeneinander drücken, verbiegen, reißen oder verschieben."),
        rubric: [
          { points: 1, text: L3("Isınan katıların genleştiğini (uzadığını) belirtir.", "States that heated solids expand (get longer).", "Nennt, dass sich erwärmte Festkörper ausdehnen (länger werden).") },
          { points: 1, text: L3("Boşluk yoksa parçaların birbirine bastırıp bükülme, çatlama gibi zarar göreceğini yazar.", "Writes that without a gap the parts would press on each other and bend or crack.", "Schreibt, dass die Teile ohne Lücke gegeneinander drücken und sich verbiegen oder reißen.") },
        ] },
    ],
    scenarios: [
      { // k1 tren rayı
        vars: gv({ values: [12] }, { values: [12] }, [10, 12, 15, 12, 10], [10, 12, 15, 10, 12], [40, 50, 40, 35, 60], [12, 18, 18, 12, 20]),
        figure: (v, f) => genFig(f, v, { ad: [["çelik ray", "steel rail", "Stahlschiene"], ["çelik ray", "steel rail", "Stahlschiene"]],
          alt: (s, f, xa, xb, yb) => { for (let x = xa + 6; x < xb; x += 22) s.add(f.rect(x, yb, 10, 8, "ghost", 1)); s.add(f.line(xa - 8, yb + 8, xb + 8, yb + 8, "ln thick")); } }),
        text: X((w) => w("Yaz sıcağında bir demiryolunda, iki çelik ray parçası uzak uçlarından sabitlenmiştir; aralarında şekildeki gibi bir derz boşluğu bırakılmıştır. Rayların sıcaklığı ΔT = {dT} °C artıyor. Aşağıdaki soruları cevaplayınız.",
          "On a railway in summer, two steel rail sections are fixed at their far ends; a joint gap is left between them as shown. The temperature of the rails rises by ΔT = {dT} °C. Answer the questions.",
          "Auf einer Bahnstrecke im Sommer sind zwei Stahlschienenstücke an ihren äußeren Enden fixiert; dazwischen ist wie abgebildet eine Fuge gelassen. Die Temperatur der Schienen steigt um ΔT = {dT} °C. Beantworte die Fragen.")),
      },
      { // k2 sıcak su borusu: bakır ve çelik
        vars: gv({ values: [17] }, { values: [12] }, [5, 6, 4, 5, 8], [4, 5, 6, 5, 6], [60, 70, 50, 80, 60], [10, 15, 10, 15, 16]),
        figure: (v, f) => genFig(f, v, { kalin: 18, ad: [["bakır boru", "copper pipe", "Kupferrohr"], ["çelik boru", "steel pipe", "Stahlrohr"]],
          alt: (s, f, xa, xb, yb) => { s.add(f.rect(xa - 8, yb + 6, xb - xa + 16, 6, "ghost", 2)); } }),
        text: X((w) => w("Bir binanın sıcak su tesisatında bir bakır boru (A) ile bir çelik boru (B) karşılıklı yerleştirilmiş ve uzak uçlarından duvara tutturulmuştur; ortada şekildeki gibi bir boşluk vardır. Tesisat çalışınca boruların sıcaklığı ΔT = {dT} °C artıyor. Aşağıdaki soruları cevaplayınız.",
          "In the hot-water system of a building a copper pipe (A) and a steel pipe (B) are placed end to end and fixed to the wall at their far ends; there is a gap in the middle as shown. When the system runs, the temperature of the pipes rises by ΔT = {dT} °C. Answer the questions.",
          "In der Warmwasseranlage eines Gebäudes liegen ein Kupferrohr (A) und ein Stahlrohr (B) Ende an Ende und sind an ihren äußeren Enden an der Wand befestigt; dazwischen ist wie abgebildet eine Lücke. Beim Betrieb steigt die Temperatur der Rohre um ΔT = {dT} °C. Beantworte die Fragen.")),
      },
      { // k3 laboratuvar: alüminyum ve bakır çubuk, bek alevi
        vars: gv({ values: [24] }, { values: [17] }, [0.5, 0.4, 0.5, 0.6, 0.5], [0.5, 0.5, 0.4, 0.6, 0.5], [80, 60, 70, 50, 90], [2, 1.5, 2, 1.6, 2.5]),
        figure: (v, f) => genFig(f, v, { kalin: 12, ad: [["alüminyum", "aluminium", "Aluminium"], ["bakır", "copper", "Kupfer"]],
          alt: (s, f, xa, xb, yb) => { s.add(f.alev((xa + xb) / 2, yb + 26, 11), f.rect((xa + xb) / 2 - 62, yb + 26, 124, 8, "obj", 2)); } }),
        text: X((w) => w("Bir laboratuvarda bir alüminyum çubuk (A) ile bir bakır çubuk (B) uzak uçlarından bağlanmış, aralarında şekildeki gibi küçük bir boşluk bırakılmıştır. Çubuklar ısıtılarak sıcaklıkları ΔT = {dT} °C artırılıyor. Aşağıdaki soruları cevaplayınız.",
          "In a laboratory an aluminium rod (A) and a copper rod (B) are clamped at their far ends with a small gap between them as shown. The rods are heated so that their temperature rises by ΔT = {dT} °C. Answer the questions.",
          "In einem Labor sind ein Aluminiumstab (A) und ein Kupferstab (B) an ihren äußeren Enden eingespannt, dazwischen ist wie abgebildet eine kleine Lücke. Die Stäbe werden so erhitzt, dass ihre Temperatur um ΔT = {dT} °C steigt. Beantworte die Fragen.")),
      },
      { // k4 köprü: alüminyum yaya köprüsü bölümü ve çelik bölüm
        vars: gv({ values: [24] }, { values: [12] }, [15, 20, 12, 18, 10], [20, 25, 16, 20, 12.5], [50, 40, 60, 45, 70], [40, 40, 40, 40, 35]),
        figure: (v, f) => genFig(f, v, { kalin: 12, ad: [["alüminyum kiriş", "aluminium girder", "Alu-Träger"], ["çelik kiriş", "steel girder", "Stahlträger"]],
          alt: (s, f, xa, xb, yb) => { for (const x of [xa + 30, (xa + xb) / 2 - 20, (xa + xb) / 2 + 30, xb - 30]) s.add(f.rect(x - 6, yb, 12, 26, "ghost", 1)); s.add(f.su(xa, xb, yb + 34)); } }),
        text: X((w) => w("Bir yaya köprüsünün bir bölümü alüminyum (A), diğer bölümü çelik (B) kirişlerden yapılmıştır. Bölümlerin uzak uçları kıyıdaki ayaklara sabitlenmiştir; ortada şekildeki gibi bir genleşme derzi vardır. Güneş altında kirişlerin sıcaklığı ΔT = {dT} °C artıyor. Aşağıdaki soruları cevaplayınız.",
          "One section of a footbridge is made of aluminium girders (A), the other of steel girders (B). The far ends of the sections are fixed to the abutments on the banks; there is an expansion joint in the middle as shown. In the sun the temperature of the girders rises by ΔT = {dT} °C. Answer the questions.",
          "Ein Abschnitt einer Fußgängerbrücke besteht aus Aluminiumträgern (A), der andere aus Stahlträgern (B). Die äußeren Enden der Abschnitte sind an den Widerlagern am Ufer fixiert; in der Mitte ist wie abgebildet eine Dehnungsfuge. In der Sonne steigt die Temperatur der Träger um ΔT = {dT} °C. Beantworte die Fragen.")),
      },
      { // k5 cam cephe: iki cam levha
        vars: gv({ values: [9] }, { values: [9] }, [2, 1.5, 2.5, 2, 3], [1.5, 2, 2, 2.5, 2], [50, 60, 40, 70, 45], [3, 3, 3, 4, 3]),
        figure: (v, f) => genFig(f, v, { kalin: 10, ad: [["cam levha", "glass pane", "Glasscheibe"], ["cam levha", "glass pane", "Glasscheibe"]],
          alt: (s, f, xa, xb, yb) => { s.add(f.line(xa - 8, yb + 10, xb + 8, yb + 10, "thin"), f.line(xa - 8, yb - 14, xb + 8, yb - 14, "thin")); } }),
        text: X((w) => w("Bir binanın cam cephesinde iki cam levha (A ve B), kenarlarındaki sabit çerçevelere uzak uçlarından oturtulmuştur; aralarında şekildeki gibi bir boşluk vardır. Güneş altında camların sıcaklığı ΔT = {dT} °C artıyor. Aşağıdaki soruları cevaplayınız.",
          "On the glass facade of a building two glass panes (A and B) are seated with their far ends in fixed frames; there is a gap between them as shown. In the sun the temperature of the panes rises by ΔT = {dT} °C. Answer the questions.",
          "An der Glasfassade eines Gebäudes sitzen zwei Glasscheiben (A und B) mit ihren äußeren Enden in festen Rahmen; dazwischen ist wie abgebildet eine Lücke. In der Sonne steigt die Temperatur der Scheiben um ΔT = {dT} °C. Beantworte die Fragen.")),
      },
    ],
  });

  // ======================= hal-grafik =======================
  // Katı (T0 → Te), erime (Te sabit), sıvı (Te → T2); sabit güç P, kütle m; ısı kaybı yok.
  const KAP = [["tup", "plaka"], ["fincan", "plaka"], ["tencere", "ocak"], ["beher", "plaka"], ["tencere", "plaka"]];
  function halFig(f, v, o) {
    const s = f.svg(340, 200), t3 = v.t1 + v.t2 + v.t3;
    s.add(f.isiKap(14, 58, 74, 62, o.kap, { sivi: 0.55, cls: "obj", etiket: FC(f, o.ad[0], o.ad[1], o.ad[2]) }));
    s.add(f.isitici(10, 128, 82, o.kaynak, ""));
    s.add(f.text(52, 188, "P = " + f.$("P") + " W, m = " + f.$("m") + " g", { cls: "mut", size: 11 }));
    s.add(f.graph({ x: 126, y: 30, w: 150, h: 120, xmax: t3, ymax: v.T2 * 1.08, ymin: 0, xticks: [v.t1, v.t1 + v.t2, t3], yticks: [v.T0, v.Te, v.T2], fx: f.n, fy: f.n,
      xLabel: FC(f, "t (s)", "t (s)", "t (s)"), yLabel: FC(f, "T (°C)", "T (°C)", "T (°C)"), xLabelDx: 26, pts: [[0, v.T0], [v.t1, v.Te], [v.t1 + v.t2, v.Te], [t3, v.T2]] }));
    return s;
  }
  const hv = (m, P, T0, Te, T2, t) => ({ p: P5, m: pk(...m), P: pk(...P), T0: pk(...T0), Te, T2: pk(...T2), t1: pk(...t.map((a) => a[0])), t2: pk(...t.map((a) => a[1])), t3: pk(...t.map((a) => a[2])),
    cs: "P * t1 / (m * (Te - T0))", L: "P * t2 / m", cl: "P * t3 / (m * (T2 - Te))" });
  QB.add({
    id: "yazili-isi-hal-degisimi-isi-zaman-grafigi-erime", subject: "fizik", topic: "isi", grade: 9, level: 3,
    aile: "ht2-hal-grafik", type: "yazili", outcome: "FİZ.9.4.3",
    parts: [
      { kind: "number", points: 2, unit: "J/g·°C", answer: "cs", decimals: 3,
        partial: [{ points: 1, text: L3("Katının aldığı ısıyı Q = P · t olarak hesaplar.", "Calculates the heat absorbed by the solid as Q = P · t.", "Berechnet die vom Feststoff aufgenommene Wärme als Q = P · t.") }],
        text: L3("Maddenin katı hâldeki öz ısısı kaç J/g·°C'tur?", "What is the specific heat of the substance in the solid state, in J/g·°C?", "Wie groß ist die spezifische Wärmekapazität des Stoffs im festen Zustand, in J/g·°C?"),
        solution: L3("Katı hâlde Q = P · t = {P} · {t1} = {=P*t1} J. c = Q / (m · ΔT) = {=P*t1} / ({m} · {=Te-T0}) = {cs} J/g·°C.", "In the solid state Q = P · t = {P} · {t1} = {=P*t1} J. c = Q / (m · ΔT) = {=P*t1} / ({m} · {=Te-T0}) = {cs} J/g·°C.", "Im festen Zustand Q = P · t = {P} · {t1} = {=P*t1} J. c = Q / (m · ΔT) = {=P*t1} / ({m} · {=Te-T0}) = {cs} J/g·°C.") },
      { kind: "number", points: 2, unit: "J/g", answer: "L", decimals: 1,
        partial: [{ points: 1, text: L3("Erime süresince verilen ısıyı P · t olarak yazar (sıcaklık değişmez).", "Writes the heat supplied during melting as P · t (temperature stays constant).", "Schreibt die beim Schmelzen zugeführte Wärme als P · t (Temperatur bleibt konstant).") }],
        text: L3("Maddenin erime ısısı kaç J/g'dır?", "What is the latent heat of fusion of the substance, in J/g?", "Wie groß ist die Schmelzwärme des Stoffs, in J/g?"),
        solution: L3("Erime süresi = {=t1+t2} − {t1} = {t2} s; Q = P · t = {P} · {t2} = {=P*t2} J. L = Q / m = {=P*t2} / {m} = {L} J/g.", "Melting time = {=t1+t2} − {t1} = {t2} s; Q = P · t = {P} · {t2} = {=P*t2} J. L = Q / m = {=P*t2} / {m} = {L} J/g.", "Schmelzdauer = {=t1+t2} − {t1} = {t2} s; Q = P · t = {P} · {t2} = {=P*t2} J. L = Q / m = {=P*t2} / {m} = {L} J/g.") },
      { kind: "number", points: 2, unit: "J/g·°C", answer: "cl", decimals: 3,
        text: L3("Maddenin sıvı hâldeki öz ısısı kaç J/g·°C'tur?", "What is the specific heat of the substance in the liquid state, in J/g·°C?", "Wie groß ist die spezifische Wärmekapazität des Stoffs im flüssigen Zustand, in J/g·°C?"),
        solution: L3("Sıvı hâl süresi = {=t1+t2+t3} − {=t1+t2} = {t3} s; Q = {P} · {t3} = {=P*t3} J. c = {=P*t3} / ({m} · {=T2-Te}) = {cl} J/g·°C.", "Liquid-state time = {=t1+t2+t3} − {=t1+t2} = {t3} s; Q = {P} · {t3} = {=P*t3} J. c = {=P*t3} / ({m} · {=T2-Te}) = {cl} J/g·°C.", "Dauer im flüssigen Zustand = {=t1+t2+t3} − {=t1+t2} = {t3} s; Q = {P} · {t3} = {=P*t3} J. c = {=P*t3} / ({m} · {=T2-Te}) = {cl} J/g·°C.") },
      { kind: "text", points: 2,
        text: L3("Grafikte erime sırasında sıcaklık neden sabit kalmıştır? Isıtıcı çalışmaya devam ederken bu ısı nereye harcanır?", "Why does the temperature stay constant during melting in the graph? Where does the heat go while the heater keeps running?", "Warum bleibt die Temperatur beim Schmelzen im Diagramm konstant? Wohin geht die Wärme, während die Heizung weiterläuft?"),
        model: L3("Erime sırasında verilen ısı, sıcaklığı artırmak yerine katı hâlin taneciklerini birbirinden ayırmak (bağları gevşetmek, hâl değiştirmek) için harcanır. Bu yüzden madde tamamen erinceye kadar sıcaklık sabit kalır; erime bitince ısı yine sıcaklığı artırır.", "During melting the supplied heat is used to separate the particles of the solid (loosen the bonds, change the state) instead of raising the temperature. So the temperature stays constant until all of the substance has melted; afterwards the heat raises the temperature again.", "Beim Schmelzen wird die zugeführte Wärme verwendet, um die Teilchen des Feststoffs voneinander zu trennen (Bindungen lösen, Zustand ändern), statt die Temperatur zu erhöhen. Darum bleibt die Temperatur konstant, bis alles geschmolzen ist; danach erhöht die Wärme die Temperatur wieder."),
        rubric: [
          { points: 1, text: L3("Erime boyunca sıcaklığın sabit kaldığını belirtir.", "States that the temperature stays constant throughout melting.", "Nennt, dass die Temperatur während des gesamten Schmelzens konstant bleibt.") },
          { points: 1, text: L3("Isının hâl değiştirmeye (tanecikleri ayırmaya) harcandığını, sıcaklık artışına gitmediğini yazar.", "Writes that the heat goes into the change of state (separating particles) rather than a temperature rise.", "Schreibt, dass die Wärme in die Zustandsänderung (Trennen der Teilchen) statt in einen Temperaturanstieg fließt.") },
        ] },
    ],
    scenarios: [
      { // k1 naftalin, test tüpü
        vars: hv([100, 150, 200, 120, 250], [200, 250, 300, 200, 400], [20, 25, 20, 30, 25], 80, [125, 125, 125, 120, 125], [[39, 74, 38], [43, 89, 46], [52, 99, 51], [39, 89, 41], [45, 93, 48]]),
        figure: (v, f) => halFig(f, v, { kap: "tup", kaynak: "plaka", ad: ["naftalin", "naphthalene", "Naphthalin"] }),
        text: X((w) => w("Bir kimya laboratuvarında {m} g kütleli katı naftalin, test tüpünde {P} W'lık sabit güçlü bir ısıtıcıyla ısıtılıyor. Isı kaybı yoktur. Naftalinin sıcaklık-zaman grafiği şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "In a chemistry laboratory {m} g of solid naphthalene in a test tube is heated by a heater of constant power {P} W. There is no heat loss. The temperature-time graph of the naphthalene is shown. Answer the questions.",
          "In einem Chemielabor werden {m} g festes Naphthalin in einem Reagenzglas mit einer Heizung konstanter Leistung {P} W erwärmt. Es gibt keinen Wärmeverlust. Das Temperatur-Zeit-Diagramm des Naphthalins ist abgebildet. Beantworte die Fragen.")),
      },
      { // k2 parafin mum
        vars: hv([100, 150, 200, 250, 120], [150, 200, 250, 300, 200], [20, 25, 15, 20, 25], 55, [95, 95, 100, 95, 95], [[49, 133, 59], [47, 150, 66], [67, 160, 79], [61, 167, 73], [38, 120, 53]]),
        figure: (v, f) => halFig(f, v, { kap: "fincan", kaynak: "plaka", ad: ["parafin", "paraffin wax", "Paraffin"] }),
        text: X((w) => w("Bir mum atölyesinde {m} g kütleli katı parafin, bir kapta {P} W'lık elektrikli bir plakayla ısıtılıyor. Isı kaybı yoktur. Parafinin sıcaklık-zaman grafiği şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "In a candle workshop {m} g of solid paraffin in a pot is heated by an electric plate of {P} W. There is no heat loss. The temperature-time graph of the paraffin is shown. Answer the questions.",
          "In einer Kerzenwerkstatt werden {m} g festes Paraffin in einem Gefäß von einer elektrischen Platte mit {P} W erwärmt. Es gibt keinen Wärmeverlust. Das Temperatur-Zeit-Diagramm des Paraffins ist abgebildet. Beantworte die Fragen.")),
      },
      { // k3 kurşun
        vars: hv([500, 800, 1000, 600, 1200], [100, 150, 200, 120, 250], [27, 25, 20, 30, 25], 327, [475, 475, 475, 475, 475], [[195, 115, 104], [209, 123, 111], [200, 115, 104], [193, 115, 104], [188, 110, 99]]),
        figure: (v, f) => halFig(f, v, { kap: "tencere", kaynak: "ocak", ad: ["kurşun", "lead", "Blei"] }),
        text: X((w) => w("Bir balıkçı, ağ kurşunu dökmek için {m} g kütleli katı kurşunu bir pota içinde, {P} W'lık düzgün güçle ısıtıyor. Isı kaybı yoktur. Kurşunun sıcaklık-zaman grafiği şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "To cast net sinkers a fisher heats {m} g of solid lead in a crucible with a steady power of {P} W. There is no heat loss. The temperature-time graph of the lead is shown. Answer the questions.",
          "Um Netzsenker zu gießen, erwärmt ein Fischer {m} g festes Blei in einem Tiegel mit einer gleichmäßigen Leistung von {P} W. Es gibt keinen Wärmeverlust. Das Temperatur-Zeit-Diagramm des Bleis ist abgebildet. Beantworte die Fragen.")),
      },
      { // k4 kalay lehim
        vars: hv([400, 600, 500, 800, 1000], [100, 150, 120, 200, 250], [22, 25, 20, 27, 30], 232, [375, 375, 375, 375, 375], [[193, 240, 143], [190, 240, 143], [203, 250, 149], [189, 240, 143], [186, 240, 143]]),
        figure: (v, f) => halFig(f, v, { kap: "beher", kaynak: "plaka", ad: ["kalay", "tin", "Zinn"] }),
        text: X((w) => w("Bir elektronik atölyesinde {m} g kütleli katı kalay, bir pota içinde {P} W'lık ısıtıcı plakayla ısıtılıyor. Isı kaybı yoktur. Kalayın sıcaklık-zaman grafiği şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "In an electronics workshop {m} g of solid tin in a crucible is heated by a hot plate of {P} W. There is no heat loss. The temperature-time graph of the tin is shown. Answer the questions.",
          "In einer Elektronikwerkstatt werden {m} g festes Zinn in einem Tiegel mit einer Heizplatte von {P} W erwärmt. Es gibt keinen Wärmeverlust. Das Temperatur-Zeit-Diagramm des Zinns ist abgebildet. Beantworte die Fragen.")),
      },
      { // k5 çinko
        vars: hv([400, 500, 300, 600, 800], [200, 250, 200, 300, 400], [20, 25, 30, 20, 25], 420, [605, 605, 605, 605, 605], [[312, 224, 178], [308, 224, 178], [228, 168, 133], [312, 224, 178], [308, 224, 178]]),
        figure: (v, f) => halFig(f, v, { kap: "tencere", kaynak: "plaka", ad: ["çinko", "zinc", "Zink"] }),
        text: X((w) => w("Bir döküm atölyesinde {m} g kütleli katı çinko, bir kapta {P} W'lık sabit güçle ısıtılıyor. Isı kaybı yoktur. Çinkonun sıcaklık-zaman grafiği şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "In a foundry {m} g of solid zinc in a vessel is heated with a constant power of {P} W. There is no heat loss. The temperature-time graph of the zinc is shown. Answer the questions.",
          "In einer Gießerei werden {m} g festes Zink in einem Gefäß mit einer konstanten Leistung von {P} W erwärmt. Es gibt keinen Wärmeverlust. Das Temperatur-Zeit-Diagramm des Zinks ist abgebildet. Beantworte die Fragen.")),
      },
    ],
  });

  // ======================= buz-karisim =======================
  // su (m<sub>s</sub>, T<sub>s</sub>) + buz (m<sub>b</sub>, −T<sub>b</sub>); c<sub>su</sub> = 4,2, c<sub>buz</sub> = 2,1 J/g·°C, L = 336 J/g. Denge 0 °C'de, buzun bir kısmı erir.
  function buzFig(f, v, o) {
    const s = f.svg(340, 170);
    s.add(f.isiKap(24, 40, 112, 96, o.kap, { sivi: 0.6, cls: "liq", buz: 4, kapak: !!o.kapak, termo: !!o.termo }));
    s.add(f.text(80, 156, FC(f, o.ad[0], o.ad[1], o.ad[2]), { cls: "mut", size: 11 }));
    s.add(f.rect(176, 52, 14, 14, "liq", 2), f.text(198, 59, FC(f, "su: ", "water: ", "Wasser: ") + f.$("ms") + " g, " + f.$("Ts") + " °C", { a: "start", size: 12 }));
    s.add(f.buzKup(176, 86, 14), f.text(198, 93, FC(f, "buz: ", "ice: ", "Eis: ") + f.$("mb") + " g, −" + f.$("Tb") + " °C", { a: "start", size: 12 }));
    return s;
  }
  const bv = (ms, Ts, mb, Tb) => ({ p: P5, ms: pk(...ms), Ts: pk(...Ts), mb: pk(...mb), Tb: pk(...Tb),
    Qs: "ms * 4.2 * Ts / 1000", Qb: "mb * 2.1 * Tb / 1000", mel: "(Qs - Qb) * 1000 / 336", kal: "mb - mel" });
  QB.add({
    id: "yazili-isi-buz-su-karisim-kalan-buz", subject: "fizik", topic: "isi", grade: 9, level: 3,
    aile: "ht2-buz-karisim", type: "yazili", outcome: "FİZ.9.4.4",
    parts: [
      { kind: "number", points: 1, unit: "kJ", answer: "Qs", decimals: 2,
        text: L3("Su, 0 °C'ye kadar soğurken çevreye en fazla kaç kJ ısı verebilir? (c<sub>su</sub> = 4,2 J/g·°C)", "How much heat, in kJ, can the water give off at most while cooling down to 0 °C? (c<sub>water</sub> = 4.2 J/g·°C)", "Wie viel Wärme in kJ kann das Wasser höchstens abgeben, während es auf 0 °C abkühlt? (c<sub>Wasser</sub> = 4,2 J/g·°C)"),
        solution: L3("Q = m · c · ΔT = {ms} · 4,2 · {Ts} = {=ms*4.2*Ts:0} J = {Qs} kJ.", "Q = m · c · ΔT = {ms} · 4.2 · {Ts} = {=ms*4.2*Ts:0} J = {Qs} kJ.", "Q = m · c · ΔT = {ms} · 4,2 · {Ts} = {=ms*4.2*Ts:0} J = {Qs} kJ.") },
      { kind: "number", points: 1, unit: "kJ", answer: "Qb", decimals: 2,
        text: L3("Buzu erimeye başlayacağı 0 °C'ye getirmek için kaç kJ ısı gerekir? (c<sub>buz</sub> = 2,1 J/g·°C)", "How much heat, in kJ, is needed to warm the ice to 0 °C, where it starts to melt? (c<sub>ice</sub> = 2.1 J/g·°C)", "Wie viel Wärme in kJ wird benötigt, um das Eis auf 0 °C zu erwärmen, wo es zu schmelzen beginnt? (c<sub>Eis</sub> = 2,1 J/g·°C)"),
        solution: L3("Q = {mb} · 2,1 · {Tb} = {=mb*2.1*Tb:0} J = {Qb} kJ.", "Q = {mb} · 2.1 · {Tb} = {=mb*2.1*Tb:0} J = {Qb} kJ.", "Q = {mb} · 2,1 · {Tb} = {=mb*2.1*Tb:0} J = {Qb} kJ.") },
      { kind: "number", points: 2, unit: "g", answer: "kal", decimals: 1,
        partial: [{ points: 1, text: L3("Eritmeye ayrılan ısıyı (Q<sub>su</sub> − Q<sub>buz</sub>) bulur ve L ile böler.", "Finds the heat left for melting (Q<sub>water</sub> − Q<sub>ice</sub>) and divides by L.", "Bestimmt die zum Schmelzen übrige Wärme (Q<sub>Wasser</sub> − Q<sub>Eis</sub>) und teilt durch L.") }],
        text: L3("Isıl denge kurulduğunda kaç g buz erimeden kalır? (Buzun erime ısısı 336 J/g'dır; ısı kaybı yoktur.)", "When thermal equilibrium is reached, how many g of ice remain unmelted? (Latent heat of fusion of ice is 336 J/g; no heat loss.)", "Wie viel g Eis bleiben ungeschmolzen, wenn das thermische Gleichgewicht erreicht ist? (Schmelzwärme von Eis 336 J/g; kein Wärmeverlust.)"),
        solution: L3("Eritmeye kalan ısı = {Qs} − {Qb} = {=Qs-Qb:2} kJ. Eriyen buz = {=(Qs-Qb)*1000:0} / 336 = {mel} g. Kalan buz = {mb} − {mel} = {kal} g.", "Heat left for melting = {Qs} − {Qb} = {=Qs-Qb:2} kJ. Melted ice = {=(Qs-Qb)*1000:0} / 336 = {mel} g. Remaining ice = {mb} − {mel} = {kal} g.", "Zum Schmelzen übrige Wärme = {Qs} − {Qb} = {=Qs-Qb:2} kJ. Geschmolzenes Eis = {=(Qs-Qb)*1000:0} / 336 = {mel} g. Restliches Eis = {mb} − {mel} = {kal} g.") },
      { kind: "text", points: 2,
        text: L3("Denge sıcaklığı kaç °C'dir? Bunu, kapta hâlâ buz olması ile ilişkilendirerek açıklayınız.", "What is the equilibrium temperature in °C? Explain it using the fact that there is still ice in the container.", "Wie groß ist die Gleichgewichtstemperatur in °C? Erkläre sie damit, dass noch Eis im Gefäß ist."),
        model: L3("Denge sıcaklığı 0 °C'dir. Kapta buz ile su birlikte durduğu sürece sıcaklık erime sıcaklığı olan 0 °C'de kalır; su daha fazla ısı verseydi tüm buz erir, sonra sıcaklık 0 °C'nin üstüne çıkardı. Burada suyun verebileceği ısı buzun tamamını eritmeye yetmediği için buz kalır.", "The equilibrium temperature is 0 °C. As long as ice and water are together in the container the temperature stays at the melting point, 0 °C; only if the water could give off more heat would all the ice melt and the temperature rise above 0 °C. Here the heat the water can give is not enough to melt all the ice, so some ice remains.", "Die Gleichgewichtstemperatur beträgt 0 °C. Solange Eis und Wasser zusammen im Gefäß sind, bleibt die Temperatur beim Schmelzpunkt 0 °C; nur wenn das Wasser mehr Wärme abgeben könnte, würde alles Eis schmelzen und die Temperatur über 0 °C steigen. Hier reicht die vom Wasser abgegebene Wärme nicht, um das gesamte Eis zu schmelzen, daher bleibt Eis übrig."),
        rubric: [
          { points: 1, text: L3("Denge sıcaklığının 0 °C olduğunu yazar.", "Writes that the equilibrium temperature is 0 °C.", "Schreibt, dass die Gleichgewichtstemperatur 0 °C beträgt.") },
          { points: 1, text: L3("Buz ve su birlikteyken sıcaklığın 0 °C'de kaldığını, suyun verdiği ısının buzun tamamını eritmeye yetmediğini belirtir.", "States that with ice and water together the temperature stays at 0 °C and the heat from the water is not enough to melt all the ice.", "Nennt, dass die Temperatur bei Eis und Wasser zusammen bei 0 °C bleibt und die Wärme des Wassers nicht zum Schmelzen allen Eises reicht.") },
        ] },
    ],
    scenarios: [
      { // k1 limonata + buz
        vars: bv([200, 250, 300, 350, 400], [30, 25, 35, 30, 40], [150, 150, 200, 250, 250], [10, 12, 15, 10, 20]),
        figure: (v, f) => buzFig(f, v, { kap: "beher", ad: ["limonata bardağı", "lemonade jug", "Limonadenkrug"] }),
        text: X((w) => w("Bir kafede {ms} g kütleli {Ts} °C'lik limonataya, derin dondurucudan çıkarılmış {mb} g kütleli −{Tb} °C'lik buz küpleri atılıyor. Kap ısıca yalıtılmış kabul edilsin. Aşağıdaki soruları cevaplayınız.",
          "In a café, ice cubes of mass {mb} g at −{Tb} °C, taken from a deep freezer, are dropped into {ms} g of lemonade at {Ts} °C. Treat the container as thermally insulated. Answer the questions.",
          "In einem Café werden aus dem Tiefkühlfach genommene Eiswürfel der Masse {mb} g mit −{Tb} °C in {ms} g Limonade mit {Ts} °C gegeben. Das Gefäß gilt als wärmeisoliert. Beantworte die Fragen.")),
      },
      { // k2 termos: sıcak su + buz
        vars: bv([300, 250, 400, 350, 500], [60, 70, 50, 65, 45], [300, 300, 400, 500, 400], [15, 10, 20, 12, 18]),
        figure: (v, f) => buzFig(f, v, { kap: "kalorimetre", kapak: true, ad: ["termos", "thermos flask", "Thermoskanne"] }),
        text: X((w) => w("Bir termosta {ms} g kütleli {Ts} °C'lik sıcak su vardır. İçine −{Tb} °C'de {mb} g buz bırakılıp kapak kapatılıyor; dış ortamla ısı alışverişi yoktur. Aşağıdaki soruları cevaplayınız.",
          "A thermos flask contains {ms} g of hot water at {Ts} °C. {mb} g of ice at −{Tb} °C is added and the lid is closed; there is no heat exchange with the surroundings. Answer the questions.",
          "In einer Thermoskanne sind {ms} g heißes Wasser mit {Ts} °C. Es werden {mb} g Eis mit −{Tb} °C hinzugegeben und der Deckel geschlossen; es gibt keinen Wärmeaustausch mit der Umgebung. Beantworte die Fragen.")),
      },
      { // k3 laboratuvar kalorimetre
        vars: bv([200, 150, 250, 300, 400], [40, 50, 30, 45, 35], [150, 120, 200, 250, 300], [20, 15, 10, 12, 16]),
        figure: (v, f) => buzFig(f, v, { kap: "kalorimetre", termo: true, ad: ["kalorimetre kabı", "calorimeter", "Kalorimeter"] }),
        text: X((w) => w("Bir deneyde yalıtılmış kalorimetre kabındaki {ms} g su {Ts} °C'dedir. Kaba −{Tb} °C sıcaklıktaki {mb} g buz bırakılıyor ve ısıl denge bekleniyor. Kabın ısı sığası ihmal ediliyor. Aşağıdaki soruları cevaplayınız.",
          "In an experiment the {ms} g of water in an insulated calorimeter is at {Ts} °C. {mb} g of ice at −{Tb} °C is put in and the system is left to reach thermal equilibrium. The heat capacity of the container is neglected. Answer the questions.",
          "In einem Versuch sind {ms} g Wasser in einem isolierten Kalorimeter bei {Ts} °C. Es werden {mb} g Eis mit −{Tb} °C hineingegeben und das thermische Gleichgewicht abgewartet. Die Wärmekapazität des Gefäßes wird vernachlässigt. Beantworte die Fragen.")),
      },
      { // k4 balık taşıma kovası
        vars: bv([1000, 1500, 2000, 1200, 1800], [24, 28, 26, 30, 22], [500, 600, 900, 800, 800], [10, 15, 12, 18, 20]),
        figure: (v, f) => buzFig(f, v, { kap: "tencere", ad: ["balık kovası", "fish bucket", "Fischeimer"] }),
        text: X((w) => w("Bir balıkçı, yazın {ms} g kütleli {Ts} °C'lik deniz suyuyla dolu yalıtımlı kovasını soğutmak için içine −{Tb} °C'de {mb} g buz koyuyor. Isı kaybı yoktur ve suyun özellikleri tatlı su gibi alınır. Aşağıdaki soruları cevaplayınız.",
          "In summer a fisherman puts {mb} g of ice at −{Tb} °C into his insulated bucket holding {ms} g of sea water at {Ts} °C to cool it. There is no heat loss and the water is treated like fresh water. Answer the questions.",
          "Im Sommer gibt ein Fischer {mb} g Eis mit −{Tb} °C in seinen isolierten Eimer mit {ms} g Meerwasser von {Ts} °C, um es zu kühlen. Es gibt keinen Wärmeverlust, das Wasser wird wie Süßwasser behandelt. Beantworte die Fragen.")),
      },
      { // k5 içecek soğutma kabı
        vars: bv([800, 1000, 1200, 1500, 2000], [20, 25, 30, 22, 28], [500, 600, 800, 700, 1000], [15, 20, 10, 12, 18]),
        figure: (v, f) => buzFig(f, v, { kap: "fincan", ad: ["soğutma kabı", "cooling tub", "Kühlwanne"] }),
        text: X((w) => w("Bir piknikte {ms} g kütleli {Ts} °C'lik suyla dolu yalıtımlı bir soğutma kabına, dondurucudan çıkan −{Tb} °C'de {mb} g buz boşaltılıyor. Isı kaybı yoktur. Aşağıdaki soruları cevaplayınız.",
          "At a picnic {mb} g of ice at −{Tb} °C from the freezer is poured into an insulated cooling tub holding {ms} g of water at {Ts} °C. There is no heat loss. Answer the questions.",
          "Bei einem Picknick werden {mb} g Eis mit −{Tb} °C aus dem Gefrierfach in eine isolierte Kühlwanne mit {ms} g Wasser von {Ts} °C geschüttet. Es gibt keinen Wärmeverlust. Beantworte die Fragen.")),
      },
    ],
  });

  // ======================= yalitim-verim =======================
  // Aynı güçte (P) ısıtıcı, aynı su (m, T0 → T1); A kabı yalıtımsız (süre tA dk), B kabı yalıtımlı (süre tB dk). c = 4,2 kJ/kg·°C.
  function yalFig(f, v, o) {
    const s = f.svg(340, 196), kw = 92, kh = 74, ky = 52;
    [[24, "A", "tA", false], [214, "B", "tB", true]].forEach(([x, ad, tk, yal]) => {
      if (yal && !o.kapakB) s.add(f.rect(x - 7, ky - 7, kw + 14, kh + 14, "ghost", 4));
      s.add(f.isiKap(x, ky, kw, kh, o.kap, { sivi: 0.6, cls: "liq", kapak: !!(o.kapakB && yal) }));
      if (o.kaynak === "daldirma") s.add(f.isitici(x + kw * 0.3, ky + 24, 20, "daldirma", ""));
      else s.add(f.isitici(x + 4, ky + kh + 16, kw - 8, o.kaynak, ""));
      s.add(f.text(x + kw / 2, 30, ad + ": " + FC(f, yal ? o.yal[0] : o.yok[0], yal ? o.yal[1] : o.yok[1], yal ? o.yal[2] : o.yok[2]), { cls: "b", size: 12 }));
      s.add(f.text(x + kw / 2, 184, "t = " + f.$(tk) + " " + FC(f, "dk", "min", "min"), { cls: "mut", size: 12 }));
    });
    s.add(f.text(170, 80, "P = " + f.$("P") + " W", { cls: "mut", size: 11 }), f.text(170, 100, f.$("m") + " kg", { cls: "mut", size: 11 }), f.text(170, 120, f.$("T0") + " → " + f.$("T1") + " °C", { cls: "mut", size: 11 }));
    return s;
  }
  const yv = (m, T0, T1, P, tA, tB) => ({ p: P5, m: pk(...m), T0: pk(...T0), T1: pk(...T1), P: pk(...P), tA: pk(...tA), tB: pk(...tB),
    Q: "m * 4.2 * (T1 - T0)", eA: "100 * Q * 1000 / (P * tA * 60)", eB: "100 * Q * 1000 / (P * tB * 60)" });
  QB.add({
    id: "yazili-isi-yalitim-isitma-suresi-verim", subject: "fizik", topic: "isi", grade: 9, level: 3,
    aile: "ht2-yalitim-verim", type: "yazili", outcome: "FİZ.9.4.5",
    parts: [
      { kind: "number", points: 1, unit: "kJ", answer: "Q", decimals: 1,
        text: L3("Suyun sıcaklığını yükseltmek için suya verilmesi gereken ısı kaç kJ'dür? (c<sub>su</sub> = 4,2 kJ/kg·°C)", "How much heat, in kJ, must be given to the water to raise its temperature? (c<sub>water</sub> = 4.2 kJ/kg·°C)", "Wie viel Wärme in kJ muss dem Wasser zugeführt werden, um seine Temperatur zu erhöhen? (c<sub>Wasser</sub> = 4,2 kJ/kg·°C)"),
        solution: L3("Q = m · c · ΔT = {m} · 4,2 · ({T1} − {T0}) = {Q} kJ.", "Q = m · c · ΔT = {m} · 4.2 · ({T1} − {T0}) = {Q} kJ.", "Q = m · c · ΔT = {m} · 4,2 · ({T1} − {T0}) = {Q} kJ.") },
      { kind: "number", points: 2, unit: "%", answer: "eA", decimals: 1,
        partial: [{ points: 1, text: L3("Isıtıcının A kabı için verdiği enerjiyi E = P · t (t saniyeye çevrilerek) hesaplar.", "Calculates the energy supplied by the heater for vessel A as E = P · t (t converted to seconds).", "Berechnet die von der Heizung für Gefäß A gelieferte Energie als E = P · t (t in Sekunden).") }],
        text: L3("A kabındaki ısıtmanın verimi yüzde kaçtır? (Verim = suyun aldığı ısı / ısıtıcının verdiği enerji)", "What is the efficiency of heating in vessel A, in percent? (Efficiency = heat absorbed by the water / energy supplied by the heater)", "Wie groß ist der Wirkungsgrad der Erwärmung in Gefäß A in Prozent? (Wirkungsgrad = vom Wasser aufgenommene Wärme / von der Heizung gelieferte Energie)"),
        solution: L3("E = P · t = {P} · {=tA*60:0} = {=P*tA*60/1000:1} kJ. Verim = Q / E = {Q} / {=P*tA*60/1000:1} = %{eA}.", "E = P · t = {P} · {=tA*60:0} = {=P*tA*60/1000:1} kJ. Efficiency = Q / E = {Q} / {=P*tA*60/1000:1} = {eA} %.", "E = P · t = {P} · {=tA*60:0} = {=P*tA*60/1000:1} kJ. Wirkungsgrad = Q / E = {Q} / {=P*tA*60/1000:1} = {eA} %.") },
      { kind: "number", points: 2, unit: "%", answer: "eB", decimals: 1,
        partial: [{ points: 1, text: L3("Isıtıcının B kabı için verdiği enerjiyi E = P · t ile hesaplar.", "Calculates the energy supplied for vessel B as E = P · t.", "Berechnet die für Gefäß B gelieferte Energie als E = P · t.") }],
        text: L3("B kabındaki ısıtmanın verimi yüzde kaçtır?", "What is the efficiency of heating in vessel B, in percent?", "Wie groß ist der Wirkungsgrad der Erwärmung in Gefäß B in Prozent?"),
        solution: L3("E = {P} · {=tB*60:0} = {=P*tB*60/1000:1} kJ. Verim = {Q} / {=P*tB*60/1000:1} = %{eB}.", "E = {P} · {=tB*60:0} = {=P*tB*60/1000:1} kJ. Efficiency = {Q} / {=P*tB*60/1000:1} = {eB} %.", "E = {P} · {=tB*60:0} = {=P*tB*60/1000:1} kJ. Wirkungsgrad = {Q} / {=P*tB*60/1000:1} = {eB} %.") },
      { kind: "text", points: 2,
        text: L3("B kabında süre neden daha kısa çıkmıştır? Isının hangi yollarla kaybolduğunu ve yalıtımın bu yolları nasıl azalttığını açıklayınız.", "Why is the time shorter for vessel B? Explain by which routes heat is lost and how insulation reduces them.", "Warum ist die Zeit bei Gefäß B kürzer? Erkläre, auf welchen Wegen Wärme verloren geht und wie die Isolierung diese verringert."),
        model: L3("Isıtılan su, çevreye iletim (kabın duvarından), konveksiyon (kap üstündeki hava akımı) ve ışıma yoluyla ısı kaybeder. Yalıtım, ısıyı kötü ileten bir katman koyarak bu kaybı azaltır; ısıtıcının verdiği enerjinin daha büyük kısmı suda kalır. Kayıp az olduğu için aynı ısıtmayı yapmak için daha kısa süre yeterli olur ve verim artar.", "The heated water loses heat to the surroundings by conduction (through the vessel wall), convection (air currents above the vessel) and radiation. Insulation adds a poorly conducting layer that reduces this loss, so a larger share of the heater's energy stays in the water. With less loss the same heating takes less time and the efficiency is higher.", "Das erwärmte Wasser verliert Wärme an die Umgebung durch Wärmeleitung (durch die Gefäßwand), Konvektion (Luftströmung über dem Gefäß) und Strahlung. Die Isolierung bringt eine schlecht leitende Schicht an, die diesen Verlust verringert, sodass ein größerer Teil der Heizenergie im Wasser bleibt. Bei weniger Verlust dauert dieselbe Erwärmung kürzer und der Wirkungsgrad ist höher."),
        rubric: [
          { points: 1, text: L3("Isı kaybının en az bir yolunu (iletim, konveksiyon, ışıma) belirtir.", "Names at least one route of heat loss (conduction, convection, radiation).", "Nennt mindestens einen Verlustweg (Leitung, Konvektion, Strahlung).") },
          { points: 1, text: L3("Yalıtımın kaybı azalttığını, bu yüzden verimin arttığını ve sürenin kısaldığını yazar.", "Writes that insulation reduces the loss, so efficiency rises and the time shortens.", "Schreibt, dass die Isolierung den Verlust verringert, daher steigt der Wirkungsgrad und die Zeit sinkt.") },
        ] },
    ],
    scenarios: [
      { // k1 çaydanlık
        vars: yv([1, 1.5, 1.2, 1, 1.5], [20, 15, 25, 20, 18], [100, 100, 100, 95, 100], [2000, 2200, 1800, 2000, 2400], [4, 6, 5, 4, 5], [3, 4.5, 4, 3, 4]),
        figure: (v, f) => yalFig(f, v, { kap: "fincan", kaynak: "plaka", yok: ["tek cidarlı", "single wall", "einwandig"], yal: ["çift cidarlı", "double wall", "doppelwandig"] }),
        text: X((w) => w("Aynı güçte iki elektrikli çaydanlık, her biri {m} kg suyu {T0} °C'den {T1} °C'ye ısıtıyor. A çaydanlığı yalıtımsız, B çaydanlığı çift cidarlıdır; ısıtma süreleri şekilde verilmiştir. Isıtıcı gücü her ikisinde {P} W'dır. Aşağıdaki soruları cevaplayınız.",
          "Two electric kettles of the same power each heat {m} kg of water from {T0} °C to {T1} °C. Kettle A is uninsulated, kettle B is double-walled; the heating times are shown. The heater power is {P} W in both. Answer the questions.",
          "Zwei Wasserkocher gleicher Leistung erwärmen je {m} kg Wasser von {T0} °C auf {T1} °C. Kocher A ist nicht isoliert, Kocher B doppelwandig; die Heizzeiten sind angegeben. Die Heizleistung beträgt bei beiden {P} W. Beantworte die Fragen.")),
      },
      { // k2 laboratuvar: beher ve köpük sarılı beher
        vars: yv([0.2, 0.3, 0.25, 0.4, 0.5], [20, 22, 18, 20, 25], [60, 60, 55, 65, 70], [150, 200, 150, 250, 300], [6, 6.5, 7.5, 8, 9], [4.5, 4.5, 5, 5.5, 6]),
        figure: (v, f) => yalFig(f, v, { kap: "beher", kaynak: "plaka", yok: ["açık beher", "bare beaker", "Becher frei"], yal: ["köpüklü beher", "foam beaker", "Becher + Schaum"] }),
        text: X((w) => w("Bir laboratuvarda iki özdeş beherde {m} kg su, {P} W'lık özdeş ısıtıcı plakalarla {T0} °C'den {T1} °C'ye ısıtılıyor. A beheri açıktır, B beheri köpük levhayla sarılmıştır; süreler şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "In a laboratory, {m} kg of water in each of two identical beakers is heated from {T0} °C to {T1} °C by identical {P} W hot plates. Beaker A is bare, beaker B is wrapped in a foam sheet; the times are shown. Answer the questions.",
          "In einem Labor werden in zwei gleichen Bechergläsern je {m} kg Wasser mit gleichen {P}-W-Heizplatten von {T0} °C auf {T1} °C erwärmt. Becherglas A ist frei, Becherglas B ist mit einer Schaumstoffplatte umwickelt; die Zeiten sind angegeben. Beantworte die Fragen.")),
      },
      { // k3 boyler
        vars: yv([80, 100, 120, 80, 150], [15, 12, 15, 18, 10], [55, 60, 55, 60, 55], [3000, 3500, 4000, 3000, 4500], [99.5, 137, 107.5, 109, 142], [81, 106.5, 89.5, 87, 113]),
        figure: (v, f) => yalFig(f, v, { kap: "kalorimetre", kaynak: "plaka", yok: ["yalıtımsız depo", "uninsulated tank", "Tank ohne Dämmung"], yal: ["yalıtımlı depo", "insulated tank", "gedämmter Tank"] }),
        text: X((w) => w("İki evde, aynı {P} W'lık elektrikli ısıtıcı bulunan birer su deposuna {m} kg su dolduruluyor ve {T0} °C'den {T1} °C'ye ısıtılıyor. A evindeki depo yalıtımsız, B evindeki depo yalıtımlıdır; süreler şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "In two houses, a water tank with the same {P} W electric heater is filled with {m} kg of water and heated from {T0} °C to {T1} °C. The tank in house A is uninsulated, the one in house B is insulated; the times are shown. Answer the questions.",
          "In zwei Häusern wird je ein Wassertank mit demselben {P}-W-Elektroheizer mit {m} kg Wasser gefüllt und von {T0} °C auf {T1} °C erwärmt. Der Tank in Haus A ist nicht gedämmt, der in Haus B ist gedämmt; die Zeiten sind angegeben. Beantworte die Fragen.")),
      },
      { // k4 akvaryum
        vars: yv([40, 60, 80, 100, 50], [20, 18, 22, 20, 19], [26, 26, 27, 27, 25], [100, 150, 200, 200, 100], [240, 339.5, 194.5, 360.5, 280], [186.5, 254.5, 152, 272, 226]),
        figure: (v, f) => yalFig(f, v, { kap: "kalorimetre", kaynak: "daldirma", kapakB: true, yok: ["açık akvaryum", "open aquarium", "offenes Aquarium"], yal: ["kapaklı akvaryum", "covered aquarium", "Aquarium mit Deckel"] }),
        text: X((w) => w("İki akvaryumun her birinde {m} kg su, {P} W'lık özdeş daldırma ısıtıcılarla {T0} °C'den {T1} °C'ye ısıtılıyor. A akvaryumu açıktır, B akvaryumunun üstü yalıtımlı bir kapakla kapatılmıştır; süreler şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "In each of two aquariums {m} kg of water is heated from {T0} °C to {T1} °C by identical {P} W immersion heaters. Aquarium A is open, aquarium B is covered with an insulating lid; the times are shown. Answer the questions.",
          "In zwei Aquarien werden je {m} kg Wasser mit gleichen {P}-W-Tauchsiedern von {T0} °C auf {T1} °C erwärmt. Aquarium A ist offen, Aquarium B ist mit einem isolierenden Deckel abgedeckt; die Zeiten sind angegeben. Beantworte die Fragen.")),
      },
      { // k5 tencere ocak
        vars: yv([2, 3, 2.5, 2, 3], [20, 18, 22, 20, 25], [90, 95, 92, 90, 95], [1500, 2000, 1800, 1500, 2000], [14.5, 16, 14, 12.5, 16], [8.5, 11, 8.5, 8, 10]),
        figure: (v, f) => yalFig(f, v, { kap: "tencere", kaynak: "ocak", kapakB: true, yok: ["kapaksız tencere", "pot without lid", "Topf ohne Deckel"], yal: ["kapaklı tencere", "pot with lid", "Topf mit Deckel"] }),
        text: X((w) => w("Aynı {P} W'lık iki ocak gözünde iki özdeş tencerede {m} kg su {T0} °C'den {T1} °C'ye ısıtılıyor. A tenceresi kapaksız, B tenceresi kapaklıdır; süreler şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "On two hobs of the same {P} W, {m} kg of water in two identical pots is heated from {T0} °C to {T1} °C. Pot A has no lid, pot B has a lid; the times are shown. Answer the questions.",
          "Auf zwei Herdplatten mit je {P} W werden in zwei gleichen Töpfen {m} kg Wasser von {T0} °C auf {T1} °C erwärmt. Topf A hat keinen Deckel, Topf B hat einen Deckel; die Zeiten sind angegeben. Beantworte die Fragen.")),
      },
    ],
  });
})();
