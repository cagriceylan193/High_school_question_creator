// FİZİK · Optik — 3. tur kalıplar (Maarif 2026, 11. sınıf Optik: FİZ.11.3.1 aydınlanma, FİZ.11.3.3–11.3.4
//   küresel aynalar, FİZ.11.3.5 ışığın saydam ortamlardaki davranışı; eski programda 10. sınıf → TYT).
//   Paralel katmanlarda ışın yolundan kırıcılık indisi sıralaması (şekilli), çukur/tümsek aynada iki cismin
//   görüntü özellikleri (yargı, şekilli), masa lambası taşınınca iki noktanın aydınlanması ve ışık akısı
//   (artar/azalır/değişmez, şekilli), düzlem ayna + çukur ayna sisteminde görüntünün yeri (şekilli).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar
// (Snell yasası, ışın izleme, vektörel aydınlanma). Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "optik", grade: 10, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const RAD = Math.PI / 180;

  // ---------- 1) Paralel katmanlarda ışın yolu → kırıcılık indisi sıralaması ----------
  // n · sin θ sabit: normalle küçük açı yapılan katmanın indisi büyüktür.
  // Yanılgılar: "ışın normalden çok uzaklaştığı ortam daha yoğundur" (açıya göre sıralama) ve "kalın katman daha kırıcıdır".
  const ANG = [20, 25, 30, 35, 40, 45, 50, 55, 60];
  const TH = [2, 3, 4, 5, 6];
  add({
    id: "fiz11-optik-katman-isin-indis-siralama", level: 2,
    outcome: "FİZ.11.3.5", beceri: ["FBAB7"],
    vars: {
      aK: { values: ANG }, aL: { values: ANG }, aM: { values: ANG },
      tK: { values: TH }, tL: { values: TH }, tM: { values: TH },
    },
    where: ["aK != aL or aL != aM", "tK != tL or tL != tM"],
    items: { K: "1 / sin(aK)", L: "1 / sin(aL)", M: "1 / sin(aM)" },
    lures: [{ K: "aK", L: "aL", M: "aM" }, { K: "tK", L: "tL", M: "tM" }],
    symbol: "n",
    text: T(
      "Yüzeyleri birbirine paralel K, L ve M saydam katmanları üst üste konarak bir blok oluşturuluyor. Tek renkli bir ışık ışınının blok içinde izlediği yol ve ışının her katmanda normalle yaptığı açı şekilde gösterilmiştir; katmanların kalınlıkları da şekilde verilmiştir. Buna göre katmanların kırıcılık indisleri n<sub>K</sub>, n<sub>L</sub> ve n<sub>M</sub> arasındaki ilişki nedir?",
      "Transparent layers K, L and M with parallel faces are stacked to form a block. The figure shows the path of a monochromatic light ray through the block and the angle the ray makes with the normal in each layer; the thicknesses of the layers are also given. How are the refractive indices n<sub>K</sub>, n<sub>L</sub> and n<sub>M</sub> of the layers related?",
      "Die durchsichtigen Schichten K, L und M mit parallelen Grenzflächen sind zu einem Block gestapelt. Die Abbildung zeigt den Weg eines einfarbigen Lichtstrahls durch den Block und den Winkel zum Lot in jeder Schicht; auch die Schichtdicken sind angegeben. Wie verhalten sich die Brechzahlen n<sub>K</sub>, n<sub>L</sub> und n<sub>M</sub> der Schichten?",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 220);
      const L = [["K", v.aK, v.tK], ["L", v.aL, v.tL], ["M", v.aM, v.tM]];
      const H = v.tK + v.tL + v.tM, X = L.reduce((a, [, ang, t]) => a + t * Math.tan(ang * RAD), 0);
      const k = Math.min(190 / H, 210 / X), x0 = 100, y0 = 14;
      const cls = ["liq", "liq2", "liq3"];
      let y = y0, x = x0;
      L.forEach(([n, , t], i) => {
        s.add(f.rect(10, y, 322, t * k, cls[i]), f.text(18, y + (t * k) / 2 - (t * k > 30 ? 7 : 0), n, { cls: "b", a: "start" }),
          f.text(t * k > 30 ? 18 : 36, y + (t * k) / 2 + (t * k > 30 ? 8 : 0), f.n(t) + " cm", { cls: "mut", a: "start", size: 11 }));
        if (i > 0) s.add(f.line(10, y, 332, y, "thin"));
        y += t * k;
      });
      s.add(f.line(10, y0, 332, y0, "thin"), f.line(10, y0 + H * k, 332, y0 + H * k, "thin"));
      y = y0;
      L.forEach(([, ang, t]) => {
        const dy = t * k, dx = dy * Math.tan(ang * RAD), b = (ang / 2) * RAD, rr = Math.min(26, dy * 0.75);
        s.add(
          f.dashed(x, y, x, y + Math.min(dy, 40)),
          f.arrow(x, y, x + dx, y + dy, "acc", 8),
          f.text(x + rr * Math.sin(b) + 4, y + rr * Math.cos(b) + 2, ang + "°", { a: "start", size: 11, halo: !!f.dimHalo }),
        );
        x += dx; y += dy;
      });
      return s;
    },
  });

  // ---------- 2) Çukur/tümsek aynada iki cismin görüntü özellikleri (yargı) ----------
  // mt = 1 çukur, 2 tümsek. Konumlar odak uzaklığının katları (F'de ve M'de cisim yok).
  const RR = [0.5, 0.75, 1.5, 2.5, 3];
  const objStmt = (X, a, s) => T(
    `{if:${a} == 1|${X} cisminin görüntüsü {if:${s}|gerçek ve terstir|sanal ve düzdür}.|}{if:${a} == 2|${X} cisminin görüntüsü cismin kendisinden {if:${s}|büyüktür|küçüktür}.|}{if:${a} == 3|${X} cisminin görüntüsü aynadan {if:${s}|{=abs(q${X}):1}|{d${X}}} cm uzakta oluşur.|}`,
    `{if:${a} == 1|The image of ${X} is {if:${s}|real and inverted|virtual and upright}.|}{if:${a} == 2|The image of ${X} is {if:${s}|larger|smaller} than ${X} itself.|}{if:${a} == 3|The image of ${X} forms {if:${s}|{=abs(q${X}):1}|{d${X}}} cm from the mirror.|}`,
    `{if:${a} == 1|Das Bild von ${X} ist {if:${s}|reell und umgekehrt|virtuell und aufrecht}.|}{if:${a} == 2|Das Bild von ${X} ist {if:${s}|größer|kleiner} als ${X} selbst.|}{if:${a} == 3|Das Bild von ${X} entsteht {if:${s}|{=abs(q${X}):1}|{d${X}}} cm vom Spiegel entfernt.|}`,
  );
  const objTruth = (X, a, s) => `if(${a} == 1, if(${s}, q${X} > 0, q${X} < 0), if(${a} == 2, if(${s}, m${X} > 1, m${X} < 1), ${s}))`;
  add({
    id: "fiz11-optik-kuresel-ayna-iki-cisim-yargi", level: 2,
    outcome: "FİZ.11.3.3", beceri: ["KB2.7"],
    vars: {
      mt: { values: [1, 1, 2] },
      f: { values: [12, 16, 20, 24, 28, 32, 40] },
      rK: { values: RR }, rL: { values: RR },
      dK: "f * rK", dL: "f * rL",
      F: "if(mt == 1, f, -f)",
      qK: "dK * F / (dK - F)", qL: "dL * F / (dL - F)",
      mK: "abs(qK) / dK", mL: "abs(qL) / dL",
      a1: { min: 1, max: 3 }, s1: { values: [0, 1] },
      a2: { min: 1, max: 3 }, s2: { values: [0, 1] },
      b3: { values: [1, 2] }, s3: { values: [0, 1] },
    },
    where: [
      "rK < rL",
      "if(b3 == 1, round(10 * abs(qK)) != round(10 * abs(qL)), round(1000 * mK) != round(1000 * mL))",
      "a1 != a2 or s1 != s2",
    ],
    statements: [
      { text: objStmt("K", "a1", "s1"), truth: objTruth("K", "a1", "s1") },
      { text: objStmt("L", "a2", "s2"), truth: objTruth("L", "a2", "s2") },
      {
        text: T(
          "L cisminin görüntüsünün {if:b3 == 1|aynaya uzaklığı|boyu} K cismininkinden {if:s3|büyüktür|küçüktür}.",
          "The {if:b3 == 1|distance of the image of L from the mirror|height of the image of L} is {if:s3|greater|smaller} than that of K.",
          "{if:b3 == 1|Der Abstand des Bildes von L zum Spiegel|Die Größe des Bildes von L} ist {if:s3|größer|kleiner} als bei K.",
        ),
        truth: "if(b3 == 1, if(s3, abs(qL) > abs(qK), abs(qL) < abs(qK)), if(s3, mL > mK, mL < mK))",
      },
    ],
    text: T(
      "Odak uzaklığı {f} cm olan {if:mt == 1|çukur|tümsek} bir aynanın önüne, asal eksene dik ve boyları eşit K ve L cisimleri ayrı ayrı konuyor. K cismi aynadan {dK} cm, L cismi {dL} cm uzaktadır. Buna göre,",
      "Objects K and L of equal height are placed one at a time in front of a {if:mt == 1|concave|convex} mirror with a focal length of {f} cm, perpendicular to the principal axis. K is {dK} cm and L is {dL} cm from the mirror. Accordingly,",
      "Vor einen {if:mt == 1|Hohlspiegel|Wölbspiegel} mit der Brennweite {f} cm werden nacheinander die gleich hohen Gegenstände K und L senkrecht zur optischen Achse gestellt. K ist {dK} cm, L ist {dL} cm vom Spiegel entfernt. Demnach gilt:",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 170);
      const xm = 300, ya = 95, k = 270 / (Math.max(v.rL, 2) * v.f + 4), X = (d) => xm - d * k;
      const bend = v.mt === 1 ? -10 : 10;
      s.add(
        f.line(10, ya, 334, ya, "thin"),
        f.path(`M${xm + bend},${ya - 62} Q${xm - bend},${ya} ${xm + bend},${ya + 62}`, "ln thick"),
      );
      const marks = v.mt === 1 ? [["F", v.f], ["M", 2 * v.f]] : [];
      for (const [n, d] of marks) if (X(d) > 12) s.add(f.line(X(d), ya - 4, X(d), ya + 4), f.text(X(d), ya + 14, n, { cls: "mut" }));
      for (const [n, d] of [["K", v.dK], ["L", v.dL]]) s.add(f.arrow(X(d), ya, X(d), ya - 32, "acc", 7), f.text(X(d), ya - 42, n, { cls: "b" }));
      s.add(f.text(14, 18, "f = " + f.n(v.f) + " cm" + (v.mt === 2 ? f.t({ tr: " (F ve M aynanın arkasında)", en: " (F and M behind the mirror)", de: " (F und M hinter dem Spiegel)" }) : ""), { a: "start", cls: "mut" }));
      return s;
    },
  });

  // ---------- 3) Masa lambası taşınınca aydınlanma ve ışık akısı (artar/azalır/değişmez) ----------
  // sc: 1 lamba yukarı, 2 lamba aşağı, 3 lamba P ile R'nin ortasının üstüne kaydırılıyor, 4 daha güçlü lamba.
  // Aydınlanma E = I · cos θ / r² = I · h / r³; toplam ışık akısı Φ = 4π · I.
  const ER = (I, h, dx) => `${I} * ${h} / pow(${h} * ${h} + ${dx} * ${dx}, 1.5)`;
  add({
    id: "fiz11-optik-lamba-tasima-aydinlanma-degisim", level: 3,
    outcome: "FİZ.11.3.1", beceri: ["FBAB8"],
    vars: {
      sc: { min: 1, max: 4 },
      I: { values: [80, 100, 120, 150, 200, 240, 300] },
      h: { values: [1, 1.5, 2, 2.5, 3] },
      x: { values: [1, 1.5, 2, 3, 4] },
      dh: { values: [0.5, 1, 1.5] },
      I2: "I + 60",
      h2: "pick(sc, h + dh, h - dh, h, h)",
      xP: "if(sc == 3, x / 2, 0)", xR: "if(sc == 3, x / 2, x)",
      J: "if(sc == 4, I2, I)",
      EP1: ER("I", "h", "0"), ER1: ER("I", "h", "x"),
      EP2: ER("J", "h2", "xP"), ER2: ER("J", "h2", "xR"),
    },
    where: ["h2 >= 0.5", "abs(ER2 - ER1) > 0.04 * ER1"],
    changes: [
      { label: T("P'deki aydınlanma", "Illuminance at P", "Beleuchtungsstärke in P"), before: "EP1", after: "EP2" },
      { label: T("R'deki aydınlanma", "Illuminance at R", "Beleuchtungsstärke in R"), before: "ER1", after: "ER2" },
      { label: T("Lambanın toplam ışık akısı", "Total luminous flux of the lamp", "Gesamter Lichtstrom der Lampe"), before: "4 * pi * I", after: "4 * pi * J" },
    ],
    text: T(
      "Işık şiddeti {I} cd olan noktasal bir lamba, yatay bir masanın P noktasının {h} m üstünde asılıdır. Masanın R noktası P'den {x} m uzaktadır. {if:sc == 1|Lamba düşey doğrultuda {dh} m yukarı kaldırılıyor.|}{if:sc == 2|Lamba düşey doğrultuda {dh} m aşağı indiriliyor.|}{if:sc == 3|Lamba, yüksekliği değişmeden yatay olarak kaydırılıp P ile R'nin tam ortasının üstüne getiriliyor.|}{if:sc == 4|Lamba aynı yerde kalarak ışık şiddeti {I2} cd olan noktasal bir lambayla değiştiriliyor.|} Bu değişiklik sonucunda P ve R noktalarındaki aydınlanma ile lambanın yaydığı toplam ışık akısı nasıl değişir?",
      "A point lamp with a luminous intensity of {I} cd hangs {h} m above point P of a horizontal table. Point R of the table is {x} m from P. {if:sc == 1|The lamp is raised vertically by {dh} m.|}{if:sc == 2|The lamp is lowered vertically by {dh} m.|}{if:sc == 3|Keeping its height, the lamp is moved horizontally until it is exactly above the midpoint of P and R.|}{if:sc == 4|The lamp stays in place but is replaced by a point lamp with a luminous intensity of {I2} cd.|} As a result, how do the illuminances at P and R and the total luminous flux emitted by the lamp change?",
      "Eine punktförmige Lampe der Lichtstärke {I} cd hängt {h} m über dem Punkt P eines waagerechten Tisches. Der Punkt R des Tisches ist {x} m von P entfernt. {if:sc == 1|Die Lampe wird senkrecht um {dh} m angehoben.|}{if:sc == 2|Die Lampe wird senkrecht um {dh} m abgesenkt.|}{if:sc == 3|Die Lampe wird bei gleicher Höhe waagerecht verschoben, bis sie genau über der Mitte zwischen P und R hängt.|}{if:sc == 4|Die Lampe bleibt an ihrem Platz, wird aber durch eine punktförmige Lampe der Lichtstärke {I2} cd ersetzt.|} Wie ändern sich dadurch die Beleuchtungsstärken in P und R und der gesamte Lichtstrom der Lampe?",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 170);
      const tb = 140, k = Math.min(100 / (v.h + 0.3), 220 / v.x), xp = 60, xr = xp + v.x * k, yl = tb - v.h * k;
      s.add(
        f.rect(20, tb, 290, 8, "obj"),
        f.line(xp, 8, xp, yl - 8, "thin"), f.circle(xp, yl, 7, "lamp"),
        f.dashed(xp, yl + 7, xp, tb), f.dashed(xp, yl, xr, tb),
        f.dot(xp, tb, 3), f.dot(xr, tb, 3), f.text(xp, tb + 20, "P"), f.text(xr, tb + 20, "R"),
        f.dimV(xp - 22, yl, tb, f.n(v.h) + " m", true),
        f.text((xp + xr) / 2, tb - 10, f.n(v.x) + " m", { cls: "mut" }),
        f.text(xp + 14, yl - 8, f.n(v.I) + " cd", { a: "start", cls: "mut" }),
      );
      return s;
    },
  });

  // ---------- 4) Düzlem ayna + çukur ayna: önce düzlem aynadan yansıyan ışığın görüntüsü ----------
  add({
    id: "fiz11-optik-duzlem-cukur-ayna-goruntu-yeri", level: 3,
    outcome: "FİZ.11.3.4", beceri: ["FBAB7"],
    vars: {
      f: { values: [10, 12, 15, 20, 24, 30] },
      D: { min: 30, max: 90, step: 5 },
      d: { min: 5, max: "D - 5", step: 5 },
      u: "2 * D - d",
      q: "u * f / (u - f)",
      d1: "abs(d * f / (d - f))",              // düzlem ayna yok sayıldı: lambanın doğrudan görüntüsü
      d2: "(D + d) * f / (D + d - f)",          // düzlem aynadaki görüntünün uzaklığı yanlış (D + d) alındı
      d3: "D - q",                              // uzaklık düzlem aynadan ölçüldü
      d4: "u * f / (u + f)",                    // ayna denkleminde işaret hatası
    },
    where: ["u > f", "(u * f) % (u - f) == 0", "q < D", "d != f", "D > f + 5", ...distinct(["q", "d1", "d2", "d3", "d4"], 0)],
    answer: "q", decimals: 0, unit: "cm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Odak uzaklığı {f} cm olan bir çukur aynanın karşısına, asal eksene dik olacak biçimde bir düzlem ayna konuyor; iki ayna arasındaki uzaklık {D} cm'dir. Asal eksen üzerinde, çukur aynadan {d} cm uzağa noktasal bir lamba yerleştiriliyor. Lambadan çıkıp önce düzlem aynadan, sonra çukur aynadan yansıyan ışınlar bir görüntü oluşturuyor. Bu görüntü çukur aynadan kaç cm uzaktadır?",
      "A plane mirror is placed facing a concave mirror of focal length {f} cm, perpendicular to the principal axis; the distance between the two mirrors is {D} cm. A point lamp is placed on the principal axis {d} cm from the concave mirror. Rays leaving the lamp that reflect first from the plane mirror and then from the concave mirror form an image. How far from the concave mirror is this image, in cm?",
      "Einem Hohlspiegel mit der Brennweite {f} cm wird ein ebener Spiegel senkrecht zur optischen Achse gegenübergestellt; die beiden Spiegel sind {D} cm voneinander entfernt. Auf der optischen Achse wird {d} cm vor dem Hohlspiegel eine punktförmige Lampe aufgestellt. Strahlen, die von der Lampe zuerst am ebenen Spiegel und dann am Hohlspiegel reflektiert werden, erzeugen ein Bild. Wie weit ist dieses Bild in cm vom Hohlspiegel entfernt?",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 180);
      const x0 = 34, ya = 88, k = 280 / v.D, xp = x0 + v.D * k;
      s.add(
        f.line(10, ya, 336, ya, "thin"),
        f.path(`M${x0 + 10},${ya - 58} Q${x0 - 10},${ya} ${x0 + 10},${ya + 58}`, "ln thick"),
        f.line(xp, ya - 58, xp, ya + 58, "mirror"),
      );
      for (let y = ya - 54; y <= ya + 54; y += 12) s.add(f.line(xp + 2, y, xp + 9, y - 6, "thin"));
      if (v.f < v.D) s.add(f.line(x0 + v.f * k, ya - 4, x0 + v.f * k, ya + 4), f.text(x0 + v.f * k, ya + 14, "F", { cls: "mut" }));
      s.add(
        f.circle(x0 + v.d * k, ya, 6, "lamp"),
        f.dimH(x0, x0 + v.d * k, ya - 68, f.n(v.d) + " cm"),
        f.dimH(x0, xp, ya + 68, f.n(v.D) + " cm", true),
      );
      return s;
    },
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz11-optik-katman-isin-indis-siralama": {
      tr: [
        "Snell yasası: n<sub>1</sub> · sin θ<sub>1</sub> = n<sub>2</sub> · sin θ<sub>2</sub>. Katmanlar paralel olduğundan ışının bir katmandaki kırılma açısı bir sonraki katmanın gelme açısıdır; n · sin θ tüm katmanlarda aynı kalır.",
        "Bu yüzden n, sin θ ile ters orantılıdır: ışının normalle en küçük açı yaptığı katmanın kırıcılık indisi en büyüktür; eşit açılı katmanların indisi eşittir.",
        "Açılar: θ<sub>K</sub> = {aK}°, θ<sub>L</sub> = {aL}°, θ<sub>M</sub> = {aM}°. Oranlar: n<sub>K</sub> : n<sub>L</sub> : n<sub>M</sub> = 1/sin {aK}° : 1/sin {aL}° : 1/sin {aM}° ≈ {=1/sin(aK):2} : {=1/sin(aL):2} : {=1/sin(aM):2}.",
        "(Sık hatalar: açısı büyük olan ortamı daha kırıcı sanmak; katman kalınlığına göre sıralamak — kalınlık kırılma açısını değiştirmez.)",
      ],
      en: [
        "Snell's law: n<sub>1</sub> · sin θ<sub>1</sub> = n<sub>2</sub> · sin θ<sub>2</sub>. The layers are parallel, so the refraction angle in one layer is the angle of incidence on the next; n · sin θ is the same in all layers.",
        "So n is inversely proportional to sin θ: the layer in which the ray makes the smallest angle with the normal has the largest refractive index; layers with equal angles have equal indices.",
        "Angles: θ<sub>K</sub> = {aK}°, θ<sub>L</sub> = {aL}°, θ<sub>M</sub> = {aM}°. Ratios: n<sub>K</sub> : n<sub>L</sub> : n<sub>M</sub> = 1/sin {aK}° : 1/sin {aL}° : 1/sin {aM}° ≈ {=1/sin(aK):2} : {=1/sin(aL):2} : {=1/sin(aM):2}.",
        "(Common mistakes: thinking the medium with the larger angle refracts more strongly; ordering by layer thickness — thickness does not change the refraction angle.)",
      ],
      de: [
        "Brechungsgesetz: n<sub>1</sub> · sin θ<sub>1</sub> = n<sub>2</sub> · sin θ<sub>2</sub>. Die Schichten sind parallel, der Brechungswinkel in einer Schicht ist der Einfallswinkel in der nächsten; n · sin θ ist in allen Schichten gleich.",
        "Also ist n umgekehrt proportional zu sin θ: Die Schicht, in der der Strahl den kleinsten Winkel zum Lot hat, hat die größte Brechzahl; Schichten mit gleichem Winkel haben gleiche Brechzahlen.",
        "Winkel: θ<sub>K</sub> = {aK}°, θ<sub>L</sub> = {aL}°, θ<sub>M</sub> = {aM}°. Verhältnis: n<sub>K</sub> : n<sub>L</sub> : n<sub>M</sub> = 1/sin {aK}° : 1/sin {aL}° : 1/sin {aM}° ≈ {=1/sin(aK):2} : {=1/sin(aL):2} : {=1/sin(aM):2}.",
        "(Häufige Fehler: das Medium mit dem größeren Winkel für stärker brechend halten; nach der Schichtdicke ordnen — die Dicke ändert den Brechungswinkel nicht.)",
      ],
    },
    "fiz11-optik-kuresel-ayna-iki-cisim-yargi": {
      tr: [
        "Ayna denklemi: 1/d<sub>c</sub> + 1/d<sub>g</sub> = 1/f ({if:mt == 1|çukur aynada f = +{f} cm|tümsek aynada f = −{f} cm}); d<sub>g</sub> > 0 ise görüntü gerçek ve ters (aynanın önünde), d<sub>g</sub> < 0 ise sanal ve düzdür (aynanın arkasında). Büyütme: |d<sub>g</sub>| / d<sub>c</sub>.",
        "K: d<sub>g</sub> = {dK} · ({F}) / ({dK} − ({F})) ≈ {qK:1} cm → {if:qK > 0|gerçek, ters|sanal, düz}; büyütme ≈ {mK:2} → cisimden {if:mK > 1|büyük|küçük}.",
        "L: d<sub>g</sub> = {dL} · ({F}) / ({dL} − ({F})) ≈ {qL:1} cm → {if:qL > 0|gerçek, ters|sanal, düz}; büyütme ≈ {mL:2} → cisimden {if:mL > 1|büyük|küçük}.",
        "{if:mt == 1|Çukur aynada odak içindeki (d < f) cismin görüntüsü sanal, düz ve büyük; odak dışındakinin gerçek ve terstir. M'nin dışındaki cisimlerin görüntüsü küçük, F ile M arasındakilerin büyüktür.|Tümsek aynada görüntü her zaman sanal, düz ve cisimden küçüktür; cisim uzaklaştıkça görüntü küçülür ve F'ye yaklaşır.}",
        "I. {if:" + objTruth("K", "a1", "s1") + "|doğru|yanlış}; II. {if:" + objTruth("L", "a2", "s2") + "|doğru|yanlış}; III. {if:if(b3 == 1, if(s3, abs(qL) > abs(qK), abs(qL) < abs(qK)), if(s3, mL > mK, mL < mK))|doğru|yanlış}.",
      ],
      en: [
        "Mirror equation: 1/d<sub>o</sub> + 1/d<sub>i</sub> = 1/f ({if:mt == 1|concave mirror: f = +{f} cm|convex mirror: f = −{f} cm}); if d<sub>i</sub> > 0 the image is real and inverted (in front of the mirror), if d<sub>i</sub> < 0 it is virtual and upright (behind the mirror). Magnification: |d<sub>i</sub>| / d<sub>o</sub>.",
        "K: d<sub>i</sub> = {dK} · ({F}) / ({dK} − ({F})) ≈ {qK:1} cm → {if:qK > 0|real, inverted|virtual, upright}; magnification ≈ {mK:2} → {if:mK > 1|larger|smaller} than the object.",
        "L: d<sub>i</sub> = {dL} · ({F}) / ({dL} − ({F})) ≈ {qL:1} cm → {if:qL > 0|real, inverted|virtual, upright}; magnification ≈ {mL:2} → {if:mL > 1|larger|smaller} than the object.",
        "{if:mt == 1|In a concave mirror an object inside the focal point (d < f) gives a virtual, upright, enlarged image; an object beyond it gives a real, inverted image. Objects beyond M give smaller images, objects between F and M larger ones.|In a convex mirror the image is always virtual, upright and smaller than the object; as the object moves away the image shrinks and approaches F.}",
        "I. {if:" + objTruth("K", "a1", "s1") + "|true|false}; II. {if:" + objTruth("L", "a2", "s2") + "|true|false}; III. {if:if(b3 == 1, if(s3, abs(qL) > abs(qK), abs(qL) < abs(qK)), if(s3, mL > mK, mL < mK))|true|false}.",
      ],
      de: [
        "Spiegelgleichung: 1/g + 1/b = 1/f ({if:mt == 1|Hohlspiegel: f = +{f} cm|Wölbspiegel: f = −{f} cm}); ist b > 0, ist das Bild reell und umgekehrt (vor dem Spiegel), ist b < 0, ist es virtuell und aufrecht (hinter dem Spiegel). Vergrößerung: |b| / g.",
        "K: b = {dK} · ({F}) / ({dK} − ({F})) ≈ {qK:1} cm → {if:qK > 0|reell, umgekehrt|virtuell, aufrecht}; Vergrößerung ≈ {mK:2} → {if:mK > 1|größer|kleiner} als der Gegenstand.",
        "L: b = {dL} · ({F}) / ({dL} − ({F})) ≈ {qL:1} cm → {if:qL > 0|reell, umgekehrt|virtuell, aufrecht}; Vergrößerung ≈ {mL:2} → {if:mL > 1|größer|kleiner} als der Gegenstand.",
        "{if:mt == 1|Beim Hohlspiegel liefert ein Gegenstand innerhalb der Brennweite (g < f) ein virtuelles, aufrechtes, vergrößertes Bild; außerhalb ein reelles, umgekehrtes. Gegenstände jenseits von M liefern kleinere, zwischen F und M größere Bilder.|Beim Wölbspiegel ist das Bild immer virtuell, aufrecht und kleiner als der Gegenstand; je weiter der Gegenstand entfernt ist, desto kleiner das Bild, das sich F nähert.}",
        "I. {if:" + objTruth("K", "a1", "s1") + "|richtig|falsch}; II. {if:" + objTruth("L", "a2", "s2") + "|richtig|falsch}; III. {if:if(b3 == 1, if(s3, abs(qL) > abs(qK), abs(qL) < abs(qK)), if(s3, mL > mK, mL < mK))|richtig|falsch}.",
      ],
    },
    "fiz11-optik-lamba-tasima-aydinlanma-degisim": {
      tr: [
        "Noktasal kaynağın bir yüzeyde oluşturduğu aydınlanma E = I · cos θ / r²'dir; lamba yüzeyden h yükseklikte ve yatayda a kadar uzaktaysa r = √(h² + a²), cos θ = h / r → E = I · h / r³.",
        "Önce: E<sub>P</sub> = {I} / {h}² ≈ {EP1:1} lx, E<sub>R</sub> = {I} · {h} / ({h}² + {x}²)<sup>3/2</sup> ≈ {ER1:1} lx.",
        "Sonra (lamba {h2} m yükseklikte, P'ye yatay uzaklığı {xP} m, R'ye {xR} m, ışık şiddeti {J} cd): E<sub>P</sub> ≈ {EP2:1} lx, E<sub>R</sub> ≈ {ER2:1} lx.",
        "Toplam ışık akısı Φ = 4π · I yalnız lambanın ışık şiddetine bağlıdır; lambanın yeri değişince değişmez{if:sc == 4|, burada I arttığı için artar|}.",
        "(Sık hata: lamba uzaklaşınca her noktanın aydınlanmasının azalacağını sanmak; eğik gelen ışıkta cos θ da değişir.)",
      ],
      en: [
        "The illuminance of a point source on a surface is E = I · cos θ / r²; if the lamp is at height h and horizontal distance a, r = √(h² + a²), cos θ = h / r → E = I · h / r³.",
        "Before: E<sub>P</sub> = {I} / {h}² ≈ {EP1:1} lx, E<sub>R</sub> = {I} · {h} / ({h}² + {x}²)<sup>3/2</sup> ≈ {ER1:1} lx.",
        "After (lamp at height {h2} m, horizontal distance {xP} m from P and {xR} m from R, intensity {J} cd): E<sub>P</sub> ≈ {EP2:1} lx, E<sub>R</sub> ≈ {ER2:1} lx.",
        "The total luminous flux Φ = 4π · I depends only on the luminous intensity of the lamp; moving the lamp does not change it{if:sc == 4|, here it increases because I increases|}.",
        "(Common mistake: thinking the illuminance decreases everywhere when the lamp moves away; for oblique light cos θ also changes.)",
      ],
      de: [
        "Die Beleuchtungsstärke einer punktförmigen Quelle ist E = I · cos θ / r²; hängt die Lampe in der Höhe h und waagerecht im Abstand a, gilt r = √(h² + a²), cos θ = h / r → E = I · h / r³.",
        "Vorher: E<sub>P</sub> = {I} / {h}² ≈ {EP1:1} lx, E<sub>R</sub> = {I} · {h} / ({h}² + {x}²)<sup>3/2</sup> ≈ {ER1:1} lx.",
        "Nachher (Lampe in {h2} m Höhe, waagerecht {xP} m von P und {xR} m von R entfernt, Lichtstärke {J} cd): E<sub>P</sub> ≈ {EP2:1} lx, E<sub>R</sub> ≈ {ER2:1} lx.",
        "Der gesamte Lichtstrom Φ = 4π · I hängt nur von der Lichtstärke der Lampe ab; ein Verschieben ändert ihn nicht{if:sc == 4|, hier nimmt er zu, weil I zunimmt|}.",
        "(Häufiger Fehler: zu glauben, die Beleuchtungsstärke nehme überall ab, wenn die Lampe weiter weg ist; bei schrägem Lichteinfall ändert sich auch cos θ.)",
      ],
    },
    "fiz11-optik-duzlem-cukur-ayna-goruntu-yeri": {
      tr: [
        "Düzlem ayna lambanın görüntüsünü aynanın arkasında, aynaya lamba kadar uzakta oluşturur: lamba düzlem aynadan {D} − {d} = {=D-d} cm uzakta, görüntüsü de düzlem aynanın {=D-d} cm arkasındadır.",
        "Bu görüntünün çukur aynaya uzaklığı: {D} + {=D-d} = {u} cm. Düzlem aynadan yansıyan ışınlar bu noktadan çıkıyormuş gibi çukur aynaya gelir; bu nokta çukur ayna için cisimdir.",
        "Ayna denklemi: 1/{u} + 1/d<sub>g</sub> = 1/{f} → d<sub>g</sub> = {u} · {f} / ({u} − {f}) = {q} cm (gerçek görüntü; iki ayna arasında, çünkü {q} < {D}).",
        "(Sık hatalar: düzlem aynayı yok sayıp lambanın doğrudan görüntüsünü bulmak; görüntünün uzaklığını düzlem aynadan ölçmek; denklemde işaret hatası.)",
      ],
      en: [
        "The plane mirror forms the image of the lamp behind itself, as far behind as the lamp is in front: the lamp is {D} − {d} = {=D-d} cm from the plane mirror, so its image is {=D-d} cm behind it.",
        "Distance of this image from the concave mirror: {D} + {=D-d} = {u} cm. Rays reflected by the plane mirror reach the concave mirror as if they came from this point; it acts as the object for the concave mirror.",
        "Mirror equation: 1/{u} + 1/d<sub>i</sub> = 1/{f} → d<sub>i</sub> = {u} · {f} / ({u} − {f}) = {q} cm (a real image between the two mirrors, since {q} < {D}).",
        "(Common mistakes: ignoring the plane mirror and finding the direct image of the lamp; measuring the distance from the plane mirror; a sign error in the equation.)",
      ],
      de: [
        "Der ebene Spiegel erzeugt das Bild der Lampe hinter sich, so weit hinten, wie die Lampe vor ihm steht: Die Lampe ist {D} − {d} = {=D-d} cm vom ebenen Spiegel entfernt, ihr Bild {=D-d} cm dahinter.",
        "Abstand dieses Bildes vom Hohlspiegel: {D} + {=D-d} = {u} cm. Die am ebenen Spiegel reflektierten Strahlen treffen den Hohlspiegel, als kämen sie von diesem Punkt; er ist der Gegenstand für den Hohlspiegel.",
        "Spiegelgleichung: 1/{u} + 1/b = 1/{f} → b = {u} · {f} / ({u} − {f}) = {q} cm (reelles Bild zwischen den Spiegeln, da {q} < {D}).",
        "(Häufige Fehler: den ebenen Spiegel übersehen und das direkte Bild der Lampe bestimmen; den Abstand vom ebenen Spiegel messen; Vorzeichenfehler in der Gleichung.)",
      ],
    },
  });
})();
