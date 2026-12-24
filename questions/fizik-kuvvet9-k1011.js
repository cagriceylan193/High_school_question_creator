// FİZİK · Açık uçlu (k1011, 9. sınıf kuvvet): aynı doğrultudaki kuvvetlerin bileşkesi, ağırlık ve kütle çekimi,
// doğadaki temel kuvvetlerin karşılaştırılması, kuvvetlerin uç uca ve paralelkenar yöntemiyle toplanması ve
// bileşenlerine ayrılması. Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla
// hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-k1011-kuvvet9.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;
  const T = (tr, en, de) => X((w) => w(tr, en, de));
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });

  // =====================================================================================
  // 1) Aynı doğrultudaki karşıt kuvvet grupları (FİZ.9.2.3) — aile k1011-k9a-karsit-grup
  //    a1..a3 bir yönde (sol / aşağı), b1..b3 öbür yönde (sağ / yukarı); b1 en büyüğü
  // =====================================================================================
  const grupFig = (f, v, o) => {
    const A = [v.a1, v.a2, v.a3], B = [v.b1, v.b2, v.b3], mx = Math.max(...A, ...B), k = 100 / mx;
    const et = (x) => f.n(x) + " N";
    if (o.dikey) {
      const s = f.svg(340, 300);
      s.add(f.rect(110, 120, 120, 60, "obj", 4), f.text(170, 150, o.ad, { size: 12, halo: true }));
      [130, 170, 210].forEach((x, i) => {
        s.add(f.arrow(x, 120, x, 120 - B[i] * k, "acc"), f.text(x, 120 - B[i] * k - 10, et(B[i]), { size: 11, halo: true }));
        s.add(f.arrow(x, 180, x, 180 + A[i] * k, "ln"), f.text(x, 180 + A[i] * k + 14, et(A[i]), { size: 11, halo: true }));
      });
      return s;
    }
    const s = f.svg(360, 170);
    s.add(f.zemin(o.zemin || "beton", 10, 350, 130));
    s.add(f.rect(150, 50, 60, 80, "obj", 4), f.text(180, 92, o.ad, { size: 12, halo: true }));
    [64, 90, 116].forEach((y, i) => {
      s.add(f.arrow(150, y, 150 - A[i] * k, y, "ln"), f.text(150 - A[i] * k - 4, y, et(A[i]), { size: 11, a: "end", halo: true }));
      s.add(f.arrow(210, y, 210 + B[i] * k, y, "acc"), f.text(210 + B[i] * k + 4, y, et(B[i]), { size: 11, a: "start", halo: true }));
    });
    return s;
  };

  QB.add({
    id: "yazili-kuvvet-k1011-karsit-gruplar", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "k1011-k9a-karsit-grup", type: "yazili", skills: ["veri", "hesap", "gerekce"], outcome: "FİZ.9.2.3",
    where: ["b1 + b2 + b3 - (a1 + a2 + a3) >= 20", "b1 > b2", "b1 > b3"],
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "a1 + a2 + a3", decimals: 0,
        text: L3("Sola doğru uygulanan kuvvetlerin bileşkesi kaç N'dur?", "What is the resultant of the forces applied to the left, in N?", "Wie groß ist die Resultierende der nach links wirkenden Kräfte in N?"),
        solution: L3("Aynı yöndeki kuvvetler toplanır: {a1} + {a2} + {a3} = {=a1+a2+a3:0} N.", "Forces in the same direction add: {a1} + {a2} + {a3} = {=a1+a2+a3:0} N.", "Gleich gerichtete Kräfte werden addiert: {a1} + {a2} + {a3} = {=a1+a2+a3:0} N.") },
      { kind: "number", points: 2, unit: "N", answer: "b1 + b2 + b3 - (a1 + a2 + a3)", decimals: 0,
        text: L3("Cisme etki eden bileşke kuvvetin büyüklüğü kaç N'dur?", "What is the magnitude of the resultant force on the object, in N?", "Wie groß ist der Betrag der resultierenden Kraft auf den Körper in N?"),
        partial: [{ points: 1, text: L3("Sağa doğru kuvvetlerin toplamını doğru bulur.", "Finds the sum of the rightward forces correctly.", "Bestimmt die Summe der nach rechts wirkenden Kräfte richtig.") }],
        solution: L3("Sağa: {=b1+b2+b3:0} N, sola: {=a1+a2+a3:0} N. Zıt yönlü olduklarından çıkarılır: R = {=b1+b2+b3-(a1+a2+a3):0} N.", "Right: {=b1+b2+b3:0} N, left: {=a1+a2+a3:0} N. They are opposite, so subtract: R = {=b1+b2+b3-(a1+a2+a3):0} N.", "Rechts: {=b1+b2+b3:0} N, links: {=a1+a2+a3:0} N. Entgegengesetzt, also subtrahieren: R = {=b1+b2+b3-(a1+a2+a3):0} N.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Sağa doğru", "To the right", "Nach rechts"), L3("Sola doğru", "To the left", "Nach links"), L3("Bileşke sıfırdır, yönü yoktur.", "The resultant is zero and has no direction.", "Die Resultierende ist null und hat keine Richtung.")),
        text: L3("Bileşke kuvvetin yönü nedir?", "What is the direction of the resultant force?", "In welche Richtung zeigt die resultierende Kraft?"),
        solution: L3("Büyük olan sağa doğru toplam olduğu için bileşke sağa doğrudur.", "The rightward total is larger, so the resultant points to the right.", "Die Summe nach rechts ist größer, also zeigt die Resultierende nach rechts.") },
      { kind: "number", points: 2, unit: "N", answer: "abs(b2 + b3 - b1 - (a1 + a2 + a3))", decimals: 0,
        text: L3("Sağa doğru olan en büyük kuvvet ({b1} N) büyüklüğü değişmeden sola doğru uygulanırsa bileşke kuvvetin büyüklüğü kaç N olur?", "If the largest rightward force ({b1} N) is applied to the left with the same size, what is the magnitude of the resultant, in N?", "Wenn die größte Kraft nach rechts ({b1} N) mit gleichem Betrag nach links wirkt, wie groß ist dann der Betrag der Resultierenden in N?"),
        solution: L3("Sağ: {=b2+b3:0} N, sol: {=a1+a2+a3+b1:0} N. Büyüklük: |{=b2+b3:0} − {=a1+a2+a3+b1:0}| = {=abs(b2+b3-b1-(a1+a2+a3)):0} N.", "Right: {=b2+b3:0} N, left: {=a1+a2+a3+b1:0} N. Magnitude: |{=b2+b3:0} − {=a1+a2+a3+b1:0}| = {=abs(b2+b3-b1-(a1+a2+a3)):0} N.", "Rechts: {=b2+b3:0} N, links: {=a1+a2+a3+b1:0} N. Betrag: |{=b2+b3:0} − {=a1+a2+a3+b1:0}| = {=abs(b2+b3-b1-(a1+a2+a3)):0} N.") },
      { kind: "text",
        text: L3("Aynı doğrultudaki kuvvetlerin bileşkesini bulurken izlediğiniz yolu, yönleri işaretle göstererek açıklayınız. Bu altı kuvvetin büyüklüğü değişmeden bileşkenin alabileceği en büyük değeri ve bunun hangi durumda olacağını belirtiniz.", "Explain how you find the resultant of forces along one line, showing directions with signs. Without changing the sizes of these six forces, state the largest value the resultant can take and when it happens.", "Erkläre, wie du die Resultierende von Kräften auf einer Geraden bestimmst, und gib die Richtungen mit Vorzeichen an. Nenne den größten Wert, den die Resultierende ohne Änderung der sechs Beträge annehmen kann, und wann er auftritt."),
        model: L3("Bir yönü (sağı) pozitif, öbürünü negatif alıp kuvvetleri işaretleriyle toplarım: R = (+{=b1+b2+b3:0}) + (−{=a1+a2+a3:0}) = +{=b1+b2+b3-(a1+a2+a3):0} N; işaret pozitif olduğu için bileşke sağa doğrudur. Altı kuvvetin hepsi aynı yöne uygulanırsa bileşke en büyük olur: {=a1+a2+a3+b1+b2+b3:0} N.", "I take one direction (right) as positive and the other as negative and add the forces with their signs: R = (+{=b1+b2+b3:0}) + (−{=a1+a2+a3:0}) = +{=b1+b2+b3-(a1+a2+a3):0} N; the sign is positive, so the resultant points right. The resultant is largest when all six forces act in the same direction: {=a1+a2+a3+b1+b2+b3:0} N.", "Ich nehme eine Richtung (rechts) als positiv, die andere als negativ und addiere mit Vorzeichen: R = (+{=b1+b2+b3:0}) + (−{=a1+a2+a3:0}) = +{=b1+b2+b3-(a1+a2+a3):0} N; das Vorzeichen ist positiv, also zeigt die Resultierende nach rechts. Am größten ist sie, wenn alle sechs Kräfte in dieselbe Richtung wirken: {=a1+a2+a3+b1+b2+b3:0} N."),
        rubric: [
          { points: 1, text: L3("Yönlere işaret vererek toplama yapılacağını açıklar.", "Explains adding with signs for the directions.", "Erklärt die Addition mit Vorzeichen für die Richtungen.") },
          { points: 1, text: L3("Bileşkenin yönünü büyük olan toplamın yönü olarak belirtir.", "States that the resultant points the way of the larger total.", "Nennt als Richtung die der größeren Summe.") },
          { points: 1, text: L3("En büyük bileşkeyi ve hepsinin aynı yönde olması koşulunu yazar.", "Gives the largest resultant and the condition that all act the same way.", "Gibt die größte Resultierende und die Bedingung gleicher Richtung an.") },
        ] },
    ],
    scenarios: [
      { // k1 halat çekme
        vars: { rot: "0", ans: "1", a1: { values: [150, 180] }, a2: { values: [160, 200] }, a3: { values: [170, 190] }, b1: { values: [240, 260] }, b2: { values: [150, 170] }, b3: { values: [180, 200] } },
        figure: (v, f) => grupFig(f, v, { ad: FC(f, "düğüm", "knot", "Knoten"), zemin: "cimen" }),
        text: T("Halat çekme oyununda halatın ortasındaki düğüme soldaki üç öğrenci sola, sağdaki üç öğrenci sağa doğru şekildeki kuvvetleri uyguluyor. Kuvvetlerin hepsi aynı doğrultudadır. Aşağıdaki soruları cevaplayınız.",
          "In a tug of war, three students on the left pull the knot in the middle of the rope to the left and three students on the right pull it to the right with the forces shown. All forces lie along one line. Answer the questions below.",
          "Beim Tauziehen ziehen drei Schüler links den Knoten in der Seilmitte nach links und drei Schüler rechts nach rechts, mit den gezeigten Kräften. Alle Kräfte liegen auf einer Geraden. Beantworte die folgenden Fragen."),
      },
      { // k2 robot yarışması
        vars: { rot: "1", ans: "3", a1: { values: [30, 40] }, a2: { values: [25, 35] }, a3: { values: [20, 45] }, b1: { values: [70, 80] }, b2: { values: [30, 40] }, b3: { values: [35, 50] } },
        figure: (v, f) => grupFig(f, v, { ad: FC(f, "kasa", "crate", "Kiste"), zemin: "parke" }),
        text: T("Bir robot yarışmasında kırmızı takımın üç robotu bir kasayı sola, mavi takımın üç robotu aynı kasayı sağa doğru şekildeki kuvvetlerle çekiyor. Kuvvetler aynı doğrultudadır. Aşağıdaki soruları cevaplayınız.",
          "In a robot contest, the three robots of the red team pull a crate to the left and the three robots of the blue team pull the same crate to the right with the forces shown. The forces lie along one line. Answer the questions below.",
          "Bei einem Roboterwettbewerb ziehen drei Roboter des roten Teams eine Kiste nach links und drei Roboter des blauen Teams dieselbe Kiste mit den gezeigten Kräften nach rechts. Die Kräfte liegen auf einer Geraden. Beantworte die folgenden Fragen."),
      },
      { // k3 traktörler ve kütük
        vars: { rot: "2", ans: "2", a1: { values: [1200, 1500] }, a2: { values: [1000, 1300] }, a3: { values: [900, 1100] }, b1: { values: [2400, 2600] }, b2: { values: [1100, 1400] }, b3: { values: [800, 1000] } },
        figure: (v, f) => grupFig(f, v, { ad: FC(f, "kütük", "log", "Stamm"), zemin: "cimen" }),
        text: T("Bir orman yolunda büyük bir kütük, zincirlerle bağlı traktörler tarafından çekiliyor. Batıdaki üç traktör kütüğü sola, doğudaki üç traktör sağa doğru şekildeki kuvvetlerle çekiyor; kuvvetler aynı doğrultudadır. Aşağıdaki soruları cevaplayınız.",
          "On a forest road a big log is pulled by tractors with chains. Three tractors on the west pull it to the left and three on the east pull it to the right with the forces shown; the forces lie along one line. Answer the questions below.",
          "Auf einem Waldweg wird ein großer Stamm von Traktoren an Ketten gezogen. Drei Traktoren im Westen ziehen ihn nach links, drei im Osten mit den gezeigten Kräften nach rechts; die Kräfte liegen auf einer Geraden. Beantworte die folgenden Fragen."),
      },
      { // k4 taşıma bandı üzerinde koli (iten ve çeken işçiler)
        vars: { rot: "0", ans: "1", a1: { values: [60, 80] }, a2: { values: [50, 70] }, a3: { values: [40, 65] }, b1: { values: [140, 160] }, b2: { values: [60, 75] }, b3: { values: [45, 55] } },
        figure: (v, f) => grupFig(f, v, { ad: FC(f, "dolap", "cabinet", "Schrank"), zemin: "parke" }),
        text: T("Taşınma sırasında dar bir koridordaki dolabı, soldaki üç kişi sola, sağdaki üç kişi sağa doğru şekildeki kuvvetlerle itip çekiyor. Herkes aynı doğrultuda kuvvet uyguluyor ve sürtünme ihmal ediliyor. Aşağıdaki soruları cevaplayınız.",
          "During a move, three people on the left push and pull a cabinet in a narrow corridor to the left and three people on the right to the right, with the forces shown. Everyone pushes along one line and friction is ignored. Answer the questions below.",
          "Beim Umzug schieben und ziehen drei Personen links einen Schrank in einem engen Flur nach links und drei Personen rechts mit den gezeigten Kräften nach rechts. Alle wirken auf einer Geraden; Reibung wird vernachlässigt. Beantworte die folgenden Fragen."),
      },
      { // k5 düşey: vinç halatları yukarı, ağırlıklar aşağı
        vars: { rot: "1", ans: "3", a1: { values: [800, 900] }, a2: { values: [300, 400] }, a3: { values: [200, 250] }, b1: { values: [1000, 1200] }, b2: { values: [400, 500] }, b3: { values: [350, 450] } },
        figure: (v, f) => grupFig(f, v, { ad: FC(f, "yük", "load", "Last"), dikey: true }),
        text: T("Bir şantiyede vinç, bir yük platformunu üç halatla yukarı doğru çekiyor. Platformun ağırlığı ve platforma asılı iki torba aşağı doğru kuvvet uyguluyor. Şekildeki tüm kuvvetler düşey doğrultudadır. Aşağıdaki soruları cevaplayınız.",
          "At a building site a crane pulls a load platform upward with three cables. The platform's weight and two bags hanging from it pull downward. All the forces in the figure are vertical. Answer the questions below.",
          "Auf einer Baustelle zieht ein Kran eine Lastplattform mit drei Seilen nach oben. Das Gewicht der Plattform und zwei daran hängende Säcke ziehen nach unten. Alle Kräfte in der Abbildung sind senkrecht. Beantworte die folgenden Fragen."),
        parts: [
          { text: L3("Aşağı doğru uygulanan kuvvetlerin bileşkesi kaç N'dur?", "What is the resultant of the downward forces, in N?", "Wie groß ist die Resultierende der nach unten wirkenden Kräfte in N?") },
          { solution: L3("Yukarı: {=b1+b2+b3:0} N, aşağı: {=a1+a2+a3:0} N. Zıt yönlü olduklarından çıkarılır: R = {=b1+b2+b3-(a1+a2+a3):0} N.", "Up: {=b1+b2+b3:0} N, down: {=a1+a2+a3:0} N. They are opposite, so subtract: R = {=b1+b2+b3-(a1+a2+a3):0} N.", "Oben: {=b1+b2+b3:0} N, unten: {=a1+a2+a3:0} N. Entgegengesetzt, also subtrahieren: R = {=b1+b2+b3-(a1+a2+a3):0} N."),
            partial: [{ points: 1, text: L3("Yukarı doğru kuvvetlerin toplamını doğru bulur.", "Finds the sum of the upward forces correctly.", "Bestimmt die Summe der nach oben wirkenden Kräfte richtig.") }] },
          { options: ROT(L3("Yukarı doğru", "Upward", "Nach oben"), L3("Aşağı doğru", "Downward", "Nach unten"), L3("Bileşke sıfırdır, yönü yoktur.", "The resultant is zero and has no direction.", "Die Resultierende ist null und hat keine Richtung.")),
            solution: L3("Yukarı doğru toplam daha büyük olduğu için bileşke yukarı doğrudur.", "The upward total is larger, so the resultant points up.", "Die Summe nach oben ist größer, also zeigt die Resultierende nach oben.") },
          { text: L3("Yukarı doğru olan en büyük kuvvet ({b1} N) taşıyan halat koparsa bileşke kuvvetin büyüklüğü kaç N olur?", "If the cable carrying the largest upward force ({b1} N) breaks, what is the magnitude of the resultant, in N?", "Wenn das Seil mit der größten Kraft nach oben ({b1} N) reißt, wie groß ist dann der Betrag der Resultierenden in N?"),
            answer: "abs(b2 + b3 - (a1 + a2 + a3))",
            solution: L3("Yukarı: {=b2+b3:0} N, aşağı: {=a1+a2+a3:0} N. Büyüklük: |{=b2+b3:0} − {=a1+a2+a3:0}| = {=abs(b2+b3-(a1+a2+a3)):0} N.", "Up: {=b2+b3:0} N, down: {=a1+a2+a3:0} N. Magnitude: |{=b2+b3:0} − {=a1+a2+a3:0}| = {=abs(b2+b3-(a1+a2+a3)):0} N.", "Oben: {=b2+b3:0} N, unten: {=a1+a2+a3:0} N. Betrag: |{=b2+b3:0} − {=a1+a2+a3:0}| = {=abs(b2+b3-(a1+a2+a3)):0} N.") },
          { text: L3("Aynı doğrultudaki kuvvetlerin bileşkesini bulurken izlediğiniz yolu, yönleri işaretle göstererek açıklayınız. Bu altı kuvvetin büyüklüğü değişmeden bileşkenin alabileceği en büyük değeri ve bunun hangi durumda olacağını belirtiniz.", "Explain how you find the resultant of forces along one line, showing directions with signs. Without changing the sizes of these six forces, state the largest value the resultant can take and when it happens.", "Erkläre, wie du die Resultierende von Kräften auf einer Geraden bestimmst, und gib die Richtungen mit Vorzeichen an. Nenne den größten Wert, den die Resultierende ohne Änderung der sechs Beträge annehmen kann, und wann er auftritt."),
            model: L3("Yukarıyı pozitif, aşağıyı negatif alıp kuvvetleri işaretleriyle toplarım: R = (+{=b1+b2+b3:0}) + (−{=a1+a2+a3:0}) = +{=b1+b2+b3-(a1+a2+a3):0} N; işaret pozitif olduğu için bileşke yukarı doğrudur. Altı kuvvetin hepsi aynı yöne uygulanırsa bileşke en büyük olur: {=a1+a2+a3+b1+b2+b3:0} N.", "I take up as positive and down as negative and add the forces with their signs: R = (+{=b1+b2+b3:0}) + (−{=a1+a2+a3:0}) = +{=b1+b2+b3-(a1+a2+a3):0} N; the sign is positive, so the resultant points up. The resultant is largest when all six forces act in the same direction: {=a1+a2+a3+b1+b2+b3:0} N.", "Ich nehme oben als positiv, unten als negativ und addiere mit Vorzeichen: R = (+{=b1+b2+b3:0}) + (−{=a1+a2+a3:0}) = +{=b1+b2+b3-(a1+a2+a3):0} N; positiv, also zeigt die Resultierende nach oben. Am größten ist sie, wenn alle sechs Kräfte in dieselbe Richtung wirken: {=a1+a2+a3+b1+b2+b3:0} N.") },
        ],
      },
    ],
  });

  // =====================================================================================
  // 2) Dinamometreyle başka bir gök cisminde ağırlık ölçümü (FİZ.9.2.5) — aile k1011-k9a-gok-agirlik
  //    m (kg) = 0,2·i, G = m·g; Mx: incelenen cismin kütlesi
  // =====================================================================================
  const gokFig = (f, v, o) => {
    const s = f.svg(340, 190);
    s.add(f.line(30, 22, 110, 22, "ln thick"), f.dinamometre(70, 22, "", {}), f.rect(56, 96, 28, 26, "obj", 3), f.text(70, 109, "m", { size: 11, halo: true }));
    s.add(f.text(70, 150, o.yer, { cls: "b", size: 12, halo: true }));
    const rows = [["m (kg)", "G (N)"]];
    for (let i = 1; i <= 4; i++) rows.push([f.n(Math.round(2 * i) / 10), f.n(Math.round(100 * 0.2 * i * v.g) / 100)]);
    s.add(f.table(170, 24, [70, 80], 26, rows));
    return s;
  };

  QB.add({
    id: "yazili-kuvvet-k1011-gok-cismi-agirlik", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k1011-k9a-gok-agirlik", type: "yazili", skills: ["veri", "hesap", "aciklama"], outcome: "FİZ.9.2.5",
    parts: [
      { kind: "number", points: 2, unit: "N/kg", answer: "g", decimals: 1,
        text: L3("Tablodaki ölçümleri kullanarak bu yerdeki çekim ivmesini (1 kg kütleye etki eden çekim kuvvetini) bulunuz.", "Using the table, find the gravitational field strength here (the gravitational force on 1 kg).", "Bestimme mit der Tabelle die Fallbeschleunigung an diesem Ort (die Gewichtskraft auf 1 kg)."),
        partial: [{ points: 1, text: L3("Ağırlığın kütleyle doğru orantılı arttığını tablodan görür.", "Sees from the table that weight grows in proportion to mass.", "Erkennt in der Tabelle, dass das Gewicht proportional zur Masse wächst.") }],
        solution: L3("G / m oranı her satırda aynıdır: {=0.8*g:2} / 0,8 = {=g:1} N/kg.", "G / m is the same in every row: {=0.8*g:2} / 0.8 = {=g:1} N/kg.", "G / m ist in jeder Zeile gleich: {=0.8*g:2} / 0,8 = {=g:1} N/kg.") },
      { kind: "number", points: 1, unit: "N", answer: "Mx * g", decimals: 1,
        text: L3("Kütlesi {Mx} kg olan bir cismin bu yerdeki ağırlığı kaç N'dur?", "What is the weight here of an object of mass {Mx} kg, in N?", "Wie groß ist hier das Gewicht eines Körpers mit {Mx} kg in N?"),
        solution: L3("G = m·g = {Mx} · {=g:1} = {=Mx*g:1} N.", "G = m·g = {Mx} · {=g:1} = {=Mx*g:1} N.", "G = m·g = {Mx} · {=g:1} = {=Mx*g:1} N.") },
      { kind: "number", points: 1, unit: "N", answer: "Mx * 9.8", decimals: 1,
        text: L3("Aynı cismin Dünya'daki ağırlığı kaç N'dur? (Dünya'da g = 9,8 N/kg)", "What is the same object's weight on Earth, in N? (On Earth g = 9.8 N/kg)", "Wie groß ist das Gewicht desselben Körpers auf der Erde in N? (Auf der Erde g = 9,8 N/kg)"),
        solution: L3("Kütle yere göre değişmez: G = {Mx} · 9,8 = {=Mx*9.8:1} N.", "Mass does not depend on place: G = {Mx} · 9.8 = {=Mx*9.8:1} N.", "Die Masse hängt nicht vom Ort ab: G = {Mx} · 9,8 = {=Mx*9.8:1} N.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Kütlesi değişmez, ağırlığı değişir.", "Its mass stays the same; its weight changes.", "Die Masse bleibt gleich, das Gewicht ändert sich."), L3("Kütlesi de ağırlığı da değişir.", "Both its mass and its weight change.", "Masse und Gewicht ändern sich."), L3("Kütlesi değişir, ağırlığı değişmez.", "Its mass changes; its weight stays the same.", "Die Masse ändert sich, das Gewicht bleibt gleich.")),
        text: L3("Cisim bu yerden Dünya'ya getirildiğinde kütlesi ve ağırlığı için ne söylenebilir?", "What can be said about the object's mass and weight when it is brought from here to Earth?", "Was gilt für Masse und Gewicht des Körpers, wenn er von hier zur Erde gebracht wird?"),
        solution: L3("Kütle madde miktarıdır ve değişmez; ağırlık bulunulan yerin çekimine bağlıdır ve değişir.", "Mass is the amount of matter and does not change; weight depends on the local gravity and changes.", "Die Masse ist die Stoffmenge und bleibt gleich; das Gewicht hängt von der örtlichen Anziehung ab und ändert sich.") },
      { kind: "text",
        text: L3("Ağırlığın doğadaki temel kuvvetlerden hangisinin bir örneği olduğunu yazınız ve aynı cismin ağırlığının bu yerde ve Dünya'da neden farklı ölçüldüğünü açıklayınız.", "State which fundamental force of nature weight is an example of, and explain why the same object's weight is measured differently here and on Earth.", "Nenne, welche Grundkraft der Natur das Gewicht ist, und erkläre, warum das Gewicht desselben Körpers hier und auf der Erde verschieden gemessen wird."),
        model: L3("Ağırlık, kütle çekim kuvvetinin bir örneğidir: gök cismi ile cisim, kütleleri nedeniyle birbirini çeker. Çekim kuvveti gök cisminin kütlesine ve yarıçapına bağlı olduğundan bu gök cisminin yüzeyinde 1 kg'a {=g:1} N, Dünya'da 9,8 N etki eder. Cismin kütlesi aynı kaldığı hâlde ağırlığı bu yüzden farklı ölçülür.", "Weight is an example of the gravitational force: the body and the object attract each other because of their masses. The pull depends on the body's mass and radius, so at this body's surface 1 kg feels {=g:1} N and on Earth 9.8 N. That is why the weight differs although the mass is the same.", "Das Gewicht ist ein Beispiel der Gravitationskraft: Himmelskörper und Körper ziehen sich wegen ihrer Massen an. Die Anziehung hängt von Masse und Radius des Himmelskörpers ab, daher wirken auf 1 kg an der Oberfläche dieses Himmelskörpers {=g:1} N, auf der Erde 9,8 N. Deshalb ist das Gewicht verschieden, obwohl die Masse gleich bleibt."),
        rubric: [
          { points: 1, text: L3("Ağırlığın kütle çekim kuvveti olduğunu belirtir.", "States that weight is the gravitational force.", "Nennt das Gewicht als Gravitationskraft.") },
          { points: 1, text: L3("Çekim kuvvetinin gök cisminin özelliklerine bağlı olduğunu açıklar.", "Explains that the pull depends on the properties of the body.", "Erklärt, dass die Anziehung von den Eigenschaften des Himmelskörpers abhängt.") },
          { points: 1, text: L3("Kütlenin değişmediğini, ağırlığın değiştiğini sonuç olarak yazar.", "Concludes that mass stays the same while weight changes.", "Folgert, dass die Masse gleich bleibt und sich das Gewicht ändert.") },
        ] },
    ],
    scenarios: [
      { // k1 Ay
        vars: { rot: "0", ans: "1", g: "1.6", Mx: { values: [2, 5, 8, 12] } },
        figure: (v, f) => gokFig(f, v, { yer: FC(f, "Ay", "the Moon", "dem Mond") }),
        text: T("Ay'a giden bir astronot, yanında getirdiği dinamometreye kütleleri bilinen cisimleri asarak ağırlıklarını ölçüyor ve sonuçları tabloya yazıyor. Aşağıdaki soruları cevaplayınız.", "An astronaut on the Moon hangs objects of known mass on a spring balance brought along and writes their weights in the table. Answer the questions below.", "Eine Astronautin auf dem Mond hängt Körper bekannter Masse an einen mitgebrachten Kraftmesser und trägt die Gewichte in die Tabelle ein. Beantworte die folgenden Fragen."),
        parts: [{}, {}, {}, {}, { model: L3("Ağırlık, kütle çekim kuvvetinin bir örneğidir: gök cismi ile cisim, kütleleri nedeniyle birbirini çeker. Çekim kuvveti gök cisminin kütlesine ve yarıçapına bağlı olduğundan Ay'ın yüzeyinde 1 kg'a {=g:1} N, Dünya'da 9,8 N etki eder. Cismin kütlesi aynı kaldığı hâlde ağırlığı bu yüzden farklı ölçülür.", "Weight is an example of the gravitational force: the body and the object attract each other because of their masses. The pull depends on the body's mass and radius, so at the Moon's surface 1 kg feels {=g:1} N and on Earth 9.8 N. That is why the weight differs although the mass is the same.", "Das Gewicht ist ein Beispiel der Gravitationskraft: Himmelskörper und Körper ziehen sich wegen ihrer Massen an. Die Anziehung hängt von Masse und Radius des Himmelskörpers ab, daher wirken auf 1 kg auf der Mondoberfläche {=g:1} N, auf der Erde 9,8 N. Deshalb ist das Gewicht verschieden, obwohl die Masse gleich bleibt.") }],
      },
      { // k2 Mars
        vars: { rot: "1", ans: "3", g: "3.7", Mx: { values: [3, 4, 6, 10] } },
        figure: (v, f) => gokFig(f, v, { yer: FC(f, "Mars", "Mars", "dem Mars") }),
        text: T("Mars'a inen bir keşif aracının robot kolu, kütleleri bilinen kalibrasyon cisimlerini bir dinamometreye asıyor; ölçülen ağırlıklar tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.", "The robotic arm of a rover on Mars hangs calibration objects of known mass on a spring balance; the measured weights are in the table. Answer the questions below.", "Der Roboterarm eines Marsrovers hängt Kalibrierkörper bekannter Masse an einen Kraftmesser; die gemessenen Gewichte stehen in der Tabelle. Beantworte die folgenden Fragen."),
        parts: [{}, {}, {}, {}, { model: L3("Ağırlık, kütle çekim kuvvetinin bir örneğidir: gök cismi ile cisim, kütleleri nedeniyle birbirini çeker. Çekim kuvveti gök cisminin kütlesine ve yarıçapına bağlı olduğundan Mars'ın yüzeyinde 1 kg'a {=g:1} N, Dünya'da 9,8 N etki eder. Cismin kütlesi aynı kaldığı hâlde ağırlığı bu yüzden farklı ölçülür.", "Weight is an example of the gravitational force: the body and the object attract each other because of their masses. The pull depends on the body's mass and radius, so at the surface of Mars 1 kg feels {=g:1} N and on Earth 9.8 N. That is why the weight differs although the mass is the same.", "Das Gewicht ist ein Beispiel der Gravitationskraft: Himmelskörper und Körper ziehen sich wegen ihrer Massen an. Die Anziehung hängt von Masse und Radius des Himmelskörpers ab, daher wirken auf 1 kg auf der Marsoberfläche {=g:1} N, auf der Erde 9,8 N. Deshalb ist das Gewicht verschieden, obwohl die Masse gleich bleibt.") }],
      },
      { // k3 Venüs
        vars: { rot: "2", ans: "2", g: "8.9", Mx: { values: [2, 3, 5, 7] } },
        figure: (v, f) => gokFig(f, v, { yer: FC(f, "Venüs", "Venus", "der Venus") }),
        text: T("Bir bilim kurgu öyküsünde Venüs yüzeyine dayanıklı bir istasyon kuruluyor. İstasyondaki öğrenciler, kütleleri bilinen cisimleri dinamometreye asıp ağırlıklarını tabloya yazıyor. Aşağıdaki soruları cevaplayınız.", "In a science-fiction story a sturdy station is built on the surface of Venus. Students there hang objects of known mass on a spring balance and write their weights in the table. Answer the questions below.", "In einer Science-Fiction-Geschichte wird auf der Venusoberfläche eine robuste Station gebaut. Schüler dort hängen Körper bekannter Masse an einen Kraftmesser und tragen die Gewichte ein. Beantworte die folgenden Fragen."),
        parts: [{}, {}, {}, {}, { model: L3("Ağırlık, kütle çekim kuvvetinin bir örneğidir: gök cismi ile cisim, kütleleri nedeniyle birbirini çeker. Çekim kuvveti gök cisminin kütlesine ve yarıçapına bağlı olduğundan Venüs'ün yüzeyinde 1 kg'a {=g:1} N, Dünya'da 9,8 N etki eder. Cismin kütlesi aynı kaldığı hâlde ağırlığı bu yüzden farklı ölçülür.", "Weight is an example of the gravitational force: the body and the object attract each other because of their masses. The pull depends on the body's mass and radius, so at the surface of Venus 1 kg feels {=g:1} N and on Earth 9.8 N. That is why the weight differs although the mass is the same.", "Das Gewicht ist ein Beispiel der Gravitationskraft: Himmelskörper und Körper ziehen sich wegen ihrer Massen an. Die Anziehung hängt von Masse und Radius des Himmelskörpers ab, daher wirken auf 1 kg auf der Venusoberfläche {=g:1} N, auf der Erde 9,8 N. Deshalb ist das Gewicht verschieden, obwohl die Masse gleich bleibt.") }],
      },
      { // k4 Titan
        vars: { rot: "0", ans: "1", g: "1.4", Mx: { values: [5, 10, 15, 20] } },
        figure: (v, f) => gokFig(f, v, { yer: FC(f, "Titan", "Titan", "Titan") }),
        text: T("Satürn'ün uydusu Titan'a inen bir sonda, kütleleri bilinen cisimleri bir dinamometreyle tartıyor ve ölçümleri Dünya'ya gönderiyor; ölçümler tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.", "A probe that landed on Saturn's moon Titan weighs objects of known mass with a spring balance and sends the readings to Earth; they are in the table. Answer the questions below.", "Eine auf dem Saturnmond Titan gelandete Sonde wiegt Körper bekannter Masse mit einem Kraftmesser und sendet die Messwerte zur Erde; sie stehen in der Tabelle. Beantworte die folgenden Fragen."),
        parts: [{}, {}, {}, {}, { model: L3("Ağırlık, kütle çekim kuvvetinin bir örneğidir: gök cismi ile cisim, kütleleri nedeniyle birbirini çeker. Çekim kuvveti gök cisminin kütlesine ve yarıçapına bağlı olduğundan Titan'ın yüzeyinde 1 kg'a {=g:1} N, Dünya'da 9,8 N etki eder. Cismin kütlesi aynı kaldığı hâlde ağırlığı bu yüzden farklı ölçülür.", "Weight is an example of the gravitational force: the body and the object attract each other because of their masses. The pull depends on the body's mass and radius, so at Titan's surface 1 kg feels {=g:1} N and on Earth 9.8 N. That is why the weight differs although the mass is the same.", "Das Gewicht ist ein Beispiel der Gravitationskraft: Himmelskörper und Körper ziehen sich wegen ihrer Massen an. Die Anziehung hängt von Masse und Radius des Himmelskörpers ab, daher wirken auf 1 kg auf der Titanoberfläche {=g:1} N, auf der Erde 9,8 N. Deshalb ist das Gewicht verschieden, obwohl die Masse gleich bleibt.") }],
      },
      { // k5 Jüpiter
        vars: { rot: "1", ans: "3", g: "24.8", Mx: { values: [2, 4, 5, 10] } },
        figure: (v, f) => gokFig(f, v, { yer: FC(f, "Jüpiter (bulut tepeleri)", "Jupiter (cloud tops)", "Jupiter (Wolkenobergrenze)") }),
        text: T("Jüpiter'in bulut tepelerinde süzülen hayalî bir balon istasyonunda, kütleleri bilinen cisimler bir dinamometreye asılıyor ve ağırlıkları tabloya yazılıyor. Aşağıdaki soruları cevaplayınız.", "On an imaginary balloon station floating at Jupiter's cloud tops, objects of known mass are hung on a spring balance and their weights written in the table. Answer the questions below.", "Auf einer gedachten Ballonstation an Jupiters Wolkenobergrenze werden Körper bekannter Masse an einen Kraftmesser gehängt und die Gewichte eingetragen. Beantworte die folgenden Fragen."),
        parts: [{}, {}, {}, {}, { model: L3("Ağırlık, kütle çekim kuvvetinin bir örneğidir: gök cismi ile cisim, kütleleri nedeniyle birbirini çeker. Çekim kuvveti gök cisminin kütlesine ve yarıçapına bağlı olduğundan Jüpiter'in bulut tepelerinde 1 kg'a {=g:1} N, Dünya'da 9,8 N etki eder. Cismin kütlesi aynı kaldığı hâlde ağırlığı bu yüzden farklı ölçülür.", "Weight is an example of the gravitational force: the body and the object attract each other because of their masses. The pull depends on the body's mass and radius, so at Jupiter's cloud tops 1 kg feels {=g:1} N and on Earth 9.8 N. That is why the weight differs although the mass is the same.", "Das Gewicht ist ein Beispiel der Gravitationskraft: Himmelskörper und Körper ziehen sich wegen ihrer Massen an. Die Anziehung hängt von Masse und Radius des Himmelskörpers ab, daher wirken auf 1 kg an Jupiters Wolkenobergrenze {=g:1} N, auf der Erde 9,8 N. Deshalb ist das Gewicht verschieden, obwohl die Masse gleich bleibt.") }],
      },
    ],
  });

  // =====================================================================================
  // 3) Doğadaki temel kuvvetlerin karşılaştırılması (FİZ.9.2.5) — aile k1011-k9a-temel-tablo
  //    Göreli şiddet tablosu: güçlü 1, elektromanyetik 10⁻², zayıf 10⁻⁶, kütle çekim 10⁻³⁸
  // =====================================================================================
  const temelFig = (f, sahne) => {
    const s = f.svg(360, 236);
    const rows = [[FC(f, "Kuvvet", "Force", "Kraft"), FC(f, "Göreli şiddet", "Relative strength", "Relative Stärke"), FC(f, "Etki uzaklığı", "Range", "Reichweite")],
      [FC(f, "Güçlü", "Strong", "Stark"), "1", "≈ 10⁻¹⁵ m"],
      [FC(f, "Elektromanyetik", "Electromagnetic", "Elektromagnetisch"), "≈ 10⁻²", FC(f, "sınırsız", "unlimited", "unbegrenzt")],
      [FC(f, "Zayıf", "Weak", "Schwach"), "≈ 10⁻⁶", "≈ 10⁻¹⁸ m"],
      [FC(f, "Kütle çekim", "Gravitational", "Gravitation"), "≈ 10⁻³⁸", FC(f, "sınırsız", "unlimited", "unbegrenzt")]];
    s.add(f.table(14, 10, [132, 104, 96], 26, rows));
    const cy = 190;
    if (sahne === "cekirdek") {
      [[-9, -6, "acc"], [8, -8, "obj"], [-2, 8, "acc"], [12, 7, "obj"], [-13, 9, "obj"], [2, -1, "acc"]].forEach(([dx, dy, c]) => s.add(f.circle(180 + dx, cy + dy, 8, c)));
      s.add(f.text(230, cy, FC(f, "çekirdek", "nucleus", "Kern"), { size: 11, cls: "mut", a: "start", halo: true }));
    } else if (sahne === "beta") {
      s.add(f.circle(120, cy, 12, "obj"), f.text(120, cy, "n", { size: 12 }), f.arrow(140, cy, 196, cy, "ln"), f.circle(216, cy, 12, "acc"), f.text(216, cy, "p", { size: 12 }), f.circle(256, cy - 10, 5, "obj"), f.text(270, cy - 10, "e⁻", { size: 11, a: "start" }));
    } else if (sahne === "surtunme") {
      s.add(f.line(80, cy + 16, 290, cy + 16, "ln"), f.rect(160, cy - 6, 50, 22, "obj", 2), f.arrow(214, cy + 5, 270, cy + 5, "acc"), f.arrow(156, cy + 12, 110, cy + 12, "ln"), f.text(242, cy - 6, "v", { size: 11 }), f.text(133, cy - 2, FC(f, "sürtünme", "friction", "Reibung"), { size: 11, halo: true }));
    } else if (sahne === "gunes") {
      for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; s.add(f.line(180 + 26 * Math.cos(a), cy + 26 * Math.sin(a), 180 + 36 * Math.cos(a), cy + 36 * Math.sin(a), "acc")); }
      s.add(f.circle(180, cy, 20, "acc"), f.text(236, cy, FC(f, "Güneş", "Sun", "Sonne"), { size: 11, cls: "mut", a: "start", halo: true }));
    } else {
      s.add(f.path(`M126 ${cy} A44 24 0 0 1 214 ${cy} A44 24 0 0 1 126 ${cy}`, "liq"), f.circle(170, cy, 18, "obj"), f.circle(290, cy, 9, "obj"));
      s.add(f.text(170, cy + 34, FC(f, "Dünya", "Earth", "Erde"), { size: 11, cls: "mut", halo: true }), f.text(290, cy + 24, FC(f, "Ay", "Moon", "Mond"), { size: 11, cls: "mut", halo: true }));
    }
    return s;
  };

  QB.add({
    id: "yazili-kuvvet-k1011-temel-kuvvet-tablosu", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "k1011-k9a-temel-tablo", type: "yazili", skills: ["veri", "gerekce", "aciklama"], outcome: "FİZ.9.2.5",
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "Fe * 100", decimals: 0,
        text: L3("Atom çekirdeği içindeki bir uzaklıkta iki proton arasındaki elektromanyetik itme yaklaşık {Fe} N'dur. Tablodaki göreli şiddetlere göre aynı uzaklıkta güçlü kuvvet yaklaşık kaç N'dur?", "At a distance inside a nucleus the electromagnetic repulsion between two protons is about {Fe} N. Using the relative strengths in the table, about how many newtons is the strong force at the same distance?", "In einem Abstand innerhalb eines Kerns beträgt die elektromagnetische Abstoßung zweier Protonen etwa {Fe} N. Wie viel Newton beträgt nach den relativen Stärken der Tabelle die starke Kraft im selben Abstand etwa?"),
        solution: L3("Güçlü kuvvet elektromanyetik kuvvetten yaklaşık 1 / 10⁻² = 100 kat şiddetlidir: {Fe} · 100 = {=Fe*100:0} N.", "The strong force is about 1 / 10⁻² = 100 times stronger: {Fe} · 100 = {=Fe*100:0} N.", "Die starke Kraft ist etwa 1 / 10⁻² = 100-mal stärker: {Fe} · 100 = {=Fe*100:0} N.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Güçlü kuvvet", "The strong force", "Die starke Kraft"), L3("Elektromanyetik kuvvet", "The electromagnetic force", "Die elektromagnetische Kraft"), L3("Kütle çekim kuvveti", "The gravitational force", "Die Gravitationskraft")),
        text: L3("Proton ve nötronları atom çekirdeğinde bir arada tutan kuvvet hangisidir?", "Which force holds protons and neutrons together in the nucleus?", "Welche Kraft hält Protonen und Neutronen im Kern zusammen?"),
        solution: L3("Protonlar birbirini elektriksel olarak iter; onları çok kısa uzaklıkta bir arada tutan, ondan yaklaşık 100 kat şiddetli olan güçlü kuvvettir.", "Protons repel electrically; what holds them together at very short distance is the strong force, about 100 times stronger.", "Protonen stoßen sich elektrisch ab; zusammengehalten werden sie auf sehr kurze Entfernung von der etwa 100-mal stärkeren starken Kraft.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Kütle çekim kuvveti", "The gravitational force", "Die Gravitationskraft"), L3("Zayıf kuvvet", "The weak force", "Die schwache Kraft"), L3("Güçlü kuvvet", "The strong force", "Die starke Kraft")),
        text: L3("Tabloya göre etki uzaklığı sınırsız olan kuvvetlerden en zayıfı hangisidir?", "According to the table, which is the weakest of the forces with unlimited range?", "Welche der Kräfte mit unbegrenzter Reichweite ist laut Tabelle die schwächste?"),
        solution: L3("Etki uzaklığı sınırsız olanlar elektromanyetik ve kütle çekim kuvvetleridir; ikisinden zayıf olanı kütle çekimidir (≈ 10⁻³⁸).", "The unlimited-range forces are electromagnetic and gravitational; the weaker of the two is gravity (≈ 10⁻³⁸).", "Unbegrenzte Reichweite haben die elektromagnetische und die Gravitationskraft; die schwächere ist die Gravitation (≈ 10⁻³⁸).") },
      { kind: "text",
        text: L3("Kütle çekim kuvveti tablodaki en zayıf kuvvet olduğu hâlde gezegenlerin ve yıldızların hareketini neden o belirler? Açıklayınız.", "Gravity is the weakest force in the table, yet it governs the motion of planets and stars. Explain why.", "Die Gravitation ist die schwächste Kraft der Tabelle und bestimmt trotzdem die Bewegung von Planeten und Sternen. Erkläre warum."),
        model: L3("Güçlü ve zayıf kuvvetlerin etki uzaklığı çekirdek boyutundadır, gök cisimleri arasında etkili olamazlar. Elektromanyetik kuvvet sınırsız uzaklığa etki eder ama büyük cisimlerde artı ve eksi yükler neredeyse eşit olduğundan etkileri birbirini götürür. Kütle çekimi ise hep çeker, sınırsız uzaklığa etki eder ve kütleyle büyür; bu yüzden çok büyük kütleler arasında baskın olur.", "The strong and weak forces act only over nuclear distances, so they cannot act between celestial bodies. The electromagnetic force has unlimited range, but large bodies hold nearly equal positive and negative charge, so its effects cancel. Gravity always attracts, has unlimited range and grows with mass, so it dominates between very large masses.", "Starke und schwache Kraft wirken nur über Kernabstände und nicht zwischen Himmelskörpern. Die elektromagnetische Kraft reicht unbegrenzt weit, aber große Körper tragen fast gleich viel positive und negative Ladung, sodass sich ihre Wirkungen aufheben. Die Gravitation zieht immer an, reicht unbegrenzt weit und wächst mit der Masse; deshalb beherrscht sie sehr große Massen."),
        rubric: [
          { points: 1, text: L3("Güçlü ve zayıf kuvvetin etki uzaklığının çok kısa olduğunu belirtir.", "States that the strong and weak forces have very short range.", "Nennt die sehr kurze Reichweite der starken und schwachen Kraft.") },
          { points: 1, text: L3("Büyük cisimlerin yüksüz olduğunu, elektromanyetik etkilerin birbirini götürdüğünü açıklar.", "Explains that large bodies are neutral so electromagnetic effects cancel.", "Erklärt, dass große Körper neutral sind und sich elektromagnetische Wirkungen aufheben.") },
          { points: 1, text: L3("Kütle çekiminin hep çekici olduğunu ve kütleyle büyüdüğünü yazar.", "Writes that gravity always attracts and grows with mass.", "Schreibt, dass die Gravitation immer anzieht und mit der Masse wächst.") },
        ] },
    ],
    scenarios: [
      { // k1
        vars: { rot: "0", ans: "1", Fe: { values: [50, 100, 230] } },
        figure: (v, f) => temelFig(f, "cekirdek"),
        text: T("Fizik dersinde doğadaki dört temel kuvvet, göreli şiddetleri ve etki uzaklıklarıyla bir tabloda karşılaştırılıyor. Tabloyu kullanarak aşağıdaki soruları cevaplayınız.", "In a physics lesson the four fundamental forces of nature are compared in a table with their relative strengths and ranges. Use the table to answer the questions below.", "Im Physikunterricht werden die vier Grundkräfte der Natur mit ihren relativen Stärken und Reichweiten in einer Tabelle verglichen. Beantworte mit der Tabelle die folgenden Fragen."),
        parts: [{}, {}, {}, {}],
      },
      { // k2
        vars: { rot: "1", ans: "3", Fe: { values: [40, 80, 120] } },
        figure: (v, f) => temelFig(f, "beta"),
        text: T("Bir müzede radyoaktivite bölümünü gezen öğrencilere, bazı çekirdeklerde bir nötronun protona dönüşerek elektron yaydığı (beta bozunması) anlatılıyor. Panoda doğadaki dört temel kuvvet tablodaki gibi karşılaştırılmıştır. Aşağıdaki soruları cevaplayınız.", "Students visiting the radioactivity section of a museum learn that in some nuclei a neutron turns into a proton and emits an electron (beta decay). A board compares the four fundamental forces as in the table. Answer the questions below.", "Schülern in der Radioaktivitätsabteilung eines Museums wird erklärt, dass sich in manchen Kernen ein Neutron in ein Proton umwandelt und ein Elektron aussendet (Betazerfall). Eine Tafel vergleicht die vier Grundkräfte wie in der Tabelle. Beantworte die folgenden Fragen."),
        parts: [{}, { text: L3("Beta bozunmasından sorumlu temel kuvvet hangisidir?", "Which fundamental force is responsible for beta decay?", "Welche Grundkraft ist für den Betazerfall verantwortlich?"), options: ROT(L3("Zayıf kuvvet", "The weak force", "Die schwache Kraft"), L3("Güçlü kuvvet", "The strong force", "Die starke Kraft"), L3("Kütle çekim kuvveti", "The gravitational force", "Die Gravitationskraft")), solution: L3("Bir parçacığın başka bir parçacığa dönüşmesine yol açan bozunmalar zayıf kuvvetle gerçekleşir.", "Decays in which one particle changes into another are caused by the weak force.", "Zerfälle, bei denen sich ein Teilchen in ein anderes umwandelt, werden von der schwachen Kraft bewirkt.") }, {}, {}],
      },
      { // k3
        vars: { rot: "2", ans: "2", Fe: { values: [60, 150, 200] } },
        figure: (v, f) => temelFig(f, "surtunme"),
        text: T("Bir öğrenci, masada kayan bir kitabı yavaşlatan sürtünmenin, ipi geren kuvvetin ve tezgâhın kitabı taşımasının aslında hangi temel kuvvetten kaynaklandığını araştırıyor. Elindeki tabloda dört temel kuvvet karşılaştırılmıştır. Aşağıdaki soruları cevaplayınız.", "A student investigates which fundamental force is really behind the friction slowing a sliding book, the tension in a string and a table holding up a book. The table in hand compares the four fundamental forces. Answer the questions below.", "Ein Schüler untersucht, welche Grundkraft eigentlich hinter der Reibung eines gleitenden Buchs, der Spannung in einer Schnur und dem Tragen eines Buchs durch den Tisch steckt. Seine Tabelle vergleicht die vier Grundkräfte. Beantworte die folgenden Fragen."),
        parts: [{}, { text: L3("Sürtünme, ip gerilmesi ve yüzeylerin birbirini itmesi gibi temas kuvvetleri hangi temel kuvvetten kaynaklanır?", "Which fundamental force is behind contact forces such as friction, tension and surfaces pushing on each other?", "Auf welcher Grundkraft beruhen Kontaktkräfte wie Reibung, Seilspannung und das Gegeneinanderdrücken von Oberflächen?"), options: ROT(L3("Elektromanyetik kuvvet", "The electromagnetic force", "Die elektromagnetische Kraft"), L3("Kütle çekim kuvveti", "The gravitational force", "Die Gravitationskraft"), L3("Zayıf kuvvet", "The weak force", "Die schwache Kraft")), solution: L3("Temas kuvvetleri, yüzeylerdeki atomların elektron bulutları arasındaki elektriksel etkileşmelerden doğar; yani elektromanyetik kuvvettir.", "Contact forces come from electrical interactions between the electron clouds of atoms at the surfaces, so they are electromagnetic.", "Kontaktkräfte entstehen aus elektrischen Wechselwirkungen zwischen den Elektronenhüllen der Oberflächenatome; sie sind also elektromagnetisch.") }, {}, {}],
      },
      { // k4
        vars: { rot: "0", ans: "1", Fe: { values: [90, 110, 180] } },
        figure: (v, f) => temelFig(f, "gunes"),
        text: T("Bir belgeselde, Güneş'in merkezinde hidrojen çekirdeklerinin birleşerek helyum oluşturduğu ve bu sırada büyük bir enerji açığa çıktığı anlatılıyor. Belgeselde gösterilen tabloda dört temel kuvvet karşılaştırılmıştır. Aşağıdaki soruları cevaplayınız.", "A documentary explains that in the Sun's core hydrogen nuclei fuse into helium, releasing a great deal of energy. The table shown compares the four fundamental forces. Answer the questions below.", "Eine Dokumentation erklärt, dass im Sonnenkern Wasserstoffkerne zu Helium verschmelzen und dabei viel Energie frei wird. Die gezeigte Tabelle vergleicht die vier Grundkräfte. Beantworte die folgenden Fragen."),
        parts: [{}, {}, {}, { text: L3("Güneş'teki gazı merkezde sıkıştırıp bir arada tutan kuvvet ile çekirdekleri birleşince bir arada tutan kuvvet farklıdır. Bu iki kuvveti adlandırıp her birinin neden o ölçekte baskın olduğunu açıklayınız.", "The force that squeezes the Sun's gas together at the centre differs from the force that holds the nuclei together once they fuse. Name the two forces and explain why each dominates at its scale.", "Die Kraft, die das Sonnengas im Zentrum zusammenpresst, ist eine andere als die, die die Kerne nach der Verschmelzung zusammenhält. Nenne beide Kräfte und erkläre, warum jede auf ihrer Größenskala vorherrscht."), model: L3("Güneş'in gazını bir arada tutan kütle çekimidir: zayıf olsa da hep çeker, sınırsız uzaklığa etki eder ve Güneş'in dev kütlesiyle büyür. Birleşen çekirdekleri bir arada tutan güçlü kuvvettir: etki uzaklığı çekirdek boyutundadır ama bu uzaklıkta protonların elektriksel itmesinden yaklaşık 100 kat şiddetlidir.", "Gravity holds the Sun's gas together: weak as it is, it always attracts, has unlimited range and grows with the Sun's huge mass. The strong force holds the fused nuclei together: its range is only nuclear, but at that distance it is about 100 times stronger than the electrical repulsion of the protons.", "Die Gravitation hält das Sonnengas zusammen: Sie ist schwach, zieht aber immer an, reicht unbegrenzt weit und wächst mit der riesigen Sonnenmasse. Die starke Kraft hält die verschmolzenen Kerne zusammen: Ihre Reichweite ist nur kernklein, dort ist sie aber etwa 100-mal stärker als die elektrische Abstoßung der Protonen.") }],
      },
      { // k5
        vars: { rot: "1", ans: "3", Fe: { values: [70, 140, 210] } },
        figure: (v, f) => temelFig(f, "gelgit"),
        text: T("Kıyıda yaşayan bir öğrenci, deniz seviyesinin günde iki kez yükselip alçaldığını (gelgit) fark ediyor ve bunun nedenini araştırırken doğadaki dört temel kuvveti karşılaştıran tabloya ulaşıyor. Aşağıdaki soruları cevaplayınız.", "A student living on the coast notices that the sea level rises and falls twice a day (tides) and, looking for the cause, finds a table comparing the four fundamental forces. Answer the questions below.", "Eine Schülerin an der Küste bemerkt, dass der Meeresspiegel zweimal am Tag steigt und fällt (Gezeiten), und findet bei der Ursachensuche eine Tabelle der vier Grundkräfte. Beantworte die folgenden Fragen."),
        parts: [{}, { text: L3("Gelgite yol açan temel kuvvet hangisidir?", "Which fundamental force causes the tides?", "Welche Grundkraft verursacht die Gezeiten?"), options: ROT(L3("Kütle çekim kuvveti", "The gravitational force", "Die Gravitationskraft"), L3("Elektromanyetik kuvvet", "The electromagnetic force", "Die elektromagnetische Kraft"), L3("Güçlü kuvvet", "The strong force", "Die starke Kraft")), solution: L3("Gelgit, Ay'ın (ve Güneş'in) Dünya'nın farklı yerlerine uyguladığı kütle çekim kuvvetinin farklı olmasından doğar.", "Tides arise because the Moon's (and Sun's) gravitational pull differs at different places on Earth.", "Gezeiten entstehen, weil die Anziehung von Mond (und Sonne) an verschiedenen Orten der Erde verschieden stark ist.") }, {}, {}],
      },
    ],
  });

  // =====================================================================================
  // 4) Küçük bir mıknatıs Dünya'nın çekimine karşı (FİZ.9.2.5) — aile k1011-k9a-miknatis-kaldirma
  //    n tane cisim, her biri m kütleli; tek cismin ağırlığı w = m/100 (birim kurguya göre N, mN, kN)
  // =====================================================================================
  const kaldirFig = (f, v, o) => {
    const s = f.svg(340, 230);
    s.add(f.line(80, 16, 220, 16, "ln thick"), f.line(150, 16, 150, 30, "ln"));
    if (o.tarak) { s.add(f.rect(96, 30, 108, 14, "obj", 3)); for (let x = 100; x <= 200; x += 6) s.add(f.line(x, 44, x, 54, "ln")); }
    else { s.add(f.rect(120, 30, 30, 26, "acc", 2), f.rect(150, 30, 30, 26, "obj", 2), f.text(135, 43, o.bobin ? "" : "N", { size: 11 }), f.text(165, 43, o.bobin ? "" : "S", { size: 11 })); }
    const goster = Math.min(v.n, 5), y0 = o.tarak ? 62 : 62;
    for (let i = 0; i < goster; i++) {
      const y = y0 + i * 26, cx = o.tarak ? 112 + i * 18 : 150;
      const yy = o.tarak ? 64 + (i % 2) * 8 : y;
      if (o.sekil === "atas") s.add(f.rect(cx - 6, yy, 12, 20, "ln", 5));
      else if (o.sekil === "civi") s.add(f.line(cx, yy, cx, yy + 22, "ln thick"), f.line(cx - 5, yy, cx + 5, yy, "ln thick"));
      else if (o.sekil === "kagit") s.add(f.rect(cx - 5, yy, 10, 8, "obj", 1));
      else if (o.sekil === "levha") s.add(f.rect(cx - 30, yy, 60, 18, "obj", 2));
      else s.add(f.circle(cx, yy + 10, 10, "obj"));
    }
    if (v.n > goster) s.add(f.text(o.tarak ? 210 : 150, o.tarak ? 70 : y0 + goster * 26 + 6, "…", { size: 16, a: "middle" }));
    s.add(f.text(232, 120, o.etiket, { size: 12, a: "start", halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-kuvvet-k1011-miknatis-kaldirma", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k1011-k9a-miknatis-kaldirma", type: "yazili", skills: ["hesap", "gerekce", "aciklama"], outcome: "FİZ.9.2.5",
    where: ["abs(n * m / m2 - round(n * m / m2)) < 0.001", "n * m / m2 >= 2", "m2 != m"],
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "m / 100", decimals: 2,
        text: L3("Bir ataşın ağırlığı kaç N'dur? (g = 10 N/kg)", "What is the weight of one paper clip, in N? (g = 10 N/kg)", "Wie groß ist das Gewicht einer Büroklammer in N? (g = 10 N/kg)"),
        solution: L3("G = m·g = {=m/1000:3} kg · 10 = {=m/100:2} N.", "G = m·g = {=m/1000:3} kg · 10 = {=m/100:2} N.", "G = m·g = {=m/1000:3} kg · 10 = {=m/100:2} N.") },
      { kind: "number", points: 2, unit: "N", answer: "n * m / 100", decimals: 2,
        text: L3("Mıknatıs, ataşların hepsini tuttuğuna göre mıknatısın ataş zincirine uyguladığı kuvvet en az kaç N'dur?", "Since the magnet holds all the clips, at least how many newtons of force does it exert on the chain?", "Da der Magnet alle Klammern hält, wie viel Newton übt er mindestens auf die Kette aus?"),
        partial: [{ points: 1, text: L3("Zincirin toplam ağırlığını mıknatısın dengelemesi gerektiğini belirtir.", "States that the magnet must balance the chain's total weight.", "Nennt, dass der Magnet das Gesamtgewicht der Kette ausgleichen muss.") }],
        solution: L3("Mıknatıs zincirin toplam ağırlığını dengeler: F ≥ {n} · {=m/100:2} = {=n*m/100:2} N.", "The magnet balances the chain's total weight: F ≥ {n} · {=m/100:2} = {=n*m/100:2} N.", "Der Magnet gleicht das Gesamtgewicht aus: F ≥ {n} · {=m/100:2} = {=n*m/100:2} N.") },
      { kind: "number", points: 1, answer: "n * m / m2", decimals: 0,
        text: L3("Mıknatıs en çok bu kadar kuvvet uygulayabiliyorsa, kütlesi {m2} g olan ataşlardan en çok kaç tanesini tutabilir?", "If the magnet can exert at most this force, how many clips of mass {m2} g can it hold at most?", "Wenn der Magnet höchstens diese Kraft aufbringt, wie viele Klammern mit {m2} g kann er höchstens halten?"),
        solution: L3("Bir ataşın ağırlığı {=m2/100:2} N: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} tane.", "One clip weighs {=m2/100:2} N: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} clips.", "Eine Klammer wiegt {=m2/100:2} N: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} Stück.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Elektromanyetik kuvvet, Dünya'nın aynı cisimlere uyguladığı çekimden büyük ya da ona eşittir.", "The electromagnetic force is greater than or equal to Earth's pull on the same objects.", "Die elektromagnetische Kraft ist größer als oder gleich der Anziehung der Erde auf dieselben Körper."), L3("Dünya'nın çekimi elektromanyetik kuvvetten büyüktür.", "Earth's pull is greater than the electromagnetic force.", "Die Anziehung der Erde ist größer als die elektromagnetische Kraft."), L3("İki kuvvet farklı türden olduğu için karşılaştırılamaz.", "The two forces are of different kinds and cannot be compared.", "Die beiden Kräfte sind verschiedener Art und lassen sich nicht vergleichen.")),
        text: L3("Cisimler düşmediğine göre aşağıdakilerden hangisi doğrudur?", "Since the objects do not fall, which statement is correct?", "Da die Körper nicht fallen, welche Aussage ist richtig?"),
        solution: L3("Cisimler düşmüyorsa yukarı doğru elektromanyetik kuvvet, aşağı doğru kütle çekimini en az dengeler.", "If the objects do not fall, the upward electromagnetic force at least balances the downward gravity.", "Fallen die Körper nicht, gleicht die elektromagnetische Kraft nach oben die Gravitation nach unten mindestens aus.") },
      { kind: "text",
        text: L3("Elinizde tutabileceğiniz küçük bir cismin, kütlesi çok büyük olan Dünya'nın çekimini yenebilmesi, elektromanyetik kuvvet ile kütle çekim kuvvetinin şiddeti hakkında ne gösterir? Açıklayınız.", "What does it show about the strengths of the electromagnetic and gravitational forces that a small object you can hold beats the pull of the enormous Earth? Explain.", "Was zeigt es über die Stärke der elektromagnetischen und der Gravitationskraft, dass ein kleiner Körper, den man in der Hand hält, die Anziehung der riesigen Erde überwindet? Erkläre."),
        model: L3("Dünya'nın kütlesi elimizdeki cisimden kat kat büyük olduğu hâlde, küçük cisim {n} parçayı Dünya'nın çekimine karşı tutabiliyor. Demek ki elektromanyetik kuvvet kütle çekim kuvvetinden çok daha şiddetlidir. Kütle çekimini büyük kılan yalnızca Dünya'nın çok büyük kütlesidir.", "Earth's mass is vastly larger than the small object's, yet the small object holds {n} pieces against Earth's pull. So the electromagnetic force is far stronger than gravity. What makes gravity noticeable here is only Earth's huge mass.", "Obwohl die Erdmasse ungeheuer viel größer ist, hält der kleine Körper {n} Teile gegen die Erdanziehung. Die elektromagnetische Kraft ist also viel stärker als die Gravitation. Spürbar wird die Gravitation hier nur durch die riesige Erdmasse."),
        rubric: [
          { points: 1, text: L3("İki kuvvetin zıt yönde olduğunu ve elektromanyetik kuvvetin baskın geldiğini belirtir.", "States that the two forces are opposite and the electromagnetic one wins.", "Nennt die entgegengesetzten Kräfte und dass die elektromagnetische überwiegt.") },
          { points: 1, text: L3("Kaynakların büyüklüklerini (küçük cisim ve Dünya) karşılaştırır.", "Compares the sizes of the sources (small object and Earth).", "Vergleicht die Größe der Quellen (kleiner Körper und Erde).") },
          { points: 1, text: L3("Elektromanyetik kuvvetin kütle çekiminden çok daha şiddetli olduğu sonucuna varır.", "Concludes that the electromagnetic force is much stronger than gravity.", "Folgert, dass die elektromagnetische Kraft viel stärker als die Gravitation ist.") },
        ] },
    ],
    scenarios: [
      { // k1
        vars: { rot: "0", ans: "1", n: { values: [8, 12, 16] }, m: { values: [1, 2] }, m2: { values: [0.5, 4] } },
        figure: (v, f) => kaldirFig(f, v, { sekil: "atas", etiket: FC(f, `${v.n} ataş`, `${v.n} clips`, `${v.n} Klammern`) }),
        text: T("Bir öğrenci, masa üstüne sabitlediği küçük bir mıknatısa ataşları uç uca ekleyerek zincir yapıyor. Mıknatıs, her birinin kütlesi {m} g olan {n} ataşı düşürmeden tutuyor. Aşağıdaki soruları cevaplayınız.", "A student hangs paper clips end to end from a small magnet fixed above a desk. The magnet holds {n} clips of {m} g each without dropping them. Answer the questions below.", "Eine Schülerin hängt Büroklammern aneinander an einen kleinen, über dem Tisch befestigten Magneten. Er hält {n} Klammern zu je {m} g, ohne dass sie fallen. Beantworte die folgenden Fragen."),
        parts: [{}, {}, {}, {}, {}],
      },
      { // k2
        vars: { rot: "1", ans: "3", n: { values: [6, 10, 15] }, m: { values: [5, 10] }, m2: { values: [2.5, 15] } },
        figure: (v, f) => kaldirFig(f, v, { sekil: "civi", bobin: true, etiket: FC(f, `${v.n} çivi`, `${v.n} nails`, `${v.n} Nägel`) }),
        text: T("Bir teknoloji dersinde, demir çekirdeğe tel sarılarak bir elektromıknatıs yapılıyor. Pile bağlanan elektromıknatıs, her birinin kütlesi {m} g olan {n} çiviyi uç uca tutuyor. Aşağıdaki soruları cevaplayınız.", "In a technology class an electromagnet is made by winding wire around an iron core. Connected to a battery, it holds {n} nails of {m} g each end to end. Answer the questions below.", "Im Technikunterricht wird ein Elektromagnet gebaut, indem Draht um einen Eisenkern gewickelt wird. An eine Batterie angeschlossen hält er {n} Nägel zu je {m} g aneinander. Beantworte die folgenden Fragen."),
        parts: [{ unit: "N", decimals: 2, text: L3("Bir çivinin ağırlığı kaç N'dur? (g = 10 N/kg)", "What is the weight of one nail, in N? (g = 10 N/kg)", "Wie groß ist das Gewicht eines Nagels in N? (g = 10 N/kg)") }, { unit: "N", decimals: 2, text: L3("Elektromıknatıs çivilerin hepsini tuttuğuna göre çivi zincirine uyguladığı kuvvet en az kaç N'dur?", "Since the electromagnet holds all the nails, at least how many newtons does it exert on the chain?", "Da der Elektromagnet alle Nägel hält, wie viel Newton übt er mindestens auf die Kette aus?") }, { text: L3("Elektromıknatıs en çok bu kadar kuvvet uygulayabiliyorsa, kütlesi {m2} g olan çivilerden en çok kaç tanesini tutabilir?", "If the electromagnet can exert at most this force, how many nails of mass {m2} g can it hold at most?", "Wenn der Elektromagnet höchstens diese Kraft aufbringt, wie viele Nägel mit {m2} g kann er höchstens halten?"), solution: L3("Bir çivinin ağırlığı {=m2/100:2} N: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} tane.", "One nail weighs {=m2/100:2} N: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} nails.", "Ein Nagel wiegt {=m2/100:2} N: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} Stück.") }, {}, {}],
      },
      { // k3
        vars: { rot: "2", ans: "2", n: { values: [5, 8, 10] }, m: { values: [10, 20] }, m2: { values: [5, 40] } },
        figure: (v, f) => kaldirFig(f, v, { sekil: "kagit", tarak: true, etiket: FC(f, `${v.n} kâğıt parçası`, `${v.n} bits of paper`, `${v.n} Papierschnipsel`) }),
        text: T("Saçına sürtülen plastik bir tarak, masadaki küçük kâğıt parçalarının üzerine tutuluyor. Tarak, her birinin kütlesi {m} mg olan {n} kâğıt parçasını masadan kaldırıp tutuyor. Aşağıdaki soruları cevaplayınız (1 mg = 0,001 g).", "A plastic comb rubbed on hair is held over small bits of paper on a desk. It lifts and holds {n} bits of paper of {m} mg each. Answer the questions below (1 mg = 0.001 g).", "Ein am Haar geriebener Plastikkamm wird über kleine Papierschnipsel auf dem Tisch gehalten. Er hebt {n} Schnipsel zu je {m} mg hoch und hält sie. Beantworte die folgenden Fragen (1 mg = 0,001 g)."),
        parts: [{ unit: "mN", decimals: 2, text: L3("Bir kâğıt parçasının ağırlığı kaç mN'dur? (g = 10 N/kg, 1 N = 1000 mN)", "What is the weight of one bit of paper, in mN? (g = 10 N/kg, 1 N = 1000 mN)", "Wie groß ist das Gewicht eines Schnipsels in mN? (g = 10 N/kg, 1 N = 1000 mN)"), solution: L3("G = m·g = {m} mg · 10 N/kg = {=m/100:2} mN.", "G = m·g = {m} mg · 10 N/kg = {=m/100:2} mN.", "G = m·g = {m} mg · 10 N/kg = {=m/100:2} mN.") }, { unit: "mN", decimals: 2, text: L3("Tarak kâğıtların hepsini tuttuğuna göre kâğıtlara uyguladığı toplam kuvvet en az kaç mN'dur?", "Since the comb holds all the bits, at least how many mN does it exert on them in total?", "Da der Kamm alle Schnipsel hält, wie viel mN übt er insgesamt mindestens auf sie aus?"), solution: L3("Tarak kâğıtların toplam ağırlığını dengeler: F ≥ {n} · {=m/100:2} = {=n*m/100:2} mN.", "The comb balances the total weight: F ≥ {n} · {=m/100:2} = {=n*m/100:2} mN.", "Der Kamm gleicht das Gesamtgewicht aus: F ≥ {n} · {=m/100:2} = {=n*m/100:2} mN.") }, { text: L3("Tarak en çok bu kadar kuvvet uygulayabiliyorsa, kütlesi {m2} mg olan kâğıt parçalarından en çok kaç tanesini tutabilir?", "If the comb can exert at most this force, how many bits of mass {m2} mg can it hold at most?", "Wenn der Kamm höchstens diese Kraft aufbringt, wie viele Schnipsel mit {m2} mg kann er höchstens halten?"), solution: L3("Bir parçanın ağırlığı {=m2/100:2} mN: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} tane.", "One bit weighs {=m2/100:2} mN: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} bits.", "Ein Schnipsel wiegt {=m2/100:2} mN: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} Stück.") }, {}, {}],
      },
      { // k4
        vars: { rot: "0", ans: "1", n: { values: [3, 5, 6] }, m: { values: [200, 400] }, m2: { values: [100, 600] } },
        figure: (v, f) => kaldirFig(f, v, { sekil: "levha", bobin: true, etiket: FC(f, `${v.n} levha`, `${v.n} plates`, `${v.n} Platten`) }),
        text: T("Bir hurdalıkta vince bağlı büyük bir elektromıknatıs, her birinin kütlesi {m} kg olan {n} çelik levhayı üst üste yapışmış hâlde kaldırıyor. Aşağıdaki soruları cevaplayınız.", "At a scrapyard a large electromagnet on a crane lifts {n} steel plates of {m} kg each, stuck together. Answer the questions below.", "Auf einem Schrottplatz hebt ein großer Elektromagnet an einem Kran {n} aneinanderhaftende Stahlplatten zu je {m} kg. Beantworte die folgenden Fragen."),
        parts: [{ unit: "kN", decimals: 1, text: L3("Bir levhanın ağırlığı kaç kN'dur? (g = 10 N/kg, 1 kN = 1000 N)", "What is the weight of one plate, in kN? (g = 10 N/kg, 1 kN = 1000 N)", "Wie groß ist das Gewicht einer Platte in kN? (g = 10 N/kg, 1 kN = 1000 N)"), solution: L3("G = m·g = {m} · 10 = {=m*10:0} N = {=m/100:1} kN.", "G = m·g = {m} · 10 = {=m*10:0} N = {=m/100:1} kN.", "G = m·g = {m} · 10 = {=m*10:0} N = {=m/100:1} kN.") }, { unit: "kN", decimals: 1, text: L3("Elektromıknatıs levhaların hepsini tuttuğuna göre levhalara uyguladığı kuvvet en az kaç kN'dur?", "Since the electromagnet holds all the plates, at least how many kN does it exert on them?", "Da der Elektromagnet alle Platten hält, wie viel kN übt er mindestens auf sie aus?"), solution: L3("Elektromıknatıs levhaların toplam ağırlığını dengeler: F ≥ {n} · {=m/100:1} = {=n*m/100:1} kN.", "The electromagnet balances the total weight: F ≥ {n} · {=m/100:1} = {=n*m/100:1} kN.", "Der Elektromagnet gleicht das Gesamtgewicht aus: F ≥ {n} · {=m/100:1} = {=n*m/100:1} kN.") }, { text: L3("Elektromıknatıs en çok bu kadar kuvvet uygulayabiliyorsa, kütlesi {m2} kg olan levhalardan en çok kaç tanesini kaldırabilir?", "If the electromagnet can exert at most this force, how many plates of mass {m2} kg can it lift at most?", "Wenn der Elektromagnet höchstens diese Kraft aufbringt, wie viele Platten mit {m2} kg kann er höchstens heben?"), solution: L3("Bir levhanın ağırlığı {=m2/100:2} kN: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} tane.", "One plate weighs {=m2/100:2} kN: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} plates.", "Eine Platte wiegt {=m2/100:2} kN: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} Stück.") }, {}, {}],
      },
      { // k5
        vars: { rot: "1", ans: "3", n: { values: [5, 10] }, m: { values: [4, 8] }, m2: { values: [2, 20] } },
        figure: (v, f) => kaldirFig(f, v, { sekil: "bilye", etiket: FC(f, `${v.n} bilye`, `${v.n} balls`, `${v.n} Kugeln`) }),
        text: T("Bir bilim şenliğinde küçük bir mıknatısa çelik bilyeler art arda yapıştırılıyor. Mıknatıs, her birinin kütlesi {m} g olan {n} bilyeyi zincir hâlinde tutuyor. Aşağıdaki soruları cevaplayınız.", "At a science fair steel balls are attached one after another to a small magnet. The magnet holds a chain of {n} balls of {m} g each. Answer the questions below.", "Auf einem Wissenschaftsfest werden Stahlkugeln nacheinander an einen kleinen Magneten gehängt. Er hält eine Kette aus {n} Kugeln zu je {m} g. Beantworte die folgenden Fragen."),
        parts: [{ unit: "N", decimals: 2, text: L3("Bir bilyenin ağırlığı kaç N'dur? (g = 10 N/kg)", "What is the weight of one ball, in N? (g = 10 N/kg)", "Wie groß ist das Gewicht einer Kugel in N? (g = 10 N/kg)") }, { unit: "N", decimals: 2, text: L3("Mıknatıs bilyelerin hepsini tuttuğuna göre bilye zincirine uyguladığı kuvvet en az kaç N'dur?", "Since the magnet holds all the balls, at least how many newtons does it exert on the chain?", "Da der Magnet alle Kugeln hält, wie viel Newton übt er mindestens auf die Kette aus?") }, { text: L3("Mıknatıs en çok bu kadar kuvvet uygulayabiliyorsa, kütlesi {m2} g olan bilyelerden en çok kaç tanesini tutabilir?", "If the magnet can exert at most this force, how many balls of mass {m2} g can it hold at most?", "Wenn der Magnet höchstens diese Kraft aufbringt, wie viele Kugeln mit {m2} g kann er höchstens halten?"), solution: L3("Bir bilyenin ağırlığı {=m2/100:2} N: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} tane.", "One ball weighs {=m2/100:2} N: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} balls.", "Eine Kugel wiegt {=m2/100:2} N: {=n*m/100:2} / {=m2/100:2} = {=n*m/m2:0} Stück.") }, {}, {}],
      },
    ],
  });

  // =====================================================================================
  // 5) Eğik çekilen cismin kuvvet bileşenleri (FİZ.9.2.4) — aile k1011-k9a-egik-cekme
  //    F, yatayla θ açısı; c = cosθ, sn = sinθ
  // =====================================================================================
  const egikFig = (f, v, o) => {
    const s = f.svg(340, 200), yz = 160, L = 130;
    s.add(f.zemin(o.zemin, 10, 330, yz), f.nesne(o.nesne, o.itme ? 170 : 70, yz - 40, 70, 40, ""));
        const px = o.itme ? 170 : 140, py = yz - 26;
    const tx = o.itme ? px - L * v.c : px + L * v.c, ty = py - L * v.sn;
    if (o.itme) {
      s.add(f.arrow(tx, ty, px, py, "acc"), f.dashed(tx, ty, px, ty), f.dashed(px, ty, px, py));
      s.add(f.text(tx - 4, ty - 8, `F = ${f.n(v.F)} N`, { a: "start", halo: true }), f.text(tx + 44, ty + 12, `${o.aci}°`, { size: 11, halo: true }));
    } else {
      s.add(f.arrow(px, py, tx, ty, "acc"), f.dashed(px, py, tx, py), f.dashed(tx, py, tx, ty));
      s.add(f.text(tx + 4, ty - 6, `F = ${f.n(v.F)} N`, { a: "start", halo: true }), f.text(px + 34, py - 8, `${o.aci}°`, { size: 11, halo: true }));
    }
    s.add(f.text(o.itme ? px + 6 : (px + tx) / 2, o.itme ? ty + 4 : py + 14, FC(f, "yatay", "horizontal", "waagerecht"), { a: o.itme ? "start" : "middle", size: 11, cls: "mut", halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-kuvvet-k1011-egik-cekme-bilesen", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k1011-k9a-egik-cekme", type: "yazili", skills: ["hesap", "model", "gerekce"], outcome: "FİZ.9.2.4",
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "F * c", decimals: 0,
        text: L3("Kuvvetin yatay bileşeni kaç N'dur?", "What is the horizontal component of the force, in N?", "Wie groß ist die waagerechte Komponente der Kraft in N?"),
        solution: L3("Fx = F·cos{aci}° = {F} · {c} = {=F*c:0} N.", "Fx = F·cos{aci}° = {F} · {c} = {=F*c:0} N.", "Fx = F·cos{aci}° = {F} · {c} = {=F*c:0} N.") },
      { kind: "number", points: 1, unit: "N", answer: "F * sn", decimals: 0,
        text: L3("Kuvvetin düşey bileşeni kaç N'dur?", "What is the vertical component of the force, in N?", "Wie groß ist die senkrechte Komponente der Kraft in N?"),
        solution: L3("Fy = F·sin{aci}° = {F} · {sn} = {=F*sn:0} N.", "Fy = F·sin{aci}° = {F} · {sn} = {=F*sn:0} N.", "Fy = F·sin{aci}° = {F} · {sn} = {=F*sn:0} N.") },
      { kind: "number", points: 2, unit: "N", answer: "F - F * c", decimals: 0,
        text: L3("Aynı büyüklükteki kuvvet tamamen yatay uygulansaydı, cismi yatayda hareket ettiren kuvvet kaç N artardı?", "If the same-sized force were applied fully horizontally, by how many newtons would the force moving the object horizontally increase?", "Um wie viel Newton würde die Kraft, die den Körper waagerecht bewegt, zunehmen, wenn dieselbe Kraft ganz waagerecht wirkte?"),
        partial: [{ points: 1, text: L3("Yatay uygulanınca yatay bileşenin F'ye eşit olacağını belirtir.", "States that applied horizontally, the horizontal component equals F.", "Nennt, dass waagerecht die Komponente gleich F ist.") }],
        solution: L3("Yatay uygulanınca yatay etki {F} N olur: {F} − {=F*c:0} = {=F-F*c:0} N artar.", "Applied horizontally, the horizontal effect is {F} N: {F} − {=F*c:0} = {=F-F*c:0} N more.", "Waagerecht wirkt {F} N: {F} − {=F*c:0} = {=F-F*c:0} N mehr.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Yatay bileşen", "The horizontal component", "Die waagerechte Komponente"), L3("Düşey bileşen", "The vertical component", "Die senkrechte Komponente"), L3("İki bileşen eşit ölçüde", "Both components equally", "Beide Komponenten gleichermaßen")),
        text: L3("Cismi yatay yolda ilerleten bileşen hangisidir?", "Which component moves the object along the level ground?", "Welche Komponente bewegt den Körper auf dem waagerechten Boden vorwärts?"),
        solution: L3("Hareket yatay doğrultuda olduğundan cismi ilerleten yatay bileşendir; düşey bileşen cismi yere daha az (ya da daha çok) bastırır.", "The motion is horizontal, so the horizontal component moves it; the vertical component only presses it less (or more) onto the ground.", "Die Bewegung ist waagerecht, also bewegt die waagerechte Komponente den Körper; die senkrechte drückt ihn nur weniger (oder mehr) auf den Boden.") },
      { kind: "text",
        text: L3("Bulduğunuz iki bileşeni paralelkenar yöntemiyle yeniden toplayarak F kuvvetini elde edebileceğinizi gösteriniz ve kuvveti bileşenlerine ayırmanın bu durumda neden işe yaradığını açıklayınız.", "Show that adding the two components again with the parallelogram method gives back F, and explain why resolving the force into components is useful here.", "Zeige, dass die Addition der beiden Komponenten mit der Parallelogrammmethode wieder F ergibt, und erkläre, warum die Zerlegung hier nützlich ist."),
        model: L3("İki bileşen birbirine diktir; bunlarla kurulan paralelkenar bir dikdörtgendir ve köşegeni F'dir: √({=F*c:0}² + {=F*sn:0}²) = {F} N. Bileşenlere ayırınca kuvvetin hangi kısmının cismi ilerlettiğini (yatay), hangi kısmının cismi kaldırmaya ya da yere bastırmaya gittiğini (düşey) ayrı ayrı görebiliriz.", "The two components are perpendicular; the parallelogram they form is a rectangle whose diagonal is F: √({=F*c:0}² + {=F*sn:0}²) = {F} N. Resolving shows separately which part of the force moves the object (horizontal) and which part lifts it or presses it down (vertical).", "Die Komponenten stehen senkrecht; ihr Parallelogramm ist ein Rechteck mit der Diagonalen F: √({=F*c:0}² + {=F*sn:0}²) = {F} N. Die Zerlegung zeigt getrennt, welcher Teil den Körper bewegt (waagerecht) und welcher ihn anhebt oder andrückt (senkrecht)."),
        rubric: [
          { points: 1, text: L3("Bileşenlerin dik olduğunu ve paralelkenarın dikdörtgen olduğunu belirtir.", "States that the components are perpendicular so the parallelogram is a rectangle.", "Nennt, dass die Komponenten senkrecht sind und das Parallelogramm ein Rechteck ist.") },
          { points: 1, text: L3("Köşegenin F'ye eşit çıktığını hesapla gösterir.", "Shows by calculation that the diagonal equals F.", "Zeigt rechnerisch, dass die Diagonale gleich F ist.") },
          { points: 1, text: L3("Bileşenlerin farklı etkilerini (ilerletme, kaldırma/bastırma) açıklar.", "Explains the different effects of the components (moving, lifting or pressing).", "Erklärt die verschiedenen Wirkungen der Komponenten.") },
        ] },
    ],
    scenarios: [
      { // k1 kızak
        vars: { rot: "0", ans: "1", aci: "37", c: "0.8", sn: "0.6", F: { values: [50, 80, 100, 150] } },
        figure: (v, f) => egikFig(f, v, { zemin: "kar", nesne: "sled", aci: 37 }),
        text: T("Karlı bir yolda bir çocuk, kızağına bağlı ipi yatayla 37° açı yapacak biçimde {F} N'luk kuvvetle çekiyor (sin 37° = 0,6; cos 37° = 0,8). Aşağıdaki soruları cevaplayınız.", "On a snowy path a child pulls the sled's rope with a force of {F} N at 37° above the horizontal (sin 37° = 0.6; cos 37° = 0.8). Answer the questions below.", "Auf einem verschneiten Weg zieht ein Kind das Seil seines Schlittens mit {F} N unter 37° zur Waagerechten (sin 37° = 0,6; cos 37° = 0,8). Beantworte die folgenden Fragen."),
      },
      { // k2 tekerlekli valiz
        vars: { rot: "1", ans: "3", aci: "53", c: "0.6", sn: "0.8", F: { values: [20, 30, 40, 50] } },
        figure: (v, f) => egikFig(f, v, { zemin: "beton", nesne: "suitcase", aci: 53 }),
        text: T("Havalimanında bir yolcu tekerlekli valizini, sapı yatayla 53° açı yapacak biçimde {F} N'luk kuvvetle çekiyor (sin 53° = 0,8; cos 53° = 0,6). Aşağıdaki soruları cevaplayınız.", "At the airport a passenger pulls a wheeled suitcase by its handle with {F} N at 53° above the horizontal (sin 53° = 0.8; cos 53° = 0.6). Answer the questions below.", "Am Flughafen zieht ein Reisender seinen Rollkoffer am Griff mit {F} N unter 53° zur Waagerechten (sin 53° = 0,8; cos 53° = 0,6). Beantworte die folgenden Fragen."),
      },
      { // k3 kutu itme (aşağı doğru eğik)
        vars: { rot: "2", ans: "2", aci: "37", c: "0.8", sn: "0.6", F: { values: [100, 150, 200, 250] } },
        figure: (v, f) => egikFig(f, v, { zemin: "parke", nesne: "crate", aci: 37, itme: true }),
        text: T("Bir işçi, parke zemindeki ağır bir sandığı arkasından, yatayla 37° açı yapacak biçimde aşağı doğru eğik {F} N'luk kuvvetle itiyor (sin 37° = 0,6; cos 37° = 0,8). Aşağıdaki soruları cevaplayınız.", "A worker pushes a heavy crate on a wooden floor from behind with {F} N directed downward at 37° below the horizontal (sin 37° = 0.6; cos 37° = 0.8). Answer the questions below.", "Ein Arbeiter schiebt eine schwere Kiste auf Parkett von hinten mit {F} N schräg nach unten, 37° unter der Waagerechten (sin 37° = 0,6; cos 37° = 0,8). Beantworte die folgenden Fragen."),
      },
      { // k4 oyuncak araba
        vars: { rot: "0", ans: "1", aci: "53", c: "0.6", sn: "0.8", F: { values: [5, 10, 15, 25] } },
        figure: (v, f) => egikFig(f, v, { zemin: "hali", nesne: "wagon", aci: 53 }),
        text: T("Bir çocuk, halı üzerindeki oyuncak arabasını ipten tutarak, ip yatayla 53° açı yapacak biçimde {F} N'luk kuvvetle çekiyor (sin 53° = 0,8; cos 53° = 0,6). Aşağıdaki soruları cevaplayınız.", "A child pulls a toy wagon on a carpet by its string with {F} N, the string at 53° above the horizontal (sin 53° = 0.8; cos 53° = 0.6). Answer the questions below.", "Ein Kind zieht seinen Spielzeugwagen auf dem Teppich an der Schnur mit {F} N, die Schnur 53° zur Waagerechten (sin 53° = 0,8; cos 53° = 0,6). Beantworte die folgenden Fragen."),
      },
      { // k5 bahçe arabası (el arabası değil, tekerlekli kasa) çekme
        vars: { rot: "1", ans: "3", aci: "37", c: "0.8", sn: "0.6", F: { values: [60, 90, 120] } },
        figure: (v, f) => egikFig(f, v, { zemin: "cimen", nesne: "cart", aci: 37 }),
        text: T("Bahçede bir öğrenci, toprak dolu tekerlekli bir kasayı tutamağından yatayla 37° açı yapan {F} N'luk kuvvetle çekiyor (sin 37° = 0,6; cos 37° = 0,8). Aşağıdaki soruları cevaplayınız.", "In a garden a student pulls a wheeled box full of soil by its handle with {F} N at 37° above the horizontal (sin 37° = 0.6; cos 37° = 0.8). Answer the questions below.", "Im Garten zieht ein Schüler eine mit Erde gefüllte Rollkiste am Griff mit {F} N unter 37° zur Waagerechten (sin 37° = 0,6; cos 37° = 0,8). Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 6) Kareli düzlemde üç kuvvetin uç uca toplanması (FİZ.9.2.4) — aile k1011-k9a-izgara-uc-uca
  //    Kare birimiyle bileşenler (x1, y1), (x2, y2), (x3, y3); bileşke (Rx, Ry) Pisagor üçlüsü; k: 1 kare kaç N
  // =====================================================================================
  const izgaraFig = (f, v, o) => {
    const s = f.svg(320, 246), c = 20, ox = 160, oy = 110;
    s.add(f.grid(60, 10, 10, 10, c));
    const V = [[v.x1, v.y1, "F₁"], [v.x2, v.y2, "F₂"], [v.x3, v.y3, "F₃"]];
    V.forEach(([x, y, ad]) => {
      const tx = ox + c * x, ty = oy - c * y, L = Math.hypot(x, y) || 1;
      s.add(f.arrow(ox, oy, tx, ty, "acc"), f.text(tx + (10 * x) / L, ty - (10 * y) / L, ad, { size: 12, cls: "b", halo: true }));
    });
    s.add(f.circle(ox, oy, 5, "obj"), f.text(ox - 8, oy + 14, o.ad, { size: 10, a: "end", cls: "mut", halo: true }), f.text(304, 22, FC(f, "K ↑", "N ↑", "N ↑"), { size: 11, cls: "mut" }), f.text(160, 230, FC(f, `1 kare = ${f.n(v.k)} ${o.birim}`, `1 square = ${f.n(v.k)} ${o.birim}`, `1 Kästchen = ${f.n(v.k)} ${o.birim}`), { size: 12, halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-kuvvet-k1011-izgara-uc-uca", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k1011-k9a-izgara-uc-uca", type: "yazili", skills: ["veri", "hesap", "model"], outcome: "FİZ.9.2.4",
    where: ["abs(x3) <= 4", "abs(y3) <= 4", "abs(x3) + abs(y3) >= 2", "x3 * y1 != x1 * y3", "x3 * y2 != x2 * y3"],
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "k * Rx", decimals: 0,
        text: L3("Bileşke kuvvetin yatay (doğu-batı) bileşeni kaç N'dur? (Doğuyu pozitif alınız.)", "What is the horizontal (east-west) component of the resultant, in N? (Take east as positive.)", "Wie groß ist die waagerechte (Ost-West-)Komponente der Resultierenden in N? (Osten positiv.)"),
        solution: L3("Yatay kare sayıları: {x1} + ({x2}) + ({x3}) = {=Rx:0} kare → {=k*Rx:0} N.", "Horizontal squares: {x1} + ({x2}) + ({x3}) = {=Rx:0} → {=k*Rx:0} N.", "Waagerechte Kästchen: {x1} + ({x2}) + ({x3}) = {=Rx:0} → {=k*Rx:0} N.") },
      { kind: "number", points: 1, unit: "N", answer: "k * Ry", decimals: 0,
        text: L3("Bileşke kuvvetin düşey (kuzey-güney) bileşeni kaç N'dur? (Kuzeyi pozitif alınız.)", "What is the vertical (north-south) component of the resultant, in N? (Take north as positive.)", "Wie groß ist die senkrechte (Nord-Süd-)Komponente der Resultierenden in N? (Norden positiv.)"),
        solution: L3("Düşey kare sayıları: {y1} + ({y2}) + ({y3}) = {=Ry:0} kare → {=k*Ry:0} N.", "Vertical squares: {y1} + ({y2}) + ({y3}) = {=Ry:0} → {=k*Ry:0} N.", "Senkrechte Kästchen: {y1} + ({y2}) + ({y3}) = {=Ry:0} → {=k*Ry:0} N.") },
      { kind: "number", points: 2, unit: "N", answer: "k * sqrt(Rx ^ 2 + Ry ^ 2)", decimals: 0,
        text: L3("Bileşke kuvvetin büyüklüğü kaç N'dur?", "What is the magnitude of the resultant force, in N?", "Wie groß ist der Betrag der resultierenden Kraft in N?"),
        partial: [{ points: 1, text: L3("Bileşenlerden Pisagor bağıntısını kurar.", "Sets up Pythagoras from the components.", "Stellt aus den Komponenten den Satz des Pythagoras auf.") }],
        solution: L3("R = √({=Rx:0}² + {=Ry:0}²) = {=sqrt(Rx^2+Ry^2):0} kare → {=k*sqrt(Rx^2+Ry^2):0} N.", "R = √({=Rx:0}² + {=Ry:0}²) = {=sqrt(Rx^2+Ry^2):0} squares → {=k*sqrt(Rx^2+Ry^2):0} N.", "R = √({=Rx:0}² + {=Ry:0}²) = {=sqrt(Rx^2+Ry^2):0} Kästchen → {=k*sqrt(Rx^2+Ry^2):0} N.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Bileşke değişmez.", "The resultant does not change.", "Die Resultierende ändert sich nicht."), L3("Bileşkenin büyüklüğü değişir.", "The size of the resultant changes.", "Der Betrag der Resultierenden ändert sich."), L3("Bileşkenin yalnız yönü değişir.", "Only the direction of the resultant changes.", "Nur die Richtung der Resultierenden ändert sich.")),
        text: L3("Kuvvetler uç uca eklenirken sıra F₃, F₁, F₂ olarak değiştirilirse bileşke için ne söylenebilir?", "If the forces are added tip to tail in the order F₃, F₁, F₂ instead, what can be said about the resultant?", "Was gilt für die Resultierende, wenn die Kräfte in der Reihenfolge F₃, F₁, F₂ aneinandergehängt werden?"),
        solution: L3("Bileşenler hangi sırayla toplanırsa toplansın aynı sonucu verir; bileşke değişmez.", "Components add to the same totals in any order, so the resultant is unchanged.", "Die Komponenten ergeben in jeder Reihenfolge dieselbe Summe; die Resultierende bleibt gleich.") },
      { kind: "text",
        text: L3("Uç uca ekleme yöntemini bu üç kuvvet için adım adım anlatınız ve bulduğunuz bileşkeyi dengeleyecek dördüncü kuvveti (büyüklük ve yön) belirtiniz.", "Describe the tip-to-tail method step by step for these three forces and state the fourth force (size and direction) that would balance the resultant.", "Beschreibe das Aneinanderhängen Schritt für Schritt für diese drei Kräfte und nenne die vierte Kraft (Betrag und Richtung), die die Resultierende ausgleicht."),
        model: L3("F₁'i çizerim, F₂'nin başlangıcını F₁'in ucuna, F₃'ün başlangıcını F₂'nin ucuna taşırım (yön ve uzunluk değişmeden). İlk kuvvetin başlangıcından son kuvvetin ucuna çizilen ok bileşkedir: ({=Rx:0}, {=Ry:0}) kare, yani {=k*sqrt(Rx^2+Ry^2):0} N. Dengeleyen kuvvet aynı büyüklükte ({=k*sqrt(Rx^2+Ry^2):0} N) ve bileşkeye zıt yönde, bileşenleri ({=-Rx:0}, {=-Ry:0}) kare olan kuvvettir.", "I draw F₁, move the tail of F₂ to the tip of F₁ and the tail of F₃ to the tip of F₂ (keeping length and direction). The arrow from the start of the first to the tip of the last is the resultant: ({=Rx:0}, {=Ry:0}) squares, i.e. {=k*sqrt(Rx^2+Ry^2):0} N. The balancing force has the same size ({=k*sqrt(Rx^2+Ry^2):0} N) and the opposite direction, with components ({=-Rx:0}, {=-Ry:0}) squares.", "Ich zeichne F₁, setze den Anfang von F₂ an die Spitze von F₁ und den Anfang von F₃ an die Spitze von F₂ (Länge und Richtung bleiben). Der Pfeil vom Anfang der ersten bis zur Spitze der letzten Kraft ist die Resultierende: ({=Rx:0}, {=Ry:0}) Kästchen, also {=k*sqrt(Rx^2+Ry^2):0} N. Die ausgleichende Kraft ist gleich groß ({=k*sqrt(Rx^2+Ry^2):0} N) und entgegengesetzt, mit den Komponenten ({=-Rx:0}, {=-Ry:0}) Kästchen."),
        rubric: [
          { points: 1, text: L3("Vektörlerin yön ve uzunluk korunarak uç uca taşındığını belirtir.", "States that vectors are moved tip to tail keeping length and direction.", "Nennt das Aneinanderhängen unter Erhalt von Länge und Richtung.") },
          { points: 1, text: L3("Bileşkenin ilk başlangıçtan son uca çizildiğini açıklar.", "Explains that the resultant runs from the first tail to the last tip.", "Erklärt, dass die Resultierende vom ersten Anfang zur letzten Spitze läuft.") },
          { points: 1, text: L3("Dengeleyen kuvveti eşit büyüklükte ve zıt yönde verir.", "Gives the balancing force as equal in size and opposite.", "Gibt die ausgleichende Kraft gleich groß und entgegengesetzt an.") },
        ] },
    ],
    scenarios: [
      { // k1 halka
        vars: { rot: "0", ans: "1", k: { values: [1, 2] }, idx: { values: [1, 2, 3, 4] }, Rx: "pick(idx, 3, -4, 6, 0)", Ry: "pick(idx, 4, 3, -8, 5)",
          x1: { values: [-3, -2, 2, 3] }, y1: { values: [1, 2, 3] }, x2: { values: [-4, -1, 1, 4] }, y2: { values: [-3, -2, 2] }, x3: "Rx - x1 - x2", y3: "Ry - y1 - y2" },
        figure: (v, f) => izgaraFig(f, v, { birim: "N", ad: FC(f, "halka", "ring", "Ring") }),
        text: T("Bir laboratuvar masasına yatay olarak sabitlenmiş kareli kâğıdın üzerinde küçük bir halkaya üç dinamometre bağlanıyor. Dinamometrelerin halkaya uyguladığı kuvvetler kareli kâğıda ölçekli olarak çizilmiştir (şekil üstten görünüştür; yukarı kuzeydir). Aşağıdaki soruları cevaplayınız.", "Three spring balances are attached to a small ring on squared paper fixed flat on a lab bench. The forces on the ring are drawn to scale on the paper (top view; up is north). Answer the questions below.", "Auf einem waagerecht befestigten Karopapier sind drei Kraftmesser an einem kleinen Ring befestigt. Ihre Kräfte auf den Ring sind maßstäblich eingezeichnet (Draufsicht; oben ist Norden). Beantworte die folgenden Fragen."),
      },
      { // k2 gemi
        vars: { rot: "1", ans: "3", k: { values: [500, 1000] }, idx: { values: [1, 2, 3, 4] }, Rx: "pick(idx, 3, -4, 6, 0)", Ry: "pick(idx, 4, 3, -8, 5)",
          x1: { values: [-3, -2, 2, 3] }, y1: { values: [1, 2, 3] }, x2: { values: [-4, -1, 1, 4] }, y2: { values: [-3, -2, 2] }, x3: "Rx - x1 - x2", y3: "Ry - y1 - y2" },
        figure: (v, f) => izgaraFig(f, v, { birim: "N", ad: FC(f, "gemi", "ship", "Schiff") }),
        text: T("Limanda bir gemiyi üç römorkör aynı anda farklı yönlerde çekiyor. Römorkörlerin gemiye uyguladığı kuvvetler kuşbakışı bir haritada kareli olarak ölçekli çizilmiştir (yukarı kuzeydir). Aşağıdaki soruları cevaplayınız.", "In a harbour three tugboats pull a ship at the same time in different directions. Their forces on the ship are drawn to scale on a squared bird's-eye map (up is north). Answer the questions below.", "Im Hafen ziehen drei Schlepper ein Schiff gleichzeitig in verschiedene Richtungen. Ihre Kräfte sind maßstäblich auf einer karierten Draufsichtkarte eingezeichnet (oben ist Norden). Beantworte die folgenden Fragen."),
      },
      { // k3 sandik
        vars: { rot: "2", ans: "2", k: { values: [10, 20] }, idx: { values: [1, 2, 3, 4] }, Rx: "pick(idx, 3, -4, 6, 0)", Ry: "pick(idx, 4, 3, -8, 5)",
          x1: { values: [-3, -2, 2, 3] }, y1: { values: [1, 2, 3] }, x2: { values: [-4, -1, 1, 4] }, y2: { values: [-3, -2, 2] }, x3: "Rx - x1 - x2", y3: "Ry - y1 - y2" },
        figure: (v, f) => izgaraFig(f, v, { birim: "N", ad: FC(f, "sandık", "crate", "Kiste") }),
        text: T("Bir depoda üç işçi, zemindeki bir sandığı iplerle farklı yönlerde çekiyor. İşçilerin sandığa uyguladığı kuvvetler, depo planı üzerinde kareli olarak ölçekli çizilmiştir (üstten görünüş; yukarı kuzeydir). Aşağıdaki soruları cevaplayınız.", "In a warehouse three workers pull a crate on the floor with ropes in different directions. Their forces are drawn to scale on a squared plan of the warehouse (top view; up is north). Answer the questions below.", "In einem Lager ziehen drei Arbeiter eine Kiste mit Seilen in verschiedene Richtungen. Ihre Kräfte sind maßstäblich auf einem karierten Lagerplan eingezeichnet (Draufsicht; oben ist Norden). Beantworte die folgenden Fragen."),
      },
      { // k4 cadir
        vars: { rot: "0", ans: "1", k: { values: [5, 25] }, idx: { values: [1, 2, 3, 4] }, Rx: "pick(idx, 3, -4, 6, 0)", Ry: "pick(idx, 4, 3, -8, 5)",
          x1: { values: [-3, -2, 2, 3] }, y1: { values: [1, 2, 3] }, x2: { values: [-4, -1, 1, 4] }, y2: { values: [-3, -2, 2] }, x3: "Rx - x1 - x2", y3: "Ry - y1 - y2" },
        figure: (v, f) => izgaraFig(f, v, { birim: "N", ad: FC(f, "direk", "pole", "Mast") }),
        text: T("Kamp alanında bir çadır direğinin tepesine bağlı üç gergi ipi, direğe yatay düzlemde farklı yönlerde kuvvet uyguluyor. İplerin kuvvetlerinin yatay kısımları, kamp planına kareli olarak ölçekli çizilmiştir (üstten görünüş; yukarı kuzeydir). Aşağıdaki soruları cevaplayınız.", "At a campsite three guy ropes tied to the top of a tent pole pull it in different horizontal directions. The horizontal parts of the rope forces are drawn to scale on a squared camp plan (top view; up is north). Answer the questions below.", "Auf einem Zeltplatz ziehen drei Abspannseile an der Spitze einer Zeltstange in verschiedene waagerechte Richtungen. Die waagerechten Anteile ihrer Kräfte sind maßstäblich auf einem karierten Lageplan eingezeichnet (Draufsicht; oben ist Norden). Beantworte die folgenden Fragen."),
      },
      { // k5 uzay
        vars: { rot: "1", ans: "3", k: { values: [50, 100] }, idx: { values: [1, 2, 3, 4] }, Rx: "pick(idx, 3, -4, 6, 0)", Ry: "pick(idx, 4, 3, -8, 5)",
          x1: { values: [-3, -2, 2, 3] }, y1: { values: [1, 2, 3] }, x2: { values: [-4, -1, 1, 4] }, y2: { values: [-3, -2, 2] }, x3: "Rx - x1 - x2", y3: "Ry - y1 - y2" },
        figure: (v, f) => izgaraFig(f, v, { birim: "N", ad: FC(f, "araç", "craft", "Fahrzeug") }),
        text: T("Uzayda duran bir aracın üç küçük itici motoru aynı anda çalıştırılıyor. Motorların araca uyguladığı kuvvetler, kontrol ekranındaki kareli düzlemde ölçekli gösterilmiştir (yukarı ekranın kuzey yönüdür). Aşağıdaki soruları cevaplayınız.", "Three small thrusters of a spacecraft at rest are fired at the same time. Their forces on the craft are shown to scale on the squared plane of the control screen (up is the screen's north). Answer the questions below.", "Drei kleine Steuertriebwerke eines ruhenden Raumfahrzeugs werden gleichzeitig gezündet. Ihre Kräfte sind maßstäblich auf der karierten Fläche des Kontrollbildschirms dargestellt (oben ist Norden des Bildschirms). Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 7) İki kuvvet arasındaki açı ve bileşke: ölçüm tablosundan tümevarım (FİZ.9.2.4) — aile k1011-k9a-aci-tablosu
  //    F1 = a·k, F2 = b·k, a² + b² = c²; tablo 30°, 60°, 120°, 150° için ölçülen bileşke
  // =====================================================================================
  const aciFig = (f, v, o) => {
    const s = f.svg(360, 210), F1 = v.a * v.k, F2 = v.b * v.k, cx = 70, cy = 140;
    const R = (t) => Math.sqrt(F1 * F1 + F2 * F2 + 2 * F1 * F2 * Math.cos((t * Math.PI) / 180));
    const sc = 90 / Math.max(F1, F2), t = Math.PI / 3;
    s.add(f.circle(cx, cy, 6, "obj"), f.arrow(cx, cy, cx + F1 * sc, cy, "acc"), f.arrow(cx, cy, cx + F2 * sc * Math.cos(t), cy - F2 * sc * Math.sin(t), "acc"));
    s.add(f.text(cx + F1 * sc + 4, cy + 14, "F₁", { size: 12, cls: "b", a: "start", halo: true }), f.text(cx + F2 * sc * Math.cos(t) - 6, cy - F2 * sc * Math.sin(t) - 8, "F₂", { size: 12, cls: "b", halo: true }));
    s.add(f.path(`M${cx + 26} ${cy} A26 26 0 0 0 ${cx + 13} ${cy - 22.5}`, "thin"), f.text(cx + 34, cy - 14, "θ", { size: 12, halo: true }));
    s.add(f.text(cx + 40, cy + 40, o.ad, { size: 11, cls: "mut", halo: true }));
    const rows = [["θ", "R (N)"]];
    for (const a of [30, 60, 120, 150]) rows.push([a + "°", f.n(Math.round(10 * R(a)) / 10)]);
    s.add(f.table(210, 26, [60, 90], 26, rows));
    return s;
  };

  QB.add({
    id: "yazili-kuvvet-k1011-aci-bileske-tablosu", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k1011-k9a-aci-tablosu", type: "yazili", skills: ["veri", "hesap", "gerekce"], outcome: "FİZ.9.2.4",
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "(a + b) * k", decimals: 0,
        text: L3("Tablodaki değişimi dikkate alarak, kuvvetler arasındaki açı 0° olduğunda bileşkenin kaç N olacağını bulunuz.", "Following the trend in the table, find the resultant when the angle between the forces is 0°, in N.", "Bestimme anhand des Verlaufs in der Tabelle die Resultierende bei 0° zwischen den Kräften in N."),
        solution: L3("Aynı yönlü kuvvetler toplanır: {=a*k:0} + {=b*k:0} = {=(a+b)*k:0} N (tablodaki en büyük değerden de büyüktür).", "Forces in the same direction add: {=a*k:0} + {=b*k:0} = {=(a+b)*k:0} N (larger than every value in the table).", "Gleich gerichtete Kräfte addieren sich: {=a*k:0} + {=b*k:0} = {=(a+b)*k:0} N (größer als jeder Tabellenwert).") },
      { kind: "number", points: 1, unit: "N", answer: "abs(b - a) * k", decimals: 0,
        text: L3("Açı 180° olduğunda bileşke kaç N olur?", "What is the resultant when the angle is 180°, in N?", "Wie groß ist die Resultierende bei 180° in N?"),
        solution: L3("Zıt yönlü kuvvetler çıkarılır: |{=b*k:0} − {=a*k:0}| = {=abs(b-a)*k:0} N.", "Opposite forces subtract: |{=b*k:0} − {=a*k:0}| = {=abs(b-a)*k:0} N.", "Entgegengesetzte Kräfte subtrahieren sich: |{=b*k:0} − {=a*k:0}| = {=abs(b-a)*k:0} N.") },
      { kind: "number", points: 2, unit: "N", answer: "c * k", decimals: 0,
        text: L3("Açı 90° olduğunda bileşke kaç N olur?", "What is the resultant when the angle is 90°, in N?", "Wie groß ist die Resultierende bei 90° in N?"),
        partial: [{ points: 1, text: L3("Dik kuvvetlerde paralelkenarın dikdörtgen olduğunu ve Pisagor bağıntısını kullanır.", "Uses that the parallelogram is a rectangle for perpendicular forces, with Pythagoras.", "Nutzt, dass das Parallelogramm bei senkrechten Kräften ein Rechteck ist (Pythagoras).") }],
        solution: L3("R = √({=a*k:0}² + {=b*k:0}²) = {=c*k:0} N; bu değer tablodaki 60° ile 120° değerlerinin arasındadır.", "R = √({=a*k:0}² + {=b*k:0}²) = {=c*k:0} N; it lies between the 60° and 120° values in the table.", "R = √({=a*k:0}² + {=b*k:0}²) = {=c*k:0} N; der Wert liegt zwischen den Tabellenwerten für 60° und 120°.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Açı büyüdükçe bileşke küçülür.", "As the angle grows, the resultant decreases.", "Mit wachsendem Winkel wird die Resultierende kleiner."), L3("Açı büyüdükçe bileşke büyür.", "As the angle grows, the resultant increases.", "Mit wachsendem Winkel wird die Resultierende größer."), L3("Bileşke açıya bağlı değildir.", "The resultant does not depend on the angle.", "Die Resultierende hängt nicht vom Winkel ab.")),
        text: L3("Tablodaki ölçümlerden hangi genelleme yapılabilir?", "Which generalisation follows from the measurements in the table?", "Welche Verallgemeinerung folgt aus den Messwerten der Tabelle?"),
        solution: L3("30°'den 150°'ye giderken bileşke sürekli azalmaktadır.", "From 30° to 150° the resultant keeps decreasing.", "Von 30° bis 150° nimmt die Resultierende stetig ab.") },
      { kind: "text",
        text: L3("Bu iki kuvvetin bileşkesinin alabileceği değerlerin aralığını yazınız ve bileşkenin {=(a+b)*k+5*k:0} N olup olamayacağını gerekçesiyle açıklayınız.", "Write the range of possible values of the resultant of these two forces and explain whether it can be {=(a+b)*k+5*k:0} N.", "Gib den Bereich möglicher Werte der Resultierenden dieser beiden Kräfte an und begründe, ob sie {=(a+b)*k+5*k:0} N betragen kann."),
        model: L3("Bileşke, kuvvetler zıt yönlü iken en küçük ({=abs(b-a)*k:0} N), aynı yönlü iken en büyüktür ({=(a+b)*k:0} N); aradaki açılarda bu iki değer arasında kalır: {=abs(b-a)*k:0} N ≤ R ≤ {=(a+b)*k:0} N. {=(a+b)*k+5*k:0} N bu aralığın dışında olduğundan, hangi açı seçilirse seçilsin bileşke bu değeri alamaz.", "The resultant is smallest when the forces are opposite ({=abs(b-a)*k:0} N) and largest when they point the same way ({=(a+b)*k:0} N); for angles between, it stays in between: {=abs(b-a)*k:0} N ≤ R ≤ {=(a+b)*k:0} N. {=(a+b)*k+5*k:0} N is outside this range, so no angle gives it.", "Die Resultierende ist bei entgegengesetzten Kräften am kleinsten ({=abs(b-a)*k:0} N) und bei gleicher Richtung am größten ({=(a+b)*k:0} N); dazwischen liegt sie dazwischen: {=abs(b-a)*k:0} N ≤ R ≤ {=(a+b)*k:0} N. {=(a+b)*k+5*k:0} N liegt außerhalb, also ergibt kein Winkel diesen Wert."),
        rubric: [
          { points: 1, text: L3("En küçük bileşkeyi zıt yön durumundan belirtir.", "Gives the smallest resultant from the opposite case.", "Nennt die kleinste Resultierende im Gegenfall.") },
          { points: 1, text: L3("En büyük bileşkeyi aynı yön durumundan belirtir.", "Gives the largest resultant from the same-direction case.", "Nennt die größte Resultierende bei gleicher Richtung.") },
          { points: 1, text: L3("Verilen değerin aralık dışında olduğu için mümkün olmadığını açıklar.", "Explains that the given value is impossible because it lies outside the range.", "Erklärt, dass der Wert außerhalb des Bereichs liegt und daher unmöglich ist.") },
        ] },
    ],
    scenarios: [
      { // k1 halka
        vars: { rot: "0", ans: "1", a: "3", b: "4", c: "5", k: { values: [1, 2, 5] } },
        figure: (v, f) => aciFig(f, v, { ad: FC(f, "halka", "ring", "Ring") }),
        text: T("Bir öğrenci yatay bir masada bir halkaya iki dinamometre bağlıyor: biri {=a*k:0} N, öbürü {=b*k:0} N gösterecek biçimde çekiliyor. Dinamometreler arasındaki θ açısı değiştirilerek halkayı dengeleyen üçüncü dinamometreyle bileşke ölçülüyor ve tabloya yazılıyor. Aşağıdaki soruları cevaplayınız.", "On a flat table a student ties two spring balances to a ring, one pulled to read {=a*k:0} N and the other {=b*k:0} N. The angle θ between them is changed and the resultant is measured with a third balance that holds the ring still; the results are in the table. Answer the questions below.", "Auf einem waagerechten Tisch befestigt eine Schülerin zwei Kraftmesser an einem Ring; einer wird auf {=a*k:0} N, der andere auf {=b*k:0} N gezogen. Der Winkel θ wird verändert und die Resultierende mit einem dritten, den Ring haltenden Kraftmesser gemessen; die Werte stehen in der Tabelle. Beantworte die folgenden Fragen."),
      },
      { // k2 gemi
        vars: { rot: "1", ans: "3", a: "5", b: "12", c: "13", k: { values: [1000, 2000] } },
        figure: (v, f) => aciFig(f, v, { ad: FC(f, "gemi", "ship", "Schiff") }),
        text: T("Bir gemiyi iki römorkör çekiyor; birinci römorkör {=a*k:0} N, ikinci {=b*k:0} N'luk kuvvet uyguluyor. Römorkörlerin halatları arasındaki θ açısı değiştirildiğinde gemiye etki eden bileşke kuvvet ölçülerek tabloya yazılıyor. Aşağıdaki soruları cevaplayınız.", "Two tugboats pull a ship; the first applies {=a*k:0} N and the second {=b*k:0} N. As the angle θ between their cables is changed, the resultant force on the ship is measured and written in the table. Answer the questions below.", "Zwei Schlepper ziehen ein Schiff; der erste mit {=a*k:0} N, der zweite mit {=b*k:0} N. Beim Ändern des Winkels θ zwischen ihren Trossen wird die resultierende Kraft auf das Schiff gemessen und eingetragen. Beantworte die folgenden Fragen."),
      },
      { // k3 sandık
        vars: { rot: "2", ans: "2", a: "8", b: "15", c: "17", k: { values: [2, 4, 10] } },
        figure: (v, f) => aciFig(f, v, { ad: FC(f, "sandık", "crate", "Kiste") }),
        text: T("İki kişi bir sandığı iplerle çekiyor: biri {=a*k:0} N, öbürü {=b*k:0} N'luk kuvvet uyguluyor. İpler arasındaki θ açısı değiştirildikçe sandığa etki eden bileşke kuvvet bir kuvvet ölçerle belirlenip tabloya yazılıyor. Aşağıdaki soruları cevaplayınız.", "Two people pull a crate with ropes: one with {=a*k:0} N, the other with {=b*k:0} N. As the angle θ between the ropes changes, the resultant on the crate is found with a force meter and written in the table. Answer the questions below.", "Zwei Personen ziehen eine Kiste an Seilen: eine mit {=a*k:0} N, die andere mit {=b*k:0} N. Bei veränderlichem Winkel θ zwischen den Seilen wird die Resultierende mit einem Kraftmesser bestimmt und eingetragen. Beantworte die folgenden Fragen."),
      },
      { // k4 araba
        vars: { rot: "0", ans: "1", a: "6", b: "8", c: "10", k: { values: [50, 100, 200] } },
        figure: (v, f) => aciFig(f, v, { ad: FC(f, "araba", "car", "Auto") }),
        text: T("Arızalanan bir arabayı iki çekici kayışla çekiyor; birinci çekici {=a*k:0} N, ikinci {=b*k:0} N'luk kuvvet uyguluyor. Kayışlar arasındaki θ açısı değiştirildikçe arabaya etki eden bileşke kuvvet ölçülüp tabloya yazılıyor. Aşağıdaki soruları cevaplayınız.", "Two tow trucks pull a broken-down car with straps; the first applies {=a*k:0} N, the second {=b*k:0} N. As the angle θ between the straps changes, the resultant on the car is measured and written in the table. Answer the questions below.", "Zwei Abschleppwagen ziehen ein liegengebliebenes Auto an Gurten; der erste mit {=a*k:0} N, der zweite mit {=b*k:0} N. Bei veränderlichem Winkel θ zwischen den Gurten wird die Resultierende gemessen und eingetragen. Beantworte die folgenden Fragen."),
      },
      { // k5 kızak
        vars: { rot: "1", ans: "3", a: "9", b: "12", c: "15", k: { values: [3, 4, 5] } },
        figure: (v, f) => aciFig(f, v, { ad: FC(f, "kızak", "sled", "Schlitten") }),
        text: T("Karda iki köpek bir kızağı tasmalarla çekiyor; birinci köpek {=a*k:0} N, ikinci {=b*k:0} N'luk kuvvet uyguluyor. Tasmalar arasındaki θ açısı değiştikçe kızağa etki eden bileşke kuvvet ölçülerek tabloya yazılıyor. Aşağıdaki soruları cevaplayınız.", "In the snow two dogs pull a sled with leashes; the first applies {=a*k:0} N, the second {=b*k:0} N. As the angle θ between the leashes changes, the resultant on the sled is measured and written in the table. Answer the questions below.", "Im Schnee ziehen zwei Hunde einen Schlitten an Leinen; der erste mit {=a*k:0} N, der zweite mit {=b*k:0} N. Bei veränderlichem Winkel θ zwischen den Leinen wird die Resultierende gemessen und eingetragen. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 8) İki eşit ipe asılı cisim: gerilme ve bileşenler (FİZ.9.2.4) — aile k1011-k9a-iki-ip-asma
  //    İpler düşeyle {aci}° yapar; c = cos, sn = sin; W = 10·m; her ipin düşey bileşeni W/2
  // =====================================================================================
  const asmaFig = (f, v, o) => {
    const s = f.svg(340, 230), cx = 170, cy = 120, L = 110;
    const ex = L * v.sn, ey = cy - L * v.c;
    s.add(f.line(30, ey - 4, 310, ey - 4, "ln thick"));
    for (let x = 36; x < 310; x += 14) s.add(f.line(x, ey - 4, x - 8, ey - 12, "thin"));
    s.add(f.line(cx - ex, ey, cx, cy, "ln"), f.line(cx + ex, ey, cx, cy, "ln"), f.dashed(cx, cy, cx, ey - 4));
    s.add(f.path(`M${cx} ${cy - 30} A30 30 0 0 1 ${cx + 30 * v.sn} ${cy - 30 * v.c}`, "thin"), f.text(cx + 16, cy - 44, `${o.aci}°`, { size: 11, halo: true }));
    s.add(f.text(cx - ex / 2 - 12, (ey + cy) / 2 + 2, "T", { size: 12, cls: "b", halo: true }), f.text(cx + ex / 2 + 12, (ey + cy) / 2 + 2, "T", { size: 12, cls: "b", halo: true }));
    s.add(f.line(cx, cy, cx, cy + 20, "ln"), f.rect(cx - 34, cy + 20, 68, 44, "obj", 3), f.text(cx, cy + 42, o.ad, { size: 11, halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-kuvvet-k1011-iki-ip-asma", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k1011-k9a-iki-ip-asma", type: "yazili", skills: ["hesap", "model", "gerekce"], outcome: "FİZ.9.2.4",
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "10 * m", decimals: 0,
        text: L3("Cismin ağırlığı kaç N'dur? (g = 10 N/kg)", "What is the weight of the object, in N? (g = 10 N/kg)", "Wie groß ist das Gewicht des Körpers in N? (g = 10 N/kg)"),
        solution: L3("G = m·g = {m} · 10 = {=10*m:0} N.", "G = m·g = {m} · 10 = {=10*m:0} N.", "G = m·g = {m} · 10 = {=10*m:0} N.") },
      { kind: "number", points: 1, unit: "N", answer: "5 * m", decimals: 0,
        text: L3("Her bir ipteki gerilme kuvvetinin düşey bileşeni kaç N'dur?", "What is the vertical component of the tension in each string, in N?", "Wie groß ist die senkrechte Komponente der Spannkraft in jedem Seil in N?"),
        solution: L3("Cisim dengede ve ipler simetrik: iki düşey bileşen ağırlığı paylaşır, her biri {=10*m:0} / 2 = {=5*m:0} N.", "The object is at rest and the strings are symmetric: the two vertical components share the weight, each {=10*m:0} / 2 = {=5*m:0} N.", "Der Körper ruht, die Seile sind symmetrisch: Die beiden senkrechten Komponenten teilen sich das Gewicht, je {=10*m:0} / 2 = {=5*m:0} N.") },
      { kind: "number", points: 2, unit: "N", answer: "5 * m / c", decimals: 0,
        text: L3("Her bir ipteki gerilme kuvveti T kaç N'dur?", "What is the tension T in each string, in N?", "Wie groß ist die Spannkraft T in jedem Seil in N?"),
        partial: [{ points: 1, text: L3("Düşey bileşeni T·cos{aci}° olarak yazar.", "Writes the vertical component as T·cos{aci}°.", "Schreibt die senkrechte Komponente als T·cos{aci}°.") }],
        solution: L3("T·cos{aci}° = {=5*m:0} → T = {=5*m:0} / {c} = {=5*m/c:0} N.", "T·cos{aci}° = {=5*m:0} → T = {=5*m:0} / {c} = {=5*m/c:0} N.", "T·cos{aci}° = {=5*m:0} → T = {=5*m:0} / {c} = {=5*m/c:0} N.") },
      { kind: "number", points: 1, unit: "N", answer: "5 * m / c * sn", decimals: 0,
        text: L3("Her bir ipteki gerilme kuvvetinin yatay bileşeni kaç N'dur?", "What is the horizontal component of the tension in each string, in N?", "Wie groß ist die waagerechte Komponente der Spannkraft in jedem Seil in N?"),
        solution: L3("Tx = T·sin{aci}° = {=5*m/c:0} · {sn} = {=5*m/c*sn:0} N; iki ipin yatay bileşenleri zıt yönlü olduğundan birbirini dengeler.", "Tx = T·sin{aci}° = {=5*m/c:0} · {sn} = {=5*m/c*sn:0} N; the two horizontal components are opposite and cancel.", "Tx = T·sin{aci}° = {=5*m/c:0} · {sn} = {=5*m/c*sn:0} N; die beiden waagerechten Komponenten sind entgegengesetzt und heben sich auf.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Artar.", "It increases.", "Sie nimmt zu."), L3("Azalır.", "It decreases.", "Sie nimmt ab."), L3("Değişmez.", "It stays the same.", "Sie bleibt gleich.")),
        text: L3("İplerin tutturulduğu noktalar birbirinden uzaklaştırılıp ipler yataya yaklaştırılırsa (düşeyle açı büyürse) ipteki gerilme nasıl değişir?", "If the anchor points are moved apart so the strings get closer to horizontal (larger angle with the vertical), how does the tension change?", "Wie ändert sich die Spannkraft, wenn die Aufhängepunkte auseinandergerückt werden und die Seile flacher werden (größerer Winkel zur Senkrechten)?"),
        solution: L3("Düşey bileşen yine {=5*m:0} N olmalı; cos açı küçüldükçe T = {=5*m:0} / cos büyür.", "The vertical component must still be {=5*m:0} N; as the cosine shrinks, T = {=5*m:0} / cos grows.", "Die senkrechte Komponente muss weiter {=5*m:0} N sein; wird der Kosinus kleiner, wächst T = {=5*m:0} / cos.") },
      { kind: "text",
        text: L3("Bir ipi, ortasına bir cisim asılıyken tamamen yatay olacak kadar germenin neden mümkün olmadığını kuvvetin bileşenleriyle açıklayınız.", "Using force components, explain why a rope with an object hung from its middle can never be pulled completely horizontal.", "Erkläre mit Kraftkomponenten, warum ein Seil mit einem in der Mitte hängenden Körper nie ganz waagerecht gespannt werden kann."),
        model: L3("Cismin ağırlığını yalnız ip kuvvetlerinin düşey bileşenleri dengeleyebilir. İp yatay olursa düşey bileşen sıfır olur ve ağırlık dengelenemez. İp yataya yaklaştıkça düşey bileşeni yeterli tutmak için gerilmenin çok büyümesi gerekir; bu yüzden ip ya biraz sarkar ya da kopar.", "Only the vertical components of the rope forces can balance the weight. If the rope were horizontal, the vertical component would be zero and the weight could not be balanced. As the rope approaches horizontal, the tension must grow enormously to keep enough vertical component, so the rope either sags a little or breaks.", "Nur die senkrechten Komponenten der Seilkräfte können das Gewicht ausgleichen. Wäre das Seil waagerecht, wäre diese Komponente null und das Gewicht nicht ausgeglichen. Je flacher das Seil, desto größer muss die Spannkraft werden; darum hängt es etwas durch oder reißt."),
        rubric: [
          { points: 1, text: L3("Ağırlığı yalnız düşey bileşenlerin dengelediğini belirtir.", "States that only the vertical components balance the weight.", "Nennt, dass nur die senkrechten Komponenten das Gewicht ausgleichen.") },
          { points: 1, text: L3("Yatay ipte düşey bileşenin sıfır olacağını açıklar.", "Explains that a horizontal rope has zero vertical component.", "Erklärt, dass ein waagerechtes Seil keine senkrechte Komponente hat.") },
          { points: 1, text: L3("Gerilmenin çok büyüyeceği sonucuna varır.", "Concludes that the tension would become very large.", "Folgert, dass die Spannkraft sehr groß würde.") },
        ] },
    ],
    scenarios: [
      { // k1 tablo
        vars: { rot: "0", ans: "1", aci: "37", c: "0.8", sn: "0.6", m: { values: [4, 8, 12] } },
        figure: (v, f) => asmaFig(f, v, { aci: 37, ad: FC(f, "tablo", "frame", "Bild") }),
        text: T("Bir duvar panosuna kütlesi {m} kg olan bir tablo, eşit uzunluktaki iki ip ile asılıyor. İplerin her biri düşeyle 37° açı yapıyor ve tablo dengede duruyor (sin 37° = 0,6; cos 37° = 0,8). Aşağıdaki soruları cevaplayınız.", "A painting of mass {m} kg hangs from a rail by two strings of equal length. Each string makes 37° with the vertical and the painting is at rest (sin 37° = 0.6; cos 37° = 0.8). Answer the questions below.", "Ein Bild mit {m} kg hängt an zwei gleich langen Schnüren an einer Leiste. Jede Schnur bildet 37° mit der Senkrechten, das Bild ruht (sin 37° = 0,6; cos 37° = 0,8). Beantworte die folgenden Fragen."),
      },
      { // k2 lamba
        vars: { rot: "1", ans: "3", aci: "53", c: "0.6", sn: "0.8", m: { values: [9, 12, 15] } },
        figure: (v, f) => asmaFig(f, v, { aci: 53, ad: FC(f, "lamba", "light", "Ampel") }),
        text: T("Bir kavşakta kütlesi {m} kg olan trafik lambası, iki direk arasına gerilmiş bir kablonun ortasına asılıdır. Kablonun iki kolu da düşeyle 53° açı yapıyor (sin 53° = 0,8; cos 53° = 0,6). Aşağıdaki soruları cevaplayınız.", "At a junction a traffic light of mass {m} kg hangs from the middle of a cable stretched between two poles. Both halves of the cable make 53° with the vertical (sin 53° = 0.8; cos 53° = 0.6). Answer the questions below.", "An einer Kreuzung hängt eine Ampel mit {m} kg in der Mitte eines zwischen zwei Masten gespannten Kabels. Beide Kabelhälften bilden 53° mit der Senkrechten (sin 53° = 0,8; cos 53° = 0,6). Beantworte die folgenden Fragen."),
      },
      { // k3 hamak
        vars: { rot: "2", ans: "2", aci: "53", c: "0.6", sn: "0.8", m: { values: [45, 54, 60] } },
        figure: (v, f) => asmaFig(f, v, { aci: 53, ad: FC(f, "hamak", "hammock", "Hängematte") }),
        text: T("Kütlesi {m} kg olan bir kişi, iki ağaca bağlı bir hamağın ortasına oturuyor. Hamağın iki ucundaki ipler düşeyle 53° açı yapıyor; hamağın kütlesi önemsizdir (sin 53° = 0,8; cos 53° = 0,6). Aşağıdaki soruları cevaplayınız.", "A person of mass {m} kg sits in the middle of a hammock tied between two trees. The ropes at both ends make 53° with the vertical; the hammock's mass is negligible (sin 53° = 0.8; cos 53° = 0.6). Answer the questions below.", "Eine Person mit {m} kg sitzt in der Mitte einer zwischen zwei Bäumen gespannten Hängematte. Die Seile an beiden Enden bilden 53° mit der Senkrechten; die Masse der Hängematte ist vernachlässigbar (sin 53° = 0,8; cos 53° = 0,6). Beantworte die folgenden Fragen."),
      },
      { // k4 avize
        vars: { rot: "0", ans: "1", aci: "37", c: "0.8", sn: "0.6", m: { values: [16, 20, 24] } },
        figure: (v, f) => asmaFig(f, v, { aci: 37, ad: FC(f, "avize", "lamp", "Leuchte") }),
        text: T("Bir salonun tavanına kütlesi {m} kg olan bir avize, eşit uzunluktaki iki zincirle asılmıştır. Zincirlerin her biri düşeyle 37° açı yapıyor (sin 37° = 0,6; cos 37° = 0,8). Aşağıdaki soruları cevaplayınız.", "A chandelier of mass {m} kg hangs from a hall ceiling by two chains of equal length. Each chain makes 37° with the vertical (sin 37° = 0.6; cos 37° = 0.8). Answer the questions below.", "Ein Kronleuchter mit {m} kg hängt an zwei gleich langen Ketten an der Saaldecke. Jede Kette bildet 37° mit der Senkrechten (sin 37° = 0,6; cos 37° = 0,8). Beantworte die folgenden Fragen."),
      },
      { // k5 çamaşır
        vars: { rot: "1", ans: "3", aci: "53", c: "0.6", sn: "0.8", m: { values: [3, 6, 9] } },
        figure: (v, f) => asmaFig(f, v, { aci: 53, ad: FC(f, "çamaşır", "laundry", "Wäsche") }),
        text: T("Bir balkonda iki kanca arasına gerilmiş çamaşır ipinin ortasına {m} kg kütleli ıslak çamaşır asılıyor. İpin iki kolu düşeyle 53° açı yapıyor (sin 53° = 0,8; cos 53° = 0,6). Aşağıdaki soruları cevaplayınız.", "Wet laundry of mass {m} kg is hung in the middle of a clothesline stretched between two hooks on a balcony. Both halves of the line make 53° with the vertical (sin 53° = 0.8; cos 53° = 0.6). Answer the questions below.", "In der Mitte einer zwischen zwei Haken gespannten Wäscheleine auf dem Balkon hängt nasse Wäsche mit {m} kg. Beide Leinenhälften bilden 53° mit der Senkrechten (sin 53° = 0,8; cos 53° = 0,6). Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 9) Dengedeki cisimden bilinmeyen kuvveti çıkarma (FİZ.9.2.3) — aile k1011-k9a-bilinmeyen-kuvvet
  //    Doğuya F1 ve F3, batıya F2; bilinmeyen X ile cisim dengede; X = F1 + F3 − F2 (batıya)
  // =====================================================================================
  const bilinmeyenFig = (f, v, o) => {
    const s = f.svg(360, 180), cx = 180, cy = 90, k = 90 / Math.max(v.F1, v.F2, v.F3);
    s.add(f.circle(cx, cy, 26, "obj"), f.text(cx, cy, o.ad, { size: 11, halo: true }));
    s.add(f.arrow(cx + 26, cy - 12, cx + 26 + v.F1 * k, cy - 12, "acc"), f.text(cx + 30 + v.F1 * k, cy - 12, `F₁ = ${f.n(v.F1)} N`, { size: 11, a: "start", halo: true }));
    s.add(f.arrow(cx + 26, cy + 12, cx + 26 + v.F3 * k, cy + 12, "acc"), f.text(cx + 30 + v.F3 * k, cy + 12, `F₃ = ${f.n(v.F3)} N`, { size: 11, a: "start", halo: true }));
    s.add(f.arrow(cx - 26, cy - 12, cx - 26 - v.F2 * k, cy - 12, "ln"), f.text(cx - 30 - v.F2 * k, cy - 12, `F₂ = ${f.n(v.F2)} N`, { size: 11, a: "end", halo: true }));
    s.add(f.dashed(cx, cy + 26, cx, cy + 50), f.rect(cx - 14, cy + 50, 28, 22, "ln", 3), f.text(cx, cy + 61, "X ?", { size: 11 }));
    s.add(f.text(330, 20, FC(f, "D →", "E →", "O →"), { size: 11, cls: "mut" }));
    return s;
  };

  QB.add({
    id: "yazili-kuvvet-k1011-bilinmeyen-kuvvet", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k1011-k9a-bilinmeyen-kuvvet", type: "yazili", skills: ["veri", "gerekce", "hesap"], outcome: "FİZ.9.2.3",
    where: ["F1 + F3 > F2", "F2 > F1", "F2 > F3"],
    parts: [
      { kind: "number", points: 2, unit: "N", answer: "F1 + F3 - F2", decimals: 0,
        text: L3("Birinci düzenekte X kuvvetinin büyüklüğü kaç N'dur?", "In the first set-up, what is the size of force X, in N?", "Wie groß ist die Kraft X im ersten Aufbau in N?"),
        partial: [{ points: 1, text: L3("Dengede bileşkenin sıfır olduğunu kullanır.", "Uses that the resultant is zero at rest.", "Nutzt, dass die Resultierende in Ruhe null ist.") }],
        solution: L3("Cisim dengede: bileşke sıfır. Doğuya {=F1+F3:0} N, batıya {F2} N; aradaki fark X ile kapanır: X = {=F1+F3:0} − {F2} = {=F1+F3-F2:0} N.", "At rest the resultant is zero. East: {=F1+F3:0} N, west: {F2} N; X closes the gap: X = {=F1+F3:0} − {F2} = {=F1+F3-F2:0} N.", "In Ruhe ist die Resultierende null. Osten: {=F1+F3:0} N, Westen: {F2} N; X schließt die Lücke: X = {=F1+F3:0} − {F2} = {=F1+F3-F2:0} N.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Batıya doğru", "Towards the west", "Nach Westen"), L3("Doğuya doğru", "Towards the east", "Nach Osten"), L3("X sıfırdır, yönü yoktur.", "X is zero and has no direction.", "X ist null und hat keine Richtung.")),
        text: L3("X kuvvetinin yönü nedir?", "What is the direction of force X?", "In welche Richtung zeigt die Kraft X?"),
        solution: L3("Doğuya doğru toplam ({=F1+F3:0} N) batıya doğru olandan ({F2} N) büyük olduğu için X batıya doğrudur.", "The eastward total ({=F1+F3:0} N) is larger than the westward one ({F2} N), so X points west.", "Die Summe nach Osten ({=F1+F3:0} N) ist größer als nach Westen ({F2} N), also zeigt X nach Westen.") },
      { kind: "number", points: 2, unit: "N", answer: "2 * F1", decimals: 0,
        text: L3("İkinci düzenekte yalnız F₁ kuvvetinin yönü ters çevriliyor, diğer kuvvetler aynı kalıyor. Bileşke kuvvetin büyüklüğü kaç N olur?", "In the second set-up only the direction of F₁ is reversed; the other forces stay the same. What is the size of the resultant, in N?", "Im zweiten Aufbau wird nur die Richtung von F₁ umgekehrt; die anderen Kräfte bleiben. Wie groß ist die Resultierende in N?"),
        solution: L3("Önce bileşke sıfırdı; F₁ doğuya +{F1} yerine batıya −{F1} olunca toplam 2·{F1} = {=2*F1:0} N değişir, bileşke {=2*F1:0} N batıya doğru olur.", "The resultant was zero; F₁ changing from +{F1} east to −{F1} west changes the sum by 2·{F1} = {=2*F1:0} N, so the resultant is {=2*F1:0} N west.", "Die Resultierende war null; wechselt F₁ von +{F1} (Osten) zu −{F1} (Westen), ändert sich die Summe um 2·{F1} = {=2*F1:0} N: {=2*F1:0} N nach Westen.") },
      { kind: "number", points: 1, unit: "N", answer: "F1 + F3 - F2", decimals: 0,
        text: L3("Üçüncü düzenekte X kuvveti kaldırılıyor, diğer üç kuvvet ilk düzenekteki gibi kalıyor. Bileşke kuvvetin büyüklüğü kaç N olur?", "In the third set-up force X is removed and the other three stay as in the first. What is the size of the resultant, in N?", "Im dritten Aufbau wird X entfernt, die anderen drei bleiben wie im ersten. Wie groß ist die Resultierende in N?"),
        solution: L3("X kaldırılınca onun dengelediği fark kalır: {=F1+F3:0} − {F2} = {=F1+F3-F2:0} N, doğuya doğru.", "Without X the gap it balanced remains: {=F1+F3:0} − {F2} = {=F1+F3-F2:0} N, towards the east.", "Ohne X bleibt die Lücke, die X ausglich: {=F1+F3:0} − {F2} = {=F1+F3-F2:0} N nach Osten.") },
      { kind: "text",
        text: L3("Cismin hareketsiz kalmasından bilinmeyen bir kuvvetin büyüklüğü ve yönü hakkında nasıl bir çıkarım yaptığınızı açıklayınız. F₂ kuvveti {=F1+F3:0} N'dan daha büyük olsaydı X için ne söylerdiniz?", "Explain how you inferred the size and direction of an unknown force from the object staying at rest. What would you say about X if F₂ were larger than {=F1+F3:0} N?", "Erkläre, wie du aus der Ruhe des Körpers auf Betrag und Richtung einer unbekannten Kraft schließt. Was würdest du über X sagen, wenn F₂ größer als {=F1+F3:0} N wäre?"),
        model: L3("Hareketsiz kalan cisimde aynı doğrultudaki kuvvetlerin bileşkesi sıfırdır. Bilinen kuvvetlerin bileşkesini bulurum ({=F1+F3-F2:0} N doğuya); X bu bileşkeyle aynı büyüklükte ve zıt yönde olmalıdır. F₂ {=F1+F3:0} N'dan büyük olsaydı bilinen kuvvetlerin bileşkesi batıya doğru olurdu, X de doğuya doğru ve F₂ − {=F1+F3:0} büyüklüğünde olurdu.", "For an object at rest, the resultant of the forces along the line is zero. I find the resultant of the known forces ({=F1+F3-F2:0} N east); X must be equal in size and opposite. If F₂ were larger than {=F1+F3:0} N, the known resultant would point west, so X would point east with size F₂ − {=F1+F3:0}.", "Bei einem ruhenden Körper ist die Resultierende der Kräfte auf der Geraden null. Ich bestimme die Resultierende der bekannten Kräfte ({=F1+F3-F2:0} N nach Osten); X muss gleich groß und entgegengesetzt sein. Wäre F₂ größer als {=F1+F3:0} N, zeigte die bekannte Resultierende nach Westen, X also nach Osten mit dem Betrag F₂ − {=F1+F3:0}."),
        rubric: [
          { points: 1, text: L3("Dengede bileşkenin sıfır olduğunu belirtir.", "States that the resultant is zero at rest.", "Nennt, dass die Resultierende in Ruhe null ist.") },
          { points: 1, text: L3("X'in bilinen kuvvetlerin bileşkesine eşit ve zıt olduğunu açıklar.", "Explains that X is equal and opposite to the known resultant.", "Erklärt, dass X gleich groß und entgegengesetzt zur bekannten Resultierenden ist.") },
          { points: 1, text: L3("F₂ büyük olduğunda X'in yön değiştireceğini doğru belirtir.", "Correctly states that X reverses if F₂ is larger.", "Gibt richtig an, dass X bei größerem F₂ die Richtung wechselt.") },
        ] },
    ],
    scenarios: [
      { // k1 disk
        vars: { rot: "0", ans: "1", F1: { values: [4, 5, 6] }, F2: { values: [6, 8] }, F3: { values: [3, 4] } },
        figure: (v, f) => bilinmeyenFig(f, v, { ad: FC(f, "disk", "puck", "Puck") }),
        text: T("Sürtünmesiz bir hava masasındaki diske ipler bağlanıyor: doğuya F₁ ve F₃, batıya F₂ kuvveti uygulanıyor; dördüncü ipteki X kuvveti ölçülemiyor. Bu düzenekte disk hareketsiz kalıyor (birinci düzenek). Aşağıdaki soruları cevaplayınız.", "Strings are tied to a puck on a frictionless air table: F₁ and F₃ pull east and F₂ pulls west; the force X in a fourth string cannot be measured. In this set-up the puck stays at rest (first set-up). Answer the questions below.", "An einen Puck auf einem reibungsfreien Lufttisch sind Schnüre gebunden: F₁ und F₃ ziehen nach Osten, F₂ nach Westen; die Kraft X in einer vierten Schnur ist nicht messbar. In diesem Aufbau bleibt der Puck in Ruhe (erster Aufbau). Beantworte die folgenden Fragen."),
      },
      { // k2 sal
        vars: { rot: "1", ans: "3", F1: { values: [300, 400] }, F2: { values: [500, 600] }, F3: { values: [200, 300] } },
        figure: (v, f) => bilinmeyenFig(f, v, { ad: FC(f, "sal", "raft", "Floß") }),
        text: T("Durgun bir gölde bir salı iki motorlu bot doğuya (F₁ ve F₃), bir bot batıya (F₂) çekiyor. Kıyıdaki bir kazığa bağlı halat da sala bilinmeyen bir X kuvveti uyguluyor ve sal yerinden kımıldamıyor (birinci düzenek). Tüm kuvvetler aynı doğrultudadır. Aşağıdaki soruları cevaplayınız.", "On a still lake two motorboats pull a raft east (F₁ and F₃) and one boat pulls it west (F₂). A rope tied to a post on the shore also exerts an unknown force X and the raft does not move (first set-up). All forces lie along one line. Answer the questions below.", "Auf einem ruhigen See ziehen zwei Motorboote ein Floß nach Osten (F₁ und F₃), ein Boot nach Westen (F₂). Ein an einem Pfahl am Ufer befestigtes Seil übt eine unbekannte Kraft X aus, und das Floß bewegt sich nicht (erster Aufbau). Alle Kräfte liegen auf einer Geraden. Beantworte die folgenden Fragen."),
      },
      { // k3 araba
        vars: { rot: "2", ans: "2", F1: { values: [30, 40] }, F2: { values: [50, 60] }, F3: { values: [20, 25] } },
        figure: (v, f) => bilinmeyenFig(f, v, { ad: FC(f, "araba", "cart", "Wagen") }),
        text: T("Bir öğrenci sürtünmesi önemsiz bir ray üzerindeki deney arabasına üç dinamometre bağlıyor: F₁ ve F₃ doğuya, F₂ batıya çekiyor. Arabaya bağlı bir mıknatısın uyguladığı X kuvveti de vardır ve araba durgun kalıyor (birinci düzenek). Aşağıdaki soruları cevaplayınız.", "A student attaches three spring balances to a lab cart on a track with negligible friction: F₁ and F₃ pull east, F₂ pulls west. A magnet on the cart also exerts a force X and the cart stays still (first set-up). Answer the questions below.", "Eine Schülerin befestigt drei Kraftmesser an einem Versuchswagen auf einer fast reibungsfreien Schiene: F₁ und F₃ ziehen nach Osten, F₂ nach Westen. Ein Magnet am Wagen übt zusätzlich eine Kraft X aus, und der Wagen bleibt in Ruhe (erster Aufbau). Beantworte die folgenden Fragen."),
      },
      { // k4 kasa
        vars: { rot: "0", ans: "1", F1: { values: [150, 200] }, F2: { values: [250, 300] }, F3: { values: [100, 150] } },
        figure: (v, f) => bilinmeyenFig(f, v, { ad: FC(f, "kasa", "crate", "Kiste") }),
        text: T("Buzla kaplı bir zeminde (sürtünme önemsiz) duran bir kasayı iki kişi doğuya (F₁ ve F₃), bir kişi batıya (F₂) çekiyor. Kasanın arkasına bağlı bir yay da bilinmeyen bir X kuvveti uyguluyor ve kasa kımıldamıyor (birinci düzenek). Aşağıdaki soruları cevaplayınız.", "On an icy floor (negligible friction) two people pull a crate east (F₁ and F₃) and one pulls it west (F₂). A spring fixed behind the crate also exerts an unknown force X and the crate does not move (first set-up). Answer the questions below.", "Auf vereistem Boden (Reibung vernachlässigbar) ziehen zwei Personen eine Kiste nach Osten (F₁ und F₃), eine nach Westen (F₂). Eine hinten befestigte Feder übt eine unbekannte Kraft X aus, und die Kiste bewegt sich nicht (erster Aufbau). Beantworte die folgenden Fragen."),
      },
      { // k5 vagon
        vars: { rot: "1", ans: "3", F1: { values: [1200, 1500] }, F2: { values: [2000, 2400] }, F3: { values: [900, 1100] } },
        figure: (v, f) => bilinmeyenFig(f, v, { ad: FC(f, "vagon", "wagon", "Wagen") }),
        text: T("Düz bir rayda duran bir yük vagonunu iki lokomotif doğuya (F₁ ve F₃), bir lokomotif batıya (F₂) çekiyor; vagonun freni de bilinmeyen bir X kuvveti uyguluyor ve vagon hareketsiz kalıyor (birinci düzenek). Kuvvetler aynı doğrultudadır. Aşağıdaki soruları cevaplayınız.", "On a straight level track two locomotives pull a freight wagon east (F₁ and F₃) and one pulls it west (F₂); the wagon's brake exerts an unknown force X and the wagon stays still (first set-up). The forces lie along one line. Answer the questions below.", "Auf einem geraden ebenen Gleis ziehen zwei Lokomotiven einen Güterwagen nach Osten (F₁ und F₃), eine nach Westen (F₂); die Bremse übt eine unbekannte Kraft X aus, und der Wagen bleibt stehen (erster Aufbau). Die Kräfte liegen auf einer Geraden. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 10) 60°'lik iki kuvvetin ölçekli çizimi (FİZ.9.2.4) — aile k1011-k9a-olcekli-cizim
  //     a, b cm uzunlukta oklar, aralarında 60°; paralelkenarın köşegeni ölçülüp c cm bulunuyor
  // =====================================================================================
  const olcekFig = (f, v, o) => {
    const s = f.svg(340, 200), px = Math.min(250 / (v.a + v.b / 2), 140 / (v.b * 0.866)), ox = 40, oy = 170;
    const ax = ox + v.a * px, bx = ox + (v.b / 2) * px, by = oy - (v.b * 0.866) * px;
    const Y = (y) => y;
    s.add(f.dashed(ax, oy, ax + (bx - ox), Y(by)), f.dashed(bx, Y(by), ax + (bx - ox), Y(by)));
    s.add(f.arrow(ox, oy, ax, oy, "acc"), f.text((ox + ax) / 2, oy + 16, `F₁: ${f.n(v.a)} cm`, { size: 11, halo: true }));
    s.add(f.arrow(ox, oy, bx, Y(by), "acc"), f.text((ox + bx) / 2 - 8, (oy + Y(by)) / 2, `F₂: ${f.n(v.b)} cm`, { size: 11, a: "end", halo: true }));
    s.add(f.arrow(ox, oy, ax + (bx - ox), Y(by), "ln"), f.text(ox + (ax + bx - 2 * ox) * 0.62 + 8, oy - (oy - Y(by)) * 0.62, FC(f, `ölçülen: ${f.n(v.c)} cm`, `measured: ${f.n(v.c)} cm`, `gemessen: ${f.n(v.c)} cm`), { size: 11, a: "start", halo: true }));
    s.add(f.text(ox + 26, oy - 10, "60°", { size: 10, cls: "mut" }), f.circle(ox, oy, 5, "obj"), f.text(ox, oy + 16, o.ad, { size: 10, cls: "mut", a: "end", halo: true }));
    s.add(f.text(330, 20, FC(f, `1 cm = ${f.n(v.k)} N`, `1 cm = ${f.n(v.k)} N`, `1 cm = ${f.n(v.k)} N`), { size: 11, a: "end", halo: true }));
    return s;
  };
  const OLCEK = { idx: { values: [1, 2, 3, 4] }, a: "pick(idx, 3, 6, 7, 5)", b: "pick(idx, 5, 10, 8, 16)", c: "pick(idx, 7, 14, 13, 19)" };

  QB.add({
    id: "yazili-kuvvet-k1011-olcekli-cizim", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k1011-k9a-olcekli-cizim", type: "yazili", skills: ["model", "veri", "hesap", "gerekce"], outcome: "FİZ.9.2.4",
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "a * k", decimals: 0,
        text: L3("F₁ kuvvetinin büyüklüğü kaç N'dur?", "What is the size of F₁, in N?", "Wie groß ist F₁ in N?"),
        solution: L3("F₁ oku {a} cm; ölçek 1 cm = {k} N olduğundan F₁ = {a}·{k} = {=a*k:0} N.", "F₁ is {a} cm long; with 1 cm = {k} N, F₁ = {a}·{k} = {=a*k:0} N.", "F₁ ist {a} cm lang; mit 1 cm = {k} N gilt F₁ = {a}·{k} = {=a*k:0} N.") },
      { kind: "number", points: 1, unit: "N", answer: "b * k", decimals: 0,
        text: L3("F₂ kuvvetinin büyüklüğü kaç N'dur?", "What is the size of F₂, in N?", "Wie groß ist F₂ in N?"),
        solution: L3("F₂ = {b}·{k} = {=b*k:0} N.", "F₂ = {b}·{k} = {=b*k:0} N.", "F₂ = {b}·{k} = {=b*k:0} N.") },
      { kind: "number", points: 2, unit: "N", answer: "c * k", decimals: 0,
        text: L3("Çizimdeki ölçüme göre bileşke kuvvetin büyüklüğü kaç N'dur?", "According to the measurement on the drawing, what is the size of the resultant, in N?", "Wie groß ist die Resultierende laut Messung in der Zeichnung in N?"),
        partial: [{ points: 1, text: L3("Bileşkenin paralelkenarın köşegeni olduğunu kullanır.", "Uses that the resultant is the diagonal of the parallelogram.", "Nutzt, dass die Resultierende die Diagonale des Parallelogramms ist.") }],
        solution: L3("Bileşke, iki kuvvetin başlangıç noktasından çizilen köşegendir: {c} cm → {c}·{k} = {=c*k:0} N.", "The resultant is the diagonal from the common tail: {c} cm → {c}·{k} = {=c*k:0} N.", "Die Resultierende ist die Diagonale vom gemeinsamen Anfangspunkt: {c} cm → {c}·{k} = {=c*k:0} N.") },
      { kind: "number", points: 1, unit: "N", answer: "(a + b) * k", decimals: 0,
        text: L3("Kuvvetlerin büyüklükleri aynı kalıp aradaki açı küçültülseydi bileşke en fazla kaç N olabilirdi?", "If the sizes stayed the same but the angle between them were reduced, what is the largest the resultant could be, in N?", "Blieben die Beträge gleich und würde der Winkel verkleinert, wie groß könnte die Resultierende höchstens werden (in N)?"),
        solution: L3("Açı 0° olunca kuvvetler aynı yönde olur: ({a} + {b})·{k} = {=(a+b)*k:0} N. Ölçülen bileşke bundan küçüktür.", "At 0° the forces point the same way: ({a} + {b})·{k} = {=(a+b)*k:0} N. The measured resultant is smaller.", "Bei 0° zeigen die Kräfte in dieselbe Richtung: ({a} + {b})·{k} = {=(a+b)*k:0} N. Die gemessene Resultierende ist kleiner.") },
      { kind: "text",
        text: L3("Bir öğrenci aynı bileşkeyi paralelkenar yerine uç uca ekleme yöntemiyle çizmek istiyor. Çizimi nasıl yapacağını açıklayınız ve iki yöntemin aynı sonucu neden verdiğini yazınız.", "A student wants to draw the same resultant by the tip-to-tail method instead of the parallelogram. Explain how to draw it and why both methods give the same result.", "Ein Schüler möchte dieselbe Resultierende mit der Spitze-Fuß-Methode statt des Parallelogramms zeichnen. Erkläre das Vorgehen und warum beide Methoden dasselbe Ergebnis liefern."),
        model: L3("F₁ okunu {a} cm çizer, ucuna F₂'ye paralel ve aynı yönde {b} cm'lik oku ekler; F₁'in başlangıcından F₂'nin ucuna çizilen ok bileşkedir ve yine {c} cm ölçülür. Paralelkenarın karşı kenarı F₂ ile aynı uzunlukta ve paraleldir; yani uç uca yöntemde çizilen üçgen, paralelkenarın yarısıdır ve köşegen aynı oktur.", "Draw F₁ as a {a} cm arrow, then from its tip a {b} cm arrow parallel to F₂ and in the same direction; the arrow from the tail of F₁ to the tip of F₂ is the resultant and again measures {c} cm. The opposite side of the parallelogram is parallel to F₂ and equally long, so the tip-to-tail triangle is half the parallelogram and the diagonal is the same arrow.", "Zeichne F₁ als {a}-cm-Pfeil, an seine Spitze einen {b}-cm-Pfeil parallel und gleichgerichtet zu F₂; der Pfeil vom Fuß von F₁ zur Spitze von F₂ ist die Resultierende und misst wieder {c} cm. Die Gegenseite des Parallelogramms ist parallel und gleich lang wie F₂, also ist das Dreieck die Hälfte des Parallelogramms und die Diagonale derselbe Pfeil."),
        rubric: [
          { points: 1, text: L3("İkinci oku birincinin ucuna, yönünü ve uzunluğunu koruyarak taşır.", "Moves the second arrow to the tip of the first, keeping its direction and length.", "Setzt den zweiten Pfeil mit gleicher Richtung und Länge an die Spitze des ersten.") },
          { points: 1, text: L3("Bileşkeyi ilk okun başlangıcından son okun ucuna çizer.", "Draws the resultant from the first tail to the last tip.", "Zeichnet die Resultierende vom ersten Fuß zur letzten Spitze.") },
          { points: 1, text: L3("Paralelkenarın karşı kenarlarının eşit ve paralel olmasıyla iki yöntemin aynı oku verdiğini gerekçelendirir.", "Justifies with equal, parallel opposite sides that both give the same arrow.", "Begründet mit gleich langen, parallelen Gegenseiten, dass beide denselben Pfeil liefern.") },
        ] },
    ],
    scenarios: [
      { // k1 kızak
        vars: { ...OLCEK, k: { values: [20, 50] } },
        figure: (v, f) => olcekFig(f, v, { ad: FC(f, "kızak", "sled", "Schlitten") }),
        text: T("İki çocuk karlı bir zeminde duran bir kızağı iplerle çekiyor; ipler arasındaki açı 60°'dir. Bir öğrenci iki kuvveti üstten görünüşte ölçekli olarak çiziyor, paralelkenarı tamamlıyor ve köşegeni cetvelle ölçüyor (şekil). Aşağıdaki soruları cevaplayınız.", "Two children pull a sled on snow with ropes 60° apart. A student draws both forces to scale in top view, completes the parallelogram and measures the diagonal with a ruler (figure). Answer the questions below.", "Zwei Kinder ziehen einen Schlitten im Schnee mit Seilen im Winkel von 60°. Eine Schülerin zeichnet beide Kräfte maßstäblich in der Draufsicht, ergänzt das Parallelogramm und misst die Diagonale mit dem Lineal (Abbildung). Beantworte die folgenden Fragen."),
      },
      { // k2 mavna
        vars: { ...OLCEK, k: { values: [500, 1000] } },
        figure: (v, f) => olcekFig(f, v, { ad: FC(f, "mavna", "barge", "Lastkahn") }),
        text: T("Bir kanalda iki traktör, kıyılardan bir mavnayı halatlarla çekiyor; halatlar arasındaki açı 60°'dir. Kuvvetler kuşbakışı bir planda ölçekli çizilmiş, paralelkenar tamamlanmış ve köşegen ölçülmüştür (şekil). Aşağıdaki soruları cevaplayınız.", "On a canal two tractors pull a barge from the banks with ropes 60° apart. The forces are drawn to scale on a bird's-eye plan, the parallelogram is completed and the diagonal measured (figure). Answer the questions below.", "An einem Kanal ziehen zwei Traktoren einen Lastkahn von den Ufern aus mit Seilen im Winkel von 60°. Die Kräfte sind maßstäblich auf einem Plan aus der Vogelperspektive gezeichnet, das Parallelogramm ergänzt und die Diagonale gemessen (Abbildung). Beantworte die folgenden Fragen."),
      },
      { // k3 halka
        vars: { ...OLCEK, k: { values: [2, 4] } },
        figure: (v, f) => olcekFig(f, v, { ad: FC(f, "halka", "ring", "Ring") }),
        text: T("Bir öğrenci kuvvet masasındaki bir halkaya iki dinamometre bağlıyor; dinamometreler arasındaki açı 60°'dir. Okumaları defterine ölçekli oklar olarak çiziyor, paralelkenarı tamamlıyor ve köşegeni ölçüyor (şekil). Aşağıdaki soruları cevaplayınız.", "A student hooks two spring balances to a ring on a force table, 60° apart. She draws the readings in her notebook as arrows to scale, completes the parallelogram and measures the diagonal (figure). Answer the questions below.", "Eine Schülerin hängt zwei Kraftmesser im Winkel von 60° an einen Ring auf einem Krafttisch. Sie zeichnet die Messwerte maßstäblich als Pfeile ins Heft, ergänzt das Parallelogramm und misst die Diagonale (Abbildung). Beantworte die folgenden Fragen."),
      },
      { // k4 dolap
        vars: { ...OLCEK, k: { values: [30, 40] } },
        figure: (v, f) => olcekFig(f, v, { ad: FC(f, "dolap", "wardrobe", "Schrank") }),
        text: T("İki kişi bir odadaki dolabı zemin üzerinde iplerle çekiyor; ipler arasındaki açı 60°'dir. Kuvvetler oda planında ölçekli çizilmiş, paralelkenar tamamlanmış ve köşegen ölçülmüştür (şekil). Aşağıdaki soruları cevaplayınız.", "Two people pull a wardrobe across a floor with ropes 60° apart. The forces are drawn to scale on a room plan, the parallelogram is completed and the diagonal measured (figure). Answer the questions below.", "Zwei Personen ziehen einen Schrank mit Seilen im Winkel von 60° über den Boden. Die Kräfte sind maßstäblich auf dem Raumplan gezeichnet, das Parallelogramm ergänzt und die Diagonale gemessen (Abbildung). Beantworte die folgenden Fragen."),
      },
      { // k5 kütük
        vars: { ...OLCEK, k: { values: [200, 300] } },
        figure: (v, f) => olcekFig(f, v, { ad: FC(f, "kütük", "log", "Baumstamm") }),
        text: T("Ormanda iki at, devrilmiş bir kütüğü zincirlerle çekiyor; zincirler arasındaki açı 60°'dir. Bir orman mühendisi kuvvetleri üstten görünüşte ölçekli çiziyor, paralelkenarı tamamlıyor ve köşegeni ölçüyor (şekil). Aşağıdaki soruları cevaplayınız.", "In a forest two horses pull a fallen log with chains 60° apart. A forestry engineer draws the forces to scale in top view, completes the parallelogram and measures the diagonal (figure). Answer the questions below.", "Im Wald ziehen zwei Pferde einen umgestürzten Baumstamm mit Ketten im Winkel von 60°. Ein Forstingenieur zeichnet die Kräfte maßstäblich in der Draufsicht, ergänzt das Parallelogramm und misst die Diagonale (Abbildung). Beantworte die folgenden Fragen."),
      },
    ],
  });
})();
