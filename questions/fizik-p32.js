// FİZ · 11. sınıf kolay test kalıpları, K14 parti 22 (issue #32): elektrostatik, enerji, tork, elektrik alan.
// Tüm metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-p32.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  const T0 = QB.templates.length;
  const tamD = (e, d) => "abs(" + 10 ** d + " * (" + e + ") - round(" + 10 ** d + " * (" + e + "))) < 0.000001";
  const W = (w, s) => w(s, s, s); // dilden bağımsız (formül) adım

  // Yük satırı çizici: tur = kure (yalıtkan ayaklı iletken küre), ip (tavandan asılı balon), boncuk (çubukta), bilye (masada), araba
  function yukSat(f, tur, x, y, q, et) {
    let s = "";
    if (tur === "kure") s = f.yukluKure(x, y, 18, q, { ayak: 8, n: 5 });
    else if (tur === "ip") s = f.line(x, y - 12, x, y - 20) + f.yuk(x, y, q, { r: 12 });
    else if (tur === "boncuk") s = f.yuk(x, y, q, { r: 10 });
    else if (tur === "bilye") s = f.yuk(x, y, q, { r: 11 });
    else s = f.nesne("cart", x - 22, y - 14, 44, 28, "") + f.text(x, y - 3, typeof q === "number" ? (q > 0 ? "+" : "−") : q, { size: 14, cls: "b" });
    return s + (et ? f.text(x, tur === "ip" ? y + 24 : tur === "kure" ? y - 32 : y - 26, et, { halo: true, size: 12 }) : "");
  }
  // iki yükün konumu: merkez 200, aralık px; zemin/çubuk/tavan çizgisi türe göre
  function yukCift(f, tur, y, px, q1, q2, e1, e2) {
    const xa = 200 - px / 2, xb = 200 + px / 2;
    let z = "";
    if (tur === "ip") z = f.line(xa - 30, y - 20, xb + 30, y - 20, "ln thick");
    else if (tur === "boncuk") z = f.line(xa - 34, y + 10, xb + 34, y + 10, "ln thick");
    else if (tur === "bilye") z = f.zemin("plain", xa - 34, xb + 34, y + 11);
    else if (tur === "araba") z = f.zemin("plain", xa - 40, xb + 40, y + 14);
    return z + yukSat(f, tur, xa, y, q1, e1) + yukSat(f, tur, xb, y, q2, e2);
  }
  // önce/sonra iki satır: o = {tur, r1, r2, d1, d2 (uzaklık etiketleri), a1, a2 ([etiket1, etiket2]), q: [işaret1, işaret2]}
  function onceSonra(f, o) {
    const s = f.svg(340, 192), sc = 200 / Math.max(o.r1, o.r2);
    [[64, o.r1, o.d1, o.a1, FC(f, "önce", "before", "vorher")], [150, o.r2, o.d2, o.a2, FC(f, "sonra", "after", "nachher")]].forEach(([y, r, d, a, ad]) => {
      const px = r * sc;
      s.add(yukCift(f, o.tur, y, px, ...(y < 100 ? o.q : o.qs || o.q), a[0], a[1]), f.dimH(200 - px / 2, 200 + px / 2, y - 46, d, false, true), f.text(8, y, ad, { a: "start", cls: "mut" }));
    });
    return s;
  }

  // doğrusal üç yük (yatay): o = {tur, d: [d1, d2] (sayı, ölçekli), q: [3 işaret], v: [3 değer etiketi], ad: [3 ad], dl: [2 ölçü etiketi]}
  function ucYuk(f, o) {
    const s = f.svg(340, 150), y = 70, sc = 240 / (o.d[0] + o.d[1]), xs = [50, 50 + o.d[0] * sc, 50 + (o.d[0] + o.d[1]) * sc];
    if (o.tur === "boncuk") s.add(f.line(20, y + 10, 320, y + 10, "ln thick"));
    else if (o.tur === "bilye") s.add(f.zemin("plain", 20, 320, y + 11));
    else if (o.tur === "araba") s.add(f.zemin("plain", 20, 320, y + 14));
    xs.forEach((x, i) => s.add(yukSat(f, o.tur, x, y, o.q[i], ""), f.text(x, y - 48, o.ad[i], { cls: "b", size: 13, halo: true }), f.text(x, y - 32, o.v[i], { halo: true, size: 12 })));
    s.add(f.dimH(xs[0], xs[1], y + 44, o.dl[0], false, true), f.dimH(xs[1], xs[2], y + 44, o.dl[1], false, true));
    return s;
  }

  // ---------- fiz11-coulomb-oran-kolay: uzaklık/yük değişince Coulomb kuvveti (orantı) ----------
  {
    const Fv = { values: [16, 18, 20, 24, 36, 40, 45, 48, 50, 72, 80, 90, 100, 120, 144, 180, 200, 225, 360, 400] };
    const O = { subject: "fizik", topic: "elektrostatik", grade: 11, level: 1 };
    QB.add({
      id: "fiz11-coulomb-oran-kolay", ...O, aile: "coulomb-oran", unit: "mN",
      scenarios: [
        { // k1 ayaklı küreler uzaklaştırılıyor
          vars: { F0: Fv, r: { values: [10, 12, 15] }, n: { values: [2, 3, 4] } },
          where: tamD("F0 / (n * n)", 1),
          answer: "F0 / (n * n)", decimals: 1, unit: "mN",
          distractors: ["F0 / n", "F0 * n", "F0 * n * n", "F0 / (n * n * n)"],
          figure: (v, f) => onceSonra(f, { tur: "kure", r1: v.r, r2: v.n * v.r, d1: "r = " + f.n(v.r) + " cm", d2: f.n(v.n * v.r) + " cm", a1: ["q₁", "q₂"], a2: ["q₁", "q₂"], q: ["+", "+"] }),
          text: X((w) => w("Yalıtkan ayaklar üzerindeki, noktasal kabul edilen iki yüklü iletken küre, merkezleri arasındaki uzaklık {r} cm iken birbirine {F0} mN büyüklüğünde elektriksel kuvvet uyguluyor. Yükleri değişmeden küreler, merkezleri arası uzaklık {=n*r} cm olacak biçimde birbirinden uzaklaştırılıyor. Küreler arasındaki kuvvetin büyüklüğü kaç mN olur?",
            "Two charged conducting spheres on insulating stands, treated as point charges, exert an electric force of {F0} mN on each other when their centres are {r} cm apart. Without any change of charge, the spheres are moved apart until their centres are {=n*r} cm apart. What is the magnitude of the force between them, in mN?",
            "Zwei geladene leitende Kugeln auf isolierenden Füßen, als Punktladungen behandelt, üben bei {r} cm Mittelpunktabstand eine elektrische Kraft von {F0} mN aufeinander aus. Ohne Änderung der Ladungen werden die Kugeln auseinandergezogen, bis der Mittelpunktabstand {=n*r} cm beträgt. Wie groß ist der Betrag der Kraft zwischen ihnen in mN?")),
          steps: X((w) => [
            w("Coulomb yasasına göre F, uzaklığın karesiyle ters orantılıdır (F ∝ 1/r²). Uzaklık {n} katına çıktığı için kuvvet {=n*n} katına inecek biçimde azalır.", "By Coulomb's law F is inversely proportional to the square of the distance (F ∝ 1/r²). The distance becomes {n} times larger, so the force becomes {=n*n} times smaller.", "Nach dem Coulombschen Gesetz ist F umgekehrt proportional zum Quadrat des Abstands (F ∝ 1/r²). Der Abstand wird {n}-mal so groß, also wird die Kraft auf den {=n*n}-ten Teil kleiner."),
            w("F' = {F0} / {=n*n} = {=F0/(n*n):2} mN.", "F' = {F0} / {=n*n} = {=F0/(n*n):2} mN.", "F' = {F0} / {=n*n} = {=F0/(n*n):2} mN.")]),
        },
        { // k2 tavandan asılı balonlar: bir yük a katına çıkar, uzaklık b katı olur
          vars: { F0: Fv, r: { values: [8, 10, 12] }, a: { values: [2, 3, 4] }, b: { values: [2, 3] } },
          where: tamD("F0 * a / (b * b)", 1),
          answer: "F0 * a / (b * b)", decimals: 1, unit: "mN",
          distractors: ["F0 * a / b", "F0 * a * b * b", "F0 / (a * b * b)", "F0 * a * b"],
          figure: (v, f) => onceSonra(f, { tur: "ip", r1: v.r, r2: v.b * v.r, d1: "r = " + f.n(v.r) + " cm", d2: f.n(v.b * v.r) + " cm", a1: ["q", "q"], a2: ["q", f.n(v.a) + "q"], q: ["+", "+"] }),
          text: X((w) => w("Tavana uzun, yalıtkan iplerle asılan ve noktasal kabul edilen iki küçük yüklü balon, merkezleri arasındaki uzaklık {r} cm iken birbirini {F0} mN'luk kuvvetle itiyor. Balonlardan birine yük eklenerek yükü {a} katına çıkarılıyor ve balonlar birbirinden uzaklaştırılarak merkezleri arası uzaklık {=b*r} cm yapılıyor. Balonlar arasındaki itme kuvveti kaç mN olur?",
            "Two small charged balloons, treated as point charges, hang from the ceiling on long insulating threads and repel each other with a force of {F0} mN when their centres are {r} cm apart. Charge is added to one balloon so that its charge becomes {a} times as large, and the balloons are moved apart until their centres are {=b*r} cm apart. What is the repulsive force between them now, in mN?",
            "Zwei kleine, als Punktladungen behandelte geladene Luftballons hängen an langen isolierenden Fäden von der Decke und stoßen sich bei {r} cm Mittelpunktabstand mit {F0} mN ab. Einem Ballon wird Ladung zugefügt, sodass seine Ladung {a}-mal so groß wird, und die Ballons werden auf {=b*r} cm Mittelpunktabstand auseinandergezogen. Wie groß ist die Abstoßungskraft jetzt in mN?")),
          steps: X((w) => [
            w("F ∝ q₁q₂/r². Bir yük {a} katına çıkınca kuvvet {a} katına çıkar; uzaklık {b} katına çıkınca kuvvet {=b*b} katına azalır.", "F ∝ q₁q₂/r². One charge becomes {a} times larger, so F grows {a}-fold; the distance becomes {b} times larger, so F shrinks {=b*b}-fold.", "F ∝ q₁q₂/r². Eine Ladung wird {a}-mal so groß, F wächst auf das {a}-Fache; der Abstand wird {b}-mal so groß, F sinkt auf den {=b*b}-ten Teil."),
            w("F' = {F0} · {a} / {=b*b} = {=F0*a/(b*b):2} mN.", "F' = {F0} · {a} / {=b*b} = {=F0*a/(b*b):2} mN.", "F' = {F0} · {a} / {=b*b} = {=F0*a/(b*b):2} mN.")]),
        },
        { // k3 çubukta boncuklar: iki yük de n katı, uzaklık sabit
          vars: { F0: { values: [3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50] }, r: { values: [6, 8, 10, 12] }, n: { values: [2, 3, 4] } },
          answer: "F0 * n * n", decimals: 0, unit: "mN",
          distractors: ["F0 * n", "F0 * (n + n)", "F0 / (n * n)", "F0 * n * n * n"],
          figure: (v, f) => onceSonra(f, { tur: "boncuk", r1: v.r, r2: v.r, d1: "r = " + f.n(v.r) + " cm", d2: "r = " + f.n(v.r) + " cm", a1: ["q", "q"], a2: [f.n(v.n) + "q", f.n(v.n) + "q"], q: ["+", "+"] }),
          text: X((w) => w("Yatay, yalıtkan bir çubuk üzerinde sürtünmesiz kayabilen iki küçük yüklü boncuk, aralarındaki uzaklık {r} cm iken birbirini {F0} mN'luk kuvvetle itiyor. Boncukların yükleri, konumları değişmeden ikisi de {n} katına çıkarılıyor. Boncuklar arasındaki kuvvet kaç mN olur?",
            "Two small charged beads that slide without friction on a horizontal insulating rod repel each other with a force of {F0} mN when they are {r} cm apart. Without moving them, the charge on each bead is increased to {n} times its value. What is the force between the beads now, in mN?",
            "Zwei kleine geladene Perlen, die reibungsfrei auf einem waagerechten isolierenden Stab gleiten, stoßen sich bei {r} cm Abstand mit {F0} mN ab. Ohne sie zu verschieben, wird die Ladung jeder Perle auf das {n}-Fache erhöht. Wie groß ist die Kraft zwischen den Perlen jetzt in mN?")),
          steps: X((w) => [
            w("Kuvvet yüklerin çarpımıyla orantılıdır: F ∝ q₁q₂. İki yük de {n} katına çıktığı için çarpım {n}·{n} = {=n*n} katına çıkar; uzaklık aynı kaldı.", "The force is proportional to the product of the charges: F ∝ q₁q₂. Both charges become {n} times larger, so the product grows {n}·{n} = {=n*n}-fold; the distance is unchanged.", "Die Kraft ist proportional zum Produkt der Ladungen: F ∝ q₁q₂. Beide Ladungen werden {n}-mal so groß, das Produkt wächst also auf das {n}·{n} = {=n*n}-Fache; der Abstand bleibt gleich."),
            w("F' = {F0} · {=n*n} = {=F0*n*n:0} mN.", "F' = {F0} · {=n*n} = {=F0*n*n:0} mN.", "F' = {F0} · {=n*n} = {=F0*n*n:0} mN.")]),
        },
        { // k4 dinamik arabaları: bir yük 1/a'ya düşer, uzaklık 1/b'ye iner
          vars: { F0: { values: [2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 18, 20, 24, 30] }, r: { values: [12, 18, 24, 30] }, a: { values: [2, 4] }, b: { values: [2, 3] } },
          where: tamD("F0 * b * b / a", 1),
          answer: "F0 * b * b / a", decimals: 1, unit: "mN",
          distractors: ["F0 * b / a", "F0 * a * b * b", "F0 * b * b", "F0 / (a * b * b)"],
          figure: (v, f) => onceSonra(f, { tur: "araba", r1: v.r, r2: v.r / v.b, d1: "r = " + f.n(v.r) + " cm", d2: f.n(v.r / v.b) + " cm", a1: ["+q₁", "+q₂"], a2: ["+q₁", "+q₂/" + f.n(v.a)], q: ["+", "+"] }),
          text: X((w) => w("Sürtünmesi önemsiz bir rayda, merkezleri arasındaki uzaklık {r} cm olan iki küçük arabanın yükleri aynı işaretlidir ve araba çifti birbirini {F0} mN'luk kuvvetle iter. Arabalardan birinin yükü yalıtkan bir çubukla dokunulup boşaltılarak kendi değerinin 1/{a} katına düşürülüyor ve arabalar merkezleri arası uzaklık {=r/b} cm olacak biçimde birbirine yaklaştırılıyor. Arabalar arasındaki itme kuvveti kaç mN olur?",
            "On a nearly frictionless track, two small carts with like charges, whose centres are {r} cm apart, repel each other with a force of {F0} mN. The charge on one cart is partly drained so that it falls to 1/{a} of its value, and the carts are brought closer until their centres are {=r/b} cm apart. What is the repulsive force between the carts now, in mN?",
            "Auf einer nahezu reibungsfreien Bahn stoßen sich zwei kleine gleichnamig geladene Wagen, deren Mittelpunkte {r} cm voneinander entfernt sind, mit {F0} mN ab. Die Ladung eines Wagens wird teilweise abgeführt und sinkt auf 1/{a} ihres Wertes; die Wagen werden auf {=r/b} cm Mittelpunktabstand angenähert. Wie groß ist die Abstoßungskraft jetzt in mN?")),
          steps: X((w) => [
            w("Yük 1/{a} katına düşünce kuvvet de 1/{a} katına düşer; uzaklık 1/{b} katına inince kuvvet {=b*b} katına çıkar.", "With the charge reduced to 1/{a}, the force also falls to 1/{a}; with the distance reduced to 1/{b}, the force increases {=b*b}-fold.", "Sinkt die Ladung auf 1/{a}, sinkt auch die Kraft auf 1/{a}; sinkt der Abstand auf 1/{b}, steigt die Kraft auf das {=b*b}-Fache."),
            w("F' = {F0} · {=b*b} / {a} = {=F0*b*b/a:2} mN.", "F' = {F0} · {=b*b} / {a} = {=F0*b*b/a:2} mN.", "F' = {F0} · {=b*b} / {a} = {=F0*b*b/a:2} mN.")]),
        },
        { // k5 masadaki bilyeler: r1 -> r2 (cm)
          vars: { F0: Fv, r1: { values: [12, 15, 18, 20, 24, 30] }, r2: { values: [5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40] } },
          where: "r1 != r2 and max(r1, r2) <= 4 * min(r1, r2) and " + tamD("F0 * r1 * r1 / (r2 * r2)", 1) + " and F0 * r1 * r1 / (r2 * r2) <= 2000",
          answer: "F0 * r1 * r1 / (r2 * r2)", decimals: 1, unit: "mN",
          distractors: ["F0 * r1 / r2", "F0 * r2 * r2 / (r1 * r1)", "F0 * r2 / r1", "F0 * (r1 - r2)"],
          figure: (v, f) => onceSonra(f, { tur: "bilye", r1: v.r1, r2: v.r2, d1: "r₁ = " + f.n(v.r1) + " cm", d2: "r₂ = " + f.n(v.r2) + " cm", a1: ["q₁", "q₂"], a2: ["q₁", "q₂"], q: ["+", "−"] }),
          text: X((w) => w("Yalıtkan bir masa üzerinde, zıt işaretli yüklere sahip iki küçük bilye merkezleri arası {r1} cm iken birbirini {F0} mN'luk kuvvetle çekiyor. Bilyelerin yükleri değişmeden aralarındaki uzaklık {r2} cm yapılıyor. Bilyeler arasındaki çekme kuvveti kaç mN olur?",
            "On an insulating table, two small balls with opposite charges attract each other with a force of {F0} mN when their centres are {r1} cm apart. Without any change of charge, the distance between them is changed to {r2} cm. What is the attractive force between the balls now, in mN?",
            "Auf einem isolierenden Tisch ziehen sich zwei kleine, entgegengesetzt geladene Kugeln bei {r1} cm Mittelpunktabstand mit {F0} mN an. Ohne Änderung der Ladungen wird der Abstand auf {r2} cm geändert. Wie groß ist die Anziehungskraft zwischen den Kugeln jetzt in mN?")),
          steps: X((w) => [
            w("Yükler sabit olduğundan F₁r₁² = F₂r₂² (F ∝ 1/r²). Buradan F₂ = F₁ · (r₁ / r₂)².", "The charges are fixed, so F₁r₁² = F₂r₂² (F ∝ 1/r²). Hence F₂ = F₁ · (r₁ / r₂)².", "Die Ladungen sind konstant, also F₁r₁² = F₂r₂² (F ∝ 1/r²). Daraus F₂ = F₁ · (r₁ / r₂)²."),
            w("F₂ = {F0} · ({r1} / {r2})² = {=F0*r1*r1/(r2*r2):2} mN.", "F₂ = {F0} · ({r1} / {r2})² = {=F0*r1*r1/(r2*r2):2} mN.", "F₂ = {F0} · ({r1} / {r2})² = {=F0*r1*r1/(r2*r2):2} mN.")]),
        },
      ],
    });
  }

  // ---------- fiz11-coulomb-temas-kolay: özdeş iletken kürelerin temasında yük paylaşımı, sonra Coulomb kuvveti ----------
  {
    const O = { subject: "fizik", topic: "elektrostatik", grade: 11, level: 1 };
    const fq = (f, n, s) => (s === "" ? "" : s) + f.n(n) + " μC";
    QB.add({
      id: "fiz11-coulomb-temas-kolay", ...O, aile: "coulomb-temas", unit: "N",
      scenarios: [
        { // k1 aynı işaretli iki özdeş küre
          vars: { q1: { values: [2, 4, 6, 8, 10, 12] }, q2: { values: [2, 4, 6, 8, 10, 12] }, r: { values: [10, 20, 30] } },
          where: "q1 != q2 and " + tamD("22.5 * (q1 + q2) * (q1 + q2) / (r * r)", 1),
          answer: "22.5 * (q1 + q2) * (q1 + q2) / (r * r)", decimals: 1, unit: "N",
          distractors: ["90 * q1 * q2 / (r * r)", "90 * (q1 + q2) * (q1 + q2) / (r * r)", "45 * (q1 + q2) / (r * r)", "90 * (q1 * q1 + q2 * q2) / (2 * r * r)"],
          figure: (v, f) => onceSonra(f, { tur: "kure", r1: v.r, r2: v.r, d1: "r = " + f.n(v.r) + " cm", d2: "r = " + f.n(v.r) + " cm", a1: [fq(f, v.q1, "+"), fq(f, v.q2, "+")], a2: ["q₁′ = ?", "q₂′ = ?"], q: ["+", "+"] }),
          text: X((w) => w("Yalıtkan ayaklar üzerindeki, birbirinin özdeşi iki küçük iletken kürenin yükleri +{q1} μC ve +{q2} μC'dur. Küreler önce birbirine dokundurulup ayrılıyor, sonra merkezleri arası uzaklık r = {r} cm olacak biçimde yerleştiriliyor. Küreler arasındaki elektriksel kuvvetin büyüklüğü kaç N olur? (k = 9·10⁹ N·m²/C²; küreler noktasal kabul edilecek)",
            "Two identical small conducting spheres on insulating stands carry +{q1} μC and +{q2} μC. They are first touched together and separated, then placed with their centres r = {r} cm apart. What is the magnitude of the electric force between the spheres, in N? (k = 9·10⁹ N·m²/C²; treat the spheres as point charges)",
            "Zwei identische kleine leitende Kugeln auf isolierenden Füßen tragen +{q1} μC und +{q2} μC. Sie werden zuerst zur Berührung gebracht und getrennt, dann mit einem Mittelpunktabstand von r = {r} cm aufgestellt. Wie groß ist der Betrag der elektrischen Kraft zwischen den Kugeln in N? (k = 9·10⁹ N·m²/C²; Kugeln als Punktladungen behandeln)")),
          steps: X((w) => [
            w("Özdeş iletken küreler temas edince toplam yük eşit paylaşılır: q′ = ({q1} + {q2}) / 2 = {=(q1+q2)/2:1} μC (her biri).", "Identical conducting spheres share the total charge equally on contact: q′ = ({q1} + {q2}) / 2 = {=(q1+q2)/2:1} μC each.", "Identische leitende Kugeln teilen sich die Gesamtladung bei Berührung gleichmäßig: q′ = ({q1} + {q2}) / 2 = {=(q1+q2)/2:1} μC je Kugel."),
            w("F = k q′² / r² = 9·10⁹ · ({=(q1+q2)/2:1}·10⁻⁶)² / ({r}·10⁻²)² = {=22.5*(q1+q2)*(q1+q2)/(r*r):1} N.", "F = k q′² / r² = 9·10⁹ · ({=(q1+q2)/2:1}·10⁻⁶)² / ({r}·10⁻²)² = {=22.5*(q1+q2)*(q1+q2)/(r*r):1} N.", "F = k q′² / r² = 9·10⁹ · ({=(q1+q2)/2:1}·10⁻⁶)² / ({r}·10⁻²)² = {=22.5*(q1+q2)*(q1+q2)/(r*r):1} N.")]),
        },
        { // k2 zıt işaretli metal bilyeler
          vars: { q1: { values: [6, 8, 10, 12, 14, 16] }, q2: { values: [2, 4, 6, 8] }, r: { values: [10, 20, 30] } },
          where: "q1 > q2 and " + tamD("22.5 * (q1 - q2) * (q1 - q2) / (r * r)", 2),
          answer: "22.5 * (q1 - q2) * (q1 - q2) / (r * r)", decimals: 2, unit: "N",
          distractors: ["90 * q1 * q2 / (r * r)", "22.5 * (q1 + q2) * (q1 + q2) / (r * r)", "90 * (q1 - q2) * (q1 - q2) / (r * r)", "45 * (q1 - q2) / (r * r)"],
          figure: (v, f) => onceSonra(f, { tur: "bilye", r1: v.r, r2: v.r, d1: "r = " + f.n(v.r) + " cm", d2: "r = " + f.n(v.r) + " cm", a1: [fq(f, v.q1, "+"), fq(f, v.q2, "−")], a2: ["q₁′ = ?", "q₂′ = ?"], q: ["+", "−"], qs: ["+", "+"] }),
          text: X((w) => w("Yalıtkan bir masa üzerindeki, birbirinin özdeşi iki metal bilyenin yükleri +{q1} μC ve −{q2} μC'dur. Bilyeler yalıtkan saplarla birbirine dokundurulup ayrılıyor ve merkezleri arası uzaklık r = {r} cm olacak biçimde yeniden yerleştiriliyor. Bilyeler arasındaki kuvvetin büyüklüğü kaç N olur? (k = 9·10⁹ N·m²/C²)",
            "Two identical metal balls on an insulating table carry +{q1} μC and −{q2} μC. They are touched together with insulating handles, separated, and placed again with their centres r = {r} cm apart. What is the magnitude of the force between the balls, in N? (k = 9·10⁹ N·m²/C²)",
            "Zwei identische Metallkugeln auf einem isolierenden Tisch tragen +{q1} μC und −{q2} μC. Sie werden mit isolierenden Griffen zur Berührung gebracht, getrennt und mit r = {r} cm Mittelpunktabstand wieder aufgestellt. Wie groß ist der Betrag der Kraft zwischen den Kugeln in N? (k = 9·10⁹ N·m²/C²)")),
          steps: X((w) => [
            w("Zıt yükler temasta önce birbirini yok eder; kalan yük eşit paylaşılır: q′ = (+{q1} − {q2}) / 2 = +{=(q1-q2)/2:1} μC (her biri).", "Opposite charges first cancel on contact and the remainder is shared equally: q′ = (+{q1} − {q2}) / 2 = +{=(q1-q2)/2:1} μC each.", "Entgegengesetzte Ladungen heben sich bei Berührung zunächst auf, der Rest wird gleichmäßig verteilt: q′ = (+{q1} − {q2}) / 2 = +{=(q1-q2)/2:1} μC je Kugel."),
            w("Artık iki bilye de pozitiftir ve birbirini iter: F = 9·10⁹ · ({=(q1-q2)/2:1}·10⁻⁶)² / ({r}·10⁻²)² = {=22.5*(q1-q2)*(q1-q2)/(r*r):2} N.", "Now both balls are positive and repel: F = 9·10⁹ · ({=(q1-q2)/2:1}·10⁻⁶)² / ({r}·10⁻²)² = {=22.5*(q1-q2)*(q1-q2)/(r*r):2} N.", "Jetzt sind beide Kugeln positiv und stoßen sich ab: F = 9·10⁹ · ({=(q1-q2)/2:1}·10⁻⁶)² / ({r}·10⁻²)² = {=22.5*(q1-q2)*(q1-q2)/(r*r):2} N.")]),
        },
        { // k3 yüklü + nötr, asılı küreler
          vars: { Q: { values: [4, 6, 8, 10, 12, 16] }, r: { values: [10, 20, 30] } },
          where: tamD("22.5 * Q * Q / (r * r)", 2),
          answer: "22.5 * Q * Q / (r * r)", decimals: 2, unit: "N",
          distractors: ["90 * Q * Q / (r * r)", "45 * Q * Q / (r * r)", "22.5 * Q / (r * r)", "11.25 * Q * Q / (r * r)"],
          figure: (v, f) => onceSonra(f, { tur: "ip", r1: v.r, r2: v.r, d1: "r = " + f.n(v.r) + " cm", d2: "r = " + f.n(v.r) + " cm", a1: [fq(f, v.Q, "+"), FC(f, "nötr", "neutral", "neutral")], a2: ["q₁′ = ?", "q₂′ = ?"], q: ["+", ""], qs: ["+", "+"] }),
          text: X((w) => w("Yalıtkan iplerle asılı, birbirinin özdeşi iki küçük iletken kürenin biri +{Q} μC yüklü, diğeri nötrdür. Küreler birbirine dokundurulup ayrıldıktan sonra merkezleri arası uzaklık r = {r} cm olacak biçimde tutuluyor. Küreler arasındaki kuvvetin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C²; küreler noktasal kabul edilecek)",
            "Two identical small conducting spheres hang on insulating threads; one carries +{Q} μC and the other is neutral. After being touched together and separated, they are held with their centres r = {r} cm apart. What is the magnitude of the force between the spheres, in N? (k = 9·10⁹ N·m²/C²; treat the spheres as point charges)",
            "Zwei identische kleine leitende Kugeln hängen an isolierenden Fäden; eine trägt +{Q} μC, die andere ist neutral. Nach Berührung und Trennung werden sie mit r = {r} cm Mittelpunktabstand gehalten. Wie groß ist der Betrag der Kraft zwischen den Kugeln in N? (k = 9·10⁹ N·m²/C²; Kugeln als Punktladungen behandeln)")),
          steps: X((w) => [
            w("Temasta yük yarı yarıya paylaşılır: q′ = {Q} / 2 = {=Q/2:1} μC (her iki küre de pozitif).", "On contact the charge is shared equally: q′ = {Q} / 2 = {=Q/2:1} μC (both spheres positive).", "Bei Berührung wird die Ladung hälftig geteilt: q′ = {Q} / 2 = {=Q/2:1} μC (beide Kugeln positiv)."),
            w("F = 9·10⁹ · ({=Q/2:1}·10⁻⁶)² / ({r}·10⁻²)² = {=22.5*Q*Q/(r*r):2} N.", "F = 9·10⁹ · ({=Q/2:1}·10⁻⁶)² / ({r}·10⁻²)² = {=22.5*Q*Q/(r*r):2} N.", "F = 9·10⁹ · ({=Q/2:1}·10⁻⁶)² / ({r}·10⁻²)² = {=22.5*Q*Q/(r*r):2} N.")]),
        },
        { // k4 çubukta metal boncuklar: önceki kuvvet verilmiş, temastan sonra kuvvet
          vars: { a: { values: [1, 2, 3] }, b: { values: [2, 3, 4, 5, 6, 8] }, F1: { values: [8, 9, 12, 16, 18, 24, 32, 36, 40, 48, 72, 80, 96, 144] } },
          where: "a < b and " + tamD("F1 * (a + b) * (a + b) / (4 * a * b)", 1),
          answer: "F1 * (a + b) * (a + b) / (4 * a * b)", decimals: 1, unit: "N",
          distractors: ["F1", "F1 * (a + b) * (a + b) / (a * b)", "F1 * b / a", "F1 * 4 * a * b / ((a + b) * (a + b))"],
          figure: (v, f) => onceSonra(f, { tur: "boncuk", r1: 20, r2: 20, d1: "r  ·  F₁ = " + f.n(v.F1) + " N", d2: "r  ·  F₂ = ?", a1: ["+" + f.n(v.a) + "q", "+" + f.n(v.b) + "q"], a2: ["q₁′", "q₂′"], q: ["+", "+"] }),
          text: X((w) => w("Yalıtkan bir çubuk üzerinde sürtünmesiz kayabilen, özdeş iki metal boncuğun yükleri +{a}q ve +{b}q'dur. Boncuklar r kadar aralıklı tutulduğunda birbirini F₁ = {F1} N'luk kuvvetle itiyor. Boncuklar birbirine dokundurulup ayrıldıktan sonra yine aynı r uzaklığında tutulursa aralarındaki kuvvet F₂ kaç N olur?",
            "Two identical metal beads that slide without friction on an insulating rod carry +{a}q and +{b}q. Held a distance r apart they repel each other with a force F₁ = {F1} N. If the beads are touched together, separated and again held at the same distance r, what is the force F₂ between them, in N?",
            "Zwei identische Metallperlen, die reibungsfrei auf einem isolierenden Stab gleiten, tragen +{a}q und +{b}q. Im Abstand r stoßen sie sich mit F₁ = {F1} N ab. Werden die Perlen zur Berührung gebracht, getrennt und wieder im gleichen Abstand r gehalten, wie groß ist dann die Kraft F₂ zwischen ihnen in N?")),
          steps: X((w) => [
            w("İlk kuvvet F₁ = k · {a}q · {b}q / r² = {F1} N, yani k q² / r² = {F1} / {=a*b} N.", "Initially F₁ = k · {a}q · {b}q / r² = {F1} N, so k q² / r² = {F1} / {=a*b} N.", "Zu Beginn gilt F₁ = k · {a}q · {b}q / r² = {F1} N, also k q² / r² = {F1} / {=a*b} N."),
            w("Temastan sonra her boncukta ({a}q + {b}q)/2 = {=(a+b)/2:1}q olur: F₂ = k ({=(a+b)/2:1}q)² / r² = {=(a+b)*(a+b)/4:2} · {F1} / {=a*b} = {=F1*(a+b)*(a+b)/(4*a*b):1} N.", "After contact each bead carries ({a}q + {b}q)/2 = {=(a+b)/2:1}q: F₂ = k ({=(a+b)/2:1}q)² / r² = {=(a+b)*(a+b)/4:2} · {F1} / {=a*b} = {=F1*(a+b)*(a+b)/(4*a*b):1} N.", "Nach der Berührung trägt jede Perle ({a}q + {b}q)/2 = {=(a+b)/2:1}q: F₂ = k ({=(a+b)/2:1}q)² / r² = {=(a+b)*(a+b)/4:2} · {F1} / {=a*b} = {=F1*(a+b)*(a+b)/(4*a*b):1} N.")]),
        },
        { // k5 temas + uzaklık n katına çıkarılır
          vars: { q1: { values: [3, 5, 7, 9, 11, 13] }, q2: { values: [1, 3, 5, 7, 9] }, r: { values: [5, 10, 15] }, n: { values: [2, 3] } },
          where: "q1 > q2 and " + tamD("22.5 * (q1 + q2) * (q1 + q2) / (n * n * r * r)", 2),
          answer: "22.5 * (q1 + q2) * (q1 + q2) / (n * n * r * r)", decimals: 2, unit: "N",
          distractors: ["22.5 * (q1 + q2) * (q1 + q2) / (r * r)", "90 * q1 * q2 / (n * n * r * r)", "22.5 * (q1 + q2) * (q1 + q2) / (n * r * r)", "90 * (q1 + q2) * (q1 + q2) / (n * n * r * r)"],
          figure: (v, f) => onceSonra(f, { tur: "kure", r1: v.r, r2: v.n * v.r, d1: "r = " + f.n(v.r) + " cm", d2: f.n(v.n * v.r) + " cm", a1: [fq(f, v.q1, "+"), fq(f, v.q2, "+")], a2: ["q₁′ = ?", "q₂′ = ?"], q: ["+", "+"] }),
          text: X((w) => w("Yalıtkan ayaklar üzerindeki, özdeş iki iletken küre başlangıçta merkezleri arası {r} cm iken +{q1} μC ve +{q2} μC yüklüdür. Küreler iletken bir telle birleştirilip tel kaldırılıyor ve küreler merkezleri arası {=n*r} cm olacak biçimde birbirinden uzaklaştırılıyor. Küreler arasındaki itme kuvveti kaç N olur? (k = 9·10⁹ N·m²/C²; küreler noktasal kabul edilecek)",
            "Two identical conducting spheres on insulating stands initially carry +{q1} μC and +{q2} μC, with their centres {r} cm apart. The spheres are joined by a conducting wire, the wire is removed, and the spheres are moved apart until their centres are {=n*r} cm apart. What is the repulsive force between the spheres, in N? (k = 9·10⁹ N·m²/C²; treat the spheres as point charges)",
            "Zwei identische leitende Kugeln auf isolierenden Füßen tragen anfangs +{q1} μC und +{q2} μC bei {r} cm Mittelpunktabstand. Die Kugeln werden mit einem leitenden Draht verbunden, der Draht wird entfernt, und die Kugeln werden auf {=n*r} cm Mittelpunktabstand auseinandergezogen. Wie groß ist die Abstoßungskraft zwischen den Kugeln in N? (k = 9·10⁹ N·m²/C²; Kugeln als Punktladungen behandeln)")),
          steps: X((w) => [
            w("Telle birleştirilen özdeş küreler yükü eşit paylaşır: q′ = ({q1} + {q2}) / 2 = {=(q1+q2)/2:1} μC.", "Identical spheres joined by a wire share the charge equally: q′ = ({q1} + {q2}) / 2 = {=(q1+q2)/2:1} μC.", "Durch den Draht verbundene identische Kugeln teilen die Ladung gleichmäßig: q′ = ({q1} + {q2}) / 2 = {=(q1+q2)/2:1} μC."),
            w("F = 9·10⁹ · ({=(q1+q2)/2:1}·10⁻⁶)² / ({=n*r}·10⁻²)² = {=22.5*(q1+q2)*(q1+q2)/(n*n*r*r):2} N.", "F = 9·10⁹ · ({=(q1+q2)/2:1}·10⁻⁶)² / ({=n*r}·10⁻²)² = {=22.5*(q1+q2)*(q1+q2)/(n*n*r*r):2} N.", "F = 9·10⁹ · ({=(q1+q2)/2:1}·10⁻⁶)² / ({=n*r}·10⁻²)² = {=22.5*(q1+q2)*(q1+q2)/(n*n*r*r):2} N.")]),
        },
      ],
    });
  }

  // ---------- fiz11-coulomb-uc-yuk-kolay: doğrusal üç yük, bir yüke etki eden net kuvvet ----------
  {
    const O = { subject: "fizik", topic: "elektrostatik", grade: 11, level: 1 };
    const e = (f, n, s) => s + f.n(n) + " μC";
    const Fa = "90 * qb * qa / (d1 * d1)", Fc = "90 * qb * qc / (d2 * d2)";
    QB.add({
      id: "fiz11-coulomb-uc-yuk-kolay", ...O, aile: "coulomb-uc-yuk", unit: "N",
      scenarios: [
        { // k1 üç aynı işaretli yük, orta yüke net kuvvet (zıt yönler)
          vars: { qa: { values: [2, 4, 6, 8] }, qb: { values: [1, 2, 3] }, qc: { values: [2, 4, 6, 9] }, d1: { values: [10, 20, 30] }, d2: { values: [10, 20, 30] } },
          where: "abs(" + Fa + " - " + Fc + ") > 0.05 and " + tamD("abs(" + Fa + " - " + Fc + ")", 2),
          answer: "abs(" + Fa + " - " + Fc + ")", decimals: 2, unit: "N",
          distractors: [Fa + " + " + Fc, Fa, Fc, "abs(90 * qb * qa / d1 - 90 * qb * qc / d2)"],
          figure: (v, f) => ucYuk(f, { tur: "kure", d: [v.d1, v.d2], q: ["+", "+", "+"], v: [e(f, v.qa, "+"), e(f, v.qb, "+"), e(f, v.qc, "+")], ad: ["A", "B", "C"], dl: ["d₁ = " + f.n(v.d1) + " cm", "d₂ = " + f.n(v.d2) + " cm"] }),
          text: X((w) => w("Yalıtkan ayaklar üzerindeki üç küçük iletken küre aynı doğru üzerinde sabitlenmiştir. Sırasıyla A, B ve C kürelerinin yükleri +{qa} μC, +{qb} μC ve +{qc} μC'dur; A ile B arası {d1} cm, B ile C arası {d2} cm'dir. B küresine etki eden net elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C²; küreler noktasal kabul edilecek)",
            "Three small conducting spheres on insulating stands are fixed on a straight line. Spheres A, B and C carry +{qa} μC, +{qb} μC and +{qc} μC; A and B are {d1} cm apart and B and C are {d2} cm apart. What is the magnitude of the net electric force on sphere B, in N? (k = 9·10⁹ N·m²/C²; treat the spheres as point charges)",
            "Drei kleine leitende Kugeln auf isolierenden Füßen sind auf einer Geraden befestigt. Die Kugeln A, B und C tragen +{qa} μC, +{qb} μC und +{qc} μC; A und B sind {d1} cm, B und C {d2} cm voneinander entfernt. Wie groß ist der Betrag der resultierenden elektrischen Kraft auf Kugel B in N? (k = 9·10⁹ N·m²/C²; Kugeln als Punktladungen behandeln)")),
          steps: X((w) => [
            w("A ve C, B'yi zıt yönlere iter: F_AB = 9·10⁹ · {qa}·10⁻⁶ · {qb}·10⁻⁶ / ({d1}·10⁻²)² = {=90*qb*qa/(d1*d1):2} N, F_CB = {=90*qb*qc/(d2*d2):2} N.", "A and C push B in opposite directions: F_AB = 9·10⁹ · {qa}·10⁻⁶ · {qb}·10⁻⁶ / ({d1}·10⁻²)² = {=90*qb*qa/(d1*d1):2} N, F_CB = {=90*qb*qc/(d2*d2):2} N.", "A und C stoßen B in entgegengesetzte Richtungen ab: F_AB = 9·10⁹ · {qa}·10⁻⁶ · {qb}·10⁻⁶ / ({d1}·10⁻²)² = {=90*qb*qa/(d1*d1):2} N, F_CB = {=90*qb*qc/(d2*d2):2} N."),
            w("Net kuvvet farktır: F = |{=90*qb*qa/(d1*d1):2} − {=90*qb*qc/(d2*d2):2}| = {=abs(90*qb*qa/(d1*d1)-90*qb*qc/(d2*d2)):2} N.", "The net force is the difference: F = |{=90*qb*qa/(d1*d1):2} − {=90*qb*qc/(d2*d2):2}| = {=abs(90*qb*qa/(d1*d1)-90*qb*qc/(d2*d2)):2} N.", "Die Nettokraft ist die Differenz: F = |{=90*qb*qa/(d1*d1):2} − {=90*qb*qc/(d2*d2):2}| = {=abs(90*qb*qa/(d1*d1)-90*qb*qc/(d2*d2)):2} N.")]),
        },
        { // k2 +, +, −: orta yüke iki kuvvet aynı yönde
          vars: { qa: { values: [2, 4, 6, 8] }, qb: { values: [1, 2, 3] }, qc: { values: [2, 4, 6, 9] }, d1: { values: [10, 20, 30] }, d2: { values: [10, 20, 30] } },
          where: tamD(Fa + " + " + Fc, 2),
          answer: Fa + " + " + Fc, decimals: 2, unit: "N",
          distractors: ["abs(" + Fa + " - " + Fc + ")", Fa, Fc, "90 * qb * (qa + qc) / ((d1 + d2) * (d1 + d2))"],
          figure: (v, f) => ucYuk(f, { tur: "bilye", d: [v.d1, v.d2], q: ["+", "+", "−"], v: [e(f, v.qa, "+"), e(f, v.qb, "+"), e(f, v.qc, "−")], ad: ["A", "B", "C"], dl: ["d₁ = " + f.n(v.d1) + " cm", "d₂ = " + f.n(v.d2) + " cm"] }),
          text: X((w) => w("Yalıtkan bir masa üzerinde aynı doğru boyunca sabitlenen üç küçük bilyenin yükleri A için +{qa} μC, B için +{qb} μC ve C için −{qc} μC'dur. A–B uzaklığı {d1} cm, B–C uzaklığı {d2} cm'dir. B bilyesine etki eden net elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C²)",
            "Three small balls are fixed along a line on an insulating table: A carries +{qa} μC, B carries +{qb} μC and C carries −{qc} μC. The A–B distance is {d1} cm and the B–C distance is {d2} cm. What is the magnitude of the net electric force on ball B, in N? (k = 9·10⁹ N·m²/C²)",
            "Drei kleine Kugeln sind auf einem isolierenden Tisch entlang einer Geraden befestigt: A trägt +{qa} μC, B trägt +{qb} μC und C trägt −{qc} μC. Der Abstand A–B beträgt {d1} cm, der Abstand B–C {d2} cm. Wie groß ist der Betrag der resultierenden elektrischen Kraft auf Kugel B in N? (k = 9·10⁹ N·m²/C²)")),
          steps: X((w) => [
            w("A (+) B'yi iter, C (−) B'yi çeker; ikisi de B'yi C'ye doğru, yani aynı yönde etkiler: F_AB = {=90*qb*qa/(d1*d1):2} N, F_CB = {=90*qb*qc/(d2*d2):2} N.", "A (+) repels B and C (−) attracts B; both act on B in the same direction, towards C: F_AB = {=90*qb*qa/(d1*d1):2} N, F_CB = {=90*qb*qc/(d2*d2):2} N.", "A (+) stößt B ab und C (−) zieht B an; beide wirken auf B in dieselbe Richtung, zu C hin: F_AB = {=90*qb*qa/(d1*d1):2} N, F_CB = {=90*qb*qc/(d2*d2):2} N."),
            w("Net kuvvet toplamdır: F = {=90*qb*qa/(d1*d1):2} + {=90*qb*qc/(d2*d2):2} = {=90*qb*qa/(d1*d1)+90*qb*qc/(d2*d2):2} N.", "The net force is the sum: F = {=90*qb*qa/(d1*d1):2} + {=90*qb*qc/(d2*d2):2} = {=90*qb*qa/(d1*d1)+90*qb*qc/(d2*d2):2} N.", "Die Nettokraft ist die Summe: F = {=90*qb*qa/(d1*d1):2} + {=90*qb*qc/(d2*d2):2} = {=90*qb*qa/(d1*d1)+90*qb*qc/(d2*d2):2} N.")]),
        },
        { // k3 B tam ortada, uçlardaki yükler farklı
          vars: { q1: { values: [3, 4, 5, 6, 8, 9, 10, 12] }, q2: { values: [1, 2, 3, 4, 5, 6, 7] }, qb: { values: [1, 2, 3, 4] }, d: { values: [10, 20, 30] } },
          where: "q1 > q2 and " + tamD("90 * qb * (q1 - q2) / (d * d)", 2),
          answer: "90 * qb * (q1 - q2) / (d * d)", decimals: 2, unit: "N",
          distractors: ["90 * qb * (q1 + q2) / (d * d)", "90 * qb * q1 / (d * d)", "90 * qb * (q1 - q2) / d", "90 * qb * (q1 - q2) / (2 * d * d)"],
          figure: (v, f) => ucYuk(f, { tur: "boncuk", d: [v.d, v.d], q: ["+", "+", "+"], v: [e(f, v.q1, "+"), e(f, v.qb, "+"), e(f, v.q2, "+")], ad: ["A", "B", "C"], dl: ["d = " + f.n(v.d) + " cm", "d = " + f.n(v.d) + " cm"] }),
          text: X((w) => w("Yalıtkan, yatay bir çubuk üzerinde kayabilen A, B ve C boncuklarının yükleri sırasıyla +{q1} μC, +{qb} μC ve +{q2} μC'dur. B boncuğu, A ile C'nin tam ortasındadır ve her birine {d} cm uzaklıktadır. B'ye etki eden net elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C²; boncuklar noktasal kabul edilecek)",
            "Beads A, B and C, which can slide on a horizontal insulating rod, carry +{q1} μC, +{qb} μC and +{q2} μC respectively. Bead B is exactly midway between A and C, {d} cm from each. What is the magnitude of the net electric force on B, in N? (k = 9·10⁹ N·m²/C²; treat the beads as point charges)",
            "Die Perlen A, B und C, die auf einem waagerechten isolierenden Stab gleiten können, tragen +{q1} μC, +{qb} μC bzw. +{q2} μC. Perle B liegt genau in der Mitte zwischen A und C, je {d} cm von beiden entfernt. Wie groß ist der Betrag der resultierenden elektrischen Kraft auf B in N? (k = 9·10⁹ N·m²/C²; Perlen als Punktladungen behandeln)")),
          steps: X((w) => [
            w("B her iki yükten aynı uzaklıktadır; A ve C onu zıt yönlere iter: F_AB = {=90*qb*q1/(d*d):2} N, F_CB = {=90*qb*q2/(d*d):2} N.", "B is the same distance from both charges; A and C push it in opposite directions: F_AB = {=90*qb*q1/(d*d):2} N, F_CB = {=90*qb*q2/(d*d):2} N.", "B ist von beiden Ladungen gleich weit entfernt; A und C stoßen es in entgegengesetzte Richtungen ab: F_AB = {=90*qb*q1/(d*d):2} N, F_CB = {=90*qb*q2/(d*d):2} N."),
            w("F = F_AB − F_CB = {=90*qb*(q1-q2)/(d*d):2} N (A yönünden C yönüne).", "F = F_AB − F_CB = {=90*qb*(q1-q2)/(d*d):2} N (directed from A towards C).", "F = F_AB − F_CB = {=90*qb*(q1-q2)/(d*d):2} N (von A in Richtung C).")]),
        },
        { // k4 uçtaki yüke etki: B yakın (−), C uzak (+)
          vars: { qa: { values: [1, 2, 3, 4] }, qb: { values: [2, 4, 6, 8] }, qc: { values: [3, 6, 9, 12] }, d1: { values: [10, 20] }, d2: { values: [10, 20] } },
          where: "abs(qb / (d1 * d1) - qc / ((d1 + d2) * (d1 + d2))) > 0.0004 and " + tamD("90 * qa * abs(qb / (d1 * d1) - qc / ((d1 + d2) * (d1 + d2)))", 2),
          answer: "90 * qa * abs(qb / (d1 * d1) - qc / ((d1 + d2) * (d1 + d2)))", decimals: 2, unit: "N",
          distractors: ["90 * qa * (qb / (d1 * d1) + qc / ((d1 + d2) * (d1 + d2)))", "90 * qa * qb / (d1 * d1)", "90 * qa * abs(qb / (d1 * d1) - qc / (d2 * d2))", "90 * qa * qc / ((d1 + d2) * (d1 + d2))"],
          figure: (v, f) => ucYuk(f, { tur: "araba", d: [v.d1, v.d2], q: ["+", "−", "+"], v: [e(f, v.qa, "+"), e(f, v.qb, "−"), e(f, v.qc, "+")], ad: ["A", "B", "C"], dl: ["d₁ = " + f.n(v.d1) + " cm", "d₂ = " + f.n(v.d2) + " cm"] }),
          text: X((w) => w("Sürtünmesi önemsiz bir rayda duran üç küçük araba aynı doğru üzerinde sabit tutulmaktadır. A, B ve C arabalarının yükleri sırasıyla +{qa} μC, −{qb} μC ve +{qc} μC; A–B uzaklığı {d1} cm, B–C uzaklığı {d2} cm'dir. En soldaki A arabasına etki eden net elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C²; arabalar noktasal kabul edilecek)",
            "Three small carts on a nearly frictionless track are held fixed on a straight line. Carts A, B and C carry +{qa} μC, −{qb} μC and +{qc} μC; the A–B distance is {d1} cm and the B–C distance is {d2} cm. What is the magnitude of the net electric force on cart A, at the left end, in N? (k = 9·10⁹ N·m²/C²; treat the carts as point charges)",
            "Drei kleine Wagen auf einer nahezu reibungsfreien Bahn werden auf einer Geraden festgehalten. Die Wagen A, B und C tragen +{qa} μC, −{qb} μC und +{qc} μC; der Abstand A–B beträgt {d1} cm, der Abstand B–C {d2} cm. Wie groß ist der Betrag der resultierenden elektrischen Kraft auf den linken Wagen A in N? (k = 9·10⁹ N·m²/C²; Wagen als Punktladungen behandeln)")),
          steps: X((w) => [
            w("B (−) A'yı çeker (B yönüne): F_BA = 9·10⁹ · {qa}·10⁻⁶ · {qb}·10⁻⁶ / ({d1}·10⁻²)² = {=90*qa*qb/(d1*d1):2} N. C (+) A'yı iter (B'den ve C'den uzağa); A–C uzaklığı {=d1+d2} cm olduğundan F_CA = {=90*qa*qc/((d1+d2)*(d1+d2)):2} N.", "B (−) attracts A (towards B): F_BA = 9·10⁹ · {qa}·10⁻⁶ · {qb}·10⁻⁶ / ({d1}·10⁻²)² = {=90*qa*qb/(d1*d1):2} N. C (+) repels A (away from B and C); the A–C distance is {=d1+d2} cm, so F_CA = {=90*qa*qc/((d1+d2)*(d1+d2)):2} N.", "B (−) zieht A an (zu B hin): F_BA = 9·10⁹ · {qa}·10⁻⁶ · {qb}·10⁻⁶ / ({d1}·10⁻²)² = {=90*qa*qb/(d1*d1):2} N. C (+) stößt A ab (weg von B und C); der Abstand A–C beträgt {=d1+d2} cm, also F_CA = {=90*qa*qc/((d1+d2)*(d1+d2)):2} N."),
            w("İki kuvvet zıt yönlüdür: F = |{=90*qa*qb/(d1*d1):2} − {=90*qa*qc/((d1+d2)*(d1+d2)):2}| = {=90*qa*abs(qb/(d1*d1)-qc/((d1+d2)*(d1+d2))):2} N.", "The two forces are opposite: F = |{=90*qa*qb/(d1*d1):2} − {=90*qa*qc/((d1+d2)*(d1+d2)):2}| = {=90*qa*abs(qb/(d1*d1)-qc/((d1+d2)*(d1+d2))):2} N.", "Die beiden Kräfte sind entgegengerichtet: F = |{=90*qa*qb/(d1*d1):2} − {=90*qa*qc/((d1+d2)*(d1+d2)):2}| = {=90*qa*abs(qb/(d1*d1)-qc/((d1+d2)*(d1+d2))):2} N.")]),
        },
        { // k5 düşey cam tüp, nC ve mm, orta yüke net kuvvet
          vars: { qa: { values: [2, 3, 4, 6] }, qb: { values: [1, 2, 3] }, qc: { values: [2, 3, 4, 6, 8] }, d1: { values: [10, 20, 30] }, d2: { values: [10, 20, 30] } },
          where: "abs(" + Fa.replace("90", "9") + " - " + Fc.replace("90", "9") + ") > 0.001 and " + tamD("abs(" + Fa.replace("90", "9") + " - " + Fc.replace("90", "9") + ")", 2),
          answer: "abs(" + Fa.replace("90", "9") + " - " + Fc.replace("90", "9") + ")", decimals: 2, unit: "mN",
          distractors: [Fa.replace("90", "9") + " + " + Fc.replace("90", "9"), Fa.replace("90", "9"), Fc.replace("90", "9"), "abs(" + Fa.replace("90", "0.9") + " - " + Fc.replace("90", "0.9") + ")"],
          figure: (v, f) => {
            const s = f.svg(340, 210), sc = 150 / (v.d1 + v.d2), ys = [26, 26 + v.d1 * sc, 26 + (v.d1 + v.d2) * sc], x = 140;
            s.add(f.line(x - 20, 8, x - 20, 196), f.line(x + 20, 8, x + 20, 196), f.ground(x - 30, x + 30, 196));
            ["+", "−", "+"].forEach((sg, i) => s.add(f.yuk(x, ys[i], sg, { r: 11 }), f.text(x + 30, ys[i], ["A  +" + f.n(v.qa), "B  −" + f.n(v.qb), "C  +" + f.n(v.qc)][i] + " nC", { a: "start", halo: true, size: 12 })));
            s.add(f.dimV(x - 36, ys[0], ys[1], "d₁ = " + f.n(v.d1) + " mm", true, true), f.dimV(x - 36, ys[1], ys[2], "d₂ = " + f.n(v.d2) + " mm", true, true));
            return s;
          },
          text: X((w) => w("Düşey duran, yalıtkan ve sürtünmesiz bir cam tüpün içinde üç küçük yüklü boncuk aynı doğru boyunca sabit tutuluyor. Yukarıdan aşağıya A, B ve C boncuklarının yükleri +{qa} nC, −{qb} nC ve +{qc} nC; A–B arası {d1} mm, B–C arası {d2} mm'dir. Ağırlıklar ihmal edildiğine göre B boncuğuna etki eden net elektriksel kuvvetin büyüklüğü kaç mN'dur? (k = 9·10⁹ N·m²/C²)",
            "Inside a vertical, insulating, frictionless glass tube three small charged beads are held fixed on a line. From top to bottom, beads A, B and C carry +{qa} nC, −{qb} nC and +{qc} nC; A–B is {d1} mm and B–C is {d2} mm. Neglecting weights, what is the magnitude of the net electric force on bead B, in mN? (k = 9·10⁹ N·m²/C²)",
            "In einem senkrechten, isolierenden, reibungsfreien Glasrohr werden drei kleine geladene Perlen auf einer Linie festgehalten. Von oben nach unten tragen die Perlen A, B und C +{qa} nC, −{qb} nC und +{qc} nC; A–B beträgt {d1} mm und B–C {d2} mm. Wie groß ist der Betrag der resultierenden elektrischen Kraft auf Perle B in mN, wenn die Gewichtskräfte vernachlässigt werden? (k = 9·10⁹ N·m²/C²)")),
          steps: X((w) => [
            w("B negatif, A ve C pozitiftir; ikisi de B'yi kendine çeker (A yukarı, C aşağı): F_AB = 9·10⁹ · {qa}·10⁻⁹ · {qb}·10⁻⁹ / ({d1}·10⁻³)² = {=9*qb*qa/(d1*d1):2} mN, F_CB = {=9*qb*qc/(d2*d2):2} mN.", "B is negative while A and C are positive; both attract B (A upward, C downward): F_AB = 9·10⁹ · {qa}·10⁻⁹ · {qb}·10⁻⁹ / ({d1}·10⁻³)² = {=9*qb*qa/(d1*d1):2} mN, F_CB = {=9*qb*qc/(d2*d2):2} mN.", "B ist negativ, A und C sind positiv; beide ziehen B an (A nach oben, C nach unten): F_AB = 9·10⁹ · {qa}·10⁻⁹ · {qb}·10⁻⁹ / ({d1}·10⁻³)² = {=9*qb*qa/(d1*d1):2} mN, F_CB = {=9*qb*qc/(d2*d2):2} mN."),
            w("Kuvvetler zıt yönlüdür: F = |{=9*qb*qa/(d1*d1):2} − {=9*qb*qc/(d2*d2):2}| = {=abs(9*qb*qa/(d1*d1)-9*qb*qc/(d2*d2)):2} mN.", "The forces are opposite: F = |{=9*qb*qa/(d1*d1):2} − {=9*qb*qc/(d2*d2):2}| = {=abs(9*qb*qa/(d1*d1)-9*qb*qc/(d2*d2)):2} mN.", "Die Kräfte sind entgegengerichtet: F = |{=9*qb*qa/(d1*d1):2} − {=9*qb*qc/(d2*d2):2}| = {=abs(9*qb*qa/(d1*d1)-9*qb*qc/(d2*d2)):2} mN.")]),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
