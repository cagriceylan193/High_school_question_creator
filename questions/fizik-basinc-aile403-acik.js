// FİZİK · basınç (eski programda 10. sınıf, Maarif 9; açık uçlu) — #403: 10'un altındaki hücreyi tamamlama.
//   yazili-basinc-u-borusu-iki-sivi (FİZ.9.3.2): U borusunda karışmayan iki sıvı, bilinmeyen özkütle ve ara yüzey basıncı
//   yazili-basinc-barometre-yukseklik (FİZ.9.3.4): iki barometre okumasından yükseklik farkı
//   yazili-basinc-kapak-kuvveti (FİZ.9.3.2): düşey duvardaki dikdörtgen kapağa sıvının uyguladığı kuvvet
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s²; cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile403.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const rk = (e, k) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const add = (t) => QB.add({ subject: "fizik", topic: "basinc", grade: 10, type: "yazili", ...t });

  // ======================= 1) U borusu: iki sıvı =======================
  {
    // A altta (sağ kolda Δ kadar yukarıda), B sol kolda hB boyunda; px/cm = k
    const fig = (f, v, o) => {
      const s = f.svg(340, 200), k = o.k, yI = 150, yRA = yI - v.D * k, yLB = yI - v.hB * k;
      s.add(f.uTube({ yLA: yI, yRA, A: o.A, yLB, B: o.B, yb: 172, top: 24 }));
      s.add(f.dashed(60, yI, 210, yI), f.dimV(40, yLB, yI, "h = " + f.$("hB") + " cm", true, true), f.dimV(222, yRA, yI, "Δ = " + f.$("D") + " cm", false, true),
        f.text(83, 14, o.eB, { size: 11, halo: true }), f.text(183, 14, o.eA, { size: 11, halo: true }));
      (o.not || []).forEach((t, i) => s.add(f.text(262, 60 + 20 * i, t, { a: "start", size: 12, halo: true })));
      return s;
    };
    add({
      id: "yazili-basinc-u-borusu-iki-sivi", level: 2, aile: "basinc-u-borusu-yazili", outcome: "FİZ.9.3.2",
      parts: [
        { kind: "number", points: 3, unit: U("g/cm³"), answer: "dB", decimals: 2,
          partial: [{ points: 1, text: L3("Ara yüzey düzeyinde iki koldaki basınçları eşitler.", "Sets the pressures in the two arms equal at the level of the interface.", "Setzt die Drücke in beiden Schenkeln auf Höhe der Grenzfläche gleich.") }],
          text: L3("Sol koldaki sıvının özkütlesi kaç g/cm³'tür?", "What is the density of the liquid in the left arm, in g/cm³?", "Wie groß ist die Dichte der Flüssigkeit im linken Schenkel, in g/cm³?"),
          solution: L3("Ara yüzey düzeyinde basınçlar eşit: d_B · g · h = d_A · g · Δ → d_B = {dA} · {D} / {hB} = {dB} g/cm³.", "At the interface level the pressures are equal: d_B · g · h = d_A · g · Δ → d_B = {dA} · {D} / {hB} = {dB} g/cm³.", "Auf Höhe der Grenzfläche sind die Drücke gleich: d_B · g · h = d_A · g · Δ → d_B = {dA} · {D} / {hB} = {dB} g/cm³.") },
        { kind: "number", points: 2, unit: U("Pa"), answer: "P", decimals: 0,
          text: L3("Sol kolda ara yüzeyde, üstteki sıvının oluşturduğu basınç kaç Pa'dır? (g = 10 m/s²)", "What pressure, in Pa, does the upper liquid produce at the interface in the left arm? (g = 10 m/s²)", "Welchen Druck in Pa erzeugt die obere Flüssigkeit an der Grenzfläche im linken Schenkel? (g = 10 m/s²)"),
          solution: L3("P = d_B · g · h = {=dB*1000:0} kg/m³ · 10 · {=hB/100:2} m = {P} Pa.", "P = d_B · g · h = {=dB*1000:0} kg/m³ · 10 · {=hB/100:2} m = {P} Pa.", "P = d_B · g · h = {=dB*1000:0} kg/m³ · 10 · {=hB/100:2} m = {P} Pa.") },
        { kind: "text", points: 2,
          text: L3("Sol koldaki sıvı sütunu neden sağ koldaki fazlalıktan daha uzundur? Açıklayınız.", "Why is the liquid column in the left arm longer than the extra height in the right arm? Explain.", "Warum ist die Flüssigkeitssäule im linken Schenkel länger als die Überhöhe im rechten? Erklären Sie."),
          model: L3("Aynı düzeydeki noktalarda basınçlar eşittir. Sıvı basıncı d · g · h olduğundan aynı basıncı oluşturmak için özkütlesi küçük olan sıvının daha uzun bir sütunu gerekir; bu yüzden az yoğun sıvının sütunu uzundur.",
            "Points at the same level in a connected liquid have equal pressures. Since liquid pressure is d · g · h, a less dense liquid needs a taller column to make the same pressure; so the less dense liquid's column is longer.",
            "Punkte gleicher Höhe haben gleichen Druck. Da der Flüssigkeitsdruck d · g · h ist, braucht eine weniger dichte Flüssigkeit eine höhere Säule für denselben Druck; deshalb ist ihre Säule länger."),
          rubric: [{ points: 1, text: L3("Aynı düzeyde basınçların eşit olduğunu belirtir.", "States that pressures are equal at the same level.", "Gibt an, dass auf gleicher Höhe die Drücke gleich sind.") },
            { points: 1, text: L3("Basıncın özkütle ve yükseklikle ilişkisini kullanır.", "Uses the link between pressure, density and height.", "Nutzt den Zusammenhang von Druck, Dichte und Höhe.") }] },
      ],
      scenarios: [
        { // k1 su üzerinde yağ
          vars: { dA: 1, hB: { values: [10, 15, 20, 25] }, r: { values: [0.8, 0.9] }, D: "hB * r", dB: "dA * D / hB", P: "dB * 1000 * 10 * hB / 100" },
          where: [rk("D", 1), rk("P", 0)],
          figure: (v, f) => fig(f, v, { k: 4, A: "liq-stroke", B: "liq2-stroke", eA: FC(f, "su", "water", "Wasser"), eB: FC(f, "yağ", "oil", "Öl"), not: ["d_{su} = " + f.n(1) + " g/cm³"] }),
          text: X((w) => w("Bir U borusunda su (1 g/cm³) bulunuyor. Sol kola suyla karışmayan bir yağ dökülüyor; denge kurulduğunda sol koldaki yağ sütununun boyu {hB} cm, sağ koldaki su düzeyi ise ara yüzeyden {D} cm yukarıdadır.",
            "A U-tube holds water (1 g/cm³). An oil that does not mix with water is poured into the left arm; at equilibrium the oil column in the left arm is {hB} cm long and the water level in the right arm is {D} cm above the interface.",
            "Ein U-Rohr enthält Wasser (1 g/cm³). In den linken Schenkel wird ein nicht mischbares Öl gegossen; im Gleichgewicht ist die Ölsäule {hB} cm lang, und der Wasserspiegel rechts liegt {D} cm über der Grenzfläche.")),
        },
        { // k2 cıva üzerinde su
          vars: { dA: 13.6, hB: { values: [13.6, 27.2, 40.8] }, D: "hB / 13.6", dB: "dA * D / hB", P: "dB * 1000 * 10 * hB / 100" },
          where: [rk("P", 0)],
          figure: (v, f) => fig(f, v, { k: 2.6, A: "liq3-stroke", B: "liq-stroke", eA: FC(f, "cıva", "mercury", "Quecksilber"), eB: FC(f, "sıvı X", "liquid X", "Flüssigkeit X"), not: ["d_{" + FC(f, "cıva", "Hg", "Hg") + "} = " + f.n(13.6, 1) + " g/cm³"] }),
          text: X((w) => w("Bir U borusunda cıva (13,6 g/cm³) bulunuyor. Sol kola cıvayla karışmayan bir X sıvısı dökülüyor; dengede X sütununun boyu {hB} cm, sağ koldaki cıva düzeyi ise ara yüzeyden {D} cm yukarıdadır.",
            "A U-tube holds mercury (13.6 g/cm³). A liquid X that does not mix with mercury is poured into the left arm; at equilibrium the X column is {hB} cm long and the mercury level in the right arm is {D} cm above the interface.",
            "Ein U-Rohr enthält Quecksilber (13,6 g/cm³). In den linken Schenkel wird eine nicht mischbare Flüssigkeit X gegossen; im Gleichgewicht ist die X-Säule {hB} cm lang, und das Quecksilber rechts steht {D} cm über der Grenzfläche.")),
        },
        { // k3 tuzlu su üzerinde gazyağı
          vars: { dA: 1.2, hB: { values: [12, 18, 24, 30] }, r: { values: [0.5, 2 / 3] }, D: "hB * r", dB: "dA * D / hB", P: "dB * 1000 * 10 * hB / 100" },
          where: [rk("D", 1), rk("P", 0), rk("dB", 2)],
          figure: (v, f) => fig(f, v, { k: 4, A: "liq-stroke", B: "liq2-stroke", eA: FC(f, "tuzlu su", "salt water", "Salzwasser"), eB: FC(f, "gazyağı", "kerosene", "Kerosin"), not: ["d_{" + FC(f, "tuzlu su", "salt water", "Salzwasser") + "} = " + f.n(1.2, 1) + " g/cm³"] }),
          text: X((w) => w("Bir U borusunda özkütlesi 1,2 g/cm³ olan tuzlu su var. Sol kola tuzlu suyla karışmayan gazyağı ekleniyor; dengede gazyağı sütunu {hB} cm, sağ koldaki tuzlu su düzeyi ara yüzeyden {D} cm yukarıdadır.",
            "A U-tube holds salt water of density 1.2 g/cm³. Kerosene, which does not mix with it, is added to the left arm; at equilibrium the kerosene column is {hB} cm and the salt water in the right arm stands {D} cm above the interface.",
            "Ein U-Rohr enthält Salzwasser der Dichte 1,2 g/cm³. In den linken Schenkel wird nicht mischbares Kerosin gegeben; im Gleichgewicht ist die Kerosinsäule {hB} cm lang, das Salzwasser rechts steht {D} cm über der Grenzfläche.")),
        },
        { // k4 su üzerinde benzin (laboratuvar ölçümü)
          vars: { dA: 1, hB: { values: [10, 20, 30] }, r: { values: [0.7, 0.75] }, D: "hB * r", dB: "dA * D / hB", P: "dB * 1000 * 10 * hB / 100" },
          where: [rk("D", 1), rk("P", 0)],
          figure: (v, f) => fig(f, v, { k: 4, A: "liq-stroke", B: "liq2-stroke", eA: FC(f, "su", "water", "Wasser"), eB: FC(f, "benzin", "petrol", "Benzin"), not: ["d_{su} = " + f.n(1) + " g/cm³", FC(f, "laboratuvar", "lab", "Labor")] }),
          text: X((w) => w("Bir öğrenci benzinin özkütlesini ölçmek için içinde su (1 g/cm³) olan U borusunun sol koluna benzin döküyor. Dengede benzin sütunu {hB} cm, sağ koldaki su düzeyi ise ara yüzeyden {D} cm yukarıdadır.",
            "To measure the density of petrol, a student pours petrol into the left arm of a U-tube containing water (1 g/cm³). At equilibrium the petrol column is {hB} cm and the water level in the right arm is {D} cm above the interface.",
            "Um die Dichte von Benzin zu messen, gießt ein Schüler Benzin in den linken Schenkel eines U-Rohrs mit Wasser (1 g/cm³). Im Gleichgewicht ist die Benzinsäule {hB} cm lang und das Wasser rechts steht {D} cm über der Grenzfläche.")),
        },
        { // k5 tıbbi: cıva üzerinde kan plazması benzeri sıvı? — yerine: cıva üzerinde gliserin
          vars: { dA: 13.6, hB: { values: [27.2, 54.4] }, D: "hB * 1.25 / 13.6", dB: "dA * D / hB", P: "dB * 1000 * 10 * hB / 100" },
          where: [rk("D", 2), rk("P", 0)],
          figure: (v, f) => fig(f, v, { k: 1.6, A: "liq3-stroke", B: "liq-stroke", eA: FC(f, "cıva", "mercury", "Quecksilber"), eB: FC(f, "gliserin", "glycerol", "Glycerin"), not: ["d_{" + FC(f, "cıva", "Hg", "Hg") + "} = " + f.n(13.6, 1) + " g/cm³"] }),
          text: X((w) => w("Cıva (13,6 g/cm³) bulunan bir U borusunun sol koluna cıvayla karışmayan gliserin konuyor. Dengede gliserin sütununun boyu {hB} cm, sağ koldaki cıva düzeyi ise ara yüzeyden {D} cm yukarıdadır.",
            "Glycerol, which does not mix with mercury, is put into the left arm of a U-tube containing mercury (13.6 g/cm³). At equilibrium the glycerol column is {hB} cm long and the mercury in the right arm stands {D} cm above the interface.",
            "In den linken Schenkel eines U-Rohrs mit Quecksilber (13,6 g/cm³) wird nicht mischbares Glycerin gegeben. Im Gleichgewicht ist die Glycerinsäule {hB} cm lang, das Quecksilber rechts steht {D} cm über der Grenzfläche.")),
        },
      ],
    });
  }

  // ======================= 2) barometre: yükseklik farkı =======================
  {
    // iki barometre; sağdaki o.dy px yukarıda (yükseklik ölçekli değil); sütun farkı abartılı ama yönü doğru
    const fig = (f, v, o) => {
      const s = f.svg(340, 250), y0 = 226, y1 = y0 - o.dy;
      if (o.ek) o.ek(s, y0, y1);
      s.add(f.barometre(70, y0, 150, { et: f.$("h0") + " mm" }), f.barometre(250, y1, 150 - (v.h0 - v.h1) * 0.5, { et: f.$("h1") + " mm" }));
      s.add(f.text(70, y0 + 16, o.e0, { size: 12, halo: true }), f.text(250, y1 + 16, o.e1, { size: 12, halo: true }), f.dimV(160, y1, y0, "H = ?", false, true));
      return s;
    };
    add({
      id: "yazili-basinc-barometre-yukseklik", level: 2, aile: "basinc-barometre-yazili", outcome: "FİZ.9.3.4",
      parts: [
        { kind: "number", points: 2, unit: U("Pa"), answer: "dP", decimals: 0,
          text: L3("İki noktadaki açık hava basınçlarının farkı kaç Pa'dır? (d_cıva = 13 600 kg/m³, g = 10 m/s²)", "What is the difference between the air pressures at the two points, in Pa? (d_mercury = 13 600 kg/m³, g = 10 m/s²)", "Wie groß ist der Unterschied der Luftdrücke an den beiden Punkten, in Pa? (d_Hg = 13 600 kg/m³, g = 10 m/s²)"),
          solution: L3("ΔP = d_cıva · g · Δh = 13 600 · 10 · {=dh/1000:3} m = {dP} Pa.", "ΔP = d_Hg · g · Δh = 13 600 · 10 · {=dh/1000:3} m = {dP} Pa.", "ΔP = d_Hg · g · Δh = 13 600 · 10 · {=dh/1000:3} m = {dP} Pa.") },
        { kind: "number", points: 3, unit: U("m"), answer: "H", decimals: 0,
          partial: [{ points: 1, text: L3("Basınç farkını hava sütununun ağırlığına bağlar.", "Links the pressure difference to the weight of the air column.", "Verknüpft den Druckunterschied mit dem Gewicht der Luftsäule.") }],
          text: L3("Havanın özkütlesini sabit 1,2 kg/m³ alarak iki nokta arasındaki yükseklik farkı kaç m'dir?", "Taking the air density as a constant 1.2 kg/m³, what is the height difference between the two points, in m?", "Wie groß ist der Höhenunterschied der beiden Punkte in m, wenn die Luftdichte konstant 1,2 kg/m³ ist?"),
          solution: L3("ΔP = d_hava · g · H → H = {dP} / (1,2 · 10) = {H} m.", "ΔP = d_air · g · H → H = {dP} / (1.2 · 10) = {H} m.", "ΔP = d_Luft · g · H → H = {dP} / (1,2 · 10) = {H} m.") },
        { kind: "text", points: 2,
          text: L3("Yükseğe çıkıldıkça barometredeki cıva sütunu neden kısalır? Açıklayınız.", "Why does the mercury column in a barometer get shorter as you go higher? Explain.", "Warum wird die Quecksilbersäule im Barometer mit zunehmender Höhe kürzer? Erklären Sie."),
          model: L3("Açık hava basıncı, bulunulan yerin üstündeki hava sütununun ağırlığından kaynaklanır. Yükseğe çıkınca üstte kalan hava azalır, basınç düşer; cıva sütunu bu basınçla dengede olduğundan kısalır.",
            "Air pressure comes from the weight of the air column above a place. Going higher leaves less air above, so the pressure drops; the mercury column balances this pressure and so gets shorter.",
            "Der Luftdruck entsteht durch das Gewicht der Luftsäule darüber. Weiter oben ist weniger Luft darüber, der Druck sinkt; die Quecksilbersäule, die diesem Druck das Gleichgewicht hält, wird kürzer."),
          rubric: [{ points: 1, text: L3("Açık hava basıncını üstteki hava sütununa bağlar.", "Links air pressure to the air column above.", "Verknüpft den Luftdruck mit der Luftsäule darüber.") },
            { points: 1, text: L3("Cıva sütununun basınçla dengede olduğunu belirtir.", "States that the mercury column balances the pressure.", "Gibt an, dass die Quecksilbersäule dem Druck das Gleichgewicht hält.") }] },
      ],
      scenarios: [
        { // k1 gökdelenin zemini ve terası
          vars: { h0: { values: [758, 760, 762] }, dh: { values: [6, 9, 12] }, h1: "h0 - dh", dP: "13600 * 10 * dh / 1000", H: "dP / 12" },
          where: [rk("H", 0)],
          figure: (v, f) => fig(f, v, { dy: 40, e0: FC(f, "zemin kat", "ground floor", "Erdgeschoss"), e1: FC(f, "teras", "roof terrace", "Dachterrasse") }),
          text: X((w) => w("Bir öğrenci aynı gün bir gökdelenin zemin katında ve terasında cıvalı barometreyle ölçüm yapıyor. Zemin katta cıva sütunu {h0} mm, terasta {h1} mm gösteriyor.",
            "On the same day a student measures with a mercury barometer on the ground floor and on the roof terrace of a skyscraper. The mercury column reads {h0} mm on the ground floor and {h1} mm on the terrace.",
            "Am selben Tag misst ein Schüler mit einem Quecksilberbarometer im Erdgeschoss und auf der Dachterrasse eines Hochhauses. Die Säule zeigt unten {h0} mm und oben {h1} mm.")),
        },
        { // k2 tepe eteği ve doruğu (yürüyüş)
          vars: { h0: { values: [755, 760] }, dh: { values: [15, 18, 21, 24] }, h1: "h0 - dh", dP: "13600 * 10 * dh / 1000", H: "dP / 12" },
          where: [rk("H", 0)],
          figure: (v, f) => fig(f, v, { dy: 50, e0: FC(f, "tepe eteği", "foot of hill", "Fuß des Hügels"), e1: FC(f, "doruk", "summit", "Gipfel"), ek: (s, y0, y1) => s.add(f.polyline([[20, y0 + 24], [250, y1 + 24], [334, y0 + 24]], "thin")) }),
          text: X((w) => w("Bir doğa yürüyüşü grubu, bir tepenin eteğinde barometrenin {h0} mm, doruğunda ise {h1} mm gösterdiğini not ediyor.",
            "A hiking group notes that the barometer reads {h0} mm at the foot of a hill and {h1} mm at its summit.",
            "Eine Wandergruppe notiert, dass das Barometer am Fuß eines Hügels {h0} mm und auf dem Gipfel {h1} mm anzeigt.")),
        },
        { // k3 maden ocağı: yüzey ve kuyu dibi (aşağı inince sütun uzar)
          vars: { h1: { values: [758, 760] }, dh: { values: [12, 24, 30] }, h0: "h1 + dh", dP: "13600 * 10 * dh / 1000", H: "dP / 12" },
          where: [rk("H", 0)],
          figure: (v, f) => fig(f, v, { dy: 45, e0: FC(f, "kuyu dibi", "shaft bottom", "Schachtsohle"), e1: FC(f, "yüzey", "surface", "Oberfläche") }),
          text: X((w) => w("Bir maden mühendisi yüzeyde barometrenin {h1} mm, ocağın dikey kuyusunun dibinde ise {h0} mm gösterdiğini ölçüyor.",
            "A mining engineer measures {h1} mm on the barometer at the surface and {h0} mm at the bottom of the mine's vertical shaft.",
            "Ein Bergbauingenieur misst an der Oberfläche {h1} mm und am Grund des senkrechten Schachts {h0} mm.")),
        },
        { // k4 telekomünikasyon kulesi
          vars: { h0: { values: [756, 760, 764] }, dh: { values: [3, 6, 9] }, h1: "h0 - dh", dP: "13600 * 10 * dh / 1000", H: "dP / 12" },
          where: [rk("H", 0)],
          figure: (v, f) => fig(f, v, { dy: 30, e0: FC(f, "kule dibi", "tower base", "Turmfuß"), e1: FC(f, "seyir terası", "viewing deck", "Aussichtsplattform"), ek: (s, y0, y1) => s.add(f.line(326, y0, 326, y1 - 160, "ln thick"), f.line(316, y0, 336, y0, "ln")) }),
          text: X((w) => w("Bir kulenin dibinde barometre {h0} mm, seyir terasında {h1} mm gösteriyor.",
            "At the foot of a tower the barometer reads {h0} mm, and on the viewing deck {h1} mm.",
            "Am Fuß eines Turms zeigt das Barometer {h0} mm, auf der Aussichtsplattform {h1} mm.")),
        },
        { // k5 teleferik: alt ve üst istasyon
          vars: { h0: { values: [750, 755] }, dh: { values: [27, 30, 33] }, h1: "h0 - dh", dP: "13600 * 10 * dh / 1000", H: "dP / 12" },
          where: [rk("H", 0)],
          figure: (v, f) => fig(f, v, { dy: 60, e0: FC(f, "alt istasyon", "lower station", "Talstation"), e1: FC(f, "üst istasyon", "upper station", "Bergstation"), ek: (s, y0, y1) => s.add(f.line(20, y0 - 170, 330, y1 - 170, "thin"), f.rect(160, (y0 + y1) / 2 - 170, 16, 12, "obj", 2)) }),
          text: X((w) => w("Bir teleferiğin alt istasyonunda barometre {h0} mm, üst istasyonunda ise {h1} mm gösteriyor.",
            "At the lower station of a cable car the barometer reads {h0} mm, and at the upper station {h1} mm.",
            "An der Talstation einer Seilbahn zeigt das Barometer {h0} mm, an der Bergstation {h1} mm.")),
        },
      ],
    });
  }

  // ======================= 3) düşey duvardaki kapağa sıvı kuvveti =======================
  {
    // kesit: solda sıvı, sağda duvar; duvarda [h1, h2] aralığında kapak
    const fig = (f, v, o) => {
      const s = f.svg(340, 210), k = o.k, yS = 24, x = 200;
      const yb = yS + v.h2 * k + 24;
      s.add(f.rect(20, yS, x - 20, yb - yS, o.cls || "liq"), f.line(20, yS, x, yS, "liq-edge"), f.rect(x, yS - 10, 24, yb - yS + 10, "obj"), f.line(20, yb, x + 24, yb, "ln thick"));
      s.add(f.rect(x - 4, yS + v.h1 * k, 8, (v.h2 - v.h1) * k, "liq3"), (v.h1 > 0 ? f.dimV(x - 24, yS, yS + v.h1 * k, "h₁ = " + f.$("h1") + " m", true, true) : ""), f.dimV(x - 100, yS, yS + v.h2 * k, "h₂ = " + f.$("h2") + " m", true, true));
      s.add(f.text(232, yS + (v.h1 + v.h2) / 2 * k, FC(f, "kapak, eni ", "gate, width ", "Tor, Breite ") + f.$("b") + " m", { a: "start", size: 12, halo: true }), f.text(232, yS + 6, o.et, { a: "start", size: 12, cls: "mut", halo: true }));
      return s;
    };
    add({
      id: "yazili-basinc-kapak-kuvveti", level: 3, aile: "basinc-kapak-yazili", outcome: "FİZ.9.3.2",
      parts: [
        { kind: "number", points: 1, unit: U("kPa"), answer: "P2", decimals: 1,
          text: L3("Kapağın alt kenarında sıvının oluşturduğu basınç kaç kPa'dır? (g = 10 m/s²; açık hava basıncını hesaba katmayınız.)", "What pressure does the liquid produce at the lower edge of the gate, in kPa? (g = 10 m/s²; ignore air pressure.)", "Welchen Druck erzeugt die Flüssigkeit an der Unterkante des Tores, in kPa? (g = 10 m/s²; Luftdruck nicht berücksichtigen.)"),
          solution: L3("P = d · g · h₂ = {d} · 10 · {h2} = {=P2*1000:0} Pa = {P2} kPa.", "P = d · g · h₂ = {d} · 10 · {h2} = {=P2*1000:0} Pa = {P2} kPa.", "P = d · g · h₂ = {d} · 10 · {h2} = {=P2*1000:0} Pa = {P2} kPa.") },
        { kind: "number", points: 3, unit: U("kN"), answer: "F", decimals: 1,
          partial: [{ points: 1, text: L3("Basıncın derinlikle doğrusal arttığını görüp kapak üzerindeki ortalama basıncı orta derinlikten bulur.", "Sees that pressure grows linearly with depth and takes the average pressure at the mid-depth of the gate.", "Erkennt den linearen Druckanstieg und nimmt den mittleren Druck in der mittleren Tiefe des Tores.") }, { points: 1, text: L3("Kuvveti ortalama basınç × alan ile bulur.", "Finds the force as average pressure × area.", "Bestimmt die Kraft als mittlerer Druck × Fläche.") }],
          text: L3("Sıvının kapağa uyguladığı toplam kuvvet kaç kN'dur?", "What is the total force of the liquid on the gate, in kN?", "Wie groß ist die Gesamtkraft der Flüssigkeit auf das Tor, in kN?"),
          solution: L3("Ortalama basınç orta derinlikte: P_ort = {d} · 10 · ({h1} + {h2}) / 2 = {=d*10*(h1+h2)/2:0} Pa. Alan = {b} · ({h2} − {h1}) = {=b*(h2-h1):2} m². F = {=d*10*(h1+h2)/2:0} · {=b*(h2-h1):2} = {F} kN.",
            "Average pressure at mid-depth: P_avg = {d} · 10 · ({h1} + {h2}) / 2 = {=d*10*(h1+h2)/2:0} Pa. Area = {b} · ({h2} − {h1}) = {=b*(h2-h1):2} m². F = {=d*10*(h1+h2)/2:0} · {=b*(h2-h1):2} = {F} kN.",
            "Mittlerer Druck in mittlerer Tiefe: P_m = {d} · 10 · ({h1} + {h2}) / 2 = {=d*10*(h1+h2)/2:0} Pa. Fläche = {b} · ({h2} − {h1}) = {=b*(h2-h1):2} m². F = {=d*10*(h1+h2)/2:0} · {=b*(h2-h1):2} = {F} kN.") },
        { kind: "text", points: 2,
          text: L3("Barajların duvarları neden tabana doğru kalınlaşır? Bu soruda bulduklarınızla açıklayınız.", "Why do dam walls get thicker towards the bottom? Explain using what you found here.", "Warum werden Staumauern nach unten dicker? Erklären Sie mit Ihren Ergebnissen."),
          model: L3("Sıvı basıncı derinlikle doğru orantılı artar; aynı genişlikteki bir şerit ne kadar derindeyse üstüne o kadar büyük kuvvet etki eder. Duvarın alt kısmı en büyük kuvvete dayanmak zorunda olduğundan kalın yapılır.",
            "Liquid pressure increases in proportion to depth; a strip of the same width feels a larger force the deeper it is. The lower part of the wall must resist the largest force, so it is made thicker.",
            "Der Flüssigkeitsdruck wächst proportional zur Tiefe; ein gleich breiter Streifen erfährt umso mehr Kraft, je tiefer er liegt. Der untere Teil der Mauer muss die größte Kraft aushalten und wird deshalb dicker gebaut."),
          rubric: [{ points: 1, text: L3("Basıncın derinlikle arttığını belirtir.", "States that pressure increases with depth.", "Gibt an, dass der Druck mit der Tiefe zunimmt.") },
            { points: 1, text: L3("Alttaki kuvvetin büyük olduğunu duvar kalınlığına bağlar.", "Links the larger force at the bottom to the wall thickness.", "Verknüpft die größere Kraft unten mit der Mauerdicke.") }] },
      ],
      scenarios: [
        { // k1 sulama barajı kapağı
          vars: { d: 1000, h1: { values: [2, 3, 4] }, h2: { values: [4, 5, 6] }, b: { values: [1, 1.5, 2] }, P2: "d * 10 * h2 / 1000", F: "d * 10 * (h1 + h2) / 2 * b * (h2 - h1) / 1000" },
          where: ["h2 > h1", rk("F", 1)],
          figure: (v, f) => fig(f, v, { k: 24, et: FC(f, "sulama barajı (kesit)", "irrigation dam (section)", "Bewässerungsdamm (Schnitt)") }),
          text: X((w) => w("Bir sulama barajının düşey duvarında, eni {b} m olan dikdörtgen bir kapak bulunuyor. Kapağın üst kenarı su yüzeyinden {h1} m, alt kenarı {h2} m derinliktedir. Suyun özkütlesi 1000 kg/m³'tür.",
            "The vertical wall of an irrigation dam has a rectangular gate {b} m wide. Its upper edge is {h1} m and its lower edge {h2} m below the water surface. Water has a density of 1000 kg/m³.",
            "In der senkrechten Wand eines Bewässerungsdamms befindet sich ein rechteckiges Tor von {b} m Breite. Seine Oberkante liegt {h1} m, seine Unterkante {h2} m unter der Wasseroberfläche. Wasser hat die Dichte 1000 kg/m³.")),
        },
        { // k2 büyük akvaryumun cam paneli
          vars: { d: 1000, h1: { values: [0.5, 1] }, h2: { values: [2, 2.5, 3] }, b: { values: [2, 3, 4] }, P2: "d * 10 * h2 / 1000", F: "d * 10 * (h1 + h2) / 2 * b * (h2 - h1) / 1000" },
          where: ["h2 > h1", rk("F", 1)],
          figure: (v, f) => fig(f, v, { k: 50, et: FC(f, "akvaryum camı", "aquarium pane", "Aquariumscheibe") }),
          text: X((w) => w("Bir halk akvaryumunun düşey duvarındaki seyir camı, eni {b} m olan bir dikdörtgendir; üst kenarı su yüzeyinden {h1} m, alt kenarı {h2} m derinliktedir. Suyun özkütlesi 1000 kg/m³'tür.",
            "The viewing window in the vertical wall of a public aquarium is a rectangle {b} m wide; its upper edge is {h1} m and its lower edge {h2} m below the water surface. Water has a density of 1000 kg/m³.",
            "Die Sichtscheibe in der senkrechten Wand eines Schauaquariums ist ein Rechteck von {b} m Breite; ihre Oberkante liegt {h1} m, ihre Unterkante {h2} m unter der Wasseroberfläche. Wasser hat die Dichte 1000 kg/m³.")),
        },
        { // k3 yakıt tankının muayene kapağı (mazot)
          vars: { d: 800, h1: { values: [1, 1.5, 2] }, h2: { values: [2, 2.5, 3] }, b: { values: [0.5, 1] }, P2: "d * 10 * h2 / 1000", F: "d * 10 * (h1 + h2) / 2 * b * (h2 - h1) / 1000" },
          where: ["h2 > h1", rk("F", 1)],
          figure: (v, f) => fig(f, v, { k: 50, cls: "liq2", et: FC(f, "mazot tankı", "diesel tank", "Dieseltank") }),
          text: X((w) => w("Mazotla (800 kg/m³) dolu bir depolama tankının düşey yan duvarında, eni {b} m olan dikdörtgen bir muayene kapağı var. Kapağın üst kenarı mazot yüzeyinden {h1} m, alt kenarı {h2} m derinliktedir.",
            "A storage tank full of diesel (800 kg/m³) has a rectangular inspection hatch {b} m wide in its vertical side wall. The hatch's upper edge is {h1} m and its lower edge {h2} m below the diesel surface.",
            "Ein mit Diesel (800 kg/m³) gefüllter Lagertank hat in seiner senkrechten Seitenwand eine rechteckige Inspektionsklappe von {b} m Breite. Ihre Oberkante liegt {h1} m, ihre Unterkante {h2} m unter der Dieseloberfläche.")),
        },
        { // k4 tuz gölü kıyısındaki havuzun savak kapağı
          vars: { d: 1200, h1: { values: [0.5, 1] }, h2: { values: [1.5, 2] }, b: { values: [1, 2, 2.5] }, P2: "d * 10 * h2 / 1000", F: "d * 10 * (h1 + h2) / 2 * b * (h2 - h1) / 1000" },
          where: ["h2 > h1", rk("F", 1)],
          figure: (v, f) => fig(f, v, { k: 70, cls: "liq3", et: FC(f, "tuzla havuzu", "salt pan", "Salzbecken") }),
          text: X((w) => w("Bir tuzlada, özkütlesi 1200 kg/m³ olan tuzlu suyla dolu havuzun düşey duvarında eni {b} m olan bir savak kapağı var. Kapağın üst kenarı yüzeyden {h1} m, alt kenarı {h2} m derinliktedir.",
            "At a salt works, a pond full of brine (1200 kg/m³) has a sluice gate {b} m wide in its vertical wall. The gate's upper edge is {h1} m and its lower edge {h2} m below the surface.",
            "In einer Saline hat ein Becken voller Sole (1200 kg/m³) in seiner senkrechten Wand ein Schütz von {b} m Breite. Seine Oberkante liegt {h1} m, seine Unterkante {h2} m unter der Oberfläche.")),
        },
        { // k5 yüzme havuzu: dipteki düşey kapak (kapak yüzeyden başlar)
          vars: { d: 1000, h1: 0, h2: { values: [1.2, 1.5, 2] }, b: { values: [1, 2, 5] }, P2: "d * 10 * h2 / 1000", F: "d * 10 * (h1 + h2) / 2 * b * (h2 - h1) / 1000" },
          where: [rk("F", 1)],
          figure: (v, f) => fig(f, v, { k: 70, et: FC(f, "yüzme havuzu", "swimming pool", "Schwimmbecken") }),
          text: X((w) => w("Bir yüzme havuzunun düşey yan duvarındaki eni {b} m olan dikdörtgen bakım kapağı, su yüzeyinden havuzun dibine kadar uzanıyor; havuz {h2} m derinliktedir. Suyun özkütlesi 1000 kg/m³'tür. (h₁ = 0)",
            "A rectangular maintenance panel {b} m wide in the vertical side wall of a swimming pool runs from the water surface to the bottom; the pool is {h2} m deep. Water has a density of 1000 kg/m³. (h₁ = 0)",
            "Eine rechteckige Wartungsklappe von {b} m Breite in der senkrechten Seitenwand eines Schwimmbeckens reicht von der Wasseroberfläche bis zum Boden; das Becken ist {h2} m tief. Wasser hat die Dichte 1000 kg/m³. (h₁ = 0)")),
        },
      ],
    });
  }
})();
