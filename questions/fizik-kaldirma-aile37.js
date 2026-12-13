// FİZİK · kaldırma kuvveti (Maarif 9, orta / ters soru) — aile-37 (#63): yükü dengede tutan taşıyıcının hacmi,
// kısmen batan cismin batma derinliği ve tam batıran ek yükten cismin özelliği.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile37.js) yeniden hesaplar. g = 10 N/kg.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  // sağda alt alta yazılar
  const yazilar = (s, f, x, y, arr, dy = 18) => arr.forEach((t, i) => s.add(f.text(x, y + i * dy, t, { a: "start", halo: true })));

  // ---------- 1) fiz9-kaldirma-tasiyici-hacim-ters-orta: yükü dengede (askıda) tutan taşıyıcının hacmi ----------
  QB.add({
    id: "fiz9-kaldirma-tasiyici-hacim-ters-orta", subject: "fizik", topic: "kaldirma", grade: 9, level: 2,
    aile: "kaldirma-tasiyici-hacim", outcome: "FİZ.9.3.6", beceri: ["KB2.10"], celdiriciIsaret: true,
    unit: "L", decimals: 1,
    scenarios: [
      { // k1 helyum balonu oyuncağı havada askıda tutuyor
        vars: { m0: { values: [4, 5] }, M: { values: [12, 15, 18, 24] }, m: "M - m0" },
        answer: "(m0 + m) / 1.2", distractors: ["m / 1.2", "1.2 * (m0 + m)", "(m0 + m) / 12", "m0 + m"],
        figure: (v, f) => {
          const s = f.svg(330, 200), V = (v.m0 + v.m) / 1.2, rx = 22 * Math.cbrt(V / 10), ry = 1.15 * rx, cx = 110, cy = 66, yb = cy + ry + 6, ip = 168 - yb;
          s.add(f.balonSekli(cx, cy, rx, ry, { ip, et: "He" }), f.nesne("crate", cx - 13, 168, 26, 22));
          yazilar(s, f, cx + rx + 16, cy, ["m_0 = " + f.n(v.m0) + " g"]);
          yazilar(s, f, cx + 26, 179, [FC(f, "oyuncak: ", "toy: ", "Spielzeug: ") + f.n(v.m) + " g"]);
          s.add(f.text(320, 20, FC(f, "hava: 1,2 g/L", "air: 1.2 g/L", "Luft: 1,2 g/L"), { a: "end", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Helyumla doldurulmuş bir oyuncak balonun ipine kütlesi {m} g olan küçük bir oyuncak bağlanıyor. Balon zarı ile içindeki helyumun toplam kütlesi m<sub>0</sub> = {m0} g'dır. Balon, oyuncakla birlikte havada askıda (ne yükselen ne alçalan) kaldığına göre balonun hacmi kaç L'dir? (Havanın özkütlesi 1,2 g/L; oyuncağın ve ipin hacmini önemsemeyin.)",
          "A small toy of mass {m} g is tied to the string of a helium-filled party balloon. The rubber skin and the helium inside have a total mass of m<sub>0</sub> = {m0} g. The balloon and toy hover in the air (neither rising nor sinking). What is the volume of the balloon, in L? (Density of air 1.2 g/L; neglect the volume of the toy and the string.)",
          "An die Schnur eines mit Helium gefüllten Spielzeugballons wird ein kleines Spielzeug der Masse {m} g gebunden. Ballonhülle und Helium haben zusammen die Masse m<sub>0</sub> = {m0} g. Ballon und Spielzeug schweben in der Luft (sie steigen und sinken nicht). Wie groß ist das Volumen des Ballons in L? (Dichte der Luft 1,2 g/L; das Volumen von Spielzeug und Schnur vernachlässigen.)")),
        steps: X((w) => [
          w("Askıda kalan sistemde havanın kaldırma kuvveti toplam ağırlığa eşittir: F<sub>k</sub> = (m<sub>0</sub> + m)·g = ({m0} + {m}) g · g.", "For the hovering system the buoyant force of the air equals the total weight: F<sub>b</sub> = (m<sub>0</sub> + m)·g = ({m0} + {m}) g · g.", "Beim schwebenden System ist der Auftrieb der Luft gleich der Gesamtgewichtskraft: F<sub>A</sub> = (m<sub>0</sub> + m)·g = ({m0} + {m}) g · g."),
          w("F<sub>k</sub> = d<sub>hava</sub>·V·g olduğundan V = {=m0+m:0} g / 1,2 g/L = {=(m0+m)/1.2:1} L.", "Since F<sub>b</sub> = ρ<sub>air</sub>·V·g, V = {=m0+m:0} g / 1.2 g/L = {=(m0+m)/1.2:1} L.", "Mit F<sub>A</sub> = ρ<sub>Luft</sub>·V·g folgt V = {=m0+m:0} g / 1,2 g/L = {=(m0+m)/1.2:1} L.")]),
      },
      { // k2 sıcak hava balonu: iç ve dış hava özkütlesi farkı
        unit: "m³", decimals: 0,
        vars: { M: { values: [450, 540, 600, 750, 900] } },
        answer: "M / 0.3", distractors: ["M / 1.2", "M / 0.9", "M / 2.1", "M / 3"],
        figure: (v, f) => {
          const s = f.svg(330, 210), V = v.M / 0.3, rx = 40 * Math.cbrt(V / 2000), ry = 1.18 * rx, cx = 105, cy = 64;
          s.add(f.balonSekli(cx, cy, rx, ry, { ip: 26, sepet: false }), f.line(cx - 10, cy + ry + 6, cx - 13, cy + ry + 32), f.line(cx + 10, cy + ry + 6, cx + 13, cy + ry + 32),
            f.rect(cx - 15, cy + ry + 32, 30, 20, "obj", 2), f.ground(20, 220, 200));
          s.add(f.text(cx, cy, FC(f, "sıcak hava", "hot air", "heiße Luft"), { size: 11, halo: true }));
          yazilar(s, f, cx + 26, cy + ry + 42, ["M = " + f.n(v.M) + " kg"]);
          yazilar(s, f, 200, 24, ["ρ_{dış} = 1,2 kg/m³", "ρ_{iç} = 0,9 kg/m³"].map((t, i) => i === 0 ? FC(f, t, "ρ_{out} = 1.2 kg/m³", "ρ_{außen} = 1,2 kg/m³") : FC(f, t, "ρ_{in} = 0.9 kg/m³", "ρ_{innen} = 0,9 kg/m³")));
          return s;
        },
        text: X((w) => w("Bir sıcak hava balonunun zarı, sepeti, brülörü ve yolcularının toplam kütlesi M = {M} kg'dır (balonun içindeki sıcak hava bu kütleye dâhil değildir). Balonun içindeki sıcak havanın özkütlesi 0,9 kg/m³, dışarıdaki havanın özkütlesi 1,2 kg/m³'tür. Balon belli bir yükseklikte askıda kaldığına göre balonun hacmi kaç m³'tür? (Sepet ve yolcuların hacmini önemsemeyin.)",
          "The envelope, basket, burner and passengers of a hot-air balloon have a total mass of M = {M} kg (the hot air inside the balloon is not included). The hot air inside has a density of 0.9 kg/m³ and the outside air 1.2 kg/m³. The balloon hovers at a certain height. What is the volume of the balloon, in m³? (Neglect the volume of the basket and passengers.)",
          "Hülle, Korb, Brenner und Passagiere eines Heißluftballons haben zusammen die Masse M = {M} kg (die heiße Luft im Ballon ist nicht enthalten). Die heiße Luft innen hat die Dichte 0,9 kg/m³, die Außenluft 1,2 kg/m³. Der Ballon schwebt in einer bestimmten Höhe. Wie groß ist das Volumen des Ballons in m³? (Volumen von Korb und Passagieren vernachlässigen.)")),
        steps: X((w) => [
          w("Askıda: dış havanın kaldırma kuvveti = M·g + içteki sıcak havanın ağırlığı, yani 1,2·V·g = M·g + 0,9·V·g.", "Hovering: buoyant force of the outside air = M·g + weight of the hot air inside, i.e. 1.2·V·g = M·g + 0.9·V·g.", "Schweben: Auftrieb der Außenluft = M·g + Gewichtskraft der heißen Luft innen, also 1,2·V·g = M·g + 0,9·V·g."),
          w("(1,2 − 0,9)·V = M ⇒ V = {M} / 0,3 = {=M/0.3:0} m³.", "(1.2 − 0.9)·V = M ⇒ V = {M} / 0.3 = {=M/0.3:0} m³.", "(1,2 − 0,9)·V = M ⇒ V = {M} / 0,3 = {=M/0.3:0} m³.")]),
      },
      { // k3 dalgıç kaldırma balonu demir çapayı gölde askıda tutuyor
        decimals: 0,
        vars: { m: { values: [39, 78, 117, 156] } },
        answer: "m - m / 7.8", distractors: ["m", "m / 7.8", "m + m / 7.8", "7.8 * m / 6.8"],
        figure: (v, f) => {
          const s = f.svg(340, 220), Vb = v.m - v.m / 7.8, rx = 17 * Math.cbrt(Vb / 34), ry = 1.1 * rx, cx = 120, cy = 34 + ry, aw = 22 * Math.cbrt(v.m / 39), ay = 176 - 0.9 * aw;
          s.add(f.rect(14, 16, 312, 190, "liq"), f.line(14, 16, 326, 16, "liq-edge"), f.ground(14, 326, 206));
          s.add(f.balonSekli(cx, cy, rx, ry, { ip: ay - (cy + ry + 6), et: FC(f, "hava", "air", "Luft") }), f.nesne("weight", cx - aw / 2, ay, aw, 0.9 * aw));
          yazilar(s, f, cx + aw / 2 + 14, ay + 0.45 * aw, [FC(f, "demir çapa: ", "iron anchor: ", "Eisenanker: ") + f.n(v.m) + " kg"]);
          yazilar(s, f, 196, 40, [FC(f, "göl suyu: 1 kg/L", "lake water: 1 kg/L", "Seewasser: 1 kg/L"), FC(f, "demir: 7,8 kg/L", "iron: 7.8 kg/L", "Eisen: 7,8 kg/L")]);
          return s;
        },
        text: X((w) => w("Bir dalgıç, gölün dibindeki {m} kg kütleli demir bir çapayı, ipine bağladığı ve içine hava doldurduğu bir kaldırma balonuyla yukarı çıkarmak istiyor. Çapa ile balon suyun içinde askıda kaldığında balonun hacmi kaç L olur? (Göl suyunun özkütlesi 1 kg/L, demirin özkütlesi 7,8 kg/L; balonun ve içindeki havanın kütlesini önemsemeyin.)",
          "A diver wants to raise an iron anchor of mass {m} kg from the bottom of a lake using a lift bag tied to it and filled with air. What is the volume of the bag, in L, when the anchor and the bag hover in the water? (Density of lake water 1 kg/L, density of iron 7.8 kg/L; neglect the mass of the bag and the air in it.)",
          "Ein Taucher will einen Eisenanker der Masse {m} kg vom Grund eines Sees mit einem daran gebundenen, mit Luft gefüllten Hebesack anheben. Wie groß ist das Volumen des Hebesacks in L, wenn Anker und Sack im Wasser schweben? (Dichte des Seewassers 1 kg/L, Dichte von Eisen 7,8 kg/L; Masse des Sacks und der Luft vernachlässigen.)")),
        steps: X((w) => [
          w("Çapanın kendi hacmi V<sub>ç</sub> = {m} / 7,8 = {=m/7.8:0} L; su çapaya da kaldırma kuvveti uygular.", "The anchor's own volume is V<sub>a</sub> = {m} / 7.8 = {=m/7.8:0} L; the water also exerts a buoyant force on the anchor.", "Das Eigenvolumen des Ankers ist V<sub>A</sub> = {m} / 7,8 = {=m/7.8:0} L; das Wasser übt auch auf den Anker Auftrieb aus."),
          w("Askıda: 1 kg/L · (V<sub>b</sub> + {=m/7.8:0} L) = {m} kg ⇒ V<sub>b</sub> = {m} − {=m/7.8:0} = {=m-m/7.8:0} L.", "Hovering: 1 kg/L · (V<sub>bag</sub> + {=m/7.8:0} L) = {m} kg ⇒ V<sub>bag</sub> = {m} − {=m/7.8:0} = {=m-m/7.8:0} L.", "Schweben: 1 kg/L · (V<sub>S</sub> + {=m/7.8:0} L) = {m} kg ⇒ V<sub>S</sub> = {m} − {=m/7.8:0} = {=m-m/7.8:0} L.")]),
      },
      { // k4 model denizaltı balast tankına su alarak askıda kalıyor
        decimals: 0,
        vars: { V: { values: [12, 15, 16, 20] }, m: { values: [9, 10, 12, 14] } },
        where: ["m <= V - 2", "m >= 0.6 * V"],
        answer: "V - m", distractors: ["V", "m", "V + m", "(V + m) / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 190), L = 150 * Math.cbrt(v.V / 16), H = 0.26 * L, cx = 150, cy = 108;
          s.add(f.kapSivi(16, 20, 308, 160, 146, { kind: "havuz" }));
          s.add(f.rect(cx - L / 2, cy - H / 2, L, H, "obj", H / 2), f.rect(cx - 0.12 * L, cy - H / 2 - 0.12 * L, 0.2 * L, 0.12 * L, "obj", 3),
            f.rect(cx - 0.22 * L, cy - H / 2 + 6, 0.44 * L, H - 12, "ghost"));
          s.add(f.text(cx, cy + H / 2 + 14, FC(f, "balast tankı (kesikli)", "ballast tank (dashed)", "Ballasttank (gestrichelt)"), { size: 11, cls: "mut", halo: true }));
          yazilar(s, f, 26, 48, ["V = " + f.n(v.V) + " L", "m = " + f.n(v.m) + " kg"]);
          s.add(f.text(314, 48, FC(f, "su: 1 kg/L", "water: 1 kg/L", "Wasser: 1 kg/L"), { a: "end", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Su geçirmez dış gövdesinin toplam hacmi V = {V} L olan bir model denizaltının balast tankı boşken kütlesi m = {m} kg'dır. Model, tankına havuz suyu alarak suyun içinde askıda kalıyor. Tanka alınan su kaç L'dir? (Suyun özkütlesi 1 kg/L.)",
          "A model submarine whose watertight hull has a total volume of V = {V} L has a mass of m = {m} kg when its ballast tank is empty. The model takes pool water into its tank and then hovers in the water. How many litres of water have been taken into the tank? (Density of water 1 kg/L.)",
          "Ein U-Boot-Modell, dessen wasserdichter Rumpf das Gesamtvolumen V = {V} L hat, hat bei leerem Ballasttank die Masse m = {m} kg. Das Modell nimmt Beckenwasser in den Tank auf und schwebt dann im Wasser. Wie viele Liter Wasser wurden in den Tank aufgenommen? (Dichte von Wasser 1 kg/L.)")),
        steps: X((w) => [
          w("Dış gövde tamamen suyun içinde olduğundan kaldırma kuvveti 1 kg/L · {V} L = {V} kg'lık suyun ağırlığı kadardır.", "The whole hull is under water, so the buoyant force equals the weight of 1 kg/L · {V} L = {V} kg of water.", "Der ganze Rumpf ist unter Wasser, der Auftrieb ist also gleich der Gewichtskraft von 1 kg/L · {V} L = {V} kg Wasser."),
          w("Askıda: {V} kg = {m} kg + m<sub>su</sub> ⇒ m<sub>su</sub> = {=V-m:0} kg, yani {=V-m:0} L su alınmıştır.", "Hovering: {V} kg = {m} kg + m<sub>water</sub> ⇒ m<sub>water</sub> = {=V-m:0} kg, i.e. {=V-m:0} L of water.", "Schweben: {V} kg = {m} kg + m<sub>Wasser</sub> ⇒ m<sub>Wasser</sub> = {=V-m:0} kg, also {=V-m:0} L Wasser.")]),
      },
      { // k5 köpük şamandıra + kurşun ağırlık tamamen suyun içinde askıda
        unit: "cm³", decimals: 2,
        vars: { Vk: { values: [3, 5, 7] }, mk: "round(11.3 * Vk)" },
        answer: "(mk - Vk) / 0.8", distractors: ["mk / 0.8", "(mk - Vk) / 0.2", "mk - Vk", "(mk - Vk) / 1.2"],
        figure: (v, f) => {
          const s = f.svg(340, 200), cx = 105, rk = 4 + 1.6 * v.Vk;
          s.add(f.kapSivi(30, 18, 150, 170, 156, { kind: "akvaryum" }));
          s.add(f.cisimSekli(cx, 74, 54, 30, "mantar", { et: FC(f, "köpük", "foam", "Schaum") }), f.line(cx, 89, cx, 140 - rk), f.cisimSekli(cx, 140, 2 * rk, 2 * rk, "kure"));
          yazilar(s, f, 196, 40, [FC(f, "köpük: 0,2 g/cm³", "foam: 0.2 g/cm³", "Schaum: 0,2 g/cm³"), FC(f, "su: 1 g/cm³", "water: 1 g/cm³", "Wasser: 1 g/cm³")]);
          yazilar(s, f, 196, 122, [FC(f, "kurşun:", "lead:", "Blei:"), "m = " + f.n(v.mk) + " g", "V = " + f.n(v.Vk) + " cm³"]);
          return s;
        },
        text: X((w) => w("Bir olta takımında, kütlesi {mk} g ve hacmi {Vk} cm³ olan kurşun ağırlık bir misinayla özkütlesi 0,2 g/cm³ olan köpük bir şamandıraya bağlanıyor. Takım akvaryumdaki suya bırakıldığında şamandıra ile kurşun tamamen suyun içinde askıda kalıyor. Köpük şamandıranın hacmi kaç cm³'tür? (Suyun özkütlesi 1 g/cm³; misinanın kütlesini ve hacmini önemsemeyin.)",
          "In a fishing rig, a lead sinker of mass {mk} g and volume {Vk} cm³ is tied with fishing line to a foam float of density 0.2 g/cm³. When the rig is placed in the water of an aquarium, the float and the sinker hover completely under water. What is the volume of the foam float, in cm³? (Density of water 1 g/cm³; neglect the mass and volume of the line.)",
          "Bei einer Angelmontage wird ein Bleigewicht der Masse {mk} g und des Volumens {Vk} cm³ mit Angelschnur an einen Schaumschwimmer der Dichte 0,2 g/cm³ gebunden. Im Wasser eines Aquariums schweben Schwimmer und Blei vollständig unter Wasser. Wie groß ist das Volumen des Schaumschwimmers in cm³? (Dichte von Wasser 1 g/cm³; Masse und Volumen der Schnur vernachlässigen.)")),
        steps: X((w) => [
          w("Askıda: toplam kaldırma kuvveti = toplam ağırlık ⇒ 1·(V<sub>ş</sub> + {Vk}) = 0,2·V<sub>ş</sub> + {mk} (gram cinsinden).", "Hovering: total buoyant force = total weight ⇒ 1·(V<sub>f</sub> + {Vk}) = 0.2·V<sub>f</sub> + {mk} (in grams).", "Schweben: gesamter Auftrieb = gesamte Gewichtskraft ⇒ 1·(V<sub>S</sub> + {Vk}) = 0,2·V<sub>S</sub> + {mk} (in Gramm)."),
          w("0,8·V<sub>ş</sub> = {mk} − {Vk} = {=mk-Vk:0} ⇒ V<sub>ş</sub> = {=mk-Vk:0} / 0,8 = {=(mk-Vk)/0.8:2} cm³.", "0.8·V<sub>f</sub> = {mk} − {Vk} = {=mk-Vk:0} ⇒ V<sub>f</sub> = {=mk-Vk:0} / 0.8 = {=(mk-Vk)/0.8:2} cm³.", "0,8·V<sub>S</sub> = {mk} − {Vk} = {=mk-Vk:0} ⇒ V<sub>S</sub> = {=mk-Vk:0} / 0,8 = {=(mk-Vk)/0.8:2} cm³.")]),
      },
    ],
  });
})();
