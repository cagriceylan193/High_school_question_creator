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
      const lx = (X1 + X2) / 2 + (dy === 0 ? 0 : 9), ly = (Y1 + Y2) / 2 - (dy === 0 ? 7 : 0);
      s.add(f.text(lx, ly, "F" + "₁₂₃₄"[i], { a: dy === 0 ? "middle" : "start", cls: "b", halo: true }));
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

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
