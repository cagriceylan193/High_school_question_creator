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
        f.text(f.dimHalo ? bx - 6 : bx + bw + 6, base - (3 * v.k + 1.5) * u, f.t({ tr: v.k + ". kat", en: "floor " + v.k, de: v.k + ". OG" }), { a: f.dimHalo ? "end" : "start", size: 11, halo: !!f.dimHalo }),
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
          f.text(f.dimHalo ? bx - 6 : bx + bw + 6, base - (3 * v.k + 1.5) * u, f.t({ tr: v.k + ". kat", en: "floor " + v.k, de: v.k + ". OG" }), { a: f.dimHalo ? "end" : "start", size: 11, halo: !!f.dimHalo }),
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
          const s = f.svg(380, 232), base = 150, px = 2.2, H = 92;
          [["K", 70, v.HK, v.zK, v.dK, v.aK], ["L", 190, v.HL, v.zL, v.dL, v.aL], ["M", 310, v.HM, v.zM, v.dM, v.aM]].forEach(([n, cx, h, z, d, a]) => {
            s.add(f.vessel(cx - 28, base - H, 56, H, h * px, ["liq", "liq2", "liq3"][Math.round(d * 5) % 3]), f.rect(cx - 31, base - z * px - 7, 6, 14, "opaque"), f.dimV(cx + 36, base - z * px, base, f.n(z), false), f.dimV(cx - 38, base - h * px, base, f.n(h), true),
              f.text(cx, base + 14, n, { cls: "b" }), f.text(cx, base + 28, f.n(d) + " g/cm³", { size: 10, cls: "mut", halo: true }), f.text(cx, base + 40, "a = " + f.n(a) + " cm²", { size: 10, cls: "mut", halo: true }));
          });
          s.add(f.text(190, 206, f.t({ tr: "sol: sıvı yüksekliği H (cm);", en: "left: liquid height H (cm);", de: "links: Füllhöhe H (cm);" }), { size: 10, cls: "mut", halo: true }),
            f.text(190, 221, f.t({ tr: "sağ: kapağın tabandan yüksekliği z (cm)", en: "right: height of the flap above the bottom z (cm)", de: "rechts: Höhe der Klappe über dem Boden z (cm)" }), { size: 10, cls: "mut", halo: true }));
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
      {}, // 1: dağcı, kar ayakkabısı
      { // 2: kayakçı, kayak boyutları
        vars: {
          m: { values: [50, 55, 60, 65, 70, 75, 80] }, mb: { values: [3, 5, 8] },
          Lc: { values: [150, 160, 170, 180] }, wc: { values: [8, 9, 10, 12] }, A1: "Lc * wc",
          P0: { values: [2.5, 3, 4, 5, 6] },
          G: "(m + mb) * 10", P2: "G / (2 * A1 / 10000) / 1000", P1: "G / (A1 / 10000) / 1000", wmin: "G / (P0 * 1000) * 10000 / Lc",
        },
        where: [isInt("wmin * 10"), "wmin >= 8", "wmin <= 20", "P1 > P0 * 0.5"],
        text: T(
          "Kayakçının kütlesi {m} kg, sırt çantasının kütlesi {mb} kg'dır; kayakçı kar kaplı bir yamaçta duruyor. Her kayağı {Lc} cm uzunluğunda ve {wc} cm genişliğindedir (kayağın tamamı kara değer). Bu yamaçtaki kar en çok {P0} kPa'lık basınca dayanabiliyor; basınç bundan büyük olursa kayak kara gömülüyor. (g = 10 m/s²; yük ayaklara eşit dağılır.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A skier of mass {m} kg with a backpack of mass {mb} kg stands on a snow-covered slope. Each ski is {Lc} cm long and {wc} cm wide (the whole ski touches the snow). The snow here can withstand a pressure of at most {P0} kPa; if the pressure is greater, the ski sinks in. (g = 10 m/s²; the load is shared equally by the feet.) Answer the following questions.",
          "Ein Skifahrer der Masse {m} kg mit einem {mb} kg schweren Rucksack steht an einem verschneiten Hang. Jeder Ski ist {Lc} cm lang und {wc} cm breit (der ganze Ski liegt auf dem Schnee). Der Schnee hält höchstens einem Druck von {P0} kPa stand; bei größerem Druck sinkt der Ski ein. (g = 10 m/s²; die Last verteilt sich gleichmäßig auf die Füße.) Beantworte die folgenden Fragen.",
        ),
        parts: [
          { decimals: 2,
            text: T("Kayakçı iki kayağı üzerinde dururken bir kayağın kara uyguladığı basınç kaç kPa'dır?", "While the skier stands on both skis, what pressure does one ski exert on the snow, in kPa?", "Welchen Druck in kPa übt ein Ski auf den Schnee aus, während der Skifahrer auf beiden Skiern steht?"),
            partial: [{ points: 1, text: T("Kayak alanını bulur: {Lc} · {wc} = {A1} cm² = {=A1/10000} m².", "Finds the ski area: {Lc} · {wc} = {A1} cm² = {=A1/10000} m².", "Bestimmt die Skifläche: {Lc} · {wc} = {A1} cm² = {=A1/10000} m².") }, { points: 1, text: T("Toplam ağırlığı çanta dahil bulur: G = {G} N.", "Finds the total weight including the backpack: G = {G} N.", "Bestimmt die Gesamtgewichtskraft mit Rucksack: G = {G} N.") }],
            solution: T("G = ({m} + {mb}) · 10 = {G} N; kayak alanı A = {Lc} · {wc} = {A1} cm² = {=A1/10000} m². Her kayağa G / 2 = {=G/2} N düşer: P = {=G/2} / {=A1/10000} = {=P2*1000:0} Pa = {P2:2} kPa.", "G = ({m} + {mb}) · 10 = {G} N; ski area A = {Lc} · {wc} = {A1} cm² = {=A1/10000} m². Each ski carries G / 2 = {=G/2} N: P = {=G/2} / {=A1/10000} = {=P2*1000:0} Pa = {P2:2} kPa.", "G = ({m} + {mb}) · 10 = {G} N; Skifläche A = {Lc} · {wc} = {A1} cm² = {=A1/10000} m². Jeder Ski trägt G / 2 = {=G/2} N: p = {=G/2} / {=A1/10000} = {=P2*1000:0} Pa = {P2:2} kPa.") },
          { decimals: 2,
            text: T("Kayakçı bir an yalnız tek kayağı üzerinde kayarken o kayağın kara uyguladığı basınç kaç kPa'dır?", "At an instant when the skier glides on one ski only, what pressure does that ski exert on the snow, in kPa?", "Welchen Druck in kPa übt der Ski aus, wenn der Skifahrer kurz nur auf einem Ski gleitet?"),
            partial: [{ points: 1, text: T("Tek kayakta tüm ağırlığın bir kayağa bindiğini belirtir.", "States that on one ski the whole weight rests on that ski.", "Gibt an, dass auf einem Ski die ganze Gewichtskraft auf diesem Ski lastet.") }],
            solution: T("Tek kayakta kuvvet {G} N'un tamamıdır: P = {G} / {=A1/10000} = {=P1*1000:0} Pa = {P1:2} kPa (iki kayaktakinin 2 katı). {if:P1 > P0|Bu değer {P0} kPa'dan büyük olduğu için kayak kara gömülür.|Bu değer {P0} kPa'yı aşmadığı için kayak gömülmez.}", "On one ski the force is the whole {G} N: P = {G} / {=A1/10000} = {=P1*1000:0} Pa = {P1:2} kPa (twice the value on two skis). {if:P1 > P0|This is more than {P0} kPa, so the ski sinks in.|This does not exceed {P0} kPa, so the ski does not sink in.}", "Auf einem Ski wirkt die ganze Kraft {G} N: p = {G} / {=A1/10000} = {=P1*1000:0} Pa = {P1:2} kPa (doppelt so groß wie auf zwei Skiern). {if:P1 > P0|Das ist mehr als {P0} kPa; der Ski sinkt ein.|Das ist nicht mehr als {P0} kPa; der Ski sinkt nicht ein.}") },
          { unit: "cm", answer: "wmin", decimals: 1,
            text: T("Tek kayak üzerinde kayarken kara gömülmemek için, boyu {Lc} cm olan kayağın genişliği en az kaç cm olmalıdır?", "To avoid sinking while gliding on one ski, what must be the minimum width, in cm, of a ski that is {Lc} cm long?", "Wie breit (in cm) muss ein {Lc} cm langer Ski mindestens sein, damit er beim Gleiten auf einem Ski nicht einsinkt?"),
            partial: [{ points: 1, text: T("A ≥ G / P<sub>0</sub> bağıntısını kurar.", "Sets up A ≥ G / P<sub>0</sub>.", "Stellt A ≥ G / p<sub>0</sub> auf.") }],
            solution: T("A ≥ G / P<sub>0</sub> = {G} / {=P0*1000} = {=G/(P0*1000)} m² = {=G/(P0*1000)*10000:0} cm². Genişlik = alan / boy = {=G/(P0*1000)*10000:0} / {Lc} = {wmin:1} cm.", "A ≥ G / P<sub>0</sub> = {G} / {=P0*1000} = {=G/(P0*1000)} m² = {=G/(P0*1000)*10000:0} cm². Width = area / length = {=G/(P0*1000)*10000:0} / {Lc} = {wmin:1} cm.", "A ≥ G / p<sub>0</sub> = {G} / {=P0*1000} = {=G/(P0*1000)} m² = {=G/(P0*1000)*10000:0} cm². Breite = Fläche / Länge = {=G/(P0*1000)*10000:0} / {Lc} = {wmin:1} cm.") },
          { text: T("Kayakçı sırt çantasını çıkarıp arkadaşına verirse kayağın kara uyguladığı basınç nasıl değişir?", "If the skier takes off the backpack and hands it to a friend, how does the pressure of a ski on the snow change?", "Wie ändert sich der Druck eines Skis auf den Schnee, wenn der Skifahrer den Rucksack abnimmt und einem Freund gibt?"),
            change: { before: "(m + mb) / A1", after: "m / A1" },
            solution: T("Temas alanı aynı kalır, kuvvet {G} N'dan {=m*10} N'a iner. P = F / A olduğundan basınç azalır.", "The contact area stays the same and the force drops from {G} N to {=m*10} N. Since P = F / A, the pressure decreases.", "Die Auflagefläche bleibt gleich, die Kraft sinkt von {G} N auf {=m*10} N. Wegen p = F / A wird der Druck kleiner.") },
          { text: T("Kayağın uzun ve geniş yapılmasının karda batmayı nasıl azalttığını kuvvet, alan ve basınç kavramlarıyla açıklayınız. Kayağın boyunun değişmesi kayakçının ağırlığını değiştirir mi?", "Using force, area and pressure, explain how long, wide skis reduce sinking in snow. Does the length of the ski change the skier's weight?", "Erkläre mit Kraft, Fläche und Druck, wie lange, breite Skier das Einsinken im Schnee verringern. Ändert die Skilänge die Gewichtskraft des Skifahrers?"),
            model: T("Kayakçının kara uyguladığı kuvvet ağırlığı olan {G} N'dur ve kayağın boyutu bunu değiştirmez. Kayağın boyu ve genişliği arttıkça temas alanı büyür; P = F / A bağıntısına göre aynı kuvvet daha büyük alana dağıldığı için basınç küçülür. Basınç karın taşıyabileceği {P0} kPa'ı aşmadığında kayak gömülmez.", "The force the skier exerts on the snow is the weight, {G} N, and the ski size does not change it. A longer, wider ski increases the contact area; by P = F / A the same force spread over a larger area gives a smaller pressure. When the pressure does not exceed the {P0} kPa the snow can carry, the ski does not sink.", "Die Kraft des Skifahrers auf den Schnee ist seine Gewichtskraft, {G} N; die Skigröße ändert sie nicht. Ein längerer, breiterer Ski vergrößert die Auflagefläche; nach p = F / A ergibt dieselbe Kraft auf größerer Fläche einen kleineren Druck. Übersteigt der Druck die {P0} kPa nicht, die der Schnee trägt, sinkt der Ski nicht ein."),
            rubric: [
              { points: 1, text: T("Kuvvetin (ağırlığın) kayak boyutundan bağımsız olduğunu belirtir.", "States that the force (weight) does not depend on the ski size.", "Gibt an, dass die Kraft (Gewichtskraft) nicht von der Skigröße abhängt.") },
              { points: 1, text: T("Alan büyüyünce P = F / A'ya göre basıncın küçüldüğünü açıklar.", "Explains that a larger area gives a smaller pressure by P = F / A.", "Erklärt, dass eine größere Fläche nach p = F / A einen kleineren Druck ergibt.") },
              { points: 1, text: T("Basıncı karın dayanabileceği değerle karşılaştırır.", "Compares the pressure with the value the snow can carry.", "Vergleicht den Druck mit dem Wert, den der Schnee trägt.") },
            ] },
        ],
      },
      { // 3: paletli kar aracı
        vars: {
          Mt: { values: [600, 800, 1000, 1200] }, mc: { values: [100, 200, 300] },
          Lp: { values: [2, 2.5, 3] }, wp: { values: [0.4, 0.5, 0.6] }, P0: { values: [4, 5, 6, 8] },
          Atot: "2 * Lp * wp", G: "(Mt + mc) * 10", P: "G / Atot / 1000", Pb: "Mt * 10 / Atot / 1000", wmin: "G / (2 * Lp * P0 * 1000) * 100",
        },
        where: [isInt("wmin"), "P > P0 * 0.6", "wmin >= 20", "wmin <= 90", "wmin > wp * 100"],
        text: T(
          "Kütlesi {Mt} kg olan paletli bir kar aracının iki paletinin her biri {Lp} m uzunluğunda ve {wp} m genişliğindedir (paletlerin tamamı kara değer). Araç {mc} kg yük taşıyor. Bu arazideki kar en çok {P0} kPa'lık basınca dayanabiliyor; basınç bundan büyük olursa araç kara gömülüyor. (g = 10 m/s²; yük iki palete eşit dağılır.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A tracked snow vehicle of mass {Mt} kg has two tracks, each {Lp} m long and {wp} m wide (the whole track touches the snow). It carries a load of {mc} kg. The snow here can withstand a pressure of at most {P0} kPa; if the pressure is greater, the vehicle sinks in. (g = 10 m/s²; the load is shared equally by the two tracks.) Answer the following questions.",
          "Ein Kettenfahrzeug für Schnee mit der Masse {Mt} kg hat zwei Ketten, jede {Lp} m lang und {wp} m breit (die ganze Kette liegt auf dem Schnee). Es transportiert eine Last von {mc} kg. Der Schnee hält höchstens einem Druck von {P0} kPa stand; bei größerem Druck sinkt das Fahrzeug ein. (g = 10 m/s²; die Last verteilt sich gleichmäßig auf beide Ketten.) Beantworte die folgenden Fragen.",
        ),
        parts: [
          { answer: "P", decimals: 2, unit: "kPa",
            text: T("Yüklü aracın paletlerinin kara uyguladığı basınç kaç kPa'dır?", "What pressure do the tracks of the loaded vehicle exert on the snow, in kPa?", "Welchen Druck in kPa üben die Ketten des beladenen Fahrzeugs auf den Schnee aus?"),
            partial: [{ points: 1, text: T("Toplam ağırlığı bulur: G = ({Mt} + {mc}) · 10 = {G} N.", "Finds the total weight: G = ({Mt} + {mc}) · 10 = {G} N.", "Bestimmt die Gesamtgewichtskraft: G = ({Mt} + {mc}) · 10 = {G} N.") }, { points: 1, text: T("İki paletin toplam alanını bulur: {Atot} m².", "Finds the total area of the two tracks: {Atot} m².", "Bestimmt die Gesamtfläche beider Ketten: {Atot} m².") }],
            solution: T("G = ({Mt} + {mc}) · 10 = {G} N; toplam alan A = 2 · {Lp} · {wp} = {Atot} m². P = F / A = {G} / {Atot} = {=P*1000:0} Pa = {P:2} kPa.", "G = ({Mt} + {mc}) · 10 = {G} N; total area A = 2 · {Lp} · {wp} = {Atot} m². P = F / A = {G} / {Atot} = {=P*1000:0} Pa = {P:2} kPa.", "G = ({Mt} + {mc}) · 10 = {G} N; Gesamtfläche A = 2 · {Lp} · {wp} = {Atot} m². p = F / A = {G} / {Atot} = {=P*1000:0} Pa = {P:2} kPa.") },
          { answer: "Pb", decimals: 2, unit: "kPa",
            text: T("Araç yükünü boşaltınca paletlerin kara uyguladığı basınç kaç kPa olur?", "After the vehicle unloads its cargo, what pressure do the tracks exert on the snow, in kPa?", "Welchen Druck in kPa üben die Ketten auf den Schnee aus, nachdem das Fahrzeug seine Ladung abgeladen hat?"),
            partial: [{ points: 1, text: T("Yalnız aracın ağırlığını ({=Mt*10} N) kullanır.", "Uses only the weight of the vehicle ({=Mt*10} N).", "Verwendet nur die Gewichtskraft des Fahrzeugs ({=Mt*10} N).") }],
            solution: T("Boş araçta F = {Mt} · 10 = {=Mt*10} N, alan aynıdır: P = {=Mt*10} / {Atot} = {=Pb*1000:0} Pa = {Pb:2} kPa. {if:P > P0|Yüklü hâlde basınç {P0} kPa'ı aştığı için araç gömülür; boşaltınca basınç düşer.|Yüklü hâlde de basınç {P0} kPa'ı aşmıyor; boşaltınca basınç daha da düşer.}", "For the empty vehicle F = {Mt} · 10 = {=Mt*10} N and the area is unchanged: P = {=Mt*10} / {Atot} = {=Pb*1000:0} Pa = {Pb:2} kPa. {if:P > P0|Loaded, the pressure exceeds {P0} kPa so the vehicle sinks; unloading lowers it.|Even loaded the pressure does not exceed {P0} kPa; unloading lowers it further.}", "Beim leeren Fahrzeug ist F = {Mt} · 10 = {=Mt*10} N bei gleicher Fläche: p = {=Mt*10} / {Atot} = {=Pb*1000:0} Pa = {Pb:2} kPa. {if:P > P0|Beladen übersteigt der Druck {P0} kPa, das Fahrzeug sinkt ein; Abladen senkt ihn.|Auch beladen übersteigt der Druck {P0} kPa nicht; Abladen senkt ihn weiter.}") },
          { answer: "wmin", decimals: 0, unit: "cm",
            text: T("Yüklü aracın kara gömülmemesi için palet uzunluğu {Lp} m kalmak üzere her paletin genişliği en az kaç cm olmalıdır?", "For the loaded vehicle not to sink, with the track length kept at {Lp} m, what must be the minimum width of each track, in cm?", "Wie breit (in cm) muss jede Kette mindestens sein, damit das beladene Fahrzeug bei {Lp} m Kettenlänge nicht einsinkt?"),
            partial: [{ points: 1, text: T("A ≥ G / P<sub>0</sub> bağıntısını kurar.", "Sets up A ≥ G / P<sub>0</sub>.", "Stellt A ≥ G / p<sub>0</sub> auf.") }],
            solution: T("A<sub>toplam</sub> ≥ G / P<sub>0</sub> = {G} / {=P0*1000} = {=G/(P0*1000)} m². İki palet olduğundan her biri {=G/(P0*1000)/2} m²; genişlik = {=G/(P0*1000)/2} / {Lp} = {=wmin/100} m = {wmin:0} cm.", "A<sub>total</sub> ≥ G / P<sub>0</sub> = {G} / {=P0*1000} = {=G/(P0*1000)} m². With two tracks each needs {=G/(P0*1000)/2} m²; width = {=G/(P0*1000)/2} / {Lp} = {=wmin/100} m = {wmin:0} cm.", "A<sub>gesamt</sub> ≥ G / p<sub>0</sub> = {G} / {=P0*1000} = {=G/(P0*1000)} m². Bei zwei Ketten braucht jede {=G/(P0*1000)/2} m²; Breite = {=G/(P0*1000)/2} / {Lp} = {=wmin/100} m = {wmin:0} cm.") },
          { text: T("Palet genişlikleri iki katına çıkarılırsa yüklü aracın kara uyguladığı basınç nasıl değişir?", "If the track widths are doubled, how does the pressure of the loaded vehicle on the snow change?", "Wie ändert sich der Druck des beladenen Fahrzeugs auf den Schnee, wenn die Kettenbreiten verdoppelt werden?"),
            change: { before: "(Mt + mc) / Atot", after: "(Mt + mc) / (2 * Atot)" },
            solution: T("Ağırlık değişmez, temas alanı 2 katına çıkar. P = F / A olduğundan basınç yarıya iner.", "The weight is unchanged and the contact area doubles. Since P = F / A, the pressure is halved.", "Die Gewichtskraft bleibt gleich, die Auflagefläche verdoppelt sich. Wegen p = F / A halbiert sich der Druck.") },
          { text: T("Kar araçlarında paletlerin geniş yapılmasının nedenini kuvvet, alan ve basınç kavramlarıyla açıklayınız. Paletlerin genişliği aracın kara uyguladığı toplam kuvveti değiştirir mi?", "Explain why snow vehicles use wide tracks, using force, area and pressure. Does the track width change the total force the vehicle exerts on the snow?", "Erkläre mit Kraft, Fläche und Druck, warum Schneefahrzeuge breite Ketten haben. Ändert die Kettenbreite die gesamte Kraft des Fahrzeugs auf den Schnee?"),
            model: T("Aracın kara uyguladığı kuvvet toplam ağırlığı olan {G} N'dur; palet genişliği bu kuvveti değiştirmez. Palet geniş olunca temas alanı büyür, P = F / A bağıntısına göre aynı kuvvet daha büyük alana dağılır ve basınç küçülür. Basınç karın taşıyabileceği {P0} kPa'ı aşmazsa araç gömülmez.", "The force the vehicle exerts on the snow is its total weight, {G} N; the track width does not change it. Wide tracks increase the contact area, so by P = F / A the same force is spread over a larger area and the pressure falls. If the pressure stays below the {P0} kPa the snow can carry, the vehicle does not sink.", "Die Kraft des Fahrzeugs auf den Schnee ist seine gesamte Gewichtskraft, {G} N; die Kettenbreite ändert sie nicht. Breite Ketten vergrößern die Auflagefläche, nach p = F / A verteilt sich dieselbe Kraft auf größere Fläche und der Druck sinkt. Bleibt er unter den {P0} kPa, die der Schnee trägt, sinkt das Fahrzeug nicht ein."),
            rubric: [
              { points: 1, text: T("Palet genişliğinin toplam kuvveti (ağırlığı) değiştirmediğini belirtir.", "States that the track width does not change the total force (weight).", "Gibt an, dass die Kettenbreite die Gesamtkraft (Gewichtskraft) nicht ändert.") },
              { points: 1, text: T("Alan büyüyünce P = F / A'ya göre basıncın küçüldüğünü açıklar.", "Explains that a larger area gives a smaller pressure by P = F / A.", "Erklärt, dass eine größere Fläche nach p = F / A einen kleineren Druck ergibt.") },
              { points: 1, text: T("Basıncı karın dayanabileceği değerle karşılaştırır.", "Compares the pressure with the value the snow can carry.", "Vergleicht den Druck mit dem Wert, den der Schnee trägt.") },
            ] },
        ],
      },
      { // 4: dört ayaklı hayvan (geyik)
        vars: {
          m: { values: [100, 125, 150, 175, 200] }, Ah: { values: [60, 80, 100, 120] }, P0: { values: [40, 50, 60, 75] },
          G: "m * 10", P4: "G / (4 * Ah / 10000) / 1000", P2: "G / (2 * Ah / 10000) / 1000", P3: "G / (3 * Ah / 10000) / 1000", mmax: "P0 * 1000 * 2 * Ah / 10000 / 10",
        },
        where: [isInt("mmax"), "P2 > P0 * 0.6", "P4 < P0", "mmax <= 250"],
        text: T(
          "Kütlesi {m} kg olan bir geyik, karla kaplı bir ormanda yürüyor. Dört toynağının her birinin kara değen alanı {Ah} cm²'dir. Buradaki kar en çok {P0} kPa'lık basınca dayanabiliyor; basınç bundan büyük olursa toynaklar kara gömülüyor. (g = 10 m/s²; ağırlık yere basan ayaklara eşit dağılır.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A deer of mass {m} kg walks through a snow-covered forest. Each of its four hooves touches the snow over an area of {Ah} cm². The snow here can withstand a pressure of at most {P0} kPa; if the pressure is greater, the hooves sink in. (g = 10 m/s²; the weight is shared equally by the feet on the ground.) Answer the following questions.",
          "Ein Hirsch der Masse {m} kg läuft durch einen verschneiten Wald. Jeder seiner vier Hufe berührt den Schnee mit einer Fläche von {Ah} cm². Der Schnee hält höchstens einem Druck von {P0} kPa stand; bei größerem Druck sinken die Hufe ein. (g = 10 m/s²; die Gewichtskraft verteilt sich gleichmäßig auf die Füße am Boden.) Beantworte die folgenden Fragen.",
        ),
        parts: [
          { answer: "P4", decimals: 1, unit: "kPa",
            text: T("Geyik dört ayağı üzerinde dururken bir toynağın kara uyguladığı basınç kaç kPa'dır?", "While the deer stands on all four feet, what pressure does one hoof exert on the snow, in kPa?", "Welchen Druck in kPa übt ein Huf auf den Schnee aus, während der Hirsch auf allen vier Beinen steht?"),
            partial: [{ points: 1, text: T("Ağırlığı bulur: G = {m} · 10 = {G} N.", "Finds the weight: G = {m} · 10 = {G} N.", "Bestimmt die Gewichtskraft: G = {m} · 10 = {G} N.") }, { points: 1, text: T("Alanı m² cinsine çevirir: {Ah} cm² = {=Ah/10000} m².", "Converts the area to m²: {Ah} cm² = {=Ah/10000} m².", "Rechnet die Fläche in m² um: {Ah} cm² = {=Ah/10000} m².") }],
            solution: T("G = {m} · 10 = {G} N. Dört ayakta her toynağa G / 4 = {=G/4} N düşer; A = {Ah} cm² = {=Ah/10000} m². P = {=G/4} / {=Ah/10000} = {=P4*1000:0} Pa = {P4:1} kPa.", "G = {m} · 10 = {G} N. On four feet each hoof carries G / 4 = {=G/4} N; A = {Ah} cm² = {=Ah/10000} m². P = {=G/4} / {=Ah/10000} = {=P4*1000:0} Pa = {P4:1} kPa.", "G = {m} · 10 = {G} N. Auf vier Beinen trägt jeder Huf G / 4 = {=G/4} N; A = {Ah} cm² = {=Ah/10000} m². p = {=G/4} / {=Ah/10000} = {=P4*1000:0} Pa = {P4:1} kPa.") },
          { answer: "P2", decimals: 1, unit: "kPa",
            text: T("Geyik koşarken bir an yalnız iki ayağı (çapraz) yerde olur. Bu anda bir toynağın kara uyguladığı basınç kaç kPa'dır?", "While running, the deer has only two feet (diagonal) on the ground at some instant. What pressure does one hoof exert on the snow then, in kPa?", "Beim Laufen stehen in manchen Augenblicken nur zwei Füße (diagonal) am Boden. Welchen Druck in kPa übt dann ein Huf auf den Schnee aus?"),
            partial: [{ points: 1, text: T("Ağırlığın iki toynağa eşit dağıldığını belirtir: G / 2 = {=G/2} N.", "States that the weight is shared equally by two hooves: G / 2 = {=G/2} N.", "Gibt an, dass sich die Gewichtskraft auf zwei Hufe verteilt: G / 2 = {=G/2} N.") }],
            solution: T("İki ayakta her toynağa G / 2 = {=G/2} N düşer: P = {=G/2} / {=Ah/10000} = {=P2*1000:0} Pa = {P2:1} kPa (dört ayaktakinin 2 katı). {if:P2 > P0|Bu değer {P0} kPa'dan büyük olduğu için toynaklar kara gömülür.|Bu değer {P0} kPa'yı aşmadığı için toynaklar gömülmez.}", "On two feet each hoof carries G / 2 = {=G/2} N: P = {=G/2} / {=Ah/10000} = {=P2*1000:0} Pa = {P2:1} kPa (twice the value on four feet). {if:P2 > P0|This is more than {P0} kPa, so the hooves sink in.|This does not exceed {P0} kPa, so the hooves do not sink in.}", "Auf zwei Beinen trägt jeder Huf G / 2 = {=G/2} N: p = {=G/2} / {=Ah/10000} = {=P2*1000:0} Pa = {P2:1} kPa (doppelt so groß wie auf vier Beinen). {if:P2 > P0|Das ist mehr als {P0} kPa; die Hufe sinken ein.|Das ist nicht mehr als {P0} kPa; die Hufe sinken nicht ein.}") },
          { answer: "mmax", decimals: 0, unit: "kg",
            text: T("Bu kar, iki ayak yerdeyken toynak alanı {Ah} cm² olan bir geyiğin gömülmeden yürümesine izin veriyorsa geyiğin kütlesi en çok kaç kg olabilir?", "If this snow lets a deer with a hoof area of {Ah} cm² walk without sinking while two feet are on the ground, what is the largest possible mass of the deer, in kg?", "Wenn dieser Schnee einem Hirsch mit {Ah} cm² Hufläche erlaubt, bei zwei Füßen am Boden ohne Einsinken zu laufen: Welche Masse (in kg) darf er höchstens haben?"),
            partial: [{ points: 1, text: T("F = P<sub>0</sub> · A bağıntısını iki toynak için kurar.", "Sets up F = P<sub>0</sub> · A for two hooves.", "Stellt F = p<sub>0</sub> · A für zwei Hufe auf.") }],
            solution: T("İki toynağın taşıyabileceği en büyük kuvvet F = P<sub>0</sub> · 2A = {=P0*1000} · {=2*Ah/10000} = {=P0*1000*2*Ah/10000:0} N. Bu kuvvet ağırlığa eşit olduğundan m = F / 10 = {mmax:0} kg.", "The largest force two hooves can carry is F = P<sub>0</sub> · 2A = {=P0*1000} · {=2*Ah/10000} = {=P0*1000*2*Ah/10000:0} N. This equals the weight, so m = F / 10 = {mmax:0} kg.", "Die größte Kraft, die zwei Hufe tragen, ist F = p<sub>0</sub> · 2A = {=P0*1000} · {=2*Ah/10000} = {=P0*1000*2*Ah/10000:0} N. Das ist die Gewichtskraft, also m = F / 10 = {mmax:0} kg.") },
          { text: T("Geyik yürürken bir ayağını kaldırıp üç ayağı üzerinde durursa bir toynağın kara uyguladığı basınç nasıl değişir?", "If the deer lifts one foot and stands on three feet, how does the pressure of one hoof on the snow change?", "Wie ändert sich der Druck eines Hufs auf den Schnee, wenn der Hirsch ein Bein hebt und auf drei Beinen steht?"),
            change: { before: "m / (4 * Ah)", after: "m / (3 * Ah)" },
            solution: T("Ağırlık aynı kalır, toynak alanı aynıdır; ağırlık 4 yerine 3 toynağa dağılır. Her toynağa düşen kuvvet {=G/4} N'dan {=G/3:0} N'a çıkar ve basınç artar.", "The weight and the hoof area stay the same, but the weight is shared by 3 hooves instead of 4. The force on each hoof rises from {=G/4} N to {=G/3:0} N and the pressure increases.", "Gewichtskraft und Hufläche bleiben gleich, doch die Last verteilt sich auf 3 statt 4 Hufe. Die Kraft je Huf steigt von {=G/4} N auf {=G/3:0} N und der Druck nimmt zu.") },
          { text: T("Geniş toynaklı hayvanların (örneğin ren geyiğinin) karda daha az battığını kuvvet, alan ve basınç kavramlarıyla açıklayınız. Toynak genişliği hayvanın ağırlığını değiştirir mi?", "Explain, using force, area and pressure, why broad-hoofed animals (for example reindeer) sink less in snow. Does the hoof width change the animal's weight?", "Erkläre mit Kraft, Fläche und Druck, warum Tiere mit breiten Hufen (z. B. Rentiere) weniger im Schnee einsinken. Ändert die Hufbreite die Gewichtskraft des Tieres?"),
            model: T("Hayvanın kara uyguladığı kuvvet ağırlığı olan {G} N'dur; toynak genişliği bunu değiştirmez. Geniş toynakta temas alanı büyür; P = F / A bağıntısına göre aynı kuvvet daha büyük alana dağılınca basınç küçülür. Basınç karın taşıyabileceği {P0} kPa'ı aşmayınca toynak gömülmez.", "The force the animal exerts on the snow is its weight, {G} N; the hoof width does not change it. A broad hoof has a larger contact area; by P = F / A the same force over a larger area gives a smaller pressure. When the pressure does not exceed the {P0} kPa the snow can carry, the hoof does not sink.", "Die Kraft des Tieres auf den Schnee ist seine Gewichtskraft, {G} N; die Hufbreite ändert sie nicht. Ein breiter Huf hat eine größere Auflagefläche; nach p = F / A ergibt dieselbe Kraft auf größerer Fläche einen kleineren Druck. Übersteigt er die {P0} kPa nicht, die der Schnee trägt, sinkt der Huf nicht ein."),
            rubric: [
              { points: 1, text: T("Toynak genişliğinin ağırlığı değiştirmediğini belirtir.", "States that the hoof width does not change the weight.", "Gibt an, dass die Hufbreite die Gewichtskraft nicht ändert.") },
              { points: 1, text: T("Alan büyüyünce P = F / A'ya göre basıncın küçüldüğünü açıklar.", "Explains that a larger area gives a smaller pressure by P = F / A.", "Erklärt, dass eine größere Fläche nach p = F / A einen kleineren Druck ergibt.") },
              { points: 1, text: T("Basıncı karın dayanabileceği değerle karşılaştırır.", "Compares the pressure with the value the snow can carry.", "Vergleicht den Druck mit dem Wert, den der Schnee trägt.") },
            ] },
        ],
      },
      { // 5: yük kızağı
        vars: {
          M: { values: [20, 30, 40] }, mc: { values: [40, 60, 80, 100] }, Lk: { values: [100, 120, 150] }, wk: { values: [40, 50, 60] }, P0: { values: [2, 2.5, 3, 4] }, mc2: { values: [120, 150, 180] },
          A: "Lk * wk", G: "(M + mc) * 10", P: "G / (A / 10000) / 1000", mmax: "P0 * 1000 * (A / 10000) / 10 - M", wmin: "(M + mc2) * 10 / (P0 * 1000) * 10000 / Lk",
        },
        where: [isInt("P * 10"), isInt("mmax"), isInt("wmin * 10"), "mmax > mc", "wmin > wk", "mmax <= 200", "P < P0"],
        text: T(
          "Kutup bölgesinde malzeme taşımak için kullanılan düz tabanlı bir kızağın kütlesi {M} kg, taban boyutları {Lk} cm × {wk} cm'dir (tabanın tamamı kara değer). Kızağın üzerine {mc} kg yük konuyor. Buradaki kar en çok {P0} kPa'lık basınca dayanabiliyor; basınç bundan büyük olursa kızak kara gömülüyor. (g = 10 m/s².) Buna göre aşağıdaki soruları cevaplayınız.",
          "A flat-bottomed sled used to haul supplies in a polar region has a mass of {M} kg and a base of {Lk} cm × {wk} cm (the whole base touches the snow). A load of {mc} kg is placed on the sled. The snow here can withstand a pressure of at most {P0} kPa; if the pressure is greater, the sled sinks in. (g = 10 m/s².) Answer the following questions.",
          "Ein Schlitten mit flachem Boden für den Materialtransport in der Polarregion hat die Masse {M} kg und eine Grundfläche von {Lk} cm × {wk} cm (der ganze Boden liegt auf dem Schnee). Auf den Schlitten wird eine Last von {mc} kg gelegt. Der Schnee hält höchstens einem Druck von {P0} kPa stand; bei größerem Druck sinkt der Schlitten ein. (g = 10 m/s².) Beantworte die folgenden Fragen.",
        ),
        parts: [
          { answer: "P", decimals: 1, unit: "kPa",
            text: T("Yüklü kızağın kara uyguladığı basınç kaç kPa'dır?", "What pressure does the loaded sled exert on the snow, in kPa?", "Welchen Druck in kPa übt der beladene Schlitten auf den Schnee aus?"),
            partial: [{ points: 1, text: T("Toplam ağırlığı bulur: G = ({M} + {mc}) · 10 = {G} N.", "Finds the total weight: G = ({M} + {mc}) · 10 = {G} N.", "Bestimmt die Gesamtgewichtskraft: G = ({M} + {mc}) · 10 = {G} N.") }, { points: 1, text: T("Taban alanını bulur: {A} cm² = {=A/10000} m².", "Finds the base area: {A} cm² = {=A/10000} m².", "Bestimmt die Grundfläche: {A} cm² = {=A/10000} m².") }],
            solution: T("G = ({M} + {mc}) · 10 = {G} N; A = {Lk} · {wk} = {A} cm² = {=A/10000} m². P = {G} / {=A/10000} = {=P*1000:0} Pa = {P:1} kPa.", "G = ({M} + {mc}) · 10 = {G} N; A = {Lk} · {wk} = {A} cm² = {=A/10000} m². P = {G} / {=A/10000} = {=P*1000:0} Pa = {P:1} kPa.", "G = ({M} + {mc}) · 10 = {G} N; A = {Lk} · {wk} = {A} cm² = {=A/10000} m². p = {G} / {=A/10000} = {=P*1000:0} Pa = {P:1} kPa.") },
          { answer: "mmax", decimals: 0, unit: "kg",
            text: T("Kızak gömülmeden en çok kaç kg yük taşıyabilir?", "What is the largest load, in kg, the sled can carry without sinking?", "Wie viel Last (in kg) kann der Schlitten höchstens tragen, ohne einzusinken?"),
            partial: [{ points: 1, text: T("Kızağın taşıyabileceği en büyük toplam kuvveti F = P<sub>0</sub> · A olarak bulur.", "Finds the largest total force the sled can carry, F = P<sub>0</sub> · A.", "Bestimmt die größte Gesamtkraft, die der Schlitten tragen kann: F = p<sub>0</sub> · A.") }],
            solution: T("En büyük toplam kuvvet F = P<sub>0</sub> · A = {=P0*1000} · {=A/10000} = {=P0*1000*A/10000:0} N, yani toplam kütle {=P0*1000*A/10000/10:0} kg. Yük = {=P0*1000*A/10000/10:0} − {M} = {mmax:0} kg.", "The largest total force is F = P<sub>0</sub> · A = {=P0*1000} · {=A/10000} = {=P0*1000*A/10000:0} N, i.e. a total mass of {=P0*1000*A/10000/10:0} kg. Load = {=P0*1000*A/10000/10:0} − {M} = {mmax:0} kg.", "Die größte Gesamtkraft ist F = p<sub>0</sub> · A = {=P0*1000} · {=A/10000} = {=P0*1000*A/10000:0} N, also eine Gesamtmasse von {=P0*1000*A/10000/10:0} kg. Last = {=P0*1000*A/10000/10:0} − {M} = {mmax:0} kg.") },
          { answer: "wmin", decimals: 1, unit: "cm",
            text: T("Kızağa {mc2} kg yük konacaksa, boyu {Lk} cm kalmak üzere kızağın genişliği en az kaç cm olmalıdır?", "If a load of {mc2} kg is to be placed on the sled, what must be its minimum width, in cm, with the length kept at {Lk} cm?", "Wie breit (in cm) muss der Schlitten mindestens sein, wenn eine Last von {mc2} kg aufgelegt wird und die Länge {Lk} cm bleibt?"),
            partial: [{ points: 1, text: T("A ≥ G / P<sub>0</sub> bağıntısını kurar.", "Sets up A ≥ G / P<sub>0</sub>.", "Stellt A ≥ G / p<sub>0</sub> auf.") }],
            solution: T("G = ({M} + {mc2}) · 10 = {=(M+mc2)*10} N; A ≥ G / P<sub>0</sub> = {=(M+mc2)*10} / {=P0*1000} = {=(M+mc2)*10/(P0*1000)} m² = {=(M+mc2)*10/(P0*1000)*10000:0} cm². Genişlik = {=(M+mc2)*10/(P0*1000)*10000:0} / {Lk} = {wmin:1} cm.", "G = ({M} + {mc2}) · 10 = {=(M+mc2)*10} N; A ≥ G / P<sub>0</sub> = {=(M+mc2)*10} / {=P0*1000} = {=(M+mc2)*10/(P0*1000)} m² = {=(M+mc2)*10/(P0*1000)*10000:0} cm². Width = {=(M+mc2)*10/(P0*1000)*10000:0} / {Lk} = {wmin:1} cm.", "G = ({M} + {mc2}) · 10 = {=(M+mc2)*10} N; A ≥ G / p<sub>0</sub> = {=(M+mc2)*10} / {=P0*1000} = {=(M+mc2)*10/(P0*1000)} m² = {=(M+mc2)*10/(P0*1000)*10000:0} cm². Breite = {=(M+mc2)*10/(P0*1000)*10000:0} / {Lk} = {wmin:1} cm.") },
          { text: T("Aynı yük, aynı boyutlarda iki özdeş kızağa eşit paylaştırılırsa her kızağın kara uyguladığı basınç nasıl değişir?", "If the same load is shared equally between two identical sleds of the same size, how does the pressure of each sled on the snow change?", "Wie ändert sich der Druck jedes Schlittens auf den Schnee, wenn dieselbe Last gleichmäßig auf zwei gleiche Schlitten gleicher Größe verteilt wird?"),
            change: { before: "(M + mc) / A", after: "(M + mc / 2) / A" },
            solution: T("Her kızağın alanı aynıdır; yük yarıya indiği için her kızağa düşen toplam ağırlık ({M} + {mc}) · 10 = {G} N'dan ({M} + {=mc/2}) · 10 = {=(M+mc/2)*10} N'a azalır. P = F / A olduğundan basınç azalır.", "Each sled has the same area; with the load halved, the total weight on each sled drops from ({M} + {mc}) · 10 = {G} N to ({M} + {=mc/2}) · 10 = {=(M+mc/2)*10} N. Since P = F / A, the pressure decreases.", "Jeder Schlitten hat dieselbe Fläche; mit halbierter Last sinkt die Gewichtskraft auf jedem von ({M} + {mc}) · 10 = {G} N auf ({M} + {=mc/2}) · 10 = {=(M+mc/2)*10} N. Wegen p = F / A wird der Druck kleiner.") },
          { text: T("Kızağın tabanının geniş yapılmasının kara gömülmeyi nasıl azalttığını kuvvet, alan ve basınç kavramlarıyla açıklayınız. Taban alanı kızağın ağırlığını değiştirir mi?", "Explain how a wide sled base reduces sinking, using force, area and pressure. Does the base area change the weight of the sled?", "Erkläre mit Kraft, Fläche und Druck, wie ein breiter Schlittenboden das Einsinken verringert. Ändert die Grundfläche die Gewichtskraft des Schlittens?"),
            model: T("Kızağın kara uyguladığı kuvvet toplam ağırlığı olan {G} N'dur; taban alanı bunu değiştirmez. Taban genişleyince temas alanı büyür; P = F / A bağıntısına göre aynı kuvvet daha büyük alana dağılır ve basınç küçülür. Basınç karın taşıyabileceği {P0} kPa'ı aşmadığı sürece kızak gömülmez.", "The force the sled exerts on the snow is its total weight, {G} N; the base area does not change it. A wider base increases the contact area; by P = F / A the same force is spread over a larger area and the pressure falls. As long as the pressure does not exceed the {P0} kPa the snow can carry, the sled does not sink.", "Die Kraft des Schlittens auf den Schnee ist seine gesamte Gewichtskraft, {G} N; die Grundfläche ändert sie nicht. Ein breiterer Boden vergrößert die Auflagefläche; nach p = F / A verteilt sich dieselbe Kraft auf größere Fläche und der Druck sinkt. Solange er die {P0} kPa nicht übersteigt, die der Schnee trägt, sinkt der Schlitten nicht ein."),
            rubric: [
              { points: 1, text: T("Taban alanının ağırlığı (kuvveti) değiştirmediğini belirtir.", "States that the base area does not change the weight (force).", "Gibt an, dass die Grundfläche die Gewichtskraft nicht ändert.") },
              { points: 1, text: T("Alan büyüyünce P = F / A'ya göre basıncın küçüldüğünü açıklar.", "Explains that a larger area gives a smaller pressure by P = F / A.", "Erklärt, dass eine größere Fläche nach p = F / A einen kleineren Druck ergibt.") },
              { points: 1, text: T("Basıncı karın dayanabileceği değerle karşılaştırır.", "Compares the pressure with the value the snow can carry.", "Vergleicht den Druck mit dem Wert, den der Schnee trägt.") },
            ] },
        ],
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

  // ---------- ISKELET fiz9-basinc-sivi-dogrudan-kolay (aile-19, Muzaffer-A19): durgun sıvı basıncı P = ρ·g·h, doğrudan ----------
  { // blok kapsamı (aile-19, Muzaffer-A19)
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const dist = (exprs, k) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
    const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
    const S = { min: 1, max: 5 };
    QB.add({
      id: "fiz9-basinc-sivi-dogrudan-kolay", subject: "fizik", topic: "basinc", grade: 9, level: 1,
      aile: "sivi-basinci", unit: "kPa", decimals: 0,
      scenarios: [
        { // k1 gölde dalgıç: su, derinlik metre
          vars: { s: S, h: "pick(s, 5, 8, 12, 15, 20)", P: "10 * h", d1: "10 * h + 100", d2: "h", d3: "100 * h", d4: "5 * h" },
          where: [...dist(["P", "d1", "d2", "d3", "d4"], 0)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 172), y0 = 30, k = 4.4, yc = y0 + v.h * k;
            s.add(f.rect(20, y0, 280, 130, "liq"), f.line(20, y0, 300, y0, "ln"), f.ground(20, 300, y0 + 130), f.kisi(190, yc + 17, 38), f.dot(190, yc, 3),
              f.text(26, y0 - 12, FC(f, "su yüzeyi", "water surface", "Wasseroberfläche"), { a: "start", cls: "mut" }), f.dimV(110, y0, yc, "h = " + f.$("h") + " m", true, true), f.text(262, y0 + 112, FC(f, "su", "water", "Wasser"), { halo: true }));
            return s;
          },
          text: X((w) => w("Durgun bir gölde bir dalgıç, su yüzeyinden {h} m aşağıda bekliyor. Suyun yoğunluğu 1000 kg/m³, g = 10 m/s² alınırsa dalgıcın bulunduğu noktada suyun oluşturduğu basınç kaç kPa'dır? (Açık hava basıncını hesaba katmayınız.)",
            "A diver waits {h} m below the surface of a still lake. Taking the density of water as 1000 kg/m³ and g = 10 m/s², what is the pressure caused by the water at the diver's position, in kPa? (Ignore atmospheric pressure.)",
            "Ein Taucher wartet {h} m unter der Oberfläche eines ruhigen Sees. Mit der Dichte des Wassers 1000 kg/m³ und g = 10 m/s²: Wie groß ist der vom Wasser verursachte Druck an der Position des Tauchers, in kPa? (Luftdruck nicht berücksichtigen.)")),
          steps: X((w) => [
            w("Sıvı basıncı P = ρ·g·h. Derinlik h = {h} m, ρ = 1000 kg/m³, g = 10 m/s².", "Liquid pressure P = ρ·g·h with depth h = {h} m, ρ = 1000 kg/m³, g = 10 m/s².", "Flüssigkeitsdruck P = ρ·g·h mit Tiefe h = {h} m, ρ = 1000 kg/m³, g = 10 m/s²."),
            w("P = 1000 · 10 · {h} = {=10000*h:0} Pa = {=10*h:0} kPa.", "P = 1000 · 10 · {h} = {=10000*h:0} Pa = {=10*h:0} kPa.", "P = 1000 · 10 · {h} = {=10000*h:0} Pa = {=10*h:0} kPa."),
          ]),
        },
        { // k2 yağ deposu: vananın derinliği (depo yüksekliği verilmiş, dikkat dağıtıcı)
          vars: { s: S, H: "8", h: "pick(s, 2, 3, 5, 6, 7)", P: "8 * h", d1: "8 * H", d2: "8 * (H - h)", d3: "10 * h", d4: "80 * h" },
          where: [...dist(["P", "d1", "d2", "d3", "d4"], 0)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 172), k = 15, yv = 18 + v.h * k;
            s.add(f.vessel(100, 18, 100, 120, 120, "liq2"), f.circle(200, yv, 5, "obj"), f.line(205, yv, 238, yv, "ln thick"), f.rect(236, yv - 6, 6, 12, "obj"),
              f.dimV(86, 18, 138, "H = " + f.$("H") + " m", true, true), f.dimV(270, 18, yv, "h = " + f.$("h") + " m", false, true), f.text(150, 78, FC(f, "yağ", "oil", "Öl"), { halo: true }), f.text(222, yv - 18, FC(f, "vana", "valve", "Ventil"), { size: 11, cls: "mut", halo: true }), f.ground(70, 230, 138));
            return s;
          },
          text: X((w) => w("Yoğunluğu 800 kg/m³ olan yağın {H} m yüksekliğe kadar doldurulduğu açık bir depoda, yağ yüzeyinden {h} m aşağıda bir vana bulunuyor. g = 10 m/s² alınırsa vananın bulunduğu noktada yağın oluşturduğu basınç kaç kPa'dır? (Açık hava basıncını hesaba katmayınız.)",
            "An open tank is filled with oil of density 800 kg/m³ up to a height of {H} m. A valve sits {h} m below the oil surface. Taking g = 10 m/s², what is the pressure caused by the oil at the valve, in kPa? (Ignore atmospheric pressure.)",
            "Ein offener Tank ist bis zu einer Höhe von {H} m mit Öl der Dichte 800 kg/m³ gefüllt. Ein Ventil sitzt {h} m unter der Ölfläche. Mit g = 10 m/s²: Wie groß ist der vom Öl verursachte Druck am Ventil, in kPa? (Luftdruck nicht berücksichtigen.)")),
          steps: X((w) => [
            w("Basınç yağ yüzeyinden olan derinliğe bağlıdır; depo yüksekliği ({H} m) sorulan noktaya etki etmez. h = {h} m.", "The pressure depends on the depth below the oil surface; the height of the tank ({H} m) does not matter. h = {h} m.", "Der Druck hängt von der Tiefe unter der Ölfläche ab; die Tankhöhe ({H} m) spielt keine Rolle. h = {h} m."),
            w("P = ρ·g·h = 800 · 10 · {h} = {=8000*h:0} Pa = {=8*h:0} kPa.", "P = ρ·g·h = 800 · 10 · {h} = {=8000*h:0} Pa = {=8*h:0} kPa.", "P = ρ·g·h = 800 · 10 · {h} = {=8000*h:0} Pa = {=8*h:0} kPa."),
          ]),
        },
        { // k3 cıva dolu kap: cm → kPa
          vars: { s: S, h: "pick(s, 5, 10, 15, 25, 50)", P: "1.36 * h", d1: "13.6 * h", d2: "0.136 * h", d3: "0.1 * h", d4: "1.36 * h + 100" },
          unit: "kPa", decimals: 1,
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 172), lh = v.h * 1.9;
            s.add(f.vessel(120, 20, 70, 124, lh, "liq3"), f.dimV(108, 144 - lh, 144, "h = " + f.$("h") + " cm", true, true), f.text(155, 144 - lh / 2, FC(f, "cıva", "mercury", "Quecksilber"), { halo: true }), f.ground(100, 210, 144),
              f.text(214, 70, FC(f, "ρ = 13,6 g/cm³", "ρ = 13.6 g/cm³", "ρ = 13,6 g/cm³"), { a: "start", cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir kapta {h} cm yüksekliğinde cıva vardır. Cıvanın yoğunluğu 13,6 g/cm³, g = 10 m/s² alınırsa kabın tabanındaki sıvı basıncı kaç kPa'dır? (Açık hava basıncını hesaba katmayınız.)",
            "A vessel contains mercury {h} cm deep. Taking the density of mercury as 13.6 g/cm³ and g = 10 m/s², what is the liquid pressure at the bottom of the vessel, in kPa? (Ignore atmospheric pressure.)",
            "Ein Gefäß enthält Quecksilber mit einer Höhe von {h} cm. Mit der Dichte von Quecksilber 13,6 g/cm³ und g = 10 m/s²: Wie groß ist der Flüssigkeitsdruck am Gefäßboden, in kPa? (Luftdruck nicht berücksichtigen.)")),
          steps: X((w) => [
            w("Birimleri SI'ya çevir: ρ = 13,6 g/cm³ = 13600 kg/m³, h = {h} cm = {=h/100:2} m.", "Convert to SI: ρ = 13.6 g/cm³ = 13600 kg/m³, h = {h} cm = {=h/100:2} m.", "In SI umrechnen: ρ = 13,6 g/cm³ = 13600 kg/m³, h = {h} cm = {=h/100:2} m."),
            w("P = ρ·g·h = 13600 · 10 · {=h/100:2} = {=1360*h:0} Pa = {=1.36*h:1} kPa.", "P = ρ·g·h = 13600 · 10 · {=h/100:2} = {=1360*h:0} Pa = {=1.36*h:1} kPa.", "P = ρ·g·h = 13600 · 10 · {=h/100:2} = {=1360*h:0} Pa = {=1.36*h:1} kPa."),
          ]),
        },
        { // k4 denizaltı penceresi: yoğunluk g/cm³ verilmiş
          vars: { s: S, rho: "pick(s, 1.03, 1.03, 1.2, 1.2, 1.1)", h: "pick(s, 10, 30, 20, 50, 40)", P: "rho * 10 * h", d1: "rho * h", d2: "rho * 10000 * h", d3: "10 * h", d4: "rho * 10 * h + 100" },
          where: [isInt("P"), ...dist(["P", "d1", "d2", "d3", "d4"], 0)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 172), y0 = 24, yw = y0 + v.h * 2.4;
            s.add(f.rect(20, y0, 280, 130, "liq"), f.line(20, y0, 300, y0, "ln"), f.ground(20, 300, y0 + 130), f.rect(90, yw - 11, 100, 24, "obj", 12), f.rect(125, yw - 20, 22, 10, "obj", 2), f.circle(176, yw, 5, "ghost"), f.dot(176, yw, 2),
              f.dimV(236, y0, yw, "h = " + f.$("h") + " m", false, true), f.text(36, y0 + 14, "ρ = " + f.$("rho") + " g/cm³", { a: "start", cls: "mut" }), f.text(36, y0 + 114, FC(f, "denizaltı", "submarine", "U-Boot"), { a: "start", cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Yoğunluğu {rho} g/cm³ olan tuzlu suda bir denizaltı, yüzeyden {h} m derinde duruyor. g = 10 m/s² alınırsa denizaltının yan penceresine tuzlu suyun uyguladığı basınç kaç kPa'dır? (Açık hava basıncını hesaba katmayınız.)",
            "A submarine rests {h} m below the surface in salt water of density {rho} g/cm³. Taking g = 10 m/s², what is the pressure the salt water exerts on the submarine's side window, in kPa? (Ignore atmospheric pressure.)",
            "Ein U-Boot ruht {h} m unter der Oberfläche in Salzwasser der Dichte {rho} g/cm³. Mit g = 10 m/s²: Wie groß ist der Druck, den das Salzwasser auf das Seitenfenster des U-Boots ausübt, in kPa? (Luftdruck nicht berücksichtigen.)")),
          steps: X((w) => [
            w("ρ = {rho} g/cm³ = {=rho*1000:0} kg/m³ (1 g/cm³ = 1000 kg/m³).", "ρ = {rho} g/cm³ = {=rho*1000:0} kg/m³ (1 g/cm³ = 1000 kg/m³).", "ρ = {rho} g/cm³ = {=rho*1000:0} kg/m³ (1 g/cm³ = 1000 kg/m³)."),
            w("P = ρ·g·h = {=rho*1000:0} · 10 · {h} = {=rho*10000*h:0} Pa = {=rho*10*h:0} kPa.", "P = ρ·g·h = {=rho*1000:0} · 10 · {h} = {=rho*10000*h:0} Pa = {=rho*10*h:0} kPa.", "P = ρ·g·h = {=rho*1000:0} · 10 · {h} = {=rho*10000*h:0} Pa = {=rho*10*h:0} kPa."),
          ]),
        },
        { // k5 kerosen kulesi: manometre taban yüksekliğinde → derinlik H − y
          vars: { s: S, H: "pick(s, 6, 8, 10, 5, 12)", y: "pick(s, 2, 3, 4, 2, 5)", P: "8 * (H - y)", d1: "8 * H", d2: "8 * y", d3: "8 * (H + y)", d4: "10 * (H - y)" },
          where: [...dist(["P", "d1", "d2", "d3", "d4"], 0)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 176), k = 130 / v.H, yg = 154 - v.y * k;
            s.add(f.vessel(80, 24, 100, 130, 130, "liq2"), f.circle(192, yg, 9, "obj"), f.line(180, yg, 183, yg, "ln thick"), f.text(210, yg, "P = ?", { a: "start", cls: "b", size: 12 }),
              f.dimV(66, 24, 154, "H = " + f.$("H") + " m", true, true), f.dimV(278, yg, 154, "y = " + f.$("y") + " m", false, true), f.text(130, 70, FC(f, "gazyağı", "kerosene", "Kerosin"), { halo: true }), f.ground(60, 200, 154));
            return s;
          },
          text: X((w) => w("Yoğunluğu 800 kg/m³ olan gazyağıyla {H} m yüksekliğe kadar doldurulmuş açık bir depoda, deponun tabanından {y} m yukarıdaki bir noktaya bir manometre bağlanmıştır. g = 10 m/s² alınırsa manometrenin gösterdiği sıvı basıncı kaç kPa'dır? (Açık hava basıncını hesaba katmayınız.)",
            "An open tank is filled with kerosene of density 800 kg/m³ up to a height of {H} m. A pressure gauge is connected {y} m above the bottom of the tank. Taking g = 10 m/s², what liquid pressure does the gauge show, in kPa? (Ignore atmospheric pressure.)",
            "Ein offener Tank ist bis zu einer Höhe von {H} m mit Kerosin der Dichte 800 kg/m³ gefüllt. Ein Manometer ist {y} m über dem Tankboden angeschlossen. Mit g = 10 m/s²: Welchen Flüssigkeitsdruck zeigt das Manometer an, in kPa? (Luftdruck nicht berücksichtigen.)")),
          steps: X((w) => [
            w("Manometrenin yüzeyden derinliği h = H − y = {H} − {y} = {=H-y:0} m.", "The depth of the gauge below the surface is h = H − y = {H} − {y} = {=H-y:0} m.", "Die Tiefe des Manometers unter der Oberfläche ist h = H − y = {H} − {y} = {=H-y:0} m."),
            w("P = ρ·g·h = 800 · 10 · {=H-y:0} = {=8000*(H-y):0} Pa = {=8*(H-y):0} kPa.", "P = ρ·g·h = 800 · 10 · {=H-y:0} = {=8000*(H-y):0} Pa = {=8*(H-y):0} kPa.", "P = ρ·g·h = 800 · 10 · {=H-y:0} = {=8000*(H-y):0} Pa = {=8*(H-y):0} kPa."),
          ]),
        },
      ],
    });
    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

  // ---------- ISKELET fiz9-basinc-acik-hava-torricelli-kolay (aile-19, Muzaffer-A19): açık hava basıncı, Torricelli düzeneği, doğrudan ----------
  { // blok kapsamı (aile-19, Muzaffer-A19)
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const dist = (exprs, k) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
    const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
    const S = { min: 1, max: 5 };
    // Dikey Torricelli tüpü + kap: hpx sütun yüksekliği (px), cls sıvı sınıfı, hEt sütun ölçü etiketi, p0 (kapın yüzeyine inen basınç okları için etiket, boş: yok)
    const tor = (f, hpx, cls, hEt, p0, sivi) => {
      const s = f.svg(320, 176), ys = 142, ytop = Math.max(40, ys - hpx);
      s.add(f.rect(127, ytop, 44, ys - ytop, cls), f.vessel(90, 132, 140, 30, 20, cls), f.polyline([[126, 150], [126, 16], [172, 16], [172, 150]], "ln"),
        f.text(149, (16 + ytop) / 2, FC(f, "boşluk", "vacuum", "Vakuum"), { size: 11, cls: "mut" }), f.dimV(110, ytop, ys, hEt, true, true), f.text(160, 170, sivi, { cls: "mut", size: 11 }));
      if (p0) s.add(f.arrow(196, 110, 196, 136, "acc"), f.arrow(220, 110, 220, 136, "acc"), f.text(174, 98, p0, { cls: "mut", size: 12, a: "start" }));
      return s;
    };
    QB.add({
      id: "fiz9-basinc-acik-hava-torricelli-kolay", subject: "fizik", topic: "basinc", grade: 9, level: 1,
      aile: "torricelli", unit: "kPa", decimals: 1,
      scenarios: [
        { // k1 cıva barometresi: sütun yüksekliği → açık hava basıncı
          vars: { s: S, h: "pick(s, 75, 70, 60, 50, 80)", P: "1.36 * h", d1: "13.6 * h", d2: "0.136 * h", d3: "h", d4: "0.1 * h" },
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => tor(f, v.h * 1.2, "liq3", "h = " + f.$("h") + " cm", null, FC(f, "cıva", "mercury", "Quecksilber")),
          text: X((w) => w("Torricelli düzeneğinde, bir yerde cıva sütununun kap yüzeyinden yüksekliği {h} cm ölçülüyor; tüpün üst kısmında boşluk vardır. Cıvanın yoğunluğu 13,6 g/cm³, g = 10 m/s² alınırsa bu yerdeki açık hava basıncı kaç kPa'dır?",
            "In a Torricelli set-up the height of the mercury column above the surface in the dish is {h} cm at some place; there is a vacuum at the top of the tube. Taking the density of mercury as 13.6 g/cm³ and g = 10 m/s², what is the atmospheric pressure there, in kPa?",
            "Bei einem Torricelli-Versuch beträgt die Höhe der Quecksilbersäule über dem Spiegel in der Schale an einem Ort {h} cm; im oberen Teil der Röhre ist ein Vakuum. Mit der Dichte von Quecksilber 13,6 g/cm³ und g = 10 m/s²: Wie groß ist der Luftdruck dort, in kPa?")),
          steps: X((w) => [
            w("Tüpün üstü boşluk olduğundan açık hava basıncı, sütunun kap seviyesinde yaptığı basınca eşittir: P₀ = ρ·g·h.", "The top of the tube is a vacuum, so the atmospheric pressure equals the pressure of the column at the level of the dish: P₀ = ρ·g·h.", "Oben in der Röhre ist Vakuum, also ist der Luftdruck gleich dem Druck der Säule auf Höhe des Schalenspiegels: P₀ = ρ·g·h."),
            w("P₀ = 13600 · 10 · {=h/100:2} = {=1360*h:0} Pa = {=1.36*h:1} kPa.", "P₀ = 13600 · 10 · {=h/100:2} = {=1360*h:0} Pa = {=1.36*h:1} kPa.", "P₀ = 13600 · 10 · {=h/100:2} = {=1360*h:0} Pa = {=1.36*h:1} kPa."),
          ]),
        },
        { // k2 ters: basınç verilmiş → cıva sütunu yüksekliği
          vars: { s: S, h: "pick(s, 75, 70, 60, 50, 80)", P: "1.36 * h", d1: "P / 13.6", d2: "P * 1.36", d3: "P / 2.72", d4: "P" },
          unit: "cm", decimals: 0,
          where: [isInt("P", 1), ...dist(["h", "d1", "d2", "d3", "d4"], 0)],
          answer: "h", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => tor(f, v.h * 1.2, "liq3", "h = ?", "P₀ = " + f.$("P") + " kPa", FC(f, "cıva", "mercury", "Quecksilber")),
          text: X((w) => w("Bir hava durumu istasyonunda cıvalı barometrenin bulunduğu yerde açık hava basıncı {P} kPa'dır. Cıvanın yoğunluğu 13,6 g/cm³, g = 10 m/s² alınırsa tüpteki cıva sütununun kap yüzeyinden yüksekliği kaç cm olur?",
            "At a weather station the atmospheric pressure at the mercury barometer is {P} kPa. Taking the density of mercury as 13.6 g/cm³ and g = 10 m/s², how high above the dish surface, in cm, is the mercury column in the tube?",
            "An einer Wetterstation beträgt der Luftdruck am Quecksilberbarometer {P} kPa. Mit der Dichte von Quecksilber 13,6 g/cm³ und g = 10 m/s²: Wie hoch, in cm, steht die Quecksilbersäule in der Röhre über dem Schalenspiegel?")),
          steps: X((w) => [
            w("P₀ = ρ·g·h ise h = P₀ / (ρ·g). P₀ = {P} kPa = {=P*1000:0} Pa.", "From P₀ = ρ·g·h we get h = P₀ / (ρ·g). P₀ = {P} kPa = {=P*1000:0} Pa.", "Aus P₀ = ρ·g·h folgt h = P₀ / (ρ·g). P₀ = {P} kPa = {=P*1000:0} Pa."),
            w("h = {=P*1000:0} / (13600 · 10) = {=P*1000/136000:3} m = {=h:0} cm.", "h = {=P*1000:0} / (13600 · 10) = {=P*1000/136000:3} m = {=h:0} cm.", "h = {=P*1000:0} / (13600 · 10) = {=P*1000/136000:3} m = {=h:0} m·10⁻² = {=h:0} cm."),
          ]),
        },
        { // k3 su barometresi: sütun yüksekliği (m)
          vars: { s: S, P: "pick(s, 100, 100, 95, 90, 102)", h: "P / 10", d1: "P * 10", d2: "P / 100", d3: "P / 13.6", d4: "P" },
          unit: "m", decimals: 1,
          where: [isInt("h", 1), ...dist(["h", "d1", "d2", "d3", "d4"], 1)],
          answer: "h", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => tor(f, 124, "liq", "h = ?", "P₀ = " + f.$("P") + " kPa", FC(f, "su", "water", "Wasser")),
          text: X((w) => w("Bir öğrenci, cıva yerine su kullanarak Torricelli düzeneğini kuruyor; bulunduğu yerde açık hava basıncı {P} kPa'dır. Suyun yoğunluğu 1000 kg/m³, g = 10 m/s² alınırsa tüpteki su sütununun kap yüzeyinden yüksekliği kaç m olur? (Tüp yeterince uzundur.)",
            "A student builds the Torricelli experiment with water instead of mercury; the atmospheric pressure at that place is {P} kPa. Taking the density of water as 1000 kg/m³ and g = 10 m/s², how high above the dish surface, in m, does the water column stand? (The tube is long enough.)",
            "Eine Schülerin baut den Torricelli-Versuch mit Wasser statt Quecksilber auf; der Luftdruck an diesem Ort beträgt {P} kPa. Mit der Dichte von Wasser 1000 kg/m³ und g = 10 m/s²: Wie hoch, in m, steht die Wassersäule über dem Schalenspiegel? (Die Röhre ist lang genug.)")),
          steps: X((w) => [
            w("Sütunun basıncı açık hava basıncına eşit olur: ρ·g·h = P₀, P₀ = {P} kPa = {=P*1000:0} Pa.", "The pressure of the column equals the atmospheric pressure: ρ·g·h = P₀, P₀ = {P} kPa = {=P*1000:0} Pa.", "Der Druck der Säule gleicht dem Luftdruck: ρ·g·h = P₀, P₀ = {P} kPa = {=P*1000:0} Pa."),
            w("h = P₀ / (ρ·g) = {=P*1000:0} / (1000 · 10) = {=P/10:1} m.", "h = P₀ / (ρ·g) = {=P*1000:0} / (1000 · 10) = {=P/10:1} m.", "h = P₀ / (ρ·g) = {=P*1000:0} / (1000 · 10) = {=P/10:1} m."),
          ]),
        },
        { // k4 dağ başında eğik tüp: düşey yükseklik sabit, tüp boyunca uzunluk L = h / sin30
          vars: { s: S, h: "pick(s, 54, 50, 45, 40, 60)", L: "2 * h", d1: "h", d2: "h / 2", d3: "h / cos(30)", d4: "h * sqrt(3)" },
          unit: "cm", decimals: 1,
          where: [...dist(["L", "d1", "d2", "d3", "d4"], 1)],
          answer: "L", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 176), k = 1.1, ys = 132, c = Math.cos(Math.PI / 6), sn = 0.5, x0 = 70, y0 = 150, tm = (y0 - ys) / sn, tt = tm + 2 * v.h * k, o = 7;
            const P = (t, d) => [x0 + t * c + d * sn, y0 - t * sn + d * c];
            const col = [P(0, -o + 1), P(tt, -o + 1), P(tt, o - 1), P(0, o - 1)], tube = (d) => [P(0, d), P(205, d)];
            const xt = P(tt, 0)[0], yt = P(tt, 0)[1];
            s.add(f.poly(col, "liq3"), f.vessel(20, 120, 120, 40, 28, "liq3"), f.line(...tube(-o).flat(), "ln"), f.line(...tube(o).flat(), "ln"), f.line(...P(205, -o), ...P(205, o)),
              f.line(100, ys, 190, ys, "dash"), f.text(176, 124, "30°", { size: 12 }), f.line(xt, yt, xt + 38, yt, "dash"), f.line(xt + 38, ys, xt + 30, ys, "dash"), f.dimV(xt + 34, yt, ys, "h = " + f.$("h") + " cm", false, true),
              f.text(P(tm + 50, -24)[0] - 8, P(tm + 50, -24)[1], "L = ?", { cls: "b", size: 12 }), f.text(40, 112, FC(f, "cıva", "mercury", "Quecksilber"), { cls: "mut", size: 11, a: "start" }));
            return s;
          },
          text: X((w) => w("Bir dağ evinde, Torricelli düzeneğinde düşey tüpteki cıva sütununun kap yüzeyinden yüksekliği {h} cm ölçülüyor. Tüp, ağzı cıvanın içinde kalacak biçimde eğilerek yatayla 30° açı yapıyor. Tüpte cıva sütununun uzunluğu (tüp boyunca) kaç cm olur? (sin 30° = 0,5)",
            "At a mountain hut the mercury column in a vertical Torricelli tube stands {h} cm above the surface in the dish. The tube is tilted, with its open end staying in the mercury, until it makes 30° with the horizontal. What is the length of the mercury column along the tube, in cm? (sin 30° = 0.5)",
            "In einer Berghütte steht die Quecksilbersäule in der senkrechten Torricelli-Röhre {h} cm über dem Schalenspiegel. Die Röhre wird so gekippt, dass ihr offenes Ende im Quecksilber bleibt und sie 30° mit der Waagerechten bildet. Wie lang, in cm, ist die Quecksilbersäule entlang der Röhre? (sin 30° = 0,5)")),
          steps: X((w) => [
            w("Açık hava basıncı değişmediği için sütunun düşey yüksekliği değişmez: h = {h} cm.", "The atmospheric pressure does not change, so the vertical height of the column stays h = {h} cm.", "Der Luftdruck ändert sich nicht, also bleibt die senkrechte Höhe der Säule h = {h} cm."),
            w("Tüp boyunca uzunluk L, h = L·sin 30° ile bağlıdır: L = {h} / 0,5 = {=2*h:0} cm.", "The length along the tube L is related by h = L·sin 30°: L = {h} / 0.5 = {=2*h:0} cm.", "Die Länge entlang der Röhre L folgt aus h = L·sin 30°: L = {h} / 0,5 = {=2*h:0} cm."),
          ]),
        },
        { // k5 vantuz: kuvvet = P0 · A (içi vakum)
          vars: { s: S, P: "pick(s, 100, 100, 90, 100, 80)", A: "pick(s, 10, 20, 25, 30, 40)", F: "P * A / 10", d1: "P * A", d2: "P * A / 100", d3: "P / (A * 10)", d4: "P * A / 20" },
          unit: "N", decimals: 0,
          where: [isInt("F"), ...dist(["F", "d1", "d2", "d3", "d4"], 0)],
          answer: "F", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 150);
            s.add(f.vantuz(50, 66, 64, { kuvvet: { et: "F = ?", L: 70 } }), f.text(100, 116, FC(f, "içi: vakum", "inside: vacuum", "innen: Vakuum"), { cls: "mut", size: 12 }), f.text(100, 136, "A = " + f.$("A") + " cm²", { cls: "mut" }), f.text(160, 20, FC(f, "dış basınç P₀ = ", "outside pressure P₀ = ", "Außendruck P₀ = ") + f.$("P") + " kPa", { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir mutfak duvarındaki düzgün fayansa, alanı {A} cm² olan bir vantuz yapıştırılıyor; vantuzun içi tam vakumdur. Dış (açık hava) basıncı {P} kPa'dır. Vantuzu duvardan koparmak için duvara dik doğrultuda en az kaç N'luk kuvvet uygulamak gerekir?",
            "A suction cup of area {A} cm² is pressed onto a smooth tile on a kitchen wall; the inside of the cup is a perfect vacuum. The outside (atmospheric) pressure is {P} kPa. What is the minimum force, in N, perpendicular to the wall that is needed to pull the cup off?",
            "Ein Saugnapf mit einer Fläche von {A} cm² wird auf eine glatte Fliese an einer Küchenwand gedrückt; das Innere des Saugnapfs ist ein ideales Vakuum. Der Außendruck (Luftdruck) beträgt {P} kPa. Welche Kraft, in N, senkrecht zur Wand ist mindestens nötig, um den Saugnapf abzuziehen?")),
          steps: X((w) => [
            w("Alanı m²'ye çevir: A = {A} cm² = {=A/10000:4} m²; P₀ = {P} kPa = {=P*1000:0} Pa.", "Convert the area: A = {A} cm² = {=A/10000:4} m²; P₀ = {P} kPa = {=P*1000:0} Pa.", "Fläche umrechnen: A = {A} cm² = {=A/10000:4} m²; P₀ = {P} kPa = {=P*1000:0} Pa."),
            w("İçeride basınç yok, dışarıdaki hava vantuzu duvara F = P₀·A kuvvetiyle bastırır: F = {=P*1000:0} · {=A/10000:4} = {=P*A/10:0} N.", "There is no pressure inside, so the outside air presses the cup onto the wall with F = P₀·A: F = {=P*1000:0} · {=A/10000:4} = {=P*A/10:0} N.", "Innen herrscht kein Druck, die Außenluft presst den Saugnapf mit F = P₀·A an die Wand: F = {=P*1000:0} · {=A/10000:4} = {=P*A/10:0} N."),
          ]),
        },
      ],
    });
    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

  // ---------- ISKELET fiz9-basinc-pascal-hidrolik-kolay (aile-19, Muzaffer-A19): Pascal ilkesi, iki pistonlu hidrolik düzenek, doğrudan ----------
  { // blok kapsamı (aile-19, Muzaffer-A19)
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const dist = (exprs, k) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
    const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
    const S = { min: 1, max: 5 };
    // İki pistonlu bağlantılı düzenek: piston genişlikleri √alan ile orantılı (ölçekli). o: {a1, a2 (cm²), f1 (sol üst etiket), yuk: "araba"|"balya"|"araba2"|"gosterge"|"yok", yukEt, a1Et, a2Et, x1, x2 (kayma etiketleri)}
    const hid = (f, o) => {
      const s = f.svg(320, 186), c = 124 / Math.sqrt(o.a2), wl = Math.max(16, c * Math.sqrt(o.a1)), wr = c * Math.sqrt(o.a2);
      const cl = 36 + wl / 2, xl1 = cl - wl / 2, xl2 = cl + wl / 2, xr2 = 304, xr1 = xr2 - wr, cr = (xr1 + xr2) / 2, yp = o.yp || 84;
      s.add(f.rect(xl1, yp + 8, wl, 140 - yp - 8, "liq"), f.rect(xr1, yp + 8, wr, 140 - yp - 8, "liq"), f.rect(xl1, 118, xr2 - xl1, 22, "liq"),
        f.polyline([[xl1, 44], [xl1, 140], [xr2, 140], [xr2, 44]]), f.polyline([[xl2, 44], [xl2, 118], [xr1, 118], [xr1, 44]]),
        f.rect(xl1 + 1, yp, wl - 2, 8, "obj"), f.rect(xr1 + 1, o.ypR || yp, wr - 2, 8, "obj"));
      s.add(f.text(cl, 158, o.a1Et, { size: 11, cls: "mut" }), f.text(cr, 158, o.a2Et, { size: 11, cls: "mut" }));
      if (o.f1) s.add(f.arrow(cl, 14, cl, yp - 4, "acc"), f.text(cl + 8, 24, o.f1, { a: "start", size: 12 }));
      const yr = o.ypR || yp;
      if (o.yuk === "araba") s.add(f.car(cr - 28, yr - 3, 56), f.text(cr, yr - 46, o.yukEt, { halo: true }));
      if (o.yuk === "balya") s.add(f.rect(cr - wr / 2 + 6, yr - 36, wr - 12, 36, "obj", 3), f.text(cr, yr - 18, FC(f, "balya", "bale", "Ballen"), { halo: true }), f.rect(cr - wr / 2 - 4, 18, wr + 8, 8, "obj"), f.line(cr - wr / 2 + 2, 26, cr - wr / 2 + 2, yr - 36, "ln thick"), f.line(cr + wr / 2 - 2, 26, cr + wr / 2 - 2, yr - 36, "ln thick"), f.text(cr, 8, o.yukEt, { halo: true }));
      if (o.yuk === "gosterge") s.add(f.circle((xl2 + xr1) / 2, 92, 17, "obj"), f.line((xl2 + xr1) / 2, 109, (xl2 + xr1) / 2, 118, "ln thick"), f.text((xl2 + xr1) / 2, 62, o.yukEt, { size: 12, cls: "b" }));
      if (o.yuk === "lift") s.add(f.rect(cr - 40, yr - 8, 80, 8, "obj"), f.car(cr - 28, yr - 11, 56), f.text(cr, yr - 54, o.yukEt, { halo: true }), f.rect(cr - 40, yr, 6, 0, "obj"));
      if (o.x1) s.add(f.dimV(xl2 + 14, yp, yp + o.dx1, o.x1, false, true), f.dimV(xr1 - 14, yr - o.dx2, yr, o.x2, true, true));
      return s;
    };
    QB.add({
      id: "fiz9-basinc-pascal-hidrolik-kolay", subject: "fizik", topic: "basinc", grade: 9, level: 1,
      aile: "hidrolik-sistem", unit: "N", decimals: 0,
      scenarios: [
        { // k1 hidrolik kriko: küçük piston kuvveti → büyük pistonda kuvvet
          vars: { s: S, F1: "pick(s, 50, 100, 60, 80, 120)", A1: "pick(s, 5, 4, 5, 2, 6)", A2: "pick(s, 100, 200, 150, 100, 120)", F2: "F1 * A2 / A1", d1: "F1 * A1", d2: "F1 * (A2 - A1)", d3: "F1 * A2", d4: "F1 * A2 / A1 / 10" },
          where: [isInt("F2"), ...dist(["F2", "d1", "d2", "d3", "d4"], 0)],
          answer: "F2", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => hid(f, { a1: v.A1, a2: v.A2, f1: "F₁ = " + f.$("F1") + " N", yuk: "araba", yukEt: "F₂ = ?", a1Et: "A₁ = " + f.$("A1") + " cm²", a2Et: "A₂ = " + f.$("A2") + " cm²" }),
          text: X((w) => w("Bir hidrolik krikoda küçük pistonun alanı {A1} cm², büyük pistonun alanı {A2} cm²'dir. Küçük piston {F1} N'luk kuvvetle itildiğinde büyük piston, üzerindeki araca kaç N'luk kuvvet uygular? (Pistonların ağırlığı ve sürtünme önemsizdir.)",
            "In a hydraulic jack the small piston has an area of {A1} cm² and the large piston {A2} cm². When the small piston is pushed with a force of {F1} N, what force in N does the large piston exert on the car on top of it? (Ignore the weight of the pistons and friction.)",
            "Bei einem hydraulischen Wagenheber hat der kleine Kolben eine Fläche von {A1} cm² und der große Kolben {A2} cm². Wird der kleine Kolben mit {F1} N gedrückt, welche Kraft in N übt der große Kolben auf das Auto darauf aus? (Gewicht der Kolben und Reibung vernachlässigen.)")),
          steps: X((w) => [
            w("Pascal ilkesi: sıvıya uygulanan basınç her yere aynen iletilir; P₁ = P₂ ⇒ F₁ / A₁ = F₂ / A₂.", "Pascal's principle: pressure applied to the liquid is transmitted unchanged everywhere; P₁ = P₂ ⇒ F₁ / A₁ = F₂ / A₂.", "Pascal-Prinzip: Der auf die Flüssigkeit ausgeübte Druck wird überall unverändert weitergegeben; P₁ = P₂ ⇒ F₁ / A₁ = F₂ / A₂."),
            w("F₂ = F₁ · A₂ / A₁ = {F1} · {A2} / {A1} = {=F1*A2/A1:0} N.", "F₂ = F₁ · A₂ / A₁ = {F1} · {A2} / {A1} = {=F1*A2/A1:0} N.", "F₂ = F₁ · A₂ / A₁ = {F1} · {A2} / {A1} = {=F1*A2/A1:0} N."),
          ]),
        },
        { // k2 hidrolik pres: ters, büyük piston kuvveti verilmiş → küçük pistona uygulanacak kuvvet
          vars: { s: S, F2: "pick(s, 4000, 6000, 3000, 8000, 5000)", A1: "pick(s, 5, 4, 2, 5, 10)", A2: "pick(s, 100, 100, 100, 250, 250)", F1: "F2 * A1 / A2", d1: "F2 * A2 / A1", d2: "F2 * A1", d3: "F2 / (A2 - A1)", d4: "F2 - (A2 - A1)" },
          where: [isInt("F1"), ...dist(["F1", "d1", "d2", "d3", "d4"], 0)],
          answer: "F1", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => hid(f, { a1: v.A1, a2: v.A2, f1: "F₁ = ?", yuk: "balya", yukEt: "F₂ = " + f.$("F2") + " N", a1Et: "A₁ = " + f.$("A1") + " cm²", a2Et: "A₂ = " + f.$("A2") + " cm²", yp: 96, ypR: 96 }),
          text: X((w) => w("Bir hidrolik presin büyük pistonu, üzerindeki balyayı {F2} N'luk kuvvetle sıkıştırmalıdır. Küçük pistonun alanı {A1} cm², büyük pistonun alanı {A2} cm² olduğuna göre küçük pistona kaç N'luk kuvvet uygulanmalıdır?",
            "The large piston of a hydraulic press has to squeeze the bale above it with a force of {F2} N. The small piston has an area of {A1} cm² and the large piston {A2} cm². What force in N must be applied to the small piston?",
            "Der große Kolben einer hydraulischen Presse soll den Ballen darüber mit einer Kraft von {F2} N pressen. Der kleine Kolben hat eine Fläche von {A1} cm², der große {A2} cm². Welche Kraft in N muss auf den kleinen Kolben ausgeübt werden?")),
          steps: X((w) => [
            w("Aynı sıvıda basınç her yerde eşittir: F₁ / A₁ = F₂ / A₂.", "In the same liquid the pressure is the same everywhere: F₁ / A₁ = F₂ / A₂.", "In derselben Flüssigkeit ist der Druck überall gleich: F₁ / A₁ = F₂ / A₂."),
            w("F₁ = F₂ · A₁ / A₂ = {F2} · {A1} / {A2} = {=F2*A1/A2:0} N.", "F₁ = F₂ · A₁ / A₂ = {F2} · {A1} / {A2} = {=F2*A1/A2:0} N.", "F₁ = F₂ · A₁ / A₂ = {F2} · {A1} / {A2} = {=F2*A1/A2:0} N.")]),
        },
        { // k3 sıvıdaki basınç: küçük pistondan basınç hesabı (iletilen basınç)
          vars: { s: S, F1: "pick(s, 50, 100, 80, 150, 60)", A1: "pick(s, 5, 4, 2, 5, 3)", A2: "pick(s, 100, 80, 50, 120, 60)", P: "F1 / A1 * 10", d1: "F1 / A1", d2: "F1 * A1", d3: "F1 / A1 * 100", d4: "F1 / A1 * 1000" },
          unit: "kPa", decimals: 0,
          where: [isInt("P"), ...dist(["P", "d1", "d2", "d3", "d4"], 0)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => hid(f, { a1: v.A1, a2: v.A2, f1: "F₁ = " + f.$("F1") + " N", yuk: "gosterge", yukEt: "P = ?", a1Et: "A₁ = " + f.$("A1") + " cm²", a2Et: "A₂ = " + f.$("A2") + " cm²", yp: 70, ypR: 70 }),
          text: X((w) => w("Birbirine bağlı iki silindirli bir hidrolik düzenekte küçük pistonun alanı {A1} cm², büyük pistonun alanı {A2} cm²'dir. Küçük pistona {F1} N'luk kuvvet uygulanıyor. Pistonlar arasındaki sıvıya bağlı manometre kaç kPa gösterir? (Piston ağırlıkları ve sıvı yüksekliği farkı önemsizdir.)",
            "In a hydraulic set-up of two connected cylinders the small piston has an area of {A1} cm² and the large piston {A2} cm². A force of {F1} N is applied to the small piston. What pressure, in kPa, does the gauge connected to the liquid between the pistons show? (Ignore the weights of the pistons and height differences of the liquid.)",
            "Bei einer hydraulischen Anordnung aus zwei verbundenen Zylindern hat der kleine Kolben eine Fläche von {A1} cm² und der große {A2} cm². Auf den kleinen Kolben wirkt eine Kraft von {F1} N. Welchen Druck in kPa zeigt das an die Flüssigkeit angeschlossene Manometer an? (Gewicht der Kolben und Höhenunterschiede der Flüssigkeit vernachlässigen.)")),
          steps: X((w) => [
            w("Basınç küçük pistonun altında P = F₁ / A₁ ile bulunur: A₁ = {A1} cm² = {=A1/10000:4} m².", "The pressure under the small piston is P = F₁ / A₁: A₁ = {A1} cm² = {=A1/10000:4} m².", "Der Druck unter dem kleinen Kolben ist P = F₁ / A₁: A₁ = {A1} cm² = {=A1/10000:4} m²."),
            w("P = {F1} / {=A1/10000:4} = {=F1/A1*10000:0} Pa = {=F1/A1*10:0} kPa. Pascal ilkesine göre bu basınç sıvının her noktasında aynıdır (büyük piston alanı bu soruda gerekmez).", "P = {F1} / {=A1/10000:4} = {=F1/A1*10000:0} Pa = {=F1/A1*10:0} kPa. By Pascal's principle this pressure is the same everywhere in the liquid (the area of the large piston is not needed here).", "P = {F1} / {=A1/10000:4} = {=F1/A1*10000:0} Pa = {=F1/A1*10:0} kPa. Nach Pascal ist dieser Druck in der ganzen Flüssigkeit gleich (die Fläche des großen Kolbens wird hier nicht gebraucht)."),
          ]),
        },
        { // k4 araba lifti: denge için büyük piston alanı
          vars: { s: S, m: "pick(s, 800, 1000, 1200, 1500, 1000)", F1: "pick(s, 100, 100, 200, 150, 125)", A1: "pick(s, 10, 5, 20, 10, 5)", A2: "A1 * m * 10 / F1", d1: "A1 * F1 / (m * 10)", d2: "A1 * m / F1", d3: "A2 + A1", d4: "A1 * (m * 10 - F1) / F1" },
          unit: "cm²", decimals: 0,
          where: [isInt("A2"), ...dist(["A2", "d1", "d2", "d3", "d4"], 0)],
          answer: "A2", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => hid(f, { a1: v.A1, a2: 700, f1: "F₁ = " + f.$("F1") + " N", yuk: "lift", yukEt: "m = " + f.$("m") + " kg", a1Et: "A₁ = " + f.$("A1") + " cm²", a2Et: "A₂ = ?", yp: 96, ypR: 96 }),
          text: X((w) => w("Bir oto servisindeki hidrolik liftte küçük pistonun alanı {A1} cm²'dir ve pompa pistonuna {F1} N'luk kuvvet uygulanıyor. Büyük piston, üzerindeki {m} kg kütleli aracı dengede tutabildiğine göre büyük pistonun alanı kaç cm² olmalıdır? (g = 10 m/s²; piston ve platform ağırlıkları önemsizdir.)",
            "In the hydraulic lift of a car workshop the small piston has an area of {A1} cm² and a force of {F1} N acts on the pump piston. The large piston holds a car of mass {m} kg in equilibrium. What must the area of the large piston be, in cm²? (g = 10 m/s²; ignore the weights of the pistons and platform.)",
            "Bei der Hebebühne einer Autowerkstatt hat der kleine Kolben eine Fläche von {A1} cm² und auf den Pumpenkolben wirkt eine Kraft von {F1} N. Der große Kolben hält ein Auto der Masse {m} kg im Gleichgewicht. Wie groß muss die Fläche des großen Kolbens sein, in cm²? (g = 10 m/s²; Gewicht der Kolben und der Plattform vernachlässigen.)")),
          steps: X((w) => [
            w("Aracın ağırlığı büyük pistonun taşıması gereken kuvvettir: F₂ = m·g = {m} · 10 = {=m*10:0} N.", "The weight of the car is the force the large piston has to carry: F₂ = m·g = {m} · 10 = {=m*10:0} N.", "Das Gewicht des Autos ist die Kraft, die der große Kolben tragen muss: F₂ = m·g = {m} · 10 = {=m*10:0} N."),
            w("F₁ / A₁ = F₂ / A₂ ⇒ A₂ = A₁ · F₂ / F₁ = {A1} · {=m*10:0} / {F1} = {=A1*m*10/F1:0} cm².", "F₁ / A₁ = F₂ / A₂ ⇒ A₂ = A₁ · F₂ / F₁ = {A1} · {=m*10:0} / {F1} = {=A1*m*10/F1:0} cm².", "F₁ / A₁ = F₂ / A₂ ⇒ A₂ = A₁ · F₂ / F₁ = {A1} · {=m*10:0} / {F1} = {=A1*m*10/F1:0} cm²."),
          ]),
        },
        { // k5 hacim korunumu: küçük piston x1 iner, büyük piston x2 yükselir
          vars: { s: S, x1: "pick(s, 30, 40, 24, 50, 36)", A1: "pick(s, 5, 4, 2, 10, 3)", A2: "pick(s, 100, 80, 60, 200, 90)", x2: "x1 * A1 / A2", d1: "x1 * A2 / A1", d2: "x1 * A1", d3: "x1 * A1 / A2 * 10", d4: "x1 - x1 * A1 / A2" },
          unit: "cm", decimals: 1,
          where: [isInt("x2", 1), ...dist(["x2", "d1", "d2", "d3", "d4"], 1)],
          answer: "x2", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => hid(f, { a1: v.A1, a2: v.A2, f1: null, yuk: "yok", a1Et: "A₁ = " + f.$("A1") + " cm²", a2Et: "A₂ = " + f.$("A2") + " cm²", x1: "x₁ = " + f.$("x1") + " cm", x2: "x₂ = ?", dx1: v.x1 * 0.85, dx2: Math.max(6, v.x1 * 0.85 * v.A1 / v.A2), yp: 70, ypR: 70 }),
          text: X((w) => w("Bir hidrolik düzenekte küçük pistonun alanı {A1} cm², büyük pistonun alanı {A2} cm²'dir. Küçük piston {x1} cm aşağı itilirse büyük piston kaç cm yükselir? (Sıvı sıkıştırılamaz ve sızıntı yoktur.)",
            "In a hydraulic set-up the small piston has an area of {A1} cm² and the large piston {A2} cm². If the small piston is pushed down by {x1} cm, by how many cm does the large piston rise? (The liquid is incompressible and nothing leaks.)",
            "Bei einer hydraulischen Anordnung hat der kleine Kolben eine Fläche von {A1} cm² und der große {A2} cm². Wird der kleine Kolben um {x1} cm nach unten gedrückt, um wie viele cm steigt der große Kolben? (Die Flüssigkeit ist inkompressibel, nichts läuft aus.)")),
          steps: X((w) => [
            w("Sıkıştırılamayan sıvının hacmi korunur: küçük pistonun yerinden ettiği hacim A₁·x₁ = {A1} · {x1} = {=A1*x1:0} cm³.", "The incompressible liquid keeps its volume: the volume displaced by the small piston is A₁·x₁ = {A1} · {x1} = {=A1*x1:0} cm³.", "Die inkompressible Flüssigkeit behält ihr Volumen: Das vom kleinen Kolben verdrängte Volumen ist A₁·x₁ = {A1} · {x1} = {=A1*x1:0} cm³."),
            w("Bu hacim büyük pistonu yükseltir: A₂·x₂ = A₁·x₁ ⇒ x₂ = {=A1*x1:0} / {A2} = {=A1*x1/A2:1} cm.", "This volume raises the large piston: A₂·x₂ = A₁·x₁ ⇒ x₂ = {=A1*x1:0} / {A2} = {=A1*x1/A2:1} cm.", "Dieses Volumen hebt den großen Kolben: A₂·x₂ = A₁·x₁ ⇒ x₂ = {=A1*x1:0} / {A2} = {=A1*x1/A2:1} cm."),
          ]),
        },
      ],
    });
    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }
})();
