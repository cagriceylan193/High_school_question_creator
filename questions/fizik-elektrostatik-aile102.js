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

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
