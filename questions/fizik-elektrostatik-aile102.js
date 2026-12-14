// FİZİK · elektrostatik (10. sınıf) — aile102 (#157): iletken kürelerde yük paylaşımı sırasında teldeki ortalama akım (zor),
// sabit hızla yük taşıyan düzenekle kürenin yüklenmesi ve paylaşım (zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile102.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;

  const notlar = (f, s, ts, x, y0) => ts.forEach((t, i) => s.add(f.text(x || 334, (y0 || 22) + 20 * i, t, { a: "end", size: 12, halo: true })));
  // Yalıtkan ayaklı küreler; ayakların tabanı aynı hizada (y = 140). items: [{x, r, q ("+", "−", ""), et, lab}]
  const TABAN = 140, AYAK = 22;
  const kmerk = (k) => TABAN - AYAK - k.r;
  const kureler = (f, s, items) => items.forEach((k) => s.add(f.yukluKure(k.x, kmerk(k), k.r, k.q, { et: k.et, ayak: AYAK, n: k.r < 22 ? 6 : 8 }), f.text(k.x, TABAN + 18, k.lab, { size: 12 })));
  // iki küre arasındaki iletken tel (kürelerin merkez hizasından)
  const tel = (f, s, a, b) => {
    const ya = kmerk(a), yb = kmerk(b), mx = (a.x + a.r + b.x - b.r) / 2;
    s.add(f.polyline([[a.x + a.r, ya], [mx, ya], [mx, yb], [b.x - b.r, yb]], "ln"));
  };
  const toprak = (f, s, k) => {
    const y = kmerk(k), gx = k.x + k.r + 30;
    s.add(f.polyline([[k.x + k.r, y], [gx, y], [gx, TABAN]], "ln"), f.ground(gx - 14, gx + 14, TABAN));
  };
  const muC = (f, q) => (q > 0 ? "+" : q < 0 ? "−" : "") + f.n(Math.abs(q)) + " μC";
  const nC = (f, q) => (q > 0 ? "+" : q < 0 ? "−" : "") + f.n(Math.abs(q)) + " nC";

  // ---------- fiz10-elektrostatik-akim-dokunma-zor (10 | elektrostatik | zor) ----------
  // Yük dengesi kurulurken telden geçen yük Δq, geçen süre t ise ortalama akım I = Δq/t. 1 μC/ms = 1 mA, 1 nC/μs = 1 mA.
  QB.add({
    id: "fiz10-elektrostatik-akim-dokunma-zor", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
    aile: "aile102",
    unit: "mA", decimals: 2,
    scenarios: [
      { // k1 özdeş küreler (+q1, −q2) tel ile bağlanır → teldeki ortalama akım
        vars: { q1: { values: [12, 18, 24] }, q2: { values: [4, 6] }, t: { values: [2, 4, 5] } },
        answer: "(q1 + q2) / (2 * t)",
        distractors: ["(q1 - q2) / (2 * t)", "(q1 + q2) / t", "q1 / t", "(q1 + q2) * t / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 170), K = { x: 70, r: 28, q: "+", et: "K", lab: muC(f, v.q1) }, L = { x: 210, r: 28, q: "−", et: "L", lab: muC(f, -v.q2) };
          kureler(f, s, [K, L]); tel(f, s, K, L);
          notlar(f, s, ["t = " + f.n(v.t) + " ms"]);
          return s;
        },
        text: X((w) => w("Yalıtkan ayaklar üzerindeki özdeş iletken K ve L kürelerinin yükleri sırasıyla +{q1} μC ve −{q2} μC'tur. Küreler ince bir iletken telle birbirine bağlanıyor ve yük dengesi {t} ms içinde kuruluyor. Bu sürede teldeki ortalama akım kaç mA'dir?",
          "Identical conducting spheres K and L on insulating stands carry charges of +{q1} μC and −{q2} μC. The spheres are connected by a thin conducting wire, and charge equilibrium is reached within {t} ms. What is the average current in the wire during this time, in mA?",
          "Die gleichen leitenden Kugeln K und L auf isolierenden Füßen tragen die Ladungen +{q1} μC und −{q2} μC. Die Kugeln werden mit einem dünnen leitenden Draht verbunden, und das Ladungsgleichgewicht stellt sich in {t} ms ein. Wie groß ist in dieser Zeit die mittlere Stromstärke im Draht, in mA?")),
        steps: X((w) => [
          w("Özdeş küreler toplam yükü eşit paylaşır: ({q1} − {q2})/2 = {=(q1-q2)/2} μC her birinde.", "Identical spheres share the total charge equally: ({q1} − {q2})/2 = {=(q1-q2)/2} μC each.", "Gleiche Kugeln teilen die Gesamtladung gleichmäßig: ({q1} − {q2})/2 = {=(q1-q2)/2} μC je Kugel."),
          w("K'nin yükü {q1} μC'tan {=(q1-q2)/2} μC'a iner: telden geçen yük Δq = {=(q1+q2)/2} μC (elektronlar L'den K'ye).", "K's charge drops from {q1} μC to {=(q1-q2)/2} μC: charge through the wire Δq = {=(q1+q2)/2} μC (electrons from L to K).", "Die Ladung von K sinkt von {q1} μC auf {=(q1-q2)/2} μC: durch den Draht fließt Δq = {=(q1+q2)/2} μC (Elektronen von L nach K)."),
          w("I = Δq/t = {=(q1+q2)/2} μC / {t} ms = {=(q1+q2)/(2*t):2} mA.", "I = Δq/t = {=(q1+q2)/2} μC / {t} ms = {=(q1+q2)/(2*t):2} mA.", "I = Δq/t = {=(q1+q2)/2} μC / {t} ms = {=(q1+q2)/(2*t):2} mA.")]),
      },
      { // k2 farklı yarıçaplı küreler: yük yarıçapla orantılı paylaşılır
        vars: { Q: { values: [30, 60, 90] }, r1: { values: [10, 20] }, r2: { values: [5, 10, 20] }, t: { values: [2, 3] } },
        where: ["r1 != r2"],
        answer: "Q * r2 / ((r1 + r2) * t)",
        distractors: ["Q / (2 * t)", "Q * r1 / ((r1 + r2) * t)", "Q / t", "Q * r2 / (r1 * t)"],
        figure: (v, f) => {
          const s = f.svg(340, 170), k = 1.6, K = { x: 70, r: k * v.r1, q: "+", et: "K", lab: muC(f, v.Q) }, L = { x: 200, r: k * v.r2, q: "", et: "L", lab: "0" };
          kureler(f, s, [K, L]); tel(f, s, K, L);
          notlar(f, s, ["r_K = " + f.n(v.r1) + " cm", "r_L = " + f.n(v.r2) + " cm", "t = " + f.n(v.t) + " ms"]);
          return s;
        },
        text: X((w) => w("Yalıtkan ayaklar üzerindeki iletken K küresinin yarıçapı {r1} cm ve yükü +{Q} μC, yüksüz iletken L küresinin yarıçapı {r2} cm'dir. Küreler, aralarındaki uzaklık yarıçaplarından çok büyük olacak biçimde uzun ince bir iletken telle bağlanıyor; yük dengesi {t} ms içinde kuruluyor. Bu sürede teldeki ortalama akım kaç mA'dir?",
          "Conducting sphere K on an insulating stand has a radius of {r1} cm and a charge of +{Q} μC; uncharged conducting sphere L has a radius of {r2} cm. The spheres, far apart compared with their radii, are connected by a long thin conducting wire, and charge equilibrium is reached within {t} ms. What is the average current in the wire during this time, in mA?",
          "Die leitende Kugel K auf einem isolierenden Fuß hat den Radius {r1} cm und die Ladung +{Q} μC; die ungeladene leitende Kugel L hat den Radius {r2} cm. Die im Vergleich zu ihren Radien weit entfernten Kugeln werden mit einem langen dünnen Draht verbunden, und das Gleichgewicht stellt sich in {t} ms ein. Wie groß ist in dieser Zeit die mittlere Stromstärke im Draht, in mA?")),
        steps: X((w) => [
          w("Dengede yükler yarıçaplarla orantılıdır: q_L = {Q}·{r2}/({r1} + {r2}) = {=Q*r2/(r1+r2):2} μC.", "At equilibrium the charges are proportional to the radii: q_L = {Q}·{r2}/({r1} + {r2}) = {=Q*r2/(r1+r2):2} μC.", "Im Gleichgewicht sind die Ladungen proportional zu den Radien: q_L = {Q}·{r2}/({r1} + {r2}) = {=Q*r2/(r1+r2):2} μC."),
          w("L başlangıçta yüksüz olduğundan telden geçen yük Δq = {=Q*r2/(r1+r2):2} μC → I = Δq/t = {=Q*r2/(r1+r2):2}/{t} = {=Q*r2/((r1+r2)*t):2} mA.", "L was uncharged, so the charge through the wire is Δq = {=Q*r2/(r1+r2):2} μC → I = Δq/t = {=Q*r2/(r1+r2):2}/{t} = {=Q*r2/((r1+r2)*t):2} mA.", "L war ungeladen, also fließt Δq = {=Q*r2/(r1+r2):2} μC → I = Δq/t = {=Q*r2/(r1+r2):2}/{t} = {=Q*r2/((r1+r2)*t):2} mA.")]),
      },
      { // k3 dokunma sonra topraklama: topraklama telindeki ortalama akım
        vars: { q1: { values: [20, 30, 40] }, q2: { values: [4, 8] }, t: { values: [2, 4] } },
        answer: "(q1 - q2) / (2 * t)",
        distractors: ["(q1 + q2) / (2 * t)", "q1 / (2 * t)", "(q1 - q2) / t", "(q1 - q2) * t / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 170), K = { x: 60, r: 26, q: "−", et: "K", lab: nC(f, -v.q1) }, L = { x: 140, r: 26, q: "+", et: "L", lab: nC(f, v.q2) };
          kureler(f, s, [K, L]); toprak(f, s, L);
          notlar(f, s, [FC(f, "1) K ile L dokunur, ayrılır", "1) K and L touch, separate", "1) K und L berühren, trennen"), FC(f, "2) L topraklanır", "2) L is grounded", "2) L wird geerdet"), "t = " + f.n(v.t) + " μs"]);
          return s;
        },
        text: X((w) => w("Yalıtkan ayaklar üzerindeki özdeş iletken K ve L kürelerinin yükleri sırasıyla −{q1} nC ve +{q2} nC'tur. Küreler birbirine dokundurulup ayrılıyor. Sonra L küresi bir iletken telle topraklanıyor ve L'nin yükü {t} μs içinde tamamen boşalıyor. Topraklama telindeki ortalama akım kaç mA'dir?",
          "Identical conducting spheres K and L on insulating stands carry charges of −{q1} nC and +{q2} nC. The spheres are touched together and separated. Then L is grounded with a conducting wire, and its charge is fully discharged within {t} μs. What is the average current in the grounding wire, in mA?",
          "Die gleichen leitenden Kugeln K und L auf isolierenden Füßen tragen die Ladungen −{q1} nC und +{q2} nC. Sie werden zusammengebracht und wieder getrennt. Dann wird L mit einem leitenden Draht geerdet, und ihre Ladung fließt in {t} μs vollständig ab. Wie groß ist die mittlere Stromstärke im Erdungsdraht, in mA?")),
        steps: X((w) => [
          w("Dokunmada eşit paylaşım: (−{q1} + {q2})/2 = −{=(q1-q2)/2} nC; L'nin yükü −{=(q1-q2)/2} nC olur.", "Equal sharing on contact: (−{q1} + {q2})/2 = −{=(q1-q2)/2} nC; L's charge becomes −{=(q1-q2)/2} nC.", "Gleiche Aufteilung bei Berührung: (−{q1} + {q2})/2 = −{=(q1-q2)/2} nC; L hat dann −{=(q1-q2)/2} nC."),
          w("Topraklamada bu yükün tamamı telden geçer (elektronlar L'den toprağa): Δq = {=(q1-q2)/2} nC.", "On grounding all of it passes through the wire (electrons from L to the ground): Δq = {=(q1-q2)/2} nC.", "Beim Erden fließt alles durch den Draht (Elektronen von L zur Erde): Δq = {=(q1-q2)/2} nC."),
          w("I = Δq/t = {=(q1-q2)/2} nC / {t} μs = {=(q1-q2)/(2*t):2} mA.", "I = Δq/t = {=(q1-q2)/2} nC / {t} μs = {=(q1-q2)/(2*t):2} mA.", "I = Δq/t = {=(q1-q2)/2} nC / {t} μs = {=(q1-q2)/(2*t):2} mA.")]),
      },
      { // k4 ters: ortalama akım ve süreden K'nin ilk yükü
        vars: { I: { values: [1.5, 2, 2.5] }, t: { values: [4, 6, 8] } },
        answer: "2 * I * t", unit: "μC", decimals: 0,
        distractors: ["I * t", "I * t / 2", "4 * I * t", "3 * I * t"],
        figure: (v, f) => {
          const s = f.svg(340, 170), K = { x: 70, r: 28, q: "+", et: "K", lab: "+Q = ?" }, L = { x: 200, r: 28, q: "", et: "L", lab: "0" };
          kureler(f, s, [K, L]); tel(f, s, K, L);
          notlar(f, s, [FC(f, "ortalama akım: ", "average current: ", "mittlere Stromstärke: ") + f.n(v.I) + " mA", "t = " + f.n(v.t) + " ms"]);
          return s;
        },
        text: X((w) => w("Yalıtkan ayaklar üzerindeki özdeş iletken K ve L kürelerinden K pozitif yüklü, L yüksüzdür. Küreler iletken bir telle bağlanıyor; yük dengesi {t} ms içinde kuruluyor ve bu sürede teldeki ortalama akım {I} mA ölçülüyor. K küresinin ilk yükü kaç μC'tur?",
          "Of the identical conducting spheres K and L on insulating stands, K is positively charged and L is uncharged. They are connected by a conducting wire; equilibrium is reached within {t} ms, and the average current in the wire during this time is measured as {I} mA. What was the initial charge of sphere K, in μC?",
          "Von den gleichen leitenden Kugeln K und L auf isolierenden Füßen ist K positiv geladen und L ungeladen. Sie werden mit einem leitenden Draht verbunden; das Gleichgewicht stellt sich in {t} ms ein, und die mittlere Stromstärke im Draht wird mit {I} mA gemessen. Welche Anfangsladung hatte K, in μC?")),
        steps: X((w) => [
          w("Telden geçen yük Δq = I·t = {I} mA · {t} ms = {=I*t} μC.", "Charge through the wire Δq = I·t = {I} mA · {t} ms = {=I*t} μC.", "Durch den Draht geflossene Ladung Δq = I·t = {I} mA · {t} ms = {=I*t} μC."),
          w("L başta yüksüzdü ve sonunda toplam yükün yarısını aldı: Q/2 = {=I*t} μC → Q = {=2*I*t} μC.", "L was uncharged and ended with half of the total: Q/2 = {=I*t} μC → Q = {=2*I*t} μC.", "L war ungeladen und erhielt die Hälfte der Gesamtladung: Q/2 = {=I*t} μC → Q = {=2*I*t} μC.")]),
      },
      { // k5 ardışık iki dokunma: ikinci dokunmadaki ortalama akım
        vars: { Q: { values: [24, 36, 48] }, t2: { values: [2, 3] }, t1: { values: [5, 7] } },
        answer: "Q / (4 * t2)", decimals: 1,
        distractors: ["Q / (2 * t2)", "Q / t2", "Q / (8 * t2)", "Q / (4 * t1)"],
        figure: (v, f) => {
          const s = f.svg(340, 170), K = { x: 50, r: 24, q: "+", et: "K", lab: muC(f, v.Q) }, L = { x: 130, r: 24, q: "", et: "L", lab: "0" }, M = { x: 210, r: 24, q: "", et: "M", lab: "0" };
          kureler(f, s, [K, L, M]);
          notlar(f, s, ["K–L: " + f.n(v.t1) + " ms", "K–M: " + f.n(v.t2) + " ms"]);
          return s;
        },
        text: X((w) => w("Yalıtkan ayaklar üzerindeki özdeş iletken K, L ve M kürelerinden K'nin yükü +{Q} μC, L ve M yüksüzdür. K önce L'ye dokunduruluyor; yük dengesi {t1} ms'de kuruluyor ve küreler ayrılıyor. Sonra K, M'ye dokunduruluyor ve denge {t2} ms'de kuruluyor. İkinci dokunma sırasında K ile M arasındaki ortalama akım kaç mA'dir?",
          "Of the identical conducting spheres K, L and M on insulating stands, K carries +{Q} μC while L and M are uncharged. K is first touched to L; equilibrium is reached in {t1} ms and the spheres are separated. Then K is touched to M, and equilibrium is reached in {t2} ms. What is the average current between K and M during the second contact, in mA?",
          "Von den gleichen leitenden Kugeln K, L und M auf isolierenden Füßen trägt K die Ladung +{Q} μC, L und M sind ungeladen. Zuerst berührt K die Kugel L; das Gleichgewicht stellt sich in {t1} ms ein, dann werden sie getrennt. Danach berührt K die Kugel M, und das Gleichgewicht stellt sich in {t2} ms ein. Wie groß ist die mittlere Stromstärke zwischen K und M bei der zweiten Berührung, in mA?")),
        steps: X((w) => [
          w("Birinci dokunmadan sonra K'nin yükü {Q}/2 = {=Q/2} μC olur.", "After the first contact K carries {Q}/2 = {=Q/2} μC.", "Nach der ersten Berührung trägt K {Q}/2 = {=Q/2} μC."),
          w("İkinci dokunmada M, {=Q/2} μC'un yarısını alır: Δq = {=Q/4} μC → I = {=Q/4}/{t2} = {=Q/(4*t2):1} mA.", "On the second contact M receives half of {=Q/2} μC: Δq = {=Q/4} μC → I = {=Q/4}/{t2} = {=Q/(4*t2):1} mA.", "Bei der zweiten Berührung erhält M die Hälfte von {=Q/2} μC: Δq = {=Q/4} μC → I = {=Q/4}/{t2} = {=Q/(4*t2):1} mA.")]),
      },
    ],
  });

  // ---------- Van de Graaff üreteci: kubbe + yalıtkan sütun + kayış ----------
  const vdg = (f, s, x, R, et) => {
    const yc = 30 + R, yb = 150, w = 26;
    s.add(f.rect(x - w / 2, yc + R - 6, w, yb - (yc + R - 6), "ghost"), f.rect(x - 30, yb, 60, 12, "obj", 2));
    s.add(f.line(x - 6, yc + R - 2, x - 6, yb - 6, "thin"), f.line(x + 6, yc + R - 2, x + 6, yb - 6, "thin"), f.circle(x, yb - 6, 6), f.circle(x, yc + R - 2, 6));
    s.add(f.yukluKure(x, yc, R, "+", { et }));
    return { x, yc, R };
  };
  const kucukKure = (f, s, k) => { s.add(f.yukluKure(k.x, kmerk(k), k.r, k.q, { et: k.et, ayak: AYAK, n: 6 })); if (k.lab) s.add(f.text(k.x, TABAN + 18, k.lab, { size: 12 })); };

  // ---------- fiz10-elektrostatik-yuk-biriktirme-zor (10 | elektrostatik | zor) ----------
  // Sabit akımla taşınan yük q = I·t (1 μA·s = 1 μC, 1 nA·s = 1 nC); iletkenler birleşince yükler yarıçapla orantılı paylaşılır.
  QB.add({
    id: "fiz10-elektrostatik-yuk-biriktirme-zor", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
    aile: "aile102",
    unit: "μC", decimals: 1,
    scenarios: [
      { // k1 kubbe I·t ile yüklenir, sonra küçük küreye telle bağlanır → küçük kürenin yükü
        vars: { I: { values: [2, 4, 5] }, t: { values: [10, 20, 30] }, R1: { values: [20, 30] }, R2: { values: [5, 10] } },
        answer: "I * t * R2 / (R1 + R2)",
        distractors: ["I * t / 2", "I * t * R1 / (R1 + R2)", "I * t * R2 / R1", "I * t"],
        figure: (v, f) => {
          const s = f.svg(340, 170), d = vdg(f, s, 70, 1.3 * v.R1, "K"), L = { x: 210, r: Math.max(10, 1.3 * v.R2), q: "", et: "L", lab: "0" };
          kucukKure(f, s, L);
          s.add(f.polyline([[d.x + d.R, d.yc], [160, d.yc], [160, kmerk(L)], [L.x - L.r, kmerk(L)]], "dash"));
          notlar(f, s, ["I = " + f.n(v.I) + " μA", "t = " + f.n(v.t) + " s", "R_K = " + f.n(v.R1) + " cm", "r_L = " + f.n(v.R2) + " cm"]);
          return s;
        },
        text: X((w) => w("Başlangıçta yüksüz olan bir Van de Graaff üretecinin kayışı, yarıçapı {R1} cm olan kubbesine (K) {I} μA'lik sabit bir akımla yük taşıyor. {t} s sonra kayış durduruluyor ve kubbe, uzaktaki yarıçapı {R2} cm olan yalıtkan ayaklı yüksüz iletken L küresine uzun ince bir telle bağlanıyor (şekilde kesikli çizgi). Denge kurulduğunda L küresinin yükü kaç μC olur? (Havaya yük kaçağı yoktur.)",
          "The belt of an initially uncharged Van de Graaff generator carries charge to its dome (K), of radius {R1} cm, at a constant current of {I} μA. After {t} s the belt is stopped and the dome is connected by a long thin wire (dashed in the figure) to a distant uncharged conducting sphere L of radius {R2} cm on an insulating stand. What is the charge on L at equilibrium, in μC? (No charge leaks into the air.)",
          "Das Band eines anfangs ungeladenen Van-de-Graaff-Generators transportiert mit der konstanten Stromstärke {I} μA Ladung auf seine Kuppel (K) mit dem Radius {R1} cm. Nach {t} s wird das Band gestoppt, und die Kuppel wird mit einem langen dünnen Draht (gestrichelt) mit der weit entfernten ungeladenen leitenden Kugel L (Radius {R2} cm, isolierender Fuß) verbunden. Welche Ladung trägt L im Gleichgewicht, in μC? (Keine Ladung entweicht in die Luft.)")),
        steps: X((w) => [
          w("Kubbede biriken yük Q = I·t = {I} μA · {t} s = {=I*t} μC.", "Charge collected on the dome Q = I·t = {I} μA · {t} s = {=I*t} μC.", "Auf der Kuppel gesammelte Ladung Q = I·t = {I} μA · {t} s = {=I*t} μC."),
          w("Telle bağlanınca yükler yarıçaplarla orantılı paylaşılır: q_L = {=I*t}·{R2}/({R1} + {R2}) = {=I*t*R2/(R1+R2):1} μC.", "When connected, the charges are shared in proportion to the radii: q_L = {=I*t}·{R2}/({R1} + {R2}) = {=I*t*R2/(R1+R2):1} μC.", "Nach dem Verbinden verteilt sich die Ladung proportional zu den Radien: q_L = {=I*t}·{R2}/({R1} + {R2}) = {=I*t*R2/(R1+R2):1} μC.")]),
      },
      { // k2 elektron demeti pozitif hedefi önce nötrler, sonra negatif yükler; özdeş küreyle paylaşım
        vars: { q0: { values: [10, 20] }, I: { values: [2, 3, 4] }, t: { values: [20, 30] } },
        answer: "(I * t - q0) / 2", unit: "nC", decimals: 0,
        distractors: ["(I * t + q0) / 2", "I * t / 2", "(I * t - q0) / 4", "2 * (I * t - q0)"],
        figure: (v, f) => {
          const s = f.svg(340, 170), K = { x: 150, r: 26, q: "+", et: "K", lab: nC(f, v.q0) }, L = { x: 240, r: 26, q: "", et: "L", lab: "0" };
          kucukKure(f, s, K); kucukKure(f, s, L);
          const y = kmerk(K);
          s.add(f.rect(10, y - 12, 54, 24, "obj", 3), f.text(37, y + 4, "e⁻", { size: 12 }), f.arrow(66, y, K.x - K.r - 6, y, "dash"));
          notlar(f, s, ["I = " + f.n(v.I) + " nA", "t = " + f.n(v.t) + " s"]);
          return s;
        },
        text: X((w) => w("Yalıtkan ayaklı iletken K küresinin yükü +{q0} nC'tur. Bir elektron tabancası, K küresine {I} nA'lik sabit akım oluşturan bir elektron demeti {t} s boyunca gönderiyor; elektronların hepsi kürede kalıyor. Demet kesildikten sonra K, kendisiyle özdeş, yalıtkan ayaklı yüksüz iletken L küresine dokundurulup ayrılıyor. L küresi negatif yüklenir; L'nin yükünün büyüklüğü kaç nC'tur?",
          "Conducting sphere K on an insulating stand carries +{q0} nC. An electron gun sends a beam of electrons forming a constant current of {I} nA onto K for {t} s; all the electrons stay on the sphere. After the beam is switched off, K is touched to an identical uncharged conducting sphere L on an insulating stand and separated. L becomes negatively charged; what is the magnitude of L's charge, in nC?",
          "Die leitende Kugel K auf einem isolierenden Fuß trägt +{q0} nC. Eine Elektronenkanone schickt {t} s lang einen Elektronenstrahl mit der konstanten Stromstärke {I} nA auf K; alle Elektronen bleiben auf der Kugel. Danach wird K mit der gleichen ungeladenen leitenden Kugel L (isolierender Fuß) in Berührung gebracht und getrennt. L wird negativ geladen; wie groß ist der Betrag der Ladung von L, in nC?")),
        steps: X((w) => [
          w("Demetle gelen negatif yük: I·t = {I} nA · {t} s = {=I*t} nC → K'nin yükü +{q0} − {=I*t} = −{=I*t-q0} nC.", "Negative charge brought by the beam: I·t = {I} nA · {t} s = {=I*t} nC → K's charge +{q0} − {=I*t} = −{=I*t-q0} nC.", "Vom Strahl gebrachte negative Ladung: I·t = {I} nA · {t} s = {=I*t} nC → Ladung von K: +{q0} − {=I*t} = −{=I*t-q0} nC."),
          w("Özdeş kürelerle eşit paylaşım: L'nin yükü −{=I*t-q0}/2 = −{=(I*t-q0)/2} nC; büyüklüğü {=(I*t-q0)/2} nC.", "Equal sharing between identical spheres: L's charge −{=I*t-q0}/2 = −{=(I*t-q0)/2} nC; magnitude {=(I*t-q0)/2} nC.", "Gleiche Aufteilung zwischen gleichen Kugeln: Ladung von L −{=I*t-q0}/2 = −{=(I*t-q0)/2} nC; Betrag {=(I*t-q0)/2} nC.")]),
      },
      { // k3 ters: kubbe küçük küreye bağlıyken yükleniyor → küçük kürenin yükü q2 olana kadar geçen süre
        vars: { I: { values: [1, 2, 5] }, R1: { values: [20, 30] }, R2: { values: [5, 10] }, q2: { values: [5, 10, 15] } },
        answer: "q2 * (R1 + R2) / (R2 * I)", unit: "s",
        distractors: ["q2 / I", "q2 * R1 / (R2 * I)", "2 * q2 / I", "q2 * (R1 + R2) / (R1 * I)"],
        figure: (v, f) => {
          const s = f.svg(340, 170), d = vdg(f, s, 70, 1.3 * v.R1, "K"), L = { x: 210, r: Math.max(10, 1.3 * v.R2), q: v.R2 < 10 ? "" : "+", et: "L", lab: "q_L = " + f.n(v.q2) + " μC" };
          kucukKure(f, s, L);
          s.add(f.polyline([[d.x + d.R, d.yc], [160, d.yc], [160, kmerk(L)], [L.x - L.r, kmerk(L)]], "ln"));
          notlar(f, s, ["I = " + f.n(v.I) + " μA", "R_K = " + f.n(v.R1) + " cm", "r_L = " + f.n(v.R2) + " cm"]);
          return s;
        },
        text: X((w) => w("Başlangıçta yüksüz olan bir Van de Graaff üretecinin yarıçapı {R1} cm olan kubbesi (K), uzaktaki yarıçapı {R2} cm olan yüksüz iletken L küresine uzun ince bir telle sürekli bağlıdır. Kayış kubbeye {I} μA'lik sabit akımla yük taşıyor ve yük, iki küre arasında her an dengede paylaşılıyor. L küresinin yükü kaç saniyede {q2} μC olur? (Havaya yük kaçağı yoktur.)",
          "The dome (K), of radius {R1} cm, of an initially uncharged Van de Graaff generator is permanently connected by a long thin wire to a distant uncharged conducting sphere L of radius {R2} cm. The belt carries charge to the dome at a constant current of {I} μA, and the charge is shared between the two spheres in equilibrium at every moment. After how many seconds does L carry {q2} μC? (No charge leaks into the air.)",
          "Die Kuppel (K, Radius {R1} cm) eines anfangs ungeladenen Van-de-Graaff-Generators ist ständig über einen langen dünnen Draht mit der weit entfernten ungeladenen leitenden Kugel L (Radius {R2} cm) verbunden. Das Band transportiert mit der konstanten Stromstärke {I} μA Ladung auf die Kuppel, und die Ladung verteilt sich jederzeit im Gleichgewicht auf beide Kugeln. Nach wie vielen Sekunden trägt L {q2} μC? (Keine Ladung entweicht in die Luft.)")),
        steps: X((w) => [
          w("L, toplam yükün {R2}/({R1} + {R2}) kesrini taşır: toplam yük Q = {q2}·({R1} + {R2})/{R2} = {=q2*(R1+R2)/R2:1} μC.", "L carries the fraction {R2}/({R1} + {R2}) of the total: total charge Q = {q2}·({R1} + {R2})/{R2} = {=q2*(R1+R2)/R2:1} μC.", "L trägt den Anteil {R2}/({R1} + {R2}) der Gesamtladung: Q = {q2}·({R1} + {R2})/{R2} = {=q2*(R1+R2)/R2:1} μC."),
          w("Bu yükü kayış Q = I·t ile taşır: t = {=q2*(R1+R2)/R2:1}/{I} = {=q2*(R1+R2)/(R2*I):1} s.", "The belt delivers it as Q = I·t: t = {=q2*(R1+R2)/R2:1}/{I} = {=q2*(R1+R2)/(R2*I):1} s.", "Das Band liefert sie als Q = I·t: t = {=q2*(R1+R2)/R2:1}/{I} = {=q2*(R1+R2)/(R2*I):1} s.")]),
      },
      { // k4 yükleme akımı + havaya sızıntı akımı; sonra özdeş küreyle paylaşım
        vars: { I: { values: [8, 10, 12] }, i: { values: [1, 2] }, t: { values: [5, 10] } },
        answer: "(I - i) * t / 2",
        distractors: ["I * t / 2", "(I + i) * t / 2", "(I - i) * t", "(I - i) * t / 4"],
        figure: (v, f) => {
          const s = f.svg(340, 170), d = vdg(f, s, 80, 34, "K"), L = { x: 196, r: 34, q: "", et: "L", lab: "0" };
          kucukKure(f, s, L);
          s.add(f.arrow(d.x - d.R - 2, d.yc - 10, d.x - d.R - 26, d.yc - 24, "dash"), f.arrow(d.x + d.R + 2, d.yc - 10, d.x + d.R + 26, d.yc - 24, "dash"));
          notlar(f, s, [FC(f, "kayış: ", "belt: ", "Band: ") + f.n(v.I) + " μA", FC(f, "sızıntı: ", "leak: ", "Verlust: ") + f.n(v.i) + " μA", "t = " + f.n(v.t) + " s"]);
          return s;
        },
        text: X((w) => w("Başlangıçta yüksüz olan bir Van de Graaff üretecinin kayışı, kubbeye (K) {I} μA'lik sabit akımla yük taşıyor. Nemli havada kubbeden havaya ortalama {i} μA'lik akımla yük kaçıyor. {t} s sonra kayış durduruluyor ve kubbe, kendisiyle özdeş (aynı yarıçaplı), yalıtkan ayaklı yüksüz iletken L küresine dokundurulup ayrılıyor. L küresinin yükü kaç μC olur? (Dokunma anındaki kaçak ihmal edilecek.)",
          "The belt of an initially uncharged Van de Graaff generator carries charge to its dome (K) at a constant current of {I} μA. In humid air, charge leaks from the dome into the air at an average current of {i} μA. After {t} s the belt is stopped and the dome is touched to an identical (same radius) uncharged conducting sphere L on an insulating stand and separated. What is the charge on L, in μC? (Neglect leakage during the contact.)",
          "Das Band eines anfangs ungeladenen Van-de-Graaff-Generators transportiert mit der konstanten Stromstärke {I} μA Ladung auf die Kuppel (K). In feuchter Luft entweicht Ladung von der Kuppel mit einer mittleren Stromstärke von {i} μA. Nach {t} s wird das Band gestoppt, und die Kuppel berührt die gleiche (gleicher Radius) ungeladene leitende Kugel L auf einem isolierenden Fuß und wird getrennt. Welche Ladung trägt L, in μC? (Verlust während der Berührung vernachlässigen.)")),
        steps: X((w) => [
          w("Kubbedeki net akım {I} − {i} = {=I-i} μA → {t} s'de biriken yük Q = {=I-i}·{t} = {=(I-i)*t} μC.", "Net current into the dome {I} − {i} = {=I-i} μA → charge collected in {t} s: Q = {=I-i}·{t} = {=(I-i)*t} μC.", "Netto-Stromstärke zur Kuppel {I} − {i} = {=I-i} μA → in {t} s gesammelt: Q = {=I-i}·{t} = {=(I-i)*t} μC."),
          w("Özdeş kürelerde eşit paylaşım: q_L = {=(I-i)*t}/2 = {=(I-i)*t/2:1} μC.", "Equal sharing between identical spheres: q_L = {=(I-i)*t}/2 = {=(I-i)*t/2:1} μC.", "Gleiche Aufteilung zwischen gleichen Kugeln: q_L = {=(I-i)*t}/2 = {=(I-i)*t/2:1} μC.")]),
      },
      { // k5 yükle–paylaş–yeniden yükle: kubbenin son yükü
        vars: { I: { values: [2, 3] }, t1: { values: [10, 20] }, t2: { values: [5, 10, 15] } },
        answer: "I * t1 / 2 + I * t2", decimals: 0,
        distractors: ["I * (t1 + t2) / 2", "I * (t1 + t2)", "I * t1 / 2", "I * (t1 / 2 + t2) / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 170), d = vdg(f, s, 80, 34, "K"), L = { x: 196, r: 34, q: "", et: "L", lab: "0" };
          kucukKure(f, s, L);
          notlar(f, s, ["I = " + f.n(v.I) + " μA", "t₁ = " + f.n(v.t1) + " s, t₂ = " + f.n(v.t2) + " s"]);
          return s;
        },
        text: X((w) => w("Başlangıçta yüksüz olan bir Van de Graaff üretecinin kayışı, kubbeye (K) {I} μA'lik sabit akımla {t1} s boyunca yük taşıyor. Sonra kayış durduruluyor; kubbe, kendisiyle özdeş, yalıtkan ayaklı yüksüz iletken L küresine dokundurulup ayrılıyor. Ardından kayış yeniden çalıştırılıp aynı akımla {t2} s daha yük taşıyor. Kubbenin son yükü kaç μC olur? (Havaya yük kaçağı yoktur.)",
          "The belt of an initially uncharged Van de Graaff generator carries charge to its dome (K) at a constant current of {I} μA for {t1} s. Then the belt is stopped; the dome is touched to an identical uncharged conducting sphere L on an insulating stand and separated. The belt is then restarted and carries charge at the same current for another {t2} s. What is the final charge on the dome, in μC? (No charge leaks into the air.)",
          "Das Band eines anfangs ungeladenen Van-de-Graaff-Generators transportiert {t1} s lang mit der konstanten Stromstärke {I} μA Ladung auf die Kuppel (K). Dann wird das Band gestoppt; die Kuppel berührt die gleiche ungeladene leitende Kugel L auf einem isolierenden Fuß und wird getrennt. Danach läuft das Band wieder und transportiert weitere {t2} s mit derselben Stromstärke. Welche Endladung trägt die Kuppel, in μC? (Keine Ladung entweicht in die Luft.)")),
        steps: X((w) => [
          w("İlk yükleme: {I}·{t1} = {=I*t1} μC; özdeş L ile paylaşınca kubbede {=I*t1/2} μC kalır.", "First charging: {I}·{t1} = {=I*t1} μC; after sharing with the identical L, {=I*t1/2} μC remain on the dome.", "Erstes Laden: {I}·{t1} = {=I*t1} μC; nach dem Teilen mit der gleichen L bleiben {=I*t1/2} μC auf der Kuppel."),
          w("İkinci yükleme {I}·{t2} = {=I*t2} μC ekler: son yük {=I*t1/2} + {=I*t2} = {=I*t1/2+I*t2} μC.", "The second charging adds {I}·{t2} = {=I*t2} μC: final charge {=I*t1/2} + {=I*t2} = {=I*t1/2+I*t2} μC.", "Das zweite Laden fügt {I}·{t2} = {=I*t2} μC hinzu: Endladung {=I*t1/2} + {=I*t2} = {=I*t1/2+I*t2} μC.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
