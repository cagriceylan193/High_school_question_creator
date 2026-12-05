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
  });

  // ---------- 2) İki düzlem ayna arasında ışın yolu (şekilli) ----------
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
    figure: (v, f) => {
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
        if (room - rl >= 20) return arc + f.text(ox + rl * Math.cos(a / 2), oy - rl * Math.sin(a / 2) + 4, f.$("al") + "°");
        return arc + f.text(ox + 4, oy + 30, "α = " + f.$("al") + "°", { a: "start" });
      };
      const s = f.svg(W, H + 16);
      s.add(
        ln([0, 0], M1e, "mirror"), ln([0, 0], M2e, "mirror"),
        arr(S, P1), arr(P1, P2), arr(P2, E),
        f.dot(X([0, 0]), Y([0, 0]), 3),
        f.text(X([0, 0]) - 6, Y([0, 0]) + 14, "O", { cls: "b" }),
        f.text(X(M1e) - 4, Y(M1e) + 16, "M_1", { a: "end" }),
        f.text(X(M2e) + (Math.cos(a) >= 0 ? 8 : -8), Y(M2e), "M_2", { a: Math.cos(a) >= 0 ? "start" : "end" }),
        alphaMark(),
        f.text(X(P1) + 30 * Math.cos(t / 2), Y(P1) - 30 * Math.sin(t / 2) + 4, f.$("th") + "°", { a: "start" }),
      );
      return s;
    },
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
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["if(s1, u > f, u < f)", "if(s2, u < 2 * f, u > 2 * f)", "s3"]],
    },
    text: T(
      "Odak uzaklığı {f} cm olan ince kenarlı (yakınsak) bir merceğin asal ekseni üzerine, mercekten {u} cm uzağa, asal eksene dik duran küçük bir cisim konuyor. Buna göre,",
      "A small object standing perpendicular to the principal axis is placed on the principal axis of a thin converging lens of focal length {f} cm, {u} cm from the lens.",
      "Ein kleiner Gegenstand wird senkrecht zur optischen Achse auf die optische Achse einer dünnen Sammellinse mit der Brennweite {f} cm gestellt, {u} cm von der Linse entfernt.",
    ),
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
  });

  // ---------- 5) Yazılı: çukur makyaj aynası (MEB yazılı biçimi, kısmi puanlı, FİZ.11.3.4) ----------
  // Odak içinde (u < f): sanal, düz, büyük görüntü. 1/f = 1/u + 1/v → |v| = u·f / (f − u), büyütme = f / (f − u).
  QB.add({
    id: "yazili-optik-makyaj-aynasi",
    subject: "fizik", topic: "optik", grade: 10, level: 3,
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
})();
