// FİZİK · elektrostatik (10. sınıf) — #164 (ht1): Coulomb kuvvetinin yük ve uzaklıkla oranı (kolay, test).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-ht1.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;

  // İki yük, iki satır: önce (üstte) ve sonra (altta). o: {d0 (önceki uzaklık px), d1 (sonraki), qa/qb: [önce, sonra] işaret,
  //   ra/rb: [önce, sonra] yarıçap, ea/eb: [önce, sonra] etiket, da: [önce, sonra] uzaklık etiketi, kure}
  const iki = (o) => (v, f) => {
    const s = f.svg(340, o.kure ? 210 : 188), x0 = 50, ys = o.kure ? [46, 150] : [50, 136], tag = [FC(f, "önce", "before", "vorher"), FC(f, "sonra", "after", "nachher")];
    [0, 1].forEach((i) => {
      const y = ys[i], ra = o.ra[i], rb = o.rb[i], xa = x0, xb = x0 + (i ? o.d1(v) : o.d0);
      if (o.kure) s.add(f.yukluKure(xa, y, ra, o.qa, { n: 6, ayak: 8 }), f.yukluKure(xb, y, rb, o.qb, { n: 6, ayak: 8 }));
      else s.add(f.yuk(xa, y, o.qa, { r: ra }), f.yuk(xb, y, o.qb, { r: rb }));
      const dy = y + Math.max(ra, rb) + (o.kure ? 22 : 14);
      s.add(f.text(xa, dy, o.ea(f, v)[i], { halo: true }), f.text(xb, dy, o.eb(f, v)[i], { halo: true }),
        f.dimH(xa, xb, y - Math.max(ra, rb) - 14, o.da(f, v)[i], false, true), f.text(330, y, tag[i], { cls: "mut", a: "end" }));
    });
    return s;
  };
  const nq = (f, k, q) => (k === 1 ? q : f.n(k) + q);

  QB.add({
    id: "fiz10-elektrostatik-ht1-coulomb-oran-kolay", subject: "fizik", topic: "elektrostatik", grade: 10, level: 1,
    aile: "ht1-coulomb", celdiriciIsaret: true,
    unit: "mN", decimals: 2,
    scenarios: [
      { // k1 iki nokta yük: uzaklık r katına çıkıyor
        vars: { F: { values: [72, 144, 216] }, r: { values: [2, 3, 4] } },
        answer: "F / (r * r)",
        distractors: ["F / r", "F * r", "F * r * r", "F / (r * r * r)"],
        figure: iki({ d0: 40, d1: (v) => 40 * v.r, ra: [12, 12], rb: [12, 12], qa: "+", qb: "+",
          ea: (f) => ["q", "q"], eb: (f) => ["q", "q"], da: (f, v) => ["d", f.n(v.r) + "d"] }),
        text: X((w) => w("Birbirinden d kadar uzakta duran, q yüklü iki özdeş noktasal yük birbirini {F} mN büyüklüğünde bir kuvvetle itiyor. Aralarındaki uzaklık {r}d yapılırsa yükler arasındaki elektriksel kuvvetin büyüklüğü kaç mN olur?",
          "Two identical point charges q a distance d apart repel each other with a force of {F} mN. If the distance between them is made {r}d, what is the magnitude of the electric force between them, in mN?",
          "Zwei gleiche Punktladungen q im Abstand d stoßen sich mit einer Kraft von {F} mN ab. Wird der Abstand auf {r}d vergrößert, wie groß ist dann der Betrag der elektrischen Kraft zwischen ihnen in mN?")),
        steps: X((w) => [
          w("Coulomb yasası: F ∼ 1/d². Uzaklık {r} katına çıkınca kuvvet {r}² = {=r*r} kat azalır.", "Coulomb's law: F ∼ 1/d². When the distance becomes {r} times larger, the force becomes {r}² = {=r*r} times smaller.", "Coulomb-Gesetz: F ∼ 1/d². Wird der Abstand {r}-mal so groß, sinkt die Kraft auf das {r}² = {=r*r}-Fache."),
          w("F′ = {F}/{=r*r} = {=F/(r*r):2} mN.", "F′ = {F}/{=r*r} = {=F/(r*r):2} mN.", "F′ = {F}/{=r*r} = {=F/(r*r):2} mN.")]),
      },
      { // k2 iletken küreler yaklaştırılıyor (uzaklık n'de bir)
        vars: { F: { values: [4, 6, 8, 10] }, n: { values: [2, 3] } },
        answer: "F * n * n",
        distractors: ["F * n", "F / n", "F / (n * n)", "F * n * n * n"],
        figure: iki({ kure: true, d0: 150, d1: (v) => 150 / v.n, ra: [20, 20], rb: [20, 20], qa: "−", qb: "−",
          ea: (f) => ["K", "K"], eb: (f) => ["L", "L"], da: (f, v) => ["d", "d/" + f.n(v.n)] }),
        text: X((w) => w("Yalıtkan ayaklar üzerindeki, birbirine benzeyen ve aynı cins yükle yüklü K ve L iletken küreleri arasındaki uzaklık d iken küreler birbirini {F} mN'luk kuvvetle itiyor. Küreler arasındaki uzaklık d/{n} olana kadar yaklaştırılırsa (yükleri değişmeden) itme kuvvetinin büyüklüğü kaç mN olur? (Küreler birbirine göre çok küçüktür; noktasal yük gibi alın.)",
          "Two similar conductive spheres K and L on insulating stands carry charges of the same sign. When their distance is d they repel each other with a force of {F} mN. If they are brought closer until the distance is d/{n} (charges unchanged), what is the magnitude of the repulsive force, in mN? (The spheres are very small compared with the distance; treat them as point charges.)",
          "Zwei ähnliche leitende Kugeln K und L auf Isolierfüßen tragen gleichnamige Ladungen. Bei dem Abstand d stoßen sie sich mit {F} mN ab. Werden sie (bei unveränderten Ladungen) bis auf den Abstand d/{n} angenähert, wie groß ist dann der Betrag der Abstoßungskraft in mN? (Die Kugeln sind sehr klein gegenüber dem Abstand; behandle sie als Punktladungen.)")),
        steps: X((w) => [
          w("Uzaklık {n} kat azalırsa F ∼ 1/d² gereği kuvvet {n}² = {=n*n} kat artar.", "If the distance decreases by a factor of {n}, F ∼ 1/d² makes the force {n}² = {=n*n} times larger.", "Nimmt der Abstand auf das {n}-Fache ab, wird die Kraft wegen F ∼ 1/d² das {n}² = {=n*n}-Fache."),
          w("F′ = {F} · {=n*n} = {=F*n*n:2} mN.", "F′ = {F} · {=n*n} = {=F*n*n:2} mN.", "F′ = {F} · {=n*n} = {=F*n*n:2} mN.")]),
      },
      { // k3 bir yük a katına çıkarılıyor, uzaklık r katına
        vars: { F: { values: [36, 72, 144] }, a: { values: [2, 3, 4] }, r: { values: [2, 3] } },
        where: ["a != r * r"],
        answer: "F * a / (r * r)",
        distractors: ["F * a / r", "F * a * r * r", "F / (r * r)", "F * a"],
        figure: iki({ d0: 50, d1: (v) => 50 * v.r, ra: [11, 17], rb: [11, 11], qa: "+", qb: "−",
          ea: (f, v) => ["q", nq(f, v.a, "q")], eb: (f, v) => ["q", "q"], da: (f, v) => ["d", f.n(v.r) + "d"] }),
        text: X((w) => w("Başlangıçta d kadar uzakta duran iki noktasal yükün her biri q yüklüdür ve yükler birbirini {F} mN'luk kuvvetle çekmektedir (yükler zıt işaretlidir). Soldaki yükün büyüklüğü {a} katına çıkarılıp, yükler arasındaki uzaklık {r}d yapılıyor. Kuvvetin yeni büyüklüğü kaç mN olur?",
          "Two point charges, initially a distance d apart, each have a charge of magnitude q and attract each other with a force of {F} mN (the charges have opposite signs). The magnitude of the left charge is increased to {a} times its value and the distance is made {r}d. What is the new magnitude of the force, in mN?",
          "Zwei Punktladungen im Abstand d haben anfangs jeweils den Betrag q und ziehen sich mit {F} mN an (die Ladungen haben entgegengesetzte Vorzeichen). Der Betrag der linken Ladung wird auf das {a}-Fache erhöht und der Abstand auf {r}d vergrößert. Wie groß ist der neue Betrag der Kraft in mN?")),
        steps: X((w) => [
          w("F ∼ q₁q₂/d²: yük {a} katına çıkarsa kuvvet {a} kat artar; uzaklık {r} katına çıkarsa {=r*r} kat azalır.", "F ∼ q₁q₂/d²: a charge {a} times larger makes the force {a} times larger; a distance {r} times larger makes it {=r*r} times smaller.", "F ∼ q₁q₂/d²: Eine {a}-mal größere Ladung macht die Kraft {a}-mal größer; ein {r}-mal größerer Abstand macht sie {=r*r}-mal kleiner."),
          w("F′ = {F} · {a}/{=r*r} = {=F*a/(r*r):2} mN.", "F′ = {F} · {a}/{=r*r} = {=F*a/(r*r):2} mN.", "F′ = {F} · {a}/{=r*r} = {=F*a/(r*r):2} mN.")]),
      },
      { // k4 iki yük de a katı, uzaklık r katı
        vars: { F: { values: [36, 72, 144] }, a: { values: [2, 3] }, r: { values: [2, 3, 4] } },
        where: ["a != r"],
        answer: "F * a * a / (r * r)",
        distractors: ["F * a / (r * r)", "F * a * a / r", "F * a / r", "F * a * a * r * r"],
        figure: iki({ d0: 50, d1: (v) => 50 * v.r, ra: [11, 11 * 1.7], rb: [11, 11 * 1.7], qa: "+", qb: "−",
          ea: (f, v) => ["q", nq(f, v.a, "q")], eb: (f, v) => ["q", nq(f, v.a, "q")], da: (f, v) => ["d", f.n(v.r) + "d"] }),
        text: X((w) => w("Zıt işaretli iki özdeş büyüklükte yük, aralarında d uzaklık varken birbirini {F} mN'luk kuvvetle çekiyor. Her iki yükün büyüklüğü {a} katına çıkarılır ve aralarındaki uzaklık {r}d yapılırsa çekim kuvvetinin büyüklüğü kaç mN olur?",
          "Two charges of equal magnitude and opposite signs attract each other with a force of {F} mN when they are a distance d apart. If the magnitude of both charges is increased to {a} times its value and the distance is made {r}d, what is the magnitude of the attractive force, in mN?",
          "Zwei betragsgleiche Ladungen mit entgegengesetzten Vorzeichen ziehen sich im Abstand d mit {F} mN an. Wird der Betrag beider Ladungen auf das {a}-Fache erhöht und der Abstand auf {r}d vergrößert, wie groß ist dann der Betrag der Anziehungskraft in mN?")),
        steps: X((w) => [
          w("İki yük de {a} katına çıkınca kuvvet {a}·{a} = {=a*a} kat artar; uzaklık {r} katına çıkınca {=r*r} kat azalır.", "With both charges {a} times larger, the force is {a}·{a} = {=a*a} times larger; with the distance {r} times larger it is {=r*r} times smaller.", "Mit beiden Ladungen {a}-mal größer wird die Kraft {a}·{a} = {=a*a}-mal größer; bei {r}-fachem Abstand sinkt sie auf das {=r*r}-Fache."),
          w("F′ = {F} · {=a*a}/{=r*r} = {=F*a*a/(r*r):2} mN.", "F′ = {F} · {=a*a}/{=r*r} = {=F*a*a/(r*r):2} mN.", "F′ = {F} · {=a*a}/{=r*r} = {=F*a*a/(r*r):2} mN.")]),
      },
      { // k5 bir yük yarıya iniyor, diğeri 3 katına çıkıyor, uzaklık r katına
        vars: { F: { values: [72, 144, 216] }, r: { values: [2, 3, 4] } },
        answer: "F * 3 / 2 / (r * r)",
        distractors: ["F * 3 / (r * r)", "F * 3 / 2 / r", "F * 7 / 2 / (r * r)", "F * 3 / 2 * r * r"],
        figure: iki({ d0: 50, d1: (v) => 50 * v.r, ra: [11, 8], rb: [11, 19], qa: "+", qb: "+",
          ea: (f) => ["q", "q/2"], eb: (f) => ["q", "3q"], da: (f, v) => ["d", f.n(v.r) + "d"] }),
        text: X((w) => w("Aynı işaretli iki yük, aralarındaki uzaklık d iken birbirini {F} mN'luk kuvvetle itiyor. Yüklerden birinin büyüklüğü yarıya düşürülüyor, diğerinin büyüklüğü 3 katına çıkarılıyor ve aralarındaki uzaklık {r}d yapılıyor. Yükler arasındaki itme kuvvetinin yeni büyüklüğü kaç mN olur?",
          "Two charges of the same sign repel each other with a force of {F} mN when they are a distance d apart. The magnitude of one charge is halved, the magnitude of the other is tripled, and the distance is made {r}d. What is the new magnitude of the repulsive force between the charges, in mN?",
          "Zwei gleichnamige Ladungen stoßen sich im Abstand d mit {F} mN ab. Der Betrag der einen Ladung wird halbiert, der der anderen verdreifacht, und der Abstand wird auf {r}d vergrößert. Wie groß ist der neue Betrag der Abstoßungskraft in mN?")),
        steps: X((w) => [
          w("Yüklerin çarpımı (1/2)·3 = 3/2 katına çıkar; uzaklık {r} katına çıkınca kuvvet {=r*r} kat azalır.", "The product of the charges becomes (1/2)·3 = 3/2 times as large; with the distance {r} times larger the force is {=r*r} times smaller.", "Das Produkt der Ladungen wird (1/2)·3 = 3/2-mal so groß; bei {r}-fachem Abstand sinkt die Kraft auf das {=r*r}-Fache."),
          w("F′ = {F} · (3/2)/{=r*r} = {=F*3/2/(r*r):2} mN.", "F′ = {F} · (3/2)/{=r*r} = {=F*3/2/(r*r):2} mN.", "F′ = {F} · (3/2)/{=r*r} = {=F*3/2/(r*r):2} mN.")]),
      },
    ],
  });
})();
