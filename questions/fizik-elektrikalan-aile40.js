// FİZİK · elektrik alan ve elektriksel kuvvet (11. sınıf) — aile40 (#70): 3 kolay test kalıbı
// (sıfır alan noktası, bileşke Coulomb kuvveti, etki–tepki ile ivmeler).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile40.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const AYRI = (d, ...e) => {
    const w = [], u = Math.pow(10, -d) * 0.9;
    for (let i = 0; i < e.length; i++) for (let j = i + 1; j < e.length; j++) w.push(`abs((${e[i]}) - (${e[j]})) > ${u}`);
    return w;
  };
  const K9 = "k = 9·10<sup>9</sup> N·m²/C²";
  // yukE: noktasal yük + üstte ad ve yük yazısı
  const yukE = (f, x, y, isaret, ad, yz, r = 12) => f.yuk(x, y, isaret, { r, yaziCls: "b" }) + f.text(x, y - r - 26, ad, { cls: "b", halo: true }) + (yz ? f.text(x, y - r - 10, yz, { cls: "mut", halo: true }) : "");
  // cubuk: yalıtkan yatay çubuk (x1–x2, eksen y)
  const cubuk = (f, x1, x2, y) => f.rect(x1, y - 4, x2 - x1, 8, "thead", 4);

  // ---------- Aile "elektrikalan-sifir-nokta" (11 | elektrik alan, kolay): bileşke alanın sıfır olduğu nokta ----------
  {
    QB.add({
      id: "fiz11-elektrikalan-sifir-nokta-kolay", subject: "fizik", topic: "elektrikalan", grade: 11, level: 1,
      aile: "elektrikalan-sifir-nokta",
      unit: "cm",
      scenarios: [
        { // k1 aynı işaretli iki noktasal yük: sıfır noktası aralarında
          vars: { q1: { values: [1, 2, 3] }, s: { values: [2, 3] }, d: { values: [12, 24, 48, 60] }, q2: "s * s * q1" },
          where: [E1("d / (1 + s)"), ...AYRI(1, "d / (1 + s)", "d / 2", "d * s / (1 + s)", "d / (1 + s * s)", "d * s * s / (1 + s * s)")],
          answer: "d / (1 + s)", decimals: 1,
          distractors: ["d / 2", "d * s / (1 + s)", "d / (1 + s * s)", "d * s * s / (1 + s * s)"],
          figure: (v, f) => {
            const s = f.svg(340, 150), sc = 4, y = 76, x0 = 170 - (v.d * sc) / 2, xL = x0 + v.d * sc;
            s.add(f.line(x0 - 40, y, xL + 40, y, "thin"), yukE(f, x0, y, 1, "K", "+" + f.$("q1") + " nC"), yukE(f, xL, y, 1, "L", "+" + f.$("q2") + " nC"));
            s.add(f.dimH(x0, xL, y + 34, "d = " + f.$("d") + " cm", true, true));
            return s;
          },
          text: X((w) => w("Havada, aralarındaki uzaklık {d} cm olan K ve L noktalarına +{q1} nC ve +{q2} nC'luk noktasal yükler şekildeki gibi sabitlenmiştir. Bu iki yükün oluşturduğu bileşke elektrik alanın sıfır olduğu nokta K yükünden kaç cm uzaktadır?",
            "In air, point charges of +{q1} nC and +{q2} nC are fixed at points K and L, {d} cm apart, as shown. How far from charge K, in cm, is the point where the resultant electric field of the two charges is zero?",
            "In Luft sind an den Punkten K und L im Abstand {d} cm Punktladungen von +{q1} nC und +{q2} nC wie gezeigt fixiert. Wie weit, in cm, ist der Punkt, an dem das resultierende elektrische Feld null ist, von K entfernt?")),
          steps: X((w) => [
            w("Yükler aynı işaretli olduğundan alanlar aralarında zıt yönlüdür; sıfır noktası aralarında, küçük yüke yakındır. x uzaklığında k·q<sub>1</sub>/x² = k·q<sub>2</sub>/(d − x)².", "Like charges: the fields are opposite between them, so the zero point lies between, nearer the smaller charge. At distance x: k·q<sub>1</sub>/x² = k·q<sub>2</sub>/(d − x)².", "Gleichnamige Ladungen: Zwischen ihnen sind die Felder entgegengesetzt; der Nullpunkt liegt dazwischen, näher an der kleineren Ladung: k·q<sub>1</sub>/x² = k·q<sub>2</sub>/(d − x)²."),
            w("(d − x)/x = √({q2}/{q1}) = {s} → x = {d} / {=1+s} = {=d/(1+s):1} cm.", "(d − x)/x = √({q2}/{q1}) = {s} → x = {d} / {=1+s} = {=d/(1+s):1} cm.", "(d − x)/x = √({q2}/{q1}) = {s} → x = {d} / {=1+s} = {=d/(1+s):1} cm.")]),
        },
        { // k2 zıt işaretli iki küçük iletken küre: sıfır noktası dışarıda, küçük yükün tarafında
          vars: { q1: { values: [1, 2, 3] }, s: { values: [3, 4] }, d: { values: [12, 18, 24, 30, 36] }, q2: "s * s * q1" },
          where: [E1("d / (s - 1)"), ...AYRI(1, "d / (s - 1)", "d / (s + 1)", "d * s / (s - 1)", "d / (s * s - 1)", "d * s / (s + 1)")],
          answer: "d / (s - 1)", decimals: 1,
          distractors: ["d / (s + 1)", "d * s / (s - 1)", "d / (s * s - 1)", "d * s / (s + 1)"],
          figure: (v, f) => {
            const s = f.svg(340, 190), x0 = 90, sc = 6, y = 76, xL = x0 + v.d * sc;
            s.add(f.yukluKure(x0, y, 14, "+", { n: 4, ayak: 50 }), f.yukluKure(xL, y, 14, "−", { n: 4, ayak: 50 }));
            s.add(f.text(x0, y - 44, "K", { cls: "b", halo: true }), f.text(x0, y - 28, "+" + f.$("q1") + " μC", { cls: "mut", halo: true }));
            s.add(f.text(xL, y - 44, "L", { cls: "b", halo: true }), f.text(xL, y - 28, "−" + f.$("q2") + " μC", { cls: "mut", halo: true }));
            s.add(f.dimH(x0, xL, y + 22, "d = " + f.$("d") + " cm", true, true)); // yazı ölçü çizgisinin altında: yakın kürelerin kenarına binmez
            return s;
          },
          text: X((w) => w("Yalıtkan ayaklar üzerindeki iki küçük iletken küreden K'nin yükü +{q1} μC, L'nin yükü −{q2} μC'tur; kürelerin merkezleri arasındaki uzaklık {d} cm'dir (küreler noktasal yük gibi davranır). K ile L'yi birleştiren doğru üzerinde bileşke elektrik alanın sıfır olduğu nokta K'nin merkezinden kaç cm uzaktadır?",
            "Of two small conducting spheres on insulating stands, K carries +{q1} μC and L carries −{q2} μC; their centres are {d} cm apart (they act as point charges). On the line through K and L, how far from the centre of K, in cm, is the point where the resultant electric field is zero?",
            "Von zwei kleinen leitenden Kugeln auf isolierenden Füßen trägt K +{q1} μC und L −{q2} μC; ihre Mittelpunkte sind {d} cm voneinander entfernt (Punktladungen). Wie weit, in cm, ist der Punkt auf der Geraden durch K und L, an dem das resultierende Feld null ist, vom Mittelpunkt von K entfernt?")),
          steps: X((w) => [
            w("Zıt işaretli yüklerde alanlar ancak yüklerin dışında zıt yönlü olur; sıfır noktası küçük yükün (K) dışında yer alır: k·q<sub>1</sub>/x² = k·q<sub>2</sub>/(d + x)².", "For unlike charges the fields are opposite only outside them; the zero point lies beyond the smaller charge K: k·q<sub>1</sub>/x² = k·q<sub>2</sub>/(d + x)².", "Bei ungleichnamigen Ladungen sind die Felder nur außerhalb entgegengesetzt; der Nullpunkt liegt jenseits der kleineren Ladung K: k·q<sub>1</sub>/x² = k·q<sub>2</sub>/(d + x)²."),
            w("(d + x)/x = √({q2}/{q1}) = {s} → x = {d} / {=s-1} = {=d/(s-1):1} cm.", "(d + x)/x = √({q2}/{q1}) = {s} → x = {d} / {=s-1} = {=d/(s-1):1} cm.", "(d + x)/x = √({q2}/{q1}) = {s} → x = {d} / {=s-1} = {=d/(s-1):1} cm.")]),
        },
        { // k3 yalıtkan çubuğun uçlarındaki iki negatif boncuk; aradaki yüklü boncuk dengede (F = q·E = 0)
          vars: { q1: { values: [2, 3, 5] }, s: { values: [3, 4] }, d: { values: [20, 40, 60, 80] }, q2: "s * s * q1" },
          where: [E1("d / (1 + s)"), ...AYRI(1, "d / (1 + s)", "d / 2", "d * s / (1 + s)", "d / (1 + s * s)", "d / s")],
          answer: "d / (1 + s)", decimals: 1,
          distractors: ["d / 2", "d * s / (1 + s)", "d / (1 + s * s)", "d / s"],
          figure: (v, f) => {
            const s = f.svg(340, 150), sc = 3, y = 80, x0 = 170 - (v.d * sc) / 2, xL = x0 + v.d * sc;
            s.add(cubuk(f, x0 - 18, xL + 18, y), yukE(f, x0, y, -1, "K", "−" + f.$("q1") + " nC", 11), yukE(f, xL, y, -1, "L", "−" + f.$("q2") + " nC", 11));
            s.add(f.dimH(x0, xL, y + 30, "d = " + f.$("d") + " cm", true, true));
            return s;
          },
          text: X((w) => w("Yatay ve yalıtkan bir çubuğun K ve L uçlarına, aralarındaki uzaklık {d} cm olacak biçimde −{q1} nC ve −{q2} nC'luk iki küçük boncuk yapıştırılmıştır. Çubuğa geçirilmiş, üzerinde sürtünmesiz kayabilen yüklü üçüncü bir boncuk K ile L arasında bir noktada serbest bırakıldığında hareketsiz kalıyor. Bu nokta K'den kaç cm uzaktadır?",
            "Two small beads of −{q1} nC and −{q2} nC are glued to the ends K and L of a horizontal insulating rod, {d} cm apart. A third charged bead threaded on the rod, free to slide without friction, stays at rest when released at a point between K and L. How far from K, in cm, is this point?",
            "An den Enden K und L eines waagerechten isolierenden Stabs sind im Abstand {d} cm zwei kleine Perlen mit −{q1} nC und −{q2} nC befestigt. Eine dritte geladene Perle auf dem Stab, die reibungsfrei gleiten kann, bleibt an einem Punkt zwischen K und L in Ruhe. Wie weit, in cm, ist dieser Punkt von K entfernt?")),
          steps: X((w) => [
            w("Boncuğa etki eden kuvvet F = q·E'dir; hareketsiz kalması için o noktada bileşke alan sıfır olmalıdır (boncuğun yükünden bağımsız): q<sub>K</sub>/x² = q<sub>L</sub>/(d − x)².", "The force on the bead is F = q·E; for it to stay at rest the resultant field there must be zero (whatever its charge): q<sub>K</sub>/x² = q<sub>L</sub>/(d − x)².", "Auf die Perle wirkt F = q·E; damit sie ruht, muss das resultierende Feld dort null sein (unabhängig von ihrer Ladung): q<sub>K</sub>/x² = q<sub>L</sub>/(d − x)²."),
            w("(d − x)/x = √({q2}/{q1}) = {s} → x = {d} / {=1+s} = {=d/(1+s):1} cm.", "(d − x)/x = √({q2}/{q1}) = {s} → x = {d} / {=1+s} = {=d/(1+s):1} cm.", "(d − x)/x = √({q2}/{q1}) = {s} → x = {d} / {=1+s} = {=d/(1+s):1} cm.")]),
        },
        { // k4 Van de Graaff küresi ve küçük yüklü top: uzaklık merkezden ölçülür, soru yüzeyden
          vars: { q: { values: [20, 30, 50] }, s: { values: [2, 3] }, R: { values: [10, 15] }, D: { values: [60, 90, 120] }, Q: "s * s * q" },
          where: [E1("D * s / (1 + s) - R"), ...AYRI(1, "D * s / (1 + s) - R", "D * s / (1 + s)", "D / (1 + s)", "(D - R) * s / (1 + s)", "D / 2 - R")],
          answer: "D * s / (1 + s) - R", decimals: 1,
          distractors: ["D * s / (1 + s)", "D / (1 + s)", "(D - R) * s / (1 + s)", "D / 2 - R"],
          figure: (v, f) => {
            const s = f.svg(340, 200), sc = 1.8, x0 = 80, y = 80, Rp = v.R * sc, xT = x0 + v.D * sc;
            s.add(f.yukluKure(x0, y, Rp, "+", { n: 4, ayak: 60 }), f.text(x0, y - Rp - 12, "+" + f.$("Q") + " nC", { cls: "mut", halo: true }));
            s.add(f.line(xT, y + 8, xT, y + 60, "ln thick"), f.line(xT - 12, y + 60, xT + 12, y + 60), f.yuk(xT, y, 1, { r: 8, size: 11 }), f.text(xT, y - 22, "+" + f.$("q") + " nC", { cls: "mut", halo: true }));
            s.add(f.line(x0, y, x0 - Rp, y, "thin"), f.text(x0 - Rp - 6, y, "R", { cls: "b", a: "end", halo: true }));
            s.add(f.dashed(x0, y + Rp, x0, y + 92), f.dashed(xT, y + 62, xT, y + 92), f.dimH(x0, xT, y + 86, "D = " + f.$("D") + " cm", true, true));
            s.add(f.text(330, 16, "R = " + f.$("R") + " cm", { a: "end", cls: "mut" }));
            return s;
          },
          text: X((w) => w("Yarıçapı R = {R} cm olan bir Van de Graaff küresinin yükü +{Q} nC'tur. Yalıtkan bir ayak üzerindeki +{q} nC yüklü küçük bir top, kürenin merkezinden D = {D} cm uzağa yerleştirilmiştir. Küre ile top arasında bileşke elektrik alanın sıfır olduğu nokta, kürenin yüzeyinden kaç cm uzaktadır? (Kürenin dışındaki alanı, yükü merkezinde toplanmış gibi hesaplanır.)",
            "A Van de Graaff sphere of radius R = {R} cm carries +{Q} nC. A small ball with +{q} nC on an insulating stand is placed D = {D} cm from the centre of the sphere. How far from the surface of the sphere, in cm, is the point between them where the resultant electric field is zero? (Outside the sphere its field is as if its charge were at the centre.)",
            "Eine Van-de-Graaff-Kugel mit Radius R = {R} cm trägt +{Q} nC. Eine kleine Kugel mit +{q} nC auf einem isolierenden Fuß steht D = {D} cm vom Kugelmittelpunkt entfernt. Wie weit, in cm, ist der Punkt zwischen beiden, an dem das resultierende Feld null ist, von der Kugeloberfläche entfernt? (Außerhalb wirkt die Kugel wie eine Ladung im Mittelpunkt.)")),
          steps: X((w) => [
            w("Merkezden x uzaklıkta: k·Q/x² = k·q/(D − x)² → x/(D − x) = √({Q}/{q}) = {s} → x = {D}·{s}/{=1+s} = {=D*s/(1+s):1} cm (merkezden).", "At distance x from the centre: k·Q/x² = k·q/(D − x)² → x/(D − x) = √({Q}/{q}) = {s} → x = {D}·{s}/{=1+s} = {=D*s/(1+s):1} cm (from the centre).", "Im Abstand x vom Mittelpunkt: k·Q/x² = k·q/(D − x)² → x/(D − x) = √({Q}/{q}) = {s} → x = {D}·{s}/{=1+s} = {=D*s/(1+s):1} cm (vom Mittelpunkt)."),
            w("Yüzeyden uzaklık: {=D*s/(1+s):1} − {R} = {=D*s/(1+s)-R:1} cm.", "Distance from the surface: {=D*s/(1+s):1} − {R} = {=D*s/(1+s)-R:1} cm.", "Abstand von der Oberfläche: {=D*s/(1+s):1} − {R} = {=D*s/(1+s)-R:1} cm.")]),
        },
        { // k5 x ekseni: orijinde büyük negatif yük, x = d'de küçük pozitif yük; sıfır noktasının koordinatı
          vars: { q: { values: [2, 3, 5] }, s: { values: [2, 3] }, d: { values: [10, 20, 30, 40] }, Q: "s * s * q" },
          where: AYRI(1, "d * s / (s - 1)", "d / (s - 1)", "d * s / (s + 1)", "d + d / (s * s - 1)", "d * (s + 1) / s"),
          answer: "d * s / (s - 1)", decimals: 1,
          distractors: ["d / (s - 1)", "d * s / (s + 1)", "d + d / (s * s - 1)", "d * (s + 1) / s"],
          figure: (v, f) => {
            const s = f.svg(340, 130), x0 = 70, sc = 2.7, y = 74, xL = x0 + v.d * sc;
            s.add(f.arrow(14, y, 332, y, "ln", 8), f.text(330, y - 16, "x (cm)", { a: "end", cls: "mut" }));
            for (let c = 0; c <= 90; c += 10) s.add(f.line(x0 + c * sc, y - 4, x0 + c * sc, y + 4), f.text(x0 + c * sc, y + 22, String(c), { size: 10, cls: "mut" }));
            s.add(f.yuk(x0, y, -1, { r: 10, yaziCls: "b" }), f.yuk(xL, y, 1, { r: 10, yaziCls: "b" }));
            s.add(f.text(x0 + 6, y - 24, "K  −" + f.$("Q") + " nC", { a: "end", halo: true }), f.text(xL - 6, y - 24, "L  +" + f.$("q") + " nC", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir x ekseni üzerinde, orijinde (x = 0) −{Q} nC'luk K yükü, x = {d} cm'de +{q} nC'luk L yükü sabitlenmiştir. Eksen üzerinde bileşke elektrik alanın sıfır olduğu noktanın koordinatı x kaç cm'dir?",
            "On an x-axis, charge K of −{Q} nC is fixed at the origin (x = 0) and charge L of +{q} nC at x = {d} cm. What is the coordinate x, in cm, of the point on the axis where the resultant electric field is zero?",
            "Auf einer x-Achse ist die Ladung K mit −{Q} nC im Ursprung (x = 0) und die Ladung L mit +{q} nC bei x = {d} cm fixiert. Welche Koordinate x, in cm, hat der Punkt auf der Achse, an dem das resultierende Feld null ist?")),
          steps: X((w) => [
            w("Yükler zıt işaretli: sıfır noktası dışarıda, küçük yük L'nin ötesindedir (x > {d}). L'den uzaklığı y ise k·q/y² = k·Q/(d + y)² → (d + y)/y = √({Q}/{q}) = {s}.", "Unlike charges: the zero point lies outside, beyond the smaller charge L (x > {d}). With y its distance from L: k·q/y² = k·Q/(d + y)² → (d + y)/y = √({Q}/{q}) = {s}.", "Ungleichnamige Ladungen: Der Nullpunkt liegt außerhalb, jenseits der kleineren Ladung L (x > {d}). Mit Abstand y von L: k·q/y² = k·Q/(d + y)² → (d + y)/y = √({Q}/{q}) = {s}."),
            w("y = {d}/{=s-1} = {=d/(s-1):1} cm → x = {d} + {=d/(s-1):1} = {=d*s/(s-1):1} cm.", "y = {d}/{=s-1} = {=d/(s-1):1} cm → x = {d} + {=d/(s-1):1} = {=d*s/(s-1):1} cm.", "y = {d}/{=s-1} = {=d/(s-1):1} cm → x = {d} + {=d/(s-1):1} = {=d*s/(s-1):1} cm.")]),
        },
      ],
    });
  }

  // ---------- Aile "elektrikalan-net-kuvvet" (11 | elektrik alan, kolay): bir yüke etki eden bileşke elektriksel kuvvet ----------
  // F = k·q₁·q₂/r²; μC ve cm ile F = 90·q₁·q₂/r² N.
  {
    const kuv = (a, b, r) => `90 * ${a} * ${b} / (${r} * ${r})`;
    QB.add({
      id: "fiz11-elektrikalan-net-kuvvet-kolay", subject: "fizik", topic: "elektrikalan", grade: 11, level: 1,
      aile: "elektrikalan-net-kuvvet",
      unit: "N",
      scenarios: [
        { // k1 doğru üzerinde üç yük; ortadaki yüke iki kuvvet aynı yönde
          vars: { q1: { values: [1, 2, 3, 4] }, q2: { values: [1, 2] }, q3: { values: [2, 3, 4] }, r1: { values: [10, 20, 30] }, r2: { values: [10, 20, 30] }, F1: kuv("q1", "q2", "r1"), F2: kuv("q2", "q3", "r2") },
          where: [E1("F1 + F2"), "F1 + F2 <= 12", ...AYRI(1, "F1 + F2", "abs(F1 - F2)", "F1", "F2", kuv("q2", "(q1 + q3)", "(r1 + r2)"))],
          answer: "F1 + F2", decimals: 1,
          distractors: ["abs(F1 - F2)", "F1", "F2", kuv("q2", "(q1 + q3)", "(r1 + r2)")],
          figure: (v, f) => {
            const s = f.svg(340, 170), sc = 4, y = 64, x0 = 170 - ((v.r1 + v.r2) * sc) / 2, xL = x0 + v.r1 * sc, xM = xL + v.r2 * sc;
            s.add(f.line(16, y, 324, y, "thin"), yukE(f, x0, y, 1, "K", "+" + f.$("q1") + " μC"), yukE(f, xM, y, -1, "M", "−" + f.$("q3") + " μC"));
            s.add(f.yuk(xL, y, 1, { r: 12, yaziCls: "b" }), f.text(xL, y + 26, "L", { cls: "b", halo: true }), f.text(xL, y + 42, "+" + f.$("q2") + " μC", { cls: "mut", halo: true }));
            s.add(f.dimH(x0, xL, y + 70, f.$("r1") + " cm", true, true), f.dimH(xL, xM, y + 70, f.$("r2") + " cm", true, true));
            return s;
          },
          text: X((w) => w("Havada bir doğru üzerindeki K, L ve M noktalarına sırasıyla +{q1} μC, +{q2} μC ve −{q3} μC'luk noktasal yükler sabitlenmiştir. K–L arası {r1} cm, L–M arası {r2} cm'dir. L yüküne etki eden bileşke elektriksel kuvvetin büyüklüğü kaç N'dur? ({K9})",
            "Point charges of +{q1} μC, +{q2} μC and −{q3} μC are fixed in air at points K, L and M on a line. K–L is {r1} cm and L–M is {r2} cm. What is the magnitude of the resultant electric force on charge L, in N? ({K9})",
            "In Luft sind an den Punkten K, L und M einer Geraden die Punktladungen +{q1} μC, +{q2} μC und −{q3} μC fixiert. K–L beträgt {r1} cm, L–M {r2} cm. Wie groß ist die resultierende elektrische Kraft auf L, in N? ({K9})").replace("{K9}", K9)),
          steps: X((w) => [
            w("K, L'yi iter (M'ye doğru): F<sub>K</sub> = 9·10<sup>9</sup>·{q1}·10<sup>−6</sup>·{q2}·10<sup>−6</sup>/({=r1/100:2})² = {F1:2} N. M, L'yi çeker (yine M'ye doğru): F<sub>M</sub> = {F2:2} N.", "K repels L (towards M): F<sub>K</sub> = 9·10<sup>9</sup>·{q1}·10<sup>−6</sup>·{q2}·10<sup>−6</sup>/({=r1/100:2})² = {F1:2} N. M attracts L (also towards M): F<sub>M</sub> = {F2:2} N.", "K stößt L ab (Richtung M): F<sub>K</sub> = 9·10<sup>9</sup>·{q1}·10<sup>−6</sup>·{q2}·10<sup>−6</sup>/({=r1/100:2})² = {F1:2} N. M zieht L an (ebenfalls Richtung M): F<sub>M</sub> = {F2:2} N."),
            w("Aynı yönlü kuvvetler toplanır: F = {F1:2} + {F2:2} = {=F1+F2:1} N.", "Forces in the same direction add: F = {F1:2} + {F2:2} = {=F1+F2:1} N.", "Gleichgerichtete Kräfte addieren sich: F = {F1:2} + {F2:2} = {=F1+F2:1} N.")]),
        },
        { // k2 yalıtkan ayaklı iki küre ve uçtaki top: kuvvetler zıt yönlü
          vars: { q1: { values: [2, 3, 4] }, q2: { values: [2, 3, 4] }, q3: { values: [1, 2] }, a: { values: [10, 20] }, b: { values: [10, 20] }, FK: kuv("q1", "q3", "(a + b)"), FL: kuv("q2", "q3", "b") },
          where: ["FL - FK >= 0.3", E1("FL - FK"), ...AYRI(1, "FL - FK", "FL + FK", "FL", "FK", kuv("q3", "(q1 + q2)", "b"))],
          answer: "FL - FK", decimals: 1,
          distractors: ["FL + FK", "FL", "FK", kuv("q3", "(q1 + q2)", "b")],
          figure: (v, f) => {
            const s = f.svg(340, 196), sc = 5, y = 70, x0 = 170 - ((v.a + v.b) * sc) / 2, xL = x0 + v.a * sc, xM = xL + v.b * sc;
            const kure = (x, q, ad, yz) => f.yukluKure(x, y, 13, q, { n: 4, ayak: 50 }) + f.text(x, y - 40, ad, { cls: "b", halo: true }) + f.text(x, y - 24, yz, { cls: "mut", halo: true });
            s.add(kure(x0, "+", "K", "+" + f.$("q1") + " μC"), kure(xL, "−", "L", "−" + f.$("q2") + " μC"), kure(xM, "+", "M", "+" + f.$("q3") + " μC"));
            s.add(f.dimH(x0, xL, y + 84, f.$("a") + " cm", true, true), f.dimH(xL, xM, y + 84, f.$("b") + " cm", true, true));
            return s;
          },
          text: X((w) => w("Yalıtkan ayaklı üç küçük küre bir doğru üzerinde şekildeki gibi durmaktadır: K'nin yükü +{q1} μC, L'nin −{q2} μC, M'nin +{q3} μC'tur. Merkezler arası K–L {a} cm, L–M {b} cm'dir. M küresine K ve L'nin uyguladığı bileşke elektriksel kuvvetin büyüklüğü kaç N'dur? (Küreler noktasal yük gibidir; {K9})",
            "Three small spheres on insulating stands stand on a line as shown: K carries +{q1} μC, L −{q2} μC and M +{q3} μC. Centre distances are K–L {a} cm and L–M {b} cm. What is the magnitude of the resultant electric force exerted on M by K and L, in N? (Point charges; {K9})",
            "Drei kleine Kugeln auf isolierenden Füßen stehen wie gezeigt auf einer Geraden: K trägt +{q1} μC, L −{q2} μC, M +{q3} μC. Mittelpunktsabstände: K–L {a} cm, L–M {b} cm. Wie groß ist die resultierende elektrische Kraft von K und L auf M, in N? (Punktladungen; {K9})").replace("{K9}", K9)),
          steps: X((w) => [
            w("L, M'yi kendine çeker: F<sub>L</sub> = 90·{q2}·{q3}/{b}² = {FL:2} N. K, M'yi ({=a+b} cm'den) iter: F<sub>K</sub> = 90·{q1}·{q3}/{=a+b}² = {FK:2} N.", "L attracts M: F<sub>L</sub> = 90·{q2}·{q3}/{b}² = {FL:2} N. K repels M (from {=a+b} cm): F<sub>K</sub> = 90·{q1}·{q3}/{=a+b}² = {FK:2} N.", "L zieht M an: F<sub>L</sub> = 90·{q2}·{q3}/{b}² = {FL:2} N. K stößt M ab (aus {=a+b} cm): F<sub>K</sub> = 90·{q1}·{q3}/{=a+b}² = {FK:2} N."),
            w("Kuvvetler zıt yönlü: F = {FL:2} − {FK:2} = {=FL-FK:1} N (L'ye doğru).", "The forces are opposite: F = {FL:2} − {FK:2} = {=FL-FK:1} N (towards L).", "Die Kräfte sind entgegengesetzt: F = {FL:2} − {FK:2} = {=FL-FK:1} N (Richtung L).")]),
        },
        { // k3 dik açının köşesindeki yüke iki dik kuvvet
          vars: { q0: { values: [1, 2] }, qK: { values: [3, 6] }, qL: { values: [4, 8] }, a: { values: [10, 20, 30] }, b: { values: [10, 20, 30] }, FK: kuv("q0", "qK", "a"), FL: kuv("q0", "qL", "b") },
          where: [E1("sqrt(FK * FK + FL * FL)"), "sqrt(FK * FK + FL * FL) <= 15", ...AYRI(1, "sqrt(FK * FK + FL * FL)", "FK + FL", "abs(FL - FK)", "(FK + FL) / 2", "max(FK, FL)")],
          answer: "sqrt(FK * FK + FL * FL)", decimals: 1,
          distractors: ["FK + FL", "abs(FL - FK)", "(FK + FL) / 2", "max(FK, FL)"],
          figure: (v, f) => {
            const s = f.svg(340, 226), sc = 5.5, xP = 100, yP = 196, yK = yP - v.a * sc, xL = xP + v.b * sc;
            s.add(f.line(xP, yP, xP, yK, "thin"), f.line(xP, yP, xL, yP, "thin"));
            s.add(f.yuk(xP, yP, 1, { r: 11, yaziCls: "b" }), f.text(xP - 18, yP, "P  +" + f.$("q0") + " μC", { a: "end", halo: true }));
            s.add(f.yuk(xP, yK, 1, { r: 11, yaziCls: "b" }), f.text(xP + 18, yK, "K  +" + f.$("qK") + " μC", { a: "start", halo: true }));
            s.add(f.yuk(xL, yP, 1, { r: 11, yaziCls: "b" }), f.text(xL + 18, yP, "L  +" + f.$("qL") + " μC", { a: "start", halo: true }));
            s.add(f.text(xP - 8, (yP + yK) / 2, f.$("a") + " cm", { a: "end", cls: "mut", halo: true }), f.text((xP + xL) / 2, yP + 18, f.$("b") + " cm", { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Havada, birbirine dik iki doğrunun kesiştiği P noktasında +{q0} μC'luk bir yük vardır. P'nin {a} cm yukarısındaki K noktasında +{qK} μC, P'nin {b} cm sağındaki L noktasında +{qL} μC'luk noktasal yükler sabitlenmiştir. P'deki yüke etki eden bileşke elektriksel kuvvetin büyüklüğü kaç N'dur? ({K9})",
            "In air, a charge of +{q0} μC sits at P, where two perpendicular lines cross. Point charges of +{qK} μC at K, {a} cm above P, and +{qL} μC at L, {b} cm to the right of P, are fixed. What is the magnitude of the resultant electric force on the charge at P, in N? ({K9})",
            "In Luft befindet sich im Schnittpunkt P zweier senkrechter Geraden eine Ladung von +{q0} μC. Bei K, {a} cm über P, ist +{qK} μC und bei L, {b} cm rechts von P, +{qL} μC fixiert. Wie groß ist die resultierende elektrische Kraft auf die Ladung in P, in N? ({K9})").replace("{K9}", K9)),
          steps: X((w) => [
            w("K, P'yi aşağı iter: F<sub>K</sub> = 90·{q0}·{qK}/{a}² = {FK:2} N; L, P'yi sola iter: F<sub>L</sub> = 90·{q0}·{qL}/{b}² = {FL:2} N.", "K pushes P downwards: F<sub>K</sub> = 90·{q0}·{qK}/{a}² = {FK:2} N; L pushes P to the left: F<sub>L</sub> = 90·{q0}·{qL}/{b}² = {FL:2} N.", "K drückt P nach unten: F<sub>K</sub> = 90·{q0}·{qK}/{a}² = {FK:2} N; L drückt P nach links: F<sub>L</sub> = 90·{q0}·{qL}/{b}² = {FL:2} N."),
            w("Kuvvetler dik: F = √({FK:2}² + {FL:2}²) = {=sqrt(FK*FK+FL*FL):1} N.", "The forces are perpendicular: F = √({FK:2}² + {FL:2}²) = {=sqrt(FK*FK+FL*FL):1} N.", "Die Kräfte stehen senkrecht: F = √({FK:2}² + {FL:2}²) = {=sqrt(FK*FK+FL*FL):1} N.")]),
        },
        { // k4 eşkenar üçgen: tepedeki yüke biri itici biri çekici eşit kuvvetler (aralarında 120°)
          vars: { q: { values: [1, 2, 3] }, a: { values: [10, 20, 30] }, F: kuv("q", "q", "a") },
          where: [E1("F"), "F >= 0.3", ...AYRI(1, "F", "2 * F", "F * sqrt(3)", "F / 2", "F * sqrt(2)")],
          answer: "F", decimals: 1,
          distractors: ["2 * F", "F * sqrt(3)", "F / 2", "F * sqrt(2)"],
          figure: (v, f) => {
            const s = f.svg(340, 196), sc = 4, a = v.a * sc, xA = 170, yB = 150, yA = yB - (a * Math.sqrt(3)) / 2, xB = 170 - a / 2, xC = 170 + a / 2;
            s.add(f.polyline([[xB, yB], [xA, yA], [xC, yB], [xB, yB]], "thin"));
            s.add(f.yuk(xA, yA, 1, { r: 11, yaziCls: "b" }), f.text(xA + 18, yA - 6, "K  +" + f.$("q") + " μC", { a: "start", halo: true }));
            s.add(f.yuk(xB, yB, 1, { r: 11, yaziCls: "b" }), f.text(xB - 16, yB + 18, "L  +" + f.$("q") + " μC", { a: "end", halo: true }));
            s.add(f.yuk(xC, yB, -1, { r: 11, yaziCls: "b" }), f.text(xC + 16, yB + 18, "M  −" + f.$("q") + " μC", { a: "start", halo: true }));
            s.add(f.text(170, yB + 18, "a = " + f.$("a") + " cm", { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Kenar uzunluğu a = {a} cm olan bir eşkenar üçgenin K, L ve M köşelerine sırasıyla +{q} μC, +{q} μC ve −{q} μC'luk noktasal yükler sabitlenmiştir. K'deki yüke etki eden bileşke elektriksel kuvvetin büyüklüğü kaç N'dur? ({K9})",
            "Point charges of +{q} μC, +{q} μC and −{q} μC are fixed at the corners K, L and M of an equilateral triangle of side a = {a} cm. What is the magnitude of the resultant electric force on the charge at K, in N? ({K9})",
            "An den Ecken K, L und M eines gleichseitigen Dreiecks mit Seitenlänge a = {a} cm sind die Punktladungen +{q} μC, +{q} μC und −{q} μC fixiert. Wie groß ist die resultierende elektrische Kraft auf die Ladung in K, in N? ({K9})").replace("{K9}", K9)),
          steps: X((w) => [
            w("Uzaklıklar ve yük büyüklükleri eşit: F<sub>L</sub> = F<sub>M</sub> = 90·{q}·{q}/{a}² = {F:2} N. L itiyor (L'den uzağa), M çekiyor (M'ye doğru); bu iki kuvvet arasındaki açı 120°'dir.", "Equal distances and charges: F<sub>L</sub> = F<sub>M</sub> = 90·{q}·{q}/{a}² = {F:2} N. L repels (away from L), M attracts (towards M); the angle between them is 120°.", "Gleiche Abstände und Ladungen: F<sub>L</sub> = F<sub>M</sub> = 90·{q}·{q}/{a}² = {F:2} N. L stößt ab, M zieht an; der Winkel zwischen beiden Kräften ist 120°."),
            w("Aralarında 120° olan eşit iki kuvvetin bileşkesi birinin büyüklüğüne eşittir: F = {F:1} N (LM kenarına paralel).", "Two equal forces at 120° have a resultant equal to one of them: F = {F:1} N (parallel to side LM).", "Zwei gleiche Kräfte unter 120° ergeben eine Resultierende vom Betrag einer Kraft: F = {F:1} N (parallel zu LM).")]),
        },
        { // k5 yalıtkan çubuktaki boncuk: uçlardaki iki pozitif boncuk ters yönde iter
          vars: { q1: { values: [2, 4, 6] }, q2: { values: [1, 2] }, q3: { values: [1, 3, 5] }, r1: { values: [10, 15, 20] }, r2: { values: [10, 15, 20, 30] }, FK: kuv("q1", "q2", "r1"), FM: kuv("q3", "q2", "r2") },
          where: ["abs(FK - FM) >= 0.3", E1("abs(FK - FM)"), ...AYRI(1, "abs(FK - FM)", "FK + FM", "FK", "FM", kuv("q2", "(q1 + q3)", "(r1 + r2)"))],
          answer: "abs(FK - FM)", decimals: 1,
          distractors: ["FK + FM", "FK", "FM", kuv("q2", "(q1 + q3)", "(r1 + r2)")],
          figure: (v, f) => {
            const s = f.svg(340, 150), sc = 5, y = 80, x0 = 170 - ((v.r1 + v.r2) * sc) / 2, xL = x0 + v.r1 * sc, xM = xL + v.r2 * sc;
            s.add(cubuk(f, x0 - 18, xM + 18, y), yukE(f, x0, y, 1, "K", "+" + f.$("q1") + " μC", 10), yukE(f, xL, y, 1, "L", "+" + f.$("q2") + " μC", 10), yukE(f, xM, y, 1, "M", "+" + f.$("q3") + " μC", 10));
            s.add(f.dimH(x0, xL, y + 28, f.$("r1") + " cm", true, true), f.dimH(xL, xM, y + 28, f.$("r2") + " cm", true, true));
            return s;
          },
          text: X((w) => w("Yatay, yalıtkan bir çubuğun uçlarına +{q1} μC'luk K ve +{q3} μC'luk M boncukları yapıştırılmıştır. Çubuğa geçirilmiş +{q2} μC'luk L boncuğu K'den {r1} cm, M'den {r2} cm uzakta tutulmaktadır. Serbest bırakıldığı anda L boncuğuna etki eden bileşke elektriksel kuvvetin büyüklüğü kaç N'dur? ({K9})",
            "Beads K (+{q1} μC) and M (+{q3} μC) are glued to the ends of a horizontal insulating rod. Bead L (+{q2} μC), threaded on the rod, is held {r1} cm from K and {r2} cm from M. At the moment it is released, what is the magnitude of the resultant electric force on L, in N? ({K9})",
            "An den Enden eines waagerechten isolierenden Stabs sind die Perlen K (+{q1} μC) und M (+{q3} μC) befestigt. Die Perle L (+{q2} μC) auf dem Stab wird {r1} cm von K und {r2} cm von M entfernt gehalten. Wie groß ist die resultierende elektrische Kraft auf L im Moment des Loslassens, in N? ({K9})").replace("{K9}", K9)),
          steps: X((w) => [
            w("K, L'yi M'ye doğru iter: F<sub>K</sub> = 90·{q1}·{q2}/{r1}² = {FK:2} N; M, L'yi K'ye doğru iter: F<sub>M</sub> = 90·{q3}·{q2}/{r2}² = {FM:2} N.", "K pushes L towards M: F<sub>K</sub> = 90·{q1}·{q2}/{r1}² = {FK:2} N; M pushes L towards K: F<sub>M</sub> = 90·{q3}·{q2}/{r2}² = {FM:2} N.", "K drückt L Richtung M: F<sub>K</sub> = 90·{q1}·{q2}/{r1}² = {FK:2} N; M drückt L Richtung K: F<sub>M</sub> = 90·{q3}·{q2}/{r2}² = {FM:2} N."),
            w("Zıt yönlü kuvvetlerin farkı: F = {=max(FK,FM):2} − {=min(FK,FM):2} = {=abs(FK-FM):1} N.", "Opposite forces subtract: F = {=max(FK,FM):2} − {=min(FK,FM):2} = {=abs(FK-FM):1} N.", "Entgegengesetzte Kräfte subtrahieren sich: F = {=max(FK,FM):2} − {=min(FK,FM):2} = {=abs(FK-FM):1} N.")]),
        },
      ],
    });
  }

  // ---------- Aile "elektrikalan-karsilikli-ivme" (11 | elektrik alan, kolay): iki yük birbirine eşit büyüklükte kuvvet uygular ----------
  {
    const ok = (f, x1, y1, x2, y2, et, ust) => f.arrow(x1, y1, x2, y2, "ln", 8) + f.text((x1 + x2) / 2, y1 + (ust ? -14 : 16), et, { halo: true });
    QB.add({
      id: "fiz11-elektrikalan-karsilikli-ivme-kolay", subject: "fizik", topic: "elektrikalan", grade: 11, level: 1,
      aile: "elektrikalan-karsilikli-ivme",
      unit: "m/s²",
      scenarios: [
        { // k1 sürtünmesiz yalıtkan yüzeyde birbirini iten iki bilye; K'nin ivmesinden L'ninki
          vars: { mK: { values: [10, 20, 30] }, mL: { values: [20, 40, 60] }, aK: { values: [2, 3, 4, 6] }, qK: { values: [2, 4] }, qL: { values: [1, 3] } },
          where: ["mK != mL", "abs(100 * aK * mK / mL - round(100 * aK * mK / mL)) < 0.000001", ...AYRI(2, "aK * mK / mL", "aK", "aK * mL / mK", "aK * qL / qK", "aK * qL * mK / (qK * mL)")],
          answer: "aK * mK / mL", decimals: 2,
          distractors: ["aK", "aK * mL / mK", "aK * qL / qK", "aK * qL * mK / (qK * mL)"],
          figure: (v, f) => {
            const s = f.svg(340, 150), y = 86, rK = 8 + v.mK / 5, rL = 8 + v.mL / 5, xK = 120, xL = 220;
            s.add(f.ground(20, 320, y + 22), f.circle(xK, y + 22 - rK, rK), f.text(xK, y + 22 - rK, "+", { cls: "b" }), f.circle(xL, y + 22 - rL, rL), f.text(xL, y + 22 - rL, "+", { cls: "b" }));
            s.add(f.text(xK, y + 52, "K: " + f.$("mK") + " g, +" + f.$("qK") + " μC", { halo: true }), f.text(xL + 34, y + 52, "L: " + f.$("mL") + " g, +" + f.$("qL") + " μC", { halo: true }));
            s.add(ok(f, xK - rK - 6, y + 22 - rK, xK - rK - 62, y + 22 - rK, "a_K = " + f.$("aK") + " m/s²", true));
            return s;
          },
          text: X((w) => w("Sürtünmesiz ve yalıtkan yatay bir yüzeyde, kütlesi {mK} g ve yükü +{qK} μC olan K bilyesi ile kütlesi {mL} g ve yükü +{qL} μC olan L bilyesi tutulmaktadır. Bilyeler aynı anda serbest bırakıldığında K'nin ivmesinin büyüklüğü {aK} m/s² oluyor. Bu anda L'nin ivmesinin büyüklüğü kaç m/s²'dir?",
            "On a frictionless insulating horizontal surface, ball K (mass {mK} g, charge +{qK} μC) and ball L (mass {mL} g, charge +{qL} μC) are held. When both are released at the same moment, K's acceleration is {aK} m/s². What is the magnitude of L's acceleration at that moment, in m/s²?",
            "Auf einer reibungsfreien, isolierenden waagerechten Fläche werden die Kugel K (Masse {mK} g, Ladung +{qK} μC) und die Kugel L (Masse {mL} g, Ladung +{qL} μC) festgehalten. Beim gleichzeitigen Loslassen beträgt die Beschleunigung von K {aK} m/s². Wie groß ist die Beschleunigung von L in diesem Moment, in m/s²?")),
          steps: X((w) => [
            w("Etki–tepki: yükler farklı olsa da K'nin L'ye ve L'nin K'ye uyguladığı elektriksel kuvvetler eşit büyüklüktedir: F = m<sub>K</sub>·a<sub>K</sub> = {=mK/1000:3} · {aK} = {=mK*aK/1000:3} N.", "Action–reaction: even with different charges, the forces K and L exert on each other are equal in size: F = m<sub>K</sub>·a<sub>K</sub> = {=mK/1000:3} · {aK} = {=mK*aK/1000:3} N.", "Actio–reactio: auch bei verschiedenen Ladungen sind die Kräfte gleich groß: F = m<sub>K</sub>·a<sub>K</sub> = {=mK/1000:3} · {aK} = {=mK*aK/1000:3} N."),
            w("a<sub>L</sub> = F / m<sub>L</sub> = {=mK*aK/1000:3} / {=mL/1000:3} = {=aK*mK/mL:2} m/s².", "a<sub>L</sub> = F / m<sub>L</sub> = {=mK*aK/1000:3} / {=mL/1000:3} = {=aK*mK/mL:2} m/s².", "a<sub>L</sub> = F / m<sub>L</sub> = {=mK*aK/1000:3} / {=mL/1000:3} = {=aK*mK/mL:2} m/s².")]),
        },
        { // k2 hava masasında birbirini çeken iki disk; K'ye etki eden kuvvetten L'nin ivmesi
          vars: { F: { values: [30, 60, 90, 120] }, mK: { values: [100, 200] }, mL: { values: [60, 80, 120, 150] } },
          where: ["mK != mL", "abs(100 * F / mL - round(100 * F / mL)) < 0.000001", ...AYRI(2, "F / mL", "F / mK", "F / (mK + mL)", "2 * F / mL", "F * mK / (mL * mL)")],
          answer: "F / mL", decimals: 2,
          distractors: ["F / mK", "F / (mK + mL)", "2 * F / mL", "F * mK / (mL * mL)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), xK = 100, xL = 256, y = 82, rK = 14 + v.mK / 20, rL = 14 + v.mL / 20;
            s.add(f.rect(20, 20, 300, 124, "ghost", 8), f.text(30, 34, FC(f, "hava masası (üstten)", "air table (top view)", "Lufttisch (Draufsicht)"), { a: "start", cls: "mut", size: 11 }));
            s.add(f.circle(xK, y, rK), f.text(xK, y, "+", { cls: "b" }), f.circle(xL, y, rL), f.text(xL, y, "−", { cls: "b" }));
            s.add(f.text(xK, y + rK + 14, "K: " + f.$("mK") + " g", { halo: true }), f.text(xL, y + rL + 14, "L: " + f.$("mL") + " g", { halo: true }));
            s.add(ok(f, xK + rK + 6, y, xK + rK + 80, y, "F = " + f.$("F") + " mN", true));
            return s;
          },
          text: X((w) => w("Yatay bir hava masasında, kütlesi {mK} g olan pozitif yüklü K diski ile kütlesi {mL} g olan negatif yüklü L diski birbirini çekmektedir. Belli bir anda L'nin K'ye uyguladığı elektriksel kuvvetin büyüklüğü {F} mN'dur. Bu anda L diskinin ivmesinin büyüklüğü kaç m/s²'dir? (Sürtünme yoktur.)",
            "On a horizontal air table, positively charged puck K of mass {mK} g and negatively charged puck L of mass {mL} g attract each other. At a certain moment the electric force exerted by L on K is {F} mN. What is the magnitude of puck L's acceleration at that moment, in m/s²? (No friction.)",
            "Auf einem waagerechten Lufttisch ziehen sich der positiv geladene Puck K ({mK} g) und der negativ geladene Puck L ({mL} g) an. In einem Moment übt L auf K eine elektrische Kraft von {F} mN aus. Wie groß ist die Beschleunigung von L in diesem Moment, in m/s²? (Keine Reibung.)")),
          steps: X((w) => [
            w("K de L'ye aynı büyüklükte ({F} mN = {=F/1000:3} N), zıt yönde kuvvet uygular.", "K exerts a force of the same size ({F} mN = {=F/1000:3} N) on L, in the opposite direction.", "K übt auf L eine gleich große Kraft ({F} mN = {=F/1000:3} N) in Gegenrichtung aus."),
            w("a<sub>L</sub> = F / m<sub>L</sub> = {=F/1000:3} / {=mL/1000:3} = {=F/mL:2} m/s².", "a<sub>L</sub> = F / m<sub>L</sub> = {=F/1000:3} / {=mL/1000:3} = {=F/mL:2} m/s².", "a<sub>L</sub> = F / m<sub>L</sub> = {=F/1000:3} / {=mL/1000:3} = {=F/mL:2} m/s².")]),
        },
        { // k3 vakumda proton ve alfa parçacığı (yük 2e, kütle ≈ 4 proton kütlesi)
          vars: { ap: { values: [4, 8, 12, 16, 20] } },
          answer: "ap / 4", decimals: 0, unit: "×10¹⁰ m/s²",
          distractors: ["ap / 2", "ap", "2 * ap", "4 * ap"],
          figure: (v, f) => {
            const s = f.svg(340, 130), y = 64, xp = 160, xa = 260;
            s.add(f.circle(xp, y, 7), f.text(xp, y - 18, "p", { cls: "b", halo: true }), f.circle(xa, y, 13), f.text(xa, y - 24, "α", { cls: "b", halo: true }));
            s.add(f.arrow(xp - 14, y, xp - 84, y, "ln", 8), f.text(xp - 60, y + 24, "a_p = " + f.$("ap") + "·10¹⁰ m/s²", { halo: true }));
            s.add(f.text(320, 18, FC(f, "vakum", "vacuum", "Vakuum"), { a: "end", cls: "mut" }));
            return s;
          },
          text: X((w) => w("Vakumda birbirine yakın tutulan bir proton ile bir alfa parçacığı aynı anda serbest bırakılıyor. Alfa parçacığının yükü protonunkinin 2 katı, kütlesi ise yaklaşık 4 katıdır. Bırakıldıkları anda protonun ivmesi {ap}·10<sup>10</sup> m/s² olduğuna göre alfa parçacığının ivmesi kaç ×10<sup>10</sup> m/s²'dir? (Yalnız aralarındaki elektriksel kuvvet etkilidir.)",
            "A proton and an alpha particle held close together in vacuum are released at the same moment. The alpha particle has twice the charge and about 4 times the mass of the proton. If the proton's acceleration at release is {ap}·10<sup>10</sup> m/s², what is the alpha particle's acceleration, in ×10<sup>10</sup> m/s²? (Only their mutual electric force acts.)",
            "Ein Proton und ein Alphateilchen werden im Vakuum nahe beieinander gleichzeitig losgelassen. Das Alphateilchen hat die doppelte Ladung und etwa die 4-fache Masse des Protons. Beträgt die Beschleunigung des Protons beim Loslassen {ap}·10<sup>10</sup> m/s², wie groß ist die des Alphateilchens, in ×10<sup>10</sup> m/s²? (Nur die gegenseitige elektrische Kraft wirkt.)")),
          steps: X((w) => [
            w("Alfanın yükü büyük olsa da ikisine etki eden elektriksel kuvvetler eşit büyüklüktedir (etki–tepki): m<sub>p</sub>·a<sub>p</sub> = m<sub>α</sub>·a<sub>α</sub>.", "Although the alpha's charge is larger, the electric forces on the two are equal in size (action–reaction): m<sub>p</sub>·a<sub>p</sub> = m<sub>α</sub>·a<sub>α</sub>.", "Obwohl die Alphaladung größer ist, sind die Kräfte gleich groß (actio–reactio): m<sub>p</sub>·a<sub>p</sub> = m<sub>α</sub>·a<sub>α</sub>."),
            w("a<sub>α</sub> = a<sub>p</sub> · m<sub>p</sub>/m<sub>α</sub> = {ap}/4 = {=ap/4}·10<sup>10</sup> m/s².", "a<sub>α</sub> = a<sub>p</sub> · m<sub>p</sub>/m<sub>α</sub> = {ap}/4 = {=ap/4}·10<sup>10</sup> m/s².", "a<sub>α</sub> = a<sub>p</sub> · m<sub>p</sub>/m<sub>α</sub> = {ap}/4 = {=ap/4}·10<sup>10</sup> m/s².")]),
        },
        { // k4 hava rayında iki yüklü kızak: ölçülen ivmelerden bilinmeyen kütle
          vars: { mK: { values: [100, 150, 200, 300] }, aK: { values: [0.6, 0.9, 1.2] }, aL: { values: [0.3, 0.4, 0.6] } },
          where: ["aK != aL", "abs(mK * aK / aL - round(mK * aK / aL)) < 0.000001", "mK * aK / aL <= 900", ...AYRI(0, "mK * aK / aL", "mK * aL / aK", "mK", "mK * aK / aL / 2", "mK * (aK + aL) / aL")],
          answer: "mK * aK / aL", decimals: 0, unit: "g",
          distractors: ["mK * aL / aK", "mK", "mK * aK / aL / 2", "mK * (aK + aL) / aL"],
          figure: (v, f) => {
            const s = f.svg(340, 196), yr = 100, xK = 110, xL = 230;
            s.add(f.rect(20, yr, 300, 12, "thead", 2), f.line(20, yr + 30, 320, yr + 30), f.line(40, yr + 12, 40, yr + 30), f.line(300, yr + 12, 300, yr + 30));
            const kizak = (x, q, ad) => f.rect(x - 24, yr - 18, 48, 18, "obj", 3) + f.yuk(x, yr - 30, q, { r: 9, size: 11 }) + f.text(x, yr - 54, ad, { cls: "b", halo: true });
            s.add(kizak(xK, "+", "K"), kizak(xL, "−", "L"), f.arrow(xK + 28, yr - 9, xK + 54, yr - 9, "ln", 8), f.arrow(xL - 28, yr - 9, xL - 54, yr - 9, "ln", 8));
            s.add(f.text(20, yr + 50, "K:  m_K = " + f.$("mK") + " g,  a_K = " + f.$("aK") + " m/s²", { a: "start", halo: true }), f.text(20, yr + 72, "L:  m_L = ?,  a_L = " + f.$("aL") + " m/s²", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Sürtünmesiz bir hava rayı üzerindeki, pozitif yüklü K kızağı ile negatif yüklü L kızağı tutulmaktadır. Kızaklar serbest bırakıldığı anda birbirine doğru hareket etmeye başlıyor; ivmeleri K için {aK} m/s², L için {aL} m/s² ölçülüyor. K'nin kütlesi {mK} g olduğuna göre L'nin kütlesi kaç g'dır?",
            "Positively charged glider K and negatively charged glider L are held on a frictionless air track. When released they start moving towards each other; their accelerations are measured as {aK} m/s² for K and {aL} m/s² for L. If K's mass is {mK} g, what is L's mass, in g?",
            "Auf einer reibungsfreien Luftkissenbahn werden der positiv geladene Gleiter K und der negativ geladene Gleiter L festgehalten. Losgelassen bewegen sie sich aufeinander zu; gemessen werden {aK} m/s² für K und {aL} m/s² für L. K hat die Masse {mK} g. Wie groß ist die Masse von L, in g?")),
          steps: X((w) => [
            w("Kızaklar birbirine eşit büyüklükte kuvvet uygular: m<sub>K</sub>·a<sub>K</sub> = m<sub>L</sub>·a<sub>L</sub>.", "The gliders exert forces of equal size on each other: m<sub>K</sub>·a<sub>K</sub> = m<sub>L</sub>·a<sub>L</sub>.", "Die Gleiter üben gleich große Kräfte aufeinander aus: m<sub>K</sub>·a<sub>K</sub> = m<sub>L</sub>·a<sub>L</sub>."),
            w("m<sub>L</sub> = {mK} · {aK} / {aL} = {=mK*aK/aL} g.", "m<sub>L</sub> = {mK} · {aK} / {aL} = {=mK*aK/aL} g.", "m<sub>L</sub> = {mK} · {aK} / {aL} = {=mK*aK/aL} g.")]),
        },
        { // k5 K tutucuda sabit; L sürtünmesiz masada ivmeleniyor → tutucunun K'ye uyguladığı kuvvet
          vars: { mL: { values: [20, 40, 50, 80] }, aL: { values: [1.5, 2, 2.5, 3] }, qK: { values: [2, 4] }, qL: { values: [1, 3] } },
          where: AYRI(1, "mL * aL", "mL * aL / 2", "mL * aL * qK / qL", "mL * 10", "2 * mL * aL"),
          answer: "mL * aL", decimals: 1, unit: "mN",
          distractors: ["mL * aL / 2", "mL * aL * qK / qL", "mL * 10", "2 * mL * aL"],
          figure: (v, f) => {
            const s = f.svg(340, 180), yt = 130, xK = 90, xL = 210, yb = yt - 10;
            s.add(f.ground(20, 320, yt), f.rect(40, yt - 100, 10, 100, "thead"), f.line(50, yt - 62, xK - 10, yt - 62, "ln thick"), f.line(xK - 10, yt - 62, xK - 10, yb + 0, "ln thick"));
            s.add(f.yuk(xK, yb, 1, { r: 10, yaziCls: "b" }), f.text(xK, yb - 26, "K  +" + f.$("qK") + " μC", { halo: true, a: "start" }));
            s.add(f.yuk(xL, yb, 1, { r: 10, yaziCls: "b" }), f.text(xL, yb - 54, "L  +" + f.$("qL") + " μC, " + f.$("mL") + " g", { halo: true }));
            s.add(ok(f, xL + 14, yb - 22, xL + 62, yb - 22, "a_L = " + f.$("aL") + " m/s²", true));
            s.add(f.text(45, yt + 22, FC(f, "yalıtkan tutucu", "insulating clamp", "isolierende Halterung"), { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("+{qK} μC yüklü K küresi yalıtkan bir tutucuyla yerinde sabit tutulmaktadır. Sürtünmesiz yatay masadaki +{qL} μC yüklü, {mL} g kütleli L küresi serbest bırakıldığı anda K'den uzaklaşacak şekilde {aL} m/s² ivmeyle harekete başlıyor. Bu anda tutucunun K'yi yerinde tutmak için ona uyguladığı yatay kuvvetin büyüklüğü kaç mN'dur?",
            "Sphere K, charged +{qK} μC, is held fixed by an insulating clamp. Sphere L, charged +{qL} μC with mass {mL} g, on a frictionless horizontal table, starts moving away from K with acceleration {aL} m/s² when released. At that moment, what is the magnitude of the horizontal force the clamp exerts on K to hold it in place, in mN?",
            "Die Kugel K (+{qK} μC) wird von einer isolierenden Halterung festgehalten. Die Kugel L (+{qL} μC, {mL} g) auf einem reibungsfreien waagerechten Tisch beginnt beim Loslassen mit {aL} m/s² von K weg zu beschleunigen. Wie groß ist in diesem Moment die waagerechte Kraft der Halterung auf K, in mN?")),
          steps: X((w) => [
            w("L'ye etki eden elektriksel kuvvet: F = m<sub>L</sub>·a<sub>L</sub> = {=mL/1000:3} · {aL} = {=mL*aL/1000:4} N = {=mL*aL:1} mN.", "Electric force on L: F = m<sub>L</sub>·a<sub>L</sub> = {=mL/1000:3} · {aL} = {=mL*aL/1000:4} N = {=mL*aL:1} mN.", "Elektrische Kraft auf L: F = m<sub>L</sub>·a<sub>L</sub> = {=mL/1000:3} · {aL} = {=mL*aL/1000:4} N = {=mL*aL:1} mN."),
            w("L de K'yi aynı büyüklükte iter (yükler farklı olsa da); K durduğuna göre tutucu buna eşit ve zıt yönlü kuvvet uygular: {=mL*aL:1} mN.", "L pushes K with a force of the same size (even with different charges); since K stays at rest, the clamp exerts an equal, opposite force: {=mL*aL:1} mN.", "L drückt K gleich stark (auch bei verschiedenen Ladungen); da K ruht, übt die Halterung eine gleich große Gegenkraft aus: {=mL*aL:1} mN.")]),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
