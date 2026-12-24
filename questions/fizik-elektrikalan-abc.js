// FİZİK · Elektrik alan (11. sınıf, Elektrik ve Manyetizma) — noktasal yüklerin bileşke alanı,
//   sıfır alan noktası, doğru üzerindeki noktalarda alan sıralaması, paralel levhalarda saparak
//   giden proton, düzgün alanda asılı kalan yağ damlası (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
// Sabitler: k = 9·10⁹ N·m²/C², e = 1,6·10⁻¹⁹ C, g = 10 m/s², protonun q/m oranı ≈ 1·10⁸ C/kg.
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda (yuvarlanmış hâlde)
// hepsinin birbirinden ve doğru cevaptan farklı olmasını sağlar.

(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "elektrikalan", grade: 11, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const K_DATA = "(k = 9·10<sup>9</sup> N·m²/C²)";

  // Noktasal yük çizimi: daire + işaret, altında değer etiketi
  const charge = (f, x, y, sign, lab) =>
    f.yuk(x, y, sign, { yaziCls: "b", et: lab });

  // ---------- 1) Şekilli: eşit büyüklükte iki yükün dik ortay üzerindeki bileşke alanı ----------
  // A(−a, 0) ve B(+a, 0) noktalarında |q| büyüklüğünde yükler; P(0, h). Aynı işaretli yüklerde yatay
  // bileşenler, zıt işaretlilerde düşey bileşenler birbirini götürür.
  // Dik ortay şekli: yalıtkan ayaklar, tavandan sarkan yükler, deneme yükü (sonda) ve çerçeve kurguya göre eklenir.
  const DIK_FIG = (o) => (v, f) => {
    const s = f.svg(400, 225);
    const S = 120 / Math.max(v.a, v.h);
    const ox = 170, oy = 150, ax = ox - v.a * S, bx = ox + v.a * S, py = oy - v.h * S;
    const qs = (sg) => (sg > 0 ? "+" : "−") + f.n(v.q) + " μC";
    const xr = bx + 36;
    const g = o.eski ? 0 : 12;   // eski: çizgiler yükün içinden geçer (v1 şekli); yeni: yük dairesinde durur
    const kes = (x1, y1, x2, y2) => { const d = Math.hypot(x2 - x1, y2 - y1); return [x1 + ((x2 - x1) * g) / d, y1 + ((y2 - y1) * g) / d]; };
    const [ax1, ay1] = kes(ax, oy, ox, py), [bx1, by1] = kes(bx, oy, ox, py);
    const pr = o.sonda ? 8 : 0;   // sonda dairesinde çizgiler durur
    const ucu = (x1, y1) => { const d = Math.hypot(ox - x1, py - y1); return [ox - ((ox - x1) * pr) / d, py - ((py - y1) * pr) / d]; };
    const [pa, pb, pc] = [ucu(ax1, ay1), ucu(bx1, by1), ucu(ox, oy)];
    if (o.kutu) s.add(f.rect(4, 4, 392, 217, "ghost", 8), f.text(392, 14, f.t(o.kutu), { cls: "mut", a: "end" }));
    if (o.tavan) s.add(f.tavan(ax - 30, bx + 30, 10), f.line(ax, 10, ax, oy - 12), f.line(bx, 10, bx, oy - 12));
    if (o.ayak) for (const x of [ax, bx]) s.add(f.line(x, oy + 12, x, oy + 26, "ln thick"), f.line(x - 10, oy + 26, x + 10, oy + 26));
    const ch = (x, sg) => f.yuk(x, oy, sg, { yaziCls: "b", et: qs(sg), etDy: o.ayak ? 40 : 24 });
    s.add(
      f.line(ax + g, oy, bx - g, oy, "thin"),
      f.dashed(ax1, ay1, pa[0], pa[1]), f.dashed(bx1, by1, pb[0], pb[1]), f.dashed(ox, oy, pc[0], pc[1]),
      f.dot(ox, oy), f.text(ox, oy + 14, "O"),
      o.sonda ? f.yuk(ox, py, "+", { r: 8, size: 10 }) + f.text(ox, py - 19, "P  (q₀)", { cls: "b" }) : f.dot(ox, py, 3.5) + f.text(ox, py - 13, "P", { cls: "b" }),
      ch(ax, v.sA), f.text(ax - 20, oy - 16, "A"),
      ch(bx, v.sA * v.sg), f.text(bx + 20, oy - 16, "B"),
      f.dimH(ax, ox, oy + 52, f.$("a") + " cm", true),
      f.line(ox + 4, py, xr + 4, py, "thin"),
      f.dimV(xr, py, oy, f.$("h") + " cm"),
    );
    return s;
  };

  add({
    id: "fiz11-ealan-dik-ortay-bileske", level: 3,
    vars: {
      s: { min: 1, max: 10 },
      a: "pick(s, 30, 40, 60, 80, 15, 20, 25, 60, 40, 75)",     // cm
      h: "pick(s, 40, 30, 80, 60, 20, 15, 60, 25, 75, 40)",     // cm
      r: "pick(s, 50, 50, 100, 100, 25, 25, 65, 65, 85, 85)",   // cm (3-4-5, 5-12-13, 8-15-17 üçgenleri)
      q: { values: [1, 2, 3, 4, 5, 6] },      // μC
      sA: { values: [1, -1] }, sg: { values: [1, -1] }, // sg = 1: aynı işaret, −1: zıt işaret
      E1: "9 * q / ((r / 100) * (r / 100))",  // bir yükün P'deki alanı (kN/C)
      ex: "if(abs(E1 * 10 - round(E1 * 10)) < 0.000001, 1, 0)", // E1 tam mı (çözümde = / ≈)
      ans: "if(sg > 0, 2 * E1 * h / r, 2 * E1 * a / r)",
      d1: "2 * E1",                                         // vektörleri skaler gibi toplamak
      d2: "if(sg > 0, 2 * E1 * a / r, 2 * E1 * h / r)",     // yanlış bileşeni almak (sin ↔ cos)
      d3: "E1",                                             // yalnız bir yükün alanı
      d4: "sqrt(2) * E1",                                   // alanları birbirine dik sanmak
    },
    where: distinct(["ans", "d1", "d2", "d3", "d4"], 1),
    answer: "ans", decimals: 1, unit: "kN/C",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Şekildeki A ve B noktalarına q<sub>A</sub> = {if:sA > 0|+|−}{q} μC ve q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC noktasal yükleri sabitlenmiştir. O noktası AB doğru parçasının orta noktasıdır; |AO| = |OB| = {a} cm, P noktası O'dan AB'ye dik doğrultuda |OP| = {h} cm uzaklıktadır. P noktasındaki bileşke elektrik alanın büyüklüğü kaç kN/C'dir? " + K_DATA,
      "Point charges q<sub>A</sub> = {if:sA > 0|+|−}{q} μC and q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC are fixed at points A and B shown in the figure. O is the midpoint of AB; |AO| = |OB| = {a} cm, and point P lies |OP| = {h} cm from O, perpendicular to AB. What is the magnitude of the resultant electric field at P, in kN/C? " + K_DATA,
      "In den Punkten A und B der Abbildung sind die Punktladungen q<sub>A</sub> = {if:sA > 0|+|−}{q} μC und q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC fest angebracht. O ist der Mittelpunkt von AB; |AO| = |OB| = {a} cm, und der Punkt P liegt senkrecht zu AB im Abstand |OP| = {h} cm von O. Wie groß ist der Betrag des resultierenden elektrischen Feldes in P, in kN/C? " + K_DATA,
    ),
    figure: DIK_FIG({ eski: true }),
    // Kurgular: şekildeki yükler; yalıtkan ayaklı küreler (masa), deneme yüklü sonda, tavandan sarkan toplar, cam levha üstünde sonda
    scenarios: [
      { figure: DIK_FIG({}) },
      { figure: DIK_FIG({ ayak: true, kutu: { tr: "masa", en: "table", de: "Tisch" } }), text: T(
        "Bir masanın üzerinde, yalıtkan ayaklar üzerindeki iki küçük küre A ve B noktalarına yerleştirilmiş ve q<sub>A</sub> = {if:sA > 0|+|−}{q} μC, q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC yükleriyle yüklenmiştir (şekil). " + "O noktası AB doğru parçasının orta noktasıdır; |AO| = |OB| = {a} cm, P noktası O'dan AB'ye dik doğrultuda |OP| = {h} cm uzaklıktadır. P noktasındaki bileşke elektrik alanın büyüklüğü kaç kN/C'dir? " + K_DATA,
        "On a table, two small spheres on insulating stands are placed at points A and B and carry charges q<sub>A</sub> = {if:sA > 0|+|−}{q} μC and q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC (see figure). " + "O is the midpoint of AB; |AO| = |OB| = {a} cm, and point P lies |OP| = {h} cm from O, perpendicular to AB. What is the magnitude of the resultant electric field at P, in kN/C? " + K_DATA,
        "Auf einem Tisch stehen zwei kleine Kugeln auf Isolierfüßen in den Punkten A und B mit den Ladungen q<sub>A</sub> = {if:sA > 0|+|−}{q} μC und q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC (siehe Abbildung). " + "O ist der Mittelpunkt von AB; |AO| = |OB| = {a} cm, und der Punkt P liegt senkrecht zu AB im Abstand |OP| = {h} cm von O. Wie groß ist der Betrag des resultierenden elektrischen Feldes in P, in kN/C? " + K_DATA) },
      { figure: DIK_FIG({ sonda: true }), text: T(
        "Bir elektrik alan sondası, şekildeki A ve B noktalarında sabitlenmiş q<sub>A</sub> = {if:sA > 0|+|−}{q} μC ve q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC yüklerinin alanını P noktasında ölçecektir. " + "Sondanın ucu, AB doğru parçasının orta noktası O'dan dik doğrultuda |OP| = {h} cm yukarıdadır ve |AO| = |OB| = {a} cm'dir. Sondanın P noktasında göstermesi gereken alan büyüklüğü kaç kN/C olur? " + K_DATA,
        "An electric-field probe is to measure at point P the field of the charges q<sub>A</sub> = {if:sA > 0|+|−}{q} μC at A and q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC at B, fixed as shown. " + "The probe tip is |OP| = {h} cm above the midpoint O of AB, perpendicular to it, and |AO| = |OB| = {a} cm. What field magnitude should the probe show at P, in kN/C? " + K_DATA,
        "Eine Feldsonde soll im Punkt P das Feld der wie abgebildet in A und B befestigten Ladungen q<sub>A</sub> = {if:sA > 0|+|−}{q} μC und q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC messen. " + "Die Sondenspitze liegt senkrecht über dem Mittelpunkt O von AB im Abstand |OP| = {h} cm, und es gilt |AO| = |OB| = {a} cm. Welchen Feldbetrag muss die Sonde in P anzeigen, in kN/C? " + K_DATA) },
      { figure: DIK_FIG({ tavan: true }), text: T(
        "Tavana yalıtkan iplerle asılı iki küçük top, şekildeki A ve B noktalarında durmaktadır ve yükleri q<sub>A</sub> = {if:sA > 0|+|−}{q} μC, q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC'dir (ipler yalnızca topları tutar, alanı etkilemez). " + "O noktası AB doğru parçasının orta noktasıdır; |AO| = |OB| = {a} cm, P noktası O'dan AB'ye dik doğrultuda |OP| = {h} cm uzaklıktadır. P noktasındaki bileşke elektrik alanın büyüklüğü kaç kN/C'dir? " + K_DATA,
        "Two small balls hanging from the ceiling on insulating strings hang at points A and B as shown, with charges q<sub>A</sub> = {if:sA > 0|+|−}{q} μC and q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC (the strings only hold the balls and do not affect the field). " + "O is the midpoint of AB; |AO| = |OB| = {a} cm, and point P lies |OP| = {h} cm from O, perpendicular to AB. What is the magnitude of the resultant electric field at P, in kN/C? " + K_DATA,
        "Zwei kleine Kugeln hängen an Isolierfäden von der Decke in den Punkten A und B wie abgebildet und tragen die Ladungen q<sub>A</sub> = {if:sA > 0|+|−}{q} μC und q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC (die Fäden halten die Kugeln nur und beeinflussen das Feld nicht). " + "O ist der Mittelpunkt von AB; |AO| = |OB| = {a} cm, und der Punkt P liegt senkrecht zu AB im Abstand |OP| = {h} cm von O. Wie groß ist der Betrag des resultierenden elektrischen Feldes in P, in kN/C? " + K_DATA) },
      { figure: DIK_FIG({ sonda: true, ayak: true, kutu: { tr: "cam levha", en: "glass plate", de: "Glasplatte" } }), text: T(
        "Bir cam levhanın üzerinde, yalıtkan ayaklarla tutulan iki küçük yük şekildeki A ve B noktalarındadır: q<sub>A</sub> = {if:sA > 0|+|−}{q} μC ve q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC. Levha üzerindeki P noktasına küçük bir deneme yükü (q<sub>0</sub>) konulacaktır. " + "O noktası AB doğru parçasının orta noktasıdır; |AO| = |OB| = {a} cm, P noktası O'dan AB'ye dik doğrultuda |OP| = {h} cm uzaklıktadır. P noktasındaki bileşke elektrik alanın büyüklüğü kaç kN/C'dir? " + K_DATA,
        "On a glass plate, two small charges held by insulating stands are at points A and B as shown: q<sub>A</sub> = {if:sA > 0|+|−}{q} μC and q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC. A small test charge (q<sub>0</sub>) will be placed at point P on the plate. " + "O is the midpoint of AB; |AO| = |OB| = {a} cm, and point P lies |OP| = {h} cm from O, perpendicular to AB. What is the magnitude of the resultant electric field at P, in kN/C? " + K_DATA,
        "Auf einer Glasplatte befinden sich zwei von Isolierfüßen gehaltene kleine Ladungen wie abgebildet in A und B: q<sub>A</sub> = {if:sA > 0|+|−}{q} μC und q<sub>B</sub> = {if:sA * sg > 0|+|−}{q} μC. Im Punkt P auf der Platte soll eine kleine Probeladung (q<sub>0</sub>) platziert werden. " + "O ist der Mittelpunkt von AB; |AO| = |OB| = {a} cm, und der Punkt P liegt senkrecht zu AB im Abstand |OP| = {h} cm von O. Wie groß ist der Betrag des resultierenden elektrischen Feldes in P, in kN/C? " + K_DATA) },
    ],
  });

  // ---------- 2) Çok adımlı: paralel levhalar arasında saparak giden proton (AYT) ----------
  // y = ½ · (q/m) · (V/d) · (L/v₀)²; d, L cm; v₀ ·10⁵ m/s; y mm  →  y = 0,05 · V · L² / (d · v₀²)
  add({
    id: "fiz11-ealan-levha-proton-sapma", level: 3,
    vars: {
      V: { values: [50, 100, 150, 200, 250, 300, 400, 500] },
      // d = 1 cm ve 2 cm daha sık geçerli olmadığından (dar aralık) listede tekrarlanır: d dağılımı dengelenir
      d: { values: [1, 1, 1, 1, 2, 2, 3, 4, 5] },   // cm
      L: { values: [2, 3, 4, 5, 6] },               // cm
      v0: { values: [2, 3, 4, 5, 6, 8] },           // ·10⁵ m/s
      y: "0.05 * V * L * L / (d * v0 * v0)",
      d1: "2 * y",                            // ½ unutuldu (y = a·t²)
      d2: "0.05 * V * d * d / (L * v0 * v0)", // levha boyu ile levha aralığı karıştı
      d3: "5 * d - y",                        // sapma yerine çıkışta levhaya kalan uzaklık (d/2 − y)
      d4: "4 * y",                            // E = V / (d/2) alındı ve ½ unutuldu
    },
    // proton levhaya çarpmadan çıkmalı; 2y ve L↔d çeldiricileri de levhalar arasında kalabilecek (< d/2)
    // değerler (4y aralığı aşabilir). Cevap 0,01 mm'ye yuvarlanır (y ≥ 0,5 mm → yuvarlama hatası < %1; tam yarım değerler dışlanır).
    where: ["y >= 0.5", "abs(y * 100 - floor(y * 100) - 0.5) > 0.01", "d1 < 5 * d", "d2 < 5 * d", "d2 >= 0.1", ...distinct(["y", "d1", "d2", "d3", "d4"], 2)],
    answer: "y", decimals: 2, unit: "mm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Boyları {L} cm olan, birbirine paralel iki iletken levha arasında {d} cm uzaklık vardır ve levhalar arasına {V} V'luk potansiyel farkı uygulanmıştır. Bir proton, levhaların tam ortasından levhalara paralel olarak {v0}·10<sup>5</sup> m/s büyüklüğündeki hızla giriyor. Proton levhaların arasından çıktığı anda giriş doğrultusundan kaç mm sapmış olur? (Protonun yük/kütle oranı q/m = 1·10<sup>8</sup> C/kg alınacak; alan yalnız levhalar arasında ve düzgündür; yer çekimi önemsizdir.)",
      "Two parallel conducting plates {L} cm long are {d} cm apart, with a potential difference of {V} V between them. A proton enters exactly midway between the plates, moving parallel to them at {v0}·10<sup>5</sup> m/s. By how many millimetres has it been deflected from its original line when it leaves the region between the plates? (Take the proton's charge-to-mass ratio as q/m = 1·10<sup>8</sup> C/kg; the field is uniform and exists only between the plates; gravity is negligible.)",
      "Zwei parallele leitende Platten der Länge {L} cm haben den Abstand {d} cm; zwischen ihnen liegt eine Spannung von {V} V. Ein Proton tritt genau in der Mitte zwischen den Platten parallel zu ihnen mit {v0}·10<sup>5</sup> m/s ein. Um wie viele Millimeter ist es beim Verlassen des Plattenbereichs von seiner ursprünglichen Bahnlinie abgelenkt? (Spezifische Ladung des Protons q/m = 1·10<sup>8</sup> C/kg; das Feld ist homogen und nur zwischen den Platten vorhanden; die Schwerkraft ist vernachlässigbar.)",
    ),
    // Kurgular: iletken levhalar, doğrusal hızlandırıcı çıkışı, proton tedavisi tarama levhaları, kütle spektrometresi girişi, iyon ışını kesici
    scenarios: [
      {},
      { text: T(
        "Bir doğrusal hızlandırıcının çıkışındaki, boyları {L} cm olan iki paralel iletken sapma levhası arasında {d} cm uzaklık vardır ve levhalara {V} V'luk gerilim uygulanmıştır. Proton demetinden bir proton, levhaların tam ortasından levhalara paralel olarak {v0}·10<sup>5</sup> m/s büyüklüğündeki hızla giriyor. Protonun levhaların arasından çıktığı anda giriş doğrultusundan kaç mm sapmış olur? (q/m = 1·10<sup>8</sup> C/kg; alan yalnız levhalar arasında ve düzgündür; yer çekimi önemsizdir.)",
        "At the exit of a linear accelerator, two parallel conducting deflection plates {L} cm long are {d} cm apart with {V} V across them. A proton from the beam enters exactly midway between the plates, parallel to them, at {v0}·10<sup>5</sup> m/s. By how many millimetres is it deflected from its original line when it leaves the plates? (q/m = 1·10<sup>8</sup> C/kg; the field is uniform and exists only between the plates; gravity is negligible.)",
        "Am Ausgang eines Linearbeschleunigers liegen zwei parallele leitende Ablenkplatten der Länge {L} cm im Abstand {d} cm mit einer Spannung von {V} V dazwischen. Ein Proton des Strahls tritt genau in der Mitte zwischen den Platten parallel zu ihnen mit {v0}·10<sup>5</sup> m/s ein. Um wie viele Millimeter ist es beim Verlassen der Platten von seiner ursprünglichen Bahnlinie abgelenkt? (q/m = 1·10<sup>8</sup> C/kg; das Feld ist homogen und nur zwischen den Platten vorhanden; Schwerkraft vernachlässigbar.)") },
      { text: T(
        "Bir proton tedavisi cihazının tarama sisteminde ışını yan yana kaydıran iki paralel iletken levhanın boyu {L} cm, aralarındaki uzaklık {d} cm'dir ve levhalara {V} V'luk gerilim uygulanmıştır. Bir proton, levhaların tam ortasından, levhalara paralel ve {v0}·10<sup>5</sup> m/s hızla giriyor. Levhalardan çıkarken protonun ilk doğrultusundan sapması kaç mm olur? (q/m = 1·10<sup>8</sup> C/kg; alan yalnız levhalar arasında ve düzgündür; yer çekimi önemsizdir.)",
        "In the scanning system of a proton-therapy machine, two parallel conducting plates that sweep the beam sideways are {L} cm long and {d} cm apart, with {V} V across them. A proton enters midway between the plates, parallel to them, at {v0}·10<sup>5</sup> m/s. By how many millimetres is it displaced from its original line on leaving the plates? (q/m = 1·10<sup>8</sup> C/kg; the field is uniform and exists only between the plates; gravity is negligible.)",
        "Im Scansystem einer Protonentherapieanlage sind zwei parallele leitende Platten, die den Strahl seitlich verschieben, {L} cm lang und {d} cm voneinander entfernt; zwischen ihnen liegen {V} V. Ein Proton tritt in der Mitte zwischen den Platten parallel zu ihnen mit {v0}·10<sup>5</sup> m/s ein. Um wie viele Millimeter ist es beim Verlassen der Platten von seiner ursprünglichen Linie verschoben? (q/m = 1·10<sup>8</sup> C/kg; das Feld ist homogen und nur zwischen den Platten vorhanden; Schwerkraft vernachlässigbar.)") },
      { text: T(
        "Bir kütle spektrometresinin giriş bölümünde, boyları {L} cm olan iki paralel iletken levha {d} cm aralıkla yerleştirilmiştir ve aralarına {V} V uygulanmıştır. H<sup>+</sup> iyonları (protonlar) levhaların tam ortasından, levhalara paralel olarak {v0}·10<sup>5</sup> m/s hızla giriyor. Bir H<sup>+</sup> iyonu levhalar arasından çıktığında giriş doğrultusundan kaç mm sapmıştır? (q/m = 1·10<sup>8</sup> C/kg; alan yalnız levhalar arasında ve düzgündür; yer çekimi önemsizdir.)",
        "At the entrance of a mass spectrometer, two parallel conducting plates {L} cm long are mounted {d} cm apart with {V} V across them. H<sup>+</sup> ions (protons) enter exactly midway between the plates, parallel to them, at {v0}·10<sup>5</sup> m/s. By how many millimetres is an H<sup>+</sup> ion deflected from its original line when it leaves the plates? (q/m = 1·10<sup>8</sup> C/kg; the field is uniform and exists only between the plates; gravity is negligible.)",
        "Am Eingang eines Massenspektrometers sind zwei parallele leitende Platten der Länge {L} cm im Abstand {d} cm angebracht, dazwischen liegen {V} V. H<sup>+</sup>-Ionen (Protonen) treten genau in der Mitte zwischen den Platten parallel zu ihnen mit {v0}·10<sup>5</sup> m/s ein. Um wie viele Millimeter ist ein H<sup>+</sup>-Ion beim Verlassen der Platten von seiner ursprünglichen Linie abgelenkt? (q/m = 1·10<sup>8</sup> C/kg; das Feld ist homogen und nur zwischen den Platten vorhanden; Schwerkraft vernachlässigbar.)") },
      { text: T(
        "Bir iyon ışını kesicide (ışın çevirici) birbirine paralel, boyları {L} cm olan iki iletken levha {d} cm aralıkla konmuş ve levhalara {V} V'luk gerilim uygulanmıştır. Işının protonlarından biri, levhaların tam ortasından levhalara paralel, {v0}·10<sup>5</sup> m/s hızla giriyor. Proton levhalar arasından çıktığı anda ilk doğrultusundan ne kadar sapmıştır (mm)? (q/m = 1·10<sup>8</sup> C/kg; alan yalnız levhalar arasında ve düzgündür; yer çekimi önemsizdir.)",
        "In an ion-beam chopper, two parallel conducting plates {L} cm long are placed {d} cm apart with {V} V across them. One of the beam's protons enters exactly midway between the plates, parallel to them, at {v0}·10<sup>5</sup> m/s. How far (in mm) has it been deflected from its original line when it leaves the plates? (q/m = 1·10<sup>8</sup> C/kg; the field is uniform and exists only between the plates; gravity is negligible.)",
        "In einem Ionenstrahl-Chopper sind zwei parallele leitende Platten der Länge {L} cm im Abstand {d} cm angeordnet, dazwischen liegen {V} V. Eines der Protonen des Strahls tritt genau in der Mitte zwischen den Platten parallel zu ihnen mit {v0}·10<sup>5</sup> m/s ein. Wie weit (in mm) ist es beim Verlassen der Platten von seiner ursprünglichen Linie abgelenkt? (q/m = 1·10<sup>8</sup> C/kg; das Feld ist homogen und nur zwischen den Platten vorhanden; Schwerkraft vernachlässigbar.)") },
    ],
  });

  // Kurgular (v2) için: sıfır alan noktası yargısının ortak çözüm adımları. us: yük biriminin 10'luk üssü ("6": μC, "9": nC).
  // on: düzeneğe özel ilk adım ({tr,en,de}; yoksa eklenmez). Alanlar kurgu değişkenlerinden: qK, qL (birimde), EK, EL, Emid (kN/C).
  const SN_ADIM = (us, on) => {
    const kE = (q) => "9·10<sup>9</sup> · {" + q + "}·10<sup>−" + us + "</sup> / {=d/200}²";
    const tr = [
      "I. Pozitif yükün alanı yükten dışarı, negatif yükünki yüke doğrudur. {if:same|Yükler aynı işaretli: K ile L arasında iki alan zıt yönlüdür ve büyüklükleri eşitlenebilir; sıfır noktası aradadır. Doğru.|Yükler zıt işaretli: K ile L arasında iki alan aynı yönlüdür, toplanır; sıfır noktası dışarıdadır. Yanlış.}",
      "II. Sıfır noktasında k·|q<sub>K</sub>|/x<sub>K</sub>² = k·|q<sub>L</sub>|/x<sub>L</sub>² olmalıdır; nokta büyüklüğü küçük olan yüke ({if:m1 < m2|K|L}) daha yakındır. Yargı {if:t2|K|L} dediği için {if:t2 == (m1 < m2)|doğrudur|yanlıştır}.",
      "III. Orta noktada her yüke uzaklık r = {=d/2} cm = {=d/200} m'dir: E<sub>K</sub> = " + kE("qK") + " = {EK}·10<sup>3</sup> N/C, E<sub>L</sub> = " + kE("qL") + " = {EL}·10<sup>3</sup> N/C. {if:same|Aynı işaretli yüklerde bu iki alan zıt yönlüdür: E = {=max(EK, EL)} − {=min(EK, EL)}|Zıt işaretli yüklerde bu iki alan aynı yönlüdür: E = {EK} + {EL}} = {Emid} kN/C. Yargıdaki değer {=if(t3, Emid, Ewr)} kN/C olduğundan {if:t3|doğrudur|yanlıştır}.",
    ];
    const en = [
      "I. The field of a positive charge points away from it, that of a negative charge towards it. {if:same|The charges have the same sign: between K and L the two fields point in opposite directions and can be equal in size, so the zero point lies between them. True.|The charges have opposite signs: between K and L the two fields point the same way and add, so the zero point lies outside. False.}",
      "II. At the zero point k·|q<sub>K</sub>|/x<sub>K</sub>² = k·|q<sub>L</sub>|/x<sub>L</sub>², so the point is closer to the charge of smaller magnitude ({if:m1 < m2|K|L}). The statement says {if:t2|K|L}, so it is {if:t2 == (m1 < m2)|true|false}.",
      "III. At the midpoint each charge is r = {=d/2} cm = {=d/200} m away: E<sub>K</sub> = " + kE("qK") + " = {EK}·10<sup>3</sup> N/C, E<sub>L</sub> = " + kE("qL") + " = {EL}·10<sup>3</sup> N/C. {if:same|For like charges these two fields are opposite: E = {=max(EK, EL)} − {=min(EK, EL)}|For unlike charges these two fields point the same way: E = {EK} + {EL}} = {Emid} kN/C. The statement gives {=if(t3, Emid, Ewr)} kN/C, so it is {if:t3|true|false}.",
    ];
    const de = [
      "I. Das Feld einer positiven Ladung zeigt von ihr weg, das einer negativen zu ihr hin. {if:same|Gleichnamige Ladungen: Zwischen K und L sind die beiden Felder entgegengesetzt gerichtet und können gleich groß sein; der Nullpunkt liegt dazwischen. Richtig.|Ungleichnamige Ladungen: Zwischen K und L zeigen beide Felder in dieselbe Richtung und addieren sich; der Nullpunkt liegt außerhalb. Falsch.}",
      "II. Im Nullpunkt gilt k·|q<sub>K</sub>|/x<sub>K</sub>² = k·|q<sub>L</sub>|/x<sub>L</sub>²; der Punkt liegt also näher an der betragsmäßig kleineren Ladung ({if:m1 < m2|K|L}). Die Aussage nennt {if:t2|K|L} und ist daher {if:t2 == (m1 < m2)|richtig|falsch}.",
      "III. Im Mittelpunkt ist jede Ladung r = {=d/2} cm = {=d/200} m entfernt: E<sub>K</sub> = " + kE("qK") + " = {EK}·10<sup>3</sup> N/C, E<sub>L</sub> = " + kE("qL") + " = {EL}·10<sup>3</sup> N/C. {if:same|Bei gleichnamigen Ladungen sind diese beiden Felder entgegengesetzt: E = {=max(EK, EL)} − {=min(EK, EL)}|Bei ungleichnamigen Ladungen zeigen diese beiden Felder in dieselbe Richtung: E = {EK} + {EL}} = {Emid} kN/C. Die Aussage nennt {=if(t3, Emid, Ewr)} kN/C und ist daher {if:t3|richtig|falsch}.",
    ];
    if (on) { tr.unshift(on.tr); en.unshift(on.en); de.unshift(on.de); }
    return { tr, en, de };
  };
  // Kurgu değişkenleri: m1, m2 yük büyüklüğü (birimde), işaretler, d (cm), t2, t3. u: k·(birim)/(d/2)² = u/d² kN/C (μC: 360000, nC: 360).
  const SN_VARS = (m, dd, u, q) => ({
    m1: { values: m }, m2: { values: m },
    s1: { values: [1, -1] }, s2: { values: [1, -1] },
    d: { values: dd },
    t2: { values: [0, 1] }, t3: { values: [0, 1] },
    same: "if(s1 == s2, 1, 0)",
    qK: q.replace(/m/g, "m1"), qL: q.replace(/m/g, "m2"),          // |q| yük biriminde
    EK: u + " * (" + q.replace(/m/g, "m1") + ") / (d * d)", EL: u + " * (" + q.replace(/m/g, "m2") + ") / (d * d)",   // kN/C
    Emid: "if(same, abs(EK - EL), EK + EL)",
    Ewr: "if(same, EK + EL, abs(EK - EL))",
  });
  const SN_YUK = (f, sg, m, b) => (sg > 0 ? "+" : "−") + f.n(m) + " " + b;
  // ---------- 3) Yargı: iki noktasal yükün sıfır alan noktası ve orta noktadaki alan ----------
  add({
    id: "fiz11-ealan-sifir-nokta-yargi", level: 2,
    vars: {
      m1: { values: [1, 2, 3, 4, 5] }, m2: { values: [1, 2, 3, 4, 5] }, // μC
      s1: { values: [1, -1] }, s2: { values: [1, -1] },
      d: { values: [40, 60, 120] },                                   // cm
      t2: { values: [0, 1] }, t3: { values: [0, 1] },
      same: "if(s1 == s2, 1, 0)",
      c: "9 / ((d / 200) * (d / 200))",                               // kN/C (1 μC için, r = d/2)
      Emid: "if(same, c * abs(m1 - m2), c * (m1 + m2))",
      Ewr: "if(same, c * (m1 + m2), c * abs(m1 - m2))",                // toplama ile çıkarmayı karıştırmak
    },
    where: ["m1 != m2"],
    statements: [
      { text: T("Bileşke elektrik alanın sıfır olduğu nokta K ile L arasındadır.", "The point where the resultant electric field is zero lies between K and L.", "Der Punkt, an dem das resultierende elektrische Feld null ist, liegt zwischen K und L."), truth: "same" },
      { text: T("Bileşke elektrik alanın sıfır olduğu nokta {if:t2|K|L} noktasına daha yakındır.", "The point where the resultant electric field is zero is closer to {if:t2|K|L}.", "Der Punkt, an dem das resultierende elektrische Feld null ist, liegt näher an {if:t2|K|L}."), truth: "if(t2, m1 < m2, m2 < m1)" },
      { text: T("KL doğru parçasının orta noktasındaki bileşke elektrik alanın büyüklüğü {=if(t3, Emid, Ewr)} kN/C olur.", "The magnitude of the resultant electric field at the midpoint of KL is {=if(t3, Emid, Ewr)} kN/C.", "Der Betrag des resultierenden elektrischen Feldes im Mittelpunkt von KL beträgt {=if(t3, Emid, Ewr)} kN/C."), truth: "t3" },
    ],
    text: T(
      "Şekildeki K ve L noktalarına, aralarındaki uzaklık {d} cm olacak biçimde q<sub>K</sub> = {if:s1 > 0|+|−}{m1} μC ve q<sub>L</sub> = {if:s2 > 0|+|−}{m2} μC noktasal yükleri sabitlenmiştir. Ortamda başka yük yoktur. " + K_DATA + " Buna göre,",
      "Point charges q<sub>K</sub> = {if:s1 > 0|+|−}{m1} μC and q<sub>L</sub> = {if:s2 > 0|+|−}{m2} μC are fixed at points K and L shown in the figure, {d} cm apart. There are no other charges nearby. " + K_DATA,
      "In den Punkten K und L der Abbildung sind im Abstand {d} cm die Punktladungen q<sub>K</sub> = {if:s1 > 0|+|−}{m1} μC und q<sub>L</sub> = {if:s2 > 0|+|−}{m2} μC fest angebracht. Weitere Ladungen gibt es nicht. " + K_DATA,
    ),
    figure: (v, f) => {
      const s = f.svg(360, 130);
      const kx = 90, lx = 270, y = 55;
      const lab = (sg, m) => (sg > 0 ? "+" : "−") + f.n(m) + " μC";
      s.add(
        f.line(30, y, kx - 12, y, "thin"), f.line(kx + 12, y, lx - 12, y, "thin"), f.line(lx + 12, y, 330, y, "thin"),
        charge(f, kx, y, v.s1, lab(v.s1, v.m1)), f.text(kx, y - 24, "K", { cls: "b" }),
        charge(f, lx, y, v.s2, lab(v.s2, v.m2)), f.text(lx, y - 24, "L", { cls: "b" }),
        f.dimH(kx, lx, y + 52, f.$("d") + " cm", true),
      );
      return s;
    },
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(360, 130);
        const kx = 90, lx = 270, y = 55;
        const lab = (sg, m) => (sg > 0 ? "+" : "−") + f.n(m) + " μC";
        s.add(
          f.line(30, y, 330, y, "thin"),
          charge(f, kx, y, v.s1, lab(v.s1, v.m1)), f.text(kx, y - 24, "K", { cls: "b" }),
          charge(f, lx, y, v.s2, lab(v.s2, v.m2)), f.text(lx, y - 24, "L", { cls: "b" }),
          f.dimH(kx, lx, y + 52, f.$("d") + " cm", true),
        );
        return s;
      },
    },
    // Kurgular (yalnız v2): kurgu 1 = ana kalıp. Fizik aynı (iki noktasal yükün sıfır alan noktası + orta noktadaki alan);
    // düzenek ve durum değişir: Van de Graaff küreleri, düşey asılı küre, elektron fazlası/eksiği verilen bilyeler, alan ölçerli ray.
    scenarios: [
      {},
      { // k2: yalıtkan sütunlu iki büyük iletken küre (Van de Graaff kubbeleri); dışarıda merkezdeki noktasal yük gibi
        vars: SN_VARS([1, 2, 3, 4], [60, 100, 120], "360000", "m"),
        where: ["m1 != m2"],
        text: T(
          "Bir bilim merkezinde yalıtkan sütunlar üzerinde duran, yarıçapları 10 cm olan iki metal küre (K ve L) yüklenmiştir: q<sub>K</sub> = {if:s1 > 0|+|−}{m1} μC, q<sub>L</sub> = {if:s2 > 0|+|−}{m2} μC. Kürelerin merkezleri arasındaki uzaklık {d} cm'dir; küreler birbirinden yeterince uzak olduğundan yükleri yüzeylerine düzgün dağılmış sayılıyor. " + K_DATA + " Kürelerin merkezlerinden geçen doğru üzerinde,",
          "In a science centre, two metal spheres K and L of radius 10 cm standing on insulating columns are charged: q<sub>K</sub> = {if:s1 > 0|+|−}{m1} μC, q<sub>L</sub> = {if:s2 > 0|+|−}{m2} μC. Their centres are {d} cm apart; the spheres are far enough apart for their charges to be taken as spread evenly over their surfaces. " + K_DATA + " On the line through the centres of the spheres:",
          "In einem Science Center werden zwei auf isolierenden Säulen stehende Metallkugeln K und L mit dem Radius 10 cm geladen: q<sub>K</sub> = {if:s1 > 0|+|−}{m1} μC, q<sub>L</sub> = {if:s2 > 0|+|−}{m2} μC. Ihre Mittelpunkte sind {d} cm voneinander entfernt; die Kugeln sind so weit getrennt, dass ihre Ladungen als gleichmäßig auf der Oberfläche verteilt gelten. " + K_DATA + " Auf der Geraden durch die Kugelmittelpunkte gilt:"),
        statements: [
          { text: T("Bileşke elektrik alanın sıfır olduğu nokta iki kürenin arasındadır.", "The point where the resultant field is zero lies between the two spheres.", "Der Punkt, an dem das resultierende Feld null ist, liegt zwischen den beiden Kugeln.") },
          { text: T("Bileşke elektrik alanın sıfır olduğu nokta {if:t2|K|L} küresinin merkezine daha yakındır.", "The zero-field point is closer to the centre of sphere {if:t2|K|L}.", "Der Nullpunkt des Feldes liegt näher am Mittelpunkt der Kugel {if:t2|K|L}.") },
          { text: T("Merkezleri birleştiren doğru parçasının orta noktasında bileşke alanın büyüklüğü {=if(t3, Emid, Ewr)} kN/C'dir.", "At the midpoint of the segment joining the centres, the resultant field has a magnitude of {=if(t3, Emid, Ewr)} kN/C.", "Im Mittelpunkt der Verbindungsstrecke der Kugelmittelpunkte hat das resultierende Feld den Betrag {=if(t3, Emid, Ewr)} kN/C.") },
        ],
        steps: SN_ADIM("6", T(
          "Kürelerin yükü yüzeylerine düzgün dağıldığından kürelerin dışındaki her noktada her küre, merkezine konmuş noktasal yük gibi alan oluşturur; uzaklıklar merkezlerden ölçülür. (Sıfır noktası ve orta nokta kürelerin dışında kalır.)",
          "Since each sphere's charge is spread evenly over its surface, outside the spheres each one acts like a point charge at its centre; distances are measured from the centres. (The zero point and the midpoint lie outside the spheres.)",
          "Da die Ladung jeder Kugel gleichmäßig auf ihrer Oberfläche sitzt, wirkt jede Kugel außerhalb wie eine Punktladung in ihrem Mittelpunkt; Abstände werden von den Mittelpunkten gemessen. (Nullpunkt und Mittelpunkt liegen außerhalb der Kugeln.)")),
        figure: (v, f) => {
          const s = f.svg(380, 192), kx = 95, lx = 285, cy = 72, yb = 158, Rp = (190 * 10) / v.d;
          s.add(
            // küçük çizimde (uzak küreler) yüzey işaretleri sığmaz: tek işaret merkezde
            f.yukluKure(kx, cy, Rp, Rp < 22 ? "" : v.s1, { ayak: yb - cy - Rp, et: "K", n: 6 }),
            f.yukluKure(lx, cy, Rp, Rp < 22 ? "" : v.s2, { ayak: yb - cy - Rp, et: "L", n: 6 }),
            Rp < 22 && f.text(kx, cy, v.s1 > 0 ? "+" : "−", { cls: "b" }), Rp < 22 && f.text(lx, cy, v.s2 > 0 ? "+" : "−", { cls: "b" }),
            f.text(kx - Rp - 6, cy, SN_YUK(f, v.s1, v.m1, "μC"), { a: "end" }),
            f.text(lx + Rp + 6, cy, SN_YUK(f, v.s2, v.m2, "μC"), { a: "start" }),
            f.dimH(kx, lx, 180, f.$("d") + " cm"),
          );
          return s;
        },
      },
      { // k3: düşey düzen — tavana iple asılı küre K, altında yalıtkan ayaklı küre L (nC)
        vars: SN_VARS([5, 10, 15, 20, 25], [10, 15, 30], "360", "m"),
        where: ["m1 != m2"],
        text: T(
          "Tavana yalıtkan bir iple asılı küçük K küresinin {d} cm altında, yalıtkan bir ayağa sabitlenmiş küçük L küresi vardır; iki küre aynı düşey doğru üzerindedir ve ip K'yi yerinde tutmaktadır. Kürelerin yükleri q<sub>K</sub> = {if:s1 > 0|+|−}{m1} nC ve q<sub>L</sub> = {if:s2 > 0|+|−}{m2} nC'dir; küreler noktasal yük sayılır. " + K_DATA + " K ve L'den geçen düşey doğru üzerinde,",
          "A small sphere K hangs from the ceiling on an insulating thread, and {d} cm below it a small sphere L is fixed on an insulating stand; both lie on the same vertical line and the thread holds K in place. The charges are q<sub>K</sub> = {if:s1 > 0|+|−}{m1} nC and q<sub>L</sub> = {if:s2 > 0|+|−}{m2} nC; the spheres can be treated as point charges. " + K_DATA + " On the vertical line through K and L:",
          "Eine kleine Kugel K hängt an einem isolierenden Faden von der Decke, {d} cm darunter ist eine kleine Kugel L auf einem isolierenden Ständer befestigt; beide liegen auf derselben Senkrechten, der Faden hält K an ihrem Platz. Die Ladungen sind q<sub>K</sub> = {if:s1 > 0|+|−}{m1} nC und q<sub>L</sub> = {if:s2 > 0|+|−}{m2} nC; die Kugeln gelten als Punktladungen. " + K_DATA + " Auf der Senkrechten durch K und L gilt:"),
        statements: [
          { text: T("Bileşke alanın sıfır olduğu nokta iki kürenin arasında kalır.", "The point of zero resultant field lies between the two spheres.", "Der Punkt mit resultierendem Feld null liegt zwischen den beiden Kugeln.") },
          { text: T("Bileşke alanın sıfır olduğu nokta {if:t2|üstteki K|alttaki L} küresine daha yakındır.", "The point of zero resultant field is closer to the {if:t2|upper sphere K|lower sphere L}.", "Der Punkt mit resultierendem Feld null liegt näher an der {if:t2|oberen Kugel K|unteren Kugel L}.") },
          { text: T("K ile L'nin tam ortasındaki noktada bileşke elektrik alan {=if(t3, Emid, Ewr)} kN/C büyüklüğündedir.", "At the point exactly halfway between K and L the resultant electric field is {=if(t3, Emid, Ewr)} kN/C.", "Genau in der Mitte zwischen K und L ist das resultierende elektrische Feld {=if(t3, Emid, Ewr)} kN/C groß.") },
        ],
        steps: SN_ADIM("9", T(
          "Alan, yüklerin yalnız konumlarına bağlıdır; doğrunun düşey olması ve ipin K'yi tutması sonucu değiştirmez (yer çekimi alanı elektrik alana karışmaz).",
          "The field depends only on where the charges are; the line being vertical and the thread holding K do not change the result (gravity does not enter the electric field).",
          "Das Feld hängt nur von der Lage der Ladungen ab; dass die Gerade senkrecht ist und der Faden K hält, ändert nichts (die Schwerkraft geht nicht in das elektrische Feld ein).")),
        figure: (v, f) => {
          const s = f.svg(320, 262), x = 120, yK = 70, yL = 210;
          s.add(
            f.tavan(70, 170, 16), f.line(x, 16, x, yK - 10),
            f.yuk(x, yK, v.s1, { r: 10, yaziCls: "b" }), f.text(x - 22, yK, "K", { cls: "b", a: "end" }), f.text(x + 18, yK, SN_YUK(f, v.s1, v.m1, "nC"), { a: "start" }),
            f.yuk(x, yL, v.s2, { r: 10, yaziCls: "b" }), f.text(x - 22, yL, "L", { cls: "b", a: "end" }), f.text(x + 18, yL, SN_YUK(f, v.s2, v.m2, "nC"), { a: "start" }),
            f.line(x, yL + 10, x, 244, "ln thick"), f.ground(80, 160, 244),
            f.dimV(240, yK, yL, f.$("d") + " cm"),
          );
          return s;
        },
      },
      { // k4: cam çubuğun uçlarındaki bilyeler; yük, elektron fazlası/eksiği olarak verilir (q = n·e, 10¹¹ e = 16 nC)
        vars: SN_VARS([1, 2, 3, 4], [8, 12, 24], "360", "16 * m"),
        where: ["m1 != m2"],
        text: T(
          "Yalıtkan bir cam çubuğun iki ucuna, merkezleri arası {d} cm olacak biçimde küçük metal K ve L bilyeleri takılmıştır. K bilyesinde {m1}·10<sup>11</sup> {if:s1 < 0|fazla|eksik} elektron, L bilyesinde {m2}·10<sup>11</sup> {if:s2 < 0|fazla|eksik} elektron vardır. (e = 1,6·10<sup>−19</sup> C; k = 9·10<sup>9</sup> N·m²/C²) Bilyeler noktasal yük sayılırsa, çubuğun doğrultusunda,",
          "Small metal beads K and L are fitted to the two ends of an insulating glass rod, their centres {d} cm apart. Bead K has {m1}·10<sup>11</sup> electrons {if:s1 < 0|too many|too few}, bead L has {m2}·10<sup>11</sup> electrons {if:s2 < 0|too many|too few}. (e = 1.6·10<sup>−19</sup> C; k = 9·10<sup>9</sup> N·m²/C²) Treating the beads as point charges, along the line of the rod:",
          "An den beiden Enden eines isolierenden Glasstabs sitzen kleine Metallperlen K und L, deren Mittelpunkte {d} cm voneinander entfernt sind. Perle K hat {m1}·10<sup>11</sup> Elektronen {if:s1 < 0|zu viel|zu wenig}, Perle L {m2}·10<sup>11</sup> Elektronen {if:s2 < 0|zu viel|zu wenig}. (e = 1,6·10<sup>−19</sup> C; k = 9·10<sup>9</sup> N·m²/C²) Behandelt man die Perlen als Punktladungen, gilt längs des Stabs:"),
        statements: [
          { text: T("Bileşke elektrik alanın sıfır olduğu nokta çubuğun üzerinde, iki bilyenin arasındadır.", "The point where the resultant field is zero is on the rod, between the two beads.", "Der Punkt, an dem das resultierende Feld null ist, liegt auf dem Stab zwischen den beiden Perlen.") },
          { text: T("Bu sıfır noktası {if:t2|K|L} bilyesine daha yakındır.", "This zero point is closer to bead {if:t2|K|L}.", "Dieser Nullpunkt liegt näher an der Perle {if:t2|K|L}.") },
          { text: T("Çubuğun orta noktasında bileşke elektrik alanın büyüklüğü {=if(t3, Emid, Ewr)} kN/C'dir.", "At the midpoint of the rod the resultant electric field is {=if(t3, Emid, Ewr)} kN/C.", "Im Mittelpunkt des Stabs beträgt das resultierende elektrische Feld {=if(t3, Emid, Ewr)} kN/C.") },
        ],
        steps: SN_ADIM("9", T(
          "Elektron fazlası olan bilye negatif, elektron eksiği olan pozitif yüklüdür. |q| = n·e: |q<sub>K</sub>| = {m1}·10<sup>11</sup> · 1,6·10<sup>−19</sup> C = {qK} nC ({if:s1 < 0|−|+}), |q<sub>L</sub>| = {qL} nC ({if:s2 < 0|−|+}).",
          "A bead with too many electrons is negative, one with too few is positive. |q| = n·e: |q<sub>K</sub>| = {m1}·10<sup>11</sup> · 1.6·10<sup>−19</sup> C = {qK} nC ({if:s1 < 0|−|+}), |q<sub>L</sub>| = {qL} nC ({if:s2 < 0|−|+}).",
          "Eine Perle mit Elektronenüberschuss ist negativ, eine mit Elektronenmangel positiv geladen. |q| = n·e: |q<sub>K</sub>| = {m1}·10<sup>11</sup> · 1,6·10<sup>−19</sup> C = {qK} nC ({if:s1 < 0|−|+}), |q<sub>L</sub>| = {qL} nC ({if:s2 < 0|−|+}).")),
        figure: (v, f) => {
          const s = f.svg(380, 156), kx = 95, lx = 285, y = 56;
          const ek = (sg) => f.t(sg < 0 ? { tr: "fazla", en: "too many", de: "zu viel" } : { tr: "eksik", en: "too few", de: "zu wenig" });
          s.add(
            f.rect(kx + 13, y - 3, lx - kx - 26, 6, "obj", 3), f.circle(kx, y, 13), f.circle(lx, y, 13),
            f.text(kx, y - 26, "K", { cls: "b" }), f.text(lx, y - 26, "L", { cls: "b" }),
            f.text(kx, y + 30, f.n(v.m1) + "·10¹¹ e⁻"), f.text(kx, y + 47, ek(v.s1)),
            f.text(lx, y + 30, f.n(v.m2) + "·10¹¹ e⁻"), f.text(lx, y + 47, ek(v.s2)),
            f.dimH(kx, lx, 146, f.$("d") + " cm"),
          );
          return s;
        },
      },
      { // k5: yalıtkan ray üzerindeki iki küre, ray boyunca kaydırılan elektrik alan ölçer (ölçüm durumu)
        vars: SN_VARS([10, 20, 30, 40, 50], [20, 30, 60], "360", "m"),
        where: ["m1 != m2"],
        text: T(
          "Bir öğrenci yalıtkan bir rayın üzerine, merkezleri arası {d} cm olacak biçimde yüklü iki küçük küre sabitliyor: q<sub>K</sub> = {if:s1 > 0|+|−}{m1} nC, q<sub>L</sub> = {if:s2 > 0|+|−}{m2} nC. Ardından bir elektrik alan ölçerin probunu kürelerin merkezlerinden geçen doğru boyunca, iki uzantısı da dahil, kaydırıp ölçüm yapıyor. Prob alanı bozmuyor ve küreler noktasal yük sayılır. " + K_DATA + " Buna göre,",
          "A student fixes two small charged spheres on an insulating rail with their centres {d} cm apart: q<sub>K</sub> = {if:s1 > 0|+|−}{m1} nC, q<sub>L</sub> = {if:s2 > 0|+|−}{m2} nC. Then she slides the probe of an electric field meter along the line through the centres, including both extensions, and takes readings. The probe does not disturb the field and the spheres count as point charges. " + K_DATA,
          "Eine Schülerin befestigt auf einer isolierenden Schiene zwei kleine geladene Kugeln, deren Mittelpunkte {d} cm voneinander entfernt sind: q<sub>K</sub> = {if:s1 > 0|+|−}{m1} nC, q<sub>L</sub> = {if:s2 > 0|+|−}{m2} nC. Dann schiebt sie die Sonde eines Feldstärkemessgeräts längs der Geraden durch die Mittelpunkte, auch über beide Kugeln hinaus, und liest ab. Die Sonde stört das Feld nicht, die Kugeln gelten als Punktladungen. " + K_DATA),
        statements: [
          { text: T("Ölçerin sıfır gösterdiği konum K ile L arasındadır.", "The position where the meter reads zero lies between K and L.", "Die Stelle, an der das Messgerät null anzeigt, liegt zwischen K und L.") },
          { text: T("Ölçerin sıfır gösterdiği konum {if:t2|K|L} küresine daha yakındır.", "The position where the meter reads zero is closer to sphere {if:t2|K|L}.", "Die Stelle, an der das Messgerät null anzeigt, liegt näher an der Kugel {if:t2|K|L}.") },
          { text: T("Prob şekildeki gibi K ile L'nin tam ortasındayken ölçer {=if(t3, Emid, Ewr)} kN/C gösterir.", "With the probe exactly halfway between K and L, as in the figure, the meter reads {=if(t3, Emid, Ewr)} kN/C.", "Steht die Sonde wie in der Abbildung genau in der Mitte zwischen K und L, zeigt das Messgerät {=if(t3, Emid, Ewr)} kN/C an.") },
        ],
        steps: SN_ADIM("9", T(
          "Ölçer, probun bulunduğu noktadaki bileşke alanın büyüklüğünü gösterir; sıfır okunan konum bileşke alanın sıfır olduğu noktadır.",
          "The meter shows the magnitude of the resultant field at the probe's position; the reading is zero where the resultant field is zero.",
          "Das Messgerät zeigt den Betrag des resultierenden Feldes am Ort der Sonde; null wird dort angezeigt, wo das resultierende Feld null ist.")),
        figure: (v, f) => {
          const s = f.svg(380, 188), kx = 95, lx = 285, mx = 190, y = 44, yR = 68;
          s.add(
            f.rect(40, yR, 300, 8, "obj", 2),
            f.line(kx, y + 12, kx, yR, "ln thick"), f.line(lx, y + 12, lx, yR, "ln thick"),
            f.yuk(kx, y, v.s1, { r: 12, yaziCls: "b" }), f.yuk(lx, y, v.s2, { r: 12, yaziCls: "b" }),
            f.text(kx - 22, y, "K", { cls: "b", a: "end" }), f.text(lx + 22, y, "L", { cls: "b", a: "start" }),
            f.text(kx, 16, SN_YUK(f, v.s1, v.m1, "nC")), f.text(lx, 16, SN_YUK(f, v.s2, v.m2, "nC")),
            f.line(mx, y, mx, 108), f.dot(mx, y, 3),
            f.rect(mx - 50, 108, 100, 30, "obj", 4), f.text(mx, 123, f.t({ tr: "E-ölçer", en: "E-meter", de: "E-Messer" })),
            f.dimH(kx, lx, 176, f.$("d") + " cm"),
          );
          return s;
        },
      },
    ],
  });

  // ---------- 4) Sıralama: doğru üzerindeki K, L, M noktalarında bileşke alan ----------
  // Yükler x = 0 ve x = 4 (birim: d) noktalarında; alan k·q/d² biriminde. İşaretli toplam:
  // E(x) = Q₁·x/|x|³ + Q₂·(x − 4)/|x − 4|³.  'where': büyüklükler belirgin farklı; yanılgı sıralaması
  // (aynı işaret: her yerde toplamak, zıt işaret: her yerde çıkarmak) doğru sıralamadan farklı;
  // aynı/zıt işaret yarı yarıya (op); alanı sıfır olan nokta seyrek (z).
  // Doğru üzerinde iki yük + K, L, M: ray, ayaklar, sayılı cetvel, kare sonda işaretleri ve çerçeve kurguya göre değişir.
  const DOGRU_FIG = (o) => (v, f) => {
    const s = f.svg(400, o.cetvel ? 162 : 130);
    const X = (x) => 30 + (x + 3) * 34, y = 58;
    const lab = (sg, m) => (sg > 0 ? "+" : "−") + (m === 1 ? "" : f.n(m)) + "q";
    const g = o.eski ? 0 : 12;
    if (o.kutu) s.add(f.rect(4, 4, 392, (o.cetvel ? 162 : 130) - 8, "ghost", 8), f.text(392, 15, f.t(o.kutu), { cls: "mut", a: "end" }));
    if (o.ray) s.add(f.rect(14, y - 7, 372, 14, "ghost", 4));
    if (g) { let x0 = 14; for (const c of [X(0), X(4)]) { s.add(f.line(x0, y, c - g, y)); x0 = c + g; } s.add(f.line(x0, y, 386, y)); }
    else s.add(f.line(14, y, 386, y));
    for (let x = -3; x <= 7; x++) if (x !== 0 && x !== 4) s.add(f.line(X(x), y - 5, X(x), y + 5));
    if (o.ayak) for (const x of [0, 4]) s.add(f.line(X(x), y + 12, X(x), y + 24, "ln thick"), f.line(X(x) - 9, y + 24, X(x) + 9, y + 24));
    s.add(
      f.yuk(X(0), y, v.s1, { yaziCls: "b", et: lab(v.s1, v.m1), etDy: o.ayak ? (o.cetvel ? 54 : 42) : 24 }), f.text(X(0), y - 22, "q_1", { cls: "mut" }),
      f.yuk(X(4), y, v.s2, { yaziCls: "b", et: lab(v.s2, v.m2), etDy: o.ayak ? (o.cetvel ? 54 : 42) : 24 }), f.text(X(4), y - 22, "q_2", { cls: "mut" }),
    );
    for (const [k, x] of [["K", v.xK], ["L", v.xL], ["M", v.xM]]) s.add(o.sonda ? f.rect(X(x) - 4, y - 4, 8, 8, "dot") : f.dot(X(x), y, 4), f.text(X(x), y - 18, k, { cls: "b" }));
    if (o.cetvel) for (let x = -3; x <= 7; x++) s.add(f.text(X(x), y + 35, String(x).replace("-", "−"), { cls: "mut", size: 10 }));
    s.add(f.dimH(X(-3), X(-2), y + (o.cetvel ? 68 : 44), "d", true));
    return s;
  };

  add({
    id: "fiz11-ealan-dogru-uzeri-siralama", level: 3,
    vars: {
      m1: { values: [1, 2, 3, 4] }, m2: { values: [1, 2, 3, 4] },
      s1: { values: [1, -1] }, op: { values: [0, 1] },   // op = 1: zıt işaretli yükler
      s2: "if(op, -s1, s1)",
      Q1: "s1 * m1", Q2: "s2 * m2",
      xK: { values: [-3, -2, -1, 1, 2, 3, 5] }, xL: { values: [-2, -1, 1, 2, 3, 5, 6] }, xM: { values: [-1, 1, 2, 3, 5, 6, 7] },
      z: { min: 0, max: 3 },                             // alanın sıfır olduğu nokta yalnız z = 0 iken kalabilir
      EK: "abs(Q1 * xK / pow(abs(xK), 3) + Q2 * (xK - 4) / pow(abs(xK - 4), 3))",
      EL: "abs(Q1 * xL / pow(abs(xL), 3) + Q2 * (xL - 4) / pow(abs(xL - 4), 3))",
      EM: "abs(Q1 * xM / pow(abs(xM), 3) + Q2 * (xM - 4) / pow(abs(xM - 4), 3))",
      NK: "m1 / (xK * xK) + m2 / ((xK - 4) * (xK - 4))",
      NL: "m1 / (xL * xL) + m2 / ((xL - 4) * (xL - 4))",
      NM: "m1 / (xM * xM) + m2 / ((xM - 4) * (xM - 4))",
      DK: "abs(m1 / (xK * xK) - m2 / ((xK - 4) * (xK - 4)))",
      DL: "abs(m1 / (xL * xL) - m2 / ((xL - 4) * (xL - 4)))",
      DM: "abs(m1 / (xM * xM) - m2 / ((xM - 4) * (xM - 4)))",
    },
    where: [
      "xK < xL", "xL < xM",
      "abs(EK - EL) > 0.05 * max(EK, EL)", "abs(EK - EM) > 0.05 * max(EK, EM)", "abs(EL - EM) > 0.05 * max(EL, EM)",
      // Hedeflenen yanılgı sıralaması doğru sıralamadan farklı olmalı. Aynı işaretli yüklerde yanılgı:
      // alanları her yerde toplamak (N); zıt işaretlilerde: alanları her yerde çıkarmak (D).
      "op == 1 or (EK - EL) * (NK - NL) < 0 or (EK - EM) * (NK - NM) < 0 or (EL - EM) * (NL - NM) < 0",
      "op == 0 or (EK - EL) * (DK - DL) < 0 or (EK - EM) * (DK - DM) < 0 or (EL - EM) * (DL - DM) < 0",
      "z == 0 or min(EK, min(EL, EM)) > 0.000001",
    ],
    items: { K: "EK", L: "EL", M: "EM" },
    symbol: "E",
    text: T(
      "Şekildeki doğru, aralıkları d olan eşit bölmelere ayrılmıştır. Doğru üzerine q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q ve q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q yükleri sabitlenmiştir. Doğru üzerindeki K, L ve M noktalarında bu iki yükün oluşturduğu bileşke elektrik alanların büyüklükleri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
      "The line in the figure is divided into equal intervals of length d. Charges q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q and q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q are fixed on the line. How are the magnitudes E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> of the resultant electric field produced by the two charges at points K, L and M on the line related?",
      "Die Gerade in der Abbildung ist in gleiche Abschnitte der Länge d eingeteilt. Auf ihr sind die Ladungen q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q und q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q fest angebracht. Wie verhalten sich die Beträge E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub> des resultierenden elektrischen Feldes der beiden Ladungen in den Punkten K, L und M auf der Geraden?",
    ),
    figure: DOGRU_FIG({ eski: true }),
    // Kurgular: doğru üzerinde yükler; yalıtkan ray, ayaklı küreler + cetvel, kare sondalar, cam levha çerçevesi
    scenarios: [
      { figure: DOGRU_FIG({}) },
      { figure: DOGRU_FIG({ ray: true }), text: T(
        "Yalıtkan bir rayın aralıkları d olan eşit bölmelere ayrılmış şeklini gösteren çizimde, ray üzerine yerleştirilmiş küçük iletken toplardan ikisi, q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q ve q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q yükleriyle yüklenmiş ve sabitlenmiştir. K, L ve M noktalarındaki bileşke elektrik alanların büyüklükleri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
        "In the drawing of an insulating rail divided into equal intervals of length d, two small conducting balls placed on the rail are charged with q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q and q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q and fixed in place. How are the magnitudes E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> of the resultant electric field at points K, L and M related?",
        "In der Zeichnung einer Isolierschiene, die in gleiche Abschnitte der Länge d eingeteilt ist, sind zwei kleine leitende Kugeln auf der Schiene mit q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q und q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q geladen und festgesetzt. Wie verhalten sich die Beträge E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub> des resultierenden elektrischen Feldes in den Punkten K, L und M?") },
      { figure: DOGRU_FIG({ ayak: true, cetvel: true }), text: T(
        "Bir cetvelin aralıkları d olan bölmelerine göre, yalıtkan ayaklar üzerindeki iki küçük küre q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q ve q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q yükleriyle yüklenmiştir; bölmeler çizimde 0'dan başlayarak sayılmıştır. K, L ve M noktalarındaki bileşke elektrik alanların büyüklükleri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
        "Along a ruler with divisions of length d, two small spheres on insulating stands carry charges q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q and q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q; the divisions are numbered in the drawing. How are the magnitudes E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> of the resultant electric field at points K, L and M related?",
        "Entlang eines Lineals mit Teilstrichen im Abstand d tragen zwei kleine Kugeln auf Isolierfüßen die Ladungen q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q und q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q; die Teilstriche sind in der Zeichnung nummeriert. Wie verhalten sich die Beträge E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub> des resultierenden elektrischen Feldes in den Punkten K, L und M?") },
      { figure: DOGRU_FIG({ sonda: true }), text: T(
        "Aralıkları d olan bir doğru boyunca iki yük, q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q ve q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q, sabitlenmiştir. Bir sensör sırasıyla K, L ve M kare işaretleriyle gösterilen noktalara götürülüp alan ölçecektir. K, L ve M noktalarındaki bileşke elektrik alanların büyüklükleri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
        "Two charges, q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q and q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q, are fixed along a line with intervals of length d. A sensor will be taken in turn to the points shown by the square markers K, L and M to measure the field. How are the magnitudes E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> of the resultant electric field at points K, L and M related?",
        "Zwei Ladungen, q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q und q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q, sind entlang einer Geraden mit Abschnitten der Länge d befestigt. Ein Sensor wird nacheinander zu den durch die quadratischen Marken K, L und M gezeigten Punkten gebracht, um das Feld zu messen. Wie verhalten sich die Beträge E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub> des resultierenden elektrischen Feldes in den Punkten K, L und M?") },
      { figure: DOGRU_FIG({ kutu: { tr: "cam levha", en: "glass plate", de: "Glasplatte" }, ray: true, ayak: true }), text: T(
        "Bir cam levhanın üzerine aralıkları d olan bir doğru çizilmiş ve doğru üzerine, yalıtkan ayaklı iki yük q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q ve q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q konulmuştur. K, L ve M noktalarındaki bileşke elektrik alanların büyüklükleri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
        "A line with intervals of length d is drawn on a glass plate, and two charges on insulating stands, q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q and q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q, are placed on it. How are the magnitudes E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> of the resultant electric field at points K, L and M related?",
        "Auf einer Glasplatte ist eine Gerade mit Abschnitten der Länge d gezeichnet, und darauf stehen zwei Ladungen auf Isolierfüßen, q<sub>1</sub> = {if:s1 > 0|+|−}{if:m1 == 1||{m1}}q und q<sub>2</sub> = {if:s2 > 0|+|−}{if:m2 == 1||{m2}}q. Wie verhalten sich die Beträge E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub> des resultierenden elektrischen Feldes in den Punkten K, L und M?") },
    ],
  });

  // ---------- 5) Yazılı: düzgün elektrik alanda asılı kalan yağ damlası ----------
  // m = n · e · E / g  →  m (·10⁻¹⁵ kg) = 16 · n · E4 / 100  (E = E4·10⁴ N/C)
  add({
    id: "yazili-ealan-yag-damlasi", level: 3,
    outcome: "FİZ.11.2.2", beceri: ["FBAB10"],
    vars: {
      n: { min: 2, max: 10 },
      E4: { values: [1, 2, 3, 4, 5, 6, 8] },
      u: { values: [1, 0] },                         // 1: alan yukarı (yük +), 0: aşağı (yük −)
      kk: { values: [0.25, 0.5, 0.75, 1.25, 1.5, 2, 2.5, 3] }, // alan k katına getirilir
      n2: { min: 1, max: 12 },                       // yük değişiminden sonra yük büyüklüğü n2·e
      mm: "16 * n * E4 / 100",                       // ·10⁻¹⁵ kg
      F15: "mm * 10",                                // elektriksel kuvvet = ağırlık (·10⁻¹⁵ N)
      q19: "16 * n / 10",                            // ·10⁻¹⁹ C
      E2: "E4 * n / n2",                             // yeni denge alanı (·10⁴ N/C)
      acc: "10 * abs(kk - 1)",                       // m/s²
    },
    where: ["n2 != n", "abs(E2 * 10 - round(E2 * 10)) < 0.000001", "E2 <= 16"],
    text: T(
      "Bir deneyde, büyüklüğü {E4}·10<sup>4</sup> N/C olan ve düşey doğrultuda {if:u|yukarı|aşağı} yönlü düzgün bir elektrik alan oluşturuluyor. Kütlesi {mm}·10⁻¹⁵ kg olan yüklü küçük bir yağ damlası bu alanda havada hareketsiz asılı kalıyor. (g = 10 m/s², e = 1,6·10<sup>−19</sup> C; havanın kaldırma kuvveti ve sürtünmesi önemsizdir.) Buna göre aşağıdaki soruları cevaplayınız.",
      "In an experiment a uniform vertical electric field of {E4}·10<sup>4</sup> N/C pointing {if:u|upwards|downwards} is set up. A small charged oil drop of mass {mm}·10⁻¹⁵ kg hangs motionless in the air in this field. (g = 10 m/s², e = 1.6·10<sup>−19</sup> C; buoyancy and air resistance are negligible.) Answer the following questions.",
      "In einem Versuch wird ein homogenes, senkrecht nach {if:u|oben|unten} gerichtetes elektrisches Feld von {E4}·10<sup>4</sup> N/C erzeugt. Ein kleines geladenes Öltröpfchen der Masse {mm}·10⁻¹⁵ kg schwebt darin bewegungslos in der Luft. (g = 10 m/s², e = 1,6·10<sup>−19</sup> C; Auftrieb und Luftwiderstand sind vernachlässigbar.) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 4, answer: "q19", decimals: 1, unit: "·10⁻¹⁹ C",
        text: T("Damlanın yükünün büyüklüğü kaç ·10⁻¹⁹ C'dir?", "What is the magnitude of the charge on the drop, in units of 10⁻¹⁹ C?", "Wie groß ist der Betrag der Ladung des Tröpfchens in Einheiten von 10⁻¹⁹ C?"),
        partial: [
          { points: 2, text: T("Dengeden elektriksel kuvvetin ağırlığa eşit olduğunu bulur: F = m·g = {F15}·10⁻¹⁵ N.", "Uses equilibrium to find that the electric force equals the weight: F = m·g = {F15}·10⁻¹⁵ N.", "Folgert aus dem Gleichgewicht, dass die elektrische Kraft gleich der Gewichtskraft ist: F = m·g = {F15}·10⁻¹⁵ N.") },
          { points: 1, text: T("F = q·E bağıntısını yazıp q = F / E biçiminde doğru kurar.", "Writes F = q·E and rearranges it correctly to q = F / E.", "Schreibt F = q·E und formt richtig zu q = F / E um.") },
        ],
        solution: T("Damla dengede: F<sub>e</sub> = m·g = {mm}·10⁻¹⁵ · 10 = {F15}·10<sup>−15</sup> N. q = F / E = {F15}·10<sup>−15</sup> / ({E4}·10<sup>4</sup>) = {q19}·10<sup>−19</sup> C.", "The drop is in equilibrium: F<sub>e</sub> = m·g = {mm}·10⁻¹⁵ · 10 = {F15}·10<sup>−15</sup> N. q = F / E = {F15}·10<sup>−15</sup> / ({E4}·10<sup>4</sup>) = {q19}·10<sup>−19</sup> C.", "Das Tröpfchen ist im Gleichgewicht: F<sub>e</sub> = m·g = {mm}·10⁻¹⁵ · 10 = {F15}·10<sup>−15</sup> N. q = F / E = {F15}·10<sup>−15</sup> / ({E4}·10<sup>4</sup>) = {q19}·10<sup>−19</sup> C."),
      },
      {
        kind: "number", points: 2, answer: "n", decimals: 0, unit: "",
        text: T("Damlanın yükü kaç elektron yükü (e) büyüklüğündedir?", "The charge on the drop equals how many elementary charges (e)?", "Wie vielen Elementarladungen (e) entspricht die Ladung des Tröpfchens?"),
        solution: T("n = q / e = {q19}·10<sup>−19</sup> / (1,6·10<sup>−19</sup>) = {n}. Yük, e'nin tam katıdır (yük kuantlıdır).", "n = q / e = {q19}·10<sup>−19</sup> / (1.6·10<sup>−19</sup>) = {n}. The charge is a whole multiple of e (charge is quantised).", "n = q / e = {q19}·10<sup>−19</sup> / (1,6·10<sup>−19</sup>) = {n}. Die Ladung ist ein ganzzahliges Vielfaches von e (Ladung ist gequantelt)."),
      },
      {
        kind: "select", points: 2, answer: "if(u, 1, 2)",
        options: [T("Pozitif (damlada elektron eksikliği var)", "Positive (the drop has lost electrons)", "Positiv (dem Tröpfchen fehlen Elektronen)"), T("Negatif (damlada elektron fazlalığı var)", "Negative (the drop has extra electrons)", "Negativ (das Tröpfchen hat überschüssige Elektronen)")],
        text: T("Damlanın yükünün işareti nedir?", "What is the sign of the drop's charge?", "Welches Vorzeichen hat die Ladung des Tröpfchens?"),
        solution: T("Elektriksel kuvvet ağırlığı dengelediği için yukarı yönlüdür. Alan {if:u|yukarı yönlü olduğundan kuvvet alanla aynı yönde, yük pozitiftir|aşağı yönlü olduğundan kuvvet alana zıt yönde, yük negatiftir}.", "The electric force balances the weight, so it points upwards. The field points {if:u|upwards, so the force is along the field and the charge is positive|downwards, so the force is opposite to the field and the charge is negative}.", "Die elektrische Kraft gleicht die Gewichtskraft aus und zeigt daher nach oben. Das Feld zeigt nach {if:u|oben, die Kraft also in Feldrichtung: die Ladung ist positiv|unten, die Kraft also gegen das Feld: die Ladung ist negativ}."),
      },
      {
        kind: "number", points: 3, answer: "E2", decimals: 1, unit: "·10⁴ N/C",
        text: T("Bir süre sonra damla, havadaki iyonlarla etkileşerek yük kazanıyor ya da kaybediyor; yükünün işareti aynı kalıyor ve büyüklüğü {n2}e oluyor. Damlanın yine hareketsiz asılı kalması için alanın büyüklüğü kaç ·10⁴ N/C olmalıdır?", "After a while the drop gains or loses charge through collisions with ions in the air; its sign stays the same and its magnitude becomes {n2}e. What must the field strength be, in units of 10⁴ N/C, for the drop to hang motionless again?", "Nach einiger Zeit nimmt das Tröpfchen durch Stöße mit Ionen der Luft Ladung auf oder gibt sie ab; das Vorzeichen bleibt gleich, der Betrag wird {n2}e. Wie groß muss die Feldstärke in Einheiten von 10⁴ N/C sein, damit das Tröpfchen wieder bewegungslos schwebt?"),
        partial: [{ points: 2, text: T("q·E = m·g eşitliğinden, ağırlık değişmediği için alanın yükle ters orantılı olduğunu kullanır (E' = E · {n} / {n2}).", "Uses q·E = m·g: the weight is unchanged, so the field is inversely proportional to the charge (E' = E · {n} / {n2}).", "Nutzt q·E = m·g: Da die Gewichtskraft gleich bleibt, ist das Feld umgekehrt proportional zur Ladung (E' = E · {n} / {n2}).") }],
        solution: T("Ağırlık değişmez: {n}e · E = {n2}e · E' → E' = {E4}·10<sup>4</sup> · {n} / {n2} = {E2}·10<sup>4</sup> N/C. (Yük {if:n2 > n|arttığı için daha zayıf bir alan yeter|azaldığı için daha güçlü bir alan gerekir}.)", "The weight is unchanged: {n}e · E = {n2}e · E' → E' = {E4}·10<sup>4</sup> · {n} / {n2} = {E2}·10<sup>4</sup> N/C. (The charge {if:n2 > n|has grown, so a weaker field is enough|has shrunk, so a stronger field is needed}.)", "Die Gewichtskraft bleibt gleich: {n}e · E = {n2}e · E' → E' = {E4}·10<sup>4</sup> · {n} / {n2} = {E2}·10<sup>4</sup> N/C. (Die Ladung ist {if:n2 > n|größer geworden, also genügt ein schwächeres|kleiner geworden, also ist ein stärkeres} Feld nötig.)"),
      },
      {
        kind: "number", points: 3, answer: "acc", decimals: 1, unit: "m/s²",
        text: T("Damlanın yükü ilk değerinde ({n}e) iken alanın yönü değiştirilmeden büyüklüğü {kk} katına getirilirse damlanın ivmesinin büyüklüğü kaç m/s² olur?", "With the drop carrying its original charge ({n}e), if the field's magnitude is multiplied by {kk} without changing its direction, what is the magnitude of the drop's acceleration, in m/s²?", "Trägt das Tröpfchen seine ursprüngliche Ladung ({n}e) und wird der Betrag des Feldes ohne Richtungsänderung mit {kk} multipliziert, wie groß ist dann der Betrag der Beschleunigung des Tröpfchens in m/s²?"),
        partial: [{ points: 2, text: T("Net kuvveti F<sub>net</sub> = |q·E' − m·g| olarak doğru kurar.", "Sets up the net force correctly as F<sub>net</sub> = |q·E' − m·g|.", "Stellt die resultierende Kraft richtig als F<sub>res</sub> = |q·E' − m·g| auf.") }],
        solution: T("Yeni elektriksel kuvvet {kk}·m·g olur. F<sub>net</sub> = |{kk} − 1|·m·g → a = F<sub>net</sub> / m = |{kk} − 1| · 10 = {acc} m/s².", "The new electric force is {kk}·m·g. F<sub>net</sub> = |{kk} − 1|·m·g → a = F<sub>net</sub> / m = |{kk} − 1| · 10 = {acc} m/s².", "Die neue elektrische Kraft ist {kk}·m·g. F<sub>res</sub> = |{kk} − 1|·m·g → a = F<sub>res</sub> / m = |{kk} − 1| · 10 = {acc} m/s²."),
      },
      {
        kind: "text",
        text: T("Bir önceki durumda damla hangi yönde harekete başlar? Nedenini damlaya etki eden kuvvetleri karşılaştırarak açıklayınız.", "In the previous situation, in which direction does the drop start to move? Explain by comparing the forces acting on it.", "In welche Richtung setzt sich das Tröpfchen in der vorigen Situation in Bewegung? Begründe mit einem Vergleich der wirkenden Kräfte."),
        model: T("Damla {if:kk > 1|yukarı|aşağı} doğru hızlanarak harekete başlar. Elektriksel kuvvet q·E ile orantılıdır; alan {kk} katına getirilince elektriksel kuvvet ağırlığın {kk} katı olur ve ağırlıktan {if:kk > 1|büyük|küçük} kalır. Net kuvvet {if:kk > 1|yukarı|aşağı} yönlü olduğundan (Newton'un 2. yasası) damla bu yönde a = {acc} m/s² ivmeyle hızlanır.",
          "The drop starts to accelerate {if:kk > 1|upwards|downwards}. The electric force is proportional to q·E; with the field multiplied by {kk} the electric force becomes {kk} times the weight, so it is {if:kk > 1|larger|smaller} than the weight. The net force points {if:kk > 1|upwards|downwards}, so (Newton's second law) the drop speeds up in that direction with a = {acc} m/s².",
          "Das Tröpfchen beginnt sich beschleunigt nach {if:kk > 1|oben|unten} zu bewegen. Die elektrische Kraft ist proportional zu q·E; mit dem {kk}-fachen Feld ist sie das {kk}-Fache der Gewichtskraft und damit {if:kk > 1|größer|kleiner} als diese. Die resultierende Kraft zeigt nach {if:kk > 1|oben|unten}, daher (zweites newtonsches Gesetz) beschleunigt das Tröpfchen in diese Richtung mit a = {acc} m/s²."),
        rubric: [
          { points: 1, text: T("Hareket yönünü ({if:kk > 1|yukarı|aşağı}) doğru belirtir.", "States the direction of motion ({if:kk > 1|upwards|downwards}) correctly.", "Gibt die Bewegungsrichtung ({if:kk > 1|nach oben|nach unten}) richtig an.") },
          { points: 1, text: T("Elektriksel kuvvetin alanla orantılı değiştiğini ve ağırlıkla karşılaştırmasını yapar.", "States that the electric force changes in proportion to the field and compares it with the weight.", "Gibt an, dass sich die elektrische Kraft proportional zum Feld ändert, und vergleicht sie mit der Gewichtskraft.") },
          { points: 1, text: T("Net kuvvetin yönünü Newton'un 2. yasasıyla hareketle ilişkilendirir.", "Links the direction of the net force to the motion using Newton's second law.", "Verknüpft die Richtung der resultierenden Kraft mit der Bewegung (zweites newtonsches Gesetz).") },
        ],
      },
    ],
    // Kurgular: yağ damlası deneyi, silikon yağı damlası (Millikan düzeneği), sis odasında su damlacığı, sprey ile verilen gliserin damlası, mürekkep damlası
    scenarios: [
      {},
      { text: T(
        "Millikan tipi bir düzenekte yatay iki levhanın arasına, düşey doğrultuda {if:u|yukarı|aşağı} bakan ve büyüklüğü {E4}·10<sup>4</sup> N/C olan düzgün alan uygulanıyor. Mikroskop altında izlenen küçük bir silikon yağı damlasının kütlesi {mm}·10⁻¹⁵ kg'dır ve damla alanda duruyor, yani ne yükseliyor ne alçalıyor. (g = 10 m/s², e = 1,6·10<sup>−19</sup> C; kaldırma ve sürtünme yok sayılır.) Soruları yanıtlayınız.",
        "In a Millikan-type set-up a uniform field of {E4}·10<sup>4</sup> N/C pointing {if:u|upwards|downwards} is applied between two horizontal plates. A small silicone-oil drop watched under the microscope has a mass of {mm}·10⁻¹⁵ kg and stays where it is, neither rising nor sinking. (g = 10 m/s², e = 1.6·10<sup>−19</sup> C; buoyancy and friction are ignored.) Answer the questions.",
        "In einer Anordnung nach Millikan wird zwischen zwei waagerechten Platten ein homogenes Feld von {E4}·10<sup>4</sup> N/C angelegt, das senkrecht nach {if:u|oben|unten} zeigt. Ein unter dem Mikroskop beobachtetes kleines Silikonöltröpfchen hat die Masse {mm}·10⁻¹⁵ kg und bleibt an seinem Platz, es steigt nicht und sinkt nicht. (g = 10 m/s², e = 1,6·10<sup>−19</sup> C; Auftrieb und Reibung werden vernachlässigt.) Beantworte die Fragen.") },
      { text: T(
        "Bir sis odasının tabanındaki iki yatay levha, aralarında {if:u|yukarı|aşağı} yönlü, {E4}·10<sup>4</sup> N/C şiddetinde düzgün bir düşey alan oluşturur. Odada yoğuşan yüklü bir su damlacığı, {mm}·10⁻¹⁵ kg kütlesiyle bu alanda havada dengede kalır. (Yer çekimi ivmesi 10 m/s², elektron yükü 1,6·10<sup>−19</sup> C; hava kaldırması ve sürtünmesi önemsizdir.) Soruları cevaplayınız.",
        "Two horizontal plates at the bottom of a cloud chamber produce a uniform vertical field of {E4}·10<sup>4</sup> N/C pointing {if:u|upwards|downwards} between them. A charged water droplet condensing in the chamber, with a mass of {mm}·10⁻¹⁵ kg, stays in equilibrium in the air in this field. (Gravitational acceleration 10 m/s², elementary charge 1.6·10<sup>−19</sup> C; air buoyancy and friction are negligible.) Answer the questions.",
        "Zwei waagerechte Platten am Boden einer Nebelkammer erzeugen zwischen sich ein homogenes senkrechtes Feld von {E4}·10<sup>4</sup> N/C, das nach {if:u|oben|unten} zeigt. Ein in der Kammer kondensiertes geladenes Wassertröpfchen mit der Masse {mm}·10⁻¹⁵ kg bleibt in diesem Feld in der Luft im Gleichgewicht. (Fallbeschleunigung 10 m/s², Elementarladung 1,6·10<sup>−19</sup> C; Luftauftrieb und Reibung sind vernachlässigbar.) Beantworte die Fragen.") },
      { text: T(
        "Kapalı bir hücrede düşey, {if:u|yukarı|aşağı} yönlü ve {E4}·10<sup>4</sup> N/C büyüklüğünde bir elektrik alan vardır. Hücreye bir spreyle püskürtülen gliserin damlacıklarından biri, {mm}·10⁻¹⁵ kg kütlesiyle bu alanda hiç hareket etmeden asılı kalır. (g = 10 m/s², e = 1,6·10<sup>−19</sup> C; hava kaldırması ve direnci ihmal edilir.) Aşağıdaki soruları çözünüz.",
        "A closed cell contains a vertical electric field of {E4}·10<sup>4</sup> N/C pointing {if:u|upwards|downwards}. One of the glycerine droplets sprayed into the cell, with a mass of {mm}·10⁻¹⁵ kg, hangs in this field without moving at all. (g = 10 m/s², e = 1.6·10<sup>−19</sup> C; air buoyancy and drag are neglected.) Solve the following questions.",
        "In einer geschlossenen Zelle herrscht ein senkrechtes elektrisches Feld von {E4}·10<sup>4</sup> N/C, das nach {if:u|oben|unten} zeigt. Eines der in die Zelle gesprühten Glyzerintröpfchen mit der Masse {mm}·10⁻¹⁵ kg schwebt in diesem Feld, ohne sich zu bewegen. (g = 10 m/s², e = 1,6·10<sup>−19</sup> C; Luftauftrieb und Widerstand werden vernachlässigt.) Löse die folgenden Aufgaben.") },
      { text: T(
        "Bir mürekkep püskürtme laboratuvarında yatay iki levha arasında {if:u|yukarı|aşağı} doğru, {E4}·10<sup>4</sup> N/C'lik düşey düzgün alan kurulmuştur. Tabancadan çıkan ve {mm}·10⁻¹⁵ kg kütleli olan yüklü mürekkep damlası bu alanda havada kıpırdamadan durur. (g = 10 m/s², e = 1,6·10<sup>−19</sup> C; kaldırma ve sürtünme önemsizdir.) Soruları cevaplayınız.",
        "In an inkjet laboratory a vertical uniform field of {E4}·10<sup>4</sup> N/C pointing {if:u|upwards|downwards} is set up between two horizontal plates. A charged ink drop leaving the gun, of mass {mm}·10⁻¹⁵ kg, stays motionless in the air in this field. (g = 10 m/s², e = 1.6·10<sup>−19</sup> C; buoyancy and friction are negligible.) Answer the questions.",
        "In einem Tintenstrahl-Labor ist zwischen zwei waagerechten Platten ein senkrechtes homogenes Feld von {E4}·10<sup>4</sup> N/C aufgebaut, das nach {if:u|oben|unten} zeigt. Ein aus der Pistole kommendes geladenes Tintentröpfchen der Masse {mm}·10⁻¹⁵ kg verharrt in diesem Feld regungslos in der Luft. (g = 10 m/s², e = 1,6·10<sup>−19</sup> C; Auftrieb und Reibung sind vernachlässigbar.) Beantworte die Fragen.") },
    ],
  });

  QB.solve({
    "fiz11-ealan-dik-ortay-bileske": {
      tr: [
        "Her yükün P'ye uzaklığı (Pisagor): r = √({a}² + {h}²) = {r} cm = {=r/100} m. Yüklerin büyüklükleri eşit olduğundan P'deki alanlarının büyüklükleri de eşittir.",
        "E<sub>1</sub> = k·q / r² = 9·10<sup>9</sup> · {q}·10<sup>−6</sup> / {=r/100}² {if:ex|=|≈} {E1:1} kN/C (her biri).",
        "Yön: Pozitif yükün alanı yükten dışarı, negatif yükünki yüke doğrudur. {if:sg > 0|Yükler aynı işaretli: AB'ye paralel bileşenler birbirini götürür, OP doğrultusundaki bileşenler toplanır. Bu bileşen E<sub>1</sub> · cos θ = E<sub>1</sub> · OP / r = E<sub>1</sub> · {h} / {r}.|Yükler zıt işaretli: OP doğrultusundaki bileşenler birbirini götürür, AB'ye paralel bileşenler toplanır. Bu bileşen E<sub>1</sub> · AO / r = E<sub>1</sub> · {a} / {r}.}",
        "E<sub>P</sub> = 2 · E<sub>1</sub> · {if:sg > 0|{h}|{a}} / {r} {if:ex|=|≈} {ans:1} kN/C. (Sık hatalar: büyüklükleri doğrudan toplamak, 2·E<sub>1</sub> {if:ex|=|≈} {=2*E1:1} kN/C; yanlış bileşeni almak; alanları birbirine dik sanmak.)",
      ],
      en: [
        "Distance from each charge to P (Pythagoras): r = √({a}² + {h}²) = {r} cm = {=r/100} m. The charges have equal magnitudes, so their fields at P are equally strong.",
        "E<sub>1</sub> = k·q / r² = 9·10<sup>9</sup> · {q}·10<sup>−6</sup> / {=r/100}² {if:ex|=|≈} {E1:1} kN/C (each).",
        "Direction: the field of a positive charge points away from it, that of a negative charge towards it. {if:sg > 0|The charges have the same sign: the components parallel to AB cancel and the components along OP add. Each is E<sub>1</sub> · cos θ = E<sub>1</sub> · OP / r = E<sub>1</sub> · {h} / {r}.|The charges have opposite signs: the components along OP cancel and the components parallel to AB add. Each is E<sub>1</sub> · AO / r = E<sub>1</sub> · {a} / {r}.}",
        "E<sub>P</sub> = 2 · E<sub>1</sub> · {if:sg > 0|{h}|{a}} / {r} {if:ex|=|≈} {ans:1} kN/C. (Common mistakes: adding the magnitudes directly, 2·E<sub>1</sub> {if:ex|=|≈} {=2*E1:1} kN/C; taking the wrong component; treating the fields as perpendicular.)",
      ],
      de: [
        "Abstand jeder Ladung von P (Pythagoras): r = √({a}² + {h}²) = {r} cm = {=r/100} m. Die Ladungen sind betragsgleich, also auch ihre Felder in P.",
        "E<sub>1</sub> = k·q / r² = 9·10<sup>9</sup> · {q}·10<sup>−6</sup> / {=r/100}² {if:ex|=|≈} {E1:1} kN/C (jeweils).",
        "Richtung: Das Feld einer positiven Ladung zeigt von ihr weg, das einer negativen zu ihr hin. {if:sg > 0|Gleichnamige Ladungen: Die Komponenten parallel zu AB heben sich auf, die Komponenten längs OP addieren sich. Jede ist E<sub>1</sub> · cos θ = E<sub>1</sub> · OP / r = E<sub>1</sub> · {h} / {r}.|Ungleichnamige Ladungen: Die Komponenten längs OP heben sich auf, die Komponenten parallel zu AB addieren sich. Jede ist E<sub>1</sub> · AO / r = E<sub>1</sub> · {a} / {r}.}",
        "E<sub>P</sub> = 2 · E<sub>1</sub> · {if:sg > 0|{h}|{a}} / {r} {if:ex|=|≈} {ans:1} kN/C. (Häufige Fehler: die Beträge direkt addieren, 2·E<sub>1</sub> {if:ex|=|≈} {=2*E1:1} kN/C; die falsche Komponente nehmen; die Felder für senkrecht halten.)",
      ],
    },
    "fiz11-ealan-levha-proton-sapma": {
      tr: [
        "Levhalar arasındaki düzgün alan: E = V / d = {V} / {=d/100} {if:d == 3|≈|=} {=V*100/d:0} V/m.",
        "Protonun levhalara dik ivmesi: a = q·E / m = (q/m) · E = 1·10<sup>8</sup> · {=V*100/d:0} {if:d == 3|≈|=} {=V/d:2}·10<sup>10</sup> m/s².",
        "Levhalara paralel doğrultuda kuvvet yoktur, hız sabit kalır: levhalar arasında geçen süre t = L / v<sub>0</sub> = {=L/100} / ({v0}·10<sup>5</sup>) {if:abs(L / v0 * 1000 - round(L / v0 * 1000)) < 0.000001|=|≈} {=L/v0:3}·10<sup>−7</sup> s.",
        "Dik doğrultuda ilk hız sıfırdır: y = ½ · a · t² = ½ · {=V/d:2}·10<sup>10</sup> · ({=L/v0:3}·10<sup>−7</sup>)² {if:abs(y * 100 - round(y * 100)) < 0.000001|=|≈} {=y/1000:6} m {if:abs(y * 100 - round(y * 100)) < 0.000001|=|≈} {y:2} mm.",
        "Kontrol: {y:2} mm, levhalar arası yarı uzaklıktan ({=5*d} mm) küçük; proton levhaya çarpmadan çıkar. (Sık hatalar: ½'yi unutmak; levha boyu ile levha aralığını karıştırmak; sapma yerine levhaya kalan uzaklığı ({=5*d} − {y:2} = {=5*d-y:2} mm) vermek.)",
      ],
      en: [
        "Uniform field between the plates: E = V / d = {V} / {=d/100} {if:d == 3|≈|=} {=V*100/d:0} V/m.",
        "Acceleration of the proton perpendicular to the plates: a = q·E / m = (q/m) · E = 1·10<sup>8</sup> · {=V*100/d:0} {if:d == 3|≈|=} {=V/d:2}·10<sup>10</sup> m/s².",
        "There is no force parallel to the plates, so that velocity stays constant: time between the plates t = L / v<sub>0</sub> = {=L/100} / ({v0}·10<sup>5</sup>) {if:abs(L / v0 * 1000 - round(L / v0 * 1000)) < 0.000001|=|≈} {=L/v0:3}·10<sup>−7</sup> s.",
        "The initial perpendicular velocity is zero: y = ½ · a · t² = ½ · {=V/d:2}·10<sup>10</sup> · ({=L/v0:3}·10<sup>−7</sup>)² {if:abs(y * 100 - round(y * 100)) < 0.000001|=|≈} {=y/1000:6} m {if:abs(y * 100 - round(y * 100)) < 0.000001|=|≈} {y:2} mm.",
        "Check: {y:2} mm is less than half the plate separation ({=5*d} mm), so the proton leaves without hitting a plate. (Common mistakes: forgetting the ½; mixing up the plate length and the separation; giving the remaining distance to the plate ({=5*d} − {y:2} = {=5*d-y:2} mm) instead of the deflection.)",
      ],
      de: [
        "Homogenes Feld zwischen den Platten: E = U / d = {V} / {=d/100} {if:d == 3|≈|=} {=V*100/d:0} V/m.",
        "Beschleunigung des Protons senkrecht zu den Platten: a = q·E / m = (q/m) · E = 1·10<sup>8</sup> · {=V*100/d:0} {if:d == 3|≈|=} {=V/d:2}·10<sup>10</sup> m/s².",
        "Parallel zu den Platten wirkt keine Kraft, diese Geschwindigkeit bleibt konstant: Zeit zwischen den Platten t = L / v<sub>0</sub> = {=L/100} / ({v0}·10<sup>5</sup>) {if:abs(L / v0 * 1000 - round(L / v0 * 1000)) < 0.000001|=|≈} {=L/v0:3}·10<sup>−7</sup> s.",
        "Senkrecht dazu ist die Anfangsgeschwindigkeit null: y = ½ · a · t² = ½ · {=V/d:2}·10<sup>10</sup> · ({=L/v0:3}·10<sup>−7</sup>)² {if:abs(y * 100 - round(y * 100)) < 0.000001|=|≈} {=y/1000:6} m {if:abs(y * 100 - round(y * 100)) < 0.000001|=|≈} {y:2} mm.",
        "Kontrolle: {y:2} mm ist kleiner als der halbe Plattenabstand ({=5*d} mm); das Proton verlässt den Bereich, ohne eine Platte zu treffen. (Häufige Fehler: das ½ vergessen; Plattenlänge und Plattenabstand verwechseln; statt der Ablenkung den restlichen Abstand zur Platte ({=5*d} − {y:2} = {=5*d-y:2} mm) angeben.)",
      ],
    },
    "fiz11-ealan-sifir-nokta-yargi": {
      tr: [
        "I. Pozitif yükün alanı yükten dışarı, negatif yükünki yüke doğrudur. {if:same|Yükler aynı işaretli: K ile L arasında iki alan zıt yönlüdür ve büyüklükleri eşitlenebilir; sıfır noktası aradadır. Doğru.|Yükler zıt işaretli: K ile L arasında iki alan aynı yönlüdür, toplanır; sıfır noktası dışarıdadır. Yanlış.}",
        "II. Sıfır noktasında k·|q<sub>K</sub>|/x<sub>K</sub>² = k·|q<sub>L</sub>|/x<sub>L</sub>² olmalıdır; bu nedenle nokta büyüklüğü küçük olan yüke ({if:m1 < m2|K|L}) daha yakındır. Yargı {if:t2|K|L} dediği için {if:t2 == (m1 < m2)|doğrudur|yanlıştır}.",
        "III. Orta noktada her yüke uzaklık {=d/2} cm = {=d/200} m'dir. Birim yük (1 μC) için alan k·10<sup>−6</sup> / {=d/200}² = {c} kN/C. {if:same|Aynı işaretli yüklerde orta noktadaki alanlar zıt yönlüdür: E = {c} · ({=max(m1, m2)} − {=min(m1, m2)})|Zıt işaretli yüklerde orta noktadaki alanlar aynı yönlüdür: E = {c} · ({m1} + {m2})} = {Emid} kN/C. Yargıdaki değer {=if(t3, Emid, Ewr)} kN/C olduğundan {if:t3|doğrudur|yanlıştır}.",
      ],
      en: [
        "I. The field of a positive charge points away from it, that of a negative charge towards it. {if:same|The charges have the same sign: between K and L the two fields point in opposite directions and can be equal in size, so the zero point lies between them. True.|The charges have opposite signs: between K and L the two fields point the same way and add, so the zero point lies outside. False.}",
        "II. At the zero point k·|q<sub>K</sub>|/x<sub>K</sub>² = k·|q<sub>L</sub>|/x<sub>L</sub>², so the point is closer to the charge of smaller magnitude ({if:m1 < m2|K|L}). The statement says {if:t2|K|L}, so it is {if:t2 == (m1 < m2)|true|false}.",
        "III. At the midpoint each charge is {=d/2} cm = {=d/200} m away. For a unit charge (1 μC) the field is k·10<sup>−6</sup> / {=d/200}² = {c} kN/C. {if:same|For like charges the fields at the midpoint are opposite: E = {c} · ({=max(m1, m2)} − {=min(m1, m2)})|For unlike charges the fields at the midpoint point the same way: E = {c} · ({m1} + {m2})} = {Emid} kN/C. The statement gives {=if(t3, Emid, Ewr)} kN/C, so it is {if:t3|true|false}.",
      ],
      de: [
        "I. Das Feld einer positiven Ladung zeigt von ihr weg, das einer negativen zu ihr hin. {if:same|Gleichnamige Ladungen: Zwischen K und L sind die beiden Felder entgegengesetzt gerichtet und können gleich groß sein; der Nullpunkt liegt dazwischen. Richtig.|Ungleichnamige Ladungen: Zwischen K und L zeigen beide Felder in dieselbe Richtung und addieren sich; der Nullpunkt liegt außerhalb. Falsch.}",
        "II. Im Nullpunkt gilt k·|q<sub>K</sub>|/x<sub>K</sub>² = k·|q<sub>L</sub>|/x<sub>L</sub>²; der Punkt liegt also näher an der betragsmäßig kleineren Ladung ({if:m1 < m2|K|L}). Die Aussage nennt {if:t2|K|L} und ist daher {if:t2 == (m1 < m2)|richtig|falsch}.",
        "III. Im Mittelpunkt ist jede Ladung {=d/2} cm = {=d/200} m entfernt. Für 1 μC beträgt das Feld k·10<sup>−6</sup> / {=d/200}² = {c} kN/C. {if:same|Bei gleichnamigen Ladungen sind die Felder im Mittelpunkt entgegengesetzt: E = {c} · ({=max(m1, m2)} − {=min(m1, m2)})|Bei ungleichnamigen Ladungen zeigen die Felder im Mittelpunkt in dieselbe Richtung: E = {c} · ({m1} + {m2})} = {Emid} kN/C. Die Aussage nennt {=if(t3, Emid, Ewr)} kN/C und ist daher {if:t3|richtig|falsch}.",
      ],
    },
    "fiz11-ealan-dogru-uzeri-siralama": {
      tr: [
        "Alanı k·q/d² biriminde hesaplayalım. Bir yükün alanı uzaklığın karesiyle ters orantılıdır; pozitif yükün alanı yükten dışarı, negatif yükünki yüke doğrudur. Sağa doğru yönü pozitif alalım.",
        "K noktası: q<sub>1</sub> uzaklığı {if:abs(xK) == 1|d|{=abs(xK)}d}, q<sub>2</sub> uzaklığı {if:abs(xK - 4) == 1|d|{=abs(xK - 4)}d}. İşaretli alanlar (sağa +): E<sub>1</sub> = {=Q1 * xK / pow(abs(xK), 3):3}, E<sub>2</sub> = {=Q2 * (xK - 4) / pow(abs(xK - 4), 3):3} → E<sub>K</sub> = |E<sub>1</sub> + E<sub>2</sub>| = {EK:3} k·q/d².",
        "L noktası: q<sub>1</sub> uzaklığı {if:abs(xL) == 1|d|{=abs(xL)}d}, q<sub>2</sub> uzaklığı {if:abs(xL - 4) == 1|d|{=abs(xL - 4)}d}. İşaretli alanlar (sağa +): E<sub>1</sub> = {=Q1 * xL / pow(abs(xL), 3):3}, E<sub>2</sub> = {=Q2 * (xL - 4) / pow(abs(xL - 4), 3):3} → E<sub>L</sub> = |E<sub>1</sub> + E<sub>2</sub>| = {EL:3} k·q/d².",
        "M noktası: q<sub>1</sub> uzaklığı {if:abs(xM) == 1|d|{=abs(xM)}d}, q<sub>2</sub> uzaklığı {if:abs(xM - 4) == 1|d|{=abs(xM - 4)}d}. İşaretli alanlar (sağa +): E<sub>1</sub> = {=Q1 * xM / pow(abs(xM), 3):3}, E<sub>2</sub> = {=Q2 * (xM - 4) / pow(abs(xM - 4), 3):3} → E<sub>M</sub> = |E<sub>1</sub> + E<sub>2</sub>| = {EM:3} k·q/d².",
        "Bu değerler karşılaştırılarak sıralama bulunur. (Sık hata: yönlere bakmadan {if:op|zıt işaretli yüklerin alanlarını her noktada birbirinden çıkarmak; bu yolla K: {DK:3}; L: {DL:3}; M: {DM:3}|iki yükün alanlarının büyüklüklerini her noktada toplamak; bu yolla K: {NK:3}; L: {NL:3}; M: {NM:3}} bulunur ve sıralama değişir. Aynı işaretli yüklerin alanları yalnız yüklerin arasında, zıt işaretlilerinki yalnız dışında zıt yönlüdür.)",
      ],
      en: [
        "Work in units of k·q/d². The field of a charge is inversely proportional to the square of the distance; it points away from a positive charge and towards a negative one. Take the direction to the right as positive.",
        "Point K: distance {if:abs(xK) == 1|d|{=abs(xK)}d} from q<sub>1</sub>, {if:abs(xK - 4) == 1|d|{=abs(xK - 4)}d} from q<sub>2</sub>. Signed fields (right +): E<sub>1</sub> = {=Q1 * xK / pow(abs(xK), 3):3}, E<sub>2</sub> = {=Q2 * (xK - 4) / pow(abs(xK - 4), 3):3} → E<sub>K</sub> = |E<sub>1</sub> + E<sub>2</sub>| = {EK:3} k·q/d².",
        "Point L: distance {if:abs(xL) == 1|d|{=abs(xL)}d} from q<sub>1</sub>, {if:abs(xL - 4) == 1|d|{=abs(xL - 4)}d} from q<sub>2</sub>. Signed fields (right +): E<sub>1</sub> = {=Q1 * xL / pow(abs(xL), 3):3}, E<sub>2</sub> = {=Q2 * (xL - 4) / pow(abs(xL - 4), 3):3} → E<sub>L</sub> = |E<sub>1</sub> + E<sub>2</sub>| = {EL:3} k·q/d².",
        "Point M: distance {if:abs(xM) == 1|d|{=abs(xM)}d} from q<sub>1</sub>, {if:abs(xM - 4) == 1|d|{=abs(xM - 4)}d} from q<sub>2</sub>. Signed fields (right +): E<sub>1</sub> = {=Q1 * xM / pow(abs(xM), 3):3}, E<sub>2</sub> = {=Q2 * (xM - 4) / pow(abs(xM - 4), 3):3} → E<sub>M</sub> = |E<sub>1</sub> + E<sub>2</sub>| = {EM:3} k·q/d².",
        "Compare these values to get the order. (Common mistake: ignoring the directions and {if:op|subtracting the fields of the unlike charges everywhere; that gives K: {DK:3}; L: {DL:3}; M: {DM:3}|adding the magnitudes of the two fields everywhere; that gives K: {NK:3}; L: {NL:3}; M: {NM:3}} and a different order. The fields of like charges point in opposite directions only between the charges; those of unlike charges only outside them.)",
      ],
      de: [
        "Rechne in Einheiten von k·q/d². Das Feld einer Ladung ist umgekehrt proportional zum Quadrat des Abstands; es zeigt von einer positiven Ladung weg und zu einer negativen hin. Die Richtung nach rechts sei positiv.",
        "Punkt K: Abstand {if:abs(xK) == 1|d|{=abs(xK)}d} von q<sub>1</sub>, {if:abs(xK - 4) == 1|d|{=abs(xK - 4)}d} von q<sub>2</sub>. Vorzeichenbehaftete Felder (rechts +): E<sub>1</sub> = {=Q1 * xK / pow(abs(xK), 3):3}, E<sub>2</sub> = {=Q2 * (xK - 4) / pow(abs(xK - 4), 3):3} → E<sub>K</sub> = |E<sub>1</sub> + E<sub>2</sub>| = {EK:3} k·q/d².",
        "Punkt L: Abstand {if:abs(xL) == 1|d|{=abs(xL)}d} von q<sub>1</sub>, {if:abs(xL - 4) == 1|d|{=abs(xL - 4)}d} von q<sub>2</sub>. Vorzeichenbehaftete Felder (rechts +): E<sub>1</sub> = {=Q1 * xL / pow(abs(xL), 3):3}, E<sub>2</sub> = {=Q2 * (xL - 4) / pow(abs(xL - 4), 3):3} → E<sub>L</sub> = |E<sub>1</sub> + E<sub>2</sub>| = {EL:3} k·q/d².",
        "Punkt M: Abstand {if:abs(xM) == 1|d|{=abs(xM)}d} von q<sub>1</sub>, {if:abs(xM - 4) == 1|d|{=abs(xM - 4)}d} von q<sub>2</sub>. Vorzeichenbehaftete Felder (rechts +): E<sub>1</sub> = {=Q1 * xM / pow(abs(xM), 3):3}, E<sub>2</sub> = {=Q2 * (xM - 4) / pow(abs(xM - 4), 3):3} → E<sub>M</sub> = |E<sub>1</sub> + E<sub>2</sub>| = {EM:3} k·q/d².",
        "Aus dem Vergleich dieser Werte folgt die Reihenfolge. (Häufiger Fehler: ohne Blick auf die Richtungen {if:op|die Felder der ungleichnamigen Ladungen überall voneinander abziehen; das ergibt K: {DK:3}; L: {DL:3}; M: {DM:3}|die Beträge der beiden Felder überall addieren; das ergibt K: {NK:3}; L: {NL:3}; M: {NM:3}} und eine andere Reihenfolge. Die Felder gleichnamiger Ladungen sind nur zwischen den Ladungen entgegengesetzt, die ungleichnamiger nur außerhalb.)",
      ],
    },
  });
})();
