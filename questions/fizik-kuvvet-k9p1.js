// FİZİK · Kuvvet (9. sınıf, kolay/orta/zor) — k9p1 (#186):
// aynı doğrultudaki kuvvetlerin bileşkesi, farklı gök cisimlerinde ağırlık, temel kuvvetlerin göreli
// şiddetlerini 10'un kuvvetleriyle karşılaştırma ve elektrik/manyetik kuvvetin ağırlığı yenmesi.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k9p1.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const G10 = X((w) => w("(g = 10 N/kg)", "(g = 10 N/kg)", "(g = 10 N/kg)"));
  const sonEk = (t, ek) => ({ tr: t.tr + " " + ek.tr, en: t.en + " " + ek.en, de: t.de + " " + ek.de });
  const KAT = { tr: "kat", en: "times", de: "mal" };
  const US = { tr: "üs", en: "exponent", de: "Exponent" };

  // =====================================================================================
  // Yatay ya da düşey kuvvet sahnesi. o: {nesne (simge adı | "dugum"), su, sag: [etiket], sol: [etiket],
  //   dikey: true (asansör: yuk = yukarı etiket, asg = aşağı etiket), cap}
  const kuvFig = (f, o) => {
    if (o.dikey) {
      const s = f.svg(320, 236);
      s.add(f.line(60, 10, 260, 10), f.line(160, 10, 160, 76, "thin"), f.rect(126, 78, 68, 82, "obj", 3), f.line(160, 78, 160, 160, "thin"),
        f.rect(136, 96, 16, 34, "ghost"), f.rect(168, 96, 16, 34, "ghost"));
      s.add(f.arrow(208, 112, 208, 34, "acc", 9), f.text(216, 60, o.yuk, { a: "start", cls: "b", halo: true }));
      s.add(f.arrow(208, 126, 208, 206, "acc", 9), f.text(216, 184, o.asg, { a: "start", cls: "b", halo: true }));
      if (o.cap) s.add(f.text(8, 30, o.cap, { a: "start", cls: "mut", halo: true }));
      return s;
    }
    const s = f.svg(320, 176), yz = 146, cx = 160, cy = 126;
    if (o.su) s.add(f.su(6, 314, yz)); else s.add(f.ground(6, 314, yz));
    if (o.nesne === "dugum") s.add(f.line(20, cy, 300, cy, "thin"), f.circle(cx, cy, 6));
    else s.add(f.simgeBuyuk(o.nesne, cx, cy - 4, 1.4));
    // uzun yazı okun iç ucundan dışa doğru yazılır; karşı tarafın yazısına binmez
    const yaz = (yon, y, et) => { const uz = et.length > 13; s.add(f.arrow(cx + 4 * yon, y, cx + 108 * yon, y, "acc", 8), f.text(cx + (uz ? 8 : 56) * yon, y - 9, et, { a: uz ? (yon > 0 ? "start" : "end") : "middle", cls: "b", halo: true })); };
    (o.sag || []).forEach((et, i) => yaz(1, cy - 30 - i * 26, et));
    (o.sol || []).forEach((et, i) => yaz(-1, cy - 30 - i * 26, et));
    if (o.cap) s.add(f.text(8, 14, o.cap, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  const N = (f, v) => f.n(v) + " N";

  // ---------- Aile "k9p1-net-kuvvet" (9 | kuvvet | kolay): bileşke kuvvet ----------
  QB.add({
    id: "fiz9-kuvvet-net-kuvvet-kolay", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "k9p1-net-kuvvet",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 halat çekme: iki takım, ikişer kişi
        vars: { A1: { values: [150, 200, 250] }, A2: { values: [180, 220, 300] }, B1: { values: [160, 210, 240] }, B2: { values: [190, 230, 280] } },
        where: ["abs(A1 + A2 - B1 - B2) >= 20"],
        answer: "abs(A1 + A2 - B1 - B2)",
        distractors: ["A1 + A2 + B1 + B2", "(A1 + A2 + B1 + B2) / 2", "abs(A1 - B2) + abs(A2 - B1)", "abs(A1 + B1 - A2 - B2)"],
        figure: (v, f) => kuvFig(f, { nesne: "dugum", sol: [N(f, v.A1), N(f, v.A2)], sag: [N(f, v.B1), N(f, v.B2)], cap: FC(f, "halat düğümü", "rope knot", "Seilknoten") }),
        text: X((w) => w("Okulun spor şenliğindeki halat çekme yarışında soldaki takımdan iki öğrenci {A1} N ve {A2} N, sağdaki takımdan iki öğrenci {B1} N ve {B2} N büyüklüğünde kuvvetle halatı yatay olarak çekiyor. Halatın ortasındaki düğüme etki eden bileşke kuvvetin büyüklüğü kaç N'dur?",
          "In a tug-of-war at the school sports day, two students on the left team pull the rope horizontally with forces of {A1} N and {A2} N, and two students on the right team with {B1} N and {B2} N. What is the magnitude, in N, of the resultant force on the knot in the middle of the rope?",
          "Beim Tauziehen am Sportfest der Schule ziehen zwei Schüler der linken Mannschaft mit {A1} N und {A2} N, zwei der rechten Mannschaft mit {B1} N und {B2} N waagerecht am Seil. Wie groß ist die resultierende Kraft auf den Knoten in der Seilmitte in N?")),
        steps: X((w) => [
          w("Aynı yöndeki kuvvetler toplanır: sol {=A1+A2} N, sağ {=B1+B2} N.", "Forces in the same direction add: left {=A1+A2} N, right {=B1+B2} N.", "Gleich gerichtete Kräfte addieren sich: links {=A1+A2} N, rechts {=B1+B2} N."),
          w("Zıt yönlüler çıkarılır: bileşke = |{=A1+A2} − {=B1+B2}| = {=abs(A1+A2-B1-B2)} N, {if:A1+A2>B1+B2|sola|sağa} doğru.", "Opposite forces subtract: resultant = |{=A1+A2} − {=B1+B2}| = {=abs(A1+A2-B1-B2)} N, towards the {if:A1+A2>B1+B2|left|right}.", "Entgegengesetzte Kräfte subtrahieren sich: resultierende Kraft = |{=A1+A2} − {=B1+B2}| = {=abs(A1+A2-B1-B2)} N, nach {if:A1+A2>B1+B2|links|rechts}.")]),
      },
      { // k2 kanalda kayık: kıyıdan iki kişi aynı yönde çekiyor, su direnci ters
        vars: { F1: { values: [60, 80, 100] }, F2: { values: [50, 70, 90] }, R: { values: [40, 65, 85, 110] } },
        where: ["F1 + F2 - R >= 15"],
        answer: "F1 + F2 - R",
        distractors: ["F1 + F2 + R", "F1 + F2", "abs(F1 - F2) + R", "F1 - R"],
        figure: (v, f) => kuvFig(f, { nesne: "boat", su: true, sag: [N(f, v.F1), N(f, v.F2)], sol: [FC(f, "su direnci " + N(f, v.R), "water drag " + N(f, v.R), "Wasserwiderstand " + N(f, v.R))], cap: FC(f, "kayık", "rowing boat", "Ruderboot") }),
        text: X((w) => w("Bir kanalda iki kişi, kıyıdan iplerle bir kayığı kanal boyunca aynı yönde {F1} N ve {F2} N'luk kuvvetlerle çekiyor. Suyun kayığa uyguladığı direnç kuvveti hareketin tersine {R} N'dur. Kayığa etki eden yatay bileşke kuvvet kaç N'dur?",
          "On a canal, two people on the bank tow a rowing boat with ropes along the canal in the same direction, with forces of {F1} N and {F2} N. The water exerts a drag force of {R} N opposite to the motion. What is the horizontal resultant force on the boat, in N?",
          "An einem Kanal ziehen zwei Personen vom Ufer aus ein Ruderboot mit Seilen in dieselbe Richtung, mit {F1} N und {F2} N. Das Wasser übt entgegen der Bewegung eine Widerstandskraft von {R} N aus. Wie groß ist die waagerechte resultierende Kraft auf das Boot in N?")),
        steps: X((w) => [
          w("İleri yöndeki kuvvetler: {F1} + {F2} = {=F1+F2} N.", "Forward forces: {F1} + {F2} = {=F1+F2} N.", "Kräfte nach vorn: {F1} + {F2} = {=F1+F2} N."),
          w("Direnç ters yönde: bileşke = {=F1+F2} − {R} = {=F1+F2-R} N, ileri doğru.", "Drag acts backwards: resultant = {=F1+F2} − {R} = {=F1+F2-R} N, forwards.", "Der Widerstand wirkt nach hinten: resultierende Kraft = {=F1+F2} − {R} = {=F1+F2-R} N, nach vorn.")]),
      },
      { // k3 market arabası: biri iter, çocuk önden çeker, sürtünme ters
        vars: { F1: { values: [30, 40, 50, 60] }, F2: { values: [10, 15, 20] }, s: { values: [12, 18, 24, 35] } },
        where: ["F1 + F2 - s >= 5"],
        answer: "F1 + F2 - s",
        distractors: ["F1 + F2 + s", "F1 - F2 - s", "F1 - s", "F1 + F2"],
        figure: (v, f) => kuvFig(f, { nesne: "cart", sag: [FC(f, "itme " + N(f, v.F1), "push " + N(f, v.F1), "Schub " + N(f, v.F1)), FC(f, "çekme " + N(f, v.F2), "pull " + N(f, v.F2), "Zug " + N(f, v.F2))], sol: [FC(f, "sürtünme " + N(f, v.s), "friction " + N(f, v.s), "Reibung " + N(f, v.s))], cap: FC(f, "market arabası", "shopping trolley", "Einkaufswagen") }),
        text: X((w) => w("Bir markette anne, dolu alışveriş arabasını arkadan {F1} N'luk yatay kuvvetle iterken çocuğu da arabayı önden aynı yönde {F2} N'luk kuvvetle çekiyor. Zeminin arabaya uyguladığı sürtünme kuvveti {s} N'dur. Arabaya etki eden yatay bileşke kuvvet kaç N'dur?",
          "In a supermarket a mother pushes a full shopping trolley from behind with a horizontal force of {F1} N while her child pulls it from the front in the same direction with {F2} N. The friction force from the floor on the trolley is {s} N. What is the horizontal resultant force on the trolley, in N?",
          "Im Supermarkt schiebt eine Mutter den vollen Einkaufswagen von hinten mit {F1} N waagerecht, während ihr Kind ihn vorne in dieselbe Richtung mit {F2} N zieht. Die Reibungskraft des Bodens auf den Wagen beträgt {s} N. Wie groß ist die waagerechte resultierende Kraft auf den Wagen in N?")),
        steps: X((w) => [
          w("İtme ve çekme aynı yönde: {F1} + {F2} = {=F1+F2} N.", "Push and pull act in the same direction: {F1} + {F2} = {=F1+F2} N.", "Schub und Zug wirken in dieselbe Richtung: {F1} + {F2} = {=F1+F2} N."),
          w("Sürtünme hareketin tersine: bileşke = {=F1+F2} − {s} = {=F1+F2-s} N.", "Friction opposes the motion: resultant = {=F1+F2} − {s} = {=F1+F2-s} N.", "Die Reibung wirkt der Bewegung entgegen: resultierende Kraft = {=F1+F2} − {s} = {=F1+F2-s} N.")]),
      },
      { // k4 kızak köpekleri: n köpek aynı yönde, karın sürtünmesi ters
        vars: { n: { values: [4, 6, 8] }, F: { values: [90, 110, 130] }, s: { values: [250, 380, 520] } },
        where: ["n * F - s >= 40"],
        answer: "n * F - s",
        distractors: ["n * F + s", "n * F", "F - s / n", "n * (F - s)"],
        figure: (v, f) => kuvFig(f, { nesne: "sled", sag: [FC(f, v.n + " köpek × " + N(f, v.F), v.n + " dogs × " + N(f, v.F), v.n + " Hunde × " + N(f, v.F))], sol: [FC(f, "sürtünme " + N(f, v.s), "friction " + N(f, v.s), "Reibung " + N(f, v.s))], cap: FC(f, "köpek kızağı", "dog sled", "Hundeschlitten") }),
        text: X((w) => w("Bir köpek kızağını {n} köpek, her biri {F} N'luk yatay kuvvetle aynı yönde çekiyor. Karın kızağa uyguladığı sürtünme kuvveti {s} N'dur. Kızağa etki eden yatay bileşke kuvvet kaç N'dur?",
          "A dog sled is pulled by {n} dogs, each pulling horizontally in the same direction with a force of {F} N. The friction force of the snow on the sled is {s} N. What is the horizontal resultant force on the sled, in N?",
          "Ein Hundeschlitten wird von {n} Hunden gezogen, die jeweils mit {F} N waagerecht in dieselbe Richtung ziehen. Die Reibungskraft des Schnees auf den Schlitten beträgt {s} N. Wie groß ist die waagerechte resultierende Kraft auf den Schlitten in N?")),
        steps: X((w) => [
          w("Köpeklerin toplam çekme kuvveti: {n} · {F} = {=n*F} N.", "Total pull of the dogs: {n} · {F} = {=n*F} N.", "Gesamtzugkraft der Hunde: {n} · {F} = {=n*F} N."),
          w("Bileşke = {=n*F} − {s} = {=n*F-s} N, çekme yönünde.", "Resultant = {=n*F} − {s} = {=n*F-s} N, in the direction of the pull.", "Resultierende Kraft = {=n*F} − {s} = {=n*F-s} N, in Zugrichtung.")]),
      },
      { // k5 inşaat asansörü: halat yukarı, ağırlık aşağı (düşey)
        vars: { Tg: { values: [5200, 6000, 6800, 7500] }, W: { values: [4800, 5500, 6200] } },
        where: ["Tg - W >= 300"],
        answer: "Tg - W",
        distractors: ["Tg + W", "W", "(Tg + W) / 2", "Tg"],
        figure: (v, f) => kuvFig(f, { dikey: true, yuk: FC(f, "halat " + N(f, v.Tg), "cable " + N(f, v.Tg), "Seil " + N(f, v.Tg)), asg: FC(f, "ağırlık " + N(f, v.W), "weight " + N(f, v.W), "Gewicht " + N(f, v.W)), cap: FC(f, "yük asansörü", "goods lift", "Lastenaufzug") }),
        text: X((w) => w("Bir inşaatta malzeme taşıyan yük asansörünün halatı kabine {Tg} N'luk düşey yukarı kuvvet uyguluyor. Kabin ve içindeki malzemenin toplam ağırlığı {W} N'dur. Kabine etki eden bileşke kuvvet kaç N'dur?",
          "On a building site the cable of a goods lift exerts a vertical upward force of {Tg} N on the cabin. The cabin and the materials in it weigh {W} N in total. What is the resultant force on the cabin, in N?",
          "Auf einer Baustelle übt das Seil eines Lastenaufzugs eine senkrecht nach oben gerichtete Kraft von {Tg} N auf die Kabine aus. Kabine und Material wiegen zusammen {W} N. Wie groß ist die resultierende Kraft auf die Kabine in N?")),
        steps: X((w) => [
          w("Halat kuvveti yukarı, ağırlık aşağı: iki kuvvet zıt yönlü.", "The cable force points up and the weight down: the two forces are opposite.", "Die Seilkraft zeigt nach oben, das Gewicht nach unten: die Kräfte sind entgegengesetzt."),
          w("Bileşke = {Tg} − {W} = {=Tg-W} N, yukarı doğru.", "Resultant = {Tg} − {W} = {=Tg-W} N, upwards.", "Resultierende Kraft = {Tg} − {W} = {=Tg-W} N, nach oben.")]),
      },
    ],
  });

  // ---------- Aile "k9p1-net-kuvvet" (9 | kuvvet | orta): bilinmeyen kuvvet ----------
  QB.add({
    id: "fiz9-kuvvet-net-kuvvet-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k9p1-net-kuvvet",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 halat çekme: sağ takımdaki ikinci öğrencinin kuvveti
        vars: { A1: { values: [200, 240, 280] }, A2: { values: [220, 260, 300] }, B1: { values: [180, 210, 250] }, B2: { values: [150, 170, 230] } },
        where: ["A1 + A2 - B1 - B2 >= 20"],
        answer: "B2",
        distractors: ["A1 + A2 - B1 + (A1 + A2 - B1 - B2)", "A1 + A2 - (A1 + A2 - B1 - B2)", "A1 + A2 + B1 - (A1 + A2 - B1 - B2)", "(A1 + A2) / 2"],
        figure: (v, f) => kuvFig(f, { nesne: "dugum", sol: [N(f, v.A1), N(f, v.A2)], sag: [N(f, v.B1), "F = ?"], cap: FC(f, "bileşke: " + N(f, v.A1 + v.A2 - v.B1 - v.B2) + ", sola", "resultant: " + N(f, v.A1 + v.A2 - v.B1 - v.B2) + ", to the left", "Resultierende: " + N(f, v.A1 + v.A2 - v.B1 - v.B2) + ", nach links") }),
        text: X((w) => w("Halat çekme yarışında soldaki iki öğrenci {A1} N ve {A2} N'luk kuvvet uyguluyor. Sağdaki takımdan bir öğrenci {B1} N'luk kuvvet uyguluyor. Düğüme etki eden bileşke kuvvet {=A1+A2-B1-B2} N ve sola doğru olduğuna göre, sağdaki ikinci öğrencinin kuvveti kaç N'dur?",
          "In a tug-of-war, two students on the left pull with {A1} N and {A2} N. One student on the right team pulls with {B1} N. The resultant force on the knot is {=A1+A2-B1-B2} N towards the left. What is the force, in N, of the second student on the right?",
          "Beim Tauziehen ziehen links zwei Schüler mit {A1} N und {A2} N. Ein Schüler der rechten Mannschaft zieht mit {B1} N. Die resultierende Kraft auf den Knoten beträgt {=A1+A2-B1-B2} N nach links. Mit wie viel N zieht der zweite Schüler rechts?")),
        steps: X((w) => [
          w("Sol toplam {=A1+A2} N; bileşke sola {=A1+A2-B1-B2} N ise sağ toplam = {=A1+A2} − {=A1+A2-B1-B2} = {=B1+B2} N.", "Left total {=A1+A2} N; with {=A1+A2-B1-B2} N to the left, right total = {=A1+A2} − {=A1+A2-B1-B2} = {=B1+B2} N.", "Links insgesamt {=A1+A2} N; bei {=A1+A2-B1-B2} N nach links ist rechts insgesamt = {=A1+A2} − {=A1+A2-B1-B2} = {=B1+B2} N."),
          w("F = {=B1+B2} − {B1} = {B2} N.", "F = {=B1+B2} − {B1} = {B2} N.", "F = {=B1+B2} − {B1} = {B2} N.")]),
      },
      { // k2 kayık: bileşke biliniyor, su direnci
        vars: { F1: { values: [70, 90, 120] }, F2: { values: [60, 80, 100] }, R: { values: [45, 75, 95] } },
        where: ["F1 + F2 - R >= 20"],
        answer: "R",
        distractors: ["F1 + F2 + (F1 + F2 - R)", "F1 - (F1 + F2 - R)", "F1 + F2", "(F1 + F2) / 2"],
        figure: (v, f) => kuvFig(f, { nesne: "boat", su: true, sag: [N(f, v.F1), N(f, v.F2)], sol: [FC(f, "su direnci = ?", "water drag = ?", "Wasserwiderstand = ?")], cap: FC(f, "bileşke " + N(f, v.F1 + v.F2 - v.R) + ", ileri", "resultant " + N(f, v.F1 + v.F2 - v.R) + ", forwards", "Resultierende " + N(f, v.F1 + v.F2 - v.R) + ", nach vorn") }),
        text: X((w) => w("Kıyıdaki iki kişi bir kayığı kanal boyunca aynı yönde {F1} N ve {F2} N'luk kuvvetlerle çekiyor. Kayığa etki eden yatay bileşke kuvvet {=F1+F2-R} N ve ileri doğru olduğuna göre, suyun kayığa uyguladığı direnç kuvveti kaç N'dur?",
          "Two people on the bank tow a boat along a canal in the same direction with forces of {F1} N and {F2} N. The horizontal resultant force on the boat is {=F1+F2-R} N forwards. What is the drag force of the water on the boat, in N?",
          "Zwei Personen am Ufer ziehen ein Boot entlang eines Kanals in dieselbe Richtung mit {F1} N und {F2} N. Die waagerechte resultierende Kraft auf das Boot beträgt {=F1+F2-R} N nach vorn. Wie groß ist die Widerstandskraft des Wassers auf das Boot in N?")),
        steps: X((w) => [
          w("İleri kuvvetlerin toplamı {=F1+F2} N; bileşke = ileri toplam − direnç.", "The forward forces add up to {=F1+F2} N; resultant = forward total − drag.", "Die Kräfte nach vorn ergeben {=F1+F2} N; resultierende Kraft = Summe nach vorn − Widerstand."),
          w("Direnç = {=F1+F2} − {=F1+F2-R} = {R} N.", "Drag = {=F1+F2} − {=F1+F2-R} = {R} N.", "Widerstand = {=F1+F2} − {=F1+F2-R} = {R} N.")]),
      },
      { // k3 sabit hızla giden market arabası: dengelenmiş kuvvetler
        vars: { F1: { values: [20, 25, 30] }, F2: { values: [8, 12, 15] } },
        answer: "F2",
        distractors: ["F1 + F2 + F1", "F1", "2 * F1 + F2", "(F1 + F2) / 2"],
        figure: (v, f) => kuvFig(f, { nesne: "cart", sag: [FC(f, "itme " + N(f, v.F1), "push " + N(f, v.F1), "Schub " + N(f, v.F1)), FC(f, "çekme = ?", "pull = ?", "Zug = ?")], sol: [FC(f, "sürtünme " + N(f, v.F1 + v.F2), "friction " + N(f, v.F1 + v.F2), "Reibung " + N(f, v.F1 + v.F2))], cap: FC(f, "sabit hız", "constant speed", "konstante Geschwindigkeit") }),
        text: X((w) => w("Bir alışveriş arabasını anne arkadan {F1} N'luk kuvvetle iterken çocuğu önden aynı yönde çekiyor. Sürtünme kuvveti {=F1+F2} N'dur ve araba düz yolda sabit hızla ilerliyor. Çocuğun uyguladığı çekme kuvveti kaç N'dur?",
          "A mother pushes a shopping trolley from behind with {F1} N while her child pulls it from the front in the same direction. The friction force is {=F1+F2} N and the trolley moves at constant speed on level floor. What is the child's pulling force, in N?",
          "Eine Mutter schiebt einen Einkaufswagen von hinten mit {F1} N, ihr Kind zieht vorne in dieselbe Richtung. Die Reibungskraft beträgt {=F1+F2} N, und der Wagen fährt auf ebenem Boden mit konstanter Geschwindigkeit. Mit wie viel N zieht das Kind?")),
        steps: X((w) => [
          w("Sabit hızda bileşke kuvvet sıfırdır: itme + çekme = sürtünme.", "At constant speed the resultant force is zero: push + pull = friction.", "Bei konstanter Geschwindigkeit ist die resultierende Kraft null: Schub + Zug = Reibung."),
          w("Çekme = {=F1+F2} − {F1} = {F2} N.", "Pull = {=F1+F2} − {F1} = {F2} N.", "Zug = {=F1+F2} − {F1} = {F2} N.")]),
      },
      { // k4 kızak: kaç köpek gerekir (bileşke ve sürtünme verilmiş)
        vars: { n: { values: [5, 6, 7, 9] }, F: { values: [100, 120, 150] }, s: { values: [300, 420, 560] } },
        where: ["n * F - s >= 50"],
        answer: "n", unit: { tr: "köpek", en: "dogs", de: "Hunde" },
        distractors: ["(n * F - s) / F", "n * F / s", "s / F", "n + s / F"],
        figure: (v, f) => kuvFig(f, { nesne: "sled", sag: [FC(f, "? köpek × " + N(f, v.F), "? dogs × " + N(f, v.F), "? Hunde × " + N(f, v.F))], sol: [FC(f, "sürtünme " + N(f, v.s), "friction " + N(f, v.s), "Reibung " + N(f, v.s))], cap: FC(f, "bileşke " + N(f, v.n * v.F - v.s), "resultant " + N(f, v.n * v.F - v.s), "Resultierende " + N(f, v.n * v.F - v.s)) }),
        text: X((w) => w("Bir kızağı çeken köpeklerin her biri {F} N'luk yatay kuvvet uyguluyor. Karın sürtünme kuvveti {s} N, kızağa etki eden bileşke kuvvet {=n*F-s} N ve çekme yönündedir. Kızağı kaç köpek çekmektedir?",
          "Each dog pulling a sled exerts a horizontal force of {F} N. The friction of the snow is {s} N, and the resultant force on the sled is {=n*F-s} N in the direction of the pull. How many dogs are pulling the sled?",
          "Jeder Hund, der einen Schlitten zieht, übt eine waagerechte Kraft von {F} N aus. Die Reibung des Schnees beträgt {s} N, die resultierende Kraft auf den Schlitten {=n*F-s} N in Zugrichtung. Wie viele Hunde ziehen den Schlitten?")),
        steps: X((w) => [
          w("Toplam çekme = bileşke + sürtünme = {=n*F-s} + {s} = {=n*F} N.", "Total pull = resultant + friction = {=n*F-s} + {s} = {=n*F} N.", "Gesamtzug = Resultierende + Reibung = {=n*F-s} + {s} = {=n*F} N."),
          w("Köpek sayısı = {=n*F} / {F} = {n}.", "Number of dogs = {=n*F} / {F} = {n}.", "Anzahl der Hunde = {=n*F} / {F} = {n}.")]),
      },
      { // k5 asansör: bileşke yukarı biliniyor, halat kuvveti
        vars: { W: { values: [4500, 5200, 6000] }, Fn: { values: [400, 600, 900] } },
        answer: "W + Fn",
        distractors: ["W - Fn", "Fn", "W", "2 * W + Fn"],
        figure: (v, f) => kuvFig(f, { dikey: true, yuk: FC(f, "halat = ?", "cable = ?", "Seil = ?"), asg: FC(f, "ağırlık " + N(f, v.W), "weight " + N(f, v.W), "Gewicht " + N(f, v.W)), cap: FC(f, "bileşke " + N(f, v.Fn) + ", yukarı", "resultant " + N(f, v.Fn) + ", up", "Resultierende " + N(f, v.Fn) + ", nach oben") }),
        text: X((w) => w("Toplam ağırlığı {W} N olan yüklü bir inşaat asansörüne etki eden bileşke kuvvet {Fn} N ve düşey yukarı yöndedir. Halatın kabine uyguladığı kuvvet kaç N'dur?",
          "The resultant force on a loaded construction lift of total weight {W} N is {Fn} N, vertically upwards. What force, in N, does the cable exert on the cabin?",
          "Die resultierende Kraft auf einen beladenen Bauaufzug mit dem Gesamtgewicht {W} N beträgt {Fn} N senkrecht nach oben. Mit wie viel N zieht das Seil an der Kabine?")),
        steps: X((w) => [
          w("Bileşke yukarı olduğundan halat kuvveti ağırlıktan büyüktür: bileşke = halat − ağırlık.", "As the resultant points up, the cable force exceeds the weight: resultant = cable − weight.", "Da die Resultierende nach oben zeigt, ist die Seilkraft größer als das Gewicht: Resultierende = Seil − Gewicht."),
          w("Halat = {W} + {Fn} = {=W+Fn} N.", "Cable = {W} + {Fn} = {=W+Fn} N.", "Seil = {W} + {Fn} = {=W+Fn} N.")]),
      },
    ],
  });

  // ---------- Aile "k9p1-net-kuvvet" (9 | kuvvet | zor): iki adım ----------
  QB.add({
    id: "fiz9-kuvvet-net-kuvvet-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k9p1-net-kuvvet",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 halat: bir öğrenci taraf değiştiriyor
        vars: { A1: { values: [200, 240] }, A2: { values: [180, 260] }, A3: { values: [120, 150, 170] }, B1: { values: [210, 250] }, B2: { values: [230, 270] } },
        where: ["abs(A1 + A2 - B1 - B2 - A3) >= 20", "A1 + A2 + A3 - B1 - B2 >= 20"],
        answer: "abs(A1 + A2 - B1 - B2 - A3)",
        distractors: ["A1 + A2 + A3 - B1 - B2", "abs(A1 + A2 - B1 - B2)", "A1 + A2 + A3 + B1 + B2", "2 * A3"],
        figure: (v, f) => kuvFig(f, { nesne: "dugum", sol: [N(f, v.A1), N(f, v.A2), N(f, v.A3) + " *"], sag: [N(f, v.B1), N(f, v.B2)], cap: FC(f, "* taraf değiştirecek", "* will switch sides", "* wechselt die Seite") }),
        text: X((w) => w("Halat çekme oyununda soldaki üç öğrenci {A1} N, {A2} N ve {A3} N'luk, sağdaki iki öğrenci {B1} N ve {B2} N'luk kuvvetle çekiyor. {A3} N'luk kuvvet uygulayan öğrenci takım değiştirip sağ tarafa geçiyor ve aynı kuvvetle çekmeye devam ediyor. Bu durumda düğüme etki eden bileşke kuvvetin büyüklüğü kaç N olur?",
          "In a tug-of-war, three students on the left pull with {A1} N, {A2} N and {A3} N, two students on the right with {B1} N and {B2} N. The student pulling with {A3} N switches to the right team and keeps pulling with the same force. What is then the magnitude, in N, of the resultant force on the knot?",
          "Beim Tauziehen ziehen links drei Schüler mit {A1} N, {A2} N und {A3} N, rechts zwei Schüler mit {B1} N und {B2} N. Der Schüler mit {A3} N wechselt auf die rechte Seite und zieht mit derselben Kraft weiter. Wie groß ist dann die resultierende Kraft auf den Knoten in N?")),
        steps: X((w) => [
          w("Yeni sol toplam: {A1} + {A2} = {=A1+A2} N; yeni sağ toplam: {B1} + {B2} + {A3} = {=B1+B2+A3} N.", "New left total: {A1} + {A2} = {=A1+A2} N; new right total: {B1} + {B2} + {A3} = {=B1+B2+A3} N.", "Neue Summe links: {A1} + {A2} = {=A1+A2} N; neue Summe rechts: {B1} + {B2} + {A3} = {=B1+B2+A3} N."),
          w("Bileşke = |{=A1+A2} − {=B1+B2+A3}| = {=abs(A1+A2-B1-B2-A3)} N, {if:A1+A2>B1+B2+A3|sola|sağa} doğru.", "Resultant = |{=A1+A2} − {=B1+B2+A3}| = {=abs(A1+A2-B1-B2-A3)} N, to the {if:A1+A2>B1+B2+A3|left|right}.", "Resultierende = |{=A1+A2} − {=B1+B2+A3}| = {=abs(A1+A2-B1-B2-A3)} N, nach {if:A1+A2>B1+B2+A3|links|rechts}.")]),
      },
      { // k2 motorlu tekne: rüzgâr yön değiştiriyor
        vars: { Tm: { values: [800, 950, 1100] }, R: { values: [300, 420, 500] }, Wr: { values: [80, 120, 160] } },
        where: ["Tm - R - Wr >= 50"],
        answer: "Tm - R + Wr",
        distractors: ["Tm - R - Wr", "Tm - R", "Tm + R + Wr", "Tm - R - Wr + Wr / 2"],
        figure: (v, f) => kuvFig(f, { nesne: "boat", su: true, sag: [FC(f, "motor " + N(f, v.Tm), "engine " + N(f, v.Tm), "Motor " + N(f, v.Tm))], sol: [FC(f, "su direnci " + N(f, v.R), "water drag " + N(f, v.R), "Wasserwiderstand " + N(f, v.R)), FC(f, "rüzgâr " + N(f, v.Wr), "wind " + N(f, v.Wr), "Wind " + N(f, v.Wr))], cap: FC(f, "önce: rüzgâr karşıdan", "before: headwind", "vorher: Gegenwind") }),
        text: X((w) => w("Bir gölde ilerleyen motorlu teknenin pervanesi {Tm} N'luk itme kuvveti uyguluyor; suyun direnci {R} N, karşıdan esen rüzgârın kuvveti {Wr} N'dur. Rüzgâr aynı büyüklükte kalıp arkadan esmeye başlarsa ve diğer kuvvetler değişmezse, tekneye etki eden yatay bileşke kuvvet kaç N olur?",
          "A motorboat on a lake is driven by a propeller thrust of {Tm} N; the water drag is {R} N and a headwind pushes on it with {Wr} N. If the wind keeps its size but starts blowing from behind, and the other forces stay the same, what will the horizontal resultant force on the boat be, in N?",
          "Ein Motorboot auf einem See wird mit einer Schubkraft von {Tm} N angetrieben; der Wasserwiderstand beträgt {R} N, der Gegenwind drückt mit {Wr} N. Wenn der Wind gleich stark bleibt, aber von hinten zu wehen beginnt, und die anderen Kräfte gleich bleiben, wie groß wird die waagerechte resultierende Kraft auf das Boot in N?")),
        steps: X((w) => [
          w("Önce: bileşke = {Tm} − {R} − {Wr} = {=Tm-R-Wr} N. Rüzgâr arkadan esince ileri kuvvetlere katılır.", "Before: resultant = {Tm} − {R} − {Wr} = {=Tm-R-Wr} N. Blowing from behind, the wind joins the forward forces.", "Vorher: Resultierende = {Tm} − {R} − {Wr} = {=Tm-R-Wr} N. Von hinten wirkt der Wind mit den Kräften nach vorn."),
          w("Sonra: bileşke = {Tm} + {Wr} − {R} = {=Tm-R+Wr} N (öncekinden 2 · {Wr} N fazla).", "After: resultant = {Tm} + {Wr} − {R} = {=Tm-R+Wr} N (2 · {Wr} N more than before).", "Nachher: Resultierende = {Tm} + {Wr} − {R} = {=Tm-R+Wr} N (2 · {Wr} N mehr als vorher).")]),
      },
      { // k3 market arabası: sürtünme ağırlığın onda biri
        vars: { g: 10, m: { values: [25, 30, 40, 45] }, F1: { values: [40, 50, 60] } },
        where: ["F1 - m * g / 10 >= 5"],
        answer: "F1 - m * g / 10",
        distractors: ["F1 - m * g", "F1 + m * g / 10", "F1 - m", "m * g / 10"],
        figure: (v, f) => kuvFig(f, { nesne: "cart", sag: [FC(f, "itme " + N(f, v.F1), "push " + N(f, v.F1), "Schub " + N(f, v.F1))], sol: [FC(f, "sürtünme = ağırlık / 10", "friction = weight / 10", "Reibung = Gewicht / 10")], cap: FC(f, "m = " + v.m + " kg", "m = " + v.m + " kg", "m = " + v.m + " kg") }),
        text: sonEk(X((w) => w("Kütlesi {m} kg olan dolu bir market arabası {F1} N'luk yatay kuvvetle itiliyor. Zeminin arabaya uyguladığı sürtünme kuvveti arabanın ağırlığının onda biri kadardır. Arabaya etki eden yatay bileşke kuvvet kaç N'dur?",
          "A full shopping trolley of mass {m} kg is pushed with a horizontal force of {F1} N. The friction force from the floor equals one tenth of the trolley's weight. What is the horizontal resultant force on the trolley, in N?",
          "Ein voller Einkaufswagen der Masse {m} kg wird mit {F1} N waagerecht geschoben. Die Reibungskraft des Bodens beträgt ein Zehntel des Gewichts des Wagens. Wie groß ist die waagerechte resultierende Kraft auf den Wagen in N?")), G10),
        steps: X((w) => [
          w("Ağırlık G = mg = {m} · 10 = {=m*g} N; sürtünme = {=m*g} / 10 = {=m*g/10} N.", "Weight G = mg = {m} · 10 = {=m*g} N; friction = {=m*g} / 10 = {=m*g/10} N.", "Gewicht G = mg = {m} · 10 = {=m*g} N; Reibung = {=m*g} / 10 = {=m*g/10} N."),
          w("Bileşke = {F1} − {=m*g/10} = {=F1-m*g/10} N.", "Resultant = {F1} − {=m*g/10} = {=F1-m*g/10} N.", "Resultierende = {F1} − {=m*g/10} = {=F1-m*g/10} N.")]),
      },
      { // k4 kızak: sürtünme ağırlığın beşte biri
        vars: { g: 10, n: { values: [4, 6, 8] }, F: { values: [100, 120] }, m: { values: [150, 200, 250, 300] } },
        where: ["n * F - m * g / 5 >= 40"],
        answer: "n * F - m * g / 5",
        distractors: ["n * F - m * g", "n * F + m * g / 5", "F - m * g / 5", "m * g / 5"],
        figure: (v, f) => kuvFig(f, { nesne: "sled", sag: [FC(f, v.n + " köpek × " + N(f, v.F), v.n + " dogs × " + N(f, v.F), v.n + " Hunde × " + N(f, v.F))], sol: [FC(f, "sürtünme = ağırlık / 5", "friction = weight / 5", "Reibung = Gewicht / 5")], cap: FC(f, "kızak + yük: " + v.m + " kg", "sled + load: " + v.m + " kg", "Schlitten + Last: " + v.m + " kg") }),
        text: sonEk(X((w) => w("Yüküyle birlikte kütlesi {m} kg olan bir kızağı, her biri {F} N'luk yatay kuvvet uygulayan {n} köpek aynı yönde çekiyor. Karın kızağa uyguladığı sürtünme kuvveti, kızağın ağırlığının beşte biri kadardır. Kızağa etki eden yatay bileşke kuvvet kaç N'dur?",
          "A sled with its load has a mass of {m} kg and is pulled in the same direction by {n} dogs, each exerting a horizontal force of {F} N. The friction force of the snow equals one fifth of the sled's weight. What is the horizontal resultant force on the sled, in N?",
          "Ein Schlitten mit Ladung hat die Masse {m} kg und wird von {n} Hunden, die jeweils mit {F} N waagerecht ziehen, in dieselbe Richtung gezogen. Die Reibungskraft des Schnees beträgt ein Fünftel des Gewichts des Schlittens. Wie groß ist die waagerechte resultierende Kraft auf den Schlitten in N?")), G10),
        steps: X((w) => [
          w("Toplam çekme {n} · {F} = {=n*F} N; ağırlık {m} · 10 = {=m*g} N, sürtünme {=m*g} / 5 = {=m*g/5} N.", "Total pull {n} · {F} = {=n*F} N; weight {m} · 10 = {=m*g} N, friction {=m*g} / 5 = {=m*g/5} N.", "Gesamtzug {n} · {F} = {=n*F} N; Gewicht {m} · 10 = {=m*g} N, Reibung {=m*g} / 5 = {=m*g/5} N."),
          w("Bileşke = {=n*F} − {=m*g/5} = {=n*F-m*g/5} N.", "Resultant = {=n*F} − {=m*g/5} = {=n*F-m*g/5} N.", "Resultierende = {=n*F} − {=m*g/5} = {=n*F-m*g/5} N.")]),
      },
      { // k5 asansör: kabin ve yolcuların kütleleri verilmiş
        vars: { g: 10, M: { values: [400, 500, 600] }, k: { values: [3, 4, 5] }, mp: { values: [60, 70, 80] }, Tg: { values: [7500, 8500, 9500] } },
        where: ["Tg - (M + k * mp) * g >= 200"],
        answer: "Tg - (M + k * mp) * g",
        distractors: ["Tg - M * g", "Tg - (M + mp) * g", "Tg + (M + k * mp) * g", "Tg - M - k * mp"],
        figure: (v, f) => kuvFig(f, { dikey: true, yuk: FC(f, "halat " + N(f, v.Tg), "cable " + N(f, v.Tg), "Seil " + N(f, v.Tg)), asg: FC(f, "ağırlık = ?", "weight = ?", "Gewicht = ?"), cap: FC(f, "kabin " + v.M + " kg + " + v.k + " × " + v.mp + " kg", "cabin " + v.M + " kg + " + v.k + " × " + v.mp + " kg", "Kabine " + v.M + " kg + " + v.k + " × " + v.mp + " kg") }),
        text: sonEk(X((w) => w("Kütlesi {M} kg olan bir asansör kabininde her biri {mp} kg olan {k} kişi vardır. Halat kabine {Tg} N'luk düşey yukarı kuvvet uyguluyor. Kabine etki eden bileşke kuvvet kaç N'dur?",
          "A lift cabin of mass {M} kg carries {k} people of {mp} kg each. The cable exerts a vertical upward force of {Tg} N on the cabin. What is the resultant force on the cabin, in N?",
          "In einer Aufzugskabine der Masse {M} kg befinden sich {k} Personen mit je {mp} kg. Das Seil übt eine senkrecht nach oben gerichtete Kraft von {Tg} N auf die Kabine aus. Wie groß ist die resultierende Kraft auf die Kabine in N?")), G10),
        steps: X((w) => [
          w("Toplam kütle {M} + {k} · {mp} = {=M+k*mp} kg; ağırlık = {=M+k*mp} · 10 = {=(M+k*mp)*g} N.", "Total mass {M} + {k} · {mp} = {=M+k*mp} kg; weight = {=M+k*mp} · 10 = {=(M+k*mp)*g} N.", "Gesamtmasse {M} + {k} · {mp} = {=M+k*mp} kg; Gewicht = {=M+k*mp} · 10 = {=(M+k*mp)*g} N."),
          w("Bileşke = {Tg} − {=(M+k*mp)*g} = {=Tg-(M+k*mp)*g} N, yukarı doğru.", "Resultant = {Tg} − {=(M+k*mp)*g} = {=Tg-(M+k*mp)*g} N, upwards.", "Resultierende = {Tg} − {=(M+k*mp)*g} = {=Tg-(M+k*mp)*g} N, nach oben.")]),
      },
    ],
  });

  // =====================================================================================
  // Ağırlık sahnesi: asili → tavana asılı dinamometre ve cisim; değilse yüzeyde duran cisim ve ağırlık oku.
  // o: {asili, simge, kisi, dron, cisim, oku, W (ok etiketi), yer, gtxt}
  const agFig = (f, o) => {
    const s = f.svg(300, 230), yz = 196;
    s.add(f.line(10, yz, 290, yz), f.dashed(10, yz + 6, 290, yz + 6));
    if (o.asili) {
      s.add(f.line(100, 14, 200, 14), f.dinamometre(150, 14, o.oku), f.box(122, 88, 56, 40, o.cisim));
    } else {
      if (o.kisi) s.add(f.kisi(150, yz, 70, 1));
      else if (o.dron) s.add('<g transform="translate(150 ' + (yz - 22) + ') scale(2.6) translate(-150 ' + (22 - yz) + ')">' + f.dron(150, yz - 22) + "</g>");
      else s.add(f.simgeBuyuk(o.simge, 150, yz - 24, 1.6));
      s.add(f.arrow(196, 120, 196, 186, "acc", 8), f.text(204, 158, o.W, { a: "start", cls: "b", halo: true }));
      if (o.cisim) s.add(f.text(150, 98, o.cisim, { cls: "mut", halo: true }));
    }
    s.add(f.text(12, 218, o.yer, { a: "start", cls: "b" }), f.text(288, 218, o.gtxt, { a: "end", cls: "mut" }));
    return s;
  };
  const yer = (f, tr, en, de) => FC(f, tr, en, de);
  const gT = (f, g) => "g = " + f.n(g) + " N/kg";

  // ---------- Aile "k9p1-agirlik-gezegen" (9 | kuvvet | kolay): W = mg ----------
  QB.add({
    id: "fiz9-kuvvet-agirlik-gezegen-kolay", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "k9p1-agirlik-gezegen",
    unit: "N", decimals: 1,
    scenarios: [
      { // k1 Ay'da astronot
        vars: { g: 1.6, m: { values: [120, 140, 160] } },
        answer: "m * g",
        distractors: ["m * 10", "m / g", "m * 10 / g", "m"],
        figure: (v, f) => agFig(f, { kisi: true, W: "G = ?", cisim: FC(f, "astronot + giysi: " + v.m + " kg", "astronaut + suit: " + v.m + " kg", "Astronaut + Anzug: " + v.m + " kg"), yer: yer(f, "Ay", "Moon", "Mond"), gtxt: gT(f, v.g) }),
        text: X((w) => w("Giysisiyle birlikte kütlesi {m} kg olan bir astronot Ay yüzeyinde duruyor. Ay'da çekim ivmesi (g) 1,6 N/kg olduğuna göre astronotun Ay'daki ağırlığı kaç N'dur?",
          "An astronaut whose mass, including the suit, is {m} kg stands on the surface of the Moon. Given that g on the Moon is 1.6 N/kg, what is the astronaut's weight on the Moon, in N?",
          "Ein Astronaut mit einer Masse von {m} kg einschließlich Anzug steht auf der Mondoberfläche. Auf dem Mond ist g = 1,6 N/kg. Wie groß ist sein Gewicht auf dem Mond in N?")),
        steps: X((w) => [
          w("Ağırlık, kütle ile bulunulan yerin çekim ivmesinin çarpımıdır: G = m · g.", "Weight is mass times the local gravitational field strength: G = m · g.", "Das Gewicht ist Masse mal Ortsfaktor: G = m · g."),
          w("G = {m} · 1,6 = {=m*g:1} N.", "G = {m} · 1.6 = {=m*g:1} N.", "G = {m} · 1,6 = {=m*g:1} N.")]),
      },
      { // k2 Mars'ta gezgin robot
        vars: { g: 3.7, m: { values: [180, 240, 300] } },
        answer: "m * g",
        distractors: ["m * 10", "m / g", "m * 10 / g", "m * 1.6"],
        figure: (v, f) => agFig(f, { simge: "robot", W: "G = ?", cisim: FC(f, "gezgin robot: " + v.m + " kg", "rover: " + v.m + " kg", "Rover: " + v.m + " kg"), yer: yer(f, "Mars", "Mars", "Mars"), gtxt: gT(f, v.g) }),
        text: X((w) => w("Kütlesi {m} kg olan bir gezgin robot Mars yüzeyinde ilerliyor. Mars'ta g = 3,7 N/kg olduğuna göre robotun Mars'taki ağırlığı kaç N'dur?",
          "A rover of mass {m} kg is driving across the surface of Mars. Given that g on Mars is 3.7 N/kg, what is the rover's weight on Mars, in N?",
          "Ein Rover mit der Masse {m} kg fährt über die Marsoberfläche. Auf dem Mars ist g = 3,7 N/kg. Wie groß ist das Gewicht des Rovers auf dem Mars in N?")),
        steps: X((w) => [
          w("Kütle her yerde aynıdır; ağırlık bulunulan yerin g değerine bağlıdır: G = m · g.", "Mass is the same everywhere; weight depends on the local g: G = m · g.", "Die Masse ist überall gleich; das Gewicht hängt vom örtlichen g ab: G = m · g."),
          w("G = {m} · 3,7 = {=m*g:1} N.", "G = {m} · 3.7 = {=m*g:1} N.", "G = {m} · 3,7 = {=m*g:1} N.")]),
      },
      { // k3 Venüs'te dinamometreye asılı numune kabı
        vars: { g: 8.9, m: { values: [2, 3, 5] } },
        answer: "m * g",
        distractors: ["m * 10", "m / g", "m * 1.6", "m * 3.7"],
        figure: (v, f) => agFig(f, { asili: true, oku: "?", cisim: v.m + " kg", yer: yer(f, "Venüs (iniş modülü)", "Venus (lander)", "Venus (Landemodul)"), gtxt: gT(f, v.g) }),
        text: X((w) => w("Venüs'e inen bir modülün içinde, tavana asılı bir dinamometreye {m} kg kütleli bir numune kabı bağlanıyor. Venüs'te g = 8,9 N/kg olduğuna göre dinamometre kaç N gösterir?",
          "Inside a module that has landed on Venus, a sample container of mass {m} kg is hung from a spring balance attached to the ceiling. Given that g on Venus is 8.9 N/kg, what does the spring balance read, in N?",
          "In einem auf der Venus gelandeten Modul hängt ein Probenbehälter der Masse {m} kg an einem Federkraftmesser an der Decke. Auf der Venus ist g = 8,9 N/kg. Was zeigt der Kraftmesser in N an?")),
        steps: X((w) => [
          w("Dinamometre, cismin ağırlığını gösterir: G = m · g.", "The spring balance shows the object's weight: G = m · g.", "Der Kraftmesser zeigt das Gewicht des Körpers an: G = m · g."),
          w("G = {m} · 8,9 = {=m*g:1} N.", "G = {m} · 8.9 = {=m*g:1} N.", "G = {m} · 8,9 = {=m*g:1} N.")]),
      },
      { // k4 Titan'da uçan araç (dron) yerde dururken
        vars: { g: 1.4, m: { values: [400, 450, 500] } },
        answer: "m * g",
        distractors: ["m * 10", "m / g", "m * 1.6", "m * 10 / g"],
        figure: (v, f) => agFig(f, { dron: true, W: "G = ?", cisim: FC(f, "dron: " + v.m + " kg", "drone: " + v.m + " kg", "Drohne: " + v.m + " kg"), yer: yer(f, "Titan (Satürn'ün uydusu)", "Titan (Saturn's moon)", "Titan (Saturnmond)"), gtxt: gT(f, v.g) }),
        text: X((w) => w("Satürn'ün uydusu Titan'ı keşfetmek için tasarlanan {m} kg kütleli bir dron, uçuşlar arasında yüzeyde bekliyor. Titan'da g = 1,4 N/kg olduğuna göre dronun Titan'daki ağırlığı kaç N'dur?",
          "A drone of mass {m} kg, designed to explore Saturn's moon Titan, rests on the surface between flights. Given that g on Titan is 1.4 N/kg, what is the drone's weight on Titan, in N?",
          "Eine Drohne der Masse {m} kg zur Erkundung des Saturnmonds Titan steht zwischen zwei Flügen auf der Oberfläche. Auf Titan ist g = 1,4 N/kg. Wie groß ist ihr Gewicht auf Titan in N?")),
        steps: X((w) => [
          w("G = m · g; Titan'ın g değeri küçük olduğundan ağırlık Dünya'dakinden çok azdır.", "G = m · g; Titan's g is small, so the weight is far less than on Earth.", "G = m · g; das g von Titan ist klein, daher ist das Gewicht viel geringer als auf der Erde."),
          w("G = {m} · 1,4 = {=m*g:1} N.", "G = {m} · 1.4 = {=m*g:1} N.", "G = {m} · 1,4 = {=m*g:1} N.")]),
      },
      { // k5 Europa'da buz numunesi
        vars: { g: 1.3, m: { values: [3, 5, 8] } },
        answer: "m * g",
        distractors: ["m * 10", "m / g", "m * 1.6", "m + g"],
        figure: (v, f) => agFig(f, { asili: true, oku: "?", cisim: FC(f, "buz " + v.m + " kg", "ice " + v.m + " kg", "Eis " + v.m + " kg"), yer: yer(f, "Europa (Jüpiter'in uydusu)", "Europa (Jupiter's moon)", "Europa (Jupitermond)"), gtxt: gT(f, v.g) }),
        text: X((w) => w("Jüpiter'in uydusu Europa'ya inen bir araç, {m} kg kütleli bir buz numunesini dinamometreyle tartıyor. Europa'da g = 1,3 N/kg olduğuna göre dinamometre kaç N gösterir?",
          "A lander on Jupiter's moon Europa weighs an ice sample of mass {m} kg with a spring balance. Given that g on Europa is 1.3 N/kg, what does the spring balance read, in N?",
          "Ein Landefahrzeug auf dem Jupitermond Europa wiegt eine Eisprobe der Masse {m} kg mit einem Federkraftmesser. Auf Europa ist g = 1,3 N/kg. Was zeigt der Kraftmesser in N an?")),
        steps: X((w) => [
          w("Dinamometre ağırlığı ölçer: G = m · g.", "A spring balance measures weight: G = m · g.", "Ein Federkraftmesser misst das Gewicht: G = m · g."),
          w("G = {m} · 1,3 = {=m*g:1} N.", "G = {m} · 1.3 = {=m*g:1} N.", "G = {m} · 1,3 = {=m*g:1} N.")]),
      },
    ],
  });

  // ---------- Aile "k9p1-agirlik-gezegen" (9 | kuvvet | orta): ağırlıktan kütle ya da g ----------
  QB.add({
    id: "fiz9-kuvvet-agirlik-gezegen-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k9p1-agirlik-gezegen",
    unit: "kg", decimals: 1,
    scenarios: [
      { // k1 Ay'da astronotun ağırlığından kütlesi
        vars: { g: 1.6, m: { values: [125, 135, 150] } },
        answer: "m",
        distractors: ["m * g * g", "m * g / 10", "m * g", "m * g * 10"],
        figure: (v, f) => agFig(f, { kisi: true, W: "G = " + N(f, v.m * v.g), cisim: "m = ?", yer: yer(f, "Ay", "Moon", "Mond"), gtxt: gT(f, v.g) }),
        text: X((w) => w("Ay yüzeyindeki bir astronotun giysisiyle birlikte ağırlığı {=m*g:0} N'dur. Ay'da g = 1,6 N/kg olduğuna göre astronotun giysisiyle birlikte kütlesi kaç kg'dır?",
          "On the surface of the Moon an astronaut, suit included, weighs {=m*g:0} N. Given that g on the Moon is 1.6 N/kg, what is the astronaut's mass including the suit, in kg?",
          "Auf der Mondoberfläche wiegt ein Astronaut samt Anzug {=m*g:0} N. Auf dem Mond ist g = 1,6 N/kg. Wie groß ist seine Masse samt Anzug in kg?")),
        steps: X((w) => [
          w("G = m · g → m = G / g.", "G = m · g → m = G / g.", "G = m · g → m = G / g."),
          w("m = {=m*g:0} / 1,6 = {m} kg.", "m = {=m*g:0} / 1.6 = {m} kg.", "m = {=m*g:0} / 1,6 = {m} kg.")]),
      },
      { // k2 Mars'ta gezgin robotun ağırlığından kütlesi
        vars: { g: 3.7, m: { values: [160, 200, 260] } },
        answer: "m",
        distractors: ["m * g / 10", "m * g", "m * g / 1.6", "m * 10 / g"],
        figure: (v, f) => agFig(f, { simge: "robot", W: "G = " + N(f, v.m * v.g), cisim: "m = ?", yer: yer(f, "Mars", "Mars", "Mars"), gtxt: gT(f, v.g) }),
        text: X((w) => w("Mars yüzeyindeki bir gezgin robotun ağırlığı {=m*g:0} N'dur. Mars'ta g = 3,7 N/kg olduğuna göre robotun kütlesi kaç kg'dır?",
          "A rover on the surface of Mars weighs {=m*g:0} N. Given that g on Mars is 3.7 N/kg, what is the rover's mass, in kg?",
          "Ein Rover auf der Marsoberfläche wiegt {=m*g:0} N. Auf dem Mars ist g = 3,7 N/kg. Wie groß ist seine Masse in kg?")),
        steps: X((w) => [
          w("Ağırlık kütle ile g'nin çarpımı olduğundan m = G / g.", "Since weight is mass times g, m = G / g.", "Da das Gewicht Masse mal g ist, gilt m = G / g."),
          w("m = {=m*g:0} / 3,7 = {m} kg.", "m = {=m*g:0} / 3.7 = {m} kg.", "m = {=m*g:0} / 3,7 = {m} kg.")]),
      },
      { // k3 ötegezegen: dinamometre okumasından g
        vars: { gx: { values: [4.5, 6, 7.5, 12, 15] }, m: { values: [2, 4, 5] } },
        answer: "gx", unit: "N/kg",
        distractors: ["m * gx * m", "m / (m * gx)", "m * gx / 10", "m * gx"],
        figure: (v, f) => agFig(f, { asili: true, oku: N(f, v.m * v.gx), cisim: v.m + " kg", yer: yer(f, "ötegezegen (oyun)", "exoplanet (game)", "Exoplanet (Spiel)"), gtxt: "g = ?" }),
        text: X((w) => w("Bir uzay keşif oyununda, oyuncunun indiği ötegezegende {m} kg kütleli bir cisim dinamometreye asılınca dinamometre {=m*gx:1} N gösteriyor. Bu gezegende çekim ivmesi (g) kaç N/kg'dır?",
          "In a space exploration game, on the exoplanet where the player lands, an object of mass {m} kg hung from a spring balance gives a reading of {=m*gx:1} N. What is g on this planet, in N/kg?",
          "In einem Weltraum-Entdeckungsspiel zeigt auf dem Exoplaneten, auf dem die Spielfigur landet, ein Federkraftmesser mit einem Körper der Masse {m} kg den Wert {=m*gx:1} N. Wie groß ist g auf diesem Planeten in N/kg?")),
        steps: X((w) => [
          w("Dinamometre ağırlığı gösterir: G = m · g → g = G / m.", "The spring balance shows the weight: G = m · g → g = G / m.", "Der Kraftmesser zeigt das Gewicht: G = m · g → g = G / m."),
          w("g = {=m*gx:1} / {m} = {gx} N/kg.", "g = {=m*gx:1} / {m} = {gx} N/kg.", "g = {=m*gx:1} / {m} = {gx} N/kg.")]),
      },
      { // k4 Venüs'te iniş modülünün ağırlığından kütlesi
        vars: { g: 8.9, m: { values: [500, 600, 700] } },
        answer: "m",
        distractors: ["m * g / 10", "m * g / 1.6", "m * g", "m * g / 3.7"],
        figure: (v, f) => agFig(f, { simge: "lift", W: "G = " + N(f, v.m * v.g), cisim: "m = ?", yer: yer(f, "Venüs", "Venus", "Venus"), gtxt: gT(f, v.g) }),
        text: X((w) => w("Venüs yüzeyine inen bir iniş modülünün ağırlığı {=m*g:0} N'dur. Venüs'te g = 8,9 N/kg olduğuna göre modülün kütlesi kaç kg'dır?",
          "A lander that has touched down on Venus weighs {=m*g:0} N. Given that g on Venus is 8.9 N/kg, what is the lander's mass, in kg?",
          "Ein auf der Venus gelandetes Landemodul wiegt {=m*g:0} N. Auf der Venus ist g = 8,9 N/kg. Wie groß ist seine Masse in kg?")),
        steps: X((w) => [
          w("m = G / g.", "m = G / g.", "m = G / g."),
          w("m = {=m*g:0} / 8,9 = {m} kg.", "m = {=m*g:0} / 8.9 = {m} kg.", "m = {=m*g:0} / 8,9 = {m} kg.")]),
      },
      { // k5 Europa'da numunenin dinamometre okumasından kütlesi
        vars: { g: 1.3, m: { values: [4, 6, 10] } },
        answer: "m",
        distractors: ["m * g", "m * g / 10", "m * g / 1.6", "m * g * 10"],
        figure: (v, f) => agFig(f, { asili: true, oku: N(f, v.m * v.g), cisim: "m = ?", yer: yer(f, "Europa (Jüpiter'in uydusu)", "Europa (Jupiter's moon)", "Europa (Jupitermond)"), gtxt: gT(f, v.g) }),
        text: X((w) => w("Europa'ya inen bir araçtaki dinamometreye asılan kaya numunesi için dinamometre {=m*g:1} N gösteriyor. Europa'da g = 1,3 N/kg olduğuna göre numunenin kütlesi kaç kg'dır?",
          "On a lander on Europa, a rock sample hung from a spring balance gives a reading of {=m*g:1} N. Given that g on Europa is 1.3 N/kg, what is the sample's mass, in kg?",
          "Auf einem Landefahrzeug auf Europa zeigt ein Federkraftmesser mit einer Gesteinsprobe {=m*g:1} N an. Auf Europa ist g = 1,3 N/kg. Wie groß ist die Masse der Probe in kg?")),
        steps: X((w) => [
          w("Dinamometre ağırlığı gösterir; m = G / g.", "The spring balance shows the weight; m = G / g.", "Der Kraftmesser zeigt das Gewicht; m = G / g."),
          w("m = {=m*g:1} / 1,3 = {m} kg.", "m = {=m*g:1} / 1.3 = {m} kg.", "m = {=m*g:1} / 1,3 = {m} kg.")]),
      },
    ],
  });

  // ---------- Aile "k9p1-agirlik-gezegen" (9 | kuvvet | zor): iki ortam karşılaştırması ----------
  QB.add({
    id: "fiz9-kuvvet-agirlik-gezegen-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k9p1-agirlik-gezegen",
    unit: "N", decimals: 1,
    scenarios: [
      { // k1 Dünya'daki ağırlıktan Ay'daki ağırlık
        vars: { g: 10, gA: 1.6, m: { values: [110, 130, 150] } },
        answer: "m * gA",
        distractors: ["m * g", "m * g / gA", "m * g - m * gA", "m * gA * g"],
        figure: (v, f) => agFig(f, { kisi: true, W: "G = ?", cisim: FC(f, "Dünya'da " + N(f, v.m * v.g), "on Earth " + N(f, v.m * v.g), "auf der Erde " + N(f, v.m * v.g)), yer: yer(f, "Ay", "Moon", "Mond"), gtxt: gT(f, v.gA) }),
        text: X((w) => w("Giysisiyle birlikte Dünya'daki ağırlığı {=m*g} N olan bir astronot Ay'a iniyor. Dünya'da g = 10 N/kg, Ay'da g = 1,6 N/kg olduğuna göre astronotun Ay'daki ağırlığı kaç N'dur?",
          "An astronaut who weighs {=m*g} N on Earth, suit included, lands on the Moon. Given that g = 10 N/kg on Earth and g = 1.6 N/kg on the Moon, what is the astronaut's weight on the Moon, in N?",
          "Ein Astronaut, der samt Anzug auf der Erde {=m*g} N wiegt, landet auf dem Mond. Auf der Erde ist g = 10 N/kg, auf dem Mond g = 1,6 N/kg. Wie groß ist sein Gewicht auf dem Mond in N?")),
        steps: X((w) => [
          w("Kütle değişmez: m = {=m*g} / 10 = {m} kg.", "The mass does not change: m = {=m*g} / 10 = {m} kg.", "Die Masse ändert sich nicht: m = {=m*g} / 10 = {m} kg."),
          w("Ay'da G = {m} · 1,6 = {=m*gA:1} N.", "On the Moon G = {m} · 1.6 = {=m*gA:1} N.", "Auf dem Mond G = {m} · 1,6 = {=m*gA:1} N.")]),
      },
      { // k2 Mars'taki ağırlıktan Dünya'daki ağırlık
        vars: { g: 10, gM: 3.7, m: { values: [170, 210, 270] } },
        answer: "m * g",
        distractors: ["m * gM", "m * gM * g", "m * g - m * gM", "m * g + m * gM"],
        figure: (v, f) => agFig(f, { simge: "robot", W: f.et("G (Dünya) = ?", "G (Earth) = ?", "G (Erde) = ?"), cisim: FC(f, "Mars'ta " + N(f, v.m * v.gM), "on Mars " + N(f, v.m * v.gM), "auf dem Mars " + N(f, v.m * v.gM)), yer: yer(f, "Mars → Dünya", "Mars → Earth", "Mars → Erde"), gtxt: "g(Mars) = 3,7 N/kg" }),
        text: X((w) => w("Mars'ta görev yapan bir robotun Mars'taki ağırlığı {=m*gM:0} N'dur. Robotun bir eşi Dünya'daki bir laboratuvarda test ediliyor. Mars'ta g = 3,7 N/kg, Dünya'da g = 10 N/kg olduğuna göre eş robotun Dünya'daki ağırlığı kaç N'dur?",
          "A robot working on Mars weighs {=m*gM:0} N there. An identical twin robot is being tested in a laboratory on Earth. Given that g = 3.7 N/kg on Mars and g = 10 N/kg on Earth, what is the twin's weight on Earth, in N?",
          "Ein Roboter im Einsatz auf dem Mars wiegt dort {=m*gM:0} N. Ein baugleicher Zwilling wird in einem Labor auf der Erde getestet. Auf dem Mars ist g = 3,7 N/kg, auf der Erde g = 10 N/kg. Wie groß ist das Gewicht des Zwillings auf der Erde in N?")),
        steps: X((w) => [
          w("Kütle: m = {=m*gM:0} / 3,7 = {m} kg (eş robotun kütlesi de aynı).", "Mass: m = {=m*gM:0} / 3.7 = {m} kg (the twin has the same mass).", "Masse: m = {=m*gM:0} / 3,7 = {m} kg (der Zwilling hat dieselbe Masse)."),
          w("Dünya'da G = {m} · 10 = {=m*g} N.", "On Earth G = {m} · 10 = {=m*g} N.", "Auf der Erde G = {m} · 10 = {=m*g} N.")]),
      },
      { // k3 Dünya'dan Mars'a giden astronotun ağırlığı kaç N azalır
        vars: { g: 10, gM: 3.7, m: { values: [70, 80, 90] } },
        answer: "m * g - m * gM",
        distractors: ["m * gM", "m * g", "m * (g + gM)", "m * g / gM"],
        figure: (v, f) => agFig(f, { kisi: true, W: "ΔG = ?", cisim: "m = " + v.m + " kg", yer: yer(f, "Dünya → Mars", "Earth → Mars", "Erde → Mars"), gtxt: "10 → 3,7 N/kg" }),
        text: X((w) => w("Kütlesi {m} kg olan bir astronot Dünya'dan Mars'a gidiyor. Dünya'da g = 10 N/kg, Mars'ta g = 3,7 N/kg olduğuna göre astronotun ağırlığı kaç N azalır?",
          "An astronaut of mass {m} kg travels from Earth to Mars. Given that g = 10 N/kg on Earth and g = 3.7 N/kg on Mars, by how many newtons does the astronaut's weight decrease?",
          "Ein Astronaut der Masse {m} kg reist von der Erde zum Mars. Auf der Erde ist g = 10 N/kg, auf dem Mars g = 3,7 N/kg. Um wie viele Newton nimmt sein Gewicht ab?")),
        steps: X((w) => [
          w("Dünya'da G = {m} · 10 = {=m*g} N; Mars'ta G = {m} · 3,7 = {=m*gM:1} N.", "On Earth G = {m} · 10 = {=m*g} N; on Mars G = {m} · 3.7 = {=m*gM:1} N.", "Auf der Erde G = {m} · 10 = {=m*g} N; auf dem Mars G = {m} · 3,7 = {=m*gM:1} N."),
          w("Azalma = {=m*g} − {=m*gM:1} = {=m*g-m*gM:1} N (kütle aynı kalır).", "Decrease = {=m*g} − {=m*gM:1} = {=m*g-m*gM:1} N (the mass stays the same).", "Abnahme = {=m*g} − {=m*gM:1} = {=m*g-m*gM:1} N (die Masse bleibt gleich).")]),
      },
      { // k4 dinamometre sınırı: Ay'da Dünya'dakinden kaç kg fazla ölçülebilir
        vars: { g: 10, gA: 1.6, Wm: { values: [20, 40, 50] } },
        answer: "Wm / gA - Wm / g", unit: "kg", decimals: 2,
        distractors: ["Wm / gA", "Wm / g", "Wm * (g - gA)", "Wm / (g - gA)"],
        figure: (v, f) => agFig(f, { asili: true, oku: FC(f, "en çok " + N(f, v.Wm), "max " + N(f, v.Wm), "max. " + N(f, v.Wm)), cisim: "m = ?", yer: yer(f, "Dünya ve Ay", "Earth and Moon", "Erde und Mond"), gtxt: "10 N/kg · 1,6 N/kg" }),
        text: X((w) => w("Bir dinamometre en çok {Wm} N'luk kuvvet ölçebiliyor. Bu dinamometreyle Ay'da, Dünya'dakinden en çok kaç kg daha fazla kütleli bir cisim tartılabilir? (Dünya'da g = 10 N/kg, Ay'da g = 1,6 N/kg)",
          "A spring balance can measure forces up to {Wm} N. How many kilograms more mass can be weighed with it on the Moon than on Earth, at most? (g = 10 N/kg on Earth, g = 1.6 N/kg on the Moon)",
          "Ein Federkraftmesser misst Kräfte bis höchstens {Wm} N. Um wie viele Kilogramm mehr Masse kann man damit auf dem Mond höchstens wiegen als auf der Erde? (Erde g = 10 N/kg, Mond g = 1,6 N/kg)")),
        steps: X((w) => [
          w("En büyük kütle m = G / g: Dünya'da {Wm} / 10 = {=Wm/g:1} kg, Ay'da {Wm} / 1,6 = {=Wm/gA:2} kg.", "The largest mass is m = G / g: on Earth {Wm} / 10 = {=Wm/g:1} kg, on the Moon {Wm} / 1.6 = {=Wm/gA:2} kg.", "Die größte Masse ist m = G / g: auf der Erde {Wm} / 10 = {=Wm/g:1} kg, auf dem Mond {Wm} / 1,6 = {=Wm/gA:2} kg."),
          w("Fark = {=Wm/gA:2} − {=Wm/g:1} = {=Wm/gA-Wm/g:2} kg.", "Difference = {=Wm/gA:2} − {=Wm/g:1} = {=Wm/gA-Wm/g:2} kg.", "Unterschied = {=Wm/gA:2} − {=Wm/g:1} = {=Wm/gA-Wm/g:2} kg.")]),
      },
      { // k5 Titan'daki ağırlıktan Europa'daki ağırlık
        vars: { gT: 1.4, gE: 1.3, m: { values: [5, 10, 20] } },
        answer: "m * gE", decimals: 1,
        distractors: ["m * gT", "m * gT * gE", "m * gT - m * gE", "m * 10"],
        figure: (v, f) => agFig(f, { asili: true, oku: "?", cisim: FC(f, "Titan'da " + N(f, v.m * v.gT), "on Titan " + N(f, v.m * v.gT), "auf Titan " + N(f, v.m * v.gT)), yer: yer(f, "Titan → Europa", "Titan → Europa", "Titan → Europa"), gtxt: "1,4 → 1,3 N/kg" }),
        text: X((w) => w("Bir bilim kurgu öyküsünde bir ölçüm aleti Titan'da {=m*gT:1} N ağırlığındadır. Aynı alet Europa'ya götürülürse ağırlığı kaç N olur? (Titan'da g = 1,4 N/kg, Europa'da g = 1,3 N/kg)",
          "In a science-fiction story an instrument weighs {=m*gT:1} N on Titan. What would it weigh on Europa, in N? (g = 1.4 N/kg on Titan, g = 1.3 N/kg on Europa)",
          "In einer Science-Fiction-Geschichte wiegt ein Messgerät auf Titan {=m*gT:1} N. Wie viel N würde es auf Europa wiegen? (Titan g = 1,4 N/kg, Europa g = 1,3 N/kg)")),
        steps: X((w) => [
          w("Aletin kütlesi: m = {=m*gT:1} / 1,4 = {m} kg.", "Mass of the instrument: m = {=m*gT:1} / 1.4 = {m} kg.", "Masse des Geräts: m = {=m*gT:1} / 1,4 = {m} kg."),
          w("Europa'da G = {m} · 1,3 = {=m*gE:1} N.", "On Europa G = {m} · 1.3 = {=m*gE:1} N.", "Auf Europa G = {m} · 1,3 = {=m*gE:1} N.")]),
      },
    ],
  });

  // =====================================================================================
  // Temel kuvvetlerin büyüklüklerini 10'un kuvvetleriyle karşılaştırma. Cevap üs (n) olarak istenir.
  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const ust = (n) => (n < 0 ? "⁻" : "") + String(Math.abs(n)).split("").map((c) => SUP[+c]).join("");
  const on = (n) => (n === null ? "10^?" : "10" + ust(n));
  // Üstel eksen: pts [{e (null: bilinmiyor, x yerine xe kullanılır), et}], lo..hi üs aralığı
  const oranFig = (f, o) => {
    const s = f.svg(320, 150), x0 = 30, x1 = 296, y = 96, X = (e) => x0 + ((e - o.lo) / (o.hi - o.lo)) * (x1 - x0);
    s.add(f.arrow(x0 - 8, y, x1 + 14, y, "ln", 8));
    for (let e = o.lo; e <= o.hi; e += o.adim) s.add(f.line(X(e), y - 4, X(e), y + 4, "thin"), f.text(X(e), y + 18, on(e), { cls: "mut", size: 11 }));
    o.pts.forEach((p, i) => {
      const x = X(p.e === null ? p.xe : p.e), yt = y - 22 - (i % 2) * 22;
      s.add(f.circle(x, y, 5, p.e === null ? "ghost" : "obj"), f.line(x, y - 6, x, yt + 4, "thin"), f.text(x, yt, p.et, { cls: "b", halo: true }));
    });
    s.add(f.text(x1 + 10, y + 34, "N", { a: "end", cls: "mut" }));
    if (o.cap) s.add(f.text(8, 14, o.cap, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  // Zincir karşılaştırma: kutular ve aralarında "×10ⁿ" okları
  const zincirFig = (f, adlar, oranlar, cap) => {
    const s = f.svg(320, 140), n = adlar.length, w = 62, gap = (300 - n * w) / (n - 1);
    adlar.forEach((a, i) => { const x = 10 + i * (w + gap); s.add(f.rect(x, 70, w, 34, "obj", 4), f.text(x + w / 2, 87, a, { size: 11 })); });
    oranlar.forEach((r, i) => { const xa = 10 + i * (w + gap) + w, xb = xa + gap; s.add(f.arrow(xb - 2, 62, xa + 2, 62, "acc", 7), f.text((xa + xb) / 2, 52, r, { cls: "b", halo: true, size: 12 })); });
    if (cap) s.add(f.text(8, 18, cap, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  const KF = (f, k) => FC(f, ...[["güçlü", "strong", "stark"], ["elektromanyetik", "electromagn.", "elektromagn."], ["zayıf", "weak", "schwach"], ["kütle çekim", "gravity", "Gravitation"]][k]);
  const KF2 = (f, k) => FC(f, ...[["güçlü", "strong", "stark"], ["EM", "EM", "EM"], ["zayıf", "weak", "schwach"], ["kütle ç.", "gravity", "Grav."]][k]);
  const NSOR = X((w) => w("n kaçtır?", "What is n?", "Wie groß ist n?"));

  // ---------- Aile "k9p1-temel-kuvvet-oran" (9 | kuvvet | kolay): iki kuvveti karşılaştır ----------
  QB.add({
    id: "fiz9-kuvvet-temel-kuvvet-oran-kolay", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "k9p1-temel-kuvvet-oran",
    unit: "", decimals: 0,
    scenarios: [
      { // k1 hidrojen atomu: elektriksel ve kütle çekim
        vars: { a: { values: [-8, -7] }, b: { values: [-47, -46] } },
        answer: "a - b",
        distractors: ["a - b + 1", "a - b + 2", "a - b - 1", "a - b - 2"],
        figure: (v, f) => oranFig(f, { lo: -50, hi: 0, adim: 10, pts: [{ e: v.b, et: KF(f, 3) }, { e: v.a, et: KF(f, 1) }], cap: FC(f, "hidrojen atomu: elektron–proton", "hydrogen atom: electron–proton", "Wasserstoffatom: Elektron–Proton") }),
        text: sonEk(X((w) => w("Hidrojen atomunda elektron ile proton arasındaki elektriksel çekim kuvveti yaklaşık 10<sup>{a}</sup> N, aralarındaki kütle çekim kuvveti ise yaklaşık 10<sup>{b}</sup> N'dur. Elektriksel kuvvet, kütle çekim kuvvetinin yaklaşık 10<sup>n</sup> katı olduğuna göre",
          "In a hydrogen atom the electric attraction between the electron and the proton is about 10<sup>{a}</sup> N, and the gravitational attraction between them about 10<sup>{b}</sup> N. The electric force is about 10<sup>n</sup> times the gravitational force.",
          "Im Wasserstoffatom beträgt die elektrische Anziehung zwischen Elektron und Proton etwa 10<sup>{a}</sup> N, die Gravitationsanziehung zwischen ihnen etwa 10<sup>{b}</sup> N. Die elektrische Kraft ist etwa 10<sup>n</sup>-mal so groß wie die Gravitationskraft.")), NSOR),
        steps: X((w) => [
          w("Kat sayısı = 10<sup>{a}</sup> / 10<sup>{b}</sup>; üslü sayılar bölünürken üsler çıkarılır.", "Ratio = 10<sup>{a}</sup> / 10<sup>{b}</sup>; when dividing powers, subtract the exponents.", "Verhältnis = 10<sup>{a}</sup> / 10<sup>{b}</sup>; beim Dividieren von Potenzen werden die Exponenten subtrahiert."),
          w("n = ({a}) − ({b}) = {=a-b}: atomun içinde elektriksel kuvvet kütle çekimden kat kat baskındır.", "n = ({a}) − ({b}) = {=a-b}: inside the atom the electric force overwhelmingly dominates gravity.", "n = ({a}) − ({b}) = {=a-b}: im Atom überwiegt die elektrische Kraft die Gravitation bei Weitem.")]),
      },
      { // k2 çekirdekte iki proton: güçlü nükleer ve elektriksel itme
        vars: { a: { values: [3, 4] }, b: { values: [1, 2] } },
        answer: "a - b",
        distractors: ["a + b", "a * b", "a - b + 2", "a + b + 1"],
        figure: (v, f) => oranFig(f, { lo: 0, hi: 5, adim: 1, pts: [{ e: v.b, et: KF(f, 1) }, { e: v.a, et: KF(f, 0) }], cap: FC(f, "çekirdekte yan yana iki proton", "two neighbouring protons in a nucleus", "zwei benachbarte Protonen im Kern") }),
        text: sonEk(X((w) => w("Bir atom çekirdeğinde yan yana duran iki proton arasında güçlü nükleer kuvvet yaklaşık 10<sup>{a}</sup> N'luk çekme, elektromanyetik kuvvet ise yaklaşık 10<sup>{b}</sup> N'luk itme uygulamaktadır. Güçlü nükleer kuvvet, elektriksel itmenin yaklaşık 10<sup>n</sup> katı olduğuna göre",
          "Between two neighbouring protons in an atomic nucleus, the strong nuclear force exerts an attraction of about 10<sup>{a}</sup> N, while the electromagnetic force exerts a repulsion of about 10<sup>{b}</sup> N. The strong force is about 10<sup>n</sup> times the electric repulsion.",
          "Zwischen zwei benachbarten Protonen in einem Atomkern übt die starke Kernkraft eine Anziehung von etwa 10<sup>{a}</sup> N aus, die elektromagnetische Kraft eine Abstoßung von etwa 10<sup>{b}</sup> N. Die starke Kraft ist etwa 10<sup>n</sup>-mal so groß wie die elektrische Abstoßung.")), NSOR),
        steps: X((w) => [
          w("Kat sayısı = 10<sup>{a}</sup> / 10<sup>{b}</sup> = 10<sup>{a} − {b}</sup>.", "Ratio = 10<sup>{a}</sup> / 10<sup>{b}</sup> = 10<sup>{a} − {b}</sup>.", "Verhältnis = 10<sup>{a}</sup> / 10<sup>{b}</sup> = 10<sup>{a} − {b}</sup>."),
          w("n = {=a-b}; bu yüzden güçlü kuvvet itmeyi yener ve çekirdek dağılmaz.", "n = {=a-b}; that is why the strong force beats the repulsion and the nucleus holds together.", "n = {=a-b}; deshalb überwindet die starke Kraft die Abstoßung und der Kern bleibt zusammen.")]),
      },
      { // k3 iki elektron: elektriksel itme ve kütle çekim
        vars: { a: { values: [-10, -9, -8] }, r: { values: [42, 43] } },
        answer: "r",
        distractors: ["r + 1", "r - 1", "-a", "r - a"],
        figure: (v, f) => oranFig(f, { lo: -60, hi: 0, adim: 20, pts: [{ e: v.a - v.r, et: KF(f, 3) }, { e: v.a, et: KF(f, 1) }], cap: FC(f, "iki elektron", "two electrons", "zwei Elektronen") }),
        text: sonEk(X((w) => w("Belli bir uzaklıktaki iki elektron arasındaki elektriksel itme kuvveti yaklaşık 10<sup>{a}</sup> N, kütle çekim kuvveti ise yaklaşık 10<sup>{=a-r}</sup> N'dur. Elektriksel itme, kütle çekimin yaklaşık 10<sup>n</sup> katı olduğuna göre",
          "For two electrons a certain distance apart, the electric repulsion is about 10<sup>{a}</sup> N and the gravitational attraction about 10<sup>{=a-r}</sup> N. The electric repulsion is about 10<sup>n</sup> times the gravitational attraction.",
          "Für zwei Elektronen in einem bestimmten Abstand beträgt die elektrische Abstoßung etwa 10<sup>{a}</sup> N, die Gravitationsanziehung etwa 10<sup>{=a-r}</sup> N. Die elektrische Abstoßung ist etwa 10<sup>n</sup>-mal so groß wie die Gravitationsanziehung.")), NSOR),
        steps: X((w) => [
          w("Kat sayısı = 10<sup>{a}</sup> / 10<sup>{=a-r}</sup>.", "Ratio = 10<sup>{a}</sup> / 10<sup>{=a-r}</sup>.", "Verhältnis = 10<sup>{a}</sup> / 10<sup>{=a-r}</sup>."),
          w("n = ({a}) − ({=a-r}) = {r}: iki elektron birbirini kütle çekimle çekse de elektriksel itme çok daha baskındır.", "n = ({a}) − ({=a-r}) = {r}: the electrons do attract by gravity, but the electric repulsion dominates hugely.", "n = ({a}) − ({=a-r}) = {r}: die Elektronen ziehen sich zwar durch Gravitation an, doch die elektrische Abstoßung überwiegt bei Weitem.")]),
      },
      { // k4 ders kitabı tablosu: elektromanyetik ve kütle çekim göreli şiddetleri
        vars: { c: { values: [-38, -39, -40] } },
        answer: "-2 - c",
        distractors: ["-c", "-2 - c + 1", "-c + 2", "-2 - c - 1"],
        figure: (v, f) => oranFig(f, { lo: -40, hi: 0, adim: 10, pts: [{ e: v.c, et: KF(f, 3) }, { e: -2, et: KF(f, 1) }, { e: 0, et: KF(f, 0) }], cap: FC(f, "göreli şiddetler (güçlü = 1)", "relative strengths (strong = 1)", "relative Stärken (stark = 1)") }),
        text: sonEk(X((w) => w("Bir ders kitabındaki tabloda temel kuvvetlerin göreli şiddetleri, güçlü nükleer kuvvet 1 alınarak verilmiştir: elektromanyetik kuvvet 10<sup>−2</sup>, kütle çekim kuvveti 10<sup>{c}</sup>. Bu tabloya göre elektromanyetik kuvvet kütle çekim kuvvetinden 10<sup>n</sup> kat güçlü olduğuna göre",
          "A table in a textbook gives the relative strengths of the fundamental forces, taking the strong nuclear force as 1: electromagnetic 10<sup>−2</sup>, gravitational 10<sup>{c}</sup>. According to this table the electromagnetic force is 10<sup>n</sup> times stronger than gravity.",
          "Eine Tabelle in einem Lehrbuch gibt die relativen Stärken der Grundkräfte an, wobei die starke Kernkraft 1 ist: elektromagnetisch 10<sup>−2</sup>, Gravitation 10<sup>{c}</sup>. Laut dieser Tabelle ist die elektromagnetische Kraft 10<sup>n</sup>-mal stärker als die Gravitation.")), NSOR),
        steps: X((w) => [
          w("Kat sayısı = 10<sup>−2</sup> / 10<sup>{c}</sup> = 10<sup>−2 − ({c})</sup>.", "Ratio = 10<sup>−2</sup> / 10<sup>{c}</sup> = 10<sup>−2 − ({c})</sup>.", "Verhältnis = 10<sup>−2</sup> / 10<sup>{c}</sup> = 10<sup>−2 − ({c})</sup>."),
          w("n = {=-2-c}.", "n = {=-2-c}.", "n = {=-2-c}.")]),
      },
      { // k5 tablo: güçlü ve zayıf nükleer kuvvet
        vars: { c: { values: [-5, -6, -7, -13] } },
        answer: "-c",
        distractors: ["-c + 1", "-c - 1", "-c + 2", "-2 * c"],
        figure: (v, f) => oranFig(f, { lo: -15, hi: 0, adim: 5, pts: [{ e: v.c, et: KF(f, 2) }, { e: 0, et: KF(f, 0) }], cap: FC(f, "göreli şiddetler (güçlü = 1)", "relative strengths (strong = 1)", "relative Stärken (stark = 1)") }),
        text: sonEk(X((w) => w("Bir bilim dergisindeki karşılaştırmada güçlü nükleer kuvvetin göreli şiddeti 1, zayıf nükleer kuvvetinki 10<sup>{c}</sup> olarak verilmiştir. Güçlü nükleer kuvvet, zayıf nükleer kuvvetten 10<sup>n</sup> kat güçlü olduğuna göre",
          "A comparison in a science magazine gives the relative strength of the strong nuclear force as 1 and that of the weak nuclear force as 10<sup>{c}</sup>. The strong force is 10<sup>n</sup> times stronger than the weak force.",
          "Ein Vergleich in einer Wissenschaftszeitschrift gibt die relative Stärke der starken Kernkraft mit 1 und die der schwachen Kernkraft mit 10<sup>{c}</sup> an. Die starke Kraft ist 10<sup>n</sup>-mal stärker als die schwache.")), NSOR),
        steps: X((w) => [
          w("Kat sayısı = 1 / 10<sup>{c}</sup> = 10<sup>{=-c}</sup> (1 = 10<sup>0</sup>).", "Ratio = 1 / 10<sup>{c}</sup> = 10<sup>{=-c}</sup> (1 = 10<sup>0</sup>).", "Verhältnis = 1 / 10<sup>{c}</sup> = 10<sup>{=-c}</sup> (1 = 10<sup>0</sup>)."),
          w("n = {=-c}; adına rağmen zayıf nükleer kuvvet, kütle çekimden yine de çok güçlüdür.", "n = {=-c}; despite its name, the weak force is still far stronger than gravity.", "n = {=-c}; trotz ihres Namens ist die schwache Kraft immer noch viel stärker als die Gravitation.")]),
      },
    ],
  });

  // ---------- Aile "k9p1-temel-kuvvet-oran" (9 | kuvvet | orta): bilinmeyen üs ----------
  const BSOR = (h) => X((w) => w(h + " kaçtır?", "What is " + h + "?", "Wie groß ist " + h + "?"));
  QB.add({
    id: "fiz9-kuvvet-temel-kuvvet-oran-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k9p1-temel-kuvvet-oran",
    unit: "", decimals: 0,
    scenarios: [
      { // k1 hidrojen atomu: elektriksel kuvvet ve oran → kütle çekimin üssü
        vars: { a: { values: [-8, -7] }, n: { values: [39, 40] } },
        answer: "a - n",
        distractors: ["a - n + 1", "a - n - 1", "a - n + 2", "a - n - 2"],
        figure: (v, f) => oranFig(f, { lo: -50, hi: 0, adim: 10, pts: [{ e: null, xe: v.a - v.n, et: KF(f, 3) + " ?" }, { e: v.a, et: KF(f, 1) }], cap: FC(f, "hidrojen atomu", "hydrogen atom", "Wasserstoffatom") }),
        text: sonEk(X((w) => w("Hidrojen atomunda elektron ile proton arasındaki elektriksel kuvvet yaklaşık 10<sup>{a}</sup> N'dur ve bu kuvvet aralarındaki kütle çekim kuvvetinin yaklaşık 10<sup>{n}</sup> katıdır. Kütle çekim kuvveti yaklaşık 10<sup>b</sup> N olduğuna göre",
          "In a hydrogen atom the electric force between the electron and the proton is about 10<sup>{a}</sup> N, and it is about 10<sup>{n}</sup> times the gravitational force between them. The gravitational force is about 10<sup>b</sup> N.",
          "Im Wasserstoffatom beträgt die elektrische Kraft zwischen Elektron und Proton etwa 10<sup>{a}</sup> N; sie ist etwa 10<sup>{n}</sup>-mal so groß wie die Gravitationskraft zwischen ihnen. Die Gravitationskraft beträgt etwa 10<sup>b</sup> N.")), BSOR("b")),
        steps: X((w) => [
          w("Kütle çekim = elektriksel kuvvet / 10<sup>{n}</sup> = 10<sup>{a}</sup> / 10<sup>{n}</sup>.", "Gravity = electric force / 10<sup>{n}</sup> = 10<sup>{a}</sup> / 10<sup>{n}</sup>.", "Gravitation = elektrische Kraft / 10<sup>{n}</sup> = 10<sup>{a}</sup> / 10<sup>{n}</sup>."),
          w("b = ({a}) − {n} = {=a-n}.", "b = ({a}) − {n} = {=a-n}.", "b = ({a}) − {n} = {=a-n}.")]),
      },
      { // k2 çekirdek: güçlü kuvvet ve oran → elektriksel itmenin üssü
        vars: { a: { values: [3, 4] }, n: { values: [1, 2] } },
        answer: "a - n",
        distractors: ["a + n", "a * n", "n - a + 4", "a + n + 1"],
        figure: (v, f) => oranFig(f, { lo: 0, hi: 5, adim: 1, pts: [{ e: null, xe: v.a - v.n, et: KF(f, 1) + " ?" }, { e: v.a, et: KF(f, 0) }], cap: FC(f, "çekirdekte iki proton", "two protons in a nucleus", "zwei Protonen im Kern") }),
        text: sonEk(X((w) => w("Bir çekirdekte yan yana iki proton arasındaki güçlü nükleer çekme kuvveti yaklaşık 10<sup>{a}</sup> N'dur ve aralarındaki elektriksel itmenin yaklaşık 10<sup>{n}</sup> katıdır. Elektriksel itme kuvveti yaklaşık 10<sup>b</sup> N olduğuna göre",
          "The strong nuclear attraction between two neighbouring protons in a nucleus is about 10<sup>{a}</sup> N, about 10<sup>{n}</sup> times the electric repulsion between them. The electric repulsion is about 10<sup>b</sup> N.",
          "Die starke Kernanziehung zwischen zwei benachbarten Protonen im Kern beträgt etwa 10<sup>{a}</sup> N, etwa das 10<sup>{n}</sup>-Fache der elektrischen Abstoßung zwischen ihnen. Die elektrische Abstoßung beträgt etwa 10<sup>b</sup> N.")), BSOR("b")),
        steps: X((w) => [
          w("Elektriksel itme = 10<sup>{a}</sup> / 10<sup>{n}</sup>.", "Electric repulsion = 10<sup>{a}</sup> / 10<sup>{n}</sup>.", "Elektrische Abstoßung = 10<sup>{a}</sup> / 10<sup>{n}</sup>."),
          w("b = {a} − {n} = {=a-n}.", "b = {a} − {n} = {=a-n}.", "b = {a} − {n} = {=a-n}.")]),
      },
      { // k3 iki elektron: kütle çekim ve oran → elektriksel itmenin üssü
        vars: { b: { values: [-52, -51, -50] }, n: { values: [42, 43] } },
        answer: "b + n",
        distractors: ["b + n + 1", "b + n - 1", "b + n + 2", "b + n - 2"],
        figure: (v, f) => oranFig(f, { lo: -60, hi: 0, adim: 20, pts: [{ e: v.b, et: KF(f, 3) }, { e: null, xe: v.b + v.n, et: KF(f, 1) + " ?" }], cap: FC(f, "iki elektron", "two electrons", "zwei Elektronen") }),
        text: sonEk(X((w) => w("İki elektron arasındaki kütle çekim kuvveti yaklaşık 10<sup>{b}</sup> N'dur. Aynı uzaklıkta elektriksel itme kuvveti, kütle çekimin yaklaşık 10<sup>{n}</sup> katıdır. Elektriksel itme kuvveti yaklaşık 10<sup>a</sup> N olduğuna göre",
          "The gravitational attraction between two electrons is about 10<sup>{b}</sup> N. At the same distance the electric repulsion is about 10<sup>{n}</sup> times the gravitational attraction. The electric repulsion is about 10<sup>a</sup> N.",
          "Die Gravitationsanziehung zwischen zwei Elektronen beträgt etwa 10<sup>{b}</sup> N. Im selben Abstand ist die elektrische Abstoßung etwa 10<sup>{n}</sup>-mal so groß. Die elektrische Abstoßung beträgt etwa 10<sup>a</sup> N.")), BSOR("a")),
        steps: X((w) => [
          w("Elektriksel itme = 10<sup>{b}</sup> · 10<sup>{n}</sup>; çarpımda üsler toplanır.", "Electric repulsion = 10<sup>{b}</sup> · 10<sup>{n}</sup>; when multiplying, add the exponents.", "Elektrische Abstoßung = 10<sup>{b}</sup> · 10<sup>{n}</sup>; beim Multiplizieren werden die Exponenten addiert."),
          w("a = ({b}) + {n} = {=b+n}.", "a = ({b}) + {n} = {=b+n}.", "a = ({b}) + {n} = {=b+n}.")]),
      },
      { // k4 tablo: EM / kütle çekim oranı verilmiş → kütle çekim göreli şiddeti
        vars: { n: { values: [36, 37, 38] } },
        answer: "-2 - n",
        distractors: ["-n", "-2 - n + 1", "-2 - n - 1", "-n + 2"],
        figure: (v, f) => oranFig(f, { lo: -40, hi: 0, adim: 10, pts: [{ e: null, xe: -2 - v.n, et: KF(f, 3) + " ?" }, { e: -2, et: KF(f, 1) }, { e: 0, et: KF(f, 0) }], cap: FC(f, "göreli şiddetler (güçlü = 1)", "relative strengths (strong = 1)", "relative Stärken (stark = 1)") }),
        text: sonEk(X((w) => w("Güçlü nükleer kuvvetin göreli şiddeti 1 alındığında elektromanyetik kuvvetinki 10<sup>−2</sup>'dir. Bir kaynağa göre elektromanyetik kuvvet, kütle çekim kuvvetinden 10<sup>{n}</sup> kat güçlüdür. Bu kaynağa göre kütle çekim kuvvetinin göreli şiddeti 10<sup>c</sup> olduğuna göre",
          "Taking the strong nuclear force as 1, the relative strength of the electromagnetic force is 10<sup>−2</sup>. According to one source, the electromagnetic force is 10<sup>{n}</sup> times stronger than gravity. According to this source, the relative strength of gravity is 10<sup>c</sup>.",
          "Wenn die starke Kernkraft 1 ist, beträgt die relative Stärke der elektromagnetischen Kraft 10<sup>−2</sup>. Laut einer Quelle ist die elektromagnetische Kraft 10<sup>{n}</sup>-mal stärker als die Gravitation. Laut dieser Quelle beträgt die relative Stärke der Gravitation 10<sup>c</sup>.")), BSOR("c")),
        steps: X((w) => [
          w("Kütle çekim = 10<sup>−2</sup> / 10<sup>{n}</sup>.", "Gravity = 10<sup>−2</sup> / 10<sup>{n}</sup>.", "Gravitation = 10<sup>−2</sup> / 10<sup>{n}</sup>."),
          w("c = −2 − {n} = {=-2-n}.", "c = −2 − {n} = {=-2-n}.", "c = −2 − {n} = {=-2-n}.")]),
      },
      { // k5 tablo: zayıf göreli şiddet ve zayıf/kütle çekim oranı → kütle çekim göreli şiddeti
        vars: { w: { values: [-5, -6, -13] }, n: { values: [26, 27, 32, 33] } },
        where: ["w - n >= -41", "w - n <= -37"],
        answer: "w - n",
        distractors: ["w - n + 1", "w - n - 1", "w + n - 60", "w - n + 2"],
        figure: (v, f) => oranFig(f, { lo: -40, hi: 0, adim: 10, pts: [{ e: null, xe: v.w - v.n, et: KF(f, 3) + " ?" }, { e: v.w, et: KF(f, 2) }, { e: 0, et: KF(f, 0) }], cap: FC(f, "göreli şiddetler (güçlü = 1)", "relative strengths (strong = 1)", "relative Stärken (stark = 1)") }),
        text: sonEk(X((w) => w("Bir kaynakta güçlü nükleer kuvvet 1 alınınca zayıf nükleer kuvvetin göreli şiddeti 10<sup>{w}</sup> olarak verilmiş ve zayıf nükleer kuvvetin kütle çekim kuvvetinden 10<sup>{n}</sup> kat güçlü olduğu belirtilmiştir. Bu kaynağa göre kütle çekim kuvvetinin göreli şiddeti 10<sup>c</sup> olduğuna göre",
          "Taking the strong force as 1, one source gives the relative strength of the weak nuclear force as 10<sup>{w}</sup> and states that the weak force is 10<sup>{n}</sup> times stronger than gravity. According to this source, the relative strength of gravity is 10<sup>c</sup>.",
          "Eine Quelle gibt bei starker Kraft = 1 die relative Stärke der schwachen Kernkraft mit 10<sup>{w}</sup> an und sagt, die schwache Kraft sei 10<sup>{n}</sup>-mal stärker als die Gravitation. Laut dieser Quelle beträgt die relative Stärke der Gravitation 10<sup>c</sup>.")), BSOR("c")),
        steps: X((w) => [
          w("Kütle çekim = 10<sup>{w}</sup> / 10<sup>{n}</sup>.", "Gravity = 10<sup>{w}</sup> / 10<sup>{n}</sup>.", "Gravitation = 10<sup>{w}</sup> / 10<sup>{n}</sup>."),
          w("c = ({w}) − {n} = {=w-n}.", "c = ({w}) − {n} = {=w-n}.", "c = ({w}) − {n} = {=w-n}.")]),
      },
    ],
  });

  // ---------- Aile "k9p1-temel-kuvvet-oran" (9 | kuvvet | zor): zincirleme karşılaştırma ----------
  QB.add({
    id: "fiz9-kuvvet-temel-kuvvet-oran-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k9p1-temel-kuvvet-oran",
    unit: "", decimals: 0,
    scenarios: [
      { // k1 güçlü/EM ve EM/kütle çekim → güçlü/kütle çekim
        vars: { p: { values: [1, 2] }, q: { values: [36, 37, 38] } },
        answer: "p + q",
        distractors: ["q - p", "p * q", "p + q + 1", "p + q - 1"],
        figure: (v, f) => zincirFig(f, [KF2(f, 0), KF2(f, 1), KF2(f, 3)], ["×10" + ust(v.p), "×10" + ust(v.q)], FC(f, "güçlü / kütle çekim = 10ⁿ ?", "strong / gravity = 10ⁿ ?", "stark / Gravitation = 10ⁿ ?")),
        text: sonEk(X((w) => w("Bir kaynağa göre güçlü nükleer kuvvet elektromanyetik kuvvetten 10<sup>{p}</sup> kat, elektromanyetik kuvvet de kütle çekim kuvvetinden 10<sup>{q}</sup> kat güçlüdür. Bu kaynağa göre güçlü nükleer kuvvet kütle çekim kuvvetinden 10<sup>n</sup> kat güçlü olduğuna göre",
          "According to one source, the strong nuclear force is 10<sup>{p}</sup> times stronger than the electromagnetic force, which in turn is 10<sup>{q}</sup> times stronger than gravity. According to this source, the strong force is 10<sup>n</sup> times stronger than gravity.",
          "Laut einer Quelle ist die starke Kernkraft 10<sup>{p}</sup>-mal stärker als die elektromagnetische Kraft, und diese ist 10<sup>{q}</sup>-mal stärker als die Gravitation. Laut dieser Quelle ist die starke Kraft 10<sup>n</sup>-mal stärker als die Gravitation.")), NSOR),
        steps: X((w) => [
          w("güçlü / kütle çekim = (güçlü / EM) · (EM / kütle çekim) = 10<sup>{p}</sup> · 10<sup>{q}</sup>.", "strong / gravity = (strong / EM) · (EM / gravity) = 10<sup>{p}</sup> · 10<sup>{q}</sup>.", "stark / Gravitation = (stark / EM) · (EM / Gravitation) = 10<sup>{p}</sup> · 10<sup>{q}</sup>."),
          w("Üsler toplanır: n = {p} + {q} = {=p+q}.", "Add the exponents: n = {p} + {q} = {=p+q}.", "Exponenten addieren: n = {p} + {q} = {=p+q}.")]),
      },
      { // k2 güçlü/zayıf ve EM/zayıf → güçlü/EM
        vars: { p: { values: [5, 6, 13] }, q: { values: [3, 4, 11] } },
        where: ["p - q >= 1", "p - q <= 3"],
        answer: "p - q",
        distractors: ["p + q", "q - p + 4", "p - q + 1", "p * q"],
        figure: (v, f) => zincirFig(f, [KF2(f, 0), KF2(f, 2), KF2(f, 1)], ["×10" + ust(v.p), "÷10" + ust(v.q)], FC(f, "güçlü / EM = 10ⁿ ?", "strong / EM = 10ⁿ ?", "stark / EM = 10ⁿ ?")),
        text: sonEk(X((w) => w("Bir kaynakta güçlü nükleer kuvvetin zayıf nükleer kuvvetten 10<sup>{p}</sup> kat, elektromanyetik kuvvetin ise zayıf nükleer kuvvetten 10<sup>{q}</sup> kat güçlü olduğu yazıyor. Bu kaynağa göre güçlü nükleer kuvvet elektromanyetik kuvvetten 10<sup>n</sup> kat güçlü olduğuna göre",
          "A source states that the strong nuclear force is 10<sup>{p}</sup> times stronger than the weak nuclear force, and the electromagnetic force is 10<sup>{q}</sup> times stronger than the weak force. According to this source, the strong force is 10<sup>n</sup> times stronger than the electromagnetic force.",
          "Eine Quelle gibt an, die starke Kernkraft sei 10<sup>{p}</sup>-mal stärker als die schwache Kernkraft und die elektromagnetische Kraft 10<sup>{q}</sup>-mal stärker als die schwache. Laut dieser Quelle ist die starke Kraft 10<sup>n</sup>-mal stärker als die elektromagnetische.")), NSOR),
        steps: X((w) => [
          w("güçlü / EM = (güçlü / zayıf) / (EM / zayıf) = 10<sup>{p}</sup> / 10<sup>{q}</sup>.", "strong / EM = (strong / weak) / (EM / weak) = 10<sup>{p}</sup> / 10<sup>{q}</sup>.", "stark / EM = (stark / schwach) / (EM / schwach) = 10<sup>{p}</sup> / 10<sup>{q}</sup>."),
          w("n = {p} − {q} = {=p-q}.", "n = {p} − {q} = {=p-q}.", "n = {p} − {q} = {=p-q}.")]),
      },
      { // k3 proton–proton oranından elektron–proton oranına
        vars: { p: { values: [35, 36] }, k: { values: [3] } },
        answer: "p + k",
        distractors: ["p - k", "p", "p + k + 1", "p * k"],
        figure: (v, f) => zincirFig(f, [FC(f, "p–p", "p–p", "p–p"), FC(f, "e–p", "e–p", "e–p")], ["?"], FC(f, "p–p: elektrik / kütle çekim = 10" + ust(v.p), "p–p: electric / gravity = 10" + ust(v.p), "p–p: elektrisch / Gravitation = 10" + ust(v.p))),
        text: sonEk(X((w) => w("Belli bir uzaklıktaki iki proton arasındaki elektriksel kuvvet, kütle çekim kuvvetinin yaklaşık 10<sup>{p}</sup> katıdır. Protonlardan biri yerine aynı uzaklığa bir elektron konuyor: elektronun yükünün büyüklüğü protonunkine eşittir, kütlesi ise protonunkinin yaklaşık 10<sup>−{k}</sup> katıdır. Kütle çekim kuvveti kütleyle orantılı olarak azaldığına göre, elektron–proton çifti için elektriksel kuvvet kütle çekimin 10<sup>n</sup> katıdır.",
          "For two protons a certain distance apart, the electric force is about 10<sup>{p}</sup> times the gravitational force. One proton is replaced by an electron at the same distance: the electron's charge has the same size as the proton's, but its mass is about 10<sup>−{k}</sup> times the proton's. Since the gravitational force decreases in proportion to mass, for the electron–proton pair the electric force is 10<sup>n</sup> times the gravitational force.",
          "Für zwei Protonen in einem bestimmten Abstand ist die elektrische Kraft etwa 10<sup>{p}</sup>-mal so groß wie die Gravitationskraft. Ein Proton wird im selben Abstand durch ein Elektron ersetzt: seine Ladung ist gleich groß, seine Masse aber nur etwa das 10<sup>−{k}</sup>-Fache der Protonenmasse. Da die Gravitationskraft proportional zur Masse abnimmt, ist für das Elektron–Proton-Paar die elektrische Kraft 10<sup>n</sup>-mal so groß wie die Gravitationskraft.")), NSOR),
        steps: X((w) => [
          w("Yük aynı → elektriksel kuvvet değişmez; kütle 10<sup>{k}</sup> kat azalır → kütle çekim 10<sup>{k}</sup> kat azalır.", "Same charge → the electric force is unchanged; the mass is 10<sup>{k}</sup> times smaller → gravity is 10<sup>{k}</sup> times smaller.", "Gleiche Ladung → die elektrische Kraft bleibt gleich; die Masse ist 10<sup>{k}</sup>-mal kleiner → die Gravitation ist 10<sup>{k}</sup>-mal kleiner."),
          w("Oran 10<sup>{k}</sup> kat büyür: n = {p} + {k} = {=p+k}.", "The ratio grows 10<sup>{k}</sup>-fold: n = {p} + {k} = {=p+k}.", "Das Verhältnis wächst um das 10<sup>{k}</sup>-Fache: n = {p} + {k} = {=p+k}.")]),
      },
      { // k4 çekirdekte üç kuvvet: EM ölçümü, güçlü/EM oranı ve kütle çekim → güçlü/kütle çekim
        vars: { b: { values: [1, 2] }, p: { values: [1, 2] }, c: { values: [-34, -33] } },
        answer: "b + p - c",
        distractors: ["b + p + 1 - c", "p - c", "b - c", "b + p - c + 1"],
        figure: (v, f) => oranFig(f, { lo: -40, hi: 5, adim: 10, pts: [{ e: v.c, et: KF(f, 3) }, { e: v.b, et: KF(f, 1) }, { e: null, xe: v.b + v.p, et: KF(f, 0) + " ?" }], cap: FC(f, "çekirdekte iki proton", "two protons in a nucleus", "zwei Protonen im Kern") }),
        text: sonEk(X((w) => w("Bir çekirdekte yan yana iki proton arasındaki elektriksel itme yaklaşık 10<sup>{b}</sup> N, kütle çekim kuvveti yaklaşık 10<sup>{c}</sup> N'dur. Güçlü nükleer kuvvet ise elektriksel itmenin yaklaşık 10<sup>{p}</sup> katıdır. Güçlü nükleer kuvvet, aynı iki proton arasındaki kütle çekim kuvvetinin 10<sup>n</sup> katı olduğuna göre",
          "Between two neighbouring protons in a nucleus, the electric repulsion is about 10<sup>{b}</sup> N and the gravitational attraction about 10<sup>{c}</sup> N. The strong nuclear force is about 10<sup>{p}</sup> times the electric repulsion. The strong force is 10<sup>n</sup> times the gravitational force between the same two protons.",
          "Zwischen zwei benachbarten Protonen im Kern beträgt die elektrische Abstoßung etwa 10<sup>{b}</sup> N, die Gravitationsanziehung etwa 10<sup>{c}</sup> N. Die starke Kernkraft ist etwa das 10<sup>{p}</sup>-Fache der elektrischen Abstoßung. Die starke Kraft ist das 10<sup>n</sup>-Fache der Gravitationskraft zwischen denselben Protonen.")), NSOR),
        steps: X((w) => [
          w("Güçlü kuvvet = 10<sup>{b}</sup> · 10<sup>{p}</sup> = 10<sup>{=b+p}</sup> N.", "Strong force = 10<sup>{b}</sup> · 10<sup>{p}</sup> = 10<sup>{=b+p}</sup> N.", "Starke Kraft = 10<sup>{b}</sup> · 10<sup>{p}</sup> = 10<sup>{=b+p}</sup> N."),
          w("n = {=b+p} − ({c}) = {=b+p-c}.", "n = {=b+p} − ({c}) = {=b+p-c}.", "n = {=b+p} − ({c}) = {=b+p-c}.")]),
      },
      { // k5 üç halkalı zincir: güçlü/EM, EM/zayıf, zayıf/kütle çekim
        vars: { p: { values: [1, 2] }, q: { values: [3, 4, 11] }, r: { values: [25, 27, 32] } },
        where: ["p + q + r >= 36", "p + q + r <= 41"],
        answer: "p + q + r",
        distractors: ["p * q + r", "q + r - p", "p + q + r + 1", "r - q"],
        figure: (v, f) => zincirFig(f, [KF2(f, 0), KF2(f, 1), KF2(f, 2), KF2(f, 3)], ["×10" + ust(v.p), "×10" + ust(v.q), "×10" + ust(v.r)], FC(f, "güçlü / kütle çekim = 10ⁿ ?", "strong / gravity = 10ⁿ ?", "stark / Gravitation = 10ⁿ ?")),
        text: sonEk(X((w) => w("Bir sunumda temel kuvvetler zincir hâlinde karşılaştırılıyor: güçlü nükleer kuvvet elektromanyetik kuvvetten 10<sup>{p}</sup> kat, elektromanyetik kuvvet zayıf nükleer kuvvetten 10<sup>{q}</sup> kat, zayıf nükleer kuvvet de kütle çekim kuvvetinden 10<sup>{r}</sup> kat güçlüdür. Bu sunuma göre güçlü nükleer kuvvet kütle çekim kuvvetinden 10<sup>n</sup> kat güçlü olduğuna göre",
          "A presentation compares the fundamental forces in a chain: the strong nuclear force is 10<sup>{p}</sup> times stronger than the electromagnetic force, which is 10<sup>{q}</sup> times stronger than the weak nuclear force, which in turn is 10<sup>{r}</sup> times stronger than gravity. According to this presentation, the strong force is 10<sup>n</sup> times stronger than gravity.",
          "Ein Vortrag vergleicht die Grundkräfte als Kette: Die starke Kernkraft ist 10<sup>{p}</sup>-mal stärker als die elektromagnetische, diese 10<sup>{q}</sup>-mal stärker als die schwache Kernkraft und diese 10<sup>{r}</sup>-mal stärker als die Gravitation. Laut diesem Vortrag ist die starke Kraft 10<sup>n</sup>-mal stärker als die Gravitation.")), NSOR),
        steps: X((w) => [
          w("güçlü / kütle çekim = 10<sup>{p}</sup> · 10<sup>{q}</sup> · 10<sup>{r}</sup>.", "strong / gravity = 10<sup>{p}</sup> · 10<sup>{q}</sup> · 10<sup>{r}</sup>.", "stark / Gravitation = 10<sup>{p}</sup> · 10<sup>{q}</sup> · 10<sup>{r}</sup>."),
          w("n = {p} + {q} + {r} = {=p+q+r}.", "n = {p} + {q} + {r} = {=p+q+r}.", "n = {p} + {q} + {r} = {=p+q+r}.")]),
      },
    ],
  });

  // =====================================================================================
  // Ağırlığı yenme sahnesi: üstte mıknatıs / tarak / balon / vinç elektromıknatısı, altta cisim;
  // yukarı F oku, aşağı G oku. o: {ust, cisim, F, G, cap, alt (dinamometre + altta mıknatıs), oku}
  const cekFig = (f, o) => {
    const s = f.svg(300, 224), cx = 150;
    if (o.alt) {
      s.add(f.line(100, 10, 200, 10), f.dinamometre(cx, 10, o.oku), f.box(cx - 26, 84, 52, 30, o.cisim),
        f.rect(cx - 30, 168, 30, 22, "obj"), f.rect(cx, 168, 30, 22, "ghost"), f.text(cx - 15, 179, "N", { cls: "b" }), f.text(cx + 15, 179, "S", { cls: "b" }),
        f.arrow(cx + 44, 100, cx + 44, 150, "acc", 8), f.text(cx + 52, 128, o.F, { a: "start", cls: "b", halo: true }),
        f.arrow(cx - 44, 100, cx - 44, 150, "acc", 8), f.text(cx - 52, 128, o.G, { a: "end", cls: "b", halo: true }));
      if (o.cap) s.add(f.text(8, 214, o.cap, { a: "start", cls: "mut", halo: true }));
      return s;
    }
    if (o.ust === "miknatis") s.add(f.rect(cx - 40, 24, 40, 26, "obj"), f.rect(cx, 24, 40, 26, "ghost"), f.text(cx - 20, 37, "N", { cls: "b" }), f.text(cx + 20, 37, "S", { cls: "b" }));
    else if (o.ust === "tarak") { s.add(f.rect(cx - 50, 26, 100, 10, "obj", 2)); for (let i = 0; i < 12; i++) s.add(f.line(cx - 46 + i * 8, 36, cx - 46 + i * 8, 48, "thin")); }
    else if (o.ust === "balon") s.add(f.circle(cx, 34, 24, "obj"), f.line(cx, 58, cx - 6, 70, "thin"));
    else if (o.ust === "vinc") s.add(f.line(cx, 0, cx, 22), f.rect(cx - 46, 22, 92, 22, "obj", 3), f.line(cx - 38, 28, cx - 38, 40, "thin"), f.line(cx - 28, 28, cx - 28, 40, "thin"), f.line(cx + 28, 28, cx + 28, 40, "thin"), f.line(cx + 38, 28, cx + 38, 40, "thin"));
    s.add(o.vinc ? f.car(cx - 30, 150, 60) : f.box(cx - 22, 120, 44, 26, o.cisim));
    s.add(f.arrow(cx + 40, 132, cx + 40, 78, "acc", 8), f.text(cx + 48, 102, o.F, { a: "start", cls: "b", halo: true }));
    s.add(f.arrow(cx - 40, 132, cx - 40, 190, "acc", 8), f.text(cx - 48, 166, o.G, { a: "end", cls: "b", halo: true }));
    if (o.cap) s.add(f.text(8, 214, o.cap, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  const mN = (f, v) => f.n(v) + " mN";

  // ---------- Aile "k9p1-cekimi-yenme" (9 | kuvvet | kolay): ağırlığı yenmek için en küçük kuvvet ----------
  QB.add({
    id: "fiz9-kuvvet-cekimi-yenme-kolay", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "k9p1-cekimi-yenme",
    unit: "mN", decimals: 2,
    scenarios: [
      { // k1 mıknatıs ataç
        vars: { m: { values: [0.5, 1, 1.5, 2] } },
        answer: "m * 10",
        distractors: ["m", "m * 100", "m / 10", "m * 1000"],
        figure: (v, f) => cekFig(f, { ust: "miknatis", cisim: FC(f, "ataç", "clip", "Klammer"), F: "F ≥ ?", G: "G", cap: "m = " + f.n(v.m) + " g" }),
        text: sonEk(X((w) => w("Masada duran {m} g kütleli bir çelik ataç, üstten yaklaştırılan bir mıknatısla yukarı kaldırılmak isteniyor. Mıknatısın atacı yerden kaldırabilmesi için atacı en az kaç mN'luk manyetik kuvvetle çekmesi gerekir? (1 N = 1000 mN)",
          "A steel paper clip of mass {m} g lies on a table and is to be lifted by a magnet brought close from above. What is the smallest magnetic force, in mN, with which the magnet must pull the clip to lift it off the table? (1 N = 1000 mN)",
          "Eine Stahlbüroklammer mit {m} g liegt auf einem Tisch und soll mit einem von oben genäherten Magneten angehoben werden. Mit welcher Magnetkraft muss der Magnet die Klammer mindestens anziehen, damit sie abhebt, in mN? (1 N = 1000 mN)")), G10),
        steps: X((w) => [
          w("Atacın ağırlığı: G = m · g = {=m/1000} kg · 10 N/kg = {=m/100} N = {=m*10} mN.", "Weight of the clip: G = m · g = {=m/1000} kg · 10 N/kg = {=m/100} N = {=m*10} mN.", "Gewicht der Klammer: G = m · g = {=m/1000} kg · 10 N/kg = {=m/100} N = {=m*10} mN."),
          w("Manyetik kuvvet en az ağırlık kadar olmalı: F = {=m*10} mN. Küçük bir mıknatıs, bütün Dünya'nın kütle çekimini yenebilir.", "The magnetic force must at least equal the weight: F = {=m*10} mN. A small magnet can beat the gravity of the whole Earth.", "Die Magnetkraft muss mindestens gleich dem Gewicht sein: F = {=m*10} mN. Ein kleiner Magnet besiegt die Gravitation der ganzen Erde.")]),
      },
      { // k2 tarak kâğıt parçası
        vars: { m: { values: [20, 30, 50, 80] } },
        answer: "m / 100",
        distractors: ["m / 10", "m", "m / 1000", "m * 10"],
        figure: (v, f) => cekFig(f, { ust: "tarak", cisim: FC(f, "kâğıt", "paper", "Papier"), F: "F ≥ ?", G: "G", cap: "m = " + f.n(v.m) + " mg" }),
        text: sonEk(X((w) => w("Kuru saça sürtülen plastik bir tarak, masadaki {m} mg kütleli küçük bir kâğıt parçasının üstüne tutuluyor. Kâğıdın masadan kalkabilmesi için tarağın kâğıda uyguladığı elektriksel kuvvet en az kaç mN olmalıdır? (1 g = 1000 mg; 1 N = 1000 mN)",
          "A plastic comb rubbed on dry hair is held above a small piece of paper of mass {m} mg lying on a table. What is the smallest electric force, in mN, that the comb must exert on the paper to lift it? (1 g = 1000 mg; 1 N = 1000 mN)",
          "Ein an trockenem Haar geriebener Plastikkamm wird über ein Papierstückchen mit {m} mg auf dem Tisch gehalten. Wie groß muss die elektrische Kraft des Kamms auf das Papier mindestens sein, damit es abhebt, in mN? (1 g = 1000 mg; 1 N = 1000 mN)")), G10),
        steps: X((w) => [
          w("Kütle {m} mg = {=m/1000000} kg; ağırlık G = {=m/1000000} · 10 = {=m/100000} N = {=m/100} mN.", "Mass {m} mg = {=m/1000000} kg; weight G = {=m/1000000} · 10 = {=m/100000} N = {=m/100} mN.", "Masse {m} mg = {=m/1000000} kg; Gewicht G = {=m/1000000} · 10 = {=m/100000} N = {=m/100} mN."),
          w("Elektriksel kuvvet en az {=m/100} mN olmalıdır.", "The electric force must be at least {=m/100} mN.", "Die elektrische Kraft muss mindestens {=m/100} mN betragen.")]),
      },
      { // k3 hurdalıkta elektromıknatıs: araba
        vars: { m: { values: [900, 1100, 1300] } },
        answer: "m * 10", unit: "N", decimals: 0,
        distractors: ["m", "m * 100", "m / 10", "m * 1.6"],
        figure: (v, f) => cekFig(f, { ust: "vinc", vinc: true, F: "F ≥ ?", G: "G", cap: FC(f, "hurda araba: " + v.m + " kg", "scrap car: " + v.m + " kg", "Schrottauto: " + v.m + " kg") }),
        text: sonEk(X((w) => w("Bir hurdalıkta vincin ucundaki elektromıknatıs, {m} kg kütleli eski bir arabayı yerden kaldıracaktır. Elektromıknatısın arabaya uygulaması gereken en küçük manyetik kuvvet kaç N'dur?",
          "At a scrapyard the electromagnet on a crane is going to lift an old car of mass {m} kg off the ground. What is the smallest magnetic force, in N, that the electromagnet must exert on the car?",
          "Auf einem Schrottplatz soll der Elektromagnet eines Krans ein altes Auto mit {m} kg vom Boden heben. Welche Magnetkraft muss der Elektromagnet mindestens auf das Auto ausüben, in N?")), G10),
        steps: X((w) => [
          w("Arabanın ağırlığı G = {m} · 10 = {=m*10} N.", "Weight of the car G = {m} · 10 = {=m*10} N.", "Gewicht des Autos G = {m} · 10 = {=m*10} N."),
          w("Kaldırmak için manyetik kuvvet en az {=m*10} N olmalıdır.", "To lift it, the magnetic force must be at least {=m*10} N.", "Zum Anheben muss die Magnetkraft mindestens {=m*10} N betragen.")]),
      },
      { // k4 sürtülmüş balon köpük top
        vars: { m: { values: [0.2, 0.3, 0.4] } },
        answer: "m * 10",
        distractors: ["m", "m * 100", "m / 10", "m * 1000"],
        figure: (v, f) => cekFig(f, { ust: "balon", cisim: FC(f, "köpük", "foam", "Schaum"), F: "F ≥ ?", G: "G", cap: "m = " + f.n(v.m) + " g" }),
        text: sonEk(X((w) => w("Yün kazağa sürtülen bir balon, masadaki {m} g kütleli küçük bir köpük topun üstüne tutuluyor. Topun masadan kalkması için balonun topa uyguladığı elektriksel kuvvet en az kaç mN olmalıdır? (1 N = 1000 mN)",
          "A balloon rubbed on a woollen jumper is held above a small foam ball of mass {m} g on a table. What is the smallest electric force, in mN, that the balloon must exert on the ball to lift it? (1 N = 1000 mN)",
          "Ein an einem Wollpullover geriebener Luftballon wird über eine kleine Schaumstoffkugel mit {m} g auf dem Tisch gehalten. Wie groß muss die elektrische Kraft des Ballons auf die Kugel mindestens sein, damit sie abhebt, in mN? (1 N = 1000 mN)")), G10),
        steps: X((w) => [
          w("Topun ağırlığı G = {=m/1000} kg · 10 N/kg = {=m/100} N = {=m*10} mN.", "Weight of the ball G = {=m/1000} kg · 10 N/kg = {=m/100} N = {=m*10} mN.", "Gewicht der Kugel G = {=m/1000} kg · 10 N/kg = {=m/100} N = {=m*10} mN."),
          w("Elektriksel kuvvet en az {=m*10} mN olmalıdır.", "The electric force must be at least {=m*10} mN.", "Die elektrische Kraft muss mindestens {=m*10} mN betragen.")]),
      },
      { // k5 Ay'da mıknatısla cıvata kaldırma
        vars: { m: { values: [5, 10, 20] } },
        answer: "m * 1.6",
        distractors: ["m * 10", "m", "m / 1.6", "m * 16"],
        figure: (v, f) => cekFig(f, { ust: "miknatis", cisim: FC(f, "cıvata", "bolt", "Schraube"), F: "F ≥ ?", G: "G", cap: FC(f, "Ay · m = " + f.n(v.m) + " g", "Moon · m = " + f.n(v.m) + " g", "Mond · m = " + f.n(v.m) + " g") }),
        text: X((w) => w("Ay'daki bir astronot, yere düşen {m} g kütleli çelik bir cıvatayı mıknatıslı bir çubukla almak istiyor. Mıknatısın cıvatayı yerden kaldırabilmesi için uygulaması gereken en küçük manyetik kuvvet kaç mN'dur? (Ay'da g = 1,6 N/kg; 1 N = 1000 mN)",
          "An astronaut on the Moon wants to pick up a steel bolt of mass {m} g that has fallen to the ground, using a magnetic rod. What is the smallest magnetic force, in mN, needed to lift the bolt? (On the Moon g = 1.6 N/kg; 1 N = 1000 mN)",
          "Eine Astronautin auf dem Mond will eine heruntergefallene Stahlschraube mit {m} g mit einem Magnetstab aufheben. Welche Magnetkraft ist mindestens nötig, um die Schraube anzuheben, in mN? (Auf dem Mond g = 1,6 N/kg; 1 N = 1000 mN)")),
        steps: X((w) => [
          w("Cıvatanın Ay'daki ağırlığı G = {=m/1000} kg · 1,6 N/kg = {=m*1.6/1000} N.", "Weight of the bolt on the Moon G = {=m/1000} kg · 1.6 N/kg = {=m*1.6/1000} N.", "Gewicht der Schraube auf dem Mond G = {=m/1000} kg · 1,6 N/kg = {=m*1.6/1000} N."),
          w("En küçük manyetik kuvvet {=m*1.6} mN.", "Smallest magnetic force {=m*1.6} mN.", "Kleinste Magnetkraft {=m*1.6} mN.")]),
      },
    ],
  });

  // ---------- Aile "k9p1-cekimi-yenme" (9 | kuvvet | orta): kuvvet verilmiş, kaldırılabilen kütle ----------
  QB.add({
    id: "fiz9-kuvvet-cekimi-yenme-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k9p1-cekimi-yenme",
    unit: "g", decimals: 0,
    scenarios: [
      { // k1 mıknatıs zincir hâlinde kaç ataç taşır
        vars: { m: { values: [1, 1.5, 2] }, n: { values: [3, 4, 6] } },
        answer: "n", unit: { tr: "ataç", en: "clips", de: "Klammern" },
        distractors: ["n * 10", "n + 1", "n * m", "n * m * 10"],
        figure: (v, f) => cekFig(f, { ust: "miknatis", cisim: FC(f, "? ataç", "? clips", "? Kl."), F: mN(f, v.n * v.m * 10), G: FC(f, "her biri " + f.n(v.m) + " g", "each " + f.n(v.m) + " g", "je " + f.n(v.m) + " g") }),
        text: sonEk(X((w) => w("Bir mıknatıs, kendisine asılı cisimleri en çok {=n*m*10} mN'luk kuvvetle tutabiliyor. Her biri {m} g kütleli çelik ataçlar mıknatısa birbirine eklenerek asılıyor. Mıknatıs en çok kaç atacı tutabilir? (1 N = 1000 mN)",
          "A magnet can hold objects hanging from it with a force of at most {=n*m*10} mN. Steel paper clips of {m} g each are hung from it one after another. At most how many clips can the magnet hold? (1 N = 1000 mN)",
          "Ein Magnet kann daranhängende Körper mit höchstens {=n*m*10} mN halten. Stahlbüroklammern mit je {m} g werden nacheinander daran gehängt. Wie viele Klammern kann der Magnet höchstens halten? (1 N = 1000 mN)")), G10),
        steps: X((w) => [
          w("Bir atacın ağırlığı = {=m/1000} kg · 10 N/kg = {=m*10} mN.", "Weight of one clip = {=m/1000} kg · 10 N/kg = {=m*10} mN.", "Gewicht einer Klammer = {=m/1000} kg · 10 N/kg = {=m*10} mN."),
          w("Ataç sayısı = {=n*m*10} / {=m*10} = {n}.", "Number of clips = {=n*m*10} / {=m*10} = {n}.", "Anzahl der Klammern = {=n*m*10} / {=m*10} = {n}.")]),
      },
      { // k2 tarak en çok kaç mg kâğıt kaldırır
        vars: { F: { values: [0.3, 0.5, 0.8] } },
        answer: "F * 100", unit: "mg",
        distractors: ["F * 10", "F * 1000", "F", "F / 10"],
        figure: (v, f) => cekFig(f, { ust: "tarak", cisim: "m = ?", F: mN(f, v.F), G: "G" }),
        text: sonEk(X((w) => w("Saça sürtülen bir tarak, altındaki küçük kâğıt parçasına en çok {F} mN'luk elektriksel kuvvet uygulayabiliyor. Tarak, masadan en çok kaç mg kütleli bir kâğıt parçasını kaldırabilir? (1 g = 1000 mg; 1 N = 1000 mN)",
          "A comb rubbed on hair can exert an electric force of at most {F} mN on a small piece of paper below it. What is the largest mass, in mg, of a piece of paper that the comb can lift off the table? (1 g = 1000 mg; 1 N = 1000 mN)",
          "Ein an Haar geriebener Kamm kann auf ein Papierstückchen darunter höchstens {F} mN elektrische Kraft ausüben. Welche Masse darf ein Papierstückchen höchstens haben, damit der Kamm es anhebt, in mg? (1 g = 1000 mg; 1 N = 1000 mN)")), G10),
        steps: X((w) => [
          w("Kaldırma sınırında ağırlık = kuvvet: G = {F} mN = {=F/1000} N.", "At the limit the weight equals the force: G = {F} mN = {=F/1000} N.", "An der Grenze ist das Gewicht gleich der Kraft: G = {F} mN = {=F/1000} N."),
          w("m = G / g = {=F/1000} / 10 = {=F/10000} kg = {=F*100} mg.", "m = G / g = {=F/1000} / 10 = {=F/10000} kg = {=F*100} mg.", "m = G / g = {=F/1000} / 10 = {=F/10000} kg = {=F*100} mg.")]),
      },
      { // k3 vinç elektromıknatısı en çok kaç kg kaldırır
        vars: { F: { values: [12000, 15000, 18000] } },
        answer: "F / 10", unit: "kg",
        distractors: ["F", "F / 100", "F * 10", "F / 1.6"],
        figure: (v, f) => cekFig(f, { ust: "vinc", vinc: true, F: N(f, v.F), G: "m = ?", cap: FC(f, "hurdalık vinci", "scrapyard crane", "Schrottplatzkran") }),
        text: sonEk(X((w) => w("Bir hurdalık vincinin elektromıknatısı demir cisimlere en çok {F} N'luk manyetik kuvvet uygulayabiliyor. Bu elektromıknatıs yerden en çok kaç kg kütleli bir demir yığınını kaldırabilir?",
          "The electromagnet of a scrapyard crane can exert a magnetic force of at most {F} N on iron objects. What is the largest mass, in kg, of a heap of iron that it can lift off the ground?",
          "Der Elektromagnet eines Schrottplatzkrans kann auf Eisenteile höchstens {F} N Magnetkraft ausüben. Welche Masse darf ein Eisenhaufen höchstens haben, damit er ihn vom Boden hebt, in kg?")), G10),
        steps: X((w) => [
          w("Sınırda ağırlık = manyetik kuvvet: G = {F} N.", "At the limit the weight equals the magnetic force: G = {F} N.", "An der Grenze ist das Gewicht gleich der Magnetkraft: G = {F} N."),
          w("m = G / g = {F} / 10 = {=F/10} kg.", "m = G / g = {F} / 10 = {=F/10} kg.", "m = G / g = {F} / 10 = {=F/10} kg.")]),
      },
      { // k4 balon kaç köpük top kaldırır
        vars: { m: { values: [0.2, 0.3] }, n: { values: [2, 3, 5] } },
        answer: "n", unit: { tr: "top", en: "balls", de: "Kugeln" },
        distractors: ["n * 10", "n + 1", "n * m * 10", "n * 2"],
        figure: (v, f) => cekFig(f, { ust: "balon", cisim: FC(f, "? top", "? balls", "? Kugeln"), F: mN(f, v.n * v.m * 10), G: FC(f, "her biri " + f.n(v.m) + " g", "each " + f.n(v.m) + " g", "je " + f.n(v.m) + " g") }),
        text: sonEk(X((w) => w("Sürtülmüş bir balon, altına yapışan köpük toplara toplam en çok {=n*m*10} mN'luk elektriksel kuvvet uygulayabiliyor. Her biri {m} g kütleli köpük toplardan balon en çok kaç tanesini havada tutabilir? (1 N = 1000 mN)",
          "A rubbed balloon can exert a total electric force of at most {=n*m*10} mN on the foam balls clinging to it. At most how many foam balls of {m} g each can the balloon hold up? (1 N = 1000 mN)",
          "Ein geriebener Luftballon kann auf daran haftende Schaumstoffkugeln insgesamt höchstens {=n*m*10} mN elektrische Kraft ausüben. Wie viele Kugeln mit je {m} g kann der Ballon höchstens halten? (1 N = 1000 mN)")), G10),
        steps: X((w) => [
          w("Bir topun ağırlığı = {=m/1000} · 10 N = {=m*10} mN.", "Weight of one ball = {=m/1000} · 10 N = {=m*10} mN.", "Gewicht einer Kugel = {=m/1000} · 10 N = {=m*10} mN."),
          w("Top sayısı = {=n*m*10} / {=m*10} = {n}.", "Number of balls = {=n*m*10} / {=m*10} = {n}.", "Anzahl der Kugeln = {=n*m*10} / {=m*10} = {n}.")]),
      },
      { // k5 Ay'da mıknatıs en çok kaç g kaldırır
        vars: { F: { values: [16, 32, 48] } },
        answer: "F / 1.6",
        distractors: ["F / 10", "F * 1.6", "F", "F * 10"],
        figure: (v, f) => cekFig(f, { ust: "miknatis", cisim: "m = ?", F: mN(f, v.F), G: "G", cap: FC(f, "Ay", "Moon", "Mond") }),
        text: X((w) => w("Ay'daki bir astronotun mıknatıslı çubuğu, çelik cisimlere en çok {F} mN'luk kuvvet uygulayabiliyor. Bu çubukla Ay yüzeyinden en çok kaç g kütleli bir çelik parça kaldırılabilir? (Ay'da g = 1,6 N/kg; 1 N = 1000 mN)",
          "An astronaut's magnetic rod on the Moon can exert a force of at most {F} mN on steel objects. What is the largest mass, in g, of a steel part that can be lifted from the lunar surface with it? (On the Moon g = 1.6 N/kg; 1 N = 1000 mN)",
          "Der Magnetstab einer Astronautin auf dem Mond kann auf Stahlteile höchstens {F} mN ausüben. Welche Masse darf ein Stahlteil höchstens haben, damit sie es damit von der Mondoberfläche heben kann, in g? (Auf dem Mond g = 1,6 N/kg; 1 N = 1000 mN)")),
        steps: X((w) => [
          w("Sınırda Ay'daki ağırlık = {F} mN = {=F/1000} N.", "At the limit the weight on the Moon = {F} mN = {=F/1000} N.", "An der Grenze ist das Gewicht auf dem Mond = {F} mN = {=F/1000} N."),
          w("m = {=F/1000} / 1,6 = {=F/1600} kg = {=F/1.6} g.", "m = {=F/1000} / 1.6 = {=F/1600} kg = {=F/1.6} g.", "m = {=F/1000} / 1,6 = {=F/1600} kg = {=F/1.6} g.")]),
      },
    ],
  });

  // ---------- Aile "k9p1-cekimi-yenme" (9 | kuvvet | zor): iki adım ----------
  QB.add({
    id: "fiz9-kuvvet-cekimi-yenme-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k9p1-cekimi-yenme",
    unit: "N", decimals: 2,
    scenarios: [
      { // k1 Dünya'da n ataç taşıyan mıknatıs Ay'da kaç ataç taşır
        vars: { n: { values: [4, 8, 12] }, m: { values: [1, 2] } },
        answer: "n * 10 / 1.6", unit: { tr: "ataç", en: "clips", de: "Klammern" }, decimals: 0,
        distractors: ["n", "n * 1.6", "n * 10", "n + 10"],
        figure: (v, f) => cekFig(f, { ust: "miknatis", cisim: FC(f, "Ay'da ?", "Moon: ?", "Mond: ?"), F: FC(f, "Dünya'da " + v.n + " ataç", "Earth: " + v.n + " clips", "Erde: " + v.n + " Kl."), G: FC(f, "her biri " + v.m + " g", "each " + v.m + " g", "je " + v.m + " g") }),
        text: sonEk(X((w) => w("Bir mıknatıs Dünya'da her biri {m} g kütleli çelik ataçlardan en çok {n} tanesini zincir hâlinde taşıyabiliyor. Mıknatısın uygulayabildiği en büyük kuvvet değişmediğine göre, aynı mıknatıs Ay'da bu ataçlardan en çok kaç tane taşıyabilir? (Ay'da g = 1,6 N/kg)",
          "On Earth a magnet can carry at most {n} steel clips of {m} g each in a chain. If the largest force the magnet can exert stays the same, at most how many of these clips can it carry on the Moon? (On the Moon g = 1.6 N/kg)",
          "Ein Magnet kann auf der Erde höchstens {n} Stahlklammern mit je {m} g als Kette tragen. Wenn die größte Kraft des Magneten gleich bleibt, wie viele dieser Klammern kann er auf dem Mond höchstens tragen? (Auf dem Mond g = 1,6 N/kg)")), G10),
        steps: X((w) => [
          w("Mıknatısın en büyük kuvveti = Dünya'daki toplam ağırlık = {n} · {=m/1000} · 10 = {=n*m/100} N.", "Largest magnet force = total weight on Earth = {n} · {=m/1000} · 10 = {=n*m/100} N.", "Größte Magnetkraft = Gesamtgewicht auf der Erde = {n} · {=m/1000} · 10 = {=n*m/100} N."),
          w("Ay'da bir atacın ağırlığı {=m/1000} · 1,6 = {=m*1.6/1000} N; ataç sayısı = {=n*m/100} / {=m*1.6/1000} = {=n*10/1.6:0}.", "On the Moon one clip weighs {=m/1000} · 1.6 = {=m*1.6/1000} N; number of clips = {=n*m/100} / {=m*1.6/1000} = {=n*10/1.6:0}.", "Auf dem Mond wiegt eine Klammer {=m/1000} · 1,6 = {=m*1.6/1000} N; Anzahl = {=n*m/100} / {=m*1.6/1000} = {=n*10/1.6:0}.")]),
      },
      { // k2 tarak kâğıda yukarı bileşke kuvvet
        vars: { F: { values: [0.6, 0.9, 1.2] }, m: { values: [20, 40, 50] } },
        where: ["F - m / 100 >= 0.1"],
        answer: "F - m / 100", unit: "mN",
        distractors: ["F", "m / 100", "F + m / 100", "F - m / 10"],
        figure: (v, f) => cekFig(f, { ust: "tarak", cisim: FC(f, "kâğıt", "paper", "Papier"), F: mN(f, v.F), G: "m = " + v.m + " mg", cap: FC(f, "bileşke = ?", "resultant = ?", "Resultierende = ?") }),
        text: sonEk(X((w) => w("Saça sürtülmüş bir tarak, {m} mg kütleli bir kâğıt parçasını {F} mN'luk elektriksel kuvvetle yukarı çekiyor. Kâğıt masadan kalktığı anda ona etki eden bileşke kuvvetin büyüklüğü kaç mN'dur? (1 g = 1000 mg; 1 N = 1000 mN)",
          "A comb rubbed on hair pulls a piece of paper of mass {m} mg upwards with an electric force of {F} mN. At the moment the paper leaves the table, what is the magnitude of the resultant force on it, in mN? (1 g = 1000 mg; 1 N = 1000 mN)",
          "Ein an Haar geriebener Kamm zieht ein Papierstückchen mit {m} mg mit {F} mN elektrischer Kraft nach oben. Wie groß ist die resultierende Kraft auf das Papier in dem Moment, in dem es vom Tisch abhebt, in mN? (1 g = 1000 mg; 1 N = 1000 mN)")), G10),
        steps: X((w) => [
          w("Kâğıdın ağırlığı: {=m/1000000} kg · 10 = {=m/100000} N = {=m/100} mN, aşağı.", "Weight of the paper: {=m/1000000} kg · 10 = {=m/100000} N = {=m/100} mN, downwards.", "Gewicht des Papiers: {=m/1000000} kg · 10 = {=m/100000} N = {=m/100} mN, nach unten."),
          w("Bileşke = {F} − {=m/100} = {=F-m/100} mN, yukarı.", "Resultant = {F} − {=m/100} = {=F-m/100} mN, upwards.", "Resultierende = {F} − {=m/100} = {=F-m/100} mN, nach oben.")]),
      },
      { // k3 vinç araba kaldırırken üstüne kaç kg daha eklenebilir
        vars: { F: { values: [14000, 16000, 20000] }, m: { values: [900, 1100, 1300] } },
        where: ["F / 10 - m >= 50"],
        answer: "F / 10 - m", unit: "kg", decimals: 0,
        distractors: ["F / 10", "F - m * 10", "F / 10 + m", "m"],
        figure: (v, f) => cekFig(f, { ust: "vinc", vinc: true, F: FC(f, "en çok " + N(f, v.F), "max " + N(f, v.F), "max. " + N(f, v.F)), G: v.m + " kg", cap: FC(f, "ek yük = ?", "extra load = ?", "Zusatzlast = ?") }),
        text: sonEk(X((w) => w("Bir hurdalık vincinin elektromıknatısı en çok {F} N'luk manyetik kuvvet uygulayabiliyor ve {m} kg kütleli bir arabayı kaldırıyor. Arabanın içine en çok kaç kg demir hurda daha konursa vinç arabayı yine kaldırabilir?",
          "The electromagnet of a scrapyard crane can exert a magnetic force of at most {F} N and is lifting a car of mass {m} kg. At most how many kilograms of iron scrap can be added inside the car so that the crane can still lift it?",
          "Der Elektromagnet eines Schrottplatzkrans kann höchstens {F} N Magnetkraft ausüben und hebt ein Auto mit {m} kg. Wie viele Kilogramm Eisenschrott dürfen höchstens noch ins Auto gelegt werden, damit der Kran es weiterhin heben kann?")), G10),
        steps: X((w) => [
          w("Kaldırılabilen en büyük toplam kütle = {F} / 10 = {=F/10} kg.", "Largest total mass that can be lifted = {F} / 10 = {=F/10} kg.", "Größte hebbare Gesamtmasse = {F} / 10 = {=F/10} kg."),
          w("Eklenebilecek kütle = {=F/10} − {m} = {=F/10-m} kg.", "Mass that can be added = {=F/10} − {m} = {=F/10-m} kg.", "Zusätzlich mögliche Masse = {=F/10} − {m} = {=F/10-m} kg.")]),
      },
      { // k4 dinamometreye asılı demir blok, altından mıknatıs çekiyor
        vars: { m: { values: [0.2, 0.3, 0.5] }, F: { values: [0.8, 1.5, 2.4] } },
        answer: "m * 10 + F",
        distractors: ["m * 10", "m * 10 - F", "F", "m + F"],
        figure: (v, f) => cekFig(f, { alt: true, oku: "?", cisim: f.n(v.m) + " kg", F: N(f, v.F), G: "G", cap: FC(f, "altta mıknatıs", "magnet below", "Magnet darunter") }),
        text: sonEk(X((w) => w("Tavana asılı bir dinamometrenin ucunda {m} kg kütleli bir demir blok duruyor. Bloğun altına, ona dokunmadan bir mıknatıs yaklaştırılıyor ve mıknatıs bloğu {F} N'luk kuvvetle aşağı çekiyor. Blok dengedeyken dinamometre kaç N gösterir?",
          "An iron block of mass {m} kg hangs from a spring balance attached to the ceiling. A magnet is brought close below the block without touching it, pulling it downwards with a force of {F} N. With the block at rest, what does the spring balance read, in N?",
          "An einem Federkraftmesser an der Decke hängt ein Eisenblock mit {m} kg. Unter den Block wird, ohne ihn zu berühren, ein Magnet gehalten, der ihn mit {F} N nach unten zieht. Was zeigt der Kraftmesser an, während der Block ruht, in N?")), G10),
        steps: X((w) => [
          w("Bloğun ağırlığı G = {m} · 10 = {=m*10} N, aşağı; manyetik kuvvet de {F} N, aşağı.", "Weight of the block G = {m} · 10 = {=m*10} N, down; the magnetic force is also {F} N, down.", "Gewicht des Blocks G = {m} · 10 = {=m*10} N, nach unten; die Magnetkraft beträgt ebenfalls {F} N nach unten."),
          w("Dengede yay kuvveti ikisinin toplamına eşittir: {=m*10} + {F} = {=m*10+F} N.", "At rest the spring force equals their sum: {=m*10} + {F} = {=m*10+F} N.", "In Ruhe ist die Federkraft gleich ihrer Summe: {=m*10} + {F} = {=m*10+F} N.")]),
      },
      { // k5 Dünya'da tuttuğu en büyük kütleden Mars'ta tutacağı en büyük kütle
        vars: { m: { values: [20, 37, 50, 74] } },
        answer: "m * 10 / 3.7", unit: "g", decimals: 1,
        distractors: ["m * 3.7 / 10", "m", "m * 10", "m + 3.7"],
        figure: (v, f) => cekFig(f, { ust: "miknatis", cisim: FC(f, "Mars'ta ?", "Mars: ?", "Mars: ?"), F: FC(f, "aynı mıknatıs", "same magnet", "gleicher Magnet"), G: FC(f, "Dünya'da " + v.m + " g", "Earth: " + v.m + " g", "Erde: " + v.m + " g") }),
        text: sonEk(X((w) => w("Bir mıknatıs, Dünya'da kendisine asılan en çok {m} g kütleli bir çelik parçayı tutabiliyor. Mıknatısın uygulayabildiği en büyük kuvvet değişmediğine göre, Mars'a götürülen bu mıknatıs en çok kaç g kütleli bir çelik parçayı tutabilir? (Mars'ta g = 3,7 N/kg)",
          "On Earth a magnet can hold a steel part of at most {m} g hanging from it. If the largest force the magnet can exert stays the same, what is the largest mass, in g, of a steel part it can hold when taken to Mars? (On Mars g = 3.7 N/kg)",
          "Ein Magnet kann auf der Erde höchstens ein Stahlteil mit {m} g halten. Wenn die größte Kraft des Magneten gleich bleibt, welche Masse darf ein Stahlteil auf dem Mars höchstens haben, damit der Magnet es hält, in g? (Auf dem Mars g = 3,7 N/kg)")), G10),
        steps: X((w) => [
          w("En büyük kuvvet = Dünya'daki ağırlık = {=m/1000} · 10 = {=m/100} N.", "Largest force = weight on Earth = {=m/1000} · 10 = {=m/100} N.", "Größte Kraft = Gewicht auf der Erde = {=m/1000} · 10 = {=m/100} N."),
          w("Mars'ta m = {=m/100} / 3,7 = {=m/370:4} kg ≈ {=m*10/3.7:1} g.", "On Mars m = {=m/100} / 3.7 = {=m/370:4} kg ≈ {=m*10/3.7:1} g.", "Auf dem Mars m = {=m/100} / 3,7 = {=m/370:4} kg ≈ {=m*10/3.7:1} g.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
