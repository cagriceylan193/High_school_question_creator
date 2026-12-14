// FİZ · 11. sınıf kolay test kalıpları, K14 parti 22 (issue #32): elektrostatik, enerji, tork, elektrik alan.
// Tüm metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-p32.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  const T0 = QB.templates.length;
  const tamD = (e, d) => "abs(" + 10 ** d + " * (" + e + ") - round(" + 10 ** d + " * (" + e + "))) < 0.000001";
  const W = (w, s) => w(s, s, s); // dilden bağımsız (formül) adım
  const kg = (f, n) => f.n(n) + " kg";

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
    const s = f.svg(340, 202), sc = 200 / Math.max(o.r1, o.r2);
    [[72, o.r1, o.d1, o.a1, FC(f, "önce", "before", "vorher")], [158, o.r2, o.d2, o.a2, FC(f, "sonra", "after", "nachher")]].forEach(([y, r, d, a, ad]) => {
      const px = r * sc;
      s.add(yukCift(f, o.tur, y, px, ...(y < 100 ? o.q : o.qs || o.q), a[0], a[1]), f.dimH(200 - px / 2, 200 + px / 2, y - 46, d, false, true), f.text(8, y, ad, { a: "start", cls: "mut" }), (y < 100 ? o.k1 : o.k2) ? f.text(332, y + (y < 100 ? 22 : 26), y < 100 ? o.k1 : o.k2, { a: "end", halo: true, size: 12 }) : "");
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

  // noktasal yük + noktalar (elektrik alan): satırlar = [{y, q (işaret), qe (yük etiketi), pts: [{d (uzaklık sayı), ad, et}], dim: [etiket...]}]; sc px/birim
  function alanSat(f, satir, sc, x0 = 50) {
    let g = "";
    satir.forEach((r) => {
      g += f.yuk(x0, r.y, r.q || "+", { r: 11 }) + (r.qe ? f.text(x0, r.y - 24, r.qe, { halo: true, size: 12 }) : "");
      r.pts.forEach((p, i) => {
        const x = x0 + p.d * sc;
        g += f.dot(x, r.y, 4) + f.text(x, r.y - 30, p.ad, { cls: "b", halo: true, size: 13 }) + (p.et ? f.text(x, r.y - 15, p.et, { halo: true, size: 11 }) : "") + f.dimH(x0, x, r.y + 28 + i * 24, p.dl, false, true);
      });
    });
    return g;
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
          figure: (v, f) => onceSonra(f, { tur: "boncuk", r1: 20, r2: 20, d1: "r", d2: "r", k1: "F₁ = " + f.n(v.F1) + " N", k2: "F₂ = ?", a1: ["+" + f.n(v.a) + "q", "+" + f.n(v.b) + "q"], a2: ["q₁′", "q₂′"], q: ["+", "+"] }),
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
            w("A ve C, B'yi zıt yönlere iter: F<sub>AB</sub> = 9·10⁹ · {qa}·10⁻⁶ · {qb}·10⁻⁶ / ({d1}·10⁻²)² = {=90*qb*qa/(d1*d1):2} N, F<sub>CB</sub> = {=90*qb*qc/(d2*d2):2} N.", "A and C push B in opposite directions: F<sub>AB</sub> = 9·10⁹ · {qa}·10⁻⁶ · {qb}·10⁻⁶ / ({d1}·10⁻²)² = {=90*qb*qa/(d1*d1):2} N, F<sub>CB</sub> = {=90*qb*qc/(d2*d2):2} N.", "A und C stoßen B in entgegengesetzte Richtungen ab: F<sub>AB</sub> = 9·10⁹ · {qa}·10⁻⁶ · {qb}·10⁻⁶ / ({d1}·10⁻²)² = {=90*qb*qa/(d1*d1):2} N, F<sub>CB</sub> = {=90*qb*qc/(d2*d2):2} N."),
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
            w("A (+) B'yi iter, C (−) B'yi çeker; ikisi de B'yi C'ye doğru, yani aynı yönde etkiler: F<sub>AB</sub> = {=90*qb*qa/(d1*d1):2} N, F<sub>CB</sub> = {=90*qb*qc/(d2*d2):2} N.", "A (+) repels B and C (−) attracts B; both act on B in the same direction, towards C: F<sub>AB</sub> = {=90*qb*qa/(d1*d1):2} N, F<sub>CB</sub> = {=90*qb*qc/(d2*d2):2} N.", "A (+) stößt B ab und C (−) zieht B an; beide wirken auf B in dieselbe Richtung, zu C hin: F<sub>AB</sub> = {=90*qb*qa/(d1*d1):2} N, F<sub>CB</sub> = {=90*qb*qc/(d2*d2):2} N."),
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
            w("B her iki yükten aynı uzaklıktadır; A ve C onu zıt yönlere iter: F<sub>AB</sub> = {=90*qb*q1/(d*d):2} N, F<sub>CB</sub> = {=90*qb*q2/(d*d):2} N.", "B is the same distance from both charges; A and C push it in opposite directions: F<sub>AB</sub> = {=90*qb*q1/(d*d):2} N, F<sub>CB</sub> = {=90*qb*q2/(d*d):2} N.", "B ist von beiden Ladungen gleich weit entfernt; A und C stoßen es in entgegengesetzte Richtungen ab: F<sub>AB</sub> = {=90*qb*q1/(d*d):2} N, F<sub>CB</sub> = {=90*qb*q2/(d*d):2} N."),
            w("F = F<sub>AB</sub> − F<sub>CB</sub> = {=90*qb*(q1-q2)/(d*d):2} N (A yönünden C yönüne).", "F = F<sub>AB</sub> − F<sub>CB</sub> = {=90*qb*(q1-q2)/(d*d):2} N (directed from A towards C).", "F = F<sub>AB</sub> − F<sub>CB</sub> = {=90*qb*(q1-q2)/(d*d):2} N (von A in Richtung C).")]),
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
            w("B (−) A'yı çeker (B yönüne): F<sub>BA</sub> = 9·10⁹ · {qa}·10⁻⁶ · {qb}·10⁻⁶ / ({d1}·10⁻²)² = {=90*qa*qb/(d1*d1):2} N. C (+) A'yı iter (B'den ve C'den uzağa); A–C uzaklığı {=d1+d2} cm olduğundan F<sub>CA</sub> = {=90*qa*qc/((d1+d2)*(d1+d2)):2} N.", "B (−) attracts A (towards B): F<sub>BA</sub> = 9·10⁹ · {qa}·10⁻⁶ · {qb}·10⁻⁶ / ({d1}·10⁻²)² = {=90*qa*qb/(d1*d1):2} N. C (+) repels A (away from B and C); the A–C distance is {=d1+d2} cm, so F<sub>CA</sub> = {=90*qa*qc/((d1+d2)*(d1+d2)):2} N.", "B (−) zieht A an (zu B hin): F<sub>BA</sub> = 9·10⁹ · {qa}·10⁻⁶ · {qb}·10⁻⁶ / ({d1}·10⁻²)² = {=90*qa*qb/(d1*d1):2} N. C (+) stößt A ab (weg von B und C); der Abstand A–C beträgt {=d1+d2} cm, also F<sub>CA</sub> = {=90*qa*qc/((d1+d2)*(d1+d2)):2} N."),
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
            w("B negatif, A ve C pozitiftir; ikisi de B'yi kendine çeker (A yukarı, C aşağı): F<sub>AB</sub> = 9·10⁹ · {qa}·10⁻⁹ · {qb}·10⁻⁹ / ({d1}·10⁻³)² = {=9*qb*qa/(d1*d1):2} mN, F<sub>CB</sub> = {=9*qb*qc/(d2*d2):2} mN.", "B is negative while A and C are positive; both attract B (A upward, C downward): F<sub>AB</sub> = 9·10⁹ · {qa}·10⁻⁹ · {qb}·10⁻⁹ / ({d1}·10⁻³)² = {=9*qb*qa/(d1*d1):2} mN, F<sub>CB</sub> = {=9*qb*qc/(d2*d2):2} mN.", "B ist negativ, A und C sind positiv; beide ziehen B an (A nach oben, C nach unten): F<sub>AB</sub> = 9·10⁹ · {qa}·10⁻⁹ · {qb}·10⁻⁹ / ({d1}·10⁻³)² = {=9*qb*qa/(d1*d1):2} mN, F<sub>CB</sub> = {=9*qb*qc/(d2*d2):2} mN."),
            w("Kuvvetler zıt yönlüdür: F = |{=9*qb*qa/(d1*d1):2} − {=9*qb*qc/(d2*d2):2}| = {=abs(9*qb*qa/(d1*d1)-9*qb*qc/(d2*d2)):2} mN.", "The forces are opposite: F = |{=9*qb*qa/(d1*d1):2} − {=9*qb*qc/(d2*d2):2}| = {=abs(9*qb*qa/(d1*d1)-9*qb*qc/(d2*d2)):2} mN.", "Die Kräfte sind entgegengerichtet: F = |{=9*qb*qa/(d1*d1):2} − {=9*qb*qc/(d2*d2):2}| = {=abs(9*qb*qa/(d1*d1)-9*qb*qc/(d2*d2)):2} mN.")]),
        },
      ],
    });
  }

  // ---------- fiz11-enerji-guc-kolay: güç = iş / süre (yükseltme, sürtünmeli çekme) ----------
  {
    const O = { subject: "fizik", topic: "enerji", grade: 11, level: 1 };
    QB.add({
      id: "fiz11-enerji-guc-kolay", ...O, aile: "enerji-guc", unit: "kW",
      scenarios: [
        { // k1 vinç
          vars: { m: { values: [200, 300, 400, 500, 600, 800] }, h: { values: [5, 6, 8, 10, 12, 15, 20] }, t: { values: [4, 5, 8, 10, 20] } },
          where: tamD("m * h / (100 * t)", 2),
          answer: "m * h / (100 * t)", decimals: 2, unit: "kW",
          distractors: ["m * h / t", "m * h / (1000 * t)", "m * h * t / 100", "m * h / (10 * t)"],
          figure: (v, f) => {
            const s = f.svg(340, 190), yb = 170, yy = yb - v.h * 6, yj = yy - 50;
            s.add(f.ground(20, 320, yb), f.rect(40, yj - 4, 20, yb - yj + 4), f.line(50, yj, 250, yj, "ln thick"), f.line(200, yj, 200, yy - 26), f.nesne("weight", 176, yy - 26, 48, 26, kg(f, v.m)),
              f.line(200, yy, 200, yb, "thin"), f.dimV(250, yy, yb, "h = " + f.n(v.h) + " m", false, true), f.arrow(150, yy + 6, 150, yy - 22, "acc", 8), f.text(144, yy - 6, "t = " + f.n(v.t) + " s", { a: "end", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir vinç, kütlesi {m} kg olan yükü yerden {h} m yüksekliğe sabit hızla {t} s'de çıkarıyor. Vincin yüke uyguladığı kuvvetin ortalama gücü kaç kW'tır? (g = 10 m/s²; sürtünmeler ve yükün kinetik enerjisi ihmal edilecek)",
            "A crane lifts a load of mass {m} kg from the ground to a height of {h} m at constant speed in {t} s. What is the average power the crane delivers to the load, in kW? (g = 10 m/s²; ignore friction and the load's kinetic energy)",
            "Ein Kran hebt eine Last der Masse {m} kg mit konstanter Geschwindigkeit in {t} s vom Boden auf {h} m Höhe. Wie groß ist die mittlere Leistung, die der Kran an die Last abgibt, in kW? (g = 10 m/s²; Reibung und kinetische Energie der Last vernachlässigen)")),
          steps: X((w) => [
            w("Sabit hızda kuvvet ağırlığa eşittir; yapılan iş yükün potansiyel enerji artışıdır: W = mgh = {m} · 10 · {h} = {=m*10*h} J.", "At constant speed the force equals the weight; the work done equals the gain in potential energy: W = mgh = {m} · 10 · {h} = {=m*10*h} J.", "Bei konstanter Geschwindigkeit ist die Kraft gleich der Gewichtskraft; die Arbeit entspricht der Zunahme der potenziellen Energie: W = mgh = {m} · 10 · {h} = {=m*10*h} J."),
            w("P = W / t = {=m*10*h} / {t} = {=m*10*h/t} W = {=m*h/(100*t):2} kW.", "P = W / t = {=m*10*h} / {t} = {=m*10*h/t} W = {=m*h/(100*t):2} kW.", "P = W / t = {=m*10*h} / {t} = {=m*10*h/t} W = {=m*h/(100*t):2} kW.")]),
        },
        { // k2 asansör, sabit hız
          vars: { m: { values: [300, 400, 500, 600, 800, 1000] }, v: { values: [1, 1.5, 2, 2.5, 3, 4] } },
          where: tamD("m * v / 100", 2),
          answer: "m * v / 100", decimals: 2, unit: "kW",
          distractors: ["m * v / 1000", "m * v / 10", "m * v", "m * v * v / 100"],
          figure: (v, f) => {
            const s = f.svg(340, 190);
            s.add(f.line(120, 10, 120, 176), f.line(220, 10, 220, 176), f.ground(100, 240, 176), f.line(170, 10, 170, 40, "thin"), f.nesne("weight", 140, 40, 60, 54, ""), f.text(170, 78, kg(f, v.m), { halo: true, size: 13 }),
              f.arrow(244, 110, 244, 46, "acc", 9), f.text(254, 78, "v = " + f.n(v.v) + " m/s", { a: "start", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir asansörün kabini ve içindeki yolcular toplam {m} kg kütlelidir. Kabin yukarı doğru sabit {v} m/s hızla çıkarken motorun kabine uyguladığı kuvvetin gücü kaç kW'tır? (g = 10 m/s²; sürtünmeler ihmal edilecek)",
            "An elevator cabin and its passengers have a total mass of {m} kg. While the cabin rises at a constant {v} m/s, what is the power of the force the motor exerts on the cabin, in kW? (g = 10 m/s²; ignore friction)",
            "Eine Aufzugskabine mit Fahrgästen hat eine Gesamtmasse von {m} kg. Wie groß ist die Leistung der Kraft, die der Motor auf die Kabine ausübt, in kW, während die Kabine mit konstant {v} m/s aufwärts fährt? (g = 10 m/s²; Reibung vernachlässigen)")),
          steps: X((w) => [
            w("Sabit hızda ivme sıfırdır: motorun kuvveti ağırlığa eşittir, F = mg = {m} · 10 = {=m*10} N.", "At constant speed the acceleration is zero, so the motor's force equals the weight: F = mg = {m} · 10 = {=m*10} N.", "Bei konstanter Geschwindigkeit ist die Beschleunigung null, die Motorkraft ist also gleich der Gewichtskraft: F = mg = {m} · 10 = {=m*10} N."),
            w("P = F · v = {=m*10} · {v} = {=m*10*v} W = {=m*v/100:2} kW.", "P = F · v = {=m*10} · {v} = {=m*10*v} W = {=m*v/100:2} kW.", "P = F · v = {=m*10} · {v} = {=m*10*v} W = {=m*v/100:2} kW.")]),
        },
        { // k3 merdiven çıkan kişi
          vars: { m: { values: [50, 60, 70, 80] }, n: { values: [10, 12, 15, 20] }, hb: { values: [15, 16, 18, 20] }, t: { values: [6, 8, 10, 12, 15, 20] } },
          where: tamD("m * n * hb / (10 * t)", 1),
          answer: "m * n * hb / (10 * t)", decimals: 1, unit: "W",
          distractors: ["m * n * hb / t", "m * n * hb / (100 * t)", "m * n * hb * t / 10", "m * n * hb / (1000 * t)"],
          figure: (v, f) => {
            const s = f.svg(340, 190), sh = 0.4 * v.hb, sw = 10, x0 = 72, yb = 176, pts = [[x0, yb]];
            for (let i = 1; i <= v.n; i++) pts.push([x0 + (i - 1) * sw, yb - i * sh], [x0 + i * sw, yb - i * sh]);
            pts.push([x0 + v.n * sw, yb]);
            const xt = x0 + v.n * sw;
            s.add(f.polyline(pts), f.ground(x0 - 10, xt + 60, yb), f.insan(xt - 6 - sw / 2, yb - v.n * sh, kg(f, v.m)),
              f.dimV(x0 - 14, yb - sh, yb, f.n(v.hb) + " cm", true, true), f.text(xt + 16, yb - v.n * sh / 2, "n = " + f.n(v.n), { a: "start", halo: true, size: 12 }), f.text(xt + 16, yb - v.n * sh / 2 + 18, "t = " + f.n(v.t) + " s", { a: "start", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} kg olan bir kişi, her basamağı {hb} cm yüksekliğinde olan {n} basamaklı bir merdiveni {t} s'de sabit hızla çıkıyor. Kişinin merdiven çıkarken harcadığı ortalama güç kaç W'tır? (g = 10 m/s²; yalnız yükselme için gereken iş hesaplanacak)",
            "A person of mass {m} kg climbs a flight of {n} steps, each {hb} cm high, in {t} s at constant speed. What is the average power the person spends on the climb, in W? (g = 10 m/s²; count only the work needed for the rise)",
            "Eine Person der Masse {m} kg steigt in {t} s mit konstanter Geschwindigkeit eine Treppe mit {n} Stufen von je {hb} cm Höhe hinauf. Wie groß ist die mittlere Leistung der Person beim Steigen in W? (g = 10 m/s²; nur die für den Höhengewinn nötige Arbeit zählt)")),
          steps: X((w) => [
            w("Toplam yükseklik: h = {n} · {hb} cm = {=n*hb/100:2} m. Yapılan iş: W = mgh = {m} · 10 · {=n*hb/100:2} = {=m*10*n*hb/100:1} J.", "Total height: h = {n} · {hb} cm = {=n*hb/100:2} m. Work done: W = mgh = {m} · 10 · {=n*hb/100:2} = {=m*10*n*hb/100:1} J.", "Gesamthöhe: h = {n} · {hb} cm = {=n*hb/100:2} m. Verrichtete Arbeit: W = mgh = {m} · 10 · {=n*hb/100:2} = {=m*10*n*hb/100:1} J."),
            w("P = W / t = {=m*10*n*hb/100:1} / {t} = {=m*n*hb/(10*t):1} W.", "P = W / t = {=m*10*n*hb/100:1} / {t} = {=m*n*hb/(10*t):1} W.", "P = W / t = {=m*10*n*hb/100:1} / {t} = {=m*n*hb/(10*t):1} W.")]),
        },
        { // k4 su pompası
          vars: { V: { values: [200, 300, 500, 600, 800, 1000, 1200] }, h: { values: [5, 8, 10, 12, 15, 20] }, t: { values: [20, 30, 50, 60, 100] } },
          where: tamD("V * h * 10 / t", 1),
          answer: "V * h * 10 / t", decimals: 1, unit: "W",
          distractors: ["V * h / t", "V * h * t / 10", "V * h / (10 * t)", "V * h * 100 / t"],
          figure: (v, f) => {
            const s = f.svg(340, 190), yb = 170, yt = yb - v.h * 6;
            s.add(f.ground(20, 320, yb), f.rect(40, yb - 28, 110, 28, "liq"), f.su(40, 150, yb - 28), f.text(95, yb - 12, f.n(v.V) + " L", { halo: true, size: 12 }),
              f.polyline([[110, yb - 20], [110, yt + 14], [240, yt + 14]]), f.box(240, yt - 24, 70, 40, FC(f, "depo", "tank", "Tank")), f.dimV(210, yt + 14, yb - 28, "h = " + f.n(v.h) + " m", true, true), f.text(325, yt + 36, "t = " + f.n(v.t) + " s", { a: "end", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir su pompası, yer seviyesindeki bir havuzdan {V} litre suyu {t} s'de, havuzun su seviyesinden {h} m yükseklikteki bir depoya çıkarıyor. Pompanın suya aktardığı ortalama güç kaç W'tır? (suyun yoğunluğu 1 kg/L; g = 10 m/s²; su depoya sakin biçimde giriyor, sürtünmeler ihmal edilecek)",
            "A water pump raises {V} litres of water from a pool in {t} s into a tank {h} m above the water level of the pool. What is the average power the pump delivers to the water, in W? (water density 1 kg/L; g = 10 m/s²; the water enters the tank gently, ignore friction)",
            "Eine Wasserpumpe befördert {V} Liter Wasser in {t} s aus einem Becken in einen Tank, der {h} m über dem Wasserspiegel des Beckens liegt. Wie groß ist die mittlere Leistung, die die Pumpe an das Wasser abgibt, in W? (Dichte des Wassers 1 kg/L; g = 10 m/s²; das Wasser fließt ruhig in den Tank, Reibung vernachlässigen)")),
          steps: X((w) => [
            w("Suyun kütlesi m = {V} kg. Su {h} m yükseltildiği için yapılan iş W = mgh = {V} · 10 · {h} = {=V*10*h} J.", "The water's mass is m = {V} kg. It is raised {h} m, so the work done is W = mgh = {V} · 10 · {h} = {=V*10*h} J.", "Die Wassermasse beträgt m = {V} kg. Es wird um {h} m gehoben, also W = mgh = {V} · 10 · {h} = {=V*10*h} J."),
            w("P = W / t = {=V*10*h} / {t} = {=V*h*10/t:1} W.", "P = W / t = {=V*10*h} / {t} = {=V*h*10/t:1} W.", "P = W / t = {=V*10*h} / {t} = {=V*h*10/t:1} W.")]),
        },
        { // k5 sürtünmeli yatay çekme, sabit hız
          vars: { m: { values: [40, 50, 60, 80, 100] }, mu: { values: [0.2, 0.25, 0.3, 0.4, 0.5] }, x: { values: [10, 12, 15, 20, 25] }, t: { values: [5, 8, 10, 20] } },
          where: tamD("mu * m * 10 * x / t", 1),
          answer: "mu * m * 10 * x / t", decimals: 1, unit: "W",
          distractors: ["mu * m * x / t", "m * 10 * x / t", "mu * m * 10 * t / x", "mu * m * 10 * x"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yb = 100;
            s.add(f.zemin("plain", 20, 320, yb), f.nesne("wood", 40, yb - 36, 56, 36, kg(f, v.m)), f.arrow(102, yb - 18, 156, yb - 18, "acc", 8), f.text(104, yb - 34, FC(f, "v (sabit)", "v (constant)", "v (konstant)"), { a: "start", halo: true, size: 12 }),
              f.dimH(68, 68 + 240, yb + 22, "x = " + f.n(v.x) + " m", true, true), f.text(310, yb - 46, "μ = " + f.n(v.mu), { a: "end", halo: true }), f.text(310, yb - 24, "t = " + f.n(v.t) + " s", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Kinetik sürtünme katsayısı μ = {mu} olan yatay bir zeminde, kütlesi {m} kg olan bir sandık, yatay bir kuvvetle {x} m'lik yolu {t} s'de sabit hızla çekiliyor. Çeken kuvvetin ortalama gücü kaç W'tır? (g = 10 m/s²)",
            "On a horizontal floor with a coefficient of kinetic friction μ = {mu}, a crate of mass {m} kg is pulled by a horizontal force at constant speed over {x} m in {t} s. What is the average power of the pulling force, in W? (g = 10 m/s²)",
            "Auf einem waagerechten Boden mit der Gleitreibungszahl μ = {mu} wird eine Kiste der Masse {m} kg mit einer waagerechten Kraft in {t} s mit konstanter Geschwindigkeit über {x} m gezogen. Wie groß ist die mittlere Leistung der Zugkraft in W? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Sabit hızda çeken kuvvet sürtünme kuvvetine eşittir: F = μmg = {mu} · {m} · 10 = {=mu*m*10:1} N.", "At constant speed the pulling force equals the friction force: F = μmg = {mu} · {m} · 10 = {=mu*m*10:1} N.", "Bei konstanter Geschwindigkeit ist die Zugkraft gleich der Reibungskraft: F = μmg = {mu} · {m} · 10 = {=mu*m*10:1} N."),
            w("W = F · x = {=mu*m*10:1} · {x} = {=mu*m*10*x:1} J; P = W / t = {=mu*m*10*x:1} / {t} = {=mu*m*10*x/t:1} W.", "W = F · x = {=mu*m*10:1} · {x} = {=mu*m*10*x:1} J; P = W / t = {=mu*m*10*x:1} / {t} = {=mu*m*10*x/t:1} W.", "W = F · x = {=mu*m*10:1} · {x} = {=mu*m*10*x:1} J; P = W / t = {=mu*m*10*x:1} / {t} = {=mu*m*10*x/t:1} W.")]),
        },
      ],
    });
  }

  // ---------- fiz11-enerji-verim-kolay: verim = yararlı enerji / verilen enerji ----------
  {
    const O = { subject: "fizik", topic: "enerji", grade: 11, level: 1 };
    QB.add({
      id: "fiz11-enerji-verim-kolay", ...O, aile: "enerji-verim", unit: "%",
      scenarios: [
        { // k1 elektrik motoru yük kaldırır
          vars: { m: { values: [100, 200, 300, 400, 500] }, h: { values: [4, 5, 6, 8, 10] }, E: { values: [5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60] } },
          where: "m * h / E <= 95 and m * h / E >= 20 and " + tamD("m * h / E", 1),
          answer: "m * h / E", decimals: 1, unit: "%",
          distractors: ["m * h / (10 * E)", "10 * m * h / E", "100 - m * h / E", "m * h / (100 * E)"],
          figure: (v, f) => {
            const s = f.svg(340, 190), yb = 172, yt = 44, yy = yb - 20 - v.h * 10;
            s.add(f.ground(20, 320, yb), f.box(40, yt - 6, 60, 36, FC(f, "motor", "motor", "Motor")), f.makara(150, yt + 12, 12), f.line(100, yt + 12, 138, yt + 12, "thin"), f.line(162, yt + 12, 162, yy), f.nesne("weight", 132, yy, 60, 20, kg(f, v.m)),
              f.dimV(214, yy + 20, yb, "h = " + f.n(v.h) + " m", false, true), f.arrow(10, yt + 12, 38, yt + 12, "acc", 8), f.text(10, yt - 16, "E = " + f.n(v.E) + " kJ", { a: "start", halo: true, size: 12 }), "");
            return s;
          },
          text: X((w) => w("Bir elektrik motoru, {E} kJ'lük elektrik enerjisi harcayarak kütlesi {m} kg olan bir yükü sabit hızla {h} m yüksekliğe kaldırıyor. Motorun verimi yüzde kaçtır? (g = 10 m/s²; yük başlangıçta ve sonunda durgundur)",
            "An electric motor uses {E} kJ of electrical energy to raise a load of mass {m} kg at constant speed to a height of {h} m. What is the motor's efficiency, in percent? (g = 10 m/s²; the load is at rest at the start and at the end)",
            "Ein Elektromotor verbraucht {E} kJ elektrische Energie, um eine Last der Masse {m} kg mit konstanter Geschwindigkeit auf {h} m Höhe zu heben. Wie groß ist der Wirkungsgrad des Motors in Prozent? (g = 10 m/s²; die Last ruht am Anfang und am Ende)")),
          steps: X((w) => [
            w("Yararlı enerji, yükün potansiyel enerji artışıdır: E_yararlı = mgh = {m} · 10 · {h} = {=m*10*h} J. Harcanan enerji: {E} kJ = {=E*1000} J.", "The useful energy is the gain in potential energy: E_useful = mgh = {m} · 10 · {h} = {=m*10*h} J. Energy used: {E} kJ = {=E*1000} J.", "Die Nutzenergie ist die Zunahme der potenziellen Energie: E_Nutz = mgh = {m} · 10 · {h} = {=m*10*h} J. Aufgewendete Energie: {E} kJ = {=E*1000} J."),
            w("Verim = {=m*10*h} / {=E*1000} · 100 = % {=m*h/E:1}.", "Efficiency = {=m*10*h} / {=E*1000} · 100 = {=m*h/E:1} %.", "Wirkungsgrad = {=m*10*h} / {=E*1000} · 100 = {=m*h/E:1} %.")]),
        },
        { // k2 ampul: elektrik gücü ve ısı kaybı
          vars: { P: { values: [10, 20, 40, 60, 75, 100] }, Q: { values: [2, 4, 6, 8, 10, 15, 20, 30, 40, 45, 50, 60, 75, 80, 90] } },
          where: "Q < P and Q >= 0.2 * P and " + tamD("100 * (P - Q) / P", 1) + " and 100 * (P - Q) / P >= 5",
          answer: "100 * (P - Q) / P", decimals: 1, unit: "%",
          distractors: ["100 * Q / P", "P - Q", "100 * (P - Q) / Q", "100 * P / (P + Q)"],
          figure: (v, f) => {
            const s = f.svg(340, 150);
            s.add(f.circle(170, 70, 28), f.arrow(30, 70, 138, 70, "acc", 9), f.text(30, 50, "P = " + f.n(v.P) + " W", { a: "start", halo: true }), f.arrow(196, 50, 250, 24, "acc", 8), f.text(256, 22, FC(f, "ışık", "light", "Licht"), { a: "start", halo: true }),
              f.arrow(196, 90, 250, 116, "acc", 8), f.text(256, 120, FC(f, "ısı: ", "heat: ", "Wärme: ") + f.n(v.Q) + " W", { a: "start", halo: true }), f.text(170, 70, FC(f, "ampul", "bulb", "Lampe"), { size: 12 }));
            return s;
          },
          text: X((w) => w("Elektrik gücü {P} W olan bir ampul, bu gücün {Q} W'ını ısı olarak ortama yayıyor; geri kalanı ışık olarak çıkıyor. Ampulün verimi yüzde kaçtır?",
            "A lamp with an electrical power of {P} W gives off {Q} W of that power as heat to its surroundings; the rest leaves as light. What is the lamp's efficiency, in percent?",
            "Eine Lampe mit einer elektrischen Leistung von {P} W gibt {Q} W dieser Leistung als Wärme an die Umgebung ab; der Rest wird als Licht abgestrahlt. Wie groß ist der Wirkungsgrad der Lampe in Prozent?")),
          steps: X((w) => [
            w("Işığa dönüşen (yararlı) güç: {P} − {Q} = {=P-Q} W.", "Power converted to light (useful): {P} − {Q} = {=P-Q} W.", "In Licht umgewandelte (Nutz-)Leistung: {P} − {Q} = {=P-Q} W."),
            w("Verim = {=P-Q} / {P} · 100 = % {=100*(P-Q)/P:1}.", "Efficiency = {=P-Q} / {P} · 100 = {=100*(P-Q)/P:1} %.", "Wirkungsgrad = {=P-Q} / {P} · 100 = {=100*(P-Q)/P:1} %.")]),
        },
        { // k3 baraj-türbin
          vars: { m: { values: [500, 1000, 2000, 2500] }, h: { values: [10, 20, 25, 40, 50] }, Pe: { values: [50, 80, 100, 120, 150, 200, 250, 300, 400, 500, 800] } },
          where: "10000 * Pe / (m * h) >= 20 and 10000 * Pe / (m * h) <= 95 and " + tamD("10000 * Pe / (m * h)", 1),
          answer: "10000 * Pe / (m * h)", decimals: 1, unit: "%",
          distractors: ["100 * Pe / (m * h)", "1000 * Pe / (m * h)", "100000 * Pe / (m * h)", "100 - 10000 * Pe / (m * h)"],
          figure: (v, f) => {
            const s = f.svg(340, 190), yb = 170, yw = yb - 20 - v.h * 2.4;
            s.add(f.ground(20, 320, yb), f.poly([[110, yb], [110, yw - 16], [128, yw - 16], [128, yb]]), f.rect(20, yw, 90, yb - yw, "liq"), f.su(20, 110, yw), f.rect(128, yb - 30, 64, 30), f.text(160, yb - 15, FC(f, "türbin", "turbine", "Turbine"), { size: 10 }),
              f.arrow(119, yw - 4, 119, yb - 34, "acc", 7), f.dimV(88, yw, yb, "h = " + f.n(v.h) + " m", true, true), f.text(20, 14, FC(f, "su: ", "water: ", "Wasser: ") + f.n(v.m) + " kg/s", { a: "start", halo: true }), f.text(310, 130, FC(f, "elektrik: ", "electrical: ", "elektrisch: ") + f.n(v.Pe) + " kW", { a: "end", halo: true }), f.arrow(196, yb - 14, 232, yb - 14, "acc", 8));
            return s;
          },
          text: X((w) => w("Bir hidroelektrik santralinde her saniye {m} kg su, türbinlerin {h} m yukarısındaki bir seviyeden türbinlere akıyor ve jeneratör {Pe} kW elektrik gücü üretiyor. Santralin verimi yüzde kaçtır? (g = 10 m/s²; suyun yükselti kaybından başka enerji girdisi yoktur)",
            "In a hydroelectric plant {m} kg of water flows every second from a level {h} m above the turbines down to the turbines, and the generator produces {Pe} kW of electrical power. What is the plant's efficiency, in percent? (g = 10 m/s²; the only energy input is the water's loss of height)",
            "In einem Wasserkraftwerk strömen jede Sekunde {m} kg Wasser von einem {h} m über den Turbinen liegenden Niveau zu den Turbinen, und der Generator erzeugt {Pe} kW elektrische Leistung. Wie groß ist der Wirkungsgrad des Kraftwerks in Prozent? (g = 10 m/s²; die einzige Energiezufuhr ist der Höhenverlust des Wassers)")),
          steps: X((w) => [
            w("Suyun saniyede verdiği potansiyel enerji, yani verilen güç: P_giren = mgh = {m} · 10 · {h} = {=m*10*h} W = {=m*h/100:1} kW.", "The potential energy the water loses each second, i.e. the input power: P_in = mgh = {m} · 10 · {h} = {=m*10*h} W = {=m*h/100:1} kW.", "Die pro Sekunde verlorene potenzielle Energie des Wassers, also die zugeführte Leistung: P_zu = mgh = {m} · 10 · {h} = {=m*10*h} W = {=m*h/100:1} kW."),
            w("Verim = {Pe} / {=m*h/100:1} · 100 = % {=10000*Pe/(m*h):1}.", "Efficiency = {Pe} / {=m*h/100:1} · 100 = {=10000*Pe/(m*h):1} %.", "Wirkungsgrad = {Pe} / {=m*h/100:1} · 100 = {=10000*Pe/(m*h):1} %.")]),
        },
        { // k4 otomobil motoru: yakıt enerjisi ve verimden yararlı iş (ters yön: verim verilmiş)
          vars: { E: { values: [50, 80, 100, 120, 150, 200, 250] }, eta: { values: [20, 25, 30, 35, 40] } },
          where: tamD("E * eta / 100", 2),
          answer: "E * eta / 100", decimals: 2, unit: "MJ",
          distractors: ["E * 100 / eta", "E - E * eta / 100", "E / eta", "E * eta / 10"],
          figure: (v, f) => {
            const s = f.svg(340, 150);
            s.add(f.car(120, 100, 90), f.arrow(30, 82, 112, 82, "acc", 9), f.text(30, 62, FC(f, "yakıt: ", "fuel: ", "Kraftstoff: ") + f.n(v.E) + " MJ", { a: "start", halo: true }), f.arrow(216, 80, 290, 80, "acc", 9), f.text(236, 60, FC(f, "yararlı iş: ?", "useful work: ?", "Nutzarbeit: ?"), { a: "start", halo: true }),
              f.text(166, 120, "η = % " + f.n(v.eta), { halo: true }), f.ground(20, 320, 104));
            return s;
          },
          text: X((w) => w("Verimi %{eta} olan bir otomobil motoru, yakıtın yanmasından {E} MJ enerji alıyor. Motorun bu enerjiden tekerleklere aktardığı yararlı iş kaç MJ'dür?",
            "A car engine with an efficiency of {eta} % takes {E} MJ of energy from burning fuel. How much useful work, in MJ, does the engine deliver to the wheels from this energy?",
            "Ein Automotor mit einem Wirkungsgrad von {eta} % erhält {E} MJ Energie aus der Verbrennung des Kraftstoffs. Wie viel Nutzarbeit gibt der Motor aus dieser Energie in MJ an die Räder ab?")),
          steps: X((w) => [
            w("Verim, yararlı işin verilen enerjiye oranıdır: η = W_yararlı / E_verilen.", "Efficiency is the ratio of useful work to the energy supplied: η = W_useful / E_supplied.", "Der Wirkungsgrad ist das Verhältnis von Nutzarbeit zu zugeführter Energie: η = W_Nutz / E_zu."),
            w("W_yararlı = η · E = {=eta/100:2} · {E} = {=E*eta/100:2} MJ.", "W_useful = η · E = {=eta/100:2} · {E} = {=E*eta/100:2} MJ.", "W_Nutz = η · E = {=eta/100:2} · {E} = {=E*eta/100:2} MJ.")]),
        },
        { // k5 eğik düzlem: verim
          vars: { m: { values: [20, 40, 50, 60, 80] }, h: { values: [1, 1.5, 2] }, L: { values: [4, 5, 6, 8, 10] }, F: { values: [60, 80, 100, 120, 150, 160, 200, 250, 300, 400] } },
          where: "1000 * m * h / (F * L) >= 30 and 1000 * m * h / (F * L) <= 95 and " + tamD("1000 * m * h / (F * L)", 1) + " and h / L < 0.45",
          answer: "1000 * m * h / (F * L)", decimals: 1, unit: "%",
          distractors: ["10 * m * h / (F * L)", "100 * m * h / (F * L)", "F * L / (10 * m * h) * 100", "100 * F * L / (1000 * m * h)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), L = 200, aci = (Math.asin(v.h / v.L) * 180) / Math.PI, H = L * Math.tan((aci * Math.PI) / 180) * 0.95;
            s.add(f.egikDuzlem({ x: 50, yb: 140, L: 220, aci: Math.min(aci, 32), zemin: true, aciEt: "", blok: { w: 36, h: 24, s: 0.45 } }),
              f.text(60, 20, FC(f, "kütle: ", "mass: ", "Masse: ") + f.n(v.m) + " kg", { a: "start", halo: true }), f.text(60, 40, FC(f, "itme kuvveti: ", "push force: ", "Schubkraft: ") + f.n(v.F) + " N (" + FC(f, "eğime paralel", "parallel to slope", "parallel zur Schräge") + ")", { a: "start", halo: true, size: 12 }),
              f.text(280, 100, "h = " + f.n(v.h) + " m", { a: "start", halo: true }), f.text(160, 158, FC(f, "eğik yol: ", "slope length: ", "Schräge: ") + f.n(v.L) + " m", { halo: true }));
            return s;
          },
          text: X((w) => w("Sürtünmeli bir eğik düzlemde kütlesi {m} kg olan bir sandık, eğik düzleme paralel ve sabit {F} N'luk bir kuvvetle, {L} m uzunluğundaki yol boyunca {h} m yüksekliğe sabit hızla çıkarılıyor. Eğik düzlemin verimi yüzde kaçtır? (g = 10 m/s²)",
            "A crate of mass {m} kg is pushed up a rough incline by a constant force of {F} N parallel to the slope, along a path {L} m long, to a height of {h} m at constant speed. What is the efficiency of the incline, in percent? (g = 10 m/s²)",
            "Eine Kiste der Masse {m} kg wird auf einer rauen Schräge mit einer konstanten Kraft von {F} N parallel zur Schräge entlang eines {L} m langen Weges mit konstanter Geschwindigkeit auf {h} m Höhe geschoben. Wie groß ist der Wirkungsgrad der Schräge in Prozent? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Yararlı iş yükün potansiyel enerji artışıdır: mgh = {m} · 10 · {h} = {=m*10*h:1} J. Verilen iş: F · L = {F} · {L} = {=F*L} J.", "Useful work is the gain in potential energy: mgh = {m} · 10 · {h} = {=m*10*h:1} J. Work supplied: F · L = {F} · {L} = {=F*L} J.", "Nutzarbeit ist die Zunahme der potenziellen Energie: mgh = {m} · 10 · {h} = {=m*10*h:1} J. Zugeführte Arbeit: F · L = {F} · {L} = {=F*L} J."),
            w("Verim = {=m*10*h:1} / {=F*L} · 100 = % {=1000*m*h/(F*L):1}.", "Efficiency = {=m*10*h:1} / {=F*L} · 100 = {=1000*m*h/(F*L):1} %.", "Wirkungsgrad = {=m*10*h:1} / {=F*L} · 100 = {=1000*m*h/(F*L):1} %.")]),
        },
      ],
    });
  }

  // ---------- fiz11-enerji-yay-grafik-kolay: kuvvet–yer değiştirme grafiğinin altındaki alan = iş / yay enerjisi ----------
  {
    const O = { subject: "fizik", topic: "enerji", grade: 11, level: 1 };
    const G0 = (o) => ({ x: 56, y: 28, w: 220, h: 130, fx: (t) => String(t).replace(".", ","), fy: (t) => String(t).replace(".", ","), ...o });
    QB.add({
      id: "fiz11-enerji-yay-grafik-kolay", ...O, aile: "enerji-yay-grafik", unit: "J",
      scenarios: [
        { // k1 yay: F–x doğrusal, enerji = üçgen alan
          vars: { F0: { values: [10, 20, 30, 40, 60, 80] }, x0: { values: [10, 20, 30, 40] } },
          where: tamD("F0 * x0 / 200", 2),
          answer: "F0 * x0 / 200", decimals: 2, unit: "J",
          distractors: ["F0 * x0 / 100", "F0 * x0 / 2", "F0 * x0 / 20000", "F0 * x0 / 400"],
          figure: (v, f) => { const s = f.svg(340, 190); s.add(f.graph(G0({ xmax: v.x0 * 1.25, ymax: v.F0 * 1.25, xticks: [v.x0], yticks: [v.F0], pts: [[0, 0], [v.x0, v.F0]], xLabel: "x (cm)", yLabel: "F (N)" }))); return s; },
          text: X((w) => w("Bir yayı germek için uygulanan kuvvetin yayın uzamasına göre değişimi şekildeki grafikte verilmiştir. Yay {x0} cm uzatıldığında {F0} N'luk kuvvet gerekmektedir. Bu uzamada yayda depolanan esneklik potansiyel enerjisi kaç J'dür? (yay Hooke yasasına uyar)",
            "The graph shows how the force applied to stretch a spring depends on its extension. A force of {F0} N is needed when the spring is stretched {x0} cm. How much elastic potential energy, in J, is stored in the spring at this extension? (the spring obeys Hooke's law)",
            "Das Diagramm zeigt, wie die zum Dehnen einer Feder aufgewendete Kraft von der Dehnung abhängt. Bei einer Dehnung von {x0} cm ist eine Kraft von {F0} N nötig. Wie viel elastische potenzielle Energie ist bei dieser Dehnung in der Feder gespeichert, in J? (die Feder folgt dem Hookeschen Gesetz)")),
          steps: X((w) => [
            w("Grafikte kuvvet–uzama doğrusal olduğundan enerji, eğrinin altında kalan üçgenin alanıdır; x = {x0} cm = {=x0/100:2} m.", "Since force is linear in extension, the energy equals the area of the triangle under the line; x = {x0} cm = {=x0/100:2} m.", "Da die Kraft linear mit der Dehnung wächst, ist die Energie gleich der Dreiecksfläche unter der Geraden; x = {x0} cm = {=x0/100:2} m."),
            w("E = ½ · F · x = ½ · {F0} · {=x0/100:2} = {=F0*x0/200:2} J.", "E = ½ · F · x = ½ · {F0} · {=x0/100:2} = {=F0*x0/200:2} J.", "E = ½ · F · x = ½ · {F0} · {=x0/100:2} = {=F0*x0/200:2} J.")]),
        },
        { // k2 sabit kuvvet: dikdörtgen alan
          vars: { F: { values: [20, 30, 40, 50, 60, 80] }, d: { values: [2, 3, 4, 5, 6, 8] } },
          answer: "F * d", decimals: 0, unit: "J",
          distractors: ["F * d / 2", "F + d", "F / d", "F * d * d"],
          figure: (v, f) => { const s = f.svg(340, 190); s.add(f.graph(G0({ xmax: v.d * 1.25, ymax: v.F * 1.25, xticks: [v.d], yticks: [v.F], pts: [[0, v.F], [v.d, v.F]], xLabel: "x (m)", yLabel: "F (N)" }))); return s; },
          text: X((w) => w("Yatay bir yolda bir kutuyu çeken kuvvetin, kutunun aldığı yola göre değişimi grafikte verilmiştir. Kuvvet doğrultusu hareket doğrultusundadır. Kutu {d} m yol aldığında kuvvetin yaptığı iş kaç J'dür?",
            "The graph shows the force pulling a box along a horizontal path as a function of the distance covered. The force acts along the direction of motion. How much work, in J, does the force do while the box covers {d} m?",
            "Das Diagramm zeigt die Kraft, die eine Kiste auf einem waagerechten Weg zieht, in Abhängigkeit vom zurückgelegten Weg. Die Kraft wirkt in Bewegungsrichtung. Wie viel Arbeit in J verrichtet die Kraft, während die Kiste {d} m zurücklegt?")),
          steps: X((w) => [
            w("Kuvvet sabit olduğundan grafiğin altındaki alan bir dikdörtgendir: yükseklik {F} N, taban {d} m.", "The force is constant, so the area under the graph is a rectangle: height {F} N, base {d} m.", "Die Kraft ist konstant, die Fläche unter dem Graphen ist also ein Rechteck: Höhe {F} N, Breite {d} m."),
            w("W = F · x = {F} · {d} = {=F*d:0} J.", "W = F · x = {F} · {d} = {=F*d:0} J.", "W = F · x = {F} · {d} = {=F*d:0} J.")]),
        },
        { // k3 artan sonra sabit kuvvet: yamuk
          vars: { F1: { values: [20, 30, 40, 50, 60] }, x1: { values: [2, 4, 6] }, x2: { values: [8, 10, 12] } },
          where: "x2 > x1 + 2",
          answer: "F1 * x1 / 2 + F1 * (x2 - x1)", decimals: 0, unit: "J",
          distractors: ["F1 * x2", "F1 * x1 / 2", "F1 * x2 / 2", "F1 * (x2 - x1)"],
          figure: (v, f) => { const s = f.svg(340, 190); s.add(f.graph(G0({ xmax: v.x2 * 1.2, ymax: v.F1 * 1.25, xticks: [v.x1, v.x2], yticks: [v.F1], pts: [[0, 0], [v.x1, v.F1], [v.x2, v.F1]], xLabel: "x (m)", yLabel: "F (N)" }))); return s; },
          text: X((w) => w("Bir işçi ağır bir sandığı iterken uyguladığı yatay kuvvet, sandığın aldığı yola göre grafikteki gibi değişiyor: önce {x1} m boyunca düzgün artıyor, sonra {F1} N'da sabit kalıyor. Sandık {x2} m yol aldığında işçinin yaptığı toplam iş kaç J'dür? (kuvvet hareket doğrultusundadır)",
            "While pushing a heavy crate, a worker's horizontal force varies with the distance covered as in the graph: it rises uniformly over the first {x1} m, then stays constant at {F1} N. How much total work, in J, does the worker do when the crate has moved {x2} m? (the force is along the direction of motion)",
            "Beim Schieben einer schweren Kiste ändert sich die waagerechte Kraft eines Arbeiters mit dem Weg wie im Diagramm: Sie steigt auf den ersten {x1} m gleichmäßig an und bleibt dann bei {F1} N konstant. Wie viel Gesamtarbeit in J verrichtet der Arbeiter, wenn sich die Kiste um {x2} m bewegt hat? (die Kraft wirkt in Bewegungsrichtung)")),
          steps: X((w) => [
            w("Alan iki parçadan oluşur: 0–{x1} m arası üçgen = ½ · {F1} · {x1} = {=F1*x1/2:0} J.", "The area has two parts: from 0 to {x1} m a triangle = ½ · {F1} · {x1} = {=F1*x1/2:0} J.", "Die Fläche besteht aus zwei Teilen: von 0 bis {x1} m ein Dreieck = ½ · {F1} · {x1} = {=F1*x1/2:0} J."),
            w("{x1}–{x2} m arası dikdörtgen = {F1} · {=x2-x1} = {=F1*(x2-x1):0} J. Toplam: W = {=F1*x1/2:0} + {=F1*(x2-x1):0} = {=F1*x1/2+F1*(x2-x1):0} J.", "From {x1} to {x2} m a rectangle = {F1} · {=x2-x1} = {=F1*(x2-x1):0} J. Total: W = {=F1*x1/2:0} + {=F1*(x2-x1):0} = {=F1*x1/2+F1*(x2-x1):0} J.", "Von {x1} bis {x2} m ein Rechteck = {F1} · {=x2-x1} = {=F1*(x2-x1):0} J. Gesamt: W = {=F1*x1/2:0} + {=F1*(x2-x1):0} = {=F1*x1/2+F1*(x2-x1):0} J.")]),
        },
        { // k4 yay: iki okuma noktası arasındaki ek iş (yamuk alan)
          vars: { k: { values: [200, 400, 500, 800, 1000, 1200] }, x1: { values: [5, 10, 15, 20] }, x2: { values: [20, 30, 40, 50] } },
          where: "x2 > x1 + 5 and " + tamD("k * (x2 * x2 - x1 * x1) / 20000", 2),
          answer: "k * (x2 * x2 - x1 * x1) / 20000", decimals: 2, unit: "J",
          distractors: ["k * x2 * x2 / 20000", "k * (x2 - x1) * (x2 - x1) / 20000", "k * (x2 - x1) * x2 / 10000", "k * (x2 * x2 - x1 * x1) / 200"],
          figure: (v, f) => { const s = f.svg(340, 190), F1 = (v.k * v.x1) / 100, F2 = (v.k * v.x2) / 100; s.add(f.graph(G0({ xmax: v.x2 * 1.2, ymax: F2 * 1.2, xticks: [v.x1, v.x2], yticks: [F1, F2], pts: [[0, 0], [v.x2 * 1.1, F2 * 1.1]], xLabel: "x (cm)", yLabel: "F (N)" }))); return s; },
          text: X((w) => w("Bir yayın kuvvet–uzama grafiği şekilde verilmiştir. Yay {x1} cm uzatılmış durumdan {x2} cm uzamaya getirildiğinde yayın esneklik potansiyel enerjisi kaç J artar? (yay Hooke yasasına uyar; yay sabiti k = {k} N/m)",
            "The force–extension graph of a spring is shown. When the spring is stretched further from an extension of {x1} cm to {x2} cm, by how many joules does its elastic potential energy increase? (the spring obeys Hooke's law, with spring constant k = {k} N/m)",
            "Das Kraft-Dehnungs-Diagramm einer Feder ist dargestellt. Wird die Feder von einer Dehnung von {x1} cm auf {x2} cm weiter gedehnt, um wie viel Joule nimmt ihre elastische potenzielle Energie zu? (die Feder folgt dem Hookeschen Gesetz, Federkonstante k = {k} N/m)")),
          steps: X((w) => [
            w("Grafikten F₁ = k·x₁ = {k} · {=x1/100:2} = {=k*x1/100:0} N ve F₂ = {k} · {=x2/100:2} = {=k*x2/100:0} N okunur.", "From the graph F₁ = k·x₁ = {k} · {=x1/100:2} = {=k*x1/100:0} N and F₂ = {k} · {=x2/100:2} = {=k*x2/100:0} N.", "Aus dem Diagramm: F₁ = k·x₁ = {k} · {=x1/100:2} = {=k*x1/100:0} N und F₂ = {k} · {=x2/100:2} = {=k*x2/100:0} N."),
            w("Enerji artışı, iki dikey çizgi arasında kalan yamuğun alanıdır: ΔE = ½ (F₁ + F₂)(x₂ − x₁) = ½ · ({=k*x1/100:0} + {=k*x2/100:0}) · {=(x2-x1)/100:2} = {=k*(x2*x2-x1*x1)/20000:2} J.", "The energy increase is the area of the trapezoid between the two vertical lines: ΔE = ½ (F₁ + F₂)(x₂ − x₁) = ½ · ({=k*x1/100:0} + {=k*x2/100:0}) · {=(x2-x1)/100:2} = {=k*(x2*x2-x1*x1)/20000:2} J.", "Die Energiezunahme ist die Trapezfläche zwischen den beiden senkrechten Linien: ΔE = ½ (F₁ + F₂)(x₂ − x₁) = ½ · ({=k*x1/100:0} + {=k*x2/100:0}) · {=(x2-x1)/100:2} = {=k*(x2*x2-x1*x1)/20000:2} J.")]),
        },
        { // k5 ileri sonra geri kuvvet: net iş (alan işaretli)
          vars: { F1: { values: [20, 30, 40, 50, 60] }, F2: { values: [10, 15, 20, 25] }, x1: { values: [2, 3, 4, 5] }, x2: { values: [6, 7, 8, 10] } },
          where: "F1 > F2 and x2 > x1 + 1 and F1 * x1 - F2 * (x2 - x1) > 0",
          answer: "F1 * x1 - F2 * (x2 - x1)", decimals: 0, unit: "J",
          distractors: ["F1 * x1 + F2 * (x2 - x1)", "F1 * x1", "F2 * (x2 - x1)", "(F1 - F2) * x2"],
          figure: (v, f) => { const s = f.svg(340, 190); s.add(f.graph(G0({ xmax: v.x2 * 1.2, ymin: -v.F2 * 1.5, ymax: v.F1 * 1.25, xticks: [v.x1, v.x2], yticks: [v.F1, -v.F2], pts: [[0, v.F1], [v.x1, v.F1], [v.x1, -v.F2], [v.x2, -v.F2]], xLabel: "x (m)", yLabel: "F (N)" }))); return s; },
          text: X((w) => w("Düz bir yolda ilerleyen bir arabaya hareket doğrultusunda etki eden net kuvvet, aldığı yola göre grafikteki gibidir: ilk {x1} m boyunca ileri yönde {F1} N, sonraki yolda geri yönde {F2} N'dur (fren). Araba {x2} m yol aldığında net kuvvetin toplam işi kaç J'dür?",
            "The net force along the direction of motion on a cart moving on a straight track varies with distance as in the graph: {F1} N forward for the first {x1} m, then {F2} N backward (braking). How much total work, in J, does the net force do when the cart has covered {x2} m?",
            "Die in Bewegungsrichtung wirkende Nettokraft auf einen Wagen auf gerader Bahn ändert sich mit dem Weg wie im Diagramm: auf den ersten {x1} m {F1} N nach vorn, danach {F2} N nach hinten (Bremsen). Wie viel Gesamtarbeit in J verrichtet die Nettokraft, wenn der Wagen {x2} m zurückgelegt hat?")),
          steps: X((w) => [
            w("İleri yöndeki iş pozitif alandır: {F1} · {x1} = {=F1*x1:0} J. Geri yöndeki iş negatif alandır: −{F2} · {=x2-x1} = −{=F2*(x2-x1):0} J.", "Work in the forward direction is positive area: {F1} · {x1} = {=F1*x1:0} J. Work in the backward direction is negative area: −{F2} · {=x2-x1} = −{=F2*(x2-x1):0} J.", "Arbeit in Vorwärtsrichtung ist positive Fläche: {F1} · {x1} = {=F1*x1:0} J. Arbeit in Rückwärtsrichtung ist negative Fläche: −{F2} · {=x2-x1} = −{=F2*(x2-x1):0} J."),
            w("Toplam iş: W = {=F1*x1:0} − {=F2*(x2-x1):0} = {=F1*x1-F2*(x2-x1):0} J.", "Total work: W = {=F1*x1:0} − {=F2*(x2-x1):0} = {=F1*x1-F2*(x2-x1):0} J.", "Gesamtarbeit: W = {=F1*x1:0} − {=F2*(x2-x1):0} = {=F1*x1-F2*(x2-x1):0} J.")]),
        },
      ],
    });
  }

  // ---------- fiz11-tork-acili-kuvvet-kolay: tork = kuvvet × dik kol (açılı kuvvet, bileşenler, teğetsel ip) ----------
  {
    const O = { subject: "fizik", topic: "tork", grade: 11, level: 1 };
    const rad = (d) => (d * Math.PI) / 180;
    const SIN = "if(th == 30, 0.5, if(th == 37, 0.6, 0.8))", COS = "if(th == 37, 0.8, if(th == 53, 0.6, 0.5))";
    // açı yayı: merkez (cx, cy), yarıçap R, ekrandaki başlangıç/bitiş açıları (derece, ekran y aşağı → yukarı için negatif sin)
    const yay = (f, cx, cy, R, a1, a2) => f.path(`M ${cx + R * Math.cos(rad(a1))} ${cy - R * Math.sin(rad(a1))} A ${R} ${R} 0 0 ${a2 > a1 ? 0 : 1} ${cx + R * Math.cos(rad(a2))} ${cy - R * Math.sin(rad(a2))}`, "thin");
    QB.add({
      id: "fiz11-tork-acili-kuvvet-kolay", ...O, aile: "tork-acili", unit: "N·m",
      scenarios: [
        { // k1 kapı (üstten görünüş), kuvvet kapı yüzeyiyle θ açısı yapar → sinθ
          vars: { F: { values: [20, 30, 40, 50, 60, 80] }, d: { values: [0.4, 0.5, 0.6, 0.8, 1] }, th: { values: [30, 37, 53] } },
          where: tamD("F * d * " + SIN, 2),
          answer: "F * d * " + SIN, decimals: 2, unit: "N·m",
          distractors: ["F * d * if(th == 30, 0.87, if(th == 37, 0.8, 0.6))", "F * d", "F * " + SIN, "F * d / " + SIN],
          figure: (v, f) => {
            const s = f.svg(340, 170), y = 110, px = 50 + v.d * 200, tx = px + 70 * Math.cos(rad(v.th)), ty = y - 70 * Math.sin(rad(v.th));
            s.add(f.line(50, y, 310, y, "ln thick"), f.circle(50, y, 5), f.text(50, y + 18, "O", { cls: "b", halo: true }), f.arrow(tx, ty, px + 2, y - 2, "acc", 9), f.text(tx + 6, ty - 8, "F = " + f.n(v.F) + " N", { a: "start", halo: true }),
              yay(f, px, y, 34, 0, v.th), f.text(px + 46 * Math.cos(rad(v.th / 2)), y - 46 * Math.sin(rad(v.th / 2)) + 4, f.n(v.th) + "°", { a: "start", halo: true, size: 12 }), f.dimH(50, px, y + 40, "d = " + f.n(v.d) + " m", false, true));
            return s;
          },
          text: X((w) => w("Şekilde üstten görünen kapı, O noktasındaki menteşe etrafında dönebilmektedir. Menteşeden d = {d} m uzaklıkta kapıya {F} N büyüklüğünde bir kuvvet, kapı yüzeyi ile {th}° açı yapacak biçimde uygulanıyor. Kuvvetin menteşeye göre torkunun büyüklüğü kaç N·m'dir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
            "The door, seen from above in the figure, can turn about the hinge at O. A force of {F} N is applied to the door at a distance d = {d} m from the hinge, at an angle of {th}° to the door surface. What is the magnitude of the torque of the force about the hinge, in N·m? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8)",
            "Die in der Abbildung von oben gezeigte Tür kann sich um das Scharnier bei O drehen. Im Abstand d = {d} m vom Scharnier greift eine Kraft von {F} N unter einem Winkel von {th}° zur Türfläche an. Wie groß ist der Betrag des Drehmoments der Kraft bezüglich des Scharniers in N·m? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)")),
          steps: X((w) => [
            w("Tork için kuvvetin kola dik bileşeni gerekir: F⊥ = F · sin{th}° = {F} · {=if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):1} = {=F*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):1} N.", "Only the component of the force perpendicular to the arm produces torque: F⊥ = F · sin{th}° = {F} · {=if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):1} = {=F*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):1} N.", "Nur die zum Hebelarm senkrechte Kraftkomponente erzeugt ein Drehmoment: F⊥ = F · sin{th}° = {F} · {=if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):1} = {=F*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):1} N."),
            w("τ = F⊥ · d = {=F*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):1} · {d} = {=F*d*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):2} N·m.", "τ = F⊥ · d = {=F*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):1} · {d} = {=F*d*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):2} N·m.", "τ = F⊥ · d = {=F*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):1} · {d} = {=F*d*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):2} N·m.")]),
        },
        { // k2 somun anahtarı: kuvvet kolun dikmesi ile θ açısı yapar → cosθ
          vars: { F: { values: [20, 30, 40, 50, 60, 80, 100] }, L: { values: [20, 25, 30, 40, 50] }, th: { values: [37, 53, 60] } },
          where: tamD("F * L * " + COS + " / 100", 2),
          answer: "F * L * " + COS + " / 100", decimals: 2, unit: "N·m",
          distractors: ["F * L / 100", "F * L * if(th == 37, 0.6, if(th == 53, 0.8, 0.87)) / 100", "F * L * " + COS, "F * L / (100 * " + COS + ")"],
          figure: (v, f) => {
            const s = f.svg(340, 170), y = 70, px = 50 + v.L * 5, tx = px + 66 * Math.sin(rad(v.th)), ty = y + 66 * Math.cos(rad(v.th));
            const hex = [0, 1, 2, 3, 4, 5].map((i) => [50 + 15 * Math.cos(rad(60 * i)), y + 15 * Math.sin(rad(60 * i))]);
            s.add(f.poly(hex), f.line(50, y, px, y, "ln thick"), f.text(50, y - 26, "O", { cls: "b", halo: true }), f.line(px, y, px, y + 70, "dash"), f.arrow(tx, ty, px + Math.sin(rad(v.th)) * 3, y + Math.cos(rad(v.th)) * 3, "acc", 9), f.text(tx + 6, ty + 2, "F = " + f.n(v.F) + " N", { a: "start", halo: true }),
              yay(f, px, y, 36, -90, -90 + v.th), f.text(px - 6, y + 64, f.n(v.th) + "°", { a: "end", halo: true, size: 12 }), f.dimH(50, px, y - 34, "L = " + f.n(v.L) + " cm", false, true));
            return s;
          },
          text: X((w) => w("Bir somunu sıkmak için uzunluğu L = {L} cm olan bir anahtar, somunun merkezi O etrafında döndürülüyor. Kuvvet anahtarın ucuna, {F} N büyüklüğünde ve anahtara dik doğrultu ile {th}° açı yapacak biçimde uygulanıyor. Kuvvetin O'ya göre torku kaç N·m'dir? (cos 37° = 0,8; cos 53° = 0,6; cos 60° = 0,5)",
            "To tighten a nut, a wrench of length L = {L} cm is turned about the nut's centre O. A force of {F} N is applied at the end of the wrench, at an angle of {th}° to the direction perpendicular to the wrench. What is the torque of the force about O, in N·m? (cos 37° = 0.8; cos 53° = 0.6; cos 60° = 0.5)",
            "Zum Anziehen einer Mutter wird ein Schraubenschlüssel der Länge L = {L} cm um den Mittelpunkt O der Mutter gedreht. Am Ende des Schlüssels greift eine Kraft von {F} N unter einem Winkel von {th}° zur Senkrechten auf den Schlüssel an. Wie groß ist das Drehmoment der Kraft bezüglich O in N·m? (cos 37° = 0,8; cos 53° = 0,6; cos 60° = 0,5)")),
          steps: X((w) => [
            w("Kuvvet, kola dik doğrultudan {th}° saptığı için kola dik bileşen F⊥ = F · cos{th}° = {F} · {=if(th == 37, 0.8, if(th == 53, 0.6, 0.5)):1} = {=F*if(th == 37, 0.8, if(th == 53, 0.6, 0.5)):1} N.", "The force deviates by {th}° from the perpendicular to the wrench, so its perpendicular component is F⊥ = F · cos{th}° = {F} · {=if(th == 37, 0.8, if(th == 53, 0.6, 0.5)):1} = {=F*if(th == 37, 0.8, if(th == 53, 0.6, 0.5)):1} N.", "Die Kraft weicht um {th}° von der Senkrechten zum Schlüssel ab, ihre senkrechte Komponente ist F⊥ = F · cos{th}° = {F} · {=if(th == 37, 0.8, if(th == 53, 0.6, 0.5)):1} = {=F*if(th == 37, 0.8, if(th == 53, 0.6, 0.5)):1} N."),
            w("τ = F⊥ · L = {=F*if(th == 37, 0.8, if(th == 53, 0.6, 0.5)):1} · {=L/100:2} = {=F*L*if(th == 37, 0.8, if(th == 53, 0.6, 0.5))/100:2} N·m.", "τ = F⊥ · L = {=F*if(th == 37, 0.8, if(th == 53, 0.6, 0.5)):1} · {=L/100:2} = {=F*L*if(th == 37, 0.8, if(th == 53, 0.6, 0.5))/100:2} N·m.", "τ = F⊥ · L = {=F*if(th == 37, 0.8, if(th == 53, 0.6, 0.5)):1} · {=L/100:2} = {=F*L*if(th == 37, 0.8, if(th == 53, 0.6, 0.5))/100:2} N·m.")]),
        },
        { // k3 pedal: düşey kuvvet, pedal kolu yatayla θ açısında → cosθ
          vars: { F: { values: [100, 150, 200, 250, 300, 400] }, L: { values: [16, 17.5, 20, 25] }, th: { values: [37, 53, 60] } },
          where: tamD("F * L * " + COS + " / 100", 2),
          answer: "F * L * " + COS + " / 100", decimals: 2, unit: "N·m",
          distractors: ["F * L / 100", "F * L * if(th == 37, 0.6, if(th == 53, 0.8, 0.87)) / 100", "F * L * " + COS, "F * L / (100 * " + COS + ")"],
          figure: (v, f) => {
            const s = f.svg(340, 170), ox = 110, oy = 60, ex = ox + v.L * 6 * Math.cos(rad(v.th)), ey = oy + v.L * 6 * Math.sin(rad(v.th));
            s.add(f.circle(ox, oy, 14), f.dot(ox, oy, 3), f.line(ox, oy, ex, ey, "ln thick"), f.rect(ex - 16, ey - 3, 32, 6, "obj", 2), f.line(ox, oy, ox + v.L * 6 + 40, oy, "dash"), yay(f, ox, oy, 44, 0, -v.th), f.text(ox + 52 * Math.cos(rad(v.th / 2)), oy + 52 * Math.sin(rad(v.th / 2)), f.n(v.th) + "°", { a: "start", halo: true, size: 12 }),
              f.arrow(ex, ey - 48, ex, ey - 8, "acc", 9), f.text(ex + 10, ey - 30, "F = " + f.n(v.F) + " N", { a: "start", halo: true }), f.text(ox - 12, oy - 22, "O", { cls: "b", halo: true }), f.text(ox + (ex - ox) / 2 - 14, oy + (ey - oy) / 2 + 16, "L = " + f.n(v.L) + " cm", { a: "end", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir bisikletin ayak pedalının kolu, orta eksen O etrafında dönmektedir; kol uzunluğu L = {L} cm'dir. Kol yatayla {th}° açı yapacak konumdayken pedala düşey doğrultuda, aşağı yönde {F} N'luk kuvvet uygulanıyor. Kuvvetin O'ya göre torku kaç N·m'dir? (cos 37° = 0,8; cos 53° = 0,6; cos 60° = 0,5)",
            "The crank arm of a bicycle pedal turns about the axle O; its length is L = {L} cm. With the arm at {th}° to the horizontal, a downward vertical force of {F} N is applied to the pedal. What is the torque of this force about O, in N·m? (cos 37° = 0.8; cos 53° = 0.6; cos 60° = 0.5)",
            "Die Tretkurbel eines Fahrradpedals dreht sich um die Achse O; ihre Länge beträgt L = {L} cm. Steht die Kurbel unter {th}° zur Waagerechten, wirkt auf das Pedal eine senkrecht nach unten gerichtete Kraft von {F} N. Wie groß ist das Drehmoment dieser Kraft bezüglich O in N·m? (cos 37° = 0,8; cos 53° = 0,6; cos 60° = 0,5)")),
          steps: X((w) => [
            w("Kuvvet düşeydir; kuvvetin kolu, O'dan kuvvetin doğrultusuna olan dik uzaklıktır: d = L · cos{th}° = {=L/100:3} · {=if(th == 37, 0.8, if(th == 53, 0.6, 0.5)):1} = {=L*if(th == 37, 0.8, if(th == 53, 0.6, 0.5))/100:3} m.", "The force is vertical; its lever arm is the perpendicular distance from O to its line of action: d = L · cos{th}° = {=L/100:3} · {=if(th == 37, 0.8, if(th == 53, 0.6, 0.5)):1} = {=L*if(th == 37, 0.8, if(th == 53, 0.6, 0.5))/100:3} m.", "Die Kraft ist senkrecht; ihr Hebelarm ist der senkrechte Abstand von O zur Wirkungslinie: d = L · cos{th}° = {=L/100:3} · {=if(th == 37, 0.8, if(th == 53, 0.6, 0.5)):1} = {=L*if(th == 37, 0.8, if(th == 53, 0.6, 0.5))/100:3} m."),
            w("τ = F · d = {F} · {=L*if(th == 37, 0.8, if(th == 53, 0.6, 0.5))/100:3} = {=F*L*if(th == 37, 0.8, if(th == 53, 0.6, 0.5))/100:2} N·m.", "τ = F · d = {F} · {=L*if(th == 37, 0.8, if(th == 53, 0.6, 0.5))/100:3} = {=F*L*if(th == 37, 0.8, if(th == 53, 0.6, 0.5))/100:2} N·m.", "τ = F · d = {F} · {=L*if(th == 37, 0.8, if(th == 53, 0.6, 0.5))/100:3} = {=F*L*if(th == 37, 0.8, if(th == 53, 0.6, 0.5))/100:2} N·m.")]),
        },
        { // k4 bileşenlerle: τ = x·Fy − y·Fx
          vars: { Fx: { values: [10, 20, 30] }, Fy: { values: [20, 30, 40, 50] }, x: { values: [0.2, 0.4, 0.5] }, y: { values: [0.1, 0.2, 0.3] } },
          where: "x * Fy - y * Fx > 0.5 and " + tamD("x * Fy - y * Fx", 2),
          answer: "x * Fy - y * Fx", decimals: 2, unit: "N·m",
          distractors: ["x * Fy + y * Fx", "x * Fx + y * Fy", "x * Fy", "y * Fx"],
          figure: (v, f) => {
            const s = f.svg(340, 190), ox = 56, oy = 160, sc = 300, px = ox + v.x * sc, py = oy - v.y * sc;
            s.add(f.arrow(ox, oy, 300, oy), f.arrow(ox, oy, ox, 20), f.text(310, oy, "x", { a: "start" }), f.text(ox, 10, "y"), f.circle(ox, oy, 4), f.text(ox - 10, oy + 14, "O", { a: "end", cls: "b", halo: true }), f.line(px, py, px, oy, "dash"), f.line(px, py, ox, py, "dash"), f.dot(px, py, 4),
              f.dimH(ox, px, oy + 20, "x = " + f.n(v.x) + " m", true, true), f.arrow(px, py, px + 1.8 * v.Fx, py, "acc", 8), f.text(px + 1.8 * v.Fx + 6, py + 2, "Fₓ = " + f.n(v.Fx) + " N", { a: "start", halo: true, size: 12 }), f.arrow(px, py, px, py - 1.8 * v.Fy, "acc", 8), f.text(px + 8, py - 1.8 * v.Fy - 4, "Fᵧ = " + f.n(v.Fy) + " N", { a: "start", halo: true, size: 12 }),
              f.text(ox + 6, py + (oy - py) / 2, "y = " + f.n(v.y) + " m", { a: "start", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir levha, orijinindeki O noktasından geçen eksen etrafında dönebilmektedir. Levhanın üzerindeki x = {x} m, y = {y} m koordinatlı noktaya uygulanan kuvvetin bileşenleri Fₓ = {Fx} N ve Fᵧ = {Fy} N'dur. Kuvvetin O'ya göre torkunun büyüklüğü kaç N·m'dir?",
            "A plate can rotate about an axis through the origin O. The force applied at the point with coordinates x = {x} m, y = {y} m on the plate has components Fₓ = {Fx} N and Fᵧ = {Fy} N. What is the magnitude of the torque of the force about O, in N·m?",
            "Eine Platte kann sich um eine Achse durch den Ursprung O drehen. Die im Punkt mit den Koordinaten x = {x} m, y = {y} m auf der Platte angreifende Kraft hat die Komponenten Fₓ = {Fx} N und Fᵧ = {Fy} N. Wie groß ist der Betrag des Drehmoments der Kraft bezüglich O in N·m?")),
          steps: X((w) => [
            w("Fᵧ bileşeninin kolu x'tir ve levhayı bir yönde, Fₓ bileşeninin kolu y'dir ve ters yönde döndürür: τ_y = x · Fᵧ = {x} · {Fy} = {=x*Fy:2} N·m, τ_x = y · Fₓ = {y} · {Fx} = {=y*Fx:2} N·m.", "The arm of Fᵧ is x and it turns the plate one way; the arm of Fₓ is y and it turns the plate the opposite way: τ_y = x · Fᵧ = {x} · {Fy} = {=x*Fy:2} N·m, τ_x = y · Fₓ = {y} · {Fx} = {=y*Fx:2} N·m.", "Der Hebelarm von Fᵧ ist x und dreht die Platte in die eine Richtung; der Hebelarm von Fₓ ist y und dreht in die Gegenrichtung: τ_y = x · Fᵧ = {x} · {Fy} = {=x*Fy:2} N·m, τ_x = y · Fₓ = {y} · {Fx} = {=y*Fx:2} N·m."),
            w("Net tork: τ = {=x*Fy:2} − {=y*Fx:2} = {=x*Fy-y*Fx:2} N·m.", "Net torque: τ = {=x*Fy:2} − {=y*Fx:2} = {=x*Fy-y*Fx:2} N·m.", "Nettodrehmoment: τ = {=x*Fy:2} − {=y*Fx:2} = {=x*Fy-y*Fx:2} N·m.")]),
        },
        { // k5 çıkrık: teğetsel ip, çap verilmiş
          vars: { F: { values: [20, 30, 40, 50, 60, 80, 100] }, D: { values: [20, 30, 40, 50, 60] } },
          where: tamD("F * D / 200", 2),
          answer: "F * D / 200", decimals: 2, unit: "N·m",
          distractors: ["F * D / 100", "F * D / 20000", "F * D", "F * D / 400"],
          figure: (v, f) => {
            const s = f.svg(340, 190), r = v.D * 1.2, cx = 150, cy = 80;
            s.add(f.circle(cx, cy, r), f.dot(cx, cy, 4), f.text(cx - 8, cy - 12, "O", { a: "end", cls: "b", halo: true }), f.line(cx + r, cy, cx + r, cy + 56, "ln thick"), f.arrow(cx + r, cy + 56, cx + r, cy + 96, "acc", 9), f.text(cx + r + 8, cy + 78, "F = " + f.n(v.F) + " N", { a: "start", halo: true }),
              f.dimH(cx - r, cx + r, cy + r + 24, "D = " + f.n(v.D) + " cm", false, true));
            return s;
          },
          text: X((w) => w("Çapı D = {D} cm olan bir çıkrık (silindir), merkezinden geçen yatay O ekseni etrafında dönebilmektedir. Çıkrığın çevresine sarılı bir ipin serbest ucu, çıkrığa teğet olacak biçimde düşey doğrultuda {F} N'luk kuvvetle çekiliyor. Bu kuvvetin O eksenine göre torku kaç N·m'dir?",
            "A winch drum of diameter D = {D} cm can rotate about a horizontal axis O through its centre. The free end of a rope wound around the drum is pulled vertically, tangent to the drum, with a force of {F} N. What is the torque of this force about axis O, in N·m?",
            "Eine Seiltrommel mit dem Durchmesser D = {D} cm kann sich um eine waagerechte Achse O durch ihren Mittelpunkt drehen. Das freie Ende eines um die Trommel gewickelten Seils wird tangential zur Trommel senkrecht mit {F} N gezogen. Wie groß ist das Drehmoment dieser Kraft bezüglich der Achse O in N·m?")),
          steps: X((w) => [
            w("İp çıkrığa teğettir; kuvvetin kolu yarıçaptır: r = D / 2 = {=D/2:1} cm = {=D/200:3} m.", "The rope is tangent to the drum, so the lever arm is the radius: r = D / 2 = {=D/2:1} cm = {=D/200:3} m.", "Das Seil liegt tangential an; der Hebelarm ist der Radius: r = D / 2 = {=D/2:1} cm = {=D/200:3} m."),
            w("τ = F · r = {F} · {=D/200:3} = {=F*D/200:2} N·m.", "τ = F · r = {F} · {=D/200:3} = {=F*D/200:2} N·m.", "τ = F · r = {F} · {=D/200:3} = {=F*D/200:2} N·m.")]),
        },
      ],
    });
  }

  // ---------- fiz11-tork-net-kolay: bir eksene göre net tork (zıt/aynı yönlü kuvvetler) ----------
  {
    const O = { subject: "fizik", topic: "tork", grade: 11, level: 1 };
    QB.add({
      id: "fiz11-tork-net-kolay", ...O, aile: "tork-net", unit: "N·m",
      scenarios: [
        { // k1 hafif çubuk, dayanak ortada, iki yanda aşağı kuvvet → zıt yönlü torklar
          vars: { F1: { values: [10, 20, 30, 40, 50] }, F2: { values: [10, 20, 30, 40, 50] }, d1: { values: [0.4, 0.5, 0.6, 0.8, 1] }, d2: { values: [0.4, 0.5, 0.6, 0.8, 1] } },
          where: "abs(F1 * d1 - F2 * d2) > 1 and " + tamD("abs(F1 * d1 - F2 * d2)", 2),
          answer: "abs(F1 * d1 - F2 * d2)", decimals: 2, unit: "N·m",
          distractors: ["F1 * d1 + F2 * d2", "abs(F1 - F2) * (d1 + d2)", "F1 * d1", "F2 * d2"],
          figure: (v, f) => { const s = f.svg(340, 190); s.add(f.kaldirac({ cx: 170, y: 70, sol: v.d1 * 100 + 20, sag: v.d2 * 100 + 20, ad: "O", oklar: [{ a: -v.d1 * 100, yon: 1, boy: 34, et: "F₁ = " + f.n(v.F1) + " N" }, { a: v.d2 * 100, yon: 1, boy: 34, et: "F₂ = " + f.n(v.F2) + " N" }], kol: [{ a: -v.d1 * 100, et: "d₁ = " + f.n(v.d1) + " m" }, { a: v.d2 * 100, et: "d₂ = " + f.n(v.d2) + " m" }] })); return s; },
          text: X((w) => w("Kütlesi önemsiz, yatay bir çubuk O noktasından geçen eksen etrafında dönebilmektedir. O'nun solunda d₁ = {d1} m uzaklıktaki noktaya {F1} N, sağında d₂ = {d2} m uzaklıktaki noktaya {F2} N büyüklüğünde düşey ve aşağı yönlü kuvvetler uygulanmaktadır. Çubuğa etki eden net torkun büyüklüğü kaç N·m'dir?",
            "A horizontal rod of negligible mass can rotate about an axis through O. Vertical downward forces of {F1} N and {F2} N act at distances d₁ = {d1} m to the left of O and d₂ = {d2} m to the right of O. What is the magnitude of the net torque on the rod, in N·m?",
            "Ein waagerechter Stab vernachlässigbarer Masse kann sich um eine Achse durch O drehen. Senkrecht nach unten gerichtete Kräfte von {F1} N und {F2} N greifen im Abstand d₁ = {d1} m links von O und d₂ = {d2} m rechts von O an. Wie groß ist der Betrag des resultierenden Drehmoments auf den Stab in N·m?")),
          steps: X((w) => [
            w("Soldaki kuvvet çubuğu saat yönünün tersine, sağdaki saat yönünde döndürür: τ₁ = {F1} · {d1} = {=F1*d1:2} N·m, τ₂ = {F2} · {d2} = {=F2*d2:2} N·m.", "The left force turns the rod anticlockwise, the right force clockwise: τ₁ = {F1} · {d1} = {=F1*d1:2} N·m, τ₂ = {F2} · {d2} = {=F2*d2:2} N·m.", "Die linke Kraft dreht den Stab gegen den Uhrzeigersinn, die rechte im Uhrzeigersinn: τ₁ = {F1} · {d1} = {=F1*d1:2} N·m, τ₂ = {F2} · {d2} = {=F2*d2:2} N·m."),
            w("Torklar zıt yönlü olduğundan net tork farktır: τ = |{=F1*d1:2} − {=F2*d2:2}| = {=abs(F1*d1-F2*d2):2} N·m.", "The torques are opposite, so the net torque is their difference: τ = |{=F1*d1:2} − {=F2*d2:2}| = {=abs(F1*d1-F2*d2):2} N·m.", "Die Drehmomente sind entgegengerichtet, das Nettodrehmoment ist ihre Differenz: τ = |{=F1*d1:2} − {=F2*d2:2}| = {=abs(F1*d1-F2*d2):2} N·m.")]),
        },
        { // k2 çift yarıçaplı makara: iç ve dış iplerde asılı yükler
          vars: { F1: { values: [10, 20, 30, 40, 50, 60] }, F2: { values: [20, 30, 40, 50, 60, 80] }, R1: { values: [10, 15, 20, 25] }, R2: { values: [5, 8, 10, 12] } },
          where: "R2 < R1 and abs(F1 * R1 - F2 * R2) > 100 and " + tamD("abs(F1 * R1 - F2 * R2) / 100", 2),
          answer: "abs(F1 * R1 - F2 * R2) / 100", decimals: 2, unit: "N·m",
          distractors: ["(F1 * R1 + F2 * R2) / 100", "abs(F1 * R1 - F2 * R2)", "abs(F1 - F2) * (R1 + R2) / 100", "abs(F1 * R1 - F2 * R2) / 200"],
          figure: (v, f) => {
            const s = f.svg(340, 270), cx = 170, cy = 112, r1 = v.R1 * 2.4, r2 = v.R2 * 2.4, yE = cy + r1 + 24;
            s.add(f.circle(cx, cy, r1), f.circle(cx, cy, r2), f.dot(cx, cy, 3), f.text(cx - 12, cy - 12, "O", { cls: "b", halo: true, size: 12 }),
              f.line(cx + r1, cy, cx + r1, yE + 30, "ln thick"), f.arrow(cx + r1, yE + 30, cx + r1, yE + 64, "acc", 8), f.text(cx + r1 + 8, yE + 50, "F₁ = " + f.n(v.F1) + " N", { a: "start", halo: true, size: 12 }),
              f.line(cx - r2, cy, cx - r2, yE, "ln thick"), f.arrow(cx - r2, yE, cx - r2, yE + 34, "acc", 8), f.text(cx - r2 - 8, yE + 20, "F₂ = " + f.n(v.F2) + " N", { a: "end", halo: true, size: 12 }),
              f.dimH(cx, cx + r1, cy - r1 - 14, "R₁ = " + f.n(v.R1) + " cm", false, true), f.dimH(cx - r2, cx, cy - r1 - 40, "R₂ = " + f.n(v.R2) + " cm", false, true));
            return s;
          },
          text: X((w) => w("Yarıçapları R₁ = {R1} cm ve R₂ = {R2} cm olan iki silindir birbirine yapışık olup ortak yatay bir O ekseni etrafında dönebilmektedir. Büyük silindire sarılı ipin sağ ucuna {F1} N, küçük silindire sarılı ipin sol ucuna {F2} N'luk düşey kuvvetler şekildeki gibi uygulanıyor. Sistemin O eksenine göre net torkunun büyüklüğü kaç N·m'dir?",
            "Two cylinders of radii R₁ = {R1} cm and R₂ = {R2} cm are fixed together and can rotate about a common horizontal axis O. Vertical forces of {F1} N on the right-hand end of the rope wound on the large cylinder and {F2} N on the left-hand end of the rope wound on the small cylinder act as in the figure. What is the magnitude of the net torque about O, in N·m?",
            "Zwei miteinander verbundene Zylinder mit den Radien R₁ = {R1} cm und R₂ = {R2} cm können sich um eine gemeinsame waagerechte Achse O drehen. Wie in der Abbildung wirken senkrechte Kräfte von {F1} N am rechten Ende des auf den großen Zylinder gewickelten Seils und {F2} N am linken Ende des auf den kleinen Zylinder gewickelten Seils. Wie groß ist der Betrag des resultierenden Drehmoments bezüglich O in N·m?")),
          steps: X((w) => [
            w("İplerdeki kuvvetler silindirlere teğettir; kollar yarıçaplardır. Sağdaki ip saat yönünde, soldaki ip saat yönünün tersine döndürür: τ₁ = {F1} · {=R1/100:2} = {=F1*R1/100:2} N·m, τ₂ = {F2} · {=R2/100:2} = {=F2*R2/100:2} N·m.", "The rope forces are tangent to the cylinders, so the arms are the radii. The right rope turns clockwise, the left rope anticlockwise: τ₁ = {F1} · {=R1/100:2} = {=F1*R1/100:2} N·m, τ₂ = {F2} · {=R2/100:2} = {=F2*R2/100:2} N·m.", "Die Seilkräfte liegen tangential an, die Hebelarme sind die Radien. Das rechte Seil dreht im Uhrzeigersinn, das linke dagegen: τ₁ = {F1} · {=R1/100:2} = {=F1*R1/100:2} N·m, τ₂ = {F2} · {=R2/100:2} = {=F2*R2/100:2} N·m."),
            w("Net tork: τ = |{=F1*R1/100:2} − {=F2*R2/100:2}| = {=abs(F1*R1-F2*R2)/100:2} N·m.", "Net torque: τ = |{=F1*R1/100:2} − {=F2*R2/100:2}| = {=abs(F1*R1-F2*R2)/100:2} N·m.", "Nettodrehmoment: τ = |{=F1*R1/100:2} − {=F2*R2/100:2}| = {=abs(F1*R1-F2*R2)/100:2} N·m.")]),
        },
        { // k3 tahterevalli: iki çocuk, kütlelerden ağırlık torku
          vars: { m1: { values: [20, 25, 30, 35, 40] }, m2: { values: [30, 40, 45, 50, 60] }, d1: { values: [1, 1.5, 2] }, d2: { values: [1, 1.5, 2] } },
          where: "abs(m1 * d1 - m2 * d2) > 5 and " + tamD("abs(m1 * d1 - m2 * d2) * 10", 1),
          answer: "abs(m1 * d1 - m2 * d2) * 10", decimals: 1, unit: "N·m",
          distractors: ["abs(m1 * d1 - m2 * d2)", "(m1 * d1 + m2 * d2) * 10", "abs(m1 - m2) * (d1 + d2) * 10", "abs(m1 * d1 - m2 * d2)  * 100"],
          figure: (v, f) => { const s = f.svg(340, 190); s.add(f.kaldirac({ cx: 170, y: 90, sol: v.d1 * 60 + 14, sag: v.d2 * 60 + 14, ad: "O", yukler: [{ a: -v.d1 * 60, tur: "kisi", et: f.n(v.m1) + " kg" }, { a: v.d2 * 60, tur: "kisi", et: f.n(v.m2) + " kg" }], kol: [{ a: -v.d1 * 60, et: "d₁ = " + f.n(v.d1) + " m" }, { a: v.d2 * 60, et: "d₂ = " + f.n(v.d2) + " m" }] })); return s; },
          text: X((w) => w("Kütlesi önemsiz, yatay bir tahterevallinin dayanağı O'dadır. Kütlesi {m1} kg olan çocuk O'nun solunda {d1} m, kütlesi {m2} kg olan çocuk O'nun sağında {d2} m uzaklıkta oturmaktadır. Tahterevalliyi serbest bırakmadan önce O'ya göre net torkun büyüklüğü kaç N·m'dir? (g = 10 m/s²)",
            "A horizontal seesaw of negligible mass is pivoted at O. A child of mass {m1} kg sits {d1} m to the left of O and a child of mass {m2} kg sits {d2} m to the right of O. Before the seesaw is released, what is the magnitude of the net torque about O, in N·m? (g = 10 m/s²)",
            "Eine waagerechte Wippe vernachlässigbarer Masse ist in O gelagert. Ein Kind der Masse {m1} kg sitzt {d1} m links von O, ein Kind der Masse {m2} kg {d2} m rechts von O. Wie groß ist der Betrag des resultierenden Drehmoments bezüglich O in N·m, bevor die Wippe losgelassen wird? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Ağırlıklar mg'dir: sol çocuk {=m1*10:0} N · {d1} m = {=m1*d1*10:1} N·m (saat yönünün tersi), sağ çocuk {=m2*10:0} N · {d2} m = {=m2*d2*10:1} N·m (saat yönü).", "The weights are mg: left child {=m1*10:0} N · {d1} m = {=m1*d1*10:1} N·m (anticlockwise), right child {=m2*10:0} N · {d2} m = {=m2*d2*10:1} N·m (clockwise).", "Die Gewichtskräfte sind mg: linkes Kind {=m1*10:0} N · {d1} m = {=m1*d1*10:1} N·m (gegen den Uhrzeigersinn), rechtes Kind {=m2*10:0} N · {d2} m = {=m2*d2*10:1} N·m (im Uhrzeigersinn)."),
            w("Net tork: τ = |{=m1*d1*10:1} − {=m2*d2*10:1}| = {=abs(m1*d1-m2*d2)*10:1} N·m.", "Net torque: τ = |{=m1*d1*10:1} − {=m2*d2*10:1}| = {=abs(m1*d1-m2*d2)*10:1} N·m.", "Nettodrehmoment: τ = |{=m1*d1*10:1} − {=m2*d2*10:1}| = {=abs(m1*d1-m2*d2)*10:1} N·m.")]),
        },
        { // k4 sol ucu menteşeli çubuk, üç kuvvet (aşağı, yukarı, aşağı)
          vars: { F1: { values: [10, 20, 30] }, F2: { values: [30, 40, 50, 60] }, F3: { values: [10, 20, 30] }, d1: { values: [0.2, 0.3] }, d2: { values: [0.5, 0.6] }, d3: { values: [0.8, 0.9, 1] } },
          where: "F2 * d2 - F1 * d1 - F3 * d3 > 1 and " + tamD("F2 * d2 - F1 * d1 - F3 * d3", 2),
          answer: "F2 * d2 - F1 * d1 - F3 * d3", decimals: 2, unit: "N·m",
          distractors: ["F2 * d2 + F1 * d1 + F3 * d3", "F2 * d2 - F1 * d1", "(F2 - F1 - F3) * d3", "F1 * d1 + F3 * d3"],
          figure: (v, f) => {
            const s = f.svg(340, 226), y = 70, x0 = 40, sc = 250, X1 = x0 + v.d1 * sc, X2 = x0 + v.d2 * sc, X3 = x0 + v.d3 * sc;
            s.add(f.line(x0, y, x0 + 1.1 * sc, y, "ln thick"), f.circle(x0, y, 5), f.text(x0 - 4, y - 16, "O", { cls: "b", halo: true }),
              f.arrow(X1, y - 54, X1, y - 4, "acc", 9), f.text(X1 - 6, y - 40, "F₁ = " + f.n(v.F1) + " N", { a: "end", halo: true, size: 12 }),
              f.arrow(X3, y - 54, X3, y - 4, "acc", 9), f.text(X3 + 8, y - 40, "F₃ = " + f.n(v.F3) + " N", { a: "start", halo: true, size: 12 }),
              f.arrow(X2, y + 50, X2, y + 4, "acc", 9), f.text(X2 + 8, y + 40, "F₂ = " + f.n(v.F2) + " N", { a: "start", halo: true, size: 12 }),
              f.dimH(x0, X1, y + 84, "d₁ = " + f.n(v.d1) + " m", false, true), f.dimH(x0, X2, y + 108, "d₂ = " + f.n(v.d2) + " m", false, true), f.dimH(x0, X3, y + 132, "d₃ = " + f.n(v.d3) + " m", false, true));
            return s;
          },
          text: X((w) => w("Kütlesi önemsiz, yatay bir çubuğun sol ucu O noktasındaki menteşeye bağlıdır. O'dan {d1} m uzaklıktaki noktaya {F1} N aşağı, {d2} m uzaklıktaki noktaya {F2} N yukarı, {d3} m uzaklıktaki noktaya {F3} N aşağı yönlü düşey kuvvetler uygulanmaktadır. Çubuğa O'ya göre etki eden net torkun büyüklüğü kaç N·m'dir?",
            "The left end of a horizontal rod of negligible mass is hinged at O. Vertical forces act on it: {F1} N downward at {d1} m from O, {F2} N upward at {d2} m from O and {F3} N downward at {d3} m from O. What is the magnitude of the net torque on the rod about O, in N·m?",
            "Das linke Ende eines waagerechten Stabes vernachlässigbarer Masse ist bei O gelenkig befestigt. Senkrechte Kräfte greifen an: {F1} N nach unten im Abstand {d1} m von O, {F2} N nach oben im Abstand {d2} m von O und {F3} N nach unten im Abstand {d3} m von O. Wie groß ist der Betrag des resultierenden Drehmoments auf den Stab bezüglich O in N·m?")),
          steps: X((w) => [
            w("Aşağı yönlü kuvvetler çubuğu saat yönünde, yukarı yönlü kuvvet saat yönünün tersine döndürür: τ₁ = {F1} · {d1} = {=F1*d1:2}, τ₂ = {F2} · {d2} = {=F2*d2:2}, τ₃ = {F3} · {d3} = {=F3*d3:2} N·m.", "The downward forces turn the rod clockwise and the upward force turns it anticlockwise: τ₁ = {F1} · {d1} = {=F1*d1:2}, τ₂ = {F2} · {d2} = {=F2*d2:2}, τ₃ = {F3} · {d3} = {=F3*d3:2} N·m.", "Die nach unten gerichteten Kräfte drehen den Stab im Uhrzeigersinn, die nach oben gerichtete dagegen: τ₁ = {F1} · {d1} = {=F1*d1:2}, τ₂ = {F2} · {d2} = {=F2*d2:2}, τ₃ = {F3} · {d3} = {=F3*d3:2} N·m."),
            w("Net tork: τ = {=F2*d2:2} − {=F1*d1:2} − {=F3*d3:2} = {=F2*d2-F1*d1-F3*d3:2} N·m.", "Net torque: τ = {=F2*d2:2} − {=F1*d1:2} − {=F3*d3:2} = {=F2*d2-F1*d1-F3*d3:2} N·m.", "Nettodrehmoment: τ = {=F2*d2:2} − {=F1*d1:2} − {=F3*d3:2} = {=F2*d2-F1*d1-F3*d3:2} N·m.")]),
        },
        { // k5 kapı: iki kişi aynı yönde iter → torklar toplanır
          vars: { F1: { values: [10, 20, 30, 40] }, F2: { values: [20, 30, 40, 50] }, d1: { values: [0.8, 0.9, 1] }, d2: { values: [0.3, 0.4, 0.5] } },
          where: tamD("F1 * d1 + F2 * d2", 2),
          answer: "F1 * d1 + F2 * d2", decimals: 2, unit: "N·m",
          distractors: ["abs(F1 * d1 - F2 * d2)", "(F1 + F2) * (d1 + d2)", "(F1 + F2) * d1", "F1 * d1"],
          figure: (v, f) => {
            const s = f.svg(340, 170), y = 90, x0 = 40, sc = 220, p1 = x0 + v.d1 * sc, p2 = x0 + v.d2 * sc;
            s.add(f.line(x0, y, x0 + 1.1 * sc, y, "ln thick"), f.circle(x0, y, 5), f.text(x0 - 10, y + 2, "O", { cls: "b", halo: true, a: "end" }), f.arrow(p1, y - 52, p1, y - 4, "acc", 9), f.text(p1 + 8, y - 34, "F₁ = " + f.n(v.F1) + " N", { a: "start", halo: true, size: 12 }),
              f.arrow(p2, y - 52, p2, y - 4, "acc", 9), f.text(p2 - 8, y - 34, "F₂ = " + f.n(v.F2) + " N", { a: "end", halo: true, size: 12 }), f.dimH(x0, p2, y + 30, "d₂ = " + f.n(v.d2) + " m", false, true), f.dimH(x0, p1, y + 54, "d₁ = " + f.n(v.d1) + " m", false, true));
            return s;
          },
          text: X((w) => w("Şekilde üstten görünen kapı, O noktasındaki menteşe etrafında dönebilmektedir. İki kişi kapıya aynı yönde, kapı yüzeyine dik olarak itiyor: biri menteşeden {d1} m uzaklıkta {F1} N, diğeri {d2} m uzaklıkta {F2} N'luk kuvvet uyguluyor. Kapıya O'ya göre etki eden net torkun büyüklüğü kaç N·m'dir?",
            "The door seen from above in the figure can rotate about the hinge at O. Two people push on the door in the same direction, perpendicular to its surface: one pushes with {F1} N at {d1} m from the hinge, the other with {F2} N at {d2} m from the hinge. What is the magnitude of the net torque on the door about O, in N·m?",
            "Die in der Abbildung von oben gezeigte Tür kann sich um das Scharnier bei O drehen. Zwei Personen drücken in gleicher Richtung senkrecht gegen die Tür: Eine mit {F1} N im Abstand {d1} m vom Scharnier, die andere mit {F2} N im Abstand {d2} m. Wie groß ist der Betrag des resultierenden Drehmoments auf die Tür bezüglich O in N·m?")),
          steps: X((w) => [
            w("Kuvvetler aynı yönde olduğundan torklar da aynı yöndedir: τ₁ = {F1} · {d1} = {=F1*d1:2} N·m, τ₂ = {F2} · {d2} = {=F2*d2:2} N·m.", "The forces point the same way, so the torques act in the same sense: τ₁ = {F1} · {d1} = {=F1*d1:2} N·m, τ₂ = {F2} · {d2} = {=F2*d2:2} N·m.", "Die Kräfte zeigen in dieselbe Richtung, also wirken die Drehmomente im gleichen Drehsinn: τ₁ = {F1} · {d1} = {=F1*d1:2} N·m, τ₂ = {F2} · {d2} = {=F2*d2:2} N·m."),
            w("Net tork toplamdır: τ = {=F1*d1:2} + {=F2*d2:2} = {=F1*d1+F2*d2:2} N·m.", "The net torque is the sum: τ = {=F1*d1:2} + {=F2*d2:2} = {=F1*d1+F2*d2:2} N·m.", "Das Nettodrehmoment ist die Summe: τ = {=F1*d1:2} + {=F2*d2:2} = {=F1*d1+F2*d2:2} N·m.")]),
        },
      ],
    });
  }

  // ---------- fiz11-tork-kuvvet-cifti-kolay: kuvvet çiftinin torku = F × kuvvetler arası dik uzaklık ----------
  {
    const O = { subject: "fizik", topic: "tork", grade: 11, level: 1 };
    const SIN2 = "if(th == 30, 0.5, if(th == 37, 0.6, 0.8))";
    const rad2 = (d) => (d * Math.PI) / 180;
    QB.add({
      id: "fiz11-tork-kuvvet-cifti-kolay", ...O, aile: "tork-cift", unit: "N·m",
      scenarios: [
        { // k1 direksiyon: iki el çapın uçlarında zıt teğet kuvvet
          vars: { F: { values: [5, 8, 10, 12, 15, 20, 25] }, D: { values: [30, 36, 40, 50, 60] } },
          where: tamD("F * D / 100", 2),
          answer: "F * D / 100", decimals: 2, unit: "N·m",
          distractors: ["F * D / 200", "F * D", "2 * F * D / 100", "F * D / 10000"],
          figure: (v, f) => {
            const s = f.svg(340, 190), cx = 170, cy = 90, r = v.D * 1.6;
            s.add(f.circle(cx, cy, r), f.circle(cx, cy, 9), f.line(cx - r, cy, cx + r, cy, "thin"), f.line(cx, cy, cx, cy + r, "thin"), f.arrow(cx - r, cy + 44, cx - r, cy - 2, "acc", 9), f.text(cx - r - 8, cy + 34, "F = " + f.n(v.F) + " N", { a: "end", halo: true, size: 12 }),
              f.arrow(cx + r, cy - 44, cx + r, cy + 2, "acc", 9), f.text(cx + r + 8, cy - 34, "F = " + f.n(v.F) + " N", { a: "start", halo: true, size: 12 }), f.dimH(cx - r, cx + r, cy + r + 22, "D = " + f.n(v.D) + " cm", false, true));
            return s;
          },
          text: X((w) => w("Çapı D = {D} cm olan bir direksiyon simidini sürücü iki eliyle tutuyor; ellerin her biri simidin çevresine teğet, büyüklüğü {F} N olan zıt yönlü kuvvetler uyguluyor ve eller çapın iki ucundadır. Bu kuvvet çiftinin simidi döndüren torku kaç N·m'dir?",
            "A driver holds a steering wheel of diameter D = {D} cm with both hands; each hand applies a force of {F} N tangent to the rim, the forces point in opposite directions, and the hands are at the two ends of a diameter. What is the torque this force couple exerts on the wheel, in N·m?",
            "Ein Fahrer hält ein Lenkrad mit dem Durchmesser D = {D} cm mit beiden Händen; jede Hand übt eine Kraft von {F} N tangential zum Kranz aus, die Kräfte sind entgegengerichtet, und die Hände liegen an den beiden Enden eines Durchmessers. Wie groß ist das Drehmoment dieses Kräftepaars auf das Lenkrad in N·m?")),
          steps: X((w) => [
            w("İki kuvvet eşit büyüklükte, zıt yönlü ve aralarında çap kadar dik uzaklık vardır; bu bir kuvvet çiftidir. Kolu D = {D} cm = {=D/100:2} m'dir.", "The two forces are equal, opposite and a perpendicular distance of one diameter apart: this is a force couple. Its arm is D = {D} cm = {=D/100:2} m.", "Die beiden Kräfte sind gleich groß, entgegengerichtet und einen Durchmesser weit voneinander entfernt: ein Kräftepaar. Sein Hebelarm ist D = {D} cm = {=D/100:2} m."),
            w("τ = F · D = {F} · {=D/100:2} = {=F*D/100:2} N·m. (İki kuvvet de aynı yönde döndürdüğü için τ = 2 · F · D/2 = F · D.)", "τ = F · D = {F} · {=D/100:2} = {=F*D/100:2} N·m. (Both forces turn the wheel the same way, so τ = 2 · F · D/2 = F · D.)", "τ = F · D = {F} · {=D/100:2} = {=F*D/100:2} N·m. (Beide Kräfte drehen in denselben Drehsinn, also τ = 2 · F · D/2 = F · D.)")]),
        },
        { // k2 T-lokma anahtarı (üstten): çubuğun iki ucunda zıt kuvvet
          vars: { F: { values: [20, 30, 40, 50, 60, 80] }, L: { values: [20, 25, 30, 40, 50] } },
          where: tamD("F * L / 100", 2),
          answer: "F * L / 100", decimals: 2, unit: "N·m",
          distractors: ["F * L / 200", "F * L", "2 * F * L / 100", "F * L / 10000"],
          figure: (v, f) => {
            const s = f.svg(340, 170), y = 90, xa = 170 - v.L * 3, xb = 170 + v.L * 3;
            s.add(f.line(xa, y, xb, y, "ln thick"), f.circle(170, y, 7), f.line(170, y, 170, y + 36, "thin"), f.arrow(xa, y + 46, xa, y + 4, "acc", 9), f.text(xa + 8, y + 34, "F = " + f.n(v.F) + " N", { a: "start", halo: true, size: 12 }),
              f.arrow(xb, y - 46, xb, y - 4, "acc", 9), f.text(xb - 8, y - 34, "F = " + f.n(v.F) + " N", { a: "end", halo: true, size: 12 }), f.dimH(xa, xb, y + 70, "L = " + f.n(v.L) + " cm", false, true));
            return s;
          },
          text: X((w) => w("Bir cıvatayı sıkmak için kullanılan T biçimli lokma anahtarın çubuğunun uzunluğu L = {L} cm'dir. Üstten bakıldığında, kişi çubuğun iki ucuna da çubuğa dik, birbirine zıt yönde {F} N'luk kuvvetler uyguluyor. Bu kuvvet çiftinin torku kaç N·m'dir?",
            "The bar of a T-shaped socket wrench used to tighten a bolt is L = {L} cm long. Seen from above, a person applies forces of {F} N to both ends of the bar, perpendicular to it and in opposite directions. What is the torque of this force couple, in N·m?",
            "Der Quergriff eines T-förmigen Steckschlüssels zum Anziehen einer Schraube ist L = {L} cm lang. Von oben gesehen übt eine Person auf beide Enden des Griffs Kräfte von je {F} N senkrecht zum Griff und in entgegengesetzter Richtung aus. Wie groß ist das Drehmoment dieses Kräftepaars in N·m?")),
          steps: X((w) => [
            w("Kuvvetler eşit, zıt yönlü ve birbirinden L = {=L/100:2} m dik uzaklıktadır; kuvvet çiftinin kolu çubuğun boyudur.", "The forces are equal, opposite and L = {=L/100:2} m apart perpendicularly; the arm of the couple is the length of the bar.", "Die Kräfte sind gleich groß, entgegengerichtet und stehen L = {=L/100:2} m senkrecht auseinander; der Hebelarm des Kräftepaars ist die Länge des Griffs."),
            w("τ = F · L = {F} · {=L/100:2} = {=F*L/100:2} N·m.", "τ = F · L = {F} · {=L/100:2} = {=F*L/100:2} N·m.", "τ = F · L = {F} · {=L/100:2} = {=F*L/100:2} N·m.")]),
        },
        { // k3 dayanak çubuğun 1/4'ünde: tork dayanağa bağlı değil
          vars: { F: { values: [10, 20, 30, 40, 50, 60] }, L: { values: [1, 1.2, 1.6, 2, 2.4] } },
          where: tamD("F * L", 2),
          answer: "F * L", decimals: 2, unit: "N·m",
          distractors: ["F * L / 4", "F * L * 3 / 4", "F * L / 2", "2 * F * L"],
          figure: (v, f) => {
            const s = f.svg(340, 170), y = 80, xa = 90, xb = 90 + v.L * 90, xp = xa + (xb - xa) / 4;
            s.add(f.line(xa, y, xb, y, "ln thick"), f.poly([[xp, y + 4], [xp - 10, y + 24], [xp + 10, y + 24]]), f.text(xp, y + 38, "O", { cls: "b", halo: true }), f.arrow(xa, y + 50, xa, y + 4, "acc", 9), f.text(xa - 8, y + 34, "F = " + f.n(v.F) + " N", { a: "end", halo: true, size: 12 }),
              f.arrow(xb, y - 50, xb, y - 4, "acc", 9), f.text(xb - 8, y - 38, "F = " + f.n(v.F) + " N", { a: "end", halo: true, size: 12 }), f.dimH(xa, xb, y + 70, "L = " + f.n(v.L) + " m", false, true));
            return s;
          },
          text: X((w) => w("Kütlesi önemsiz, L = {L} m uzunluğundaki bir çubuk, sol ucundan çubuk boyunun dörtte biri kadar uzaktaki O noktasından geçen eksen etrafında dönebilmektedir. Çubuğun iki ucuna, çubuğa dik ve zıt yönlü, büyüklükleri {F} N olan kuvvetler uygulanıyor. Çubuğa etki eden net torkun büyüklüğü kaç N·m'dir?",
            "A rod of negligible mass and length L = {L} m can rotate about an axis through the point O, a quarter of the rod's length from its left end. Forces of {F} N, perpendicular to the rod and opposite in direction, act at its two ends. What is the magnitude of the net torque on the rod, in N·m?",
            "Ein Stab vernachlässigbarer Masse und der Länge L = {L} m kann sich um eine Achse durch den Punkt O drehen, der ein Viertel der Stablänge vom linken Ende entfernt liegt. An beiden Enden greifen senkrecht zum Stab und entgegengerichtet Kräfte von je {F} N an. Wie groß ist der Betrag des resultierenden Drehmoments auf den Stab in N·m?")),
          steps: X((w) => [
            w("Sol uç dayanağa L/4 = {=L/4:2} m, sağ uç 3L/4 = {=3*L/4:2} m uzaktadır; iki kuvvet aynı yönde döndürür: τ₁ = {F} · {=L/4:2} = {=F*L/4:2} N·m, τ₂ = {F} · {=3*L/4:2} = {=3*F*L/4:2} N·m.", "The left end is L/4 = {=L/4:2} m from the pivot and the right end 3L/4 = {=3*L/4:2} m; both forces turn the rod the same way: τ₁ = {F} · {=L/4:2} = {=F*L/4:2} N·m, τ₂ = {F} · {=3*L/4:2} = {=3*F*L/4:2} N·m.", "Das linke Ende liegt L/4 = {=L/4:2} m, das rechte 3L/4 = {=3*L/4:2} m vom Drehpunkt entfernt; beide Kräfte drehen im gleichen Drehsinn: τ₁ = {F} · {=L/4:2} = {=F*L/4:2} N·m, τ₂ = {F} · {=3*L/4:2} = {=3*F*L/4:2} N·m."),
            w("Net tork: τ = {=F*L/4:2} + {=3*F*L/4:2} = {=F*L:2} N·m; bu F · L'dir, yani kuvvet çiftinin torku dayanağın yerine bağlı değildir.", "Net torque: τ = {=F*L/4:2} + {=3*F*L/4:2} = {=F*L:2} N·m, which is F · L: the torque of a couple does not depend on where the pivot is.", "Nettodrehmoment: τ = {=F*L/4:2} + {=3*F*L/4:2} = {=F*L:2} N·m, also F · L: das Drehmoment eines Kräftepaars hängt nicht von der Lage des Drehpunkts ab.")]),
        },
        { // k4 çubuğa eğik zıt kuvvetler: kol = L sinθ
          vars: { F: { values: [20, 30, 40, 50, 60, 80] }, L: { values: [1, 1.2, 1.5, 2] }, th: { values: [30, 37, 53] } },
          where: tamD("F * L * " + SIN2, 2),
          answer: "F * L * " + SIN2, decimals: 2, unit: "N·m",
          distractors: ["F * L", "F * L * if(th == 30, 0.87, if(th == 37, 0.8, 0.6))", "F * " + SIN2, "F * L / " + SIN2],
          figure: (v, f) => {
            const s = f.svg(340, 170), y = 70, xa = 50, xb = 50 + v.L * 110, ux = Math.cos(rad2(v.th)), uy = Math.sin(rad2(v.th));
            s.add(f.line(xa, y, xb, y, "ln thick"), f.arrow(xa, y, xa + 62 * ux, y - 62 * uy, "acc", 9), f.text(xa + 62 * ux + 8, y - 62 * uy - 4, "F = " + f.n(v.F) + " N", { a: "start", halo: true, size: 12 }),
              f.arrow(xb, y, xb - 62 * ux, y + 62 * uy, "acc", 9), f.text(xb - 62 * ux - 8, y + 62 * uy + 6, "F = " + f.n(v.F) + " N", { a: "end", halo: true, size: 12 }),
              f.path(`M ${xa + 36} ${y} A 36 36 0 0 0 ${xa + 36 * ux} ${y - 36 * uy}`, "thin"), f.text(xa + 46 * Math.cos(rad2(v.th / 2)) + 2, y - 46 * Math.sin(rad2(v.th / 2)) + 14, f.n(v.th) + "°", { a: "start", halo: true, size: 11 }), f.dimH(xa, xb, y + 88, "L = " + f.n(v.L) + " m", false, true));
            return s;
          },
          text: X((w) => w("Kütlesi önemsiz, L = {L} m uzunluğundaki bir çubuğun iki ucuna, büyüklükleri {F} N olan zıt yönlü iki kuvvet şekildeki gibi çubukla {th}° açı yapacak biçimde uygulanıyor. Bu kuvvet çiftinin torku kaç N·m'dir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
            "Two opposite forces of {F} N act at the two ends of a rod of negligible mass and length L = {L} m, each at an angle of {th}° to the rod as in the figure. What is the torque of this force couple, in N·m? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8)",
            "An den beiden Enden eines Stabes vernachlässigbarer Masse und der Länge L = {L} m greifen wie in der Abbildung zwei entgegengerichtete Kräfte von je {F} N unter einem Winkel von {th}° zum Stab an. Wie groß ist das Drehmoment dieses Kräftepaars in N·m? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)")),
          steps: X((w) => [
            w("Kuvvetlerin etki çizgileri arasındaki dik uzaklık d = L · sin{th}° = {L} · {=if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):1} = {=L*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):2} m.", "The perpendicular distance between the lines of action is d = L · sin{th}° = {L} · {=if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):1} = {=L*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):2} m.", "Der senkrechte Abstand der Wirkungslinien beträgt d = L · sin{th}° = {L} · {=if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):1} = {=L*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):2} m."),
            w("τ = F · d = {F} · {=L*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):2} = {=F*L*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):2} N·m.", "τ = F · d = {F} · {=L*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):2} = {=F*L*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):2} N·m.", "τ = F · d = {F} · {=L*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):2} = {=F*L*if(th == 30, 0.5, if(th == 37, 0.6, 0.8)):2} N·m.")]),
        },
        { // k5 levha: yatay zıt kuvvetler üst ve alt kenarda, aralarında dik uzaklık h
          vars: { F: { values: [20, 30, 40, 50, 60, 80, 100] }, h: { values: [10, 15, 20, 25, 30, 40] } },
          where: tamD("F * h / 100", 2),
          answer: "F * h / 100", decimals: 2, unit: "N·m",
          distractors: ["F * h / 200", "F * h", "F * h / 10", "2 * F * h / 100"],
          figure: (v, f) => {
            const s = f.svg(340, 190), top = 50, hp = v.h * 3, x0 = 110;
            s.add(f.rect(x0, top, 120, hp, "obj", 3), f.arrow(x0 - 56, top, x0 - 4, top, "acc", 9), f.text(x0 - 60, top - 12, "F = " + f.n(v.F) + " N", { a: "start", halo: true, size: 12 }),
              f.arrow(x0 + 176, top + hp, x0 + 124, top + hp, "acc", 9), f.text(x0 + 180, top + hp + 14, "F = " + f.n(v.F) + " N", { a: "end", halo: true, size: 12 }), f.dimV(x0 + 140, top, top + hp, "h = " + f.n(v.h) + " cm", false, true));
            return s;
          },
          text: X((w) => w("Düz bir masa üzerindeki dikdörtgen bir levhaya üstten bakılmaktadır. Levhanın üst kenarına sağa doğru, alt kenarına sola doğru, büyüklükleri {F} N olan iki yatay kuvvet uygulanıyor; kuvvetlerin etki çizgileri arasındaki dik uzaklık h = {h} cm'dir. Bu kuvvet çiftinin levhaya uyguladığı tork kaç N·m'dir?",
            "A rectangular plate lying on a flat table is seen from above. Two horizontal forces of {F} N act on it, one to the right along its upper edge and one to the left along its lower edge; the perpendicular distance between their lines of action is h = {h} cm. What torque does this force couple exert on the plate, in N·m?",
            "Eine auf einem ebenen Tisch liegende rechteckige Platte wird von oben betrachtet. Zwei waagerechte Kräfte von je {F} N greifen an: eine nach rechts am oberen Rand, eine nach links am unteren Rand; der senkrechte Abstand ihrer Wirkungslinien beträgt h = {h} cm. Welches Drehmoment übt dieses Kräftepaar auf die Platte aus, in N·m?")),
          steps: X((w) => [
            w("Kuvvetler eşit büyüklükte ve zıt yönlüdür; etki çizgileri arasındaki dik uzaklık h = {h} cm = {=h/100:2} m'dir.", "The forces are equal and opposite, and the perpendicular distance between their lines of action is h = {h} cm = {=h/100:2} m.", "Die Kräfte sind gleich groß und entgegengerichtet; der senkrechte Abstand ihrer Wirkungslinien beträgt h = {h} cm = {=h/100:2} m."),
            w("τ = F · h = {F} · {=h/100:2} = {=F*h/100:2} N·m.", "τ = F · h = {F} · {=h/100:2} = {=F*h/100:2} N·m.", "τ = F · h = {F} · {=h/100:2} = {=F*h/100:2} N·m.")]),
        },
      ],
    });
  }

  // ---------- fiz11-elektrikalan-oran-kolay: E ∝ q / r² ile alan oranı ----------
  {
    const O = { subject: "fizik", topic: "elektrikalan", grade: 11, level: 1 };
    const Ev = { values: [18, 24, 27, 32, 36, 45, 48, 54, 72, 90, 108, 144, 180, 360] };
    QB.add({
      id: "fiz11-elektrikalan-oran-kolay", ...O, aile: "elektrikalan-oran", unit: "kN/C",
      scenarios: [
        { // k1 P noktası uzaklaştırılıyor
          vars: { E0: Ev, r: { values: [10, 15, 20] }, n: { values: [2, 3, 4] } },
          where: tamD("E0 / (n * n)", 2),
          answer: "E0 / (n * n)", decimals: 2, unit: "kN/C",
          distractors: ["E0 / n", "E0 * n * n", "E0 * n", "E0 / (n * n * n)"],
          figure: (v, f) => { const s = f.svg(340, 190), sc = 220 / (v.n * v.r); s.add(alanSat(f, [{ y: 52, qe: "Q", pts: [{ d: v.r, ad: "P", et: "E = " + f.n(v.E0) + " kN/C", dl: "r = " + f.n(v.r) + " cm" }] }, { y: 136, qe: "Q", pts: [{ d: v.n * v.r, ad: "P′", et: "E′ = ?", dl: f.n(v.n * v.r) + " cm" }] }], sc, 40)); return s; },
          text: X((w) => w("Noktasal bir +Q yükünün kendisinden r = {r} cm uzaklıktaki P noktasında oluşturduğu elektrik alanın büyüklüğü {E0} kN/C'dur. Aynı yükün, yük merkezinden {=n*r} cm uzaklıktaki P′ noktasında oluşturduğu elektrik alanın büyüklüğü kaç kN/C'dur?",
            "The electric field that a point charge +Q produces at a point P, r = {r} cm from it, has a magnitude of {E0} kN/C. What is the magnitude of the field the same charge produces at a point P′ that is {=n*r} cm from the charge, in kN/C?",
            "Das elektrische Feld einer Punktladung +Q hat in einem Punkt P im Abstand r = {r} cm einen Betrag von {E0} kN/C. Wie groß ist der Betrag des Feldes derselben Ladung in einem Punkt P′ im Abstand {=n*r} cm von der Ladung, in kN/C?")),
          steps: X((w) => [
            w("Noktasal yükün alanı E = kQ/r² ile uzaklığın karesiyle ters orantılıdır. Uzaklık {n} katına çıktığında alan {=n*n} kat azalır.", "The field of a point charge, E = kQ/r², is inversely proportional to the square of the distance. When the distance becomes {n} times larger, the field becomes {=n*n} times smaller.", "Das Feld einer Punktladung, E = kQ/r², ist umgekehrt proportional zum Quadrat des Abstands. Wird der Abstand {n}-mal so groß, sinkt das Feld auf den {=n*n}-ten Teil."),
            w("E′ = {E0} / {=n*n} = {=E0/(n*n):2} kN/C.", "E′ = {E0} / {=n*n} = {=E0/(n*n):2} kN/C.", "E′ = {E0} / {=n*n} = {=E0/(n*n):2} kN/C.")]),
        },
        { // k2 A ve B noktaları aynı yükün iki yanında
          vars: { E0: Ev, rA: { values: [10, 15, 20, 30] }, rB: { values: [5, 6, 10, 15, 20, 30, 40, 60] } },
          where: "rA != rB and max(rA, rB) <= 4 * min(rA, rB) and " + tamD("E0 * rA * rA / (rB * rB)", 2) + " and E0 * rA * rA / (rB * rB) <= 2000",
          answer: "E0 * rA * rA / (rB * rB)", decimals: 2, unit: "kN/C",
          distractors: ["E0 * rA / rB", "E0 * rB * rB / (rA * rA)", "E0 * rB / rA", "E0 * (rA - rB)"],
          figure: (v, f) => {
            const s = f.svg(340, 150), sc = 130 / Math.max(v.rA, v.rB), x0 = 170, y = 60;
            s.add(f.yuk(x0, y, "+", { r: 11 }), f.text(x0, y - 24, "Q", { halo: true, size: 12 }), f.dot(x0 - v.rA * sc, y, 4), f.text(x0 - v.rA * sc, y - 30, "A", { cls: "b", halo: true, size: 13 }), f.text(x0 - v.rA * sc, y - 15, "E = " + f.n(v.E0) + " kN/C", { halo: true, size: 11 }),
              f.dot(x0 + v.rB * sc, y, 4), f.text(x0 + v.rB * sc, y - 30, "B", { cls: "b", halo: true, size: 13 }), f.text(x0 + v.rB * sc, y - 15, "E_B = ?", { halo: true, size: 11 }), f.dimH(x0 - v.rA * sc, x0, y + 28, "r_A = " + f.n(v.rA) + " cm", false, true), f.dimH(x0, x0 + v.rB * sc, y + 52, "r_B = " + f.n(v.rB) + " cm", false, true));
            return s;
          },
          text: X((w) => w("Noktasal bir +Q yükünün solunda r<sub>A</sub> = {rA} cm uzaklıktaki A noktasında elektrik alanın büyüklüğü {E0} kN/C'dur. Yükün sağında r<sub>B</sub> = {rB} cm uzaklıktaki B noktasında elektrik alanın büyüklüğü kaç kN/C'dur?",
            "At a point A, r<sub>A</sub> = {rA} cm to the left of a point charge +Q, the magnitude of the electric field is {E0} kN/C. What is the magnitude of the field at a point B, r<sub>B</sub> = {rB} cm to the right of the charge, in kN/C?",
            "In einem Punkt A, r<sub>A</sub> = {rA} cm links von einer Punktladung +Q, beträgt der Betrag des elektrischen Feldes {E0} kN/C. Wie groß ist der Betrag des Feldes in einem Punkt B, r<sub>B</sub> = {rB} cm rechts von der Ladung, in kN/C?")),
          steps: X((w) => [
            w("Alanın büyüklüğü yalnızca yüke olan uzaklığa bağlıdır (yön fark etmez): E ∝ 1/r². Dolayısıyla E<sub>A</sub> · r<sub>A</sub>² = E<sub>B</sub> · r<sub>B</sub>².", "The magnitude of the field depends only on the distance from the charge (direction is irrelevant): E ∝ 1/r². Hence E<sub>A</sub> · r<sub>A</sub>² = E<sub>B</sub> · r<sub>B</sub>².", "Der Betrag des Feldes hängt nur vom Abstand zur Ladung ab (die Richtung spielt keine Rolle): E ∝ 1/r². Also E<sub>A</sub> · r<sub>A</sub>² = E<sub>B</sub> · r<sub>B</sub>²."),
            w("E<sub>B</sub> = {E0} · ({rA} / {rB})² = {=E0*rA*rA/(rB*rB):2} kN/C.", "E<sub>B</sub> = {E0} · ({rA} / {rB})² = {=E0*rA*rA/(rB*rB):2} kN/C.", "E<sub>B</sub> = {E0} · ({rA} / {rB})² = {=E0*rA*rA/(rB*rB):2} kN/C.")]),
        },
        { // k3 yük a katına, uzaklık b katına
          vars: { E0: Ev, r: { values: [10, 20, 30] }, a: { values: [2, 3, 4] }, b: { values: [2, 3] } },
          where: tamD("E0 * a / (b * b)", 2),
          answer: "E0 * a / (b * b)", decimals: 2, unit: "kN/C",
          distractors: ["E0 * a / b", "E0 * a * b * b", "E0 / (a * b * b)", "E0 * a * b"],
          figure: (v, f) => { const s = f.svg(340, 190), sc = 220 / (v.b * v.r); s.add(alanSat(f, [{ y: 52, qe: "+Q", pts: [{ d: v.r, ad: "P", et: "E = " + f.n(v.E0) + " kN/C", dl: "r = " + f.n(v.r) + " cm" }] }, { y: 136, qe: "+" + f.n(v.a) + "Q", pts: [{ d: v.b * v.r, ad: "P′", et: "E′ = ?", dl: f.n(v.b * v.r) + " cm" }] }], sc, 40)); return s; },
          text: X((w) => w("Yalıtkan ayaklı iletken bir kürenin yükü +Q iken, merkezinden r = {r} cm uzaktaki P noktasında elektrik alan {E0} kN/C'dur. Küreye yük eklenerek yükü +{a}Q yapılıyor ve alan, merkezden {=b*r} cm uzaktaki bir P′ noktasında ölçülüyor. P′ noktasındaki elektrik alanın büyüklüğü kaç kN/C'dur? (küre noktasal yük gibi davranır)",
            "When an insulated conducting sphere carries +Q, the electric field at a point P, r = {r} cm from its centre, is {E0} kN/C. Charge is added so that the sphere carries +{a}Q, and the field is measured at a point P′ {=b*r} cm from the centre. What is the magnitude of the electric field at P′, in kN/C? (the sphere behaves like a point charge)",
            "Trägt eine isoliert aufgestellte leitende Kugel die Ladung +Q, beträgt das elektrische Feld in einem Punkt P im Abstand r = {r} cm vom Mittelpunkt {E0} kN/C. Es wird Ladung zugefügt, sodass die Kugel +{a}Q trägt, und das Feld in einem Punkt P′ im Abstand {=b*r} cm vom Mittelpunkt gemessen. Wie groß ist der Betrag des elektrischen Feldes in P′ in kN/C? (die Kugel verhält sich wie eine Punktladung)")),
          steps: X((w) => [
            w("E = kQ/r²: yük {a} katına çıktığı için alan {a} katına çıkar; uzaklık {b} katına çıktığı için alan {=b*b} katına azalır.", "E = kQ/r²: the charge becomes {a} times larger, so the field grows {a}-fold; the distance becomes {b} times larger, so the field shrinks {=b*b}-fold.", "E = kQ/r²: Die Ladung wird {a}-mal so groß, das Feld wächst auf das {a}-Fache; der Abstand wird {b}-mal so groß, das Feld sinkt auf den {=b*b}-ten Teil."),
            w("E′ = {E0} · {a} / {=b*b} = {=E0*a/(b*b):2} kN/C.", "E′ = {E0} · {a} / {=b*b} = {=E0*a/(b*b):2} kN/C.", "E′ = {E0} · {a} / {=b*b} = {=E0*a/(b*b):2} kN/C.")]),
        },
        { // k4 küre yüzeyinden uzaklıklar: merkezden uzaklık = R + d
          vars: { E0: Ev, R: { values: [10, 15, 20] }, d1: { values: [5, 10, 15, 20] }, d2: { values: [5, 10, 20, 30, 40] } },
          where: "d1 != d2 and max(R + d1, R + d2) <= 3 * min(R + d1, R + d2) and " + tamD("E0 * (R + d1) * (R + d1) / ((R + d2) * (R + d2))", 2) + " and E0 * (R + d1) * (R + d1) / ((R + d2) * (R + d2)) <= 800",
          answer: "E0 * (R + d1) * (R + d1) / ((R + d2) * (R + d2))", decimals: 2, unit: "kN/C",
          distractors: ["E0 * d1 * d1 / (d2 * d2)", "E0 * (R + d1) / (R + d2)", "E0 * (R + d2) * (R + d2) / ((R + d1) * (R + d1))", "E0 * d1 / d2"],
          figure: (v, f) => {
            const sc = Math.min(2.6, 280 / (2 * v.R + Math.max(v.d1, v.d2))), cy = 40 + Math.max(v.R * sc, 20), cx = 30 + v.R * sc, xs = cx + v.R * sc, xa = xs + v.d1 * sc, xb = xs + v.d2 * sc, dy = cy + Math.max(v.R * sc, 20) + 56, s = f.svg(340, dy + 54);
            s.add(f.yukluKure(cx, cy, v.R * sc, "+", { n: 6 }), f.dimH(cx, xs, cy - v.R * sc - 12, "R = " + f.n(v.R) + " cm", false, true), f.dot(xa, cy, 4), f.text(xa, cy + 16, "A", { cls: "b", halo: true, size: 13 }), f.text(xa - 6, cy + 32, "E = " + f.n(v.E0) + " kN/C", { halo: true, size: 11, a: "start" }),
              f.dot(xb, cy, 4), f.text(xb, cy - 30, "B", { cls: "b", halo: true, size: 13 }), f.text(xb, cy - 15, "E_B = ?", { halo: true, size: 11, a: xb > 290 ? "end" : "middle" }),
              f.dimH(xs, xa, dy, "d₁ = " + f.n(v.d1) + " cm", false, true), f.dimH(xs, xb, dy + 30, "d₂ = " + f.n(v.d2) + " cm", false, true));
            return s;
          },
          text: X((w) => w("Yarıçapı R = {R} cm olan, yalıtkan ayaklı yüklü bir iletken kürenin yüzeyinden {d1} cm uzaktaki A noktasında elektrik alanın büyüklüğü {E0} kN/C'dur. Kürenin yüzeyinden {d2} cm uzaktaki B noktasında elektrik alanın büyüklüğü kaç kN/C'dur? (küre dışındaki alan, yükün merkezde toplandığı noktasal yükün alanı gibidir)",
            "At a point A, {d1} cm from the surface of a charged, insulated conducting sphere of radius R = {R} cm, the electric field has a magnitude of {E0} kN/C. What is the magnitude of the field at a point B, {d2} cm from the sphere's surface, in kN/C? (outside the sphere the field is that of a point charge at its centre)",
            "In einem Punkt A, {d1} cm von der Oberfläche einer geladenen, isoliert aufgestellten leitenden Kugel mit dem Radius R = {R} cm entfernt, beträgt das elektrische Feld {E0} kN/C. Wie groß ist der Betrag des Feldes in einem Punkt B, {d2} cm von der Kugeloberfläche entfernt, in kN/C? (außerhalb der Kugel entspricht das Feld dem einer Punktladung im Mittelpunkt)")),
          steps: X((w) => [
            w("Uzaklıklar kürenin merkezinden ölçülür: r<sub>A</sub> = {R} + {d1} = {=R+d1} cm, r<sub>B</sub> = {R} + {d2} = {=R+d2} cm.", "Distances are measured from the sphere's centre: r<sub>A</sub> = {R} + {d1} = {=R+d1} cm, r<sub>B</sub> = {R} + {d2} = {=R+d2} cm.", "Die Abstände werden vom Kugelmittelpunkt aus gemessen: r<sub>A</sub> = {R} + {d1} = {=R+d1} cm, r<sub>B</sub> = {R} + {d2} = {=R+d2} cm."),
            w("E<sub>B</sub> = {E0} · ({=R+d1} / {=R+d2})² = {=E0*(R+d1)*(R+d1)/((R+d2)*(R+d2)):2} kN/C.", "E<sub>B</sub> = {E0} · ({=R+d1} / {=R+d2})² = {=E0*(R+d1)*(R+d1)/((R+d2)*(R+d2)):2} kN/C.", "E<sub>B</sub> = {E0} · ({=R+d1} / {=R+d2})² = {=E0*(R+d1)*(R+d1)/((R+d2)*(R+d2)):2} kN/C.")]),
        },
        { // k5 iki ayrı yük, farklı uzaklıklar
          vars: { E1: Ev, n: { values: [2, 3, 4] }, r1: { values: [10, 15, 20, 30] }, r2: { values: [10, 15, 20, 30, 40, 60] } },
          where: "r1 != r2 and max(r1, r2) <= 4 * min(r1, r2) and " + tamD("E1 * n * r1 * r1 / (r2 * r2)", 2) + " and E1 * n * r1 * r1 / (r2 * r2) <= 1000",
          answer: "E1 * n * r1 * r1 / (r2 * r2)", decimals: 2, unit: "kN/C",
          distractors: ["E1 * n * r1 / r2", "E1 * r1 * r1 / (r2 * r2)", "E1 * n * r2 * r2 / (r1 * r1)", "E1 * n * n * r1 * r1 / (r2 * r2)"],
          figure: (v, f) => { const s = f.svg(340, 190), sc = 220 / Math.max(v.r1, v.r2); s.add(alanSat(f, [{ y: 52, qe: "+q", pts: [{ d: v.r1, ad: "P₁", et: "E₁ = " + f.n(v.E1) + " kN/C", dl: "r₁ = " + f.n(v.r1) + " cm" }] }, { y: 136, qe: "+" + f.n(v.n) + "q", pts: [{ d: v.r2, ad: "P₂", et: "E₂ = ?", dl: "r₂ = " + f.n(v.r2) + " cm" }] }], sc, 40)); return s; },
          text: X((w) => w("Birbirinden uzak iki yüklü cisimden birinin yükü +q, diğerinin yükü +{n}q'dur ve ikisi de noktasal kabul edilecektir. +q yüküne r₁ = {r1} cm uzaklıktaki P₁ noktasında alan {E1} kN/C'dur. +{n}q yüküne r₂ = {r2} cm uzaklıktaki P₂ noktasında elektrik alanın büyüklüğü kaç kN/C'dur?",
            "Two widely separated charged bodies, treated as point charges, carry +q and +{n}q. At a point P₁, r₁ = {r1} cm from the +q charge, the field is {E1} kN/C. What is the magnitude of the electric field at a point P₂, r₂ = {r2} cm from the +{n}q charge, in kN/C?",
            "Zwei weit voneinander entfernte, als Punktladungen behandelte geladene Körper tragen +q und +{n}q. In einem Punkt P₁ im Abstand r₁ = {r1} cm von der Ladung +q beträgt das Feld {E1} kN/C. Wie groß ist der Betrag des elektrischen Feldes in einem Punkt P₂ im Abstand r₂ = {r2} cm von der Ladung +{n}q, in kN/C?")),
          steps: X((w) => [
            w("E = kq/r²: ikinci yük {n} kat büyük olduğundan alan {n} kat artar; uzaklık oranı (r₁/r₂)² ile alanı çarpar.", "E = kq/r²: the second charge is {n} times larger, so the field is {n} times bigger; the distance ratio contributes a factor (r₁/r₂)².", "E = kq/r²: Die zweite Ladung ist {n}-mal so groß, das Feld also {n}-mal so groß; das Abstandsverhältnis liefert den Faktor (r₁/r₂)²."),
            w("E₂ = {E1} · {n} · ({r1} / {r2})² = {=E1*n*r1*r1/(r2*r2):2} kN/C.", "E₂ = {E1} · {n} · ({r1} / {r2})² = {=E1*n*r1*r1/(r2*r2):2} kN/C.", "E₂ = {E1} · {n} · ({r1} / {r2})² = {=E1*n*r1*r1/(r2*r2):2} kN/C.")]),
        },
      ],
    });
  }

  // ---------- fiz11-elektrikalan-dik-bilesen-kolay: birbirine dik alan vektörlerinin bileşkesi ----------
  {
    const O = { subject: "fizik", topic: "elektrikalan", grade: 11, level: 1 };
    const Qv = { values: [4, 5, 6, 8, 9, 10, 12, 15, 16, 20, 24, 25] }, Dv = { values: [5, 10, 15] };
    const e1 = "90 * q1 / (d1 * d1)", e2 = "90 * q2 / (d2 * d2)", H = (a, b) => "sqrt((" + a + ") * (" + a + ") + (" + b + ") * (" + b + "))";
    const tc = (a) => tamD(a, 1);
    QB.add({
      id: "fiz11-elektrikalan-dik-bilesen-kolay", ...O, aile: "elektrikalan-dik", unit: "kN/C",
      scenarios: [
        { // k1 yükler birbirine dik iki eksen üzerinde
          vars: { q1: Qv, q2: Qv, d1: Dv, d2: Dv },
          where: "q1 != q2 and " + tc(e1) + " and " + tc(e2) + " and " + tc(H(e1, e2)),
          answer: H(e1, e2), decimals: 1, unit: "kN/C",
          distractors: [e1 + " + " + e2, "abs(" + e1 + " - " + e2 + ")", e1, e2],
          figure: (v, f) => {
            const s = f.svg(340, 200), sc = 130 / Math.max(v.d1, v.d2), ox = 60, oy = 160;
            s.add(f.line(ox, oy, ox + v.d1 * sc - 11, oy, "thin"), f.line(ox, oy, ox, oy - v.d2 * sc + 11, "thin"), f.dot(ox, oy, 4), f.text(ox - 10, oy + 14, "P", { a: "end", cls: "b", halo: true }),
              f.yuk(ox + v.d1 * sc, oy, "+", { r: 11 }), f.text(ox + v.d1 * sc, oy - 24, "+" + f.n(v.q1) + " nC", { halo: true, size: 12 }), f.dimH(ox, ox + v.d1 * sc, oy + 34, "d₁ = " + f.n(v.d1) + " cm", false, true),
              f.yuk(ox, oy - v.d2 * sc, "+", { r: 11 }), f.text(ox + 20, oy - v.d2 * sc, "+" + f.n(v.q2) + " nC", { a: "start", halo: true, size: 12 }), f.dimV(ox - 28, oy - v.d2 * sc, oy, "d₂ = " + f.n(v.d2) + " cm", true, true));
            return s;
          },
          text: X((w) => w("Birbirine dik iki doğrunun kesişim noktası P'dir. P'ye d₁ = {d1} cm uzaklıkta, bir doğru üzerinde +{q1} nC'luk, d₂ = {d2} cm uzaklıkta, diğer doğru üzerinde +{q2} nC'luk noktasal yükler sabitlenmiştir. P noktasındaki bileşke elektrik alanın büyüklüğü kaç kN/C'dur? (k = 9·10⁹ N·m²/C²)",
            "P is the intersection of two perpendicular lines. Point charges of +{q1} nC at a distance d₁ = {d1} cm from P on one line and +{q2} nC at a distance d₂ = {d2} cm from P on the other line are fixed in place. What is the magnitude of the resultant electric field at P, in kN/C? (k = 9·10⁹ N·m²/C²)",
            "P ist der Schnittpunkt zweier senkrecht zueinander stehender Geraden. Punktladungen von +{q1} nC im Abstand d₁ = {d1} cm von P auf der einen und +{q2} nC im Abstand d₂ = {d2} cm von P auf der anderen Geraden sind festgehalten. Wie groß ist der Betrag des resultierenden elektrischen Feldes in P in kN/C? (k = 9·10⁹ N·m²/C²)")),
          steps: X((w) => [
            w("Her yükün P'deki alanı E = kq/d² ile bulunur: E₁ = 9·10⁹ · {q1}·10⁻⁹ / ({d1}·10⁻²)² = {=90*q1/(d1*d1):1} kN/C, E₂ = {=90*q2/(d2*d2):1} kN/C.", "Each charge's field at P follows E = kq/d²: E₁ = 9·10⁹ · {q1}·10⁻⁹ / ({d1}·10⁻²)² = {=90*q1/(d1*d1):1} kN/C, E₂ = {=90*q2/(d2*d2):1} kN/C.", "Das Feld jeder Ladung in P folgt aus E = kq/d²: E₁ = 9·10⁹ · {q1}·10⁻⁹ / ({d1}·10⁻²)² = {=90*q1/(d1*d1):1} kN/C, E₂ = {=90*q2/(d2*d2):1} kN/C."),
            w("İki alan birbirine dik olduğundan bileşke: E = √(E₁² + E₂²) = √({=90*q1/(d1*d1):1}² + {=90*q2/(d2*d2):1}²) = {=sqrt((90*q1/(d1*d1))*(90*q1/(d1*d1))+(90*q2/(d2*d2))*(90*q2/(d2*d2))):1} kN/C.", "The two fields are perpendicular, so the resultant is E = √(E₁² + E₂²) = √({=90*q1/(d1*d1):1}² + {=90*q2/(d2*d2):1}²) = {=sqrt((90*q1/(d1*d1))*(90*q1/(d1*d1))+(90*q2/(d2*d2))*(90*q2/(d2*d2))):1} kN/C.", "Die beiden Felder stehen senkrecht zueinander, das Gesamtfeld ist also E = √(E₁² + E₂²) = √({=90*q1/(d1*d1):1}² + {=90*q2/(d2*d2):1}²) = {=sqrt((90*q1/(d1*d1))*(90*q1/(d1*d1))+(90*q2/(d2*d2))*(90*q2/(d2*d2))):1} kN/C.")]),
        },
        { // k2 dikdörtgenin köşeleri: P dik köşede, aynı yüklü komşu köşelerde
          vars: { q: { values: [4, 5, 8, 10, 12, 16, 20, 25] }, a: { values: [10, 15, 20, 30] }, b: { values: [10, 15, 20, 30] } },
          where: "a != b",
          answer: H("90 * q / (a * a)", "90 * q / (b * b)"), decimals: 1, unit: "kN/C",
          distractors: ["90 * q / (a * a) + 90 * q / (b * b)", "abs(90 * q / (a * a) - 90 * q / (b * b))", "90 * q / (a * a)", "90 * q / (b * b)"],
          figure: (v, f) => {
            const s = f.svg(340, 190), sc = 5, x0 = 70, y0 = 150, W = v.a * sc, Hh = v.b * sc;
            s.add(f.line(x0, y0, x0 + W - 11, y0, "thin"), f.line(x0, y0, x0, y0 - Hh + 11, "thin"), f.line(x0 + 11, y0 - Hh, x0 + W, y0 - Hh, "dash"), f.line(x0 + W, y0 - Hh + 0, x0 + W, y0 - 11, "dash"), f.dot(x0, y0, 4), f.text(x0 - 10, y0 + 12, "P", { a: "end", cls: "b", halo: true }), f.yuk(x0 + W, y0, "+", { r: 11 }), f.text(x0 + W + 18, y0, "+" + f.n(v.q) + " nC", { a: "start", halo: true, size: 12 }),
              f.yuk(x0, y0 - Hh, "+", { r: 11 }), f.text(x0 + 18, y0 - Hh - 14, "+" + f.n(v.q) + " nC", { a: "start", halo: true, size: 12 }), f.dimH(x0, x0 + W, y0 + 30, "a = " + f.n(v.a) + " cm", false, true), f.dimV(x0 - 30, y0 - Hh, y0, "b = " + f.n(v.b) + " cm", true, true));
            return s;
          },
          text: X((w) => w("Kenar uzunlukları a = {a} cm ve b = {b} cm olan dikdörtgen şeklindeki bir levhanın P köşesine komşu iki köşesine, her biri +{q} nC olan noktasal yükler yerleştirilmiştir. P köşesindeki bileşke elektrik alanın büyüklüğü kaç kN/C'dur? (k = 9·10⁹ N·m²/C²)",
            "A rectangular plate has sides a = {a} cm and b = {b} cm. Point charges of +{q} nC each are placed at the two corners adjacent to corner P. What is the magnitude of the resultant electric field at corner P, in kN/C? (k = 9·10⁹ N·m²/C²)",
            "Eine rechteckige Platte hat die Seitenlängen a = {a} cm und b = {b} cm. An den beiden zur Ecke P benachbarten Ecken sitzen Punktladungen von je +{q} nC. Wie groß ist der Betrag des resultierenden elektrischen Feldes in der Ecke P in kN/C? (k = 9·10⁹ N·m²/C²)")),
          steps: X((w) => [
            w("Komşu köşeler P'ye a ve b uzaklıktadır; alanlar dikdörtgenin dik kenarları boyunca birbirine diktir: E<sub>a</sub> = 90 · {q} / {a}² = {=90*q/(a*a):2} kN/C, E<sub>b</sub> = 90 · {q} / {b}² = {=90*q/(b*b):2} kN/C.", "The adjacent corners are a and b away from P; the fields point along the perpendicular sides of the rectangle: E<sub>a</sub> = 90 · {q} / {a}² = {=90*q/(a*a):2} kN/C, E<sub>b</sub> = 90 · {q} / {b}² = {=90*q/(b*b):2} kN/C.", "Die benachbarten Ecken sind a und b von P entfernt; die Felder verlaufen entlang der senkrechten Rechteckseiten: E<sub>a</sub> = 90 · {q} / {a}² = {=90*q/(a*a):2} kN/C, E<sub>b</sub> = 90 · {q} / {b}² = {=90*q/(b*b):2} kN/C."),
            w("E = √(E<sub>a</sub>² + E<sub>b</sub>²) = √({=90*q/(a*a):2}² + {=90*q/(b*b):2}²) = {=sqrt((90*q/(a*a))*(90*q/(a*a))+(90*q/(b*b))*(90*q/(b*b))):1} kN/C.", "E = √(E<sub>a</sub>² + E<sub>b</sub>²) = √({=90*q/(a*a):2}² + {=90*q/(b*b):2}²) = {=sqrt((90*q/(a*a))*(90*q/(a*a))+(90*q/(b*b))*(90*q/(b*b))):1} kN/C.", "E = √(E<sub>a</sub>² + E<sub>b</sub>²) = √({=90*q/(a*a):2}² + {=90*q/(b*b):2}²) = {=sqrt((90*q/(a*a))*(90*q/(a*a))+(90*q/(b*b))*(90*q/(b*b))):1} kN/C.")]),
        },
        { // k3 test yüküne etki eden kuvvetin bileşenlerinden alan
          vars: { Fx: { values: [3, 4, 5, 6, 8, 9, 12, 15, 16, 20] }, Fy: { values: [3, 4, 5, 6, 8, 9, 12, 15, 16, 20] }, q0: { values: [1, 2, 4, 5] } },
          where: "Fx != Fy and " + tc("sqrt(Fx * Fx + Fy * Fy) / q0"),
          answer: "sqrt(Fx * Fx + Fy * Fy) / q0", decimals: 1, unit: "kN/C",
          distractors: ["(Fx + Fy) / q0", "sqrt(Fx * Fx + Fy * Fy)", "Fx / q0", "sqrt(Fx * Fx + Fy * Fy) * q0"],
          figure: (v, f) => {
            const s = f.svg(340, 180), px = 120, py = 120;
            s.add(f.yuk(px, py, "+", { r: 9 }), f.text(px - 14, py + 18, "P", { a: "end", cls: "b", halo: true }), f.text(px - 14, py + 36, "q₀ = " + f.n(v.q0) + " nC", { a: "end", halo: true, size: 12 }),
              f.arrow(px + 11, py, px + 11 + v.Fx * 8, py, "acc", 9), f.text(px + 11 + v.Fx * 8 + 8, py, "Fₓ = " + f.n(v.Fx) + " μN", { a: "start", halo: true, size: 12 }), f.arrow(px, py - 11, px, py - 11 - v.Fy * 4.4, "acc", 9), f.text(px + 10, py - 11 - v.Fy * 4.4 - 4, "Fᵧ = " + f.n(v.Fy) + " μN", { a: "start", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Bir elektrik alan içindeki P noktasına konulan {q0} nC'luk pozitif deneme yüküne, birbirine dik Fₓ = {Fx} μN ve Fᵧ = {Fy} μN'luk iki kuvvet bileşeni etki ediyor (başka kuvvet yoktur). P noktasındaki elektrik alanın büyüklüğü kaç kN/C'dur?",
            "A positive test charge of {q0} nC placed at a point P in an electric field experiences two mutually perpendicular force components, Fₓ = {Fx} μN and Fᵧ = {Fy} μN (no other forces act). What is the magnitude of the electric field at P, in kN/C?",
            "Auf eine in einem Punkt P eines elektrischen Feldes befindliche positive Probeladung von {q0} nC wirken zwei zueinander senkrechte Kraftkomponenten Fₓ = {Fx} μN und Fᵧ = {Fy} μN (andere Kräfte wirken nicht). Wie groß ist der Betrag des elektrischen Feldes in P in kN/C?")),
          steps: X((w) => [
            w("Deneme yüküne etki eden toplam kuvvet: F = √(Fₓ² + Fᵧ²) = √({Fx}² + {Fy}²) = {=sqrt(Fx*Fx+Fy*Fy):1} μN.", "The total force on the test charge is F = √(Fₓ² + Fᵧ²) = √({Fx}² + {Fy}²) = {=sqrt(Fx*Fx+Fy*Fy):1} μN.", "Die gesamte Kraft auf die Probeladung beträgt F = √(Fₓ² + Fᵧ²) = √({Fx}² + {Fy}²) = {=sqrt(Fx*Fx+Fy*Fy):1} μN."),
            w("E = F / q₀ = {=sqrt(Fx*Fx+Fy*Fy):1}·10⁻⁶ / ({q0}·10⁻⁹) = {=sqrt(Fx*Fx+Fy*Fy)/q0:1} kN/C.", "E = F / q₀ = {=sqrt(Fx*Fx+Fy*Fy):1}·10⁻⁶ / ({q0}·10⁻⁹) = {=sqrt(Fx*Fx+Fy*Fy)/q0:1} kN/C.", "E = F / q₀ = {=sqrt(Fx*Fx+Fy*Fy):1}·10⁻⁶ / ({q0}·10⁻⁹) = {=sqrt(Fx*Fx+Fy*Fy)/q0:1} kN/C.")]),
        },
        { // k4 üç yük: P'nin iki yanında zıt, üstte biri dik
          vars: { q1: { values: [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20, 24, 25] }, q2: { values: [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20, 24, 25] }, q3: { values: [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20, 24, 25] }, d: Dv, e: Dv },
          where: "q1 > q2 and " + tc("90 * (q1 - q2) / (d * d)") + " and " + tc("90 * q3 / (e * e)") + " and " + tc(H("90 * (q1 - q2) / (d * d)", "90 * q3 / (e * e)")),
          answer: H("90 * (q1 - q2) / (d * d)", "90 * q3 / (e * e)"), decimals: 1, unit: "kN/C",
          distractors: ["90 * (q1 - q2) / (d * d) + 90 * q3 / (e * e)", H("90 * (q1 + q2) / (d * d)", "90 * q3 / (e * e)"), "90 * (q1 - q2) / (d * d)", "90 * q3 / (e * e)"],
          figure: (v, f) => {
            const s = f.svg(340, 210), sc = Math.min(120 / v.d, 100 / v.e), px = 170, py = 130;
            s.add(f.dot(px, py, 4), f.text(px + 8, py + 14, "P", { a: "start", cls: "b", halo: true }), f.yuk(px - v.d * sc, py, "+", { r: 11 }), f.text(px - v.d * sc, py - 24, "+" + f.n(v.q1) + " nC", { halo: true, size: 12 }), f.yuk(px + v.d * sc, py, "+", { r: 11 }), f.text(px + v.d * sc, py - 24, "+" + f.n(v.q2) + " nC", { halo: true, size: 12 }),
              f.yuk(px, py - v.e * sc, "+", { r: 11 }), f.text(px + 18, py - v.e * sc, "+" + f.n(v.q3) + " nC", { a: "start", halo: true, size: 12 }), f.dimH(px - v.d * sc, px + v.d * sc, py + 40, "d + d = " + f.n(2 * v.d) + " cm", false, true), f.dimV(px - 24, py - v.e * sc, py, "e = " + f.n(v.e) + " cm", true, true));
            return s;
          },
          text: X((w) => w("Şekildeki gibi, P noktasının iki yanında d = {d} cm uzaklıkta +{q1} nC ve +{q2} nC'luk iki yük, P'nin tam üstünde e = {e} cm uzaklıkta +{q3} nC'luk bir yük sabitlenmiştir. P noktasındaki bileşke elektrik alanın büyüklüğü kaç kN/C'dur? (k = 9·10⁹ N·m²/C²)",
            "As in the figure, charges of +{q1} nC and +{q2} nC are fixed on either side of a point P, each d = {d} cm away, and a charge of +{q3} nC is fixed directly above P at a distance e = {e} cm. What is the magnitude of the resultant electric field at P, in kN/C? (k = 9·10⁹ N·m²/C²)",
            "Wie in der Abbildung sind Ladungen von +{q1} nC und +{q2} nC beiderseits eines Punktes P im Abstand von je d = {d} cm festgehalten, und eine Ladung von +{q3} nC liegt senkrecht über P im Abstand e = {e} cm. Wie groß ist der Betrag des resultierenden elektrischen Feldes in P in kN/C? (k = 9·10⁹ N·m²/C²)")),
          steps: X((w) => [
            w("Yatay doğrultuda iki alan zıt yönlüdür: E<sub>x</sub> = 90 · ({q1} − {q2}) / {d}² = {=90*(q1-q2)/(d*d):1} kN/C. Düşey doğrultuda tek alan vardır: E<sub>y</sub> = 90 · {q3} / {e}² = {=90*q3/(e*e):1} kN/C.", "In the horizontal direction the two fields are opposite: E<sub>x</sub> = 90 · ({q1} − {q2}) / {d}² = {=90*(q1-q2)/(d*d):1} kN/C. In the vertical direction there is one field: E<sub>y</sub> = 90 · {q3} / {e}² = {=90*q3/(e*e):1} kN/C.", "In waagerechter Richtung sind die beiden Felder entgegengerichtet: E<sub>x</sub> = 90 · ({q1} − {q2}) / {d}² = {=90*(q1-q2)/(d*d):1} kN/C. In senkrechter Richtung gibt es ein Feld: E<sub>y</sub> = 90 · {q3} / {e}² = {=90*q3/(e*e):1} kN/C."),
            w("E = √(E<sub>x</sub>² + E<sub>y</sub>²) = {=sqrt((90*(q1-q2)/(d*d))*(90*(q1-q2)/(d*d))+(90*q3/(e*e))*(90*q3/(e*e))):1} kN/C.", "E = √(E<sub>x</sub>² + E<sub>y</sub>²) = {=sqrt((90*(q1-q2)/(d*d))*(90*(q1-q2)/(d*d))+(90*q3/(e*e))*(90*q3/(e*e))):1} kN/C.", "E = √(E<sub>x</sub>² + E<sub>y</sub>²) = {=sqrt((90*(q1-q2)/(d*d))*(90*(q1-q2)/(d*d))+(90*q3/(e*e))*(90*q3/(e*e))):1} kN/C.")]),
        },
        { // k5 karenin köşeleri: komşu iki yük +q ve −q, P karşı köşe
          vars: { q: { values: [4, 5, 8, 10, 12, 16, 20, 25, 30] }, a: { values: [10, 15, 20, 30] } },
          where: "1.41 * 90 * q / (a * a) >= 3",
          answer: "1.41 * 90 * q / (a * a)", decimals: 1, unit: "kN/C",
          distractors: ["2 * 90 * q / (a * a)", "90 * q / (a * a)", "1.41 * 90 * q / a", "90 * q / (2 * a * a)"],
          figure: (v, f) => {
            const s = f.svg(340, 190), sc = 3.6, x0 = 110, y0 = 150, W = v.a * sc;
            s.add(f.line(x0, y0, x0 + W - 11, y0, "thin"), f.line(x0, y0, x0, y0 - W + 11, "thin"), f.dot(x0, y0, 4), f.text(x0 - 10, y0 + 12, "P", { a: "end", cls: "b", halo: true }), f.yuk(x0 + W, y0, "+", { r: 11 }), f.text(x0 + W + 18, y0, "+" + f.n(v.q) + " nC", { a: "start", halo: true, size: 12 }),
              f.yuk(x0, y0 - W, "−", { r: 11 }), f.text(x0 + 18, y0 - W - 14, "−" + f.n(v.q) + " nC", { a: "start", halo: true, size: 12 }), f.dimH(x0, x0 + W, y0 + 28, "a = " + f.n(v.a) + " cm", false, true));
            return s;
          },
          text: X((w) => w("Kenar uzunluğu a = {a} cm olan karenin bir köşesinde P noktası bulunur. P'ye komşu iki köşeye +{q} nC ve −{q} nC'luk noktasal yükler konulmuştur. P noktasındaki bileşke elektrik alanın büyüklüğü kaç kN/C'dur? (k = 9·10⁹ N·m²/C²; √2 = 1,41)",
            "Point P is a corner of a square of side a = {a} cm. Point charges of +{q} nC and −{q} nC are placed at the two corners adjacent to P. What is the magnitude of the resultant electric field at P, in kN/C? (k = 9·10⁹ N·m²/C²; √2 = 1.41)",
            "Der Punkt P ist eine Ecke eines Quadrats der Seitenlänge a = {a} cm. An den beiden zu P benachbarten Ecken sitzen Punktladungen von +{q} nC und −{q} nC. Wie groß ist der Betrag des resultierenden elektrischen Feldes in P in kN/C? (k = 9·10⁹ N·m²/C²; √2 = 1,41)")),
          steps: X((w) => [
            w("İki yük de P'ye a uzaklıktadır ve eşit büyüklükte alan oluşturur: E₁ = E₂ = 90 · {q} / {a}² = {=90*q/(a*a):2} kN/C; alanlar kare kenarları boyunca birbirine diktir.", "Both charges are a from P and produce fields of equal magnitude: E₁ = E₂ = 90 · {q} / {a}² = {=90*q/(a*a):2} kN/C; the fields lie along the square's sides, perpendicular to each other.", "Beide Ladungen sind a von P entfernt und erzeugen Felder gleichen Betrags: E₁ = E₂ = 90 · {q} / {a}² = {=90*q/(a*a):2} kN/C; die Felder liegen entlang der Quadratseiten, senkrecht zueinander."),
            w("E = √2 · E₁ = 1,41 · {=90*q/(a*a):2} = {=1.41*90*q/(a*a):1} kN/C.", "E = √2 · E₁ = 1.41 · {=90*q/(a*a):2} = {=1.41*90*q/(a*a):1} kN/C.", "E = √2 · E₁ = 1,41 · {=90*q/(a*a):2} = {=1.41*90*q/(a*a):1} kN/C.")]),
        },
      ],
    });
  }

  // ---------- fiz11-elektrikalan-test-yuku-kolay: E = F / q (deneme yükü, kuvvet, alanın yükten bağımsızlığı, F–q grafiği) ----------
  {
    const O = { subject: "fizik", topic: "elektrikalan", grade: 11, level: 1 };
    // düzgün alan çizgileri (sağa): o: {y0, n, x1, x2}
    const cizgi = (f, y0, n, x1, x2) => Array.from({ length: n }, (_, i) => f.arrow(x1, y0 + i * 36, x2, y0 + i * 36, "thin", 7)).join("");
    QB.add({
      id: "fiz11-elektrikalan-test-yuku-kolay", ...O, aile: "elektrikalan-deneme-yuku", unit: "kN/C",
      scenarios: [
        { // k1 deneme yükü ve kuvvet ölçülür → E
          vars: { q0: { values: [1, 2, 4, 5] }, F: { values: [10, 12, 15, 20, 24, 30, 36, 40, 50, 60, 80] } },
          where: tamD("F / q0", 1) + " and F / q0 >= 3",
          answer: "F / q0", decimals: 1, unit: "kN/C",
          distractors: ["F * q0", "F / (q0 * q0)", "1000 * F / q0", "F / q0 / 2", "2 * F / q0", "q0 / F"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 70;
            s.add(f.yuk(50, y, "+", { r: 13 }), f.text(50, y - 26, "Q", { halo: true }), f.yuk(210, y, "+", { r: 8 }), f.text(210, y - 24, "q₀ = " + f.n(v.q0) + " nC", { halo: true, size: 12 }), f.arrow(222, y, 280, y, "acc", 9), f.text(251, y + 16, "F = " + f.n(v.F) + " μN", { halo: true, size: 12 }),
              f.text(206, y + 34, "P", { cls: "b", halo: true }), f.text(210, y + 56, "E = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir +Q yükünün elektrik alanında, P noktasına konulan q₀ = {q0} nC'luk pozitif deneme yüküne {F} μN büyüklüğünde bir kuvvet etki ediyor. P noktasındaki elektrik alanın büyüklüğü kaç kN/C'dur?",
            "In the electric field of a charge +Q, a positive test charge q₀ = {q0} nC placed at point P experiences a force of {F} μN. What is the magnitude of the electric field at P, in kN/C?",
            "Im elektrischen Feld einer Ladung +Q erfährt eine in den Punkt P gebrachte positive Probeladung q₀ = {q0} nC eine Kraft von {F} μN. Wie groß ist der Betrag des elektrischen Feldes in P in kN/C?")),
          steps: X((w) => [
            w("Elektrik alan, birim yüke etki eden kuvvettir: E = F / q₀.", "The electric field is the force per unit charge: E = F / q₀.", "Das elektrische Feld ist die Kraft pro Ladungseinheit: E = F / q₀."),
            w("E = {F}·10⁻⁶ / ({q0}·10⁻⁹) = {=F/q0:1}·10³ N/C = {=F/q0:1} kN/C.", "E = {F}·10⁻⁶ / ({q0}·10⁻⁹) = {=F/q0:1}·10³ N/C = {=F/q0:1} kN/C.", "E = {F}·10⁻⁶ / ({q0}·10⁻⁹) = {=F/q0:1}·10³ N/C = {=F/q0:1} kN/C.")]),
        },
        { // k2 alanı bilinen noktada yük → kuvvet (μN cinsinden cevap)
          vars: { E: { values: [5, 8, 10, 12, 15, 20, 25, 30, 40, 50] }, q: { values: [2, 3, 4, 5, 6, 8, 10] } },
          answer: "E * q", decimals: 0, unit: "μN",
          distractors: ["E / q", "E * q / 1000", "E * q * q", "E * q * 1000"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(cizgi(f, 20, 4, 40, 300), f.yuk(120, 74, "+", { r: 10 }), f.text(120, 112, "q = " + f.n(v.q) + " nC", { halo: true, size: 12 }), f.arrow(134, 74, 186, 74, "acc", 9), f.text(190, 83, "F = ?", { a: "start", halo: true, size: 12 }), f.text(300, 152, "E = " + f.n(v.E) + " kN/C", { a: "end", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Büyüklüğü {E} kN/C olan düzgün bir elektrik alanın içine, {q} nC'luk pozitif noktasal bir yük konuluyor. Yüke etki eden elektriksel kuvvetin büyüklüğü kaç μN'dur?",
            "A positive point charge of {q} nC is placed in a uniform electric field of magnitude {E} kN/C. What is the magnitude of the electric force on the charge, in μN?",
            "Eine positive Punktladung von {q} nC wird in ein homogenes elektrisches Feld vom Betrag {E} kN/C gebracht. Wie groß ist der Betrag der elektrischen Kraft auf die Ladung in μN?")),
          steps: X((w) => [
            w("Alandaki yüke etki eden kuvvet F = qE'dir; E = {E} kN/C = {=E*1000} N/C ve q = {q} nC = {q}·10⁻⁹ C.", "The force on a charge in a field is F = qE; E = {E} kN/C = {=E*1000} N/C and q = {q} nC = {q}·10⁻⁹ C.", "Die Kraft auf eine Ladung im Feld ist F = qE; E = {E} kN/C = {=E*1000} N/C und q = {q} nC = {q}·10⁻⁹ C."),
            w("F = {q}·10⁻⁹ · {=E*1000} = {=E*q:0}·10⁻⁶ N = {=E*q:0} μN.", "F = {q}·10⁻⁹ · {=E*1000} = {=E*q:0}·10⁻⁶ N = {=E*q:0} μN.", "F = {q}·10⁻⁹ · {=E*1000} = {=E*q:0}·10⁻⁶ N = {=E*q:0} μN.")]),
        },
        { // k3 elektron: F = eE (×10⁻¹⁶ N)
          vars: { E: { values: [2, 4, 5, 8, 10, 12, 15, 20, 25, 50] } },
          answer: "1.6 * E", decimals: 1, unit: "×10⁻¹⁶ N",
          distractors: ["1.6 * E / 1000", "E / 1.6", "1.6 * E * 10", "1.6 * E / 10"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(cizgi(f, 20, 4, 40, 300), f.yuk(220, 74, "−", { r: 10 }), f.text(220, 112, "e⁻", { halo: true, size: 13 }), f.arrow(206, 74, 154, 74, "acc", 9), f.text(150, 83, "F = ?", { a: "end", halo: true, size: 12 }), f.text(300, 152, "E = " + f.n(v.E) + " kN/C", { a: "end", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Büyüklüğü {E} kN/C olan düzgün bir elektrik alan içindeki bir elektrona etki eden elektriksel kuvvetin büyüklüğü kaç ×10⁻¹⁶ N'dur? (elektronun yükünün büyüklüğü e = 1,6·10⁻¹⁹ C)",
            "What is the magnitude of the electric force on an electron in a uniform electric field of magnitude {E} kN/C, in units of 10⁻¹⁶ N? (magnitude of the electron's charge e = 1.6·10⁻¹⁹ C)",
            "Wie groß ist der Betrag der elektrischen Kraft auf ein Elektron in einem homogenen elektrischen Feld vom Betrag {E} kN/C, in Einheiten von 10⁻¹⁶ N? (Betrag der Elektronenladung e = 1,6·10⁻¹⁹ C)")),
          steps: X((w) => [
            w("F = eE; E = {E} kN/C = {=E*1000} N/C, e = 1,6·10⁻¹⁹ C.", "F = eE; E = {E} kN/C = {=E*1000} N/C, e = 1.6·10⁻¹⁹ C.", "F = eE; E = {E} kN/C = {=E*1000} N/C, e = 1,6·10⁻¹⁹ C."),
            w("F = 1,6·10⁻¹⁹ · {=E*1000} = {=1.6*E:1}·10⁻¹⁶ N.", "F = 1.6·10⁻¹⁹ · {=E*1000} = {=1.6*E:1}·10⁻¹⁶ N.", "F = 1,6·10⁻¹⁹ · {=E*1000} = {=1.6*E:1}·10⁻¹⁶ N.")]),
        },
        { // k4 alan, deneme yükünün büyüklüğüne bağlı değildir
          vars: { E0: { values: [20, 24, 30, 36, 45, 60, 75, 90, 120] }, n: { values: [2, 3, 4, 5] } },
          answer: "E0", decimals: 0, unit: "kN/C",
          distractors: ["E0 * n", "E0 / n", "E0 * n * n", "E0 / (n * n)"],
          figure: (v, f) => { const s = f.svg(340, 236), g = (y, qe, et) => f.yuk(50, y, "+", { r: 13 }) + f.text(50, y - 26, "Q", { halo: true }) + f.dot(220, y, 4) + f.text(220, y - 16, "P", { cls: "b", halo: true }) + f.text(220, y + 18, qe, { halo: true, size: 12 }) + f.text(330, y - 4, et, { a: "end", halo: true, size: 12 }) + f.dimH(50, 220, y + 42, "r", false, true); s.add(g(50, "q₀ = " + f.n(1) + " nC", "E = " + f.n(v.E0) + " kN/C"), g(160, "q = " + f.n(v.n) + " nC", "E′ = ?")); return s; },
          text: X((w) => w("Sabit bir +Q yükünden r uzaklıktaki P noktasına 1 nC'luk pozitif bir deneme yükü konulduğunda ölçülen elektrik alan {E0} kN/C'dur. Deneme yükü çıkarılıp yerine aynı noktaya {n} nC'luk pozitif bir yük konulursa, P noktasındaki elektrik alanın büyüklüğü kaç kN/C olur?",
            "When a positive test charge of 1 nC is placed at a point P a distance r from a fixed charge +Q, the electric field measured there is {E0} kN/C. If the test charge is removed and a positive charge of {n} nC is placed at the same point, what is the magnitude of the electric field at P, in kN/C?",
            "Wird in einen Punkt P im Abstand r von einer festen Ladung +Q eine positive Probeladung von 1 nC gebracht, beträgt das dort gemessene elektrische Feld {E0} kN/C. Wird die Probeladung entfernt und stattdessen eine positive Ladung von {n} nC an dieselbe Stelle gebracht, wie groß ist dann der Betrag des elektrischen Feldes in P in kN/C?")),
          steps: X((w) => [
            w("Noktasal +Q yükünün P'deki alanı E = kQ/r² ile bulunur; bu değer yalnızca Q ve r'ye bağlıdır, P'ye konulan yükün büyüklüğüne bağlı değildir.", "The field of the point charge +Q at P is E = kQ/r²; it depends only on Q and r, not on the size of the charge placed at P.", "Das Feld der Punktladung +Q in P ist E = kQ/r²; es hängt nur von Q und r ab, nicht von der Größe der in P gebrachten Ladung."),
            w("Yük değişse de kuvvet F = qE aynı oranda değişir; E değişmez: E′ = {E0} kN/C.", "Even if the charge changes, the force F = qE changes in proportion, and E stays the same: E′ = {E0} kN/C.", "Auch wenn sich die Ladung ändert, ändert sich die Kraft F = qE im gleichen Verhältnis, E bleibt gleich: E′ = {E0} kN/C.")]),
        },
        { // k5 F–q grafiği: eğim = E, başka yük için kuvvet
          vars: { q1: { values: [2, 4, 5, 10] }, F1: { values: [10, 15, 20, 24, 30, 40, 50, 60] }, q2: { values: [3, 6, 8, 12, 15, 20] } },
          where: "q1 != q2 and " + tamD("F1 * q2 / q1", 1) + " and F1 * q2 / q1 <= 200",
          answer: "F1 * q2 / q1", decimals: 1, unit: "μN",
          distractors: ["F1 * q1 / q2", "F1 + q2 - q1", "F1 * q2", "F1 / (q1 * q2)"],
          figure: (v, f) => { const s = f.svg(340, 190); s.add(f.graph({ x: 56, y: 32, w: 220, h: 120, xmax: v.q1 * 1.8, ymax: v.F1 * 1.8, xticks: [v.q1], yticks: [v.F1], pts: [[0, 0], [v.q1 * 1.6, v.F1 * 1.6]], fx: (t) => String(t).replace(".", ","), fy: (t) => String(t).replace(".", ","), xLabel: "q (nC)", yLabel: "F (μN)" })); return s; },
          text: X((w) => w("Bir elektrik alanın P noktasına konulan farklı pozitif deneme yüklerine etki eden kuvvet, yükle birlikte şekildeki grafikteki gibi değişiyor. Grafikten, {q1} nC'luk yüke {F1} μN'luk kuvvet etki ettiği okunmaktadır. Aynı noktaya {q2} nC'luk pozitif bir yük konulursa ona etki eden kuvvet kaç μN olur?",
            "The force on different positive test charges placed at a point P in an electric field varies with the charge as in the graph. The graph shows that a charge of {q1} nC experiences a force of {F1} μN. If a positive charge of {q2} nC is placed at the same point, what force acts on it, in μN?",
            "Die Kraft auf verschiedene in einen Punkt P eines elektrischen Feldes gebrachte positive Probeladungen ändert sich mit der Ladung wie im Diagramm. Aus dem Diagramm geht hervor, dass auf eine Ladung von {q1} nC eine Kraft von {F1} μN wirkt. Welche Kraft wirkt auf eine positive Ladung von {q2} nC am selben Punkt, in μN?")),
          steps: X((w) => [
            w("Grafiğin eğimi elektrik alandır: E = F₁ / q₁ = {F1} / {q1} = {=F1/q1:2} kN/C (μN/nC = kN/C).", "The slope of the graph is the electric field: E = F₁ / q₁ = {F1} / {q1} = {=F1/q1:2} kN/C (μN/nC = kN/C).", "Die Steigung des Graphen ist das elektrische Feld: E = F₁ / q₁ = {F1} / {q1} = {=F1/q1:2} kN/C (μN/nC = kN/C)."),
            w("F₂ = q₂ · E = {q2} · {=F1/q1:2} = {=F1*q2/q1:1} μN.", "F₂ = q₂ · E = {q2} · {=F1/q1:2} = {=F1*q2/q1:1} μN.", "F₂ = q₂ · E = {q2} · {=F1/q1:2} = {=F1*q2/q1:1} μN.")]),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
