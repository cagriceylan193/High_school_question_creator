// FİZİK · Dalgalar — çeşitlendirilmiş şablonlar: makaralı ip düzeneğinde dalga boyu (çok adımlı),
//   dalga leğeninde derinlik değişimi (şekilli), ince–kalın ip ekinde yansıma ve iletim (yargı),
//   ortam/kaynak değişiminde hız–dalga boyu–periyot (λ = υ·T ile tutarlı üçlü seçenekler), çift kaynakta girişim (yazılı).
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
    scenarios: [
      {}, // 1: laboratuvar makarası
      { // 2: öğretmen gösteri düzeneği
        text: T(
          "Bir fizik öğretmeni sınıfta, bir ucu titreşim üretecine bağlı yatay bir ipin öbür ucunu sürtünmesiz bir makaradan geçirip ucuna {M} kg kütleli bir cisim asıyor (şekil). Aynı ipten kesilen {L} m uzunluğundaki parçanın kütlesi {m} g çıkıyor. Üreteç ipi {f} Hz ile titreştirdiğine göre ipteki dalgaların dalga boyu kaç cm'dir? (g = 10 m/s²; ipin kütlesi asılı cismin kütlesi yanında önemsizdir.)",
          "In class, a physics teacher passes the free end of a horizontal string, whose other end is attached to a vibration generator, over a frictionless pulley and hangs a {M} kg mass from it (figure). A {L} m piece cut from the same string has a mass of {m} g. The generator vibrates the string at {f} Hz. What is the wavelength of the waves on the string, in cm? (g = 10 m/s²; the string's mass is negligible compared with the hanging mass.)",
          "Im Unterricht führt eine Physiklehrerin das freie Ende einer waagerechten Schnur, deren anderes Ende an einem Schwingungserzeuger hängt, über eine reibungsfreie Rolle und hängt eine Masse von {M} kg daran (Abbildung). Ein {L} m langes Stück derselben Schnur hat die Masse {m} g. Der Erzeuger regt die Schnur mit {f} Hz an. Wie groß ist die Wellenlänge auf der Schnur in cm? (g = 10 m/s²; die Schnurmasse ist gegenüber der angehängten Masse vernachlässigbar.)"),
      },
      { // 3: öğrenci projesi
        text: T(
          "Bir öğrenci, proje ödevi için yatay bir ipin bir ucunu titreşim üretecine, öbür ucunu ise sürtünmesiz bir makaradan geçirerek {M} kg kütleli bir ağırlığa bağlıyor (şekil). İpten kesilen {L} m'lik bir parçanın kütlesi {m} g'dır. Üreteç {f} Hz ile çalıştığında ipte oluşan dalgaların dalga boyu kaç cm'dir? (g = 10 m/s²; ipin kütlesi ağırlığın yanında önemsizdir.)",
          "For a project, a student attaches one end of a horizontal string to a vibration generator and passes the other end over a frictionless pulley to a {M} kg weight (figure). A {L} m piece cut from the string has a mass of {m} g. When the generator runs at {f} Hz, what is the wavelength of the waves on the string, in cm? (g = 10 m/s²; the string's mass is negligible compared with the weight.)",
          "Für ein Projekt befestigt ein Schüler das eine Ende einer waagerechten Schnur an einem Schwingungserzeuger und führt das andere Ende über eine reibungsfreie Rolle zu einem Gewicht von {M} kg (Abbildung). Ein {L} m langes Stück der Schnur hat die Masse {m} g. Wie groß ist die Wellenlänge auf der Schnur in cm, wenn der Erzeuger mit {f} Hz läuft? (g = 10 m/s²; die Schnurmasse ist gegenüber dem Gewicht vernachlässigbar.)"),
      },
      { // 4: müze/bilim merkezi
        text: T(
          "Bir bilim merkezindeki dalga deneyinde, yatay gerilmiş bir ipin bir ucu titreşim üretecine bağlıdır; öbür ucu sürtünmesiz bir makaradan geçip {M} kg'lık bir kütleyi taşır (şekil). Aynı ipin {L} m'lik parçasının kütlesi {m} g olarak ölçülmüştür. Üreteç ipi {f} Hz frekansla sallıyor. İpteki dalgaların dalga boyu kaç cm'dir? (g = 10 m/s²; ipin kütlesi asılı kütlenin yanında önemsizdir.)",
          "In a wave exhibit at a science centre, a horizontal taut string has one end attached to a vibration generator; the other end passes over a frictionless pulley and carries a {M} kg mass (figure). A {L} m piece of the same string has a measured mass of {m} g. The generator shakes the string at {f} Hz. What is the wavelength of the waves on the string, in cm? (g = 10 m/s²; the string's mass is negligible compared with the hanging mass.)",
          "Bei einem Wellenexperiment in einem Science Center ist eine waagerecht gespannte Schnur mit einem Ende an einem Schwingungserzeuger befestigt; das andere Ende läuft über eine reibungsfreie Rolle und trägt eine Masse von {M} kg (Abbildung). Ein {L} m langes Stück derselben Schnur hat die Masse {m} g. Der Erzeuger schüttelt die Schnur mit {f} Hz. Wie groß ist die Wellenlänge auf der Schnur in cm? (g = 10 m/s²; die Schnurmasse ist gegenüber der angehängten Masse vernachlässigbar.)"),
      },
      { // 5: üniversite deney seti
        text: T(
          "Bir deney setinde bir tel, bir ucu titreştiriciye bağlı olacak biçimde yatay gerilmiş; öbür ucu sürtünmesiz bir makaradan geçirilerek {M} kg kütleli bir cisme bağlanmıştır (şekil). Telden kesilen {L} m uzunluğundaki parçanın kütlesi {m} g'dır. Titreştirici {f} Hz frekansla çalışırken tel üzerindeki dalgaların dalga boyu kaç cm'dir? (g = 10 m/s²; telin kütlesi asılı cismin yanında önemsizdir.)",
          "In an experiment kit, a wire is stretched horizontally with one end attached to a vibrator; the other end passes over a frictionless pulley and is tied to a {M} kg object (figure). A {L} m piece cut from the wire has a mass of {m} g. With the vibrator running at {f} Hz, what is the wavelength of the waves on the wire, in cm? (g = 10 m/s²; the wire's mass is negligible compared with the hanging object.)",
          "In einem Versuchsaufbau ist ein Draht waagerecht gespannt, ein Ende am Vibrator befestigt; das andere läuft über eine reibungsfreie Rolle und ist an einen Körper von {M} kg gebunden (Abbildung). Ein {L} m langes Stück des Drahts hat die Masse {m} g. Wie groß ist die Wellenlänge auf dem Draht in cm, wenn der Vibrator mit {f} Hz läuft? (g = 10 m/s²; die Drahtmasse ist gegenüber dem angehängten Körper vernachlässigbar.)"),
      },
    ],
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
      d3: "nL * f",                         // kare sayısı dalga boyu sanıldı, kare kenarı (c) ile çarpılmadı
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
    scenarios: [
      {}, // 1: dalga leğeni
      { // 2: liman modeli
        text: T(
          "Bir liman maketinde derinlikleri farklı K ve L bölgeleri vardır. K bölgesinde üretilen doğrusal su dalgaları L bölgesine geçiyor; dalgaların üstten görünüşü şekildeki gibidir. Mavi düz çizgiler dalga tepelerini, kesikli çizgiler dalga çukurlarını gösteriyor. {if:mode|K bölgesinde dalgaların yayılma hızı {vK} cm/s|Dalga üretecinin frekansı {f} Hz} ve şekildeki bir karenin kenar uzunluğu {c} cm olduğuna göre dalgaların L bölgesindeki yayılma hızı kaç cm/s'dir?",
          "A harbour model has two regions, K and L, of different depths. Straight water waves produced in region K pass into region L; the top view is shown. The solid blue lines are crests and the dashed lines are troughs. {if:mode|The waves travel at {vK} cm/s in region K|The generator frequency is {f} Hz} and each grid square has a side of {c} cm. What is the speed of the waves in region L, in cm/s?",
          "Ein Hafenmodell hat zwei Bereiche K und L mit unterschiedlicher Tiefe. Im Bereich K erzeugte gerade Wasserwellen laufen in den Bereich L; die Draufsicht ist abgebildet. Blaue durchgezogene Linien sind Wellenberge, gestrichelte Wellentäler. {if:mode|Im Bereich K breiten sich die Wellen mit {vK} cm/s aus|Die Frequenz des Erzeugers beträgt {f} Hz}, und ein Kästchen hat die Seitenlänge {c} cm. Wie groß ist die Geschwindigkeit der Wellen im Bereich L in cm/s?"),
      },
      { // 3: yüzme havuzu
        text: T(
          "Bir yüzme havuzunun sığ ve derin kısımları K ve L olarak adlandırılıyor. Bir dalga üreteciyle K kısmında oluşturulan doğrusal su dalgaları L kısmına geçiyor; dalgaların üstten görünüşü şekildeki gibidir. Mavi düz çizgiler dalga tepelerini, kesikli çizgiler dalga çukurlarını gösteriyor. {if:mode|K kısmında dalgaların yayılma hızı {vK} cm/s|Dalga üretecinin frekansı {f} Hz} ve şekildeki bir karenin kenar uzunluğu {c} cm olduğuna göre dalgaların L kısmındaki hızı kaç cm/s'dir?",
          "The shallow and deep parts of a swimming pool are called K and L. Straight water waves made in part K by a wave generator pass into part L; the top view is shown. The solid blue lines are crests and the dashed lines are troughs. {if:mode|The waves travel at {vK} cm/s in part K|The generator frequency is {f} Hz} and each grid square has a side of {c} cm. What is the speed of the waves in part L, in cm/s?",
          "Der flache und der tiefe Teil eines Schwimmbeckens heißen K und L. Mit einem Wellenerzeuger in Teil K erzeugte gerade Wasserwellen laufen in Teil L; die Draufsicht ist abgebildet. Blaue durchgezogene Linien sind Wellenberge, gestrichelte Wellentäler. {if:mode|In Teil K breiten sich die Wellen mit {vK} cm/s aus|Die Frequenz des Erzeugers beträgt {f} Hz}, und ein Kästchen hat die Seitenlänge {c} cm. Wie groß ist die Geschwindigkeit der Wellen in Teil L in cm/s?"),
      },
      { // 4: göl / sualtı set
        text: T(
          "Bir gölün kıyıya yakın kesiminde, derinliği değişen K ve L bölgeleri bulunuyor. Rüzgârla K bölgesinde oluşan doğrusal su dalgaları L bölgesine ilerliyor; bir insansız hava aracından çekilen dalga görüntüsü şekildeki gibidir. Mavi düz çizgiler dalga tepelerini, kesikli çizgiler dalga çukurlarını gösteriyor. {if:mode|K bölgesinde dalgaların yayılma hızı {vK} cm/s|Dalgaların frekansı {f} Hz} ve şekildeki bir karenin kenarı {c} cm olduğuna göre dalgaların L bölgesindeki hızı kaç cm/s'dir?",
          "Near the shore of a lake there are regions K and L of different depth. Straight water waves formed by the wind in region K travel into region L; an image taken from a drone is shown. The solid blue lines are crests and the dashed lines are troughs. {if:mode|The waves travel at {vK} cm/s in region K|The wave frequency is {f} Hz} and each grid square has a side of {c} cm. What is the speed of the waves in region L, in cm/s?",
          "In Ufernähe eines Sees gibt es die Bereiche K und L mit unterschiedlicher Tiefe. Vom Wind im Bereich K erzeugte gerade Wasserwellen laufen in den Bereich L; eine Drohnenaufnahme ist abgebildet. Blaue durchgezogene Linien sind Wellenberge, gestrichelte Wellentäler. {if:mode|Im Bereich K breiten sich die Wellen mit {vK} cm/s aus|Die Wellenfrequenz beträgt {f} Hz}, und ein Kästchen hat die Seitenlänge {c} cm. Wie groß ist die Geschwindigkeit der Wellen im Bereich L in cm/s?"),
      },
      { // 5: akvaryum
        text: T(
          "Bir büyük akvaryumun tabanına yerleştirilen bir plaka nedeniyle K ve L bölgelerinin su derinliği farklıdır. Bir titreşim çubuğuyla K bölgesinde üretilen doğrusal su dalgaları L bölgesine geçiyor; üstten görünüş şekildeki gibidir. Mavi düz çizgiler dalga tepelerini, kesikli çizgiler dalga çukurlarını gösteriyor. {if:mode|K bölgesinde dalgaların yayılma hızı {vK} cm/s|Çubuğun titreşim frekansı {f} Hz} ve şekildeki bir karenin kenarı {c} cm olduğuna göre dalgaların L bölgesindeki yayılma hızı kaç cm/s'dir?",
          "Because of a plate placed on the floor of a large aquarium, regions K and L have different water depths. Straight water waves made in region K by a vibrating rod pass into region L; the top view is shown. The solid blue lines are crests and the dashed lines are troughs. {if:mode|The waves travel at {vK} cm/s in region K|The rod vibrates at {f} Hz} and each grid square has a side of {c} cm. What is the speed of the waves in region L, in cm/s?",
          "Durch eine Platte am Boden eines großen Aquariums haben die Bereiche K und L unterschiedliche Wassertiefen. Mit einem Schwingstab im Bereich K erzeugte gerade Wasserwellen laufen in den Bereich L; die Draufsicht ist abgebildet. Blaue durchgezogene Linien sind Wellenberge, gestrichelte Wellentäler. {if:mode|Im Bereich K breiten sich die Wellen mit {vK} cm/s aus|Der Stab schwingt mit {f} Hz}, und ein Kästchen hat die Seitenlänge {c} cm. Wie groß ist die Geschwindigkeit der Wellen im Bereich L in cm/s?"),
      },
    ],
  });

  // ---------- 3) İnce–kalın ip ekinde yansıma ve iletim (yargı) ----------
  // yon = 1: atma ince K ipinden kalın L ipine gidiyor · yon = 0: kalın L ipinden ince K ipine.
  // s2 = 0: yargıda iletilen hız yerine gelen hız yazılır ("hız değişmez" yanılgısı);
  // s3 = 0: genişlik hızla ters orantılı sanılarak yazılır.
  // Havuz 4 yargı: P1 yansıma, P2 iletilen hız, P3 genişlik, P4 (q4 = 0: periyodik dalgada frekans
  // korunur · q4 = 1: yansıyan genlik küçülür). om = gösterilmeyen yargı; kalan üçü sırayla I, II, III olur.
  const P1 = T("Ek noktasından yansıyan atma {if:s1|çukur biçimindedir (ters dönmüştür)|tepe biçimindedir (ters dönmemiştir)}.",
    "The pulse reflected at the joint is {if:s1|a trough (it is inverted)|a crest (it is not inverted)}.",
    "Der an der Verbindungsstelle reflektierte Puls ist {if:s1|ein Tal (er ist umgekehrt)|ein Berg (er ist nicht umgekehrt)}.");
  const P2 = T("Öbür ipe geçen (iletilen) atmanın hızı {=if(s2, vT, vI)} m/s olur.",
    "The pulse transmitted into the other rope travels at {=if(s2, vT, vI)} m/s.",
    "Der in das andere Seil übertragene Puls läuft mit {=if(s2, vT, vI)} m/s.");
  const P3 = T("İletilen atmanın ip boyunca kapladığı uzunluk (atma genişliği) {=if(s3, wT, wX)} cm olur.",
    "The length of rope occupied by the transmitted pulse (its width) is {=if(s3, wT, wX)} cm.",
    "Der übertragene Puls nimmt auf dem Seil eine Länge (Breite) von {=if(s3, wT, wX)} cm ein.");
  const P4 = T("{if:q4|Yansıyan atmanın genliği gelen atmanın genliğinden {if:s4|küçüktür|büyüktür}.|İpin ucu sürekli titreştirilip periyodik dalga üretilseydi, öbür ipe geçen dalganın frekansı gelen dalganın frekansından {if:s4|farklı olmazdı|farklı olurdu}.}",
    "{if:q4|The amplitude of the reflected pulse is {if:s4|smaller|greater} than that of the incident pulse.|If the end of the rope were vibrated continuously to make a periodic wave, the frequency of the wave transmitted into the other rope {if:s4|would be the same as|would differ from} that of the incident wave.}",
    "{if:q4|Die Amplitude des reflektierten Pulses ist {if:s4|kleiner|größer} als die des einlaufenden Pulses.|Würde das Seilende ständig zu einer periodischen Welle angeregt, {if:s4|wäre die Frequenz der übertragenen Welle gleich der|wäre die Frequenz der übertragenen Welle verschieden von der} Frequenz der einlaufenden Welle.}");
  const slot = (cond, a, b) => T(`{if:${cond}|${a.tr}|${b.tr}}`, `{if:${cond}|${a.en}|${b.en}}`, `{if:${cond}|${a.de}|${b.de}}`);
  add({
    id: "fiz10-dalga-ip-ek-yansima-yargi", grade: 10, level: 3,
    vars: {
      yon: { values: [0, 1] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] }, s4: { values: [0, 1] },
      om: { values: [1, 2, 3, 4] }, q4: { values: [0, 1] },
      t1: "if(s1 == yon, 1, 0)",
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
      "if(om == 1, 0, t1) + if(om == 2, 0, s2) + if(om == 3, 0, s3) + if(om == 4, 0, s4) >= 1",
      "vL == round(vL)", "wT == round(wT)", "wX == round(wX)", "wT >= 2", "wX >= 2", "wT <= 80", "wX <= 80",
      "abs(F * 100 - round(F * 100)) < 0.000001", "F >= 0.2", "F <= 20",
    ],
    statements: [
      { text: slot("om == 1", P2, P1), truth: "if(om == 1, s2, t1) == 1" },
      { text: slot("om <= 2", P3, P2), truth: "if(om <= 2, s3, s2) == 1" },
      { text: slot("om <= 3", P4, P3), truth: "if(om <= 3, s4, s3) == 1" },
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
    scenarios: [
      {}, // 1: uç uca bağlı iplerde atma
      { // 2: telefon hattı / kablo
        text: T(
          "Bir deney düzeneğinde ince K ipi ile kalın L ipinin birim uzunluklarının kütleleri sırasıyla {muK} g/m ve {muL} g/m'dir. İki ip uç uca bağlanmış ve büyüklüğü F = {F} N olan aynı kuvvetle gerilmiştir. {if:yon|K|L} ipinde oluşturulan, genişliği {wI} cm olan tepe biçimli bir atma şekildeki gibi ek noktasına doğru ilerliyor. Atma ek noktasına ulaştığında bir kısmı yansıyor, bir kısmı öbür ipe geçiyor. Buna göre,",
          "In an experiment, the thin wire K and the thick wire L have masses per unit length of {muK} g/m and {muL} g/m. The two wires are joined end to end and stretched with the same force of magnitude F = {F} N. A crest-shaped pulse {wI} cm wide, created on wire {if:yon|K|L}, travels towards the joint as shown. At the joint part of the pulse is reflected and part passes into the other wire.",
          "In einem Versuch haben der dünne Draht K und der dicke Draht L die Massen pro Länge {muK} g/m und {muL} g/m. Beide Drähte sind verbunden und mit derselben Kraft vom Betrag F = {F} N gespannt. Ein auf dem Draht {if:yon|K|L} erzeugter bergförmiger Puls der Breite {wI} cm läuft wie abgebildet auf die Verbindungsstelle zu. Dort wird ein Teil reflektiert, ein Teil läuft in den anderen Draht weiter."),
      },
      { // 3: halat gösterisi
        text: T(
          "Bir bilim şenliğinde ince K ipi ile kalın L ipi uç uca bağlanmış; birim uzunluklarının kütleleri sırasıyla {muK} g/m ve {muL} g/m'dir. İpler büyüklüğü F = {F} N olan aynı kuvvetle gerilmiştir. {if:yon|K|L} ipinde bir görevli tarafından oluşturulan, genişliği {wI} cm olan tepe biçimli bir atma şekildeki gibi ek noktasına doğru ilerliyor. Atma ek noktasına ulaştığında bir kısmı yansıyor, bir kısmı öbür ipe geçiyor. Buna göre,",
          "At a science fair, a thin rope K and a thick rope L are tied end to end, with masses per unit length of {muK} g/m and {muL} g/m. The ropes are stretched with the same force of magnitude F = {F} N. A crest-shaped pulse {wI} cm wide, made by an attendant on rope {if:yon|K|L}, travels towards the joint as shown. At the joint part of the pulse is reflected and part passes into the other rope.",
          "Auf einem Wissenschaftsfest sind ein dünnes Seil K und ein dickes Seil L verbunden; ihre Massen pro Länge betragen {muK} g/m und {muL} g/m. Beide Seile sind mit derselben Kraft vom Betrag F = {F} N gespannt. Ein von einem Betreuer auf dem Seil {if:yon|K|L} erzeugter bergförmiger Puls der Breite {wI} cm läuft wie abgebildet auf die Verbindungsstelle zu. Dort wird ein Teil reflektiert, ein Teil läuft in das andere Seil weiter."),
      },
      { // 4: gitar teli / müzik
        text: T(
          "Bir müzik aletinin ince K ipi ile kalın L ipi uç uca eklenmiş; birim uzunluklarının kütleleri sırasıyla {muK} g/m ve {muL} g/m'dir. İpler büyüklüğü F = {F} N olan aynı kuvvetle gerilmiştir. {if:yon|K|L} ipinde parmakla oluşturulan, genişliği {wI} cm olan tepe biçimli bir atma şekildeki gibi ek noktasına doğru ilerliyor. Atma ek noktasına ulaştığında bir kısmı yansıyor, bir kısmı öbür ipe geçiyor. Buna göre,",
          "A thin string K and a thick string L of a musical instrument are joined end to end, with masses per unit length of {muK} g/m and {muL} g/m. The strings are stretched with the same force of magnitude F = {F} N. A crest-shaped pulse {wI} cm wide, made by a finger on string {if:yon|K|L}, travels towards the joint as shown. At the joint part of the pulse is reflected and part passes into the other string.",
          "Eine dünne Saite K und eine dicke Saite L eines Musikinstruments sind verbunden; ihre Massen pro Länge betragen {muK} g/m und {muL} g/m. Beide Saiten sind mit derselben Kraft vom Betrag F = {F} N gespannt. Ein mit dem Finger auf der Saite {if:yon|K|L} erzeugter bergförmiger Puls der Breite {wI} cm läuft wie abgebildet auf die Verbindungsstelle zu. Dort wird ein Teil reflektiert, ein Teil läuft in die andere Saite weiter."),
      },
      { // 5: laboratuvar ipi (gergin ipler, öğrenci)
        text: T(
          "Bir okul laboratuvarında ince K ipi ile kalın L ipi uç uca bağlanmış; birim uzunluklarının kütleleri sırasıyla {muK} g/m ve {muL} g/m'dir. İpler büyüklüğü F = {F} N olan aynı kuvvetle gerilmiştir. Bir öğrenci {if:yon|K|L} ipinde, genişliği {wI} cm olan tepe biçimli bir atma oluşturuyor; atma şekildeki gibi ek noktasına doğru ilerliyor. Atma ek noktasına ulaştığında bir kısmı yansıyor, bir kısmı öbür ipe geçiyor. Buna göre,",
          "In a school lab, a thin string K and a thick string L are tied end to end, with masses per unit length of {muK} g/m and {muL} g/m. The strings are stretched with the same force of magnitude F = {F} N. A student makes a crest-shaped pulse {wI} cm wide on string {if:yon|K|L}, which travels towards the joint as shown. At the joint part of the pulse is reflected and part passes into the other string.",
          "In einem Schullabor sind eine dünne Schnur K und eine dicke Schnur L verknotet; ihre Massen pro Länge betragen {muK} g/m und {muL} g/m. Beide Schnüre sind mit derselben Kraft vom Betrag F = {F} N gespannt. Ein Schüler erzeugt auf der Schnur {if:yon|K|L} einen bergförmigen Puls der Breite {wI} cm, der wie abgebildet auf die Verbindungsstelle zuläuft. Dort wird ein Teil reflektiert, ein Teil läuft in die andere Schnur weiter."),
      },
    ],
  });

  // ---------- 4) Kaynak ya da ortam değişince hız, dalga boyu, periyot (üçlü seçenekler) ----------
  // Seçenekler "hız / dalga boyu / periyot" üçlüleridir (u = artar, d = azalır, s = değişmez).
  // Tüm seçenekler λ = υ·T ile tutarlıdır (13 tutarlı üçlü: sss suu sdd uus dds uuu ddd uud udd usd duu ddu dsu);
  // yanlışlar gerçek yanılgılardan seçilir: hız frekansla değişir, dalga boyu sabit kalır, periyot ortamla değişir.
  // p < q; k, a, g: birlikte değişen gerilme ve frekans senaryoları için.
  const W3 = { tr: { u: "Artar", d: "Azalır", s: "Değişmez" }, en: { u: "Increases", d: "Decreases", s: "No change" }, de: { u: "Nimmt zu", d: "Nimmt ab", s: "Bleibt gleich" } };
  const trip = (k) => T(...["tr", "en", "de"].map((l) => k.split("").map((c) => W3[l][c]).join(" / ")));
  const RULE = T(
    "Yayılma hızını yalnız ortam belirler (ipte gerilme ve birim uzunluğun kütlesi: υ = √(F / μ); su dalgasında derinlik; ses ve ışıkta maddenin türü). Frekansı ve periyodu (T = 1 / f) yalnız kaynak belirler; dalga başka ortama geçerken frekans değişmez. Genlik ikisini de etkilemez.",
    "The wave speed is set only by the medium (for a rope tension and mass per unit length: υ = √(F / μ); depth for water waves; the material for sound and light). The frequency and the period (T = 1 / f) are set only by the source; the frequency does not change when a wave enters another medium. The amplitude affects neither.",
    "Die Ausbreitungsgeschwindigkeit hängt nur vom Medium ab (beim Seil Spannkraft und Masse pro Länge: υ = √(F / μ); bei Wasserwellen die Tiefe; bei Schall und Licht der Stoff). Frequenz und Periode (T = 1 / f) legt nur die Quelle fest; beim Übergang in ein anderes Medium ändert sich die Frequenz nicht. Die Amplitude beeinflusst beides nicht.",
  );
  // [senaryo, doğru üçlü, yanlış üçlüler (yanılgı sırasıyla), ortam değişimi mi, gerekçe]
  const SC = [
    [T("Gergin bir ipte dalga üreteci aynı frekansla çalışırken ipin gerilme kuvveti {=10*p} N değerinden {=10*q} N değerine çıkarılıyor.", "A wave generator keeps running at the same frequency on a taut rope while the tension in the rope is raised from {=10*p} N to {=10*q} N.", "Ein Wellenerzeuger läuft mit gleicher Frequenz an einem gespannten Seil weiter, während die Seilspannung von {=10*p} N auf {=10*q} N erhöht wird."),
      "uus", ["usd", "uuu", "uud", "sss", "udd"], 0,
      T("Gerilme arttığından hız artar (√({=q}/{=p}) katı); frekans aynı kaldığından periyot değişmez; λ = υ · T artar.", "The tension rises, so the speed rises (by a factor √({=q}/{=p})); the frequency is unchanged, so the period stays the same; λ = υ · T increases.", "Die Spannkraft steigt, also steigt die Geschwindigkeit (Faktor √({=q}/{=p})); die Frequenz bleibt, also bleibt die Periode; λ = υ · T nimmt zu.")],
    [T("Aynı gerilmedeki bir ipte dalga üretecinin frekansı {p} Hz değerinden {q} Hz değerine çıkarılıyor.", "On a rope kept at the same tension, the frequency of the wave generator is raised from {p} Hz to {q} Hz.", "Bei gleicher Seilspannung wird die Frequenz des Wellenerzeugers von {p} Hz auf {q} Hz erhöht."),
      "sdd", ["usd", "udd", "uud", "suu", "sss"], 0,
      T("Ortam aynı, hız değişmez (frekans artınca dalgalar hızlanmaz). Periyot 1/{p} s değerinden 1/{q} s değerine azalır; λ = υ · T azalır.", "Same medium, so the speed does not change (a higher frequency does not make the waves faster). The period drops from 1/{p} s to 1/{q} s; λ = υ · T decreases.", "Gleiches Medium, also bleibt die Geschwindigkeit (höhere Frequenz macht die Wellen nicht schneller). Die Periode sinkt von 1/{p} s auf 1/{q} s; λ = υ · T nimmt ab.")],
    [T("Bir hoparlörden çıkan {=100*q} Hz frekanslı ses dalgası havadan suya geçiyor.", "A {=100*q} Hz sound wave from a loudspeaker passes from air into water.", "Eine Schallwelle mit {=100*q} Hz aus einem Lautsprecher geht von Luft in Wasser über."),
      "uus", ["usd", "uuu", "dds", "ddu", "uud"], 1,
      T("Ses suda havadakinden çok daha hızlı yayılır (yaklaşık 340 m/s yerine 1500 m/s). Frekans {=100*q} Hz kalır, periyot değişmez; λ = υ · T artar.", "Sound travels much faster in water than in air (about 1500 m/s instead of 340 m/s). The frequency stays {=100*q} Hz, so the period is unchanged; λ = υ · T increases.", "Schall ist in Wasser viel schneller als in Luft (etwa 1500 m/s statt 340 m/s). Die Frequenz bleibt {=100*q} Hz, die Periode bleibt gleich; λ = υ · T nimmt zu.")],
    [T("Dalga leğeninde {=2*q} Hz frekansla üretilen doğrusal su dalgaları, derinliği {q} cm olan bölgeden derinliği {p} cm olan bölgeye geçiyor.", "In a ripple tank, straight water waves produced at {=2*q} Hz pass from a region {q} cm deep into a region {p} cm deep.", "In einer Wellenwanne laufen mit {=2*q} Hz erzeugte gerade Wasserwellen aus einem {q} cm tiefen in einen {p} cm tiefen Bereich."),
      "dds", ["dsu", "ddd", "uus", "ddu", "sdd"], 1,
      T("Su dalgaları sığ suda yavaşlar. Frekans üretecin frekansı ({=2*q} Hz) olarak kalır, periyot değişmez; λ = υ · T azalır.", "Water waves slow down in shallow water. The frequency stays at the generator frequency ({=2*q} Hz), so the period is unchanged; λ = υ · T decreases.", "Wasserwellen werden im flachen Wasser langsamer. Die Frequenz bleibt die Erzeugerfrequenz ({=2*q} Hz), die Periode bleibt gleich; λ = υ · T nimmt ab.")],
    [T("Havadaki dalga boyu {=380+30*p} nm olan tek renkli ışık havadan cama geçiyor.", "Monochromatic light with a wavelength of {=380+30*p} nm in air passes from air into glass.", "Einfarbiges Licht mit der Wellenlänge {=380+30*p} nm in Luft geht von Luft in Glas über."),
      "dds", ["dsu", "ddd", "uus", "sss", "ddu"], 1,
      T("Işık camda havadakinden yavaştır. Frekans (dolayısıyla renk ve periyot) değişmez; λ = υ · T azalır, yani camdaki dalga boyu {=380+30*p} nm değerinden küçüktür.", "Light is slower in glass than in air. The frequency (and so the colour and the period) does not change; λ = υ · T decreases, so the wavelength in glass is less than {=380+30*p} nm.", "Licht ist in Glas langsamer als in Luft. Die Frequenz (also Farbe und Periode) bleibt gleich; λ = υ · T nimmt ab, die Wellenlänge im Glas ist kleiner als {=380+30*p} nm.")],
    [T("Gergin bir ipte dalga üreteci aynı frekansla çalışırken ipin gerilme kuvveti {=10*q} N değerinden {=10*p} N değerine düşürülüyor.", "A wave generator keeps running at the same frequency on a taut rope while the tension in the rope is lowered from {=10*q} N to {=10*p} N.", "Ein Wellenerzeuger läuft mit gleicher Frequenz an einem gespannten Seil weiter, während die Seilspannung von {=10*q} N auf {=10*p} N verringert wird."),
      "dds", ["dsu", "ddd", "ddu", "sss", "duu"], 0,
      T("Gerilme azaldığından hız azalır; frekans aynı kaldığından periyot değişmez; λ = υ · T azalır.", "The tension drops, so the speed drops; the frequency is unchanged, so the period stays the same; λ = υ · T decreases.", "Die Spannkraft sinkt, also sinkt die Geschwindigkeit; die Frequenz bleibt, also bleibt die Periode; λ = υ · T nimmt ab.")],
    [T("Aynı gerilmedeki bir ipte dalga üretecinin frekansı {q} Hz değerinden {p} Hz değerine düşürülüyor.", "On a rope kept at the same tension, the frequency of the wave generator is lowered from {q} Hz to {p} Hz.", "Bei gleicher Seilspannung wird die Frequenz des Wellenerzeugers von {q} Hz auf {p} Hz verringert."),
      "suu", ["dsu", "duu", "ddu", "sdd", "sss"], 0,
      T("Ortam aynı, hız değişmez. Periyot 1/{q} s değerinden 1/{p} s değerine artar; λ = υ · T artar.", "Same medium, so the speed does not change. The period rises from 1/{q} s to 1/{p} s; λ = υ · T increases.", "Gleiches Medium, also bleibt die Geschwindigkeit. Die Periode steigt von 1/{q} s auf 1/{p} s; λ = υ · T nimmt zu.")],
    [T("Dalga leğeninde {=2*p} Hz frekansla üretilen doğrusal su dalgaları, derinliği {p} cm olan bölgeden derinliği {q} cm olan bölgeye geçiyor.", "In a ripple tank, straight water waves produced at {=2*p} Hz pass from a region {p} cm deep into a region {q} cm deep.", "In einer Wellenwanne laufen mit {=2*p} Hz erzeugte gerade Wasserwellen aus einem {p} cm tiefen in einen {q} cm tiefen Bereich."),
      "uus", ["usd", "uuu", "dds", "uud", "suu"], 1,
      T("Su dalgaları derin suda hızlanır. Frekans {=2*p} Hz kalır, periyot değişmez; λ = υ · T artar.", "Water waves speed up in deeper water. The frequency stays {=2*p} Hz, so the period is unchanged; λ = υ · T increases.", "Wasserwellen werden im tieferen Wasser schneller. Die Frequenz bleibt {=2*p} Hz, die Periode bleibt gleich; λ = υ · T nimmt zu.")],
    [T("Aynı gerilmedeki bir ipte dalga üretecinin periyodu {=p/10} s değerinden {=q/10} s değerine çıkarılıyor.", "On a rope kept at the same tension, the period of the wave generator is raised from {=p/10} s to {=q/10} s.", "Bei gleicher Seilspannung wird die Periode des Wellenerzeugers von {=p/10} s auf {=q/10} s vergrößert."),
      "suu", ["sdd", "dsu", "duu", "ddu", "uuu"], 0,
      T("Ortam aynı, hız değişmez. Periyot artıyor (frekans {=10/p:2} Hz değerinden {=10/q:2} Hz değerine azalıyor); λ = υ · T artar.", "Same medium, so the speed does not change. The period rises (the frequency falls from {=10/p:2} Hz to {=10/q:2} Hz); λ = υ · T increases.", "Gleiches Medium, also bleibt die Geschwindigkeit. Die Periode steigt (die Frequenz sinkt von {=10/p:2} Hz auf {=10/q:2} Hz); λ = υ · T nimmt zu.")],
    [T("Aynı gerilmedeki bir ipte dalga üretecinin periyodu {=q/10} s değerinden {=p/10} s değerine düşürülüyor.", "On a rope kept at the same tension, the period of the wave generator is lowered from {=q/10} s to {=p/10} s.", "Bei gleicher Seilspannung wird die Periode des Wellenerzeugers von {=q/10} s auf {=p/10} s verkleinert."),
      "sdd", ["suu", "usd", "udd", "uud", "ddd"], 0,
      T("Ortam aynı, hız değişmez. Periyot azalıyor (frekans artıyor); λ = υ · T azalır.", "Same medium, so the speed does not change. The period falls (the frequency rises); λ = υ · T decreases.", "Gleiches Medium, also bleibt die Geschwindigkeit. Die Periode sinkt (die Frequenz steigt); λ = υ · T nimmt ab.")],
    [T("Gergin bir ipin gerilme kuvveti {=10*g} N değerinden {=10*g*k*k} N değerine çıkarılırken dalga üretecinin frekansı da {a} Hz değerinden {=a*k} Hz değerine çıkarılıyor.", "The tension in a taut rope is raised from {=10*g} N to {=10*g*k*k} N while the generator frequency is raised from {a} Hz to {=a*k} Hz.", "Die Spannkraft eines gespannten Seils wird von {=10*g} N auf {=10*g*k*k} N erhöht, gleichzeitig die Erzeugerfrequenz von {a} Hz auf {=a*k} Hz."),
      "usd", ["uus", "sdd", "uud", "udd", "uuu"], 0,
      T("Gerilme {=k*k} katına çıktığından hız √{=k*k} = {k} katına çıkar. Periyot 1/{k} katına iner. λ = υ · T: {k} · (1/{k}) = 1 kat, dalga boyu değişmez.", "The tension becomes {=k*k} times as large, so the speed becomes √{=k*k} = {k} times as large. The period becomes 1/{k} as large. λ = υ · T: {k} · (1/{k}) = 1, the wavelength is unchanged.", "Die Spannkraft wird {=k*k}-mal so groß, also die Geschwindigkeit √{=k*k} = {k}-mal so groß. Die Periode wird 1/{k} so groß. λ = υ · T: {k} · (1/{k}) = 1, die Wellenlänge bleibt gleich.")],
    [T("Gergin bir ipin gerilme kuvveti {=10*g} N değerinden {=10*g*(k+1)*(k+1)} N değerine çıkarılırken dalga üretecinin frekansı da {a} Hz değerinden {=a*k} Hz değerine çıkarılıyor.", "The tension in a taut rope is raised from {=10*g} N to {=10*g*(k+1)*(k+1)} N while the generator frequency is raised from {a} Hz to {=a*k} Hz.", "Die Spannkraft eines gespannten Seils wird von {=10*g} N auf {=10*g*(k+1)*(k+1)} N erhöht, gleichzeitig die Erzeugerfrequenz von {a} Hz auf {=a*k} Hz."),
      "uud", ["usd", "udd", "uus", "sdd", "uuu"], 0,
      T("Gerilme {=(k+1)*(k+1)} katına çıktığından hız {=k+1} katına çıkar; periyot 1/{k} katına iner. λ = υ · T: {=k+1}/{k} kat, yani 1'den büyük; dalga boyu artar.", "The tension becomes {=(k+1)*(k+1)} times as large, so the speed becomes {=k+1} times as large; the period becomes 1/{k} as large. λ = υ · T: a factor {=k+1}/{k}, more than 1; the wavelength increases.", "Die Spannkraft wird {=(k+1)*(k+1)}-mal so groß, also die Geschwindigkeit {=k+1}-mal; die Periode wird 1/{k} so groß. λ = υ · T: Faktor {=k+1}/{k}, größer als 1; die Wellenlänge nimmt zu.")],
    [T("Gergin bir ipin gerilme kuvveti {=10*g} N değerinden {=10*g*k*k} N değerine çıkarılırken dalga üretecinin frekansı da {a} Hz değerinden {=a*(k+1)} Hz değerine çıkarılıyor.", "The tension in a taut rope is raised from {=10*g} N to {=10*g*k*k} N while the generator frequency is raised from {a} Hz to {=a*(k+1)} Hz.", "Die Spannkraft eines gespannten Seils wird von {=10*g} N auf {=10*g*k*k} N erhöht, gleichzeitig die Erzeugerfrequenz von {a} Hz auf {=a*(k+1)} Hz."),
      "udd", ["usd", "uud", "sdd", "uus", "ddd"], 0,
      T("Gerilme {=k*k} katına çıktığından hız {k} katına çıkar; periyot 1/{=k+1} katına iner. λ = υ · T: {k}/{=k+1} kat, yani 1'den küçük; dalga boyu azalır.", "The tension becomes {=k*k} times as large, so the speed becomes {k} times as large; the period becomes 1/{=k+1} as large. λ = υ · T: a factor {k}/{=k+1}, less than 1; the wavelength decreases.", "Die Spannkraft wird {=k*k}-mal so groß, also die Geschwindigkeit {k}-mal; die Periode wird 1/{=k+1} so groß. λ = υ · T: Faktor {k}/{=k+1}, kleiner als 1; die Wellenlänge nimmt ab.")],
    [T("Gergin bir ipin gerilme kuvveti {=10*p} N değerinden {=10*q} N değerine çıkarılırken dalga üretecinin frekansı {q} Hz değerinden {p} Hz değerine düşürülüyor.", "The tension in a taut rope is raised from {=10*p} N to {=10*q} N while the generator frequency is lowered from {q} Hz to {p} Hz.", "Die Spannkraft eines gespannten Seils wird von {=10*p} N auf {=10*q} N erhöht, gleichzeitig wird die Erzeugerfrequenz von {q} Hz auf {p} Hz verringert."),
      "uuu", ["uus", "suu", "uud", "usd", "duu"], 0,
      T("Gerilme arttığından hız artar; frekans azaldığından periyot artar. İkisi de arttığından λ = υ · T artar.", "The tension rises, so the speed rises; the frequency falls, so the period rises. Both rise, so λ = υ · T increases.", "Die Spannkraft steigt, also steigt die Geschwindigkeit; die Frequenz sinkt, also steigt die Periode. Beide steigen, also nimmt λ = υ · T zu.")],
    [T("Gergin bir ipin gerilme kuvveti {=10*q} N değerinden {=10*p} N değerine düşürülürken dalga üretecinin frekansı {p} Hz değerinden {q} Hz değerine çıkarılıyor.", "The tension in a taut rope is lowered from {=10*q} N to {=10*p} N while the generator frequency is raised from {p} Hz to {q} Hz.", "Die Spannkraft eines gespannten Seils wird von {=10*q} N auf {=10*p} N verringert, gleichzeitig wird die Erzeugerfrequenz von {p} Hz auf {q} Hz erhöht."),
      "ddd", ["dds", "sdd", "ddu", "dsu", "udd"], 0,
      T("Gerilme azaldığından hız azalır; frekans arttığından periyot azalır. İkisi de azaldığından λ = υ · T azalır.", "The tension falls, so the speed falls; the frequency rises, so the period falls. Both fall, so λ = υ · T decreases.", "Die Spannkraft sinkt, also sinkt die Geschwindigkeit; die Frequenz steigt, also sinkt die Periode. Beide sinken, also nimmt λ = υ · T ab.")],
    [T("Aynı gerilmedeki bir ipte dalga üreteci aynı frekansla çalışırken titreşimlerin genliği {p} cm değerinden {q} cm değerine çıkarılıyor.", "On a rope kept at the same tension, the wave generator keeps the same frequency while the amplitude of its vibrations is raised from {p} cm to {q} cm.", "Bei gleicher Seilspannung und gleicher Frequenz wird die Amplitude der Schwingungen des Erzeugers von {p} cm auf {q} cm vergrößert."),
      "sss", ["uus", "uuu", "suu", "usd", "sdd"], 0,
      T("Genlik ne ortamı ne de kaynağın frekansını değiştirir: hız, periyot ve λ = υ · T aynı kalır; yalnız dalganın taşıdığı enerji artar.", "The amplitude changes neither the medium nor the source frequency: the speed, the period and λ = υ · T stay the same; only the energy carried by the wave increases.", "Die Amplitude ändert weder das Medium noch die Frequenz der Quelle: Geschwindigkeit, Periode und λ = υ · T bleiben gleich; nur die transportierte Energie nimmt zu.")],
  ];
  const ASK = (med) => T(
    ` Bu değişiklikten sonra dalgaların yayılma hızı, dalga boyu ve periyodu ${med ? "ilk ortamdakilere" : "öncekilere"} göre nasıl değişir? (Seçenekler sırasıyla hız / dalga boyu / periyot)`,
    ` After this change, how do the wave speed, the wavelength and the period compare with ${med ? "those in the first medium" : "their earlier values"}? (Options give speed / wavelength / period in this order.)`,
    ` Wie ändern sich danach Ausbreitungsgeschwindigkeit, Wellenlänge und Periode ${med ? "gegenüber dem ersten Medium" : "gegenüber vorher"}? (Antworten in der Reihenfolge Geschwindigkeit / Wellenlänge / Periode)`,
  );
  const cat = (a, b) => T(a.tr + b.tr, a.en + b.en, a.de + b.de);
  add({
    id: "fiz10-dalga-hiz-dalgaboyu-periyot-degisim", grade: 10, level: 2,
    vars: {
      p: { values: [2, 3, 4, 5, 6, 8, 10] }, q: { values: [2, 3, 4, 5, 6, 8, 10] },
      k: { values: [2, 3] }, a: { values: [2, 3, 4, 5] }, g: { values: [1, 2, 3, 4, 5] },
    },
    where: "p < q",
    bank: SC.map(([sc, right, wrong, med, why]) => ({
      q: cat(sc, ASK(med)), right: trip(right), wrong: wrong.map(trip),
      why: { tr: [RULE.tr, why.tr], en: [RULE.en, why.en], de: [RULE.de, why.de] },
      code: right,
    })),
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
    scenarios: [
      {}, // 1: dalga leğeni
      { // 2: havuz maketi
        text: T(
          "Bir havuz maketinde aralarındaki uzaklık {d} cm olan S<sub>1</sub> ve S<sub>2</sub> noktasal kaynakları, aynı fazda ve aynı frekansla dairesel su dalgaları üretiyor. Maketteki P noktasının kaynaklara uzaklıkları |PS<sub>1</sub>| = {r1} cm ve |PS<sub>2</sub>| = {r2} cm olarak ölçülüyor (şekil). Öğrenciler, P noktasının merkez çizgisinden sayılarak {n}. düğüm çizgisi üzerinde olduğunu ve su yüzeyinin orada hiç kıpırdamadığını gözlüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "In a pool model, two point sources S<sub>1</sub> and S<sub>2</sub>, {d} cm apart, produce circular water waves in phase and with the same frequency. The distances of point P from the sources are measured as |PS<sub>1</sub>| = {r1} cm and |PS<sub>2</sub>| = {r2} cm (see figure). The students observe that P lies on nodal line number {n}, counted from the central line, and that the water surface there does not move at all. Answer the following questions.",
          "In einem Beckenmodell erzeugen zwei punktförmige Quellen S<sub>1</sub> und S<sub>2</sub> im Abstand {d} cm gleichphasig und mit gleicher Frequenz kreisförmige Wasserwellen. Die Abstände des Punktes P von den Quellen betragen |PS<sub>1</sub>| = {r1} cm und |PS<sub>2</sub>| = {r2} cm (Abbildung). Die Schüler beobachten, dass P auf der {n}. Knotenlinie (von der Mittellinie aus gezählt) liegt und sich die Wasseroberfläche dort überhaupt nicht bewegt. Beantworte die folgenden Fragen."),
      },
      { // 3: akvaryum
        text: T(
          "Bir akvaryumun su yüzeyine dokunan, aralarındaki uzaklık {d} cm olan S<sub>1</sub> ve S<sub>2</sub> iki titreşen ucu, aynı fazda ve aynı frekansla dairesel su dalgaları üretiyor. Yüzeydeki P noktasının uçlara uzaklıkları |PS<sub>1</sub>| = {r1} cm ve |PS<sub>2</sub>| = {r2} cm olarak ölçülüyor (şekil). Öğrenciler, P noktasının merkez çizgisinden sayılarak {n}. düğüm çizgisi üzerinde olduğunu ve su yüzeyinin orada hiç kıpırdamadığını gözlüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "Two vibrating tips S<sub>1</sub> and S<sub>2</sub>, {d} cm apart, touch the water surface of an aquarium and produce circular water waves in phase and with the same frequency. The distances of surface point P from the tips are measured as |PS<sub>1</sub>| = {r1} cm and |PS<sub>2</sub>| = {r2} cm (see figure). The students observe that P lies on nodal line number {n}, counted from the central line, and that the water surface there does not move at all. Answer the following questions.",
          "Zwei schwingende Spitzen S<sub>1</sub> und S<sub>2</sub> im Abstand {d} cm berühren die Wasseroberfläche eines Aquariums und erzeugen gleichphasig und mit gleicher Frequenz kreisförmige Wasserwellen. Die Abstände des Oberflächenpunkts P von den Spitzen betragen |PS<sub>1</sub>| = {r1} cm und |PS<sub>2</sub>| = {r2} cm (Abbildung). Die Schüler beobachten, dass P auf der {n}. Knotenlinie (von der Mittellinie aus gezählt) liegt und sich die Wasseroberfläche dort überhaupt nicht bewegt. Beantworte die folgenden Fragen."),
      },
      { // 4: göl / kıyı
        text: T(
          "Bir fizik yarışmasında kullanılan su tankında, aralarındaki uzaklık {d} cm olan S<sub>1</sub> ve S<sub>2</sub> iki küçük küre, aynı fazda ve aynı frekansla dikey titreşerek dairesel su dalgaları üretiyor. Tanktaki P noktasının kürelere uzaklıkları |PS<sub>1</sub>| = {r1} cm ve |PS<sub>2</sub>| = {r2} cm olarak ölçülüyor (şekil). Yarışmacılar, P noktasının merkez çizgisinden sayılarak {n}. düğüm çizgisi üzerinde olduğunu ve su yüzeyinin orada hiç kıpırdamadığını gözlüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "In a water tank used in a physics contest, two small spheres S<sub>1</sub> and S<sub>2</sub>, {d} cm apart, vibrate vertically in phase and with the same frequency, producing circular water waves. The distances of point P in the tank from the spheres are measured as |PS<sub>1</sub>| = {r1} cm and |PS<sub>2</sub>| = {r2} cm (see figure). The contestants observe that P lies on nodal line number {n}, counted from the central line, and that the water surface there does not move at all. Answer the following questions.",
          "In einem bei einem Physikwettbewerb verwendeten Wassertank schwingen zwei kleine Kugeln S<sub>1</sub> und S<sub>2</sub> im Abstand {d} cm gleichphasig und mit gleicher Frequenz senkrecht und erzeugen kreisförmige Wasserwellen. Die Abstände des Punktes P im Tank von den Kugeln betragen |PS<sub>1</sub>| = {r1} cm und |PS<sub>2</sub>| = {r2} cm (Abbildung). Die Teilnehmer beobachten, dass P auf der {n}. Knotenlinie (von der Mittellinie aus gezählt) liegt und sich die Wasseroberfläche dort überhaupt nicht bewegt. Beantworte die folgenden Fragen."),
      },
      { // 5: öğretmen gösterisi
        text: T(
          "Fizik öğretmeni, sınıfta bir su kabında aralarındaki uzaklık {d} cm olan S<sub>1</sub> ve S<sub>2</sub> iki titreşim çubuğuyla aynı fazda ve aynı frekansta dairesel su dalgaları üretiyor. Kaptaki P noktasının çubuklara uzaklıkları |PS<sub>1</sub>| = {r1} cm ve |PS<sub>2</sub>| = {r2} cm olarak ölçülüyor (şekil). Öğrenciler, P noktasının merkez çizgisinden sayılarak {n}. düğüm çizgisi üzerinde olduğunu ve su yüzeyinin orada hiç kıpırdamadığını gözlüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "In class, a physics teacher uses two vibrating rods S<sub>1</sub> and S<sub>2</sub>, {d} cm apart, in a dish of water to produce circular water waves in phase and with the same frequency. The distances of point P in the dish from the rods are measured as |PS<sub>1</sub>| = {r1} cm and |PS<sub>2</sub>| = {r2} cm (see figure). The students observe that P lies on nodal line number {n}, counted from the central line, and that the water surface there does not move at all. Answer the following questions.",
          "Im Unterricht erzeugt eine Physiklehrerin in einer Wasserschale mit zwei Schwingstäben S<sub>1</sub> und S<sub>2</sub> im Abstand {d} cm gleichphasig und mit gleicher Frequenz kreisförmige Wasserwellen. Die Abstände des Punktes P in der Schale von den Stäben betragen |PS<sub>1</sub>| = {r1} cm und |PS<sub>2</sub>| = {r2} cm (Abbildung). Die Schüler beobachten, dass P auf der {n}. Knotenlinie (von der Mittellinie aus gezählt) liegt und sich die Wasseroberfläche dort überhaupt nicht bewegt. Beantworte die folgenden Fragen."),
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
        "Yansıma: {if:yon|kalın ip, ince ip için sabit uca benzer davranır ve yansıyan atma ters döner (çukur olur). Ancak bu benzerlik kısmidir: tam sabit uç değildir, atmanın yalnız bir kısmı yansır|ince ip, kalın ip için serbest uca benzer davranır ve yansıyan atma ters dönmez (tepe kalır). Bu benzerlik de kısmidir: atmanın yalnız bir kısmı yansır}. {if:om == 1|(Bu bilgi bu soruda sorulmuyor.)|→ I. yargı {if:s1 == yon|doğrudur|yanlıştır}.}",
        "İletilen atma her zaman tepe biçiminde kalır ve öbür ipin hızıyla ilerler: {vT} m/s (gelen atmanın hızı {vI} m/s idi). {if:om == 2|(Bu bilgi bu soruda sorulmuyor.)|→ {if:om == 1|I|II}. yargı {if:s2|doğrudur|yanlıştır}.}",
        "Atma ek noktasından aynı sürede geçer; genişlik = hız × süre olduğundan genişlik hızla doğru orantılıdır: {wI} · {vT} / {vI} = {wT} cm. {if:om == 3|(Bu bilgi bu soruda sorulmuyor.)|→ {if:om <= 2|II|III}. yargı {if:s3|doğrudur|yanlıştır}.}",
        "{if:q4|Enerjinin bir kısmı öbür ipe geçtiğinden yansıyan atmanın genliği gelen atmanınkinden küçüktür.|Frekansı kaynak belirler; dalga öbür ipe geçerken frekansı değişmez (değişen hız ve dalga boyudur).} {if:om == 4|(Bu bilgi bu soruda sorulmuyor.)|→ III. yargı {if:s4|doğrudur|yanlıştır}.}",
      ],
      en: [
        "The wave speed on a rope is υ = √(F / μ); convert μ to kg/m. On K: υ<sub>K</sub> = √({F} / {=muK/1000}) = {vK} m/s, on L: υ<sub>L</sub> = √({F} / {=muL/1000}) = {vL} m/s. The pulse goes {if:yon|from the thin rope K to the thick rope L|from the thick rope L to the thin rope K}.",
        "Reflection: {if:yon|for the thin rope the thick rope behaves like a fixed end, so the reflected pulse is inverted (a trough). The analogy is only partial: it is not a truly fixed end, and only part of the pulse is reflected|for the thick rope the thin rope behaves like a free end, so the reflected pulse is not inverted (a crest). This analogy is also partial: only part of the pulse is reflected}. {if:om == 1|(This fact is not asked in this question.)|→ Statement I {if:s1 == yon|is true|is false}.}",
        "The transmitted pulse stays a crest and moves with the speed of the other rope: {vT} m/s (the incident pulse moved at {vI} m/s). {if:om == 2|(This fact is not asked in this question.)|→ Statement {if:om == 1|I|II} {if:s2|is true|is false}.}",
        "The pulse takes the same time to pass the joint; width = speed × time, so the width is proportional to the speed: {wI} · {vT} / {vI} = {wT} cm. {if:om == 3|(This fact is not asked in this question.)|→ Statement {if:om <= 2|II|III} {if:s3|is true|is false}.}",
        "{if:q4|Part of the energy passes into the other rope, so the reflected pulse has a smaller amplitude than the incident pulse.|The source sets the frequency; it does not change when the wave enters the other rope (the speed and the wavelength change).} {if:om == 4|(This fact is not asked in this question.)|→ Statement III {if:s4|is true|is false}.}",
      ],
      de: [
        "Die Wellengeschwindigkeit auf einem Seil ist υ = √(F / μ); μ in kg/m umrechnen. Auf K: υ<sub>K</sub> = √({F} / {=muK/1000}) = {vK} m/s, auf L: υ<sub>L</sub> = √({F} / {=muL/1000}) = {vL} m/s. Der Puls läuft {if:yon|vom dünnen Seil K zum dicken Seil L|vom dicken Seil L zum dünnen Seil K}.",
        "Reflexion: {if:yon|für das dünne Seil verhält sich das dicke ähnlich wie ein festes Ende, der reflektierte Puls ist umgekehrt (ein Tal). Der Vergleich gilt nur teilweise: es ist kein echtes festes Ende, nur ein Teil des Pulses wird reflektiert|für das dicke Seil verhält sich das dünne ähnlich wie ein freies Ende, der reflektierte Puls ist nicht umgekehrt (ein Berg). Auch dieser Vergleich gilt nur teilweise: nur ein Teil des Pulses wird reflektiert}. {if:om == 1|(Danach wird in dieser Aufgabe nicht gefragt.)|→ Aussage I {if:s1 == yon|ist richtig|ist falsch}.}",
        "Der übertragene Puls bleibt ein Berg und läuft mit der Geschwindigkeit des anderen Seils: {vT} m/s (der einlaufende Puls hatte {vI} m/s). {if:om == 2|(Danach wird in dieser Aufgabe nicht gefragt.)|→ Aussage {if:om == 1|I|II} {if:s2|ist richtig|ist falsch}.}",
        "Der Puls braucht für den Durchgang durch die Verbindung dieselbe Zeit; Breite = Geschwindigkeit × Zeit, also ist die Breite proportional zur Geschwindigkeit: {wI} · {vT} / {vI} = {wT} cm. {if:om == 3|(Danach wird in dieser Aufgabe nicht gefragt.)|→ Aussage {if:om <= 2|II|III} {if:s3|ist richtig|ist falsch}.}",
        "{if:q4|Ein Teil der Energie geht in das andere Seil über, daher hat der reflektierte Puls eine kleinere Amplitude als der einlaufende.|Die Frequenz legt die Quelle fest; beim Übergang in das andere Seil ändert sie sich nicht (es ändern sich Geschwindigkeit und Wellenlänge).} {if:om == 4|(Danach wird in dieser Aufgabe nicht gefragt.)|→ Aussage III {if:s4|ist richtig|ist falsch}.}",
      ],
    },
  });
})();
