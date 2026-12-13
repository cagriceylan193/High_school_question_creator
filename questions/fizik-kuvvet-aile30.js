// FİZİK · kuvvet (9. sınıf) — aile 30: açık uçlu iki kalıp (yay kuvveti ve yay sabiti; farklı gök cisimlerinde ağırlık).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile30.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC, L3 } = QB.ORTAK;

  // ---------- Aile "kuvvet-yay-sabiti" (9 | kuvvet, açık uçlu): yay kuvveti F = k·x, yay sabiti ve uzama ----------
  {
    const PX = 3; // px / cm
    // dikey yay: tavan + yay + asılı cisim; doğal boy 60 px; uzama x cm (ölçekli), ölçü çizgisi doğal uçtan cisme
    const dikey = (o) => (v, f) => {
      const s = f.svg(340, 170), cx = o.cx || 130, yT = 14, Ln = 60, yN = yT + Ln, yb = yN + v.x * PX, bw = 40, bh = 34;
      s.add(f.tavan(cx - 50, cx + 50, yT), f.yayCiz(cx, yT, cx, yb, 10, 7), f.nesne(o.tur, cx - bw / 2, yb, bw, bh, o.et(f)));
      s.add(f.line(cx - 34, yN, cx + 34, yN, "dash"), f.dimV(cx + 56, yN, yb, "x = " + f.$("x") + " cm", false, true));
      if (o.ek) s.add(o.ek(f, v));
      return s;
    };
    const PH = Math.PI / 180;
    QB.add({
      id: "yazili-kuvvet-yay-sabiti-uzama", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
      aile: "kuvvet-yay-sabiti",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "N", answer: "F", decimals: 1,
          text: L3("Yayı geren kuvvetin (cismin yaya uyguladığı kuvvetin) büyüklüğü kaç N'dur? (g ve yüzeyin eğimi verildiği gibi alınız; sürtünme yok.)", "What is the magnitude of the force that stretches the spring (the force the object exerts on the spring), in N? (Use the given g and slope; there is no friction.)", "Wie groß ist die Kraft, die die Feder dehnt (die Kraft des Körpers auf die Feder), in N? (g und Neigung wie angegeben; keine Reibung.)"),
          solution: L3("{if:kurgu == 5|Cisim eğik düzlemde dengededir; yay, ağırlığın yüzey boyunca bileşenini taşır: F = m·g·sinα = {m} · {g} · {sf} = {F} N.|F = m·g = {m} · {g} = {F} N.}", "{if:kurgu == 5|The object is in equilibrium on the slope; the spring carries the component of the weight along the surface: F = m·g·sinα = {m} · {g} · {sf} = {F} N.|F = m·g = {m} · {g} = {F} N.}", "{if:kurgu == 5|Der Körper ist auf der schiefen Ebene im Gleichgewicht; die Feder trägt die Gewichtskomponente längs der Fläche: F = m·g·sinα = {m} · {g} · {sf} = {F} N.|F = m·g = {m} · {g} = {F} N.}") },
        { kind: "number", points: 3, unit: "N/m", answer: "k", decimals: 1,
          text: L3("Yayın (varsa her bir yayın) yay sabiti k kaç N/m'dir? (Hooke yasası: F = k·x; uzamayı metreye çeviriniz.)", "What is the spring constant k of the spring (of each spring, if there are two), in N/m? (Hooke's law: F = k·x; convert the extension to metres.)", "Wie groß ist die Federkonstante k der Feder (bei zwei Federn jeder einzelnen) in N/m? (Hookesches Gesetz: F = k·x; die Dehnung in Meter umrechnen.)"),
          partial: [{ points: 1, text: L3("Uzamayı cm'den m'ye çevirir ({=x/100:2} m).", "Converts the extension from cm to m ({=x/100:2} m).", "Rechnet die Dehnung von cm in m um ({=x/100:2} m).") }],
          solution: L3("{if:kurgu == 3|Yük iki özdeş yaya eşit paylaşılır; her yaya F / 2 = {=F/2:2} N düşer: k = (F/2) / x = {=F/2:2} / {=x/100:2} = {k} N/m.|k = F / x = {F} / {=x/100:2} = {k} N/m.}", "{if:kurgu == 3|The load is shared equally by the two identical springs; each carries F / 2 = {=F/2:2} N: k = (F/2) / x = {=F/2:2} / {=x/100:2} = {k} N/m.|k = F / x = {F} / {=x/100:2} = {k} N/m.}", "{if:kurgu == 3|Die Last teilt sich gleichmäßig auf die zwei gleichen Federn auf; jede trägt F / 2 = {=F/2:2} N: k = (F/2) / x = {=F/2:2} / {=x/100:2} = {k} N/m.|k = F / x = {F} / {=x/100:2} = {k} N/m.}") },
        { kind: "number", points: 3, unit: "cm", answer: "x2", decimals: 1,
          text: L3("Aynı düzeneğe, aynı koşullarda kütlesi m<sub>2</sub> = {m2} kg olan başka bir cisim bağlanırsa (birincisi çıkarılarak) yayın uzaması kaç cm olur?", "If another object of mass m<sub>2</sub> = {m2} kg is attached to the same setup under the same conditions (the first one removed), what is the extension of the spring in cm?", "Wenn an denselben Aufbau unter denselben Bedingungen ein anderer Körper der Masse m<sub>2</sub> = {m2} kg gehängt wird (der erste entfernt), wie groß ist die Dehnung der Feder in cm?"),
          solution: L3("Yay sabiti değişmez; uzama kuvvetle doğru orantılıdır: x<sub>2</sub> = x · m<sub>2</sub> / m = {x} · {m2} / {m} = {x2} cm.", "The spring constant does not change; the extension is proportional to the force: x<sub>2</sub> = x · m<sub>2</sub> / m = {x} · {m2} / {m} = {x2} cm.", "Die Federkonstante bleibt gleich; die Dehnung ist der Kraft proportional: x<sub>2</sub> = x · m<sub>2</sub> / m = {x} · {m2} / {m} = {x2} cm.") },
      ],
      scenarios: [
        { // k1 dinamometre + metal cisim
          vars: { m: { values: [0.2, 0.4, 0.5] }, x: { values: [2, 4, 5, 8] }, m2: { values: [0.3, 0.5, 0.8, 1] }, g: 10, n: 1, sf: 1, F: "m * g * sf", k: "F * 100 / (n * x)", x2: "x * m2 / m" },
          where: ["abs(k - round(k)) < 0.000001", "abs(x2 * 10 - round(x2 * 10)) < 0.000001"],
          figure: dikey({ tur: "weight", et: (f) => "m", ek: (f, v) => f.text(60, 120, "m = " + f.$("m") + " kg", { cls: "mut", halo: true }) }),
          text: X((w) => w("Tavandan sarkan bir yayın ucuna kütlesi {m} kg olan bir metal cisim asılıyor ve yay denge konumunda doğal boyuna göre {x} cm uzuyor (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "A metal object of mass {m} kg is hung from the end of a spring suspended from the ceiling; at equilibrium the spring is {x} cm longer than its natural length (g = 10 m/s²). Answer the questions.",
            "An das Ende einer von der Decke hängenden Feder wird ein Metallkörper der Masse {m} kg gehängt; im Gleichgewicht ist die Feder um {x} cm länger als ihre natürliche Länge (g = 10 m/s²). Beantworte die Fragen.")),
        },
        { // k2 yaylı terazi kefesinde meyve
          vars: { m: { values: [1, 2, 2.5] }, x: { values: [2, 4, 5] }, m2: { values: [0.5, 1.5, 3, 4] }, g: 10, n: 1, sf: 1, F: "m * g * sf", k: "F * 100 / (n * x)", x2: "x * m2 / m" },
          where: ["abs(k - round(k)) < 0.000001", "abs(x2 * 10 - round(x2 * 10)) < 0.000001"],
          figure: dikey({ tur: "basket", et: (f) => "", ek: (f, v) => f.text(60, 130, FC(f, "meyve: ", "fruit: ", "Obst: ") + f.$("m") + " kg", { cls: "mut", halo: true }) }),
          text: X((w) => w("Bir pazarcının yaylı terazisinde, tavandan sarkan yayın ucundaki kefeye {m} kg meyve konuluyor; kefenin kütlesi ihmal edilirse yay {x} cm uzuyor (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "On a market trader's spring scale, {m} kg of fruit is placed in the pan hanging from the spring; neglecting the pan's mass, the spring stretches {x} cm (g = 10 m/s²). Answer the questions.",
            "An der Federwaage eines Markthändlers werden {m} kg Obst in die Schale am Federende gelegt; bei vernachlässigbarer Schalenmasse dehnt sich die Feder um {x} cm (g = 10 m/s²). Beantworte die Fragen.")),
        },
        { // k3 iki özdeş yay yan yana: yük paylaşılır
          vars: { m: { values: [2, 3, 4] }, x: { values: [2, 4, 5] }, m2: { values: [1, 1.5, 3, 5] }, g: 10, n: 2, sf: 1, F: "m * g * sf", k: "F * 100 / (n * x)", x2: "x * m2 / m" },
          where: ["abs(k - round(k)) < 0.000001", "abs(x2 * 10 - round(x2 * 10)) < 0.000001"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yT = 14, yN = yT + 60, yb = yN + v.x * PX, xa = 100, xb = 160;
            s.add(f.tavan(xa - 30, xb + 30, yT), f.yayCiz(xa, yT, xa, yb, 10, 7), f.yayCiz(xb, yT, xb, yb, 10, 7), f.line(xa - 8, yb, xb + 8, yb, "ln thick"));
            s.add(f.line((xa + xb) / 2, yb, (xa + xb) / 2, yb + 10), f.nesne("crate", (xa + xb) / 2 - 22, yb + 10, 44, 34, "m"));
            s.add(f.line(xa - 30, yN, xb + 30, yN, "dash"), f.dimV(xb + 44, yN, yb, "x = " + f.$("x") + " cm", false, true), f.text(240, 130, "m = " + f.$("m") + " kg", { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Tavandan sarkan iki özdeş yayın alt uçları hafif bir çubukla birleştirilmiş ve çubuğun ortasına kütlesi {m} kg olan bir sandık asılmıştır. Denge konumunda her yay doğal boyuna göre {x} cm uzamıştır (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "The lower ends of two identical springs hanging from the ceiling are joined by a light rod, and a crate of mass {m} kg hangs from the middle of the rod. At equilibrium each spring is {x} cm longer than its natural length (g = 10 m/s²). Answer the questions.",
            "Die unteren Enden zweier gleicher, von der Decke hängender Federn sind durch eine leichte Stange verbunden; in der Mitte der Stange hängt eine Kiste der Masse {m} kg. Im Gleichgewicht ist jede Feder um {x} cm länger als ihre natürliche Länge (g = 10 m/s²). Beantworte die Fragen.")),
        },
        { // k4 Ay yüzeyinde (g = 1,6)
          vars: { m: { values: [0.5, 1, 2.5, 5] }, x: { values: [2, 4, 5, 8] }, m2: { values: [0.5, 1, 1.5, 2, 4] }, g: 1.6, n: 1, sf: 1, F: "m * g * sf", k: "F * 100 / (n * x)", x2: "x * m2 / m" },
          where: ["abs(k - round(k)) < 0.000001", "abs(x2 * 10 - round(x2 * 10)) < 0.000001"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yT = 20, yN = yT + 60, yb = yN + v.x * PX, cx = 130, yz = 152;
            s.add(f.line(60, yT, 60, yz - 2), f.line(60, yT, cx + 40, yT, "ln thick"), f.yayCiz(cx, yT, cx, yb, 10, 7), f.nesne("weight", cx - 20, yb, 40, 34, "m"));
            s.add(f.zemin("plain", 20, 320, yz), f.text(250, 120, FC(f, "Ay yüzeyi", "lunar surface", "Mondoberfläche"), { cls: "mut", halo: true }), f.text(250, 136, "g = " + f.$("g") + " m/s²", { cls: "mut", halo: true }));
            s.add(f.line(cx - 34, yN, cx + 34, yN, "dash"), f.dimV(cx + 56, yN, yb, "x = " + f.$("x") + " cm", false, true));
            return s;
          },
          text: X((w) => w("Ay'ın yüzeyinde (yerçekimi ivmesi g = 1,6 m/s²) bir astronot, sabit bir standa bağlı yayın ucuna kütlesi {m} kg olan bir kaya örneği asıyor; yay doğal boyuna göre {x} cm uzuyor. Aşağıdaki soruları cevaplayınız.",
            "On the Moon's surface (gravitational acceleration g = 1.6 m/s²), an astronaut hangs a rock sample of mass {m} kg from a spring attached to a fixed stand; the spring stretches {x} cm beyond its natural length. Answer the questions.",
            "Auf der Mondoberfläche (Fallbeschleunigung g = 1,6 m/s²) hängt ein Astronaut eine Gesteinsprobe der Masse {m} kg an eine an einem festen Ständer befestigte Feder; die Feder dehnt sich um {x} cm über ihre natürliche Länge. Beantworte die Fragen.")),
        },
        { // k5 eğik düzlemde yay + cisim (sürtünmesiz)
          vars: { m: { values: [0.5, 1, 2, 4] }, al: { values: [30, 37, 53] }, x: { values: [2, 4, 5] }, m2: { values: [1, 1.5, 2, 3] }, g: 10, n: 1, sf: "if(al == 30, 0.5, if(al == 37, 0.6, 0.8))", F: "m * g * sf", k: "F * 100 / (n * x)", x2: "x * m2 / m" },
          where: ["abs(k - round(k)) < 0.000001", "abs(x2 * 10 - round(x2 * 10)) < 0.000001"],
          figure: (v, f) => {
            const s = f.svg(340, 170), a = v.al * PH, L = 240, x0 = 40, yb = 150, xt = x0 + L * Math.cos(a), yt = yb - L * Math.sin(a), ux = -Math.cos(a), uy = Math.sin(a);
            // yay üstten (tepe) eğim boyunca aşağı; yüzey boyunca 'aşağı' birim vektörü (ux, uy) = (−cos, sin)
            const s0 = 12, Ln = 70, ext = v.x * PX, p1 = [xt + 0 * ux, yt + 0 * uy], pe = [xt + ux * (Ln + ext), yt + uy * (Ln + ext)];
            const nrm = [-uy * 1, -ux * 1]; // yüzeye dik (dışarı)
            s.add(f.poly([[x0, yb], [xt, yb], [xt, yt]], "obj"), f.line(xt, yt - 24, xt, yt + 8, "ln thick"), f.yayCiz(xt, yt, pe[0], pe[1], 8, 6));
            const cxb = pe[0] + ux * 18 + nrm[0] * 17, cyb = pe[1] + uy * 18 + nrm[1] * 17;
            s.add(`<g transform="rotate(${-v.al} ${cxb} ${cyb})">` + f.nesne("block", cxb - 20, cyb - 15, 40, 30, "m") + "</g>");
            s.add(f.dashed(xt + ux * Ln + nrm[0] * 8, yt + uy * Ln + nrm[1] * 8, xt + ux * Ln - nrm[0] * 28, yt + uy * Ln - nrm[1] * 28));
            s.add(f.text(x0 + 84, yb - 12, "α = " + v.al + "°", { halo: true }), f.text(265, 40, "m = " + f.$("m") + " kg", { cls: "mut", halo: true }), f.text(265, 58, "x = " + f.$("x") + " cm", { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Sürtünmesiz, α = {al}° eğimli bir eğik düzlemin tepesine bağlı yayın ucuna kütlesi {m} kg olan bir blok bağlanmıştır; blok serbest bırakılınca denge konumunda yay doğal boyuna göre {x} cm uzamıştır (g = 10 m/s², sin30° = 0,5; sin37° = 0,6; sin53° = 0,8). Aşağıdaki soruları cevaplayınız (yeni cisim de aynı eğik düzlemde).",
            "A block of mass {m} kg is attached to a spring fixed at the top of a frictionless slope of angle α = {al}°; when released, at equilibrium the spring is {x} cm longer than its natural length (g = 10 m/s², sin30° = 0.5; sin37° = 0.6; sin53° = 0.8). Answer the questions (the new object is also on the same slope).",
            "Ein Block der Masse {m} kg hängt an einer Feder, die oben an einer reibungsfreien schiefen Ebene mit α = {al}° befestigt ist; im Gleichgewicht ist die Feder um {x} cm länger als ihre natürliche Länge (g = 10 m/s², sin30° = 0,5; sin37° = 0,6; sin53° = 0,8). Beantworte die Fragen (der neue Körper liegt ebenfalls auf derselben schiefen Ebene).")),
        },
      ],
    });
  }

  // ---------- Aile "kuvvet-agirlik-gokcismi" (9 | kuvvet, açık uçlu): kütle sabit, ağırlık yere göre değişir ----------
  {
    // gök cisminin üstünde cisim: büyük daire (gök cismi) + cisim + dinamometre benzeri etiket
    const gokFig = (o) => (v, f) => {
      const s = f.svg(340, 150), cx = 170, R = o.R, ytop = 122; // R: gök cisimlerinin gerçek yarıçaplarıyla orantılı (Mars = 260 px)
      // yalnız görünen kubbe (şeklin altına dek): tam daire büyük R'de 320 px'te taşıyordu
      const yb = 150, hw = Math.sqrt(R * R - (R - (yb - ytop)) ** 2);
      s.add(f.path(`M${(cx - hw).toFixed(1)} ${yb} A${R} ${R} 0 0 1 ${(cx + hw).toFixed(1)} ${yb} Z`, "obj"));
      const g = o.cisim(f, v, cx, ytop);
      s.add(g);
      s.add(f.text(60, 22, o.ad(f), { cls: "b", halo: true, a: "start" }), f.text(60, 42, "g = " + f.$("g") + " m/s²", { cls: "mut", halo: true, a: "start" }), f.text(280, 22, "m = " + f.$("m") + " kg", { cls: "mut", halo: true, a: "end" }));
      return s;
    };
    QB.add({
      id: "yazili-kuvvet-agirlik-gok-cismi-kaldirma", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
      aile: "kuvvet-agirlik-gokcismi",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "N", answer: "W", decimals: 1,
          text: L3("Cismin bu gök cisminin yüzeyindeki ağırlığı kaç N'dur?", "What is the weight of the object on the surface of this celestial body, in N?", "Wie groß ist die Gewichtskraft des Körpers auf der Oberfläche dieses Himmelskörpers in N?"),
          solution: L3("W = m·g = {m} · {g} = {W} N.", "W = m·g = {m} · {g} = {W} N.", "W = m·g = {m} · {g} = {W} N.") },
        { kind: "number", points: 2, unit: "N", answer: "WD", decimals: 0,
          text: L3("Aynı cismin Dünya'daki ağırlığı kaç N'dur? (g<sub>Dünya</sub> = 10 m/s²)", "What is the weight of the same object on Earth, in N? (g<sub>Earth</sub> = 10 m/s²)", "Wie groß ist die Gewichtskraft desselben Körpers auf der Erde in N? (g<sub>Erde</sub> = 10 m/s²)"),
          solution: L3("Kütle her yerde aynıdır: W<sub>Dünya</sub> = m · 10 = {m} · 10 = {WD} N.", "Mass is the same everywhere: W<sub>Earth</sub> = m · 10 = {m} · 10 = {WD} N.", "Die Masse ist überall gleich: W<sub>Erde</sub> = m · 10 = {m} · 10 = {WD} N.") },
        { kind: "number", points: 3, unit: "kg", answer: "m2", decimals: 1,
          text: L3("Bir kişi Dünya'da en fazla {Fk} N ağırlığındaki bir cismi kaldırabiliyor. Aynı kişi bu gök cisminin yüzeyinde en çok kaç kg kütleli bir cismi kaldırabilir? (Kaldırabildiği kuvvet her yerde aynıdır.)", "A person can lift an object weighing at most {Fk} N on Earth. What is the largest mass this person can lift on the surface of this celestial body, in kg? (The force the person can exert is the same everywhere.)", "Eine Person kann auf der Erde höchstens einen Körper mit {Fk} N Gewichtskraft heben. Welche größte Masse kann sie auf der Oberfläche dieses Himmelskörpers heben, in kg? (Die Kraft, die sie aufbringen kann, ist überall gleich.)"),
          partial: [{ points: 1, text: L3("Kaldırılabilen kuvvetin her yerde {Fk} N olduğunu belirtir.", "States that the force the person can exert is {Fk} N everywhere.", "Gibt an, dass die aufbringbare Kraft überall {Fk} N beträgt.") }],
          solution: L3("Kişinin uygulayabildiği en büyük kuvvet {Fk} N'dur. Bu gök cisminde F = m·g olduğundan m = F / g = {Fk} / {g} = {m2} kg.", "The largest force the person can exert is {Fk} N. On this body F = m·g, so m = F / g = {Fk} / {g} = {m2} kg.", "Die größte Kraft, die die Person aufbringen kann, beträgt {Fk} N. Auf diesem Himmelskörper gilt F = m·g, also m = F / g = {Fk} / {g} = {m2} kg.") },
      ],
      scenarios: [
        { // k1 Ay: astronot
          vars: { m: { values: [100, 120, 150] }, g: 1.6, Fk: { values: [400, 600, 800] }, W: "m * g", WD: "m * 10", m2: "Fk / g" },
          figure: gokFig({ R: 133, ad: (f) => FC(f, "Ay", "Moon", "Mond"), cisim: (f, v, cx, y) => f.kisi(cx, y, 52, 1) }),
          text: X((w) => w("Bir astronot, uzay giysisi ve ekipmanıyla birlikte toplam {m} kg kütlelidir ve Ay'ın yüzeyinde (g = 1,6 m/s²) duruyor. Aşağıdaki soruları cevaplayınız (Dünya'da g = 10 m/s²).",
            "An astronaut with suit and equipment has a total mass of {m} kg and is standing on the Moon's surface (g = 1.6 m/s²). Answer the questions (on Earth g = 10 m/s²).",
            "Ein Astronaut hat mit Anzug und Ausrüstung eine Gesamtmasse von {m} kg und steht auf der Mondoberfläche (g = 1,6 m/s²). Beantworte die Fragen (auf der Erde g = 10 m/s²).")),
        },
        { // k2 Mars: gezgin araç
          vars: { m: { values: [300, 600, 900] }, g: 3.7, Fk: { values: [500, 800, 1000] }, W: "m * g", WD: "m * 10", m2: "Fk / g" },
          figure: gokFig({ R: 260, ad: (f) => FC(f, "Mars", "Mars", "Mars"), cisim: (f, v, cx, y) => f.nesne("cart", cx - 32, y - 28, 64, 28, "") }),
          text: X((w) => w("Mars'ın yüzeyinde (g = 3,7 m/s²) çalışan bir gezgin aracın kütlesi {m} kg'dır. Aşağıdaki soruları cevaplayınız (Dünya'da g = 10 m/s²).",
            "A rover working on the surface of Mars (g = 3.7 m/s²) has a mass of {m} kg. Answer the questions (on Earth g = 10 m/s²).",
            "Ein Rover auf der Marsoberfläche (g = 3,7 m/s²) hat eine Masse von {m} kg. Beantworte die Fragen (auf der Erde g = 10 m/s²).")),
        },
        { // k3 Europa: iniş aracı
          vars: { m: { values: [200, 400, 500] }, g: 1.3, Fk: { values: [400, 650, 1300] }, W: "m * g", WD: "m * 10", m2: "Fk / g" },
          figure: gokFig({ R: 120, ad: (f) => FC(f, "Europa", "Europa", "Europa"), cisim: (f, v, cx, y) => f.nesne("robot", cx - 20, y - 36, 40, 36, "") }),
          text: X((w) => w("Jüpiter'in uydusu Europa'nın buzlu yüzeyine (g = 1,3 m/s²) inen kütlesi {m} kg olan bir iniş aracı için aşağıdaki soruları cevaplayınız (Dünya'da g = 10 m/s²).",
            "Answer the questions for a lander of mass {m} kg that has landed on the icy surface of Jupiter's moon Europa (g = 1.3 m/s²) (on Earth g = 10 m/s²).",
            "Beantworte die Fragen für eine Landeeinheit der Masse {m} kg, die auf der eisigen Oberfläche des Jupitermondes Europa (g = 1,3 m/s²) gelandet ist (auf der Erde g = 10 m/s²).")),
        },
        { // k4 Venüs: sonda
          vars: { m: { values: [1000, 1500, 1600] }, g: 8.9, Fk: { values: [890, 1780, 2670] }, W: "m * g", WD: "m * 10", m2: "Fk / g" },
          figure: gokFig({ R: 464, ad: (f) => FC(f, "Venüs", "Venus", "Venus"), cisim: (f, v, cx, y) => f.nesne("crate", cx - 24, y - 30, 48, 30, "") }),
          text: X((w) => w("Venüs'ün yüzeyine (g = 8,9 m/s²) inen kütlesi {m} kg olan bir araştırma sondası için aşağıdaki soruları cevaplayınız (Dünya'da g = 10 m/s²).",
            "Answer the questions for a research probe of mass {m} kg that has landed on the surface of Venus (g = 8.9 m/s²) (on Earth g = 10 m/s²).",
            "Beantworte die Fragen für eine Forschungssonde der Masse {m} kg, die auf der Venusoberfläche (g = 8,9 m/s²) gelandet ist (auf der Erde g = 10 m/s²).")),
        },
        { // k5 Titan: dron-helikopter
          vars: { m: { values: [300, 450, 500] }, g: 1.4, Fk: { values: [350, 700, 1400] }, W: "m * g", WD: "m * 10", m2: "Fk / g" },
          figure: gokFig({ R: 197, ad: (f) => FC(f, "Titan", "Titan", "Titan"), cisim: (f, v, cx, y) => f.dron(cx, y - 6, "") }),
          text: X((w) => w("Satürn'ün uydusu Titan'ın yüzeyinden havalanmaya hazırlanan kütlesi {m} kg olan bir dron-helikopterin (Titan'da g = 1,4 m/s²) ağırlığı hakkındaki soruları cevaplayınız (Dünya'da g = 10 m/s²).",
            "Answer the questions about the weight of a drone helicopter of mass {m} kg preparing to take off from the surface of Saturn's moon Titan (g = 1.4 m/s² on Titan) (on Earth g = 10 m/s²).",
            "Beantworte die Fragen zur Gewichtskraft eines Drohnenhubschraubers der Masse {m} kg, der sich auf dem Saturnmond Titan (g = 1,4 m/s² auf Titan) zum Start bereit macht (auf der Erde g = 10 m/s²).")),
        },
      ],
    });
  }
})();
