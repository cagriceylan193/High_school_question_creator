// FİZİK · Optik — kalıp çeşitlendirme 2 (Maarif 2026, 11. sınıf Optik ünitesi, FİZ.11.3):
//   sıvı tankının dibindeki lambanın ışığını örten en küçük disk (sınır açısı + geometri, çok adımlı, zor),
//   aralarında açı bulunan iki düzlem aynada ışın yolu (şekilli), ince kenarlı mercekte görüntü özellikleri
//   ve yarısı kapatılan mercek (yargı), üç masanın aydınlanma şiddetlerinin sıralanması (tablo şekilli),
//   çukur makyaj aynası (yazılı, zor).
// grade: 10 → eski programdaki sınıf (repodaki diğer optik şablonlarıyla aynı); Maarif sınıfı _mufredat.js'te 11.
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda hepsinin birbirinden ve doğru cevaptan
// farklı olmasını sağlar. Sıralama ve yargı sorularında hedeflenen yanılgı 'lures' ile her zaman şıklardadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "optik", grade: 10, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;

  // ---------- 1) Tanktaki lamba: ışığın hiç çıkmaması için en küçük disk (çok adımlı, zor) ----------
  // sin c = 1/n. Yüzeye c'den büyük açıyla gelen ışınlar tam yansır; ışığın çıktığı daire yarıçapı r = d·tan c
  // (d: lambanın yüzeyden derinliği = tank derinliği − ayağın yüksekliği).
  // k = 0: n = 1,25 → c = 53°, tan c = 4/3 ;  k = 1: n = 5/3 → c = 37°, tan c = 3/4 ;  k = 2: n = √2 → c = 45°, tan c = 1
  add({
    id: "fiz11-optik-tank-lamba-disk", level: 3,
    vars: {
      k: { values: [0, 1, 2] },
      H: { min: 20, max: 120 },
      s: { values: [0, 0, 5, 10, 15, 20, 25] },
      h: "H - s",
      sn: "if(k == 2, sqrt(2) / 2, if(k, 0.6, 0.8))", cs: "if(k == 2, sqrt(2) / 2, if(k, 0.8, 0.6))",
      tn: "if(k == 2, 1, if(k, 3, 4) / if(k, 4, 3))",
      D: "2 * h * tn",
      d1: "h * tn",          // yarıçapı çap sanmak
      d2: "2 * h / tn",      // açıyı yüzeyden ölçmek (tan yerine cot)
      d3: "2 * h * sn",      // r = d·sin c (derinliği hipotenüs sanmak)
      d4: "2 * H * tn",      // lambanın ayağını unutup tank derinliğini kullanmak
      d5: "h / tn",          // hem yarıçap hem cot
    },
    where: ["h >= 12", "abs(D - round(D)) < 0.000001", ...distinct(["D", "d1", "d3", "d5"], 0),
      ...["d2", "d4"].map((x) => `round(${x}) != round(D) || ${x === "d2" ? "k == 2" : "s == 0"}`),
      "k == 2 || (round(d2) != round(d1) and round(d2) != round(d3) and round(d2) != round(d5))",
      "s == 0 || (round(d4) != round(d1) and round(d4) != round(d3) and round(d4) != round(d5) and round(d4) != round(d2))"],
    answer: "D", decimals: 0, unit: "cm",
    distractors: ["d4", "d1", "d2", "d3", "d5"],
    text: T(
      "Derinliği {H} cm olan saydam bir sıvıyla dolu geniş bir tankta noktasal bir ışık kaynağı, {if:s|tabandaki {s} cm yüksekliğindeki bir ayağın üzerinde|tankın tabanında} bulunuyor. Sıvının kırıcılık indisi n = {if:k == 2|√2|{if:k|5/3|1,25}} olarak verilmiştir. Kaynağın tam üstüne gelecek biçimde sıvı yüzeyine ışık geçirmeyen ince, dairesel bir levha yerleştiriliyor. Kaynaktan çıkan ışığın hiçbirinin sıvı yüzeyinden havaya geçmemesi için levhanın çapı en az kaç cm olmalıdır? (n<sub>hava</sub> = 1; sin 37° = 0,6, sin 53° = 0,8, sin 45° = √2/2; kabın kenarlarından yansıma önemsizdir.)",
      "In a wide tank filled to a depth of {H} cm with a transparent liquid, a point light source sits {if:s|on a stand {s} cm high on the bottom|on the bottom of the tank}. The refractive index of the liquid is n = {if:k == 2|√2|{if:k|5/3|1.25}}. A thin, opaque circular disc is placed on the liquid surface directly above the source. What is the smallest diameter of the disc, in cm, for which no light from the source leaves the liquid surface into the air? (n<sub>air</sub> = 1; sin 37° = 0.6, sin 53° = 0.8, sin 45° = √2/2; reflections from the walls of the tank are negligible.)",
      "In einem breiten Tank, der {H} cm hoch mit einer durchsichtigen Flüssigkeit gefüllt ist, befindet sich eine punktförmige Lichtquelle {if:s|auf einem {s} cm hohen Ständer am Boden|auf dem Boden}. Die Brechzahl der Flüssigkeit ist n = {if:k == 2|√2|{if:k|5/3|1,25}}. Genau über der Quelle wird eine dünne, lichtundurchlässige Kreisscheibe auf die Flüssigkeitsoberfläche gelegt. Wie groß muss der Durchmesser der Scheibe mindestens sein (in cm), damit kein Licht der Quelle durch die Oberfläche in die Luft gelangt? (n<sub>Luft</sub> = 1; sin 37° = 0,6, sin 53° = 0,8, sin 45° = √2/2; Reflexionen an den Tankwänden sind vernachlässigbar.)",
    ),
    // Kurgular (nesne/düzenek değişir, hepsi tam yansıma): optik fiber (kabul açısı), sıvıya batırılan dürbün prizması,
    // dalgıcın gökyüzü penceresi (yaklaşırken daralan daireden n), yarım silindir cam bloktan n.
    scenarios: [
      {}, // 1: tank tabanındaki lambayı örten en küçük levha (ana şablon)
      { // 2: optik fiber; çekirdekte tam yansıma için ucuna gelen ışının en büyük açısı
        vars: {
          p: { values: [1, 2, 3, 4, 5] },
          n1: "pick(p, 1.3, 1.7, 1.25, 1.5, 1.25)", n2: "pick(p, 1.2, 1.5, 1, 1.2, 1.2)",
          S: "sqrt(n1 * n1 - n2 * n2)",
          d1: "n1 - n2", d2: "n1 * n1 - n2 * n2", d3: "n2 / n1", d4: "S / n1", d5: "sqrt(n1 * n1 + n2 * n2) - 1",
        },
        where: [...distinct(["S", "d1", "d2", "d3", "d4", "d5"], 2)],
        answer: "S", decimals: 2, unit: "",
        distractors: ["d3", "d4", "d2", "d1", "d5"],
        text: T(
          "Bir endoskop kablosundaki optik fiberin çekirdeğinin kırıcılık indisi n<sub>1</sub> = {n1}, kılıfının kırıcılık indisi n<sub>2</sub> = {n2} değerindedir. Hava ortamından fiberin düz kesilmiş ucuna, fiber eksenine göre θ açısıyla gelen bir ışık çekirdeğe girer ve çekirdek–kılıf yüzeyinde tam yansıyarak ilerler. Işığın fiberin içinde bu biçimde ilerleyebilmesi için θ açısının sinüsü en çok kaç olabilir? (n<sub>hava</sub> = 1; fiberin uç yüzeyi eksene diktir.)",
          "The core of an optical fibre in an endoscope cable has refractive index n<sub>1</sub> = {n1}; its cladding has n<sub>2</sub> = {n2}. Light from air strikes the flat-cut end of the fibre at angle θ to the fibre axis, enters the core and travels on by total reflection at the core–cladding surface. What is the largest value the sine of θ can have if the light is to travel in the fibre this way? (n<sub>air</sub> = 1; the end face is perpendicular to the axis.)",
          "Der Kern einer Glasfaser in einem Endoskopkabel hat die Brechzahl n<sub>1</sub> = {n1}, der Mantel n<sub>2</sub> = {n2}. Licht aus der Luft trifft unter dem Winkel θ zur Faserachse auf die plan geschnittene Stirnfläche, tritt in den Kern ein und läuft durch Totalreflexion an der Grenze Kern–Mantel weiter. Wie groß darf der Sinus von θ höchstens sein, damit das Licht so in der Faser weiterläuft? (n<sub>Luft</sub> = 1; die Stirnfläche steht senkrecht zur Achse.)"),
        figure: (v, f) => {
          const s = f.svg(440, 150), y0 = 56, y1 = 96, xa = 70, xb = 300, th = Math.asin(v.S), al = Math.asin(v.S / v.n1);
          const pts = [[xa, 76]]; let x = xa, y = 76, dir = 1; const tn = Math.tan(al);
          for (let g = 0; g < 12 && x < xb; g++) { const yt = dir > 0 ? y1 : y0, dx = Math.abs(yt - y) / tn; if (x + dx >= xb) { pts.push([xb, y + dir * (xb - x) * tn]); x = xb; break; } x += dx; y = yt; pts.push([x, y]); dir = -dir; }
          s.add(f.rect(xa, y0 - 20, xb - xa, 20, "obj"), f.rect(xa, y1, xb - xa, 20, "obj"), f.rect(xa, y0, xb - xa, y1 - y0, "liq"),
            f.line(xa, y0, xb, y0), f.line(xa, y1, xb, y1), f.line(xa, y0 - 20, xa, y1 + 20),
            f.dashed(20, 76, xa + 40, 76), f.arrow(xa - 50 * Math.cos(th), 76 - 50 * Math.sin(th), xa, 76, "acc"), f.polyline(pts, "acc"));
          s.add(f.text(xa - 24, 90, "θ", { cls: "mut" }), f.text(xa - 14, 124, f.t({ tr: "hava", en: "air", de: "Luft" }), { cls: "mut", a: "end" }),
            f.text(185, y0 - 10, f.t({ tr: "kılıf  n₂ = ", en: "cladding  n₂ = ", de: "Mantel  n₂ = " }) + f.$("n2"), { size: 11, cls: "mut" }),
            f.text(185, y1 + 10, f.t({ tr: "kılıf", en: "cladding", de: "Mantel" }), { size: 11, cls: "mut" }),
            f.text(xb + 8, 76, f.t({ tr: "çekirdek  n₁ = ", en: "core  n₁ = ", de: "Kern  n₁ = " }) + f.$("n1"), { size: 11, a: "start" }));
          return s;
        },
        steps: T(
          ["Çekirdekte ışın eksenle α açısı yapsın. Çekirdek–kılıf yüzeyine gelme açısı 90° − α'dır; tam yansıma için n₁ · sin(90° − α) ≥ n₂, yani cos α ≥ n₂ / n₁ = {=n2/n1:3}.", "Uç yüzeyde kırılma: sin θ = n₁ · sin α. En büyük θ, sınır durumunda (cos α = n₂ / n₁) olur.", "sin θ = n₁ · √(1 − n₂² / n₁²) = √(n₁² − n₂²) = √({=n1*n1:4} − {=n2*n2:4}) = {S:2}. (Sık hatalar: n₁ − n₂ almak, karelerin farkının karekökünü almayı unutmak, çekirdeğin içindeki açının sinüsünü vermek.)"],
          ["Let the ray in the core make angle α with the axis. Its angle of incidence on the core–cladding surface is 90° − α; total reflection needs n₁ · sin(90° − α) ≥ n₂, i.e. cos α ≥ n₂ / n₁ = {=n2/n1:3}.", "Refraction at the end face: sin θ = n₁ · sin α. The largest θ occurs at the limit (cos α = n₂ / n₁).", "sin θ = n₁ · √(1 − n₂² / n₁²) = √(n₁² − n₂²) = √({=n1*n1:4} − {=n2*n2:4}) = {S:2}. (Common mistakes: using n₁ − n₂, forgetting the square root of the difference of squares, giving the sine of the angle inside the core.)"],
          ["Der Strahl im Kern bilde den Winkel α mit der Achse. Sein Einfallswinkel an der Grenze Kern–Mantel ist 90° − α; Totalreflexion verlangt n₁ · sin(90° − α) ≥ n₂, also cos α ≥ n₂ / n₁ = {=n2/n1:3}.", "Brechung an der Stirnfläche: sin θ = n₁ · sin α. Der größte Winkel θ gehört zum Grenzfall (cos α = n₂ / n₁).", "sin θ = n₁ · √(1 − n₂² / n₁²) = √(n₁² − n₂²) = √({=n1*n1:4} − {=n2*n2:4}) = {S:2}. (Häufige Fehler: n₁ − n₂ verwenden, die Wurzel aus der Differenz der Quadrate vergessen, den Sinus des Winkels im Kern angeben.)"]),
      },
      { // 3: sıvıya batırılan dik prizma; tam yansımanın sürdüğü en büyük sıvı indisi
        vars: {
          ng: { values: [1.5, 1.6, 1.7, 1.8, 1.9, 2] }, M: "ng * sqrt(2) / 2",
          d1: "ng", d2: "ng * sqrt(2)", d3: "ng * sqrt(3) / 2", d4: "ng / 2", d5: "ng - M",
        },
        where: [...distinct(["M", "d1", "d2", "d3", "d4", "d5"], 2)],
        answer: "M", decimals: 2, unit: "",
        distractors: ["d3", "d1", "d2", "d4", "d5"],
        text: T(
          "Bir dürbünün dik ikizkenar cam prizmasının kırıcılık indisi {ng} değerindedir. Işık, dik kenarlardan birine dik gelir, hipotenüse 45° ile çarpar ve tam yansıyarak diğer dik kenardan çıkar. Bir bakım sırasında prizma, kırıcılık indisi n<sub>s</sub> olan şeffaf bir sıvıya batırılıyor. Hipotenüste tam yansımanın hâlâ sürebilmesi için n<sub>s</sub> en fazla kaç olabilir? (sin 45° = √2/2)",
          "The right-angled isosceles glass prism of a pair of binoculars has refractive index {ng}. Light enters one short face perpendicularly, strikes the hypotenuse at 45°, is totally reflected and leaves through the other short face. During servicing the prism is dipped into a transparent liquid of refractive index n<sub>l</sub>. What is the largest n<sub>l</sub> for which total reflection at the hypotenuse still occurs? (sin 45° = √2/2)",
          "Das gleichschenklig-rechtwinklige Glasprisma eines Fernglases hat die Brechzahl {ng}. Licht tritt senkrecht durch eine Kathetenfläche ein, trifft unter 45° auf die Hypotenuse, wird totalreflektiert und verlässt das Prisma durch die andere Kathetenfläche. Bei der Wartung wird das Prisma in eine durchsichtige Flüssigkeit mit der Brechzahl n<sub>F</sub> getaucht. Wie groß darf n<sub>F</sub> höchstens sein, damit an der Hypotenuse noch Totalreflexion auftritt? (sin 45° = √2/2)"),
        figure: (v, f) => {
          const s = f.svg(320, 150);
          s.add(f.rect(0, 0, 320, 150, "liq"), f.poly([[90, 110], [170, 30], [250, 110]], "obj"),
            f.dashed(170, 70, 170, 138), f.arrow(100, 40, 130, 70, "acc"), f.line(130, 70, 170, 110, "acc"), f.line(170, 110, 210, 70, "acc"), f.arrow(210, 70, 240, 40, "acc"));
          s.add(f.text(178, 128, "45°", { size: 11, cls: "mut", a: "start" }), f.text(170, 62, "n = " + f.$("ng"), { size: 11, halo: true }),
            f.text(14, 16, f.t({ tr: "sıvı", en: "liquid", de: "Flüssigkeit" }), { size: 11, cls: "mut", a: "start" }), f.text(106, 128, f.t({ tr: "cam", en: "glass", de: "Glas" }), { size: 11, cls: "mut", a: "end" }));
          return s;
        },
        steps: T(
          ["Işık hipotenüse 45° ile gelir. Cam–sıvı yüzeyinde tam yansıma için gelme açısı sınır açısından küçük olmamalıdır: sin 45° ≥ n<sub>s</sub> / n<sub>cam</sub>.", "Sınır durumu: n<sub>s</sub> = {ng} · sin 45° = {ng} · √2/2.", "n<sub>s</sub> = {M:2}. Sıvı bundan yoğunsa sınır açısı 45°'den büyük olur ve ışık hipotenüsten sıvıya geçer. (Sık hatalar: n<sub>cam</sub>'ın kendisini almak, √2 ile çarpmak, 60° için sin değerini kullanmak.)"],
          ["The light meets the hypotenuse at 45°. For total reflection at the glass–liquid surface the angle of incidence must not be below the critical angle: sin 45° ≥ n<sub>l</sub> / n<sub>glass</sub>.", "Limiting case: n<sub>l</sub> = {ng} · sin 45° = {ng} · √2/2.", "n<sub>l</sub> = {M:2}. In a denser liquid the critical angle exceeds 45° and light passes out through the hypotenuse. (Common mistakes: giving n<sub>glass</sub> itself, multiplying by √2, using sin 60°.)"],
          ["Das Licht trifft die Hypotenuse unter 45°. Für Totalreflexion an der Grenze Glas–Flüssigkeit darf der Einfallswinkel nicht kleiner als der Grenzwinkel sein: sin 45° ≥ n<sub>F</sub> / n<sub>Glas</sub>.", "Grenzfall: n<sub>F</sub> = {ng} · sin 45° = {ng} · √2/2.", "n<sub>F</sub> = {M:2}. In einer dichteren Flüssigkeit ist der Grenzwinkel größer als 45° und das Licht tritt an der Hypotenuse aus. (Häufige Fehler: n<sub>Glas</sub> selbst angeben, mit √2 multiplizieren, sin 60° verwenden.)"]),
      },
      { // 4: dalgıcın gökyüzü penceresi; yaklaşırken daralan daireden sıvının indisi
        vars: {
          p: { values: [1, 2, 3, 4, 5, 6] }, a: "pick(p, 3, 4, 5, 12, 8, 15)", b: "pick(p, 4, 3, 12, 5, 15, 8)", c: "pick(p, 5, 5, 13, 13, 17, 17)",
          m: { values: [0.5, 1, 1.5, 2] }, dh: "b * m", dr: "a * m", n: "c / a",
        },
        where: ["dh <= 9", "dr <= 9", ...distinct(["n", "c / b", "b / a", "a / b", "c / (2 * a)", "(a + b) / a"], 2)],
        answer: "n", decimals: 2, unit: "",
        distractors: ["c / b", "b / a", "a / b", "(a + b) / a", "c / (2 * a)"],
        text: T(
          "Bir deney havuzundaki bilinmeyen saydam sıvının içinde yüzeye bakan bir dalgıç, yüzeyin üstündeki dünyayı yalnızca yüzeydeki dairesel bir pencereden görebiliyor; pencere gözünün tam üstünde ortalanmıştır. Dalgıç dik yukarı doğru {dh} m yaklaştığında bu pencerenin yarıçapı {dr} m küçülüyor. Sıvının kırıcılık indisi kaçtır? (n<sub>hava</sub> = 1; dalgıcın gözü noktasal kabul edilecek.)",
          "A diver in an unknown transparent liquid in a test pool looks up at the surface and can see the world above only through a circular window in the surface, centred directly above the eye. When the diver rises {dh} m straight up, the radius of this window shrinks by {dr} m. What is the refractive index of the liquid? (n<sub>air</sub> = 1; treat the diver's eye as a point.)",
          "Ein Taucher in einer unbekannten durchsichtigen Flüssigkeit eines Testbeckens blickt nach oben und sieht die Welt über der Oberfläche nur durch ein kreisförmiges Fenster in der Oberfläche, genau über dem Auge zentriert. Steigt der Taucher {dh} m senkrecht nach oben, verkleinert sich der Radius dieses Fensters um {dr} m. Wie groß ist der Brechungsindex der Flüssigkeit? (n<sub>Luft</sub> = 1; das Auge gilt als punktförmig.)"),
        figure: (v, f) => {
          const s = f.svg(320, 215), cx = 160, ys = 82, h1 = Math.min(110, 120 * v.b / v.a), h2 = h1 / 2, k = v.a / v.b;
          const r1 = h1 * k, r2 = h2 * k, y1 = ys + h1, y2 = ys + h2, xd = Math.max(12, cx - r1 - 16);
          s.add(f.rect(10, ys, 300, 120, "liq"), f.line(10, ys, 310, ys),
            f.dashed(cx, y1, cx + r1, ys), f.dashed(cx, y1, cx - r1, ys), f.dashed(cx, y2, cx + r2, ys), f.dashed(cx, y2, cx - r2, ys),
            f.circle(cx, y1, 5, "ghost"), f.circle(cx, y2, 5), f.dot(cx, y2, 2),
            f.dimH(cx, cx + r2, ys - 12, "r₂", false), f.dimH(cx, cx + r1, ys - 34, "r₁", false), f.dimH(cx + r2, cx + r1, ys - 56, "Δr = " + f.$("dr") + " m", false),
            f.dimV(xd, y2, y1, "Δh = " + f.$("dh") + " m", false), f.dashed(xd, y2, cx - 8, y2), f.dashed(xd, y1, cx - 8, y1));
          s.add(f.text(cx, y2 + 14, f.t({ tr: "sonra", en: "after", de: "danach" }), { size: 10, cls: "mut" }), f.text(cx, y1 + 14, f.t({ tr: "önce", en: "before", de: "vorher" }), { size: 10, cls: "mut" }),
            f.text(300, ys + 106, f.t({ tr: "sıvı", en: "liquid", de: "Flüssigkeit" }), { a: "end", size: 11, cls: "mut" }), f.text(300, ys - 8, f.t({ tr: "hava", en: "air", de: "Luft" }), { a: "end", size: 11, cls: "mut" }));
          return s;
        },
        steps: T(
          ["Dalgıcın gözünden pencerenin kenarına giden ışın yüzeye sınır açısı c ile varır; pencere yarıçapı r = h · tan c. Dalgıç Δh kadar yaklaşırsa yarıçap Δr = Δh · tan c kadar küçülür.", "tan c = Δr / Δh = {dr} / {dh} = {a} / {b} ⇒ sin c = {a} / {c} (dik kenarları {a} ve {b} olan dik üçgen).", "n = 1 / sin c = {c} / {a} = {n:2}. (Sık hatalar: cos c ile bölmek, tan c'yi n sanmak, c / (2a) yazmak.)"],
          ["The ray from the diver's eye to the edge of the window reaches the surface at the critical angle c; window radius r = h · tan c. If the diver rises by Δh the radius shrinks by Δr = Δh · tan c.", "tan c = Δr / Δh = {dr} / {dh} = {a} / {b} ⇒ sin c = {a} / {c} (right triangle with legs {a} and {b}).", "n = 1 / sin c = {c} / {a} = {n:2}. (Common mistakes: dividing by cos c, taking tan c as n, writing c / (2a).)"],
          ["Der Strahl vom Auge des Tauchers zum Fensterrand trifft die Oberfläche unter dem Grenzwinkel c; Fensterradius r = h · tan c. Steigt der Taucher um Δh, schrumpft der Radius um Δr = Δh · tan c.", "tan c = Δr / Δh = {dr} / {dh} = {a} / {b} ⇒ sin c = {a} / {c} (rechtwinkliges Dreieck mit den Katheten {a} und {b}).", "n = 1 / sin c = {c} / {a} = {n:2}. (Häufige Fehler: durch cos c teilen, tan c als n nehmen, c / (2a) schreiben.)"]),
      },
      { // 5: yarım silindir cam blok; tam yansıma açısından camın indisi
        vars: {
          c: { values: [30, 37, 45, 53] }, nm: { values: [1.2, 1.25, 1.3, 1.4] },
          sc: "if(c == 30, 0.5, if(c == 37, 0.6, if(c == 45, sqrt(2) / 2, 0.8)))", cc: "if(c == 30, sqrt(3) / 2, if(c == 37, 0.8, if(c == 45, sqrt(2) / 2, 0.6)))",
          ng: "nm / sc", d1: "nm * sc", d2: "nm / cc", d3: "1 / sc", d4: "nm * cc", d5: "nm / (2 * sc)",
        },
        where: ["ng <= 2.8", ...distinct(["ng", "d1", "d2", "d3", "d4", "d5"], 2)],
        answer: "ng", decimals: 2, unit: "",
        distractors: ["d3", "d2", "d1", "d4", "d5"],
        text: T(
          "Optik masada, düz yüzü yatay olan yarım silindir biçimli bir cam bloğun düz yüzü, kırıcılık indisi {nm} olan şeffaf bir yağla kaplanmıştır. Bir lazer, bloğun eğri yüzeyine dik gelecek biçimde merkeze yöneltiliyor; ışın merkezde düz yüzeye düşeyle {c}° açıyla çarpıyor. Bu açıda yağa geçen ışın yüzeyi tam sıyırıyor (kırılma açısı 90°). Camın kırıcılık indisi kaçtır? (sin 30° = 0,5; sin 37° = 0,6; sin 45° = √2/2; sin 53° = 0,8)",
          "On an optical bench the flat face of a semicircular glass block, which lies horizontal, is covered with a transparent oil of refractive index {nm}. A laser is aimed at the centre along a radius of the curved surface, so it meets the flat face at the centre at {c}° to the vertical. At this angle the refracted ray in the oil just grazes the surface (angle of refraction 90°). What is the refractive index of the glass? (sin 30° = 0.5; sin 37° = 0.6; sin 45° = √2/2; sin 53° = 0.8)",
          "Auf einer optischen Bank ist die waagerechte ebene Fläche eines halbkreisförmigen Glasblocks mit einem durchsichtigen Öl der Brechzahl {nm} bedeckt. Ein Laser wird entlang eines Radius der gekrümmten Fläche auf den Mittelpunkt gerichtet und trifft die ebene Fläche dort unter {c}° zur Senkrechten. Bei diesem Winkel streift der gebrochene Strahl im Öl gerade die Oberfläche (Brechungswinkel 90°). Wie groß ist die Brechzahl des Glases? (sin 30° = 0,5; sin 37° = 0,6; sin 45° = √2/2; sin 53° = 0,8)"),
        figure: (v, f) => {
          const s = f.svg(320, 190), cx = 160, cy = 80, R = 70, th = v.c * Math.PI / 180, sn = Math.sin(th), cs = Math.cos(th);
          const P = (r, a) => [cx - r * Math.sin(a), cy + r * Math.cos(a)], L = P(R + 12, th), lab = P(40, th + 0.25);
          s.add(f.rect(60, cy - 40, 200, 40, "liq"), f.path(`M${cx - R},${cy} A${R},${R} 0 0 0 ${cx + R},${cy} Z`, "obj"), f.line(60, cy, 260, cy),
            f.dashed(cx, cy - 45, cx, cy + R + 8), f.arrow(P(R, th)[0], P(R, th)[1], cx, cy, "acc"), f.arrow(cx, cy - 1, cx + 90, cy - 1, "acc"),
            f.path(`M${cx},${cy + 24} A24,24 0 0 1 ${P(24, th)[0]},${P(24, th)[1]}`, "thin"),
            f.rect(L[0] - 9, L[1] - 5, 18, 10, "lamp"));
          s.add(f.text(lab[0] - 2, lab[1], f.$("c") + "°", { size: 11, cls: "mut", a: "end" }), f.text(L[0] - 14, L[1] + 14, f.t({ tr: "lazer", en: "laser", de: "Laser" }), { size: 11, cls: "mut", a: "end" }),
            f.text(cx, cy + R + 24, f.t({ tr: "cam  n = ?", en: "glass  n = ?", de: "Glas  n = ?" }), { size: 11 }), f.text(250, cy - 20, f.t({ tr: "yağ  n = ", en: "oil  n = ", de: "Öl  n = " }) + f.$("nm"), { size: 11, cls: "mut", a: "end" }));
          return s;
        },
        steps: T(
          ["Kırılan ışın yüzeyi sıyırıyorsa kırılma açısı 90°'dir; gelme açısı sınır açısıdır: c = {c}°.", "Snell yasası: n<sub>cam</sub> · sin {c}° = n<sub>yağ</sub> · sin 90° = {nm}.", "n<sub>cam</sub> = {nm} / {sc:3} = {ng:2}. (Sık hatalar: bölmek yerine çarpmak, yağın indisini unutup 1 / sin c yazmak, cos kullanmak.)"],
          ["If the refracted ray grazes the surface the angle of refraction is 90°; the angle of incidence is the critical angle: c = {c}°.", "Snell's law: n<sub>glass</sub> · sin {c}° = n<sub>oil</sub> · sin 90° = {nm}.", "n<sub>glass</sub> = {nm} / {sc:3} = {ng:2}. (Common mistakes: multiplying instead of dividing, forgetting the oil and writing 1 / sin c, using cos.)"],
          ["Streift der gebrochene Strahl die Oberfläche, ist der Brechungswinkel 90°; der Einfallswinkel ist der Grenzwinkel: c = {c}°.", "Snellsches Gesetz: n<sub>Glas</sub> · sin {c}° = n<sub>Öl</sub> · sin 90° = {nm}.", "n<sub>Glas</sub> = {nm} / {sc:3} = {ng:2}. (Häufige Fehler: multiplizieren statt dividieren, das Öl vergessen und 1 / sin c schreiben, cos verwenden.)"]),
      },
    ],

  });

  // ---------- 2) İki düzlem ayna arasında ışın yolu (şekilli) ----------
  // İki ayna şekli; alLabel verilirse α yerine o yazılır (α sorulan kurgular için)
  // v1 (ad6e2be) şekli: ana kalıp için korunur
  const mirrorsFigV1 = (alLabel) => (v, f) => {
    const rad = Math.PI / 180, a = v.al * rad, t = v.th * rad, b = (180 - v.al - v.th) * rad;
    // matematik koordinatları (y yukarı), OP1 = 1
    const OP2 = Math.sin(t) / Math.sin(b);
    const P1 = [1, 0], P2 = [OP2 * Math.cos(a), OP2 * Math.sin(a)];
    const S = [1 + 0.85 * Math.cos(t), 0.85 * Math.sin(t)];
    const oa = 2 * a - Math.PI + t;                 // M2'den yansıyan ışının yönü
    const E = [P2[0] + 0.55 * Math.cos(oa), P2[1] + 0.55 * Math.sin(oa)];
    const L2 = OP2 + 0.35, M2e = [L2 * Math.cos(a), L2 * Math.sin(a)];
    const M1e = [Math.max(1.4, S[0] + 0.15), 0];
    const pts = [[0, 0], P1, P2, S, E, M2e, M1e];
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const W = 330, H = 220, sc = Math.min((W - 70) / (x1 - x0), (H - 60) / (y1 - y0));
    const X = (p) => 35 + (p[0] - x0) * sc, Y = (p) => H - 30 - (p[1] - y0) * sc;
    const ln = (p, q, c) => f.line(X(p), Y(p), X(q), Y(q), c);
    const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const arr = (p, q) => f.arrow(X(p), Y(p), X(mid(p, q)), Y(mid(p, q)), "acc", 8) + ln(mid(p, q), q, "acc");
    // α: O'da küçük yay; etiket açıortayda, M1'den yansıyan ışına (O'ya uzaklığı sc·sinθ) yetecek kadar yer yoksa
    // açının dışına (M1'in altına) alınır
    const alphaMark = () => {
      const ox = X([0, 0]), oy = Y([0, 0]), room = sc * Math.sin(t), ra = Math.min(16, room * 0.45);
      const arc = f.path(`M${ox + ra},${oy} A${ra},${ra} 0 0 0 ${ox + ra * Math.cos(a)},${oy - ra * Math.sin(a)}`, "thin");
      const rl = ra + 16;
      if (room - rl >= 20) return arc + f.text(ox + rl * Math.cos(a / 2), oy - rl * Math.sin(a / 2) + 4, alLabel || f.$("al") + "°");
      return arc + f.text(ox + 4, oy + 30, alLabel || "α = " + f.$("al") + "°", { a: "start" });
    };
    const s = f.svg(W, H + 16);
    s.add(
      ln([0, 0], M1e, "mirror"), ln([0, 0], M2e, "mirror"),
      arr(S, P1), arr(P1, P2), arr(P2, E),
      f.dot(X([0, 0]), Y([0, 0]), 3),
      f.text(X([0, 0]) - 6, Y([0, 0]) + 14, "O", { cls: "b" }),
      f.text(X(M1e) - 4, Y(M1e) + 16, "M_1", { a: "end" }),
      f.text(X(M2e) + ((Math.cos(a) >= 0) !== !!f.dimHalo ? 8 : -8), Y(M2e), "M_2", { a: (Math.cos(a) >= 0) !== !!f.dimHalo ? "start" : "end" }), // v2: etiket aynanın yansıyan ışın tarafının dışında
      alphaMark(),
      f.text(X(P1) + 30 * Math.cos(t / 2), Y(P1) - 30 * Math.sin(t / 2) + 4, f.$("th") + "°", { a: "start" }),
    );
    return s;
  };
  const mirrorsFig = (alLabel) => (v, f) => {
    const rad = Math.PI / 180, a = v.al * rad, t = v.th * rad, b = (180 - v.al - v.th) * rad;
    // matematik koordinatları (y yukarı), OP1 = 1
    const OP2 = Math.sin(t) / Math.sin(b);
    const P1 = [1, 0], P2 = [OP2 * Math.cos(a), OP2 * Math.sin(a)];
    const S = [1 + 0.85 * Math.cos(t), 0.85 * Math.sin(t)];
    const oa = 2 * a - Math.PI + t;                 // M2'den yansıyan ışının yönü
    const E = [P2[0] + 0.55 * Math.cos(oa), P2[1] + 0.55 * Math.sin(oa)];
    const L2 = OP2 + 0.35, M2e = [L2 * Math.cos(a), L2 * Math.sin(a)];
    const M1e = [Math.max(1.4, S[0] + 0.15), 0];
    const pts = [[0, 0], P1, P2, S, E, M2e, M1e];
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const W = 330, H = 220, sc = Math.min((W - 70) / (x1 - x0), (H - 60) / (y1 - y0));
    const X = (p) => 35 + (p[0] - x0) * sc, Y = (p) => H - 30 - (p[1] - y0) * sc;
    const ln = (p, q, c) => f.line(X(p), Y(p), X(q), Y(q), c);
    const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const arr = (p, q) => f.arrow(X(p), Y(p), X(mid(p, q)), Y(mid(p, q)), "acc", 8) + ln(mid(p, q), q, "acc");
    // α: O'da küçük yay; etiket açıortayda, M1'den yansıyan ışına (O'ya uzaklığı sc·sinθ) yetecek kadar yer yoksa
    // açının dışına (M1'in altına) alınır
    const alphaMark = () => {
      const ox = X([0, 0]), oy = Y([0, 0]), room = sc * Math.sin(t), ra = Math.min(16, room * 0.45);
      const arc = f.path(`M${ox + ra},${oy} A${ra},${ra} 0 0 0 ${ox + ra * Math.cos(a)},${oy - ra * Math.sin(a)}`, "thin");
      const rl = ra + 16;
      if (room - rl >= 20 && rl * Math.sin(a / 2) >= 14) return arc + f.text(ox + rl * Math.cos(a / 2), oy - rl * Math.sin(a / 2) + 4, alLabel || f.$("al") + "°");
      return arc + f.text(ox + 4, oy + 30, alLabel || "α = " + f.$("al") + "°", { a: "start" });
    };
    const s = f.svg(W, H + 16);
    s.add(
      ln([0, 0], M1e, "mirror"), ln([0, 0], M2e, "mirror"),
      arr(S, P1), arr(P1, P2), arr(P2, E),
      f.dot(X([0, 0]), Y([0, 0]), 3),
      f.text(X([0, 0]) - 6, Y([0, 0]) + 14, "O", { cls: "b" }),
      f.text(X(M1e) - 4, Y(M1e) + 16, "M_1", { a: "end" }),
      (() => { const sg = Math.sin(oa - a) < 0 ? 1 : -1, nx = -Math.sin(a) * sg, ny = Math.cos(a) * sg, lx = X(M2e) + 14 * nx + 8 * Math.cos(a), ly = Y(M2e) - 14 * ny - 8 * Math.sin(a); return f.text(lx, ly + 4, "M_2", { a: nx >= 0 ? "start" : "end" }); })(),
      alphaMark(),
      f.text(X(P1) + 30 * Math.cos(t / 2), Y(P1) - Math.max(30 * Math.sin(t / 2), 15) + 4, f.$("th") + "°", { a: "start" }),
    );
    return s;
  };
  // Aynalar O'da α açısıyla birleşir. Işın M1'e θ açısıyla (ayna yüzeyiyle) gelir ve aynı açıyla yansır.
  // O–P1–P2 üçgeninde iç açılar α, θ ve β = 180 − α − θ; ışın M2'ye β açısıyla gelir, β açısıyla yansır.
  add({
    id: "fiz11-optik-iki-ayna-isin-yolu", level: 2,
    vars: {
      al: { min: 45, max: 130, step: 5 },
      th: { min: 15, max: 80, step: 5 },
      x: "180 - al - th",
      d1: "th",              // ışının ikinci aynadan da ilk açıyla yansıdığını sanmak
      d2: "90 - x",          // aynayla değil normalle yapılan açıyı vermek
      d3: "90 - al + th",    // θ'yı normalle yapılan açı sanmak (üçgende 90 − θ kullanmak)
      d4: "180 - al",        // üçgende P1'deki açıyı unutmak
    },
    where: ["x >= 20", "x <= 75", "d3 > 0", ...distinct(["x", "d1", "d2", "d3", "d4"], 0)],
    answer: "x", decimals: 0, unit: "°",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Düzlem M<sub>1</sub> ve M<sub>2</sub> aynaları O noktasında birleşmiş ve aralarındaki açı {al}°'dir. Bir ışık ışını şekildeki gibi M<sub>1</sub> aynasına, ayna yüzeyiyle {th}° açı yapacak biçimde geliyor; yansıdıktan sonra M<sub>2</sub> aynasına çarpıyor. Işın M<sub>2</sub> aynasından yansıdıktan sonra M<sub>2</sub> aynasının yüzeyiyle kaç derecelik açı yapar?",
      "Plane mirrors M<sub>1</sub> and M<sub>2</sub> meet at point O, and the angle between them is {al}°. A light ray strikes M<sub>1</sub> as shown, making an angle of {th}° with the mirror surface; after reflection it hits M<sub>2</sub>. After reflecting from M<sub>2</sub>, what angle, in degrees, does the ray make with the surface of M<sub>2</sub>?",
      "Die ebenen Spiegel M<sub>1</sub> und M<sub>2</sub> treffen sich im Punkt O und schließen einen Winkel von {al}° ein. Ein Lichtstrahl trifft wie abgebildet unter einem Winkel von {th}° zur Spiegelfläche auf M<sub>1</sub>; nach der Reflexion trifft er auf M<sub>2</sub>. Welchen Winkel in Grad bildet der Strahl nach der Reflexion an M<sub>2</sub> mit der Fläche von M<sub>2</sub>?",
    ),
    figure: mirrorsFig(),
    v1: { figure: mirrorsFigV1() },
    // Kurgular: iki düzlem aynada yansıma geometrisi; lazer gösterisinde aynalar arası açı, geri dönen ışın, M1'e paralel gelen ışın, M1'e paralel çıkan ışın.
    scenarios: [
      {}, // 1: M2'den yansıyan ışının M2 ile yaptığı açı (ana şablon)
      { // 2: iki paralel ayna arasında zikzak; çıkıncaya kadar yansıma sayısı
        vars: {
          d: { values: [4, 5, 6, 8] }, s: { values: [8, 10, 12, 15, 16] }, L: { min: 40, max: 110, step: 5 },
          n: "floor(L / s)", d1: "n + 1", d2: "n - 1", d3: "floor(L / (2 * s))", d4: "floor(L / d)", d5: "n + 2",
        },
        where: ["s > d", "L / s != round(L / s)", "n >= 3", "n <= 9", "d * 300 / L >= 34", "d * 300 / L <= 80", ...distinct(["n", "d1", "d2", "d3", "d4", "d5"], 0)],
        answer: "n", decimals: 0, unit: "",
        distractors: ["d1", "d2", "d4", "d3", "d5"],
        text: T(
          "Bir ışık deneyinde boyları {L} cm olan iki paralel düz ayna, yansıtıcı yüzleri birbirine dönük ve aralarında {d} cm olacak biçimde yerleştirilmiştir. Bir lazer ışını alt aynanın sol ucundan çıkıp üst aynaya gidiyor ve üst aynaya, çıkış noktasının yatayda {s} cm ilerisindeki noktada çarpıyor. Işın aynaların arasından sağ uçtan çıkıncaya kadar iki aynadan toplam kaç kez yansır?",
          "In a light experiment two parallel plane mirrors, each {L} cm long, face each other {d} cm apart. A laser beam leaves the left end of the lower mirror and travels to the upper mirror, striking it at a point {s} cm further along horizontally. How many times in total is the beam reflected from the two mirrors before it leaves through the right-hand end?",
          "In einem Lichtexperiment stehen zwei parallele ebene Spiegel von je {L} cm Länge mit den spiegelnden Flächen zueinander im Abstand von {d} cm. Ein Laserstrahl verlässt das linke Ende des unteren Spiegels und trifft den oberen Spiegel an einer Stelle, die waagerecht {s} cm weiter liegt. Wie oft wird der Strahl insgesamt an den beiden Spiegeln reflektiert, bevor er am rechten Ende austritt?"),
        figure: (v, f) => {
          const x0 = 26, kx = 300 / v.L, yl = 132, yu = yl - v.d * kx, sp = v.s * kx;
          const s = f.svg(410, 190);
          for (let x = x0 + 4; x <= x0 + 300; x += 9) s.add(f.line(x, yl + 1, x - 6, yl + 7, "thin"), f.line(x, yu - 1, x - 6, yu - 7, "thin"));
          s.add(f.line(x0, yl, x0 + 300, yl, "mirror"), f.line(x0, yu, x0 + 300, yu, "mirror"));
          const pts = [[x0, yl]];
          for (let i = 1; i * v.s < v.L; i++) pts.push([x0 + i * sp, i % 2 ? yu : yl]);
          const last = pts[pts.length - 1], fr = (x0 + 300 - last[0]) / sp, lastUp = (pts.length - 1) % 2 === 1;
          pts.push([x0 + 300, lastUp ? yu + (yl - yu) * fr : yl - (yl - yu) * fr]);
          for (let i = 0; i + 1 < pts.length; i++) s.add(i === 0 || i === pts.length - 2 ? f.arrow(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], "acc", 7) : f.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], "acc"));
          s.add(f.dot(x0, yl, 3), f.dimV(x0 + 322, yu, yl, "d = " + f.$("d") + " cm", false), f.dimH(x0, x0 + sp, yu - 16, "s = " + f.$("s") + " cm", false), f.dimH(x0, x0 + 300, yl + 24, "L = " + f.$("L") + " cm", true));
          return s;
        },
        steps: T(
          ["Işık üst ve alt aynaya sırayla, yatayda her seferinde {s} cm ilerleyerek çarpar: yansıma noktaları x = {s}, {=2*s}, {=3*s}, … cm'dedir (iki ayna paralel olduğundan her yansımada ışın aynaya aynı açıyla gelir).", "Yansıma sayısı, x = k · {s} < {L} koşulunu sağlayan k tam sayılarının sayısıdır: k < {L} / {s} = {=L/s:2}.", "En büyük k değeri {n} olduğundan toplam {n} yansıma olur. (Sık hatalar: yukarı yuvarlamak, {L}/{d} oranını almak, yansıma sayısını yarıya bölmek.)"],
          ["The beam hits the upper and lower mirrors alternately, advancing {s} cm horizontally each time: the reflection points are at x = {s}, {=2*s}, {=3*s}, … cm (the mirrors are parallel, so the angle to the mirror stays the same).", "The number of reflections is the number of integers k with x = k · {s} < {L}: k < {L} / {s} = {=L/s:2}.", "The largest k is {n}, so there are {n} reflections in total. (Common mistakes: rounding up, using {L}/{d}, halving the count.)"],
          ["Der Strahl trifft abwechselnd den oberen und den unteren Spiegel und kommt jedes Mal {s} cm waagerecht voran: Die Reflexionspunkte liegen bei x = {s}, {=2*s}, {=3*s}, … cm (die Spiegel sind parallel, der Winkel zur Fläche bleibt gleich).", "Die Zahl der Reflexionen ist die Zahl der ganzen k mit x = k · {s} < {L}: k < {L} / {s} = {=L/s:2}.", "Das größte k ist {n}, also gibt es {n} Reflexionen. (Häufige Fehler: aufrunden, {L}/{d} rechnen, die Anzahl halbieren.)"]),
      },
      { // 3: bisiklet reflektörü: dik köşe yansıtıcıda gelen ve çıkan ışın arasındaki uzaklık
        vars: {
          p: { values: [1, 2] }, m: { values: [1, 2, 3, 4, 5] }, a: "pick(p, 3, 4) * m", b: "pick(p, 4, 3) * m", h: "5 * m",
          D: "2 * a * b / h", d1: "a * b / h", d2: "h", d3: "a + b", d4: "2 * a * b / (a + b)", d5: "2 * pick(p, 4, 3) * m",
        },
        where: [...distinct(["D", "d1", "d2", "d3", "d4", "d5"], 1)],
        answer: "D", decimals: 1, unit: "cm",
        distractors: ["d1", "d2", "d4", "d3", "d5"],
        text: T(
          "Bir bisikletin arka reflektörü, birbirine dik iki düz aynadan (köşe yansıtıcı) oluşur. Kesit düzleminde bir ışık ışını önce yatay M<sub>1</sub> aynasına, köşeden {a} cm uzaktaki bir noktada çarpıyor; yansıyıp dikey M<sub>2</sub> aynasına köşeden {b} cm yükseklikteki bir noktada çarpıyor ve yansıyarak reflektörden çıkıyor. Gelen ışın ile çıkan ışın birbirine paralel olduğuna göre bu iki ışın arasındaki dik uzaklık kaç cm'dir?",
          "A bicycle's rear reflector is a corner reflector made of two plane mirrors at right angles. In the cross-section a light ray first strikes the horizontal mirror M<sub>1</sub> at a point {a} cm from the corner, reflects and strikes the vertical mirror M<sub>2</sub> at a point {b} cm above the corner, and leaves the reflector. The incoming and outgoing rays are parallel; what is the perpendicular distance between them, in cm?",
          "Der Rückstrahler eines Fahrrads ist ein Winkelspiegel aus zwei zueinander senkrechten ebenen Spiegeln. Im Querschnitt trifft ein Lichtstrahl zuerst den waagerechten Spiegel M<sub>1</sub> in {a} cm Abstand von der Ecke, wird reflektiert, trifft den senkrechten Spiegel M<sub>2</sub> in {b} cm Höhe über der Ecke und verlässt den Rückstrahler. Einfallender und austretender Strahl sind parallel; wie groß ist ihr senkrechter Abstand in cm?"),
        figure: (v, f) => {
          const h = v.h, c = v.a / h, sn = v.b / h, w = Math.max(0, (v.a * v.a - v.b * v.b) / h) + 0.4 * h, t = w + 0.8 * h;
          const my = v.b + t * sn;
          const sc = Math.min(250 / (v.a + t * c), 175 / my), ox = 54, oy = 196;
          const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
          const s = f.svg(380, 252);
          for (let y = 26; y <= oy; y += 9) s.add(f.line(ox - 1, y, ox - 7, y - 5, "thin"));
          for (let x = ox + 6; x <= ox + 300; x += 9) s.add(f.line(x, oy + 1, x - 6, oy + 7, "thin"));
          s.add(f.line(ox, oy, ox + 305, oy, "mirror"), f.line(ox, oy, ox, 14, "mirror"),
            f.arrow(X(v.a + t * c), Y(t * sn), X(v.a), Y(0), "acc", 8), f.arrow(X(v.a), Y(0), X(0), Y(v.b), "acc", 8), f.arrow(X(0), Y(v.b), X(t * c), Y(v.b + t * sn), "acc", 8));
          const xx = [w * c, v.b + w * sn], ft = [xx[0] + v.D * sn, xx[1] - v.D * c];
          s.add(f.dashed(X(xx[0]), Y(xx[1]), X(ft[0]), Y(ft[1])), f.dot(X(0), Y(0), 3),
            f.text(X(xx[0]) + 10, (Y(xx[1]) + Y(ft[1])) / 2 - 14, "D = ?", { a: "start", halo: true }),
            f.dimH(X(0), X(v.a), oy + 22, f.$("a") + " cm", true), f.dimV(ox - 16, Y(v.b), oy, f.$("b") + " cm", true),
            f.text(X(0) + 8, oy - 12, "O", { a: "start", cls: "b", halo: true }), f.text(ox + 300, oy - 12, "M_1", { a: "end", halo: true }), f.text(ox + 12, 22, "M_2", { a: "start", halo: true }));
          return s;
        },
        steps: T(
          ["Köşeyi orijin, M<sub>1</sub>'i x, M<sub>2</sub>'yi y ekseni alalım. Işın P<sub>1</sub>({a}; 0) ile P<sub>2</sub>(0; {b}) noktalarından geçer; P<sub>1</sub>P<sub>2</sub> uzaklığı √({a}² + {b}²) = {h} cm, ışının M<sub>1</sub> ile yaptığı açı için sin θ = {b}/{h}, cos θ = {a}/{h}.", "Dik köşe yansıtıcıda iki yansımadan sonra ışın, geldiği yönün tam tersine paralel çıkar. Gelen ışının doğrusu P<sub>1</sub>'den geçer ve köşeye dik uzaklığı {a} · sin θ = {a} · {b}/{h} kadardır. Çıkan ışın, köşeye göre bu doğrunun simetriği olan doğru üzerindedir.", "İki doğru arasındaki uzaklık D = 2 · {a} · {b} / {h} = {D:1} cm. (Sık hatalar: yarısını almak, {h} cm'yi yazmak, {a} + {b} kullanmak.)"],
          ["Take the corner as origin, M<sub>1</sub> as the x-axis and M<sub>2</sub> as the y-axis. The ray passes through P<sub>1</sub>({a}, 0) and P<sub>2</sub>(0, {b}); P<sub>1</sub>P<sub>2</sub> = √({a}² + {b}²) = {h} cm, so for the angle θ with M<sub>1</sub>: sin θ = {b}/{h}, cos θ = {a}/{h}.", "In a right-angle corner reflector the ray leaves exactly antiparallel to the incoming direction. The incoming line passes through P<sub>1</sub>, at perpendicular distance {a} · sin θ = {a} · {b}/{h} from the corner. The outgoing ray lies on the mirror image of this line about the corner.", "Distance between the lines: D = 2 · {a} · {b} / {h} = {D:1} cm. (Common mistakes: half of it, giving {h} cm, using {a} + {b}.)"],
          ["Ecke als Ursprung, M<sub>1</sub> als x-Achse und M<sub>2</sub> als y-Achse. Der Strahl geht durch P<sub>1</sub>({a}; 0) und P<sub>2</sub>(0; {b}); P<sub>1</sub>P<sub>2</sub> = √({a}² + {b}²) = {h} cm, für den Winkel θ zu M<sub>1</sub> gilt also sin θ = {b}/{h}, cos θ = {a}/{h}.", "Im rechtwinkligen Winkelspiegel verlässt der Strahl das System genau antiparallel zur Einfallsrichtung. Die einfallende Gerade geht durch P<sub>1</sub> und hat von der Ecke den senkrechten Abstand {a} · sin θ = {a} · {b}/{h}. Der austretende Strahl liegt auf dem an der Ecke gespiegelten Bild dieser Geraden.", "Abstand der Geraden: D = 2 · {a} · {b} / {h} = {D:1} cm. (Häufige Fehler: nur die Hälfte, {h} cm angeben, {a} + {b} verwenden.)"]),
      },
      { // 4: V biçimli ışık tuzağı: M1'e paralel giren ışının yansıma sayısı
        vars: {
          al: { values: [14, 16, 22, 25, 35, 40, 50, 70] }, n: "ceil(180 / al) - 1",
          d1: "n + 1", d2: "n - 1", d3: "ceil(90 / al)", d4: "ceil(360 / al) - 1", d5: "n + 2",
        },
        where: [...distinct(["n", "d1", "d2", "d3", "d4", "d5"], 0), "n >= 2", "d2 >= 1"],
        answer: "n", decimals: 0, unit: "",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Bir bilim müzesindeki ışık tuzağı, O noktasında birleşen ve aralarındaki açı {al}° olan iki düz aynadan (V biçimi) oluşur. Dar bir lazer demeti, M<sub>1</sub> aynasına paralel olarak V'nin ağzından içeri giriyor; aynalar arasında yansıya yansıya ilerleyip bir süre sonra V'nin ağzından geri çıkıyor. Demet çıkıncaya kadar toplam kaç yansıma yapar?",
          "A light trap in a science museum consists of two plane mirrors joined at point O with an angle of {al}° between them (a V shape). A narrow laser beam enters the mouth of the V parallel to mirror M<sub>1</sub>, is reflected back and forth between the mirrors and eventually leaves through the mouth again. How many reflections does the beam make before it leaves?",
          "Eine Lichtfalle in einem Wissenschaftsmuseum besteht aus zwei ebenen Spiegeln, die sich im Punkt O unter einem Winkel von {al}° treffen (V-Form). Ein schmaler Laserstrahl tritt parallel zum Spiegel M<sub>1</sub> in die Öffnung des V ein, wird zwischen den Spiegeln hin und her reflektiert und verlässt die Öffnung schließlich wieder. Wie viele Reflexionen macht der Strahl, bevor er austritt?"),
        figure: (v, f) => {
          const r = Math.PI / 180, A = v.al * r, Lm = 150, mir = [0, A];
          const trace = (hh) => {                                   // ışın izleme: M1'e paralel (−x yönü), M1 y = 0, M2 O'dan A açısıyla
            let p = [Lm, hh], d = [-1, 0], pts = [[p[0] + 12, p[1]]], mx = 0;
            for (let it = 0; it < 60; it++) {
              let best = null;
              for (let i = 0; i < 2; i++) {
                const u = [Math.cos(mir[i]), Math.sin(mir[i])], nn = [-u[1], u[0]], dn = d[0] * nn[0] + d[1] * nn[1];
                if (Math.abs(dn) < 1e-12) continue;
                const t = -(p[0] * nn[0] + p[1] * nn[1]) / dn;
                if (t < 1e-9) continue;
                const q = [p[0] + t * d[0], p[1] + t * d[1]];
                if (q[0] * u[0] + q[1] * u[1] < 0) continue;
                if (!best || t < best.t) best = { t, q, u };
              }
              if (!best) { pts.push([p[0] + 30 * d[0], p[1] + 30 * d[1]]); break; }
              mx = Math.max(mx, Math.hypot(best.q[0], best.q[1]));
              pts.push(best.q); const du = d[0] * best.u[0] + d[1] * best.u[1]; d = [2 * du * best.u[0] - d[0], 2 * du * best.u[1] - d[1]]; p = best.q;
            }
            return { pts, mx };
          };
          const hh = Lm / (1.15 * trace(1).mx), pts = trace(hh).pts, sc = Math.min(2.2, 330 / Lm, 125 / (Lm * Math.sin(A)));
          const ox = 30, oy = 150, X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
          const s = f.svg(380, 200);
          s.add(f.line(X(0), Y(0), X(Lm), Y(0), "mirror"), f.line(X(0), Y(0), X(Lm * Math.cos(A)), Y(Lm * Math.sin(A)), "mirror"));
          for (let i = 0; i + 1 < pts.length; i++) s.add(i === 0 || i === pts.length - 2 ? f.arrow(X(pts[i][0]), Y(pts[i][1]), X(pts[i + 1][0]), Y(pts[i + 1][1]), "acc", 7) : f.line(X(pts[i][0]), Y(pts[i][1]), X(pts[i + 1][0]), Y(pts[i + 1][1]), "acc"));
          const ra = 26;
          s.add(f.dot(X(0), Y(0), 3), f.path(`M${X(0) + ra},${Y(0)} A${ra},${ra} 0 0 0 ${X(0) + ra * Math.cos(A)},${Y(0) - ra * Math.sin(A)}`, "thin"),
            f.text(X(0) + 10, Y(0) + 30, "α = " + f.$("al") + "°", { a: "start", halo: true }), f.text(X(0) - 4, Y(0) + 14, "O", { cls: "b", halo: true }),
            f.text(X(Lm) - 4, Y(0) + 14, "M_1", { a: "end", halo: true }), f.text(X(Lm * Math.cos(A)) - 8, Y(Lm * Math.sin(A)) - 10, "M_2", { a: "end", halo: true }));
          return s;
        },
        steps: T(
          ["Aynaları açarak (görüntü yöntemi) düşünelim: ışın düz bir doğru boyunca ilerler; M<sub>1</sub>'e paralel bu doğru, her yansımada bir sonraki ayna görüntüsünü keser. Ayna görüntüleri O'dan çıkıp M<sub>1</sub> ile {al}°, {=2*al}°, {=3*al}°, … açı yapan ışınlardır.", "Doğru M<sub>1</sub>'e paralel olduğundan yalnız k · {al}° < 180° olan görüntü ışınlarını keser: k < 180 / {al} = {=180/al:2}.", "k en çok {n} olur; her kesişim bir yansımadır: {n} yansıma. (Sık hatalar: yukarı yuvarlamak ({=ceil(180/al)}), 360/α kullanmak.)"],
          ["Unfold the mirrors (image method): the ray runs along one straight line, parallel to M<sub>1</sub>, and each reflection corresponds to crossing the next mirror image. The images are rays from O making {al}°, {=2*al}°, {=3*al}°, … with M<sub>1</sub>.", "Because the line is parallel to M<sub>1</sub>, it crosses only the image rays with k · {al}° < 180°: k < 180 / {al} = {=180/al:2}.", "The largest k is {n}; every crossing is one reflection: {n} reflections. (Common mistakes: rounding up ({=ceil(180/al)}), using 360/α.)"],
          ["Spiegele die Anordnung (Bildmethode): Der Strahl läuft auf einer Geraden parallel zu M<sub>1</sub>, jede Reflexion entspricht dem Schneiden des nächsten Spiegelbilds. Die Bilder sind Strahlen von O mit {al}°, {=2*al}°, {=3*al}°, … zu M<sub>1</sub>.", "Da die Gerade parallel zu M<sub>1</sub> ist, schneidet sie nur Bildstrahlen mit k · {al}° < 180°: k < 180 / {al} = {=180/al:2}.", "Das größte k ist {n}; jeder Schnitt ist eine Reflexion: {n} Reflexionen. (Häufige Fehler: aufrunden ({=ceil(180/al)}), 360/α verwenden.)"]),
      },
      { // 5: denizaltı periskobu: görüntünün gözden uzaklığı
        vars: {
          a: { values: [2, 3, 4, 5, 6, 8] }, H: { values: [1, 1.2, 1.5, 1.8, 2] }, e: { values: [0.2, 0.3, 0.4, 0.5] },
          D: "a + H + e", d1: "a + H", d2: "a + e", d3: "H + e", d4: "a", d5: "(a + H + e) / 2",
        },
        where: [...distinct(["D", "d1", "d2", "d3", "d4", "d5"], 1)],
        answer: "D", decimals: 1, unit: "m",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Bir denizaltı periskobunda, aralarında {H} m düşey uzaklık bulunan iki düz ayna, üstten yatay giren ışık altta yine yatay çıksın diye 45° eğimle yerleştirilmiştir. Bir gemi üst aynayla aynı yükseklikte ve ondan {a} m solda bulunuyor; gözlemcinin gözü alt aynanın {e} m sağındadır. Periskopta görülen geminin görüntüsü, gözlemcinin gözünden kaç m uzaktadır?",
          "In a submarine periscope two plane mirrors are mounted at 45°, {H} m apart vertically, so that a horizontal ray entering at the top leaves horizontally at the bottom. A ship lies {a} m to the left of the upper mirror and at the same height as it; the observer's eye is {e} m to the right of the lower mirror. How far from the observer's eye does the image of the ship appear, in m?",
          "In einem U-Boot-Periskop sind zwei ebene Spiegel unter 45° im senkrechten Abstand von {H} m angebracht, sodass ein waagerecht oben eintretender Strahl unten wieder waagerecht austritt. Ein Schiff liegt {a} m links des oberen Spiegels in gleicher Höhe; das Auge des Beobachters befindet sich {e} m rechts des unteren Spiegels. Wie weit vom Auge entfernt erscheint das Bild des Schiffs, in m?"),
        figure: (v, f) => {
          const k = 255 / (v.a + v.e + 0.1), kh = Math.min(k, 120 / v.H), x0 = 24, yt = 62, xm = x0 + v.a * k, yb = yt + v.H * kh, xe = xm + Math.max(v.e * k, 38);
          const s = f.svg(380, 234);
          // yatay gelen ışın aşağı, aşağı inen ışın sağa yansır: iki ayna da "\\" yönünde ve birbirine paralel
          s.add(f.rect(xm - 14, yt - 20, 28, yb - yt + 40, "obj"),
            f.line(xm - 12, yt - 12, xm + 12, yt + 12, "mirror"), f.line(xm - 12, yb - 12, xm + 12, yb + 12, "mirror"),
            f.arrow(x0 + 18, yt, xm - 2, yt, "acc", 8), f.arrow(xm, yt + 2, xm, yb - 2, "acc", 8), f.arrow(xm + 2, yb, xe - 12, yb, "acc", 8),
            f.circle(xe, yb, 7, "obj"), f.dot(xe - 2, yb, 2), f.circle(x0 + 8, yt, 8, "ghost"),
            f.dimH(x0 + 8, xm, yt - 34, f.$("a") + " m", false), f.dimV(xm - 34, yt, yb, f.$("H") + " m", true), f.dimH(xm, xe, yb + 34, f.$("e") + " m", true),
            f.text(x0 + 8, yt + 20, f.t({ tr: "gemi", en: "ship", de: "Schiff" }), { cls: "mut", halo: true }), f.text(xe, yb - 20, f.t({ tr: "göz", en: "eye", de: "Auge" }), { cls: "mut", halo: true }));
          return s;
        },
        steps: T(
          ["Periskopta gözün gördüğü görüntü, ışının ayna yüzeylerinde katettiği toplam yol kadar uzaktadır: görüntü uzaklığı = ışının geminin bulunduğu yerden gözün bulunduğu yere kadar aldığı yol.", "Yol üç parçadır: gemi → üst ayna {a} m, üst ayna → alt ayna {H} m, alt ayna → göz {e} m (45°'lik ayna ışını 90° döndürür, yol uzunluğunu değiştirmez).", "D = {a} + {H} + {e} = {D:1} m. (Sık hatalar: alt ayna–göz parçasını unutmak, yalnız {a} m yazmak, toplamı ikiye bölmek.)"],
          ["The image the eye sees is as far away as the total path length of the ray via the mirrors: image distance = path from the ship to the eye.", "The path has three parts: ship → upper mirror {a} m, upper mirror → lower mirror {H} m, lower mirror → eye {e} m (a 45° mirror turns the ray by 90° without changing the path length).", "D = {a} + {H} + {e} = {D:1} m. (Common mistakes: forgetting the lower mirror–eye part, giving only {a} m, halving the sum.)"],
          ["Das Bild, das das Auge sieht, ist so weit entfernt wie der gesamte Lichtweg über die Spiegel: Bildweite = Weg vom Schiff bis zum Auge.", "Der Weg hat drei Teile: Schiff → oberer Spiegel {a} m, oberer → unterer Spiegel {H} m, unterer Spiegel → Auge {e} m (ein 45°-Spiegel lenkt den Strahl um 90° ab, ohne den Weg zu ändern).", "D = {a} + {H} + {e} = {D:1} m. (Häufige Fehler: den Teil Spiegel–Auge vergessen, nur {a} m angeben, die Summe halbieren.)"]),
      },
    ],

  });

  // ---------- 3) İnce kenarlı mercekte görüntü özellikleri + yarısı kapatılan mercek (yargı) ----------
  // u > f: gerçek; u < f: sanal. u < 2f: görüntü büyük; u > 2f: küçük. Merceğin yarısı kapatılsa da görüntünün
  // tamamı oluşur (her noktadan gelen ışınların bir kısmı açık yarıdan geçer), yalnız parlaklığı azalır.
  add({
    id: "fiz11-optik-mercek-goruntu-yargi", level: 2,
    vars: {
      f: { values: [10, 12, 15, 20, 24, 30] },
      mu: { values: [0.4, 0.5, 0.6, 0.75, 1.25, 1.5, 1.75, 2.5, 3, 4] },
      u: "f * mu",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
    },
    where: [isInt("u")],
    statements: [
      { text: T("Cismin görüntüsü {if:s1|gerçektir|sanaldır}.", "The image of the object is {if:s1|real|virtual}.", "Das Bild des Gegenstands ist {if:s1|reell|virtuell}."),
        truth: "if(s1, u > f, u < f)" },
      { text: T("Görüntünün boyu cismin boyundan {if:s2|büyüktür|küçüktür}.", "The image is {if:s2|taller|shorter} than the object.", "Das Bild ist {if:s2|größer|kleiner} als der Gegenstand."),
        truth: "if(s2, u < 2 * f, u > 2 * f)" },
      { text: T("Merceğin üst yarısı ışık geçirmeyen bir kartonla kapatılırsa {if:s3|görüntünün yalnız alt yarısı oluşur|görüntünün tamamı oluşur ama parlaklığı azalır}.", "If the upper half of the lens is covered with opaque card, {if:s3|only the lower half of the image is formed|the whole image is still formed but it is dimmer}.", "Wird die obere Hälfte der Linse mit undurchsichtiger Pappe abgedeckt, {if:s3|entsteht nur die untere Hälfte des Bildes|entsteht weiterhin das ganze Bild, es ist aber lichtschwächer}."),
        truth: "1 - s3" },
    ],
    // yanılgı: merceğin yarısı kapatılırsa görüntünün de yarısı kaybolur
    lures: [["if(not (if(s1, u > f, u < f)) and not (if(s2, u < 2 * f, u > 2 * f)) and s3 == 0, 1, if(s1, u > f, u < f))", "if(s2, u < 2 * f, u > 2 * f)", "s3"]],
    text: T(
      "Odak uzaklığı {f} cm olan ince kenarlı (yakınsak) bir merceğin asal ekseni üzerine, mercekten {u} cm uzağa, asal eksene dik duran küçük bir cisim konuyor. Buna göre,",
      "A small object standing perpendicular to the principal axis is placed on the principal axis of a thin converging lens of focal length {f} cm, {u} cm from the lens.",
      "Ein kleiner Gegenstand wird senkrecht zur optischen Achse auf die optische Achse einer dünnen Sammellinse mit der Brennweite {f} cm gestellt, {u} cm von der Linse entfernt.",
    ),
    figure: (v, f) => f.mercekSekli({ f: v.f, u: v.u, bos: true, nesne: f.t({ tr: "cisim", en: "object", de: "Gegenstand" }), fEt: "f = " + v.f + " cm", du: "d₀ = " + f.n(v.u) + " cm" }),
    // Kurgular: görüntü özellikleri; çukur ayna, kalın kenarlı mercek, projeksiyon cihazı, uzağı göremeyen göz ve gözlük.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["if(s1, u > f, u < f)", "if(s2, u < 2 * f, u > 2 * f)", "s3"]],
      figure: undefined,
    },
    scenarios: [
      {}, // 1: ince kenarlı mercek ve yarısı kapatılan mercek (ana şablon)
      { // 2: çukur ayna; cisim aynaya yaklaştırılıyor
        figure: (v, f) => f.kureselAynaSekli({ f: v.f, u: v.u, uV: f.n(v.u), bos: true, fEt: "f = " + v.f + " cm", ho: 16 }),
        vars: {
          f: { values: [10, 12, 15, 20, 24, 30] },
          mu: { values: [0.4, 0.5, 0.6, 0.75, 1.25, 1.5, 1.75, 2.5, 3, 4] },
          u: "f * mu",
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        where: [isInt("u")],
        statements: [
          { text: T("Cismin görüntüsü {if:s1|gerçektir|sanaldır}.", "The image of the object is {if:s1|real|virtual}.", "Das Bild des Gegenstands ist {if:s1|reell|virtuell}."), truth: "if(s1, u > f, u < f)" },
          { text: T("Görüntünün boyu cismin boyundan {if:s2|büyüktür|küçüktür}.", "The image is {if:s2|taller|shorter} than the object.", "Das Bild ist {if:s2|größer|kleiner} als der Gegenstand."), truth: "if(s2, u < 2 * f, u > 2 * f)" },
          { text: T("Cisim aynaya doğru biraz yaklaştırılırsa görüntünün boyu {if:s3|artar|azalır}.", "If the object is moved slightly towards the mirror, the image {if:s3|grows|shrinks}.", "Wird der Gegenstand etwas näher an den Spiegel gerückt, wird das Bild {if:s3|größer|kleiner}."), truth: "if(s3, u > f, u < f)" },
        ],
        lures: null,
        text: T(
          "Odak uzaklığı {f} cm olan bir çukur aynanın asal ekseni üzerine, aynadan {u} cm uzağa, asal eksene dik duran küçük bir mum konuyor. Buna göre,",
          "A small candle standing perpendicular to the principal axis is placed on the principal axis of a concave mirror of focal length {f} cm, {u} cm from the mirror.",
          "Eine kleine Kerze wird senkrecht zur optischen Achse auf die optische Achse eines Hohlspiegels mit der Brennweite {f} cm gestellt, {u} cm vom Spiegel entfernt."),
        steps: T(
          ["Ayna denklemi: 1/f = 1/d + 1/d' → d' = {u} · {f} / ({u} − {f}) = {=u*f/(u-f):1} cm. {if:u > f|d' &gt; 0: görüntü aynanın önünde, gerçek ve terstir.|d' &lt; 0: görüntü aynanın arkasında, sanal ve düzdür.} I. yargı {if:if(s1, u > f, u < f)|doğru|yanlış}.", "Büyütme |d' / d| = {=abs(f/(u-f)):2}. {if:u < 2 * f|Cisim 2f = {=2*f} cm'den yakın: görüntü büyük.|Cisim 2f = {=2*f} cm'den uzak: görüntü küçük.} II. yargı {if:if(s2, u < 2 * f, u > 2 * f)|doğru|yanlış}.", "Büyütme f / Δ ile verilir (Δ: cisim ile odak noktası arasındaki uzaklık). {if:u > f|Cisim odak dışında; aynaya yaklaştıkça odağa yaklaşır, Δ küçülür, görüntü büyür.|Cisim odak içinde; aynaya yaklaştıkça Δ büyür, görüntü küçülür.} III. yargı {if:if(s3, u > f, u < f)|doğru|yanlış}."],
          ["Mirror equation: 1/f = 1/d + 1/d' → d' = {u} · {f} / ({u} − {f}) = {=u*f/(u-f):1} cm. {if:u > f|d' &gt; 0: the image is in front of the mirror, real and inverted.|d' &lt; 0: the image is behind the mirror, virtual and upright.} Statement I is {if:if(s1, u > f, u < f)|true|false}.", "Magnification |d' / d| = {=abs(f/(u-f)):2}. {if:u < 2 * f|The object is closer than 2f = {=2*f} cm: the image is larger.|The object is farther than 2f = {=2*f} cm: the image is smaller.} Statement II is {if:if(s2, u < 2 * f, u > 2 * f)|true|false}.", "The magnification is f / Δ (Δ: distance between object and focal point). {if:u > f|The object is outside the focal point; moving towards the mirror brings it closer to F, Δ shrinks and the image grows.|The object is inside the focal point; moving towards the mirror makes Δ larger and the image shrinks.} Statement III is {if:if(s3, u > f, u < f)|true|false}."],
          ["Spiegelgleichung: 1/f = 1/g + 1/b → b = {u} · {f} / ({u} − {f}) = {=u*f/(u-f):1} cm. {if:u > f|b &gt; 0: Das Bild liegt vor dem Spiegel, reell und umgekehrt.|b &lt; 0: Das Bild liegt hinter dem Spiegel, virtuell und aufrecht.} Aussage I ist {if:if(s1, u > f, u < f)|richtig|falsch}.", "Vergrößerung |b / g| = {=abs(f/(u-f)):2}. {if:u < 2 * f|Der Gegenstand ist näher als 2f = {=2*f} cm: Das Bild ist größer.|Der Gegenstand ist weiter als 2f = {=2*f} cm: Das Bild ist kleiner.} Aussage II ist {if:if(s2, u < 2 * f, u > 2 * f)|richtig|falsch}.", "Die Vergrößerung ist f / Δ (Δ: Abstand zwischen Gegenstand und Brennpunkt). {if:u > f|Der Gegenstand liegt außerhalb des Brennpunkts; rückt er näher an den Spiegel, kommt er F näher, Δ wird kleiner, das Bild größer.|Der Gegenstand liegt innerhalb des Brennpunkts; rückt er näher, wird Δ größer und das Bild kleiner.} Aussage III ist {if:if(s3, u > f, u < f)|richtig|falsch}."]),
      },
      { // 3: kalın kenarlı (ıraksak) mercek
        figure: (v, f) => f.mercekSekli({ f: -v.f, u: v.u, bos: true, nesne: f.t({ tr: "cisim", en: "object", de: "Gegenstand" }), fEt: "|f| = " + v.f + " cm", du: "d₀ = " + v.u + " cm" }),
        vars: {
          f: { values: [10, 12, 15, 20, 24, 30] }, u: { values: [5, 6, 10, 12, 15, 20, 24, 30, 36, 40, 60] },
          v: "u * f / (u + f)", w: "u * f / abs(u - f)",
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        where: ["u != f", isInt("v", 1), "abs(v - w) > 0.5"],
        statements: [
          { text: T("Görüntü {if:s1|sanal ve düzdür|gerçek ve terstir}.", "The image is {if:s1|virtual and upright|real and inverted}.", "Das Bild ist {if:s1|virtuell und aufrecht|reell und umgekehrt}."), truth: "s1" },
          { text: T("Görüntünün boyu cismin boyundan {if:s2|küçüktür|büyüktür}.", "The image is {if:s2|shorter|taller} than the object.", "Das Bild ist {if:s2|kleiner|größer} als der Gegenstand."), truth: "s2" },
          { text: T("Görüntü mercekten {=if(s3, v, w):1} cm uzakta oluşur.", "The image forms {=if(s3, v, w):1} cm from the lens.", "Das Bild entsteht {=if(s3, v, w):1} cm von der Linse entfernt."), truth: "s3" },
        ],
        lures: null,
        text: T(
          "Bir kapı gözetleme merceği (ıraksak mercek), odak uzaklığı {f} cm olan kalın kenarlı bir mercek gibi davranır. Dışarıda, merceğin asal ekseni üzerinde ve mercekten {u} cm ötede, eksene dik duran küçük bir oyuncak bulunuyor. Buna göre,",
          "A door peephole acts like a thick-edged (diverging) lens of focal length {f} cm. Outside, on the principal axis and {u} cm from the lens, a small toy stands perpendicular to the axis.",
          "Ein Türspion wirkt wie eine Zerstreuungslinse mit {f} cm Brennweite. Draußen steht auf der optischen Achse, {u} cm von der Linse entfernt, ein kleines Spielzeug senkrecht zur Achse."),
        steps: T(
          ["Iraksak mercekte kırılan ışınlar dağılır; uzantıları cisimle aynı tarafta kesişir. Cisim nerede olursa olsun görüntü sanal ve düzdür → I. yargı {if:s1|doğru|yanlış}.", "Görüntü her zaman cisimden küçüktür; büyütme f / (d + f) = {f} / {=u+f} = {=f/(u+f):2} &lt; 1 → II. yargı {if:s2|doğru|yanlış}.", "1/f = 1/d + 1/d' ve f = −{f} cm: 1/d' = −1/{f} − 1/{u} → |d'| = {u} · {f} / ({u} + {f}) = {v:1} cm. Yargıdaki değer {=if(s3, v, w):1} cm → III. yargı {if:s3|doğru|yanlış}."],
          ["In a diverging lens the refracted rays spread out; their extensions meet on the object's side. Wherever the object is, the image is virtual and upright → statement I is {if:s1|true|false}.", "The image is always smaller than the object; magnification f / (d + f) = {f} / {=u+f} = {=f/(u+f):2} &lt; 1 → statement II is {if:s2|true|false}.", "1/f = 1/d + 1/d' with f = −{f} cm: 1/d' = −1/{f} − 1/{u} → |d'| = {u} · {f} / ({u} + {f}) = {v:1} cm. The statement gives {=if(s3, v, w):1} cm → statement III is {if:s3|true|false}."],
          ["Bei einer Zerstreuungslinse laufen die gebrochenen Strahlen auseinander; ihre Verlängerungen schneiden sich auf der Gegenstandsseite. Wo auch immer der Gegenstand steht, das Bild ist virtuell und aufrecht → Aussage I ist {if:s1|richtig|falsch}.", "Das Bild ist immer kleiner; Vergrößerung f / (g + f) = {f} / {=u+f} = {=f/(u+f):2} &lt; 1 → Aussage II ist {if:s2|richtig|falsch}.", "1/f = 1/g + 1/b mit f = −{f} cm: 1/b = −1/{f} − 1/{u} → |b| = {u} · {f} / ({u} + {f}) = {v:1} cm. In der Aussage steht {=if(s3, v, w):1} cm → Aussage III ist {if:s3|richtig|falsch}."]),
      },
      { // 4: projeksiyon cihazı; slayt ve perde
        figure: (v, f) => f.mercekSekli({ f: v.f, u: v.u, bos: true, nesne: f.t({ tr: "slayt", en: "slide", de: "Dia" }), fEt: "f = " + v.f + " cm", du: "d₀ = " + f.n(v.u) + " cm" }),
        vars: {
          f: { values: [10, 12, 15, 20] }, mu: { values: [1.1, 1.2, 1.25, 1.4, 1.5, 1.6, 1.75, 1.8] },
          u: "f * mu", v: "u * f / (u - f)", m: "f / (u - f)",
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        where: [isInt("u", 1), isInt("m", 2)],
        statements: [
          { text: T("Perdedeki görüntü slayta göre {if:s1|terstir|düzdür}.", "The image on the screen is {if:s1|inverted|upright} relative to the slide.", "Das Bild auf dem Schirm ist gegenüber dem Dia {if:s1|umgekehrt|aufrecht}."), truth: "s1" },
          { text: T("Görüntünün boyu slaydın boyunun {=if(s2, m, 1 / m):2} katıdır.", "The image is {=if(s2, m, 1 / m):2} times as tall as the slide.", "Das Bild ist {=if(s2, m, 1 / m):2}-mal so hoch wie das Dia."), truth: "s2" },
          { text: T("Perde mercekten biraz uzaklaştırılırsa, net görüntü için slayt merceğe {if:s3|yaklaştırılmalıdır|uzaklaştırılmalıdır}.", "If the screen is moved a little further from the lens, the slide must be moved {if:s3|closer to|further from} the lens to get a sharp image again.", "Wird der Schirm etwas weiter von der Linse weggerückt, muss das Dia für ein scharfes Bild {if:s3|näher an die Linse|weiter von der Linse weg} gerückt werden."), truth: "s3" },
        ],
        lures: null,
        text: T(
          "Bir projeksiyon cihazında odak uzaklığı {f} cm olan ince kenarlı bir mercek kullanılıyor. Slayt mercekten {u} cm uzaktayken perdede net bir görüntü oluşuyor. Buna göre,",
          "A projector uses a thin converging lens of focal length {f} cm. With the slide {u} cm from the lens, a sharp image forms on the screen.",
          "Ein Projektor verwendet eine dünne Sammellinse mit der Brennweite {f} cm. Steht das Dia {u} cm vor der Linse, entsteht auf dem Schirm ein scharfes Bild."),
        steps: T(
          ["Perdede oluşan görüntü gerçektir; ince kenarlı mercekte gerçek görüntü terstir → I. yargı {if:s1|doğru|yanlış}. (Bu yüzden slaytlar cihaza ters takılır.)", "d' = {u} · {f} / ({u} − {f}) = {v:1} cm; büyütme d' / d = {f} / ({u} − {f}) = {m:2}. Yargıdaki değer {=if(s2, m, 1 / m):2} → II. yargı {if:s2|doğru|yanlış}.", "1/d = 1/f − 1/d': d' büyüyünce 1/d' küçülür, 1/d büyür, yani d küçülür. Slayt merceğe yaklaştırılmalıdır → III. yargı {if:s3|doğru|yanlış}."],
          ["The image on the screen is real; a real image from a converging lens is inverted → statement I is {if:s1|true|false}. (That is why slides are put in upside down.)", "d' = {u} · {f} / ({u} − {f}) = {v:1} cm; magnification d' / d = {f} / ({u} − {f}) = {m:2}. The statement gives {=if(s2, m, 1 / m):2} → statement II is {if:s2|true|false}.", "1/d = 1/f − 1/d': as d' grows, 1/d' falls and 1/d rises, so d gets smaller. The slide must move closer to the lens → statement III is {if:s3|true|false}."],
          ["Das Bild auf dem Schirm ist reell; ein reelles Bild einer Sammellinse ist umgekehrt → Aussage I ist {if:s1|richtig|falsch}. (Deshalb werden Dias kopfüber eingelegt.)", "b = {u} · {f} / ({u} − {f}) = {v:1} cm; Vergrößerung b / g = {f} / ({u} − {f}) = {m:2}. In der Aussage steht {=if(s2, m, 1 / m):2} → Aussage II ist {if:s2|richtig|falsch}.", "1/g = 1/f − 1/b: Wird b größer, sinkt 1/b, 1/g steigt, also wird g kleiner. Das Dia muss näher an die Linse → Aussage III ist {if:s3|richtig|falsch}."]),
      },
      { // 5: uzağı net göremeyen göz ve gözlük
        figure: (v, f) => {
          const s = f.svg(340, 190), cx = 235, cy = 95;
          s.add(f.line(8, cy, 332, cy, "thin"), f.path(`M${cx - 62} ${cy} A 62 48 0 0 1 ${cx + 62} ${cy} A 62 48 0 0 1 ${cx - 62} ${cy}`, "ln"), f.path(`M${cx - 46} ${cy - 14} Q ${cx - 38} ${cy} ${cx - 46} ${cy + 14}`, "ln thick"),
            f.path(`M${cx + 50} ${cy - 30} Q ${cx + 60} ${cy} ${cx + 50} ${cy + 30}`, "acc"), f.line(130, cy - 40, 130, cy + 40, "ln thick"), f.text(130, cy + 56, f.t({ tr: "gözlük camı", en: "spectacle lens", de: "Brillenglas" }), { size: 11, cls: "mut", halo: true }),
            f.text(cx + 40, cy + 62, f.t({ tr: "retina", en: "retina", de: "Netzhaut" }), { size: 11, cls: "mut", halo: true }), f.text(cx - 46, cy - 62, f.t({ tr: "göz", en: "eye", de: "Auge" }), { size: 11, cls: "mut", halo: true }), f.arrow(20, cy, 20, cy - 26, "ln", 6),
            f.dimH(20, cx - 46, 168, f.t({ tr: "net görülen en uzak nokta: d = ", en: "farthest sharp point: d = ", de: "fernster scharfer Punkt: d = " }) + f.n(v.d) + " m", true));
          return s;
        },
        vars: {
          d: { values: [0.5, 0.8, 1, 1.25, 2, 2.5] },
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        where: [],
        statements: [
          { text: T("Bu kişinin gözünde, çok uzaktaki cisimlerin görüntüsü retinanın {if:s1|önünde|arkasında} oluşur.", "In this person's eye, the image of very distant objects forms {if:s1|in front of|behind} the retina.", "In diesem Auge entsteht das Bild sehr weit entfernter Gegenstände {if:s1|vor|hinter} der Netzhaut."), truth: "s1" },
          { text: T("Kusur {if:s2|kalın kenarlı (ıraksak)|ince kenarlı (yakınsak)} mercekli bir gözlükle düzeltilir.", "The defect is corrected with glasses that have {if:s2|diverging|converging} lenses.", "Der Fehler wird mit einer Brille mit {if:s2|Zerstreuungslinsen|Sammellinsen} korrigiert."), truth: "s2" },
          { text: T("Gözlük camının odak uzaklığının büyüklüğü {=if(s3, d * 100, d * 50)} cm olmalıdır.", "The magnitude of the focal length of the spectacle lens must be {=if(s3, d * 100, d * 50)} cm.", "Der Betrag der Brennweite des Brillenglases muss {=if(s3, d * 100, d * 50)} cm betragen."), truth: "s3" },
        ],
        lures: null,
        text: T(
          "Bir kişi, gözüne uzaklığı {d} metreden fazla olan cisimleri net göremiyor; daha yakındaki cisimleri ise net görüyor. Gözlük camı göze çok yakın kabul edilecek. Buna göre,",
          "A person cannot see objects farther than {d} m from the eye sharply, but sees closer objects clearly. Treat the spectacle lens as being very close to the eye.",
          "Eine Person sieht Gegenstände, die weiter als {d} m vom Auge entfernt sind, nicht scharf; nähere Gegenstände sieht sie scharf. Das Brillenglas gilt als sehr nah am Auge."),
        steps: T(
          ["Kişi yakını net, uzağı bulanık görüyor: göz merceği ışınları fazla kırıyor ve uzaktaki cisimlerin görüntüsü retinanın önünde oluşuyor → I. yargı {if:s1|doğru|yanlış}.", "Işınları biraz dağıtıp göze daha az kırılmış ulaştırmak için kalın kenarlı (ıraksak) mercek gerekir → II. yargı {if:s2|doğru|yanlış}.", "Gözlük, çok uzaktaki cismin sanal görüntüsünü kişinin net görebildiği en uzak noktaya ({d} m) taşımalıdır: 1/f = 1/∞ + 1/(−{d} m) → f = −{d} m, büyüklüğü {=d*100} cm → III. yargı {if:s3|doğru|yanlış}."],
          ["The person sees near objects clearly but distant ones blurred: the eye bends light too much and the image of distant objects forms in front of the retina → statement I is {if:s1|true|false}.", "To spread the rays a little so that they reach the eye less converged, a diverging lens is needed → statement II is {if:s2|true|false}.", "The glasses must put the virtual image of a very distant object at the farthest point the person can see sharply ({d} m): 1/f = 1/∞ + 1/(−{d} m) → f = −{d} m, magnitude {=d*100} cm → statement III is {if:s3|true|false}."],
          ["Die Person sieht Nahes scharf, Fernes unscharf: Das Auge bricht das Licht zu stark, das Bild ferner Gegenstände entsteht vor der Netzhaut → Aussage I ist {if:s1|richtig|falsch}.", "Um die Strahlen etwas aufzufächern, damit sie weniger konvergent ins Auge gelangen, braucht man eine Zerstreuungslinse → Aussage II ist {if:s2|richtig|falsch}.", "Die Brille muss das virtuelle Bild eines sehr fernen Gegenstands in den Fernpunkt ({d} m) legen: 1/f = 1/∞ + 1/(−{d} m) → f = −{d} m, Betrag {=d*100} cm → Aussage III ist {if:s3|richtig|falsch}."]),
      },
    ],

  });

  // ---------- 4) Üç masanın aydınlanma şiddetlerinin sıralanması (tablo) ----------
  // E = I·cosθ / d² ; θ: ışınların yüzeyin normaliyle yaptığı açı.
  const COSX = (a) => `if(${a} == 0, 1, if(${a} == 37, 0.8, if(${a} == 53, 0.6, 0.5)))`;
  const IV = [40, 60, 80, 90, 100, 120, 150, 160, 200, 250];
  const DV = [1, 1.5, 2, 2.5, 3];
  const AV = [0, 37, 53, 60];
  add({
    id: "fiz11-optik-aydinlanma-masa-siralama", level: 2,
    vars: {
      IK: { values: IV }, IL: { values: IV }, IM: { values: IV },
      dK: { values: DV }, dL: { values: DV }, dM: { values: DV },
      aK: { values: AV }, aL: { values: AV }, aM: { values: AV },
      cK: COSX("aK"), cL: COSX("aL"), cM: COSX("aM"),
    },
    where: ["aK != aL || aL != aM", "dK != dL || dL != dM"],
    items: { K: "IK * cK / (dK * dK)", L: "IL * cL / (dL * dL)", M: "IM * cM / (dM * dM)" },
    // yanılgılar: açıyı yok saymak; uzaklığın karesi yerine kendisini kullanmak
    lures: [{ K: "IK / (dK * dK)", L: "IL / (dL * dL)", M: "IM / (dM * dM)" }, { K: "IK * cK / dK", L: "IL * cL / dL", M: "IM * cM / dM" }],
    symbol: "E",
    text: T(
      "Bir kütüphanedeki K, L ve M masalarının her biri, üstündeki noktasal bir lambayla aydınlatılıyor. Tabloda her lambanın ışık şiddeti I, lamba ile masa yüzeyindeki okuma noktası arasındaki uzaklık d ve lambadan gelen ışınların masa yüzeyinin normaliyle yaptığı açı θ verilmiştir. Okuma noktalarındaki aydınlanma şiddetleri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir? (cos 37° = 0,8; cos 53° = 0,6; cos 60° = 0,5; her masayı yalnız kendi lambası aydınlatıyor.)",
      "Tables K, L and M in a library are each lit by a point lamp above them. The table gives each lamp's luminous intensity I, the distance d between the lamp and the reading point on the table, and the angle θ between the rays from the lamp and the normal to the table surface. How are the illuminances E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> at the reading points related? (cos 37° = 0.8; cos 53° = 0.6; cos 60° = 0.5; each table is lit only by its own lamp.)",
      "Die Tische K, L und M in einer Bibliothek werden jeweils von einer punktförmigen Lampe darüber beleuchtet. Die Tabelle gibt für jede Lampe die Lichtstärke I, den Abstand d zwischen Lampe und Lesepunkt auf dem Tisch und den Winkel θ zwischen den Lichtstrahlen und der Normalen der Tischfläche an. Wie verhalten sich die Beleuchtungsstärken E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub> an den Lesepunkten? (cos 37° = 0,8; cos 53° = 0,6; cos 60° = 0,5; jeder Tisch wird nur von seiner eigenen Lampe beleuchtet.)",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 170), sc = 22, yt = 118;
      [["K", 70, v.IK, v.dK, v.aK], ["L", 175, v.IL, v.dL, v.aL], ["M", 280, v.IM, v.dM, v.aM]].forEach(([lb, cx, I, d, a]) => {
        const L = d * sc, r = (a * Math.PI) / 180, lx = cx - L * Math.sin(r), ly = yt - L * Math.cos(r);
        s.add(f.rect(cx - 44, yt, 88, 6, "obj"), f.line(cx - 38, yt + 6, cx - 38, 142), f.line(cx + 38, yt + 6, cx + 38, 142), f.dashed(cx, yt, cx, yt - 74), f.dashed(lx, ly + 6, cx, yt), f.circle(lx, ly, 6, "lamp"), f.dot(cx, yt, 2.5),
          f.text(Math.max(lx, 26), ly - 14, I + " cd", { size: 11, halo: true }), f.text(cx, yt + 22, "d = " + f.n(d) + " m", { size: 10, cls: "mut", halo: true }),
          f.text(cx, yt + 34, "θ = " + a + "°", { size: 10, cls: "mut", halo: true }), f.text(cx, 164, lb, { cls: "b" }));
      });
      return s;
    },
    // Kurgular: aydınlanma sıralaması; yandan aydınlatan sarkıt lambalar, sahne projektörleri, eğik güneş panelleri, fotometreyle ışık şiddeti karşılaştırması.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(310, 120);
        const head = f.t({ tr: "Masa", en: "Table", de: "Tisch" });
        s.add(f.table(10, 8, [100, 62, 62, 62], 26, [
          [head, "K", "L", "M"],
          ["I (cd)", f.$("IK"), f.$("IL"), f.$("IM")],
          ["d (m)", f.$("dK"), f.$("dL"), f.$("dM")],
          ["θ", f.$("aK") + "°", f.$("aL") + "°", f.$("aM") + "°"],
        ]));
        return s;
      },
    },
    scenarios: [
      {}, // 1: kütüphane masaları (ana şablon)
      { // 2: tavandan sarkan lambalar; okuma noktası lambanın tam altında değil
        vars: {
          IK: { values: [60, 80, 100, 120, 150, 200, 250] }, IL: { values: [60, 80, 100, 120, 150, 200, 250] }, IM: { values: [60, 80, 100, 120, 150, 200, 250] },
          pK: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, pL: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, pM: { values: [1, 2, 3, 4, 5, 6, 7, 8] },
          hK: "pick(pK, 0.6, 0.8, 1.2, 0.9, 1, 2, 1.5, 2)", xK: "pick(pK, 0.8, 0.6, 0.9, 1.2, 0, 0, 2, 1.5)", rK: "pick(pK, 1, 1, 1.5, 1.5, 1, 2, 2.5, 2.5)",
          hL: "pick(pL, 0.6, 0.8, 1.2, 0.9, 1, 2, 1.5, 2)", xL: "pick(pL, 0.8, 0.6, 0.9, 1.2, 0, 0, 2, 1.5)", rL: "pick(pL, 1, 1, 1.5, 1.5, 1, 2, 2.5, 2.5)",
          hM: "pick(pM, 0.6, 0.8, 1.2, 0.9, 1, 2, 1.5, 2)", xM: "pick(pM, 0.8, 0.6, 0.9, 1.2, 0, 0, 2, 1.5)", rM: "pick(pM, 1, 1, 1.5, 1.5, 1, 2, 2.5, 2.5)",
          eK: "IK * hK / (rK * rK * rK)", eL: "IL * hL / (rL * rL * rL)", eM: "IM * hM / (rM * rM * rM)",
        },
        where: ["pK != pL or pL != pM", "abs(eK - eL) > 0.5", "abs(eK - eM) > 0.5", "abs(eL - eM) > 0.5"],
        items: { K: "IK * hK / (rK * rK * rK)", L: "IL * hL / (rL * rL * rL)", M: "IM * hM / (rM * rM * rM)" },
        // yanılgılar: eğikliği (cos θ) yok saymak; uzaklık yerine yalnız lambanın yüksekliğini kullanmak
        lures: [{ K: "IK / (rK * rK)", L: "IL / (rL * rL)", M: "IM / (rM * rM)" }, { K: "IK / (hK * hK)", L: "IL / (hL * hL)", M: "IM / (hM * hM)" }],
        symbol: "E",
        text: T(
          "Bir atölyede K, L ve M tezgâhlarının her birinin üstünde tavandan sarkan noktasal bir lamba vardır. Tabloda lambaların ışık şiddeti I, lambanın tezgâh yüzeyinden yüksekliği h ve tezgâhtaki çalışma noktasının lambanın tam altındaki noktaya yatay uzaklığı x verilmiştir. Çalışma noktalarındaki aydınlanma şiddetleri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir? (Her tezgâhı yalnız kendi lambası aydınlatıyor.)",
          "In a workshop, a point lamp hangs from the ceiling above each of the benches K, L and M. The table gives each lamp's luminous intensity I, its height h above the bench surface and the horizontal distance x of the work point on the bench from the point directly below the lamp. How are the illuminances E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> at the work points related? (Each bench is lit only by its own lamp.)",
          "In einer Werkstatt hängt über jeder der Werkbänke K, L und M eine punktförmige Lampe von der Decke. Die Tabelle gibt die Lichtstärke I jeder Lampe, ihre Höhe h über der Werkbank und den waagerechten Abstand x des Arbeitspunkts vom Punkt direkt unter der Lampe an. Wie verhalten sich die Beleuchtungsstärken E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub> an den Arbeitspunkten? (Jede Werkbank wird nur von ihrer eigenen Lampe beleuchtet.)"),
        figure: (v, f) => {
          const s = f.svg(360, 190), sc = 30, yt = 132;
          [["K", 80, v.IK, v.hK, v.xK], ["L", 195, v.IL, v.hL, v.xL], ["M", 305, v.IM, v.hM, v.xM]].forEach(([lb, cx, I, h, x]) => {
            const lx = cx - x * sc, ly = yt - h * sc;
            s.add(f.rect(cx - 36, yt, 72, 8, "obj"), f.line(lx, 6, lx, ly - 6, "thin"), f.dashed(lx, ly + 6, cx, yt), f.circle(lx, ly, 6, "lamp"), f.dot(cx, yt, 2.5),
              f.text(Math.max(lx, 24), ly - 14, I + " cd", { size: 11, halo: true }), f.dimV(cx + 22, ly, yt, f.n(h) + " m", false));
            if (x > 0) s.add(f.dimH(lx, cx, yt + 22, "x = " + f.n(x) + " m", true));
            s.add(f.text(cx, yt + 52, lb, { cls: "b" }));
          });
          return s;
        },
        steps: T(
          ["Lambanın çalışma noktasına uzaklığı d = √(h² + x²); ışınların yüzeyin normaliyle yaptığı açı için cos θ = h / d. E = I · cos θ / d² = I · h / d³.", "d<sub>K</sub> = {rK} m, d<sub>L</sub> = {rL} m, d<sub>M</sub> = {rM} m. E<sub>K</sub> = {IK} · {hK} / {rK}³ = {eK:2} lx; E<sub>L</sub> = {IL} · {hL} / {rL}³ = {eL:2} lx; E<sub>M</sub> = {IM} · {hM} / {rM}³ = {eM:2} lx.", "Değerler büyükten küçüğe sıralanır. (Sık hatalar: eğikliği yok sayıp I / d² almak; d yerine yalnız h kullanmak.)"],
          ["Distance from lamp to work point d = √(h² + x²); for the angle with the surface normal cos θ = h / d. E = I · cos θ / d² = I · h / d³.", "d<sub>K</sub> = {rK} m, d<sub>L</sub> = {rL} m, d<sub>M</sub> = {rM} m. E<sub>K</sub> = {IK} · {hK} / {rK}³ = {eK:2} lx; E<sub>L</sub> = {IL} · {hL} / {rL}³ = {eL:2} lx; E<sub>M</sub> = {IM} · {hM} / {rM}³ = {eM:2} lx.", "Order the values from largest to smallest. (Common mistakes: ignoring the slant and taking I / d²; using only h instead of d.)"],
          ["Abstand Lampe–Arbeitspunkt d = √(h² + x²); für den Winkel zur Flächennormalen gilt cos θ = h / d. E = I · cos θ / d² = I · h / d³.", "d<sub>K</sub> = {rK} m, d<sub>L</sub> = {rL} m, d<sub>M</sub> = {rM} m. E<sub>K</sub> = {IK} · {hK} / {rK}³ = {eK:2} lx; E<sub>L</sub> = {IL} · {hL} / {rL}³ = {eL:2} lx; E<sub>M</sub> = {IM} · {hM} / {rM}³ = {eM:2} lx.", "Die Werte werden der Größe nach geordnet. (Häufige Fehler: die Schräglage vernachlässigen und I / d² nehmen; nur h statt d verwenden.)"]),
      },
      { // 3: sahne projektörleri; oyuncuların tam üstünde, farklı yükseklikte
        vars: {
          IK: { values: [200, 300, 400, 500, 600, 800, 900] }, IL: { values: [200, 300, 400, 500, 600, 800, 900] }, IM: { values: [200, 300, 400, 500, 600, 800, 900] },
          hK: { values: [2, 2.5, 3, 4, 5, 6] }, hL: { values: [2, 2.5, 3, 4, 5, 6] }, hM: { values: [2, 2.5, 3, 4, 5, 6] },
          eK: "IK / (hK * hK)", eL: "IL / (hL * hL)", eM: "IM / (hM * hM)",
        },
        where: ["hK != hL or hL != hM", "abs(eK - eL) > 0.5", "abs(eK - eM) > 0.5", "abs(eL - eM) > 0.5"],
        items: { K: "IK / (hK * hK)", L: "IL / (hL * hL)", M: "IM / (hM * hM)" },
        // yanılgılar: uzaklığın karesi yerine kendisi; yalnız ışık şiddetine bakmak
        lures: [{ K: "IK / hK", L: "IL / hL", M: "IM / hM" }, { K: "IK", L: "IL", M: "IM" }],
        symbol: "E",
        text: T(
          "Bir tiyatro sahnesinde K, L ve M oyuncularının her birinin tam üstünde noktasal bir projektör bulunuyor. Projektörlerin ışık şiddetleri sırasıyla {IK} cd, {IL} cd ve {IM} cd; oyuncuların başına olan yükseklikleri sırasıyla {hK} m, {hL} m ve {hM} m'dir. Oyuncuların başlarındaki aydınlanma şiddetleri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir? (Her oyuncuyu yalnız kendi projektörü aydınlatıyor; ışınlar baş yüzeyine dik geliyor.)",
          "On a theatre stage a point spotlight hangs directly above each of the actors K, L and M. The luminous intensities are {IK} cd, {IL} cd and {IM} cd, and their heights above the actors' heads are {hK} m, {hL} m and {hM} m respectively. How are the illuminances E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> on the actors' heads related? (Each actor is lit only by their own spotlight; the rays fall perpendicularly.)",
          "Auf einer Theaterbühne hängt genau über jedem der Schauspieler K, L und M ein punktförmiger Scheinwerfer. Die Lichtstärken sind {IK} cd, {IL} cd und {IM} cd, die Höhen über den Köpfen {hK} m, {hL} m und {hM} m. Wie verhalten sich die Beleuchtungsstärken E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub> auf den Köpfen? (Jeder Schauspieler wird nur von seinem Scheinwerfer beleuchtet; das Licht fällt senkrecht ein.)"),
        figure: (v, f) => {
          const s = f.svg(310, 160), H = Math.max(v.hK, v.hL, v.hM), sc = 100 / H;
          [["K", 60, v.hK], ["L", 155, v.hL], ["M", 250, v.hM]].forEach(([lb, x, h]) => {
            const y = 130 - h * sc;
            s.add(f.circle(x, y, 7, "lamp"), f.dashed(x, y + 7, x, 122), f.circle(x, 126, 5, "obj"), f.text(x, 148, lb, { cls: "b" }), f.text(x + 12, (y + 122) / 2, f.$("h" + lb) + " m", { a: "start", size: 11, cls: "mut" }));
          });
          s.add(f.line(20, 131, 290, 131));
          return s;
        },
        steps: T(
          ["Işınlar dik geldiği için E = I / d²; burada d projektörün yüksekliğidir.", "E<sub>K</sub> = {IK} / {hK}² = {eK:2} lx; E<sub>L</sub> = {IL} / {hL}² = {eL:2} lx; E<sub>M</sub> = {IM} / {hM}² = {eM:2} lx.", "Değerler büyükten küçüğe sıralanır. (Sık hatalar: d² yerine d kullanmak; yalnız ışık şiddetine bakmak.)"],
          ["The rays fall perpendicularly, so E = I / d², with d the height of the spotlight.", "E<sub>K</sub> = {IK} / {hK}² = {eK:2} lx; E<sub>L</sub> = {IL} / {hL}² = {eL:2} lx; E<sub>M</sub> = {IM} / {hM}² = {eM:2} lx.", "Order the values from largest to smallest. (Common mistakes: using d instead of d²; looking only at the luminous intensity.)"],
          ["Das Licht fällt senkrecht ein, also E = I / d², wobei d die Höhe des Scheinwerfers ist.", "E<sub>K</sub> = {IK} / {hK}² = {eK:2} lx; E<sub>L</sub> = {IL} / {hL}² = {eL:2} lx; E<sub>M</sub> = {IM} / {hM}² = {eM:2} lx.", "Die Werte werden der Größe nach geordnet. (Häufige Fehler: d statt d² verwenden; nur die Lichtstärke betrachten.)"]),
      },
      { // 4: güneş panelleri; yüzey alanı ve ışınların geliş açısı
        vars: {
          AK: { values: [1, 1.2, 1.5, 2, 2.4, 3] }, AL: { values: [1, 1.2, 1.5, 2, 2.4, 3] }, AM: { values: [1, 1.2, 1.5, 2, 2.4, 3] },
          aK: { values: [0, 37, 53, 60] }, aL: { values: [0, 37, 53, 60] }, aM: { values: [0, 37, 53, 60] },
          cK: "if(aK == 0, 1, if(aK == 37, 0.8, if(aK == 53, 0.6, 0.5)))", cL: "if(aL == 0, 1, if(aL == 37, 0.8, if(aL == 53, 0.6, 0.5)))", cM: "if(aM == 0, 1, if(aM == 37, 0.8, if(aM == 53, 0.6, 0.5)))",
          sK: "if(aK == 0, 0, if(aK == 37, 0.6, if(aK == 53, 0.8, 0.87)))", sL: "if(aL == 0, 0, if(aL == 37, 0.6, if(aL == 53, 0.8, 0.87)))", sM: "if(aM == 0, 0, if(aM == 37, 0.6, if(aM == 53, 0.8, 0.87)))",
          pK: "AK * cK", pL: "AL * cL", pM: "AM * cM",
        },
        where: ["aK != aL or aL != aM", "abs(pK - pL) > 0.05", "abs(pK - pM) > 0.05", "abs(pL - pM) > 0.05"],
        items: { K: "AK * cK", L: "AL * cL", M: "AM * cM" },
        // yanılgılar: açıyı yok sayıp yalnız alana bakmak; açıyı panel yüzeyinden ölçmek (cos yerine sin)
        lures: [{ K: "AK", L: "AL", M: "AM" }, { K: "AK * sK", L: "AL * sL", M: "AM * sM" }],
        symbol: "P",
        text: T(
          "Bir çatıda K, L ve M güneş panelleri farklı eğimlerle duruyor. Tabloda panellerin yüzey alanları A ve Güneş ışınlarının panel yüzeyinin normaliyle yaptığı açı θ verilmiştir. Güneş ışınlarının bu çatıdaki şiddeti her panel için aynıdır. Panellerin birim zamanda aldığı ışık enerjileri P<sub>K</sub>, P<sub>L</sub> ve P<sub>M</sub> arasındaki ilişki nedir? (cos 37° = 0,8; cos 53° = 0,6; cos 60° = 0,5)",
          "Solar panels K, L and M stand on a roof at different tilts. The table gives each panel's surface area A and the angle θ between the sun's rays and the normal to the panel surface. The intensity of sunlight is the same for every panel. How are the light powers P<sub>K</sub>, P<sub>L</sub> and P<sub>M</sub> received by the panels related? (cos 37° = 0.8; cos 53° = 0.6; cos 60° = 0.5)",
          "Auf einem Dach stehen die Solarmodule K, L und M mit unterschiedlicher Neigung. Die Tabelle gibt die Fläche A jedes Moduls und den Winkel θ zwischen den Sonnenstrahlen und der Flächennormalen an. Die Intensität des Sonnenlichts ist für alle Module gleich. Wie verhalten sich die empfangenen Lichtleistungen P<sub>K</sub>, P<sub>L</sub> und P<sub>M</sub>? (cos 37° = 0,8; cos 53° = 0,6; cos 60° = 0,5)"),
        figure: (v, f) => {
          const s = f.svg(330, 175);
          [["K", 60, v.AK, v.aK], ["L", 165, v.AL, v.aL], ["M", 270, v.AM, v.aM]].forEach(([lb, cx, A, a]) => {
            const r = (a * Math.PI) / 180, len = 30 * A, yc = 104, nx = -Math.sin(r), ny = -Math.cos(r);
            for (const dx of [-22, 0, 22]) s.add(f.arrow(cx + dx, 22, cx + dx, 62, "acc", 7));
            s.add(f.line(cx - len / 2 * Math.cos(r), yc + len / 2 * Math.sin(r), cx + len / 2 * Math.cos(r), yc - len / 2 * Math.sin(r), "ln thick"), f.dashed(cx, yc, cx + 46 * nx, yc + 46 * ny),
              f.text(cx, yc + 26, "A = " + f.n(A) + " m²", { size: 11, halo: true }), f.text(cx, yc + 40, "θ = " + a + "°", { size: 11, cls: "mut", halo: true }), f.text(cx, 164, lb, { cls: "b" }));
          });
          s.add(f.text(8, 10, f.t({ tr: "Güneş ışınları", en: "sunlight", de: "Sonnenlicht" }), { a: "start", size: 11, cls: "mut", halo: true }));
          return s;
        },
        steps: T(
          ["Eğik gelen ışınlarda yüzeyin dik kesiti küçülür: aydınlanma E = E<sub>0</sub> · cos θ, panele gelen güç P = E<sub>0</sub> · A · cos θ. E<sub>0</sub> ortak olduğundan A · cos θ karşılaştırılır.", "K: {AK} · {cK} = {pK:2}; L: {AL} · {cL} = {pL:2}; M: {AM} · {cM} = {pM:2}.", "Değerler büyükten küçüğe sıralanır. (Sık hatalar: yalnız alana bakmak; açıyı yüzeyden ölçüp cos yerine sin kullanmak.)"],
          ["Slanting rays meet a smaller effective cross-section: illuminance E = E<sub>0</sub> · cos θ and the power on a panel P = E<sub>0</sub> · A · cos θ. E<sub>0</sub> is common, so compare A · cos θ.", "K: {AK} · {cK} = {pK:2}; L: {AL} · {cL} = {pL:2}; M: {AM} · {cM} = {pM:2}.", "Order the values from largest to smallest. (Common mistakes: looking only at the area; measuring the angle from the surface and using sin instead of cos.)"],
          ["Schräg einfallende Strahlen treffen auf einen kleineren wirksamen Querschnitt: E = E<sub>0</sub> · cos θ, Leistung auf ein Modul P = E<sub>0</sub> · A · cos θ. E<sub>0</sub> ist gemeinsam, also wird A · cos θ verglichen.", "K: {AK} · {cK} = {pK:2}; L: {AL} · {cL} = {pL:2}; M: {AM} · {cM} = {pM:2}.", "Die Werte werden der Größe nach geordnet. (Häufige Fehler: nur die Fläche betrachten; den Winkel von der Fläche aus messen und sin statt cos verwenden.)"]),
      },
      { // 5: fotometre; her lamba aynı referans lambayla karşılaştırılıyor
        vars: {
          dK: { values: [20, 30, 40, 50, 60, 80] }, dL: { values: [20, 30, 40, 50, 60, 80] }, dM: { values: [20, 30, 40, 50, 60, 80] },
          rK: { values: [20, 25, 40, 50] }, rL: { values: [20, 25, 40, 50] }, rM: { values: [20, 25, 40, 50] },
          qK: "dK * dK / (rK * rK)", qL: "dL * dL / (rL * rL)", qM: "dM * dM / (rM * rM)",
        },
        where: ["abs(qK - qL) > 0.01", "abs(qK - qM) > 0.01", "abs(qL - qM) > 0.01"],
        items: { K: "dK * dK / (rK * rK)", L: "dL * dL / (rL * rL)", M: "dM * dM / (rM * rM)" },
        // yanılgılar: yalnız lambanın uzaklığına bakmak; oran yerine farkı kullanmak
        lures: [{ K: "dK", L: "dL", M: "dM" }, { K: "dK - rK", L: "dL - rL", M: "dM - rM" }],
        symbol: "I",
        text: T(
          "Bir fotometre deneyinde K, L ve M lambaları sırayla, ışık şiddeti sabit olan bir referans lambayla karşılaştırılıyor. Her ölçümde iki lamba arasındaki ekran, iki yüzü eşit aydınlanana kadar kaydırılıyor. Tabloda, eşitlik sağlandığında ekranın incelenen lambaya uzaklığı d ve referans lambaya uzaklığı r verilmiştir. Lambaların ışık şiddetleri I<sub>K</sub>, I<sub>L</sub> ve I<sub>M</sub> arasındaki ilişki nedir?",
          "In a photometer experiment the lamps K, L and M are compared one after another with a reference lamp of constant intensity. Each time, a screen between the two lamps is moved until both faces are equally lit. The table gives, at balance, the distance d of the screen from the lamp under test and its distance r from the reference lamp. How are the luminous intensities I<sub>K</sub>, I<sub>L</sub> and I<sub>M</sub> related?",
          "Bei einem Photometerversuch werden die Lampen K, L und M nacheinander mit einer Referenzlampe konstanter Lichtstärke verglichen. Jedes Mal wird ein Schirm zwischen beiden Lampen verschoben, bis beide Seiten gleich hell sind. Die Tabelle gibt beim Abgleich den Abstand d des Schirms von der untersuchten Lampe und den Abstand r von der Referenzlampe an. Wie verhalten sich die Lichtstärken I<sub>K</sub>, I<sub>L</sub> und I<sub>M</sub>?"),
        figure: (v, f) => {
          const s = f.svg(340, 190), sc = 250 / Math.max(v.dK + v.rK, v.dL + v.rL, v.dM + v.rM);
          [["K", 40, v.dK, v.rK], ["L", 98, v.dL, v.rL], ["M", 156, v.dM, v.rM]].forEach(([lb, y, d, r]) => {
            const x0 = 40, xs = x0 + r * sc, x1 = xs + d * sc;
            s.add(f.text(10, y, lb, { cls: "b" }), f.line(x0 - 6, y + 12, x1 + 6, y + 12, "thin"), f.circle(x0, y, 6, "obj"), f.circle(x1, y, 6, "lamp"), f.line(xs, y - 14, xs, y + 14, "screen"),
              f.text((x0 + xs) / 2, y - 12, "r = " + r, { size: 10, cls: "mut", halo: true }), f.text((xs + x1) / 2, y - 12, "d = " + d, { size: 10, cls: "mut", halo: true }));
          });
          s.add(f.text(8, 184, f.t({ tr: "sol: referans lamba; sağ: incelenen lamba (cm)", en: "left: reference lamp; right: lamp under test (cm)", de: "links: Referenzlampe; rechts: geprüfte Lampe (cm)" }), { a: "start", size: 10, cls: "mut", halo: true }));
          return s;
        },
        steps: T(
          ["Eşit aydınlanmada I / d² = I<sub>0</sub> / r² ⇒ I = I<sub>0</sub> · (d / r)². Referans lamba ortak olduğundan (d / r)² karşılaştırılır.", "K: ({dK} / {rK})² = {qK:2}; L: ({dL} / {rL})² = {qL:2}; M: ({dM} / {rM})² = {qM:2} (I<sub>0</sub> katı olarak).", "Değerler büyükten küçüğe sıralanır. (Sık hatalar: yalnız d'ye bakmak; oran yerine d − r farkını kullanmak.)"],
          ["At balance I / d² = I<sub>0</sub> / r² ⇒ I = I<sub>0</sub> · (d / r)². The reference lamp is common, so compare (d / r)².", "K: ({dK} / {rK})² = {qK:2}; L: ({dL} / {rL})² = {qL:2}; M: ({dM} / {rM})² = {qM:2} (in units of I<sub>0</sub>).", "Order the values from largest to smallest. (Common mistakes: looking only at d; using the difference d − r instead of the ratio.)"],
          ["Beim Abgleich gilt I / d² = I<sub>0</sub> / r² ⇒ I = I<sub>0</sub> · (d / r)². Die Referenzlampe ist gemeinsam, also wird (d / r)² verglichen.", "K: ({dK} / {rK})² = {qK:2}; L: ({dL} / {rL})² = {qL:2}; M: ({dM} / {rM})² = {qM:2} (in Einheiten von I<sub>0</sub>).", "Die Werte werden der Größe nach geordnet. (Häufige Fehler: nur d betrachten; die Differenz d − r statt des Verhältnisses verwenden.)"]),
      },
    ],

  });

  // ---------- 5) Yazılı: çukur makyaj aynası (MEB yazılı biçimi, kısmi puanlı, FİZ.11.3.4) ----------
  // Odak içinde (u < f): sanal, düz, büyük görüntü. 1/f = 1/u + 1/v → |v| = u·f / (f − u), büyütme = f / (f − u).
  QB.add({
    id: "yazili-optik-makyaj-aynasi",
    subject: "fizik", topic: "optik", grade: 10, level: 3,
    figure: (v, f) => f.kureselAynaSekli({ f: v.f, u: v.u, uV: v.u, ho: 20, nesneEt: f.t({ tr: "yüz", en: "face", de: "Gesicht" }) }),
    outcome: "FİZ.11.3.4",
    vars: {
      ad: { type: "name" },
      f: { values: [20, 24, 30, 36, 40, 45, 48, 50, 60] },
      u: { min: 5, max: 45, step: 1 },
      v: "u * f / (f - u)",
      M: "f / (f - u)",
      M2: { values: [2, 3, 4, 5] },
      u2: "f * (M2 - 1) / M2",
    },
    where: ["u < f", "u >= 8", isInt("v"), "v <= 200", "M >= 1.2", isInt("M", 2), isInt("u2", 1), "M2 != round(M * 100) / 100"],
    text: T(
      "Bir makyaj aynası, odak uzaklığı {f} cm olan bir çukur aynadır. {ad}, yüzünü aynanın asal ekseni üzerinde aynadan {u} cm uzakta tutarak aynaya bakıyor. Buna göre aşağıdaki soruları cevaplayınız. (Yüz, asal eksene dik küçük bir cisim gibi düşünülebilir.)",
      "A make-up mirror is a concave mirror of focal length {f} cm. {ad} looks into the mirror holding their face on its principal axis, {u} cm from the mirror. Answer the following questions. (The face can be treated as a small object perpendicular to the principal axis.)",
      "Ein Schminkspiegel ist ein Hohlspiegel mit der Brennweite {f} cm. {ad} hält das Gesicht auf der optischen Achse {u} cm vor den Spiegel und schaut hinein. Beantworte die folgenden Fragen. (Das Gesicht kann als kleiner Gegenstand senkrecht zur optischen Achse betrachtet werden.)",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "cm", answer: "v", decimals: 0,
        text: T("Görüntü aynadan kaç cm uzakta oluşur?", "How far from the mirror, in cm, is the image formed?", "Wie weit vom Spiegel (in cm) entsteht das Bild?"),
        partial: [{ points: 1, text: T("Ayna denklemini 1/f = 1/u + 1/v biçiminde doğru kurar.", "Sets up the mirror equation 1/f = 1/u + 1/v correctly.", "Stellt die Spiegelgleichung 1/f = 1/u + 1/v richtig auf.") }],
        solution: T(
          "1/v = 1/f − 1/u = 1/{f} − 1/{u} = ({u} − {f}) / ({f}·{u}) → v = −{v} cm. Eksi işaret, görüntünün aynanın arkasında (sanal) olduğunu gösterir; uzaklık {v} cm'dir.",
          "1/v = 1/f − 1/u = 1/{f} − 1/{u} = ({u} − {f}) / ({f}·{u}) → v = −{v} cm. The minus sign shows that the image is behind the mirror (virtual); its distance is {v} cm.",
          "1/v = 1/f − 1/u = 1/{f} − 1/{u} = ({u} − {f}) / ({f}·{u}) → v = −{v} cm. Das Minuszeichen zeigt, dass das Bild hinter dem Spiegel liegt (virtuell); der Abstand beträgt {v} cm.",
        ),
      },
      {
        kind: "number", points: 2, unit: "", answer: "M", decimals: 2,
        text: T("Görüntünün boyu, yüzün boyunun kaç katıdır?", "How many times the height of the face is the height of the image?", "Das Wievielfache der Gesichtsgröße ist die Bildgröße?"),
        solution: T("Büyütme = |v| / u = {v} / {u} = {M:2}", "Magnification = |v| / u = {v} / {u} = {M:2}", "Vergrößerung = |v| / u = {v} / {u} = {M:2}"),
      },
      {
        kind: "select", points: 2,
        text: T("{ad} yüzünü aynaya biraz daha yaklaştırırsa (yüz yine odak noktasının içinde kalır) görüntünün boyu nasıl değişir?", "If {ad} moves the face a little closer to the mirror (still inside the focal point), how does the height of the image change?", "Wenn {ad} das Gesicht etwas näher an den Spiegel bringt (es bleibt innerhalb des Brennpunkts), wie ändert sich die Bildgröße?"),
        change: { before: "M", after: "f / (f - 0.5 * u)" },
        solution: T(
          "Büyütme f / (f − u): u küçülünce payda büyür, büyütme küçülür → azalır. (Örneğin yüz {=u/2:1} cm'ye gelirse büyütme {=f/(f-u/2):2} olur.) Yüz odağa yaklaştıkça görüntü büyür, aynaya yaklaştıkça küçülür.",
          "Magnification f / (f − u): as u decreases the denominator grows and the magnification falls → decreases. (E.g. at {=u/2:1} cm the magnification is {=f/(f-u/2):2}.) The image grows as the face approaches the focal point and shrinks as it approaches the mirror.",
          "Vergrößerung f / (f − u): Wird u kleiner, wächst der Nenner und die Vergrößerung sinkt → nimmt ab. (Z. B. bei {=u/2:1} cm beträgt die Vergrößerung {=f/(f-u/2):2}.) Das Bild wird größer, wenn sich das Gesicht dem Brennpunkt nähert, und kleiner, wenn es sich dem Spiegel nähert.",
        ),
      },
      {
        kind: "number", points: 3, unit: "cm", answer: "u2", decimals: 1,
        text: T("{ad}, yüzünün {M2} kat büyütülmüş düz görüntüsünü görmek istiyor. Yüzünü aynadan kaç cm uzakta tutmalıdır?", "{ad} wants to see an upright image of the face magnified {M2} times. How far from the mirror, in cm, should the face be held?", "{ad} möchte ein aufrechtes, {M2}-fach vergrößertes Bild des Gesichts sehen. In welchem Abstand vom Spiegel (in cm) muss das Gesicht gehalten werden?"),
        partial: [{ points: 1, text: T("Sanal görüntü için |v| = {M2}·u yazıp ayna denklemine koyar.", "Writes |v| = {M2}·u for the virtual image and substitutes it into the mirror equation.", "Setzt für das virtuelle Bild |v| = {M2}·u in die Spiegelgleichung ein.") }],
        solution: T(
          "Sanal görüntü: v = −{M2}·u. 1/{f} = 1/u − 1/({M2}·u) = ({M2} − 1) / ({M2}·u) → u = {f} · ({M2} − 1) / {M2} = {u2:1} cm",
          "Virtual image: v = −{M2}·u. 1/{f} = 1/u − 1/({M2}·u) = ({M2} − 1) / ({M2}·u) → u = {f} · ({M2} − 1) / {M2} = {u2:1} cm",
          "Virtuelles Bild: v = −{M2}·u. 1/{f} = 1/u − 1/({M2}·u) = ({M2} − 1) / ({M2}·u) → u = {f} · ({M2} − 1) / {M2} = {u2:1} cm",
        ),
      },
      {
        kind: "text",
        text: T("Makyaj aynası olarak neden çukur ayna kullanıldığını ve yüz odak noktasının dışına çıkarsa görüntünün nasıl değişeceğini açıklayınız.", "Explain why a concave mirror is used as a make-up mirror and how the image changes if the face is moved beyond the focal point.", "Erkläre, warum als Schminkspiegel ein Hohlspiegel verwendet wird und wie sich das Bild ändert, wenn das Gesicht hinter den Brennpunkt bewegt wird."),
        model: T(
          "Cisim çukur aynanın odak noktası ile ayna arasındayken görüntü sanal, düz ve büyük olur; bu yüzden yüz ayrıntılı ve düz görünür (burada {M:2} kat büyük). Yüz odak noktasının dışına çıkarsa ışınlar aynanın önünde kesişir: görüntü gerçek ve ters olur, aynanın önünde oluşur; kişi kendi yüzünü düz ve büyütülmüş göremez.",
          "When the object is between the focal point and a concave mirror, the image is virtual, upright and magnified, so the face is seen upright and in detail (here {M:2} times larger). If the face moves beyond the focal point, the rays meet in front of the mirror: the image becomes real and inverted and forms in front of the mirror; the person can no longer see an upright, magnified face.",
          "Liegt der Gegenstand zwischen Brennpunkt und Hohlspiegel, ist das Bild virtuell, aufrecht und vergrößert; das Gesicht erscheint aufrecht und detailreich (hier {M:2}-fach). Liegt das Gesicht hinter dem Brennpunkt, schneiden sich die Strahlen vor dem Spiegel: Das Bild wird reell und umgekehrt und entsteht vor dem Spiegel; ein aufrechtes, vergrößertes Gesicht ist nicht mehr zu sehen.",
        ),
        rubric: [
          { points: 2, text: T("Odak içindeki cisim için görüntünün sanal, düz ve büyük olduğunu belirtir.", "States that for an object inside the focal point the image is virtual, upright and magnified.", "Gibt an, dass das Bild für einen Gegenstand innerhalb der Brennweite virtuell, aufrecht und vergrößert ist.") },
          { points: 2, text: T("Odak dışında görüntünün gerçek ve ters olacağını (aynanın önünde oluşacağını) açıklar.", "Explains that beyond the focal point the image becomes real and inverted (formed in front of the mirror).", "Erklärt, dass das Bild außerhalb der Brennweite reell und umgekehrt wird (vor dem Spiegel).") },
        ],
      },
    ],
    // Kurgular (yazılı): küresel aynalar; araç yan aynası (tümsek), güneş ocağı (çukur), parlak kaşığın iki yüzü, mum–perde deneyi.
    // Her kurguda 1., 2. ve 4. maddeler sayısaldır (tools/dogruluk.js SOLVERS bu maddeleri yeniden hesaplar).
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: undefined,
    },
    scenarios: [
      {}, // 1: makyaj aynası (ana şablon)
      { // 2: aracın yan aynası (tümsek ayna)
        vars: {
          f: { values: [0.5, 0.8, 1, 1.2, 1.5, 2] }, u: { values: [2, 3, 4, 5, 6, 8, 10, 12, 15, 20] },
          v: "u * f / (u + f)", M: "f / (u + f)", N: { values: [5, 8, 10, 16, 20, 25] }, u2: "f * (N - 1)",
        },
        where: ["u > 2 * f", "abs(v * 100 - round(v * 100)) < 0.000001", "M >= 0.02", "abs(M * 1000 - round(M * 1000)) < 0.000001", "u2 != u"],
        text: T(
          "Bir otomobilin yan aynası, odak uzaklığının büyüklüğü {f} m olan bir tümsek aynadır. Arkadaki bir araç aynanın asal ekseni üzerinde, aynadan {u} m uzaktadır. Buna göre aşağıdaki soruları cevaplayınız. (Araç, asal eksene dik küçük bir cisim gibi düşünülebilir.)",
          "The side mirror of a car is a convex mirror whose focal length has magnitude {f} m. A vehicle behind is on the mirror's principal axis, {u} m from the mirror. Answer the following questions. (Treat the vehicle as a small object perpendicular to the principal axis.)",
          "Der Seitenspiegel eines Autos ist ein Wölbspiegel mit einer Brennweite vom Betrag {f} m. Ein Fahrzeug dahinter befindet sich auf der optischen Achse, {u} m vom Spiegel entfernt. Beantworte die folgenden Fragen. (Das Fahrzeug kann als kleiner Gegenstand senkrecht zur optischen Achse betrachtet werden.)"),
        figure: (v, f) => f.kureselAynaSekli({ f: v.f, u: v.u, uV: v.u, convex: true, unit: " m", ho: 26, nesneEt: f.t({ tr: "araç", en: "vehicle", de: "Fahrzeug" }) }),
        parts: [
          {
            kind: "number", points: 3, unit: "m", answer: "v", decimals: 2,
            text: T("Aracın görüntüsü aynadan kaç m uzakta oluşur?", "How far from the mirror, in m, is the image of the vehicle formed?", "Wie weit vom Spiegel (in m) entsteht das Bild des Fahrzeugs?"),
            partial: [{ points: 1, text: T("Tümsek aynada odak uzaklığını negatif alarak ayna denklemini kurar (1/f = 1/u + 1/v, f = −{f} m).", "Sets up the mirror equation with a negative focal length for the convex mirror (1/f = 1/u + 1/v, f = −{f} m).", "Stellt die Spiegelgleichung mit negativer Brennweite für den Wölbspiegel auf (1/f = 1/g + 1/b, f = −{f} m).") }],
            solution: T("1/v = 1/f − 1/u = −1/{f} − 1/{u} → v = −{u} · {f} / ({u} + {f}) = −{v:2} m. Görüntü aynanın arkasında (sanal), {v:2} m uzaktadır.", "1/v = 1/f − 1/u = −1/{f} − 1/{u} → v = −{u} · {f} / ({u} + {f}) = −{v:2} m. The image is behind the mirror (virtual), {v:2} m away.", "1/b = 1/f − 1/g = −1/{f} − 1/{u} → b = −{u} · {f} / ({u} + {f}) = −{v:2} m. Das Bild liegt hinter dem Spiegel (virtuell), {v:2} m entfernt."),
          },
          {
            kind: "number", points: 2, unit: "", answer: "M", decimals: 3, partial: undefined,
            text: T("Görüntünün boyu, aracın boyunun kaç katıdır?", "How many times the height of the vehicle is the height of the image?", "Das Wievielfache der Fahrzeughöhe ist die Bildhöhe?"),
            solution: T("Büyütme = |v| / u = {v:2} / {u} = {M:3} (görüntü düz ve küçüktür).", "Magnification = |v| / u = {v:2} / {u} = {M:3} (the image is upright and smaller).", "Vergrößerung = |b| / g = {v:2} / {u} = {M:3} (das Bild ist aufrecht und kleiner)."),
          },
          {
            kind: "select", points: 2, options: undefined,
            text: T("Arkadaki araç aynaya yaklaştıkça aynadaki görüntüsünün boyu nasıl değişir?", "As the vehicle behind comes closer to the mirror, how does the height of its image change?", "Wie ändert sich die Bildhöhe, wenn sich das Fahrzeug dem Spiegel nähert?"),
            change: { before: "f / (u + f)", after: "f / (u / 2 + f)" },
            solution: T("Büyütme f / (u + f): u küçülünce payda küçülür, büyütme artar → artar. Görüntü yine düz ve cisimden küçük kalır.", "Magnification f / (u + f): as u decreases the denominator shrinks and the magnification grows → increases. The image stays upright and smaller than the object.", "Vergrößerung f / (g + f): Wird g kleiner, wird der Nenner kleiner und die Vergrößerung größer → nimmt zu. Das Bild bleibt aufrecht und kleiner als der Gegenstand."),
          },
          {
            kind: "number", points: 3, unit: "m", answer: "u2", decimals: 1,
            text: T("Başka bir anda sürücü, arkadaki aracın görüntüsünün boyunun, aracın gerçek boyunun 1/{N} katı olduğunu görüyor. Araç bu anda aynadan kaç m uzaktadır?", "At another moment the driver sees that the image of the vehicle behind is 1/{N} of its real height. How far from the mirror, in m, is the vehicle at that moment?", "Zu einem anderen Zeitpunkt ist das Bild des Fahrzeugs 1/{N} so hoch wie das Fahrzeug selbst. Wie weit (in m) ist das Fahrzeug dann vom Spiegel entfernt?"),
            partial: [{ points: 1, text: T("Büyütme için f / (u + f) = 1/{N} eşitliğini kurar.", "Writes f / (u + f) = 1/{N} for the magnification.", "Setzt für die Vergrößerung f / (g + f) = 1/{N} an.") }],
            solution: T("{f} / (u + {f}) = 1/{N} → u + {f} = {N} · {f} → u = {f} · ({N} − 1) = {u2:1} m.", "{f} / (u + {f}) = 1/{N} → u + {f} = {N} · {f} → u = {f} · ({N} − 1) = {u2:1} m.", "{f} / (g + {f}) = 1/{N} → g + {f} = {N} · {f} → g = {f} · ({N} − 1) = {u2:1} m."),
          },
          {
            kind: "text",
            text: T("Araçlarda yan ayna olarak neden tümsek ayna kullanıldığını ve aynadaki “Cisimler göründüğünden daha yakındır.” uyarısının nedenini açıklayınız.", "Explain why convex mirrors are used as side mirrors and why such mirrors carry the warning “Objects are closer than they appear.”", "Erkläre, warum als Seitenspiegel Wölbspiegel verwendet werden und warum sie den Hinweis „Gegenstände sind näher, als sie erscheinen.“ tragen."),
            model: T(
              "Tümsek aynada görüntü her zaman sanal, düz ve küçüktür; ayna geniş bir alanı küçülterek gösterdiği için sürücü arkadaki geniş bölgeyi tek bakışta görür (görüş alanı geniştir). Görüntü küçük olduğundan araçlar olduklarından uzakta sanılır; bu yüzden aynada cisimlerin göründüğünden daha yakın olduğu uyarısı yazılır.",
              "A convex mirror always gives a virtual, upright, smaller image; because it shows a wide area in reduced size, the driver sees a large region behind at a glance (wide field of view). Since the images are small, vehicles seem farther away than they are, hence the warning that objects are closer than they appear.",
              "Ein Wölbspiegel liefert stets ein virtuelles, aufrechtes, verkleinertes Bild; da er einen großen Bereich verkleinert zeigt, überblickt der Fahrer ein weites Feld (großes Sichtfeld). Weil die Bilder klein sind, wirken Fahrzeuge weiter entfernt, als sie sind; daher der Hinweis, dass Gegenstände näher sind, als sie erscheinen."),
            rubric: [
              { points: 2, text: T("Görüntünün sanal, düz ve küçük olduğunu ve görüş alanının geniş olduğunu belirtir.", "States that the image is virtual, upright and smaller and that the field of view is wide.", "Gibt an, dass das Bild virtuell, aufrecht und verkleinert ist und das Sichtfeld groß ist.") },
              { points: 2, text: T("Küçük görüntü yüzünden uzaklığın olduğundan fazla algılandığını açıklar.", "Explains that the small image makes distances seem larger than they are.", "Erklärt, dass das kleine Bild Entfernungen größer erscheinen lässt.") },
            ],
          },
        ],
      },
      { // 3: güneş ocağı (çukur ayna)
        vars: {
          R: { values: [80, 100, 120, 150, 160, 200] }, f: "R / 2", D: "0.01 * f",
          k: { values: [2, 3, 4, 5] }, u: "f * k / (k - 1)", v: "f * k",
        },
        where: ["abs(u * 10 - round(u * 10)) < 0.000001"],
        text: T(
          "Bir güneş ocağında, eğrilik yarıçapı {R} cm olan çukur bir ayna kullanılıyor. Aynanın asal ekseni Güneş'e doğru çevrilmiştir. Buna göre aşağıdaki soruları cevaplayınız. (Güneş'in açısal çapı yaklaşık 0,01 rad alınacak.)",
          "A solar cooker uses a concave mirror with a radius of curvature of {R} cm. The principal axis of the mirror points at the Sun. Answer the following questions. (Take the angular diameter of the Sun as about 0.01 rad.)",
          "Ein Solarkocher verwendet einen Hohlspiegel mit dem Krümmungsradius {R} cm. Die optische Achse zeigt zur Sonne. Beantworte die folgenden Fragen. (Der Winkeldurchmesser der Sonne beträgt etwa 0,01 rad.)"),
        figure: (v, f) => {
          const s = f.svg(340, 220), Ay = 110, Vx = 270, fp = 120, Rr = 2 * fp, Hh = 70, sg = (y) => Rr - Math.sqrt(Rr * Rr - y * y), xF = Vx - fp;
          s.add(f.line(8, Ay, 332, Ay, "thin"), f.path(`M${Vx - sg(Hh)},${Ay - Hh} A${Rr},${Rr} 0 0 1 ${Vx - sg(Hh)},${Ay + Hh}`, "ln thick"));
          for (const y of [-52, -26, 26, 52]) s.add(f.arrow(14, Ay + y, Vx - sg(y) - 1, Ay + y, "acc", 7), f.dashed(Vx - sg(y), Ay + y, xF, Ay));
          s.add(f.dot(xF, Ay, 3), f.poly([[xF - 12, Ay - 18], [xF + 12, Ay - 18], [xF + 8, Ay - 2], [xF - 8, Ay - 2]], "obj"), f.text(xF, Ay - 28, f.t({ tr: "tencere", en: "pot", de: "Topf" }), { size: 11, cls: "mut", halo: true }),
            f.text(24, 20, f.t({ tr: "Güneş ışınları (paralel)", en: "sunlight (parallel)", de: "Sonnenlicht (parallel)" }), { a: "start", size: 11, cls: "mut", halo: true }), f.dimH(xF, Vx, 176, "f = ?", true), f.dimH(Vx - 2 * fp, Vx, 200, "R = " + f.n(v.R) + " cm", true), f.dot(Vx - 2 * fp, Ay, 2.5));
          return s;
        },
        parts: [
          {
            kind: "number", points: 3, unit: "cm", answer: "f", decimals: 0,
            text: T("Tencerenin tabanı aynadan kaç cm uzağa konmalıdır?", "How far from the mirror, in cm, should the bottom of the pot be placed?", "Wie weit vom Spiegel (in cm) sollte der Topfboden stehen?"),
            partial: [{ points: 1, text: T("Güneş ışınlarının asal eksene paralel geldiğini ve odakta toplandığını yazar.", "Writes that sunlight arrives parallel to the principal axis and is focused at the focal point.", "Schreibt, dass das Sonnenlicht parallel zur Achse einfällt und im Brennpunkt gesammelt wird.") }],
            solution: T("Güneş çok uzakta olduğundan ışınları paraleldir ve odakta toplanır: f = R / 2 = {R} / 2 = {f} cm.", "The Sun is very far away, so its rays are parallel and meet at the focus: f = R / 2 = {R} / 2 = {f} cm.", "Die Sonne ist sehr weit entfernt; ihre Strahlen sind parallel und treffen sich im Brennpunkt: f = R / 2 = {R} / 2 = {f} cm."),
          },
          {
            kind: "number", points: 2, unit: "cm", answer: "D", decimals: 2, partial: undefined,
            text: T("Güneş'in aynadaki görüntüsünün çapı kaç cm olur?", "What is the diameter, in cm, of the Sun's image formed by the mirror?", "Wie groß ist der Durchmesser des Sonnenbildes in cm?"),
            solution: T("Görüntü odak düzleminde oluşur; çapı ≈ açısal çap × odak uzaklığı = 0,01 · {f} = {D:2} cm.", "The image forms in the focal plane; its diameter ≈ angular diameter × focal length = 0.01 · {f} = {D:2} cm.", "Das Bild entsteht in der Brennebene; Durchmesser ≈ Winkeldurchmesser × Brennweite = 0,01 · {f} = {D:2} cm."),
          },
          {
            kind: "select", points: 2, options: undefined,
            text: T("Aynı ağız genişliğinde ama eğrilik yarıçapı daha büyük bir ayna kullanılırsa Güneş'in görüntüsünün çapı nasıl değişir?", "If a mirror of the same aperture but a larger radius of curvature is used, how does the diameter of the Sun's image change?", "Wie ändert sich der Durchmesser des Sonnenbildes, wenn ein Spiegel gleicher Öffnung, aber mit größerem Krümmungsradius verwendet wird?"),
            change: { before: "0.01 * R / 2", after: "0.01 * R" },
            solution: T("Görüntünün çapı f ile orantılıdır; R büyüyünce f = R / 2 de büyür → artar. (Aynı enerji daha geniş bir lekeye yayılır.)", "The image diameter is proportional to f; a larger R gives a larger f = R / 2 → increases. (The same energy spreads over a larger spot.)", "Der Bilddurchmesser ist proportional zu f; ein größeres R ergibt ein größeres f = R / 2 → nimmt zu. (Dieselbe Energie verteilt sich auf einen größeren Fleck.)"),
          },
          {
            kind: "number", points: 3, unit: "cm", answer: "v", decimals: 1,
            text: T("Ocak kullanılmıyorken aynanın asal ekseni üzerine, aynadan {u} cm uzağa küçük bir mum konuyor. Mumun görüntüsü aynadan kaç cm uzakta oluşur?", "When the cooker is not in use, a small candle is placed on the principal axis {u} cm from the mirror. How far from the mirror, in cm, is the image of the candle formed?", "Wenn der Kocher nicht benutzt wird, stellt man eine kleine Kerze {u} cm vor den Spiegel auf die optische Achse. Wie weit vom Spiegel (in cm) entsteht das Bild der Kerze?"),
            partial: [{ points: 1, text: T("Ayna denklemini 1/f = 1/u + 1/v biçiminde kurar.", "Sets up the mirror equation 1/f = 1/u + 1/v.", "Stellt die Spiegelgleichung 1/f = 1/g + 1/b auf.") }],
            solution: T("1/v = 1/{f} − 1/{u} → v = {u} · {f} / ({u} − {f}) = {v:1} cm (gerçek görüntü, aynanın önünde).", "1/v = 1/{f} − 1/{u} → v = {u} · {f} / ({u} − {f}) = {v:1} cm (real image, in front of the mirror).", "1/b = 1/{f} − 1/{u} → b = {u} · {f} / ({u} − {f}) = {v:1} cm (reelles Bild vor dem Spiegel)."),
          },
          {
            kind: "text",
            text: T("Güneş ocağında tencerenin odak noktasına konmasının nedenini ve tencere odaktan uzaklaştırılırsa ne olacağını açıklayınız.", "Explain why the pot of a solar cooker is placed at the focal point and what happens if it is moved away from the focus.", "Erkläre, warum der Topf eines Solarkochers im Brennpunkt steht und was geschieht, wenn er vom Brennpunkt entfernt wird."),
            model: T(
              "Güneş ışınları asal eksene paralel gelir ve çukur aynadan yansıdıktan sonra odak noktasında toplanır. Aynanın topladığı enerji odakta küçük bir alana düştüğü için orada sıcaklık çok yükselir. Tencere odaktan uzaklaşırsa ışınlar daha geniş bir alana dağılır, birim alana düşen enerji azalır ve tencere daha yavaş ısınır.",
              "Sunlight arrives parallel to the principal axis and, after reflection from the concave mirror, meets at the focal point. The energy collected by the mirror falls on a small area there, so the temperature rises strongly. If the pot is moved away from the focus, the rays spread over a larger area, the energy per unit area drops and the pot heats more slowly.",
              "Sonnenlicht fällt parallel zur Achse ein und trifft sich nach der Reflexion am Hohlspiegel im Brennpunkt. Die gesammelte Energie fällt dort auf eine kleine Fläche, sodass die Temperatur stark steigt. Steht der Topf außerhalb des Brennpunkts, verteilen sich die Strahlen auf eine größere Fläche, die Energie pro Fläche sinkt und der Topf erwärmt sich langsamer."),
            rubric: [
              { points: 2, text: T("Paralel ışınların odakta toplandığını belirtir.", "States that parallel rays are focused at the focal point.", "Gibt an, dass parallele Strahlen im Brennpunkt gesammelt werden.") },
              { points: 2, text: T("Odaktan uzakta enerjinin daha geniş alana yayılıp birim alana düşen enerjinin azaldığını açıklar.", "Explains that away from the focus the energy spreads over a larger area and the energy per unit area falls.", "Erklärt, dass sich die Energie außerhalb des Brennpunkts auf eine größere Fläche verteilt und pro Fläche abnimmt.") },
            ],
          },
        ],
      },
      { // 4: parlak kaşığın iç (çukur) ve dış (tümsek) yüzü
        vars: {
          ad: { type: "name" },
          f: { values: [1.5, 2, 2.5, 3] }, u: { values: [10, 12, 15, 18, 20, 24, 25, 30] },
          vi: "u * f / (u - f)", vo: "u * f / (u + f)", Mi: "f / (u - f)",
        },
        where: [],
        text: T(
          "{ad}, parlak bir çorba kaşığına bakıyor. Kaşığın iç yüzü odak uzaklığı {f} cm olan bir çukur ayna, dış yüzü odak uzaklığının büyüklüğü {f} cm olan bir tümsek ayna gibi davranıyor. {ad} yüzünü kaşığın asal ekseni üzerinde, kaşıktan {u} cm uzakta tutuyor. Buna göre aşağıdaki soruları cevaplayınız. (Yüz, asal eksene dik küçük bir cisim gibi düşünülebilir.)",
          "{ad} looks into a shiny soup spoon. Its inner face acts as a concave mirror of focal length {f} cm, its outer face as a convex mirror whose focal length has magnitude {f} cm. {ad} holds their face on the spoon's principal axis, {u} cm from the spoon. Answer the following questions. (The face can be treated as a small object perpendicular to the principal axis.)",
          "{ad} schaut in einen glänzenden Suppenlöffel. Die Innenseite wirkt wie ein Hohlspiegel mit der Brennweite {f} cm, die Außenseite wie ein Wölbspiegel mit einer Brennweite vom Betrag {f} cm. {ad} hält das Gesicht auf der optischen Achse {u} cm vor den Löffel. Beantworte die folgenden Fragen. (Das Gesicht gilt als kleiner Gegenstand senkrecht zur Achse.)"),
        figure: (v, f) => f.kureselAynaSekli({ f: v.f, u: v.u, uV: v.u, ho: 18, nesneEt: f.t({ tr: "yüz (kaşığın iç yüzü)", en: "face (inner face of the spoon)", de: "Gesicht (Löffelinnenseite)" }) }),
        parts: [
          {
            kind: "number", points: 3, unit: "cm", answer: "vi", decimals: 2,
            text: T("Kaşığın iç yüzüne bakıldığında yüzün görüntüsü kaşıktan kaç cm uzakta oluşur?", "Looking at the inner face, how far from the spoon, in cm, is the image of the face formed?", "Wie weit vom Löffel (in cm) entsteht das Bild des Gesichts, wenn man in die Innenseite schaut?"),
            partial: [{ points: 1, text: T("Çukur ayna için ayna denklemini doğru kurar.", "Sets up the mirror equation correctly for the concave face.", "Stellt die Spiegelgleichung für die Innenseite richtig auf.") }],
            solution: T("1/v = 1/{f} − 1/{u} → v = {u} · {f} / ({u} − {f}) = {vi:2} cm. v &gt; 0: görüntü kaşığın önünde, gerçek ve terstir.", "1/v = 1/{f} − 1/{u} → v = {u} · {f} / ({u} − {f}) = {vi:2} cm. v &gt; 0: the image is in front of the spoon, real and inverted.", "1/b = 1/{f} − 1/{u} → b = {u} · {f} / ({u} − {f}) = {vi:2} cm. b &gt; 0: Das Bild liegt vor dem Löffel, reell und umgekehrt."),
          },
          {
            kind: "number", points: 2, unit: "cm", answer: "vo", decimals: 2, partial: undefined,
            text: T("Kaşığın dış yüzüne bakıldığında yüzün görüntüsü kaşıktan kaç cm uzakta oluşur?", "Looking at the outer face, how far from the spoon, in cm, is the image of the face formed?", "Wie weit vom Löffel (in cm) entsteht das Bild des Gesichts, wenn man auf die Außenseite schaut?"),
            solution: T("Tümsek ayna: f = −{f} cm. 1/v = −1/{f} − 1/{u} → |v| = {u} · {f} / ({u} + {f}) = {vo:2} cm; görüntü kaşığın arkasında, sanal ve düzdür.", "Convex mirror: f = −{f} cm. 1/v = −1/{f} − 1/{u} → |v| = {u} · {f} / ({u} + {f}) = {vo:2} cm; the image is behind the spoon, virtual and upright.", "Wölbspiegel: f = −{f} cm. 1/b = −1/{f} − 1/{u} → |b| = {u} · {f} / ({u} + {f}) = {vo:2} cm; das Bild liegt hinter dem Löffel, virtuell und aufrecht."),
          },
          {
            kind: "select", points: 2, change: undefined,
            text: T("Yüzün görüntüsü kaşığın hangi yüzünde düz (baş yukarıda) görünür?", "On which face of the spoon does the image of the face appear upright?", "Auf welcher Seite des Löffels erscheint das Bild des Gesichts aufrecht?"),
            options: [
              T("Yalnız dış (tümsek) yüzde", "Only on the outer (convex) face", "Nur auf der Außenseite (gewölbt)"),
              T("Yalnız iç (çukur) yüzde", "Only on the inner (concave) face", "Nur auf der Innenseite (hohl)"),
              T("Her iki yüzde de", "On both faces", "Auf beiden Seiten"),
            ],
            answer: "1",
            solution: T("İç yüzde yüz odak dışında ({u} cm &gt; {f} cm) olduğu için görüntü gerçek ve terstir; dış yüzde (tümsek) görüntü her zaman sanal ve düzdür. Cevap: yalnız dış yüzde.", "On the inner face the face is beyond the focus ({u} cm &gt; {f} cm), so the image is real and inverted; on the outer (convex) face the image is always virtual and upright. Answer: only on the outer face.", "Auf der Innenseite liegt das Gesicht außerhalb der Brennweite ({u} cm &gt; {f} cm): Das Bild ist reell und umgekehrt; auf der Außenseite ist es stets virtuell und aufrecht. Antwort: nur auf der Außenseite."),
          },
          {
            kind: "number", points: 3, unit: "", answer: "Mi", decimals: 3,
            text: T("İç yüzdeki görüntünün boyu, yüzün boyunun kaç katıdır?", "How many times the height of the face is the height of the image on the inner face?", "Das Wievielfache der Gesichtshöhe ist das Bild auf der Innenseite?"),
            partial: [{ points: 1, text: T("Büyütmeyi |v| / u olarak yazar.", "Writes the magnification as |v| / u.", "Schreibt die Vergrößerung als |b| / g.") }],
            solution: T("Büyütme = v / u = {vi:2} / {u} = {Mi:3}; görüntü yüzden küçüktür.", "Magnification = v / u = {vi:2} / {u} = {Mi:3}; the image is smaller than the face.", "Vergrößerung = b / g = {vi:2} / {u} = {Mi:3}; das Bild ist kleiner als das Gesicht."),
          },
          {
            kind: "text",
            text: T("Kaşığın iç yüzündeki görüntünün ters, dış yüzündekinin düz olmasını ışınların yansımasıyla açıklayınız.", "Using the reflection of rays, explain why the image in the inner face is inverted while the one in the outer face is upright.", "Erkläre mithilfe der Strahlenreflexion, warum das Bild auf der Innenseite umgekehrt und auf der Außenseite aufrecht ist."),
            model: T(
              "Çukur yüzden yansıyan ışınlar toplanır; odak dışındaki yüzün her noktasından gelen ışınlar yansıdıktan sonra kesişip çaprazlanır ve kaşığın önünde gerçek, ters bir görüntü oluşturur. Tümsek yüzden yansıyan ışınlar dağılır, kesişmez; uzantıları kaşığın arkasında kesişir ve sanal, düz, küçük bir görüntü oluşur.",
              "Rays reflected from the concave face converge; rays from each point of the face (beyond the focus) cross after reflection and form a real, inverted image in front of the spoon. Rays reflected from the convex face diverge and never meet; their extensions meet behind the spoon, giving a virtual, upright, smaller image.",
              "An der Hohlseite reflektierte Strahlen laufen zusammen; Strahlen von jedem Punkt des Gesichts (außerhalb der Brennweite) kreuzen sich nach der Reflexion und bilden vor dem Löffel ein reelles, umgekehrtes Bild. An der gewölbten Seite reflektierte Strahlen laufen auseinander; ihre Verlängerungen schneiden sich hinter dem Löffel: ein virtuelles, aufrechtes, verkleinertes Bild."),
            rubric: [
              { points: 2, text: T("Çukur yüzde ışınların toplanıp kesiştiğini ve gerçek, ters görüntü oluştuğunu açıklar.", "Explains that at the concave face the rays converge and cross, giving a real, inverted image.", "Erklärt, dass die Strahlen an der Hohlseite zusammenlaufen und ein reelles, umgekehrtes Bild entsteht.") },
              { points: 2, text: T("Tümsek yüzde ışınların dağıldığını, uzantılarının kesiştiğini ve sanal, düz görüntü oluştuğunu açıklar.", "Explains that at the convex face the rays diverge, their extensions meet and a virtual, upright image forms.", "Erklärt, dass die Strahlen an der gewölbten Seite auseinanderlaufen und ein virtuelles, aufrechtes Bild entsteht.") },
            ],
          },
        ],
      },
      { // 5: çukur ayna, mum ve perde deneyi
        vars: {
          ad: { type: "name" },
          f: { values: [8, 10, 12, 15, 20] }, k: { values: [1.25, 1.5, 2.5, 3, 4, 5] },
          u: "f * k", v: "u * f / (u - f)", M: "f / (u - f)",
        },
        where: ["abs(u - round(u)) < 0.000001", "abs(v * 10 - round(v * 10)) < 0.000001", "v <= 120"],
        text: T(
          "{ad}, laboratuvarda odak uzaklığı {f} cm olan bir çukur aynanın asal ekseni üzerine, aynadan {u} cm uzağa küçük bir mum koyuyor ve aynanın önündeki bir perdeyi, mumun net görüntüsünü elde edene kadar kaydırıyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "In the lab {ad} places a small candle on the principal axis of a concave mirror of focal length {f} cm, {u} cm from the mirror, and moves a screen in front of the mirror until a sharp image of the candle appears. Answer the following questions.",
          "Im Labor stellt {ad} eine kleine Kerze {u} cm vor einen Hohlspiegel mit der Brennweite {f} cm auf die optische Achse und verschiebt einen Schirm vor dem Spiegel, bis ein scharfes Bild der Kerze entsteht. Beantworte die folgenden Fragen."),
        figure: (v, f) => f.kureselAynaSekli({ f: v.f, u: v.u, uV: v.u, perde: true, ho: 16, nesneEt: f.t({ tr: "mum", en: "candle", de: "Kerze" }) }),
        parts: [
          {
            kind: "number", points: 3, unit: "cm", answer: "v", decimals: 1,
            text: T("Perde aynadan kaç cm uzakta olmalıdır?", "How far from the mirror, in cm, must the screen be?", "Wie weit vom Spiegel (in cm) muss der Schirm stehen?"),
            partial: [{ points: 1, text: T("Ayna denklemini 1/f = 1/u + 1/v biçiminde doğru kurar.", "Sets up the mirror equation 1/f = 1/u + 1/v correctly.", "Stellt die Spiegelgleichung 1/f = 1/g + 1/b richtig auf.") }],
            solution: T("1/v = 1/{f} − 1/{u} → v = {u} · {f} / ({u} − {f}) = {v:1} cm.", "1/v = 1/{f} − 1/{u} → v = {u} · {f} / ({u} − {f}) = {v:1} cm.", "1/b = 1/{f} − 1/{u} → b = {u} · {f} / ({u} − {f}) = {v:1} cm."),
          },
          {
            kind: "number", points: 2, unit: "", answer: "M", decimals: 2, partial: undefined,
            text: T("Perdedeki görüntünün boyu, mumun boyunun kaç katıdır?", "How many times the height of the candle is the height of the image on the screen?", "Das Wievielfache der Kerzenhöhe ist das Bild auf dem Schirm?"),
            solution: T("Büyütme = v / u = {v:1} / {u} = {M:2} (gerçek görüntü terstir).", "Magnification = v / u = {v:1} / {u} = {M:2} (the real image is inverted).", "Vergrößerung = b / g = {v:1} / {u} = {M:2} (das reelle Bild ist umgekehrt)."),
          },
          {
            kind: "select", points: 2, change: undefined,
            text: T("Mum aynaya biraz yaklaştırılırsa (odak noktasının dışında kalarak) net görüntü için perde ne yapılmalıdır?", "If the candle is moved a little closer to the mirror (staying outside the focal point), what must be done with the screen for a sharp image?", "Wird die Kerze etwas näher an den Spiegel gerückt (außerhalb des Brennpunkts), was muss mit dem Schirm für ein scharfes Bild geschehen?"),
            options: [
              T("Aynadan uzaklaştırılmalıdır", "It must be moved away from the mirror", "Er muss vom Spiegel weggerückt werden"),
              T("Aynaya yaklaştırılmalıdır", "It must be moved closer to the mirror", "Er muss näher an den Spiegel gerückt werden"),
              T("Yerinde kalmalıdır", "It must stay where it is", "Er muss an seinem Platz bleiben"),
            ],
            answer: "1",
            solution: T("1/v = 1/f − 1/u: u küçülünce 1/u büyür, 1/v küçülür, v büyür. Perde aynadan uzaklaştırılmalıdır (görüntü de büyür).", "1/v = 1/f − 1/u: as u decreases 1/u grows, 1/v shrinks and v grows. The screen must be moved away from the mirror (the image also grows).", "1/b = 1/f − 1/g: Wird g kleiner, wächst 1/g, 1/b sinkt, b wächst. Der Schirm muss vom Spiegel weggerückt werden (das Bild wird größer)."),
          },
          {
            kind: "number", points: 3, unit: "cm", answer: "2 * f", decimals: 0,
            text: T("Perdedeki görüntünün mumla aynı boyda olması için mum aynadan kaç cm uzağa konmalıdır?", "How far from the mirror, in cm, must the candle be placed for the image on the screen to be the same height as the candle?", "In welchem Abstand vom Spiegel (in cm) muss die Kerze stehen, damit das Bild auf dem Schirm genauso hoch ist wie die Kerze?"),
            partial: [{ points: 1, text: T("Eşit boy için u = v olması gerektiğini yazar.", "Writes that equal height requires u = v.", "Schreibt, dass gleiche Größe g = b erfordert.") }],
            solution: T("Eşit boy: v = u. 1/{f} = 1/u + 1/u = 2/u → u = 2 · {f} = {=2*f} cm (eğrilik merkezi).", "Equal height: v = u. 1/{f} = 1/u + 1/u = 2/u → u = 2 · {f} = {=2*f} cm (centre of curvature).", "Gleiche Größe: b = g. 1/{f} = 1/g + 1/g = 2/g → g = 2 · {f} = {=2*f} cm (Krümmungsmittelpunkt)."),
          },
          {
            kind: "text",
            text: T("Mum aynaya {=f/2} cm uzaklığa getirilirse perde nereye konursa konsun görüntü elde edilemez. Nedenini açıklayınız.", "If the candle is brought to {=f/2} cm from the mirror, no image can be obtained on the screen wherever it is placed. Explain why.", "Wird die Kerze auf {=f/2} cm an den Spiegel herangerückt, erhält man auf dem Schirm an keiner Stelle ein Bild. Erkläre warum."),
            model: T(
              "Mum odak noktası ile ayna arasına girer. Bu durumda yansıyan ışınlar ıraksar, aynanın önünde kesişmez; yalnız uzantıları aynanın arkasında kesişir. Oluşan görüntü sanal ve düzdür; ışınlar gerçekten bir noktada toplanmadığı için perdeye düşürülemez, ancak aynaya bakarak görülebilir.",
              "The candle is now between the focal point and the mirror. The reflected rays diverge and do not meet in front of the mirror; only their extensions meet behind it. The image is virtual and upright; since the rays do not actually meet, it cannot be caught on a screen, only seen by looking into the mirror.",
              "Die Kerze steht nun zwischen Brennpunkt und Spiegel. Die reflektierten Strahlen laufen auseinander und treffen sich nicht vor dem Spiegel; nur ihre Verlängerungen schneiden sich dahinter. Das Bild ist virtuell und aufrecht; da sich die Strahlen nicht wirklich treffen, lässt es sich nicht auf einem Schirm auffangen, nur im Spiegel sehen."),
            rubric: [
              { points: 2, text: T("Mumun odak içinde olduğunu ve yansıyan ışınların ıraksadığını belirtir.", "States that the candle is inside the focal point and the reflected rays diverge.", "Gibt an, dass die Kerze innerhalb der Brennweite steht und die reflektierten Strahlen auseinanderlaufen.") },
              { points: 2, text: T("Görüntünün sanal olduğu için perdeye düşürülemeyeceğini açıklar.", "Explains that the image is virtual and therefore cannot be projected on a screen.", "Erklärt, dass das Bild virtuell ist und daher nicht auf einem Schirm aufgefangen werden kann.") },
            ],
          },
        ],
      },
    ],

  });

  QB.solve({
    "fiz11-optik-tank-lamba-disk": {
      tr: [
        "Sınır açısı: sin c = n<sub>hava</sub> / n = 1 / {if:k == 2|√2|{if:k|5/3|1,25}} = {if:k == 2|√2/2|{sn}} → c = {if:k == 2|45|{if:k|37|53}}°. Yüzeye normalle c'den büyük açıyla gelen ışınlar tam yansır, havaya çıkamaz.",
        "Kaynağın yüzeyden derinliği: {if:s|d = {H} − {s} = {h} cm|d = {h} cm}. Işığın havaya çıkabildiği bölge, kaynağın tam üstünde merkezli bir dairedir; kenardaki ışın düşeyle c açısı yapar: r = d · tan c.",
        "tan c = sin c / cos c = {if:k == 2|√2/2|{sn}} / {if:k == 2|√2/2|{cs}} = {if:k == 2|1|{if:k|3/4|4/3}} → r = {h} · {if:k == 2|1|{if:k|3/4|4/3}} = {d1} cm.",
        "Levha bu dairenin tamamını örtmelidir: D = 2r = {D} cm. (Sık hatalar: yarıçapı çap sanmak; açıyı yüzeyden ölçmek (tan yerine cot); r = d·sin c yazmak{if:s|; ayağı unutup tank derinliğini ({H} cm) kullanmak|}.)",
      ],
      en: [
        "Critical angle: sin c = n<sub>air</sub> / n = 1 / {if:k == 2|√2|{if:k|5/3|1.25}} = {if:k == 2|√2/2|{sn}} → c = {if:k == 2|45|{if:k|37|53}}°. Rays that reach the surface at more than c from the normal are totally reflected and cannot leave.",
        "Depth of the source below the surface: {if:s|d = {H} − {s} = {h} cm|d = {h} cm}. Light can leave only through a circle centred directly above the source; the edge ray makes angle c with the vertical: r = d · tan c.",
        "tan c = sin c / cos c = {if:k == 2|√2/2|{sn}} / {if:k == 2|√2/2|{cs}} = {if:k == 2|1|{if:k|3/4|4/3}} → r = {h} · {if:k == 2|1|{if:k|3/4|4/3}} = {d1} cm.",
        "The disc must cover this whole circle: D = 2r = {D} cm. (Common mistakes: taking the radius as the diameter; measuring the angle from the surface (cot instead of tan); writing r = d·sin c{if:s|; forgetting the stand and using the tank depth ({H} cm)|}.)",
      ],
      de: [
        "Grenzwinkel: sin c = n<sub>Luft</sub> / n = 1 / {if:k == 2|√2|{if:k|5/3|1,25}} = {if:k == 2|√2/2|{sn}} → c = {if:k == 2|45|{if:k|37|53}}°. Strahlen, die mit mehr als c zur Normalen auf die Oberfläche treffen, werden totalreflektiert und können nicht austreten.",
        "Tiefe der Quelle unter der Oberfläche: {if:s|d = {H} − {s} = {h} cm|d = {h} cm}. Licht kann nur durch einen Kreis genau über der Quelle austreten; der Randstrahl bildet mit der Senkrechten den Winkel c: r = d · tan c.",
        "tan c = sin c / cos c = {if:k == 2|√2/2|{sn}} / {if:k == 2|√2/2|{cs}} = {if:k == 2|1|{if:k|3/4|4/3}} → r = {h} · {if:k == 2|1|{if:k|3/4|4/3}} = {d1} cm.",
        "Die Scheibe muss den ganzen Kreis abdecken: D = 2r = {D} cm. (Häufige Fehler: Radius statt Durchmesser; den Winkel von der Oberfläche aus messen (cot statt tan); r = d·sin c schreiben{if:s|; den Ständer vergessen und die Tanktiefe ({H} cm) verwenden|}.)",
      ],
    },
    "fiz11-optik-iki-ayna-isin-yolu": {
      tr: [
        "Yansımada gelen ışının ayna yüzeyiyle yaptığı açı, yansıyan ışının ayna yüzeyiyle yaptığı açıya eşittir (gelme açısı = yansıma açısı). M<sub>1</sub>'den yansıyan ışın, M<sub>1</sub> ile O tarafında {th}° açı yapar.",
        "O, P<sub>1</sub> (M<sub>1</sub>'deki yansıma noktası) ve P<sub>2</sub> (M<sub>2</sub>'deki yansıma noktası) bir üçgen oluşturur. İç açılar: O'da {al}°, P<sub>1</sub>'de {th}°, P<sub>2</sub>'de 180° − {al}° − {th}° = {x}°.",
        "Işın M<sub>2</sub>'ye yüzeyle {x}° açı yaparak gelir; aynı açıyla yansır: cevap {x}°. (Sık hatalar: ışının yine {th}° ile yansıdığını sanmak; aynayla değil normalle yapılan açıyı ({=90-x}°) vermek.)",
      ],
      en: [
        "On reflection, the angle between the incident ray and the mirror surface equals the angle between the reflected ray and the surface (angle of incidence = angle of reflection). The ray reflected from M<sub>1</sub> makes {th}° with M<sub>1</sub> on the side of O.",
        "O, P<sub>1</sub> (reflection point on M<sub>1</sub>) and P<sub>2</sub> (reflection point on M<sub>2</sub>) form a triangle. Interior angles: {al}° at O, {th}° at P<sub>1</sub>, 180° − {al}° − {th}° = {x}° at P<sub>2</sub>.",
        "The ray meets M<sub>2</sub> at {x}° to its surface and leaves at the same angle: answer {x}°. (Common mistakes: thinking it again reflects at {th}°; giving the angle with the normal ({=90-x}°) instead of the surface.)",
      ],
      de: [
        "Bei der Reflexion ist der Winkel zwischen einfallendem Strahl und Spiegelfläche gleich dem Winkel zwischen reflektiertem Strahl und Fläche (Einfallswinkel = Reflexionswinkel). Der an M<sub>1</sub> reflektierte Strahl bildet mit M<sub>1</sub> auf der Seite von O den Winkel {th}°.",
        "O, P<sub>1</sub> (Reflexionspunkt auf M<sub>1</sub>) und P<sub>2</sub> (Reflexionspunkt auf M<sub>2</sub>) bilden ein Dreieck. Innenwinkel: {al}° bei O, {th}° bei P<sub>1</sub>, 180° − {al}° − {th}° = {x}° bei P<sub>2</sub>.",
        "Der Strahl trifft unter {x}° zur Fläche auf M<sub>2</sub> und verlässt ihn unter demselben Winkel: Antwort {x}°. (Häufige Fehler: annehmen, er werde wieder unter {th}° reflektiert; den Winkel zur Normalen ({=90-x}°) statt zur Fläche angeben.)",
      ],
    },
    "fiz11-optik-mercek-goruntu-yargi": {
      tr: [
        "Cisim mercekten {u} cm, odak {f} cm, 2f = {=2*f} cm uzaktadır. {if:u > f|Cisim odak noktasının dışında: ışınlar merceğin öbür tarafında kesişir, görüntü gerçek ve terstir.|Cisim odak noktası ile mercek arasında: kırılan ışınlar ıraksar, uzantıları kesişir; görüntü sanal ve düzdür.} → I. yargı {if:if(s1, u > f, u < f)|doğru|yanlış}.",
        "{if:u < 2 * f|Cisim 2f'den yakın olduğundan görüntü cisimden büyüktür.|Cisim 2f'den uzak olduğundan görüntü cisimden küçüktür.} (1/f = 1/u + 1/v → |v| = {=abs(u*f/(u-f)):1} cm, büyütme {=abs(f/(u-f)):2}.) → II. yargı {if:if(s2, u < 2 * f, u > 2 * f)|doğru|yanlış}.",
        "Cismin her noktasından çıkan ışınlar merceğin her yerinden geçer; üst yarı kapatılınca her nokta yine alt yarıdan geçen ışınlarla görüntülenir. Görüntünün tamamı oluşur, yalnız daha az ışık geldiği için parlaklığı azalır → III. yargı {if:s3|yanlış|doğru}. (Sık yanılgı: görüntünün de yarısının kaybolacağını sanmak.)",
      ],
      en: [
        "The object is {u} cm from the lens; focal length {f} cm, 2f = {=2*f} cm. {if:u > f|The object is beyond the focal point: the rays meet on the other side of the lens, the image is real and inverted.|The object is between the focal point and the lens: the refracted rays diverge and their extensions meet; the image is virtual and upright.} → statement I is {if:if(s1, u > f, u < f)|true|false}.",
        "{if:u < 2 * f|The object is closer than 2f, so the image is larger than the object.|The object is farther than 2f, so the image is smaller than the object.} (1/f = 1/u + 1/v → |v| = {=abs(u*f/(u-f)):1} cm, magnification {=abs(f/(u-f)):2}.) → statement II is {if:if(s2, u < 2 * f, u > 2 * f)|true|false}.",
        "Rays from every point of the object pass through every part of the lens; with the upper half covered, each point is still imaged by rays through the lower half. The whole image forms, only dimmer because less light arrives → statement III is {if:s3|false|true}. (Common misconception: half of the image disappears.)",
      ],
      de: [
        "Der Gegenstand ist {u} cm von der Linse entfernt; Brennweite {f} cm, 2f = {=2*f} cm. {if:u > f|Der Gegenstand liegt außerhalb der Brennweite: Die Strahlen schneiden sich hinter der Linse, das Bild ist reell und umgekehrt.|Der Gegenstand liegt zwischen Brennpunkt und Linse: Die gebrochenen Strahlen laufen auseinander, ihre Verlängerungen schneiden sich; das Bild ist virtuell und aufrecht.} → Aussage I ist {if:if(s1, u > f, u < f)|richtig|falsch}.",
        "{if:u < 2 * f|Der Gegenstand ist näher als 2f, also ist das Bild größer als der Gegenstand.|Der Gegenstand ist weiter als 2f entfernt, also ist das Bild kleiner als der Gegenstand.} (1/f = 1/g + 1/b → |b| = {=abs(u*f/(u-f)):1} cm, Vergrößerung {=abs(f/(u-f)):2}.) → Aussage II ist {if:if(s2, u < 2 * f, u > 2 * f)|richtig|falsch}.",
        "Von jedem Punkt des Gegenstands gehen Strahlen durch alle Teile der Linse; ist die obere Hälfte abgedeckt, wird jeder Punkt weiterhin durch die untere Hälfte abgebildet. Das ganze Bild entsteht, nur lichtschwächer → Aussage III ist {if:s3|falsch|richtig}. (Häufiger Irrtum: Die Hälfte des Bildes verschwinde.)",
      ],
    },
    "fiz11-optik-aydinlanma-masa-siralama": {
      tr: [
        "Noktasal kaynağın bir yüzeyde oluşturduğu aydınlanma şiddeti: E = I · cos θ / d². Hem uzaklığın karesi hem de ışınların eğikliği (cos θ) hesaba katılmalıdır.",
        "E<sub>K</sub> = {IK} · {cK} / {dK}² = {=IK*cK/(dK*dK):2} lx; E<sub>L</sub> = {IL} · {cL} / {dL}² = {=IL*cL/(dL*dL):2} lx; E<sub>M</sub> = {IM} · {cM} / {dM}² = {=IM*cM/(dM*dM):2} lx.",
        "Değerler karşılaştırılarak sıralama yapılır. (Sık hatalar: açıyı yok saymak; d² yerine d kullanmak; yalnız ışık şiddetine bakmak.)",
      ],
      en: [
        "Illuminance from a point source on a surface: E = I · cos θ / d². Both the square of the distance and the slant of the rays (cos θ) must be taken into account.",
        "E<sub>K</sub> = {IK} · {cK} / {dK}² = {=IK*cK/(dK*dK):2} lx; E<sub>L</sub> = {IL} · {cL} / {dL}² = {=IL*cL/(dL*dL):2} lx; E<sub>M</sub> = {IM} · {cM} / {dM}² = {=IM*cM/(dM*dM):2} lx.",
        "Compare the values to get the order. (Common mistakes: ignoring the angle; using d instead of d²; looking only at the luminous intensity.)",
      ],
      de: [
        "Beleuchtungsstärke einer punktförmigen Quelle auf einer Fläche: E = I · cos θ / d². Sowohl das Quadrat des Abstands als auch die Schräglage der Strahlen (cos θ) sind zu berücksichtigen.",
        "E<sub>K</sub> = {IK} · {cK} / {dK}² = {=IK*cK/(dK*dK):2} lx; E<sub>L</sub> = {IL} · {cL} / {dL}² = {=IL*cL/(dL*dL):2} lx; E<sub>M</sub> = {IM} · {cM} / {dM}² = {=IM*cM/(dM*dM):2} lx.",
        "Durch Vergleich der Werte ergibt sich die Reihenfolge. (Häufige Fehler: den Winkel vernachlässigen; d statt d² verwenden; nur die Lichtstärke betrachten.)",
      ],
    },
  });

  // ---------- ISKELET fiz10-optik-duzlem-ayna-uzaklik-kolay (aile-19, Muzaffer-A19): düzlem aynada görüntü konumu, hız, kayma ve dönme (kolay) ----------
  { // blok kapsamı (aile-19, Muzaffer-A19)
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const dist = (exprs, k) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
    const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
    const S = { min: 1, max: 5 };
    // Düzlem ayna: (x1,y1)-(x2,y2) kalın çizgi; arka yüzde taramalar (nx, ny: arka yüze doğru birim dik)
    const ayna = (f, x1, y1, x2, y2, nx, ny) => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L; let g = f.line(x1, y1, x2, y2, "ln thick");
      for (let t = 4; t < L - 4; t += 10) g += f.line(x1 + ux * t, y1 + uy * t, x1 + ux * t + nx * 7 + ux * 5, y1 + uy * t + ny * 7 + uy * 5, "thin");
      return g;
    };
    QB.add({
      id: "fiz10-optik-duzlem-ayna-uzaklik-kolay", subject: "fizik", topic: "optik", grade: 10, level: 1,
      aile: "duzlem-ayna", unit: "cm", decimals: 0,
      scenarios: [
        { // k1 mum ile görüntüsü arası uzaklık
          vars: { s: S, d: "pick(s, 20, 30, 40, 50, 60)", D: "2 * d", d1: "d", d2: "d / 2", d3: "3 * d", d4: "4 * d" },
          where: [isInt("D"), ...dist(["D", "d1", "d2", "d3", "d4"], 0)],
          answer: "D", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 150), k = 2.2, xm = 160, Ay = 100, xo = xm - v.d * k, xi = xm + v.d * k;
            s.add(ayna(f, xm, 30, xm, 130, 1, 0), f.line(xo, Ay, xi, Ay, "dash"), f.arrow(xo, Ay, xo, Ay - 38, "ln", 7), f.arrow(xi, Ay, xi, Ay - 38, "ghost", 7),
              f.text(xo, Ay + 13, FC(f, "mum", "candle", "Kerze"), { cls: "mut", size: 11 }), f.text(xi, Ay + 13, FC(f, "görüntü", "image", "Bild"), { cls: "mut", size: 11 }), f.dimH(xo, xm, Ay + 34, "d = " + f.$("d") + " cm", true, true));
            return s;
          },
          text: X((w) => w("Bir mum, düzlem aynanın önünde aynaya {d} cm uzaklıkta duruyor. Mum ile görüntüsü arasındaki uzaklık kaç cm'dir?",
            "A candle stands {d} cm in front of a plane mirror. What is the distance between the candle and its image, in cm?",
            "Eine Kerze steht {d} cm vor einem Planspiegel. Wie groß ist der Abstand zwischen der Kerze und ihrem Bild, in cm?")),
          steps: X((w) => [
            w("Düzlem aynada görüntü, ayna ardında cisimle aynı uzaklıktadır: görüntü aynanın {d} cm arkasındadır.", "In a plane mirror the image lies behind the mirror at the same distance as the object: the image is {d} cm behind the mirror.", "Beim Planspiegel liegt das Bild hinter dem Spiegel im gleichen Abstand wie der Gegenstand: Das Bild ist {d} cm hinter dem Spiegel."),
            w("Mum ile görüntü arası = {d} + {d} = {=2*d:0} cm.", "Distance candle–image = {d} + {d} = {=2*d:0} cm.", "Abstand Kerze–Bild = {d} + {d} = {=2*d:0} cm."),
          ]),
        },
        { // k2 aynaya yürüyen öğrenci: kendi görüntüsüne göre hız
          vars: { s: S, v: "pick(s, 0.5, 1, 1.5, 2, 0.8)", V: "2 * v", d1: "v", d2: "v / 2", d3: "3 * v", d4: "4 * v" },
          unit: "m/s", decimals: 1,
          where: [isInt("V", 1), ...dist(["V", "d1", "d2", "d3", "d4"], 1)],
          answer: "V", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 164), xm = 170, yb = 126;
            s.add(ayna(f, xm, 24, xm, 136, 1, 0), f.ground(20, 320, yb + 4), f.kisi(80, yb, 70, 1), f.kisi(2 * xm - 80, yb, 70, -1), f.arrow(60, 22, 112, 22, "acc"), f.text(86, 10, "v = " + f.$("v") + " m/s", { cls: "b", size: 12 }),
              f.text(80, yb + 18, FC(f, "öğrenci", "student", "Schüler"), { cls: "mut", size: 11 }), f.text(2 * xm - 80, yb + 18, FC(f, "görüntü", "image", "Bild"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Bir öğrenci, duran bir düzlem aynaya dik doğrultuda sabit {v} m/s hızla yaklaşıyor. Öğrencinin kendi görüntüsüne göre hızının büyüklüğü kaç m/s'dir?",
            "A student walks straight towards a fixed plane mirror at a constant {v} m/s. What is the magnitude of the student's velocity relative to their own image, in m/s?",
            "Eine Schülerin geht mit konstant {v} m/s senkrecht auf einen ruhenden Planspiegel zu. Wie groß ist der Betrag ihrer Geschwindigkeit relativ zu ihrem eigenen Bild, in m/s?")),
          steps: X((w) => [
            w("Görüntü, ayna yüzeyine göre öğrenciyle simetrik hareket eder: öğrenci aynaya {v} m/s hızla yaklaşırken görüntü de aynaya {v} m/s hızla yaklaşır.", "The image moves symmetrically to the student about the mirror: while the student approaches the mirror at {v} m/s, the image approaches it at {v} m/s as well.", "Das Bild bewegt sich spiegelsymmetrisch zur Schülerin: Während sie sich dem Spiegel mit {v} m/s nähert, nähert sich das Bild ihm ebenfalls mit {v} m/s."),
            w("Öğrenci ile görüntü birbirine doğru gittiği için bağıl hız {v} + {v} = {=2*v:1} m/s olur.", "Student and image move towards each other, so the relative speed is {v} + {v} = {=2*v:1} m/s.", "Schülerin und Bild bewegen sich aufeinander zu, die Relativgeschwindigkeit ist also {v} + {v} = {=2*v:1} m/s."),
          ]),
        },
        { // k3 ayna uzaklaştırılıyor → görüntünün yer değiştirmesi
          vars: { s: S, dl: "pick(s, 5, 10, 15, 20, 12)", Y: "2 * dl", d1: "dl", d2: "dl / 2", d3: "3 * dl", d4: "4 * dl" },
          where: [isInt("Y"), ...dist(["Y", "d1", "d2", "d3", "d4"], 0)],
          answer: "Y", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 168), k = 2, xo = 40, xm1 = 130, xm2 = xm1 + v.dl * k, xi2 = 2 * xm2 - xo, Ay = 100;
            s.add(f.line(xm1, 30, xm1, 130, "dash"), ayna(f, xm2, 30, xm2, 130, 1, 0), f.arrow(xo, Ay, xo, Ay - 38, "ln", 7), f.arrow(xi2, Ay, xi2, Ay - 38, "ghost", 7),
              f.text(xo, Ay + 13, FC(f, "mum", "candle", "Kerze"), { cls: "mut", size: 11 }), f.text(xi2, Ay + 13, FC(f, "yeni görüntü", "new image", "neues Bild"), { cls: "mut", size: 11 }), f.text(xm1 + 2, 20, FC(f, "eski", "old", "alt"), { a: "end", cls: "mut", size: 11 }), f.text(xm2 + 2, 20, FC(f, "yeni", "new", "neu"), { a: "start", cls: "mut", size: 11 }),
              f.dimH(xm1, xm2, Ay + 34, "Δ = " + f.$("dl") + " cm", true, true));
            return s;
          },
          text: X((w) => w("Bir mum düzlem aynanın önünde sabit duruyor. Ayna, mumdan uzaklaşacak biçimde yüzeyine dik doğrultuda {dl} cm kaydırılıyor. Mumun görüntüsü kaç cm yer değiştirir?",
            "A candle stands fixed in front of a plane mirror. The mirror is moved {dl} cm away from the candle, perpendicular to its surface. By how many cm does the image of the candle shift?",
            "Eine Kerze steht fest vor einem Planspiegel. Der Spiegel wird senkrecht zu seiner Fläche um {dl} cm von der Kerze wegbewegt. Um wie viele cm verschiebt sich das Bild der Kerze?")),
          steps: X((w) => [
            w("Görüntünün konumu ayna konumuna göre simetriktir: ayna x kadar kayarsa ayna–mum uzaklığı x kadar değişir.", "The position of the image is symmetric about the mirror: if the mirror moves by x, the mirror–candle distance changes by x.", "Die Lage des Bildes ist symmetrisch zum Spiegel: Verschiebt sich der Spiegel um x, ändert sich der Abstand Spiegel–Kerze um x."),
            w("Görüntü, aynanın o kadar daha arkasında oluşur; ayna {dl} cm kaydığında görüntü 2 · {dl} = {=2*dl:0} cm yer değiştirir.", "The image forms that much farther behind the mirror; when the mirror moves {dl} cm, the image shifts 2 · {dl} = {=2*dl:0} cm.", "Das Bild entsteht entsprechend weiter hinter dem Spiegel; verschiebt sich der Spiegel um {dl} cm, verschiebt sich das Bild um 2 · {dl} = {=2*dl:0} cm."),
          ]),
        },
        { // k4 aynada arkadaki sandalyenin görüntüsüne uzaklık
          vars: { s: S, a: "pick(s, 1, 1.5, 2, 1, 1.5)", b: "pick(s, 2, 1, 1.5, 3, 2)", D: "2 * a + b", d1: "a + b", d2: "2 * (a + b)", d3: "a + 2 * b", d4: "2 * a" },
          unit: "m", decimals: 1,
          where: [isInt("D", 1), ...dist(["D", "d1", "d2", "d3", "d4"], 1)],
          answer: "D", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 160), k = 34, xm = 160, yb = 112, xp = xm - v.a * k, xc = xm - (v.a + v.b) * k, xi = xm + (v.a + v.b) * k;
            const sandalye = (x, cls) => f.rect(x - 10, yb - 14, 20, 14, cls || "obj") + f.line(x - 10, yb - 14, x - 10, yb - 30, "ln") + f.line(x - 10, yb - 30, x - 3, yb - 30, "ln");
            s.add(ayna(f, xm, 30, xm, 124, 1, 0), f.ground(10, 310, yb + 2), f.kisi(xp, yb, 60, 1), sandalye(xc), f.rect(xi - 10, yb - 14, 20, 14, "ghost"), f.line(xi + 10, yb - 14, xi + 10, yb - 30, "dash"),
              f.dimH(xp, xm, yb + 18, "a = " + f.$("a") + " m", true, true), f.dimH(xc, xp, yb + 36, "b = " + f.$("b") + " m", true, true), f.text(xc, 20, FC(f, "sandalye", "chair", "Stuhl"), { cls: "mut", size: 11 }), f.text(xp, 38, FC(f, "öğrenci", "student", "Schüler"), { cls: "mut", size: 11 }), f.text(xi, 20, FC(f, "görüntü", "image", "Bild"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Bir öğrenci düzlem aynanın {a} m önünde duruyor; öğrencinin {b} m arkasında (aynadan uzakta) bir sandalye bulunuyor. Öğrenci ile sandalyenin aynadaki görüntüsü arasındaki uzaklık kaç m'dir?",
            "A student stands {a} m in front of a plane mirror; a chair is {b} m behind the student (farther from the mirror). What is the distance between the student and the image of the chair in the mirror, in m?",
            "Eine Schülerin steht {a} m vor einem Planspiegel; {b} m hinter ihr (weiter vom Spiegel entfernt) steht ein Stuhl. Wie groß ist der Abstand zwischen der Schülerin und dem Spiegelbild des Stuhls, in m?")),
          steps: X((w) => [
            w("Sandalye aynadan {a} + {b} = {=a+b:1} m uzaktadır; görüntüsü de aynanın {=a+b:1} m arkasındadır.", "The chair is {a} + {b} = {=a+b:1} m from the mirror; its image is {=a+b:1} m behind the mirror.", "Der Stuhl ist {a} + {b} = {=a+b:1} m vom Spiegel entfernt; sein Bild liegt {=a+b:1} m hinter dem Spiegel."),
            w("Öğrenci aynanın {a} m önünde olduğundan uzaklık = {a} + {=a+b:1} = {=2*a+b:1} m.", "The student is {a} m in front of the mirror, so the distance = {a} + {=a+b:1} = {=2*a+b:1} m.", "Die Schülerin ist {a} m vor dem Spiegel, also Abstand = {a} + {=a+b:1} = {=2*a+b:1} m."),
          ]),
        },
        { // k5 ayna θ döndürülünce yansıyan ışın 2θ döner
          vars: { s: S, th: "pick(s, 10, 15, 20, 25, 12)", A: "2 * th", d1: "th", d2: "th / 2", d3: "3 * th", d4: "90 - 2 * th" },
          unit: "°", decimals: 0,
          where: [isInt("A"), ...dist(["A", "d1", "d2", "d3", "d4"], 0)],
          answer: "A", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 160), O = [160, 118], th = v.th * Math.PI / 180, ph = Math.PI / 6;
            const d = [Math.sin(ph), Math.cos(ph)], n = [-Math.sin(th), -Math.cos(th)], dn = d[0] * n[0] + d[1] * n[1], r = [d[0] - 2 * dn * n[0], d[1] - 2 * dn * n[1]], r0 = [d[0], -d[1]];
            s.add(f.line(O[0] - 70, O[1], O[0] + 70, O[1], "dash"), ayna(f, O[0] - 70 * Math.cos(th), O[1] + 70 * Math.sin(th), O[0] + 70 * Math.cos(th), O[1] - 70 * Math.sin(th), -n[0], -n[1]),
              f.arrow(O[0] - 100 * d[0], O[1] - 100 * d[1], O[0] - 2 * d[0], O[1] - 2 * d[1], "ln", 8), f.arrow(O[0], O[1], O[0] + 104 * r0[0], O[1] + 104 * r0[1], "ghost", 8), f.arrow(O[0], O[1], O[0] + 104 * r[0], O[1] + 104 * r[1], "acc", 8),
              f.dot(O[0], O[1], 3), f.text(O[0] - 98, O[1] - 70, FC(f, "gelen ışın", "incident ray", "einfallender Strahl"), { cls: "mut", size: 11 }), f.text(O[0] + 70, O[1] + 20, "θ = " + f.$("th") + "°", { cls: "b", size: 12 }),
              f.text(4, 8, FC(f, "yeni yansıyan", "new reflected", "neu reflektiert"), { cls: "mut", size: 11, a: "start" }), f.text(316, 14, FC(f, "eski yansıyan", "old reflected", "alt reflektiert"), { cls: "mut", size: 11, a: "end" }), f.text(8, 150, FC(f, "O: eksen", "O: axis", "O: Achse"), { cls: "mut", size: 11, a: "start" }));
            return s;
          },
          text: X((w) => w("Bir ışık demeti düzlem aynaya O noktasında düşüyor. Ayna, O noktasından geçen ve kâğıt düzlemine dik bir eksen etrafında {th}° döndürülüyor. Gelen ışın sabit kaldığına göre yansıyan ışın kaç derece döner?",
            "A light beam strikes a plane mirror at point O. The mirror is rotated by {th}° about an axis through O perpendicular to the plane of the paper. The incident ray stays fixed. Through how many degrees does the reflected ray turn?",
            "Ein Lichtstrahl trifft im Punkt O auf einen Planspiegel. Der Spiegel wird um {th}° um eine Achse durch O senkrecht zur Zeichenebene gedreht. Der einfallende Strahl bleibt fest. Um wie viele Grad dreht sich der reflektierte Strahl?")),
          steps: X((w) => [
            w("Ayna θ = {th}° dönünce normal de {th}° döner; gelme açısı θ kadar değişir ve yansıma açısı da θ kadar değişir.", "When the mirror turns by θ = {th}°, the normal also turns by {th}°; the angle of incidence changes by θ and so does the angle of reflection.", "Dreht sich der Spiegel um θ = {th}°, dreht sich auch die Normale um {th}°; der Einfallswinkel ändert sich um θ und der Reflexionswinkel ebenfalls."),
            w("Yansıyan ışın toplam 2θ = 2 · {th} = {=2*th:0}° döner.", "The reflected ray turns by a total of 2θ = 2 · {th} = {=2*th:0}°.", "Der reflektierte Strahl dreht sich insgesamt um 2θ = 2 · {th} = {=2*th:0}°."),
          ]),
        },
      ],
    });
    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

  // ---------- ISKELET fiz10-optik-mercek-formul-kolay (aile-19, Muzaffer-A19): ince kenarlı mercekte görüntü uzaklığı, odak, boy (kolay) ----------
  { // blok kapsamı (aile-19, Muzaffer-A19)
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const dist = (exprs, k) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
    const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
    const S = { min: 1, max: 5 };
    // Yakınsak merceğin eksen şeması (ölçekli): o = {u, v (perde uzaklığı; 0: perde yok), F (odak işaretleri; 0: yok), ho (cm), hi (cm, perdedeki ters görüntü; 0: yok), uEt, vEt, hoEt, odakEt, tek (nesneden perdeye tek ölçü çizgisi etiketi)}
    const mercek = (f, o) => {
      const s = f.svg(320, 172), Ay = 80, H = 56, right = Math.max(o.v || 0, o.F || 0), k = Math.min(8, 276 / (o.u + right + 0.001)), Vx = 22 + o.u * k, xo = Vx - o.u * k, xs = Vx + (o.v || 0) * k;
      const ph = (cm) => Math.max(14, Math.min(54, cm * (o.pxCm || k)));
      s.add(f.line(8, Ay, 312, Ay, "thin"), f.line(Vx, Ay - H, Vx, Ay + H, "ln thick"));
      for (const sy of [-1, 1]) s.add(f.polyline([[Vx - 6, Ay + sy * (H - 8)], [Vx, Ay + sy * H], [Vx + 6, Ay + sy * (H - 8)]]));
      s.add(f.arrow(xo, Ay, xo, Ay - ph(o.ho), "ln", 7), f.text(xo, Ay - ph(o.ho) - 11, o.hoEt, { size: 11, halo: true }), f.text(xo, Ay + 13, FC(f, "mum", "candle", "Kerze"), { cls: "mut", size: 11 }));
      if (o.v) s.add(f.line(xs, Ay - 62, xs, Ay + 62, "screen"), f.text(xs, Ay - 72, FC(f, "perde", "screen", "Schirm"), { cls: "mut", size: 11, halo: true }));
      if (o.v && o.hi) s.add(f.arrow(xs, Ay, xs, Ay + ph(o.hi), "ln", 6));
      if (o.F) for (const sx of [-1, 1]) s.add(f.circle(Vx + sx * o.F * k, Ay, 2.5, "dot"), f.text(Vx + sx * o.F * k, Ay + 14, sx < 0 ? "F" : "F′", { cls: "b", halo: true }));
      if (o.tek) s.add(f.dimH(xo, xs, Ay + 72, o.tek, true, true));
      else { if (o.uEt) s.add(f.dimH(xo, Vx, Ay + 72, o.uEt, true, true)); if (o.vEt) s.add(f.dimH(Vx, xs, Ay + 72, o.vEt, true, true)); }
      if (o.odakEt) s.add(f.text(10, 10, o.odakEt, { a: "start", cls: "mut" }));
      return s;
    };
    QB.add({
      id: "fiz10-optik-mercek-formul-kolay", subject: "fizik", topic: "optik", grade: 10, level: 1,
      aile: "mercek-gorunum", unit: "cm", decimals: 1,
      scenarios: [
        { // k1 yakınsak mercek: nesne uzaklığı ve odak biliniyor → perde konumu
          vars: { s: S, f: "pick(s, 10, 12, 15, 20, 8)", u: "pick(s, 30, 20, 20, 60, 24)", v: "u * f / (u - f)", d1: "u - f", d2: "f * u / (u + f)", d3: "u + f", d4: "f * (u - f) / u" },
          where: [isInt("v", 1), ...dist(["v", "d1", "d2", "d3", "d4"], 1)],
          answer: "v", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => f.mercekSekli({ f: v.f, u: v.u, nesne: FC(f, "mum", "candle", "Kerze"), bos: true, fEt: "f = " + f.$("f") + " cm", du: "u = " + f.$("u") + " cm" }),
          text: X((w) => w("Odak uzaklığı {f} cm olan ince kenarlı yakınsak bir merceğin asal ekseni üzerinde, mercekten {u} cm uzağa bir mum konuyor. Mumun perdede keskin görüntüsünü elde etmek için perde mercekten kaç cm uzağa yerleştirilmelidir?",
            "A candle is placed {u} cm from a thin converging lens of focal length {f} cm, on its principal axis. How far from the lens, in cm, must the screen be placed to get a sharp image of the candle?",
            "Auf der optischen Achse einer dünnen Sammellinse mit der Brennweite {f} cm steht {u} cm von der Linse entfernt eine Kerze. In welchem Abstand von der Linse, in cm, muss der Schirm stehen, um ein scharfes Bild der Kerze zu erhalten?")),
          steps: X((w) => [
            w("Mercek formülü: 1/f = 1/u + 1/v. Buradan 1/v = 1/{f} − 1/{u} = {=1/f-1/u:4}.", "Lens formula: 1/f = 1/u + 1/v, so 1/v = 1/{f} − 1/{u} = {=1/f-1/u:4}.", "Linsengleichung: 1/f = 1/u + 1/v, also 1/v = 1/{f} − 1/{u} = {=1/f-1/u:4}."),
            w("v = {=u*f/(u-f):1} cm. (Gerçek görüntü, perde merceğin öbür tarafındadır.)", "v = {=u*f/(u-f):1} cm. (A real image; the screen is on the other side of the lens.)", "v = {=u*f/(u-f):1} cm. (Ein reelles Bild; der Schirm steht auf der anderen Seite der Linse.)"),
          ]),
        },
        { // k2 ters: u ve v ölçülmüş → odak uzaklığı
          vars: { s: S, u: "pick(s, 30, 60, 24, 40, 36)", v: "pick(s, 15, 20, 12, 24, 18)", f: "u * v / (u + v)", d1: "sqrt(u * v)", d2: "u - v", d3: "u * v / (u - v)", d4: "u + v" },
          where: [isInt("f", 1), ...dist(["f", "d1", "d2", "d3", "d4"], 1)],
          answer: "f", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => mercek(f, { u: v.u, v: v.v, ho: 6, hi: 6 * v.v / v.u, hoEt: "", uEt: "u = " + f.$("u") + " cm", vEt: "v = " + f.$("v") + " cm", pxCm: 4 }),
          text: X((w) => w("Bir öğrenci, ince kenarlı yakınsak bir mercekle bir mumun perdede net görüntüsünü elde ediyor. Mum mercekten {u} cm, perde mercekten {v} cm uzaktadır. Merceğin odak uzaklığı kaç cm'dir?",
            "A student obtains a sharp image of a candle on a screen with a thin converging lens. The candle is {u} cm from the lens and the screen is {v} cm from the lens. What is the focal length of the lens, in cm?",
            "Eine Schülerin erzeugt mit einer dünnen Sammellinse ein scharfes Bild einer Kerze auf einem Schirm. Die Kerze ist {u} cm von der Linse entfernt, der Schirm {v} cm. Wie groß ist die Brennweite der Linse, in cm?")),
          steps: X((w) => [
            w("Net görüntü perdede olduğundan görüntü gerçektir: u = {u} cm, v = {v} cm (ikisi de pozitif).", "The sharp image is on the screen, so it is real: u = {u} cm, v = {v} cm (both positive).", "Das scharfe Bild liegt auf dem Schirm, ist also reell: u = {u} cm, v = {v} cm (beide positiv)."),
            w("1/f = 1/u + 1/v = 1/{u} + 1/{v} = {=1/u+1/v:4} ⇒ f = {=u*v/(u+v):1} cm.", "1/f = 1/u + 1/v = 1/{u} + 1/{v} = {=1/u+1/v:4} ⇒ f = {=u*v/(u+v):1} cm.", "1/f = 1/u + 1/v = 1/{u} + 1/{v} = {=1/u+1/v:4} ⇒ f = {=u*v/(u+v):1} cm."),
          ]),
        },
        { // k3 büyütme: görüntü boyu
          vars: { s: S, f: "pick(s, 10, 12, 15, 20, 8)", u: "pick(s, 30, 20, 20, 60, 24)", ho: "pick(s, 4, 3, 2, 6, 5)", hi: "ho * f / (u - f)", d1: "ho * (u - f) / f", d2: "ho * f / (u + f)", d3: "ho * u * f / (u - f)", d4: "ho + hi" },
          where: [isInt("hi", 1), ...dist(["hi", "d1", "d2", "d3", "d4"], 1)],
          answer: "hi", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => mercek(f, { u: v.u, F: v.f, ho: v.ho, hoEt: "h₀ = " + f.$("ho") + " cm", uEt: "u = " + f.$("u") + " cm", odakEt: "f = " + f.$("f") + " cm" }),
          text: X((w) => w("Odak uzaklığı {f} cm olan ince kenarlı yakınsak bir merceğin {u} cm önüne, boyu {ho} cm olan bir mum dik olarak konuyor. Mumun perdede oluşan net görüntüsünün boyu kaç cm'dir?",
            "A candle {ho} cm tall is placed upright {u} cm in front of a thin converging lens of focal length {f} cm. How tall, in cm, is the sharp image of the candle formed on the screen?",
            "Eine {ho} cm hohe Kerze steht aufrecht {u} cm vor einer dünnen Sammellinse der Brennweite {f} cm. Wie hoch, in cm, ist das scharfe Bild der Kerze auf dem Schirm?")),
          steps: X((w) => [
            w("Önce görüntü uzaklığı: 1/v = 1/{f} − 1/{u} ⇒ v = {=u*f/(u-f):1} cm.", "First the image distance: 1/v = 1/{f} − 1/{u} ⇒ v = {=u*f/(u-f):1} cm.", "Zuerst die Bildweite: 1/v = 1/{f} − 1/{u} ⇒ v = {=u*f/(u-f):1} cm."),
            w("Büyütme m = v / u = {=f/(u-f):2}; görüntü boyu h = m · h₀ = {=f/(u-f):2} · {ho} = {=ho*f/(u-f):1} cm (ters görüntü).", "Magnification m = v / u = {=f/(u-f):2}; image height h = m · h₀ = {=f/(u-f):2} · {ho} = {=ho*f/(u-f):1} cm (inverted image).", "Vergrößerung m = v / u = {=f/(u-f):2}; Bildhöhe h = m · h₀ = {=f/(u-f):2} · {ho} = {=ho*f/(u-f):1} cm (umgekehrtes Bild)."),
          ]),
        },
        { // k4 ıraksak mercek: sanal görüntü uzaklığı
          vars: { s: S, fa: "pick(s, 10, 15, 12, 20, 30)", u: "pick(s, 15, 30, 24, 30, 60)", v: "u * fa / (u + fa)", d1: "u * fa / abs(u - fa)", d2: "u - fa", d3: "(u + fa) / 2", d4: "fa" },
          where: [isInt("v", 1), ...dist(["v", "d1", "d2", "d3", "d4"], 1)],
          answer: "v", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => f.mercekSekli({ f: -v.fa, u: v.u, nesne: FC(f, "mum", "candle", "Kerze"), bos: true, fEt: "f = −" + f.$("fa") + " cm", du: "u = " + f.$("u") + " cm" }),
          text: X((w) => w("Odak uzaklığının büyüklüğü {fa} cm olan ince kenarlı ıraksak bir merceğin {u} cm önüne bir mum konuyor. Mumun görüntüsü merceğe kaç cm uzaklıkta oluşur? (Görüntü sanaldır; uzaklığı pozitif değer olarak veriniz.)",
            "A candle is placed {u} cm in front of a thin diverging lens whose focal length has magnitude {fa} cm. At what distance from the lens, in cm, does the image form? (The image is virtual; give the distance as a positive value.)",
            "Eine Kerze steht {u} cm vor einer dünnen Zerstreuungslinse, deren Brennweite den Betrag {fa} cm hat. In welchem Abstand von der Linse, in cm, entsteht das Bild? (Das Bild ist virtuell; geben Sie den Abstand als positiven Wert an.)")),
          steps: X((w) => [
            w("Iraksak mercekte f = −{fa} cm alınır: 1/v = 1/f − 1/u = −1/{fa} − 1/{u} = −{=1/fa+1/u:4}.", "For a diverging lens f = −{fa} cm: 1/v = 1/f − 1/u = −1/{fa} − 1/{u} = −{=1/fa+1/u:4}.", "Bei einer Zerstreuungslinse ist f = −{fa} cm: 1/v = 1/f − 1/u = −1/{fa} − 1/{u} = −{=1/fa+1/u:4}."),
            w("v = −{=u*fa/(u+fa):1} cm: negatif işaret sanal görüntüyü gösterir; uzaklık {=u*fa/(u+fa):1} cm (cisimle aynı tarafta).", "v = −{=u*fa/(u+fa):1} cm: the minus sign means a virtual image; the distance is {=u*fa/(u+fa):1} cm (on the same side as the object).", "v = −{=u*fa/(u+fa):1} cm: das Minuszeichen bedeutet ein virtuelles Bild; der Abstand beträgt {=u*fa/(u+fa):1} cm (auf der Gegenstandsseite)."),
          ]),
        },
        { // k5 cisim–perde uzaklığı L, görüntü cisimle aynı boy → f = L / 4
          vars: { s: S, L: "pick(s, 40, 60, 80, 100, 48)", f: "L / 4", d1: "L / 2", d2: "L / 8", d3: "L / 3", d4: "L" },
          where: [isInt("f", 1), ...dist(["f", "d1", "d2", "d3", "d4"], 1)],
          answer: "f", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => mercek(f, { u: v.L / 2, v: v.L / 2, ho: 6, hi: 6, hoEt: "", tek: "L = " + f.$("L") + " cm", pxCm: 5 }),
          text: X((w) => w("Bir mum ile perde arasındaki uzaklık {L} cm'dir. Aralarına yerleştirilen ince kenarlı yakınsak bir mercek, perdede mumun kendisiyle aynı boyda net bir görüntüsünü oluşturuyor. Merceğin odak uzaklığı kaç cm'dir?",
            "The distance between a candle and a screen is {L} cm. A thin converging lens placed between them forms a sharp image of the candle on the screen, exactly as tall as the candle itself. What is the focal length of the lens, in cm?",
            "Der Abstand zwischen einer Kerze und einem Schirm beträgt {L} cm. Eine dazwischen aufgestellte dünne Sammellinse erzeugt auf dem Schirm ein scharfes Bild der Kerze, das genauso hoch ist wie die Kerze. Wie groß ist die Brennweite der Linse, in cm?")),
          steps: X((w) => [
            w("Görüntü ile cisim aynı boyda ise m = v / u = 1, yani u = v. u + v = {L} cm olduğundan u = v = {=L/2:1} cm.", "If the image is as tall as the object, m = v / u = 1, so u = v. Since u + v = {L} cm, u = v = {=L/2:1} cm.", "Ist das Bild so hoch wie der Gegenstand, gilt m = v / u = 1, also u = v. Wegen u + v = {L} cm ist u = v = {=L/2:1} cm."),
            w("1/f = 1/u + 1/v = 2/{=L/2:1} ⇒ f = {=L/4:1} cm (f = L/4).", "1/f = 1/u + 1/v = 2/{=L/2:1} ⇒ f = {=L/4:1} cm (f = L/4).", "1/f = 1/u + 1/v = 2/{=L/2:1} ⇒ f = {=L/4:1} cm (f = L/4)."),
          ]),
        },
      ],
    });
    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

  // ---------- ISKELET fiz10-optik-kirilma-indisi-kolay (aile-19, Muzaffer-A19): ışığın saydam ortamda sürati, dalga boyu, frekansı ve görünür derinlik (kolay) ----------
  { // blok kapsamı (aile-19, Muzaffer-A19)
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const dist = (exprs, k) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
    const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
    const S = { min: 1, max: 5 };
    QB.add({
      id: "fiz10-optik-kirilma-indisi-kolay", subject: "fizik", topic: "optik", grade: 10, level: 1,
      aile: "kirilma-indisi", unit: "× 10⁸ m/s", decimals: 2,
      scenarios: [
        { // k1 cam levha: ışığın camdaki sürati
          vars: { s: S, n: "pick(s, 1.5, 2, 2.4, 1.2, 1.25)", v: "3 / n", d1: "3 * n", d2: "3 + n", d3: "3 / (n * n)", d4: "n" },
          where: [isInt("v", 2), ...dist(["v", "d1", "d2", "d3", "d4"], 2)],
          answer: "v", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 150);
            s.add(f.rect(120, 36, 90, 76, "liq2"), f.polyline([[120, 36], [210, 36], [210, 112], [120, 112]], "ln"), f.line(120, 36, 120, 112, "ln"), f.arrow(14, 74, 118, 74, "ln"), f.arrow(122, 74, 208, 74, "ln"), f.arrow(212, 74, 306, 74, "ln"),
              f.text(66, 58, "c = 3 · 10⁸ m/s", { size: 11 }), f.text(165, 58, "v = ?", { cls: "b", size: 12 }), f.text(165, 96, "n = " + f.$("n"), { size: 12 }), f.text(165, 26, FC(f, "cam levha", "glass slab", "Glasplatte"), { cls: "mut", size: 11 }), f.text(258, 58, "c", { size: 12 }));
            return s;
          },
          text: X((w) => w("Işığın boşluktaki sürati c = 3·10⁸ m/s'dir. Kırılma indisi {n} olan saydam bir cam levha içinde ışığın sürati kaç × 10⁸ m/s olur?",
            "The speed of light in vacuum is c = 3·10⁸ m/s. What is the speed of light, in × 10⁸ m/s, inside a transparent glass slab of refractive index {n}?",
            "Die Lichtgeschwindigkeit im Vakuum beträgt c = 3·10⁸ m/s. Wie groß ist die Lichtgeschwindigkeit in einer durchsichtigen Glasplatte mit der Brechzahl {n}, in × 10⁸ m/s?")),
          steps: X((w) => [
            w("Kırılma indisi n = c / v olduğundan ortamdaki sürat v = c / n.", "The refractive index is n = c / v, so the speed in the medium is v = c / n.", "Die Brechzahl ist n = c / v, also ist die Geschwindigkeit im Medium v = c / n."),
            w("v = 3·10⁸ / {n} = {=3/n:2}·10⁸ m/s.", "v = 3·10⁸ / {n} = {=3/n:2}·10⁸ m/s.", "v = 3·10⁸ / {n} = {=3/n:2}·10⁸ m/s."),
          ]),
        },
        { // k2 ters: sürat ölçülmüş → kırılma indisi (sıvı dolu tüp)
          vars: { s: S, v: "pick(s, 2, 1.5, 2.5, 1.25, 2.4)", n: "3 / v", d1: "v / 3", d2: "3 + v", d3: "3 * v", d4: "v" },
          unit: "", decimals: 2,
          where: [isInt("n", 2), ...dist(["n", "d1", "d2", "d3", "d4"], 2)],
          answer: "n", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 150);
            s.add(f.rect(104, 52, 120, 46, "liq"), f.polyline([[104, 46], [224, 46]], "ln thick"), f.polyline([[104, 104], [224, 104]], "ln thick"), f.rect(16, 64, 34, 22, "obj", 3), f.text(33, 100, FC(f, "lazer", "laser", "Laser"), { cls: "mut", size: 11 }),
              f.arrow(50, 75, 104, 75, "ln"), f.arrow(104, 75, 224, 75, "ln"), f.arrow(224, 75, 300, 75, "ln"), f.text(77, 60, "c", { size: 12 }), f.text(164, 36, "v = " + f.$("v") + " · 10⁸ m/s", { size: 11 }), f.text(164, 122, FC(f, "saydam sıvı, n = ?", "transparent liquid, n = ?", "durchsichtige Flüssigkeit, n = ?"), { cls: "b", size: 11 }));
            return s;
          },
          text: X((w) => w("Işığın boşluktaki sürati c = 3·10⁸ m/s'dir. Bir laboratuvarda lazer ışığının saydam bir sıvı içindeki sürati {v}·10⁸ m/s olarak ölçülüyor. Sıvının kırılma indisi kaçtır?",
            "The speed of light in vacuum is c = 3·10⁸ m/s. In a laboratory the speed of laser light in a transparent liquid is measured as {v}·10⁸ m/s. What is the refractive index of the liquid?",
            "Die Lichtgeschwindigkeit im Vakuum beträgt c = 3·10⁸ m/s. In einem Labor wird die Geschwindigkeit von Laserlicht in einer durchsichtigen Flüssigkeit zu {v}·10⁸ m/s gemessen. Wie groß ist die Brechzahl der Flüssigkeit?")),
          steps: X((w) => [
            w("Kırılma indisi, boşluktaki sürat ile ortamdaki sürat oranıdır: n = c / v.", "The refractive index is the ratio of the speed in vacuum to the speed in the medium: n = c / v.", "Die Brechzahl ist das Verhältnis der Geschwindigkeit im Vakuum zu der im Medium: n = c / v."),
            w("n = 3·10⁸ / ({v}·10⁸) = {=3/v:2}.", "n = 3·10⁸ / ({v}·10⁸) = {=3/v:2}.", "n = 3·10⁸ / ({v}·10⁸) = {=3/v:2}."),
          ]),
        },
        { // k3 dalga boyu ortamda kısalır
          vars: { s: S, l0: "pick(s, 600, 540, 480, 700, 630)", n: "pick(s, 1.5, 1.5, 1.2, 1.4, 1.5)", l: "l0 / n", d1: "l0 * n", d2: "l0", d3: "l0 / (n * n)", d4: "l0 * (1 - 1 / n)" },
          unit: "nm", decimals: 0,
          where: [isInt("l"), ...dist(["l", "d1", "d2", "d3", "d4"], 0)],
          answer: "l", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 150), L0 = 36;
            s.add(f.rect(160, 34, 140, 80, "liq2"), f.polyline([[160, 34], [300, 34], [300, 114], [160, 114]], "ln"), f.line(160, 34, 160, 114, "ln"), f.wave(16, 74, L0, 16, 144), f.wave(160, 74, L0 / v.n, 16, 140),
              f.text(88, 126, FC(f, "boşluk: λ₀ = ", "vacuum: λ₀ = ", "Vakuum: λ₀ = ") + f.$("l0") + " nm", { size: 11 }), f.text(230, 126, FC(f, "cam, n = ", "glass, n = ", "Glas, n = ") + f.$("n"), { size: 11 }), f.text(230, 22, "λ = ?", { cls: "b", size: 12 }));
            return s;
          },
          text: X((w) => w("Boşlukta dalga boyu {l0} nm olan tek renkli bir ışık, kırılma indisi {n} olan bir cam içine giriyor. Işığın camdaki dalga boyu kaç nm olur?",
            "Monochromatic light with a wavelength of {l0} nm in vacuum enters a glass of refractive index {n}. What is the wavelength of the light in the glass, in nm?",
            "Einfarbiges Licht mit einer Wellenlänge von {l0} nm im Vakuum tritt in ein Glas der Brechzahl {n} ein. Wie groß ist die Wellenlänge des Lichts im Glas, in nm?")),
          steps: X((w) => [
            w("Işık ortam değiştirirken frekansı değişmez; sürat v = c / n azalır, dolayısıyla dalga boyu da aynı oranda kısalır.", "The frequency does not change when light enters another medium; the speed v = c / n decreases, so the wavelength shortens by the same factor.", "Beim Medienwechsel bleibt die Frequenz gleich; die Geschwindigkeit v = c / n nimmt ab, also verkürzt sich die Wellenlänge im gleichen Verhältnis."),
            w("λ = λ₀ / n = {l0} / {n} = {=l0/n:0} nm.", "λ = λ₀ / n = {l0} / {n} = {=l0/n:0} nm.", "λ = λ₀ / n = {l0} / {n} = {=l0/n:0} nm."),
          ]),
        },
        { // k4 frekans ortam değişince sabit
          vars: { s: S, l0: "pick(s, 600, 500, 400, 750, 480)", n: "pick(s, 1.5, 1.6, 1.4, 2, 1.5)", fr: "3000 / l0", d1: "3000 / l0 * n", d2: "3000 / l0 / n", d3: "3000 / l0 * n * n", d4: "3000 / l0 / (n * n)" },
          unit: "× 10¹⁴ Hz", decimals: 2,
          where: [isInt("fr", 2), ...dist(["fr", "d1", "d2", "d3", "d4"], 2)],
          answer: "fr", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const O = [160, 80], th1 = Math.PI / 4, th2 = Math.asin(Math.sin(th1) / v.n), L = 66;
            const s = f.svg(320, 160);
            s.add(f.rect(20, O[1], 280, 70, "liq2"), f.line(20, O[1], 300, O[1], "ln"), f.line(O[0], 16, O[0], 150, "dash"), f.arrow(O[0] - L * Math.sin(th1), O[1] - L * Math.cos(th1), O[0] - 1, O[1] - 1, "ln"), f.arrow(O[0], O[1], O[0] + L * Math.sin(th2), O[1] + L * Math.cos(th2), "ln"),
              f.text(20, 18, "λ₀ = " + f.$("l0") + " nm", { a: "start", size: 11 }), f.text(20, 34, FC(f, "boşlukta", "in vacuum", "im Vakuum"), { a: "start", size: 11, cls: "mut" }), f.text(296, 128, FC(f, "cam, n = ", "glass, n = ", "Glas, n = ") + f.$("n"), { a: "end", size: 11 }), f.text(296, 106, "f = ?", { a: "end", cls: "b", size: 12 }));
            return s;
          },
          text: X((w) => w("Boşlukta dalga boyu {l0} nm olan tek renkli bir ışık demeti, kırılma indisi {n} olan bir cama giriyor. Işığın camdaki frekansı kaç × 10¹⁴ Hz'dir? (c = 3·10⁸ m/s)",
            "A beam of monochromatic light with a wavelength of {l0} nm in vacuum enters glass of refractive index {n}. What is the frequency of the light in the glass, in × 10¹⁴ Hz? (c = 3·10⁸ m/s)",
            "Ein einfarbiger Lichtstrahl mit einer Wellenlänge von {l0} nm im Vakuum tritt in Glas der Brechzahl {n} ein. Wie groß ist die Frequenz des Lichts im Glas, in × 10¹⁴ Hz? (c = 3·10⁸ m/s)")),
          steps: X((w) => [
            w("Frekans kaynağa bağlıdır, ortam değişince değişmez; boşluktaki değeri camdaki değerine eşittir: f = c / λ₀.", "The frequency is set by the source and does not change in another medium; its value in vacuum equals its value in glass: f = c / λ₀.", "Die Frequenz wird von der Quelle bestimmt und ändert sich im anderen Medium nicht; ihr Wert im Vakuum ist gleich dem im Glas: f = c / λ₀."),
            w("f = 3·10⁸ / ({l0}·10⁻⁹) = {=3000/l0:2}·10¹⁴ Hz (n değeri sonucu etkilemez).", "f = 3·10⁸ / ({l0}·10⁻⁹) = {=3000/l0:2}·10¹⁴ Hz (the value of n does not affect the result).", "f = 3·10⁸ / ({l0}·10⁻⁹) = {=3000/l0:2}·10¹⁴ Hz (der Wert von n beeinflusst das Ergebnis nicht)."),
          ]),
        },
        { // k5 havuzun görünür derinliği (n = 4/3)
          vars: { s: S, h: "pick(s, 1.2, 2.4, 3.6, 1.6, 2)", g: "h * 3 / 4", d1: "h * 4 / 3", d2: "h / 2", d3: "h * 9 / 16", d4: "h / 4" },
          unit: "m", decimals: 1,
          where: [isInt("g", 1), ...dist(["g", "d1", "d2", "d3", "d4"], 1)],
          answer: "g", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 160), y0 = 40, hp = v.h * 26;
            s.add(f.rect(104, y0, 190, hp, "liq"), f.polyline([[104, y0 - 14], [104, y0 + hp], [294, y0 + hp], [294, y0 - 14]], "ln"), f.line(104, y0, 294, y0, "ln"), f.circle(250, y0 + hp - 5, 5, "obj"), f.dimV(86, y0, y0 + hp, "h = " + f.$("h") + " m", true, true),
              f.kisi(150, y0 - 1, 34, 1), f.text(268, y0 + hp - 18, FC(f, "para", "coin", "Münze"), { cls: "mut", size: 11 }), f.text(190, y0 + hp / 2, FC(f, "su, n = 4/3", "water, n = 4/3", "Wasser, n = 4/3"), { halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Gerçek derinliği {h} m olan durgun bir havuzun tabanına bir para bırakılmıştır. Havuzun kenarında duran bir gözlemci parayı çok küçük açıyla, neredeyse dik doğrultuda görüyor. Suyun kırılma indisi 4/3, havanınki 1'dir. Gözlemci parayı yüzeyden kaç m derinlikte görür?",
            "A coin lies on the bottom of a still pool whose real depth is {h} m. An observer at the edge of the pool looks at the coin at a very small angle, almost vertically. The refractive index of water is 4/3 and that of air is 1. At what depth below the surface, in m, does the observer see the coin?",
            "Auf dem Boden eines ruhigen Beckens mit der wirklichen Tiefe {h} m liegt eine Münze. Ein Beobachter am Beckenrand betrachtet die Münze unter sehr kleinem Winkel, fast senkrecht. Die Brechzahl von Wasser ist 4/3, die von Luft 1. In welcher Tiefe unter der Oberfläche, in m, sieht der Beobachter die Münze?")),
          steps: X((w) => [
            w("Neredeyse dik bakışta görünür derinlik h' = h · n_üst / n_alt = h · 1 / (4/3) = h · 3/4.", "For an almost vertical view the apparent depth is h' = h · n_upper / n_lower = h · 1 / (4/3) = h · 3/4.", "Bei fast senkrechtem Blick ist die scheinbare Tiefe h' = h · n_oben / n_unten = h · 1 / (4/3) = h · 3/4."),
            w("h' = {h} · 3/4 = {=h*3/4:1} m (para olduğundan daha yakında görünür).", "h' = {h} · 3/4 = {=h*3/4:1} m (the coin looks closer than it really is).", "h' = {h} · 3/4 = {=h*3/4:1} m (die Münze erscheint näher, als sie ist)."),
          ]),
        },
      ],
    });
    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }
})();
