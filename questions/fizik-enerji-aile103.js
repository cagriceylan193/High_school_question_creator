// FİZİK · enerji (9. sınıf, Maarif 10) — aile103 (#158): açık uçlu kalıplar.
//   1) referans düzeyine göre potansiyel enerji, değişimi ve yer çekiminin işi,
//   2) iki aşamalı enerji dönüşümünde verim zinciri ve yararlı enerjiyle kaldırma yüksekliği,
//   3) salınan cisimde potansiyel ↔ kinetik dönüşüm ve sürtünmeyle mekanik enerji kaybı,
//   4) yatay yolda iş–kinetik enerji teoremi (işaretli işler) ve kuvvet kalkınca duruş yolu.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile103.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  const farkli = (ex, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) out.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`);
    return out;
  };

  // ---------- 1) Referans düzeyine göre potansiyel enerji (FİZ.10.2.4) ----------
  {
    // Ölçekli düzey şeması: sahne çizimi (sol, x 22–200) + sağda düzey adları ve yükseklikleri (etiketler en az 15 px aralıklı).
    // o: {lv: (v, f) => [[h (m), etiket]], sahne: (s, f, Y, v) => void, A, B: (v) => h, xA, xB, eA, eB: [dx, dy] (A/B yazısı)}
    const duzey = (o) => (v, f) => {
      const s = f.svg(340, 184), lv = o.lv(v, f), hs = lv.map((l) => l[0]);
      const lo = Math.min(...hs), hi = Math.max(...hs), k = 140 / (hi - lo), Y = (h) => 166 - (h - lo) * k;
      o.sahne(s, f, Y, v);
      const et = lv.map(([h, ad]) => ({ y: Y(h), ty: Y(h), ad })).sort((a, b) => a.y - b.y);
      for (let i = 1; i < et.length; i++) if (et[i].ty - et[i - 1].ty < 15) et[i].ty = et[i - 1].ty + 15;
      const asim = et[et.length - 1].ty - 177; if (asim > 0) et.forEach((e) => { e.ty -= asim; });
      for (const e of et) s.add(f.line(22, e.y, 200, e.y, "dash"), f.line(200, e.y, 205, e.ty, "thin"), f.text(208, e.ty, e.ad, { cls: "mut", a: "start", halo: true }));
      const yA = Y(o.A(v)), yB = Y(o.B(v)), eA = o.eA || [-12, -10], eB = o.eB || [12, -10];
      s.add(f.dot(o.xA, yA, 3.5), f.text(o.xA + eA[0], yA + eA[1], "A", { cls: "b", halo: true }), f.dot(o.xB, yB, 3.5), f.text(o.xB + eB[0], yB + eB[1], "B", { cls: "b", halo: true }));
      return s;
    };
    const ad = (f, tr, en, de, h) => FC(f, tr, en, de) + " (" + h + ")";
    const m_ = (f, x) => f.n(x) + " m";
    const EP = { EA1: "m * 10 * (hA - h1)", EA2: "m * 10 * (hA - h2)", dE: "m * 10 * (hB - hA)", Wg: "m * 10 * (hA - hB)" };
    const kosul = [...farkli(["EA1", "EA2", "dE"], 1), ...farkli(["EA1", "EA2", "Wg"], 1), isInt("10 * EA1"), isInt("10 * EA2"), isInt("10 * dE")];

    QB.add({
      id: "yazili-enerji-referans-duzeyi-potansiyel", subject: "fizik", topic: "enerji", grade: 9, level: 2,
      aile: "aile103", outcome: "FİZ.10.2.4",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "J", answer: "EA1", decimals: 1,
          text: L3("Cismin A noktasındaki yer çekimi potansiyel enerjisi, {if:kurgu == 4|su yüzeyi|{if:kurgu == 2|yer yüzeyi|{if:kurgu == 3|giriş katının zemini|zemin}}} referans düzeyi alınırsa işaretiyle kaç J'dür?",
            "Taking the {if:kurgu == 4|water surface|{if:kurgu == 2|ground surface|{if:kurgu == 3|ground-floor level|ground}}} as the reference level, what is the gravitational potential energy of the object at A, with its sign, in J?",
            "Wie groß ist die Lageenergie des Körpers in A mit Vorzeichen in J, wenn {if:kurgu == 4|die Wasseroberfläche|{if:kurgu == 2|die Erdoberfläche|{if:kurgu == 3|der Fußboden des Erdgeschosses|der Boden}}} als Bezugsniveau gewählt wird?"),
          solution: L3("E<sub>P</sub> = m · g · h; h, A'nın referans düzeyinden yüksekliğidir ({if:hA > h1|düzeyin üstünde: +|düzeyin altında: −}). E<sub>P</sub> = {m} · 10 · ({=hA-h1:1}) = {EA1} J.",
            "E<sub>P</sub> = m · g · h, where h is the height of A above the reference level ({if:hA > h1|above the level: +|below the level: −}). E<sub>P</sub> = {m} · 10 · ({=hA-h1:1}) = {EA1} J.",
            "E<sub>P</sub> = m · g · h, wobei h die Höhe von A über dem Bezugsniveau ist ({if:hA > h1|über dem Niveau: +|unter dem Niveau: −}). E<sub>P</sub> = {m} · 10 · ({=hA-h1:1}) = {EA1} J.") },
        { kind: "number", points: 2, unit: "J", answer: "EA2", decimals: 1,
          text: L3("Referans düzeyi {if:kurgu == 1|tavan|{if:kurgu == 2|kiriş|{if:kurgu == 3|çatı|{if:kurgu == 4|köprü yolu|vinç kulesinin tepesi}}}} alınırsa aynı potansiyel enerji işaretiyle kaç J olur?",
            "If the reference level is taken as the {if:kurgu == 1|ceiling|{if:kurgu == 2|beam|{if:kurgu == 3|roof|{if:kurgu == 4|bridge deck|top of the crane tower}}}}, what is the same potential energy, with its sign, in J?",
            "Wie groß ist dieselbe Lageenergie mit Vorzeichen in J, wenn {if:kurgu == 1|die Zimmerdecke|{if:kurgu == 2|der Balken|{if:kurgu == 3|das Dach|{if:kurgu == 4|die Brückenfahrbahn|die Spitze des Kranturms}}}} als Bezugsniveau gewählt wird?"),
          solution: L3("A, bu düzeyin {=h2-hA:1} m altındadır; h negatiftir: E<sub>P</sub> = {m} · 10 · ({=hA-h2:1}) = {EA2} J. Aynı konumun enerjisi, referans düzeyi değişince değişir.",
            "A lies {=h2-hA:1} m below this level, so h is negative: E<sub>P</sub> = {m} · 10 · ({=hA-h2:1}) = {EA2} J. The energy of the same position changes when the reference level changes.",
            "A liegt {=h2-hA:1} m unter diesem Niveau, h ist also negativ: E<sub>P</sub> = {m} · 10 · ({=hA-h2:1}) = {EA2} J. Die Energie derselben Lage ändert sich mit dem Bezugsniveau.") },
        { kind: "number", points: 2, unit: "J", answer: "dE", decimals: 1,
          text: L3("Cisim A'dan B'ye götürüldüğünde potansiyel enerjisindeki değişim (ΔE<sub>P</sub> = E<sub>P,B</sub> − E<sub>P,A</sub>) işaretiyle kaç J'dür?",
            "When the object is taken from A to B, what is the change in its potential energy (ΔE<sub>P</sub> = E<sub>P,B</sub> − E<sub>P,A</sub>), with its sign, in J?",
            "Wie groß ist die Änderung der Lageenergie (ΔE<sub>P</sub> = E<sub>P,B</sub> − E<sub>P,A</sub>) mit Vorzeichen in J, wenn der Körper von A nach B gebracht wird?"),
          partial: [{ points: 1, text: L3("Değişimin yalnız A ile B arasındaki yükseklik farkına bağlı olduğunu kullanır.", "Uses that the change depends only on the height difference between A and B.", "Nutzt, dass die Änderung nur vom Höhenunterschied zwischen A und B abhängt.") }],
          solution: L3("1. maddedeki düzeye göre: E<sub>P,B</sub> = {m} · 10 · ({=hB-h1:1}) = {=m*10*(hB-h1):1} J → ΔE<sub>P</sub> = {=m*10*(hB-h1):1} − ({EA1}) = {dE} J. 2. maddedeki düzeye göre: {=m*10*(hB-h2):1} − ({EA2}) = {dE} J. İkisi de m · g · (h<sub>B</sub> − h<sub>A</sub>) = {m} · 10 · ({=hB-hA:1}) = {dE} J verir.",
            "With the level of part 1: E<sub>P,B</sub> = {m} · 10 · ({=hB-h1:1}) = {=m*10*(hB-h1):1} J → ΔE<sub>P</sub> = {=m*10*(hB-h1):1} − ({EA1}) = {dE} J. With the level of part 2: {=m*10*(hB-h2):1} − ({EA2}) = {dE} J. Both give m · g · (h<sub>B</sub> − h<sub>A</sub>) = {m} · 10 · ({=hB-hA:1}) = {dE} J.",
            "Mit dem Niveau aus Teil 1: E<sub>P,B</sub> = {m} · 10 · ({=hB-h1:1}) = {=m*10*(hB-h1):1} J → ΔE<sub>P</sub> = {=m*10*(hB-h1):1} − ({EA1}) = {dE} J. Mit dem Niveau aus Teil 2: {=m*10*(hB-h2):1} − ({EA2}) = {dE} J. Beide ergeben m · g · (h<sub>B</sub> − h<sub>A</sub>) = {m} · 10 · ({=hB-hA:1}) = {dE} J.") },
        { kind: "number", points: 1, unit: "J", answer: "Wg", decimals: 1,
          text: L3("A'dan B'ye giderken yer çekimi kuvvetinin cisim üzerinde yaptığı iş işaretiyle kaç J'dür?", "What work, with its sign, does the gravitational force do on the object from A to B, in J?", "Welche Arbeit verrichtet die Gewichtskraft am Körper von A nach B mit Vorzeichen in J?"),
          solution: L3("Yer çekiminin işi potansiyel enerji değişiminin ters işaretlisidir: W = −ΔE<sub>P</sub> = {Wg} J. {if:hB < hA|Cisim alçaldığı için iş pozitiftir.|Cisim yükseldiği için iş negatiftir.}",
            "The work of gravity is the negative of the change in potential energy: W = −ΔE<sub>P</sub> = {Wg} J. {if:hB < hA|The object moves down, so the work is positive.|The object moves up, so the work is negative.}",
            "Die Arbeit der Gewichtskraft ist das Negative der Änderung der Lageenergie: W = −ΔE<sub>P</sub> = {Wg} J. {if:hB < hA|Der Körper sinkt, daher ist die Arbeit positiv.|Der Körper steigt, daher ist die Arbeit negativ.}") },
        { kind: "text", points: 3,
          text: L3("A noktasındaki potansiyel enerji referans düzeyine göre farklı çıktığı hâlde A'dan B'ye geçişteki değişim neden aynı çıkar? Cisim B'ye başka bir yoldan götürülseydi bu değişim farklı olur muydu? Açıklayınız.",
            "Why is the change from A to B the same even though the potential energy at A differs with the reference level? Would the change be different if the object were taken to B along another path? Explain.",
            "Warum ist die Änderung von A nach B gleich, obwohl die Lageenergie in A vom Bezugsniveau abhängt? Wäre die Änderung anders, wenn der Körper auf einem anderen Weg nach B gebracht würde? Erkläre."),
          model: L3("Referans düzeyi değişince her noktanın potansiyel enerjisine aynı sabit miktar eklenir ya da çıkarılır; farkta bu sabit sadeleşir, geriye m · g · (h<sub>B</sub> − h<sub>A</sub>) = {dE} J kalır. Değişim yalnız ilk ve son konumların yükseklik farkına bağlıdır; yer çekimi kuvvetinin işi izlenen yola bağlı olmadığından başka bir yoldan gidilse de değişim yine {dE} J olur.",
            "Changing the reference level adds or subtracts the same constant to the potential energy of every point; this constant cancels in the difference, leaving m · g · (h<sub>B</sub> − h<sub>A</sub>) = {dE} J. The change depends only on the height difference of the initial and final positions; since the work of gravity does not depend on the path, another path also gives {dE} J.",
            "Ein anderes Bezugsniveau addiert oder subtrahiert bei jedem Punkt dieselbe Konstante; in der Differenz fällt sie weg, übrig bleibt m · g · (h<sub>B</sub> − h<sub>A</sub>) = {dE} J. Die Änderung hängt nur vom Höhenunterschied von Anfangs- und Endlage ab; da die Arbeit der Gewichtskraft wegunabhängig ist, ergibt auch ein anderer Weg {dE} J."),
          rubric: [
            { points: 1, text: L3("Referans değişince tüm potansiyel enerjilerin aynı miktar kaydığını belirtir.", "States that all potential energies shift by the same amount when the reference changes.", "Gibt an, dass sich alle Lageenergien bei anderem Bezugsniveau um denselben Betrag verschieben.") },
            { points: 1, text: L3("Değişimin yalnız yükseklik farkına bağlı olduğunu açıklar.", "Explains that the change depends only on the height difference.", "Erklärt, dass die Änderung nur vom Höhenunterschied abhängt.") },
            { points: 1, text: L3("Yer çekiminin işinin yoldan bağımsız olduğunu, değişimin aynı kalacağını söyler.", "States that the work of gravity is path-independent, so the change stays the same.", "Sagt, dass die Arbeit der Gewichtskraft wegunabhängig ist und die Änderung gleich bleibt.") },
          ] },
      ],
      scenarios: [
        { // k1 oda: kitap üst raftan masaya iner; referanslar zemin ve tavan
          vars: { m: { values: [0.5, 1, 1.5, 2] }, hA: { values: [1.6, 1.8, 2] }, hB: { values: [0.7, 0.8] }, h1: 0, h2: { values: [2.8, 3] }, ...EP },
          where: kosul,
          figure: duzey({
            xA: 66, xB: 158, A: (v) => v.hA, B: (v) => v.hB, eA: [0, -26], eB: [26, -8],
            lv: (v, f) => [[0, ad(f, "zemin", "floor", "Boden", "0")], [v.hB, ad(f, "masa", "table", "Tisch", m_(f, v.hB))], [v.hA, ad(f, "raf", "shelf", "Regal", m_(f, v.hA))], [v.h2, ad(f, "tavan", "ceiling", "Decke", m_(f, v.h2))]],
            sahne: (s, f, Y, v) => {
              s.add(f.ground(22, 200, Y(0)), f.tavan(22, 200, Y(v.h2)), f.line(26, Y(v.h2), 26, Y(0)));
              s.add(f.rect(26, Y(v.hA), 74, 4), f.rect(54, Y(v.hA) - 16, 24, 16, "obj", 2));
              s.add(f.rect(118, Y(v.hB), 84, 5), f.line(124, Y(v.hB) + 5, 124, Y(0)), f.line(196, Y(v.hB) + 5, 196, Y(0)), f.rect(146, Y(v.hB) - 16, 24, 16, "ghost"));
              s.add(f.curve([[80, Y(v.hA) - 12], [118, Y(v.hA) - 30], [150, Y(v.hB) - 24]], "dash"), f.arrow(146, Y(v.hB) - 30, 152, Y(v.hB) - 20, "thin", 6));
            },
          }),
          text: X((w) => w("Kütlesi {m} kg olan bir kitap, odada yerden {hA} m yükseklikteki raftan (A) alınıp yerden {hB} m yükseklikteki masanın üstüne (B) konuyor. Odanın tavanı yerden {h2} m yüksektedir (şekil, ölçekli; g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "A book of mass {m} kg is taken from a shelf {hA} m above the floor (A) and put on a table whose top is {hB} m above the floor (B). The ceiling of the room is {h2} m above the floor (figure, to scale; g = 10 m/s²). Answer the questions.",
            "Ein Buch der Masse {m} kg wird aus einem Regal {hA} m über dem Boden (A) genommen und auf einen Tisch gelegt, dessen Platte {hB} m über dem Boden liegt (B). Die Zimmerdecke ist {h2} m über dem Boden (Abbildung, maßstäblich; g = 10 m/s²). Beantworte die Fragen.")),
        },
        { // k2 kuyu: kova sudan bileziğin üstüne çekilir (yükselir, A yerin altında); referanslar yer yüzeyi ve makaranın kirişi
          vars: { m: { values: [6, 8, 10, 12] }, d: { values: [4, 5, 6, 8] }, hA: "-d", hB: { values: [0.6, 0.8, 1] }, h1: 0, h2: { values: [2.4, 2.5, 3] }, ...EP },
          where: kosul,
          figure: duzey({
            xA: 112, xB: 112, A: (v) => v.hA, B: (v) => v.hB, eA: [-30, -2], eB: [-46, -8],
            lv: (v, f) => [[-v.d, ad(f, "su", "water", "Wasser", "−" + m_(f, v.d))], [0, ad(f, "yer", "ground", "Erdboden", "0")], [v.hB, ad(f, "bilezik", "well curb", "Brunnenrand", m_(f, v.hB))], [v.h2, ad(f, "kiriş", "beam", "Balken", m_(f, v.h2))]],
            sahne: (s, f, Y, v) => {
              const y0 = Y(0), yA = Y(-v.d), yk = Y(v.h2);
              s.add(f.ground(22, 88, y0), f.ground(136, 200, y0), f.rect(96, yA, 32, 9, "liq"), f.line(96, y0, 96, yA + 9), f.line(128, y0, 128, yA + 9), f.line(96, yA + 9, 128, yA + 9));
              s.add(f.rect(88, Y(v.hB), 8, y0 - Y(v.hB)), f.rect(128, Y(v.hB), 8, y0 - Y(v.hB)));
              s.add(f.line(80, y0, 80, yk), f.line(144, y0, 144, yk), f.line(74, yk, 150, yk, "ln thick"), f.makara(112, yk + 9, 6), f.line(118, yk + 9, 118, yA - 12, "thin"), f.poly([[110, yA - 12], [126, yA - 12], [123, yA], [113, yA]]));
            },
          }),
          text: X((w) => w("Bir köy kuyusunda kütlesi {m} kg olan dolu bir kova, yerin {d} m altındaki su yüzeyinden (A) iple çekilerek yerden {hB} m yükseklikteki kuyu bileziğinin üst düzeyine (B) çıkarılıyor. İpin geçtiği makara, yerden {h2} m yüksekteki bir kirişe asılıdır (şekil, ölçekli; g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "At a village well a full bucket of mass {m} kg is pulled up by a rope from the water surface {d} m below the ground (A) to the level of the top of the well curb, {hB} m above the ground (B). The pulley for the rope hangs from a beam {h2} m above the ground (figure, to scale; g = 10 m/s²). Answer the questions.",
            "An einem Dorfbrunnen wird ein voller Eimer der Masse {m} kg am Seil von der Wasseroberfläche {d} m unter dem Erdboden (A) bis auf die Höhe der Oberkante des Brunnenrands, {hB} m über dem Boden (B), hochgezogen. Die Rolle hängt an einem Balken {h2} m über dem Boden (Abbildung, maßstäblich; g = 10 m/s²). Beantworte die Fragen.")),
        },
        { // k3 apartman: koli asansörle üst kattan bodruma iner (B yerin altında); referanslar giriş katı ve çatı
          vars: { m: { values: [5, 8, 10, 12] }, hA: { values: [6, 9, 12] }, hB: -3, h1: 0, h2: { values: [15, 18] }, ...EP },
          where: kosul,
          figure: duzey({
            xA: 96, xB: 150, A: (v) => v.hA, B: (v) => v.hB, eA: [-14, -16], eB: [0, 12],
            lv: (v, f) => [[-3, ad(f, "bodrum", "basement", "Keller", "−3 m")], [0, ad(f, "giriş katı", "ground floor", "Erdgeschoss", "0")], [v.hA, ad(f, "kat", "floor", "Etage", m_(f, v.hA))], [v.h2, ad(f, "çatı", "roof", "Dach", m_(f, v.h2))]],
            sahne: (s, f, Y, v) => {
              s.add(f.ground(22, 58, Y(0)), f.ground(176, 200, Y(0)), f.rect(60, Y(v.h2), 114, Y(-3) - Y(v.h2), "ghost"), f.line(60, Y(v.h2), 174, Y(v.h2), "ln thick"));
              for (let h = -3; h < v.h2; h += 3) s.add(f.line(60, Y(h), 174, Y(h), h === v.hA || h === -3 ? "ln" : "thin"));
              s.add(f.rect(138, Y(v.h2) + 2, 24, Y(-3) - Y(v.h2) - 2, "ghost"), f.rect(88, Y(v.hA) - 10, 16, 10, "obj", 1), f.rect(142, Y(-3) - 10, 16, 10, "ghost"), f.arrow(130, Y(v.hA) - 4, 130, Y(-3) - 6, "thin", 6));
            },
          }),
          text: X((w) => w("Kütlesi {m} kg olan bir koli, bir apartmanda giriş katının zemininden {hA} m yükseklikteki bir katın döşemesinden (A) asansörle, giriş katının 3 m altındaki bodrum katın döşemesine (B) indiriliyor. Binanın düz çatısı giriş katının zemininden {h2} m yüksektedir (şekil, ölçekli; g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "A parcel of mass {m} kg is taken down by lift in an apartment block from a floor {hA} m above the ground-floor level (A) to the basement floor 3 m below the ground-floor level (B). The flat roof of the building is {h2} m above the ground-floor level (figure, to scale; g = 10 m/s²). Answer the questions.",
            "Ein Paket der Masse {m} kg wird in einem Wohnhaus mit dem Aufzug von einer Etage {hA} m über dem Fußboden des Erdgeschosses (A) in den Keller gebracht, dessen Boden 3 m unter dem Erdgeschoss liegt (B). Das Flachdach liegt {h2} m über dem Fußboden des Erdgeschosses (Abbildung, maßstäblich; g = 10 m/s²). Beantworte die Fragen.")),
        },
        { // k4 göl: çapa güverteden göl tabanına iner (A suyun üstünde, B altında); referanslar su yüzeyi ve köprü yolu
          vars: { m: { values: [8, 10, 12, 15] }, hA: { values: [1, 1.5, 2] }, d: { values: [4, 5, 6, 8] }, hB: "-d", h1: 0, h2: { values: [5, 6] }, ...EP },
          where: kosul,
          figure: duzey({
            xA: 70, xB: 70, A: (v) => v.hA, B: (v) => v.hB, eA: [-14, -12], eB: [-14, -10],
            lv: (v, f) => [[-v.d, ad(f, "göl tabanı", "lake bed", "Seegrund", "−" + m_(f, v.d))], [0, ad(f, "su yüzeyi", "water", "Wasser", "0")], [v.hA, ad(f, "güverte", "deck", "Deck", m_(f, v.hA))], [v.h2, ad(f, "köprü", "bridge", "Brücke", m_(f, v.h2))]],
            sahne: (s, f, Y, v) => {
              const y0 = Y(0), yb = Y(-v.d), yg = Y(v.hA);
              s.add(f.rect(22, y0, 178, yb - y0, "liq"), f.su(22, 200, y0), f.ground(22, 200, yb));
              s.add(f.poly([[36, yg], [104, yg], [96, y0 + 6], [44, y0 + 6]]), f.line(70, yg - 1, 70, yb - 4, "dash"), f.rect(64, yb - 8, 12, 7, "ghost"), f.rect(64, yg - 8, 12, 7, "obj", 1));
              s.add(f.rect(124, Y(v.h2), 76, 5), f.rect(160, Y(v.h2) + 5, 8, yb - Y(v.h2) - 5, "obj"));
            },
          }),
          text: X((w) => w("Bir gölde, güvertesi su yüzeyinden {hA} m yüksekte olan bir teknenin güvertesindeki {m} kg kütleli çapa (A), ipiyle sarkıtılarak su yüzeyinin {d} m altındaki göl tabanına (B) indiriliyor. Yakındaki köprünün yolu su yüzeyinden {h2} m yüksektedir (şekil, ölçekli; suyun kaldırma kuvvetini önemsemeyiniz; g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "On a lake an anchor of mass {m} kg lying on the deck of a boat (A), the deck being {hA} m above the water surface, is lowered on its rope to the lake bed {d} m below the water surface (B). The deck of a nearby bridge is {h2} m above the water surface (figure, to scale; ignore the buoyant force; g = 10 m/s²). Answer the questions.",
            "Auf einem See wird ein Anker der Masse {m} kg vom Deck eines Bootes (A), das {hA} m über der Wasseroberfläche liegt, am Seil auf den Seegrund {d} m unter der Wasseroberfläche (B) hinabgelassen. Die Fahrbahn einer nahen Brücke liegt {h2} m über der Wasseroberfläche (Abbildung, maßstäblich; Auftrieb vernachlässigen; g = 10 m/s²). Beantworte die Fragen.")),
        },
        { // k5 şantiye: harç kovası kamyon kasasından iskeleye vinçle çıkar; referanslar zemin ve vinç kulesinin tepesi
          vars: { m: { values: [40, 50, 60, 80] }, hA: { values: [1.2, 1.5] }, hB: { values: [12, 13.5, 15] }, h1: 0, h2: { values: [20, 24] }, ...EP },
          where: kosul,
          figure: duzey({
            xA: 54, xB: 184, A: (v) => v.hA, B: (v) => v.hB, eA: [-16, -14], eB: [-14, -12],
            lv: (v, f) => [[0, ad(f, "zemin", "ground", "Boden", "0")], [v.hA, ad(f, "kasa", "truck bed", "Ladefläche", m_(f, v.hA))], [v.hB, ad(f, "iskele", "scaffold", "Gerüst", m_(f, v.hB))], [v.h2, ad(f, "kule tepesi", "tower top", "Turmspitze", m_(f, v.h2))]],
            sahne: (s, f, Y, v) => {
              const y0 = Y(0), yk = Y(v.hA), yt = Y(v.h2), yi = Y(v.hB);
              s.add(f.ground(22, 200, y0), f.rect(30, yk, 62, y0 - yk - 4), f.rect(92, yk - 8, 16, y0 - yk + 4), f.circle(42, y0 - 3, 3), f.circle(98, y0 - 3, 3));
              s.add(f.rect(114, yt, 10, y0 - yt), f.line(40, yt + 2, 200, yt + 2, "ln thick"), f.line(54, yt + 4, 54, yk - 12, "thin"), f.poly([[47, yk - 12], [61, yk - 12], [59, yk], [49, yk]]));
              s.add(f.rect(168, yi, 32, 4), f.line(170, yi + 4, 170, y0), f.line(198, yi + 4, 198, y0), f.line(170, yi + 4, 198, y0, "thin"));
            },
          }),
          text: X((w) => w("Bir şantiyede kütlesi {m} kg olan harç dolu bir kova, yerden {hA} m yükseklikteki bir yük aracının kasasından (A) vinçle alınıp yerden {hB} m yükseklikteki iskele platformuna (B) bırakılıyor. Vinç kulesinin tepesi yerden {h2} m yüksektedir (şekil, ölçekli; g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "On a building site a bucket full of mortar, of mass {m} kg, is lifted by a crane from a truck bed {hA} m above the ground (A) and set down on a scaffold platform {hB} m above the ground (B). The top of the crane tower is {h2} m above the ground (figure, to scale; g = 10 m/s²). Answer the questions.",
            "Auf einer Baustelle hebt ein Kran einen mit Mörtel gefüllten Eimer der Masse {m} kg von einer Ladefläche {hA} m über dem Boden (A) auf eine Gerüstplattform {hB} m über dem Boden (B). Die Spitze des Kranturms ist {h2} m über dem Boden (Abbildung, maßstäblich; g = 10 m/s²). Beantworte die Fragen.")),
        },
      ],
    });
  }
  // ---------- 2) İki aşamalı dönüşümde verim zinciri (FİZ.10.2.2, FİZ.10.2.3) ----------
  {
    // Dönüşüm zinciri: üstte kaynak → 1. dönüştürücü → 2. dönüştürücü; altta kayıp okları ve kaldırılan yük (h sorulur).
    // o: {k: [tr,en,de] kaynak, d1, d2, yuk: [tr,en,de] yük adı, ciz: (s, f, x, y) yük simgesi}
    const zincir = (o) => (v, f) => {
      const s = f.svg(340, 190), w = 92, g = 22, y = 18, hb = 46, X0 = 10;
      const yuzde = (x) => f.t({ tr: "%" + f.n(x), en: f.n(x) + "%", de: f.n(x) + " %" });
      const kutu = [[o.k, "E = " + f.$("Ein") + " kJ"], [o.d1, "η₁ = " + yuzde(v.e1)], [o.d2, "η₂ = " + yuzde(v.e2)]];
      kutu.forEach(([ad, alt], i) => {
        const x = X0 + i * (w + g);
        s.add(f.rect(x, y, w, hb, i ? "obj" : "thead", 6), f.text(x + w / 2, y + 14, FC(f, ...ad), { cls: "b", size: 12 }), f.text(x + w / 2, y + 32, alt, { size: 12 }));
        if (i) s.add(f.arrow(x - g + 2, y + hb / 2, x - 2, y + hb / 2, "acc", 7));
        if (i) s.add(f.arrow(x + 20, y + hb + 2, x + 4, y + hb + 28, "thin", 6), f.text(x + 2, y + hb + 38, FC(f, "kayıp", "loss", "Verlust"), { cls: "mut", a: "middle", halo: true }));
      });
      const xc = X0 + 2 * (w + g) + w / 2, yz = 176;
      s.add(f.arrow(xc, y + hb + 2, xc, 104, "acc", 7), f.ground(196, 334, yz));
      o.ciz(s, f, xc, yz, v);
      s.add(f.text(14, 150, FC(f, ...o.yuk), { cls: "mut", a: "start" }), f.text(14, 168, "m = " + f.$("m") + " kg", { cls: "mut", a: "start" }));
      return s;
    };
    const ZV = { E1: "Ein * e1 / 100", E2: "E1 * e2 / 100", et: "e1 * e2 / 100", Ek: "Ein - E2", h: "E2 * 1000 / (m * 10)" };
    const zk = (hmin, hmax) => [isInt("10 * E1"), isInt("10 * E2"), isInt("10 * et"), isInt("10 * h"), `h >= ${hmin}`, `h <= ${hmax}`];
    // yükseklik oku (ölçeksiz değil: kaldırma yönünü ve h'yi gösterir; değer sorulduğu için yazılmaz)
    const yukari = (s, f, x, y0, y1) => s.add(f.arrow(x, y0, x, y1, "thin", 6), f.text(x + 6, (y0 + y1) / 2, "h", { cls: "mut", a: "start", halo: true }));
    const D1 = L3("{if:kurgu == 1|güneş panelinin|{if:kurgu == 2|türbinin|{if:kurgu == 3|jeneratörün|{if:kurgu == 4|kasların|şarj cihazı ile akünün}}}}",
      "{if:kurgu == 1|solar panel|{if:kurgu == 2|turbine|{if:kurgu == 3|generator|{if:kurgu == 4|muscles|charger and battery}}}}",
      "{if:kurgu == 1|des Solarmoduls|{if:kurgu == 2|der Turbine|{if:kurgu == 3|des Generators|{if:kurgu == 4|der Muskeln|von Ladegerät und Akku}}}}");

    QB.add({
      id: "yazili-enerji-verim-iki-asamali-donusum", subject: "fizik", topic: "enerji", grade: 9, level: 3,
      aile: "aile103", outcome: "FİZ.10.2.2",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "kJ", answer: "E1", decimals: 1,
          text: L3("Birinci dönüşümün sonunda (" + D1.tr + " çıkışında) elde edilen enerji kaç kJ'dür?", "How much energy, in kJ, is obtained at the end of the first conversion (at the output of the " + D1.en + ")?", "Wie viel Energie in kJ liefert die erste Umwandlung (am Ausgang " + D1.de + ")?"),
          solution: L3("Verim = (yararlı enerji / verilen enerji). E₁ = E · η₁ = {Ein} · {e1} / 100 = {E1} kJ.", "Efficiency = useful energy / input energy. E₁ = E · η₁ = {Ein} · {e1} / 100 = {E1} kJ.", "Wirkungsgrad = Nutzenergie / zugeführte Energie. E₁ = E · η₁ = {Ein} · {e1} / 100 = {E1} kJ.") },
        { kind: "number", points: 2, unit: "kJ", answer: "E2", decimals: 1,
          text: L3("İkinci dönüşümün sonunda yükü kaldırmaya harcanan yararlı enerji kaç kJ'dür?", "How much useful energy, in kJ, is used to lift the load at the end of the second conversion?", "Wie viel Nutzenergie in kJ steht nach der zweiten Umwandlung zum Heben der Last zur Verfügung?"),
          solution: L3("İkinci dönüştürücüye E₁ girer: E₂ = E₁ · η₂ = {E1} · {e2} / 100 = {E2} kJ.", "E₁ enters the second converter: E₂ = E₁ · η₂ = {E1} · {e2} / 100 = {E2} kJ.", "E₁ geht in den zweiten Wandler: E₂ = E₁ · η₂ = {E1} · {e2} / 100 = {E2} kJ.") },
        { kind: "number", points: 1, unit: "%", answer: "et", decimals: 1,
          text: L3("Zincirin toplam verimi yüzde kaçtır?", "What is the overall efficiency of the chain, in percent?", "Wie groß ist der Gesamtwirkungsgrad der Kette in Prozent?"),
          solution: L3("η = E₂ / E = {E2} / {Ein} = %{et}; bu, η₁ · η₂ = {=e1/100:2} · {=e2/100:2} çarpımına eşittir (verimler toplanmaz, çarpılır).", "η = E₂ / E = {E2} / {Ein} = {et}%; this equals η₁ · η₂ = {=e1/100:2} · {=e2/100:2} (efficiencies multiply, they do not add).", "η = E₂ / E = {E2} / {Ein} = {et} %; das ist η₁ · η₂ = {=e1/100:2} · {=e2/100:2} (Wirkungsgrade werden multipliziert, nicht addiert).") },
        { kind: "number", points: 1, unit: "kJ", answer: "Ek", decimals: 1,
          text: L3("Zincirde yararlı işe dönüşmeyen toplam enerji kaç kJ'dür?", "How much energy in total, in kJ, is not converted into useful work in the chain?", "Wie viel Energie in kJ wird in der Kette insgesamt nicht in Nutzarbeit umgewandelt?"),
          solution: L3("Enerji korunur: kayıp = E − E₂ = {Ein} − {E2} = {Ek} kJ (1. aşamada {=Ein-E1:1} kJ, 2. aşamada {=E1-E2:1} kJ).", "Energy is conserved: loss = E − E₂ = {Ein} − {E2} = {Ek} kJ ({=Ein-E1:1} kJ in stage 1, {=E1-E2:1} kJ in stage 2).", "Energie bleibt erhalten: Verlust = E − E₂ = {Ein} − {E2} = {Ek} kJ ({=Ein-E1:1} kJ in Stufe 1, {=E1-E2:1} kJ in Stufe 2).") },
        { kind: "number", points: 2, unit: "m", answer: "h", decimals: 1,
          text: L3("Yararlı enerjinin tamamı {m} kg kütlenin potansiyel enerjisine dönüşürse bu kütle kaç m yükseltilir? (g = 10 m/s²)", "If all the useful energy becomes potential energy of the {m} kg mass, how many metres is this mass raised? (g = 10 m/s²)", "Wenn die gesamte Nutzenergie zu Lageenergie der Masse von {m} kg wird, um wie viele Meter wird diese Masse gehoben? (g = 10 m/s²)"),
          partial: [{ points: 1, text: L3("E₂'yi joule'e çevirip m · g · h'ye eşitler.", "Converts E₂ to joules and sets it equal to m · g · h.", "Rechnet E₂ in Joule um und setzt es gleich m · g · h.") }],
          solution: L3("E₂ = {E2} kJ = {=E2*1000:0} J = m · g · h → h = {=E2*1000:0} / ({m} · 10) = {h} m.", "E₂ = {E2} kJ = {=E2*1000:0} J = m · g · h → h = {=E2*1000:0} / ({m} · 10) = {h} m.", "E₂ = {E2} kJ = {=E2*1000:0} J = m · g · h → h = {=E2*1000:0} / ({m} · 10) = {h} m.") },
        { kind: "text", points: 3,
          text: L3("Zincirdeki enerji dönüşümlerini sırasıyla yazınız. Kaybolan enerji nereye gider? Toplam verimi artırmak için bir öneride bulununuz.", "Write the energy conversions in the chain in order. Where does the lost energy go? Suggest one way to increase the overall efficiency.", "Gib die Energieumwandlungen der Kette der Reihe nach an. Wohin geht die verlorene Energie? Mache einen Vorschlag zur Erhöhung des Gesamtwirkungsgrads."),
          model: L3("{if:kurgu == 1|Işık enerjisi → elektrik enerjisi (panel) → hareket enerjisi (pompa) → suyun potansiyel enerjisi.|{if:kurgu == 2|Rüzgârın kinetik enerjisi → elektrik enerjisi (türbin) → hareket enerjisi (vinç motoru) → yükün potansiyel enerjisi.|{if:kurgu == 3|Yakıtın kimyasal enerjisi → elektrik enerjisi (jeneratör) → hareket enerjisi (asansör motoru) → paletin potansiyel enerjisi.|{if:kurgu == 4|Besinlerin kimyasal enerjisi → kas hareketi (mekanik enerji) → bisikletin hareketi (pedal, zincir) → bisikletli ile bisikletin potansiyel enerjisi.|Elektrik enerjisi → akünün kimyasal enerjisi (şarj) → elektrik → hareket enerjisi (motor, hidrolik) → paletin potansiyel enerjisi.}}}} Kaybolan {Ek} kJ yok olmaz; çoğu ısıya (bir kısmı sese, sürtünmeye) dönüşüp çevreye yayılır. Toplam verim çarpım olduğundan en düşük verimli aşamayı iyileştirmek en etkilidir; örneğin {if:kurgu == 4|zinciri yağlamak, lastik basıncını doğru tutmak|sürtünmeyi azaltmak (yağlama), daha verimli dönüştürücü kullanmak}.",
            "{if:kurgu == 1|Light energy → electrical energy (panel) → kinetic energy (pump) → potential energy of the water.|{if:kurgu == 2|Kinetic energy of the wind → electrical energy (turbine) → kinetic energy (crane motor) → potential energy of the load.|{if:kurgu == 3|Chemical energy of the fuel → electrical energy (generator) → kinetic energy (hoist motor) → potential energy of the pallet.|{if:kurgu == 4|Chemical energy of food → muscle motion (mechanical energy) → motion of the bicycle (pedals, chain) → potential energy of rider and bicycle.|Electrical energy → chemical energy in the battery (charging) → electricity → kinetic energy (motor, hydraulics) → potential energy of the pallet.}}}} The lost {Ek} kJ does not disappear; most of it becomes heat (some sound, friction) and spreads to the surroundings. Because the overall efficiency is a product, improving the least efficient stage helps most, e.g. {if:kurgu == 4|oiling the chain, keeping the tyre pressure right|reducing friction (lubrication), using a more efficient converter}.",
            "{if:kurgu == 1|Lichtenergie → elektrische Energie (Modul) → Bewegungsenergie (Pumpe) → Lageenergie des Wassers.|{if:kurgu == 2|Bewegungsenergie des Windes → elektrische Energie (Turbine) → Bewegungsenergie (Kranmotor) → Lageenergie der Last.|{if:kurgu == 3|Chemische Energie des Kraftstoffs → elektrische Energie (Generator) → Bewegungsenergie (Aufzugsmotor) → Lageenergie der Palette.|{if:kurgu == 4|Chemische Energie der Nahrung → Muskelbewegung (mechanische Energie) → Bewegung des Fahrrads (Pedale, Kette) → Lageenergie von Fahrer und Rad.|Elektrische Energie → chemische Energie im Akku (Laden) → Strom → Bewegungsenergie (Motor, Hydraulik) → Lageenergie der Palette.}}}} Die verlorenen {Ek} kJ verschwinden nicht; sie werden größtenteils zu Wärme (teils Schall, Reibung) und gehen an die Umgebung. Da der Gesamtwirkungsgrad ein Produkt ist, hilft es am meisten, die Stufe mit dem kleinsten Wirkungsgrad zu verbessern, z. B. {if:kurgu == 4|die Kette ölen, den Reifendruck richtig halten|Reibung verringern (Schmierung), einen effizienteren Wandler verwenden}."),
          rubric: [
            { points: 1, text: L3("Dönüşümleri doğru sırayla yazar.", "Writes the conversions in the correct order.", "Gibt die Umwandlungen in der richtigen Reihenfolge an.") },
            { points: 1, text: L3("Kaybın çoğunlukla ısıya dönüştüğünü, enerjinin yok olmadığını belirtir.", "States that the loss mostly becomes heat and energy is not destroyed.", "Gibt an, dass der Verlust größtenteils zu Wärme wird und Energie nicht verschwindet.") },
            { points: 1, text: L3("Verimi artıracak uygun bir öneri yapar.", "Makes a suitable suggestion to raise the efficiency.", "Macht einen geeigneten Vorschlag zur Erhöhung des Wirkungsgrads.") },
          ] },
      ],
      scenarios: [
        { // k1 güneş paneli → pompa → su deposu
          vars: { Ein: { values: [1800, 2700, 3600] }, e1: { values: [15, 18, 20] }, e2: { values: [60, 70, 75, 80] }, m: { values: [1000, 1500, 2000, 2500] }, ...ZV },
          where: zk(5, 40),
          figure: zincir({ k: ["güneş ışığı", "sunlight", "Sonnenlicht"], d1: ["panel", "panel", "Solarmodul"], d2: ["pompa", "pump", "Pumpe"], yuk: ["kaldırılan: su", "lifted: water", "gehoben: Wasser"],
            ciz: (s, f, x, yz) => { s.add(f.vessel(x - 22, yz - 70, 44, 26, 18), f.line(x - 22, yz - 44, x - 26, yz), f.line(x + 22, yz - 44, x + 26, yz), f.rect(x - 60, yz - 14, 22, 14, "liq"), f.polyline([[x - 49, yz - 14], [x - 49, yz - 62], [x - 22, yz - 62]], "thin")); yukari(s, f, x - 74, yz - 6, yz - 64); } }),
          text: X((w) => w("Bir çiftlikte verimi %{e1} olan güneş panellerine bir saatte {Ein} kJ ışık enerjisi geliyor. Panellerin ürettiği elektrik enerjisiyle verimi %{e2} olan bir pompa çalışıyor ve kuyudaki {m} kg suyu yüksekteki bir depoya basıyor (şekil; suyun kinetik enerjisini önemsemeyiniz). Aşağıdaki soruları cevaplayınız.",
            "In one hour the light energy falling on the solar panels of a farm is {Ein} kJ. The panels have an efficiency of {e1}%. The pump running on the electrical energy from the panels has an efficiency of {e2}%; it pumps {m} kg of water from a well up into a high tank (figure; ignore the kinetic energy of the water). Answer the questions.",
            "In einer Stunde fällt auf die Solarmodule eines Bauernhofs Lichtenergie von {Ein} kJ. Die Module haben einen Wirkungsgrad von {e1} %. Die mit ihrem Strom betriebene Pumpe hat einen Wirkungsgrad von {e2} %; sie pumpt {m} kg Wasser aus einem Brunnen in einen hoch gelegenen Tank (Abbildung; kinetische Energie des Wassers vernachlässigen). Beantworte die Fragen.")),
        },
        { // k2 rüzgâr türbini → elektrikli vinç → yük sandığı
          vars: { Ein: { values: [600, 800, 1000, 1200] }, e1: { values: [35, 40, 45] }, e2: { values: [75, 80, 90] }, m: { values: [800, 1000, 1200, 1500] }, ...ZV },
          where: zk(5, 40),
          figure: zincir({ k: ["rüzgâr", "wind", "Wind"], d1: ["türbin", "turbine", "Turbine"], d2: ["vinç motoru", "crane motor", "Kranmotor"], yuk: ["kaldırılan: sandık", "lifted: crate", "gehoben: Kiste"],
            ciz: (s, f, x, yz) => { s.add(f.rect(x + 26, yz - 60, 6, 60), f.line(x - 30, yz - 60, x + 44, yz - 60, "ln thick"), f.line(x - 14, yz - 58, x - 14, yz - 44, "thin"), f.rect(x - 24, yz - 44, 20, 14), f.rect(x - 24, yz - 14, 20, 14, "ghost")); yukari(s, f, x - 52, yz - 4, yz - 40); } }),
          text: X((w) => w("Bir limandaki rüzgâr türbininin kanatlarından bir dakikada geçen havanın kinetik enerjisi {Ein} kJ'dür. Türbin bu enerjinin %{e1} kadarını elektrik enerjisine dönüştürüyor. Bu elektrik enerjisi, verimi %{e2} olan bir vinç motorunda {m} kg kütleli bir yük sandığını sabit süratle yükseltmek için kullanılıyor (şekil). Aşağıdaki soruları cevaplayınız.",
            "In one minute the air passing the blades of a wind turbine in a harbour has {Ein} kJ of kinetic energy. The turbine converts {e1}% of this energy into electrical energy. This electrical energy is used in a crane motor with an efficiency of {e2}% to raise a cargo crate of mass {m} kg at constant speed (figure). Answer the questions.",
            "In einer Minute hat die Luft, die die Rotorblätter einer Windturbine im Hafen durchströmt, {Ein} kJ Bewegungsenergie. Die Turbine wandelt {e1} % davon in elektrische Energie um. Diese wird in einem Kranmotor mit {e2} % Wirkungsgrad genutzt, um eine Frachtkiste der Masse {m} kg mit konstanter Geschwindigkeit zu heben (Abbildung). Beantworte die Fragen.")),
        },
        { // k3 dizel jeneratör → şantiye yük asansörü → tuğla paleti
          vars: { Ein: { values: [2000, 2500, 3000, 4000] }, e1: { values: [30, 35, 40] }, e2: { values: [70, 75, 80] }, m: { values: [800, 1000, 1200] }, ...ZV },
          where: zk(10, 80),
          figure: zincir({ k: ["yakıt", "fuel", "Kraftstoff"], d1: ["jeneratör", "generator", "Generator"], d2: ["asansör", "hoist", "Bauaufzug"], yuk: ["kaldırılan: palet", "lifted: pallet", "gehoben: Palette"],
            ciz: (s, f, x, yz) => { s.add(f.line(x + 12, yz, x + 12, yz - 72), f.line(x + 26, yz, x + 26, yz - 72)); for (let yy = yz - 12; yy > yz - 72; yy -= 14) s.add(f.line(x + 12, yy, x + 26, yy - 12, "thin")); s.add(f.rect(x - 16, yz - 58, 26, 18), f.line(x - 16, yz - 49, x + 10, yz - 49, "thin"), f.rect(x - 16, yz - 18, 26, 18, "ghost")); yukari(s, f, x - 28, yz - 4, yz - 54); } }),
          text: X((w) => w("Bir şantiyede verimi %{e1} olan dizel bir jeneratör, yaktığı yakıtın {Ein} kJ kimyasal enerjisinden elektrik enerjisi üretiyor. Bu elektrikle verimi %{e2} olan bir yük asansörü çalışıyor ve {m} kg kütleli bir tuğla paletini sabit süratle yukarı taşıyor (şekil). Aşağıdaki soruları cevaplayınız.",
            "On a building site a diesel generator with an efficiency of {e1}% produces electrical energy from {Ein} kJ of chemical energy in the fuel it burns. This electricity drives a goods hoist with an efficiency of {e2}%, which carries a pallet of bricks of mass {m} kg upwards at constant speed (figure). Answer the questions.",
            "Auf einer Baustelle erzeugt ein Dieselgenerator mit {e1} % Wirkungsgrad aus {Ein} kJ chemischer Energie des verbrannten Kraftstoffs elektrische Energie. Damit läuft ein Bauaufzug mit {e2} % Wirkungsgrad, der eine Ziegelpalette der Masse {m} kg mit konstanter Geschwindigkeit nach oben bringt (Abbildung). Beantworte die Fragen.")),
        },
        { // k4 insan: besin → kaslar → bisiklet aktarması → yokuş çıkma
          vars: { Ein: { values: [400, 500, 600, 800] }, e1: { values: [20, 22, 25] }, e2: { values: [90, 95] }, m: { values: [70, 75, 80, 90] }, ...ZV },
          where: zk(50, 250),
          figure: zincir({ k: ["besin", "food", "Nahrung"], d1: ["kaslar", "muscles", "Muskeln"], d2: ["bisiklet", "bicycle", "Fahrrad"], yuk: ["yükselen: bisikletli", "raised: cyclist", "gehoben: Radfahrer"],
            ciz: (s, f, x, yz) => { s.add(f.poly([[x - 84, yz], [x + 36, yz - 56], [x + 48, yz - 56], [x + 48, yz]], "ghost"), f.polyline([[x - 84, yz], [x + 36, yz - 56], [x + 48, yz - 56]]), f.simge("bike", x - 56, yz - 22), f.dimV(x + 40, yz - 56, yz, "h", true, true)); } }),
          text: X((w) => w("Bir bisikletli, uzun bir yokuşu çıkarken besinlerinden {Ein} kJ kimyasal enerji harcıyor. Kasları bu enerjinin %{e1} kadarını pedallara aktarılan mekanik enerjiye çeviriyor; pedal ve zincir aktarması da bunun %{e2} kadarını tekerleğe iletiyor. Bisikletli ile bisikletin toplam kütlesi {m} kg'dır (şekil; hava direncini ve hızlanmayı önemsemeyiniz). Aşağıdaki soruları cevaplayınız.",
            "While climbing a long hill a cyclist uses {Ein} kJ of chemical energy from food. The muscles turn {e1}% of this into mechanical energy delivered to the pedals, and the pedal-and-chain drive passes {e2}% of that to the wheel. Cyclist and bicycle together have a mass of {m} kg (figure; ignore air resistance and any change of speed). Answer the questions.",
            "Beim Hinauffahren eines langen Anstiegs verbraucht eine Radfahrerin {Ein} kJ chemische Energie aus der Nahrung. Die Muskeln wandeln {e1} % davon in mechanische Energie an den Pedalen um, und der Antrieb aus Pedalen und Kette leitet {e2} % davon an das Rad weiter. Fahrerin und Rad haben zusammen die Masse {m} kg (Abbildung; Luftwiderstand und Tempoänderung vernachlässigen). Beantworte die Fragen.")),
        },
        { // k5 şebeke → şarj cihazı ve akü → akülü forklift → palet
          vars: { Ein: { values: [30, 40, 50, 60] }, e1: { values: [80, 85, 90] }, e2: { values: [50, 60, 70] }, m: { values: [400, 500, 600, 800] }, ...ZV },
          where: zk(1, 6),
          figure: zincir({ k: ["şebeke", "mains", "Stromnetz"], d1: ["şarj ve akü", "charger, battery", "Ladegerät, Akku"], d2: ["forklift", "forklift", "Gabelstapler"], yuk: ["kaldırılan: palet", "lifted: pallet", "gehoben: Palette"],
            ciz: (s, f, x, yz) => { s.add(f.rect(x - 8, yz - 26, 38, 20, "obj", 3), f.rect(x + 8, yz - 46, 18, 20, "ghost"), f.circle(x, yz - 5, 5), f.circle(x + 24, yz - 5, 5), f.line(x - 12, yz - 4, x - 12, yz - 70, "ln thick"), f.line(x - 36, yz - 52, x - 12, yz - 52), f.rect(x - 38, yz - 66, 24, 14), f.rect(x - 38, yz - 12, 24, 12, "ghost")); yukari(s, f, x - 48, yz - 4, yz - 60); } }),
          text: X((w) => w("Bir depodaki akülü forkliftin aküsü gece şebekeden {Ein} kJ elektrik enerjisi çekerek şarj ediliyor; şarj cihazı ile akü birlikte bu enerjinin %{e1} kadarını sonradan kullanılabilecek biçimde saklıyor. Forkliftin motoru ve hidrolik düzeneği aküden aldığı enerjinin %{e2} kadarını yükü kaldırmaya harcıyor. Kaldırılan palet {m} kg kütlelidir (şekil). Aşağıdaki soruları cevaplayınız.",
            "At night the battery of an electric forklift in a warehouse is charged with {Ein} kJ of electrical energy from the mains; charger and battery together store {e1}% of it for later use. The forklift's motor and hydraulics use {e2}% of the energy taken from the battery to lift the load. The pallet being lifted has a mass of {m} kg (figure). Answer the questions.",
            "Nachts wird der Akku eines Elektro-Gabelstaplers in einem Lager mit {Ein} kJ elektrischer Energie aus dem Netz geladen; Ladegerät und Akku speichern zusammen {e1} % davon nutzbar. Motor und Hydraulik des Staplers nutzen {e2} % der aus dem Akku entnommenen Energie zum Heben der Last. Die gehobene Palette hat die Masse {m} kg (Abbildung). Beantworte die Fragen.")),
        },
      ],
    });
  }

  // ---------- 3) Salınan cisimde enerji dönüşümü ve mekanik enerji kaybı (FİZ.10.2.4) ----------
  {
    // Ölçekli salınım şeması: askı noktası, A (bırakılış), O (en alt), K (h₁ yüksekliği); H ve h₁ ölçüleri.
    // o: {L (m, askı-cisim uzaklığı), cisim: (s, f, ax, ay, bx, by, aci) çizim, ust: (s, f, px, py) askı çizimi, alt: (s, f, px, yO) zemin vb.}
    const sal = (o) => (v, f) => {
      const s = f.svg(340, 190), L = o.L, Lp = 136, k = Lp / L, px = 124, py = 20;
      const th = Math.acos(1 - v.H / L), tk = Math.acos(1 - v.h1 / L);
      const P = (t) => [px + Lp * Math.sin(t), py + Lp * Math.cos(t)];
      const [ax, ay] = P(th), [kx, ky] = P(tk), [ox, oy] = P(0);
      const yay = []; for (let i = -6; i <= 40; i++) yay.push(P((th * 1.08 * i) / 40));
      if (o.alt) o.alt(s, f, px, oy, k);
      s.add(f.polyline(yay, "dash"), f.line(px, py, ox, oy + 8, "dash"));
      if (o.ust) o.ust(s, f, px, py);
      s.add(f.line(px, py, ax, ay));
      o.cisim(s, f, ax, ay, (th * 180) / Math.PI);
      s.add(f.dot(px, py, 2.5));
      const xd = ax + 24;
      s.add(f.dashed(ox + 8, oy, xd + 5, oy), f.dashed(ax + 10, ay, xd + 5, ay), f.dimV(xd, ay, oy, "H = " + f.$("H") + " m", false, true));
      s.add(f.dashed(84, ky, kx - 5, ky), f.dashed(84, oy, ox - 8, oy), f.dimV(90, ky, oy, "h₁ = " + f.$("h1") + " m", true, true));
      s.add(f.dot(kx, ky, 3), f.text(kx + 9, ky + 13, "K", { cls: "b", halo: true }), f.dot(ox, oy, 2.5), f.text(ox + 11, oy + 13, "O", { cls: "b", halo: true }), f.text(ax + 15, ay - 17, "A", { cls: "b", halo: true }));
      return s;
    };
    const top = (r) => (s, f, x, y) => s.add(f.circle(x, y, r, "obj"));
    const SV = { v0: "sqrt(20 * H)", vK: "sqrt(20 * (H - h1))", Q: "m * 10 * (H - H2)", yz: "100 * (H - H2) / H" };
    const sk = [isInt("10 * v0"), isInt("10 * vK"), "h1 < H", "H2 < H", "H2 > 0", isInt("10 * yz"), isInt("100 * Q")];

    QB.add({
      id: "yazili-enerji-salinim-mekanik-kayip", subject: "fizik", topic: "enerji", grade: 9, level: 3,
      aile: "aile103", outcome: "FİZ.10.2.4",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "m/s", answer: "v0", decimals: 1,
          text: L3("İlk inişte cismin en alt noktadaki (O) sürati kaç m/s'dir?", "On the first descent, what is the speed of the body at the lowest point (O), in m/s?", "Wie groß ist beim ersten Herabschwingen das Tempo im tiefsten Punkt (O) in m/s?"),
          solution: L3("A'da durgun: E<sub>mek</sub> = m · g · H. O'da yalnız kinetik enerji vardır: m · g · H = ½ · m · v² → v = √(2 · g · H) = √(2 · 10 · {H}) = √{=20*H:2} = {v0} m/s (kütle sadeleşir).",
            "At rest at A: E<sub>mech</sub> = m · g · H. At O there is only kinetic energy: m · g · H = ½ · m · v² → v = √(2 · g · H) = √(2 · 10 · {H}) = √{=20*H:2} = {v0} m/s (the mass cancels).",
            "In A in Ruhe: E<sub>mech</sub> = m · g · H. In O gibt es nur Bewegungsenergie: m · g · H = ½ · m · v² → v = √(2 · g · H) = √(2 · 10 · {H}) = √{=20*H:2} = {v0} m/s (die Masse kürzt sich).") },
        { kind: "number", points: 2, unit: "m/s", answer: "vK", decimals: 1,
          text: L3("İlk inişte cisim, en alt noktadan {h1} m yükseklikteki K noktasından geçerken sürati kaç m/s'dir?", "On the first descent, what is the speed of the body as it passes K, {h1} m above the lowest point, in m/s?", "Wie groß ist beim ersten Herabschwingen das Tempo in K, {h1} m über dem tiefsten Punkt, in m/s?"),
          solution: L3("m · g · H = m · g · h₁ + ½ · m · v² → v = √(2 · g · (H − h₁)) = √(2 · 10 · {=H-h1:2}) = √{=20*(H-h1):2} = {vK} m/s.",
            "m · g · H = m · g · h₁ + ½ · m · v² → v = √(2 · g · (H − h₁)) = √(2 · 10 · {=H-h1:2}) = √{=20*(H-h1):2} = {vK} m/s.",
            "m · g · H = m · g · h₁ + ½ · m · v² → v = √(2 · g · (H − h₁)) = √(2 · 10 · {=H-h1:2}) = √{=20*(H-h1):2} = {vK} m/s.") },
        { kind: "number", points: 2, unit: "J", answer: "Q", decimals: 2,
          text: L3("Cisim en çok {H2} m yüksekliğe çıkabildiği anda, başlangıçtan beri kaybolan mekanik enerji kaç J'dür?", "By the time the body can rise only to {H2} m, how much mechanical energy has been lost since the start, in J?", "Wie viel mechanische Energie ist seit dem Start verloren gegangen, wenn der Körper nur noch {H2} m hoch steigt, in J?"),
          partial: [{ points: 1, text: L3("Dönüş noktalarında enerjinin yalnız potansiyel olduğunu kullanır.", "Uses that at the turning points the energy is purely potential.", "Nutzt, dass die Energie in den Umkehrpunkten nur Lageenergie ist.") }],
          solution: L3("En yüksek noktada sürat sıfırdır, mekanik enerji yalnız potansiyeldir: kayıp = m · g · (H − H₂) = {m} · 10 · ({H} − {H2}) = {Q} J.", "At the highest point the speed is zero, so the mechanical energy is purely potential: loss = m · g · (H − H₂) = {m} · 10 · ({H} − {H2}) = {Q} J.", "Im höchsten Punkt ist das Tempo null, die mechanische Energie ist reine Lageenergie: Verlust = m · g · (H − H₂) = {m} · 10 · ({H} − {H2}) = {Q} J.") },
        { kind: "number", points: 1, unit: "%", answer: "yz", decimals: 1,
          text: L3("Kaybolan enerji, başlangıçtaki mekanik enerjinin yüzde kaçıdır?", "What percentage of the initial mechanical energy has been lost?", "Wie viel Prozent der anfänglichen mechanischen Energie sind verloren?"),
          solution: L3("Başlangıç enerjisi m · g · H = {=m*10*H:2} J; oran = {Q} / {=m*10*H:2} · 100 = (H − H₂) / H · 100 = %{yz}.", "Initial energy m · g · H = {=m*10*H:2} J; ratio = {Q} / {=m*10*H:2} · 100 = (H − H₂) / H · 100 = {yz}%.", "Anfangsenergie m · g · H = {=m*10*H:2} J; Anteil = {Q} / {=m*10*H:2} · 100 = (H − H₂) / H · 100 = {yz} %.") },
        { kind: "text", points: 3,
          text: L3("A'dan O'ya ve O'dan karşı taraftaki en yüksek noktaya giderken enerji dönüşümlerini açıklayınız. Kaybolan enerji nereye gider? Salınımın yüksekliğini korumak için ne yapılmalıdır?", "Explain the energy conversions from A to O and from O to the highest point on the other side. Where does the lost energy go? What must be done to keep the height of the swing constant?", "Erkläre die Energieumwandlungen von A nach O und von O zum höchsten Punkt auf der anderen Seite. Wohin geht die verlorene Energie? Was muss man tun, damit die Schwinghöhe gleich bleibt?"),
          model: L3("A'dan O'ya inerken potansiyel enerji kinetik enerjiye dönüşür; O'da sürat en büyüktür. O'dan yukarı çıkarken kinetik enerji yeniden potansiyel enerjiye dönüşür, en yüksek noktada sürat sıfırdır. Hava direnci ve askı noktasındaki sürtünme her salınımda mekanik enerjinin bir kısmını ısıya (ve sese) dönüştürür; {Q} J bu yolla çevreye geçmiştir, bu yüzden yükseklik azalır. Yüksekliği korumak için her salınımda kaybolan enerji kadar enerji dışarıdan verilmelidir ({if:kurgu == 1|salıncağı uygun anda itmek|{if:kurgu == 5|torbaya uygun anda vurmak|cisme uygun anda küçük itmeler yapmak}}).",
            "From A to O potential energy turns into kinetic energy; the speed is greatest at O. Rising from O, the kinetic energy turns back into potential energy, and at the highest point the speed is zero. Air resistance and friction at the pivot turn part of the mechanical energy into heat (and sound) on every swing; {Q} J has gone to the surroundings this way, so the height decreases. To keep the height, energy equal to the loss must be supplied from outside on every swing ({if:kurgu == 1|pushing the swing at the right moment|{if:kurgu == 5|hitting the bag at the right moment|giving the body small pushes at the right moment}}).",
            "Von A nach O wird Lageenergie zu Bewegungsenergie; in O ist das Tempo am größten. Beim Aufsteigen von O wird die Bewegungsenergie wieder zu Lageenergie, im höchsten Punkt ist das Tempo null. Luftwiderstand und Reibung im Aufhängepunkt wandeln bei jeder Schwingung einen Teil der mechanischen Energie in Wärme (und Schall) um; {Q} J sind so an die Umgebung gegangen, daher nimmt die Höhe ab. Um die Höhe zu halten, muss bei jeder Schwingung so viel Energie von außen zugeführt werden, wie verloren geht ({if:kurgu == 1|die Schaukel im richtigen Moment anstoßen|{if:kurgu == 5|im richtigen Moment auf den Sack schlagen|dem Körper im richtigen Moment kleine Stöße geben}})."),
          rubric: [
            { points: 1, text: L3("İnişte potansiyelin kinetiğe, çıkışta kinetiğin potansiyele dönüştüğünü belirtir.", "States potential → kinetic on the way down and kinetic → potential on the way up.", "Nennt Lage- → Bewegungsenergie beim Abstieg und umgekehrt beim Aufstieg.") },
            { points: 1, text: L3("Kaybın sürtünme/hava direnciyle ısıya dönüştüğünü söyler.", "Says the loss becomes heat through friction/air resistance.", "Sagt, dass der Verlust durch Reibung/Luftwiderstand zu Wärme wird.") },
            { points: 1, text: L3("Dışarıdan, kayıp kadar enerji verilmesi gerektiğini açıklar.", "Explains that energy equal to the loss must be supplied from outside.", "Erklärt, dass Energie in Höhe des Verlusts von außen zugeführt werden muss.") },
          ] },
      ],
      scenarios: [
        { // k1 bahçe salıncağı
          vars: { m: { values: [20, 25, 30, 35] }, H: { values: [0.8, 1.25] }, h1: { values: [0.35, 0.45, 0.8] }, H2: { values: [0.5, 0.6, 0.7, 1] }, ...SV },
          where: sk,
          figure: sal({ L: 3,
            ust: (s, f, px, py) => s.add(f.line(px - 120, py, px + 24, py, "ln thick"), f.line(px - 116, py - 3, px - 116, py + 160, "ln thick"), f.line(px - 116, py + 34, px - 82, py, "thin")),
            alt: (s, f, px, oy) => s.add(f.ground(20, 330, oy + 24)),
            cisim: (s, f, x, y, d) => s.add(`<g transform="rotate(${-d} ${x} ${y})">` + f.rect(x - 14, y, 28, 5, "obj", 2) + f.circle(x, y - 9, 8, "obj") + "</g>") }),
          text: X((w) => w("Bir çocuk bahçedeki salıncakta oturuyor; çocuk ile oturağın toplam kütlesi {m} kg, halatların boyu 3 m'dir. Arkadaşı salıncağı en alt noktadan (O) {H} m yükseğe, A noktasına kadar çekip ilk hızsız bırakıyor (şekil). İlk inişte sürtünme ve hava direnci önemsenmeyecek kadar küçüktür; ancak çocuk hiç itilmezse birkaç salınım sonra salıncak en çok {H2} m yükseğe çıkabiliyor. (g = 10 m/s²; çocuğu ve oturağı tek bir cisim gibi düşününüz.)",
            "A child sits on a garden swing; the child and seat together have a mass of {m} kg and the ropes are 3 m long. A friend pulls the swing back to point A, {H} m above the lowest point (O), and releases it from rest (figure). On the first descent friction and air resistance are negligible; but if nobody pushes, after several swings the swing rises only to {H2} m. (g = 10 m/s²; treat the child and seat as a single body.)",
            "Ein Kind sitzt auf einer Gartenschaukel; Kind und Sitz haben zusammen eine Masse von {m} kg, die Seile sind 3 m lang. Ein Freund zieht die Schaukel bis zum Punkt A, {H} m über dem tiefsten Punkt (O), und lässt sie aus der Ruhe los (Abbildung). Beim ersten Herabschwingen sind Reibung und Luftwiderstand vernachlässigbar; stößt aber niemand an, steigt die Schaukel nach einigen Schwingungen nur noch {H2} m hoch. (g = 10 m/s²; Kind und Sitz als einen Körper betrachten.)")),
        },
        { // k2 yıkım güllesi
          vars: { m: { values: [600, 800, 1000] }, H: { values: [1.8, 3.2] }, h1: { values: [0.55, 0.75, 1, 1.4] }, H2: { values: [1.35, 1.62, 2.4, 2.56, 2.8] }, ...SV },
          where: sk,
          figure: sal({ L: 8,
            ust: (s, f, px, py) => s.add(f.line(px - 120, py + 62, px, py, "ln thick"), f.line(px - 120, py + 70, px + 2, py + 6, "thin")),
            alt: (s, f, px, oy) => s.add(f.ground(20, 330, oy + 24)),
            cisim: top(11) }),
          text: X((w) => w("Bir yıkım işinde vincin bomunun ucuna 8 m uzunluğundaki zincirle {m} kg kütleli bir çelik gülle asılmıştır. Gülle, en alt noktasından (O) {H} m yükseğe, A noktasına çekilip ilk hızsız bırakılıyor (şekil). İlk inişte hava direnci ve sürtünme önemsenmeyecek kadar küçüktür; gülle duvara çarpmadan serbestçe salınırsa birkaç salınım sonra en çok {H2} m yükseğe çıkabiliyor. (g = 10 m/s²; gülleyi noktasal cisim gibi düşününüz.)",
            "On a demolition site a {m} kg steel wrecking ball hangs from the tip of a crane boom on an 8 m chain. The ball is pulled back to point A, {H} m above its lowest point (O), and released from rest (figure). On the first descent air resistance and friction are negligible; if the ball swings freely without hitting the wall, after several swings it rises only to {H2} m. (g = 10 m/s²; treat the ball as a point mass.)",
            "Auf einer Abrissbaustelle hängt eine Abrissbirne aus Stahl ({m} kg) an einer 8 m langen Kette an der Auslegerspitze eines Krans. Die Kugel wird bis zum Punkt A, {H} m über ihrem tiefsten Punkt (O), gezogen und aus der Ruhe losgelassen (Abbildung). Beim ersten Herabschwingen sind Luftwiderstand und Reibung vernachlässigbar; schwingt die Kugel frei, ohne die Wand zu treffen, steigt sie nach einigen Schwingungen nur noch {H2} m hoch. (g = 10 m/s²; Kugel als Massenpunkt betrachten.)")),
        },
        { // k3 dere üstünde ip salıncağı
          vars: { m: { values: [50, 55, 60, 65, 70] }, H: { values: [1.8, 2.45] }, h1: { values: [0.55, 1, 1.2, 1.65] }, H2: { values: [1.35, 1.47, 1.62, 1.96] }, ...SV },
          where: sk,
          figure: sal({ L: 6,
            ust: (s, f, px, py) => s.add(f.polyline([[18, py + 26], [70, py + 8], [px + 40, py - 4]], "ln thick"), f.line(18, py + 26, 18, py + 152, "ln thick")),
            alt: (s, f, px, oy) => s.add(f.rect(40, oy + 16, 290, 10, "liq"), f.ground(4, 40, oy + 16)),
            cisim: top(9) }),
          text: X((w) => w("Bir dere kenarındaki ağacın dalına 6 m uzunluğunda bir ip bağlanmıştır. {m} kg kütleli bir genç ipe tutunup en alt noktadan (O) {H} m yüksekteki A noktasından ilk hızsız bırakıyor ve suya değmeden salınıyor (şekil). İlk inişte hava direnci ve dalın sürtünmesi önemsenmeyecek kadar küçüktür; genç hiç güç uygulamazsa birkaç salınım sonra en çok {H2} m yükseğe çıkabiliyor. (g = 10 m/s²; genci noktasal cisim gibi düşününüz.)",
            "A 6 m rope is tied to a branch of a tree beside a stream. A young person of mass {m} kg holds the rope, lets go from rest at point A, {H} m above the lowest point (O), and swings without touching the water (figure). On the first descent air resistance and friction at the branch are negligible; if the person does nothing, after several swings they rise only to {H2} m. (g = 10 m/s²; treat the person as a point mass.)",
            "An einem Ast eines Baumes am Bach ist ein 6 m langes Seil befestigt. Ein Jugendlicher mit der Masse {m} kg hält sich am Seil fest, startet aus der Ruhe im Punkt A, {H} m über dem tiefsten Punkt (O), und schwingt, ohne das Wasser zu berühren (Abbildung). Beim ersten Herabschwingen sind Luftwiderstand und Reibung am Ast vernachlässigbar; tut der Jugendliche nichts, steigt er nach einigen Schwingungen nur noch {H2} m hoch. (g = 10 m/s²; den Jugendlichen als Massenpunkt betrachten.)")),
        },
        { // k4 laboratuvar sarkacı
          vars: { m: { values: [0.2, 0.25, 0.4, 0.5] }, H: { values: [0.45, 0.8] }, h1: { values: [0.25, 0.35, 0.6] }, H2: { values: [0.36, 0.405, 0.64, 0.72] }, ...SV },
          where: sk,
          figure: sal({ L: 1.6,
            ust: (s, f, px, py) => s.add(f.line(px - 118, py, px + 6, py, "ln thick"), f.line(px - 112, py - 4, px - 112, py + 152, "ln thick")),
            alt: (s, f, px, oy) => s.add(f.rect(px - 122, oy + 8, 40, 8, "obj", 2), f.line(20, oy + 16, 330, oy + 16)),
            cisim: top(8) }),
          text: X((w) => w("Laboratuvarda bir destek çubuğuna 1,6 m uzunluğundaki iple {m} kg kütleli metal bir küre asılmıştır. Küre, en alt noktasından (O) {H} m yüksekteki A noktasına çekilip ilk hızsız bırakılıyor (şekil). İlk inişte hava direnci önemsenmeyecek kadar küçüktür; sarkaç kendi hâline bırakıldığında birkaç dakika sonra en çok {H2} m yükseğe çıkabiliyor. (g = 10 m/s²; küreyi noktasal cisim gibi düşününüz.)",
            "In the laboratory a {m} kg metal sphere hangs from a support rod on a 1.6 m string. The sphere is pulled to point A, {H} m above its lowest point (O), and released from rest (figure). On the first descent air resistance is negligible; left to itself, after a few minutes the pendulum rises only to {H2} m. (g = 10 m/s²; treat the sphere as a point mass.)",
            "Im Labor hängt eine Metallkugel ({m} kg) an einem 1,6 m langen Faden an einer Stativstange. Die Kugel wird bis zum Punkt A, {H} m über ihrem tiefsten Punkt (O), ausgelenkt und aus der Ruhe losgelassen (Abbildung). Beim ersten Herabschwingen ist der Luftwiderstand vernachlässigbar; sich selbst überlassen, steigt das Pendel nach einigen Minuten nur noch {H2} m hoch. (g = 10 m/s²; Kugel als Massenpunkt betrachten.)")),
        },
        { // k5 boks kum torbası
          vars: { m: { values: [30, 35, 40, 45] }, H: { values: [0.45, 0.8] }, h1: { values: [0.25, 0.35] }, H2: { values: [0.36, 0.405, 0.64, 0.72] }, ...SV },
          where: sk,
          figure: sal({ L: 1.5,
            ust: (s, f, px, py) => s.add(f.tavan(px - 50, px + 50, py)),
            alt: (s, f, px, oy) => s.add(f.ground(20, 330, oy + 26)),
            cisim: (s, f, x, y, d) => s.add(`<g transform="rotate(${-d} ${x} ${y})">` + f.rect(x - 9, y - 18, 18, 36, "obj", 5) + "</g>") }),
          text: X((w) => w("Bir spor salonunda tavana asılı {m} kg kütleli bir kum torbasının asılma noktası ile kütle merkezi arasındaki uzaklık 1,5 m'dir. Antrenör torbayı, kütle merkezi en alt konumundan (O) {H} m yükselecek biçimde A konumuna çekip ilk hızsız bırakıyor (şekil). İlk inişte hava direnci ve zincirdeki sürtünme önemsenmeyecek kadar küçüktür; torbaya hiç vurulmazsa birkaç salınım sonra kütle merkezi en çok {H2} m yükseğe çıkabiliyor. (g = 10 m/s²; yükseklikleri kütle merkezine göre alınız.)",
            "In a gym a {m} kg punching bag hangs from the ceiling; its centre of mass is 1.5 m from the suspension point. The coach pulls the bag to position A, so that its centre of mass is {H} m above its lowest position (O), and releases it from rest (figure). On the first descent air resistance and friction in the chain are negligible; if nobody hits the bag, after several swings its centre of mass rises only to {H2} m. (g = 10 m/s²; take all heights at the centre of mass.)",
            "In einer Sporthalle hängt ein Boxsack ({m} kg) an der Decke; sein Schwerpunkt ist 1,5 m vom Aufhängepunkt entfernt. Der Trainer zieht den Sack in die Lage A, sodass der Schwerpunkt {H} m über seiner tiefsten Lage (O) liegt, und lässt ihn aus der Ruhe los (Abbildung). Beim ersten Herabschwingen sind Luftwiderstand und Reibung in der Kette vernachlässigbar; schlägt niemand auf den Sack, steigt sein Schwerpunkt nach einigen Schwingungen nur noch {H2} m hoch. (g = 10 m/s²; alle Höhen auf den Schwerpunkt beziehen.)")),
        },
      ],
    });
  }

  // ---------- 4) Yatay yolda iş–kinetik enerji teoremi ve kuvvet kalkınca duruş yolu (FİZ.10.2.2) ----------
  {
    // Yatay sahne: 1. konumda cisim (v₀, F, f okları), d kadar ötede 2. konumda hayalet cisim (v = ?); d ölçüsü zeminin altında.
    // o: {ciz: (s, f, x, yz, cls) cisim, zemin: (s, f, yz) yüzey, ip: true ise F oku cismin önündeki ipten çekilir}
    const yol = (o) => (v, f) => {
      const s = f.svg(340, 150), yz = 100, x1 = 130, x2 = 290, ileri = v.sF > 0, w = o.w || 24;
      o.zemin(s, f, yz);
      o.ciz(s, f, x2, yz, "ghost");
      o.ciz(s, f, x1, yz, "obj");
      s.add(f.arrow(x1 - 14, yz - 56, x1 + 30, yz - 56, "thin", 6), f.text(x1 + 8, yz - 66, "v₀ = " + f.$("v0") + " m/s", { cls: "mut", halo: true }));
      s.add(f.arrow(x2 - 14, yz - 56, x2 + 20, yz - 56, "thin", 6), f.text(x2 + 3, yz - 66, "v = ?", { cls: "mut", halo: true }));
      if (ileri) s.add(f.arrow(x1 + w, yz - 24, x1 + w + 50, yz - 24, "ln", 8), f.text(x1 + w + 32, yz - 33, "F = " + f.$("F") + " N", { cls: "b", halo: true }));
      else s.add(f.arrow(x1 - w, yz - 30, x1 - w - 50, yz - 30, "ln", 8), f.text(x1 - w - 26, yz - 39, "F = " + f.$("F") + " N", { cls: "b", halo: true }));
      s.add(f.arrow(x1 - w - 2, yz - 6, x1 - w - 56, yz - 6, "thin", 6), f.text(x1 - w - 30, yz - 13, "f = " + f.$("f") + " N", { cls: "mut", halo: true }));
      s.add(f.line(x1, yz + 4, x1, yz + 32, "dash"), f.line(x2, yz + 4, x2, yz + 32, "dash"), f.dimH(x1, x2, yz + 28, "d = " + f.$("d") + " m", true, true));
      return s;
    };
    const IV = { WF: "sF * F * d", Wf: "-f * d", Wn: "(sF * F - f) * d", v: "sqrt(v0 * v0 + 2 * (sF * F - f) * d / m)", s2: "m * (v0 * v0 + 2 * (sF * F - f) * d / m) / (2 * f)" };
    const ik = (smax) => [isInt("10 * v"), isInt("10 * s2"), isInt("100 * WF"), isInt("100 * Wf"), "v > 0.4", "abs(Wn) > 0.001", `s2 <= ${smax}`];
    QB.add({
      id: "yazili-enerji-is-kinetik-teorem-yatay", subject: "fizik", topic: "enerji", grade: 9, level: 2,
      aile: "aile103", outcome: "FİZ.10.2.2",
      type: "yazili",
      parts: [
        { kind: "number", points: 1, unit: "J", answer: "WF", decimals: 2,
          text: L3("d yolu boyunca F kuvvetinin yaptığı iş kaç J'dür? (İşaretiyle yazınız.)", "How much work, in J, does the force F do over the distance d? (Give the sign.)", "Wie viel Arbeit in J verrichtet die Kraft F längs der Strecke d? (Mit Vorzeichen.)"),
          solution: L3("{if:sF > 0|F, hareket yönündedir: W<sub>F</sub> = F · d = {F} · {d} = {WF} J (pozitif).|F, hareket yönüne terstir: W<sub>F</sub> = −F · d = −{F} · {d} = {WF} J (negatif).}",
            "{if:sF > 0|F points along the motion: W<sub>F</sub> = F · d = {F} · {d} = {WF} J (positive).|F points against the motion: W<sub>F</sub> = −F · d = −{F} · {d} = {WF} J (negative).}",
            "{if:sF > 0|F zeigt in Bewegungsrichtung: W<sub>F</sub> = F · d = {F} · {d} = {WF} J (positiv).|F zeigt gegen die Bewegung: W<sub>F</sub> = −F · d = −{F} · {d} = {WF} J (negativ).}") },
        { kind: "number", points: 1, unit: "J", answer: "Wf", decimals: 2,
          text: L3("Aynı yolda sürtünme (direnç) kuvvetinin yaptığı iş kaç J'dür? (İşaretiyle yazınız.)", "How much work, in J, does the friction (resistive) force do over the same distance? (Give the sign.)", "Wie viel Arbeit in J verrichtet die Reibungs- (Widerstands-)kraft auf derselben Strecke? (Mit Vorzeichen.)"),
          solution: L3("Sürtünme her zaman harekete terstir: W<sub>f</sub> = −f · d = −{f} · {d} = {Wf} J.", "Friction always opposes the motion: W<sub>f</sub> = −f · d = −{f} · {d} = {Wf} J.", "Reibung wirkt immer gegen die Bewegung: W<sub>f</sub> = −f · d = −{f} · {d} = {Wf} J.") },
        { kind: "number", points: 2, unit: "J", answer: "Wn", decimals: 2,
          text: L3("Cismin kinetik enerjisindeki değişim kaç J'dür?", "What is the change in the kinetic energy of the body, in J?", "Wie groß ist die Änderung der Bewegungsenergie des Körpers in J?"),
          solution: L3("İş–kinetik enerji teoremi: ΔE<sub>k</sub> = W<sub>net</sub> = W<sub>F</sub> + W<sub>f</sub> = {WF} + ({Wf}) = {Wn} J{if:Wn < 0| (kinetik enerji azalır)|}. (Ağırlık ve yolun tepki kuvveti harekete dik olduğundan iş yapmaz.)",
            "Work–energy theorem: ΔE<sub>k</sub> = W<sub>net</sub> = W<sub>F</sub> + W<sub>f</sub> = {WF} + ({Wf}) = {Wn} J{if:Wn < 0| (the kinetic energy decreases)|}. (Weight and normal force are perpendicular to the motion and do no work.)",
            "Arbeitssatz: ΔE<sub>k</sub> = W<sub>netto</sub> = W<sub>F</sub> + W<sub>f</sub> = {WF} + ({Wf}) = {Wn} J{if:Wn < 0| (die Bewegungsenergie nimmt ab)|}. (Gewichts- und Normalkraft stehen senkrecht zur Bewegung und verrichten keine Arbeit.)") },
        { kind: "number", points: 2, unit: "m/s", answer: "v", decimals: 1,
          text: L3("d yolunun sonunda cismin sürati kaç m/s'dir?", "What is the speed of the body at the end of the distance d, in m/s?", "Wie groß ist das Tempo des Körpers am Ende der Strecke d in m/s?"),
          partial: [{ points: 1, text: L3("½ · m · v² = ½ · m · v₀² + W<sub>net</sub> eşitliğini kurar.", "Sets up ½ · m · v² = ½ · m · v₀² + W<sub>net</sub>.", "Stellt ½ · m · v² = ½ · m · v₀² + W<sub>netto</sub> auf.") }],
          solution: L3("Başta E<sub>k</sub> = ½ · {m} · {v0}² = {=m*v0*v0/2:3} J. Sonda E<sub>k</sub> = {=m*v0*v0/2:3} + ({Wn}) = {=m*v*v/2:3} J = ½ · {m} · v² → v = {v} m/s.",
            "Initially E<sub>k</sub> = ½ · {m} · {v0}² = {=m*v0*v0/2:3} J. At the end E<sub>k</sub> = {=m*v0*v0/2:3} + ({Wn}) = {=m*v*v/2:3} J = ½ · {m} · v² → v = {v} m/s.",
            "Anfangs E<sub>k</sub> = ½ · {m} · {v0}² = {=m*v0*v0/2:3} J. Am Ende E<sub>k</sub> = {=m*v0*v0/2:3} + ({Wn}) = {=m*v*v/2:3} J = ½ · {m} · v² → v = {v} m/s.") },
        { kind: "number", points: 2, unit: "m", answer: "s2", decimals: 1,
          text: L3("d yolunun sonunda F kuvveti ortadan kalkarsa cisim, aynı sürtünme kuvvetinin etkisiyle duruncaya kadar kaç m daha yol alır?", "If the force F stops acting at the end of d, how many more metres does the body travel before the same friction force stops it?", "Wenn die Kraft F am Ende von d wegfällt, wie viele Meter legt der Körper noch zurück, bis ihn dieselbe Reibungskraft anhält?"),
          solution: L3("Kalan kinetik enerjinin tamamını sürtünme alır: f · s = ½ · m · v² → s = {=m*v*v/2:3} / {f} = {s2} m.", "Friction removes all the remaining kinetic energy: f · s = ½ · m · v² → s = {=m*v*v/2:3} / {f} = {s2} m.", "Die Reibung nimmt die gesamte restliche Bewegungsenergie auf: f · s = ½ · m · v² → s = {=m*v*v/2:3} / {f} = {s2} m.") },
        { kind: "text", points: 2,
          text: L3("1. ve 2. maddelerde bulduğunuz işlerin işaretleri ne anlama gelir? Sürtünmeye karşı harcanan enerji nereye gider?", "What do the signs of the works you found in items 1 and 2 mean? Where does the energy spent against friction go?", "Was bedeuten die Vorzeichen der Arbeiten aus den Punkten 1 und 2? Wohin geht die gegen die Reibung aufgewandte Energie?"),
          model: L3("{if:sF > 0|F'nin işi pozitiftir: F cisme enerji aktarır.|F'nin işi negatiftir: F cisimden enerji alır, onu yavaşlatır.} Sürtünmenin işi negatiftir: sürtünme cismin kinetik enerjisini azaltır. Sürtünmeye karşı harcanan {=f*d:2} J yok olmaz; temas eden yüzeylerde{if:kurgu == 2| ve suda| ve havada} ısıya (bir kısmı sese) dönüşerek çevreye geçer.",
            "{if:sF > 0|The work of F is positive: F transfers energy to the body.|The work of F is negative: F takes energy from the body and slows it down.} The work of friction is negative: friction reduces the kinetic energy of the body. The {=f*d:2} J spent against friction is not destroyed; it becomes heat (partly sound) at the surfaces in contact{if:kurgu == 2| and in the water| and in the air} and passes to the surroundings.",
            "{if:sF > 0|Die Arbeit von F ist positiv: F überträgt Energie auf den Körper.|Die Arbeit von F ist negativ: F entzieht dem Körper Energie und bremst ihn.} Die Arbeit der Reibung ist negativ: Die Reibung verringert die Bewegungsenergie des Körpers. Die gegen die Reibung aufgewandten {=f*d:2} J verschwinden nicht; sie werden an den berührenden Flächen{if:kurgu == 2| und im Wasser| und in der Luft} zu Wärme (teils Schall) und gehen an die Umgebung."),
          rubric: [
            { points: 1, text: L3("Pozitif işin enerji aktardığını, negatif işin enerji aldığını açıklar.", "Explains that positive work transfers energy to the body and negative work takes it away.", "Erklärt, dass positive Arbeit Energie zuführt und negative Arbeit Energie entzieht.") },
            { points: 1, text: L3("Sürtünmeye harcanan enerjinin ısıya dönüştüğünü belirtir.", "States that the energy spent against friction becomes heat.", "Gibt an, dass die gegen die Reibung aufgewandte Energie zu Wärme wird.") },
          ] },
      ],
      scenarios: [
        { // k1 market arabası
          vars: { sF: { values: [1] }, m: { values: [20, 25, 30, 40] }, v0: { values: [0.5, 1, 1.5] }, F: { values: [30, 40, 50, 60] }, f: { values: [10, 15, 20] }, d: { values: [2, 3, 4, 5] }, ...IV },
          where: ik(20),
          figure: yol({ zemin: (s, f, yz) => s.add(f.ground(16, 330, yz)),
            ciz: (s, f, x, yz, c) => s.add(f.poly([[x - 22, yz - 36], [x + 22, yz - 36], [x + 16, yz - 12], [x - 16, yz - 12]], c), f.line(x - 22, yz - 36, x - 30, yz - 42, "thin"), f.circle(x - 11, yz - 5, 4.5, c), f.circle(x + 11, yz - 5, 4.5, c)) }),
          text: X((w) => w("Bir markette ürünlerle dolu bir market arabasının toplam kütlesi {m} kg'dır. Araba düz zeminde {v0} m/s süratle giderken müşteri onu yatay ve hareket yönünde {F} N'luk kuvvetle {d} m boyunca itiyor. Bu sırada tekerleklere etki eden toplam sürtünme kuvveti {f} N'dur (şekil; F ve f sabittir). Aşağıdaki soruları cevaplayınız.",
            "In a supermarket a trolley full of goods has a total mass of {m} kg. While it moves on the level floor at {v0} m/s, a customer pushes it horizontally in the direction of motion with a force of {F} N over {d} m. Meanwhile the total friction force on the wheels is {f} N (figure; F and f are constant). Answer the questions.",
            "In einem Supermarkt hat ein voll beladener Einkaufswagen die Gesamtmasse {m} kg. Während er auf dem ebenen Boden mit {v0} m/s rollt, schiebt ihn eine Kundin waagerecht in Bewegungsrichtung mit {F} N über {d} m. Dabei wirkt auf die Räder insgesamt eine Reibungskraft von {f} N (Abbildung; F und f sind konstant). Beantworte die Fragen.")),
        },
        { // k2 kano rıhtıma çekiliyor
          vars: { sF: { values: [1] }, m: { values: [60, 75, 80, 90] }, v0: { values: [0.5, 1] }, F: { values: [40, 50, 60, 80] }, f: { values: [10, 20, 30] }, d: { values: [4, 5, 6, 8, 10] }, ...IV },
          where: ik(30),
          figure: yol({ w: 34, zemin: (s, f, yz) => s.add(f.rect(0, yz - 6, 318, 16, "liq"), f.rect(318, yz - 30, 22, 46, "obj")),
            ciz: (s, f, x, yz, c) => s.add(f.poly([[x - 28, yz - 18], [x + 26, yz - 18], [x + 16, yz - 4], [x - 20, yz - 4]], c), f.rect(x - 10, yz - 26, 14, 8, c, 2)) }),
          text: X((w) => w("İçinde malzeme bulunan bir kanonun toplam kütlesi {m} kg'dır. Kano durgun suda {v0} m/s süratle rıhtıma doğru ilerlerken rıhtımdaki görevli, kanonun burnuna bağlı ipi yatay doğrultuda {F} N'luk kuvvetle çekerek kanoyu {d} m boyunca çekiyor. Suyun kanoya uyguladığı direnç kuvveti {f} N'dur (şekil; F ve f sabittir). Aşağıdaki soruları cevaplayınız.",
            "A canoe loaded with gear has a total mass of {m} kg. While it moves through still water towards the pier at {v0} m/s, a worker on the pier pulls the rope tied to its bow horizontally with a force of {F} N over {d} m. The resistive force of the water on the canoe is {f} N (figure; F and f are constant). Answer the questions.",
            "Ein mit Ausrüstung beladenes Kanu hat die Gesamtmasse {m} kg. Während es im ruhigen Wasser mit {v0} m/s auf den Steg zufährt, zieht eine Helferin auf dem Steg das am Bug befestigte Seil waagerecht mit {F} N über {d} m. Die Widerstandskraft des Wassers auf das Kanu beträgt {f} N (Abbildung; F und f sind konstant). Beantworte die Fragen.")),
        },
        { // k3 hokey diski sopayla sürülüyor
          vars: { sF: { values: [1] }, m: { values: [0.16] }, v0: { values: [0.5, 1, 1.5, 2] }, F: { values: [5, 6, 8, 10, 16, 20] }, f: { values: [0.2, 0.3, 0.4] }, d: { values: [0.2, 0.3, 0.4, 0.5, 0.6] }, ...IV },
          where: ik(45),
          figure: yol({ w: 16, zemin: (s, f, yz) => s.add(f.rect(0, yz, 340, 10, "liq"), f.line(0, yz, 340, yz)),
            ciz: (s, f, x, yz, c) => s.add(f.rect(x - 13, yz - 8, 26, 8, c, 2)) }),
          text: X((w) => w("Buz pistinde {v0} m/s süratle kaymakta olan {m} kg kütleli hokey diskine bir oyuncu, sopasıyla hareket yönünde yatay {F} N'luk kuvvet uygulayarak diski {d} m boyunca sürüyor. Buzun diske uyguladığı sürtünme kuvveti {f} N'dur (şekil; F ve f sabittir, hava direncini önemsemeyiniz). Aşağıdaki soruları cevaplayınız.",
            "On an ice rink a {m} kg hockey puck slides at {v0} m/s. A player drives it with the stick, applying a horizontal force of {F} N in the direction of motion over {d} m. The friction force of the ice on the puck is {f} N (figure; F and f are constant, ignore air resistance). Answer the questions.",
            "Auf einer Eisfläche gleitet ein Eishockey-Puck ({m} kg) mit {v0} m/s. Eine Spielerin führt ihn mit dem Schläger und übt dabei über {d} m eine waagerechte Kraft von {F} N in Bewegungsrichtung aus. Die Reibungskraft des Eises auf den Puck beträgt {f} N (Abbildung; F und f sind konstant, Luftwiderstand vernachlässigen). Beantworte die Fragen.")),
        },
        { // k4 köpek kızağı
          vars: { sF: { values: [1] }, m: { values: [150, 200, 250] }, v0: { values: [2, 3, 4] }, F: { values: [200, 250, 300, 400] }, f: { values: [100, 150, 200] }, d: { values: [20, 25, 30, 40, 50] }, ...IV },
          where: ik(60),
          figure: yol({ w: 28, zemin: (s, f, yz) => s.add(f.line(0, yz, 340, yz), f.line(0, yz + 5, 340, yz + 5, "thin")),
            ciz: (s, f, x, yz, c) => s.add(f.rect(x - 22, yz - 26, 40, 16, c, 2), f.polyline([[x - 26, yz - 3], [x + 20, yz - 3], [x + 27, yz - 10]], "ln"), f.line(x - 16, yz - 10, x - 16, yz - 3, "thin"), f.line(x + 12, yz - 10, x + 12, yz - 3, "thin")) }),
          text: X((w) => w("Karla kaplı düz bir yolda yüklü bir kızağın toplam kütlesi {m} kg'dır. Kızak {v0} m/s süratle giderken önüne koşulmuş köpekler, kızağı yatay ve hareket yönünde toplam {F} N'luk kuvvetle {d} m boyunca çekiyor. Karın kızağa uyguladığı sürtünme kuvveti {f} N'dur (şekil; F ve f sabittir, hava direncini önemsemeyiniz). Aşağıdaki soruları cevaplayınız.",
            "On a level snow-covered track a loaded sled has a total mass of {m} kg. While it moves at {v0} m/s, the dogs harnessed in front pull it horizontally in the direction of motion with a total force of {F} N over {d} m. The friction force of the snow on the sled is {f} N (figure; F and f are constant, ignore air resistance). Answer the questions.",
            "Auf einer ebenen, verschneiten Strecke hat ein beladener Schlitten die Gesamtmasse {m} kg. Während er mit {v0} m/s fährt, ziehen ihn die vorgespannten Hunde waagerecht in Bewegungsrichtung mit insgesamt {F} N über {d} m. Die Reibungskraft des Schnees auf den Schlitten beträgt {f} N (Abbildung; F und f sind konstant, Luftwiderstand vernachlässigen). Beantworte die Fragen.")),
        },
        { // k5 depoda yavaşlatılan taşıma arabası (F harekete ters)
          vars: { sF: { values: [-1] }, m: { values: [40, 50, 60, 80] }, v0: { values: [3, 4, 5] }, F: { values: [60, 80, 100, 120] }, f: { values: [20, 30, 40] }, d: { values: [1, 1.5, 2, 2.5] }, ...IV },
          where: ik(20),
          figure: yol({ w: 26, zemin: (s, f, yz) => s.add(f.ground(16, 330, yz)),
            ciz: (s, f, x, yz, c) => s.add(f.rect(x - 22, yz - 30, 44, 20, c, 2), f.rect(x - 24, yz - 12, 48, 4, c), f.circle(x - 14, yz - 4, 4, c), f.circle(x + 14, yz - 4, 4, c)) }),
          text: X((w) => w("Bir depoda {m} kg kütleli yüklü bir taşıma arabası düz zeminde {v0} m/s süratle ilerliyor. Arabayı yavaşlatmak isteyen bir işçi ona hareket yönüne ters, yatay {F} N'luk kuvvet uyguluyor; araba bu sırada {d} m yol alıyor. Tekerleklere etki eden toplam sürtünme kuvveti {f} N'dur (şekil; F ve f sabittir). Aşağıdaki soruları cevaplayınız.",
            "In a warehouse a loaded hand cart of mass {m} kg rolls on the level floor at {v0} m/s. To slow it down, a worker applies a horizontal force of {F} N opposite to the direction of motion; meanwhile the cart travels {d} m. The total friction force on the wheels is {f} N (figure; F and f are constant). Answer the questions.",
            "In einem Lager rollt ein beladener Transportwagen ({m} kg) auf ebenem Boden mit {v0} m/s. Um ihn abzubremsen, übt ein Arbeiter eine waagerechte Kraft von {F} N entgegen der Bewegungsrichtung aus; dabei legt der Wagen {d} m zurück. Die gesamte Reibungskraft an den Rädern beträgt {f} N (Abbildung; F und f sind konstant). Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
