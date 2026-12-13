// FİZİK · elektrik (10) — aile44 açık uçlu kalıpları (K14 parti 41, issue #87, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır; piller ve ampuller ideal (iç direnç yok, ampul sabit dirençli).
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile44.js) yeniden hesaplar.
//   ampul-devre-guc : beş farklı devre düzeninde eşdeğer direnç, akım, bir ampulün gücü ve parlaklık değişimi
//   pil-grubu-sure  : seri/paralel/ters bağlı pil gruplarında emk, akım ve ampulün yanma süresi
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));
  const SEC3 = [L3("Artar.", "It increases.", "Sie steigt."), L3("Azalır.", "It decreases.", "Sie sinkt."), L3("Değişmez.", "It does not change.", "Sie bleibt gleich.")];

  // ---- şekil: devre düzenleri ----
  const lab = (f, ad, deger) => ad + " = " + f.$(deger) + " Ω";
  function devre(f, v, k) {
    const s = f.svg(340, 194), V = f.$("V") + " V";
    const pil = (x1, x2) => f.battery(x1, 150, x2, 150, V);
    if (k === 1) { // seri
      s.add(f.devreTel([[110, 150], [40, 150], [40, 44], [300, 44], [300, 150], [190, 150]]), pil(110, 190),
        f.ampul(110, 44, 13), f.ampul(230, 44, 13), f.text(110, 22, lab(f, "K", "Rk")), f.text(230, 22, lab(f, "L", "Rl")));
    } else if (k === 2) { // paralel
      s.add(f.devreTel([[70, 150], [40, 150], [40, 44], [300, 44], [300, 150], [150, 150]]), pil(70, 150),
        f.line(180, 44, 180, 150), f.line(240, 44, 240, 150), f.dot(180, 44), f.dot(240, 44), f.dot(180, 150), f.dot(240, 150),
        f.ampul(180, 97, 13), f.ampul(240, 97, 13), f.text(160, 70, "K", { halo: true, a: "end" }), f.text(260, 70, "L", { halo: true, a: "start" }),
        f.text(160, 97, f.$("Rk") + " Ω", { a: "end", halo: true }), f.text(260, 97, f.$("Rl") + " Ω", { a: "start", halo: true }));
    } else if (k === 3) { // seri M + (K ∥ L)
      s.add(f.devreTel([[70, 150], [40, 150], [40, 44], [300, 44], [300, 150], [150, 150]]), pil(70, 150), f.ampul(100, 44, 13), f.text(100, 22, lab(f, "M", "Rm")),
        f.line(180, 44, 180, 150), f.line(235, 44, 235, 150), f.dot(180, 44), f.dot(235, 44), f.dot(180, 150), f.dot(235, 150),
        f.ampul(180, 97, 13), f.ampul(235, 97, 13), f.text(160, 70, "K", { halo: true, a: "end" }), f.text(253, 70, "L", { halo: true, a: "start" }),
        f.text(160, 97, f.$("Rk") + " Ω", { a: "end", halo: true }), f.text(253, 97, f.$("Rl") + " Ω", { a: "start", halo: true }));
    } else if (k === 4) { // ampul + reosta
      s.add(f.devreTel([[110, 150], [40, 150], [40, 44], [300, 44], [300, 150], [190, 150]]), pil(110, 190),
        f.ampul(100, 44, 13), f.text(100, 22, lab(f, "K", "Rk")), f.reosta(170, 270, 44, ""), f.text(220, 72, FC(f, "reosta", "rheostat", "Rheostat") + " = " + f.$("Rr") + " Ω", { halo: true }));
    } else { // iki seri kol paralel
      s.add(f.devreTel([[60, 40], [60, 150], [110, 150]]), f.battery(110, 150, 190, 150, V), f.devreTel([[190, 150], [280, 150], [280, 40]]),
        f.line(60, 40, 280, 40), f.line(60, 92, 280, 92), f.dot(60, 92), f.dot(280, 92),
        f.ampul(130, 40, 13), f.ampul(220, 40, 13), f.ampul(130, 92, 13), f.ampul(220, 92, 13),
        f.text(130, 20, lab(f, "K", "Rk")), f.text(220, 20, lab(f, "L", "Rl")), f.text(130, 72, lab(f, "M", "Rm")), f.text(220, 72, lab(f, "N", "Rn")));
    }
    return s;
  }

  // ======================= ampul-devre-guc =======================
  QB.add({
    id: "yazili-elektrik-ampul-devre-akim-guc-parlaklik", subject: "fizik", topic: "elektrik", grade: 10, level: 3,
    aile: "elektrik-ampul-devre", type: "yazili", outcome: "FİZ.10.3.4",
    parts: [
      { kind: "number", points: 2, unit: U("Ω"), answer: "Re", decimals: 2,
        partial: [{ points: 1, text: L3("Seri ve paralel kısımları ayırt edip uygun eşdeğer direnç bağıntısını yazar.", "Distinguishes the series and parallel parts and writes the right equivalent-resistance relation.", "Unterscheidet Reihen- und Parallelteile und schreibt die passende Ersatzwiderstandsformel.") }],
        text: L3("Devrenin eşdeğer direnci kaç Ω'dur?", "What is the equivalent resistance of the circuit, in Ω?", "Wie groß ist der Ersatzwiderstand der Schaltung, in Ω?"),
        solution: K5(["Seri: R_eş = {Rk} + {Rl} = {Re} Ω.", "Paralel: 1/R_eş = 1/{Rk} + 1/{Rl}; R_eş = {Re} Ω.", "K ve L paralel: R_p = {=Rk*Rl/(Rk+Rl):2} Ω; M ile seri: R_eş = {Rm} + {=Rk*Rl/(Rk+Rl):2} = {Re} Ω.", "Seri: R_eş = {Rk} + {Rr} = {Re} Ω.", "Üst kol {=Rk+Rl:1} Ω, alt kol {=Rm+Rn:1} Ω; paralel: R_eş = ({=Rk+Rl:1} · {=Rm+Rn:1}) / ({=Rk+Rl+Rm+Rn:1}) = {Re} Ω."],
          ["Series: R_eq = {Rk} + {Rl} = {Re} Ω.", "Parallel: 1/R_eq = 1/{Rk} + 1/{Rl}; R_eq = {Re} Ω.", "K and L in parallel: R_p = {=Rk*Rl/(Rk+Rl):2} Ω; in series with M: R_eq = {Rm} + {=Rk*Rl/(Rk+Rl):2} = {Re} Ω.", "Series: R_eq = {Rk} + {Rr} = {Re} Ω.", "Upper branch {=Rk+Rl:1} Ω, lower branch {=Rm+Rn:1} Ω; parallel: R_eq = ({=Rk+Rl:1} · {=Rm+Rn:1}) / ({=Rk+Rl+Rm+Rn:1}) = {Re} Ω."],
          ["Reihe: R_ers = {Rk} + {Rl} = {Re} Ω.", "Parallel: 1/R_ers = 1/{Rk} + 1/{Rl}; R_ers = {Re} Ω.", "K und L parallel: R_p = {=Rk*Rl/(Rk+Rl):2} Ω; in Reihe mit M: R_ers = {Rm} + {=Rk*Rl/(Rk+Rl):2} = {Re} Ω.", "Reihe: R_ers = {Rk} + {Rr} = {Re} Ω.", "Oberer Zweig {=Rk+Rl:1} Ω, unterer Zweig {=Rm+Rn:1} Ω; parallel: R_ers = ({=Rk+Rl:1} · {=Rm+Rn:1}) / ({=Rk+Rl+Rm+Rn:1}) = {Re} Ω."]) },
      { kind: "number", points: 2, unit: U("A"), answer: "I", decimals: 2,
        partial: [{ points: 1, text: L3("Ohm yasasını ana koldaki akım için I = V / R_eş olarak uygular.", "Applies Ohm's law to the main-branch current as I = V / R_eq.", "Wendet das Ohmsche Gesetz auf den Hauptstrom an: I = V / R_ers.") }],
        text: L3("Üretecin devreye verdiği toplam akım kaç A'dır?", "What is the total current the source delivers to the circuit, in A?", "Wie groß ist der Gesamtstrom, den die Quelle liefert, in A?"),
        solution: L3("I = V / R_eş = {V} / {Re} = {I} A.", "I = V / R_eq = {V} / {Re} = {I} A.", "I = V / R_ers = {V} / {Re} = {I} A.") },
      { kind: "number", points: 3, unit: U("W"), answer: "Pk", decimals: 2,
        partial: [{ points: 1, text: L3("K ampulünün uçları arasındaki gerilimi ya da içinden geçen akımı bulur.", "Finds the voltage across lamp K or the current through it.", "Bestimmt die Spannung an Lampe K oder den Strom durch sie.") }, { points: 1, text: L3("Gücü P = V²/R ya da P = I²R ile hesaplar.", "Calculates the power with P = V²/R or P = I²R.", "Berechnet die Leistung mit P = V²/R oder P = I²R.") }],
        text: L3("K ampulünün gücü kaç W'tır?", "What is the power of lamp K, in W?", "Wie groß ist die Leistung der Lampe K, in W?"),
        solution: K5(["K ve L seri: aynı akım I = {I} A. P_K = I² · R_K = {I}² · {Rk} = {Pk} W.", "K, üreteç gerilimine doğrudan bağlı: V_K = {V} V. P_K = V² / R_K = {V}² / {Rk} = {Pk} W.", "Paralel kolun gerilimi V_p = I · R_p = {I} · {=Rk*Rl/(Rk+Rl):2} = {=I*Rk*Rl/(Rk+Rl):2} V. P_K = V_p² / R_K = {Pk} W.", "Seri: K'den geçen akım I = {I} A. P_K = I² · R_K = {I}² · {Rk} = {Pk} W.", "K'nin bulunduğu kolun akımı I_1 = V / ({=Rk+Rl:1}) = {=V/(Rk+Rl):2} A. P_K = I_1² · R_K = {Pk} W."],
          ["K and L in series: same current I = {I} A. P_K = I² · R_K = {I}² · {Rk} = {Pk} W.", "K is connected directly to the source voltage: V_K = {V} V. P_K = V² / R_K = {V}² / {Rk} = {Pk} W.", "Voltage across the parallel part V_p = I · R_p = {I} · {=Rk*Rl/(Rk+Rl):2} = {=I*Rk*Rl/(Rk+Rl):2} V. P_K = V_p² / R_K = {Pk} W.", "Series: current through K is I = {I} A. P_K = I² · R_K = {I}² · {Rk} = {Pk} W.", "Current in the branch with K: I_1 = V / ({=Rk+Rl:1}) = {=V/(Rk+Rl):2} A. P_K = I_1² · R_K = {Pk} W."],
          ["K und L in Reihe: gleicher Strom I = {I} A. P_K = I² · R_K = {I}² · {Rk} = {Pk} W.", "K liegt direkt an der Quellenspannung: V_K = {V} V. P_K = V² / R_K = {V}² / {Rk} = {Pk} W.", "Spannung am Parallelteil V_p = I · R_p = {I} · {=Rk*Rl/(Rk+Rl):2} = {=I*Rk*Rl/(Rk+Rl):2} V. P_K = V_p² / R_K = {Pk} W.", "Reihe: Strom durch K ist I = {I} A. P_K = I² · R_K = {I}² · {Rk} = {Pk} W.", "Strom im Zweig mit K: I_1 = V / ({=Rk+Rl:1}) = {=V/(Rk+Rl):2} A. P_K = I_1² · R_K = {Pk} W."]) },
      { kind: "select", points: 1,
        text: K5(["L lambasının uçları bir iletken telle birleştirilirse (kısa devre) K'nin parlaklığı nasıl değişir?", "L lambası devreden çıkarılırsa K'nin parlaklığı nasıl değişir?", "L lambası devreden çıkarılırsa K'nin parlaklığı nasıl değişir?", "Reostanın direnci artırılırsa K'nin parlaklığı nasıl değişir?", "N lambası devreden çıkarılırsa K'nin parlaklığı nasıl değişir?"],
          ["How does the brightness of K change if the ends of lamp L are joined by a conducting wire (short circuit)?", "How does the brightness of K change if lamp L is removed from the circuit?", "How does the brightness of K change if lamp L is removed from the circuit?", "How does the brightness of K change if the resistance of the rheostat is increased?", "How does the brightness of K change if lamp N is removed from the circuit?"],
          ["Wie ändert sich die Helligkeit von K, wenn die Enden der Lampe L durch einen Leiter verbunden werden (Kurzschluss)?", "Wie ändert sich die Helligkeit von K, wenn Lampe L aus dem Stromkreis entfernt wird?", "Wie ändert sich die Helligkeit von K, wenn Lampe L aus dem Stromkreis entfernt wird?", "Wie ändert sich die Helligkeit von K, wenn der Widerstand des Rheostaten erhöht wird?", "Wie ändert sich die Helligkeit von K, wenn Lampe N aus dem Stromkreis entfernt wird?"]),
        options: SEC3, answer: "par",
        solution: K5(["L kısa devre olunca devrenin direnci azalır, akım artar; K'nin gerilimi {V} V'a çıkar: parlaklığı artar.", "K, üreteç gerilimine doğrudan bağlıdır; L'nin çıkarılması K'nin gerilimini ve akımını değiştirmez: parlaklığı değişmez.", "L çıkarılınca K'ye paralel kol kalkar; M ile K seri kalır, K'nin gerilimi paralel durumdakinden büyük olur: parlaklığı artar.", "Reosta direnci artınca toplam direnç artar, akım azalır; P_K = I² R_K azalır: parlaklığı azalır.", "K ve L'nin bulunduğu kol, diğer koldan bağımsız olarak {V} V gerilim alır; K'nin akımı değişmez: parlaklığı değişmez."],
          ["Shorting L lowers the circuit resistance and raises the current; K gets the full {V} V: it becomes brighter.", "K is connected directly to the source voltage; removing L changes neither K's voltage nor its current: the brightness does not change.", "Removing L removes the branch parallel to K; K stays in series with M and gets a larger voltage than before: it becomes brighter.", "A larger rheostat resistance raises the total resistance and lowers the current; P_K = I² R_K decreases: it gets dimmer.", "The branch with K and L receives the full {V} V independently of the other branch; K's current does not change: the brightness does not change."],
          ["Der Kurzschluss von L senkt den Widerstand und erhöht den Strom; K erhält die volle Spannung {V} V: es wird heller.", "K liegt direkt an der Quellenspannung; das Entfernen von L ändert weder Spannung noch Strom von K: die Helligkeit bleibt gleich.", "Nach dem Entfernen von L fällt der zu K parallele Zweig weg; K bleibt in Reihe mit M und erhält eine größere Spannung als zuvor: es wird heller.", "Ein größerer Rheostatwiderstand erhöht den Gesamtwiderstand und senkt den Strom; P_K = I² R_K sinkt: es wird dunkler.", "Der Zweig mit K und L erhält unabhängig vom anderen Zweig die volle Spannung {V} V; K's Strom ändert sich nicht: die Helligkeit bleibt gleich."]) },
    ],
    scenarios: [
      { // k1 iki ampul seri
        vars: { V: { values: [12, 18, 24] }, Rk: { values: [4, 6, 8] }, Rl: { values: [2, 4, 6, 12] }, Rm: 0, Rn: 0, Rr: 0, Re: "Rk + Rl", I: "V / Re", Pk: "I * I * Rk", par: 1 },
        where: [isInt("V / (Rk + Rl)")],
        figure: (v, f) => devre(f, v, 1),
        text: X((w) => w("Bir bisiklet far düzeneğinde K ve L ampulleri, iç direnci önemsenmeyen {V} V'luk bir aküye art arda (seri) bağlanmıştır; ampullerin dirençleri sabittir.", "In a bicycle lighting set, lamps K and L are connected one after the other (in series) to a {V} V battery of negligible internal resistance; the lamp resistances are constant.", "In einer Fahrradbeleuchtung sind die Lampen K und L hintereinander (in Reihe) an eine {V}-V-Batterie mit vernachlässigbarem Innenwiderstand angeschlossen; die Lampenwiderstände sind konstant.")),
      },
      { // k2 iki ampul paralel
        vars: { V: { values: [6, 12, 24] }, Rk: { values: [3, 4, 6, 12] }, Rl: { values: [3, 4, 6, 12] }, Rm: 0, Rn: 0, Rr: 0, Re: "Rk * Rl / (Rk + Rl)", I: "V / Rk + V / Rl", Pk: "V * V / Rk", par: 3 },
        where: [isInt("V / Rk"), isInt("V / Rl")],
        figure: (v, f) => devre(f, v, 2),
        text: X((w) => w("Okul laboratuvarındaki {V} V'luk bir güç kaynağına (iç direnci önemsenmez) K ve L ampulleri ayrı kollardan, birbirine paralel bağlanmıştır; ampullerin dirençleri sabittir.", "A {V} V power supply in a school lab (internal resistance negligible) feeds lamps K and L through separate branches connected in parallel; the lamp resistances are constant.", "An einem {V}-V-Netzgerät im Schullabor (Innenwiderstand vernachlässigbar) liegen die Lampen K und L in getrennten, parallelen Zweigen; die Lampenwiderstände sind konstant.")),
      },
      { // k3 M seri, K ∥ L
        vars: { V: { values: [12, 24] }, Rk: { values: [3, 6, 12] }, Rl: { values: [6, 12] }, Rm: { values: [2, 4, 6] }, Rn: 0, Rr: 0, Re: "Rm + Rk * Rl / (Rk + Rl)", I: "V / Re", Pk: "(I * Rk * Rl / (Rk + Rl)) * (I * Rk * Rl / (Rk + Rl)) / Rk", par: 1 },
        where: [isInt("V / (Rm + Rk * Rl / (Rk + Rl))")],
        figure: (v, f) => devre(f, v, 3),
        text: X((w) => w("Şekildeki devrede iç direnci önemsenmeyen {V} V'luk bir üretece M lambası, birbirine paralel K ve L lambalarıyla seri bağlanmıştır; lambaların dirençleri sabittir.", "In the circuit shown, lamp M is connected in series with the parallel pair of lamps K and L across a {V} V source of negligible internal resistance; the lamp resistances are constant.", "In der gezeigten Schaltung liegt Lampe M in Reihe mit den parallelen Lampen K und L an einer {V}-V-Quelle mit vernachlässigbarem Innenwiderstand; die Lampenwiderstände sind konstant.")),
      },
      { // k4 ampul + reosta
        vars: { V: { values: [6, 12, 18] }, Rk: { values: [4, 6, 12] }, Rr: { values: [2, 6, 12] }, Rl: 0, Rm: 0, Rn: 0, Re: "Rk + Rr", I: "V / Re", Pk: "I * I * Rk", par: 2 },
        where: [isInt("V / (Rk + Rr)")],
        figure: (v, f) => devre(f, v, 4),
        text: X((w) => w("Şekildeki devrede iç direnci önemsenmeyen {V} V'luk bir üretece K lambası ve bir reosta seri bağlanmıştır; reostanın direnci şu an {Rr} Ω'dur.", "In the circuit shown, lamp K and a rheostat are connected in series to a {V} V source of negligible internal resistance; the rheostat currently has a resistance of {Rr} Ω.", "In der gezeigten Schaltung sind Lampe K und ein Rheostat in Reihe an eine {V}-V-Quelle mit vernachlässigbarem Innenwiderstand angeschlossen; der Rheostat hat derzeit {Rr} Ω.")),
      },
      { // k5 iki seri kol paralel
        vars: { V: { values: [12, 24] }, Rk: { values: [1, 2, 3] }, Rl: { values: [2, 3, 4] }, Rm: { values: [2, 4, 6] }, Rn: { values: [2, 3, 6] }, Rr: 0, Re: "(Rk + Rl) * (Rm + Rn) / (Rk + Rl + Rm + Rn)", I: "V / (Rk + Rl) + V / (Rm + Rn)", Pk: "(V / (Rk + Rl)) * (V / (Rk + Rl)) * Rk", par: 3 },
        where: [isInt("V / (Rk + Rl)"), isInt("V / (Rm + Rn)")],
        figure: (v, f) => devre(f, v, 5),
        text: X((w) => w("Şekildeki devrede iç direnci önemsenmeyen {V} V'luk bir üretece iki kol paralel bağlanmıştır: üst kolda K ve L, alt kolda M ve N lambaları seridir; lambaların dirençleri sabittir.", "In the circuit shown, two branches are connected in parallel to a {V} V source of negligible internal resistance: lamps K and L are in series in the upper branch, M and N in series in the lower one; the lamp resistances are constant.", "In der gezeigten Schaltung liegen zwei Zweige parallel an einer {V}-V-Quelle mit vernachlässigbarem Innenwiderstand: im oberen Zweig Lampen K und L in Reihe, im unteren M und N in Reihe; die Lampenwiderstände sind konstant.")),
      },
    ],
  });
})();
