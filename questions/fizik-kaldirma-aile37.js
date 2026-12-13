// FİZİK · kaldırma kuvveti (Maarif 9, orta / ters soru) — aile-37 (#63): yükü dengede tutan taşıyıcının hacmi,
// kısmen batan cismin batma derinliği ve tam batıran ek yükten cismin özelliği.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile37.js) yeniden hesaplar. g = 10 N/kg.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  // sağda alt alta yazılar
  const isI = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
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

  // ---------- 2) fiz9-kaldirma-batik-derinlik-ters-orta: kaldırma kuvvetinden / dengeden batma derinliği (aile31 kolayının tersi) ----------
  QB.add({
    id: "fiz9-kaldirma-batik-derinlik-ters-orta", subject: "fizik", topic: "kaldirma", grade: 9, level: 2,
    aile: "kaldirma-kismi-batma", outcome: "FİZ.9.3.6", beceri: ["KB2.10"], celdiriciIsaret: true,
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 dinamometreye asılı metal silindir kısmen suda: okuma farkından derinlik
        vars: { A: { values: [20, 25, 40, 50] }, h: { values: [3, 4, 5, 6, 8] }, G: { values: [6, 8, 10] }, G2: "G - 0.01 * A * h" },
        answer: "100 * (G - G2) / A", distractors: ["100 * G / A", "1000 * (G - G2) / A", "100 * G2 / A", "10 * (G - G2) / A"],
        figure: (v, f) => {
          const s = f.svg(340, 230), cx = 100, k = 6, H = 12 * k, ow = 18 + 0.9 * v.A, surf = 150, top = surf - (H - v.h * k);
          s.add(f.kapSivi(30, 110, 150, 110, 70, { kind: "akvaryum" }), f.dinamometre(cx, 4, "G_2 = " + f.n(v.G2) + " N", { uz: top - 64 }));
          s.add(f.rect(cx - ow / 2, top, ow, H, "obj", 2), f.dimV(cx + ow / 2 + 10, surf, surf + v.h * k, "", false, true), f.text(cx + ow / 2 + 18, Math.max(surf + v.h * k / 2, surf + 12), "h = ?", { a: "start", cls: "mut", halo: true }));
          yazilar(s, f, 196, 108, [FC(f, "havada: G = ", "in air: G = ", "in Luft: G = ") + f.n(v.G) + " N", "A = " + f.n(v.A) + " cm²", FC(f, "su: 1000 kg/m³", "water: 1000 kg/m³", "Wasser: 1000 kg/m³")]);
          return s;
        },
        text: X((w) => w("Taban alanı {A} cm² ve yüksekliği 12 cm olan metal bir silindir bir dinamometreye dik olarak asıldığında dinamometre havada {G} N gösteriyor. Silindir suya yavaşça indirilip bir kısmı suya batınca dinamometre {G2} N gösteriyor. Silindirin suya batan kısmının yüksekliği h kaç cm'dir? (Suyun özkütlesi 1000 kg/m³, g = 10 N/kg)",
          "A metal cylinder with a base area of {A} cm² and a height of 12 cm hangs upright from a spring scale, which reads {G} N in air. The cylinder is lowered slowly into water until part of it is submerged; the scale then reads {G2} N. What is the height h of the submerged part, in cm? (Density of water 1000 kg/m³, g = 10 N/kg)",
          "Ein Metallzylinder mit {A} cm² Grundfläche und 12 cm Höhe hängt aufrecht an einem Federkraftmesser, der in Luft {G} N anzeigt. Der Zylinder wird langsam ins Wasser gesenkt, bis ein Teil eingetaucht ist; der Kraftmesser zeigt dann {G2} N. Wie hoch ist der eingetauchte Teil h in cm? (Dichte von Wasser 1000 kg/m³, g = 10 N/kg)")),
        steps: X((w) => [
          w("Dinamometredeki azalma kaldırma kuvvetidir: F<sub>k</sub> = {G} − {G2} = {=G-G2:2} N.", "The drop in the scale reading is the buoyant force: F<sub>b</sub> = {G} − {G2} = {=G-G2:2} N.", "Die Abnahme der Anzeige ist der Auftrieb: F<sub>A</sub> = {G} − {G2} = {=G-G2:2} N."),
          w("F<sub>k</sub> = ρ·g·A·h ⇒ h = {=G-G2:2} / (1000 · 10 · {=A/10000:4}) = {=(G-G2)/(A/10):3} m = {=100*(G-G2)/A:1} cm.", "F<sub>b</sub> = ρ·g·A·h ⇒ h = {=G-G2:2} / (1000 · 10 · {=A/10000:4}) = {=(G-G2)/(A/10):3} m = {=100*(G-G2)/A:1} cm.", "F<sub>A</sub> = ρ·g·A·h ⇒ h = {=G-G2:2} / (1000 · 10 · {=A/10000:4}) = {=(G-G2)/(A/10):3} m = {=100*(G-G2)/A:1} cm.")]),
      },
      { // k2 suda dik yüzen tahta kütük: ağırlıktan batma derinliği
        vars: { m: { values: [500, 600, 700, 800, 900] }, A: { values: [50, 60, 100] } },
        where: ["m / A >= 5", "m / A <= 15", "abs(m / A - 10) > 0.5", isI("m / A", 1)],
        answer: "m / A", distractors: ["m / (10 * A)", "10 * m / A", "20 - m / A", "m / (0.8 * A)"],
        figure: (v, f) => {
          const s = f.svg(360, 200), k = 6, H = 20 * k, cx = 100, ow = 30 + 0.5 * v.A, surf = 140, hb = (v.m / v.A) * k, top = surf - (H - hb);
          s.add(f.kapSivi(24, top - 6, 226, 196 - (top - 6), 196 - surf, { kind: "akvaryum" }));
          s.add(f.cisimSekli(cx, top + H / 2, ow, H, "tahta"), f.dimV(cx + ow / 2 + 12, top, top + H, "H = 20 cm", false, true));
          yazilar(s, f, 264, 30, ["m = " + f.n(v.m) + " g", "A = " + f.n(v.A) + " cm²", FC(f, "su: 1 g/cm³", "water: 1 g/cm³", "Wasser: 1 g/cm³")]);
          return s;
        },
        text: X((w) => w("Kütlesi {m} g, taban alanı {A} cm² ve boyu H = 20 cm olan düzgün silindir biçimli bir tahta kütük, suyun içinde dik olarak yüzüyor. Kütüğün suya batan kısmının yüksekliği kaç cm'dir? (Suyun özkütlesi 1 g/cm³)",
          "A uniform cylindrical wooden log of mass {m} g, base area {A} cm² and length H = 20 cm floats upright in water. How deep, in cm, is the submerged part of the log? (Density of water 1 g/cm³)",
          "Ein homogener zylindrischer Holzstamm der Masse {m} g mit {A} cm² Grundfläche und der Länge H = 20 cm schwimmt aufrecht im Wasser. Wie tief, in cm, ist der eingetauchte Teil des Stamms? (Dichte von Wasser 1 g/cm³)")),
        steps: X((w) => [
          w("Yüzen kütükte kaldırma kuvveti ağırlığa eşittir: yer değiştiren suyun kütlesi {m} g, hacmi {m} cm³.", "For the floating log the buoyant force equals the weight: the displaced water has a mass of {m} g, i.e. a volume of {m} cm³.", "Beim schwimmenden Stamm ist der Auftrieb gleich der Gewichtskraft: das verdrängte Wasser hat die Masse {m} g, also das Volumen {m} cm³."),
          w("Batık hacim A·h = {m} cm³ ⇒ h = {m} / {A} = {=m/A:1} cm.", "Submerged volume A·h = {m} cm³ ⇒ h = {m} / {A} = {=m/A:1} cm.", "Eingetauchtes Volumen A·h = {m} cm³ ⇒ h = {m} / {A} = {=m/A:1} cm.")]),
      },
      { // k3 kum doldurulmuş deney tüpü yağda dik yüzüyor
        vars: { m: { values: [12, 16, 20, 24] }, A: { values: [2, 2.5] } },
        answer: "m / (0.8 * A)", distractors: ["m / A", "0.8 * m / A", "m / (8 * A)", "18 - m / (0.8 * A)"],
        figure: (v, f) => {
          const s = f.svg(340, 210), k = 6, L = 18 * k, tw = 10 + 4 * v.A, cx = 110, surf = 118, hb = v.m / (0.8 * v.A) * k, top = surf - (L - hb);
          s.add(f.kapSivi(50, 70, 150, 130, 82, { kind: "beher", cls: "liq2" }));
          s.add(f.kapSivi(cx - tw / 2, top, tw, L, 34, { kind: "tup", cls: "liq3" }), f.dimV(cx + tw / 2 + 10, top, top + L, "18 cm", false, true));
          yazilar(s, f, 212, 30, [FC(f, "tüp + kum: ", "tube + sand: ", "Glas + Sand: ") + f.n(v.m) + " g", "A = " + f.n(v.A) + " cm²", FC(f, "yağ: 0,8 g/cm³", "oil: 0.8 g/cm³", "Öl: 0,8 g/cm³")]);
          return s;
        },
        text: X((w) => w("Boyu 18 cm, kesit alanı {A} cm² olan bir deney tüpünün dibine biraz kum konuyor; tüp ile kumun toplam kütlesi {m} g'dır. Tüp, özkütlesi 0,8 g/cm³ olan bir yağın içinde dik olarak yüzüyor. Tüpün yağa batan kısmının boyu kaç cm'dir? (Tüpün dibindeki eğriliği önemsemeyin.)",
          "Some sand is put into the bottom of a test tube that is 18 cm long and has a cross-sectional area of {A} cm²; the tube and sand have a total mass of {m} g. The tube floats upright in oil of density 0.8 g/cm³. How long, in cm, is the part of the tube under the oil surface? (Neglect the rounded bottom of the tube.)",
          "In ein 18 cm langes Reagenzglas mit {A} cm² Querschnitt wird etwas Sand gefüllt; Glas und Sand haben zusammen die Masse {m} g. Das Glas schwimmt aufrecht in Öl der Dichte 0,8 g/cm³. Wie lang, in cm, ist der Teil des Glases unter der Öloberfläche? (Den gerundeten Boden vernachlässigen.)")),
        steps: X((w) => [
          w("Yüzen tüpte yer değiştiren yağın kütlesi tüp ile kumun kütlesine eşittir: {m} g; hacmi {m} / 0,8 = {=m/0.8:1} cm³.", "For the floating tube the displaced oil has the same mass as the tube and sand: {m} g; its volume is {m} / 0.8 = {=m/0.8:1} cm³.", "Beim schwimmenden Glas hat das verdrängte Öl dieselbe Masse wie Glas und Sand: {m} g; sein Volumen ist {m} / 0,8 = {=m/0.8:1} cm³."),
          w("A·h = {=m/0.8:1} cm³ ⇒ h = {=m/0.8:1} / {A} = {=m/(0.8*A):1} cm.", "A·h = {=m/0.8:1} cm³ ⇒ h = {=m/0.8:1} / {A} = {=m/(0.8*A):1} cm.", "A·h = {=m/0.8:1} cm³ ⇒ h = {=m/0.8:1} / {A} = {=m/(0.8*A):1} cm.")]),
      },
      { // k4 köpük levha üzerinde duran çocuk: gölde batma derinliği
        vars: { M: { values: [30, 40, 50] }, mb: { values: [2, 4, 5] }, A: { values: [1, 1.5, 2] } },
        where: [isI("(M + mb) / (10 * A)", 1)],
        answer: "(M + mb) / (10 * A)", distractors: ["M / (10 * A)", "(M + mb) / A", "(M + mb) / (100 * A)", "10 - (M + mb) / (10 * A)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 6, T = 10 * k, bw = 90 * Math.sqrt(v.A), cx = 140, surf = 140, d = (v.M + v.mb) / (10 * v.A) * k, top = surf + d - T;
          s.add(f.rect(10, surf, 320, 56, "liq"), f.line(10, surf, 330, surf, "liq-edge"));
          s.add(f.rect(cx - bw / 2, top, bw, T, "obj", 2), f.kisi(cx, top, 64), f.dimV(cx + bw / 2 + 12, top, top + T, "10 cm", false, true));
          yazilar(s, f, 220, 30, [FC(f, "çocuk: ", "child: ", "Kind: ") + f.n(v.M) + " kg", FC(f, "levha: ", "board: ", "Platte: ") + f.n(v.mb) + " kg", "A = " + f.n(v.A) + " m²"]);
          s.add(f.text(320, 186, FC(f, "göl: 1000 kg/m³", "lake: 1000 kg/m³", "See: 1000 kg/m³"), { a: "end", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Taban alanı A = {A} m², kalınlığı 10 cm ve kütlesi {mb} kg olan düz bir köpük levha gölde yüzüyor. Kütlesi {M} kg olan bir çocuk levhanın ortasına çıkınca levha yatay kalarak dengeye geliyor. Levhanın suya batan kısmının kalınlığı kaç cm'dir? (Suyun özkütlesi 1000 kg/m³)",
          "A flat foam board with a base area of A = {A} m², a thickness of 10 cm and a mass of {mb} kg floats on a lake. A child of mass {M} kg steps onto the middle of the board, which stays horizontal and comes to rest. How deep, in cm, is the board sunk into the water? (Density of water 1000 kg/m³)",
          "Eine flache Schaumstoffplatte mit A = {A} m² Grundfläche, 10 cm Dicke und der Masse {mb} kg schwimmt auf einem See. Ein Kind der Masse {M} kg stellt sich in die Mitte der Platte, die waagerecht bleibt und zur Ruhe kommt. Wie tief, in cm, taucht die Platte ein? (Dichte von Wasser 1000 kg/m³)")),
        steps: X((w) => [
          w("Kaldırma kuvveti çocuk ile levhanın toplam ağırlığına eşittir: ({M} + {mb})·10 = {=10*(M+mb):0} N.", "The buoyant force equals the total weight of child and board: ({M} + {mb})·10 = {=10*(M+mb):0} N.", "Der Auftrieb ist gleich der Gesamtgewichtskraft von Kind und Platte: ({M} + {mb})·10 = {=10*(M+mb):0} N."),
          w("1000 · 10 · {A} · d = {=10*(M+mb):0} ⇒ d = {=(M+mb)/(1000*A):4} m = {=(M+mb)/(10*A):1} cm.", "1000 · 10 · {A} · d = {=10*(M+mb):0} ⇒ d = {=(M+mb)/(1000*A):4} m = {=(M+mb)/(10*A):1} cm.", "1000 · 10 · {A} · d = {=10*(M+mb):0} ⇒ d = {=(M+mb)/(1000*A):4} m = {=(M+mb)/(10*A):1} cm.")]),
      },
      { // k5 standa asılı silindir terazideki su kabına kısmen daldırılıyor: terazi artışından derinlik
        vars: { M0: { values: [600, 750, 800] }, dm: { values: [30, 40, 60, 90] }, A: { values: [10, 15, 20] }, M1: "M0 + dm" },
        where: ["dm / A >= 2", isI("dm / A", 1)],
        answer: "(M1 - M0) / A", distractors: ["M1 / A", "(M1 - M0) / (10 * A)", "10 * (M1 - M0) / A", "2 * (M1 - M0) / A"],
        figure: (v, f) => {
          const s = f.svg(340, 230), k = 7, ow = 10 + 1.4 * v.A, cx = 135, surf = 120, hb = v.dm / v.A * k, H = 70, top = surf + hb - H;
          s.add(f.line(30, 196, 30, 12, "ln thick"), f.line(30, 14, cx, 14, "ln thick"), f.line(cx, 14, cx, top));
          s.add(f.kapSivi(70, 86, 140, 98, 64, { kind: "beher" }), f.rect(cx - ow / 2, top, ow, H, "obj", 2), f.terazi(70, 184, 140, f.n(v.M1) + " g"));
          s.add(f.dimV(cx + ow / 2 + 10, surf, surf + hb, "", false, true), f.text(cx + ow / 2 + 18, Math.max(surf + hb / 2, surf + 12), "h = ?", { a: "start", cls: "mut", halo: true }));
          yazilar(s, f, 238, 40, [FC(f, "önce: ", "before: ", "vorher: ") + f.n(v.M0) + " g", "A = " + f.n(v.A) + " cm²", FC(f, "su: 1 g/cm³", "water: 1 g/cm³", "Wasser: 1 g/cm³")]);
          return s;
        },
        text: X((w) => w("Terazinin üzerindeki su dolu bir beher {M0} g gösteriyor. Taban alanı {A} cm² olan metal bir silindir, bir standa iple dik asılı hâlde behere indiriliyor ve kaba değmeden bir kısmı suya batınca terazi {M1} g göstermeye başlıyor (su taşmıyor). Silindirin suya batan kısmının yüksekliği h kaç cm'dir? (Suyun özkütlesi 1 g/cm³)",
          "A beaker of water on a balance reads {M0} g. A metal cylinder with a base area of {A} cm², hanging upright on a string from a stand, is lowered into the beaker; when part of it is under water (without touching the beaker) the balance reads {M1} g (no water spills). What is the height h of the submerged part, in cm? (Density of water 1 g/cm³)",
          "Ein Becherglas mit Wasser auf einer Waage zeigt {M0} g. Ein Metallzylinder mit {A} cm² Grundfläche hängt aufrecht an einer Schnur an einem Stativ und wird in das Becherglas gesenkt; wenn ein Teil eingetaucht ist (ohne das Glas zu berühren), zeigt die Waage {M1} g (kein Wasser läuft über). Wie hoch ist der eingetauchte Teil h in cm? (Dichte von Wasser 1 g/cm³)")),
        steps: X((w) => [
          w("Su silindiri F<sub>k</sub> ile yukarı iter; silindir de suyu (dolayısıyla teraziyi) aynı büyüklükte kuvvetle aşağı iter. Terazideki artış {=M1-M0:0} g, F<sub>k</sub>'nın {=M1-M0:0} g'lık suyun ağırlığına eşit olduğunu gösterir.", "The water pushes the cylinder up with F<sub>b</sub>; the cylinder pushes the water (and so the balance) down with an equal force. The increase of {=M1-M0:0} g shows that F<sub>b</sub> equals the weight of {=M1-M0:0} g of water.", "Das Wasser drückt den Zylinder mit F<sub>A</sub> nach oben; der Zylinder drückt das Wasser (und damit die Waage) gleich stark nach unten. Die Zunahme um {=M1-M0:0} g zeigt, dass F<sub>A</sub> gleich der Gewichtskraft von {=M1-M0:0} g Wasser ist."),
          w("Batık hacim {=M1-M0:0} cm³ = A·h ⇒ h = {=M1-M0:0} / {A} = {=(M1-M0)/A:1} cm.", "Submerged volume {=M1-M0:0} cm³ = A·h ⇒ h = {=M1-M0:0} / {A} = {=(M1-M0)/A:1} cm.", "Eingetauchtes Volumen {=M1-M0:0} cm³ = A·h ⇒ h = {=M1-M0:0} / {A} = {=(M1-M0)/A:1} cm.")]),
      },
    ],
  });
})();
