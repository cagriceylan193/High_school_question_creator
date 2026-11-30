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
