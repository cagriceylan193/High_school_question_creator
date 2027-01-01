// FİZİK · AYT enerji, basit makineler ve denge (4. tur kalıplar).
//   Rampa + pürüzlü bölge + yay: yayın en büyük sıkışması (Maarif 2026, 12. sınıf FİZ.12.2.4; şekilli);
//   F–x grafiğinden üç yayda depolanan enerji sıralaması (grafikli; FİZ.12.2.3);
//   elektrikli vinçte potansiyel enerji, harcanan enerji ve verim (yazılı, şekilli; FİZ.12.2.6);
//   çıkrıkta verimle gereken kuvvet (şekilli; FİZ.12.2.6); vidalı krikoda kuvvet (FİZ.12.2.6);
//   üç makara düzeneğinde kuvvet sıralaması (şekilli; FİZ.12.2.6);
//   sürtünmesiz duvara dayalı merdivende zeminin sürtünme kuvveti (şekilli; FİZ.12.1.2);
//   iki desteğe oturan kalasta tepki kuvvetlerinin değişimi (artar/azalır/değişmez, şekilli; FİZ.12.1.2).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar
// (adım adım iş–enerji, sayısal integral, makara serbest cisim dengesi, tork dengesi).
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;

  // ---------- 1) Rampa + pürüzlü bölge + yay: en büyük sıkışma (şekilli) ----------
  // m·g·h − μ·m·g·d = ½·k·x²  (yayın bulunduğu bölge sürtünmesiz)
  QB.add({
    id: "fiz12-enerji-rampa-puruzlu-yay-sikisma",
    subject: "fizik", topic: "enerji", grade: 11, level: 3,
    outcome: "FİZ.12.2.4", beceri: ["FBAB10"],
    vars: {
      m: { values: [0.5, 1, 2] },
      h: { values: [0.8, 1, 1.25, 1.8, 2, 2.45, 3.2] },
      mu: { values: [0.1, 0.2, 0.25, 0.4, 0.5] },
      d: { values: [0.5, 1, 1.5, 2] },
      k: { values: [50, 100, 200, 400, 500, 800, 1000, 1600, 2000] },
      E: "m * 10 * (h - mu * d)",
      x: "100 * sqrt(2 * E / k)",
      d1: "100 * sqrt(2 * m * 10 * h / k)",              // sürtünme yok sayıldı
      d2: "100 * sqrt(E / k)",                           // ½ unutuldu
      d3: "100 * m * 10 / k",                            // k·x = m·g (statik denge) sanıldı
      d4: "100 * sqrt(2 * m * 10 * (h + mu * d) / k)",   // sürtünmenin işi enerjiye eklendi (işaret hatası)
    },
    where: ["E > 0.5", "d3 >= 1", exact("x", 0), "x >= 5", "x <= 80", ...distinct(["x", "d1", "d2", "d3", "d4"], 0)],
    answer: "x", decimals: 0, unit: "cm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Kütlesi {m} kg olan bir blok, sürtünmesiz bir rampanın {h} m yüksekliğindeki noktasından serbest bırakılıyor. Blok rampanın sonunda yatay zemindeki {d} m uzunluğundaki pürüzlü KL bölgesini geçiyor; bu bölgede blok ile zemin arasındaki kinetik sürtünme katsayısı μ = {mu} olarak ölçülmüştür. L noktasından sonra zemin sürtünmesizdir ve blok, yay sabiti {k} N/m olan bir yaya çarpıyor. Buna göre yay en fazla kaç cm sıkışır? (g = 10 m/s²; bloğun boyutları önemsizdir.)",
      "A block of mass {m} kg is released from a point at a height of {h} m on a frictionless ramp. At the end of the ramp it crosses the rough section KL of the horizontal floor, which is {d} m long; there the coefficient of kinetic friction between block and floor is {mu}. After L the floor is frictionless, and the block hits a spring with a spring constant of {k} N/m. What is the maximum compression of the spring, in cm? (g = 10 m/s²; the size of the block is negligible.)",
      "Ein Klotz der Masse {m} kg wird auf einer reibungsfreien Rampe in {h} m Höhe losgelassen. Am Ende der Rampe überquert er den rauen Abschnitt KL des waagerechten Bodens mit der Länge {d} m; dort beträgt die Gleitreibungszahl zwischen Klotz und Boden {mu}. Nach L ist der Boden reibungsfrei, und der Klotz trifft auf eine Feder mit der Federkonstante {k} N/m. Um wie viele cm wird die Feder höchstens zusammengedrückt? (g = 10 m/s²; die Größe des Klotzes ist vernachlässigbar.)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 170);
      const yg = 140, xK = 150, xL = 226, xw = 330;
      s.add(f.path(`M80,${yg - 95} Q100,${yg} ${xK},${yg}`, "track"), f.line(xK, yg, xw, yg, "track"));
      s.add(f.rect(80, yg - 111, 18, 14, "obj"), f.dimV(66, yg - 95, yg, "h = " + f.n(v.h) + " m", true));
      for (let x = xK + 4; x < xL; x += 8) s.add(f.line(x, yg + 1, x - 6, yg + 7, "thin"));
      s.add(f.text(xK, yg + 16, "K"), f.text(xL, yg + 16, "L"), f.text((xK + xL) / 2, yg - 12, "μ = " + f.n(v.mu), { cls: "mut" }));
      s.add(f.dimH(xK, xL, yg + 26, f.n(v.d) + " m", false));
      // yay
      const pts = [[xw - 70, yg - 12]];
      for (let i = 1; i <= 10; i++) pts.push([xw - 70 + i * 6, yg - 12 + (i % 2 ? -7 : 7)]);
      pts.push([xw, yg - 12]);
      s.add(f.polyline(pts), f.line(xw, yg - 30, xw, yg, "ln thick"), f.rect(xw - 78, yg - 22, 8, 20, "obj"));
      s.add(f.text(xw - 40, yg - 36, "k = " + f.n(v.k) + " N/m", { cls: "mut" }));
      return s;
    },
    // Kurgular (yalnız v2): k1 = ana kalıp. Model aynı (iş–enerji: başlangıç enerjisi − sürtünme işi = yay/potansiyel enerji);
    // k2 maden vagoneti (başlangıçta kinetik enerji) tampon yayını sıkıştırıyor; k3 ters yön: sıkışmış yay takozu fırlatıyor,
    // takoz pürüzlü bölgeden sonra rampada yükseliyor; k4 ters soru: kargo kolisinde yayın sıkışmasından μ; k5 iki geçiş:
    // oyuncak araba yaydan geri dönüp halı şeridini ikinci kez geçerek pistte yükseliyor (h' = h − 2μd).
    scenarios: [
      {},
      { // k2: maden vagoneti, ½·m·υ² − μ·m·g·d = ½·k·x²
        vars: {
          m: { values: [200, 250, 400, 500] },
          v: { values: [2, 2.5, 3, 4] },
          mu: { values: [0.05, 0.1, 0.15, 0.2] },
          d: { values: [1, 2, 2.5, 4] },
          k: { values: [5000, 8000, 10000, 20000, 40000, 50000, 80000] },
          E: "m * v * v / 2 - mu * m * 10 * d",
          x: "100 * sqrt(2 * E / k)",
          d1: "100 * sqrt(m * v * v / k)",                                 // sürtünme yok sayıldı
          d2: "100 * sqrt(E / k)",                                         // yay enerjisinde ½ unutuldu
          d3: "100 * sqrt(2 * (m * v * v / 2 + mu * m * 10 * d) / k)",     // sürtünmenin işi eklendi (işaret hatası)
          d4: "100 * sqrt(2 * (m * v * v - mu * m * 10 * d) / k)",         // kinetik enerjide ½ unutuldu
        },
        where: ["E >= 0.3 * m * v * v / 2", exact("x", 0), "x >= 5", "x <= 60", ...distinct(["x", "d1", "d2", "d3", "d4"], 0)],
        text: T(
          "Kütlesi {m} kg olan bir maden vagoneti, yatay ve düz bir rayda {v} m/s süratle ilerlerken rayın {d} m uzunluğundaki KL fren bölümüne giriyor; bu bölümde vagonete etkiyen kinetik sürtünme katsayısı {mu} kabul ediliyor. L noktasından sonra ray sürtünmesizdir ve vagonet, rayın sonundaki yay sabiti {k} N/m olan tampon yayına çarpıyor. Buna göre tampon yayı en fazla kaç cm sıkışır? (g = 10 m/s²)",
          "A mine cart of mass {m} kg moving at {v} m/s on a straight horizontal track enters the braking section KL of the track, which is {d} m long; there the coefficient of kinetic friction acting on the cart is taken as {mu}. After L the track is frictionless, and the cart hits a buffer spring with a spring constant of {k} N/m at the end of the track. What is the maximum compression of the buffer spring, in cm? (g = 10 m/s²)",
          "Ein Grubenwagen der Masse {m} kg fährt mit {v} m/s auf einem geraden, waagerechten Gleis und erreicht den {d} m langen Bremsabschnitt KL; dort wird die Gleitreibungszahl für den Wagen mit {mu} angenommen. Nach L ist das Gleis reibungsfrei, und der Wagen prallt am Gleisende auf eine Pufferfeder mit der Federkonstante {k} N/m. Um wie viele cm wird die Pufferfeder höchstens zusammengedrückt? (g = 10 m/s²)",
        ),
        steps: {
          tr: [
            "Vagonetin başlangıçtaki kinetik enerjisi: ½·m·υ² = ½ · {m} · {v}² = {=m*v*v/2} J.",
            "Fren bölümünde sürtünmenin işi μ·m·g·d = {mu} · {m} · 10 · {d} = {=mu*m*10*d} J; tampona ulaşan kinetik enerji {E} J.",
            "Tampon en çok sıkıştığında vagonet durur: ½·k·x² = {E} → x = √(2 · {E} / {k}) = {=x/100} m = {x} cm.",
          ],
          en: [
            "Initial kinetic energy of the cart: ½·m·υ² = ½ · {m} · {v}² = {=m*v*v/2} J.",
            "On the braking section friction does work μ·m·g·d = {mu} · {m} · 10 · {d} = {=mu*m*10*d} J; kinetic energy reaching the buffer: {E} J.",
            "At maximum compression the cart stops: ½·k·x² = {E} → x = √(2 · {E} / {k}) = {=x/100} m = {x} cm.",
          ],
          de: [
            "Anfängliche kinetische Energie des Wagens: ½·m·υ² = ½ · {m} · {v}² = {=m*v*v/2} J.",
            "Im Bremsabschnitt verrichtet die Reibung die Arbeit μ·m·g·d = {mu} · {m} · 10 · {d} = {=mu*m*10*d} J; am Puffer ankommende kinetische Energie {E} J.",
            "Bei größter Stauchung steht der Wagen still: ½·k·x² = {E} → x = √(2 · {E} / {k}) = {=x/100} m = {x} cm.",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(340, 160), yg = 112, xK = 118, xL = 118 + 26 * v.d, xw = 326;
          s.add(f.zemin("ray", 10, xw, yg), f.duvar(xw, yg - 50, yg, 1));
          s.add(f.nesne("wagon", 22, yg - 36, 64, 36, ""), f.text(54, yg - 15, f.$("m") + " kg", { halo: true }), f.arrow(34, yg - 50, 82, yg - 50, "acc", 8), f.text(58, yg - 64, "υ = " + f.$("v") + " m/s", { halo: true }));
          s.add(f.rect(xK, yg - 4, xL - xK, 4, "liq3"));   // kumlu fren bölümü
          s.add(f.text(xK, yg + 16, "K"), f.text(xL, yg + 16, "L"), f.text((xK + xL) / 2, yg - 16, "μ = " + f.$("mu"), { cls: "mut", halo: true }));
          s.add(f.dimH(xK, xL, yg + 26, f.$("d") + " m", true, true));
          s.add(f.yayCiz(xw - 62, yg - 18, xw, yg - 18, 8, 7), f.rect(xw - 68, yg - 32, 6, 28, "obj", 1));
          s.add(f.text(xw - 46, yg - 46, "k = " + f.$("k") + " N/m", { cls: "mut", halo: true }));
          return s;
        },
      },
      { // k3: sıkışmış yay takozu fırlatıyor; ½·k·x² − μ·m·g·d = m·g·h
        vars: {
          m: { values: [0.2, 0.25, 0.4, 0.5] },
          k: { values: [200, 400, 500, 800, 1000] },
          xc: { values: [5, 10, 15, 20] },
          mu: { values: [0.1, 0.2, 0.25, 0.5] },
          d: { values: [0.2, 0.4, 0.5, 1] },
          Es: "k * xc * xc / 20000",
          H: "100 * (Es - mu * m * 10 * d) / (m * 10)",
          d1: "100 * Es / (m * 10)",                         // sürtünme yok sayıldı
          d2: "100 * (2 * Es - mu * m * 10 * d) / (m * 10)",  // yay enerjisinde ½ unutuldu
          d3: "100 * (Es + mu * m * 10 * d) / (m * 10)",      // sürtünmenin işi eklendi (işaret hatası)
          d4: "2 * H",                                       // potansiyel enerji ½·m·g·h sanıldı
        },
        where: [exact("H", 0), "H >= 5", "H <= 120", ...distinct(["H", "d1", "d2", "d3", "d4"], 0)],
        answer: "H",
        text: T(
          "Fizik laboratuvarında yatay bir masaya duvara dayalı, yay sabiti {k} N/m olan bir yay konmuştur. Yay {xc} cm sıkıştırılıyor ve ucuna {m} kg kütleli bir tahta takoz dayanarak sistem serbest bırakılıyor. Yaydan ayrılan takoz, masanın {d} m uzunluğundaki pürüzlü KL bölgesini geçiyor; bu bölgede kinetik sürtünme katsayısı {mu} olarak ölçülmüştür. Masanın geri kalanı ve L'den sonraki rampa sürtünmesizdir. Buna göre takoz rampada en fazla kaç cm yüksekliğe çıkar? (g = 10 m/s²; takozun boyutları önemsizdir.)",
          "In a physics lab a spring with a spring constant of {k} N/m rests against a wall on a horizontal table. The spring is compressed by {xc} cm, a wooden block of mass {m} kg is placed against its end, and the system is released. After leaving the spring the block crosses the rough section KL of the table, which is {d} m long; there the coefficient of kinetic friction was measured as {mu}. The rest of the table and the ramp after L are frictionless. To what maximum height on the ramp does the block rise, in cm? (g = 10 m/s²; the size of the block is negligible.)",
          "Im Physiklabor liegt auf einem waagerechten Tisch eine an einer Wand abgestützte Feder mit der Federkonstante {k} N/m. Die Feder wird um {xc} cm zusammengedrückt, ein Holzklotz der Masse {m} kg wird an ihr Ende gelegt und das System losgelassen. Nach dem Ablösen von der Feder überquert der Klotz den {d} m langen rauen Abschnitt KL des Tisches; dort wurde die Gleitreibungszahl {mu} gemessen. Der übrige Tisch und die Rampe nach L sind reibungsfrei. Bis zu welcher Höhe in cm steigt der Klotz auf der Rampe höchstens? (g = 10 m/s²; die Größe des Klotzes ist vernachlässigbar.)",
        ),
        steps: {
          tr: [
            "Yayda depolanan enerji: ½·k·x² = ½ · {k} · ({=xc/100})² = {Es} J.",
            "Pürüzlü bölgede sürtünmenin işi μ·m·g·d = {mu} · {m} · 10 · {d} = {=mu*m*10*d} J kaybolur → rampaya ulaşan kinetik enerji {=Es-mu*m*10*d} J.",
            "Takoz en yüksek noktada durur: m·g·h = {=Es-mu*m*10*d} → h = {=Es-mu*m*10*d} / ({m} · 10) = {=H/100} m = {H} cm.",
          ],
          en: [
            "Energy stored in the spring: ½·k·x² = ½ · {k} · ({=xc/100})² = {Es} J.",
            "On the rough section friction does work μ·m·g·d = {mu} · {m} · 10 · {d} = {=mu*m*10*d} J, which is lost → kinetic energy reaching the ramp: {=Es-mu*m*10*d} J.",
            "The block stops at its highest point: m·g·h = {=Es-mu*m*10*d} → h = {=Es-mu*m*10*d} / ({m} · 10) = {=H/100} m = {H} cm.",
          ],
          de: [
            "In der Feder gespeicherte Energie: ½·k·x² = ½ · {k} · ({=xc/100})² = {Es} J.",
            "Auf dem rauen Abschnitt verrichtet die Reibung die Arbeit μ·m·g·d = {mu} · {m} · 10 · {d} = {=mu*m*10*d} J, die verloren geht → an der Rampe ankommende kinetische Energie {=Es-mu*m*10*d} J.",
            "Am höchsten Punkt bleibt der Klotz stehen: m·g·h = {=Es-mu*m*10*d} → h = {=Es-mu*m*10*d} / ({m} · 10) = {=H/100} m = {H} cm.",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(360, 200), yz = 150, xb = 52, xK = 150, xL = xK + 90 * v.d, xr = 252, A = (35 * Math.PI) / 180, hp = 44, xh = xr + hp / Math.tan(A);
          s.add(f.yayAtici({ xW: 20, yz, xb, bw: 58, bh: 28, tur: "wood", ad: "", x2: 352, xDoga: xb + 1.6 * v.xc, xEt: "x = " + f.$("xc") + " cm", purus: [xK, xL], rampa: { x: xr, L: 96, aci: 35 } }));
          s.add(f.text(20, yz - 80, "k = " + f.$("k") + " N/m", { a: "start", cls: "mut", halo: true }), f.text(xb + 62, yz - 40, "m = " + f.$("m") + " kg", { a: "start", halo: true }));
          s.add(f.text(xK, yz + 16, "K"), f.text(xL, yz + 16, "L"), f.text((xK + xL) / 2, yz - 14, "μ = " + f.$("mu"), { cls: "mut", halo: true }));
          s.add(f.dimH(xK, xL, yz + 26, f.$("d") + " m", true, true));
          s.add(f.dashed(xr + 4, yz - hp, xh, yz - hp), f.dot(xh, yz - hp, 3), f.dimV(xr + 4, yz - hp, yz, "h = ?", true, true));
          return s;
        },
      },
      { // k4: ters soru — yayın sıkışmasından fren şeridinin μ'sü; m·g·h − μ·m·g·d = ½·k·x²
        vars: {
          m: { values: [2, 4, 5, 8] },
          h: { values: [0.5, 1, 1.5, 2] },
          k: { values: [1000, 2000, 4000, 5000] },
          xc: { values: [10, 15, 20] },
          d: { values: [1, 2, 2.5, 4] },
          Es: "k * xc * xc / 20000",
          mu: "(m * 10 * h - Es) / (m * 10 * d)",
          d1: "h / d",                                // yay yok sayıldı (cisim durur sanıldı)
          d2: "(m * 10 * h - 2 * Es) / (m * 10 * d)", // yay enerjisinde ½ unutuldu
          d3: "(m * 10 * h + Es) / (m * 10 * d)",     // yay enerjisi kayba eklendi (işaret hatası)
          d4: "Es / (m * 10 * d)",                    // yalnız yay enerjisi sürtünmeye yazıldı
        },
        where: [exact("mu", 2), "mu >= 0.1", "mu <= 0.6", "d2 >= 0.05", ...distinct(["mu", "d1", "d2", "d3", "d4"], 2)],
        answer: "mu", unit: "", decimals: 2,
        text: T(
          "Bir kargo deposunda {m} kg kütleli bir koli, sürtünmesi önemsiz makaralı bir oluğun {h} m yüksekliğindeki ucundan serbest bırakılıyor. Koli oluğun sonunda yatay zemindeki {d} m uzunluğundaki KL kauçuk fren şeridini geçiyor. L noktasından sonra zemin sürtünmesizdir ve koli, yay sabiti {k} N/m olan bir tampon yayını en fazla {xc} cm sıkıştırarak bir an duruyor. Buna göre koli ile kauçuk şerit arasındaki kinetik sürtünme katsayısı kaçtır? (g = 10 m/s²; kolinin boyutları önemsizdir.)",
          "In a parcel depot a box of mass {m} kg is released from the top of a roller chute with negligible friction, at a height of {h} m. At the end of the chute it crosses the rubber braking strip KL on the horizontal floor, which is {d} m long. After L the floor is frictionless, and the box comes to rest for an instant after compressing a buffer spring with a spring constant of {k} N/m by at most {xc} cm. What is the coefficient of kinetic friction between the box and the rubber strip? (g = 10 m/s²; the size of the box is negligible.)",
          "In einem Paketlager wird ein Paket der Masse {m} kg am oberen Ende einer Rollenrutsche mit vernachlässigbarer Reibung in {h} m Höhe losgelassen. Am Ende der Rutsche überquert es den {d} m langen Gummi-Bremsstreifen KL auf dem waagerechten Boden. Nach L ist der Boden reibungsfrei, und das Paket kommt kurz zur Ruhe, nachdem es eine Pufferfeder mit der Federkonstante {k} N/m um höchstens {xc} cm zusammengedrückt hat. Wie groß ist die Gleitreibungszahl zwischen Paket und Gummistreifen? (g = 10 m/s²; die Größe des Pakets ist vernachlässigbar.)",
        ),
        steps: {
          tr: [
            "Başlangıçtaki enerji: m·g·h = {m} · 10 · {h} = {=m*10*h} J. Yay en çok sıkıştığında depolanan enerji: ½·k·x² = ½ · {k} · ({=xc/100})² = {Es} J.",
            "Aradaki fark kauçuk şeritte sürtünmenin yaptığı iştir: μ·m·g·d = {=m*10*h} − {Es} = {=m*10*h-Es} J.",
            "μ = {=m*10*h-Es} / ({m} · 10 · {d}) = {mu}.",
          ],
          en: [
            "Initial energy: m·g·h = {m} · 10 · {h} = {=m*10*h} J. Energy stored at maximum compression: ½·k·x² = ½ · {k} · ({=xc/100})² = {Es} J.",
            "The difference is the work done by friction on the rubber strip: μ·m·g·d = {=m*10*h} − {Es} = {=m*10*h-Es} J.",
            "μ = {=m*10*h-Es} / ({m} · 10 · {d}) = {mu}.",
          ],
          de: [
            "Anfangsenergie: m·g·h = {m} · 10 · {h} = {=m*10*h} J. Bei größter Stauchung gespeicherte Energie: ½·k·x² = ½ · {k} · ({=xc/100})² = {Es} J.",
            "Die Differenz ist die Reibungsarbeit auf dem Gummistreifen: μ·m·g·d = {=m*10*h} − {Es} = {=m*10*h-Es} J.",
            "μ = {=m*10*h-Es} / ({m} · 10 · {d}) = {mu}.",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(380, 184), yg = 140, x0 = 96, xb = 186, ht = 30 + 40 * v.h, xK = 200, xL = xK + 20 * v.d, xw = 366;
          s.add(f.line(x0, yg - ht, xb, yg, "track"), f.line(xb, yg, xw, yg, "track"), f.ground(x0 - 10, xw, yg), f.duvar(xw, yg - 46, yg, 1));
          const A = Math.atan2(ht, xb - x0), L = Math.hypot(ht, xb - x0);
          for (let u = 10; u < L - 4; u += 13) s.add(f.circle(x0 + u * Math.cos(A) - 4 * Math.sin(A), yg - ht + u * Math.sin(A) + 4 * Math.cos(A), 3.5));
          const ang = (A * 180) / Math.PI, cx = x0 + 12 * Math.cos(A), cy = yg - ht + 12 * Math.sin(A);
          s.add(`<g transform="rotate(${ang.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})">` + f.nesne("parcel", cx - 4, cy - 20, 24, 20, "") + "</g>");
          s.add(f.dimV(x0 - 18, yg - ht, yg, "h = " + f.$("h") + " m", true, true), f.text(cx + 18, cy - 22, f.$("m") + " kg", { a: "start", halo: true }));
          s.add(f.rect(xK, yg - 3, xL - xK, 3, "obj"), f.text(xK, yg + 16, "K"), f.text(xL, yg + 16, "L"), f.text((xK + xL) / 2, yg - 14, "μ = ?", { cls: "mut", halo: true }));
          s.add(f.dimH(xK, xL, yg + 26, f.$("d") + " m", true, true));
          const xs = xw - 52 + 1.2 * v.xc;   // sıkışmış yayın ucu (ölçekli)
          s.add(f.yayCiz(xs, yg - 14, xw, yg - 14, 8, 6), f.nesne("parcel", xs - 24, yg - 26, 24, 26, ""), f.dashed(xw - 52, yg - 42, xw - 52, yg));
          s.add(f.dimH(xw - 52, xs, yg - 48, "x = " + f.$("xc") + " cm", false, true), f.text(xw - 6, yg - 82, "k = " + f.$("k") + " N/m", { a: "end", cls: "mut", halo: true }));
          return s;
        },
      },
      { // k5: iki geçiş — yaydan dönen araba halıyı ikinci kez geçer; m·g·h' = m·g·h − 2·μ·m·g·d → h' = h − 2·μ·d
        vars: {
          m: { values: [0.1, 0.15, 0.2] },
          k: { values: [20, 40, 50, 80] },
          h: { values: [40, 50, 60, 75, 80, 100] },
          d: { values: [20, 25, 30, 40, 50] },
          mu: { values: [0.1, 0.2, 0.25] },
          r: "h - 2 * mu * d",
          d1: "h - mu * d",        // halı yalnız bir kez sayıldı
          d2: "h",                 // sürtünme yok sayıldı (yay enerjiyi geri verdi)
          d3: "h - 4 * mu * d",    // her geçiş iki kez sayıldı
          d4: "2 * mu * d",        // kaybedilen yükseklik cevap sanıldı
        },
        where: [exact("r", 0), "r >= 10", "d3 >= 2", ...distinct(["r", "d1", "d2", "d3", "d4"], 0)],
        answer: "r",
        text: T(
          "Kütlesi {m} kg olan bir oyuncak araba, sürtünmesiz eğri bir pistin {h} cm yüksekliğindeki noktasından serbest bırakılıyor. Araba pistin sonunda yatay zemindeki {d} cm uzunluğundaki KL halı şeridini geçiyor; halıda arabaya etkiyen sürtünme kuvvetinin büyüklüğü, arabanın ağırlığının {mu} katıdır. L'den sonra zemin sürtünmesizdir; araba, yay sabiti {k} N/m olan bir yaya çarpıp geri dönüyor, halıyı yeniden geçip pistte yükseliyor. Buna göre araba pistte en fazla kaç cm yüksekliğe çıkar? (Arabanın boyutları önemsizdir; yay enerji kaybettirmez.)",
          "A toy car of mass {m} kg is released from a point at a height of {h} cm on a frictionless curved track. At the end of the track it crosses the carpet strip KL on the horizontal floor, which is {d} cm long; on the carpet the friction force on the car is {mu} times its weight. After L the floor is frictionless; the car hits a spring with a spring constant of {k} N/m, bounces back, crosses the carpet again and climbs the track. To what maximum height on the track does the car rise, in cm? (The size of the car is negligible; the spring causes no energy loss.)",
          "Ein Spielzeugauto der Masse {m} kg wird an einer reibungsfreien gekrümmten Bahn in {h} cm Höhe losgelassen. Am Ende der Bahn überquert es den {d} cm langen Teppichstreifen KL auf dem waagerechten Boden; auf dem Teppich beträgt die Reibungskraft auf das Auto das {mu}-Fache seiner Gewichtskraft. Nach L ist der Boden reibungsfrei; das Auto prallt auf eine Feder mit der Federkonstante {k} N/m, rollt zurück, überquert den Teppich erneut und fährt die Bahn hinauf. Bis zu welcher Höhe in cm steigt das Auto auf der Bahn höchstens? (Die Größe des Autos ist vernachlässigbar; die Feder verursacht keinen Energieverlust.)",
        ),
        steps: {
          tr: [
            "Gidişte: araba halıyı bir kez geçer, sürtünme μ·m·g·d kadar enerji alır; yaya kalan enerjiyi yay sıkışırken depolar ve geri verir (kayıp yok).",
            "Dönüşte araba halıyı ikinci kez geçer: toplam kayıp 2·μ·m·g·d. Enerji: m·g·h' = m·g·h − 2·μ·m·g·d → h' = h − 2·μ·d (kütle ve k sonucu etkilemez).",
            "h' = {h} − 2 · {mu} · {d} = {r} cm.",
          ],
          en: [
            "On the way out the car crosses the carpet once and friction takes μ·m·g·d of energy; the spring stores the rest while compressed and gives it back (no loss).",
            "On the way back the car crosses the carpet a second time: total loss 2·μ·m·g·d. Energy: m·g·h' = m·g·h − 2·μ·m·g·d → h' = h − 2·μ·d (the mass and k do not affect the result).",
            "h' = {h} − 2 · {mu} · {d} = {r} cm.",
          ],
          de: [
            "Auf dem Hinweg überquert das Auto den Teppich einmal, die Reibung nimmt μ·m·g·d an Energie; den Rest speichert die Feder beim Zusammendrücken und gibt ihn zurück (kein Verlust).",
            "Auf dem Rückweg überquert das Auto den Teppich ein zweites Mal: Gesamtverlust 2·μ·m·g·d. Energie: m·g·h' = m·g·h − 2·μ·m·g·d → h' = h − 2·μ·d (Masse und k beeinflussen das Ergebnis nicht).",
            "h' = {h} − 2 · {mu} · {d} = {r} cm.",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(380, 184), yb = 140, x0 = 100, xb = 210, H = 1.1 * v.h, xK = 222, xL = xK + 1.6 * v.d, xw = 366;
          const o = { x0, x1: xw, yb, h: H, profil: "ozel", pts: [[x0, yb - H], [x0 + 40, yb - H * 0.42], [x0 + 80, yb - H * 0.08], [xb, yb], [xw, yb]] };
          s.add(f.kaykayYolu(o), f.duvar(xw, yb - 44, yb, 1));
          const cx = x0 + 10, cy = f.profilY(o, cx), ang = (Math.atan2(f.profilY(o, cx + 3) - f.profilY(o, cx - 3), 6) * 180) / Math.PI;
          s.add(`<g transform="rotate(${ang.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})">` + f.nesne("cart", cx - 13, cy - 16, 26, 16, "") + "</g>");
          s.add(f.text(cx + 22, cy - 14, f.$("m") + " kg", { a: "start", halo: true }), f.dimV(x0 - 14, yb - H, yb, "h = " + f.$("h") + " cm", true, true));
          s.add(f.rect(xK, yb - 3, xL - xK, 3, "liq2"), f.text(xK, yb + 20, "K"), f.text(xL, yb + 20, "L"), f.text((xK + xL) / 2, yb - 14, "μ = " + f.$("mu"), { cls: "mut", halo: true }));
          s.add(f.dimH(xK, xL, yb + (f.dimHalo ? 38 : 28), f.$("d") + " cm", true, true));
          s.add(f.yayCiz(xw - 50, yb - 12, xw, yb - 12, 8, 6), f.rect(xw - 55, yb - 22, 5, 18, "obj", 1), f.text(xw - 25, yb - 58, "k = " + f.$("k") + " N/m", { cls: "mut", halo: true }));
          return s;
        },
      },
    ],
  });

  // ---------- 2) F–x grafiğinden üç yayda depolanan enerji sıralaması (grafikli) ----------
  // sc 1: aynı uzama x (E ∝ k) ; sc 2: aynı kuvvet F (E = F²/2k ∝ 1/k) ; sc 3: farklı uzamalar (E = ½·k·x²).
  QB.add({
    id: "fiz12-enerji-yay-fx-grafik-enerji-siralama",
    subject: "fizik", topic: "enerji", grade: 11, level: 2,
    outcome: "FİZ.12.2.3", beceri: ["FBAB10"],
    vars: {
      sc: { min: 1, max: 3 },
      kK: { min: 1, max: 6 }, kL: { min: 1, max: 6 }, kM: { min: 1, max: 6 },
      xs: { values: [2, 3, 4] },
      Fs: { values: [6, 12] },
      xK: { min: 1, max: 4 }, xL: { min: 1, max: 4 }, xM: { min: 1, max: 4 },
      eK: "pick(sc, kK * xs * xs, Fs * Fs / kK, kK * xK * xK) / 2",
      eL: "pick(sc, kL * xs * xs, Fs * Fs / kL, kL * xL * xL) / 2",
      eM: "pick(sc, kM * xs * xs, Fs * Fs / kM, kM * xM * xM) / 2",
    },
    where: ["kK != kL", "kL != kM", "kK != kM"],
    items: { K: "eK", L: "eL", M: "eM" },
    // yanılgı: sert yay her zaman çok enerji depolar (E ∝ k)
    // (eşit uzamada tersini, yani yumuşak yayın çok depoladığını sanmak)
    lures: [{ K: "if(sc == 1, 1 / kK, kK)", L: "if(sc == 1, 1 / kL, kL)", M: "if(sc == 1, 1 / kM, kM)" }],
    symbol: "E",
    text: T(
      "Esneklik sınırları içinde kullanılan K, L ve M yaylarına uygulanan kuvvetin yaylardaki uzamaya bağlı grafiği şekildeki gibidir. " +
        "{if:sc == 1|Yayların üçü de {xs} cm uzatılıyor.|}{if:sc == 2|Yayların her biri {Fs} N büyüklüğündeki kuvvetle uzatılıyor.|}{if:sc == 3|K yayı {xK} cm, L yayı {xL} cm, M yayı {xM} cm uzatılıyor.|}" +
        " Buna göre yaylarda depolanan esneklik potansiyel enerjileri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
      "The graph shows the force applied to springs K, L and M versus their extension, within their elastic limits. " +
        "{if:sc == 1|All three springs are stretched by {xs} cm.|}{if:sc == 2|Each spring is stretched by a force of {Fs} N.|}{if:sc == 3|Spring K is stretched by {xK} cm, spring L by {xL} cm and spring M by {xM} cm.|}" +
        " How are the elastic potential energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> stored in the springs related?",
      "Das Diagramm zeigt die auf die Federn K, L und M ausgeübte Kraft in Abhängigkeit von ihrer Verlängerung (im elastischen Bereich). " +
        "{if:sc == 1|Alle drei Federn werden um {xs} cm gedehnt.|}{if:sc == 2|Jede Feder wird mit einer Kraft von {Fs} N gedehnt.|}{if:sc == 3|Feder K wird um {xK} cm, Feder L um {xL} cm und Feder M um {xM} cm gedehnt.|}" +
        " Wie verhalten sich die in den Federn gespeicherten Spannenergien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>?",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 240);
      const X0 = 50, Y0 = 206, W = 200, H = 170, xm = 6, Fm = 24;
      const X = (x) => X0 + (x / xm) * W, Y = (F) => Y0 - (F / Fm) * H;
      for (let x = 1; x <= 6; x++) s.add(f.line(X(x), Y0, X(x), Y0 - H, "grid"));
      for (let F = 3; F <= 24; F += 3) s.add(f.line(X0, Y(F), X0 + W, Y(F), "grid"));
      for (let x = 1; x <= 6; x++) s.add(f.text(X(x), Y0 + 12, String(x), { cls: "mut" }));
      for (let F = 6; F <= 24; F += 6) s.add(f.text(X0 - 8, Y(F), String(F), { cls: "mut", a: "end" }));
      s.add(f.arrow(X0, Y0, X0, Y0 - H - 16), f.arrow(X0, Y0, X0 + W + 16, Y0));
      s.add(f.text(X0 + 4, Y0 - H - 24, "F (N)", { a: "start" }), f.text(X0 + W + 20, Y0, "x (cm)", { a: "start" }));
      for (const n of ["K", "L", "M"]) {
        const k = v["k" + n], xe = Math.min(xm, Fm / k);
        s.add(f.line(X(0), Y(0), X(xe), Y(k * xe), "plot"), f.text(X(xe) + (xe === xm ? 10 : 4), Y(k * xe) - 8, n, { cls: "b" }));
      }
      return s;
    },
    // Kurgular (yalnız v2): k1 = ana kalıp (F–x grafiğinin eğimleri). Model aynı (yayda depolanan enerji = F–x altındaki alan = ½·k·x²);
    // k2 laboratuvarda kütle asılı üç yay (dengede k·x = m·g → E = ½·m·g·x); k3 okçuların ok yayları, grafikte gerilme uç noktaları (E = ½·F·x);
    // k4 langırt fırlatıcıları, k ve sıkışma verilmiş (E = ½·k·x²); k5 özdeş yaylarla tek, seri, paralel düzenek (eşdeğer yay; E = G²/2k_eş).
    scenarios: [
      {},
      { // k2: asılı kütleler; E = ½·m·g·x (mJ: m g, x cm → m·x/20)
        vars: {
          mK: { values: [100, 200, 300, 400, 500] }, mL: { values: [100, 200, 300, 400, 500] }, mM: { values: [100, 200, 300, 400, 500] },
          xK: { values: [2, 3, 4, 5, 6, 8] }, xL: { values: [2, 3, 4, 5, 6, 8] }, xM: { values: [2, 3, 4, 5, 6, 8] },
          eK: "mK * xK / 20", eL: "mL * xL / 20", eM: "mM * xM / 20",
        },
        where: ["eK != eL", "eL != eM", "eK != eM"],
        // yanılgılar: ağır kütle asılan yay çok enerji depolar; çok uzayan yay çok enerji depolar
        lures: [{ K: "mK", L: "mL", M: "mM" }, { K: "xK", L: "xL", M: "xM" }],
        text: T(
          "Bir laboratuvarda farklı K, L ve M yayları aynı tavana asılmış, uçlarına sırasıyla {mK} g, {mL} g ve {mM} g kütleli cisimler takılmıştır. Cisimler dengeye geldiğinde yaylar şekildeki gibi doğal boylarına göre K yayı {xK} cm, L yayı {xL} cm, M yayı {xM} cm uzamıştır. Buna göre dengede yaylarda depolanan esneklik potansiyel enerjileri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²)",
          "In a lab, different springs K, L and M hang from the same ceiling, with objects of mass {mK} g, {mL} g and {mM} g attached to their ends, respectively. In equilibrium the springs are stretched from their natural lengths as shown: spring K by {xK} cm, spring L by {xL} cm, spring M by {xM} cm. How are the elastic potential energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> stored in the springs in equilibrium related? (g = 10 m/s²)",
          "In einem Labor hängen verschiedene Federn K, L und M an derselben Decke; an ihren Enden hängen Körper mit den Massen {mK} g, {mL} g und {mM} g. Im Gleichgewicht sind die Federn gegenüber ihrer natürlichen Länge wie abgebildet gedehnt: Feder K um {xK} cm, Feder L um {xL} cm, Feder M um {xM} cm. Wie verhalten sich die im Gleichgewicht in den Federn gespeicherten Spannenergien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>? (g = 10 m/s²)",
        ),
        steps: {
          tr: [
            "Dengede yay kuvveti ağırlığa eşittir: k·x = m·g → k = m·g / x. Yay sabitleri farklıdır; enerji yalnız kütleye ya da yalnız uzamaya göre sıralanamaz.",
            "E = ½·k·x² = ½·(m·g / x)·x² = ½·m·g·x. Örneğin E<sub>K</sub> = ½ · {=mK/1000} · 10 · {=xK/100} J.",
            "E<sub>K</sub> = {eK} mJ, E<sub>L</sub> = {eL} mJ, E<sub>M</sub> = {eM} mJ. (Sık yanılgılar: ağır cisim asılan ya da çok uzayan yayın her zaman çok enerji depoladığını sanmak.)",
          ],
          en: [
            "In equilibrium the spring force equals the weight: k·x = m·g → k = m·g / x. The spring constants differ, so the energies cannot be ranked by the mass alone or by the extension alone.",
            "E = ½·k·x² = ½·(m·g / x)·x² = ½·m·g·x. For example E<sub>K</sub> = ½ · {=mK/1000} · 10 · {=xK/100} J.",
            "E<sub>K</sub> = {eK} mJ, E<sub>L</sub> = {eL} mJ, E<sub>M</sub> = {eM} mJ. (Common misconceptions: thinking that the spring with the heavier object or with the larger extension always stores more energy.)",
          ],
          de: [
            "Im Gleichgewicht ist die Federkraft gleich der Gewichtskraft: k·x = m·g → k = m·g / x. Die Federkonstanten sind verschieden; die Energien lassen sich weder nur nach der Masse noch nur nach der Dehnung ordnen.",
            "E = ½·k·x² = ½·(m·g / x)·x² = ½·m·g·x. Zum Beispiel E<sub>K</sub> = ½ · {=mK/1000} · 10 · {=xK/100} J.",
            "E<sub>K</sub> = {eK} mJ, E<sub>L</sub> = {eL} mJ, E<sub>M</sub> = {eM} mJ. (Häufige Irrtümer: Die Feder mit dem schwereren Körper oder mit der größeren Dehnung speichere immer mehr Energie.)",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(320, 214), yT = 24, L0 = 56, y0 = yT + L0;
          s.add(f.tavan(24, 300, yT));
          [["K", 60], ["L", 150], ["M", 240]].forEach(([n, cx]) => {
            const x = v["x" + n], m = v["m" + n], ye = y0 + 6 * x, w = 22 + m / 25;
            s.add(f.yayCiz(cx, yT, cx, ye, 9, 6), f.nesne("weight", cx - w / 2, ye, w, 24 + m / 50, ""), f.dashed(cx - 16, y0, cx + w / 2 + 10, y0));
            s.add(f.text(cx - 14, yT + 16, n, { cls: "b", a: "end" }), f.text(cx, ye + 40 + m / 50, f.$("m" + n) + " g", { halo: true }));
            s.add(f.dimV(cx + w / 2 + 6, y0, ye, f.$("x" + n) + " cm", false, true));
          });
          return s;
        },
      },
      { // k3: ok yayları, F–x grafiğinde gerilme uç noktaları; E = ½·F·x (J: F N, x cm → F·x/200)
        vars: {
          FK: { values: [100, 150, 200, 250, 300] }, FL: { values: [100, 150, 200, 250, 300] }, FM: { values: [100, 150, 200, 250, 300] },
          xK: { values: [30, 40, 50, 60, 70] }, xL: { values: [30, 40, 50, 60, 70] }, xM: { values: [30, 40, 50, 60, 70] },
          eK: "FK * xK / 200", eL: "FL * xL / 200", eM: "FM * xM / 200",
        },
        where: ["xK != xL", "xL != xM", "xK != xM", "eK != eL", "eL != eM", "eK != eM"],
        // yanılgılar: en büyük kuvvetle gerilen yay ya da en çok gerilen yay en çok enerji depolar
        lures: [{ K: "FK", L: "FL", M: "FM" }, { K: "xK", L: "xL", M: "xM" }],
        text: T(
          "Üç okçu K, L ve M ok yaylarını kullanıyor. Her yayın kirişini geren kuvvetin gerilme miktarına bağlı grafiği doğrusaldır ve okçular yaylarını grafikte noktayla gösterilen konuma kadar geriyor. Buna göre ok bırakılmadan hemen önce yaylarda depolanan esneklik potansiyel enerjileri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
          "Three archers use the bows K, L and M. For each bow, the graph of the force pulling the string versus the draw length is linear, and each archer draws the bow to the point marked on the graph. How are the elastic potential energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> stored in the bows just before the arrows are released related?",
          "Drei Bogenschützen verwenden die Bögen K, L und M. Für jeden Bogen ist das Diagramm der Zugkraft an der Sehne in Abhängigkeit vom Auszug linear, und jeder Schütze zieht den Bogen bis zu dem im Diagramm markierten Punkt aus. Wie verhalten sich die in den Bögen unmittelbar vor dem Abschuss gespeicherten Spannenergien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>?",
        ),
        steps: {
          tr: [
            "Depolanan enerji, F–x grafiğinin gerilme noktasına kadar altında kalan alandır; doğrusal grafikte bu bir üçgendir: E = ½·F·x.",
            "Grafikten: K için {FK} N ve {xK} cm, L için {FL} N ve {xL} cm, M için {FM} N ve {xM} cm. Örneğin E<sub>K</sub> = ½ · {FK} · {=xK/100} J.",
            "E<sub>K</sub> = {eK} J, E<sub>L</sub> = {eL} J, E<sub>M</sub> = {eM} J. (Sık yanılgı: yalnız en büyük kuvvete ya da yalnız en çok gerilmeye bakmak; alan ikisinin çarpımına bağlıdır.)",
          ],
          en: [
            "The stored energy is the area under the F–x graph up to the draw point; for a linear graph this is a triangle: E = ½·F·x.",
            "From the graph: K {FK} N and {xK} cm, L {FL} N and {xL} cm, M {FM} N and {xM} cm. For example E<sub>K</sub> = ½ · {FK} · {=xK/100} J.",
            "E<sub>K</sub> = {eK} J, E<sub>L</sub> = {eL} J, E<sub>M</sub> = {eM} J. (Common misconception: looking only at the largest force or only at the largest draw; the area depends on their product.)",
          ],
          de: [
            "Die gespeicherte Energie ist die Fläche unter dem F–x-Diagramm bis zum Auszugspunkt; bei linearem Verlauf ein Dreieck: E = ½·F·x.",
            "Aus dem Diagramm: K {FK} N und {xK} cm, L {FL} N und {xL} cm, M {FM} N und {xM} cm. Zum Beispiel E<sub>K</sub> = ½ · {FK} · {=xK/100} J.",
            "E<sub>K</sub> = {eK} J, E<sub>L</sub> = {eL} J, E<sub>M</sub> = {eM} J. (Häufiger Irrtum: nur auf die größte Kraft oder nur auf den größten Auszug zu achten; die Fläche hängt vom Produkt ab.)",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(330, 236), X0 = 56, Y0 = 202, W = 224, H = 168;
          const X = (x) => X0 + (x / 80) * W, Y = (F) => Y0 - (F / 350) * H;
          for (let x = 10; x <= 80; x += 10) s.add(f.line(X(x), Y0, X(x), Y0 - H, "grid"));
          for (let F = 50; F <= 350; F += 50) s.add(f.line(X0, Y(F), X0 + W, Y(F), "grid"));
          for (let x = 20; x <= 60; x += 20) s.add(f.text(X(x), Y0 + 12, String(x), { cls: "mut" }));
          for (let F = 100; F <= 300; F += 100) s.add(f.text(X0 - 8, Y(F), String(F), { cls: "mut", a: "end" }));
          s.add(f.arrow(X0, Y0, X0, Y0 - H - 14), f.arrow(X0, Y0, X0 + W + 14, Y0));
          s.add(f.text(X0 + 4, Y0 - H - 22, "F (N)", { a: "start" }), f.text(X0 + W + 4, Y0 + 14, "x (cm)", { a: "start" }));
          for (const n of ["K", "L", "M"]) {
            const px = X(v["x" + n]), py = Y(v["F" + n]);
            s.add(f.line(X0, Y0, px, py, "plot"), f.dot(px, py, 3.5), f.text(px + 7, py - 9, n, { cls: "b", a: "start", halo: true }));
          }
          return s;
        },
      },
      { // k4: langırt fırlatıcıları; E = ½·k·x² (J: k N/m, x cm → k·x²/20000)
        vars: {
          kK: { values: [100, 200, 300, 400, 500] }, kL: { values: [100, 200, 300, 400, 500] }, kM: { values: [100, 200, 300, 400, 500] },
          xK: { values: [2, 4, 6, 8, 10] }, xL: { values: [2, 4, 6, 8, 10] }, xM: { values: [2, 4, 6, 8, 10] },
          eK: "kK * xK * xK / 20000", eL: "kL * xL * xL / 20000", eM: "kM * xM * xM / 20000",
        },
        where: ["kK != kL", "kL != kM", "kK != kM", "eK != eL", "eL != eM", "eK != eM"],
        // yanılgılar: sert yay her zaman çok enerji depolar; çok sıkışan yay çok enerji depolar (x'in karesi göz ardı)
        lures: [{ K: "kK", L: "kL", M: "kM" }, { K: "xK", L: "xL", M: "xM" }, { K: "kK * xK", L: "kL * xL", M: "kM * xM" }],
        text: T(
          "Bir oyun salonundaki üç langırt makinesinin K, L ve M fırlatıcı yaylarının yay sabitleri sırasıyla {kK} N/m, {kL} N/m ve {kM} N/m'dir. Oyuncular topu fırlatmadan önce yayları şekildeki gibi K'yi {xK} cm, L'yi {xL} cm, M'yi {xM} cm sıkıştırıyor. Buna göre yaylarda depolanan esneklik potansiyel enerjileri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
          "The launcher springs K, L and M of three pinball machines in an arcade have spring constants of {kK} N/m, {kL} N/m and {kM} N/m, respectively. Before launching the ball the players compress the springs as shown: K by {xK} cm, L by {xL} cm, M by {xM} cm. How are the elastic potential energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> stored in the springs related?",
          "Die Abschussfedern K, L und M von drei Flipperautomaten in einer Spielhalle haben die Federkonstanten {kK} N/m, {kL} N/m und {kM} N/m. Vor dem Abschuss drücken die Spieler die Federn wie abgebildet zusammen: K um {xK} cm, L um {xL} cm, M um {xM} cm. Wie verhalten sich die in den Federn gespeicherten Spannenergien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>?",
        ),
        steps: {
          tr: [
            "Sıkıştırılan yayda depolanan enerji E = ½·k·x²'dir; sıkışma metreye çevrilir ve karesi alınır.",
            "E<sub>K</sub> = ½ · {kK} · ({=xK/100})², E<sub>L</sub> = ½ · {kL} · ({=xL/100})², E<sub>M</sub> = ½ · {kM} · ({=xM/100})².",
            "E<sub>K</sub> = {eK} J, E<sub>L</sub> = {eL} J, E<sub>M</sub> = {eM} J. (Sık yanılgılar: yalnız yay sabitine bakmak ya da sıkışmanın karesini almamak.)",
          ],
          en: [
            "The energy stored in a compressed spring is E = ½·k·x²; the compression is converted to metres and squared.",
            "E<sub>K</sub> = ½ · {kK} · ({=xK/100})², E<sub>L</sub> = ½ · {kL} · ({=xL/100})², E<sub>M</sub> = ½ · {kM} · ({=xM/100})².",
            "E<sub>K</sub> = {eK} J, E<sub>L</sub> = {eL} J, E<sub>M</sub> = {eM} J. (Common misconceptions: looking only at the spring constant, or not squaring the compression.)",
          ],
          de: [
            "Die in einer zusammengedrückten Feder gespeicherte Energie ist E = ½·k·x²; die Stauchung wird in Meter umgerechnet und quadriert.",
            "E<sub>K</sub> = ½ · {kK} · ({=xK/100})², E<sub>L</sub> = ½ · {kL} · ({=xL/100})², E<sub>M</sub> = ½ · {kM} · ({=xM/100})².",
            "E<sub>K</sub> = {eK} J, E<sub>L</sub> = {eL} J, E<sub>M</sub> = {eM} J. (Häufige Irrtümer: nur auf die Federkonstante zu achten oder die Stauchung nicht zu quadrieren.)",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(330, 206), xW = 30, xn = 160;
          [["K", 54], ["L", 118], ["M", 182]].forEach(([n, y]) => {
            const xb = xn - 6 * v["x" + n];
            s.add(f.line(xW, y + 10, 210, y + 10), f.duvar(xW, y - 14, y + 10, -1), f.yayCiz(xW, y, xb, y, 8, 6), f.rect(xb, y - 9, 5, 18, "obj", 1), f.circle(xb + 15, y, 9));
            s.add(f.dashed(xn, y - 22, xn, y + 10), f.dimH(xb, xn, y - 22, f.$("x" + n) + " cm", false, true));
            s.add(f.text(222, y, n + ":  k = " + f.$("k" + n) + " N/m", { a: "start", halo: true }));
          });
          return s;
        },
      },
      { // k5: özdeş yaylar; K tek yay, L uç uca iki yay (k/2), M yan yana iki yay (2k); E = G²/(2·k_eş)
        vars: {
          k: { values: [200, 400, 500] },
          GK: { values: [10, 20, 30, 40] }, GL: { values: [10, 20, 30, 40] }, GM: { values: [10, 20, 30, 40] },
          eK: "GK * GK / (2 * k)", eL: "GL * GL / k", eM: "GM * GM / (4 * k)",
        },
        where: ["eK != eL", "eL != eM", "eK != eM"],
        // yanılgılar: düzenek fark etmez, ağır yük çok enerji depolatır; uç uca bağlı yaylar daha sert sanılır (seri 2k, paralel k/2)
        lures: [{ K: "GK", L: "GL", M: "GM" }, { K: "GK * GK / 2", L: "GL * GL / 4", M: "GM * GM" }],
        text: T(
          "Yay sabiti {k} N/m olan özdeş yaylarla üç düzenek kuruluyor: K düzeneğinde tek yaya ağırlığı {GK} N olan bir yük, L düzeneğinde uç uca bağlanmış iki yaya ağırlığı {GL} N olan bir yük, M düzeneğinde yan yana bağlanmış iki yayın taşıdığı hafif bir çubuğa ağırlığı {GM} N olan bir yük asılıyor. Yükler dengede durduğuna göre her düzenekteki yaylarda depolanan toplam esneklik potansiyel enerjileri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir? (Yayların kütleleri önemsizdir.)",
          "Three set-ups are built from identical springs with a spring constant of {k} N/m: in set-up K a load of weight {GK} N hangs from a single spring, in set-up L a load of weight {GL} N hangs from two springs joined end to end, and in set-up M a load of weight {GM} N hangs from a light bar carried by two springs side by side. With the loads in equilibrium, how are the total elastic potential energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> stored in the springs of each set-up related? (The masses of the springs are negligible.)",
          "Aus gleichen Federn mit der Federkonstante {k} N/m werden drei Anordnungen gebaut: In Anordnung K hängt eine Last mit der Gewichtskraft {GK} N an einer einzelnen Feder, in Anordnung L eine Last mit {GL} N an zwei hintereinander verbundenen Federn und in Anordnung M eine Last mit {GM} N an einem leichten Stab, der von zwei nebeneinander hängenden Federn getragen wird. Wie verhalten sich die in den Federn jeder Anordnung gespeicherten gesamten Spannenergien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>, wenn die Lasten im Gleichgewicht sind? (Die Massen der Federn sind vernachlässigbar.)",
        ),
        steps: {
          tr: [
            "Eşdeğer yay sabitleri: K'de k = {k} N/m; uç uca (seri) iki yayda her yay aynı yükü taşır ve ikisi de uzar: k<sub>L</sub> = k / 2 = {=k/2} N/m; yan yana (paralel) iki yay yükü paylaşır: k<sub>M</sub> = 2k = {=2*k} N/m.",
            "Dengede k<sub>eş</sub>·x = G olduğundan E = ½·k<sub>eş</sub>·x² = G² / (2·k<sub>eş</sub>). E<sub>K</sub> = {GK}² / (2 · {k}), E<sub>L</sub> = {GL}² / (2 · {=k/2}), E<sub>M</sub> = {GM}² / (2 · {=2*k}).",
            "E<sub>K</sub> = {eK} J, E<sub>L</sub> = {eL} J, E<sub>M</sub> = {eM} J. (Sık yanılgılar: düzeneği hesaba katmadan yalnız yüke bakmak; uç uca bağlı yayları daha sert sanmak.)",
          ],
          en: [
            "Equivalent spring constants: K: k = {k} N/m; for two springs end to end (in series) each carries the full load and both stretch: k<sub>L</sub> = k / 2 = {=k/2} N/m; two springs side by side (in parallel) share the load: k<sub>M</sub> = 2k = {=2*k} N/m.",
            "In equilibrium k<sub>eq</sub>·x = G, so E = ½·k<sub>eq</sub>·x² = G² / (2·k<sub>eq</sub>). E<sub>K</sub> = {GK}² / (2 · {k}), E<sub>L</sub> = {GL}² / (2 · {=k/2}), E<sub>M</sub> = {GM}² / (2 · {=2*k}).",
            "E<sub>K</sub> = {eK} J, E<sub>L</sub> = {eL} J, E<sub>M</sub> = {eM} J. (Common misconceptions: looking only at the load and ignoring the set-up; thinking that springs joined end to end are stiffer.)",
          ],
          de: [
            "Ersatzfederkonstanten: K: k = {k} N/m; bei zwei hintereinander (in Reihe) verbundenen Federn trägt jede die volle Last und beide dehnen sich: k<sub>L</sub> = k / 2 = {=k/2} N/m; zwei nebeneinander (parallel) hängende Federn teilen sich die Last: k<sub>M</sub> = 2k = {=2*k} N/m.",
            "Im Gleichgewicht gilt k<sub>ers</sub>·x = G, also E = ½·k<sub>ers</sub>·x² = G² / (2·k<sub>ers</sub>). E<sub>K</sub> = {GK}² / (2 · {k}), E<sub>L</sub> = {GL}² / (2 · {=k/2}), E<sub>M</sub> = {GM}² / (2 · {=2*k}).",
            "E<sub>K</sub> = {eK} J, E<sub>L</sub> = {eL} J, E<sub>M</sub> = {eM} J. (Häufige Irrtümer: nur auf die Last zu achten und die Anordnung zu übersehen; hintereinander verbundene Federn für härter zu halten.)",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(320, 240), yT = 22, L0 = 40, px = (G) => (120 * G) / v.k;   // uzama ölçekli (px)
          s.add(f.tavan(20, 300, yT));
          const yuk = (cx, y, n, G, xe) => {
            const w = 22 + G / 2;
            s.add(f.nesne("weight", cx - w / 2, y, w, 22 + G / 4, ""), f.text(cx, y + 36 + G / 4, f.$("G" + n) + " N", { halo: true }), f.text(xe || cx - 16, yT + 16, n, { cls: "b", a: "end" }));
          };
          // K: tek yay
          const yK = yT + L0 + px(v.GK);
          s.add(f.yayCiz(60, yT, 60, yK, 8, 6)); yuk(60, yK, "K", v.GK);
          // L: uç uca iki yay, her biri G kadar yük taşır
          const y1 = yT + L0 + px(v.GL), y2 = y1 + L0 + px(v.GL);
          s.add(f.yayCiz(160, yT, 160, y1, 8, 6), f.dot(160, y1, 3), f.yayCiz(160, y1, 160, y2, 8, 6)); yuk(160, y2, "L", v.GL);
          // M: yan yana iki yay, her biri G/2 taşır; hafif çubuk
          const yM = yT + L0 + px(v.GM / 2);
          s.add(f.yayCiz(244, yT, 244, yM, 8, 6), f.yayCiz(276, yT, 276, yM, 8, 6), f.rect(236, yM, 48, 4, "obj"), f.line(260, yM + 4, 260, yM + 12)); yuk(260, yM + 12, "M", v.GM, 230);
          return s;
        },
      },
    ],
  });

  // ---------- 3) Yazılı: elektrikli vinç (şekilli) ----------
  QB.add({
    id: "yazili-enerji-vinc-verim",
    subject: "fizik", topic: "enerji", grade: 11, level: 2,
    outcome: "FİZ.12.2.6", beceri: ["FBAB10"],
    vars: {
      m: { values: [200, 300, 400, 500, 600, 800] },
      h: { values: [10, 12, 15, 20, 24, 30] },
      t: { values: [20, 25, 30, 40, 50, 60] },
      P: { values: [2, 2.5, 3, 4, 5, 6, 8] },
      Ep: "m * 10 * h / 1000",
      Ein: "P * t",
      eta: "100 * Ep / Ein",
    },
    where: ["eta >= 40", "eta <= 90", exact("eta", 0)],
    text: T(
      "Bir inşaatta elektrik motorlu bir vinç, {m} kg kütleli bir beton kovasını yerden {h} m yükseğe {t} s'de sabit süratle çıkarıyor. Bu sürede motorun şebekeden çektiği güç sabit ve {P} kW'tır. Buna göre aşağıdaki soruları cevaplayınız. (g = 10 m/s²)",
      "On a building site an electric crane lifts a concrete bucket of mass {m} kg at constant speed from the ground to a height of {h} m in {t} s. During this time the motor draws a constant power of {P} kW from the grid. Answer the following questions. (g = 10 m/s²)",
      "Auf einer Baustelle hebt ein Elektrokran einen Betonkübel der Masse {m} kg in {t} s mit konstanter Geschwindigkeit vom Boden auf {h} m Höhe. Dabei nimmt der Motor eine konstante Leistung von {P} kW aus dem Netz auf. Beantworte die folgenden Fragen. (g = 10 m/s²)",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 190);
      const yg = 170;
      s.add(f.ground(20, 290, yg), f.rect(40, 30, 12, yg - 30, "obj"), f.line(46, 30, 230, 30, "ln thick"), f.line(46, 50, 120, 30));
      s.add(f.box(52, 150, 40, 20, "M"), f.line(200, 30, 200, 112), f.rect(174, 112, 52, 24, "obj"), f.text(200, 124, f.n(v.m) + " kg", { size: 10 }));
      s.add(f.dashed(226, 136, 250, 136), f.dimV(250, 136, yg, "h = " + f.n(v.h) + " m"), f.arrow(232, 104, 232, 76, "acc", 7));
      s.add(f.text(72, 140, f.n(v.P) + " kW", { cls: "mut" }));
      return s;
    },
    parts: [
      {
        kind: "number", points: 2, unit: "kJ", answer: "Ep", decimals: 1,
        text: T("Kovanın kazandığı yer çekimi potansiyel enerjisi kaç kJ'dir?", "How much gravitational potential energy does the bucket gain, in kJ?", "Wie viel Lageenergie gewinnt der Kübel in kJ?"),
        solution: T("E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J = {Ep} kJ", "E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J = {Ep} kJ", "E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J = {Ep} kJ"),
      },
      {
        kind: "number", points: 2, unit: "kJ", answer: "Ein", decimals: 1,
        text: T("Motorun bu sürede şebekeden çektiği enerji kaç kJ'dir?", "How much energy does the motor draw from the grid during this time, in kJ?", "Wie viel Energie nimmt der Motor in dieser Zeit aus dem Netz auf, in kJ?"),
        solution: T("E = P·t = {P} kW · {t} s = {Ein} kJ", "E = P·t = {P} kW · {t} s = {Ein} kJ", "E = P·t = {P} kW · {t} s = {Ein} kJ"),
      },
      {
        kind: "number", points: 2, unit: "%", answer: "eta", decimals: 0,
        text: T("Vincin verimi yüzde kaçtır?", "What is the efficiency of the crane, in percent?", "Wie groß ist der Wirkungsgrad des Krans in Prozent?"),
        partial: [{ points: 1, text: T("Verimi yararlı enerji / harcanan enerji olarak yazar.", "Writes efficiency as useful energy / energy used.", "Schreibt den Wirkungsgrad als Nutzenergie / aufgenommene Energie.") }],
        solution: T("Verim = E<sub>p</sub> / E = {Ep} / {Ein} = %{eta}", "Efficiency = E<sub>p</sub> / E = {Ep} / {Ein} = {eta}%", "Wirkungsgrad = E<sub>p</sub> / E = {Ep} / {Ein} = {eta} %"),
      },
      {
        kind: "select", points: 1,
        text: T(
          "Vincin dişlileri yağlanıp sürtünme kayıpları azaltılıyor. Vinç aynı kovayı yine {t} s'de {h} m yükseğe çıkarırsa motorun şebekeden çektiği güç nasıl değişir?",
          "The gears of the crane are oiled and friction losses are reduced. If the crane again lifts the same bucket to {h} m in {t} s, how does the power drawn by the motor change?",
          "Die Zahnräder des Krans werden geölt, die Reibungsverluste sinken. Wie ändert sich die aufgenommene Motorleistung, wenn der Kran denselben Kübel wieder in {t} s auf {h} m hebt?",
        ),
        change: { before: "P", after: "Ep / t / (eta / 100 + 0.05)" },
        solution: T(
          "Yararlı güç aynı kalır (m·g·h / t). Kayıplar azalınca verim artar; P = yararlı güç / verim olduğundan çekilen güç azalır.",
          "The useful power stays the same (m·g·h / t). With smaller losses the efficiency rises; since P = useful power / efficiency, the power drawn decreases.",
          "Die Nutzleistung bleibt gleich (m·g·h / t). Bei kleineren Verlusten steigt der Wirkungsgrad; wegen P = Nutzleistung / Wirkungsgrad sinkt die aufgenommene Leistung.",
        ),
      },
      {
        kind: "text",
        text: T("Motorun çektiği enerjinin kovaya aktarılmayan {=Ein-Ep:1} kJ'lük kısmı nereye gider? Enerjinin korunumuyla açıklayınız.", "Where do the {=Ein-Ep:1} kJ of the energy drawn by the motor that do not reach the bucket go? Explain with conservation of energy.", "Wohin gehen die {=Ein-Ep:1} kJ der aufgenommenen Energie, die nicht beim Kübel ankommen? Erkläre mit der Energieerhaltung."),
        model: T(
          "Enerji yok olmaz, başka biçimlere dönüşür. {=Ein-Ep:1} kJ; motor sargılarında, dişlilerde ve makaralarda sürtünme ve elektrik direnci yüzünden ısıya (iç enerjiye), bir kısmı da sese dönüşür. Toplam: {Ein} kJ = {Ep} kJ (potansiyel) + {=Ein-Ep:1} kJ (ısı, ses).",
          "Energy is not destroyed but converted. The {=Ein-Ep:1} kJ are turned into heat (internal energy) in the motor windings, gears and pulleys because of friction and electrical resistance, and partly into sound. In total: {Ein} kJ = {Ep} kJ (potential) + {=Ein-Ep:1} kJ (heat, sound).",
          "Energie geht nicht verloren, sie wird umgewandelt. Die {=Ein-Ep:1} kJ werden durch Reibung und elektrischen Widerstand in Motorwicklungen, Zahnrädern und Rollen in Wärme (innere Energie) und zum Teil in Schall umgewandelt. Insgesamt: {Ein} kJ = {Ep} kJ (Lageenergie) + {=Ein-Ep:1} kJ (Wärme, Schall).",
        ),
        rubric: [
          { points: 1, text: T("Kaybın ısı (iç enerji) ve sese dönüştüğünü belirtir.", "States that the loss becomes heat (internal energy) and sound.", "Gibt an, dass der Verlust zu Wärme (innerer Energie) und Schall wird.") },
          { points: 1, text: T("Toplam enerjinin korunduğunu sayılarla gösterir.", "Shows with numbers that the total energy is conserved.", "Zeigt mit Zahlen, dass die Gesamtenergie erhalten bleibt.") },
        ],
      },
    ],
    // Kurgular (yalnız v2): k1 = ana kalıp (vinç). Model aynı (yararlı enerji / harcanan enerji = verim; kayıp ısı ve sese gider);
    // k2 apartman deposuna su basan pompa (seçmeli madde: daha yüksek depo); k3 AVM yürüyen merdiveni (seçmeli: daha çok yolcu);
    // k4 merdiven çıkan öğrencinin kas verimi (seçmeli: koşarak çıkınca potansiyel enerji değişmez); k5 ters yön: hidroelektrik
    // santralde suyun potansiyel enerjisinden elektrik (yararlı = elektrik, harcanan = suyun potansiyel enerjisi).
    scenarios: [
      {},
      { // k2: su pompası
        vars: {
          m: { values: [500, 1000, 1500, 2000, 3000] },
          h: { values: [10, 15, 20, 25, 30] },
          t: { values: [60, 100, 120, 150, 200, 300] },
          P: { values: [1, 1.5, 2, 2.5, 3, 4, 5] },
          Ep: "m * 10 * h / 1000",
          Ein: "P * t",
          eta: "100 * Ep / Ein",
        },
        where: ["eta >= 40", "eta <= 85", exact("eta", 0)],
        text: T(
          "Bir apartmanın bodrumundaki elektrikli pompa, {m} kg suyu {h} m yükseklikteki çatı deposuna {t} s'de basıyor. Bu sürede pompanın şebekeden çektiği güç sabit ve {P} kW'tır; su depoya yavaşça doluyor, kinetik enerjisi önemsizdir. Buna göre aşağıdaki soruları cevaplayınız. (g = 10 m/s²)",
          "An electric pump in the basement of a block of flats pumps {m} kg of water into the roof tank at a height of {h} m in {t} s. During this time the pump draws a constant power of {P} kW from the grid; the water fills the tank slowly, so its kinetic energy is negligible. Answer the following questions. (g = 10 m/s²)",
          "Eine elektrische Pumpe im Keller eines Wohnhauses pumpt {m} kg Wasser in {t} s in den Dachtank in {h} m Höhe. Dabei nimmt die Pumpe eine konstante Leistung von {P} kW aus dem Netz auf; das Wasser fließt langsam in den Tank, seine kinetische Energie ist vernachlässigbar. Beantworte die folgenden Fragen. (g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(330, 230), yg = 212, xB = 120, yR = 72;
          s.add(f.ground(20, 310, yg), f.rect(xB, yR, 110, yg - yR, "thin"), f.vessel(xB + 30, yR - 34, 50, 34, 22), f.text(xB + 55, yR + 18, f.$("m") + " kg", { halo: true }));
          s.add(f.box(40, yg - 26, 48, 26, f.$("P") + " kW"), f.line(88, yg - 14, xB + 16, yg - 14, "ln thick"), f.line(xB + 16, yg - 14, xB + 16, yR - 40, "ln thick"), f.line(xB + 16, yR - 40, xB + 40, yR - 40, "ln thick"), f.arrow(xB + 26, 150, xB + 26, 120, "acc", 7));
          s.add(f.text(64, yg - 40, f.t({ tr: "pompa", en: "pump", de: "Pumpe" }), { cls: "mut", halo: true }), f.dimV(xB + 132, yR - 12, yg, "h = " + f.$("h") + " m", false, true), f.dashed(xB + 80, yR - 12, xB + 132, yR - 12));
          return s;
        },
        parts: [
          {
            text: T("Depoya basılan suyun kazandığı yer çekimi potansiyel enerjisi kaç kJ'dir?", "How much gravitational potential energy does the pumped water gain, in kJ?", "Wie viel Lageenergie gewinnt das hochgepumpte Wasser in kJ?"),
            solution: T("E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J = {Ep} kJ", "E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J = {Ep} kJ", "E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J = {Ep} kJ"),
          },
          {
            text: T("Pompanın bu sürede şebekeden çektiği enerji kaç kJ'dir?", "How much energy does the pump draw from the grid during this time, in kJ?", "Wie viel Energie nimmt die Pumpe in dieser Zeit aus dem Netz auf, in kJ?"),
            solution: T("E = P·t = {P} kW · {t} s = {Ein} kJ", "E = P·t = {P} kW · {t} s = {Ein} kJ", "E = P·t = {P} kW · {t} s = {Ein} kJ"),
          },
          {
            text: T("Pompanın verimi yüzde kaçtır?", "What is the efficiency of the pump, in percent?", "Wie groß ist der Wirkungsgrad der Pumpe in Prozent?"),
            solution: T("Verim = E<sub>p</sub> / E = {Ep} / {Ein} = %{eta}", "Efficiency = E<sub>p</sub> / E = {Ep} / {Ein} = {eta}%", "Wirkungsgrad = E<sub>p</sub> / E = {Ep} / {Ein} = {eta} %"),
          },
          {
            text: T(
              "Aynı pompa aynı miktarda suyu, aynı verimle, iki kat yükseklikteki bir depoya basarsa şebekeden çektiği enerji nasıl değişir?",
              "If the same pump, with the same efficiency, pumps the same amount of water into a tank twice as high, how does the energy drawn from the grid change?",
              "Wie ändert sich die aus dem Netz aufgenommene Energie, wenn dieselbe Pumpe mit gleichem Wirkungsgrad dieselbe Wassermenge in einen doppelt so hohen Tank pumpt?",
            ),
            change: { before: "Ein", after: "2 * Ep / (eta / 100)" },
            solution: T(
              "Yararlı enerji m·g·h, yükseklikle iki katına çıkar. Verim aynı olduğundan harcanan enerji = yararlı enerji / verim de iki katına çıkar: artar.",
              "The useful energy m·g·h doubles with the height. Since the efficiency is unchanged, energy used = useful energy / efficiency also doubles: it increases.",
              "Die Nutzenergie m·g·h verdoppelt sich mit der Höhe. Da der Wirkungsgrad gleich bleibt, verdoppelt sich auch die aufgenommene Energie = Nutzenergie / Wirkungsgrad: sie nimmt zu.",
            ),
          },
          {
            text: T("Pompanın çektiği enerjinin suya potansiyel enerji olarak aktarılmayan {=Ein-Ep:1} kJ'lük kısmı nereye gider? Enerjinin korunumuyla açıklayınız.", "Where do the {=Ein-Ep:1} kJ of the energy drawn by the pump that are not stored in the water as potential energy go? Explain with conservation of energy.", "Wohin gehen die {=Ein-Ep:1} kJ der aufgenommenen Energie, die nicht als Lageenergie im Wasser gespeichert werden? Erkläre mit der Energieerhaltung."),
            model: T(
              "Enerji yok olmaz, başka biçimlere dönüşür. {=Ein-Ep:1} kJ; motor sargılarında elektrik direnci, pompa çarkında ve borularda suyun sürtünmesi yüzünden ısıya (motorun ve suyun iç enerjisine), bir kısmı da sese ve titreşime dönüşür. Toplam: {Ein} kJ = {Ep} kJ (potansiyel) + {=Ein-Ep:1} kJ (ısı, ses).",
              "Energy is not destroyed but converted. The {=Ein-Ep:1} kJ are turned into heat (internal energy of the motor and of the water) by electrical resistance in the motor windings and by friction of the water in the impeller and the pipes, and partly into sound and vibration. In total: {Ein} kJ = {Ep} kJ (potential) + {=Ein-Ep:1} kJ (heat, sound).",
              "Energie geht nicht verloren, sie wird umgewandelt. Die {=Ein-Ep:1} kJ werden durch den elektrischen Widerstand der Motorwicklungen und die Reibung des Wassers im Pumpenrad und in den Rohren in Wärme (innere Energie von Motor und Wasser) und zum Teil in Schall und Vibration umgewandelt. Insgesamt: {Ein} kJ = {Ep} kJ (Lageenergie) + {=Ein-Ep:1} kJ (Wärme, Schall).",
            ),
            rubric: [
              { points: 1, text: T("Kaybın ısı (iç enerji) ve ses/titreşime dönüştüğünü belirtir.", "States that the loss becomes heat (internal energy) and sound or vibration.", "Gibt an, dass der Verlust zu Wärme (innerer Energie) und Schall oder Vibration wird.") },
              { points: 1, text: T("Toplam enerjinin korunduğunu sayılarla gösterir.", "Shows with numbers that the total energy is conserved.", "Zeigt mit Zahlen, dass die Gesamtenergie erhalten bleibt.") },
            ],
          },
        ],
      },
      { // k3: yürüyen merdiven
        vars: {
          M: { values: [600, 800, 1000, 1200, 1500] },
          h: { values: [4, 5, 6, 8] },
          t: { values: [10, 12, 15, 20, 25] },
          P: { values: [4, 5, 6, 8, 10, 12] },
          Ep: "M * 10 * h / 1000",
          Ein: "P * t",
          eta: "100 * Ep / Ein",
        },
        where: ["eta >= 30", "eta <= 80", exact("eta", 0)],
        text: T(
          "Bir alışveriş merkezindeki yürüyen merdiven, toplam kütlesi {M} kg olan yolcuları alt kattan {h} m yukarıdaki üst kata {t} s'de sabit süratle taşıyor. Bu sürede merdiveni çalıştıran motorun şebekeden çektiği güç sabit ve {P} kW'tır. Buna göre aşağıdaki soruları cevaplayınız. (g = 10 m/s²)",
          "An escalator in a shopping centre carries passengers with a total mass of {M} kg at constant speed from the lower floor to the upper floor {h} m higher in {t} s. During this time the motor driving the escalator draws a constant power of {P} kW from the grid. Answer the following questions. (g = 10 m/s²)",
          "Eine Rolltreppe in einem Einkaufszentrum befördert Fahrgäste mit einer Gesamtmasse von {M} kg in {t} s mit konstanter Geschwindigkeit vom unteren Stockwerk in das {h} m höhere obere Stockwerk. Dabei nimmt der Antriebsmotor eine konstante Leistung von {P} kW aus dem Netz auf. Beantworte die folgenden Fragen. (g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(330, 196), y0 = 170, x0 = 60, x1 = 250, hp = 14 * v.h, y1 = y0 - hp;
          s.add(f.ground(20, x0, y0), f.line(x1, y1, 310, y1, "ln thick"), f.line(x1, y1, x1, y0, "thin"), f.ground(x1, 310, y0));
          const n = 9, dx = (x1 - x0) / n, dy = hp / n, p = [[x0, y0]];
          for (let i = 0; i < n; i++) p.push([x0 + i * dx, y0 - (i + 1) * dy], [x0 + (i + 1) * dx, y0 - (i + 1) * dy]);
          s.add(f.polyline(p), f.line(x0, y0 - 30, x1, y1 - 30, "ln"), f.line(x0 + 4, y0 + 4, x1, y1 + 4, "thin"));
          s.add(f.kisi(x0 + 3 * dx, y0 - 3 * dy, 38, 1), f.kisi(x0 + 6 * dx, y0 - 6 * dy, 34, 1), f.arrow(x0 + 10, y0 - 44 - (10 * hp) / (x1 - x0), x0 + 70, y0 - 44 - (70 * hp) / (x1 - x0), "acc", 7));
          s.add(f.box(x1 + 8, y1 - 24, 44, 22, f.$("P") + " kW"), f.dimV(316, y1, y0, "h = " + f.$("h") + " m", true, true), f.text(80, 30, "M = " + f.$("M") + " kg", { a: "start", halo: true }));
          return s;
        },
        parts: [
          {
            text: T("Yolcuların kazandığı yer çekimi potansiyel enerjisi kaç kJ'dir?", "How much gravitational potential energy do the passengers gain, in kJ?", "Wie viel Lageenergie gewinnen die Fahrgäste in kJ?"),
            solution: T("E<sub>p</sub> = M·g·h = {M} · 10 · {h} = {=M*10*h} J = {Ep} kJ", "E<sub>p</sub> = M·g·h = {M} · 10 · {h} = {=M*10*h} J = {Ep} kJ", "E<sub>p</sub> = M·g·h = {M} · 10 · {h} = {=M*10*h} J = {Ep} kJ"),
          },
          {
            text: T("Motorun bu sürede şebekeden çektiği enerji kaç kJ'dir?", "How much energy does the motor draw from the grid during this time, in kJ?", "Wie viel Energie nimmt der Motor in dieser Zeit aus dem Netz auf, in kJ?"),
            solution: T("E = P·t = {P} kW · {t} s = {Ein} kJ", "E = P·t = {P} kW · {t} s = {Ein} kJ", "E = P·t = {P} kW · {t} s = {Ein} kJ"),
          },
          {
            text: T("Yürüyen merdivenin verimi yüzde kaçtır?", "What is the efficiency of the escalator, in percent?", "Wie groß ist der Wirkungsgrad der Rolltreppe in Prozent?"),
            solution: T("Verim = E<sub>p</sub> / E = {Ep} / {Ein} = %{eta}", "Efficiency = E<sub>p</sub> / E = {Ep} / {Ein} = {eta}%", "Wirkungsgrad = E<sub>p</sub> / E = {Ep} / {Ein} = {eta} %"),
          },
          {
            text: T(
              "Akşam saatinde merdivene daha çok yolcu biniyor ve taşınan toplam kütle artıyor. Merdiven yine {t} s'de üst kata çıkıyor ve verimi değişmiyorsa motorun şebekeden çektiği güç nasıl değişir?",
              "In the evening more passengers get on and the total mass carried increases. If the escalator again reaches the upper floor in {t} s and its efficiency does not change, how does the power drawn by the motor change?",
              "Am Abend steigen mehr Fahrgäste auf, und die beförderte Gesamtmasse nimmt zu. Wie ändert sich die aufgenommene Motorleistung, wenn die Rolltreppe wieder in {t} s oben ankommt und ihr Wirkungsgrad gleich bleibt?",
            ),
            change: { before: "P", after: "1.5 * Ep / t / (eta / 100)" },
            solution: T(
              "Yararlı güç M·g·h / t kütleyle artar. Verim aynı olduğundan P = yararlı güç / verim de artar.",
              "The useful power M·g·h / t increases with the mass. Since the efficiency is unchanged, P = useful power / efficiency also increases.",
              "Die Nutzleistung M·g·h / t nimmt mit der Masse zu. Da der Wirkungsgrad gleich bleibt, nimmt auch P = Nutzleistung / Wirkungsgrad zu.",
            ),
          },
          {
            text: T("Motorun çektiği enerjinin yolculara aktarılmayan {=Ein-Ep:1} kJ'lük kısmı nereye gider? Enerjinin korunumuyla açıklayınız.", "Where do the {=Ein-Ep:1} kJ of the energy drawn by the motor that do not reach the passengers go? Explain with conservation of energy.", "Wohin gehen die {=Ein-Ep:1} kJ der aufgenommenen Energie, die nicht bei den Fahrgästen ankommen? Erkläre mit der Energieerhaltung."),
            model: T(
              "Enerji yok olmaz, başka biçimlere dönüşür. {=Ein-Ep:1} kJ; motor sargılarında elektrik direnci, dişli kutusunda, basamak zincirinde ve korkuluk kayışında sürtünme yüzünden ısıya (iç enerjiye), bir kısmı da sese dönüşür. Toplam: {Ein} kJ = {Ep} kJ (potansiyel) + {=Ein-Ep:1} kJ (ısı, ses).",
              "Energy is not destroyed but converted. The {=Ein-Ep:1} kJ are turned into heat (internal energy) by electrical resistance in the motor windings and by friction in the gearbox, the step chain and the handrail belt, and partly into sound. In total: {Ein} kJ = {Ep} kJ (potential) + {=Ein-Ep:1} kJ (heat, sound).",
              "Energie geht nicht verloren, sie wird umgewandelt. Die {=Ein-Ep:1} kJ werden durch den elektrischen Widerstand der Motorwicklungen und durch Reibung im Getriebe, in der Stufenkette und im Handlaufband in Wärme (innere Energie) und zum Teil in Schall umgewandelt. Insgesamt: {Ein} kJ = {Ep} kJ (Lageenergie) + {=Ein-Ep:1} kJ (Wärme, Schall).",
            ),
          },
        ],
      },
      { // k4: merdiven çıkan öğrenci; harcanan enerji = metabolik güç · süre
        vars: {
          m: { values: [50, 55, 60, 65, 70, 75] },
          h: { values: [9, 12, 15, 18] },
          t: { values: [40, 50, 60, 75, 80, 90, 100, 120] },
          P: { values: [400, 500, 600, 750, 800, 900, 1000, 1200] },
          Ep: "m * 10 * h / 1000",
          Ein: "P * t / 1000",
          eta: "100 * Ep / Ein",
        },
        where: ["eta >= 15", "eta <= 30", exact("eta", 0), exact("Ein", 1), exact("Ep", 1)],
        text: T(
          "Kütlesi {m} kg olan bir öğrenci, apartmanın zemin katından {h} m yukarıdaki kata merdivenle {t} s'de çıkıyor. Bu sürede öğrencinin vücudunun besinlerden harcadığı enerji, bir spor saatinin ölçümüne göre ortalama {P} W'lık güce karşılık geliyor. Buna göre aşağıdaki soruları cevaplayınız. (g = 10 m/s²; öğrencinin kinetik enerjisindeki değişim önemsizdir.)",
          "A student of mass {m} kg climbs the stairs from the ground floor of a block of flats to a floor {h} m higher in {t} s. According to a sports watch, the energy the student's body uses from food during this time corresponds to an average power of {P} W. Answer the following questions. (g = 10 m/s²; the change in the student's kinetic energy is negligible.)",
          "Ein Schüler der Masse {m} kg steigt in {t} s über die Treppe vom Erdgeschoss eines Wohnhauses in ein {h} m höheres Stockwerk. Laut einer Sportuhr entspricht die Energie, die sein Körper dabei aus der Nahrung umsetzt, einer mittleren Leistung von {P} W. Beantworte die folgenden Fragen. (g = 10 m/s²; die Änderung der kinetischen Energie ist vernachlässigbar.)",
        ),
        figure: (v, f) => {
          const s = f.svg(330, 200), y0 = 180, hp = 7 * v.h, n = 6, x0 = 84, dx = 30, dy = hp / n, p = [[20, y0], [x0, y0]];
          for (let i = 0; i < n; i++) p.push([x0 + i * dx, y0 - (i + 1) * dy], [x0 + (i + 1) * dx, y0 - (i + 1) * dy]);
          p.push([300, y0 - hp]);
          s.add(f.polyline(p), f.ground(20, 310, y0), f.kisi(x0 + 4 * dx + 10, y0 - 4 * dy, 40, 1));
          s.add(f.dimV(x0 - 10, y0 - hp, y0, "h = " + f.$("h") + " m", true, true), f.dashed(x0 - 14, y0 - hp, x0 + 5 * dx, y0 - hp));
          s.add(f.text(x0 + 4 * dx + 30, y0 - 4 * dy - 30, f.$("m") + " kg", { a: "start", halo: true }), f.text(x0 + 4 * dx + 30, y0 - 4 * dy - 48, "P = " + f.$("P") + " W", { a: "start", cls: "mut", halo: true }));
          return s;
        },
        parts: [
          {
            text: T("Öğrencinin kazandığı yer çekimi potansiyel enerjisi kaç kJ'dir?", "How much gravitational potential energy does the student gain, in kJ?", "Wie viel Lageenergie gewinnt der Schüler in kJ?"),
            solution: T("E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J = {Ep} kJ", "E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J = {Ep} kJ", "E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J = {Ep} kJ"),
          },
          {
            text: T("Öğrencinin vücudunun bu sürede harcadığı enerji kaç kJ'dir?", "How much energy does the student's body use during this time, in kJ?", "Wie viel Energie setzt der Körper des Schülers in dieser Zeit um, in kJ?"),
            solution: T("E = P·t = {P} W · {t} s = {=P*t} J = {Ein} kJ", "E = P·t = {P} W · {t} s = {=P*t} J = {Ein} kJ", "E = P·t = {P} W · {t} s = {=P*t} J = {Ein} kJ"),
          },
          {
            text: T("Öğrencinin kaslarının bu iş için verimi yüzde kaçtır?", "What is the efficiency of the student's muscles for this task, in percent?", "Wie groß ist der Wirkungsgrad der Muskeln des Schülers bei dieser Aufgabe in Prozent?"),
            solution: T("Verim = E<sub>p</sub> / E = {Ep} / {Ein} = %{eta}", "Efficiency = E<sub>p</sub> / E = {Ep} / {Ein} = {eta}%", "Wirkungsgrad = E<sub>p</sub> / E = {Ep} / {Ein} = {eta} %"),
          },
          {
            text: T(
              "Öğrenci aynı merdiveni ertesi gün koşarak, daha kısa sürede çıkıyor. Öğrencinin üst katta sahip olduğu yer çekimi potansiyel enerjisi, yürüyerek çıktığı güne göre nasıl değişir?",
              "The next day the student runs up the same stairs in a shorter time. How does the gravitational potential energy the student has on the upper floor change compared with the day the student walked?",
              "Am nächsten Tag läuft der Schüler dieselbe Treppe in kürzerer Zeit hinauf. Wie ändert sich die Lageenergie des Schülers im oberen Stockwerk im Vergleich zum Tag, an dem er gegangen ist?",
            ),
            change: { before: "Ep", after: "m * 10 * h / 1000" },
            solution: T(
              "Potansiyel enerji yalnız m, g ve h'ye bağlıdır; süreye bağlı değildir: değişmez. (Kısa sürede çıkınca değişen, harcanan güçtür.)",
              "The potential energy depends only on m, g and h, not on the time: it does not change. (What changes when climbing faster is the power used.)",
              "Die Lageenergie hängt nur von m, g und h ab, nicht von der Zeit: Sie ändert sich nicht. (Beim schnelleren Steigen ändert sich die umgesetzte Leistung.)",
            ),
          },
          {
            text: T("Öğrencinin harcadığı enerjinin potansiyel enerjiye dönüşmeyen {=Ein-Ep:1} kJ'lük kısmı nereye gider? Enerjinin korunumuyla açıklayınız.", "Where do the {=Ein-Ep:1} kJ of the energy used by the student that do not become potential energy go? Explain with conservation of energy.", "Wohin gehen die {=Ein-Ep:1} kJ der umgesetzten Energie, die nicht zu Lageenergie werden? Erkläre mit der Energieerhaltung."),
            model: T(
              "Enerji yok olmaz, başka biçimlere dönüşür. Kaslarda besinlerin kimyasal enerjisinin büyük bölümü ısıya dönüşür: {=Ein-Ep:1} kJ vücut sıcaklığını artırır, terleme ve solunumla çevreye ısı olarak verilir; bir kısmı da kalp atışı ve solunum gibi vücut işlerine harcanır. Toplam: {Ein} kJ = {Ep} kJ (potansiyel) + {=Ein-Ep:1} kJ (ısı).",
              "Energy is not destroyed but converted. In the muscles most of the chemical energy of food becomes heat: the {=Ein-Ep:1} kJ raise the body temperature and are given off to the surroundings as heat through sweating and breathing; part of it is also used for body processes such as heartbeat and breathing. In total: {Ein} kJ = {Ep} kJ (potential) + {=Ein-Ep:1} kJ (heat).",
              "Energie geht nicht verloren, sie wird umgewandelt. In den Muskeln wird der größte Teil der chemischen Energie der Nahrung zu Wärme: Die {=Ein-Ep:1} kJ erhöhen die Körpertemperatur und werden durch Schwitzen und Atmen als Wärme an die Umgebung abgegeben; ein Teil wird auch für Körpervorgänge wie Herzschlag und Atmung genutzt. Insgesamt: {Ein} kJ = {Ep} kJ (Lageenergie) + {=Ein-Ep:1} kJ (Wärme).",
            ),
            rubric: [
              { points: 1, text: T("Kaybın büyük ölçüde ısıya (vücut sıcaklığı, terleme) dönüştüğünü belirtir.", "States that the loss mostly becomes heat (body temperature, sweating).", "Gibt an, dass der Verlust größtenteils zu Wärme (Körpertemperatur, Schwitzen) wird.") },
              { points: 1, text: T("Toplam enerjinin korunduğunu sayılarla gösterir.", "Shows with numbers that the total energy is conserved.", "Zeigt mit Zahlen, dass die Gesamtenergie erhalten bleibt.") },
            ],
          },
        ],
      },
      { // k5: hidroelektrik santral; yararlı = elektrik (Ein), harcanan = suyun potansiyel enerjisi (Ep); verim = Ein / Ep
        vars: {
          q: { values: [200, 400, 500, 800, 1000] },
          h: { values: [20, 25, 40, 50, 80] },
          t: { values: [10, 20, 30, 60] },
          P: { values: [40, 50, 80, 100, 150, 200, 300, 400, 500, 600] },
          Ep: "q * t * 10 * h / 1000",
          Ein: "P * t",
          eta: "100 * Ein / Ep",
        },
        where: ["eta >= 60", "eta <= 92", exact("eta", 0)],
        text: T(
          "Küçük bir hidroelektrik santralde baraj gölünden alınan su, cebri borudan {h} m aşağıdaki türbine akıyor. Türbinden her saniye {q} kg su geçiyor ve türbine bağlı jeneratör sabit {P} kW elektrik gücü üretiyor. {t} s'lik bir süre için aşağıdaki soruları cevaplayınız. (g = 10 m/s²; suyun göldeki ve türbinden çıkıştaki kinetik enerjisi önemsizdir.)",
          "In a small hydroelectric plant, water taken from the reservoir flows through a penstock to the turbine {h} m below. Every second {q} kg of water passes through the turbine, and the generator connected to it produces a constant electrical power of {P} kW. Answer the following questions for a period of {t} s. (g = 10 m/s²; the kinetic energy of the water in the reservoir and at the turbine outlet is negligible.)",
          "In einem kleinen Wasserkraftwerk fließt Wasser aus dem Stausee durch eine Druckleitung zur {h} m tiefer liegenden Turbine. Jede Sekunde strömen {q} kg Wasser durch die Turbine, und der angeschlossene Generator erzeugt eine konstante elektrische Leistung von {P} kW. Beantworte die folgenden Fragen für einen Zeitraum von {t} s. (g = 10 m/s²; die kinetische Energie des Wassers im See und am Turbinenausgang ist vernachlässigbar.)",
        ),
        figure: (v, f) => {
          const s = f.svg(330, 200), yg = 180, ys = 40, xd = 110;
          s.add(f.poly([[20, ys], [xd, ys], [xd, yg], [20, yg]], "liq"), f.poly([[xd, 26], [xd + 22, 26], [xd + 50, yg], [xd, yg]], "obj"), f.ground(10, 320, yg));
          s.add(f.line(xd - 6, ys + 40, 210, yg - 18, "ln thick"), f.line(xd - 6, ys + 50, 206, yg - 8, "ln thick"));
          s.add(f.circle(226, yg - 14, 14), f.text(226, yg - 14, "T", { cls: "b" }), f.box(252, yg - 30, 44, 30, "G"), f.text(274, yg - 44, f.$("P") + " kW", { cls: "mut", halo: true }));
          s.add(f.dimV(306, ys, yg - 14, "h = " + f.$("h") + " m", true, true), f.dashed(xd + 24, ys, 306, ys), f.text(60, ys - 14, f.$("q") + " kg/s", { halo: true }));
          return s;
        },
        parts: [
          {
            text: T("Bu sürede türbinden geçen suyun kaybettiği yer çekimi potansiyel enerjisi kaç kJ'dir?", "How much gravitational potential energy does the water passing through the turbine lose during this time, in kJ?", "Wie viel Lageenergie verliert das in dieser Zeit durch die Turbine strömende Wasser, in kJ?"),
            solution: T("m = {q} · {t} = {=q*t} kg; E<sub>p</sub> = m·g·h = {=q*t} · 10 · {h} = {=q*t*10*h} J = {Ep} kJ", "m = {q} · {t} = {=q*t} kg; E<sub>p</sub> = m·g·h = {=q*t} · 10 · {h} = {=q*t*10*h} J = {Ep} kJ", "m = {q} · {t} = {=q*t} kg; E<sub>p</sub> = m·g·h = {=q*t} · 10 · {h} = {=q*t*10*h} J = {Ep} kJ"),
          },
          {
            text: T("Jeneratörün bu sürede ürettiği elektrik enerjisi kaç kJ'dir?", "How much electrical energy does the generator produce during this time, in kJ?", "Wie viel elektrische Energie erzeugt der Generator in dieser Zeit, in kJ?"),
            solution: T("E<sub>el</sub> = P·t = {P} kW · {t} s = {Ein} kJ", "E<sub>el</sub> = P·t = {P} kW · {t} s = {Ein} kJ", "E<sub>el</sub> = P·t = {P} kW · {t} s = {Ein} kJ"),
          },
          {
            text: T("Santralin (türbin ve jeneratörün) verimi yüzde kaçtır?", "What is the efficiency of the plant (turbine and generator), in percent?", "Wie groß ist der Wirkungsgrad des Kraftwerks (Turbine und Generator) in Prozent?"),
            partial: [{ points: 1, text: T("Bu kez yararlı enerjinin elektrik, harcanan enerjinin suyun potansiyel enerjisi olduğunu yazar.", "Writes that here the useful energy is the electrical energy and the energy used is the water's potential energy.", "Schreibt, dass hier die Nutzenergie die elektrische Energie und die aufgewandte Energie die Lageenergie des Wassers ist.") }],
            solution: T("Verim = E<sub>el</sub> / E<sub>p</sub> = {Ein} / {Ep} = %{eta}", "Efficiency = E<sub>el</sub> / E<sub>p</sub> = {Ein} / {Ep} = {eta}%", "Wirkungsgrad = E<sub>el</sub> / E<sub>p</sub> = {Ein} / {Ep} = {eta} %"),
          },
          {
            text: T(
              "Yaz kuraklığında göl seviyesi düşüyor ve türbine düşüş yüksekliği azalıyor. Saniyede geçen su miktarı ve verim aynı kalırsa üretilen elektrik gücü nasıl değişir?",
              "In a summer drought the reservoir level drops and the head (the height the water falls to the turbine) decreases. If the amount of water per second and the efficiency stay the same, how does the electrical power produced change?",
              "Bei sommerlicher Trockenheit sinkt der Seespiegel, und die Fallhöhe bis zur Turbine nimmt ab. Wie ändert sich die erzeugte elektrische Leistung, wenn die Wassermenge pro Sekunde und der Wirkungsgrad gleich bleiben?",
            ),
            change: { before: "P", after: "(eta / 100) * q * 10 * (h - 5) / 1000" },
            solution: T(
              "Su her saniye m·g·h kadar potansiyel enerji verir; h azalınca bu azalır. Verim aynı olduğundan P = verim · q·g·h da azalır.",
              "Every second the water gives up m·g·h of potential energy; this decreases when h decreases. Since the efficiency is unchanged, P = efficiency · q·g·h also decreases.",
              "Jede Sekunde gibt das Wasser m·g·h an Lageenergie ab; mit kleinerem h nimmt dies ab. Da der Wirkungsgrad gleich bleibt, nimmt auch P = Wirkungsgrad · q·g·h ab.",
            ),
          },
          {
            text: T("Suyun kaybettiği potansiyel enerjinin elektriğe dönüşmeyen {=Ep-Ein:1} kJ'lük kısmı nereye gider? Enerjinin korunumuyla açıklayınız.", "Where do the {=Ep-Ein:1} kJ of the potential energy lost by the water that are not converted into electricity go? Explain with conservation of energy.", "Wohin gehen die {=Ep-Ein:1} kJ der verlorenen Lageenergie des Wassers, die nicht in elektrische Energie umgewandelt werden? Erkläre mit der Energieerhaltung."),
            model: T(
              "Enerji yok olmaz, başka biçimlere dönüşür. {=Ep-Ein:1} kJ; borudaki ve türbindeki su sürtünmesi, türbin yataklarındaki sürtünme ve jeneratör sargılarındaki elektrik direnci yüzünden ısıya (suyun ve makinelerin iç enerjisine), bir kısmı da sese dönüşür. Toplam: {Ep} kJ = {Ein} kJ (elektrik) + {=Ep-Ein:1} kJ (ısı, ses).",
              "Energy is not destroyed but converted. The {=Ep-Ein:1} kJ are turned into heat (internal energy of the water and the machines) by friction of the water in the penstock and the turbine, friction in the turbine bearings and electrical resistance in the generator windings, and partly into sound. In total: {Ep} kJ = {Ein} kJ (electrical) + {=Ep-Ein:1} kJ (heat, sound).",
              "Energie geht nicht verloren, sie wird umgewandelt. Die {=Ep-Ein:1} kJ werden durch die Reibung des Wassers in Druckleitung und Turbine, die Reibung in den Turbinenlagern und den elektrischen Widerstand der Generatorwicklungen in Wärme (innere Energie von Wasser und Maschinen) und zum Teil in Schall umgewandelt. Insgesamt: {Ep} kJ = {Ein} kJ (elektrisch) + {=Ep-Ein:1} kJ (Wärme, Schall).",
            ),
          },
        ],
      },
    ],
  });

  // ---------- 4) Çıkrık: verimle gereken kuvvet (şekilli) ----------
  // F·R·η = G·r  (kol yarıçapı R, tambur yarıçapı r = D/2)
  QB.add({
    id: "fiz12-makine-cikrik-verim-kuvvet",
    subject: "fizik", topic: "tork", grade: 12, level: 2,
    outcome: "FİZ.12.2.6", beceri: ["FBAB10"],
    vars: {
      G: { values: [300, 400, 500, 600, 800, 1000] },
      D: { values: [10, 12, 16, 20, 24] },
      R: { values: [20, 25, 30, 40, 50] },
      eta: { values: [50, 60, 75, 80] },
      r: "D / 2",
      F: "G * r / (R * eta / 100)",
      d1: "G * r / R",                    // verim yok sayıldı
      d2: "G * D / (R * eta / 100)",      // çap yarıçap yerine alındı
      d3: "G * r * eta / 100 / R",        // verimle çarpıldı
      d4: "G * R / (r * eta / 100)",      // kol ile tambur karıştırıldı
    },
    where: [exact("F", 1), "F < G", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
    answer: "F", decimals: 1, unit: "N",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir kuyudan su çekmek için kullanılan çıkrığın tamburunun çapı {D} cm, kolunun dönme eksenine uzaklığı {R} cm'dir. Tambura sarılan ipe asılı {G} N ağırlığındaki dolu kova, kola her an dik uygulanan kuvvetle sabit süratle yukarı çekiliyor. Çıkrığın verimi %{eta} olduğuna göre kola uygulanan kuvvet kaç N'dir?",
      "A windlass used to draw water from a well has a drum with a diameter of {D} cm, and its handle is {R} cm from the axis of rotation. A full bucket weighing {G} N hangs on the rope wound on the drum and is raised at constant speed by a force applied perpendicular to the handle at all times. If the efficiency of the windlass is {eta}%, what force is applied to the handle, in N?",
      "Bei einer Brunnenwinde hat die Trommel einen Durchmesser von {D} cm, die Kurbel ist {R} cm von der Drehachse entfernt. Ein voller Eimer mit der Gewichtskraft {G} N hängt am aufgewickelten Seil und wird mit einer stets senkrecht zur Kurbel wirkenden Kraft mit konstanter Geschwindigkeit hochgezogen. Der Wirkungsgrad der Winde beträgt {eta} %. Welche Kraft in N wird auf die Kurbel ausgeübt?",
    ),
    figure: (v, f) => {
      const s = f.svg(300, 200);
      const cx = 130, cy = 70, rr = 22, RR = 58;
      s.add(f.circle(cx, cy, RR, "ghost"), f.makara(cx, cy, rr, 3));
      s.add(f.line(cx, cy, cx + RR * 0.6, cy - RR * 0.8), f.circle(cx + RR * 0.6, cy - RR * 0.8, 5));
      s.add(f.arrow(cx + RR * 0.6, cy - RR * 0.8, cx + RR * 0.6 + 40, cy - RR * 0.8 + 30, "acc", 8), f.text(cx + RR * 0.6 + 50, cy - RR * 0.8 + 36, "F", { cls: "b" }));
      s.add(f.line(cx - rr, cy, cx - rr, 150), f.poly([[cx - rr - 24, 150], [cx - rr + 24, 150], [cx - rr + 19, 182], [cx - rr - 19, 182]], "obj"), f.text(cx - rr, 166, f.n(v.G) + " N", { size: 10 }));
      s.add(f.text(cx + 30, cy + 74, "D = " + f.n(v.D) + " cm", { cls: "mut", a: "start" }), f.text(cx + RR + 6, cy + 26, "R = " + f.n(v.R) + " cm", { cls: "mut", a: "start" }));
      return s;
    },
  });

  // ---------- 5) Vidalı kriko ----------
  // Bir turda: F · 2πR · η = G · a  (a: hatve)
  QB.add({
    id: "fiz12-makine-vida-kriko-kuvvet",
    subject: "fizik", topic: "tork", grade: 12, level: 2,
    outcome: "FİZ.12.2.6", beceri: ["FBAB10"],
    vars: {
      G: { values: [6000, 8000, 9000, 12000, 15000] },
      a: { values: [2, 3, 4, 5] },
      R: { values: [20, 25, 30, 40, 50] },
      eta: { values: [20, 25, 30, 40, 50] },
      F: "G * a / 1000 / (2 * 3 * R / 100 * eta / 100)",
      d1: "G * a / 1000 / (2 * 3 * R / 100)",            // verim yok sayıldı
      d2: "G * a / 1000 / (R / 100 * eta / 100)",        // 2π unutuldu
      d3: "G * a / 100 / (2 * 3 * R / 100 * eta / 100)", // mm → m çevirisinde 10 kat hata
      d4: "G * a / 1000 * (eta / 100) / (2 * 3 * R / 100)", // verimle çarpıldı
    },
    where: [exact("F", 0), "F >= 10", "F <= 400", ...distinct(["F", "d1", "d2", "d3", "d4"], 0)],
    answer: "F", decimals: 0, unit: "N",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir vidalı krikonun vida adımı (hatvesi) {a} mm'dir. Krikonun koluna, vidanın ekseninden {R} cm uzakta ve kola her an dik bir kuvvet uygulanarak {G} N'luk yük sabit süratle kaldırılıyor. Krikonun verimi %{eta} olduğuna göre kola uygulanan kuvvet kaç N'dir? (π = 3 alınız.)",
      "The thread pitch of a screw jack is {a} mm. A load of {G} N is raised at constant speed by a force applied to the jack's handle {R} cm from the screw axis, always perpendicular to the handle. If the efficiency of the jack is {eta}%, what force is applied to the handle, in N? (Take π = 3.)",
      "Die Gewindesteigung eines Schraubenwagenhebers beträgt {a} mm. Eine Last von {G} N wird mit konstanter Geschwindigkeit angehoben, indem auf den Hebel {R} cm von der Schraubenachse entfernt eine stets zum Hebel senkrechte Kraft wirkt. Der Wirkungsgrad beträgt {eta} %. Welche Kraft in N wird auf den Hebel ausgeübt? (π = 3)",
    ),
  });

  // ---------- 6) Üç makara düzeneğinde kuvvet sıralaması (şekilli) ----------
  // tür 1: sabit makara F = G ; 2: tek hareketli makara F = (G + P)/2 ;
  //     3: art arda iki hareketli makara F = ((G + P)/2 + P)/2 ; 4: hareketli + sabit (yön değiştirme) F = (G + P)/2
  const Fm = (X) => `pick(t${X}, G${X}, (G${X} + P) / 2, ((G${X} + P) / 2 + P) / 2, (G${X} + P) / 2)`;
  const Fn = (X) => `pick(t${X}, G${X}, G${X} / 2, G${X} / 4, G${X} / 2)`;
  QB.add({
    id: "fiz12-makine-makara-duzenek-kuvvet-siralama",
    subject: "fizik", topic: "tork", grade: 12, level: 3,
    outcome: "FİZ.12.2.6", beceri: ["KB2.7"],
    vars: {
      tK: { min: 1, max: 4 }, tL: { min: 1, max: 4 }, tM: { min: 1, max: 4 },
      GK: { values: [60, 80, 100, 120, 160, 200, 240] }, GL: { values: [60, 80, 100, 120, 160, 200, 240] }, GM: { values: [60, 80, 100, 120, 160, 200, 240] },
      P: { values: [10, 20] },
      FK: Fm("K"), FL: Fm("L"), FM: Fm("M"),
    },
    where: ["tK != tL or tL != tM", "tK + tL + tM >= 5"],
    items: { K: "FK", L: "FL", M: "FM" },
    // yanılgı: makaraların ağırlığı yok sayılır
    lures: [{ K: Fn("K"), L: Fn("L"), M: Fn("M") }],
    symbol: "F",
    text: T(
      "Şekildeki K, L ve M makara düzeneklerinde yükler, iplere uygulanan F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> kuvvetleriyle dengede tutuluyor. Yüklerin ağırlıkları şekilde verilmiştir; her makaranın ağırlığı {P} N'dur. Buna göre F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir? (İpler ağırlıksız, sürtünmeler önemsizdir; ip parçaları düşeydir.)",
      "In the pulley systems K, L and M shown, the loads are held in equilibrium by the forces F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> applied to the ropes. The weights of the loads are given in the figure; each pulley weighs {P} N. How are F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> related? (The ropes are massless, friction is negligible and all rope segments are vertical.)",
      "In den abgebildeten Flaschenzügen K, L und M werden die Lasten durch die Seilkräfte F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> im Gleichgewicht gehalten. Die Gewichtskräfte der Lasten stehen in der Abbildung; jede Rolle hat die Gewichtskraft {P} N. Wie verhalten sich F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub>? (Seile masselos, Reibung vernachlässigbar, alle Seilstücke senkrecht.)",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 230);
      const yc = 14;
      s.add(f.line(6, yc, 324, yc, "ln thick"));
      for (let x = 10; x < 324; x += 12) s.add(f.line(x, yc, x + 6, yc - 6, "thin"));
      const load = (x, y, G) => f.line(x, y - 14, x, y) + f.rect(x - 20, y, 40, 22, "obj") + f.text(x, y + 11, G + " N", { size: 10 });
      const pul = (x, y) => f.makara(x, y, 13);
      const sys = (cx, t, G, name) => {
        let o = "";
        if (t === 1) {
          o += f.line(cx, yc, cx, 46) + pul(cx, 59) + f.line(cx - 13, 59, cx - 13, 140) + load(cx - 13, 154, G) + f.line(cx + 13, 59, cx + 13, 150) + f.arrow(cx + 13, 150, cx + 13, 190, "acc", 8);
          o += f.text(cx + 24, 186, "F_" + name, { a: "start" });
        } else if (t === 2) {
          o += f.line(cx - 13, yc, cx - 13, 110) + pul(cx, 110) + f.line(cx + 13, 110, cx + 13, 50) + f.arrow(cx + 13, 50, cx + 13, 26, "acc", 8) + load(cx, 137, G);
          o += f.text(cx + 22, 40, "F_" + name, { a: "start" });
        } else if (t === 3) {
          o += f.line(cx - 7, yc, cx - 7, 70) + pul(cx + 6, 70) + f.line(cx + 19, 70, cx + 19, 48) + f.arrow(cx + 19, 48, cx + 19, 24, "acc", 8);
          o += f.line(cx - 20, yc, cx - 20, 130) + pul(cx - 7, 130) + f.line(cx + 6, 130, cx + 6, 83) + load(cx - 7, 157, G);
          o += f.text(cx + 28, 38, "F_" + name, { a: "start" });
        } else {
          o += f.line(cx - 20, yc, cx - 20, 120) + pul(cx - 7, 120) + f.line(cx + 6, 120, cx + 6, 46) + pul(cx + 19, 46) + f.line(cx + 19, yc, cx + 19, 33);
          o += f.line(cx + 32, 46, cx + 32, 150) + f.arrow(cx + 32, 150, cx + 32, 190, "acc", 8) + load(cx - 7, 147, G);
          o += f.text(cx + 40, 186, "F_" + name, { a: "start" });
        }
        return o + f.text(cx, 218, name, { cls: "b" });
      };
      s.add(sys(55, v.tK, v.GK, "K"), sys(165, v.tL, v.GL, "L"), sys(270, v.tM, v.GM, "M"));
      return s;
    },
  });

  // ---------- 7) Merdiven: zeminin sürtünme kuvveti (şekilli) ----------
  // Ayak noktasına göre tork: N_duvar · H = P · b/2 + G · (s/L) · b ; yatay denge: f = N_duvar.
  QB.add({
    id: "fiz12-denge-merdiven-zemin-surtunme",
    subject: "fizik", topic: "tork", grade: 12, level: 3,
    outcome: "FİZ.12.1.2", beceri: ["FBAB12"],
    vars: {
      L: { values: [2.5, 5] },
      o: { values: [1, 2] },
      b: "if(o == 1, 0.6 * L, 0.8 * L)", H: "if(o == 1, 0.8 * L, 0.6 * L)",
      P: { values: [100, 150, 200] },
      G: { values: [500, 600, 700, 800] },
      q: { min: 1, max: 4 },
      s: "q * L / 5",
      fr: "(P * b / 2 + G * s / L * b) / H",
      d1: "G * s / L * b / H",                 // merdivenin ağırlığı unutuldu
      d2: "(P * H / 2 + G * s / L * H) / b",   // yatay ve düşey uzaklıklar karıştırıldı
      d3: "(P * b + G * s / L * b) / H",       // merdivenin ağırlığı uca konuldu
      d4: "(P + G) * b / H",                   // tüm ağırlık tepede sanıldı
    },
    where: [exact("fr", 1), ...distinct(["fr", "d1", "d2", "d3", "d4"], 1)],
    answer: "fr", decimals: 1, unit: "N",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Boyu {L} m, ağırlığı {P} N olan türdeş bir merdiven, sürtünmesiz düşey bir duvara şekildeki gibi dayanmıştır; merdivenin ayağı duvardan {b} m uzakta, üst ucu yerden {H} m yüksektedir. Ağırlığı {G} N olan bir boyacı, merdivenin ayağından {s} m yukarıdaki basamakta durmaktadır. Merdiven dengede olduğuna göre zeminin merdivenin ayağına uyguladığı sürtünme kuvveti kaç N'dir?",
      "A uniform ladder {L} m long and weighing {P} N leans against a frictionless vertical wall as shown; its foot is {b} m from the wall and its top is {H} m above the ground. A painter weighing {G} N stands on the rung {s} m up the ladder from its foot. If the ladder is in equilibrium, what is the friction force exerted by the ground on the foot of the ladder, in N?",
      "Eine homogene Leiter der Länge {L} m und der Gewichtskraft {P} N lehnt wie abgebildet an einer reibungsfreien senkrechten Wand; ihr Fuß ist {b} m von der Wand entfernt, ihr oberes Ende {H} m über dem Boden. Ein Maler mit der Gewichtskraft {G} N steht auf der Sprosse {s} m vom Fuß der Leiter entfernt. Die Leiter ist im Gleichgewicht. Wie groß ist die Reibungskraft des Bodens auf den Fuß der Leiter in N?",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 210);
      const yg = 170, xw = 250, k = 130 / Math.max(v.b, v.H), xf = xw - v.b * k, yt = yg - v.H * k;
      s.add(f.ground(20, xw, yg), f.line(xw, yg, xw, 20, "ln thick"));
      for (let y = 26; y < yg; y += 10) s.add(f.line(xw + 1, y, xw + 8, y - 6, "thin"));
      s.add(f.line(xf, yg, xw, yt, "track"));
      const px = xf + (v.s / v.L) * (xw - xf), py = yg + (v.s / v.L) * (yt - yg);
      s.add(f.circle(px - 8, py - 22, 6), f.line(px - 8, py - 16, px - 8, py - 2), f.dot(px, py, 3.5));
      s.add(f.text(px - 22, py - 4, f.n(v.s) + " m", { cls: "mut", a: "end" }));
      s.add(f.dimH(xf, xw, yg + 16, f.n(v.b) + " m", true), f.dimV(xw + 20, yt, yg, f.n(v.H) + " m"));
      return s;
    },
  });

  // ---------- 8) İki desteğe oturan kalas: tepki kuvvetlerinin değişimi (şekilli) ----------
  // Destekler A (x = 0) ve B (x = xB). N_B = (P·L/2 + G·xc)/xB ; N_A = P + G − N_B.
  // sc 1: çocuk 1 m sağa, sc 2: çocuk 1 m sola, sc 3: B desteği 1 m sola, sc 4: B desteği 1 m sağa (uca) kaydırılıyor,
  // sc 5: B'nin tam üstüne Q yükü, sc 6: A'nın tam üstüne Q yükü konuyor.
  QB.add({
    id: "fiz12-denge-kalas-iki-destek-tepki-degisim",
    subject: "fizik", topic: "tork", grade: 12, level: 2,
    outcome: "FİZ.12.1.2", beceri: ["FBAB12"],
    vars: {
      sc: { min: 1, max: 6 },
      L: { values: [4, 5, 6] },
      Q: { values: [100, 150, 200] },
      e: { values: [0, 1] },
      xB: "L - e",
      xc: { min: 1, max: 4 },
      P: { values: [200, 300, 400] },
      G: { values: [300, 400, 500, 600] },
      xc2: "pick(sc, xc + 1, xc - 1, xc, xc, xc, xc)",
      xB2: "pick(sc, xB, xB, xB - 1, xB + 1, xB, xB)",
      QB: "if(sc == 5, Q, 0)", QA: "if(sc == 6, Q, 0)",
      NB1: "(P * L / 2 + G * xc) / xB", NA1: "P + G - NB1",
      NB2: "(P * L / 2 + G * xc2 + QB * xB2) / xB2", NA2: "P + G + QA + QB - NB2",
    },
    where: ["xc < xB", "xc2 >= 1", "xc2 <= L - 0.5", "xB2 > L / 2", "NA1 > 0", "NA2 > 0", "sc != 3 or xc < xB2", "sc != 4 or e == 1"],
    changes: [
      { label: T("A desteğinin tepki kuvveti", "Normal force of support A", "Stützkraft des Lagers A"), before: "NA1", after: "NA2" },
      { label: T("B desteğinin tepki kuvveti", "Normal force of support B", "Stützkraft des Lagers B"), before: "NB1", after: "NB2" },
      { label: T("Çocuğun ağırlığının A noktasına göre torku", "Torque of the child's weight about A", "Drehmoment der Gewichtskraft des Kindes bezüglich A"), before: "G * xc", after: "G * xc2" },
    ],
    text: T(
      "Boyu {L} m, ağırlığı {P} N olan türdeş bir kalas, sol ucu A'da ve {if:e == 0|sağ ucu|sol ucundan {xB} m uzaklıktaki} B'de olmak üzere iki desteğin üzerinde yatay durmaktadır. Ağırlığı {G} N olan bir çocuk kalasın üzerinde A'dan {xc} m uzakta duruyor. " +
        "{if:sc == 1|Çocuk 1 m sağa yürüyor.|}{if:sc == 2|Çocuk 1 m sola yürüyor.|}{if:sc == 3|Çocuk yerinde kalırken B desteği 1 m sola (kalasın ortasına doğru) kaydırılıyor; kalas yine yatay ve dengede kalıyor.|}{if:sc == 4|Çocuk yerinde kalırken B desteği 1 m sağa, kalasın sağ ucunun altına kaydırılıyor.|}{if:sc == 5|Çocuk yerinde kalırken kalasın üzerine, B desteğinin tam üstüne {Q} N ağırlığında bir kutu konuyor.|}{if:sc == 6|Çocuk yerinde kalırken kalasın üzerine, A desteğinin tam üstüne {Q} N ağırlığında bir kutu konuyor.|}" +
        " Buna göre A ve B desteklerinin tepki kuvvetleri ile çocuğun ağırlığının A noktasına göre torku nasıl değişir?",
      "A uniform plank {L} m long weighing {P} N lies horizontally on two supports, one at its left end A and one at B, {if:e == 0|its right end|{xB} m from its left end}. A child weighing {G} N stands on the plank {xc} m from A. " +
        "{if:sc == 1|The child walks 1 m to the right.|}{if:sc == 2|The child walks 1 m to the left.|}{if:sc == 3|While the child stays in place, support B is moved 1 m to the left (towards the middle of the plank); the plank remains horizontal and in equilibrium.|}{if:sc == 4|While the child stays in place, support B is moved 1 m to the right, under the right end of the plank.|}{if:sc == 5|While the child stays in place, a box weighing {Q} N is put on the plank directly above support B.|}{if:sc == 6|While the child stays in place, a box weighing {Q} N is put on the plank directly above support A.|}" +
        " How do the normal forces of supports A and B and the torque of the child's weight about A change?",
      "Ein homogenes Brett der Länge {L} m und der Gewichtskraft {P} N liegt waagerecht auf zwei Lagern: am linken Ende A und bei B, {if:e == 0|am rechten Ende|{xB} m vom linken Ende entfernt}. Ein Kind mit der Gewichtskraft {G} N steht {xc} m von A entfernt auf dem Brett. " +
        "{if:sc == 1|Das Kind geht 1 m nach rechts.|}{if:sc == 2|Das Kind geht 1 m nach links.|}{if:sc == 3|Das Kind bleibt stehen, während Lager B um 1 m nach links (zur Brettmitte) verschoben wird; das Brett bleibt waagerecht und im Gleichgewicht.|}{if:sc == 4|Das Kind bleibt stehen, während Lager B um 1 m nach rechts unter das rechte Brettende verschoben wird.|}{if:sc == 5|Das Kind bleibt stehen, und auf das Brett wird genau über Lager B eine Kiste mit der Gewichtskraft {Q} N gestellt.|}{if:sc == 6|Das Kind bleibt stehen, und auf das Brett wird genau über Lager A eine Kiste mit der Gewichtskraft {Q} N gestellt.|}" +
        " Wie ändern sich die Stützkräfte der Lager A und B und das Drehmoment der Gewichtskraft des Kindes bezüglich A?",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 150);
      const x0 = 30, k = 260 / v.L, yp = 80, X = (x) => x0 + x * k;
      s.add(f.rect(X(0), yp, v.L * k, 10, "obj"));
      const sup = (x, n) => f.poly([[X(x), yp + 10], [X(x) - 12, yp + 34], [X(x) + 12, yp + 34]], "obj") + f.text(X(x), yp + 46, n, { cls: "b" });
      s.add(sup(0, "A"), sup(v.xB, "B"), f.ground(10, 310, yp + 34));
      const cx = X(v.xc);
      s.add(f.circle(cx, yp - 40, 7), f.line(cx, yp - 33, cx, yp - 12), f.line(cx, yp - 12, cx - 6, yp), f.line(cx, yp - 12, cx + 6, yp), f.line(cx - 8, yp - 26, cx + 8, yp - 26));
      if (v.sc === 1) s.add(f.arrow(cx + 12, yp - 30, cx + 12 + k, yp - 30, "acc", 7));
      if (v.sc === 2) s.add(f.arrow(cx - 12, yp - 30, cx - 12 - k, yp - 30, "acc", 7));
      if (v.sc === 3) s.add(f.arrow(X(v.xB), yp + 58, X(v.xB) - k, yp + 58, "acc", 7));
      if (v.sc === 4) s.add(f.arrow(X(v.xB), yp + 58, X(v.xB) + k, yp + 58, "acc", 7));
      if (v.sc >= 5) { const xq = v.sc === 5 ? X(v.xB) : X(0) + 12; s.add(f.rect(xq - 12, yp - 22, 24, 22, "ghost"), f.text(xq, yp - 30, f.n(v.Q) + " N", { cls: "mut", size: 11 })); }
      s.add(f.dimH(X(0), cx, yp - 56, f.n(v.xc) + " m"));
      return s;
    },
  });

  QB.solve({
    "fiz12-enerji-rampa-puruzlu-yay-sikisma": {
      tr: [
        "Başlangıçtaki enerji: m·g·h = {m} · 10 · {h} = {=m*10*h} J.",
        "Pürüzlü bölgede sürtünmenin işi: μ·m·g·d = {mu} · {m} · 10 · {d} = {=mu*m*10*d} J kaybolur → yaya ulaşan kinetik enerji {E} J.",
        "½·k·x² = {E} → x = √(2 · {E} / {k}) = {=x/100} m = {x} cm. (Sık hatalar: sürtünmeyi unutmak, ½'yi unutmak, k·x = m·g yazmak.)",
      ],
      en: [
        "Initial energy: m·g·h = {m} · 10 · {h} = {=m*10*h} J.",
        "On the rough section friction does work μ·m·g·d = {mu} · {m} · 10 · {d} = {=mu*m*10*d} J, which is lost → kinetic energy reaching the spring: {E} J.",
        "½·k·x² = {E} → x = √(2 · {E} / {k}) = {=x/100} m = {x} cm. (Common mistakes: forgetting friction, forgetting the ½, writing k·x = m·g.)",
      ],
      de: [
        "Anfangsenergie: m·g·h = {m} · 10 · {h} = {=m*10*h} J.",
        "Auf dem rauen Abschnitt verrichtet die Reibung die Arbeit μ·m·g·d = {mu} · {m} · 10 · {d} = {=mu*m*10*d} J, die verloren geht → an der Feder ankommende kinetische Energie {E} J.",
        "½·k·x² = {E} → x = √(2 · {E} / {k}) = {=x/100} m = {x} cm. (Häufige Fehler: Reibung vergessen, das ½ vergessen, k·x = m·g schreiben.)",
      ],
    },
    "fiz12-enerji-yay-fx-grafik-enerji-siralama": {
      tr: [
        "Grafikteki doğruların eğimi yay sabitidir: k<sub>K</sub> = {kK} N/cm, k<sub>L</sub> = {kL} N/cm, k<sub>M</sub> = {kM} N/cm. Depolanan enerji F–x grafiğinin altındaki alandır: E = ½·k·x² = F² / (2k).",
        "{if:sc == 1|Uzamalar eşit ({xs} cm) → E ∝ k: sert yay daha çok enerji depolar.|}{if:sc == 2|Kuvvetler eşit ({Fs} N) → E = F² / (2k) ∝ 1/k: yumuşak yay daha çok uzar ve daha çok enerji depolar.|}{if:sc == 3|E<sub>K</sub> = ½ · {kK} · {xK}², E<sub>L</sub> = ½ · {kL} · {xL}², E<sub>M</sub> = ½ · {kM} · {xM}² (N·cm).|}",
        "E<sub>K</sub> = {eK} N·cm, E<sub>L</sub> = {eL} N·cm, E<sub>M</sub> = {eM} N·cm. (Sık yanılgı: sert yayın her durumda daha çok enerji depoladığını sanmak.)",
      ],
      en: [
        "The slope of each line is the spring constant: k<sub>K</sub> = {kK} N/cm, k<sub>L</sub> = {kL} N/cm, k<sub>M</sub> = {kM} N/cm. The stored energy is the area under the F–x graph: E = ½·k·x² = F² / (2k).",
        "{if:sc == 1|Equal extensions ({xs} cm) → E ∝ k: the stiffer spring stores more energy.|}{if:sc == 2|Equal forces ({Fs} N) → E = F² / (2k) ∝ 1/k: the softer spring stretches more and stores more energy.|}{if:sc == 3|E<sub>K</sub> = ½ · {kK} · {xK}², E<sub>L</sub> = ½ · {kL} · {xL}², E<sub>M</sub> = ½ · {kM} · {xM}² (N·cm).|}",
        "E<sub>K</sub> = {eK} N·cm, E<sub>L</sub> = {eL} N·cm, E<sub>M</sub> = {eM} N·cm. (Common misconception: thinking that the stiffer spring always stores more energy.)",
      ],
      de: [
        "Die Steigung jeder Geraden ist die Federkonstante: k<sub>K</sub> = {kK} N/cm, k<sub>L</sub> = {kL} N/cm, k<sub>M</sub> = {kM} N/cm. Die gespeicherte Energie ist die Fläche unter dem F–x-Diagramm: E = ½·k·x² = F² / (2k).",
        "{if:sc == 1|Gleiche Verlängerung ({xs} cm) → E ∝ k: Die härtere Feder speichert mehr Energie.|}{if:sc == 2|Gleiche Kraft ({Fs} N) → E = F² / (2k) ∝ 1/k: Die weichere Feder dehnt sich mehr und speichert mehr Energie.|}{if:sc == 3|E<sub>K</sub> = ½ · {kK} · {xK}², E<sub>L</sub> = ½ · {kL} · {xL}², E<sub>M</sub> = ½ · {kM} · {xM}² (N·cm).|}",
        "E<sub>K</sub> = {eK} N·cm, E<sub>L</sub> = {eL} N·cm, E<sub>M</sub> = {eM} N·cm. (Häufiger Irrtum: Die härtere Feder speichere immer mehr Energie.)",
      ],
    },
    "fiz12-makine-cikrik-verim-kuvvet": {
      tr: [
        "Tamburun yarıçapı r = {D} / 2 = {r} cm. İdeal çıkrıkta tork dengesi: F·R = G·r → F<sub>ideal</sub> = {G} · {r} / {R} = {d1:1} N.",
        "Verim %{eta}: kola verilen işin yalnız yüzde {eta} kadarı yüke aktarılır → F = F<sub>ideal</sub> / {=eta/100} = {F:1} N.",
        "(Sık hatalar: çapı yarıçap yerine almak, verimle bölmek yerine çarpmak.)",
      ],
      en: [
        "Drum radius r = {D} / 2 = {r} cm. For an ideal windlass the torques balance: F·R = G·r → F<sub>ideal</sub> = {G} · {r} / {R} = {d1:1} N.",
        "Efficiency {eta}%: only {eta}% of the work done on the handle reaches the load → F = F<sub>ideal</sub> / {=eta/100} = {F:1} N.",
        "(Common mistakes: using the diameter instead of the radius, multiplying by the efficiency instead of dividing.)",
      ],
      de: [
        "Trommelradius r = {D} / 2 = {r} cm. Bei einer idealen Winde gilt das Drehmomentgleichgewicht F·R = G·r → F<sub>ideal</sub> = {G} · {r} / {R} = {d1:1} N.",
        "Wirkungsgrad {eta} %: nur {eta} % der Arbeit an der Kurbel kommen bei der Last an → F = F<sub>ideal</sub> / {=eta/100} = {F:1} N.",
        "(Häufige Fehler: Durchmesser statt Radius, mit dem Wirkungsgrad multiplizieren statt dividieren.)",
      ],
    },
    "fiz12-makine-vida-kriko-kuvvet": {
      tr: [
        "Kol bir tur döndüğünde kuvvet 2πR = 2 · 3 · {=R/100} = {=6*R/100} m yol alır; yük bir hatve, a = {=a/1000} m yükselir.",
        "Verim: η = G·a / (F·2πR) → F = G·a / (2πR·η) = {G} · {=a/1000} / ({=6*R/100} · {=eta/100}).",
        "F = {F} N. (Sık hatalar: 2π'yi unutmak, mm–m çevirisi, verimle çarpmak.)",
      ],
      en: [
        "In one turn of the handle the force moves 2πR = 2 · 3 · {=R/100} = {=6*R/100} m; the load rises by one pitch, a = {=a/1000} m.",
        "Efficiency: η = G·a / (F·2πR) → F = G·a / (2πR·η) = {G} · {=a/1000} / ({=6*R/100} · {=eta/100}).",
        "F = {F} N. (Common mistakes: forgetting 2π, converting mm to m, multiplying by the efficiency.)",
      ],
      de: [
        "Bei einer Umdrehung legt die Kraft 2πR = 2 · 3 · {=R/100} = {=6*R/100} m zurück; die Last steigt um eine Steigung, a = {=a/1000} m.",
        "Wirkungsgrad: η = G·a / (F·2πR) → F = G·a / (2πR·η) = {G} · {=a/1000} / ({=6*R/100} · {=eta/100}).",
        "F = {F} N. (Häufige Fehler: 2π vergessen, Umrechnung mm–m, mit dem Wirkungsgrad multiplizieren.)",
      ],
    },
    "fiz12-makine-makara-duzenek-kuvvet-siralama": {
      tr: [
        "Sabit makara yalnız yön değiştirir: F = G. Hareketli makarayı iki ip parçası taşır: F = (G + P) / 2. Art arda iki hareketli makarada üstteki makara alttakinin ipini ve kendi ağırlığını taşır: F = ((G + P)/2 + P) / 2.",
        "F<sub>K</sub> = {FK} N, F<sub>L</sub> = {FL} N, F<sub>M</sub> = {FM} N.",
        "(Sık yanılgı: hareketli makaraların ağırlığını unutmak.)",
      ],
      en: [
        "A fixed pulley only changes the direction: F = G. A movable pulley is held by two rope segments: F = (G + P) / 2. With two movable pulleys in series, the upper one carries the rope of the lower one and its own weight: F = ((G + P)/2 + P) / 2.",
        "F<sub>K</sub> = {FK} N, F<sub>L</sub> = {FL} N, F<sub>M</sub> = {FM} N.",
        "(Common misconception: forgetting the weight of the movable pulleys.)",
      ],
      de: [
        "Eine feste Rolle ändert nur die Richtung: F = G. Eine lose Rolle hängt an zwei Seilstücken: F = (G + P) / 2. Bei zwei hintereinander geschalteten losen Rollen trägt die obere das Seil der unteren und ihr eigenes Gewicht: F = ((G + P)/2 + P) / 2.",
        "F<sub>K</sub> = {FK} N, F<sub>L</sub> = {FL} N, F<sub>M</sub> = {FM} N.",
        "(Häufiger Irrtum: das Gewicht der losen Rollen vergessen.)",
      ],
    },
    "fiz12-denge-merdiven-zemin-surtunme": {
      tr: [
        "Duvar sürtünmesiz → duvarın tepkisi N<sub>d</sub> yataydır. Yatay denge: zeminin sürtünme kuvveti f = N<sub>d</sub>.",
        "Ayak noktasına göre tork: N<sub>d</sub> · {H} = {P} · {=b/2} + {G} · {=s/L*b} (merdivenin ağırlığı ortasında, boyacı yatayda {=s/L*b} m'de).",
        "f = N<sub>d</sub> = ({=P*b/2} + {=G*s/L*b}) / {H} = {fr:1} N.",
      ],
      en: [
        "The wall is frictionless → its normal force N<sub>w</sub> is horizontal. Horizontal balance: the friction force of the ground f = N<sub>w</sub>.",
        "Torques about the foot: N<sub>w</sub> · {H} = {P} · {=b/2} + {G} · {=s/L*b} (the ladder's weight acts at its middle, the painter {=s/L*b} m horizontally from the foot).",
        "f = N<sub>w</sub> = ({=P*b/2} + {=G*s/L*b}) / {H} = {fr:1} N.",
      ],
      de: [
        "Die Wand ist reibungsfrei → ihre Normalkraft N<sub>W</sub> ist waagerecht. Waagerechtes Gleichgewicht: Reibungskraft des Bodens f = N<sub>W</sub>.",
        "Drehmomente um den Fuß: N<sub>W</sub> · {H} = {P} · {=b/2} + {G} · {=s/L*b} (Leitergewicht in der Mitte, Maler waagerecht {=s/L*b} m vom Fuß).",
        "f = N<sub>W</sub> = ({=P*b/2} + {=G*s/L*b}) / {H} = {fr:1} N.",
      ],
    },
    "fiz12-denge-kalas-iki-destek-tepki-degisim": {
      tr: [
        "A'ya göre tork: N<sub>B</sub> · x<sub>B</sub> = P · {=L/2} + G · x{if:sc == 5| + Q · x<sub>B</sub>|}; düşey denge: N<sub>A</sub> = P + G{if:sc >= 5| + Q|} − N<sub>B</sub>.",
        "Önce: N<sub>B</sub> = ({=P*L/2} + {=G*xc}) / {xB} = {NB1:1} N, N<sub>A</sub> = {NA1:1} N. Sonra: N<sub>B</sub> = ({=P*L/2} + {=G*xc2}{if:sc == 5| + {=Q*xB2}|}) / {xB2} = {NB2:1} N, N<sub>A</sub> = {NA2:1} N.",
        "Çocuğun torku G·x: {=G*xc} N·m → {=G*xc2} N·m.",
      ],
      en: [
        "Torques about A: N<sub>B</sub> · x<sub>B</sub> = P · {=L/2} + G · x{if:sc == 5| + Q · x<sub>B</sub>|}; vertical balance: N<sub>A</sub> = P + G{if:sc >= 5| + Q|} − N<sub>B</sub>.",
        "Before: N<sub>B</sub> = ({=P*L/2} + {=G*xc}) / {xB} = {NB1:1} N, N<sub>A</sub> = {NA1:1} N. After: N<sub>B</sub> = ({=P*L/2} + {=G*xc2}{if:sc == 5| + {=Q*xB2}|}) / {xB2} = {NB2:1} N, N<sub>A</sub> = {NA2:1} N.",
        "Torque of the child G·x: {=G*xc} N·m → {=G*xc2} N·m.",
      ],
      de: [
        "Drehmomente um A: N<sub>B</sub> · x<sub>B</sub> = P · {=L/2} + G · x{if:sc == 5| + Q · x<sub>B</sub>|}; senkrechtes Gleichgewicht: N<sub>A</sub> = P + G{if:sc >= 5| + Q|} − N<sub>B</sub>.",
        "Vorher: N<sub>B</sub> = ({=P*L/2} + {=G*xc}) / {xB} = {NB1:1} N, N<sub>A</sub> = {NA1:1} N. Nachher: N<sub>B</sub> = ({=P*L/2} + {=G*xc2}{if:sc == 5| + {=Q*xB2}|}) / {xB2} = {NB2:1} N, N<sub>A</sub> = {NA2:1} N.",
        "Drehmoment des Kindes G·x: {=G*xc} N·m → {=G*xc2} N·m.",
      ],
    },
  });
})();
