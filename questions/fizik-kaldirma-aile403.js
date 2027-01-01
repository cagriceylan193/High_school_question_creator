// FİZİK · kaldırma kuvveti (10. sınıf, zor) — #403: 10'un altındaki hücreyi tamamlama.
//   fiz10-kaldirma-seviye-zor (aile "kap-seviye"): iki durum arasında kaptaki sıvı seviyesinin değişimi
//   (önce yer değiştiren hacim, sonra seviye farkı).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile403.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  const r1 = (e) => `abs((${e}) * 10 - round((${e}) * 10)) < 0.000001`;
  const dist = (ex) => { const out = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) out.push(`abs((${ex[i]}) - (${ex[j]})) > 0.05`); return out; };

  // önce / sonra iki kap. o: {kind, cls, lh: [önce, sonra] (px), ciz: [fn(s, x, yS, yB, w)…] (yS sıvı yüzeyi, yB taban), not: [satır…], dh (sonra kabında Δh ölçüsü)}
  const W = 124, Y0 = 34, H = 120, XS = [18, 166];
  const ikiKap = (f, o) => {
    const s = f.svg(340, 212), yB = Y0 + H;
    [0, 1].forEach((i) => {
      const x = XS[i], yS = yB - o.lh[i];
      s.add(f.kapSivi(x, Y0, W, H, o.lh[i], { kind: o.kind || "beher", cls: o.cls || "liq" }));
      o.ciz[i](s, x, yS, yB, W);
      s.add(f.text(x + W / 2, yB + 16, i ? FC(f, "sonra", "after", "nachher") : FC(f, "önce", "before", "vorher"), { cls: "mut", halo: true }));
    });
    const ys0 = yB - o.lh[0], ys1 = yB - o.lh[1], xd = XS[1] + W + 10;
    s.add(f.dashed(XS[1] - 6, ys0, XS[1] + W + 6, ys0), f.dimV(xd, Math.min(ys0, ys1), Math.max(ys0, ys1), "Δh = ?", false, true));
    (o.not || []).forEach((t, k) => s.add(f.text(170, 184 + 16 * k, t, { size: 12, halo: true })));
    return s;
  };

  QB.add({
    id: "fiz10-kaldirma-seviye-zor", subject: "fizik", topic: "kaldirma", grade: 10, level: 3,
    aile: "kap-seviye", unit: "mm", decimals: 1,
    scenarios: [
      { // k1 yüzen blok parmakla tamamen batırılıyor: ek yükselme = (V − m/d_su)/A
        vars: { V: { values: [200, 300, 400, 500, 600] }, d: { values: [0.5, 0.6, 0.8] }, A: { values: [100, 150, 200, 250] },
          Vb: "d * V", dh: "10 * (V - Vb) / A" },
        where: [r1("dh"), ...dist(["dh", "10 * V / A", "10 * Vb / A", "(V - Vb) / A", "10 * (V + Vb) / A"])],
        answer: "dh", distractors: ["10 * V / A", "10 * Vb / A", "(V - Vb) / A", "10 * (V + Vb) / A"],
        figure: (v, f) => {
          const bw = 40 + v.V / 20, bh = 20 + v.V / 40;
          return ikiKap(f, { lh: [70, 70 + 4 + 14 * (1 - v.d)], ciz: [
            (s, x, yS) => s.add(f.cisimSekli(x + W / 2, yS - (1 - v.d) * bh + bh / 2, bw, bh, "tahta")),
            (s, x, yS) => s.add(f.cisimSekli(x + W / 2, yS + 6 + bh / 2, bw, bh, "tahta"), f.line(x + W / 2, Y0 - 14, x + W / 2, yS + 6, "ln thick"), f.text(x + W / 2 + 6, Y0 - 8, FC(f, "çubuk", "rod", "Stab"), { a: "start", cls: "mut", size: 11, halo: true }))],
            not: ["V = " + f.$("V") + " cm³, d = " + f.$("d") + " g/cm³, A = " + f.$("A") + " cm²"] });
        },
        text: X((w) => w("Taban alanı {A} cm² olan silindirik bir kaptaki suda, hacmi {V} cm³ ve özkütlesi {d} g/cm³ olan tahta bir blok yüzüyor. Blok, ince bir çubukla bastırılarak tamamen suyun içine itiliyor; su taşmıyor. Blok yüzerken olduğu duruma göre kaptaki su seviyesi kaç mm daha yükselir? (d_su = 1 g/cm³; çubuğun sudaki hacmi önemsizdir.)",
          "A wooden block of volume {V} cm³ and density {d} g/cm³ floats in water in a cylindrical container with a base area of {A} cm². The block is pushed completely under water with a thin rod; no water spills. Compared with the floating state, by how many mm does the water level rise further? (d_water = 1 g/cm³; the rod's volume in the water is negligible.)",
          "In einem zylindrischen Gefäß mit {A} cm² Grundfläche schwimmt ein Holzklotz (Volumen {V} cm³, Dichte {d} g/cm³) im Wasser. Der Klotz wird mit einem dünnen Stab ganz unter Wasser gedrückt; es läuft nichts über. Um wie viel mm steigt der Wasserspiegel gegenüber dem Schwimmzustand weiter? (d_Wasser = 1 g/cm³; das Volumen des Stabs im Wasser ist vernachlässigbar.)")),
        steps: X((w) => [
          w("Yüzerken blok kendi ağırlığı kadar su yer değiştirir: V<sub>batan</sub> = {d} · {V} = {=Vb:0} cm³. Tamamen batınca yer değiştiren hacim {V} cm³ olur; fark {=V-Vb:0} cm³.", "While floating, the block displaces its own weight of water: V<sub>sub</sub> = {d} · {V} = {=Vb:0} cm³. Fully submerged it displaces {V} cm³; the difference is {=V-Vb:0} cm³.", "Schwimmend verdrängt der Klotz sein eigenes Gewicht an Wasser: V<sub>einget</sub> = {d} · {V} = {=Vb:0} cm³. Ganz untergetaucht verdrängt er {V} cm³; der Unterschied ist {=V-Vb:0} cm³."),
          w("Ek yükselme Δh = {=V-Vb:0} cm³ / {A} cm² = {=(V-Vb)/A:2} cm = {dh} mm.", "Extra rise Δh = {=V-Vb:0} cm³ / {A} cm² = {=(V-Vb)/A:2} cm = {dh} mm.", "Zusätzlicher Anstieg Δh = {=V-Vb:0} cm³ / {A} cm² = {=(V-Vb)/A:2} cm = {dh} mm.")]),
      },
      { // k2 teknedeki taş suya atılıyor: seviye düşer, Δh = (m/d_su − m/d_taş)/A
        vars: { m: { values: [200, 300, 400, 500, 600] }, A: { values: [200, 250, 300, 400, 500] }, Vt: "m / 2.5", dh: "10 * (m - Vt) / A" },
        where: [r1("dh"), ...dist(["dh", "10 * m / A", "10 * Vt / A", "10 * (m + Vt) / A", "(m - Vt) / A"])],
        answer: "dh", distractors: ["10 * m / A", "10 * Vt / A", "10 * (m + Vt) / A", "(m - Vt) / A"],
        figure: (v, f) => {
          const tw = 14 + v.m / 40;
          return ikiKap(f, { kind: "akvaryum", lh: [80, 80 - 6 - 20 * v.m / 600], ciz: [
            (s, x, yS) => s.add(f.gemiSekli(x + W / 2 - 34, yS - 14, 68, 26, { yuk: 0 }), f.cisimSekli(x + W / 2, yS - 14 - tw * 0.35, tw, tw * 0.7, "tas")),
            (s, x, yS, yB) => s.add(f.gemiSekli(x + W / 2 - 34, yS - 18, 68, 26, { yuk: 0 }), f.cisimSekli(x + W / 2 + 30, yB - tw * 0.35 - 1, tw, tw * 0.7, "tas"))],
            not: ["m = " + f.$("m") + " g, d_{" + FC(f, "taş", "stone", "Stein") + "} = " + f.n(2.5, 1) + " g/cm³, A = " + f.$("A") + " cm²"] });
        },
        text: X((w) => w("Taban alanı {A} cm² olan bir akvaryumda yüzen oyuncak teknenin içinde, kütlesi {m} g ve özkütlesi 2,5 g/cm³ olan bir taş vardır. Taş tekneden alınıp akvaryumun suyuna bırakılıyor ve dibe batıyor; tekne yüzmeye devam ediyor. Akvaryumdaki su seviyesi kaç mm alçalır? (d_su = 1 g/cm³)",
          "A toy boat floats in an aquarium with a base area of {A} cm²; a stone of mass {m} g and density 2.5 g/cm³ lies in the boat. The stone is taken out of the boat and dropped into the aquarium water, where it sinks; the boat keeps floating. By how many mm does the water level in the aquarium drop? (d_water = 1 g/cm³)",
          "In einem Aquarium mit {A} cm² Grundfläche schwimmt ein Spielzeugboot; darin liegt ein Stein (Masse {m} g, Dichte 2,5 g/cm³). Der Stein wird aus dem Boot genommen und ins Aquariumwasser gelegt, wo er sinkt; das Boot schwimmt weiter. Um wie viel mm sinkt der Wasserspiegel im Aquarium? (d_Wasser = 1 g/cm³)")),
        steps: X((w) => [
          w("Taş teknedeyken teknenin yüzmesi için ağırlığı kadar, yani {m} cm³ su yer değiştirir. Dipteyken yalnız kendi hacmi kadar yer değiştirir: V = {m} / 2,5 = {=Vt:0} cm³.", "In the boat, the stone makes the boat displace its weight of water, {m} cm³. On the bottom it displaces only its own volume: V = {m} / 2.5 = {=Vt:0} cm³.", "Im Boot lässt der Stein das Boot sein Gewicht an Wasser verdrängen: {m} cm³. Am Boden verdrängt er nur sein eigenes Volumen: V = {m} / 2,5 = {=Vt:0} cm³."),
          w("Yer değiştiren hacim {=m-Vt:0} cm³ azalır: Δh = {=m-Vt:0} / {A} = {=(m-Vt)/A:2} cm = {dh} mm alçalma.", "The displaced volume falls by {=m-Vt:0} cm³: Δh = {=m-Vt:0} / {A} = {=(m-Vt)/A:2} cm = a drop of {dh} mm.", "Das verdrängte Volumen sinkt um {=m-Vt:0} cm³: Δh = {=m-Vt:0} / {A} = {=(m-Vt)/A:2} cm = {dh} mm Absinken.")]),
      },
      { // k3 tuzlu suda yüzen buz eriyor: seviye yükselir, Δh = (m/1 − m/1,2)/A
        vars: { m: { values: [60, 90, 120, 180, 240] }, A: { values: [40, 50, 60, 80, 100] }, Vb: "m / 1.2", dh: "10 * (m - Vb) / A" },
        where: [r1("dh"), ...dist(["dh", "10 * m / A", "10 * Vb / A", "10 * m / (0.9 * A) - 10 * Vb / A", "(m - Vb) / A"])],
        answer: "dh", distractors: ["10 * m / A", "10 * Vb / A", "10 * m / (0.9 * A) - 10 * Vb / A", "(m - Vb) / A"],
        figure: (v, f) => {
          const bw = 22 + v.m / 12;
          return ikiKap(f, { cls: "liq3", lh: [66, 66 + 4 + v.m / 30], ciz: [
            (s, x, yS) => s.add(f.cisimSekli(x + W / 2, yS + 0.25 * bw * 0.7, bw, bw * 0.7, "buz")),
            () => {}],
            not: ["m_{" + FC(f, "buz", "ice", "Eis") + "} = " + f.$("m") + " g, d_{" + FC(f, "tuzlu su", "salt water", "Salzwasser") + "} = " + f.n(1.2, 1) + " g/cm³", "A = " + f.$("A") + " cm²"] });
        },
        text: X((w) => w("Taban alanı {A} cm² olan silindirik bir bardakta özkütlesi 1,2 g/cm³ olan tuzlu su vardır. Bardağa kütlesi {m} g olan bir buz küpü bırakılıyor ve buz yüzüyor. Buz tamamen eridiğinde, buz yüzerken olduğu duruma göre su seviyesi kaç mm değişir? (Erimeden oluşan suyun özkütlesi 1 g/cm³'tür; karışımın hacmi, karışan sıvıların hacimleri toplamıdır.)",
          "A cylindrical glass with a base area of {A} cm² holds salt water of density 1.2 g/cm³. An ice cube of mass {m} g is placed in it and floats. When the ice has melted completely, by how many mm has the liquid level changed compared with the floating state? (The meltwater has a density of 1 g/cm³; the volume of the mixture is the sum of the volumes mixed.)",
          "Ein zylindrisches Glas mit {A} cm² Grundfläche enthält Salzwasser der Dichte 1,2 g/cm³. Ein Eiswürfel der Masse {m} g wird hineingelegt und schwimmt. Um wie viel mm hat sich der Flüssigkeitsspiegel verändert, wenn das Eis vollständig geschmolzen ist, verglichen mit dem Schwimmzustand? (Das Schmelzwasser hat die Dichte 1 g/cm³; das Volumen der Mischung ist die Summe der gemischten Volumina.)")),
        steps: X((w) => [
          w("Yüzen buz ağırlığı kadar tuzlu su yer değiştirir: V = {m} / 1,2 = {=Vb:1} cm³. Eriyince {m} g su, {m} cm³ hacim kaplar.", "The floating ice displaces its weight of salt water: V = {m} / 1.2 = {=Vb:1} cm³. Melted, {m} g of water takes up {m} cm³.", "Das schwimmende Eis verdrängt sein Gewicht an Salzwasser: V = {m} / 1,2 = {=Vb:1} cm³. Geschmolzen nehmen {m} g Wasser {m} cm³ ein."),
          w("Hacim {=m-Vb:1} cm³ artar; seviye Δh = {=m-Vb:1} / {A} = {=(m-Vb)/A:2} cm = {dh} mm yükselir.", "The volume grows by {=m-Vb:1} cm³; the level rises by Δh = {=m-Vb:1} / {A} = {=(m-Vb)/A:2} cm = {dh} mm.", "Das Volumen wächst um {=m-Vb:1} cm³; der Spiegel steigt um Δh = {=m-Vb:1} / {A} = {=(m-Vb)/A:2} cm = {dh} mm.")]),
      },
      { // k4 yağda dibe bağlı mantar: ip kesilince yüzer, seviye düşer: ΔV = T/(d·g)
        vars: { T: { values: [0.4, 0.6, 0.8, 1.2, 1.6] }, A: { values: [100, 200, 250, 400] }, dV: "100 * T / 0.8", dh: "10 * dV / A" },
        where: [r1("dh"), ...dist(["dh", "1000 * T / A", "10 * T / A", "100 * dV / A", "12.5 * T"])],
        answer: "dh", distractors: ["1000 * T / A", "10 * T / A", "100 * dV / A", "12.5 * T"],
        figure: (v, f) => {
          const bw = 56, bh = 30;
          return ikiKap(f, { kind: "kova", cls: "liq2", lh: [84, 84 - 4 - 8 * v.T], ciz: [
            (s, x, yS, yB) => { const cy = yS + 8 + bh / 2; s.add(f.line(x + W / 2, cy + bh / 2, x + W / 2, yB - 2, "ln"), f.cisimSekli(x + W / 2, cy, bw, bh, "mantar"), f.text(x + W / 2 + 6, (cy + yB) / 2, "T", { a: "start", cls: "b", halo: true })); },
            (s, x, yS, yB) => { const cy = yS - bh / 2 + 0.31 * bh; s.add(f.cisimSekli(x + W / 2, cy, bw, bh, "mantar"), f.line(x + W / 2, cy + bh / 2, x + W / 2, cy + bh / 2 + 14, "ln"), f.line(x + W / 2, yB - 2, x + W / 2, yB - 14, "ln")); }],
            not: ["T = " + f.$("T") + " N, d_{" + FC(f, "yağ", "oil", "Öl") + "} = " + f.n(0.8, 1) + " g/cm³, A = " + f.$("A") + " cm²"] });
        },
        text: X((w) => w("Taban alanı {A} cm² olan bir kovadaki zeytinyağının (özkütlesi 0,8 g/cm³) içinde bir mantar tıpa, kovanın dibine bağlı bir iple tamamen batık tutuluyor; ipteki gerilme kuvveti {T} N'dur. İp kesiliyor; mantar yükselip yağın yüzeyinde yüzüyor. Yağın seviyesi kaç mm alçalır? (g = 10 m/s²; ipin hacmi önemsizdir.)",
          "In a pail with a base area of {A} cm², a cork is held completely under olive oil (density 0.8 g/cm³) by a string tied to the bottom; the tension in the string is {T} N. The string is cut; the cork rises and floats on the oil. By how many mm does the oil level drop? (g = 10 m/s²; the string's volume is negligible.)",
          "In einem Eimer mit {A} cm² Grundfläche wird ein Korken von einem am Boden befestigten Faden ganz unter Olivenöl (Dichte 0,8 g/cm³) gehalten; die Fadenkraft beträgt {T} N. Der Faden wird durchgeschnitten; der Korken steigt auf und schwimmt auf dem Öl. Um wie viel mm sinkt der Ölspiegel? (g = 10 m/s²; das Volumen des Fadens ist vernachlässigbar.)")),
        steps: X((w) => [
          w("Batıkken F<sub>k</sub> = G + T; yüzerken F<sub>k</sub> = G. Kaldırma kuvveti T = {T} N azalır, bu kadar kuvvete karşılık gelen yağ hacmi yüzeyin üstüne çıkar: ΔV = T / (d · g) = {T} / (800 · 10) m³ = {=dV:1} cm³.", "Submerged, F<sub>b</sub> = G + T; floating, F<sub>b</sub> = G. The buoyant force falls by T = {T} N, so the oil volume matching that force comes out of the liquid: ΔV = T / (d · g) = {T} / (800 · 10) m³ = {=dV:1} cm³.", "Untergetaucht gilt F<sub>A</sub> = G + T, schwimmend F<sub>A</sub> = G. Der Auftrieb sinkt um T = {T} N; das dazugehörige Ölvolumen taucht auf: ΔV = T / (d · g) = {T} / (800 · 10) m³ = {=dV:1} cm³."),
          w("Δh = {=dV:1} cm³ / {A} cm² = {=dV/A:2} cm = {dh} mm alçalma.", "Δh = {=dV:1} cm³ / {A} cm² = {=dV/A:2} cm = a drop of {dh} mm.", "Δh = {=dV:1} cm³ / {A} cm² = {=dV/A:2} cm = {dh} mm Absinken.")]),
      },
      { // k5 metal kase önce yüzüyor, içine su dolunca batıyor: seviye 'yüzerken' durumuna göre düşer
        vars: { i: { min: 1, max: 2 }, dk: "pick(i, 2.5, 8)", h1: { values: [5, 6, 8, 10, 12, 15] }, dh: "h1 * (1 - 1 / dk)" },
        where: [r1("dh"), ...dist(["dh", "h1", "h1 / dk", "h1 * dk", "h1 * (dk - 1)"])],
        answer: "dh", distractors: ["h1", "h1 / dk", "h1 * dk", "h1 * (dk - 1)"],
        figure: (v, f) => ikiKap(f, { kind: "havuz", lh: [74, 74 - 14], ciz: [
          (s, x, yS) => s.add(f.path(`M${x + W / 2 - 30} ${yS - 14} Q${x + W / 2} ${yS + 26} ${x + W / 2 + 30} ${yS - 14}`, "obj")),
          (s, x, yS, yB) => s.add(f.path(`M${x + W / 2 - 30} ${yB - 24} Q${x + W / 2} ${yB + 16} ${x + W / 2 + 30} ${yB - 24}`, "ln"))],
          not: [FC(f, "kase konunca yükselme: ", "rise when the bowl was placed: ", "Anstieg beim Einsetzen: ") + f.$("h1") + " mm", "d_{" + FC(f, "kase", "bowl", "Schale") + "} = " + f.$("dk") + " g/cm³"] }),
        text: X((w) => w("Bir kaptaki suya {if:i == 1|camdan (özkütlesi 2,5 g/cm³)|çelikten (özkütlesi 8 g/cm³)} yapılmış boş bir kase bırakılıyor; kase yüzüyor ve su seviyesi {h1} mm yükseliyor. Sonra kasenin içine su dolduruluyor ve kase dibe batıyor. Kase battıktan sonra su seviyesi, kase yüzerken olduğu duruma göre kaç mm alçalır? (d_su = 1 g/cm³; kap silindiriktir ve su taşmaz.)",
          "An empty bowl made of {if:i == 1|glass (density 2.5 g/cm³)|steel (density 8 g/cm³)} is placed on the water in a container; it floats and the water level rises by {h1} mm. Then water fills the bowl and it sinks to the bottom. After the bowl has sunk, by how many mm is the water level lower than while the bowl was floating? (d_water = 1 g/cm³; the container is cylindrical and no water spills.)",
          "Eine leere Schale aus {if:i == 1|Glas (Dichte 2,5 g/cm³)|Stahl (Dichte 8 g/cm³)} wird auf das Wasser in einem Gefäß gesetzt; sie schwimmt, und der Wasserspiegel steigt um {h1} mm. Dann läuft Wasser in die Schale und sie sinkt auf den Boden. Um wie viel mm liegt der Wasserspiegel nach dem Sinken tiefer als beim Schwimmen der Schale? (d_Wasser = 1 g/cm³; das Gefäß ist zylindrisch, nichts läuft über.)")),
        steps: X((w) => [
          w("Yüzen kase ağırlığı kadar su yer değiştirir: V<sub>1</sub> = m / d<sub>su</sub>, yükselme {h1} mm. Batınca yalnız kendi malzeme hacmi kadar yer değiştirir: V<sub>2</sub> = m / {dk} = V<sub>1</sub> / {dk}.", "The floating bowl displaces its weight of water: V<sub>1</sub> = m / d<sub>water</sub>, rise {h1} mm. Sunk, it displaces only its own material volume: V<sub>2</sub> = m / {dk} = V<sub>1</sub> / {dk}.", "Die schwimmende Schale verdrängt ihr Gewicht an Wasser: V<sub>1</sub> = m / d<sub>Wasser</sub>, Anstieg {h1} mm. Gesunken verdrängt sie nur ihr Materialvolumen: V<sub>2</sub> = m / {dk} = V<sub>1</sub> / {dk}."),
          w("Aynı kapta seviye hacimle orantılıdır: batınca yükselme {h1} / {dk} = {=h1/dk:2} mm'ye iner; alçalma {h1} − {=h1/dk:2} = {dh} mm.", "In the same container the level is proportional to the volume: after sinking the rise is {h1} / {dk} = {=h1/dk:2} mm; the drop is {h1} − {=h1/dk:2} = {dh} mm.", "Im selben Gefäß ist der Spiegel proportional zum Volumen: nach dem Sinken beträgt der Anstieg {h1} / {dk} = {=h1/dk:2} mm; das Absinken ist {h1} − {=h1/dk:2} = {dh} mm.")]),
      },
    ],
  });
})();
