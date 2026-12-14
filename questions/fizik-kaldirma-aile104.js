// FİZİK · kaldırma kuvveti (10. sınıf) — aile104 açık uçlu kalıpları (issue #166, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s²; cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile104.js) yeniden hesaplar.
//   orta: sac-tekne (sıvıdan yoğun malzemeden kap yüzer, topak batar)
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));
  const OLC = (V, max, a, b) => a + (b - a) * Math.min(1, V / max);

  // ---- şekil: sıvıda yüzen açık kap (yandan kesit; sıvı kabın dışında ve altında) ----
  // o: {kap: kapSivi türü, cls: sıvı sınıfı, W, Hp (kap px), oran (batık yükseklik / kap yüksekliği), ic (içteki su px),
  //     sap: kulp, yuk: "kisi" | "kutu" | undefined, not: [yazılar]}
  function yuzKapFig(f, o) {
    const s = f.svg(380, 176), X0 = 14, BY = 24, BW = 206, BH = 140, YB = BY + BH, lh = 92, Ys = YB - lh, cx = X0 + BW / 2, cls = o.cls || "liq";
    const W = o.W, Hp = o.Hp, yAlt = Ys + o.oran * Hp, yUst = yAlt - Hp, x1 = cx - W / 2, x2 = cx + W / 2, t = 3;
    const R = (x, y) => Math.round(x * 10) / 10 + " " + Math.round(y * 10) / 10;
    s.add(f.path(`M${R(X0, Ys)} L${R(x1, Ys)} L${R(x1, yAlt)} L${R(x2, yAlt)} L${R(x2, Ys)} L${R(X0 + BW, Ys)} L${R(X0 + BW, YB)} L${R(X0, YB)} Z`, cls),
      f.line(X0, Ys, x1, Ys, "liq-edge"), f.line(x2, Ys, X0 + BW, Ys, "liq-edge"));
    s.add(f.kapSivi(X0, BY, BW, BH, 0, { kind: o.kap }));
    if (o.ic) s.add(f.rect(x1 + t, yAlt - t - o.ic, W - 2 * t, o.ic, "liq"), f.line(x1 + t, yAlt - t - o.ic, x2 - t, yAlt - t - o.ic, "liq-edge"));
    s.add(f.polyline([[x1, yUst], [x1, yAlt], [x2, yAlt], [x2, yUst]], "ln thick"));
    if (o.sap) s.add(f.line(x1 - 12, yUst + 6, x1, yUst + 6, "ln thick"), f.line(x2, yUst + 6, x2 + 12, yUst + 6, "ln thick"));
    if (o.yuk === "kisi") s.add(f.kisi(cx, yAlt - t, 46, 1));
    if (o.yuk === "kutu") for (let i = 0; i < 3; i++) s.add(f.rect(x1 + 12 + i * 20, yAlt - t - 14, 16, 14, "obj"));
    o.not.forEach((n, i) => s.add(f.text(232, 34 + 20 * i, n, { a: "start", halo: true, size: 12 })));
    return s;
  }

  // ======================================================================================
  // ORTA · yazili-kaldirma-sac-tekne: sıvıdan yoğun malzemeden yapılmış kap yüzer; ezilip topak olunca batar.
  //   P1 yüzerken F_k = G_toplam, P2 batık yükseklik h = m / (d·A), P3 topağa etkiyen F_k = d·V_m·g.
  // ======================================================================================
  QB.add({
    id: "yazili-kaldirma-sac-tekne", subject: "fizik", topic: "kaldirma", grade: 10, level: 2,
    aile: "kaldirma-bicimle-yuzme", type: "yazili", outcome: "FİZ.9.3.5",
    parts: [
      { kind: "number", points: 2, unit: U("N"), answer: "(mk + my) * 10 / 1000", decimals: 2,
        partial: [{ points: 1, text: L3("Malzemenin kütlesini m = d · V ile bulur.", "Finds the mass of the material with m = d · V.", "Bestimmt die Masse des Materials mit m = d · V.") }],
        text: L3("Kap yüzerken sıvının ona uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 m/s²)", "While the vessel floats, how large is the buoyant force the liquid exerts on it, in N? (g = 10 m/s²)", "Wie groß ist der Auftrieb, den die Flüssigkeit auf das schwimmende Gefäß ausübt, in N? (g = 10 m/s²)"),
        solution: K5(
          ["Sacın hacmi V_m = (a² + 4 · a · H) · t = ({=a*a} + {=4*a*H}) cm² · {=t/10} cm = {Vm} cm³; kütlesi m = 7,8 g/cm³ · {Vm} cm³ = {mk} g. Kap yüzdüğü için F_k = G = {=mk/1000} kg · 10 m/s² = {=(mk+my)/100:2} N.",
            "Betonun kütlesi m = 2,4 g/cm³ · {Vm} cm³ = {mk} g = {=mk/1000} kg. Kano kürekçiyle birlikte yüzer: F_k = (m_kano + m_kişi) · g = ({=mk/1000} + {M}) kg · 10 m/s² = {=(mk+my)/100:2} N.",
            "Bakırın kütlesi m = 8,9 g/cm³ · {Vm} cm³ = {mk} g. İçindeki su da kabın yüküdür: F_k = (m_bakır + m_su) · g = {=(mk+my)/1000} kg · 10 m/s² = {=(mk+my)/100:2} N.",
            "Dökme demirin kütlesi m = 7,2 g/cm³ · {Vm} cm³ = {mk} g. Kazan boş yüzer: F_k = G = {=mk/1000} kg · 10 m/s² = {=(mk+my)/100:2} N.",
            "Çeliğin kütlesi m = 7,8 g/cm³ · {Vm} cm³ = {mk} g. Gemi yükle birlikte yüzer: F_k = (m_gemi + m_yük) · g = {=(mk+my)/1000} kg · 10 m/s² = {=(mk+my)/100:2} N."],
          ["Volume of the sheet V_m = (a² + 4 · a · H) · t = ({=a*a} + {=4*a*H}) cm² · {=t/10} cm = {Vm} cm³; mass m = 7.8 g/cm³ · {Vm} cm³ = {mk} g. The vessel floats, so F_b = G = {=mk/1000} kg · 10 m/s² = {=(mk+my)/100:2} N.",
            "Mass of the concrete m = 2.4 g/cm³ · {Vm} cm³ = {mk} g = {=mk/1000} kg. The canoe floats with the paddler: F_b = (m_canoe + m_person) · g = ({=mk/1000} + {M}) kg · 10 m/s² = {=(mk+my)/100:2} N.",
            "Mass of the copper m = 8.9 g/cm³ · {Vm} cm³ = {mk} g. The water inside is also a load: F_b = (m_copper + m_water) · g = {=(mk+my)/1000} kg · 10 m/s² = {=(mk+my)/100:2} N.",
            "Mass of the cast iron m = 7.2 g/cm³ · {Vm} cm³ = {mk} g. The cauldron floats empty: F_b = G = {=mk/1000} kg · 10 m/s² = {=(mk+my)/100:2} N.",
            "Mass of the steel m = 7.8 g/cm³ · {Vm} cm³ = {mk} g. The ship floats with its cargo: F_b = (m_ship + m_cargo) · g = {=(mk+my)/1000} kg · 10 m/s² = {=(mk+my)/100:2} N."],
          ["Volumen des Blechs V_m = (a² + 4 · a · H) · t = ({=a*a} + {=4*a*H}) cm² · {=t/10} cm = {Vm} cm³; Masse m = 7,8 g/cm³ · {Vm} cm³ = {mk} g. Das Gefäß schwimmt, also F_A = G = {=mk/1000} kg · 10 m/s² = {=(mk+my)/100:2} N.",
            "Masse des Betons m = 2,4 g/cm³ · {Vm} cm³ = {mk} g = {=mk/1000} kg. Das Kanu schwimmt mit dem Paddler: F_A = (m_Kanu + m_Person) · g = ({=mk/1000} + {M}) kg · 10 m/s² = {=(mk+my)/100:2} N.",
            "Masse des Kupfers m = 8,9 g/cm³ · {Vm} cm³ = {mk} g. Das Wasser im Topf ist ebenfalls Last: F_A = (m_Kupfer + m_Wasser) · g = {=(mk+my)/1000} kg · 10 m/s² = {=(mk+my)/100:2} N.",
            "Masse des Gusseisens m = 7,2 g/cm³ · {Vm} cm³ = {mk} g. Der Kessel schwimmt leer: F_A = G = {=mk/1000} kg · 10 m/s² = {=(mk+my)/100:2} N.",
            "Masse des Stahls m = 7,8 g/cm³ · {Vm} cm³ = {mk} g. Das Schiff schwimmt mit der Ladung: F_A = (m_Schiff + m_Ladung) · g = {=(mk+my)/1000} kg · 10 m/s² = {=(mk+my)/100:2} N."]) },
      { kind: "number", points: 3, unit: U("cm"), answer: "(mk + my) / (rs * A)", decimals: 2,
        partial: [{ points: 1, text: L3("Batık hacmi V_b = m_toplam / d_sıvı ile bulur.", "Finds the submerged volume with V_s = m_total / d_liquid.", "Bestimmt das eingetauchte Volumen mit V_e = m_gesamt / d_Fl.") },
          { points: 1, text: L3("Batık hacmi taban alanına bölerek yüksekliğe geçer.", "Divides the submerged volume by the base area to get the depth.", "Teilt das eingetauchte Volumen durch die Grundfläche, um die Tiefe zu erhalten.") }],
        text: L3("Kabın sıvı yüzeyinin altında kalan kısmının yüksekliği kaç cm'dir? (Kabın yan yüzleri düşeydir; et kalınlığının hacmini ihmal ediniz.)", "How deep, in cm, is the part of the vessel below the liquid surface? (The side walls are vertical; neglect the volume of the walls.)", "Wie tief, in cm, liegt der Teil des Gefäßes unter der Flüssigkeitsoberfläche? (Die Seitenwände sind senkrecht; das Wandvolumen wird vernachlässigt.)"),
        solution: L3("Kaldırma kuvveti = ağırlık: d_sıvı · A · h = m_toplam. h = {=mk+my} g / ({rs} g/cm³ · {A} cm²) = {=(mk+my)/(rs*A):2} cm.",
          "Buoyancy = weight: d_liquid · A · h = m_total. h = {=mk+my} g / ({rs} g/cm³ · {A} cm²) = {=(mk+my)/(rs*A):2} cm.",
          "Auftrieb = Gewicht: d_Fl · A · h = m_gesamt. h = {=mk+my} g / ({rs} g/cm³ · {A} cm²) = {=(mk+my)/(rs*A):2} cm.") },
      { kind: "number", points: 2, unit: U("N"), answer: "rs * Vm * 10 / 1000", decimals: 2,
        text: L3("Kap boşaltılıp ezilerek içi boşluksuz tek bir topak hâline getirilir ve aynı sıvıya bırakılırsa topağa etkiyen kaldırma kuvveti kaç N olur?", "The vessel is emptied, crushed into a single solid lump without cavities and put into the same liquid. How large is the buoyant force on the lump, in N?", "Das Gefäß wird geleert, zu einem einzigen hohlraumfreien Klumpen zusammengedrückt und in dieselbe Flüssigkeit gelegt. Wie groß ist der Auftrieb auf den Klumpen, in N?"),
        solution: L3("Topağın hacmi yalnız malzemenin hacmidir ({Vm} cm³); malzeme sıvıdan yoğun olduğundan topak batar ve tamamen sıvının içindedir. F_k = d · V · g = {=rs*1000:0} kg/m³ · {=Vm/1000000:6} m³ · 10 m/s² = {=rs*Vm/100:2} N.",
          "The lump's volume is only the material's volume ({Vm} cm³); the material is denser than the liquid, so the lump sinks and is completely submerged. F_b = d · V · g = {=rs*1000:0} kg/m³ · {=Vm/1000000:6} m³ · 10 m/s² = {=rs*Vm/100:2} N.",
          "Das Volumen des Klumpens ist nur das Materialvolumen ({Vm} cm³); das Material ist dichter als die Flüssigkeit, der Klumpen sinkt und ist ganz eingetaucht. F_A = d · V · g = {=rs*1000:0} kg/m³ · {=Vm/1000000:6} m³ · 10 m/s² = {=rs*Vm/100:2} N.") },
      { kind: "text", points: 2,
        text: L3("Aynı malzeme kap biçimindeyken yüzüyor, topak biçimindeyken batıyor. Bunun nedenini kaldırma kuvveti ve ağırlığı karşılaştırarak açıklayınız.", "The same material floats as a vessel but sinks as a lump. Explain why by comparing the buoyant force with the weight.", "Dasselbe Material schwimmt als Gefäß, sinkt aber als Klumpen. Erklären Sie dies, indem Sie Auftrieb und Gewicht vergleichen."),
        model: L3("Ağırlık iki durumda aynıdır. Kap biçiminde içindeki hava ile birlikte çok büyük bir sıvı hacminin yerini değiştirebilir; kaldırma kuvveti ağırlığa eşit olana kadar batar ve yüzer (ortalama özkütlesi sıvınınkinden küçüktür). Topakta yer değiştiren hacim yalnız malzemenin hacmidir; en büyük kaldırma kuvveti ağırlıktan küçük kalır, cisim batar.",
          "The weight is the same in both cases. As a vessel it can displace a large volume of liquid together with the air inside; it sinks until the buoyant force equals the weight and then floats (its average density is less than the liquid's). The lump displaces only the material's own volume; the largest possible buoyant force stays below the weight, so it sinks.",
          "Das Gewicht ist in beiden Fällen gleich. Als Gefäß kann es zusammen mit der Luft darin ein großes Flüssigkeitsvolumen verdrängen; es sinkt, bis der Auftrieb gleich dem Gewicht ist, und schwimmt (mittlere Dichte kleiner als die der Flüssigkeit). Der Klumpen verdrängt nur sein Materialvolumen; der größtmögliche Auftrieb bleibt kleiner als das Gewicht, er sinkt."),
        rubric: [
          { points: 1, text: L3("Ağırlığın değişmediğini, değişenin yer değiştiren sıvı hacmi olduğunu belirtir.", "States that the weight is unchanged and the displaced volume is what changes.", "Gibt an, dass das Gewicht gleich bleibt und sich das verdrängte Volumen ändert.") },
          { points: 1, text: L3("Kapta F_k = G sağlanabildiğini, topakta F_k < G olduğunu (ya da ortalama özkütle karşılaştırmasını) yazar.", "Writes that F_b = G can be reached for the vessel but F_b < G for the lump (or compares average densities).", "Schreibt, dass beim Gefäß F_A = G erreicht wird, beim Klumpen aber F_A < G gilt (oder vergleicht mittlere Dichten).") },
        ] },
    ],
    scenarios: [
      { // k1 çelik sac kutu tekne, boş, havuz suyu; malzeme hacmi sac alanı × kalınlıktan
        vars: { a: { values: [20, 25, 30] }, H: { values: [8, 10, 12] }, t: { values: [0.5, 0.8, 1] }, Vm: "(a * a + 4 * a * H) * t / 10", mk: "7.8 * Vm", my: 0, A: "a * a", rs: 1 },
        where: ["mk / A <= H - 2"],
        figure: (v, f) => yuzKapFig(f, { kap: "havuz", W: OLC(v.a, 30, 70, 104), Hp: OLC(v.H, 12, 36, 52), oran: v.mk / v.A / v.H,
          not: [FC(f, "çelik sac", "steel sheet", "Stahlblech"), "a = " + f.$("a") + " cm", "H = " + f.$("H") + " cm", "t = " + f.$("t") + " mm", "d_{çelik} = " + f.n(7.8) + " g/cm³", "d_{su} = " + f.n(1) + " g/cm³"] }),
        text: X((w) => w("Bir teknoloji dersinde, kalınlığı {t} mm olan çelik sacdan (özkütlesi 7,8 g/cm³) kare tabanlı, üstü açık bir kutu tekne yapılıyor. Tabanın kenarı a = {a} cm, yan yüzlerin yüksekliği H = {H} cm'dir. Boş tekne havuzdaki suda (özkütlesi 1 g/cm³) dik olarak yüzüyor.",
          "In a technology lesson, an open box boat with a square base is made from steel sheet (density 7.8 g/cm³) {t} mm thick. The base edge is a = {a} cm and the side walls are H = {H} cm high. The empty boat floats upright in the water of a pool (density 1 g/cm³).",
          "Im Technikunterricht wird aus {t} mm dickem Stahlblech (Dichte 7,8 g/cm³) ein oben offenes Kastenboot mit quadratischer Grundfläche gebaut. Die Grundkante ist a = {a} cm, die Seitenwände sind H = {H} cm hoch. Das leere Boot schwimmt aufrecht im Wasser eines Beckens (Dichte 1 g/cm³).")),
      },
      { // k2 beton kano + kürekçi, göl suyu; dikdörtgen prizma yaklaşımı
        vars: { VL: { values: [30, 35, 40] }, Vm: "1000 * VL", mk: "2.4 * Vm", M: { values: [60, 70, 80] }, my: "1000 * M", L: { values: [400, 450, 500] }, b: { values: [60, 70] }, A: "L * b", rs: 1 },
        figure: (v, f) => yuzKapFig(f, { kap: "akvaryum", W: OLC(v.L, 500, 150, 186), Hp: 30, oran: (v.mk + v.my) / v.A / 30, yuk: "kisi",
          not: [FC(f, "yükseklik: 30 cm", "height: 30 cm", "Höhe: 30 cm"), FC(f, "beton: ", "concrete: ", "Beton: ") + f.$("VL") + " L", "d_{beton} = " + f.n(2.4) + " g/cm³", f.$("L") + " cm × " + f.$("b") + " cm", FC(f, "kürekçi: ", "paddler: ", "Paddler: ") + f.$("M") + " kg", "d_{su} = " + f.n(1) + " g/cm³"] }),
        text: X((w) => w("Bir üniversite takımı beton kano yarışması için kano yapıyor. Kanoda {VL} L beton (özkütlesi 2,4 g/cm³) kullanılmıştır. Kanoyu taban boyutları {L} cm × {b} cm, yan yüzleri 30 cm yüksekliğinde dikdörtgen prizma biçimli açık bir kap gibi düşününüz. İçinde {M} kg kütleli bir kürekçi varken kano gölde (su özkütlesi 1 g/cm³) yüzüyor.",
          "A university team builds a canoe for a concrete canoe race. {VL} L of concrete (density 2.4 g/cm³) is used. Treat the canoe as an open rectangular box with a base of {L} cm × {b} cm and side walls 30 cm high. With a paddler of mass {M} kg in it, the canoe floats on a lake (water density 1 g/cm³).",
          "Ein Hochschulteam baut ein Kanu für ein Betonkanu-Rennen. Dafür werden {VL} L Beton (Dichte 2,4 g/cm³) verwendet. Betrachten Sie das Kanu als offenen Quader mit {L} cm × {b} cm Grundfläche und 30 cm hohen Seitenwänden. Mit einem Paddler der Masse {M} kg darin schwimmt das Kanu auf einem See (Wasserdichte 1 g/cm³).")),
      },
      { // k3 bakır tencere içinde su, lavabo; silindir (π = 3)
        vars: { Vm: { values: [60, 80, 100] }, mk: "8.9 * Vm", my: { values: [200, 300, 400] }, r: { values: [8, 9, 10] }, A: "3 * r * r", rs: 1 },
        where: ["(mk + my) / A <= 10"],
        figure: (v, f) => yuzKapFig(f, { kap: "lavabo", W: OLC(v.r, 10, 70, 88), Hp: 48, oran: (v.mk + v.my) / v.A / 12, ic: 48 * v.my / v.A / 12, sap: true,
          not: ["r = " + f.$("r") + " cm", FC(f, "yükseklik: 12 cm", "height: 12 cm", "Höhe: 12 cm"), FC(f, "bakır: ", "copper: ", "Kupfer: ") + f.$("Vm") + " cm³", "d_{bakır} = " + f.n(8.9) + " g/cm³", FC(f, "içteki su: ", "water inside: ", "Wasser innen: ") + f.$("my") + " g", "d_{su} = " + f.n(1) + " g/cm³"] }),
        text: X((w) => w("Taban yarıçapı r = {r} cm, yüksekliği 12 cm olan silindir biçimli bakır bir tencerenin yapımında {Vm} cm³ bakır (özkütlesi 8,9 g/cm³) kullanılmıştır. İçine {my} g su konan tencere, su dolu lavaboda dik olarak yüzüyor; içeriye dışarıdan su girmiyor. (π = 3 alınız; su özkütlesi 1 g/cm³.)",
          "A cylindrical copper pot with base radius r = {r} cm and height 12 cm is made of {Vm} cm³ of copper (density 8.9 g/cm³). With {my} g of water inside, the pot floats upright in a sink full of water; no water enters from outside. (Take π = 3; water density 1 g/cm³.)",
          "Ein zylindrischer Kupfertopf mit Bodenradius r = {r} cm und 12 cm Höhe besteht aus {Vm} cm³ Kupfer (Dichte 8,9 g/cm³). Mit {my} g Wasser darin schwimmt der Topf aufrecht in einem mit Wasser gefüllten Spülbecken; von außen dringt kein Wasser ein. (π = 3; Wasserdichte 1 g/cm³.)")),
      },
      { // k4 dökme demir kazan, boş, tuz gölü (d = 1,2)
        vars: { Vm: { values: [300, 400, 500] }, mk: "7.2 * Vm", my: 0, r: { values: [12, 14, 15] }, A: "3 * r * r", rs: 1.2 },
        figure: (v, f) => yuzKapFig(f, { kap: "havuz", cls: "liq2", W: OLC(v.r, 15, 92, 112), Hp: 50, oran: v.mk / (1.2 * v.A) / 20, sap: true,
          not: ["r = " + f.$("r") + " cm", FC(f, "yükseklik: 20 cm", "height: 20 cm", "Höhe: 20 cm"), FC(f, "demir: ", "iron: ", "Eisen: ") + f.$("Vm") + " cm³", "d_{demir} = " + f.n(7.2) + " g/cm³", "d_{sıvı} = " + f.n(1.2) + " g/cm³"] }),
        text: X((w) => w("Döküm demirden (özkütlesi 7,2 g/cm³) yapılmış, taban yarıçapı r = {r} cm ve yüksekliği 20 cm olan silindir biçimli bir kazanın gövdesinde {Vm} cm³ demir vardır. Boş kazan, özkütlesi 1,2 g/cm³ olan bir tuz gölünün suyuna bırakıldığında dik olarak yüzüyor. (π = 3 alınız.)",
          "A cylindrical cauldron made of cast iron (density 7.2 g/cm³), with base radius r = {r} cm and height 20 cm, contains {Vm} cm³ of iron. Placed empty in the water of a salt lake of density 1.2 g/cm³, it floats upright. (Take π = 3.)",
          "Ein zylindrischer Kessel aus Gusseisen (Dichte 7,2 g/cm³) mit Bodenradius r = {r} cm und 20 cm Höhe enthält {Vm} cm³ Eisen. Leer ins Wasser eines Salzsees mit der Dichte 1,2 g/cm³ gesetzt, schwimmt er aufrecht. (π = 3.)")),
      },
      { // k5 çelik model yük gemisi + kargo, akvaryum
        vars: { Vm: { values: [50, 60, 80] }, mk: "7.8 * Vm", my: { values: [100, 150, 200] }, L: { values: [30, 36, 40] }, A: "L * 10", rs: 1 },
        figure: (v, f) => yuzKapFig(f, { kap: "akvaryum", W: OLC(v.L, 40, 120, 150), Hp: 36, oran: (v.mk + v.my) / v.A / 6, yuk: "kutu",
          not: ["L = " + f.$("L") + " cm", FC(f, "yükseklik: 6 cm", "height: 6 cm", "Höhe: 6 cm"), FC(f, "çelik: ", "steel: ", "Stahl: ") + f.$("Vm") + " cm³", "d_{çelik} = " + f.n(7.8) + " g/cm³", FC(f, "genişlik: 10 cm", "width: 10 cm", "Breite: 10 cm"), FC(f, "yük: ", "cargo: ", "Ladung: ") + f.$("my") + " g", "d_{su} = " + f.n(1) + " g/cm³"] }),
        text: X((w) => w("Bir müzedeki maket yük gemisinin gövdesi, {Vm} cm³ çelikten (özkütlesi 7,8 g/cm³) yapılmış; boyu L = {L} cm, genişliği 10 cm, yan yüzleri 6 cm yüksekliğinde dikdörtgen prizma biçimli açık bir teknedir. Teknenin içine toplam {my} g kütleli yük kutuları konan maket, akvaryumdaki suda (özkütlesi 1 g/cm³) yüzüyor.",
          "The hull of a model cargo ship in a museum is made of {Vm} cm³ of steel (density 7.8 g/cm³); it is an open rectangular box L = {L} cm long, 10 cm wide, with side walls 6 cm high. With cargo boxes of total mass {my} g placed inside the hull, the model floats in the water of an aquarium (density 1 g/cm³).",
          "Der Rumpf eines Frachtschiffmodells in einem Museum besteht aus {Vm} cm³ Stahl (Dichte 7,8 g/cm³); er ist ein offener Quader, L = {L} cm lang, 10 cm breit, mit 6 cm hohen Seitenwänden. Mit Frachtkisten von insgesamt {my} g im Rumpf schwimmt das Modell im Wasser eines Aquariums (Dichte 1 g/cm³).")),
      },
    ],
  });

  // ---- şekil: sıvının dibinde duran cisim + yatay çekme kuvveti (+ düşey halat) ----
  // o: {kap, cls, lh (sıvı px), kind, w, h (cisim px), Flbl (yatay kuvvet etiketi), Tlbl (düşey halat etiketi), not: [yazılar]}
  function dipFig(f, o) {
    const s = f.svg(400, 190), X0 = 14, BY = 30, BW = 200, BH = 140, YB = BY + BH, cx = 90;
    s.add(f.kapSivi(X0, BY, BW, BH, o.lh, { kind: o.kap, cls: o.cls || "liq" }));
    s.add(f.cisimSekli(cx, YB - o.h / 2, o.w, o.h, o.kind));
    const xa = cx + o.w / 2 + 2, ya = YB - o.h / 2;
    s.add(f.arrow(xa, ya, xa + 56, ya, "acc"), f.text(xa + 46, ya - 12, o.Flbl, { halo: true, size: 12 }));
    if (o.Tlbl) s.add(f.line(cx, YB - o.h, cx, 8), f.arrow(cx, YB - o.h - 6, cx, YB - o.h - 40, "acc"), f.text(cx + 8, YB - o.h - 30, o.Tlbl, { a: "start", halo: true, size: 12 }));
    o.not.forEach((n, i) => s.add(f.text(230, 44 + 20 * i, n, { a: "start", halo: true, size: 12 })));
    return s;
  }

  // ======================================================================================
  // ORTA · yazili-kaldirma-dipte-surukleme: sıvının dibindeki cisim; F_k, zeminin tepkisi N = G − F_k (− T),
  //   sürtünmeyi yenen yatay kuvvet F = k · N (k2 ters: ölçülen F'den k).
  // ======================================================================================
  QB.add({
    id: "yazili-kaldirma-dipte-surukleme", subject: "fizik", topic: "kaldirma", grade: 10, level: 2,
    aile: "kaldirma-dipte-surukleme", type: "yazili", outcome: "FİZ.9.3.5",
    parts: [
      { kind: "number", points: 2, unit: U("N"), answer: "Fk", decimals: 2,
        text: L3("Sıvının cisme uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 m/s²)", "How large is the buoyant force the liquid exerts on the body, in N? (g = 10 m/s²)", "Wie groß ist der Auftrieb, den die Flüssigkeit auf den Körper ausübt, in N? (g = 10 m/s²)"),
        solution: K5(
          ["Cisim tamamen suyun içinde: F_k = d_su · V · g = 1000 kg/m³ · {=V/1000:3} m³ · 10 m/s² = {Fk} N.",
            "Taş tamamen tuzlu suyun içinde: F_k = d · V · g = 1200 kg/m³ · {=V/1000000:6} m³ · 10 m/s² = {Fk} N.",
            "Ağırlık bloğu tamamen suyun içinde: F_k = 1000 kg/m³ · {=V/1000000:6} m³ · 10 m/s² = {Fk} N.",
            "Bloğun yalnız su içindeki kısmı kaldırma kuvveti alır: V_batık = 30 cm · 40 cm · {hs} cm = {=1200*hs} cm³. F_k = 1000 kg/m³ · {=1200*hs/1000000:3} m³ · 10 m/s² = {Fk} N.",
            "Çapa tamamen suyun içinde: F_k = 1000 kg/m³ · {=V/1000:3} m³ · 10 m/s² = {Fk} N."],
          ["The body is completely under water: F_b = d_water · V · g = 1000 kg/m³ · {=V/1000:3} m³ · 10 m/s² = {Fk} N.",
            "The stone is completely in the salt water: F_b = d · V · g = 1200 kg/m³ · {=V/1000000:6} m³ · 10 m/s² = {Fk} N.",
            "The weight block is completely under water: F_b = 1000 kg/m³ · {=V/1000000:6} m³ · 10 m/s² = {Fk} N.",
            "Only the part of the block under water is buoyed: V_sub = 30 cm · 40 cm · {hs} cm = {=1200*hs} cm³. F_b = 1000 kg/m³ · {=1200*hs/1000000:3} m³ · 10 m/s² = {Fk} N.",
            "The anchor is completely under water: F_b = 1000 kg/m³ · {=V/1000:3} m³ · 10 m/s² = {Fk} N."],
          ["Der Körper ist ganz unter Wasser: F_A = d_W · V · g = 1000 kg/m³ · {=V/1000:3} m³ · 10 m/s² = {Fk} N.",
            "Der Stein ist ganz im Salzwasser: F_A = d · V · g = 1200 kg/m³ · {=V/1000000:6} m³ · 10 m/s² = {Fk} N.",
            "Der Gewichtsblock ist ganz unter Wasser: F_A = 1000 kg/m³ · {=V/1000000:6} m³ · 10 m/s² = {Fk} N.",
            "Nur der Teil des Blocks unter Wasser erfährt Auftrieb: V_eing = 30 cm · 40 cm · {hs} cm = {=1200*hs} cm³. F_A = 1000 kg/m³ · {=1200*hs/1000000:3} m³ · 10 m/s² = {Fk} N.",
            "Der Anker ist ganz unter Wasser: F_A = 1000 kg/m³ · {=V/1000:3} m³ · 10 m/s² = {Fk} N."]) },
      { kind: "number", points: 2, unit: U("N"), answer: "Nt", decimals: 2,
        partial: [{ points: 1, text: L3("Cismin ağırlığını G = m · g ile doğru bulur.", "Finds the weight correctly with G = m · g.", "Bestimmt das Gewicht richtig mit G = m · g.") }],
        text: L3("Zeminin cisme uyguladığı tepki kuvveti kaç N'dur?", "How large is the normal force the bottom exerts on the body, in N?", "Wie groß ist die Normalkraft, die der Boden auf den Körper ausübt, in N?"),
        solution: L3("G = m · g = {G} N. Düşeyde denge: N + F_k{if:kurgu == 5| + T|} = G ⇒ N = {G} − {Fk}{if:kurgu == 5| − {T}|} = {Nt} N.",
          "G = m · g = {G} N. Vertical equilibrium: N + F_b{if:kurgu == 5| + T|} = G ⇒ N = {G} − {Fk}{if:kurgu == 5| − {T}|} = {Nt} N.",
          "G = m · g = {G} N. Gleichgewicht in der Senkrechten: N + F_A{if:kurgu == 5| + T|} = G ⇒ N = {G} − {Fk}{if:kurgu == 5| − {T}|} = {Nt} N.") },
      { kind: "number", points: 2, unit: U("N"), answer: "F", decimals: 2,
        text: L3("{if:kurgu == 3|Duran cismi harekete geçirebilecek en küçük yatay kuvvet|Cismi sabit hızla sürüklemek için gereken yatay kuvvet} kaç N'dur?", "{if:kurgu == 3|What is the smallest horizontal force that can start the resting body moving|What horizontal force is needed to drag the body at constant speed}, in N?", "{if:kurgu == 3|Wie groß ist die kleinste waagerechte Kraft, die den ruhenden Körper in Bewegung setzen kann|Welche waagerechte Kraft ist nötig, um den Körper mit konstanter Geschwindigkeit zu ziehen}, in N?"),
        solution: L3("{if:kurgu == 3|Statik sürtünme kuvvetinin en büyük değeri aşılmalı: F = k_s · N = {k} · {Nt} = {F} N.|Sabit hızda yatayda net kuvvet sıfır: F = f_s = k · N = {k} · {Nt} = {F} N.}",
          "{if:kurgu == 3|The maximum static friction must be overcome: F = k_s · N = {k} · {Nt} = {F} N.|At constant speed the net horizontal force is zero: F = f = k · N = {k} · {Nt} = {F} N.}",
          "{if:kurgu == 3|Die maximale Haftreibung muss überwunden werden: F = k_H · N = {k} · {Nt} = {F} N.|Bei konstanter Geschwindigkeit ist die waagerechte Gesamtkraft null: F = F_R = k · N = {k} · {Nt} = {F} N.}") },
      { kind: "text", points: 2,
        text: L3("Sıvı tamamen boşaltılsaydı ve diğer her şey aynı kalsaydı, cismi aynı biçimde hareket ettirmek için gereken yatay kuvvet nasıl değişirdi? Gerekçenizi yazınız.", "If the liquid were drained completely and everything else stayed the same, how would the horizontal force needed to move the body in the same way change? Give your reason.", "Wenn die Flüssigkeit ganz abgelassen würde und alles andere gleich bliebe, wie würde sich die waagerechte Kraft ändern, die nötig ist, um den Körper auf dieselbe Weise zu bewegen? Begründen Sie."),
        model: L3("Kuvvet artar. Sıvı yokken kaldırma kuvveti olmaz, zeminin tepki kuvveti F_k kadar büyür (N = G{if:kurgu == 5| − T|}). Sürtünme kuvveti tepki kuvvetiyle orantılı (f = k · N) olduğundan gereken yatay kuvvet de k · F_k kadar artar.",
          "The force increases. Without liquid there is no buoyant force, so the normal force grows by F_b (N = G{if:kurgu == 5| − T|}). Friction is proportional to the normal force (f = k · N), so the required horizontal force grows by k · F_b.",
          "Die Kraft nimmt zu. Ohne Flüssigkeit gibt es keinen Auftrieb, die Normalkraft wächst um F_A (N = G{if:kurgu == 5| − T|}). Die Reibung ist proportional zur Normalkraft (F_R = k · N), also wächst die nötige waagerechte Kraft um k · F_A."),
        rubric: [
          { points: 1, text: L3("Kuvvetin arttığını belirtir.", "States that the force increases.", "Gibt an, dass die Kraft zunimmt.") },
          { points: 1, text: L3("Kaldırma kuvveti kalkınca tepki kuvvetinin, dolayısıyla sürtünmenin arttığını gerekçe gösterir.", "Reasons that without buoyancy the normal force, and hence friction, increases.", "Begründet, dass ohne Auftrieb die Normalkraft und damit die Reibung zunimmt.") },
        ] },
    ],
    scenarios: [
      { // k1 su altı robotu göl dibinde beton bloğu sabit hızla sürüklüyor
        vars: { V: { values: [20, 25, 30] }, k: { values: [0.4, 0.5] }, G: "24 * V", Fk: "10 * V", Nt: "G - Fk", F: "k * Nt" },
        figure: (v, f) => dipFig(f, { kap: "havuz", lh: 120, kind: "blok", w: OLC(v.V, 30, 40, 54), h: OLC(v.V, 30, 26, 34), Flbl: "F",
          not: [FC(f, "beton blok", "concrete block", "Betonblock"), "V = " + f.$("V") + " L", "d_{beton} = " + f.n(2.4) + " g/cm³", "k = " + f.$("k"), "d_{su} = " + f.n(1) + " g/cm³"] }),
        text: X((w) => w("Bir baraj gölünün dibinde hacmi {V} L olan beton bir blok (özkütlesi 2,4 g/cm³) duruyor. Bir su altı robotu bloğu, göl tabanı üzerinde yatay ve sabit hızla sürüklüyor. Blok ile taban arasındaki kinetik sürtünme katsayısı k = {k} olarak ölçülmüştür; suyun özkütlesi 1 g/cm³'tür.",
          "A concrete block (density 2.4 g/cm³) of volume {V} L lies on the bottom of a reservoir. An underwater robot drags the block horizontally along the bottom at constant speed. The coefficient of kinetic friction between block and bottom is k = {k}; the density of water is 1 g/cm³.",
          "Auf dem Grund eines Stausees liegt ein Betonblock (Dichte 2,4 g/cm³) mit {V} L Volumen. Ein Unterwasserroboter zieht den Block waagerecht mit konstanter Geschwindigkeit über den Grund. Die Gleitreibungszahl zwischen Block und Grund ist k = {k}; die Dichte von Wasser beträgt 1 g/cm³.")),
      },
      { // k2 ters: akvaryumdaki taş ölçülen kuvvetle sabit hızla itiliyor → sürtünme katsayısı
        vars: { V: { values: [200, 300, 400] }, kk: { values: [0.3, 0.35, 0.4] }, G: "2.5 * V / 100", Fk: "1.2 * V / 100", Nt: "G - Fk", Fo: "kk * Nt", F: "Fo / Nt" },
        where: ["abs(Fo * 100 - round(Fo * 100)) < 0.000001"],
        parts: [{}, {}, { unit: U(""), text: L3("Taş ile akvaryum tabanı arasındaki kinetik sürtünme katsayısı kaçtır?", "What is the coefficient of kinetic friction between the stone and the bottom of the aquarium?", "Wie groß ist die Gleitreibungszahl zwischen dem Stein und dem Aquariumboden?"),
          solution: L3("Sabit hızda yatay kuvvet sürtünmeye eşittir: f = {Fo} N. k = f / N = {Fo} / {Nt} = {F}.", "At constant speed the horizontal force equals friction: f = {Fo} N. k = f / N = {Fo} / {Nt} = {F}.", "Bei konstanter Geschwindigkeit ist die waagerechte Kraft gleich der Reibung: F_R = {Fo} N. k = F_R / N = {Fo} / {Nt} = {F}.") }, {}],
        figure: (v, f) => dipFig(f, { kap: "akvaryum", lh: 104, kind: "tas", w: OLC(v.V, 400, 30, 42), h: OLC(v.V, 400, 20, 28), Flbl: "F = " + f.$("Fo") + " N",
          not: [FC(f, "taş", "stone", "Stein"), "V = " + f.$("V") + " cm³", "d_{taş} = " + f.n(2.5) + " g/cm³", "d_{sıvı} = " + f.n(1.2) + " g/cm³"] }),
        text: X((w) => w("Tuzlu su (özkütlesi 1,2 g/cm³) bulunan bir deney akvaryumunun tabanında, hacmi {V} cm³ ve özkütlesi 2,5 g/cm³ olan bir taş var. Bakım yapan öğrenci taşı ince bir çubukla {Fo} N'luk yatay kuvvetle iterek taban üzerinde sabit hızla kaydırıyor.",
          "On the bottom of a test aquarium containing salt water (density 1.2 g/cm³) there is a stone of volume {V} cm³ and density 2.5 g/cm³. A student doing maintenance pushes the stone with a thin rod with a horizontal force of {Fo} N, sliding it along the bottom at constant speed.",
          "Auf dem Boden eines Versuchsaquariums mit Salzwasser (Dichte 1,2 g/cm³) liegt ein Stein mit {V} cm³ Volumen und der Dichte 2,5 g/cm³. Eine Schülerin schiebt ihn mit einem dünnen Stab mit einer waagerechten Kraft von {Fo} N mit konstanter Geschwindigkeit über den Boden.")),
      },
      { // k3 havuz dibindeki demir ağırlık: harekete geçirmek için (statik sürtünme)
        vars: { V: { values: [500, 1000, 1500] }, k: { values: [0.5, 0.6] }, G: "7.8 * V / 100", Fk: "V / 100", Nt: "G - Fk", F: "k * Nt" },
        figure: (v, f) => dipFig(f, { kap: "havuz", lh: 116, kind: "silindir", w: OLC(v.V, 1500, 24, 36), h: OLC(v.V, 1500, 18, 26), Flbl: "F",
          not: [FC(f, "demir ağırlık", "iron weight", "Eisengewicht"), "V = " + f.$("V") + " cm³", "d_{demir} = " + f.n(7.8) + " g/cm³", "k_s = " + f.$("k"), "d_{su} = " + f.n(1) + " g/cm³"] }),
        text: X((w) => w("Yüzme havuzunda kulvar ipini sabitlemek için kullanılan, hacmi {V} cm³ olan demir bir ağırlık (özkütlesi 7,8 g/cm³) havuzun dibinde hareketsiz duruyor. Ağırlık ile havuz tabanı arasındaki statik sürtünme katsayısı k_s = {k} olarak ölçülmüştür. Bir cankurtaran ağırlığı yerinden oynatmak için ona yatay bir kuvvet uygulayacak. (d_su = 1 g/cm³)",
          "An iron weight (density 7.8 g/cm³) of volume {V} cm³, used to anchor a lane rope, rests on the bottom of a swimming pool. The coefficient of static friction between weight and pool floor is k_s = {k}. A lifeguard will apply a horizontal force to shift it. (d_water = 1 g/cm³)",
          "Ein Eisengewicht (Dichte 7,8 g/cm³) mit {V} cm³ Volumen, das eine Bahnleine hält, liegt ruhig auf dem Boden eines Schwimmbeckens. Die Haftreibungszahl zwischen Gewicht und Beckenboden ist k_H = {k}. Ein Rettungsschwimmer will es mit einer waagerechten Kraft verschieben. (d_W = 1 g/cm³)")),
      },
      { // k4 sığ derede kısmen batık beton blok, sabit hızla halatla çekiliyor
        vars: { hs: { values: [20, 30, 40] }, k: { values: [0.4, 0.5] }, G: "1440", Fk: "12 * hs", Nt: "G - Fk", F: "k * Nt" },
        figure: (v, f) => dipFig(f, { kap: "dere", lh: 80 * v.hs / 50, kind: "blok", w: 64, h: 80, Flbl: "F",
          not: [FC(f, "beton blok", "concrete block", "Betonblock"), "30 cm × 40 cm × 50 cm", "d_{beton} = " + f.n(2.4) + " g/cm³", FC(f, "su derinliği: ", "water depth: ", "Wassertiefe: ") + f.$("hs") + " cm", "k = " + f.$("k"), "d_{su} = " + f.n(1) + " g/cm³"] }),
        text: X((w) => w("Taban boyutları 30 cm × 40 cm, yüksekliği 50 cm olan beton bir blok (özkütlesi 2,4 g/cm³) sığ bir derenin yatağında, 40 cm × 30 cm'lik yüzü üzerinde dik duruyor. Derenin suyu {hs} cm derinliğinde olduğundan bloğun üst kısmı sudan dışarıdadır. İşçiler bloğu dere yatağı boyunca yatay bir halatla sabit hızla çekiyor; kinetik sürtünme katsayısı k = {k} olarak ölçülmüştür. (d_su = 1 g/cm³)",
          "A concrete block (density 2.4 g/cm³) with a 30 cm × 40 cm base and a height of 50 cm stands upright on its 40 cm × 30 cm face in the bed of a shallow stream. The water is {hs} cm deep, so the top of the block sticks out of the water. Workers pull it along the bed with a horizontal rope at constant speed; the coefficient of kinetic friction is k = {k}. (d_water = 1 g/cm³)",
          "Ein Betonblock (Dichte 2,4 g/cm³) mit 30 cm × 40 cm Grundfläche und 50 cm Höhe steht aufrecht auf seiner 40 cm × 30 cm großen Fläche im Bett eines flachen Bachs. Das Wasser ist {hs} cm tief, der obere Teil des Blocks ragt also heraus. Arbeiter ziehen ihn mit einem waagerechten Seil mit konstanter Geschwindigkeit; die Gleitreibungszahl ist k = {k}. (d_W = 1 g/cm³)")),
      },
      { // k5 vinç halatı yukarı çekerken (T) çapa yatayda sürükleniyor
        vars: { V: { values: [10, 15, 20] }, T: { values: [200, 300, 400] }, k: 0.3, G: "78 * V", Fk: "10 * V", Nt: "G - Fk - T", F: "k * Nt" },
        figure: (v, f) => dipFig(f, { kap: "havuz", lh: 112, kind: "tas", w: OLC(v.V, 20, 34, 46), h: OLC(v.V, 20, 22, 30), Flbl: "F", Tlbl: "T = " + f.$("T") + " N",
          not: [FC(f, "demir çapa", "iron anchor", "Eisenanker"), "V = " + f.$("V") + " L", "d_{demir} = " + f.n(7.8) + " g/cm³", "k = " + f.n(0.3), "d_{su} = " + f.n(1) + " g/cm³"] }),
        text: X((w) => w("Bir göl tabanına gömülmemiş, hacmi {V} L olan demir bir çapa (özkütlesi 7,8 g/cm³) taban üzerinde duruyor. Bir teknedeki vinç, çapaya bağlı düşey halatla onu T = {T} N'luk kuvvetle yukarı çekiyor ama çapa tabandan kalkmıyor. Bu sırada bir dalgıç çapayı taban boyunca yatay bir kuvvetle sabit hızla sürüklüyor; kinetik sürtünme katsayısı 0,3'tür. (d_su = 1 g/cm³)",
          "An iron anchor (density 7.8 g/cm³) of volume {V} L lies on the bottom of a lake, not buried. A winch on a boat pulls it upward with a vertical rope with a force of T = {T} N, but the anchor does not leave the bottom. Meanwhile a diver drags it along the bottom with a horizontal force at constant speed; the coefficient of kinetic friction is 0.3. (d_water = 1 g/cm³)",
          "Ein Eisenanker (Dichte 7,8 g/cm³) mit {V} L Volumen liegt unvergraben auf einem Seegrund. Eine Winde auf einem Boot zieht ihn mit einem senkrechten Seil mit T = {T} N nach oben, doch er hebt nicht ab. Gleichzeitig zieht ein Taucher ihn mit einer waagerechten Kraft mit konstanter Geschwindigkeit über den Grund; die Gleitreibungszahl ist 0,3. (d_W = 1 g/cm³)")),
      },
    ],
  });

  // ---- şekil: sıvıya giren / sıvıdan çıkan cisim (düşey kesit, ölçekli) ----
  // o: {kap, cls, Ys (yüzey y), YB (taban y), kind, r (cisim yarı boyu px), cy (cisim merkezi y), iskele, hayalet (y), dims: [[y1, y2, yazı]], not}
  function dalmaFig(f, o) {
    const s = f.svg(400, 210), X0 = o.kx ?? 14, BW = o.kw ?? 200, cx = 104, top = o.ktop ?? Math.min(o.Ys - 24, 14), dx = o.dimX ?? cx + o.r + 16;
    s.add(f.kapSivi(X0, top, BW, o.YB - top, o.YB - o.Ys, { kind: o.kap, cls: o.cls || "liq" }));
    if (o.iskele) s.add(f.rect(X0 + 2, o.cy + o.r, cx - o.r - X0 - 2, 8, "obj"));
    if (o.hayalet) s.add(f.cisimSekli(cx, o.hayalet, 2 * o.r, 2 * o.r, o.kind, { cls: "ghost" }));
    s.add(f.cisimSekli(cx, o.cy, 2 * o.r, 2 * o.r, o.kind));
    o.dims.forEach(([y1, y2, t, x, sol]) => s.add(f.dimV(x ?? dx, y1, y2, t, sol)));
    o.not.forEach((n, i) => s.add(f.text(232, 40 + 20 * i, n, { a: "start", halo: true, size: 12 })));
    return s;
  }

  // ======================================================================================
  // ZOR · yazili-kaldirma-dalma-yukselme: sıvıya giren/sıvıda bırakılan cismin hareketi (sürtünme yok).
  //   Adım 1: sıvı içindeki ivme (F_net = |F_k − G|, a = F_net / m); adım 2: sabit ivmeli hareket (v² = 2·a·x, x = v·t/2).
  // ======================================================================================
  QB.add({
    id: "yazili-kaldirma-dalma-yukselme", subject: "fizik", topic: "kaldirma", grade: 10, level: 3,
    aile: "kaldirma-sivida-ivmeli-hareket", type: "yazili", outcome: "FİZ.9.3.5",
    parts: [
      { kind: "number", points: 2, unit: U("m/s"), answer: "v", decimals: 2,
        text: L3("{if:kurgu == 2|Topun su yüzeyine ulaştığı andaki|{if:kurgu == 5|Taşın göl tabanına çarptığı andaki|Cismin sıvıya girdiği andaki}} sürati kaç m/s'dir?",
          "What is the speed of {if:kurgu == 2|the ball when it reaches the water surface|{if:kurgu == 5|the stone when it hits the lake bed|the body when it enters the liquid}}, in m/s?",
          "Wie groß ist die Geschwindigkeit {if:kurgu == 2|des Balls beim Erreichen der Wasseroberfläche|{if:kurgu == 5|des Steins beim Aufprall auf den Seegrund|des Körpers beim Eintauchen in die Flüssigkeit}}, in m/s?"),
        solution: K5(
          ["Havada serbest düşme: v² = 2 · g · h = 2 · 10 · {h} ⇒ v = {=v:2} m/s.",
            "Önce ivme (2. madde): a = {=a:2} m/s² yukarı. Sabit ivmeyle {D} m yol: v² = 2 · a · D = 2 · {=a:2} · {D} ⇒ v = {=v:2} m/s.",
            "Havada serbest düşme: v² = 2 · g · h = 2 · 10 · {h} ⇒ v = {=v:2} m/s.",
            "Havada serbest düşme: v² = 2 · g · h = 2 · 10 · {h} ⇒ v = {=v:2} m/s.",
            "Önce ivme (2. madde): a = {=a:2} m/s² aşağı. Durgun başlayıp {D} m yol: v² = 2 · a · D = 2 · {=a:2} · {D} ⇒ v = {=v:2} m/s."],
          ["Free fall in air: v² = 2 · g · h = 2 · 10 · {h} ⇒ v = {=v:2} m/s.",
            "First the acceleration (part 2): a = {=a:2} m/s² upward. Over {D} m with constant acceleration: v² = 2 · a · D = 2 · {=a:2} · {D} ⇒ v = {=v:2} m/s.",
            "Free fall in air: v² = 2 · g · h = 2 · 10 · {h} ⇒ v = {=v:2} m/s.",
            "Free fall in air: v² = 2 · g · h = 2 · 10 · {h} ⇒ v = {=v:2} m/s.",
            "First the acceleration (part 2): a = {=a:2} m/s² downward. Starting from rest over {D} m: v² = 2 · a · D = 2 · {=a:2} · {D} ⇒ v = {=v:2} m/s."],
          ["Freier Fall in Luft: v² = 2 · g · h = 2 · 10 · {h} ⇒ v = {=v:2} m/s.",
            "Zuerst die Beschleunigung (Teil 2): a = {=a:2} m/s² nach oben. Über {D} m mit konstanter Beschleunigung: v² = 2 · a · D = 2 · {=a:2} · {D} ⇒ v = {=v:2} m/s.",
            "Freier Fall in Luft: v² = 2 · g · h = 2 · 10 · {h} ⇒ v = {=v:2} m/s.",
            "Freier Fall in Luft: v² = 2 · g · h = 2 · 10 · {h} ⇒ v = {=v:2} m/s.",
            "Zuerst die Beschleunigung (Teil 2): a = {=a:2} m/s² nach unten. Aus der Ruhe über {D} m: v² = 2 · a · D = 2 · {=a:2} · {D} ⇒ v = {=v:2} m/s."]) },
      { kind: "number", points: 3, unit: U("m/s²"), answer: "a", decimals: 2,
        partial: [{ points: 1, text: L3("Sıvı içinde cisme etkiyen net kuvveti F_k ile G'nin farkı olarak yazar.", "Writes the net force in the liquid as the difference of F_b and G.", "Schreibt die Gesamtkraft in der Flüssigkeit als Differenz von F_A und G.") }],
        text: L3("Cismin sıvının içindeki ivmesinin büyüklüğü kaç m/s²'dir?", "What is the magnitude of the body's acceleration inside the liquid, in m/s²?", "Wie groß ist der Betrag der Beschleunigung des Körpers in der Flüssigkeit, in m/s²?"),
        solution: L3("{if:kurgu == 4|Dalış sırasında cisim sabit ivmeyle yavaşlayıp durur: v² = 2 · a · d ⇒ a = {=v:2}² / (2 · {d}) = {=a:2} m/s².|Cismin hacmi V ise F_k = d_sıvı · V · g ve G = d_cisim · V · g. Net kuvvet, büyük olandan küçük olan çıkarılarak F_net = (d_büyük − d_küçük) · V · g; m = d_cisim · V ile a = (d_büyük − d_küçük) / d_cisim · g = ({=max(ds,dc)} − {=min(ds,dc)}) / {dc} · 10 = {=a:2} m/s² ({if:kurgu == 5|aşağı|yukarı}).}",
          "{if:kurgu == 4|During the dive the body slows down with constant deceleration and stops: v² = 2 · a · d ⇒ a = {=v:2}² / (2 · {d}) = {=a:2} m/s².|If the body's volume is V, F_b = d_liquid · V · g and G = d_body · V · g. Net force, larger minus smaller: F_net = (d_larger − d_smaller) · V · g; with m = d_body · V, a = (d_larger − d_smaller) / d_body · g = ({=max(ds,dc)} − {=min(ds,dc)}) / {dc} · 10 = {=a:2} m/s² ({if:kurgu == 5|downward|upward}).}",
          "{if:kurgu == 4|Beim Eintauchen bremst der Körper gleichmäßig ab bis zum Stillstand: v² = 2 · a · d ⇒ a = {=v:2}² / (2 · {d}) = {=a:2} m/s².|Hat der Körper das Volumen V, gilt F_A = d_Fl · V · g und G = d_K · V · g. Gesamtkraft, größere minus kleinere: F_ges = (d_größer − d_kleiner) · V · g; mit m = d_K · V folgt a = (d_größer − d_kleiner) / d_K · g = ({=max(ds,dc)} − {=min(ds,dc)}) / {dc} · 10 = {=a:2} m/s² ({if:kurgu == 5|nach unten|nach oben}).}") },
      { kind: "number", points: 3, unit: U("m"), answer: "x", decimals: 2,
        text: L3("Cisim sıvıda en fazla kaç m derine iner?", "What is the greatest depth, in m, that the body reaches in the liquid?", "Wie tief, in m, taucht der Körper höchstens in die Flüssigkeit ein?"),
        solution: L3("Cisim yüzeye v ile girer, yukarı yönlü a ivmesiyle yavaşlar: x = v² / (2 · a) = {=v:2}² / (2 · {=a:2}) = {=x:2} m.", "The body enters with v and slows with the upward acceleration a: x = v² / (2 · a) = {=v:2}² / (2 · {=a:2}) = {=x:2} m.", "Der Körper taucht mit v ein und wird mit der nach oben gerichteten Beschleunigung a gebremst: x = v² / (2 · a) = {=v:2}² / (2 · {=a:2}) = {=x:2} m.") },
      { kind: "text", points: 2,
        text: L3("Bu hesapta sıvının harekete karşı direnci (sürtünme etkisi) ihmal edildi. Gerçek bir deneyde 3. maddede bulduğunuz değer nasıl çıkar? Gerekçenizi yazınız.", "This calculation neglected the liquid's resistance to motion (drag). In a real experiment, how would the value of part 3 come out? Give your reason.", "Bei dieser Rechnung wurde der Widerstand der Flüssigkeit gegen die Bewegung vernachlässigt. Wie fiele der Wert aus Teil 3 in einem echten Versuch aus? Begründen Sie."),
        model: L3("{if:kurgu == 5|Süre daha uzun çıkar.|{if:kurgu == 4|Ölçülen derinlik direnç yüzünden kısalır; bu ölçümle hesaplanan özkütle gerçek değerden küçük çıkar.|Değer hesaplanandan küçük çıkar.}} Sıvının direnci her zaman harekete zıt yöndedir; {if:kurgu == 5|aşağı yönlü net kuvveti ve ivmeyi azaltır.|cismin hızını kaldırma ve ağırlığın yanında ayrıca azaltır.}",
          "{if:kurgu == 5|The time comes out longer.|{if:kurgu == 4|Drag shortens the measured depth; the density calculated from it comes out smaller than the true value.|The value comes out smaller than calculated.}} The liquid's resistance always opposes the motion; {if:kurgu == 5|it reduces the downward net force and the acceleration.|it reduces the body's speed in addition to buoyancy and weight.}",
          "{if:kurgu == 5|Die Zeit fällt länger aus.|{if:kurgu == 4|Der Widerstand verkürzt die gemessene Tiefe; die daraus berechnete Dichte fällt kleiner aus als der wahre Wert.|Der Wert fällt kleiner aus als berechnet.}} Der Widerstand der Flüssigkeit wirkt immer der Bewegung entgegen; {if:kurgu == 5|er verringert die nach unten gerichtete Gesamtkraft und die Beschleunigung.|er verringert die Geschwindigkeit zusätzlich zu Auftrieb und Gewicht.}"),
        rubric: [
          { points: 1, text: L3("Sonucun yönünü (küçük/büyük, kısa/uzun) doğru belirtir.", "States the direction of the change (smaller/larger, shorter/longer) correctly.", "Gibt die Richtung der Änderung (kleiner/größer, kürzer/länger) richtig an.") },
          { points: 1, text: L3("Direncin harekete zıt yönde olduğunu gerekçe olarak yazar.", "Gives as reason that drag opposes the motion.", "Begründet, dass der Widerstand der Bewegung entgegenwirkt.") },
        ] },
    ],
    scenarios: [
      { // k1 tahta top iskeleden göle düşer: dalma derinliği
        vars: { h: { values: [0.8, 1.25, 1.8] }, dc: 0.6, ds: 1, v: "sqrt(20 * h)", a: "(ds - dc) / dc * 10", x: "v * v / (2 * a)" },
        figure: (v, f) => { const Ys = 84, r = 9; return dalmaFig(f, { kap: "dere", Ys, YB: 200, kind: "top", r, cy: Ys - 30 * v.h - r, iskele: true, dims: [[Ys - 30 * v.h, Ys, "h = " + f.$("h") + " m"]],
          not: [FC(f, "tahta top", "wooden ball", "Holzkugel"), "d_{top} = " + f.n(0.6) + " g/cm³", "d_{su} = " + f.n(1) + " g/cm³", "g = 10 m/s²"] }); },
        text: X((w) => w("Özkütlesi 0,6 g/cm³ olan tahta bir top, bir göl iskelesinin kenarından, alt ucu su yüzeyinin {h} m üstündeyken serbest bırakılıyor ve göle düşüyor. Suyun özkütlesi 1 g/cm³'tür. Hava direncini ve suyun sürtünme etkisini ihmal ediniz; top suya girince tamamen batmış kabul edilecek. (g = 10 m/s²)",
          "A wooden ball of density 0.6 g/cm³ is released from the edge of a lake pier with its lower end {h} m above the water surface and falls into the lake. The density of water is 1 g/cm³. Neglect air resistance and the water's drag; once in the water the ball is taken as fully submerged. (g = 10 m/s²)",
          "Eine Holzkugel der Dichte 0,6 g/cm³ wird vom Rand eines Seestegs losgelassen, während ihr unteres Ende {h} m über der Wasseroberfläche ist, und fällt in den See. Die Dichte von Wasser beträgt 1 g/cm³. Luftwiderstand und Wasserreibung werden vernachlässigt; im Wasser gilt die Kugel als ganz eingetaucht. (g = 10 m/s²)")),
      },
      { // k2 havuz dibinden bırakılan top yükselir, sudan fırlar: çıkış yüksekliği
        vars: { D: { values: [0.6, 0.9, 1.2] }, dc: 0.4, ds: 1, a: "(ds - dc) / dc * 10", v: "sqrt(2 * a * D)", x: "v * v / 20" },
        parts: [{}, {}, { text: L3("Top sudan çıktıktan sonra su yüzeyinden en fazla kaç m yükseğe çıkar?", "After leaving the water, how high above the surface, in m, does the ball rise at most?", "Wie hoch, in m, steigt der Ball nach dem Verlassen des Wassers höchstens über die Oberfläche?"),
          solution: L3("Sudan çıktıktan sonra yalnız ağırlık etkir (ivme g, aşağı): x = v² / (2 · g) = {=v:2}² / 20 = {=x:2} m.", "Out of the water only the weight acts (acceleration g, downward): x = v² / (2 · g) = {=v:2}² / 20 = {=x:2} m.", "Außerhalb des Wassers wirkt nur das Gewicht (Beschleunigung g, nach unten): x = v² / (2 · g) = {=v:2}² / 20 = {=x:2} m.") }, {}],
        figure: (v, f) => { const Ys = 96, r = 8, yb = Ys + 80 * v.D; return dalmaFig(f, { kap: "havuz", Ys, YB: yb, kind: "top", r, cy: yb - r, dims: [[Ys, yb, "D = " + f.$("D") + " m"]],
          not: [FC(f, "plastik top", "plastic ball", "Plastikball"), "d_{top} = " + f.n(0.4) + " g/cm³", "d_{su} = " + f.n(1) + " g/cm³", "g = 10 m/s²"] }); },
        text: X((w) => w("Ortalama özkütlesi 0,4 g/cm³ olan plastik bir top, bir yüzme havuzunda su yüzeyinin {D} m altında, havuz tabanında tutuluyor ve durgun hâlden serbest bırakılıyor. Top yükselip sudan fırlıyor. Suyun özkütlesi 1 g/cm³'tür; suyun ve havanın sürtünme etkisini ihmal ediniz, topun boyutunu da önemsiz sayınız. (g = 10 m/s²)",
          "A plastic ball of average density 0.4 g/cm³ is held on the floor of a swimming pool {D} m below the water surface and released from rest. The ball rises and shoots out of the water. The density of water is 1 g/cm³; neglect drag in water and air and the size of the ball. (g = 10 m/s²)",
          "Ein Plastikball mit der mittleren Dichte 0,4 g/cm³ wird am Boden eines Schwimmbeckens {D} m unter der Wasseroberfläche festgehalten und aus der Ruhe losgelassen. Er steigt auf und schießt aus dem Wasser. Die Dichte von Wasser beträgt 1 g/cm³; Reibung in Wasser und Luft sowie die Größe des Balls werden vernachlässigt. (g = 10 m/s²)")),
      },
      { // k3 mantar tıpa kovadaki suya düşer: dalma derinliği cm
        vars: { h: { values: [0.2, 0.45, 0.8] }, dc: 0.25, ds: 1, v: "sqrt(20 * h)", a: "(ds - dc) / dc * 10", x: "100 * v * v / (2 * a)" },
        parts: [{}, {}, { unit: U("cm"), text: L3("Tıpa suda en fazla kaç cm derine iner?", "What is the greatest depth, in cm, that the cork reaches in the water?", "Wie tief, in cm, taucht der Korken höchstens ins Wasser ein?"),
          solution: L3("Tıpa yüzeye v ile girer, yukarı yönlü a ivmesiyle yavaşlar: x = v² / (2 · a) = {=v:2}² / (2 · {=a:2}) = {=x/100:4} m = {=x:2} cm.", "The cork enters with v and slows with the upward acceleration a: x = v² / (2 · a) = {=v:2}² / (2 · {=a:2}) = {=x/100:4} m = {=x:2} cm.", "Der Korken taucht mit v ein und wird mit der nach oben gerichteten Beschleunigung a gebremst: x = v² / (2 · a) = {=v:2}² / (2 · {=a:2}) = {=x/100:4} m = {=x:2} cm.") }, {}],
        figure: (v, f) => { const Ys = 124, r = 6; return dalmaFig(f, { kap: "varil", kx: 68, kw: 72, ktop: 88, dimX: 156, Ys, YB: 196, kind: "mantar", r, cy: Ys - 120 * v.h - r, dims: [[Ys - 120 * v.h, Ys, "h = " + f.$("h") + " m"], [Ys, 196, "60 cm"], [88, 196, "90 cm", 56, true]],
          not: [FC(f, "mantar tıpa", "cork stopper", "Korken"), "d_{mantar} = " + f.n(0.25) + " g/cm³", "d_{su} = " + f.n(1) + " g/cm³", "g = 10 m/s²"] }); },
        text: X((w) => w("Bahçede, 90 cm yüksekliğindeki bir varilde 60 cm derinliğinde su vardır. Varilin tam üstünden mantar bir tıpa (özkütlesi 0,25 g/cm³) düşürülüyor. Tıpa, alt yüzü su yüzeyinin {h} m üstündeyken durgun hâlden düşmeye başlıyor. Suyun özkütlesi 1 g/cm³'tür; hava ve su direncini ihmal ediniz, tıpa suya girince tamamen batmış kabul edilecek. (g = 10 m/s²)",
          "In a garden, a barrel 90 cm high holds water 60 cm deep. A cork stopper (density 0.25 g/cm³) is dropped right above the barrel. The cork starts from rest with its lower face {h} m above the water surface. The density of water is 1 g/cm³; neglect air and water resistance, and take the cork as fully submerged once in the water. (g = 10 m/s²)",
          "In einem Garten steht eine 90 cm hohe Tonne mit 60 cm tiefem Wasser. Genau über der Tonne fällt ein Korken (Dichte 0,25 g/cm³). Er startet aus der Ruhe, während seine Unterseite {h} m über der Wasseroberfläche ist. Die Dichte von Wasser beträgt 1 g/cm³; Luft- und Wasserwiderstand werden vernachlässigt, im Wasser gilt der Korken als ganz eingetaucht. (g = 10 m/s²)")),
      },
      { // k4 ters: tuzlu suya düşen takozun ölçülen dalma derinliğinden özkütle
        vars: { h: { values: [0.45, 0.8, 1.25] }, dc0: { values: [0.75, 0.8, 0.9] }, dc: "dc0", ds: 1.2, d: "h * dc0 / (ds - dc0)", v: "sqrt(20 * h)", a: "v * v / (2 * d)", x: "ds * 10 / (a + 10)" },
        where: ["abs(d * 100 - round(d * 100)) < 0.000001"],
        parts: [{}, {}, { unit: U("g/cm³"), text: L3("Takozun özkütlesi kaç g/cm³'tür?", "What is the density of the block, in g/cm³?", "Wie groß ist die Dichte des Klotzes, in g/cm³?"),
          solution: L3("Su içinde net kuvvet yukarı: F_k − G = m · a ⇒ d_sıvı · V · g − d · V · g = d · V · a ⇒ d = d_sıvı · g / (g + a) = {ds} · 10 / (10 + {=a:2}) = {=x:2} g/cm³.", "In the liquid the net force is upward: F_b − G = m · a ⇒ d_liquid · V · g − d · V · g = d · V · a ⇒ d = d_liquid · g / (g + a) = {ds} · 10 / (10 + {=a:2}) = {=x:2} g/cm³.", "In der Flüssigkeit zeigt die Gesamtkraft nach oben: F_A − G = m · a ⇒ d_Fl · V · g − d · V · g = d · V · a ⇒ d = d_Fl · g / (g + a) = {ds} · 10 / (10 + {=a:2}) = {=x:2} g/cm³.") }, {}],
        figure: (v, f) => { const Ys = 52, r = 7, k = 32; return dalmaFig(f, { kap: "havuz", Ys, YB: 200, kind: "tahta", r, cy: Ys - k * v.h - r, hayalet: Ys + k * v.d - r, dims: [[Ys - k * v.h, Ys, "h = " + f.$("h") + " m"], [Ys, Ys + k * v.d, "d = " + f.$("d") + " m"]],
          not: [FC(f, "tahta takoz", "wooden block", "Holzklotz"), "d_{sıvı} = " + f.n(1.2) + " g/cm³", "g = 10 m/s²"] }); },
        text: X((w) => w("Bir deney havuzu özkütlesi 1,2 g/cm³ olan tuzlu suyla doludur. Özkütlesi bilinmeyen küçük bir tahta takoz, alt yüzü su yüzeyinin {h} m üstündeyken serbest bırakılıyor. Su altı kamerasıyla takozun en fazla d = {d} m derine indiği ölçülüyor. Hava ve su direncini ihmal ediniz; takoz suya girince tamamen batmış kabul edilecek. (g = 10 m/s²)",
          "A test pool is filled with salt water of density 1.2 g/cm³. A small wooden block of unknown density is released with its lower face {h} m above the surface. An underwater camera shows that the block goes down to a greatest depth of d = {d} m. Neglect air and water resistance; once in the water the block is taken as fully submerged. (g = 10 m/s²)",
          "Ein Versuchsbecken ist mit Salzwasser der Dichte 1,2 g/cm³ gefüllt. Ein kleiner Holzklotz unbekannter Dichte wird losgelassen, während seine Unterseite {h} m über der Oberfläche ist. Eine Unterwasserkamera zeigt, dass er höchstens d = {d} m tief taucht. Luft- und Wasserwiderstand werden vernachlässigt; im Wasser gilt der Klotz als ganz eingetaucht. (g = 10 m/s²)")),
      },
      { // k5 yüzeyden bırakılan taş göl tabanına iner: çarpma sürati ve süre
        vars: { D: { values: [3, 4.8, 12] }, dc: 2.5, ds: 1, a: "(dc - ds) / dc * 10", v: "sqrt(2 * a * D)", x: "v / a" },
        parts: [{}, {}, { unit: U("s"), text: L3("Taş yüzeyden tabana kaç saniyede ulaşır?", "How many seconds does the stone take to reach the bed from the surface?", "Wie viele Sekunden braucht der Stein von der Oberfläche bis zum Grund?"),
          solution: L3("Durgun başlayan sabit ivmeli harekette v = a · t ⇒ t = v / a = {=v:2} / {=a:2} = {=x:2} s.", "For uniformly accelerated motion from rest, v = a · t ⇒ t = v / a = {=v:2} / {=a:2} = {=x:2} s.", "Bei gleichmäßig beschleunigter Bewegung aus der Ruhe gilt v = a · t ⇒ t = v / a = {=v:2} / {=a:2} = {=x:2} s.") }, {}],
        figure: (v, f) => { const Ys = 40, r = 7, yb = Ys + 12.5 * v.D; return dalmaFig(f, { kap: "dere", Ys, YB: yb, kind: "tas", r, cy: Ys + r, dims: [[Ys, yb, "D = " + f.$("D") + " m"]],
          not: [FC(f, "taş", "stone", "Stein"), "d_{taş} = " + f.n(2.5) + " g/cm³", "d_{su} = " + f.n(1) + " g/cm³", "g = 10 m/s²"] }); },
        text: X((w) => w("Bir dalgıç, derinliği {D} m olan sakin bir gölde, özkütlesi 2,5 g/cm³ olan küçük bir taşı su yüzeyinin hemen altında tutup durgun hâlden bırakıyor. Taş göl tabanına iniyor. Suyun özkütlesi 1 g/cm³'tür; suyun direncini ihmal ediniz. (g = 10 m/s²)",
          "In a calm lake {D} m deep, a diver holds a small stone of density 2.5 g/cm³ just below the water surface and releases it from rest. The stone sinks to the lake bed. The density of water is 1 g/cm³; neglect the water's resistance. (g = 10 m/s²)",
          "In einem ruhigen, {D} m tiefen See hält eine Taucherin einen kleinen Stein der Dichte 2,5 g/cm³ knapp unter der Wasseroberfläche und lässt ihn aus der Ruhe los. Der Stein sinkt zum Seegrund. Die Dichte von Wasser beträgt 1 g/cm³; der Wasserwiderstand wird vernachlässigt. (g = 10 m/s²)")),
      },
    ],
  });

  // ---- şekil: şamandıralı tıpa (taban deliği + boşaltma borusu) ya da şamandıralı vana (üstten besleme), 4 px/cm ----
  // o: {mod: "tipa" | "vana", cls, lh (sıvı cm), L, Hf (cm), wf (şamandıra px), wp (tıpa/vana px), not}
  function tipaFig(f, o) {
    const s = f.svg(400, 204), X0 = 40, W = 190, YB = 184, TOP = 20, k = 4, cx = 110;
    s.add(f.kapSivi(X0, TOP, W, YB - TOP, k * o.lh, { kind: "depo", cls: o.cls || "liq" }));
    const yF = YB - k * o.L, yU = yF - k * o.Hf;
    if (o.mod === "tipa") {
      s.add(f.line(cx - o.wp / 2 - 3, YB, cx - o.wp / 2 - 3, YB + 16, "ln thick"), f.line(cx + o.wp / 2 + 3, YB, cx + o.wp / 2 + 3, YB + 16, "ln thick"));
      s.add(f.rect(cx - o.wp / 2 - 2, YB - 6, o.wp + 4, 8, "obj"), f.line(cx, YB - 6, cx, yF));
      s.add(f.text(cx - o.wp / 2 - 8, YB - 10, FC(f, "tıpa", "plug", "Stopfen"), { a: "end", halo: true, size: 11 }));
    } else {
      const yv = 34;
      s.add(f.line(cx - 5, 4, cx - 5, yv + 5, "ln thick"), f.line(cx + 5, 4, cx + 5, yv + 5, "ln thick"));
      s.add(f.rect(cx - o.wp / 2, yv + 5, o.wp, 7, "obj"), f.line(cx, yv + 12, cx, yU));
      s.add(f.text(cx - o.wp / 2 - 6, yv + 9, FC(f, "vana", "valve", "Ventil"), { a: "end", halo: true, size: 11 }));
    }
    s.add(f.rect(cx - o.wf / 2, yU, o.wf, k * o.Hf, "obj"), f.text(cx + o.wf / 2 + 6, (yU + yF) / 2, FC(f, "şamandıra", "float", "Schwimmer"), { a: "start", halo: true }));
    s.add(f.dimV(cx + o.wf / 2 + 10, yF, YB, "L = " + f.n(o.L) + " cm"));
    o.not.forEach((n, i) => s.add(f.text(244, 30 + 19 * i, n, { a: "start", halo: true, size: 12 })));
    return s;
  }

  // ======================================================================================
  // ZOR · yazili-kaldirma-samandirali-tipa: şamandıra, taban deliğindeki tıpayı (ya da üstteki vanayı) bir çubukla açar/kapatır.
  //   Adım 1: tıpaya/vanaya etkiyen basınç kuvveti F_p = P · A (tıpanın altında sıvı yok: kaldırma kuvveti yok);
  //   adım 2: şamandıranın kaldırma kuvveti = G + F_p (eşik) → seviye / alan / kütle.
  // ======================================================================================
  QB.add({
    id: "yazili-kaldirma-samandirali-tipa", subject: "fizik", topic: "kaldirma", grade: 10, level: 3,
    aile: "kaldirma-samandirali-tipa", type: "yazili", outcome: "FİZ.9.3.6",
    parts: [
      { kind: "number", points: 3, unit: U("cm"), answer: "X", decimals: 2,
        partial: [{ points: 1, text: L3("Açılma (kapanma) anında şamandıranın kaldırma kuvvetini, ağırlık ile tıpaya (vanaya) etkiyen kuvvetin toplamına eşitler.", "At the moment of opening (closing) equates the float's buoyancy to the weight plus the force on the plug (valve).", "Setzt im Moment des Öffnens (Schließens) den Auftrieb des Schwimmers gleich Gewicht plus Kraft auf den Stopfen (das Ventil).") }],
        text: L3("Tıpa, kaptaki su yüksekliği kaç cm olduğunda açılır?", "At what water depth in the tank, in cm, does the plug open?", "Bei welcher Wassertiefe im Behälter, in cm, öffnet der Stopfen?"),
        solution: L3("Tıpanın altında su yok; su tıpayı yalnız yukarıdan iter: F_p = d · g · H · A_t. Açılma anında şamandıra için d · A_ş · (H − L) · g = m · g + d · g · H · A_t. Gram ve cm ile: {Af} · (H − {L}) = {m} + {Ap} · H ⇒ H = ({m} + {Af} · {L}) / ({Af} − {Ap}) = {=X:2} cm.",
          "There is no water below the plug; water pushes it only from above: F_p = d · g · H · A_p. When it opens, for the float d · A_f · (H − L) · g = m · g + d · g · H · A_p. In grams and cm: {Af} · (H − {L}) = {m} + {Ap} · H ⇒ H = ({m} + {Af} · {L}) / ({Af} − {Ap}) = {=X:2} cm.",
          "Unter dem Stopfen ist kein Wasser; es drückt nur von oben: F_p = d · g · H · A_St. Beim Öffnen gilt für den Schwimmer d · A_S · (H − L) · g = m · g + d · g · H · A_St. In Gramm und cm: {Af} · (H − {L}) = {m} + {Ap} · H ⇒ H = ({m} + {Af} · {L}) / ({Af} − {Ap}) = {=X:2} cm.") },
      { kind: "number", points: 2, unit: U("N"), answer: "Fp", decimals: 2,
        text: L3("O anda {if:kurgu == 3|borudaki suyun vanaya|sıvının tıpaya} uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)", "At that moment, how large is the force {if:kurgu == 3|the supply water exerts on the valve|the liquid exerts on the plug}, in N? (g = 10 m/s²)", "Wie groß ist in diesem Moment die Kraft, die {if:kurgu == 3|das Zulaufwasser auf das Ventil|die Flüssigkeit auf den Stopfen} ausübt, in N? (g = 10 m/s²)"),
        solution: L3("{if:kurgu == 3|Vanadaki basınç depo yüksekliğinden: P = d · g · h_d = 1000 · 10 · {hd} = {=10000*hd} Pa. F = P · A_v = {=10000*hd} Pa · {=Av/10000:5} m² = {=Fp:2} N.|F_p = d · g · H · A_t = {=rs*1000:0} kg/m³ · 10 m/s² · {=H/100:4} m · {=Ap/10000:4} m² = {=Fp:2} N.}",
          "{if:kurgu == 3|The pressure at the valve comes from the tank height: P = d · g · h_t = 1000 · 10 · {hd} = {=10000*hd} Pa. F = P · A_v = {=10000*hd} Pa · {=Av/10000:5} m² = {=Fp:2} N.|F_p = d · g · H · A_p = {=rs*1000:0} kg/m³ · 10 m/s² · {=H/100:4} m · {=Ap/10000:4} m² = {=Fp:2} N.}",
          "{if:kurgu == 3|Der Druck am Ventil kommt von der Tankhöhe: P = d · g · h_T = 1000 · 10 · {hd} = {=10000*hd} Pa. F = P · A_V = {=10000*hd} Pa · {=Av/10000:5} m² = {=Fp:2} N.|F_p = d · g · H · A_St = {=rs*1000:0} kg/m³ · 10 m/s² · {=H/100:4} m · {=Ap/10000:4} m² = {=Fp:2} N.}") },
      { kind: "number", points: 2, unit: U("N"), answer: "Fk", decimals: 2,
        text: L3("O anda şamandıraya etkiyen kaldırma kuvveti kaç N'dur?", "At that moment, how large is the buoyant force on the float, in N?", "Wie groß ist in diesem Moment der Auftrieb auf den Schwimmer, in N?"),
        solution: L3("Eşik anında şamandıra + çubuk + {if:kurgu == 3|vana|tıpa} dengede: F_k = G + F = {=G:2} N + {=Fp:2} N = {=Fk:2} N.", "At the threshold, float + rod + {if:kurgu == 3|valve|plug} are in equilibrium: F_b = G + F = {=G:2} N + {=Fp:2} N = {=Fk:2} N.", "An der Schwelle sind Schwimmer + Stange + {if:kurgu == 3|Ventil|Stopfen} im Gleichgewicht: F_A = G + F = {=G:2} N + {=Fp:2} N = {=Fk:2} N.") },
      { kind: "text", points: 2,
        text: L3("Kapta su yerine daha yoğun bir sıvı olsaydı ve düzenek aynı kalsaydı, {if:kurgu == 3|vana|tıpa} daha düşük bir sıvı seviyesinde mi yoksa daha yüksek bir seviyede mi {if:kurgu == 3|kapanırdı|açılırdı}? Gerekçenizi yazınız.", "If the tank held a denser liquid instead of water and the device were unchanged, would the {if:kurgu == 3|valve close|plug open} at a lower or a higher liquid level? Give your reason.", "Wäre statt Wasser eine dichtere Flüssigkeit im Behälter und bliebe die Vorrichtung gleich, würde {if:kurgu == 3|das Ventil|der Stopfen} bei niedrigerem oder höherem Flüssigkeitsstand {if:kurgu == 3|schließen|öffnen}? Begründen Sie."),
        model: L3("Daha düşük seviyede. Aynı batık hacim daha yoğun sıvıda daha büyük kaldırma kuvveti verir; {if:kurgu == 3|vananın yükü depodaki suyun basıncından gelir ve değişmez|tıpaya etkiyen basınç kuvveti de özkütleyle artar ama şamandıranın ağırlığı değişmez}. Ağırlığı (ve vana kuvvetini) dengelemek için gereken batık hacim azalır, eşik daha erken gelir.",
          "At a lower level. The same submerged volume gives a larger buoyant force in a denser liquid; {if:kurgu == 3|the load on the valve comes from the supply tank and does not change|the pressure force on the plug also grows with density, but the weight of the float does not}. Less submerged volume is needed to balance the weight (and the valve force), so the threshold is reached earlier.",
          "Bei niedrigerem Stand. Dasselbe eingetauchte Volumen liefert in einer dichteren Flüssigkeit mehr Auftrieb; {if:kurgu == 3|die Last am Ventil kommt vom Zulauftank und ändert sich nicht|die Druckkraft auf den Stopfen wächst ebenfalls mit der Dichte, das Gewicht des Schwimmers aber nicht}. Zum Ausgleich des Gewichts (und der Ventilkraft) ist weniger eingetauchtes Volumen nötig, die Schwelle wird früher erreicht."),
        rubric: [
          { points: 1, text: L3("Daha düşük seviyede olduğunu belirtir.", "States that it happens at a lower level.", "Gibt an, dass es bei niedrigerem Stand geschieht.") },
          { points: 1, text: L3("Kaldırma kuvvetinin özkütleyle arttığını, ağırlığın değişmediğini gerekçe gösterir.", "Reasons that buoyancy grows with density while the weight is unchanged.", "Begründet, dass der Auftrieb mit der Dichte wächst, das Gewicht aber gleich bleibt.") },
        ] },
    ],
    scenarios: [
      { // k1 sifon rezervuarı: doldurulurken tıpanın açıldığı su yüksekliği
        vars: { Af: { values: [60, 80, 100] }, Ap: { values: [20, 25] }, L: { values: [10, 12] }, m: { values: [100, 150, 200] }, rs: 1,
          X: "(m / rs + Af * L) / (Af - Ap)", H: "X", G: "m / 100", Fp: "rs * H * Ap / 100", Fk: "rs * Af * (H - L) / 100" },
        where: ["X - L <= 14.5"],
        figure: (v, f) => tipaFig(f, { mod: "tipa", lh: v.L + 4, L: v.L, Hf: 15, wf: OLC(v.Af, 100, 40, 60), wp: OLC(v.Ap, 25, 16, 20),
          not: [FC(f, "A_{ş} = ", "A_{f} = ", "A_{S} = ") + f.$("Af") + " cm²", FC(f, "h_{ş} = 15 cm", "h_{f} = 15 cm", "h_{S} = 15 cm"), FC(f, "A_{t} = ", "A_{p} = ", "A_{St} = ") + f.$("Ap") + " cm²", "m = " + f.$("m") + " g", "d_{su} = " + f.n(1) + " g/cm³"] }),
        text: X((w) => w("Bir tuvalet rezervuarının tabanındaki boşaltma deliği, kesit alanı A_t = {Ap} cm² olan hafif bir tıpayla kapalıdır; tıpanın altı boşaltma borusudur ve orada su yoktur. Tıpa, düşey ince bir çubukla taban alanı A_ş = {Af} cm², boyu 15 cm olan silindir biçimli bir şamandıraya bağlıdır; şamandıranın alt yüzü tabandan L = {L} cm yüksektedir. Şamandıra, çubuk ve tıpanın toplam kütlesi m = {m} g'dır. Rezervuar yavaş yavaş suyla (özkütlesi 1 g/cm³) dolduruluyor; çubuğun hacmini ihmal ediniz.",
          "The drain hole in the bottom of a toilet cistern is closed by a light plug of cross-section A_p = {Ap} cm²; below the plug is the drain pipe, with no water in it. A thin vertical rod connects the plug to a cylindrical float of base area A_f = {Af} cm² and height 15 cm; the float's lower face is L = {L} cm above the bottom. Float, rod and plug together have a mass of m = {m} g. The cistern slowly fills with water (density 1 g/cm³); neglect the rod's volume.",
          "Das Abflussloch im Boden eines Toilettenspülkastens ist mit einem leichten Stopfen der Querschnittsfläche A_St = {Ap} cm² verschlossen; darunter liegt das Abflussrohr ohne Wasser. Eine dünne senkrechte Stange verbindet den Stopfen mit einem zylindrischen Schwimmer der Grundfläche A_S = {Af} cm² und 15 cm Höhe; seine Unterseite ist L = {L} cm über dem Boden. Schwimmer, Stange und Stopfen haben zusammen die Masse m = {m} g. Der Kasten füllt sich langsam mit Wasser (Dichte 1 g/cm³); das Volumen der Stange wird vernachlässigt.")),
      },
      { // k2 ters: yağmur deposu belirli seviyede açılmalı → şamandıranın en küçük taban alanı
        vars: { H: { values: [30, 36, 40] }, L: { values: [15, 20] }, Ap: { values: [30, 40] }, m: { values: [200, 300] }, rs: 1,
          X: "(m + rs * H * Ap) / (rs * (H - L))", Af: "X", G: "m / 100", Fp: "rs * H * Ap / 100", Fk: "rs * X * (H - L) / 100" },
        where: ["H - L >= 10", "H - L <= 20"],
        parts: [{ unit: U("cm²"), text: L3("Tıpanın en geç bu seviyede açılması için şamandıranın taban alanı en az kaç cm² olmalıdır?", "What is the smallest base area of the float, in cm², for the plug to open at this level at the latest?", "Wie groß muss die Grundfläche des Schwimmers mindestens sein, in cm², damit der Stopfen spätestens bei diesem Stand öffnet?"),
          solution: L3("Tıpa H = {H} cm'de açılmalı. Bu anda tıpaya F_p = d · g · H · A_t etkir ve şamandıra H − L = {=H-L} cm batıktır. Eşik: d · A_ş · (H − L) = m + d · H · A_t (gram ve cm) ⇒ A_ş = ({m} + {H} · {Ap}) / {=H-L} = {=X:2} cm².", "The plug must open at H = {H} cm. Then F_p = d · g · H · A_p acts on the plug and the float is H − L = {=H-L} cm submerged. Threshold: d · A_f · (H − L) = m + d · H · A_p (grams and cm) ⇒ A_f = ({m} + {H} · {Ap}) / {=H-L} = {=X:2} cm².", "Der Stopfen soll bei H = {H} cm öffnen. Dann wirkt F_p = d · g · H · A_St, und der Schwimmer ist H − L = {=H-L} cm eingetaucht. Schwelle: d · A_S · (H − L) = m + d · H · A_St (Gramm und cm) ⇒ A_S = ({m} + {H} · {Ap}) / {=H-L} = {=X:2} cm².") }, {}, {}, {}],
        figure: (v, f) => tipaFig(f, { mod: "tipa", lh: v.H, L: v.L, Hf: 20, wf: 50, wp: OLC(v.Ap, 40, 18, 24),
          not: ["H = " + f.$("H") + " cm", FC(f, "h_{ş} = 20 cm", "h_{f} = 20 cm", "h_{S} = 20 cm"), FC(f, "A_{t} = ", "A_{p} = ", "A_{St} = ") + f.$("Ap") + " cm²", "m = " + f.$("m") + " g", "d_{su} = " + f.n(1) + " g/cm³"] }),
        text: X((w) => w("Bir bahçedeki yağmur suyu deposu taşmasın diye, su yüksekliği H = {H} cm olduğunda tabandaki tahliye deliğinin açılması isteniyor. Delik, kesit alanı A_t = {Ap} cm² olan bir tıpayla kapalı; altında su yok. Tıpa düşey bir çubukla boyu 20 cm olan silindir biçimli bir şamandıraya bağlı; şamandıranın alt yüzü tabandan L = {L} cm yüksekte. Şamandıra, çubuk ve tıpanın toplam kütlesi {m} g'dır. Suyun özkütlesi 1 g/cm³'tür; çubuğun hacmini ihmal ediniz.",
          "So that a garden rainwater tank does not overflow, the drain hole in its bottom should open when the water depth is H = {H} cm. The hole is closed by a plug of cross-section A_p = {Ap} cm², with no water below it. A vertical rod connects the plug to a cylindrical float 20 cm high, whose lower face is L = {L} cm above the bottom. Float, rod and plug have a total mass of {m} g. The density of water is 1 g/cm³; neglect the rod's volume.",
          "Damit eine Regenwassertonne im Garten nicht überläuft, soll sich das Ablaufloch im Boden bei einer Wassertiefe von H = {H} cm öffnen. Das Loch ist mit einem Stopfen der Querschnittsfläche A_St = {Ap} cm² verschlossen, darunter ist kein Wasser. Eine senkrechte Stange verbindet ihn mit einem 20 cm hohen zylindrischen Schwimmer, dessen Unterseite L = {L} cm über dem Boden liegt. Schwimmer, Stange und Stopfen haben zusammen {m} g. Die Dichte von Wasser beträgt 1 g/cm³; das Volumen der Stange wird vernachlässigt.")),
      },
      { // k3 hayvan suluğu: şamandıra yükselince besleme vanasını kapatır; vana kuvveti depo yüksekliğinden
        vars: { hd: { values: [2, 3, 4] }, Av: { values: [0.5, 0.8] }, Af: { values: [100, 150] }, L: { values: [15, 20] }, m: 100, rs: 1,
          G: "m / 100", Fp: "hd * Av", Fk: "G + Fp", X: "L + Fk * 100 / (rs * Af)", H: "X", Ap: 0 },
        where: ["X - L <= 10"],
        parts: [{ text: L3("Vana, suluktaki su yüksekliği kaç cm olduğunda kapanır?", "At what water depth in the trough, in cm, does the valve close?", "Bei welcher Wassertiefe im Trog, in cm, schließt das Ventil?"),
          solution: L3("Vanayı kapatmak için şamandıra, ağırlığı ile vanaya etkiyen su kuvvetini birlikte yenmeli (2. madde: F = {=Fp:2} N): F_k = G + F = {=Fk:2} N. Batık derinlik h_b = F_k / (d · g · A_ş) = {=Fk:2} N / (1000 · 10 · {=Af/10000:4} m²) = {=Fk*100/Af:2} cm. Su yüksekliği H = L + h_b = {L} + {=Fk*100/Af:2} = {=X:2} cm.", "To close the valve the float must overcome its weight plus the water force on the valve (part 2: F = {=Fp:2} N): F_b = G + F = {=Fk:2} N. Submerged depth h_s = F_b / (d · g · A_f) = {=Fk:2} N / (1000 · 10 · {=Af/10000:4} m²) = {=Fk*100/Af:2} cm. Water depth H = L + h_s = {L} + {=Fk*100/Af:2} = {=X:2} cm.", "Um das Ventil zu schließen, muss der Schwimmer sein Gewicht und die Wasserkraft am Ventil überwinden (Teil 2: F = {=Fp:2} N): F_A = G + F = {=Fk:2} N. Eintauchtiefe h_e = F_A / (d · g · A_S) = {=Fk:2} N / (1000 · 10 · {=Af/10000:4} m²) = {=Fk*100/Af:2} cm. Wassertiefe H = L + h_e = {L} + {=Fk*100/Af:2} = {=X:2} cm.") }, {}, {}, {}],
        figure: (v, f) => tipaFig(f, { mod: "vana", lh: v.L - 5, L: v.L, Hf: 10, wf: OLC(v.Af, 150, 46, 64), wp: 14,
          not: [FC(f, "depo: ", "tank: ", "Tank: ") + f.$("hd") + " m", "A_{v} = " + f.$("Av") + " cm²", FC(f, "A_{ş} = ", "A_{f} = ", "A_{S} = ") + f.$("Af") + " cm²", FC(f, "h_{ş} = 10 cm", "h_{f} = 10 cm", "h_{S} = 10 cm"), "m = " + f.n(100) + " g", "d_{su} = " + f.n(1) + " g/cm³"] }),
        text: X((w) => w("Bir çiftlikteki hayvan suluğu, su yüzeyi suluğun {hd} m yukarısında olan bir depodan borulu olarak besleniyor. Borunun ucundaki vananın ağız kesit alanı A_v = {Av} cm²'dir; vana, altındaki düşey çubukla taban alanı A_ş = {Af} cm², boyu 10 cm olan silindir biçimli bir şamandıraya bağlıdır ve şamandıra yukarı itildiğinde kapanır. Şamandıranın alt yüzü suluk tabanından L = {L} cm yüksektedir; şamandıra, çubuk ve vana kapağının toplam kütlesi 100 g'dır. Borudaki suyun hızını ve çubuğun hacmini ihmal ediniz. (d_su = 1 g/cm³)",
          "A livestock trough on a farm is fed by a pipe from a tank whose water surface is {hd} m above the trough. The valve at the pipe end has an opening area of A_v = {Av} cm²; a vertical rod below it connects the valve to a cylindrical float of base area A_f = {Af} cm² and height 10 cm, and the valve closes when the float is pushed up. The float's lower face is L = {L} cm above the trough floor; float, rod and valve flap have a total mass of 100 g. Neglect the speed of the water in the pipe and the rod's volume. (d_water = 1 g/cm³)",
          "Eine Viehtränke auf einem Hof wird über ein Rohr aus einem Tank gespeist, dessen Wasseroberfläche {hd} m über der Tränke liegt. Das Ventil am Rohrende hat eine Öffnungsfläche A_V = {Av} cm²; eine senkrechte Stange darunter verbindet es mit einem zylindrischen Schwimmer der Grundfläche A_S = {Af} cm² und 10 cm Höhe, und das Ventil schließt, wenn der Schwimmer hochgedrückt wird. Die Unterseite des Schwimmers liegt L = {L} cm über dem Trogboden; Schwimmer, Stange und Ventilklappe haben zusammen 100 g. Die Geschwindigkeit des Wassers im Rohr und das Volumen der Stange werden vernachlässigt. (d_W = 1 g/cm³)")),
      },
      { // k4 ayar: ölçülen açılma seviyesini yükseltmek için şamandıraya eklenecek kütle
        vars: { H1: { values: [18, 20, 22] }, dH: { values: [2, 3, 4] }, Af: { values: [60, 80] }, Ap: 20, L: 10, rs: 1,
          H: "H1 + dH", m0: "Af * (H1 - L) - H1 * Ap", X: "(Af - Ap) * dH", m: "m0 + X", G: "m / 100", Fp: "rs * H * Ap / 100", Fk: "rs * Af * (H - L) / 100" },
        where: ["H - L <= 15", "m0 >= 80"],
        parts: [{ unit: U("g"), text: L3("Şamandıraya kaç g kütle eklenmelidir?", "What mass, in g, must be added to the float?", "Welche Masse, in g, muss am Schwimmer ergänzt werden?"),
          solution: L3("Önce bilinmeyen kütle: H₁ = {H1} cm'de eşik ⇒ m = A_ş · (H₁ − L) − H₁ · A_t = {Af} · {=H1-L} − {H1} · 20 = {m0} g. Yeni eşik H₂ = {H} cm: m + Δm = A_ş · (H₂ − L) − H₂ · A_t ⇒ Δm = (A_ş − A_t) · (H₂ − H₁) = {=Af-Ap} · {dH} = {X} g.", "First the unknown mass: threshold at H₁ = {H1} cm ⇒ m = A_f · (H₁ − L) − H₁ · A_p = {Af} · {=H1-L} − {H1} · 20 = {m0} g. New threshold H₂ = {H} cm: m + Δm = A_f · (H₂ − L) − H₂ · A_p ⇒ Δm = (A_f − A_p) · (H₂ − H₁) = {=Af-Ap} · {dH} = {X} g.", "Zuerst die unbekannte Masse: Schwelle bei H₁ = {H1} cm ⇒ m = A_S · (H₁ − L) − H₁ · A_St = {Af} · {=H1-L} − {H1} · 20 = {m0} g. Neue Schwelle H₂ = {H} cm: m + Δm = A_S · (H₂ − L) − H₂ · A_St ⇒ Δm = (A_S − A_St) · (H₂ − H₁) = {=Af-Ap} · {dH} = {X} g.") },
          { text: L3("Ayardan sonra tıpa açılırken suyun tıpaya uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)", "After the adjustment, how large is the force the water exerts on the plug as it opens, in N? (g = 10 m/s²)", "Wie groß ist nach der Einstellung beim Öffnen die Kraft des Wassers auf den Stopfen, in N? (g = 10 m/s²)") },
          { text: L3("Ayardan sonra tıpa açılırken şamandıraya etkiyen kaldırma kuvveti kaç N'dur?", "After the adjustment, how large is the buoyant force on the float as the plug opens, in N?", "Wie groß ist nach der Einstellung beim Öffnen der Auftrieb auf den Schwimmer, in N?") }, {}],
        figure: (v, f) => tipaFig(f, { mod: "tipa", lh: v.H1 - 6, L: 10, Hf: 15, wf: OLC(v.Af, 80, 42, 52), wp: 18,
          not: ["H_{1} = " + f.$("H1") + " cm", "H_{2} = " + f.$("H") + " cm", FC(f, "A_{ş} = ", "A_{f} = ", "A_{S} = ") + f.$("Af") + " cm²", FC(f, "h_{ş} = 15 cm", "h_{f} = 15 cm", "h_{S} = 15 cm"), FC(f, FC(f, "A_{t} = ", "A_{p} = ", "A_{St} = "), "A_{p} = ", "A_{St} = ") + "20 cm²", "d_{su} = " + f.n(1) + " g/cm³"] }),
        text: X((w) => w("Bir çiçek serasındaki sulama haznesinin tabanında, kesit alanı A_t = 20 cm² olan bir tıpa (altında su yok) düşey bir çubukla taban alanı A_ş = {Af} cm², boyu 15 cm olan bir şamandıraya bağlı; şamandıranın alt yüzü tabandan L = 10 cm yüksekte. Şamandıra, çubuk ve tıpanın kütlesi bilinmiyor. Bir deneme dolumunda tıpanın, su yüksekliği H₁ = {H1} cm olunca açıldığı gözleniyor. Bahçıvan, tıpanın H₂ = {H} cm'de açılmasını istiyor ve bunun için şamandıranın üstüne küçük bir ağırlık ekleyecek (eklenen ağırlığın hacmi önemsiz; d_su = 1 g/cm³).",
          "In a greenhouse irrigation tank, a plug of cross-section A_p = 20 cm² (no water below it) is connected by a vertical rod to a float of base area A_f = {Af} cm² and height 15 cm, whose lower face is L = 10 cm above the bottom. The mass of float, rod and plug is unknown. In a test filling the plug opens when the water depth reaches H₁ = {H1} cm. The gardener wants it to open at H₂ = {H} cm and will add a small weight on top of the float (its volume is negligible; d_water = 1 g/cm³).",
          "In einem Bewässerungsbehälter eines Gewächshauses ist ein Stopfen der Querschnittsfläche A_St = 20 cm² (darunter kein Wasser) über eine senkrechte Stange mit einem Schwimmer der Grundfläche A_S = {Af} cm² und 15 cm Höhe verbunden; seine Unterseite liegt L = 10 cm über dem Boden. Die Masse von Schwimmer, Stange und Stopfen ist unbekannt. Bei einer Probefüllung öffnet der Stopfen bei H₁ = {H1} cm Wassertiefe. Der Gärtner möchte, dass er bei H₂ = {H} cm öffnet, und legt dazu ein kleines Gewicht auf den Schwimmer (Volumen vernachlässigbar; d_W = 1 g/cm³).")),
      },
      { // k5 ters: yağ tankında istenen seviyede açılma için düzeneğin en büyük kütlesi
        vars: { H: { values: [25, 30] }, Af: { values: [80, 100] }, Ap: { values: [20, 25] }, L: { values: [10, 12] }, rs: 0.8,
          X: "rs * (Af * (H - L) - H * Ap)", m: "X", G: "m / 100", Fp: "rs * H * Ap / 100", Fk: "rs * Af * (H - L) / 100" },
        parts: [{ unit: U("g"), text: L3("Tıpanın en geç bu seviyede açılması için şamandıra, çubuk ve tıpanın toplam kütlesi en fazla kaç g olabilir?", "What is the largest total mass of float, rod and plug, in g, for the plug to open at this level at the latest?", "Wie groß darf die Gesamtmasse von Schwimmer, Stange und Stopfen höchstens sein, in g, damit der Stopfen spätestens bei diesem Stand öffnet?"),
          solution: L3("Açılma anında yağın tıpaya kuvveti F_p = d · g · H · A_t, şamandıranın batık derinliği H − L = {=H-L} cm. Eşik: d · A_ş · (H − L) = m + d · H · A_t (gram ve cm) ⇒ m = 0,8 · ({Af} · {=H-L} − {H} · {Ap}) = {=X:2} g. Daha ağır düzenek bu seviyede açılmaz.", "At opening the oil pushes on the plug with F_p = d · g · H · A_p, and the float is H − L = {=H-L} cm submerged. Threshold: d · A_f · (H − L) = m + d · H · A_p (grams and cm) ⇒ m = 0.8 · ({Af} · {=H-L} − {H} · {Ap}) = {=X:2} g. A heavier device would not open at this level.", "Beim Öffnen drückt das Öl mit F_p = d · g · H · A_St auf den Stopfen, und der Schwimmer ist H − L = {=H-L} cm eingetaucht. Schwelle: d · A_S · (H − L) = m + d · H · A_St (Gramm und cm) ⇒ m = 0,8 · ({Af} · {=H-L} − {H} · {Ap}) = {=X:2} g. Eine schwerere Vorrichtung öffnet bei diesem Stand nicht.") },
          { text: L3("O anda yağın tıpaya uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)", "At that moment, how large is the force the oil exerts on the plug, in N? (g = 10 m/s²)", "Wie groß ist in diesem Moment die Kraft des Öls auf den Stopfen, in N? (g = 10 m/s²)") }, {}, {}],
        figure: (v, f) => tipaFig(f, { mod: "tipa", cls: "liq2", lh: v.H, L: v.L, Hf: 20, wf: OLC(v.Af, 100, 46, 56), wp: OLC(v.Ap, 25, 16, 20),
          not: ["H = " + f.$("H") + " cm", FC(f, "A_{ş} = ", "A_{f} = ", "A_{S} = ") + f.$("Af") + " cm²", FC(f, "h_{ş} = 20 cm", "h_{f} = 20 cm", "h_{S} = 20 cm"), FC(f, "A_{t} = ", "A_{p} = ", "A_{St} = ") + f.$("Ap") + " cm²", "d_{yağ} = " + f.n(0.8) + " g/cm³"] }),
        text: X((w) => w("Bir zeytinyağı fabrikasındaki dinlendirme tankında yağ (özkütlesi 0,8 g/cm³) birikiyor. Tankın tabanındaki aktarma deliği, kesit alanı A_t = {Ap} cm² olan bir tıpayla kapalı; tıpanın altında yağ yok. Tıpa, düşey bir çubukla taban alanı A_ş = {Af} cm², boyu 20 cm olan silindir biçimli bir şamandıraya bağlı; şamandıranın alt yüzü tabandan L = {L} cm yüksekte. Tıpanın, yağ yüksekliği H = {H} cm olunca açılması isteniyor; çubuğun hacmini ihmal ediniz.",
          "Olive oil (density 0.8 g/cm³) collects in a settling tank at an olive oil plant. The transfer hole in the tank bottom is closed by a plug of cross-section A_p = {Ap} cm², with no oil below it. A vertical rod connects the plug to a cylindrical float of base area A_f = {Af} cm² and height 20 cm, whose lower face is L = {L} cm above the bottom. The plug should open when the oil depth reaches H = {H} cm; neglect the rod's volume.",
          "In einem Absetztank einer Olivenölfabrik sammelt sich Öl (Dichte 0,8 g/cm³). Das Überleitloch im Tankboden ist mit einem Stopfen der Querschnittsfläche A_St = {Ap} cm² verschlossen, darunter ist kein Öl. Eine senkrechte Stange verbindet ihn mit einem zylindrischen Schwimmer der Grundfläche A_S = {Af} cm² und 20 cm Höhe, dessen Unterseite L = {L} cm über dem Boden liegt. Der Stopfen soll bei einer Ölhöhe von H = {H} cm öffnen; das Volumen der Stange wird vernachlässigt.")),
      },
    ],
  });
})();
