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
    (o.sag || []).forEach((et, i) => { const y = cy - 30 - i * 26; s.add(f.arrow(cx + 4, y, cx + 108, y, "acc", 8), f.text(cx + 56, y - 7, et, { cls: "b", halo: true })); });
    (o.sol || []).forEach((et, i) => { const y = cy - 30 - i * 26; s.add(f.arrow(cx - 4, y, cx - 108, y, "acc", 8), f.text(cx - 56, y - 7, et, { cls: "b", halo: true })); });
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

  //__DEVAM__

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
