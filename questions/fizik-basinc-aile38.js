// FİZİK · basınç (Maarif 9, zor) — aile-38 (#68): katı basıncına eşdeğer sıvı derinliği, karışan sıvıların taban basıncı,
// kapalı kapta Pascal ilkesi + sıvı basıncı (tıpa, kapak, şırınga).
// Her kurgu iki ayrı fizik adımı içerir; steps ikisini ayrı gösterir.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile38.js, YAZAR B bölümü) yeniden hesaplar. g = 10 N/kg; su 1000 kg/m³.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const S12 = { size: 12, halo: true };
  const M11 = { size: 11, cls: "mut", halo: true };

  // sağ panel: sıvı dolu geniş kap, yüzeyden D noktasına "h = ?" (derinlik çizimi cevabı göstermez: sabit konum)
  const sagSivi = (f, s, x, ad, cls) => {
    s.add(f.kapSivi(x, 34, 110, 104, 92, { kind: "havuz", cls }), f.dot(x + 84, 96, 3.5), f.text(x + 94, 96, "D", { a: "start", halo: true }),
      f.dimV(x + 20, 46, 96, "h = ?", false, true), f.text(x + 55, 22, ad, M11));
  };

  // ---------- 1) fiz9-basinc-kati-sivi-esdeger-zor: katı basıncı → aynı basıncı yapan sıvı derinliği (ya da tersi) ----------
  QB.add({
    id: "fiz9-basinc-kati-sivi-esdeger-zor", subject: "fizik", topic: "basinc", grade: 9, level: 3,
    aile: "basinc-esdeger", outcome: "FİZ.9.3.2", beceri: ["FBAB8"], unit: "m", decimals: 1,
    scenarios: [
      { // k1 fil, dört ayak → göl suyu derinliği
        vars: { m: { values: [4000, 4800, 5400, 6000] }, A: { values: [0.1, 0.12, 0.125, 0.15] }, P: "m * 10 / (4 * A)" },
        where: [isInt("P / 10000", 1)],
        answer: "P / (1000 * 10)", distractors: ["4 * P / (1000 * 10)", "2 * P / (1000 * 10)", "P / 1000", "P / (1000 * 100)"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(f.rect(24, 52, 110, 50, "obj", 22), f.rect(96, 36, 44, 36, "obj", 14), f.path("M136,62 Q150,80 142,104", "ln thick"),
            ...[34, 56, 92, 112].map((x) => f.rect(x, 96, 14, 34, "obj", 3)), f.ground(14, 160, 130),
            f.text(70, 76, FC(f, "fil", "elephant", "Elefant"), { halo: true }), f.text(80, 22, "m = " + f.n(v.m) + " kg", S12),
            f.text(86, 160, FC(f, "her ayak: ", "each foot: ", "je Fuß: ") + f.n(v.A, 3) + " m²", { size: 11, halo: true }));
          sagSivi(f, s, 206, FC(f, "göl suyu", "lake water", "Seewasser"), "liq");
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir filin dört ayağından her birinin yere değen alanı {A} m²'dir. Fil dört ayağı üzerinde dururken yere uyguladığı basınç, bir gölde su yüzeyinden kaç m derinlikteki (D noktası) su basıncına eşittir? (g = 10 N/kg, ρ<sub>su</sub> = 1000 kg/m³; açık hava basıncı hesaba katılmaz.)",
          "An elephant of mass {m} kg stands on its four feet; each foot touches the ground over an area of {A} m². The pressure it exerts on the ground equals the water pressure at what depth, in m, below the surface of a lake (point D)? (g = 10 N/kg, ρ<sub>water</sub> = 1000 kg/m³; ignore atmospheric pressure.)",
          "Ein Elefant der Masse {m} kg steht auf vier Füßen; jeder Fuß berührt den Boden mit {A} m². Der Druck, den er auf den Boden ausübt, ist gleich dem Wasserdruck in welcher Tiefe in m unter der Oberfläche eines Sees (Punkt D)? (g = 10 N/kg, ρ<sub>Wasser</sub> = 1000 kg/m³; Luftdruck wird nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Katı basıncı: ağırlık dört ayağa dağılır, P = m·g / (4·A) = {m} · 10 / (4 · {A}) = {=P:0} Pa.", "Solid pressure: the weight is shared by four feet, P = m·g / (4·A) = {m} · 10 / (4 · {A}) = {=P:0} Pa.", "Festkörperdruck: Das Gewicht verteilt sich auf vier Füße, P = m·g / (4·A) = {m} · 10 / (4 · {A}) = {=P:0} Pa."),
          w("Sıvı basıncı: P = ρ·g·h → h = {=P:0} / (1000 · 10) = {=P/10000:1} m.", "Liquid pressure: P = ρ·g·h → h = {=P:0} / (1000 · 10) = {=P/10000:1} m.", "Flüssigkeitsdruck: P = ρ·g·h → h = {=P:0} / (1000 · 10) = {=P/10000:1} m.")]),
      },
      { // k2 tuğla duvar (P = ρ·g·H, kütle/alan verilmez) → yağ derinliği
        vars: { rt: { values: [1600, 1800, 2000, 2400] }, H: { values: [1.5, 2, 2.5, 3] } },
        where: [isInt("rt * H / 800", 1), "rt * H / 800 <= 9"],
        answer: "rt * 10 * H / (800 * 10)", distractors: ["rt * H / 1000", "H", "800 * H / rt", "rt * H / 8000"],
        figure: (v, f) => {
          const s = f.svg(340, 160), hp = 32 * v.H, yt = 138 - hp;
          s.add(f.ground(14, 170, 138), f.rect(60, yt, 50, hp, "obj"),
            ...Array.from({ length: Math.floor(hp / 12) }, (_, i) => f.line(60, 138 - 12 * (i + 1), 110, 138 - 12 * (i + 1), "thin")),
            f.dimV(126, yt, 138, "H = " + f.n(v.H) + " m", false, true), f.text(85, yt - 12, FC(f, "tuğla duvar", "brick wall", "Ziegelmauer"), M11));
          sagSivi(f, s, 206, FC(f, "yağ (800 kg/m³)", "oil (800 kg/m³)", "Öl (800 kg/m³)"), "liq2");
          return s;
        },
        text: X((w) => w("Özkütlesi {rt} kg/m³ olan tuğlalardan örülmüş, {H} m yüksekliğinde ve kalınlığı her yerde aynı olan düşey bir duvar yatay zeminde duruyor. Duvarın zemine uyguladığı basınç, özkütlesi 800 kg/m³ olan bir yağın içinde yağ yüzeyinden kaç m derinlikteki (D noktası) yağ basıncına eşittir? (g = 10 N/kg; açık hava basıncı hesaba katılmaz.)",
          "A vertical wall {H} m high and of uniform thickness, built from bricks of density {rt} kg/m³, stands on level ground. The pressure the wall exerts on the ground equals the oil pressure at what depth, in m, below the surface of an oil of density 800 kg/m³ (point D)? (g = 10 N/kg; ignore atmospheric pressure.)",
          "Eine senkrechte, überall gleich dicke Mauer aus Ziegeln der Dichte {rt} kg/m³ ist {H} m hoch und steht auf ebenem Boden. Der Druck der Mauer auf den Boden ist gleich dem Öldruck in welcher Tiefe in m unter der Oberfläche eines Öls der Dichte 800 kg/m³ (Punkt D)? (g = 10 N/kg; Luftdruck wird nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Duvarın taban alanı A, hacmi A·H olduğundan ağırlığı ρ<sub>t</sub>·A·H·g; P = ρ<sub>t</sub>·A·H·g / A = ρ<sub>t</sub>·g·H = {rt} · 10 · {H} = {=rt*10*H:0} Pa (alan sadeleşir).", "The wall's base area is A and its volume A·H, so its weight is ρ<sub>b</sub>·A·H·g; P = ρ<sub>b</sub>·g·H = {rt} · 10 · {H} = {=rt*10*H:0} Pa (the area cancels).", "Grundfläche A, Volumen A·H, Gewicht ρ<sub>Z</sub>·A·H·g; P = ρ<sub>Z</sub>·g·H = {rt} · 10 · {H} = {=rt*10*H:0} Pa (die Fläche kürzt sich)."),
          w("Yağ basıncı: h = P / (ρ<sub>yağ</sub>·g) = {=rt*10*H:0} / (800 · 10) = {=rt*H/800:1} m.", "Oil pressure: h = P / (ρ<sub>oil</sub>·g) = {=rt*10*H:0} / (800 · 10) = {=rt*H/800:1} m.", "Öldruck: h = P / (ρ<sub>Öl</sub>·g) = {=rt*10*H:0} / (800 · 10) = {=rt*H/800:1} m.")]),
      },
      { // k3 paletli ekskavatör, iki palet (dikdörtgen temas alanı) → deniz suyu değil tatlı su derinliği
        vars: { m: { values: [12000, 15000, 18000, 20000, 24000] }, L: { values: [2.5, 3, 4] }, wp: { values: [0.5, 0.6] }, P: "m * 10 / (2 * L * wp)" },
        where: [isInt("P / 10000", 1)],
        answer: "P / (1000 * 10)", distractors: ["2 * P / (1000 * 10)", "m * 10 / (2 * (L + wp)) / 10000", "P / 1000", "P / (1000 * 100)"],
        figure: (v, f) => {
          const s = f.svg(340, 172), lp = 30 * v.L, bw = Math.max(84, lp - 10);
          s.add(f.ground(10, 180, 132), f.rect(20, 110, lp, 22, "obj", 11), ...[0.2, 0.5, 0.8].map((k) => f.circle(20 + lp * k, 121, 6)),
            f.rect(24, 76, bw, 32, "obj", 4), f.polyline([[24 + bw, 84], [154, 50], [176, 84]], "ln thick"),
            f.text(24 + bw / 2, 92, FC(f, "ekskavatör", "excavator", "Bagger"), { size: 11, halo: true }),
            f.dimH(20, 20 + lp, 148, "", true, true), f.text(20, 166, FC(f, "palet: ", "track: ", "Kette: ") + f.n(v.L) + " m × " + f.n(v.wp) + " m", { size: 11, a: "start", halo: true }),
            f.text(90, 24, "m = " + f.n(v.m) + " kg", S12));
          sagSivi(f, s, 206, FC(f, "su", "water", "Wasser"), "liq");
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan paletli bir ekskavatör, yatay zeminde iki paleti üzerinde duruyor. Her paletin zemine değen kısmı {L} m uzunluğunda ve {wp} m genişliğinde bir dikdörtgendir. Ekskavatörün zemine uyguladığı basınç, suyun içinde su yüzeyinden kaç m derinlikteki (D noktası) su basıncına eşittir? (g = 10 N/kg, ρ<sub>su</sub> = 1000 kg/m³; açık hava basıncı hesaba katılmaz.)",
          "A tracked excavator of mass {m} kg stands on its two tracks on level ground. The part of each track touching the ground is a rectangle {L} m long and {wp} m wide. The pressure the excavator exerts on the ground equals the water pressure at what depth, in m, below the water surface (point D)? (g = 10 N/kg, ρ<sub>water</sub> = 1000 kg/m³; ignore atmospheric pressure.)",
          "Ein Kettenbagger der Masse {m} kg steht auf seinen zwei Ketten auf ebenem Boden. Die Aufstandsfläche jeder Kette ist ein Rechteck von {L} m Länge und {wp} m Breite. Der Druck des Baggers auf den Boden ist gleich dem Wasserdruck in welcher Tiefe in m unter der Wasseroberfläche (Punkt D)? (g = 10 N/kg, ρ<sub>Wasser</sub> = 1000 kg/m³; Luftdruck wird nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Temas alanı: 2 · {L} · {wp} = {=2*L*wp:1} m²; katı basıncı P = m·g / A = {m} · 10 / {=2*L*wp:1} = {=P:0} Pa.", "Contact area: 2 · {L} · {wp} = {=2*L*wp:1} m²; solid pressure P = m·g / A = {m} · 10 / {=2*L*wp:1} = {=P:0} Pa.", "Aufstandsfläche: 2 · {L} · {wp} = {=2*L*wp:1} m²; Festkörperdruck P = m·g / A = {m} · 10 / {=2*L*wp:1} = {=P:0} Pa."),
          w("Sıvı basıncı: h = P / (ρ·g) = {=P:0} / (1000 · 10) = {=P/10000:1} m.", "Liquid pressure: h = P / (ρ·g) = {=P:0} / (1000 · 10) = {=P/10000:1} m.", "Flüssigkeitsdruck: h = P / (ρ·g) = {=P:0} / (1000 · 10) = {=P/10000:1} m.")]),
      },
      { // k4 ters yön: havuz tabanındaki su basıncı → aynı basıncı yapan beton direğin yüksekliği (cm)
        unit: "cm", decimals: 0,
        vars: { H: { values: [1.2, 1.5, 2, 2.5, 3] }, rb: { values: [2000, 2400, 2500] } },
        where: [isInt("100 * 1000 * H / rb")],
        answer: "100 * 1000 * 10 * H / (rb * 10)", distractors: ["100 * H", "100 * H * rb / 1000", "100 * 1000 * H / rb / 2", "100 * 1000 * H / (rb + 1000)"],
        figure: (v, f) => {
          const s = f.svg(340, 160), hp = 34 * v.H;
          s.add(f.kapSivi(16, 138 - hp - 12, 120, hp + 12, hp, { kind: "havuz" }), f.dimV(150, 138 - hp, 138, "H = " + f.n(v.H) + " m", false, true),
            f.text(76, 138 - hp - 24, FC(f, "havuz", "pool", "Becken"), M11),
            f.ground(226, 300, 138), f.rect(240, 60, 40, 78, "obj"), f.dimV(292, 60, 138, "h = ?", false, true),
            f.text(260, 44, FC(f, "beton direk", "concrete post", "Betonpfosten"), M11));
          return s;
        },
        text: X((w) => w("Bir yüzme havuzunda su derinliği {H} m'dir. Özkütlesi {rb} kg/m³ olan türdeş, dik silindir biçimli beton bir direk yatay zemine dikiliyor. Direğin zemine uyguladığı basıncın, havuz tabanındaki su basıncına eşit olması için direğin yüksekliği kaç cm olmalıdır? (g = 10 N/kg, ρ<sub>su</sub> = 1000 kg/m³; açık hava basıncı hesaba katılmaz.)",
          "The water in a swimming pool is {H} m deep. A uniform, upright cylindrical concrete post of density {rb} kg/m³ stands on level ground. How tall, in cm, must the post be so that the pressure it exerts on the ground equals the water pressure on the bottom of the pool? (g = 10 N/kg, ρ<sub>water</sub> = 1000 kg/m³; ignore atmospheric pressure.)",
          "Das Wasser in einem Schwimmbecken ist {H} m tief. Ein homogener, senkrechter zylindrischer Betonpfosten der Dichte {rb} kg/m³ steht auf ebenem Boden. Wie hoch in cm muss der Pfosten sein, damit sein Druck auf den Boden gleich dem Wasserdruck am Beckenboden ist? (g = 10 N/kg, ρ<sub>Wasser</sub> = 1000 kg/m³; Luftdruck wird nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Havuz tabanındaki su basıncı: P = ρ<sub>su</sub>·g·H = 1000 · 10 · {H} = {=10000*H:0} Pa.", "Water pressure on the pool bottom: P = ρ<sub>water</sub>·g·H = 1000 · 10 · {H} = {=10000*H:0} Pa.", "Wasserdruck am Beckenboden: P = ρ<sub>Wasser</sub>·g·H = 1000 · 10 · {H} = {=10000*H:0} Pa."),
          w("Dik direğin basıncı P = ρ<sub>b</sub>·g·h → h = {=10000*H:0} / ({rb} · 10) = {=1000*H/rb:2} m = {=100000*H/rb:0} cm.", "The upright post's pressure is P = ρ<sub>c</sub>·g·h → h = {=10000*H:0} / ({rb} · 10) = {=1000*H/rb:2} m = {=100000*H/rb:0} cm.", "Druck des Pfostens P = ρ<sub>B</sub>·g·h → h = {=10000*H:0} / ({rb} · 10) = {=1000*H/rb:2} m = {=100000*H/rb:0} cm.")]),
      },
      { // k5 iki ayak üzerinde duran kişi → cıva sütunu (cm)
        unit: "cm", decimals: 1,
        vars: { m: { values: [50, 60, 70, 80] }, A: { values: [150, 160, 200, 250] }, P: "m * 10 / (2 * A / 10000)" },
        answer: "100 * P / (13600 * 10)", distractors: ["200 * P / (13600 * 10)", "100 * P / (1000 * 10)", "100 * P / 13600", "100 * P / (13600 * 10) / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(f.ground(20, 160, 136), f.kisi(90, 136, 92, 1), f.text(90, 22, "m = " + f.n(v.m) + " kg", S12),
            f.text(90, 160, FC(f, "her taban: ", "each sole: ", "je Sohle: ") + f.n(v.A) + " cm²", { size: 11, halo: true }));
          sagSivi(f, s, 206, FC(f, "cıva (", "mercury (", "Quecksilber (") + f.n(13600) + " kg/m³)", "liq3");
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir kişi iki ayağı üzerinde duruyor; ayakkabılarından her birinin tabanının yere değen alanı {A} cm²'dir. Kişinin yere uyguladığı basınç, cıva yüzeyinden kaç cm derinlikteki (D noktası) cıva basıncına eşittir? (g = 10 N/kg, ρ<sub>cıva</sub> = {=13600:0} kg/m³; açık hava basıncı hesaba katılmaz.)",
          "A person of mass {m} kg stands on both feet; the sole of each shoe touches the ground over {A} cm². The pressure the person exerts on the ground equals the mercury pressure at what depth, in cm, below the surface of mercury (point D)? (g = 10 N/kg, ρ<sub>mercury</sub> = {=13600:0} kg/m³; ignore atmospheric pressure.)",
          "Eine Person der Masse {m} kg steht auf beiden Füßen; jede Schuhsohle berührt den Boden mit {A} cm². Der Druck der Person auf den Boden ist gleich dem Quecksilberdruck in welcher Tiefe in cm unter der Quecksilberoberfläche (Punkt D)? (g = 10 N/kg, ρ<sub>Hg</sub> = {=13600:0} kg/m³; Luftdruck wird nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Temas alanı 2 · {A} cm² = {=2*A/10000:3} m²; katı basıncı P = m·g / A = {m} · 10 / {=2*A/10000:3} = {=P:0} Pa.", "Contact area 2 · {A} cm² = {=2*A/10000:3} m²; solid pressure P = m·g / A = {m} · 10 / {=2*A/10000:3} = {=P:0} Pa.", "Aufstandsfläche 2 · {A} cm² = {=2*A/10000:3} m²; Festkörperdruck P = m·g / A = {m} · 10 / {=2*A/10000:3} = {=P:0} Pa."),
          w("Cıva basıncı: h = P / (ρ·g) = {=P:0} / ({=13600:0} · 10) = {=P/136000:4} m ≈ {=100*P/136000:1} cm.", "Mercury pressure: h = P / (ρ·g) = {=P:0} / ({=13600:0} · 10) = {=P/136000:4} m ≈ {=100*P/136000:1} cm.", "Quecksilberdruck: h = P / (ρ·g) = {=P:0} / ({=13600:0} · 10) = {=P/136000:4} m ≈ {=100*P/136000:1} cm.")]),
      },
    ],
  });

  // ---------- 2) fiz9-basinc-karisim-taban-zor: karışan sıvılar / çözünen madde; dik kapta P = toplam ağırlık / taban alanı ----------
  // iki küçük kap → ok → büyük kap (karışım)
  // lh: sıvı yüksekliği (piksel, ölçekli); alt2: ikinci alt satır
  const dokmeSahne = (f, s, solK, sag) => {
    solK.forEach((k, i) => {
      s.add(f.kapSivi(16 + i * 74, 70, 56, 64, k.lh, { kind: "beher", cls: k.cls }), f.text(44 + i * 74, 56, k.et, { size: 11, halo: true }),
        f.text(44 + i * 74, 152, k.alt, { size: 11, halo: true }));
      if (k.alt2) s.add(f.text(44 + i * 74, 166, k.alt2, { size: 11, halo: true }));
    });
    const x0 = 16 + solK.length * 74;
    s.add(f.arrow(x0, 100, x0 + 30, 100, "ln", 8), f.kapSivi(x0 + 42, 46, sag.w, 88, sag.lh, { kind: "akvaryum", cls: sag.cls }),
      f.text(x0 + 42 + sag.w / 2, 30, sag.et, { size: 11, halo: true }), f.text(x0 + 42 + sag.w / 2, 152, sag.alt, { size: 11, halo: true }));
  };
  QB.add({
    id: "fiz9-basinc-karisim-taban-zor", subject: "fizik", topic: "basinc", grade: 9, level: 3,
    aile: "basinc-karisim", outcome: "FİZ.9.3.2", beceri: ["FBAB8"], unit: "Pa", decimals: 0,
    scenarios: [
      { // k1 sürahi: su + şeker şurubu karışıyor
        vars: { A: { values: [80, 100, 120, 150] }, V1: { values: [600, 800, 1000, 1200] }, V2: { values: [200, 300, 400, 500] } },
        where: ["(V1 + V2) / A <= 18", isInt("100 * (V1 + 1.3 * V2) / A")],
        answer: "(V1 + 1.3 * V2) / 1000 * 10 / (A / 10000)", distractors: ["100 * V1 / A", "100 * (V1 + V2) * 1.15 / A + 1", "100 * (V1 + V2) / A", "10 * (V1 + 1.3 * V2) / A"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          dokmeSahne(f, s, [{ cls: "liq", lh: 48 * v.V1 / 1200, et: FC(f, "su", "water", "Wasser"), alt: f.n(v.V1) + " cm³" }, { cls: "liq2", lh: 48 * v.V2 / 1200, et: FC(f, "şurup", "syrup", "Sirup"), alt: f.n(v.V2) + " cm³" }],
            { w: 100, cls: "liq2", lh: 4 * (v.V1 + v.V2) / v.A, et: FC(f, "sürahi (karışım)", "jug (mixture)", "Krug (Gemisch)"), alt: "A = " + f.n(v.A) + " cm²" });
          return s;
        },
        text: X((w) => w("Taban alanı {A} cm² olan dik silindir biçimli bir sürahiye {V1} cm³ su ile özkütlesi 1,3 g/cm³ olan {V2} cm³ şeker şurubu dökülüyor ve karıştırılıyor; iki sıvı tamamen karışıyor. Karışımın sürahi tabanına uyguladığı basınç kaç Pa'dır? (ρ<sub>su</sub> = 1 g/cm³, g = 10 N/kg; açık hava basıncı hesaba katılmaz.)",
          "{V1} cm³ of water and {V2} cm³ of sugar syrup of density 1.3 g/cm³ are poured into an upright cylindrical jug with a base area of {A} cm² and stirred until fully mixed. What pressure, in Pa, does the mixture exert on the bottom of the jug? (ρ<sub>water</sub> = 1 g/cm³, g = 10 N/kg; ignore atmospheric pressure.)",
          "In einen senkrechten zylindrischen Krug mit {A} cm² Grundfläche werden {V1} cm³ Wasser und {V2} cm³ Zuckersirup der Dichte 1,3 g/cm³ gegossen und vollständig vermischt. Welchen Druck in Pa übt das Gemisch auf den Boden des Krugs aus? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 N/kg; Luftdruck wird nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Kütleler: su {V1} · 1 = {V1} g, şurup {V2} · 1,3 = {=1.3*V2:0} g; karışım {=V1+1.3*V2:0} g = {=(V1+1.3*V2)/1000:3} kg (kütle korunur).", "Masses: water {V1} · 1 = {V1} g, syrup {V2} · 1.3 = {=1.3*V2:0} g; mixture {=V1+1.3*V2:0} g = {=(V1+1.3*V2)/1000:3} kg (mass is conserved).", "Massen: Wasser {V1} · 1 = {V1} g, Sirup {V2} · 1,3 = {=1.3*V2:0} g; Gemisch {=V1+1.3*V2:0} g = {=(V1+1.3*V2)/1000:3} kg (Masse bleibt erhalten)."),
          w("Dik kapta sıvının tabana uyguladığı kuvvet ağırlığına eşittir: P = m·g / A = {=(V1+1.3*V2)/100:2} N / {=A/10000:4} m² = {=100*(V1+1.3*V2)/A:0} Pa.", "In an upright vessel the force on the base equals the liquid's weight: P = m·g / A = {=(V1+1.3*V2)/100:2} N / {=A/10000:4} m² = {=100*(V1+1.3*V2)/A:0} Pa.", "Im senkrechten Gefäß ist die Bodenkraft gleich dem Gewicht: P = m·g / A = {=(V1+1.3*V2)/100:2} N / {=A/10000:4} m² = {=100*(V1+1.3*V2)/A:0} Pa.")]),
      },
      { // k2 akvaryumda tuz çözünüyor (seviye değişmiyor)
        vars: { L: { values: [50] }, W: { values: [20, 40, 50] }, h: { values: [30, 35, 40, 45] }, mt: { values: [1, 2, 2.5, 5] } },
        where: [isInt("10 * mt * 10000 / (L * W)")],
        answer: "1000 * 10 * h / 100 + mt * 10 / (L * W / 10000)", distractors: ["100 * h", "100 * h + mt * 10 * 100 / (L * W)", "100 * h + mt * 10000 / (L * W)", "100 * h + 10 * mt"],
        figure: (v, f) => {
          const s = f.svg(340, 170), hp = 1.8 * v.h, wp = 3.6 * v.L;
          s.add(f.kapSivi(20, 140 - hp - 16, wp, hp + 16, hp, { kind: "akvaryum" }), f.dimV(20 + wp + 14, 140 - hp, 140, "h = " + f.n(v.h) + " cm", false, true),
            f.text(20 + wp / 2, 160, FC(f, "taban: ", "base: ", "Boden: ") + f.n(v.L) + " cm × " + f.n(v.W) + " cm", { size: 11, halo: true }),
            f.nesne("bag", 120, 4, 34, 30), f.text(112, 24, FC(f, "tuz: ", "salt: ", "Salz: ") + f.n(v.mt) + " kg", { size: 11, a: "end", halo: true }),
            f.arrow(137, 36, 137, 140 - hp - 4, "ln", 8));
          return s;
        },
        text: X((w) => w("Taban boyutları {L} cm × {W} cm olan dikdörtgen prizma biçimli bir akvaryumda {h} cm yüksekliğinde su vardır. Suya {mt} kg tuz atılıyor ve tuz tamamen çözünüyor; su seviyesinin değişmediği kabul ediliyor. Tuzlu suyun akvaryum tabanına uyguladığı basınç kaç Pa olur? (ρ<sub>su</sub> = 1000 kg/m³, g = 10 N/kg; açık hava basıncı hesaba katılmaz.)",
          "A rectangular aquarium with a base of {L} cm × {W} cm holds water {h} cm deep. {mt} kg of salt is added and dissolves completely; assume the water level does not change. What pressure, in Pa, does the salt water exert on the bottom of the aquarium? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 N/kg; ignore atmospheric pressure.)",
          "Ein quaderförmiges Aquarium mit {L} cm × {W} cm Grundfläche enthält {h} cm hoch Wasser. Es werden {mt} kg Salz hinzugegeben, die sich vollständig lösen; der Wasserstand soll sich nicht ändern. Welchen Druck in Pa übt das Salzwasser auf den Aquariumboden aus? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 N/kg; Luftdruck wird nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Tuzdan önce su basıncı: P₁ = ρ·g·h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa.", "Water pressure before the salt: P₁ = ρ·g·h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa.", "Wasserdruck vor dem Salz: P₁ = ρ·g·h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa."),
          w("Çözünen tuzun ağırlığı da tabana biner: ΔP = m·g / A = {mt} · 10 / {=L*W/10000:2} = {=100000*mt/(L*W):0} Pa; P = {=100*h:0} + {=100000*mt/(L*W):0} = {=100*h+100000*mt/(L*W):0} Pa.", "The weight of the dissolved salt also rests on the base: ΔP = m·g / A = {mt} · 10 / {=L*W/10000:2} = {=100000*mt/(L*W):0} Pa; P = {=100*h:0} + {=100000*mt/(L*W):0} = {=100*h+100000*mt/(L*W):0} Pa.", "Auch das Gewicht des gelösten Salzes lastet auf dem Boden: ΔP = m·g / A = {mt} · 10 / {=L*W/10000:2} = {=100000*mt/(L*W):0} Pa; P = {=100*h:0} + {=100000*mt/(L*W):0} = {=100*h+100000*mt/(L*W):0} Pa.")]),
      },
      { // k3 iki kaptaki su ve alkol üçüncü kaba boşaltılıyor
        vars: { A1: { values: [50, 80, 100] }, h1: { values: [10, 12, 15, 20] }, A2: { values: [40, 50, 60] }, h2: { values: [10, 15, 20] }, A3: { values: [150, 200, 250] } },
        where: [isInt("100 * (A1 * h1 + 0.8 * A2 * h2) / A3"), "(A1 * h1 + A2 * h2) / A3 <= 20"],
        answer: "(A1 * h1 * 1 + A2 * h2 * 0.8) / 1000 * 10 / (A3 / 10000)", distractors: ["100 * (A1 * h1 + A2 * h2) / A3", "100 * (h1 + 0.8 * h2)", "100 * (A1 * h1 + 0.8 * A2 * h2) / (A1 + A2)", "10 * (A1 * h1 + 0.8 * A2 * h2) / A3"],
        figure: (v, f) => {
          const s = f.svg(340, 172);
          dokmeSahne(f, s, [{ cls: "liq", lh: 2.4 * v.h1, et: FC(f, "K: su", "K: water", "K: Wasser"), alt: f.n(v.A1) + " cm²", alt2: f.n(v.h1) + " cm" }, { cls: "liq2", lh: 2.4 * v.h2, et: FC(f, "L: alkol", "L: alcohol", "L: Alkohol"), alt: f.n(v.A2) + " cm²", alt2: f.n(v.h2) + " cm" }],
            { w: 100, cls: "liq", lh: 4 * (v.A1 * v.h1 + v.A2 * v.h2) / v.A3, et: FC(f, "M kabı", "vessel M", "Gefäß M"), alt: "A = " + f.n(v.A3) + " cm²" });
          return s;
        },
        text: X((w) => w("Dik kenarlı K kabında (taban alanı {A1} cm²) {h1} cm yüksekliğinde su, dik kenarlı L kabında (taban alanı {A2} cm²) {h2} cm yüksekliğinde alkol (0,8 g/cm³) vardır. İki kaptaki sıvıların hepsi taban alanı {A3} cm² olan dik kenarlı boş M kabına boşaltılıyor ve sıvılar karışıyor; M taşmıyor. Karışımın M kabının tabanına uyguladığı basınç kaç Pa'dır? (ρ<sub>su</sub> = 1 g/cm³, g = 10 N/kg; açık hava basıncı hesaba katılmaz.)",
          "Upright vessel K (base area {A1} cm²) holds water {h1} cm deep and upright vessel L (base area {A2} cm²) holds alcohol (0.8 g/cm³) {h2} cm deep. Both liquids are emptied completely into an empty upright vessel M with a base area of {A3} cm², where they mix; M does not overflow. What pressure, in Pa, does the mixture exert on the bottom of M? (ρ<sub>water</sub> = 1 g/cm³, g = 10 N/kg; ignore atmospheric pressure.)",
          "Im senkrechten Gefäß K (Grundfläche {A1} cm²) steht Wasser {h1} cm hoch, im senkrechten Gefäß L (Grundfläche {A2} cm²) Alkohol (0,8 g/cm³) {h2} cm hoch. Beide Flüssigkeiten werden vollständig in das leere senkrechte Gefäß M mit {A3} cm² Grundfläche gegossen und mischen sich; M läuft nicht über. Welchen Druck in Pa übt das Gemisch auf den Boden von M aus? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 N/kg; Luftdruck wird nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Kütleler: su {A1} · {h1} · 1 = {=A1*h1:0} g, alkol {A2} · {h2} · 0,8 = {=0.8*A2*h2:0} g; toplam {=A1*h1+0.8*A2*h2:0} g.", "Masses: water {A1} · {h1} · 1 = {=A1*h1:0} g, alcohol {A2} · {h2} · 0.8 = {=0.8*A2*h2:0} g; total {=A1*h1+0.8*A2*h2:0} g.", "Massen: Wasser {A1} · {h1} · 1 = {=A1*h1:0} g, Alkohol {A2} · {h2} · 0,8 = {=0.8*A2*h2:0} g; zusammen {=A1*h1+0.8*A2*h2:0} g."),
          w("Karışımda hacim değişse bile ağırlık değişmez; dik kapta P = m·g / A₃ = {=(A1*h1+0.8*A2*h2)/100:2} N / {=A3/10000:3} m² = {=100*(A1*h1+0.8*A2*h2)/A3:0} Pa.", "Even if the volume changes on mixing, the weight does not; in an upright vessel P = m·g / A₃ = {=(A1*h1+0.8*A2*h2)/100:2} N / {=A3/10000:3} m² = {=100*(A1*h1+0.8*A2*h2)/A3:0} Pa.", "Auch wenn sich das Volumen beim Mischen ändert, bleibt das Gewicht; im senkrechten Gefäß P = m·g / A₃ = {=(A1*h1+0.8*A2*h2)/100:2} N / {=A3/10000:3} m² = {=100*(A1*h1+0.8*A2*h2)/A3:0} Pa.")]),
      },
      { // k4 depodan su alınıp yerine tuzlu su ekleniyor: taban basıncının artışı
        vars: { Ad: { values: [2, 2.5, 4, 5] }, hd: { values: [1.5, 2] }, V: { values: [200, 400, 500, 800] } },
        where: [isInt("2 * V / Ad")],
        answer: "(1200 - 1000) * (V / 1000) * 10 / Ad", distractors: ["12 * V / Ad", "10 * V / Ad", "2 * V / Ad / 10", "2 * V / Ad + 10000 * hd"],
        figure: (v, f) => {
          const s = f.svg(340, 168), hp = 46 * v.hd;
          s.add(f.kapSivi(30, 140 - hp - 14, 150, hp + 14, hp, { kind: "akvaryum" }), f.dimV(196, 140 - hp, 140, "h = " + f.n(v.hd) + " m", false, true),
            f.text(105, 158, "A = " + f.n(v.Ad) + " m²", { size: 11, halo: true }),
            f.arrow(60, 140 - hp + 10, 60, 30, "ln", 8), f.text(70, 22, "−" + f.n(v.V) + " L " + FC(f, "su", "water", "Wasser"), { size: 11, a: "start", halo: true }),
            f.arrow(250, 32, 156, 140 - hp - 6, "ln", 8), f.text(206, 22, "+" + f.n(v.V) + " L " + FC(f, "tuzlu su", "salt water", "Salzwasser"), { size: 11, a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Taban alanı {Ad} m² olan dik kenarlı bir depoda {hd} m yüksekliğinde su vardır. Depodan {V} L su boşaltılıyor ve yerine özkütlesi 1200 kg/m³ olan {V} L tuzlu su ekleniyor; sıvılar karışıyor. Depo tabanındaki sıvı basıncı kaç Pa artar? (ρ<sub>su</sub> = 1000 kg/m³, g = 10 N/kg.)",
          "An upright tank with a base area of {Ad} m² holds water {hd} m deep. {V} L of water is drained and replaced by {V} L of salt water of density 1200 kg/m³; the liquids mix. By how many Pa does the liquid pressure on the bottom of the tank increase? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 N/kg.)",
          "Ein senkrechter Tank mit {Ad} m² Grundfläche enthält {hd} m hoch Wasser. {V} L Wasser werden abgelassen und durch {V} L Salzwasser der Dichte 1200 kg/m³ ersetzt; die Flüssigkeiten mischen sich. Um wie viel Pa steigt der Flüssigkeitsdruck am Tankboden? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 N/kg.)")),
        steps: X((w) => [
          w("Hacim (ve seviye) aynı kalır; kütle değişimi: Δm = (1200 − 1000) · {=V/1000:1} m³ = {=0.2*V:0} kg.", "The volume (and level) stays the same; change in mass: Δm = (1200 − 1000) · {=V/1000:1} m³ = {=0.2*V:0} kg.", "Volumen (und Pegel) bleiben gleich; Massenänderung: Δm = (1200 − 1000) · {=V/1000:1} m³ = {=0.2*V:0} kg."),
          w("Dik kapta artış ağırlık artışı / taban alanı: ΔP = {=0.2*V:0} · 10 / {Ad} = {=2*V/Ad:0} Pa.", "In an upright tank the increase is the weight increase / base area: ΔP = {=0.2*V:0} · 10 / {Ad} = {=2*V/Ad:0} Pa.", "Im senkrechten Tank: Anstieg = Gewichtszunahme / Grundfläche: ΔP = {=0.2*V:0} · 10 / {Ad} = {=2*V/Ad:0} Pa.")]),
      },
      { // k5 ters: istenen taban basıncı için eklenecek gliserin hacmi (cm³)
        unit: "cm³",
        vars: { A: { values: [50, 80, 100] }, V1: { values: [500, 600, 800] }, Vg: { values: [200, 240, 400, 480] }, P: "100 * (V1 + 1.25 * Vg) / A" },
        where: [isInt("P")],
        answer: "(P * (A / 10000) / 10 * 1000 - V1) / 1.25", distractors: ["P * A / 100 - V1", "P * A / 100 / 1.25", "(P * A / 100 - V1) * 1.25", "(P * A / 100 + V1) / 1.25"],
        figure: (v, f) => {
          const s = f.svg(340, 162);
          s.add(f.kapSivi(40, 40, 110, 96, 4 * v.V1 / v.A, { kind: "akvaryum" }), f.text(95, 154, "A = " + f.n(v.A) + " cm², " + FC(f, "su: ", "water: ", "Wasser: ") + f.n(v.V1) + " cm³", { size: 11, halo: true }),
            f.kapSivi(230, 60, 50, 70, 50, { kind: "beher", cls: "liq2" }), f.text(255, 44, FC(f, "gliserin: ? cm³", "glycerol: ? cm³", "Glycerin: ? cm³"), { size: 11, halo: true }),
            f.arrow(222, 90, 162, 90, "ln", 8), f.text(95, 24, FC(f, "hedef: ", "target: ", "Ziel: ") + "P = " + f.n(v.P) + " Pa", S12));
          return s;
        },
        text: X((w) => w("Taban alanı {A} cm² olan dik silindir biçimli bir kapta {V1} cm³ su vardır. Bu kaba özkütlesi 1,25 g/cm³ olan gliserin eklenip karıştırılıyor. Karışımın kap tabanına uyguladığı basıncın {P} Pa olması için kaba kaç cm³ gliserin eklenmelidir? (ρ<sub>su</sub> = 1 g/cm³, g = 10 N/kg; kap taşmıyor, açık hava basıncı hesaba katılmaz.)",
          "An upright cylindrical vessel with a base area of {A} cm² contains {V1} cm³ of water. Glycerol of density 1.25 g/cm³ is added and mixed in. How many cm³ of glycerol must be added so that the mixture exerts a pressure of {P} Pa on the bottom? (ρ<sub>water</sub> = 1 g/cm³, g = 10 N/kg; the vessel does not overflow; ignore atmospheric pressure.)",
          "Ein senkrechtes zylindrisches Gefäß mit {A} cm² Grundfläche enthält {V1} cm³ Wasser. Es wird Glycerin der Dichte 1,25 g/cm³ hinzugefügt und untergemischt. Wie viel cm³ Glycerin muss man hinzufügen, damit das Gemisch einen Druck von {P} Pa auf den Boden ausübt? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 N/kg; das Gefäß läuft nicht über; Luftdruck wird nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Dik kapta P = m·g / A → gereken toplam kütle m = P·A / g = {P} · {=A/10000:4} / 10 = {=P*A/100000:3} kg = {=P*A/100:0} g.", "In an upright vessel P = m·g / A → required total mass m = P·A / g = {P} · {=A/10000:4} / 10 = {=P*A/100000:3} kg = {=P*A/100:0} g.", "Im senkrechten Gefäß P = m·g / A → nötige Gesamtmasse m = P·A / g = {P} · {=A/10000:4} / 10 = {=P*A/100000:3} kg = {=P*A/100:0} g."),
          w("Gliserinin kütlesi {=P*A/100:0} − {V1} = {=P*A/100-V1:0} g; hacmi V = m / ρ = {=P*A/100-V1:0} / 1,25 = {=(P*A/100-V1)/1.25:0} cm³.", "Mass of glycerol {=P*A/100:0} − {V1} = {=P*A/100-V1:0} g; its volume V = m / ρ = {=P*A/100-V1:0} / 1.25 = {=(P*A/100-V1)/1.25:0} cm³.", "Masse des Glycerins {=P*A/100:0} − {V1} = {=P*A/100-V1:0} g; Volumen V = m / ρ = {=P*A/100-V1:0} / 1,25 = {=(P*A/100-V1)/1.25:0} cm³.")]),
      },
    ],
  });

  // ---------- 3) fiz9-basinc-pascal-tipa-zor: kapalı kapta pistonla iletilen basınç + sıvı basıncı ----------
  // kapalı, ağzına kadar sıvı dolu kap: gövde (x, y, w, h), üst ortada boyun (genişlik nw, yükseklik nh), boyunda piston/tıpa
  const kapaliKap = (f, s, x, y, w, h, nw, nh, o = {}) => {
    const xn = x + (w - nw) / 2, cls = o.cls || "liq";
    if (o.lh2) s.add(f.rect(x, y + h - o.lh2, w, o.lh2, "liq"), f.rect(x, y, w, h - o.lh2, cls), f.rect(xn, y - nh + 10, nw, nh - 10, cls), f.line(x, y + h - o.lh2, x + w, y + h - o.lh2, "liq-edge"));
    else s.add(f.rect(x, y, w, h, cls), f.rect(xn, y - nh + 10, nw, nh - 10, cls));
    s.add(f.polyline([[xn, y - nh], [xn, y], [x, y], [x, y + h], [x + w, y + h], [x + w, y], [xn + nw, y], [xn + nw, y - nh]], "ln thick"),
      f.rect(xn + 2, y - nh, nw - 4, 10, "obj"));
    if (o.F) s.add(f.arrow(xn + nw / 2, y - nh - 40, xn + nw / 2, y - nh - 2, "acc", 8), f.text(xn + nw / 2 + 10, y - nh - 26, o.F, { size: 12, a: "start", halo: true }));
    return { xn, yp: y - nh + 10 };
  };
  QB.add({
    id: "fiz9-basinc-pascal-tipa-zor", subject: "fizik", topic: "basinc", grade: 9, level: 3,
    aile: "basinc-pascal-tipa", outcome: "FİZ.9.3.3", beceri: ["KB2.8"], unit: "kPa", decimals: 1,
    scenarios: [
      { // k1 ağzına kadar dolu şişe, mantar tıpaya darbe → taban basıncı
        vars: { a: { values: [2, 2.5, 4, 5] }, F: { values: [20, 40, 50, 60, 80] }, h: { values: [20, 25, 30] } },
        where: [isInt("10 * F / a", 1)],
        answer: "F / (a / 10000) / 1000 + 1000 * 10 * (h / 100) / 1000", distractors: ["10 * F / a", "10 * F / a - h / 10", "F / a + h / 10", "10 * F / a + h"],
        figure: (v, f) => {
          const s = f.svg(340, 170), y = 76, hp = 3 * v.h - 20;
          kapaliKap(f, s, 120, y, 80, hp, 18, 30, { F: "F = " + f.n(v.F) + " N" });
          s.add(f.dimV(220, y - 20, y + hp, "h = " + f.n(v.h) + " cm", false, true), f.text(118, y - 26, FC(f, "tıpa: ", "cork: ", "Korken: ") + f.n(v.a) + " cm²", { size: 11, a: "end", halo: true }));
          return s;
        },
        text: X((w) => w("Ağzına kadar suyla dolu, içinde hava kalmamış bir şişenin ağzı, kesit alanı {a} cm² olan bir mantar tıpayla kapatılmıştır. Tıpanın alt yüzünden şişenin tabanına kadar düşey uzaklık {h} cm'dir. Tıpaya düşey doğrultuda {F} N'luk bir kuvvet uygulandığı anda suyun şişe tabanına uyguladığı basınç kaç kPa olur? (ρ<sub>su</sub> = 1000 kg/m³, g = 10 N/kg; açık hava basıncı hesaba katılmaz.)",
          "A bottle filled to the brim with water, with no air inside, is closed by a cork of cross-section {a} cm². The vertical distance from the underside of the cork to the bottom of the bottle is {h} cm. At the moment a vertical force of {F} N is applied to the cork, what pressure, in kPa, does the water exert on the bottom of the bottle? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 N/kg; ignore atmospheric pressure.)",
          "Eine randvoll mit Wasser gefüllte Flasche ohne Luft ist mit einem Korken des Querschnitts {a} cm² verschlossen. Der senkrechte Abstand von der Korkenunterseite bis zum Flaschenboden beträgt {h} cm. Welchen Druck in kPa übt das Wasser auf den Flaschenboden aus, wenn auf den Korken senkrecht eine Kraft von {F} N wirkt? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 N/kg; Luftdruck wird nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Pascal ilkesi: tıpanın oluşturduğu basınç ΔP = F / a = {F} / {=a/10000:5} m² = {=10*F/a:1} kPa, sıvının her noktasına aynen iletilir.", "Pascal's principle: the pressure from the cork, ΔP = F / a = {F} / {=a/10000:5} m² = {=10*F/a:1} kPa, is transmitted unchanged to every point of the liquid.", "Pascalsches Prinzip: Der Druck des Korkens, ΔP = F / a = {F} / {=a/10000:5} m² = {=10*F/a:1} kPa, wird unverändert auf jeden Punkt der Flüssigkeit übertragen."),
          w("Tabanda buna sıvı basıncı eklenir: ρ·g·h = 1000 · 10 · {=h/100:2} = {=h/10:1} kPa; P = {=10*F/a:1} + {=h/10:1} = {=10*F/a+h/10:1} kPa.", "At the bottom the liquid pressure adds to it: ρ·g·h = 1000 · 10 · {=h/100:2} = {=h/10:1} kPa; P = {=10*F/a:1} + {=h/10:1} = {=10*F/a+h/10:1} kPa.", "Am Boden kommt der Flüssigkeitsdruck hinzu: ρ·g·h = 1000 · 10 · {=h/100:2} = {=h/10:1} kPa; P = {=10*F/a:1} + {=h/10:1} = {=10*F/a+h/10:1} kPa.")]),
      },
      { // k2 kapalı tank: piston üstünde yük, tabandaki tahliye kapağına etki eden kuvvet (N)
        unit: "N", decimals: 0,
        vars: { ap: { values: [0.05, 0.1, 0.2] }, m: { values: [50, 100, 200] }, hm: { values: [1, 1.5, 2] }, Ak: { values: [100, 200, 400] } },
        answer: "(m * 10 / ap + 1000 * 10 * hm) * (Ak / 10000)", distractors: ["1000 * 10 * hm * Ak / 10000", "m * 10 / ap * Ak / 10000", "(m * 10 + 1000 * 10 * hm) * Ak / 10000", "(m * 10 / ap + 1000 * 10 * hm) * Ak / 1000"],
        figure: (v, f) => {
          const s = f.svg(340, 188), y = 72, hp = 50 * v.hm - 16;
          const p = kapaliKap(f, s, 50, y, 180, hp, 40, 26);
          s.add(f.rect(p.xn + 4, p.yp - 10 - 26, 32, 26, "obj"),
            f.text(p.xn + 48, y - 40, "m = " + f.n(v.m) + " kg", { size: 11, a: "start", halo: true }),
            f.text(p.xn + 48, y - 22, FC(f, "piston: ", "piston: ", "Kolben: ") + f.n(v.ap) + " m²", { size: 11, a: "start", halo: true }),
            f.dimV(250, y - 16, y + hp, "h = " + f.n(v.hm) + " m", false, true),
            f.rect(110, y + hp + 2, 40, 6, "obj", 1), f.text(130, y + hp + 22, FC(f, "kapak: ", "hatch: ", "Klappe: ") + f.n(v.Ak) + " cm²", { size: 11, halo: true }));
          return s;
        },
        text: X((w) => w("Ağzına kadar suyla dolu kapalı bir tankın üst boynundaki sürtünmesiz pistonun alanı {ap} m²'dir; piston üzerindeki yükle birlikte kütlesi {m} kg'dır. Pistonun alt yüzünden tank tabanına kadar düşey uzaklık {hm} m'dir. Tank tabanındaki, alanı {Ak} cm² olan tahliye kapağına su kaç N'luk kuvvet uygular? (ρ<sub>su</sub> = 1000 kg/m³, g = 10 N/kg; açık hava basıncı hesaba katılmaz.)",
          "A closed tank is filled to the top with water. The frictionless piston in its upper neck has an area of {ap} m², and the piston together with the load on it has a mass of {m} kg. The vertical distance from the underside of the piston to the tank bottom is {hm} m. What force, in N, does the water exert on the {Ak} cm² drain hatch in the bottom of the tank? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 N/kg; ignore atmospheric pressure.)",
          "Ein geschlossener Tank ist bis oben mit Wasser gefüllt. Der reibungsfreie Kolben in seinem oberen Hals hat die Fläche {ap} m²; Kolben und Last darauf haben zusammen die Masse {m} kg. Der senkrechte Abstand von der Kolbenunterseite zum Tankboden beträgt {hm} m. Welche Kraft in N übt das Wasser auf die {Ak} cm² große Ablassklappe im Tankboden aus? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 N/kg; Luftdruck wird nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Pistonun ilettiği basınç: ΔP = m·g / A<sub>p</sub> = {m} · 10 / {ap} = {=m*10/ap:0} Pa; tabandaki sıvı basıncı ρ·g·h = {=10000*hm:0} Pa; toplam P = {=m*10/ap+10000*hm:0} Pa.", "Pressure transmitted by the piston: ΔP = m·g / A<sub>p</sub> = {m} · 10 / {ap} = {=m*10/ap:0} Pa; liquid pressure at the bottom ρ·g·h = {=10000*hm:0} Pa; total P = {=m*10/ap+10000*hm:0} Pa.", "Vom Kolben übertragener Druck: ΔP = m·g / A<sub>K</sub> = {m} · 10 / {ap} = {=m*10/ap:0} Pa; Flüssigkeitsdruck am Boden ρ·g·h = {=10000*hm:0} Pa; zusammen P = {=m*10/ap+10000*hm:0} Pa."),
          w("Kapağa etki eden kuvvet F = P·A = {=m*10/ap+10000*hm:0} · {=Ak/10000:2} = {=(m*10/ap+10000*hm)*Ak/10000:0} N.", "Force on the hatch F = P·A = {=m*10/ap+10000*hm:0} · {=Ak/10000:2} = {=(m*10/ap+10000*hm)*Ak/10000:0} N.", "Kraft auf die Klappe F = P·A = {=m*10/ap+10000*hm:0} · {=Ak/10000:2} = {=(m*10/ap+10000*hm)*Ak/10000:0} N.")]),
      },
      { // k3 yan duvardaki tıpa: üstten itilen piston + derinlik; tıpayı tutmak için gereken kuvvet (N)
        unit: "N", decimals: 1,
        vars: { a: { values: [10, 20, 25] }, F: { values: [50, 100, 200] }, d: { values: [20, 30, 40, 50] }, At: { values: [2, 4, 5] } },
        answer: "(F / (a / 10000) + 1000 * 10 * d / 100) * At / 10000", distractors: ["F * At / a", "1000 * 10 * d / 100 * At / 10000", "(F / (a / 10000) + 1000 * 10 * d) * At / 10000", "F"],
        figure: (v, f) => {
          const s = f.svg(340, 180), y = 76, hp = 90, yt = y - 16 + 1.4 * v.d;
          const p = kapaliKap(f, s, 100, y, 140, hp, 30, 26, { F: "F = " + f.n(v.F) + " N" });
          s.add(f.rect(240, yt - 6, 10, 12, "obj"), f.dimV(86, y - 16, yt, "d = " + f.n(v.d) + " cm", true, true),
            f.text(p.xn - 8, y - 10, FC(f, "piston: ", "piston: ", "Kolben: ") + f.n(v.a) + " cm²", { size: 11, a: "end", halo: true }),
            f.text(258, yt + 4, FC(f, "tıpa: ", "plug: ", "Stopfen: ") + f.n(v.At) + " cm²", { size: 11, a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Ağzına kadar suyla dolu kapalı bir kabın üst boynundaki pistonun alanı {a} cm²'dir ve pistona aşağı doğru {F} N'luk kuvvet uygulanıyor. Kabın düşey yan duvarında, pistonun alt yüzünden {d} cm aşağıda, alanı {At} cm² olan bir tıpa vardır. Tıpanın yerinden çıkmaması için ona en az kaç N'luk kuvvet uygulanmalıdır? (ρ<sub>su</sub> = 1000 kg/m³, g = 10 N/kg; piston ağırlığı ve açık hava basıncı hesaba katılmaz.)",
          "A closed vessel is filled to the top with water. The piston in its upper neck has an area of {a} cm², and a downward force of {F} N is applied to it. In the vessel's vertical side wall, {d} cm below the underside of the piston, there is a plug of area {At} cm². What minimum force, in N, must be applied to the plug to keep it in place? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 N/kg; ignore the piston's weight and atmospheric pressure.)",
          "Ein geschlossenes Gefäß ist bis oben mit Wasser gefüllt. Der Kolben im oberen Hals hat die Fläche {a} cm², und auf ihn wirkt eine Kraft von {F} N nach unten. In der senkrechten Seitenwand, {d} cm unter der Kolbenunterseite, sitzt ein Stopfen der Fläche {At} cm². Mit welcher Kraft in N muss man den Stopfen mindestens halten? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 N/kg; Kolbengewicht und Luftdruck werden nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Pascal: pistonun basıncı ΔP = F / a = {F} / {=a/10000:4} = {=F/(a/10000):0} Pa her yere iletilir; tıpa hizasında sıvı basıncı ρ·g·d = 1000 · 10 · {=d/100:2} = {=100*d:0} Pa eklenir: P = {=F/(a/10000)+100*d:0} Pa.", "Pascal: the piston's pressure ΔP = F / a = {F} / {=a/10000:4} = {=F/(a/10000):0} Pa is transmitted everywhere; at the plug the liquid pressure ρ·g·d = 1000 · 10 · {=d/100:2} = {=100*d:0} Pa is added: P = {=F/(a/10000)+100*d:0} Pa.", "Pascal: Der Kolbendruck ΔP = F / a = {F} / {=a/10000:4} = {=F/(a/10000):0} Pa wird überall übertragen; am Stopfen kommt der Flüssigkeitsdruck ρ·g·d = 1000 · 10 · {=d/100:2} = {=100*d:0} Pa hinzu: P = {=F/(a/10000)+100*d:0} Pa."),
          w("Tıpaya etki eden kuvvet F<sub>t</sub> = P·A<sub>t</sub> = {=F/(a/10000)+100*d:0} · {=At/10000:4} = {=(F/(a/10000)+100*d)*At/10000:1} N; en az bu kadar kuvvetle tutulmalıdır.", "Force on the plug F<sub>p</sub> = P·A<sub>p</sub> = {=F/(a/10000)+100*d:0} · {=At/10000:4} = {=(F/(a/10000)+100*d)*At/10000:1} N; it must be held with at least this force.", "Kraft auf den Stopfen F<sub>S</sub> = P·A<sub>S</sub> = {=F/(a/10000)+100*d:0} · {=At/10000:4} = {=(F/(a/10000)+100*d)*At/10000:1} N; mindestens so stark muss er gehalten werden.")]),
      },
      { // k4 ters: ucu kapalı şırınga, alttaki basınç ölçeri okuyor → pistona uygulanan kuvvet (N)
        unit: "N", decimals: 1,
        vars: { Ps: { values: [50, 80, 100, 120] }, h: { values: [5, 8, 10] }, a: { values: [2, 2.5, 4, 5] } },
        where: [isInt("(Ps * 1000 - 800 * 10 * h / 100) * a / 10000", 1)],
        answer: "(Ps * 1000 - 800 * 10 * h / 100) * a / 10000", distractors: ["Ps * 1000 * a / 10000", "(Ps * 1000 + 800 * 10 * h / 100) * a / 10000", "(Ps * 1000 - 800 * 10 * h / 100) * a / 1000", "(Ps * 1000 - 800 * 10 * h) * a / 10000"],
        figure: (v, f) => {
          const s = f.svg(340, 180), y = 70, hp = 6 * v.h;
          s.add(f.rect(150, y + 10, 40, hp - 10, "liq2"), f.polyline([[150, y - 30], [150, y + hp], [190, y + hp], [190, y - 30]], "ln thick"),
            f.rect(152, y, 36, 10, "obj"), f.line(170, y, 170, y - 34, "ln thick"), f.line(158, y - 34, 182, y - 34, "ln thick"),
            f.arrow(170, y - 62, 170, y - 38, "acc", 8), f.text(180, y - 54, "F = ?", { size: 12, a: "start", halo: true }),
            f.line(170, y + hp, 170, y + hp + 12, "ln thick"), f.circle(170, y + hp + 24, 12), f.text(188, y + hp + 24, f.n(v.Ps) + " kPa", { size: 12, a: "start", halo: true }),
            f.dimV(206, y + 10, y + hp, "h = " + f.n(v.h) + " cm", false, true), f.text(140, y + 20, FC(f, "piston: ", "piston: ", "Kolben: ") + f.n(v.a) + " cm²", { size: 11, a: "end", halo: true }));
          return s;
        },
        text: X((w) => w("Düşey tutulan bir şırınganın içi tamamen yağla (800 kg/m³) doludur ve alt ucu bir basınç ölçere bağlıdır. Pistonun alanı {a} cm², piston ile ölçer arasındaki düşey uzaklık {h} cm'dir. Pistona aşağı doğru bir kuvvet uygulandığında ölçer {Ps} kPa gösteriyor. Pistona uygulanan kuvvet kaç N'dur? (g = 10 N/kg; piston ağırlığı ve açık hava basıncı hesaba katılmaz.)",
          "A syringe held vertically is completely full of oil (800 kg/m³), and its lower end is connected to a pressure gauge. The piston area is {a} cm², and the vertical distance between the piston and the gauge is {h} cm. When a downward force is applied to the piston, the gauge reads {Ps} kPa. What is the force on the piston, in N? (g = 10 N/kg; ignore the piston's weight and atmospheric pressure.)",
          "Eine senkrecht gehaltene Spritze ist vollständig mit Öl (800 kg/m³) gefüllt; ihr unteres Ende ist mit einem Manometer verbunden. Die Kolbenfläche beträgt {a} cm², der senkrechte Abstand zwischen Kolben und Manometer {h} cm. Wird auf den Kolben eine Kraft nach unten ausgeübt, zeigt das Manometer {Ps} kPa. Wie groß ist die Kraft auf den Kolben in N? (g = 10 N/kg; Kolbengewicht und Luftdruck werden nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Ölçerin gösterdiği, pistonun ilettiği basınç ile yağ sütununun basıncının toplamıdır; yağ sütunu: ρ·g·h = 800 · 10 · {=h/100:2} = {=80*h:0} Pa. Pistonun ilettiği: {=1000*Ps:0} − {=80*h:0} = {=1000*Ps-80*h:0} Pa.", "The gauge reads the sum of the pressure transmitted by the piston and that of the oil column; oil column: ρ·g·h = 800 · 10 · {=h/100:2} = {=80*h:0} Pa. Transmitted by the piston: {=1000*Ps:0} − {=80*h:0} = {=1000*Ps-80*h:0} Pa.", "Das Manometer zeigt die Summe aus übertragenem Kolbendruck und Druck der Ölsäule; Ölsäule: ρ·g·h = 800 · 10 · {=h/100:2} = {=80*h:0} Pa. Vom Kolben übertragen: {=1000*Ps:0} − {=80*h:0} = {=1000*Ps-80*h:0} Pa."),
          w("Pascal: F = ΔP·a = {=1000*Ps-80*h:0} · {=a/10000:5} = {=(1000*Ps-80*h)*a/10000:1} N.", "Pascal: F = ΔP·a = {=1000*Ps-80*h:0} · {=a/10000:5} = {=(1000*Ps-80*h)*a/10000:1} N.", "Pascal: F = ΔP·a = {=1000*Ps-80*h:0} · {=a/10000:5} = {=(1000*Ps-80*h)*a/10000:1} N.")]),
      },
      { // k5 katmanlı: kapalı kapta altta su, üstte yağ; pistonlu → taban basıncı (kPa)
        vars: { a: { values: [50, 100] }, F: { values: [100, 200, 300, 500] }, hy: { values: [20, 30, 40] }, hs: { values: [30, 40, 50] } },
        answer: "F / (a / 10000) / 1000 + (800 * 10 * hy / 100 + 1000 * 10 * hs / 100) / 1000", distractors: ["10 * F / a + 0.1 * (hy + hs)", "0.08 * hy + 0.1 * hs", "10 * F / a + 0.08 * hy", "F / a + 0.08 * hy + 0.1 * hs"],
        figure: (v, f) => {
          const s = f.svg(340, 200), y = 70, hp = 1.5 * (v.hy + v.hs) - 12, lh2 = 1.5 * v.hs;
          kapaliKap(f, s, 90, y, 150, hp, 30, 22, { F: "F = " + f.n(v.F) + " N", cls: "liq2", lh2 });
          s.add(f.dimV(256, y - 12, y + hp - lh2, FC(f, "yağ: ", "oil: ", "Öl: ") + f.n(v.hy) + " cm", false, true), f.dimV(256, y + hp - lh2, y + hp, FC(f, "su: ", "water: ", "Wasser: ") + f.n(v.hs) + " cm", false, true),
            f.text(142, y - 8, FC(f, "piston: ", "piston: ", "Kolben: ") + f.n(v.a) + " cm²", { size: 11, a: "end", halo: true }));
          return s;
        },
        text: X((w) => w("Kapalı bir kapta, altta {hs} cm yüksekliğinde su, üstünde suyla karışmayan yağ (800 kg/m³) vardır. Yağ, kabın boynundaki pistona kadar uzanır (arada hava yoktur) ve pistonun alt yüzü ile su yüzeyi arasındaki düşey uzaklık {hy} cm'dir. Alanı {a} cm² olan pistona aşağı doğru {F} N'luk kuvvet uygulanıyor. Kap tabanındaki basınç kaç kPa'dır? (ρ<sub>su</sub> = 1000 kg/m³, g = 10 N/kg; piston ağırlığı ve açık hava basıncı hesaba katılmaz.)",
          "A closed vessel contains water {hs} cm deep at the bottom and, above it, oil (800 kg/m³) that does not mix with water. The oil reaches the piston in the vessel's neck (no air in between), and the vertical distance from the underside of the piston to the water surface is {hy} cm. A downward force of {F} N is applied to the piston, whose area is {a} cm². What is the pressure at the bottom of the vessel, in kPa? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 N/kg; ignore the piston's weight and atmospheric pressure.)",
          "Ein geschlossenes Gefäß enthält unten {hs} cm hoch Wasser und darüber nicht mischbares Öl (800 kg/m³). Das Öl reicht ohne Luft bis zum Kolben im Hals; der senkrechte Abstand von der Kolbenunterseite zur Wasseroberfläche beträgt {hy} cm. Auf den Kolben der Fläche {a} cm² wirkt eine Kraft von {F} N nach unten. Wie groß ist der Druck am Gefäßboden in kPa? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 N/kg; Kolbengewicht und Luftdruck werden nicht berücksichtigt.)")),
        steps: X((w) => [
          w("Pascal: pistonun ilettiği basınç ΔP = F / a = {F} / {=a/10000:3} = {=10*F/a:1} kPa.", "Pascal: pressure transmitted by the piston ΔP = F / a = {F} / {=a/10000:3} = {=10*F/a:1} kPa.", "Pascal: vom Kolben übertragener Druck ΔP = F / a = {F} / {=a/10000:3} = {=10*F/a:1} kPa."),
          w("Sıvı katmanları: yağ 800 · 10 · {=hy/100:2} = {=0.08*hy:1} kPa, su 1000 · 10 · {=hs/100:2} = {=0.1*hs:1} kPa; P = {=10*F/a:1} + {=0.08*hy:1} + {=0.1*hs:1} = {=10*F/a+0.08*hy+0.1*hs:1} kPa.", "Liquid layers: oil 800 · 10 · {=hy/100:2} = {=0.08*hy:1} kPa, water 1000 · 10 · {=hs/100:2} = {=0.1*hs:1} kPa; P = {=10*F/a:1} + {=0.08*hy:1} + {=0.1*hs:1} = {=10*F/a+0.08*hy+0.1*hs:1} kPa.", "Flüssigkeitsschichten: Öl 800 · 10 · {=hy/100:2} = {=0.08*hy:1} kPa, Wasser 1000 · 10 · {=hs/100:2} = {=0.1*hs:1} kPa; P = {=10*F/a:1} + {=0.08*hy:1} + {=0.1*hs:1} = {=10*F/a+0.08*hy+0.1*hs:1} kPa.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
