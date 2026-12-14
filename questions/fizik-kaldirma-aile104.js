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
})();
