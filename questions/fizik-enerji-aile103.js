// FİZİK · enerji (9. sınıf, Maarif 10) — aile103 (#158): açık uçlu kalıplar.
//   1) referans düzeyine göre potansiyel enerji, değişimi ve yer çekiminin işi,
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
          solution: L3("1. referansla: E<sub>P,B</sub> = {m} · 10 · ({=hB-h1:1}) = {=m*10*(hB-h1):1} J → ΔE<sub>P</sub> = {=m*10*(hB-h1):1} − ({EA1}) = {dE} J. 2. referansla: {=m*10*(hB-h2):1} − ({EA2}) = {dE} J. İkisi de m · g · (h<sub>B</sub> − h<sub>A</sub>) = {m} · 10 · ({=hB-hA:1}) = {dE} J verir.",
            "With the 1st reference: E<sub>P,B</sub> = {m} · 10 · ({=hB-h1:1}) = {=m*10*(hB-h1):1} J → ΔE<sub>P</sub> = {=m*10*(hB-h1):1} − ({EA1}) = {dE} J. With the 2nd reference: {=m*10*(hB-h2):1} − ({EA2}) = {dE} J. Both give m · g · (h<sub>B</sub> − h<sub>A</sub>) = {m} · 10 · ({=hB-hA:1}) = {dE} J.",
            "Mit dem 1. Bezugsniveau: E<sub>P,B</sub> = {m} · 10 · ({=hB-h1:1}) = {=m*10*(hB-h1):1} J → ΔE<sub>P</sub> = {=m*10*(hB-h1):1} − ({EA1}) = {dE} J. Mit dem 2.: {=m*10*(hB-h2):1} − ({EA2}) = {dE} J. Beide ergeben m · g · (h<sub>B</sub> − h<sub>A</sub>) = {m} · 10 · ({=hB-hA:1}) = {dE} J.") },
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
})();
