// FİZİK · elektrostatik (10. sınıf, zor) — aile-29 (#44): içi boş iletken küre, yarıçapın yük paylaşımından
// çıkarılması ve yüzey yük yoğunluğu. Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile29.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";
  const tam = (e) => "abs((" + e + ") - round(" + e + ")) < 0.000001";
  const isaret = (q) => (q > 0 ? "+" : q < 0 ? "−" : "");
  const muC = (f, q) => (q === 0 ? FC(f, "nötr", "neutral", "neutral") : (q > 0 ? "+" : "−") + f.n(Math.abs(q)) + " μC");

  // küçük küre: kenara binmesin diye tek, ortada işaret
  const kucukKure = (f, x, y, R, sg) => f.circle(x, y, R) + (sg ? f.text(x, y, sg, { size: 11 }) : "");

  // ---------- Küre sahnesi ----------
  // items: [{x, R, q (sayı: işaret ve etiket; null: işaretsiz), et, lab, bos (içi boş, ağzı açık), toprak, icinde (küçük küre)}]
  const kureSahne = (f, items, o = {}) => {
    const nn = (o.not || []).length, Rm = Math.max(...items.map((k) => k.R)), cy = o.cy || 34 + Rm + (items.some((k) => k.icinde) ? 12 : 0) + 18 * nn;
    const H = o.H || cy + Rm + (items.some((k) => k.r) ? 82 : 64), s = f.svg(360, H);
    items.forEach((k) => {
      const yb = cy + k.R;
      s.add(f.line(k.x, yb, k.x, yb + 22, "ln thick"), f.line(k.x - 14, yb + 22, k.x + 14, yb + 22));
      if (k.bos) {
        // içi boş küre: üstte açıklığı olan kalın kabuk (dış ve iç yay, uçları kapalı)
        const nok = (r, a0, a1) => { const p = []; for (let i = 0; i <= 40; i++) { const a = a0 + ((a1 - a0) * i) / 40; p.push((k.x + r * Math.cos(a)).toFixed(1) + "," + (cy - r * Math.sin(a)).toFixed(1)); } return p; };
        const a0 = (115 * Math.PI) / 180, a1 = (425 * Math.PI) / 180;
        s.add(f.path("M" + nok(k.R, a0, a1).join(" L") + " L" + nok(k.R - 6, a1, a0).join(" L") + " Z", "obj"));
        const sg = typeof k.q === "number" ? isaret(k.q) : (k.q || "");
        if (sg) for (let i = 0; i < 10; i++) { const a = (2 * Math.PI * (i + 0.5)) / 10; if (Math.abs(Math.sin(a)) > 0.9) continue; s.add(f.text(k.x + (k.R + 9) * Math.cos(a), cy - (k.R + 9) * Math.sin(a), sg, { size: 11 })); }
        if (k.et) s.add(f.text(k.x - k.R - 6, cy - k.R + 8, k.et, { a: "end", cls: "b" }));
      } else {
        const sg = typeof k.q === "number" ? isaret(k.q) : (k.q || "");
        s.add(k.R < 24 ? kucukKure(f, k.x, cy, k.R, sg) : f.yukluKure(k.x, cy, k.R, sg, { n: 8 }));
        if (k.et) s.add(f.text(k.x, cy - k.R - 12, k.et, { cls: "b" }));
      }
      if (k.icinde) s.add(f.line(k.x, cy + 4 - k.icinde.R, k.x, 6, "thin"), kucukKure(f, k.x, cy + 4, k.icinde.R, k.icinde.q), f.text(k.x + 8, 14, k.icinde.et, { a: "start", cls: "b" }));
      if (k.lab) s.add(f.text(k.x, yb + 40, k.lab, { halo: true }));
      if (k.r) s.add(f.text(k.x, yb + 58, k.r, { cls: "mut", halo: true }));
    });
    (o.not || []).forEach((t, i) => s.add(f.text(352, 16 + 18 * i, t, { a: "end", halo: true })));
    return s;
  };

  // ---------- Aile "elektrostatik-ici-bos-kure" (10 | elektrostatik | zor) ----------
  QB.add({
    id: "fiz10-elektrostatik-ici-bos-kure-zor", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
    aile: "elektrostatik-ici-bos-kure",
    unit: "μC", decimals: 0,
    scenarios: [
      { // k1 iç yüzeye dokunma, sonra dıştan dokunma (yarıçaplar oranında paylaşım)
        vars: { a: { values: [6, 12, 18] }, b: { values: [6, 12, 18, 24] }, n: { values: [2, 3, 5] } },
        where: [tam("(a + b) / (n + 1)")],
        answer: "(a + b) / (n + 1)",
        distractors: ["(a + b) / 2", "a / (n + 1)", "(a + b) * n / (n + 1)", "a + b"],
        figure: (v, f) => kureSahne(f, [{ x: 90, R: 18, q: v.a, et: "K", lab: muC(f, v.a), r: "r_{K} = r" }, { x: 240, R: 54, q: v.b, et: "L", bos: true, lab: muC(f, v.b) }], { not: ["r_L = " + f.n(v.n) + "r"] }),
        text: X((w) => w("Yarıçapı r olan iletken K küresinin yükü +{a} μC, yarıçapı {n}r olan ağzı açık içi boş iletken L küresinin yükü +{b} μC'tur. K küresi önce L'nin ağzından içeri sokulup L'nin iç yüzeyine dokundurulup çıkarılıyor. Sonra K, L'ye dışarıdan dokundurulup ayrılıyor. K'nin son yükü kaç μC'tur?",
          "Conducting sphere K of radius r carries +{a} μC, and the hollow conducting sphere L of radius {n}r with an opening carries +{b} μC. K is first put through the opening, touched to the inner surface of L and taken out. Then K is touched to L from the outside and separated. What is the final charge of K, in μC?",
          "Die leitende Kugel K mit dem Radius r trägt +{a} μC, die hohle leitende Kugel L mit Öffnung und dem Radius {n}r trägt +{b} μC. K wird zuerst durch die Öffnung eingeführt, an die Innenfläche von L gehalten und wieder herausgenommen. Dann berührt K die Kugel L von außen und wird getrennt. Wie groß ist die Endladung von K in μC?")),
        steps: X((w) => [
          w("İç yüzeye dokunan cisim yükünün tamamını dış yüzeye verir: K = 0, L = {a} + {b} = {=a+b} μC.", "A body touching the inner surface gives all its charge to the outer surface: K = 0, L = {a} + {b} = {=a+b} μC.", "Ein Körper, der die Innenfläche berührt, gibt seine ganze Ladung an die Außenfläche ab: K = 0, L = {a} + {b} = {=a+b} μC."),
          w("Dıştan dokunmada yük yarıçaplarla orantılı paylaşılır: K = {=a+b}·r/(r + {n}r) = {=a+b}/{=n+1} = {=(a+b)/(n+1)} μC.", "On outside contact the charge is shared in proportion to the radii: K = {=a+b}·r/(r + {n}r) = {=a+b}/{=n+1} = {=(a+b)/(n+1)} μC.", "Bei äußerer Berührung wird im Verhältnis der Radien geteilt: K = {=a+b}·r/(r + {n}r) = {=a+b}/{=n+1} = {=(a+b)/(n+1)} μC.")]),
      },
      { // k2 küçük küre n kez yüklenip içe dokundurulur, sonra L özdeş nötr M ile dokunur
        vars: { q: { values: [4, 6, 8, 10] }, n: { values: [3, 4, 5] } },
        where: [tam("n * q / 2")],
        answer: "n * q / 2",
        distractors: ["n * q", "q / 2", "(n - 1) * q / 2", "n * q / 4"],
        figure: (v, f) => kureSahne(f, [{ x: 110, R: 54, q: null, et: "L", bos: true, lab: FC(f, "nötr", "neutral", "neutral"), icinde: { R: 10, q: "+", et: "K" } }, { x: 270, R: 54, q: 0, et: "M", bos: true, lab: FC(f, "nötr", "neutral", "neutral") }], { not: ["K: +" + f.n(v.q) + " μC × " + f.n(v.n)] }),
        text: X((w) => w("Başlangıçta nötr olan, ağzı açık içi boş iletken L küresinin iç yüzeyine, her seferinde +{q} μC ile yüklenen küçük bir K küresi {n} kez dokundurulup çıkarılıyor. Sonra L, kendisiyle özdeş nötr M küresine dışarıdan dokundurulup ayrılıyor. M'nin son yükü kaç μC'tur?",
          "Small sphere K, charged to +{q} μC each time, is touched {n} times to the inner surface of the initially neutral hollow conducting sphere L with an opening, and taken out each time. Then L is touched from the outside to an identical neutral sphere M and separated. What is the final charge of M, in μC?",
          "Eine kleine Kugel K wird jedes Mal auf +{q} μC aufgeladen und insgesamt {n}-mal an die Innenfläche der anfangs neutralen hohlen leitenden Kugel L mit Öffnung gehalten und wieder herausgenommen. Dann berührt L von außen die gleiche neutrale Kugel M und wird getrennt. Wie groß ist die Endladung von M in μC?")),
        steps: X((w) => [
          w("Her iç dokunuşta K yükünün tamamını L'ye verir: {n} dokunuştan sonra L = {n}·{q} = {=n*q} μC.", "At each inner touch K gives all its charge to L: after {n} touches L = {n}·{q} = {=n*q} μC.", "Bei jeder inneren Berührung gibt K seine ganze Ladung an L ab: nach {n} Berührungen L = {n}·{q} = {=n*q} μC."),
          w("Özdeş küreler eşit paylaşır: M = {=n*q}/2 = {=n*q/2} μC.", "Identical spheres share equally: M = {=n*q}/2 = {=n*q/2} μC.", "Gleiche Kugeln teilen gleichmäßig: M = {=n*q}/2 = {=n*q/2} μC.")]),
      },
      { // k3 iç dokunma, sonra L ile negatif yüklü özdeş M dıştan
        vars: { a: { values: [8, 12, 16] }, b: { values: [4, 8, 12] }, m: { values: [6, 10, 14] } },
        where: ["a + b - m > 0", tam("(a + b - m) / 2")],
        answer: "(a + b - m) / 2",
        distractors: ["(a + b + m) / 2", "(b - m) / 2", "(a - m) / 2", "(a + b - m) / 3"],
        figure: (v, f) => kureSahne(f, [{ x: 55, R: 14, q: v.a, et: "K", lab: muC(f, v.a) }, { x: 170, R: 46, q: v.b, et: "L", bos: true, lab: muC(f, v.b) }, { x: 300, R: 46, q: -v.m, et: "M", bos: true, lab: muC(f, -v.m) }], { not: [FC(f, "L ve M özdeş", "L and M identical", "L und M gleich")] }),
        text: X((w) => w("Küçük iletken K küresinin yükü +{a} μC'tur. Özdeş, ağzı açık içi boş iletken L ve M kürelerinin yükleri sırasıyla +{b} μC ve −{m} μC'tur. K, L'nin içine sokulup iç yüzeyine dokundurularak çıkarılıyor; ardından L ile M dışarıdan birbirine dokundurulup ayrılıyor. M'nin son yükü kaç μC'tur?",
          "Small conducting sphere K carries +{a} μC. The identical hollow conducting spheres L and M with openings carry +{b} μC and −{m} μC. K is put inside L, touched to its inner surface and taken out; then L and M are touched together from the outside and separated. What is the final charge of M, in μC?",
          "Die kleine leitende Kugel K trägt +{a} μC. Die gleichen hohlen leitenden Kugeln L und M mit Öffnung tragen +{b} μC und −{m} μC. K wird in L eingeführt, an die Innenfläche gehalten und herausgenommen; danach berühren sich L und M von außen und werden getrennt. Wie groß ist die Endladung von M in μC?")),
        steps: X((w) => [
          w("İç dokunuşta K'nin tüm yükü L'ye geçer: L = {a} + {b} = {=a+b} μC, K = 0.", "On the inner touch all of K's charge passes to L: L = {a} + {b} = {=a+b} μC, K = 0.", "Bei der inneren Berührung geht K's ganze Ladung auf L über: L = {a} + {b} = {=a+b} μC, K = 0."),
          w("L–M: toplam {=a+b} + (−{m}) = {=a+b-m} μC özdeş kürelerde eşit paylaşılır: M = {=(a+b-m)/2} μC.", "L–M: the total {=a+b} + (−{m}) = {=a+b-m} μC is shared equally by the identical spheres: M = {=(a+b-m)/2} μC.", "L–M: Die Summe {=a+b} + (−{m}) = {=a+b-m} μC wird von den gleichen Kugeln gleich geteilt: M = {=(a+b-m)/2} μC.")]),
      },
      { // k4 ters soru: K'nin ilk yükü
        vars: { x: { values: [6, 12, 18, 24, 30] }, b: { values: [6, 12] }, n: { values: [2, 3, 5] }, s: "(x + b) / (n + 1)" },
        where: [tam("(x + b) / (n + 1)")],
        answer: "x",
        distractors: ["s * (n + 1)", "s * n - b", "2 * s - b", "s * (n + 1) + b"],
        figure: (v, f) => kureSahne(f, [{ x: 90, R: 18, q: "", et: "K", lab: "K = ?", r: "r_{K} = r" }, { x: 240, R: 54, q: v.b, et: "L", bos: true, lab: muC(f, v.b) }], { not: ["r_L = " + f.n(v.n) + "r", FC(f, "K'nin son yükü: +", "final K: +", "K am Ende: +") + f.n(v.s) + " μC"] }),
        text: X((w) => w("Yarıçapı r olan iletken K küresi, yükü +{b} μC olan ve yarıçapı {n}r olan ağzı açık içi boş iletken L küresinin içine sokuluyor, iç yüzeye dokundurulup çıkarılıyor. Sonra K, L'ye dışarıdan dokundurulup ayrılıyor ve K'nin yükü +{s} μC oluyor. K'nin başlangıçtaki yükü kaç μC'tur?",
          "Conducting sphere K of radius r is put inside the hollow conducting sphere L with an opening, of radius {n}r and charge +{b} μC, touched to the inner surface and taken out. Then K is touched to L from the outside and separated, after which K carries +{s} μC. What was the initial charge of K, in μC?",
          "Die leitende Kugel K mit dem Radius r wird in die hohle leitende Kugel L mit Öffnung (Radius {n}r, Ladung +{b} μC) eingeführt, an die Innenfläche gehalten und herausgenommen. Dann berührt K die Kugel L von außen und wird getrennt; danach trägt K +{s} μC. Wie groß war die Anfangsladung von K in μC?")),
        steps: X((w) => [
          w("Dıştan dokunmada K, toplamın r/(r + {n}r) = 1/{=n+1} kesrini alır: toplam = {s}·{=n+1} = {=s*(n+1)} μC.", "On outside contact K takes the fraction r/(r + {n}r) = 1/{=n+1} of the total: total = {s}·{=n+1} = {=s*(n+1)} μC.", "Bei äußerer Berührung erhält K den Anteil r/(r + {n}r) = 1/{=n+1}: Gesamt = {s}·{=n+1} = {=s*(n+1)} μC."),
          w("Bu toplam, iç dokunuştan sonra L'de toplanan yüktür: q<sub>K</sub> + {b} = {=s*(n+1)} → q<sub>K</sub> = {=s*(n+1)-b} μC.", "This total is what gathered on L after the inner touch: q<sub>K</sub> + {b} = {=s*(n+1)} → q<sub>K</sub> = {=s*(n+1)-b} μC.", "Diese Summe sammelte sich nach der inneren Berührung auf L: q<sub>K</sub> + {b} = {=s*(n+1)} → q<sub>K</sub> = {=s*(n+1)-b} μC.")]),
      },
      { // k5 dokunmadan içe sokma, topraklama; sonra L ile M paylaşımı
        vars: { q: { values: [6, 12, 18, 24] }, m: { values: [2, 3] } },
        where: [tam("q * m / (1 + m)")],
        answer: "-q * m / (1 + m)",
        distractors: ["-q * m * m / (1 + m * m)", "-q / (1 + m)", "-q / 2", "-q"],
        figure: (v, f) => kureSahne(f, [{ x: 110, R: 50, q: null, et: "L", bos: true, lab: FC(f, "nötr", "neutral", "neutral"), icinde: { R: 10, q: "+", et: "K: +" + f.n(v.q) + " μC" } }, { x: 280, R: 50, q: 0, et: "M", lab: FC(f, "nötr", "neutral", "neutral") }], { not: ["r_M = " + f.n(v.m) + "·r_L"] }),
        text: X((w) => w("Yükü +{q} μC olan küçük K küresi, yalıtkan bir iple, nötr ve ağzı açık içi boş iletken L küresinin içine hiçbir yere değmeden indiriliyor. K içerideyken L kısa süre topraklanıp toprak bağlantısı kesiliyor; sonra K yine değmeden dışarı çıkarılıyor. Ardından L, yarıçapı L'ninkinin {m} katı olan nötr iletken M küresine dokundurulup ayrılıyor. M'nin son yükü kaç μC'tur?",
          "Small sphere K carrying +{q} μC is lowered on an insulating thread into the neutral hollow conducting sphere L with an opening, without touching it. While K is inside, L is earthed briefly and the earth connection is removed; then K is taken out, again without touching. Next, L is touched to the neutral conducting sphere M whose radius is {m} times that of L, and separated. What is the final charge of M, in μC?",
          "Die kleine Kugel K mit +{q} μC wird an einem isolierenden Faden berührungsfrei in die neutrale hohle leitende Kugel L mit Öffnung gesenkt. Während K innen ist, wird L kurz geerdet und die Erdverbindung entfernt; dann wird K berührungsfrei herausgenommen. Danach berührt L die neutrale leitende Kugel M, deren Radius das {m}-fache von L ist, und wird getrennt. Wie groß ist die Endladung von M in μC?")),
        steps: X((w) => [
          w("K, L'nin iç yüzeyinde −{q} μC, dış yüzeyinde +{q} μC toplar. Topraklama dış yüzdeki +{q} μC'u boşaltır; K çıkınca L'de −{q} μC kalır.", "K gathers −{q} μC on L's inner surface and +{q} μC on its outer surface. Earthing drains the outer +{q} μC; after K is removed L keeps −{q} μC.", "K sammelt −{q} μC auf der Innenfläche und +{q} μC auf der Außenfläche von L. Die Erdung leitet die äußeren +{q} μC ab; nach dem Herausnehmen von K bleibt L mit −{q} μC."),
          w("L–M: −{q} μC yarıçaplar oranında (1 : {m}) paylaşılır: M = −{q}·{m}/{=1+m} = {=-q*m/(1+m)} μC.", "L–M: −{q} μC is shared in the ratio of the radii (1 : {m}): M = −{q}·{m}/{=1+m} = {=-q*m/(1+m)} μC.", "L–M: −{q} μC wird im Verhältnis der Radien (1 : {m}) geteilt: M = −{q}·{m}/{=1+m} = {=-q*m/(1+m)} μC.")]),
      },
    ],
  });

  // ---------- Aile "elektrostatik-yaricap-cikarim" (10 | elektrostatik | zor) ----------
  QB.add({
    id: "fiz10-elektrostatik-yaricap-cikarim-zor", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
    aile: "elektrostatik-yaricap-cikarim",
    unit: "μC", decimals: 1,
    scenarios: [
      { // k1 K nötr L'ye dokunur (q1), sonra L ile özdeş nötr L'ye dokunur
        vars: { q: { values: [16, 36, 48, 72] }, n: { values: [1, 2, 3] }, q1: "q / (1 + n)" },
        where: [tam("q / (1 + n)"), tieYok("q / ((1 + n) * (1 + n))", 10)],
        answer: "q1 * q1 / q",
        distractors: ["q1 / 2", "q1 * (q - q1) / q", "q - q1", "q1 / (1 + n * n)"],
        figure: (v, f) => kureSahne(f, [{ x: 70, R: 20, q: v.q, et: "K", lab: muC(f, v.q) }, { x: 180, R: 40, q: 0, et: "L", lab: FC(f, "nötr", "neutral", "neutral") }, { x: 295, R: 40, q: 0, et: "L′", lab: FC(f, "nötr", "neutral", "neutral") }], { not: [FC(f, "1. dokunuştan sonra K: +", "after touch 1, K: +", "nach Berührung 1, K: +") + f.n(v.q1) + " μC"] }),
        text: X((w) => w("+{q} μC yüklü iletken K küresi nötr iletken L küresine dokundurulup ayrılınca K'nin yükü +{q1} μC oluyor. Sonra K, L ile özdeş başka bir nötr L′ küresine dokundurulup ayrılıyor. K'nin son yükü kaç μC'tur?",
          "Conducting sphere K with +{q} μC is touched to the neutral conducting sphere L and separated, after which K carries +{q1} μC. Then K is touched to another neutral sphere L′ identical to L and separated. What is the final charge of K, in μC?",
          "Die leitende Kugel K mit +{q} μC berührt die neutrale leitende Kugel L und wird getrennt; danach trägt K +{q1} μC. Dann berührt K eine weitere neutrale Kugel L′, die gleich L ist, und wird getrennt. Wie groß ist die Endladung von K in μC?")),
        steps: X((w) => [
          w("İlk dokunuşta K, toplamın r<sub>K</sub>/(r<sub>K</sub> + r<sub>L</sub>) kesrini tutar: {q1}/{q} = {=1/(1+n):3}.", "In the first touch K keeps the fraction r<sub>K</sub>/(r<sub>K</sub> + r<sub>L</sub>) of the total: {q1}/{q} = {=1/(1+n):3}.", "Bei der ersten Berührung behält K den Anteil r<sub>K</sub>/(r<sub>K</sub> + r<sub>L</sub>): {q1}/{q} = {=1/(1+n):3}."),
          w("L′ aynı yarıçaplı olduğundan K yine aynı kesri tutar: K = {q1}·{=1/(1+n):3} = {=q1*q1/q:1} μC.", "L′ has the same radius, so K again keeps the same fraction: K = {q1}·{=1/(1+n):3} = {=q1*q1/q:1} μC.", "L′ hat denselben Radius, K behält also wieder denselben Anteil: K = {q1}·{=1/(1+n):3} = {=q1*q1/q:1} μC.")]),
      },
      { // k2 yüklü iki kürenin dokunmasından L'nin yarıçapı
        vars: { rK: { values: [2, 3, 4] }, n: { values: [2, 3, 4] }, a: { values: [10, 20] }, b: { values: [20, 30, 50] }, s: "(a + b) / (n + 1)", rL: "n * rK" },
        where: [tam("(a + b) / (n + 1)")],
        answer: "rL", unit: "cm", decimals: 0,
        distractors: ["rK * (a + b) / s", "rK * b / a", "rK * (a + b) / (2 * s)", "rK * s / a"],
        figure: (v, f) => kureSahne(f, [{ x: 90, R: 20, q: v.a, et: "K", lab: muC(f, v.a), r: "r_K = " + f.n(v.rK) + " cm" }, { x: 250, R: 46, q: v.b, et: "L", lab: muC(f, v.b) }], { not: [FC(f, "dokunmadan sonra K: +", "after contact K: +", "nach Kontakt K: +") + f.n(v.s) + " μC", "r_L = ?"] }),
        text: X((w) => w("Yarıçapı {rK} cm olan iletken K küresinin yükü +{a} μC, iletken L küresinin yükü +{b} μC'tur. Küreler birbirine dokundurulup ayrıldığında K'nin yükü +{s} μC oluyor. L küresinin yarıçapı kaç cm'dir?",
          "Conducting sphere K of radius {rK} cm carries +{a} μC and conducting sphere L carries +{b} μC. When the spheres are touched together and separated, K carries +{s} μC. What is the radius of sphere L, in cm?",
          "Die leitende Kugel K mit dem Radius {rK} cm trägt +{a} μC, die leitende Kugel L trägt +{b} μC. Nach Berührung und Trennung trägt K +{s} μC. Wie groß ist der Radius der Kugel L in cm?")),
        steps: X((w) => [
          w("Toplam yük {=a+b} μC korunur; K'nin payı {s}/{=a+b} = r<sub>K</sub>/(r<sub>K</sub> + r<sub>L</sub>).", "The total {=a+b} μC is conserved; K's share {s}/{=a+b} = r<sub>K</sub>/(r<sub>K</sub> + r<sub>L</sub>).", "Die Gesamtladung {=a+b} μC bleibt erhalten; Anteil von K {s}/{=a+b} = r<sub>K</sub>/(r<sub>K</sub> + r<sub>L</sub>)."),
          w("r<sub>K</sub> + r<sub>L</sub> = {rK}·{=a+b}/{s} = {=rK*(a+b)/s} cm → r<sub>L</sub> = {=rK*(a+b)/s} − {rK} = {=rL} cm.", "r<sub>K</sub> + r<sub>L</sub> = {rK}·{=a+b}/{s} = {=rK*(a+b)/s} cm → r<sub>L</sub> = {=rK*(a+b)/s} − {rK} = {=rL} cm.", "r<sub>K</sub> + r<sub>L</sub> = {rK}·{=a+b}/{s} = {=rK*(a+b)/s} cm → r<sub>L</sub> = {=rK*(a+b)/s} − {rK} = {=rL} cm.")]),
      },
      { // k3 oranı çıkar, sonra K, L ve M aynı anda birbirine dokundurulur
        vars: { q: { values: [24, 36, 48] }, n: { values: [1, 2, 3] }, c: { values: [6, 12] }, q1: "q / (1 + n)" },
        where: [tam("q / (1 + n)"), tieYok("(q + c) * n / (1 + 2 * n)", 10)],
        answer: "(q + c) * n / (1 + 2 * n)",
        distractors: ["(q + c) / 3", "(q + c) * n / (1 + n)", "(q + c) / (1 + 2 * n)", "(q - q1 + c) / 2"],
        figure: (v, f) => kureSahne(f, [{ x: 60, R: 20, q: v.q, et: "K", lab: muC(f, v.q) }, { x: 170, R: 40, q: 0, et: "L", lab: FC(f, "nötr", "neutral", "neutral") }, { x: 290, R: 40, q: v.c, et: "M", lab: muC(f, v.c) }], { not: ["r_M = r_L"] }),
        text: X((w) => w("+{q} μC yüklü iletken K küresi nötr iletken L küresine dokundurulup ayrılınca K'nin yükü +{q1} μC oluyor. Daha sonra K, L ve yarıçapı L'ninkine eşit, +{c} μC yüklü iletken M küresi aynı anda birbirine dokundurulup ayrılıyor. M'nin son yükü kaç μC'tur?",
          "Conducting sphere K with +{q} μC is touched to the neutral conducting sphere L and separated, after which K carries +{q1} μC. Then K, L and the conducting sphere M, whose radius equals that of L and which carries +{c} μC, are touched together at the same time and separated. What is the final charge of M, in μC?",
          "Die leitende Kugel K mit +{q} μC berührt die neutrale leitende Kugel L und wird getrennt; danach trägt K +{q1} μC. Dann werden K, L und die leitende Kugel M (Radius wie L, Ladung +{c} μC) gleichzeitig in Kontakt gebracht und getrennt. Wie groß ist die Endladung von M in μC?")),
        steps: X((w) => [
          w("İlk dokunuştan: r<sub>K</sub>/(r<sub>K</sub> + r<sub>L</sub>) = {q1}/{q} → r<sub>L</sub> = {=n}·r<sub>K</sub>; r<sub>M</sub> = {=n}·r<sub>K</sub>.", "From the first touch: r<sub>K</sub>/(r<sub>K</sub> + r<sub>L</sub>) = {q1}/{q} → r<sub>L</sub> = {=n}·r<sub>K</sub>; r<sub>M</sub> = {=n}·r<sub>K</sub>.", "Aus der ersten Berührung: r<sub>K</sub>/(r<sub>K</sub> + r<sub>L</sub>) = {q1}/{q} → r<sub>L</sub> = {=n}·r<sub>K</sub>; r<sub>M</sub> = {=n}·r<sub>K</sub>."),
          w("Toplam {q} + {c} = {=q+c} μC, oran 1 : {n} : {n} ile paylaşılır: M = {=q+c}·{n}/{=1+2*n} = {=(q+c)*n/(1+2*n):1} μC.", "The total {q} + {c} = {=q+c} μC is shared in the ratio 1 : {n} : {n}: M = {=q+c}·{n}/{=1+2*n} = {=(q+c)*n/(1+2*n):1} μC.", "Die Summe {q} + {c} = {=q+c} μC wird im Verhältnis 1 : {n} : {n} geteilt: M = {=q+c}·{n}/{=1+2*n} = {=(q+c)*n/(1+2*n):1} μC.")]),
      },
      { // k4 oranı çıkar, K topraklanır, sonra K yine L'ye dokunur
        vars: { q: { values: [24, 36, 48, 60] }, n: { values: [1, 2, 3] }, q1: "q / (1 + n)" },
        where: [tam("q / (1 + n)"), tieYok("(q - q1) / (1 + n)", 10)],
        answer: "(q - q1) / (1 + n)",
        distractors: ["(q - q1) / 2", "q1 / (1 + n)", "(q - q1) * n / (1 + n)", "q - q1"],
        figure: (v, f) => kureSahne(f, [{ x: 100, R: 20, q: v.q, et: "K", lab: muC(f, v.q) }, { x: 240, R: 44, q: 0, et: "L", lab: FC(f, "nötr", "neutral", "neutral") }], { not: [FC(f, "1. dokunuştan sonra K: +", "after touch 1, K: +", "nach Berührung 1, K: +") + f.n(v.q1) + " μC"] }),
        text: X((w) => w("+{q} μC yüklü iletken K küresi nötr iletken L küresine dokundurulup ayrılınca K'nin yükü +{q1} μC oluyor. Sonra K topraklanıp toprak bağlantısı kesiliyor ve K yeniden L'ye dokundurulup ayrılıyor. K'nin son yükü kaç μC'tur?",
          "Conducting sphere K with +{q} μC is touched to the neutral conducting sphere L and separated, after which K carries +{q1} μC. Then K is earthed, the earth connection is removed, and K is touched to L again and separated. What is the final charge of K, in μC?",
          "Die leitende Kugel K mit +{q} μC berührt die neutrale leitende Kugel L und wird getrennt; danach trägt K +{q1} μC. Dann wird K geerdet, die Erdverbindung entfernt, und K berührt L erneut und wird getrennt. Wie groß ist die Endladung von K in μC?")),
        steps: X((w) => [
          w("İlk dokunuştan K'nin payı {q1}/{q} = 1/{=1+n}, L'de {=q-q1} μC kalır. Topraklanan K boşalır: K = 0.", "From the first touch K's share is {q1}/{q} = 1/{=1+n}, leaving {=q-q1} μC on L. Earthing empties K: K = 0.", "Aus der ersten Berührung ist K's Anteil {q1}/{q} = 1/{=1+n}, auf L bleiben {=q-q1} μC. Die Erdung entlädt K: K = 0."),
          w("İkinci dokunuşta K yine 1/{=1+n} kesrini alır: K = {=q-q1}/{=1+n} = {=(q-q1)/(1+n):1} μC.", "In the second touch K again takes 1/{=1+n}: K = {=q-q1}/{=1+n} = {=(q-q1)/(1+n):1} μC.", "Bei der zweiten Berührung erhält K wieder 1/{=1+n}: K = {=q-q1}/{=1+n} = {=(q-q1)/(1+n):1} μC.")]),
      },
      { // k5 yüzde kayıp, sonra L ile özdeş negatif yüklü N küresi
        vars: { q: { values: [20, 40, 60] }, p: { values: [60, 75, 80] }, c: { values: [4, 8, 12] }, k1: "q * (100 - p) / 100" },
        where: ["k1 - c > 0", tieYok("(k1 - c) * (100 - p) / 100", 10)],
        answer: "(k1 - c) * (100 - p) / 100",
        distractors: ["(k1 - c) / 2", "(k1 + c) * (100 - p) / 100", "(k1 - c) * p / 100", "k1 - c"],
        figure: (v, f) => kureSahne(f, [{ x: 70, R: 18, q: v.q, et: "K", lab: muC(f, v.q) }, { x: 180, R: 40, q: 0, et: "L", lab: FC(f, "nötr", "neutral", "neutral") }, { x: 295, R: 40, q: -v.c, et: "N", lab: muC(f, -v.c) }], { not: ["r_N = r_L"] }),
        text: X((w) => w("+{q} μC yüklü iletken K küresi nötr iletken L küresine dokundurulup ayrılınca K yükünün yüzde {p} kadarını L'ye veriyor. Sonra K, yarıçapı L'ninkine eşit ve −{c} μC yüklü iletken N küresine dokundurulup ayrılıyor. K'nin son yükü kaç μC'tur?",
          "Conducting sphere K with +{q} μC is touched to the neutral conducting sphere L and separated, giving {p}% of its charge to L. Then K is touched to the conducting sphere N, whose radius equals that of L and which carries −{c} μC, and separated. What is the final charge of K, in μC?",
          "Die leitende Kugel K mit +{q} μC berührt die neutrale leitende Kugel L und wird getrennt; dabei gibt K {p} % ihrer Ladung an L ab. Dann berührt K die leitende Kugel N (Radius wie L, Ladung −{c} μC) und wird getrennt. Wie groß ist die Endladung von K in μC?")),
        steps: X((w) => [
          w("K'de yüzde {=100-p} kalır: {=k1:1} μC; bu oran r<sub>K</sub>/(r<sub>K</sub> + r<sub>L</sub>) = {=(100-p)/100:2} demektir.", "K keeps {=100-p}%: {=k1:1} μC; this means r<sub>K</sub>/(r<sub>K</sub> + r<sub>L</sub>) = {=(100-p)/100:2}.", "K behält {=100-p} %: {=k1:1} μC; also r<sub>K</sub>/(r<sub>K</sub> + r<sub>L</sub>) = {=(100-p)/100:2}."),
          w("K–N: toplam {=k1:1} − {c} = {=k1-c:1} μC; K aynı kesri alır: {=k1-c:1}·{=(100-p)/100:2} = {=(k1-c)*(100-p)/100:1} μC.", "K–N: total {=k1:1} − {c} = {=k1-c:1} μC; K takes the same fraction: {=k1-c:1}·{=(100-p)/100:2} = {=(k1-c)*(100-p)/100:1} μC.", "K–N: Summe {=k1:1} − {c} = {=k1-c:1} μC; K erhält denselben Anteil: {=k1-c:1}·{=(100-p)/100:2} = {=(k1-c)*(100-p)/100:1} μC.")]),
      },
    ],
  });

  // ---------- Aile "elektrostatik-yuk-yogunlugu" (10 | elektrostatik | zor) ----------
  QB.add({
    id: "fiz10-elektrostatik-yuk-yogunlugu-zor", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
    aile: "elektrostatik-yuk-yogunlugu",
    unit: "", decimals: 2,
    scenarios: [
      { // k1 dokunmadan sonra yoğunluk oranı
        vars: { rK: { values: [2, 3, 4] }, rL: { values: [5, 6, 8, 9] }, a: { values: [12, 18] }, b: { values: [6, 24] } },
        where: [tieYok("rL / rK", 100)],
        answer: "rL / rK",
        distractors: ["rK / rL", "(rL / rK) * (rL / rK)", "1", "(rK / rL) * (rK / rL)"],
        figure: (v, f) => kureSahne(f, [{ x: 90, R: 18, q: v.a, et: "K", lab: muC(f, v.a), r: "r_{K} = " + f.n(v.rK) + " cm" }, { x: 240, R: 46, q: v.b, et: "L", lab: muC(f, v.b), r: "r_{L} = " + f.n(v.rL) + " cm" }], { not: ["σ_K / σ_L = ?"] }),
        text: X((w) => w("Yarıçapları {rK} cm ve {rL} cm olan iletken K ve L kürelerinin yükleri sırasıyla +{a} μC ve +{b} μC'tur. Küreler birbirine dokundurulup birbirinden uzaklaştırılıyor. Bu durumda K'nin yüzey yük yoğunluğunun L'ninkine oranı σ<sub>K</sub>/σ<sub>L</sub> kaçtır?",
          "Conducting spheres K and L of radii {rK} cm and {rL} cm carry +{a} μC and +{b} μC. The spheres are touched together and moved apart. What is then the ratio σ<sub>K</sub>/σ<sub>L</sub> of the surface charge density of K to that of L?",
          "Die leitenden Kugeln K und L mit den Radien {rK} cm und {rL} cm tragen +{a} μC und +{b} μC. Sie werden in Kontakt gebracht und voneinander entfernt. Wie groß ist dann das Verhältnis σ<sub>K</sub>/σ<sub>L</sub> der Flächenladungsdichten?")),
        steps: X((w) => [
          w("Dokunmadan sonra yükler yarıçaplarla orantılı: q<sub>K</sub>/q<sub>L</sub> = {rK}/{rL}; toplam {=a+b} μC → q<sub>K</sub> = {=(a+b)*rK/(rK+rL):2} μC, q<sub>L</sub> = {=(a+b)*rL/(rK+rL):2} μC.", "After contact the charges are proportional to the radii: q<sub>K</sub>/q<sub>L</sub> = {rK}/{rL}; total {=a+b} μC → q<sub>K</sub> = {=(a+b)*rK/(rK+rL):2} μC, q<sub>L</sub> = {=(a+b)*rL/(rK+rL):2} μC.", "Nach dem Kontakt sind die Ladungen proportional zu den Radien: q<sub>K</sub>/q<sub>L</sub> = {rK}/{rL}; Summe {=a+b} μC → q<sub>K</sub> = {=(a+b)*rK/(rK+rL):2} μC, q<sub>L</sub> = {=(a+b)*rL/(rK+rL):2} μC."),
          w("σ = q/(4πr²): σ<sub>K</sub>/σ<sub>L</sub> = (q<sub>K</sub>/q<sub>L</sub>)·({rL}/{rK})² = ({rK}/{rL})·({rL}/{rK})² = {=rL/rK:2}.", "σ = q/(4πr²): σ<sub>K</sub>/σ<sub>L</sub> = (q<sub>K</sub>/q<sub>L</sub>)·({rL}/{rK})² = ({rK}/{rL})·({rL}/{rK})² = {=rL/rK:2}.", "σ = q/(4πr²): σ<sub>K</sub>/σ<sub>L</sub> = (q<sub>K</sub>/q<sub>L</sub>)·({rL}/{rK})² = ({rK}/{rL})·({rL}/{rK})² = {=rL/rK:2}.")]),
      },
      { // k2 dokunmadan sonra K'nin yoğunluğu (sayısal)
        vars: { rK: { values: [10, 20] }, rL: { values: [20, 30, 40] }, a: { values: [20, 30] }, b: { values: [10, 40] } },
        where: ["rL > rK", tieYok("(a + b) * rK / (rK + rL) / (12 * rK * rK / 10000)", 1)],
        answer: "(a + b) * rK / (rK + rL) / (12 * rK * rK / 10000)", unit: "μC/m²", decimals: 0,
        distractors: ["(a + b) / 2 / (12 * rK * rK / 10000)", "a / (12 * rK * rK / 10000)", "(a + b) * rL / (rK + rL) / (12 * rK * rK / 10000)", "(a + b) * rK / (rK + rL) / (12 * rL * rL / 10000)"],
        figure: (v, f) => kureSahne(f, [{ x: 90, R: 22, q: v.a, et: "K", lab: muC(f, v.a), r: "r_{K} = " + f.n(v.rK) + " cm" }, { x: 245, R: 44, q: v.b, et: "L", lab: muC(f, v.b), r: "r_{L} = " + f.n(v.rL) + " cm" }], { not: ["π = 3", "σ_K = ?"] }),
        text: X((w) => w("Yarıçapları {rK} cm ve {rL} cm olan iletken K ve L kürelerinin yükleri sırasıyla +{a} μC ve +{b} μC'tur. Küreler birbirine dokundurulup uzaklaştırıldıktan sonra K küresinin yüzey yük yoğunluğu kaç μC/m² olur? (π = 3; küre yüzey alanı 4πr²)",
          "Conducting spheres K and L of radii {rK} cm and {rL} cm carry +{a} μC and +{b} μC. After they are touched together and moved apart, what is the surface charge density of sphere K, in μC/m²? (π = 3; surface area of a sphere 4πr²)",
          "Die leitenden Kugeln K und L mit den Radien {rK} cm und {rL} cm tragen +{a} μC und +{b} μC. Wie groß ist nach Berührung und Trennung die Flächenladungsdichte der Kugel K in μC/m²? (π = 3; Kugeloberfläche 4πr²)")),
        steps: X((w) => [
          w("Yükler yarıçaplarla orantılı paylaşılır: q<sub>K</sub> = {=a+b}·{rK}/{=rK+rL} = {=(a+b)*rK/(rK+rL):2} μC.", "The charges are shared in proportion to the radii: q<sub>K</sub> = {=a+b}·{rK}/{=rK+rL} = {=(a+b)*rK/(rK+rL):2} μC.", "Die Ladungen werden im Verhältnis der Radien geteilt: q<sub>K</sub> = {=a+b}·{rK}/{=rK+rL} = {=(a+b)*rK/(rK+rL):2} μC."),
          w("A<sub>K</sub> = 4·3·({=rK/100:2} m)² = {=12*rK*rK/10000:3} m² → σ<sub>K</sub> = {=(a+b)*rK/(rK+rL):2}/{=12*rK*rK/10000:3} ≈ {=(a+b)*rK/(rK+rL)/(12*rK*rK/10000):0} μC/m².", "A<sub>K</sub> = 4·3·({=rK/100:2} m)² = {=12*rK*rK/10000:3} m² → σ<sub>K</sub> = {=(a+b)*rK/(rK+rL):2}/{=12*rK*rK/10000:3} ≈ {=(a+b)*rK/(rK+rL)/(12*rK*rK/10000):0} μC/m².", "A<sub>K</sub> = 4·3·({=rK/100:2} m)² = {=12*rK*rK/10000:3} m² → σ<sub>K</sub> = {=(a+b)*rK/(rK+rL):2}/{=12*rK*rK/10000:3} ≈ {=(a+b)*rK/(rK+rL)/(12*rK*rK/10000):0} μC/m².")]),
      },
      { // k3 ters: yoğunluk oranından L'nin son yükü
        vars: { a: { values: [10, 20, 30] }, b: { values: [5, 10, 25] }, m: { values: [2, 3, 4] } },
        where: [tieYok("(a + b) * m / (1 + m)", 10)],
        answer: "(a + b) * m / (1 + m)", unit: "μC", decimals: 1,
        distractors: ["(a + b) / (1 + m)", "(a + b) / 2", "(a + b) * m * m / (1 + m * m)", "(a + b) / (1 + m * m)"],
        figure: (v, f) => kureSahne(f, [{ x: 90, R: 18, q: v.a, et: "K", lab: muC(f, v.a) }, { x: 240, R: 46, q: v.b, et: "L", lab: muC(f, v.b) }], { not: [FC(f, "dokunmadan sonra", "after contact", "nach Kontakt"), "σ_K = " + f.n(v.m) + "·σ_L"] }),
        text: X((w) => w("Yükleri +{a} μC ve +{b} μC olan iletken K ve L küreleri birbirine dokundurulup uzaklaştırılıyor. Bundan sonra K'nin yüzey yük yoğunluğu L'ninkinin {m} katı ölçülüyor. L'nin son yükü kaç μC'tur?",
          "Conducting spheres K and L carrying +{a} μC and +{b} μC are touched together and moved apart. Afterwards the surface charge density of K is measured to be {m} times that of L. What is the final charge of L, in μC?",
          "Die leitenden Kugeln K und L mit +{a} μC und +{b} μC werden in Kontakt gebracht und voneinander entfernt. Danach ist die Flächenladungsdichte von K das {m}-fache derjenigen von L. Wie groß ist die Endladung von L in μC?")),
        steps: X((w) => [
          w("Dokunmadan sonra q ∝ r, dolayısıyla σ = q/(4πr²) ∝ 1/r: σ<sub>K</sub>/σ<sub>L</sub> = r<sub>L</sub>/r<sub>K</sub> = {m}.", "After contact q ∝ r, so σ = q/(4πr²) ∝ 1/r: σ<sub>K</sub>/σ<sub>L</sub> = r<sub>L</sub>/r<sub>K</sub> = {m}.", "Nach dem Kontakt gilt q ∝ r, also σ = q/(4πr²) ∝ 1/r: σ<sub>K</sub>/σ<sub>L</sub> = r<sub>L</sub>/r<sub>K</sub> = {m}."),
          w("Toplam {=a+b} μC, 1 : {m} oranında paylaşılır: q<sub>L</sub> = {=a+b}·{m}/{=1+m} = {=(a+b)*m/(1+m):1} μC.", "The total {=a+b} μC is shared 1 : {m}: q<sub>L</sub> = {=a+b}·{m}/{=1+m} = {=(a+b)*m/(1+m):1} μC.", "Die Summe {=a+b} μC wird 1 : {m} geteilt: q<sub>L</sub> = {=a+b}·{m}/{=1+m} = {=(a+b)*m/(1+m):1} μC.")]),
      },
      { // k4 K'nin yoğunluğunun dokunmadan sonraki/önceki oranı
        vars: { q: { values: [12, 18, 24] }, c: { values: [-6, 6, 12] }, m: { values: [2, 3, 4] } },
        where: [tieYok("(q + c) / ((1 + m) * q)", 100)],
        answer: "(q + c) / ((1 + m) * q)",
        distractors: ["1 / (1 + m)", "(q + c) / (2 * q)", "(q + c) * m / ((1 + m) * q)", "(q + c) / ((1 + m * m) * q)"],
        figure: (v, f) => kureSahne(f, [{ x: 90, R: 20, q: v.q, et: "K", lab: muC(f, v.q), r: "r_{K} = r" }, { x: 240, R: 20 + 14 * (v.m - 1), q: v.c, et: "L", lab: muC(f, v.c), r: "r_{L} = " + f.n(v.m) + "r" }], { not: [FC(f, "σ_{son} / σ_{ilk} = ?", "σ_{final} / σ_{initial} = ?", "σ_{Ende} / σ_{Anfang} = ?")] }),
        text: X((w) => w("Yarıçapı r olan iletken K küresinin yükü +{q} μC, yarıçapı {m}r olan iletken L küresinin yükü {=c} μC'tur. Küreler birbirine dokundurulup uzaklaştırılıyor. K'nin yüzey yük yoğunluğunun son değerinin ilk değerine oranı kaçtır?",
          "Conducting sphere K of radius r carries +{q} μC, and conducting sphere L of radius {m}r carries {=c} μC. The spheres are touched together and moved apart. What is the ratio of the final to the initial surface charge density of K?",
          "Die leitende Kugel K (Radius r) trägt +{q} μC, die leitende Kugel L (Radius {m}r) trägt {=c} μC. Die Kugeln werden in Kontakt gebracht und voneinander entfernt. Wie groß ist das Verhältnis der End- zur Anfangsflächenladungsdichte von K?")),
        steps: X((w) => [
          w("Toplam {q} + ({=c}) = {=q+c} μC, 1 : {m} oranında paylaşılır: K'nin son yükü {=q+c}/{=1+m} = {=(q+c)/(1+m):2} μC.", "The total {q} + ({=c}) = {=q+c} μC is shared 1 : {m}: K's final charge {=q+c}/{=1+m} = {=(q+c)/(1+m):2} μC.", "Die Summe {q} + ({=c}) = {=q+c} μC wird 1 : {m} geteilt: Endladung von K {=q+c}/{=1+m} = {=(q+c)/(1+m):2} μC."),
          w("K'nin yüzeyi değişmediğinden σ oranı yük oranıdır: {=(q+c)/(1+m):2}/{q} = {=(q+c)/((1+m)*q):2}.", "K's surface is unchanged, so the density ratio is the charge ratio: {=(q+c)/(1+m):2}/{q} = {=(q+c)/((1+m)*q):2}.", "Die Oberfläche von K ändert sich nicht, das Dichteverhältnis ist das Ladungsverhältnis: {=(q+c)/(1+m):2}/{q} = {=(q+c)/((1+m)*q):2}.")]),
      },
      { // k5 yüklü damlacıkların birleşmesi
        vars: { n: { values: [8, 27, 64, 125] }, q: { values: [2, 3, 5] } },
        answer: "round(pow(n, 1 / 3))", decimals: 0,
        distractors: ["n", "round(pow(n, 2 / 3))", "1", "n / 2"],
        figure: (v, f) => {
          const s = f.svg(360, 160), k = Math.round(Math.pow(v.n, 1 / 3));
          for (let i = 0; i < 8; i++) { const x = 40 + (i % 4) * 30, y = 50 + Math.floor(i / 4) * 34; s.add(f.circle(x, y, 10), f.text(x, y, "+", { size: 10 })); }
          s.add(f.text(85, 102, "…", { cls: "mut" }));
          s.add(f.text(85, 124, f.n(v.n) + FC(f, " özdeş damla", " identical drops", " gleiche Tropfen"), { halo: true }));
          s.add(f.arrow(170, 66, 220, 66, "ln", 8), f.yukluKure(285, 66, 10 * k, "+", { n: 8 }), f.text(285, 66 + 10 * k + 20, FC(f, "tek damla", "one drop", "ein Tropfen"), { halo: true }));
          s.add(f.text(352, 16, FC(f, "σ_{büyük} / σ_{küçük} = ?", "σ_{big} / σ_{small} = ?", "σ_{groß} / σ_{klein} = ?"), { a: "end", halo: true }));
          return s;
        },
        text: X((w) => w("Her biri +{q} nC yüklü, özdeş {n} küçük küresel iletken su damlası birleşerek tek bir küresel damla oluşturuyor. Büyük damlanın yüzey yük yoğunluğunun bir küçük damlanınkine oranı kaçtır? (Birleşmede toplam hacim ve yük korunur.)",
          "{n} identical small spherical conducting water drops, each carrying +{q} nC, merge into one spherical drop. What is the ratio of the surface charge density of the big drop to that of one small drop? (Total volume and charge are conserved in the merger.)",
          "{n} gleiche kleine kugelförmige leitende Wassertropfen mit je +{q} nC vereinigen sich zu einem kugelförmigen Tropfen. Wie groß ist das Verhältnis der Flächenladungsdichte des großen Tropfens zu der eines kleinen? (Gesamtvolumen und Ladung bleiben erhalten.)")),
        steps: X((w) => [
          w("Hacim korunur: R³ = {n}·r³ → R = {=round(pow(n,1/3))}r. Yük {n}·{q} = {=n*q} nC olur.", "Volume is conserved: R³ = {n}·r³ → R = {=round(pow(n,1/3))}r. The charge becomes {n}·{q} = {=n*q} nC.", "Das Volumen bleibt erhalten: R³ = {n}·r³ → R = {=round(pow(n,1/3))}r. Die Ladung wird {n}·{q} = {=n*q} nC."),
          w("σ<sub>büyük</sub>/σ<sub>küçük</sub> = ({n}·q/R²)/(q/r²) = {n}/{=round(pow(n,1/3))*round(pow(n,1/3))} = {=round(pow(n,1/3))}.", "σ<sub>big</sub>/σ<sub>small</sub> = ({n}·q/R²)/(q/r²) = {n}/{=round(pow(n,1/3))*round(pow(n,1/3))} = {=round(pow(n,1/3))}.", "σ<sub>groß</sub>/σ<sub>klein</sub> = ({n}·q/R²)/(q/r²) = {n}/{=round(pow(n,1/3))*round(pow(n,1/3))} = {=round(pow(n,1/3))}.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
