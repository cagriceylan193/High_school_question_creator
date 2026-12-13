// FİZİK · bhh (12. sınıf) — açık uçlu kalıplar (#83, aile41-12; BHH Maarif programında yok).
//   Gezegenden geçen tünel (yazılı): Dünya (merkezden r uzakta sürat), Ay (r uzakta ivme), Mars (derindeki platformdan bırakma:
//     periyot genlikten bağımsız), Dünya'da merkezden geçmeyen kiriş tüneli (aynı süre), küçük gezegen (ω² = 4πGρ/3);
//   Yaylı kütle ölçer (yazılı): ISS koltuğu, iki yaylı deney tablası, ayar kütleli numune tartıcı, hava rayı (10 salınım süresi),
//     Dünya'da uzamayla kalibre edilen yay + yörüngede frekans.
// Gök cisimlerinin yarıçap ve yüzey çekim ivmeleri gerçek değerlerdir. Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile41-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const OLC = (f) => f.t({ tr: "(ölçeksiz)", en: "(not to scale)", de: "(nicht maßstäblich)" });

  // ---------- fiz12-bhh-tunel-dunya-acik: düzgün küre içinden geçen tünelde BHH, ω = √(g/R); öbür uca varış T/2 + sürat/ivme ----------
  { // aile bhh-tunel-dunya
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const veri = (f, x, y, satirlar) => satirlar.map((t, i) => f.text(x, y + i * 18, t, { a: "start", halo: true, size: 12 })).join("");
    const DK = L3("dk", "min", "min");
    const UZAY = ["Cismin tünel duvarlarına sürtünmediğini, tünelde hava olmadığını ve gök cisminin dönmesinin etkisiz olduğunu kabul ediniz. ", "Assume that the body does not rub against the tunnel walls, that there is no air in the tunnel and that the rotation of the body can be ignored. ", "Nimm an, dass der Körper nicht an den Tunnelwänden reibt, dass im Tunnel keine Luft ist und dass die Drehung des Himmelskörpers keine Rolle spielt. "];
    const MODEL = ["Gök cismi özkütlesi her yerde aynı olan bir küre kabul edilirse, merkezden r uzaklıktaki çekim ivmesi g·r/R olur ve cisim tünelde ω = √(g/R) açısal frekanslı basit harmonik hareket yapar. ",
      "If the body is taken as a sphere with the same density everywhere, the gravitational acceleration at distance r from the centre is g·r/R, and the object performs simple harmonic motion in the tunnel with angular frequency ω = √(g/R). ",
      "Betrachtet man den Himmelskörper als Kugel mit überall gleicher Dichte, ist die Fallbeschleunigung im Abstand r vom Mittelpunkt g·r/R, und der Körper führt im Tunnel eine harmonische Schwingung mit der Kreisfrequenz ω = √(g/R) aus. "];
    // düz tünel: merkezden dp uzaklıkta, açısı a (°) olan kiriş; iki kenar çizgisi
    const tunel = (f, cx, cy, R, a, dp = 0) => {
      const t = (a * Math.PI) / 180, ux = Math.cos(t), uy = Math.sin(t), nx = -uy, ny = ux, h = Math.sqrt(R * R - dp * dp) - 1;
      let g = "";
      for (const o of [-4, 4]) g += f.line(cx + nx * (dp + o) - ux * h, cy + ny * (dp + o) - uy * h, cx + nx * (dp + o) + ux * h, cy + ny * (dp + o) + uy * h);
      return g;
    };
    const kutu = (f, x, y, cls) => f.rect(x - 5, y - 5, 10, 10, cls || "obj", 1);
    const kraterler = (f, L) => L.map(([x, y, r]) => f.circle(x, y, r, "ghost")).join("");
    const figs = {
      1: (v, f) => { // Dünya, yatay çap tüneli; cisim sol ağızda; merkezden r uzaktaki nokta (ölçekli)
        const s = f.svg(340, 210), cx = 110, cy = 105, R = 80, xr = cx + (v.r / 6370) * R;
        s.add(f.circle(cx, cy, R, "obj"), tunel(f, cx, cy, R, 0), kutu(f, cx - R + 7, cy), f.dot(cx, cy, 2.5),
          f.line(cx, cy, cx + R * Math.cos(-2.1), cy + R * Math.sin(-2.1), "thin"), f.text(cx - 50, cy - 36, "R", { halo: true, size: 12 }),
          f.dot(xr, cy, 3), f.text(xr, cy - 16, "v = ?", { halo: true, size: 12 }), f.dimH(cx, xr, cy + 20, "r", true, true),
          f.text(cx, cy + R + 14, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut", size: 11 }),
          veri(f, 206, 70, ["R = 6370 km", "g = " + FC(f, "9,8", "9.8", "9,8") + " m/s²", "r = " + f.n(v.r) + " km"]));
        return s;
      },
      2: (v, f) => { // Ay, kutuptan kutba düşey tünel; cisim üst ağızda; merkezin altında r uzakta ivme (ölçekli)
        const s = f.svg(340, 210), cx = 110, cy = 105, R = 80, yr = cy + (v.r / 1737) * R;
        s.add(f.circle(cx, cy, R, "obj"), kraterler(f, [[78, 70, 12], [154, 154, 9], [72, 140, 8], [146, 66, 7]]), tunel(f, cx, cy, R, 90),
          kutu(f, cx, cy - R + 7), f.dot(cx, cy, 2.5), f.dot(cx, yr, 3), f.arrow(cx + 10, yr, cx + 10, yr - 22, "acc", 7), f.text(cx + 16, yr - 12, "a = ?", { a: "start", halo: true, size: 12 }),
          f.dimV(cx - 18, cy, yr, "r", true, true), f.text(cx, cy + R + 14, FC(f, "Ay", "Moon", "Mond"), { cls: "mut", size: 11 }),
          veri(f, 206, 70, ["R = 1737 km", "g = " + FC(f, "1,62", "1.62", "1,62") + " m/s²", "r = " + f.n(v.r) + " km"]));
        return s;
      },
      3: (v, f) => { // Mars, yatay tünel; kapsül yüzeyden d derinlikteki platformda (ölçekli); karşı simetrik nokta hayalet
        const s = f.svg(340, 210), cx = 110, cy = 105, R = 80, dp = (v.d / 3390) * R;
        s.add(f.circle(cx, cy, R, "obj"), tunel(f, cx, cy, R, 0), f.line(cx - R + dp - 7, cy + 5, cx - R + dp + 7, cy + 5, "ln thick"),
          kutu(f, cx - R + dp, cy - 1), kutu(f, cx + R - dp, cy - 1, "ghost"), f.dot(cx, cy, 2.5), f.text(cx, cy + 18, "v_{max} = ?", { halo: true, size: 12 }),
          f.dimH(cx - R, cx - R + dp, cy - 20, "", false, true), f.text(cx - R + dp + 10, cy - 22, "d", { a: "start", halo: true, size: 12 }), f.text(cx, cy + R + 14, "Mars", { cls: "mut", size: 11 }),
          veri(f, 206, 70, ["R = 3390 km", "g = " + FC(f, "3,71", "3.71", "3,71") + " m/s²", "d = " + f.n(v.d) + " km"]));
        return s;
      },
      4: (v, f) => { // Dünya, merkezden geçmeyen kiriş tüneli A–B (ölçeksiz)
        const s = f.svg(340, 222), cx = 110, cy = 112, R = 84, dp = 44, h = Math.sqrt(R * R - dp * dp);
        s.add(f.circle(cx, cy, R, "obj"), tunel(f, cx, cy, R, 0, -dp), kutu(f, cx - h + 8, cy - dp), f.dot(cx, cy, 2.5), f.text(cx + 10, cy + 6, "O", { a: "start", halo: true, size: 11 }),
          f.dashed(cx, cy, cx, cy - dp), f.dot(cx - h, cy - dp, 3), f.dot(cx + h, cy - dp, 3),
          f.text(cx - h - 8, cy - dp - 6, "A", { a: "end", halo: true, cls: "b", size: 12 }), f.text(cx + h + 8, cy - dp - 6, "B", { a: "start", halo: true, cls: "b", size: 12 }),
          f.dimH(cx - h, cx + h, cy - dp + 18, "L", true, true), f.text(cx, cy + R + 12, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut", size: 11 }),
          veri(f, 206, 70, ["R = 6370 km", "g = " + FC(f, "9,8", "9.8", "9,8") + " m/s²", "L = " + f.n(v.L) + " km"]), f.text(206, 136, OLC(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // küçük gezegen (asteroit), eğik çap tüneli; cisim ağızda (ölçeksiz)
        const s = f.svg(340, 210), cx = 110, cy = 105, R = 72, a = -30, t = (a * Math.PI) / 180;
        s.add(f.circle(cx, cy, R, "obj"), kraterler(f, [[86, 140, 10], [140, 72, 8], [74, 76, 6], [158, 152, 8]]), tunel(f, cx, cy, R, a),
          kutu(f, cx - (R - 7) * Math.cos(t), cy - (R - 7) * Math.sin(t)), f.dot(cx, cy, 2.5), f.text(cx + 26, cy + 18, "v_{max} = ?", { halo: true, size: 12 }),
          f.text(cx, cy + R + 16, FC(f, "küçük gezegen", "minor planet", "Kleinplanet"), { cls: "mut", size: 11 }),
          veri(f, 200, 70, ["R = " + f.n(v.R) + " km", "ρ = " + f.n(v.rho) + " kg/m³"]), f.text(200, 116, OLC(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
    };
    const QT = ["Cisim tünelin öbür ağzına kaç dakikada varır?", "After how many minutes does the object reach the other end of the tunnel?", "Nach wie vielen Minuten erreicht der Körper das andere Tunnelende?"];
    const ST = (R, g, Rm) => [
      `ω = √(g/R) = √(${g[0]} / ${Rm[0]}) ≈ {w:3}·10⁻³ rad/s. Öbür uca varış yarım periyottur: t = T/2 = π/ω = 3,14 / ({w:3}·10⁻³) ≈ {ts:0} s ≈ {tm:1} dk.`,
      `ω = √(g/R) = √(${g[1]} / ${Rm[1]}) ≈ {w:3}·10⁻³ rad/s. Reaching the other end takes half a period: t = T/2 = π/ω = 3.14 / ({w:3}·10⁻³) ≈ {ts:0} s ≈ {tm:1} min.`,
      `ω = √(g/R) = √(${g[2]} / ${Rm[2]}) ≈ {w:3}·10⁻³ rad/s. Bis zum anderen Ende vergeht eine halbe Periode: t = T/2 = π/ω = 3,14 / ({w:3}·10⁻³) ≈ {ts:0} s ≈ {tm:1} min.`];
    QB.add({
      id: "fiz12-bhh-tunel-dunya-acik", subject: "fizik", topic: "bhh", grade: 12, level: 2,
      aile: "bhh-tunel-dunya",
      type: "yazili",
      parts: [P(DK, "tm", 1, QT, ["t = π√(R/g)", "t = π√(R/g)", "t = π√(R/g)"]),
        P("km/s", "v", 2, ["Sürat kaç km/s'dir?", "What is the speed, in km/s?", "Wie groß ist die Geschwindigkeit in km/s?"], ["v = ω√(R² − r²)", "v = ω√(R² − r²)", "v = ω√(R² − r²)"])],
      scenarios: [
        { // k1: Dünya — yarım periyot; merkezden r uzaktan geçerken sürat
          vars: { r: { values: [1000, 2000, 3000, 4000, 5000] }, w: "sqrt(9.8 / 6370000) * 1000", ts: "3.14 / (w / 1000)", tm: "ts / 60", v: "w / 1000 * sqrt(6370 * 6370 - r * r)" },
          figure: figs[1],
          text: X((w) => w("Dünya'nın merkezinden geçerek bir yüzeyden karşı yüzeye uzanan düz bir tünel kazıldığını düşünelim. Tünelin bir ağzından ilk hızsız bırakılan bir cisim merkeze doğru düşmeye başlıyor. " + MODEL[0] + "Dünya'nın yarıçapı R = 6370 km, yüzeydeki çekim ivmesi g = 9,8 m/s²'dir. " + UZAY[0] + "(π = 3,14) " + SON[0],
            "Imagine a straight tunnel dug through the centre of the Earth from one side of the surface to the other. An object released from rest at one end of the tunnel starts falling towards the centre. " + MODEL[1] + "The Earth's radius is R = 6370 km and the gravitational acceleration at the surface is g = 9.8 m/s². " + UZAY[1] + "(π = 3.14) " + SON[1],
            "Stell dir einen geraden Tunnel vor, der durch den Erdmittelpunkt von einer Seite der Oberfläche zur anderen gegraben wurde. Ein Körper, der an einem Tunnelende aus der Ruhe losgelassen wird, beginnt zum Mittelpunkt zu fallen. " + MODEL[2] + "Der Erdradius ist R = 6370 km, die Fallbeschleunigung an der Oberfläche g = 9,8 m/s². " + UZAY[2] + "(π = 3,14) " + SON[2])),
          parts: [
            P(DK, "tm", 1, QT, ST(0, ["9,8", "9.8", "9,8"], ["6,37·10⁶", "6.37·10⁶", "6,37·10⁶"])),
            P("km/s", "v", 2, ["Cisim, merkezden r = {r} km uzaktaki noktadan geçerken sürati kaç km/s'dir?", "What is the object's speed, in km/s, as it passes the point r = {r} km from the centre?", "Wie groß ist die Geschwindigkeit des Körpers in km/s, wenn er den Punkt im Abstand r = {r} km vom Mittelpunkt passiert?"],
              ["Genlik A = R = 6370 km (cisim ağızda durgun). BHH'de v = ω·√(A² − x²) = {w:3}·10⁻³ · √(6370² − {r}²) km/s ≈ {v:2} km/s.",
                "The amplitude is A = R = 6370 km (the object is at rest at the opening). In SHM v = ω·√(A² − x²) = {w:3}·10⁻³ · √(6370² − {r}²) km/s ≈ {v:2} km/s.",
                "Die Amplitude ist A = R = 6370 km (der Körper ruht an der Öffnung). Bei der harmonischen Schwingung gilt v = ω·√(A² − x²) = {w:3}·10⁻³ · √(6370² − {r}²) km/s ≈ {v:2} km/s."])],
        },
        { // k2: Ay — kutuptan kutba; merkezden r uzakta ivme
          vars: { r: { values: [300, 600, 900, 1200, 1500] }, w: "sqrt(1.62 / 1737000) * 1000", ts: "3.14 / (w / 1000)", tm: "ts / 60", a: "1.62 * r / 1737" },
          figure: figs[2],
          text: X((w) => w("Ay'ın kuzey kutbundan güney kutbuna, merkezinden geçen düz bir tünel açıldığını düşünelim. Kuzey kutbundaki ağızdan bir kutu ilk hızsız bırakılıyor. " + MODEL[0] + "Ay'ın yarıçapı R = 1737 km, yüzeydeki çekim ivmesi g = 1,62 m/s²'dir. " + UZAY[0] + "(π = 3,14) " + SON[0],
            "Imagine a straight tunnel through the centre of the Moon from its north pole to its south pole. A box is released from rest at the opening at the north pole. " + MODEL[1] + "The Moon's radius is R = 1737 km and the gravitational acceleration at its surface is g = 1.62 m/s². " + UZAY[1] + "(π = 3.14) " + SON[1],
            "Stell dir einen geraden Tunnel durch den Mondmittelpunkt vom Nordpol zum Südpol vor. Eine Kiste wird an der Öffnung am Nordpol aus der Ruhe losgelassen. " + MODEL[2] + "Der Mondradius ist R = 1737 km, die Fallbeschleunigung an der Oberfläche g = 1,62 m/s². " + UZAY[2] + "(π = 3,14) " + SON[2])),
          parts: [
            P(DK, "tm", 1, ["Kutu güney kutbundaki ağza kaç dakikada varır?", "After how many minutes does the box reach the opening at the south pole?", "Nach wie vielen Minuten erreicht die Kiste die Öffnung am Südpol?"], ST(0, ["1,62", "1.62", "1,62"], ["1,737·10⁶", "1.737·10⁶", "1,737·10⁶"])),
            P("m/s²", "a", 2, ["Kutu, merkezin öbür yanında merkezden r = {r} km uzaktayken ivmesinin büyüklüğü kaç m/s²'dir?", "What is the magnitude of the box's acceleration, in m/s², when it is r = {r} km from the centre on the far side?", "Wie groß ist der Betrag der Beschleunigung der Kiste in m/s², wenn sie sich auf der anderen Seite r = {r} km vom Mittelpunkt entfernt befindet?"],
              ["İvme her yerde merkeze yönelir ve uzaklıkla orantılıdır: a = ω²·r = g·r/R = 1,62 · {r}/1737 ≈ {a:2} m/s². (Merkezi geçen kutu yavaşlamaktadır.)",
                "The acceleration always points to the centre and is proportional to the distance: a = ω²·r = g·r/R = 1.62 · {r}/1737 ≈ {a:2} m/s². (Having passed the centre, the box is slowing down.)",
                "Die Beschleunigung zeigt stets zum Mittelpunkt und ist proportional zum Abstand: a = ω²·r = g·r/R = 1,62 · {r}/1737 ≈ {a:2} m/s². (Nach dem Mittelpunkt wird die Kiste langsamer.)"])],
        },
        { // k3: Mars — d derinlikteki platformdan bırakma: genlik R − d, süre yine T/2; en büyük sürat ω(R − d)
          vars: { d: { values: [200, 400, 600, 800, 1000] }, w: "sqrt(3.71 / 3390000) * 1000", ts: "3.14 / (w / 1000)", tm: "ts / 60", v: "w / 1000 * (3390 - d)" },
          figure: figs[3],
          text: X((w) => w("Mars'ın merkezinden geçen düz bir tünelde, yüzeyden d = {d} km derinlikteki bir platformdan bir kapsül ilk hızsız bırakılıyor. " + MODEL[0] + "Mars'ın yarıçapı R = 3390 km, yüzeydeki çekim ivmesi g = 3,71 m/s²'dir. " + UZAY[0] + "(π = 3,14) " + SON[0],
            "In a straight tunnel through the centre of Mars, a capsule is released from rest from a platform at depth d = {d} km below the surface. " + MODEL[1] + "The radius of Mars is R = 3390 km and the gravitational acceleration at its surface is g = 3.71 m/s². " + UZAY[1] + "(π = 3.14) " + SON[1],
            "In einem geraden Tunnel durch den Marsmittelpunkt wird eine Kapsel von einer Plattform in d = {d} km Tiefe unter der Oberfläche aus der Ruhe losgelassen. " + MODEL[2] + "Der Marsradius ist R = 3390 km, die Fallbeschleunigung an der Oberfläche g = 3,71 m/s². " + UZAY[2] + "(π = 3,14) " + SON[2])),
          parts: [
            P(DK, "tm", 1, ["Kapsül, tünelin öbür yanında aynı derinlikteki noktaya (sürati yeniden sıfır olduğu yere) kaç dakikada varır?", "After how many minutes does the capsule reach the point at the same depth on the other side of the tunnel (where its speed is zero again)?", "Nach wie vielen Minuten erreicht die Kapsel den Punkt in gleicher Tiefe auf der anderen Tunnelseite (wo ihre Geschwindigkeit wieder null ist)?"],
              ["Kapsül genliği A = R − d olan BHH yapar; BHH'de periyot genliğe bağlı değildir. ω = √(3,71 / 3,39·10⁶) ≈ {w:3}·10⁻³ rad/s; t = T/2 = π/ω ≈ {ts:0} s ≈ {tm:1} dk (ağızdan bırakılsaydı da aynı olurdu).",
                "The capsule performs SHM with amplitude A = R − d; in SHM the period does not depend on the amplitude. ω = √(3.71 / 3.39·10⁶) ≈ {w:3}·10⁻³ rad/s; t = T/2 = π/ω ≈ {ts:0} s ≈ {tm:1} min (the same as if it were released at the opening).",
                "Die Kapsel schwingt harmonisch mit der Amplitude A = R − d; die Periode hängt nicht von der Amplitude ab. ω = √(3,71 / 3,39·10⁶) ≈ {w:3}·10⁻³ rad/s; t = T/2 = π/ω ≈ {ts:0} s ≈ {tm:1} min (genauso, als würde sie an der Öffnung losgelassen)."]),
            P("km/s", "v", 2, ["Kapsülün en büyük sürati kaç km/s'dir?", "What is the capsule's greatest speed, in km/s?", "Wie groß ist die größte Geschwindigkeit der Kapsel in km/s?"],
              ["En büyük sürat merkezde: v<sub>max</sub> = ω·A = ω·(R − d) = {w:3}·10⁻³ · ({=3390-d}) km/s ≈ {v:2} km/s.",
                "The greatest speed is at the centre: v<sub>max</sub> = ω·A = ω·(R − d) = {w:3}·10⁻³ · ({=3390-d}) km/s ≈ {v:2} km/s.",
                "Die größte Geschwindigkeit hat sie im Mittelpunkt: v<sub>max</sub> = ω·A = ω·(R − d) = {w:3}·10⁻³ · ({=3390-d}) km/s ≈ {v:2} km/s."])],
        },
        { // k4: Dünya'da kiriş tüneli A–B (merkezden geçmez): süre yine π/ω; en büyük sürat ω·L/2
          vars: { L: { values: [300, 450, 600, 800, 1000] }, w: "sqrt(9.8 / 6370000) * 1000", ts: "3.14 / (w / 1000)", tm: "ts / 60", v: "w / 1000 * L / 2 * 1000" },
          figure: figs[4],
          text: X((w) => w("Dünya yüzeyindeki iki şehir A ve B arasında, merkezden geçmeyen düz bir (kiriş) tünel kazıldığını düşünelim; tünelin uzunluğu L = {L} km'dir. A'daki ağızdan ilk hızsız bırakılan bir vagon tünelde kaymaya başlıyor. Dünya'yı özkütlesi her yerde aynı olan bir küre kabul edersek, merkezden r uzaklıkta çekim ivmesi g·r/R olur; Dünya'nın yarıçapı R = 6370 km, yüzeyde g = 9,8 m/s²'dir. " + UZAY[0] + "(π = 3,14) " + SON[0],
            "Imagine a straight (chord) tunnel dug between two cities A and B on the Earth's surface that does not pass through the centre; the tunnel is L = {L} km long. A wagon released from rest at the opening at A starts sliding in the tunnel. If the Earth is taken as a sphere with the same density everywhere, the gravitational acceleration at distance r from the centre is g·r/R; the Earth's radius is R = 6370 km and g = 9.8 m/s² at the surface. " + UZAY[1] + "(π = 3.14) " + SON[1],
            "Stell dir einen geraden Tunnel (eine Sehne) zwischen zwei Städten A und B auf der Erdoberfläche vor, der nicht durch den Mittelpunkt führt; der Tunnel ist L = {L} km lang. Ein an der Öffnung in A aus der Ruhe losgelassener Wagen beginnt im Tunnel zu gleiten. Betrachtet man die Erde als Kugel mit überall gleicher Dichte, ist die Fallbeschleunigung im Abstand r vom Mittelpunkt g·r/R; der Erdradius ist R = 6370 km, an der Oberfläche g = 9,8 m/s². " + UZAY[2] + "(π = 3,14) " + SON[2])),
          parts: [
            P(DK, "tm", 1, ["Vagon B'ye kaç dakikada varır?", "After how many minutes does the wagon reach B?", "Nach wie vielen Minuten erreicht der Wagen B?"],
              ["Tünelin ortasından x uzaklıkta, g·r/R ivmesinin tünel boyunca bileşeni (g/R)·x olur (r'nin tünel yönündeki bileşeni x'tir). Hareket yine ω = √(g/R) ≈ {w:3}·10⁻³ rad/s ile BHH'dir ve süre tünelin uzunluğuna bağlı değildir: t = π/ω ≈ {ts:0} s ≈ {tm:1} dk.",
                "At distance x from the middle of the tunnel, the component of the acceleration g·r/R along the tunnel is (g/R)·x (the component of r along the tunnel is x). So the motion is again SHM with ω = √(g/R) ≈ {w:3}·10⁻³ rad/s, and the time does not depend on the tunnel length: t = π/ω ≈ {ts:0} s ≈ {tm:1} min.",
                "Im Abstand x von der Tunnelmitte ist die Komponente der Beschleunigung g·r/R längs des Tunnels (g/R)·x (die Komponente von r längs des Tunnels ist x). Die Bewegung ist also wieder harmonisch mit ω = √(g/R) ≈ {w:3}·10⁻³ rad/s, und die Zeit hängt nicht von der Tunnellänge ab: t = π/ω ≈ {ts:0} s ≈ {tm:1} min."]),
            P("m/s", "v", 0, ["Vagonun en büyük sürati kaç m/s'dir?", "What is the wagon's greatest speed, in m/s?", "Wie groß ist die größte Geschwindigkeit des Wagens in m/s?"],
              ["Genlik tünelin yarı uzunluğudur: A = L/2 = {=L/2} km. En büyük sürat tünelin ortasında: v<sub>max</sub> = ω·A = {w:3}·10⁻³ · {=L/2}·10³ m/s ≈ {v:0} m/s.",
                "The amplitude is half the tunnel length: A = L/2 = {=L/2} km. The greatest speed is at the middle of the tunnel: v<sub>max</sub> = ω·A = {w:3}·10⁻³ · {=L/2}·10³ m/s ≈ {v:0} m/s.",
                "Die Amplitude ist die halbe Tunnellänge: A = L/2 = {=L/2} km. Die größte Geschwindigkeit wird in der Tunnelmitte erreicht: v<sub>max</sub> = ω·A = {w:3}·10⁻³ · {=L/2}·10³ m/s ≈ {v:0} m/s."])],
        },
        { // k5: küçük gezegen — g verilmez; özkütleden ω² = (4/3)πGρ; süre ve merkezdeki sürat
          vars: { rho: { values: [2000, 2500, 3000, 3500] }, R: { values: [50, 100, 150, 200, 250] }, w: "sqrt(4 / 3 * 3.14 * 6.67 * pow(10, -11) * rho) * 10000", ts: "3.14 / (w / 10000)", tm: "ts / 60", v: "w / 10000 * R * 1000" },
          figure: figs[5],
          text: X((w) => w("Yarıçapı R = {R} km, ortalama özkütlesi ρ = {rho} kg/m³ olan küresel bir küçük gezegenin (asteroit) merkezinden geçen düz bir tünel açıldığını düşünelim; bir ağızdan bir cisim ilk hızsız bırakılıyor. Küçük gezegen özkütlesi her yerde aynı olan bir küre kabul edilirse, merkezden r uzaklıktaki çekim ivmesi g(r) = (4/3)·π·G·ρ·r olur ve cisim tünelde ω² = (4/3)·π·G·ρ olan basit harmonik hareket yapar. " + UZAY[0] + "(G = 6,67·10⁻¹¹ N·m²/kg², π = 3,14) " + SON[0],
            "Imagine a straight tunnel through the centre of a spherical minor planet (asteroid) of radius R = {R} km and mean density ρ = {rho} kg/m³; an object is released from rest at one opening. If the minor planet is taken as a sphere with the same density everywhere, the gravitational acceleration at distance r from the centre is g(r) = (4/3)·π·G·ρ·r, and the object performs simple harmonic motion in the tunnel with ω² = (4/3)·π·G·ρ. " + UZAY[1] + "(G = 6.67·10⁻¹¹ N·m²/kg², π = 3.14) " + SON[1],
            "Stell dir einen geraden Tunnel durch den Mittelpunkt eines kugelförmigen Kleinplaneten (Asteroiden) mit dem Radius R = {R} km und der mittleren Dichte ρ = {rho} kg/m³ vor; an einer Öffnung wird ein Körper aus der Ruhe losgelassen. Betrachtet man den Kleinplaneten als Kugel mit überall gleicher Dichte, ist die Fallbeschleunigung im Abstand r vom Mittelpunkt g(r) = (4/3)·π·G·ρ·r, und der Körper schwingt im Tunnel harmonisch mit ω² = (4/3)·π·G·ρ. " + UZAY[2] + "(G = 6,67·10⁻¹¹ N·m²/kg², π = 3,14) " + SON[2])),
          parts: [
            P(DK, "tm", 1, QT,
              ["ω = √((4/3)·π·G·ρ) = √(4/3 · 3,14 · 6,67·10⁻¹¹ · {rho}) ≈ {w:3}·10⁻⁴ rad/s. Öbür uca varış yarım periyottur: t = π/ω ≈ {ts:0} s ≈ {tm:1} dk. (Süre yarıçapa bağlı değildir.)",
                "ω = √((4/3)·π·G·ρ) = √(4/3 · 3.14 · 6.67·10⁻¹¹ · {rho}) ≈ {w:3}·10⁻⁴ rad/s. Reaching the other end takes half a period: t = π/ω ≈ {ts:0} s ≈ {tm:1} min. (The time does not depend on the radius.)",
                "ω = √((4/3)·π·G·ρ) = √(4/3 · 3,14 · 6,67·10⁻¹¹ · {rho}) ≈ {w:3}·10⁻⁴ rad/s. Bis zum anderen Ende vergeht eine halbe Periode: t = π/ω ≈ {ts:0} s ≈ {tm:1} min. (Die Zeit hängt nicht vom Radius ab.)"]),
            P("m/s", "v", 1, ["Cismin en büyük sürati kaç m/s'dir?", "What is the object's greatest speed, in m/s?", "Wie groß ist die größte Geschwindigkeit des Körpers in m/s?"],
              ["Merkezde: v<sub>max</sub> = ω·R = {w:3}·10⁻⁴ · {R}·10³ m/s ≈ {v:1} m/s.", "At the centre: v<sub>max</sub> = ω·R = {w:3}·10⁻⁴ · {R}·10³ m/s ≈ {v:1} m/s.", "Im Mittelpunkt: v<sub>max</sub> = ω·R = {w:3}·10⁻⁴ · {R}·10³ m/s ≈ {v:1} m/s."])],
        },
      ],
    });
  }

  // ---------- fiz12-bhh-kutle-olcer-acik: yaylı kütle ölçer, T = 2π√(m/k); boş düzenekten k ya da kütle, yüklüyken bilinmeyen kütle ----------
  { // aile bhh-kutle-olcer
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const veri = (f, x, y, satirlar) => satirlar.map((t, i) => f.text(x, y + i * 18, t, { a: "start", halo: true, size: 12 })).join("");
    const PI = ["(π = 3,14)", "(π = 3.14)", "(π = 3,14)"];
    const figs = {
      1: (v, f) => { // ISS: duvara yayla bağlı, ray üzerinde kayan koltuk
        const s = f.svg(340, 190), yZ = 150;
        s.add(f.zemin("ray", 24, 320, yZ), f.duvar(24, 84, yZ, -1), f.yayCiz(24, 122, 152, 122, 10, 7),
          f.rect(152, 128, 76, 14, "obj", 2), f.circle(166, yZ - 4, 4), f.circle(214, yZ - 4, 4), f.rect(160, 112, 58, 14, "obj", 3), f.rect(214, 62, 12, 64, "obj", 3),
          f.text(234, 70, "m_0 = " + f.n(v.m0) + " kg", { a: "start", halo: true, size: 12 }), f.text(234, 94, FC(f, "koltuk", "seat", "Sitz"), { a: "start", cls: "mut", size: 11 }),
          veri(f, 16, 18, [FC(f, "boş: T_0 = ", "empty: T_0 = ", "leer: T_0 = ") + f.n(v.T0) + " s", FC(f, "astronotla: T = ", "with astronaut: T = ", "mit Astronaut: T = ") + f.n(v.T) + " s"]));
        return s;
      },
      2: (v, f) => { // iki duvar arasında iki yaya bağlı tabla; üstünde numune (hayalet)
        const s = f.svg(340, 190), yZ = 150;
        s.add(f.zemin("ray", 24, 316, yZ), f.duvar(24, 92, yZ, -1), f.duvar(316, 92, yZ, 1), f.yayCiz(24, 130, 140, 130, 9, 7), f.yayCiz(200, 130, 316, 130, 9, 7),
          f.rect(140, 110, 60, 40, "obj", 2), f.text(170, 132, FC(f, "tabla", "table", "Tisch"), { halo: true, size: 11 }), f.rect(156, 92, 28, 18, "ghost", 2),
          f.text(170, 80, FC(f, "numune", "sample", "Probe"), { cls: "mut", size: 11 }),
          f.text(82, 110, "k", { halo: true, size: 12 }), f.text(258, 110, "k", { halo: true, size: 12 }),
          veri(f, 16, 18, ["k = " + f.n(v.k) + " N/m", FC(f, "boş: T_0 = ", "empty: T_0 = ", "leer: T_0 = ") + f.n(v.T0) + " s", FC(f, "numuneyle: T = ", "with sample: T = ", "mit Probe: T = ") + f.n(v.T) + " s"]));
        return s;
      },
      3: (v, f) => { // yaya bağlı sepet + ölçüm tablosu
        const s = f.svg(340, 200);
        s.add(f.duseyYay({ cx: 70, yT: 24, yc: 128, bw: 46, bh: 34, tur: "basket" }), f.text(70, 168, FC(f, "sepet", "basket", "Korb"), { cls: "mut", size: 11 }),
          f.text(70, 188, FC(f, "ağırlıksız ortam", "weightless", "schwerelos"), { cls: "mut", size: 11 }),
          f.table(140, 40, [132, 60], 28, [[FC(f, "durum", "state", "Zustand"), "T (s)"], [FC(f, "boş sepet", "empty basket", "leerer Korb"), f.n(v.T0, 2)],
            ["+ m_k = " + f.n(v.mk) + " g", f.n(v.T1, 2)], [FC(f, "+ kaya numunesi", "+ rock sample", "+ Gesteinsprobe"), f.n(v.T2, 2)]]));
        return s;
      },
      4: (v, f) => { // hava rayı: delikli ray, yaya bağlı kızak
        const s = f.svg(340, 190);
        s.add(f.rect(20, 140, 300, 12, "obj", 2), f.duvar(20, 96, 140, -1), f.yayCiz(20, 124, 150, 124, 10, 7),
          f.poly([[150, 110], [212, 110], [222, 140], [140, 140]], "obj"), f.text(182, 92, "m = " + f.n(v.m) + " g", { halo: true, size: 12 }));
        for (let x = 36; x < 316; x += 20) s.add(f.dot(x, 146, 1.4));
        s.add(f.text(170, 168, FC(f, "hava rayı (sürtünmesiz)", "air track (frictionless)", "Luftkissenbahn (reibungsfrei)"), { cls: "mut", size: 11 }),
          veri(f, 16, 18, [FC(f, "10 salınım: t_1 = ", "10 oscillations: t_1 = ", "10 Schwingungen: t_1 = ") + f.n(v.t1) + " s", FC(f, "ek yükle: t_2 = ", "with load: t_2 = ", "mit Zusatzlast: t_2 = ") + f.n(v.t2) + " s"]));
        return s;
      },
      5: (v, f) => { // solda Dünya'da kalibrasyon (asılı kütle, uzama x), sağda yörüngede titreşen numune kutusu
        const s = f.svg(340, 200), yd = 86, yu = yd + Math.min(40, v.x * 4);
        s.add(f.tavan(40, 110, 24), f.yayCiz(75, 24, 75, yu, 10, 7), f.nesne("weight", 61, yu, 28, 30, ""), f.dashed(50, yd, 120, yd), f.dashed(50, yu, 120, yu),
          f.dimV(126, yd, yu, "x", false, true), f.text(75, yu + 46, "m = " + f.n(v.mt) + " kg", { halo: true, size: 12 }),
          f.text(75, 190, FC(f, "Dünya'da", "on Earth", "auf der Erde"), { cls: "b", size: 11 }), f.dashed(170, 16, 170, 190),
          f.rect(186, 70, 146, 64, "ghost", 4), f.duvar(192, 82, 124, -1), f.yayCiz(192, 104, 262, 104, 8, 6), f.nesne("crate", 262, 88, 34, 32, ""),
          f.text(258, 150, "f = " + f.n(v.fr) + " Hz", { halo: true, size: 12 }), f.text(258, 50, "m_{" + FC(f, "kutu", "box", "Kiste") + "} = " + FC(f, "0,5", "0.5", "0,5") + " kg", { halo: true, size: 12 }),
          f.text(258, 190, FC(f, "yörüngede", "in orbit", "im Orbit"), { cls: "b", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-kutle-olcer-acik", subject: "fizik", topic: "bhh", grade: 12, level: 2,
      aile: "bhh-kutle-olcer",
      type: "yazili",
      parts: [P("N/m", "k", 0, ["Yay sabiti kaç N/m'dir?", "What is the spring constant, in N/m?", "Wie groß ist die Federkonstante in N/m?"], ["k = 4π²m/T²", "k = 4π²m/T²", "k = 4π²m/T²"]),
        P("kg", "ma", 1, ["Kütle kaç kg'dır?", "What is the mass, in kg?", "Wie groß ist die Masse in kg?"], ["m = kT²/(4π²)", "m = kT²/(4π²)", "m = kT²/(4π²)"])],
      scenarios: [
        { // k1: ISS koltuğu — boş koltuğun periyodundan k; astronotla periyottan astronot kütlesi
          vars: { m0: { values: [10, 12, 14, 15] }, T0: { values: [0.8, 0.9, 1, 1.1] }, mh: { values: [55, 60, 65, 70, 75, 80, 85, 90] },
            T: "round(T0 * sqrt((m0 + mh) / m0), 2)", k: "4 * 3.14 * 3.14 * m0 / (T0 * T0)", ma: "k * T * T / (4 * 3.14 * 3.14) - m0" },
          figure: figs[1],
          text: X((w) => w("Uluslararası Uzay İstasyonu'nda her şey ağırlıksız olduğundan astronotların kütlesi baskül ya da dinamometreyle ölçülemez. Bunun için bir yaya bağlı, ray üzerinde sürtünmesiz kayabilen bir koltuk kullanılır: koltuk denge konumundan biraz çekilip bırakılır ve basit harmonik hareketin periyodu ölçülür. Boş koltuğun kütlesi m<sub>0</sub> = {m0} kg, boşken ölçülen periyot T<sub>0</sub> = {T0} s'dir. Bir astronot koltuğa sıkıca bağlanınca periyot T = {T} s ölçülüyor. " + PI[0] + " " + SON[0],
            "On the International Space Station everything is weightless, so the astronauts' mass cannot be measured with scales or a spring balance. Instead, a seat attached to a spring and able to slide without friction on a rail is used: the seat is pulled a little from equilibrium and released, and the period of the simple harmonic motion is measured. The empty seat has mass m<sub>0</sub> = {m0} kg and its measured period when empty is T<sub>0</sub> = {T0} s. When an astronaut is strapped tightly into the seat, the period is measured as T = {T} s. " + PI[1] + " " + SON[1],
            "Auf der Internationalen Raumstation ist alles schwerelos, daher lässt sich die Masse der Astronauten weder mit einer Waage noch mit einem Federkraftmesser bestimmen. Man benutzt dafür einen an einer Feder befestigten Sitz, der reibungsfrei auf einer Schiene gleiten kann: Der Sitz wird etwas aus der Gleichgewichtslage gezogen und losgelassen, und die Periode der harmonischen Schwingung wird gemessen. Der leere Sitz hat die Masse m<sub>0</sub> = {m0} kg, leer misst man die Periode T<sub>0</sub> = {T0} s. Wird ein Astronaut fest auf den Sitz geschnallt, misst man die Periode T = {T} s. " + PI[2] + " " + SON[2])),
          parts: [
            P("N/m", "k", 0, ["Yayın yay sabiti kaç N/m'dir?", "What is the spring constant of the spring, in N/m?", "Wie groß ist die Federkonstante der Feder in N/m?"],
              ["T<sub>0</sub> = 2π√(m<sub>0</sub>/k) ⇒ k = 4π²·m<sub>0</sub>/T<sub>0</sub>² = 4·3,14²·{m0} / {T0}² ≈ {k:0} N/m.", "T<sub>0</sub> = 2π√(m<sub>0</sub>/k) ⇒ k = 4π²·m<sub>0</sub>/T<sub>0</sub>² = 4·3.14²·{m0} / {T0}² ≈ {k:0} N/m.", "T<sub>0</sub> = 2π√(m<sub>0</sub>/k) ⇒ k = 4π²·m<sub>0</sub>/T<sub>0</sub>² = 4·3,14²·{m0} / {T0}² ≈ {k:0} N/m."]),
            P("kg", "ma", 1, ["Astronotun kütlesi kaç kg'dır?", "What is the astronaut's mass, in kg?", "Wie groß ist die Masse des Astronauten in kg?"],
              ["Salınan toplam kütle m<sub>0</sub> + m: T = 2π√((m<sub>0</sub> + m)/k) ⇒ m<sub>0</sub> + m = k·T²/(4π²) = {k:0}·{T}² / (4·3,14²) ≈ {=ma+m0:1} kg ⇒ m ≈ {ma:1} kg.",
                "The total oscillating mass is m<sub>0</sub> + m: T = 2π√((m<sub>0</sub> + m)/k) ⇒ m<sub>0</sub> + m = k·T²/(4π²) = {k:0}·{T}² / (4·3.14²) ≈ {=ma+m0:1} kg ⇒ m ≈ {ma:1} kg.",
                "Die gesamte schwingende Masse ist m<sub>0</sub> + m: T = 2π√((m<sub>0</sub> + m)/k) ⇒ m<sub>0</sub> + m = k·T²/(4π²) = {k:0}·{T}² / (4·3,14²) ≈ {=ma+m0:1} kg ⇒ m ≈ {ma:1} kg."])],
        },
        { // k2: iki yaylı deney tablası (k_eş = 2k) — boş periyottan tabla kütlesi; numuneyle periyottan numune kütlesi
          vars: { k: { values: [200, 250, 300, 400] }, T0: { values: [0.4, 0.45, 0.5, 0.55] }, mh: { values: [0.5, 1, 1.5, 2] },
            mt: "2 * k * T0 * T0 / (4 * 3.14 * 3.14)", T: "round(T0 * sqrt((mt + mh) / mt), 3)", ma: "2 * k * T * T / (4 * 3.14 * 3.14) - mt" },
          figure: figs[2],
          text: X((w) => w("Bir uzay istasyonundaki deney tablası, iki yanındaki iki özdeş yaya bağlıdır ve bir kızak üzerinde sürtünmesiz titreşebilir; her yayın sabiti k = {k} N/m'dir. Boş tablanın titreşim periyodu T<sub>0</sub> = {T0} s ölçülüyor. Tablaya bir deney numunesi sıkıca bağlanınca periyot T = {T} s oluyor. " + PI[0] + " " + SON[0],
            "An experiment table on a space station is attached to two identical springs, one on each side, and can vibrate without friction on a slide; each spring constant is k = {k} N/m. The period of the empty table is measured as T<sub>0</sub> = {T0} s. When a sample is fixed firmly to the table, the period becomes T = {T} s. " + PI[1] + " " + SON[1],
            "Ein Experimentiertisch auf einer Raumstation ist an zwei gleichen Federn befestigt, je eine auf jeder Seite, und kann auf einem Schlitten reibungsfrei schwingen; jede Federkonstante ist k = {k} N/m. Die Periode des leeren Tisches wird zu T<sub>0</sub> = {T0} s gemessen. Wird eine Probe fest auf dem Tisch befestigt, beträgt die Periode T = {T} s. " + PI[2] + " " + SON[2])),
          parts: [
            P("kg", "mt", 2, ["Tablanın kütlesi kaç kg'dır?", "What is the mass of the table, in kg?", "Wie groß ist die Masse des Tisches in kg?"],
              ["Tabla bir yana kayınca bir yay gerilir, öbürü sıkışır; ikisi de tablayı aynı yönde geri çeker: k<sub>eş</sub> = 2k = {=2*k} N/m. m<sub>t</sub> = k<sub>eş</sub>·T<sub>0</sub>²/(4π²) = {=2*k}·{T0}² / (4·3,14²) ≈ {mt:2} kg.",
                "When the table moves to one side, one spring is stretched and the other compressed; both pull the table back in the same direction: k<sub>eq</sub> = 2k = {=2*k} N/m. m<sub>t</sub> = k<sub>eq</sub>·T<sub>0</sub>²/(4π²) = {=2*k}·{T0}² / (4·3.14²) ≈ {mt:2} kg.",
                "Bewegt sich der Tisch zur Seite, wird eine Feder gedehnt und die andere gestaucht; beide ziehen den Tisch in dieselbe Richtung zurück: k<sub>ers</sub> = 2k = {=2*k} N/m. m<sub>t</sub> = k<sub>ers</sub>·T<sub>0</sub>²/(4π²) = {=2*k}·{T0}² / (4·3,14²) ≈ {mt:2} kg."]),
            P("kg", "ma", 2, ["Numunenin kütlesi kaç kg'dır?", "What is the mass of the sample, in kg?", "Wie groß ist die Masse der Probe in kg?"],
              ["m<sub>t</sub> + m = k<sub>eş</sub>·T²/(4π²) = {=2*k}·{T}² / (4·3,14²) ≈ {=ma+mt:2} kg ⇒ m ≈ {ma:2} kg.", "m<sub>t</sub> + m = k<sub>eq</sub>·T²/(4π²) = {=2*k}·{T}² / (4·3.14²) ≈ {=ma+mt:2} kg ⇒ m ≈ {ma:2} kg.", "m<sub>t</sub> + m = k<sub>ers</sub>·T²/(4π²) = {=2*k}·{T}² / (4·3,14²) ≈ {=ma+mt:2} kg ⇒ m ≈ {ma:2} kg."])],
        },
        { // k3: ayar kütleli numune tartıcı (k bilinmez) — oranlarla: sepet kütlesi; kaya numunesinin kütlesi
          vars: { kk: { values: [2, 3, 4] }, mb: { values: [40, 50, 60, 80] }, mk: { values: [50, 100] }, mh: { values: [30, 60, 90, 120, 150] },
            T0: "round(2 * 3.14 * sqrt(mb / 1000 / kk), 2)", T1: "round(2 * 3.14 * sqrt((mb + mk) / 1000 / kk), 2)", T2: "round(2 * 3.14 * sqrt((mb + mh) / 1000 / kk), 2)",
            mt: "mk * T0 * T0 / (T1 * T1 - T0 * T0)", ma: "mk * (T2 * T2 - T0 * T0) / (T1 * T1 - T0 * T0)" },
          figure: figs[3],
          text: X((w) => w("Bir uydudaki küçük bir kütle ölçer, sabiti bilinmeyen bir yaya bağlı bir numune sepetinden oluşuyor; ağırlıksız ortamda sepet yalnız yayın etkisiyle titreşiyor. Önce boş sepetin periyodu ölçülüyor. Sonra sepete kütlesi bilinen m<sub>k</sub> = {mk} g'lık bir ayar kütlesi konup periyot yeniden ölçülüyor. Son olarak ayar kütlesi çıkarılıp yerine bir kaya numunesi konuyor. Ölçülen periyotlar şekildeki tabloda verilmiştir. " + SON[0],
            "A small mass meter on a satellite consists of a sample basket attached to a spring whose constant is unknown; in the weightless environment the basket vibrates under the spring alone. First the period of the empty basket is measured. Then a calibration mass of known mass m<sub>k</sub> = {mk} g is put into the basket and the period is measured again. Finally the calibration mass is removed and a rock sample is put in its place. The measured periods are given in the table in the figure. " + SON[1],
            "Ein kleines Massemessgerät auf einem Satelliten besteht aus einem Probenkorb an einer Feder mit unbekannter Federkonstante; in der Schwerelosigkeit schwingt der Korb nur unter der Wirkung der Feder. Zuerst wird die Periode des leeren Korbs gemessen. Dann wird ein Eichkörper bekannter Masse m<sub>k</sub> = {mk} g in den Korb gelegt und die Periode erneut gemessen. Zum Schluss wird der Eichkörper herausgenommen und eine Gesteinsprobe hineingelegt. Die gemessenen Perioden stehen in der Tabelle der Abbildung. " + SON[2])),
          parts: [
            P("g", "mt", 1, ["Boş sepetin kütlesi kaç g'dır?", "What is the mass of the empty basket, in g?", "Wie groß ist die Masse des leeren Korbs in g?"],
              ["T² = 4π²·m/k olduğundan T² kütleyle orantılıdır: T<sub>1</sub>²/T<sub>0</sub>² = (m<sub>s</sub> + m<sub>k</sub>)/m<sub>s</sub>. Buradan m<sub>s</sub> = m<sub>k</sub>·T<sub>0</sub>²/(T<sub>1</sub>² − T<sub>0</sub>²) = {mk}·{T0}² / ({T1}² − {T0}²) ≈ {mt:1} g. (k'yi bilmek gerekmez.)",
                "Since T² = 4π²·m/k, T² is proportional to the mass: T<sub>1</sub>²/T<sub>0</sub>² = (m<sub>s</sub> + m<sub>k</sub>)/m<sub>s</sub>. Hence m<sub>s</sub> = m<sub>k</sub>·T<sub>0</sub>²/(T<sub>1</sub>² − T<sub>0</sub>²) = {mk}·{T0}² / ({T1}² − {T0}²) ≈ {mt:1} g. (There is no need to know k.)",
                "Wegen T² = 4π²·m/k ist T² proportional zur Masse: T<sub>1</sub>²/T<sub>0</sub>² = (m<sub>s</sub> + m<sub>k</sub>)/m<sub>s</sub>. Daraus m<sub>s</sub> = m<sub>k</sub>·T<sub>0</sub>²/(T<sub>1</sub>² − T<sub>0</sub>²) = {mk}·{T0}² / ({T1}² − {T0}²) ≈ {mt:1} g. (k muss man nicht kennen.)"]),
            P("g", "ma", 1, ["Kaya numunesinin kütlesi kaç g'dır?", "What is the mass of the rock sample, in g?", "Wie groß ist die Masse der Gesteinsprobe in g?"],
              ["T² farkları eklenen kütleyle orantılıdır: m/m<sub>k</sub> = (T<sub>2</sub>² − T<sub>0</sub>²)/(T<sub>1</sub>² − T<sub>0</sub>²) ⇒ m = {mk}·({T2}² − {T0}²)/({T1}² − {T0}²) ≈ {ma:1} g.",
                "The differences in T² are proportional to the added mass: m/m<sub>k</sub> = (T<sub>2</sub>² − T<sub>0</sub>²)/(T<sub>1</sub>² − T<sub>0</sub>²) ⇒ m = {mk}·({T2}² − {T0}²)/({T1}² − {T0}²) ≈ {ma:1} g.",
                "Die Differenzen von T² sind proportional zur hinzugefügten Masse: m/m<sub>k</sub> = (T<sub>2</sub>² − T<sub>0</sub>²)/(T<sub>1</sub>² − T<sub>0</sub>²) ⇒ m = {mk}·({T2}² − {T0}²)/({T1}² − {T0}²) ≈ {ma:1} g."])],
        },
        { // k4: Dünya'da hava rayı — 10 salınım süresinden periyot ve k; ek yükün kütlesi
          vars: { m: { values: [200, 250, 300, 400] }, kk: { values: [5, 8, 10, 12] }, ml: { values: [50, 100, 150, 200] },
            t1: "round(10 * 2 * 3.14 * sqrt(m / 1000 / kk), 1)", t2: "round(10 * 2 * 3.14 * sqrt((m + ml) / 1000 / kk), 1)",
            k: "4 * 3.14 * 3.14 * (m / 1000) / ((t1 / 10) * (t1 / 10))", ma: "m * (t2 * t2 / (t1 * t1) - 1)" },
          figure: figs[4],
          text: X((w) => w("Bir okul laboratuvarında, yatay ve sürtünmesiz bir hava rayı üzerindeki m = {m} g kütleli kızak, bir ucu sabit bir yaya bağlıdır. Kızak çekilip bırakılınca 10 tam salınımı t<sub>1</sub> = {t1} s'de tamamlıyor. Kızağın üstüne bir ek yük sıkıca konunca 10 tam salınım t<sub>2</sub> = {t2} s sürüyor. " + PI[0] + " " + SON[0],
            "In a school laboratory, a glider of mass m = {m} g on a horizontal, frictionless air track is attached to a spring whose other end is fixed. When the glider is pulled and released, it completes 10 full oscillations in t<sub>1</sub> = {t1} s. When an extra load is fixed firmly on top of the glider, 10 full oscillations take t<sub>2</sub> = {t2} s. " + PI[1] + " " + SON[1],
            "In einem Schullabor ist ein Gleiter der Masse m = {m} g auf einer waagerechten, reibungsfreien Luftkissenbahn an einer Feder befestigt, deren anderes Ende fest ist. Wird der Gleiter ausgelenkt und losgelassen, vollführt er 10 volle Schwingungen in t<sub>1</sub> = {t1} s. Wird eine Zusatzlast fest auf den Gleiter gesetzt, dauern 10 volle Schwingungen t<sub>2</sub> = {t2} s. " + PI[2] + " " + SON[2])),
          parts: [
            P("N/m", "k", 1, ["Yayın yay sabiti kaç N/m'dir?", "What is the spring constant of the spring, in N/m?", "Wie groß ist die Federkonstante der Feder in N/m?"],
              ["Periyot T<sub>1</sub> = t<sub>1</sub>/10 = {=t1/10} s. k = 4π²·m/T<sub>1</sub>² = 4·3,14²·{=m/1000} / {=t1/10}² ≈ {k:1} N/m.", "The period is T<sub>1</sub> = t<sub>1</sub>/10 = {=t1/10} s. k = 4π²·m/T<sub>1</sub>² = 4·3.14²·{=m/1000} / {=t1/10}² ≈ {k:1} N/m.", "Die Periode ist T<sub>1</sub> = t<sub>1</sub>/10 = {=t1/10} s. k = 4π²·m/T<sub>1</sub>² = 4·3,14²·{=m/1000} / {=t1/10}² ≈ {k:1} N/m."]),
            P("g", "ma", 0, ["Ek yükün kütlesi kaç g'dır?", "What is the mass of the extra load, in g?", "Wie groß ist die Masse der Zusatzlast in g?"],
              ["T<sub>2</sub> = {=t2/10} s. Aynı yayda T² kütleyle orantılı: (m + m<sub>y</sub>)/m = T<sub>2</sub>²/T<sub>1</sub>² ⇒ m<sub>y</sub> = m·(t<sub>2</sub>²/t<sub>1</sub>² − 1) = {m}·({t2}²/{t1}² − 1) ≈ {ma:0} g.",
                "T<sub>2</sub> = {=t2/10} s. With the same spring T² is proportional to the mass: (m + m<sub>y</sub>)/m = T<sub>2</sub>²/T<sub>1</sub>² ⇒ m<sub>y</sub> = m·(t<sub>2</sub>²/t<sub>1</sub>² − 1) = {m}·({t2}²/{t1}² − 1) ≈ {ma:0} g.",
                "T<sub>2</sub> = {=t2/10} s. Bei derselben Feder ist T² proportional zur Masse: (m + m<sub>y</sub>)/m = T<sub>2</sub>²/T<sub>1</sub>² ⇒ m<sub>y</sub> = m·(t<sub>2</sub>²/t<sub>1</sub>² − 1) = {m}·({t2}²/{t1}² − 1) ≈ {ma:0} g."])],
        },
        { // k5: dinamometresiz ölçüm — Dünya'da statik uzamadan k; yörüngede frekanstan kaya kütlesi
          vars: { mt: { values: [1, 2] }, x: { values: [2, 4, 5, 8] }, mh: { values: [1, 1.5, 2, 3] },
            k: "mt * 9.8 / (x / 100)", fr: "round(sqrt(k / (mh + 0.5)) / (2 * 3.14), 2)", ma: "k / (4 * 3.14 * 3.14 * fr * fr) - 0.5" },
          figure: figs[5],
          text: X((w) => w("Yörüngedeki bir istasyonda dinamometre ya da terazi işe yaramadığından kaya numuneleri bir yayla tartılacaktır. Yay, uzaya gönderilmeden önce Dünya'da denenmiş: yaya m = {mt} kg kütleli bir cisim asılınca yay dengede x = {x} cm uzamış (g = 9,8 m/s²). İstasyonda aynı yay, kütlesi 0,5 kg olan bir numune kutusuna bağlanıyor; kutuya bir kaya numunesi sıkıca konup sistem titreştirildiğinde frekans f = {fr} Hz ölçülüyor. " + PI[0] + " " + SON[0],
            "On a station in orbit, spring balances and scales are of no use, so rock samples are to be 'weighed' with a spring. Before launch the spring was tested on Earth: when a body of mass m = {mt} kg was hung from it, the spring stretched by x = {x} cm at equilibrium (g = 9.8 m/s²). On the station the same spring is attached to a sample box of mass 0.5 kg; with a rock sample fixed firmly in the box, the system is set vibrating and the frequency is measured as f = {fr} Hz. " + PI[1] + " " + SON[1],
            "Auf einer Station im Orbit nützen Federkraftmesser und Waagen nichts, daher sollen Gesteinsproben mit einer Feder „gewogen“ werden. Vor dem Start wurde die Feder auf der Erde getestet: Wurde ein Körper der Masse m = {mt} kg angehängt, dehnte sie sich im Gleichgewicht um x = {x} cm (g = 9,8 m/s²). Auf der Station wird dieselbe Feder an einer Probenkiste der Masse 0,5 kg befestigt; mit einer fest eingesetzten Gesteinsprobe wird das System zum Schwingen gebracht, und man misst die Frequenz f = {fr} Hz. " + PI[2] + " " + SON[2])),
          parts: [
            P("N/m", "k", 0, ["Yayın yay sabiti kaç N/m'dir?", "What is the spring constant of the spring, in N/m?", "Wie groß ist die Federkonstante der Feder in N/m?"],
              ["Dünya'daki dengede yay kuvveti ağırlığı dengeler: k·x = m·g ⇒ k = {mt}·9,8 / {=x/100} ≈ {k:0} N/m.", "At equilibrium on Earth the spring force balances the weight: k·x = m·g ⇒ k = {mt}·9.8 / {=x/100} ≈ {k:0} N/m.", "Im Gleichgewicht auf der Erde hält die Federkraft der Gewichtskraft das Gleichgewicht: k·x = m·g ⇒ k = {mt}·9,8 / {=x/100} ≈ {k:0} N/m."]),
            P("kg", "ma", 2, ["Kaya numunesinin kütlesi kaç kg'dır?", "What is the mass of the rock sample, in kg?", "Wie groß ist die Masse der Gesteinsprobe in kg?"],
              ["Periyot ve frekans yerçekiminden bağımsızdır: f = (1/2π)·√(k/M) ⇒ M = k/(4π²f²) = {k:0} / (4·3,14²·{fr}²) ≈ {=ma+0.5:2} kg. Kutu çıkarılırsa m = M − 0,5 ≈ {ma:2} kg.",
                "Period and frequency do not depend on gravity: f = (1/2π)·√(k/M) ⇒ M = k/(4π²f²) = {k:0} / (4·3.14²·{fr}²) ≈ {=ma+0.5:2} kg. Subtracting the box: m = M − 0.5 ≈ {ma:2} kg.",
                "Periode und Frequenz hängen nicht von der Schwerkraft ab: f = (1/2π)·√(k/M) ⇒ M = k/(4π²f²) = {k:0} / (4·3,14²·{fr}²) ≈ {=ma+0.5:2} kg. Ohne die Kiste: m = M − 0,5 ≈ {ma:2} kg."])],
        },
      ],
    });
  }
})();
