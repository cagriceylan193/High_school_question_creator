// FİZİK · Optik — Maarif 2026, 11. sınıf Optik ünitesi (FİZ.11.3.x): düzlem aynada görüş alanı
//   (şekilli), görünür derinlik sıralaması, sınır açısı ve tam yansıma yargıları, mercekte
//   cisim–perde uzaklığından odak uzaklığı (çok adımlı), prizmada tam yansıma (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// Çeldiriciler d1…d6 değişkenlerinde tutulur; 'where' koşulları ekranda (yuvarlanmış hâlde)
// ilk dört farklı çeldiricinin doğru cevaptan ayrı olmasını sağlar (motor dolgu şık üretmez).

(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "optik", ...t });
  // a, b, c… ifadelerinin k ondalıkla yuvarlanınca hepsi farklı olsun (ikili koşullar)
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };

  // ---------- 1) Düzlem aynada görüş alanı (şekilli, üstten görünüş) ----------
  // Göz aynadan a, karşı duvar aynadan b uzakta (b > a, duvar gözün arkasında). Gözün aynadaki
  // görüntüsü aynanın a kadar arkasındadır; görüntüden ayna kenarlarına çizilen doğrular duvarı
  // keser: benzer üçgenler → W / L = (a + b) / a.
  add({
    id: "fiz11-ayna-gorus-alani", grade: 10, level: 2,
    outcome: "FİZ.11.3.2",
    vars: {
      ad: { type: "name" },
      L: { values: [40, 45, 50, 60, 70, 75, 80, 90, 100, 120] },
      a: { values: [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5] },
      b: { values: [2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6] },
      W: "L * (a + b) / a",
      d1: "L",                    // aynanın genişliği kadar görür sanmak
      d2: "L * b / a",            // görüntünün aynadan uzaklığını (a) unutup yalnız b ile oranlamak
      d3: "L * (b - a) / a",      // gözle duvar arasındaki uzaklığı kullanmak
      d4: "L * (a + b) / b",      // oranı ters kurmak
    },
    where: ["b >= a + 1", "W == round(W)", "W <= 600", ...distinct(["W", "d1", "d2", "d3", "d4"], 0)],
    answer: "W", decimals: 0, unit: "cm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir odanın duvarına genişliği {L} cm olan düz bir ayna asılmıştır. {ad}, aynanın karşısında ve aynadan {a} m uzakta duruyor. {ad} arkasındaki karşı duvar aynaya paraleldir ve aynadan {b} m uzaktadır. {ad} başını ve gözünü oynatmadan aynaya baktığında karşı duvarın yatay doğrultuda kaç cm genişliğindeki bölümünü görebilir? (Şekil üstten görünüştür.)",
      "A plane mirror {L} cm wide hangs on the wall of a room. {ad} stands facing the mirror, {a} m from it. The opposite wall behind {ad} is parallel to the mirror and {b} m from it. Looking into the mirror without moving head or eye, how wide (horizontally, in cm) is the part of the opposite wall that {ad} can see? (The figure is a top view.)",
      "An einer Zimmerwand hängt ein {L} cm breiter ebener Spiegel. {ad} steht {a} m vor dem Spiegel und blickt hinein. Die gegenüberliegende Wand hinter {ad} ist parallel zum Spiegel und {b} m von ihm entfernt. Wie breit (waagerecht, in cm) ist der Teil der gegenüberliegenden Wand, den {ad} im Spiegel sieht, ohne Kopf oder Auge zu bewegen? (Die Abbildung ist eine Draufsicht.)",
    ),
    figure: (v, f) => {
      const s = f.svg(370, 225);
      const xm = 70, k = 270 / v.b, ym = 92;
      const xe = xm + v.a * k, xw = xm + v.b * k;
      const hm = Math.max(14, (v.L / 100) * k / 2);
      s.add(f.line(xm, ym - hm, xm, ym + hm, "mirror"));
      for (let y = ym - hm + 4; y <= ym + hm; y += 8) s.add(f.line(xm - 1, y, xm - 7, y - 5, "thin"));
      s.add(
        f.line(xw, 14, xw, 160, "screen"),
        f.dashed(xe, ym, xm, ym - hm), f.dashed(xe, ym, xm, ym + hm),
        f.circle(xe, ym, 7, "obj"), f.dot(xe - 3, ym, 2),
        f.text(xe, ym - 18, f.t({ tr: "göz", en: "eye", de: "Auge" }), { cls: "mut" }),
        f.text(xw - 6, 22, f.t({ tr: "karşı duvar", en: "opposite wall", de: "Gegenwand" }), { cls: "mut", a: "end" }),
        f.text(xm, ym + hm + 12, f.t({ tr: "ayna", en: "mirror", de: "Spiegel" }), { cls: "mut" }),
        f.dimV(xm - 14, ym - hm, ym + hm, f.$("L") + " cm", true),
        f.dimH(xm, xe, 180, f.$("a") + " m", false),
        f.dimH(xm, xw, 200, f.$("b") + " m", true),
      );
      return s;
    },
    // Kurgular (nesne/düzenek değişir; fizik: düz aynada görüş alanı, göz görüntüsünden bakar): otomobil dikiz aynası ve
    // arkadaki kamyon, dans stüdyosunda aynaya yaklaşan dansçı, fon perdesini aynadan çeken kamera, market güvenlik aynası
    // ve alışveriş arabası. Her kurgunun şekli kendi nesnesini çizer.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(370, 225);
        const xm = 70, k = 270 / v.b, ym = 92;
        const xe = xm + v.a * k, xw = xm + v.b * k;
        const hm = Math.max(14, (v.L / 100) * k / 2);
        s.add(f.line(xm, ym - hm, xm, ym + hm, "mirror"));
        for (let y = ym - hm + 4; y <= ym + hm; y += 8) s.add(f.line(xm - 1, y, xm - 7, y - 5, "thin"));
        s.add(
          f.line(xw, 14, xw, 160, "screen"),
          f.dashed(xe, ym, xm, ym - hm), f.dashed(xe, ym, xm, ym + hm),
          f.circle(xe, ym, 7, "obj"), f.dot(xe - 3, ym, 2),
          f.text(xe, ym - 18, f.t({ tr: "göz", en: "eye", de: "Auge" }), { cls: "mut" }),
          f.text(xw - 6, 22, f.t({ tr: "karşı duvar", en: "opposite wall", de: "Gegenwand" }), { cls: "mut", a: "end" }),
          f.text(xm, ym + hm + 12, f.t({ tr: "ayna", en: "mirror", de: "Spiegel" }), { cls: "mut" }),
          f.dimV(xm - 14, ym - hm, ym + hm, f.$("L") + " cm", true),
          f.dimH(xm, xe, 180, f.$("a") + " m", false),
          f.dimH(xm, xw, 200, f.$("b") + " m", true),
        );
        return s;
      },
    },
    scenarios: (() => {
      return [
        {}, // 1: odadaki kişi; karşı duvarın görülen genişliği (ana şablon)
        { // 2: otomobil iç dikiz aynası; arkadaki kamyonun ön yüzünü görmek için gereken en küçük ayna genişliği
          vars: {
            L: { values: [20, 24, 25, 30, 32, 40] }, a: { values: [0.4, 0.5, 0.6, 0.8] }, b: { values: [4, 5, 6, 8, 10] },
            W: "L * (a + b) / a", d1: "W", d2: "W * a / b", d3: "W * a / (b - a)", d4: "W * b / (a + b)", d5: "W / 2",
          },
          where: ["W == round(W)", "W >= 150", "W <= 320", ...distinct(["L", "d1", "d2", "d3", "d4", "d5"], 0)],
          answer: "L", decimals: 0, unit: "cm",
          distractors: ["d2", "d3", "d1", "d4", "d5"],
          text: T(
            "Bir otomobilin sürücüsünün gözü, ön cama monte edilmiş düz iç dikiz aynasından {a} m uzaktadır. Aracın arkasında, aynaya paralel ön yüzü olan bir kamyon, aynadan {b} m geride gelmektedir. Kamyonun ön yüzünün genişliği {W} cm'dir. Sürücü başını oynatmadan aynaya baktığında kamyonun ön yüzünün tamamını görebilmektedir. Dikiz aynasının genişliği en az kaç cm'dir? (Şekil üstten görünüştür; ayna araç eksenine diktir.)",
            "The driver's eye of a car is {a} m from the plane interior rear-view mirror fixed to the windscreen. Behind the car, a lorry whose front face is parallel to the mirror is {b} m behind the mirror. The front of the lorry is {W} cm wide. Without moving the head, the driver can just see the whole front of the lorry in the mirror. What is the least width of the mirror, in cm? (Top view; the mirror is perpendicular to the car's axis.)",
            "Das Auge einer Autofahrerin ist {a} m vom ebenen Innenspiegel an der Windschutzscheibe entfernt. Hinter dem Auto fährt ein Lkw, dessen Front parallel zum Spiegel steht, {b} m hinter dem Spiegel. Die Front des Lkw ist {W} cm breit. Ohne den Kopf zu bewegen, sieht die Fahrerin im Spiegel gerade die ganze Lkw-Front. Wie breit ist der Spiegel mindestens, in cm? (Draufsicht; der Spiegel steht senkrecht zur Fahrzeugachse.)"),
          figure: (v, f) => {
            const s = f.svg(400, 225), xm = 70, k = 270 / v.b, ym = 92, xe = xm + v.a * k, xw = xm + v.b * k, hm = Math.max(14, (v.L / 100) * k / 2);
            s.add(f.rect(xm - 14, ym - 36, xw - 26 - xm + 14, 72, "obj", 12), f.rect(xm + 24, ym - 42, 30, 7, "obj", 2), f.rect(xm + 24, ym + 35, 30, 7, "obj", 2),
              f.rect(xw - 100, ym - 42, 30, 7, "obj", 2), f.rect(xw - 100, ym + 35, 30, 7, "obj", 2),
              f.rect(xw, ym - 48, 44, 96, "obj", 3), f.line(xw, ym - 48, xw, ym + 48, "screen"),
              f.dashed(xe, ym, xm, ym - hm), f.dashed(xe, ym, xm, ym + hm), f.line(xm, ym - hm, xm, ym + hm, "mirror"),
              f.circle(xe, ym, 7, "obj"), f.dot(xe - 3, ym, 2));
            s.add(f.text(xe + 4, ym - 18, f.t({ tr: "sürücü", en: "driver", de: "Fahrerin" }), { cls: "mut" }), f.text(xm + 4, ym + hm + 12, f.t({ tr: "dikiz aynası", en: "mirror", de: "Spiegel" }), { cls: "mut", a: "start" }),
              f.text(xw + 22, ym + 62, f.t({ tr: "kamyon", en: "lorry", de: "Lkw" }), { cls: "mut" }), f.text(xw + 22, ym - 62, f.$("W") + " cm", { cls: "mut" }),
              f.dimH(xm, xe, 170, f.$("a") + " m", false), f.dimH(xm, xw, 195, f.$("b") + " m", true));
            return s;
          },
          steps: T(
            ["Göz, aynanın {a} m arkasındaki görüntüsünden bakıyormuş gibi görür; görüş alanı bu noktadan aynanın kenarlarına çizilen doğrularla sınırlanır.", "Benzer üçgenler: ayna genişliği / kamyon önünde görülen genişlik = {a} / ({a} + {b}) ⇒ L / {W} = {a} / {=a+b}.", "L = {W} · {a} / {=a+b} = {L} cm."],
            ["The eye sees as if from its image {a} m behind the mirror; the field of view is bounded by lines from there through the mirror's edges.", "Similar triangles: mirror width / width seen at the lorry = {a} / ({a} + {b}) ⇒ L / {W} = {a} / {=a+b}.", "L = {W} · {a} / {=a+b} = {L} cm."],
            ["Das Auge sieht wie von seinem Bild {a} m hinter dem Spiegel aus; das Gesichtsfeld wird von Geraden durch die Spiegelränder begrenzt.", "Ähnliche Dreiecke: Spiegelbreite / gesehene Breite am Lkw = {a} / ({a} + {b}) ⇒ L / {W} = {a} / {=a+b}.", "L = {W} · {a} / {=a+b} = {L} cm."]),
        },
        { // 3: dans stüdyosu; dansçı aynaya yaklaşınca karşı duvardaki görülen bölümün genişlemesi
          vars: {
            L: { values: [150, 180, 200, 240, 250, 300] }, b: { values: [5, 6, 7, 8] }, a1: { values: [2, 2.5, 3, 4] }, a2: { values: [1, 1.5] },
            a: "a2", W1: "L * (a1 + b) / a1", W2: "L * (a2 + b) / a2", D: "W2 - W1", d1: "W2", d2: "W1", d3: "D / 2", d4: "2 * D", d5: "D + L",
          },
          where: ["a1 < b - 1", "W1 == round(W1)", "W2 == round(W2)", ...distinct(["D", "d1", "d2", "d3", "d4", "d5"], 0)],
          answer: "D", decimals: 0, unit: "cm",
          distractors: ["d1", "d2", "d3", "d4", "d5"],
          text: T(
            "Bir bale stüdyosunun bir duvarı boydan boya, genişliği {L} cm olan düz bir aynayla kaplıdır. Karşı duvar aynaya paralel ve aynadan {b} m uzaktadır. Bir dansçı, aynanın karşısında aynadan {a1} m uzakta dururken ısınma hareketlerini yapıyor; ardından aynaya doğru yürüyüp aynadan {a2} m uzakta duruyor. Dansçı başını oynatmadan aynaya baktığında karşı duvardan görülen bölümün genişliği kaç cm artar? (Şekil üstten görünüştür.)",
            "One wall of a ballet studio is covered by a plane mirror {L} cm wide. The opposite wall is parallel to the mirror and {b} m from it. A dancer warming up stands {a1} m from the mirror, then walks towards it and stops {a2} m from it. Without moving the head, by how many cm does the width of the opposite wall that the dancer sees in the mirror increase? (The figure is a top view.)",
            "Eine Wand eines Ballettstudios ist mit einem {L} cm breiten ebenen Spiegel bedeckt. Die gegenüberliegende Wand ist parallel zum Spiegel und {b} m von ihm entfernt. Eine Tänzerin wärmt sich {a1} m vom Spiegel entfernt auf, geht dann auf ihn zu und bleibt {a2} m davor stehen. Um wie viele cm wird der Teil der Gegenwand breiter, den sie im Spiegel sieht (Kopf unbewegt)? (Draufsicht.)"),
          figure: (v, f) => {
            const s = f.svg(400, 268), xm = 70, k = 270 / v.b, ym = 100, xw = xm + v.b * k, x2 = xm + v.a2 * k, x1 = xm + v.a1 * k, hm = Math.min(86, (v.L / 100) * k / 2);
            s.add(f.rect(xm, 12, xw - xm, 176, "ghost"), f.line(xm + 22, ym - hm + 6, xm + 22, ym + hm - 6, "thin"),
              f.dashed(x2, ym, xm, ym - hm), f.dashed(x2, ym, xm, ym + hm), f.line(xm, ym - hm, xm, ym + hm, "mirror"), f.line(xw, 12, xw, 188, "screen"),
              f.circle(x1, ym, 7, "ghost"), f.circle(x2, ym, 7, "obj"), f.dot(x2 - 3, ym, 2), f.arrow(x1 - 10, ym + 18, x2 + 12, ym + 18, "acc"));
            s.add(f.text(xm + 26, 24, f.t({ tr: "bale barı", en: "barre", de: "Stange" }), { cls: "mut", a: "start", size: 11 }), f.text(xm - 4, ym + hm + 12, f.t({ tr: "ayna", en: "mirror", de: "Spiegel" }), { cls: "mut", a: "end" }),
              f.text(xw - 6, 24, f.t({ tr: "karşı duvar", en: "opposite wall", de: "Gegenwand" }), { cls: "mut", a: "end" }), f.text(x2 + 12, ym - 16, f.t({ tr: "dansçı", en: "dancer", de: "Tänzerin" }), { cls: "mut", size: 11, a: "start" }),
              f.dimV(xm - 14, ym - hm, ym + hm, f.$("L") + " cm", true), f.dimH(xm, x2, 206, f.$("a2") + " m", false), f.dimH(xm, x1, 226, f.$("a1") + " m", false), f.dimH(xm, xw, 246, f.$("b") + " m", true));
            return s;
          },
          steps: T(
            ["Görülen genişlik W = L · (a + b) / a (göz, aynanın a kadar arkasındaki görüntüsünden bakıyormuş gibi).", "Başta: W₁ = {L} · ({a1} + {b}) / {a1} = {W1} cm.", "Sonra: W₂ = {L} · ({a2} + {b}) / {a2} = {W2} cm.", "Artış: {W2} − {W1} = {D} cm. (Aynaya yaklaştıkça görüş alanı genişler.)"],
            ["Width seen W = L · (a + b) / a (the eye looks as if from its image a behind the mirror).", "Before: W₁ = {L} · ({a1} + {b}) / {a1} = {W1} cm.", "After: W₂ = {L} · ({a2} + {b}) / {a2} = {W2} cm.", "Increase: {W2} − {W1} = {D} cm. (The field of view widens as one approaches the mirror.)"],
            ["Gesehene Breite W = L · (a + b) / a (das Auge blickt wie von seinem Bild a hinter dem Spiegel).", "Vorher: W₁ = {L} · ({a1} + {b}) / {a1} = {W1} cm.", "Nachher: W₂ = {L} · ({a2} + {b}) / {a2} = {W2} cm.", "Zunahme: {W2} − {W1} = {D} cm. (Näher am Spiegel wird das Gesichtsfeld breiter.)"]),
        },
        { // 4: stüdyoda kamera; fon perdesinin tamamı aynada görünsün diye kameranın aynaya uzaklığı
          vars: {
            L: { values: [40, 50, 60, 75, 80, 100] }, a: { values: [0.5, 0.6, 0.8, 1, 1.2, 1.5, 2] }, b: { values: [2.5, 3, 3.5, 4, 4.5, 5] },
            W: "L * (a + b) / a", d1: "L * b / W", d2: "b * (W - L) / L", d3: "L * b / (W + L)", d4: "b / 2", d5: "(W - L) / 100",
          },
          where: ["b >= a + 1", "W == round(W)", "W <= 600", ...distinct(["a", "d1", "d2", "d3", "d4", "d5"], 1)],
          answer: "a", decimals: 1, unit: "m",
          distractors: ["d1", "d2", "d3", "d4", "d5"],
          text: T(
            "Bir fotoğraf stüdyosunda kameraman, kamerasını genişliği {L} cm olan düz bir aynanın karşısına koyup aynadaki görüntüyü çekecektir. Aynaya paralel olan, aynadan {b} m geride duran fon perdesinin genişliği {W} cm'dir. Kamera sabit kalırken fon perdesinin tamamı, aynanın iki kenarı arasına tam sığacak biçimde görüntüye girmelidir. Kameranın merceği aynadan kaç m uzakta olmalıdır? (Kamera merceği noktasal kabul edilecek; şekil üstten görünüştür.)",
            "In a photo studio a photographer sets up a camera facing a plane mirror {L} cm wide in order to shoot what the mirror shows. The backdrop, parallel to the mirror and {b} m behind it, is {W} cm wide. With the camera fixed, the whole backdrop must appear in the picture, fitting exactly between the two edges of the mirror. How far from the mirror, in m, must the camera lens be? (Treat the lens as a point; the figure is a top view.)",
            "In einem Fotostudio stellt ein Fotograf seine Kamera vor einen {L} cm breiten ebenen Spiegel, um das Spiegelbild aufzunehmen. Der Hintergrundvorhang, parallel zum Spiegel und {b} m dahinter, ist {W} cm breit. Bei fester Kamera soll der ganze Vorhang genau zwischen den beiden Spiegelrändern ins Bild passen. Wie weit muss das Objektiv vom Spiegel entfernt sein, in m? (Das Objektiv gilt als punktförmig; die Abbildung ist eine Draufsicht.)"),
          figure: (v, f) => {
            const s = f.svg(400, 225), xm = 70, k = 270 / v.b, ym = 92, xe = xm + v.a * k, xw = xm + v.b * k, hm = Math.max(14, (v.L / 100) * k / 2);
            s.add(f.dashed(xe, ym, xm, ym - hm), f.dashed(xe, ym, xm, ym + hm), f.line(xm, ym - hm, xm, ym + hm, "mirror"),
              f.rect(xe, ym - 10, 24, 20, "obj", 2), f.poly([[xe, ym - 5], [xe - 9, ym - 9], [xe - 9, ym + 9], [xe, ym + 5]], "obj"), f.line(xe + 12, ym + 10, xe + 12, ym + 26),
              f.line(xe + 12, ym + 26, xe + 3, ym + 38), f.line(xe + 12, ym + 26, xe + 21, ym + 38),
              f.line(xw, 14, xw, 160, "screen"), f.circle(xw, 14, 4, "obj"), f.circle(xw, 160, 4, "obj"));
            s.add(f.text(xe + 12, ym - 22, f.t({ tr: "kamera", en: "camera", de: "Kamera" }), { cls: "mut" }), f.text(xm, ym + hm + 12, f.t({ tr: "ayna", en: "mirror", de: "Spiegel" }), { cls: "mut" }),
              f.text(xw - 8, 26, f.t({ tr: "fon perdesi ", en: "backdrop ", de: "Vorhang " }) + f.$("W") + " cm", { cls: "mut", a: "end" }),
              f.dimV(xm - 14, ym - hm, ym + hm, f.$("L") + " cm", true), f.dimH(xm, xe, 182, "?", false), f.dimH(xm, xw, 205, f.$("b") + " m", true));
            return s;
          },
          steps: T(
            ["Kamera merceği, aynanın a kadar arkasındaki görüntüsünden bakıyormuş gibi görür. Görülen genişlik: W = L · (a + b) / a; burada W = {W} cm, L = {L} cm, b = {b} m.", "{W} · a = {L} · a + {L} · {b} ⇒ a · ({W} − {L}) = {L} · {b}.", "a = {L} · {b} / {=W-L} = {a:1} m."],
            ["The camera lens sees as if from its image a behind the mirror. Width seen: W = L · (a + b) / a with W = {W} cm, L = {L} cm, b = {b} m.", "{W} · a = {L} · a + {L} · {b} ⇒ a · ({W} − {L}) = {L} · {b}.", "a = {L} · {b} / {=W-L} = {a:1} m."],
            ["Das Objektiv sieht wie von seinem Bild a hinter dem Spiegel aus. Gesehene Breite: W = L · (a + b) / a mit W = {W} cm, L = {L} cm, b = {b} m.", "{W} · a = {L} · a + {L} · {b} ⇒ a · ({W} − {L}) = {L} · {b}.", "a = {L} · {b} / {=W-L} = {a:1} m."]),
        },
        { // 5: market güvenlik aynası; raf boyunca yürüyen alışveriş arabasının aynada görünme süresi
          vars: {
            L: { values: [50, 60, 75, 80, 90, 100, 120] }, a: { values: [0.5, 0.8, 1, 1.2, 1.5, 2] }, b: { values: [2.5, 3, 3.5, 4, 4.5, 5] }, v: { values: [50, 60, 80, 100] },
            W: "L * (a + b) / a", t: "W / v", d1: "L / v", d2: "W / (2 * v)", d3: "(W - L) / v", d4: "L * (a + b) / b / v", d5: "2 * W / v",
          },
          where: ["b >= a + 1", "W == round(W)", "W <= 600", "abs(t * 10 - round(t * 10)) < 0.000001", ...distinct(["t", "d1", "d2", "d3", "d4", "d5"], 1)],
          answer: "t", decimals: 1, unit: "s",
          distractors: ["d1", "d2", "d3", "d4", "d5"],
          text: T(
            "Bir marketin kasa köşesindeki duvara, genişliği {L} cm olan düz bir güvenlik aynası asılmıştır. Kasiyerin gözü aynadan {a} m uzaktadır. Kasanın arkasındaki koridorda, aynaya paralel olan raf sırası aynadan {b} m uzaktadır. Bir müşteri, alışveriş arabasını raf sırasının dibinde raflara paralel olarak {v} cm/s sabit hızla ilerletiyor. Kasiyer başını oynatmadan aynaya baktığına göre araba aynada kaç saniye görünür? (Arabanın boyutları önemsizdir; şekil üstten görünüştür.)",
            "A plane security mirror {L} cm wide hangs on the wall at the checkout corner of a supermarket. The cashier's eye is {a} m from the mirror. In the aisle behind the checkout, the row of shelves, parallel to the mirror, is {b} m from it. A customer pushes a shopping trolley along the foot of the shelves, parallel to them, at a constant {v} cm/s. If the cashier looks into the mirror without moving the head, for how many seconds is the trolley visible in the mirror? (Ignore the trolley's size; the figure is a top view.)",
            "An der Wand der Kassenecke eines Supermarkts hängt ein {L} cm breiter ebener Sicherheitsspiegel. Das Auge der Kassiererin ist {a} m vom Spiegel entfernt. Im Gang hinter der Kasse steht die Regalreihe parallel zum Spiegel {b} m davon entfernt. Ein Kunde schiebt seinen Einkaufswagen am Fuß der Regale parallel dazu mit konstant {v} cm/s. Wie viele Sekunden ist der Wagen im Spiegel zu sehen, wenn die Kassiererin den Kopf nicht bewegt? (Größe des Wagens vernachlässigen; Draufsicht.)"),
          figure: (v, f) => {
            const s = f.svg(400, 225), xm = 70, k = 270 / v.b, ym = 92, xe = xm + v.a * k, xw = xm + v.b * k, hm = Math.max(14, (v.L / 100) * k / 2);
            s.add(f.rect(xw, 14, 22, 146, "obj"));
            for (let y = 14; y < 160; y += 24.3) s.add(f.line(xw, y, xw + 22, y, "thin"));
            s.add(f.dashed(xe, ym, xm, ym - hm), f.dashed(xe, ym, xm, ym + hm), f.line(xm, ym - hm, xm, ym + hm, "mirror"),
              f.rect(xe + 12, ym + 14, 20, 12, "obj", 2), f.circle(xe, ym, 7, "obj"), f.dot(xe - 3, ym, 2),
              f.rect(xw - 22, 138, 16, 10, "obj", 2), f.circle(xw - 18, 150, 2.5), f.circle(xw - 10, 150, 2.5), f.arrow(xw - 14, 134, xw - 14, 100, "acc"));
            s.add(f.text(xe + 10, ym - 16, f.t({ tr: "kasiyer", en: "cashier", de: "Kassiererin" }), { cls: "mut", a: "start" }), f.text(xe + 22, ym + 36, f.t({ tr: "kasa", en: "till", de: "Kasse" }), { cls: "mut", size: 10 }),
              f.text(xm, ym + hm + 12, f.t({ tr: "ayna", en: "mirror", de: "Spiegel" }), { cls: "mut" }), f.text(xw + 11, 168, f.t({ tr: "raflar", en: "shelves", de: "Regale" }), { cls: "mut", size: 11 }),
              f.text(xw - 28, 118, f.$("v") + " cm/s", { cls: "mut", a: "end" }),
              f.dimV(xm - 14, ym - hm, ym + hm, f.$("L") + " cm", true), f.dimH(xm, xe, 182, f.$("a") + " m", false), f.dimH(xm, xw, 205, f.$("b") + " m", true));
            return s;
          },
          steps: T(
            ["Araba, rafların aynada görülen bölümü boyunca ilerlerken görünür. Bu bölümün genişliği W = L · (a + b) / a (göz, aynanın a kadar arkasındaki görüntüsünden bakıyormuş gibi).", "W = {L} · ({a} + {b}) / {a} = {W} cm.", "Süre: t = W / v = {W} / {v} = {t:1} s."],
            ["The trolley is visible while it moves across the part of the shelf row seen in the mirror, of width W = L · (a + b) / a (the eye looks as if from its image a behind the mirror).", "W = {L} · ({a} + {b}) / {a} = {W} cm.", "Time: t = W / v = {W} / {v} = {t:1} s."],
            ["Der Wagen ist sichtbar, solange er den im Spiegel gesehenen Teil der Regalreihe durchquert; seine Breite ist W = L · (a + b) / a (das Auge blickt wie von seinem Bild a hinter dem Spiegel).", "W = {L} · ({a} + {b}) / {a} = {W} cm.", "Zeit: t = W / v = {W} / {v} = {t:1} s."]),
        },
      ];
    })(),
  });

  // ---------- 2) Görünür derinlik sıralaması (üç kap, farklı sıvılar) ----------
  // Havadan dik bakışta görünür derinlik h' = h · n_hava / n_sıvı = h / n.
  add({
    id: "fiz11-gorunur-derinlik-siralama", grade: 10, level: 2,
    outcome: "FİZ.11.3.6",
    vars: {
      iK: { values: [1, 2, 3, 4] }, iL: { values: [1, 2, 3, 4] }, iM: { values: [1, 2, 3, 4] },
      nK: "pick(iK, 1.25, 1.4, 1.5, 1.6)", nL: "pick(iL, 1.25, 1.4, 1.5, 1.6)", nM: "pick(iM, 1.25, 1.4, 1.5, 1.6)",
      hK: { values: [30, 35, 40, 42, 45, 48, 56, 60, 64, 70, 72, 80] },
      hL: { values: [30, 35, 40, 42, 45, 48, 56, 60, 64, 70, 72, 80] },
      hM: { values: [30, 35, 40, 42, 45, 48, 56, 60, 64, 70, 72, 80] },
      gK: "hK / nK", gL: "hL / nL", gM: "hM / nM",
    },
    // Sıvılar farklı; görünür derinlik sırası gerçek derinlik sırasından en az bir çiftte farklı
    // (yalnız gerçek derinliğe bakan öğrenci doğru cevabı bulamasın).
    where: [
      "iK != iL", "iL != iM", "iK != iM", "hK != hL or hL != hM",
      "(gK - gL) * (hK - hL) < 0 or (gK - gM) * (hK - hM) < 0 or (gL - gM) * (hL - hM) < 0",
      // görünür derinlikler ekranda (1 ondalık) da açıkça farklı olsun (eşitlik yok)
      "abs(gK - gL) >= 0.5", "abs(gK - gM) >= 0.5", "abs(gL - gM) >= 0.5",
    ],
    items: { K: "hK / nK", L: "hL / nL", M: "hM / nM" },
    // Yanılgı şıkları: yalnız gerçek derinliğe bakmak; yalnız kırıcılık indisine bakmak ("n büyükse
    // yakın görünür" ya da "n büyükse derin görünür"); h ile n'yi bölmek yerine çarpmak.
    lures: [
      { K: "hK", L: "hL", M: "hM" },
      { K: "1 / nK", L: "1 / nL", M: "1 / nM" },
      { K: "nK", L: "nL", M: "nM" },
      { K: "hK * nK", L: "hL * nL", M: "hM * nM" },
    ],
    symbol: "h",
    text: T(
      "K, L ve M kaplarında kırıcılık indisleri sırasıyla n<sub>K</sub> = {nK}, n<sub>L</sub> = {nL} ve n<sub>M</sub> = {nM} olan saydam sıvılar vardır. Sıvıların derinlikleri sırasıyla {hK} cm, {hL} cm ve {hM} cm olup her kabın dibinde küçük bir boncuk durmaktadır. Havadaki bir gözlemci boncuklara sıvı yüzeyine dik doğrultuda bakıyor. Boncukların gözlemciye görünen derinlikleri h<sub>K</sub>, h<sub>L</sub> ve h<sub>M</sub> arasındaki ilişki nedir? (n<sub>hava</sub> = 1)",
      "Containers K, L and M hold transparent liquids with refractive indices n<sub>K</sub> = {nK}, n<sub>L</sub> = {nL} and n<sub>M</sub> = {nM}. The liquids are {hK} cm, {hL} cm and {hM} cm deep, and a small bead lies at the bottom of each container. An observer in air looks at the beads perpendicular to the liquid surface. How are the apparent depths h<sub>K</sub>, h<sub>L</sub> and h<sub>M</sub> of the beads related? (n<sub>air</sub> = 1)",
      "In den Gefäßen K, L und M befinden sich durchsichtige Flüssigkeiten mit den Brechungsindizes n<sub>K</sub> = {nK}, n<sub>L</sub> = {nL} und n<sub>M</sub> = {nM}. Die Flüssigkeiten sind {hK} cm, {hL} cm und {hM} cm tief; am Boden jedes Gefäßes liegt eine kleine Perle. Ein Beobachter in Luft blickt senkrecht zur Flüssigkeitsoberfläche auf die Perlen. Wie verhalten sich die scheinbaren Tiefen h<sub>K</sub>, h<sub>L</sub> und h<sub>M</sub> der Perlen? (n<sub>Luft</sub> = 1)",
    ),
    figure: (v, f) => {
      const s = f.svg(380, 205);
      const top = 26, H = 140, w = 62, sc = 1.6;
      [["K", 14, v.hK, v.nK, "liq"], ["L", 132, v.hL, v.nL, "liq2"], ["M", 250, v.hM, v.nM, "liq3"]].forEach(([lb, x, h, n, cls]) => {
        const lh = h * sc, yb = top + H;
        s.add(
          f.vessel(x, top, w, H, lh, cls),
          f.circle(x + w / 2, yb - 5, 4, "obj"),
          f.text(x + w / 2, yb - lh + 12, "n = " + f.n(n), { size: 11 }),
          f.dimV(x + w + 6, yb - lh, yb, f.n(h) + " cm"),
          f.text(x + w / 2, yb + 14, lb, { cls: "b" }),
          f.arrow(x + w / 2, 6, x + w / 2, top - 2, "thin", 6),
        );
      });
      return s;
    },
    // Kurgular: kırılmada görünür uzaklık; akvaryumdaki balığın gördüğü lamba, yazının üstündeki cam bloklar,
    // yağ–su katmanlı kaplar, sanayi tanklarında gerçek derinlik.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(380, 205);
        const top = 26, H = 140, w = 62, sc = 1.6;
        [["K", 14, v.hK, v.nK, "liq"], ["L", 132, v.hL, v.nL, "liq2"], ["M", 250, v.hM, v.nM, "liq3"]].forEach(([lb, x, h, n, cls]) => {
          const lh = h * sc, yb = top + H;
          s.add(
            f.vessel(x, top, w, H, lh, cls),
            f.circle(x + w / 2, yb - 5, 4, "obj"),
            f.text(x + w / 2, yb - lh + 12, "n = " + f.n(n), { size: 11 }),
            f.dimV(x + w + 6, yb - lh, yb, f.n(h) + " cm"),
            f.text(x + w / 2, yb + 14, lb, { cls: "b" }),
            f.arrow(x + w / 2, 6, x + w / 2, top - 2, "thin", 6),
          );
        });
        return s;
      },
    },
    scenarios: [
      {}, // 1: sıvıların dibindeki boncukların görünür derinliği (ana şablon)
      { // 2: akvaryumdaki balık, yüzeyin üstündeki lambayı görüyor (görünür yükseklik h' = h · n)
        vars: {
          iK: { values: [1, 2, 3, 4] }, iL: { values: [1, 2, 3, 4] }, iM: { values: [1, 2, 3, 4] },
          nK: "pick(iK, 1.25, 1.4, 1.5, 1.6)", nL: "pick(iL, 1.25, 1.4, 1.5, 1.6)", nM: "pick(iM, 1.25, 1.4, 1.5, 1.6)",
          hK: { values: [20, 24, 25, 28, 30, 32, 35, 36, 40] }, hL: { values: [20, 24, 25, 28, 30, 32, 35, 36, 40] }, hM: { values: [20, 24, 25, 28, 30, 32, 35, 36, 40] },
          gK: "hK * nK", gL: "hL * nL", gM: "hM * nM",
        },
        where: ["iK != iL", "iL != iM", "iK != iM", "hK != hL or hL != hM", "(gK - gL) * (hK - hL) < 0 or (gK - gM) * (hK - hM) < 0 or (gL - gM) * (hL - hM) < 0", "abs(gK - gL) >= 1", "abs(gK - gM) >= 1", "abs(gL - gM) >= 1"],
        items: { K: "hK * nK", L: "hL * nL", M: "hM * nM" },
        lures: [{ K: "hK", L: "hL", M: "hM" }, { K: "hK / nK", L: "hL / nL", M: "hM / nM" }, { K: "nK", L: "nL", M: "nM" }, { K: "1 / nK", L: "1 / nL", M: "1 / nM" }],
        symbol: "h",
        text: T(
          "K, L ve M akvaryumlarında kırıcılık indisleri sırasıyla n<sub>K</sub> = {nK}, n<sub>L</sub> = {nL} ve n<sub>M</sub> = {nM} olan saydam sıvılar vardır. Her akvaryumda, sıvı yüzeyinin hemen altında duran bir balık, tam üstündeki bir lambaya yüzeye dik doğrultuda bakıyor. Lambaların sıvı yüzeyinden yükseklikleri sırasıyla {hK} cm, {hL} cm ve {hM} cm'dir. Balıkların gördüğü lamba görüntülerinin yüzeyden yükseklikleri h<sub>K</sub>, h<sub>L</sub> ve h<sub>M</sub> arasındaki ilişki nedir? (n<sub>hava</sub> = 1)",
          "Aquariums K, L and M contain transparent liquids with refractive indices n<sub>K</sub> = {nK}, n<sub>L</sub> = {nL} and n<sub>M</sub> = {nM}. In each, a fish just below the surface looks perpendicularly up at a lamp directly above it. The lamps are {hK} cm, {hL} cm and {hM} cm above the liquid surfaces. How are the heights h<sub>K</sub>, h<sub>L</sub> and h<sub>M</sub> of the lamp images seen by the fish related? (n<sub>air</sub> = 1)",
          "In den Aquarien K, L und M befinden sich durchsichtige Flüssigkeiten mit n<sub>K</sub> = {nK}, n<sub>L</sub> = {nL} und n<sub>M</sub> = {nM}. In jedem blickt ein Fisch dicht unter der Oberfläche senkrecht nach oben zu einer Lampe direkt über ihm. Die Lampen hängen {hK} cm, {hL} cm und {hM} cm über der Oberfläche. Wie verhalten sich die Höhen h<sub>K</sub>, h<sub>L</sub> und h<sub>M</sub> der Lampenbilder, die die Fische sehen? (n<sub>Luft</sub> = 1)"),
        figure: (v, f) => {
          const s = f.svg(380, 205);
          [["K", 14, v.hK, v.nK, "liq"], ["L", 132, v.hL, v.nL, "liq2"], ["M", 250, v.hM, v.nM, "liq3"]].forEach(([lb, x, h, n, cls]) => {
            const ys = 120, yl = ys - h * 2.4;
            s.add(f.vessel(x, ys - 10, 62, 70, 70, cls), f.circle(x + 31, yl, 7, "lamp"), f.dashed(x + 31, yl + 8, x + 31, ys - 10), f.text(x + 31, ys + 44, "n = " + f.n(n), { size: 10 }));
            s.add(f.text(x + 38, (yl + ys) / 2, f.n(h) + " cm", { size: 10, a: "start", cls: "mut", halo: true }), f.text(x + 31, ys + 74, lb, { cls: "b" }), f.poly([[x + 24, ys + 8], [x + 38, ys + 4], [x + 38, ys + 12]], "obj"));
          });
          return s;
        },
        steps: T(
          ["Sıvının içinden havadaki bir cisme dik bakıldığında görünür uzaklık h' = h · n<sub>sıvı</sub> / n<sub>hava</sub> = h · n olur; cisim olduğundan uzak görünür.", "h<sub>K</sub> = {hK} · {nK} = {gK:1} cm; h<sub>L</sub> = {hL} · {nL} = {gL:1} cm; h<sub>M</sub> = {hM} · {nM} = {gM:1} cm.", "Bu değerler büyükten küçüğe sıralanır. Gerçek yükseklik sırası ile görünen yükseklik sırası aynı olmak zorunda değildir."],
          ["Looking perpendicularly from inside a liquid at an object in air, the apparent distance is h' = h · n<sub>liquid</sub> / n<sub>air</sub> = h · n; the object looks farther away.", "h<sub>K</sub> = {hK} · {nK} = {gK:1} cm; h<sub>L</sub> = {hL} · {nL} = {gL:1} cm; h<sub>M</sub> = {hM} · {nM} = {gM:1} cm.", "Order these values from largest to smallest. The order of the real heights need not match the order of the apparent heights."],
          ["Blickt man aus einer Flüssigkeit senkrecht auf einen Gegenstand in Luft, gilt h' = h · n<sub>Fl</sub> / n<sub>Luft</sub> = h · n; der Gegenstand wirkt weiter entfernt.", "h<sub>K</sub> = {hK} · {nK} = {gK:1} cm; h<sub>L</sub> = {hL} · {nL} = {gL:1} cm; h<sub>M</sub> = {hM} · {nM} = {gM:1} cm.", "Diese Werte werden der Größe nach geordnet. Die Reihenfolge der wahren Höhen muss nicht mit der der scheinbaren übereinstimmen."]),
      },
      { // 3: yazının üstüne konan cam bloklar; yazının yükselme miktarı d = t · (1 − 1/n)
        vars: {
          iK: { values: [1, 2, 3, 4, 5] }, iL: { values: [1, 2, 3, 4, 5] }, iM: { values: [1, 2, 3, 4, 5] },
          nK: "pick(iK, 1.25, 1.5, 1.6, 2, 2.5)", nL: "pick(iL, 1.25, 1.5, 1.6, 2, 2.5)", nM: "pick(iM, 1.25, 1.5, 1.6, 2, 2.5)",
          tK: { values: [2, 3, 4, 5, 6, 8] }, tL: { values: [2, 3, 4, 5, 6, 8] }, tM: { values: [2, 3, 4, 5, 6, 8] },
          gK: "tK * (1 - 1 / nK)", gL: "tL * (1 - 1 / nL)", gM: "tM * (1 - 1 / nM)",
        },
        where: ["iK != iL", "iL != iM", "iK != iM", "tK != tL or tL != tM", "(gK - gL) * (tK - tL) < 0 or (gK - gM) * (tK - tM) < 0 or (gL - gM) * (tL - tM) < 0", "abs(gK - gL) >= 0.2", "abs(gK - gM) >= 0.2", "abs(gL - gM) >= 0.2"],
        items: { K: "tK * (1 - 1 / nK)", L: "tL * (1 - 1 / nL)", M: "tM * (1 - 1 / nM)" },
        lures: [{ K: "tK", L: "tL", M: "tM" }, { K: "tK / nK", L: "tL / nL", M: "tM / nM" }, { K: "nK", L: "nL", M: "nM" }, { K: "tK * nK", L: "tL * nL", M: "tM * nM" }],
        symbol: "d",
        text: T(
          "Bir kâğıda yazılmış üç kelimenin üzerine, kalınlıkları sırasıyla {tK} cm, {tL} cm ve {tM} cm olan K, L ve M saydam blokları konuyor. Blokların kırıcılık indisleri sırasıyla n<sub>K</sub> = {nK}, n<sub>L</sub> = {nL} ve n<sub>M</sub> = {nM} olarak verilmiştir. Kelimelere blokların üstünden dik olarak bakan bir öğrenciye her kelime, olduğu yerden bir miktar yukarıda görünür. Kelimelerin yükselmiş görünme miktarları d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir? (n<sub>hava</sub> = 1)",
          "Transparent blocks K, L and M, {tK} cm, {tL} cm and {tM} cm thick, are placed on three words written on a sheet of paper. Their refractive indices are n<sub>K</sub> = {nK}, n<sub>L</sub> = {nL} and n<sub>M</sub> = {nM}. To a student looking perpendicularly down through the blocks, each word appears raised above its real position. How are the amounts d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> by which the words appear raised related? (n<sub>air</sub> = 1)",
          "Auf drei Wörter auf einem Blatt werden die durchsichtigen Blöcke K, L und M mit den Dicken {tK} cm, {tL} cm und {tM} cm gelegt. Ihre Brechungsindizes sind n<sub>K</sub> = {nK}, n<sub>L</sub> = {nL} und n<sub>M</sub> = {nM}. Blickt man senkrecht von oben durch die Blöcke, erscheint jedes Wort etwas angehoben. Wie verhalten sich die Anhebungen d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub>? (n<sub>Luft</sub> = 1)"),
        figure: (v, f) => {
          const s = f.svg(380, 150);
          s.add(f.line(10, 120, 370, 120, "thick"));
          [["K", 20, v.tK, v.nK], ["L", 140, v.tL, v.nL], ["M", 260, v.tM, v.nM]].forEach(([lb, x, t, n]) => {
            const h = t * 10;
            s.add(f.rect(x, 120 - h, 100, h, "liq"), f.text(x + 50, 116, "abc", { size: 10, cls: "mut" }), f.text(x + 50, 120 - h - 8, lb + ": n = " + f.n(n), { size: 11 }), f.text(x + 50, 138, f.n(t) + " cm", { size: 10, cls: "mut" }));
          });
          return s;
        },
        steps: T(
          ["Bloğun üstünden dik bakışta yazının görünür derinliği t / n'dir; yazı t − t / n = t · (1 − 1/n) kadar yükselmiş görünür.", "d<sub>K</sub> = {tK} · (1 − 1/{nK}) = {gK:2} cm; d<sub>L</sub> = {tL} · (1 − 1/{nL}) = {gL:2} cm; d<sub>M</sub> = {tM} · (1 − 1/{nM}) = {gM:2} cm.", "Yükselme hem kalınlığa hem kırıcılık indisine bağlıdır; değerler büyükten küçüğe sıralanır."],
          ["Looking straight down through the block, the apparent depth of the writing is t / n, so it appears raised by t − t / n = t · (1 − 1/n).", "d<sub>K</sub> = {tK} · (1 − 1/{nK}) = {gK:2} cm; d<sub>L</sub> = {tL} · (1 − 1/{nL}) = {gL:2} cm; d<sub>M</sub> = {tM} · (1 − 1/{nM}) = {gM:2} cm.", "The rise depends on both the thickness and the refractive index; order the values from largest to smallest."],
          ["Senkrecht durch den Block gesehen ist die scheinbare Tiefe der Schrift t / n; sie erscheint um t − t / n = t · (1 − 1/n) angehoben.", "d<sub>K</sub> = {tK} · (1 − 1/{nK}) = {gK:2} cm; d<sub>L</sub> = {tL} · (1 − 1/{nL}) = {gL:2} cm; d<sub>M</sub> = {tM} · (1 − 1/{nM}) = {gM:2} cm.", "Die Anhebung hängt von Dicke und Brechungsindex ab; die Werte werden der Größe nach geordnet."]),
      },
      { // 4: yağ–su katmanlı kaplar; dipteki madeni paranın görünür derinliği
        vars: {
          oK: { values: [6, 9, 12, 15, 18, 24] }, oL: { values: [6, 9, 12, 15, 18, 24] }, oM: { values: [6, 9, 12, 15, 18, 24] },
          wK: { values: [8, 12, 16, 20, 24] }, wL: { values: [8, 12, 16, 20, 24] }, wM: { values: [8, 12, 16, 20, 24] },
          gK: "oK / 1.5 + wK * 3 / 4", gL: "oL / 1.5 + wL * 3 / 4", gM: "oM / 1.5 + wM * 3 / 4", rK: "oK + wK", rL: "oL + wL", rM: "oM + wM",
        },
        where: ["abs(gK - gL) >= 0.5", "abs(gK - gM) >= 0.5", "abs(gL - gM) >= 0.5", "rK != rL", "rL != rM", "rK != rM"],
        items: { K: "oK / 1.5 + wK * 3 / 4", L: "oL / 1.5 + wL * 3 / 4", M: "oM / 1.5 + wM * 3 / 4" },
        // yanılgılar: yalnız yağ katmanına ya da yalnız su katmanına bakmak (toplam gerçek derinlik sırası
        // görünür sırayla hemen hep aynı olduğundan yanılgı olarak kullanılmaz)
        lures: [{ K: "oK", L: "oL", M: "oM" }, { K: "wK", L: "wL", M: "wM" }],
        symbol: "h",
        text: T(
          "K, L ve M kaplarının her birinde altta su, üstte yağ tabakası vardır. Su tabakalarının kalınlıkları sırasıyla {wK} cm, {wL} cm ve {wM} cm; yağ tabakalarının kalınlıkları sırasıyla {oK} cm, {oL} cm ve {oM} cm'dir. Her kabın dibinde bir madeni para vardır. Havadaki bir gözlemci paralara yüzeye dik doğrultuda bakıyor. Paraların görünür derinlikleri h<sub>K</sub>, h<sub>L</sub> ve h<sub>M</sub> arasındaki ilişki nedir? (n<sub>su</sub> = 4/3; n<sub>yağ</sub> = 1,5; n<sub>hava</sub> = 1)",
          "Each of the containers K, L and M holds water at the bottom and a layer of oil on top. The water layers are {wK} cm, {wL} cm and {wM} cm thick; the oil layers {oK} cm, {oL} cm and {oM} cm. A coin lies at the bottom of each container, and an observer in air looks at the coins perpendicular to the surface. How are the apparent depths h<sub>K</sub>, h<sub>L</sub> and h<sub>M</sub> of the coins related? (n<sub>water</sub> = 4/3; n<sub>oil</sub> = 1.5; n<sub>air</sub> = 1)",
          "In jedem der Gefäße K, L und M befindet sich unten Wasser und oben eine Ölschicht. Die Wasserschichten sind {wK} cm, {wL} cm und {wM} cm dick, die Ölschichten {oK} cm, {oL} cm und {oM} cm. Am Boden jedes Gefäßes liegt eine Münze; ein Beobachter in Luft blickt senkrecht darauf. Wie verhalten sich die scheinbaren Tiefen h<sub>K</sub>, h<sub>L</sub> und h<sub>M</sub>? (n<sub>Wasser</sub> = 4/3; n<sub>Öl</sub> = 1,5; n<sub>Luft</sub> = 1)"),
        figure: (v, f) => {
          const s = f.svg(380, 215);
          [["K", 10, v.oK, v.wK], ["L", 140, v.oL, v.wL], ["M", 270, v.oM, v.wM]].forEach(([lb, x, o, w]) => {
            const yb = 186, sc = 3.1;
            s.add(f.vessel(x, 20, 100, 166, (o + w) * sc, "liq3"), f.rect(x, yb - w * sc, 100, w * sc, "liq"), f.rect(x + 37, yb - 4, 26, 4, "obj"));
            s.add(f.text(x + 50, yb - w * sc / 2, f.t({ tr: "su ", en: "water ", de: "Wasser " }) + w + " cm", { size: 10, cls: "mut" }), f.text(x + 50, yb - w * sc - o * sc / 2, f.t({ tr: "yağ ", en: "oil ", de: "Öl " }) + o + " cm", { size: 10, cls: "mut" }), f.text(x + 50, 204, lb, { cls: "b" }));
          });
          return s;
        },
        steps: T(
          ["Katmanlı ortamda dik bakışta her katman kendi görünür kalınlığını ekler: h' = t<sub>yağ</sub> / n<sub>yağ</sub> + t<sub>su</sub> / n<sub>su</sub>.", "h<sub>K</sub> = {oK} / 1,5 + {wK} · 3/4 = {gK:1} cm; h<sub>L</sub> = {oL} / 1,5 + {wL} · 3/4 = {gL:1} cm; h<sub>M</sub> = {oM} / 1,5 + {wM} · 3/4 = {gM:1} cm.", "Değerler büyükten küçüğe sıralanır; her katman kendi kırıcılık indisine bölünerek hesaba katılmalıdır."],
          ["With layers, each layer adds its own apparent thickness for perpendicular viewing: h' = t<sub>oil</sub> / n<sub>oil</sub> + t<sub>water</sub> / n<sub>water</sub>.", "h<sub>K</sub> = {oK} / 1.5 + {wK} · 3/4 = {gK:1} cm; h<sub>L</sub> = {oL} / 1.5 + {wL} · 3/4 = {gL:1} cm; h<sub>M</sub> = {oM} / 1.5 + {wM} · 3/4 = {gM:1} cm.", "Order the values from largest to smallest; each layer must be divided by its own refractive index."],
          ["Bei Schichten addiert jede Schicht ihre scheinbare Dicke: h' = t<sub>Öl</sub> / n<sub>Öl</sub> + t<sub>Wasser</sub> / n<sub>Wasser</sub>.", "h<sub>K</sub> = {oK} / 1,5 + {wK} · 3/4 = {gK:1} cm; h<sub>L</sub> = {oL} / 1,5 + {wL} · 3/4 = {gL:1} cm; h<sub>M</sub> = {oM} / 1,5 + {wM} · 3/4 = {gM:1} cm.", "Die Werte werden der Größe nach geordnet; jede Schicht wird durch ihren eigenen Brechungsindex geteilt."]),
      },
      { // 5: sanayi tankları; görünür derinlikten gerçek derinlik
        vars: {
          iK: { values: [1, 2, 3, 4] }, iL: { values: [1, 2, 3, 4] }, iM: { values: [1, 2, 3, 4] },
          nK: "pick(iK, 1.2, 1.25, 1.4, 1.5)", nL: "pick(iL, 1.2, 1.25, 1.4, 1.5)", nM: "pick(iM, 1.2, 1.25, 1.4, 1.5)",
          aK: { values: [1.2, 1.4, 1.5, 1.6, 1.8, 2] }, aL: { values: [1.2, 1.4, 1.5, 1.6, 1.8, 2] }, aM: { values: [1.2, 1.4, 1.5, 1.6, 1.8, 2] },
          gK: "aK * nK", gL: "aL * nL", gM: "aM * nM",
        },
        where: ["iK != iL", "iL != iM", "iK != iM", "aK != aL or aL != aM", "(gK - gL) * (aK - aL) < 0 or (gK - gM) * (aK - aM) < 0 or (gL - gM) * (aL - aM) < 0", "abs(gK - gL) >= 0.05", "abs(gK - gM) >= 0.05", "abs(gL - gM) >= 0.05"],
        items: { K: "aK * nK", L: "aL * nL", M: "aM * nM" },
        lures: [{ K: "aK", L: "aL", M: "aM" }, { K: "aK / nK", L: "aL / nL", M: "aM / nM" }, { K: "nK", L: "nL", M: "nM" }, { K: "1 / nK", L: "1 / nL", M: "1 / nM" }],
        symbol: "h",
        text: T(
          "Bir fabrikada K, L ve M tanklarında kırıcılık indisleri sırasıyla n<sub>K</sub> = {nK}, n<sub>L</sub> = {nL} ve n<sub>M</sub> = {nM} olan saydam sıvılar vardır. Görevli, tankların tabanındaki işaretlere sıvı yüzeyine dik doğrultuda bakıyor; işaretler ona yüzeyden sırasıyla {aK} m, {aL} m ve {aM} m derinde görünüyor. Tanklardaki sıvıların gerçek derinlikleri h<sub>K</sub>, h<sub>L</sub> ve h<sub>M</sub> arasındaki ilişki nedir? (n<sub>hava</sub> = 1)",
          "In a factory, tanks K, L and M hold transparent liquids with refractive indices n<sub>K</sub> = {nK}, n<sub>L</sub> = {nL} and n<sub>M</sub> = {nM}. A worker looks perpendicular to the surface at marks on the tank floors; the marks appear {aK} m, {aL} m and {aM} m below the surface. How are the real depths h<sub>K</sub>, h<sub>L</sub> and h<sub>M</sub> of the liquids related? (n<sub>air</sub> = 1)",
          "In einer Fabrik enthalten die Tanks K, L und M durchsichtige Flüssigkeiten mit n<sub>K</sub> = {nK}, n<sub>L</sub> = {nL} und n<sub>M</sub> = {nM}. Ein Arbeiter blickt senkrecht auf Markierungen am Tankboden; sie erscheinen {aK} m, {aL} m und {aM} m unter der Oberfläche. Wie verhalten sich die wahren Tiefen h<sub>K</sub>, h<sub>L</sub> und h<sub>M</sub> der Flüssigkeiten? (n<sub>Luft</sub> = 1)"),
        steps: T(
          ["Havadan dik bakışta görünür derinlik h' = h / n, buradan gerçek derinlik h = h' · n.", "h<sub>K</sub> = {aK} · {nK} = {gK:2} m; h<sub>L</sub> = {aL} · {nL} = {gL:2} m; h<sub>M</sub> = {aM} · {nM} = {gM:2} m.", "Değerler büyükten küçüğe sıralanır; en derin görünen tank en derin tank olmak zorunda değildir."],
          ["Viewed perpendicularly from air the apparent depth is h' = h / n, so the real depth is h = h' · n.", "h<sub>K</sub> = {aK} · {nK} = {gK:2} m; h<sub>L</sub> = {aL} · {nL} = {gL:2} m; h<sub>M</sub> = {aM} · {nM} = {gM:2} m.", "Order the values from largest to smallest; the tank that looks deepest need not be the deepest."],
          ["Senkrecht aus Luft gesehen gilt h' = h / n, also wahre Tiefe h = h' · n.", "h<sub>K</sub> = {aK} · {nK} = {gK:2} m; h<sub>L</sub> = {aL} · {nL} = {gL:2} m; h<sub>M</sub> = {aM} · {nM} = {gM:2} m.", "Die Werte werden der Größe nach geordnet; der am tiefsten wirkende Tank ist nicht unbedingt der tiefste."]),
        figure: (v, f) => {
          const s = f.svg(380, 232), top = 40, H = 140;
          [["K", 14, v.aK, v.nK, "liq"], ["L", 132, v.aL, v.nL, "liq2"], ["M", 250, v.aM, v.nM, "liq3"]].forEach(([lb, x, a, n, cls]) => {
            const yb = top + H, lh = 120, ya = yb - lh + lh / n;
            s.add(f.vessel(x, top, 62, H, lh, cls), f.circle(x + 31, Math.min(ya, yb - 8), 4, "ghost"), f.circle(x + 31, yb - 5, 4, "obj"), f.dimV(x + 68, yb - lh, Math.min(ya, yb - 8), f.n(a) + " m", false),
              f.text(x + 31, yb - lh + 12, "n = " + f.n(n), { size: 11, halo: true }), f.text(x + 31, yb + 14, lb, { cls: "b" }), f.arrow(x + 31, 8, x + 31, top - 4, "thin", 6),
              f.text(x + 36, yb - 12, "?", { a: "start", cls: "b", size: 11, halo: true }));
          });
          s.add(f.text(190, 206, f.t({ tr: "kesikli: görünür yer; dolu: gerçek yer (derinlik = ?)", en: "dashed: apparent position; solid: real position (depth = ?)", de: "gestrichelt: scheinbare Lage; voll: wahre Lage (Tiefe = ?)" }), { size: 11, cls: "mut", halo: true }),
            f.text(190, 222, f.t({ tr: "Şekil ölçekli değildir.", en: "Not to scale.", de: "Nicht maßstäblich." }), { size: 11, cls: "mut", halo: true }));
          return s;
        },
      },
    ],
  });

  // ---------- 3) Sınır açısı ve tam yansıma — yargı ----------
  // X'ten Y'ye: n_X > n_Y ise normalden uzaklaşır; tam yansıma için n_X > n_Y ve sin(gelme) > n_Y / n_X.
  add({
    id: "fiz11-sinir-acisi-yargi", grade: 10, level: 3,
    outcome: "FİZ.11.3.5",
    vars: {
      // s2 = 1: II. yargı doğru olacak biçimde (X daha kırıcı, büyük gelme açısı) seçilir; s2 = 0: rastgele
      // sıra ve açı, ama tam yansıma olmayan durumlar (açı küçük ya da ışık az kırıcı ortamdan geliyor).
      // Böylece II. yargının doğru olduğu sorular da yeterince sık çıkar.
      // s4: III. yargıda sorulan oranın yönü (1: v_Y / v_X, 0: v_X / v_Y); s3: verilen oran doğru mu.
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] }, s4: { values: [0, 1] },
      iU: { values: [1, 2, 3, 4, 5, 6] }, iV: { values: [1, 2, 3, 4, 5, 6] },
      nU: "pick(iU, 1.2, 1.3, 1.33, 1.5, 1.6, 2)", nV: "pick(iV, 1.2, 1.3, 1.33, 1.5, 1.6, 2)",
      nX: "if(s2, max(nU, nV), nU)", nY: "if(s2, min(nU, nV), nV)",
      k: { values: [1, 2, 3, 4, 5] },
      a: "if(s2, pick(k, 45, 53, 60, 45, 60), pick(k, 30, 37, 45, 53, 60))",
      sa: "if(s2, pick(k, 0.71, 0.8, 0.87, 0.71, 0.87), pick(k, 0.5, 0.6, 0.71, 0.8, 0.87))",
      rt: "if(s4, nX / nY, nY / nX)",     // sorulan oranın doğru değeri (v = c / n)
      p: "if(s3 == s4, nX, nY)", q: "if(s3 == s4, nY, nX)",
    },
    figure: (v, f) => {
      const s = f.svg(340, 200), yb = 100, xe = 170, t = (v.a * Math.PI) / 180, L = 80;
      s.add(f.rect(30, yb, 280, 85, "liq"), f.line(30, yb, 310, yb, "ln thick"), f.dashed(xe, 14, xe, 190), f.arrow(xe - L * Math.sin(t), yb - L * Math.cos(t), xe, yb, "acc", 8),
        f.text(xe - 14, yb - 34, v.a + "°", { a: "end", size: 11, cls: "mut", halo: true }), f.text(36, 24, "X: n = " + f.n(v.nX), { a: "start", halo: true }), f.text(36, 176, "Y: n = " + f.n(v.nY), { a: "start", cls: "b", halo: true }),
        f.text(xe + 40, yb - 36, "?", { cls: "b", halo: true }));
      return s;
    },
    // Gelme açısı sınır açısına eşit olmasın (ışın yüzeyi yalar; belirsiz durum).
    // s2 = 1: II. yargı doğru (tam yansıma olur); s2 = 0: yanlış (açı küçük ya da ışık az kırıcıdan geliyor).
    where: ["iU != iV", "nX < nY or abs(sa - nY / nX) > 0.025", "if(s2, nX > nY and sa > nY / nX, not (nX > nY and sa > nY / nX))"],
    statements: [
      {
        text: T(
          "Işık X ortamından Y ortamına geçerken {if:s1|normalden uzaklaşarak|normale yaklaşarak} kırılır.",
          "When the light passes from X into Y it is refracted {if:s1|away from|towards} the normal.",
          "Beim Übergang von X nach Y wird das Licht {if:s1|vom Lot weg|zum Lot hin} gebrochen.",
        ),
        truth: "if(s1, nX > nY, nX < nY)",
      },
      {
        text: T(
          "Ara yüzeye X ortamından {a}° gelme açısıyla gelen ışık tam yansımaya uğrar.",
          "Light reaching the boundary from X at an angle of incidence of {a}° undergoes total internal reflection.",
          "Licht, das aus X unter einem Einfallswinkel von {a}° auf die Grenzfläche trifft, wird totalreflektiert.",
        ),
        truth: "nX > nY and sa > nY / nX",
      },
      {
        text: T(
          "Işığın {if:s4|Y|X} ortamındaki hızının {if:s4|X|Y} ortamındaki hızına oranı v<sub>{if:s4|Y|X}</sub> / v<sub>{if:s4|X|Y}</sub> = {p} / {q} olur.",
          "The ratio of the speed of light in {if:s4|Y|X} to that in {if:s4|X|Y} is v<sub>{if:s4|Y|X}</sub> / v<sub>{if:s4|X|Y}</sub> = {p} / {q}.",
          "Für das Verhältnis der Lichtgeschwindigkeiten in {if:s4|Y|X} und {if:s4|X|Y} gilt v<sub>{if:s4|Y|X}</sub> / v<sub>{if:s4|X|Y}</sub> = {p} / {q}.",
        ),
        truth: "s3",
      },
    ],
    text: T(
      "X ve Y saydam ortamlarının kırıcılık indisleri n<sub>X</sub> = {nX} ve n<sub>Y</sub> = {nY} değerindedir. X ortamında ilerleyen tek renkli bir ışık, X–Y ara yüzeyine geliyor. (sin 30° = 0,5; sin 37° = 0,6; sin 45° ≈ 0,71; sin 53° = 0,8; sin 60° ≈ 0,87) Buna göre,",
      "Transparent media X and Y have refractive indices n<sub>X</sub> = {nX} and n<sub>Y</sub> = {nY}. Monochromatic light travelling in X reaches the X–Y boundary. (sin 30° = 0.5; sin 37° = 0.6; sin 45° ≈ 0.71; sin 53° = 0.8; sin 60° ≈ 0.87)",
      "Die durchsichtigen Medien X und Y haben die Brechungsindizes n<sub>X</sub> = {nX} und n<sub>Y</sub> = {nY}. Einfarbiges Licht, das sich in X ausbreitet, trifft auf die Grenzfläche X–Y. (sin 30° = 0,5; sin 37° = 0,6; sin 45° ≈ 0,71; sin 53° = 0,8; sin 60° ≈ 0,87)",
    ),
    // Kurgular: sınır açısı ve tam yansıma; fiber kablo, süs havuzundaki lamba, kuyumcunun taşları, dik açılı prizma.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: undefined,
    },
    scenarios: [
      {}, // 1: X–Y ara yüzeyi (ana şablon)
      { // 2: fiber optik kablo; çekirdek ve kılıf
        vars: {
          s1: { values: [0, 1] }, s3: { values: [0, 1] },
          i1: { values: [1, 2, 3, 4] }, n1: "pick(i1, 1.5, 1.6, 1.8, 2)",
          i2: { values: [1, 2, 3, 4] }, n2: "pick(i2, 1.2, 1.35, 1.44, 1.5)",
          i3: { values: [1, 2, 3, 4] }, n3: "pick(i3, 1.2, 1.35, 1.44, 1.5)",
          k: { values: [1, 2, 3, 4] }, a: "pick(k, 37, 45, 53, 60)", sa: "pick(k, 0.6, 0.71, 0.8, 0.87)",
        },
        where: ["n2 < n1", "n3 < n1", "i3 != i2", "abs(sa - n2 / n1) > 0.025"],
        statements: [
          { text: T("Çekirdek–kılıf ara yüzeyi için sınır açısının sinüsü {=if(s1, n2 / n1, 1 / n1):2} olur.", "For the core–cladding boundary the sine of the critical angle is {=if(s1, n2 / n1, 1 / n1):2}.", "Für die Grenzfläche Kern–Mantel beträgt der Sinus des Grenzwinkels {=if(s1, n2 / n1, 1 / n1):2}."), truth: "s1" },
          { text: T("Çekirdekte ilerleyip kılıf yüzeyine {a}° gelme açısıyla gelen ışın tam yansıyarak çekirdekte kalır.", "Light travelling in the core that meets the cladding at an angle of incidence of {a}° is totally reflected and stays in the core.", "Licht im Kern, das unter einem Einfallswinkel von {a}° auf den Mantel trifft, wird totalreflektiert und bleibt im Kern."), truth: "sa > n2 / n1" },
          { text: T("Kılıf, kırıcılık indisi {n3} olan bir malzemeyle değiştirilirse çekirdek–kılıf yüzeyindeki sınır açısı {if:s3|büyür|küçülür}.", "If the cladding is replaced by a material of refractive index {n3}, the critical angle at the core–cladding boundary {if:s3|increases|decreases}.", "Wird der Mantel durch ein Material mit dem Brechungsindex {n3} ersetzt, wird der Grenzwinkel an der Grenzfläche Kern–Mantel {if:s3|größer|kleiner}."), truth: "if(s3, n3 > n2, n3 < n2)" },
        ],
        text: T(
          "Bir fiber optik kablonun çekirdeğinin kırıcılık indisi n<sub>1</sub> = {n1}, çekirdeği saran kılıfınki ise n<sub>2</sub> = {n2} değerindedir. (sin 37° = 0,6; sin 45° ≈ 0,71; sin 53° = 0,8; sin 60° ≈ 0,87) Buna göre,",
          "The core of an optical fibre has refractive index n<sub>1</sub> = {n1}; the cladding around it has n<sub>2</sub> = {n2}. (sin 37° = 0.6; sin 45° ≈ 0.71; sin 53° = 0.8; sin 60° ≈ 0.87)",
          "Der Kern eines Lichtleiters hat den Brechungsindex n<sub>1</sub> = {n1}, der umgebende Mantel n<sub>2</sub> = {n2}. (sin 37° = 0,6; sin 45° ≈ 0,71; sin 53° = 0,8; sin 60° ≈ 0,87)"),
        figure: (v, f) => {
          const s = f.svg(340, 160), x0 = 20, x1 = 320, yt = 56, yb = 104, r = Math.PI / 180, dx = (yb - yt) * Math.tan(v.a * r);
          s.add(f.rect(x0, 26, x1 - x0, yt - 26, "obj"), f.rect(x0, yb, x1 - x0, 134 - yb, "obj"), f.rect(x0, yt, x1 - x0, yb - yt, "liq"), f.line(x0, yt, x1, yt), f.line(x0, yb, x1, yb));
          let x = x0 + 30, y = yt, up = false;
          const pts = [[x, y]];
          while (x + dx < x1 - 10) { x += dx; y = up ? yt : yb; up = !up; pts.push([x, y]); }
          pts.unshift([x0, yt + (yb - yt) * 0]);
          pts[0] = [x0, (pts[1][1] === yb ? yt : yb)];
          for (let i = 0; i + 1 < pts.length; i++) s.add(i === 0 ? f.arrow(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], "acc", 7) : f.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], "acc"));
          const q = pts[2] || pts[1];
          s.add(f.dashed(q[0], q[1] === yb ? yb + 18 : yt - 18, q[0], q[1] === yb ? yt + 6 : yb - 6),
            f.text(q[0] + 8, q[1] === yb ? yb - 12 : yt + 12, f.$("a") + "°", { a: "start", size: 11, halo: true }),
            f.text(x1 - 6, 41, f.t({ tr: "kılıf", en: "cladding", de: "Mantel" }) + ": n₂ = " + f.$("n2"), { a: "end", size: 11, halo: true }),
            f.text(x1 - 6, 120, f.t({ tr: "kılıf", en: "cladding", de: "Mantel" }) + ": n₂ = " + f.$("n2"), { a: "end", size: 11, halo: true }),
            f.text(x0 + 4, 150, f.t({ tr: "çekirdek", en: "core", de: "Kern" }) + ": n₁ = " + f.$("n1"), { a: "start", size: 11, halo: true }));
          return s;
        },
        steps: T(
          ["I. Işık çekirdekten (büyük n) kılıfa (küçük n) geçerken sınır açısı: sin θ<sub>s</sub> = n<sub>2</sub> / n<sub>1</sub> = {n2} / {n1} = {=n2/n1:2}. Yargıdaki değer {=if(s1, n2 / n1, 1 / n1):2} → I. yargı {if:s1|doğru|yanlış}{if:s1||; 1 / n<sub>1</sub> çekirdek–hava yüzeyi içindir}.", "II. sin {a}° = {sa}; {if:sa > n2 / n1|bu değer sınır değerinden ({=n2/n1:2}) büyük, gelme açısı sınır açısını aşar → tam yansıma olur|bu değer sınır değerinden ({=n2/n1:2}) küçük, ışın kılıfa kırılarak geçer}. II. yargı {if:sa > n2 / n1|doğru|yanlış}.", "III. sin θ<sub>s</sub> = n<sub>kılıf</sub> / n<sub>1</sub>: kılıfın indisi {n2} yerine {n3} olunca sınır açısı {if:n3 > n2|büyür|küçülür}. III. yargı {if:if(s3, n3 > n2, n3 < n2)|doğru|yanlış}."],
          ["I. From the core (larger n) to the cladding (smaller n) the critical angle is given by sin θ<sub>c</sub> = n<sub>2</sub> / n<sub>1</sub> = {n2} / {n1} = {=n2/n1:2}. The statement gives {=if(s1, n2 / n1, 1 / n1):2} → statement I is {if:s1|true|false}{if:s1||; 1 / n<sub>1</sub> belongs to a core–air boundary}.", "II. sin {a}° = {sa}; {if:sa > n2 / n1|this exceeds {=n2/n1:2}, the angle of incidence is above the critical angle → total reflection|this is below {=n2/n1:2}, the light is refracted into the cladding}. Statement II is {if:sa > n2 / n1|true|false}.", "III. sin θ<sub>c</sub> = n<sub>cladding</sub> / n<sub>1</sub>: the cladding index goes from {n2} to {n3}, so the critical angle {if:n3 > n2|increases|decreases}. Statement III is {if:if(s3, n3 > n2, n3 < n2)|true|false}."],
          ["I. Vom Kern (größeres n) in den Mantel (kleineres n) gilt für den Grenzwinkel sin θ<sub>g</sub> = n<sub>2</sub> / n<sub>1</sub> = {n2} / {n1} = {=n2/n1:2}. In der Aussage steht {=if(s1, n2 / n1, 1 / n1):2} → Aussage I ist {if:s1|richtig|falsch}{if:s1||; 1 / n<sub>1</sub> gilt für die Grenzfläche Kern–Luft}.", "II. sin {a}° = {sa}; {if:sa > n2 / n1|das ist größer als {=n2/n1:2}, der Einfallswinkel übersteigt den Grenzwinkel → Totalreflexion|das ist kleiner als {=n2/n1:2}, das Licht wird in den Mantel gebrochen}. Aussage II ist {if:sa > n2 / n1|richtig|falsch}.", "III. sin θ<sub>g</sub> = n<sub>Mantel</sub> / n<sub>1</sub>: Der Mantelindex ändert sich von {n2} auf {n3}, also wird der Grenzwinkel {if:n3 > n2|größer|kleiner}. Aussage III ist {if:if(s3, n3 > n2, n3 < n2)|richtig|falsch}."]),
      },
      { // 3: süs havuzunun dibindeki lamba; ışığın çıktığı daire, yağ tabakası
        vars: {
          s2: { values: [0, 1] }, s3: { values: [0, 1] },
          k: { values: [0, 1, 2] }, n: "pick(k + 1, 1.25, 5 / 3, sqrt(2))", sc: "pick(k + 1, 0.8, 0.6, sqrt(2) / 2)", tn: "pick(k + 1, 4 / 3, 3 / 4, 1)",
          h: { values: [0.6, 0.9, 1.2, 1.5, 1.8, 2.4] }, r: "h * tn", rw: "h / tn",
          j: { values: [1, 2, 3, 4, 5] }, a: "pick(j, 30, 37, 45, 53, 60)", sa: "pick(j, 0.5, 0.6, sqrt(2) / 2, 0.8, 0.87)",
          no: { values: [1.2, 1.45, 1.5, 1.6] },
        },
        where: ["abs(sa - sc) > 0.025", "s2 or k != 2"],
        statements: [
          { text: T("Lambadan çıkıp yüzeye {a}° gelme açısıyla gelen ışın havaya geçer.", "A ray from the lamp that reaches the surface at an angle of incidence of {a}° passes into the air.", "Ein Strahl der Lampe, der unter einem Einfallswinkel von {a}° auf die Oberfläche trifft, tritt in die Luft aus."), truth: "sa < sc" },
          { text: T("Lambanın havaya çıkan ışınları yüzeyde, lambanın tam üstündeki noktayı merkez alan {=if(s2, r, rw):2} m yarıçaplı bir dairenin içinden çıkar.", "The lamp's rays that reach the air leave the surface through a circle of radius {=if(s2, r, rw):2} m centred directly above the lamp.", "Die in die Luft austretenden Strahlen der Lampe verlassen die Oberfläche durch einen Kreis mit dem Radius {=if(s2, r, rw):2} m, dessen Mittelpunkt genau über der Lampe liegt."), truth: "s2" },
          { text: T("Sıvının üzerine kırıcılık indisi {no} olan ince bir yağ tabakası yayılırsa, ışığın sıvı yüzeyinde çıkabildiği dairenin yarıçapı {if:s3|değişmez|{if:no > n|küçülür|büyür}}.", "If a thin layer of oil with refractive index {no} spreads over the liquid, the radius of the circle through which light can leave the liquid surface {if:s3|does not change|{if:no > n|decreases|increases}}.", "Breitet sich eine dünne Ölschicht mit dem Brechungsindex {no} auf der Flüssigkeit aus, {if:s3|ändert sich der Radius des Kreises, durch den Licht die Flüssigkeitsoberfläche verlassen kann, nicht|{if:no > n|wird der Radius des Kreises, durch den Licht die Flüssigkeitsoberfläche verlassen kann, kleiner|wird der Radius des Kreises, durch den Licht die Flüssigkeitsoberfläche verlassen kann, größer}}."), truth: "s3" },
        ],
        text: T(
          "Bir süs havuzunun dibinde, yüzeyden {h} m derinde noktasal bir lamba vardır. Havuzdaki saydam sıvının kırıcılık indisi n = {if:k == 2|√2|{if:k|5/3|1,25}} olarak verilmiştir. (n<sub>hava</sub> = 1; sin 30° = 0,5; sin 37° = 0,6; sin 45° = √2/2; sin 53° = 0,8; sin 60° ≈ 0,87) Buna göre,",
          "A point lamp lies at the bottom of an ornamental pool, {h} m below the surface. The refractive index of the transparent liquid in the pool is n = {if:k == 2|√2|{if:k|5/3|1.25}}. (n<sub>air</sub> = 1; sin 30° = 0.5; sin 37° = 0.6; sin 45° = √2/2; sin 53° = 0.8; sin 60° ≈ 0.87)",
          "Am Boden eines Zierbeckens liegt {h} m unter der Oberfläche eine punktförmige Lampe. Die durchsichtige Flüssigkeit im Becken hat den Brechungsindex n = {if:k == 2|√2|{if:k|5/3|1,25}}. (n<sub>Luft</sub> = 1; sin 30° = 0,5; sin 37° = 0,6; sin 45° = √2/2; sin 53° = 0,8; sin 60° ≈ 0,87)"),
        figure: (v, f) => {
          const s = f.svg(300, 150), cx = 150, ys = 40, yb = 130, rr = Math.min(120, (yb - ys) * v.tn);
          s.add(f.rect(20, ys, 260, yb - ys, "liq"), f.line(20, ys, 280, ys), f.line(20, yb, 280, yb));
          s.add(f.dashed(cx - rr, ys, cx, yb), f.dashed(cx + rr, ys, cx, yb), f.line(cx - rr, ys - 4, cx + rr, ys - 4, "acc"), f.circle(cx, yb - 6, 6, "lamp"));
          s.add(f.dimV(30, ys, yb, f.$("h") + " m", false));
          return s;
        },
        steps: T(
          ["Sınır açısı: sin c = 1 / n = {if:k == 2|√2/2|{sc}} → c = {if:k == 2|45|{if:k|37|53}}°. Gelme açısı c'den küçük olan ışınlar havaya çıkar, büyük olanlar tam yansır.", "I. sin {a}° {if:sa < sc|&lt;|&gt;} sin c olduğundan ışın {if:sa < sc|havaya geçer → I. yargı doğru|tam yansır → I. yargı yanlış}.", "II. Çıkış dairesinin kenarındaki ışın düşeyle c açısı yapar: r = h · tan c = {h} · {if:k == 2|1|{if:k|3/4|4/3}} = {r:2} m. Yargıdaki değer {=if(s2, r, rw):2} m → II. yargı {if:s2|doğru|yanlış}.", "III. Her ara yüzeyde n · sin θ korunur; ışının havaya çıkması için yine n · sin a &lt; 1 olmalıdır. İnce yağ tabakası bu koşulu, dolayısıyla dairenin yarıçapını değiştirmez → III. yargı {if:s3|doğru|yanlış}."],
          ["Critical angle: sin c = 1 / n = {if:k == 2|√2/2|{sc}} → c = {if:k == 2|45|{if:k|37|53}}°. Rays with an angle of incidence below c leave; those above c are totally reflected.", "I. sin {a}° {if:sa < sc|&lt;|&gt;} sin c, so the ray {if:sa < sc|passes into the air → statement I is true|is totally reflected → statement I is false}.", "II. The ray at the edge of the exit circle makes angle c with the vertical: r = h · tan c = {h} · {if:k == 2|1|{if:k|3/4|4/3}} = {r:2} m. The statement gives {=if(s2, r, rw):2} m → statement II is {if:s2|true|false}.", "III. n · sin θ is conserved at every boundary; to reach the air we still need n · sin a &lt; 1. A thin oil layer does not change this condition, so the radius stays the same → statement III is {if:s3|true|false}."],
          ["Grenzwinkel: sin c = 1 / n = {if:k == 2|√2/2|{sc}} → c = {if:k == 2|45|{if:k|37|53}}°. Strahlen mit Einfallswinkel unter c treten aus, solche darüber werden totalreflektiert.", "I. sin {a}° {if:sa < sc|&lt;|&gt;} sin c, also {if:sa < sc|tritt der Strahl aus → Aussage I ist richtig|wird der Strahl totalreflektiert → Aussage I ist falsch}.", "II. Der Randstrahl des Austrittskreises bildet mit der Senkrechten den Winkel c: r = h · tan c = {h} · {if:k == 2|1|{if:k|3/4|4/3}} = {r:2} m. In der Aussage steht {=if(s2, r, rw):2} m → Aussage II ist {if:s2|richtig|falsch}.", "III. An jeder Grenzfläche bleibt n · sin θ erhalten; zum Austritt in die Luft muss weiterhin n · sin a &lt; 1 gelten. Eine dünne Ölschicht ändert diese Bedingung und damit den Radius nicht → Aussage III ist {if:s3|richtig|falsch}."]),
      },
      { // 4: kuyumcunun iki taşı; sınır açılarının karşılaştırılması
        vars: {
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
          iX: { values: [1, 2, 3, 4, 5] }, iY: { values: [1, 2, 3, 4, 5] },
          nX: "pick(iX, 1.5, 1.6, 1.8, 2, 2.4)", nY: "pick(iY, 1.5, 1.6, 1.8, 2, 2.4)",
          j: { values: [1, 2, 3, 4, 5] }, a: "pick(j, 30, 37, 45, 53, 60)", sa: "pick(j, 0.5, 0.6, 0.71, 0.8, 0.87)",
        },
        where: ["iX != iY", "abs(sa - 1 / nX) > 0.025"],
        statements: [
          { text: T("X'in havaya göre sınır açısı, Y'ninkinden {if:s1|küçüktür|büyüktür}.", "The critical angle of X with respect to air is {if:s1|smaller|larger} than that of Y.", "Der Grenzwinkel von X gegen Luft ist {if:s1|kleiner|größer} als der von Y."), truth: "if(s1, nX > nY, nX < nY)" },
          { text: T("X'in içinden X–hava yüzeyine {a}° gelme açısıyla gelen ışın {if:s2|tam yansır|kırılarak havaya geçer}.", "Light inside X reaching the X–air surface at an angle of incidence of {a}° {if:s2|is totally reflected|is refracted into the air}.", "Licht in X, das unter einem Einfallswinkel von {a}° auf die Grenzfläche X–Luft trifft, {if:s2|wird totalreflektiert|wird in die Luft gebrochen}."), truth: "if(s2, sa > 1 / nX, sa < 1 / nX)" },
          { text: T("X ve Y birbirine yapıştırılırsa {if:s3|Y'den X'e|X'ten Y'ye} geçmeye çalışan ışın, gelme açısı ne olursa olsun tam yansımaya uğramaz.", "If X and Y are glued together, light trying to pass from {if:s3|Y into X|X into Y} is never totally reflected, whatever the angle of incidence.", "Werden X und Y zusammengeklebt, wird Licht, das von {if:s3|Y nach X|X nach Y} übergehen will, bei keinem Einfallswinkel totalreflektiert."), truth: "if(s3, nY < nX, nX < nY)" },
        ],
        text: T(
          "Bir kuyumcu, saydam X ve Y taşlarının kırıcılık indislerini n<sub>X</sub> = {nX} ve n<sub>Y</sub> = {nY} olarak ölçüyor. (n<sub>hava</sub> = 1; sin 30° = 0,5; sin 37° = 0,6; sin 45° ≈ 0,71; sin 53° = 0,8; sin 60° ≈ 0,87) Buna göre,",
          "A jeweller measures the refractive indices of the transparent stones X and Y as n<sub>X</sub> = {nX} and n<sub>Y</sub> = {nY}. (n<sub>air</sub> = 1; sin 30° = 0.5; sin 37° = 0.6; sin 45° ≈ 0.71; sin 53° = 0.8; sin 60° ≈ 0.87)",
          "Ein Juwelier misst die Brechungsindizes der durchsichtigen Steine X und Y zu n<sub>X</sub> = {nX} und n<sub>Y</sub> = {nY}. (n<sub>Luft</sub> = 1; sin 30° = 0,5; sin 37° = 0,6; sin 45° ≈ 0,71; sin 53° = 0,8; sin 60° ≈ 0,87)"),
        figure: (v, f) => {
          const s = f.svg(340, 190), r = Math.PI / 180;
          const gem = (cx, nm, nv) => {
            s.add(f.poly([[cx - 52, 70], [cx - 26, 40], [cx + 26, 40], [cx + 52, 70], [cx, 138]], "obj"), f.line(cx - 52, 70, cx + 52, 70, "thin"), f.line(cx - 26, 40, cx, 138, "thin"), f.line(cx + 26, 40, cx, 138, "thin"));
            s.add(f.text(cx, 152, nm + ": n = " + f.$(nv), { size: 11, halo: true }));
          };
          gem(88, "X", "nX"); gem(252, "Y", "nY");
          const px = 88, py = 40, L = 52, a = v.a * r;
          s.add(f.dashed(px, py - 22, px, py + 22), f.arrow(px - L * Math.sin(a) * 0.9, py + L * Math.cos(a) * 0.9 + 20 > 120 ? 120 : py + 28, px, py, "acc", 8),
            f.arrow(px, py, px + 34 * Math.sin(a), py - 34 * Math.cos(a), "ghost", 7));
          s.add(f.text(px + 8, py + 22, f.$("a") + "°", { a: "start", size: 11, halo: true }), f.text(170, 176, f.t({ tr: "ışın X'ten havaya çıkmaya çalışıyor", en: "the ray tries to leave X into air", de: "der Strahl will aus X in die Luft" }), { size: 10, cls: "mut", halo: true }));
          return s;
        },
        steps: T(
          ["I. Havaya göre sınır açısı: sin θ<sub>s</sub> = 1 / n. n büyüdükçe sınır açısı küçülür: sin θ<sub>X</sub> = {=1/nX:2}, sin θ<sub>Y</sub> = {=1/nY:2} → X'in sınır açısı {if:nX > nY|küçüktür|büyüktür}. I. yargı {if:if(s1, nX > nY, nX < nY)|doğru|yanlış}.", "II. sin {a}° = {sa}, sin θ<sub>X</sub> = {=1/nX:2}: {if:sa > 1 / nX|gelme açısı sınır açısından büyük → tam yansıma|gelme açısı sınır açısından küçük → ışın havaya kırılır}. II. yargı {if:if(s2, sa > 1 / nX, sa < 1 / nX)|doğru|yanlış}.", "III. Tam yansıma yalnız kırıcılık indisi büyük ortamdan küçük ortama geçişte olabilir. {if:s3|Y'den X'e|X'ten Y'ye} geçişte {if:s3|n<sub>Y</sub> = {nY}, n<sub>X</sub> = {nX}|n<sub>X</sub> = {nX}, n<sub>Y</sub> = {nY}}; III. yargı {if:if(s3, nY < nX, nX < nY)|doğru (ışın küçükten büyüğe geçiyor)|yanlış (ışın büyükten küçüğe geçiyor, yeterince büyük açıda tam yansır)}."],
          ["I. Critical angle with respect to air: sin θ<sub>c</sub> = 1 / n. The larger n, the smaller the critical angle: sin θ<sub>X</sub> = {=1/nX:2}, sin θ<sub>Y</sub> = {=1/nY:2} → the critical angle of X is {if:nX > nY|smaller|larger}. Statement I is {if:if(s1, nX > nY, nX < nY)|true|false}.", "II. sin {a}° = {sa}, sin θ<sub>X</sub> = {=1/nX:2}: {if:sa > 1 / nX|the angle of incidence exceeds the critical angle → total reflection|the angle of incidence is below the critical angle → the ray is refracted into the air}. Statement II is {if:if(s2, sa > 1 / nX, sa < 1 / nX)|true|false}.", "III. Total reflection can only happen going from a larger to a smaller refractive index. From {if:s3|Y to X|X to Y}: {if:s3|n<sub>Y</sub> = {nY}, n<sub>X</sub> = {nX}|n<sub>X</sub> = {nX}, n<sub>Y</sub> = {nY}}; statement III is {if:if(s3, nY < nX, nX < nY)|true (the light goes from smaller to larger n)|false (the light goes from larger to smaller n and is totally reflected at large enough angles)}."],
          ["I. Grenzwinkel gegen Luft: sin θ<sub>g</sub> = 1 / n. Je größer n, desto kleiner der Grenzwinkel: sin θ<sub>X</sub> = {=1/nX:2}, sin θ<sub>Y</sub> = {=1/nY:2} → der Grenzwinkel von X ist {if:nX > nY|kleiner|größer}. Aussage I ist {if:if(s1, nX > nY, nX < nY)|richtig|falsch}.", "II. sin {a}° = {sa}, sin θ<sub>X</sub> = {=1/nX:2}: {if:sa > 1 / nX|Einfallswinkel größer als der Grenzwinkel → Totalreflexion|Einfallswinkel kleiner als der Grenzwinkel → der Strahl wird in die Luft gebrochen}. Aussage II ist {if:if(s2, sa > 1 / nX, sa < 1 / nX)|richtig|falsch}.", "III. Totalreflexion ist nur beim Übergang vom größeren zum kleineren Brechungsindex möglich. Von {if:s3|Y nach X|X nach Y}: {if:s3|n<sub>Y</sub> = {nY}, n<sub>X</sub> = {nX}|n<sub>X</sub> = {nX}, n<sub>Y</sub> = {nY}}; Aussage III ist {if:if(s3, nY < nX, nX < nY)|richtig (das Licht geht vom kleineren zum größeren n)|falsch (das Licht geht vom größeren zum kleineren n und wird bei genügend großem Winkel totalreflektiert)}."]),
      },
      { // 5: kesiti ikizkenar dik üçgen olan prizma; havada ve sıvıda
        vars: {
          s2: { values: [0, 1] }, s3: { values: [0, 1] },
          i: { values: [1, 2, 3, 4, 5, 6, 7] }, n: "pick(i, 1.25, 1.3, 1.33, 1.5, 1.6, 1.7, 1.8)",
          j: { values: [1, 2, 3, 4, 5] }, nl: "pick(j, 1.2, 1.33, 1.4, 1.45, 1.5)",
        },
        where: ["abs(0.7071 - 1 / n) > 0.025", "abs(0.7071 - nl / n) > 0.025", "nl != n"],
        statements: [
          { text: T("Işın prizmanın hipotenüs yüzeyinde tam yansımaya uğrar.", "The ray is totally reflected at the hypotenuse face of the prism.", "Der Strahl wird an der Hypotenusenfläche des Prismas totalreflektiert."), truth: "0.7071 > 1 / n" },
          { text: T("Prizma, kırıcılık indisi {nl} olan saydam bir sıvının içine konursa ışın hipotenüs yüzeyinde {if:s2|tam yansımaya uğrar|kırılarak sıvıya geçer}.", "If the prism is placed in a transparent liquid of refractive index {nl}, the ray at the hypotenuse face {if:s2|is totally reflected|is refracted into the liquid}.", "Wird das Prisma in eine durchsichtige Flüssigkeit mit dem Brechungsindex {nl} gelegt, {if:s2|wird der Strahl an der Hypotenusenfläche totalreflektiert|wird der Strahl an der Hypotenusenfläche in die Flüssigkeit gebrochen}."), truth: "if(s2, 0.7071 > nl / n, 0.7071 < nl / n)" },
          { text: T("Işığın prizmadaki dalga boyu, havadaki dalga boyunun {=if(s3, 1 / n, n):2} katıdır.", "The wavelength of the light in the prism is {=if(s3, 1 / n, n):2} times its wavelength in air.", "Die Wellenlänge des Lichts im Prisma ist das {=if(s3, 1 / n, n):2}-Fache der Wellenlänge in Luft."), truth: "s3" },
        ],
        text: T(
          "Kesiti ikizkenar dik üçgen olan cam bir prizmanın kırıcılık indisi n = {n} değerindedir. Prizma havadayken tek renkli bir ışın, dik kenarlardan birine dik olarak giriyor ve şekildeki gibi hipotenüs yüzeyine 45° gelme açısıyla ulaşıyor. (n<sub>hava</sub> = 1; sin 45° ≈ 0,71) Buna göre,",
          "A glass prism whose cross-section is a right isosceles triangle has refractive index n = {n}. With the prism in air, a monochromatic ray enters one of the short faces perpendicularly and reaches the hypotenuse face at an angle of incidence of 45°, as shown. (n<sub>air</sub> = 1; sin 45° ≈ 0.71)",
          "Ein Glasprisma mit dem Querschnitt eines gleichschenklig-rechtwinkligen Dreiecks hat den Brechungsindex n = {n}. Das Prisma ist in Luft; ein einfarbiger Strahl tritt senkrecht in eine Kathetenfläche ein und trifft wie abgebildet unter 45° auf die Hypotenusenfläche. (n<sub>Luft</sub> = 1; sin 45° ≈ 0,71)"),
        figure: (v, f) => {
          const s = f.svg(280, 170), A = [70, 20], B = [70, 150], C = [200, 150], y = 110, xh = 70 + (y - 20);
          s.add(f.poly([A, B, C], "obj"), f.arrow(15, y, 68, y, "acc"), f.line(70, y, xh, y, "acc"), f.dashed(xh - 34, y + 34, xh + 34, y - 34));
          s.add(f.text(48, y - 8, f.t({ tr: "ışın", en: "ray", de: "Strahl" }), { size: 11, cls: "mut" }), f.text(xh - 22, y + 14, "45°", { a: "end", size: 11, halo: true }), f.text(135, 162, f.t({ tr: "prizma: n = ", en: "prism: n = ", de: "Prisma: n = " }) + f.n(v.n), { size: 12 }));
          return s;
        },
        steps: T(
          ["Dik giren ışın kırılmaz ve hipotenüse 45° ile gelir. Prizma–hava için sin θ<sub>s</sub> = 1 / n = 1 / {n} ≈ {=1/n:2}.", "I. sin 45° ≈ 0,71 {if:0.7071 > 1 / n|&gt;|&lt;} {=1/n:2} → {if:0.7071 > 1 / n|tam yansıma olur; I. yargı doğru|ışın havaya kırılır; I. yargı yanlış}.", "II. Prizma–sıvı için sin θ<sub>s</sub> = n<sub>sıvı</sub> / n = {nl} / {n} ≈ {=nl/n:2}{if:nl > n| (sıvının indisi daha büyük; tam yansıma hiç olmaz)|}. 0,71 {if:0.7071 > nl / n|&gt;|&lt;} {=nl/n:2} → ışın {if:0.7071 > nl / n|tam yansır|sıvıya geçer}; II. yargı {if:if(s2, 0.7071 > nl / n, 0.7071 < nl / n)|doğru|yanlış}.", "III. Frekans değişmez, hız v = c / n olur; λ = v / f olduğundan λ<sub>prizma</sub> = λ<sub>hava</sub> / n = {=1/n:2} · λ<sub>hava</sub>. III. yargı {if:s3|doğru|yanlış}."],
          ["The perpendicular ray is not refracted and meets the hypotenuse at 45°. For prism–air sin θ<sub>c</sub> = 1 / n = 1 / {n} ≈ {=1/n:2}.", "I. sin 45° ≈ 0.71 {if:0.7071 > 1 / n|&gt;|&lt;} {=1/n:2} → {if:0.7071 > 1 / n|total reflection; statement I is true|the ray is refracted into the air; statement I is false}.", "II. For prism–liquid sin θ<sub>c</sub> = n<sub>liquid</sub> / n = {nl} / {n} ≈ {=nl/n:2}{if:nl > n| (the liquid has the larger index; no total reflection at all)|}. 0.71 {if:0.7071 > nl / n|&gt;|&lt;} {=nl/n:2} → the ray {if:0.7071 > nl / n|is totally reflected|enters the liquid}; statement II is {if:if(s2, 0.7071 > nl / n, 0.7071 < nl / n)|true|false}.", "III. The frequency stays the same and the speed becomes v = c / n; since λ = v / f, λ<sub>prism</sub> = λ<sub>air</sub> / n = {=1/n:2} · λ<sub>air</sub>. Statement III is {if:s3|true|false}."],
          ["Der senkrecht eintretende Strahl wird nicht gebrochen und trifft unter 45° auf die Hypotenuse. Für Prisma–Luft gilt sin θ<sub>g</sub> = 1 / n = 1 / {n} ≈ {=1/n:2}.", "I. sin 45° ≈ 0,71 {if:0.7071 > 1 / n|&gt;|&lt;} {=1/n:2} → {if:0.7071 > 1 / n|Totalreflexion; Aussage I ist richtig|der Strahl wird in die Luft gebrochen; Aussage I ist falsch}.", "II. Für Prisma–Flüssigkeit gilt sin θ<sub>g</sub> = n<sub>Fl</sub> / n = {nl} / {n} ≈ {=nl/n:2}{if:nl > n| (die Flüssigkeit hat den größeren Index; keine Totalreflexion)|}. 0,71 {if:0.7071 > nl / n|&gt;|&lt;} {=nl/n:2} → der Strahl {if:0.7071 > nl / n|wird totalreflektiert|tritt in die Flüssigkeit über}; Aussage II ist {if:if(s2, 0.7071 > nl / n, 0.7071 < nl / n)|richtig|falsch}.", "III. Die Frequenz bleibt gleich, die Geschwindigkeit wird v = c / n; wegen λ = v / f gilt λ<sub>Prisma</sub> = λ<sub>Luft</sub> / n = {=1/n:2} · λ<sub>Luft</sub>. Aussage III ist {if:s3|richtig|falsch}."]),
      },
    ],

  });

  // ---------- 4) Mercek: cisim–perde uzaklığı ve büyütmeden odak uzaklığı (çok adımlı) ----------
  // r = 1: görüntü {m} kat büyük (d' = m·d); r = 0: alev görüntünün {m} katı (d = m·d', küçük görüntü).
  // d + d' = L → küçük uzaklık L / (m + 1), büyük uzaklık m·L / (m + 1); 1/f = 1/d + 1/d' → f = m·L / (m + 1)²
  // (iki konumda da aynı f: mercek iki eşlenik konumda net görüntü verir).
  add({
    id: "fiz11-mercek-perde-odak", grade: 10, level: 3,
    outcome: "FİZ.11.3.10",
    vars: {
      r: { values: [0, 1] },
      m: { values: [1.25, 1.5, 2, 2.5, 3, 4, 5, 6] },
      L: { min: 30, max: 240, step: 1 },
      f: "m * L / ((m + 1) * (m + 1))",
      dO: "if(r, L / (m + 1), m * L / (m + 1))", // cisim uzaklığı d
      dI: "L - dO",                              // görüntü uzaklığı d'
      d1: "dO",                                  // cisim uzaklığını cevap vermek
      d2: "dI",                                  // görüntü uzaklığını cevap vermek
      d3: "L / 4",                               // büyütmeyi yok sayıp 2F–2F (d = d' = 2f) düşünmek
      d4: "m * L / ((m + 1) * (m - 1))",         // 1/f = 1/d − 1/d' (işaret hatası)
      d5: "2 * f",                               // f yerine 2f vermek
      d6: "L / ((m + 1) * (m + 1))",             // d · d' yerine küçük uzaklığın karesini kullanmak
    },
    where: ["f * 10 == round(f * 10)", "dO * 10 == round(dO * 10)", "f >= 6", "f <= 50", ...distinct(["f", "d1", "d2", "d3"], 1)],
    answer: "f", decimals: 1, unit: "cm",
    distractors: ["d1", "d2", "d4", "d3", "d5", "d6"],
    text: T(
      "Bir optik sırada mum ile perde arasındaki uzaklık {L} cm'dir. İnce kenarlı (yakınsak) bir mercek mum ile perde arasında kaydırılıyor. Mercek belli bir konuma gelince perdede mum alevinin ters ve net görüntüsü oluşuyor; {if:r|görüntünün boyu alevin boyunun {m} katıdır.|alevin boyu görüntünün boyunun {m} katıdır.} Merceğin odak uzaklığı kaç cm'dir?",
      "On an optical bench the distance between a candle and a screen is {L} cm. A thin converging lens is moved between them. At a certain position a sharp, inverted image of the flame appears on the screen; {if:r|the image is {m} times as tall as the flame.|the flame is {m} times as tall as the image.} What is the focal length of the lens, in cm?",
      "Auf einer optischen Bank sind Kerze und Schirm {L} cm voneinander entfernt. Eine dünne Sammellinse wird zwischen ihnen verschoben. An einer bestimmten Stelle entsteht auf dem Schirm ein scharfes, umgekehrtes Bild der Flamme; {if:r|das Bild ist {m}-mal so hoch wie die Flamme.|die Flamme ist {m}-mal so hoch wie das Bild.} Wie groß ist die Brennweite der Linse in cm?",
    ),
    figure: (v, f) => f.mercekSekli({ f: v.f, u: v.dO, noF: true, nesne: f.t({ tr: "mum", en: "candle", de: "Kerze" }), perde: true, du: "d", dv: "d′", dL: "L = " + v.L + " cm" }),
    // Kurgular: ince kenarlı mercek; iki eşlenik konum (Bessel), slayt projektörü, fotoğraf makinesinde netleme, büyüteç.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: undefined,
    },
    scenarios: [
      {}, // 1: mum–perde uzaklığı ve büyütme (ana şablon)
      { // 2: iki eşlenik konum yöntemi (mercek iki yerde net görüntü verir)
        vars: { L: { values: [40, 50, 60, 72, 80, 90, 100, 120] }, e: { min: 6, max: 90, step: 2 }, f: "(L * L - e * e) / (4 * L)", p1: "(L - e) / 2", p2: "(L + e) / 2" },
        where: ["e < L - 10", "f * 10 == round(f * 10)", "f >= 5"],
        answer: "f", decimals: 1, unit: "cm",
        distractors: ["(L - e) / 4", "(L + e) / 4", "L / 4", "(L * L - e * e) / (2 * L)", "e / 2", "(L - e) / 2", "f / 2", "(L + e) / 2"],
        text: T(
          "Bir öğrenci, aralarındaki uzaklık {L} cm olan bir ışık kaynağı ile perde arasına ince kenarlı bir mercek koyup merceği kaydırıyor. Perdede net görüntü merceğin iki farklı konumunda oluşuyor ve bu iki konum arasındaki uzaklık {e} cm ölçülüyor. Merceğin odak uzaklığı kaç cm'dir?",
          "A student places a thin converging lens between a light source and a screen that are {L} cm apart and slides it along. A sharp image appears on the screen at two different lens positions, which are measured to be {e} cm apart. What is the focal length of the lens, in cm?",
          "Ein Schüler stellt eine dünne Sammellinse zwischen eine Lichtquelle und einen Schirm im Abstand {L} cm und verschiebt sie. An zwei verschiedenen Linsenstellungen entsteht ein scharfes Bild; die beiden Stellungen liegen {e} cm auseinander. Wie groß ist die Brennweite der Linse in cm?"),
        figure: (v, f) => {
          const s = f.svg(330, 150), x0 = 30, x1 = 300, k = (x1 - x0) / v.L, a = x0 + v.p1 * k, b = x0 + v.p2 * k;
          s.add(f.line(x0 - 10, 80, x1 + 10, 80, "thin"), f.circle(x0, 62, 7, "lamp"), f.line(x0, 69, x0, 80), f.line(x1, 40, x1, 120, "screen"));
          [a, b].forEach((x, i) => s.add(f.path(`M${x},48 Q${x + 9},80 ${x},112 Q${x - 9},80 ${x},48`, i ? "ghost" : "obj"), f.text(x, 40, i ? "2" : "1", { size: 11 })));
          s.add(f.dimH(x0, x1, 136, f.$("L") + " cm"), f.dimH(a, b, 22, f.$("e") + " cm"));
          return s;
        },
        steps: T(
          ["Kaynak–perde uzaklığı sabitken cisim ve görüntü uzaklıkları yer değiştirebilir: bir konumda d, öbüründe {L} − d. Bu yüzden iki konum ortaya göre simetriktir.", "Konumlar: d₁ = ({L} − {e}) / 2 = {p1} cm ve d₂ = ({L} + {e}) / 2 = {p2} cm (kaynaktan).", "Birinci konumda d = {p1} cm, d' = {p2} cm: 1/f = 1/{p1} + 1/{p2} ⇒ f = {p1} · {p2} / {L} = {f} cm."],
          ["With the source–screen distance fixed, object and image distances can swap: d at one position, {L} − d at the other, so the two positions are symmetric about the middle.", "Positions: d₁ = ({L} − {e}) / 2 = {p1} cm and d₂ = ({L} + {e}) / 2 = {p2} cm (from the source).", "At the first position d = {p1} cm, d' = {p2} cm: 1/f = 1/{p1} + 1/{p2} ⇒ f = {p1} · {p2} / {L} = {f} cm."],
          ["Bei festem Abstand Quelle–Schirm können Gegenstands- und Bildweite vertauschen: g an der einen Stelle, {L} − g an der anderen; die Stellungen liegen symmetrisch zur Mitte.", "Stellungen: g₁ = ({L} − {e}) / 2 = {p1} cm und g₂ = ({L} + {e}) / 2 = {p2} cm (von der Quelle aus).", "In der ersten Stellung g = {p1} cm, b = {p2} cm: 1/f = 1/{p1} + 1/{p2} ⇒ f = {p1} · {p2} / {L} = {f} cm."]),
      },
      { // 3: slayt projektörü; duvardaki görüntünün boyundan odak uzaklığı
        figure: (v, f) => f.mercekSekli({ f: v.f, u: v.u, ho: 10, noF: true, nesne: f.t({ tr: "slayt " + f.n(v.w) + " cm", en: "slide " + f.n(v.w) + " cm", de: "Dia " + f.n(v.w) + " cm" }), perde: true, perdeEt: f.t({ tr: "duvar " + f.n(v.W) + " cm", en: "wall " + f.n(v.W) + " cm", de: "Wand " + f.n(v.W) + " cm" }), du: "d", dv: "d′ = " + v.v + " cm" }),
        vars: { f: { values: [8, 10, 12, 15, 16, 20] }, m: { values: [15, 19, 24, 29, 39, 49] }, w: { values: [2, 2.4, 3.6] }, v: "f * (m + 1)", W: "m * w", vm: "v / 100", u: "v / m" },
        where: ["v >= 150", "v <= 600", "(v / 10) == round(v / 10)"],
        answer: "f", decimals: 1, unit: "cm",
        distractors: ["v / m", "v / (m - 1)", "2 * f", "f / 2", "v / (m + 2)"],
        text: T(
          "Bir slayt projektöründe {w} cm boyundaki slaydın ince kenarlı mercekle oluşturulan net görüntüsü, mercekten {vm} m uzaktaki duvarda {W} cm boyunda görülüyor. Projektör merceğinin odak uzaklığı kaç cm'dir?",
          "In a slide projector, the sharp image of a slide {w} cm high, formed by a thin converging lens, appears {W} cm high on a wall {vm} m from the lens. What is the focal length of the projector lens, in cm?",
          "Bei einem Diaprojektor erscheint das scharfe Bild eines {w} cm hohen Dias, erzeugt von einer dünnen Sammellinse, {W} cm hoch an einer Wand {vm} m von der Linse entfernt. Wie groß ist die Brennweite der Projektorlinse in cm?"),
        steps: T(
          ["Büyütme: m = {W} / {w} = {m}; görüntü uzaklığı d' = {v} cm.", "Cisim (slayt) uzaklığı: d = d' / m = {v} / {m} = {u:2} cm.", "1/f = 1/d + 1/d' = (m + 1) / d' ⇒ f = {v} / {=m+1} = {f} cm."],
          ["Magnification: m = {W} / {w} = {m}; image distance d' = {v} cm.", "Object (slide) distance: d = d' / m = {v} / {m} = {u:2} cm.", "1/f = 1/d + 1/d' = (m + 1) / d' ⇒ f = {v} / {=m+1} = {f} cm."],
          ["Vergrößerung: m = {W} / {w} = {m}; Bildweite b = {v} cm.", "Gegenstandsweite (Dia): g = b / m = {v} / {m} = {u:2} cm.", "1/f = 1/g + 1/b = (m + 1) / b ⇒ f = {v} / {=m+1} = {f} cm."]),
      },
      { // 4: fotoğraf makinesinde yakın cisme netleme; objektifin kayması
        figure: (v, f) => ((s) => {
          const xs = 270, fp = 120, dp = Math.max(14, Math.min(40, v.D / v.f * 120)), x1 = xs - fp, x2 = x1 - dp;
          s.add(f.line(8, 110, 332, 110, "thin"), f.line(xs, 62, xs, 158, "screen"), f.text(xs, 52, f.t({ tr: "sensör", en: "sensor", de: "Sensor" }), { size: 11, cls: "mut", halo: true }),
            f.line(x1, 50, x1, 170, "ln thick"), f.line(x2, 50, x2, 170, "ghost"), f.dot(xs, 110, 3));
          for (const y of [-26, 26]) s.add(f.dashed(10, 110 + y, x1, 110 + y), f.dashed(x1, 110 + y, xs, 110));
          s.add(f.text(18, 80, f.t({ tr: "uzak cisim", en: "distant object", de: "ferner Gegenstand" }), { a: "start", size: 11, cls: "mut", halo: true }), f.dimH(x1, xs, 186, "f = " + v.f + " mm", true), f.dimH(x2, x1, 150, "D = ?", true),
            f.text(x2, 40, f.t({ tr: "yakın cisim için konum", en: "position for near object", de: "Stellung für nahen Gegenstand" }), { size: 11, cls: "mut", halo: true }), f.text(170, 226, f.t({ tr: "yakındaki çiçek: " + f.n(v.u) + " m", en: "flower nearby: " + f.n(v.u) + " m", de: "Blume in der Nähe: " + f.n(v.u) + " m" }), { size: 11, cls: "b", halo: true }));
          return s;
        })(f.svg(340, 240)),
        vars: { f: { values: [25, 50] }, g: { values: [250, 500, 1000, 1250, 2500] }, u: "(g + f) / 1000", D: "f * f / g", vv: "f + D" },
        where: [],
        answer: "D", decimals: 3, unit: "mm",
        distractors: ["f * f / (u * 1000)", "f * g / 1000", "2 * f * f / g", "f * f / g / 2", "f * f / (g + 2 * f)", "f * u"],
        text: T(
          "Odak uzaklığı {f} mm olan bir fotoğraf makinesinin objektifi (ince kenarlı mercek), çok uzaktaki cisimlere netlendiğinde sensörden {f} mm uzaktadır. Objektiften {u} m uzaktaki bir çiçeğin net fotoğrafını çekmek için objektif sensörden kaç mm daha uzaklaştırılmalıdır?",
          "The objective of a camera (a thin converging lens of focal length {f} mm) is {f} mm from the sensor when focused on very distant objects. To take a sharp photo of a flower {u} m from the objective, by how many mm must the objective be moved further from the sensor?",
          "Das Objektiv einer Kamera (dünne Sammellinse, Brennweite {f} mm) steht {f} mm vor dem Sensor, wenn auf sehr weit entfernte Gegenstände scharf gestellt ist. Um eine Blume in {u} m Entfernung scharf abzubilden: Um wie viele mm muss das Objektiv weiter vom Sensor weggerückt werden?"),
        steps: T(
          ["Uzaktaki cisimlerin görüntüsü odakta (sensör {f} mm uzakta) oluşur. Cisim yaklaşınca görüntü mercekten uzaklaşır.", "d = {u} m = {=u*1000} mm. 1/d' = 1/{f} − 1/{=u*1000} ⇒ d' = {f} · {=u*1000} / {g} = {vv:2} mm.", "Gereken kayma: d' − f = {vv:2} − {f} = {D:2} mm."],
          ["Distant objects are imaged at the focus (sensor {f} mm away). As the object comes closer, the image moves away from the lens.", "d = {u} m = {=u*1000} mm. 1/d' = 1/{f} − 1/{=u*1000} ⇒ d' = {f} · {=u*1000} / {g} = {vv:2} mm.", "Required shift: d' − f = {vv:2} − {f} = {D:2} mm."],
          ["Weit entfernte Gegenstände werden im Brennpunkt abgebildet (Sensor {f} mm entfernt). Kommt der Gegenstand näher, rückt das Bild von der Linse weg.", "g = {u} m = {=u*1000} mm. 1/b = 1/{f} − 1/{=u*1000} ⇒ b = {f} · {=u*1000} / {g} = {vv:2} mm.", "Nötige Verschiebung: b − f = {vv:2} − {f} = {D:2} mm."]),
      },
      { // 5: büyüteçle pul inceleme; istenen büyütme için uzaklık
        figure: (v, f) => f.mercekSekli({ f: v.f, u: v.u, nesne: f.t({ tr: "pul", en: "stamp", de: "Marke" }), goruntu: f.t({ tr: "sanal görüntü (" + f.n(v.m) + " kat)", en: "virtual image (" + f.n(v.m) + "×)", de: "virtuelles Bild (" + f.n(v.m) + "-fach)" }), du: "d = ?" }),
        vars: { f: { values: [5, 6, 8, 10, 12, 15, 20] }, m: { values: [1.5, 2, 2.5, 3, 4, 5] }, u: "f * (m - 1) / m", vi: "m * u" },
        where: ["u * 10 == round(u * 10)"],
        answer: "u", decimals: 1, unit: "cm",
        distractors: ["f / m", "f * (m + 1) / m", "f * m / (m + 1)", "f * (m - 1)", "f / (m - 1)", "f * (m - 1) / (m + 1)", "f * m"],
        text: T(
          "Bir pul koleksiyoncusu, odak uzaklığı {f} cm olan ince kenarlı bir büyüteç kullanıyor. Pulun düz ve {m} kat büyük (sanal) görüntüsünü görebilmesi için büyüteci pulun kaç cm yukarısında tutmalıdır?",
          "A stamp collector uses a converging magnifying glass of focal length {f} cm. How far above the stamp, in cm, must the glass be held to see an upright, {m} times enlarged (virtual) image of the stamp?",
          "Ein Briefmarkensammler benutzt eine Lupe (Sammellinse) mit der Brennweite {f} cm. Wie viele cm über der Marke muss er die Lupe halten, um ein aufrechtes, {m}-fach vergrößertes (virtuelles) Bild zu sehen?"),
        steps: T(
          ["Düz ve büyük görüntü için pul odak içinde olmalıdır; görüntü sanaldır: d' = −{m} · d.", "1/f = 1/d − 1/({m} · d) = ({m} − 1) / ({m} · d).", "d = f · ({m} − 1) / {m} = {f} · {=m-1} / {m} = {u:1} cm (görüntü mercekten {vi:1} cm uzakta, pul tarafında)."],
          ["For an upright, enlarged image the stamp must be inside the focal length; the image is virtual: d' = −{m} · d.", "1/f = 1/d − 1/({m} · d) = ({m} − 1) / ({m} · d).", "d = f · ({m} − 1) / {m} = {f} · {=m-1} / {m} = {u:1} cm (the image is {vi:1} cm from the lens, on the stamp's side)."],
          ["Für ein aufrechtes, vergrößertes Bild muss die Marke innerhalb der Brennweite liegen; das Bild ist virtuell: b = −{m} · g.", "1/f = 1/g − 1/({m} · g) = ({m} − 1) / ({m} · g).", "g = f · ({m} − 1) / {m} = {f} · {=m-1} / {m} = {u:1} cm (das Bild liegt {vi:1} cm vor der Linse, auf der Seite der Marke)."]),
      },
    ],

  });

  // ---------- 5) Yazılı: prizmada tam yansıma ----------
  // Işın birinci yüzeye dik girer (kırılmaz); ikinci yüzeye gelme açısı tepe açısı A'ya eşittir.
  // sin θ_s = 1 / n; sin A > 1 / n ise tam yansıma.
  add({
    id: "yazili-prizma-tam-yansima", grade: 10, level: 3,
    outcome: "FİZ.11.3.8",
    vars: {
      n: { values: [1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.9] },
      k: { values: [1, 2, 3, 4, 5] },
      A: "pick(k, 30, 37, 45, 53, 60)", sA: "pick(k, 0.5, 0.6, 0.71, 0.8, 0.87)",
      ns: { values: [1.2, 1.25, 1.3, 1.33, 1.4, 1.45] },  // 4. maddede prizmanın daldırıldığı sıvı
      sc: "1 / n", scs: "ns / n",
      tir: "if(sA > 1 / n, 1, 0)", tirs: "if(sA > ns / n, 1, 0)",
    },
    where: ["abs(sA - 1 / n) > 0.025", "abs(sA - ns / n) > 0.025"],
    text: T(
      "Bir öğrenci grubu, kırıcılık indisi n = {n} olan camdan yapılmış ve tepe açısı {A}° olan bir prizmayla deney yapıyor. Tek renkli bir lazer ışını prizmanın birinci yüzeyine dik olarak gönderiliyor; prizma havadadır (n<sub>hava</sub> = 1). (sin 30° = 0,5; sin 37° = 0,6; sin 45° ≈ 0,71; sin 53° = 0,8; sin 60° ≈ 0,87) Buna göre aşağıdaki soruları cevaplayınız.",
      "A group of students experiment with a glass prism of refractive index n = {n} and apex angle {A}°. A monochromatic laser beam is sent perpendicular to the first face of the prism; the prism is in air (n<sub>air</sub> = 1). (sin 30° = 0.5; sin 37° = 0.6; sin 45° ≈ 0.71; sin 53° = 0.8; sin 60° ≈ 0.87) Answer the following questions.",
      "Eine Schülergruppe experimentiert mit einem Glasprisma mit dem Brechungsindex n = {n} und dem brechenden Winkel {A}°. Ein einfarbiger Laserstrahl trifft senkrecht auf die erste Fläche des Prismas; das Prisma ist in Luft (n<sub>Luft</sub> = 1). (sin 30° = 0,5; sin 37° = 0,6; sin 45° ≈ 0,71; sin 53° = 0,8; sin 60° ≈ 0,87) Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => {
      const s = f.svg(290, 175);
      // Tepe yukarıda; birinci yüzey dikey (sol), ikinci yüzey tepe açısı kadar eğik.
      const ax = 90, ay = 20, rad = (v.A * Math.PI) / 180, Hh = Math.min(130, 185 / Math.tan(rad));
      const bx = ax, by = ay + Hh, cx = ax + Hh * Math.tan(rad), cy = by;
      const yr = ay + Hh * 0.62, xr = ax + (yr - ay) * Math.tan(rad);
      s.add(
        f.poly([[ax, ay], [bx, by], [cx, cy]], "obj"),
        f.arrow(20, yr, ax - 2, yr, "acc"), f.line(ax, yr, xr, yr, "acc"),
        f.text(ax + 5, ay + Math.min(58, 0.42 * Hh), v.A + "°", { a: "start", size: 11 }),
        f.text(60, yr - 12, f.t({ tr: "lazer", en: "laser", de: "Laser" }), { cls: "mut" }),
        f.text(ax + 14, by - 14, "n = " + f.n(v.n), { a: "start", size: 12 }),
      );
      return s;
    },
    parts: [
      {
        kind: "number", points: 2, unit: "°", answer: "A",
        text: T("Işının prizmanın ikinci yüzeyine gelme açısı kaç derecedir?", "What is the angle of incidence, in degrees, of the beam on the second face of the prism?", "Unter welchem Einfallswinkel (in Grad) trifft der Strahl auf die zweite Fläche des Prismas?"),
        partial: [{ points: 1, text: T("Işının birinci yüzeye dik geldiği için kırılmadan geçtiğini belirtir.", "States that the beam passes the first face undeviated because it hits it perpendicularly.", "Gibt an, dass der Strahl die erste Fläche senkrecht trifft und daher ungebrochen hindurchgeht.") }],
        solution: T(
          "Birinci yüzeye dik gelen ışın kırılmadan geçer. İkinci yüzeyin normali ile ışın arasındaki açı, iki yüzey arasındaki tepe açısına eşittir (kenarları birbirine dik açılar): gelme açısı = {A}°.",
          "A beam perpendicular to the first face passes straight through. The angle between the beam and the normal of the second face equals the apex angle between the faces (angles with mutually perpendicular sides): angle of incidence = {A}°.",
          "Ein senkrecht auf die erste Fläche treffender Strahl geht ungebrochen hindurch. Der Winkel zwischen Strahl und Lot der zweiten Fläche ist gleich dem brechenden Winkel (Winkel mit paarweise senkrechten Schenkeln): Einfallswinkel = {A}°.",
        ),
      },
      {
        kind: "number", points: 3, unit: "", answer: "sc", decimals: 2,
        text: T("Cam–hava yüzeyi için sınır açısının sinüsü kaçtır?", "What is the sine of the critical angle for the glass–air surface?", "Wie groß ist der Sinus des Grenzwinkels für die Grenzfläche Glas–Luft?"),
        partial: [{ points: 1, text: T("Sınır açısında kırılma açısının 90° olduğunu yazar (n · sin θ<sub>s</sub> = 1 · sin 90°).", "Writes that at the critical angle the angle of refraction is 90° (n · sin θ<sub>c</sub> = 1 · sin 90°).", "Schreibt, dass beim Grenzwinkel der Brechungswinkel 90° ist (n · sin θ<sub>g</sub> = 1 · sin 90°).") }],
        solution: T(
          "Snell: n · sin θ<sub>s</sub> = n<sub>hava</sub> · sin 90° → sin θ<sub>s</sub> = 1 / {n} ≈ {sc:2}.",
          "Snell: n · sin θ<sub>c</sub> = n<sub>air</sub> · sin 90° → sin θ<sub>c</sub> = 1 / {n} ≈ {sc:2}.",
          "Snellius: n · sin θ<sub>g</sub> = n<sub>Luft</sub> · sin 90° → sin θ<sub>g</sub> = 1 / {n} ≈ {sc:2}.",
        ),
      },
      {
        kind: "select", points: 3,
        text: T("Işın ikinci yüzeye geldiğinde ne olur? (Gelme açısını sınır açısıyla karşılaştırınız.)", "What happens when the beam reaches the second face? (Compare the angle of incidence with the critical angle.)", "Was geschieht, wenn der Strahl die zweite Fläche erreicht? (Vergleiche den Einfallswinkel mit dem Grenzwinkel.)"),
        options: [
          T("Tam yansımaya uğrar, havaya çıkmaz", "It is totally internally reflected and does not leave into the air", "Er wird totalreflektiert und tritt nicht in die Luft aus"),
          T("Normalden uzaklaşarak kırılır ve havaya geçer", "It is refracted away from the normal and passes into the air", "Er wird vom Lot weg gebrochen und tritt in die Luft aus"),
          T("Doğrultusu değişmeden havaya geçer", "It passes into the air without changing direction", "Er tritt ohne Richtungsänderung in die Luft aus"),
        ],
        answer: "if(tir, 1, 2)",
        solution: T(
          "Gelme açısının sinüsü sin {A}° = {sA}, sınır açısının sinüsü ≈ {sc:2}. {if:tir|sin {A}° > sin θ<sub>s</sub> olduğundan gelme açısı sınır açısından büyüktür: ışın tam yansır.|sin {A}° &lt; sin θ<sub>s</sub> olduğundan gelme açısı sınır açısından küçüktür: ışın normalden uzaklaşarak kırılır ve havaya geçer.}",
          "Sine of the angle of incidence: sin {A}° = {sA}; sine of the critical angle ≈ {sc:2}. {if:tir|Since sin {A}° > sin θ<sub>c</sub>, the angle of incidence exceeds the critical angle: total internal reflection.|Since sin {A}° &lt; sin θ<sub>c</sub>, the angle of incidence is below the critical angle: the beam is refracted away from the normal into the air.}",
          "Sinus des Einfallswinkels: sin {A}° = {sA}; Sinus des Grenzwinkels ≈ {sc:2}. {if:tir|Da sin {A}° > sin θ<sub>g</sub>, ist der Einfallswinkel größer als der Grenzwinkel: Totalreflexion.|Da sin {A}° &lt; sin θ<sub>g</sub>, ist der Einfallswinkel kleiner als der Grenzwinkel: Der Strahl wird vom Lot weg gebrochen und tritt aus.}",
        ),
      },
      {
        kind: "select", points: 2,
        text: T("Deney, prizma kırıcılık indisi {ns} olan saydam bir sıvının içindeyken tekrarlanıyor. Işın ikinci yüzeye geldiğinde ne olur?", "The experiment is repeated with the prism immersed in a transparent liquid of refractive index {ns}. What happens when the beam reaches the second face?", "Der Versuch wird wiederholt, wobei das Prisma in eine durchsichtige Flüssigkeit mit dem Brechungsindex {ns} getaucht ist. Was geschieht, wenn der Strahl die zweite Fläche erreicht?"),
        options: [
          T("Tam yansımaya uğrar, sıvıya geçmez", "It is totally internally reflected and does not enter the liquid", "Er wird totalreflektiert und tritt nicht in die Flüssigkeit aus"),
          T("Normalden uzaklaşarak kırılır ve sıvıya geçer", "It is refracted away from the normal and enters the liquid", "Er wird vom Lot weg gebrochen und tritt in die Flüssigkeit aus"),
          T("Doğrultusu değişmeden sıvıya geçer", "It enters the liquid without changing direction", "Er tritt ohne Richtungsänderung in die Flüssigkeit aus"),
        ],
        answer: "if(tirs, 1, 2)",
        solution: T(
          "Cam–sıvı yüzeyi için sin θ<sub>s</sub> = n<sub>sıvı</sub> / n<sub>cam</sub> = {ns} / {n} ≈ {scs:2}; dış ortamın kırıcılık indisi havanınkinden büyük olduğundan sınır açısı büyür. sin {A}° = {sA} {if:tirs|&gt; {scs:2}: gelme açısı yine sınır açısından büyüktür, ışın tam yansır.|&lt; {scs:2}: gelme açısı sınır açısından küçüktür, ışın normalden uzaklaşarak sıvıya geçer.}",
          "For the glass–liquid surface sin θ<sub>c</sub> = n<sub>liquid</sub> / n<sub>glass</sub> = {ns} / {n} ≈ {scs:2}; the outer index is larger than that of air, so the critical angle is larger. sin {A}° = {sA} {if:tirs|&gt; {scs:2}: the angle of incidence still exceeds the critical angle, total internal reflection.|&lt; {scs:2}: the angle of incidence is below the critical angle, the beam is refracted away from the normal into the liquid.}",
          "Für die Grenzfläche Glas–Flüssigkeit gilt sin θ<sub>g</sub> = n<sub>Fl</sub> / n<sub>Glas</sub> = {ns} / {n} ≈ {scs:2}; der äußere Brechungsindex ist größer als der von Luft, also ist der Grenzwinkel größer. sin {A}° = {sA} {if:tirs|&gt; {scs:2}: Der Einfallswinkel ist weiterhin größer als der Grenzwinkel, Totalreflexion.|&lt; {scs:2}: Der Einfallswinkel ist kleiner als der Grenzwinkel, der Strahl wird vom Lot weg in die Flüssigkeit gebrochen.}",
        ),
      },
      {
        kind: "text",
        text: T("Fiber optik kablolarda ışığın kablo boyunca dışarı kaçmadan ilerlemesini, bu deneyde incelediğiniz olayla ilişkilendirerek açıklayınız.", "Using the effect studied in this experiment, explain how light travels along an optical fibre without escaping.", "Erkläre mithilfe des in diesem Versuch untersuchten Effekts, wie sich Licht in einem Lichtleiter ausbreitet, ohne seitlich auszutreten."),
        model: T(
          "Fiber kablonun çekirdeğinin kırıcılık indisi, onu saran kılıfınkinden büyüktür. Çekirdekte ilerleyen ışık kılıfla olan sınıra sınır açısından büyük açılarla gelir ve bu deneydeki prizmada olduğu gibi tam yansımaya uğrar. Işık her seferinde çekirdeğe geri yansıyarak, kablo bükülse bile çok az enerji kaybıyla bir uçtan diğerine taşınır.",
          "The core of the fibre has a larger refractive index than the cladding around it. Light in the core meets the core–cladding boundary at angles larger than the critical angle and, as in the prism here, is totally internally reflected. Reflected back into the core each time, the light is carried from one end to the other with very little loss, even when the fibre is bent.",
          "Der Kern des Lichtleiters hat einen größeren Brechungsindex als der umgebende Mantel. Das Licht im Kern trifft unter Winkeln größer als der Grenzwinkel auf die Grenze Kern–Mantel und wird wie im Prisma dieses Versuchs totalreflektiert. Jedes Mal in den Kern zurückgeworfen, gelangt das Licht auch bei gebogenem Kabel mit sehr geringem Verlust von einem Ende zum anderen.",
        ),
        rubric: [
          { points: 1, text: T("Çekirdeğin kırıcılık indisinin kılıftan büyük olduğunu belirtir.", "States that the core has a larger refractive index than the cladding.", "Gibt an, dass der Kern einen größeren Brechungsindex als der Mantel hat.") },
          { points: 2, text: T("Gelme açısının sınır açısından büyük olduğunu ve tam yansıma olduğunu açıklar.", "Explains that the angle of incidence exceeds the critical angle, so total internal reflection occurs.", "Erklärt, dass der Einfallswinkel größer als der Grenzwinkel ist und Totalreflexion auftritt.") },
          { points: 1, text: T("Işığın ard arda yansımalarla az kayıpla iletildiğini belirtir.", "States that the light is guided by successive reflections with little loss.", "Gibt an, dass das Licht durch aufeinanderfolgende Reflexionen mit geringem Verlust geleitet wird.") },
        ],
      },
    ],
    // Kurgular (yazılı): tam yansıma; fiber kablo, süs havuzundaki lamba, değerli taşın parlaması, yarım daire cam blok deneyi.
    scenarios: [
      {}, // 1: prizmada tam yansıma (ana şablon)
      { // 2: fiber optik kablo
        vars: {
          i1: { values: [1, 2, 3, 4] }, n1: "pick(i1, 1.5, 1.6, 1.8, 2)",
          i2: { values: [1, 2, 3] }, n2: "pick(i2, 1.2, 1.35, 1.44)",
          k: { values: [1, 2, 3, 4] }, a: "pick(k, 37, 45, 53, 60)", sa: "pick(k, 0.6, 0.71, 0.8, 0.87)",
          sc: "n2 / n1", tir: "if(sa > n2 / n1, 1, 0)",
        },
        where: ["n2 < n1", "abs(sa - n2 / n1) > 0.025"],
        text: T(
          "Bir fiber optik kablonun çekirdeğinin kırıcılık indisi n<sub>1</sub> = {n1}, çekirdeği saran kılıfınki ise n<sub>2</sub> = {n2} değerindedir. Kablonun bir ucundan gönderilen tek renkli ışık, çekirdek boyunca ilerliyor. (sin 37° = 0,6; sin 45° ≈ 0,71; sin 53° = 0,8; sin 60° ≈ 0,87) Buna göre aşağıdaki soruları cevaplayınız.",
          "The core of an optical fibre has refractive index n<sub>1</sub> = {n1}; the cladding around it has n<sub>2</sub> = {n2}. Monochromatic light sent into one end travels along the core. (sin 37° = 0.6; sin 45° ≈ 0.71; sin 53° = 0.8; sin 60° ≈ 0.87) Answer the following questions.",
          "Der Kern eines Lichtleiters hat den Brechungsindex n<sub>1</sub> = {n1}, der umgebende Mantel n<sub>2</sub> = {n2}. Einfarbiges Licht, das in ein Ende geschickt wird, läuft durch den Kern. (sin 37° = 0,6; sin 45° ≈ 0,71; sin 53° = 0,8; sin 60° ≈ 0,87) Beantworte die folgenden Fragen."),
        figure: (v, f) => {
          const s = f.svg(320, 120);
          s.add(f.rect(20, 30, 280, 60, "liq3"), f.rect(20, 45, 280, 30, "liq"), f.polyline([[20, 66], [70, 46], [120, 74], [170, 46], [220, 74], [270, 46], [300, 58]], "acc"));
          s.add(f.text(160, 22, f.t({ tr: "kılıf", en: "cladding", de: "Mantel" }) + " (n₂)", { size: 11, cls: "mut" }), f.text(160, 108, f.t({ tr: "çekirdek", en: "core", de: "Kern" }) + " (n₁)", { size: 11, cls: "mut" }));
          return s;
        },
        parts: [
          {
            kind: "number", points: 3, unit: "", answer: "sc", decimals: 2,
            text: T("Çekirdek–kılıf ara yüzeyi için sınır açısının sinüsü kaçtır?", "What is the sine of the critical angle at the core–cladding boundary?", "Wie groß ist der Sinus des Grenzwinkels an der Grenzfläche Kern–Mantel?"),
            partial: [{ points: 1, text: T("Sınır açısında kırılma açısının 90° olduğunu yazar (n₁ · sin θ<sub>s</sub> = n₂ · sin 90°).", "Writes that at the critical angle the angle of refraction is 90° (n₁ · sin θ<sub>c</sub> = n₂ · sin 90°).", "Schreibt, dass beim Grenzwinkel der Brechungswinkel 90° ist (n₁ · sin θ<sub>g</sub> = n₂ · sin 90°).") }],
            solution: T("n₁ · sin θ<sub>s</sub> = n₂ · sin 90° → sin θ<sub>s</sub> = {n2} / {n1} = {sc:2}.", "n₁ · sin θ<sub>c</sub> = n₂ · sin 90° → sin θ<sub>c</sub> = {n2} / {n1} = {sc:2}.", "n₁ · sin θ<sub>g</sub> = n₂ · sin 90° → sin θ<sub>g</sub> = {n2} / {n1} = {sc:2}."),
          },
          {
            kind: "number", points: 2, unit: "", answer: "1 / n1", decimals: 2,
            text: T("Işığın çekirdekteki hızı, boşluktaki hızının kaç katıdır?", "The speed of light in the core is how many times its speed in vacuum?", "Die Lichtgeschwindigkeit im Kern ist das Wievielfache der Vakuumlichtgeschwindigkeit?"),
            solution: T("v = c / n₁ → v / c = 1 / {n1} = {=1/n1:2}.", "v = c / n₁ → v / c = 1 / {n1} = {=1/n1:2}.", "v = c / n₁ → v / c = 1 / {n1} = {=1/n1:2}."),
          },
          {
            kind: "select", points: 3,
            text: T("Çekirdekte ilerleyip kılıf yüzeyine {a}° gelme açısıyla gelen ışına ne olur?", "What happens to light in the core that meets the cladding at an angle of incidence of {a}°?", "Was geschieht mit Licht im Kern, das unter einem Einfallswinkel von {a}° auf den Mantel trifft?"),
            options: [
              T("Tam yansıyarak çekirdekte kalır", "It is totally reflected and stays in the core", "Es wird totalreflektiert und bleibt im Kern"),
              T("Normalden uzaklaşarak kırılır ve kılıfa geçer", "It is refracted away from the normal into the cladding", "Es wird vom Lot weg in den Mantel gebrochen"),
              T("Doğrultusu değişmeden kılıfa geçer", "It enters the cladding without changing direction", "Es tritt ohne Richtungsänderung in den Mantel über"),
            ],
            answer: "if(tir, 1, 2)",
            solution: T(
              "sin {a}° = {sa}; sınır açısının sinüsü {sc:2}. {if:tir|Gelme açısı sınır açısından büyük: ışın tam yansır ve çekirdekte kalır.|Gelme açısı sınır açısından küçük: ışın normalden uzaklaşarak kılıfa kırılır.}",
              "sin {a}° = {sa}; sine of the critical angle {sc:2}. {if:tir|The angle of incidence exceeds the critical angle: total reflection, the light stays in the core.|The angle of incidence is below the critical angle: the light is refracted away from the normal into the cladding.}",
              "sin {a}° = {sa}; Sinus des Grenzwinkels {sc:2}. {if:tir|Der Einfallswinkel ist größer als der Grenzwinkel: Totalreflexion, das Licht bleibt im Kern.|Der Einfallswinkel ist kleiner als der Grenzwinkel: Das Licht wird vom Lot weg in den Mantel gebrochen.}"),
          },
          {
            kind: "text",
            text: T("Çekirdek doğrudan havayla çevrili olsa da tam yansıma olabilirdi. Buna rağmen çekirdeğin bir kılıfla sarılmasının nedenini açıklayınız.", "Total reflection would also happen if the core were surrounded directly by air. Explain why the core is nevertheless covered with cladding.", "Totalreflexion gäbe es auch, wenn der Kern direkt von Luft umgeben wäre. Erkläre, warum der Kern trotzdem mit einem Mantel umhüllt wird."),
            model: T(
              "Çıplak çekirdeğin yüzeyine toz, yağ ya da başka bir cisim değdiğinde o noktada dış ortamın kırıcılık indisi büyür, tam yansıma koşulu bozulur ve ışık dışarı kaçar; yüzey çizilirse de ışık saçılır. Kırıcılık indisi çekirdekten biraz küçük olan kılıf, çekirdek yüzeyini korur ve her yerde aynı sınır açısını sağlar; böylece ışık kablo boyunca güvenle tam yansır.",
              "If dust, grease or another object touches a bare core, the outer refractive index rises at that point, the condition for total reflection fails and light leaks out; scratches also scatter light. Cladding with a slightly smaller index than the core protects the core surface and gives the same critical angle everywhere, so the light is reliably totally reflected along the fibre.",
              "Berühren Staub, Fett oder andere Körper einen nackten Kern, steigt dort der äußere Brechungsindex, die Bedingung für Totalreflexion ist verletzt und Licht tritt aus; Kratzer streuen Licht. Ein Mantel mit etwas kleinerem Index als der Kern schützt die Oberfläche und sorgt überall für denselben Grenzwinkel, sodass das Licht zuverlässig totalreflektiert wird."),
            rubric: [
              { points: 1, text: T("Kılıfın kırıcılık indisinin çekirdekten küçük olduğunu belirtir.", "States that the cladding has a smaller refractive index than the core.", "Gibt an, dass der Mantel einen kleineren Brechungsindex als der Kern hat.") },
              { points: 1, text: T("Yüzeye değen maddelerin ya da çiziklerin tam yansımayı bozacağını, kılıfın bunu önlediğini açıklar.", "Explains that substances touching the surface or scratches would spoil total reflection and the cladding prevents this.", "Erklärt, dass berührende Stoffe oder Kratzer die Totalreflexion stören würden und der Mantel das verhindert.") },
            ],
          },
        ],
      },
      { // 3: süs havuzundaki lamba; ışığın çıktığı daire
        vars: {
          k: { values: [0, 1, 2] }, c: "pick(k + 1, 53, 37, 45)", tn: "pick(k + 1, 4 / 3, 3 / 4, 1)",
          h: { values: [0.6, 0.9, 1.2, 1.5, 1.8, 2.4] }, r: "h * tn",
        },
        where: [],
        text: T(
          "Bir süs havuzunun dibinde, yüzeyden {h} m derinde noktasal bir lamba vardır. Havuzdaki saydam sıvının kırıcılık indisi n = {if:k == 2|√2|{if:k|5/3|1,25}} olarak verilmiştir. (n<sub>hava</sub> = 1; sin 37° = 0,6; sin 45° = √2/2; sin 53° = 0,8) Buna göre aşağıdaki soruları cevaplayınız.",
          "A point lamp lies at the bottom of an ornamental pool, {h} m below the surface. The refractive index of the transparent liquid is n = {if:k == 2|√2|{if:k|5/3|1.25}}. (n<sub>air</sub> = 1; sin 37° = 0.6; sin 45° = √2/2; sin 53° = 0.8) Answer the following questions.",
          "Am Boden eines Zierbeckens liegt {h} m unter der Oberfläche eine punktförmige Lampe. Die durchsichtige Flüssigkeit hat den Brechungsindex n = {if:k == 2|√2|{if:k|5/3|1,25}}. (n<sub>Luft</sub> = 1; sin 37° = 0,6; sin 45° = √2/2; sin 53° = 0,8) Beantworte die folgenden Fragen."),
        figure: (v, f) => {
          const s = f.svg(300, 170), cx = 150, ys = 50, yb = 130, rr = Math.min(120, (yb - ys) * v.tn);
          s.add(f.rect(20, ys, 260, yb - ys, "liq"), f.line(20, ys, 280, ys), f.line(20, yb, 280, yb), f.dashed(cx, yb, cx, ys), f.line(cx - rr, ys, cx + rr, ys, "acc"),
            f.arrow(cx, yb - 6, cx + rr, ys, "ln", 7), f.arrow(cx, yb - 6, cx - rr, ys, "ln", 7), f.circle(cx, yb - 6, 6, "lamp"), f.dimV(30, ys, yb, f.$("h") + " m", false),
            f.dimH(cx, cx + rr, 24, "r = ?", false), f.text(cx + 8, yb - 24, "c", { a: "start", size: 11, cls: "mut", halo: true }), f.text(cx, 158, f.t({ tr: "ışığın havaya çıktığı daire (kalın çizgi)", en: "circle where light leaves into the air (bold line)", de: "Kreis, durch den Licht austritt (dicke Linie)" }), { size: 11, cls: "mut", halo: true }));
          return s;
        },
        parts: [
          {
            kind: "number", points: 2, unit: "°", answer: "c",
            text: T("Sıvı–hava yüzeyi için sınır açısı kaç derecedir?", "What is the critical angle, in degrees, for the liquid–air surface?", "Wie groß ist der Grenzwinkel für die Grenzfläche Flüssigkeit–Luft in Grad?"),
            solution: T("sin c = 1 / n = {if:k == 2|1/√2 = √2/2|{if:k|3/5 = 0,6|1/1,25 = 0,8}} → c = {c}°.", "sin c = 1 / n = {if:k == 2|1/√2 = √2/2|{if:k|3/5 = 0.6|1/1.25 = 0.8}} → c = {c}°.", "sin c = 1 / n = {if:k == 2|1/√2 = √2/2|{if:k|3/5 = 0,6|1/1,25 = 0,8}} → c = {c}°."),
          },
          {
            kind: "number", points: 3, unit: "m", answer: "r", decimals: 2,
            text: T("Lambanın ışığının havaya çıkabildiği dairesel bölgenin yarıçapı kaç m'dir?", "What is the radius, in m, of the circular region through which the lamp's light can leave into the air?", "Wie groß ist der Radius (in m) des Kreises, durch den das Licht der Lampe in die Luft austreten kann?"),
            partial: [{ points: 1, text: T("Dairenin kenarındaki ışının yüzeye sınır açısıyla geldiğini ve r = h · tan c olduğunu yazar.", "Writes that the ray at the edge of the circle meets the surface at the critical angle and r = h · tan c.", "Schreibt, dass der Randstrahl unter dem Grenzwinkel auftrifft und r = h · tan c gilt.") }],
            solution: T("Kenardaki ışın düşeyle c açısı yapar: r = h · tan c = {h} · {if:k == 2|1|{if:k|3/4|4/3}} = {r:2} m.", "The edge ray makes angle c with the vertical: r = h · tan c = {h} · {if:k == 2|1|{if:k|3/4|4/3}} = {r:2} m.", "Der Randstrahl bildet mit der Senkrechten den Winkel c: r = h · tan c = {h} · {if:k == 2|1|{if:k|3/4|4/3}} = {r:2} m."),
          },
          {
            kind: "select", points: 2,
            text: T("Havuz daha fazla doldurulup lamba yüzeyden daha derinde kalırsa bu dairenin yarıçapı nasıl değişir?", "If the pool is filled further so that the lamp is deeper below the surface, how does the radius of this circle change?", "Wird das Becken weiter gefüllt, sodass die Lampe tiefer unter der Oberfläche liegt, wie ändert sich der Radius dieses Kreises?"),
            change: { before: "h * tn", after: "(h + 0.5) * tn" },
            solution: T("r = h · tan c; sınır açısı sıvıya bağlıdır, derinlikle değişmez. h büyüyünce r de büyür → artar.", "r = h · tan c; the critical angle depends on the liquid, not on the depth. As h grows, r grows → increases.", "r = h · tan c; der Grenzwinkel hängt von der Flüssigkeit ab, nicht von der Tiefe. Wird h größer, wird r größer → nimmt zu."),
          },
          {
            kind: "text",
            text: T("Havuzun dışındaki bir gözlemci lambanın ışığını su yüzeyinin her yerinden değil, yalnız bu dairenin içinden görebilir. Nedenini açıklayınız.", "An observer outside the pool can see the lamp's light only through this circle, not through the whole surface. Explain why.", "Ein Beobachter außerhalb des Beckens sieht das Licht der Lampe nur durch diesen Kreis, nicht durch die ganze Oberfläche. Erkläre warum."),
            model: T(
              "Lambadan çıkan ışınlar yüzeye, lambanın tam üstündeki noktadan uzaklaştıkça daha büyük gelme açılarıyla ulaşır. Gelme açısı sınır açısını aştığında ışın tam yansır ve havaya çıkamaz. Bu yüzden ışık yalnız gelme açısının sınır açısından küçük olduğu, lambanın üstündeki dairesel bölgeden dışarı çıkar; dairenin dışından gözlemciye lambadan ışık ulaşmaz.",
              "The farther a point of the surface is from the point above the lamp, the larger the angle at which the lamp's rays reach it. Beyond the critical angle the rays are totally reflected and cannot leave. So light leaves only through the circular region above the lamp where the angle of incidence is below the critical angle; outside the circle no light from the lamp reaches the observer.",
              "Je weiter ein Punkt der Oberfläche vom Punkt über der Lampe entfernt ist, desto größer ist der Einfallswinkel der Strahlen. Über dem Grenzwinkel werden sie totalreflektiert und treten nicht aus. Licht verlässt die Flüssigkeit daher nur durch den Kreis über der Lampe, in dem der Einfallswinkel kleiner als der Grenzwinkel ist; außerhalb erreicht den Beobachter kein Licht der Lampe."),
            rubric: [
              { points: 1, text: T("Lambadan uzaklaştıkça gelme açısının büyüdüğünü belirtir.", "States that the angle of incidence grows with distance from the point above the lamp.", "Gibt an, dass der Einfallswinkel mit dem Abstand vom Punkt über der Lampe wächst.") },
              { points: 2, text: T("Sınır açısından büyük açılarda tam yansıma olduğunu ve ışığın yalnız dairenin içinden çıktığını açıklar.", "Explains that beyond the critical angle there is total reflection, so light leaves only inside the circle.", "Erklärt, dass über dem Grenzwinkel Totalreflexion auftritt und Licht nur innerhalb des Kreises austritt.") },
            ],
          },
        ],
      },
      { // 4: değerli taşın parlaması
        vars: {
          i: { values: [1, 2, 3] }, n: "pick(i, 2, 2.4, 2.5)",
          j: { values: [1, 2, 3, 4] }, a: "pick(j, 30, 37, 45, 53)", sa: "pick(j, 0.5, 0.6, 0.71, 0.8)",
          lam: { values: [480, 540, 600, 660] }, sc: "1 / n", tir: "if(sa > 1 / n, 1, 0)",
        },
        where: ["abs(sa - 1 / n) > 0.025"],
        text: T(
          "Bir kuyumcu, kırıcılık indisi n = {n} olan saydam bir taşı inceliyor; taş havadadır. (n<sub>hava</sub> = 1; sin 30° = 0,5; sin 37° = 0,6; sin 45° ≈ 0,71; sin 53° = 0,8) Buna göre aşağıdaki soruları cevaplayınız.",
          "A jeweller examines a transparent stone of refractive index n = {n}; the stone is in air. (n<sub>air</sub> = 1; sin 30° = 0.5; sin 37° = 0.6; sin 45° ≈ 0.71; sin 53° = 0.8) Answer the following questions.",
          "Ein Juwelier untersucht einen durchsichtigen Stein mit dem Brechungsindex n = {n}; der Stein ist in Luft. (n<sub>Luft</sub> = 1; sin 30° = 0,5; sin 37° = 0,6; sin 45° ≈ 0,71; sin 53° = 0,8) Beantworte die folgenden Fragen."),
        figure: (v, f) => {
          const s = f.svg(300, 220), r = (v.a * Math.PI) / 180, P = [170, 100];
          s.add(f.poly([[40, 100], [260, 100], [210, 170], [150, 205], [90, 170]], "liq3"), f.line(40, 100, 260, 100, "ln thick"), f.dashed(P[0], 40, P[0], 190), f.arrow(P[0] - 78 * Math.sin(r), P[1] + 78 * Math.cos(r), P[0], P[1], "acc", 8),
            f.text(P[0] + 8, 126, v.a + "°", { a: "start", size: 11, cls: "mut", halo: true }), f.text(40, 80, f.t({ tr: "hava (n = 1)", en: "air (n = 1)", de: "Luft (n = 1)" }), { a: "start", size: 11, cls: "mut", halo: true }),
            f.text(150, 152, f.t({ tr: "taş: n = ", en: "stone: n = ", de: "Stein: n = " }) + f.n(v.n), { size: 12, halo: true }), f.text(P[0] + 40, P[1] - 28, "?", { cls: "b", halo: true }));
          return s;
        },
        parts: [
          {
            kind: "number", points: 2, unit: "", answer: "sc", decimals: 2,
            text: T("Taş–hava yüzeyi için sınır açısının sinüsü kaçtır?", "What is the sine of the critical angle for the stone–air surface?", "Wie groß ist der Sinus des Grenzwinkels für die Grenzfläche Stein–Luft?"),
            solution: T("n · sin θ<sub>s</sub> = 1 · sin 90° → sin θ<sub>s</sub> = 1 / {n} = {sc:2}.", "n · sin θ<sub>c</sub> = 1 · sin 90° → sin θ<sub>c</sub> = 1 / {n} = {sc:2}.", "n · sin θ<sub>g</sub> = 1 · sin 90° → sin θ<sub>g</sub> = 1 / {n} = {sc:2}."),
          },
          {
            kind: "number", points: 2, unit: "nm", answer: "lam / n", decimals: 1,
            text: T("Havadaki dalga boyu {lam} nm olan ışığın taş içindeki dalga boyu kaç nm'dir?", "Light has a wavelength of {lam} nm in air. What is its wavelength inside the stone, in nm?", "Licht hat in Luft die Wellenlänge {lam} nm. Wie groß ist seine Wellenlänge im Stein, in nm?"),
            solution: T("Frekans değişmez, hız n kat azalır: λ = λ<sub>hava</sub> / n = {lam} / {n} = {=lam/n:1} nm.", "The frequency is unchanged and the speed drops by a factor n: λ = λ<sub>air</sub> / n = {lam} / {n} = {=lam/n:1} nm.", "Die Frequenz bleibt gleich, die Geschwindigkeit sinkt um den Faktor n: λ = λ<sub>Luft</sub> / n = {lam} / {n} = {=lam/n:1} nm."),
          },
          {
            kind: "select", points: 3,
            text: T("Taşın içinde ilerleyip bir yüzeye {a}° gelme açısıyla gelen ışına ne olur?", "What happens to light inside the stone that reaches a face at an angle of incidence of {a}°?", "Was geschieht mit Licht im Stein, das unter einem Einfallswinkel von {a}° auf eine Fläche trifft?"),
            options: [
              T("Tam yansır, taşın içinde kalır", "It is totally reflected and stays inside the stone", "Es wird totalreflektiert und bleibt im Stein"),
              T("Normalden uzaklaşarak kırılır ve havaya çıkar", "It is refracted away from the normal and leaves into the air", "Es wird vom Lot weg gebrochen und tritt in die Luft aus"),
              T("Normale yaklaşarak kırılır ve havaya çıkar", "It is refracted towards the normal and leaves into the air", "Es wird zum Lot hin gebrochen und tritt in die Luft aus"),
            ],
            answer: "if(tir, 1, 2)",
            solution: T(
              "sin {a}° = {sa}, sin θ<sub>s</sub> = {sc:2}. {if:tir|Gelme açısı sınır açısından büyük → tam yansıma.|Gelme açısı sınır açısından küçük → ışın normalden uzaklaşarak havaya çıkar.}",
              "sin {a}° = {sa}, sin θ<sub>c</sub> = {sc:2}. {if:tir|The angle of incidence exceeds the critical angle → total reflection.|The angle of incidence is below the critical angle → the light leaves, bending away from the normal.}",
              "sin {a}° = {sa}, sin θ<sub>g</sub> = {sc:2}. {if:tir|Der Einfallswinkel ist größer als der Grenzwinkel → Totalreflexion.|Der Einfallswinkel ist kleiner als der Grenzwinkel → das Licht tritt vom Lot weg gebrochen aus.}"),
          },
          {
            kind: "text",
            text: T("Kırıcılık indisi büyük olan taşların, aynı biçimde kesilmiş camdan daha parlak görünmesini tam yansıma ile açıklayınız.", "Using total reflection, explain why stones with a large refractive index sparkle more than glass cut in the same shape.", "Erkläre mithilfe der Totalreflexion, warum Steine mit großem Brechungsindex stärker funkeln als gleich geschliffenes Glas."),
            model: T(
              "Kırıcılık indisi büyüdükçe sınır açısı küçülür (burada sin θ<sub>s</sub> ≈ {sc:2}, camda ≈ 0,67). Taşın içine giren ışık, yüzeylere sınır açısından büyük açılarla daha sık gelir ve defalarca tam yansır; ışık ancak üst yüzeylerden, belirli doğrultularda dışarı çıkar. Böylece gözlemciye ışık yoğun demetler hâlinde ulaşır ve taş parlak görünür.",
              "The larger the refractive index, the smaller the critical angle (here sin θ<sub>c</sub> ≈ {sc:2}; for glass ≈ 0.67). Light entering the stone meets the faces at angles above the critical angle more often and is totally reflected many times; it leaves only through the top faces in certain directions. So the light reaches the observer in bright, concentrated beams and the stone sparkles.",
              "Je größer der Brechungsindex, desto kleiner der Grenzwinkel (hier sin θ<sub>g</sub> ≈ {sc:2}; bei Glas ≈ 0,67). Licht im Stein trifft öfter unter Winkeln über dem Grenzwinkel auf die Flächen und wird mehrfach totalreflektiert; es tritt nur oben in bestimmten Richtungen aus. So erreicht das Licht den Beobachter in hellen, gebündelten Strahlen und der Stein funkelt."),
            rubric: [
              { points: 1, text: T("Kırıcılık indisi büyüdükçe sınır açısının küçüldüğünü belirtir.", "States that a larger refractive index means a smaller critical angle.", "Gibt an, dass ein größerer Brechungsindex einen kleineren Grenzwinkel bedeutet.") },
              { points: 2, text: T("Işığın taşın içinde çok kez tam yansıyıp belirli doğrultulardan yoğun biçimde çıktığını açıklar.", "Explains that the light is totally reflected many times and leaves in concentrated beams in certain directions.", "Erklärt, dass das Licht mehrfach totalreflektiert wird und gebündelt in bestimmten Richtungen austritt.") },
            ],
          },
        ],
      },
      { // 5: yarım daire biçimli cam blokla kırılma deneyi
        vars: {
          i: { values: [1, 2, 3, 4] }, n: "pick(i, 1.25, 1.5, 1.6, 2)",
          x: { values: [0.2, 0.3, 0.4, 0.45] }, y: "n * x",
          x2: { values: [0.6, 0.7, 0.75, 0.8, 0.9] }, sc: "1 / n", tir: "if(x2 > 1 / n, 1, 0)",
        },
        where: ["y < 0.95", "y * 100 == round(y * 100)", "abs(x2 - 1 / n) > 0.025"],
        text: T(
          "Bir laboratuvar deneyinde yarım daire biçimli cam bloğun eğri yüzeyinden, merkeze doğru tek renkli bir ışın gönderiliyor. Işın bloğun düz yüzeyine merkezde ulaşıp havaya çıkıyor. Ölçümlere göre düz yüzeydeki gelme açısının sinüsü {x}, havadaki kırılma açısının sinüsü {y} olarak bulunuyor. (n<sub>hava</sub> = 1) Buna göre aşağıdaki soruları cevaplayınız.",
          "In a lab experiment a monochromatic ray is sent through the curved face of a semicircular glass block towards its centre. The ray reaches the flat face at the centre and leaves into the air. The measured sine of the angle of incidence at the flat face is {x} and the sine of the angle of refraction in air is {y}. (n<sub>air</sub> = 1) Answer the following questions.",
          "In einem Laborversuch wird ein einfarbiger Strahl durch die gekrümmte Fläche eines halbkreisförmigen Glasblocks auf dessen Mittelpunkt gerichtet. Er erreicht die ebene Fläche im Mittelpunkt und tritt in die Luft aus. Gemessen werden der Sinus des Einfallswinkels an der ebenen Fläche, {x}, und der Sinus des Brechungswinkels in Luft, {y}. (n<sub>Luft</sub> = 1) Beantworte die folgenden Fragen."),
        figure: (v, f) => {
          const s = f.svg(300, 160), cx = 150, cy = 40, R = 100, ti = Math.asin(v.x), to = Math.asin(v.y);
          s.add(f.path(`M${cx - R},${cy} A${R},${R} 0 0 0 ${cx + R},${cy} Z`, "obj"), f.dashed(cx, cy - 34, cx, cy + R + 10));
          const ix = cx - (R + 14) * Math.sin(ti), iy = cy + (R + 14) * Math.cos(ti);
          s.add(f.arrow(ix, iy, cx - 0.55 * R * Math.sin(ti), cy + 0.55 * R * Math.cos(ti), "acc"), f.line(cx - 0.55 * R * Math.sin(ti), cy + 0.55 * R * Math.cos(ti), cx, cy, "acc"), f.arrow(cx, cy, cx + 36 * Math.sin(to), cy - 36 * Math.cos(to), "acc"));
          s.add(f.text(cx + 40, cy + 70, f.t({ tr: "cam", en: "glass", de: "Glas" }), { size: 11, cls: "mut" }), f.text(40, 24, f.t({ tr: "hava", en: "air", de: "Luft" }), { size: 11, cls: "mut" }));
          return s;
        },
        parts: [
          {
            kind: "number", points: 3, unit: "", answer: "n", decimals: 2,
            text: T("Camın kırıcılık indisi kaçtır?", "What is the refractive index of the glass?", "Wie groß ist der Brechungsindex des Glases?"),
            partial: [{ points: 1, text: T("Snell yasasını n · sin θ<sub>1</sub> = 1 · sin θ<sub>2</sub> biçiminde yazar.", "Writes Snell's law as n · sin θ<sub>1</sub> = 1 · sin θ<sub>2</sub>.", "Schreibt das Brechungsgesetz als n · sin θ<sub>1</sub> = 1 · sin θ<sub>2</sub>.") }],
            solution: T("n · {x} = 1 · {y} → n = {y} / {x} = {n:2}.", "n · {x} = 1 · {y} → n = {y} / {x} = {n:2}.", "n · {x} = 1 · {y} → n = {y} / {x} = {n:2}."),
          },
          {
            kind: "number", points: 2, unit: "", answer: "sc", decimals: 2,
            text: T("Cam–hava yüzeyi için sınır açısının sinüsü kaçtır?", "What is the sine of the critical angle for the glass–air surface?", "Wie groß ist der Sinus des Grenzwinkels für die Grenzfläche Glas–Luft?"),
            solution: T("sin θ<sub>s</sub> = 1 / n = 1 / {n} = {sc:2}.", "sin θ<sub>c</sub> = 1 / n = 1 / {n} = {sc:2}.", "sin θ<sub>g</sub> = 1 / n = 1 / {n} = {sc:2}."),
          },
          {
            kind: "select", points: 3,
            text: T("Blok döndürülerek düz yüzeydeki gelme açısının sinüsü {x2} yapılırsa ışına ne olur?", "If the block is turned so that the sine of the angle of incidence at the flat face becomes {x2}, what happens to the ray?", "Wird der Block so gedreht, dass der Sinus des Einfallswinkels an der ebenen Fläche {x2} beträgt, was geschieht mit dem Strahl?"),
            options: [
              T("Tam yansır, havaya çıkmaz", "It is totally reflected and does not leave into the air", "Er wird totalreflektiert und tritt nicht aus"),
              T("Normalden uzaklaşarak kırılır ve havaya çıkar", "It is refracted away from the normal and leaves into the air", "Er wird vom Lot weg gebrochen und tritt aus"),
              T("Doğrultusu değişmeden havaya çıkar", "It leaves into the air without changing direction", "Er tritt ohne Richtungsänderung aus"),
            ],
            answer: "if(tir, 1, 2)",
            solution: T(
              "Yeni gelme açısının sinüsü {x2}, sınır açısınınki {sc:2}. {if:tir|{x2} &gt; {sc:2}: gelme açısı sınır açısını aşar → tam yansıma.|{x2} &lt; {sc:2}: gelme açısı sınır açısından küçük → ışın kırılarak çıkar (sin θ<sub>2</sub> = {=n*x2:2}).}",
              "The new sine of incidence is {x2}; that of the critical angle {sc:2}. {if:tir|{x2} &gt; {sc:2}: the angle exceeds the critical angle → total reflection.|{x2} &lt; {sc:2}: the angle is below the critical angle → the ray is refracted out (sin θ<sub>2</sub> = {=n*x2:2}).}",
              "Der neue Sinus des Einfallswinkels ist {x2}, der des Grenzwinkels {sc:2}. {if:tir|{x2} &gt; {sc:2}: Der Winkel übersteigt den Grenzwinkel → Totalreflexion.|{x2} &lt; {sc:2}: Der Winkel ist kleiner als der Grenzwinkel → der Strahl wird gebrochen und tritt aus (sin θ<sub>2</sub> = {=n*x2:2}).}"),
          },
          {
            kind: "text",
            text: T("Işının bloğa eğri yüzeyden girerken neden kırılmadığını açıklayınız.", "Explain why the ray is not refracted when it enters the block through the curved face.", "Erkläre, warum der Strahl beim Eintritt durch die gekrümmte Fläche nicht gebrochen wird."),
            model: T(
              "Işın eğri yüzeye merkeze doğru, yani yarıçap doğrultusunda gelir. Çemberde yarıçap, yüzeyin o noktadaki normalidir; dolayısıyla gelme açısı 0° olur ve ışın doğrultusunu değiştirmeden cama girer. Böylece kırılma yalnız düz yüzeyde ölçülür.",
              "The ray hits the curved face heading for the centre, i.e. along a radius. For a circle the radius is the normal to the surface at that point, so the angle of incidence is 0° and the ray enters the glass without changing direction. Refraction is therefore measured only at the flat face.",
              "Der Strahl trifft die gekrümmte Fläche in Richtung Mittelpunkt, also entlang eines Radius. Beim Kreis ist der Radius das Lot auf die Fläche; der Einfallswinkel ist 0° und der Strahl tritt ohne Richtungsänderung ins Glas. Die Brechung wird daher nur an der ebenen Fläche gemessen."),
            rubric: [
              { points: 1, text: T("Işının yarıçap doğrultusunda geldiğini ve yarıçapın yüzeyin normali olduğunu belirtir.", "States that the ray travels along a radius and the radius is the normal to the surface.", "Gibt an, dass der Strahl entlang eines Radius läuft und der Radius das Lot ist.") },
              { points: 1, text: T("Gelme açısı 0° olduğu için kırılma olmadığını açıklar.", "Explains that there is no refraction because the angle of incidence is 0°.", "Erklärt, dass wegen des Einfallswinkels 0° keine Brechung auftritt.") },
            ],
          },
        ],
      },
    ],

  });

  QB.solve({
    "fiz11-ayna-gorus-alani": {
      tr: [
        "Düz aynada göz, aynanın {a} m arkasındaki görüntüsünden bakıyormuş gibi görür. Görüş alanı, gözün görüntüsünden aynanın iki kenarına çizilen doğrularla sınırlanır.",
        "Bu doğrular aynada {L} cm aralıklıdır ve görüntüden ({a} m) karşı duvara kadar ({a} + {b} = {=a+b} m) yayılır. Benzer üçgenler: W / {L} = {=a+b} / {a}.",
        "W = {L} · {=a+b} / {a} = {W} cm. (Sık hatalar: yalnız {b} m ile oranlamak, gözle duvar arasındaki {=b-a} m'yi kullanmak, aynanın genişliği kadar görüldüğünü sanmak.)",
      ],
      en: [
        "In a plane mirror the eye sees as if it were looking from its image, {a} m behind the mirror. The field of view is bounded by lines from the eye's image through the two edges of the mirror.",
        "These lines are {L} cm apart at the mirror and spread from the image ({a} m) to the opposite wall ({a} + {b} = {=a+b} m). Similar triangles: W / {L} = {=a+b} / {a}.",
        "W = {L} · {=a+b} / {a} = {W} cm. (Common mistakes: using only {b} m, using the {=b-a} m between eye and wall, or thinking one sees just the mirror's width.)",
      ],
      de: [
        "Im ebenen Spiegel sieht das Auge so, als blicke es von seinem Spiegelbild aus, {a} m hinter dem Spiegel. Das Gesichtsfeld wird von den Geraden vom Bild des Auges durch die beiden Spiegelränder begrenzt.",
        "Diese Geraden sind am Spiegel {L} cm voneinander entfernt und laufen vom Bild ({a} m) bis zur Gegenwand ({a} + {b} = {=a+b} m) auseinander. Ähnliche Dreiecke: W / {L} = {=a+b} / {a}.",
        "W = {L} · {=a+b} / {a} = {W} cm. (Häufige Fehler: nur mit {b} m rechnen, die {=b-a} m zwischen Auge und Wand verwenden oder meinen, man sehe nur die Spiegelbreite.)",
      ],
    },
    "fiz11-gorunur-derinlik-siralama": {
      tr: [
        "Havadan sıvı yüzeyine dik bakıldığında görünür derinlik: h' = h · n<sub>hava</sub> / n<sub>sıvı</sub> = h / n. Kırıcılık indisi büyük olan sıvıda cisim daha yakında görünür.",
        "h<sub>K</sub> = {hK} / {nK} = {gK:1} cm; h<sub>L</sub> = {hL} / {nL} = {gL:1} cm; h<sub>M</sub> = {hM} / {nM} = {gM:1} cm.",
        "Büyükten küçüğe sıralama: {if:gK > gL and gL > gM|h<sub>K</sub> > h<sub>L</sub> > h<sub>M</sub>|}{if:gK > gM and gM > gL|h<sub>K</sub> > h<sub>M</sub> > h<sub>L</sub>|}{if:gL > gK and gK > gM|h<sub>L</sub> > h<sub>K</sub> > h<sub>M</sub>|}{if:gL > gM and gM > gK|h<sub>L</sub> > h<sub>M</sub> > h<sub>K</sub>|}{if:gM > gK and gK > gL|h<sub>M</sub> > h<sub>K</sub> > h<sub>L</sub>|}{if:gM > gL and gL > gK|h<sub>M</sub> > h<sub>L</sub> > h<sub>K</sub>|}. Gerçek derinlik sırası ile görünür derinlik sırası aynı olmak zorunda değildir; kırıcılık indisini mutlaka hesaba katın.",
      ],
      en: [
        "Looking perpendicular to the surface from air, the apparent depth is h' = h · n<sub>air</sub> / n<sub>liquid</sub> = h / n. The larger the refractive index, the nearer the object appears.",
        "h<sub>K</sub> = {hK} / {nK} = {gK:1} cm; h<sub>L</sub> = {hL} / {nL} = {gL:1} cm; h<sub>M</sub> = {hM} / {nM} = {gM:1} cm.",
        "From largest to smallest: {if:gK > gL and gL > gM|h<sub>K</sub> > h<sub>L</sub> > h<sub>M</sub>|}{if:gK > gM and gM > gL|h<sub>K</sub> > h<sub>M</sub> > h<sub>L</sub>|}{if:gL > gK and gK > gM|h<sub>L</sub> > h<sub>K</sub> > h<sub>M</sub>|}{if:gL > gM and gM > gK|h<sub>L</sub> > h<sub>M</sub> > h<sub>K</sub>|}{if:gM > gK and gK > gL|h<sub>M</sub> > h<sub>K</sub> > h<sub>L</sub>|}{if:gM > gL and gL > gK|h<sub>M</sub> > h<sub>L</sub> > h<sub>K</sub>|}. The order of the real depths need not match the order of the apparent depths; always include the refractive index.",
      ],
      de: [
        "Bei senkrechtem Blick aus Luft gilt für die scheinbare Tiefe h' = h · n<sub>Luft</sub> / n<sub>Flüssigkeit</sub> = h / n. Je größer der Brechungsindex, desto näher erscheint der Gegenstand.",
        "h<sub>K</sub> = {hK} / {nK} = {gK:1} cm; h<sub>L</sub> = {hL} / {nL} = {gL:1} cm; h<sub>M</sub> = {hM} / {nM} = {gM:1} cm.",
        "Von groß nach klein: {if:gK > gL and gL > gM|h<sub>K</sub> > h<sub>L</sub> > h<sub>M</sub>|}{if:gK > gM and gM > gL|h<sub>K</sub> > h<sub>M</sub> > h<sub>L</sub>|}{if:gL > gK and gK > gM|h<sub>L</sub> > h<sub>K</sub> > h<sub>M</sub>|}{if:gL > gM and gM > gK|h<sub>L</sub> > h<sub>M</sub> > h<sub>K</sub>|}{if:gM > gK and gK > gL|h<sub>M</sub> > h<sub>K</sub> > h<sub>L</sub>|}{if:gM > gL and gL > gK|h<sub>M</sub> > h<sub>L</sub> > h<sub>K</sub>|}. Die Reihenfolge der wahren Tiefen muss nicht mit der der scheinbaren Tiefen übereinstimmen; der Brechungsindex muss berücksichtigt werden.",
      ],
    },
    "fiz11-sinir-acisi-yargi": {
      tr: [
        "I. Işık kırıcılık indisi büyük ortamdan küçük ortama geçerken normalden uzaklaşır, küçükten büyüğe geçerken normale yaklaşır. Burada n<sub>X</sub> = {nX}, n<sub>Y</sub> = {nY}: ışık normale {if:nX > nY|uzaklaşır|yaklaşır} → I. yargı {if:(s1 and nX > nY) or (not s1 and nX < nY)|doğru|yanlış}.",
        "II. Tam yansıma yalnız kırıcılık indisi büyük ortamdan küçük ortama geçişte olur. {if:nX > nY|Sınır açısı: sin θ<sub>s</sub> = n<sub>Y</sub> / n<sub>X</sub> = {nY} / {nX} = {=nY/nX:2}. Gelme açısının sinüsü sin {a}° = {sa}; {if:sa > nY / nX|gelme açısı sınır açısından büyük → tam yansıma olur|gelme açısı sınır açısından küçük → ışık kırılarak Y ortamına geçer}.|Burada n<sub>X</sub> &lt; n<sub>Y</sub> olduğundan hangi açıyla gelirse gelsin tam yansıma olmaz.} → II. yargı {if:nX > nY and sa > nY / nX|doğru|yanlış}.",
        "III. v = c / n olduğundan hız kırıcılık indisiyle ters orantılıdır: {if:s4|v<sub>Y</sub> / v<sub>X</sub> = n<sub>X</sub> / n<sub>Y</sub> = {nX} / {nY}|v<sub>X</sub> / v<sub>Y</sub> = n<sub>Y</sub> / n<sub>X</sub> = {nY} / {nX}}. Yargıda verilen oran {p} / {q} → III. yargı {if:s3|doğru|yanlış}.",
      ],
      en: [
        "I. Light going from a larger to a smaller refractive index bends away from the normal; from smaller to larger it bends towards the normal. Here n<sub>X</sub> = {nX}, n<sub>Y</sub> = {nY}: the light bends {if:nX > nY|away from|towards} the normal → statement I is {if:(s1 and nX > nY) or (not s1 and nX < nY)|true|false}.",
        "II. Total internal reflection only happens going from a larger to a smaller refractive index. {if:nX > nY|Critical angle: sin θ<sub>c</sub> = n<sub>Y</sub> / n<sub>X</sub> = {nY} / {nX} = {=nY/nX:2}. Sine of the angle of incidence: sin {a}° = {sa}; {if:sa > nY / nX|the angle of incidence exceeds the critical angle → total reflection|the angle of incidence is below the critical angle → the light is refracted into Y}.|Here n<sub>X</sub> &lt; n<sub>Y</sub>, so there is no total reflection at any angle.} → statement II is {if:nX > nY and sa > nY / nX|true|false}.",
        "III. Since v = c / n, the speed is inversely proportional to the refractive index: {if:s4|v<sub>Y</sub> / v<sub>X</sub> = n<sub>X</sub> / n<sub>Y</sub> = {nX} / {nY}|v<sub>X</sub> / v<sub>Y</sub> = n<sub>Y</sub> / n<sub>X</sub> = {nY} / {nX}}. The statement gives {p} / {q} → statement III is {if:s3|true|false}.",
      ],
      de: [
        "I. Geht Licht vom größeren zum kleineren Brechungsindex, wird es vom Lot weg gebrochen, umgekehrt zum Lot hin. Hier n<sub>X</sub> = {nX}, n<sub>Y</sub> = {nY}: Das Licht wird {if:nX > nY|vom Lot weg|zum Lot hin} gebrochen → Aussage I ist {if:(s1 and nX > nY) or (not s1 and nX < nY)|richtig|falsch}.",
        "II. Totalreflexion gibt es nur beim Übergang vom größeren zum kleineren Brechungsindex. {if:nX > nY|Grenzwinkel: sin θ<sub>g</sub> = n<sub>Y</sub> / n<sub>X</sub> = {nY} / {nX} = {=nY/nX:2}. Sinus des Einfallswinkels: sin {a}° = {sa}; {if:sa > nY / nX|Einfallswinkel größer als der Grenzwinkel → Totalreflexion|Einfallswinkel kleiner als der Grenzwinkel → das Licht wird nach Y gebrochen}.|Hier ist n<sub>X</sub> &lt; n<sub>Y</sub>, also gibt es bei keinem Winkel Totalreflexion.} → Aussage II ist {if:nX > nY and sa > nY / nX|richtig|falsch}.",
        "III. Wegen v = c / n ist die Geschwindigkeit umgekehrt proportional zum Brechungsindex: {if:s4|v<sub>Y</sub> / v<sub>X</sub> = n<sub>X</sub> / n<sub>Y</sub> = {nX} / {nY}|v<sub>X</sub> / v<sub>Y</sub> = n<sub>Y</sub> / n<sub>X</sub> = {nY} / {nX}}. In der Aussage steht {p} / {q} → Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz11-mercek-perde-odak": {
      tr: [
        "Perdede görüntü oluştuğu için görüntü gerçektir: cisim uzaklığı d, görüntü uzaklığı d' olmak üzere d + d' = {L} cm.",
        "Boylar oranı uzaklıklar oranına eşittir: {if:r|d' / d = {m} → d' = {m} · d. d + {m} · d = {L} → d = {L} / {=m+1} = {dO} cm, d' = {dI} cm.|d / d' = {m} → d = {m} · d'. {m} · d' + d' = {L} → d' = {L} / {=m+1} = {dI} cm, d = {dO} cm.}",
        "Mercek denklemi: 1/f = 1/d + 1/d' = 1/{dO} + 1/{dI} → f = d · d' / (d + d') = {dO} · {dI} / {L} = {f} cm.",
        "Sağlama: {if:r|d = {dO} cm, f ile 2f = {=2*f} cm arasındadır; görüntü gerçek, ters ve büyüktür.|d = {dO} cm, 2f = {=2*f} cm uzaklığından büyüktür; görüntü gerçek, ters ve küçüktür.} (Sık hatalar: d ya da d' değerini cevap vermek, 1/f = 1/d − 1/d' yazmak, d = d' = 2f sanıp L / 4 almak.)",
      ],
      en: [
        "The image falls on a screen, so it is real: with object distance d and image distance d', d + d' = {L} cm.",
        "The ratio of heights equals the ratio of distances: {if:r|d' / d = {m} → d' = {m} · d. d + {m} · d = {L} → d = {L} / {=m+1} = {dO} cm, d' = {dI} cm.|d / d' = {m} → d = {m} · d'. {m} · d' + d' = {L} → d' = {L} / {=m+1} = {dI} cm, d = {dO} cm.}",
        "Lens equation: 1/f = 1/d + 1/d' = 1/{dO} + 1/{dI} → f = d · d' / (d + d') = {dO} · {dI} / {L} = {f} cm.",
        "Check: {if:r|d = {dO} cm lies between f and 2f = {=2*f} cm; the image is real, inverted and magnified.|d = {dO} cm is beyond 2f = {=2*f} cm; the image is real, inverted and diminished.} (Common mistakes: giving d or d' as the answer, writing 1/f = 1/d − 1/d', assuming d = d' = 2f and taking L / 4.)",
      ],
      de: [
        "Das Bild entsteht auf einem Schirm, ist also reell: mit Gegenstandsweite g und Bildweite b gilt g + b = {L} cm.",
        "Das Größenverhältnis ist gleich dem Verhältnis der Weiten: {if:r|b / g = {m} → b = {m} · g. g + {m} · g = {L} → g = {L} / {=m+1} = {dO} cm, b = {dI} cm.|g / b = {m} → g = {m} · b. {m} · b + b = {L} → b = {L} / {=m+1} = {dI} cm, g = {dO} cm.}",
        "Linsengleichung: 1/f = 1/g + 1/b = 1/{dO} + 1/{dI} → f = g · b / (g + b) = {dO} · {dI} / {L} = {f} cm.",
        "Probe: {if:r|g = {dO} cm liegt zwischen f und 2f = {=2*f} cm; das Bild ist reell, umgekehrt und vergrößert.|g = {dO} cm ist größer als 2f = {=2*f} cm; das Bild ist reell, umgekehrt und verkleinert.} (Häufige Fehler: g oder b als Antwort angeben, 1/f = 1/g − 1/b schreiben, g = b = 2f annehmen und L / 4 nehmen.)",
      ],
    },
  });
})();
