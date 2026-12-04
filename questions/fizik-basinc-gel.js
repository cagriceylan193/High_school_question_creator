// FİZİK · Basınç — kalıp çeşitlendirme (Maarif 2026, 9. sınıf Akışkanlar):
//   FİZ.9.3.1 katı basıncı (akvaryumlu sehpanın ayağı, kar ayakkabısı yazılısı),
//   FİZ.9.3.2 durgun sıvı basıncı ve kabın tabanına etki eden sıvı basınç kuvveti (kap biçimi sıralaması),
//   FİZ.9.3.3 sıvı basıncının günlük hayatta kullanımı (su deposu ve apartman musluğu, şekilli),
//   FİZ.9.3.4 açık hava basıncı (Torricelli deneyi yargıları).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// g = 10 m/s², d_su = 1 g/cm³ = 1000 kg/m³, d_cıva = 13,6 g/cm³.
// grade: 10 (eski programda basınç 10. sınıftaydı; TYT kapsamında), Maarif sınıfı _mufredat.js'te 9.
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda (yuvarlanmış hâlde) hepsinin
// birbirinden ve doğru cevaptan farklı olmasını sağlar. Sıralama ve yargı sorularında hedeflenen yanılgı
// 'lures' ile her zaman şıklarda yer alır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "basinc", grade: 10, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  const sgn = (x) => `((${x}) > 0) - ((${x}) < 0)`;
  const differs = (a, b) => [["K", "L"], ["L", "M"], ["K", "M"]]
    .map(([p, q]) => `${sgn(`${a(p)} - ${a(q)}`)} != ${sgn(`${b(p)} - ${b(q)}`)}`).join(" or ");
  const chain = (k, xs) => xs.length === 2 ? `{if:${k} == 1|${xs[0]}|${xs[1]}}` : `{if:${k} == 1|${xs[0]}|{if:${k} == 2|${xs[1]}|${xs[2]}}}`;
  const chainT = (k, tr, en, de) => T(chain(k, tr), chain(k, en), chain(k, de));

  // Yazılı kâğıdındaki öğrenme çıktısı satırı İngilizce/Almanca da görünsün (yalnız eksikse doldurulur).
  const oc = QB.MAARIF && QB.MAARIF.outcomes["FİZ.9.3.1"];
  if (oc && !oc.en) Object.assign(oc, { en: "Making scientific inferences about pressure", de: "Wissenschaftliche Schlüsse zum Druck ziehen" });

  // ---------- 1) Akvaryumlu sehpa: bir ayağın zemine basıncı (çok adımlı, FİZ.9.3.1) ----------
  add({
    id: "fiz9-basinc-akvaryum-sehpa-ayak", level: 3,
    vars: {
      L: { values: [60, 80, 100, 120] },
      W: { values: [30, 40, 50] },
      hs: { values: [30, 35, 40, 45, 50] },
      mg: { values: [20, 25, 30, 35, 40] },
      mt: { values: [15, 20, 25, 30, 40] },
      a: { values: [9, 16, 20, 25, 36] },
      mw: "L * W * hs / 1000",                     // su kütlesi (kg): 1 L su = 1 kg
      G: "(mw + mg + mt) * 10",                    // toplam ağırlık (N)
      P: "G / 4 / (a / 10000) / 1000",             // bir ayağın basıncı (kPa)
      d1: "(mw + mg) * 10 / 4 / (a / 10000) / 1000",   // sehpanın kendi ağırlığı unutuldu
      d2: "G / (a / 10000) / 1000",                    // dört ayağa bölünmedi
      d3: "(mg + mt) * 10 / 4 / (a / 10000) / 1000",   // suyun ağırlığı unutuldu (yalnız boş akvaryum)
      d4: "P / 10",                                    // kütle (kg) kuvvet gibi kullanıldı (g unutuldu)
    },
    where: [isInt("mw"), "mw <= 300", isInt("P"), "P >= 40", ...distinct(["P", "d1", "d2", "d3", "d4"], 0)],
    answer: "P", decimals: 0, unit: "kPa",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir akvaryum, dört ayaklı bir sehpanın üzerine konuyor. Akvaryumun iç taban boyutları {L} cm × {W} cm'dir ve içinde {hs} cm yüksekliğinde su vardır. Boş akvaryumun (cam, filtre ve kapak dahil) kütlesi {mg} kg, sehpanın kütlesi {mt} kg'dır. Sehpanın her ayağının zemine değen yüzeyinin alanı {a} cm²'dir ve yük dört ayağa eşit dağılmaktadır. Buna göre sehpanın bir ayağının zemine uyguladığı basınç kaç kPa'dır? (d<sub>su</sub> = 1 g/cm³, g = 10 m/s²)",
      "An aquarium is placed on a four-legged stand. The inside base of the aquarium measures {L} cm × {W} cm, and it holds water to a depth of {hs} cm. The empty aquarium (glass, filter and lid included) has a mass of {mg} kg, and the stand has a mass of {mt} kg. Each leg of the stand touches the floor over an area of {a} cm², and the load is shared equally by the four legs. What pressure, in kPa, does one leg of the stand exert on the floor? (ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²)",
      "Ein Aquarium wird auf ein Gestell mit vier Beinen gestellt. Die Innenmaße der Bodenfläche des Aquariums betragen {L} cm × {W} cm, und das Wasser steht {hs} cm hoch. Das leere Aquarium (Glas, Filter und Deckel) hat die Masse {mg} kg, das Gestell die Masse {mt} kg. Jedes Bein berührt den Boden auf einer Fläche von {a} cm², und die Last verteilt sich gleichmäßig auf die vier Beine. Welchen Druck in kPa übt ein Bein des Gestells auf den Boden aus? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)",
    ),
    scenarios: [
      {}, // 1: akvaryum
      { // 2: balık havuzu / tank
        text: T(
          "Bir okulun biyoloji sınıfında, su dolu cam bir tank dört ayaklı bir sehpanın üzerine konuyor. Tankın iç taban boyutları {L} cm × {W} cm'dir ve içinde {hs} cm yüksekliğinde su vardır. Boş tankın (cam ve kapak dahil) kütlesi {mg} kg, sehpanın kütlesi {mt} kg'dır. Sehpanın her ayağının zemine değen yüzeyinin alanı {a} cm²'dir ve yük dört ayağa eşit dağılmaktadır. Buna göre sehpanın bir ayağının zemine uyguladığı basınç kaç kPa'dır? (d<sub>su</sub> = 1 g/cm³, g = 10 m/s²)",
          "In a school biology room, a glass tank full of water is placed on a four-legged stand. The inside base of the tank measures {L} cm × {W} cm, and it holds water to a depth of {hs} cm. The empty tank (glass and lid included) has a mass of {mg} kg, and the stand has a mass of {mt} kg. Each leg of the stand touches the floor over an area of {a} cm², and the load is shared equally by the four legs. What pressure, in kPa, does one leg of the stand exert on the floor? (ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²)",
          "In einem Biologieraum einer Schule wird ein mit Wasser gefülltes Glasbecken auf ein Gestell mit vier Beinen gestellt. Die Innenmaße der Bodenfläche des Beckens betragen {L} cm × {W} cm, und das Wasser steht {hs} cm hoch. Das leere Becken (Glas und Deckel) hat die Masse {mg} kg, das Gestell die Masse {mt} kg. Jedes Bein berührt den Boden auf einer Fläche von {a} cm², und die Last verteilt sich gleichmäßig auf die vier Beine. Welchen Druck in kPa übt ein Bein des Gestells auf den Boden aus? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)"),
      },
      { // 3: kamp su deposu
        text: T(
          "Bir kampta, su dolu plastik bir depo dört ayaklı bir demir sehpanın üzerine konuyor. Deponun iç taban boyutları {L} cm × {W} cm'dir ve içinde {hs} cm yüksekliğinde su vardır. Boş deponun (kapak dahil) kütlesi {mg} kg, sehpanın kütlesi {mt} kg'dır. Sehpanın her ayağının zemine değen yüzeyinin alanı {a} cm²'dir ve yük dört ayağa eşit dağılmaktadır. Buna göre sehpanın bir ayağının zemine uyguladığı basınç kaç kPa'dır? (d<sub>su</sub> = 1 g/cm³, g = 10 m/s²)",
          "At a camp, a plastic tank full of water is placed on a four-legged iron stand. The inside base of the tank measures {L} cm × {W} cm, and it holds water to a depth of {hs} cm. The empty tank (lid included) has a mass of {mg} kg, and the stand has a mass of {mt} kg. Each leg of the stand touches the ground over an area of {a} cm², and the load is shared equally by the four legs. What pressure, in kPa, does one leg of the stand exert on the ground? (ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²)",
          "Auf einem Zeltplatz wird ein mit Wasser gefüllter Kunststofftank auf ein vierbeiniges Eisengestell gestellt. Die Innenmaße der Bodenfläche des Tanks betragen {L} cm × {W} cm, und das Wasser steht {hs} cm hoch. Der leere Tank (mit Deckel) hat die Masse {mg} kg, das Gestell die Masse {mt} kg. Jedes Bein berührt den Boden auf einer Fläche von {a} cm², und die Last verteilt sich gleichmäßig auf die vier Beine. Welchen Druck in kPa übt ein Bein des Gestells auf den Boden aus? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)"),
      },
      { // 4: mağaza vitrin akvaryumu / ofis sebili
        text: T(
          "Bir evcil hayvan mağazasında, su dolu büyük bir cam teşhir kutusu dört ayaklı bir tezgâhın üzerine konuyor. Kutunun iç taban boyutları {L} cm × {W} cm'dir ve içinde {hs} cm yüksekliğinde su vardır. Boş kutunun (cam ve kapak dahil) kütlesi {mg} kg, tezgâhın kütlesi {mt} kg'dır. Tezgâhın her ayağının zemine değen yüzeyinin alanı {a} cm²'dir ve yük dört ayağa eşit dağılmaktadır. Buna göre tezgâhın bir ayağının zemine uyguladığı basınç kaç kPa'dır? (d<sub>su</sub> = 1 g/cm³, g = 10 m/s²)",
          "In a pet shop, a large glass display box full of water is placed on a four-legged counter. The inside base of the box measures {L} cm × {W} cm, and it holds water to a depth of {hs} cm. The empty box (glass and lid included) has a mass of {mg} kg, and the counter has a mass of {mt} kg. Each leg of the counter touches the floor over an area of {a} cm², and the load is shared equally by the four legs. What pressure, in kPa, does one leg of the counter exert on the floor? (ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²)",
          "In einer Tierhandlung wird ein großer, mit Wasser gefüllter Glasbehälter auf eine vierbeinige Theke gestellt. Die Innenmaße der Bodenfläche des Behälters betragen {L} cm × {W} cm, und das Wasser steht {hs} cm hoch. Der leere Behälter (Glas und Deckel) hat die Masse {mg} kg, die Theke die Masse {mt} kg. Jedes Bein berührt den Boden auf einer Fläche von {a} cm², und die Last verteilt sich gleichmäßig auf die vier Beine. Welchen Druck in kPa übt ein Bein der Theke auf den Boden aus? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)"),
      },
      { // 5: bahçe havuzu / küçük gölet modeli
        text: T(
          "Bir sera işletmesinde, su dolu bir sulama teknesi dört ayaklı bir çelik sehpanın üzerine konuyor. Teknenin iç taban boyutları {L} cm × {W} cm'dir ve içinde {hs} cm yüksekliğinde su vardır. Boş teknenin (pompa ve kapak dahil) kütlesi {mg} kg, sehpanın kütlesi {mt} kg'dır. Sehpanın her ayağının zemine değen yüzeyinin alanı {a} cm²'dir ve yük dört ayağa eşit dağılmaktadır. Buna göre sehpanın bir ayağının zemine uyguladığı basınç kaç kPa'dır? (d<sub>su</sub> = 1 g/cm³, g = 10 m/s²)",
          "In a greenhouse business, a water-filled irrigation trough is placed on a four-legged steel stand. The inside base of the trough measures {L} cm × {W} cm, and it holds water to a depth of {hs} cm. The empty trough (pump and lid included) has a mass of {mg} kg, and the stand has a mass of {mt} kg. Each leg of the stand touches the floor over an area of {a} cm², and the load is shared equally by the four legs. What pressure, in kPa, does one leg of the stand exert on the floor? (ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²)",
          "In einem Gewächshausbetrieb wird ein mit Wasser gefüllter Bewässerungstrog auf ein vierbeiniges Stahlgestell gestellt. Die Innenmaße der Bodenfläche des Trogs betragen {L} cm × {W} cm, und das Wasser steht {hs} cm hoch. Der leere Trog (mit Pumpe und Deckel) hat die Masse {mg} kg, das Gestell die Masse {mt} kg. Jedes Bein berührt den Boden auf einer Fläche von {a} cm², und die Last verteilt sich gleichmäßig auf die vier Beine. Welchen Druck in kPa übt ein Bein des Gestells auf den Boden aus? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)"),
      },
    ],
  });

  // ---------- 2) Su deposu ve apartman musluğu (şekilli, FİZ.9.3.3) ----------
  // Musluktaki sıvı basıncı derinliğe, yani deponun SU YÜZEYİ ile musluk arasındaki düşey farka bağlıdır.
  add({
    id: "fiz9-basinc-su-deposu-musluk", level: 2,
    vars: {
      Hb: { values: [16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30] },   // depo tabanının yerden yüksekliği (m)
      hw: { values: [2, 3, 4, 5] },                        // depodaki su derinliği (m)
      k: { min: 1, max: 6 },                               // musluğun bulunduğu kat (zemin kat = 0)
      y: "3 * k + 1",                                      // musluğun yerden yüksekliği (m)
      H: "Hb + hw",                                        // su yüzeyinin yerden yüksekliği
      P: "10 * (H - y)",                                   // kPa
      d1: "10 * (Hb - y)",                                 // derinlik depo tabanından ölçüldü
      d2: "10 * y",                                        // musluğun yüksekliği derinlik sanıldı
      d3: "10 * H",                                        // zemin seviyesindeki basınç verildi
      d4: "10 * (H - 3 * k)",                              // musluğun kat tabanından 1 m yukarıda olduğu unutuldu
    },
    where: ["Hb - y >= 4", ...distinct(["P", "d1", "d2", "d3", "d4"], 0)],
    answer: "P", decimals: 0, unit: "kPa",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir sitenin suyu, şekildeki gibi bir kulenin tepesindeki su deposundan borularla dağıtılıyor. Deponun tabanı yerden {Hb} m yüksektedir ve depoda {hw} m derinliğinde su vardır. Yandaki apartmanın her katı 3 m yüksekliğindedir; {k}. kattaki mutfak musluğu (zemin kat 0. kat sayılır), o katın tabanından 1 m yukarıdadır. Musluk kapalıyken musluğun hemen gerisindeki suyun basıncı (açık hava basıncı hariç) kaç kPa'dır? (Borulardaki su durgundur; d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)",
      "The water for a housing complex is distributed through pipes from a tank on top of a tower, as shown. The bottom of the tank is {Hb} m above the ground, and the water in the tank is {hw} m deep. Each storey of the apartment block next to it is 3 m high; the kitchen tap on floor {k} (the ground floor counts as floor 0) is 1 m above the floor of that storey. With the tap closed, what is the pressure of the water just behind the tap (not counting atmospheric pressure), in kPa? (The water in the pipes is at rest; ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)",
      "Eine Wohnanlage wird aus einem Wasserbehälter oben auf einem Turm über Rohre mit Wasser versorgt (siehe Abbildung). Der Boden des Behälters liegt {Hb} m über dem Erdboden, und das Wasser im Behälter ist {hw} m tief. Jedes Stockwerk des benachbarten Wohnhauses ist 3 m hoch; der Küchenwasserhahn im {k}. Obergeschoss liegt 1 m über dem Fußboden dieses Stockwerks. Welchen Druck (ohne den Luftdruck) hat das Wasser unmittelbar hinter dem geschlossenen Wasserhahn in kPa? (Das Wasser in den Rohren ruht; ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 236);
      const base = 214, u = 5;
      const yb = base - v.Hb * u, ys = yb - v.hw * u, yTop = yb - (v.hw + 1.5) * u;
      const nf = v.k + 2, bx = 196, bw = 96;
      s.add(
        // kule ve depo
        f.line(40, yb, 34, base), f.line(80, yb, 86, base), f.line(37, (yb + base) / 2, 83, (yb + base) / 2, "thin"),
        f.rect(26, ys, 68, yb - ys, "liq"), f.polyline([[26, yTop], [26, yb], [94, yb], [94, yTop]]),
        f.line(26, ys, 94, ys, "liq-edge"),
        f.dimV(106, yb, base, f.$("Hb") + " m"),
        f.dimV(106, ys, yb, f.$("hw") + " m"),
        // boru: depodan yere, yerden binaya, binada musluğa
        f.polyline([[60, yb], [60, base - 4], [bx + 14, base - 4], [bx + 14, base - v.y * u], [bx + 30, base - v.y * u]], "acc"),
        f.dot(bx + 30, base - v.y * u, 3.5),
        f.text(bx + 36, base - v.y * u - 2, f.t({ tr: "musluk", en: "tap", de: "Hahn" }), { a: "start", size: 10 }),
        f.ground(8, 332, base),
      );
      // apartman katları
      s.add(f.polyline([[bx, base], [bx, base - nf * 3 * u], [bx + bw, base - nf * 3 * u], [bx + bw, base]]));
      for (let i = 1; i < nf; i++) s.add(f.line(bx, base - i * 3 * u, bx + bw, base - i * 3 * u, "thin"));
      s.add(
        f.dimV(bx + bw + 10, base - 3 * u, base, "3 m"),
        f.text(bx + bw + 6, base - (3 * v.k + 1.5) * u, f.t({ tr: v.k + ". kat", en: "floor " + v.k, de: v.k + ". OG" }), { a: "start", size: 11 }),
      );
      return s;
    },
    scenarios: [
      {}, // 1: site apartmanı
      { // 2: otel
        text: T(
          "Bir otelin suyu, şekildeki gibi bir kulenin tepesindeki su deposundan borularla dağıtılıyor. Deponun tabanı yerden {Hb} m yüksektedir ve depoda {hw} m derinliğinde su vardır. Otelin her katı 3 m yüksekliğindedir; {k}. kattaki banyo musluğu (zemin kat 0. kat sayılır), o katın tabanından 1 m yukarıdadır. Musluk kapalıyken musluğun hemen gerisindeki suyun basıncı (açık hava basıncı hariç) kaç kPa'dır? (Borulardaki su durgundur; d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)",
          "The water of a hotel is distributed through pipes from a water tank at the top of a tower, as shown. The bottom of the tank is {Hb} m above the ground and the tank holds water {hw} m deep. Each storey of the hotel is 3 m high; the bathroom tap on storey {k} (the ground floor counts as storey 0) is 1 m above the floor of that storey. With the tap closed, what is the pressure of the water just behind the tap (excluding atmospheric pressure), in kPa? (The water in the pipes is at rest; ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)",
          "Das Wasser eines Hotels wird wie abgebildet aus einem Wasserbehälter oben auf einem Turm durch Rohre verteilt. Der Behälterboden liegt {Hb} m über dem Boden, und das Wasser im Behälter steht {hw} m tief. Jedes Stockwerk des Hotels ist 3 m hoch; der Badezimmerhahn im {k}. Stock (das Erdgeschoss zählt als Stock 0) liegt 1 m über dem Boden dieses Stockwerks. Wie groß ist der Druck des Wassers direkt hinter dem geschlossenen Hahn (ohne Luftdruck) in kPa? (Das Wasser in den Rohren ruht; ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)"),
      },
      { // 3: hastane
        text: T(
          "Bir hastanenin suyu, şekildeki gibi bir kulenin tepesindeki su deposundan borularla dağıtılıyor. Deponun tabanı yerden {Hb} m yüksektedir ve depoda {hw} m derinliğinde su vardır. Hastane bloğunun her katı 3 m yüksekliğindedir; {k}. kattaki lavabo musluğu (zemin kat 0. kat sayılır), o katın tabanından 1 m yukarıdadır. Musluk kapalıyken musluğun hemen gerisindeki suyun basıncı (açık hava basıncı hariç) kaç kPa'dır? (Borulardaki su durgundur; d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)",
          "The water of a hospital is distributed through pipes from a water tank at the top of a tower, as shown. The bottom of the tank is {Hb} m above the ground and the tank holds water {hw} m deep. Each storey of the hospital block is 3 m high; the washbasin tap on storey {k} (the ground floor counts as storey 0) is 1 m above the floor of that storey. With the tap closed, what is the pressure of the water just behind the tap (excluding atmospheric pressure), in kPa? (The water in the pipes is at rest; ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)",
          "Das Wasser eines Krankenhauses wird wie abgebildet aus einem Wasserbehälter oben auf einem Turm durch Rohre verteilt. Der Behälterboden liegt {Hb} m über dem Boden, und das Wasser im Behälter steht {hw} m tief. Jedes Stockwerk des Krankenhausblocks ist 3 m hoch; der Waschbeckenhahn im {k}. Stock (das Erdgeschoss zählt als Stock 0) liegt 1 m über dem Boden dieses Stockwerks. Wie groß ist der Druck des Wassers direkt hinter dem geschlossenen Hahn (ohne Luftdruck) in kPa? (Das Wasser in den Rohren ruht; ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)"),
      },
      { // 4: yurt
        text: T(
          "Bir öğrenci yurdunun suyu, şekildeki gibi bir kulenin tepesindeki su deposundan borularla dağıtılıyor. Deponun tabanı yerden {Hb} m yüksektedir ve depoda {hw} m derinliğinde su vardır. Yurdun her katı 3 m yüksekliğindedir; {k}. kattaki ortak mutfak musluğu (zemin kat 0. kat sayılır), o katın tabanından 1 m yukarıdadır. Musluk kapalıyken musluğun hemen gerisindeki suyun basıncı (açık hava basıncı hariç) kaç kPa'dır? (Borulardaki su durgundur; d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)",
          "The water of a student dormitory is distributed through pipes from a water tank at the top of a tower, as shown. The bottom of the tank is {Hb} m above the ground and the tank holds water {hw} m deep. Each storey of the dormitory is 3 m high; the shared-kitchen tap on storey {k} (the ground floor counts as storey 0) is 1 m above the floor of that storey. With the tap closed, what is the pressure of the water just behind the tap (excluding atmospheric pressure), in kPa? (The water in the pipes is at rest; ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)",
          "Das Wasser eines Studentenwohnheims wird wie abgebildet aus einem Wasserbehälter oben auf einem Turm durch Rohre verteilt. Der Behälterboden liegt {Hb} m über dem Boden, und das Wasser im Behälter steht {hw} m tief. Jedes Stockwerk des Wohnheims ist 3 m hoch; der Hahn der Gemeinschaftsküche im {k}. Stock (das Erdgeschoss zählt als Stock 0) liegt 1 m über dem Boden dieses Stockwerks. Wie groß ist der Druck des Wassers direkt hinter dem geschlossenen Hahn (ohne Luftdruck) in kPa? (Das Wasser in den Rohren ruht; ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)"),
      },
      { // 5: okul
        text: T(
          "Bir okulun suyu, şekildeki gibi bir kulenin tepesindeki su deposundan borularla dağıtılıyor. Deponun tabanı yerden {Hb} m yüksektedir ve depoda {hw} m derinliğinde su vardır. Okul binasının her katı 3 m yüksekliğindedir; {k}. kattaki lavabo musluğu (zemin kat 0. kat sayılır), o katın tabanından 1 m yukarıdadır. Musluk kapalıyken musluğun hemen gerisindeki suyun basıncı (açık hava basıncı hariç) kaç kPa'dır? (Borulardaki su durgundur; d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)",
          "The water of a school is distributed through pipes from a water tank at the top of a tower, as shown. The bottom of the tank is {Hb} m above the ground and the tank holds water {hw} m deep. Each storey of the school building is 3 m high; the washbasin tap on storey {k} (the ground floor counts as storey 0) is 1 m above the floor of that storey. With the tap closed, what is the pressure of the water just behind the tap (excluding atmospheric pressure), in kPa? (The water in the pipes is at rest; ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)",
          "Das Wasser einer Schule wird wie abgebildet aus einem Wasserbehälter oben auf einem Turm durch Rohre verteilt. Der Behälterboden liegt {Hb} m über dem Boden, und das Wasser im Behälter steht {hw} m tief. Jedes Stockwerk des Schulgebäudes ist 3 m hoch; der Waschbeckenhahn im {k}. Stock (das Erdgeschoss zählt als Stock 0) liegt 1 m über dem Boden dieses Stockwerks. Wie groß ist der Druck des Wassers direkt hinter dem geschlossenen Hahn (ohne Luftdruck) in kPa? (Das Wasser in den Rohren ruht; ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)"),
      },
    ],
  });

  // ---------- 3) Kap biçimi: tabana etki eden sıvı basınç kuvvetlerinin sıralanması (FİZ.9.3.2) ----------
  // F = P · A = h · d · g · A; kaptaki sıvının ağırlığına (kabın biçimine) bağlı değildir.
  // Yanılgılar: tabandaki kuvvet = sıvının ağırlığı (m), kuvvet yalnız basınca (h · d) ya da yalnız yüksekliğe (h) bağlı.
  const SH = [1, 2, 3];                                   // 1 = düz (silindir), 2 = ağzı geniş, 3 = ağzı dar
  add({
    id: "fiz9-basinc-kap-taban-kuvvet-siralama", level: 3,
    vars: {
      p: { min: 1, max: 6 },
      sK: "pick(p, 1, 1, 2, 2, 3, 3)", sL: "pick(p, 2, 3, 1, 3, 1, 2)", sM: "pick(p, 3, 2, 3, 1, 2, 1)",
      AK: { values: [20, 30, 40, 50, 60] }, AL: { values: [20, 30, 40, 50, 60] }, AM: { values: [20, 30, 40, 50, 60] },
      hK: { values: [10, 15, 20, 25] }, hL: { values: [10, 15, 20, 25] }, hM: { values: [10, 15, 20, 25] },
      dK: { values: [0.8, 1, 1.2] }, dL: { values: [0.8, 1, 1.2] }, dM: { values: [0.8, 1, 1.2] },
      kg: { values: [1.5, 2] }, kd: { values: [0.5, 0.6] },
      kK: "pick(sK, 1, kg, kd)", kL: "pick(sL, 1, kg, kd)", kM: "pick(sM, 1, kg, kd)",
      mK: "dK * AK * hK * kK", mL: "dL * AL * hL * kL", mM: "dM * AM * hM * kM",   // sıvı kütlesi (g)
      FK: "hK * dK * AK / 100", FL: "hL * dL * AL / 100", FM: "hM * dM * AM / 100", // N
      PK: "hK * dK", PL: "hL * dL", PM: "hM * dM",
    },
    where: [
      isInt("mK"), isInt("mL"), isInt("mM"),
      differs((x) => `F${x}`, (x) => `m${x}`),
      differs((x) => `F${x}`, (x) => `P${x}`),
      differs((x) => `F${x}`, (x) => `h${x}`),
      differs((x) => `m${x}`, (x) => `P${x}`),
      differs((x) => `m${x}`, (x) => `h${x}`),
      differs((x) => `P${x}`, (x) => `h${x}`),
    ],
    items: { K: "FK", L: "FL", M: "FM" },
    lures: [{ K: "mK", L: "mL", M: "mM" }, { K: "PK", L: "PL", M: "PM" }, { K: "hK", L: "hL", M: "hM" }],
    symbol: "F",
    text: T(
      "Biçimleri şekildeki gibi olan K, L ve M kaplarında farklı sıvılar vardır. Kapların taban alanları (A), sıvı yükseklikleri (h), sıvıların özkütleleri (d) ve kaplardaki sıvıların kütleleri (m) tabloda verilmiştir. Sıvıların kap tabanlarına uyguladığı basınç kuvvetlerinin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²; açık hava basıncı hesaba katılmayacak.)",
      "Containers K, L and M, shaped as in the figure, hold different liquids. The base areas of the containers (A), the liquid heights (h), the densities of the liquids (d) and the masses of the liquids (m) are given in the table. How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the forces exerted by the liquids on the container bases related? (g = 10 m/s²; atmospheric pressure is not taken into account.)",
      "In den abgebildeten Gefäßen K, L und M befinden sich verschiedene Flüssigkeiten. Die Bodenflächen der Gefäße (A), die Füllhöhen (h), die Dichten der Flüssigkeiten (d) und die Massen der Flüssigkeiten (m) stehen in der Tabelle. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der Druckkräfte der Flüssigkeiten auf die Gefäßböden? (g = 10 m/s²; der Luftdruck wird nicht berücksichtigt.)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 262);
      const base = 104, H = 84, bw = 50, px = 3;
      const top = { 1: 50, 2: 92, 3: 24 };
      [["K", 70, v.sK, v.hK], ["L", 170, v.sL, v.hL], ["M", 270, v.sM, v.hM]].forEach(([n, cx, sh, h]) => {
        const tw = top[sh], lh = h * px, wl = bw + (tw - bw) * (lh / H);
        s.add(
          f.poly([[cx - bw / 2, base], [cx + bw / 2, base], [cx + wl / 2, base - lh], [cx - wl / 2, base - lh]], "liq"),
          f.polyline([[cx - tw / 2, base - H], [cx - bw / 2, base], [cx + bw / 2, base], [cx + tw / 2, base - H]]),
          f.text(cx, base + 12, n, { cls: "b" }),
        );
      });
      const A = f.t({ tr: "A (cm²)", en: "A (cm²)", de: "A (cm²)" });
      s.add(f.table(16, 128, [112, 68, 68, 68], 26, [
        [f.t({ tr: "Kap", en: "Container", de: "Gefäß" }), "K", "L", "M"],
        [A, f.n(v.AK), f.n(v.AL), f.n(v.AM)],
        ["h (cm)", f.n(v.hK), f.n(v.hL), f.n(v.hM)],
        ["d (g/cm³)", f.n(v.dK), f.n(v.dL), f.n(v.dM)],
        ["m (g)", f.n(v.mK), f.n(v.mL), f.n(v.mM)],
      ]));
      return s;
    },
    scenarios: [
      {}, // 1: kaplar
      { // 2: laboratuvar kapları
        text: T(
          "Bir kimya laboratuvarında biçimleri şekildeki gibi olan K, L ve M kaplarında farklı çözeltiler vardır. Kapların taban alanları (A), sıvı yükseklikleri (h), çözeltilerin özkütleleri (d) ve kaplardaki çözeltilerin kütleleri (m) tabloda verilmiştir. Çözeltilerin kap tabanlarına uyguladığı basınç kuvvetlerinin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²; açık hava basıncı hesaba katılmayacak.)",
          "In a chemistry lab, containers K, L and M, shaped as in the figure, hold different solutions. The base areas of the containers (A), the liquid heights (h), the densities of the solutions (d) and the masses of the solutions (m) are given in the table. How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the forces exerted by the solutions on the container bases related? (g = 10 m/s²; atmospheric pressure is not taken into account.)",
          "In einem Chemielabor befinden sich in den abgebildeten Gefäßen K, L und M verschiedene Lösungen. Die Bodenflächen der Gefäße (A), die Füllhöhen (h), die Dichten der Lösungen (d) und die Massen der Lösungen (m) stehen in der Tabelle. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der Druckkräfte der Lösungen auf die Gefäßböden? (g = 10 m/s²; der Luftdruck wird nicht berücksichtigt.)"),
      },
      { // 3: mutfak içecekleri
        text: T(
          "Bir kafede biçimleri şekildeki gibi olan K, L ve M sürahilerinde farklı içecekler vardır. Sürahilerin taban alanları (A), içecek yükseklikleri (h), içeceklerin özkütleleri (d) ve sürahilerdeki içeceklerin kütleleri (m) tabloda verilmiştir. İçeceklerin sürahi tabanlarına uyguladığı basınç kuvvetlerinin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²; açık hava basıncı hesaba katılmayacak.)",
          "In a café, jugs K, L and M, shaped as in the figure, hold different drinks. The base areas of the jugs (A), the drink heights (h), the densities of the drinks (d) and the masses of the drinks (m) are given in the table. How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the forces exerted by the drinks on the jug bases related? (g = 10 m/s²; atmospheric pressure is not taken into account.)",
          "In einem Café befinden sich in den abgebildeten Krügen K, L und M verschiedene Getränke. Die Bodenflächen der Krüge (A), die Füllhöhen (h), die Dichten der Getränke (d) und die Massen der Getränke (m) stehen in der Tabelle. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der Druckkräfte der Getränke auf die Krugböden? (g = 10 m/s²; der Luftdruck wird nicht berücksichtigt.)"),
      },
      { // 4: fabrika tankları
        text: T(
          "Bir fabrikada biçimleri şekildeki gibi olan K, L ve M tanklarında farklı sıvılar depolanıyor. Tankların taban alanları (A), sıvı yükseklikleri (h), sıvıların özkütleleri (d) ve tanklardaki sıvıların kütleleri (m) tabloda (model ölçeğinde) verilmiştir. Sıvıların tank tabanlarına uyguladığı basınç kuvvetlerinin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²; açık hava basıncı hesaba katılmayacak.)",
          "In a factory, different liquids are stored in tanks K, L and M, shaped as in the figure. The base areas of the tanks (A), the liquid heights (h), the densities of the liquids (d) and the masses of the liquids (m) are given in the table (at model scale). How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the forces exerted by the liquids on the tank bases related? (g = 10 m/s²; atmospheric pressure is not taken into account.)",
          "In einer Fabrik werden in den abgebildeten Tanks K, L und M verschiedene Flüssigkeiten gelagert. Die Bodenflächen der Tanks (A), die Füllhöhen (h), die Dichten der Flüssigkeiten (d) und die Massen der Flüssigkeiten (m) stehen in der Tabelle (im Modellmaßstab). Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der Druckkräfte der Flüssigkeiten auf die Tankböden? (g = 10 m/s²; der Luftdruck wird nicht berücksichtigt.)"),
      },
      { // 5: akvaryumlar
        text: T(
          "Bir bilim merkezinde biçimleri şekildeki gibi olan K, L ve M cam kaplarında farklı sıvılar sergileniyor. Kapların taban alanları (A), sıvı yükseklikleri (h), sıvıların özkütleleri (d) ve kaplardaki sıvıların kütleleri (m) tabloda verilmiştir. Sıvıların kap tabanlarına uyguladığı basınç kuvvetlerinin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²; açık hava basıncı hesaba katılmayacak.)",
          "In a science centre, different liquids are displayed in glass containers K, L and M, shaped as in the figure. The base areas of the containers (A), the liquid heights (h), the densities of the liquids (d) and the masses of the liquids (m) are given in the table. How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the forces exerted by the liquids on the container bases related? (g = 10 m/s²; atmospheric pressure is not taken into account.)",
          "In einem Science Center werden in den abgebildeten Glasgefäßen K, L und M verschiedene Flüssigkeiten ausgestellt. Die Bodenflächen der Gefäße (A), die Füllhöhen (h), die Dichten der Flüssigkeiten (d) und die Massen der Flüssigkeiten (m) stehen in der Tabelle. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der Druckkräfte der Flüssigkeiten auf die Gefäßböden? (g = 10 m/s²; der Luftdruck wird nicht berücksichtigt.)"),
      },
    ],
  });

  // ---------- 4) Torricelli deneyi (yargı, FİZ.9.3.4) ----------
  // Yanılgılı öğrenci: sütun yüksekliğini borunun geometrisine bağlar (eğilince/kalınlaşınca/daldırılınca
  // değişir sanır) ve sıvının cinsini önemsiz sayar; III. yargının sayısal sürümünde açık hava basıncının her
  // yerde deniz seviyesindeki değerde olduğunu düşünür (dağ evi sürümünde doğru karar verir).
  add({
    id: "fiz9-basinc-torricelli-yargi", level: 2,
    vars: {
      h0: { values: [66, 68, 70, 72, 74] },
      th: { values: [30, 45, 60] },
      x: { values: [5, 10, 15] },
      a1: { min: 1, max: 3 }, a2: { min: 1, max: 2 }, a3: { min: 1, max: 2 },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      hw: "13.6 * h0 / 100",              // su sütunu (m)
      hc: "h0 / 100",                     // cıva sütunu (m) — yanılgı: su da aynı yüksekliğe çıkar
      P: "13600 * 10 * h0 / 100 / 1000",  // açık hava basıncı (kPa)
      P76: "13600 * 10 * 0.76 / 1000",    // deniz seviyesindeki değer — yanılgı: her yerde aynı
      y3: "if(a3 == 1, s3, 1 - s3)",
    },
    statements: [
      {
        text: chainT("a1",
          ["Boru, düşeyle {th}° açı yapacak biçimde eğilirse cıvanın, çanaktaki cıva yüzeyinden düşey yüksekliği {if:s1|değişmez|azalır}.",
            "Deney, kesit alanı iki katı olan bir boruyla yapılırsa cıva sütununun yüksekliği {if:s1|değişmez|yarıya iner}.",
            "Boru düşey tutularak çanaktaki cıvaya {x} cm daha daldırılırsa (boru yeterince uzundur) cıva sütununun, çanaktaki cıva yüzeyinden yüksekliği {if:s1|değişmez|{x} cm azalır}."],
          ["If the tube is tilted so that it makes an angle of {th}° with the vertical, the vertical height of the mercury above the mercury surface in the dish {if:s1|does not change|decreases}.",
            "If the experiment is done with a tube of twice the cross-sectional area, the height of the mercury column {if:s1|does not change|is halved}.",
            "If the tube is kept vertical and pushed {x} cm deeper into the mercury in the dish (the tube is long enough), the height of the mercury column above the mercury surface in the dish {if:s1|does not change|decreases by {x} cm}."],
          ["Wird das Rohr so geneigt, dass es mit der Senkrechten einen Winkel von {th}° bildet, {if:s1|bleibt die senkrechte Höhe des Quecksilbers über der Quecksilberoberfläche in der Schale gleich|wird die senkrechte Höhe des Quecksilbers über der Quecksilberoberfläche in der Schale kleiner}.",
            "Wird der Versuch mit einem Rohr doppelter Querschnittsfläche durchgeführt, {if:s1|bleibt die Höhe der Quecksilbersäule gleich|halbiert sich die Höhe der Quecksilbersäule}.",
            "Wird das senkrecht gehaltene Rohr {x} cm tiefer in das Quecksilber der Schale geschoben (das Rohr ist lang genug), {if:s1|bleibt die Höhe der Quecksilbersäule über der Quecksilberoberfläche in der Schale gleich|wird die Höhe der Quecksilbersäule über der Quecksilberoberfläche in der Schale um {x} cm kleiner}."]),
        truth: "s1",
      },
      {
        text: chainT("a2",
          ["Deney aynı yerde cıva yerine su ile yapılsaydı su sütununun yüksekliği yaklaşık {if:s2|{hw:1}|{hc:2}} m olurdu.",
            "Deney aynı yerde cıva yerine su ile yapılsaydı sıvı sütunu {if:s2|cıva sütunundan çok daha uzun olurdu|cıva sütunuyla aynı yükseklikte olurdu}."],
          ["If the experiment were done at the same place with water instead of mercury, the water column would be about {if:s2|{hw:1}|{hc:2}} m high.",
            "If the experiment were done at the same place with water instead of mercury, the liquid column would be {if:s2|much longer than the mercury column|the same height as the mercury column}."],
          ["Würde der Versuch am selben Ort mit Wasser statt Quecksilber durchgeführt, wäre die Wassersäule etwa {if:s2|{hw:1}|{hc:2}} m hoch.",
            "Würde der Versuch am selben Ort mit Wasser statt Quecksilber durchgeführt, wäre die Flüssigkeitssäule {if:s2|viel länger als die Quecksilbersäule|genauso hoch wie die Quecksilbersäule}."]),
        truth: "s2",
      },
      {
        text: chainT("a3",
          ["Deney aynı gün, bulunulan yerden daha yüksekteki bir dağ evinde tekrarlanırsa cıva sütunu {if:s3|kısalır|uzar}.",
            "Deneyin yapıldığı yerde açık hava basıncı yaklaşık {if:s3|{P:1}|{P76:1}} kPa'dır."],
          ["If the experiment is repeated on the same day in a mountain hut higher up than the present location, the mercury column {if:s3|becomes shorter|becomes longer}.",
            "At the place of the experiment the atmospheric pressure is about {if:s3|{P:1}|{P76:1}} kPa."],
          ["Wird der Versuch am selben Tag in einer höher gelegenen Berghütte wiederholt, {if:s3|wird die Quecksilbersäule kürzer|wird die Quecksilbersäule länger}.",
            "Am Ort des Versuchs beträgt der Luftdruck etwa {if:s3|{P:1}|{P76:1}} kPa."]),
        truth: "s3",
      },
    ],
    lures: [["1 - s1", "1 - s2", "y3"]],
    text: T(
      "Bir öğrenci, bir ucu kapalı ve yaklaşık 1 m uzunluğundaki cam boruyu tamamen cıvayla dolduruyor; açık ucunu parmağıyla kapatıp boruyu cıva dolu bir çanağa ters çeviriyor ve parmağını çekiyor (Torricelli deneyi). Boru düşey tutulduğunda cıva sütununun, çanaktaki cıva yüzeyinden yüksekliği {h0} cm ölçülüyor. (d<sub>cıva</sub> = 13,6 g/cm³, d<sub>su</sub> = 1 g/cm³, g = 10 m/s²) Buna göre,",
      "A student completely fills a glass tube, about 1 m long and closed at one end, with mercury; closes the open end with a finger, turns the tube upside down into a dish of mercury and removes the finger (Torricelli's experiment). With the tube held vertical, the mercury column stands {h0} cm above the mercury surface in the dish. (ρ<sub>mercury</sub> = 13.6 g/cm³, ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²) Accordingly,",
      "Eine Schülerin füllt ein etwa 1 m langes, an einem Ende geschlossenes Glasrohr vollständig mit Quecksilber, verschließt das offene Ende mit dem Finger, stellt das Rohr umgekehrt in eine Schale mit Quecksilber und zieht den Finger weg (Torricelli-Versuch). Bei senkrecht gehaltenem Rohr steht die Quecksilbersäule {h0} cm über der Quecksilberoberfläche in der Schale. (ρ<sub>Quecksilber</sub> = 13,6 g/cm³, ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)",
    ),
    scenarios: [
      {}, // 1: öğrenci
      { // 2: öğretmen gösterisi
        text: T(
          "Bir fizik öğretmeni, sınıfta bir ucu kapalı ve yaklaşık 1 m uzunluğundaki cam boruyu tamamen cıvayla dolduruyor; açık ucunu kapatıp boruyu cıva dolu bir çanağa ters çeviriyor ve açıyor (Torricelli deneyi). Boru düşey tutulduğunda cıva sütununun, çanaktaki cıva yüzeyinden yüksekliği {h0} cm ölçülüyor. (d<sub>cıva</sub> = 13,6 g/cm³, d<sub>su</sub> = 1 g/cm³, g = 10 m/s²) Buna göre,",
          "In class, a physics teacher completely fills a glass tube, closed at one end and about 1 m long, with mercury; closes the open end, inverts the tube into a dish of mercury and opens it (Torricelli's experiment). With the tube held vertical, the height of the mercury column above the mercury surface in the dish is measured as {h0} cm. (ρ<sub>mercury</sub> = 13.6 g/cm³, ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²) Accordingly,",
          "Im Unterricht füllt eine Physiklehrerin ein an einem Ende geschlossenes, etwa 1 m langes Glasrohr vollständig mit Quecksilber, verschließt das offene Ende, stellt das Rohr umgekehrt in eine Schale mit Quecksilber und öffnet es (Torricelli-Versuch). Bei senkrecht gehaltenem Rohr misst die Quecksilbersäule über der Quecksilberoberfläche in der Schale {h0} cm. (ρ<sub>Quecksilber</sub> = 13,6 g/cm³, ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)"),
      },
      { // 3: üniversite
        text: T(
          "Bir fizik kulübü üyeleri, bir ucu kapalı ve yaklaşık 1 m uzunluğundaki cam boruyu tamamen cıvayla doldurup açık ucunu kapatarak cıva dolu bir çanağa ters çeviriyor ve ucu açıyor (Torricelli deneyi). Boru düşey tutulduğunda cıva sütununun, çanaktaki cıva yüzeyinden yüksekliği {h0} cm ölçülüyor. (d<sub>cıva</sub> = 13,6 g/cm³, d<sub>su</sub> = 1 g/cm³, g = 10 m/s²) Buna göre,",
          "Members of a physics club completely fill a glass tube, closed at one end and about 1 m long, with mercury, close the open end, invert the tube into a dish of mercury and open it (Torricelli's experiment). With the tube held vertical, the height of the mercury column above the mercury surface in the dish is measured as {h0} cm. (ρ<sub>mercury</sub> = 13.6 g/cm³, ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²) Accordingly,",
          "Mitglieder eines Physikclubs füllen ein an einem Ende geschlossenes, etwa 1 m langes Glasrohr vollständig mit Quecksilber, verschließen das offene Ende, stellen das Rohr umgekehrt in eine Schale mit Quecksilber und öffnen es (Torricelli-Versuch). Bei senkrecht gehaltenem Rohr misst die Quecksilbersäule über der Quecksilberoberfläche in der Schale {h0} cm. (ρ<sub>Quecksilber</sub> = 13,6 g/cm³, ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)"),
      },
      { // 4: müze
        text: T(
          "Bir bilim müzesinde sergilenen Torricelli düzeneğinde, bir ucu kapalı ve yaklaşık 1 m uzunluğundaki cam boru cıva dolu bir çanağa ters çevrilmiştir. Boru düşey tutulduğunda cıva sütununun, çanaktaki cıva yüzeyinden yüksekliği {h0} cm ölçülüyor. (d<sub>cıva</sub> = 13,6 g/cm³, d<sub>su</sub> = 1 g/cm³, g = 10 m/s²) Buna göre,",
          "In a Torricelli set-up displayed in a science museum, a glass tube, closed at one end and about 1 m long, is inverted into a dish of mercury. With the tube held vertical, the height of the mercury column above the mercury surface in the dish is measured as {h0} cm. (ρ<sub>mercury</sub> = 13.6 g/cm³, ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²) Accordingly,",
          "In einem in einem Wissenschaftsmuseum ausgestellten Torricelli-Aufbau steht ein an einem Ende geschlossenes, etwa 1 m langes Glasrohr umgekehrt in einer Schale mit Quecksilber. Bei senkrecht gehaltenem Rohr misst die Quecksilbersäule über der Quecksilberoberfläche in der Schale {h0} cm. (ρ<sub>Quecksilber</sub> = 13,6 g/cm³, ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)"),
      },
      { // 5: meteoroloji istasyonu
        text: T(
          "Bir meteoroloji istasyonunda, bir ucu kapalı ve yaklaşık 1 m uzunluğundaki cam boru cıvayla doldurulup cıva dolu bir çanağa ters çevriliyor ve hava basıncı ölçülüyor (Torricelli düzeneği). Boru düşey tutulduğunda cıva sütununun, çanaktaki cıva yüzeyinden yüksekliği {h0} cm bulunuyor. (d<sub>cıva</sub> = 13,6 g/cm³, d<sub>su</sub> = 1 g/cm³, g = 10 m/s²) Buna göre,",
          "At a weather station, a glass tube, closed at one end and about 1 m long, is filled with mercury and inverted into a dish of mercury to measure air pressure (Torricelli set-up). With the tube held vertical, the height of the mercury column above the mercury surface in the dish is found to be {h0} cm. (ρ<sub>mercury</sub> = 13.6 g/cm³, ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²) Accordingly,",
          "In einer Wetterstation wird ein an einem Ende geschlossenes, etwa 1 m langes Glasrohr mit Quecksilber gefüllt und umgekehrt in eine Schale mit Quecksilber gestellt, um den Luftdruck zu messen (Torricelli-Aufbau). Bei senkrecht gehaltenem Rohr beträgt die Höhe der Quecksilbersäule über der Quecksilberoberfläche in der Schale {h0} cm. (ρ<sub>Quecksilber</sub> = 13,6 g/cm³, ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)"),
      },
    ],
  });

  // ---------- 5) Yazılı: kar ayakkabısı (MEB yazılı biçimi, kısmi puanlı, FİZ.9.3.1) ----------
  QB.add({
    id: "yazili-basinc-kar-ayakkabisi",
    subject: "fizik", topic: "basinc", grade: 10, level: 2,
    outcome: "FİZ.9.3.1",
    vars: {
      m: { values: [50, 55, 60, 65, 70, 75, 80] },
      mb: { values: [5, 8, 10, 12, 15] },
      A1: { values: [200, 250, 300, 320, 400] },
      P0: { values: [2.5, 3, 4, 5, 6] },
      G: "(m + mb) * 10",
      P2: "G / (2 * A1 / 10000) / 1000",     // iki ayak üzerinde (kPa)
      P1: "G / (A1 / 10000) / 1000",         // yürürken tek ayak (kPa)
      Amin: "G / (P0 * 1000) * 10000",       // tek kar ayakkabısının en küçük alanı (cm²)
    },
    where: [isInt("P2 * 10"), isInt("Amin"), "Amin >= 1000", "Amin <= 3000"],
    text: T(
      "Kütlesi {m} kg olan bir dağcı, {mb} kg kütleli sırt çantasıyla karlı bir arazide yürüyecektir. Botlarından her birinin kara değen taban alanı {A1} cm²'dir. Bu arazideki kar en çok {P0} kPa'lık basınca dayanabiliyor; basınç bundan büyük olursa ayak kara gömülüyor. (g = 10 m/s²; yük ayaklara eşit dağılır.) Buna göre aşağıdaki soruları cevaplayınız.",
      "A mountaineer of mass {m} kg is going to walk across snowy ground with a backpack of mass {mb} kg. Each of the boots touches the snow over a sole area of {A1} cm². The snow here can withstand a pressure of at most {P0} kPa; if the pressure is greater, the foot sinks in. (g = 10 m/s²; the load is shared equally by the feet.) Answer the following questions.",
      "Ein Bergsteiger der Masse {m} kg will mit einem {mb} kg schweren Rucksack durch verschneites Gelände gehen. Jeder seiner Stiefel berührt den Schnee mit einer Sohlenfläche von {A1} cm². Der Schnee hier hält höchstens einem Druck von {P0} kPa stand; bei größerem Druck sinkt der Fuß ein. (g = 10 m/s²; die Last verteilt sich gleichmäßig auf die Füße.) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "kPa", answer: "P2", decimals: 1,
        text: T("Dağcı iki ayağı üzerinde dururken bir botun kara uyguladığı basınç kaç kPa'dır?",
          "While the mountaineer stands on both feet, what pressure does one boot exert on the snow, in kPa?",
          "Welchen Druck in kPa übt ein Stiefel auf den Schnee aus, während der Bergsteiger auf beiden Füßen steht?"),
        partial: [
          { points: 1, text: T("Toplam ağırlığı çanta dahil doğru bulur: G = ({m} + {mb}) · 10 = {G} N.",
            "Finds the total weight including the backpack: G = ({m} + {mb}) · 10 = {G} N.",
            "Bestimmt die Gesamtgewichtskraft mit Rucksack: G = ({m} + {mb}) · 10 = {G} N.") },
          { points: 1, text: T("Alanı m² cinsine çevirir: {A1} cm² = {=A1/10000} m².",
            "Converts the area to m²: {A1} cm² = {=A1/10000} m².",
            "Rechnet die Fläche in m² um: {A1} cm² = {=A1/10000} m².") },
        ],
        solution: T("G = ({m} + {mb}) · 10 = {G} N. İki ayakta her bota G / 2 = {=G/2} N düşer. A = {A1} cm² = {=A1/10000} m². P = F / A = {=G/2} / {=A1/10000} = {=P2*1000:0} Pa = {P2:1} kPa.",
          "G = ({m} + {mb}) · 10 = {G} N. Standing on both feet, each boot carries G / 2 = {=G/2} N. A = {A1} cm² = {=A1/10000} m². P = F / A = {=G/2} / {=A1/10000} = {=P2*1000:0} Pa = {P2:1} kPa.",
          "G = ({m} + {mb}) · 10 = {G} N. Auf beiden Füßen trägt jeder Stiefel G / 2 = {=G/2} N. A = {A1} cm² = {=A1/10000} m². p = F / A = {=G/2} / {=A1/10000} = {=P2*1000:0} Pa = {P2:1} kPa."),
      },
      {
        kind: "number", points: 2, unit: "kPa", answer: "P1", decimals: 1,
        text: T("Yürürken bir an yalnız bir ayağı yere basmaktadır. Bu anda botun kara uyguladığı basınç kaç kPa'dır?",
          "While walking, at some instant only one foot is on the ground. What pressure does the boot exert on the snow at that instant, in kPa?",
          "Beim Gehen steht in manchen Augenblicken nur ein Fuß auf dem Boden. Welchen Druck in kPa übt der Stiefel in diesem Augenblick auf den Schnee aus?"),
        partial: [{ points: 1, text: T("Tek ayakta ağırlığın tamamının bir bota bindiğini belirtir.",
          "States that on one foot the whole weight rests on one boot.",
          "Gibt an, dass auf einem Fuß die ganze Gewichtskraft auf einem Stiefel lastet.") }],
        solution: T("Tek ayakta kuvvet {G} N'un tamamıdır, alan aynıdır: P = {G} / {=A1/10000} = {=P1*1000:0} Pa = {P1:1} kPa (iki ayaktaki basıncın 2 katı). {if:P1 > P0|Bu değer {P0} kPa'dan büyük olduğu için dağcı botlarla yürürken kara gömülür.|Bu değer {P0} kPa'yı aşmadığı için dağcı gömülmez.}",
          "On one foot the force is the whole {G} N and the area is unchanged: P = {G} / {=A1/10000} = {=P1*1000:0} Pa = {P1:1} kPa (twice the pressure on two feet). {if:P1 > P0|This is more than {P0} kPa, so in boots the mountaineer sinks into the snow while walking.|This does not exceed {P0} kPa, so the mountaineer does not sink in.}",
          "Auf einem Fuß wirkt die ganze Kraft {G} N, die Fläche bleibt gleich: p = {G} / {=A1/10000} = {=P1*1000:0} Pa = {P1:1} kPa (doppelt so groß wie auf zwei Füßen). {if:P1 > P0|Das ist mehr als {P0} kPa; mit Stiefeln sinkt der Bergsteiger beim Gehen ein.|Das ist nicht mehr als {P0} kPa; der Bergsteiger sinkt nicht ein.}"),
      },
      {
        kind: "number", points: 3, unit: "cm²", answer: "Amin", decimals: 0,
        text: T("Dağcı botlarına kar ayakkabısı (geniş tabanlı raket) takıyor. Yürürken kara gömülmemesi için her bir kar ayakkabısının taban alanı en az kaç cm² olmalıdır?",
          "The mountaineer straps snowshoes (wide-soled rackets) onto the boots. What is the minimum sole area of each snowshoe, in cm², so that the mountaineer does not sink into the snow while walking?",
          "Der Bergsteiger schnallt Schneeschuhe (breite Schneeteller) an die Stiefel. Wie groß muss die Fläche jedes Schneeschuhs mindestens sein (in cm²), damit er beim Gehen nicht einsinkt?"),
        partial: [{ points: 1, text: T("Yürürken tek ayağın tüm ağırlığı taşıdığını hesaba katarak A = G / P bağıntısını kurar.",
          "Sets up A = G / P, taking into account that while walking one foot carries the whole weight.",
          "Stellt A = G / p auf und berücksichtigt, dass beim Gehen ein Fuß die ganze Gewichtskraft trägt.") }],
        solution: T("Yürürken bir ayak tüm ağırlığı taşır: A ≥ G / P<sub>0</sub> = {G} / {=P0*1000} = {=Amin/10000} m² = {Amin} cm². (İki ayak düşünülürse yarısı, {=Amin/2} cm² bulunur; bu yürürken yetmez.)",
          "While walking one foot carries the whole weight: A ≥ G / P<sub>0</sub> = {G} / {=P0*1000} = {=Amin/10000} m² = {Amin} cm². (Using two feet gives half of this, {=Amin/2} cm², which is not enough while walking.)",
          "Beim Gehen trägt ein Fuß die ganze Gewichtskraft: A ≥ G / p<sub>0</sub> = {G} / {=P0*1000} = {=Amin/10000} m² = {Amin} cm². (Mit zwei Füßen ergäbe sich die Hälfte, {=Amin/2} cm², was beim Gehen nicht reicht.)"),
      },
      {
        kind: "select", points: 2,
        text: T("Dağcı kar ayakkabılarıyla yürürken sırt çantasını çıkarıp arkadaşına verirse kar ayakkabısının kara uyguladığı basınç nasıl değişir?",
          "If, while walking in snowshoes, the mountaineer takes off the backpack and hands it to a friend, how does the pressure of a snowshoe on the snow change?",
          "Wie ändert sich der Druck eines Schneeschuhs auf den Schnee, wenn der Bergsteiger beim Gehen den Rucksack abnimmt und einem Freund gibt?"),
        change: { before: "(m + mb) / Amin", after: "m / Amin" },
        solution: T("Temas alanı aynı kalır, kuvvet {G} N'dan {=m*10} N'a iner. P = F / A olduğundan basınç azalır.",
          "The contact area stays the same and the force drops from {G} N to {=m*10} N. Since P = F / A, the pressure decreases.",
          "Die Auflagefläche bleibt gleich, die Kraft sinkt von {G} N auf {=m*10} N. Wegen p = F / A wird der Druck kleiner."),
      },
      {
        kind: "text", points: 3,
        text: T("Dağcının kar ayakkabısıyla gömülmeden yürüyebilmesini kuvvet, alan ve basınç kavramlarıyla açıklayınız. Kar ayakkabısının dağcının kara uyguladığı toplam kuvveti değiştirip değiştirmediğini belirtiniz.",
          "Using the ideas of force, area and pressure, explain why the mountaineer can walk in snowshoes without sinking. State whether the snowshoes change the total force the mountaineer exerts on the snow.",
          "Erkläre mit den Begriffen Kraft, Fläche und Druck, warum der Bergsteiger mit Schneeschuhen gehen kann, ohne einzusinken. Gib an, ob die Schneeschuhe die gesamte Kraft des Bergsteigers auf den Schnee verändern."),
        model: T("Dağcının kara uyguladığı kuvvet, ağırlığı olan {G} N'dur ve kar ayakkabısı bu kuvveti değiştirmez (ayakkabıların kütlesi ihmal edilirse). Değişen, kuvvetin dağıldığı alandır: bot tabanı {A1} cm² iken kar ayakkabısı en az {Amin} cm²'dir. P = F / A bağıntısına göre aynı kuvvet daha büyük bir alana dağılınca basınç küçülür; basınç karın taşıyabileceği {P0} kPa'yı aşmadığı için dağcı gömülmez. Yürürken bir an tek ayak yere bastığı için hesap tek ayağa göre yapılmalıdır.",
          "The force the mountaineer exerts on the snow is the weight, {G} N, and the snowshoes do not change it (neglecting their mass). What changes is the area the force is spread over: the boot sole is {A1} cm², a snowshoe at least {Amin} cm². By P = F / A, the same force over a larger area gives a smaller pressure; since the pressure does not exceed the {P0} kPa the snow can carry, the mountaineer does not sink in. Because at times only one foot is on the ground while walking, the calculation must use one foot.",
          "Die Kraft des Bergsteigers auf den Schnee ist seine Gewichtskraft, {G} N; die Schneeschuhe ändern sie nicht (ihre Masse vernachlässigt). Es ändert sich die Fläche, auf die sich die Kraft verteilt: die Stiefelsohle hat {A1} cm², ein Schneeschuh mindestens {Amin} cm². Nach p = F / A ergibt dieselbe Kraft auf größerer Fläche einen kleineren Druck; da der Druck die {P0} kPa, die der Schnee trägt, nicht übersteigt, sinkt der Bergsteiger nicht ein. Weil beim Gehen zeitweise nur ein Fuß aufsetzt, muss mit einem Fuß gerechnet werden."),
        rubric: [
          { points: 1, text: T("Kar ayakkabısının toplam kuvveti (ağırlığı) değiştirmediğini belirtir.",
            "States that the snowshoes do not change the total force (the weight).",
            "Gibt an, dass die Schneeschuhe die Gesamtkraft (Gewichtskraft) nicht ändern.") },
          { points: 1, text: T("Temas alanı büyüyünce P = F / A'ya göre basıncın küçüldüğünü açıklar.",
            "Explains that a larger contact area gives a smaller pressure by P = F / A.",
            "Erklärt, dass eine größere Auflagefläche nach p = F / A einen kleineren Druck ergibt.") },
          { points: 1, text: T("Basıncı karın dayanabileceği değerle karşılaştırır ya da yürürken tek ayağın hesaba katılması gerektiğini belirtir.",
            "Compares the pressure with the value the snow can carry, or states that one foot must be used for walking.",
            "Vergleicht den Druck mit dem Wert, den der Schnee trägt, oder gibt an, dass beim Gehen mit einem Fuß gerechnet werden muss.") },
        ],
      },
    ],
    scenarios: [
      {}, // 1: dağcı
      { // 2: arama kurtarma
        text: T(
          "Kütlesi {m} kg olan bir arama kurtarma görevlisi, {mb} kg kütleli ekipman çantasıyla karlı bir arazide yürüyecektir. Botlarından her birinin kara değen taban alanı {A1} cm²'dir. Bu arazideki kar en çok {P0} kPa'lık basınca dayanabiliyor; basınç bundan büyük olursa ayak kara gömülüyor. (g = 10 m/s²; yük ayaklara eşit dağılır.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A search-and-rescue worker of mass {m} kg is going to walk across snowy ground with an equipment bag of mass {mb} kg. Each of the boots touches the snow over a sole area of {A1} cm². The snow here can withstand a pressure of at most {P0} kPa; if the pressure is greater, the foot sinks in. (g = 10 m/s²; the load is shared equally by the feet.) Answer the following questions.",
          "Ein Bergretter der Masse {m} kg will mit einer {mb} kg schweren Ausrüstungstasche durch verschneites Gelände gehen. Jeder seiner Stiefel berührt den Schnee mit einer Sohlenfläche von {A1} cm². Der Schnee hier hält höchstens einem Druck von {P0} kPa stand; bei größerem Druck sinkt der Fuß ein. (g = 10 m/s²; die Last verteilt sich gleichmäßig auf die Füße.) Beantworte die folgenden Fragen."),
      },
      { // 3: kutup bilim insanı
        text: T(
          "Kütlesi {m} kg olan bir kutup araştırmacısı, {mb} kg kütleli ölçüm cihazlarını taşıyarak karla kaplı bir buzul yüzeyinde yürüyecektir. Botlarından her birinin kara değen taban alanı {A1} cm²'dir. Buradaki kar en çok {P0} kPa'lık basınca dayanabiliyor; basınç bundan büyük olursa ayak kara gömülüyor. (g = 10 m/s²; yük ayaklara eşit dağılır.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A polar researcher of mass {m} kg is going to walk across a snow-covered glacier surface carrying measuring instruments of mass {mb} kg. Each of the boots touches the snow over a sole area of {A1} cm². The snow here can withstand a pressure of at most {P0} kPa; if the pressure is greater, the foot sinks in. (g = 10 m/s²; the load is shared equally by the feet.) Answer the following questions.",
          "Ein Polarforscher der Masse {m} kg will mit {mb} kg schweren Messgeräten über eine schneebedeckte Gletscherfläche gehen. Jeder seiner Stiefel berührt den Schnee mit einer Sohlenfläche von {A1} cm². Der Schnee hier hält höchstens einem Druck von {P0} kPa stand; bei größerem Druck sinkt der Fuß ein. (g = 10 m/s²; die Last verteilt sich gleichmäßig auf die Füße.) Beantworte die folgenden Fragen."),
      },
      { // 4: orman görevlisi
        text: T(
          "Kütlesi {m} kg olan bir orman görevlisi, {mb} kg kütleli yem çuvalıyla karlı bir ormanda yürüyecektir. Botlarından her birinin kara değen taban alanı {A1} cm²'dir. Ormandaki kar en çok {P0} kPa'lık basınca dayanabiliyor; basınç bundan büyük olursa ayak kara gömülüyor. (g = 10 m/s²; yük ayaklara eşit dağılır.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A forest ranger of mass {m} kg is going to walk through a snowy forest with a feed sack of mass {mb} kg. Each of the boots touches the snow over a sole area of {A1} cm². The snow in the forest can withstand a pressure of at most {P0} kPa; if the pressure is greater, the foot sinks in. (g = 10 m/s²; the load is shared equally by the feet.) Answer the following questions.",
          "Ein Förster der Masse {m} kg will mit einem {mb} kg schweren Futtersack durch einen verschneiten Wald gehen. Jeder seiner Stiefel berührt den Schnee mit einer Sohlenfläche von {A1} cm². Der Schnee im Wald hält höchstens einem Druck von {P0} kPa stand; bei größerem Druck sinkt der Fuß ein. (g = 10 m/s²; die Last verteilt sich gleichmäßig auf die Füße.) Beantworte die folgenden Fragen."),
      },
      { // 5: fotoğrafçı
        text: T(
          "Kütlesi {m} kg olan bir doğa fotoğrafçısı, {mb} kg kütleli kamera ekipmanıyla karlı bir vadide yürüyecektir. Botlarından her birinin kara değen taban alanı {A1} cm²'dir. Vadideki kar en çok {P0} kPa'lık basınca dayanabiliyor; basınç bundan büyük olursa ayak kara gömülüyor. (g = 10 m/s²; yük ayaklara eşit dağılır.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A nature photographer of mass {m} kg is going to walk through a snowy valley with camera equipment of mass {mb} kg. Each of the boots touches the snow over a sole area of {A1} cm². The snow in the valley can withstand a pressure of at most {P0} kPa; if the pressure is greater, the foot sinks in. (g = 10 m/s²; the load is shared equally by the feet.) Answer the following questions.",
          "Ein Naturfotograf der Masse {m} kg will mit einer {mb} kg schweren Kameraausrüstung durch ein verschneites Tal gehen. Jeder seiner Stiefel berührt den Schnee mit einer Sohlenfläche von {A1} cm². Der Schnee im Tal hält höchstens einem Druck von {P0} kPa stand; bei größerem Druck sinkt der Fuß ein. (g = 10 m/s²; die Last verteilt sich gleichmäßig auf die Füße.) Beantworte die folgenden Fragen."),
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-basinc-akvaryum-sehpa-ayak": {
      tr: [
        "Suyun hacmi: V = {L} · {W} · {hs} = {=L*W*hs} cm³ = {mw} L. d<sub>su</sub> = 1 g/cm³ olduğundan suyun kütlesi {mw} kg'dır.",
        "Zemine binen toplam kütle: su + boş akvaryum + sehpa = {mw} + {mg} + {mt} = {=mw+mg+mt} kg. Toplam ağırlık: G = {=mw+mg+mt} · 10 = {G} N.",
        "Yük dört ayağa eşit dağılır: bir ayağın kuvveti F = {G} / 4 = {=G/4} N.",
        "Ayağın alanı: A = {a} cm² = {=a/10000} m². Basınç: P = F / A = {=G/4} / {=a/10000} = {=P*1000} Pa = {P} kPa.",
        "(Sık hatalar: sehpanın kendi ağırlığını ya da suyu unutmak; dörde bölmemek; kütleyi (kg) kuvvet gibi kullanmak.)",
      ],
      en: [
        "Volume of water: V = {L} · {W} · {hs} = {=L*W*hs} cm³ = {mw} L. Since ρ<sub>water</sub> = 1 g/cm³, the water has a mass of {mw} kg.",
        "Total mass resting on the floor: water + empty aquarium + stand = {mw} + {mg} + {mt} = {=mw+mg+mt} kg. Total weight: G = {=mw+mg+mt} · 10 = {G} N.",
        "The load is shared equally by four legs: force on one leg F = {G} / 4 = {=G/4} N.",
        "Leg area: A = {a} cm² = {=a/10000} m². Pressure: P = F / A = {=G/4} / {=a/10000} = {=P*1000} Pa = {P} kPa.",
        "(Common mistakes: forgetting the stand's own weight or the water; not dividing by four; using the mass in kg as a force.)",
      ],
      de: [
        "Wasservolumen: V = {L} · {W} · {hs} = {=L*W*hs} cm³ = {mw} L. Wegen ρ<sub>Wasser</sub> = 1 g/cm³ hat das Wasser die Masse {mw} kg.",
        "Gesamtmasse auf dem Boden: Wasser + leeres Aquarium + Gestell = {mw} + {mg} + {mt} = {=mw+mg+mt} kg. Gesamtgewichtskraft: G = {=mw+mg+mt} · 10 = {G} N.",
        "Die Last verteilt sich gleichmäßig auf vier Beine: Kraft auf ein Bein F = {G} / 4 = {=G/4} N.",
        "Fläche eines Beins: A = {a} cm² = {=a/10000} m². Druck: p = F / A = {=G/4} / {=a/10000} = {=P*1000} Pa = {P} kPa.",
        "(Häufige Fehler: die Eigengewichtskraft des Gestells oder das Wasser vergessen; nicht durch vier teilen; die Masse in kg als Kraft verwenden.)",
      ],
    },
    "fiz9-basinc-su-deposu-musluk": {
      tr: [
        "Durgun sıvıda basınç, noktanın sıvının serbest yüzeyinden derinliğine bağlıdır: P = h · d · g. Burada serbest yüzey deponun su yüzeyidir; borular kapları birbirine bağlar.",
        "Su yüzeyinin yerden yüksekliği: {Hb} + {hw} = {H} m.",
        "Musluğun yerden yüksekliği: {k} kat · 3 m + 1 m = {y} m.",
        "Derinlik: h = {H} − {y} = {=H-y} m. P = {=H-y} · 1000 · 10 = {=P*1000} Pa = {P} kPa.",
        "(Sık hatalar: derinliği depo tabanından ölçmek; musluğun yerden yüksekliğini derinlik sanmak; zemin seviyesindeki basıncı vermek.)",
      ],
      en: [
        "In a liquid at rest the pressure depends on the depth below the free surface: P = h · ρ · g. Here the free surface is the water surface in the tank; the pipes connect the vessels.",
        "Height of the water surface above the ground: {Hb} + {hw} = {H} m.",
        "Height of the tap above the ground: {k} storeys · 3 m + 1 m = {y} m.",
        "Depth: h = {H} − {y} = {=H-y} m. P = {=H-y} · 1000 · 10 = {=P*1000} Pa = {P} kPa.",
        "(Common mistakes: measuring the depth from the bottom of the tank; taking the tap's height as the depth; giving the pressure at ground level.)",
      ],
      de: [
        "In einer ruhenden Flüssigkeit hängt der Druck von der Tiefe unter der freien Oberfläche ab: p = h · ρ · g. Die freie Oberfläche ist hier die Wasseroberfläche im Behälter; die Rohre verbinden die Gefäße.",
        "Höhe der Wasseroberfläche über dem Boden: {Hb} + {hw} = {H} m.",
        "Höhe des Hahns über dem Boden: {k} Stockwerke · 3 m + 1 m = {y} m.",
        "Tiefe: h = {H} − {y} = {=H-y} m. p = {=H-y} · 1000 · 10 = {=P*1000} Pa = {P} kPa.",
        "(Häufige Fehler: die Tiefe vom Behälterboden aus messen; die Höhe des Hahns für die Tiefe halten; den Druck auf Bodenhöhe angeben.)",
      ],
    },
    "fiz9-basinc-kap-taban-kuvvet-siralama": {
      tr: [
        "Sıvının tabana uyguladığı basınç P = h · d · g, basınç kuvveti F = P · A = h · d · g · A'dır. Bu kuvvet kabın biçimine, yani kaptaki sıvının ağırlığına bağlı değildir: ağzı geniş kapta F sıvının ağırlığından küçük, ağzı dar kapta büyüktür.",
        "F<sub>K</sub> = {hK} · {dK} · {AK} / 100 = {FK} N (sıvının ağırlığı {=mK/100} N).",
        "F<sub>L</sub> = {hL} · {dL} · {AL} / 100 = {FL} N (sıvının ağırlığı {=mL/100} N).",
        "F<sub>M</sub> = {hM} · {dM} · {AM} / 100 = {FM} N (sıvının ağırlığı {=mM/100} N).",
        "(h cm, d g/cm³, A cm² alınınca h · d · A gram-kuvvet sayısını verir; g = 10 m/s² ile 100'e bölmek N'a çevirir.) Sık hatalar: tabandaki kuvveti sıvının ağırlığı sanmak; yalnız basınca (h · d) ya da yalnız yüksekliğe bakmak.",
      ],
      en: [
        "The liquid exerts a pressure P = h · ρ · g on the base, so the force is F = P · A = h · ρ · g · A. This force does not depend on the shape of the container, i.e. on the weight of the liquid in it: in a container that widens upwards F is less than the liquid's weight, in one that narrows upwards it is greater.",
        "F<sub>K</sub> = {hK} · {dK} · {AK} / 100 = {FK} N (weight of the liquid {=mK/100} N).",
        "F<sub>L</sub> = {hL} · {dL} · {AL} / 100 = {FL} N (weight of the liquid {=mL/100} N).",
        "F<sub>M</sub> = {hM} · {dM} · {AM} / 100 = {FM} N (weight of the liquid {=mM/100} N).",
        "(With h in cm, ρ in g/cm³ and A in cm², h · ρ · A is a mass in grams; with g = 10 m/s², dividing by 100 gives newtons.) Common mistakes: taking the force on the base to be the weight of the liquid; looking only at the pressure (h · ρ) or only at the height.",
      ],
      de: [
        "Die Flüssigkeit übt auf den Boden den Druck p = h · ρ · g aus, die Druckkraft ist F = p · A = h · ρ · g · A. Sie hängt nicht von der Gefäßform ab, also nicht von der Gewichtskraft der Flüssigkeit: In einem nach oben weiteren Gefäß ist F kleiner, in einem nach oben engeren größer als die Gewichtskraft der Flüssigkeit (hydrostatisches Paradoxon).",
        "F<sub>K</sub> = {hK} · {dK} · {AK} / 100 = {FK} N (Gewichtskraft der Flüssigkeit {=mK/100} N).",
        "F<sub>L</sub> = {hL} · {dL} · {AL} / 100 = {FL} N (Gewichtskraft der Flüssigkeit {=mL/100} N).",
        "F<sub>M</sub> = {hM} · {dM} · {AM} / 100 = {FM} N (Gewichtskraft der Flüssigkeit {=mM/100} N).",
        "(Mit h in cm, ρ in g/cm³ und A in cm² ist h · ρ · A eine Masse in Gramm; mit g = 10 m/s² ergibt die Division durch 100 Newton.) Häufige Fehler: die Bodenkraft für die Gewichtskraft der Flüssigkeit halten; nur auf den Druck (h · ρ) oder nur auf die Höhe achten.",
      ],
    },
    "fiz9-basinc-torricelli-yargi": {
      tr: [
        "Borudaki cıvanın üstünde boşluk (yaklaşık vakum) vardır. Çanaktaki cıva yüzeyi hizasında, sütunun basıncı açık hava basıncını dengeler: P<sub>0</sub> = h · d<sub>cıva</sub> · g. Bu yüzden sütunun düşey yüksekliği yalnız açık hava basıncına ve sıvının özkütlesine bağlıdır; borunun kesitine, eğimine ve ne kadar daldırıldığına bağlı değildir.",
        "I. " + chain("a1", ["Eğik boruda cıvanın boru boyunca uzunluğu artar ama düşey yüksekliği {h0} cm kalır", "Sıvı sütununun basıncı yalnız yüksekliğe ve özkütleye bağlıdır, kesit alanına bağlı değildir; kalın boruda da düşey yükseklik {h0} cm olur", "Boru daldırılınca borudaki cıva yüzeyi de aynı ölçüde yükselir; çanaktaki yüzeyden yükseklik {h0} cm kalır"]) + " → I. yargı {if:s1|doğru|yanlış}.",
        "II. Aynı basıncı dengelemek için h · d sabit kalmalıdır: h<sub>su</sub> = {h0} cm · 13,6 / 1 ≈ {=13.6*h0:0} cm ≈ {hw:1} m. Su cıvadan çok daha uzun bir sütun oluşturur → II. yargı {if:s2|doğru|yanlış}.",
        "III. " + chain("a3", ["Yükseklere çıkıldıkça üstteki hava sütunu kısalır, açık hava basıncı azalır; cıva sütunu kısalır", "P<sub>0</sub> = 13600 · 10 · {=h0/100} = {=P*1000:0} Pa ≈ {P:1} kPa. {P76:1} kPa, sütunun 76 cm olduğu deniz seviyesindeki değerdir; açık hava basıncı her yerde aynı değildir"]) + " → III. yargı {if:s3|doğru|yanlış}.",
      ],
      en: [
        "Above the mercury in the tube there is empty space (an almost perfect vacuum). At the level of the mercury surface in the dish, the pressure of the column balances the atmospheric pressure: P<sub>0</sub> = h · ρ<sub>mercury</sub> · g. So the vertical height of the column depends only on the atmospheric pressure and the density of the liquid, not on the cross-section or tilt of the tube or on how deep it is pushed in.",
        "I. " + chain("a1", ["In the tilted tube the length of mercury along the tube increases, but its vertical height stays {h0} cm", "The pressure of a liquid column depends only on its height and density, not on its cross-sectional area; in the wider tube the vertical height is also {h0} cm", "When the tube is pushed in, the mercury level inside rises by the same amount; the height above the dish surface stays {h0} cm"]) + " → statement I is {if:s1|true|false}.",
        "II. To balance the same pressure h · ρ must stay the same: h<sub>water</sub> = {h0} cm · 13.6 / 1 ≈ {=13.6*h0:0} cm ≈ {hw:1} m. Water forms a much longer column than mercury → statement II is {if:s2|true|false}.",
        "III. " + chain("a3", ["Higher up the air column above is shorter and the atmospheric pressure is lower; the mercury column becomes shorter", "P<sub>0</sub> = 13600 · 10 · {=h0/100} = {=P*1000:0} Pa ≈ {P:1} kPa. {P76:1} kPa is the sea-level value, where the column is 76 cm; atmospheric pressure is not the same everywhere"]) + " → statement III is {if:s3|true|false}.",
      ],
      de: [
        "Über dem Quecksilber im Rohr ist ein leerer Raum (nahezu Vakuum). In Höhe der Quecksilberoberfläche in der Schale hält der Druck der Säule dem Luftdruck das Gleichgewicht: p<sub>0</sub> = h · ρ<sub>Quecksilber</sub> · g. Die senkrechte Höhe der Säule hängt daher nur vom Luftdruck und von der Dichte der Flüssigkeit ab, nicht vom Querschnitt, von der Neigung oder von der Eintauchtiefe des Rohres.",
        "I. " + chain("a1", ["Im geneigten Rohr wird die Quecksilbersäule entlang des Rohres länger, ihre senkrechte Höhe bleibt aber {h0} cm", "Der Druck einer Flüssigkeitssäule hängt nur von ihrer Höhe und Dichte ab, nicht von der Querschnittsfläche; auch im dickeren Rohr ist die senkrechte Höhe {h0} cm", "Beim tieferen Eintauchen steigt der Quecksilberspiegel im Rohr um denselben Betrag; die Höhe über der Oberfläche in der Schale bleibt {h0} cm"]) + " → Aussage I ist {if:s1|richtig|falsch}.",
        "II. Um denselben Druck auszugleichen, muss h · ρ gleich bleiben: h<sub>Wasser</sub> = {h0} cm · 13,6 / 1 ≈ {=13.6*h0:0} cm ≈ {hw:1} m. Wasser bildet eine viel längere Säule als Quecksilber → Aussage II ist {if:s2|richtig|falsch}.",
        "III. " + chain("a3", ["In größerer Höhe ist die darüberliegende Luftsäule kürzer und der Luftdruck kleiner; die Quecksilbersäule wird kürzer", "p<sub>0</sub> = 13600 · 10 · {=h0/100} = {=P*1000:0} Pa ≈ {P:1} kPa. {P76:1} kPa ist der Wert auf Meereshöhe, wo die Säule 76 cm hoch ist; der Luftdruck ist nicht überall gleich"]) + " → Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
  });
})();
