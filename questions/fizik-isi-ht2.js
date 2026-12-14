// FİZİK · ısı (9) — ht2 açık uçlu kalıbı (#165). Soru, metin ve şekiller bu proje için özgündür;
// cevaplar kodla hesaplanır, tools/dogruluk.js bağımsız çözümlerle (tools/solvers-ht2.js) yeniden hesaplar.
//   ht2-genlesme: iki parçanın boyca uzaması ΔL = α·L<sub>0</sub>·ΔT; aralarındaki derzde (boşlukta) kalan boşluk (5 farklı düzenek)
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
})();
