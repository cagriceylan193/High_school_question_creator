// FİZİK · Dalgalar — çeşitlendirilmiş şablonlar: makaralı ip düzeneğinde dalga boyu (çok adımlı),
//   dalga leğeninde derinlik değişimi (şekilli), ince–kalın ip ekinde yansıma ve iletim (yargı),
//   ortam/kaynak değişiminde hız–dalga boyu–periyot (artar/azalır), çift kaynakta girişim (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğunda (yazılı maddelerde 'solution' alanında).
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda (yuvarlanmış hâlde)
// hepsinin birbirinden ve doğru cevaptan farklı olmasını sağlar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "dalga", ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  // {if:sc == 1|a|}{if:sc == 2|b|}… — senaryo numarasına göre metin (iç içe değil: motor en çok 4 düzey çözer)
  const bySc = (list) => list.map((s, i) => `{if:sc == ${i + 1}|${s}|}`).join("");
  const scText = (rows) => T(bySc(rows.map((r) => r[0])), bySc(rows.map((r) => r[1])), bySc(rows.map((r) => r[2])));

  // ---------- 1) Makaralı ip düzeneği: gerilme → hız → dalga boyu (çok adımlı) ----------
  add({
    id: "fiz10-dalga-ip-makara-dalgaboyu", grade: 10, level: 3,
    vars: {
      v: { values: [10, 12, 15, 20, 24, 25, 30, 40] },
      mu: { values: [0.002, 0.004, 0.005, 0.008, 0.01] },
      L: { values: [1.5, 2, 2.5, 3] },
      f: { values: [20, 25, 30, 40, 50, 60, 80, 100] },
      M: "v * v * mu / 10",                 // asılı kütle (kg): F = M·g = v²·μ
      m: "mu * L * 1000",                   // ölçülen ip parçasının kütlesi (g)
      lam: "100 * v / f",                   // dalga boyu (cm)
      d1: "lam / sqrt(10)",                 // gerilme kuvveti yerine kütle (M) alındı, g unutuldu
      d2: "lam / sqrt(L)",                  // μ yerine ip parçasının toplam kütlesi alındı
      d3: "lam / L",                        // μ = m·L yazıldı (bölmek yerine çarpmak)
      d4: "lam / 100",                      // sonuç metre cinsinden kaldı (cm'ye çevrilmedi)
    },
    where: [
      "abs(M * 100 - round(M * 100)) < 0.000001", "M >= 0.05", "M <= 2",
      "abs(m * 10 - round(m * 10)) < 0.000001",
      "lam == round(lam)", "lam >= 10", "lam <= 150",
      ...distinct(["lam", "d1", "d2", "d3", "d4"], 1),
    ],
    answer: "lam", decimals: 1, unit: "cm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir fizik laboratuvarında yatay bir ipin bir ucu dalga üretecine bağlanmış, öbür ucu sürtünmesiz bir makaradan geçirilerek ucuna {M} kg kütleli bir cisim asılmıştır (şekil). Aynı ipten kesilen {L} m uzunluğundaki bir parçanın kütlesi {m} g olarak ölçülmüştür. Üreteç ipi {f} Hz frekansla titreştirdiğine göre ip üzerinde oluşan dalgaların dalga boyu kaç cm'dir? (g = 10 m/s²; ipin kütlesi asılı cismin kütlesi yanında önemsizdir.)",
      "In a physics lab one end of a horizontal string is attached to a wave generator; the other end passes over a frictionless pulley and carries a hanging mass of {M} kg (see figure). A {L} m long piece cut from the same string has a mass of {m} g. The generator vibrates the string at {f} Hz. What is the wavelength of the waves on the string, in cm? (g = 10 m/s²; the mass of the string is negligible compared with the hanging mass.)",
      "In einem Physiklabor ist ein Ende einer waagerechten Schnur an einen Wellenerzeuger angeschlossen; das andere Ende läuft über eine reibungsfreie Rolle und trägt einen angehängten Körper der Masse {M} kg (Abbildung). Ein {L} m langes Stück derselben Schnur hat die Masse {m} g. Der Erzeuger regt die Schnur mit {f} Hz an. Wie groß ist die Wellenlänge der Wellen auf der Schnur in cm? (g = 10 m/s²; die Masse der Schnur ist gegenüber der angehängten Masse vernachlässigbar.)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 170);
      const y = 50, px = 286, pr = 13, ty = y + 24;      // ip yüksekliği, makara, masa üstü
      s.add(
        f.ground(10, px - 18, ty),
        f.box(12, y - 22, 76, 44, f.t({ tr: "Üreteç", en: "Generator", de: "Erzeuger" })),
        f.text(50, y - 32, f.$("f") + " Hz", { cls: "mut" }),
        f.wave(88, y, 40, 7, px - 88),
        f.line(px, y + pr, px - 18, ty),                   // makara tutucusu
        f.circle(px, y + pr, pr), f.dot(px, y + pr, 2.5),
        f.line(px + pr, y + pr, px + pr, 118),
        f.box(px + pr - 17, 118, 34, 30, "M"),
        f.text(px + pr - 24, 133, f.$("M") + " kg", { a: "end" }),
      );
      return s;
    },
  });

  // ---------- 2) Dalga leğeni: derinlik değişimi, şekilden dalga boyu okuma ----------
  // mode = 0: üretecin frekansı verilir · mode = 1: K bölgesindeki hız verilir (önce frekans bulunur)
  add({
    id: "fiz10-dalga-su-derinlik-sekil", grade: 10, level: 2,
    vars: {
      mode: { values: [0, 1] },
      nK: { values: [2, 3, 4, 5, 6] }, nL: { values: [2, 3, 4, 5, 6] },
      c: { values: [0.5, 1, 1.5, 2] }, f: { values: [4, 5, 6, 8, 10, 12, 15, 16, 20, 24] },
      vL: "nL * c * f",
      vK: "nK * c * f",
      d1: "vL / 2",                         // ardışık tepe ile çukur arası dalga boyu sanıldı
      d2: "vK",                             // K bölgesindeki dalga boyu kullanıldı / hız değişmez sanıldı
      d3: "if(mode == 1, f, nL * f)",       // mode 1: çözüm frekansta bırakıldı · mode 0: kare kenarı (c) unutuldu
      d4: "vK * nK / nL",                   // hız dalga boyuyla ters orantılı sanıldı
    },
    where: [
      "nK != nL", "nK * c >= 1", "nL * c >= 1", "nK * c <= 6", "nL * c <= 6",
      "vL >= 6", "vL <= 45", "vK >= 6", "vK <= 45",
      "vL == round(vL)", "vK == round(vK)",
      ...distinct(["vL", "d1", "d2", "d3", "d4"], 1),
    ],
    answer: "vL", decimals: 1, unit: "cm/s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir dalga leğeninde derinlikleri farklı K ve L bölgeleri vardır. K bölgesinde üretilen doğrusal su dalgaları L bölgesine geçiyor; dalgaların üstten görünüşü şekildeki gibidir. Mavi düz çizgiler dalga tepelerini, kesikli çizgiler dalga çukurlarını gösteriyor. {if:mode|K bölgesinde dalgaların yayılma hızı {vK} cm/s|Dalga üretecinin frekansı {f} Hz} ve şekildeki bir karenin kenar uzunluğu {c} cm olduğuna göre dalgaların L bölgesindeki yayılma hızı kaç cm/s'dir?",
      "A ripple tank has two regions, K and L, of different depths. Straight water waves produced in region K pass into region L; the top view of the waves is shown. The solid blue lines are crests and the dashed lines are troughs. {if:mode|The waves travel at {vK} cm/s in region K|The generator frequency is {f} Hz} and each grid square in the figure has a side of {c} cm. What is the speed of the waves in region L, in cm/s?",
      "Eine Wellenwanne hat zwei Bereiche K und L mit unterschiedlicher Wassertiefe. Im Bereich K erzeugte gerade Wasserwellen laufen in den Bereich L; die Draufsicht ist abgebildet. Die blauen durchgezogenen Linien sind Wellenberge, die gestrichelten Linien Wellentäler. {if:mode|Im Bereich K breiten sich die Wellen mit {vK} cm/s aus|Die Frequenz des Erzeugers beträgt {f} Hz}, und ein Kästchen hat die Seitenlänge {c} cm. Wie groß ist die Ausbreitungsgeschwindigkeit der Wellen im Bereich L in cm/s?",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 160);
      const cell = 10, x0 = 30, xb = 170, x1 = 310, y0 = 38, H = 60;
      const trough = (x) => `<line class="track" stroke-dasharray="5 4" x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + H}"/>`;
      s.add(f.rect(x0, y0, xb - x0, H, "liq"), f.rect(xb, y0, x1 - xb, H, "liq3"), f.grid(x0, y0, (x1 - x0) / cell, H / cell, cell));
      const lK = v.nK * cell, lL = v.nL * cell;
      for (let x = xb; x >= x0 - 0.01; x -= lK) s.add(f.line(x, y0, x, y0 + H, "plot"));
      for (let x = xb - lK / 2; x >= x0 - 0.01; x -= lK) s.add(trough(x));
      for (let x = xb + lL; x <= x1 + 0.01; x += lL) s.add(f.line(x, y0, x, y0 + H, "plot"));
      for (let x = xb + lL / 2; x <= x1 + 0.01; x += lL) s.add(trough(x));
      s.add(f.rect(x0, y0, x1 - x0, H, "ln"));
      s.add(f.arrow(x0 + 10, 20, x0 + 80, 20, "acc"), f.text(x0 + 88, 20, f.t({ tr: "yayılma yönü", en: "direction of travel", de: "Ausbreitungsrichtung" }), { cls: "mut", a: "start" }));
      s.add(f.text((x0 + xb) / 2, y0 + H + 13, "K", { cls: "b" }), f.text((xb + x1) / 2, y0 + H + 13, "L", { cls: "b" }));
      const ly = y0 + H + 34;
      s.add(f.line(x0, ly, x0 + 22, ly, "plot"), f.text(x0 + 28, ly, f.t({ tr: "tepe", en: "crest", de: "Berg" }), { cls: "mut", a: "start" }));
      s.add(`<line class="track" stroke-dasharray="5 4" x1="${x0 + 80}" y1="${ly}" x2="${x0 + 102}" y2="${ly}"/>`, f.text(x0 + 108, ly, f.t({ tr: "çukur", en: "trough", de: "Tal" }), { cls: "mut", a: "start" }));
      s.add(f.text(x1, ly, f.t({ tr: "1 kare = ", en: "1 square = ", de: "1 Kästchen = " }) + f.$("c") + " cm", { cls: "mut", a: "end" }));
      return s;
    },
  });

  // ---------- 3) İnce–kalın ip ekinde yansıma ve iletim (yargı) ----------
  // yon = 1: atma ince K ipinden kalın L ipine gidiyor · yon = 0: kalın L ipinden ince K ipine.
  // s2 = 0: yargıda iletilen hız yerine gelen hız yazılır ("hız değişmez" yanılgısı);
  // s3 = 0: genişlik hızla ters orantılı sanılarak yazılır.
  add({
    id: "fiz10-dalga-ip-ek-yansima-yargi", grade: 10, level: 3,
    vars: {
      yon: { values: [0, 1] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      muK: { values: [1, 2, 4, 5] },                 // g/m
      r: { values: [4, 9, 16] },
      muL: "muK * r",
      vK: { values: [12, 18, 24, 30, 36, 48] },      // m/s
      vL: "vK / sqrt(r)",
      F: "vK * vK * muK / 1000",                     // N
      vI: "if(yon, vK, vL)", vT: "if(yon, vL, vK)",
      wI: { values: [6, 8, 9, 10, 12, 15, 16, 18, 20, 24] },
      wT: "wI * vT / vI", wX: "wI * vI / vT",
    },
    where: [
      "(s1 == yon) or (s2 == 1) or (s3 == 1)",
      "vL == round(vL)", "wT == round(wT)", "wX == round(wX)", "wT >= 2", "wX >= 2", "wT <= 80", "wX <= 80",
      "abs(F * 100 - round(F * 100)) < 0.000001", "F >= 0.2", "F <= 20",
    ],
    statements: [
      { text: T("Ek noktasından yansıyan atma {if:s1|çukur biçimindedir (ters dönmüştür)|tepe biçimindedir (ters dönmemiştir)}.",
          "The pulse reflected at the joint is {if:s1|a trough (it is inverted)|a crest (it is not inverted)}.",
          "Der an der Verbindungsstelle reflektierte Puls ist {if:s1|ein Tal (er ist umgekehrt)|ein Berg (er ist nicht umgekehrt)}."), truth: "s1 == yon" },
      { text: T("Öbür ipe geçen (iletilen) atmanın hızı {=if(s2, vT, vI)} m/s olur.",
          "The pulse transmitted into the other rope travels at {=if(s2, vT, vI)} m/s.",
          "Der in das andere Seil übertragene Puls läuft mit {=if(s2, vT, vI)} m/s."), truth: "s2" },
      { text: T("İletilen atmanın ip boyunca kapladığı uzunluk (atma genişliği) {=if(s3, wT, wX)} cm olur.",
          "The length of rope occupied by the transmitted pulse (its width) is {=if(s3, wT, wX)} cm.",
          "Der übertragene Puls nimmt auf dem Seil eine Länge (Breite) von {=if(s3, wT, wX)} cm ein."), truth: "s3" },
    ],
    text: T(
      "İnce K ipinin birim uzunluğunun kütlesi {muK} g/m, kalın L ipininki {muL} g/m olarak verilmiştir. İki ip uç uca bağlanmış ve büyüklüğü F = {F} N olan aynı kuvvetle gerilmiştir. {if:yon|K|L} ipinde oluşturulan, genişliği {wI} cm olan tepe biçimli bir atma şekildeki gibi ek noktasına doğru ilerliyor. Atma ek noktasına ulaştığında bir kısmı yansıyor, bir kısmı öbür ipe geçiyor. Buna göre,",
      "The thin rope K has a mass per unit length of {muK} g/m and the thick rope L one of {muL} g/m. The two ropes are tied end to end and stretched with the same force of magnitude F = {F} N. A crest-shaped pulse {wI} cm wide, created on rope {if:yon|K|L}, travels towards the joint as shown. At the joint part of the pulse is reflected and part passes into the other rope.",
      "Das dünne Seil K hat die Masse pro Länge {muK} g/m, das dicke Seil L {muL} g/m. Beide Seile sind miteinander verknüpft und mit derselben Kraft vom Betrag F = {F} N gespannt. Ein auf dem Seil {if:yon|K|L} erzeugter bergförmiger Puls der Breite {wI} cm läuft wie abgebildet auf die Verbindungsstelle zu. Dort wird ein Teil des Pulses reflektiert, ein Teil läuft in das andere Seil weiter.",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 130);
      const y = 80, xa = 20, xj = 170, xb = 320;
      const cx = v.yon ? 90 : 250, w = 22;                 // atma, gelen tarafın ortasında
      const pts = [];
      for (let x = cx - 2.5 * w; x <= cx + 2.5 * w + 0.01; x += 2.5) pts.push([x, y - 36 * Math.exp(-((x - cx) * (x - cx)) / (2 * 14 * 14))]);
      const thin = (x1, x2) => f.line(x1, y, x2, y), thick = (x1, x2) => f.line(x1, y, x2, y, "ln thick");
      if (v.yon) s.add(thin(xa, cx - 2.5 * w), thin(cx + 2.5 * w, xj), f.polyline(pts), thick(xj, xb));
      else s.add(thin(xa, xj), thick(xj, cx - 2.5 * w), thick(cx + 2.5 * w, xb), f.polyline(pts, "ln thick"));
      s.add(f.dot(xj, y, 4.5), f.text(xj, y + 16, f.t({ tr: "ek noktası", en: "joint", de: "Verbindung" }), { cls: "mut" }));
      s.add(f.text((xa + xj) / 2, y + 34, f.t({ tr: "K (ince)", en: "K (thin)", de: "K (dünn)" }), { cls: "b" }), f.text((xj + xb) / 2, y + 34, f.t({ tr: "L (kalın)", en: "L (thick)", de: "L (dick)" }), { cls: "b" }));
      s.add(v.yon ? f.arrow(cx - 22, 22, cx + 22, 22, "acc") : f.arrow(cx + 22, 22, cx - 22, 22, "acc"));
      return s;
    },
  });

  // ---------- 4) Kaynak ya da ortam değişince hız, dalga boyu, periyot (artar/azalır) ----------
  // p < q. Önce/sonra: hız vB → vA, frekans fB → fA (ip: υ ∝ √F; su: υ ∝ √h; ses 340 → 1500 m/s;
  // ışık 3·10⁵ → 2·10⁵ km/s). Dalga boyu = υ / f, periyot = 1 / f.
  const SC = [
    ["Gergin bir ipte dalga üreteci aynı frekansla çalışırken ipin gerilme kuvveti {=10*p} N değerinden {=10*q} N değerine çıkarılıyor.", "A wave generator keeps running at the same frequency on a taut rope while the tension in the rope is raised from {=10*p} N to {=10*q} N.", "Ein Wellenerzeuger läuft mit gleicher Frequenz an einem gespannten Seil weiter, während die Seilspannung von {=10*p} N auf {=10*q} N erhöht wird."],
    ["Aynı gerilmedeki bir ipte dalga üretecinin frekansı {p} Hz değerinden {q} Hz değerine çıkarılıyor.", "On a rope kept at the same tension, the frequency of the wave generator is raised from {p} Hz to {q} Hz.", "Bei gleicher Seilspannung wird die Frequenz des Wellenerzeugers von {p} Hz auf {q} Hz erhöht."],
    ["Bir hoparlörden çıkan {=100*q} Hz frekanslı ses dalgası havadan suya geçiyor.", "A {=100*q} Hz sound wave from a loudspeaker passes from air into water.", "Eine Schallwelle mit {=100*q} Hz aus einem Lautsprecher geht von Luft in Wasser über."],
    ["Dalga leğeninde {=2*q} Hz frekansla üretilen doğrusal su dalgaları, derinliği {q} cm olan bölgeden derinliği {p} cm olan bölgeye geçiyor.", "In a ripple tank, straight water waves produced at {=2*q} Hz pass from a region {q} cm deep into a region {p} cm deep.", "In einer Wellenwanne laufen mit {=2*q} Hz erzeugte gerade Wasserwellen aus einem {q} cm tiefen in einen {p} cm tiefen Bereich."],
    ["Havadaki dalga boyu {=380+30*p} nm olan tek renkli ışık havadan cama geçiyor.", "Monochromatic light with a wavelength of {=380+30*p} nm in air passes from air into glass.", "Einfarbiges Licht mit der Wellenlänge {=380+30*p} nm in Luft geht von Luft in Glas über."],
    ["Gergin bir ipte dalga üreteci aynı frekansla çalışırken ipin gerilme kuvveti {=10*q} N değerinden {=10*p} N değerine düşürülüyor.", "A wave generator keeps running at the same frequency on a taut rope while the tension in the rope is lowered from {=10*q} N to {=10*p} N.", "Ein Wellenerzeuger läuft mit gleicher Frequenz an einem gespannten Seil weiter, während die Seilspannung von {=10*q} N auf {=10*p} N verringert wird."],
    ["Aynı gerilmedeki bir ipte dalga üretecinin frekansı {q} Hz değerinden {p} Hz değerine düşürülüyor.", "On a rope kept at the same tension, the frequency of the wave generator is lowered from {q} Hz to {p} Hz.", "Bei gleicher Seilspannung wird die Frequenz des Wellenerzeugers von {q} Hz auf {p} Hz verringert."],
    ["Dalga leğeninde {=2*p} Hz frekansla üretilen doğrusal su dalgaları, derinliği {p} cm olan bölgeden derinliği {q} cm olan bölgeye geçiyor.", "In a ripple tank, straight water waves produced at {=2*p} Hz pass from a region {p} cm deep into a region {q} cm deep.", "In einer Wellenwanne laufen mit {=2*p} Hz erzeugte gerade Wasserwellen aus einem {p} cm tiefen in einen {q} cm tiefen Bereich."],
    ["Aynı gerilmedeki bir ipte dalga üretecinin periyodu {=p/10} s değerinden {=q/10} s değerine çıkarılıyor.", "On a rope kept at the same tension, the period of the wave generator is raised from {=p/10} s to {=q/10} s.", "Bei gleicher Seilspannung wird die Periode des Wellenerzeugers von {=p/10} s auf {=q/10} s vergrößert."],
    ["Aynı gerilmedeki bir ipte dalga üretecinin periyodu {=q/10} s değerinden {=p/10} s değerine düşürülüyor.", "On a rope kept at the same tension, the period of the wave generator is lowered from {=q/10} s to {=p/10} s.", "Bei gleicher Seilspannung wird die Periode des Wellenerzeugers von {=q/10} s auf {=p/10} s verkleinert."],
  ];
  add({
    id: "fiz10-dalga-hiz-dalgaboyu-periyot-degisim", grade: 10, level: 2,
    vars: {
      sc: { min: 1, max: 10 },
      p: { values: [2, 3, 4, 5, 6, 8, 10] }, q: { values: [2, 3, 4, 5, 6, 8, 10] },
      vB: "if(sc == 1 or sc == 8, sqrt(p), if(sc == 6 or sc == 4, sqrt(q), if(sc == 3, 340, if(sc == 5, 300000, 10))))",
      vA: "if(sc == 1 or sc == 8, sqrt(q), if(sc == 6 or sc == 4, sqrt(p), if(sc == 3, 1500, if(sc == 5, 200000, 10))))",
      fB: "if(sc == 2, p, if(sc == 7, q, if(sc == 9, 10 / p, if(sc == 10, 10 / q, 5))))",
      fA: "if(sc == 2, q, if(sc == 7, p, if(sc == 9, 10 / q, if(sc == 10, 10 / p, 5))))",
    },
    where: "p < q",
    changes: [
      { label: T("Yayılma hızı", "Wave speed", "Ausbreitungsgeschwindigkeit"), before: "vB", after: "vA" },
      { label: T("Dalga boyu", "Wavelength", "Wellenlänge"), before: "vB / fB", after: "vA / fA" },
      { label: T("Periyot", "Period", "Periode"), before: "1 / fB", after: "1 / fA" },
    ],
    text: (() => {
      const sc = scText(SC);
      return T(
        sc.tr + " Bu değişiklikten sonra dalgaların yayılma hızı, dalga boyu ve periyodu {if:sc == 3 or sc == 4 or sc == 5 or sc == 8|ilk ortamdakilere|öncekilere} göre nasıl değişir?",
        sc.en + " After this change, how do the wave speed, the wavelength and the period compare with {if:sc == 3 or sc == 4 or sc == 5 or sc == 8|those in the first medium|their earlier values}?",
        sc.de + " Wie ändern sich danach Ausbreitungsgeschwindigkeit, Wellenlänge und Periode {if:sc == 3 or sc == 4 or sc == 5 or sc == 8|gegenüber dem ersten Medium|gegenüber vorher}?",
      );
    })(),
  });

  // ---------- 5) Yazılı: çift kaynakta girişim (düğüm çizgisi, yol farkı) ----------
  add({
    id: "yazili-dalga-girisim-cift-kaynak", grade: 12, level: 3,
    outcome: "FİZ.12.3.2",
    vars: {
      lam: { values: [2, 3, 4, 5, 6] },
      n: { values: [1, 2, 3] },
      d: { min: 8, max: 20 },
      r1: { min: 6, max: 20 },
      dlt: "(n - 0.5) * lam",
      r2: "r1 + dlt",
      N: "2 * floor(d / lam + 0.5)",
    },
    where: [
      "dlt < d - 1", "d >= 1.5 * lam", "r1 + r2 > d + 2",
      "abs(d / lam + 0.5 - round(d / lam + 0.5)) > 0.05", // kaynak noktasında düğüm olmasın
      "abs(2 * d / lam + 0.5 - round(2 * d / lam + 0.5)) > 0.05", // frekans iki katına çıkınca da
      "N <= 12",
    ],
    text: T(
      "Bir dalga leğeninde aralarındaki uzaklık {d} cm olan S<sub>1</sub> ve S<sub>2</sub> noktasal kaynakları, aynı fazda ve aynı frekansla dairesel su dalgaları üretiyor. Leğendeki P noktasının kaynaklara uzaklıkları |PS<sub>1</sub>| = {r1} cm ve |PS<sub>2</sub>| = {r2} cm olarak ölçülüyor (şekil). Öğrenciler, P noktasının merkez doğrusundan itibaren {n}. düğüm çizgisi üzerinde olduğunu ve orada su yüzeyinin hiç kıpırdamadığını gözlemliyor. Buna göre aşağıdaki soruları cevaplayınız.",
      "In a ripple tank, two point sources S<sub>1</sub> and S<sub>2</sub>, {d} cm apart, produce circular water waves in phase and with the same frequency. The distances of point P from the sources are measured as |PS<sub>1</sub>| = {r1} cm and |PS<sub>2</sub>| = {r2} cm (see figure). The students observe that P lies on nodal line number {n}, counted from the central line, and that the water surface there does not move at all. Answer the following questions.",
      "In einer Wellenwanne erzeugen zwei punktförmige Quellen S<sub>1</sub> und S<sub>2</sub> im Abstand {d} cm gleichphasig und mit gleicher Frequenz kreisförmige Wasserwellen. Die Abstände des Punktes P von den Quellen betragen |PS<sub>1</sub>| = {r1} cm und |PS<sub>2</sub>| = {r2} cm (Abbildung). Die Schüler beobachten, dass P auf der {n}. Knotenlinie (von der Mittellinie aus gezählt) liegt und sich die Wasseroberfläche dort überhaupt nicht bewegt. Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => {
      const px = (v.r1 * v.r1 - v.r2 * v.r2 + v.d * v.d) / (2 * v.d), py = Math.sqrt(Math.max(0, v.r1 * v.r1 - px * px));
      const xmin = Math.min(0, px), xmax = Math.max(v.d, px);
      const k = Math.min(250 / (xmax - xmin), 120 / py);
      const ox = 45 - xmin * k, oy = 25 + py * k;
      const X = (x) => ox + x * k, Y = (y) => oy - y * k;
      const s = f.svg(340, oy + 45);
      s.add(
        f.dashed(X(0), Y(0), X(px), Y(py)), f.dashed(X(v.d), Y(0), X(px), Y(py)),
        f.dot(X(0), Y(0), 4), f.dot(X(v.d), Y(0), 4), f.dot(X(px), Y(py), 3.5),
        f.text(X(0) - 4, Y(0) + 14, "S_1", { a: "end" }), f.text(X(v.d) + 4, Y(0) + 14, "S_2", { a: "start" }),
        f.text(X(px), Y(py) - 12, "P", { cls: "b" }),
        f.text((X(0) + X(px)) / 2 - 8, (Y(0) + Y(py)) / 2 - 8, f.$("r1") + " cm", { cls: "mut", a: "end" }),
        f.text((X(v.d) + X(px)) / 2 + 8, (Y(0) + Y(py)) / 2 - 8, f.$("r2") + " cm", { cls: "mut", a: "start" }),
        f.dimH(X(0), X(v.d), Y(0) + 28, f.$("d") + " cm", false),
      );
      return s;
    },
    parts: [
      {
        kind: "number", points: 2, unit: "cm", answer: "r2 - r1", decimals: 1,
        text: T("P noktası için kaynaklara olan yol farkı kaç cm'dir?", "What is the path difference from the sources to P, in cm?", "Wie groß ist der Gangunterschied der Quellen zum Punkt P in cm?"),
        solution: T("Yol farkı = |PS<sub>2</sub> − PS<sub>1</sub>| = {r2} − {r1} = {=r2-r1:1} cm",
          "Path difference = |PS<sub>2</sub> − PS<sub>1</sub>| = {r2} − {r1} = {=r2-r1:1} cm",
          "Gangunterschied = |PS<sub>2</sub> − PS<sub>1</sub>| = {r2} − {r1} = {=r2-r1:1} cm"),
      },
      {
        kind: "number", points: 3, unit: "cm", answer: "lam", decimals: 1,
        text: T("Dalgaların dalga boyu kaç cm'dir?", "What is the wavelength of the waves, in cm?", "Wie groß ist die Wellenlänge der Wellen in cm?"),
        partial: [{ points: 1, text: T("n. düğüm çizgisi için |PS<sub>1</sub> − PS<sub>2</sub>| = (n − ½)·λ bağıntısını doğru yazar.", "Writes |PS<sub>1</sub> − PS<sub>2</sub>| = (n − ½)·λ for the n-th nodal line correctly.", "Schreibt |PS<sub>1</sub> − PS<sub>2</sub>| = (n − ½)·λ für die n-te Knotenlinie richtig auf.") }],
        solution: T("{n}. düğüm çizgisinde yol farkı (n − ½)·λ olur: {=r2-r1:1} = ({n} − ½)·λ = {=n-0.5:1}·λ → λ = {=r2-r1:1} / {=n-0.5:1} = {lam} cm",
          "On nodal line {n} the path difference is (n − ½)·λ: {=r2-r1:1} = ({n} − ½)·λ = {=n-0.5:1}·λ → λ = {=r2-r1:1} / {=n-0.5:1} = {lam} cm",
          "Auf der {n}. Knotenlinie ist der Gangunterschied (n − ½)·λ: {=r2-r1:1} = ({n} − ½)·λ = {=n-0.5:1}·λ → λ = {=r2-r1:1} / {=n-0.5:1} = {lam} cm"),
      },
      {
        kind: "number", points: 3, unit: "", answer: "N", decimals: 0,
        text: T("Kaynakları birleştiren doğru parçası üzerinde kaç düğüm noktası oluşur? (Bu sayı leğende oluşan düğüm çizgisi sayısına eşittir.)",
          "How many nodal points form on the line segment joining the sources? (This number equals the number of nodal lines in the tank.)",
          "Wie viele Knotenpunkte entstehen auf der Verbindungsstrecke der Quellen? (Diese Zahl ist gleich der Zahl der Knotenlinien in der Wanne.)"),
        partial: [{ points: 2, text: T("Merkez doğrusunun bir yanındaki düğüm sayısını ({=N/2}) bulur ama toplamı yanlış verir.", "Finds the number of nodes on one side of the central line ({=N/2}) but gives the wrong total.", "Bestimmt die Zahl der Knoten auf einer Seite der Mittellinie ({=N/2}), gibt aber die Gesamtzahl falsch an.") }],
        solution: T("Kaynaklar arasında yol farkı en çok d = {d} cm olabilir. Düğüm için (n − ½)·{lam} &lt; {d} → n − ½ &lt; {=d/lam:2} → n = 1, …, {=N/2}. Merkez doğrusunun iki yanında simetrik olduğundan toplam 2 · {=N/2} = {N} düğüm noktası (düğüm çizgisi) vardır.",
          "Between the sources the path difference can be at most d = {d} cm. For a node (n − ½)·{lam} &lt; {d} → n − ½ &lt; {=d/lam:2} → n = 1, …, {=N/2}. The pattern is symmetric about the central line, so there are 2 · {=N/2} = {N} nodal points (nodal lines).",
          "Zwischen den Quellen ist der Gangunterschied höchstens d = {d} cm. Für einen Knoten gilt (n − ½)·{lam} &lt; {d} → n − ½ &lt; {=d/lam:2} → n = 1, …, {=N/2}. Das Muster ist symmetrisch zur Mittellinie, also gibt es 2 · {=N/2} = {N} Knotenpunkte (Knotenlinien)."),
      },
      {
        kind: "select", points: 2,
        text: T("Dalgaların yayılma hızı değişmeden kaynakların frekansı iki katına çıkarılırsa kaynaklar arasındaki düğüm noktası sayısı nasıl değişir?",
          "If the frequency of the sources is doubled while the wave speed stays the same, how does the number of nodal points between the sources change?",
          "Wie ändert sich die Zahl der Knotenpunkte zwischen den Quellen, wenn die Frequenz der Quellen bei gleicher Ausbreitungsgeschwindigkeit verdoppelt wird?"),
        change: { before: "N", after: "2 * floor(2 * d / lam + 0.5)" },
        solution: T("λ = υ / f olduğundan frekans iki katına çıkınca dalga boyu yarıya iner ({=lam/2:1} cm). Kaynak arası uzaklık daha çok dalga boyu içerir; düğüm sayısı {N} değerinden {=2*floor(2*d/lam+0.5)} değerine çıkar: artar.",
          "Since λ = υ / f, doubling the frequency halves the wavelength ({=lam/2:1} cm). The source separation contains more wavelengths; the number of nodes rises from {N} to {=2*floor(2*d/lam+0.5)}: it increases.",
          "Wegen λ = υ / f halbiert sich die Wellenlänge bei doppelter Frequenz ({=lam/2:1} cm). Der Quellenabstand umfasst mehr Wellenlängen; die Knotenzahl steigt von {N} auf {=2*floor(2*d/lam+0.5)}: sie nimmt zu."),
      },
      {
        kind: "text",
        text: T("P noktasında su yüzeyinin neden hiç kıpırdamadığını, iki kaynaktan gelen dalgaları kullanarak açıklayınız.",
          "Using the waves arriving from the two sources, explain why the water surface at P does not move at all.",
          "Erkläre mithilfe der Wellen beider Quellen, warum sich die Wasseroberfläche in P überhaupt nicht bewegt."),
        model: T("P noktasına S<sub>2</sub>'den gelen dalga, S<sub>1</sub>'den gelenden {=r2-r1:1} cm, yani {=n-0.5:1} dalga boyu (yarım dalga boyunun tek katı) fazla yol alır. Bu yüzden bir kaynaktan tepe geldiğinde öbüründen çukur gelir; genlikleri eşit olan iki dalga birbirini sürekli söndürür (yıkıcı girişim) ve P noktası hep denge konumunda kalır.",
          "The wave from S<sub>2</sub> travels {=r2-r1:1} cm, i.e. {=n-0.5:1} wavelengths (an odd multiple of half a wavelength), farther to P than the wave from S<sub>1</sub>. So whenever a crest arrives from one source, a trough arrives from the other; the two waves of equal amplitude always cancel (destructive interference) and P stays at the rest position.",
          "Die Welle von S<sub>2</sub> legt bis P {=r2-r1:1} cm, also {=n-0.5:1} Wellenlängen (ein ungerades Vielfaches einer halben Wellenlänge), mehr zurück als die von S<sub>1</sub>. Trifft von einer Quelle ein Berg ein, kommt von der anderen ein Tal; die beiden gleich starken Wellen löschen sich ständig aus (destruktive Interferenz), und P bleibt in der Ruhelage."),
        rubric: [
          { points: 1, text: T("Yol farkının yarım dalga boyunun tek katı olduğunu belirtir.", "States that the path difference is an odd multiple of half a wavelength.", "Gibt an, dass der Gangunterschied ein ungerades Vielfaches der halben Wellenlänge ist.") },
          { points: 1, text: T("Bir kaynaktan tepe gelirken öbüründen çukur geldiğini söyler.", "Says that a crest from one source meets a trough from the other.", "Sagt, dass ein Berg der einen Quelle auf ein Tal der anderen trifft.") },
          { points: 1, text: T("Dalgaların birbirini söndürdüğünü (yıkıcı girişim) belirtir.", "States that the waves cancel each other (destructive interference).", "Gibt an, dass sich die Wellen auslöschen (destruktive Interferenz).") },
        ],
      },
    ],
  });

  // ---------- Adım adım çözümler ----------
  QB.solve({
    "fiz10-dalga-ip-makara-dalgaboyu": {
      tr: [
        "İpteki gerilme kuvveti, asılı cismin ağırlığına eşittir: F = M · g = {M} · 10 = {=M*10} N.",
        "Birim uzunluğun kütlesi (kütleyi kilograma çevir): μ = m / L = {=m/1000} kg / {L} m = {mu} kg/m.",
        "İpteki dalga hızı: υ = √(F / μ) = √({=M*10} / {mu}) = √{=v*v} = {v} m/s.",
        "Frekansı üreteç belirler: λ = υ / f = {v} / {f} = {=v/f} m.",
        "Santimetreye çevir: λ = {=v/f} · 100 = {lam} cm. (Sık hatalar: F yerine M almak; μ yerine ipin toplam kütlesini kullanmak; sonucu metrede bırakmak.)",
      ],
      en: [
        "The tension in the string equals the weight of the hanging mass: F = M · g = {M} · 10 = {=M*10} N.",
        "Mass per unit length (convert the mass to kilograms): μ = m / L = {=m/1000} kg / {L} m = {mu} kg/m.",
        "Wave speed on the string: υ = √(F / μ) = √({=M*10} / {mu}) = √{=v*v} = {v} m/s.",
        "The generator sets the frequency: λ = υ / f = {v} / {f} = {=v/f} m.",
        "Convert to centimetres: λ = {=v/f} · 100 = {lam} cm. (Common mistakes: using M instead of F; using the total mass of the piece instead of μ; leaving the result in metres.)",
      ],
      de: [
        "Die Spannkraft der Schnur ist gleich der Gewichtskraft des angehängten Körpers: F = M · g = {M} · 10 = {=M*10} N.",
        "Masse pro Länge (Masse in Kilogramm umrechnen): μ = m / L = {=m/1000} kg / {L} m = {mu} kg/m.",
        "Wellengeschwindigkeit auf der Schnur: υ = √(F / μ) = √({=M*10} / {mu}) = √{=v*v} = {v} m/s.",
        "Die Frequenz gibt der Erzeuger vor: λ = υ / f = {v} / {f} = {=v/f} m.",
        "In Zentimeter umrechnen: λ = {=v/f} · 100 = {lam} cm. (Häufige Fehler: M statt F einsetzen; die Gesamtmasse des Stücks statt μ verwenden; das Ergebnis in Metern stehen lassen.)",
      ],
    },
    "fiz10-dalga-su-derinlik-sekil": {
      tr: [
        "Dalga boyu, ardışık iki tepe (iki düz çizgi) arasındaki uzaklıktır; bir tepe ile ondan sonraki çukur arası yarım dalga boyudur.",
        "Şekilde K bölgesinde ardışık iki tepe arası {nK} kare: λ<sub>K</sub> = {nK} · {c} = {=nK*c} cm. L bölgesinde {nL} kare: λ<sub>L</sub> = {nL} · {c} = {=nL*c} cm.",
        "Dalgalar bir bölgeden öbürüne geçerken frekans değişmez. {if:mode|K bölgesinden frekansı bul: f = υ<sub>K</sub> / λ<sub>K</sub> = {vK} / {=nK*c} = {f} Hz.|Frekans, üretecin frekansı olan {f} Hz'dir.}",
        "υ<sub>L</sub> = λ<sub>L</sub> · f = {=nL*c} · {f} = {vL} cm/s. (L bölgesi K'ye göre daha {if:nL < nK|sığdır: dalgalar yavaşlamış, dalga boyu kısalmıştır|derindir: dalgalar hızlanmış, dalga boyu uzamıştır}.)",
      ],
      en: [
        "The wavelength is the distance between two neighbouring crests (two solid lines); a crest and the next trough are half a wavelength apart.",
        "In region K two neighbouring crests are {nK} squares apart: λ<sub>K</sub> = {nK} · {c} = {=nK*c} cm. In region L: {nL} squares, λ<sub>L</sub> = {nL} · {c} = {=nL*c} cm.",
        "When waves pass from one region to the other the frequency does not change. {if:mode|Find it from region K: f = υ<sub>K</sub> / λ<sub>K</sub> = {vK} / {=nK*c} = {f} Hz.|It is the generator frequency, {f} Hz.}",
        "υ<sub>L</sub> = λ<sub>L</sub> · f = {=nL*c} · {f} = {vL} cm/s. (Region L is {if:nL < nK|shallower than K: the waves have slowed down and the wavelength is shorter|deeper than K: the waves have sped up and the wavelength is longer}.)",
      ],
      de: [
        "Die Wellenlänge ist der Abstand zweier benachbarter Berge (zweier durchgezogener Linien); zwischen einem Berg und dem nächsten Tal liegt eine halbe Wellenlänge.",
        "Im Bereich K liegen zwei benachbarte Berge {nK} Kästchen auseinander: λ<sub>K</sub> = {nK} · {c} = {=nK*c} cm. Im Bereich L: {nL} Kästchen, λ<sub>L</sub> = {nL} · {c} = {=nL*c} cm.",
        "Beim Übergang von einem Bereich in den anderen ändert sich die Frequenz nicht. {if:mode|Aus dem Bereich K: f = υ<sub>K</sub> / λ<sub>K</sub> = {vK} / {=nK*c} = {f} Hz.|Sie ist die Erzeugerfrequenz {f} Hz.}",
        "υ<sub>L</sub> = λ<sub>L</sub> · f = {=nL*c} · {f} = {vL} cm/s. (Der Bereich L ist {if:nL < nK|flacher als K: die Wellen sind langsamer, die Wellenlänge kürzer|tiefer als K: die Wellen sind schneller, die Wellenlänge länger}.)",
      ],
    },
    "fiz10-dalga-ip-ek-yansima-yargi": {
      tr: [
        "İpteki dalga hızı υ = √(F / μ); μ'yü kg/m'ye çevir. K ipinde υ<sub>K</sub> = √({F} / {=muK/1000}) = {vK} m/s, L ipinde υ<sub>L</sub> = √({F} / {=muL/1000}) = {vL} m/s. Atma {if:yon|ince K ipinden kalın L ipine|kalın L ipinden ince K ipine} gidiyor.",
        "Yansıma: {if:yon|kalın ip ince ip için sabit uç gibi davranır, yansıyan atma ters döner (çukur olur)|ince ip kalın ip için serbest uç gibi davranır, yansıyan atma ters dönmez (tepe kalır)}. I. yargı {if:s1 == yon|doğrudur|yanlıştır}.",
        "İletilen atma her zaman tepe biçiminde kalır ve öbür ipin hızıyla ilerler: {vT} m/s (gelen atmanın hızı {vI} m/s idi). II. yargı {if:s2|doğrudur|yanlıştır}.",
        "Atma ek noktasından aynı sürede geçer; genişlik = hız × süre olduğundan genişlik hızla doğru orantılıdır: {wI} · {vT} / {vI} = {wT} cm. III. yargı {if:s3|doğrudur|yanlıştır}.",
      ],
      en: [
        "The wave speed on a rope is υ = √(F / μ); convert μ to kg/m. On K: υ<sub>K</sub> = √({F} / {=muK/1000}) = {vK} m/s, on L: υ<sub>L</sub> = √({F} / {=muL/1000}) = {vL} m/s. The pulse goes {if:yon|from the thin rope K to the thick rope L|from the thick rope L to the thin rope K}.",
        "Reflection: {if:yon|for the thin rope the thick rope acts like a fixed end, so the reflected pulse is inverted (a trough)|for the thick rope the thin rope acts like a free end, so the reflected pulse is not inverted (a crest)}. Statement I is {if:s1 == yon|true|false}.",
        "The transmitted pulse stays a crest and moves with the speed of the other rope: {vT} m/s (the incident pulse moved at {vI} m/s). Statement II is {if:s2|true|false}.",
        "The pulse takes the same time to pass the joint; width = speed × time, so the width is proportional to the speed: {wI} · {vT} / {vI} = {wT} cm. Statement III is {if:s3|true|false}.",
      ],
      de: [
        "Die Wellengeschwindigkeit auf einem Seil ist υ = √(F / μ); μ in kg/m umrechnen. Auf K: υ<sub>K</sub> = √({F} / {=muK/1000}) = {vK} m/s, auf L: υ<sub>L</sub> = √({F} / {=muL/1000}) = {vL} m/s. Der Puls läuft {if:yon|vom dünnen Seil K zum dicken Seil L|vom dicken Seil L zum dünnen Seil K}.",
        "Reflexion: {if:yon|für das dünne Seil wirkt das dicke wie ein festes Ende, der reflektierte Puls ist umgekehrt (ein Tal)|für das dicke Seil wirkt das dünne wie ein freies Ende, der reflektierte Puls ist nicht umgekehrt (ein Berg)}. Aussage I ist {if:s1 == yon|richtig|falsch}.",
        "Der übertragene Puls bleibt ein Berg und läuft mit der Geschwindigkeit des anderen Seils: {vT} m/s (der einlaufende Puls hatte {vI} m/s). Aussage II ist {if:s2|richtig|falsch}.",
        "Der Puls braucht für den Durchgang durch die Verbindung dieselbe Zeit; Breite = Geschwindigkeit × Zeit, also ist die Breite proportional zur Geschwindigkeit: {wI} · {vT} / {vI} = {wT} cm. Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz10-dalga-hiz-dalgaboyu-periyot-degisim": {
      tr: [
        "Yayılma hızını yalnız ortam belirler (ipte gerilme ve birim uzunluğun kütlesi, su dalgasında derinlik, ses ve ışıkta maddenin türü). Frekansı ve periyodu yalnız kaynak belirler; dalga bir ortamdan öbürüne geçerken frekans değişmez.",
        "{if:sc == 2 or sc == 7 or sc == 9 or sc == 10|Ortam aynı kaldığından yayılma hızı değişmez. Kaynağın frekansı {if:fA > fB|artar, periyot (T = 1 / f) azalır|azalır, periyot (T = 1 / f) artar}.|Kaynak aynı kaldığından frekans ve periyot değişmez. Ortam değiştiği için yayılma hızı {if:vA > vB|artar|azalır}{if:sc == 1 or sc == 6| (ipte υ = √(F / μ): gerilme büyüdükçe hız artar)|}{if:sc == 3| (ses suda havadakinden çok daha hızlı yayılır)|}{if:sc == 5| (ışık camda havadakinden yavaştır)|}{if:sc == 4 or sc == 8| (su dalgaları sığ suda yavaşlar)|}.}",
        "λ = υ / f = υ · T bağıntısına göre dalga boyu {if:vA / fA > vB / fB|artar|azalır}. Sonuç: hız {if:vA > vB|artar|{if:vA < vB|azalır|değişmez}}, dalga boyu {if:vA / fA > vB / fB|artar|azalır}, periyot {if:fA < fB|artar|{if:fA > fB|azalır|değişmez}}.",
      ],
      en: [
        "The wave speed is set only by the medium (tension and mass per unit length for a rope, depth for water waves, the material for sound and light). The frequency and the period are set only by the source; the frequency does not change when a wave passes into another medium.",
        "{if:sc == 2 or sc == 7 or sc == 9 or sc == 10|The medium is unchanged, so the wave speed stays the same. The source frequency {if:fA > fB|increases, so the period (T = 1 / f) decreases|decreases, so the period (T = 1 / f) increases}.|The source is unchanged, so the frequency and the period stay the same. The medium changes, so the wave speed {if:vA > vB|increases|decreases}{if:sc == 1 or sc == 6| (on a rope υ = √(F / μ): more tension, more speed)|}{if:sc == 3| (sound travels much faster in water than in air)|}{if:sc == 5| (light is slower in glass than in air)|}{if:sc == 4 or sc == 8| (water waves are slower in shallow water)|}.}",
        "From λ = υ / f = υ · T the wavelength {if:vA / fA > vB / fB|increases|decreases}. Result: speed {if:vA > vB|increases|{if:vA < vB|decreases|no change}}, wavelength {if:vA / fA > vB / fB|increases|decreases}, period {if:fA < fB|increases|{if:fA > fB|decreases|no change}}.",
      ],
      de: [
        "Die Ausbreitungsgeschwindigkeit hängt nur vom Medium ab (Spannkraft und Masse pro Länge beim Seil, Wassertiefe bei Wasserwellen, der Stoff bei Schall und Licht). Frequenz und Periode legt nur die Quelle fest; beim Übergang in ein anderes Medium ändert sich die Frequenz nicht.",
        "{if:sc == 2 or sc == 7 or sc == 9 or sc == 10|Das Medium bleibt gleich, also bleibt die Ausbreitungsgeschwindigkeit gleich. Die Frequenz der Quelle {if:fA > fB|steigt, die Periode (T = 1 / f) sinkt|sinkt, die Periode (T = 1 / f) steigt}.|Die Quelle bleibt gleich, also bleiben Frequenz und Periode gleich. Das Medium ändert sich, daher {if:vA > vB|steigt|sinkt} die Ausbreitungsgeschwindigkeit{if:sc == 1 or sc == 6| (beim Seil υ = √(F / μ): mehr Spannung, mehr Geschwindigkeit)|}{if:sc == 3| (Schall ist in Wasser viel schneller als in Luft)|}{if:sc == 5| (Licht ist in Glas langsamer als in Luft)|}{if:sc == 4 or sc == 8| (Wasserwellen sind im flachen Wasser langsamer)|}.}",
        "Nach λ = υ / f = υ · T {if:vA / fA > vB / fB|nimmt die Wellenlänge zu|nimmt die Wellenlänge ab}. Ergebnis: Geschwindigkeit {if:vA > vB|nimmt zu|{if:vA < vB|nimmt ab|bleibt gleich}}, Wellenlänge {if:vA / fA > vB / fB|nimmt zu|nimmt ab}, Periode {if:fA < fB|nimmt zu|{if:fA > fB|nimmt ab|bleibt gleich}}.",
      ],
    },
  });
})();
