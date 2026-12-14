// FİZİK · tork (12. sınıf Maarif, açık uçlu ×2) — K14 parti 43 (#92), aile46.
//   yazili-tork-kaldirac-uc-yuk : kütlesiz çubukta (tahterevalli, asılı terazi, levye, vinç kolu, kantar) iki yük bir yanda, üçüncü yük dengeyi sağlayan uzaklıkta
//   yazili-tork-iki-kuvvet-aci  : dönme noktası (menteşe/eksen) çevresinde iki kuvvetin torku, τ = F·d·sinθ (kapı, pedal–zincir, döner platform, anahtar, el çıkrığı)
// Çizimler ölçeklidir (kol uzunlukları px/cm). Cevaplar kodla hesaplanır; tools/solvers-aile46.js tork toplamını vektör çarpımıyla bağımsız doğrular.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const D = Math.PI / 180;
  const nf = (f, x) => f.n(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : 2);

  // ================= 1) kaldıraç üç yük =================
  const TL = "(m1 * d1 + m2 * d2) / 10", XX = "(m1 * d1 + m2 * d2) / m3";
  function kalFig(f, v, tur) {
    const s = f.svg(340, 226), mx = Math.max(v.d1, v.d2, v.x), k = 112 / mx, cx = 170 + (v.d1 + v.d2 > 0 ? 0 : 0);
    const y = [], ld = [{ a: -v.d1 * k, tur, et: nf(f, v.m1) + " kg" }];
    const kol = [{ a: -v.d1 * k, et: "d₁ = " + nf(f, v.d1) + " cm" }];
    if (v.m2 > 0) { ld.push({ a: -v.d2 * k, tur, et: nf(f, v.m2) + " kg" }); kol.push({ a: -v.d2 * k, et: "d₂ = " + nf(f, v.d2) + " cm" }); }
    ld.push({ a: v.x * k, tur, et: nf(f, v.m3) + " kg" }); kol.push({ a: v.x * k, et: "d₃ = ?" });
    s.add(f.kaldirac({ cx, y: 74, sol: mx * k + 18, sag: v.x * k + 18, ad: "O", yukler: ld, kol, kolSira: true }));
    return s;
  }
  QB.add({
    id: "yazili-tork-kaldirac-uc-yuk", subject: "fizik", topic: "tork", grade: 11, level: 2,
    aile: "aile46-tork-kaldirac", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "N·m", answer: TL, decimals: 2,
        text: L3("O dayanak noktasına göre, m₁ ve m₂ yüklerinin ağırlıklarının oluşturduğu toplam torkun büyüklüğünü bulunuz. (g = 10 m/s²; çubuğun kütlesi önemsizdir.)", "Find the magnitude of the total torque about the support O due to the weights of m₁ and m₂. (g = 10 m/s²; the mass of the bar is negligible.)", "Bestimme den Betrag des gesamten Drehmoments der Gewichtskräfte von m₁ und m₂ bezüglich des Stützpunkts O. (g = 10 m/s²; die Masse des Stabes ist vernachlässigbar.)"),
        partial: [{ points: 1, text: L3("Her ağırlığın torkunu τ = m·g·d (cm → m) olarak yazar.", "Writes the torque of each weight as τ = m·g·d (cm → m).", "Schreibt das Drehmoment jeder Gewichtskraft als τ = m·g·d (cm → m).") }],
        solution: L3("τ = (m₁·d₁ + m₂·d₂)·g = ({m1}·{d1} + {m2}·{d2}) kg·cm · 10 m/s² = {=" + TL + ":2} N·m (1 kg·cm·m/s² = 0,01 N·m)", "τ = (m₁·d₁ + m₂·d₂)·g = ({m1}·{d1} + {m2}·{d2}) kg·cm · 10 m/s² = {=" + TL + ":2} N·m (1 kg·cm·m/s² = 0.01 N·m)", "τ = (m₁·d₁ + m₂·d₂)·g = ({m1}·{d1} + {m2}·{d2}) kg·cm · 10 m/s² = {=" + TL + ":2} N·m (1 kg·cm·m/s² = 0,01 N·m)") },
      { kind: "number", points: 3, unit: "cm", answer: XX, decimals: 2,
        text: L3("Çubuğun yatay dengede kalması için m₃ yükü O noktasının sağında, dayanaktan kaç cm uzağa yerleştirilmelidir? (Şekilde m₃'ün konumu ölçekli çizilmiştir ama değeri verilmemiştir.)", "At what distance (in cm) to the right of the support O must the load m₃ be placed for the bar to stay in horizontal equilibrium? (The position of m₃ is drawn to scale in the figure but its value is not given.)", "In welchem Abstand (in cm) rechts vom Stützpunkt O muss die Last m₃ angebracht werden, damit der Stab waagerecht im Gleichgewicht bleibt? (Die Lage von m₃ ist in der Abbildung maßstäblich gezeichnet, ihr Wert ist aber nicht angegeben.)"),
        partial: [{ points: 1, text: L3("Denge koşulu: saat yönündeki torklar toplamı = ters yöndeki torklar toplamı.", "Equilibrium condition: sum of clockwise torques = sum of counter-clockwise torques.", "Gleichgewichtsbedingung: Summe der Drehmomente im Uhrzeigersinn = Summe gegen den Uhrzeigersinn.") }, { points: 1, text: L3("m₃·g·d₃ = (m₁·d₁ + m₂·d₂)·g denkleminden d₃'ü çözer.", "Solves d₃ from m₃·g·d₃ = (m₁·d₁ + m₂·d₂)·g.", "Löst d₃ aus m₃·g·d₃ = (m₁·d₁ + m₂·d₂)·g.") }],
        solution: L3("m₃·d₃ = m₁·d₁ + m₂·d₂ → d₃ = ({m1}·{d1} + {m2}·{d2}) / {m3} = {=" + XX + ":2} cm", "m₃·d₃ = m₁·d₁ + m₂·d₂ → d₃ = ({m1}·{d1} + {m2}·{d2}) / {m3} = {=" + XX + ":2} cm", "m₃·d₃ = m₁·d₁ + m₂·d₂ → d₃ = ({m1}·{d1} + {m2}·{d2}) / {m3} = {=" + XX + ":2} cm") },
      { kind: "number", points: 3, unit: "N", answer: "(m1 + m2 + m3) * 10", decimals: 1,
        text: L3("Denge durumunda dayanağın çubuğa uyguladığı tepki kuvvetinin büyüklüğünü bulunuz.", "Find the magnitude of the reaction force that the support exerts on the bar in equilibrium.", "Bestimme den Betrag der Stützkraft, die der Stützpunkt im Gleichgewicht auf den Stab ausübt."),
        partial: [{ points: 1, text: L3("Düşey kuvvet dengesini yazar: N = toplam ağırlık.", "Writes the vertical force balance: N = total weight.", "Schreibt das vertikale Kräftegleichgewicht: N = Gesamtgewicht.") }, { points: 1, text: L3("Üç yükün kütlelerini toplayarak g ile çarpar.", "Adds the three masses and multiplies by g.", "Addiert die drei Massen und multipliziert mit g.") }],
        solution: L3("N = (m₁ + m₂ + m₃)·g = ({m1} + {m2} + {m3}) · 10 = {=(m1+m2+m3)*10:1} N", "N = (m₁ + m₂ + m₃)·g = ({m1} + {m2} + {m3}) · 10 = {=(m1+m2+m3)*10:1} N", "N = (m₁ + m₂ + m₃)·g = ({m1} + {m2} + {m3}) · 10 = {=(m1+m2+m3)*10:1} N") },
      { kind: "text",
        text: L3("m₃ yükü dayanaktan, bulduğunuz uzaklığın yarısı kadar yakına konsaydı çubuk hangi yöne döner? Torkları karşılaştırarak ve kendi sayılarınızla açıklayınız.", "If the load m₃ were placed at half the distance you found from the support, which way would the bar rotate? Explain by comparing torques, with your own numbers.", "Wohin würde sich der Stab drehen, wenn die Last m₃ nur halb so weit vom Stützpunkt entfernt wäre wie von dir berechnet? Erkläre durch Vergleich der Drehmomente mit deinen eigenen Zahlen."),
        model: L3("Sağ taraftaki tork m₃·g·d₃ ile orantılıdır; mesafe yarıya inince sağ tork {=m3*" + XX + "/10:2} N·m'den {=m3*" + XX + "/20:2} N·m'ye düşer, sol tork ise {=" + TL + ":2} N·m olarak aynı kalır. Net tork sol taraftan yana olduğundan çubuk, m₁ ve m₂ yüklerinin bulunduğu (sol) uç aşağı inecek biçimde döner. Dayanak noktasına göre toplam tork sıfır olmadığı için denge bozulur.", "The torque on the right is proportional to m₃·g·d₃; when the distance is halved it drops from {=m3*" + XX + "/10:2} N·m to {=m3*" + XX + "/20:2} N·m, while the left torque stays at {=" + TL + ":2} N·m. The net torque is on the left side, so the bar rotates with the left end (carrying m₁ and m₂) going down. The total torque about the support is no longer zero, so equilibrium is lost.", "Das Drehmoment rechts ist proportional zu m₃·g·d₃; bei halbem Abstand sinkt es von {=m3*" + XX + "/10:2} N·m auf {=m3*" + XX + "/20:2} N·m, während das linke Drehmoment bei {=" + TL + ":2} N·m bleibt. Das Nettodrehmoment liegt auf der linken Seite, der Stab dreht sich also so, dass das linke Ende (mit m₁ und m₂) nach unten geht. Das Gesamtdrehmoment bezüglich des Stützpunkts ist nicht mehr null, das Gleichgewicht geht verloren."),
        rubric: [
          { points: 1, text: L3("Sağ torkun yeni değerini (yarıya indiğini) hesaplar.", "Computes the new value of the right torque (halved).", "Berechnet den neuen Wert des rechten Drehmoments (halbiert).") },
          { points: 1, text: L3("Sol torkla karşılaştırıp net torkun sol tarafa ait olduğunu belirtir.", "Compares with the left torque and states that the net torque is on the left.", "Vergleicht mit dem linken Drehmoment und nennt, dass das Nettodrehmoment links liegt.") },
          { points: 1, text: L3("Dönme yönünü doğru söyler (sol uç aşağı).", "States the direction of rotation correctly (left end down).", "Nennt die Drehrichtung richtig (linkes Ende nach unten).") },
        ] },
    ],
    scenarios: [
      { // k1 tahterevalli
        vars: { m1: { values: [30, 36] }, m2: { values: [20, 24] }, m3: { values: [60, 70] }, d1: { values: [150, 180] }, d2: { values: [70, 90] }, x: "(m1 * d1 + m2 * d2) / m3" },
        figure: (v, f) => kalFig(f, v, "kisi"),
        text: X((w) => w("Kütlesi önemsiz, ortasından desteklenmiş bir tahterevallide sol tarafta O noktasından {d1} cm uzakta {m1} kg'lık, {d2} cm uzakta {m2} kg'lık iki çocuk oturuyor. Sağ tarafta {m3} kg'lık bir yetişkin oturarak tahterevalliyi yatay dengede tutuyor. Aşağıdaki soruları cevaplayınız.", "On a seesaw of negligible mass supported at its middle, two children of {m1} kg and {m2} kg sit on the left at {d1} cm and {d2} cm from O. An adult of {m3} kg sits on the right and keeps the seesaw in horizontal equilibrium. Answer the following questions.", "Auf einer in der Mitte gestützten Wippe von vernachlässigbarer Masse sitzen links in {d1} cm und {d2} cm Abstand von O zwei Kinder von {m1} kg und {m2} kg. Rechts sitzt ein Erwachsener von {m3} kg und hält die Wippe waagerecht im Gleichgewicht. Beantworte die folgenden Fragen."))
      },
      { // k2 asılı kütleli çubuk terazi
        vars: { m1: { values: [2, 3] }, m2: { values: [1, 2] }, m3: { values: [3, 4] }, d1: { values: [30, 40] }, d2: { values: [10, 20] }, x: "(m1 * d1 + m2 * d2) / m3" },
        figure: (v, f) => kalFig(f, v, "top"),
        text: X((w) => w("Kütlesi önemsiz bir çubuk, laboratuvarda bir destek üzerinde O noktasında dengelenmiştir. Çubuğun sol tarafında O'dan {d1} cm ve {d2} cm uzaktaki noktalara {m1} kg ve {m2} kg'lık iki cisim asılmış, sağ tarafa {m3} kg'lık bir cisim asılarak çubuk yatay tutulmuştur. Aşağıdaki soruları cevaplayınız.", "A bar of negligible mass is balanced at O on a laboratory stand. Objects of {m1} kg and {m2} kg are hung on its left at {d1} cm and {d2} cm from O, and an object of {m3} kg is hung on the right so that the bar stays horizontal. Answer the following questions.", "Ein Stab von vernachlässigbarer Masse ist im Labor auf einem Ständer bei O ausbalanciert. Links hängen in {d1} cm und {d2} cm Abstand von O Körper von {m1} kg und {m2} kg, rechts hängt ein Körper von {m3} kg, sodass der Stab waagerecht bleibt. Beantworte die folgenden Fragen."))
      },
      { // k3 levye ile kaya (tek yük solda: m2 = 0)
        vars: { m1: { values: [180, 200, 240] }, m2: 0, m3: { values: [60, 70, 80] }, d1: { values: [30, 40] }, d2: 0, x: "(m1 * d1 + m2 * d2) / m3" },
        figure: (v, f) => kalFig(f, v, "kutu"),
        text: X((w) => w("Bir işçi, {m1} kg'lık bir kayayı kütlesi önemsiz uzun bir demir levye ile kaldırmaya çalışıyor. Kaya levyenin sol ucuna yakın, dayanak noktası O'dan {d1} cm uzaktadır; kütlesi {m3} kg olan işçi levyenin sağ tarafında durarak levyeyi yatay dengede tutuyor. (İkinci yük yoktur: m₂ = {m2} kg.) Aşağıdaki soruları cevaplayınız.", "A worker tries to lift a {m1} kg rock with a long iron lever of negligible mass. The rock is near the left end, {d1} cm from the pivot O; the worker of mass {m3} kg stands on the right side of the lever, holding it in horizontal equilibrium. (There is no second load: m₂ = {m2} kg.) Answer the following questions.", "Ein Arbeiter versucht, einen {m1} kg schweren Felsen mit einem langen Eisenhebel von vernachlässigbarer Masse anzuheben. Der Felsen liegt nahe dem linken Ende, {d1} cm vom Drehpunkt O entfernt; der Arbeiter mit der Masse {m3} kg steht auf der rechten Seite und hält den Hebel waagerecht im Gleichgewicht. (Es gibt keine zweite Last: m₂ = {m2} kg.) Beantworte die folgenden Fragen."))
      },
      { // k4 vinç kolu ve karşı ağırlık
        vars: { m1: { values: [1000, 1500] }, m2: { values: [200, 300] }, m3: { values: [3000, 4000] }, d1: { values: [600, 800] }, d2: { values: [200, 300] }, x: "(m1 * d1 + m2 * d2) / m3" },
        figure: (v, f) => kalFig(f, v, "top"),
        text: X((w) => w("Bir kule vincinin kütlesi önemsiz yatay kolunda, kule ekseninden (O) {d1} cm uzakta {m1} kg'lık bir yük, {d2} cm uzakta {m2} kg'lık bir makara-kanca düzeneği asılıdır. Karşı kolda {m3} kg'lık sabit bir karşı ağırlık, kolu yatay dengede tutacak noktaya yerleştirilmiştir. Aşağıdaki soruları cevaplayınız.", "On the horizontal arm of a tower crane (negligible mass), a load of {m1} kg hangs {d1} cm from the tower axis (O) and a pulley-hook assembly of {m2} kg hangs {d2} cm from it. On the counter-arm a fixed counterweight of {m3} kg is placed at the point that keeps the arm in horizontal equilibrium. Answer the following questions.", "Am waagerechten Ausleger eines Turmdrehkrans (Masse vernachlässigbar) hängt in {d1} cm Abstand von der Turmachse (O) eine Last von {m1} kg und in {d2} cm Abstand eine Rollen-Haken-Einheit von {m2} kg. Am Gegenausleger ist ein festes Gegengewicht von {m3} kg an der Stelle angebracht, die den Ausleger waagerecht im Gleichgewicht hält. Beantworte die folgenden Fragen."))
      },
      { // k5 kantar
        vars: { m1: { values: [4, 6, 8] }, m2: 0, m3: 1, d1: { values: [8, 10] }, d2: 0, x: "(m1 * d1 + m2 * d2) / m3" },
        figure: (v, f) => kalFig(f, v, "top"),
        text: X((w) => w("Bir kantarda, dayanak noktası O'nun solunda {d1} cm uzakta asılı {m1} kg'lık bir mal bulunmaktadır (kefe ve kancanın kütlesi önemsizdir: m₂ = {m2} kg). Sağ kolda kayan {m3} kg'lık sürgülü ağırlık, kolu yatay dengede tutacak noktaya getirilmiştir. Aşağıdaki soruları cevaplayınız.", "On a steelyard balance, goods of {m1} kg hang {d1} cm to the left of the pivot O (the mass of the pan and hook is negligible: m₂ = {m2} kg). The sliding weight of {m3} kg on the right arm has been moved to the point that keeps the beam horizontal. Answer the following questions.", "An einer Schnellwaage hängt links vom Drehpunkt O in {d1} cm Abstand eine Ware von {m1} kg (die Masse von Schale und Haken ist vernachlässigbar: m₂ = {m2} kg). Das verschiebbare Laufgewicht von {m3} kg am rechten Arm wurde an die Stelle gebracht, die den Balken waagerecht hält. Beantworte die folgenden Fragen."))
      },
    ],
  });

  // ================= 2) iki kuvvet ve açı =================
  const T1 = "F1 * d1 / 100 * sin(th1)", T2 = "F2 * d2 / 100 * sin(th2)";
  // dönme noktası O'dan φ doğrultusunda çubuk; F1 saat yönünün tersi, F2 saat yönü tork üretir; d (cm) ölçekli
  function torFig(f, v, tur, phi) {
    const s = f.svg(340, 190), mx = Math.max(v.d1, v.d2), O = { kapi: [40, 130], pedal: [80, 134], plat: [170, 104], anahtar: [50, 150], cikrik: [80, 134] }[tur];
    const sp = Math.max(Math.sin(phi * D), 0.02), cp = Math.max(Math.cos(phi * D), 0.3);
    const k = tur === "plat" ? 62 / mx : Math.min(200 / mx, (300 - O[0]) / (mx * cp + 0.001), (O[1] - 62) / (mx * sp));
    const u = [Math.cos(phi * D), -Math.sin(phi * D)], P = (d) => [O[0] + u[0] * d * k, O[1] + u[1] * d * k];
    const dir = (th, sg) => [Math.cos((phi + sg * th) * D), -Math.sin((phi + sg * th) * D)];
    const A = 38, tip = (p, w) => [p[0] + w[0] * A, p[1] + w[1] * A];
    const e = P(mx + 6 / k);
    if (tur === "kapi") s.add(f.rect(O[0], O[1] - 4, mx * k + 6, 8, "obj"), f.circle(O[0], O[1], 5, "obj"));
    else if (tur === "pedal") s.add(f.line(O[0], O[1], e[0], e[1], "ln thick"), f.circle(O[0], O[1], v.d2 * k, "thin"), f.circle(O[0], O[1], 5, "obj"), f.rect(e[0] - 8, e[1] - 3, 16, 6, "obj"));
    else if (tur === "plat") s.add(f.circle(O[0], O[1], mx * k + 8, "obj"), f.circle(O[0], O[1], 3, "dot"));
    else if (tur === "anahtar") s.add(f.line(O[0], O[1], e[0], e[1], "ln thick"), f.circle(O[0], O[1], 10, "obj"), f.rect(e[0] - 4, e[1] - 4, 8, 8, "obj"));
    else s.add(f.line(O[0], O[1], e[0], e[1], "ln thick"), f.circle(O[0], O[1], v.d2 * k, "obj"), f.circle(O[0], O[1], 3, "dot"), f.circle(e[0], e[1], 4, "obj"));
    let p1 = P(v.d1), p2 = P(v.d2), w1 = dir(v.th1, 1), w2 = dir(v.th2, -1);
    if (tur === "plat") { // platform: iki çocuk ayrı yarıçaplarda; her kol (yarıçap) O'dan uygulama noktasına çizilir ve d₁/d₂ diye adlandırılır
      const ph2 = phi + 160, u2 = [Math.cos(ph2 * D), -Math.sin(ph2 * D)];
      p2 = [O[0] + u2[0] * v.d2 * k, O[1] + u2[1] * v.d2 * k];
      w2 = [Math.cos((ph2 - v.th2) * D), -Math.sin((ph2 - v.th2) * D)];
      const kolEt = (p, ad, sg) => { const m = [(O[0] + p[0]) / 2, (O[1] + p[1]) / 2], L = Math.hypot(p[0] - O[0], p[1] - O[1]), nn = [-(p[1] - O[1]) / L * sg, (p[0] - O[0]) / L * sg];
        return f.line(O[0], O[1], p[0], p[1], "thin") + f.dot(p[0], p[1], 2.5) + f.text(m[0] + nn[0] * 11, m[1] + nn[1] * 11, ad, { cls: "mut", halo: true }); };
      s.add(kolEt(p1, "d₁", -1), kolEt(p2, "d₂", 1));
    }
    // F1: noktaya doğru gelen ok; F2: noktadan çıkan ok (uç = uygulama noktası)
    // platformda F₂ oku uygulama noktasından başlar (iç noktadaki ok O'ya ve d₂ koluna binmesin)
    const lb1 = tip(p1, [-w1[0], -w1[1]]), lb2 = tur === "plat" ? tip(p2, w2) : tip(p2, [-w2[0], -w2[1]]);
    s.add(f.arrow(...lb1.concat(p1), "acc", 8), tur === "plat" ? f.arrow(...p2.concat(lb2), "acc", 8) : f.arrow(...lb2.concat(p2), "acc", 8));
    if (tur === "plat") { // etiket ok kuyruğunun dışında, platform çemberinin dışına (O'dan uzağa) itilir
      const dis = (q) => { const L = Math.hypot(q[0] - O[0], q[1] - O[1]); return [q[0] + (q[0] - O[0]) / L * 14, q[1] + (q[1] - O[1]) / L * 14 + 4, q[0] >= O[0] ? "start" : "end"]; };
      const a1 = dis(lb1), a2 = dis(lb2);
      s.add(f.text(a1[0], a1[1], "F₁ = " + nf(f, v.F1) + " N", { cls: "b", halo: true, a: a1[2] }), f.text(a2[0], a2[1], "F₂ = " + nf(f, v.F2) + " N", { cls: "b", halo: true, a: a2[2] }));
    } else s.add(f.text(lb1[0], lb1[1] + (lb1[1] < p1[1] ? -9 : 9), "F₁ = " + nf(f, v.F1) + " N", { cls: "b", halo: true }), f.text(lb2[0], lb2[1] + (lb2[1] < p2[1] ? -9 : 9), "F₂ = " + nf(f, v.F2) + " N", { cls: "b", halo: true }));
    s.add(f.dot(O[0], O[1], 3), tur === "anahtar" ? f.text(O[0] - 18, O[1] + 20, "O", { halo: true }) : tur === "plat" ? f.text(O[0] + 2, O[1] + 17, "O", { halo: true }) : f.text(O[0] - 10, O[1] + 14, "O", { halo: true }));
    s.add(f.text(10, 12, "d₁ = " + nf(f, v.d1) + " cm,  d₂ = " + nf(f, v.d2) + " cm", { a: "start", cls: "mut", halo: true }), f.text(10, 28, "θ₁ = " + nf(f, v.th1) + "°,  θ₂ = " + nf(f, v.th2) + "°", { a: "start", cls: "mut", halo: true }));
    return s;
  }
  QB.add({
    id: "yazili-tork-iki-kuvvet-aci", subject: "fizik", topic: "tork", grade: 11, level: 2,
    aile: "aile46-tork-aci", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "N·m", answer: T1, decimals: 2,
        text: L3("F₁ kuvvetinin O noktasına göre torkunun büyüklüğünü bulunuz. (θ₁: kuvvet ile O'dan uygulama noktasına çizilen doğru arasındaki açı.)", "Find the magnitude of the torque of force F₁ about O. (θ₁: the angle between the force and the line from O to the point of application.)", "Bestimme den Betrag des Drehmoments der Kraft F₁ bezüglich O. (θ₁: Winkel zwischen der Kraft und der Geraden von O zum Angriffspunkt.)"),
        partial: [{ points: 1, text: L3("τ = F·d·sinθ bağıntısını yazar (kuvvetin kola dik bileşeni).", "Writes τ = F·d·sinθ (the component of the force perpendicular to the arm).", "Schreibt τ = F·d·sinθ (Komponente der Kraft senkrecht zum Hebelarm).") }],
        solution: L3("τ₁ = F₁·d₁·sinθ₁ = {F1} · {=d1/100:2} · sin {th1}° = {=" + T1 + ":2} N·m (saat yönünün tersi)", "τ₁ = F₁·d₁·sinθ₁ = {F1} · {=d1/100:2} · sin {th1}° = {=" + T1 + ":2} N·m (counter-clockwise)", "τ₁ = F₁·d₁·sinθ₁ = {F1} · {=d1/100:2} · sin {th1}° = {=" + T1 + ":2} N·m (gegen den Uhrzeigersinn)") },
      { kind: "number", points: 2, unit: "N·m", answer: T2, decimals: 2,
        text: L3("F₂ kuvvetinin O noktasına göre torkunun büyüklüğünü bulunuz.", "Find the magnitude of the torque of force F₂ about O.", "Bestimme den Betrag des Drehmoments der Kraft F₂ bezüglich O."),
        partial: [{ points: 1, text: L3("d₂'yi cm'den m'ye çevirip τ = F·d·sinθ kullanır.", "Converts d₂ from cm to m and uses τ = F·d·sinθ.", "Rechnet d₂ von cm in m um und verwendet τ = F·d·sinθ.") }],
        solution: L3("τ₂ = F₂·d₂·sinθ₂ = {F2} · {=d2/100:2} · sin {th2}° = {=" + T2 + ":2} N·m (saat yönü)", "τ₂ = F₂·d₂·sinθ₂ = {F2} · {=d2/100:2} · sin {th2}° = {=" + T2 + ":2} N·m (clockwise)", "τ₂ = F₂·d₂·sinθ₂ = {F2} · {=d2/100:2} · sin {th2}° = {=" + T2 + ":2} N·m (im Uhrzeigersinn)") },
      { kind: "number", points: 3, unit: "N·m", answer: "abs(" + T1 + " - " + T2 + ")", decimals: 2,
        text: L3("O noktasına göre net torkun büyüklüğünü bulunuz. (F₁ saat yönünün tersi, F₂ saat yönü tork oluşturur.)", "Find the magnitude of the net torque about O. (F₁ produces a counter-clockwise torque, F₂ a clockwise one.)", "Bestimme den Betrag des Nettodrehmoments bezüglich O. (F₁ erzeugt ein Drehmoment gegen den Uhrzeigersinn, F₂ eines im Uhrzeigersinn.)"),
        partial: [{ points: 1, text: L3("İki torkun zıt yönlü olduğunu belirtir.", "States that the two torques have opposite senses.", "Nennt, dass die beiden Drehmomente entgegengesetzten Drehsinn haben.") }, { points: 1, text: L3("Torkları işaretli toplayıp büyüklüğü alır.", "Adds the torques with signs and takes the magnitude.", "Addiert die Drehmomente vorzeichenrichtig und bildet den Betrag.") }],
        solution: L3("τ_net = τ₁ − τ₂ = {=" + T1 + ":2} − {=" + T2 + ":2} = {=" + T1 + "-" + T2 + ":2} N·m → büyüklük {=abs(" + T1 + "-" + T2 + "):2} N·m", "τ_net = τ₁ − τ₂ = {=" + T1 + ":2} − {=" + T2 + ":2} = {=" + T1 + "-" + T2 + ":2} N·m → magnitude {=abs(" + T1 + "-" + T2 + "):2} N·m", "τ_net = τ₁ − τ₂ = {=" + T1 + ":2} − {=" + T2 + ":2} = {=" + T1 + "-" + T2 + ":2} N·m → Betrag {=abs(" + T1 + "-" + T2 + "):2} N·m") },
      { kind: "text",
        text: L3("Sistemin hangi yöne dönmeye başlayacağını belirtiniz. Ayrıca F₁ kuvveti aynı noktada kola dik (θ₁ = 90°) uygulansaydı, tork kaç katına çıkardı? Nedenini açıklayınız.", "State which way the system would start to rotate. Also, by what factor would the torque change if F₁ were applied at the same point perpendicular to the arm (θ₁ = 90°)? Explain why.", "Gib an, in welche Richtung sich das System zu drehen beginnt. Um welchen Faktor änderte sich das Drehmoment, wenn F₁ am selben Punkt senkrecht zum Hebelarm (θ₁ = 90°) wirkte? Begründe."),
        model: L3("τ₁ = {=" + T1 + ":2} N·m ve τ₂ = {=" + T2 + ":2} N·m olduğundan {if:t1 > t2|saat yönünün tersi (F₁ lehine)|saat yönü (F₂ lehine)} net tork vardır ve sistem o yöne dönmeye başlar (tork eşit olsaydı denge olurdu). Kuvvet kola dik uygulanırsa sinθ₁ = 1 olur; tork 1 / sin {th1}° = {=1/sin(th1):2} katına çıkar, çünkü yalnızca kuvvetin kola dik bileşeni (F·sinθ) döndürür; kola paralel bileşen dayanak noktasından geçer ve tork üretmez.", "τ₁ = {=" + T1 + ":2} N·m and τ₂ = {=" + T2 + ":2} N·m, so there is a net torque {if:t1 > t2|counter-clockwise (in favour of F₁)|clockwise (in favour of F₂)} and the system starts to rotate that way (equal torques would mean equilibrium). If the force acts perpendicular to the arm, sinθ₁ = 1 and the torque is multiplied by 1 / sin {th1}° = {=1/sin(th1):2}, because only the component of the force perpendicular to the arm (F·sinθ) rotates the body; the component along the arm passes through the pivot and produces no torque.", "τ₁ = {=" + T1 + ":2} N·m und τ₂ = {=" + T2 + ":2} N·m, also gibt es ein Nettodrehmoment {if:t1 > t2|gegen den Uhrzeigersinn (zugunsten von F₁)|im Uhrzeigersinn (zugunsten von F₂)} und das System beginnt sich so zu drehen (bei gleichen Drehmomenten wäre Gleichgewicht). Wirkt die Kraft senkrecht zum Hebelarm, ist sinθ₁ = 1 und das Drehmoment wird mit 1 / sin {th1}° = {=1/sin(th1):2} multipliziert, denn nur die Komponente senkrecht zum Hebelarm (F·sinθ) dreht den Körper; die Komponente längs des Hebelarms geht durch den Drehpunkt und erzeugt kein Drehmoment."),
        rubric: [
          { points: 1, text: L3("Torkları karşılaştırarak dönme yönünü doğru belirtir.", "States the direction of rotation correctly by comparing the torques.", "Gibt die Drehrichtung durch Vergleich der Drehmomente richtig an.") },
          { points: 1, text: L3("Dik uygulamada tork çarpanını 1/sinθ₁ olarak (sayısıyla) bulur.", "Finds the torque factor for a perpendicular force as 1/sinθ₁ (with the number).", "Bestimmt den Drehmomentfaktor für die senkrechte Kraft als 1/sinθ₁ (mit Zahl).") },
          { points: 1, text: L3("Yalnız kola dik bileşenin tork ürettiğini söyler.", "Says that only the component perpendicular to the arm produces torque.", "Sagt, dass nur die Komponente senkrecht zum Hebelarm ein Drehmoment erzeugt.") },
        ] },
    ],
    scenarios: [
      { // k1 kapı (üstten), iki kişi zıt yönde
        vars: { F1: { values: [30, 40, 50] }, d1: { values: [80, 90] }, th1: { values: [60, 90] }, F2: { values: [60, 80] }, d2: { values: [30, 40] }, th2: { values: [30, 60] }, t1: "F1 * d1 / 100 * sin(th1)", t2: "F2 * d2 / 100 * sin(th2)" },
        figure: (v, f) => torFig(f, v, "kapi", 0),
        text: X((w) => w("Üstten görünüşü verilen bir kapı O menteşesi etrafında dönebilmektedir. Bir çocuk, menteşeden {d1} cm uzaktaki noktaya {F1} N'luk bir kuvveti kapıyla {th1}° açı yapacak biçimde uygularken, bir yetişkin menteşeden {d2} cm uzaktaki noktaya zıt yönde {F2} N'luk kuvveti kapıyla {th2}° açı yapacak biçimde uyguluyor. Aşağıdaki soruları cevaplayınız.", "A door seen from above can rotate about the hinge O. A child applies a force of {F1} N at {d1} cm from the hinge at an angle of {th1}° to the door, while an adult applies a force of {F2} N in the opposite sense at {d2} cm from the hinge at an angle of {th2}° to the door. Answer the following questions.", "Eine von oben gezeigte Tür kann sich um das Scharnier O drehen. Ein Kind übt in {d1} cm Abstand vom Scharnier eine Kraft von {F1} N unter {th1}° zur Tür aus, ein Erwachsener in {d2} cm Abstand im entgegengesetzten Sinn eine Kraft von {F2} N unter {th2}° zur Tür. Beantworte die folgenden Fragen."))
      },
      { // k2 bisiklet pedalı ve zincir dişlisi
        vars: { F1: { values: [250, 300, 350] }, d1: { values: [17, 18] }, th1: { values: [60, 90] }, F2: { values: [500, 600, 700] }, d2: 9, th2: 90, t1: "F1 * d1 / 100 * sin(th1)", t2: "F2 * d2 / 100 * sin(th2)" },
        figure: (v, f) => torFig(f, v, "pedal", 40),
        text: X((w) => w("Bir bisikletçi, krank kolunun ucundaki pedala (eksenden {d1} cm) {F1} N'luk kuvveti krank koluyla {th1}° açı yapacak biçimde uyguluyor. Zincir, yarıçapı {d2} cm olan ön dişlinin teğeti boyunca {F2} N'luk gerilmeyle dönmeye karşı koyuyor (θ₂ = 90°). Aşağıdaki soruları cevaplayınız.", "A cyclist applies a force of {F1} N to the pedal at the end of the crank arm ({d1} cm from the axle) at an angle of {th1}° to the crank. The chain resists the rotation with a tension of {F2} N along the tangent of the front sprocket of radius {d2} cm (θ₂ = 90°). Answer the following questions.", "Ein Radfahrer übt auf das Pedal am Ende des Kurbelarms ({d1} cm von der Achse) eine Kraft von {F1} N unter {th1}° zur Kurbel aus. Die Kette widersteht der Drehung mit einer Zugkraft von {F2} N entlang der Tangente des vorderen Kettenblatts mit dem Radius {d2} cm (θ₂ = 90°). Beantworte die folgenden Fragen."))
      },
      { // k3 döner platform
        vars: { F1: { values: [30, 40] }, d1: { values: [100, 120] }, th1: 90, F2: { values: [40, 50, 60] }, d2: { values: [60, 80] }, th2: { values: [45, 60] }, t1: "F1 * d1 / 100 * sin(th1)", t2: "F2 * d2 / 100 * sin(th2)" },
        figure: (v, f) => torFig(f, v, "plat", 20),
        text: X((w) => w("Bir oyun parkındaki yatay dönen platform, merkezindeki O ekseni etrafında dönebilmektedir. Bir çocuk platformun kenarında (merkezden {d1} cm) teğetsel doğrultuda {F1} N'luk kuvvetle iterken, ikinci çocuk merkezden {d2} cm uzaktan ters yönde, yarıçapla {th2}° açı yapan {F2} N'luk bir kuvvet uyguluyor. Aşağıdaki soruları cevaplayınız.", "A horizontal merry-go-round in a playground can rotate about its central axis O. One child pushes tangentially at the rim ({d1} cm from the centre) with a force of {F1} N, while a second child, {d2} cm from the centre, pushes in the opposite sense with a force of {F2} N at {th2}° to the radius. Answer the following questions.", "Ein waagerechtes Karussell auf einem Spielplatz kann sich um seine Mittelachse O drehen. Ein Kind schiebt am Rand ({d1} cm vom Mittelpunkt) tangential mit {F1} N, ein zweites Kind schiebt {d2} cm vom Mittelpunkt entfernt im entgegengesetzten Sinn mit {F2} N unter {th2}° zum Radius. Beantworte die folgenden Fragen."))
      },
      { // k4 İngiliz anahtarı
        vars: { F1: { values: [60, 80, 100] }, d1: { values: [25, 30] }, th1: 90, F2: { values: [80, 100, 120] }, d2: { values: [10, 12] }, th2: { values: [30, 45] }, t1: "F1 * d1 / 100 * sin(th1)", t2: "F2 * d2 / 100 * sin(th2)" },
        figure: (v, f) => torFig(f, v, "anahtar", 15),
        text: X((w) => w("Bir tamirci, bir somunu sıkarken İngiliz anahtarının sapını iki elle tutuyor: sağ eli uçta (somun ekseninden O'dan {d1} cm) sapa dik {F1} N'luk kuvvet uygularken, sol eli O'dan {d2} cm uzaklıkta, sapla {th2}° açı yapan {F2} N'luk bir kuvvetle ters yönde direniyor. Aşağıdaki soruları cevaplayınız.", "A mechanic tightens a nut holding the handle of a spanner with both hands: the right hand, at the end ({d1} cm from the nut axis O), pushes perpendicular to the handle with {F1} N, while the left hand, {d2} cm from O, resists in the opposite sense with a force of {F2} N at {th2}° to the handle. Answer the following questions.", "Ein Mechaniker zieht eine Mutter an und hält den Schraubenschlüssel mit beiden Händen: die rechte Hand am Ende ({d1} cm von der Mutternachse O) drückt senkrecht zum Griff mit {F1} N, die linke Hand in {d2} cm Abstand von O widersteht im entgegengesetzten Sinn mit {F2} N unter {th2}° zum Griff. Beantworte die folgenden Fragen."))
      },
      { // k5 el çıkrığı
        vars: { F1: { values: [80, 100, 120] }, d1: { values: [30, 35] }, th1: { values: [60, 90] }, F2: { values: [200, 300, 400] }, d2: 10, th2: 90, t1: "F1 * d1 / 100 * sin(th1)", t2: "F2 * d2 / 100 * sin(th2)" },
        figure: (v, f) => torFig(f, v, "cikrik", 30),
        text: X((w) => w("Bir kuyudan su çeken el çıkrığında, kolu çeviren kişi kol ucuna (eksenden {d1} cm) {F1} N'luk kuvveti kolla {th1}° açı yapacak biçimde uyguluyor. Yarıçapı {d2} cm olan makaraya sarılı ipteki gerilme (kovanın ağırlığı) {F2} N'dur ve makaranın teğetindedir. Aşağıdaki soruları cevaplayınız.", "On a hand winch drawing water from a well, the person turning the crank applies a force of {F1} N at the end of the handle ({d1} cm from the axis) at {th1}° to the handle. The rope wound on the drum of radius {d2} cm carries a tension (the bucket's weight) of {F2} N along the tangent of the drum. Answer the following questions.", "An einer Handwinde, die Wasser aus einem Brunnen holt, übt die Person an der Kurbel am Griffende ({d1} cm von der Achse) eine Kraft von {F1} N unter {th1}° zum Griff aus. Das auf die Trommel mit dem Radius {d2} cm gewickelte Seil führt eine Zugkraft (Gewicht des Eimers) von {F2} N entlang der Tangente der Trommel. Beantworte die folgenden Fragen."))
      },
    ],
  });
})();
