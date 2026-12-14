// FİZİK · elektrostatik (10; Maarif programında yok, 0) — aile44 açık uçlu kalıpları (K14 parti 41, issue #87, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır; e = 1,6·10⁻¹⁹ C. Cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile44.js) yeniden hesaplar.
//   ozdes-dokunma    : özdeş iletken kürelerde dokunma/topraklama, yük paylaşımı ve elektron geçişi
//   farkli-yaricap   : farklı yarıçaplı iletken kürelerin birleşmesi (q ∝ R), yüzey yük yoğunluğu
(function () {
  "use strict";
  const { X, FC, L3, kureFig } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const isr = (q) => (q > 0 ? "+" : q < 0 ? "−" : "");

  // ======================= ozdes-dokunma =======================
  {
    const SEC = [L3("K küresine elektron geçer (K elektron kazanır).", "Electrons move onto sphere K (K gains electrons).", "Elektronen gehen auf Kugel K über (K nimmt Elektronen auf)."),
      L3("K küresinden elektron çıkar (K elektron verir).", "Electrons leave sphere K (K loses electrons).", "Elektronen verlassen Kugel K (K gibt Elektronen ab)."),
      L3("Elektron geçişi olmaz.", "No electrons are transferred.", "Es werden keine Elektronen übertragen.")];
    QB.add({
      id: "yazili-elektrostatik-ozdes-kureler-dokunma-yuk", subject: "fizik", topic: "elektrostatik", grade: 10, level: 2,
      aile: "elektrostatik-ozdes-dokunma", type: "yazili",
      parts: [
        { kind: "number", points: 3, unit: U("μC"), answer: "qf", decimals: 2,
          partial: [{ points: 1, text: L3("Yük korunumunu (toplam yükün değişmediğini) kullanır.", "Uses conservation of charge (the total charge does not change).", "Verwendet die Ladungserhaltung (die Gesamtladung bleibt gleich).") }, { points: 1, text: L3("Özdeş iletken kürelerde toplam yükün eşit paylaşıldığını yazar.", "Writes that identical conducting spheres share the total charge equally.", "Schreibt, dass identische leitende Kugeln die Gesamtladung gleichmäßig teilen.") }],
          text: L3("Dokunma işlemleri bittikten sonra {if:kurgu == 2|M|K} küresinin yükü kaç μC'dir? (İşaretini de yazınız.)", "What is the charge of sphere {if:kurgu == 2|M|K} after the contacts, in μC? (Include the sign.)", "Wie groß ist die Ladung der Kugel {if:kurgu == 2|M|K} nach den Berührungen, in μC? (Vorzeichen angeben.)"),
          solution: L3("{if:kurgu == 1|Toplam yük {q1} + ({q2}) = {=q1+q2:1} μC; iki özdeş küre eşit paylaşır: q = {=(q1+q2)/2:1} μC.|{if:kurgu == 2|K–L dokunmasında {q1} μC iki küreye eşit bölünür: her biri {=q1/2:1} μC. Sonra L–M dokunmasında L'nin {=q1/2:1} μC'ü L ve M arasında bölünür: M = {qf} μC.|{if:kurgu == 3|Topraklanan iletken küre yükünü toprağa verir ya da topraktan alır ve nötrlenir: q = 0.|{if:kurgu == 4|Her dokunmada K'nin yükü yarıya iner: {q1} → {=q1/2:1} → {=q1/4:1} → {qf} μC.|Üç özdeş küre aynı anda dokunur; toplam yük {=q1-q2:1} μC eşit paylaşılır: q = {=(q1-q2)/3:1} μC.}}}}",
            "{if:kurgu == 1|Total charge {q1} + ({q2}) = {=q1+q2:1} μC; two identical spheres share it equally: q = {=(q1+q2)/2:1} μC.|{if:kurgu == 2|In the K–L contact {q1} μC is split equally: each has {=q1/2:1} μC. In the L–M contact L's {=q1/2:1} μC is shared between L and M: M = {qf} μC.|{if:kurgu == 3|A grounded conducting sphere gives its charge to ground (or takes it from ground) and becomes neutral: q = 0.|{if:kurgu == 4|With each contact K's charge halves: {q1} → {=q1/2:1} → {=q1/4:1} → {qf} μC.|Three identical spheres touch at once; the total charge {=q1-q2:1} μC is shared equally: q = {=(q1-q2)/3:1} μC.}}}}",
            "{if:kurgu == 1|Gesamtladung {q1} + ({q2}) = {=q1+q2:1} μC; zwei identische Kugeln teilen sie gleichmäßig: q = {=(q1+q2)/2:1} μC.|{if:kurgu == 2|Bei der K–L-Berührung werden {q1} μC gleichmäßig geteilt: jede hat {=q1/2:1} μC. Bei der L–M-Berührung teilen sich L's {=q1/2:1} μC auf L und M: M = {qf} μC.|{if:kurgu == 3|Eine geerdete leitende Kugel gibt ihre Ladung an die Erde ab (oder nimmt sie auf) und wird neutral: q = 0.|{if:kurgu == 4|Bei jeder Berührung halbiert sich K's Ladung: {q1} → {=q1/2:1} → {=q1/4:1} → {qf} μC.|Drei identische Kugeln berühren sich gleichzeitig; die Gesamtladung {=q1-q2:1} μC wird gleichmäßig geteilt: q = {=(q1-q2)/3:1} μC.}}}}") },
        { kind: "number", points: 2, unit: U("×10¹² adet"), answer: "Ne", decimals: 1,
          partial: [{ points: 1, text: L3("Sorulan kürenin yük değişimini (Δq) bulur.", "Finds the change of charge of the sphere asked about (Δq).", "Bestimmt die Ladungsänderung der gefragten Kugel (Δq).") }],
          text: L3("{if:kurgu == 2|M|K} küresi ile diğer cisimler arasında kaç tane elektron (×10¹² adet) aktarılmıştır? (e = 1,6·10⁻¹⁹ C; yalnız {if:kurgu == 2|M|K} küresinin yük değişimine bakınız.)", "How many electrons (in units of 10¹²) have been transferred between sphere {if:kurgu == 2|M|K} and the others? (e = 1.6·10⁻¹⁹ C; consider only the change of the charge of {if:kurgu == 2|M|K}.)", "Wie viele Elektronen (in Einheiten von 10¹²) wurden zwischen Kugel {if:kurgu == 2|M|K} und den übrigen Körpern übertragen? (e = 1,6·10⁻¹⁹ C; nur die Ladungsänderung von {if:kurgu == 2|M|K} betrachten.)"),
          solution: L3("{if:kurgu == 2|M|K} küresinin yük değişimi Δq = {dq} μC = {=dq/1000000:7} C. Elektron sayısı n = Δq / e = {=dq/1000000:7} / 1,6·10⁻¹⁹ = {Ne}·10¹².", "Change of the charge of {if:kurgu == 2|M|K}: Δq = {dq} μC = {=dq/1000000:7} C. Number of electrons n = Δq / e = {=dq/1000000:7} / 1.6·10⁻¹⁹ = {Ne}·10¹².", "Ladungsänderung von {if:kurgu == 2|M|K}: Δq = {dq} μC = {=dq/1000000:7} C. Anzahl der Elektronen n = Δq / e = {=dq/1000000:7} / 1,6·10⁻¹⁹ = {Ne}·10¹².") },
        { kind: "select", points: 1,
          text: L3("Elektron geçişinin yönü, {if:kurgu == 2|M|K} küresi için hangisidir?", "Which statement describes the electron transfer for sphere {if:kurgu == 2|M|K}?", "Welche Aussage beschreibt die Elektronenübertragung für Kugel {if:kurgu == 2|M|K}?"),
          options: SEC, answer: "dir",
          solution: L3("İlk yük {qi} μC, son yük {qf} μC. Yük {if:dir == 1|azaldığı (daha negatif/az pozitif olduğu)|arttığı (daha pozitif/az negatif olduğu)} için küre elektron {if:dir == 1|kazanır.|kaybeder.}", "The initial charge is {qi} μC and the final charge {qf} μC. The charge {if:dir == 1|decreased|increased}, so the sphere {if:dir == 1|gains|loses} electrons.", "Anfangsladung {qi} μC, Endladung {qf} μC. Die Ladung {if:dir == 1|nahm ab|nahm zu}, daher {if:dir == 1|nimmt die Kugel Elektronen auf.|gibt die Kugel Elektronen ab.}") },
        { kind: "text", points: 2,
          text: L3("Dokunma öncesi ve sonrası toplam yükü karşılaştırarak yük korunumu ilkesini bu örnek üzerinde açıklayınız.", "Explain the principle of conservation of charge using this example by comparing the total charge before and after contact.", "Erklären Sie den Ladungserhaltungssatz an diesem Beispiel, indem Sie die Gesamtladung vor und nach der Berührung vergleichen."),
          model: L3("Yük yoktan var olmaz, vardan yok olmaz; yalnız bir cisimden diğerine aktarılır. Dokunmadan önceki ve sonraki yüklerin cebirsel toplamı eşittir (topraklanan küre hariç: yük toprağa gider, sistem toprakla birlikte düşünülünce toplam yine korunur).", "Charge is neither created nor destroyed, only transferred from one body to another. The algebraic sum of the charges before and after the contact is the same (for a grounded sphere the charge goes to the ground; counting the ground, the total is still conserved).", "Ladung entsteht nicht und verschwindet nicht, sie wird nur von einem Körper auf einen anderen übertragen. Die algebraische Summe der Ladungen vor und nach der Berührung ist gleich (bei geerdeter Kugel fließt die Ladung zur Erde; mit der Erde gerechnet bleibt die Summe erhalten)."),
          rubric: [
            { points: 1, text: L3("Yükün yoktan var edilemeyeceğini, yalnız aktarıldığını belirtir.", "States that charge cannot be created, only transferred.", "Gibt an, dass Ladung nicht erzeugt, nur übertragen wird.") },
            { points: 1, text: L3("Dokunma öncesi ve sonrası yüklerin toplamını örnekteki sayılarla karşılaştırır.", "Compares the sums of charges before and after contact with the numbers of the example.", "Vergleicht die Ladungssummen vor und nach der Berührung mit den Zahlen des Beispiels.") },
          ] },
      ],
      scenarios: [
        { // k1 iki özdeş küre, farklı işaret
          vars: { q1: { values: [6, 8, 10, 12] }, q2: { values: [-2, -4, -6] }, qi: "q1", qf: "(q1 + q2) / 2", dq: "abs(q1 - qf)", Ne: "6.25 * dq", dir: 1 },
          figure: (v, f) => { return kureFig(f, [{ x: 140, q: "+", lab: "+" + f.$("q1") + " μC", et: "K" }, { x: 196, q: "−", lab: f.$("q2") + " μC", et: "L" }]); },
          text: X((w) => w("Yalıtkan ayaklı iki özdeş iletken küreden K, +{q1} μC; L ise {q2} μC yüklüdür. Küreler birbirine dokundurulup ayrılıyor.", "Two identical conducting spheres on insulating stands carry +{q1} μC (K) and {q2} μC (L). They are brought into contact and separated again.", "Zwei identische leitende Kugeln auf isolierenden Ständern tragen +{q1} μC (K) und {q2} μC (L). Sie werden zur Berührung gebracht und wieder getrennt.")),
        },
        { // k2 üç küre ardışık dokunma
          vars: { q1: { values: [8, 16, 24] }, qi: 0, qf: "q1 / 4", dq: "q1 / 4", Ne: "6.25 * dq", dir: 2 },
          figure: (v, f) => { const s = kureFig(f, [{ x: 70, q: "+", lab: "+" + f.$("q1") + " μC", et: "K" }, { x: 126, q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "L" }, { x: 262, q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "M" }]); return s; },
          text: X((w) => w("Yalıtkan ayaklı üç özdeş iletken küreden K, +{q1} μC yüklüdür; L ve M nötrdür. Önce K ile L dokundurulup ayrılıyor; sonra L ile M dokundurulup ayrılıyor. Sorular M küresiyle ilgilidir.", "Three identical conducting spheres on insulating stands: K carries +{q1} μC; L and M are neutral. First K and L are touched and separated; then L and M are touched and separated. The questions refer to sphere M.", "Drei identische leitende Kugeln auf isolierenden Ständern: K trägt +{q1} μC; L und M sind neutral. Zuerst werden K und L berührt und getrennt, dann L und M. Die Fragen beziehen sich auf Kugel M.")),
        },
        { // k3 topraklama
          vars: { q1: { values: [6, 12, 18] }, qi: "-q1", qf: 0, dq: "q1", Ne: "6.25 * dq", dir: 2, q2: 0 },
          figure: (v, f) => kureFig(f, [{ x: 150, q: "−", lab: "−" + f.$("q1") + " μC", et: "K" }], { zemin: 0 }),
          text: X((w) => w("Yalıtkan ayaklı iletken K küresi −{q1} μC yüklüdür. Küre bir iletken telle toprağa bağlanıyor ve bir süre sonra tel kaldırılıyor.", "A conducting sphere K on an insulating stand carries −{q1} μC. It is connected to the ground by a conducting wire, and after a while the wire is removed.", "Eine leitende Kugel K auf einem isolierenden Ständer trägt −{q1} μC. Sie wird mit einem leitenden Draht geerdet und nach einiger Zeit wird der Draht entfernt.")),
        },
        { // k4 aynı küre ardışık üç kez dokunur
          vars: { q1: { values: [16, 24, 32] }, qi: "q1", qf: "q1 / 8", dq: "7 * q1 / 8", Ne: "6.25 * dq", dir: 1, q2: 0 },
          figure: (v, f) => kureFig(f, [{ x: 50, q: "+", lab: "+" + f.$("q1") + " μC", et: "K" }, { x: 126, q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "L" }, { x: 202, q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "M" }, { x: 278, q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "N" }]),
          text: X((w) => w("Yalıtkan ayaklı dört özdeş iletken küreden K, +{q1} μC yüklüdür; L, M ve N nötrdür. K küresi sırayla önce L'ye, sonra M'ye, sonra N'ye dokundurulup her seferinde ayrılıyor.", "Of four identical conducting spheres on insulating stands, K carries +{q1} μC; L, M and N are neutral. Sphere K is touched to L, then to M, then to N, one after the other, and separated each time.", "Von vier identischen leitenden Kugeln auf isolierenden Ständern trägt K +{q1} μC; L, M und N sind neutral. Kugel K wird nacheinander mit L, dann mit M, dann mit N berührt und jedes Mal getrennt.")),
        },
        { // k5 üç küre aynı anda
          vars: { q1: { values: [12, 18, 24] }, q2: { values: [3, 6, 9] }, qi: "q1", qf: "(q1 - q2) / 3", dq: "abs(q1 - qf)", Ne: "6.25 * dq", dir: 1 },
          figure: (v, f) => kureFig(f, [{ x: 112, q: "+", lab: "+" + f.$("q1") + " μC", et: "K" }, { x: 168, q: "−", lab: "−" + f.$("q2") + " μC", et: "L" }, { x: 224, q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "M" }], { birlikte: true }),
          text: X((w) => w("Yalıtkan ayaklı üç özdeş iletken küreden K, +{q1} μC; L ise −{q2} μC yüklüdür; M nötrdür. Üçü aynı anda birbirine dokundurulup ayrılıyor.", "Of three identical conducting spheres on insulating stands, K carries +{q1} μC, L carries −{q2} μC and M is neutral. All three are touched together at the same time and then separated.", "Von drei identischen leitenden Kugeln auf isolierenden Ständern trägt K +{q1} μC, L −{q2} μC, M ist neutral. Alle drei werden gleichzeitig zur Berührung gebracht und dann getrennt.")),
        },
      ],
    });
  }

  // ---- şekil: farklı yarıçaplı iletken küreler (R_px = 8 · R_cm); dokun: bitişik, tel: telle bağlı ----
  // o: {mod: "dokun" | "tel", kur: [{R, q ("+","−",""), lab, et, bos}], zemin}
  function yaricapFig(f, o) {
    const s = f.svg(340, 188), Y = 76, k = 8, ks = o.kur;
    const gap = o.mod === "tel" ? 46 : 0, tot = ks.reduce((a, b) => a + 2 * k * b.R, 0) + gap * (ks.length - 1);
    let x = (340 - tot) / 2;
    ks.forEach((b, i) => {
      const r = k * b.R, cx = x + r;
      s.add(f.yukluKure(cx, Y, r, b.q, { et: b.et, ayak: 20, n: Math.max(2, Math.round(r / 4)) }), f.text(cx, 160, b.lab, {}), f.text(cx, 176, "R = " + f.$(b.Rk) + " cm", { cls: "mut" }));
      if (o.mod === "tel" && i > 0) s.add(f.line(x - gap + 0, Y, x, Y)); // önceki kürenin sağ ucundan bu kürenin sol ucuna
      x += 2 * r + gap;
    });
    return s;
  }

  // ======================= farkli-yaricap =======================
  {
    QB.add({
      id: "yazili-elektrostatik-farkli-yaricap-kure-yuk-paylasimi", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
      aile: "elektrostatik-farkli-yaricap", type: "yazili",
      parts: [
        { kind: "number", points: 3, unit: U("μC"), answer: "q1", decimals: 2,
          partial: [{ points: 1, text: L3("Toplam yükün korunduğunu (Q = q_K + q_L + …) yazar.", "Writes that the total charge is conserved (Q = q_K + q_L + …).", "Schreibt, dass die Gesamtladung erhalten bleibt (Q = q_K + q_L + …).") }, { points: 1, text: L3("Dengede potansiyellerin eşit, yani yüklerin yarıçapla orantılı (q ∝ R) olduğunu kullanır.", "Uses that the potentials are equal in equilibrium, i.e. charges are proportional to the radii (q ∝ R).", "Nutzt, dass im Gleichgewicht die Potenziale gleich sind, also die Ladungen den Radien proportional (q ∝ R).") }],
          text: L3("Yükler dengeye geldikten sonra K küresinin yükü kaç μC'dir? (İşaretini de yazınız.)", "After the charges reach equilibrium, what is the charge of sphere K, in μC? (Include the sign.)", "Wie groß ist die Ladung der Kugel K nach dem Ladungsausgleich, in μC? (Vorzeichen angeben.)"),
          solution: L3("Toplam yük Q = {=Q:1} μC korunur. İletken küreler dengede aynı potansiyele gelir: k q / R eşit, yani q ∝ R. q_K = Q · R_K / (toplam yarıçap) = {=Q:1} · {Ra} / {Rt} = {q1} μC.", "The total charge Q = {=Q:1} μC is conserved. Conducting spheres reach the same potential: k q / R is equal, so q ∝ R. q_K = Q · R_K / (sum of radii) = {=Q:1} · {Ra} / {Rt} = {q1} μC.", "Die Gesamtladung Q = {=Q:1} μC bleibt erhalten. Leitende Kugeln erreichen dasselbe Potenzial: k q / R ist gleich, also q ∝ R. q_K = Q · R_K / (Summe der Radien) = {=Q:1} · {Ra} / {Rt} = {q1} μC.") },
        { kind: "number", points: 1, unit: U("μC"), answer: "q2", decimals: 2,
          text: L3("L küresinin yükü kaç μC'dir?", "What is the charge of sphere L, in μC?", "Wie groß ist die Ladung der Kugel L, in μC?"),
          solution: L3("q_L = Q · R_L / (toplam yarıçap) = {=Q:1} · {Rb} / {Rt} = {q2} μC.", "q_L = Q · R_L / (sum of radii) = {=Q:1} · {Rb} / {Rt} = {q2} μC.", "q_L = Q · R_L / (Summe der Radien) = {=Q:1} · {Rb} / {Rt} = {q2} μC.") },
        { kind: "number", points: 2, unit: "", answer: "sr", decimals: 2,
          partial: [{ points: 1, text: L3("Yüzey yük yoğunluğunu σ = q / (4πR²) olarak yazar.", "Writes the surface charge density as σ = q / (4πR²).", "Schreibt die Flächenladungsdichte als σ = q / (4πR²).") }],
          text: L3("K küresinin yüzey yük yoğunluğunun L küresininkine oranı (σ_K / σ_L) kaçtır?", "What is the ratio of the surface charge density of sphere K to that of sphere L (σ_K / σ_L)?", "Wie groß ist das Verhältnis der Flächenladungsdichte von Kugel K zu der von Kugel L (σ_K / σ_L)?"),
          solution: L3("σ = q / (4πR²) ve q ∝ R olduğundan σ ∝ 1 / R. σ_K / σ_L = R_L / R_K = {Rb} / {Ra} = {sr}.", "Since σ = q / (4πR²) and q ∝ R, σ ∝ 1 / R. σ_K / σ_L = R_L / R_K = {Rb} / {Ra} = {sr}.", "Da σ = q / (4πR²) und q ∝ R, gilt σ ∝ 1 / R. σ_K / σ_L = R_L / R_K = {Rb} / {Ra} = {sr}.") },
        { kind: "text", points: 2,
          text: L3("Yüklü iletkenin sivri ya da küçük yarıçaplı kısımlarında yüklerin neden daha yoğun toplandığını bu sonuca dayanarak açıklayınız.", "Using this result, explain why charge concentrates more densely on pointed or small-radius parts of a charged conductor.", "Erklären Sie anhand dieses Ergebnisses, warum sich Ladung an spitzen oder kleinen Krümmungsradien eines geladenen Leiters stärker konzentriert."),
          model: L3("Bağlı iletkenlerde potansiyel eşit olduğundan yük yarıçapla orantılıdır, yüzey yük yoğunluğu ise σ ∝ 1/R olur: yarıçap küçüldükçe yoğunluk artar. Sivri uçlar çok küçük eğrilik yarıçaplı bölgeler gibi davranır, bu yüzden yük orada daha yoğun toplanır.", "Because connected conductors share one potential, charge is proportional to radius and the surface charge density goes as σ ∝ 1/R: the smaller the radius, the greater the density. A sharp tip behaves like a region of very small radius of curvature, so charge is denser there.", "Verbundene Leiter haben dasselbe Potenzial, die Ladung ist dem Radius proportional und die Flächenladungsdichte folgt σ ∝ 1/R: je kleiner der Radius, desto größer die Dichte. Eine Spitze verhält sich wie ein Gebiet mit sehr kleinem Krümmungsradius, daher ist die Ladung dort dichter."),
          rubric: [
            { points: 1, text: L3("Eşit potansiyelde q ∝ R ve σ ∝ 1/R ilişkisini yazar.", "Writes the relations q ∝ R and σ ∝ 1/R at equal potential.", "Schreibt die Beziehungen q ∝ R und σ ∝ 1/R bei gleichem Potenzial.") },
            { points: 1, text: L3("Küçük yarıçap/sivri uçta yoğunluğun arttığı sonucuna varır.", "Concludes that the density is greater at small radius / sharp tips.", "Folgert, dass die Dichte bei kleinem Radius / an Spitzen größer ist.") },
          ] },
      ],
      scenarios: [
        { // k1 dokunma: yüklü küçük + nötr büyük
          vars: { qa: { values: [18, 24, 30, 36] }, qb: 0, qc: 0, Ra: 3, Rb: 6, Rc: 0, Q: "qa + qb + qc", Rt: "Ra + Rb + Rc", q1: "Q * Ra / Rt", q2: "Q * Rb / Rt", sr: "Rb / Ra" },
          figure: (v, f) => yaricapFig(f, { mod: "dokun", kur: [{ R: v.Ra, Rk: "Ra", q: "+", lab: "+" + f.$("qa") + " μC", et: "K" }, { R: v.Rb, Rk: "Rb", q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "L" }] }),
          text: X((w) => w("Yalıtkan ayaklı iki iletken küreden K (R = {Ra} cm) +{qa} μC yüklü, L (R = {Rb} cm) nötrdür. Küreler birbirine dokundurulup ayrılıyor.", "Of two conducting spheres on insulating stands, K (R = {Ra} cm) carries +{qa} μC and L (R = {Rb} cm) is neutral. They are touched together and separated.", "Von zwei leitenden Kugeln auf isolierenden Ständern trägt K (R = {Ra} cm) +{qa} μC, L (R = {Rb} cm) ist neutral. Sie werden berührt und wieder getrennt.")),
        },
        { // k2 dokunma: zıt işaretli
          vars: { qa: { values: [30, 36, 40, 44] }, qb: { values: [-6, -12, -20] }, qc: 0, Ra: 3, Rb: 5, Rc: 0, Q: "qa + qb + qc", Rt: "Ra + Rb + Rc", q1: "Q * Ra / Rt", q2: "Q * Rb / Rt", sr: "Rb / Ra" },
          where: ["abs((qa + qb) * 3 / 8 - round((qa + qb) * 3 / 8)) < 0.000001"],
          figure: (v, f) => yaricapFig(f, { mod: "dokun", kur: [{ R: v.Ra, Rk: "Ra", q: "+", lab: "+" + f.$("qa") + " μC", et: "K" }, { R: v.Rb, Rk: "Rb", q: "−", lab: f.$("qb") + " μC", et: "L" }] }),
          text: X((w) => w("Yalıtkan ayaklı iki iletken küreden K (R = {Ra} cm) +{qa} μC, L (R = {Rb} cm) ise {qb} μC yüklüdür. Küreler birbirine dokundurulup ayrılıyor.", "Of two conducting spheres on insulating stands, K (R = {Ra} cm) carries +{qa} μC and L (R = {Rb} cm) carries {qb} μC. They are touched together and separated.", "Von zwei leitenden Kugeln auf isolierenden Ständern trägt K (R = {Ra} cm) +{qa} μC, L (R = {Rb} cm) {qb} μC. Sie werden berührt und wieder getrennt.")),
        },
        { // k3 telle bağlı: büyük yüklü + küçük nötr (tel)
          vars: { qa: { values: [-24, -36, -48] }, qb: 0, qc: 0, Ra: 4, Rb: 2, Rc: 0, Q: "qa + qb + qc", Rt: "Ra + Rb + Rc", q1: "Q * Ra / Rt", q2: "Q * Rb / Rt", sr: "Rb / Ra" },
          figure: (v, f) => yaricapFig(f, { mod: "tel", kur: [{ R: v.Ra, Rk: "Ra", q: "−", lab: f.$("qa") + " μC", et: "K" }, { R: v.Rb, Rk: "Rb", q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "L" }] }),
          text: X((w) => w("Yalıtkan ayaklı iki iletken küre ince bir iletken telle birbirine bağlanıyor. K küresinin yarıçapı {Ra} cm, ilk yükü {qa} μC; L küresinin yarıçapı {Rb} cm ve L nötrdür. Yükler dengeye gelene kadar bekleniyor (telin yükü ihmal edilir).", "Two conducting spheres on insulating stands are connected by a thin conducting wire. Sphere K has radius {Ra} cm and initial charge {qa} μC; sphere L has radius {Rb} cm and is neutral. We wait until the charges reach equilibrium (the charge on the wire is neglected).", "Zwei leitende Kugeln auf isolierenden Ständern werden durch einen dünnen leitenden Draht verbunden. Kugel K hat den Radius {Ra} cm und die Anfangsladung {qa} μC; Kugel L hat den Radius {Rb} cm und ist neutral. Man wartet, bis sich die Ladungen ausgeglichen haben (die Ladung auf dem Draht wird vernachlässigt).")),
        },
        { // k4 telle bağlı: küçük yüklü, büyük yüklü zıt
          vars: { qa: { values: [40, 60, 80] }, qb: { values: [-10, -20, -30] }, qc: 0, Ra: 3, Rb: 7, Rc: 0, Q: "qa + qb + qc", Rt: "Ra + Rb + Rc", q1: "Q * Ra / Rt", q2: "Q * Rb / Rt", sr: "Rb / Ra" },
          where: ["abs((qa + qb) / 10 - round((qa + qb) / 10)) < 0.000001", "abs(qa + qb) > 1"],
          figure: (v, f) => yaricapFig(f, { mod: "tel", kur: [{ R: v.Ra, Rk: "Ra", q: "+", lab: "+" + f.$("qa") + " μC", et: "K" }, { R: v.Rb, Rk: "Rb", q: "−", lab: f.$("qb") + " μC", et: "L" }] }),
          text: X((w) => w("Yalıtkan ayaklı küçük bir iletken küre K (R = {Ra} cm, +{qa} μC) ile büyük bir iletken küre L (R = {Rb} cm, {qb} μC) ince bir iletken telle bağlanıyor ve yükler dengeye geliyor (telin yükü ihmal edilir).", "A small conducting sphere K (R = {Ra} cm, +{qa} μC) and a large conducting sphere L (R = {Rb} cm, {qb} μC), both on insulating stands, are connected by a thin wire and the charges reach equilibrium (the charge on the wire is neglected).", "Eine kleine leitende Kugel K (R = {Ra} cm, +{qa} μC) und eine große leitende Kugel L (R = {Rb} cm, {qb} μC), beide auf isolierenden Ständern, werden durch einen dünnen Draht verbunden und die Ladungen gleichen sich aus (die Ladung auf dem Draht wird vernachlässigt).")),
        },
        { // k5 üç küre telle
          vars: { qa: { values: [27, 36, 45] }, qb: 0, qc: 0, Ra: 3, Rb: 4, Rc: 2, Q: "qa + qb + qc", Rt: "Ra + Rb + Rc", q1: "Q * Ra / Rt", q2: "Q * Rb / Rt", sr: "Rb / Ra" },
          figure: (v, f) => yaricapFig(f, { mod: "tel", kur: [{ R: v.Ra, Rk: "Ra", q: "+", lab: "+" + f.$("qa") + " μC", et: "K" }, { R: v.Rb, Rk: "Rb", q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "L" }, { R: v.Rc, Rk: "Rc", q: "", lab: FC(f, "nötr", "neutral", "neutral"), et: "M" }] }),
          text: X((w) => w("Yalıtkan ayaklı üç iletken küre iletken tellerle birbirine bağlanıyor: K (R = {Ra} cm, +{qa} μC), L (R = {Rb} cm, nötr) ve M (R = {Rc} cm, nötr). Yükler dengeye geliyor (tellerin yükü ihmal edilir).", "Three conducting spheres on insulating stands are connected by conducting wires: K (R = {Ra} cm, +{qa} μC), L (R = {Rb} cm, neutral) and M (R = {Rc} cm, neutral). The charges reach equilibrium (the charge on the wires is neglected).", "Drei leitende Kugeln auf isolierenden Ständern werden durch leitende Drähte verbunden: K (R = {Ra} cm, +{qa} μC), L (R = {Rb} cm, neutral) und M (R = {Rc} cm, neutral). Die Ladungen gleichen sich aus (die Ladung auf den Drähten wird vernachlässigt).")),
        },
      ],
    });
  }
})();
