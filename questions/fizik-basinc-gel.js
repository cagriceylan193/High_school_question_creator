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

  // Sehpa üstünde sıvı dolu kap şekli: legs = ayak sayısı (0: taban plakası), cls = sıvı rengi, adlar
  function sehpaSekli(f, o) {
    const s = f.svg(340, 218), x0 = 70, x1 = 270, yt = 130, yg = 176, H = 90, k = Math.min(1.6, 80 / o.hs), lh = o.hs * k;
    s.add(f.line(20, yg, 320, yg, "ln thick"), f.polyline([[x0, yt - H], [x0, yt], [x1, yt], [x1, yt - H]], "ln"), f.rect(x0, yt - lh, x1 - x0, lh, o.cls || "liq"));
    if (o.legs) {
      s.add(f.rect(x0 - 12, yt, x1 - x0 + 24, 8, "obj"));
      const xs = o.legs === 3 ? [x0 + 6, (x0 + x1) / 2, x1 - 6] : [x0 + 6, x0 + 70, x1 - 70, x1 - 6];
      xs.forEach((x) => s.add(f.line(x, yt + 8, x, yg, "ln thick")));
      s.add(f.text((x0 + x1) / 2, yt + 30, f.t({ tr: "sehpa: ", en: "stand: ", de: "Gestell: " }) + f.n(o.mt) + " kg", { size: 11, halo: true }), f.text((x0 + x1) / 2, yg + 16, o.aEt, { size: 11, cls: "mut", halo: true }));
    } else {
      s.add(f.rect(x0 - 24, yt, x1 - x0 + 48, 10, "obj"), f.text((x0 + x1) / 2, yt + 28, f.t({ tr: "plaka: ", en: "plate: ", de: "Platte: " }) + f.n(o.mt) + " kg", { size: 11, halo: true }), f.dimH(x0 - 24, x1 + 24, yg + 6, o.aEt, true));
    }
    s.add(f.text((x0 + x1) / 2, yt - lh / 2, o.sivi, { halo: true }), f.text((x0 + x1) / 2, yt - H - 10, "L × W = " + f.n(o.L) + " × " + f.n(o.W) + " cm", { size: 11, cls: "mut", halo: true }), f.dimV(x0 - 14, yt - lh, yt, f.n(o.hs) + " cm", true), f.text(x1 - 8, yt - H + 14, f.t({ tr: "boş kap: ", en: "empty tank: ", de: "leerer Behälter: " }) + f.n(o.mg) + " kg", { a: "end", size: 11, halo: true }));
    return s;
  }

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
    figure: (v, f) => sehpaSekli(f, { hs: v.hs, L: v.L, W: v.W, mg: v.mg, mt: v.mt, legs: 4, sivi: f.t({ tr: "su", en: "water", de: "Wasser" }), aEt: f.t({ tr: "her ayak: ", en: "each leg: ", de: "jedes Bein: " }) + v.a + " cm²" }),
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: undefined,
    },
    scenarios: [
      {}, // 1: akvaryum
      { // 2: zeytinyağı atölyesi; suyun yerine özkütlesi farklı sıvı
        vars: { L: { values: [60, 80, 100, 120] }, W: { values: [30, 40, 50] }, hs: { values: [30, 35, 40, 45, 50] }, mg: { values: [20, 25, 30, 35, 40] }, mt: { values: [15, 20, 25, 30, 40] }, a: { values: [9, 16, 20, 25, 36] }, r: { values: [0.8, 0.9, 1.2, 1.25] },
          mw: "L * W * hs * r / 1000", G: "(mw + mg + mt) * 10", P: "G / 4 / (a / 10000) / 1000",
          d1: "(L * W * hs / 1000 + mg + mt) * 10 / 4 / (a / 10000) / 1000", d2: "G / (a / 10000) / 1000", d3: "(mg + mt) * 10 / 4 / (a / 10000) / 1000", d4: "P / 10" },
        where: [isInt("mw"), "mw <= 300", isInt("P"), "P >= 30", ...distinct(["P", "d1", "d2", "d3", "d4"], 0)],
        answer: "P", decimals: 0, unit: "kPa",
        distractors: ["d1", "d2", "d3", "d4"],
        figure: (v, f) => sehpaSekli(f, { hs: v.hs, L: v.L, W: v.W, mg: v.mg, mt: v.mt, legs: 4, cls: "liq2", sivi: f.t({ tr: "yağ ", en: "oil ", de: "Öl " }) + f.n(v.r) + " g/cm³", aEt: f.t({ tr: "her ayak: ", en: "each leg: ", de: "jedes Bein: " }) + v.a + " cm²" }),
        text: T(
          "Bir zeytinyağı atölyesinde, özkütlesi {r} g/cm³ olan yağla dolu bir cam depo dört ayaklı bir sehpanın üzerine konuyor. Deponun iç taban boyutları {L} cm × {W} cm'dir ve yağ {hs} cm yüksekliğindedir. Boş deponun kütlesi {mg} kg, sehpanın kütlesi {mt} kg'dır. Sehpanın her ayağının zemine değen alanı {a} cm²'dir. Bir ayağın zemine uyguladığı basınç kaç kPa'dır? (g = 10 m/s²)",
          "In an olive-oil workshop, a glass tank filled with oil of density {r} g/cm³ is placed on a four-legged stand. The inside base of the tank measures {L} cm × {W} cm and the oil is {hs} cm deep. The empty tank has a mass of {mg} kg and the stand a mass of {mt} kg. Each leg of the stand touches the floor over an area of {a} cm². What pressure does one leg exert on the floor, in kPa? (g = 10 m/s²)",
          "In einer Olivenölwerkstatt wird ein Glastank, gefüllt mit Öl der Dichte {r} g/cm³, auf ein Gestell mit vier Beinen gestellt. Die Innenmaße der Bodenfläche betragen {L} cm × {W} cm, das Öl steht {hs} cm hoch. Der leere Tank hat die Masse {mg} kg, das Gestell {mt} kg. Jedes Bein berührt den Boden auf einer Fläche von {a} cm². Welchen Druck übt ein Bein auf den Boden aus, in kPa? (g = 10 m/s²)"),
        steps: T(
          ["Yağın kütlesi: V = {L} · {W} · {hs} = {=L*W*hs} cm³ ve d = {r} g/cm³ olduğundan m = {=L*W*hs} · {r} / 1000 = {mw} kg (suyun özkütlesi kullanılmaz).", "Toplam kütle {=mw+mg+mt} kg; ağırlık G = {G} N. Dört ayağa eşit dağılır: F = {G} / 4 = {=G/4} N.", "P = F / A = {=G/4} / {=a/10000} = {=P*1000} Pa = {P} kPa."],
          ["Mass of the oil: V = {L} · {W} · {hs} = {=L*W*hs} cm³ and ρ = {r} g/cm³, so m = {=L*W*hs} · {r} / 1000 = {mw} kg (the density of water is not used).", "Total mass {=mw+mg+mt} kg; weight G = {G} N, shared equally by four legs: F = {G} / 4 = {=G/4} N.", "p = F / A = {=G/4} / {=a/10000} = {=P*1000} Pa = {P} kPa."],
          ["Masse des Öls: V = {L} · {W} · {hs} = {=L*W*hs} cm³ und ρ = {r} g/cm³, also m = {=L*W*hs} · {r} / 1000 = {mw} kg (die Dichte von Wasser wird nicht benutzt).", "Gesamtmasse {=mw+mg+mt} kg; Gewicht G = {G} N, gleichmäßig auf vier Beine verteilt: F = {G} / 4 = {=G/4} N.", "p = F / A = {=G/4} / {=a/10000} = {=P*1000} Pa = {P} kPa."]),
      },
      { // 3: kamp su deposu; üç ayaklı sehpa
        vars: { L: { values: [60, 80, 100, 120] }, W: { values: [30, 40, 50] }, hs: { values: [30, 35, 40, 45, 50] }, mg: { values: [20, 25, 30, 35, 40] }, mt: { values: [15, 20, 25, 30, 40] }, a: { values: [9, 16, 20, 25, 36] },
          mw: "L * W * hs / 1000", G: "(mw + mg + mt) * 10", P: "G / 3 / (a / 10000) / 1000",
          d1: "G / 4 / (a / 10000) / 1000", d2: "G / (a / 10000) / 1000", d3: "(mg + mt) * 10 / 3 / (a / 10000) / 1000", d4: "P / 10" },
        where: [isInt("mw"), "mw <= 300", isInt("P"), "P >= 40", ...distinct(["P", "d1", "d2", "d3", "d4"], 0)],
        answer: "P", decimals: 0, unit: "kPa",
        distractors: ["d1", "d2", "d3", "d4"],
        figure: (v, f) => sehpaSekli(f, { hs: v.hs, L: v.L, W: v.W, mg: v.mg, mt: v.mt, legs: 3, sivi: f.t({ tr: "su", en: "water", de: "Wasser" }), aEt: f.t({ tr: "her ayak: ", en: "each leg: ", de: "jedes Bein: " }) + v.a + " cm²" }),
        text: T(
          "Bir kampta, su dolu plastik bir depo üç ayaklı bir demir sehpanın üzerine konuyor. Deponun iç taban boyutları {L} cm × {W} cm'dir ve içinde {hs} cm yüksekliğinde su vardır. Boş deponun (kapak dahil) kütlesi {mg} kg, sehpanın kütlesi {mt} kg'dır. Sehpanın her ayağının zemine değen alanı {a} cm²'dir. Bir ayağın zemine uyguladığı basınç kaç kPa'dır? (g = 10 m/s²)",
          "At a camp, a plastic tank full of water is placed on a three-legged iron stand. The inside base of the tank measures {L} cm × {W} cm and the water is {hs} cm deep. The empty tank (lid included) has a mass of {mg} kg and the stand a mass of {mt} kg. Each leg touches the floor over an area of {a} cm². What pressure does one leg exert on the floor, in kPa? (g = 10 m/s²)",
          "Auf einem Zeltplatz wird ein mit Wasser gefüllter Kunststofftank auf ein dreibeiniges Eisengestell gestellt. Die Innenmaße der Bodenfläche betragen {L} cm × {W} cm, das Wasser steht {hs} cm hoch. Der leere Tank (mit Deckel) hat die Masse {mg} kg, das Gestell {mt} kg. Jedes Bein berührt den Boden auf einer Fläche von {a} cm². Welchen Druck übt ein Bein auf den Boden aus, in kPa? (g = 10 m/s²)"),
        steps: T(
          ["Suyun kütlesi: V = {L} · {W} · {hs} = {=L*W*hs} cm³ = {mw} L ⇒ {mw} kg. Toplam kütle {=mw+mg+mt} kg, ağırlık G = {G} N.", "Sehpa <b>üç</b> ayaklıdır; yük üç ayağa eşit dağılır: F = {G} / 3 = {=G/3} N.", "P = F / A = {=G/3} / {=a/10000} = {=P*1000} Pa = {P} kPa."],
          ["Mass of the water: V = {L} · {W} · {hs} = {=L*W*hs} cm³ = {mw} L ⇒ {mw} kg. Total mass {=mw+mg+mt} kg, weight G = {G} N.", "The stand has <b>three</b> legs; the load is shared equally: F = {G} / 3 = {=G/3} N.", "p = F / A = {=G/3} / {=a/10000} = {=P*1000} Pa = {P} kPa."],
          ["Masse des Wassers: V = {L} · {W} · {hs} = {=L*W*hs} cm³ = {mw} L ⇒ {mw} kg. Gesamtmasse {=mw+mg+mt} kg, Gewicht G = {G} N.", "Das Gestell hat <b>drei</b> Beine; die Last verteilt sich gleichmäßig: F = {G} / 3 = {=G/3} N.", "p = F / A = {=G/3} / {=a/10000} = {=P*1000} Pa = {P} kPa."]),
      },
      { // 4: teşhir kutusu; ayak yerine taban plakası, tüm yük plakanın alanına
        vars: { L: { values: [60, 80, 100, 120] }, W: { values: [30, 40, 50] }, hs: { values: [30, 35, 40, 45, 50] }, mg: { values: [20, 25, 30, 35, 40] }, mt: { values: [15, 20, 25, 30, 40] }, Ap: { values: [4000, 5000, 6000, 8000, 10000] },
          mw: "L * W * hs / 1000", G: "(mw + mg + mt) * 10", P: "G / (Ap / 10000) / 1000",
          d1: "G / (L * W / 10000) / 1000", d2: "(mw + mg) * 10 / (Ap / 10000) / 1000", d3: "(mw + mt) * 10 / (Ap / 10000) / 1000", d4: "P / 10" },
        where: [isInt("mw"), "mw <= 300", "Ap >= L * W", "abs(P * 100 - round(P * 100)) < 0.000001", "P >= 1", ...distinct(["P", "d1", "d2", "d3", "d4"], 2)],
        answer: "P", decimals: 2, unit: "kPa",
        distractors: ["d1", "d2", "d3", "d4"],
        figure: (v, f) => sehpaSekli(f, { hs: v.hs, L: v.L, W: v.W, mg: v.mg, mt: v.mt, legs: 0, sivi: f.t({ tr: "su", en: "water", de: "Wasser" }), aEt: "A = " + f.n(v.Ap) + " cm²" }),
        text: T(
          "Bir evcil hayvan mağazasında, su dolu büyük bir cam teşhir kutusu, zemine tam oturan düz bir taban plakasının üzerine konuyor. Kutunun iç taban boyutları {L} cm × {W} cm'dir ve içinde {hs} cm yüksekliğinde su vardır. Boş kutunun kütlesi {mg} kg, plakanın kütlesi {mt} kg'dır; plakanın zemine değen alanı {Ap} cm²'dir. Plakanın zemine uyguladığı basınç kaç kPa'dır? (g = 10 m/s²)",
          "In a pet shop, a large glass display box full of water stands on a flat base plate lying fully on the floor. The inside base of the box measures {L} cm × {W} cm and the water is {hs} cm deep. The empty box has a mass of {mg} kg and the plate a mass of {mt} kg; the plate touches the floor over an area of {Ap} cm². What pressure does the plate exert on the floor, in kPa? (g = 10 m/s²)",
          "In einer Tierhandlung steht ein großer, mit Wasser gefüllter Glasbehälter auf einer ebenen Bodenplatte, die vollflächig auf dem Boden liegt. Die Innenmaße der Bodenfläche betragen {L} cm × {W} cm, das Wasser steht {hs} cm hoch. Der leere Behälter hat die Masse {mg} kg, die Platte {mt} kg; die Platte berührt den Boden auf einer Fläche von {Ap} cm². Welchen Druck übt die Platte auf den Boden aus, in kPa? (g = 10 m/s²)"),
        steps: T(
          ["Suyun kütlesi {mw} kg (V = {=L*W*hs} cm³). Zemine binen toplam kütle: su + kutu + plaka = {mw} + {mg} + {mt} = {=mw+mg+mt} kg ⇒ G = {G} N.", "Yük, kutunun taban alanına değil, <b>plakanın zemine değen alanına</b> yayılır: A = {Ap} cm² = {=Ap/10000} m².", "P = G / A = {G} / {=Ap/10000} = {=P*1000} Pa = {P:2} kPa."],
          ["Mass of the water {mw} kg (V = {=L*W*hs} cm³). Total mass on the floor: water + box + plate = {mw} + {mg} + {mt} = {=mw+mg+mt} kg ⇒ G = {G} N.", "The load spreads over the <b>area of the plate touching the floor</b>, not over the base of the box: A = {Ap} cm² = {=Ap/10000} m².", "p = G / A = {G} / {=Ap/10000} = {=P*1000} Pa = {P:2} kPa."],
          ["Masse des Wassers {mw} kg (V = {=L*W*hs} cm³). Gesamtmasse auf dem Boden: Wasser + Behälter + Platte = {mw} + {mg} + {mt} = {=mw+mg+mt} kg ⇒ G = {G} N.", "Die Last verteilt sich auf die <b>Auflagefläche der Platte</b>, nicht auf die Grundfläche des Behälters: A = {Ap} cm² = {=Ap/10000} m².", "p = G / A = {G} / {=Ap/10000} = {=P*1000} Pa = {P:2} kPa."]),
      },
      { // 5: sera teknesi; su boşaltılınca ayak basıncındaki azalma
        vars: { L: { values: [60, 80, 100, 120] }, W: { values: [30, 40, 50] }, hs: { values: [30, 35, 40, 45, 50] }, mg: { values: [20, 25, 30, 35, 40] }, mt: { values: [15, 20, 25, 30, 40] }, a: { values: [9, 16, 20, 25, 36] }, ho: { values: [5, 10, 15, 20] },
          mw: "L * W * hs / 1000", dm: "L * W * ho / 1000", G: "(mw + mg + mt) * 10", P: "dm * 10 / 4 / (a / 10000) / 1000",
          d1: "dm * 10 / (a / 10000) / 1000", d2: "(G - dm * 10) / 4 / (a / 10000) / 1000", d3: "G / 4 / (a / 10000) / 1000", d4: "P / 10" },
        where: [isInt("mw"), "mw <= 300", isInt("dm"), "hs > ho + 10", "abs(P * 10 - round(P * 10)) < 0.000001", "P >= 5", ...distinct(["P", "d1", "d2", "d3", "d4"], 1)],
        answer: "P", decimals: 1, unit: "kPa",
        distractors: ["d1", "d2", "d3", "d4"],
        figure: (v, f) => sehpaSekli(f, { hs: v.hs, L: v.L, W: v.W, mg: v.mg, mt: v.mt, legs: 4, sivi: f.t({ tr: "su (" + v.ho + " cm boşaltılacak)", en: "water (" + v.ho + " cm to be drained)", de: "Wasser (" + v.ho + " cm werden abgelassen)" }), aEt: f.t({ tr: "her ayak: ", en: "each leg: ", de: "jedes Bein: " }) + v.a + " cm²" }),
        text: T(
          "Bir sera işletmesinde, su dolu bir sulama teknesi dört ayaklı bir çelik sehpanın üzerinde duruyor. Teknenin iç taban boyutları {L} cm × {W} cm'dir ve içinde {hs} cm yüksekliğinde su vardır. Boş teknenin kütlesi {mg} kg, sehpanın kütlesi {mt} kg'dır. Sehpanın her ayağının zemine değen alanı {a} cm²'dir. Tekneden sulama için su yüksekliği {ho} cm azalıncaya kadar su boşaltılıyor. Sehpanın bir ayağının zemine uyguladığı basınç kaç kPa azalır? (g = 10 m/s²)",
          "In a greenhouse a water-filled irrigation trough stands on a four-legged steel stand. The inside base of the trough measures {L} cm × {W} cm and the water is {hs} cm deep. The empty trough has a mass of {mg} kg and the stand a mass of {mt} kg. Each leg touches the floor over an area of {a} cm². Water is drained for irrigation until the water level has fallen by {ho} cm. By how many kPa does the pressure exerted by one leg on the floor decrease? (g = 10 m/s²)",
          "In einem Gewächshaus steht ein mit Wasser gefüllter Bewässerungstrog auf einem vierbeinigen Stahlgestell. Die Innenmaße der Bodenfläche betragen {L} cm × {W} cm, das Wasser steht {hs} cm hoch. Der leere Trog hat die Masse {mg} kg, das Gestell {mt} kg. Jedes Bein berührt den Boden auf einer Fläche von {a} cm². Für die Bewässerung wird so viel Wasser abgelassen, dass der Wasserspiegel um {ho} cm sinkt. Um wie viel kPa nimmt der Druck eines Beins auf den Boden ab? (g = 10 m/s²)"),
        steps: T(
          ["Boşaltılan suyun hacmi: V = {L} · {W} · {ho} = {=L*W*ho} cm³ = {dm} L ⇒ kütlesi {dm} kg, ağırlığı {=dm*10} N.", "Bu ağırlık azalması dört ayağa eşit dağılır: ΔF = {=dm*10} / 4 = {=dm*10/4} N.", "ΔP = ΔF / A = {=dm*10/4} / {=a/10000} = {=P*1000} Pa = {P:1} kPa. (Toplam basıncı değil, <b>azalmayı</b> soruyor; sehpa ve boş tekne değişmez.)"],
          ["Volume of the drained water: V = {L} · {W} · {ho} = {=L*W*ho} cm³ = {dm} L ⇒ mass {dm} kg, weight {=dm*10} N.", "This loss of weight is shared equally by the four legs: ΔF = {=dm*10} / 4 = {=dm*10/4} N.", "Δp = ΔF / A = {=dm*10/4} / {=a/10000} = {=P*1000} Pa = {P:1} kPa. (The question asks for the <b>decrease</b>, not the total pressure; the stand and the empty trough do not change.)"],
          ["Volumen des abgelassenen Wassers: V = {L} · {W} · {ho} = {=L*W*ho} cm³ = {dm} L ⇒ Masse {dm} kg, Gewicht {=dm*10} N.", "Diese Gewichtsabnahme verteilt sich gleichmäßig auf die vier Beine: ΔF = {=dm*10} / 4 = {=dm*10/4} N.", "Δp = ΔF / A = {=dm*10/4} / {=a/10000} = {=P*1000} Pa = {P:1} kPa. (Gefragt ist die <b>Abnahme</b>, nicht der Gesamtdruck; Gestell und leerer Trog ändern sich nicht.)"]),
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
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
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
    },
    scenarios: [
      {}, // 1: site apartmanı
      { // 2: manometre okumasından depo suyu derinliği
        vars: {
          Hb: { values: [16, 18, 20, 22, 24, 25, 28] }, hw: { values: [2, 3, 4, 5] }, k: { min: 1, max: 4 }, y: "3 * k + 1", P: "10 * (Hb + hw - y)",
          d1: "P / 10", d2: "P / 10 - y + Hb", d3: "P / 10 + y", d4: "P / 10 + y + Hb", d5: "P / 10 - Hb",
        },
        where: ["P >= 100", "P <= 340", ...["hw", "d1", "d2", "d3", "d4", "d5"].flatMap((a, i, arr) => arr.slice(i + 1).map((b) => `round(10 * (${a})) != round(10 * (${b}))`))],
        answer: "hw", decimals: 0, unit: "m",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: {
          tr: "Bir köyün suyu, şekildeki gibi taban yüksekliği yerden {Hb} m olan bir su kulesinden borularla dağıtılıyor. Bir evde, yerden {y} m yüksekteki kapalı musluğun hemen gerisine takılan manometre (açık hava basıncını saymadan) {P} kPa gösteriyor. Kuledeki suyun derinliği kaç m'dir? (Borulardaki su durgundur; d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)",
          en: "A village's water is supplied through pipes from a water tower whose tank bottom is {Hb} m above the ground, as shown. In one house a gauge fitted just behind a closed tap {y} m above the ground reads {P} kPa (not counting atmospheric pressure). How deep is the water in the tower, in m? (The water in the pipes is at rest; ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)",
          de: "Das Wasser eines Dorfes wird aus einem Wasserturm, dessen Behälterboden {Hb} m über dem Boden liegt, über Rohre verteilt (siehe Abbildung). In einem Haus zeigt ein Manometer unmittelbar hinter einem geschlossenen Hahn in {y} m Höhe {P} kPa an (ohne Luftdruck). Wie tief ist das Wasser im Turm, in m? (Das Wasser in den Rohren ruht; ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 236), base = 214, u = 5, yb = base - v.Hb * u, ys = yb - v.hw * u, hx = 230, hy = base - v.y * u;
          s.add(f.line(40, yb, 34, base), f.line(80, yb, 86, base), f.line(37, (yb + base) / 2, 83, (yb + base) / 2, "thin"),
            f.rect(26, ys, 68, yb - ys, "liq"), f.polyline([[26, yb - (v.hw + 1.5) * u], [26, yb], [94, yb], [94, yb - (v.hw + 1.5) * u]]), f.line(26, ys, 94, ys, "liq-edge"),
            f.dimV(106, yb, base, f.$("Hb") + " m"), f.dimV(106, ys, yb, "h = ?"),
            f.polyline([[60, yb], [60, base - 4], [hx - 20, base - 4], [hx - 20, hy], [hx, hy]], "acc"), f.circle(hx + 14, hy, 14, "obj"), f.text(hx + 14, hy, "P", { cls: "b", halo: true }),
            f.dimV(hx + 44, hy, base, f.$("y") + " m", false), f.text(hx + 14, hy - 26, f.$("P") + " kPa", { size: 11, halo: true }), f.ground(8, 332, base));
          return s;
        },
        steps: {
          tr: ["Durgun suda basınç yalnız derinliğe bağlıdır. Musluğun gerisindeki su, depo yüzeyinden {=hw+Hb-y} m aşağıdadır: derinlik d = (depo yüzeyinin yerden yüksekliği) − (musluğun yerden yüksekliği).", "Manometre P = ρ g d = 1000 · 10 · d = {P} kPa verdiğinden d = {P} / 10 = {=P/10} m.", "Depo yüzeyi yerden {=P/10} + {y} = {=P/10+y} m yüksekte; taban yerden {Hb} m yüksekte → su derinliği h = {=P/10+y} − {Hb} = {hw} m. (Sık hatalar: {=P/10} m'yi doğrudan derinlik saymak, {y} m'yi çıkarmak, tabanın yüksekliğini eklemek.)"],
          en: ["In still water pressure depends only on depth. The water behind the tap lies a depth d below the tank surface: d = (height of the tank surface above ground) − (height of the tap above ground).", "The gauge reads P = ρ g d = 1000 · 10 · d = {P} kPa, so d = {P} / 10 = {=P/10} m.", "The tank surface is {=P/10} + {y} = {=P/10+y} m above the ground; the tank bottom is {Hb} m above the ground → water depth h = {=P/10+y} − {Hb} = {hw} m. (Common mistakes: taking {=P/10} m as the depth directly, subtracting {y} m, adding the bottom height.)"],
          de: ["In ruhendem Wasser hängt der Druck nur von der Tiefe ab. Das Wasser hinter dem Hahn liegt in der Tiefe d unter der Behälteroberfläche: d = (Höhe der Behälteroberfläche über dem Boden) − (Höhe des Hahns über dem Boden).", "Das Manometer zeigt P = ρ g d = 1000 · 10 · d = {P} kPa, also d = {P} / 10 = {=P/10} m.", "Die Behälteroberfläche liegt {=P/10} + {y} = {=P/10+y} m über dem Boden; der Behälterboden {Hb} m → Wassertiefe h = {=P/10+y} − {Hb} = {hw} m. (Häufige Fehler: {=P/10} m direkt als Tiefe nehmen, {y} m abziehen, die Bodenhöhe addieren.)"],
        },
      },
      { // 3: baraj kapağına etki eden toplam kuvvet
        vars: {
          h1: { values: [2, 3, 4, 5, 6] }, g: { values: [1, 2, 3] }, w: { values: [1, 2, 3, 4] }, F: "10 * (h1 + g / 2) * g * w",
          d1: "10 * h1 * g * w", d2: "10 * (h1 + g) * g * w", d3: "10 * (h1 + g / 2) * w", d4: "10 * (h1 + g / 2) * g", d5: "10 * (h1 + g / 2) * g * w / 2",
        },
        where: [...["F", "d1", "d2", "d3", "d4", "d5"].flatMap((a, i, arr) => arr.slice(i + 1).map((b) => `round(10 * (${a})) != round(10 * (${b}))`))],
        answer: "F", decimals: 0, unit: "kN",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: {
          tr: "Bir barajın düşey duvarına, su yüzeyinin {h1} m altından başlayarak {g} m yüksekliğinde ve {w} m genişliğinde dikdörtgen bir tahliye kapağı yerleştirilmiştir. Baraj gölü doludur ve açık hava basıncı kapağın her iki yüzüne de etki ettiğinden hesaba katılmayacaktır. Suyun kapağa uyguladığı toplam kuvvet kaç kN'dir? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)",
          en: "A rectangular discharge gate {g} m high and {w} m wide is fitted in the vertical wall of a dam, its top edge {h1} m below the water surface. The reservoir is full; atmospheric pressure acts on both sides of the gate and is ignored. What is the total force the water exerts on the gate, in kN? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)",
          de: "In der senkrechten Wand einer Staumauer sitzt ein rechteckiger Ablassschieber, {g} m hoch und {w} m breit, dessen Oberkante {h1} m unter der Wasseroberfläche liegt. Der Stausee ist voll; der Luftdruck wirkt auf beide Seiten des Schiebers und bleibt unberücksichtigt. Welche Gesamtkraft übt das Wasser auf den Schieber aus, in kN? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 230), u = 150 / (v.h1 + v.g + 1), ys = 34, yg1 = ys + v.h1 * u, yg2 = yg1 + v.g * u, yb = ys + (v.h1 + v.g + 1) * u, xw = 200;
          s.add(f.rect(30, ys, xw - 30, yb - ys, "liq"), f.line(30, ys, xw, ys, "liq-edge"), f.poly([[xw, ys - 14], [xw + 40, ys - 14], [xw + 60, yb + 6], [xw, yb + 6]], "obj"), f.ground(10, 320, yb + 6),
            f.rect(xw - 3, yg1, 8, yg2 - yg1, "ghost"), f.line(xw - 3, yg1, xw + 5, yg1, "thick"), f.line(xw - 3, yg2, xw + 5, yg2, "thick"),
            f.dimV(xw - 40, ys, yg1, f.$("h1") + " m", true), f.dimV(xw - 40, yg1, yg2, f.$("g") + " m", true), f.text(xw + 18, (yg1 + yg2) / 2, f.t({ tr: "kapak", en: "gate", de: "Schieber" }), { a: "start", size: 11, halo: true }),
            f.text(110, yb - 14, f.t({ tr: "kapak genişliği: ", en: "gate width: ", de: "Schieberbreite: " }) + f.$("w") + " m", { size: 11, cls: "mut", halo: true }), f.text(50, ys - 12, f.t({ tr: "su", en: "water", de: "Wasser" }), { size: 11, cls: "mut", halo: true }));
          return s;
        },
        steps: {
          tr: ["Su basıncı derinlikle doğrusal artar; kapak üzerinde P = ρ g h, üstte {=10*h1} kPa'dan altta {=10*(h1+g)} kPa'a değişir. Bu durumda ortalama basınç, kapağın orta noktasındaki basınçtır: P<sub>ort</sub> = 10 · ({h1} + {g}/2) = {=10*(h1+g/2)} kPa.", "Kapağın alanı A = {g} · {w} = {=g*w} m².", "F = P<sub>ort</sub> · A = {=10*(h1+g/2)} · {=g*w} = {F} kN (kPa · m² = kN). (Sık hatalar: üst kenardaki basıncı ({=10*h1} kPa) veya alt kenardaki basıncı almak, alanı yanlış hesaplamak.)"],
          en: ["Water pressure grows linearly with depth: on the gate p = ρ g h runs from {=10*h1} kPa at the top to {=10*(h1+g)} kPa at the bottom. The average pressure is the pressure at the gate's midpoint: p<sub>avg</sub> = 10 · ({h1} + {g}/2) = {=10*(h1+g/2)} kPa.", "The gate's area is A = {g} · {w} = {=g*w} m².", "F = p<sub>avg</sub> · A = {=10*(h1+g/2)} · {=g*w} = {F} kN (kPa · m² = kN). (Common mistakes: using the pressure at the top edge ({=10*h1} kPa) or bottom edge, miscomputing the area.)"],
          de: ["Der Wasserdruck wächst linear mit der Tiefe: Am Schieber geht p = ρ g h von {=10*h1} kPa oben bis {=10*(h1+g)} kPa unten. Der mittlere Druck ist der Druck in der Schiebermitte: p<sub>m</sub> = 10 · ({h1} + {g}/2) = {=10*(h1+g/2)} kPa.", "Die Fläche des Schiebers ist A = {g} · {w} = {=g*w} m².", "F = p<sub>m</sub> · A = {=10*(h1+g/2)} · {=g*w} = {F} kN (kPa · m² = kN). (Häufige Fehler: den Druck an der Oberkante ({=10*h1} kPa) oder Unterkante nehmen, die Fläche falsch berechnen.)"],
        },
      },
      { // 4: denizaltı; toplam basınç (atmosfer dahil), deniz suyu
        vars: {
          h: { values: [10, 20, 30, 40, 50, 60] }, P: "100 + 1030 * 10 * h / 1000",
          d1: "1030 * 10 * h / 1000", d2: "100 + 1000 * 10 * h / 1000", d3: "100 + 1030 * h / 1000", d4: "100 + 1030 * 10 * h / 100", d5: "100 * h",
        },
        where: [...["P", "d1", "d2", "d3", "d4", "d5"].flatMap((a, i, arr) => arr.slice(i + 1).map((b) => `round(10 * (${a})) != round(10 * (${b}))`))],
        answer: "P", decimals: 0, unit: "kPa",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: {
          tr: "Bir araştırma denizaltısı, deniz yüzeyinin {h} m altında hareketsiz bekliyor. Deniz suyunun özkütlesi 1030 kg/m³, yüzeydeki açık hava basıncı 100 kPa'dır. Denizaltının dış gövdesine bu derinlikte etki eden toplam basınç kaç kPa'dır? (g = 10 m/s²)",
          en: "A research submarine hangs motionless {h} m below the sea surface. The density of sea water is 1030 kg/m³ and the atmospheric pressure at the surface is 100 kPa. What is the total pressure acting on the submarine's hull at this depth, in kPa? (g = 10 m/s²)",
          de: "Ein Forschungs-U-Boot hält regungslos {h} m unter der Meeresoberfläche. Die Dichte des Meerwassers beträgt 1030 kg/m³, der Luftdruck an der Oberfläche 100 kPa. Welcher Gesamtdruck wirkt in dieser Tiefe auf die Außenhülle des U-Boots, in kPa? (g = 10 m/s²)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 220), ys = 34, u = 130 / v.h, yc = ys + v.h * u, cx = 150;
          s.add(f.rect(20, ys, 280, 170, "liq"), f.line(20, ys, 300, ys, "liq-edge"), f.rect(cx - 45, yc - 13, 90, 26, "obj", 13), f.rect(cx - 6, yc - 24, 20, 12, "obj"), f.line(cx + 4, yc - 24, cx + 4, yc - 32), f.line(cx + 4, yc - 32, cx + 12, yc - 32),
            f.circle(cx + 28, yc, 4, "obj"), f.dimV(cx + 70, ys, yc, "h = " + f.$("h") + " m", false), f.text(36, ys - 12, f.t({ tr: "açık hava: 100 kPa", en: "atmosphere: 100 kPa", de: "Luft: 100 kPa" }), { a: "start", size: 11, cls: "mut", halo: true }),
            f.text(cx, yc + 28, f.t({ tr: "deniz suyu 1030 kg/m³", en: "sea water 1030 kg/m³", de: "Meerwasser 1030 kg/m³" }), { size: 11, cls: "mut", halo: true }));
          return s;
        },
        steps: {
          tr: ["Sıvı basıncı: P<sub>sıvı</sub> = ρ g h = 1030 · 10 · {h} = {=1030*10*h:0} Pa = {=1030*10*h/1000:1} kPa.", "Denizaltıya etki eden toplam basınç, yüzeydeki basıncı da içerir: P = P<sub>0</sub> + ρ g h.", "P = 100 + {=1030*10*h/1000:1} = {P:1} kPa. (Sık hatalar: atmosfer basıncını eklememek ({=1030*10*h/1000:1} kPa), ρ = 1000 almak ({=100+10*h:0} kPa), g'yi unutmak.)"],
          en: ["Liquid pressure: p<sub>liq</sub> = ρ g h = 1030 · 10 · {h} = {=1030*10*h:0} Pa = {=1030*10*h/1000:1} kPa.", "The total pressure on the submarine includes the pressure at the surface: p = p<sub>0</sub> + ρ g h.", "p = 100 + {=1030*10*h/1000:1} = {P:1} kPa. (Common mistakes: leaving out atmospheric pressure ({=1030*10*h/1000:1} kPa), using ρ = 1000 ({=100+10*h:0} kPa), forgetting g.)"],
          de: ["Flüssigkeitsdruck: p<sub>Fl</sub> = ρ g h = 1030 · 10 · {h} = {=1030*10*h:0} Pa = {=1030*10*h/1000:1} kPa.", "Der Gesamtdruck auf das U-Boot enthält den Druck an der Oberfläche: p = p<sub>0</sub> + ρ g h.", "p = 100 + {=1030*10*h/1000:1} = {P:1} kPa. (Häufige Fehler: den Luftdruck weglassen ({=1030*10*h/1000:1} kPa), ρ = 1000 nehmen ({=100+10*h:0} kPa), g vergessen.)"],
        },
      },
      { // 5: yüksek binada borudaki su basıncı yukarı çıktıkça azalır
        vars: {
          P0: { values: [400, 450, 500, 550, 600] }, k: { values: [3, 5, 7, 9] }, P: "P0 - 30 * k",
          d1: "P0 + 30 * k", d2: "P0 - 3 * k", d3: "P0 - 10 * k", d4: "P0 - 30 * (k + 1)", d5: "30 * k",
        },
        where: ["P >= 100", ...["P", "d1", "d2", "d3", "d4", "d5"].flatMap((a, i, arr) => arr.slice(i + 1).map((b) => `round(10 * (${a})) != round(10 * (${b}))`))],
        answer: "P", decimals: 0, unit: "kPa",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: {
          tr: "Her katı 3 m yüksekliğinde olan bir apartmanın ana su borusu zemin kat seviyesinde {P0} kPa (açık hava basıncı hariç) göstermektedir. Boru düşey olarak binanın içinde yükselir ve su durgundur. {k}. kat tabanı seviyesindeki boruda basınç kaç kPa'dır? (Zemin kat 0. kat sayılır; d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)",
          en: "The main water pipe of an apartment block with 3 m high storeys reads {P0} kPa (not counting atmospheric pressure) at ground-floor level. The pipe rises vertically inside the building and the water is at rest. What is the pressure in the pipe at the level of the floor of storey {k}? (The ground floor counts as storey 0; ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)",
          de: "Die Hauptwasserleitung eines Wohnhauses mit 3 m hohen Stockwerken zeigt auf Erdgeschossniveau {P0} kPa (ohne Luftdruck). Die Leitung steigt senkrecht im Haus auf, das Wasser ruht. Welchen Druck hat das Wasser in der Leitung auf Höhe des Fußbodens des {k}. Stockwerks? (Das Erdgeschoss zählt als Stockwerk 0; ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 240), nf = v.k + 1, u = Math.min(15, 190 / (3 * nf)), bx = 90, bw = 100, base = 222, top = base - nf * 3 * u * 1;
          s.add(f.polyline([[bx, base], [bx, top], [bx + bw, top], [bx + bw, base]]), f.ground(40, 300, base));
          for (let i = 1; i < nf; i++) s.add(f.line(bx, base - i * 3 * u, bx + bw, base - i * 3 * u, "thin"));
          const py = base - v.k * 3 * u, px = bx + bw - 22;
          s.add(f.line(px, base - 2, px, py, "acc"), f.circle(px, base - 2, 12, "obj"), f.text(px, base - 2, "P", { cls: "b", size: 11, halo: true }), f.circle(px, py, 12, "obj"), f.text(px, py, "P", { cls: "b", size: 11, halo: true }),
            f.text(bx + bw + 20, base - 10, f.$("P0") + " kPa", { a: "start", halo: true }), f.text(bx + bw + 20, py, "? kPa", { a: "start", halo: true }),
            f.dimV(bx - 14, py, base, f.$("k") + " × 3 m", true), f.dashed(bx - 6, py, px - 12, py));
          return s;
        },
        steps: {
          tr: ["Durgun suda basınç yükseklik arttıkça azalır: yukarı çıkılan her metrede ρ g Δh = 1000 · 10 · 1 = 10 kPa düşer.", "{k}. kat tabanı zemin kattan {k} · 3 = {=3*k} m yüksektedir: ΔP = 10 · {=3*k} = {=30*k} kPa.", "P = {P0} − {=30*k} = {P} kPa. (Sık hatalar: basıncı artırmak ({=P0+30*k} kPa), her kat için 10 kPa düşürmek, bir kat fazla saymak.)"],
          en: ["In still water the pressure falls with height: every metre upwards lowers it by ρ g Δh = 1000 · 10 · 1 = 10 kPa.", "The floor of storey {k} is {k} · 3 = {=3*k} m above the ground floor: ΔP = 10 · {=3*k} = {=30*k} kPa.", "P = {P0} − {=30*k} = {P} kPa. (Common mistakes: adding the pressure ({=P0+30*k} kPa), lowering by only 10 kPa per storey, counting one storey too many.)"],
          de: ["In ruhendem Wasser sinkt der Druck mit der Höhe: Jeder Meter nach oben senkt ihn um ρ g Δh = 1000 · 10 · 1 = 10 kPa.", "Der Fußboden des {k}. Stockwerks liegt {k} · 3 = {=3*k} m über dem Erdgeschoss: ΔP = 10 · {=3*k} = {=30*k} kPa.", "P = {P0} − {=30*k} = {P} kPa. (Häufige Fehler: den Druck addieren ({=P0+30*k} kPa), nur 10 kPa pro Stockwerk abziehen, ein Stockwerk zu viel zählen.)"],
        },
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
      { // 2: basınç göstergeli kaplar; F = P · A
        vars: { PK: { values: [2, 3, 4, 5, 6] }, PL: { values: [2, 3, 4, 5, 6] }, PM: { values: [2, 3, 4, 5, 6] }, AK: { values: [20, 30, 40, 50, 60] }, AL: { values: [20, 30, 40, 50, 60] }, AM: { values: [20, 30, 40, 50, 60] },
          FK: "PK * AK / 10", FL: "PL * AL / 10", FM: "PM * AM / 10" },
        where: [differs((x) => `F${x}`, (x) => `P${x}`), differs((x) => `F${x}`, (x) => `A${x}`), differs((x) => `P${x}`, (x) => `A${x}`), "round(FK * 10) != round(FL * 10)", "round(FK * 10) != round(FM * 10)", "round(FL * 10) != round(FM * 10)"],
        items: { K: "FK", L: "FL", M: "FM" },
        lures: [{ K: "PK", L: "PL", M: "PM" }, { K: "AK", L: "AL", M: "AM" }],
        symbol: "F",
        text: T(
          "Bir kimya laboratuvarında K, L ve M kaplarındaki çözeltilerin taban basıncı, kaplara takılan birer basınç göstergesiyle ölçülüyor. Göstergeler sırasıyla {PK} kPa, {PL} kPa ve {PM} kPa'ı gösteriyor; kapların taban alanları {AK} cm², {AL} cm² ve {AM} cm²'dir. Çözeltilerin kap tabanlarına uyguladıkları kuvvetlerin büyüklükleri F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> arasındaki ilişki nedir?",
          "In a chemistry lab the bottom pressure of the solutions in containers K, L and M is measured with a pressure gauge fitted to each. The gauges read {PK} kPa, {PL} kPa and {PM} kPa; the base areas are {AK} cm², {AL} cm² and {AM} cm². How are the magnitudes F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> of the forces the solutions exert on the container bottoms related?",
          "In einem Chemielabor wird der Bodendruck der Lösungen in den Gefäßen K, L und M mit je einem Druckmesser gemessen. Die Anzeigen betragen {PK} kPa, {PL} kPa und {PM} kPa; die Bodenflächen {AK} cm², {AL} cm² und {AM} cm². Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> der Kräfte, die die Lösungen auf die Gefäßböden ausüben?"),
        figure: (v, f) => {
          const s = f.svg(340, 190), base = 124, H = 90;
          [["K", 70, v.PK, v.AK], ["L", 170, v.PL, v.AL], ["M", 270, v.PM, v.AM]].forEach(([n, cx, P, A]) => {
            s.add(f.vessel(cx - 30, base - H, 60, H, 62, "liq"), f.circle(cx, base + 12, 13, "obj"), f.text(cx, base + 12, f.n(P), { size: 11 }), f.text(cx, base + 36, "P = " + f.n(P) + " kPa", { size: 11, cls: "mut", halo: true }), f.text(cx, base + 50, "A = " + f.n(A) + " cm²", { size: 11, cls: "mut", halo: true }), f.text(cx, base - H - 12, n, { cls: "b" }), f.line(cx, base, cx, base + 0.1));
          });
          return s;
        },
        steps: T(
          ["Kuvvet, basınç ile alanın çarpımıdır: F = P · A. Alanları m²'ye çevirelim (1 cm² = 10<sup>−4</sup> m²) ve P'yi Pa'a (1 kPa = 1000 Pa).", "F<sub>K</sub> = {=PK*1000} · {=AK/10000} = {FK:1} N, F<sub>L</sub> = {=PL*1000} · {=AL/10000} = {FL:1} N, F<sub>M</sub> = {=PM*1000} · {=AM/10000} = {FM:1} N.", "Büyüklükler karşılaştırılır. (Yalnız basınca ya da yalnız alana bakmak yanlıştır.)"],
          ["Force is pressure times area: F = P · A. Convert areas to m² (1 cm² = 10<sup>−4</sup> m²) and P to Pa (1 kPa = 1000 Pa).", "F<sub>K</sub> = {=PK*1000} · {=AK/10000} = {FK:1} N, F<sub>L</sub> = {=PL*1000} · {=AL/10000} = {FL:1} N, F<sub>M</sub> = {=PM*1000} · {=AM/10000} = {FM:1} N.", "Compare the magnitudes. (Looking only at the pressure or only at the area is wrong.)"],
          ["Kraft ist Druck mal Fläche: F = p · A. Flächen in m² umrechnen (1 cm² = 10<sup>−4</sup> m²), p in Pa (1 kPa = 1000 Pa).", "F<sub>K</sub> = {=PK*1000} · {=AK/10000} = {FK:1} N, F<sub>L</sub> = {=PL*1000} · {=AL/10000} = {FL:1} N, F<sub>M</sub> = {=PM*1000} · {=AM/10000} = {FM:1} N.", "Die Beträge werden verglichen. (Nur auf Druck oder nur auf Fläche zu achten ist falsch.)"]),
      },
      { // 3: yağ + su katmanlı kaplar
        vars: { AK: { values: [20, 30, 40, 50, 60] }, AL: { values: [20, 30, 40, 50, 60] }, AM: { values: [20, 30, 40, 50, 60] }, uK: { values: [5, 10, 15] }, uL: { values: [5, 10, 15] }, uM: { values: [5, 10, 15] }, yK: { values: [5, 10, 15] }, yL: { values: [5, 10, 15] }, yM: { values: [5, 10, 15] },
          FK: "AK * (uK + 0.8 * yK) / 100", FL: "AL * (uL + 0.8 * yL) / 100", FM: "AM * (uM + 0.8 * yM) / 100", TK: "AK * (uK + yK) / 100", TL: "AL * (uL + yL) / 100", TM: "AM * (uM + yM) / 100", QK: "uK + 0.8 * yK", QL: "uL + 0.8 * yL", QM: "uM + 0.8 * yM" },
        where: [differs((x) => `F${x}`, (x) => `T${x}`), differs((x) => `F${x}`, (x) => `Q${x}`), differs((x) => `F${x}`, (x) => `A${x}`), differs((x) => `T${x}`, (x) => `Q${x}`), "round(FK * 100) != round(FL * 100)", "round(FK * 100) != round(FM * 100)", "round(FL * 100) != round(FM * 100)"],
        items: { K: "FK", L: "FL", M: "FM" },
        lures: [{ K: "TK", L: "TL", M: "TM" }, { K: "QK", L: "QL", M: "QM" }, { K: "AK", L: "AL", M: "AM" }],
        symbol: "F",
        text: T(
          "Bir bilim merkezinde K, L ve M cam kaplarının her birinde altta su (1 g/cm³), üstte onun üzerinde yüzen yağ (0,8 g/cm³) tabakası vardır. Kapların taban alanları {AK} cm², {AL} cm² ve {AM} cm²; su tabakalarının kalınlıkları {uK} cm, {uL} cm ve {uM} cm; yağ tabakalarının kalınlıkları {yK} cm, {yL} cm ve {yM} cm'dir. Sıvıların kap tabanlarına uyguladıkları kuvvetlerin büyüklükleri F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> arasındaki ilişki nedir?",
          "At a science centre, each of the glass containers K, L and M holds water (1 g/cm³) at the bottom with a layer of oil (0.8 g/cm³) floating on it. The base areas are {AK} cm², {AL} cm² and {AM} cm²; the water layers are {uK} cm, {uL} cm and {uM} cm thick; the oil layers {yK} cm, {yL} cm and {yM} cm. How are the magnitudes F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> of the forces the liquids exert on the container bottoms related?",
          "In einem Science Center enthält jedes der Glasgefäße K, L und M unten Wasser (1 g/cm³) mit einer darauf schwimmenden Ölschicht (0,8 g/cm³). Die Bodenflächen betragen {AK} cm², {AL} cm² und {AM} cm²; die Wasserschichten sind {uK} cm, {uL} cm und {uM} cm dick, die Ölschichten {yK} cm, {yL} cm und {yM} cm. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> der Kräfte, die die Flüssigkeiten auf die Gefäßböden ausüben?"),
        figure: (v, f) => {
          const s = f.svg(340, 190), base = 124, H = 90, px = 2.4;
          [["K", 70, v.uK, v.yK, v.AK], ["L", 170, v.uL, v.yL, v.AL], ["M", 270, v.uM, v.yM, v.AM]].forEach(([n, cx, u, y, A]) => {
            s.add(f.vessel(cx - 30, base - H, 60, H, u * px, "liq"), f.rect(cx - 30, base - (u + y) * px, 60, y * px, "liq2"), f.polyline([[cx - 30, base - H], [cx - 30, base], [cx + 30, base], [cx + 30, base - H]], "ln"),
              f.text(cx, base - u * px / 2, f.n(u) + " cm", { size: 10, halo: true }), f.text(cx, base - u * px - y * px / 2, f.n(y) + " cm", { size: 10, halo: true }), f.text(cx, base + 14, n, { cls: "b" }), f.text(cx, base + 30, "A = " + f.n(A) + " cm²", { size: 11, cls: "mut", halo: true }));
          });
          s.add(f.text(170, 178, f.t({ tr: "altta su (1 g/cm³), üstte yağ (0,8 g/cm³)", en: "water (1 g/cm³) below, oil (0.8 g/cm³) above", de: "unten Wasser (1 g/cm³), oben Öl (0,8 g/cm³)" }), { size: 11, cls: "mut" }));
          return s;
        },
        steps: T(
          ["Tabandaki basınç iki katmanın basıncının toplamıdır: P = g (d<sub>su</sub> h<sub>su</sub> + d<sub>yağ</sub> h<sub>yağ</sub>). Tabana etki eden kuvvet F = P · A olduğundan F ∝ A · (h<sub>su</sub> + 0,8 h<sub>yağ</sub>).", "K: {AK} · ({uK} + 0,8 · {yK}) = {=AK*(uK+0.8*yK):1}; L: {AL} · ({uL} + 0,8 · {yL}) = {=AL*(uL+0.8*yL):1}; M: {AM} · ({uM} + 0,8 · {yM}) = {=AM*(uM+0.8*yM):1}.", "Bu çarpımlar (aynı sabitle) kuvvetle orantılıdır; sıralama bunlara göre yapılır."],
          ["The bottom pressure is the sum for both layers: p = g (ρ<sub>water</sub> h<sub>water</sub> + ρ<sub>oil</sub> h<sub>oil</sub>). The force on the bottom is F = p · A, so F ∝ A · (h<sub>water</sub> + 0.8 h<sub>oil</sub>).", "K: {AK} · ({uK} + 0.8 · {yK}) = {=AK*(uK+0.8*yK):1}; L: {AL} · ({uL} + 0.8 · {yL}) = {=AL*(uL+0.8*yL):1}; M: {AM} · ({uM} + 0.8 · {yM}) = {=AM*(uM+0.8*yM):1}.", "These products are proportional to the force (same constant); order them."],
          ["Der Bodendruck ist die Summe beider Schichten: p = g (ρ<sub>W</sub> h<sub>W</sub> + ρ<sub>Öl</sub> h<sub>Öl</sub>). Die Kraft auf den Boden ist F = p · A, also F ∝ A · (h<sub>W</sub> + 0,8 h<sub>Öl</sub>).", "K: {AK} · ({uK} + 0,8 · {yK}) = {=AK*(uK+0.8*yK):1}; L: {AL} · ({uL} + 0,8 · {yL}) = {=AL*(uL+0.8*yL):1}; M: {AM} · ({uM} + 0,8 · {yM}) = {=AM*(uM+0.8*yM):1}.", "Diese Produkte sind (mit gleicher Konstante) der Kraft proportional; danach wird geordnet."]),
      },
      { // 4: dairesel kesitli kaplar; A = π r² (π = 3)
        vars: { rK: { values: [2, 3, 4, 5] }, rL: { values: [2, 3, 4, 5] }, rM: { values: [2, 3, 4, 5] }, hK: { values: [10, 15, 20, 25] }, hL: { values: [10, 15, 20, 25] }, hM: { values: [10, 15, 20, 25] }, dK: { values: [0.8, 1, 1.2] }, dL: { values: [0.8, 1, 1.2] }, dM: { values: [0.8, 1, 1.2] },
          FK: "dK * hK * 3 * rK * rK / 100", FL: "dL * hL * 3 * rL * rL / 100", FM: "dM * hM * 3 * rM * rM / 100", PK: "dK * hK", PL: "dL * hL", PM: "dM * hM", RK: "dK * hK * rK", RL: "dL * hL * rL", RM: "dM * hM * rM" },
        where: [differs((x) => `F${x}`, (x) => `P${x}`), differs((x) => `F${x}`, (x) => `r${x}`), differs((x) => `F${x}`, (x) => `R${x}`), "round(FK * 100) != round(FL * 100)", "round(FK * 100) != round(FM * 100)", "round(FL * 100) != round(FM * 100)"],
        items: { K: "FK", L: "FL", M: "FM" },
        lures: [{ K: "PK", L: "PL", M: "PM" }, { K: "rK", L: "rL", M: "rM" }, { K: "RK", L: "RL", M: "RM" }],
        symbol: "F",
        text: T(
          "Bir fabrikada dik silindir biçimli K, L ve M tanklarında farklı sıvılar depolanıyor (model ölçeğinde). Tankların taban yarıçapları {rK} cm, {rL} cm ve {rM} cm; sıvı yükseklikleri {hK} cm, {hL} cm ve {hM} cm; sıvıların özkütleleri {dK} g/cm³, {dL} g/cm³ ve {dM} g/cm³'tür (π = 3 alınız). Sıvıların tank tabanlarına uyguladıkları kuvvetlerin büyüklükleri F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> arasındaki ilişki nedir?",
          "In a factory different liquids are stored in upright cylindrical tanks K, L and M (at model scale). The base radii are {rK} cm, {rL} cm and {rM} cm; the liquid heights {hK} cm, {hL} cm and {hM} cm; the densities {dK} g/cm³, {dL} g/cm³ and {dM} g/cm³ (take π = 3). How are the magnitudes F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> of the forces the liquids exert on the tank bottoms related?",
          "In einer Fabrik werden in stehenden zylindrischen Tanks K, L und M verschiedene Flüssigkeiten gelagert (Modellmaßstab). Die Bodenradien betragen {rK} cm, {rL} cm und {rM} cm, die Füllhöhen {hK} cm, {hL} cm und {hM} cm, die Dichten {dK} g/cm³, {dL} g/cm³ und {dM} g/cm³ (π = 3). Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> der Kräfte, die die Flüssigkeiten auf die Tankböden ausüben?"),
        figure: (v, f) => {
          const s = f.svg(340, 200), base = 140, px = 3.3;
          [["K", 70, v.rK, v.hK, v.dK], ["L", 170, v.rL, v.hL, v.dL], ["M", 270, v.rM, v.hM, v.dM]].forEach(([n, cx, r, h, d]) => {
            const w = r * 11, lh = h * px;
            s.add(f.vessel(cx - w / 2, base - 90, w, 90, lh, ["liq", "liq2", "liq3"][Math.round(d * 5) % 3]), f.dimH(cx - w / 2, cx + w / 2, base - 98, "r = " + f.n(r) + " cm", false), f.dimV(cx + w / 2 + 8, base - lh, base, f.n(h) + " cm", false), f.text(cx, base + 14, n, { cls: "b" }), f.text(cx, base + 30, f.n(d) + " g/cm³", { size: 11, cls: "mut", halo: true }));
          });
          return s;
        },
        steps: T(
          ["Tabana etki eden kuvvet F = P · A = d g h · π r². Ortak sabitleri atarsak F ∝ d · h · r² (π = 3).", "K: {dK} · {hK} · {rK}² = {=dK*hK*rK*rK:1}; L: {dL} · {hL} · {rL}² = {=dL*hL*rL*rL:1}; M: {dM} · {hM} · {rM}² = {=dM*hM*rM*rM:1}.", "Yarıçap karesiyle girer; yalnız basınca (d · h) ya da yalnız yarıçapa bakmak yanlış sıralama verir."],
          ["The force on the bottom is F = p · A = ρ g h · π r². Dropping the common constants, F ∝ ρ · h · r² (π = 3).", "K: {dK} · {hK} · {rK}² = {=dK*hK*rK*rK:1}; L: {dL} · {hL} · {rL}² = {=dL*hL*rL*rL:1}; M: {dM} · {hM} · {rM}² = {=dM*hM*rM*rM:1}.", "The radius enters squared; looking only at the pressure (ρ · h) or only at the radius gives a wrong order."],
          ["Die Kraft auf den Boden ist F = p · A = ρ g h · π r². Ohne die gemeinsamen Konstanten gilt F ∝ ρ · h · r² (π = 3).", "K: {dK} · {hK} · {rK}² = {=dK*hK*rK*rK:1}; L: {dL} · {hL} · {rL}² = {=dL*hL*rL*rL:1}; M: {dM} · {hM} · {rM}² = {=dM*hM*rM*rM:1}.", "Der Radius geht quadratisch ein; nur auf den Druck (ρ · h) oder nur auf den Radius zu achten ergibt eine falsche Reihenfolge."]),
      },
      { // 5: yan duvardaki kapak; kuvvet = P(derinlik) · a
        vars: { HK: { values: [20, 30, 40] }, HL: { values: [20, 30, 40] }, HM: { values: [20, 30, 40] }, zK: { values: [5, 10, 15] }, zL: { values: [5, 10, 15] }, zM: { values: [5, 10, 15] }, dK: { values: [0.8, 1, 1.2] }, dL: { values: [0.8, 1, 1.2] }, dM: { values: [0.8, 1, 1.2] }, aK: { values: [10, 20, 30] }, aL: { values: [10, 20, 30] }, aM: { values: [10, 20, 30] },
          FK: "(HK - zK) * dK * aK / 100", FL: "(HL - zL) * dL * aL / 100", FM: "(HM - zM) * dM * aM / 100", WK: "HK * dK * aK / 100", WL: "HL * dL * aL / 100", WM: "HM * dM * aM / 100", PK: "(HK - zK) * dK", PL: "(HL - zL) * dL", PM: "(HM - zM) * dM" },
        where: ["zK < HK", "zL < HL", "zM < HM", differs((x) => `F${x}`, (x) => `W${x}`), differs((x) => `F${x}`, (x) => `P${x}`), differs((x) => `F${x}`, (x) => `a${x}`), "round(FK * 100) != round(FL * 100)", "round(FK * 100) != round(FM * 100)", "round(FL * 100) != round(FM * 100)"],
        items: { K: "FK", L: "FL", M: "FM" },
        lures: [{ K: "WK", L: "WL", M: "WM" }, { K: "PK", L: "PL", M: "PM" }, { K: "aK", L: "aL", M: "aM" }],
        symbol: "F",
        text: T(
          "Bir akvaryum atölyesinde K, L ve M tanklarının yan duvarlarında, tabandan sırasıyla {zK} cm, {zL} cm ve {zM} cm yukarıda birer boşaltma kapağı vardır. Tanklardaki sıvıların yükseklikleri {HK} cm, {HL} cm ve {HM} cm; özkütleleri {dK} g/cm³, {dL} g/cm³ ve {dM} g/cm³; kapakların alanları {aK} cm², {aL} cm² ve {aM} cm²'dir. Sıvıların kapaklara uyguladıkları kuvvetlerin büyüklükleri F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> arasındaki ilişki nedir? (Kapakların alanı küçük olduğundan basınç kapak boyunca sabit alınacak.)",
          "In an aquarium workshop the side walls of tanks K, L and M each have a drain flap {zK} cm, {zL} cm and {zM} cm above the bottom respectively. The liquid heights are {HK} cm, {HL} cm and {HM} cm; the densities {dK} g/cm³, {dL} g/cm³ and {dM} g/cm³; the flap areas {aK} cm², {aL} cm² and {aM} cm². How are the magnitudes F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> of the forces the liquids exert on the flaps related? (The flaps are small, so take the pressure as constant over each.)",
          "In einer Aquarienwerkstatt haben die Seitenwände der Tanks K, L und M je eine Ablassklappe, die {zK} cm, {zL} cm bzw. {zM} cm über dem Boden sitzt. Die Füllhöhen betragen {HK} cm, {HL} cm und {HM} cm, die Dichten {dK} g/cm³, {dL} g/cm³ und {dM} g/cm³, die Klappenflächen {aK} cm², {aL} cm² und {aM} cm². Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> der Kräfte, die die Flüssigkeiten auf die Klappen ausüben? (Die Klappen sind klein; der Druck gilt als über jede Klappe konstant.)"),
        figure: (v, f) => {
          const s = f.svg(380, 215), base = 150, px = 2.2, H = 92;
          [["K", 70, v.HK, v.zK, v.dK, v.aK], ["L", 190, v.HL, v.zL, v.dL, v.aL], ["M", 310, v.HM, v.zM, v.dM, v.aM]].forEach(([n, cx, h, z, d, a]) => {
            s.add(f.vessel(cx - 28, base - H, 56, H, h * px, ["liq", "liq2", "liq3"][Math.round(d * 5) % 3]), f.rect(cx - 31, base - z * px - 7, 6, 14, "opaque"), f.dimV(cx + 36, base - z * px, base, f.n(z), false), f.dimV(cx - 38, base - h * px, base, f.n(h), true),
              f.text(cx, base + 14, n, { cls: "b" }), f.text(cx, base + 28, f.n(d) + " g/cm³", { size: 10, cls: "mut", halo: true }), f.text(cx, base + 40, "a = " + f.n(a) + " cm²", { size: 10, cls: "mut", halo: true }));
          });
          s.add(f.text(190, 205, f.t({ tr: "sol: sıvı yüksekliği H (cm); sağ: kapağın tabandan yüksekliği z (cm)", en: "left: liquid height H (cm); right: height of the flap above the bottom z (cm)", de: "links: Füllhöhe H (cm); rechts: Höhe der Klappe über dem Boden z (cm)" }), { size: 10, cls: "mut", halo: true }));
          return s;
        },
        steps: T(
          ["Kapaktaki basınç, kapağın <b>sıvı yüzeyinden derinliğine</b> bağlıdır: derinlik = H − z. F = P · a = d g (H − z) · a ⇒ F ∝ d · (H − z) · a.", "K: {dK} · ({HK} − {zK}) · {aK} = {=dK*(HK-zK)*aK:1}; L: {dL} · ({HL} − {zL}) · {aL} = {=dL*(HL-zL)*aL:1}; M: {dM} · ({HM} − {zM}) · {aM} = {=dM*(HM-zM)*aM:1}.", "Sıvının toplam yüksekliği H değil, kapağın derinliği H − z kullanılmalıdır."],
          ["The pressure at the flap depends on the flap's <b>depth below the liquid surface</b>: depth = H − z. F = p · a = ρ g (H − z) · a ⇒ F ∝ ρ · (H − z) · a.", "K: {dK} · ({HK} − {zK}) · {aK} = {=dK*(HK-zK)*aK:1}; L: {dL} · ({HL} − {zL}) · {aL} = {=dL*(HL-zL)*aL:1}; M: {dM} · ({HM} − {zM}) · {aM} = {=dM*(HM-zM)*aM:1}.", "Use the depth of the flap, H − z, not the whole liquid height H."],
          ["Der Druck an der Klappe hängt von ihrer <b>Tiefe unter der Flüssigkeitsoberfläche</b> ab: Tiefe = H − z. F = p · a = ρ g (H − z) · a ⇒ F ∝ ρ · (H − z) · a.", "K: {dK} · ({HK} − {zK}) · {aK} = {=dK*(HK-zK)*aK:1}; L: {dL} · ({HL} − {zL}) · {aL} = {=dL*(HL-zL)*aL:1}; M: {dM} · ({HM} − {zM}) · {aM} = {=dM*(HM-zM)*aM:1}.", "Es ist die Tiefe der Klappe H − z zu verwenden, nicht die ganze Füllhöhe H."]),
      },
    ],
  });

  // Torricelli şekli parçası: (x, yb) çanağın yüzeyi; boru x'te; sütun yüksekliği col px
  function torBoru(f, x, yb, col, cls) {
    const w = 14, H = 110;
    return f.rect(x - 32, yb, 64, 24, cls) + f.polyline([[x - 32, yb], [x - 32, yb + 24], [x + 32, yb + 24], [x + 32, yb]], "ln") +
      f.polyline([[x - w / 2, yb - H], [x - w / 2, yb + 12], [x + w / 2, yb + 12], [x + w / 2, yb - H]], "ln") + f.rect(x - w / 2 + 1, yb - col, w - 2, col + 12, cls);
  }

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
    figure: (v, f) => {
      const s = f.svg(340, 220), px = 1.1, yb = 170;
      s.add(f.ground(20, 320, yb + 30), torBoru(f, 170, yb, v.h0 * px, "liq3"), f.dimV(200, yb - v.h0 * px, yb, f.n(v.h0) + " cm", false), f.text(170, yb - 130, f.t({ tr: "boşluk (vakum)", en: "vacuum", de: "Vakuum" }), { size: 11, cls: "mut", halo: true }), f.text(170, yb + 44, f.t({ tr: "cıva", en: "mercury", de: "Quecksilber" }), { size: 11, halo: true }));
      return s;
    },
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: undefined,
    },
    scenarios: [

      {}, // 1: öğrenci
      { // 2: vakum çanı altında Torricelli düzeneği
        vars: { h0: { values: [66, 68, 70, 72, 74] }, q: { values: [25, 50, 75] }, th: { values: [30, 45, 60] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
          hq: "h0 * q / 100", P: "13600 * 10 * h0 / 100 / 1000", Pq: "13600 * 10 * h0 / 100 / 1000 * q / 100" },
        where: [],
        statements: [
          { text: T("Çandaki hava, basıncı açık hava basıncının yüzde {q} değerine inecek kadar boşaltılırsa cıva sütununun yüksekliği yaklaşık {if:s1|{hq:1}|{h0}} cm olur.", "If air is pumped out of the jar until its pressure is {q}% of atmospheric pressure, the mercury column becomes about {if:s1|{hq:1}|{h0}} cm high.", "Wird die Luft aus der Glocke gepumpt, bis ihr Druck {q} % des Luftdrucks beträgt, ist die Quecksilbersäule etwa {if:s1|{hq:1}|{h0}} cm hoch."), truth: "s1" },
          { text: T("Çandaki hava tamamen boşaltılırsa cıva sütunu {if:s2|boru dibine kadar (çanaktaki seviyeye) iner|çanaktaki yüzeyin üstünde bir miktar yüksekte kalır}.", "If all the air is pumped out of the jar, the mercury column {if:s2|falls all the way to the dish level|stays some height above the dish surface}.", "Wird die Luft ganz abgepumpt, {if:s2|sinkt die Quecksilbersäule bis auf den Schalenspiegel|bleibt die Quecksilbersäule ein Stück über dem Schalenspiegel stehen}."), truth: "s2" },
          { text: T("Çandaki basınç %{q} iken çanaktaki cıva yüzeyine etki eden basınç yaklaşık {if:s3|{Pq:1}|{P:1}} kPa'dır.", "While the pressure in the jar is {q}% of atmospheric, the pressure on the mercury surface in the dish is about {if:s3|{Pq:1}|{P:1}} kPa.", "Bei {q} % des Luftdrucks in der Glocke beträgt der Druck auf die Quecksilberoberfläche in der Schale etwa {if:s3|{Pq:1}|{P:1}} kPa."), truth: "s3" },
        ],
        lures: null,
        figure: (v, f) => {
          const s = f.svg(340, 220), px = 1.1, yb = 160, x = 170;
          s.add(f.path("M 90 " + (yb + 40) + " L 90 40 Q 90 14 170 14 Q 250 14 250 40 L 250 " + (yb + 40), "ln"), f.line(80, yb + 40, 260, yb + 40, "ln thick"), torBoru(f, x, yb, v.hq * px, "liq3"), f.dimV(x + 40, yb - v.hq * px, yb, f.n(v.hq) + " cm", false),
            f.dashed(x - 52, yb - v.h0 * px, x + 52, yb - v.h0 * px), f.text(x - 56, yb - v.h0 * px, f.t({ tr: "çan yokken: ", en: "no jar: ", de: "ohne Glocke: " }) + v.h0 + " cm", { a: "end", size: 10, cls: "mut", halo: true }),
            f.line(250, 120, 300, 120, "ln"), f.text(304, 120, f.t({ tr: "pompa", en: "pump", de: "Pumpe" }), { a: "start", size: 11, cls: "mut", halo: true }), f.text(x, 30, f.t({ tr: "çan içi basınç: %", en: "jar pressure: ", de: "Druck in der Glocke: " }) + v.q + (f.t({ tr: "", en: "%", de: " %" })), { size: 11, halo: true }));
          return s;
        },
        steps: T(
          ["Cıva sütununun yüksekliği, çanaktaki cıva yüzeyine etki eden basınçla orantılıdır: h ∝ P. Çandaki basınç açık hava basıncının yüzde {q} değerinde olduğundan h = {h0} · {q} / 100 = {hq:1} cm.", "Hava tamamen boşaltılırsa yüzeye basınç etki etmez, sütunu tutan bir basınç kalmaz: sütun boru dibine (çanaktaki seviyeye) iner.", "P = {q}/100 · 13600 · 10 · {=h0/100} = {Pq:1} kPa; yüzeye etki eden basınç budur, tam açık hava basıncı ({P:1} kPa) değil."],
          ["The height of the mercury column is proportional to the pressure on the mercury surface in the dish: h ∝ p. Since the pressure in the jar is {q}% of atmospheric, h = {h0} · {q} / 100 = {hq:1} cm.", "With all the air removed no pressure acts on the surface, so nothing holds the column up: it falls to the dish level.", "p = {q}/100 · 13600 · 10 · {=h0/100} = {Pq:1} kPa is the pressure on the surface, not the full atmospheric value ({P:1} kPa)."],
          ["Die Höhe der Quecksilbersäule ist dem Druck auf die Quecksilberoberfläche in der Schale proportional: h ∝ p. Da der Druck in der Glocke {q} % des Luftdrucks beträgt, ist h = {h0} · {q} / 100 = {hq:1} cm.", "Ist alle Luft entfernt, wirkt kein Druck auf die Oberfläche, nichts trägt die Säule: Sie sinkt bis auf den Schalenspiegel.", "p = {q}/100 · 13600 · 10 · {=h0/100} = {Pq:1} kPa ist der Druck auf die Oberfläche, nicht der volle Luftdruck ({P:1} kPa)."]),
        text: T(
          "Bir fizik öğretmeni, Torricelli düzeneğini (cıva dolu çanağa ters çevrilmiş, bir ucu kapalı, yaklaşık 1 m uzunluğunda cam boru) bir vakum çanının altına yerleştiriyor. Çan açıkken boru düşey tutulduğunda cıva sütununun, çanaktaki cıva yüzeyinden yüksekliği {h0} cm ölçülüyor. Ardından pompayla çandaki hava boşaltılıyor. (d<sub>cıva</sub> = 13,6 g/cm³, g = 10 m/s²) Buna göre,",
          "A physics teacher places a Torricelli set-up (a glass tube about 1 m long, closed at one end, inverted into a dish of mercury) under a vacuum jar. With the jar open and the tube vertical, the mercury column stands {h0} cm above the mercury surface in the dish. Then the air in the jar is pumped out. (ρ<sub>mercury</sub> = 13.6 g/cm³, g = 10 m/s²) Accordingly,",
          "Eine Physiklehrerin stellt einen Torricelli-Aufbau (ein etwa 1 m langes, einseitig geschlossenes Glasrohr, umgekehrt in eine Quecksilberschale gestellt) unter eine Vakuumglocke. Bei offener Glocke und senkrechtem Rohr steht die Quecksilbersäule {h0} cm über der Schalenoberfläche. Dann wird die Luft aus der Glocke gepumpt. (ρ<sub>Quecksilber</sub> = 13,6 g/cm³, g = 10 m/s²) Demnach,"),
      },
      { // 3: yağ ile barometre
        vars: { h0: { values: [66, 68, 70, 72, 74] }, ro: { values: [0.8, 0.9] }, th: { values: [30, 45, 60] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
          ho: "13.6 * h0 / ro / 100", hx: "h0 / ro / 100" },
        where: [],
        statements: [
          { text: T("Cıva yerine özkütlesi {ro} g/cm³ olan yağ kullanılsaydı yağ sütununun yüksekliği yaklaşık {if:s1|{ho:1}|{hx:2}} m olurdu.", "If oil of density {ro} g/cm³ were used instead of mercury, the oil column would be about {if:s1|{ho:1}|{hx:2}} m high.", "Würde statt Quecksilber Öl der Dichte {ro} g/cm³ benutzt, wäre die Ölsäule etwa {if:s1|{ho:1}|{hx:2}} m hoch."), truth: "s1" },
          { text: T("Yağ sütunu, cıva sütunundan {if:s2|çok daha uzun|daha kısa} olurdu.", "The oil column would be {if:s2|much taller|shorter} than the mercury column.", "Die Ölsäule wäre {if:s2|viel höher|niedriger} als die Quecksilbersäule."), truth: "s2" },
          { text: T("1 m uzunluğunda bir boruyla yağlı barometre yapmak {if:s3|mümkün değildir, çünkü sütun boruya sığmaz|mümkündür, çünkü sütun 1 m'den kısadır}.", "Making an oil barometer with a 1 m tube {if:s3|is impossible, because the column would not fit in the tube|is possible, because the column is shorter than 1 m}.", "Ein Ölbarometer mit einem 1 m langen Rohr zu bauen {if:s3|ist unmöglich, weil die Säule nicht ins Rohr passt|ist möglich, weil die Säule kürzer als 1 m ist}."), truth: "s3" },
        ],
        lures: null,
        figure: (v, f) => {
          const s = f.svg(340, 220), yb = 168;
          s.add(f.ground(20, 320, yb + 30), torBoru(f, 90, yb, 76 * 1.1, "liq3"), f.dimV(120, yb - v.h0 * 1.1, yb, f.n(v.h0) + " cm", false), f.text(90, yb + 44, f.t({ tr: "cıva", en: "mercury", de: "Quecksilber" }), { size: 11, halo: true }),
            f.rect(236, 18, 14, yb - 6, "liq2"), f.polyline([[236, 8], [236, yb + 12], [250, yb + 12], [250, 8]], "ln"), f.rect(204, yb, 78, 24, "liq2"), f.polyline([[204, yb], [204, yb + 24], [282, yb + 24], [282, yb]], "ln"),
            f.text(243, yb + 44, f.t({ tr: "yağ ", en: "oil ", de: "Öl " }) + f.n(v.ro) + " g/cm³", { size: 11, halo: true }), f.text(300, 90, "≈ ? m", { a: "middle", cls: "b", halo: true }), f.text(300, 106, f.t({ tr: "(ölçekli değil)", en: "(not to scale)", de: "(nicht maßstäblich)" }), { size: 10, cls: "mut", halo: true }));
          return s;
        },
        steps: T(
          ["Aynı açık hava basıncını dengelemek için h · d sabit kalmalıdır: h<sub>yağ</sub> = h<sub>cıva</sub> · 13,6 / {ro} = {h0} · 13,6 / {ro} cm ≈ {ho:1} m.", "Yağın özkütlesi cıvadan çok küçük olduğundan yağ sütunu çok daha uzundur.", "Sütun yaklaşık {ho:1} m olduğundan 1 m'lik boruya sığmaz; böyle bir barometre için çok daha uzun bir boru gerekir."],
          ["To balance the same atmospheric pressure h · ρ must stay constant: h<sub>oil</sub> = h<sub>mercury</sub> · 13.6 / {ro} = {h0} · 13.6 / {ro} cm ≈ {ho:1} m.", "Oil is far less dense than mercury, so the oil column is much taller.", "A column of about {ho:1} m does not fit in a 1 m tube; such a barometer needs a much longer tube."],
          ["Um denselben Luftdruck auszugleichen, muss h · ρ konstant bleiben: h<sub>Öl</sub> = h<sub>Hg</sub> · 13,6 / {ro} = {h0} · 13,6 / {ro} cm ≈ {ho:1} m.", "Öl hat eine viel kleinere Dichte als Quecksilber, daher ist die Ölsäule viel höher.", "Eine Säule von etwa {ho:1} m passt nicht in ein 1 m langes Rohr; dafür wäre ein viel längeres Rohr nötig."]),
        text: T(
          "Bir fizik laboratuvarında, cıvalı Torricelli düzeneğinin yanına bir ucu kapalı, çok uzun bir cam boru ve özkütlesi {ro} g/cm³ olan bir yağ bulunuyor. Cıvalı düzenekte boru düşey tutulduğunda cıva sütununun, çanaktaki cıva yüzeyinden yüksekliği {h0} cm ölçülüyor. Aynı yerde aynı deney yağla da yapılacaktır. (d<sub>cıva</sub> = 13,6 g/cm³, g = 10 m/s²) Buna göre,",
          "In a physics lab, next to the mercury Torricelli set-up there is a very long glass tube closed at one end and an oil of density {ro} g/cm³. In the mercury set-up with the tube vertical, the mercury column stands {h0} cm above the mercury surface in the dish. The same experiment will be done with the oil at the same place. (ρ<sub>mercury</sub> = 13.6 g/cm³, g = 10 m/s²) Accordingly,",
          "In einem Physiklabor liegen neben dem Torricelli-Aufbau mit Quecksilber ein sehr langes, einseitig geschlossenes Glasrohr und ein Öl der Dichte {ro} g/cm³. Im Quecksilberaufbau steht die Säule bei senkrechtem Rohr {h0} cm über der Schalenoberfläche. Derselbe Versuch soll am selben Ort mit dem Öl gemacht werden. (ρ<sub>Quecksilber</sub> = 13,6 g/cm³, g = 10 m/s²) Demnach,"),
      },
      { // 4: dağ evinde barometre; yükseklikle basınç azalması
        vars: { h0: { values: [66, 68, 70, 72, 74] }, z: { values: [200, 300, 500, 800] }, th: { values: [30, 45, 60] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
          hn: "h0 - z / 100", hp: "h0 + z / 100", dP: "13600 * 10 * (z / 100 / 100) / 1000", dPw: "13600 * 10 * (z / 100 / 100) / 1000 / 10", w1: "13.6 * (h0 - z / 100) / 100", w0: "13.6 * h0 / 100" },
        where: ["abs(w1 - w0) > 0.02"],
        statements: [
          { text: T("Dağ evinde cıva sütununun yüksekliği yaklaşık {if:s1|{hn:0}|{hp:0}} cm olur.", "In the mountain hut the mercury column is about {if:s1|{hn:0}|{hp:0}} cm high.", "In der Berghütte ist die Quecksilbersäule etwa {if:s1|{hn:0}|{hp:0}} cm hoch."), truth: "s1" },
          { text: T("Dağ evinde açık hava basıncı, vadidekine göre yaklaşık {if:s2|{dP:1}|{dPw:2}} kPa azdır.", "In the mountain hut the atmospheric pressure is about {if:s2|{dP:1}|{dPw:2}} kPa lower than in the valley.", "In der Berghütte ist der Luftdruck etwa {if:s2|{dP:1}|{dPw:2}} kPa niedriger als im Tal."), truth: "s2" },
          { text: T("Dağ evinde cıva yerine su kullanılsaydı su sütunu yaklaşık {if:s3|{w1:2}|{w0:2}} m olurdu.", "In the mountain hut, with water instead of mercury, the water column would be about {if:s3|{w1:2}|{w0:2}} m high.", "In der Berghütte wäre die Wassersäule mit Wasser statt Quecksilber etwa {if:s3|{w1:2}|{w0:2}} m hoch."), truth: "s3" },
        ],
        lures: null,
        figure: (v, f) => {
          const s = f.svg(340, 230), px = 1.1;
          s.add(f.poly([[10, 200], [120, 70], [170, 120], [210, 40], [330, 200]], "obj"), f.ground(10, 330, 200), torBoru(f, 70, 160, v.h0 * px - 40, "liq3"), torBoru(f, 258, 100, v.hn * px - 40, "liq3"),
            f.text(70, 215, f.t({ tr: "vadi: ", en: "valley: ", de: "Tal: " }) + v.h0 + " cm", { size: 11, halo: true }), f.text(258, 140, f.t({ tr: "dağ evi: ", en: "hut: ", de: "Hütte: " }) + "?", { size: 11, cls: "b", halo: true }),
            f.dimV(300, 100, 200, f.n(v.z) + " m", false));
          return s;
        },
        steps: T(
          ["Yükseklere çıkıldıkça açık hava basıncı azalır: yaklaşık her 100 m'de 1 cm cıva sütunu kadar. {z} m'de azalma {=z/100:0} cm olduğundan sütun {h0} − {=z/100:0} = {hn:0} cm olur.", "Basınç azalması: ΔP = 13600 · 10 · {=z/100/100} = {dP:1} kPa.", "Su sütunu: h<sub>su</sub> = 13,6 · {hn:0} cm ≈ {w1:2} m (vadideki {w0:2} m değil)."],
          ["The atmospheric pressure falls as you go up: by about 1 cm of mercury per 100 m. At {z} m the drop is {=z/100:0} cm, so the column is {h0} − {=z/100:0} = {hn:0} cm.", "Pressure drop: Δp = 13600 · 10 · {=z/100/100} = {dP:1} kPa.", "Water column: h<sub>water</sub> = 13.6 · {hn:0} cm ≈ {w1:2} m (not the {w0:2} m of the valley)."],
          ["Mit der Höhe sinkt der Luftdruck: um etwa 1 cm Hg pro 100 m. Bei {z} m sind es {=z/100:0} cm, die Säule ist also {h0} − {=z/100:0} = {hn:0} cm hoch.", "Druckabnahme: Δp = 13600 · 10 · {=z/100/100} = {dP:1} kPa.", "Wassersäule: h<sub>W</sub> = 13,6 · {hn:0} cm ≈ {w1:2} m (nicht die {w0:2} m im Tal)."]),
        text: T(
          "Bir meteoroloji öğrencisi, vadide kurduğu cıvalı Torricelli düzeneğinde, boru düşey tutulduğunda cıva sütununun çanaktaki cıva yüzeyinden yüksekliğini {h0} cm ölçüyor. Ardından düzeneği vadiden {z} m yüksekteki bir dağ evine taşıyıp deneyi tekrarlıyor. (Yükseklikle basınç, her 100 m için yaklaşık 1 cm cıva sütunu kadar azalır. d<sub>cıva</sub> = 13,6 g/cm³, d<sub>su</sub> = 1 g/cm³, g = 10 m/s²) Buna göre,",
          "A meteorology student measures a mercury column of {h0} cm above the mercury surface in the dish, with the tube vertical, in a Torricelli set-up in the valley. The student then carries the set-up to a mountain hut {z} m higher and repeats the experiment. (Pressure falls by about 1 cm of mercury per 100 m of height. ρ<sub>mercury</sub> = 13.6 g/cm³, ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²) Accordingly,",
          "Eine Meteorologiestudentin misst im Tal bei einem Torricelli-Aufbau mit senkrechtem Rohr eine Quecksilbersäule von {h0} cm über der Schalenoberfläche. Dann trägt sie den Aufbau zu einer {z} m höher gelegenen Berghütte und wiederholt den Versuch. (Der Druck sinkt um etwa 1 cm Hg pro 100 m Höhe. ρ<sub>Quecksilber</sub> = 13,6 g/cm³, ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²) Demnach,"),
      },
      { // 5: fırtına öncesi ve sonrası; iki ölçümden basınç değişimi
        vars: { h0: { values: [70, 72, 74, 76] }, d: { values: [2, 3, 4, 5] }, th: { values: [30, 45, 60] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
          h1: "h0 - d", dP: "13600 * 10 * (d / 100) / 1000", dPw: "1000 * 10 * (d / 100) / 1000", dw: "13.6 * d / 100" },
        where: [],
        statements: [
          { text: T("Basınç düşüşü yaklaşık {if:s1|{dP:2}|{dPw:2}} kPa'dır.", "The pressure drop is about {if:s1|{dP:2}|{dPw:2}} kPa.", "Der Druckabfall beträgt etwa {if:s1|{dP:2}|{dPw:2}} kPa."), truth: "s1" },
          { text: T("Akşamki açık hava basıncı sabahkinden {if:s2|daha küçüktür|daha büyüktür}.", "The evening atmospheric pressure is {if:s2|lower|higher} than the morning pressure.", "Der Luftdruck am Abend ist {if:s2|niedriger|höher} als am Morgen."), truth: "s2" },
          { text: T("Aynı gün cıva yerine su kullanılsaydı sütunun yüksekliğindeki değişim yaklaşık {if:s3|{dw:2} m|{d:0} cm} olurdu.", "If water had been used instead of mercury on the same day, the change in the column height would be about {if:s3|{dw:2} m|{d:0} cm}.", "Hätte man am selben Tag Wasser statt Quecksilber benutzt, hätte sich die Säulenhöhe um etwa {if:s3|{dw:2} m|{d:0} cm} geändert."), truth: "s3" },
        ],
        lures: null,
        figure: (v, f) => {
          const s = f.svg(340, 220), px = 1.1, yb = 170;
          s.add(f.ground(20, 320, yb + 30), torBoru(f, 90, yb, v.h0 * px - 40, "liq3"), torBoru(f, 240, yb, v.h1 * px - 40, "liq3"), f.dimV(120, yb - v.h0 * px + 40, yb, f.n(v.h0) + " cm", false), f.dimV(270, yb - v.h1 * px + 40, yb, f.n(v.h1) + " cm", false),
            f.text(90, yb + 44, f.t({ tr: "sabah", en: "morning", de: "Morgen" }), { size: 11, halo: true }), f.text(240, yb + 44, f.t({ tr: "akşam (fırtına)", en: "evening (storm)", de: "Abend (Sturm)" }), { size: 11, halo: true }));
          return s;
        },
        steps: T(
          ["Sütun {h0} cm'den {h1} cm'e indi: Δh = {d} cm. Basınç değişimi ΔP = d<sub>cıva</sub> g Δh = 13600 · 10 · {=d/100} = {dP:2} kPa (su yoğunluğuyla {dPw:2} kPa bulunması yanlıştır).", "Sütun kısaldığı için açık hava basıncı azalmıştır: akşam sabahkinden küçüktür (alçak basınç).", "Su ile: Δh<sub>su</sub> = 13,6 · {d} cm = {dw:2} m; cm değil metre mertebesinde bir değişim olurdu."],
          ["The column fell from {h0} cm to {h1} cm: Δh = {d} cm. Pressure change Δp = ρ<sub>Hg</sub> g Δh = 13600 · 10 · {=d/100} = {dP:2} kPa (using the density of water to get {dPw:2} kPa is wrong).", "The shorter column means a lower atmospheric pressure: the evening value is below the morning one (low-pressure system).", "With water: Δh<sub>water</sub> = 13.6 · {d} cm = {dw:2} m, a change of metres, not centimetres."],
          ["Die Säule sank von {h0} cm auf {h1} cm: Δh = {d} cm. Druckänderung Δp = ρ<sub>Hg</sub> g Δh = 13600 · 10 · {=d/100} = {dP:2} kPa (mit der Dichte von Wasser {dPw:2} kPa zu erhalten wäre falsch).", "Die kürzere Säule bedeutet niedrigeren Luftdruck: Der Wert am Abend liegt unter dem am Morgen (Tiefdruck).", "Mit Wasser: Δh<sub>W</sub> = 13,6 · {d} cm = {dw:2} m, eine Änderung von Metern, nicht Zentimetern."]),
        text: T(
          "Bir meteoroloji istasyonundaki cıvalı Torricelli barometresinde boru düşey tutulduğunda cıva sütununun, çanaktaki cıva yüzeyinden yüksekliği sabah {h0} cm, bir fırtınanın yaklaştığı akşam {h1} cm ölçülüyor. (d<sub>cıva</sub> = 13,6 g/cm³, d<sub>su</sub> = 1 g/cm³, g = 10 m/s²) Buna göre,",
          "In the mercury Torricelli barometer of a weather station, with the tube vertical, the mercury column stands {h0} cm above the mercury surface in the dish in the morning and {h1} cm in the evening as a storm approaches. (ρ<sub>mercury</sub> = 13.6 g/cm³, ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²) Accordingly,",
          "Beim Quecksilber-Torricelli-Barometer einer Wetterstation steht die Säule bei senkrechtem Rohr morgens {h0} cm und abends, als ein Sturm naht, {h1} cm über der Schalenoberfläche. (ρ<sub>Quecksilber</sub> = 13,6 g/cm³, ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²) Demnach,"),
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
