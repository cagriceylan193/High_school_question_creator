// FİZİK · kaldırma kuvveti (9. sınıf, açık uçlu) — #403: 10'un altındaki hücreyi tamamlama.
//   yazili-kaldirma-balon-en-buyuk-yuk (aile "kaldirma-balon-yazili"): gazlarda kaldırma kuvveti, taşınabilecek en büyük yük
//   yazili-kaldirma-yuzen-blok-en-buyuk-yuk (aile "kaldirma-yuzen-yuk-yazili"): yüzen cismin üstüne konabilecek en büyük yük
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s²; cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile403.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));
  const r2 = (e) => `abs((${e}) * 100 - round((${e}) * 100)) < 0.000001`;

  // ======================= balon: F_k = d_hava · V · g; en büyük yük = F_k − (gaz + kılıf) ağırlığı =======================
  {
    // şekil: balon (boyut hacimle ölçekli) + ip + sepet; sağda değerler
    const balonFig = (f, v, o) => {
      const s = f.svg(340, 200), R = o.R, cx = 100, cy = 20 + R;
      s.add(o.zemin ? f.ground(20, 190, 190) : "", f.balonSekli(cx, cy, R * 0.85, R, { ip: 150 - cy - R + 14, sepet: true, et: o.et }));
      if (o.dag) s.add(f.ground(20, 190, 190), f.poly([[206, 190], [262, 154], [318, 190]], "thin"));
      o.not.forEach((t, i) => s.add(f.text(196, 30 + 22 * i, t, { a: "start", halo: true })));
      return s;
    };
    QB.add({
      id: "yazili-kaldirma-balon-en-buyuk-yuk", subject: "fizik", topic: "kaldirma", grade: 9, level: 2,
      aile: "kaldirma-balon-yazili", type: "yazili", outcome: "FİZ.9.3.6",
      parts: [
        { kind: "number", points: 2, unit: U("N"), answer: "Fk", decimals: 1,
          partial: [{ points: 1, text: L3("Kaldırma kuvvetinde dışarıdaki havanın özkütlesini kullanır.", "Uses the density of the surrounding air for the buoyant force.", "Verwendet für den Auftrieb die Dichte der umgebenden Luft.") }],
          text: L3("Havanın balona uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 m/s²)", "What is the buoyant force of the air on the balloon, in N? (g = 10 m/s²)", "Wie groß ist die Auftriebskraft der Luft auf den Ballon, in N? (g = 10 m/s²)"),
          solution: L3("F_k = d_hava · V · g = {dh} kg/m³ · {V} m³ · 10 m/s² = {Fk} N.", "F_b = d_air · V · g = {dh} kg/m³ · {V} m³ · 10 m/s² = {Fk} N.", "F_A = d_Luft · V · g = {dh} kg/m³ · {V} m³ · 10 m/s² = {Fk} N.") },
        { kind: "number", points: 3, unit: U("kg"), answer: "my", decimals: 2,
          partial: [{ points: 1, text: L3("Balonun içindeki gazın kütlesini d_gaz · V ile bulur.", "Finds the mass of the gas inside as d_gas · V.", "Bestimmt die Masse des Gases im Ballon als d_Gas · V.") }, { points: 1, text: L3("Yükselme sınırında kuvvetleri dengeye yazar.", "Writes the forces in balance at the limit of rising.", "Setzt an der Grenze des Aufsteigens das Kräftegleichgewicht an.") }],
          text: L3("Balon yerden yükselebilmek için en fazla kaç kg yük taşıyabilir?", "What is the largest load, in kg, the balloon can carry and still rise?", "Welche Last in kg kann der Ballon höchstens tragen und noch aufsteigen?"),
          solution: L3("Gazın kütlesi {dg} · {V} = {=mg:2} kg. Yükselme sınırında F_k = (m_gaz + m_kılıf + m_yük) · g: m_yük = {Fk}/10 − {=mg:2} − {mk} = {my} kg.",
            "Mass of the gas: {dg} · {V} = {=mg:2} kg. At the limit F_b = (m_gas + m_envelope + m_load) · g: m_load = {Fk}/10 − {=mg:2} − {mk} = {my} kg.",
            "Masse des Gases: {dg} · {V} = {=mg:2} kg. An der Grenze gilt F_A = (m_Gas + m_Hülle + m_Last) · g: m_Last = {Fk}/10 − {=mg:2} − {mk} = {my} kg.") },
        { kind: "text", points: 2,
          text: L3("Balonun içindeki gazın özkütlesinin çevredeki havanınkinden küçük olması neden gereklidir? Açıklayınız.", "Why must the gas inside the balloon be less dense than the surrounding air? Explain.", "Warum muss das Gas im Ballon eine kleinere Dichte haben als die umgebende Luft? Erklären Sie."),
          model: L3("Kaldırma kuvveti balonun yer değiştirdiği havanın ağırlığına eşittir. Gaz havadan hafifse bu kuvvet gazın ağırlığından büyük olur; aradaki fark kılıfı ve yükü taşır. Gaz havayla aynı özkütlede olsaydı fark sıfır olur, balon hiçbir yük kaldıramazdı.",
            "The buoyant force equals the weight of the air the balloon displaces. If the gas is lighter than air, this force exceeds the gas's weight; the difference carries the envelope and the load. With gas as dense as air the difference would be zero and the balloon could lift nothing.",
            "Der Auftrieb ist gleich dem Gewicht der verdrängten Luft. Ist das Gas leichter als Luft, übersteigt diese Kraft das Gewicht des Gases; der Unterschied trägt Hülle und Last. Bei gleicher Dichte wäre der Unterschied null, und der Ballon könnte nichts heben."),
          rubric: [{ points: 1, text: L3("Kaldırma kuvvetini yer değiştiren havanın ağırlığı olarak açıklar.", "Explains the buoyant force as the weight of the displaced air.", "Erklärt den Auftrieb als Gewicht der verdrängten Luft.") },
            { points: 1, text: L3("Taşınabilecek yükün kaldırma kuvveti ile gazın ağırlığı arasındaki farktan geldiğini belirtir.", "States that the load capacity comes from the difference between buoyancy and the gas's weight.", "Gibt an, dass die Tragfähigkeit aus dem Unterschied zwischen Auftrieb und Gasgewicht kommt.") }] },
      ],
      scenarios: [
        { // k1 meteoroloji balonu (helyum), deniz seviyesi
          vars: { V: { values: [4, 5, 6, 8] }, dh: 1.2, dg: 0.18, mk: { values: [1.2, 1.5, 2] }, Fk: "dh * V * 10", mg: "dg * V", my: "Fk / 10 - mg - mk" },
          where: ["my > 0.5", r2("my")],
          figure: (v, f) => balonFig(f, v, { R: 30 + 4 * v.V, et: "He", zemin: true, not: ["V = " + f.$("V") + " m³", "d_{hava} = " + f.n(1.2, 1) + " kg/m³", "d_{He} = " + f.n(0.18, 2) + " kg/m³", "m_{" + FC(f, "kılıf", "envelope", "Hülle") + "} = " + f.$("mk") + " kg"] }),
          text: X((w) => w("Bir meteoroloji istasyonu, hacmi {V} m³ olan helyum dolu bir balonu ölçüm cihazıyla birlikte göğe bırakacaktır. Balonun kılıfının kütlesi {mk} kg'dır. Havanın özkütlesi 1,2 kg/m³, helyumun özkütlesi 0,18 kg/m³'tür.",
            "A weather station is about to launch a helium balloon of volume {V} m³ carrying a measuring device. The balloon's envelope has a mass of {mk} kg. The density of air is 1.2 kg/m³, that of helium 0.18 kg/m³.",
            "Eine Wetterstation will einen mit Helium gefüllten Ballon von {V} m³ Volumen mit einem Messgerät aufsteigen lassen. Die Hülle hat eine Masse von {mk} kg. Die Dichte der Luft beträgt 1,2 kg/m³, die von Helium 0,18 kg/m³.")),
        },
        { // k2 sıcak hava balonu: içerideki sıcak hava daha az yoğun
          vars: { V: { values: [1500, 2000, 2500] }, dh: 1.2, dg: 0.95, mk: { values: [250, 300, 350] }, Fk: "dh * V * 10", mg: "dg * V", my: "Fk / 10 - mg - mk" },
          where: ["my > 20", r2("my")],
          figure: (v, f) => balonFig(f, v, { R: 64, et: FC(f, "sıcak hava", "hot air", "Heißluft"), zemin: true, not: ["V = " + f.$("V") + " m³", "d_{" + FC(f, "dış hava", "outside air", "Außenluft") + "} = " + f.n(1.2, 1) + " kg/m³", "d_{" + FC(f, "iç hava", "inside air", "Innenluft") + "} = " + f.n(0.95, 2) + " kg/m³", "m_{" + FC(f, "kılıf + sepet", "envelope + basket", "Hülle + Korb") + "} = " + f.$("mk") + " kg"] }),
          text: X((w) => w("Bir sıcak hava balonunun hacmi {V} m³'tür; kılıfı ile sepetinin toplam kütlesi {mk} kg'dır. Brülörle ısıtılan içerideki havanın özkütlesi 0,95 kg/m³, dışarıdaki havanın özkütlesi 1,2 kg/m³'tür.",
            "A hot-air balloon has a volume of {V} m³; its envelope and basket have a total mass of {mk} kg. The air inside, heated by the burner, has a density of 0.95 kg/m³; the outside air has a density of 1.2 kg/m³.",
            "Ein Heißluftballon hat ein Volumen von {V} m³; Hülle und Korb haben zusammen eine Masse von {mk} kg. Die vom Brenner erhitzte Innenluft hat die Dichte 0,95 kg/m³, die Außenluft 1,2 kg/m³.")),
        },
        { // k3 oyuncak balon demeti (helyum): toplam hacim ve kılıflar
          vars: { n: { values: [50, 100, 150] }, Vb: 0.01, V: "n * Vb", dh: 1.2, dg: 0.18, mk: "n * 0.004", Fk: "dh * V * 10", mg: "dg * V", my: "Fk / 10 - mg - mk" },
          where: ["my > 0.05", r2("my")],
          figure: (v, f) => {
            const s = f.svg(340, 200);
            for (let k = 0; k < 7; k++) { const x = 50 + 20 * (k % 4) + (k > 3 ? 10 : 0), y = 30 + (k > 3 ? 26 : 0); s.add(f.balonSekli(x, y, 11, 14, {}), f.line(x, y + 20, 86, 150, "thin")); }
            s.add(f.rect(76, 150, 20, 14, "obj", 2), f.ground(20, 190, 190));
            [FC(f, "balon sayısı: ", "balloons: ", "Ballons: ") + f.$("n"), FC(f, "her biri ", "each ", "je ") + f.n(10) + " L He", FC(f, "her kılıf ", "each skin ", "je Hülle ") + "4 g", "d_{hava} = " + f.n(1.2, 1) + " kg/m³"].forEach((t, i) => s.add(f.text(196, 30 + 22 * i, t, { a: "start", halo: true })));
            return s;
          },
          text: X((w) => w("Bir çocuk, her biri 10 L (0,01 m³) helyumla şişirilmiş {n} oyuncak balonu bir ipte topluyor. Her balonun lastiğinin kütlesi 4 g'dır. Havanın özkütlesi 1,2 kg/m³, helyumun özkütlesi 0,18 kg/m³'tür. (İpin kütlesi önemsizdir; \"balon\" bu sorularda demetin tamamıdır.)",
            "A child ties {n} toy balloons, each filled with 10 L (0.01 m³) of helium, to one string. Each balloon's rubber has a mass of 4 g. The density of air is 1.2 kg/m³, that of helium 0.18 kg/m³. (The string's mass is negligible; \"the balloon\" in these questions means the whole bunch.)",
            "Ein Kind bindet {n} Spielzeugballons, jeder mit 10 L (0,01 m³) Helium gefüllt, an eine Schnur. Das Gummi jedes Ballons hat eine Masse von 4 g. Die Dichte der Luft beträgt 1,2 kg/m³, die von Helium 0,18 kg/m³. (Die Schnur ist masselos; „der Ballon“ meint in diesen Fragen das ganze Bündel.)")),
        },
        { // k4 hidrojenli araştırma balonu
          vars: { V: { values: [10, 12, 15, 20] }, dh: 1.2, dg: 0.09, mk: { values: [3, 4, 5] }, Fk: "dh * V * 10", mg: "dg * V", my: "Fk / 10 - mg - mk" },
          where: ["my > 1", r2("my")],
          figure: (v, f) => balonFig(f, v, { R: 40 + 2 * v.V, et: "H₂", zemin: true, not: ["V = " + f.$("V") + " m³", "d_{hava} = " + f.n(1.2, 1) + " kg/m³", "d_{H₂} = " + f.n(0.09, 2) + " kg/m³", "m_{" + FC(f, "kılıf", "envelope", "Hülle") + "} = " + f.$("mk") + " kg"] }),
          text: X((w) => w("Bir üniversite ekibi, hacmi {V} m³ olan hidrojen dolu bir araştırma balonu hazırlıyor; balonun kılıfının kütlesi {mk} kg'dır. Havanın özkütlesi 1,2 kg/m³, hidrojenin özkütlesi 0,09 kg/m³'tür.",
            "A university team prepares a hydrogen-filled research balloon of volume {V} m³; the envelope has a mass of {mk} kg. The density of air is 1.2 kg/m³, that of hydrogen 0.09 kg/m³.",
            "Ein Universitätsteam bereitet einen mit Wasserstoff gefüllten Forschungsballon von {V} m³ Volumen vor; die Hülle hat eine Masse von {mk} kg. Die Dichte der Luft beträgt 1,2 kg/m³, die von Wasserstoff 0,09 kg/m³.")),
        },
        { // k5 yüksek yaylada (seyrek hava) aynı tür helyum balonu: dış hava 0,9 kg/m³, helyum 0,135 kg/m³
          vars: { V: { values: [4, 5, 6, 8] }, dh: 0.9, dg: 0.135, mk: { values: [1, 1.2, 1.5] }, Fk: "dh * V * 10", mg: "dg * V", my: "Fk / 10 - mg - mk" },
          where: ["my > 0.5", r2("my")],
          figure: (v, f) => balonFig(f, v, { R: 30 + 4 * v.V, et: "He", dag: true, not: [FC(f, "yayla: ", "plateau: ", "Hochebene: ") + "3000 m", "V = " + f.$("V") + " m³", "d_{hava} = " + f.n(0.9, 1) + " kg/m³", "d_{He} = " + f.n(0.135, 3) + " kg/m³", "m_{" + FC(f, "kılıf", "envelope", "Hülle") + "} = " + f.$("mk") + " kg"] }),
          text: X((w) => w("Deniz seviyesinden yaklaşık 3000 m yükseklikteki bir yaylada hava seyrektir: havanın özkütlesi 0,9 kg/m³, balona doldurulan helyumun özkütlesi 0,135 kg/m³'tür. Hacmi {V} m³ olan balonun kılıfının kütlesi {mk} kg'dır.",
            "On a plateau about 3000 m above sea level the air is thin: its density is 0.9 kg/m³, and the helium filled into the balloon has a density of 0.135 kg/m³. The balloon has a volume of {V} m³ and its envelope a mass of {mk} kg.",
            "Auf einer Hochebene etwa 3000 m über dem Meer ist die Luft dünn: ihre Dichte beträgt 0,9 kg/m³, das eingefüllte Helium hat 0,135 kg/m³. Der Ballon hat ein Volumen von {V} m³, seine Hülle eine Masse von {mk} kg.")),
        },
      ],
    });
  }

  // ======================= yüzen blok: üstüne konabilecek en büyük yük =======================
  {
    // şekil: kap/havuz + yüzen cisim (batık oran r) + üstte yük kutusu; sağda değerler
    const yukFig = (f, v, o) => {
      const s = f.svg(340, 196), X0 = 20, W = 170, BY = 52, BH = 110, YB = BY + BH, lh = 70, yT = YB - lh, cx = X0 + W / 2, b = o.obj, yTop = yT - (1 - o.r) * b.h;
      s.add(f.kapSivi(X0, BY, W, BH, lh, { kind: o.kind || "havuz", cls: o.cls || "liq" }), f.cisimSekli(cx, yTop + b.h / 2, b.w, b.h, b.kind),
        f.rect(cx - 12, yTop - 20, 24, 20, "obj", 2), f.text(cx, yTop - 10, "?", { size: 11 }), f.dimV(X0 + W + 8, yTop, yTop + b.h, "H = " + o.H, false, true));
      o.not.forEach((t, i) => s.add(f.text(226, 124 + 22 * i, t, { a: "start", size: 12, halo: true })));
      return s;
    };
    QB.add({
      id: "yazili-kaldirma-yuzen-blok-en-buyuk-yuk", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
      aile: "kaldirma-yuzen-yuk-yazili", type: "yazili", outcome: "FİZ.9.3.6",
      parts: [
        { kind: "number", points: 2, unit: U("cm"), answer: "hb", decimals: 2,
          partial: [{ points: 1, text: L3("Yüzen cisim için ağırlık = kaldırma kuvveti eşitliğini yazar.", "Writes weight = buoyant force for the floating body.", "Setzt für den schwimmenden Körper Gewicht = Auftrieb an.") }],
          text: L3("Cismin üstünde yük yokken cismin sıvıya batan kısmının yüksekliği kaç cm'dir?", "With no load on it, how deep is the body immersed in the liquid, in cm?", "Wie tief taucht der Körper ohne Last in die Flüssigkeit ein, in cm?"),
          solution: L3("d_c · A · H · g = d_s · A · h · g → h = H · d_c / d_s = {H} · {dc} / {ds} = {hb} cm.", "d_b · A · H · g = d_l · A · h · g → h = H · d_b / d_l = {H} · {dc} / {ds} = {hb} cm.", "d_K · A · H · g = d_F · A · h · g → h = H · d_K / d_F = {H} · {dc} / {ds} = {hb} cm.") },
        { kind: "number", points: 3, unit: U("kg"), answer: "my", decimals: 2,
          partial: [{ points: 1, text: L3("Cisim tamamen battığında kaldırma kuvvetini d_s · V · g ile bulur.", "Finds the buoyant force at full immersion as d_l · V · g.", "Bestimmt den Auftrieb bei vollständigem Eintauchen als d_F · V · g.") }, { points: 1, text: L3("Yükü, kaldırma kuvveti ile cismin ağırlığı arasındaki farktan bulur.", "Finds the load from the difference between buoyancy and the body's weight.", "Bestimmt die Last aus dem Unterschied von Auftrieb und Gewicht.") }],
          text: L3("Cismin üst yüzeyi sıvı yüzeyine gelene kadar üstüne en fazla kaç kg yük konabilir? (Yük sıvıya değmez.)", "What is the largest load, in kg, that can be placed on the body until its top surface reaches the liquid surface? (The load does not touch the liquid.)", "Welche Last in kg kann höchstens auf den Körper gelegt werden, bis seine Oberseite die Flüssigkeitsoberfläche erreicht? (Die Last berührt die Flüssigkeit nicht.)"),
          solution: L3("Hacim V = {V} m³. Tam batıkken F_k = {ds} · 1000 · {V} · 10 = {=ds*1000*V*10:0} N; cismin ağırlığı {=dc*1000*V*10:0} N. m_yük = ({ds} − {dc}) · 1000 · {V} = {my} kg.",
            "Volume V = {V} m³. Fully immersed, F_b = {ds} · 1000 · {V} · 10 = {=ds*1000*V*10:0} N; the body's weight is {=dc*1000*V*10:0} N. m_load = ({ds} − {dc}) · 1000 · {V} = {my} kg.",
            "Volumen V = {V} m³. Ganz eingetaucht: F_A = {ds} · 1000 · {V} · 10 = {=ds*1000*V*10:0} N; Gewicht des Körpers {=dc*1000*V*10:0} N. m_Last = ({ds} − {dc}) · 1000 · {V} = {my} kg.") },
        { kind: "text", points: 2,
          text: L3("Aynı cisim özkütlesi daha büyük bir sıvıda kullanılsaydı taşıyabileceği en büyük yük nasıl değişirdi? Nedenini açıklayınız.", "How would the largest load change if the same body were used in a denser liquid? Explain why.", "Wie würde sich die größte Last ändern, wenn derselbe Körper in einer dichteren Flüssigkeit verwendet würde? Begründen Sie."),
          model: L3("Artardı. Cisim tamamen battığında yer değiştirdiği sıvının hacmi aynıdır, ama sıvı daha yoğun olduğundan bu hacmin ağırlığı, yani kaldırma kuvveti büyür. Cismin ağırlığı değişmediğinden aradaki fark, yani taşınabilecek yük artar.",
            "It would increase. At full immersion the body displaces the same volume, but the denser liquid makes that volume heavier, so the buoyant force is larger. The body's weight is unchanged, so the difference, the possible load, grows.",
            "Sie würde zunehmen. Ganz eingetaucht verdrängt der Körper dasselbe Volumen, doch die dichtere Flüssigkeit macht dieses Volumen schwerer, also wird der Auftrieb größer. Das Gewicht des Körpers bleibt gleich, daher wächst der Unterschied, die mögliche Last."),
          rubric: [{ points: 1, text: L3("Yükün artacağını belirtir.", "States that the load increases.", "Gibt an, dass die Last zunimmt.") },
            { points: 1, text: L3("Aynı hacimde daha yoğun sıvının kaldırma kuvvetini artırdığını açıklar.", "Explains that a denser liquid gives more buoyancy for the same volume.", "Erklärt, dass eine dichtere Flüssigkeit bei gleichem Volumen mehr Auftrieb gibt.") }] },
      ],
      scenarios: [
        { // k1 tahta blok, havuz suyu
          vars: { a: { values: [40, 50, 60] }, H: { values: [10, 15, 20] }, dc: { values: [0.5, 0.6, 0.7] }, ds: 1, V: "a * a * H / 1000000", hb: "H * dc / ds", my: "(ds - dc) * 1000 * V" },
          where: [r2("hb"), r2("my"), "my > 0.1"],
          figure: (v, f) => yukFig(f, v, { obj: { kind: "tahta", w: 2 * v.a, h: 2 * v.H }, r: v.dc, H: f.$("H") + " cm", not: [FC(f, "taban ", "base ", "Grundfläche ") + f.$("a") + " cm × " + f.$("a") + " cm", "d_{" + FC(f, "tahta", "wood", "Holz") + "} = " + f.$("dc") + " g/cm³", "d_{su} = " + f.n(1) + " g/cm³"] }),
          text: X((w) => w("Taban kenarları {a} cm × {a} cm, yüksekliği {H} cm olan dikdörtgenler prizması biçimli tahta bir blok, bir havuzun suyunda tabanı yatay olarak yüzüyor. Tahtanın özkütlesi {dc} g/cm³, suyun özkütlesi 1 g/cm³'tür.",
            "A rectangular wooden block with a {a} cm × {a} cm base and a height of {H} cm floats in a pool with its base horizontal. The wood has a density of {dc} g/cm³; water has 1 g/cm³.",
            "Ein quaderförmiger Holzklotz mit {a} cm × {a} cm Grundfläche und {H} cm Höhe schwimmt mit waagerechter Grundfläche in einem Becken. Das Holz hat die Dichte {dc} g/cm³, Wasser 1 g/cm³.")),
        },
        { // k2 köpük yüzme tahtası, havuz suyu
          vars: { a: { values: [40, 50, 60] }, H: { values: [4, 6, 8, 10] }, dc: 0.05, ds: 1, V: "a * a * H / 1000000", hb: "H * dc / ds", my: "(ds - dc) * 1000 * V" },
          where: [r2("hb"), r2("my"), "my > 0.1"],
          figure: (v, f) => yukFig(f, v, { kind: "havuz", obj: { kind: "blok", w: 2.4 * v.a, h: 3 * v.H }, r: 0.08, H: f.$("H") + " cm", not: [FC(f, "taban ", "base ", "Grundfläche ") + f.$("a") + " cm × " + f.$("a") + " cm", "d_{" + FC(f, "köpük", "foam", "Schaum") + "} = " + f.n(0.05, 2) + " g/cm³", "d_{su} = " + f.n(1) + " g/cm³"] }),
          text: X((w) => w("Kenarları {a} cm × {a} cm, kalınlığı {H} cm olan köpük (strafor) bir yüzme tahtası havuzda yüzüyor. Köpüğün özkütlesi 0,05 g/cm³, suyun özkütlesi 1 g/cm³'tür.",
            "A foam swimming board {a} cm × {a} cm in area and {H} cm thick floats in a pool. The foam has a density of 0.05 g/cm³; water has 1 g/cm³.",
            "Ein Schwimmbrett aus Schaumstoff von {a} cm × {a} cm und {H} cm Dicke schwimmt in einem Becken. Der Schaum hat die Dichte 0,05 g/cm³, Wasser 1 g/cm³.")),
        },
        { // k3 buz kalıbı, göl suyu (tatlı su)
          vars: { a: { values: [50, 60, 80] }, H: { values: [20, 25, 30] }, dc: 0.9, ds: 1, V: "a * a * H / 1000000", hb: "H * dc / ds", my: "(ds - dc) * 1000 * V" },
          where: [r2("hb"), r2("my"), "my > 0.1"],
          figure: (v, f) => yukFig(f, v, { kind: "havuz", obj: { kind: "buz", w: 1.8 * v.a, h: 1.6 * v.H }, r: 0.9, H: f.$("H") + " cm", not: [FC(f, "taban ", "base ", "Grundfläche ") + f.$("a") + " cm × " + f.$("a") + " cm", "d_{" + FC(f, "buz", "ice", "Eis") + "} = " + f.n(0.9, 1) + " g/cm³", "d_{su} = " + f.n(1) + " g/cm³"] }),
          text: X((w) => w("Donmuş bir gölden kesilen, taban kenarları {a} cm × {a} cm ve yüksekliği {H} cm olan bir buz kalıbı göldeki açık suda yüzüyor. Buzun özkütlesi 0,9 g/cm³, suyun özkütlesi 1 g/cm³'tür.",
            "An ice block cut from a frozen lake, with a {a} cm × {a} cm base and a height of {H} cm, floats in open water. Ice has a density of 0.9 g/cm³; water has 1 g/cm³.",
            "Ein aus einem zugefrorenen See geschnittener Eisblock mit {a} cm × {a} cm Grundfläche und {H} cm Höhe schwimmt im offenen Wasser. Eis hat die Dichte 0,9 g/cm³, Wasser 1 g/cm³.")),
        },
        { // k4 mantar levha, zeytinyağı (küçük ölçek)
          vars: { a: { values: [10, 20, 25] }, H: { values: [2.5, 5] }, dc: 0.24, ds: 0.8, V: "a * a * H / 1000000", hb: "H * dc / ds", my: "(ds - dc) * 1000 * V" },
          where: [r2("hb"), r2("my"), "my > 0.1"],
          figure: (v, f) => yukFig(f, v, { kind: "beher", cls: "liq2", obj: { kind: "mantar", w: 4.4 * v.a, h: 6 * v.H }, r: 0.3, H: f.$("H") + " cm", not: [FC(f, "taban ", "base ", "Grundfläche ") + f.$("a") + " cm × " + f.$("a") + " cm", "d_{mantar} = " + f.n(0.24, 2) + " g/cm³", "d_{yağ} = " + f.n(0.8, 1) + " g/cm³"] }),
          text: X((w) => w("Taban kenarları {a} cm × {a} cm, kalınlığı {H} cm olan mantar bir levha, geniş bir kaptaki zeytinyağında yüzüyor. Mantarın özkütlesi 0,24 g/cm³, zeytinyağının özkütlesi 0,8 g/cm³'tür.",
            "A cork board with a {a} cm × {a} cm base and a thickness of {H} cm floats in olive oil in a wide container. Cork has a density of 0.24 g/cm³; olive oil has 0.8 g/cm³.",
            "Eine Korkplatte mit {a} cm × {a} cm Grundfläche und {H} cm Dicke schwimmt in einem breiten Gefäß mit Olivenöl. Kork hat die Dichte 0,24 g/cm³, Olivenöl 0,8 g/cm³.")),
        },
        { // k5 plastik su deposu (içi boş kapalı kutu), ortalama özkütle verilir; tuzlu su
          vars: { a: { values: [60, 80, 100] }, H: { values: [40, 50] }, dc: { values: [0.1, 0.15, 0.2] }, ds: 1.2, V: "a * a * H / 1000000", hb: "H * dc / ds", my: "(ds - dc) * 1000 * V" },
          where: [r2("hb"), r2("my"), "my > 0.1"],
          figure: (v, f) => yukFig(f, v, { kind: "havuz", cls: "liq3", obj: { kind: "blok", w: 1.4 * v.a, h: 1.2 * v.H }, r: v.dc / 1.2, H: f.$("H") + " cm", not: [FC(f, "taban ", "base ", "Grundfläche ") + f.$("a") + " cm × " + f.$("a") + " cm", "d_{" + FC(f, "ort", "avg", "m") + "} = " + f.$("dc") + " g/cm³", "d_{" + FC(f, "tuzlu su", "salt water", "Salzwasser") + "} = " + f.n(1.2, 1) + " g/cm³"] }),
          text: X((w) => w("Taban kenarları {a} cm × {a} cm, yüksekliği {H} cm olan kapalı, içi boş plastik bir kutu tuz gölünün suyunda yüzüyor. Kutunun ortalama özkütlesi (kütlesinin dış hacmine oranı) {dc} g/cm³, gölün tuzlu suyunun özkütlesi 1,2 g/cm³'tür.",
            "A closed, hollow plastic box with a {a} cm × {a} cm base and a height of {H} cm floats in the water of a salt lake. The box's average density (its mass divided by its outer volume) is {dc} g/cm³; the lake's salt water has 1.2 g/cm³.",
            "Ein geschlossener, hohler Kunststoffkasten mit {a} cm × {a} cm Grundfläche und {H} cm Höhe schwimmt im Wasser eines Salzsees. Die mittlere Dichte des Kastens (Masse durch Außenvolumen) beträgt {dc} g/cm³, das Salzwasser des Sees 1,2 g/cm³.")),
        },
      ],
    });
  }
})();
