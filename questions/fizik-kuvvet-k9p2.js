// FİZİK · Kuvvet (9. sınıf) — k9p2 (#188): dinamometreyle denge, dik kuvvetlerin bileşkesi,
// kareli kâğıtta kuvvet vektörleri, temel kuvvetlerin menzilleri, iki kuvvetin bileşke aralığı ve
// eşit büyüklükteki kuvvetlerin özel açılarda bileşkesi.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k9p2.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const G10 = X((w) => w("(g = 10 N/kg)", "(g = 10 N/kg)", "(g = 10 N/kg)"));
  const sonEk = (t, ek) => ({ tr: t.tr + " " + ek.tr, en: t.en + " " + ek.en, de: t.de + " " + ek.de });
  const N = (f, v) => f.n(v) + " N";

  // =====================================================================================
  // Dinamometre sahnesi. o.tip: "tek" | "seri" | "ikili" | "seri2".
  //  tek: {oku, cisim, el (yukarı itme etiketi), asagi (aşağı çekme etiketi), masa (true: cisim masada)}
  //  seri: {oku1, oku2, cisim}; ikili: {oku1, oku2, cisim (tahta etiketi), kutu}; seri2: {oku1, oku2, c1, c2}
  const dinFig = (f, o) => {
    const s = f.svg(300, 236), cx = 150;
    s.add(f.line(60, 8, 240, 8));
    if (o.tip === "tek") {
      const yb = o.masa ? 140 : 96;
      s.add(o.masa ? f.line(cx, 82, cx, yb, "thin") : "", f.dinamometre(cx, 8, o.oku), f.box(cx - 30, yb, 60, 32, o.cisim));
      if (o.masa) s.add(f.rect(70, yb + 32, 160, 8, "obj"), f.line(84, yb + 40, 84, 226), f.line(216, yb + 40, 216, 226));
      if (o.el) s.add(f.arrow(cx - 50, yb + 74, cx - 50, yb + 34, "acc", 8), f.text(cx - 58, yb + 60, o.el, { a: "end", cls: "b", halo: true }));
      if (o.asagi) s.add(f.arrow(cx + 50, yb + 34, cx + 50, yb + 74, "acc", 8), f.text(cx + 58, yb + 60, o.asagi, { a: "start", cls: "b", halo: true }));
    } else if (o.tip === "seri") {
      s.add(f.dinamometre(cx, 8, o.oku1, { uz: 8 }), f.dinamometre(cx, 76, o.oku2, { uz: 10 }), f.box(cx - 30, 150, 60, 32, o.cisim));
    } else if (o.tip === "seri2") {
      s.add(f.dinamometre(cx, 8, o.oku1, { uz: 8 }), f.box(cx - 26, 76, 52, 26, o.c1), f.dinamometre(cx, 102, o.oku2, { uz: 8 }), f.box(cx - 26, 170, 52, 26, o.c2));
    } else {
      s.add(f.dinamometre(90, 8, o.oku1, { sol: true }), f.dinamometre(210, 8, o.oku2), f.rect(60, 82, 180, 12, "obj", 2), f.text(cx, 110, o.cisim, { cls: "mut", halo: true }));
      if (o.kutu) s.add(f.box(cx - 24, 56, 48, 26, o.kutu));
    }
    if (o.cap) s.add(f.text(8, 228, o.cap, { a: "start", cls: "mut", halo: true }));
    return s;
  };

  // ---------- Aile "k9p2-dinamometre" (9 | kuvvet | kolay): dinamometre ne gösterir ----------
  QB.add({
    id: "fiz9-kuvvet-dinamometre-denge-kolay", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "k9p2-dinamometre",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 bagaj tartısı
        vars: { m: { values: [12, 15, 18, 20] } },
        answer: "m * 10",
        distractors: ["m", "m * 100", "m / 10", "m * 5"],
        figure: (v, f) => dinFig(f, { tip: "tek", oku: "?", cisim: f.n(v.m) + " kg", cap: FC(f, "bagaj tartısı", "luggage scale", "Kofferwaage") }),
        text: sonEk(X((w) => w("Havalimanına gitmeden önce {m} kg kütleli bir valiz, el tipi bir bagaj tartısının (dinamometre) kancasına asılıyor ve hareketsiz tutuluyor. Dinamometre kaç N gösterir?",
          "Before leaving for the airport, a suitcase of mass {m} kg is hung from the hook of a hand-held luggage scale (spring balance) and held still. What does the spring balance read, in N?",
          "Vor der Fahrt zum Flughafen wird ein Koffer mit {m} kg an den Haken einer Kofferwaage (Federkraftmesser) gehängt und ruhig gehalten. Was zeigt der Kraftmesser in N an?")), G10),
        steps: X((w) => [
          w("Valiz dengede: yay kuvveti = ağırlık.", "The suitcase is at rest: spring force = weight.", "Der Koffer ruht: Federkraft = Gewicht."),
          w("G = m · g = {m} · 10 = {=m*10} N.", "G = m · g = {m} · 10 = {=m*10} N.", "G = m · g = {m} · 10 = {=m*10} N.")]),
      },
      { // k2 seri bağlı iki hafif dinamometre
        vars: { m: { values: [0.5, 1, 1.5, 2] } },
        answer: "m * 10",
        distractors: ["m * 5", "m * 20", "m", "m * 15"],
        figure: (v, f) => dinFig(f, { tip: "seri", oku1: "?", oku2: "", cisim: f.n(v.m) + " kg" }),
        text: sonEk(X((w) => w("Kütleleri önemsenmeyen iki özdeş dinamometre uç uca bağlanıp tavana asılıyor; alttakinin kancasına {m} kg kütleli bir cisim takılıyor. Üstteki dinamometre kaç N gösterir?",
          "Two identical spring balances of negligible mass are joined end to end and hung from the ceiling; a body of mass {m} kg is hooked onto the lower one. What does the upper spring balance read, in N?",
          "Zwei gleiche Federkraftmesser mit vernachlässigbarer Masse werden hintereinander an die Decke gehängt; an den unteren wird ein Körper mit {m} kg gehängt. Was zeigt der obere Kraftmesser in N an?")), G10),
        steps: X((w) => [
          w("Alttaki dinamometre cismin ağırlığını taşır: {=m*10} N.", "The lower balance carries the weight of the body: {=m*10} N.", "Der untere Kraftmesser trägt das Gewicht des Körpers: {=m*10} N."),
          w("Dinamometreler kütlesiz olduğundan üstteki de aynı kuvveti taşır: {=m*10} N (ağırlık ikiye bölünmez).", "The balances are massless, so the upper one carries the same force: {=m*10} N (the weight is not shared).", "Die Kraftmesser sind masselos, also trägt auch der obere dieselbe Kraft: {=m*10} N (das Gewicht wird nicht geteilt).")]),
      },
      { // k3 iki dinamometre yan yana tahta
        vars: { m: { values: [2, 4, 6, 8] } },
        answer: "m * 5",
        distractors: ["m * 10", "m * 20", "m", "m * 2.5"],
        figure: (v, f) => dinFig(f, { tip: "ikili", oku1: "?", oku2: "?", cisim: FC(f, "düzgün tahta " + f.n(v.m) + " kg", "uniform plank " + f.n(v.m) + " kg", "gleichmäßiges Brett " + f.n(v.m) + " kg") }),
        text: sonEk(X((w) => w("Düzgün ve türdeş, {m} kg kütleli bir raf tahtası iki ucundan iki özdeş dinamometreyle tavana asılmış ve yatay olarak dengede duruyor. Dinamometrelerden her biri kaç N gösterir?",
          "A uniform shelf board of mass {m} kg hangs from the ceiling by two identical spring balances, one at each end, and rests horizontally. What does each spring balance read, in N?",
          "Ein gleichmäßiges Regalbrett mit {m} kg hängt an zwei gleichen Federkraftmessern, je einem an jedem Ende, waagerecht von der Decke. Was zeigt jeder Kraftmesser in N an?")), G10),
        steps: X((w) => [
          w("Tahtanın ağırlığı {m} · 10 = {=m*10} N; iki yukarı kuvvetin toplamı buna eşittir.", "The board weighs {m} · 10 = {=m*10} N; the two upward forces add up to this.", "Das Brett wiegt {m} · 10 = {=m*10} N; die beiden Kräfte nach oben ergeben zusammen diesen Wert."),
          w("Tahta türdeş ve dinamometreler simetrik: her biri {=m*10} / 2 = {=m*5} N.", "The board is uniform and the balances symmetric: each reads {=m*10} / 2 = {=m*5} N.", "Das Brett ist gleichmäßig, die Kraftmesser symmetrisch: jeder zeigt {=m*10} / 2 = {=m*5} N.")]),
      },
      { // k4 asılı blok, el yukarı itiyor
        vars: { W: { values: [20, 30, 40, 50] }, P: { values: [5, 8, 12] } },
        answer: "W - P",
        distractors: ["W + P", "W", "P", "W - 2 * P"],
        figure: (v, f) => dinFig(f, { tip: "tek", oku: "?", cisim: "G = " + N(f, v.W), el: N(f, v.P) }),
        text: X((w) => w("Ağırlığı {W} N olan bir blok tavana asılı bir dinamometreye takılı. Bir öğrenci bloğu eliyle alttan {P} N'luk kuvvetle yukarı itiyor ve blok hareketsiz kalıyor. Dinamometre kaç N gösterir?",
          "A block of weight {W} N hangs from a spring balance attached to the ceiling. A student pushes the block upwards from below with a force of {P} N and the block stays still. What does the spring balance read, in N?",
          "Ein Block mit dem Gewicht {W} N hängt an einem Federkraftmesser an der Decke. Ein Schüler drückt den Block von unten mit {P} N nach oben, der Block bleibt in Ruhe. Was zeigt der Kraftmesser in N an?")),
        steps: X((w) => [
          w("Yukarı kuvvetler: yay + el; aşağı: ağırlık. Denge: yay + {P} = {W}.", "Upward: spring + hand; downward: weight. Balance: spring + {P} = {W}.", "Nach oben: Feder + Hand; nach unten: Gewicht. Gleichgewicht: Feder + {P} = {W}."),
          w("Dinamometre = {W} − {P} = {=W-P} N.", "Reading = {W} − {P} = {=W-P} N.", "Anzeige = {W} − {P} = {=W-P} N.")]),
      },
      { // k5 iple alta ikinci cisim asılı
        vars: { m1: { values: [1, 1.5, 2] }, m2: { values: [0.5, 1, 2.5] } },
        answer: "(m1 + m2) * 10",
        distractors: ["m1 * 10", "m2 * 10", "(m1 + m2) * 5", "abs(m1 - m2) * 10"],
        figure: (v, f) => dinFig(f, { tip: "seri2", oku1: "?", oku2: "", c1: f.n(v.m1) + " kg", c2: f.n(v.m2) + " kg", cap: FC(f, "alt bağlantı: hafif ip", "lower link: light string", "untere Verbindung: leichte Schnur") }),
        text: sonEk(X((w) => w("Tavana asılı bir dinamometreye {m1} kg kütleli bir cisim takılmış; bu cismin altına da hafif bir iple {m2} kg kütleli ikinci bir cisim asılmıştır. Sistem dengede olduğuna göre dinamometre kaç N gösterir?",
          "A body of mass {m1} kg hangs from a spring balance attached to the ceiling, and a second body of mass {m2} kg hangs below it on a light string. With the system at rest, what does the spring balance read, in N?",
          "An einem Federkraftmesser an der Decke hängt ein Körper mit {m1} kg, darunter an einer leichten Schnur ein zweiter Körper mit {m2} kg. Was zeigt der Kraftmesser in Ruhe in N an?")), G10),
        steps: X((w) => [
          w("Dinamometre altındaki her şeyin ağırlığını taşır: toplam kütle {m1} + {m2} = {=m1+m2} kg.", "The balance carries the weight of everything below it: total mass {m1} + {m2} = {=m1+m2} kg.", "Der Kraftmesser trägt das Gewicht von allem darunter: Gesamtmasse {m1} + {m2} = {=m1+m2} kg."),
          w("Gösterge = {=m1+m2} · 10 = {=(m1+m2)*10} N.", "Reading = {=m1+m2} · 10 = {=(m1+m2)*10} N.", "Anzeige = {=m1+m2} · 10 = {=(m1+m2)*10} N.")]),
      },
    ],
  });

  // ---------- Aile "k9p2-dinamometre" (9 | kuvvet | orta) ----------
  QB.add({
    id: "fiz9-kuvvet-dinamometre-denge-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k9p2-dinamometre",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 bagaj sınırı aşımı
        vars: { R: { values: [230, 250, 260, 280] } },
        answer: "R / 10 - 20", unit: "kg",
        distractors: ["R / 10", "R - 200", "R / 10 + 20", "20 - R / 100"],
        figure: (v, f) => dinFig(f, { tip: "tek", oku: N(f, v.R), cisim: FC(f, "valiz", "suitcase", "Koffer"), cap: FC(f, "sınır: 20 kg", "limit: 20 kg", "Grenze: 20 kg") }),
        text: sonEk(X((w) => w("Bir havayolu şirketi valiz başına 20 kg'a izin veriyor. Dinamometreli bagaj tartısına asılan valiz hareketsizken {R} N gösteriyor. Valizden en az kaç kg eşya çıkarılmalıdır?",
          "An airline allows 20 kg per suitcase. Hung from a luggage spring balance and held still, a suitcase reads {R} N. At least how many kilograms must be taken out of the suitcase?",
          "Eine Fluggesellschaft erlaubt 20 kg pro Koffer. An einer Kofferwaage hängend und ruhig zeigt ein Koffer {R} N an. Wie viele Kilogramm müssen mindestens herausgenommen werden?")), G10),
        steps: X((w) => [
          w("Valizin kütlesi = {R} / 10 = {=R/10} kg.", "Mass of the suitcase = {R} / 10 = {=R/10} kg.", "Masse des Koffers = {R} / 10 = {=R/10} kg."),
          w("Çıkarılacak kütle = {=R/10} − 20 = {=R/10-20} kg.", "Mass to remove = {=R/10} − 20 = {=R/10-20} kg.", "Herauszunehmende Masse = {=R/10} − 20 = {=R/10-20} kg.")]),
      },
      { // k2 kütleli dinamometreler seri
        vars: { m: { values: [1, 2, 3] }, d: { values: [0.1, 0.2, 0.3] } },
        answer: "(m + d) * 10",
        distractors: ["m * 10", "(m + 2 * d) * 10", "(m + d) * 5", "d * 10"],
        figure: (v, f) => dinFig(f, { tip: "seri", oku1: "?", oku2: "", cisim: f.n(v.m) + " kg", cap: FC(f, "her dinamometre " + f.n(v.d) + " kg", "each balance " + f.n(v.d) + " kg", "jeder Kraftmesser " + f.n(v.d) + " kg") }),
        text: sonEk(X((w) => w("Her birinin kütlesi {d} kg olan iki özdeş dinamometre uç uca bağlanıp tavana asılıyor ve alttakine {m} kg kütleli bir cisim takılıyor. Üstteki dinamometre kaç N gösterir? (Dinamometrenin göstergesi, kancasının altındaki her şeyin ağırlığını gösterir.)",
          "Two identical spring balances of {d} kg each are joined end to end and hung from the ceiling, and a body of {m} kg is hooked onto the lower one. What does the upper balance read, in N? (A balance reads the weight of everything hanging below its hook.)",
          "Zwei gleiche Federkraftmesser mit je {d} kg werden hintereinander an die Decke gehängt, an den unteren ein Körper mit {m} kg. Was zeigt der obere in N an? (Ein Kraftmesser zeigt das Gewicht von allem, was unter seinem Haken hängt.)")), G10),
        steps: X((w) => [
          w("Üstteki dinamometrenin kancasının altında: alttaki dinamometre ({d} kg) + cisim ({m} kg) = {=m+d} kg.", "Below the hook of the upper balance: the lower balance ({d} kg) + the body ({m} kg) = {=m+d} kg.", "Unter dem Haken des oberen: unterer Kraftmesser ({d} kg) + Körper ({m} kg) = {=m+d} kg."),
          w("Gösterge = {=m+d} · 10 = {=(m+d)*10} N.", "Reading = {=m+d} · 10 = {=(m+d)*10} N.", "Anzeige = {=m+d} · 10 = {=(m+d)*10} N.")]),
      },
      { // k3 iki dinamometre, biri bilinir
        vars: { W: { values: [60, 80, 100, 120] }, R1: { values: [25, 35, 45] } },
        answer: "W - R1",
        distractors: ["W / 2", "W + R1", "R1", "W - 2 * R1"],
        figure: (v, f) => dinFig(f, { tip: "ikili", oku1: N(f, v.R1), oku2: "?", cisim: "G = " + N(f, v.W) }),
        text: X((w) => w("Ağırlığı {W} N olan bir tahta, iki dinamometreyle tavana asılmış ve yatay olarak dengede duruyor. Soldaki dinamometre {R1} N gösteriyor. Sağdaki dinamometre kaç N gösterir?",
          "A board of weight {W} N hangs from the ceiling by two spring balances and rests horizontally. The left balance reads {R1} N. What does the right balance read, in N?",
          "Ein Brett mit dem Gewicht {W} N hängt an zwei Federkraftmessern waagerecht von der Decke. Der linke zeigt {R1} N. Was zeigt der rechte in N an?")),
        steps: X((w) => [
          w("Düşey denge: iki yukarı kuvvetin toplamı ağırlığa eşit.", "Vertical balance: the two upward forces add up to the weight.", "Senkrechtes Gleichgewicht: Die beiden Kräfte nach oben ergeben das Gewicht."),
          w("Sağdaki = {W} − {R1} = {=W-R1} N.", "Right = {W} − {R1} = {=W-R1} N.", "Rechts = {W} − {R1} = {=W-R1} N.")]),
      },
      { // k4 el iterken okunan değerden kütle
        vars: { R: { values: [12, 18, 24, 30] }, P: { values: [6, 8, 10] } },
        answer: "(R + P) / 10", unit: "kg", decimals: 1,
        distractors: ["R / 10", "(R - P) / 10", "R + P", "P / 10"],
        figure: (v, f) => dinFig(f, { tip: "tek", oku: N(f, v.R), cisim: "m = ?", el: N(f, v.P) }),
        text: sonEk(X((w) => w("Tavana asılı bir dinamometreye takılı bir blok, alttan elle {P} N'luk kuvvetle yukarı itilirken hareketsiz duruyor ve dinamometre {R} N gösteriyor. Bloğun kütlesi kaç kg'dır?",
          "A block hanging from a spring balance attached to the ceiling is held still while a hand pushes it up from below with {P} N; the balance reads {R} N. What is the mass of the block, in kg?",
          "Ein Block hängt an einem Federkraftmesser an der Decke und ruht, während eine Hand ihn von unten mit {P} N nach oben drückt; der Kraftmesser zeigt {R} N. Welche Masse hat der Block in kg?")), G10),
        steps: X((w) => [
          w("Yukarı kuvvetler ağırlığı dengeler: G = {R} + {P} = {=R+P} N.", "The upward forces balance the weight: G = {R} + {P} = {=R+P} N.", "Die Kräfte nach oben gleichen das Gewicht aus: G = {R} + {P} = {=R+P} N."),
          w("m = G / g = {=R+P} / 10 = {=(R+P)/10} kg.", "m = G / g = {=R+P} / 10 = {=(R+P)/10} kg.", "m = G / g = {=R+P} / 10 = {=(R+P)/10} kg.")]),
      },
      { // k5 masadaki blok yukarı çekiliyor, masanın tepkisi
        vars: { m: { values: [3, 4, 5, 6] }, R: { values: [12, 18, 25] } },
        answer: "m * 10 - R",
        distractors: ["m * 10", "m * 10 + R", "R", "m * 10 - 2 * R"],
        figure: (v, f) => dinFig(f, { tip: "tek", masa: true, oku: N(f, v.R), cisim: f.n(v.m) + " kg", cap: FC(f, "masanın kuvveti = ?", "force from table = ?", "Kraft des Tisches = ?") }),
        text: sonEk(X((w) => w("Masada duran {m} kg kütleli bir kutu, kancasına takılan bir dinamometreyle düşey yukarı çekiliyor; dinamometre {R} N gösterirken kutu masadan kalkmıyor. Masanın kutuya uyguladığı tepki kuvveti kaç N'dur?",
          "A box of mass {m} kg resting on a table is pulled vertically upwards by a spring balance hooked onto it; with the balance reading {R} N, the box does not leave the table. What is the support force of the table on the box, in N?",
          "Eine Kiste mit {m} kg auf einem Tisch wird mit einem eingehakten Federkraftmesser senkrecht nach oben gezogen; bei {R} N Anzeige hebt sie nicht ab. Wie groß ist die Stützkraft des Tisches auf die Kiste in N?")), G10),
        steps: X((w) => [
          w("Kutunun ağırlığı {m} · 10 = {=m*10} N; yukarı: dinamometre {R} N + masa.", "Weight of the box {m} · 10 = {=m*10} N; upward: balance {R} N + table.", "Gewicht der Kiste {m} · 10 = {=m*10} N; nach oben: Kraftmesser {R} N + Tisch."),
          w("Masanın kuvveti = {=m*10} − {R} = {=m*10-R} N.", "Table force = {=m*10} − {R} = {=m*10-R} N.", "Tischkraft = {=m*10} − {R} = {=m*10-R} N.")]),
      },
    ],
  });

  // ---------- Aile "k9p2-dinamometre" (9 | kuvvet | zor) ----------
  QB.add({
    id: "fiz9-kuvvet-dinamometre-denge-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k9p2-dinamometre",
    unit: "N", decimals: 1,
    scenarios: [
      { // k1 kovaya su dolduruluyor
        vars: { m0: { values: [1, 1.5, 2] }, R: { values: [35, 45, 55, 70] } },
        answer: "(R - m0 * 10) / 10", unit: "kg",
        distractors: ["R / 10", "(R + m0 * 10) / 10", "R / 10 - m0 / 10", "R - m0 * 10"],
        figure: (v, f) => dinFig(f, { tip: "tek", oku: N(f, v.R), cisim: FC(f, "kova+su", "bucket+water", "Eimer+Wasser"), cap: FC(f, "boş kova " + f.n(v.m0) + " kg", "empty bucket " + f.n(v.m0) + " kg", "leerer Eimer " + f.n(v.m0) + " kg") }),
        text: sonEk(X((w) => w("Kütlesi {m0} kg olan boş bir kova bir dinamometreye asılıyor ve içine su dolduruluyor. Kova dengedeyken dinamometre {R} N gösteriyor. Kovadaki suyun kütlesi kaç kg'dır?",
          "An empty bucket of mass {m0} kg is hung from a spring balance and filled with water. With the bucket at rest, the balance reads {R} N. What is the mass of the water in the bucket, in kg?",
          "Ein leerer Eimer mit {m0} kg wird an einen Federkraftmesser gehängt und mit Wasser gefüllt. In Ruhe zeigt der Kraftmesser {R} N. Welche Masse hat das Wasser im Eimer in kg?")), G10),
        steps: X((w) => [
          w("Kova + su ağırlığı {R} N; boş kova {=m0*10} N.", "Bucket + water weigh {R} N; the empty bucket {=m0*10} N.", "Eimer + Wasser wiegen {R} N; der leere Eimer {=m0*10} N."),
          w("Suyun ağırlığı {=R-m0*10} N → kütlesi {=(R-m0*10)/10} kg.", "Weight of the water {=R-m0*10} N → mass {=(R-m0*10)/10} kg.", "Gewicht des Wassers {=R-m0*10} N → Masse {=(R-m0*10)/10} kg.")]),
      },
      { // k2 Ay'da okunan değerden Dünya'daki gösterge
        vars: { R: { values: [8, 12, 16, 20] } },
        answer: "R * 10 / 1.6",
        distractors: ["R * 1.6 / 10", "R", "R * 10", "R + 8.4"],
        figure: (v, f) => dinFig(f, { tip: "tek", oku: N(f, v.R), cisim: FC(f, "örnek kayaç", "rock sample", "Gesteinsprobe"), cap: FC(f, "Ay'da", "on the Moon", "auf dem Mond") }),
        text: X((w) => w("Ay'daki bir astronot bir kayaç örneğini dinamometreye asıyor ve dinamometre {R} N gösteriyor. Aynı örnek Dünya'ya getirilip aynı dinamometreye asılırsa dinamometre kaç N gösterir? (Ay'da g = 1,6 N/kg; Dünya'da g = 10 N/kg)",
          "An astronaut on the Moon hangs a rock sample from a spring balance, which reads {R} N. If the same sample is brought to Earth and hung from the same balance, what will it read, in N? (On the Moon g = 1.6 N/kg; on Earth g = 10 N/kg)",
          "Eine Astronautin auf dem Mond hängt eine Gesteinsprobe an einen Federkraftmesser, der {R} N anzeigt. Was zeigt derselbe Kraftmesser auf der Erde mit derselben Probe in N an? (Mond: g = 1,6 N/kg; Erde: g = 10 N/kg)")),
        steps: X((w) => [
          w("Kütle değişmez: m = {R} / 1,6 = {=R/1.6:3} kg.", "Mass does not change: m = {R} / 1.6 = {=R/1.6:3} kg.", "Die Masse ändert sich nicht: m = {R} / 1,6 = {=R/1.6:3} kg."),
          w("Dünya'da gösterge = {=R/1.6:3} · 10 = {=R*10/1.6:1} N.", "Reading on Earth = {=R/1.6:3} · 10 = {=R*10/1.6:1} N.", "Anzeige auf der Erde = {=R/1.6:3} · 10 = {=R*10/1.6:1} N.")]),
      },
      { // k3 iki dinamometreli tahtanın ortasına kutu
        vars: { W: { values: [40, 60, 80] }, B: { values: [30, 50, 70] } },
        answer: "(W + B) / 2",
        distractors: ["W / 2", "W / 2 + B", "W + B", "(W + B) / 4"],
        figure: (v, f) => dinFig(f, { tip: "ikili", oku1: "?", oku2: "?", cisim: "G = " + N(f, v.W), kutu: N(f, v.B) }),
        text: X((w) => w("Ağırlığı {W} N olan düzgün ve türdeş bir tahta, iki ucundan iki özdeş dinamometreyle tavana asılmıştır. Tahtanın tam ortasına ağırlığı {B} N olan bir kutu konuyor ve tahta yatay olarak dengede kalıyor. Dinamometrelerden her biri kaç N gösterir?",
          "A uniform board of weight {W} N hangs from the ceiling by two identical spring balances, one at each end. A box of weight {B} N is placed exactly in the middle of the board, which stays horizontal. What does each spring balance read, in N?",
          "Ein gleichmäßiges Brett mit dem Gewicht {W} N hängt an zwei gleichen Federkraftmessern an seinen Enden. Genau in die Mitte wird eine Kiste mit {B} N gestellt; das Brett bleibt waagerecht. Was zeigt jeder Kraftmesser in N an?")),
        steps: X((w) => [
          w("Toplam aşağı kuvvet = {W} + {B} = {=W+B} N.", "Total downward force = {W} + {B} = {=W+B} N.", "Gesamte Kraft nach unten = {W} + {B} = {=W+B} N."),
          w("Yük ortada, düzen simetrik: her biri {=W+B} / 2 = {=(W+B)/2} N.", "The load is in the middle, so the set-up is symmetric: each reads {=W+B} / 2 = {=(W+B)/2} N.", "Die Last liegt mittig, die Anordnung ist symmetrisch: jeder zeigt {=W+B} / 2 = {=(W+B)/2} N.")]),
      },
      { // k4 el yukarı iter, mıknatıs aşağı çeker
        vars: { W: { values: [20, 30, 40] }, P: { values: [6, 9, 12] }, M: { values: [4, 7, 10] } },
        answer: "W - P + M",
        distractors: ["W - P - M", "W + P + M", "W + P - M", "W"],
        figure: (v, f) => dinFig(f, { tip: "tek", oku: "?", cisim: "G = " + N(f, v.W), el: N(f, v.P), asagi: FC(f, "mıknatıs " + N(f, v.M), "magnet " + N(f, v.M), "Magnet " + N(f, v.M)) }),
        text: X((w) => w("Ağırlığı {W} N olan demir bir blok tavana asılı bir dinamometreye takılı. Blok, bir yandan elle alttan {P} N'luk kuvvetle yukarı itilirken bir yandan da altına tutulan bir mıknatıs tarafından {M} N'luk kuvvetle aşağı çekiliyor. Blok hareketsiz olduğuna göre dinamometre kaç N gösterir?",
          "An iron block of weight {W} N hangs from a spring balance attached to the ceiling. While a hand pushes it up from below with {P} N, a magnet held beneath it pulls it down with {M} N. The block is at rest. What does the balance read, in N?",
          "Ein Eisenblock mit dem Gewicht {W} N hängt an einem Federkraftmesser an der Decke. Eine Hand drückt ihn von unten mit {P} N nach oben, ein darunter gehaltener Magnet zieht ihn mit {M} N nach unten. Der Block ruht. Was zeigt der Kraftmesser in N an?")),
        steps: X((w) => [
          w("Aşağı: {W} + {M} = {=W+M} N. Yukarı: yay + {P}.", "Down: {W} + {M} = {=W+M} N. Up: spring + {P}.", "Nach unten: {W} + {M} = {=W+M} N. Nach oben: Feder + {P}."),
          w("Yay = {=W+M} − {P} = {=W-P+M} N.", "Spring = {=W+M} − {P} = {=W-P+M} N.", "Feder = {=W+M} − {P} = {=W-P+M} N.")]),
      },
      { // k5 seri iki blok, göstergelerden üstteki kütle
        vars: { U: { values: [50, 60, 75, 90] }, L: { values: [15, 20, 25, 30] } },
        where: ["U - L >= 15"],
        answer: "(U - L) / 10", unit: "kg",
        distractors: ["U / 10", "L / 10", "(U + L) / 10", "U - L"],
        figure: (v, f) => dinFig(f, { tip: "seri2", oku1: N(f, v.U), oku2: N(f, v.L), c1: "m = ?", c2: "" }),
        text: sonEk(X((w) => w("Tavana asılı üst dinamometreye bir blok, bu bloğun altına ikinci bir dinamometre, onun altına da başka bir blok asılıyor. Dinamometrelerin kütlesi önemsiz. Sistem dengedeyken üstteki dinamometre {U} N, alttaki {L} N gösteriyor. Üstteki bloğun kütlesi kaç kg'dır?",
          "A block hangs from an upper spring balance attached to the ceiling, a second balance hangs below that block, and another block hangs below it. The balances have negligible mass. At rest, the upper balance reads {U} N and the lower one {L} N. What is the mass of the upper block, in kg?",
          "Am oberen Federkraftmesser an der Decke hängt ein Block, darunter ein zweiter Kraftmesser und darunter ein weiterer Block. Die Kraftmesser sind masselos. In Ruhe zeigt der obere {U} N, der untere {L} N. Welche Masse hat der obere Block in kg?")), G10),
        steps: X((w) => [
          w("Üst gösterge iki bloğun toplam ağırlığı, alt gösterge yalnız alttaki bloğun ağırlığı.", "The upper reading is the weight of both blocks, the lower reading that of the lower block only.", "Die obere Anzeige ist das Gewicht beider Blöcke, die untere nur das des unteren."),
          w("Üst bloğun ağırlığı {U} − {L} = {=U-L} N → m = {=(U-L)/10} kg.", "Upper block weight {U} − {L} = {=U-L} N → m = {=(U-L)/10} kg.", "Gewicht des oberen Blocks {U} − {L} = {=U-L} N → m = {=(U-L)/10} kg.")]),
      },
    ],
  });

  // =====================================================================================
  // Dik kuvvet sahnesi: O noktasından doğu (a), kuzey (b); isteğe bağlı batı (c), güney (d), bileşke (R).
  // o: {a, b, c, d, R, nesne (simge adı), cap}
  const dikFig = (f, o) => {
    const s = f.svg(300, 230), ox = 120, oy = 160;
    if (o.nesne) s.add(f.simgeBuyuk(o.nesne, ox, oy + 10, 1.1)); else s.add(f.dot(ox, oy));
    s.add(f.arrow(ox, oy, ox + 130, oy, "acc", 8), f.text(ox + 120, oy + 20, o.a, { cls: "b", halo: true }));
    s.add(f.arrow(ox, oy, ox, oy - 120, "acc", 8), f.text(ox + 8, oy - 110, o.b, { a: "start", cls: "b", halo: true }));
    if (o.c) s.add(f.arrow(ox, oy, ox - 90, oy, "acc", 8), f.text(ox - 70, oy - 10, o.c, { cls: "b", halo: true }));
    if (o.d) s.add(f.arrow(ox, oy, ox, oy + 55, "acc", 8), f.text(ox + 8, oy + 50, o.d, { a: "start", cls: "b", halo: true }));
    if (o.R) s.add(f.dashed(ox + 130, oy, ox + 130, oy - 120), f.dashed(ox, oy - 120, ox + 130, oy - 120), f.arrow(ox, oy, ox + 130, oy - 120, "", 8), f.text(ox + 76, oy - 74, o.R, { a: "start", cls: "b", halo: true }));
    if (o.cap) s.add(f.text(8, 16, o.cap, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  // Pisagor üçlüleri: t = 1..4 → (3,4,5), (5,12,13), (8,15,17), (7,24,25)
  const PA = "pick(t, 3, 5, 8, 7)", PB = "pick(t, 4, 12, 15, 24)", PC = "pick(t, 5, 13, 17, 25)";
  const uc = (kv) => ({ t: { values: [1, 2, 3, 4] }, k: { values: kv }, a: `${PA} * k`, b: `${PB} * k`, c: `${PC} * k` });
  const DIKD = ["a + b", "abs(b - a)", "(a + b) / 2", "max(a, b)"];
  const PIS = X((w) => [
    w("Dik kuvvetlerin bileşkesi Pisagor bağıntısıyla bulunur: R² = {a}² + {b}² = {=a*a+b*b}.", "The resultant of perpendicular forces follows from Pythagoras: R² = {a}² + {b}² = {=a*a+b*b}.", "Die Resultierende senkrechter Kräfte folgt aus Pythagoras: R² = {a}² + {b}² = {=a*a+b*b}."),
    w("R = √{=a*a+b*b} = {c} N.", "R = √{=a*a+b*b} = {c} N.", "R = √{=a*a+b*b} = {c} N.")]);

  // ---------- Aile "k9p2-dik-kuvvetler" (9 | kuvvet | kolay): iki dik kuvvetin bileşkesi ----------
  QB.add({
    id: "fiz9-kuvvet-dik-kuvvetler-kolay", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "k9p2-dik-kuvvetler",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 römorkörler
        vars: uc([100, 200]), answer: "c", distractors: DIKD,
        figure: (v, f) => dikFig(f, { nesne: "boat", a: N(f, v.a), b: N(f, v.b), R: "R = ?", cap: FC(f, "üstten görünüm", "top view", "Draufsicht") }),
        text: X((w) => w("Limanda iki römorkör bir gemiyi halatlarla çekiyor: biri doğuya {a} N, öteki kuzeye {b} N büyüklüğünde kuvvet uyguluyor. Römorkörlerin gemiye uyguladığı bileşke kuvvet kaç N'dur?",
          "In a harbour two tugboats pull a ship with cables: one exerts {a} N towards the east, the other {b} N towards the north. What is the resultant force of the tugboats on the ship, in N?",
          "Im Hafen ziehen zwei Schlepper ein Schiff an Trossen: einer mit {a} N nach Osten, der andere mit {b} N nach Norden. Wie groß ist die resultierende Kraft der Schlepper auf das Schiff in N?")),
        steps: PIS,
      },
      { // k2 kızak köpekleri
        vars: uc([10, 20]), answer: "c", distractors: DIKD,
        figure: (v, f) => dikFig(f, { nesne: "sled", a: N(f, v.a), b: N(f, v.b), R: "R = ?", cap: FC(f, "üstten görünüm", "top view", "Draufsicht") }),
        text: X((w) => w("Karlı bir düzlükte bir kızağa iki ip bağlanmış; biri {a} N'luk kuvvetle doğuya, öteki {b} N'luk kuvvetle kuzeye çekiyor. Kızağa iplerden etki eden bileşke kuvvet kaç N'dur?",
          "On a snowy plain two ropes are tied to a sled; one pulls east with {a} N, the other north with {b} N. What is the resultant force of the ropes on the sled, in N?",
          "Auf einer verschneiten Ebene sind zwei Seile an einen Schlitten gebunden; eines zieht mit {a} N nach Osten, das andere mit {b} N nach Norden. Wie groß ist die resultierende Kraft der Seile auf den Schlitten in N?")),
        steps: PIS,
      },
      { // k3 sandığı iki kişi dik iter
        vars: uc([5, 10]), answer: "c", distractors: DIKD,
        figure: (v, f) => dikFig(f, { nesne: "crate", a: N(f, v.a), b: N(f, v.b), R: "R = ?", cap: FC(f, "üstten görünüm", "top view", "Draufsicht") }),
        text: X((w) => w("Bir depoda iki işçi yerdeki bir sandığı birbirine dik yönlerde itiyor: biri {a} N, öteki {b} N büyüklüğünde kuvvet uyguluyor. İşçilerin sandığa uyguladığı bileşke kuvvet kaç N'dur?",
          "In a warehouse two workers push a crate on the floor in perpendicular directions, one with {a} N and the other with {b} N. What is the resultant force of the workers on the crate, in N?",
          "In einem Lager schieben zwei Arbeiter eine Kiste in zueinander senkrechte Richtungen, einer mit {a} N, der andere mit {b} N. Wie groß ist die resultierende Kraft der Arbeiter auf die Kiste in N?")),
        steps: PIS,
      },
      { // k4 iki dinamometreyle dik çekilen halka
        vars: uc([1, 2]), answer: "c", distractors: DIKD,
        figure: (v, f) => dikFig(f, { a: N(f, v.a), b: N(f, v.b), R: "R = ?", cap: FC(f, "masadaki halka, üstten", "ring on a table, top view", "Ring auf dem Tisch, Draufsicht") }),
        text: X((w) => w("Bir laboratuvarda masaya konmuş hafif bir halka iki dinamometreyle birbirine dik iki yönde çekiliyor; dinamometreler {a} N ve {b} N gösteriyor. Halkayı dengede tutmak için üçüncü bir dinamometreyle uygulanması gereken kuvvet kaç N'dur?",
          "In a lab a light ring on a table is pulled in two perpendicular directions by two spring balances reading {a} N and {b} N. What force, in N, must a third spring balance exert to keep the ring at rest?",
          "Im Labor wird ein leichter Ring auf dem Tisch von zwei Federkraftmessern in zwei senkrechte Richtungen gezogen; sie zeigen {a} N und {b} N. Welche Kraft muss ein dritter Kraftmesser ausüben, damit der Ring in Ruhe bleibt, in N?")),
        steps: X((w) => [
          w("İki kuvvetin bileşkesi: R = √({a}² + {b}²) = {c} N.", "Resultant of the two forces: R = √({a}² + {b}²) = {c} N.", "Resultierende der beiden Kräfte: R = √({a}² + {b}²) = {c} N."),
          w("Denge için üçüncü kuvvet bileşkeye eşit büyüklükte ve zıt yönde olmalı: {c} N.", "For balance the third force must equal the resultant in size and point the opposite way: {c} N.", "Für Gleichgewicht muss die dritte Kraft gleich groß wie die Resultierende und ihr entgegengerichtet sein: {c} N.")]),
      },
      { // k5 yelkenli: rüzgâr ve akıntı
        vars: uc([20, 40]), answer: "c", distractors: DIKD,
        figure: (v, f) => dikFig(f, { nesne: "boat", a: FC(f, "akıntı " + N(f, v.a), "current " + N(f, v.a), "Strömung " + N(f, v.a)), b: FC(f, "rüzgâr " + N(f, v.b), "wind " + N(f, v.b), "Wind " + N(f, v.b)), R: "R = ?" }),
        text: X((w) => w("Küçük bir yelkenliye rüzgâr kuzeye doğru {b} N, akıntı doğuya doğru {a} N büyüklüğünde kuvvet uyguluyor. Bu iki kuvvetin bileşkesi kaç N'dur?",
          "The wind exerts a force of {b} N towards the north on a small sailing boat and the current exerts {a} N towards the east. What is the resultant of these two forces, in N?",
          "Der Wind übt auf ein kleines Segelboot {b} N nach Norden aus, die Strömung {a} N nach Osten. Wie groß ist die Resultierende dieser beiden Kräfte in N?")),
        steps: PIS,
      },
    ],
  });

  // ---------- Aile "k9p2-dik-kuvvetler" (9 | kuvvet | orta): bileşkeden kuvvet ----------
  QB.add({
    id: "fiz9-kuvvet-dik-kuvvetler-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k9p2-dik-kuvvetler",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 römorkör: bileşke ve bir kuvvet verilmiş
        vars: uc([100, 200]), answer: "b",
        distractors: ["c - a", "c + a", "c", "(c + a) / 2"],
        figure: (v, f) => dikFig(f, { nesne: "boat", a: N(f, v.a), b: "F = ?", R: N(f, v.c), cap: FC(f, "üstten görünüm", "top view", "Draufsicht") }),
        text: X((w) => w("İki römorkör bir gemiyi birbirine dik yönlerde çekiyor. Doğuya çeken römorkörün kuvveti {a} N, gemiye etki eden bileşke kuvvet {c} N'dur. Kuzeye çeken römorkörün kuvveti kaç N'dur?",
          "Two tugboats pull a ship in perpendicular directions. The one pulling east exerts {a} N, and the resultant force on the ship is {c} N. What force does the tugboat pulling north exert, in N?",
          "Zwei Schlepper ziehen ein Schiff in zueinander senkrechte Richtungen. Der nach Osten ziehende übt {a} N aus, die Resultierende beträgt {c} N. Welche Kraft übt der nach Norden ziehende Schlepper aus, in N?")),
        steps: X((w) => [
          w("R² = F₁² + F₂² → F₂² = {c}² − {a}² = {=c*c-a*a}.", "R² = F₁² + F₂² → F₂² = {c}² − {a}² = {=c*c-a*a}.", "R² = F₁² + F₂² → F₂² = {c}² − {a}² = {=c*c-a*a}."),
          w("F₂ = {b} N (fark {=c-a} N değildir).", "F₂ = {b} N (not the difference {=c-a} N).", "F₂ = {b} N (nicht die Differenz {=c-a} N).")]),
      },
      { // k2 kızak, kuzey kuvveti verilmiş
        vars: uc([10, 20]), answer: "a",
        distractors: ["c - b", "c + b", "c", "b"],
        figure: (v, f) => dikFig(f, { nesne: "sled", a: "F = ?", b: N(f, v.b), R: N(f, v.c) }),
        text: X((w) => w("Bir kızağı iki ip birbirine dik yönlerde çekiyor. Kuzeye çeken ipin kuvveti {b} N ve kızağa etki eden bileşke kuvvet {c} N'dur. Doğuya çeken ipin kuvveti kaç N'dur?",
          "Two ropes pull a sled in perpendicular directions. The rope pulling north exerts {b} N and the resultant force on the sled is {c} N. What force does the rope pulling east exert, in N?",
          "Zwei Seile ziehen einen Schlitten in zueinander senkrechte Richtungen. Das nach Norden ziehende übt {b} N aus, die Resultierende beträgt {c} N. Welche Kraft übt das nach Osten ziehende Seil aus, in N?")),
        steps: X((w) => [
          w("F₁² = {c}² − {b}² = {=c*c-b*b}.", "F₁² = {c}² − {b}² = {=c*c-b*b}.", "F₁² = {c}² − {b}² = {=c*c-b*b}."),
          w("F₁ = {a} N.", "F₁ = {a} N.", "F₁ = {a} N.")]),
      },
      { // k3 eşit iki dik kuvvet, bileşkeden kuvvet
        vars: { R: { values: [50, 70, 100, 120] } },
        answer: "R / sqrt(2)", decimals: 1,
        distractors: ["R / 2", "R * sqrt(2)", "R", "R / 4"],
        figure: (v, f) => dikFig(f, { a: "F", b: "F", R: N(f, v.R), cap: FC(f, "iki eşit kuvvet", "two equal forces", "zwei gleiche Kräfte") }),
        text: X((w) => w("Bir halkaya birbirine dik ve eşit büyüklükte iki kuvvet uygulanıyor; bileşkeleri {R} N'dur. Kuvvetlerden her biri kaç N'dur? (√2 ≈ 1,41)",
          "Two equal forces at right angles act on a ring; their resultant is {R} N. What is each force, in N? (√2 ≈ 1.41)",
          "Auf einen Ring wirken zwei gleich große, zueinander senkrechte Kräfte; ihre Resultierende ist {R} N. Wie groß ist jede Kraft in N? (√2 ≈ 1,41)")),
        steps: X((w) => [
          w("R² = F² + F² = 2F² → F = R / √2.", "R² = F² + F² = 2F² → F = R / √2.", "R² = F² + F² = 2F² → F = R / √2."),
          w("F = {R} / √2 ≈ {=R/sqrt(2):1} N.", "F = {R} / √2 ≈ {=R/sqrt(2):1} N.", "F = {R} / √2 ≈ {=R/sqrt(2):1} N.")]),
      },
      { // k4 iki dik kuvvetin dengeleyicisi
        vars: uc([2, 3]), answer: "c", distractors: DIKD,
        figure: (v, f) => dikFig(f, { a: N(f, v.a), b: N(f, v.b), R: FC(f, "dengeleyici?", "balancing?", "Gegenkraft?"), cap: FC(f, "düğüm, üstten", "knot, top view", "Knoten, Draufsicht") }),
        text: X((w) => w("Yatay bir masada üç ip bir düğüme bağlı. İki ip düğümü birbirine dik yönlerde {a} N ve {b} N'luk kuvvetlerle çekiyor; düğüm hareketsiz. Üçüncü ipteki kuvvet kaç N'dur?",
          "On a horizontal table three strings are tied to a knot. Two of them pull the knot in perpendicular directions with {a} N and {b} N, and the knot is at rest. What is the force in the third string, in N?",
          "Auf einem waagerechten Tisch sind drei Schnüre an einen Knoten gebunden. Zwei ziehen ihn in zueinander senkrechte Richtungen mit {a} N und {b} N; der Knoten ruht. Wie groß ist die Kraft in der dritten Schnur in N?")),
        steps: X((w) => [
          w("İlk iki kuvvetin bileşkesi √({a}² + {b}²) = {c} N.", "Resultant of the first two forces √({a}² + {b}²) = {c} N.", "Resultierende der ersten beiden √({a}² + {b}²) = {c} N."),
          w("Düğüm dengede, üçüncü kuvvet bu bileşkeyi dengeler: {c} N.", "The knot is at rest, so the third force balances this resultant: {c} N.", "Der Knoten ruht, die dritte Kraft gleicht diese Resultierende aus: {c} N.")]),
      },
      { // k5 kuzey kuvveti iki katına çıkarsa
        vars: { t: { values: [1, 2] }, k: { values: [10, 20] }, a: `pick(t, 3, 5) * k`, b: `pick(t, 2, 6) * k` },
        answer: "sqrt(a * a + 4 * b * b)",
        distractors: ["sqrt(a * a + b * b)", "a + 2 * b", "2 * sqrt(a * a + b * b)", "sqrt(2 * a * a + 2 * b * b)"],
        figure: (v, f) => dikFig(f, { a: N(f, v.a), b: "2 × " + N(f, v.b), R: "R = ?" }),
        text: X((w) => w("Bir cisme doğuya {a} N ve kuzeye {b} N'luk iki kuvvet etki ediyor. Kuzeye doğru olan kuvvet iki katına çıkarılırsa bileşke kuvvet kaç N olur?",
          "Two forces act on a body: {a} N towards the east and {b} N towards the north. If the northward force is doubled, what does the resultant force become, in N?",
          "Auf einen Körper wirken {a} N nach Osten und {b} N nach Norden. Wie groß wird die Resultierende in N, wenn die nach Norden gerichtete Kraft verdoppelt wird?")),
        steps: X((w) => [
          w("Yeni kuzey kuvveti 2 · {b} = {=2*b} N.", "New northward force 2 · {b} = {=2*b} N.", "Neue Kraft nach Norden 2 · {b} = {=2*b} N."),
          w("R = √({a}² + {=2*b}²) = √{=a*a+4*b*b} = {=sqrt(a*a+4*b*b)} N.", "R = √({a}² + {=2*b}²) = √{=a*a+4*b*b} = {=sqrt(a*a+4*b*b)} N.", "R = √({a}² + {=2*b}²) = √{=a*a+4*b*b} = {=sqrt(a*a+4*b*b)} N.")]),
      },
    ],
  });

  // ---------- Aile "k9p2-dik-kuvvetler" (9 | kuvvet | zor): dörtten çok kuvvet, eşit ipler ----------
  // Üçlüden fark: doğu − batı = a, kuzey − güney = b olacak biçimde ek kuvvetler.
  const ucx = (kv, xv) => ({ ...uc(kv), x: { values: xv } });
  QB.add({
    id: "fiz9-kuvvet-dik-kuvvetler-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k9p2-dik-kuvvetler",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 doğu, batı, kuzey
        vars: ucx([10, 20], [10, 15, 30]), answer: "c",
        distractors: ["sqrt((a + x) * (a + x) + b * b)", "a + x + b - x", "a + b", "sqrt(a * a + b * b + x * x)"],
        figure: (v, f) => dikFig(f, { a: N(f, v.a + v.x), b: N(f, v.b), c: N(f, v.x), cap: FC(f, "üstten görünüm", "top view", "Draufsicht") }),
        text: X((w) => w("Yatay buz üzerindeki bir kızağa üç ip bağlı: biri doğuya {=a+x} N, biri batıya {x} N, biri kuzeye {b} N'luk kuvvetle çekiyor. Kızağa iplerden etki eden bileşke kuvvet kaç N'dur?",
          "Three ropes are tied to a sled on flat ice: one pulls east with {=a+x} N, one west with {x} N and one north with {b} N. What is the resultant force of the ropes on the sled, in N?",
          "An einem Schlitten auf ebenem Eis ziehen drei Seile: eines mit {=a+x} N nach Osten, eines mit {x} N nach Westen und eines mit {b} N nach Norden. Wie groß ist die resultierende Kraft in N?")),
        steps: X((w) => [
          w("Doğu–batı doğrultusu: {=a+x} − {x} = {a} N doğuya.", "East–west line: {=a+x} − {x} = {a} N east.", "Ost–West-Richtung: {=a+x} − {x} = {a} N nach Osten."),
          w("R = √({a}² + {b}²) = {c} N.", "R = √({a}² + {b}²) = {c} N.", "R = √({a}² + {b}²) = {c} N.")]),
      },
      { // k2 doğu, kuzey, güney
        vars: ucx([5, 10], [10, 20, 25]), answer: "c",
        distractors: ["sqrt(a * a + (b + x) * (b + x))", "a + b", "sqrt(a * a + b * b + x * x)", "b + x - a"],
        figure: (v, f) => dikFig(f, { a: N(f, v.a), b: N(f, v.b + v.x), d: N(f, v.x) }),
        text: X((w) => w("Bir halkaya dört kişiden üçü ip bağlayıp yatay olarak çekiyor: biri doğuya {a} N, biri kuzeye {=b+x} N, biri güneye {x} N. Halkaya etki eden bileşke kuvvet kaç N'dur?",
          "Three people tie ropes to a ring and pull it horizontally: one east with {a} N, one north with {=b+x} N and one south with {x} N. What is the resultant force on the ring, in N?",
          "Drei Personen ziehen waagerecht an Seilen an einem Ring: eine mit {a} N nach Osten, eine mit {=b+x} N nach Norden, eine mit {x} N nach Süden. Wie groß ist die resultierende Kraft auf den Ring in N?")),
        steps: X((w) => [
          w("Kuzey–güney: {=b+x} − {x} = {b} N kuzeye.", "North–south: {=b+x} − {x} = {b} N north.", "Nord–Süd: {=b+x} − {x} = {b} N nach Norden."),
          w("R = √({a}² + {b}²) = {c} N.", "R = √({a}² + {b}²) = {c} N.", "R = √({a}² + {b}²) = {c} N.")]),
      },
      { // k3 dört yönden dört kuvvet
        vars: { ...uc([5, 10]), x: { values: [10, 20] }, y: { values: [5, 15] } }, answer: "c",
        distractors: ["a + b", "sqrt((a + x) * (a + x) + (b + y) * (b + y))", "a + b + x + y", "sqrt(a * a + b * b + x * x + y * y)"],
        figure: (v, f) => dikFig(f, { a: N(f, v.a + v.x), b: N(f, v.b + v.y), c: N(f, v.x), d: N(f, v.y) }),
        text: X((w) => w("Bir oyunda dört çocuk ortadaki bir halkayı iplerle yatay olarak çekiyor: doğuya {=a+x} N, batıya {x} N, kuzeye {=b+y} N ve güneye {y} N. Halkaya etki eden bileşke kuvvet kaç N'dur?",
          "In a game four children pull a ring in the middle with ropes, horizontally: {=a+x} N east, {x} N west, {=b+y} N north and {y} N south. What is the resultant force on the ring, in N?",
          "Bei einem Spiel ziehen vier Kinder waagerecht an einem Ring in der Mitte: {=a+x} N nach Osten, {x} N nach Westen, {=b+y} N nach Norden und {y} N nach Süden. Wie groß ist die resultierende Kraft auf den Ring in N?")),
        steps: X((w) => [
          w("Doğu–batı: {=a+x} − {x} = {a} N; kuzey–güney: {=b+y} − {y} = {b} N.", "East–west: {=a+x} − {x} = {a} N; north–south: {=b+y} − {y} = {b} N.", "Ost–West: {=a+x} − {x} = {a} N; Nord–Süd: {=b+y} − {y} = {b} N."),
          w("R = √({a}² + {b}²) = {c} N.", "R = √({a}² + {b}²) = {c} N.", "R = √({a}² + {b}²) = {c} N.")]),
      },
      { // k4 eşit iki ip 90°: ağırlık verilmiş, ip kuvveti
        vars: { W: { values: [40, 60, 80, 100] } },
        answer: "W / sqrt(2)", decimals: 1,
        distractors: ["W / 2", "W", "W * sqrt(2)", "W / 4"],
        figure: (v, f) => dikFig(f, { a: "T", b: "T", R: "G = " + N(f, v.W), cap: FC(f, "eşit ipler arası 90°", "90° between equal ropes", "90° zwischen gleichen Seilen") }),
        text: X((w) => w("Ağırlığı {W} N olan bir saksı, aralarındaki açı 90° olan eşit uzunlukta iki iple bir kirişe asılmış ve dengede. İplerdeki kuvvetler eşit büyüklükte olduğuna göre iplerden birindeki kuvvet kaç N'dur? (√2 ≈ 1,41)",
          "A plant pot of weight {W} N hangs at rest from a beam on two ropes of equal length with 90° between them. The rope forces are equal in size. What is the force in one rope, in N? (√2 ≈ 1.41)",
          "Ein Blumentopf mit dem Gewicht {W} N hängt an zwei gleich langen Seilen, die 90° miteinander einschließen, in Ruhe an einem Balken. Die Seilkräfte sind gleich groß. Wie groß ist die Kraft in einem Seil in N? (√2 ≈ 1,41)")),
        steps: X((w) => [
          w("İki ip kuvvetinin bileşkesi ağırlığı dengeler: √(T² + T²) = T√2 = {W} N.", "The two rope forces add up to balance the weight: √(T² + T²) = T√2 = {W} N.", "Die beiden Seilkräfte gleichen zusammen das Gewicht aus: √(T² + T²) = T√2 = {W} N."),
          w("T = {W} / √2 ≈ {=W/sqrt(2):1} N.", "T = {W} / √2 ≈ {=W/sqrt(2):1} N.", "T = {W} / √2 ≈ {=W/sqrt(2):1} N.")]),
      },
      { // k5 doğu ve kuzey; dengeleyiciyle birlikte bir kuvvet kaldırılırsa
        vars: ucx([2, 4], [6, 10]), answer: "c",
        distractors: ["a", "b", "c + x", "sqrt(a * a + x * x)"],
        figure: (v, f) => dikFig(f, { a: N(f, v.a), b: N(f, v.b), c: N(f, v.x), cap: FC(f, "batıdaki kuvvet kaldırılıyor", "west force is removed", "Westkraft wird entfernt") }),
        text: X((w) => w("Bir cisme doğuya {a} N, kuzeye {b} N ve batıya {x} N'luk üç yatay kuvvet ile bunlara ek olarak dördüncü bir kuvvet etki ediyor ve cisim dengede duruyor. Batıya doğru olan {x} N'luk kuvvet ile dördüncü kuvvet birlikte kaldırılırsa cisme etki eden bileşke kuvvet kaç N olur?",
          "Three horizontal forces act on a body — {a} N east, {b} N north and {x} N west — together with a fourth force, and the body is at rest. If the {x} N westward force and the fourth force are both removed, what is the resultant force on the body, in N?",
          "Auf einen Körper wirken drei waagerechte Kräfte, {a} N nach Osten, {b} N nach Norden und {x} N nach Westen, sowie eine vierte Kraft; der Körper ruht. Wie groß ist die resultierende Kraft in N, wenn die {x} N nach Westen und die vierte Kraft zusammen entfernt werden?")),
        steps: X((w) => [
          w("Kalan kuvvetler yalnız doğuya {a} N ve kuzeye {b} N'dur.", "Only the forces {a} N east and {b} N north remain.", "Es bleiben nur {a} N nach Osten und {b} N nach Norden."),
          w("R = √({a}² + {b}²) = {c} N.", "R = √({a}² + {b}²) = {c} N.", "R = √({a}² + {b}²) = {c} N.")]),
      },
    ],
  });

  // =====================================================================================
  // Kareli kâğıt: vektörler [dx, dy] (kare; dy > 0 yukarı), soldan sağa ayrı ayrı yerleştirilir.
  const KC = 16, KCOL = 15, KROW = 10;
  const kareFig = (f, vecs, o = {}) => {
    const s = f.svg(270, 206), x0 = 15, y0 = 10;
    for (let i = 0; i <= KCOL; i++) s.add(f.line(x0 + i * KC, y0, x0 + i * KC, y0 + KROW * KC, "thin"));
    for (let j = 0; j <= KROW; j++) s.add(f.line(x0, y0 + j * KC, x0 + KCOL * KC, y0 + j * KC, "thin"));
    let cur = 1;
    vecs.forEach((v, i) => {
      const [dx, dy] = v, tx = cur + Math.max(0, -dx), ty = dy > 0 ? KROW - 1 : (dy < 0 ? 1 : (i % 2 ? 3 : 7));
      const X1 = x0 + tx * KC, Y1 = y0 + ty * KC, X2 = X1 + dx * KC, Y2 = Y1 - dy * KC;
      s.add(f.arrow(X1, Y1, X2, Y2, "acc", 7), f.dot(X1, Y1));
      // ad, okun ortasından oka dik 13 px yukarıda (kısa okta ucu örtmez)
      const u = 13 / Math.hypot(dx, dy) * (dx > 0 ? -1 : 1), nx = dx === 0 ? 13 : dy * u, ny = dx === 0 ? 0 : dx * u;
      s.add(f.text((X1 + X2) / 2 + nx, (Y1 + Y2) / 2 + ny, "F" + "₁₂₃₄"[i], { cls: "b", halo: true }));
      cur += Math.abs(dx) + 1;
    });
    s.add(f.text(8, 198, o.cap, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  const KARE = (f, u) => FC(f, "1 kare = " + f.n(u) + " N", "1 square = " + f.n(u) + " N", "1 Kästchen = " + f.n(u) + " N");
  // Yapılandırma: cfgs[t-1] = vektör listesi; kat = katsayılar. Bileşke bileşenleri ve büyüklüğü JS'te hazırlanır.
  const kfg = (cfgs, kat) => {
    const Rx = cfgs.map((vs) => vs.reduce((a, v, i) => a + kat[i] * v[0], 0));
    const Ry = cfgs.map((vs) => vs.reduce((a, v, i) => a + kat[i] * v[1], 0));
    const M = Rx.map((x, i) => Math.hypot(x, Ry[i]));
    const p = (xs) => `pick(t, ${xs.join(", ")})`;
    return { cfgs, RX: p(Rx.map(Math.abs)), RY: p(Ry.map(Math.abs)), M: p(M) };
  };
  const KSTEP = (c) => X((w) => [
    w(`Bileşkenin yatay bileşeni {=${c.RX}} kare, düşey bileşeni {=${c.RY}} kare.`, `The resultant has a horizontal component of {=${c.RX}} squares and a vertical component of {=${c.RY}} squares.`, `Die Resultierende hat eine waagerechte Komponente von {=${c.RX}} und eine senkrechte von {=${c.RY}} Kästchen.`),
    w(`Büyüklüğü √({=${c.RX}}² + {=${c.RY}}²) = {=${c.M}} kare = {=${c.M}} · {u} = {=${c.M}*u} N.`, `Its size is √({=${c.RX}}² + {=${c.RY}}²) = {=${c.M}} squares = {=${c.M}} · {u} = {=${c.M}*u} N.`, `Ihr Betrag ist √({=${c.RX}}² + {=${c.RY}}²) = {=${c.M}} Kästchen = {=${c.M}} · {u} = {=${c.M}*u} N.`)]);
  const T4 = { values: [1, 2, 3, 4] };
  const kv = (c, v) => c.cfgs[v.t - 1];

  // ---------- Aile "k9p2-kareli-kuvvet" (9 | kuvvet | kolay): aynı doğrultudaki kuvvetler, tek eğik kuvvet ----------
  const TXT1 = (soru, c = ["", "", ""]) => X((w) => w(c[0] + "Kuvvet vektörleri kareli kâğıda çizilmiştir (1 kare = {u} N). " + soru[0],
    c[1] + "The force vectors are drawn on squared paper (1 square = {u} N). " + soru[1],
    c[2] + "Die Kraftvektoren sind auf Karopapier gezeichnet (1 Kästchen = {u} N). " + soru[2]));
  const CX = {
    kopek: ["İki köpek bir kızağı aynı yönde çekiyor. ", "Two dogs pull a sled in the same direction. ", "Zwei Hunde ziehen einen Schlitten in dieselbe Richtung. "],
    halat: ["Halat çekmede iki takım halatın düğümünü zıt yönlerde çekiyor. ", "In a tug-of-war two teams pull the rope's knot in opposite directions. ", "Beim Tauziehen ziehen zwei Mannschaften den Seilknoten in entgegengesetzte Richtungen. "],
    sandik: ["Üç öğrenci yerdeki bir sandığa yatay kuvvetler uyguluyor. ", "Three students apply horizontal forces to a crate on the floor. ", "Drei Schüler üben waagerechte Kräfte auf eine Kiste am Boden aus. "],
    balon: ["Bir balona yukarı kaldırma kuvveti, aşağı ağırlık etki ediyor. ", "An upward buoyant force and a downward weight act on a balloon. ", "Auf einen Ballon wirken eine Auftriebskraft nach oben und das Gewicht nach unten. "],
    mavna: ["İki römorkör bir mavnayı çekiyor (üstten görünüm). ", "Two tugboats pull a barge (top view). ", "Zwei Schlepper ziehen einen Lastkahn (Draufsicht). "],
    halka: ["Masadaki bir halkayı iki ip yatay olarak çekiyor (üstten görünüm). ", "Two strings pull a ring horizontally on a table (top view). ", "Zwei Schnüre ziehen einen Ring auf dem Tisch waagerecht (Draufsicht). "],
    disk: ["Buz hokeyinde iki oyuncunun sopası diske aynı anda kuvvet uyguluyor (üstten görünüm). ", "In ice hockey two players' sticks push the puck at the same moment (top view). ", "Beim Eishockey stoßen zwei Schläger gleichzeitig gegen den Puck (Draufsicht). "],
    dugum: ["Bir düğüme bağlı üç ip yatay olarak çekiyor (üstten görünüm). ", "Three strings tied to a knot pull horizontally (top view). ", "Drei an einen Knoten gebundene Schnüre ziehen waagerecht (Draufsicht). "],
    dortip: ["Bir halkaya bağlı dört ip yatay olarak çekiyor (üstten görünüm). ", "Four strings tied to a ring pull horizontally (top view). ", "Vier an einen Ring gebundene Schnüre ziehen waagerecht (Draufsicht). "],
  };
  const BILQ = ["Bu kuvvetlerin bileşkesinin büyüklüğü kaç N'dur?", "What is the magnitude of the resultant of these forces, in N?", "Wie groß ist der Betrag der Resultierenden dieser Kräfte in N?"];
  QB.add({
    id: "fiz9-kuvvet-kareli-kuvvet-kolay", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "k9p2-kareli-kuvvet",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 aynı yönlü iki yatay kuvvet
        vars: { p: { values: [2, 3, 4] }, q: { values: [1, 2, 3] }, u: { values: [2, 5, 10] } },
        answer: "(p + q) * u",
        distractors: ["abs(p - q) * u", "p + q", "(p + q) * u / 2", "p * q * u"],
        figure: (v, f) => kareFig(f, [[v.p, 0], [v.q, 0]], { cap: KARE(f, v.u) }),
        text: TXT1(BILQ, CX.kopek),
        steps: X((w) => [
          w("İki kuvvet de sağa: {p} + {q} = {=p+q} kare.", "Both forces point right: {p} + {q} = {=p+q} squares.", "Beide Kräfte zeigen nach rechts: {p} + {q} = {=p+q} Kästchen."),
          w("R = {=p+q} · {u} = {=(p+q)*u} N.", "R = {=p+q} · {u} = {=(p+q)*u} N.", "R = {=p+q} · {u} = {=(p+q)*u} N.")]),
      },
      { // k2 zıt yönlü iki yatay kuvvet
        vars: { p: { values: [4, 5, 6] }, q: { values: [1, 2, 3] }, u: { values: [2, 5, 10] } },
        answer: "(p - q) * u",
        distractors: ["(p + q) * u", "p - q", "p * u", "(p - q) * u / 2"],
        figure: (v, f) => kareFig(f, [[v.p, 0], [-v.q, 0]], { cap: KARE(f, v.u) }),
        text: TXT1(BILQ, CX.halat),
        steps: X((w) => [
          w("Zıt yönlü kuvvetler çıkarılır: {p} − {q} = {=p-q} kare, sağa.", "Opposite forces subtract: {p} − {q} = {=p-q} squares, to the right.", "Entgegengesetzte Kräfte subtrahieren sich: {p} − {q} = {=p-q} Kästchen nach rechts."),
          w("R = {=p-q} · {u} = {=(p-q)*u} N.", "R = {=p-q} · {u} = {=(p-q)*u} N.", "R = {=p-q} · {u} = {=(p-q)*u} N.")]),
      },
      { // k3 üç yatay kuvvet
        vars: { p: { values: [3, 4] }, q: { values: [2, 3] }, r: { values: [1, 2, 4] }, u: { values: [2, 5, 10] } },
        answer: "(p + q - r) * u",
        distractors: ["(p + q + r) * u", "(p - q + r) * u", "p + q - r", "(p + q) * u"],
        figure: (v, f) => kareFig(f, [[v.p, 0], [-v.r, 0], [v.q, 0]], { cap: KARE(f, v.u) }),
        text: TXT1(BILQ, CX.sandik),
        steps: X((w) => [
          w("Sağa {p} + {q} = {=p+q} kare, sola {r} kare; bileşke {=p+q-r} kare sağa.", "Right {p} + {q} = {=p+q} squares, left {r}; resultant {=p+q-r} squares to the right.", "Nach rechts {p} + {q} = {=p+q}, nach links {r} Kästchen; Resultierende {=p+q-r} Kästchen nach rechts."),
          w("R = {=p+q-r} · {u} = {=(p+q-r)*u} N.", "R = {=p+q-r} · {u} = {=(p+q-r)*u} N.", "R = {=p+q-r} · {u} = {=(p+q-r)*u} N.")]),
      },
      { // k4 zıt yönlü iki düşey kuvvet
        vars: { p: { values: [5, 6, 7] }, q: { values: [2, 3, 4] }, u: { values: [2, 5, 10] } },
        answer: "(p - q) * u",
        distractors: ["(p + q) * u", "p - q", "q * u", "(p - q) * u * 2"],
        figure: (v, f) => kareFig(f, [[0, v.p], [0, -v.q]], { cap: KARE(f, v.u) }),
        text: TXT1(BILQ, CX.balon),
        steps: X((w) => [
          w("Yukarı {p}, aşağı {q} kare: bileşke {=p-q} kare yukarı.", "Up {p}, down {q} squares: resultant {=p-q} squares up.", "Nach oben {p}, nach unten {q} Kästchen: Resultierende {=p-q} Kästchen nach oben."),
          w("R = {=p-q} · {u} = {=(p-q)*u} N.", "R = {=p-q} · {u} = {=(p-q)*u} N.", "R = {=p-q} · {u} = {=(p-q)*u} N.")]),
      },
      { // k5 tek eğik kuvvetin büyüklüğü
        vars: { t: T4, u: { values: [2, 5, 10] }, dx: "pick(t, 3, 4, 6, 8)", dy: "pick(t, 4, 3, 8, 6)" },
        answer: "sqrt(dx * dx + dy * dy) * u",
        distractors: ["(dx + dy) * u", "sqrt(dx * dx + dy * dy)", "abs(dx - dy) * u", "dx * dy * u"],
        figure: (v, f) => kareFig(f, [[v.dx, v.dy]], { cap: KARE(f, v.u) }),
        text: X((w) => w("Kareli kâğıda çizilen bir kuvvet vektörü şekilde gösterilmiştir (1 kare = {u} N). Bu kuvvetin büyüklüğü kaç N'dur?",
          "A force vector drawn on squared paper is shown in the figure (1 square = {u} N). What is the magnitude of this force, in N?",
          "Die Abbildung zeigt einen auf Karopapier gezeichneten Kraftvektor (1 Kästchen = {u} N). Wie groß ist der Betrag dieser Kraft in N?")),
        steps: X((w) => [
          w("Vektör {dx} kare yatay, {dy} kare düşey ilerliyor.", "The vector runs {dx} squares across and {dy} squares up.", "Der Vektor reicht {dx} Kästchen waagerecht und {dy} senkrecht."),
          w("Boyu √({dx}² + {dy}²) = {=sqrt(dx*dx+dy*dy)} kare → {=sqrt(dx*dx+dy*dy)*u} N.", "Length √({dx}² + {dy}²) = {=sqrt(dx*dx+dy*dy)} squares → {=sqrt(dx*dx+dy*dy)*u} N.", "Länge √({dx}² + {dy}²) = {=sqrt(dx*dx+dy*dy)} Kästchen → {=sqrt(dx*dx+dy*dy)*u} N.")]),
      },
    ],
  });

  // ---------- (9 | kuvvet | orta): eğik kuvvetlerin bileşkesi ----------
  const KO1 = kfg([[[3, 0], [0, 4]], [[4, 0], [0, 3]], [[6, 0], [0, 8]], [[8, 0], [0, 6]]], [1, 1]);
  const KO2 = kfg([[[2, 0], [1, 4]], [[1, 0], [3, 3]], [[3, 0], [3, 8]], [[2, 0], [6, 6]]], [1, 1]);
  const KO3 = kfg([[[1, 2], [2, 2]], [[3, 1], [1, 2]], [[2, 3], [4, 5]], [[5, 2], [3, 4]]], [1, 1]);
  const KO4 = kfg([[[2, 1], [2, 2], [-1, 1]], [[1, 1], [2, -1], [1, 3]], [[2, 2], [2, 3], [2, 3]], [[3, 1], [3, 2], [2, 3]]], [1, 1, 1]);
  const KO5 = kfg([[[2, 3], [1, 1]], [[1, 2], [3, 1]], [[3, 3], [3, 5]], [[4, 2], [4, 4]]], [1, 1]);
  const KD = (c) => [`(${c.RX} + ${c.RY}) * u`, `${c.M}`, `abs(${c.RX} - ${c.RY}) * u`, `${c.M} * u / 2`];
  const kvars = { t: T4, u: { values: [2, 5, 10] } };
  QB.add({
    id: "fiz9-kuvvet-kareli-kuvvet-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k9p2-kareli-kuvvet",
    unit: "N", decimals: 0,
    scenarios: [
      { vars: kvars, answer: `${KO1.M} * u`, distractors: KD(KO1), figure: (v, f) => kareFig(f, kv(KO1, v), { cap: KARE(f, v.u) }), text: TXT1(BILQ, CX.mavna), steps: KSTEP(KO1) },
      { vars: kvars, answer: `${KO2.M} * u`, distractors: KD(KO2), figure: (v, f) => kareFig(f, kv(KO2, v), { cap: KARE(f, v.u) }), text: TXT1(BILQ, CX.halka), steps: KSTEP(KO2) },
      { vars: kvars, answer: `${KO3.M} * u`, distractors: KD(KO3), figure: (v, f) => kareFig(f, kv(KO3, v), { cap: KARE(f, v.u) }), text: TXT1(BILQ, CX.disk), steps: KSTEP(KO3) },
      { vars: kvars, answer: `${KO4.M} * u`, distractors: KD(KO4), figure: (v, f) => kareFig(f, kv(KO4, v), { cap: KARE(f, v.u) }), text: TXT1(BILQ, CX.dugum), steps: KSTEP(KO4) },
      { // k5 dengeleyici kuvvet
        vars: kvars, answer: `${KO5.M} * u`, distractors: KD(KO5),
        figure: (v, f) => kareFig(f, kv(KO5, v), { cap: KARE(f, v.u) }),
        text: TXT1(["Bu iki kuvvetin etkisindeki cismin dengede kalması için cisme uygulanması gereken üçüncü kuvvetin büyüklüğü kaç N'dur?", "What must be the magnitude, in N, of a third force applied to the body so that it stays at rest under these two forces?", "Wie groß muss eine dritte Kraft in N sein, damit der Körper unter diesen beiden Kräften in Ruhe bleibt?"]),
        steps: X((w) => [
          w(`İki kuvvetin bileşkesi: yatay {=${KO5.RX}}, düşey {=${KO5.RY}} kare → {=${KO5.M}} kare = {=${KO5.M}*u} N.`, `Resultant of the two forces: {=${KO5.RX}} squares across, {=${KO5.RY}} up → {=${KO5.M}} squares = {=${KO5.M}*u} N.`, `Resultierende der beiden Kräfte: {=${KO5.RX}} Kästchen waagerecht, {=${KO5.RY}} senkrecht → {=${KO5.M}} Kästchen = {=${KO5.M}*u} N.`),
          w(`Denge için üçüncü kuvvet bu bileşkeye eşit büyüklükte, zıt yönde: {=${KO5.M}*u} N.`, `For balance the third force has the same size, opposite direction: {=${KO5.M}*u} N.`, `Für Gleichgewicht ist die dritte Kraft gleich groß, entgegengesetzt: {=${KO5.M}*u} N.`)]),
      },
    ],
  });

  // ---------- (9 | kuvvet | zor): katsayılı toplamlar, ölçeği bulma ----------
  const KZ1 = kfg([[[2, 1], [-1, 2], [3, 2], [-1, -1]], [[3, 2], [2, -1], [-2, 1], [1, 1]], [[2, 3], [3, 2], [-1, 1], [2, 2]], [[4, 1], [3, 2], [-1, 2], [2, 1]]], [1, 1, 1, 1]);
  const KZ2 = kfg([[[1, 3], [2, 1]], [[3, 1], [1, 2]], [[2, 5], [4, 3]], [[3, 2], [5, 4]]], [1, 1]);
  const KZ3 = kfg([[[1, 0], [1, 2]], [[2, 1], [1, 1]], [[2, 2], [2, 3]], [[4, 2], [2, 2]]], [1, 2]);
  const KZ4 = kfg([[[4, 5], [1, 1]], [[5, 2], [1, -1]], [[5, 6], [-1, -2]], [[9, 7], [1, 1]]], [1, -1]);
  const KZ5 = kfg([[[2, 3], [3, 3], [2, 2]], [[3, 1], [2, 3], [1, 1]], [[3, 4], [4, 5], [1, 1]], [[5, 2], [4, 5], [1, 1]]], [1, 1, -1]);
  const zsoru = (tr, en, de, c) => TXT1([tr, en, de], c);
  QB.add({
    id: "fiz9-kuvvet-kareli-kuvvet-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k9p2-kareli-kuvvet",
    unit: "N", decimals: 0,
    scenarios: [
      { vars: kvars, answer: `${KZ1.M} * u`, distractors: KD(KZ1), figure: (v, f) => kareFig(f, kv(KZ1, v), { cap: KARE(f, v.u) }), text: zsoru("Bu dört kuvvetin bileşkesinin büyüklüğü kaç N'dur?", "What is the magnitude of the resultant of these four forces, in N?", "Wie groß ist der Betrag der Resultierenden dieser vier Kräfte in N?", CX.dortip), steps: KSTEP(KZ1) },
      { // k2 ölçek bilinmiyor
        vars: { t: T4, u: { values: [2, 4, 5] }, R: `${KZ2.M} * u` }, answer: "u",
        distractors: [`R / (${KZ2.RX} + ${KZ2.RY})`, `R / ${KZ2.M} * 2`, "R", `R / ${KZ2.RX}`],
        figure: (v, f) => kareFig(f, kv(KZ2, v), { cap: FC(f, "bileşke = " + N(f, v.R), "resultant = " + N(f, v.R), "Resultierende = " + N(f, v.R)) }),
        text: X((w) => w("Kareli kâğıda çizilen iki kuvvetin bileşkesinin büyüklüğü {R} N'dur. Bir karenin kenarı kaç N'luk kuvveti gösterir?",
          "The resultant of the two forces drawn on squared paper has a magnitude of {R} N. How many newtons does one square represent?",
          "Die Resultierende der beiden auf Karopapier gezeichneten Kräfte hat den Betrag {R} N. Wie viel Newton stellt ein Kästchen dar?")),
        steps: X((w) => [
          w(`Bileşke: yatay {=${KZ2.RX}}, düşey {=${KZ2.RY}} kare → {=${KZ2.M}} kare.`, `Resultant: {=${KZ2.RX}} squares across, {=${KZ2.RY}} up → {=${KZ2.M}} squares.`, `Resultierende: {=${KZ2.RX}} Kästchen waagerecht, {=${KZ2.RY}} senkrecht → {=${KZ2.M}} Kästchen.`),
          w(`1 kare = {R} / {=${KZ2.M}} = {u} N.`, `1 square = {R} / {=${KZ2.M}} = {u} N.`, `1 Kästchen = {R} / {=${KZ2.M}} = {u} N.`)]),
      },
      { vars: kvars, answer: `${KZ3.M} * u`, distractors: [...KD(KZ3).slice(0, 3), `${kfg(KZ3.cfgs, [1, 1]).M} * u`], figure: (v, f) => kareFig(f, kv(KZ3, v), { cap: KARE(f, v.u) }), text: zsoru("F₁ + 2F₂ kuvvetinin büyüklüğü kaç N'dur?", "What is the magnitude of the force F₁ + 2F₂, in N?", "Wie groß ist der Betrag der Kraft F₁ + 2F₂ in N?"), steps: KSTEP(KZ3) },
      { vars: kvars, answer: `${KZ4.M} * u`, distractors: KD(KZ4), figure: (v, f) => kareFig(f, kv(KZ4, v), { cap: KARE(f, v.u) }), text: zsoru("F₂ kuvvetinin yönü ters çevrilirse iki kuvvetin bileşkesi kaç N olur?", "If the direction of F₂ is reversed, what is the resultant of the two forces, in N?", "Wenn die Richtung von F₂ umgekehrt wird, wie groß ist dann die Resultierende der beiden Kräfte in N?"), steps: KSTEP(KZ4) },
      { vars: kvars, answer: `${KZ5.M} * u`, distractors: KD(KZ5), figure: (v, f) => kareFig(f, kv(KZ5, v), { cap: KARE(f, v.u) }), text: zsoru("F₃ kuvveti ters çevrilirse üç kuvvetin bileşkesi kaç N olur?", "If F₃ is reversed, what is the resultant of the three forces, in N?", "Wenn F₃ umgekehrt wird, wie groß ist dann die Resultierende der drei Kräfte in N?"), steps: KSTEP(KZ5) },
    ],
  });

  // =====================================================================================
  // İki kuvvet ve aradaki açı. o: {F1, F2, aci (metin), sag: [satırlar], aciDer (çizim açısı, derece)}
  const ikiFig = (f, o) => {
    const s = f.svg(300, 200), ox = 60, oy = 150, d = o.aciDer ?? 55, L2 = 110;
    const x2 = ox + L2 * Math.cos(d * Math.PI / 180), y2 = oy - L2 * Math.sin(d * Math.PI / 180);
    s.add(f.dot(ox, oy), f.arrow(ox, oy, ox + 130, oy, "acc", 8), f.text(ox + 110, oy + 18, o.F1, { cls: "b", halo: true }));
    s.add(f.arrow(ox, oy, x2, y2, "acc", 8), f.text(x2 - 6, y2 - 12, o.F2, { a: "end", cls: "b", halo: true }));
    const r = 34, ax = ox + r * Math.cos(d * Math.PI / 180), ay = oy - r * Math.sin(d * Math.PI / 180);
    s.add(f.path(`M${ox + r} ${oy} A${r} ${r} 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`, "thin"), f.text(ox + r + 10, oy - 16, o.aci || "θ", { a: "start", halo: true }));
    (o.sag || []).forEach((t, i) => s.add(f.text(292, 26 + i * 22, t, { a: "end", cls: "b", halo: true })));
    return s;
  };
  // Eşit kuvvetler: n ok, açılar dereceyle. o: {acilar: [..], et (etiket), aciEt, cap, kesik (kesilen okun sırası)}
  const esitFig = (f, o) => {
    const s = f.svg(300, 220), ox = 150, oy = 115, L = 84;
    s.add(f.dot(ox, oy));
    o.acilar.forEach((a, i) => {
      const x = ox + L * Math.cos(a * Math.PI / 180), y = oy - L * Math.sin(a * Math.PI / 180);
      if (o.kesik === i) s.add(f.dashed(ox, oy, x, y), f.text(x, y - 10, "✕", { cls: "b", halo: true }));
      else s.add(f.arrow(ox, oy, x, y, "acc", 8), f.text(x + (12 + 3.6 * o.et.length * Math.abs(Math.cos(a * Math.PI / 180))) * Math.cos(a * Math.PI / 180), y - 14 * Math.sin(a * Math.PI / 180), o.et, { cls: "b", halo: true }));
    });
    if (o.aciEt) { const b = (o.acilar[0] + o.acilar[1]) * Math.PI / 360; s.add(f.text(ox + 36 * Math.cos(b), oy - 30 * Math.sin(b), o.aciEt, { cls: "mut", halo: true })); } // ilk iki kuvvetin açıortayında
    if (o.alt) s.add(f.arrow(ox, oy, ox, oy + 90, "", 8), f.text(ox + 8, oy + 80, o.alt, { a: "start", cls: "b", halo: true }));
    if (o.cap) s.add(f.text(8, 212, o.cap, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  const RMX = (f, v) => FC(f, "R en büyük = " + N(f, v), "R max = " + N(f, v), "R max = " + N(f, v));
  const RMN = (f, v) => FC(f, "R en küçük = " + N(f, v), "R min = " + N(f, v), "R min = " + N(f, v));
  const RDK = (f, v) => FC(f, "R (dik) = " + N(f, v), "R (90°) = " + N(f, v), "R (90°) = " + N(f, v));

  // ---------- Aile "k9p2-bileske-aralik" (9 | kuvvet | orta): en büyük ve en küçük bileşke ----------
  const ab2 = { a: { values: [40, 50, 60, 75] }, b: { values: [10, 15, 20, 30] } };
  QB.add({
    id: "fiz9-kuvvet-bileske-aralik-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k9p2-bileske-aralik",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 büyük kuvvet
        vars: ab2, answer: "a",
        distractors: ["b", "a + b", "(a + b) / 2", "a - b"],
        figure: (v, f) => ikiFig(f, { F1: "F₁ = ?", F2: "F₂", sag: [RMX(f, v.a + v.b), RMN(f, v.a - v.b)] }),
        text: X((w) => w("Bir kutuya iki iple yatay kuvvet uygulanıyor; ipler arasındaki açı istenildiği gibi değiştirilebiliyor. İki kuvvetin bileşkesi en çok {=a+b} N, en az {=a-b} N olabiliyor. Büyük olan kuvvet kaç N'dur?",
          "Two ropes pull a box horizontally and the angle between them can be changed at will. The resultant of the two forces can be at most {=a+b} N and at least {=a-b} N. What is the larger force, in N?",
          "Zwei Seile ziehen waagerecht an einer Kiste; der Winkel zwischen ihnen ist beliebig einstellbar. Die Resultierende ist höchstens {=a+b} N und mindestens {=a-b} N. Wie groß ist die größere Kraft in N?")),
        steps: X((w) => [
          w("En büyük bileşke aynı yönde: F₁ + F₂ = {=a+b}; en küçük zıt yönde: F₁ − F₂ = {=a-b}.", "Largest resultant in the same direction: F₁ + F₂ = {=a+b}; smallest in opposite directions: F₁ − F₂ = {=a-b}.", "Größte Resultierende bei gleicher Richtung: F₁ + F₂ = {=a+b}; kleinste bei entgegengesetzter: F₁ − F₂ = {=a-b}."),
          w("Toplayınca 2F₁ = {=2*a} → F₁ = {a} N.", "Adding: 2F₁ = {=2*a} → F₁ = {a} N.", "Addieren: 2F₁ = {=2*a} → F₁ = {a} N.")]),
      },
      { // k2 küçük kuvvet
        vars: ab2, answer: "b",
        distractors: ["a", "a - b", "(a - b) / 2", "a + b"],
        figure: (v, f) => ikiFig(f, { F1: "F₁", F2: "F₂ = ?", sag: [RMX(f, v.a + v.b), RMN(f, v.a - v.b)] }),
        text: X((w) => w("İki römorkör bir gemiyi farklı açılarla çekebiliyor. Römorkörlerin kuvvetlerinin bileşkesi en çok {=a+b} kN, en az {=a-b} kN olabiliyor. Küçük olan kuvvet kaç kN'dur?",
          "Two tugboats can pull a ship at different angles. The resultant of their forces can be at most {=a+b} kN and at least {=a-b} kN. What is the smaller force, in kN?",
          "Zwei Schlepper können ein Schiff unter verschiedenen Winkeln ziehen. Die Resultierende ihrer Kräfte ist höchstens {=a+b} kN und mindestens {=a-b} kN. Wie groß ist die kleinere Kraft in kN?")),
        unit: "kN",
        steps: X((w) => [
          w("F₁ + F₂ = {=a+b}, F₁ − F₂ = {=a-b}.", "F₁ + F₂ = {=a+b}, F₁ − F₂ = {=a-b}.", "F₁ + F₂ = {=a+b}, F₁ − F₂ = {=a-b}."),
          w("Çıkarınca 2F₂ = {=2*b} → F₂ = {b} kN.", "Subtracting: 2F₂ = {=2*b} → F₂ = {b} kN.", "Subtrahieren: 2F₂ = {=2*b} → F₂ = {b} kN.")]),
      },
      { // k3 F1 ve en büyükten en küçük
        vars: ab2, answer: "a - b",
        distractors: ["a + b", "b", "a", "2 * b"],
        figure: (v, f) => ikiFig(f, { F1: "F₁ = " + N(f, v.a), F2: "F₂", sag: [RMX(f, v.a + v.b), FC(f, "R en küçük = ?", "R min = ?", "R min = ?")] }),
        text: X((w) => w("İki köpek bir kızağı farklı yönlerde çekebiliyor. Birinci köpeğin kuvveti {a} N ve ikinci köpeğin kuvveti ondan küçük. Kuvvetlerin bileşkesi en çok {=a+b} N olabildiğine göre en az kaç N olabilir?",
          "Two dogs can pull a sled in different directions. The first dog pulls with {a} N and the second with a smaller force. If the resultant can be at most {=a+b} N, what is the smallest it can be, in N?",
          "Zwei Hunde können einen Schlitten in verschiedene Richtungen ziehen. Der erste zieht mit {a} N, der zweite mit einer kleineren Kraft. Wenn die Resultierende höchstens {=a+b} N beträgt, welchen kleinsten Wert kann sie annehmen, in N?")),
        steps: X((w) => [
          w("F₂ = {=a+b} − {a} = {b} N.", "F₂ = {=a+b} − {a} = {b} N.", "F₂ = {=a+b} − {a} = {b} N."),
          w("En küçük bileşke zıt yönde: {a} − {b} = {=a-b} N.", "Smallest resultant in opposite directions: {a} − {b} = {=a-b} N.", "Kleinste Resultierende bei entgegengesetzter Richtung: {a} − {b} = {=a-b} N.")]),
      },
      { // k4 tam sayı bileşke değerleri
        vars: { a: { values: [12, 15, 20, 25] }, b: { values: [3, 4, 5, 7] } },
        answer: "2 * b + 1", unit: { tr: "değer", en: "values", de: "Werte" },
        distractors: ["2 * b", "a + b", "2 * b - 1", "b + 1"],
        figure: (v, f) => ikiFig(f, { F1: "F₁ = " + N(f, v.a), F2: "F₂ = " + N(f, v.b) }),
        text: X((w) => w("Bir cisme büyüklükleri {a} N ve {b} N olan iki kuvvet etki ediyor; kuvvetler arasındaki açı istenildiği gibi değiştirilebiliyor. Bileşke kuvvetin büyüklüğü N cinsinden tam sayı olarak kaç farklı değer alabilir?",
          "Two forces of {a} N and {b} N act on a body, and the angle between them can be set at will. How many different whole-number values, in N, can the magnitude of the resultant take?",
          "Auf einen Körper wirken zwei Kräfte von {a} N und {b} N; der Winkel zwischen ihnen ist beliebig. Wie viele verschiedene ganzzahlige Werte in N kann der Betrag der Resultierenden annehmen?")),
        steps: X((w) => [
          w("Bileşke {a} − {b} = {=a-b} N ile {a} + {b} = {=a+b} N arasında her değeri alır.", "The resultant takes every value from {a} − {b} = {=a-b} N to {a} + {b} = {=a+b} N.", "Die Resultierende nimmt jeden Wert von {a} − {b} = {=a-b} N bis {a} + {b} = {=a+b} N an."),
          w("Tam sayılar: {=a+b} − {=a-b} + 1 = {=2*b+1} değer.", "Whole numbers: {=a+b} − {=a-b} + 1 = {=2*b+1} values.", "Ganze Zahlen: {=a+b} − {=a-b} + 1 = {=2*b+1} Werte.")]),
      },
      { // k5 küçük kuvvet ve en küçük bileşkeden en büyük
        vars: { a: { values: [15, 20, 25] }, m: { values: [5, 10, 15] } },
        answer: "2 * a + m",
        distractors: ["a + m", "2 * a - m", "a + 2 * m", "2 * (a + m)"],
        figure: (v, f) => ikiFig(f, { F1: "F₁ = " + N(f, v.a), F2: "F₂ > F₁", sag: [RMN(f, v.m), FC(f, "R en büyük = ?", "R max = ?", "R max = ?")] }),
        text: X((w) => w("İki işçi bir sandığı farklı açılarda itebiliyor. Birinci işçinin kuvveti {a} N, ikincininki bundan büyük. Kuvvetlerin bileşkesi en az {m} N olabildiğine göre en çok kaç N olabilir?",
          "Two workers can push a crate at different angles. The first worker pushes with {a} N and the second with a larger force. If the resultant can be as small as {m} N, what is the largest it can be, in N?",
          "Zwei Arbeiter können eine Kiste unter verschiedenen Winkeln schieben. Der erste schiebt mit {a} N, der zweite mit einer größeren Kraft. Wenn die Resultierende mindestens {m} N beträgt, wie groß kann sie höchstens werden, in N?")),
        steps: X((w) => [
          w("F₂ − {a} = {m} → F₂ = {=a+m} N.", "F₂ − {a} = {m} → F₂ = {=a+m} N.", "F₂ − {a} = {m} → F₂ = {=a+m} N."),
          w("En büyük bileşke: {a} + {=a+m} = {=2*a+m} N.", "Largest resultant: {a} + {=a+m} = {=2*a+m} N.", "Größte Resultierende: {a} + {=a+m} = {=2*a+m} N.")]),
      },
    ],
  });

  // ---------- (9 | kuvvet | zor): en büyük / en küçük / dik bileşke arasında geçiş ----------
  // Üçlüler (a > b): (4,3,5), (12,5,13), (15,8,17), (24,7,25)
  const UCZ = (kv) => ({ t: { values: [1, 2, 3, 4] }, k: { values: kv }, a: "pick(t, 4, 12, 15, 24) * k", b: "pick(t, 3, 5, 8, 7) * k", c: "pick(t, 5, 13, 17, 25) * k" });
  QB.add({
    id: "fiz9-kuvvet-bileske-aralik-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k9p2-bileske-aralik",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 en büyük ve en küçükten dik bileşke
        vars: UCZ([1, 2, 4]), answer: "c",
        distractors: ["a + b", "(a + b + a - b) / 2", "sqrt((a + b) * (a - b))", "(a + b) / 2 + (a - b) / 2"],
        figure: (v, f) => ikiFig(f, { F1: "F₁", F2: "F₂", aci: "90°", aciDer: 90, sag: [RMX(f, v.a + v.b), RMN(f, v.a - v.b), FC(f, "R (dik) = ?", "R (90°) = ?", "R (90°) = ?")] }),
        text: X((w) => w("İki kuvvetin bileşkesi, aralarındaki açıya göre en çok {=a+b} N, en az {=a-b} N olabiliyor. Kuvvetler birbirine dik uygulanırsa bileşke kaç N olur?",
          "Depending on the angle between them, the resultant of two forces can be at most {=a+b} N and at least {=a-b} N. If the forces act at right angles, what is the resultant, in N?",
          "Je nach Winkel ist die Resultierende zweier Kräfte höchstens {=a+b} N und mindestens {=a-b} N. Wie groß ist die Resultierende in N, wenn die Kräfte senkrecht zueinander wirken?")),
        steps: X((w) => [
          w("F₁ + F₂ = {=a+b}, F₁ − F₂ = {=a-b} → F₁ = {a} N, F₂ = {b} N.", "F₁ + F₂ = {=a+b}, F₁ − F₂ = {=a-b} → F₁ = {a} N, F₂ = {b} N.", "F₁ + F₂ = {=a+b}, F₁ − F₂ = {=a-b} → F₁ = {a} N, F₂ = {b} N."),
          w("Dik bileşke: √({a}² + {b}²) = {c} N.", "Perpendicular resultant: √({a}² + {b}²) = {c} N.", "Senkrechte Resultierende: √({a}² + {b}²) = {c} N.")]),
      },
      { // k2 en büyük ve dik bileşkeden en küçük
        vars: UCZ([1, 2, 3]), answer: "a - b",
        distractors: ["c - b", "2 * c - (a + b)", "a + b - c", "b"],
        figure: (v, f) => ikiFig(f, { F1: "F₁", F2: "F₂", aci: "θ", sag: [RMX(f, v.a + v.b), RDK(f, v.c), FC(f, "R en küçük = ?", "R min = ?", "R min = ?")] }),
        text: X((w) => w("Bir halkaya iki ip bağlı. İpler aynı yönde çekildiğinde bileşke {=a+b} N, birbirine dik çekildiğinde {c} N oluyor. İpler zıt yönlerde çekilirse bileşke kaç N olur?",
          "Two strings are tied to a ring. Pulled in the same direction their resultant is {=a+b} N; pulled at right angles it is {c} N. If they are pulled in opposite directions, what is the resultant, in N?",
          "Zwei Schnüre sind an einen Ring gebunden. In gleicher Richtung gezogen ist die Resultierende {=a+b} N, senkrecht zueinander {c} N. Wie groß ist sie in N, wenn in entgegengesetzte Richtungen gezogen wird?")),
        steps: X((w) => [
          w("F₁ + F₂ = {=a+b} ve F₁² + F₂² = {=c*c}. Bu iki koşulu sağlayan değerler F₁ = {a} N, F₂ = {b} N.", "F₁ + F₂ = {=a+b} and F₁² + F₂² = {=c*c}. The values that satisfy both are F₁ = {a} N, F₂ = {b} N.", "F₁ + F₂ = {=a+b} und F₁² + F₂² = {=c*c}. Beide Bedingungen erfüllen F₁ = {a} N, F₂ = {b} N."),
          w("Zıt yönde: {a} − {b} = {=a-b} N.", "Opposite directions: {a} − {b} = {=a-b} N.", "Entgegengesetzt: {a} − {b} = {=a-b} N.")]),
      },
      { // k3 en küçük ve dik bileşkeden en büyük
        vars: UCZ([1, 2, 3]), answer: "a + b",
        distractors: ["c + (a - b)", "2 * c", "c", "2 * c - (a - b)"],
        figure: (v, f) => ikiFig(f, { F1: "F₁", F2: "F₂", aci: "θ", sag: [RMN(f, v.a - v.b), RDK(f, v.c), FC(f, "R en büyük = ?", "R max = ?", "R max = ?")] }),
        text: X((w) => w("İki çekici bir aracı halatlarla çekiyor. Halatlar zıt yönlerde gerildiğinde bileşke {=a-b} kN, birbirine dik gerildiğinde {c} kN oluyor. Halatlar aynı yönde gerilirse bileşke kaç kN olur?",
          "Two tow trucks pull a vehicle with cables. With the cables in opposite directions the resultant is {=a-b} kN; at right angles it is {c} kN. If the cables pull in the same direction, what is the resultant, in kN?",
          "Zwei Abschleppwagen ziehen ein Fahrzeug an Seilen. In entgegengesetzte Richtungen gespannt ist die Resultierende {=a-b} kN, senkrecht zueinander {c} kN. Wie groß ist sie in kN, wenn beide in dieselbe Richtung ziehen?")),
        unit: "kN",
        steps: X((w) => [
          w("F₁ − F₂ = {=a-b} ve F₁² + F₂² = {=c*c} → F₁ = {a}, F₂ = {b} kN.", "F₁ − F₂ = {=a-b} and F₁² + F₂² = {=c*c} → F₁ = {a}, F₂ = {b} kN.", "F₁ − F₂ = {=a-b} und F₁² + F₂² = {=c*c} → F₁ = {a}, F₂ = {b} kN."),
          w("Aynı yönde: {a} + {b} = {=a+b} kN.", "Same direction: {a} + {b} = {=a+b} kN.", "Gleiche Richtung: {a} + {b} = {=a+b} kN.")]),
      },
      { // k4 küçük kuvvet ve dik bileşkeden en büyük
        vars: UCZ([2, 3, 5]), answer: "a + b",
        distractors: ["c + b", "c", "sqrt(c * c - b * b)", "2 * c - b"],
        figure: (v, f) => ikiFig(f, { F1: "F₁", F2: "F₂ = " + N(f, v.b), aci: "θ", sag: [RDK(f, v.c), FC(f, "R en büyük = ?", "R max = ?", "R max = ?")] }),
        text: X((w) => w("Bir cisme iki kuvvet etki ediyor; küçük olanın büyüklüğü {b} N. Kuvvetler birbirine dikken bileşke {c} N'dur. Aradaki açı değiştirilirse bileşke en çok kaç N olabilir?",
          "Two forces act on a body; the smaller one is {b} N. When the forces are at right angles the resultant is {c} N. If the angle between them is changed, what is the largest the resultant can be, in N?",
          "Auf einen Körper wirken zwei Kräfte; die kleinere beträgt {b} N. Stehen sie senkrecht zueinander, ist die Resultierende {c} N. Wie groß kann die Resultierende höchstens werden, wenn der Winkel verändert wird, in N?")),
        steps: X((w) => [
          w("Büyük kuvvet: √({c}² − {b}²) = {a} N.", "Larger force: √({c}² − {b}²) = {a} N.", "Größere Kraft: √({c}² − {b}²) = {a} N."),
          w("En büyük bileşke: {a} + {b} = {=a+b} N.", "Largest resultant: {a} + {b} = {=a+b} N.", "Größte Resultierende: {a} + {b} = {=a+b} N.")]),
      },
      { // k5 büyük kuvvet ve dik bileşkeden en küçük
        vars: UCZ([2, 3, 5]), answer: "a - b",
        distractors: ["c - a", "a", "sqrt(c * c - a * a)", "c - b"],
        figure: (v, f) => ikiFig(f, { F1: "F₁ = " + N(f, v.a), F2: "F₂", aci: "θ", sag: [RDK(f, v.c), FC(f, "R en küçük = ?", "R min = ?", "R min = ?")] }),
        text: X((w) => w("Bir cisme iki kuvvet etki ediyor; büyük olanın büyüklüğü {a} N. Kuvvetler birbirine dikken bileşke {c} N'dur. Aradaki açı değiştirilirse bileşke en az kaç N olabilir?",
          "Two forces act on a body; the larger one is {a} N. When the forces are at right angles the resultant is {c} N. If the angle between them is changed, what is the smallest the resultant can be, in N?",
          "Auf einen Körper wirken zwei Kräfte; die größere beträgt {a} N. Stehen sie senkrecht zueinander, ist die Resultierende {c} N. Welchen kleinsten Wert kann die Resultierende annehmen, wenn der Winkel verändert wird, in N?")),
        steps: X((w) => [
          w("Küçük kuvvet: √({c}² − {a}²) = {b} N.", "Smaller force: √({c}² − {a}²) = {b} N.", "Kleinere Kraft: √({c}² − {a}²) = {b} N."),
          w("En küçük bileşke: {a} − {b} = {=a-b} N.", "Smallest resultant: {a} − {b} = {=a-b} N.", "Kleinste Resultierende: {a} − {b} = {=a-b} N.")]),
      },
    ],
  });

  // ---------- Aile "k9p2-esit-kuvvet-aci" (9 | kuvvet | orta): eşit kuvvetler 120° ----------
  QB.add({
    id: "fiz9-kuvvet-esit-kuvvet-aci-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "k9p2-esit-kuvvet-aci",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 120° iki iple asılı lamba
        vars: { T: { values: [40, 60, 80, 120] } },
        answer: "T / 10", unit: "kg", decimals: 1,
        distractors: ["T / 5", "T * 2 / 10", "T * sqrt(3) / 10", "T / 20"],
        figure: (v, f) => esitFig(f, { acilar: [30, 150], et: "T = " + N(f, v.T), aciEt: "120°", alt: "G" }),
        text: sonEk(X((w) => w("Bir avize, aralarındaki açı 120° olan eşit uzunlukta iki iple tavana asılmış ve dengede. İplerin her birindeki gerilme kuvveti {T} N'dur. Avizenin kütlesi kaç kg'dır?",
          "A chandelier hangs at rest from the ceiling on two ropes of equal length with 120° between them. The tension in each rope is {T} N. What is the mass of the chandelier, in kg?",
          "Ein Kronleuchter hängt an zwei gleich langen Seilen, die 120° einschließen, in Ruhe an der Decke. Die Kraft in jedem Seil beträgt {T} N. Welche Masse hat der Kronleuchter in kg?")), G10),
        steps: X((w) => [
          w("Aralarında 120° bulunan eşit iki kuvvetin bileşkesi kuvvetlerden birine eşittir: R = {T} N.", "Two equal forces with 120° between them have a resultant equal to one of them: R = {T} N.", "Zwei gleich große Kräfte mit 120° dazwischen haben eine Resultierende gleich einer der Kräfte: R = {T} N."),
          w("Bu bileşke ağırlığı dengeler: G = {T} N → m = {=T/10} kg.", "This resultant balances the weight: G = {T} N → m = {=T/10} kg.", "Diese Resultierende gleicht das Gewicht aus: G = {T} N → m = {=T/10} kg.")]),
      },
      { // k2 üç eşit kuvvet + dördüncü kuvvet
        vars: { F: { values: [20, 30, 40] }, G: { values: [10, 15, 25] } },
        answer: "G",
        distractors: ["3 * F + G", "F + G", "3 * F - G", "abs(F - G)"],
        figure: (v, f) => esitFig(f, { acilar: [90, 210, 330], et: N(f, v.F), aciEt: "120°", alt: N(f, v.G), cap: FC(f, "üstten görünüm", "top view", "Draufsicht") }),
        text: X((w) => w("Yatay bir masadaki halkaya, aralarındaki açılar 120° olan üç ip bağlı ve her biri {F} N'luk kuvvetle çekiyor. Halkaya ayrıca yatay {G} N'luk dördüncü bir kuvvet uygulanıyor. Halkaya etki eden bileşke kuvvet kaç N'dur?",
          "Three strings 120° apart are tied to a ring on a horizontal table, each pulling with {F} N. A fourth horizontal force of {G} N also acts on the ring. What is the resultant force on the ring, in N?",
          "An einem Ring auf einem waagerechten Tisch ziehen drei Schnüre im Abstand von 120° mit je {F} N. Zusätzlich wirkt eine vierte waagerechte Kraft von {G} N. Wie groß ist die resultierende Kraft auf den Ring in N?")),
        steps: X((w) => [
          w("Aralarında 120° olan üç eşit kuvvetin bileşkesi sıfırdır (ikisinin bileşkesi {F} N, üçüncüye zıt yöndedir).", "Three equal forces 120° apart have zero resultant (two of them give {F} N, opposite to the third).", "Drei gleiche Kräfte im Abstand von 120° haben die Resultierende null (zwei ergeben {F} N, entgegengesetzt zur dritten)."),
          w("Geriye yalnız {G} N kalır: R = {G} N.", "Only {G} N is left: R = {G} N.", "Übrig bleibt nur {G} N: R = {G} N.")]),
      },
      { // k3 120° iki eşit kuvvetin bileşkesi
        vars: { F: { values: [30, 45, 60, 75] } },
        answer: "F",
        distractors: ["2 * F", "F / 2", "F * sqrt(3)", "0"],
        figure: (v, f) => esitFig(f, { acilar: [0, 120], et: N(f, v.F), aciEt: "120°", cap: FC(f, "iki iple çekilen kızak, üstten", "sled pulled by two ropes, top view", "Schlitten an zwei Seilen, Draufsicht") }),
        text: X((w) => w("Bir kızak, aralarındaki açı 120° olan iki iple çekiliyor; iplerin her birindeki kuvvet {F} N'dur. İplerin kızağa uyguladığı bileşke kuvvet kaç N'dur?",
          "A sled is pulled by two ropes with 120° between them; each rope exerts {F} N. What is the resultant force of the ropes on the sled, in N?",
          "Ein Schlitten wird an zwei Seilen gezogen, die 120° einschließen; jedes übt {F} N aus. Wie groß ist die resultierende Kraft der Seile in N?")),
        steps: X((w) => [
          w("Eşit iki kuvvet ve 120°: kuvvetler ile bileşke bir eşkenar üçgen oluşturur.", "Two equal forces at 120°: the forces and the resultant form an equilateral triangle.", "Zwei gleiche Kräfte unter 120°: Kräfte und Resultierende bilden ein gleichseitiges Dreieck."),
          w("R = F = {F} N.", "R = F = {F} N.", "R = F = {F} N.")]),
      },
      { // k4 üç eşit kuvvetten biri kesilir
        vars: { F: { values: [25, 40, 55, 70] } },
        answer: "F",
        distractors: ["0", "2 * F", "3 * F", "F / 2"],
        figure: (v, f) => esitFig(f, { acilar: [90, 210, 330], et: N(f, v.F), aciEt: "120°", kesik: 0 }),
        text: X((w) => w("Bir halka, aralarındaki açılar 120° olan ve her biri {F} N'luk kuvvetle çeken üç iple yatay düzlemde dengede tutuluyor. İplerden biri kesilirse halkaya etki eden bileşke kuvvet kaç N olur?",
          "A ring is held at rest in a horizontal plane by three strings 120° apart, each pulling with {F} N. If one string is cut, what is the resultant force on the ring, in N?",
          "Ein Ring wird in einer waagerechten Ebene von drei Schnüren im Abstand von 120° mit je {F} N im Gleichgewicht gehalten. Wie groß ist die resultierende Kraft in N, wenn eine Schnur durchtrennt wird?")),
        steps: X((w) => [
          w("Denge varken kalan iki ipin bileşkesi, kesilen ipin kuvvetine eşit ve zıt yöndedir.", "At balance the other two strings' resultant equals the cut string's force and points the opposite way.", "Im Gleichgewicht ist die Resultierende der beiden anderen gleich der Kraft der durchtrennten Schnur und entgegengesetzt."),
          w("Kesilince bileşke {F} N olur.", "After the cut the resultant is {F} N.", "Nach dem Durchtrennen beträgt die Resultierende {F} N.")]),
      },
      { // k5 120° iki kuvvet + açıortaya zıt üçüncü kuvvet
        vars: { F: { values: [30, 40, 50] }, G: { values: [10, 20, 70, 85] } },
        answer: "abs(G - F)",
        distractors: ["G + F", "abs(G - 2 * F)", "G", "2 * F - G"],
        figure: (v, f) => esitFig(f, { acilar: [30, 150], et: N(f, v.F), aciEt: "120°", alt: N(f, v.G), cap: FC(f, "üstten görünüm", "top view", "Draufsicht") }),
        text: X((w) => w("Bir halkaya aralarındaki açı 120° olan iki ip bağlı; her biri {F} N'luk kuvvetle çekiyor. Üçüncü bir ip, ilk iki ipin tam ortasındaki doğrultunun tersine {G} N'luk kuvvetle çekiyor. Halkaya etki eden bileşke kuvvet kaç N'dur?",
          "Two strings 120° apart are tied to a ring, each pulling with {F} N. A third string pulls with {G} N in the direction exactly opposite to the line halfway between the first two. What is the resultant force on the ring, in N?",
          "An einem Ring ziehen zwei Schnüre, die 120° einschließen, mit je {F} N. Eine dritte zieht mit {G} N genau entgegengesetzt zur Winkelhalbierenden der ersten beiden. Wie groß ist die resultierende Kraft auf den Ring in N?")),
        steps: X((w) => [
          w("İlk iki kuvvetin bileşkesi {F} N, açıortay yönünde.", "The first two forces give {F} N along the bisector.", "Die ersten beiden ergeben {F} N entlang der Winkelhalbierenden."),
          w("Üçüncü kuvvet buna zıt: R = |{G} − {F}| = {=abs(G-F)} N.", "The third force is opposite to it: R = |{G} − {F}| = {=abs(G-F)} N.", "Die dritte Kraft ist entgegengesetzt: R = |{G} − {F}| = {=abs(G-F)} N.")]),
      },
    ],
  });

  // ---------- (9 | kuvvet | zor): 60° ve 90°, simetrik ipler ----------
  QB.add({
    id: "fiz9-kuvvet-esit-kuvvet-aci-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k9p2-esit-kuvvet-aci",
    unit: "N", decimals: 1,
    scenarios: [
      { // k1 60° iki eşit kuvvet
        vars: { F: { values: [20, 30, 40, 50] } },
        answer: "F * sqrt(3)",
        distractors: ["2 * F", "F", "F * sqrt(2)", "F / 2"],
        figure: (v, f) => esitFig(f, { acilar: [0, 60], et: N(f, v.F), aciEt: "60°", cap: FC(f, "üstten görünüm", "top view", "Draufsicht") }),
        text: X((w) => w("Bir mavnayı, aralarındaki açı 60° olan iki halatla iki römorkör çekiyor; her halattaki kuvvet {F} kN'dur. Halatların mavnaya uyguladığı bileşke kuvvet kaç kN'dur? (√3 ≈ 1,73)",
          "Two tugboats pull a barge with two cables 60° apart; each cable exerts {F} kN. What is the resultant force of the cables on the barge, in kN? (√3 ≈ 1.73)",
          "Zwei Schlepper ziehen einen Lastkahn an zwei Trossen, die 60° einschließen; jede übt {F} kN aus. Wie groß ist die resultierende Kraft der Trossen in kN? (√3 ≈ 1,73)")),
        unit: "kN",
        steps: X((w) => [
          w("Eşit kuvvetlerin bileşkesi açıortay yönündedir; her kuvvetin bu yöndeki payı F · cos 30° = F · √3/2.", "The resultant of equal forces lies along the bisector; each contributes F · cos 30° = F · √3/2 along it.", "Die Resultierende gleicher Kräfte liegt auf der Winkelhalbierenden; jede trägt F · cos 30° = F · √3/2 bei."),
          w("R = 2 · {F} · √3/2 = {F}√3 ≈ {=F*sqrt(3):1} kN.", "R = 2 · {F} · √3/2 = {F}√3 ≈ {=F*sqrt(3):1} kN.", "R = 2 · {F} · √3/2 = {F}√3 ≈ {=F*sqrt(3):1} kN.")]),
      },
      { // k2 90° iki eşit kuvvet
        vars: { F: { values: [15, 25, 35, 45] } },
        answer: "F * sqrt(2)",
        distractors: ["2 * F", "F", "F * sqrt(3)", "F / sqrt(2)"],
        figure: (v, f) => esitFig(f, { acilar: [0, 90], et: N(f, v.F), aciEt: "90°", cap: FC(f, "üstten görünüm", "top view", "Draufsicht") }),
        text: X((w) => w("Bir futbol kalesinin direğine iki öğrenci birbirine dik iki iple {F} N'luk eşit kuvvetler uyguluyor. Direğe iplerden etki eden bileşke kuvvet kaç N'dur? (√2 ≈ 1,41)",
          "Two students pull a goalpost with two ropes at right angles, each with an equal force of {F} N. What is the resultant force of the ropes on the post, in N? (√2 ≈ 1.41)",
          "Zwei Schüler ziehen mit zwei Seilen im rechten Winkel mit je {F} N an einem Torpfosten. Wie groß ist die resultierende Kraft der Seile auf den Pfosten in N? (√2 ≈ 1,41)")),
        steps: X((w) => [
          w("R² = {F}² + {F}² = 2 · {=F*F}.", "R² = {F}² + {F}² = 2 · {=F*F}.", "R² = {F}² + {F}² = 2 · {=F*F}."),
          w("R = {F}√2 ≈ {=F*sqrt(2):1} N.", "R = {F}√2 ≈ {=F*sqrt(2):1} N.", "R = {F}√2 ≈ {=F*sqrt(2):1} N.")]),
      },
      { // k3 60° bileşkeden kuvvet
        vars: { R: { values: [50, 60, 90, 120] } },
        answer: "R / sqrt(3)",
        distractors: ["R / 2", "R", "R / sqrt(2)", "R * sqrt(3) / 4"],
        figure: (v, f) => esitFig(f, { acilar: [0, 60], et: "F", aciEt: "60°", cap: FC(f, "bileşke " + N(f, v.R), "resultant " + N(f, v.R), "Resultierende " + N(f, v.R)) }),
        text: X((w) => w("Bir tekneyi kıyıdan iki kişi, aralarındaki açı 60° olan iki iple eşit kuvvetlerle çekiyor; iplerin bileşkesi {R} N'dur. Her bir ipteki kuvvet kaç N'dur? (√3 ≈ 1,73)",
          "Two people on the shore pull a boat with two ropes 60° apart, with equal forces; the resultant of the ropes is {R} N. What is the force in each rope, in N? (√3 ≈ 1.73)",
          "Zwei Personen am Ufer ziehen ein Boot an zwei Seilen, die 60° einschließen, mit gleichen Kräften; die Resultierende ist {R} N. Wie groß ist die Kraft in jedem Seil in N? (√3 ≈ 1,73)")),
        steps: X((w) => [
          w("60° arasındaki eşit kuvvetler için R = F√3.", "For equal forces 60° apart, R = F√3.", "Für gleiche Kräfte unter 60° gilt R = F√3."),
          w("F = {R} / √3 ≈ {=R/sqrt(3):1} N.", "F = {R} / √3 ≈ {=R/sqrt(3):1} N.", "F = {R} / √3 ≈ {=R/sqrt(3):1} N.")]),
      },
      { // k4 n simetrik ip, biri kesilir
        vars: { n: { values: [4, 5, 6, 8] }, F: { values: [12, 18, 24] } },
        answer: "F", decimals: 0,
        distractors: ["(n - 1) * F", "0", "F / n", "2 * F"],
        figure: (v, f) => esitFig(f, { acilar: Array.from({ length: v.n }, (_, i) => 90 + i * 360 / v.n), et: "", kesik: 0, cap: FC(f, v.n + " ip, her biri " + N(f, v.F), v.n + " strings, each " + N(f, v.F), v.n + " Schnüre, je " + N(f, v.F)) }),
        text: X((w) => w("Yatay bir masadaki bir halkaya, aralarındaki açılar eşit olacak biçimde {n} ip bağlanmış; her ip halkayı {F} N'luk kuvvetle çekiyor ve halka dengede. İplerden biri kesilirse halkaya etki eden bileşke kuvvet kaç N olur?",
          "{n} strings are tied to a ring on a horizontal table at equal angles, each pulling with {F} N, and the ring is at rest. If one string is cut, what is the resultant force on the ring, in N?",
          "An einem Ring auf einem waagerechten Tisch ziehen {n} Schnüre in gleichen Winkelabständen mit je {F} N; der Ring ruht. Wie groß ist die resultierende Kraft in N, wenn eine Schnur durchtrennt wird?")),
        steps: X((w) => [
          w("Dengede kalan {=n-1} ipin bileşkesi, kesilecek ipin kuvvetine eşit ve zıt yöndedir.", "At balance the other {=n-1} strings have a resultant equal and opposite to the force of the string that is cut.", "Im Gleichgewicht ist die Resultierende der übrigen {=n-1} Schnüre gleich groß und entgegengesetzt zur Kraft der durchtrennten."),
          w("Bu yüzden ip sayısından bağımsız olarak R = {F} N.", "So, whatever the number of strings, R = {F} N.", "Daher gilt unabhängig von der Anzahl R = {F} N.")]),
      },
      { // k5 avize: 120°'den 60°'ye
        vars: { W: { values: [30, 45, 60, 90] } },
        answer: "W / sqrt(3)",
        distractors: ["W", "W / 2", "W * sqrt(3)", "W / sqrt(2)"],
        figure: (v, f) => esitFig(f, { acilar: [60, 120], et: "T = ?", aciEt: "60°", alt: "G = " + N(f, v.W) }),
        text: X((w) => w("Ağırlığı {W} N olan bir avize, eşit uzunlukta iki iple tavana asılı. İpler arasındaki açı 120° iken her ipteki kuvvet {W} N'dur. İpler kısaltılıp aradaki açı 60° yapılırsa her ipteki kuvvet kaç N olur? (√3 ≈ 1,73)",
          "A chandelier of weight {W} N hangs from the ceiling on two ropes of equal length. With 120° between the ropes, the force in each is {W} N. If the ropes are shortened so that the angle becomes 60°, what is the force in each rope, in N? (√3 ≈ 1.73)",
          "Ein Kronleuchter mit dem Gewicht {W} N hängt an zwei gleich langen Seilen. Bei 120° zwischen den Seilen beträgt die Kraft in jedem {W} N. Wie groß ist die Kraft in jedem Seil in N, wenn die Seile so gekürzt werden, dass der Winkel 60° beträgt? (√3 ≈ 1,73)")),
        steps: X((w) => [
          w("İplerin bileşkesi yine ağırlığa eşittir: {W} N. 60° için bileşke T√3.", "The ropes' resultant still equals the weight: {W} N. At 60° the resultant is T√3.", "Die Resultierende der Seile ist weiterhin das Gewicht: {W} N. Bei 60° ist sie T√3."),
          w("T = {W} / √3 ≈ {=W/sqrt(3):1} N (açı küçülünce ip kuvveti azalır).", "T = {W} / √3 ≈ {=W/sqrt(3):1} N (a smaller angle means less force in each rope).", "T = {W} / √3 ≈ {=W/sqrt(3):1} N (kleinerer Winkel, kleinere Seilkraft).")]),
      },
    ],
  });

  // ---------- Aile "k9p2-menzil-birim" (9 | kuvvet | zor): menzilleri ön ekli birimlerle karşılaştırma ----------
  // Güçlü nükleer kuvvetin menzili ≈ 1 fm = 10⁻¹⁵ m; zayıf nükleer kuvvetin menzili ≈ 1 am = 10⁻¹⁸ m.
  const UST = (e) => String(e).replace(/-/g, "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
  const menzilFig = (f, ust, uste, et) => {
    const s = f.svg(310, 130), x0 = 20, x1 = 290, lo = -18, hi = 8, X0 = (e) => x0 + (e - lo) * (x1 - x0) / (hi - lo);
    s.add(f.line(x0, 70, x1, 70));
    for (let e = lo; e <= hi; e += 2) s.add(f.line(X0(e), 66, X0(e), 74, "thin"), f.text(X0(e), 88, "10" + UST(e), { size: 9, cls: "mut" }));
    s.add(f.dot(X0(-18), 70), f.text(X0(-18), 50, FC(f, "zayıf", "weak", "schwach"), { cls: "b", halo: true }));
    s.add(f.dot(X0(-15), 70), f.text(X0(-15) + 6, 34, FC(f, "güçlü", "strong", "stark"), { cls: "b", halo: true }));
    s.add(f.dot(X0(uste), 70), f.text(Math.min(X0(uste), 260), 50, et, { cls: "b", halo: true }));
    s.add(f.text(x1, 116, FC(f, "metre (log ölçek)", "metres (log scale)", "Meter (log. Skala)"), { a: "end", cls: "mut" }));
    void ust;
    return s;
  };
  QB.add({
    id: "fiz9-kuvvet-menzil-birim-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "k9p2-menzil-birim",
    unit: "", decimals: 0,
    scenarios: [
      { // k1 virüs (nm) / güçlü (fm)
        vars: { p: { values: [1, 2] }, d: "pow(10, p)" },
        answer: "p + 6",
        distractors: ["p - 6", "p + 3", "p + 9", "-(p + 6)"],
        figure: (v, f) => menzilFig(f, 0, v.p - 9, FC(f, "virüs", "virus", "Virus")),
        text: X((w) => w("Güçlü nükleer kuvvetin menzili yaklaşık 1 fm'dir (1 fm = 10<sup>−15</sup> m). Çapı {d} nm olan bir virüsün çapı, bu menzilin 10<sup>n</sup> katıdır. n kaçtır? (1 nm = 10<sup>−9</sup> m)",
          "The range of the strong nuclear force is about 1 fm (1 fm = 10<sup>−15</sup> m). The diameter of a virus of {d} nm is 10<sup>n</sup> times this range. What is n? (1 nm = 10<sup>−9</sup> m)",
          "Die Reichweite der starken Kernkraft beträgt etwa 1 fm (1 fm = 10<sup>−15</sup> m). Der Durchmesser eines Virus von {d} nm ist das 10<sup>n</sup>-Fache dieser Reichweite. Wie groß ist n? (1 nm = 10<sup>−9</sup> m)")),
        steps: X((w) => [
          w("{d} nm = 10<sup>{p}</sup> · 10<sup>−9</sup> m = 10<sup>{=p-9}</sup> m.", "{d} nm = 10<sup>{p}</sup> · 10<sup>−9</sup> m = 10<sup>{=p-9}</sup> m.", "{d} nm = 10<sup>{p}</sup> · 10<sup>−9</sup> m = 10<sup>{=p-9}</sup> m."),
          w("Oran 10<sup>{=p-9}</sup> / 10<sup>−15</sup> = 10<sup>{=p+6}</sup> → n = {=p+6}.", "Ratio 10<sup>{=p-9}</sup> / 10<sup>−15</sup> = 10<sup>{=p+6}</sup> → n = {=p+6}.", "Verhältnis 10<sup>{=p-9}</sup> / 10<sup>−15</sup> = 10<sup>{=p+6}</sup> → n = {=p+6}.")]),
      },
      { // k2 hücre (µm) / zayıf (am)
        vars: { p: { values: [0, 1] }, d: "pow(10, p)" },
        answer: "p + 12",
        distractors: ["p + 9", "p - 12", "p + 18", "p + 6"],
        figure: (v, f) => menzilFig(f, 0, v.p - 6, FC(f, "hücre", "cell", "Zelle")),
        text: X((w) => w("Zayıf nükleer kuvvetin menzili yaklaşık 1 am'dir (1 am = 10<sup>−18</sup> m). Boyu {d} µm olan bir bakteri hücresinin boyu, bu menzilin 10<sup>n</sup> katıdır. n kaçtır? (1 µm = 10<sup>−6</sup> m)",
          "The range of the weak nuclear force is about 1 am (1 am = 10<sup>−18</sup> m). The length of a bacterial cell of {d} µm is 10<sup>n</sup> times this range. What is n? (1 µm = 10<sup>−6</sup> m)",
          "Die Reichweite der schwachen Kernkraft beträgt etwa 1 am (1 am = 10<sup>−18</sup> m). Die Länge einer Bakterienzelle von {d} µm ist das 10<sup>n</sup>-Fache dieser Reichweite. Wie groß ist n? (1 µm = 10<sup>−6</sup> m)")),
        steps: X((w) => [
          w("{d} µm = 10<sup>{=p-6}</sup> m.", "{d} µm = 10<sup>{=p-6}</sup> m.", "{d} µm = 10<sup>{=p-6}</sup> m."),
          w("Oran 10<sup>{=p-6}</sup> / 10<sup>−18</sup> = 10<sup>{=p+12}</sup> → n = {=p+12}.", "Ratio 10<sup>{=p-6}</sup> / 10<sup>−18</sup> = 10<sup>{=p+12}</sup> → n = {=p+12}.", "Verhältnis 10<sup>{=p-6}</sup> / 10<sup>−18</sup> = 10<sup>{=p+12}</sup> → n = {=p+12}.")]),
      },
      { // k3 atom (pm) / güçlü ve zayıf
        vars: { p: { values: [1, 2] }, d: "pow(10, p)", q: { values: [1, 2] } },
        answer: "if(q == 1, p + 3, p + 6)",
        distractors: ["if(q == 1, p + 6, p + 3)", "p - 3", "p + 12", "if(q == 1, p + 15, p + 18)"],
        figure: (v, f) => menzilFig(f, 0, v.p - 12, FC(f, "atom", "atom", "Atom")),
        text: X((w) => w("Bir atomun çapı yaklaşık {d} pm'dir (1 pm = 10<sup>−12</sup> m). Bu çap, {if:q == 1|güçlü nükleer kuvvetin menzilinin (≈ 10<sup>−15</sup> m)|zayıf nükleer kuvvetin menzilinin (≈ 10<sup>−18</sup> m)} 10<sup>n</sup> katıdır. n kaçtır?",
          "The diameter of an atom is about {d} pm (1 pm = 10<sup>−12</sup> m). This diameter is 10<sup>n</sup> times {if:q == 1|the range of the strong nuclear force (≈ 10<sup>−15</sup> m)|the range of the weak nuclear force (≈ 10<sup>−18</sup> m)}. What is n?",
          "Der Durchmesser eines Atoms beträgt etwa {d} pm (1 pm = 10<sup>−12</sup> m). Er ist das 10<sup>n</sup>-Fache {if:q == 1|der Reichweite der starken Kernkraft (≈ 10<sup>−15</sup> m)|der Reichweite der schwachen Kernkraft (≈ 10<sup>−18</sup> m)}. Wie groß ist n?")),
        steps: X((w) => [
          w("{d} pm = 10<sup>{=p-12}</sup> m.", "{d} pm = 10<sup>{=p-12}</sup> m.", "{d} pm = 10<sup>{=p-12}</sup> m."),
          w("n = {=p-12} − ({if:q == 1|−15|−18}) = {=if(q == 1, p + 3, p + 6)}.", "n = {=p-12} − ({if:q == 1|−15|−18}) = {=if(q == 1, p + 3, p + 6)}.", "n = {=p-12} − ({if:q == 1|−15|−18}) = {=if(q == 1, p + 3, p + 6)}.")]),
      },
      { // k4 kâğıt (mm) / güçlü
        vars: { p: { values: [-2, -1, 0] }, d: "pow(10, p)" },
        answer: "p + 12",
        distractors: ["p + 15", "p + 9", "p - 12", "p + 3"],
        figure: (v, f) => menzilFig(f, 0, v.p - 3, FC(f, "kâğıt", "paper", "Papier")),
        text: X((w) => w("Bir kâğıt yaprağının kalınlığı yaklaşık {d} mm'dir. Bu kalınlık, güçlü nükleer kuvvetin yaklaşık 1 fm (10<sup>−15</sup> m) olan menzilinin 10<sup>n</sup> katıdır. n kaçtır? (1 mm = 10<sup>−3</sup> m)",
          "A sheet of paper is about {d} mm thick. This thickness is 10<sup>n</sup> times the range of the strong nuclear force, about 1 fm (10<sup>−15</sup> m). What is n? (1 mm = 10<sup>−3</sup> m)",
          "Ein Blatt Papier ist etwa {d} mm dick. Diese Dicke ist das 10<sup>n</sup>-Fache der Reichweite der starken Kernkraft von etwa 1 fm (10<sup>−15</sup> m). Wie groß ist n? (1 mm = 10<sup>−3</sup> m)")),
        steps: X((w) => [
          w("{d} mm = 10<sup>{=p-3}</sup> m.", "{d} mm = 10<sup>{=p-3}</sup> m.", "{d} mm = 10<sup>{=p-3}</sup> m."),
          w("n = {=p-3} − (−15) = {=p+12}.", "n = {=p-3} − (−15) = {=p+12}.", "n = {=p-3} − (−15) = {=p+12}.")]),
      },
      { // k5 büyük uzaklık (km) / güçlü
        vars: { p: { values: [0, 1, 3, 4] }, d: "pow(10, p)" },
        answer: "p + 18",
        distractors: ["p + 15", "p + 3", "p + 21", "p - 18"],
        figure: (v, f) => menzilFig(f, 0, v.p + 3, FC(f, "uzaklık", "distance", "Strecke")),
        text: X((w) => w("Kütle çekim ve elektromanyetik kuvvetin menzili sonsuzdur; güçlü nükleer kuvvetinki ise yaklaşık 10<sup>−15</sup> m'dir. {d} km'lik bir uzaklık, güçlü nükleer kuvvetin menzilinin 10<sup>n</sup> katıdır. n kaçtır? (1 km = 10<sup>3</sup> m)",
          "Gravity and the electromagnetic force have infinite range, while the strong nuclear force acts only to about 10<sup>−15</sup> m. A distance of {d} km is 10<sup>n</sup> times the range of the strong nuclear force. What is n? (1 km = 10<sup>3</sup> m)",
          "Gravitation und elektromagnetische Kraft haben unendliche Reichweite, die starke Kernkraft dagegen nur etwa 10<sup>−15</sup> m. Eine Strecke von {d} km ist das 10<sup>n</sup>-Fache der Reichweite der starken Kernkraft. Wie groß ist n? (1 km = 10<sup>3</sup> m)")),
        steps: X((w) => [
          w("{d} km = 10<sup>{=p+3}</sup> m.", "{d} km = 10<sup>{=p+3}</sup> m.", "{d} km = 10<sup>{=p+3}</sup> m."),
          w("n = {=p+3} − (−15) = {=p+18}.", "n = {=p+3} − (−15) = {=p+18}.", "n = {=p+3} − (−15) = {=p+18}.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
